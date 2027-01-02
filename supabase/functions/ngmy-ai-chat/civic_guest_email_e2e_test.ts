// End-to-end test of the REAL Edge Function (index.ts) for the optional Email on the Civic Registry
// self-enrollment page, with a pretend Supabase. Nothing leaves this computer.
//
//   deno test --no-check --import-map=test_import_map.json --allow-read --allow-net --allow-env civic_guest_email_e2e_test.ts
//
// What it proves: a typed email is saved on the new member record as contactEmail (lower case), the record
// keeps its own guest email as the key, no email or a bad one saves no contactEmail and still enrolls, a
// Registry ID profile update can add the email, and a later save of the row without it does not drop it.

function assert(cond: unknown, msg = "assertion failed"): asserts cond {
  if (!cond) throw new Error(msg);
}
function eq<T>(a: T, b: T, msg = ""): void {
  if (a !== b) throw new Error(`${msg} expected ${String(b)} but got ${String(a)}`);
}

// ── the pretend database: just the ngmy_settings rows ──
const settings = new Map<string, Record<string, unknown>>();
const realFetch = globalThis.fetch.bind(globalThis);
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });

globalThis.fetch = (async (input: Request | URL | string, init?: RequestInit): Promise<Response> => {
  const req = input instanceof Request ? input : null;
  const url = String(req ? req.url : input);
  if (url.startsWith("http://localhost")) return realFetch(input as string, init);
  const method = (init?.method ?? req?.method ?? "GET").toUpperCase();
  const bodyText = typeof init?.body === "string" ? init.body : req ? await req.clone().text() : "";

  if (url.startsWith("https://mock.supabase.co/rest/v1/rpc/ngmy_consume_rate_limit")) return json(true);
  if (url.startsWith("https://mock.supabase.co/auth/v1/user")) {
    const token = (new Headers(init?.headers ?? req?.headers).get("authorization") ?? "").replace(/^Bearer\s+/i, "");
    if (token === "user-civic-admin") return json({ id: "u-civic-admin", email: "civic-admin@example.com", aud: "authenticated" });
    return json({ message: "invalid" }, 401);
  }
  if (url.startsWith("https://mock.supabase.co/rest/v1/users") && method === "GET") {
    // A Civic Registry Admin account (what a registrar or admin phone signs in with).
    if (url.includes("civic-admin%40example.com") || url.includes("civic-admin@example.com")) {
      return json([{ email: "civic-admin@example.com", isAdmin: false, isCivicRegistryAdmin: true, isAuthorizedRegistrar: true, state: "Georgia" }]);
    }
    return json([]);
  }
  if (url.startsWith("https://mock.supabase.co/rest/v1/ngmy_settings")) {
    if (method === "GET") {
      const key = (new URL(url).searchParams.get("key") ?? "").replace(/^eq\./, "");
      const row = settings.get(key);
      return json(row ? [{ key, value: row }] : []);
    }
    if (method === "POST") {
      const parsed = JSON.parse(bodyText);
      for (const r of Array.isArray(parsed) ? parsed : [parsed]) {
        settings.set(String(r.key), r.value as Record<string, unknown>);
      }
      return new Response(null, { status: 201 });
    }
  }
  // everything else (security events, config, maintenance, ...): an empty answer
  return json([]);
}) as typeof fetch;

Deno.env.set("SUPABASE_URL", "https://mock.supabase.co");
Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "service-role-for-test");
Deno.env.set("SUPABASE_ANON_KEY", "anon-key-for-test");

await import("./index.ts"); // the real function; the web server is replaced by a stub

let ipCounter = 10;
async function call(body: Record<string, unknown>, token = "") {
  const handler = (globalThis as Record<string, unknown>).__edgeHandler as (r: Request) => Promise<Response>;
  const headers: Record<string, string> = { "content-type": "application/json", "x-forwarded-for": `198.51.100.${ipCounter++}` };
  if (token) headers["authorization"] = `Bearer ${token}`;
  const res = await handler(new Request("http://localhost/fn", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  }));
  const text = await res.text();
  let data: Record<string, unknown> = {};
  try {
    data = JSON.parse(text);
  } catch (_) { /* leave empty */ }
  return { status: res.status, data };
}

function members(): Record<string, unknown>[] {
  const v = settings.get("civic_registry_members");
  return Array.isArray(v?.members) ? (v!.members as Record<string, unknown>[]) : [];
}
function member(registryId: string): Record<string, unknown> {
  const m = members().find((x) => String(x.registryId ?? "").toUpperCase() === registryId.toUpperCase());
  assert(m, `member ${registryId} saved`);
  return m!;
}

const enroll = (extra: Record<string, unknown>) => call({
  a: "c9", // civicGuestEnroll
  fullName: "Jane Doe",
  homeAddress: "12 Main Street",
  phone: "4045551234",
  state: "Georgia",
  familyMembers: 1,
  familyMales: 0,
  familyFemales: 1,
  gender: "female",
  registeredByToken: "registrar-link",
  ...extra,
});

Deno.test("a typed email is saved on the new record as contactEmail, and the record key stays the guest email", async () => {
  const r = await enroll({ contactEmail: " Jane.Doe@Example.com " });
  eq(r.status, 200, `enroll ${JSON.stringify(r.data)}`);
  eq(r.data.ok, true);
  const m = member(String(r.data.registryId));
  eq(m.contactEmail, "jane.doe@example.com", "contactEmail");
  eq(m.email, "civic.4045551234@guest.ngmy", "the record key");
  assert(m.enrolledAt, "the join date is saved (the Admin Dashboard sorts by it)");
});

Deno.test("no email, or one that is not an email: still enrolls, and no contactEmail is saved", async () => {
  const none = await enroll({ fullName: "Ann Other", phone: "4045550001", homeAddress: "1 Oak Road" });
  eq(none.data.ok, true, `enroll ${JSON.stringify(none.data)}`);
  eq("contactEmail" in member(String(none.data.registryId)), false, "no key for an empty email");

  const bad = await enroll({ fullName: "Bo Bad", phone: "4045550002", homeAddress: "2 Oak Road", contactEmail: "bo@nowhere" });
  eq(bad.data.ok, true, `enroll ${JSON.stringify(bad.data)}`);
  eq("contactEmail" in member(String(bad.data.registryId)), false, "a bad email is not saved");
});

Deno.test("a Registry ID profile update can add the email; a later save without it keeps it", async () => {
  const r = await enroll({ fullName: "Cy Later", phone: "4045550003", homeAddress: "3 Oak Road" });
  const rid = String(r.data.registryId);
  eq("contactEmail" in member(rid), false);

  const up = await call({
    a: "cx", // civicGuestSelfUpdate
    mode: "profile",
    fullName: "Cy Later",
    homeAddress: "3 Oak Road",
    phone: "4045550003",
    registryId: rid,
    contactEmail: "cy@example.com",
  });
  eq(up.data.ok, true, `self update ${JSON.stringify(up.data)}`);
  eq(member(rid).contactEmail, "cy@example.com");

  // A registrar phone that still had the row from before the email saves a change to it (newer, no email).
  const stale = { ...member(rid), homeAddress: "4 Elm Road" };
  delete stale.contactEmail;
  const save = await call({ a: "c5", member: stale }, "user-civic-admin"); // civicUpsertMember
  eq(save.data.ok, true, `registrar save ${JSON.stringify(save.data)}`);
  eq(member(rid).homeAddress, "4 Elm Road", "the registrar change is saved");
  eq(member(rid).contactEmail, "cy@example.com", "and the email is still there");
});
