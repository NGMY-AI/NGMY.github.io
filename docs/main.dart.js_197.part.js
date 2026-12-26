((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
fW2(d){var x=A.aE(d,"\r\n","\n"),w=A.af("^[ \\t]*#{1,6}[ \\t]*",!0,!1,!0,!1)
x=A.aE(x,w,"")
w=A.af("^[ \\t]*([-*+\u2022])[ \\t]+",!0,!1,!0,!1)
x=A.aE(x,w,"\u2022 ")
w=A.af("^[ \\t]*(-{3,}|\\*{3,}|_{3,})[ \\t]*$",!0,!1,!0,!1)
x=A.o9(A.aE(x,w,""),A.af("\\[([^\\]]+)\\]\\([^)]+\\)",!0,!1,!1,!1),new B.fW3(),null)
w=A.af("\\*\\*|__|`",!0,!1,!1,!1)
x=A.o9(A.aE(x,w,""),A.af("(^|[\\s(])\\*([^*\\n]+)\\*(?=[\\s).,!?:;]|$)",!0,!1,!0,!1),new B.fW4(),null)
w=A.af("\\n{3,}",!0,!1,!1,!1)
return C.a.i(A.aE(x,w,"\n\n"))},
vk(){var x=0,w=A.j(y.H)
var $async$vk=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.CB=null
$.a4M().sp(0,null)
x=2
return A.b($.hm6().bN(0),$async$vk)
case 2:return A.h(null,w)}})
return A.i($async$vk,w)},
i_l(d){var x,w,v,u,t,s,r,q,p=A.a([],y.s),o=C.a.i(d)
for(;;){x=o.length
w=p.length===0
if(!(x>(w?200:450)))break
v=w?200:450
x=["\n",". ","! ","? ","; ",", "," "]
w=x.length
t=v/3|0
s=0
for(;;){if(!(s<w)){u=-1
break}r=x[s]
q=C.a.Dl(o,r,v)
if(q>t){u=q+r.length
break}++s}if(u<=0)u=v
p.push(C.a.i(C.a.aw(o,0,u)))
o=C.a.i(C.a.aX(o,u))}if(x!==0)p.push(o)
x=y.U
x=A.A(new A.X(p,new B.cgF(),x),x.k("K.E"))
return x},
WQ(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p,o,n
var $async$WQ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b24(d),$async$WQ)
case 3:n=h
u=y.H,t=0
case 4:if(!(t<2)){x=6
break}s=D.cP_[t]
if(n.a==null){r=A.af("busy|too fast|wait a little|try again in a minute",!1,!1,!1,!1)
q=n.b
if(q==null)q=""
p=r.b.test(q)}else p=!1
if(!p){x=6
break}x=7
return A.b(A.bO(new A.bh(1e6*s),null,u),$async$WQ)
case 7:x=8
return A.b(B.b24(d),$async$WQ)
case 8:n=h
case 5:++t
x=4
break
case 6:u=n.a
if(u!=null&&!C.aG.gar(u)){v=new A.a20(u,null,"audio/wav")
x=1
break}u=n.b
if(u!=null){v=new A.a20(null,u,"")
x=1
break}x=9
return A.b(B.cgD(e,f,d),$async$WQ)
case 9:o=h
u=o.a
if(u!=null&&!C.aG.gar(u)){v=new A.a20(u,null,"audio/mpeg")
x=1
break}u=o.b
v=new A.a20(null,u==null?"Could not load the voice. Please try again.":u,"")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WQ,w)},
a91(d,e,f){var x=0,w=A.j(y.t),v,u,t,s,r,q
var $async$a91=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=B.fW2(f)
r=A.af("[ \\t]+",!0,!1,!1,!1)
q=C.a.i(A.aE(s,r," "))
if(q.length===0){v=new A.o1("Nothing to read aloud.",!1)
x=1
break}x=$.CB===d?3:4
break
case 3:x=5
return A.b(B.vk(),$async$a91)
case 5:v=new A.o1(null,!0)
x=1
break
case 4:x=6
return A.b(B.vk(),$async$a91)
case 6:s=$.htr
if(!s)$.htr=!0
$.CB=d
$.a4M().sp(0,d)
s=C.a.i("")
r=A.af("[\\r\\n\\t]",!0,!1,!1,!1)
u=A.aE(s,r,"")
t=B.i_l(q)
s=new A.bn($.bF,y.h)
new B.cgI(t,u,e,d,new A.c5(s,y.V)).$0()
v=s.hW(0,C.Hc,new B.cgJ(d))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a91,w)},
cgD(d,e,f){var x=0,w=A.j(y.O),v,u,t,s,r,q
var $async$cgD=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:u=null,t=0
case 3:if(!(t<3)){x=5
break}x=6
return A.b(B.cgE(d,e,D.dm4[t],f),$async$cgD)
case 6:s=h
if(s.a!=null){v=s
x=1
break}r=s.b
u=r==null?u:r
case 4:++t
x=3
break
case 5:q=u==null||C.a.q(u,"404")
v=new A.ke(null,B.i_k(q?"Voice proxy needs updating. Admin: redeploy Supabase function bright-handler (see supabase/functions/ngmy-ai-chat).":u))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cgD,w)},
i_k(d){var x
if(d==null||C.a.i(d).length===0)return null
x=d.toLowerCase()
if(C.a.q(x,"invalid_api_key")||C.a.q(x,"invalid api key"))return"ElevenLabs rejected this API key. Copy it again from elevenlabs.io \u2192 Profile \u2192 API Keys, then Save AI Settings."
if(C.a.q(x,"quota_exceeded")||C.a.q(x,"insufficient"))return"ElevenLabs character quota used up. Add credits in your ElevenLabs account."
if(C.a.q(x,"prompt are required")||C.a.q(x,"voice proxy not deployed"))return"Voice server needs updating. Supabase Dashboard \u2192 Edge Functions \u2192 redeploy bright-handler, then try again."
if(C.a.q(x,"401"))return"ElevenLabs auth failed (401). Check the API key and that Text-to-Speech is enabled for that key."
if(d.length>180)return C.a.aw(d,0,177)+"\u2026"
return d},
cgE(d,e,f,g){return B.i_j(d,e,f,g)},
i_j(d,e,f,g){var x=0,w=A.j(y.O),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cgE=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
o=y.N
s=A.J(["action","elevenlabsTts","text",g,"langCode",e,"voiceId","21m00Tcm4TlvDq8ikWAM","modelId",f],o,o)
x=7
return A.b(A.fC(s,!1,!1,!1,!1,C.lg),$async$cgE)
case 7:r=i
if(r!=null){o=!J.z(J.t(r,"ok"),!1)?200:400
q=B.htq(o,r)
if(q.a!=null){v=q
x=1
break}if(q.b!=null){o=q.b
o.toString
o=!C.a.q(o,"404")}else o=!1
if(o){v=q
x=1
break}}v=D.eWc
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
$.am.$1("[elevenlabs] fetch: "+A.v(p))
o=J.l(p)
v=new A.ke(null,o)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cgE,w)},
i_m(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new B.cgG(d),i=d.length
if(i<44||!J.z(j.$1(0),"RIFF")||!J.z(j.$1(8),"WAVE"))return d
x=A.Ie(d)
for(w=0,v=0,u=12;t=u+8,t<=i;){s=j.$1(u)
r=u+4
q=x.getUint32(r,!0)
if(s==="fmt "&&u+24<=i){if(x.getUint16(t,!0)!==1)return d
w=x.getUint32(u+12,!0)
v=x.getUint16(u+20,!0)}else if(s==="data"){if(w<=0||v<=0)return d
p=C.n.aq(w*e,1000)*v
o=Math.min(q,i-t)
n=t+p
m=n+o
l=new Uint8Array(m)
C.aG.fU(l,0,t,d)
C.aG.eu(l,n,m,d,t)
k=A.Ie(l)
k.$flags&2&&A.aj(k,11)
k.setUint32(4,m-8,!0)
k.setUint32(r,p+o,!0)
return l}t=(q&1)===1?1:0
u+=8+q+t}return d},
b24(d){return B.i_i(d)},
i_i(d){var x=0,w=A.j(y.O),v,u=2,t=[],s,r,q,p,o,n
var $async$b24=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fC(A.J(["action","geminiTts","text",d,"voice","Kore"],y.N,y.z),!1,!1,!1,!1,D.bDB),$async$b24)
case 7:s=f
if(s==null){v=D.aaB
x=1
break}r=B.htq(200,s)
if(r.a==null){p=r.b
if(p==null)p=""
p=C.a.q(p.toLowerCase(),"unknown")}else p=!1
if(p){v=D.aaB
x=1
break}v=r
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
$.am.$1("[gemini voice] fetch: "+A.v(q))
v=D.aaB
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b24,w)},
htq(d,e){var x,w,v,u,t,s,r=null
if(d===200){v=J.a2(e)
u=v.h(e,"audioBase64")
x=u==null?r:J.l(u)
if(x!=null&&x.length!==0)try{v=C.cN.aM(x)
return new A.ke(v,r)}catch(t){w=A.ac(t)
v=A.v(w)
return new A.ke(r,"Bad audio from voice proxy: "+v)}v=v.h(e,"error")
s=v==null?r:J.l(v)
if(s!=null&&s.length!==0)return new A.ke(r,s)}if(d===404)return D.eVC
return new A.ke(r,d>0?"Voice proxy HTTP "+d:r)},
fW3:function fW3(){},
fW4:function fW4(){},
cgF:function cgF(){},
cgI:function cgI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cgH:function cgH(){},
cgJ:function cgJ(d){this.a=d},
cgG:function cgG(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[65],B)
D=c[328]
var z=a.updateTypes([])
B.fW3.prototype={
$1(d){var x=d.h(0,1)
x.toString
return x},
$S:58}
B.fW4.prototype={
$1(d){return A.v(d.h(0,1))+A.v(d.h(0,2))},
$S:58}
B.cgF.prototype={
$1(d){return d.length!==0},
$S:3}
B.cgI.prototype={
$0(){var x=0,w=A.j(y.P),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.e(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:g=t.a
f=t.b
e=t.c
d=B.WQ(C.d.gH(g),f,e)
s=0,n=t.e,m=n.a,l=t.d
case 2:if(!(s<g.length)){x=4
break}x=5
return A.b(d,$async$$0)
case 5:r=a2
if($.CB!==l){x=4
break}if(r.a==null){if((m.a&30)===0){g=r.b
m.o0(new A.o1(g,!1))}x=4
break}if(s+1<g.length)d=B.WQ(g[s+1],f,e)
v=7
if(r.c==="audio/wav"){k=r.a
k.toString
j=B.i_m(k,J.z(s,0)?500:120)}else{k=r.a
k.toString
j=k}q=j
k=$.hm6()
i=k.CW
p=new A.fw(i,A.a0(i).k("fw<1>")).f9(0,new B.cgH())
x=10
return A.b(k.u2(0,new A.a5m(q,r.c)),$async$$0)
case 10:if((m.a&30)===0)m.o0(new A.o1(null,!0))
x=11
return A.b(p,$async$$0)
case 11:v=1
x=9
break
case 7:v=6
a0=u.pop()
o=A.ac(a0)
$.am.$1("[voice] play failed: "+A.v(o))
if((m.a&30)===0)m.o0(new A.o1("Could not play audio on this device.",!1))
x=4
break
x=9
break
case 6:x=1
break
case 9:case 3:++s
x=2
break
case 4:if($.CB===l){$.CB=null
$.a4M().sp(0,null)}if((m.a&30)===0)n.dc(0,new A.o1(null,!0))
return A.h(null,w)
case 1:return A.f(u.at(-1),w)}})
return A.i($async$$0,w)},
$S:39}
B.cgH.prototype={
$1(d){return d===C.aSk||d===C.EV},
$S:2044}
B.cgJ.prototype={
$0(){if($.CB===this.a)B.vk()
return new A.o1("The voice took too long. Please try again.",!1)},
$S:2045}
B.cgG.prototype={
$1(d){var x=d+4,w=this.a
return x<=w.length?A.jT(C.aG.dj(w,d,x),0,null):""},
$S:79};(function inheritance(){var x=a.inheritMany
x(A.hi,[B.fW3,B.fW4,B.cgF,B.cgH,B.cgG])
x(A.iI,[B.cgI,B.cgJ])})()
var y=(function rtii(){var x=A.as
return{s:x("N<m>"),P:x("cu"),t:x("+error,ok(m?,P)"),O:x("+bytes,error(dE?,m?)"),l:x("+bytes,error,mime(dE?,m?,m)"),N:x("m"),U:x("X<m>"),V:x("c5<+error,ok(m?,P)>"),h:x("bn<+error,ok(m?,P)>"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bDB=new A.bh(75e6)
D.cP_=x([5,12],A.as("N<G>"))
D.dm4=x(["eleven_turbo_v2_5","eleven_flash_v2_5","eleven_multilingual_v2"],y.s)
D.eVC=new A.ke(null,"Voice proxy not deployed (404).")
D.eWc=new A.ke(null,"Voice proxy unavailable.")
D.aaB=new A.ke(null,null)})();(function staticFields(){$.CB=null
$.htr=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iD_","hm6",()=>A.a57())
x($,"iD0","a4M",()=>A.ad5(null))})()};
(a=>{a["fdv+BBUIq8PdveQeDsycDXo1OAU="]=a.current})($__dart_deferred_initializers__);