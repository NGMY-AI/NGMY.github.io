((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ag,Q,A1,Ah,R,A2,U,Ai,Aj,Ak,Al,Am,V,An,M,Ao,L,A3,W,H,E,A4,Ap,X,Aq,Y,Ar,As,At,Au,S,A5,Av,N,A6,A7,A8,Z,A9,A_,Aw,Ax,Aa,Ab,Ay,G,Ac,Ad,Az,AA,AB,O,AC,AD,P,F,AE,I,Ae,K,AF,A0,Af,T,AG,C={
bGY(b2,b3,b4){var w=0,v=A.j(x.cz),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bGY=A.e(function(b5,b6){if(b5===1)return A.f(b6,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uK(null,""),$async$bGY)
case 3:b1=b6
if(B.a.i(b1).length===0)throw A.V(y.z)
t=A.nf(b1)
s=A.c8(b3.length,null,!1,x.h5)
r=x.f,q=x.N,p=x.z,o=x.j,n=x.gE,m="Translate these book pages into "+b4+". Translate the MEANING, not the words: write what a native speaker would naturally say, never a literal copy of the other language (many phrases, like \"family tree\", have no word-for-word twin and would not be understood). Keep the warm tone, every person's name and every place name exactly as written, and keep the paragraph breaks (a blank line between paragraphs). Do not add or remove any fact. If the source is flowery or exaggerated, say it plainly and warmly. Write people's names with normal capitals (Ikungu Ele), not in ALL CAPITALS. Write natural, correct "+b4+".",l=null,k=0
case 4:if(!(j=b3.length,k<j)){w=6
break}i=k+3
h=B.d.dj(b3,k,Math.min(i,j))
j=h.length
g=b3.length
b2.$2("Translating pages "+(k+1)+" to "+(k+j)+" of "+g+"\u2026",k/g)
j=A.dt(b4,"Swahili",0)?y.q:""
g=h.length
f=A.a([],n)
for(e=h.length,d=0;d<h.length;h.length===e||(0,A.H)(h),++d){a0=h[d]
f.push(A.J(["title",a0.a,"body",a0.b],q,q))}a1=m+j+"\nReply with JSON only, with exactly "+g+' pages in the same order: {"pages":[{"title":"...","body":"..."}]}\nPages:\n'+B.R.au(f,null)+"\n"
a2=null
a3=0
case 7:if(!(a3<2&&a2==null)){w=8
break}w=10
return A.b(A.qT(t,a1,B.hR,"book",E.Hn),$async$bGY)
case 10:a4=b6
l=a4.a
a5=a4.b
if(a5==null){w=9
break}a6=H.S4(a5)
if(a6!=null&&o.b(a6.h(0,"pages"))&&J.aa(o.a(a6.h(0,"pages")))>=h.length)a2=o.a(a6.h(0,"pages"))
case 9:++a3
w=7
break
case 8:if(a2==null)throw A.V(l!=null&&A.HN(l)?y.k:y.y)
for(j=J.a2(a2),a7=0;a7<h.length;++a7){a8=r.b(j.h(a2,a7))?A.a4(r.a(j.h(a2,a7)),q,p):B.cz
g=a8.h(0,"title")
a9=B.a.i(A.v(g==null?"":g))
g=a8.h(0,"body")
b0=B.a.i(A.v(g==null?"":g))
g=a9.length===0?h[a7].a:a9
f=b0.length===0?h[a7].b:b0
s[k+a7]=new A.y(g,f)}case 5:k=i
w=4
break
case 6:r=A.a([],x.L)
for(a7=0;a7<b3.length;++a7){q=s[a7]
r.push(q==null?b3[a7]:q)}if(B.a.q(b4,"Swahili")){u=H.a4C(r,b2)
w=1
break}b2.$2("Done",1)
u=r
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGY,v)},
aiY(b7,b8,b9,c0,c1,c2,c3){var w=0,v=A.j(x.bV),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$aiY=A.e(function(c4,c5){if(c4===1)return A.f(c5,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uK(null,""),$async$aiY)
case 3:b6=c5
if(B.a.i(b6).length===0)throw A.V(y.z)
t=A.nf(b6)
s=x.S
r=A.cF(c1,0,A.ds(4,"count",s),A.U(c1).c)
q=H.SJ(new A.O(r,new C.fRE(),r.$ti.k("O<ak.E,n>")).aJ(0," "))
r=q==="sw"
if(!r){p=A.af("swahili|kiswahili",!1,!1,!1,!1)
o=p.b.test(b8)}else o=!0
if(r)r="The book is written in Swahili: keep it in Swahili unless they ask for another language."
else r=q==="en"?"The book is written in English: keep it in English unless they ask for another language.":"Keep the language the book is already written in unless they ask for another."
n=r+(o?y.q:"")
m=new C.fRD(t)
w=c2==="cover"?4:5
break
case 4:b9.$2("Designing the cover\u2026",0.3)
w=6
return A.b(m.$1('You design the cover of a family book. The person asked: """'+b8+'"""\nCurrent cover settings: '+B.R.au(b7,null)+"\nAllowed values: style one of "+B.d.aJ(c3,", ")+"; emblem a number 0 to 11 (0 family tree, 1 heart, 2 home, 3 star, 4 people, 5 flower, 6 open book, 7 castle, 8 church, 9 paw, 10 leaf, 11 trophy); titleSize 18 to 36; position top, middle or bottom; frame double, single, corners or none; texture leather, linen, plain, stars or rays; foil gold, silver, rose, white, copper or black; ribbon true or false.\nAlso allowed: title and subtitle (the words on the cover) and author (a name line). Change ONLY what they asked for; leave the other settings out.\n"+n+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","cover":{...only the settings you change...}}\n'),$async$aiY)
case 6:l=c5
k=H.S4(l==null?"":l)
if(k==null)throw A.V("The AI could not design the cover just now. Nothing was changed.")
s=k.h(0,"message")
s=A.v(s==null?"I updated the cover.":s)
r=x.f
u=new C.aqD(s,D.dNW,r.b(k.h(0,"cover"))?A.a4(r.a(k.h(0,"cover")),x.N,x.z):null)
w=1
break
case 5:r=c2==="page"
p=x.t
if(r){p=A.a([],p)
if(c0>=0&&c0<c1.length)p.push(c0)
j=p}else{p=A.a([],p)
for(i=0;i<c1.length;++i)p.push(i)
j=p}if(j.length===0)throw A.V("There is no page to change.")
h=A.S(s,x.fz)
s=x.j,p=x.N,g=x.K,f='You edit a family book. The person asked: """'+b8+'"""\nRules: change ONLY what they asked for and keep everything else word for word. Keep every person\'s name, date and fact exactly (a name may be written with normal capitals, not ALL CAPITALS). Keep the paragraph breaks (a blank line between paragraphs). If they ask to correct or replace a word, change it everywhere it appears in these pages, including in the titles. If they ask to rewrite, shorten, add to or improve a page, do it properly with good, natural writing.\n'+n+"\nPages: ",e=x.ez,d=x.f,a0="",a1=0
case 7:if(!(a2=j.length,a1<a2)){w=9
break}a3=a1+5
a4=B.d.dj(j,a1,Math.min(a3,a2))
a2=r?"Changing the page\u2026":"Checking pages "+(a1+1)+" to "+(a1+a4.length)+" of "+j.length+"\u2026"
b9.$2(a2,a1/j.length)
a2=A.a([],e)
for(a5=a4.length,a6=0;a6<a4.length;a4.length===a5||(0,A.H)(a4),++a6){i=a4[a6]
a7=c1[i]
a2.push(A.J(["index",i,"title",a7.a,"body",a7.b],p,g))}w=10
return A.b(m.$1(f+B.R.au(a2,null)+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","pages":[{"index":0,"title":"...","body":"..."}]}\nInclude ONLY the pages you changed, each with its full new text. If nothing needs changing in these pages, use "pages":[].\n'),$async$aiY)
case 10:l=c5
k=l==null?null:H.S4(l)
if(k==null)throw A.V(y.A)
if(a0.length===0){a2=k.h(0,"message")
a2=B.a.i(A.v(a2==null?"":a2)).length!==0}else a2=!1
if(a2)a0=B.a.i(A.v(k.h(0,"message")))
a8=k.h(0,"pages")
if(s.b(a8))for(a2=J.cJ(a8,d),a5=J.aJ(a2.a),a2=a2.$ti,a7=new A.jw(a5,a2.k("jw<1>")),a2=a2.c;a7.A();){a9=a2.a(a5.gN(a5))
b0=J.a2(a9)
b1=A.aU(b0.h(a9,"index"))
i=b1==null?null:B.h.M(b1)
if(i==null||!B.d.q(a4,i))continue
b1=b0.h(a9,"title")
b2=B.a.i(A.v(b1==null?"":b1))
a9=b0.h(a9,"body")
b3=B.a.i(A.v(a9==null?"":a9))
a9=b2.length===0
if(a9&&b3.length===0)continue
a9=a9?c1[i].a:b2
h.n(0,i,new A.y(a9,b3.length===0?c1[i].b:b3))}case 8:a1=a3
w=7
break
case 9:if(h.a!==0){s=h.$ti.k("ba<2>")
p=A.ct(new A.ba(h,s),new C.fRF(),s.k("L.E"),p)
p=H.SJ(A.q_(p,3,A.a1(p).k("L.E")).aJ(0," "))==="sw"
s=p}else s=!1
w=s?11:12
break
case 11:s=h.$ti.k("cx<1>")
b4=A.A(new A.cx(h,s),s.k("L.E"))
s=A.a([],x.L)
for(r=b4.length,a6=0;a6<b4.length;b4.length===r||(0,A.H)(b4),++a6){p=h.h(0,b4[a6])
p.toString
s.push(p)}w=13
return A.b(H.a4C(s,b9),$async$aiY)
case 13:b5=c5
for(s=J.a2(b5),i=0;i<b4.length;++i)h.n(0,b4[i],s.h(b5,i))
case 12:b9.$2("Done",1)
if(a0.length===0){s=h.a
if(s===0)s="I looked, and nothing needed changing."
else{r=s===1?"page":"pages"
r="Done. I updated "+s+" "+r+"."
s=r}}else s=a0
u=new C.aqD(s,h,null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$aiY,v)},
hKG(d,e,f){return A.cp(null,B.w.j(0.65),!1,null,new C.h16(e,f),d,null,!0,!0,x.g2)},
aqD:function aqD(d,e,f){this.a=d
this.b=e
this.c=f},
fRE:function fRE(){},
fRD:function fRD(d){this.a=d},
fRF:function fRF(){},
h16:function h16(d,e){this.a=d
this.b=e},
bEI(b1){var w=0,v=A.j(x.aD),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$bEI=A.e(function(b2,b3){if(b2===1)return A.f(b3,v)
for(;;)switch(w){case 0:if(!B.d.aS(b1,new C.fDL())){u=null
w=1
break}t=B.d.cD(b1,new C.fDM())
s=$.T()
r=new A.py(new A.p8())
q=A.wg(r,D.aUI)
p=A.K()
p.r=B.c.gp(0)
q.av(D.aUI,p)
o=A.K()
o.r=B.a_.gp(0)
o.c=3.6
o.b=B.ab
o.d=B.bF
o.e=B.dM
n=new C.fDR(t)
if(!t){for(s=b1.length,m=1/0,l=1/0,k=0,j=0,i=0;i<s;++i){h=b1[i]
if(h==null)continue
g=h.a
if(g<m)m=g
f=h.b
if(f<l)l=f
if(g>k)k=g
if(f>j)j=f}e=B.h.D(k-m,1,1e4)
d=B.h.D(j-l,1,1e4)
a0=B.h.D(478.40000000000003/e,0,147.20000000000002/d)
a1=(520-e*a0)/2
a2=(160-d*a0)/2
s=$.T()
p=A.a([],x.v)
a3=new A.aG(s.r,B.ai,null,null,p)
for(s=b1.length,a4=!1,i=0;i<b1.length;b1.length===s||(0,A.H)(b1),++i){h=b1[i]
if(h==null){a4=!1
continue}a5=a1+(h.a-m)*a0
a6=a2+(h.b-l)*a0
if(!a4){a7=new A.b0(a5,a6)
p.push(a7)
a8=a3.f
if(a8!=null)a7.ai(a8)
a3.aa()
a4=!0}else{a7=new A.aq(a5,a6)
p.push(a7)
a8=a3.f
if(a8!=null)a7.ai(a8)
a3.aa()}}q.ae(a3,o)}else{p=A.a([],x.v)
a3=new A.aG(s.r,B.ai,null,null,p)
for(s=b1.length,a4=!1,i=0;i<b1.length;b1.length===s||(0,A.H)(b1),++i){h=b1[i]
if(h==null){a4=!1
continue}a9=n.$1(h)
a7=a9.a
a8=a9.b
if(!a4){a7=new A.b0(a7,a8)
p.push(a7)
a8=a3.f
if(a8!=null)a7.ai(a8)
a3.aa()
a4=!0}else{a7=new A.aq(a7,a8)
p.push(a7)
a8=a3.f
if(a8!=null)a7.ai(a8)
a3.aa()}}q.ae(a3,o)}w=4
return A.b(r.nF().w4(520,160),$async$bEI)
case 4:w=3
return A.b(b3.hg(B.h7),$async$bEI)
case 3:b0=b3
u=b0==null?null:J.eP(B.dH.gaT(b0))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bEI,v)},
fP8(d){return C.iqd(d)},
iqd(d){var w=0,v=A.j(x.bW),u,t,s,r,q,p,o,n
var $async$fP8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=d.bki()
n=d.x!=null&&d.As(null).length===0
if(d.x!=null)t=n?D.AU:D.KE
else t=d.gVb()?D.KE:D.aPs
w=3
return A.b(C.bEI(d.ax),$async$fP8)
case 3:s=f
p.a=null
if(s!=null)p.a=A.apm(s)
r=A.a6p(null,"NGMY Cashier","Payment receipt \u2014 "+d.b)
p.b=p.c=null
q=d.x
if(q==null){p.c="Not paid yet"
p.b=D.aPs}else{p.c=C.xv(q,!0)
p.b=n?D.AU:D.KE}r.a4W(A.hbE(new C.fPa(p,d,new C.fPb(),t,n,o),null,D.bKZ,B.vK))
u=r.jB(0)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fP8,v)},
fWx(d){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$fWx=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(C.fP8(d),$async$fWx)
case 3:t=f
s=B.a.i(d.b)
r=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
q=A.aE(s,r,"_")
if(q.length>40)q=B.a.az(q,0,40)
u=Au.HM(t,"ngmy_cashier_receipt_"+(q.length===0?d.a:q)+".pdf",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fWx,v)},
fDL:function fDL(){},
fDM:function fDM(){},
fDR:function fDR(d){this.a=d},
fPb:function fPb(){},
fPa:function fPa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fP9:function fP9(){},
h1A(d,e){var w=0,v=A.j(x.H)
var $async$h1A=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,B.w.j(0.55),!0,null,new C.h1E(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h1A)
case 2:return A.h(null,v)}})
return A.i($async$h1A,v)},
bHo(d,e,f,g){return C.iyu(d,e,f,g)},
iyu(d,e,f,g){var w=0,v=A.j(x.H),u,t,s,r
var $async$bHo=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:r=null
try{t=B.a.q(e,",")?B.d.gak(e.split(",")):e
r=B.cN.aN(t)}catch(q){r=null}if(r==null||r.length===0){d.L(x.q).f.T(D.fFY)
w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.h1w(g,r,f),d,null,!0,!0,x.H),$async$bHo)
case 3:case 1:return A.h(u,v)}})
return A.i($async$bHo,v)},
h1F(d,e){var w=0,v=A.j(x.H)
var $async$h1F=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,null,!0,null,new C.h1I(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h1F)
case 2:return A.h(null,v)}})
return A.i($async$h1F,v)},
b0N:function b0N(d,e){this.c=d
this.a=e},
ca1:function ca1(){},
bdY:function bdY(d,e){this.b=d
this.a=e},
h1E:function h1E(d,e){this.a=d
this.b=e},
h1B:function h1B(d){this.a=d},
h1C:function h1C(d,e,f){this.a=d
this.b=e
this.c=f},
h1D:function h1D(d,e){this.a=d
this.b=e},
h1w:function h1w(d,e,f){this.a=d
this.b=e
this.c=f},
h1u:function h1u(d){this.a=d},
h1v:function h1v(d,e,f){this.a=d
this.b=e
this.c=f},
h1I:function h1I(d,e){this.a=d
this.b=e},
h1G:function h1G(d){this.a=d},
h1H:function h1H(d,e,f){this.a=d
this.b=e
this.c=f},
fIW(d,e){var w=0,v=A.j(x.y),u,t
var $async$fIW=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a45(d),$async$fIW)
case 3:t=g
J.mS(t,new C.fIX(e))
u=A.ajC(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fIW,v)},
fIX:function fIX(d){this.a=d},
aqQ:function aqQ(d,e,f){this.c=d
this.d=e
this.a=f},
aFs:function aFs(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dQC:function dQC(d,e){this.a=d
this.b=e},
dQn:function dQn(d,e){this.a=d
this.b=e},
dQq:function dQq(d,e,f){this.a=d
this.b=e
this.c=f},
dQp:function dQp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dQo:function dQo(d,e){this.a=d
this.b=e},
dQr:function dQr(d,e){this.a=d
this.b=e},
dQl:function dQl(){},
dQm:function dQm(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dQk:function dQk(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dQ5:function dQ5(d){this.a=d},
dQ6:function dQ6(d,e,f){this.a=d
this.b=e
this.c=f},
dQ7:function dQ7(d,e){this.a=d
this.b=e},
dQ4:function dQ4(d){this.a=d},
dQc:function dQc(d,e){this.a=d
this.b=e},
dQ3:function dQ3(d){this.a=d},
dQd:function dQd(d,e,f){this.a=d
this.b=e
this.c=f},
dQe:function dQe(d,e,f){this.a=d
this.b=e
this.c=f},
dQ2:function dQ2(d,e){this.a=d
this.b=e},
dQf:function dQf(d,e,f){this.a=d
this.b=e
this.c=f},
dQ1:function dQ1(d,e){this.a=d
this.b=e},
dQg:function dQg(d,e){this.a=d
this.b=e},
dQ0:function dQ0(d){this.a=d},
dQh:function dQh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dPZ:function dPZ(){},
dPT:function dPT(d){this.a=d},
dPU:function dPU(d){this.a=d},
dQ_:function dQ_(d,e){this.a=d
this.b=e},
dQi:function dQi(d,e){this.a=d
this.b=e},
dPY:function dPY(d){this.a=d},
dQj:function dQj(d){this.a=d},
dPX:function dPX(){},
dQ8:function dQ8(d,e){this.a=d
this.b=e},
dPW:function dPW(d){this.a=d},
dQ9:function dQ9(d,e,f){this.a=d
this.b=e
this.c=f},
dPV:function dPV(d,e){this.a=d
this.b=e},
dPS:function dPS(d,e){this.a=d
this.b=e},
dQa:function dQa(d){this.a=d},
dQb:function dQb(d,e,f){this.a=d
this.b=e
this.c=f},
dQF:function dQF(){},
dQG:function dQG(d,e){this.a=d
this.b=e},
dQD:function dQD(d){this.a=d},
dQE:function dQE(d){this.a=d},
dQz:function dQz(d,e){this.a=d
this.b=e},
dQA:function dQA(d){this.a=d},
dQs:function dQs(d,e,f){this.a=d
this.b=e
this.c=f},
dQt:function dQt(d,e,f){this.a=d
this.b=e
this.c=f},
dQu:function dQu(d,e,f){this.a=d
this.b=e
this.c=f},
dQv:function dQv(d,e,f){this.a=d
this.b=e
this.c=f},
dQw:function dQw(d,e,f){this.a=d
this.b=e
this.c=f},
dQx:function dQx(d,e,f){this.a=d
this.b=e
this.c=f},
dQy:function dQy(d,e,f){this.a=d
this.b=e
this.c=f},
dQH:function dQH(){},
dQI:function dQI(){},
dQJ:function dQJ(){},
dQK:function dQK(d){this.a=d},
dQB:function dQB(d,e){this.a=d
this.b=e},
hGs(d){return B.d.dt(D.a61,new C.fJH(d),new C.fJI())},
v_:function v_(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.as=o},
fJH:function fJH(d){this.a=d},
fJI:function fJI(){},
amZ:function amZ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aXu:function aXu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UE:function UE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhB:function bhB(){this.d=$
this.c=this.a=null},
dj_:function dj_(d,e){this.a=d
this.b=e},
diY:function diY(d,e){this.a=d
this.b=e},
diZ:function diZ(){},
dj0:function dj0(d,e){this.a=d
this.b=e},
hpQ(d){var w,v,u,t=d.h(0,"id")
t=J.m(t==null?"":t)
w=d.h(0,"title")
w=J.m(w==null?"":w)
v=d.h(0,"body")
v=J.m(v==null?"":v)
u=d.h(0,"updatedAt")
u=A.bm(J.m(u==null?"":u))
return new C.nK(t,w,v,u==null?new A.Y(Date.now(),0,!1):u)},
M9(d,e){return C.ioQ(d,e)},
ioQ(d,e){var w=0,v=A.j(x.d),u,t=2,s=[],r,q,p,o,n,m,l
var $async$M9=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.I)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$M9)
case 7:r=g
o=B.a.i(d.toLowerCase())
q=A.aZ(J.t(r.a,"ngmy_family_book_v1_"+o+"_"+e))
if(q==null||q.length===0){o=A.a([],x.I)
u=o
w=1
break}p=B.R.aM(0,q,null)
if(!x.j.b(p)){o=A.a([],x.I)
u=o
w=1
break}o=J.cJ(p,x.f)
o=A.ct(o,new C.fMB(),o.$ti.k("L.E"),x.B)
n=A.a1(o).k("X<L.E>")
o=A.A(new A.X(o,new C.fMC(),n),n.k("L.E"))
B.d.b_(o,new C.fMD())
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a([],x.I)
u=o
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$M9,v)},
BL(d,e,f){var w=0,v=A.j(x.H),u,t,s,r
var $async$BL=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}w=3
return A.b(A.aB(),$async$BL)
case 3:t=h
s=B.a.i(d.toLowerCase())
r=J.b9(f,new C.h09(),x.a)
r=A.A(r,r.$ti.k("ak.E"))
w=4
return A.b(t.aF("String","ngmy_family_book_v1_"+s+"_"+e,B.R.au(r,null)),$async$BL)
case 4:case 1:return A.h(u,v)}})
return A.i($async$BL,v)},
aTy(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$aTy=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.M9(d,e),$async$aTy)
case 2:u=h
t=J.cL(u)
s=t.bp(u,new C.h8x(f))
if(s===-1)t.cf(u,0,f)
else t.n(u,s,f)
w=3
return A.b(C.BL(d,e,u),$async$aTy)
case 3:return A.h(null,v)}})
return A.i($async$aTy,v)},
bFc(d,e,f){var w=0,v=A.j(x.H),u
var $async$bFc=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.M9(d,e),$async$bFc)
case 2:u=h
J.mS(u,new C.fIO(f))
w=3
return A.b(C.BL(d,e,u),$async$bFc)
case 3:return A.h(null,v)}})
return A.i($async$bFc,v)},
bFu(d,e){return C.ioP(d,e)},
ioP(a2,a3){var w=0,v=A.j(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$bFu=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bFu)
case 7:r=a5
o=B.a.i(a2.toLowerCase())
q=A.aZ(J.t(r.a,"ngmy_family_book_cover_v1_"+o+"_"+a3))
if(q==null||q.length===0){u=D.PT
w=1
break}p=B.R.aM(0,q,null)
if(x.f.b(p)){o=A.a4(p,x.N,x.z)
n=o.h(0,"style")
n=J.m(n==null?"leather":n)
m=o.h(0,"title")
m=J.m(m==null?"":m)
l=o.h(0,"subtitle")
l=J.m(l==null?"":l)
k=A.aU(o.h(0,"emblem"))
k=k==null?null:B.h.M(k)
if(k==null)k=0
if(D.El.an(0,o.h(0,"foil")))j=A.cU(o.h(0,"foil"))
else j=J.z(o.h(0,"silver"),!0)?"silver":"gold"
i=A.aU(o.h(0,"titleSize"))
if(i==null)i=null
i=B.h.D(i==null?25:i,18,36)
h=B.d.q(D.a7P,o.h(0,"position"))?A.cU(o.h(0,"position")):"middle"
g=B.d.q(D.a76,o.h(0,"frame"))?A.cU(o.h(0,"frame")):"double"
f=B.d.q(D.a72,o.h(0,"texture"))?A.cU(o.h(0,"texture")):"leather"
e=o.h(0,"author")
e=J.m(e==null?"":e)
d=J.z(o.h(0,"ribbon"),!1)
o=B.d.q(D.dc8,o.h(0,"header"))?A.cU(o.h(0,"header")):"classic"
o=new C.IN(n,m,l,k,j,i,h,g,f,e,!d,o)}else o=D.PT
u=o
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
u=D.PT
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bFu,v)},
Te(d,e,f){return C.iy0(d,e,f)},
iy0(d,e,f){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$Te=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}t=4
w=7
return A.b(A.aB(),$async$Te)
case 7:r=h
w=8
return A.b(r.aF("String","ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+e,B.R.au(f.aj(),null)),$async$Te)
case 8:t=2
w=6
break
case 4:t=3
p=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Te,v)},
SD(d,e){return C.ioR(d,e)},
ioR(d,e){var w=0,v=A.j(x.dy),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$SD=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.s)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$SD)
case 7:r=g
q=r.nT("ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e)
if(q!=null){n=A.A(q,x.N)
u=n
w=1
break}j=J
w=8
return A.b(C.M9(d,e),$async$SD)
case 8:if(!j.cM(g)){n=B.a.i(d.toLowerCase())
m=J.m5(r.a,"ngmy_family_book_cover_v1_"+n+"_"+e)}else m=!0
p=m
n=x.s
o=p?A.a(["main"],n):A.a([],n)
w=9
return A.b(r.aF("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,o),$async$SD)
case 9:u=o
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
n=A.a([],x.s)
u=n
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$SD,v)},
aih(d,e){var w=0,v=A.j(x.T),u,t,s,r
var $async$aih=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.SD(d,e),$async$aih)
case 3:s=g
r=J.a2(s)
if(r.gI(s)>=6){u=null
w=1
break}t=r.q(s,"main")?""+1000*Date.now()+"_"+r.gI(s):"main"
r.K(s,t)
w=5
return A.b(A.aB(),$async$aih)
case 5:w=4
return A.b(g.aF("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$aih)
case 4:u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$aih,v)},
a4O(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$a4O=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.SD(d,e),$async$a4O)
case 2:s=h
J.fI(s,f)
w=3
return A.b(A.aB(),$async$a4O)
case 3:u=h
w=4
return A.b(u.aF("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$a4O)
case 4:t=f==="main"?e:e+"~"+f
w=5
return A.b(u.U(0,"ngmy_family_book_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4O)
case 5:w=6
return A.b(u.U(0,"ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4O)
case 6:return A.h(null,v)}})
return A.i($async$a4O,v)},
nK:function nK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fMB:function fMB(){},
fMC:function fMC(){},
fMD:function fMD(){},
h09:function h09(){},
h8x:function h8x(d){this.a=d},
fIO:function fIO(d){this.a=d},
IN:function IN(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
bSK:function bSK(d){this.a=d},
iyj(d,e,f,g,h,i,j){return A.a8(d,!1).cg(A.ek(new C.h0L(j,i,f,e,h,g),!0,null,x.H))},
SA(d,e,f,g,h){var w=0,v=A.j(x.y),u,t,s,r,q,p,o,n,m,l,k
var $async$SA=A.e(function(i,j){if(i===1)return A.f(j,v)
for(;;)switch(w){case 0:w=3
return A.b(C.SD(h,g),$async$SA)
case 3:k=j
if(d.e==null){u=!1
w=1
break}if(J.aa(k)>=6){d.L(x.q).f.T(D.aX5)
u=!1
w=1
break}w=4
return A.b(C.hKG(d,f,e),$async$SA)
case 4:t=j
if(t==null||d.e==null){u=!1
w=1
break}w=5
return A.b(C.aih(h,g),$async$SA)
case 5:s=j
if(s==null){u=!1
w=1
break}r=s==="main"?g:g+"~"+s
q=1000*Date.now()
p=A.a([],x.I)
for(o=t.d,n=0;n<o.length;++n){m=o[n]
l=B.a.i(m.a)
if(l.length===0)l="Page "+(n+1)
p.push(new C.nK(""+(q+n),l,B.a.i(m.b),new A.Y(Date.now(),0,!1)))}w=6
return A.b(C.BL(h,r,p),$async$SA)
case 6:p=B.a.i(t.a)
w=p.length!==0?7:8
break
case 7:w=9
return A.b(C.Te(h,r,new C.IN("leather",p,"",0,"gold",25,"middle","double","leather","",!0,"classic")),$async$SA)
case 9:case 8:u=!0
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$SA,v)},
h0L:function h0L(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a0l:function a0l(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aCx:function aCx(d,e){var _=this
_.d=d
_.e=!0
_.f=$
_.r=-1
_.x=_.w=!1
_.y=e
_.Q=_.z=$
_.as=!1
_.c=_.a=null},
djJ:function djJ(d){this.a=d},
djI:function djI(d,e){this.a=d
this.b=e},
djx:function djx(d,e){this.a=d
this.b=e},
dju:function dju(d,e){this.a=d
this.b=e},
dj1:function dj1(d){this.a=d},
dj2:function dj2(d,e){this.a=d
this.b=e},
djy:function djy(d){this.a=d},
dja:function dja(d){this.a=d},
dj8:function dj8(d){this.a=d},
dj9:function dj9(d){this.a=d},
djb:function djb(d){this.a=d},
djv:function djv(d){this.a=d},
djw:function djw(){},
dj6:function dj6(d){this.a=d},
dj7:function dj7(d,e){this.a=d
this.b=e},
djc:function djc(d){this.a=d},
djd:function djd(d,e){this.a=d
this.b=e},
djH:function djH(d){this.a=d},
djG:function djG(d,e){this.a=d
this.b=e},
djF:function djF(d){this.a=d},
djq:function djq(){},
djr:function djr(d){this.a=d},
djs:function djs(d){this.a=d},
djp:function djp(d){this.a=d},
djn:function djn(d){this.a=d},
djm:function djm(d){this.a=d},
djo:function djo(d){this.a=d},
dj3:function dj3(d,e){this.a=d
this.b=e},
djt:function djt(d,e){this.a=d
this.b=e},
djg:function djg(d){this.a=d},
djh:function djh(d){this.a=d},
djf:function djf(){},
dji:function dji(d){this.a=d},
djj:function djj(d){this.a=d},
djk:function djk(d,e){this.a=d
this.b=e},
djl:function djl(d,e,f){this.a=d
this.b=e
this.c=f},
dje:function dje(d,e){this.a=d
this.b=e},
djA:function djA(d){this.a=d},
djz:function djz(){},
djB:function djB(d){this.a=d},
djC:function djC(d){this.a=d},
djD:function djD(d){this.a=d},
djE:function djE(d,e){this.a=d
this.b=e},
dj4:function dj4(d){this.a=d},
dj5:function dj5(d){this.a=d},
a0p:function a0p(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bi_:function bi_(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dlv:function dlv(d){this.a=d},
dlw:function dlw(d){this.a=d},
dlu:function dlu(d){this.a=d},
dlx:function dlx(d){this.a=d},
dlt:function dlt(d){this.a=d},
dly:function dly(d){this.a=d},
dls:function dls(d){this.a=d},
dlz:function dlz(d,e){this.a=d
this.b=e},
dlr:function dlr(d,e){this.a=d
this.b=e},
dlA:function dlA(d,e){this.a=d
this.b=e},
a0n:function a0n(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agI:function agI(d,e,f){this.a=d
this.b=e
this.c=f},
aCA:function aCA(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
djY:function djY(d,e){this.a=d
this.b=e},
djX:function djX(d,e){this.a=d
this.b=e},
dk1:function dk1(d){this.a=d},
dk0:function dk0(d,e){this.a=d
this.b=e},
djZ:function djZ(d){this.a=d},
dk_:function dk_(d){this.a=d},
dk2:function dk2(d){this.a=d},
dk3:function dk3(d){this.a=d},
djW:function djW(d,e){this.a=d
this.b=e},
djV:function djV(d,e){this.a=d
this.b=e},
GY:function GY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_y:function a_y(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cRa:function cRa(d){this.a=d},
cRb:function cRb(){},
cRc:function cRc(d){this.a=d},
bf9:function bf9(d,e,f){this.b=d
this.c=e
this.a=f},
bf0:function bf0(d,e){this.b=d
this.a=e},
v0:function v0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_U:function a_U(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bf7:function bf7(){var _=this
_.r=_.f=_.e=_.d=$
_.c=_.a=null},
dad:function dad(d,e,f){this.a=d
this.b=e
this.c=f},
dac:function dac(d,e){this.a=d
this.b=e},
daC:function daC(d){this.a=d},
dap:function dap(){},
daD:function daD(d){this.a=d},
dao:function dao(){},
daE:function daE(d,e){this.a=d
this.b=e},
dan:function dan(d,e){this.a=d
this.b=e},
daF:function daF(d,e){this.a=d
this.b=e},
dam:function dam(d,e){this.a=d
this.b=e},
daG:function daG(d){this.a=d},
dal:function dal(){},
daH:function daH(d,e){this.a=d
this.b=e},
dak:function dak(d,e){this.a=d
this.b=e},
daI:function daI(d){this.a=d},
dax:function dax(d,e){this.a=d
this.b=e},
daJ:function daJ(d){this.a=d},
daK:function daK(d){this.a=d},
daM:function daM(d){this.a=d},
daN:function daN(d){this.a=d},
daw:function daw(d,e){this.a=d
this.b=e},
daO:function daO(d,e){this.a=d
this.b=e},
aJw:function aJw(d){this.a=d},
bkx:function bkx(d){this.a=d},
bdk:function bdk(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.a=l},
an_:function an_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a2E:function a2E(d,e){this.a=d
this.b=e},
an0:function an0(d,e,f,g,h,i){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=f
_.x=$
_.z=_.y=null
_.Q=g
_.cx=_.CW=_.ay=_.ax=_.at=_.as=0
_.cy=0.35
_.db=""
_.dx=0
_.fr=_.dy=!1
_.bv$=h
_.ab$=i
_.c=_.a=null},
bSU:function bSU(d){this.a=d},
bSO:function bSO(d){this.a=d},
bSN:function bSN(d,e){this.a=d
this.b=e},
bSX:function bSX(d){this.a=d},
bSP:function bSP(d){this.a=d},
bSQ:function bSQ(d){this.a=d},
bST:function bST(d){this.a=d},
bSS:function bSS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSV:function bSV(d,e){this.a=d
this.b=e},
bSW:function bSW(){},
bSR:function bSR(d){this.a=d},
bSL:function bSL(d,e){this.a=d
this.b=e},
bSM:function bSM(d){this.a=d},
bq2:function bq2(d,e){this.b=d
this.a=e},
aCy:function aCy(){},
iP(d,e){var w
$.T()
w=A.K()
w.b=B.ab
w.c=e
w.r=d.gp(0)
w.d=B.bF
w.e=B.dM
return w},
bEK(d,e,f,g,h,i,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.c
J.bq(j.save())
j.translate(e.a,e.b)
d.mU(0,a0?-f:f,f)
w=A.bX(B.h8,8,36)
v=B.w.j(0.3)
u=$.T()
t=A.K()
t.r=v.gp(0)
d.c3(w,t)
w=a1===D.Yz
s=w?Math.sin(g*5*a2):0
r=w?Math.abs(Math.sin(g*10*a2))*1.6:0
q=h.a
w=h.b
v=A.ap(w,B.w,0.3)
v.toString
if(!a3){v=s*7
d.ah(D.eFK,new A.k(-4+v,-2),C.iP(q,5))
d.ah(D.eDk,new A.k(4-v,-2),C.iP(q,5))}else{t=A.bX(B.Kv,14,40)
p=A.K()
p.r=v.gp(0)
d.c3(t,p)}v=u.r
u=x.v
o=new A.aG(v,B.ai,k,k,A.a([],u))
t=-64-r
o.E(new A.b0(-11,t))
o.E(new A.cs(-15,-40,-14,a3?-12:-18))
o.E(new A.aq(14,a3?-12:-18))
o.E(new A.cs(15,-40,11,t))
o.E(new A.by())
t=A.K()
t.r=w.gp(0)
d.ae(o,t)
u=new A.aG(v,B.ai,k,k,A.a([],u))
u.E(new A.b0(-12,-50-r))
v=-46-r
u.E(new A.aq(12,v))
u.E(new A.aq(12.5,-42-r))
u.E(new A.aq(-12.5,v))
u.E(new A.by())
v=A.K()
v.r=h.c.gp(0)
d.ae(u,v)
switch(a1.a){case 2:w=Math.sin(g*3.4)
break
case 3:w=Math.sin(g*7.5)
break
default:w=s
break}if(a1===D.b4m){n=-52+w*14
d.ah(new A.k(10,n-22),new A.k(10,n+44),C.iP(F.Gz,3.4))
d.ah(D.eG0,new A.k(9,n),C.iP(q,4))
d.ah(D.eDL,new A.k(10,n),C.iP(q,4))}else if(a1===D.b4n){d.ah(D.eER,new A.k(-8,-26-Math.max(0,w)*6),C.iP(q,4))
d.ah(D.eBO,new A.k(8,-26-Math.max(0,-w)*6),C.iP(q,4))}else{w=s*3
v=-38-r
d.ah(D.eEV,new A.k(-12-w,v),C.iP(q,4))
d.ah(D.aOn,new A.k(12+w,v),C.iP(q,4))}w=A.K()
w.r=q.gp(0)
d.av(D.fsT,w)
m=new A.k(0,-77-r)
w=A.bX(m,22,19)
v=A.K()
v.r=q.gp(0)
d.c3(w,v)
w=h.y
if(w!=null){v=A.bX(m.X(0,K.vI),15,24)
u=A.K()
u.r=w.gp(0)
d.c3(v,u)
u=m.X(0,D.eBI)
v=A.K()
v.r=w.gp(0)
d.O(u,4,v)}else{w=A.bX(m.X(0,B.ro),23,20)
v=h.d
u=A.K()
u.r=v.gp(0)
d.cT(w,3.2986722862692828,2.827433388230814,!0,u)
w=h.e
if(w===3){d.ah(m.X(0,D.eFZ),m.X(0,D.eEP),C.iP(v,2.2))
d.ah(m.X(0,D.eDK),m.X(0,D.eBF),C.iP(v,2.2))}if(w===4){w=m.X(0,D.eG2)
u=A.K()
u.r=v.gp(0)
d.O(w,6,u)
u=m.X(0,D.eDM)
w=A.K()
w.r=v.gp(0)
d.O(u,6,w)}}w=m.X(0,D.eEE)
v=A.K()
v.r=B.ie.gp(0)
d.O(w,0.9,v)
v=m.X(0,D.eEt)
w=A.K()
w.r=B.ie.gp(0)
d.O(v,0.9,w)
if(i){l=m.X(0,K.aa0)
w=A.bX(l,21,22)
v=A.K()
v.r=D.lA.gp(0)
d.c3(w,v)
v=A.bX(l.X(0,K.aOk),5,12)
w=A.K()
w.r=D.bjL.gp(0)
d.c3(v,w)
d.ah(l.X(0,D.eFV),l.X(0,K.aOI),C.iP(B.cV,1.4))
d.ah(D.aOn,new A.k(15,-88-r),C.iP(q,3.6))}j.restore()},
hEY(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=d.c
J.bq(r.save())
w=e.a
r.translate(w,e.b-h.x*f)
d.bS(0,f)
v=A.bX(B.dV,18,96)
u=B.w.j(0.28)
$.T()
t=A.K()
t.r=u.gp(0)
d.c3(v,t)
t=A.bX(B.dV,11,70)
v=B.w.j(0.2)
u=A.K()
u.r=v.gp(0)
d.c3(t,u)
d.lJ(D.aUM,A.K())
C.icR(d,g,h,i,j)
s=(k==null?D.aa5:k).a-w>=0?1:-1
w=A.K()
w.a=B.MZ
w.sam(A.jL(new A.k(s*70,-60),new A.k(-s*70,-60),A.a([D.akd.j(0.5),D.akd.j(0.12),D.brq.j(0.22)],x.O),A.a([0,0.55,1],x.n),B.x,null))
d.av(D.aUM,w)
r.restore()
r.restore()},
icR(a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,a0=A.ap(d,B.w,0.28)
a0.toString
w=A.ap(d,B.c,0.16)
w.toString
v=a2.b
u=A.ap(v,B.w,0.32)
u.toString
t=Math.sin(a4*1.9+a5)*0.8
s=a2.w
r=s?1.06:1
q=s?0.86:1
s=A.bv(D.fsU,B.tR)
p=$.T()
o=A.K()
o.r=u.gp(0)
a1.ap(s,o)
o=A.bv(D.fsQ,B.hD)
s=A.ap(v,B.w,0.18)
s.toString
n=A.K()
n.r=s.gp(0)
a1.ap(o,n)
n=A.bv(D.ft2,B.hD)
o=A.ap(v,B.w,0.1)
o.toString
s=A.K()
s.r=o.gp(0)
a1.ap(n,s)
s=A.K()
s.r=d.gp(0)
a1.c3(D.fsW,s)
s=A.K()
s.r=d.gp(0)
a1.c3(D.frF,s)
s=a1.c
J.bq(s.save())
s.translate(a3.w,0)
J.bq(s.save())
a1.mU(0,q,q*(1+t*0.012))
o=a2.f
m=o&&!a2.r?25:28
n=x.v
l=new A.aG(p.r,B.ai,e,e,A.a([],n))
p=-m
k=p+2
l.E(new A.b0(k,-58))
l.E(new A.cs(p-3,-62,p,-52))
l.E(new A.aq(p+4,-14))
l.E(new A.aq(m-4,-14))
l.E(new A.aq(m,-52))
l.E(new A.cs(m+3,-62,m-2,-58))
l.E(new A.cs(0,-70,k,-58))
l.E(new A.by())
k=A.K()
k.r=v.gp(0)
a1.ae(l,k)
J.bq(s.save())
a1.nC(0,l)
switch(a2.x){case 1:for(j=0;j<5;++j){u=j*5
k=D.djF[j]
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=5
i.r=k.gp(0)
i.d=B.bF
i.e=B.dM
a1.ah(new A.k(-34+u,-64),new A.k(14+u,-14),i)}break
case 2:for(k=a2.c,h=-56;h<-14;h+=11)for(g=-26+B.n.F(B.n.aq(h,11),2)*6;g<28;g+=12){i=k.j(0.85)
$.T()
f=new A.as(B.U,B.T,B.W,B.X,B.V)
f.r=i.gp(0)
a1.O(new A.k(g,h),3.6,f)
f=new A.as(B.U,B.T,B.W,B.X,B.V)
f.r=u.gp(0)
a1.O(new A.k(g,h),1.6,f)}break
case 3:for(u=a2.c,g=-28;g<30;g+=8){k=u.j(0.7)
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=1.6
i.r=k.gp(0)
i.d=B.bF
i.e=B.dM
a1.ah(new A.k(g,-64),new A.k(g,-14),i)}for(h=-60;h<-14;h+=8){k=u.j(0.7)
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=1.6
i.r=k.gp(0)
i.d=B.bF
i.e=B.dM
a1.ah(new A.k(-30,h),new A.k(30,h),i)}break
default:a1.ah(D.eFn,D.eCt,C.iP(a2.c.j(0.9),3))}a1.ah(D.eFW,D.eEX,C.iP(B.w.j(0.18),1.6))
a1.ah(D.eBN,K.aOp,C.iP(B.w.j(0.18),1.6))
u=B.w.j(0.12)
k=$.T()
i=A.K()
i.r=u.gp(0)
a1.av(D.frB,i)
s.restore()
i=A.K()
i.r=a0.gp(0)
a1.av(D.frP,i)
n=new A.aG(k.r,B.ai,e,e,A.a([],n))
n.E(new A.b0(-9,-66))
n.E(new A.cs(0,-57,9,-66))
n.E(new A.cs(0,-60,-9,-66))
k=A.K()
k.r=d.gp(0)
a1.ae(n,k)
if(a2.e!==1)u=a2.r&&!o
else u=!0
if(u)a1.cT(D.fs_,0.1,2.941592653589793,!1,C.iP(a2.c,2.2))
s.restore()
u=-56*q
o=a3.Q
if(o==null)o=D.aab
n=25*q
k=23*q
i=9*q
C.hAq(a1,new A.k(p*q+2,u),o,n,k,-1,v,d,i)
o=a3.as
p=o==null?D.EP:o
C.hAq(a1,new A.k(m*q-2,u),p,n,k,1,v,d,i)
if(a3.at){a1.ah(D.eDd,D.eD9,C.iP(D.alb,4))
a1.ah(D.eDb,D.eD7,C.iP(D.H_.j(0.7),1.4))
u=A.K()
u.r=B.cV.gp(0)
a1.O(D.eDa,5,u)}s.restore()
u=a3.w
p=a3.e
o=a3.r
J.bq(s.save())
s.translate(u*1.2+p*4,-88+o-t*0.4)
a1.jM(0,a3.f)
a1.bS(0,r)
C.icO(a1,a2,a3,a4,a5,d,a0,w)
s.restore()},
hAq(d,e,f,g,h,i,j,k,l){var w,v,u,t,s=f.aw(0,e),r=s.gcC(),q=r===0?B.h8:s.eA(0,r),p=B.h.D(r,Math.abs(g-h)+0.5,g+h-0.5),o=g*g,n=(o-h*h+p*p)/(2*p),m=Math.sqrt(Math.max(0,o-n*n))
o=-q.b
w=q.a
v=new A.k(o,w)
if(o*i<0)v=new A.k(-o,-w)
u=e.X(0,q.aG(0,n)).X(0,v.aG(0,m))
t=e.X(0,q.aG(0,p))
d.ah(e,u,C.iP(j,l))
o=A.ap(j,B.w,0.2)
o.toString
d.ah(e,u,C.iP(o,l*0.35))
d.ah(u,t,C.iP(k,l*0.78))
o=A.ap(k,B.w,0.22)
o.toString
d.ah(u,t,C.iP(o,l*0.22))
$.T()
o=A.K()
o.r=j.gp(0)
d.O(u,l*0.55,o)
o=A.bX(t,l*1.15,l)
w=A.K()
w.r=k.gp(0)
d.c3(o,w)
w=-l
w=t.X(0,new A.k(i*w*0.45,w*0.1))
o=A.K()
o.r=k.gp(0)
d.O(w,l*0.28,o)},
icO(c2,c3,c4,c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=c3.d,c1=c3.e
if(c1===3||c1===4){w=A.bX(B.vH,40,38)
$.T()
v=A.K()
v.r=c0.gp(0)
c2.c3(w,v)}if(c1===4){$.T()
w=A.K()
w.r=c0.gp(0)
c2.O(D.eF4,9.5,w)
w=A.K()
w.r=c0.gp(0)
c2.O(D.eC3,9.5,w)}w=A.bX(D.eGj,10,6)
v=$.T()
u=A.K()
u.r=c8.gp(0)
c2.c3(w,u)
u=A.bX(D.eEB,10,6)
w=A.K()
w.r=c8.gp(0)
c2.c3(u,w)
v=v.r
w=x.v
t=new A.aG(v,B.ai,b9,b9,A.a([],w))
t.E(new A.b0(0,-20))
t.E(new A.i3(13,-20,17,-9,16,2))
t.E(new A.i3(15,13,8,20,0,20))
t.E(new A.i3(-8,20,-15,13,-16,2))
t.E(new A.i3(-17,-9,-13,-20,0,-20))
t.E(new A.by())
u=A.K()
u.sam(A.wq(D.eFM,28,A.a([c9,c7,c8],x.O),A.a([0,0.55,1],x.n),B.x,b9,b9,0))
c2.ae(t,u)
u=c3.r
if(u){s=C.iP(c8.j(0.5),0.8)
c2.cT(D.ft4,3.455751918948773,2.5132741228718345,!1,s)
c2.cT(D.frI,3.455751918948773,2.5132741228718345,!1,s)
c2.ah(D.eF1,K.aOT,s)
c2.ah(D.eC_,D.eBR,s)
c2.cT(D.frZ,2.2,1.4,!1,s)
c2.cT(D.frG,-0.4,1.4,!1,s)}switch(c1){case 0:for(r=0;r<16;++r){q=3.141592653589793*(1.02+0.96*r/15)
p=Math.cos(q)
o=Math.sin(q)
n=new A.as(B.U,B.T,B.W,B.X,B.V)
n.r=c0.gp(0)
c2.O(new A.k(p*14.5,-3+o*17.5),4.3,n)}p=A.K()
p.r=c0.gp(0)
c2.cT(D.fsd,3.141592653589793,3.141592653589793,!0,p)
break
case 1:p=new A.aG(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-15,-11))
p.E(new A.cs(0,-30,15,-11))
p.E(new A.aq(13,-6))
p.E(new A.cs(0,-12,-13,-6))
p.E(new A.by())
o=A.K()
o.r=c3.c.gp(0)
c2.ae(p,o)
c2.ah(D.eET,D.eBS,C.iP(G.nr,1.4))
o=A.K()
o.r=c0.gp(0)
c2.O(D.eF7,3,o)
o=A.K()
o.r=c0.gp(0)
c2.O(D.eC4,3,o)
o=new A.aG(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(-13,6))
o.E(new A.cs(-12,22,0,26))
o.E(new A.cs(12,22,13,6))
o.E(new A.cs(8,13,0,12))
o.E(new A.cs(-8,13,-13,6))
o.E(new A.by())
p=A.K()
p.r=B.j0.gp(0)
c2.ae(o,p)
p=new A.aG(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-7,8))
p.E(new A.cs(0,6,7,8))
p.E(new A.cs(0,10.5,-7,8))
o=A.K()
o.r=B.bN.gp(0)
c2.ae(p,o)
break
case 2:m=c3.y
if(m==null)m=c3.b
p=new A.aG(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-17,-4))
p.E(new A.cs(-20,-27,0,-29))
p.E(new A.cs(20,-27,17,-4))
p.E(new A.cs(0,-14,-17,-4))
p.E(new A.by())
o=A.K()
o.r=m.gp(0)
c2.ae(p,o)
o=A.ap(m,B.w,0.3)
o.toString
c2.cT(D.fsk,3.4,2.5,!1,C.iP(o,1.4))
o=A.ap(m,B.c,0.3)
o.toString
c2.cT(D.fs6,3.6,2.2,!1,C.iP(o,1.2))
o=new A.aG(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(11,-22))
o.E(new A.cs(27,-34,25,-19))
o.E(new A.cs(18,-18,11,-22))
p=A.ap(m,B.c,0.1)
p.toString
n=A.K()
n.r=p.gp(0)
c2.ae(o,n)
n=new A.aG(v,B.ai,b9,b9,A.a([],w))
n.E(new A.b0(11,-22))
n.E(new A.cs(24,-12,27,-26))
n.E(new A.cs(18,-22,11,-22))
o=A.ap(m,B.w,0.2)
o.toString
p=A.K()
p.r=o.gp(0)
c2.ae(n,p)
p=A.K()
p.r=c3.c.gp(0)
c2.O(D.eBT,3,p)
break
case 3:p=A.K()
p.r=c0.gp(0)
c2.cT(D.fsh,3.204424506661589,3.015928947446201,!0,p)
for(r=-3;r<=3;++r){p=A.ap(c0,B.c,0.18)
p.toString
o=new A.as(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=0.9
o.r=p.gp(0)
o.d=B.bF
o.e=B.dM
c2.ah(new A.k(r*3.6,-19+Math.abs(r)*0.8),new A.k(r*4.6,-4),o)}for(p=c3.c,l=0;l<2;++l){k=D.dzi[l]
o=new A.as(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=4.5
o.r=c0.gp(0)
o.d=B.bF
o.e=B.dM
c2.ah(new A.k(k,0),new A.k(k*1.12,22),o)
for(j=0;j<3;++j){o=new A.as(B.U,B.T,B.W,B.X,B.V)
o.r=p.gp(0)
c2.O(new A.k(k*(1+j*0.04),7+j*6.5),1.8,o)}}break
case 4:p=A.K()
p.r=c0.gp(0)
c2.cT(D.fsg,3.204424506661589,3.015928947446201,!0,p)
p=A.ap(c0,B.c,0.25)
p.toString
c2.ah(K.aa0,K.aa_,C.iP(p,1))
break
default:p=A.K()
p.r=c0.gp(0)
c2.cT(D.frJ,3.267256359733385,2.8902652413026098,!0,p)}i=B.h.D(c4.b,0,1)*0.4+0.1
p=A.bX(D.eG5,5,8)
o=D.ahm.j(i)
n=A.K()
n.r=o.gp(0)
c2.c3(p,n)
n=A.bX(D.eEM,5,8)
p=D.ahm.j(i)
o=A.K()
o.r=p.gp(0)
c2.c3(n,o)
h=c4.e*2.4
o=new A.aG(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(h-0.6,-2))
o.E(new A.cs(h-3.4,6,h-2.6,7.4))
o.E(new A.cs(h,8.8,h+2.6,7.4))
c2.ae(o,C.iP(c8.j(0.75),1.1))
o=A.K()
o.r=c8.gp(0)
c2.O(new A.k(h-1.5,7.2),0.7,o)
o=A.K()
o.r=c8.gp(0)
c2.O(new A.k(h+1.5,7.2),0.7,o)
g=B.h.F(c5*0.33+c6*0.37,1)>0.965?1:0
p=c4.d
o=c4.c>0.8?1.25:1
f=(1-g)*(1-p*0.6)*o
for(p=f<0.15,o=c3.f,n=f>0.12,e=2.5*f,d=c2.c,a0=e*2,a1=e*2.2,l=0;l<2;++l){a2=F.fx[l]
a3=c4.e
a4=a2>0?0.7:1
a5=a2*6.4+a3*2*a4
if(n){a3=Math.max(0.6,a0)
a4=A.bX(new A.k(a5,-3),a3,7)
a6=new A.as(B.U,B.T,B.W,B.X,B.V)
a6.r=B.c.j(0.96).gp(0)
c2.c3(a4,a6)
a7=a5+c4.y*1.5
a8=-3+c4.z*0.7
J.bq(d.save())
a6=A.a([],w)
a4=new A.aG(v,B.ai,b9,b9,a6)
a6.push(new A.k1(A.bX(new A.k(a5,-3),a3,7)))
a4.aa()
a3=a4.e
if(a3==null)a3=a4.e=new A.EC(a4.gll().a.snapshot())
d.clipPath(a3.a,$.my(),!0)
a3=new A.as(B.U,B.T,B.W,B.X,B.V)
a3.r=D.bnJ.gp(0)
c2.O(new A.k(a7,a8),2.1,a3)
a3=new A.as(B.U,B.T,B.W,B.X,B.V)
a3.r=B.w.gp(0)
c2.O(new A.k(a7,a8),1.05,a3)
a3=new A.as(B.U,B.T,B.W,B.X,B.V)
a3.r=B.c.gp(0)
c2.O(new A.k(a7-0.7,a8-0.7),0.55,a3)
d.restore()}a3=o?D.a_N:c8.j(0.9)
a4=o?1.5:1.1
a9=new A.as(B.U,B.T,B.W,B.X,B.V)
a9.b=B.ab
a9.c=a4
a9.r=a3.gp(0)
a9.d=B.bF
a9.e=B.dM
a3=p?0.8:0
c2.cT(A.bX(new A.k(a5,-3+a3),Math.max(1.2,a1),7.3500000000000005),3.2986722862692828,2.827433388230814,!1,a9)
a3=c4.c
b0=-9.2-a3*2.2
a4=a2*3.6
a6=a3<0?-a3*1.6:0
a3=a3>0?a3*0.6:0
if(u)b1=B.e2
else{b1=A.ap(c0,B.w,0.2)
b1.toString}b2=new A.as(B.U,B.T,B.W,B.X,B.V)
b2.b=B.ab
b2.c=1.7
b2.r=b1.gp(0)
b2.d=B.bF
b2.e=B.dM
c2.ah(new A.k(a5-a4,b0-a6+0.4),new A.k(a5+a4,b0-0.6-a3),b2)}b3=B.h.D(c4.a,0,1)
if(o)b4=D.byd
else{u=A.ap(c8,D.brt,0.6)
u.toString
b4=u}b5=c4.b
if(b3>0.06){b6=5+B.h.D(b5,0,1)*2.2
b7=1.2+b3*6.5
b8=new A.aG(v,B.ai,b9,b9,A.a([],w))
w=-b6
b8.E(new A.b0(w,11.5))
b8.E(new A.cs(0,11.5+b7*0.2-c4.b*1.5,b6,11.5))
b8.E(new A.cs(0,11.5+b7*1.5+c4.b*1.5,w,11.5))
b8.E(new A.by())
v=A.K()
v.r=D.bqL.gp(0)
c2.ae(b8,v)
J.bq(d.save())
c2.nC(0,b8)
v=B.c.j(0.95)
u=A.K()
u.r=v.gp(0)
c2.av(new A.a0(w,11,w+b6*2,13.2),u)
u=A.bX(new A.k(0,11.5+b7*1.1),b7*0.9,b6*1.4)
w=A.K()
w.r=D.byi.gp(0)
c2.c3(u,w)
d.restore()
c2.ae(b8,C.iP(b4,1.1))}else{u=new A.aG(v,B.ai,b9,b9,A.a([],w))
p=11.5-b5*0.8
u.E(new A.b0(-5.2,p))
u.E(new A.cs(0,13.1+b5*2.8,5.2,p))
c2.ae(u,C.iP(b4,1.5))
if(b5>0.6){w=new A.aG(v,B.ai,b9,b9,A.a([],w))
w.E(new A.b0(-4.6,11.8))
w.E(new A.cs(0,15.1+b5*1.4,4.6,11.8))
w.E(new A.cs(0,13.5,-4.6,11.8))
v=B.c.j(0.9)
u=A.K()
u.r=v.gp(0)
c2.ae(w,u)}}if(c4.b>0.2){c2.cT(D.frY,-1.2,2.2,!1,C.iP(c8.j(0.5),0.8))
c2.cT(D.frL,2.141592653589793,2.2,!1,C.iP(c8.j(0.5),0.8))}if(o&&c1!==2){c1=c3.c
w=A.K()
w.r=c1.gp(0)
c2.O(D.eEu,1.7,w)
w=A.K()
w.r=c1.gp(0)
c2.O(D.eEr,1.7,w)}},
iiB(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.T(),f=new A.py(new A.p8()),e=A.wg(f,h),d=a3.a,a0=a3.b,a1=Math.min(d/450,a0/900),a2=A.K()
a2.sam(A.jL(B.J,new A.k(0,a0*0.46),D.dg3,D.d6A,B.x,h))
e.av(new A.a0(0,0,0+d,0+a0),a2)
a2=e.c
J.bq(a2.save())
a2.translate((d-450*a1)/2,(a0-900*a1)/2)
e.bS(0,a1)
w=new A.e1()
w.cV(8)
for(v=0;v<120;++v){d=w.ag()
a0=w.ag()
u=w.ag()
t=new A.as(B.U,B.T,B.W,B.X,B.V)
t.r=B.c.j(0.2+w.ag()*0.5).gp(0)
e.O(new A.k(d*450*1.4-90,a0*330-40),0.5+u*0.9,t)}J.bq(a2.save())
a2.translate(200,120)
e.jM(0,-0.5)
d=A.K()
a0=x.O
d.sam(A.wq(B.J,230,A.a([D.bml,B.L],a0),h,B.x,h,h,0))
e.c3(D.fsr,d)
a2.restore()
d=A.K()
d.sam(A.wq(D.aa8,58,A.a([D.bpN,B.L],a0),h,B.x,h,h,0))
e.O(D.aa8,58,d)
d=A.K()
d.r=D.bl1.gp(0)
e.O(D.aa8,24,d)
d=A.K()
d.r=D.a0b.gp(0)
e.O(D.eCN,5,d)
d=A.K()
d.r=D.a0b.gp(0)
e.O(D.eCR,3.4,d)
d=A.K()
d.r=D.a0b.gp(0)
e.O(D.eCQ,2.4,d)
for(d=x.v,s=0;s<3;++s,g=u){u=A.a([],d)
r=new A.aG(g.r,B.ai,h,h,u)
u.push(new A.b0(-60,420))
r.aa()
for(g=372+s*12,t=60+s*20,q=s*2,p=14-s*3,o=-60;o<=510;o+=8){n=new A.aq(o,g+Math.sin(o/t+q)*p+Math.sin(o/23+s)*3)
u.push(n)
m=r.f
if(m!=null)n.ai(m)
r.aa()}g=new A.aq(510,470)
u.push(g)
t=r.f
if(t!=null)g.ai(t)
r.aa()
g=new A.aq(-60,470)
u.push(g)
t=r.f
if(t!=null)g.ai(t)
r.aa()
g=new A.by()
u.push(g)
u=r.f
if(u!=null)g.ai(u)
r.aa()
g=[D.bjz,D.blC,D.brP][s]
u=$.T()
t=new A.as(B.U,B.T,B.W,B.X,B.V)
t.r=g.gp(0)
e.ae(r,t)}for(l=0;l<4;++l){o=D.cAy[l]
k=384+B.n.F(o,11)
g=o-2
d=k-24
u=new A.as(B.U,B.T,B.W,B.X,B.V)
u.b=B.ab
u.c=2.4
u.r=D.a0w.gp(0)
u.d=B.bF
u.e=B.dM
e.ah(new A.k(o,k),new A.k(g,d),u)
g=A.bX(new A.k(g,k-27),11,46)
u=new A.as(B.U,B.T,B.W,B.X,B.V)
u.r=D.a0w.gp(0)
e.c3(g,u)
d=A.bX(new A.k(o-12,d),8,24)
u=new A.as(B.U,B.T,B.W,B.X,B.V)
u.r=D.a0w.gp(0)
e.c3(d,u)}for(v=0;v<9;++v){g=B.n.F(v,3)
d=B.n.F(v,4)
u=new A.as(B.U,B.T,B.W,B.X,B.V)
u.r=D.bl5.j(0.8).gp(0)
e.O(new A.k(20+v*52+g*7,400+d*5),1.2,u)}g=A.K()
g.sam(A.jL(D.eBm,D.eBp,D.d8T,B.Ao,B.x,h))
e.av(new A.a0(-200,412,650,1300),g)
j=new A.e1()
j.cV(21)
for(v=0;v<260;++v){g=j.ag()
k=420+j.ag()*480
d=j.ag()
u=k/900+0.4
u=A.bX(new A.k(g*450,k),1+j.ag()*2*u,1.5+d*4*u)
g=j.ht()?B.c:B.w
d=new A.as(B.U,B.T,B.W,B.X,B.V)
d.r=g.j(0.06+j.ag()*0.06).gp(0)
e.c3(u,d)}J.bq(a2.save())
a2.translate(225,590)
e.mU(0,1,0.34)
g=A.K()
g.sam(A.wq(B.J,250,A.a([D.bsO,D.blW,D.buP],a0),A.a([0,0.8,1],x.n),B.x,h,h,0))
e.O(B.J,250,g)
a2.restore()
for(v=0;v<40;++v){o=j.ag()*450
k=640+j.ag()*260
g=j.ag()
d=A.ap(D.ajT,D.bkx,j.ag())
d.toString
for(g=k-(6+g*10),i=-1;i<=1;++i){$.T()
a0=new A.as(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=1.3
a0.r=d.gp(0)
a0.d=B.bF
a0.e=B.dM
e.ah(new A.k(o+i*2,k),new A.k(o+i*5,g+Math.abs(i)*3),a0)}}C.iaW(e)
for(l=0;l<3;++l)C.ies(e,D.aCK[l])
C.ieh(e,D.eCH)
for(o=118;o<190;o+=11){g=B.n.F(o,3)
d=B.n.F(o,4)
$.T()
a0=new A.as(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=2.4
a0.r=D.a0s.gp(0)
a0.d=B.bF
a0.e=B.dM
e.ah(new A.k(o,452+g),new A.k(o+1,436+d),a0)}e.ah(D.eBP,D.eC7,C.iP(D.bll,1.6))
a2.restore()
return f.nF()},
iaW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=$.T().r,g=x.v,f=new A.aG(h,B.ai,i,i,A.a([],g))
f.E(new A.b0(358,462))
f.E(new A.i3(354,422,370,382,374,332))
f.E(new A.aq(410,332))
f.E(new A.i3(416,382,432,422,428,462))
f.E(new A.by())
w=A.K()
w.sam(A.jL(new A.k(354,0),new A.k(430,0),D.dGi,B.lO,B.x,i))
d.ae(f,w)
v=new A.e1()
v.cV(4)
for(u=0;u<30;++u){t=364+v.ag()*56
s=462-v.ag()*126
w=v.ag()
r=v.ag()
q=B.w.j(0.18)
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.b=B.ab
p.c=1.1
p.r=q.gp(0)
p.d=B.bF
p.e=B.dM
d.ah(new A.k(t,s),new A.k(t+w*3-1.5,s+8+r*12),p)}for(o=0;o<6;++o){n=D.dlf[o]
w=n.a
r=392+w*12
q=-n.b
p=r+w*52
m=336+(q*46-8)
w=p+w*42
q=m+(q*34+4)
l=A.a([],g)
k=new A.aG(h,B.ai,i,i,l)
l.push(new A.b0(r,336))
k.aa()
r=new A.cs(p,m,w,q)
l.push(r)
p=k.f
if(p!=null)r.ai(p)
k.aa()
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.b=B.ab
r.c=8
r.r=D.ai8.gp(0)
r.d=B.bF
r.e=B.dM
d.ae(k,r)
for(j=0;j<6;++j){r=v.ag()
p=v.ag()
m=v.ag()
l=new A.as(B.U,B.T,B.W,B.X,B.V)
l.r=A.ap(D.bld,D.brN,v.ag()).j(0.92).gp(0)
d.O(new A.k(w+(r*36-18),q+(p*18-14)),8+m*7,l)}w+=0
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.b=B.ab
r.c=1.2
r.r=D.a0s.gp(0)
r.d=B.bF
r.e=B.dM
d.ah(new A.k(w,q+8),new A.k(w,q+22),r)
q=A.bX(new A.k(w,q+28),13,7)
w=new A.as(B.U,B.T,B.W,B.X,B.V)
w.r=D.btd.gp(0)
d.c3(q,w)}},
ies(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=b5.a,a6=b5.b,a7=b5.c,a8=b5.d,a9=a7*0.5,b0=A.bX(new A.k(a5,a6+2),a9,a7*2.8),b1=B.w.j(0.3),b2=$.T(),b3=A.K()
b3.r=b1.gp(0)
b4.c3(b0,b3)
b2=b2.r
b3=x.v
w=new A.aG(b2,B.ai,a4,a4,A.a([],b3))
b0=a5-a7
b1=a6-a8
w.E(new A.b0(b0,b1))
w.E(new A.aq(b0,a6))
v=a5+a7
w.E(new A.cs(a5,a6+a7*0.22,v,a6))
w.E(new A.aq(v,b1))
w.E(new A.by())
u=A.K()
u.sam(A.jL(new A.k(b0,0),new A.k(v,0),D.dlm,B.lO,B.x,a4))
b4.ae(w,u)
t=new A.e1()
t.cV(B.n.R(a5*7))
v=b4.c
J.bq(v.save())
b4.nC(0,w)
for(s=0;s<40;++s){r=b0+t.ag()*a7*2
q=b1+t.ag()*a8
u=t.ag()
p=t.ag()
o=B.w.j(0.14)
n=new A.as(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=1
n.r=o.gp(0)
n.d=B.bF
n.e=B.dM
b4.ah(new A.k(r,q),new A.k(r+4+u*5,q+p*2-1),n)}u=b1+5
p=a7*2
o=D.ajP.j(0.75)
n=A.K()
n.r=o.gp(0)
b4.av(new A.a0(b0,u,b0+p,u+7),n)
for(u=a7/5,o=b1+12,n=b1+20,m=b0+2,l=0;l<B.h.bb(u);++l){k=m+l*10
j=A.a([],b3)
i=new A.aG(b2,B.ai,a4,a4,j)
j.push(new A.b0(k,o))
i.aa()
h=new A.aq(k+5,n)
j.push(h)
g=i.f
if(g!=null)h.ai(g)
i.aa()
h=new A.aq(k+10,o)
j.push(h)
g=i.f
if(g!=null)h.ai(g)
i.aa()
h=new A.by()
j.push(h)
j=i.f
if(j!=null)h.ai(j)
i.aa()
j=new A.as(B.U,B.T,B.W,B.X,B.V)
j.r=D.lA.j(0.85).gp(0)
b4.ae(i,j)}u=A.a([],b3)
f=new A.aG(b2,B.ai,a4,a4,u)
b2=a6-8
f.E(new A.b0(b0,b2))
for(p/=6,l=0;l<=B.h.bb(p);++l){o=(l&1)===0?0:-5
o=new A.aq(b0+l*6,b2+o)
u.push(o)
n=f.f
if(n!=null)o.ai(n)
f.aa()}b4.ae(f,C.iP(D.ajP.j(0.7),1.6))
v.restore()
b0=$.T().r
b2=new A.aG(b0,B.ai,a4,a4,A.a([],b3))
u=a7*0.1
p=a5+u
o=a7*0.28
n=p-o
m=a6+1
b2.E(new A.b0(n,m))
j=a6-a8*0.55
b2.E(new A.aq(n,j))
o=p+o
b2.E(new A.cs(p,a6-a8*0.82,o,j))
b2.E(new A.aq(o,m))
b2.E(new A.by())
m=A.K()
m.r=D.ak0.gp(0)
b4.ae(b2,m)
m=A.K()
m.r=D.ak0.gp(0)
b4.O(new A.k(a5-a7*0.62,a6-a8*0.5),u,m)
m=b5.e
u=b1-m
b2=a7*1.38
o=a5-b2
j=b1+4
p=a5+b2
e=new A.aG(b0,B.ai,a4,a4,A.a([],b3))
e.E(new A.b0(o,j))
n=b1-m*0.55
e.E(new A.cs(a5-a9,n,a5,u))
e.E(new A.cs(a5+a9,n,p,j))
e.E(new A.cs(a5,b1+a7*0.34,o,j))
e.E(new A.by())
b1=A.K()
n=a7*1.4
b1.sam(A.jL(new A.k(a5-n,0),new A.k(a5+n,0),D.dpc,B.lO,B.x,a4))
b4.ae(e,b1)
J.bq(v.save())
b4.nC(0,e)
for(a9=p-o,s=0;s<70;++s){d=s/69
b1=Math.sin(d*3.141592653589793)
p=t.ag()
n=(t.ht()?B.w:D.bkH).j(0.16)
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=0.9
i.r=n.gp(0)
i.d=B.bF
i.e=B.dM
b4.ah(new A.k(a5+(p-0.5)*3,u),new A.k(o+a9*d,j+b1*a7*0.3),i)}for(l=1;l<5;++l){a0=u+m*l/4.6
a1=b2*l/4.6
b1=A.a([],b3)
p=new A.aG(b0,B.ai,a4,a4,b1)
n=a0+2
b1.push(new A.b0(a5-a1,n))
p.aa()
n=new A.cs(a5,a0+7+l*1.5,a5+a1,n)
b1.push(n)
b1=p.f
if(b1!=null)n.ai(b1)
p.aa()
b1=B.w.j(0.22)
n=new A.as(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=1.2
n.r=b1.gp(0)
n.d=B.bF
n.e=B.dM
b4.ae(p,n)}v.restore()
for(s=0;s<46;++s){d=s/45
a2=o+a9*d
a3=j+Math.sin(d*3.141592653589793)*a7*0.3
b1=t.ag()
b2=t.ag()
v=new A.as(B.U,B.T,B.W,B.X,B.V)
v.b=B.ab
v.c=1.1
v.r=D.bsh.gp(0)
v.d=B.bF
v.e=B.dM
b4.ah(new A.k(a2,a3),new A.k(a2+(b1-0.5)*2,a3+3+b2*4),v)}a9=new A.aG(b0,B.ai,a4,a4,A.a([],b3))
b0=u+4
a9.E(new A.b0(a5-2.5,b0))
a9.E(new A.aq(a5,u-7))
a9.E(new A.aq(a5+2.5,b0))
a9.E(new A.by())
b0=A.K()
b0.r=D.bod.gp(0)
b4.ae(a9,b0)},
ieh(d,e){var w,v,u,t,s,r,q
for(w=e.a,v=e.b,u=v+0,t=v+-16,s=0;s<2;++s){r=w+I.aEX[s]
$.T()
q=new A.as(B.U,B.T,B.W,B.X,B.V)
q.b=B.ab
q.c=3
q.r=D.a0s.gp(0)
q.d=B.bF
q.e=B.dM
d.ah(new A.k(r,u),new A.k(r,t),q)}u=A.bX(e.X(0,K.aOj),24,36)
t=$.T()
r=A.K()
r.r=D.bxp.gp(0)
d.c3(u,r)
t=new A.aG(t.r,B.ai,null,null,A.a([],x.v))
r=w-24
u=v-30
t.E(new A.b0(r,u))
t.E(new A.aq(w,v-54))
t.E(new A.aq(w+24,u))
t.E(new A.cs(w,v-24,r,u))
t.E(new A.by())
u=A.K()
u.r=D.aiT.gp(0)
d.ae(t,u)},
idA(d){switch(B.n.F(d,8)){case 0:return D.b3z
case 1:return D.b3x
case 2:return D.b3w
case 3:return D.b3v
case 4:return D.b3y
case 5:return D.b3A
case 6:return D.hSI
default:return D.hSH}},
Tc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var w=new C.bq3()
w.a=n
w.b=q
w.c=g
w.d=r
w.y=h
w.z=i
w.e=t
w.r=o
w.x=f
w.Q=j==null?D.aab:j
w.as=k==null?D.EP:k
C.hEY(d,e,p,C.idA(m),w,s,m,l)},
hGy(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
bUy:function bUy(){var _=this
_.a=0
_.d=_.c=_.b=!1
_.e=0
_.r=_.f=-1
_.w=0.35
_.x=null
_.y=-1
_.z=null
_.Q=3
_.as=-1},
tu:function tu(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
bq3:function bq3(){var _=this
_.a=0
_.b=0.25
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0
_.as=_.Q=null
_.at=!1},
ani:function ani(){this.b=this.a=null},
aXz:function aXz(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bUq:function bUq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUr:function bUr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUs:function bUs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUt:function bUt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUu:function bUu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUv:function bUv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUw:function bUw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUx:function bUx(){},
bUp:function bUp(d){this.a=d},
agR:function agR(d,e){this.a=d
this.b=e},
aeR:function aeR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Nx(d){var w,v,u,t,s=A.a([],x.u)
for(w=d.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(!t.as&&B.a.i(t.b).length!==0)s.push(t)}s=new C.bT9(s)
s.bCf(d)
return s},
Hp(d,e,f,g,h,i,j){var w,v=A.U(g).k("X<1>")
v=A.d6(new A.X(g,new C.fwo(f),v),v.k("L.E"))
w=A.A(v,A.a1(v).k("ck.E"))
B.d.eG(w,d)
if(w.length===0)return null
v=A.a([f],x.s)
B.d.u(v,A.cF(w,0,A.ds(3,"count",x.S),A.U(w).c))
B.d.eG(v,d)
return new C.lM(e,v,B.d.cd(v,f),h,i,"tree",j)},
izZ(c5,c6,c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4="tf",b5="child",b6="children",b7="grandfather",b8="grandmother",b9="grandparent",c0=x.N,c1=A.S(c0,x.cg),c2=new C.h8n(c1),c3=x.s,c4=A.a([],c3)
for(w=c5.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)c4.push(B.a.i(w[u].b))
c4=A.jD(c4,c0)
t=A.A(c4,A.a1(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].x)
if(s.length!==0)c4.push(s)}c4=A.jD(c4,c0)
r=A.A(c4,A.a1(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].z)
if(s.length!==0)c4.push(s)}c4=A.jD(c4,c0)
q=A.A(c4,A.a1(c4).k("ck.E"))
for(c4=w.length,v=A.U(t).k("X<1>"),s=v.k("L.E"),p=A.U(w).k("X<1>"),o=p.k("L.E"),n=x.S,u=0;u<w.length;w.length===c4||(0,A.H)(w),++u){m=w[u]
l=B.a.i(m.b)
k=m.d
j=k==null
if(j)i=b3
else{h=c5.c
h===$&&A.d()
i=h.h(0,k)}if(i!=null){h=i.c
if(h===D.x1)g="father"
else g=h===D.oE?"mother":"parent"
h=B.a.i(i.b)
f=A.A(new A.X(t,new C.h8p(l),v),s)
e=h+" is the "+g+" of "+l
c2.$2("parent",C.Hp(c6,"Who is the "+g+" of "+l+"?",h,f,e+".",e+". A family is a chain, and each person is a link.",20))
if(c7){d=A.A(new A.X(w,new C.h8q(i,m),p),o)
B.d.eG(d,c6)
c2.$2(b4,new C.lM("True or false: "+h+" is the "+g+" of "+l+".",A_.TB,0,"Yes, "+h+" is the "+g+" of "+l+".","",b4,15))
if(d.length!==0)c2.$2(b4,new C.lM("True or false: "+B.a.i(B.d.gH(d).b)+" is the "+g+" of "+l+".",A_.TB,1,"No, the "+g+" of "+l+" is "+h+".","",b4,15))}}a0=c5.GM(m)
h=a0.length
if(h!==0){a1=a0[c6.aL(h)]
h=B.a.i(a1.b)
f=A.A(new A.X(t,new C.h8r(l,a0,c5),v),s)
e=a1.c
if(e===D.x1)e="son"
else e=e===D.oE?"daughter":b5
a2=l+" has "
a3=a0.length
a4=a3===1?b5:b6
c2.$2(b5,C.Hp(c6,"Which of these people is a child of "+l+"?",h,f,h+" is the "+e+" of "+l+".",a2+a3+" "+a4+", and "+h+" is one of them.",20))
h=a0.length
a5=A.ez([h+1,h+2,Math.max(0,h-1)],n)
a5.U(0,a0.length)
h=a0.length
a4=A.a([],c3)
for(f=a5.$ti,e=new A.lZ(a5,a5.r,f.k("lZ<1>")),e.c=a5.e,f=f.c;e.A();){a3=e.d
a4.push(A.v(a3==null?f.a(a3):a3))}f=a0.length
e=""+f
f=f===1
a3=f?b5:b6
f=f?b5:b6
c2.$2("count",C.Hp(c6,"How many children does "+l+" have?",""+h,a4,a2+e+" "+a3+".","Count them with me: "+l+" has "+e+" "+f+".",15))
if(a0.length>=2&&a0[0].Q!==a0[1].Q){h=B.a.i(B.d.gH(a0).b)
f=A.a([],c3)
for(e=A.U(a0),a2=e.k("i9<1>"),a3=new A.i9(a0,1,b3,a2),a3.my(a0,1,b3,e.c),a3=new A.bN(a3,a3.gI(0),a2.k("bN<ak.E>")),a2=a2.k("ak.E");a3.A();){e=a3.d
f.push(B.a.i((e==null?a2.a(e):e).b))}c2.$2("oldest",C.Hp(c6,"Who is the oldest child of "+l+"?",h,f,B.a.i(B.d.gH(a0).b)+" was born first.","The first born of "+l+" is "+B.a.i(B.d.gH(a0).b)+". The eldest child often helps to guide the younger ones.",20))}}a6=c5.asc(m)
if(a6!=null){h=B.a.i(a6.b)
f=A.A(new A.X(t,new C.h8s(l),v),s)
e=l+" is married to "+h
c2.$2("spouse",C.Hp(c6,"Who is "+l+" married to?",h,f,e+".",e+". When two people marry, two families become one.",20))}if(j)i=b3
else{j=c5.c
j===$&&A.d()
i=j.h(0,k)}a7=b3
if(!(i==null)){k=i.d
if(!(k==null)){j=c5.c
j===$&&A.d()
k=j.h(0,k)
a7=k}}if(a7!=null){k=B.a.i(a7.b)
j=A.A(new A.X(t,new C.h8t(l),v),s)
h=k+" is the "
f=a7.c
e=f===D.x1
if(e)a2=b7
else a2=f===D.oE?b8:b9
if(e)f=b7
else f=f===D.oE?b8:b9
c2.$2("grand",C.Hp(c6,"Who is the grandparent of "+l+"?",k,j,h+a2+" of "+l+".",h+f+" of "+l+", two steps up the tree.",20))}a8=c5.aNU(m)
k=a8.length
if(k!==0){k=B.a.i(a8[c6.aL(k)].b)
j=A.A(new A.X(t,new C.h8u(l,a8,c5),v),s)
h=k+" and "+l
c2.$2("sibling",C.Hp(c6,"Who is a brother or sister of "+l+"?",k,j,h+" share the same parent.",h+" are brother and sister: the same roots, two branches.",20))}k=B.a.i(m.x)
if(k.length!==0){j=A.A(r,c0)
B.d.u(j,D.cTB)
h=l+" was born in "+k
c2.$2("place",C.Hp(c6,"Where was "+l+" born?",k,j,h+".",h+". Every one of us comes from a place.",20))}k=B.a.i(m.z)
if(k.length!==0){j=A.A(q,c0)
B.d.u(j,D.d9Z)
h=l+" works as "+k
f=h+"."
c2.$2("job",C.Hp(c6,"What work does "+l+" do?",k,j,f,h+". Work is how we serve the family and the village.",20))
h=A.a([],c3)
for(j=w.length,a9=0;a9<w.length;w.length===j||(0,A.H)(w),++a9){b0=w[a9]
if(B.a.i(b0.z).toLowerCase()!==k.toLowerCase())h.push(B.a.i(b0.b))}c2.$2("who",C.Hp(c6,"Who works as "+k+"?",l,h,f,"Remember: "+l+" works as "+k+".",20))}k=A.af("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(m.w)
b1=k==null?b3:k.b[1]
if(b1!=null){b2=A.j1(b1,b3,b3)
c2.$2("year",C.Hp(c6,"In which year was "+l+" born?",b1,A.a([""+(b2+2),""+(b2-3),""+(b2+5),""+(b2-1)],c3),l+" was born in "+b1+".",l+" was born in the year "+b1+".",25))}}return c1},
bFp(d,e,f,g){var w,v,u,t,s,r,q,p,o,n={},m=C.Nx(d),l=new A.e1()
l.cV(f)
w=C.izZ(m,l,g)
for(v=new A.dv(w,w.r,w.e);v.A();)J.hnS(v.d,l)
v=A.a1(w).k("cx<1>")
u=A.A(new A.cx(w,v),v.k("L.E"))
B.d.eG(u,l)
t=A.a([],x.J)
s=A.aT(x.N)
n.a=0
for(;;){if(!(t.length<e&&B.d.aS(u,new C.fKi(n,w))))break
for(v=u.length,r=0;r<u.length;u.length===v||(0,A.H)(u),++r){q=u[r]
if(t.length>=e)break
p=w.h(0,q)
p.toString
if(J.aa(p)>n.a){p=w.h(0,q)
p.toString
p=s.K(0,J.t(p,n.a).a)}else p=!1
if(p){p=w.h(0,q)
p.toString
t.push(J.t(p,n.a))}}++n.a}v=t.length
if(v<e){v=A.A(D.aBL,x.df)
B.d.eG(v,l)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r){o=v[r]
if(t.length>=e)break
t.push(C.hF4(o,l))}}else if(!g&&v>3){o=C.hF4(D.aBL[l.aL(14)],l)
t[t.length-1-l.aL(3)]=o}return t},
hF4(d,e){var w=d.b,v=w[d.c]
w=A.A(w,x.N)
B.d.eG(w,e)
return new C.lM(d.a,w,B.d.cd(w,v),d.d,d.e,d.f,d.r)},
hKh(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=C.Nx(a2),a1=new A.e1()
a1.cV(a3)
w=A.a([],x.ar)
v=x.u
u=A.a([],v)
for(t=a0.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
if(a0.GM(q).length>=2)u.push(q)}B.d.eG(u,a1)
for(s=u.length,p=x.t,o=x.s,r=0;r<u.length;u.length===s||(0,A.H)(u),++r){n=u[r]
m=a0.GM(n)
l=A.U(m)
k=new A.i9(m,0,5,l.k("i9<1>"))
k.my(m,0,5,l.c)
j=k.d1(0)
if(new A.O(j,new C.h_4(),A.U(j).k("O<1,G>")).fI(0).a<j.length)continue
m=B.a.i(n.b)
l=A.a([],o)
for(k=j.length,i=0;i<j.length;j.length===k||(0,A.H)(j),++i)l.push(B.a.i(j[i].b))
k=A.a([],p)
for(h=0;h<j.length;++h)k.push(h)
g=A.a([],p)
for(f=j.length,i=0;i<j.length;j.length===f||(0,A.H)(j),++i)g.push(C.aTi(a0,j[i]))
w.push(new C.av6("The children of "+m,"Tap two people to swap them. Put them in a line from the oldest to the youngest.",g,l,k))
if(w.length>=4)return w}u=x.S
e=A.S(u,x.do)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
J.bR(e.bX(0,a0.ani(q),new C.h_5()),q)}if(e.a>=2&&w.length<4){t=e.$ti.k("cx<1>")
d=A.A(new A.cx(e,t),t.k("L.E"))
B.d.fA(d)
v=A.a([],v)
for(u=A.cF(d,0,A.ds(5,"count",u),A.U(d).c),t=u.$ti,u=new A.bN(u,u.gI(0),t.k("bN<ak.E>")),t=t.k("ak.E");u.A();){s=u.d
s=e.h(0,s==null?t.a(s):s)
s.toString
m=J.cL(s)
m.eG(s,a1)
v.push(m.gH(s))}u=A.a([],o)
for(t=v.length,r=0;r<v.length;v.length===t||(0,A.H)(v),++r)u.push(B.a.i(v[r].b))
t=A.a([],p)
for(h=0;h<v.length;++h)t.push(h)
s=A.a([],p)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r)s.push(C.aTi(a0,v[r]))
w.push(new C.av6("Which generation comes first?","Tap two people to swap them. Put the eldest generation first and the youngest last.",s,u,t))}return w},
aRN(d){return B.d.aoM(D.aEh,new C.fFV(d))},
ipl(d){return A.nN(new A.X(D.aEh,new C.fNx(d),x.av))},
bTY(d){return C.hUi(d)},
hUi(d){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTY=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTY)
case 7:r=f
q=B.a.i(d)
q=A.eu(J.t(r.a,"ngmy_family_stars_v1_"+q.toLowerCase()))
if(q==null)q=0
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
u=0
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bTY,v)},
C4(d,e){return C.hUf(d,e)},
hUf(d,e){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o,n,m
var $async$C4=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$C4)
case 7:r=g
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_stars_v1_"+p.toLowerCase()))
if(o==null)o=0
q=o+(e<0?0:e)
w=8
return A.b(r.aF("Int","ngmy_family_stars_v1_"+p.toLowerCase(),q),$async$C4)
case 8:u=q
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
u=e
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$C4,v)},
bTX(d,e,f){return C.hUg(d,e,f)},
hUg(d,e,f){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTX=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTX)
case 7:r=h
q=B.a.i(d)
q=A.eu(J.t(r.a,"ngmy_family_best_v1_"+q.toLowerCase()+"_"+e+"_"+f))
if(q==null)q=0
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
u=0
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bTX,v)},
C5(d,e,f,g){return C.hUh(d,e,f,g)},
hUh(d,e,f,g){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$C5=A.e(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$C5)
case 7:r=i
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f))
q=o==null?0:o
w=g>q?8:9
break
case 8:w=10
return A.b(r.aF("Int","ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f,g),$async$C5)
case 10:u=q>0
w=1
break
case 9:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:u=!1
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$C5,v)},
bHA(d,e,f){var w
if(f<=0)return 0
w=d===f?20:0
return d*5+w+Math.min(e,8)},
haw(d,e,f,g){return new C.alP(g,d==null?A.a(["","","",""],x.s):d,e,f)},
hSk(d){var w,v,u,t=d.h(0,"q")
t=J.m(t==null?"":t)
w=A.a([],x.s)
v=x.j
u=J.aJ(v.b(d.h(0,"a"))?v.a(d.h(0,"a")):B.bK)
while(u.A())w.push(J.m(u.gN(u)))
u=x.N
w=A.cF(w,0,A.ds(4,"count",x.S),u).d1(0)
B.d.u(w,A.c8(Math.max(0,4-(v.b(d.h(0,"a"))?J.aa(v.a(d.h(0,"a"))):0)),"",!1,u))
v=A.aU(d.h(0,"c"))
v=v==null?null:B.h.M(v)
v=B.n.D(v==null?0:v,0,3)
u=A.aU(d.h(0,"s"))
u=u==null?null:B.h.M(u)
return C.haw(w,v,B.n.D(u==null?20:u,5,60),t)},
hp3(d){var w,v,u,t,s,r,q=J.a2(d),p=q.h(d,"id")
p=J.m(p==null?"":p)
w=q.h(d,"title")
w=J.m(w==null?"":w)
v=A.a([],x.b)
u=x.j
q=J.aJ(u.b(q.h(d,"qs"))?u.a(q.h(d,"qs")):B.bK)
u=x.f
t=x.N
s=x.z
while(q.A()){r=q.gN(q)
if(u.b(r))v.push(C.hSk(A.a4(r,t,s)))}return new C.Nf(p,w,v)},
hj6(d){var w,v=A.a([],x.c)
for(w=J.aJ(d.z);w.A();)v.push(C.hp3(w.gN(w)))
return v},
aTi(d,e){var w=e.c===D.oE
if(d.ani(e)===0&&d.GM(e).length!==0)return w?0:1
if(d.GM(e).length!==0||d.asc(e)!=null)return w?2:3
return w?4:5},
hLi(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nx(a4),a3=new A.e1()
a3.cV(a5)
w=A.a([],x.dT)
v=a2.b
u=A.A(v,x.P)
B.d.eG(u,a3)
t=x.s
s=A.a([],t)
for(r=v.length,q=0;q<v.length;v.length===r||(0,A.H)(v),++q)s.push(B.a.i(v[q].b))
for(v=u.length,r=x.N,p=x.ec,o=x.U,n=o.k("L.E"),q=0;q<u.length;u.length===v||(0,A.H)(u),++q){m=u[q]
l=A.a([],t)
k=m.d
if(k==null)j=null
else{i=a2.c
i===$&&A.d()
j=i.h(0,k)}h=a2.GM(m)
g=a2.asc(m)
f=a2.aNU(m)
k=B.a.i(m.x)
if(k.length!==0)l.push("I was born in "+k+".")
k=B.a.i(m.z)
if(k.length!==0)l.push("I work as "+k+".")
k=A.af("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(m.w)
e=k==null?null:k.b[1]
if(e!=null)l.push("I was born in the year "+e+".")
k=f.length
if(k!==0){i=k===1?"brother or sister":"brothers and sisters"
l.push("I have "+k+" "+i+".")}k=h.length
if(k!==0){i=k===1?"child":"children"
l.push("I have "+k+" "+i+".")}if(g!=null)l.push("I am married to "+B.a.i(g.b)+".")
if(h.length!==0){k=m.c
if(k===D.x1)k="father"
else k=k===D.oE?"mother":"parent"
l.push("I am the "+k+" of "+B.a.i(B.d.gH(h).b)+".")}if(j!=null){k=j.c
if(k===D.x1)k="father"
else k=k===D.oE?"mother":"parent"
l.push("My "+k+" is "+B.a.i(j.b)+".")}if(l.length<3)continue
B.d.eG(l,a3)
B.d.b_(l,new C.h8O())
d=B.a.i(m.b)
a0=A.A(new A.X(s,new C.h8P(d),o),n)
B.d.eG(a0,a3)
k=A.a([d],t)
i=A.U(a0)
a1=new A.i9(a0,0,3,i.k("i9<1>"))
a1.my(a0,0,3,i.c)
B.d.u(k,a1)
B.d.eG(k,a3)
a1=C.aTi(a2,m)
i=new A.i9(l,0,4,p)
i.my(l,0,4,r)
w.push(new C.bbt(d,a1,i.d1(0),k))
if(w.length>=5)break}return w},
hC9(d){return B.a.q(d,"married to")||B.a.q(d," of ")||B.a.Z(d,"My ")?1:0},
hKq(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nx(a4),a3=new A.e1()
a3.cV(a5)
w=A.a([],x.gy)
v=x.u
u=A.a([],v)
for(t=a2.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
if(a2.GM(q).length>=2)u.push(q)}B.d.eG(u,a3)
for(s=u.length,p=x.t,o=x.s,n=x.P,m=x.fT,r=0;r<u.length;u.length===s||(0,A.H)(u),++r){l=u[r]
k=a2.GM(l)
j=A.U(k)
i=new A.i9(k,0,4,j.k("i9<1>"))
i.my(k,0,4,j.c)
h=i.d1(0)
i=A.a([],v)
for(k=t.length,j=l.a,g=0;g<t.length;t.length===k||(0,A.H)(t),++g){q=t[g]
if(q.a!==j&&!B.d.aS(h,new C.h_G(q))&&q.d!==j)i.push(q)}B.d.eG(i,a3)
k=i.length
if(k===0)continue
k=Math.min(2,k)
j=new A.i9(i,0,k,m)
j.my(i,0,k,n)
f=j.d1(0)
j=B.a.i(l.b)
k=C.aTi(a2,l)
i=A.a([],o)
for(e=h.length,g=0;g<h.length;h.length===e||(0,A.H)(h),++g)i.push(B.a.i(h[g].b))
e=A.a([],p)
for(d=h.length,g=0;g<h.length;h.length===d||(0,A.H)(h),++g)e.push(C.aTi(a2,h[g]))
d=A.a([],o)
for(a0=f.length,g=0;g<f.length;f.length===a0||(0,A.H)(f),++g)d.push(B.a.i(f[g].b))
a0=A.a([],p)
for(a1=f.length,g=0;g<f.length;f.length===a1||(0,A.H)(f),++g)a0.push(C.aTi(a2,f[g]))
w.push(new C.aaU(j,k,i,e,d,a0))
if(w.length>=3)break}return w},
lM:function lM(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bT9:function bT9(d){this.b=d
this.c=$},
bTa:function bTa(){},
bTb:function bTb(d){this.a=d},
fwo:function fwo(d){this.a=d},
h8n:function h8n(d){this.a=d},
h8o:function h8o(){},
h8p:function h8p(d){this.a=d},
h8q:function h8q(d,e){this.a=d
this.b=e},
h8r:function h8r(d,e,f){this.a=d
this.b=e
this.c=f},
h8m:function h8m(d,e){this.a=d
this.b=e},
h8s:function h8s(d){this.a=d},
h8t:function h8t(d){this.a=d},
h8u:function h8u(d,e,f){this.a=d
this.b=e
this.c=f},
h8l:function h8l(d,e){this.a=d
this.b=e},
fKi:function fKi(d,e){this.a=d
this.b=e},
av6:function av6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
h_4:function h_4(){},
h_5:function h_5(){},
zQ:function zQ(d,e,f){this.a=d
this.b=e
this.c=f},
fFV:function fFV(d){this.a=d},
fNx:function fNx(d){this.a=d},
alP:function alP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNW:function bNW(){},
Nf:function Nf(d,e,f){this.a=d
this.b=e
this.c=f},
bbt:function bbt(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
h8O:function h8O(){},
h8P:function h8P(d){this.a=d},
aaU:function aaU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
h_G:function h_G(d){this.a=d},
biQ:function biQ(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=-0.05
_.f=_.e=!1
_.r=0},
agP:function agP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=1},
al5:function al5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
al6:function al6(d,e,f,g,h){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=f
_.x=0
_.y=3
_.ay=_.ax=_.at=_.as=_.Q=_.z=0
_.cx=_.CW=_.ch=!1
_.db=_.cy=0.5
_.dx=0
_.dy=""
_.fy=_.fx=_.fr=0
_.go=-9
_.id=0.5
_.bv$=g
_.ab$=h
_.c=_.a=null},
bM2:function bM2(d){this.a=d},
bLY:function bLY(){},
bM3:function bM3(){},
bLW:function bLW(){},
bLX:function bLX(){},
bM1:function bM1(d){this.a=d},
bLZ:function bLZ(d,e){this.a=d
this.b=e},
bM0:function bM0(d,e){this.a=d
this.b=e},
bM_:function bM_(d,e){this.a=d
this.b=e},
bLV:function bLV(d){this.a=d},
be_:function be_(d,e){this.b=d
this.a=e},
Rg:function Rg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aCw:function aCw(d,e,f){this.b=d
this.c=e
this.a=f},
aAU:function aAU(d,e,f){this.a=d
this.b=e
this.c=f},
avH:function avH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
avI:function avI(d,e,f){var _=this
_.d=$
_.y=_.x=_.w=_.r=_.f=_.e=0
_.Q=_.z=$
_.as=d
_.at=""
_.ax=-1
_.ch=_.ay=!1
_.dG$=e
_.bh$=f
_.c=_.a=null},
csa:function csa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csb:function csb(d){this.a=d},
cs9:function cs9(d){this.a=d},
csc:function csc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
csd:function csd(){},
cse:function cse(d,e){this.a=d
this.b=e},
csf:function csf(){},
csg:function csg(d){this.a=d},
cs6:function cs6(d){this.a=d},
cs7:function cs7(d,e){this.a=d
this.b=e},
cs8:function cs8(d,e,f){this.a=d
this.b=e
this.c=f},
cs1:function cs1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cs3:function cs3(d,e){this.a=d
this.b=e},
cs4:function cs4(d,e){this.a=d
this.b=e},
cs2:function cs2(d,e){this.a=d
this.b=e},
cs0:function cs0(){},
cs5:function cs5(){},
bdt:function bdt(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cSe:function cSe(){},
azF:function azF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
azG:function azG(d){var _=this
_.d=$
_.e=0
_.f=1
_.y=_.x=_.w=_.r=0
_.z=d
_.Q=-1
_.ax=_.at=_.as=!1
_.ay=0
_.c=_.a=_.ch=null},
cH7:function cH7(d){this.a=d},
cH6:function cH6(d){this.a=d},
cHf:function cHf(d,e){this.a=d
this.b=e},
cHg:function cHg(d,e){this.a=d
this.b=e},
cHh:function cHh(d){this.a=d},
cHe:function cHe(d){this.a=d},
cHi:function cHi(d){this.a=d},
cHj:function cHj(d,e){this.a=d
this.b=e},
cHk:function cHk(){},
cHl:function cHl(d){this.a=d},
cH9:function cH9(d){this.a=d},
cHa:function cHa(d,e){this.a=d
this.b=e},
cH8:function cH8(d,e){this.a=d
this.b=e},
cHb:function cHb(){},
cHc:function cHc(){},
cHd:function cHd(d,e){this.a=d
this.b=e},
aAE:function aAE(){},
aHS:function aHS(){},
hgG(d){var w=d.a,v=d.b,u=Math.min(w/450,v/900)
return new A.bsq((w-450*u)/2,(v-900*u)/2,u)},
agD:function agD(){},
f8e:function f8e(d){this.a=d},
aLK:function aLK(d){var _=this
_.a=d
_.b=null
_.c=""
_.d=0},
fiw:function fiw(d){this.a=d},
an8:function an8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
an9:function an9(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=$
_.w=e
_.z=_.y=_.x=0
_.at=_.as=_.Q=!1
_.ay=_.ax=-9
_.qu$=f
_.MH$=g
_.anR$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bTW:function bTW(d){this.a=d},
bTV:function bTV(){},
bTT:function bTT(d){this.a=d},
bTR:function bTR(){},
bTS:function bTS(d){this.a=d},
bTO:function bTO(d,e){this.a=d
this.b=e},
bTP:function bTP(){},
bTQ:function bTQ(d){this.a=d},
bTU:function bTU(d,e){this.a=d
this.b=e},
bTN:function bTN(d){this.a=d},
bu8:function bu8(d,e){this.b=d
this.a=e},
f8f:function f8f(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f8g:function f8g(d,e,f){this.a=d
this.b=e
this.c=f},
f8h:function f8h(d,e,f){this.a=d
this.b=e
this.c=f},
f8i:function f8i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f8j:function f8j(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f8k:function f8k(){},
an6:function an6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
an7:function an7(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.x=_.w=_.r=_.f=0
_.y=-1
_.Q=_.z=$
_.as=e
_.ch=_.ay=_.ax=_.at=!1
_.cx=_.CW=-9
_.qu$=f
_.MH$=g
_.anR$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bTz:function bTz(){},
bTK:function bTK(d,e){this.a=d
this.b=e},
bTL:function bTL(d){this.a=d},
bTM:function bTM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTG:function bTG(){},
bTF:function bTF(d,e){this.a=d
this.b=e},
bTH:function bTH(d,e){this.a=d
this.b=e},
bTI:function bTI(){},
bTJ:function bTJ(d){this.a=d},
bTB:function bTB(d){this.a=d},
bTC:function bTC(d){this.a=d},
bTD:function bTD(d){this.a=d},
bTA:function bTA(d,e){this.a=d
this.b=e},
bTE:function bTE(d){this.a=d},
bkF:function bkF(d,e){this.b=d
this.a=e},
dtp:function dtp(){},
a2X:function a2X(d,e){this.a=d
this.b=e},
an2:function an2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
an3:function an3(d,e,f,g,h,i){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=-1
_.at=_.as=_.z=_.y=_.x=0
_.ch=_.ay=_.ax=!1
_.cy=_.cx=_.CW=0
_.db=2.6
_.qu$=e
_.MH$=f
_.anR$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
bTl:function bTl(d){this.a=d},
bTk:function bTk(){},
bTj:function bTj(){},
bTd:function bTd(){},
bTe:function bTe(){},
bTi:function bTi(d,e,f){this.a=d
this.b=e
this.c=f},
bTh:function bTh(d){this.a=d},
bTf:function bTf(d,e){this.a=d
this.b=e},
bTg:function bTg(d){this.a=d},
bk4:function bk4(d,e){this.b=d
this.a=e},
aCz:function aCz(){},
bhD:function bhD(){},
aCB:function aCB(){},
bhE:function bhE(){},
aCC:function aCC(){},
bhF:function bhF(){},
uC(d,e,f,g,h){var w,v,u=null,t=A.p(18),s=A.a([],x.V)
s.push(new A.ad(0,B.I,f.j(0.4),B.hU,14))
w=x.p
v=A.a([],w)
if(g!=null)B.d.u(v,A.a([A.W(g,h,u,u,u,20),B.aa],w))
v.push(A.c(d,u,u,u,u,u,u,A.o(u,u,h,u,u,u,u,u,u,u,u,15,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u))
return A.ax(u,A.r(u,A.B(v,B.m,u,B.e,B.O,0,u,u),B.f,u,u,new A.q(f,u,u,t,s,u,B.o),u,u,u,u,Ab.a2f,u,u,u),B.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,u,!1,B.a3)},
hpR(d,e,f,g,h,i,j){return new C.an4(i,h,d,j,e,f,g,null)},
a7w:function a7w(d,e){this.c=d
this.a=e},
bkb:function bkb(d){this.a=d},
tS:function tS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bTc:function bTc(d){this.a=d},
IP:function IP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
X_:function X_(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bmW:function bmW(d,e){var _=this
_.d=$
_.e=0
_.f=d
_.r=e
_.c=_.a=null},
e1P:function e1P(d,e){this.a=d
this.b=e},
e1Q:function e1Q(d){this.a=d},
e1R:function e1R(d,e){this.a=d
this.b=e},
e1N:function e1N(d){this.a=d},
e1O:function e1O(d){this.a=d},
e1M:function e1M(d){this.a=d},
e1K:function e1K(d){this.a=d},
e1L:function e1L(d){this.a=d},
e1J:function e1J(d,e){this.a=d
this.b=e},
e1S:function e1S(d){this.a=d},
e1T:function e1T(d,e){this.a=d
this.b=e},
e1U:function e1U(d,e){this.a=d
this.b=e},
e1V:function e1V(d,e){this.a=d
this.b=e},
e1Y:function e1Y(d,e){this.a=d
this.b=e},
e1Z:function e1Z(d,e){this.a=d
this.b=e},
e2_:function e2_(d,e){this.a=d
this.b=e},
e20:function e20(d,e){this.a=d
this.b=e},
e21:function e21(d,e){this.a=d
this.b=e},
e22:function e22(d,e,f){this.a=d
this.b=e
this.c=f},
e23:function e23(d,e){this.a=d
this.b=e},
e24:function e24(d,e){this.a=d
this.b=e},
e1W:function e1W(d){this.a=d},
e1X:function e1X(d){this.a=d},
a0O:function a0O(d,e){this.a=d
this.b=e},
an4:function an4(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
an5:function an5(d){var _=this
_.d=d
_.x=_.w=_.r=_.f=_.e=0
_.y=-1
_.z=3
_.Q=0
_.as=20
_.ax=_.at=null
_.ch=_.ay=0
_.CW=!1
_.c=_.a=null},
bTx:function bTx(d){this.a=d},
bTy:function bTy(d){this.a=d},
bTw:function bTw(d){this.a=d},
bTn:function bTn(d){this.a=d},
bTo:function bTo(d){this.a=d},
bTm:function bTm(d){this.a=d},
bTt:function bTt(d,e,f){this.a=d
this.b=e
this.c=f},
bTu:function bTu(d){this.a=d},
bTq:function bTq(d,e){this.a=d
this.b=e},
bTr:function bTr(d,e,f){this.a=d
this.b=e
this.c=f},
bTv:function bTv(){},
bTs:function bTs(d,e){this.a=d
this.b=e},
bTp:function bTp(d){this.a=d},
UF:function UF(d,e){this.c=d
this.a=e},
an1:function an1(d){var _=this
_.e=_.d=$
_.f=d
_.c=_.a=null},
bSY:function bSY(d){this.a=d},
bSZ:function bSZ(d){this.a=d},
bT8:function bT8(){},
bT7:function bT7(d,e,f){this.a=d
this.b=e
this.c=f},
bT2:function bT2(d,e){this.a=d
this.b=e},
bT1:function bT1(d,e){this.a=d
this.b=e},
bT3:function bT3(d){this.a=d},
bT4:function bT4(d,e){this.a=d
this.b=e},
bT5:function bT5(d,e){this.a=d
this.b=e},
bT0:function bT0(d,e){this.a=d
this.b=e},
bT6:function bT6(d,e,f){this.a=d
this.b=e
this.c=f},
bT_:function bT_(d,e){this.a=d
this.b=e},
inP(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="(1[5-9]\\d\\d|20\\d\\d)",a4=C.ajS(a6),a5=a4.length
if(a5===0)return""
w=A.S(x.N,x.P)
for(v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
w.n(0,u.a,u)}t=A.bK(new A.Y(Date.now(),0,!1))
s=new C.fJL(w,a4)
a5=a4.length
r='Family tree "'+a6.b+'" ('+a5+" people):\n"
for(q=A.U(a4),p=q.k("X<1>"),q=q.k("cR<1,n>"),o=q.k("L.E"),n=x.s,v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
m=A.a([],n)
l=u.c
if(l!==D.zq)m.push(l===D.x1?"male":"female")
l=u.w
k=A.af(a3,!0,!1,!1,!1).cE(l)
j=k==null?a2:k.b[1]
k=u.y
i=A.af(a3,!0,!1,!1,!1).cE(k)
h=i==null?a2:i.b[1]
l=B.a.i(l)
i=l.length===0
if(!i){g=B.a.i(u.x)
g=g.length!==0?" in "+g:""
m.push("born "+l+g)}if(i&&B.a.i(u.x).length!==0)m.push("from "+B.a.i(u.x))
l=B.a.i(k)
if(l.length!==0)m.push("died "+l)
l=j!=null
if(l&&h==null)m.push("about "+(t-A.j1(j,a2,a2))+" years old")
if(l&&h!=null)m.push("lived about "+(A.j1(h,a2,a2)-A.j1(j,a2,a2))+" years")
l=B.a.i(u.z)
if(l.length!==0)m.push("work: "+l)
f=s.$1(u)
if(f!=null)m.push("married to "+w.h(0,f).b)
e=u.d
if(e!=null&&w.an(0,e)&&e!==f){l=w.h(0,e)
l.toString
d=s.$1(l)
l=w.h(0,e).b
k=d!=null&&d!==u.a?" and "+w.h(0,d).b:""
m.push("child of "+l+k)}a0=A.A(new A.cR(new A.X(a4,new C.fJJ(u,f),p),new C.fJK(),q),o)
if(a0.length!==0)m.push("children: "+B.d.aJ(a0,", "))
l=m.length===0?"":" \u2014 "+B.d.aJ(m,"; ")
l=r+("- "+u.b+l)
a1=B.a.i(u.r)
r=a1.length
if(r!==0){l+=". Notes: "+(r>600?B.a.az(a1,0,600)+"\u2026":a1)
r=l}else r=l
r+="\n"}return B.a.i(r.charCodeAt(0)==0?r:r)},
inQ(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=C.ajS(a0),d=e.length
if(d===0)return""
w=x.N
v=A.S(w,x.P)
for(u=0;t=e.length,u<t;e.length===d||(0,A.H)(e),++u){s=e[u]
v.n(0,s.a,s)}r=new C.fJQ(v,e)
q=new C.fJO(v)
p=A.S(w,x.S)
for(u=0;d=e.length,u<d;e.length===t||(0,A.H)(e),++u){s=e[u]
d=q.$1(s)
d.toString
p.n(0,s.a,d)}for(u=0;w=e.length,u<w;e.length===d||(0,A.H)(e),++u){s=e[u]
o=r.$1(s)
if(o!=null&&s.d===o){w=p.h(0,o)
w.toString
p.n(0,s.a,w)}}for(u=0;u<e.length;e.length===w||(0,A.H)(e),++u){s=e[u]
d=s.d
if(d!=null&&v.an(0,d))continue
o=r.$1(s)
if(o==null)continue
d=v.h(0,o).d
if(d!=null&&v.an(0,d)&&d!==s.a){d=p.h(0,o)
d.toString
p.n(0,s.a,d)}}d=p.$ti.k("ba<2>")
d=A.d6(new A.ba(p,d),d.k("L.E"))
n=A.A(d,A.a1(d).k("ck.E"))
B.d.fA(n)
for(d=n.length,w=x.s,u=0,t="";u<n.length;n.length===d||(0,A.H)(n),++u){m=n[u]
t+="Generation "+(m+1)+"\n"
for(l=B.d.gad(e),k=new A.eo(l,new C.fJP(p,m));k.A();t=f){j=l.gN(0)
i=A.a([],w)
h=r.$1(j)
if(h!=null)i.push("married to "+v.h(0,h).b)
g=j.d
if(g!=null&&v.an(0,g)&&h!==g)i.push("child of "+v.h(0,g).b)
j=j.b
f=i.length===0?"":" \u2014 "+B.d.aJ(i,", ")
f=t+("\u2022 "+j+f+"\n")}t+="\n"}return B.a.i(t.charCodeAt(0)==0?t:t)},
i8k(d,e,f,g){var w,v,u=C.inR(d,e)
if(u<=0||f.length<=u)return new A.agi(!1,D.E7,f)
if(g.q(0,e.a))return new A.agi(!1,D.E7,f)
w=A.U(f).c
v=A.cF(f,0,A.ds(u,"count",x.S),w).d1(0)
return new A.agi(!0,A.cF(f,u,null,w).d1(0),v)},
i8l(d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=d5?d3.f:C.ajS(d3),d2=d1.length
if(d2===0)return D.hPP
w=x.N
v=A.S(w,x.P)
for(u=0;u<d1.length;d1.length===d2||(0,A.H)(d1),++u){t=d1[u]
v.bX(0,t.a,new C.dka(t))}s=new C.dkr(v)
d2=x.dy
r=A.S(w,d2)
q=new C.dkj(r)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
n=o.e
if(!s.$1(n)||n===o.a)continue
o=o.a
n.toString
q.$2(o,n)
q.$2(n,o)}m=new C.dki(r)
l=A.S(w,x.do)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
k=o.d
j=!0
if(s.$1(k)){i=o.a
if(k!==i){k.toString
j=m.$2(k,i)}}if(j)continue
J.bR(l.bX(0,k,new C.dkb()),o)}h=new C.dkh(s)
g=new C.dkg(l,r)
p=v.$ti.k("ba<2>")
o=p.k("X<L.E>")
f=A.A(new A.X(new A.ba(v,p),new C.dkc(h),o),o.k("L.E"))
e=f.length===0?new A.ba(v,p).gH(0):B.d.gH(f)
p=f.length
if(p>1)for(d=-1,u=0;u<f.length;f.length===p||(0,A.H)(f),++u){t=f[u]
a0=g.$2(t.a,A.aT(w))
if(a0>d){d=a0
e=t}}a1=A.aT(w)
p=x.S
a2=A.S(w,p)
a3=A.S(w,w)
a4=A.S(w,d2)
d2=x.i
a5=A.S(w,d2)
a6=A.S(w,x.d9)
a7=A.S(w,d2)
a8=A.a([],x.s)
a9=new C.dkp(new C.dkl(a1,a2,v,r,a3,l,d3,d4,a4,a5,a6),a8,A.S(p,d2),a7)
p=e.a
a9.$2(p,0)
for(o=new A.dv(v,v.r,v.e),j=a2.gamO(a2);o.A();){b0=o.d
i=b0.a
if(a1.q(0,i))continue
b1=A.ez([i],w)
for(;h.$1(b0);b0=k){k=v.h(0,b0.d)
i=k.a
if(a1.q(0,i)||!b1.K(0,i))break}if(h.$1(b0)&&a2.an(0,b0.d)){i=a2.h(0,b0.d)
i.toString
b2=i+1}else{i=r.h(0,b0.a)
b3=A.nN(J.dM(i==null?B.M:i,j))
if(b3!=null){i=a2.h(0,b3)
i.toString
b2=i}else b2=0}a9.$2(b0.a,b2)}b4=A.S(w,x.cc)
b5=A.a([],x.M)
b6=A.S(w,d2)
b7=new C.dk9(a2,new C.dkq(),b6,a3,b4,v,a4,a5,a6,b5)
for(d2=a8.length,u=0;u<a8.length;a8.length===d2||(0,A.H)(a8),++u){b8=a8[u]
w=a7.h(0,b8)
w.toString
b7.$2(b8,w)}for(d2=new A.dv(b4,b4.r,b4.e),b9=1/0,c0=0,c1=16;d2.A();){w=d2.d.b
o=w.a
b9=Math.min(b9,o-42)
c0=Math.max(c0,o+42)
c1=Math.max(c1,w.b+112+156)}for(d2=b5.length,u=0;u<d2;++u){w=b5[u].b
o=w.a
b9=Math.min(b9,o-42)
c0=Math.max(c0,o+42)
c1=Math.max(c1,w.b+112+40)}c2=24-(b9===1/0?0:b9)
d2=b4.$ti.k("cx<1>")
d2=A.A(new A.cx(b4,d2),d2.k("L.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.H)(d2),++u){b8=d2[u]
c3=b4.h(0,b8)
o=c3.a
j=c3.b
b4.n(0,b8,new C.H0(o,new A.k(j.a+c2,j.b)))}for(d2=b5.length,c4=0;c4<d2;++c4){c5=b5[c4]
w=c5.b
b5[c4]=new C.Ld(c5.a,new A.k(w.a+c2,w.b),c5.c,c5.d)}d2=b6.$ti.k("cx<1>")
d2=A.A(new A.cx(b6,d2),d2.k("L.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.H)(d2),++u){b8=d2[u]
o=b6.h(0,b8)
o.toString
b6.n(0,b8,o+c2)}c6=A.a([],x.dE)
a3.bM(0,new C.dkd(c6,b4))
for(d2=new A.cc(a4,a4.$ti.k("cc<1,2>")).gad(0),w=x.g;d2.A();){c7=d2.d
c8=c7.a
c9=b6.h(0,c8)
if(c9==null)continue
o=A.a([],w)
for(j=J.aJ(c7.b);j.A();){i=j.gN(j)
if(b6.an(0,i)){d0=b6.h(0,i)
d0.toString
o.push(new A.k(d0,b4.h(0,i).b.b))}}for(j=B.d.gad(b5),i=new A.eo(j,new C.dke(c8));i.A();)o.push(j.gN(0).b)
if(o.length===0)continue
B.d.b_(o,new C.dkf())
c6.push(new C.aLE(new A.k(c9,b4.h(0,c8).b.b+112),B.J,!1,o))}return new C.bhJ(b4,c6,b5,c0+c2+24,c1+24,p,b6.h(0,p))},
hFS(d){var w=A.af("(1[5-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(d)
return w==null?null:w.b[1]},
hz2(d,e,f,g,h,i,j,k,l,m,n){return new C.a13(k,f,j,e,l,n,m,d,g,h,i,null)},
aEt(d,e,f,g,h,i,j){return new C.blv(i,d,e,f,j,h,g,null)},
as6:function as6(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aG_:function aG_(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
e3u:function e3u(d){this.a=d},
e3t:function e3t(d){this.a=d},
e3w:function e3w(d,e){this.a=d
this.b=e},
e3x:function e3x(d,e){this.a=d
this.b=e},
e3y:function e3y(d){this.a=d},
e3s:function e3s(d,e){this.a=d
this.b=e},
e3v:function e3v(d){this.a=d},
e3A:function e3A(d){this.a=d},
e3z:function e3z(d,e){this.a=d
this.b=e},
as0:function as0(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFX:function aFX(d,e,f){var _=this
_.d=$
_.e=d
_.f=!1
_.r=e
_.w=f
_.x=!1
_.c=_.a=_.y=null},
e2V:function e2V(d){this.a=d},
e2T:function e2T(d){this.a=d},
e2U:function e2U(d){this.a=d},
e2W:function e2W(d,e){this.a=d
this.b=e},
e2Q:function e2Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2h:function e2h(d){this.a=d},
e2i:function e2i(d,e){this.a=d
this.b=e},
e2z:function e2z(d){this.a=d},
e2x:function e2x(d){this.a=d},
e2y:function e2y(d,e){this.a=d
this.b=e},
e2A:function e2A(d){this.a=d},
e2B:function e2B(d,e){this.a=d
this.b=e},
e2P:function e2P(d,e){this.a=d
this.b=e},
e2w:function e2w(d){this.a=d},
e2v:function e2v(d){this.a=d},
e2u:function e2u(d,e){this.a=d
this.b=e},
e2M:function e2M(){},
e2N:function e2N(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2L:function e2L(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2F:function e2F(d){this.a=d},
e2G:function e2G(d,e,f){this.a=d
this.b=e
this.c=f},
e2E:function e2E(d,e){this.a=d
this.b=e},
e2H:function e2H(d,e){this.a=d
this.b=e},
e2C:function e2C(d,e){this.a=d
this.b=e},
e2D:function e2D(){},
e2I:function e2I(d,e){this.a=d
this.b=e},
e2J:function e2J(d){this.a=d},
e2K:function e2K(d,e){this.a=d
this.b=e},
e2O:function e2O(d,e){this.a=d
this.b=e},
e25:function e25(d,e){this.a=d
this.b=e},
e26:function e26(d,e){this.a=d
this.b=e},
e2Y:function e2Y(d,e,f){this.a=d
this.b=e
this.c=f},
e2S:function e2S(d,e,f){this.a=d
this.b=e
this.c=f},
e2R:function e2R(d){this.a=d},
e27:function e27(d){this.a=d},
e28:function e28(d){this.a=d},
e29:function e29(){},
e2a:function e2a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2e:function e2e(d,e){this.a=d
this.b=e},
e2d:function e2d(d,e){this.a=d
this.b=e},
e2c:function e2c(d){this.a=d},
e2f:function e2f(d,e){this.a=d
this.b=e},
e2b:function e2b(d){this.a=d},
e2X:function e2X(d){this.a=d},
e2r:function e2r(){},
e2s:function e2s(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2q:function e2q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2m:function e2m(d,e,f){this.a=d
this.b=e
this.c=f},
e2l:function e2l(d,e,f){this.a=d
this.b=e
this.c=f},
e2j:function e2j(d,e){this.a=d
this.b=e},
e2n:function e2n(d){this.a=d},
e2o:function e2o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2k:function e2k(d,e){this.a=d
this.b=e},
e2p:function e2p(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2t:function e2t(d,e){this.a=d
this.b=e},
e34:function e34(){},
e35:function e35(d,e){this.a=d
this.b=e},
e36:function e36(d){this.a=d},
e37:function e37(d,e){this.a=d
this.b=e},
e30:function e30(d){this.a=d},
e2Z:function e2Z(d,e){this.a=d
this.b=e},
e31:function e31(d,e){this.a=d
this.b=e},
e32:function e32(d,e){this.a=d
this.b=e},
e33:function e33(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e38:function e38(d){this.a=d},
e3_:function e3_(d){this.a=d},
e2g:function e2g(d){this.a=d},
bhH:function bhH(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
dk7:function dk7(d){this.a=d},
dk6:function dk6(d,e){this.a=d
this.b=e},
dk8:function dk8(d){this.a=d},
dk5:function dk5(d,e){this.a=d
this.b=e},
fJL:function fJL(d,e){this.a=d
this.b=e},
fJM:function fJM(d){this.a=d},
fJN:function fJN(){},
fJJ:function fJJ(d,e){this.a=d
this.b=e},
fJK:function fJK(){},
fJQ:function fJQ(d,e){this.a=d
this.b=e},
fJR:function fJR(d){this.a=d},
fJS:function fJS(){},
fJO:function fJO(d){this.a=d},
fJP:function fJP(d,e){this.a=d
this.b=e},
Ld:function Ld(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
H0:function H0(d,e){this.a=d
this.b=e},
bhJ:function bhJ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dka:function dka(d){this.a=d},
dkr:function dkr(d){this.a=d},
dkj:function dkj(d){this.a=d},
dkk:function dkk(){},
dki:function dki(d){this.a=d},
dkb:function dkb(){},
dkh:function dkh(d){this.a=d},
dkg:function dkg(d,e){this.a=d
this.b=e},
dkc:function dkc(d){this.a=d},
dkl:function dkl(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
dkm:function dkm(d){this.a=d},
dkn:function dkn(d){this.a=d},
dko:function dko(){},
dkp:function dkp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dkq:function dkq(){},
dk9:function dk9(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
dkd:function dkd(d,e){this.a=d
this.b=e},
dke:function dke(d){this.a=d},
dkf:function dkf(){},
aLE:function aLE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhK:function bhK(d,e){this.b=d
this.a=e},
dks:function dks(){},
dkt:function dkt(d){this.a=d},
dku:function dku(d){this.a=d},
dkv:function dkv(){},
blw:function blw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bgK:function bgK(d,e){this.b=d
this.a=e},
bzv:function bzv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
foi:function foi(d){this.a=d},
boM:function boM(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
eYX:function eYX(d){this.a=d},
eYW:function eYW(d,e){this.a=d
this.b=e},
a13:function a13(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.a=o},
aEr:function aEr(){var _=this
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.as=_.Q=_.z=null
_.at=1
_.ax=0
_.ay=!1
_.c=_.a=null},
dyx:function dyx(d,e){this.a=d
this.b=e},
dyw:function dyw(d){this.a=d},
dyu:function dyu(d){this.a=d},
dyv:function dyv(d){this.a=d},
dyG:function dyG(d){this.a=d},
dyH:function dyH(d){this.a=d},
dyF:function dyF(d,e){this.a=d
this.b=e},
dyI:function dyI(){},
dyL:function dyL(d){this.a=d},
dyE:function dyE(d,e){this.a=d
this.b=e},
dyK:function dyK(){},
dyM:function dyM(d){this.a=d},
dyD:function dyD(d,e){this.a=d
this.b=e},
dyN:function dyN(d){this.a=d},
dyC:function dyC(d){this.a=d},
dyO:function dyO(d){this.a=d},
dyB:function dyB(d){this.a=d},
dyP:function dyP(d){this.a=d},
dyA:function dyA(d){this.a=d},
dyQ:function dyQ(d){this.a=d},
dyz:function dyz(d){this.a=d},
dyR:function dyR(d){this.a=d},
dyy:function dyy(d,e){this.a=d
this.b=e},
dyJ:function dyJ(d){this.a=d},
afe:function afe(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
blv:function blv(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
afd:function afd(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i
_.$ti=j},
blu:function blu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dyS:function dyS(d){this.a=d},
dyT:function dyT(d,e){this.a=d
this.b=e},
aEs:function aEs(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aKH:function aKH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aff:function aff(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dz2:function dz2(d){this.a=d},
dz1:function dz1(){},
GW:function GW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
htW(d){var w=d.dd,v=x.N
return w.j6(w,new C.ch5(),v,v)},
i_Y(d){var w=d.bw
if(w>=0)return w
return 5},
htY(d,e){var w,v=B.a.i(e.toLowerCase())
if(v.length===0)return null
w=C.htW(d).h(0,v)
if(w==null||w.length===0)return null
return A.bm(w)},
htX(d,e){var w=C.htY(d,e)
if(w!=null&&w.ca(new A.Y(Date.now(),0,!1)))return!0
return!1},
i_Z(d,e){var w,v,u,t,s=B.a.i(e.toLowerCase())
if(s.length===0)return
w=x.N
v=A.a4(C.htW(d),w,w)
u=C.htY(d,e)
t=u!=null&&u.ca(new A.Y(Date.now(),0,!1))?u:new A.Y(Date.now(),0,!1)
v.n(0,s,t.bO(A.dG(30,0,0,0,0,0).a).ac().al())
d.dd=v},
b2m(d,e,f,g,h,i,j){var w=0,v=A.j(x.y),u,t
var $async$b2m=A.e(function(k,l){if(k===1)return A.f(l,v)
for(;;)switch(w){case 0:if(j.w){u=!0
w=1
break}t=j.a
w=3
return A.b(A.lU(t,B.Ko),$async$b2m)
case 3:if(l){u=!0
w=1
break}u=A.lu(!1,f,t,!1,g.length!==0?g:"Subscribe for Family Tree access \u2014 create trees and upload photos (30 days).",B.Ko,i)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b2m,v)},
ch5:function ch5(){},
i_W(){var w,v=$.ob(),u=J.eF(8,x.N)
for(w=0;w<8;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i5(u)},
JJ(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$JJ=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$JJ)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_family_tree_backup_codes_v1",null,!1,B.bP),$async$JJ)
case 8:r=e
if(r==null){u=A.S(x.N,x.z)
w=1
break}q=J.t(r,"codes")
if(x.f.b(q)){o=A.a4(q,x.N,x.z)
u=o
w=1
break}t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.ac(m)
$.am.$1("[family tree sync codes] load: "+A.v(p))
w=7
break
case 4:w=2
break
case 7:u=A.S(x.N,x.z)
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$JJ,v)},
a9c(d){return C.i_X(d)},
i_X(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$a9c=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$a9c)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iR("ngmy_family_tree_backup_codes_v1",A.J(["codes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d4,null),$async$a9c)
case 8:t=2
w=7
break
case 5:t=4
p=s.pop()
r=A.ac(p)
$.am.$1("[family tree sync codes] save: "+A.v(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$a9c,v)},
ch4(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m
var $async$ch4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:n=B.a.i(d.toLowerCase())
if(n.length===0){u=null
w=1
break}m=J
w=3
return A.b(C.JJ(),$async$ch4)
case 3:t=m.ii(f),t=t.gad(t),s=x.f
case 4:if(!t.A()){w=5
break}r=t.gN(t)
q=r.b
if(s.b(q)){p=J.a2(q)
o=p.h(q,"email")
p=B.a.i(J.m(o==null?"":o).toLowerCase())===n&&J.z(p.h(q,"active"),!0)}else p=!1
if(p){u=r.a
w=1
break}w=4
break
case 5:u=null
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ch4,v)},
OU(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n
var $async$OU=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=null
w=1
break}w=3
return A.b(C.ch4(d),$async$OU)
case 3:t=f
w=t!=null?4:5
break
case 4:w=6
return A.b(C.JJ(),$async$OU)
case 6:s=f
r=J.a2(s)
q=r.h(s,t)
w=x.f.b(q)?7:8
break
case 7:p=x.N
o=x.z
o=A.dC(A.a4(q,p,o),p,o)
o.n(0,"active",!0)
o.n(0,"updatedAt",new A.Y(Date.now(),0,!1).ac().al())
r.n(s,t,o)
w=9
return A.b(C.a9c(s),$async$OU)
case 9:case 8:u=t
w=1
break
case 5:n=C.i_W()
w=10
return A.b(C.JJ(),$async$OU)
case 10:s=f
J.aN(s,n,A.J(["email",B.a.i(d.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=11
return A.b(C.a9c(s),$async$OU)
case 11:u=n
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$OU,v)},
b2l(d){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b2l=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d.toLowerCase())
if(j.length===0){w=1
break}w=3
return A.b(C.JJ(),$async$b2l)
case 3:t=f
for(s=J.dm(t),r=s.gdT(t),r=r.d1(r),q=r.length,p=x.f,o=!1,n=0;n<r.length;r.length===q||(0,A.H)(r),++n){m=r[n]
l=m.b
if(p.b(l)){k=J.t(l,"email")
k=B.a.i(J.m(k==null?"":k).toLowerCase())===j}else k=!1
if(k){s.U(t,m.a)
o=!0}}w=o?4:5
break
case 4:w=6
return A.b(C.a9c(t),$async$b2l)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$b2l,v)},
a9d(d,e,f){var w=0,v=A.j(x.H),u
var $async$a9d=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(f||B.a.i(d).length===0){w=1
break}w=6
return A.b(C.as5(d,e),$async$a9d)
case 6:w=h?3:5
break
case 3:w=7
return A.b(C.OU(d),$async$a9d)
case 7:w=4
break
case 5:w=8
return A.b(C.b2l(d),$async$a9d)
case 8:case 4:case 1:return A.h(u,v)}})
return A.i($async$a9d,v)},
as_(d,e,f,g,h,i){var w=0,v=A.j(x.y),u,t,s,r,q,p,o
var $async$as_=A.e(function(j,k){if(j===1)return A.f(k,v)
for(;;)switch(w){case 0:if(g){u=!0
w=1
break}t=B.a.i(d).toUpperCase()
if(t.length===0){u=!1
w=1
break}if(t==="ADMIN-LOCAL"){u=i
w=1
break}s=B.a.i(h.toLowerCase())
r=B.a.i(f.toLowerCase())
o=!(i||s!==r)
if(o){w=3
break}else k=o
w=4
break
case 3:w=5
return A.b(C.as5(f,e),$async$as_)
case 5:k=!k
case 4:if(k){u=!1
w=1
break}w=6
return A.b(A.cg(),$async$as_)
case 6:if(!k){u=!1
w=1
break}o=J
w=7
return A.b(C.JJ(),$async$as_)
case 7:q=o.t(k,t)
if(!x.f.b(q)){u=!1
w=1
break}p=J.a2(q)
if(!J.z(p.h(q,"active"),!0)){u=!1
w=1
break}p=p.h(q,"email")
u=B.a.i(J.m(p==null?"":p).toLowerCase())===s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$as_,v)},
b2k(d,e){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$b2k=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=B.a.i(d).toUpperCase()
if(r.length===0||r==="ADMIN-LOCAL"){u=!0
w=1
break}w=3
return A.b(A.cg(),$async$b2k)
case 3:if(!g){u=!1
w=1
break}q=J
w=4
return A.b(C.JJ(),$async$b2k)
case 4:t=q.t(g,r)
if(!x.f.b(t)){u=!1
w=1
break}s=J.a2(t)
if(!J.z(s.h(t,"active"),!0)){u=!1
w=1
break}s=s.h(t,"email")
u=B.a.i(J.m(s==null?"":s).toLowerCase())===B.a.i(e.toLowerCase())
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b2k,v)},
i0_(){var w,v=$.ob(),u=J.eF(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i5(u)},
as2(d,e){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$as2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$as2)
case 3:if(!g){u=null
w=1
break}t=C.i0_()
w=4
return A.b(A.X0(),$async$as2)
case 4:s=g
r=B.dY.aN(B.R.au(d.fz(),null))
r=B.cP.gcm().aN(r)
q=e?999:2
J.aN(s,t,A.J(["ownerEmail",d.b,"code",d.a,"payload",r,"usesRemaining",q,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(A.a9e(s),$async$as2)
case 5:p=e?999:2
u=new A.a2b("NGMYFTSYNC2|"+t,t,p)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$as2,v)},
as1(d){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$as1=A.e(function(e,a0){if(e===1)return A.f(a0,v)
for(;;)switch(w){case 0:g=B.a.i(d)
if(g.length===0){u=null
w=1
break}w=3
return A.b(A.X0(),$async$as1)
case 3:p=a0
o=J.a2(p)
n=o.h(p,g)
if(!x.f.b(n)){u=null
w=1
break}m=J.a2(n)
l=A.aU(m.h(n,"usesRemaining"))
k=l==null?null:B.h.M(l)
if(k==null)k=0
if(k<=0){u=null
w=1
break}l=m.h(n,"ownerEmail")
j=J.m(l==null?"":l)
l=m.h(n,"code")
w=4
return A.b(C.b2k(J.m(l==null?"":l),j),$async$as1)
case 4:if(!a0)$.am.$1("[family tree qr stash] owner code inactive; allowing stash restore")
m=m.h(n,"payload")
t=J.m(m==null?"":m)
if(J.aa(t)===0){u=null
w=1
break}s=null
try{r=B.cg.cF(0,B.cN.aN(t))
s=C.htZ(r)}catch(f){q=A.ac(f)
$.am.$1("[family tree qr stash] decode: "+A.v(q))
u=null
w=1
break}if(s==null){u=null
w=1
break}h=k-1
if(h<=0)o.U(p,g)
else{m=x.N
l=x.z
l=A.dC(A.a4(n,m,l),m,l)
l.n(0,"usesRemaining",h)
l.n(0,"lastUsedAt",new A.Y(Date.now(),0,!1).ac().al())
o.n(p,g,l)}w=5
return A.b(A.a9e(p),$async$as1)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$as1,v)},
htZ(d){var w,v,u,t,s=null
try{w=B.R.aM(0,d,s)
if(!x.f.b(w))return s
u=J.t(w,"marker")
if(J.m(u==null?"":u)!=="ngmyFamilyTreeSync")return s
u=C.i01(A.a4(w,x.N,x.z))
return u}catch(t){v=A.ac(t)
$.am.$1("[family tree sync] parse: "+A.v(v))
return s}},
hcD(d){var w=0,v=A.j(x.m),u,t,s
var $async$hcD=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(B.a.Z(s,"NGMYFTSYNC2|")){t=s.split("|")
if(t.length>=2){u=C.as1(t[1])
w=1
break}u=null
w=1
break}u=C.htZ(s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hcD,v)},
i01(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.h(0,"code"),h=J.m(i==null?"":i)
i=d.h(0,"ownerEmail")
w=J.m(i==null?"":i)
if(h.length===0||w.length===0)return null
v=d.h(0,"trees")
i=x.j
if(i.b(v)){u=J.cJ(v,x.f)
u=A.ct(u,new C.ch7(),u.$ti.k("L.E"),x.k)
t=A.a1(u).k("X<L.E>")
s=A.A(new A.X(u,new C.ch8(),t),t.k("L.E"))}else s=A.a([],x._)
u=d.h(0,"exportedAt")
r=A.bm(J.m(u==null?"":u))
if(r==null)r=new A.Y(Date.now(),0,!1)
q=A.S(x.N,x.d)
p=d.h(0,"familyBooks")
u=x.f
if(u.b(p))for(t=J.ii(p),t=t.gad(t),o=x.B;t.A();){n=t.gN(t)
m=J.m(n.a)
l=n.b
if(!i.b(l))continue
n=J.cJ(l,u)
n=A.ct(n,new C.ch9(),n.$ti.k("L.E"),o)
k=A.a1(n).k("X<L.E>")
j=A.A(new A.X(n,new C.cha(),k),k.k("L.E"))
if(j.length!==0)q.n(0,m,j)}return new C.as3(h,w,s,r,q)},
as5(d,e){var w=0,v=A.j(x.y),u,t
var $async$as5=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=!1
w=1
break}if(T.OM(e,d)){u=!0
w=1
break}t=J
w=3
return A.b(C.BC(d),$async$as5)
case 3:u=t.cM(g)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$as5,v)},
chg(d){var w=0,v=A.j(x.bC),u,t,s
var $async$chg=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=J
w=3
return A.b(C.BC(d),$async$chg)
case 3:t=s.b9(f,new C.chh(),x.cs)
t=A.A(t,t.$ti.k("ak.E"))
B.d.b_(t,new C.chi())
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$chg,v)},
X1(d,e,f,g){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m
var $async$X1=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:if(B.a.i(e).length===0){u=null
w=1
break}t=!f
m=t
if(m){w=3
break}else i=m
w=4
break
case 3:w=5
return A.b(C.as5(e,d),$async$X1)
case 5:i=!i
case 4:if(i){u=null
w=1
break}w=t?6:8
break
case 6:w=9
return A.b(C.OU(e),$async$X1)
case 9:s=i
if(s==null){u=null
w=1
break}w=7
break
case 8:s="ADMIN-LOCAL"
case 7:w=10
return A.b(C.BC(e),$async$X1)
case 10:r=i
if(g!=null&&B.a.i(g).length!==0){t=J.dM(r,new C.che(g))
r=A.A(t,t.$ti.k("L.E"))}t=J.a2(r)
if(t.gar(r)){u=null
w=1
break}t=t.dW(r,new C.chf(e),x.k)
r=A.A(t,t.$ti.k("ak.E"))
q=A.S(x.N,x.d)
t=r.length,p=0
case 11:if(!(p<r.length)){w=13
break}o=r[p].a
w=14
return A.b(C.M9(e,o),$async$X1)
case 14:n=i
if(J.cM(n))q.n(0,o,n)
case 12:r.length===t||(0,A.H)(r),++p
w=11
break
case 13:u=new C.as3(s,B.a.i(e.toLowerCase()),r,new A.Y(Date.now(),0,!1),q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$X1,v)},
b2p(d,e,f,g){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$b2p=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.X1(d,e,f,g),$async$b2p)
case 3:q=i
if(q==null){u=null
w=1
break}t=g!=null&&q.c.length!==0?B.d.gH(q.c).b:"all-family-trees"
s=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
s=A.aE(t,s,"_")
r=q.a
u=A.M8(A.aeZ(q.fz(),null,"  "),"ngmy-family-trees-"+s.toLowerCase()+"-"+r+".ngmy.json",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b2p,v)},
b2o(d,e,f,g){var w=0,v=A.j(x.eo),u,t,s,r
var $async$b2o=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.X1(d,e,f,g),$async$b2o)
case 3:r=i
if(r==null){u=null
w=1
break}w=4
return A.b(C.as2(r,f),$async$b2o)
case 4:t=i
if(t==null){u=null
w=1
break}s=t.a
u=new A.aIE(r.a,s,t.c)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b2o,v)},
X2(d,e,f,a0){var w=0,v=A.j(x.gG),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$X2=A.e(function(a1,a2){if(a1===1)return A.f(a2,v)
for(;;)switch(w){case 0:w=3
return A.b(C.hcD(a0),$async$X2)
case 3:g=a2
if(g==null){u=null
w=1
break}t=B.a.Z(B.a.i(a0),"NGMYFTSYNC2|")
s=g.b
r=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
w=!t?4:5
break
case 4:w=6
return A.b(C.as_(g.a,d,e,f,s,r),$async$X2)
case 6:if(!a2){if(r)throw A.V(A.bd("This backup expired or the sender's tree is no longer available."))
throw A.V(A.bd("Backup code is locked. Create a family tree or renew your advisor pass to restore."))}case 5:q=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
p=g.c,o=p.length,n=g.e,m=0,l=0,k=0
case 7:if(!(k<p.length)){w=9
break}j=p[k]
i=j.a
if(i.length===0){w=8
break}w=q?10:11
break
case 10:w=12
return A.b(C.bF2(e,j),$async$X2)
case 12:case 11:w=13
return A.b(C.ajA(e,j,s),$async$X2)
case 13:h=n.h(0,i)
w=h!=null&&J.cM(h)?14:15
break
case 14:w=16
return A.b(C.BL(e,i,h),$async$X2)
case 16:case 15:++m
l+=j.f.length
case 8:p.length===o||(0,A.H)(p),++k
w=7
break
case 9:if(m===0){u=null
w=1
break}u=new A.bsw(l,m,q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$X2,v)},
as3:function as3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
chc:function chc(){},
chd:function chd(){},
chb:function chb(){},
ch7:function ch7(){},
ch8:function ch8(){},
ch9:function ch9(){},
cha:function cha(){},
chh:function chh(){},
chi:function chi(){},
che:function che(d){this.a=d},
chf:function chf(d){this.a=d},
hlV(d,e,f,g,h,i,j){var w=j.a
if(w.length===0)return A.fz(null,x.H)
return A.iz(d,new C.as4(w,e,g,i,f,h,null),!0,null,x.H)},
dk4(d,e,f,g,h,i,j,k){return new C.bhG(i,e,k,j,g,f,h,d,null)},
as4:function as4(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFZ:function aFZ(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
e3h:function e3h(d){this.a=d},
e3i:function e3i(d,e,f){this.a=d
this.b=e
this.c=f},
e3m:function e3m(d,e){this.a=d
this.b=e},
e3n:function e3n(d){this.a=d},
e3e:function e3e(d){this.a=d},
e3f:function e3f(d,e){this.a=d
this.b=e},
e3g:function e3g(d,e){this.a=d
this.b=e},
e3l:function e3l(d){this.a=d},
e3k:function e3k(d,e){this.a=d
this.b=e},
e3j:function e3j(){},
e3p:function e3p(d){this.a=d},
e3q:function e3q(d,e){this.a=d
this.b=e},
e3o:function e3o(d,e){this.a=d
this.b=e},
dkw:function dkw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhI:function bhI(d,e,f){this.d=d
this.e=e
this.a=f},
aes:function aes(d,e,f){this.c=d
this.d=e
this.a=f},
bhG:function bhG(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
bhL:function bhL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a1l:function a1l(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aFY:function aFY(){var _=this
_.d=!1
_.c=_.a=_.e=null},
e39:function e39(d,e){this.a=d
this.b=e},
e3a:function e3a(d){this.a=d},
e3b:function e3b(d){this.a=d},
e3c:function e3c(d){this.a=d},
e3d:function e3d(d){this.a=d},
a1m:function a1m(d){this.a=d},
bmX:function bmX(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
e3r:function e3r(d,e){this.a=d
this.b=e},
b0M(d,e){return new C.b0L(d,e,null)},
b0L:function b0L(d,e,f){this.c=d
this.d=e
this.a=f},
iqi(d){if(!(d!=null&&B.a.Z(d,"ngmy:thumb:")))return null
return B.a.aX(d,11)},
iyt(d){return A.bW(B.L,null,new C.h1d(new C.up(A.Q(d).ax.a===B.H)),d,!0,!0,!0,null,!1,!1,x.N)},
hvU(d,e){return new C.auW(e,d,null)},
aTc(d,e,f,g,h,i,j){var w=C.iqi(i)
if(w!=null)return A.bB(e,new A.a6(j,f,new C.a8h(w,!0,null),null),B.ap)
return A.aSB(e,B.c1,f,g,h,i,j)},
mi:function mi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a8h:function a8h(d,e,f){this.c=d
this.d=e
this.a=f},
bmB:function bmB(d,e){var _=this
_.e=_.d=$
_.dG$=d
_.bh$=e
_.c=_.a=null},
dPJ:function dPJ(d){this.a=d},
dPK:function dPK(){},
dPL:function dPL(d,e){this.a=d
this.b=e},
bmA:function bmA(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
h1d:function h1d(d){this.a=d},
h1c:function h1c(d,e){this.a=d
this.b=e},
h1b:function h1b(d,e){this.a=d
this.b=e},
h1a:function h1a(d,e){this.a=d
this.b=e},
auW:function auW(d,e,f){this.c=d
this.d=e
this.a=f},
cqt:function cqt(d,e){this.a=d
this.b=e},
aO1:function aO1(){},
iye(d){var w=null
return A.cp(w,w,!0,w,new C.h0B(),d,w,!0,!0,x.e2)},
izu(d,e,f,g,h){var w=null
return A.cp(w,w,!0,w,new C.h84(h,g,f,e),d,w,!0,!0,x.N)},
iyg(d,e){var w=null
return A.cp(w,w,!0,w,new C.h0F(e),d,w,!0,!0,x.dY)},
iyf(d){var w=null
return A.cp(w,w,!0,w,new C.h0E(),d,w,!0,!0,x.c5)},
aWb:function aWb(d,e){this.a=d
this.b=e},
aWa:function aWa(d){this.a=d},
aUb:function aUb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h0B:function h0B(){},
h84:function h84(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h0F:function h0F(d){this.a=d},
h0E:function h0E(){},
a_Z:function a_Z(d,e){this.c=d
this.a=e},
aBg:function aBg(){var _=this
_.d=$
_.c=_.a=_.e=null},
dbA:function dbA(d){this.a=d},
dbB:function dbB(d){this.a=d},
dbz:function dbz(d,e){this.a=d
this.b=e},
dbC:function dbC(d){this.a=d},
dbD:function dbD(d){this.a=d},
a_Y:function a_Y(d){this.a=d},
aBf:function aBf(){this.d=$
this.c=this.a=null},
dbw:function dbw(d){this.a=d},
dbx:function dbx(d){this.a=d},
dby:function dby(d){this.a=d},
a_o:function a_o(d){this.a=d},
azS:function azS(){var _=this
_.r=_.f=_.e=_.d=$
_.w="each"
_.c=_.a=null},
cIN:function cIN(){},
cIT:function cIT(d){this.a=d},
cIU:function cIU(d){this.a=d},
cIV:function cIV(d){this.a=d},
cIS:function cIS(){},
cIW:function cIW(d){this.a=d},
cIX:function cIX(d){this.a=d},
cIR:function cIR(){},
cIY:function cIY(d,e){this.a=d
this.b=e},
cIQ:function cIQ(d,e){this.a=d
this.b=e},
cIO:function cIO(d,e){this.a=d
this.b=e},
cIZ:function cIZ(d){this.a=d},
cIP:function cIP(){},
cJ_:function cJ_(d){this.a=d},
a39:function a39(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bzn:function bzn(){this.d=$
this.c=this.a=null},
fnO:function fnO(d,e){this.a=d
this.b=e},
fnP:function fnP(d){this.a=d},
fnQ:function fnQ(d,e){this.a=d
this.b=e},
adt:function adt(d,e){this.a=d
this.b=e},
GK:function GK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bzl:function bzl(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fnM:function fnM(d,e){this.a=d
this.b=e},
azL:function azL(d,e){this.c=d
this.a=e},
bzm:function bzm(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fnN:function fnN(d){this.a=d},
bzk:function bzk(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aQ3:function aQ3(){},
aQ4:function aQ4(){},
bH3(d,e,f,g){var w,v=null,u=Math.abs(d),t=B.h.bb(u),s=B.n.D(B.h.R((u-t)*100),0,99),r=d<0?"-":"",q=A.o9(B.n.v(t),A.af("(\\d{1,3})(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new C.fZS(),v),p=f?34:16,o=f?18:12,n=A.a([],x.R)
if(r.length!==0)n.push(A.d_(v,v,v,v,v,v,v,v,v,A.o(v,v,e,v,v,v,v,v,v,v,v,p*0.7,v,v,g,v,v,!0,v,v,v,v,v,v,v,v),r))
n.push(A.d_(v,v,v,v,v,v,v,v,v,A.o(v,v,e.j(0.82),v,v,v,v,v,v,v,v,o,v,v,B.Q,v,v,!0,v,v,v,v,v,v,v,v),"$"))
n.push(A.d_(v,v,v,v,v,v,v,v,v,A.o(v,v,e,v,v,v,v,v,v,v,v,p,v,v,g,v,1.05,!0,v,-0.6,v,v,v,v,v,v),q))
w=B.a.b3(B.n.v(s),2,"0")
n.push(A.d_(v,v,v,v,v,v,v,v,v,A.o(v,v,e.j(0.88),v,v,v,v,v,v,v,v,o,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),"."+w))
return A.KM(A.d_(n,v,v,v,v,v,v,v,v,v,v),v,v,v,v)},
aSU(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aSU=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(new A.iw().lB(85,1280,B.f4),$async$aSU)
case 3:m=e
if(m==null){u=null
w=1
break}t=5
w=8
return A.b(m.fO(),$async$aSU)
case 8:r=e
if(J.aa(r)===0){u=null
w=1
break}q=C.hvT()
w=9
return A.b(C.cqs(q,r),$async$aSU)
case 9:p=e
if(!p){u=null
w=1
break}u="ngmy:ws-thumb:"+q
w=1
break
t=2
w=7
break
case 5:t=4
l=s.pop()
o=A.ac(l)
$.am.$1("[worksheets] pick photo failed: "+A.v(o))
u=null
w=1
break
w=7
break
case 4:w=2
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aSU,v)},
aTa(d,e){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aTa=A.e(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d==null?null:B.a.i(d)
if(g==null||g.length===0){u=null
w=1
break}i=B.a.Z(g,"ngmy:ws-thumb:")
if(i){u=C.cqp(g)
w=1
break}if(!B.a.Z(g,"data:image")){u=g
w=1
break}r=5e5
if(g.length<=r){u=g
w=1
break}t=4
q=B.a.q(g,",")?B.d.gak(g.split(",")):g
p=B.cN.aN(q)
o=960
case 7:if(!(o>=96)){w=8
break}w=9
return A.b(A.HD(p,!0,null,o).d5(0,B.fO),$async$aTa)
case 9:n=a1
w=10
return A.b(n.kY(),$async$aTa)
case 10:m=a1
w=11
return A.b(m.b.hg(B.h7),$async$aTa)
case 11:l=a1
m.b.t()
if(l==null){w=8
break}i=J.eP(B.dH.gaT(l))
k="data:image/png;base64,"+B.cP.gcm().aN(i)
if(J.aa(k)<=r){u=k
w=1
break}o=B.h.R(o*0.72)
w=7
break
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
j=A.ac(f)
$.am.$1("[worksheets] thumbnail shrink failed: "+A.v(j))
w=6
break
case 3:w=2
break
case 6:u=g
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aTa,v)},
fZS:function fZS(){},
up:function up(d){this.a=d},
auV:function auV(d,e,f){this.c=d
this.d=e
this.a=f},
aHs:function aHs(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
eW6:function eW6(d,e){this.a=d
this.b=e},
eVY:function eVY(d){this.a=d},
eVZ:function eVZ(d){this.a=d},
eW4:function eW4(d,e){this.a=d
this.b=e},
eW3:function eW3(d,e){this.a=d
this.b=e},
eW0:function eW0(d,e){this.a=d
this.b=e},
eW_:function eW_(d,e){this.a=d
this.b=e},
eW1:function eW1(d){this.a=d},
eW2:function eW2(d,e){this.a=d
this.b=e},
eW5:function eW5(d,e){this.a=d
this.b=e},
eVT:function eVT(d,e){this.a=d
this.b=e},
eVX:function eVX(d){this.a=d},
eVW:function eVW(d,e){this.a=d
this.b=e},
eVV:function eVV(d){this.a=d},
eW7:function eW7(d,e){this.a=d
this.b=e},
eW8:function eW8(d,e){this.a=d
this.b=e},
eVU:function eVU(d,e){this.a=d
this.b=e},
hK4(d,e,f){var w="thumbnailPath",v=e.aj()
if(f!=null&&f.length!==0)v.n(0,w,f)
else v.U(0,w)
return A.J(["type","ngmy_worksheet_project_v1","ownerEmail",B.a.i(d),"exportedAt",new A.Y(Date.now(),0,!1).ac().al(),"project",v],x.N,x.z)},
fZT(d,e,f){var w=0,v=A.j(x.N),u
var $async$fZT=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:u=B.R.au(C.hK4(e,f,f.c),null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fZT,v)},
bH5(d,e){var w=0,v=A.j(x.N),u,t,s,r
var $async$bH5=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=C
w=4
return A.b(C.fZT(!0,d,e),$async$bH5)
case 4:w=3
return A.b(r.auT(g,d,e.a),$async$bH5)
case 3:s=g
if(s!=null){u=s.a
w=1
break}t=B.dY.aN(B.R.au(C.hK4(d,e,null),null))
u="NGMY_WS:"+B.kI.gcm().aN(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bH5,v)},
hAw(d){var w,v=d.z,u=v==null?null:B.a.i(v)
if(u!=null&&u.length!==0)return u
v=d.d
w=v==null?null:B.a.i(v)
if(w!=null&&w.length!==0)return w
return null},
hlx(d){var w,v,u,t="ngmy_worksheet_project_v1",s=B.a.i(d)
if(J.aa(s)===0)return!1
if(J.dx(s,"NGMYWSSYNC2|"))return!0
if(J.dx(s,"NGMY_WS:"))return!0
if(J.er(s,t))return!0
if(J.dx(s,"{"))try{w=B.R.aM(0,s,null)
if(x.f.b(w)){v=J.t(w,"type")
v=J.m(v==null?"":v)===t}else v=!1
if(v)return!0}catch(u){}return!1},
iw_(d){var w,v,u,t=C.hAw(d)
if(t==null)return null
if(C.hlx(t))return t
w=B.a.cd(t,"NGMYWSSYNC2|")
if(w>=0){v=B.a.i(B.a.aX(t,w))
if(C.hlx(v))return v}u=B.a.cd(t,"NGMY_WS:")
if(u>=0){v=B.a.i(B.a.aX(t,u))
if(C.hlx(v))return v}return null},
hlw(d){var w,v,u,t,s,r=null,q=B.a.i(d)
if(J.aa(q)===0)return r
if(J.dx(q,"NGMYWSSYNC2|"))return r
try{w=null
t=x.a
if(J.dx(q,"NGMY_WS:")){v=B.cg.cF(0,B.cN.aN(J.oc(q,8)))
w=t.a(B.R.aM(0,v,r))}else w=t.a(B.R.aM(0,q,r))
t=J.t(w,"type")
if(J.m(t==null?"":t)!=="ngmy_worksheet_project_v1")return r
u=J.t(w,"project")
if(!x.f.b(u))return r
t=C.hfd(A.a4(u,x.N,x.z))
return t}catch(s){return r}},
bH4(d){var w=0,v=A.j(x.o),u,t,s,r
var $async$bH4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.a.i(d)
w=B.a.Z(r,"NGMYWSSYNC2|")?3:4
break
case 3:t=r.split("|")
w=t.length>=2?5:6
break
case 5:w=7
return A.b(C.auS(t[1]),$async$bH4)
case 7:s=f
if(s!=null&&B.a.i(s).length!==0){u=C.hlw(s)
w=1
break}case 6:u=null
w=1
break
case 4:u=C.hlw(r)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bH4,v)},
hlv(d){var w=B.n.v(1000*Date.now()),v=d.b
if(B.a.i(v).length===0)v="Shared project"
return new C.lX(w,v,d.c,d.d,new A.Y(Date.now(),0,!1))},
bGA(){var w=0,v=A.j(x.o),u,t
var $async$bGA=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.Mq(),$async$bGA)
case 3:t=e
if(t==null||B.a.i(t).length===0){u=null
w=1
break}u=C.hlw(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGA,v)},
hL4(d,e,f,g){return A.bW(B.L,null,new C.h7S(f,g,e),d,!0,!0,!0,null,!1,!1,x.H)},
h7S:function h7S(d,e,f){this.a=d
this.b=e
this.c=f},
afw:function afw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eWa:function eWa(d,e){this.a=d
this.b=e},
eWb:function eWb(d,e){this.a=d
this.b=e},
eWc:function eWc(d,e){this.a=d
this.b=e},
eWd:function eWd(d,e){this.a=d
this.b=e},
eW9:function eW9(d){this.a=d},
auP:function auP(d,e,f){this.c=d
this.d=e
this.a=f},
boh:function boh(){var _=this
_.c=_.a=_.e=_.d=null},
eVO:function eVO(d,e){this.a=d
this.b=e},
eVP:function eVP(d){this.a=d},
eVQ:function eVQ(d){this.a=d},
auU:function auU(d){this.a=d},
aHr:function aHr(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
eVS:function eVS(d){this.a=d},
eVR:function eVR(d){this.a=d},
i3_(d,e,f,g,h){return new C.Px(h,g,d,e,f,null)},
aMs:function aMs(d,e){this.a=d
this.b=e},
Px:function Px(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHt:function aHt(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=0
_.c=_.a=null},
eWA:function eWA(){},
eWw:function eWw(d,e){this.a=d
this.b=e},
eWx:function eWx(d){this.a=d},
eWh:function eWh(d){this.a=d},
eWf:function eWf(d){this.a=d},
eWg:function eWg(d){this.a=d},
eWq:function eWq(d,e){this.a=d
this.b=e},
eWn:function eWn(d,e){this.a=d
this.b=e},
eWo:function eWo(d,e){this.a=d
this.b=e},
eWp:function eWp(d,e,f){this.a=d
this.b=e
this.c=f},
eWl:function eWl(d,e,f){this.a=d
this.b=e
this.c=f},
eWj:function eWj(d){this.a=d},
eWk:function eWk(d){this.a=d},
eWm:function eWm(d){this.a=d},
eWD:function eWD(d){this.a=d},
eWC:function eWC(d){this.a=d},
eWE:function eWE(d){this.a=d},
eWB:function eWB(d){this.a=d},
eWe:function eWe(d){this.a=d},
eWi:function eWi(d,e){this.a=d
this.b=e},
eWz:function eWz(d,e){this.a=d
this.b=e},
eWy:function eWy(d,e){this.a=d
this.b=e},
eWt:function eWt(d){this.a=d},
eWu:function eWu(d){this.a=d},
eWv:function eWv(d,e){this.a=d
this.b=e},
eWs:function eWs(d,e){this.a=d
this.b=e},
eWr:function eWr(d,e,f){this.a=d
this.b=e
this.c=f},
bB7:function bB7(){},
Bp(d){var w,v=B.a.i(d.toLowerCase())
if(v.length===0)return""
w=A.af("[^a-z0-9@._+-]",!0,!1,!1,!1)
return A.aE(v,w,"_")},
ai5(d,e,f){return C.ijy(d,e,f)},
ijy(d,e,f){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o
var $async$ai5=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(d.aF("String",e,f),$async$ai5)
case 7:q=h
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
r=A.ac(o)
$.am.$1("[worksheets] setString failed for "+e+": "+A.v(r))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ai5,v)},
ai4(d,e){return C.ijx(d,e)},
ijx(d,e){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$ai4=A.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.U(0,e),$async$ai4)
case 6:u=1
w=5
break
case 3:u=2
q=t.pop()
s=A.ac(q)
$.am.$1("[worksheets] remove failed for "+e+": "+A.v(s))
w=5
break
case 2:w=1
break
case 5:return A.h(null,v)
case 1:return A.f(t.at(-1),v)}})
return A.i($async$ai4,v)},
iil(d,e){var w,v,u=e==null?null:B.a.i(e)
if(u!=null&&u.length!==0)return d.Ub(u)
w=d.c
v=w==null?null:B.a.i(w)
if(v!=null&&v.length!==0)return d
return d},
bDW(d){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$bDW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:q=B.a.i(d)
if(q.length===0){u=null
w=1
break}t=B.a.Z(q,"ngmy:thumb:")
if(!t)t=B.a.Z(q,"ngmy:ws-thumb:")
else t=!0
if(t){u=q
w=1
break}w=B.a.Z(q,"data:image")?3:4
break
case 3:w=5
return A.b(C.b5m(q),$async$bDW)
case 5:s=f
if(s!=null){u=s
w=1
break}w=6
return A.b(C.aTa(q,!1),$async$bDW)
case 6:r=f
if(r!=null&&B.a.Z(r,"data:image")&&r.length<=12e4){u=r
w=1
break}u=null
w=1
break
case 4:u=q
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bDW,v)},
hRB(d){var w,v,u,t,s,r="unitLabel",q="each",p=A.aU(d.h(0,"price")),o=p==null?null:p
if(o==null)o=0
w=A.aU(d.h(0,"quantity"))
if(w==null)w=null
v=A.aU(d.h(0,"unitPrice"))
if(v==null)v=null
if(w!=null&&v!=null){p=d.h(0,"id")
p=J.m(p==null?"":p)
u=d.h(0,"name")
u=J.m(u==null?"":u)
t=w<=0?1:w
s=d.h(0,r)
if(B.a.i(J.m(s==null?q:s)).length===0)s=q
else{s=d.h(0,r)
s=J.m(s==null?q:s)}return new C.rI(p,u,t,v,s)}p=d.h(0,"id")
p=J.m(p==null?"":p)
u=d.h(0,"name")
return new C.rI(p,J.m(u==null?"":u),1,o,q)},
hfd(d){var w,v,u,t,s=d.h(0,"items"),r=A.a([],x.C)
if(x.j.b(s)){w=J.cJ(s,x.f)
w=A.ct(w,new C.cI5(),w.$ti.k("L.E"),x.Q)
v=A.a1(w).k("X<L.E>")
r=A.A(new A.X(w,new C.cI6(),v),v.k("L.E"))}w=d.h(0,"id")
w=J.m(w==null?"":w)
v=d.h(0,"name")
v=J.m(v==null?"":v)
u=d.h(0,"thumbnailPath")
u=u==null?null:J.m(u)
t=d.h(0,"createdAt")
t=A.bm(J.m(t==null?"":t))
return new C.lX(w,v,u,r,t==null?new A.Y(Date.now(),0,!1):t)},
inL(d){var w=d==null?"":d
switch(w.toLowerCase()){case"male":case"m":return D.x1
case"female":case"f":return D.oE
default:return D.zq}},
hGt(d){switch(d.a){case 0:return"male"
case 1:return"female"
case 2:return"unknown"}},
hpS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"id")
i=J.m(i==null?"":i)
w=d.h(0,"name")
w=J.m(w==null?"":w)
v=d.h(0,"gender")
v=C.inL(v==null?j:J.m(v))
u=d.h(0,"parentId")
u=u==null?j:J.m(u)
t=d.h(0,"spouseId")
t=t==null?j:J.m(t)
s=d.h(0,"photoPath")
s=s==null?j:J.m(s)
r=d.h(0,"notes")
r=J.m(r==null?"":r)
q=d.h(0,"birthDate")
q=J.m(q==null?"":q)
p=d.h(0,"birthPlace")
p=J.m(p==null?"":p)
o=d.h(0,"deathDate")
o=J.m(o==null?"":o)
n=d.h(0,"occupation")
n=J.m(n==null?"":n)
m=A.aU(d.h(0,"birthOrder"))
m=m==null?j:B.h.M(m)
if(m==null)m=1
l=J.z(d.h(0,"hidden"),!0)
k=A.aU(d.h(0,"visibleChildrenCap"))
k=k==null?j:B.h.M(k)
return new C.ic(i,w,v,u,t,s,r,q,p,o,n,m,l,k==null?0:k)},
inN(d){var w=d==null?"":d
switch(w.toLowerCase()){case"editor":return D.PU
case"viewer":return D.kV
default:return D.uZ}},
inO(d){switch(d.a){case 1:return"editor"
case 2:return"viewer"
case 0:return"owner"}},
HE(d,e){var w=B.a.i(d.x)
if(w.length!==0)return B.a.i(w.toLowerCase())
return B.a.i(e.toLowerCase())},
aRT(d,e){return B.a.i(e.toLowerCase())===C.HE(d,e)&&d.y!==D.kV},
uD(d,e){var w,v=d.y
if(v===D.kV)return!1
w=B.a.i(e.toLowerCase())
if(w===C.HE(d,e))return!0
if(v===D.PU)return!0
v=d.e
return new A.O(v,A.hlB(),A.U(v).k("O<1,n>")).q(0,w)},
in7(d){return J.dM(d,new C.fIE()).gI(0)},
h8E(d){var w=0,v=A.j(x.y),u,t
var $async$h8E=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=J
w=3
return A.b(C.BC(d),$async$h8E)
case 3:u=t.uS(f,new C.h8F(d))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h8E,v)},
bF2(d,e){var w=0,v=A.j(x.H),u,t
var $async$bF2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.BC(d),$async$bF2)
case 3:t=g
if(J.uS(t,new C.fFU(e))){w=1
break}if(C.in7(t)>=2)throw A.V(A.bd("You can only keep 2 shared family trees. Remove one before importing another."))
case 1:return A.h(u,v)}})
return A.i($async$bF2,v)},
anb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.h(0,"members"),g=A.a([],x.u),f=x.j
if(f.b(h)){w=J.cJ(h,x.f)
w=A.ct(w,new C.bTZ(),w.$ti.k("L.E"),x.P)
v=A.a1(w).k("X<L.E>")
g=A.A(new A.X(w,new C.bU_(),v),v.k("L.E"))}u=d.h(0,"collaboratorEmails")
if(f.b(u)){w=J.b9(u,new C.bU0(),x.N)
t=A.A(w,w.$ti.k("ak.E"))}else t=A.a([],x.s)
w=d.h(0,"id")
w=J.m(w==null?"":w)
v=d.h(0,"name")
v=J.m(v==null?"":v)
s=d.h(0,"code")
s=J.m(s==null?"":s)
r=J.z(d.h(0,"isPrivate"),!1)
q=d.h(0,"createdAt")
q=A.bm(J.m(q==null?"":q))
if(q==null)q=new A.Y(Date.now(),0,!1)
p=A.aU(d.h(0,"visibleChildrenPerParent"))
p=p==null?null:B.h.M(p)
if(p==null)p=0
o=d.h(0,"ownerEmail")
o=J.m(o==null?"":o)
n=d.h(0,"localRole")
n=C.inN(n==null?null:J.m(n))
m=A.a([],x.Y)
f=J.aJ(f.b(d.h(0,"games"))?f.a(d.h(0,"games")):B.bK)
l=x.f
k=x.N
j=x.z
while(f.A()){i=f.gN(f)
if(l.b(i))m.push(A.a4(i,k,j))}return new C.le(w,v,s,!r,t,g,q,p,o,n,m)},
hGI(d){var w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(d.toUpperCase(),w,"")
w=v.length
if(w===0)return"TREE"
return w<=8?v:B.a.az(v,0,8)},
E4(d){var w=0,v=A.j(x.gk),u,t,s,r,q,p,o,n,m,l
var $async$E4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.Tb(d),$async$E4)
case 3:l=f
if(l.length===0){u=A.a([],x.D)
w=1
break}w=4
return A.b(A.aB(),$async$E4)
case 4:t=f
w=5
return A.b(t.a81(0),$async$E4)
case 5:w=6
return A.b(C.fvV(t,l),$async$E4)
case 6:s=f
if(J.cM(s)){u=s
w=1
break}r=B.a.gY(B.a.i(l.toLowerCase()))
q=t.a
p=J.a2(q)
o=A.aZ(p.h(q,"ngmy_worksheets_projects_v2_"+Math.abs(r)))
w=o!=null&&o.length!==0?7:8
break
case 7:n=C.hBd(o)
w=n.length!==0?9:10
break
case 9:w=11
return A.b(C.pp(l,n),$async$E4)
case 11:u=n
w=1
break
case 10:case 8:m=A.aZ(p.h(q,"ngmy_worksheets_projects_v1_"+Math.abs(B.a.gY(l))))
w=m!=null&&m.length!==0?12:13
break
case 12:n=C.hBd(m)
w=n.length!==0?14:15
break
case 14:w=16
return A.b(C.pp(l,n),$async$E4)
case 16:u=n
w=1
break
case 15:case 13:u=A.a([],x.D)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$E4,v)},
fvV(d,e){return C.ifE(d,e)},
ifE(a8,a9){var w=0,v=A.j(x.gk),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$fvV=A.e(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a8.a
a4=J.a2(a3)
a5=A.aZ(a4.h(a3,"ngmy_worksheets_index_v3_"+C.Bp(a9)))
if(a5==null||B.a.i(a5).length===0){u=A.a([],x.D)
w=1
break}t=4
r=B.R.aM(0,a5,null)
if(!x.j.b(r)){a3=A.a([],x.D)
u=a3
w=1
break}q=A.a([],x.D)
p=!1
f=J.aJ(r),e=x.N,d=x.z,a0=x.f
case 7:if(!f.A()){w=8
break}o=f.gN(f)
n=B.a.i(J.m(o))
if(J.aa(n)===0){w=7
break}m=A.aZ(a4.h(a3,"ngmy_worksheet_item_v3_"+C.Bp(a9)+"_"+n))
if(m==null||m.length===0){w=7
break}t=10
l=B.R.aM(0,m,null)
if(!a0.b(l)){w=7
break}k=C.hfd(A.a4(l,e,d))
w=k.a.length!==0&&k.b.length!==0?13:14
break
case 13:j=A.aZ(a4.h(a3,"ngmy_worksheet_thumb_v3_"+C.Bp(a9)+"_"+n))
i=C.iil(k,j)
a1=i.c
h=a1==null?null:B.a.i(a1)
w=h!=null&&B.a.Z(h,"data:image")?15:16
break
case 15:w=17
return A.b(C.b5m(h),$async$fvV)
case 17:g=b1
if(g!=null){i=i.Ub(g)
p=!0}case 16:J.bR(q,i)
case 14:t=4
w=12
break
case 10:t=9
a6=s.pop()
w=12
break
case 9:w=4
break
case 12:w=7
break
case 8:J.Tm(q,new C.fvW())
if(p&&J.aa(q)!==0)C.pp(a9,q)
u=q
w=1
break
t=2
w=6
break
case 4:t=3
a7=s.pop()
a3=A.a([],x.D)
u=a3
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$fvV,v)},
bFy(d,e){var w=0,v=A.j(x.o),u,t,s,r,q,p
var $async$bFy=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.Tb(d),$async$bFy)
case 3:r=g
q=B.a.i(e)
if(r.length===0||q.length===0){u=null
w=1
break}p=J
w=4
return A.b(C.E4(r),$async$bFy)
case 4:t=p.aJ(g)
case 5:if(!t.A()){w=6
break}s=t.gN(t)
if(s.a===q){u=s
w=1
break}w=5
break
case 6:u=null
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bFy,v)},
hBd(d){var w,v,u,t
try{w=B.R.aM(0,d,null)
if(!x.j.b(w)){v=A.a([],x.D)
return v}v=J.cJ(w,x.f)
v=A.ct(v,new C.frf(),v.$ti.k("L.E"),x.fA)
u=A.a1(v).k("X<L.E>")
v=A.A(new A.X(v,new C.frg(),u),u.k("L.E"))
B.d.b_(v,new C.frh())
return v}catch(t){v=A.a([],x.D)
return v}},
pp(d,e){return C.iy4(d,e)},
iy4(b2,b3){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$pp=A.e(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.Tb(b2),$async$pp)
case 3:a8=b5
if(J.aa(a8)===0){u=!1
w=1
break}w=4
return A.b(A.aB(),$async$pp)
case 4:r=b5
q=A.a([],x.s)
t=6
a2=C.Bp(a8)
p=A.aZ(J.t(r.a,"ngmy_worksheets_index_v3_"+a2))
w=p!=null&&p.length!==0?9:10
break
case 9:t=12
a2=x.N
o=J.b9(x.j.a(B.R.aM(0,p,null)),new C.h0p(),a2).fI(0)
a2=J.b9(b3,new C.h0q(),a2).c_(0,new C.h0r())
n=A.d6(a2,a2.$ti.k("L.E"))
a2=o,a2=A.e6(a2,a2.r,A.a1(a2).c),a3=a2.$ti.c,a4=x.f
case 15:if(!a2.A()){w=16
break}a5=a2.d
m=a5==null?a3.a(a5):a5
w=!J.er(n,m)?17:18
break
case 17:a5=C.Bp(a8)
l=A.aZ(J.t(r.a,"ngmy_worksheet_thumb_v3_"+a5+"_"+m))
w=19
return A.b(C.aap(l),$async$pp)
case 19:t=21
a5=C.Bp(a8)
k=A.aZ(J.t(r.a,"ngmy_worksheet_item_v3_"+a5+"_"+m))
w=k!=null&&k.length!==0?24:25
break
case 24:j=B.R.aM(0,k,null)
w=a4.b(j)?26:27
break
case 26:a5=J.t(j,"thumbnailPath")
w=28
return A.b(C.aap(a5==null?null:J.m(a5)),$async$pp)
case 28:case 27:case 25:t=12
w=23
break
case 21:t=20
a9=s.pop()
w=23
break
case 20:w=12
break
case 23:w=29
return A.b(C.ai4(r,"ngmy_worksheet_item_v3_"+C.Bp(a8)+"_"+m),$async$pp)
case 29:w=30
return A.b(C.ai4(r,"ngmy_worksheet_thumb_v3_"+C.Bp(a8)+"_"+m),$async$pp)
case 30:case 18:w=15
break
case 16:t=6
w=14
break
case 12:t=11
b0=s.pop()
w=14
break
case 11:w=6
break
case 14:case 10:a2=J.cL(b3),a3=a2.gad(b3)
case 31:if(!a3.A()){w=32
break}i=a3.gN(a3)
if(i.a.length===0||B.a.i(i.b).length===0){w=31
break}a4=i.c
h=a4==null?null:B.a.i(a4)
g=i
w=h!=null&&h.length!==0?33:35
break
case 33:w=36
return A.b(C.bDW(h),$async$pp)
case 36:f=b5
w=f!=null&&f.length!==0?37:39
break
case 37:a4=i.a
w=40
return A.b(C.ai5(r,"ngmy_worksheet_thumb_v3_"+C.Bp(a8)+"_"+a4,f),$async$pp)
case 40:g=i.Ub(f)
w=38
break
case 39:$.am.$1("[worksheets] photo not saved for "+i.a+" \u2014 saving project without thumbnail")
a4=i.a
w=41
return A.b(C.ai4(r,"ngmy_worksheet_thumb_v3_"+C.Bp(a8)+"_"+a4),$async$pp)
case 41:g=i.Ub(null)
case 38:w=34
break
case 35:a4=i.a
w=42
return A.b(C.ai4(r,"ngmy_worksheet_thumb_v3_"+C.Bp(a8)+"_"+a4),$async$pp)
case 42:case 34:a4=i.a
w=43
return A.b(C.ai5(r,"ngmy_worksheet_item_v3_"+C.Bp(a8)+"_"+a4,B.R.au(g.aj(),null)),$async$pp)
case 43:e=b5
if(!e){$.am.$1("[worksheets] failed to save project "+i.a+" for "+A.v(a8))
w=31
break}J.bR(q,i.a)
w=31
break
case 32:w=44
return A.b(C.ai5(r,"ngmy_worksheets_index_v3_"+C.Bp(a8),B.R.au(q,null)),$async$pp)
case 44:d=b5
if(!d){$.am.$1("[worksheets] failed to save project index for "+A.v(a8))
u=!1
w=1
break}a3=a2.f5(b3,new C.h0s(q))
a4=a3.$ti.k("cR<1,a7<n,@>>")
a7=A.A(new A.cR(a3,new C.h0t(),a4),a4.k("L.E"))
a0=a7
w=45
return A.b(C.ai5(r,"ngmy_worksheets_projects_v2_"+Math.abs(B.a.gY(B.a.i(a8.toLowerCase()))),B.R.au(a0,null)),$async$pp)
case 45:w=46
return A.b(J.hQG(r),$async$pp)
case 46:if(a2.gcl(b3)&&J.aa(q)===0){u=!1
w=1
break}u=!0
w=1
break
t=2
w=8
break
case 6:t=5
b1=s.pop()
a1=A.ac(b1)
$.am.$1("[worksheets] saveWorksheetProjects error: "+A.v(a1))
u=!1
w=1
break
w=8
break
case 5:w=2
break
case 8:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$pp,v)},
MA(d,e){var w=0,v=A.j(x.y),u,t,s,r
var $async$MA=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.E4(d),$async$MA)
case 3:t=g
s=J.cL(t)
r=s.bp(t,new C.h8D(e))
if(r===-1)s.cf(t,0,e)
else s.n(t,r,e)
u=C.pp(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$MA,v)},
bFi(d,e){var w=0,v=A.j(x.H),u
var $async$bFi=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.E4(d),$async$bFi)
case 2:u=g
J.mS(u,new C.fJ7(e))
w=3
return A.b(C.pp(d,u),$async$bFi)
case 3:return A.h(null,v)}})
return A.i($async$bFi,v)},
HG(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$HG=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$HG)
case 3:l=f
k=A.a([],x._)
j=B.a.gY(B.a.i(d.toLowerCase()))
i=A.aZ(J.t(l.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(j)))
if(i!=null&&i.length!==0)try{t=B.R.aM(0,i,null)
if(x.j.b(t)){j=J.cJ(t,x.f)
j=A.ct(j,new C.fMH(),j.$ti.k("L.E"),x.k)
s=A.a1(j).k("X<L.E>")
r=A.A(new A.X(j,new C.fMI(),s),s.k("L.E"))
B.d.b_(r,new C.fMJ())
k=r}}catch(h){}w=4
return A.b(C.fsb(d),$async$HG)
case 4:p=f
if(p==null){u=k
w=1
break}o=C.ig3(k,p,d)
j=A.U(o)
s=j.k("O<1,a7<n,@>>")
s=A.A(new A.O(o,new C.fMK(),s),s.k("ak.E"))
n=B.R.au(s,null)
s=i
w=n!==(s==null?"":s)?5:6
break
case 5:w=7
return A.b(C.Si(d,o),$async$HG)
case 7:case 6:j=j.k("X<1>")
m=A.A(new A.X(o,new C.fML(d),j),j.k("L.E"))
if(m.length!==0)C.aRE(d,m)
u=o
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$HG,v)},
h0a(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$h0a=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Si(d,e),$async$h0a)
case 3:t=J.dM(e,new C.h0b(d))
s=A.A(t,t.$ti.k("L.E"))
if(s.length===0){u=!0
w=1
break}u=C.aRE(d,s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h0a,v)},
a4S(d,e){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a4S=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=A.a([],x._)
w=2
return A.b(A.aB(),$async$a4S)
case 2:n=g
m=B.a.gY(B.a.i(d.toLowerCase()))
l=A.aZ(J.t(n.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(m)))
if(l!=null&&l.length!==0)try{u=B.R.aM(0,l,null)
if(x.j.b(u)){m=J.cJ(u,x.f)
m=A.ct(m,new C.h8y(),m.$ti.k("L.E"),x.k)
t=A.a1(m).k("X<L.E>")
s=A.A(new A.X(m,new C.h8z(),t),t.k("L.E"))
o=s}}catch(k){}q=J.nG(o,new C.h8A(e))
if(B.a.i(e.x).length===0&&C.uD(e,d)){m=B.a.i(d.toLowerCase())
p=e.aGW(e.y===D.kV?D.kV:D.uZ,m)}else p=e
if(q===-1)J.lG(o,0,p)
else J.aN(o,q,p)
w=3
return A.b(C.Si(d,o),$async$a4S)
case 3:w=C.uD(p,d)?4:5
break
case 4:w=6
return A.b(C.aRD(C.HE(p,d),p),$async$a4S)
case 6:if(!g)$.am.$1("[family_trees] cloud save failed for "+p.a+" \u2014 run supabase/family_trees_table.sql if table is missing")
case 5:return A.h(null,v)}})
return A.i($async$a4S,v)},
aRR(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$aRR=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.HG(d),$async$aRR)
case 2:u=g
t=J.cL(u)
s=A.nN(t.f5(u,new C.fIP(e)))
t.bq(u,new C.fIQ(e))
w=3
return A.b(C.Si(d,u),$async$aRR)
case 3:w=s!=null&&C.aRT(s,d)?4:5
break
case 4:w=6
return A.b(C.frj(e),$async$aRR)
case 6:case 5:return A.h(null,v)}})
return A.i($async$aRR,v)},
ajS(d){var w=d.f,v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.h8J(),v),v.k("L.E"))
return w},
hiV(d,e){var w,v=d.f,u=A.nN(new A.X(v,new C.fIj(e),A.U(v).k("X<1>")))
v=C.ajS(d)
w=A.U(v).k("X<1>")
v=A.A(new A.X(v,new C.fIk(e,u),w),w.k("L.E"))
B.d.b_(v,new C.fIl())
return v},
inR(d,e){var w=e.at
if(w>0)return w
w=d.w
if(w>0)return w
return 0},
hL8(d,e){var w,v,u=e.d
if(u==null||u.length===0)return 0
w=B.d.bp(C.hiV(d,u),new C.h85(e))
if(w>=0)return w+1
v=e.Q
return v>0?v:0},
ipm(d,e){var w
if(e==null||e.length===0)return 1
w=C.hiV(d,e)
if(w.length===0)return 1
return new A.O(w,new C.fNy(),A.U(w).k("O<1,G>")).eK(0,B.wp)+1},
ixY(d){var w,v=C.ajS(d)
if(v.length===0)return null
w=new A.X(v,new C.h04(),A.U(v).k("X<1>"))
if(!w.gar(0))return w.gH(0)
return B.d.gH(v)},
inM(d){return A.J(["id",d.a,"name",d.b,"gender",C.hGt(d.c),"birthDate",d.w,"birthPlace",d.x,"deathDate",d.y,"occupation",d.z,"notes",d.r,"parentId",d.d,"spouseId",d.e,"birthOrder",d.Q,"hidden",d.as,"visibleChildrenCap",d.at],x.N,x.z)},
iph(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=x.N,a1=A.S(a0,x.P)
for(w=a3.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
a1.n(0,t.a,t)}s=A.a([],x.u)
r=A.aT(a0)
for(a0=a2.f,v=a0.length,u=0;u<a0.length;a0.length===v||(0,A.H)(a0),++u){q=a0[u]
p=q.a
r.K(0,p)
o=a1.h(0,p)
if(o==null)p=q
else{p=o.b
p=p.length!==0?p:q.b
n=o.c
n=n!==D.zq?n:q.c
m=o.w
m=m.length!==0?m:q.w
l=o.x
l=l.length!==0?l:q.x
k=o.y
k=k.length!==0?k:q.y
j=o.z
j=j.length!==0?j:q.z
i=o.r
i=i.length!==0?i:q.r
h=o.d
if(h==null)h=q.d
g=o.e
if(g==null)g=q.e
f=o.Q
f=f>0?f:q.Q
e=o.as
d=o.at
d=d>0?d:q.at
d=q.aGR(m,f,l,k,n,e,p,i,j,h,q.f,g,d)
p=d}s.push(p)}for(a0=w.length,u=0;u<w.length;w.length===a0||(0,A.H)(w),++u){o=w[u]
if(!r.q(0,o.a))s.push(o)}a0=a3.b
a0=a0.length!==0?a0:a2.b
a1=a3.c
a1=a1.length!==0?a1:a2.c
w=a3.e
w=w.length!==0?w:a2.e
v=a2.x
v=v.length!==0?v:a3.x
return a2.cQK(a1,w,a3.d,a2.y,s,a0,v)},
BC(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o
var $async$BC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$BC)
case 3:q=f
p=B.a.gY(B.a.i(d.toLowerCase()))
o=A.aZ(J.t(q.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(p)))
if(o==null||o.length===0){u=A.a([],x._)
w=1
break}try{t=B.R.aM(0,o,null)
if(!x.j.b(t)){p=A.a([],x._)
u=p
w=1
break}p=J.cJ(t,x.f)
p=A.ct(p,new C.fME(),p.$ti.k("L.E"),x.k)
s=A.a1(p).k("X<L.E>")
p=A.A(new A.X(p,new C.fMF(),s),s.k("L.E"))
B.d.b_(p,new C.fMG())
u=p
w=1
break}catch(n){p=A.a([],x._)
u=p
w=1
break}case 1:return A.h(u,v)}})
return A.i($async$BC,v)},
ajA(b1,b2,b3){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$ajA=A.e(function(b4,b5){if(b4===1)return A.f(b5,v)
for(;;)switch(w){case 0:a5=B.a.i(b3.toLowerCase())===B.a.i(b1.toLowerCase())
a6=a5?D.uZ:D.kV
a7=C.HE(b2,b3)
w=2
return A.b(C.BC(b1),$async$ajA)
case 2:a8=b5
a9=J.cL(a8)
b0=a9.bp(a8,new C.h0_(b2))
w=!a5&&b0===-1?3:4
break
case 3:w=5
return A.b(C.bF2(b1,b2),$async$ajA)
case 5:case 4:if(b0===-1){u=b2.aGW(a6,a7)
a9.cf(a8,0,u)}else{t=a9.h(a8,b0)
s=A.S(x.N,x.P)
for(r=t.f,q=r.length,p=0;p<r.length;r.length===q||(0,A.H)(r),++p){o=r[p]
s.n(0,o.a,o)}for(r=b2.f,q=r.length,p=0;p<r.length;r.length===q||(0,A.H)(r),++p){n=r[p]
m=n.a
l=s.h(0,m)
if(l==null)s.n(0,m,n)
else{k=n.f
j=k==null?null:B.a.i(k)
k=n.b
k=k.length!==0?k:l.b
i=n.c
i=i!==D.zq?i:l.c
h=n.d
if(h==null)h=l.d
g=n.e
if(g==null)g=l.e
f=j!=null&&j.length!==0?j:l.f
e=n.r
e=e.length!==0?e:l.r
d=n.w
d=d.length!==0?d:l.w
a0=n.x
a0=a0.length!==0?a0:l.x
a1=n.y
a1=a1.length!==0?a1:l.y
a2=n.z
a2=a2.length!==0?a2:l.z
a3=n.Q
a3=a3>0?a3:l.Q
a4=n.at
a4=a4>0?a4:l.at
s.n(0,m,l.aGR(d,a3,a0,a1,i,n.as,k,e,a2,h,f,g,a4))}}r=b2.b
r=r.length!==0?r:t.b
q=b2.c
q=q.length!==0?q:t.c
m=b2.e
m=m.length!==0?m:t.e
k=s.$ti.k("ba<2>")
s=A.A(new A.ba(s,k),k.k("L.E"))
k=a5?D.uZ:D.kV
u=t.cQM(q,m,b2.d,k,s,r,a7,b2.w)
a9.n(a8,b0,u)}w=6
return A.b(C.Si(b1,a8),$async$ajA)
case 6:w=a5?7:8
break
case 7:w=9
return A.b(C.aRD(B.a.i(b3.toLowerCase()),u),$async$ajA)
case 9:case 8:return A.h(null,v)}})
return A.i($async$ajA,v)},
hBI(d,e){var w,v,u,t,s,r,q="collaboratorEmails",p="visibleChildrenPerParent",o=new A.Y(Date.now(),0,!1).ac().al(),n=B.a.i(e.toLowerCase()),m=d.f,l=A.U(m).k("O<1,a7<n,@>>"),k=A.A(new A.O(m,C.hKe(),l),l.k("ak.E"))
m=d.a
l=d.b
w=d.c
v=d.d
u=d.e
t=d.w
s=d.r
r=x.N
return A.J(["id",m,"userEmail",n,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"payload",A.J(["id",m,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"ownerEmail",n,"createdAt",s.ac().al(),"updatedAt",o],r,x.K),"createdAt",s.ac().al(),"updatedAt",o],r,x.z)},
hBJ(d,e){var w=new A.Y(Date.now(),0,!1).ac().al(),v=B.a.i(e.toLowerCase()),u=d.f,t=A.U(u).k("O<1,a7<n,@>>")
u=A.A(new A.O(u,C.hKe(),t),t.k("ak.E"))
return A.J(["id",d.a,"userEmail",v,"name",d.b,"code",d.c,"isPrivate",d.d,"collaboratorEmails",d.e,"members",u,"createdAt",d.r.ac().al(),"updatedAt",w],x.N,x.z)},
idm(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="userEmail",j=J.a2(d),i=j.h(d,"payload"),h=x.f
if(h.b(i)){w=C.anb(A.a4(i,x.N,x.z))
if(w.a.length!==0&&w.f.length!==0){j=j.h(d,k)
v=B.a.i(J.m(j==null?w.x:j).toLowerCase())
u=B.a.i(e.toLowerCase())
j=w.e
j=new A.O(j,A.hlB(),A.U(j).k("O<1,n>")).c_(0,new C.frY())
t=A.A(j,j.$ti.k("L.E"))
if(u===v)s=D.uZ
else s=B.d.q(t,u)?D.PU:D.kV
return w.aGW(s,v)}}r=x.j
if(!r.b(j.h(d,"members"))&&h.b(j.h(d,"data")))return C.anb(A.a4(h.a(j.h(d,"data")),x.N,x.z))
q=j.h(d,"members")
if(r.b(q)){h=J.cJ(q,h)
h=A.ct(h,new C.frZ(),h.$ti.k("L.E"),x.P)
p=A.a1(h).k("X<L.E>")
o=A.A(new A.X(h,new C.fs_(),p),p.k("L.E"))}else o=A.a([],x.u)
n=j.h(d,"collaboratorEmails")
if(r.b(n)){h=J.b9(n,new C.fs0(),x.N).c_(0,new C.fs1())
t=A.A(h,h.$ti.k("L.E"))}else t=A.a([],x.s)
h=j.h(d,k)
v=B.a.i(J.m(h==null?"":h).toLowerCase())
u=B.a.i(e.toLowerCase())
if(u===v)s=D.uZ
else s=B.d.q(t,u)?D.PU:D.kV
h=j.h(d,"id")
h=J.m(h==null?"":h)
r=j.h(d,"name")
r=J.m(r==null?"":r)
p=j.h(d,"code")
p=J.m(p==null?"":p)
m=J.z(j.h(d,"isPrivate"),!1)
l=j.h(d,"createdAt")
l=A.bm(J.m(l==null?"":l))
if(l==null)l=new A.Y(Date.now(),0,!1)
j=A.aU(j.h(d,"visibleChildrenPerParent"))
j=j==null?null:B.h.M(j)
if(j==null)j=0
return new C.le(h,r,p,!m,t,o,l,j,v,s,B.cd)},
fsb(a2){var w=0,v=A.j(x.eK),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$fsb=A.e(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:a0=B.a.i(a2.toLowerCase())
if(J.aa(a0)===0){u=null
w=1
break}t=4
r=new C.fsf()
h=x.N
g=x.z
w=7
return A.b(A.h3(A.a([A.mw("family_trees","*",null,A.J(["userEmail",a0],h,g),null,null,!0,null,null,!1,B.bP),r.$2(A.mw("family_trees","*",A.J(["collaboratorEmails",A.a([a0],x.s)],h,g),null,null,null,!0,null,null,!1,B.bP),"collaborator"),r.$2(A.mw("family_trees","*",null,A.J(["isPrivate",!1],h,g),null,null,!0,null,null,!1,B.bP),"public")],x.cl),x.fO),$async$fsb)
case 7:q=a4
p=J.t(q,0)
o=J.t(q,1)
n=J.t(q,2)
g=x.a
m=A.S(h,g)
h=A.A(p,g)
l=h
J.fs(l,o)
J.fs(l,n)
l=l
h=l.length
f=0
for(;f<l.length;l.length===h||(0,A.H)(l),++f){k=l[f]
g=J.t(k,"id")
j=J.m(g==null?"":g)
if(J.aa(j)!==0)J.aN(m,j,k)}l=m
h=A.a1(l).k("ba<2>")
h=A.ct(new A.ba(l,h),new C.fsc(a0),h.k("L.E"),x.k)
l=A.a1(h).k("X<L.E>")
l=A.A(new A.X(h,new C.fsd(),l),l.k("L.E"))
B.d.b_(l,new C.fse())
u=l
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
i=A.ac(a1)
d=J.m(i)
l=B.a.q(d,"Could not find the table 'public.family_trees'")||B.a.q(d,'relation "public.family_trees" does not exist')
h=$.am
if(l)h.$1("[family_trees] table missing \u2014 run supabase/family_trees_table.sql")
else h.$1("[family_trees] fetch error: "+A.v(i))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$fsb,v)},
ig3(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.a2(e)
if(j.gar(e))return d
w=B.a.i(f.toLowerCase())
v=x.N
u=j.dW(e,new C.fwH(),v).c_(0,new C.fwI())
t=A.d6(u,u.$ti.k("L.E"))
s=A.S(v,x.k)
for(v=d.length,u=w.length!==0,r=0;r<d.length;d.length===v||(0,A.H)(d),++r){q=d[r]
p=q.a
if(p.length===0)continue
o=C.HE(q,w)
n=!1
if(u)if(o!==w){if(q.y===D.kV){m=q.e
m=!new A.O(m,A.hlB(),A.U(m).k("O<1,n>")).q(0,w)}else m=n
n=m}if(n&&!t.q(0,p))continue
s.n(0,p,q)}for(j=j.gad(e);j.A();){v=j.gN(j)
u=v.a
if(u.length===0)continue
l=s.h(0,u)
if(l==null){s.n(0,u,v)
continue}k=C.iph(l,v)
o=C.HE(k,w)
p=v.d
s.n(0,u,o===w?k.bfY(p,D.uZ):k.bfY(p,v.y))}j=s.$ti.k("ba<2>")
j=A.A(new A.ba(s,j),j.k("L.E"))
B.d.b_(j,new C.fwJ())
return j},
Si(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$Si=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.aB(),$async$Si)
case 2:u=g
t=B.a.gY(B.a.i(d.toLowerCase()))
s=J.b9(e,new C.fzG(),x.a)
s=A.A(s,s.$ti.k("ak.E"))
w=3
return A.b(u.aF("String","ngmy_worksheets_family_trees_v1_"+Math.abs(t),B.R.au(s,null)),$async$Si)
case 3:return A.h(null,v)}})
return A.i($async$Si,v)},
aRD(d,e){return C.ilo(d,e)},
ilo(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n
var $async$aRD=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=x.Y
w=7
return A.b(A.mx("family_trees",A.a([C.hBI(e,d)],p),null,B.d4),$async$aRD)
case 7:r=g
if(r){u=!0
w=1
break}w=8
return A.b(A.mx("family_trees",A.a([C.hBJ(e,d)],p),null,B.d4),$async$aRD)
case 8:p=g
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
q=A.ac(n)
$.am.$1("[family_trees] upsert error: "+A.v(q))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aRD,v)},
aRE(d,e){return C.ilp(d,e)},
ilp(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aRE=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(e.length===0){u=!1
w=1
break}t=4
n=A.U(e).k("O<1,a7<n,@>>")
m=n.k("ak.E")
l=A.A(new A.O(e,new C.fF6(d),n),m)
r=l
w=7
return A.b(A.mx("family_trees",r,null,B.d4),$async$aRE)
case 7:q=g
if(q){u=!0
w=1
break}k=A.A(new A.O(e,new C.fF7(d),n),m)
p=k
w=8
return A.b(A.mx("family_trees",p,null,B.d4),$async$aRE)
case 8:n=g
u=n
w=1
break
t=2
w=6
break
case 4:t=3
i=s.pop()
o=A.ac(i)
$.am.$1("[family_trees] bulk upsert error: "+A.v(o))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aRE,v)},
frj(d){return C.icu(d)},
icu(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$frj=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){w=1
break}t=4
w=7
return A.b(A.SH("family_trees",A.J(["id",d],x.N,x.z),null,B.d4),$async$frj)
case 7:t=2
w=6
break
case 4:t=3
p=s.pop()
r=A.ac(p)
$.am.$1("[family_trees] delete error: "+A.v(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$frj,v)},
rI:function rI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
lX:function lX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cI8:function cI8(){},
cI7:function cI7(){},
cI5:function cI5(){},
cI6:function cI6(){},
IO:function IO(d,e){this.a=d
this.b=e},
ic:function ic(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q},
ana:function ana(d,e){this.a=d
this.b=e},
fIE:function fIE(){},
h8F:function h8F(d){this.a=d},
fFU:function fFU(d){this.a=d},
le:function le(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
bU2:function bU2(){},
bU1:function bU1(){},
bTZ:function bTZ(){},
bU_:function bU_(){},
bU0:function bU0(){},
fvW:function fvW(){},
frf:function frf(){},
frg:function frg(){},
frh:function frh(){},
h0p:function h0p(){},
h0q:function h0q(){},
h0r:function h0r(){},
h0s:function h0s(d){this.a=d},
h0t:function h0t(){},
h8D:function h8D(d){this.a=d},
fJ7:function fJ7(d){this.a=d},
fMH:function fMH(){},
fMI:function fMI(){},
fMJ:function fMJ(){},
fMK:function fMK(){},
fML:function fML(d){this.a=d},
h0b:function h0b(d){this.a=d},
h8y:function h8y(){},
h8z:function h8z(){},
h8A:function h8A(d){this.a=d},
fIP:function fIP(d){this.a=d},
fIQ:function fIQ(d){this.a=d},
h8J:function h8J(){},
fIj:function fIj(d){this.a=d},
fIk:function fIk(d,e){this.a=d
this.b=e},
fIl:function fIl(){},
h85:function h85(d){this.a=d},
fNy:function fNy(){},
h04:function h04(){},
fME:function fME(){},
fMF:function fMF(){},
fMG:function fMG(){},
h0_:function h0_(d){this.a=d},
frY:function frY(){},
frZ:function frZ(){},
fs_:function fs_(){},
fs0:function fs0(){},
fs1:function fs1(){},
fsf:function fsf(){},
fsg:function fsg(d){this.a=d},
fsc:function fsc(d){this.a=d},
fsd:function fsd(){},
fse:function fse(){},
fwH:function fwH(){},
fwI:function fwI(){},
fwJ:function fwJ(){},
fzG:function fzG(){},
fF6:function fF6(d){this.a=d},
fF7:function fF7(d){this.a=d},
cI9:function cI9(d,e){this.a=d
this.b=e},
cIa:function cIa(d,e){this.a=d
this.b=e},
aJC:function aJC(d,e,f){this.a=d
this.b=e
this.c=f},
bbH:function bbH(){this.b=this.a=0},
bbG:function bbG(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
bzo:function bzo(){},
xv(d,e){var w,v
if(d==null)return""
w=d.c7()
v=""+w.gct()+"/"+w.gcN()+"/"+w.gcv()
if(!e)return v
return v+" "+B.a.b3(B.n.v(w.gnK()),2,"0")+":"+B.a.b3(B.n.v(w.gHs()),2,"0")},
imE(a5,a6,a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a5.c
J.bq(a4.save())
a4.translate(a6.a,a6.b-b0)
w=A.bX(new A.k(0,b0+a7*0.005),a7*0.06,a7*0.45)
v=B.w.j(0.22)
$.T()
u=A.K()
u.r=v.gp(0)
a5.c3(w,u)
for(w=a7*0.05,v=-a7,u=v*0.24,t=a7*0.1,s=u+a7*0.2,r=a7*0.04,q=a7*0.065,p=v*0.05,o=a7*0.14,n=p+w,m=a7*0.025,l=0;l<2;++l){k=F.fx[l]*a7*0.075
j=k-w
j=A.bv(new A.a0(j,u,j+t,s),new A.aL(r,r))
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.r=B.dc.gp(0)
a5.ap(j,i)
k-=q
k=A.bv(new A.a0(k,p,k+o,n),new A.aL(m,m))
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.r=B.c.gp(0)
a5.ap(k,i)}w=v*0.16
u=v*0.52
t=a7*0.32
s=w+t
q=a7*0.09
h=A.bv(new A.a0(w,u,s,u+t),new A.aL(q,q))
q=A.K()
q.r=b2.gp(0)
a5.ap(h,q)
q=v*0.27
t=a7*0.02
t=A.bv(new A.a0(w,q,s,q+a7*0.045),new A.aL(t,t))
q=B.c.j(0.35)
s=A.K()
s.r=q.gp(0)
a5.ap(t,s)
s=v*0.47
g=new A.k(v*0.15,s)
f=new A.k(a7*0.15,s)
s=v*0.06
t=a7*0.07
a5.ah(g,g.X(0,new A.k(s,a7*0.17)),P.ai3(F.t6,t))
s=g.X(0,new A.k(s,a7*0.18))
q=A.K()
q.r=F.t6.gp(0)
a5.O(s,r,q)
e=-2.5+b3*0.5
d=f.X(0,new A.k(Math.sin(e)*a7*0.2,Math.cos(e)*a7*0.2))
a5.ah(f,d,P.ai3(F.t6,t))
w=A.K()
w.r=F.t6.gp(0)
a5.O(d,r,w)
v*=0.7
a0=new A.k(0,v)
a1=a7*0.22
if(b1===1){w=a0.X(0,new A.k(0,-a1*0.12))
u=A.K()
u.r=F.m2.gp(0)
a5.O(w,a1*1.18,u)}w=A.K()
w.r=F.t6.gp(0)
a5.O(a0,a1,w)
if(b1===0){w=A.c0(a0,a1)
u=A.K()
u.r=F.m2.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)}else if(b1===2){w=A.c0(a0,a1)
u=A.K()
u.r=F.m2.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)
for(w=v+a1*0.3,u=a1*0.2,l=0;l<2;++l){a2=F.fx[l]
t=new A.as(B.U,B.T,B.W,B.X,B.V)
t.r=F.m2.gp(0)
a5.O(new A.k(0+a2*a1*1.05,w),u,t)}}a3=B.h.F(a8*0.8,3)>2.85
for(w=v+a1*0.42,u=a1*0.12,t=a1*0.25,s=a8*0.7,r=a1*0.13,v+=a1*0.05,q=-a1*0.15,p=v+0,o=a1*0.15,l=0;l<2;++l){n=F.fx[l]*a1
m=0+n*0.4
if(a3){k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.b=B.ab
k.c=1.6
k.r=B.br.gp(0)
k.d=B.bF
a5.ah(new A.k(m+q,p),new A.k(m+o,p),k)}else{k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.r=B.c.gp(0)
a5.O(new A.k(m,v),t,k)
k=Math.sin(s)
j=new A.as(B.U,B.T,B.W,B.X,B.V)
j.r=B.w.gp(0)
a5.O(new A.k(m+k*a1*0.06,p),r,j)}m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=B.i0.j(0.5).gp(0)
a5.O(new A.k(0+n*0.62,w),u,m)}a5.cT(A.bX(a0.X(0,new A.k(0,a1*0.5)).aw(0,new A.k(0,a1*0.1)),a1*0.4,a1*0.65),0.2,2.741592653589793,!1,P.ai3(B.br,1.8))
a4.restore()},
i2X(){var w,v=$.ob(),u=J.eF(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"WS"+B.d.i5(u)},
auQ(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$auQ=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auQ)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_worksheet_project_qr_stashes_v1",null,!1,B.bP),$async$auQ)
case 8:r=e
if(r==null){u=A.S(x.N,x.z)
w=1
break}q=J.t(r,"stashes")
if(x.f.b(q)){o=A.a4(q,x.N,x.z)
u=o
w=1
break}t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.ac(m)
$.am.$1("[worksheet qr stash] load: "+A.v(p))
w=7
break
case 4:w=2
break
case 7:u=A.S(x.N,x.z)
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$auQ,v)},
auR(d){return C.i2Y(d)},
i2Y(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$auR=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auR)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iR("ngmy_worksheet_project_qr_stashes_v1",A.J(["stashes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d4,null),$async$auR)
case 8:t=2
w=7
break
case 5:t=4
p=s.pop()
r=A.ac(p)
$.am.$1("[worksheet qr stash] save: "+A.v(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$auR,v)},
auT(d,e,f){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$auT=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auT)
case 3:if(!h){u=null
w=1
break}t=B.a.i(d)
if(t.length===0){u=null
w=1
break}s=C.i2X()
w=4
return A.b(C.auQ(),$async$auT)
case 4:r=h
q=B.a.i(e)
p=B.dY.aN(t)
J.aN(r,s,A.J(["ownerEmail",q,"projectId",f,"payload",B.cP.gcm().aN(p),"usesRemaining",25,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(C.auR(r),$async$auT)
case 5:u=new A.a2b("NGMYWSSYNC2|"+s,s,25)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auT,v)},
auS(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$auS=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:i=B.a.i(d)
if(i.length===0){u=null
w=1
break}w=3
return A.b(A.cg(),$async$auS)
case 3:if(!f){u=null
w=1
break}w=4
return A.b(C.auQ(),$async$auS)
case 4:q=f
p=J.a2(q)
o=p.h(q,i)
if(!x.f.b(o)){u=null
w=1
break}n=J.a2(o)
m=A.aU(n.h(o,"usesRemaining"))
l=m==null?null:B.h.M(m)
if(l==null)l=0
if(l<=0){u=null
w=1
break}n=n.h(o,"payload")
t=J.m(n==null?"":n)
if(J.aa(t)===0){u=null
w=1
break}s=null
try{s=B.cg.cF(0,B.cN.aN(t))}catch(h){r=A.ac(h)
$.am.$1("[worksheet qr stash] decode: "+A.v(r))
u=null
w=1
break}if(B.a.i(s).length===0){u=null
w=1
break}j=l-1
if(j<=0)p.U(q,i)
else{n=x.N
m=x.z
m=A.dC(A.a4(o,n,m),n,m)
m.n(0,"usesRemaining",j)
m.n(0,"lastUsedAt",new A.Y(Date.now(),0,!1).ac().al())
p.n(q,i,m)}w=5
return A.b(C.auR(q),$async$auS)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auS,v)},
hvT(){var w=new A.Y(Date.now(),0,!1).ac()
return"wst_"+(1000*w.a+w.b)+"_"+B.d6.aL(999999)},
i2Z(d){var w,v,u,t,s,r,q
try{w=A.zk(d)
if(w==null)return d
v=w
if(J.MH(v)>960||J.MG(v)>960){s=v
r=J.MH(v)>=J.MG(v)?960:null
v=A.M4(s,J.MG(v)>J.MH(v)?960:null,B.IS,r)}s=v
u=A.J8(82).A7(s,B.rf)
if(J.aa(u)===0)return d
s=new Uint8Array(A.c6(u))
return s}catch(q){t=A.ac(q)
$.am.$1("[worksheet-thumb] compress failed: "+A.v(t))
return d}},
cqs(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$cqs=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0||e.length===0){u=!1
w=1
break}t=C.i2Z(e)
$.cqo.n(0,s,t)
u=C.bH7(s,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cqs,v)},
b5m(d){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b5m=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(!J.dx(l,"data:image")){u=null
w=1
break}t=4
r=J.er(l,",")?B.d.gak(J.mT(l,",")):l
q=B.cN.aN(r)
if(J.aa(q)===0){u=null
w=1
break}p=C.hvT()
w=7
return A.b(C.cqs(p,q),$async$b5m)
case 7:o=f
if(!o){u=null
w=1
break}u="ngmy:ws-thumb:"+p
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
n=A.ac(k)
$.am.$1("[worksheet-thumb] persistDataUrl failed: "+A.v(n))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$b5m,v)},
cqp(d){var w=0,v=A.j(x.T),u,t,s
var $async$cqp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0){u=null
w=1
break}if(B.a.Z(s,"data:image")){u=s
w=1
break}w=3
return A.b(A.cqr(s),$async$cqp)
case 3:t=f
if(t==null||t.length===0){u=null
w=1
break}u="data:image/jpeg;base64,"+B.cP.gcm().aN(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cqp,v)},
aap(d){var w=0,v=A.j(x.H),u,t
var $async$aap=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=A.hK5(d)
if(t==null){w=1
break}$.cqo.U(0,t)
w=3
return A.b(C.bH6(t),$async$aap)
case 3:case 1:return A.h(u,v)}})
return A.i($async$aap,v)},
bH7(d,e){return C.iw2(d,e)},
iw2(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$bH7=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(l.length===0||e.length===0){u=!1
w=1
break}t=4
n=$.aQm
w=7
return A.b(n==null?$.aQm=A.hhJ():n,$async$bH7)
case 7:r=g
q=new Uint8Array(A.c6(e))
p=J.mA(r,"thumbs","readwrite")
B.iF.ms(J.mz(p,"thumbs"),q,l)
w=8
return A.b(J.oP(p),$async$bH7)
case 8:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.ac(k)
$.am.$1("[worksheet-thumb idb put] "+A.v(o))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bH7,v)},
bH6(d){return C.iw0(d)},
iw0(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bH6=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=B.a.i(d)
if(m.length===0){w=1
break}t=4
o=$.aQm
w=7
return A.b(o==null?$.aQm=A.hhJ():o,$async$bH6)
case 7:r=f
q=J.mA(r,"thumbs","readwrite")
B.iF.H1(J.mz(q,"thumbs"),m)
w=8
return A.b(J.oP(q),$async$bH6)
case 8:t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.ac(l)
$.am.$1("[worksheet-thumb idb delete] "+A.v(p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bH6,v)}},D
J=c[1]
A=c[0]
B=c[2]
Ag=c[88]
Q=c[302]
A1=c[121]
Ah=c[301]
R=c[305]
A2=c[217]
U=c[67]
Ai=c[193]
Aj=c[189]
Ak=c[124]
Al=c[272]
Am=c[56]
V=c[65]
An=c[130]
M=c[70]
Ao=c[275]
L=c[245]
A3=c[127]
W=c[170]
H=c[40]
E=c[262]
A4=c[168]
Ap=c[278]
X=c[149]
Aq=c[182]
Y=c[113]
Ar=c[115]
As=c[73]
At=c[274]
Au=c[50]
S=c[273]
A5=c[299]
Av=c[306]
N=c[103]
A6=c[98]
A7=c[214]
A8=c[179]
Z=c[86]
A9=c[228]
A_=c[257]
Aw=c[116]
Ax=c[303]
Aa=c[292]
Ab=c[300]
Ay=c[89]
G=c[304]
Ac=c[169]
Ad=c[249]
Az=c[307]
AA=c[39]
AB=c[210]
O=c[285]
AC=c[203]
AD=c[175]
P=c[49]
F=c[142]
AE=c[38]
I=c[148]
Ae=c[126]
K=c[187]
AF=c[128]
A0=c[84]
Af=c[209]
T=c[37]
AG=c[123]
C=a.updateHolder(c[6],C)
D=c[298]
C.aqD.prototype={}
C.b0N.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c,g=h.bki(),f=h.x!=null&&h.As(i).length===0
if(h.x!=null)w=f?B.b5:B.bA
else w=h.gVb()?B.bA:B.ec
v=B.a.i(h.b)
if(v.length===0)v="\u2014"
u=A.p(22)
t=A.M(D.bte,B.r,1)
s=x.p
r=A.r(i,A.x(A.a([A.r(i,D.fun,B.f,i,i,new A.q(B.b5.j(0.12),i,i,A.p(999),i,i,B.o),i,i,i,i,B.hw,i,i,i),B.Y,D.fZP,B.at,A.c(C.xv(new A.Y(Date.now(),0,!1),!0),i,i,i,i,i,i,D.fVE,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,D.baR,i,i,i,i,B.Pz,i,i,i)
q=A.p(16)
p=A.M(B.bo,B.r,1)
o=A.M(B.b5.j(0.28),B.r,1)
n=A.hjZ(h.d)
o=A.r(B.A,C.b0M(A.fQ1(h.e,n),30),B.f,i,i,new A.q(B.ny,i,o,i,i,i,B.a6),i,56,i,i,i,i,i,56)
n=A.c(v,i,i,i,i,i,i,D.fQL,B.K,i,i)
m=A.p(14)
l=A.M(B.bo,B.r,1)
q=A.r(i,A.x(A.a([o,B.P,n,B.bD,D.h_7,B.ad,A.r(i,A.x(A.a([D.heQ,B.bD,A.c(A.BF(h.c),i,i,i,i,i,i,D.fLp,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,l,m,i,i,B.o),i,i,i,i,B.fo,i,i,1/0)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,p,q,i,i,B.o),i,i,i,i,B.a1T,i,i,i)
p=A.p(16)
m=A.M(B.bo,B.r,1)
l=j.aU3("Original due",C.xv(h.r,!1))
n=j.aU3("Current due",C.xv(h.f,!1))
o=w.j(0.1)
k=A.p(12)
p=A.a([q,B.Y,A.r(i,A.x(A.a([l,B.P,n,B.Y,A.r(i,A.c(h.gaO6(),i,i,i,i,i,i,A.o(i,i,w,i,i,i,i,i,i,i,i,12.5,i,i,B.u,i,i,!0,i,0.4,i,i,i,i,i,i),B.K,i,i),B.f,i,i,new A.q(o,i,i,k,i,i,B.o),i,i,i,i,B.wU,i,i,1/0),B.Y,j.clj(),B.P,j.c7U(g,f)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,m,p,i,i,B.o),i,i,i,i,B.bg,i,i,i)],s)
q=B.a.i(h.y)
if(q.length!==0){o=A.p(14)
n=A.M(B.bo,B.r,1)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.h05,B.at,A.c(q,i,i,i,i,i,i,D.fPX,i,i,i)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,n,o,i,i,B.o),i,i,i,i,B.bg,i,i,1/0)],s))}if(h.gaIA()){q=A.p(14)
o=A.M(B.cI,B.r,1.6)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.hg5,B.P,A.bB(A.p(12),A.ey(new A.a6(1/0,88,A.b4(i,i,i,new A.XQ(h.ax,B.a_,D.fz9,!0,3.5,i),B.aw),i),B.c,!0),B.ap)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,o,q,i,i,B.o),i,i,i,i,B.CP,i,i,i)],s))}p.push(B.ay)
p.push(D.h8k)
return A.r(i,A.x(A.a([r,new A.C(D.ao0,A.x(p,B.al,i,B.e,B.j,0,B.p),i)],s),B.al,i,B.e,B.O,0,B.p),B.ap,i,i,new A.q(B.c,i,t,u,i,i,B.o),i,i,i,i,i,i,i,1/0)},
aU3(d,e){var w=null
return A.B(A.a([A.E(A.c(d,w,w,w,w,w,w,D.ad3,w,w,w),1),A.c(e,w,w,w,w,w,w,D.fMs,w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
clj(){var w,v,u="Date paid",t=this.c
if(t.x==null)return this.abf(B.ec,u,"Not paid yet")
w=t.As(null).length
v=w===0?B.b5:B.bA
return this.abf(v,u,C.xv(t.x,!0))},
c7U(d,e){var w,v,u=null,t="Missed days"
if(this.c.x!=null&&e)return this.abf(B.b5,t,"None \u2014 paid on time")
w=d.length
if(w===0)return this.abf(B.b5,t,"None yet")
w=A.c("Missed days ("+w+")",u,u,u,u,u,u,D.ad3,u,u,u)
v=A.U(d).k("O<1,hr>")
v=A.A(new A.O(d,new C.ca1(),v),v.k("ak.E"))
return A.x(A.a([w,B.ak,A.bY(B.bE,v,B.bp,u,6,6)],x.p),B.B,u,B.e,B.j,0,B.p)},
abf(d,e,f){var w=null
return A.B(A.a([A.E(A.c(e,w,w,w,w,w,w,D.ad3,w,w,w),1),new A.cZ(1,B.c8,A.c(f,w,w,w,w,w,w,A.o(w,w,d,w,w,w,w,w,w,w,w,12.5,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.dJ,w,w),w)],x.p),B.B,w,B.e,B.j,0,w,w)}}
C.bdY.prototype={
a2(d,e){new A.XQ(this.b,B.a_,e,!0,3.5,null).a2(d,e)},
aH(d){return d.b!==this.b}}
C.aqQ.prototype={
S(){return new C.aFs(A.a([],x.bp))},
ge5(){return this.c}}
C.aFs.prototype={
a1(){this.a3()
this.K_()},
K_(){var w=0,v=A.j(x.H),u,t=this,s
var $async$K_=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a45(t.a.c),$async$K_)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dQC(t,s))
case 1:return A.h(u,v)}})
return A.i($async$K_,v)},
aW2(d,e){var w,v=null,u=this.a.d.a,t=u?B.a_:B.aQ,s=A.o(v,v,u?B.bt:B.bq,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),r=A.p(10)
u=(this.a.d.a?B.bt:B.bq).j(0.22)
w=A.p(10)
return A.bC(v,new A.b8(4,r,new A.az(u,1,B.r,-1)),v,B.bg,v,v,v,v,!0,new A.b8(4,w,new A.az((this.a.d.a?B.bt:B.bq).j(0.22),1,B.r,-1)),v,v,v,v,v,t,!0,v,v,v,v,new A.b8(4,A.p(10),D.b8K),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,s,d,!0,!0,!1,v,v,v,v,v,e,v,v,v,v,v,v,v,v)},
aW1(d){return this.aW2(d,null)},
QR(d){return this.cp1(d)},
cp1(d){var w=0,v=A.j(x.T),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$QR=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=d?B.Rs:B.f4
w=7
return A.b(new A.iw().DA(72,900,900,n),$async$QR)
case 7:q=f
if(q==null){u=null
w=1
break}w=8
return A.b(q.fO(),$async$QR)
case 8:p=f
n=B.cP.gcm().aN(p)
u="data:image/jpeg;base64,"+n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.ac(l)
n=r.c
if(n!=null)n.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("Could not pick photo: "+A.v(o),null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$QR,v)},
b4c(d,e,f,g,h,i){var w,v,u,t,s=this,r=null,q=s.a.d.a,p=q?B.a_:B.aQ,o=A.p(10),n=A.M((q?B.bt:B.bq).j(0.18),B.r,1)
if(d)q=B.cW
else q=s.a.d.a?B.bt:B.bq
q=A.W(e,q,r,r,r,18)
w=A.c(i,r,r,r,r,r,r,A.o(r,r,s.a.d.a?B.aQ:B.aD,r,r,r,r,r,r,r,r,12.5,r,r,B.Q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
v=d?"Added \xb7 optional":h
if(d)u=B.cW
else u=s.a.d.a?B.bt:B.bq
t=x.p
u=A.E(A.x(A.a([w,A.c(v,r,r,r,r,r,r,A.o(r,r,u,r,r,r,r,r,r,r,r,10.5,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t),B.B,r,B.e,B.j,0,B.p),1)
v=A.fP(r,r,r,r,r,r,r,r,r,r,r,B.cW,r,r,r,r,r,r,r,r,r,r,r,r,r,B.cy)
q=A.a([q,B.aa,u,A.bM(!1,A.c(d?"Change":"Add",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,f,r,v)],t)
if(d)q.push(A.aK(r,r,r,r,A.W(B.cF,s.a.d.a?B.bt:B.bq,r,r,r,18),r,r,r,g,r,r,r,r,r,B.cy))
return A.r(r,A.B(q,B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(p,r,n,o,r,r,B.o),r,r,r,B.k_,D.bGm,r,r,r)},
Eu(d){return this.bEo(d)},
bEn(){return this.Eu(null)},
bEo(a5){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Eu=A.e(function(a6,a7){if(a6===1)return A.f(a7,v)
for(;;)switch(w){case 0:a2={}
a3=a5==null
a4=a3?null:a5.b
if(a4==null)a4=""
s=$.aA()
r=new A.aw(new A.bi(a4,B.b8,B.aN),s)
if(a3)a4=""
else{a4=a5.c
q=B.h.b8(a4)
p=a5.c
a4=a4===q?B.n.v(B.h.M(p)):B.h.a7(p,2)}o=new A.aw(new A.bi(a4,B.b8,B.aN),s)
a4=a3?null:a5.y
if(a4==null)a4=""
n=new A.aw(new A.bi(a4,B.b8,B.aN),s)
if(a3){a4=new A.Y(Date.now(),0,!1).bO(6048e8)
m=A.cb(a4.gcv(),a4.gct(),a4.gcN(),0,0,0,0,0)}else{a4=a5.f
m=A.cb(a4.gcv(),a4.gct(),a4.gcN(),0,0,0,0,0)}a2.a=m
l=a3?null:a5.as
a2.b=l==null?"":l
k=a3?null:a5.at
a2.c=k==null?"":k
a4=a3?null:a5.ax
if(a4==null)a4=[]
j=A.bA(a4,!0,x.cT)
i=a3?null:A.hjZ(a5.d)
a2.d=i
h=a3?null:B.a.i(a5.e)
if(h==null)h=""
a2.e=h
if(h.length===0&&i!=null)a2.e=i===B.xG?"\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1":"\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"
a4=t.c
a4.toString
w=3
return A.b(A.i0(B.w.j(0.55),!0,"Dismiss",a4,new C.dQl(),new C.dQm(a2,t,a5,r,new C.dQn(a2,t),o,n,j),B.eR,!0,x.y),$async$Eu)
case 3:g=a7
f=B.a.i(r.a.a)
e=A.cK(B.a.i(o.a.a))
if(e==null)e=0
d=B.a.i(n.a.a)
r.W$=s
r.V$=0
o.W$=s
o.V$=0
n.W$=s
n.V$=0
if(g!==!0||t.c==null){w=1
break}if(f.length===0||e<=0){t.c.L(x.q).f.T(D.fFE)
w=1
break}a0=a2.d
if(a0==null){t.c.L(x.q).f.T(D.fEk)
w=1
break}a1=A.fQ1(a2.e,a0)
w=a3?4:6
break
case 4:a3=t.a.c
a4=Date.now()
s=a2.a
q=a2.b
a2=a2.c
p=a0===B.xG?"male":"female"
w=7
return A.b(A.ajR(a3,A.hsB(0,e,a1,null,"",s,p,"iou_"+1000*a4,q,d,null,null,f,a2,j)),$async$Eu)
case 7:w=5
break
case 6:a5.b=f
a5.c=e
a5.y=d
a5.as=a2.b
a5.at=a2.c
a5.d=a0===B.xG?"male":"female"
a5.e=a1
a3=a5.ax
B.d.a6(a3)
B.d.u(a3,j)
a3=a2.a
a3=A.cb(a3.gcv(),a3.gct(),a3.gcN(),0,0,0,0,0)
a4=a5.f
if(!a3.B(0,A.cb(a4.gcv(),a4.gct(),a4.gcN(),0,0,0,0,0)))a5.cT4(a2.a)
w=8
return A.b(A.ajR(t.a.c,a5),$async$Eu)
case 8:case 5:w=9
return A.b(t.K_(),$async$Eu)
case 9:case 1:return A.h(u,v)}})
return A.i($async$Eu,v)},
aWE(d,e,f,g){var w,v,u,t,s,r,q,p=null
if(g)w=B.cW.j(0.14)
else w=this.a.d.a?B.a_:B.aQ
v=A.p(12)
u=A.p(12)
t=A.p(12)
if(g)s=B.cW
else s=(this.a.d.a?B.bt:B.bq).j(0.2)
s=A.M(s,B.r,g?1.5:1)
r=C.b0M(d,18)
if(g)q=B.cW
else q=this.a.d.a?B.aQ:B.aD
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.r(p,A.B(A.a([r,B.b9,A.c(e,p,p,p,p,p,p,A.o(p,p,q,p,p,p,p,p,p,p,p,13,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.m,p,B.bb,B.j,0,p,p),B.f,p,p,new A.q(p,p,s,t,p,p,B.o),p,p,p,p,B.bX,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,f,p,p,p,p,p,p,p),B.f,w,0,p,p,p,p,p,B.aj)},
Ts(d){return this.cGY(d)},
cGY(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Ts=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d.x!=null?3:5
break
case 3:d.x=null
w=4
break
case 5:s=t.c
s.toString
w=6
return A.b(A.i0(B.w.j(0.55),!0,"Dismiss",s,new C.dQF(),new C.dQG(t,d),B.h2,!0,x.y),$async$Ts)
case 6:if(f!==!0){w=1
break}s=Date.now()
d.x=new A.Y(s,0,!1)
case 4:w=7
return A.b(A.ajR(t.a.c,d),$async$Ts)
case 7:w=8
return A.b(t.K_(),$async$Ts)
case 8:case 1:return A.h(u,v)}})
return A.i($async$Ts,v)},
QQ(d,e){return this.bPg(0,e)},
bPg(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$QQ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.m4(s,"Cancel","Delete",e.b+" \xb7 "+A.BF(e.c)+" will be removed from this device.","Delete this debt?"),$async$QQ)
case 3:if(!g){w=1
break}w=4
return A.b(C.fIW(t.a.c,e.a),$async$QQ)
case 4:w=5
return A.b(t.K_(),$async$QQ)
case 5:case 1:return A.h(u,v)}})
return A.i($async$QQ,v)},
ah4(d){return this.ciL(d)},
ciL(d){var w=0,v=A.j(x.H),u=this,t
var $async$ah4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.bW(B.L,null,new C.dQz(u,d),t,!0,!0,!1,null,!1,!1,x.H),$async$ah4)
case 2:return A.h(null,v)}})
return A.i($async$ah4,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.eI0
w=J.dM(m.d,new C.dQH())
v=A.A(w,w.$ti.k("L.E"))
w=J.dM(m.d,new C.dQI())
u=A.A(w,w.$ti.k("L.E"))
t=B.d.cL(v,0,new C.dQJ())
w=A.p(18)
s=m.a.d.a
r=s?D.cG8:D.aFj
q=A.M(s?B.cW.j(0.35):B.cW.j(0.18),B.r,1)
s=A.r(l,D.c74,B.f,l,l,new A.q(B.cW.j(m.a.d.a?0.28:0.14),l,l,A.p(12),l,l,B.o),l,38,l,l,l,l,l,38)
p=x.p
s=A.B(A.a([s,B.ar,A.E(A.c("Cashier",l,l,l,l,l,l,A.o(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,18,l,l,B.u,l,l,!0,l,-0.2,l,l,l,l,l,l),l,l,l),1),A.aI(!1,B.a4,!0,A.p(12),A.aM(!1,A.p(12),!0,D.eHi,l,!0,l,l,l,l,l,l,l,l,l,l,l,new C.dQK(m),l,l,l,l,l,l,l),B.f,B.cW,0,l,l,l,l,l,B.aj)],p),B.m,l,B.e,B.j,0,l,l)
o=A.E(m.cD0("Open",""+v.length),1)
n=v.length===0?"$0.00":A.BF(t)
r=A.a([A.r(l,A.x(A.a([s,B.ad,A.B(A.a([o,B.aa,A.E(m.ba9(v.length!==0,"Owed",n),1)],p),B.m,l,B.e,B.j,0,l,l)],p),B.B,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(l,l,q,w,l,new A.ab(B.aC,B.aH,B.x,r,l,l),B.o),l,l,l,l,B.anW,l,l,l),B.ay],p)
if(J.ca(m.d)){w=m.a.d.a
s=w?B.ei:B.c
q=A.p(18)
o=A.M((w?B.bt:B.bq).j(0.12),B.r,1)
n=A.r(l,D.c1V,B.f,l,l,new A.q(B.cW.j(0.12),l,l,A.p(16),l,l,B.o),l,52,l,l,l,l,l,52)
w=A.c("Nobody owes you yet",l,l,l,l,l,l,A.o(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,15,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)
r.push(A.r(l,A.x(A.a([n,B.ad,w,B.at,A.c("Add a name, amount, and pay-by date.",l,l,l,l,l,l,A.o(l,l,m.a.d.a?B.bt:B.bq,l,l,l,l,l,l,l,l,12.5,l,l,l,l,1.35,!0,l,l,l,l,l,l,l,l),B.K,l,l)],p),B.m,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(s,l,o,q,l,l,B.o),l,l,l,l,D.bJ4,l,l,1/0))}else{w=m.gcoh()
s=A.A(new A.O(v,w,A.U(v).k("O<1,w>")),x.l)
if(u.length!==0){q=A.a([B.ak,new A.C(D.bKH,A.c("Paid",l,l,l,l,l,l,A.o(l,l,m.a.d.a?B.bt:B.bq,l,l,l,l,l,l,l,l,12,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l)],p)
B.d.u(q,new A.O(u,w,A.U(u).k("O<1,w>")))
B.d.u(s,q)}B.d.u(r,s)}return A.x(r,B.al,l,B.e,B.j,0,B.p)},
ba9(d,e,f){var w,v=this,u=null,t=v.a.d.a?B.w.j(0.22):B.c.j(0.85),s=A.p(14),r=A.M((v.a.d.a?B.bt:B.bq).j(0.12),B.r,1),q=A.c(e,u,u,u,u,u,u,A.o(u,u,v.a.d.a?B.bt:B.bq,u,u,u,u,u,u,u,u,11,u,u,B.Q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
if(d)w=B.cW
else w=v.a.d.a?B.aQ:B.aD
return A.r(u,A.x(A.a([q,B.bD,A.c(f,u,1,B.a2,u,u,u,A.o(u,u,w,u,u,u,u,u,u,u,u,16,u,u,B.u,u,u,!0,u,-0.2,u,u,u,u,u,u),u,u,u)],x.p),B.B,u,B.e,B.j,0,B.p),B.f,u,u,new A.q(t,u,r,s,u,u,B.o),u,u,u,u,B.ek,u,u,u)},
cD0(d,e){return this.ba9(!1,d,e)},
coi(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.As(j).length,h=d.bjy()
if(d.x!=null){w=d.As(j).length
v=w===0?B.cW:B.bA}else if(d.gVb())v=B.bA
else{if(h)w=B.cW
else w=k.a.d.a?B.bt:B.bq
v=w}if(d.x!=null){w=d.As(j).length
u=d.x
if(w===0){u.toString
t="Paid on time \xb7 "+C.xv(u,!1)}else{u.toString
t="Paid "+C.xv(u,!1)+" \xb7 "+i+" missed"}}else if(h)t="Pays tomorrow"
else{w=d.f
t=i>0?"Due "+C.xv(w,!1)+" \xb7 "+i+" missed":"Due "+C.xv(w,!1)}w=k.a.d.a?B.ei:B.c
u=A.p(18)
if(d.gVb()&&d.x==null)s=B.bA.j(0.35)
else s=(k.a.d.a?B.bt:B.bq).j(0.12)
s=A.M(s,B.r,1)
r=k.a.d.a?j:A.a([new A.ad(0,B.I,B.w.j(0.04),B.cZ,12)],x.V)
q=A.p(18)
p=k.a.d.a?B.bu:B.ny
o=A.M(d.gVb()&&d.x==null?B.bA.j(0.45):B.cW.j(0.28),B.r,1.4)
n=d.x!=null?0.55:1
m=A.hjZ(d.d)
o=A.r(B.A,A.d1(C.b0M(A.fQ1(d.e,m),24),n),B.f,j,j,new A.q(p,j,o,j,j,j,B.a6),j,46,j,j,j,j,j,46)
p=d.b
n=k.a.d.a?B.aQ:B.aD
m=x.p
n=A.a([new A.cZ(1,B.c8,A.c(p,j,1,B.a2,j,j,j,A.o(j,j,n.j(d.x!=null?0.6:1),j,j,j,j,j,j,j,j,14.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j)],m)
if(B.a.i(d.as).length!==0||B.a.i(d.at).length!==0||d.gaIA())B.d.u(n,A.a([B.eh,A.W(B.a3W,B.cW.j(0.8),j,j,j,14)],m))
p=A.E(A.x(A.a([A.B(n,B.m,j,B.e,B.j,0,j,j),B.cU,A.c(t,j,1,B.a2,j,j,j,A.o(j,j,v,j,j,j,j,j,j,j,j,11.5,j,j,B.Q,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],m),B.B,j,B.e,B.j,0,B.p),1)
n=A.BF(d.c)
l=k.a.d.a?B.aQ:B.aD
n=A.c(n,j,j,j,j,j,j,A.o(j,j,l.j(d.x!=null?0.55:1),j,j,j,j,j,j,j,j,14,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
return A.r(j,A.aI(!1,B.a4,!0,j,A.aM(!1,q,!0,new A.C(A5.anH,A.B(A.a([o,B.bc,p,B.aa,A.x(A.a([n,B.bD,A.W(B.eT,(k.a.d.a?B.bt:B.bq).j(0.5),j,j,j,18)],m),B.dA,j,B.e,B.j,0,B.p)],m),B.m,j,B.e,B.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dQB(k,d),j,j,j,j,j,j,j),B.f,B.L,0,j,j,j,j,j,B.aj),B.f,j,j,new A.q(w,j,s,u,r,j,B.o),j,j,j,B.d7,j,j,j,j)}}
C.v_.prototype={}
C.amZ.prototype={
C(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.c,a2=a1.y,a3=d.d
if(a2)a3=a3.toUpperCase()
w=a1.w
v=w===B.aP
u=v?B.B:B.m
t=a1.as
s=A.p(t?12:22)
r=a1.e
q=r.j(t?0.6:0.85)
q=A.M(q,B.r,t?1.2:1.6)
p=A.a([new A.ad(0,B.I,B.w.j(0.45),B.cH,16)],x.V)
o=x.p
n=A.a([],o)
m=B.w.j(t?0.07:0.3)
l=A.M(r.j(0.6),B.r,1)
n.push(A.ax(a0,A.r(a0,A.W(B.cF,t?a1.f:B.c,a0,a0,a0,17),B.f,a0,a0,new A.q(m,a0,l,a0,a0,a0,B.a6),a0,30,a0,a0,a0,a0,a0,30),B.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,d.f,a0,a0,a0,a0,a0,a0,!1,B.a3))
m=v?B.a5:B.A
l=A.a([],o)
k=a1.r
j=k.length!==0
if(j&&!v)l.push(new A.C(B.iA,A.c(k,a0,a0,a0,a0,a0,a0,A.o(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
i=a1.f
h=a1.x
g=h?"Georgia":a0
f=a2?16:19
a2=a2?2.2:0.5
l.push(A.c(a3,a0,1,a0,a0,!1,a0,A.o(a0,a0,i,a0,a0,a0,a0,a0,g,a0,a0,f,a0,a0,B.u,a0,a0,!0,a0,a2,a0,a0,a0,t?a0:D.aBp,a0,a0),a0,a0,a0))
if(j&&!v)l.push(new A.C(Al.D3,A.c(k,a0,a0,a0,a0,a0,a0,A.o(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
a2=A.a([new A.dy(B.du,m,B.f,A.B(l,B.m,a0,B.e,B.O,0,a0,a0),a0)],o)
v=d.e
m=B.a.i(v)
if(m.length!==0){m=i.j(0.65)
a2.push(new A.C(B.anp,A.c(v,a0,1,B.a2,a0,a0,a0,A.o(a0,a0,m,a0,a0,a0,a0,a0,a0,a0,a0,10,h?B.cJ:B.bi,a0,a0,a0,a0,!0,a0,0.8,a0,a0,a0,a0,a0,a0),w,a0,a0),a0))}n.push(A.E(new A.C(B.fv,A.x(a2,u,a0,B.e,B.O,0,B.p),a0),1))
n.push(D.fzW)
a2=A.a([A.B(n,B.m,a0,B.e,B.j,0,a0,a0)],o)
w=d.r
if(w!=null)B.d.u(a2,A.a([new A.C(B.uP,A.r(a0,a0,B.f,a0,a0,new A.q(a0,a0,a0,a0,a0,new A.ab(B.a5,B.a9,B.x,A.a([B.L,r.j(0.75),B.L],x.O),a0,a0),B.o),a0,1,a0,a0,a0,a0,a0,a0),a0),w],o))
e=new A.C(B.lk,A.x(a2,B.m,a0,B.e,B.O,0,B.p),a0)
if(a1.z){a2=A.p(t?9:19)
e=A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,A.M(r.j(0.45),B.r,1),a2,a0,a0,B.o),a0,a0,a0,B.h4,a0,a0,a0,a0)}return A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,q,s,p,new A.ab(B.aC,B.aH,B.x,a1.d,a0,a0),B.o),a0,a0,a0,D.bGS,a0,a0,a0,a0)}}
C.aXu.prototype={
C(d){var w,v,u,t,s,r,q=null,p=this.c,o=this.e,n=A.r(q,q,B.f,o.j(0.28),q,q,q,1,q,q,q,q,q,q),m=x.p,l=A.a([],m),k=p.r,j=k.length!==0
if(j)l.push(A.c(k,q,q,q,q,q,q,A.o(q,q,o.j(0.55),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
w=p.y
v=this.d
if(w)v=v.toUpperCase()
u=p.w===B.aP?B.aP:B.K
t=o.j(0.6)
s=p.x?"Georgia":q
r=w?1.6:0.6
l.push(A.E(A.c(v,q,1,B.a2,q,q,q,A.o(q,q,t,q,q,q,q,q,s,q,q,10.5,w?B.bi:B.cJ,q,B.Q,q,q,!0,q,r,q,q,q,q,q,q),u,q,q),1))
if(j)l.push(A.c(k,q,q,q,q,q,q,A.o(q,q,o.j(0.55),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
o=A.a([A.B(l,B.m,q,B.e,B.j,0,q,q),B.cU,n],m)
if(p.z)o.push(new A.C(B.pz,n,q))
return new A.C(B.d7,A.x(o,B.m,q,B.e,B.O,0,B.p),q)}}
C.UE.prototype={
S(){return new C.bhB()}}
C.bhB.prototype={
gc2z(){var w=this.d
return w===$?this.d=this.a.c:w},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.aH(d,n,x.w).w,l=x.p,k=A.a([D.eHW,D.eI1],l)
for(w=0;w<8;++w){v=D.a61[w]
u=o.d
if(u===$){u=o.d=o.a.c
t=u}else t=u
s=v.a
r=u===s?B.IF:B.zV
q=t===s
r=A.W(r,q?B.eZ:B.bV,n,n,n,17)
q=q?B.c:B.ae
r=A.a([r,B.b9,A.c(v.b,n,n,n,n,n,n,new A.I(!0,q,n,n,n,n,13.5,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.aa,new A.bz(1,B.b6,A.c(v.c,n,1,B.a2,n,n,n,B.vY,n,n,n),n)],l)
u=o.d
if((u===$?o.d=o.a.c:u)===s){s=new A.aL(24,24)
p=new A.az(B.eZ,2,B.r,-1)
s=new A.q(n,n,new A.bD(p,p,p,p),new A.bb(s,s,s,s),n,n,B.o)}else s=n
q=o.a
k.push(A.ax(n,new A.C(B.fh,A.x(A.a([new A.C(B.mZ,new A.c1(B.aK,B.e,B.j,B.m,n,B.p,n,0,r,n),n),A.r(n,new A.du(!0,new C.amZ(v,q.d,q.e,new C.diZ(),n,n),n),B.f,n,n,s,n,n,n,n,n,n,n,n)],l),B.B,n,B.e,B.j,0,B.p),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dj_(o,v),n,n,n,n,n,n,!1,B.a3))}k.push(new A.C(D.bHe,A.bS(D.hlz,n,new C.dj0(o,d),A.br(B.b2,n,n,n,n,B.p3,n,n,new A.bc(A.p(16),B.a1),n,n,n)),n))
return A.bo(!0,new A.cV(new A.b_(0,1/0,0,m.a.b*0.9),A.cj(k,n,n,D.bLA,n,n,B.ah,!0),n),!0,!1,B.af,!0,!0)}}
C.nK.prototype={
aj(){var w=this
return A.J(["id",w.a,"title",w.b,"body",w.c,"updatedAt",w.d.ac().al()],x.N,x.z)},
bg9(d,e,f){return new C.nK(this.a,e,d,f)}}
C.IN.prototype={
xB(d,e,f,g,h,i,j,k,a0,a1,a2,a3){var w=this,v=k==null?w.a:k,u=a2==null?w.b:a2,t=a0==null?w.c:a0,s=e==null?w.d:e,r=f==null?w.e:f,q=a3==null?w.f:a3,p=i==null?w.r:i,o=g==null?w.w:g,n=a1==null?w.x:a1,m=d==null?w.y:d,l=j==null?w.z:j
return new C.IN(v,u,t,s,r,q,p,o,n,m,l,h==null?w.Q:h)},
aGH(d){var w=null
return this.xB(w,w,w,w,w,d,w,w,w,w,w,w)},
cOF(d){var w=null
return this.xB(w,w,w,w,d,w,w,w,w,w,w,w)},
bg7(d,e,f){var w=null
return this.xB(d,w,w,w,w,w,w,w,e,w,f,w)},
cPj(d){var w=null
return this.xB(w,w,w,w,w,w,d,w,w,w,w,w)},
cPs(d){var w=null
return this.xB(w,w,w,w,w,w,w,w,w,d,w,w)},
cOD(d){var w=null
return this.xB(w,w,w,d,w,w,w,w,w,w,w,w)},
cPu(d){var w=null
return this.xB(w,w,w,w,w,w,w,w,w,w,w,d)},
cOA(d){var w=null
return this.xB(w,w,d,w,w,w,w,w,w,w,w,w)},
cOv(d){var w=null
return this.xB(w,d,w,w,w,w,w,w,w,w,w,w)},
GR(d){var w=null
return this.xB(w,w,w,w,w,w,w,d,w,w,w,w)},
cPD(d,e,f,g,h,i,j,k,l,m,n){return this.xB(d,e,f,g,null,h,i,j,k,l,m,n)},
aj(){var w=this
return A.J(["style",w.a,"title",w.b,"subtitle",w.c,"emblem",w.d,"foil",w.e,"titleSize",w.f,"position",w.r,"frame",w.w,"texture",w.x,"author",w.y,"ribbon",w.z,"header",w.Q],x.N,x.z)},
cMa(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="title",m="subtitle",l=new C.bSK(d),k=A.aU(d.h(0,"emblem")),j=k==null?o:B.h.M(k),i=A.aU(d.h(0,"titleSize"))
if(i==null)i=o
k=l.$2("style",f)
w=typeof d.h(0,n)=="string"&&B.a.i(A.cU(d.h(0,n))).length!==0?B.a.i(A.cU(d.h(0,n))):o
v=typeof d.h(0,m)=="string"?B.a.i(A.cU(d.h(0,m))):o
u=j!=null&&j>=0&&j<e?j:o
t=l.$2("foil",D.El.geE(D.El))
s=i==null?o:B.h.D(i,18,36)
r=l.$2("position",D.a7P)
q=l.$2("frame",D.a76)
l=l.$2("texture",D.a72)
p=typeof d.h(0,"author")=="string"?B.a.i(A.cU(d.h(0,"author"))):o
return this.cPD(p,u,t,q,r,A.qN(d.h(0,"ribbon"))?A.DN(d.h(0,"ribbon")):o,k,v,l,w,s)}}
C.a0l.prototype={
S(){return new C.aCx(A.a([],x.I),D.PT)},
ge5(){return this.c}}
C.aCx.prototype={
a1(){var w,v=this
v.a3()
v.f=A.Av(0,1)
w=$.aA()
v.z=new A.aw(B.az,w)
v.Q=new A.aw(B.az,w)
v.ln()
w=v.a
C.bFu(w.c,w.d).bD(new C.djJ(v),x.fL)},
t(){var w,v,u=this
if($.CG==="family-book")V.vm()
w=u.f
w===$&&A.d()
w.t()
w=u.z
w===$&&A.d()
v=$.aA()
w.W$=v
w.V$=0
w=u.Q
w===$&&A.d()
w.W$=v
w.V$=0
u.a4()},
ln(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ln=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.M9(s.c,s.d),$async$ln)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.djx(t,r))
t.aym()
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
gauW(){var w,v=this
if(!J.ca(v.d)){w=v.r
w=w<0||w>=J.aa(v.d)}else w=!0
return w?null:J.t(v.d,v.r)},
aym(){var w,v,u=this.gauW(),t=this.z
t===$&&A.d()
w=u==null
v=w?null:u.b
t.sb7(0,v==null?"":v)
t=this.Q
t===$&&A.d()
w=w?null:u.c
t.sb7(0,w==null?"":w)},
ch4(d){this.l(new C.dju(this,d))
this.aym()},
OH(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$OH=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=new C.nK(B.n.v(1000*Date.now()),"Untitled page","",new A.Y(Date.now(),0,!1))
r=t.a
w=3
return A.b(C.aTy(r.c,r.d,s),$async$OH)
case 3:w=4
return A.b(t.ln(),$async$OH)
case 4:if(t.c==null||J.ca(t.d)){w=1
break}q=J.nG(t.d,new C.dj1(s))
p=q>=0?q:J.aa(t.d)-1
t.l(new C.dj2(t,p))
t.aym()
r=t.f
r===$&&A.d()
w=r.f.length!==0?5:6
break
case 5:w=7
return A.b(r.Cx(p+1,B.co,B.lg),$async$OH)
case 7:case 6:case 1:return A.h(u,v)}})
return A.i($async$OH,v)},
zx(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$zx=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=t.z
s===$&&A.d()
r=B.a.i(s.a.a)
s=t.Q
s===$&&A.d()
q=B.a.i(s.a.a)
if(r.length===0){w=1
break}s=t.gauW()
s=s==null?null:s.a
if(s==null)s=B.n.v(1000*Date.now())
p=Date.now()
o=t.a
w=3
return A.b(C.aTy(o.c,o.d,new C.nK(s,r,q,new A.Y(p,0,!1))),$async$zx)
case 3:w=4
return A.b(t.ln(),$async$zx)
case 4:if(t.c==null){w=1
break}t.l(new C.djy(t))
case 1:return A.h(u,v)}})
return A.i($async$zx,v)},
Po(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Po=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.gauW()
if(!t.a.f||r==null){w=1
break}s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dja(r),s,null,!0,!0,x.y),$async$Po)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.a
w=4
return A.b(C.bFc(s.c,s.d,r.a),$async$Po)
case 4:t.l(new C.djb(t))
w=5
return A.b(t.ln(),$async$Po)
case 5:if(t.c!=null){s=t.f
s===$&&A.d()
s=s.f.length!==0}else s=!1
if(s){s=t.f
s===$&&A.d()
s.Ve(B.n.D(t.r+1,0,J.aa(t.d)))}case 1:return A.h(u,v)}})
return A.i($async$Po,v)},
zM(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$zM=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zx(),$async$zM)
case 5:case 4:if(t.c==null){w=1
break}w=J.cM(t.d)?6:7
break
case 6:s=t.c
s.toString
r=t.a
q=r.c
p=r.e
o=r.x
w=8
return A.b(C.SA(s,r.r,o,p,q),$async$zM)
case 8:if(e&&t.c!=null){s=t.c
s.toString
A.a8(s,!1).P(!0)}w=1
break
case 7:s=t.c
s.toString
r=t.a
w=9
return A.b(C.hKG(s,r.x,r.r),$async$zM)
case 9:n=e
if(n==null||t.c==null){w=1
break}m=1000*Date.now()
s=t.a
w=10
return A.b(C.M9(s.c,s.d),$async$zM)
case 10:l=e
for(s=n.d,r=J.cL(l),k=0;k<s.length;++k){j=s[k]
q=B.a.i(j.a)
if(q.length===0)q="Page "+(k+1)
r.K(l,new C.nK(""+(m+k),q,B.a.i(j.b),new A.Y(Date.now(),0,!1)))}r=t.a
w=11
return A.b(C.BL(r.c,r.d,l),$async$zM)
case 11:w=12
return A.b(t.ln(),$async$zM)
case 12:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("The AI wrote your book: "+s.length+" pages.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$zM,v)},
a2i(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a2i=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zx(),$async$a2i)
case 5:case 4:if(t.c==null){w=1
break}s=t.gxk(0)
r=B.a.i(t.y.c)
if(r.length===0)r="Family Book"
q=B.d.dt(D.Aj,new C.djv(t),new C.djw())
p=A.a([],x.fD)
o=t.a.w
if(B.a.i(o).length!==0)p.push(new H.n8("Our Family",o,"",""))
for(o=J.aJ(t.d);o.A();){n=o.gN(o)
p.push(new H.n8(n.b,n.c,"",""))}o=t.c
o.toString
w=6
return A.b(H.hlS(o,new H.t5(s,r,"",p,new H.vg(q.d,null,null,null,null,"","","")),null),$async$a2i)
case 6:case 1:return A.h(u,v)}})
return A.i($async$a2i,v)},
P6(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$P6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zx(),$async$P6)
case 5:case 4:s=t.c
if(s==null){w=1
break}w=6
return A.b(A.bW(D.ain,null,new C.dj6(t),s,!0,!0,!0,I.abc,!1,!1,x.N),$async$P6)
case 6:r=e
if(r==null||t.c==null){w=1
break}q=t.y.cOF(r)
t.l(new C.dj7(t,q))
s=t.a
w=7
return A.b(C.Te(s.c,s.d,q),$async$P6)
case 7:case 1:return A.h(u,v)}})
return A.i($async$P6,v)},
Yw(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Yw=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(D.ain,null,new C.djc(t),r,!0,!0,!0,I.abc,!1,!1,x.e),$async$Yw)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.djd(t,s))
r=t.a
w=4
return A.b(C.Te(r.c,r.d,s),$async$Yw)
case 4:r=t.f
r===$&&A.d()
if(r.f.length!==0)r.Cx(0,B.e6,B.nE)
case 1:return A.h(u,v)}})
return A.i($async$Yw,v)},
bUT(d){var w=d.c7(),v=B.a.b3(B.n.v(w.gct()),2,"0"),u=B.a.b3(B.n.v(w.gcN()),2,"0")
return""+w.gcv()+"-"+v+"-"+u},
gxk(d){var w=B.a.i(this.y.b)
if(!(w.length!==0)){w=B.a.i(this.a.r)
if(w.length===0)w="Our Family Book"}return w},
C(d){var w,v,u,t,s,r=this,q=null,p=r.c1N()
if(r.e)w=D.ah2
else if(J.ca(r.d)){w=r.y
v=r.gxk(0)
u=r.a.f
t=A.c(u?"Your book is waiting for its first page":"No pages yet",q,q,q,q,q,q,D.fKI,q,q,q)
u=u?"Add pages and turn them like a real book: stories, memories and notes about your family.":"The tree owner has not written any pages on this device."
s=x.p
u=A.a([new A.a6(q,330,new A.C(O.ap9,new C.a_y(w,v,0,q),q),q),B.bI,t,B.ak,A.c(u,q,q,q,q,q,q,A.o(q,q,D.kN.j(0.8),q,q,q,q,q,q,q,q,q,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s)
if(r.a.f){w=A.a([B.bI],s)
if(B.a.i(r.a.x).length!==0)w.push(A.ax(q,A.r(q,D.fu8,B.f,q,q,new A.q(q,q,q,A.p(18),A.a([new A.ad(0,B.I,B.e3.j(0.45),B.J,18)],x.V),E.xt,B.o),q,q,q,q,Ab.a2f,q,q,q),B.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,r.gcLc(),q,q,q,q,q,q,!1,B.a3))
w.push(B.Y)
w.push(A.iB(D.bZ2,D.hl0,r.gaPN(),q))
B.d.u(u,w)}w=A.at(A.cf(A.x(u,B.m,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.eC,q,q,B.ah),q,q,q)}else{w=r.r
w=w<0?"Tap the cover to open the book":"Page "+(w+1)+" of "+J.aa(r.d)
w=A.c(w,q,q,q,q,q,q,A.o(q,q,D.kN.j(0.8),q,q,q,q,q,q,q,q,12,q,q,B.Q,q,q,!0,q,0.4,q,q,q,q,q,q),q,q,q)
v=r.f
v===$&&A.d()
u=r.w?B.eg:B.yu
u=A.x(A.a([new A.C(D.bIk,w,q),A.E(A.K6(v,new C.djH(r),J.aa(r.d)+1,q,r.gch3(),u,B.aK),1),r.bHe()],x.p),B.m,q,B.e,B.j,0,B.p)
w=u}v=x.p
return A.cd(q,D.a_N,new A.an(B.a0,q,B.b_,B.t,A.a([D.aT7,A.bo(!0,A.x(A.a([p,A.E(w,1)],v),B.m,q,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0)],v),q),q,!1,!1,q,q)},
Qe(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Qe=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.as){w=1
break}w=$.CG==="family-book"?3:4
break
case 3:w=5
return A.b(V.vm(),$async$Qe)
case 5:w=1
break
case 4:w=t.w?6:7
break
case 6:w=8
return A.b(t.zx(),$async$Qe)
case 8:case 7:s=t.r
if(s<0)s=0
r=A.a([],x.s)
if(t.r<0)r.push(t.gxk(0))
for(q=s;q<J.aa(t.d);++q)r.push(B.a.i(J.t(t.d,q).b)+".\n"+B.a.i(J.t(t.d,q).c))
p=new A.X(r,new C.djq(),x.U).aJ(0,"\n\n")
if(B.a.i(p).length===0){w=1
break}t.l(new C.djr(t))
r=H.SJ(p)
w=9
return A.b(V.a9b("family-book",r==null?"en":r,p),$async$Qe)
case 9:o=e
if(t.c==null){w=1
break}t.l(new C.djs(t))
r=o.a
if(r!=null)t.c.L(x.q).f.T(A.b6(null,null,null,B.bA,null,B.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Qe,v)},
c1N(){return new A.jk($.a4U(),new C.djp(this),null,null,x.da)},
c1P(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.f)w=B.a.i(f.x).length!==0||J.cM(h.d)
else w=!1
f=A.a([],x.fp)
if(w)f.push(new C.GY(B.e7,"AI",h.gbF4(),!0))
if(h.a.f)f.push(new C.GY(B.lK,"Cover",h.gbPO(),!1))
if(h.a.f)f.push(new C.GY(B.xl,"Header",h.gbKN(),!1))
if(J.cM(h.d)){v=h.as
if(v)u=B.n1
else u=d?An.a3V:Aj.mo
v=d&&!v?"Stop":"Listen"
f.push(new C.GY(u,v,h.gc5h(),!1))}if(J.cM(h.d)||B.a.i(h.a.w).length!==0)f.push(new C.GY(B.vd,"Print",h.gcqj(),!1))
if(h.a.f&&J.cM(h.d)&&h.r>=0){v=h.w
u=v?B.fW:B.j4
t=v?"Save":"Edit"
f.push(new C.GY(u,t,v?h.gcwC():new C.djn(h),!1))}if(h.a.f)f.push(new C.GY(B.i3,"Add page",h.gaPN(),!1))
v=C.hGs(h.y.Q)
u=h.gxk(0)
t=B.a.i(h.y.c)
if(t.length===0)t="Family Book"
s=J.aa(h.d)
r=J.aa(h.d)===1?"page":"pages"
q=x.p
p=A.a([],q)
for(o=f.length,n=x.O,m=0;m<f.length;f.length===o||(0,A.H)(f),++m){l=f[m]
if(l.d)k=D.dSe
else{k=new A.aL(10,10)
j=A.a([B.c.j(0.14),B.c.j(0.05)],n)
i=new A.az(E.kk.j(0.5),1,B.r,-1)
j=A.r(g,A.W(l.a,D.kN,g,g,g,17),B.f,g,g,new A.q(g,g,new A.bD(i,i,i,i),new A.bb(k,k,k,k),g,new A.ab(B.a5,B.a9,B.x,j,g,g),B.o),g,32,g,g,g,g,g,32)
k=j}j=D.kN.j(0.85)
p.push(new A.bz(1,B.b6,A.ax(B.c_,A.x(A.a([k,B.bD,A.c(l.b,g,1,g,g,g,g,new A.I(!0,j,g,g,g,g,9.5,B.F,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)],q),B.m,g,B.e,B.O,0,B.p),B.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l.c,g,g,g,g,g,g,!1,B.a3),g))}return new C.amZ(v,u,t+" \xb7 "+s+" "+r,new C.djo(h),A.B(p,B.m,g,B.e,B.j,0,g,g),g)},
B7(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$B7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zx(),$async$B7)
case 5:case 4:if(t.c==null){w=1
break}s=A.a([],x.s)
for(r=J.aJ(t.d);r.A();){q=r.gN(r)
s.push(q.b+" "+q.c)}p=H.SJ(B.d.aJ(s," "))
s=t.c
s.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.dj3(t,p),s,null,!0,!0,x.N),$async$B7)
case 6:o=e
if(o==null||t.c==null){w=1
break}w=o==="write"?7:9
break
case 7:w=10
return A.b(t.zM(),$async$B7)
case 10:w=8
break
case 9:w=o==="fix"?11:13
break
case 11:w=14
return A.b(t.F2(),$async$B7)
case 14:w=12
break
case 13:w=o==="polish"?15:17
break
case 15:w=18
return A.b(t.Gu("Swahili (Kiswahili)",!0),$async$B7)
case 18:w=16
break
case 17:w=19
return A.b(t.cHC(o==="sw"?"Swahili (Kiswahili)":"English"),$async$B7)
case 19:case 16:case 12:case 8:case 1:return A.h(u,v)}})
return A.i($async$B7,v)},
a_s(d,e,f,g,h){var w=null,v=A.p(16),u=B.c.j(0.07),t=A.p(16),s=A.M(E.kk.j(0.3),B.r,1),r=x.p
return new A.C(B.cw,A.aM(!1,v,!0,A.r(w,A.B(A.a([A.r(w,A.W(e,B.c,w,w,w,21),B.f,w,w,new A.q(w,w,w,w,w,E.xt,B.a6),w,42,w,w,w,w,w,42),B.bc,A.E(A.x(A.a([A.c(f,w,w,w,w,w,w,A6.X1,w,w,w),A.c(g,w,w,w,w,w,w,B.vZ,w,w,w)],r),B.B,w,B.e,B.j,0,B.p),1)],r),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(u,w,s,t,w,w,B.o),w,w,w,w,B.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.djt(d,h),w,w,w,w,w,w,w),w)},
F2(){return this.bUm()},
bUm(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$F2=A.e(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6={}
a7=r.c
a7.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.djg(r),a7,null,!0,!0,x.ei),$async$F2)
case 3:q=b0
if(q==null||r.c==null){w=1
break}g=A.A(r.d,x.B)
p=g
f=r.y
o=new A.eC("Working on it\u2026",$.aA())
a6.a=!0
a7=r.c
a7.toString
A.cp(null,null,!1,null,new C.djh(o),a7,null,!0,!0,x.H).fK(new C.dji(a6))
n=null
m=null
t=5
a7=q.b
e=q.a
l=A.a([],x.L)
for(d=p,a0=d.length,a1=0;a1<d.length;d.length===a0||(0,A.H)(d),++a1){k=d[a1]
J.bR(l,new A.y(k.b,k.c))}d=r.r
a0=r.y.aj()
j=A.a([],x.s)
for(a1=0;a1<8;++a1){i=D.Aj[a1]
J.bR(j,i.a)}w=8
return A.b(C.aiY(a0,a7,new C.djj(o),d,l,e,j),$async$F2)
case 8:m=b0
t=2
w=7
break
case 5:t=4
a8=s.pop()
h=A.ac(a8)
n=A.v(h)
w=7
break
case 4:w=2
break
case 7:l=r.c
if(l!=null&&a6.a)A.a8(l,!0).eb()
l=o
l.six($.aA())
J.aU1(l,0)
l=r.c
if(l==null){w=1
break}if(m==null){l=l.L(x.q).f
j=n
l.T(A.b6(null,null,null,null,null,B.t,null,A.c(j==null?y.A:j,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}l=m.b
a3=l.gcl(l)
w=a3?9:10
break
case 9:l=A.a([],x.I)
for(a4=0;a4<J.aa(p);++a4){if(m.b.an(0,a4)){j=J.t(p,a4)
a7=m.b.h(0,a4).a
a7=j.bg9(m.b.h(0,a4).b,a7,new A.Y(Date.now(),0,!1))
j=a7}else j=J.t(p,a4)
l.push(j)}j=r.a
w=11
return A.b(C.BL(j.c,j.d,l),$async$F2)
case 11:w=12
return A.b(r.ln(),$async$F2)
case 12:case 10:w=m.c!=null&&m.c.a!==0?13:14
break
case 13:l=r.y
j=m.c
j.toString
a7=A.a([],x.s)
for(a1=0;a1<8;++a1)a7.push(D.Aj[a1].a)
a5=l.cMa(j,12,a7)
l=r.a
w=15
return A.b(C.Te(l.c,l.d,a5),$async$F2)
case 15:if(r.c!=null)r.l(new C.djk(r,a5))
l=r.f
l===$&&A.d()
if(l.f.length!==0&&q.a==="cover")l.Cx(0,B.e6,B.nE)
a3=!0
case 14:l=r.c
if(l==null){w=1
break}l=l.L(x.q).f
j=A.c(m.a,null,null,null,null,null,null,null,null,null,null)
l.T(A.b6(a3?A.cC3("Undo",new C.djl(r,p,f),null):null,null,null,null,null,B.t,null,j,null,B.eo,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$F2,v)},
Gu(d,e){return this.cHD(d,e)},
cHC(d){return this.Gu(d,!1)},
cHD(a2,a3){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Gu=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:f={}
e=A.A(r.d,x.B)
d=e
a0=new A.eC("Starting\u2026",$.aA())
f.a=!0
k=r.c
k.toString
A.cp(null,null,!1,null,new C.djA(a0),k,null,!0,!0,x.H).fK(new C.djB(f))
q=null
p=null
t=4
o=A.a([],x.L)
for(k=d,j=k.length,i=0;i<k.length;k.length===j||(0,A.H)(k),++i){n=k[i]
J.bR(o,new A.y(n.b,n.c))}m=o
w=a3?7:9
break
case 7:w=10
return A.b(H.a4C(m,new C.djC(a0)),$async$Gu)
case 10:w=8
break
case 9:w=11
return A.b(C.bGY(new C.djD(a0),m,a2),$async$Gu)
case 11:case 8:p=a5
t=2
w=6
break
case 4:t=3
a1=s.pop()
l=A.ac(a1)
q=A.v(l)
w=6
break
case 3:w=2
break
case 6:o=r.c
if(o!=null&&f.a)A.a8(o,!0).eb()
o=a0
o.six($.aA())
J.aU1(o,0)
o=r.c
if(o==null){w=1
break}if(p==null){o=o.L(x.q).f
k=q
o.T(A.b6(null,null,null,null,null,B.t,null,A.c(k==null?y.y:k,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}o=A.a([],x.I)
for(g=0;g<J.aa(d);++g){k=J.t(d,g)
j=J.t(p,g)
o.push(k.bg9(J.t(p,g).b,j.a,new A.Y(Date.now(),0,!1)))}k=r.a
w=12
return A.b(C.BL(k.c,k.d,o),$async$Gu)
case 12:w=13
return A.b(r.ln(),$async$Gu)
case 13:o=r.c
if(o==null){w=1
break}o=o.L(x.q).f
if(a3)k="I rewrote your Swahili so it reads naturally."
else k="Your book is now in "+(B.a.Z(a2,"Swahili")?"Swahili":"English")+"."
k=A.c(k,null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(A.cC3("Undo",new C.djE(r,d),null),null,null,null,null,B.t,null,k,null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Gu,v)},
bHe(){var w,v=this,u=null,t=v.r+1,s=t>0,r=s?new C.dj4(v):u
r=A.aK(u,u,u,u,A.W(D.bUD,s?D.kN:B.aX,u,u,u,30),u,u,u,r,u,u,u,u,"Previous page",u)
if(v.a.f&&J.cM(v.d)&&!v.w&&v.r>=0)s=A.iB(A.W(B.x5,B.Hb,u,u,u,16),A.c("Delete page",u,u,u,u,u,u,A.o(u,u,B.Hb,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),v.gbPq(),u)
else{s=v.w?"Writing\u2026 swiping is off while you edit":"Swipe to turn the page"
s=A.c(s,u,u,u,u,u,u,A.o(u,u,D.kN.j(0.65),u,u,u,u,u,u,u,u,11.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)}s=A.E(A.at(s,u,u,u),1)
w=t<J.aa(v.d)?new C.dj5(v):u
return A.bo(!0,new A.C(D.bI7,A.B(A.a([r,s,A.aK(u,u,u,u,A.W(B.eT,t<J.aa(v.d)?D.kN:B.aX,u,u,u,30),u,u,u,w,u,u,u,u,"Next page",u)],x.p),B.m,u,B.e,B.j,0,u,u),u),!0,!1,B.af,!0,!1)}}
C.a0p.prototype={
S(){return new C.bi_(new A.aw(B.az,$.aA()))}}
C.bi_.prototype={
ga3v(){var w,v=this.e
if(v===$){w=this.a
if(w.c)v="page"
else v=w.d?"book":"cover"
v=this.e=v}return v},
t(){var w=this.d
w.W$=$.aA()
w.V$=0
this.a4()},
gbSZ(){switch(this.ga3v()){case"cover":var w=D.dem
break
case"book":w=D.d9f
break
default:w=D.dIA
break}return w},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.p(26),n=E.kk.j(0.5),m=x.p,l=A.B(A.a([D.dSf,B.ar,D.bNK,A.aK(p,p,p,p,B.lM,p,p,p,new C.dlv(d),p,p,p,p,p,p)],m),B.m,p,B.e,B.j,0,p,p),k=A.a([],m),j=q.a
if(j.c)k.push(A.iU(p,p,p,p,A.c("This page ("+j.e+")",p,p,p,p,p,p,p,p,p,p),p,new C.dlw(q),q.ga3v()==="page",p,p,p,p))
if(q.a.d)k.push(A.iU(p,p,p,p,D.hfE,p,new C.dlx(q),q.ga3v()==="book",p,p,p,p))
k.push(A.iU(p,p,p,p,D.h2Q,p,new C.dly(q),q.ga3v()==="cover",p,p,p,p))
k=A.bY(B.bE,k,B.bp,p,6,8)
j=B.c.j(0.07)
j=A.aQ(p,B.M,!1,p,!0,B.t,p,A.aS(),q.d,p,p,p,p,p,2,A.bC(p,new A.b8(4,A.p(16),B.a1),p,p,p,p,p,p,!0,p,p,p,p,p,p,j,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,B.jn,"Say it in your own words\u2026",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,6,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p)
w=A.a([],m)
for(v=q.gbSZ(),u=v.length,t=0;t<u;++t){s=v[t]
r=A.c(s,p,p,p,p,p,p,Y.LL,p,p,p)
w.push(A.mB(p,B.c.j(0.08),p,r,B.hW,new C.dlz(q,s),p,p,p,p))}return A.eX(p,E.Cr,A.cf(A.x(A.a([l,B.Y,D.hiS,B.ak,k,B.ad,j,B.P,A.bY(B.bE,w,B.bp,p,6,6),B.ay,A.dp(D.bZ_,p,D.hjD,new C.dlA(q,d),A.br(B.b2,p,p,p,p,B.p3,p,p,new A.bc(A.p(16),B.a1),p,p,p)),B.at,D.hdW],m),B.B,p,B.e,B.O,0,B.p),B.t,p,B.y,p,p,B.f8,p,p,B.ah),p,p,p,B.PA,p,B.dh,p,new A.bc(o,new A.az(n,1.4,B.r,-1)),p)}}
C.a0n.prototype={
S(){return new C.aCA(A.a([],x.gA))},
ge5(){return this.c}}
C.agI.prototype={}
C.aCA.prototype={
a1(){this.a3()
this.ln()},
ln(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$ln=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
w=3
return A.b(C.SD(p.c,p.d),$async$ln)
case 3:o=e
n=A.a([],x.gA)
p=J.aJ(o)
case 4:if(!p.A()){w=5
break}s=p.gN(p)
r=t.a
q=r.d
q=s==="main"?q:q+"~"+s
m=n
l=C
k=s
w=6
return A.b(C.bFu(r.c,q),$async$ln)
case 6:j=e
i=J
w=7
return A.b(C.M9(t.a.c,q),$async$ln)
case 7:m.push(new l.agI(k,j,i.aa(e)))
w=4
break
case 5:if(t.c==null){w=1
break}t.l(new C.djY(t,n))
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
bbq(d){var w=B.a.i(d.b.b)
if(!(w.length!==0)){w=B.a.i(this.a.f)
if(w.length===0)w="Our Family Book"}return w},
RH(d,e){return this.ciI(0,e)},
ciI(d,e){var w=0,v=A.j(x.H),u=this,t,s
var $async$RH=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.a8(s,!1).cg(A.ek(new C.djX(u,e),!0,null,x.y)),$async$RH)
case 2:t=g
w=3
return A.b(u.ln(),$async$RH)
case 3:if(t===!0&&u.c!=null)u.c.L(x.q).f.T(D.aXa)
return A.h(null,v)}})
return A.i($async$RH,v)},
Gw(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gw=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.d.length>=6){t.c.L(x.q).f.T(D.aX5)
w=1
break}s=t.a
r=s.w
w=B.a.i(r).length===0?3:4
break
case 3:w=5
return A.b(C.aih(s.c,s.d),$async$Gw)
case 5:q=e
w=6
return A.b(t.ln(),$async$Gw)
case 6:w=q!=null&&t.c!=null?7:8
break
case 7:w=9
return A.b(t.RH(0,B.d.f9(t.d,new C.dk1(q))),$async$Gw)
case 9:case 8:w=1
break
case 4:p=t.c
p.toString
o=s.c
n=s.d
w=10
return A.b(C.SA(p,s.f,r,n,o),$async$Gw)
case 10:m=e
w=11
return A.b(t.ln(),$async$Gw)
case 11:if(m&&t.c!=null)t.c.L(x.q).f.T(D.aXa)
case 1:return A.h(u,v)}})
return A.i($async$Gw,v)},
R4(d,e){return this.cui(0,e)},
cui(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$R4=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dk0(t,e),s,null,!0,!0,x.y),$async$R4)
case 3:if(g!==!0){w=1
break}s=t.a
w=4
return A.b(C.a4O(s.c,s.d,e.a),$async$R4)
case 4:w=5
return A.b(t.ln(),$async$R4)
case 5:case 1:return A.h(u,v)}})
return A.i($async$R4,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.e&&o.d.length<6,l=x.p,k=A.a([],l)
for(w=o.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)k.push(o.bHh(w[u]))
if(m){t=6-o.d.length
w=A.p(18)
v=B.c.j(0.05)
s=A.M(E.kk.j(0.6),B.r,1.6)
r=t===1?"space":"spaces"
k.push(A.ax(n,new A.h7(0.7142857142857143,A.r(n,A.x(A.a([D.dSg,B.ad,D.eGS,B.at,A.c(""+t+" "+r+" left",n,n,n,n,n,n,A.o(n,n,D.kN.j(0.65),n,n,n,n,n,n,n,n,11.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],l),B.m,n,B.bb,B.j,0,B.p),B.f,n,n,new A.q(v,n,s,w,n,n,B.o),n,n,n,n,n,n,n,n),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,o.gcL8(),n,n,n,n,n,n,!1,B.a3))}w=A.p(22)
v=A.M(E.kk.j(0.85),B.r,1.6)
s=A.ax(n,A.r(n,D.c5U,B.f,n,n,new A.q(B.w.j(0.3),n,A.M(E.kk.j(0.6),B.r,1),n,n,n,B.a6),n,32,n,n,n,n,n,32),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dk2(d),n,n,n,n,n,n,!1,B.a3)
r=A.p(14)
q=B.w.j(0.3)
p=A.M(E.kk.j(0.5),B.r,1)
w=A.r(n,A.B(A.a([s,B.bc,D.bO5,A.r(n,A.c(""+o.d.length+" of 6",n,n,n,n,n,n,D.fJK,n,n,n),B.f,n,n,new A.q(q,n,p,r,n,n,B.o),n,n,n,n,B.hw,n,n,n)],l),B.m,n,B.e,B.j,0,n,n),B.f,n,n,new A.q(n,n,v,w,n,D.cbA,B.o),n,n,n,Ah.Po,D.bG2,n,n,n)
if(o.e)k=D.ah2
else k=k.length===0?D.bg7:A.ch(new C.dk3(k))
return A.cd(n,D.a_N,new A.an(B.a0,n,B.b_,B.t,A.a([D.aT7,A.bo(!0,A.x(A.a([w,A.E(k,1)],l),B.m,n,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0)],l),n),n,!1,!1,n,n)},
bHh(d){var w,v,u=this,t=null,s=u.bbq(d),r=d.c,q=x.p,p=A.a([A.bT(0,new A.dy(B.dP,B.A,B.f,new A.a6(300,420,new C.a_y(d.b,s,r,t),t),t),0,0,0)],q)
if(u.a.e)p.push(A.ao(t,A.ax(t,A.r(t,D.c5a,B.f,t,t,new A.q(B.w.j(0.55),t,A.M(B.aX,B.r,1),t,t,t,B.a6),t,28,t,t,t,t,t,28),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.djV(u,d),t,t,t,t,t,t,!1,B.a3),t,t,t,6,6,t))
w=A.c(s,t,1,B.a2,t,t,t,D.fJn,t,t,t)
v=r===1?"page":"pages"
return A.ax(t,A.x(A.a([new A.h7(0.7142857142857143,new A.an(B.a0,t,B.ac,B.t,p,t),t),B.P,w,A.c(""+r+" "+v,t,t,t,t,t,t,A.o(t,t,D.kN.j(0.6),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],q),B.m,t,B.e,B.j,0,B.p),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.djW(u,d),t,t,t,t,t,t,!1,B.a3)}}
C.GY.prototype={}
C.a_y.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.d.dt(D.Aj,new C.cRa(m),new C.cRb()),j=m.c,i=D.El.h(0,j.e),h=A.b1(i==null?4293444714:i)
i=j.r
if(i==="top")w=B.e
else w=i==="bottom"?B.o1:B.bb
v=new C.cRc(h)
i=A.a([new A.ad(0,B.I,B.w.j(0.6),D.eDB,28)],x.V)
u=x.p
t=A.a([A.bT(0,A.b4(l,l,l,new C.bf9(j.x,h,l),B.aw),0,0,0),A.ao(0,A.r(l,l,B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.45),B.L],x.O),l,l),B.o),l,l,l,l,l,l,l,l),l,l,0,l,0,26)],u)
for(s=0;s<6;++s){r=new A.aL(3,3)
t.push(new A.cS(8,40+s*46,l,l,l,l,A.r(l,l,B.f,l,l,new A.q(h.j(0.7),l,l,new A.bb(r,r,r,r),l,l,B.o),l,22,l,l,l,l,l,6),l))}r=j.w
if(r==="double")B.d.u(t,A.a([v.$4(D.apb,8,0.85,2.2),v.$4(D.bL0,5,0.45,1)],u))
else if(r==="single")t.push(v.$4(D.apb,8,0.85,2.4))
else if(r==="corners")t.push(A.bT(0,new A.C(D.bKW,A.b4(l,l,l,new C.bf0(h,l),B.aw),l),0,0,0))
r=A.W(D.aEf[B.n.D(j.d,0,11)],h.j(0.95),l,l,l,44)
q=A.c(m.d,l,4,B.a2,l,l,l,A.o(l,l,h,l,l,l,l,l,l,l,l,j.f,l,l,B.u,l,1.2,!0,l,0.5,l,l,l,D.aBp,l,l),B.K,l,l)
p=A.r(l,l,B.f,h.j(0.7),l,l,l,2,l,l,l,l,l,90)
o=B.a.i(j.c)
if(!(o.length!==0)){o=m.e
if(o===0)o="A family story"
else{n=o===1?"page":"pages"
n=""+o+" "+n+" of our story"
o=n}}o=A.a([r,B.ay,q,B.ad,p,B.ad,A.c(o,l,l,l,l,l,l,A.o(l,l,h.j(0.85),l,l,l,l,l,l,l,l,14,B.cJ,l,l,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)],u)
r=B.a.i(j.y)
if(r.length!==0)B.d.u(o,A.a([B.aO,A.c(r,l,2,B.a2,l,l,l,A.o(l,l,h.j(0.9),l,l,l,l,l,l,l,l,13,l,l,B.F,l,l,!0,l,1.2,l,l,l,l,l,l),B.K,l,l)],u))
t.push(A.bT(0,new A.C(D.bLt,A.x(o,B.m,l,w,B.j,0,B.p),l),0,0,0))
if(j.z)t.push(A.ao(l,A.b4(l,l,l,new C.aJw(l),D.fz3),l,l,l,46,0,l))
return A.r(l,A.bB(D.afC,new A.an(B.a0,l,B.ac,B.t,t,l),B.ap),B.f,l,l,new A.q(l,l,l,D.afC,i,new A.ab(B.aC,B.aH,B.x,k.c,l,l),B.o),l,l,l,l,l,l,l,l)}}
C.bf9.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=new A.e1()
g.cV(11)
switch(this.b){case"plain":return
case"linen":$.T()
w=A.K()
w.r=B.w.j(0.07).gp(0)
w.c=1
for(v=e.b,u=e.a,t=0;t<v;t+=4)d.ah(new A.k(0,t),new A.k(u,t),w)
$.T()
s=A.K()
s.r=B.c.j(0.05).gp(0)
s.c=1
for(r=0;r<u;r+=4)d.ah(new A.k(r,0),new A.k(r,v),s)
break
case"stars":for(v=e.a,u=e.b,q=this.c,p=0;p<70;++p){o=g.ag()
n=g.ag()
m=g.ag()
$.T()
l=new A.as(B.U,B.T,B.W,B.X,B.V)
l.r=q.j(0.25+g.ag()*0.5).gp(0)
d.O(new A.k(o*v,n*u),0.6+m*1.6,l)}break
case"rays":v=e.a*0.55
u=e.b
q=u*0.1
for(o=this.c,n=x.v,p=0;p<14;++p){k=0.47123889803846897+p*0.1691626813471427
m=$.T()
l=A.a([],n)
j=new A.aG(m.r,B.ai,null,null,l)
l.push(new A.b0(v,q))
j.aa()
m=k-0.04
m=new A.aq(v+Math.cos(m)*u*1.4,q+Math.sin(m)*u*1.4)
l.push(m)
i=j.f
if(i!=null)m.ai(i)
j.aa()
m=k+0.04
m=new A.aq(v+Math.cos(m)*u*1.4,q+Math.sin(m)*u*1.4)
l.push(m)
i=j.f
if(i!=null)m.ai(i)
j.aa()
m=new A.by()
l.push(m)
l=j.f
if(l!=null)m.ai(l)
j.aa()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=o.j((p&1)===0?0.09:0.03).gp(0)
d.ae(j,m)}break
default:$.T()
w=A.K()
w.r=B.w.j(0.07).gp(0)
for(v=e.a,u=e.b,p=0;p<260;++p)d.O(new A.k(g.ag()*v,g.ag()*u),0.8+g.ag()*1.8,w)
$.T()
h=A.K()
h.r=B.c.j(0.035).gp(0)
for(p=0;p<120;++p)d.O(new A.k(g.ag()*v,g.ag()*u),0.6+g.ag()*1.2,h)}},
aH(d){return d.b!==this.b||!d.c.B(0,this.c)}}
C.bf0.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.T(),j=A.K(),i=this.b
j.r=i.j(0.9).gp(0)
j.b=B.ab
j.c=2.4
j.d=B.bF
for(w=e.a,v=e.b,v=[D.flo,new A.aY([w,0,-1,1]),new A.aY([0,v,1,-1]),new A.aY([w,v,-1,-1])],w=v.length,u=x.v,k=k.r,t=0;t<w;++t){s=v[t].a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
s=A.a([],u)
n=new A.aG(k,B.ai,null,null,s)
s.push(new A.b0(r+p*34,q))
n.aa()
m=new A.aq(r,q)
s.push(m)
l=n.f
if(l!=null)m.ai(l)
n.aa()
m=new A.aq(r,q+o*34)
s.push(m)
s=n.f
if(s!=null)m.ai(s)
n.aa()
d.ae(n,j)
s=new A.as(B.U,B.T,B.W,B.X,B.V)
s.r=i.j(0.9).gp(0)
d.O(new A.k(r+p*9,q+o*9),3,s)}},
aH(d){return!d.b.B(0,this.b)}}
C.v0.prototype={}
C.a_U.prototype={
S(){return new C.bf7()}}
C.bf7.prototype={
goT(){var w=this.d
return w===$?this.d=this.a.c:w},
gxk(d){var w,v=this.e
if(v===$){w=this.a.c
v=this.e=new A.aw(new A.bi(w.b,B.b8,B.aN),$.aA())}return v},
gaDP(){var w,v=this.f
if(v===$){w=this.a.c
v=this.f=new A.aw(new A.bi(w.c,B.b8,B.aN),$.aA())}return v},
gaty(){var w,v=this.r
if(v===$){w=this.a.c
v=this.r=new A.aw(new A.bi(w.y,B.b8,B.aN),$.aA())}return v},
t(){var w=this,v=w.gxk(0),u=v.W$=$.aA()
v.V$=0
v=w.gaDP()
v.W$=u
v.V$=0
v=w.gaty()
v.W$=u
v.V$=0
w.a4()},
au9(d,e,f,g){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=d.length,v=0;v<w;++v){u=d[v]
t=g.h(0,u)
r.push(A.iU(s,s,s,s,A.c(t==null?u:t,s,s,s,s,s,s,s,s,s,s),s,new C.dad(this,f,u),e===u,s,s,s,s))}return A.bY(B.bE,r,B.bp,s,6,8)},
azQ(d){var w=null,v=B.c.j(0.07)
return A.bC(w,new A.b8(4,A.p(14),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,v,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.ne,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
C(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.goT(),a0=f.gxk(0),a1=a0.a.a,a2=f.gaDP(),a3=a2.a.a,a4=f.gaty(),a5=d.bg7(a4.a.a,a3,a1)
a1=x.w
a3=A.aH(a6,e,a1).w
a1=A.aH(a6,e,a1).w
d=B.a.i(a5.b)
if(d.length===0)d=f.a.d
d=A.at(new A.a6(190,260,new A.dy(B.dP,B.A,B.f,new A.a6(270,370,new C.a_y(a5,d,f.a.e,e),e),e),e),e,e,e)
a0=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aS(),a0,e,e,e,e,e,2,f.azQ("Title on the cover"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.daC(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
a2=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aS(),a2,e,e,e,e,e,2,f.azQ("Small line under it (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.daD(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
w=x.p
v=A.a([],w)
for(u=0;u<8;++u){t=D.Aj[u]
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
q=t.a
p=s.a===q?B.c:B.aX
q=r.a===q
o=new A.az(p,q?3:1,B.r,-1)
p=A.r(e,e,B.f,e,e,new A.q(e,e,new A.bD(o,o,o,o),e,e,new A.ab(B.aC,B.aH,B.x,t.c,e,e),B.a6),e,46,e,e,e,e,e,46)
q=q?B.c:B.aF
v.push(A.ax(e,A.x(A.a([p,B.cU,A.c(t.b,e,e,e,e,e,e,new A.I(!0,q,e,e,e,e,10.5,B.Q,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.daE(f,t),e,e,e,e,e,e,!1,B.a3))}v=A.bY(B.bE,v,B.bp,e,10,10)
q=A.a([],w)
for(n=0;n<12;++n){s=f.d
p=(s===$?f.d=f.a.c:s).d===n?B.b2.j(0.35):B.c.j(0.07)
m=new A.aL(14,14)
s=f.d
o=new A.az((s===$?f.d=f.a.c:s).d===n?B.eZ:B.L,2,B.r,-1)
q.push(A.ax(e,A.r(e,A.W(D.aEf[n],B.c,e,e,e,24),B.f,e,e,new A.q(p,e,new A.bD(o,o,o,o),new A.bb(m,m,m,m),e,e,B.o),e,46,e,e,e,e,e,46),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.daF(f,n),e,e,e,e,e,e,!1,B.a3))}q=A.bY(B.bE,q,B.bp,e,8,8)
a4=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aS(),a4,e,e,e,e,e,2,f.azQ("Author or family name line (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.daG(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
p=A.c("LETTERING COLOUR",e,e,e,e,e,e,N.w2,e,e,e)
m=A.a([],w)
for(l=D.El.gdT(D.El),l=l.gad(l);l.A();){k=l.gN(l)
j=A.b1(k.b)
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
i=k.a
h=s.e===i?B.eZ:B.aX
g=r.e===i
o=new A.az(h,g?3:1,B.r,-1)
j=A.r(e,e,B.f,e,e,new A.q(j,e,new A.bD(o,o,o,o),e,e,e,B.a6),e,34,e,e,e,e,e,34)
h=g?B.c:B.aF
m.push(A.ax(e,A.x(A.a([j,B.bD,A.c(i,e,e,e,e,e,e,new A.I(!0,h,e,e,e,e,10,B.Q,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.daH(f,k),e,e,e,e,e,e,!1,B.a3))}m=A.bY(B.bE,m,B.bp,e,8,10)
l=A.c("TITLE SIZE",e,e,e,e,e,e,N.w2,e,e,e)
k=f.goT()
return new A.C(new A.R(0,0,0,a3.f.d),A.bo(!0,new A.cV(new A.b_(0,1/0,0,a1.a.b*0.92),A.cj(A.a([D.hdo,B.ad,d,B.aO,a0,B.Y,a2,B.ay,D.hjp,B.P,v,B.ay,D.hdw,B.P,q,B.ay,a4,B.ay,p,B.P,m,B.ay,l,A.lA(e,9,e,""+B.h.R(f.goT().f),36,18,e,new C.daI(f),k.f),A.c("WHERE THE WORDS SIT",e,e,e,e,e,e,N.w2,e,e,e),B.ak,f.au9(D.a7P,f.goT().r,new C.daJ(f),D.dLZ),B.ad,A.c("BORDER",e,e,e,e,e,e,N.w2,e,e,e),B.ak,f.au9(D.a76,f.goT().w,new C.daK(f),D.dM4),B.ad,A.c("COVER MATERIAL",e,e,e,e,e,e,N.w2,e,e,e),B.ak,f.au9(D.a72,f.goT().x,new C.daM(f),D.dNK),B.ak,A.j7(e,B.b2,e,B.af,e,new C.daN(f),e,e,e,D.h7T,f.goT().z),B.bI,A.bS(D.hc5,e,new C.daO(f,a6),A.br(B.b2,e,e,e,e,B.p3,e,e,new A.bc(A.p(16),B.a1),e,e,e))],w),e,e,Q.aoB,e,e,B.ah,!0),e),!0,!1,B.af,!0,!0),e)}}
C.aJw.prototype={
a2(d,e){var w,v,u,t=new A.aG($.T().r,B.ai,null,null,A.a([],x.v))
t.E(new A.b0(0,0))
w=e.a
t.E(new A.aq(w,0))
v=e.b
t.E(new A.aq(w,v))
t.E(new A.aq(w/2,v-12))
t.E(new A.aq(0,v))
t.E(new A.by())
u=A.K()
u.sam(D.ccg.aD(0,new A.a0(0,0,0+w,0+v)))
d.ae(t,u)},
aH(d){return!1}}
C.bkx.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a5.a,a1=a5.b,a2=0+a0,a3=0+a1
$.T()
w=A.K()
w.sam(D.cbm.aD(0,new A.a0(0,0,a2,a3)))
a4.av(new A.a0(0,0,a2,a3),w)
v=B.h.cA(a1/112)
u=new A.e1()
u.cV(4)
for(w=x.O,t=a4.c,s=0;s<v;){++s
r=s*112
for(q=r-14,p=q+2,o=-r,n=6;n<a0;){m=14+u.ag()*20
l=56+u.ag()*40
k=D.del[u.aL(9)]
j=u.aL(14)
J.bq(t.save())
if(j===0){j=n+m
t.translate(j,r)
t.rotate(-10.313240312354818,0,0)
t.translate(-j,o)}j=r-l
i=new A.a0(n,j,n+m,j+l)
h=A.bv(i,B.ho)
g=new A.as(B.U,B.T,B.W,B.X,B.V)
f=A.ap(k,B.c,0.12)
f.toString
e=A.ap(k,B.w,0.45)
e.toString
g.sam(new A.ab(B.a5,B.a9,B.x,A.a([f,k,e],w),d,d).aD(0,i))
a4.ap(h,g)
g=n+2
j+=10
h=g+(m-4)
e=new A.as(B.U,B.T,B.W,B.X,B.V)
e.r=E.kk.j(0.55).gp(0)
a4.av(new A.a0(g,j,h,j+2),e)
e=new A.as(B.U,B.T,B.W,B.X,B.V)
e.r=E.kk.j(0.4).gp(0)
a4.av(new A.a0(g,q,h,p),e)
t.restore()
j=u.aL(9)===0?18:0
n+=m+1+j}q=r+10
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.sam(D.caG.aD(0,new A.a0(0,r,a2,q)))
a4.av(new A.a0(0,r,a2,q),p)
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=B.w.j(0.5).gp(0)
p.y=B.kU
a4.av(new A.a0(0,q,a2,q+14),p)}t=A.K()
t.r=D.bjW.j(0.72).gp(0)
a4.av(new A.a0(0,0,a2,a3),t)
t=a0*0.5
a1*=0.36
a0*=0.95
a3=A.K()
a3.sam(new A.c_(B.A,0.5,B.x,d,0,A.a([D.bsB.j(0.22),B.L],w),d,d).aD(0,A.c0(new A.k(t,a1),a0)))
a4.O(new A.k(t,a1),a0,a3)},
aH(d){return!1}}
C.bdk.prototype={
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.c,m=B.a.i(n.c),l=A.af("[ \t]{2,}",!0,!1,!1,!1),k=A.aE(m,l," ")
m=x.p
l=A.a([],m)
for(w=3;w>=1;--w){v=-w
l.push(new A.cS(14,w*2,v*2.2,v*2,o,o,new A.bQ(new A.q(A.ap(D.kN,D.bxZ,w/4),o,new A.bD(B.a1,new A.az(B.w.j(0.12),1,B.r,-1),B.a1,B.a1),B.N0,o,o,B.o),B.bl,o,o),o))}v=x.V
u=A.a([new A.ad(0,B.I,B.w.j(0.35),B.aOA,8)],v)
t=A.a([],m)
for(w=0;w<5;++w){s=new A.aL(2,2)
t.push(A.r(o,o,B.f,o,o,new A.q(E.kk.j(0.6),o,o,new A.bb(s,s,s,s),o,o,B.o),o,14,o,o,o,o,o,3))}u=A.r(o,A.x(t,B.m,o,B.tE,B.j,0,B.p),B.f,o,o,new A.q(o,o,o,D.b8r,u,D.cce,B.o),o,o,o,o,o,o,o,14)
v=A.a([new A.ad(0,B.I,B.w.j(0.4),B.e_,18)],v)
t=A.ao(o,A.b4(o,o,o,new C.aJw(o),D.fyZ),o,o,o,26,-2,o)
s=A.a([],m)
r=p.z
q=B.a.i(r)
if(q.length!==0)s.push(new C.aXu(p.y,r,L.j1,o))
r=n.d
q=p.x
if(p.f)n=A.x(A.a([A.aQ(o,B.M,!1,o,!0,B.t,o,A.aS(),p.r,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.o(o,o,L.j1.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Page title",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fXZ,!0,B.a8,o,B.as,o,o,o,o),A.c(q.$1(r),o,o,o,o,o,o,A.o(o,o,L.j1.j(0.45),o,o,o,o,o,o,o,o,11,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Y,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aS(),p.w,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.o(o,o,L.j1.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Write your family story here\u2026",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!0,o,B.am,o,o,o,o,o,o,o,o,o,o,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fOH,!0,B.a8,B.Bc,B.as,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,B.p)
else{n=A.a([A.c(n.b,o,o,o,o,o,o,D.fXT,o,o,o),B.at,A.c(q.$1(r),o,o,o,o,o,o,A.o(o,o,L.j1.j(0.5),o,o,o,o,o,o,o,o,11,B.cJ,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.P,A.B(A.a([A.E(A.r(o,o,B.f,D.GT.j(0.35),o,o,o,1,o,o,o,o,o,o),1),new A.C(B.fv,A.c("\u2766",o,o,o,o,o,o,A.o(o,o,D.GT.j(0.7),o,o,o,o,o,o,o,o,16,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),A.E(A.r(o,o,B.f,D.GT.j(0.35),o,o,o,1,o,o,o,o,o,o),1)],m),B.m,o,B.e,B.j,0,o,o),B.ay],m)
if(k.length===0)n.push(A.c("This page is blank. Tap the pencil to write.",o,o,o,o,o,o,A.o(o,o,L.j1.j(0.4),o,o,o,o,o,o,o,o,16,o,o,o,o,1.7,!0,o,o,o,o,o,o,o,o),o,o,o))
else n.push(A.KM(A.d_(A.a([A.d_(o,o,o,o,o,o,o,o,o,D.fRX,B.a.az(k,0,1)),A.d_(o,o,o,o,o,o,o,o,o,o,B.a.aX(k,1))],x.R),o,o,o,o,o,o,o,o,o,o),o,o,A.o(o,o,L.j1.j(0.93),o,o,o,o,o,o,o,o,16.5,o,o,o,o,1.72,!0,o,o,o,o,o,o,o,o),o))
n=A.cf(A.x(n,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,o,o,o,B.ah)}s.push(A.E(n,1))
s.push(new A.C(B.hh,A.c("\u2014 "+p.d+" \u2014",o,o,o,o,o,o,A.o(o,o,L.j1.j(0.5),o,o,o,o,o,o,o,o,12,o,o,o,o,o,!0,o,1,o,o,o,o,o,o),B.K,o,o),o))
l.push(A.B(A.a([u,A.E(A.r(o,A.bB(B.N0,new A.an(B.a0,o,B.ac,B.t,A.a([t,new A.C(D.bKu,A.x(s,B.al,o,B.e,B.j,0,B.p),o),A.ao(0,new A.bQ(new A.q(o,o,o,o,o,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.16),B.L],x.O),o,o),B.o),B.bl,o,o),o,o,0,o,0,22)],m),o),B.ap),B.f,o,o,new A.q(o,o,o,B.N0,v,D.ccJ,B.o),o,o,o,o,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,o,o))
return new A.an(B.a0,o,B.ac,B.t,l,o)}}
C.an_.prototype={
S(){return new C.an0(new A.eC(0,$.aA()),new C.bUy(),new C.ani(),D.hYW,null,null)},
gd4(){return this.d}}
C.a2E.prototype={
a8(){return"_Step."+this.b}}
C.an0.prototype={
gDn(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFp(w.c,6,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.Nx(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gUw(){var w=this.ghp(0)
return w.gA5()==null?"Babu":B.a.i(w.gA5().b)},
a1(){var w,v=this
v.a3()
w=v.ghp(0).gA5()
w=w==null?null:w.c
v.r.b=w===D.oE
w=v.qm(new C.bSU(v))
w.fZ(0)
v.x!==$&&A.aW()
v.x=w
v.a3r("Come closer, my children. I am "+v.gUw()+", elder of the "+v.a.c.b+" family. Tonight, by this fire, we remember who we are.")},
t(){var w=this,v=w.x
v===$&&A.d()
v.t()
v=w.y
if(v!=null)v.a5(0)
v=w.z
if(v!=null)v.a5(0)
w.w.t()
v=w.f
v.W$=$.aA()
v.V$=0
w.bwT()},
a3r(d){var w=this,v=w.y
if(v!=null)v.a5(0)
w.db=d
w.dx=0
w.r.c=!0
w.y=A.dD(E.a1q,new C.bSO(w))},
btf(){var w,v=this
if(v.dx>=v.db.length)return
w=v.y
if(w!=null)w.a5(0)
v.l(new C.bSX(v))},
aeC(d){var w=this.r
w.a=d
w.e=this.f.a
w.w=this.cy},
bt8(){return this.baY()},
baY(){var w=this,v=w.gDn()[w.as],u=v.e
u=u.length!==0?u:v.d
w.l(new C.bSP(w))
w.a3r(u)
v=w.z
if(v!=null)v.a5(0)
w.z=A.cG(B.oz,new C.bSQ(w))},
cMh(){var w=this
w.l(new C.bST(w))
w.a3r(w.gDn()[w.as].a)},
LT(d){var w,v,u,t,s,r,q,p=this
if(p.Q!==D.aeH)return
w=p.gDn()
v=p.as
u=d===w[v].c
t=p.r
s=p.f
if(u){++p.at
r=++p.ax
p.ay=Math.max(p.ay,r)
p.cy=Math.min(1,p.cy+0.13)
t.f=s.a+2.6}else{p.ax=0
p.cy=Math.max(0.18,p.cy-0.08)
t.r=s.a+1.5}q=new A.e1()
q.cV(v*7+d)
p.l(new C.bSS(p,d,u,q))
p.a3r(u?D.dvJ[q.aL(4)]+" "+w[p.as].d:D.drZ[q.aL(3)]+" "+w[p.as].d)},
kP(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$kP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.as
q=t.gDn()
p=q.length
w=r+1>=p?3:4
break
case 3:s=C.bHA(t.at,t.ay,p)
t.l(new C.bSV(t,s))
t.a3r(t.at>=q.length-1?"You carry the family now. Never let the fire go out.":"You listened well tonight. Come again, and the fire will burn higher.")
w=5
return A.b(C.C4(t.a.d,s),$async$kP)
case 5:t.cx=f
r=t.a
w=6
return A.b(C.C5(r.d,r.c.a,"fire",t.at*10),$async$kP)
case 6:t.dy=f
if(t.c!=null)t.l(new C.bSW())
w=1
break
case 4:++t.as
t.baY()
case 1:return A.h(u,v)}})
return A.i($async$kP,v)},
C(d){var w=this,v=null,u=w.f,t=x.p
return A.cd(v,D.ZO,new A.an(B.a0,v,B.ac,B.t,A.a([A.bT(0,new A.dS(A.b4(v,v,v,new C.aXz(u,w.r,w.w,u),B.aw),v),0,0,0),A.bo(!0,A.x(A.a([w.ccA(0),B.b7,w.bS9()],t),B.m,v,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0)],t),v),v,!1,!1,v,v)},
ccA(d){var w,v,u,t=this,s=null,r=A.aK(s,s,s,s,Af.a57,s,s,s,new C.bSR(t),s,s,s,s,s,s),q=x.p,p=A.a([],q)
for(w=0;w<t.gDn().length;++w){v=t.as
if(w<v||t.Q===D.b4p)v=B.cV
else v=w===v?B.c:B.aX
u=new A.aL(4,4)
p.push(A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,D.bFO,s,s,s,22))}p=A.E(A.x(A.a([D.h4K,A.B(p,B.m,s,B.e,B.j,0,s,s)],q),B.B,s,B.e,B.j,0,B.p),1)
v=A.p(14)
u=A.M(B.fE,B.r,1)
return new A.C(D.bLD,A.B(A.a([r,p,A.r(s,A.c("\ud83d\udd25 "+B.h.R(t.cy*100)+"%",s,s,s,s,s,s,B.ke,s,s,s),B.f,s,s,new A.q(B.ba,s,u,v,s,s,B.o),s,s,s,s,B.hw,s,s,s)],q),B.m,s,B.e,B.j,0,s,s),s)},
bS9(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.ghp(0).gA5()
if(h==null)w=1
else w=h.c===D.oE?0:1
v=j.dx
u=j.db
t=D.qE.j(0.96)
s=A.p(22)
r=A.M(B.cV,B.r,3)
q=A.b4(i,i,i,new C.bq2(w,i),B.aw)
p=A.c(j.Q===D.aeH?j.gUw()+" asks":"Elder "+j.gUw(),i,i,i,i,i,i,D.aYp,i,i,i)
o=j.db
o=B.a.az(o,0,Math.min(j.dx,o.length))
n=x.p
o=A.ax(B.c_,A.B(A.a([new A.a6(62,62,q,i),B.ar,A.E(A.x(A.a([p,B.bD,A.c(o+(v<u.length?"\u258d":""),i,i,i,i,i,i,D.aYD,i,i,i)],n),B.B,i,B.e,B.j,0,B.p),1)],n),B.B,i,B.e,B.j,0,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,j.gbte(),i,i,i,i,i,i,!1,B.a3)
switch(j.Q.a){case 0:v=A.at(j.aaS("Sit down by the fire",j.gbt7()),i,i,i)
break
case 1:v=A.at(j.aaS("Ask me, Elder",j.gcMg()),i,i,i)
break
case 2:v=A.a([],n)
for(m=0;u=j.gDn()[j.as].b,m<u.length;++m){q=new A.aL(14,14)
l=new A.az(D.lA,2.5,B.r,-1)
v.push(A.ax(i,A.r(i,A.c(u[m],i,i,i,i,i,i,D.aYz,B.K,i,i),B.f,i,D.agg,new A.q(D.alZ,i,new A.bD(l,l,l,l),new A.bb(q,q,q,q),i,i,B.o),i,i,i,i,B.wW,i,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new C.bSL(j,m),i,i,i,i,i,i,!1,B.a3))}v=A.bY(B.bE,v,B.bp,i,8,8)
break
case 3:v=j.fr
u=v?B.kv:Ax.asn
u=A.W(u,v?B.eQ:D.lA,i,i,i,i)
q=v?"The fire grows!":"Listen and learn."
q=A.E(A.c(q,i,i,i,i,i,i,A.o(i,i,v?B.eQ:D.lA,i,i,i,i,i,i,i,i,i,i,i,B.u,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),1)
v=j.as+1>=j.gDn().length?"Finish":"Next story"
v=A.B(A.a([u,B.aa,q,j.aaS(v,j.gqH(j))],n),B.m,i,B.e,B.j,0,i,i)
break
case 4:v=A.a([A.c(""+j.at+" of "+j.gDn().length+" right  \xb7  +"+j.CW+" \u2b50",i,i,i,i,i,i,D.aYT,i,i,i)],n)
u=j.cx
if(u>0){u=C.aRN(u)
q=C.aRN(j.cx)
p=j.cx
k=j.dy?" \xb7 \ud83c\udfc6 new record!":""
v.push(A.c(u.b+" "+q.a+" \xb7 "+p+" stars"+k,i,i,i,i,i,i,D.ad7,i,i,i))}v.push(B.P)
v.push(j.aaS("Back to the games",new C.bSM(j)))
v=A.x(v,B.m,i,B.e,B.j,0,B.p)
break
default:v=i}return A.r(i,A.x(A.a([o,B.Y,v],n),B.B,i,B.e,B.O,0,B.p),B.f,i,i,new A.q(t,i,r,s,D.aFN,i,B.o),i,i,i,B.CN,B.bg,i,i,i)},
aaS(d,e){var w=null,v=A.p(16),u=A.M(B.cV,B.r,2)
return A.ax(w,A.r(w,A.c(d,w,w,w,w,w,w,A6.X1,w,w,w),B.f,w,w,new A.q(D.lA,w,u,v,w,w,B.o),w,w,w,w,D.bJn,w,w,w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,!1,B.a3)}}
C.bq2.prototype={
a2(d,e){P.hlC(d,e.ek(B.J),e.gdi()*0.45,this.b,0,0.4)},
aH(d){return d.b!==this.b}}
C.aCy.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bUy.prototype={}
C.tu.prototype={}
C.bq3.prototype={}
C.ani.prototype={
Ne(d){var w,v=this
if(v.a==null||!J.z(v.b,d)){w=v.a
if(w!=null)w.t()
v.a=C.iiB(d)
v.b=d}w=v.a
w.toString
return w},
t(){var w=this.a
return w==null?null:w.t()}}
C.aXz.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b.a,i=l.c
d.xK(l.d.Ne(e))
w=e.a
v=e.b
u=Math.min(w/450,v/900)
t=d.c
J.bq(t.save())
t.translate((w-450*u)/2,(v-900*u)/2)
d.bS(0,u)
l.cBG(d,j)
l.bQJ(d,j)
l.cK1(d,j,i)
s=0.8+0.2*Math.sin(j*8)*Math.sin(j*3.7)+i.w*0.4
J.bq(t.save())
t.translate(225,580)
d.mU(0,1,0.42)
r=240*(0.6+0.5*i.w)
$.T()
q=A.K()
p=x.O
o=x.n
q.sam(A.wq(B.J,r,A.a([D.bwE.j(0.55*s),F.OH.j(0.2*s),B.L],p),A.a([0,0.5,1],o),B.x,k,k,0))
d.O(B.J,r,q)
t.restore()
n=A.a([new A.y(528,new C.bUq(l,d,j,i)),new A.y(540,new C.bUr(l,d,j,i)),new A.y(546,new C.bUs(l,d,j,i)),new A.y(574,new C.bUt(l,d,j,i)),new A.y(612,new C.bUu(l,d,j,i)),new A.y(650,new C.bUv(l,d,j,i)),new A.y(656,new C.bUw(l,d,j,i))],x.E)
B.d.b_(n,new C.bUx())
for(m=0;m<7;++m)n[m].b.$0()
l.bHB(d,j,i)
l.bUk(d,j)
t.restore()
$.T()
t=A.K()
t.sam(A.wq(new A.k(w/2,v*0.6),e.gaoW()*0.75,A.a([B.L,D.bjP],p),A.a([0.55,1],o),B.x,k,k,0))
d.av(new A.a0(0,0,0+w,0+v),t)},
aH(d){return d.c!==this.c||d.d!==this.d},
cBG(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.e1()
h.cV(3)
for(w=0;w<36;++w){v=h.ag()
u=h.ag()
t=Math.sin(e*(1.5+h.ag()*2)+w)
s=h.ag()
t=B.c.j(0.25+0.7*(0.5+0.5*t))
$.T()
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.r=t.gp(0)
d.O(new A.k(v*450,20+u*300),0.8+s*1.1,r)}q=B.h.F(e,17)/1.2
if(q<1){p=new A.k(60+q*220,70+q*90)
d.ah(p,p.aw(0,D.eD8),C.iP(B.c.j((1-q)*0.9),1.6))}for(v=e*0.035,u=e*9,t=x.v,o=0;o<3;++o){n=B.h.F(v+o*0.05,1)
s=-20+n*500
r=120+Math.sin(n*9+o)*14+o*12
m=Math.sin(u+o*2)
l=$.T()
k=A.a([],t)
l=new A.aG(l.r,B.ai,null,null,k)
m=r+m*4
k.push(new A.b0(s-6,m))
l.aa()
j=r-3
r=new A.cs(s-2,j,s,r)
k.push(r)
i=l.f
if(i!=null)r.ai(i)
l.aa()
s=new A.cs(s+2,j,s+6,m)
k.push(s)
r=l.f
if(r!=null)s.ai(r)
l.aa()
s=new A.as(B.U,B.T,B.W,B.X,B.V)
s.b=B.ab
s.c=1.6
s.r=D.bmA.gp(0)
s.d=B.bF
s.e=B.dM
d.ae(l,s)}},
bQJ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=0.75+0.25*Math.sin(e*9)*Math.sin(e*5.3)
for(w=e*0.12,v=0.78*g,u=0.7*g,t=0;t<3;++t){s=D.aCK[t]
r=s.a
q=s.c
p=r+q*0.1
o=s.b
n=s.d
m=o-n*0.38
l=A.bX(new A.k(p,m),n*0.74,q*0.5)
k=Aq.z_.j(v)
$.T()
j=new A.as(B.U,B.T,B.W,B.X,B.V)
j.r=k.gp(0)
d.c3(l,j)
q=A.bX(new A.k(p+0,m+n*0.1),n*0.4,q*0.28)
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=B.wu.j(u).gp(0)
d.c3(q,m)
for(q=r*0.01,n=o-n-s.e*0.9,i=0;i<5;++i){h=B.h.F(w+i/5+q,1)
p=Math.sin(h*6+i)
o=new A.as(B.U,B.T,B.W,B.X,B.V)
o.r=D.aje.j(0.16*(1-h)).gp(0)
d.O(new A.k(r+p*6+h*18,n-h*70),4+h*12,o)}}},
cK1(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
C.bEK(d,D.eD4,0.9,e,D.hSP,!1,!1,D.b4m,1,!1)
w=$.T().r
v=x.v
u=new A.aG(w,B.ai,g,g,A.a([],v))
u.E(new A.b0(52,470))
u.E(new A.aq(50,486))
u.E(new A.aq(66,486))
u.E(new A.aq(64,470))
u.E(new A.by())
t=A.K()
t.r=D.alb.gp(0)
d.ae(u,t)
C.bEK(d,D.eD6,0.95,e,D.hSD,!1,!1,D.b4n,1,!0)
t=new A.aG(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(417,510))
t.E(new A.cs(431,532,445,510))
t.E(new A.aq(441,548))
t.E(new A.cs(431,553,421,548))
t.E(new A.by())
u=A.K()
u.r=F.Gz.gp(0)
d.ae(t,u)
u=A.bX(D.eD5,8,28)
t=A.K()
t.r=D.bz6.gp(0)
d.c3(u,t)
C.bEK(d,new A.k(-30+B.h.F(e/26,1)*510,492),0.82,e,D.hSR,!0,!1,D.Yz,1,!1)
t=B.h.F(e/11,1)*3.141592653589793*2
s=150+Math.sin(t)*110
r=507+Math.cos(t)*7
q=Math.cos(t)>=0?1:-1
d.c3(A.bX(new A.k(s+q*16,r-6),16,11),C.iP(D.al2,1.8))
u=q<0
C.bEK(d,new A.k(s-q*6,r),0.62,e,D.hSU,!1,u,D.Yz,2.2,!1)
C.bEK(d,new A.k(s-q*32,r+4),0.58,e+1,D.hSL,!1,u,D.Yz,2.2,!1)
this.bWZ(d,D.eCK,e)
for(u=e*0.5,t=e*4,p=0;p<3;++p){o=88+p*17+Math.sin(u+p)*6
n=520+B.n.F(p,2)*6
m=Math.max(0,Math.sin(t+p*2))*4
l=A.bX(new A.k(o,n),8,11)
k=p===1
j=k?D.akZ:D.alF
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.r=j.gp(0)
d.c3(l,i)
l=k?D.akZ:D.alF
k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.r=l.gp(0)
d.O(new A.k(o+5,n+(-3+m)),2.6,k)
k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.b=B.ab
k.c=1
k.r=B.av.gp(0)
k.d=B.bF
k.e=B.dM
d.ah(new A.k(o+7.5,n+(-2+m)),new A.k(o+10,n+(-1.5+m)),k)
o+=-1
k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.b=B.ab
k.c=1
k.r=B.av.gp(0)
k.d=B.bF
k.e=B.dM
d.ah(new A.k(o,n+4),new A.k(o,n+8),k)}h=e<f.f
u=A.bX(D.aa3,15+Math.sin(e*2)*0.8,40)
t=A.K()
t.r=I.a_A.gp(0)
d.c3(u,t)
u=A.bX(D.aa3.X(0,new A.k(-14,h?-9:-2)),12,15)
t=A.K()
t.r=D.boP.gp(0)
d.c3(u,t)
t=new A.aG(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(130,592-(h?16:6)))
t.E(new A.aq(134,592-(h?22:9)))
t.E(new A.aq(138,592-(h?16:6)))
t.E(new A.by())
u=A.K()
u.r=D.bp0.gp(0)
d.ae(t,u)
u=D.aa3.X(0,new A.k(-17,h?-9:-2))
t=A.K()
t.r=B.ie.gp(0)
d.O(u,1.1,t)
v=new A.aG(w,B.ai,g,g,A.a([],v))
v.E(new A.b0(168,590))
w=Math.sin(e*8)
v.E(new A.cs(180,588+w*(h?6:0),178,595))
d.ae(v,C.iP(I.a_A,3.5))},
bWZ(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=Math.max(0,Math.sin(f*0.6))*9,k=e.X(0,new A.k(Math.sin(f*0.25)*10,0))
for(w=[-9,-4,6,11],v=w.length,u=k.a,t=k.b,s=t+3,r=f*2,q=t+16,p=0;p<v;++p){o=w[p]
n=Math.sin(r+o)
$.T()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.b=B.ab
m.c=2
m.r=D.a__.gp(0)
m.d=B.bF
m.e=B.dM
d.ah(new A.k(u+o,s),new A.k(u+(o+n*1.5),q),m)}w=A.bX(k,17,32)
v=$.T()
r=A.K()
r.r=D.Gx.gp(0)
d.c3(w,r)
r=A.bX(k.X(0,D.eCa),7,26)
w=A.ap(D.Gx,B.w,0.12)
w.toString
q=A.K()
q.r=w.gp(0)
d.c3(r,q)
v=new A.aG(v.r,B.ai,null,null,A.a([],x.v))
v.E(new A.b0(u+13,t-3))
v.E(new A.aq(u+22,t-8+l))
v.E(new A.aq(u+20,t+l-0.5))
v.E(new A.aq(u+12,s))
v.E(new A.by())
s=A.K()
s.r=D.Gx.gp(0)
d.ae(v,s)
s=A.bX(k.X(0,new A.k(24,-7+l)),9,12)
v=A.K()
v.r=D.Gx.gp(0)
d.c3(s,v)
v=-11+l
d.ah(k.X(0,new A.k(22,v)),k.X(0,new A.k(21,-17+l)),C.iP(D.a__,1.6))
d.ah(k.X(0,new A.k(26,v)),k.X(0,new A.k(28,-16+l)),C.iP(D.a__,1.6))
v=k.X(0,new A.k(26,-8+l))
s=A.K()
s.r=B.w.gp(0)
d.O(v,0.9,s)
d.ah(k.X(0,new A.k(26,-3+l)),k.X(0,new A.k(26,1+l)),C.iP(D.brS,1.4))
d.ah(k.X(0,D.eF5),k.X(0,new A.k(-19,-7+Math.sin(f*7)*2)),C.iP(D.Gx,2.4))},
bUi(a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
for(w=0;w<14;++w){v=w*3.141592653589793*2/14
u=Math.cos(v)
t=Math.sin(v)
if(Math.sin(v)<0){u=A.bX(new A.k(225+u*36,574+(t*13+6)),8,11)
$.T()
t=new A.as(B.U,B.T,B.W,B.X,B.V)
t.r=D.bxE.gp(0)
a6.c3(u,t)}}u=A.bX(D.aa5.X(0,B.cH),17,52)
$.T()
t=A.K()
t.r=D.bjn.gp(0)
a6.c3(u,t)
t=A.bX(D.aa5.X(0,B.cH),12,44)
u=D.bmZ.j(0.6+0.3*Math.sin(a7*6))
s=A.K()
s.r=u.gp(0)
a6.c3(t,s)
for(r=0;r<3;++r){v=D.dro[r]
u=225+Math.cos(v)*3
t=Math.cos(v)
s=Math.sin(v)
q=Math.cos(v)
p=Math.sin(v)
o=new A.as(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=7
o.r=D.GL.gp(0)
o.d=B.bF
o.e=B.dM
a6.ah(new A.k(u+t*24,579+s*4),new A.k(u-q*24,579-p*4),o)
o=Math.cos(v)
p=Math.sin(v)
q=Math.cos(v)
s=Math.sin(v)
t=D.C4.j(0.6)
n=new A.as(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=2
n.r=t.gp(0)
n.d=B.bF
n.e=B.dM
a6.ah(new A.k(u+o*24,579+(p*4-2)),new A.k(u-q*24,579-(s*4+2)),n)}m=46+80*a8.w
l=[D.fhi,D.fhU,D.fj5,D.fjp,D.fj3]
for(u=a7*8,t=a7*15,s=a7*3.3,q=x.v,k=0;k<3;++k){j=[1,0.72,0.42][k]
i=[D.buZ,D.bra,D.bx3][k]
for(p=l.length,o=k===0,n=1-k*0.15,r=0;r<p;++r){h=l[r]
g=h.b
f=h.c
e=m*g*j*(0.9+0.12*Math.sin(u+f)+0.06*Math.sin(t+f*2))
d=Math.sin(s+f)*5*(e/m)
a0=225+h.a*n
a1=(12+8*a8.w)*g*j
g=$.T()
f=A.a([],q)
a2=new A.aG(g.r,B.ai,null,null,f)
f.push(new A.b0(a0-a1,578))
a2.aa()
g=a0+d*0.6
a3=new A.i3(a0-a1*1.1,578-e*0.45,g-a1*0.2,578-e*0.7,a0+d,578-e)
f.push(a3)
a4=a2.f
if(a4!=null)a3.ai(a4)
a2.aa()
g=new A.i3(g+a1*0.3,578-e*0.65,a0+a1*1.15,578-e*0.4,a0+a1,578)
f.push(g)
a3=a2.f
if(a3!=null)g.ai(a3)
a2.aa()
g=new A.by()
f.push(g)
f=a2.f
if(f!=null)g.ai(f)
a2.aa()
g=new A.as(B.U,B.T,B.W,B.X,B.V)
g.r=i.j(o?0.9:0.95).gp(0)
a6.ae(a2,g)}}for(u=a7*1.5,w=0;w<22;++w){a5=B.h.F(a7*(0.35+B.n.F(w,5)*0.06)+w/22,1)
t=Math.sin(w*1.9+u)
s=a8.w
q=B.n.F(w,3)
p=G.alE.j((1-a5)*0.9)
$.T()
o=new A.as(B.U,B.T,B.W,B.X,B.V)
o.r=p.gp(0)
a6.O(new A.k(225+t*(10+a5*26),564-a5*(110+80*s)),1.2+q*0.6,o)}for(u=a7*0.1,t=574-m,w=0;w<6;++w){a5=B.h.F(u+w/6,1)
s=Math.sin(a5*5+w)
q=D.aje.j(0.1*(1-a5))
$.T()
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=q.gp(0)
a6.O(new A.k(225+s*16+a5*12,t-a5*120),7+a5*20,p)}},
bUk(d,e){var w,v,u,t,s,r,q,p,o,n
for(w=e*0.3,v=e*3,u=e*0.7,t=e*1.4,s=0;s<16;++s){r=B.h.F(s*83+Math.sin(w+s)*40+v,450)
q=420+B.n.F(s*37,300)+Math.sin(u+s*2)*26
p=Math.max(0,Math.sin(t+s*1.7))
o=D.bzh.j(0.18*p)
$.T()
n=new A.as(B.U,B.T,B.W,B.X,B.V)
n.r=o.gp(0)
d.O(new A.k(r,q),5,n)
n=new A.as(B.U,B.T,B.W,B.X,B.V)
n.r=D.bsG.j(0.9*p).gp(0)
d.O(new A.k(r,q),1.4,n)}},
c64(d,e){switch(d){case 0:return e.b?D.hSF:D.b3z
case 1:return e.b?D.hST:D.b3x
case 2:return D.b3w
case 3:return D.b3v
case 4:return D.b3y
default:return D.b3A}},
aE2(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
RY(d,e,f,g){var w,v=this,u=D.a7f[e],t=v.c64(e,g),s=new C.bq3(),r=f-g.e,q=f<g.f,p=g.r,o=g.c,n=(Math.sin(f*1.3+e*7.1)+Math.sin(f*2.1+e*3.7)*0.6+Math.sin(f*0.7+e*11.3)*0.4)/2,m=D.a7f[e],l=e===0
m=B.h.D(((l?D.aOs:D.aOy).a-m.a.a)/160,-1,1)*0.8+n*0.25
s.y=m
s.z=l?0.35:-0.3+n*0.2
m=s.e=m*0.55
s.Q=D.aab
s.as=D.EP
if(l){s.a=o?v.aE2(f,0):0
p=g.a
l=p===3&&g.d?0.7:0
w=p===4?0.8:0
s.b=0.3+l+w
s.c=p===2?0.5:0.1
s.f=n*0.05
if(o){s.r=Math.sin(f*4.2)*1.4
p=new A.k(46+Math.sin(f*3.1)*10,-64+Math.sin(f*4.3)*13)
s.as=p
s.Q=new A.k(-40+Math.sin(f*2.2+1)*4,-40+Math.sin(f*3.4)*6)}else p=D.EP
if(g.a===3&&!g.d)s.e=m+Math.sin(r*6)*0.35*Math.max(0,1-r/1.8)
if(q){s.a=0.5
s.b=1
p=f*9
s.Q=new A.k(-4-Math.max(0,Math.sin(p))*7,-58)
p=s.as=new A.k(4+Math.max(0,Math.sin(p))*7,-58)}if(!q)p=!(o&&p.b<-50)
else p=!1
s.at=p}else if(e===1){s.b=0.35
if(o)s.r=Math.sin(f*2.4+1)*1.6
if(q){s.b=1
s.a=0.35+0.35*Math.max(0,Math.sin(f*13))
s.d=0.7
p=f*8
s.Q=new A.k(-4-Math.max(0,Math.sin(p))*7,-56)
s.as=new A.k(4+Math.max(0,Math.sin(p))*7,-56)
s.x=Math.max(0,Math.sin(p))*3}else if(g.a===3&&!g.d){s.as=D.eCi
s.e=m+Math.sin(r*5)*0.2*Math.max(0,1-r/2)
s.b=-0.2}}else{s.b=0.3+0.1*Math.sin(f*0.5+e)
s.w=2+(o?Math.sin(f*1.6+e)*1.6:0)
if(o)s.r=Math.max(0,Math.sin(f*1.9+e*2))*2.2
if(g.a===2){s.c=0.6
s.w=4
if(e===2)s.as=D.eDF
if(e===4)s.as=new A.k(36,-128+Math.sin(f*5)*4)}if(q){s.b=1
s.a=0.45+0.4*Math.max(0,Math.sin(f*12+e))
s.d=0.5
p=Math.max(0,Math.sin(f*9+e*1.3))*9
s.x=p
m=Math.max(0,Math.sin(f*10+e))*8
p=-56-p*0.3
s.Q=new A.k(-3-m,p)
s.as=new A.k(3+m,p)}else if(f<p){s.a=0.55
s.b=-0.1
s.c=1
s.Q=D.eG1
s.as=D.aOL}if(e===2&&g.x!=null&&f<g.y){s.a=v.aE2(f,5)
s.b=0.4
s.as=new A.k(34+Math.sin(f*3)*6,-70+Math.sin(f*4)*8)}if(e===g.Q&&g.z!=null&&f<g.as){s.a=v.aE2(f,e*3)
s.b=0.5
s.c=0.4}}C.hEY(d,u.a,u.b*1.2,t,s,f,e,null)},
bHB(d,e,f){var w=new C.bUp(d),v=f.z
if(v!=null&&e<f.as)w.$2(f.Q,v)
v=f.x
if(v!=null&&e<f.y)w.$2(2,v)},
gd3(d){return this.c}}
C.agR.prototype={
a8(){return"_Stand."+this.b}}
C.aeR.prototype={}
C.lM.prototype={}
C.bT9.prototype={
bCf(d){var w,v,u,t,s=A.S(x.N,x.P)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s.n(0,t.a,t)}this.c!==$&&A.aW()
this.c=s},
GM(d){var w,v,u,t,s,r=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
if(s.d===u)r.push(s)}B.d.b_(r,new C.bTa())
return r},
asc(d){var w,v,u,t,s,r=d.e
if(r==null)w=null
else{v=this.c
v===$&&A.d()
w=v.h(0,r)}if(w!=null)return w
for(r=this.b,v=r.length,u=d.a,t=0;t<v;++t){s=r[t]
if(s.e===u)return s}return null},
aNU(d){var w,v,u,t,s,r,q,p=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=d.d,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
if(r.a!==u){q=r.d
q=q!=null&&q===t}else q=!1
if(q)p.push(r)}return p},
ani(d){var w,v,u=A.aT(x.N),t=d,s=0
for(;;){w=t.d
if(w!=null){v=this.c
v===$&&A.d()
v=v.h(0,w)!=null&&u.K(0,t.a)}else v=!1
if(!v)break
v=this.c
v===$&&A.d()
w=v.h(0,w)
w.toString;++s
t=w}return s},
gA5(){var w=this.b
if(w.length===0)return null
w=A.A(w,x.P)
B.d.b_(w,new C.bTb(this))
return B.d.gH(w)}}
C.av6.prototype={}
C.zQ.prototype={}
C.alP.prototype={
gCQ(d){var w
if(B.a.i(this.a).length!==0){w=this.b
w=new A.X(w,new C.bNW(),A.U(w).k("X<1>")).gI(0)>=2&&B.a.i(w[this.c]).length!==0}else w=!1
return w},
aj(){var w=this
return A.J(["q",w.a,"a",w.b,"c",w.c,"s",w.d],x.N,x.z)}}
C.Nf.prototype={
gaqc(d){var w,v,u,t,s=A.a([],x.b)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(t.gCQ(0))s.push(t)}return s},
aj(){var w,v,u,t,s,r,q=this.b,p=A.a([],x.Y)
for(w=this.c,v=w.length,u=x.N,t=x.z,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
p.push(A.J(["q",r.a,"a",r.b,"c",r.c,"s",r.d],u,t))}return A.J(["id",this.a,"title",q,"qs",p],u,t)},
d2P(){var w,v,u,t,s,r,q,p,o,n,m,l=A.a([],x.J)
for(w=this.gaqc(0),v=w.length,u=x.s,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
r=s.b
q=B.a.i(r[s.c])
p=A.a([],u)
for(o=r.length,n=0;n<r.length;r.length===o||(0,A.H)(r),++n){m=B.a.i(r[n])
if(m.length!==0)p.push(m)}l.push(new C.lM(B.a.i(s.a),p,B.d.cd(p,q),"The right answer is "+q+".","","creator",s.d))}return l}}
C.bbt.prototype={}
C.aaU.prototype={}
C.biQ.prototype={}
C.agP.prototype={}
C.al5.prototype={
S(){return new C.al6(B.bC,A.a([],x.cC),A.a([],x.e4),null,null)},
gd4(){return this.d}}
C.al6.prototype={
gNu(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFp(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gbbj(){var w,v=this,u=v.e
if(u===$){w=v.qm(v.gci5())
v.e!==$&&A.bE()
v.e=w
u=w}return u},
a1(){this.a3()
this.gbbj().fZ(0)},
t(){this.gbbj().t()
this.bwO()},
fZ(d){this.l(new C.bM2(this))},
ci6(d){var w=this,v=Math.min(0.05,(d.a-w.f.a)/1e6)
w.f=d
w.fR(0,v)
if(w.c!=null)w.l(new C.bLY())},
b9H(){var w,v,u,t=this,s=t.r
B.d.a6(s)
w=t.gNu()
v=w[t.x].b.length
for(u=0;u<v;++u)s.push(new C.biQ(u,(u+0.5)/v,w[t.x].b[u]))},
fR(d,e){var w,v,u,t,s,r,q,p,o,n,m=this
m.dx+=e
if(!m.ch||m.CW)return
w=m.cy
m.cy=w+(m.db-w)*Math.min(1,e*9)
for(w=m.w,v=w.length,u=e*1.4,t=0;t<v;++t){s=w[t]
s.a=s.a+s.c*e
s.b=s.b+s.d*e
s.f-=u}B.d.bq(w,new C.bM3())
w=m.fx
if(w>0){m.fx=w-e
for(w=m.r,v=w.length,t=0;t<v;++t)w[t].r+=e
if(m.fx<=0)m.c8O()
return}for(w=m.r,v=w.length,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){r=w[t]
if(r.e||r.f)continue
r.d=r.d+e/(9.5-Math.min(m.x,6)*0.6)
r.r+=e
u=r.a
q=r.b+Math.sin(m.dx*1.7+u)*0.012
p=r.d
if(p>=0.74&&p<=0.86&&Math.abs(q-m.cy)<0.12){r.e=!0
w=m.gNu()
if(u===w[m.x].c){v=++m.as
m.at=Math.max(m.at,v);++m.Q
o=100+B.h.R((1-r.d)*100)+20*Math.min(v-1,4)
m.z+=o
m.fy=o
m.go=m.dx
v=m.cy
m.id=v
m.atK(v,0.8,B.cV)
m.dy="Yes! "+w[m.x].d
m.fr=m.dx+2
m.fx=1.8}else{m.atK(m.cy,0.8,G.nr)
m.b_m("That was not it. "+w[m.x].d)}return}if(p>0.9){r.f=!0
m.atK(q,0.88,D.lA)
p=m.gNu()[m.x]
n=p.c
if(u===n){m.b_m("The right gourd fell! It was "+p.b[n]+".")
return}}}},
atK(d,e,f){var w,v,u,t=new A.e1()
t.cV(B.h.R(this.dx*1000))
for(w=this.w,v=0;v<14;++v){u=t.ag()*3.141592653589793*2
w.push(new C.agP(d,e,Math.cos(u)*0.25,-0.1-Math.abs(Math.sin(u))*0.35,f))}},
b_m(d){var w,v=this
v.as=0
w=--v.y
v.dy=d
v.fr=v.dx+2.4
v.fx=2.2
if(w<=0){v.fx=0
v.R5()}},
c8O(){var w=this
if(w.x+1>=w.gNu().length){w.R5()
return}++w.x
w.b9H()},
R5(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$R5=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.CW=!0
t=u.Q
s=u.gNu().length
r=C.bHA(t,u.at,s)
u.ax=r
if(u.c!=null)u.l(new C.bLW())
w=2
return A.b(C.C4(u.a.d,r),$async$R5)
case 2:u.ay=e
t=u.a
w=3
return A.b(C.C5(t.d,t.c.a,"catch",u.z),$async$R5)
case 3:u.cx=e
if(u.c!=null)u.l(new C.bLX())
return A.h(null,v)}})
return A.i($async$R5,v)},
C(d){var w,v=this,u=null
if(v.CW)w=v.ccB()
else w=v.ch?v.ccC():A.at(new A.C(B.eC,A.x(A.a([D.aZN,B.P,D.h6p,B.Y,D.hca,B.ee,C.uC("Play",v.gf7(v),B.cV,B.fP,D.fD)],x.p),B.m,u,B.e,B.O,0,B.p),u),u,u,u)
return new C.tS("Calabash Catch",w,B.fa,u)},
ccC(){var w,v,u,t,s=this,r=null,q=x.p,p=A.a([],q)
for(w=0;w<3;++w){v=w<s.y
u=v?B.hA:B.Im
p.push(A.W(u,v?B.aA:B.bV,r,r,r,22))}p.push(B.b7)
v=s.x
u=s.gNu()
p.push(A.c(""+(v+1)+"/"+u.length,r,r,r,r,r,r,D.aYo,r,r,r))
p.push(B.bc)
v=A.p(14)
p.push(A.r(r,A.c(""+s.z,r,r,r,r,r,r,B.ke,r,r,r),B.f,r,r,new A.q(B.bB,r,r,v,r,r,B.o),r,r,r,r,A3.CR,r,r,r))
p=A.B(p,B.m,r,B.e,B.j,0,r,r)
v=A.p(18)
t=A.M(B.cV,B.r,3)
return A.x(A.a([new A.C(D.bH9,p,r),A.r(r,A.c(u[s.x].a,r,r,r,r,r,r,D.fRP,B.K,r,r),B.f,r,r,new A.q(D.qE,r,t,v,r,r,B.o),r,r,r,B.ew,B.bg,r,r,1/0),B.ak,A.E(A.ch(new C.bM1(s)),1)],q),B.m,r,B.e,B.j,0,B.p)},
ccB(){var w=this,v=null,u=A.at(A.c(w.y<=0?"The gourds are all gone":"The basket is full!",v,v,v,v,v,v,B.ry,v,v,v),v,v,v),t=A.at(A.c(""+w.Q+" of "+w.gNu().length+" caught \xb7 "+w.z+" points",v,v,v,v,v,v,D.WW,v,v,v),v,v,v),s=w.ax,r=w.ay
if(r===0)r=s
return A.cj(A.a([D.bgP,u,t,B.aO,new C.IP(s,r,w.cx,v),B.aO,A.at(C.uC("Back to the games",new C.bLV(w),B.cV,B.jB,D.fD),v,v,v)],x.p),v,v,B.ag,v,v,B.ah,!1)}}
C.be_.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a5.a,a0=a5.b,a1=0+d,a2=$.T(),a3=A.K()
a3.sam(A.jL(B.J,new A.k(0,a0),D.d7D,G.aD1,B.x,e))
a4.av(new A.a0(0,0,a1,0+a0),a3)
a3=A.K()
a3.r=G.OL.gp(0)
a4.O(new A.k(d*0.82,a0*0.16),22,a3)
a3=x.v
w=A.a([],a3)
v=new A.aG(a2.r,B.ai,e,e,w)
a2=a0*0.7
v.E(new A.b0(0,a2))
for(u=0;u<=d;u+=6){t=new A.aq(u,a2+Math.sin(u/55)*10)
w.push(t)
s=v.f
if(s!=null)t.ai(s)
v.aa()}v.E(new A.aq(d,a0))
v.E(new A.aq(0,a0))
a2=$.T()
w=A.K()
w.r=D.bo1.gp(0)
a4.ae(v,w)
r=d*0.12
a2=new A.aG(a2.r,B.ai,e,e,A.a([],a3))
w=a0*0.86
a2.E(new A.b0(r-26,w))
t=a0*0.5
s=a0*0.34
a2.E(new A.cs(r-14,t,r-10,s))
a2.E(new A.aq(r+10,s))
a2.E(new A.cs(r+14,t,r+26,w))
a2.E(new A.by())
w=A.K()
w.r=D.aib.gp(0)
a4.ae(a2,w)
for(a2=a0*0.36,w=a0*0.24,t=a0*0.22,q=0;q<4;++q){p=D.cs7[q]
s=new A.as(B.U,B.T,B.W,B.X,B.V)
s.r=D.aib.gp(0)
s.c=7
s.d=B.bF
a4.ah(new A.k(r,a2),new A.k(r+p*46,w),s)
s=new A.as(B.U,B.T,B.W,B.X,B.V)
s.r=D.ahu.gp(0)
a4.O(new A.k(r+p*50,t),18,s)}a2=a0*0.88
w=A.K()
w.r=D.boZ.gp(0)
a4.av(new A.a0(0,a2,a1,a2+a0*0.12),w)
for(a1=a0*0.9,a2=a1-8,o=0;o<18;++o){w=d*o/17
t=new A.as(B.U,B.T,B.W,B.X,B.V)
t.r=D.ajT.gp(0)
t.c=2
a4.ah(new A.k(w,a1),new A.k(w+3,a2),t)}for(a1=this.b,a2=a1.r,w=a2.length,t=a4.c,s=a0*0.89,q=0;q<a2.length;a2.length===w||(0,A.H)(a2),++q){n=a2[q]
if(n.e)continue
m=n.a
u=(n.b+Math.sin(a1.dx*1.7+m)*0.012)*d
l=n.d
if(n.f){m=A.bX(new A.k(u,s),12,54)
$.T()
l=new A.as(B.U,B.T,B.W,B.X,B.V)
l.r=D.lA.j(0.6).gp(0)
a4.c3(m,l)
continue}m=Math.sin(a1.dx*2+m)
J.bq(t.save())
t.translate(u,l*a0)
t.rotate(m*0.1*180/3.141592653589793,0,0)
$.T()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=D.aiX.gp(0)
a4.O(D.eBy,14,m)
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=D.bu3.gp(0)
m.c=4
m.d=B.bF
a4.ah(D.eBz,D.eCG,m)
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.sam(new A.a6D(D.eEQ,46,D.dhd,B.vo,B.x,e,e,0))
a4.O(B.J,34,m)
m=A.bX(D.eEW,8,12)
l=new A.as(B.U,B.T,B.W,B.X,B.V)
l.r=B.c.j(0.35).gp(0)
a4.c3(m,l)
k=new A.j0(new A.eT(n.c,e,e,B.d3,e,e,e,e,e,e,D.fPD),B.K,B.cf,new A.kd(1),e,e,3,e,B.ch,e,B.cK)
k.ne(62)
m=k.b
l=Math.max(40,m.c+10)
m=m.a.c
j=A.bv(A.bX(B.cZ,m.gb2(m)+8,l),B.fR)
l=new A.as(B.U,B.T,B.W,B.X,B.V)
l.r=D.qE.gp(0)
a4.ap(j,l)
l=new A.as(B.U,B.T,B.W,B.X,B.V)
l.r=D.lA.gp(0)
l.b=B.ab
l.c=1.5
a4.ap(j,l)
l=k.b
m=l.c
l=l.a.c
k.a2(a4,new A.k(-m/2,4-l.gb2(l)/2))
t.restore()}i=a1.cy*d
a2=a1.dx
w=Math.sin(a2*4)
C.imE(a4,new A.k(i,a0*0.93),a0*0.3,a2,!0,Math.abs(a1.db-a1.cy)*40*Math.abs(Math.sin(a1.dx*18)),2,B.e3,(w+1)/2)
h=A.bX(new A.k(i,a0*0.8),a0*0.07,d*0.24)
a3=new A.aG($.T().r,B.ai,e,e,A.a([],a3))
w=h.a
a2=h.b
a3.E(new A.b0(w,a2))
t=h.c
a3.E(new A.aq(t,a2))
s=h.d
a3.E(new A.aq(t-8,s))
a3.E(new A.cs(h.gbA().a,s+8,w+8,s))
a3.E(new A.by())
m=A.K()
m.r=D.a_R.gp(0)
a4.ae(a3,m)
for(a3=t-w,o=1;o<6;++o){t=w+a3*o/6
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=D.C4.gp(0)
m.c=1.4
a4.ah(new A.k(t,a2),new A.k(t+(o-3)*2,s),m)}t=a2+(s-a2)*0.35
s=A.K()
s.r=G.nr.gp(0)
a4.av(new A.a0(w,t,w+a3,t+5),s)
w-=2
a2-=4
s=A.K()
s.r=D.bo7.gp(0)
a4.c3(new A.a0(w,a2,w+(a3+4),a2+8),s)
for(a2=a1.w,a3=a2.length,q=0;q<a2.length;a2.length===a3||(0,A.H)(a2),++q){g=a2[q]
w=g.a
t=g.b
s=g.f
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=g.e.j(B.h.D(s,0,1)).gp(0)
a4.O(new A.k(w*d,t*a0),3*s+1,m)}f=a1.dx-a1.go
if(f>=0&&f<1.2){a2=a1.fy
k=A.h6(e,B.cK,e,e,e,A.d_(e,e,e,e,e,e,e,e,e,A.o(e,e,B.cV.j(1-f/1.2),e,e,e,e,e,e,e,e,26,e,e,B.u,e,e,!0,e,e,e,e,e,I.Ag,e,e),"+"+a2),B.a8,B.cf,e,B.e0,B.ch)
k.f3()
k.a2(a4,new A.k(a1.id*d-k.b.c/2,a0*0.72-f*60))}},
aH(d){return!0}}
C.Rg.prototype={
C(d){var w=this,v=null,u=w.e,t=A.b4(v,v,v,new C.aCw(w.c,w.f,v),B.aw),s=A.p(10),r=A.M(B.bG,B.r,1.4)
return new A.a6(u+22,v,A.x(A.a([new A.a6(u,u,t,v),B.cU,A.r(v,A.c(w.d,v,1,B.a2,v,v,v,D.fIg,v,v,v),B.f,v,v,new A.q(B.c,v,r,s,v,v,B.o),v,v,v,v,B.nN,v,v,v)],x.p),B.m,v,B.e,B.O,0,B.p),v)},
ga_(d){return this.e}}
C.aCw.prototype={
a2(d,e){var w=e.ek(B.J),v=e.gdi(),u=this.c?0.8:0
return P.hlC(d,w,v*0.44,this.b,0,u)},
aH(d){return d.b!==this.b||d.c!==this.c}}
C.aAU.prototype={}
C.avH.prototype={
S(){return new C.avI(A.S(x.S,x.cq),null,null)},
gd4(){return this.d}}
C.avI.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hKq(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gaG7(){var w=this.z
return w===$?this.z=this.Y_(0):w},
gj8(){var w,v=this.Q
if(v===$){w=this.gkV()
w=w.length===0?0:w[0].c.length
v=this.Q=A.c8(w,-1,!1,x.S)}return v},
Y_(d){var w,v,u,t,s=this.gkV()
if(d>=s.length)return A.a([],x.f9)
w=s[d]
s=A.a([],x.f9)
for(v=w.c,u=w.d,t=0;t<v.length;++t)s.push(new C.aAU(v[t],u[t],t))
for(v=w.e,u=w.f,t=0;t<v.length;++t)s.push(new C.aAU(v[t],u[t],-1))
v=new A.e1()
v.cV(this.a.e*31+d)
B.d.eG(s,v)
return s},
t(){var w,v,u
for(w=this.as,w=new A.dv(w,w.r,w.e);w.A();){v=w.d
v.r.t()
v.r=null
u=v.eR$
u.b=!1
B.d.a6(u.a)
u=u.gp0()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}v.e9$.a.a6(0)
v.qY()}this.bxh()},
cSo(d,e){var w,v,u,t,s,r=this
if(d>=r.gj8().length||r.gj8()[d]!==-1||B.d.q(r.gj8(),e))return
w=r.gaG7()[e]
v=r.gkV()[r.e].a
if(w.c<0){++r.f;++r.y
r.l(new C.csa(r,e,w,v))
A.cG(B.me,new C.csb(r))
return}++r.r
u=A.bs(null,B.hN,null,1,null,r)
t=r.as
s=t.h(0,d)
if(s!=null)s.t()
t.n(0,d,u)
r.l(new C.csc(r,d,e,w,v))
u.cB(0)},
kP(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$kP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.e
n=t.gkV()
w=o+1>=n.length?3:4
break
case 3:s=B.d.cL(n,0,new C.csd())
o=t.r
n=t.f
o=Math.max(0,o*4-n)
r=o+(n===0?12:0)
t.l(new C.cse(t,r))
w=5
return A.b(C.C4(t.a.d,r),$async$kP)
case 5:t.x=f
o=t.a
w=6
return A.b(C.C5(o.d,o.c.a,"plant",Math.max(1,s*10-t.f*5)),$async$kP)
case 6:t.ch=f
if(t.c!=null)t.l(new C.csf())
w=1
break
case 4:for(o=t.as,n=new A.dv(o,o.r,o.e);n.A();){q=n.d
q.r.t()
q.r=null
p=q.eR$
p.b=!1
B.d.a6(p.a)
p=p.gp0()
if(p.a>0){p.b=p.c=p.d=p.e=null
p.a=0}q.e9$.a.a6(0)
q.qY()}o.a6(0)
t.l(new C.csg(t))
case 1:return A.h(u,v)}})
return A.i($async$kP,v)},
C(d){var w,v,u,t,s,r=this,q="Plant the Tree",p=null
if(r.ay){w=A.at(A.c(""+r.r+" branches grown",p,p,p,p,p,p,B.ry,p,p,p),p,p,p)
v=r.f
v=A.at(A.c(v===0?"Not one mistake!":""+v+" mistakes",p,p,p,p,p,p,D.WW,p,p,p),p,p,p)
u=r.w
t=r.x
if(t===0)t=u
return new C.tS(q,A.cj(A.a([D.ah1,w,v,B.aO,new C.IP(u,t,r.ch,p),B.aO,A.at(C.uC("Back to the games",new C.cs6(d),B.cV,B.jB,D.fD),p,p,p)],x.p),p,p,B.ag,p,p,B.ah,!1),B.fa,p)}w=r.gkV()
v=r.e
s=w[v]
return new C.tS(q,new A.C(B.ti,A.x(A.a([A.c("Round "+(v+1)+" of "+w.length+" \xb7 drag the children of "+s.a+" onto the branches",p,p,p,p,p,p,E.aYj,B.K,p,p),A.E(A.ch(new C.cs7(r,s)),1)],x.p),B.m,p,B.e,B.j,0,B.p),p),B.fa,p)}}
C.bdt.prototype={
a2(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.B,b2=a9.d,b3=new A.X(b2,new C.cSe(),A.U(b2).k("X<1>")).gI(0),b4=a9.b,b5=b4.X(0,B.Kt)
$.T()
w=A.K()
w.r=D.lB.j(0.18+0.1*b3).gp(0)
b6.O(b5,70+b3*10,w)
w=b7.a
b5=b7.b
v=b4.X(0,D.eBl)
u=A.K()
u.r=B.qF.j(0.5).gp(0)
u.c=10
u.d=B.bF
b6.ah(new A.k(w/2,b5*0.98),v,u)
for(v=a9.c,u=b4.a,b4=b4.b,t=b4+90,s=x.v,b4+=46,r=x.dc,q=x.Z,p=0;p<v.length;++p){o=v[p]
n=o.a+0
m=B.e6.aA(0,B.h.D(b2[p],0,1))
l=$.T().r
k=A.a([],s)
j=new A.aG(l,B.ai,b0,b0,k)
k.push(new A.b0(u,b4))
j.aa()
o=new A.cs((u+n)/2,t,n,o.b+-46)
k.push(o)
n=j.f
if(n!=null)o.ai(n)
j.aa()
if(m<1)for(o=new A.aG(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),i=new A.uZ(o,!1,n);i.A();){h=i.c
if(h===0||i.f)A.bf(A.jS(b1));--h
g=new A.C2(i,h)
f=0
for(;;){i.jY()
e=n[h].b
e===$&&A.d()
if(!(f<e.a.length()))break
i.jY()
e=n[h].b
e===$&&A.d()
e=Math.min(e.a.length(),f+7)
d=o.b
a0=A.a([],s)
$.T()
a1=new A.as(B.U,B.T,B.W,B.X,B.V)
a1.r=B.aX.gp(0)
a1.b=B.ab
a1.c=3
b6.ae(new A.aG(l,d,b0,new A.aY([g,f,e,!0]),a0),a1)
f+=14}}if(m>0)for(o=new A.aG(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),k=new A.uZ(o,!1,n),i=m>0.4,h=9-3*m,e=11*m,d=6*m;k.A();){a0=k.c
if(a0===0||k.f)A.bf(A.jS(b1));--a0
k.jY()
a1=n[a0].b
a1===$&&A.d()
a1=a1.a.length()
a2=o.b
a3=A.a([],s)
$.T()
a4=new A.as(B.U,B.T,B.W,B.X,B.V)
a4.r=D.H_.gp(0)
a4.b=B.ab
a4.c=h
a4.d=B.bF
b6.ae(new A.aG(l,a2,b0,new A.aY([new A.C2(k,a0),0,a1*m,!0]),a3),a4)
k.jY()
a4=n[a0].b
a4===$&&A.d()
a4=a4.a.length()
k.jY()
a5=n[a0].Wv(a4*m)
if(i)for(a0=a5.a,a1=a0.a,a0=a0.b,a6=0;a6<4;++a6){a7=a6*1.6+p
a2=A.bX(new A.k(a1+Math.cos(a7)*14,a0+Math.sin(a7)*10),d,e)
a3=new A.as(B.U,B.T,B.W,B.X,B.V)
a3.r=B.be.gp(0)
b6.c3(a2,a3)}}}if(a9.e)for(b2=b5*0.3,p=0;p<6;++p){a8=new A.j0(D.fHP,B.a8,B.cf,new A.kd(1),b0,b0,b0,b0,B.ch,b0,B.cK)
a8.f3()
a8.a2(b6,new A.k(w*(0.15+p*0.14),b2-B.n.F(p,3)*14))}},
aH(d){return!0}}
C.azF.prototype={
S(){return new C.azG(A.aT(x.S))},
gd4(){return this.d}}
C.azG.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hLi(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
a1(){this.a3()
this.b9P()},
t(){var w=this.ch
if(w!=null)w.a5(0)
this.a4()},
b9P(){var w=this.ch
if(w!=null)w.a5(0)
this.ch=A.dD(B.uN,new C.cH7(this))},
bqR(d){var w,v=this
if(v.as||v.z.q(0,d))return
w=v.gkV()[v.e]
if(w.e[d]===w.b)v.l(new C.cHf(v,Math.max(10,100-25*(v.f-1)-15*v.z.a)))
else{v.l(new C.cHg(v,d))
A.cG(B.jh,new C.cHh(v))}},
cXV(){var w=this
if(!w.as&&w.f<w.gkV()[w.e].d.length)w.l(new C.cHi(w))},
kP(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.e
q=t.gkV()
w=r+1>=q.length?3:4
break
case 3:r=t.ch
if(r!=null)r.a5(0)
r=t.w
q=r===q.length?15:0
s=r*6+q
t.l(new C.cHj(t,s))
w=5
return A.b(C.C4(t.a.d,s),$async$kP)
case 5:t.y=f
q=t.a
w=6
return A.b(C.C5(q.d,q.c.a,"who",t.r),$async$kP)
case 6:t.ax=f
if(t.c!=null)t.l(new C.cHk())
w=1
break
case 4:t.l(new C.cHl(t))
t.b9P()
case 1:return A.h(u,v)}})
return A.i($async$kP,v)},
C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="Who Am I?",a2=null
if(a0.at){w=A.at(A.c(""+a0.w+" of "+a0.gkV().length+" guessed",a2,a2,a2,a2,a2,a2,B.ry,a2,a2,a2),a2,a2,a2)
v=A.at(A.c(""+a0.r+" points",a2,a2,a2,a2,a2,a2,D.WW,a2,a2,a2),a2,a2,a2)
u=a0.x
t=a0.y
if(t===0)t=u
return new C.tS(a1,A.cj(A.a([D.bh1,w,v,B.aO,new C.IP(u,t,a0.ax,a2),B.aO,A.at(C.uC("Back to the games",new C.cH9(a3),B.cV,B.jB,D.fD),a2,a2,a2)],x.p),a2,a2,B.ag,a2,a2,B.ah,!1),B.fa,a2)}w=a0.as
s=w?0:Math.max(1,13-3.5*(a0.f-1))
r=w?0:Math.max(0.1,0.92-0.25*(a0.f-1))
w=a0.e
v=a0.gkV()
u=x.X
t=x.p
w=A.a([A.c("Person "+(w+1)+" of "+v.length,a2,a2,a2,a2,a2,a2,D.LV,B.K,a2,a2),B.Y,A.at(A.lB(new C.cHa(a0,r),a2,B.b4,B.hN,a2,a2,new A.bp(a2,s,u),x.i),a2,a2,a2),B.ay],t)
for(q=x.W,p=x.gW,o=0;n=a0.f,o<n;o=k){n=a0.e
m=new A.aL(16,16)
l=new A.az(B.cV,2,B.r,-1)
k=o+1
w.push(new A.rr(new A.bp(0,1,u),new C.cHb(),A.r(a2,new A.c1(B.aK,B.e,B.j,B.m,a2,B.p,a2,0,A.a([new A.qV(A.c(""+k,a2,a2,a2,a2,a2,a2,B.rx,a2,a2,a2),D.lA,a2,12,a2),B.ar,new A.bz(1,B.b6,A.c(v[n].d[o],a2,a2,a2,a2,a2,a2,D.fUi,a2,a2,a2),a2)],t),a2),B.f,a2,a2,new A.q(D.qE,a2,new A.bD(l,l,l,l),new A.bb(m,m,m,m),a2,a2,B.o),a2,a2,a2,B.cw,B.bg,a2,a2,a2),B.b4,B.jh,a2,new A.b7("clue-"+n+"-"+o,q),p))}if(!a0.as&&n<v[a0.e].d.length)w.push(A.at(A.bM(!1,D.hjS,a2,a2,!0,a2,a2,a2,a0.gcXU(),a2,a2),a2,a2,a2))
w.push(B.P)
if(a0.as){u=D.lB.j(0.2)
q=A.p(16)
p=A.M(D.lB,B.r,1)
n=a0.e
m=A.c("It is "+v[n].b+"!  +"+a0.ay,a2,a2,a2,a2,a2,a2,B.fS,a2,a2,a2)
v=n+1>=v.length?"See my result":"Next person"
w.push(A.r(a2,A.x(A.a([m,B.Y,C.uC(v,a0.gqH(a0),B.cV,B.ji,D.fD)],t),B.m,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(u,a2,p,q,a2,a2,B.o),a2,a2,a2,a2,B.bH,a2,a2,a2))}else{t=A.a([],t)
for(n=a0.z,o=0;m=a0.e,o<v[m].e.length;++o){j=a0.Q===o
i=j?1:0
h=n.q(0,o)?B.dq:B.cV.j(0.2)
g=new A.aL(16,16)
l=new A.az(n.q(0,o)?B.iE:B.cV,2,B.r,-1)
f=v[a0.e].e[o]
e=n.q(0,o)?B.bV:B.c
d=n.q(0,o)?B.xT:a2
t.push(new A.rr(new A.bp(0,i,u),new C.cHc(),A.ax(a2,A.r(a2,A.c(f,a2,a2,a2,a2,a2,a2,new A.I(!0,e,a2,a2,a2,a2,16,B.u,a2,a2,a2,a2,a2,a2,a2,a2,a2,d,a2,a2,a2,a2,a2,a2,a2,a2),B.K,a2,a2),B.f,a2,D.ag8,new A.q(h,a2,new A.bD(l,l,l,l),new A.bb(g,g,g,g),a2,a2,B.o),a2,a2,a2,a2,B.jz,a2,a2,a2),B.y,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cHd(a0,o),a2,a2,a2,a2,a2,a2,!1,B.a3),B.b4,B.md,a2,new A.b7("opt-"+m+"-"+o+"-"+j,q),p))}w.push(A.bY(B.hr,t,B.bp,a2,10,10))}return new C.tS(a1,A.cj(w,a2,a2,B.ao8,a2,a2,B.ah,!1),B.fa,a2)}}
C.aAE.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.aHS.prototype={
aY(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.agD.prototype={
arL(d){},
ash(){var w=this,v=w.qm(new C.f8e(w))
v.fZ(0)
w.MH$!==$&&A.aW()
w.MH$=v}}
C.aLK.prototype={
gbne(d){var w=this.c
return B.a.az(w,0,Math.min(this.d,w.length))},
WC(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.c=d
w.d=0
w.b=A.dD(E.a1q,new C.fiw(w))},
btd(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.d=w.c.length
w.a.$0()},
t(){var w=this.b
return w==null?null:w.a5(0)}}
C.an8.prototype={
S(){return new C.an9(new C.ani(),A.a([],x.t),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.an9.prototype={
gNs(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFp(w.c,10,w.e,!0)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.Nx(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqO(){var w=this.r
return w===$?this.r=new C.aLK(new C.bTW(this)):w},
gaqB(d){var w,v,u=A.a([],x.t)
for(w=this.w,v=0;v<w.length;++v)if(w[v]===this.gNs()[v].c)u.push(1)
return u.length},
gbmt(){var w=this.ghp(0)
return w.gA5()==null?"Elder":B.a.i(w.gA5().b)},
a1(){this.a3()
this.ash()},
t(){var w,v=this
v.gqO().t()
v.f.t()
w=v.MH$
w===$&&A.d()
w.t()
w=v.qu$
w.W$=$.aA()
w.V$=0
v.bwW()},
cMs(){var w=this
w.l(new C.bTT(w))
w.gqO().WC(w.gNs()[w.x].a)},
LT(d){var w,v=this,u=!0
if(v.Q)if(!v.as){u=v.gqO()
w=u.d
u=u.c
u=w<u.length||v.w.length>v.x}if(u)return
v.w.push(d)
u=v.qu$.a
v.ax=u
v.ay=u+1
v.l(new C.bTR())
A.cG(B.hN,new C.bTS(v))},
bqN(){var w=this.gaqB(0)/this.gNs().length*100
if(w>=90)return D.fdR
if(w>=75)return D.fby
if(w>=60)return D.f1z
if(w>=45)return D.f5c
return D.eWL},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.as)return n.cuM()
w=A.bT(0,new A.dS(A.b4(m,m,m,new C.bu8(n,n.qu$),B.aw),m),0,0,0)
if(!n.Q){v=D.qE.j(0.96)
u=A.p(20)
t=A.M(B.cV,B.r,3)
u=A.r(m,A.x(A.a([A.c("Elder "+n.gbmt()+" is your teacher. Ten questions about the family are written on the board. Answer each one; the marks come at the end.",m,m,m,m,m,m,D.aZg,B.K,m,m),B.Y,C.uC("Start the test",n.gCG(),B.cV,B.j4,D.fD)],x.p),B.m,m,B.e,B.O,0,B.p),B.f,m,m,new A.q(v,m,t,u,m,m,B.o),m,m,m,m,B.bH,m,m,m)
v=u}else{v=n.x
u=n.gNs()
v=A.c("Question "+(v+1)+" of "+u.length,m,m,m,m,m,m,D.aZi,m,m,m)
if(n.Q){t=n.gqO()
t=t.d<t.c.length}else t=!1
if(t)u=D.fAm
else{t=n.x
s=A.a([],x.p)
for(r=0;q=u[n.x].b,r<q.length;++r){p=new A.aL(10,10)
o=new A.az(D.C4,4,B.r,-1)
s.push(A.ax(m,A.r(m,A.c(q[r],m,m,m,m,m,m,D.fLs,B.K,m,m),B.f,m,D.ag8,new A.q(D.bjU,m,new A.bD(o,o,o,o),new A.bb(p,p,p,p),m,m,B.o),m,m,m,m,B.Pt,m,m,m),B.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.bTU(n,r),m,m,m,m,m,m,!1,B.a3))}u=A.bY(B.hr,s,B.bp,new A.b7("o"+t,x.W),8,8)}u=A.x(A.a([v,B.ak,A.qf(u,B.nD,A.ry(),B.b4,B.b4,A.a3S())],x.p),B.m,m,B.e,B.O,0,B.p)
v=u}return new C.tS("Village School",new A.an(B.a0,m,B.ac,B.t,A.a([w,A.ao(10,v,m,m,10,10,m,m)],x.p),m),B.fa,m)},
cuM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.bqN(),g=A.a([],x.t)
for(w=j.w,v=0;v<w.length;++v)if(w[v]!==j.gNs()[v].c)g.push(v)
u=A.p(22)
t=A.M(B.cV,B.r,4)
s=A.c(j.a.c.b,i,i,i,i,i,i,D.fPV,B.K,i,i)
r=A.c("Signed by Elder "+j.gbmt(),i,i,i,i,i,i,D.fOz,i,i,i)
q=x.p
p=A.a([A.c(h.a,i,i,i,i,i,i,D.fTF,i,i,i),D.eOd],q)
o=A.c(h.b,i,i,i,i,i,i,D.fVz,i,i,i)
n=j.gaqB(0)
m=j.gNs()
u=A.r(i,A.x(A.a([D.h5D,B.at,s,r,B.Y,new A.an(B.A,i,B.ac,B.t,p,i),o,B.ak,A.c(""+n+" of "+m.length+" right",i,i,i,i,i,i,D.ad7,i,i,i),B.P,D.avj],q),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(D.qE,i,t,u,i,i,B.o),i,i,i,i,B.f8,i,i,i)
t=j.y
s=j.z
if(s===0)s=t
s=A.a([u,B.ay,new C.IP(t,s,j.at,i)],q)
if(g.length!==0){u=A.a([B.aO,D.hkV,B.P],q)
for(t=g.length,l=0;l<g.length;g.length===t||(0,A.H)(g),++l){v=g[l]
r=new A.aL(14,14)
k=new A.az(B.bB,1,B.r,-1)
p=m[v]
u.push(A.r(i,A.x(A.a([A.c(p.a,i,i,i,i,i,i,B.ha,i,i,i),B.at,A.c("You said: "+p.b[w[v]],i,i,i,i,i,i,D.fR6,i,i,i),A.c(p.d,i,i,i,i,i,i,D.fTi,i,i,i)],q),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.dq,i,new A.bD(k,k,k,k),new A.bb(r,r,r,r),i,i,B.o),i,i,i,B.cw,B.bg,i,i,i))}B.d.u(s,u)}s.push(B.ay)
s.push(A.at(C.uC("Back to the games",new C.bTN(j),B.cV,B.jB,D.fD),i,i,i))
return new C.tS("Village School",A.cj(s,i,i,B.bR,i,i,B.ah,!1),B.fa,i)}}
C.bu8.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.b,d=e.qu$.a
a0.xK(e.f.Ne(a1))
w=C.hgG(a1)
v=a0.c
J.bq(v.save())
v.translate(w.a,w.b)
a0.bS(0,w.c)
if(e.Q){u=e.gqO()
t=u.d<u.c.length}else t=!1
for(s=0;s<2;++s){u=D.d1m[s]-6
$.T()
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.r=D.GL.gp(0)
a0.av(new A.a0(u,340,u+12,450),r)}u=A.bv(D.ab5.cs(10),B.i5)
$.T()
r=A.K()
r.r=D.C4.gp(0)
a0.ap(u,r)
r=A.bv(D.ab5,B.ip)
u=A.K()
u.sam(A.jL(new A.k(30,96),new A.k(420,346),D.dn6,f,B.x,f))
a0.ap(r,u)
q=new A.e1()
q.cV(2)
for(p=0;p<18;++p){u=q.ag()
r=q.ag()
o=q.ag()
o=A.bX(new A.k(30+u*390,96+r*250),8+q.ag()*14,30+o*60)
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.025).gp(0)
a0.c3(o,r)}u=A.K()
u.r=I.akK.gp(0)
a0.av(new A.a0(30,354,420,362),u)
u=A.K()
u.r=B.aQ.gp(0)
a0.av(D.frK,u)
u=A.K()
u.r=B.bO.gp(0)
a0.av(D.frO,u)
u=A.bv(D.frE,B.h9)
r=A.K()
r.r=D.a_R.gp(0)
a0.ap(u,r)
n=B.h.D((d-e.ax)/0.7,0,1)
if(e.Q){u=e.gqO().gbne(0)
m=A.h6(f,B.cK,f,7,f,A.d_(f,f,f,f,f,f,f,f,f,D.fXN,u+(t?"|":"")),B.a8,B.cf,f,B.e0,B.ch)
m.ne(346)
J.bq(v.save())
u=A.hB(D.ab5)
r=$.l9()
v.clipRect(u,r[1],!0)
u=n<1
if(u&&e.w.length>e.x)v.clipRect(A.hB(new A.a0(30+390*n,96,420,346)),r[1],!0)
m.a2(a0,new A.k(52,118))
v.restore()
if(n>0&&u){u=30+390*n-20
r=126+40*Math.sin(n*9)
r=A.bv(new A.a0(u,r,u+40,r+90),B.fR)
u=A.K()
u.r=D.bAb.gp(0)
a0.ap(r,u)}}else{m=A.h6(f,B.cK,f,f,f,D.fI1,B.K,B.cf,f,B.e0,B.ch)
m.ne(340)
m.a2(a0,new A.k(55,176))}if(t)for(u=d*1.2,r=d*3,p=0;p<8;++p){l=B.h.F(u+p/8,1)
o=B.n.F(e.gqO().d*9,310)
k=Math.sin(p+r)
j=new A.as(B.U,B.T,B.W,B.X,B.V)
j.r=B.c.j(0.7*(1-l)).gp(0)
a0.O(new A.k(70+o+k*6,166+l*70),1.6,j)}u=e.ghp(0).gA5()
i=(u==null?f:u.c)===D.oE?1:0
h=d<e.ay
g=A.a([new A.y(470,new C.f8f(d,a0,i,t,h,D.eCv)),new A.y(520,new C.f8g(a0,d,t)),new A.y(575,new C.f8h(a0,d,t)),new A.y(585,new C.f8i(this,a0,d,t)),new A.y(615,new C.f8j(this,t,a0,d,h))],x.E)
B.d.b_(g,new C.f8k())
for(s=0;s<5;++s)g[s].b.$0()
v.restore()},
ccD(d,e){var w,v,u,t,s,r,q,p=$.T(),o=A.a([],x.v),n=new A.aG(p.r,B.ai,null,null,o)
for(p=d.a,w=d.b,v=e*0.45,u=0;u<10;++u){t=-1.5707963267948966+u*3.141592653589793/5
s=(u&1)===0?e:v
r=p+Math.cos(t)*s
q=w+Math.sin(t)*s
if(u===0){r=new A.b0(r,q)
o.push(r)
q=n.f
if(q!=null)r.ai(q)
n.aa()}else{r=new A.aq(r,q)
o.push(r)
q=n.f
if(q!=null)r.ai(q)
n.aa()}}n.E(new A.by())
return n},
aH(d){return!1}}
C.an6.prototype={
S(){return new C.an7(new C.ani(),A.S(x.S,x.i),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.an7.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hKh(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gj8(){var w=this.z
return w===$?this.z=this.Gk(0):w},
gaMs(){var w,v,u,t,s=this,r=s.Q
if(r===$){w=A.a([],x.n)
v=0
for(;;){r=s.z
if(r===$){r=s.z=s.Gk(0)
u=r}else u=r
if(!(v<r.length))break
t=B.d.cd(u,v)
r=s.z
w.push(450*(t+0.5)/(r===$?s.z=s.Gk(0):r).length);++v}s.Q=w
r=w}return r},
Gk(d){var w,v,u,t,s=this.gkV()
if(d>=s.length)return A.a([],x.t)
w=s[d].d.length
s=J.eF(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=new A.e1()
u.cV(this.a.e+d*7)
B.d.eG(s,u)
if(w>1){u=A.a([],x.t)
for(v=0;v<w;++v)u.push(s[v]===v?1:0)
u=B.d.eK(u,new C.bTz())===w}else u=!1
if(u){t=s[0]
s[0]=s[1]
s[1]=t}return s},
a1(){this.a3()
this.ash()},
t(){var w,v=this
v.e.t()
w=v.MH$
w===$&&A.d()
w.t()
w=v.qu$
w.W$=$.aA()
w.V$=0
v.bwV()},
arL(d){var w,v,u,t,s,r=this,q=r.gj8().length
for(w=d*9,v=0;v<q;++v){u=r.z
t=B.d.cd(u===$?r.z=r.Gk(0):u,v)
s=r.gaMs()
s[v]=s[v]+(450*(t+0.5)/q-r.gaMs()[v])*Math.min(1,w)}},
d2k(d){var w,v=this
if(v.at||v.ay||d<0||d>=v.gj8().length)return
w=v.y
if(w===-1){v.l(new C.bTK(v,d))
return}if(w===d){v.l(new C.bTL(v))
return}v.l(new C.bTM(v,B.d.cd(v.gj8(),v.y),d,B.d.cd(v.gj8(),d)))},
cN8(d){var w,v,u,t,s=this
if(s.at||s.ay)return
w=A.a([],x.f7)
v=0
for(;;){u=s.z
if(!(v<(u===$?s.z=s.Gk(0):u).length))break
t=s.gkV()[s.f]
u=s.z
w.push(t.e[(u===$?s.z=s.Gk(0):u)[v]]===v);++v}s.l(new C.bTF(s,B.d.cD(w,new C.bTG())))},
kP(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.f
q=t.gkV().length
w=r+1>=q?3:4
break
case 3:r=t.r
q=r===q?15:0
s=r*10+q
t.l(new C.bTH(t,s))
w=5
return A.b(C.C4(t.a.d,s),$async$kP)
case 5:t.x=f
q=t.a
w=6
return A.b(C.C5(q.d,q.c.a,"lineup",t.r*10),$async$kP)
case 6:t.ch=f
if(t.c!=null)t.l(new C.bTI())
w=1
break
case 4:t.l(new C.bTJ(t))
case 1:return A.h(u,v)}})
return A.i($async$kP,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.ay){w=A.at(A.c(""+l.r+" of "+l.gkV().length+" lines right",k,k,k,k,k,k,B.ry,k,k,k),k,k,k)
v=l.w
u=l.x
if(u===0)u=v
return new C.tS("Line Up",A.cj(A.a([D.ah1,w,B.aO,new C.IP(v,u,l.ch,k),B.aO,A.at(C.uC("Back to the games",new C.bTB(d),B.cV,B.jB,D.fD),k,k,k)],x.p),k,k,B.ag,k,k,B.ah,!1),B.fa,k)}w=A.a([],x.t)
for(t=0;v=l.gkV(),t<v[l.f].d.length;++t)w.push(t)
B.d.b_(w,new C.bTC(l))
u=A.bT(0,A.ch(new C.bTD(l)),0,0,0)
s=l.f
r=A.c("Round "+(s+1)+" of "+v.length,k,k,k,k,k,k,D.aZi,k,k,k)
s=v[s]
q=x.p
s=A.ao(k,A.x(A.a([r,A.c(s.a,k,k,k,k,k,k,D.fQm,B.K,k,k),A.c(s.b,k,k,k,k,k,k,D.fSC,B.K,k,k)],q),B.m,k,B.e,B.j,0,B.p),k,k,12,12,4,k)
r=A.a([],q)
if(l.at){p=B.w.j(0.7)
o=A.p(16)
n=l.ax
m=A.M(n?D.lB:G.nr,B.r,2)
r.push(A.r(k,A.c(n?"Yes! That is the right line. The whole village cheers.":"Not quite. The right line is: "+new A.O(w,new C.bTE(l),x.cM).aJ(0,", then ")+".",k,k,k,k,k,k,D.fUF,k,k,k),B.f,k,k,new A.q(p,k,m,o,k,k,B.o),k,k,k,B.d7,B.bg,k,k,1/0))}if(!l.at)r.push(C.uC("That is my line!",l.gcN7(l),B.cV,B.fW,D.fD))
else{w=l.f+1>=v.length?"See my result":"Next family"
r.push(C.uC(w,l.gqH(l),B.cV,B.ji,D.fD))}return new C.tS("Line Up",new A.an(B.a0,k,B.ac,B.t,A.a([u,s,A.ao(12,A.x(r,B.m,k,B.e,B.O,0,B.p),k,k,12,12,k,k)],q),k),B.fa,k)}}
C.bkF.prototype={
a2(c7,c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=this.b,c6=c5.qu$.a
c7.xK(c5.e.Ne(c8))
w=C.hgG(c8)
v=c7.c
J.bq(v.save())
v.translate(w.a,w.b)
c7.bS(0,w.c)
u=c5.gj8().length
t=$.T().r
s=x.v
r=new A.aG(t,B.ai,c4,c4,A.a([],s))
r.E(new A.b0(10,470))
r.E(new A.cs(225,500,440,470))
q=A.K()
q.r=D.a_R.gp(0)
q.b=B.ab
q.c=4
c7.ae(r,q)
for(q=c6*3,p=0;p<12;++p){o=30+p*36
n=470+30*Math.sin(3.141592653589793*(o-10)/430)*0.95
m=Math.sin(q+p)
l=A.a([],s)
k=new A.aG(t,B.ai,c4,c4,l)
l.push(new A.b0(o,n))
k.aa()
m=new A.aq(o+16,n+6+m*3)
l.push(m)
j=k.f
if(j!=null)m.ai(j)
k.aa()
m=new A.aq(o,n+20)
l.push(m)
j=k.f
if(j!=null)m.ai(j)
k.aa()
m=new A.by()
l.push(m)
l=k.f
if(l!=null)m.ai(l)
k.aa()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=[B.cV,G.nr,D.lB,B.aI][B.n.F(p,4)].gp(0)
c7.ae(k,m)}this.b28(c7,"OLDEST",D.eDs,B.cV)
this.b28(c7,"YOUNGEST",D.eCW,B.be)
t=A.bv(D.fry,B.fR)
s=A.K()
s.r=D.GL.gp(0)
c7.ap(t,s)
s=A.bv(D.frx,B.ip)
t=A.K()
t.r=D.C4.gp(0)
c7.ap(s,t)
i=c6<c5.CW
h=c6<c5.cx
g=u>=5?0.92:1.12
t=A.a([],x.t)
for(f=0;f<u;++f)t.push(f)
B.d.b_(t,new C.dtp())
for(s=t.length,q=440/u-8,m=c6*10,l=!i,k=c5.as,j=c6*9,e=c6*8,d=c6*12,a0=0;a0<t.length;t.length===s||(0,A.H)(t),++a0){f=t[a0]
a1=c5.z
a2=B.d.cd(a1===$?c5.z=c5.Gk(0):a1,f)
o=c5.gaMs()[f]
a3=c5.y===f
a4=a3?Math.abs(Math.sin(j))*10:0
a5=k.h(0,f)
if(a5!=null&&c6<a5)a4+=Math.sin((1-(a5-c6)/0.5)*3.141592653589793)*14
a6=c5.at&&c5.gkV()[c5.f].e[f]===a2
a7=c5.at&&!c5.ax&&!a6
a8=c5.gkV()
a9=a8[c5.f].c
b0=a9.length>f?a9[f]:f
if(l)b1=c5.at&&a6
else b1=!0
b2=Math.max(0,Math.sin(m+f))
if(a3){$.T()
a9=new A.as(B.U,B.T,B.W,B.X,B.V)
a9.r=B.cV.j(0.22+0.1*Math.sin(e)).gp(0)
c7.O(new A.k(o,520),54,a9)}a9=D.drc[B.n.F(b0,6)]
if(b1)b3=1
else b3=a7?-0.4:0.35
if(b1)b4=0.4+0.4*b2
else b4=h&&a7?0.5:0
if(h&&a7)b5=1
else b5=a3?0.6:0
b6=b1?0.5:0
b7=a7?Math.sin(d)*0.5:0
b8=b1?a4+b2*8:a4
if(b1)b9=new A.k(-3-b2*8,-56)
else b9=a3?D.eFz:c4
if(b1)c0=new A.k(3+b2*8,-56)
else if(h&&a7)c0=D.aOL
else c0=a3?new A.k(30,-104+Math.sin(e)*5):c4
C.Tc(c7,new A.k(o,612),b8,b5,(225-o)/225*0.5,-0.3,b9,c0,D.Kw,a9,b4,0,g,b3,b6,c6,b7)
a8=a8[c5.f].d[f]
c1=new A.j0(new A.eT(a8,c4,c4,B.d3,c4,c4,c4,c4,c4,c4,D.fO3),B.a8,B.cf,new A.kd(1),"\u2026",c4,1,c4,B.ch,c4,B.cK)
c1.ne(q)
c2=A.bv(A.bX(new A.k(o,650),24,c1.b.c+16),B.fR)
$.T()
a8=new A.as(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=B.ix
else a9=a7?B.t5:D.qE
a8.r=a9.gp(0)
c7.ap(c2,a8)
a8=new A.as(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=D.lB
else a9=a7?G.nr:D.lA
a8.r=a9.gp(0)
a8.b=B.ab
a8.c=2
c7.ap(c2,a8)
a8=c1.b
a9=a8.c
a8=a8.a.c
c1.a2(c7,new A.k(o-a9/2,650-a8.gb2(a8)/2))
c3=new A.j0(new A.eT(""+(a2+1),c4,c4,B.d3,c4,c4,c4,c4,c4,c4,D.fOn),B.a8,B.cf,new A.kd(1),c4,c4,c4,c4,B.ch,c4,B.cK)
c3.f3()
c3.a2(c7,new A.k(o-c3.b.c/2,668))}if(i)for(c5=c6*2,t=c6*120,s=c6*4,p=0;p<26;++p){o=B.h.F(p*53+Math.sin(c5+p)*20,450)
q=B.h.F(t+p*37,420)
J.bq(v.save())
v.translate(o,140+q)
v.rotate((s+p)*180/3.141592653589793,0,0)
q=A.bX(B.J,4,8)
$.T()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=[B.cV,G.nr,D.lB,B.aI,B.c][B.n.F(p,5)].gp(0)
c7.av(q,m)
v.restore()}v.restore()},
b28(d,e,f,g){var w,v,u=null,t=A.h6(u,B.cK,u,u,u,A.d_(u,u,u,u,u,u,u,u,u,A.o(u,u,g,u,u,u,u,u,u,u,u,13,u,u,B.u,u,u,!0,u,2,u,u,u,I.Ag,u,u),e),B.a8,B.cf,u,B.e0,B.ch)
t.f3()
w=t.b
v=w.c
w=w.a.c
t.a2(d,f.aw(0,new A.k(v/2,w.gb2(w)/2)))},
aH(d){return!1}}
C.a2X.prototype={
a8(){return"_Trip."+this.b}}
C.an2.prototype={
S(){return new C.an3(D.YH,new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.an3.prototype={
gEh(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFp(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.Nx(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqO(){var w=this.f
return w===$?this.f=new C.aLK(new C.bTl(this)):w},
gUw(){var w=this.ghp(0)
return w.gA5()==null?"Grandma":B.a.i(w.gA5().b)},
a1(){this.a3()
this.ash()},
t(){var w,v=this
v.gqO().t()
w=v.MH$
w===$&&A.d()
w.t()
w=v.qu$
w.W$=$.aA()
w.V$=0
v.bwU()},
arL(d){var w,v,u,t=this
if(t.r!==D.aeR)return
w=B.dO.aA(0,B.h.D((t.cy+=d)/t.db,0,1))
v=t.cx
t.CW=v+520*w
if(t.cy>=t.db){t.CW=v+520
v=t.w
u=t.gEh()
if(v+1>=u.length){t.r=D.aeS
t.Xw()}else{++t.w
t.ay=!1
t.r=D.YI
t.gqO().WC(u[t.w].a)}if(t.c!=null)t.l(new C.bTj())}},
Xw(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$Xw=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.gqO().WC("Karibu! Welcome home, my child. You answered every stop, and the whole family is proud of you. Come, sit, the food is ready.")
t=u.x
s=u.gEh().length
r=C.bHA(t,u.z,s)
u.as=r
w=2
return A.b(C.C4(u.a.d,r),$async$Xw)
case 2:u.at=e
s=u.a
w=3
return A.b(C.C5(s.d,s.c.a,"journey",u.x*10),$async$Xw)
case 3:u.ch=e
if(u.c!=null)u.l(new C.bTd())
return A.h(null,v)}})
return A.i($async$Xw,v)},
bs5(){this.aVf()},
aVf(){var w=this
w.cx=w.CW
w.cy=0
w.db=w.ay?3.4:2.6
w.r=D.aeR
if(w.c!=null)w.l(new C.bTe())},
LT(d){var w,v,u,t,s=this
if(s.r!==D.YI)return
w=s.gEh()
v=d===w[s.w].c
if(v){++s.x
u=++s.y
s.z=Math.max(s.z,u)}else{s.y=0
s.ay=!0}s.l(new C.bTi(s,d,v))
u=s.gqO()
t=s.w
u.WC(v?"Hongera! "+w[t].d+" Beep beep, off you go!":"Pole, the tyre is flat! Listen: "+w[t].d+" We will limp on slowly.")},
cSn(){if(this.r!==D.BB)return
this.aVf()},
C(d){var w,v,u,t=this,s=null,r=A.bT(0,new A.dS(A.b4(s,s,s,new C.bk4(t,t.qu$),B.aw),s),0,0,0),q=x.p,p=A.a([],q)
for(w=0;w<=t.gEh().length;++w){v=t.w
if(w<v||t.r===D.aeS)v=B.cV
else v=w===v?B.c:B.aX
u=new A.aL(4,4)
p.push(new A.bz(1,B.b6,A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,B.x_,s,s,s,s),s))}p.push(B.b9)
p.push(D.h7d)
return new C.tS("Safari Journey",new A.an(B.a0,s,B.ac,B.t,A.a([r,A.ao(s,A.B(p,B.m,s,B.e,B.j,0,s,s),s,s,12,12,2,s),A.ao(10,t.cmy(),s,s,10,10,s,s)],q),s),B.fa,s)},
cmy(){var w,v,u,t,s,r,q,p,o=this,n=null,m=new C.bTh(o),l=D.qE.j(0.96),k=A.p(22),j=A.M(B.cV,B.r,3)
switch(o.r.a){case 0:w=A.x(A.a([A.c("A long drive to the village of Elder "+o.gUw()+". At every stop a villager asks you something about the family. Answer well and the bus flies. Get it wrong and a tyre goes flat!",n,n,n,n,n,n,D.aZg,B.K,n,n),B.Y,C.uC("Start the journey",o.gbs4(),B.cV,D.bUV,D.fD)],x.p),B.m,n,B.e,B.O,0,B.p)
break
case 3:w=D.bgz
break
case 1:w=o.w
v=o.gEh()
w=m.$1("Stop "+(w+1)+" of "+v.length+" \xb7 a villager asks")
u=x.p
t=A.a([],u)
for(s=0;r=v[o.w].b,s<r.length;++s){q=new A.aL(14,14)
p=new A.az(D.lA,2.5,B.r,-1)
t.push(A.ax(n,A.r(n,A.c(r[s],n,n,n,n,n,n,D.aYz,B.K,n,n),B.f,n,D.agg,new A.q(D.alZ,n,new A.bD(p,p,p,p),new A.bb(q,q,q,q),n,n,B.o),n,n,n,n,B.wW,n,n,n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.bTf(o,s),n,n,n,n,n,n,!1,B.a3))}w=A.x(A.a([w,B.P,A.bY(B.bE,t,B.bp,n,8,8)],u),B.B,n,B.e,B.O,0,B.p)
break
case 2:w=m.$1(o.ax?"The villager cheers":"A flat tyre!")
v=o.w+1>=o.gEh().length?"Drive home":"Drive on"
v=A.x(A.a([w,B.P,new A.bJ(B.a9,n,n,C.uC(v,o.gcSm(),B.cV,B.ji,D.fD),n)],x.p),B.B,n,B.e,B.O,0,B.p)
w=v
break
case 4:w=A.a([m.$1("Elder "+o.gUw()),B.P,A.c(""+o.x+" of "+o.gEh().length+" right  \xb7  +"+o.as+" \u2b50",n,n,n,n,n,n,D.aYT,n,n,n)],x.p)
v=o.at
if(v>0){v=C.aRN(v)
u=C.aRN(o.at)
t=o.at
r=o.ch?" \xb7 \ud83c\udfc6 new record!":""
w.push(A.c(v.b+" "+u.a+" \xb7 "+t+" stars"+r,n,n,n,n,n,n,D.ad7,n,n,n))}w.push(B.P)
w.push(A.at(C.uC("Back to the games",new C.bTg(o),B.cV,B.jB,D.fD),n,n,n))
w=A.x(w,B.B,n,B.e,B.O,0,B.p)
break
default:w=n}return A.r(n,w,B.f,n,n,new A.q(l,n,j,k,D.aFN,n,B.o),n,n,n,n,B.bg,n,n,n)}}
C.bk4.prototype={
a2(d3,d4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=this.b,c5=c4.qu$.a,c6=d4.a,c7=d4.b,c8=c4.CW,c9=c4.gEh(),d0=B.h.D(c8/(520*(c9.length+1)),0,1),d1=c4.r===D.aeR,d2=c7*0.5
c8=A.ap(D.blr,D.bwp,d0)
c8.toString
w=A.ap(D.a_1,G.ajt,d0)
w.toString
v=A.ap(B.uu,D.buL,d0)
v.toString
$.T()
u=A.K()
t=x.O
u.sam(A.jL(B.J,new A.k(0,d2),A.a([c8,w,v],t),G.a5G,B.x,c3))
d3.av(new A.a0(0,0,0+c6,0+c7),u)
s=new A.k(c6*(0.15+0.7*d0),d2*(0.28+0.45*d0*d0))
u=A.K()
u.sam(A.wq(s,60,A.a([D.bv9,B.L],t),c3,B.x,c3,c3,0))
d3.O(s,60,u)
u=A.K()
u.r=B.Gw.gp(0)
d3.O(s,22,u)
for(c8=c5*4,w=c6+240,v=c7*0.06,r=0;r<5;++r){q=B.h.F(r*190-c4.CW*0.06-c8,w)-120
p=v+B.n.F(r,3)*22
for(o=0;o<4;++o){n=D.dI8[o]
$.T()
u=new A.as(B.U,B.T,B.W,B.X,B.V)
u.r=B.c.j(0.75).gp(0)
d3.O(new A.k(q+n.a,p+n.b),18,u)}}for(w=d0*0.7,v=d2+4,u=d2-16,m=x.v,l=0;l<2;++l){k=$.T()
j=A.a([],m)
i=new A.aG(k.r,B.ai,c3,c3,j)
j.push(new A.b0(0,v))
i.aa()
for(k=u-l*12,h=0.12+l*0.1,g=70+l*30,f=14-l*3,q=0;q<=c6;q+=6){e=new A.aq(q,k+Math.sin((q+c4.CW*h)/g)*f)
j.push(e)
d=i.f
if(d!=null)e.ai(d)
i.aa()}k=new A.aq(c6,v)
j.push(k)
j=i.f
if(j!=null)k.ai(j)
i.aa()
$.T()
k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.r=A.ap(l===0?D.bjX:D.bzy,D.bp6,w).gp(0)
d3.ae(i,k)}for(w=d2+2,r=0;r<8;++r)this.ccE(d3,new A.k(B.h.F(B.h.F(r*300-c4.CW*0.5,2400)+2400,2400)-150,w),(r&1)===0,d0)
$.T()
w=A.K()
v=A.ap(D.al2,D.H_,d0)
v.toString
w.sam(A.jL(new A.k(0,d2),new A.k(0,c7),A.a([v,D.bvb],t),c3,B.x,c3))
d3.av(new A.a0(0,d2,c6,c7),w)
a0=c7*0.56
a1=c7*0.66
w=A.K()
w.r=D.bom.gp(0)
d3.av(new A.a0(0,a0,c6,a1),w)
w=A.K()
w.r=D.bza.gp(0)
d3.av(new A.a0(0,a0-3,c6,a0),w)
for(q=-B.h.F(c4.CW,70),w=(a0+a1)/2-2,v=w+4;q<c6;q+=70){u=new A.as(B.U,B.T,B.W,B.X,B.V)
u.r=I.NS.gp(0)
d3.av(new A.a0(q,w,q+36,v),u)}for(w=a0-6,v=w-36,u=v+36,t=w-34,k=c6*0.62,j=c6+160,h=c5*3,g=c5*6,f=w+40,e=w-20,d=e+20,a2=w-56,a3=a2+56,a4=w-66,a5=a4+20,a6=w-72,r=0;a7=c9.length,r<=a7;r=a8){a8=r+1
q=k+a8*520-c4.CW
if(q<-160||q>j)continue
a7=r===a7
a9=q+40
b0=a9-26
b1=$.T()
b2=new A.as(B.U,B.T,B.W,B.X,B.V)
b2.r=D.bjB.gp(0)
d3.av(new A.a0(b0,v,b0+52,u),b2)
b2=A.a([],m)
b1=new A.aG(b1.r,B.ai,c3,c3,b2)
b2.push(new A.b0(a9-36,t))
b1.aa()
b0=new A.aq(a9,a6)
b2.push(b0)
b3=b1.f
if(b3!=null)b0.ai(b3)
b1.aa()
b0=new A.aq(a9+36,t)
b2.push(b0)
b3=b1.f
if(b3!=null)b0.ai(b3)
b1.aa()
b0=new A.by()
b2.push(b0)
b2=b1.f
if(b2!=null)b0.ai(b2)
b1.aa()
b0=new A.as(B.U,B.T,B.W,B.X,B.V)
b0.r=D.bxc.gp(0)
d3.ae(b1,b0)
b0=a9-6
b1=new A.as(B.U,B.T,B.W,B.X,B.V)
b1.r=D.fD.gp(0)
d3.av(new A.a0(b0,e,b0+12,d),b1)
b4=q-36
b1=b4-2
b0=new A.as(B.U,B.T,B.W,B.X,B.V)
b0.r=D.GL.gp(0)
d3.av(new A.a0(b1,a2,b1+4,a3),b0)
b0=b4-30
b5=A.bv(new A.a0(b0,a4,b0+60,a5),B.kb)
b0=new A.as(B.U,B.T,B.W,B.X,B.V)
b0.r=D.bAJ.gp(0)
d3.ap(b5,b0)
b0=new A.as(B.U,B.T,B.W,B.X,B.V)
b0.r=D.C4.gp(0)
b0.b=B.ab
b0.c=2
d3.ap(b5,b0)
b6=a7?"HOME":"STOP "+a8
b7=new A.j0(new A.eT(b6,c3,c3,B.d3,c3,c3,c3,c3,c3,c3,D.fMx),B.a8,B.cf,new A.kd(1),c3,c3,c3,c3,B.ch,c3,B.cK)
b7.f3()
b0=b7.b
b1=b0.c
b0=b0.a.c
b7.a2(d3,new A.k(b4-b1/2,a2-b0.gb2(b0)/2))
if(a7)b8=c4.r===D.aeS
else if(r===c4.w){b0=c4.r
b0=b0===D.YI||b0===D.BB
b8=b0}else b8=!1
if(a7){b0=c4.ghp(0).gA5()
b9=(b0==null?c3:b0.c)===D.oE?1:0}else b9=[0,3,6,7,2,1,4,5][B.n.F(r,8)]
b0=c4.gqO()
c0=b0.d<b0.c.length&&b8
c1=b8&&c4.r===D.BB
b0=c0?C.hGy(c5,r):0
if(c1)b1=c4.ax?1:-0.3
else b1=a7&&b8?1:0.4
b2=b8&&c4.r===D.YI?0.4:0
b3=c1&&c4.ax?0.5:0
if(a7&&b8)a7=new A.k(40,-110+Math.sin(g)*10)
else a7=c0?new A.k(44+Math.sin(h)*8,-66+Math.sin(c8)*10):c3
C.Tc(d3,new A.k(q+4,f),0,b2,-0.8,-0.2,c3,a7,new A.k(q-200,w),b9,b0,0,0.85,b1,b3,c5+r,-0.3)}c9=c6*0.28
this.bIX(d3,new A.k(c9,a1-6),c5,d1,d4)
if(d1)for(w=c5*1.6,v=c9-90,u=a1-10,r=0;r<7;++r){c2=B.h.F(w+r/7,1)
$.T()
t=new A.as(B.U,B.T,B.W,B.X,B.V)
t.r=D.byB.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v-c2*70,u-c2*18),6+c2*16,t)}if(c4.ay&&c4.r!==D.YH)for(w=c5*1.2,v=c9+62,u=a1-40,r=0;r<5;++r){c2=B.h.F(w+r/5,1)
t=Math.sin(r+c8)
$.T()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v+t*5,u-c2*50),4+c2*10,m)}if(c4.r===D.BB&&c4.ax){b7=A.h6(c3,B.cK,c3,c3,c3,A.d_(c3,c3,c3,c3,c3,c3,c3,c3,c3,A.o(c3,c3,B.cV,c3,c3,c3,c3,c3,c3,c3,c3,24,c3,c3,B.u,c3,c3,!0,c3,c3,c3,c3,c3,Aa.Jr,c3,c3),"BEEP BEEP!"),B.a8,B.cf,c3,B.e0,B.ch)
b7.f3()
b7.a2(d3,new A.k(c9-b7.b.c/2+40,a0-96-Math.abs(Math.sin(c5*9))*6))}},
ccE(d,e,f,g){var w,v,u,t,s,r,q,p,o=A.ap(D.buE,D.bnF,g)
o.toString
if(f){w=new A.aG($.T().r,B.ai,null,null,A.a([],x.v))
v=e.a
u=e.b
w.E(new A.b0(v-16,u))
t=u-36
s=u-56
w.E(new A.cs(v-9,t,v-7,s))
w.E(new A.aq(v+7,s))
w.E(new A.cs(v+9,t,v+16,u))
w.E(new A.by())
t=A.K()
t.r=D.a0m.gp(0)
d.ae(w,t)
for(w=v+0,t=u+-54,s=u+-72,u+=-76,r=0;r<4;++r){q=D.d5A[r]
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=D.a0m.gp(0)
p.c=4
p.d=B.bF
d.ah(new A.k(w,t),new A.k(v+q*24,s),p)
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=o.gp(0)
d.O(new A.k(v+q*26,u),10,p)}}else{w=e.X(0,D.eFw)
$.T()
v=A.K()
v.r=D.bjD.gp(0)
v.c=4
d.ah(e,w,v)
v=A.bX(e.X(0,D.eFx),16,60)
w=A.K()
w.r=o.gp(0)
d.c3(v,w)}},
bIX(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5?Math.sin(a4*22)*1.6:Math.sin(a4*2)*0.4,d=this.b,a0=d.ay&&d.r!==D.YH?0.045:0,a1=a2.c
J.bq(a1.save())
a1.translate(a3.a,a3.b+e)
a2.jM(0,a0)
for(w=0;w<2;++w){v=D.dzD[w]
u=d.ay&&d.r!==D.YH&&v>0
J.bq(a1.save())
a1.translate(v,-4+(u?4:0))
t=u?15:18
$.T()
s=new A.as(B.U,B.T,B.W,B.X,B.V)
s.r=D.bzq.gp(0)
a2.O(B.J,t,s)
a1.rotate(d.CW/18*180/3.141592653589793,0,0)
s=new A.as(B.U,B.T,B.W,B.X,B.V)
s.r=D.brg.gp(0)
a2.O(B.J,9,s)
for(r=0;r<4;++r){t=r*3.141592653589793/2
s=Math.cos(t)
t=Math.sin(t)
q=new A.as(B.U,B.T,B.W,B.X,B.V)
q.r=B.bq.gp(0)
q.c=2
a2.ah(B.J,new A.k(s*9,t*9),q)}a1.restore()}p=A.rf(D.frX,B.fR,B.fR,B.hV,B.hD)
$.T()
t=A.K()
t.sam(A.jL(D.eBB,B.a9Z,D.doy,G.a5G,B.x,f))
a2.ap(p,t)
for(o=0;o<20;++o){t=-100+o*10
s=new A.as(B.U,B.T,B.W,B.X,B.V)
s.r=D.di1[B.n.F(o,4)].gp(0)
a2.av(new A.a0(t,-26,t+10,-19),s)}n=d.r===D.BB&&d.ax
m=[2,3,4,5]
for(t=a4*10,o=0;o<4;++o){s=-88+o*38
q=s+32
l=new A.a0(s,-66,q,-36)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(l,B.p0)),$.my(),!0)
k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.r=D.a_1.gp(0)
a2.av(l,k)
k=m[o]
j=n?1:0.35
i=n?0.5:0
h=d.ay&&d.r===D.BB?1:0
g=n?Math.max(0,Math.sin(t+o))*6:0
C.Tc(a2,new A.k(s+(q-s)/2,-10),g,h,0.5,-0.2,f,f,D.aOC,k,i,0,0.4,j,0,a4,0)
a1.restore()
j=A.bv(l,B.p0)
i=new A.as(B.U,B.T,B.W,B.X,B.V)
i.r=D.am0.gp(0)
i.b=B.ab
i.c=2
a2.ap(j,i)}d=A.bv(D.W0,B.p0)
t=A.K()
t.r=D.a_1.gp(0)
a2.ap(d,t)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(D.W0,B.p0)),$.my(),!0)
C.Tc(a2,new A.k(D.W0.gbA().a,-10),0,0,0.7,-0.1,f,f,D.aOC,6,0,0,0.4,0.5,0,a4,0)
a1.restore()
t=A.bv(D.W0,B.p0)
d=A.K()
d.r=D.am0.gp(0)
d.b=B.ab
d.c=2
a2.ap(t,d)
d=A.K()
d.r=Ac.Ov.gp(0)
a2.O(D.eDI,4,d)
d=A.K()
d.r=D.GL.gp(0)
a2.av(D.ft3,d)
for(w=0;w<3;++w){v=D.dzF[w]
d=A.bv(new A.a0(v,-96,v+28,-79),B.kb)
t=new A.as(B.U,B.T,B.W,B.X,B.V)
t.r=D.H_.gp(0)
a2.ap(d,t)}a1.restore()},
aH(d){return!1}}
C.aCz.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhD.prototype={}
C.aCB.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhE.prototype={}
C.aCC.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhF.prototype={}
C.a7w.prototype={
C(d){var w=null
return new A.a6(1/0,this.c,A.b4(w,w,w,new C.bkb(w),B.aw),w)}}
C.bkb.prototype={
a2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a0.b,e=f*1.1
for(w=a0.a,v=e+0.5,u=0+f,t=e*0.15,s=f/2,r=e/2,q=f*0.8,p=e*0.85,o=x.v,f*=0.2,n=0,m=0;m<w;m+=e){l=D.dxs[B.n.F(n,6)]
k=$.T()
j=new A.as(B.U,B.T,B.W,B.X,B.V)
j.r=l.gp(0)
d.av(new A.a0(m,0,m+v,u),j)
if(B.n.F(n,3)===0){j=A.a([],o)
i=new A.aG(k.r,B.ai,null,null,j)
k=m+r
j.push(new A.b0(k,f))
i.aa()
h=new A.aq(m+p,s)
j.push(h)
g=i.f
if(g!=null)h.ai(g)
i.aa()
k=new A.aq(k,q)
j.push(k)
h=i.f
if(h!=null)k.ai(h)
i.aa()
k=new A.aq(m+t,s)
j.push(k)
h=i.f
if(h!=null)k.ai(h)
i.aa()
k=new A.by()
j.push(k)
j=i.f
if(j!=null)k.ai(j)
i.aa()
k=new A.as(B.U,B.T,B.W,B.X,B.V)
k.r=B.c.j(0.85).gp(0)
d.ae(i,k)}++n}},
aH(d){return!1}}
C.tS.prototype={
C(d){var w=null,v=x.p,u=A.a([A.aK(w,w,w,w,Af.a57,w,w,w,new C.bTc(d),w,w,w,w,w,w),A.E(A.c(this.c,w,1,B.a2,w,w,w,D.fJO,w,w,w),1)],v)
B.d.u(u,this.e)
return A.cd(w,D.ZO,A.r(w,A.bo(!0,A.x(A.a([D.c9l,new A.C(D.bLH,A.B(u,B.m,w,B.e,B.j,0,w,w),w),A.E(this.d,1)],v),B.m,w,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),B.f,w,w,D.bbT,w,w,w,w,w,w,w,w),w,!1,!1,w,w)}}
C.IP.prototype={
C(d){var w=null,v=this.d,u=C.aRN(v),t=C.ipl(v),s=B.c.j(0.08),r=A.p(18),q=A.M(B.cV.j(0.6),B.r,1.5),p=A.a([A.c("+"+this.c+" \u2b50 Family Stars",w,w,w,w,w,w,D.fMi,w,w,w)],x.p)
if(this.e)p.push(D.eI3)
p.push(B.ak)
p.push(A.c(u.b+" "+u.a+"  \xb7  "+v+" stars",w,w,w,w,w,w,B.ha,w,w,w))
if(t!=null)p.push(new A.C(B.qT,A.c(""+(t.c-v)+" more stars for "+t.b+" "+t.a,w,w,w,w,w,w,B.vZ,w,w,w),w))
return A.r(w,A.x(p,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(s,w,q,r,w,w,B.o),w,w,w,w,B.bH,w,w,w)}}
C.X_.prototype={
S(){return new C.bmW(A.S(x.N,x.S),B.n.F(Date.now(),1e5))},
cZf(d){return this.f.$1(d)},
ge5(){return this.d}}
C.bmW.prototype={
gTv(){var w=this.d
return w===$?this.d=this.a.c:w},
a1(){this.a3()
this.Qf()},
Qf(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$Qf=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.bTY(u.a.d),$async$Qf)
case 2:n=e
t=u.f,s=0
case 3:if(!(s<8)){w=5
break}r=D.dmq[s]
q=u.a
p=q.d
o=u.d
m=t
l=r
w=6
return A.b(C.bTX(p,(o===$?u.d=q.c:o).a,r),$async$Qf)
case 6:m.n(0,l,e)
case 4:++s
w=3
break
case 5:if(u.c!=null)u.l(new C.e1P(u,n))
return A.h(null,v)}})
return A.i($async$Qf,v)},
uY(d){return this.cpv(d)},
cpv(d){var w=0,v=A.j(x.H),u=this,t
var $async$uY=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.a8(t,!1).cg(A.ek(new C.e1Q(d),!1,null,x.H)),$async$uY)
case 2:u.r=B.n.F(Date.now(),1e5)
if(u.c!=null)u.Qf()
return A.h(null,v)}})
return A.i($async$uY,v)},
gb7j(){var w,v,u,t=C.Nx(this.gTv()),s=A.a([],x.s)
for(w=t.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)s.push(B.a.i(w[u].b))
return s},
a3k(d){return this.cwG(d)},
cwG(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a3k=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=A.a([],x.Y)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.H)(d),++s)r.push(d[s].aj())
w=2
return A.b(u.a.cZf(r),$async$a3k)
case 2:if(u.c!=null)u.l(new C.e1R(u,r))
return A.h(null,v)}})
return A.i($async$a3k,v)},
Py(d){return this.bRH(d)},
bRH(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Py=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=C.hj6(t.gTv())
if(d==null){s=Date.now()
r=A.a([],x.b)
q=new C.Nf("g"+s,"",r)}else q=d
s=t.c
s.toString
r=x.fH
w=3
return A.b(A.a8(s,!1).cg(A.ek(new C.e1N(q),!1,null,r)),$async$Py)
case 3:p=f
if(p==null){w=1
break}s=A.a([],x.c)
for(o=j.length,n=p.a,m=0;m<j.length;j.length===o||(0,A.H)(j),++m){l=j[m]
if(l.a!==n)s.push(l)}k=B.d.bp(j,new C.e1O(p))
o=s.length
B.d.cf(s,k<0?o:Math.min(k,o),p)
w=4
return A.b(t.a3k(A.cF(s,0,A.ds(2,"count",x.S),r).d1(0)),$async$Py)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Py,v)},
Yr(d,e){return this.bPh(0,e)},
bPh(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o
var $async$Yr=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=u.c
o.toString
w=4
return A.b(A.cp(null,null,!0,null,new C.e1M(e),o,null,!0,!0,x.y),$async$Yr)
case 4:w=g===!0?2:3
break
case 2:o=A.a([],x.c)
for(t=C.hj6(u.gTv()),s=t.length,r=e.a,q=0;q<t.length;t.length===s||(0,A.H)(t),++q){p=t[q]
if(p.a!==r)o.push(p)}w=5
return A.b(u.a3k(o),$async$Yr)
case 5:case 3:return A.h(null,v)}})
return A.i($async$Yr,v)},
aaZ(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=h==null,n=o?new C.e1J(this,j):h
o=o?0.55:1
w=A.ap(g,B.w,0.45)
w.toString
w=A.a([g,w],x.O)
v=A.p(20)
u=A.M(B.aX,B.r,1)
t=A.a([new A.ad(0,B.I,g.j(0.35),B.cH,12)],x.V)
s=x.p
r=A.a([A.c(d,p,p,p,p,p,p,B.WR,p,p,p),B.b7],s)
q=A.p(10)
r.push(A.r(p,A.c(i,p,p,p,p,p,p,D.fKE,p,p,p),B.f,p,p,new A.q(B.hL,p,p,q,p,p,B.o),p,p,p,p,B.D2,p,p,p))
return A.ax(p,A.d1(A.r(p,A.x(A.a([A.B(r,B.m,p,B.e,B.j,0,p,p),B.b7,A.c(e,p,2,p,p,p,p,D.fSu,p,p,p),B.cU,A.c(f,p,3,B.a2,p,p,p,D.fLq,p,p,p)],s),B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(p,p,u,v,t,new A.ab(B.aC,B.aH,B.x,w,p,p),B.o),p,p,p,p,B.Hz,p,p,p),o),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,!1,B.a3)},
XV(d,e,f,g,h,i){return this.aaZ(d,e,f,g,h,i,null)},
C(a2){var w,v,u,t,s=this,r=null,q=C.Nx(s.gTv()),p=s.gTv(),o=C.aRN(s.e),n=C.hj6(p),m=s.a.e&&J.aa(p.z)<2,l=new C.e1S(s),k=C.hKh(p,1).length,j=C.hKq(p,1).length,i=C.hLi(p,1).length,h=B.c.j(0.07),g=A.p(20),f=A.M(B.cV.j(0.5),B.r,1),e=A.c(o.b,r,r,r,r,r,r,K.acT,r,r,r),d=A.c(o.a,r,r,r,r,r,r,D.fPZ,r,r,r),a0=q.b.length,a1=x.p
g=A.r(r,A.B(A.a([e,B.bc,A.E(A.x(A.a([d,A.c(a0>=3?"The games are made from the "+a0+" people in this tree.":"Add at least 3 people to the tree for games about your own family. Until then the elders teach culture.",r,r,r,r,r,r,B.X9,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),1),A.x(A.a([A.c(""+s.e,r,r,r,r,r,r,B.ry,r,r,r),D.hda],a1),B.m,r,B.e,B.j,0,B.p)],a1),B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(h,r,f,g,r,r,B.o),r,r,r,r,B.bH,r,r,r)
f=s.XV("\ud83c\udfaf","Family Kahoot","Race the clock. Answer fast, keep a streak, climb the podium against your family.",B.ax,new C.e1T(s,p),l.$1("kahoot"))
h=s.XV("\ud83d\udd25","Fireside Stories","Sit by the fire in the village. The elder teaches, the children answer.",D.lA,new C.e1U(s,p),l.$1("fire"))
a0=s.XV("\ud83e\uddfa","Calabash Catch","Gourds with the answers fall from the baobab. Slide the basket under the right one!",B.uG,new C.e1V(s,p),l.$1("catch"))
j=j!==0?new C.e1Y(s,p):r
j=s.aaZ("\ud83c\udf31","Plant the Tree","Drag the children onto the branches under their parent and watch the tree grow.",B.i_,j,l.$1("plant"),"Add a parent with two children, and one more person.")
i=i!==0?new C.e1Z(s,p):r
i=s.aaZ("\ud83c\udfad","Who Am I?","A shadow turns into a face as the clues come. Who is hiding in it?",B.m1,i,l.$1("who"),"Add at least 3 people with some facts about them (parents, jobs, birthplaces).")
e=s.XV("\ud83d\ude8c","Safari Journey","Ride a bus across the savanna to the elder village. A villager asks a question at every stop. A wrong answer is a flat tyre!",B.eB,new C.e2_(s,p),l.$1("journey"))
k=k!==0?new C.e20(s,p):r
k=A.a([g,B.aO,D.hh5,B.P,A.kY(0.98,A.a([f,h,a0,j,i,e,s.aaZ("\ud83c\udf33","Line Up","The family stands under the baobab. Swap them into a line, oldest to youngest.",B.eQ,k,l.$1("lineup"),"Add a parent with two children, or a family with more than one generation."),s.XV("\ud83c\udfeb","Village School","Sit with the children while the elder writes the questions on the chalkboard. A real test with a report card.",B.df,new C.e21(s,p),l.$1("school"))],a1),2,12,r,12,r,B.eg,!0),B.ds,A.B(A.a([D.bNt,A.c(""+n.length+" of 2",r,r,r,r,r,r,D.fKJ,r,r,r)],a1),B.m,r,B.e,B.j,0,r,r),B.P],a1)
for(j=n.length,w=0;i=n.length,w<i;n.length===j||(0,A.H)(n),++w){v=n[w]
i=B.c.j(0.07)
h=new A.aL(18,18)
u=new A.az(B.aX,1,B.r,-1)
g=B.a.i(v.b)
g=A.a([D.fZe,B.bc,new A.bz(1,B.b6,A.x(A.a([A.c(g.length===0?"Untitled game":g,r,1,B.a2,r,r,r,B.hq,r,r,r),A.c(""+v.gaqc(0).length+" questions \xb7 Kahoot style",r,r,r,r,r,r,B.vZ,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),r)],a1)
if(v.gaqc(0).length>=2){f=D.lB.j(0.2)
t=new A.az(D.lB,1,B.r,-1)
g.push(A.ax(r,A.r(r,A.W(B.fP,D.lB,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e22(s,v,p),r,r,r,r,r,r,!1,B.a3))}if(s.a.e){f=B.cV.j(0.2)
t=new A.az(B.cV,1,B.r,-1)
f=A.ax(r,A.r(r,A.W(B.j4,B.cV,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e23(s,v),r,r,r,r,r,r,!1,B.a3)
e=B.iE.j(0.2)
t=new A.az(B.iE,1,B.r,-1)
B.d.u(g,A.a([B.b9,f,B.b9,A.ax(r,A.r(r,A.W(B.ey,B.iE,r,r,r,20),B.f,r,r,new A.q(e,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e24(s,v),r,r,r,r,r,r,!1,B.a3)],a1))}k.push(A.r(r,new A.c1(B.aK,B.e,B.j,B.m,r,B.p,r,0,g,r),B.f,r,r,new A.q(i,r,new A.bD(u,u,u,u),new A.bb(h,h,h,h),r,r,B.o),r,r,r,B.d7,B.bg,r,r,r))}if(s.a.e){j=m?new C.e1W(s):new C.e1X(a2)
i=A.p(18)
h=A.M(m?B.cV:B.aX,B.r,2)
g=m?B.cV.j(0.12):B.dq
f=m?"\uff0b Make your own game  ("+(2-n.length)+" left)":"Both games are made"
k.push(A.ax(r,A.r(r,A.at(A.c(f,r,r,r,r,r,r,A.o(r,r,m?B.cV:B.aF,r,r,r,r,r,r,r,r,15,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),r,r,r),B.f,r,r,new A.q(g,r,h,i,r,r,B.o),r,r,r,r,B.a1B,r,r,r),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,j,r,r,r,r,r,r,!1,B.a3))}else if(i===0)k.push(D.hhX)
k.push(B.ay)
k.push(D.avj)
return new C.tS("Family Games \xb7 "+p.b,A.cj(k,r,r,D.bHL,r,r,B.ah,!1),B.fa,r)}}
C.a0O.prototype={
a8(){return"_KPhase."+this.b}}
C.an4.prototype={
S(){return new C.an5(D.b3q)},
gd4(){return this.e}}
C.an5.prototype={
t(){var w=this.at
if(w!=null)w.a5(0)
w=this.ax
if(w!=null)w.a5(0)
this.a4()},
fZ(d){var w,v=this
v.l(new C.bTx(v))
w=v.at
if(w!=null)w.a5(0)
v.at=A.dD(B.fN,new C.bTy(v))},
aQH(){var w=this,v=w.ax
if(v!=null)v.a5(0)
w.l(new C.bTn(w))
v=w.at
if(v!=null)v.a5(0)
w.at=A.dD(B.fg,new C.bTo(w))},
LT(d){var w
if(this.d!==D.aen)return
w=this.at
if(w!=null)w.a5(0)
this.b7f(d)},
b7f(d){var w,v=this,u={},t=v.a.w[v.e]
u.a=0
if(d===t.c){w=++v.r
v.w=Math.max(v.w,w);++v.x
w=B.h.R(500+500*B.h.D(v.as/t.r,0,1))+100*Math.min(w-1,5)
u.a=w
v.f+=w}else v.r=0
v.l(new C.bTt(u,v,d))
u=v.ax
if(u!=null)u.a5(0)
v.ax=A.cG(B.uN,v.giO(v))},
cLM(d){var w=this
if(w.d!==D.Yc)return
if(w.e+1>=w.a.w.length)w.Za()
else{w.l(new C.bTu(w))
w.aQH()}},
Za(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$Za=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=u.ax
if(p!=null)p.a5(0)
p=u.x
t=u.a.w.length
s=C.bHA(p,u.w,t)
u.l(new C.bTq(u,s))
w=2
return A.b(C.C4(u.a.e,s),$async$Za)
case 2:r=e
t=u.a
w=3
return A.b(C.C5(t.e,t.f,t.r,u.f),$async$Za)
case 3:q=e
if(u.c!=null)u.l(new C.bTr(u,r,q))
return A.h(null,v)}})
return A.i($async$Za,v)},
cMz(){var w,v,u,t,s=this,r=s.a,q=new A.e1()
q.cV(r.w.length*31+B.a.gY(r.f))
w=s.a.w.length*900
v=A.a([new A.aR("You",s.f,!0)],x.bd)
r=A.A(s.a.x,x.N)
B.d.eG(r,q)
for(r=A.cF(r,0,A.ds(4,"count",x.S),A.U(r).c),u=r.$ti,r=new A.bN(r,r.gI(0),u.k("bN<ak.E>")),u=u.k("ak.E");r.A();){t=r.d
if(t==null)t=u.a(t)
v.push(new A.aR(t,B.h.R(w*(0.35+q.ag()*0.5)),!1))}B.d.b_(v,new C.bTv())
return v},
C(d){var w,v,u=this,t=null,s=u.a.c,r=u.d
A:{if(D.b3q===r){w=A.a([D.hdy,B.Y,A.c(s,t,t,t,t,t,t,B.ad_,B.K,t,t)],x.p)
v=u.a.d
if(v.length!==0)w.push(A.c(v,t,t,t,t,t,t,D.fKR,t,t,t))
w.push(B.ay)
w.push(A.c(""+u.a.w.length+" questions. The faster you answer, the more points you win. Keep a streak for a bonus.",t,t,t,t,t,t,B.Bl,B.K,t,t))
w.push(B.ee)
w.push(C.uC("Play",u.gf7(u),B.cV,B.fP,D.fD))
w=A.at(new A.C(B.eC,A.x(w,B.m,t,B.e,B.O,0,B.p),t),t,t,t)
break A}if(D.b3r===r){w=A.at(A.c(""+u.z,t,t,t,t,t,t,D.fSZ,t,t,t),t,t,t)
break A}if(D.aen===r||D.Yc===r){w=u.cs3()
break A}if(D.b3s===r){w=u.ccF()
break A}w=t}return new C.tS(s,w,B.fa,t)},
cs3(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d===D.Yc,h=k.y,g=k.a.w,f=k.e,e=h===g[f].c
h=x.p
g=A.a([A.c(""+(f+1)+"/"+g.length,j,j,j,j,j,j,D.aYo,j,j,j),B.b7],h)
f=k.r
if(f>=2)g.push(A.c("\ud83d\udd25 "+f+" in a row",j,j,j,j,j,j,D.LV,j,j,j))
g.push(B.ar)
f=A.p(14)
g.push(A.r(j,A.c(""+k.f,j,j,j,j,j,j,B.ke,j,j,j),B.f,j,j,new A.q(B.bB,j,j,f,j,j,B.o),j,j,j,j,A3.CR,j,j,j))
g=A.B(g,B.m,j,B.e,B.j,0,j,j)
f=A.p(6)
w=i?0:B.h.D(k.as/k.a.w[k.e].r,0,1)
f=A.bB(f,A.kn(B.bB,j,k.as<5?B.iE:B.cV,9,j,w,j),B.ap)
w=A.p(22)
v=A.M(B.cV,B.r,3)
if(i){if(k.y<0)u="Time's up!"
else u=e?"Correct! +"+k.Q:"Not this time"
u=A.x(A.a([A.c(u,j,j,j,j,j,j,A.o(j,j,e?D.lB:G.nr,j,j,j,j,j,j,j,j,24,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.P,A.c(k.a.w[k.e].d,j,j,j,j,j,j,D.fJW,B.K,j,j)],h),B.m,j,B.e,B.O,0,B.p)}else u=A.c(k.a.w[k.e].a,j,j,j,j,j,j,D.fV3,B.K,j,j)
w=A.E(A.r(j,A.at(u,j,j,j),B.f,j,j,new A.q(D.qE,j,v,w,j,j,B.o),j,j,j,j,B.f8,j,j,1/0),3)
v=A.a([],h)
for(u=k.giO(k),t=0;s=k.a.w[k.e],r=s.b,t<r.length;++t){q=i?u:new C.bTs(k,t)
p=i&&t!==s.c&&t!==k.y?0.3:1
o=B.n.F(t,4)
n=D.aFr[o]
m=new A.aL(16,16)
l=new A.az(i&&t===s.c?B.c:B.L,4,B.r,-1)
r=A.a([A.c(D.aFJ[o],j,j,j,j,j,j,D.fLS,j,j,j),B.ar,new A.bz(1,B.b6,A.c(r[t],j,3,B.a2,j,j,j,D.fKO,j,j,j),j)],h)
if(i&&t===k.a.w[k.e].c)r.push(R.atP)
if(i&&t===k.y&&t!==k.a.w[k.e].c)r.push(D.c1o)
v.push(A.ax(j,new A.Tv(A.r(j,new A.c1(B.aK,B.e,B.j,B.m,j,B.p,j,0,r,j),B.f,j,j,new A.q(n,j,new A.bD(l,l,l,l),new A.bb(m,m,m,m),O.aDP,j,B.o),j,j,j,j,B.ew,j,j,j),p,B.b4,B.a4,j,j),B.y,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,q,j,j,j,j,j,j,!1,B.a3))}h=A.a([g,B.ak,f,B.ad,w,B.ad,A.E(A.kY(1.45,v,2,10,j,10,j,B.eg,!1),4)],h)
if(i)h.push(D.eHf)
return new A.C(D.ao0,A.x(h,B.m,j,B.e,B.j,0,B.p),j)},
ccF(){var w,v,u,t,s,r,q,p=this,o=null,n=p.cMz(),m=x.p,l=A.a([D.bfR,A.at(A.c(""+p.x+" of "+p.a.w.length+" right",o,o,o,o,o,o,B.ry,o,o,o),o,o,o),A.at(A.c(""+p.f+" points \xb7 best streak "+p.w,o,o,o,o,o,o,D.WW,o,o,o),o,o,o),B.aO],m)
for(w=0;w<n.length;++w){v=n[w].c?B.cV.j(0.25):B.dq
u=new A.aL(14,14)
t=n[w]
s=t.c
r=new A.az(s?B.cV:B.bB,1,B.r,-1)
q=A.c(w<3?D.doQ[w]:""+(w+1),o,o,o,o,o,o,B.q9,o,o,o)
s=s?B.u:B.Q
l.push(A.r(o,new A.c1(B.aK,B.e,B.j,B.m,o,B.p,o,0,A.a([new A.a6(34,o,q,o),new A.bz(1,B.b6,A.c(t.a,o,o,o,o,o,o,new A.I(!0,B.c,o,o,o,o,16,s,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o),A.c(""+t.b,o,o,o,o,o,o,B.ke,o,o,o)],m),o),B.f,o,o,new A.q(v,o,new A.bD(r,r,r,r),new A.bb(u,u,u,u),o,o,B.o),o,o,o,B.cw,B.fp,o,o,o))}l.push(B.Y)
m=p.ay
v=p.ch
if(v===0)v=m
l.push(new C.IP(m,v,p.CW,o))
l.push(B.aO)
l.push(A.at(C.uC("Back to the games",new C.bTp(p),B.cV,B.jB,D.fD),o,o,o))
return A.cj(l,o,o,B.f8,o,o,B.ah,!1)}}
C.UF.prototype={
S(){return new C.an1(A.S(x.de,x.er))}}
C.an1.prototype={
gDY(){var w,v=this,u=v.d
if(u===$){w=C.hp3(v.a.c.aj())
v.d!==$&&A.bE()
v.d=w
u=w}return u},
gm5(d){var w,v,u=this,t=u.e
if(t===$){w=u.gDY().b
v=$.aA()
u.e!==$&&A.bE()
t=u.e=new A.aw(new A.bi(w,B.b8,B.aN),v)}return t},
cfP(d){return this.f.bX(0,d,new C.bSY(d))},
a1(){this.a3()
var w=this.gDY().c
if(w.length===0)w.push(C.haw(null,0,20,""))},
t(){var w,v,u=this.gm5(0)
u.W$=$.aA()
u.V$=0
for(u=this.f,u=new A.dv(u,u.r,u.e);u.A();)for(w=J.aJ(u.d);w.A();){v=w.gN(w)
v.W$=$.aA()
v.V$=0}this.a4()},
cLC(){if(this.gDY().c.length>=12)return
this.l(new C.bSZ(this))},
jB(d){var w,v,u=this,t=u.gDY()
t.b=B.a.i(u.gm5(0).a.a)
w=t.gaqc(0)
if(t.b.length===0||w.length<2){u.c.L(x.q).f.T(D.fD5)
return}v=t.c
B.d.a6(v)
B.d.u(v,w)
v=u.c
v.toString
A.a8(v,!1).P(t)},
C(d){var w,v,u=this,t=null,s=new C.bT8(),r=x.p,q=A.a([A.bM(!1,D.h3e,t,t,!0,t,t,t,u.gbqY(u),t,t)],r),p=A.a([D.hhB,B.ad,A.aQ(t,B.M,!1,t,!0,B.t,t,A.aS(),u.gm5(0),t,t,t,t,t,2,s.$1("Name of the game"),B.y,!0,t,!0,t,!1,t,B.am,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.ag,t,t,t,t,t,t,t,t,t,t,t,B.ha,!0,B.a8,t,B.as,t,t,t,t),B.ay],r)
for(w=0;v=u.gDY().c.length,w<v;++w)B.d.u(p,A.a([new A.fp(new C.bT7(u,w,s),t)],r))
if(v<12)p.push(A.at(C.uC("\uff0b Add a question",u.gcLB(),B.aX,t,B.c),t,t,t))
return new C.tS("Make your game",A.cj(p,t,t,D.bHI,t,t,B.ah,!1),q,t)}}
C.as6.prototype={
S(){return new C.aG_(A.a([],x._))},
bU(){return this.r.$0()},
qI(){return this.w.$0()},
ge5(){return this.c}}
C.aG_.prototype={
a1(){var w,v
this.a3()
this.x5()
w=this.a
v=w.c
if(v.length!==0)C.a9d(v,w.e,w.d.w)},
wT(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$wT=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hlV(r,t.e,!1,s.w,new C.e3u(u),null,s),$async$wT)
case 2:w=3
return A.b(u.x5(),$async$wT)
case 3:return A.h(null,v)}})
return A.i($async$wT,v)},
a1s(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a1s=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hlV(r,t.e,!0,s.w,new C.e3t(u),null,s),$async$a1s)
case 2:w=3
return A.b(u.x5(),$async$a1s)
case 3:return A.h(null,v)}})
return A.i($async$a1s,v)},
x5(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$x5=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.BC(q.a.c),$async$x5)
case 7:p=e
if(q.c!=null)n=q.e||J.cM(p)
else n=!1
if(n)q.l(new C.e3w(q,p))
t=2
w=6
break
case 4:t=3
l=s.pop()
w=6
break
case 3:w=2
break
case 6:t=9
w=12
return A.b(C.HG(q.a.c).d5(0,B.qQ),$async$x5)
case 12:o=e
if(q.c==null){r=[1]
w=10
break}q.l(new C.e3x(q,o))
r.push(11)
w=10
break
case 9:t=8
k=s.pop()
r.push(11)
w=10
break
case 8:r=[2]
case 10:t=2
if(q.c!=null&&q.e)q.l(new C.e3y(q))
w=r.pop()
break
case 11:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$x5,v)},
PU(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$PU=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.c
if(o==null){w=1
break}s=x.q
o.L(s).f.T(D.fCG)
w=3
return A.b(C.HG(t.a.c),$async$PU)
case 3:r=e
w=4
return A.b(C.h0a(t.a.c,r),$async$PU)
case 4:q=e
w=5
return A.b(C.HG(t.a.c),$async$PU)
case 5:p=e
if(t.c==null){w=1
break}t.l(new C.e3s(t,p))
o=t.c.L(s).f
s=A.c(q?"Family trees synced \u2014 "+J.aa(t.d)+" tree(s) on this phone and in the database.":"Could not sync to database. Run supabase/family_trees_table.sql in Supabase, then try again.",null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(null,null,null,q?B.dZ:B.dE,null,B.t,null,s,null,B.li,null,null,null,null,null,null,null,null,null,null))
t.a.qI()
case 1:return A.h(u,v)}})
return A.i($async$PU,v)},
Jc(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Jc=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iyf(l),$async$Jc)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s.a)
if(r.length===0){w=1
break}q=C.i_Y(t.a.e)
l=t.c
l.toString
p=t.a
o=p.d
w=4
return A.b(C.b2m(q,p.e,l,"Each family tree costs $"+B.h.a7(q,2)+" (one-time per tree).",t.a.f,"Create Family Tree",o),$async$Jc)
case 4:if(!e||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
p=C.hGI(r)
o=Date.now()
n=t.a.c
m=new C.le(l,r.toUpperCase(),p,!0,B.M,D.E7,new A.Y(o,0,!1),0,n,D.uZ,B.cd)
w=5
return A.b(C.a4S(n,m),$async$Jc)
case 5:w=6
return A.b(t.x5(),$async$Jc)
case 6:t.a.bU()
t.a.qI()
if(t.c==null){w=1
break}t.FL(m)
case 1:return A.h(u,v)}})
return A.i($async$Jc,v)},
FL(d){return this.ckI(d)},
ckI(d){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$FL=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=A
k=J
w=2
return A.b(C.BC(u.a.c),$async$FL)
case 2:n=l.nN(k.dM(f,new C.e3v(d)))
m=u.c
m.toString
t=u.a
s=t.c
r=t.d
q=t.e
p=t.f
t=t.r
w=3
return A.b(A.iz(m,new C.as0(s,r,q,p,t,n==null?d:n,null),!1,"NgmyFamilyTreeDetailScreen",x.k),$async$FL)
case 3:o=f
w=o!=null?4:5
break
case 4:w=6
return A.b(C.a4S(u.a.c,o),$async$FL)
case 6:case 5:w=7
return A.b(u.x5(),$async$FL)
case 7:u.a.qI()
return A.h(null,v)}})
return A.i($async$FL,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=new C.up(p)
if(r.e)return A.at(A.of(q,p?B.bt:B.bq,q,q,q,q,q,q,q,q),q,q,q)
if(J.ca(r.d)){w=p?B.ei:B.c
v=A.p(15)
u=A.aI(!1,B.a4,!0,q,A.aM(!1,q,!0,A.r(q,D.c_3,B.f,q,q,new A.q(B.b3.j(0.12),q,A.M(B.b3,B.r,2),q,q,q,B.a6),q,52,q,q,q,q,q,52),B.cA,!0,q,q,q,q,q,q,q,q,q,q,q,r.gcjL(),q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)
t=A.c("No Family Trees Yet",q,q,q,q,q,q,A.o(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
return new C.GK(A.r(q,A.x(A.a([u,B.aO,t,B.P,A.c("Create a family tree with names, photos, notes, and generations.",q,q,q,q,q,q,A.o(q,q,p?B.bt:B.bq,q,q,q,q,q,q,q,q,14,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q),B.ee,A.bS(D.hkL,q,r.gaTZ(),A.br(B.bW,q,q,q,q,q,Q.ap4,q,new A.bc(A.p(12),B.a1),q,q,q))],x.p),B.m,q,B.e,B.j,0,B.p),B.f,q,q,new A.q(w,q,q,v,q,q,B.o),q,q,q,q,D.bKr,q,q,1/0),15,B.af,1.05,D.aeb,q)}w=J.aa(r.d)
v=x.p
w=A.a([A.c("Family Trees ("+w+")",q,q,q,q,q,q,A.o(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.b7],v)
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.DJ,B.b3,q,q,q,q),q,q,q,new C.e3A(r),q,q,q,q,"Sync family trees with database",q))
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.zY,B.b3,q,q,q,q),q,q,q,r.gahK(),q,q,q,q,"Transfer / backup file",q))
w.push(A.dp(E.auJ,q,D.h0z,r.gaTZ(),A.br(B.bW,q,q,q,q,q,q,q,q,q,q,q)))
p=A.B(w,B.m,q,B.e,B.j,0,q,q)
w=A.a([],v)
for(s=0;s<J.aa(r.d);++s){u=A.a([],v)
if(s>0)u.push(B.ad)
u.push(new C.GK(r.cHJ(J.t(r.d,s),o),14,B.af,1,D.aeb,q))
B.d.u(w,u)}return A.x(A.a([p,B.ay,A.x(w,B.m,q,B.e,B.j,0,B.p)],v),B.B,q,B.e,B.j,0,B.p)},
cHJ(d,e){var w=null,v=e.a,u=v?B.ei:B.c,t=A.p(14),s=A.M((v?B.en:B.bN).j(0.55),B.r,1),r=A.a([new A.ad(0,B.I,B.w.j(v?0.35:0.08),B.eI,10)],x.V),q=A.p(14),p=A.r(w,D.bZ8,B.f,w,w,new A.q(B.b3.j(0.15),w,w,A.p(12),w,w,B.o),w,48,w,w,w,w,w,48),o=A.c(d.b,w,w,w,w,w,w,A.o(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),n=d.gare(),m=d.d?"":" \xb7 Public",l=d.y===D.kV?" \xb7 View only":"",k=x.p
l=A.E(A.x(A.a([o,B.bD,A.c(""+n+" members \xb7 Code: "+d.c+m+l,w,w,w,w,w,w,A.o(w,w,v?B.bt:B.bq,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],k),B.B,w,B.e,B.j,0,B.p),1)
return A.r(w,A.aI(!1,B.a4,!0,w,A.aM(!1,q,!0,new A.C(B.bH,A.B(A.a([p,B.bc,l,A.W(B.Q5,v?B.bt:B.bq,w,w,w,w)],k),B.m,w,B.e,B.j,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.e3z(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj),B.f,w,w,new A.q(u,w,s,t,r,w,B.o),w,w,w,w,w,w,w,1/0)}}
C.as0.prototype={
S(){return new C.aFX(A.a([],x._),A.aT(x.N),A.cFt())},
bU(){return this.r.$0()},
ge5(){return this.c}}
C.aFX.prototype={
a1(){var w,v,u=this
u.a3()
u.d=u.a.w
u.aej()
w=u.a
v=w.c
if(v.length!==0)C.a9d(v,w.e,w.d.w)},
t(){var w=this.w
w.W$=$.aA()
w.V$=0
this.a4()},
a4v(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a4v=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.d.w){t.z9("Only an admin can make a family tree public or private.")
w=1
break}s=t.d
s===$&&A.d()
r=!s.d
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e2V(r),s,null,!0,!0,x.y),$async$a4v)
case 3:if(e!==!0||t.c==null){w=1
break}t.KO()
t.l(new C.e2W(t,r))
w=4
return A.b(t.uU(),$async$a4v)
case 4:t.a.bU()
t.z9(r?"Family tree is now private.":"Family tree is now public for all users.")
case 1:return A.h(u,v)}})
return A.i($async$a4v,v)},
cxg(d,e,f){var w=this,v=w.y,u=w.d
u===$&&A.d()
u=u.a
if(v===u&&w.x)return
w.x=!0
w.y=u
$.aV.ry$.push(new C.e2Q(w,f,d,e))},
aWe(d,e,f){var w,v,u=d.a,t=e.a,s=d.b,r=e.b,q=Math.min(1,Math.max(0.45,Math.min(u/t,s/r)))
t*=q
w=t<=u?(u-t)/2:u/2-f*q
u=r*q
v=u<=s?(s-u)/2:8
u=A.dA()
u.en(w,v,0,1)
u.l_(q,q,1,1)
this.w.sp(0,u)},
bdJ(d,e){var w,v,u,t,s=this.w,r=s.a,q=new A.eQ(new Float64Array(16))
q.ep(r)
w=q.E2()
v=B.h.D(w*d,0.2,3)/w
r=e.a/2
u=e.b/2
t=A.dA()
t.en(r,u,0,1)
t.l_(v,v,1,1)
t.en(-r,-u,0,1)
t.iQ(0,q)
s.sp(0,t)},
aej(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$aej=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=A
r=J
w=2
return A.b(C.BC(u.a.c),$async$aej)
case 2:t=s.nN(r.dM(e,new C.e2h(u)))
if(t!=null&&u.c!=null)u.l(new C.e2i(u,t))
return A.h(null,v)}})
return A.i($async$aej,v)},
z9(d){var w=null,v=this.c
if(v==null)return
v.L(x.q).f.T(A.b6(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
wT(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m
var $async$wT=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=u.c
o.toString
t=u.a
s=t.d
t=t.e
r=s.w
q=u.d
q===$&&A.d()
w=2
return A.b(C.hlV(o,t,!1,r,new C.e2z(u),q.a,s),$async$wT)
case 2:n=A
m=J
w=3
return A.b(C.HG(u.a.c),$async$wT)
case 3:p=n.nN(m.dM(e,new C.e2A(u)))
if(p!=null&&u.c!=null)u.l(new C.e2B(u,p))
return A.h(null,v)}})
return A.i($async$wT,v)},
KO(){var w=this.e,v=this.d
v===$&&A.d()
w.push(v)
if(w.length>25)B.d.cO(w,0)},
uU(){var w=0,v=A.j(x.H),u=this,t,s
var $async$uU=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.a4S(t,s),$async$uU)
case 2:return A.h(null,v)}})
return A.i($async$uU,v)},
a30(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a30=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:q=t.d
q===$&&A.d()
if(!C.uD(q,t.a.c)){t.z9("View only \u2014 you cannot rename this shared tree.")
w=1
break}q=t.c
q.toString
w=3
return A.b(C.izu(q,"Save",t.d.b,"Family tree name","Edit family tree name"),$async$a30)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s).toUpperCase()
if(r.length===0){w=1
break}t.KO()
t.l(new C.e2P(t,r))
w=4
return A.b(t.uU(),$async$a30)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a30,v)},
b41(){var w=this.c
w.toString
A.a8(w,!1).cg(A.ek(new C.e2w(this),!1,null,x.H))},
a1G(){return this.ckK()},
ckK(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a1G=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n={}
m=t.d
m===$&&A.d()
if(!C.uD(m,t.a.c)){t.z9("View only \u2014 display settings are locked.")
w=1
break}m=t.c
m.toString
m=A.Q(m)
s=t.d
r=s.w
n.a=r
s=s.f
q=new A.X(s,new C.e2M(),A.U(s).k("X<1>")).gI(0)
s=A.ez([0,2,3,4,5,6,8,r],x.S)
p=A.A(s,s.$ti.k("ck.E"))
B.d.fA(p)
s=t.c
s.toString
w=3
return A.b(A.bW(B.L,null,new C.e2N(n,t,new C.up(m.ax.a===B.H),p,q),s,!0,!0,!0,null,!1,!1,x.bn),$async$a1G)
case 3:o=e
if(o==null||t.c==null){w=1
break}w=o.b!==t.d.w?4:5
break
case 4:t.KO()
t.l(new C.e2O(t,o))
w=6
return A.b(t.uU(),$async$a1G)
case 6:case 5:if(o.a&&t.c!=null)t.b41()
case 1:return A.h(u,v)}})
return A.i($async$a1G,v)},
Xh(d){return this.bEl(d)},
bEl(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Xh=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
if(!C.uD(r,t.a.c)){t.z9("View only \u2014 you cannot add members to this shared tree.")
w=1
break}r=t.c
r.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e25(t,d),r,null,!0,!0,x.P),$async$Xh)
case 3:s=f
if(s==null){w=1
break}t.KO()
t.l(new C.e26(t,s))
w=4
return A.b(t.uU(),$async$Xh)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Xh,v)},
a4O(d){return this.cK_(d)},
cK_(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$a4O=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.Q(s)
t=u.c
t.toString
w=2
return A.b(A.cp(null,null,!0,null,new C.e2Y(u,d,new C.up(s.ax.a===B.H)),t,null,!0,!0,x.H),$async$a4O)
case 2:return A.h(null,v)}})
return A.i($async$a4O,v)},
ch_(d){var w=this,v=w.d
v===$&&A.d()
if(C.uD(v,w.a.c))w.Pz(d)
else w.a4O(d)},
ak9(d,e){return this.cBf(d,e)},
cBf(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ak9=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
r=A.Q(r)
s=t.c
if(s==null){w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.e2S(new C.up(r.ax.a===B.H),d,e),s,null,!0,!0,x.H),$async$ak9)
case 3:case 1:return A.h(u,v)}})
return A.i($async$ak9,v)},
Jh(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Jh=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.d
o===$&&A.d()
w=o.y===D.kV?3:5
break
case 3:w=6
return A.b(C.h8E(t.a.c),$async$Jh)
case 6:s=e
o=t.a
r=C.htX(o.e,o.c)
w=!s||!r?7:8
break
case 7:w=9
return A.b(t.ak9(!s,!r),$async$Jh)
case 9:w=1
break
case 8:w=4
break
case 5:if(!C.aRT(o,t.a.c)){t.z9("Only the tree creator can delete this family tree.")
w=1
break}case 4:o=t.c
if(o==null){w=1
break}q=t.d
p=q.b
w=10
return A.b(A.m4(o,"Cancel","Remove",q.y===D.kV?'This removes "'+p+"\" from this phone only. The creator's copy is not affected.":'Delete "'+p+'" permanently? This cannot be undone.',"Remove family tree?"),$async$Jh)
case 10:if(!e||t.c==null){w=1
break}w=11
return A.b(C.aRR(t.a.c,t.d.a),$async$Jh)
case 11:t.a.bU()
o=t.c
if(o==null){w=1
break}A.kJ(o,null)
case 1:return A.h(u,v)}})
return A.i($async$Jh,v)},
abQ(d){return this.bPy(d)},
bPy(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$abQ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=t.d
o===$&&A.d()
if(!C.uD(o,t.a.c)){w=1
break}s=t.d.f
r=d.e
p.a=r
if(r==null||!B.d.aS(s,new C.e27(p))){o=A.U(s)
p.a=A.nN(new A.cR(new A.X(s,new C.e28(d),o.k("X<1>")),new C.e29(),o.k("cR<1,n>")))}q=p.a
if(q==null)q=d.d
t.KO()
t.l(new C.e2a(t,s,d,q))
w=3
return A.b(t.uU(),$async$abQ)
case 3:t.z9(d.b+" was removed. Tap Undo to bring them back.")
case 1:return A.h(u,v)}})
return A.i($async$abQ,v)},
Pz(d){return this.bRL(d)},
bRL(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pz=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
w=!C.uD(r,t.a.c)?3:4
break
case 3:w=5
return A.b(t.a4O(d),$async$Pz)
case 5:w=1
break
case 4:r=t.c
r.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.e2e(t,d),r,null,!0,!0,x.P),$async$Pz)
case 6:s=f
if(s==null){w=1
break}t.KO()
t.l(new C.e2f(t,s))
w=7
return A.b(t.uU(),$async$Pz)
case 7:case 1:return A.h(u,v)}})
return A.i($async$Pz,v)},
cIa(){var w=this,v=w.d
v===$&&A.d()
if(!C.uD(v,w.a.c))return
if(w.e.length===0)return
w.l(new C.e2X(w))
w.uU()},
a_g(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a_g=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=t.d
n===$&&A.d()
if(!C.aRT(n,t.a.c)){t.z9("Only the tree creator can invite collaborators.")
w=1
break}n=t.c
n.toString
n=A.Q(n)
s=$.aA()
r=new A.aw(B.az,s)
q=t.d.e
p=A.bA(new A.O(q,t.gcfv(),A.U(q).k("O<1,n>")).c_(0,new C.e2r()),!0,x.N)
q=t.c
q.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e2s(t,new C.up(n.ax.a===B.H),p,r),q,null,!0,!0,x.y),$async$a_g)
case 3:o=e
r.W$=s
r.V$=0
if(o!==!0||t.c==null){w=1
break}t.KO()
t.l(new C.e2t(t,p))
w=4
return A.b(t.uU(),$async$a_g)
case 4:t.z9("Collaborators updated.")
case 1:return A.h(u,v)}})
return A.i($async$a_g,v)},
cfw(d){return B.a.i(d.toLowerCase())},
cjx(){var w,v,u,t,s,r=this,q=r.c
q.toString
w=r.a.c
v=r.d
v===$&&A.d()
u=C.uD(v,w)
t=r.d
s=C.inQ(t)
C.iyj(q,t.b,u,C.inP(r.d),s,v.a,w)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.up(n),l=p.d
l===$&&A.d()
l=l.f
w=new A.X(l,new C.e34(),A.U(l).k("X<1>")).gI(0)
l=n?B.c4:B.j0
v=A.W(B.a3q,n?B.bt:B.bq,o,o,o,18)
u=x.p
v=A.a([new A.C(A1.CS,A.aM(!1,o,!0,new A.C(B.hv,A.B(A.a([v,B.b9,A.c("Back to Family Trees",o,o,o,o,o,o,A.o(o,o,n?B.bt:B.bq,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),B.m,o,B.e,B.O,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.e35(p,d),o,o,o,o,o,o,o),o),new A.C(B.nJ,p.c1O(m),o)],u)
if(p.d.y===D.kV){t=B.Em.j(0.15)
s=A.p(12)
r=A.M(B.Em.j(0.45),B.r,1)
q=C.HE(p.d,p.a.c)
v.push(new A.C(B.ze,A.r(o,A.B(A.a([D.c3v,B.ar,A.E(A.c("View only \u2014 shared by "+q+". You can keep up to 2 shared trees. Tap a member to view details.",o,o,o,o,o,o,A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,1.35,!0,o,o,o,o,o,o,o,o),o,o,o),1)],u),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(t,o,r,s,o,o,B.o),o,o,o,o,B.hx,o,o,1/0),o))}u=A.a([A.c("Family Tree",o,o,o,o,o,o,A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,15,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b7],u)
if(C.uD(p.d,p.a.c)&&p.e.length!==0)u.push(new C.GW("Undo",B.pO,p.gcI9(),m,o,o))
u.push(new C.GW("Family Book",E.arm,p.gcjw(),m,B.wB,o))
u.push(new C.GW("Family games",B.rb,p.gcjG(),m,B.ax,o))
if(C.uD(p.d,p.a.c))u.push(new C.GW("Display settings",Ai.IJ,p.gckJ(),m,B.b5,o))
u.push(new C.GW("Sync",B.zY,p.gahK(),m,o,o))
t=p.d
if(t.y===D.kV||C.aRT(t,p.a.c)){t=p.d.y===D.kV?"Remove shared tree":"Delete tree"
u.push(new C.GW(t,B.ey,p.gbPI(),m,B.iE,o))}if(C.uD(p.d,p.a.c))u.push(new C.GW("Add member",B.zS,new C.e36(p),m,B.bW,o))
v.push(new A.C(Q.aoa,A.B(u,B.m,o,B.e,B.j,0,o,o),o))
if(p.d.gare()===0){u=A.at(A.c("Add your first member to build the tree.",o,o,o,o,o,o,A.o(o,o,n?B.bt:B.bq,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o)
n=u}else n=A.ch(new C.e37(p,m))
v.push(A.E(n,1))
if(w>0){n=p.f
u=A.W(n?B.a3u:B.Q6,o,o,o,o,o)
v.push(A.at(A.iB(u,A.c(n?"Hide hidden members":""+w+" hidden",o,o,o,o,o,o,o,o,o,o),new C.e38(p),o),o,o,o))}return A.cd(o,l,A.bo(!0,A.x(v,B.B,o,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),o,!1,!1,o,o)},
c1O(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
n.d===$&&A.d()
w=A.p(22)
v=A.a([new A.ad(0,B.I,B.hJ.j(0.35),B.e_,18)],x.V)
u=A.p(22)
t=A.ao(-26,A.W(B.zR,B.c.j(0.08),m,m,m,130),m,m,m,-18,m,m)
s=A.aI(!1,B.a4,!0,m,A.aM(!1,m,!0,A.r(m,D.c6F,B.f,m,m,new A.q(B.c.j(0.16),m,A.M(B.c.j(0.45),B.r,1.5),m,m,m,B.a6),m,46,m,m,m,m,m,46),B.cA,!0,m,m,m,m,m,m,m,m,m,m,m,n.gahK(),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)
r=n.d
q=A.c(r.b,m,1,B.a2,m,m,m,D.fMZ,m,m,m)
r=r.gare()
p=n.d.gare()===1?"member":"members"
o=x.p
p=A.a([s,B.bc,A.E(A.x(A.a([q,B.bD,A.c(""+r+" "+p,m,m,m,m,m,m,A.o(m,m,B.c.j(0.8),m,m,m,m,m,m,m,m,12.5,m,m,B.a7,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.B,m,B.e,B.j,0,B.p),1)],o)
if(C.uD(n.d,n.a.c))p.push(A.aK(m,m,m,m,D.c3I,m,m,m,n.gcuB(),m,m,m,m,"Rename",m))
s=A.B(p,B.m,m,B.e,B.j,0,m,m)
r=n.d.d
q=r?B.iO:B.n2
r=r?"Private":"Public"
r=A.E(n.axH(q,"Privacy",r,n.a.d.w?n.gcH1():m),1)
q=A.E(n.axH(B.zZ,"Tree code",n.d.c,new C.e2g(n)),1)
p=n.d.e.length
p=p===0?"Invite":""+p+" \xb7 Manage"
p=A.a([s,B.ad,A.B(A.a([r,B.aa,q,B.aa,A.E(n.axH(D.bVo,"Collaborators",p,n.gc6K()),1)],o),B.m,m,B.e,B.j,0,m,m)],o)
if(n.d.y===D.kV){s=B.c.j(0.15)
B.d.u(p,A.a([B.P,A.aI(!1,B.a4,!0,A.p(999),A.aM(!1,A.p(999),!0,new A.C(B.hi,A.B(A.a([A.W(B.nU,B.c,m,m,m,14),B.eh,A.c("View only",m,m,m,m,m,m,A_.aYt,m,m,m)],o),B.m,m,B.e,B.O,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.f,s,0,m,m,m,m,m,B.aj)],o))}return A.r(m,A.bB(u,new A.an(B.a0,m,B.ac,B.t,A.a([t,new A.C(A7.Pu,A.x(p,B.B,m,B.e,B.j,0,B.p),m)],o),m),B.ap),B.f,m,m,new A.q(m,m,m,w,v,D.caM,B.o),m,m,m,m,m,m,m,1/0)},
axH(d,e,f,g){var w=null,v=B.c.j(0.14)
return A.aI(!1,B.a4,!0,A.p(14),A.aM(!1,A.p(14),!0,new A.C(K.apx,A.x(A.a([A.W(d,B.c,w,w,w,18),B.at,A.c(e,w,1,B.a2,w,w,w,A.o(w,w,B.c.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,B.Q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.vT,A.c(f,w,1,B.a2,w,w,w,Ac.xV,w,w,w)],x.p),B.m,w,B.e,B.j,0,B.p),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)}}
C.bhH.prototype={
C(d){var w,v,u,t=null,s=this.d,r=s.a
if(r.gar(r)&&s.c.length===0)return B.bL
w=s.d
v=s.e
u=A.a([A.b4(t,t,t,new C.bhK(s,t),new A.au(w,v))],x.p)
r=r.gdT(r)
B.d.u(u,r.dW(r,new C.dk7(this),x.l))
r=s.c
B.d.u(u,new A.O(r,new C.dk8(this),A.U(r).k("O<1,w>")))
return new A.C(B.uT,new A.a6(w,v,new A.an(B.a0,t,B.ac,B.f,u,t),t),t)}}
C.Ld.prototype={}
C.H0.prototype={}
C.bhJ.prototype={
gbmf(){var w,v=this,u=v.r
if(u!=null)return u+16
u=v.f
if(u==null)return v.d/2
w=v.a.h(0,u)
if(w==null)return v.d/2
return w.b.a+16}}
C.aLE.prototype={}
C.bhK.prototype={
bRm(d,e,f,g){var w,v,u,t,s,r,q=f.a<=g.a,p=q?f:g,o=q?g:f,n=p.a+28+3,m=o.a-28-3
if(m<=n+2)return
w=(p.b+o.b)/2
q=$.T()
v=A.K()
v.r=B.bG.j(0.75).gp(0)
v.c=2
v.d=B.bF
d.ah(new A.k(n,w),new A.k(m,w),v)
u=(n+m)/2
t=new A.aG(q.r,B.ai,null,null,A.a([],x.v))
q=w+5.5
t.E(new A.b0(u,q))
s=w-1.1
r=w-8.8
t.E(new A.i3(u-9.9,s,u-4.95,r,u,w-3.0250000000000004))
t.E(new A.i3(u+4.95,r,u+9.9,s,u,q))
t.E(new A.by())
q=A.K()
q.r=B.c.gp(0)
d.O(new A.k(u,w),9,q)
q=A.K()
q.r=B.bG.gp(0)
d.ae(t,q)},
bRj(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(a0.length===0)return
B.d.b_(a0,new C.dks())
w=f.b
v=w+(B.d.gH(a0).b-w)/2
u=B.d.aS(a0,new C.dkt(f))
t=new A.O(a0,new C.dku(f),A.U(a0).k("O<1,F>")).c_(0,new C.dkv()).cL(0,1/0,B.pf)
w=f.a
d.ah(f,new A.k(w,u?v:v-Math.min(10,t/2)),e)
for(s=a0.length,r=x.v,q=0;q<a0.length;a0.length===s||(0,A.H)(a0),++q){p=a0[q]
o=p.a
n=o-w
m=Math.abs(n)
if(m<0.5){d.ah(new A.k(o,v),p,e)
continue}l=J.m6(n)
k=Math.min(10,m/2)
m=$.T()
j=A.a([],r)
i=new A.aG(m.r,B.ai,null,null,j)
j.push(new A.b0(w,v-k))
i.aa()
m=l*k
h=new A.cs(w,v,w+m,v)
j.push(h)
g=i.f
if(g!=null)h.ai(g)
i.aa()
m=new A.aq(o-m,v)
j.push(m)
h=i.f
if(h!=null)m.ai(h)
i.aa()
m=new A.cs(o,v,o,v+k)
j.push(m)
h=i.f
if(h!=null)m.ai(h)
i.aa()
o=new A.aq(o,p.b)
j.push(o)
m=i.f
if(m!=null)o.ai(m)
i.aa()
d.ae(i,e)}},
a2(d,e){var w,v,u,t,s,r
$.T()
w=A.K()
w.r=B.bW.j(0.75).gp(0)
w.c=2.2
w.b=B.ab
w.d=B.bF
w.e=B.dM
for(v=this.b.b,u=v.length,t=0;s=v.length,t<s;v.length===u||(0,A.H)(v),++t){r=v[t]
s=r.d
if(s!=null&&s.length!==0)this.bRj(d,w,r.a,s)
else{if(!r.c){s=r.b
s=!(0===s.a&&0===s.b)}else s=!1
if(s)d.ah(r.a,r.b,w)}}for(t=0;t<v.length;v.length===s||(0,A.H)(v),++t){r=v[t]
if(r.c)this.bRm(d,w,r.a,r.b)}},
aH(d){return d.b!==this.b}}
C.blw.prototype={
gcvQ(){var w=this.c
if(B.a.i(w.y).length!==0)return B.aG1
switch(w.c.a){case 0:return D.d44
case 1:return D.dhW
case 2:return D.dBJ}},
gccJ(){var w=this.c,v=C.hFS(w.w),u=C.hFS(w.y)
w=v!=null
if(w&&u!=null)return v+" \u2013 "+u
if(w)return"b. "+v
if(u!=null)return"\u2020 "+u
return""},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=t.gcvQ(),p=t.c,o=A.bGh(p.f),n=t.gccJ(),m=x.V,l=A.a([new A.ad(0,B.I,B.d.gak(q).j(0.35),B.cZ,10)],m),k=r?B.aD:B.c,j=A.M(r?B.aD:B.c,B.r,2)
if(o!=null)w=A.tX(B.A,s,B.cj,B.c1,!1,s,o,!1,s,s)
else{w=A.a([B.d.gH(q).j(0.18),B.d.gak(q).j(0.28)],x.O)
v=B.a.i(p.b)
v=v.length===0?"?":v[0].toUpperCase()
w=A.r(B.A,A.c(v,s,s,s,s,s,s,A.o(s,s,B.d.gak(q),s,s,s,s,s,s,s,s,20,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.q(s,s,s,s,s,new A.ab(B.a5,B.a9,B.x,w,s,s),B.o),s,s,s,s,s,s,s,s)}v=x.p
l=A.a([A.r(s,A.r(s,A.ib(w,B.ap),B.f,s,s,new A.q(k,s,j,s,s,s,B.a6),s,s,s,s,s,s,s,s),B.f,s,s,new A.q(s,s,s,s,l,new A.ab(B.aC,B.aH,B.x,q,s,s),B.a6),s,56,s,s,B.D7,s,s,56)],v)
k=t.d
if(k>0){j=A.p(10)
w=A.M(r?B.aD:B.c,B.r,1.5)
l.push(A.ao(s,A.r(s,A.c(""+k,s,s,s,s,s,s,D.fXu,s,s,s),B.f,s,s,new A.q(B.cl,s,w,j,s,s,B.o),s,s,s,s,D.bMi,s,s,s),s,s,s,-6,-4,s))}k=r?B.cq:B.c
j=A.p(8)
w=A.M(B.d.gH(q).j(0.35),B.r,1)
m=A.a([new A.ad(0,B.I,B.w.j(r?0.3:0.06),B.dV,6)],m)
p=B.a.i(p.b)
u=p.length
if(u<=24)u=9.5
else u=u<=32?8.2:7.2
p=A.a([A.c(p,s,4,s,s,s,s,A.o(s,s,r?B.c:B.cq,s,s,s,s,s,s,s,s,u,s,s,B.F,s,1.15,!0,s,s,s,s,s,s,s,s),B.K,s,s)],v)
if(n.length!==0)p.push(A.c(n,s,1,s,s,s,s,A.o(s,s,r?B.aR:B.bq,s,s,s,s,s,s,s,s,7.5,s,s,B.a7,s,1.1,!0,s,s,s,s,s,s,s,s),s,s,s))
return A.ax(s,new A.a6(84,112,A.x(A.a([new A.an(B.a0,s,B.ac,B.f,l,s),B.at,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,D.ba9,new A.q(k,s,w,j,m,s,B.o),s,s,s,s,D.bMt,s,s,s)],v),B.m,s,B.e,B.j,0,B.p),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,!1,B.a3)}}
C.bgK.prototype={
a2(d,e){var w,v,u,t,s
$.T()
w=A.K()
v=this.b
u=v?B.c:D.bn9
w.r=u.j(v?0.05:0.09).gp(0)
for(v=e.b,u=e.a,t=10;t<v;t+=20)for(s=10;s<u;s+=20)d.O(new A.k(s,t),1,w)},
aH(d){return d.b!==this.b}}
C.bzv.prototype={
C(d){var w=this,v=null,u=new C.foi(w),t=w.c,s=t?B.cq:B.c,r=A.p(12),q=u.$3(B.i3,"Zoom in",w.d),p=A.r(v,v,B.f,t?B.bB:B.fn,v,v,v,1,v,v,v,v,v,22),o=u.$3(B.xi,"Zoom out",w.e)
return A.aI(!1,B.a4,!0,r,A.x(A.a([q,p,o,A.r(v,v,B.f,t?B.bB:B.fn,v,v,v,1,v,v,v,v,v,22),u.$3(D.bVf,"Fit the whole tree",w.f)],x.p),B.m,v,B.e,B.O,0,B.p),B.f,s,4,v,B.dL,v,v,v,B.aj)}}
C.boM.prototype={
C(d){var w=this,v=null,u=B.bW.j(0.15),t=A.M(B.bW,B.r,2),s=w.e,r=x.p
t=A.ax(v,A.r(v,A.x(A.a([A.W(s?B.a3u:B.Q6,B.bW,v,v,v,22),A.c("+"+w.c,v,v,v,v,v,v,D.fTB,v,v,v)],r),B.m,v,B.bb,B.j,0,B.p),B.f,v,v,new A.q(u,v,t,v,v,v,B.a6),v,56,v,v,v,v,v,56),B.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,!1,B.a3)
u=A.a([t,B.ak,A.c(s?"SHOW LESS":"MORE KIDS",v,v,v,v,v,v,D.fRv,B.K,v,v)],r)
if(s){t=A.a([B.ak],r)
s=w.d
B.d.u(t,new A.O(s,new C.eYX(w),A.U(s).k("O<1,w>")))
B.d.u(u,t)}return new A.a6(84,v,A.x(u,B.m,v,B.e,B.j,0,B.p),v)}}
C.a13.prototype={
S(){return new C.aEr()},
bU(){return this.Q.$0()},
ge5(){return this.w}}
C.aEr.prototype={
a1(){var w,v,u,t,s,r=this,q=null
r.a3()
w=r.a
v=w.d
u=v==null
t=u?q:v.b
if(t==null)t=""
s=$.aA()
r.d!==$&&A.aW()
r.d=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.r
if(t==null)t=""
r.e!==$&&A.aW()
r.e=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.w
if(t==null)t=""
r.f!==$&&A.aW()
r.f=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.x
if(t==null)t=""
r.r!==$&&A.aW()
r.r=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.y
if(t==null)t=""
r.w!==$&&A.aW()
r.w=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.z
if(t==null)t=""
r.x!==$&&A.aW()
r.x=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.c
r.y=t==null?D.zq:t
t=u?q:v.d
r.z=t==null?w.f:t
r.Q=u?q:v.e
r.as=u?q:v.f
t=u?q:v.Q
if(t==null)w=C.ipm(w.r,w.f)
else w=t
r.at=w
w=u?q:v.at
r.ax=w==null?0:w
w=u?q:v.as
r.ay=w===!0},
t(){var w,v=this,u=v.d
u===$&&A.d()
w=u.W$=$.aA()
u.V$=0
u=v.e
u===$&&A.d()
u.W$=w
u.V$=0
u=v.f
u===$&&A.d()
u.W$=w
u.V$=0
u=v.r
u===$&&A.d()
u.W$=w
u.V$=0
u=v.w
u===$&&A.d()
u.W$=w
u.V$=0
u=v.x
u===$&&A.d()
u.W$=w
u.V$=0
v.a4()},
R6(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$R6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
o=C.htX(p.y,p.w)
w=3
return A.b(A.lU(t.a.w,B.Ko),$async$R6)
case 3:n=e
w=!o&&!n&&!t.a.x.w?4:5
break
case 4:p=t.c
p.toString
s=t.a
r=s.x
w=6
return A.b(C.b2m(0,s.y,p,"Subscribe to upload family photos (30 days).",s.z,"Family Tree Photos",r),$async$R6)
case 6:if(!e||t.c==null){w=1
break}p=t.a
C.i_Z(p.y,p.w)
t.a.bU()
case 5:w=7
return A.b(A.E6(78,800),$async$R6)
case 7:q=e
if(q!=null&&t.c!=null)t.l(new C.dyx(t,q))
case 1:return A.h(u,v)}})
return A.i($async$R6,v)},
ccI(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.d
k===$&&A.d()
w=B.a.i(k.a.a).toUpperCase()
if(w.length===0)return
k=l.c
k.toString
v=l.a.d
if(v==null)v=new C.ic(B.n.v(1000*Date.now()),w,D.zq,null,null,null,"","","","","",1,!1,0)
u=l.y
u===$&&A.d()
t=l.z
s=l.Q
r=l.as
q=l.e
q===$&&A.d()
q=B.a.i(q.a.a)
p=l.f
p===$&&A.d()
p=B.a.i(p.a.a)
o=l.r
o===$&&A.d()
o=B.a.i(o.a.a)
n=l.w
n===$&&A.d()
n=B.a.i(n.a.a)
m=l.x
m===$&&A.d()
m=B.a.i(m.a.a)
s=v.aGR(p,l.at,o,n,u,l.ay,w,q,m,t,r,s,l.ax)
A.a8(k,!1).P(s)},
abs(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$abs=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a.d
r=s==null?null:B.a.i(s.b)
if(r==null)r=""
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dyw(r),s,null,!0,!0,x.y),$async$abs)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.c
s.toString
A.a8(s,!1).P(null)
s=t.a.as
if(s!=null)s.$0()
case 1:return A.h(u,v)}})
return A.i($async$abs,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.H,i=new C.up(j),h=l.a.e,g=A.U(h).k("X<1>"),f=A.A(new A.X(h,new C.dyG(l),g),g.k("L.E"))
h=j?B.ei:B.c
g=A.p(22)
w=l.a.c
v=x.p
w=A.a([new A.C(D.bKL,A.c(w,k,k,k,k,k,k,A.o(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,17,k,k,B.u,k,k,!0,k,0.3,k,k,k,k,k,k),B.K,k,k),k)],v)
u=l.a
if(u.as!=null&&u.d!=null)w.push(A.ao(k,A.fG(A.aM(!1,k,!0,new A.C(B.nM,A.W(B.ey,B.pt,k,k,k,17),k),B.cA,!0,k,k,k,k,k,k,k,k,k,k,k,l.gbMi(),k,k,k,k,k,k,k),k,"Delete member",k,k,k),k,k,k,0,k,k))
u=j?B.js:B.ju
t=A.bGh(l.as)
if(l.as==null)s=A.W(B.pE,j?B.bt:B.bq,k,k,k,40)
else s=k
s=A.at(A.ax(k,new A.an(B.a0,k,B.ac,B.t,A.a([A.hD(u,t,s,k,42),A.ao(0,A.hD(B.bW,k,D.bYb,k,14),k,k,k,0,k,k)],v),k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,l.gccG(),k,k,k,k,k,k,!1,B.a3),k,k,k)
t=l.d
t===$&&A.d()
t=C.aEt(t,"Full name",B.nO,1,1,i,B.nc)
u=l.y
u===$&&A.d()
u=A.x(A.a([t,B.Y,new C.blu(i,u,new C.dyH(l),k)],v),B.m,k,B.e,B.j,0,B.p)
t=A.c("1. Parent",k,k,k,k,k,k,A.o(k,k,j?B.bt:B.bq,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
r=l.z
q=x.ac
p=A.a([D.bEe],q)
o=l.a.e
B.d.u(p,new A.O(o,new C.dyI(),A.U(o).k("O<1,f0<n?>>")))
o=x.bw
n=A.c("2. Spouse",k,k,k,k,k,k,A.o(k,k,j?B.bt:B.bq,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
m=l.Q
q=A.a([D.bEg],q)
B.d.u(q,new A.O(f,new C.dyK(),A.U(f).k("O<1,f0<n?>>")))
o=A.x(A.a([t,B.ak,new C.afd(i,r,"Who is their parent?",p,new C.dyL(l),k,o),B.ay,n,B.ak,new C.afd(i,m,"Who is their spouse / partner?",q,new C.dyM(l),k,o)],v),B.al,k,B.e,B.j,0,B.p)
q=l.f
q===$&&A.d()
q=C.aEt(q,"Birth date",D.arb,1,1,i,k)
m=l.r
m===$&&A.d()
m=C.aEt(m,"Birth place",B.a3P,1,1,i,k)
n=l.w
n===$&&A.d()
n=C.aEt(n,"Date of death (if deceased)",D.atv,1,1,i,k)
p=l.x
p===$&&A.d()
p=C.aEt(p,"Occupation",Ae.Rd,1,1,i,k)
r=l.e
r===$&&A.d()
r=A.a([new A.an(B.A,k,B.ac,B.t,w,k),B.ay,s,B.bI,new C.afe(i,"Identity",u,k),B.ad,new C.afe(i,"Family links",o,k),B.ad,new C.afe(i,"Life details",A.x(A.a([q,B.Y,m,B.Y,n,B.Y,p,B.Y,C.aEt(r,"Notes",B.lo,5,3,i,k)],v),B.m,k,B.e,B.j,0,B.p),k),B.ad,new C.aEs(i,"Child order",l.cl_(l.at),new C.dyN(l),new C.dyO(l),k)],v)
w=l.a
u=w.d
if(u!=null)w=C.hiV(w.r,u.a).length!==0
else w=!1
if(w){w=l.ax
u=w===0?"Uses tree default":"Show "+w+", rest in menu"
w=w>0?new C.dyP(l):k
B.d.u(r,A.a([B.Y,new C.aEs(i,"Visible in tree",u,w,new C.dyQ(l),k)],v))}r.push(B.Y)
w=j?B.js:B.ju
u=A.p(14)
t=A.M(j?B.en:B.bN,B.r,1)
s=A.c("Hidden member",k,k,k,k,k,k,A.o(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.Q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r.push(A.r(k,A.j7(k,B.bW,k,B.af,k,new C.dyR(l),k,A.c("Hide from the tree canvas",k,k,k,k,k,k,A.o(k,k,j?B.bt:B.bq,k,k,k,k,k,k,k,k,11,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,s,l.ay),B.f,k,k,new A.q(w,k,t,u,k,k,B.o),k,k,k,k,B.anN,k,k,k))
r.push(B.bI)
w=j?B.aQ:B.aD
j=j?B.en:B.bN
r.push(A.B(A.a([A.E(A.ec(B.qe,new C.dyJ(d),A.dq(k,k,k,k,k,k,k,k,k,w,k,k,B.cB,k,new A.bc(A.p(14),B.a1),new A.az(j,1,B.r,-1),k,k,k,k)),1),B.bc,A.E(A.bS(D.fuj,k,l.gccH(),A.br(B.b3,k,k,0,B.c,k,B.cB,k,new A.bc(A.p(14),B.a1),k,k,k)),2)],v),B.m,k,B.e,B.j,0,k,k))
r.push(B.at)
return A.es(B.fa,k,B.af,h,new A.a6(420,k,A.cf(A.x(r,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),k),D.aoI,k,B.anZ,new A.bc(g,B.a1),k,k)},
cl_(d){var w=B.n.F(d,100)
if(w>=11&&w<=13)return""+d+"th child"
w=""+d
switch(B.n.F(d,10)){case 1:return w+"st child"
case 2:return w+"nd child"
case 3:return w+"rd child"
default:return w+"th child"}}}
C.afe.prototype={
C(d){var w=null,v=this.c.a,u=A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.o(w,w,v?B.bt:B.bq,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.js:B.ju,s=A.p(16)
return A.x(A.a([new A.C(B.a2k,u,w),A.r(w,this.e,B.f,w,w,new A.q(t,w,A.M(v?B.en:B.bN,B.r,1),s,w,w,B.o),w,w,w,w,B.bg,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)}}
C.blv.prototype={
C(d){var w,v=this,u=null,t=v.c.a,s=t?B.ei:B.c,r=A.p(12),q=A.M((t?B.en:B.bN).j(0.85),B.r,1),p=v.r
if(p==null)p=B.as
w=A.o(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,14,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u)
return A.r(u,A.aQ(u,B.M,!1,u,!0,B.t,u,A.aS(),v.d,u,u,u,u,u,2,A.bC(u,B.f3,u,B.tj,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.o(u,u,t?B.bt:B.bq,u,u,u,u,u,u,u,u,u,u,u,B.cE,u,u,!0,u,u,u,u,u,u,u,u),v.e,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,A.W(v.f,B.bW,u,u,u,20),u,u,u,u,u,u,u,u,u,u,u,u),B.y,!0,u,!0,u,!1,u,B.am,u,u,u,u,u,u,u,u,u,v.x,v.w,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ag,u,u,u,u,u,u,u,u,u,u,u,w,!0,B.a8,u,p,u,u,u,u),B.f,u,u,new A.q(s,u,q,r,u,u,B.o),u,u,u,u,u,u,u,u)}}
C.afd.prototype={
C(d){var w=this,v=null,u=w.c.a,t=u?B.ei:B.c,s=A.p(12),r=A.M((u?B.en:B.bN).j(0.85),B.r,1),q=A.W(B.v5,u?B.bt:B.bq,v,v,v,v),p=A.o(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,14,v,v,B.a7,v,v,!0,v,v,v,v,v,v,v,v),o=u?B.ei:B.c
return A.r(v,new A.ET(A.a6r(v,o,A.c(w.f,v,v,v,v,v,v,A.o(v,v,u?B.bt:B.bq,v,v,v,v,v,v,v,v,v,v,v,B.cE,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q,!1,!0,w.r,w.w,p,v,w.d,w.$ti.c),v),B.f,v,v,new A.q(t,v,r,s,v,v,B.o),v,v,v,v,B.lj,v,v,v)}}
C.blu.prototype={
C(d){var w=new C.dyS(this)
return A.B(A.a([w.$3(D.x1,"Male",B.QV),B.aa,w.$3(D.oE,"Female",B.QG),B.aa,w.$3(D.zq,"Other",B.nR)],x.p),B.m,null,B.e,B.j,0,null,null)}}
C.aEs.prototype={
C(d){var w=this,v=null,u=w.c,t=u.a,s=t?B.js:B.ju,r=A.p(14),q=A.M(t?B.en:B.bN,B.r,1),p=A.c(w.d,v,v,v,v,v,v,A.o(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,13,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),o=x.p
return A.r(v,A.B(A.a([A.E(A.x(A.a([p,A.c(w.e,v,v,v,v,v,v,A.o(v,v,t?B.bt:B.bq,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.B,v,B.e,B.j,0,B.p),1),new C.aKH(u,B.xi,w.f,v),B.b9,new C.aKH(u,B.i3,w.r,v)],o),B.m,v,B.e,B.j,0,v,v),B.f,v,v,new A.q(s,v,q,r,v,v,B.o),v,v,v,v,B.ek,v,v,v)}}
C.aKH.prototype={
C(d){var w,v,u,t,s=this,r=null,q=s.e,p=q!=null
if(p)w=B.bW.j(0.12)
else w=s.c.a?B.ei:B.c
v=A.p(10)
u=A.p(10)
if(p)t=B.bW
else t=(s.c.a?B.bt:B.bq).j(0.4)
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,new A.a6(36,36,A.W(s.d,t,r,r,r,20),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,w,0,r,r,r,r,r,B.aj)}}
C.aff.prototype={
bVq(d){switch(d.a){case 0:return B.bW
case 1:return B.bG
case 2:return B.cG}},
bVr(d){switch(d.a){case 0:return"Male"
case 1:return"Female"
case 2:return"Not specified"}},
aeQ(d){var w,v,u,t
if(d==null||d.length===0)return"\u2014"
for(w=this.d.f,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===d)return t.b}return"\u2014"},
Bt(d,e,f){var w,v,u,t,s,r,q,p=null,o=B.a.i(e)
if(o.length===0)o="\u2014"
w=this.e.a
v=w?B.ei:B.c
u=A.p(12)
t=A.M((w?B.en:B.bN).j(0.85),B.r,1)
s=x.p
r=A.a([],s)
B.d.u(r,A.a([A.W(f,B.bW,p,p,p,18),B.ar],s))
q=A.c(d.toUpperCase(),p,p,p,p,p,p,A.o(p,p,w?B.bt:B.bq,p,p,p,p,p,p,p,p,9,p,p,B.F,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
r.push(A.E(A.x(A.a([q,B.at,A.c(o,p,p,p,p,p,p,A.o(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,14,p,p,B.Q,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.B,p,B.e,B.j,0,B.p),1))
return A.r(p,A.B(r,B.B,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(v,p,t,u,p,p,B.o),p,p,p,B.cw,B.CQ,p,p,1/0)},
ag4(d,e){var w=null,v=this.e.a,u=A.c(d.toUpperCase(),w,w,w,w,w,w,A.o(w,w,v?B.bt:B.bq,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.js:B.ju,s=A.p(16),r=A.M(v?B.en:B.bN,B.r,1)
return A.x(A.a([new A.C(B.a2k,u,w),A.r(w,A.x(e,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(t,w,r,s,w,w,B.o),w,w,w,w,B.bX,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)},
C(d){var w,v,u,t,s=this,r=null,q=s.d,p=s.c,o=C.hL8(q,p),n=p.c,m=s.bVq(n),l=A.bGh(p.f),k=s.e.a,j=k?B.ei:B.c,i=A.p(22),h=p.b,g=A.c(h,r,r,r,r,r,r,A.o(r,r,k?B.aQ:B.aD,r,r,r,r,r,r,r,r,18,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),B.K,r,r)
q=q.y===D.kV?"Shared family tree \xb7 view only":"Member profile"
q=A.c(q,r,r,r,r,r,r,A.o(r,r,k?B.bt:B.bq,r,r,r,r,r,r,r,r,12,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),B.K,r,r)
w=A.M(m,B.r,3)
v=A.a([new A.ad(0,B.I,m.j(0.25),B.J,12)],x.V)
u=m.j(0.12)
w=A.at(A.r(r,A.hD(u,l,l==null?A.W(B.pE,m,r,r,r,48):r,r,52),B.f,r,r,new A.q(r,r,w,r,v,r,B.a6),r,r,r,r,B.ex,r,r,r),r,r,r)
v=m.j(0.14)
u=A.p(20)
t=A.M(m.j(0.45),B.r,1)
u=A.at(A.r(r,A.c(s.bVr(n),r,r,r,r,r,r,A.o(r,r,m,r,r,r,r,r,r,r,r,12,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),B.f,r,r,new A.q(v,r,t,u,r,r,B.o),r,r,r,r,B.mh,r,r,r),r,r,r)
t=x.p
h=A.a([s.Bt("Full name",h,B.nO)],t)
if(o>0)h.push(s.Bt("Child order","#"+o,B.QM))
q=A.a([g,B.at,q,B.aO,w,B.Y,u,B.bI,s.ag4("Identity",h),B.ad,s.ag4("Life details",A.a([s.Bt("Birth date",p.w,D.arb),s.Bt("Birth place",p.x,B.a3P),s.Bt("Date of death",p.y,D.atv),s.Bt("Occupation",p.z,Ae.Rd)],t)),B.ad,s.ag4("Family links",A.a([s.Bt("1. Parent",s.aeQ(p.d),B.I6),s.Bt("2. Spouse",s.aeQ(p.e),B.Im)],t))],t)
n=p.r
if(B.a.i(n).length!==0)B.d.u(q,A.a([B.ad,s.ag4("Notes",A.a([s.Bt("Notes",n,B.lo)],t))],t))
q.push(B.bI)
q.push(A.bS(B.M3,r,new C.dz2(d),A.br(B.b3,r,r,r,r,r,B.cB,r,new A.bc(A.p(14),B.a1),r,r,r)))
q=A.cf(A.x(q,B.al,r,B.e,B.O,0,B.p),B.t,r,B.y,r,r,B.zg,r,r,B.ah)
n=k?B.js:B.ju
h=A.M(k?B.en:B.bN,B.r,1)
return A.eX(r,j,new A.cV(B.m_,new A.an(B.a0,r,B.ac,B.t,A.a([q,A.ao(r,A.r(r,new Am.Ar(s.cCk(),"family-member-"+p.a,"en",B.b3,20,r,B.HS,r),B.f,r,r,new A.q(n,r,h,r,r,r,B.a6),r,r,D.hLl,r,r,r,r,r),r,r,r,8,8,r)],t),r),r),r,r,r,B.HG,r,B.dh,r,new A.bc(i,B.a1),r)},
cCk(){var w,v,u=this.c,t=A.a([B.a.i(u.b)],x.s),s=B.a.i(u.w),r=s.length===0
if(!r||B.a.i(u.x).length!==0){s=!r?" on "+s:""
r=B.a.i(u.x)
r=r.length!==0?" in "+r:""
t.push("Born"+s+r)}s=B.a.i(u.y)
if(s.length!==0)t.push("Died on "+s)
s=B.a.i(u.z)
if(s.length!==0)t.push("Work: "+s)
w=this.aeQ(u.d)
if(w!=="\u2014")t.push("Parent: "+w)
v=this.aeQ(u.e)
if(v!=="\u2014")t.push("Spouse: "+v)
s=B.a.i(u.r)
if(s.length!==0)t.push(s)
return new A.X(t,new C.dz1(),x.U).aJ(0,".\n")}}
C.GW.prototype={
C(d){var w,v=this,u=null,t=v.r
if(t==null)t=v.f.a?B.bt:B.bq
w=t.j(v.f.a?0.14:0.08)
return new A.C(B.qV,A.fG(A.aI(!1,B.a4,!0,A.p(8),A.aM(!1,A.p(8),!0,new A.a6(30,30,A.W(v.d,t,u,u,u,16),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,v.e,u,u,u,u,u,u,u),B.f,w,0,u,u,u,u,u,B.aj),u,v.c,u,u,u),u)}}
C.as3.prototype={
fz(){var w,v,u=this,t=x.N,s=A.S(t,x.z)
s.n(0,"marker","ngmyFamilyTreeSync")
s.n(0,"version",1)
s.n(0,"code",u.a)
s.n(0,"ownerEmail",u.b)
s.n(0,"exportedAt",u.d.ac().al())
w=u.c
v=A.U(w).k("O<1,a7<n,@>>")
w=A.A(new A.O(w,new C.chc(),v),v.k("ak.E"))
s.n(0,"trees",w)
w=u.e
if(w.a!==0)s.n(0,"familyBooks",w.j6(w,new C.chd(),t,x.fO))
return s}}
C.as4.prototype={
S(){return new C.aFZ(A.a([],x.bF))},
gd4(){return this.c}}
C.aFZ.prototype={
a1(){this.a3()
this.KV()},
KV(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$KV=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.chg(t.a.c),$async$KV)
case 3:r=e
w=4
return A.b(C.BC(t.a.c),$async$KV)
case 4:q=e
p=t.a
if(!p.r)s=p.e||J.uS(q,new C.e3h(t))
else s=!1
if(t.c==null){w=1
break}t.l(new C.e3i(t,r,s))
case 1:return A.h(u,v)}})
return A.i($async$KV,v)},
zL(d){var w=null,v=this.c
if(v==null)return
v.L(x.q).f.T(A.b6(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
LK(d,e){return this.cKJ(d,e)},
cKJ(d,e){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this
var $async$LK=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.r){w=1
break}q.l(new C.e3m(q,e))
t=3
w=6
return A.b(d.$0(),$async$LK)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null){q.l(new C.e3n(q))
$.eJ.mV()}w=r.pop()
break
case 5:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$LK,v)},
Z_(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Z_=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.ra(r,s.c,s.e),$async$Z_)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LK(new C.e3e(t),"Preparing download\u2026"),$async$Z_)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Z_,v)},
Z2(d){return this.bTn(d)},
bTn(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Z2=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.ra(r,s.c,s.e),$async$Z2)
case 3:if(!f||t.c==null){w=1
break}w=4
return A.b(t.LK(new C.e3f(t,d),"Preparing file\u2026"),$async$Z2)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Z2,v)},
ai6(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m
var $async$ai6=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.zR.cp().VB(B.a7o,B.x2,!0),$async$ai6)
case 7:r=e
o=r
q=o==null?null:J.eD(o.a)
if(q==null){u=null
w=1
break}if(q.c!=null){o=q.c
o.toString
o=!B.aG.gar(o)}else o=!1
if(o){o=q.c
o.toString
o=A.jT(o,0,null)
u=o
w=1
break}t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.ac(m)
$.am.$1("[family tree sync pick] file_picker: "+A.v(p))
w=6
break
case 3:w=2
break
case 6:u=A.Mq()
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ai6,v)},
ZE(d){return this.c2J(d)},
c2J(d){var w=0,v=A.j(x.H),u=this
var $async$ZE=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.LK(new C.e3g(u,d),"Restoring family trees\u2026"),$async$ZE)
case 2:return A.h(null,v)}})
return A.i($async$ZE,v)},
ZD(){var w=0,v=A.j(x.H),u,t=this,s
var $async$ZD=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ai6(),$async$ZD)
case 3:s=e
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(t.ZE(s),$async$ZD)
case 4:case 1:return A.h(u,v)}})
return A.i($async$ZD,v)},
a3V(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3V=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.ra(r,s.c,s.e),$async$a3V)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LK(new C.e3l(t),"Creating QR code\u2026"),$async$a3V)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a3V,v)},
a3u(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3u=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!A.HI()){t.zL("Use a phone camera to scan, or upload the backup file on desktop.")
w=1
break}s=t.c
s.toString
w=3
return A.b(A.a8(s,!1).cg(A.ek(new C.e3j(),!0,null,x.N)),$async$a3u)
case 3:r=e
w=r!=null&&B.a.i(r).length!==0?4:5
break
case 4:w=6
return A.b(t.ZE(r),$async$a3u)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$a3u,v)},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===B.H,n=o?B.Cg:B.j0,m=o?D.am7:B.aQ,l=o?B.aM:B.bN,k=o?B.aQ:B.aD,j=new C.dkw(n,m,l,k,o?B.bQ:B.bq)
l=A.aK(p,p,p,p,A.W(B.eS,k,p,p,p,20),p,p,p,new C.e3p(d),p,p,p,p,p,p)
w=q.a.r?"Restore family tree":"Family tree sync"
w=A.ff(p,p,p,!0,!0,n,p,1,!0,p,0,!1,p,!1,p,p,l,p,!0,0,p,p,p,p,A.c(w,p,p,p,p,p,p,A.o(p,p,k,p,p,p,p,p,p,p,p,17,p,p,B.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
l=q.a
v=l.r
l=l.e
u=x.p
t=A.a([],u)
if(q.e){s=q.a.e?"Scannable backup":"2 scans max"
B.d.u(t,A.a([A.E(C.dk4(!0,B.jE,B.aI,B.aI,q.r?p:q.gcB3(),j,s,"Show restore QR"),1),B.ar],u))}s=q.e
r=q.r?p:q.gcxb()
t.push(A.E(C.dk4(!s,B.jF,B.b2,B.bj,r,j,"From another phone","Scan QR to restore"),1))
t=A.B(t,B.m,p,B.e,B.j,0,p,p)
r=A.a([],u)
if(q.e)B.d.u(r,A.a([A.E(C.dk4(!1,B.hz,B.b3,B.bW,q.r?p:q.gbTh(),j,"Photos & books included","Download all trees"),1),B.ar],u))
s=q.a.r?"Restore shared file":"From saved file"
r.push(A.E(C.dk4(!1,S.A_,B.av,B.aW,q.r?p:q.gc2G(),j,s,"Upload backup file"),1))
l=A.a([new C.bhI(v,l,p),B.lT,new C.aes(j,"QR restore",p),B.Y,t,B.ds,new C.aes(j,"Backup files",p),B.Y,A.B(r,B.m,p,B.e,B.j,0,p,p)],u)
if(q.e&&J.aa(q.d)>1&&q.a.f==null){v=A.a([B.lT,new C.aes(j,"One tree",p),B.Y],u)
B.d.u(v,J.b9(q.d,new C.e3q(q,j),x.l))
B.d.u(l,v)}l=A.a([A.cj(l,p,p,AG.aoV,p,p,B.ah,!1)],u)
if(q.r){v=A.p(18)
t=A.M(B.b3.j(0.35),B.r,1)
s=A.a([new A.ad(0,B.I,B.w.j(o?0.3:0.1),B.e_,20)],x.V)
r=q.f
if(r==null)r="Working\u2026"
l.push(A.ao(24,A.bo(!0,A.r(p,A.B(A.a([D.fAj,B.bc,A.E(A.c(r,p,p,p,p,p,p,A.o(p,p,k,p,p,p,p,p,p,p,p,13,p,p,B.Q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),1)],u),B.m,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(m,p,t,v,s,p,B.o),p,p,p,p,Y.HK,p,p,p),!0,!1,B.af,!0,!1),p,p,20,20,p,p))}return A.cd(w,n,new A.an(B.a0,p,B.ac,B.t,l,p),p,!1,!1,p,p)}}
C.dkw.prototype={}
C.bhI.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w="Upload a file or scan a QR from someone who shared their tree. View only until you create your own tree."
else w=this.e?"Photos and family books stay on this device. Admin skips cloud codes.":"Full trees stay local. QR works 2 times \u2014 names & dates sync to cloud only."
v=A.p(24)
u=A.a([new A.ad(0,B.I,B.b3.j(0.32),B.kC,28)],x.V)
t=A.ao(p,A.W(B.vg,B.c.j(0.07),p,p,p,110),p,p,p,-20,-10,p)
s=B.c.j(0.16)
r=A.p(18)
q=x.p
return A.r(p,new A.an(B.a0,p,B.ac,B.t,A.a([t,new A.C(B.ag,A.B(A.a([A.r(p,D.c6a,B.f,p,p,new A.q(s,p,A.M(B.c.j(0.35),B.r,1.5),r,p,p,B.o),p,56,p,p,p,p,p,56),Z.vR,A.E(A.x(A.a([D.h1x,B.P,A.c(w,p,p,p,p,p,p,A.o(p,p,B.c.j(0.9),p,p,p,p,p,p,p,p,13,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],q),B.B,p,B.e,B.j,0,B.p),1)],q),B.B,p,B.e,B.j,0,p,p),p)],q),p),B.f,p,p,new A.q(p,p,p,v,u,D.cdP,B.o),p,p,p,p,p,p,p,p)}}
C.aes.prototype={
C(d){var w=null
return A.B(A.a([A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3),B.aa,A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.o(w,w,this.c.e,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)}}
C.bhG.prototype={
C(d){var w,v,u,t,s,r=this,q=null,p=r.x,o=A.p(18),n=A.p(18),m=r.c,l=r.y,k=l?B.aI.j(0.4):m.c
k=A.M(k,B.r,l?1.5:1)
l=l?A.a([new A.ad(0,B.I,B.aI.j(0.1),B.cZ,12)],x.V):q
w=p==null?0.45:1
v=r.w.j(0.14)
u=A.p(12)
t=r.r
s=A.M(t.j(0.35),B.r,1)
return A.aI(!1,B.a4,!0,q,A.aM(!1,o,!0,A.eM(A.d1(new A.C(E.a1S,A.x(A.a([A.r(q,A.W(r.d,t,q,q,q,22),B.f,q,q,new A.q(v,q,s,u,q,q,B.o),q,q,q,q,B.uX,q,q,q),B.ad,A.c(r.e,q,q,q,q,q,q,A.o(q,q,m.d,q,q,q,q,q,q,q,q,13,q,q,B.u,q,1.2,!0,q,q,q,q,q,q,q,q),q,q,q),B.bD,A.c(r.f,q,q,q,q,q,q,A.o(q,q,m.e,q,q,q,q,q,q,q,q,11,q,q,B.cE,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],x.p),B.B,q,B.e,B.j,0,B.p),q),w),q,new A.q(m.b,q,k,n,l,q,B.o),q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,p,q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)}}
C.bhL.prototype={
C(d){var w=this,v=null,u=A.p(18),t=A.p(18),s=w.c,r=A.M(s.c,B.r,1),q=B.b3.j(0.14),p=A.p(12),o=s.e,n=x.p
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.eM(new A.C(B.fp,A.B(A.a([A.r(v,D.c5l,B.f,v,v,new A.q(q,v,A.M(B.b3.j(0.35),B.r,1),p,v,v,B.o),v,v,v,v,B.uX,v,v,v),B.bc,A.E(A.x(A.a([A.c(w.d,v,v,v,v,v,v,A.o(v,v,s.d,v,v,v,v,v,v,v,v,v,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(""+w.e+" members",v,v,v,v,v,v,A.o(v,v,o,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],n),B.B,v,B.e,B.j,0,B.p),1),A.W(B.hz,o,v,v,v,20)],n),B.m,v,B.e,B.j,0,v,v),v),v,new A.q(s.b,v,r,t,v,v,B.o),v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v),B.f,B.L,0,v,v,v,v,v,B.aj)}}
C.a1l.prototype={
S(){return new C.aFY()},
gd4(){return this.c}}
C.aFY.prototype={
a1(){this.a3()
this.ab2()},
ab2(){var w=0,v=A.j(x.H),u=this,t
var $async$ab2=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(T.b4I(u.a.c,B.EM),$async$ab2)
case 2:t=e
if(u.c!=null)u.l(new C.e39(u,t))
return A.h(null,v)}})
return A.i($async$ab2,v)},
aju(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$aju=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}q.l(new C.e3a(q))
t=4
p=T.hvD(q.a.d,B.EM)
if(p==null){n=A.bd("Could not read this QR code.")
throw A.V(n)}n=q.a
m=n.c
l=n.d
w=7
return A.b(T.aub(n.e,m,l,B.EM,p,n.f),$async$aju)
case 7:if(q.c==null){r=[1]
w=5
break}q.l(new C.e3b(q))
q.c.L(x.q).f.T(D.fDU)
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.ac(j)
n=q.c
if(n==null){r=[1]
w=5
break}n.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(B.a.ey(J.m(o),"StateError: ",""),null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.e3c(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aju,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=p?B.wH:B.uA,n=p?B.C9:B.c,m=r.a.f,l=m>=999?"Unlimited (admin)":""+m+" scans left"
m=A.ff(q,q,q,!0,!0,o,q,1,!0,q,0,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,D.hhv,q,q,q,1,q,!0)
w=A.p(24)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.r2(q,q,!1,r.a.d,q,!0,!0,q,!1,B.c)
t=A.c(l,q,q,q,q,q,q,A.o(q,q,B.b3,q,q,q,q,q,q,q,q,q,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=x.p
w=A.E(A.r(q,A.x(A.a([B.P,u,B.bI,t,B.P,A.c("Scan on another phone to restore photos, family book, and all tree details. Works only 2 times total.",q,q,q,q,q,q,A.o(q,q,p?B.aR:B.ao,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s),B.m,q,B.bb,B.j,0,B.p),B.f,q,q,new A.q(n,q,v,w,q,q,B.o),q,q,q,q,B.ag,q,q,1/0),1)
v=r.a.e
v=A.c("Code: "+v,q,q,q,q,q,q,A.o(q,q,p?B.ae:B.bx,q,q,q,q,q,q,q,q,q,q,q,B.Q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
u=r.d
t=u||r.e===!0?q:r.gcwT()
if(u)u=B.WA
else u=A.W(r.e===!0?B.fW:Ak.a3H,q,q,q,q,q)
w=A.a([w,B.ad,v,B.ad,new A.a6(1/0,q,A.eh(u,q,A.c(r.e===!0?"Saved in QR Generator":"Save to QR Generator",q,q,q,q,q,q,B.cm,q,q,q),t,A.dq(q,q,q,q,q,q,q,q,q,B.b3,q,B.iV,q,q,q,new A.az(B.b3.j(0.55),1,B.r,-1),q,q,q,q)),q)],s)
if(r.e===!0)w.push(new A.C(B.hh,A.c("Labeled \u201cNGMY Family Tree\u201d in Hub \u2192 QR Code Generator \u2192 Saved. Delete it there to save a new one.",q,q,q,q,q,q,A.o(q,q,p?B.aF:B.ao,q,q,q,q,q,q,q,q,11,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),B.K,q,q),q))
w.push(B.Y)
w.push(new A.a6(1/0,q,A.bS(As.Fq,q,new C.e3d(d),A.br(B.b3,q,q,q,q,B.iV,q,q,q,q,q,q)),q))
return A.cd(m,o,new A.C(B.ag,A.x(w,B.m,q,B.e,B.j,0,B.p),q),q,!1,!1,q,q)}}
C.a1m.prototype={
S(){return new C.bmX(A.Cq(B.CD,B.pg,B.xA))}}
C.bmX.prototype={
t(){this.d.t()
this.a4()},
C(d){var w=null
return A.cd(A.ff(w,w,w,!0,!0,B.w,w,1,!0,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.h9y,w,w,w,1,w,!0),B.w,A.Cp(this.d,B.c1,new C.e3r(this,d)),w,!1,!1,w,w)}}
C.b0L.prototype={
C(d){var w=null
return A.c(this.c,w,w,w,w,w,w,A.o(w,w,w,w,w,w,w,w,"Noto Color Emoji",B.TA,w,this.d,w,w,w,w,1,!0,w,w,w,w,w,w,w,w),w,w,w)}}
C.mi.prototype={}
C.a8h.prototype={
S(){return new C.bmB(null,null)}}
C.bmB.prototype={
a1(){var w=this,v=null
w.a3()
w.d=A.bs(v,B.uN,v,1,v,w)
w.e=A.bs(v,B.oy,v,1,v,w)
w.a.toString
w.d.dB(0)
w.e.dB(0)},
bB(d){var w,v,u=this
u.bL(d)
u.a.toString
w=u.d
w===$&&A.d()
v=w.r
if(!(v!=null&&v.a!=null))w.dB(0)
w=u.e
w===$&&A.d()
v=w.r
if(!(v!=null&&v.a!=null))w.dB(0)},
t(){var w=this.d
w===$&&A.d()
w.t()
w=this.e
w===$&&A.d()
w.t()
this.bzE()},
C(d){var w,v,u=this,t=B.d.dt(D.a7G,new C.dPJ(u),new C.dPK())
u.a.toString
w=u.d
w===$&&A.d()
v=u.e
v===$&&A.d()
return A.cEI(A.c9(new A.hS(A.a([w,v],x.dS)),new C.dPL(u,t),null),!0)}}
C.bmA.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this
switch(p.b){case"construction":p.b4s(d,e)
break
case"house":p.mA(d,e,D.dnu)
w=p.c
v=0.5+0.5*Math.sin(w*3.141592653589793*2)
u=e.gdi()
$.T()
t=A.K()
t.r=B.c.j(0.18+v*0.12).gp(0)
d.O(new A.k(e.a*0.5,e.b*0.38),u*(0.22+v*0.06),t)
p.mF(d,e,B.c.j(0.4),-w*3.141592653589793*2,20)
p.Cf(d,e,12)
p.zj(d,e,B.ld,5,14)
break
case"grocery":p.clN(d,e)
break
case"calculator":p.clu(d,e)
break
case"lumber":p.clV(d,e)
break
case"kitchen":p.clQ(d,e)
break
case"landscape":p.mA(d,e,D.do6)
s=new A.aG($.T().r,B.ai,null,null,A.a([],x.v))
w=e.b
u=w*0.72
s.E(new A.b0(0,u))
t=e.a
r=p.c*3.141592653589793*2
s.E(new A.cs(t*0.25,w*(0.62+Math.sin(r)*0.04),t*0.5,u))
s.E(new A.cs(t*0.75,w*(0.82+Math.cos(r)*0.04),t,w*0.68))
s.E(new A.aq(t,w))
s.E(new A.aq(0,w))
s.E(new A.by())
w=A.K()
w.r=B.eQ.j(0.85).gp(0)
d.ae(s,w)
p.Cf(d,e,8)
p.zj(d,e,B.ix,4,18)
break
case"plumbing":p.cm6(d,e)
break
case"electrical":p.mA(d,e,D.dAL)
w=p.c
q=(Math.sin(w*3.141592653589793*4)+1)/2
$.T()
u=A.K()
u.r=B.c.j(q*0.12).gp(0)
d.av(new A.a0(0,0,0+e.a,0+e.b),u)
p.mF(d,e,B.c.j(0.5+q*0.3),-w*3.141592653589793*3,10)
p.mF(d,e,B.ou.j(0.35+q*0.2),p.d*3.141592653589793*4,18)
p.Cf(d,e,10)
break
case"store":p.cmg(d,e)
break
case"paint_remodel":p.cm_(d,e)
break
case"roofing":p.cm8(d,e)
break
case"warehouse":p.cmn(d,e)
break
case"vehicles":p.cml(d,e)
break
case"farm":p.clH(d,e)
break
case"restaurant":p.cm7(d,e)
break
case"tools":p.cmj(d,e)
break
case"wallet":p.cmm(d,e)
break
case"concrete":p.clA(d,e)
break
case"blueprint":p.clq(d,e)
break
default:p.b4s(d,e)}},
mA(d,e,f){var w,v=new A.a0(0,0,0+e.a,0+e.b)
$.T()
w=A.K()
w.sam(new A.ab(B.aC,B.aH,B.x,f,null,null).aD(0,v))
d.av(v,w)},
mF(d,e,f,g,h){var w,v,u,t=new A.k(e.a/2,e.b/2),s=e.gdi()/2-h
$.T()
w=A.K()
w.b=B.ab
w.c=2.4
w.r=f.gp(0)
for(v=0;v<24;++v){u=v/24*3.141592653589793*2+g
d.cT(A.c0(t,s),u,u+0.1439896632895322-u,!1,w)}},
zj(d,e,f,g,h){var w,v,u,t,s,r,q=e.a/2,p=e.b/2,o=e.gdi()/2-h
for(w=this.c*3.141592653589793*2,v=0;v<g;++v){u=w+v/g*3.141592653589793*2
t=Math.cos(u)
s=Math.sin(u)
$.T()
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.r=f.j(0.55+0.35*Math.sin(u*2)).gp(0)
d.O(new A.k(q+t*o,p+s*o),3.5,r)}},
Cf(d,e,f){var w,v,u,t,s,r,q,p
for(w=this.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<f;++t){s=(Math.sin(w+t*0.8)+1)/2
r=B.h.F(t*0.17,0.9)
q=B.h.F(t*0.23,0.85)
$.T()
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=B.c.j(0.2+s*0.6).gp(0)
d.O(new A.k(v*(r+0.05),u*(q+0.08)),1.5+s*2.5,p)}},
b4s(d,e){var w,v=this
v.mA(d,e,D.dyU)
w=v.c
v.mF(d,e,B.c.j(0.55),w*3.141592653589793*2,12)
v.mF(d,e,B.bO.j(0.45),-w*3.141592653589793*1.4,22)
v.bRf(d,e,B.ia,w)
v.zj(d,e,B.c.j(0.7),6,8)},
bRf(d,e,f,g){var w,v,u,t,s,r
$.T()
w=A.K()
w.r=f.j(0.35).gp(0)
for(v=e.b,u=g*3.141592653589793*2,t=16+(e.a-32),s=0;s<3;++s){r=v*(0.25+s*0.22)+Math.sin(u+s)*4
d.av(new A.a0(16,r,t,r+3),w)}},
clN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.czE)
for(w=l.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<6;++t){s=w+t*1.1
r=B.n.F(t,3)
q=Math.sin(s)
p=B.n.aq(t,3)
o=Math.cos(s*0.8)
n=B.n.F(t,2)
$.T()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=D.dls[B.n.F(t,4)].j(0.85).gp(0)
d.O(new A.k(v*(0.15+r*0.28)+q*8,u*(0.18+p*0.55)+o*10),7+n*2,m)}l.mF(d,e,B.c.j(0.35),w,16)
l.zj(d,e,B.ix,5,12)},
clu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
i.mA(d,e,D.czM)
w=i.c*3.141592653589793
v=w*2
u=0.5+0.5*Math.sin(v)
t=e.a
s=e.b
r=e.gdi()
$.T()
q=A.K()
q.r=B.c.j(0.1+u*0.12).gp(0)
d.O(new A.k(t/2,s/2),r*(0.18+u*0.08),q)
p=A.h6(h,B.cK,h,h,h,h,B.a8,B.cf,h,B.e0,B.ch)
for(o=0;o<6;++o){n=v+o*0.9
r=D.dq3[o]
q=B.c.j(0.35+0.25*Math.sin(n))
m=B.n.F(o,2)
p.sb7(0,new A.eT(r,h,h,B.d3,h,h,h,h,h,h,new A.I(!0,q,h,h,h,h,14+m*4,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.08+B.n.F(o,3)*0.3)+Math.sin(n)*6,s*(0.12+B.n.aq(o,3)*0.62)+Math.cos(n)*5))}for(v=i.d,r=v*3.141592653589793,q=r*2,o=0;o<6;++o){n=q+o*0.85
m=D.czP[o]
l=B.kL.j(0.28+0.3*Math.sin(n))
k=B.n.F(o,2)
p.sb7(0,new A.eT(m,h,h,B.d3,h,h,h,h,h,h,new A.I(!0,l,h,h,h,h,12+k*3,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.55+B.n.F(o,3)*0.12)+Math.cos(n)*7,s*(0.08+B.n.aq(o,3)*0.38)+Math.sin(n)*6))}i.mF(d,e,B.c.j(0.35),w*1.5,14)
i.mF(d,e,B.eZ.j(0.55),-v*3.141592653589793*2,8)
i.mF(d,e,B.om.j(0.4),r*2.8,22)
i.zj(d,e,B.pp,8,10)
i.Cf(d,e,14)
for(w=v*0.35,t-=12,o=0;o<4;++o){j=s*B.h.F(w+o*0.22,0.9)
$.T()
v=new A.as(B.U,B.T,B.W,B.X,B.V)
v.r=B.c.j(0.08+0.06*Math.sin(q+o)).gp(0)
v.c=1.2
d.ah(new A.k(12,j),new A.k(t,j),v)}},
clV(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,O.aD6)
for(w=o.c*3.141592653589793*2,v=e.b*0.14,u=20+(e.a-40),t=0;t<5;++t){s=Math.sin(w+t*0.7)
r=v+t*v
q=A.bv(new A.a0(20,r,u,r+10),B.h9)
$.T()
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=A.ap(B.h0,B.np,(s+1)/2).gp(0)
d.ap(q,p)}o.mF(d,e,B.h0.j(0.35),w,15)
o.Cf(d,e,8)},
clQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.dm0)
for(w=l.c,v=w*3.141592653589793*2,u=e.a,t=e.b,s=0;s<8;++s){r=v+s*0.75
q=(Math.sin(r)+1)/2
p=B.h.F(s*0.11,0.85)
o=Math.sin(r*1.3)
n=B.h.F(s*0.13,0.7)
$.T()
m=new A.as(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.25+q*0.55).gp(0)
d.O(new A.k(u*(0.1+p)+o*12,t*(0.15+n)),2+q*3,m)}l.mF(d,e,B.bO.j(0.4),-w*3.141592653589793*2.2,11)
l.zj(d,e,B.qt,4,14)},
cm6(d,e){var w,v,u,t,s,r,q,p,o,n=this
n.mA(d,e,D.d8N)
for(w=e.a,v=Math.abs(w),u=e.b,t=Math.abs(u),s=n.c*0.08,w/=2,u*=0.55,r=0;r<3;++r){q=Math.min(v,t)
p=B.h.F(s,0.12)
$.T()
o=new A.as(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=2
o.r=B.c.j(0.45-r*0.12).gp(0)
d.O(new A.k(w,u),q*(0.12+r*0.14+p),o)}n.zj(d,e,B.uD,6,12)
n.mF(d,e,B.c.j(0.3),-n.d*3.141592653589793*2,18)},
cmg(d,e){var w,v,u,t,s,r,q,p=this
p.mA(d,e,D.cNI)
for(w=p.c*3.141592653589793*2,v=e.a-28,u=v/4-4,t=0;t<4;++t){s=Math.sin(w+t*1.5)
r=14+t*v/4
r=A.bv(new A.a0(r,14,r+u,22),B.kb)
$.T()
q=new A.as(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.fL,B.bO,(s+1)/2).gp(0)
d.ap(r,q)}p.mF(d,e,B.c.j(0.3),w,16)
p.Cf(d,e,8)
p.zj(d,e,B.yM,5,13)},
cm_(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dfN)
for(w=this.c,v=e.a,u=e.b,t=0;t<4;++t){s=B.h.F(w+t*0.2,1)
r=v*(0.18+t*0.18)
q=u*(0.15+s*0.55)
q=A.bv(new A.a0(r,q,r+8,q+(18+s*22)),B.ip)
$.T()
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.r=[B.iv,B.dN,B.bO,B.em][t].j(0.85).gp(0)
d.ap(q,r)}this.mF(d,e,B.c.j(0.45),w*3.141592653589793*2.5,13)},
cm8(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dcO)
for(w=e.b,v=this.c*0.35,u=e.a,t=0;t<8;++t){s=w*(0.12+B.h.F(v+t*0.12,0.75))
r=B.n.F(t,4)*0.22
$.T()
q=new A.as(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.25).gp(0)
q.c=1.5
d.ah(new A.k(u*(0.1+r),s),new A.k(u*(0.18+r),s+10),q)}this.zj(d,e,B.cI,7,11)},
cmn(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.cQA)
for(w=this.c,v=w*3.141592653589793*2,u=e.b*0.55,t=e.a-44,s=0;s<4;++s){r=v+s
q=22+s*16
p=u-s*14+Math.sin(r)*4
p=A.bv(new A.a0(q,p,q+(t-s*8),p+16),B.h9)
$.T()
q=new A.as(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.cI,B.aQ,(Math.sin(r)+1)/2).gp(0)
d.ap(p,q)}this.mF(d,e,B.c.j(0.35),-w*3.141592653589793*1.8,15)},
cml(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dFv)
for(w=e.a,v=this.c*0.45,u=e.b,t=0;t<5;++t){s=w*(B.h.F(v+t*0.18,1.1)-0.05)
r=u*(0.62+B.n.F(t,2)*0.08)
r=A.bv(new A.a0(s,r,s+28,r+8),B.h9)
$.T()
q=new A.as(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.35+t*0.08).gp(0)
d.ap(r,q)}this.Cf(d,e,6)},
clH(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.dko)
w=this.c*3.141592653589793*2
v=Math.sin(w)
u=e.a
t=e.b
$.T()
s=A.K()
s.r=B.ou.j(0.75).gp(0)
d.O(new A.k(u*0.82,t*0.18),14+(0.5+0.5*v)*4,s)
for(v=t*0.72,t*=0.52,r=0;r<6;++r){s=Math.sin(w+r)
q=u*(0.12+r*0.14)
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=B.i_.j(0.85).gp(0)
p.c=3
d.ah(new A.k(q,v),new A.k(q+s*6,t),p)}this.mF(d,e,B.ou.j(0.35),w,14)},
cm7(d,e){var w,v,u,t,s,r,q=this
q.mA(d,e,D.dni)
for(w=q.c*3.141592653589793*2,v=e.a,u=e.b*0.42,t=0;t<4;++t){s=A.bX(new A.k(v*(0.28+t*0.16),u+Math.sin(w+t*0.9)*8),18,10)
$.T()
r=new A.as(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.22).gp(0)
d.c3(s,r)}q.zj(d,e,B.qt,5,16)
q.Cf(d,e,7)},
cmj(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dCB)
w=o.c
v=w*3.141592653589793
o.mF(d,e,B.np.j(0.55),v*3,10)
o.mF(d,e,B.c.j(0.25),-w*3.141592653589793*2,24)
for(w=v*2,v=e.a/2,u=e.b/2,t=0;t<3;++t){s=w+t*2.1
r=Math.cos(s)
q=Math.sin(s)
$.T()
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=B.np.j(0.8).gp(0)
d.O(new A.k(v+r*34,u+q*22),4,p)}},
cmm(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dGj)
for(w=o.c*3.141592653589793,v=w*2,u=e.a,t=e.b,s=0;s<5;++s){r=(Math.sin(v+s*1.2)+1)/2
q=u*(0.2+s*0.03)
p=t*(0.28+r*0.08)
p=A.bv(new A.a0(q,p,q+36,p+22),B.kb)
$.T()
q=new A.as(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.ix,B.ou,r).gp(0)
d.ap(p,q)}o.Cf(d,e,9)
o.mF(d,e,B.c.j(0.4),w*2.2,12)},
clA(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.dtf)
w=this.c*3.141592653589793*2
v=e.a/2
u=e.b*0.55
t=A.c0(new A.k(v,u),34)
$.T()
s=A.K()
s.b=B.ab
s.c=5
s.r=B.c.j(0.45).gp(0)
d.cT(t,w,3.7699111843077517,!1,s)
for(r=0;r<6;++r){q=w+r*1.05
t=Math.cos(q)
s=Math.sin(q)
p=new A.as(B.U,B.T,B.W,B.X,B.V)
p.r=B.bN.j(0.85).gp(0)
d.O(new A.k(v+t*34,u+s*34),3,p)}},
clq(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dou)
$.T()
w=A.K()
w.r=B.c.j(0.12).gp(0)
w.c=1
for(v=e.a,u=e.b,t=0;t<v;t+=18)d.ah(new A.k(t,0),new A.k(t,u),w)
for(s=0;s<u;s+=18)d.ah(new A.k(0,s),new A.k(v,s),w)
r=this.c
q=u*B.h.F(r*0.85,1)
$.T()
u=A.K()
u.r=B.dN.j(0.45).gp(0)
d.av(new A.a0(0,q,0+v,q+6),u)
this.mF(d,e,B.ld.j(0.45),-r*3.141592653589793*2,11)},
aH(d){return d.c!==this.c||d.d!==this.d||d.b!==this.b}}
C.auW.prototype={
a13(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a13=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.aSU(),$async$a13)
case 3:r=e
if(r==null){w=1
break}s=t.c
w=s!=null&&s!==r?4:5
break
case 4:w=6
return A.b(C.aap(s),$async$a13)
case 6:case 5:t.d.$1(r)
case 1:return A.h(u,v)}})
return A.i($async$a13,v)},
ai7(d){return this.coE(d)},
coE(d){var w=0,v=A.j(x.H),u=this,t
var $async$ai7=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.iyt(d),$async$ai7)
case 2:t=f
if(t!=null)u.d.$1(t)
return A.h(null,v)}})
return A.i($async$ai7,v)},
C(d){var w,v,u=null,t=A.Q(d),s=this.c,r=s!=null&&B.a.i(s).length!==0
s=r?s:"ngmy:thumb:construction"
t=t.ax.a===B.H?B.js:B.ju
w=x.p
v=A.a([C.aTc(!0,B.ug,1/0,B.pH,u,s,1/0)],w)
if(!r)v.push(new A.bQ(new A.q(u,u,u,u,u,new A.ab(B.aY,B.b0,B.x,A.a([B.L,B.w.j(0.35)],x.O),u,u),B.o),B.bl,new A.bJ(B.aY,u,u,new A.C(B.tf,A.c("Pick a theme or your own photo",u,u,u,u,u,u,A.o(u,u,B.c.j(0.92),u,u,u,u,u,u,u,u,11,u,u,B.Q,u,u,!0,u,u,u,u,u,B.aE5,u,u),u,u,u),u),u),u))
v.push(A.ao(8,A.B(A.a([A.E(A.dp(D.bZW,u,D.fYN,new C.cqt(this,d),A.br(B.b3,u,u,u,B.c,u,B.jx,u,u,u,u,B.cy)),1),B.aa,A.E(A.eh(D.c7n,u,D.hcy,this.gcft(),A.dq(u,u,B.w.j(0.35),u,u,u,u,u,u,B.c,u,u,B.jx,u,u,D.b8R,u,u,u,B.cy)),1)],w),B.m,u,B.e,B.j,0,u,u),u,u,8,8,u,u))
return new A.h7(1.7777777777777777,A.aI(!1,B.a4,!0,B.ug,new A.an(B.a0,u,B.b_,B.t,v,u),B.ap,t,0,u,u,u,u,u,B.aj),u)}}
C.aO1.prototype={
aY(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.aWb.prototype={}
C.aWa.prototype={}
C.aUb.prototype={}
C.a_Z.prototype={
S(){return new C.aBg()}}
C.aBg.prototype={
a1(){var w,v,u=this
u.a3()
u.a.toString
w=new A.bi("",B.b8,B.aN)
v=$.aA()
u.d!==$&&A.aW()
u.d=new A.aw(w,v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
Lx(){var w,v,u=this,t=u.d
t===$&&A.d()
w=B.a.i(t.a.a)
if(w.length===0){u.c.L(x.q).f.T(D.fEn)
return}t=u.c
t.toString
v=u.e
A.a8(t,!1).P(new C.aWb(w,v))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.Q(d).ax.a===B.H,l=m?B.ei:B.c,k=A.p(20),j=A.r(n,D.c73,B.f,n,n,new A.q(B.b3.j(0.15),n,n,A.p(12),n,n,B.o),n,44,n,n,n,n,n,44),i=A.c("Create Project",n,n,n,n,n,n,A.o(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,18,n,n,B.u,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.E(A.x(A.a([i,B.bD,A.c("Add a thumbnail and budget items after creating.",n,n,n,n,n,n,A.o(n,n,m?B.bt:B.bq,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.B,n,B.e,B.j,0,B.p),1)
j=A.B(A.a([j,B.bc,i,A.aK(n,n,n,n,A.W(B.cF,m?B.bt:B.bq,n,n,n,n),n,n,n,new C.dbA(d),n,n,n,n,n,n)],h),B.m,n,B.e,B.j,0,n,n)
i=A.c("Project thumbnail (16:9)",n,n,n,n,n,n,A.o(n,n,m?B.bt:B.bq,n,n,n,n,n,n,n,n,12,n,n,B.Q,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
w=A.c("Full animated preview \u2014 use Themes or Your photos below",n,n,n,n,n,n,A.o(n,n,m?B.bt:B.bq,n,n,n,n,n,n,n,n,11,n,n,B.cE,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
v=C.hvU(new C.dbB(o),o.e)
u=o.d
u===$&&A.d()
t=A.o(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,n,n,n,B.a7,n,n,!0,n,n,n,n,n,n,n,n)
s=m?B.js:B.ju
r=A.p(12)
q=A.p(12)
p=m?B.en:B.bN
t=A.aQ(n,B.M,!0,n,!0,B.t,n,A.aS(),u,n,n,n,n,n,2,A.bC(n,new A.b8(4,r,B.dB),n,n,n,n,n,n,!0,new A.b8(4,q,new A.az(p,1,B.r,-1)),n,n,n,n,n,s,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Kitchen remodel, Wedding, etc.",n,n,n,n,n,n,n,n,"Project name",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.y,!0,n,!0,n,!1,n,B.am,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new C.dbC(o),n,!1,n,n,!1,n,!0,n,B.ag,n,n,n,n,n,n,n,n,n,n,n,t,!0,B.a8,n,A2.Lw,n,n,n,n)
u=m?B.aQ:B.aD
m=m?B.en:B.bN
return A.eX(n,l,new A.cV(B.m_,A.cf(A.x(A.a([j,B.aO,i,B.at,w,B.P,v,B.aO,t,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.dbD(d),A.dq(n,n,n,n,n,n,n,n,n,u,n,n,B.cB,n,new A.bc(A.p(12),B.a1),new A.az(m,1,B.r,-1),n,n,n,n)),1),B.ar,A.E(A.bS(D.hcP,n,o.ga4e(),A.br(B.b3,n,n,n,B.c,n,B.cB,n,new A.bc(A.p(12),B.a1),n,n,n)),1)],h),B.m,n,B.e,B.j,0,n,n)],h),B.B,n,B.e,B.O,0,B.p),B.t,n,B.y,n,n,B.D_,n,n,B.ah),n),n,n,n,B.D0,n,B.dh,n,new A.bc(k,B.a1),n)}}
C.a_Y.prototype={
S(){return new C.aBf()}}
C.aBf.prototype={
a1(){this.a3()
var w=$.aA()
this.d!==$&&A.aW()
this.d=new A.aw(B.az,w)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
Lx(){var w,v=this.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0){this.c.L(x.q).f.T(D.fC_)
return}v=this.c
v.toString
A.a8(v,!1).P(new C.aWa(w))},
C(d){var w,v,u,t,s,r,q=null,p=A.Q(d).ax.a===B.H,o=p?B.ei:B.c,n=A.p(20),m=A.r(q,D.c3A,B.f,q,q,new A.q(B.bW.j(0.15),q,q,A.p(12),q,q,B.o),q,44,q,q,q,q,q,44),l=A.c("Create Family Tree",q,q,q,q,q,q,A.o(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),k=x.p
l=A.E(A.x(A.a([l,B.bD,A.c("Build generations with photos, notes, and profiles.",q,q,q,q,q,q,A.o(q,q,p?B.bt:B.bq,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],k),B.B,q,B.e,B.j,0,B.p),1)
m=A.B(A.a([m,B.bc,l,A.aK(q,q,q,q,A.W(B.cF,p?B.bt:B.bq,q,q,q,q),q,q,q,new C.dbw(d),q,q,q,q,q,q)],k),B.m,q,B.e,B.j,0,q,q)
l=B.b3.j(p?0.12:0.08)
w=A.p(12)
v=A.M(B.b3.j(0.25),B.r,1)
u=A.W(B.aqX,B.b3.j(0.9),q,q,q,18)
l=A.r(q,A.B(A.a([u,B.ar,A.E(A.c("Example: Historia ya M'Bembe",q,q,q,q,q,q,A.o(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),1)],k),B.m,q,B.e,B.j,0,q,q),B.f,q,q,new A.q(l,q,v,w,q,q,B.o),q,q,q,q,B.bH,q,q,1/0)
w=this.d
w===$&&A.d()
v=A.o(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,q,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q)
u=p?B.js:B.ju
t=A.p(12)
s=A.p(12)
r=p?B.en:B.bN
v=A.aQ(q,B.M,!0,q,!0,B.t,q,A.aS(),w,q,q,q,q,q,2,A.bC(q,new A.b8(4,t,B.dB),q,q,q,q,q,q,!0,new A.b8(4,s,new A.az(r,1,B.r,-1)),q,q,q,q,q,u,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"Enter your family name or title",q,q,q,q,q,q,q,q,"Family tree name",!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.y,!0,q,!0,q,!1,q,B.am,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,q,q,new C.dbx(this),q,!1,q,q,!1,q,!0,q,B.ag,q,q,q,q,q,q,q,q,q,q,q,v,!0,B.a8,q,B.l5,q,q,q,q)
w=p?B.aQ:B.aD
p=p?B.en:B.bN
return A.eX(q,o,new A.cV(B.m_,A.cf(A.x(A.a([m,B.aO,l,B.ay,v,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.dby(d),A.dq(q,q,q,q,q,q,q,q,q,w,q,q,B.cB,q,new A.bc(A.p(12),B.a1),new A.az(p,1,B.r,-1),q,q,q,q)),1),B.ar,A.E(A.bS(D.hjH,q,this.ga4e(),A.br(B.bW,q,q,q,B.c,q,B.cB,q,new A.bc(A.p(12),B.a1),q,q,q)),1)],k),B.m,q,B.e,B.j,0,q,q)],k),B.B,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.D_,q,q,B.ah),q),q,q,q,B.D0,q,B.dh,q,new A.bc(n,B.a1),q)}}
C.a_o.prototype={
S(){return new C.azS()}}
C.azS.prototype={
a1(){var w,v=this
v.a3()
w=$.aA()
v.d!==$&&A.aW()
v.d=new A.aw(B.az,w)
v.e!==$&&A.aW()
v.e=new A.aw(new A.bi("1",B.b8,B.aN),w)
v.f!==$&&A.aW()
v.f=new A.aw(B.az,w)
v.r!==$&&A.aW()
v.r=new A.aw(B.az,w)},
t(){var w,v=this,u=v.d
u===$&&A.d()
w=u.W$=$.aA()
u.V$=0
u=v.e
u===$&&A.d()
u.W$=w
u.V$=0
u=v.f
u===$&&A.d()
u.W$=w
u.V$=0
u=v.r
u===$&&A.d()
u.W$=w
u.V$=0
v.a4()},
gKQ(){var w,v=this.e
v===$&&A.d()
w=A.cK(B.a.i(v.a.a))
if(w==null||w<=0)return 1
return w},
gal8(){var w=this.f
w===$&&A.d()
w=A.cK(B.a.i(w.a.a))
return w==null?0:w},
gb7a(){var w,v=this.w
if(v==="other"){v=this.r
v===$&&A.d()
w=B.a.i(v.a.a)
return w.length===0?"units":w}return v},
aRx(d){var w,v=B.h.D(this.gKQ()+d,0.25,999999),u=B.h.b8(v),t=this.e
t===$&&A.d()
if(v===u)u=B.n.v(B.h.M(v))
else{u=B.h.a7(v,2)
w=A.af("\\.?0+$",!0,!1,!1,!1)
u=A.aE(u,w,"")}t.sb7(0,u)
this.l(new C.cIN())},
aAA(d,e,f,g){var w=null,v=g!=null?A.W(g,B.b3,w,w,w,20):w,u=d.a,t=u?B.js:B.ju,s=A.p(14),r=A.p(14)
u=u?B.en:B.bN
return A.bC(w,new A.b8(4,s,B.dB),w,B.bH,w,w,w,w,!0,new A.b8(4,r,new A.az(u,1,B.r,-1)),w,w,w,w,w,t,!0,w,w,w,w,new A.b8(4,A.p(14),B.afI),w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,e,!0,!0,!1,w,v,w,w,w,w,w,w,w,w,w,w,w,w)},
cfu(d,e,f){return this.aAA(d,e,f,null)},
Lx(){var w,v,u,t,s=this,r=s.d
r===$&&A.d()
w=B.a.i(r.a.a)
if(s.gal8()<=0){s.c.L(x.q).f.T(D.fGf)
return}r=s.c
r.toString
v=s.gKQ()
u=s.gal8()
t=s.gb7a()
A.a8(r,!1).P(new C.aUb(w,v,u,t))},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.up(n),l=n?B.ei:B.c,k=A.p(24),j=x.O,i=A.a([B.b3.j(0.22),B.bW.j(0.14)],j),h=A.p(14)
i=A.r(o,D.bXR,B.f,o,o,new A.q(o,o,A.M(B.b3.j(0.35),B.r,1),h,o,new A.ab(B.a5,B.a9,B.x,i,o,o),B.o),o,48,o,o,o,o,o,48)
h=A.c("Add Budget Item",o,o,o,o,o,o,A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,19,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
w=x.p
h=A.E(A.x(A.a([h,B.bD,A.c("Amount required \xb7 name optional",o,o,o,o,o,o,A.o(o,o,n?B.bt:B.bq,o,o,o,o,o,o,o,o,12,o,o,B.cE,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1)
i=A.B(A.a([i,B.bc,h,A.aK(o,o,o,o,A.W(B.cF,n?B.bt:B.bq,o,o,o,o),o,o,o,new C.cIT(d),o,o,o,o,o,o)],w),B.m,o,B.e,B.j,0,o,o)
h=p.d
h===$&&A.d()
v=A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o)
v=A.aQ(o,B.M,!0,o,!0,B.t,o,A.aS(),h,o,o,o,o,o,2,p.aAA(m,"Item name (optional)","Lumber, paint, labor\u2026",B.QT),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,A2.Lw,o,o,o,o)
h=A.c("Units",o,o,o,o,o,o,A.o(o,o,n?B.bt:B.bq,o,o,o,o,o,o,o,o,12,o,o,B.F,o,o,!0,o,0.3,o,o,o,o,o,o),o,o,o)
u=n?B.js:B.ju
t=A.p(14)
s=A.M(n?B.en:B.bN,B.r,1)
r=A.aK(o,o,o,o,A.W(B.xi,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cIU(p),o,o,o,o,o,B.cy)
q=p.e
q===$&&A.d()
q=A.aQ(o,B.M,!1,o,!0,B.t,o,A.aS(),q,o,o,o,o,o,2,D.c8P,B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cIV(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),!0,B.K,o,B.as,o,o,o,o)
u=A.r(o,A.B(A.a([r,new A.a6(52,o,q,o),A.aK(o,o,o,o,A.W(B.i3,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cIW(p),o,o,o,o,o,B.cy)],w),B.m,o,B.e,B.O,0,o,o),B.f,o,o,new A.q(u,o,s,t,o,o,B.o),o,o,o,o,o,o,o,o)
t=p.f
t===$&&A.d()
s=A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.Q,o,o,!0,o,o,o,o,o,o,o,o)
s=A.B(A.a([u,B.ar,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aS(),t,o,o,o,o,o,2,p.aAA(m,"Amount","0.00",B.ku),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cIX(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,s,!0,B.a8,o,B.as,o,o,o,o),1)],w),B.B,o,B.e,B.j,0,o,o)
t=x.gv
u=A.A(new A.O(D.dgn,new C.cIY(p,m),t),t.k("ak.E"))
i=A.a([i,B.bI,v,B.ay,h,B.P,s,B.ad,A.bY(B.bE,u,B.bp,o,6,6)],w)
if(p.w==="other"){h=p.r
h===$&&A.d()
v=A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
B.d.u(i,A.a([B.Y,A.aQ(o,B.M,!1,o,!0,B.t,o,A.aS(),h,o,o,o,o,o,2,p.cfu(m,"Custom unit","rolls, sheets, trips\u2026"),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cIZ(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,B.l5,o,o,o,o)],w))}i.push(B.aO)
h=B.b3.j(n?0.18:0.1)
j=A.a([h,B.bW.j(n?0.12:0.06)],j)
h=A.p(16)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.c("Line total",o,o,o,o,o,o,A.o(o,o,n?B.bt:B.bq,o,o,o,o,o,o,o,o,11,o,o,B.Q,o,o,!0,o,0.4,o,o,o,o,o,o),o,o,o)
t=p.gKQ()===B.h.b8(p.gKQ())?B.h.M(p.gKQ()):p.gKQ()
s=p.gb7a()
r=A.BF(p.gal8())
i.push(A.r(o,A.B(A.a([A.E(A.x(A.a([u,B.at,A.c(A.v(t)+" "+s+" \xd7 "+r,o,o,o,o,o,o,A.o(o,o,n?B.bt:B.bq,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1),C.bH3(p.gKQ()*p.gal8(),B.b5,!1,B.u)],w),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(o,o,v,h,o,new A.ab(B.a5,B.a9,B.x,j,o,o),B.o),o,o,o,o,B.jz,o,o,o))
i.push(B.bI)
j=A.p(14)
h=n?B.en:B.bN
h=A.dq(o,o,o,o,o,o,o,o,o,o,o,o,B.cB,o,new A.bc(j,B.a1),new A.az(h,1,B.r,-1),o,o,o,o)
i.push(A.B(A.a([A.E(A.ec(A.c("Cancel",o,o,o,o,o,o,A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.Q,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),new C.cJ_(d),h),1),B.ar,A.E(A.dp(D.auA,o,D.hfH,p.ga4e(),A.br(B.b3,o,o,0,B.c,o,B.cB,o,new A.bc(A.p(14),B.a1),o,o,o)),2)],w),B.m,o,B.e,B.j,0,o,o))
return A.eX(o,l,new A.cV(B.N5,A.cf(A.x(i,B.al,o,B.e,B.O,0,B.p),B.t,o,B.y,o,o,A5.uV,o,o,B.ah),o),o,o,o,B.Pw,o,B.dh,o,new A.bc(k,B.a1),o)}}
C.a39.prototype={
S(){return new C.bzn()}}
C.bzn.prototype={
a1(){var w,v,u=this
u.a3()
w=u.a.e
v=$.aA()
u.d!==$&&A.aW()
u.d=new A.aw(new A.bi(w,B.b8,B.aN),v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=r?B.ei:B.c,p=A.p(20),o=t.a.c
o=A.c(o,s,s,s,s,s,s,A.o(s,s,r?B.aQ:B.aD,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
w=t.d
w===$&&A.d()
v=A.o(s,s,r?B.aQ:B.aD,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s)
u=t.a.d
r=r?B.js:B.ju
v=A.aQ(s,B.M,!0,s,!0,B.t,s,A.aS(),w,s,s,s,s,s,2,A.bC(s,new A.b8(4,A.p(12),B.dB),s,s,s,s,s,s,!0,s,s,s,s,s,s,r,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,u,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.y,!0,s,!0,s,!1,s,B.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,new C.fnO(t,d),s,!1,s,s,!1,s,!0,s,B.ag,s,s,s,s,s,s,s,s,s,s,s,v,!0,B.a8,s,B.as,s,s,s,s)
u=A.E(A.ec(B.dF,new C.fnP(d),s),1)
r=A.br(B.bW,s,s,s,s,s,s,s,s,s,s,s)
w=x.p
return A.eX(s,q,new A.C(B.D_,A.x(A.a([o,B.ay,v,B.aO,A.B(A.a([u,B.ar,A.E(A.bS(A.c(t.a.f,s,s,s,s,s,s,s,s,s,s),s,new C.fnQ(t,d),r),1)],w),B.m,s,B.e,B.j,0,s,s)],w),B.m,s,B.e,B.O,0,B.p),s),s,s,s,s,s,B.dh,s,new A.bc(p,B.a1),s)}}
C.adt.prototype={
a8(){return"WorksheetFrameStyle."+this.b}}
C.GK.prototype={
S(){return new C.bzl(null,null)}}
C.bzl.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,D.bEJ,null,1,null,v)
w.dB(0)
v.d!==$&&A.aW()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBS()},
gbDv(){switch(this.a.r.a){case 1:return A.a([B.b3,B.bW,B.b5],x.O)
case 2:return A.a([B.bs,B.b3,B.b5],x.O)
case 3:return A.a([B.aI,B.cl,B.jT],x.O)
case 4:return A.a([B.f6,B.bW,B.fs],x.O)
case 0:return A.a([B.b3,B.bW,B.b5],x.O)}},
C(d){var w=A.Q(d),v=this.d
v===$&&A.d()
return new A.dS(A.c9(v,new C.fnM(this,new C.up(w.ax.a===B.H)),null),null)}}
C.azL.prototype={
S(){return new C.bzm(null,null)}}
C.bzm.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,B.oA,null,1,null,v)
w.dB(0)
v.d!==$&&A.aW()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBT()},
C(d){var w=this.d
w===$&&A.d()
return A.c9(w,new C.fnN(this),null)}}
C.bzk.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this,o=e.a
if(o<8||e.b<8)return
w=p.c
v=A.bv(new A.a0(1.5,1.5,1.5+(o-3),1.5+(e.b-3)),new A.aL(w,w))
u=new A.aG($.T().r,B.ai,null,null,A.a([],x.v))
u.E(new A.jp(v))
w=A.K()
w.b=B.ab
w.c=5
o=p.f
t=p.e
w.r=o[1].j(0.14*t).gp(0)
d.ap(v,w)
w=A.K()
w.b=B.ab
w.c=2.8
o=p.d?o[0]:o[2]
w.r=o.j(0.55*t).gp(0)
d.ae(u,w)
w=A.zN(u)
t=A.a([],x.Z)
w=new A.uZ(w,!1,t)
for(o=p.b,s=-o*0.85;w.A();){r=w.c
if(r===0||w.f)A.bf(A.jS(y.B));--r
q=new A.C2(w,r)
w.jY()
r=t[r].b
r===$&&A.d()
r=r.a.length()
p.aVc(d,q,r,o,0,0.2,4.2,0.92)
p.aVc(d,q,r,s,0.52,0.11,3.2,0.58)}},
aVc(d,e,f,g,h,i,j,k){var w,v,u,t=B.h.F(g+h,1)*f,s=A.hTV(e.a.a,e,t,t+f*i,!0),r=A.aiw(s.gll().a.getBounds())
$.T()
w=A.K()
w.b=B.ab
w.c=j
w.d=B.bF
w.f=!0
v=this.f
u=k*this.e
w.sam(new A.ab(B.a5,B.a9,B.x,A.a([v[0].j(0),v[0].j(u),v[1].j(u),v[0].j(0)],x.O),B.Jk,null).aD(0,r))
d.ae(s,w)},
aH(d){return d.b!==this.b||d.d!==this.d}}
C.aQ3.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.aQ4.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.up.prototype={}
C.auV.prototype={
S(){return new C.aHs()},
ge5(){return this.c}}
C.aHs.prototype={
a1(){var w=this
w.a3()
w.d=w.a.d
w.aiX()},
t(){var w=this.a.c,v=this.d
v===$&&A.d()
C.MA(w,v)
this.a4()},
aiX(){var w=0,v=A.j(x.H),u=this,t,s
var $async$aiX=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.bFy(t.c,t.d.a),$async$aiX)
case 2:s=e
if(s!=null&&u.c!=null)u.l(new C.eW6(u,s))
return A.h(null,v)}})
return A.i($async$aiX,v)},
RB(){var w=0,v=A.j(x.H),u=this,t,s
var $async$RB=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.l(new C.eVY(u))
t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.MA(t,s),$async$RB)
case 2:if(u.c!=null)u.l(new C.eVZ(u))
return A.h(null,v)}})
return A.i($async$RB,v)},
S6(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$S6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
p=A.Q(p)
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.eW4(t,new C.up(p.ax.a===B.H)),s,null,!0,!0,x.T),$async$S6)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.d
p===$&&A.d()
q=p.c
w=q!=null&&q!==r?4:5
break
case 4:w=6
return A.b(C.aap(q),$async$S6)
case 6:case 5:t.l(new C.eW5(t,r))
w=7
return A.b(t.RB(),$async$S6)
case 7:case 1:return A.h(u,v)}})
return A.i($async$S6,v)},
Xb(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Xb=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(C.iye(r),$async$Xb)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.eVT(t,new C.rI(B.n.v(1000*Date.now()),s.a,s.b,s.c,s.d)))
w=4
return A.b(t.RB(),$async$Xb)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Xb,v)},
cky(){var w,v,u=this,t=u.c
t.toString
w=u.a.c
v=u.d
v===$&&A.d()
C.hL4(t,new C.eVX(u),w,v)},
acN(d){var w=null,v=B.c.j(d?0.85:0.55)
return A.r(w,w,B.f,w,w,new A.q(w,w,new A.bD(new A.az(v,2.5,B.r,-1),B.a1,B.a1,new A.az(B.c.j(d?0.85:0.55),2.5,B.r,-1)),D.b8G,w,w,B.o),w,22,w,w,w,w,w,22)},
abP(d){return this.bPv(d)},
bPv(d){var w=0,v=A.j(x.H),u=this
var $async$abP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:u.l(new C.eVW(u,d))
w=2
return A.b(u.RB(),$async$abP)
case 2:return A.h(null,v)}})
return A.i($async$abP,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.Q(a2).ax.a===B.H,e=f?B.c4:B.j0,d=A.p(8),a0=A.W(A0.a3r,f?B.bt:B.bq,g,g,g,16),a1=x.p
a0=A.aM(!1,d,!0,new A.C(B.HQ,A.B(A.a([a0,B.b9,A.c("Back to Projects",g,g,g,g,g,g,A.o(g,g,f?B.bt:B.bq,g,g,g,g,g,g,g,g,g,g,g,B.a7,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1),B.m,g,B.e,B.O,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.eW7(h,a2),g,g,g,g,g,g,g)
d=h.d
d===$&&A.d()
d=d.c
if(d!=null&&B.a.Z(d,"ngmy:thumb:"))d=new A.an(B.a0,g,B.b_,B.t,A.a([A.bB(A.p(22),C.aTc(!0,A.p(22),1/0,B.pH,g,d,1/0),B.ap),A.ao(10,A.dp(D.c1x,g,D.hi0,h.gb58(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hj,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g)
else{d=A.p(22)
w=x.V
v=A.a([new A.ad(0,B.I,B.b3.j(f?0.5:0.38),B.f5,22),new A.ad(-4,B.I,B.bW.j(0.2),B.J,32)],w)
u=A.p(17)
t=A.M(B.c.j(0.45),B.r,1.2)
w=A.a([new A.ad(-2,B.I,B.c.j(0.18),B.J,10)],w)
s=A.p(16)
r=h.d
v=A.r(g,A.r(g,A.bB(s,new A.an(B.a0,g,B.b_,B.t,A.a([C.aTc(!0,A.p(16),1/0,B.Qi,g,r.c,1/0),new A.bQ(new A.q(g,g,g,g,g,new A.ab(B.aY,B.b0,B.x,A.a([B.c.j(0.06),B.L,B.w.j(0.22)],x.O),g,g),B.o),B.bl,g,g),A.ao(g,h.acN(!0),g,g,8,g,8,g),A.ao(g,A.cFr(h.acN(!0),!0,!1),g,g,g,8,8,g),A.ao(8,A.cFr(h.acN(!1),!1,!0),g,g,8,g,g,g),A.ao(8,A.cFr(h.acN(!1),!0,!0),g,g,g,8,g,g),A.ao(10,A.dp(D.bYt,g,D.hby,h.gb58(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hj,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,t,u,w,g,B.o),g,g,g,g,g,g,g,g),B.f,g,g,new A.q(g,g,g,d,v,D.cat,B.o),g,g,g,g,B.nM,g,g,g)
d=v}w=h.d
w=A.c(w.b,g,g,g,g,g,g,A.o(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,22,g,g,B.u,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
q=h.d.d.length
v=A.p(22)
u=x.O
u=f?A.a([D.bjg,B.nt,B.i1],u):A.a([B.b5,B.b3,B.bW],u)
t=x.V
s=A.a([new A.ad(0,B.I,B.b3.j(f?0.45:0.35),B.f5,24)],t)
r=A.p(22)
p=A.ao(g,A.W(B.lJ,B.c.j(0.08),g,g,g,120),g,g,g,-24,-24,g)
o=B.c.j(0.16)
n=A.p(20)
m=A.M(B.c.j(0.22),B.r,1)
l=q===1?"item":"items"
n=A.a([A.B(A.a([A.r(g,A.c(""+q+" "+l,g,g,g,g,g,g,A.o(g,g,B.c.j(0.92),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,0.3,g,g,g,g,g,g),g,g,g),B.f,g,g,new A.q(o,g,m,n,g,g,B.o),g,g,g,g,B.hw,g,g,g)],a1),B.m,g,B.e,B.j,0,g,g),B.ay,A.c("PROJECT TOTAL",g,g,g,g,g,g,A.o(g,g,B.c.j(0.75),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,1.4,g,g,g,g,g,g),g,g,g),B.ak,C.bH3(h.d.gyl(),B.c,!0,B.u)],a1)
if(q>0)B.d.u(n,A.a([B.P,A.c("Sum of all budget line items",g,g,g,g,g,g,A.o(g,g,B.c.j(0.65),g,g,g,g,g,g,g,g,11,g,g,B.cE,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1))
o=A.E(A.x(n,B.B,g,B.e,B.j,0,B.p),1)
n=A.p(14)
m=A.p(14)
l=B.c.j(0.12)
k=A.M(B.hg.j(0.75),B.r,1.6)
t=A.a([new A.ad(0,B.I,B.aI.j(0.28),B.cZ,14)],t)
j=B.aI.j(0.22)
i=A.p(10)
u=A.r(g,A.bB(r,new A.an(B.a0,g,B.ac,B.t,A.a([p,new A.C(D.bJz,A.B(A.a([o,B.ar,A.aI(!1,B.a4,!0,g,A.aM(!1,n,!0,A.eM(new A.C(B.wW,A.x(A.a([A.r(g,D.aua,B.f,g,g,new A.q(j,g,A.M(B.aI.j(0.5),B.r,1),i,g,g,B.o),g,g,g,g,B.ct,g,g,g),B.hE,D.h0B],a1),B.m,g,B.e,B.O,0,B.p),g),g,new A.q(l,g,k,m,t,g,B.o),g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,h.gckx(),g,g,g,g,g,g,g),B.f,B.L,0,g,g,g,g,g,B.aj)],a1),B.m,g,B.e,B.j,0,g,g),g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,g,v,s,new A.ab(B.aC,B.aH,B.x,u,g,g),B.o),g,g,g,g,g,g,g,g)
s=h.d.d.length
d=A.a([new A.h7(1.7777777777777777,d,g),B.aO,w,B.P,u,B.bI,A.B(A.a([A.c("Budget Items ("+s+")",g,g,g,g,g,g,A.o(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,16,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.b7,A.dp(Ag.a55,g,D.fZp,h.gbDZ(),A.br(B.b3,g,g,g,B.c,g,B.hx,g,new A.bc(A.p(12),B.a1),g,g,g))],a1),B.m,g,B.e,B.j,0,g,g),B.ad],a1)
w=h.d.d
if(w.length===0){w=f?B.ei:B.c
v=A.p(14)
u=A.M(f?B.en:B.bN,B.r,1)
t=A.W(B.a3S,f?B.bt:B.bq,g,g,g,48)
s=A.c("No budget items yet",g,g,g,g,g,g,A.o(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,g,g,g,B.Q,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
d.push(A.r(g,A.x(A.a([t,B.Y,s,B.ak,A.c("Add item names, units, and prices to track spending.",g,g,g,g,g,g,A.o(g,g,f?B.bt:B.bq,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),B.K,g,g)],a1),B.m,g,B.e,B.j,0,B.p),B.f,g,g,new A.q(w,g,u,v,g,g,B.o),g,g,g,g,B.pA,g,g,1/0))}else B.d.u(d,new A.O(w,new C.eW8(h,new C.up(f)),A.U(w).k("O<1,w>")))
if(h.e)d.push(new A.C(B.z9,A.at(A.of(g,f?B.bt:B.bq,g,g,g,g,g,g,g,g),g,g,g),g))
return A.cd(g,e,A.bo(!0,A.x(A.a([new A.C(A1.CS,a0,g),A.E(A.cf(A.x(d,B.B,g,B.e,B.j,0,B.p),B.t,g,B.y,g,g,E.zh,g,g,B.ah),1)],a1),B.B,g,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),g,!1,!1,g,g)},
bHC(d,e){var w,v,u=null,t=d.b,s=B.a.i(t).length===0,r=e.a,q=r?B.ei:B.c,p=A.p(16),o=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.cZ,12)],x.V),n=A.p(16),m=A.r(u,u,B.f,u,u,D.bb9,u,u,u,u,u,u,u,5),l=B.b3.j(r?0.22:0.12),k=A.p(12)
l=A.r(u,A.W(s?B.jD:B.hl,B.b5,u,u,u,20),B.f,u,u,new A.q(l,u,u,k,u,u,B.o),u,40,u,u,u,u,u,40)
if(s)t=B.bL
else{k=x.p
t=A.a([A.c(t,u,2,B.a2,u,u,u,A.o(u,u,r?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,1.25,!0,u,u,u,u,u,u,u,u),u,u,u)],k)
if(d.c!==1||d.e!=="each"){w=d.gd0t()
v=A.BF(d.d)
B.d.u(t,A.a([B.at,A.c(w+" "+v,u,u,u,u,u,u,A.o(u,u,r?B.bt:B.bq,u,u,u,u,u,u,u,u,12,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],k))}t=A.x(t,B.B,u,B.bb,B.O,0,B.p)}t=A.E(t,1)
k=A.a([B.b3.j(0.14),B.bW.j(0.1)],x.O)
w=A.p(12)
k=A.r(u,C.bH3(d.c*d.d,B.b5,!1,B.u),B.f,u,u,new A.q(u,u,u,w,u,new A.ab(B.a5,B.a9,B.x,k,u,u),B.o),u,u,u,u,B.hj,u,u,u)
w=x.p
return A.r(u,A.bB(n,new A.O_(A.B(A.a([m,A.E(new A.C(B.anE,A.B(A.a([l,B.bc,t,B.aa,k,A.aK(u,u,u,u,A.W(B.cF,(r?B.bt:B.bq).j(0.75),u,u,u,20),u,u,u,new C.eVU(this,d),u,u,u,u,u,B.cy)],w),B.m,u,B.e,B.j,0,u,u),u),1)],w),B.al,u,B.e,B.j,0,u,u),u),B.ap),B.f,u,D.ba5,new A.q(q,u,u,p,o,u,B.o),u,u,u,B.d7,u,u,u,u)}}
C.afw.prototype={
FG(d){return this.bQS(d)},
bQS(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$FG=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.c
w=3
return A.b(M.ra(d,o,!1),$async$FG)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
w=4
return A.b(A.bO(Av.Pg,null,x.H),$async$FG)
case 4:s=t.d
w=5
return A.b(C.fZT(!0,o,s),$async$FG)
case 5:r=f
q=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
w=6
return A.b(A.M8(r,"ngmy_project_"+A.aE(s.b,q,"_"),!1),$async$FG)
case 6:p=f
w=7
return A.b(M.r9(o,!1),$async$FG)
case 7:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(p,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$FG,v)},
a15(d){return this.cB4(d)},
cB4(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$a15=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
w=3
return A.b(M.ra(d,s,!1),$async$a15)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
A.iz(d,new C.auP(s,t.d,null),!1,"NgmyWorksheetProjectQr",x.H)
w=4
return A.b(M.r9(s,!1),$async$a15)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a15,v)},
RC(d){return this.cx5(d)},
cx5(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$RC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(A.iz(d,D.aO1,!0,"NgmyWorksheetProjectScan",x.N),$async$RC)
case 3:s=f
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(C.bH4(s),$async$RC)
case 4:r=f
if(r==null){if(d.e==null){w=1
break}d.L(x.q).f.T(D.fFn)
w=1
break}q=C.hlv(r)
p=t.e.$1(q)
w=5
return A.b(x.x.b(p)?p:A.ep(p,x.H),$async$RC)
case 5:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+q.b+'" from QR',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$RC,v)},
a16(d){return this.cJw(d)},
cJw(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a16=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(C.bGA(),$async$a16)
case 3:s=f
if(s==null){w=1
break}r=C.hlv(s)
q=t.e.$1(r)
w=4
return A.b(x.x.b(q)?q:A.ep(q,x.H),$async$a16)
case 4:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+r.b+'" from file',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$a16,v)},
C(d){var w=this,v=null,u=A.Q(d).ax.a===B.H,t=new C.up(u),s=w.d.d.length,r=u?B.ei:B.c,q=A.p(28),p=A.a([new A.ad(0,B.I,B.w.j(u?0.35:0.08),B.kC,36)],x.V),o=x.p
return A.bo(!0,new A.C(B.wV,A.r(v,A.x(A.a([w.czF(d,t,s),new A.C(D.bJ_,A.x(A.a([w.b3d(t,"QR restore"),B.Y,A.B(A.a([w.b3c(t,!0,B.jE,B.aI,B.aI,new C.eWa(w,d),"Show to scan","QR code"),B.ar,w.aAB(t,B.jF,B.b2,B.bj,new C.eWb(w,d),"From camera","Scan QR")],o),B.m,v,B.e,B.j,0,v,v),B.ds,w.b3d(t,"Backup files"),B.Y,A.B(A.a([w.aAB(t,B.hz,B.b3,B.bW,new C.eWc(w,d),"Full copy","Backup file"),B.ar,w.aAB(t,S.A_,B.av,B.aW,new C.eWd(w,d),".json backup","Upload file")],o),B.m,v,B.e,B.j,0,v,v)],o),B.B,v,B.e,B.j,0,B.p),v)],o),B.m,v,B.e,B.O,0,B.p),B.ap,v,v,new A.q(r,v,v,q,p,v,B.o),v,v,v,v,v,v,v,v),v),!0,!1,B.af,!0,!0)},
czF(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=x.O
k=e.a?A.a([B.fF,B.cW,B.hJ],k):A.a([B.b5,B.b3,B.bW],k)
w=A.ao(l,A.W(B.vg,B.c.j(0.07),l,l,l,110),l,l,l,-20,-10,l)
v=A.at(A.r(l,l,B.f,l,l,new A.q(B.c.j(0.35),l,l,A.p(4),l,l,B.o),l,4,l,B.lH,l,l,l,36),l,l,l)
u=A.p(14)
t=A.M(B.c.j(0.45),B.r,1.5)
s=A.a([new A.ad(0,B.I,B.w.j(0.2),B.cZ,12)],x.V)
r=this.d
s=A.r(l,C.aTc(!0,A.p(13),64,D.bTA,l,r.c,64),B.ap,l,l,new A.q(l,l,t,u,s,l,B.o),l,64,l,l,l,l,l,64)
u=A.c("Share project",l,l,l,l,l,l,A.o(l,l,B.c.j(0.78),l,l,l,l,l,l,l,l,11,l,l,B.F,l,l,!0,l,1.1,l,l,l,l,l,l),l,l,l)
t=A.c(r.b,l,2,B.a2,l,l,l,I.ad0,l,l,l)
r=C.bH3(r.gyl(),B.c,!1,B.u)
q=B.c.j(0.16)
p=A.p(20)
o=A.M(B.c.j(0.22),B.r,1)
n=f===1?"item":"items"
m=x.p
return A.r(l,new A.an(B.a0,l,B.ac,B.t,A.a([w,new A.C(D.bJl,A.x(A.a([v,A.B(A.a([s,B.eO,A.E(A.x(A.a([u,B.at,t,B.P,A.B(A.a([r,B.aa,A.r(l,A.c(""+f+" "+n,l,l,l,l,l,l,A.o(l,l,B.c.j(0.9),l,l,l,l,l,l,l,l,10,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),B.f,l,l,new A.q(q,l,o,p,l,l,B.o),l,l,l,l,B.f0,l,l,l)],m),B.m,l,B.e,B.j,0,l,l)],m),B.B,l,B.e,B.j,0,B.p),1),A.aK(l,l,l,l,A.W(B.cF,B.c.j(0.85),l,l,l,l),l,l,l,new C.eW9(d),l,l,l,A.n1(l,B.c.j(0.12),l,l,l,l,l,l,l,l,l,l,E.aWE,l,l,l,l),l,l)],m),B.B,l,B.e,B.j,0,l,l)],m),B.m,l,B.e,B.j,0,B.p),l)],m),l),B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.aC,B.aH,B.x,k,l,l),B.o),l,l,l,l,l,l,l,1/0)},
b3d(d,e){var w=null,v=A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3)
return A.B(A.a([v,B.aa,A.c(e.toUpperCase(),w,w,w,w,w,w,A.o(w,w,d.a?B.bt:B.bq,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
b3c(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=null,q=A.p(18),p=A.p(18),o=d.a,n=o?D.am7:B.aQ
if(e)w=B.aI.j(o?0.45:0.35)
else{w=o?B.en:B.bN
w=w.j(o?0.8:1)}w=A.M(w,B.r,e?1.5:1)
v=e?A.a([new A.ad(0,B.I,B.aI.j(0.12),B.cZ,14)],x.V):r
u=g.j(o?0.22:0.14)
t=A.p(12)
s=A.M(h.j(0.35),B.r,1)
t=A.r(r,A.W(f,h,r,r,r,22),B.f,r,r,new A.q(u,r,s,t,r,r,B.o),r,r,r,r,B.uX,r,r,r)
u=A.c(k,r,r,r,r,r,r,A.o(r,r,o?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.eM(new A.C(E.a1S,A.x(A.a([t,B.ad,u,B.bD,A.c(j,r,r,r,r,r,r,A.o(r,r,o?B.bt:B.bq,r,r,r,r,r,r,r,r,11,r,r,B.cE,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),r),r,new A.q(n,r,w,p,v,r,B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,i,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
aAB(d,e,f,g,h,i,j){return this.b3c(d,!1,e,f,g,h,i,j)}}
C.auP.prototype={
S(){return new C.boh()}}
C.boh.prototype={
a1(){this.a3()
this.agT()},
agT(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$agT=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.a
w=7
return A.b(C.bH5(p.c,p.d),$async$agT)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.eVO(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.eVP(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$agT,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(d).ax.a===B.H,f=g?B.Cg:B.j0,e=i.d
e=e==null?h:B.a.Z(e,"NGMYWSSYNC2|")
w=e===!0
v=i.a.d.d.length
e=A.aK(h,h,h,h,A.W(B.eS,g?B.ae:B.ao,h,h,h,18),h,h,h,new C.eVQ(d),h,h,h,h,h,h)
u=x.p
e=A.B(A.a([e,A.E(A.c("Project QR",h,h,h,h,h,h,A.o(h,h,g?B.c:B.a_,h,h,h,h,h,h,h,h,17,h,h,B.u,h,h,!0,h,h,h,h,h,h,h,h),B.K,h,h),1),B.tZ],u),B.m,h,B.e,B.j,0,h,h)
t=A.p(24)
s=x.O
s=g?A.a([B.fF,B.cW,B.hJ],s):A.a([B.b5,B.b3,B.bW],s)
r=x.V
q=A.a([new A.ad(0,B.I,B.b3.j(g?0.4:0.3),B.f5,24)],r)
p=i.a.d
o=A.c(p.b,h,h,h,h,h,h,B.dj,B.K,h,h)
p=C.bH3(p.gyl(),B.c,!1,B.u)
n=B.c.j(0.16)
m=A.p(20)
l=v===1?"item":"items"
s=A.r(h,A.x(A.a([o,B.ak,A.B(A.a([p,B.aa,A.r(h,A.c(""+v+" "+l,h,h,h,h,h,h,A.o(h,h,B.c.j(0.9),h,h,h,h,h,h,h,h,10,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),B.f,h,h,new A.q(n,h,h,m,h,h,B.o),h,h,h,h,B.f0,h,h,h)],u),B.m,h,B.bb,B.j,0,h,h)],u),B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(h,h,h,t,q,new A.ab(B.aC,B.aH,B.x,s,h,h),B.o),h,h,h,h,E.a2e,h,h,1/0)
t=g?D.bv2:B.c
q=A.p(24)
p=A.M(w?B.aI.j(0.4):B.b3.j(0.3),B.r,1)
r=A.a([new A.ad(0,B.I,B.w.j(g?0.25:0.06),B.e_,20)],r)
o=A.a([],u)
n=i.e
if(n!=null)o.push(A.c(n,h,h,h,h,h,h,B.WQ,B.K,h,h))
else{n=i.d
if(n==null)o.push(D.eHk)
else{m=A.p(20)
l=A.M(B.bo,B.r,1)
o.push(A.r(h,A.r2(h,h,!1,n,h,!0,!0,h,!1,B.c),B.f,h,h,new A.q(B.c,h,l,m,h,h,B.o),h,h,h,h,B.bR,h,h,h))}}o.push(B.aO)
n=w?B.aI:B.b3
n=n.j(g?0.15:0.1)
m=A.p(12)
l=A.M((w?B.aI:B.b3).j(0.35),B.r,1)
k=w?B.QA:B.Rc
k=A.W(k,w?B.aI:B.b3,h,h,h,18)
j=w?"Cloud QR \u2014 includes thumbnail and all budget items.":"Offline QR \u2014 use backup file for the full project copy."
o.push(A.r(h,A.B(A.a([k,B.ar,A.E(A.c(j,h,h,h,h,h,h,A.o(h,h,g?B.ae:B.ao,h,h,h,h,h,h,h,h,12,h,h,B.a7,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),1)],u),B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(n,h,l,m,h,h,B.o),h,h,h,h,B.hx,h,h,h))
return A.cd(h,f,A.bo(!0,A.x(A.a([new A.C(At.PF,e,h),A.E(A.cf(A.x(A.a([s,B.aO,A.r(h,A.x(o,B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(t,h,p,q,r,h,B.o),h,h,h,h,B.wZ,h,h,1/0)],u),B.m,h,B.e,B.j,0,B.p),B.t,h,B.y,h,h,E.aoW,h,h,B.ah),1)],u),B.m,h,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),h,!1,!1,h,h)}}
C.auU.prototype={
S(){return new C.aHr(A.Cq(B.P3,B.pg,B.xA))}}
C.aHr.prototype={
t(){this.d.t()
this.a4()},
aPy(d){var w,v=this
if(v.e||v.c==null)return
v.e=!0
w=v.c
w.toString
A.kJ(w,d)},
cgm(d){var w,v,u,t,s,r,q,p="NGMYWSSYNC2|"
if(this.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s=C.iw_(t)
if(s!=null){this.aPy(s)
return}r=C.hAw(t)
if(r!=null)q=A.dt(r,p,0)
else q=!1
if(q){this.aPy(B.a.i(B.a.aX(r,B.a.cd(r,p))))
return}}},
C(d){var w,v,u=this,t=null,s=x.p,r=A.ff(A.a([A.aK(t,t,t,t,A.W(u.f?B.r5:Ao.QI,t,t,t,t,t),t,t,t,new C.eVS(u),t,t,t,t,t,t)],s),t,t,!0,!0,B.Cg,t,1,t,t,t,!1,t,!1,B.c,t,t,t,!0,t,t,t,t,t,D.hbq,t,t,t,1,t,!0),q=A.Cp(u.d,B.c1,u.gcgl()),p=A.p(28)
p=A.at(A.r(t,t,B.f,t,t,new A.q(t,t,A.M(B.b3,B.r,3),p,A.a([new A.ad(2,B.I,B.b3.j(0.35),B.J,24)],x.V),t,B.o),t,260,t,t,t,t,t,260),t,t,t)
w=B.w.j(0.72)
v=A.p(16)
return A.cd(r,B.w,new A.an(B.a0,t,B.b_,B.t,A.a([q,p,A.ao(32,A.r(t,D.hah,B.f,t,t,new A.q(w,t,A.M(B.b3.j(0.45),B.r,1),v,t,t,B.o),t,t,t,t,B.jz,t,t,t),t,t,20,20,t,t)],s),t),t,!1,!1,t,t)}}
C.aMs.prototype={
a8(){return"_WorksheetTab."+this.b}}
C.Px.prototype={
S(){return new C.aHt(D.af_,A.a([],x.D))},
bU(){return this.r.$0()},
ge5(){return this.c}}
C.aHt.prototype={
gcHf(){return J.bIa(this.e,0,new C.eWA())},
a1(){this.a3()
$.aV.bu$.push(this)
this.wR()},
t(){$.aV.ir(this)
this.a4()},
jI(d){if(d===B.h_)this.wR()},
wR(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$wR=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.E4(q.a.c).d5(0,B.jY),$async$wR)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.eWw(q,p))
r.push(6)
w=5
break
case 4:t=3
n=s.pop()
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null&&q.f)q.l(new C.eWx(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$wR,v)},
Jb(d){return this.bNz(d)},
bNy(){return this.Jb(null)},
bNz(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Jb=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iyg(l,d),$async$Jb)
case 3:s=f
if(s==null||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
r=s.a
q=s.b
p=new C.lX(l,r,q,D.dtw,new A.Y(Date.now(),0,!1))
w=4
return A.b(C.MA(t.a.c,p),$async$Jb)
case 4:o=f
w=5
return A.b(t.wR(),$async$Jb)
case 5:n=t.c
if(n==null){w=1
break}if(!o){n.L(x.q).f.T(D.fCt)
w=1
break}n=J.aJ(t.e)
for(;;){if(!n.A()){m=p
break}m=n.gN(n)
if(m.a===l)break}l=!1
if(q!=null)if(B.a.i(q).length!==0){l=m.c
l=l==null||B.a.i(l).length===0}q=x.q
n=t.c
if(l)n.L(q).f.T(D.fEh)
else n.L(q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Project "'+r+'" saved on this device.',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FJ(m)
case 1:return A.h(u,v)}})
return A.i($async$Jb,v)},
FJ(d){return this.cki(d)},
cki(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$FJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.iz(s,new C.auV(u.a.c,d,null),!1,"NgmyWorksheetProjectScreen",x.fA),$async$FJ)
case 2:t=f
w=t!=null?3:4
break
case 3:w=5
return A.b(C.MA(u.a.c,t),$async$FJ)
case 5:case 4:w=6
return A.b(u.wR(),$async$FJ)
case 6:return A.h(null,v)}})
return A.i($async$FJ,v)},
wC(d){return this.c2L(d)},
c2L(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$wC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d==="file"?3:5
break
case 3:w=6
return A.b(C.bGA(),$async$wC)
case 6:s=f
w=4
break
case 5:w=d==="scan"?7:9
break
case 7:r=t.c
r.toString
w=10
return A.b(A.iz(r,D.aO1,!0,"NgmyWorksheetProjectScan",x.N),$async$wC)
case 10:q=f
w=q!=null&&B.a.i(q).length!==0?11:13
break
case 11:w=14
return A.b(C.bH4(q),$async$wC)
case 14:w=12
break
case 13:f=null
case 12:s=f
w=8
break
case 9:s=null
case 8:case 4:if(s==null){r=t.c
if(r==null){w=1
break}r=r.L(x.q).f
r.T(A.b6(null,null,null,null,null,B.t,null,A.c(d==="scan"?"Could not read that QR. Stay online for cloud project codes, or try Upload file.":"Could not read that project backup.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}p=C.hlv(s)
w=15
return A.b(C.MA(t.a.c,p),$async$wC)
case 15:o=f
w=16
return A.b(t.wR(),$async$wC)
case 16:r=t.c
if(r==null){w=1
break}if(!o){r.L(x.q).f.T(D.fEm)
w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+p.b+'"',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FJ(p)
case 1:return A.h(u,v)}})
return A.i($async$wC,v)},
Pa(d){return this.bMf(d)},
bMf(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Pa=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=5
return A.b(A.cp(null,null,!0,null,new C.eWh(d),s,null,!0,!0,x.y),$async$Pa)
case 5:w=f===!0?3:4
break
case 3:w=6
return A.b(C.pp(t.a.c,A.a([],x.D)),$async$Pa)
case 6:w=7
return A.b(t.wR(),$async$Pa)
case 7:s=t.c
if(s==null){w=1
break}s.L(x.q).f.T(D.fCy)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pa,v)},
ckw(d){var w=this.c
w.toString
A.bW(B.L,null,new C.eWq(this,d),w,!0,!0,!0,null,!1,!1,x.z)},
b8L(d,e,f,g,h,i){var w,v,u,t,s,r=null,q=A.p(16),p=g.a
if(p)w=B.js
else w=B.c
v=A.p(16)
u=A.M(p?B.en:B.bN,B.r,1)
t=d.j(0.14)
s=A.p(12)
s=A.r(r,A.W(e,d,r,r,r,22),B.f,r,r,new A.q(t,r,r,s,r,r,B.o),r,r,r,r,B.bX,r,r,r)
t=A.c(i,r,r,r,r,r,r,A.o(r,r,p?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.r(r,A.x(A.a([s,B.ad,t,B.bD,A.c(h,r,r,r,r,r,r,A.o(r,r,p?B.bt:B.bq,r,r,r,r,r,r,r,r,11,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),B.f,r,r,new A.q(w,r,u,v,r,r,B.o),r,r,r,r,B.tj,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,f,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
a1A(d,e){return this.ckj(d,e)},
ckj(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a1A=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(B.L,null,new C.eWl(t,e,d),r,!0,!0,!1,null,!1,!1,x.N),$async$a1A)
case 3:s=g
r=t.c
if(r==null||s==null){w=1
break}w=s==="transfer"?4:6
break
case 4:C.hL4(r,new C.eWm(t),t.a.c,d)
w=5
break
case 6:w=s==="delete"?7:8
break
case 7:w=9
return A.b(t.Pc(d,e),$async$a1A)
case 9:case 8:case 5:case 1:return A.h(u,v)}})
return A.i($async$a1A,v)},
b5K(d,e,f,g,h,i,j){var w,v,u=null,t=f.j(0.12),s=A.p(12)
s=A.r(u,A.W(e,f,u,u,u,22),B.f,u,u,new A.q(t,u,u,s,u,u,B.o),u,u,u,u,B.bX,u,u,u)
if(d)t=B.aA
else t=h.a?B.aQ:B.aD
t=A.c(j,u,u,u,u,u,u,A.o(u,u,t,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=h.a
v=x.p
t=A.E(A.x(A.a([t,A.c(i,u,u,u,u,u,u,A.o(u,u,w?B.bt:B.bq,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],v),B.B,u,B.e,B.j,0,B.p),1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,u,!0,new A.C(Y.HK,A.B(A.a([s,B.bc,t,A.W(B.eT,w?B.bt:B.bq,u,u,u,u)],v),B.m,u,B.e,B.j,0,u,u),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,g,u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj)},
crk(d,e,f,g,h,i){return this.b5K(!1,d,e,f,g,h,i)},
Pc(d,e){return this.bMn(d,e)},
bMn(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pc=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=d.b
w=5
return A.b(A.m4(r,"Cancel","Delete","Remove \u201c"+s+"\u201d and all of its budget items from this device?","Delete project?"),$async$Pc)
case 5:w=g?3:4
break
case 3:w=6
return A.b(C.bFi(t.a.c,d.a),$async$Pc)
case 6:w=7
return A.b(t.wR(),$async$Pc)
case 7:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("Deleted \u201c"+s+"\u201d",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pc,v)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.up(n),l=n?B.c4:B.j0
if(p.f)n=D.bh2
else{w=A.aH(d,B.e9,x.w).w
v=p.bGG(m)
u=p.c1Q(m)
t=p.gbDR()
if(n)s=B.js
else s=B.c
r=A.p(13)
q=x.p
t=A.a([v,B.ad,u,B.aO,new C.GK(A.r(o,A.B(A.a([p.aE0(R.Qg,"Projects",m,D.af_),p.aE0(B.x7,"Cashier",m,D.b4P),p.aE0(B.I6,"Family Tree",m,D.i01)],q),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(s,o,o,r,o,o,B.o),o,o,o,o,o,o,o,o),14,B.ex,0.95,t,o),B.bI],q)
v=p.d
if(v===D.af_){v=J.aa(p.e)
B.d.u(t,A.a([A.B(A.a([A.c("Projects ("+v+")",o,o,o,o,o,o,A.o(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b7,new C.azL(p.gaTU(),o)],q),B.m,o,B.e,B.j,0,o,o),B.ay,p.crm(m)],q))}else{n=p.a
if(v===D.b4P)t.push(new C.aqQ(n.c,m,o))
else{v=p.r
t.push(new C.as6(n.c,n.d,n.e,n.f,new C.eWD(p),new C.eWE(p),new A.b7(v,x.b4)))}}n=A.cf(A.x(t,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,new A.R(20,w.r.b+8,20,32),o,o,B.ah)}return A.cd(o,l,A.bo(!0,n,!0,!1,B.af,!0,!1),o,!1,!1,o,o)},
bGG(d){var w=null,v=A.p(8),u=d.a,t=A.W(A0.a3r,u?B.bt:B.bq,w,w,w,16)
return A.aM(!1,v,!0,new A.C(B.jZ,A.B(A.a([t,B.b9,A.c("Back to Profile",w,w,w,w,w,w,A.o(w,w,u?B.bt:B.bq,w,w,w,w,w,w,w,w,14,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eWe(this),w,w,w,w,w,w,w)},
gbDR(){switch(this.d.a){case 0:return D.aea
case 1:return D.hNX
case 2:return D.aeb}},
c1Q(d){var w=null,v=A.p(15),u=A.a([new A.ad(0,B.I,B.b3.j(0.35),B.cH,16)],x.V),t=x.p,s=A.B(A.a([A.r(w,D.c3p,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,44,w,w,w,w,w,44),B.bc,D.bNQ,A.aI(!1,B.a4,!0,w,A.aM(!1,A.p(12),!0,A.r(w,D.c0R,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,40,w,w,w,w,w,40),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eWi(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)],t),B.B,w,B.e,B.j,0,w,w),r=B.b5.j(0.55),q=A.p(12)
return new C.GK(A.r(w,A.x(A.a([new A.C(B.HE,s,w),A.r(w,A.x(A.a([A.c("Total All Projects",w,w,w,w,w,w,A.o(w,w,B.c.j(0.85),w,w,w,w,w,w,w,w,12,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.at,A.c(A.BF(this.gcHf()),w,w,w,w,w,w,D.fVO,w,w,w)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(r,w,w,q,w,w,B.o),w,w,w,B.ti,B.jz,w,w,1/0)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(B.b3,w,w,v,u,w,B.o),w,w,w,w,w,w,w,1/0),16,B.af,1,D.hNW,w)},
aE0(d,e,f,g){var w,v,u=null,t=this.d===g,s=A.p(12),r=t?B.b3:B.L,q=A.p(12),p=t?A.M(B.c.j(0.55),B.r,2):A.M(B.L,B.r,2),o=t?A.a([new A.ad(0.5,B.I,B.b3.j(0.42),B.cZ,14)],x.V):u
if(t)w=B.c
else w=f.a?B.bt:B.bq
w=A.W(d,w,u,u,u,16)
if(t)v=B.c
else v=f.a?B.bt:B.bq
return A.E(A.aI(!1,B.a4,!0,u,A.aM(!1,s,!0,A.db(u,A.B(A.a([w,B.eh,new A.cZ(1,B.c8,A.c(e,u,1,B.a2,u,u,u,A.o(u,u,v,u,u,u,u,u,u,u,u,12,u,u,B.Q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u)],x.p),B.m,u,B.bb,B.j,0,u,u),u,u,B.co,new A.q(r,u,p,q,o,u,B.o),B.iL,u,u,u,u,B.PD,u,u,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eWz(this,g),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),1)},
crm(d){var w,v,u,t,s,r,q=this,p=null
if(J.ca(q.e)){w=d.a
v=w?B.ei:B.c
u=A.p(15)
t=A.r(p,D.c0X,B.f,p,p,new A.q(p,p,p,p,A.a([new A.ad(2,B.I,B.b3.j(0.5),B.f5,28)],x.V),D.ccQ,B.a6),p,108,p,p,p,p,p,108)
s=A.c("No Projects Yet",p,p,p,p,p,p,A.o(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,18,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=x.p
return new C.GK(A.r(p,A.x(A.a([t,B.ds,s,B.P,A.c("Create a new project, or import one someone shared with you.",p,p,p,p,p,p,A.o(p,p,w?B.bt:B.bq,p,p,p,p,p,p,p,p,14,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),B.K,p,p),B.ee,A.B(A.a([A.E(q.aVy(B.jF,"Scan QR",new C.eWt(q),d),1),B.ar,A.E(q.aVy(S.A_,"Upload file",new C.eWu(q),d),1)],r),B.m,p,B.e,B.j,0,p,p),B.ay,A.bS(D.hlG,p,q.gaTU(),A.br(B.b3,p,p,p,B.c,B.iV,p,p,new A.bc(A.p(12),B.a1),p,p,p))],r),B.m,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(v,p,p,u,p,p,B.o),p,p,p,p,p,p,p,1/0),16,D.bKq,1.05,D.aea,p)}w=J.b9(q.e,new C.eWv(q,d),x.l)
w=A.A(w,w.$ti.k("ak.E"))
return new C.GK(A.x(w,B.m,p,B.e,B.j,0,B.p),16,B.bX,1,D.aea,p)},
aVy(d,e,f,g){var w=null,v=B.b3.j(g.a?0.18:0.1),u=A.p(12),t=A.p(12),s=A.p(12),r=A.M(B.b3.j(0.45),B.r,1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,t,!0,A.r(w,A.x(A.a([A.W(d,B.b5,w,w,w,26),B.P,A.c(e,w,w,w,w,w,w,D.fU1,B.K,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),B.f,w,w,new A.q(w,w,r,s,w,w,B.o),w,w,w,w,AF.a1G,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)},
crl(d,e){var w,v,u=null,t=e.a,s=t?B.ei:B.c,r=A.p(14),q=A.M(t?B.en:B.bN,B.r,1),p=A.a([new A.ad(0,B.I,B.w.j(t?0.35:0.08),B.eI,10)],x.V),o=A.p(14),n=t?B.bt:B.bq
n=A.bB(B.Z2,new A.h7(1.7777777777777777,C.aTc(!0,B.fk,1/0,R.Qg,n,d.c,1/0),u),B.ap)
w=x.p
v=A.E(A.x(A.a([A.c(d.b,u,u,u,u,u,u,A.o(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.at,A.c(""+d.d.length+" budget items \xb7 "+A.BF(d.gyl()),u,u,u,u,u,u,D.fS7,u,u,u)],w),B.B,u,B.e,B.j,0,B.p),1)
return A.r(u,A.aI(!1,B.a4,!0,u,A.aM(!1,o,!0,A.x(A.a([n,new A.C(B.bH,A.B(A.a([v,A.aK(u,u,u,u,A.W(Ay.a4t,t?B.bt:B.bq,u,u,u,u),u,u,u,new C.eWr(this,d,e),u,u,u,u,"Project options",u)],w),B.m,u,B.e,B.j,0,u,u),u)],w),B.B,u,B.e,B.j,0,B.p),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eWs(this,d),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),B.f,u,u,new A.q(s,u,q,r,p,u,B.o),u,u,u,B.ed,u,u,u,1/0)}}
C.bB7.prototype={}
C.rI.prototype={
aj(){var w=this,v=w.c,u=w.d
return A.J(["id",w.a,"name",w.b,"quantity",v,"unitPrice",u,"unitLabel",w.e,"price",v*u],x.N,x.z)},
gd0t(){var w,v,u,t,s=this.c
if(s===B.h.b8(s))w=B.n.v(B.h.M(s))
else{v=B.h.a7(s,2)
u=A.af("\\.?0+$",!0,!1,!1,!1)
w=A.aE(v,u,"")}t=B.a.i(this.e)
if(t.length===0)t="each"
if(t==="each"||t==="pcs")return w+" \xd7"
return w+" "+t+" \xd7"}}
C.lX.prototype={
gyl(){return B.d.cL(this.d,0,new C.cI8())},
aj(){var w=this,v=w.d,u=A.U(v).k("O<1,a7<n,@>>")
v=A.A(new A.O(v,new C.cI7(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"thumbnailPath",w.c,"items",v,"createdAt",w.e.al()],x.N,x.z)},
bfZ(d,e){var w=this,v=e==null?w.c:e,u=d==null?w.d:d
return new C.lX(w.a,w.b,v,u,w.e)},
bfG(d){return this.bfZ(d,null)},
Ub(d){return this.bfZ(null,d)}}
C.IO.prototype={
a8(){return"FamilyGender."+this.b}}
C.ic.prototype={
aj(){var w=this
return A.J(["id",w.a,"name",w.b,"gender",C.hGt(w.c),"parentId",w.d,"spouseId",w.e,"photoPath",w.f,"notes",w.r,"birthDate",w.w,"birthPlace",w.x,"deathDate",w.y,"occupation",w.z,"birthOrder",w.Q,"hidden",w.as,"visibleChildrenCap",w.at],x.N,x.z)},
aGR(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=this,v=m==null?w.d:m,u=o==null?w.e:o,t=n==null?w.f:n
return new C.ic(w.a,j,h,v,u,t,k,d,f,g,l,e,i,p)}}
C.ana.prototype={
a8(){return"FamilyTreeAccessRole."+this.b}}
C.le.prototype={
gare(){var w=this.f
return new A.X(w,new C.bU2(),A.U(w).k("X<1>")).gI(0)},
aj(){var w=this,v=w.f,u=A.U(v).k("O<1,a7<n,@>>")
v=A.A(new A.O(v,new C.bU1(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"code",w.c,"isPrivate",w.d,"collaboratorEmails",w.e,"members",v,"createdAt",w.r.al(),"visibleChildrenPerParent",w.w,"ownerEmail",w.x,"localRole",C.inO(w.y),"games",w.z],x.N,x.z)},
xD(d,e,f,g,h,i,j,k,l){var w=this,v=j==null?w.b:j,u=d==null?w.c:d,t=g==null?w.d:g,s=e==null?w.e:e,r=i==null?w.f:i,q=l==null?w.w:l,p=k==null?w.x:k,o=h==null?w.y:h,n=f==null?w.z:f
return new C.le(w.a,v,u,t,s,r,w.r,q,p,o,n)},
bfY(d,e){var w=null
return this.xD(w,w,w,d,e,w,w,w,w)},
cQK(d,e,f,g,h,i,j){return this.xD(d,e,null,f,g,h,i,j,null)},
aGW(d,e){var w=null
return this.xD(w,w,w,w,d,w,w,e,w)},
cQM(d,e,f,g,h,i,j,k){return this.xD(d,e,null,f,g,h,i,j,k)},
cPb(d){var w=null
return this.xD(w,w,w,w,w,w,w,d,w)},
cPA(d){var w=null
return this.xD(w,w,w,w,w,w,w,w,d)},
bfA(d){var w=null
return this.xD(w,w,d,w,w,w,w,w,w)},
aGD(d){var w=null
return this.xD(w,w,w,w,w,d,w,w,w)},
cQg(d,e,f){var w=null
return this.xD(w,d,w,w,e,w,w,f,w)},
cOZ(d){var w=null
return this.xD(w,w,w,d,w,w,w,w,w)},
cPM(d,e){var w=null
return this.xD(d,w,w,w,w,w,e,w,w)}}
C.cI9.prototype={
a8(){return"WrapAlignment."+this.b}}
C.cIa.prototype={
a8(){return"WrapCrossAlignment."+this.b}}
C.aJC.prototype={}
C.bbH.prototype={
ai(d){this.a=d.a
this.b=d.b},
cZ(d){var w=new C.bbH()
w.a=this.a
w.b=this.b
return w},
v(d){return A.b5(this).v(0)+" first:"+this.a+" last:"+this.b}}
C.bbG.prototype={
gxu(){return!0},
gHe(){return this.z.b<this.b.length},
aX7(d){switch(0){case 0:return d.a.c}},
aWO(d){switch(0){case 0:return d.a.d}},
bWk(d,e){switch(0){case 0:return new A.hY(d,e)}},
bVI(d,e,f){var w=e-f
switch(0){case 0:return d?w:0}},
hs(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.b,b3=b2.length
if(b3===0||b1.z.a>=b3){b1.a=new A.j5(0,0,B.n.D(0,b5.a,b5.b),B.n.D(0,b5.c,b5.d))
return}w=A.Iy(b4)
switch(0){case 0:v=b5.b
u=new A.lb(0,v,0,1/0)
t=w===B.WJ
break}s=A.a([],x.gZ)
r=A.S(x.gF,x.S)
for(b3=b1.z,q=B.d.fB(b2,b3.a),p=q.length,o=b1.f,n=b1.w,m=0,l=0,k=0,j=0,i=0,h=0;h<q.length;q.length===p||(0,A.H)(q),++h){g=q[h]
g.hs(b4,u,!0)
f=b1.aX7(g)
f.toString
e=b1.aWO(g)
e.toString
if(i>0&&k+o+f>v){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJC(k,j,i))
k=0
j=0
i=0}k+=f
if(i>0)k+=o
j=Math.max(j,e);++i
r.n(0,g,s.length)}if(i>0){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJC(k,j,i))}d=s.length
switch(0){case 0:q=b5.cq(new A.hY(m,l))
a0=q.a
a1=q.b
b1.a=new A.j5(0,0,a0,a1)
break}Math.max(0,a1-l)
switch(0){case 0:break}q=b3.a
b3.b=q
for(p=a1+0.01,a2=q,a3=a1,a4=0;a4<d;++a4){a5=s[a4]
j=a5.b
Math.max(0,a0-a5.a)
switch(0){case 0:break}a6=t?a0:0
a7=a3-j
a3=a7
if(a3<-0.01||a3+j>p)break
for(q=B.d.fB(b2,a2),f=q.length,h=0;h<q.length;q.length===f||(0,A.H)(q),++h){g=q[h]
if(r.h(0,g)!==a4)break;++a2
a8=b1.aX7(g)
e=b1.aWO(g)
e.toString
a9=b1.bVI(!0,j,e)
if(t){a8.toString
a6-=a8}e=b1.bWk(a6,a3+a9)
b0=g.a
g.a=new A.j5(e.a,e.b,b0.c,b0.d)
if(t)a6-=o
else{a8.toString
a6+=a8+o}}a3-=n
a3=a3
b3.b=a2}},
h7(d){var w,v,u,t,s,r=this
r.lL(d)
w=d.b
w.iK()
v=A.dA()
u=r.a
v.en(u.a,u.b,0,1)
w.pM(0,v)
for(u=r.z,u=B.d.dj(r.b,u.a,u.b),t=u.length,s=0;s<u.length;u.length===t||(0,A.H)(u),++s)u[s].h7(d)
w.nP(0)},
HN(d,e){var w=this.z
w.a=e.a
w.b=e.b
w.a=e.b},
iK(){return this.z}}
C.bzo.prototype={}
var z=a.updateTypes(["ay<~>()","P(ic)","~()","P(le)","P(nK)","a7<n,@>(le)","G(le,le)","G(ic,ic)","n(ic)","le(a7<@,@>)","P(lX)","nK(a7<@,@>)","a7<n,@>(nK)","P(v0)","v0()","G(ic)","ag<ic>()","P(zQ)","a13(a_)","n?(ic)","f0<n?>(ic)","ay<~>(lX)","P(rI)","a7<n,@>(ic)","ic(a7<@,@>)","G(lX,lX)","P(agP)","~(bh)","w(p1)","G(G,aaU)","P(qX<G>)","~(qX<G>)","UF(a_)","P(Nf)","P(v_)","~(ic)","n(n)","X_(a_)","UE(a_)","aff(a_)","a_U(a_)","ic(ic)","cS(bt<n,H0>)","cS(Ld)","a0p(a_)","G?(ic)","ic()","P(Ld)","C(ic)","~(IO)","a0l(a_)","w(IO,n,Z)","P(agI)","bt<n,ag<a7<n,@>>>(n,ag<nK>)","a0n(a_)","+count,id,name(G,n,n)(le)","n(le)","a1l(a_)","a1m(a_)","P(mi)","mi()","a_o(a_)","a39(a_)","a_Z(a_)","a_Y(a_)","~(G)","~(n,lM?)","w(rI)","afw(a_)","~(lJ)","ay<~>([n?])","F(F,lX)","w(lX)","F(F,rI)","a7<n,@>(rI)","rI(a7<@,@>)","ag<lM>()","v_()","n(Y)","lX(a7<@,@>)","cu(IN)","n(lX)","a7<n,@>(lX)","G(nK,nK)","le(a7<n,@>)","le(le)"])
C.fRE.prototype={
$1(d){return d.a+" "+d.b},
$S:125}
C.fRD.prototype={
bpj(d){var w=0,v=A.j(x.T),u,t=this,s,r,q,p,o
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a,r=null,q=0
case 3:if(!(q<2)){w=5
break}w=6
return A.b(A.qT(s,d,B.hR,"book",E.Hn),$async$$1)
case 6:p=f
o=p.b
if(o!=null&&B.a.i(o).length!==0){u=o
w=1
break}r=p.a
case 4:++q
w=3
break
case 5:throw A.V(r!=null&&A.HN(r)?y.k:y.A)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$1(d){return this.bpj(d)},
$S:276}
C.fRF.prototype={
$1(d){return d.b},
$S:125}
C.h16.prototype={
$1(d){var w=null
return A.eX(w,B.L,new H.QX(this.a,this.b,w),w,w,0,B.a1V,w,B.dh,w,w,w)},
$S:45}
C.fDL.prototype={
$1(d){return d!=null},
$S:211}
C.fDM.prototype={
$1(d){var w
if(d!=null)w=Math.abs(d.a)<=1.5&&Math.abs(d.b)<=1.5
else w=!0
return w},
$S:211}
C.fDR.prototype={
$1(d){if(this.a)return new A.k(d.a*520,d.b*160)
return d},
$S:132}
C.fPb.prototype={
$4$bold$valueColor(d,e,f,g){var w=null,v=A.fc(d,w,w,w,A.ho(w,B.tP,w,w,w,w,w,w,w,B.dG,w,w,10.5,w,B.eD,w,!0,w,w,w,w),w),u=f?B.eD:B.v_
return new A.ow(D.bFL,A.abI(A.a([new A.h5(130,w,v),new A.zO(1,B.I1,A.fc(e,w,w,w,A.ho(w,g==null?D.eJO:g,w,w,w,w,w,w,w,B.dG,w,w,11,w,u,w,!0,w,w,w,w),w))],x.h),B.z3,B.lQ))},
$2(d,e){return this.$4$bold$valueColor(d,e,!1,null)},
$3$bold(d,e,f){return this.$4$bold$valueColor(d,e,f,null)},
$S:1971}
C.fPa.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Missed days",f=A.wd(999)
f=A.xP(A.mb(h,A.fc("Cashier",h,h,h,A.ho(h,D.AU,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),h,new A.lc(D.eJE,h,f,B.i7,h),h,h,D.bGc,h))
w=A.xP(A.fc("Debt receipt",h,h,h,A.ho(h,h,h,h,h,h,h,h,h,B.dG,h,h,22,h,B.eD,h,!0,h,h,h,h),h))
v=A.xP(A.fc(C.xv(new A.Y(Date.now(),0,!1),!0),h,h,h,D.acA,h))
u=A.wd(12)
t=i.b
s=B.a.i(t.b)
if(s.length===0)s="\u2014"
s=A.fc(s,h,h,h,A.ho(h,h,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,h,h,h,h),h)
r=A.fc("Person who owes",h,h,h,D.acA,h)
q=A.wd(10)
p=x.h
u=A.mb(h,A.zG(A.a([s,new A.h5(h,2,h),r,new A.h5(h,10,h),A.mb(h,A.zG(A.a([A.fc("Amount owed",h,h,h,D.acA,h),new A.h5(h,2,h),A.fc(A.BF(t.c),h,h,h,A.ho(h,D.AU,h,h,h,h,h,h,h,B.dG,h,h,20,h,B.eD,h,!0,h,h,h,h),h)],p),B.t9,B.lQ),h,new A.lc(B.q3,h,q,B.i7,h),h,h,D.bFr,1/0)],p),B.t9,B.lQ),h,new A.lc(E.aPt,h,u,B.i7,h),h,h,D.bHp,1/0)
q=new A.oe(D.eJI,0.9,B.l9)
r=A.wd(12)
s=i.c
o=s.$2("Original due",C.xv(t.r,!1))
n=s.$2("Current due",C.xv(t.f,!1))
m=i.d
l=new A.oe(m,1.1,B.l9)
k=A.wd(8)
j=i.a
k=A.a([o,n,new A.h5(h,6,h),A.mb(h,A.xP(A.fc(t.gaO6(),h,h,h,A.ho(h,m,h,h,h,h,h,h,h,B.dG,h,h,11,h,B.eD,h,!0,0.5,h,h,h),h)),h,new A.lc(h,new A.qi(l,l,l,l),k,B.i7,h),h,h,D.bGl,1/0),new A.h5(h,10,h),s.$4$bold$valueColor("Date paid",j.c,!0,j.b)],p)
if(t.x!=null&&i.e)k.push(s.$4$bold$valueColor(g,"None \u2014 paid on time",!0,D.AU))
else{o=i.f
n=o.length
if(n===0)k.push(s.$4$bold$valueColor(g,"None yet",!0,D.AU))
else{n=A.fc("Missed days ("+n+")",h,h,h,A.ho(h,B.tP,h,h,h,h,h,h,h,B.dG,h,h,10.5,h,B.eD,h,!0,h,h,h,h),h)
m=A.U(o).k("O<1,Uc>")
o=A.A(new A.O(o,new C.fP9(),m),m.k("ak.E"))
B.d.u(k,A.a([new A.h5(h,4,h),n,new A.h5(h,6,h),new C.bbG(5,5,new C.bbH(),o)],p))}}o=B.a.i(t.y)
if(o.length!==0)B.d.u(k,A.a([new A.h5(h,8,h),s.$2("Notes",o)],p))
f=A.a([f,new A.h5(h,8,h),w,new A.h5(h,3,h),v,new A.h5(h,16,h),u,new A.h5(h,10,h),A.mb(h,A.zG(k,B.z3,B.lQ),h,new A.lc(h,new A.qi(q,q,q,q),r,B.i7,h),h,h,B.anI,1/0)],p)
w=j.a
if(w!=null){v=new A.oe(B.KD,1,B.l9)
B.d.u(f,A.a([new A.h5(h,16,h),A.fc("Debtor signature",h,h,h,A.ho(h,B.tP,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),new A.h5(h,6,h),A.mb(h,new A.J3(w,B.Zf,h,h),h,new A.lc(h,new A.qi(v,v,v,v),A.wd(6),B.i7,h),82,h,B.PE,1/0)],p))}f.push(new A.h5(h,18,h))
if(t.x!=null)w=i.e?"Payment was received on time.":"Payment was received after one or more missed days (shown in red)."
else w="This debt is still unpaid. Missed days appear in red when the due date has passed."
f.push(A.fc(w,h,h,h,D.fKq,h))
f.push(new A.h5(h,18,h))
f.push(A.xP(A.fc("NGMY.ORG",h,h,h,A.ho(h,D.AU,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,1.8,h,h,h),h)))
return f},
$S:417}
C.fP9.prototype={
$1(d){var w=null,v=new A.oe(D.KE,0.7,B.l9),u=A.wd(999)
return A.mb(w,A.fc(C.xv(d,!1),w,w,w,A.ho(w,D.KE,w,w,w,w,w,w,w,B.dG,w,w,9.5,w,B.eD,w,!0,w,w,w,w),w),w,new A.lc(w,new A.qi(v,v,v,v),u,B.i7,w),w,w,D.bLN,w)},
$S:1972}
C.ca1.prototype={
$1(d){var w=null,v=B.bA.j(0.08),u=A.p(999),t=A.M(B.bA.j(0.28),B.r,1)
return A.r(w,A.c(C.xv(d,!1),w,w,w,w,w,w,D.fRA,w,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,w,B.fh,w,w,w)},
$S:1973}
C.h1E.prototype={
$1(d){var w=null,v=A.aH(d,B.c3,x.w).w,u=A.p(26),t=A.aK(w,w,w,w,E.aut,w,w,w,new C.h1B(d),w,w,w,w,w,B.cy),s=this.a,r=this.b,q=B.c.j(0.28),p=x.p
return A.eX(w,B.L,new A.cV(new A.b_(0,380,0,v.a.b*0.9),A.aI(!1,B.a4,!0,u,new A.C(B.a1H,A.x(A.a([new A.bJ(B.a9,w,w,t,w),new A.cZ(1,B.c8,A.cf(A.x(A.a([new A.dS(new C.b0N(r,w),s),B.Y,A.B(A.a([A.E(A.eh(B.A6,w,D.hhW,new C.h1C(s,r,d),A.dq(w,w,w,w,w,w,w,w,w,B.c,w,w,B.fo,w,new A.bc(A.p(14),B.a1),new A.az(q,1,B.r,-1),w,w,w,w)),1),B.aa,A.E(A.dp(B.a4Y,w,D.hes,new C.h1D(r,d),A.br(B.b5,w,w,w,B.c,w,B.fo,w,new A.bc(A.p(14),B.a1),w,w,w)),1)],p),B.m,w,B.e,B.j,0,w,w)],p),B.m,w,B.e,B.O,0,B.p),B.t,w,B.y,w,w,w,w,w,B.ah),w)],p),B.m,w,B.e,B.O,0,B.p),w),B.f,B.aD,0,w,w,w,w,w,B.aj),w),w,w,0,B.aoM,w,B.dh,w,w,w)},
$S:45}
C.h1B.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h1C.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:m=$.aV.aE$.x.h(0,t.a)
m=m==null?null:m.gbg()
x.az.a(m)
if(m==null){w=1
break}w=4
return A.b(m.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hg(B.h7),$async$$0)
case 3:s=e
if(s==null){w=1
break}r=J.eP(B.dH.gaT(s))
m=t.b
q=B.a.i(m.b)
p=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
o=A.aE(q,p,"_")
if(o.length>32)o=B.a.az(o,0,32)
w=5
return A.b(A.rD(r,"ngmy_cashier_receipt_"+(o.length===0?m.a:o)+".png"),$async$$0)
case 5:n=e
m=t.c
if(m.e!=null)m.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(n,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.h1D.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.fWx(u.a),$async$$0)
case 2:t=e
s=u.b
if(s.e!=null){s=s.L(x.q).f
s.T(A.b6(null,null,null,null,null,B.t,null,A.c(t?"Print dialog opened.":"Could not print receipt.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))}return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.h1w.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.b
return A.eX(w,B.aD,A.x(A.a([new A.C(D.bHd,A.B(A.a([A.E(A.c(this.a,w,w,w,w,w,w,B.ob,w,w,w),1),A.aK(w,w,w,w,B.lM,w,w,w,new C.h1u(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),w),new A.cZ(1,B.c8,new A.C(B.ew,A.bB(A.p(14),A.hb(t,B.A,w,w,B.cj,B.dP,!1,w,!1,w,w),B.ap),w),w),new A.C(B.Pm,new A.a6(1/0,w,A.dp(B.nW,w,D.aZV,new C.h1v(t,this.c,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w),w)],u),B.m,w,B.e,B.O,0,B.p),w,w,w,B.Px,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:45}
C.h1u.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h1v.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(A.rD(u.a,u.b),$async$$0)
case 2:t=e
s=u.c
if(s.e!=null)s.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.h1I.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.a,s=this.b
return A.eX(w,B.aD,new A.C(D.bHl,A.x(A.a([A.B(A.a([D.bMX,A.aK(w,w,w,w,B.lM,w,w,w,new C.h1G(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),B.P,new A.dS(A.bB(A.p(14),A.r(w,A.b4(w,w,w,new C.bdY(s.ax,w),B.aw),B.f,B.c,w,w,w,200,w,w,w,w,w,1/0),B.ap),t),B.ad,new A.a6(1/0,w,A.dp(B.nW,w,D.aZV,new C.h1H(t,s,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w)],u),B.m,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:45}
C.h1G.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h1H.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=$.aV.aE$.x.h(0,t.a)
n=n==null?null:n.gbg()
x.az.a(n)
if(n==null){w=1
break}w=4
return A.b(n.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hg(B.h7),$async$$0)
case 3:s=e
if(s==null){w=1
break}n=t.b
r=B.a.i(n.b)
q=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
p=A.aE(r,q,"_")
if(p.length>32)p=B.a.az(p,0,32)
r=J.eP(B.dH.gaT(s))
w=5
return A.b(A.rD(r,"ngmy_cashier_signature_"+(p.length===0?n.a:p)+".png"),$async$$0)
case 5:o=e
n=t.c
if(n.e!=null)n.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(o,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.fIX.prototype={
$1(d){return d.a===this.a},
$S:263}
C.dQC.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dQn.prototype={
bov(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:q=u.b
p=q.c
p.toString
t=q.a.d.a?B.ei:B.c
s=u.a
w=2
return A.b(A.bW(t,null,new C.dQq(s,q,e),p,!0,!0,!1,B.L_,!1,!1,x.N),$async$$2)
case 2:r=g
if(r!=null)d.$1(new C.dQr(s,r))
return A.h(null,v)}})
return A.i($async$$2,v)},
$2(d,e){return this.bov(d,e)},
$S:1974}
C.dQq.prototype={
$1(d){var w,v=null,u=this.c===B.xG,t=u?D.dB2:D.dwi
u=u?"Male":"Female"
w=this.b
u=A.c("Choose "+u.toLowerCase()+" icon",v,v,v,v,v,v,A.o(v,v,w.a.d.a?B.aQ:B.aD,v,v,v,v,v,v,v,v,15,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return A.bo(!0,new A.C(D.bI1,A.x(A.a([u,B.at,A.c("Default is already set \u2014 pick another if you want.",v,v,v,v,v,v,A.o(v,v,w.a.d.a?B.bt:B.bq,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad,A.jh(!0,v,v,B.y,D.fB8,new C.dQp(this.a,w,t,d),t.length,v,B.eg,B.ah,!0)],x.p),B.al,v,B.e,B.O,0,B.p),v),!0,!1,B.af,!0,!0)},
$S:30}
C.dQp.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.c[e],q=r===t.a.e,p=A.p(14)
if(q)w=B.cW.j(0.14)
else w=t.b.a.d.a?B.a_:B.aQ
v=A.p(14)
if(q)u=B.cW
else u=(t.b.a.d.a?B.bt:B.bq).j(0.16)
u=A.M(u,B.r,q?1.6:1)
return A.aM(!1,p,!0,A.r(B.A,C.b0M(r,26),B.f,s,s,new A.q(w,s,u,v,s,s,B.o),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,new C.dQo(t.d,r),s,s,s,s,s,s,s)},
$S:201}
C.dQo.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.dQr.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dQl.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:91}
C.dQm.prototype={
$4(d,e,f,g){var w=this,v=null,u=x.X,t=A.cP(B.co,e,v)
return new A.dg(e,!1,A.iA(B.A,A.at(A.aI(!1,B.a4,!0,v,new A.e5(new C.dQk(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w),v),B.f,B.L,0,v,v,v,v,v,B.aj),v,v,v),v,new A.bk(t,new A.bp(0.96,1,u),u.k("bk<bP.T>"))),v)},
$S:34}
C.dQk.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aH(d,B.c3,x.w).w,i=l.b,h=i.a.d.a,g=h?B.ei:B.c,f=A.p(14),e=A.M((h?B.bt:B.bq).j(0.16),B.r,1)
h=l.c==null
w=h?"Add person":"Edit"
w=A.E(A.c(w,k,k,k,k,k,k,A.o(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,16,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1)
v=A.p(8)
u=x.p
v=A.B(A.a([w,A.aM(!1,v,!0,new A.C(B.ex,A.W(B.cF,i.a.d.a?B.bt:B.bq,k,k,k,20),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dQ5(d),k,k,k,k,k,k,k)],u),B.m,k,B.e,B.j,0,k,k)
w=l.d
t=A.o(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=i.aW1("Name")
r=l.a
q=r.d==null?k:new C.dQ6(r,l.e,a0)
p=A.p(20)
o=i.a.d.a?B.bu:B.ny
n=A.M(B.cW.j(0.35),B.r,1)
m=r.d
t=A.aQ(k,B.M,h,k,!0,B.t,k,A.aS(),w,k,k,k,k,k,2,s.aGM(new A.C(B.eN,A.aM(!1,p,!0,A.r(B.A,C.b0M(m==null?"\ud83d\udc64":A.fQ1(r.e,m),18),B.f,k,k,new A.q(o,k,n,k,k,k,B.a6),k,34,k,B.ct,k,k,k,34),k,!0,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k),k)),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.l5,k,B.acq,k,k)
v=A.a([v,B.ad,t,B.P,A.c("Gender (required)",k,k,k,k,k,k,A.o(k,k,i.a.d.a?B.bt:B.bq,k,k,k,k,k,k,k,k,11.5,k,k,B.Q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.ak,A.B(A.a([A.E(i.aWE("\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","Male",new C.dQ7(r,a0),r.d===B.xG),1),B.aa,A.E(i.aWE("\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","Female",new C.dQc(r,a0),r.d===B.a8P),1)],u),B.m,k,B.e,B.j,0,k,k)],u)
if(r.d!=null)B.d.u(v,A.a([B.P,new A.bJ(B.a5,k,k,A.iB(D.c2F,D.hgi,new C.dQd(r,l.e,a0),A.fP(k,k,k,k,k,k,k,k,k,k,k,B.cW,k,k,k,k,k,k,k,k,k,k,k,k,k,B.cy)),k)],u))
v.push(B.Y)
t=A.o(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=A.a([new A.zS(A.af("[0-9.]",!0,!1,!1,!1),!0,"")],x.aS)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aS(),l.f,k,k,k,k,k,2,i.aW2("Amount","$ "),B.y,!0,k,!0,k,!1,k,B.am,k,k,s,k,k,B.eK,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.Y)
t=i.a.d.a
s=t?B.a_:B.aQ
q=A.p(10)
p=A.p(10)
o=A.p(10)
n=A.M((t?B.bt:B.bq).j(0.22),B.r,1)
t=A.c("Pay by",k,k,k,k,k,k,A.o(k,k,i.a.d.a?B.bt:B.bq,k,k,k,k,k,k,k,k,11,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
m=C.xv(r.a,!1)
v.push(A.aI(!1,B.a4,!0,q,A.aM(!1,p,!0,A.r(k,A.B(A.a([A.E(A.x(A.a([t,B.bD,A.c(m,k,k,k,k,k,k,A.o(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.Q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],u),B.B,k,B.e,B.j,0,B.p),1),D.c_m],u),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,n,o,k,k,B.o),k,k,k,k,B.bg,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dQe(r,d,a0),k,k,k,k,k,k,k),B.f,s,0,k,k,k,k,k,B.aj))
if(!h)B.d.u(v,A.a([B.P,A.c("Extending keeps missed days already counted.",k,k,k,k,k,k,A.o(k,k,i.a.d.a?B.bt:B.bq,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k)],u))
v.push(B.Y)
t=A.o(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aS(),l.r,k,k,k,k,k,2,i.aW1("Note (optional)"),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,2,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.ad)
v.push(A.c("Optional verification",k,k,k,k,k,k,A.o(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,12.5,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(A.c("ID photo, selfie, and signature from the person who owes you \u2014 all optional.",k,k,k,k,k,k,A.o(k,k,i.a.d.a?B.bt:B.bq,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(i.b4c(r.b.length!==0,B.nO,new C.dQf(r,i,a0),new C.dQg(r,a0),"Upload from gallery","ID photo"))
v.push(i.b4c(r.c.length!==0,D.bTx,new C.dQh(r,i,d,a0),new C.dQi(r,a0),"Camera or gallery","Selfie"))
v.push(B.P)
t=l.w
v.push(new AA.a9C("Signature (optional)",t,new C.dQj(a0),new C.dQ8(a0,t),new C.dQ9(d,t,a0),k))
v.push(B.ay)
i=i.a.d.a
t=i?B.bt:B.bq
s=(i?B.bt:B.bq).j(0.28)
s=A.E(A.ec(E.aZP,new C.dQa(d),A.dq(k,k,k,k,k,k,k,k,k,t,k,k,B.tg,k,new A.bc(A.p(10),B.a1),new A.az(s,1,B.r,-1),k,k,k,k)),1)
t=A.br(B.cW,k,k,k,B.c,k,B.tg,k,new A.bc(A.p(10),B.a1),k,k,k)
v.push(A.B(A.a([s,B.aa,A.E(A.bS(A.c(h?"Save":"Update",k,k,k,k,k,k,B.w_,k,k,k),k,new C.dQb(r,w,d),t),1)],u),B.m,k,B.e,B.j,0,k,k))
return A.r(k,A.cf(A.x(v,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.f,k,new A.b_(0,1/0,0,j.a.b*0.88),new A.q(g,k,e,f,k,k,B.o),k,k,k,B.tk,B.jz,k,k,360)},
$S:175}
C.dQ5.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dQ6.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dQ7.prototype={
$0(){return this.b.$1(new C.dQ4(this.a))},
$S:0}
C.dQ4.prototype={
$0(){var w=this.a
w.d=B.xG
w.e="\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dQc.prototype={
$0(){return this.b.$1(new C.dQ3(this.a))},
$S:0}
C.dQ3.prototype={
$0(){var w=this.a
w.d=B.a8P
w.e="\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dQd.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dQe.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(A.zt(null,u.b,A.cb(2020,1,1,0,0,0,0,0),null,s,A.cb(2100,1,1,0,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)u.c.$1(new C.dQ2(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dQ2.prototype={
$0(){var w=this.b
return this.a.a=A.cb(w.gcv(),w.gct(),w.gcN(),0,0,0,0,0)},
$S:0}
C.dQf.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.QR(!1),$async$$0)
case 2:t=e
if(t!=null)u.c.$1(new C.dQ1(u.a,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dQ1.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dQg.prototype={
$0(){return this.b.$1(new C.dQ0(this.a))},
$S:0}
C.dQ0.prototype={
$0(){return this.a.b=""},
$S:0}
C.dQh.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.b
q=r.a.d.a?B.ei:B.c
w=3
return A.b(A.bW(q,null,new C.dPZ(),t.c,!0,!0,!1,null,!1,!1,x.N),$async$$0)
case 3:p=e
if(p==null){w=1
break}w=4
return A.b(r.QR(p==="camera"),$async$$0)
case 4:s=e
if(s!=null)t.d.$1(new C.dQ_(t.a,s))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPZ.prototype={
$1(d){var w=null
return A.bo(!0,A.x(A.a([A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.au1,w,w,w,w,new C.dPT(d),!1,w,w,w,w,w,w,w,D.h6P,w,w,w),A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.au_,w,w,w,w,new C.dPU(d),!1,w,w,w,w,w,w,w,D.hdt,w,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),!0,!1,B.af,!0,!0)},
$S:30}
C.dPT.prototype={
$0(){A.a8(this.a,!1).P("camera")
return null},
$S:0}
C.dPU.prototype={
$0(){A.a8(this.a,!1).P("gallery")
return null},
$S:0}
C.dQ_.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dQi.prototype={
$0(){return this.b.$1(new C.dPY(this.a))},
$S:0}
C.dPY.prototype={
$0(){return this.a.c=""},
$S:0}
C.dQj.prototype={
$0(){return this.a.$1(new C.dPX())},
$S:0}
C.dPX.prototype={
$0(){},
$S:0}
C.dQ8.prototype={
$0(){return this.a.$1(new C.dPW(this.b))},
$S:0}
C.dPW.prototype={
$0(){return B.d.a6(this.a)},
$S:0}
C.dQ9.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(A.ajH(u.a,null,null,new C.dPV(u.c,t),t,"Debtor signature"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPV.prototype={
$4(d,e,f,g){this.a.$1(new C.dPS(this.b,d))},
$S:405}
C.dPS.prototype={
$0(){var w=this.a
B.d.a6(w)
B.d.u(w,this.b)},
$S:0}
C.dQa.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dQb.prototype={
$0(){var w=this
if(B.a.i(w.b.a.a).length===0){w.c.L(x.q).f.T(D.fGe)
return}if(w.a.d==null){w.c.L(x.q).f.T(D.fD7)
return}A.a8(w.c,!1).P(!0)},
$S:0}
C.dQF.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:91}
C.dQG.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=null,q=this.a,p=q.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bt:B.bq).j(0.16),B.r,1)
p=A.c("Mark paid?",r,r,r,r,r,r,A.o(r,r,q.a.d.a?B.aQ:B.aD,r,r,r,r,r,r,r,r,16,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=this.b
v=w.b
u=A.BF(w.c)
v=A.c(v+" \xb7 "+u,r,r,r,r,r,r,A.o(r,r,q.a.d.a?B.bt:B.bq,r,r,r,r,r,r,r,r,13,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
u=w.As(r).length
u=A.c("Missed days: "+u,r,r,r,r,r,r,A.o(r,r,w.As(r).length>0?B.bA:B.cW,r,r,r,r,r,r,r,r,12,r,r,B.Q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
q=q.a.d.a
w=q?B.bt:B.bq
t=(q?B.bt:B.bq).j(0.28)
s=x.p
return new A.dg(e,!1,A.at(A.aI(!1,B.a4,!0,r,A.r(r,A.x(A.a([p,B.P,v,u,B.ay,A.B(A.a([A.E(A.ec(B.qe,new C.dQD(d),A.dq(r,r,r,r,r,r,r,r,r,w,r,r,B.jx,r,new A.bc(A.p(10),B.a1),new A.az(t,1,B.r,-1),r,r,r,r)),1),B.aa,A.E(A.bS(D.hdU,r,new C.dQE(d),A.br(B.cW,r,r,r,B.c,r,B.jx,r,new A.bc(A.p(10),B.a1),r,r,r)),1)],s),B.m,r,B.e,B.j,0,r,r)],s),B.al,r,B.e,B.O,0,B.p),B.f,r,r,new A.q(o,r,m,n,r,r,B.o),r,r,r,B.zi,B.HE,r,r,300),B.f,B.L,0,r,r,r,r,r,B.aj),r,r,r),r)},
$S:34}
C.dQD.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dQE.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dQz.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=new C.dQA(r),p=r.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bt:B.bq).j(0.14),B.r,1),l=this.b,k=l.b
p=x.p
k=A.B(A.a([A.E(A.c(k,s,1,B.a2,s,s,s,A.o(s,s,r.a.d.a?B.aQ:B.aD,s,s,s,s,s,s,s,s,14,s,s,B.F,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1),A.c(A.BF(l.c),s,s,s,s,s,s,D.fT6,s,s,s)],p),B.m,s,B.e,B.j,0,s,s)
w=A.kk((r.a.d.a?B.bt:B.bq).j(0.12),s,1,s,s,s)
v=q.$3$icon$label$onTap(B.a3S,"View receipt",new C.dQs(r,d,l))
u=l.x!=null
t=u?B.pO:B.r2
u=u?"Mark unpaid":"Mark paid"
p=A.a([new A.C(D.bHi,k,s),w,v,q.$3$icon$label$onTap(t,u,new C.dQt(r,d,l)),q.$3$icon$label$onTap(B.Dh,"Edit",new C.dQu(r,d,l))],p)
if(B.a.i(l.as).length!==0)p.push(q.$3$icon$label$onTap(B.nO,"View / download ID",new C.dQv(r,d,l)))
if(B.a.i(l.at).length!==0)p.push(q.$3$icon$label$onTap(D.bTw,"View / download selfie",new C.dQw(r,d,l)))
if(l.gaIA())p.push(q.$3$icon$label$onTap(B.a4O,"View / download signature",new C.dQx(r,d,l)))
p.push(q.$4$color$icon$label$onTap(B.bA,B.ey,"Delete",new C.dQy(r,d,l)))
p.push(B.at)
return A.bo(!0,new A.C(B.ti,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,s,new A.q(o,s,m,n,s,s,B.o),s,s,s,s,s,s,s,s),s),!0,!1,B.af,!0,!0)},
$S:30}
C.dQA.prototype={
$4$color$icon$label$onTap(d,e,f,g){var w,v=null
if(d==null)w=this.a.a.d.a?B.aQ:B.aD
else w=d
return A.aM(!1,v,!0,new A.C(B.fp,A.B(A.a([A.W(e,w,v,v,v,20),B.bc,A.c(f,v,v,v,v,v,v,A.o(v,v,w,v,v,v,v,v,v,v,v,14,v,v,B.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],x.p),B.m,v,B.e,B.j,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,g,v,v,v,v,v,v,v)},
$3$icon$label$onTap(d,e,f){return this.$4$color$icon$label$onTap(null,d,e,f)},
$S:1975}
C.dQs.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h1A(w,this.c)},
$S:0}
C.dQt.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Ts(this.c)},
$S:0}
C.dQu.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Eu(this.c)},
$S:0}
C.dQv.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bHo(w,v.as,"ngmy_cashier_id_"+v.a+".jpg","ID photo \xb7 "+u)},
$S:0}
C.dQw.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bHo(w,v.at,"ngmy_cashier_selfie_"+v.a+".jpg","Selfie \xb7 "+u)},
$S:0}
C.dQx.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h1F(w,this.c)},
$S:0}
C.dQy.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.QQ(0,this.c)},
$S:0}
C.dQH.prototype={
$1(d){return d.x==null},
$S:263}
C.dQI.prototype={
$1(d){return d.x!=null},
$S:263}
C.dQJ.prototype={
$2(d,e){return d+e.c},
$S:1976}
C.dQK.prototype={
$0(){return this.a.bEn()},
$S:0}
C.dQB.prototype={
$0(){return this.a.ah4(this.b)},
$S:0}
C.fJH.prototype={
$1(d){return d.a===this.a},
$S:z+34}
C.fJI.prototype={
$0(){return B.d.gH(D.a61)},
$S:z+77}
C.dj_.prototype={
$0(){var w=this.a
return w.l(new C.diY(w,this.b))},
$S:0}
C.diY.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.diZ.prototype={
$0(){},
$S:0}
C.dj0.prototype={
$0(){var w=this.a.gc2z()
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.fMB.prototype={
$1(d){return C.hpQ(A.a4(d,x.N,x.z))},
$S:z+11}
C.fMC.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.fMD.prototype={
$2(d,e){var w=A.co(d.a,null),v=A.co(e.a,null)
if(w!=null&&v!=null)return B.n.aQ(w,v)
return d.d.aQ(0,e.d)},
$S:z+83}
C.h09.prototype={
$1(d){return d.aj()},
$S:z+12}
C.h8x.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.fIO.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.bSK.prototype={
$2(d,e){var w=this.a.h(0,d),v=w==null?null:B.a.i(J.m(w)).toLowerCase()
return v!=null&&J.er(e,v)?v:null},
$S:1977}
C.h0L.prototype={
$1(d){var w=this
return new C.a0n(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+54}
C.djJ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.djI(w,d))},
$S:z+80}
C.djI.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djx.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=v.e=!1
if(J.cM(u)?v.r>=J.aa(v.d):w)v.r=J.aa(v.d)-1},
$S:0}
C.dju.prototype={
$0(){var w=this.a
w.r=this.b-1
w.w=w.x
w.x=!1},
$S:0}
C.dj1.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.dj2.prototype={
$0(){var w=this.a
w.r=this.b
w.x=w.w=!0},
$S:0}
C.djy.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dja.prototype={
$1(d){var w=null,v=A.Q(d).ax.a===B.H,u=v?B.ei:B.c,t=A.c("Remove this page?",w,w,w,w,w,w,A.o(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),s=A.c("\u201c"+this.a.b+"\u201d will be deleted from this device.",w,w,w,w,w,w,A.o(w,w,v?B.bt:B.bq,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dj8(d),w,w),A.bS(B.y2,w,new C.dj9(d),A.br(B.ns,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,w,u,s,w,w,w,w,t,w)},
$S:19}
C.dj8.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dj9.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.djb.prototype={
$0(){var w=this.a
w.w=!1
w.r=B.n.D(w.r-1,-1,999)},
$S:0}
C.djv.prototype={
$1(d){return d.a===this.a.y.a},
$S:z+13}
C.djw.prototype={
$0(){return B.d.gH(D.Aj)},
$S:z+14}
C.dj6.prototype={
$1(d){var w=this.a,v=w.y,u=w.gxk(0),t=J.aa(w.d)
w=J.aa(w.d)===1?"page":"pages"
return new C.UE(v.Q,u,"Family Book \xb7 "+t+" "+w,null)},
$S:z+38}
C.dj7.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djc.prototype={
$1(d){var w=this.a,v=w.y,u=B.a.i(w.a.r)
if(u.length===0)u="Our Family Book"
return new C.a_U(v,u,J.aa(w.d),null)},
$S:z+40}
C.djd.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djH.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f
q===$&&A.d()
if(e===0)w=A.ax(s,new C.a_y(r.y,r.gxk(0),J.aa(r.d),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.djF(r),s,s,s,s,s,s,!1,B.a3)
else{w=e-1
v=J.t(r.d,w)
J.aa(r.d)
w=w===r.r&&r.w&&r.a.f
u=r.z
u===$&&A.d()
t=r.Q
t===$&&A.d()
t=new C.bdk(v,e,w,u,t,r.gbUS(),C.hGs(r.y.Q),r.gxk(0),s)
w=t}return A.c9(q,new C.djG(r,e),new A.C(B.a20,w,s))},
$S:1978}
C.djG.prototype={
$2(d,e){var w,v,u=this.a,t=u.f
t===$&&A.d()
t=t.f
if(t.length!==0&&B.d.gd0(t).ay){t=this.b
u=x.cy.a(B.d.gd0(u.f.f)).gvR(0)
w=t-(u==null?t:u)}else w=0
v=B.h.D(w,-1,0)
u=A.dA()
t=u.a
t.$flags&2&&A.aj(t)
t[11]=0.0013
u.fX(v*3.141592653589793*0.5)
return A.fQ(B.a5,A.d1(e,B.h.D(1+v*0.5,0,1)),null,u,!0)},
$S:48}
C.djF.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJN(B.qM,B.iz)},
$S:0}
C.djq.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.djr.prototype={
$0(){return this.a.as=!0},
$S:0}
C.djs.prototype={
$0(){return this.a.as=!1},
$S:0}
C.djp.prototype={
$3(d,e,f){return this.a.c1P(e==="family-book")},
$S:1979}
C.djn.prototype={
$0(){var w=this.a
return w.l(new C.djm(w))},
$S:0}
C.djm.prototype={
$0(){return this.a.w=!0},
$S:0}
C.djo.prototype={
$0(){var w=this.a.c
w.toString
A.a8(w,!1).P(null)
return null},
$S:0}
C.dj3.prototype={
$1(d){var w,v,u=null,t=A.p(26),s=E.kk.j(0.5),r=x.p,q=A.a([D.h5o,B.ad],r),p=this.a
if(B.a.i(p.a.x).length!==0){w=J.ca(p.d)?"Write this book":"Write a new book"
q.push(p.a_s(d,B.e7,w,J.ca(p.d)?"Choose English or Swahili, then describe the book":"A brand new book for your shelf. Choose English or Swahili, then describe it","write"))}if(p.a.f)q.push(p.a_s(d,K.arP,"Fix or change something","Correct a word, rewrite a page, add to it, or redesign the cover","fix"))
if(J.cM(p.d)){r=A.a([],r)
w=this.b
v=w==="en"
if(v)r.push(new A.C(B.cw,A.c("Your book is in English.",u,u,u,u,u,u,A.o(u,u,D.kN.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
w=w==="sw"
if(w)r.push(new A.C(B.cw,A.c("Your book is in Swahili.",u,u,u,u,u,u,A.o(u,u,D.kN.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
if(w)r.push(p.a_s(d,O.asZ,"Make my Swahili sound natural","A native-speaker editor rewrites every page so it reads like real Swahili","polish"))
if(!w)r.push(p.a_s(d,B.oK,"Translate my book to Swahili","Every page, from English into Kiswahili","sw"))
if(!v)r.push(p.a_s(d,B.oK,"Translate my book to English","Every page, from Swahili into English","en"))
B.d.u(q,r)}return A.eX(u,E.Cr,A.bo(!0,new A.C(B.wX,A.x(q,B.B,u,B.e,B.O,0,B.p),u),!0,!1,B.af,!0,!0),u,u,u,B.PA,u,B.dh,u,new A.bc(t,new A.az(s,1.4,B.r,-1)),u)},
$S:45}
C.djt.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.djg.prototype={
$1(d){var w=this.a,v=w.r>=0&&J.cM(w.d)
return new C.a0p(v,J.cM(w.d),w.r+1,null)},
$S:z+44}
C.djh.prototype={
$1(d){var w=null
return A.pU(!1,A.es(w,w,w,E.Cr,new A.jk(this.a,new C.djf(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:310}
C.djf.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.ac4,Z.vR,A.E(A.c(e,w,w,w,w,w,w,B.jN,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:521}
C.dji.prototype={
$0(){return this.a.a=!1},
$S:51}
C.djj.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:184}
C.djk.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djl.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.a
w=2
return A.b(C.BL(r.c,r.d,u.b),$async$$0)
case 2:r=s.a
t=u.c
w=3
return A.b(C.Te(r.c,r.d,t),$async$$0)
case 3:if(s.c!=null)s.l(new C.dje(s,t))
w=4
return A.b(s.ln(),$async$$0)
case 4:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dje.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djA.prototype={
$1(d){var w=null
return A.pU(!1,A.es(w,w,w,E.Cr,new A.jk(this.a,new C.djz(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:310}
C.djz.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.ac4,Z.vR,A.E(A.c(e,w,w,w,w,w,w,B.jN,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:521}
C.djB.prototype={
$0(){return this.a.a=!1},
$S:51}
C.djC.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:184}
C.djD.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:184}
C.djE.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(C.BL(s.c,s.d,u.b),$async$$0)
case 2:w=3
return A.b(t.ln(),$async$$0)
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dj4.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.blo(B.qM,A9.Pd)},
$S:0}
C.dj5.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJN(B.qM,A9.Pd)},
$S:0}
C.dlv.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dlw.prototype={
$1(d){var w=this.a
return w.l(new C.dlu(w))},
$S:8}
C.dlu.prototype={
$0(){return this.a.e="page"},
$S:0}
C.dlx.prototype={
$1(d){var w=this.a
return w.l(new C.dlt(w))},
$S:8}
C.dlt.prototype={
$0(){return this.a.e="book"},
$S:0}
C.dly.prototype={
$1(d){var w=this.a
return w.l(new C.dls(w))},
$S:8}
C.dls.prototype={
$0(){return this.a.e="cover"},
$S:0}
C.dlz.prototype={
$0(){var w=this.a
return w.l(new C.dlr(w,this.b))},
$S:0}
C.dlr.prototype={
$0(){var w=this.b
this.a.d.sb7(0,w)
return w},
$S:0}
C.dlA.prototype={
$0(){var w=this.a,v=B.a.i(w.d.a.a)
if(v.length===0)return
w=w.ga3v()
A.a8(this.b,!1).P(new A.bsa(w,v))},
$S:0}
C.djY.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.djX.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d,t=this.b.a
t=t==="main"?u:u+"~"+t
return new C.a0l(v,t,u,w.e,w.f,w.r,w.w,null)},
$S:z+50}
C.dk1.prototype={
$1(d){return d.a===this.a},
$S:z+52}
C.dk0.prototype={
$1(d){var w,v=null,u=this.b,t=this.a.bbq(u)
u=u.c
w=u===1?"page":"pages"
w=A.c("\u201c"+t+"\u201d and its "+u+" "+w+" will be deleted from this device.",v,v,v,v,v,v,B.hW,v,v,v)
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.djZ(d),v,v),A.bS(B.y2,v,new C.dk_(d),A.br(B.ns,v,v,v,v,v,v,v,v,v,v,v))],x.p),v,v,E.Cr,w,v,v,v,v,D.h4a,v)},
$S:19}
C.djZ.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dk_.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dk2.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dk3.prototype={
$2(d,e){var w,v,u,t=null,s=(e.b-32-14)/2,r=A.a([],x.p)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)r.push(new A.a6(s,t,w[u],t))
return A.cf(A.bY(B.bE,r,B.bp,t,18,14),B.t,t,B.y,t,t,D.bIi,t,t,B.ah)},
$S:290}
C.djW.prototype={
$0(){return this.a.RH(0,this.b)},
$S:0}
C.djV.prototype={
$0(){return this.a.R4(0,this.b)},
$S:0}
C.cRa.prototype={
$1(d){return d.a===this.a.c.a},
$S:z+13}
C.cRb.prototype={
$0(){return B.d.gH(D.Aj)},
$S:z+14}
C.cRc.prototype={
$4(d,e,f,g){var w=null,v=A.p(e)
return A.bT(0,new A.C(d,new A.bQ(new A.q(w,w,A.M(this.a.j(f),B.r,g),v,w,w,B.o),B.bl,w,w),w),0,0,0)},
$S:1981}
C.dad.prototype={
$1(d){return this.a.l(new C.dac(this.b,this.c))},
$S:8}
C.dac.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.daC.prototype={
$1(d){return this.a.l(new C.dap())},
$S:2}
C.dap.prototype={
$0(){},
$S:0}
C.daD.prototype={
$1(d){return this.a.l(new C.dao())},
$S:2}
C.dao.prototype={
$0(){},
$S:0}
C.daE.prototype={
$0(){var w=this.a
return w.l(new C.dan(w,this.b))},
$S:0}
C.dan.prototype={
$0(){var w=this.a
return w.d=w.goT().GR(this.b.a)},
$S:0}
C.daF.prototype={
$0(){var w=this.a
return w.l(new C.dam(w,this.b))},
$S:0}
C.dam.prototype={
$0(){var w=this.a
return w.d=w.goT().cOv(this.b)},
$S:0}
C.daG.prototype={
$1(d){return this.a.l(new C.dal())},
$S:2}
C.dal.prototype={
$0(){},
$S:0}
C.daH.prototype={
$0(){var w=this.a
return w.l(new C.dak(w,this.b))},
$S:0}
C.dak.prototype={
$0(){var w=this.a
return w.d=w.goT().cOA(this.b.a)},
$S:0}
C.daI.prototype={
$1(d){var w=this.a
return w.l(new C.dax(w,d))},
$S:6}
C.dax.prototype={
$0(){var w=this.a
return w.d=w.goT().cPu(this.b)},
$S:0}
C.daJ.prototype={
$1(d){var w=this.a
return w.d=w.goT().aGH(d)},
$S:2}
C.daK.prototype={
$1(d){var w=this.a
return w.d=w.goT().cOD(d)},
$S:2}
C.daM.prototype={
$1(d){var w=this.a
return w.d=w.goT().cPs(d)},
$S:2}
C.daN.prototype={
$1(d){var w=this.a
return w.l(new C.daw(w,d))},
$S:8}
C.daw.prototype={
$0(){var w=this.a
return w.d=w.goT().cPj(this.b)},
$S:0}
C.daO.prototype={
$0(){var w=this.a,v=w.goT(),u=B.a.i(w.gxk(0).a.a),t=B.a.i(w.gaDP().a.a)
u=v.bg7(B.a.i(w.gaty().a.a),t,u)
A.a8(this.b,!1).P(u)
return null},
$S:0}
C.bSU.prototype={
$1(d){this.a.f.sp(0,d.a/1e6)},
$S:7}
C.bSO.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bSN(w,d))},
$S:12}
C.bSN.prototype={
$0(){var w=this.a,v=w.db.length,u=Math.min(v,w.dx+2)
w.dx=u
if(u>=v){w.r.c=!1
this.b.a5(0)}},
$S:0}
C.bSX.prototype={
$0(){var w=this.a
w.dx=w.db.length
w.r.c=!1},
$S:0}
C.bSP.prototype={
$0(){var w=this.a
w.Q=D.b4o
w.aeC(1)
w.r.x=null},
$S:0}
C.bSQ.prototype={
$0(){var w,v,u=this.a
if(u.c==null||u.Q!==D.b4o)return
w=new A.e1()
w.cV(u.as*13+u.a.e)
v=u.r
v.Q=3+w.aL(3)
v.z=D.d9o[w.aL(6)]
v.as=u.f.a+2.6},
$S:0}
C.bST.prototype={
$0(){var w=this.a
w.Q=D.aeH
w.aeC(2)
w.r.z=null},
$S:0}
C.bSS.prototype={
$0(){var w,v,u=this,t=u.a,s=t.fr=u.c
t.Q=D.hYX
t.aeC(3)
w=t.r
w.d=s
w.x="I say: "+t.gDn()[t.as].b[u.b]
t=t.f
w.y=t.a+2.2
v=u.d
w.Q=3+v.aL(3)
w.z=s?D.dgE[v.aL(4)]:D.dDQ[v.aL(3)]
w.as=t.a+2.8},
$S:0}
C.bSV.prototype={
$0(){var w=this.a
w.Q=D.b4p
w.CW=this.b
w.cy=1
w.aeC(4)
w.r.f=w.f.a+5},
$S:0}
C.bSW.prototype={
$0(){},
$S:0}
C.bSR.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSL.prototype={
$0(){return this.a.LT(this.b)},
$S:0}
C.bSM.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bUq.prototype={
$0(){var w=this
return w.a.RY(w.b,0,w.c,w.d)},
$S:0}
C.bUr.prototype={
$0(){var w=this
return w.a.RY(w.b,3,w.c,w.d)},
$S:0}
C.bUs.prototype={
$0(){var w=this
return w.a.RY(w.b,1,w.c,w.d)},
$S:0}
C.bUt.prototype={
$0(){var w=this
return w.a.bUi(w.b,w.c,w.d)},
$S:0}
C.bUu.prototype={
$0(){var w=this
return w.a.RY(w.b,4,w.c,w.d)},
$S:0}
C.bUv.prototype={
$0(){var w=this
return w.a.RY(w.b,2,w.c,w.d)},
$S:0}
C.bUw.prototype={
$0(){var w=this
return w.a.RY(w.b,5,w.c,w.d)},
$S:0}
C.bUx.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:504}
C.bUp.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=D.a7f[d],p=q.a.X(0,new A.k(0,-q.b*1.2*124)),o=A.h6(r,B.cK,r,3,r,A.d_(r,r,r,r,r,r,r,r,r,D.fK5,e),B.a8,B.cf,r,B.e0,B.ch)
o.ne(130)
w=o.b.a.c
w=p.aw(0,new A.k(0,w.gb2(w)/2+8))
v=o.b
u=v.c
v=v.a.c
t=A.bv(A.bX(w,v.gb2(v)+12,u+18),B.i5)
u=this.a
v=t.eO(B.dV)
w=$.T()
s=A.K()
s.r=B.dL.gp(0)
u.ap(v,s)
s=A.K()
s.r=D.qE.gp(0)
u.ap(t,s)
w=new A.aG(w.r,B.ai,r,r,A.a([],x.v))
s=p.a
v=t.d-1
w.E(new A.b0(s-5,v))
w.E(new A.aq(s+1,p.b+1))
w.E(new A.aq(s+6,v))
w.E(new A.by())
v=A.K()
v.r=D.qE.gp(0)
u.ae(w,v)
o.a2(u,new A.k(t.a+9,t.b+6))},
$S:776}
C.bTa.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.bTb.prototype={
$2(d,e){var w=this.a,v=B.n.aQ(w.ani(d),w.ani(e))
if(v!==0)return v
return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.fwo.prototype={
$1(d){return d!==this.a&&B.a.i(d).length!==0},
$S:3}
C.h8n.prototype={
$2(d,e){if(e!=null)J.bR(this.a.bX(0,d,new C.h8o()),e)},
$S:z+66}
C.h8o.prototype={
$0(){return A.a([],x.J)},
$S:z+76}
C.h8p.prototype={
$1(d){return d!==this.a},
$S:3}
C.h8q.prototype={
$1(d){var w=d.a,v=this.a
return w!==v.a&&w!==this.b.a&&d.c===v.c},
$S:z+1}
C.h8r.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h8m(this.c,d))},
$S:3}
C.h8m.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.h8s.prototype={
$1(d){return d!==this.a},
$S:3}
C.h8t.prototype={
$1(d){return d!==this.a},
$S:3}
C.h8u.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h8l(this.c,d))},
$S:3}
C.h8l.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.fKi.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return J.aa(w)>this.a.a},
$S:3}
C.h_4.prototype={
$1(d){return d.Q},
$S:z+15}
C.h_5.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.fFV.prototype={
$1(d){return this.a>=d.c},
$S:z+17}
C.fNx.prototype={
$1(d){return d.c>this.a},
$S:z+17}
C.bNW.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.h8O.prototype={
$2(d,e){return B.n.aQ(C.hC9(d),C.hC9(e))},
$S:206}
C.h8P.prototype={
$1(d){return d!==this.a},
$S:3}
C.h_G.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.bM2.prototype={
$0(){var w=this.a
w.ch=!0
w.b9H()},
$S:0}
C.bLY.prototype={
$0(){},
$S:0}
C.bM3.prototype={
$1(d){return d.f<=0},
$S:z+26}
C.bLW.prototype={
$0(){},
$S:0}
C.bLX.prototype={
$0(){},
$S:0}
C.bM1.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([A.bT(0,A.b4(u,u,u,new C.be_(t,u),B.aw),0,0,0)],x.p)
if(t.dy.length!==0&&t.dx<t.fr){w=B.w.j(0.7)
v=A.p(14)
s.push(A.ao(u,A.r(u,A.c(t.dy,u,u,u,u,u,u,D.fRM,B.K,u,u),B.f,u,u,new A.q(w,u,u,v,u,u,B.o),u,u,u,u,B.bX,u,u,u),u,u,14,14,6,u))}return A.ax(B.c_,new A.an(B.a0,u,B.ac,B.t,s,u),B.y,!1,u,u,u,u,u,u,u,new C.bLZ(t,e),u,u,u,u,u,u,u,new C.bM_(t,e),u,u,u,u,u,u,u,u,u,new C.bM0(t,e),u,u,u,u,!1,B.a3)},
$S:35}
C.bLZ.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bM0.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:24}
C.bM_.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bLV.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.csa.prototype={
$0(){var w=this,v=w.a
v.ax=w.b
v.at=w.c.a+" is not a child of "+w.d+". Try someone else."},
$S:0}
C.csb.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cs9(w))},
$S:0}
C.cs9.prototype={
$0(){return this.a.ax=-1},
$S:0}
C.csc.prototype={
$0(){var w=this,v=w.a
v.gj8()[w.b]=w.c
v.at=w.d.a+" is a child of "+w.e+". The branch grows!"},
$S:0}
C.csd.prototype={
$2(d,e){return d+e.c.length},
$S:z+29}
C.cse.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.csf.prototype={
$0(){},
$S:0}
C.csg.prototype={
$0(){var w=this.a
w.z=w.Y_(++w.e)
w.Q=A.c8(w.gkV()[w.e].c.length,-1,!1,x.S)
w.y=0
w.at=""},
$S:0}
C.cs6.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.cs7.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=a3.b,h=a3.d,g=this.a,f=g.gj8().length,e=i/2,d=new C.cs8(i,f,h),a0=g.as,a1=A.a1(a0).k("ba<2>")
a0=A.A(new A.ba(a0,a1),a1.k("L.E"))
a0=A.bT(0,A.c9(new A.hS(a0),new C.cs1(g,new A.k(e,56),f,d),j),0,0,0)
a1=this.b
w=g.gj8().length!==0&&!B.d.q(g.gj8(),-1)
v=x.p
e=A.a([a0,A.ao(j,new C.Rg(a1.b,a1.a,76,w,j),j,j,e-50,j,4,j)],v)
for(a0=x.W,a1=x.dN,u=0;u<f;++u)e.push(new A.cS(d.$1(u).a-44,d.$1(u).b-48,j,j,j,j,new U.No(new C.cs2(g,u),new C.cs3(g,u),new C.cs4(g,u),j,j,new A.b7("slot-"+u,a0),a1),j))
a1=g.at
if(a1.length!==0)e.push(A.ao(j,A.c(a1,j,j,j,j,j,j,A.o(j,j,B.a.q(a1,"not a child")?B.iE:B.be,j,j,j,j,j,j,j,j,13,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),B.K,j,j),j,j,0,0,h*0.76-6,j))
if(g.gj8().length!==0&&!B.d.q(g.gj8(),-1)){a0=g.e+1>=g.gkV().length?"See my result":"Next family"
g=A.at(C.uC(a0,g.gqH(g),B.cV,B.ji,D.fD),j,j,j)}else{a1=A.a([],v)
w=x.gc
v=x.gW
t=x.X
u=0
for(;;){s=g.z
if(!(u<(s===$?g.z=g.Y_(0):s).length))break
if(!B.d.q(g.gj8(),u)){r=""+u
q=g.e
p=g.ax===u?1:0
s=g.z
if(s===$){s=g.z=g.Y_(0)
o=s}else o=s
n=s[u]
n=A.e0(B.A,new C.Rg(n.b,o[u].a,62,!0,j),1.15,j,j)
s=g.z
if(s===$){s=g.z=g.Y_(0)
o=s}else o=s
m=s[u]
l=o[u]
k=l.a
a1.push(new A.rr(new A.bp(0,p,t),new C.cs5(),new U.ES(u,j,new C.Rg(l.b,k,62,!1,j),new A.kK(0.25,new C.Rg(m.b,k,62,!1,j),j),new A.mh(n,B.aj,!1,0,B.L,j,j,j,j,!0,B.f,B.a4,j,j),B.J,U.hGk(),!0,!0,j,j,j,j,j,j,!1,B.iM,j,new A.b7("chip-"+r,a0),w),B.b4,B.jh,j,new A.b7("t"+r+"-"+q,a0),v))}++u}g=A.bY(B.hr,a1,B.bp,j,6,8)}e.push(A.ao(0,g,j,j,0,0,j,j))
return new A.an(B.a0,j,B.ac,B.t,e,j)},
$S:69}
C.cs8.prototype={
$1(d){return new A.k(this.a*(d+0.5)/this.b,this.c*0.62)},
$S:602}
C.cs1.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.a([],x.g)
for(w=q.c,v=q.d,u=0;u<w;++u)o.push(v.$1(u))
v=A.a([],x.n)
for(t=q.a,s=t.as,u=0;u<w;++u){r=s.h(0,u)
if(r==null)r=p
else{r=r.x
r===$&&A.d()}v.push(r==null?0:r)}w=t.gj8().length!==0&&!B.d.q(t.gj8(),-1)
return A.b4(p,p,p,new C.bdt(q.b,o,v,w,p),B.aw)},
$S:57}
C.cs3.prototype={
$1(d){return this.a.gj8()[this.b]===-1},
$S:z+30}
C.cs4.prototype={
$1(d){return this.a.cSo(this.b,d.a)},
$S:z+31}
C.cs2.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=this.b,s=u.gj8()[t]!==-1,r=A.p(18),q=e.length!==0?B.cV.j(0.3):B.L
if(s)w=v
else w=A.M(e.length!==0?B.cV:B.kn,B.r,2)
u=s?A.lB(new C.cs0(),A.at(new C.Rg(u.gaG7()[u.gj8()[t]].b,u.gaG7()[u.gj8()[t]].a,62,!1,v),v,v,v),B.mG,B.jh,v,v,new A.bp(0.3,1,x.X),x.i):D.bfH
return A.db(v,u,v,v,B.b4,new A.q(q,v,w,r,v,v,B.o),B.a4,v,100,v,v,v,v,v,88)},
$S:1984}
C.cs0.prototype={
$3(d,e,f){return A.e0(B.A,f,e,null,null)},
$S:108}
C.cs5.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*24)*8*(1-e),0))},
$S:108}
C.cSe.prototype={
$1(d){return d>=1},
$S:120}
C.cH7.prototype={
$1(d){var w=this.a
if(w.c==null||w.as)return
if(w.f<w.gkV()[w.e].d.length)w.l(new C.cH6(w))},
$S:12}
C.cH6.prototype={
$0(){return this.a.f++},
$S:0}
C.cHf.prototype={
$0(){var w,v=this.a
v.as=!0
w=this.b
v.ay=w
v.r+=w;++v.w},
$S:0}
C.cHg.prototype={
$0(){var w=this.a,v=this.b
w.z.K(0,v)
w.Q=v},
$S:0}
C.cHh.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cHe(w))},
$S:0}
C.cHe.prototype={
$0(){return this.a.Q=-1},
$S:0}
C.cHi.prototype={
$0(){return this.a.f++},
$S:0}
C.cHj.prototype={
$0(){var w=this.a
w.at=!0
w.x=this.b},
$S:0}
C.cHk.prototype={
$0(){},
$S:0}
C.cHl.prototype={
$0(){var w=this.a;++w.e
w.f=1
w.z.a6(0)
w.as=!1
w.ay=0},
$S:0}
C.cH9.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.cHa.prototype={
$3(d,e,f){var w=null
return A.lB(new C.cH8(this.a,e),w,B.b4,B.hN,w,w,new A.bp(w,this.b,x.X),x.i)},
$S:1985}
C.cH8.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=B.cV.j(u.as?0.6:0.15)
t=A.a([new A.ad(0,B.I,t,B.J,u.as?40:18)],x.V)
w=this.b
return A.r(v,A.ib(new A.BV(new A.rN(B.w.j(e),B.MZ,v,B.Ga),H.bYG(A.b4(v,v,v,new C.aCw(u.gkV()[u.e].c,u.as,v),B.aw),new A.EX(w,w,B.Xw)),v),B.ap),B.f,v,v,new A.q(v,v,v,v,t,v,B.a6),v,190,v,v,v,v,v,190)},
$S:1986}
C.cHb.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,14*(1-e))),e)},
$S:88}
C.cHc.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*22)*8*(1-e),0))},
$S:108}
C.cHd.prototype={
$0(){return this.a.bqR(this.b)},
$S:0}
C.f8e.prototype={
$1(d){var w=d.a/1e6,v=this.a,u=Math.min(0.05,w-v.anR$)
v.anR$=w
v.qu$.sp(0,w)
v.arL(u)},
$S:7}
C.fiw.prototype={
$1(d){var w=this.a,v=w.c.length,u=Math.min(v,w.d+2)
w.d=u
if(u>=v)d.a5(0)
w.a.$0()},
$S:12}
C.bTW.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bTV())},
$S:0}
C.bTV.prototype={
$0(){},
$S:0}
C.bTT.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.bTR.prototype={
$0(){},
$S:0}
C.bTS.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
if(p.c==null){w=1
break}s=p.x
r=p.gNs()
w=s+1>=r.length?3:5
break
case 3:q=C.bHA(p.gaqB(0),0,r.length)
p.l(new C.bTO(p,q))
o=p
w=6
return A.b(C.C4(p.a.d,q),$async$$0)
case 6:o.z=e
s=p.a
o=p
w=7
return A.b(C.C5(s.d,s.c.a,"school",p.gaqB(0)*10),$async$$0)
case 7:o.at=e
if(p.c!=null)p.l(new C.bTP())
w=4
break
case 5:p.l(new C.bTQ(p))
p.gqO().WC(r[p.x].a)
case 4:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.bTO.prototype={
$0(){var w=this.a
w.as=!0
w.y=this.b},
$S:0}
C.bTP.prototype={
$0(){},
$S:0}
C.bTQ.prototype={
$0(){return this.a.x++},
$S:0}
C.bTU.prototype={
$0(){return this.a.LT(this.b)},
$S:0}
C.bTN.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.f8f.prototype={
$0(){var w,v=this,u=v.a,t=46+Math.sin(u*3.1)*8,s=-90+Math.sin(u*4.3)*10,r=new A.k(t,s),q=v.b,p=v.d,o=p?C.hGy(u,1):0,n=v.e,m=n?0.9:0.3
if(n)n=Math.sin(u*9)*2
else n=p?Math.sin(u*4):0
w=p?r:D.EP
C.Tc(q,D.eCV,0,0.2,-0.6,-0.2,null,w,D.eBE,v.c,o,n,1.2,m,0,u,-0.3)
if(p){u=v.f.X(0,new A.k(Math.sin(u*3)*14,Math.sin(u*2)*6))
$.T()
p=A.K()
p.r=D.H_.gp(0)
p.c=3
p.d=B.bF
q.ah(new A.k(372+1.2*t,470+1.2*s),u,p)}},
$S:0}
C.f8g.prototype={
$0(){var w=this.b,v=this.c,u=v?0.3:0
v=v?Math.max(0,Math.sin(w*1.7))*2:0
return C.Tc(this.a,D.eC0,0,u,0.7,-0.5,null,null,D.Kw,5,0,v,1.05,0.3,0,w,0.3)},
$S:0}
C.f8h.prototype={
$0(){var w=this.b,v=this.c?Math.max(0,Math.sin(w*1.9+1))*2.4:0
return C.Tc(this.a,D.eDH,0,0,0.8,-0.5,null,null,D.Kw,2,0,v,1.2,0.3,0,w,0.35)},
$S:0}
C.f8i.prototype={
$0(){var w=this,v=w.a.b.Q&&!w.d?0.5:0.1
return C.Tc(w.b,D.eCP,0,v,-0.8,-0.5,null,null,D.Kw,4,0,0,1.2,0.25,0,w.c,-0.35)},
$S:0}
C.f8j.prototype={
$0(){var w,v,u,t,s,r=this,q=r.a,p=q.b,o=p.Q&&!r.b&&p.w.length<=p.x
p=r.c
w=r.d
v=r.e
u=v?0.9:0.3
t=o?0.5:0
s=v?Math.sin(w*9)*2.4:0
if(o)v=new A.k(34,-122+Math.sin(w*5)*5)
else v=v?D.eCT:D.EP
C.Tc(p,D.eCj,0,t,0,-0.6,null,v,D.Kw,3,0,s,1.3,u,0,w,0)
q=q.ccD(new A.k(222,455),9)
$.T()
w=A.K()
w.r=B.cV.gp(0)
p.ae(q,w)},
$S:0}
C.f8k.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:504}
C.bTz.prototype={
$2(d,e){return d+e},
$S:71}
C.bTK.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bTL.prototype={
$0(){return this.a.y=-1},
$S:0}
C.bTM.prototype={
$0(){var w,v,u=this,t=u.a,s=u.c
t.gj8()[u.b]=s
t.gj8()[u.d]=t.y
w=t.as
v=t.qu$
w.n(0,s,v.a+0.5)
w.n(0,t.y,v.a+0.5)
t.y=-1},
$S:0}
C.bTG.prototype={
$1(d){return d},
$S:92}
C.bTF.prototype={
$0(){var w,v,u=this.a
u.at=!0
w=this.b
u.ax=w
u.y=-1
v=u.qu$
if(w){++u.r
u.CW=v.a+3}else u.cx=v.a+1.6},
$S:0}
C.bTH.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.bTI.prototype={
$0(){},
$S:0}
C.bTJ.prototype={
$0(){var w,v,u,t,s=this.a
s.z=s.Gk(++s.f)
w=A.a([],x.n)
v=0
for(;;){u=s.z
if(!(v<u.length))break
t=B.d.cd(u,v)
u=s.z
w.push(450*(t+0.5)/u.length);++v}s.Q=w
s.y=-1
s.at=!1
s.as.a6(0)},
$S:0}
C.bTB.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.bTC.prototype={
$2(d,e){var w=this.a
w=w.gkV()[w.f].e
return B.n.aQ(w[d],w[e])},
$S:71}
C.bTD.prototype={
$2(d,e){var w=null,v=C.hgG(new A.au(A.aO(1/0,e.a,e.b),A.aO(1/0,e.c,e.d))),u=this.a
return A.ax(B.c_,new A.dS(A.b4(w,w,w,new C.bkF(u,u.qu$),B.aw),w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bTA(u,v),w,w,w,w,!1,B.a3)},
$S:35}
C.bTA.prototype={
$1(d){var w,v,u,t=d.b,s=this.b,r=s.c,q=(t.b-s.b)/r
if(q>380&&q<760){w=this.a
v=w.gj8().length
u=B.n.D(B.h.bb((t.a-s.a)/r/450*v),0,v-1)
w.d2k(w.gj8()[u])}},
$S:24}
C.bTE.prototype={
$1(d){var w=this.a
return w.gkV()[w.f].d[d]},
$S:79}
C.dtp.prototype={
$2(d,e){return 0},
$S:71}
C.bTl.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bTk())},
$S:0}
C.bTk.prototype={
$0(){},
$S:0}
C.bTj.prototype={
$0(){},
$S:0}
C.bTd.prototype={
$0(){},
$S:0}
C.bTe.prototype={
$0(){},
$S:0}
C.bTi.prototype={
$0(){var w=this.a
w.ax=this.c
w.r=D.BB},
$S:0}
C.bTh.prototype={
$1(d){var w=null,v=this.a.gqO(),u=A.c(d,w,w,w,w,w,w,D.aYp,w,w,w),t=v.gbne(0)
return A.ax(B.c_,A.x(A.a([u,B.bD,A.c(t+(v.d<v.c.length?"\u258d":""),w,w,w,w,w,w,D.aYD,w,w,w)],x.p),B.B,w,B.e,B.j,0,B.p),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v.gbtc(v),w,w,w,w,w,w,!1,B.a3)},
$S:124}
C.bTf.prototype={
$0(){return this.a.LT(this.b)},
$S:0}
C.bTg.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bTc.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.e1P.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e1Q.prototype={
$1(d){return this.a},
$S:42}
C.e1R.prototype={
$0(){var w=this.a
return w.d=w.gTv().bfA(this.b)},
$S:0}
C.e1N.prototype={
$1(d){return new C.UF(this.a,null)},
$S:z+32}
C.e1O.prototype={
$1(d){return d.a===this.a.a},
$S:z+33}
C.e1M.prototype={
$1(d){var w=null,v=this.a.b
v=A.c('"'+(v.length===0?"Untitled":v)+'" will be removed for everyone in the family.',w,w,w,w,w,w,B.hW,w,w,w)
return A.es(A.a([A.bM(!1,E.aZW,w,w,!0,w,w,w,new C.e1K(d),w,w),A.bM(!1,D.hbp,w,w,!0,w,w,w,new C.e1L(d),w,w)],x.p),w,w,D.fD,v,w,w,w,w,D.fZi,w)},
$S:19}
C.e1K.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e1L.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e1J.prototype={
$0(){var w=null,v=this.a.c.L(x.q).f,u=this.b
return v.T(A.b6(w,w,w,w,w,B.t,w,A.c(u==null?"Not ready yet.":u,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
$S:0}
C.e1S.prototype={
$1(d){var w=this.a.f,v=w.h(0,d)
return(v==null?0:v)>0?"Best "+A.v(w.h(0,d)):"NEW"},
$S:13}
C.e1T.prototype={
$0(){var w=this.a,v=this.b,u=C.bFp(v,10,w.r,!1)
return w.uY(C.hpR(w.a.d,"kahoot",u,w.gb7j(),v.b,"Family Kahoot",v.a))},
$S:0}
C.e1U.prototype={
$0(){var w=this.a
return w.uY(new C.an_(this.b,w.a.d,w.r,null))},
$S:0}
C.e1V.prototype={
$0(){var w=this.a
return w.uY(new C.al5(this.b,w.a.d,w.r,null))},
$S:0}
C.e1Y.prototype={
$0(){var w=this.a
return w.uY(new C.avH(this.b,w.a.d,w.r,null))},
$S:0}
C.e1Z.prototype={
$0(){var w=this.a
return w.uY(new C.azF(this.b,w.a.d,w.r,null))},
$S:0}
C.e2_.prototype={
$0(){var w=this.a
return w.uY(new C.an2(this.b,w.a.d,w.r,null))},
$S:0}
C.e20.prototype={
$0(){var w=this.a
return w.uY(new C.an6(this.b,w.a.d,w.r,null))},
$S:0}
C.e21.prototype={
$0(){var w=this.a
return w.uY(new C.an8(this.b,w.a.d,w.r,null))},
$S:0}
C.e22.prototype={
$0(){var w,v=this.a,u=this.b,t=B.a.i(u.b)
if(t.length===0)t="Family game"
w=u.d2P()
return v.uY(C.hpR(v.a.d,"creator_"+u.a,w,v.gb7j(),"A game by the family",t,this.c.a))},
$S:0}
C.e23.prototype={
$0(){return this.a.Py(this.b)},
$S:0}
C.e24.prototype={
$0(){return this.a.Yr(0,this.b)},
$S:0}
C.e1W.prototype={
$0(){return this.a.Py(null)},
$S:0}
C.e1X.prototype={
$0(){return this.a.L(x.q).f.T(D.fDd)},
$S:0}
C.bTx.prototype={
$0(){var w=this.a
w.d=D.b3r
w.z=3},
$S:0}
C.bTy.prototype={
$1(d){var w=this.a
if(w.z<=1){d.a5(0)
w.aQH()}else w.l(new C.bTw(w))},
$S:12}
C.bTw.prototype={
$0(){return this.a.z--},
$S:0}
C.bTn.prototype={
$0(){var w=this.a
w.d=D.aen
w.y=-1
w.as=w.a.w[w.e].r},
$S:0}
C.bTo.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bTm(w))
if(w.as<=0){d.a5(0)
w.b7f(-1)}},
$S:12}
C.bTm.prototype={
$0(){var w=this.a
return w.as=Math.max(0,w.as-0.1)},
$S:0}
C.bTt.prototype={
$0(){var w=this.b
w.y=this.c
w.Q=this.a.a
w.d=D.Yc},
$S:0}
C.bTu.prototype={
$0(){return this.a.e++},
$S:0}
C.bTq.prototype={
$0(){var w=this.a
w.d=D.b3s
w.ay=this.b},
$S:0}
C.bTr.prototype={
$0(){var w=this.a
w.ch=this.b
w.CW=this.c},
$S:0}
C.bTv.prototype={
$2(d,e){return B.n.aQ(e.b,d.b)},
$S:1987}
C.bTs.prototype={
$0(){return this.a.LT(this.b)},
$S:0}
C.bTp.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSY.prototype={
$0(){var w,v,u,t=this.a,s=t.a,r=$.aA()
s=A.a([new A.aw(new A.bi(s,B.b8,B.aN),r)],x.cF)
for(t=t.b,w=t.length,v=0;v<t.length;t.length===w||(0,A.H)(t),++v){u=t[v]
s.push(new A.aw(new A.bi(u,B.b8,B.aN),r))}return s},
$S:1988}
C.bSZ.prototype={
$0(){return this.a.gDY().c.push(C.haw(null,0,20,""))},
$S:0}
C.bT8.prototype={
$1(d){var w=null
return A.bC(w,new A.b8(4,A.p(12),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,B.dq,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.Fj,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
$S:261}
C.bT7.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.gDY().c,m=this.b,l=n[m],k=o.cfP(l),j=B.c.j(0.06),i=A.p(18),h=A.M(B.aX,B.r,1),g=x.p,f=A.a([A.c("Question "+(m+1),p,p,p,p,p,p,D.LV,p,p,p),B.b7],g)
if(n.length>1)f.push(A.aK(p,p,p,p,B.atO,p,p,p,new C.bT2(o,m),p,p,p,p,p,p))
n=J.a2(k)
m=this.c
f=A.a([A.B(f,B.m,p,B.e,B.j,0,p,p),A.aQ(p,B.M,!1,p,!0,B.t,p,A.aS(),n.h(k,0),p,p,p,p,p,2,m.$1("The question"),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bT3(l),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),B.P],g)
for(w=x.fo,v=0;v<4;v=s){u=D.aFJ[v]
t=D.aFr[v]
s=v+1
f.push(new A.C(B.f7,new A.c1(B.aK,B.e,B.j,B.m,p,B.p,p,0,A.a([A.c(u,p,p,p,p,p,p,new A.I(!0,t,p,p,p,p,22,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa,new A.bz(1,B.b6,A.aQ(p,B.M,!1,p,!0,B.t,p,A.aS(),n.h(k,s),p,p,p,p,p,2,m.$1("Answer "+s),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bT4(l,v),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),p),new AE.PS(v,l.c,new C.bT5(o,l),p,!1,D.lB,p,p,p,p,p,!1,!1,p,I.b4c,p,p,p,p,p,w)],g),p),p))}f.push(D.h3R)
f.push(B.ak)
n=A.a([D.fYq,B.aa],g)
for(r=0;r<3;++r){q=D.ci8[r]
n.push(new A.C(B.eN,A.iU(p,p,p,p,A.c(""+q+"s",p,p,p,p,p,p,p,p,p,p),p,new C.bT6(o,l,q),l.d===q,p,p,p,p),p))}f.push(A.B(n,B.m,p,B.e,B.j,0,p,p))
return A.r(p,A.x(f,B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(j,p,h,i,p,p,B.o),p,p,p,B.lH,B.bg,p,p,p)},
$S:151}
C.bT2.prototype={
$0(){var w=this.a
return w.l(new C.bT1(w,this.b))},
$S:0}
C.bT1.prototype={
$0(){return B.d.cO(this.a.gDY().c,this.b)},
$S:0}
C.bT3.prototype={
$1(d){return this.a.a=d},
$S:2}
C.bT4.prototype={
$1(d){this.a.b[this.b]=d
return d},
$S:2}
C.bT5.prototype={
$1(d){return this.a.l(new C.bT0(this.b,d))},
$S:153}
C.bT0.prototype={
$0(){var w=this.b
if(w==null)w=0
return this.a.c=w},
$S:0}
C.bT6.prototype={
$1(d){return this.a.l(new C.bT_(this.b,this.c))},
$S:8}
C.bT_.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e3u.prototype={
$0(){var w=this.a
w.x5()
w.a.bU()
w.a.qI()},
$S:0}
C.e3t.prototype={
$0(){var w=this.a
w.x5()
w.a.bU()
w.a.qI()},
$S:0}
C.e3w.prototype={
$0(){var w=this,v=w.b
if(J.cM(v)||J.ca(w.a.d))w.a.d=v
w.a.e=!1},
$S:0}
C.e3x.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e3y.prototype={
$0(){return this.a.e=!1},
$S:0}
C.e3s.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.e3v.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.e3A.prototype={
$0(){this.a.PU()
return null},
$S:0}
C.e3z.prototype={
$0(){return this.a.FL(this.b)},
$S:0}
C.e2V.prototype={
$1(d){var w=null,v=this.a,u=A.c(v?"Make private?":"Make public?",w,w,w,w,w,w,w,w,w,w),t=A.c(v?"Private trees are only visible to the owner and invited collaborators.":"Public trees appear in Family Trees for every NGMY user (view only for others).",w,w,w,w,w,w,w,w,w,w),s=A.bM(!1,B.dF,w,w,!0,w,w,w,new C.e2T(d),w,w),r=A.br(B.bW,w,w,w,w,w,w,w,w,w,w,w)
return A.es(A.a([s,A.bS(A.c(v?"Make private":"Make public",w,w,w,w,w,w,w,w,w,w),w,new C.e2U(d),r)],x.p),w,w,w,t,w,w,w,w,u,w)},
$S:19}
C.e2T.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e2U.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e2W.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.cOZ(this.b)},
$S:0}
C.e2Q.prototype={
$1(d){var w=this,v=w.a
if(v.c!=null)v.aWe(w.b,w.c,w.d)},
$S:7}
C.e2h.prototype={
$1(d){return d.a===this.a.a.w.a},
$S:z+3}
C.e2i.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2z.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
r=A
q=J
w=2
return A.b(C.HG(t.a.c),$async$$0)
case 2:s=r.nN(q.dM(e,new C.e2x(t)))
if(s!=null&&t.c!=null)t.l(new C.e2y(t,s))
t.a.bU()
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2x.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e2y.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2A.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e2B.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2P.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=this.b
v.d=u.cPM(C.hGI(w),w)},
$S:0}
C.e2w.prototype={
$1(d){var w,v=this.a,u=v.d
u===$&&A.d()
w=v.a.c
return new C.X_(u,w,C.aRT(u,w),new C.e2v(v),null)},
$S:z+37}
C.e2v.prototype={
$1(d){return this.boC(d)},
boC(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
if(s.c==null){w=1
break}s.l(new C.e2u(s,d))
w=3
return A.b(s.uU(),$async$$1)
case 3:case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:756}
C.e2u.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.bfA(this.b)},
$S:0}
C.e2M.prototype={
$1(d){return d.as},
$S:z+1}
C.e2N.prototype={
$1(d){var w=this
return new A.e5(new C.e2L(w.a,w.b,w.c,w.d,w.e),null)},
$S:18}
C.e2L.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c.a,i=j?B.ei:B.c,h=A.p(26),g=A.M(B.bW.j(0.5),B.r,1.5),f=A.r(k,D.bYA,B.f,k,k,new A.q(B.bW.j(0.18),k,k,k,k,k,B.a6),k,42,k,k,k,k,k,42),e=A.c("Tree display settings",k,k,k,k,k,k,A.o(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,18,k,k,B.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),d=l.b,a0=d.d
a0===$&&A.d()
w=x.p
a0=A.E(A.x(A.a([e,A.c(a0.b,k,1,B.a2,k,k,k,A.o(k,k,j?B.bt:B.bq,k,k,k,k,k,k,k,k,12.5,k,k,B.Q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],w),B.B,k,B.e,B.j,0,B.p),1)
f=A.B(A.a([f,B.bc,a0,A.aK(k,k,k,k,A.W(B.cF,j?B.bt:B.bq,k,k,k,k),k,k,k,new C.e2F(a1),k,k,k,k,k,k)],w),B.m,k,B.e,B.j,0,k,k)
e=A.c("CHILDREN SHOWN UNDER EACH PARENT",k,k,k,k,k,k,A.o(k,k,j?B.bt:B.bq,k,k,k,k,k,k,k,k,11,k,k,B.u,k,k,!0,k,1,k,k,k,k,k,k),k,k,k)
a0=A.a([],w)
for(v=l.d,u=v.length,t=l.a,s=0;s<v.length;v.length===u||(0,A.H)(v),++s){r=v[s]
q=t.a===r?B.bW:B.bW.j(0.1)
p=new A.aL(20,20)
o=t.a===r
n=new A.az(B.bW,o?2:1,B.r,-1)
m=r===0?"Show all":""+r
o=o?B.c:B.bW
a0.push(A.ax(k,A.db(k,A.c(m,k,k,k,k,k,k,new A.I(!0,o,k,k,k,k,14,B.u,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k,k,B.b4,new A.q(q,k,new A.bD(n,n,n,n),new A.bb(p,p,p,p),k,k,B.o),B.h2,k,k,k,k,B.HC,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e2G(t,a2,r),k,k,k,k,k,k,!1,B.a3))}a0=A.bY(B.bE,a0,B.bp,k,8,8)
v=t.a
v=v===0?"Every child shows in the tree.":"Only "+v+' children show under a parent. The rest wait in a "+ more" dropdown.'
f=A.a([D.c9k,new A.C(D.bIH,f,k),new A.C(D.bIz,e,k),new A.C(B.tk,a0,k),new A.C(O.aoO,A.c(v,k,k,k,k,k,k,A.o(k,k,j?B.bt:B.bq,k,k,k,k,k,k,k,k,12.5,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),k)],w)
e=l.e
if(e>0){a0=A.W(A7.arz,j?B.bt:B.bq,k,k,k,20)
v=e===1?"person":"people"
f.push(new A.C(D.bIB,A.B(A.a([a0,B.ar,A.E(A.c(""+e+" hidden "+v,k,k,k,k,k,k,A.o(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,k,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1),A.ayp(k,B.bW,k,k,!1,B.y,k,k,k,k,k,k,new C.e2H(d,a2),k,k,k,k,k,k,k,k,d.f)],w),B.m,k,B.e,B.j,0,k,k),k))}f.push(B.ay)
j=A.p(20)
e=A.a([new A.ad(0,B.I,B.ax.j(0.35),B.hU,12)],x.V)
f.push(A.ax(k,A.r(k,A.B(A.a([D.fYM,B.bc,D.bMU,D.bZf],w),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,k,j,e,D.ccR,B.o),k,k,k,B.ih,B.bH,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e2I(t,a1),k,k,k,k,k,k,!1,B.a3))
f.push(new A.C(B.zg,A.B(A.a([A.E(A.ec(B.dF,new C.e2J(a1),k),1),B.ar,A.E(A.bS(N.b_n,k,new C.e2K(t,a1),A.br(B.bW,k,k,k,k,k,B.cB,k,k,k,k,k)),1)],w),B.m,k,B.e,B.j,0,k,k),k))
return A.bo(!0,A.r(k,A.cf(A.x(f,B.B,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.ap,k,k,new A.q(i,k,g,h,k,k,B.o),k,k,k,B.CN,k,k,k,k),!0,!1,B.af,!0,!0)},
$S:81}
C.e2F.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2G.prototype={
$0(){return this.b.$1(new C.e2E(this.a,this.c))},
$S:0}
C.e2E.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.e2H.prototype={
$1(d){var w=this.a
w.l(new C.e2C(w,d))
this.b.$1(new C.e2D())},
$S:8}
C.e2C.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e2D.prototype={
$0(){},
$S:0}
C.e2I.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIu(!0,w))
return null},
$S:0}
C.e2J.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2K.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIu(!1,w))
return null},
$S:0}
C.e2O.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cPA(this.b.b)
w.r.a6(0)},
$S:0}
C.e25.prototype={
$1(d){var w,v,u,t=this.a,s=t.d
s===$&&A.d()
s=C.ajS(s)
w=t.d
t=t.a
v=t.c
u=t.d
return C.hz2(t.e,this.b,null,t.f,t.r,null,s,"Add Member",w,u,v)},
$S:z+18}
C.e26.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.f,x.P)
w.push(this.b)
v.d=u.aGD(w)},
$S:0}
C.e2Y.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return new C.aff(this.b,w,this.c,null)},
$S:z+39}
C.e2S.prototype={
$1(d){var w=null,v=this.a.a,u=v?B.ei:B.c,t=A.p(20),s=A.W(B.ll,B.b3,w,w,w,36),r=A.c("Almost there",w,w,w,w,w,w,A.o(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.K,w,w),q=this.b,p=q?"To remove a shared family tree from this phone, first create your own family tree in NGMY.":"To remove a shared family tree, you also need an active Family Tree photo pass.",o=x.p
p=A.a([A.c(p,w,w,w,w,w,w,A.o(w,w,v?B.bt:B.bq,w,w,w,w,w,w,w,w,14,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o)
if(this.c&&!q)B.d.u(p,A.a([B.ad,A.c("Photo access lets you upload member photos on trees you create. You can get it from any member profile when adding a photo.",w,w,w,w,w,w,A.o(w,w,v?B.bt:B.bq,w,w,w,w,w,w,w,w,12,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o))
v=A.x(p,B.m,w,B.e,B.O,0,B.p)
return A.es(A.a([A.bS(D.hf5,w,new C.e2R(d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w))],o),B.bb,w,u,v,w,s,w,new A.bc(t,B.a1),r,w)},
$S:19}
C.e2R.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e27.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.e28.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.e29.prototype={
$1(d){return d.a},
$S:z+8}
C.e2a.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=l.d
k===$&&A.d()
w=A.a([],x.u)
for(v=m.b,u=v.length,t=m.c.a,s=m.d,r=0;r<v.length;v.length===u||(0,A.H)(v),++r){q=v[r]
p=q.a
if(p!==t){o=q.d
if(o===t)o=s
n=q.e
if(n===t)n=null
w.push(new C.ic(p,q.b,q.c,o,n,q.f,q.r,q.w,q.x,q.y,q.z,q.Q,q.as,q.at))}}l.d=k.aGD(w)},
$S:0}
C.e2e.prototype={
$1(d){var w,v,u,t,s=this.a,r=this.b,q=s.d
q===$&&A.d()
q=C.ajS(q)
w=A.U(q).k("X<1>")
q=A.A(new A.X(q,new C.e2c(r),w),w.k("L.E"))
w=s.d
v=s.a
u=v.c
t=v.d
return C.hz2(v.e,null,r,v.f,v.r,new C.e2d(s,r),q,"Member Profile",w,t,u)},
$S:z+18}
C.e2d.prototype={
$0(){return this.a.abQ(this.b)},
$S:0}
C.e2c.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
C.e2f.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.f
v=A.U(w).k("O<1,ic>")
w=A.A(new A.O(w,new C.e2b(this.b),v),v.k("ak.E"))
u.d=t.aGD(w)},
$S:0}
C.e2b.prototype={
$1(d){var w=this.a
return d.a===w.a?w:d},
$S:z+41}
C.e2X.prototype={
$0(){var w=this.a
return w.d=w.e.pop()},
$S:0}
C.e2r.prototype={
$1(d){return d.length!==0},
$S:3}
C.e2s.prototype={
$1(d){var w=this
return new A.e5(new C.e2q(w.a,w.b,w.c,w.d),null)},
$S:18}
C.e2q.prototype={
$2(d,e){var w=this,v=null,u=w.b,t=u.a,s=t?B.ei:B.c,r=A.c("Collaborators",v,v,v,v,v,v,A.o(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,v,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q=x.p,p=A.a([A.c("Invited users can edit this tree and add members. QR/file recipients stay view-only.",v,v,v,v,v,v,A.o(v,v,t?B.bt:B.bq,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad],q),o=w.c
if(o.length===0)p.push(A.c("No collaborators yet.",v,v,v,v,v,v,A.o(v,v,t?B.bt:B.bq,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
else B.d.u(p,new A.O(o,new C.e2m(u,e,o),A.U(o).k("O<1,w>")))
p.push(B.P)
u=w.d
p.push(A.aQ(v,B.M,!1,v,!0,B.t,v,A.aS(),u,v,v,v,v,v,2,A.bC(v,new A.b8(4,A.p(12),B.dB),v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"friend@email.com",v,v,v,v,v,v,v,v,"Invite by email",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),B.y,!0,v,!0,v,!1,v,B.am,v,v,v,v,v,B.o8,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,B.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,B.a8,v,B.as,v,v,v,v))
p=A.x(p,B.al,v,B.e,B.O,0,B.p)
t=w.a
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.e2n(d),v,v),A.bS(B.M4,v,new C.e2o(t,u,o,e),A.br(B.bW,v,v,v,v,v,v,v,v,v,v,v)),A.bS(D.h2b,v,new C.e2p(t,u,o,d),A.br(B.b3,v,v,v,v,v,v,v,v,v,v,v))],q),v,v,s,new A.a6(360,v,p,v),v,v,v,v,r,v)},
$S:214}
C.e2m.prototype={
$1(d){var w=null
return A.dO(!1,B.af,w,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,!1,w,w,w,w,w,w,w,A.c(d,w,w,w,w,w,w,A.o(w,w,this.a.a?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.Q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,A.aK(w,w,w,w,D.c6l,w,w,w,new C.e2l(this.b,this.c,d),w,w,w,w,w,w),w)},
$S:1989}
C.e2l.prototype={
$0(){return this.a.$1(new C.e2j(this.b,this.c))},
$S:0}
C.e2j.prototype={
$0(){return B.d.U(this.a,this.b)},
$S:0}
C.e2n.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e2o.prototype={
$0(){var w=this,v=w.b,u=B.a.i(v.a.a.toLowerCase())
if(u.length!==0&&!B.d.q(w.c,u)&&u!==B.a.i(w.a.a.c.toLowerCase())){w.d.$1(new C.e2k(w.c,u))
v.bQ(0,B.cx)}},
$S:0}
C.e2k.prototype={
$0(){return this.a.push(this.b)},
$S:0}
C.e2p.prototype={
$0(){var w=this,v=B.a.i(w.b.a.a.toLowerCase())
if(v.length!==0&&!B.d.q(w.c,v)&&v!==B.a.i(w.a.a.c.toLowerCase()))w.c.push(v)
A.a8(w.d,!1).P(!0)},
$S:0}
C.e2t.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cQg(this.b,D.uZ,C.HE(v,w.a.c))},
$S:0}
C.e34.prototype={
$1(d){return d.as},
$S:z+1}
C.e35.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.e36.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
v=C.ixY(v)
return w.Xh(v==null?null:v.a)},
$S:0}
C.e37.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.d
k===$&&A.d()
w=l.r
v=C.i8l(k,w,l.f)
u=v.d+32
t=v.e+32
k=v.a
if(k.gcl(k)){k=A.aO(1/0,e.a,e.b)
s=A.aO(1/0,e.c,e.d)
l.cxg(new A.au(u,t),v.gbmf(),new A.au(k,s))}k=A.p(22)
s=this.b.a
r=s?D.d6Y:D.d4N
q=A.M(s?B.dq:D.bnC,B.r,1)
p=A.p(22)
o=A.bT(0,A.b4(m,m,m,new C.bgK(s,m),B.aw),0,0,0)
n=Math.max(e.b,e.d)
return A.r(m,A.bB(p,new A.an(B.a0,m,B.ac,B.t,A.a([o,A.bT(0,A.wv(new A.R(n,n,n,n),new A.a6(u,t,new C.bhH(l.d,v,l.f,w,new C.e30(l),l.gcgZ(),m),m),!1,3,0.2,l.w),0,0,0),A.ao(10,new C.bzv(s,new C.e31(l,e),new C.e32(l,e),new C.e33(l,e,u,t,v),m),m,m,m,10,m,m)],x.p),m),B.ap),B.f,m,m,new A.q(m,m,q,k,m,new A.ab(B.aY,B.b0,B.x,r,m,m),B.o),m,m,m,Q.anO,m,m,m,m)},
$S:171}
C.e30.prototype={
$1(d){var w=this.a
w.l(new C.e2Z(w,d))},
$S:2}
C.e2Z.prototype={
$0(){var w=this.a.r,v=this.b
if(w.q(0,v))w.U(0,v)
else w.K(0,v)},
$S:0}
C.e31.prototype={
$0(){var w=this.b
return this.a.bdJ(1.25,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e32.prototype={
$0(){var w=this.b
return this.a.bdJ(0.8,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e33.prototype={
$0(){var w=this,v=w.b
return w.a.aWe(new A.au(A.aO(1/0,v.a,v.b),A.aO(1/0,v.c,v.d)),new A.au(w.c,w.d),w.e.gbmf())},
$S:0}
C.e38.prototype={
$0(){var w=this.a
return w.l(new C.e3_(w))},
$S:0}
C.e3_.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.e2g.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.d
s===$&&A.d()
w=2
return A.b(A.h0(new A.fS(s.c)),$async$$0)
case 2:t.z9("Tree code copied.")
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dk7.prototype={
$1(d){var w=null,v=d.b,u=v.a,t=v.b
v=this.a
return A.ao(w,new C.blw(u,C.hL8(v.c,u),new C.dk6(v,u),w),w,w,t.a-42,w,t.b,w)},
$S:z+42}
C.dk6.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
C.dk8.prototype={
$1(d){var w=null,v=d.b,u=this.a
return A.ao(w,new C.boM(d.d,d.c,u.f.q(0,d.a),new C.dk5(u,d),u.w,w),w,w,v.a-42,w,v.b,w)},
$S:z+43}
C.dk5.prototype={
$0(){return this.a.r.$1(this.b.a)},
$S:0}
C.fJL.prototype={
$1(d){var w,v=d.e
if(this.a.an(0,v))return v
v=this.b
w=A.U(v)
return A.nN(new A.cR(new A.X(v,new C.fJM(d),w.k("X<1>")),new C.fJN(),w.k("cR<1,n>")))},
$S:z+19}
C.fJM.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fJN.prototype={
$1(d){return d.a},
$S:z+8}
C.fJJ.prototype={
$1(d){return d.d===this.a.a&&d.a!==this.b},
$S:z+1}
C.fJK.prototype={
$1(d){return d.b},
$S:z+8}
C.fJQ.prototype={
$1(d){var w,v=d.e
if(this.a.an(0,v))return v
v=this.b
w=A.U(v)
return A.nN(new A.cR(new A.X(v,new C.fJR(d),w.k("X<1>")),new C.fJS(),w.k("cR<1,n>")))},
$S:z+19}
C.fJR.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fJS.prototype={
$1(d){return d.a},
$S:z+8}
C.fJO.prototype={
$1(d){var w,v=A.ez([d.a],x.N),u=this.a,t=d,s=0
for(;;){w=t.d
if(!(w!=null&&u.an(0,w)&&v.K(0,w)))break
w=u.h(0,w)
w.toString;++s
t=w}return s},
$S:z+45}
C.fJP.prototype={
$1(d){return this.a.h(0,d.a)===this.b},
$S:z+1}
C.dka.prototype={
$0(){return this.a},
$S:z+46}
C.dkr.prototype={
$1(d){return d!=null&&d.length!==0&&this.a.an(0,d)},
$S:471}
C.dkj.prototype={
$2(d,e){var w=this.a.bX(0,d,new C.dkk()),v=J.a2(w)
if(!v.q(w,e))v.K(w,e)},
$S:111}
C.dkk.prototype={
$0(){return A.a([],x.s)},
$S:758}
C.dki.prototype={
$2(d,e){var w=this.a.h(0,d)
w=w==null?null:J.er(w,e)
return w===!0},
$S:272}
C.dkb.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.dkh.prototype={
$1(d){var w=d.d
return this.a.$1(w)&&w!==d.a},
$S:z+1}
C.dkg.prototype={
$2(d,e){var w,v,u,t,s=this
if(!e.K(0,d))return 0
w=s.a
v=w.h(0,d)
v=J.aJ(v==null?D.E7:v)
u=1
while(v.A())u+=s.$2(v.gN(v).a,e)
v=s.b.h(0,d)
v=J.aJ(v==null?B.M:v)
while(v.A()){t=v.gN(v)
if(e.q(0,t))continue
e.K(0,t)
t=w.h(0,t)
t=J.aJ(t==null?D.E7:t)
while(t.A())u+=s.$2(t.gN(t).a,e)}return u},
$S:1992}
C.dkc.prototype={
$1(d){return!this.a.$1(d)},
$S:z+1}
C.dkl.prototype={
$2(a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a7.a
a8.K(0,a9)
w=a7.b
w.n(0,a9,b0)
v=a7.c.h(0,a9)
v.toString
u=a7.d.h(0,a9)
u=J.aJ(u==null?B.M:u)
t=v.d
for(;;){if(!u.A()){s=null
break}A:{s=u.gN(u)
if(a8.q(0,s)||t===s)break A
break}}u=s!=null
if(u){a8.K(0,s)
w.n(0,s,b0)
a7.e.n(0,a9,s)}w=A.a([],x.u)
t=a7.f
r=t.h(0,a9)
if(r!=null)B.d.u(w,r)
if(u){t=t.h(0,s)
t=J.aJ(t==null?D.E7:t)
while(t.A()){r=t.gN(t)
if(r.a!==a9&&!B.d.aS(w,new C.dkm(r)))w.push(r)}}B.d.bq(w,new C.dkn(a8))
B.d.b_(w,new C.dko())
q=C.i8k(a7.r,v,w,a7.w)
p=u?95:42
o=A.a([],x.d4)
n=A.a([],x.eU)
for(w=q.c,v=w.length,u=b0+1,m=0;m<w.length;w.length===v||(0,A.H)(w),++m){t=w[m].a
if(a8.q(0,t))continue
o.push(t)
n.push(a7.$2(t,u))}if(q.a){o.push(null)
n.push(A.a([D.fa7],x.G))}a8=A.a([],x.s)
for(w=o.length,m=0;m<o.length;o.length===w||(0,A.H)(o),++m){l=o[m]
if(l!=null)a8.push(l)}a7.x.n(0,a9,a8)
if(o.length===0)return A.a([new A.y(-p,p)],x.G)
a8=x.n
k=A.a([],a8)
j=A.a([],a8)
for(a8=n.length,m=0;m<n.length;n.length===a8||(0,A.H)(n),++m){i=n[m]
if(k.length!==0){h=Math.min(j.length,i.length)
for(g=-1/0,f=0;f<h;++f){e=f===0?22:44
g=Math.max(g,j[f]+e-i[f].a)}}else g=0
k.push(g)
for(f=0;f<i.length;++f){d=g+i[f].b
if(f<j.length)j[f]=Math.max(j[f],d)
else j.push(d)}}a0=(B.d.gH(k)+B.d.gak(k))/2
a1=A.a([new A.y(-p,p)],x.G)
for(a8=a7.z,w=q.b,v=a7.y,a2=0;a2<n.length;++a2){a3=k[a2]-a0
a4=o[a2]
if(a4!=null)v.n(0,a4,a3)
else a8.n(0,a9,new A.brU(a3,w))
i=n[a2]
for(f=0;f<i.length;){u=i[f]
a5=a3+u.a
a6=a3+u.b;++f
if(f<a1.length){u=a1[f]
a1[f]=new A.y(Math.min(u.a,a5),Math.max(u.b,a6))}else a1.push(new A.y(a5,a6))}}return a1},
$S:1993}
C.dkm.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.dkn.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
C.dko.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.dkp.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b
if(m.length!==0){for(w=J.a2(n),v=o.c,u=-1/0,t=0;t<w.gI(n);++t){s=v.h(0,e+t)
if(s==null)continue
u=Math.max(u,s+88-w.h(n,t).a)}if(u===-1/0)u=new A.ba(v,A.a1(v).k("ba<2>")).cL(0,0,B.oi)+88-w.gH(n).a}else u=0
for(w=J.a2(n),v=o.c,t=0;t<w.gI(n);++t){r=w.h(n,t)
q=e+t
p=v.h(0,q)
if(p==null)p=-1/0
v.n(0,q,Math.max(p,u+r.b))}m.push(d)
o.d.n(0,d,u)},
$S:1994}
C.dkq.prototype={
$1(d){return 16+d*156},
$S:158}
C.dk9.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.a.h(0,d)
if(n==null)n=0
w=o.b
v=w.$1(n)
o.c.n(0,d,e)
u=o.d.h(0,d)
t=o.e
s=o.f
if(u!=null){r=s.h(0,d)
r.toString
t.n(0,d,new C.H0(r,new A.k(e-53,v)))
s=s.h(0,u)
s.toString
t.n(0,u,new C.H0(s,new A.k(e+53,v)))}else{s=s.h(0,d)
s.toString
t.n(0,d,new C.H0(s,new A.k(e,v)))}t=o.r.h(0,d)
t=J.aJ(t==null?B.M:t)
s=o.w
while(t.A()){r=t.gN(t)
q=s.h(0,r)
o.$2(r,e+(q==null?0:q))}p=o.x.h(0,d)
if(p!=null){t=p.a
w=w.$1(n+1)
s=p.b
o.y.push(new C.Ld(d,new A.k(e+t,w),s,s.length))}},
$S:184}
C.dkd.prototype={
$2(d,e){var w=this.b,v=w.h(0,d).b
w=w.h(0,e).b
this.a.push(new C.aLE(new A.k(v.a,v.b+28),new A.k(w.a,w.b+28),!0,null))},
$S:111}
C.dke.prototype={
$1(d){return d.a===this.a},
$S:z+47}
C.dkf.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:730}
C.dks.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:730}
C.dkt.prototype={
$1(d){return Math.abs(d.a-this.a.a)<0.5},
$S:446}
C.dku.prototype={
$1(d){return Math.abs(d.a-this.a.a)},
$S:169}
C.dkv.prototype={
$1(d){return d>=0.5},
$S:120}
C.foi.prototype={
$3(d,e,f){var w=null,v=A.p(10)
return A.fG(A.aM(!1,v,!0,new A.a6(38,38,A.W(d,this.a.c?B.c:B.cq,w,w,w,20),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),w,e,w,w,w)},
$S:1996}
C.eYX.prototype={
$1(d){var w=null,v=A.p(8),u=B.bW.j(0.12),t=A.p(8)
return new A.C(B.kr,A.aM(!1,v,!0,A.r(w,A.c("#"+d.Q+" "+d.b,w,4,w,w,w,w,D.fOB,B.K,w,w),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.uW,w,w,1/0),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eYW(this.a,d),w,w,w,w,w,w,w),w)},
$S:z+48}
C.eYW.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.dyx.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dyw.prototype={
$1(d){var w=null,v=A.p(18),u=this.a
u=A.c("Delete "+(u.length===0?"this member":u)+"?",w,w,w,w,w,w,B.nd,B.K,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dyu(d),w,w),A.bM(!1,A.c("Delete",w,w,w,w,w,w,A.o(w,w,B.mS,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,!0,w,w,w,new C.dyv(d),w,w)],x.p),B.bb,B.CO,w,u,D.bJA,w,D.bLw,new A.bc(v,B.a1),w,w)},
$S:19}
C.dyu.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dyv.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dyG.prototype={
$1(d){var w=this.a.a.d
w=w==null?null:w.a
return d.a!==w},
$S:z+1}
C.dyH.prototype={
$1(d){var w=this.a
return w.l(new C.dyF(w,d))},
$S:z+49}
C.dyF.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dyI.prototype={
$1(d){var w=null
return A.qY(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dyL.prototype={
$1(d){var w=this.a
return w.l(new C.dyE(w,d))},
$S:36}
C.dyE.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.dyK.prototype={
$1(d){var w=null
return A.qY(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dyM.prototype={
$1(d){var w=this.a
return w.l(new C.dyD(w,d))},
$S:36}
C.dyD.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dyN.prototype={
$0(){var w=this.a
return w.l(new C.dyC(w))},
$S:0}
C.dyC.prototype={
$0(){var w=this.a
return w.at=Math.max(1,w.at-1)},
$S:0}
C.dyO.prototype={
$0(){var w=this.a
return w.l(new C.dyB(w))},
$S:0}
C.dyB.prototype={
$0(){return++this.a.at},
$S:0}
C.dyP.prototype={
$0(){var w=this.a
return w.l(new C.dyA(w))},
$S:0}
C.dyA.prototype={
$0(){return--this.a.ax},
$S:0}
C.dyQ.prototype={
$0(){var w=this.a
return w.l(new C.dyz(w))},
$S:0}
C.dyz.prototype={
$0(){return++this.a.ax},
$S:0}
C.dyR.prototype={
$1(d){var w=this.a
return w.l(new C.dyy(w,d))},
$S:8}
C.dyy.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dyJ.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dyS.prototype={
$3(d,e,f){var w,v,u,t,s,r=null,q=this.a,p=q.d===d,o=A.p(12)
if(p)w=B.bW.j(0.18)
else w=q.c.a?B.ei:B.c
v=A.p(12)
if(p)u=B.bW
else u=(q.c.a?B.en:B.bN).j(0.85)
u=A.M(u,B.r,p?1.5:1)
if(p)t=B.bW
else t=q.c.a?B.bt:B.bq
t=A.W(f,t,r,r,r,18)
if(p)s=B.bW
else s=q.c.a?B.bt:B.bq
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,o,!0,A.db(r,A.x(A.a([t,B.at,A.c(e,r,r,r,r,r,r,A.o(r,r,s,r,r,r,r,r,r,r,r,11,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.m,r,B.e,B.j,0,B.p),r,r,B.b4,new A.q(w,r,u,v,r,r,B.o),B.eR,r,r,r,r,B.jx,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.dyT(q,d),r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
$S:z+51}
C.dyT.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.dz2.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dz1.prototype={
$1(d){return d.length!==0},
$S:3}
C.ch5.prototype={
$2(d,e){return new A.bt(B.a.i(J.m(d).toLowerCase()),J.m(e),x.fK)},
$S:99}
C.chc.prototype={
$1(d){return d.aj()},
$S:z+5}
C.chd.prototype={
$2(d,e){var w=J.b9(e,new C.chb(),x.a)
w=A.A(w,w.$ti.k("ak.E"))
return new A.bt(d,w,x.d2)},
$S:z+53}
C.chb.prototype={
$1(d){return d.aj()},
$S:z+12}
C.ch7.prototype={
$1(d){return C.anb(A.a4(d,x.N,x.z))},
$S:z+9}
C.ch8.prototype={
$1(d){return d.a.length!==0},
$S:z+3}
C.ch9.prototype={
$1(d){return C.hpQ(A.a4(d,x.N,x.z))},
$S:z+11}
C.cha.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.chh.prototype={
$1(d){return new A.aIG(d.f.length,d.a,d.b)},
$S:z+55}
C.chi.prototype={
$2(d,e){return B.a.aQ(d.c,e.c)},
$S:588}
C.che.prototype={
$1(d){return d.a===B.a.i(this.a)},
$S:z+3}
C.chf.prototype={
$1(d){return d.cPb(C.HE(d,this.a))},
$S:z+85}
C.e3h.prototype={
$1(d){return C.uD(d,this.a.a.c)},
$S:z+3}
C.e3i.prototype={
$0(){var w=this.a
w.d=this.b
w.e=this.c},
$S:0}
C.e3m.prototype={
$0(){var w=this.a
w.r=!0
w.f=this.b},
$S:0}
C.e3n.prototype={
$0(){var w=this.a
w.r=!1
w.f=null},
$S:0}
C.e3e.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b2p(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zL("No family trees to export yet.")
w=1
break}r=s.a
w=4
return A.b(M.r9(r.c,r.e),$async$$0)
case 4:s.zL(p)
w=5
return A.b(s.KV(),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e3f.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b2p(r.d,q,r.e,t.b),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zL("Could not export this tree.")
w=1
break}r=s.a
w=4
return A.b(M.r9(r.c,r.e),$async$$0)
case 4:s.zL(p)
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e3g.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
n=o.a
m=n.c
w=7
return A.b(C.X2(n.d,m,n.e,r.b),$async$$0)
case 7:q=e
if(o.c==null){w=1
break}if(q==null){o.zL("No family trees found in that backup.")
w=1
break}o.a.w.$0()
if(q.c)o.zL("Restored "+q.a+" members on this phone (view only). Creator cloud data was not duplicated.")
else{n=q.a
m=q.b
l=q.b===1?"":"s"
o.zL("Restored "+n+" members across "+m+" tree"+l+".")}w=8
return A.b(o.KV(),$async$$0)
case 8:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.ac(j)
o=r.a
if(o.c==null){w=1
break}o.zL(B.a.ey(J.m(p),"StateError: ",""))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
C.e3l.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b2o(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
r=s.c
if(r==null){w=1
break}if(p==null){s.zL("No family trees to share yet, or cloud is unavailable.")
w=1
break}w=4
return A.b(A.a8(r,!1).cg(A.ek(new C.e3k(s,p),!0,null,x.H)),$async$$0)
case 4:s=s.a
w=5
return A.b(M.r9(s.c,s.e),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e3k.prototype={
$1(d){var w=this.b
return new C.a1l(this.a.a.c,w.b,w.a,w.c,null)},
$S:z+57}
C.e3j.prototype={
$1(d){return D.hTy},
$S:z+58}
C.e3p.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e3q.prototype={
$1(d){var w=this.a
w=w.r?null:new C.e3o(w,d)
return new A.C(B.d7,new C.bhL(this.b,d.c,d.a,w,null),null)},
$S:1997}
C.e3o.prototype={
$0(){return this.a.Z2(this.b.b)},
$S:0}
C.e39.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e3a.prototype={
$0(){return this.a.d=!0},
$S:0}
C.e3b.prototype={
$0(){return this.a.e=!0},
$S:0}
C.e3c.prototype={
$0(){return this.a.d=!1},
$S:0}
C.e3d.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e3r.prototype={
$1(d){var w,v,u,t,s,r=this.a
if(r.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u].z
s=t==null?null:B.a.i(t)
if(s==null||s.length===0)continue
if(!B.a.Z(s,"NGMYFTSYNC2"))t=!A.dt(s,"ngmyFamilyTreeSync",0)
else t=!1
if(t)continue
r.e=!0
A.a8(this.b,!1).P(s)
return}},
$S:265}
C.dPJ.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+59}
C.dPK.prototype={
$0(){return B.d.gH(D.a7G)},
$S:z+60}
C.dPL.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c,t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
v=v.e
v===$&&A.d()
v=v.x
v===$&&A.d()
return A.b4(A.at(A.W(this.b.d,B.c.j(0.95),w,w,D.dex,44),w,w,w),w,w,new C.bmA(u,t,v,w),B.aw)},
$S:57}
C.h1d.prototype={
$1(d){return A.pB(new C.h1c(this.a,d),!1,0.72,0.92,0.45,!1,null)},
$S:141}
C.h1c.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a,q=r?B.ei:B.c,p=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.tN,24)],x.V),o=r?B.en:B.bN
o=A.r(t,t,B.f,t,t,new A.q(o,t,t,A.p(99),t,t,B.o),t,4,t,t,t,t,t,40)
w=A.a([B.b3.j(0.25),B.bW.j(0.18)],x.O)
w=A.r(t,D.c0E,B.f,t,t,new A.q(t,t,t,A.p(12),t,new A.ab(B.a5,B.a9,B.x,w,t,t),B.o),t,40,t,t,t,t,t,40)
v=A.c("Choose a theme",t,t,t,t,t,t,A.o(t,t,r?B.aQ:B.aD,t,t,t,t,t,t,t,t,17,t,t,B.u,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
return A.r(t,A.x(A.a([B.Y,o,new A.C(E.aoT,A.B(A.a([w,B.bc,A.E(A.x(A.a([v,A.c("Animated thumbnails for construction, grocery, and more.",t,t,t,t,t,t,A.o(t,t,r?B.bt:B.bq,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.j,0,B.p),1)],u),B.m,t,B.e,B.j,0,t,t),t),A.E(A.jh(!0,t,e,B.y,D.fBg,new C.h1b(this.b,s),20,B.aom,t,B.ah,!1),1)],u),B.m,t,B.e,B.j,0,B.p),B.f,t,t,new A.q(q,t,t,B.ly,p,t,B.o),t,t,t,t,t,t,t,t)},
$S:122}
C.h1b.prototype={
$2(d,e){var w=null,v=D.a7G[e],u=A.p(16),t=A.p(16),s=this.b.a,r=A.M(s?B.en:B.bN,B.r,1),q=A.a([new A.ad(0,B.I,B.w.j(s?0.35:0.08),B.eI,8)],x.V),p=A.p(15),o=A.E(new C.a8h(v.a,!0,w),1),n=s?B.js:B.ju,m=A.c(v.b,w,1,B.a2,w,w,w,A.o(w,w,s?B.aQ:B.aD,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),l=x.p
return A.aI(!1,B.a4,!0,w,A.aM(!1,u,!0,A.eM(A.bB(p,A.x(A.a([o,A.r(w,A.x(A.a([m,A.c(v.c,w,1,B.a2,w,w,w,A.o(w,w,s?B.bt:B.bq,w,w,w,w,w,w,w,w,10,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],l),B.B,w,B.e,B.j,0,B.p),B.f,n,w,w,w,w,w,w,B.jy,w,w,w)],l),B.al,w,B.e,B.j,0,B.p),B.ap),w,new A.q(w,w,r,t,q,w,B.o),w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.h1a(this.a,v),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)},
$S:85}
C.h1a.prototype={
$0(){A.a8(this.a,!1).P("ngmy:thumb:"+this.b.a)
return null},
$S:0}
C.cqt.prototype={
$0(){return this.a.ai7(this.b)},
$S:0}
C.h0B.prototype={
$1(d){return D.hO9},
$S:z+61}
C.h84.prototype={
$1(d){var w=this
return new C.a39(w.a,w.b,w.c,w.d,null)},
$S:z+62}
C.h0F.prototype={
$1(d){return new C.a_Z(this.a,null)},
$S:z+63}
C.h0E.prototype={
$1(d){return D.hPb},
$S:z+64}
C.dbA.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dbB.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.dbz(w,d))},
$S:36}
C.dbz.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dbC.prototype={
$1(d){return this.a.Lx()},
$S:2}
C.dbD.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dbw.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dbx.prototype={
$1(d){return this.a.Lx()},
$S:2}
C.dby.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cIN.prototype={
$0(){},
$S:0}
C.cIT.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cIU.prototype={
$0(){return this.a.aRx(-1)},
$S:0}
C.cIV.prototype={
$1(d){return this.a.l(new C.cIS())},
$S:2}
C.cIS.prototype={
$0(){},
$S:0}
C.cIW.prototype={
$0(){return this.a.aRx(1)},
$S:0}
C.cIX.prototype={
$1(d){return this.a.l(new C.cIR())},
$S:2}
C.cIR.prototype={
$0(){},
$S:0}
C.cIY.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.w===d,r=d==="other"?"Other":d
r=A.c(r,u,u,u,u,u,u,A.o(u,u,u,u,u,u,u,u,u,u,u,11,u,u,B.Q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=B.b3.j(0.2)
if(s)v=B.b3
else v=this.b.a?B.en:B.bN
return A.v2(u,u,B.b5,r,u,new C.cIQ(t,d),B.x_,s,w,u,new A.az(v,1,B.r,-1),B.cy)},
$S:1998}
C.cIQ.prototype={
$1(d){var w=this.a
return w.l(new C.cIO(w,this.b))},
$S:8}
C.cIO.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cIZ.prototype={
$1(d){return this.a.l(new C.cIP())},
$S:2}
C.cIP.prototype={
$0(){},
$S:0}
C.cJ_.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fnO.prototype={
$1(d){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length!==0)A.a8(this.b,!1).P(w)},
$S:2}
C.fnP.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fnQ.prototype={
$0(){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0)return
A.a8(this.b,!1).P(w)},
$S:0}
C.fnM.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=q.a
v=w.d
u=w.f
t=q.gbDv()
w=w.e
s=A.p(B.n.D(v-1,0,v))
return A.b4(new A.C(D.bLv,new A.dS(A.r(r,q.a.c,B.f,r,r,new A.q(r,r,r,s,r,r,B.o),r,r,r,r,w,r,r,r),r),r),new C.bzk(p,v,this.b.a,u,t,r),r,r,B.aw)},
$S:57}
C.fnN.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=B.dO.aA(0,p)
p=A.p(12)
q=q.a.c
v=A.p(12)
u=A.p(12)
t=w*2.4
s=A.ap(B.b3,B.bW,w)
s.toString
s=A.a([B.b5,s,B.b3],x.O)
return A.aI(!1,B.a4,!0,p,A.aM(!1,v,!0,A.eM(D.eHz,r,new A.q(r,r,A.M(B.c.j(0.4),B.r,1.5),u,r,new A.ab(new A.dn(-1.2+t,-0.5),new A.dn(1.2-t,0.8),B.x,s,r,r),B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
$S:143}
C.fZS.prototype={
$1(d){return A.v(d.h(0,1))+","},
$S:58}
C.eW6.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVY.prototype={
$0(){return this.a.e=!0},
$S:0}
C.eVZ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.eW4.prototype={
$1(d){var w={},v=this.a.d
v===$&&A.d()
w.a=v.c
return new A.e5(new C.eW3(w,this.b),null)},
$S:18}
C.eW3.prototype={
$2(d,e){var w=null,v=this.b.a,u=v?B.ei:B.c,t=A.p(20),s=A.c("Project thumbnail",w,w,w,w,w,w,A.o(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,17,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),r=this.a,q=x.p
return A.eX(w,u,new A.C(B.aoK,A.x(A.a([s,B.ak,A.c("Tap circle for themes \xb7 tap frame for gallery",w,w,w,w,w,w,A.o(w,w,v?B.bt:B.bq,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ad,C.hvU(new C.eW0(r,e),r.a),B.ay,A.B(A.a([A.E(A.ec(B.dF,new C.eW1(d),w),1),B.ar,A.E(A.bS(B.Xq,w,new C.eW2(r,d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w)),1)],q),B.m,w,B.e,B.j,0,w,w)],q),B.al,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(t,B.a1),w)},
$S:103}
C.eW0.prototype={
$1(d){return this.b.$1(new C.eW_(this.a,d))},
$S:36}
C.eW_.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eW1.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eW2.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.eW5.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.Ub(this.b)},
$S:0}
C.eVT.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.d,x.Q)
w.push(this.b)
v.d=u.bfG(w)},
$S:0}
C.eVX.prototype={
$1(d){return this.bp_(d)},
bp_(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.MA(s.a.c,d),$async$$1)
case 3:s=s.c
if(s.e==null){w=1
break}A.kJ(s,d)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eVW.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.d
v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.eVV(this.b),v),v.k("L.E"))
u.d=t.bfG(w)},
$S:0}
C.eVV.prototype={
$1(d){return d.a!==this.a.a},
$S:z+22}
C.eW7.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.eW8.prototype={
$1(d){return this.a.bHC(d,this.b)},
$S:z+67}
C.eVU.prototype={
$0(){return this.a.abP(this.b)},
$S:0}
C.h7S.prototype={
$1(d){return new C.afw(this.a,this.b,this.c,null)},
$S:z+68}
C.eWa.prototype={
$0(){return this.a.a15(this.b)},
$S:0}
C.eWb.prototype={
$0(){return this.a.RC(this.b)},
$S:0}
C.eWc.prototype={
$0(){return this.a.FG(this.b)},
$S:0}
C.eWd.prototype={
$0(){return this.a.a16(this.b)},
$S:0}
C.eW9.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eVO.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVP.prototype={
$0(){return this.a.e="Could not create QR. Check your connection and try again."},
$S:0}
C.eVQ.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eVS.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.d.qN(),$async$$0)
case 2:if(t.c!=null)t.l(new C.eVR(t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVR.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.eWA.prototype={
$2(d,e){return d+e.gyl()},
$S:z+71}
C.eWw.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eWx.prototype={
$0(){return this.a.f=!1},
$S:0}
C.eWh.prototype={
$1(d){var w,v=null,u=this.a.a,t=u?B.ei:B.c,s=A.p(24),r=A.r(v,D.c15,B.f,v,v,new A.q(B.aA.j(u?0.18:0.08),v,A.M(B.aA.j(0.28),B.r,1),v,v,v,B.a6),v,64,v,v,v,v,v,64),q=A.c("Clear all projects?",v,v,v,v,v,v,A.o(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,18,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),p=A.c("This permanently removes every worksheet project on this device. This cannot be undone.",v,v,v,v,v,v,A.o(v,v,u?B.bt:B.bq,v,v,v,v,v,v,v,v,13,v,v,v,v,1.4,!0,v,v,v,v,v,v,v,v),B.K,v,v),o=u?B.aQ:B.aD
u=u?B.en:B.bN
w=x.p
return A.eX(v,t,new A.C(B.HO,A.x(A.a([r,B.aO,q,B.P,p,B.ds,A.B(A.a([A.E(A.ec(B.qe,new C.eWf(d),A.dq(v,v,v,v,v,v,v,v,v,o,v,v,B.fo,v,new A.bc(A.p(14),B.a1),new A.az(u,1,B.r,-1),v,v,v,v)),1),B.ar,A.E(A.bS(D.hiO,v,new C.eWg(d),A.br(B.aA,v,v,v,v,v,B.fo,v,new A.bc(A.p(14),B.a1),v,v,v)),1)],w),B.m,v,B.e,B.j,0,v,v)],w),B.m,v,B.e,B.O,0,B.p),v),v,v,v,v,v,B.dh,v,new A.bc(s,B.a1),v)},
$S:45}
C.eWf.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.eWg.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.eWq.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=l.a,j=k?B.ei:B.c,i=A.p(28),h=A.a([new A.ad(0,B.I,B.w.j(k?0.35:0.08),B.fQ,28)],x.V),g=k?D.dmD:AB.a6U,f=x.p
g=A.r(m,A.x(A.a([A.r(m,m,B.f,m,m,new A.q(B.c.j(0.45),m,m,A.p(99),m,m,B.o),m,4,m,m,m,m,m,40),B.ay,D.fuo,B.at,new A.bJ(B.a5,m,m,A.c("Move worksheet projects between phones",m,m,m,m,m,m,A.o(m,m,B.c.j(0.82),m,m,m,m,m,m,m,m,12,m,m,B.cE,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m)],f),B.m,m,B.e,B.j,0,B.p),B.f,m,m,new A.q(m,m,m,m,m,new A.ab(B.aC,B.aH,B.x,g,m,m),B.o),m,m,m,m,E.aoR,m,m,1/0)
w=A.c("IMPORT PROJECT",m,m,m,m,m,m,A.o(m,m,k?B.bt:B.bq,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
v=this.a
u=A.B(A.a([A.E(v.b8L(B.b2,B.jF,new C.eWn(v,d),l,"Camera import","Scan QR"),1),B.ar,A.E(v.b8L(B.cD,S.A_,new C.eWo(v,d),l,".json backup","Upload file"),1)],f),B.m,m,B.e,B.j,0,m,m)
t=A.c("DANGER ZONE",m,m,m,m,m,m,A.o(m,m,k?B.bt:B.bq,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
s=A.p(16)
r=B.aA.j(k?0.14:0.06)
q=A.p(16)
p=A.M(B.aA.j(0.28),B.r,1)
o=A.r(m,D.c0q,B.f,m,m,new A.q(B.aA.j(0.12),m,m,A.p(12),m,m,B.o),m,m,m,m,B.bX,m,m,m)
n=A.c("Clear all projects",m,m,m,m,m,m,A.o(m,m,k?B.aQ:B.aD,m,m,m,m,m,m,m,m,m,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
n=A.E(A.x(A.a([n,A.c("Remove every project on this device",m,m,m,m,m,m,A.o(m,m,k?B.bt:B.bq,m,m,m,m,m,m,m,m,12,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],f),B.B,m,B.e,B.j,0,B.p),1)
return A.bo(!0,new A.C(B.wV,A.r(m,A.x(A.a([g,new A.C(B.aoL,A.x(A.a([w,B.Y,u,B.bI,t,B.Y,A.aI(!1,B.a4,!0,m,A.aM(!1,s,!0,A.r(m,A.B(A.a([o,B.bc,n,A.W(B.eT,k?B.bt:B.bq,m,m,m,m)],f),B.m,m,B.e,B.j,0,m,m),B.f,m,m,new A.q(r,m,p,q,m,m,B.o),m,m,m,m,B.bH,m,m,1/0),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.eWp(v,d,l),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)],f),B.B,m,B.e,B.j,0,B.p),m)],f),B.m,m,B.e,B.O,0,B.p),B.ap,m,m,new A.q(j,m,m,i,h,m,B.o),m,m,m,m,m,m,m,m),m),!0,!1,B.af,!0,!0)},
$S:30}
C.eWn.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wC("scan"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eWo.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wC("file"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eWp.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.Pa(u.c),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eWl.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=this.b,o=p.a,n=o?B.ei:B.c,m=A.p(24),l=A.a([new A.ad(0,B.I,B.w.j(o?0.35:0.08),B.f5,24)],x.V),k=o?B.en:B.bN
k=A.r(q,q,B.f,q,q,new A.q(k,q,q,A.p(99),q,q,B.o),q,4,q,q,q,q,q,40)
w=A.p(12)
v=this.c
u=o?B.bt:B.bq
u=A.bB(w,new A.a6(48,48,C.aTc(!0,A.p(12),48,R.Qg,u,v.c,48),q),B.ap)
w=A.c(v.b,q,1,B.a2,q,q,q,A.o(q,q,o?B.aQ:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
t=v.d.length
v=A.BF(v.gyl())
s=x.p
r=this.a
return A.bo(!0,new A.C(B.wV,A.r(q,A.x(A.a([B.Y,k,new A.C(D.aoI,A.B(A.a([u,B.bc,A.E(A.x(A.a([w,A.c(""+t+" items \xb7 "+v,q,q,q,q,q,q,A.o(q,q,o?B.bt:B.bq,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],s),B.B,q,B.e,B.j,0,B.p),1)],s),B.m,q,B.e,B.j,0,q,q),q),B.CF,r.crk(B.vg,B.b3,new C.eWj(d),p,"QR code or backup file","Transfer project"),r.b5K(!0,B.ey,B.aA,new C.eWk(d),p,"Remove from this device","Delete project"),B.Y],s),B.m,q,B.e,B.O,0,B.p),B.f,q,q,new A.q(n,q,q,m,l,q,B.o),q,q,q,q,q,q,q,q),q),!0,!1,B.af,!0,!0)},
$S:30}
C.eWj.prototype={
$0(){A.a8(this.a,!1).P("transfer")
return null},
$S:0}
C.eWk.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
C.eWm.prototype={
$1(d){return this.bp0(d)},
bp0(d){var w=0,v=A.j(x.H),u=this,t
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.MA(t.a.c,d),$async$$1)
case 2:w=3
return A.b(t.wR(),$async$$1)
case 3:return A.h(null,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eWD.prototype={
$0(){var w=this.a
w.a.bU()
w.l(new C.eWC(w))},
$S:0}
C.eWC.prototype={
$0(){return this.a.r++},
$S:0}
C.eWE.prototype={
$0(){var w=this.a
return w.l(new C.eWB(w))},
$S:0}
C.eWB.prototype={
$0(){return this.a.r++},
$S:0}
C.eWe.prototype={
$0(){var w=this.a.c
w.toString
return A.kJ(w,null)},
$S:0}
C.eWi.prototype={
$0(){return this.a.ckw(this.b)},
$S:0}
C.eWz.prototype={
$0(){var w=this.a
return w.l(new C.eWy(w,this.b))},
$S:0}
C.eWy.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eWt.prototype={
$0(){return this.a.wC("scan")},
$S:0}
C.eWu.prototype={
$0(){return this.a.wC("file")},
$S:0}
C.eWv.prototype={
$1(d){return this.a.crl(d,this.b)},
$S:z+72}
C.eWs.prototype={
$0(){return this.a.FJ(this.b)},
$S:0}
C.eWr.prototype={
$0(){return this.a.a1A(this.b,this.c)},
$S:0}
C.cI8.prototype={
$2(d,e){return d+e.c*e.d},
$S:z+73}
C.cI7.prototype={
$1(d){return d.aj()},
$S:z+74}
C.cI5.prototype={
$1(d){return C.hRB(A.a4(d,x.N,x.z))},
$S:z+75}
C.cI6.prototype={
$1(d){return d.a.length!==0},
$S:z+22}
C.fIE.prototype={
$1(d){return d.y===D.kV},
$S:z+3}
C.h8F.prototype={
$1(d){return C.aRT(d,this.a)},
$S:z+3}
C.fFU.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.bU2.prototype={
$1(d){return!d.as},
$S:z+1}
C.bU1.prototype={
$1(d){return d.aj()},
$S:z+23}
C.bTZ.prototype={
$1(d){return C.hpS(A.a4(d,x.N,x.z))},
$S:z+24}
C.bU_.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bU0.prototype={
$1(d){return J.m(d)},
$S:14}
C.fvW.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.frf.prototype={
$1(d){return C.hfd(A.a4(d,x.N,x.z))},
$S:z+79}
C.frg.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+10}
C.frh.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.h0p.prototype={
$1(d){return J.m(d)},
$S:14}
C.h0q.prototype={
$1(d){return d.a},
$S:z+81}
C.h0r.prototype={
$1(d){return d.length!==0},
$S:3}
C.h0s.prototype={
$1(d){return B.d.q(this.a,d.a)},
$S:z+10}
C.h0t.prototype={
$1(d){return d.Ub(null).aj()},
$S:z+82}
C.h8D.prototype={
$1(d){return d.a===this.a.a},
$S:z+10}
C.fJ7.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.fMH.prototype={
$1(d){return C.anb(A.a4(d,x.N,x.z))},
$S:z+9}
C.fMI.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fMJ.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fMK.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fML.prototype={
$1(d){return C.uD(d,this.a)},
$S:z+3}
C.h0b.prototype={
$1(d){return C.uD(d,this.a)},
$S:z+3}
C.h8y.prototype={
$1(d){return C.anb(A.a4(d,x.N,x.z))},
$S:z+9}
C.h8z.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.h8A.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fIP.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.fIQ.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.h8J.prototype={
$1(d){return!d.as},
$S:z+1}
C.fIj.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.fIk.prototype={
$1(d){var w,v=this.a
if(d.d!==v)return!1
w=this.b
if(w!=null)if(w.e===d.a||d.e===v)return!1
return!0},
$S:z+1}
C.fIl.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.h85.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.fNy.prototype={
$1(d){return d.Q},
$S:z+15}
C.h04.prototype={
$1(d){var w=d.d
return w==null||w.length===0},
$S:z+1}
C.fME.prototype={
$1(d){return C.anb(A.a4(d,x.N,x.z))},
$S:z+9}
C.fMF.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fMG.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.h0_.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.frY.prototype={
$1(d){return d.length!==0},
$S:3}
C.frZ.prototype={
$1(d){return C.hpS(A.a4(d,x.N,x.z))},
$S:z+24}
C.fs_.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.fs0.prototype={
$1(d){return B.a.i(J.m(d).toLowerCase())},
$S:14}
C.fs1.prototype={
$1(d){return d.length!==0},
$S:3}
C.fsf.prototype={
$2(d,e){return d.eI(new C.fsg(e))},
$S:1999}
C.fsg.prototype={
$1(d){$.am.$1("[family_trees] "+this.a+" fetch: "+A.v(d))
return B.cd},
$S:2000}
C.fsc.prototype={
$1(d){return C.idm(d,this.a)},
$S:z+84}
C.fsd.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fse.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fwH.prototype={
$1(d){return d.a},
$S:z+56}
C.fwI.prototype={
$1(d){return d.length!==0},
$S:3}
C.fwJ.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fzG.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fF6.prototype={
$1(d){return C.hBI(d,C.HE(d,this.a))},
$S:z+5}
C.fF7.prototype={
$1(d){return C.hBJ(d,C.HE(d,this.a))},
$S:z+5};(function aliases(){var w=C.aCy.prototype
w.bwT=w.t
w=C.aAE.prototype
w.bwO=w.t
w=C.aHS.prototype
w.bxh=w.t
w=C.aCz.prototype
w.bwU=w.t
w=C.aCB.prototype
w.bwV=w.t
w=C.aCC.prototype
w.bwW=w.t
w=C.aO1.prototype
w.bzE=w.t
w=C.aQ3.prototype
w.bBS=w.t
w=C.aQ4.prototype
w.bBT=w.t})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._instance_0i,t=a.installInstanceTearOff,s=a._static_1
w(C.aFs.prototype,"gcoh","coi",28)
var r
w(r=C.aCx.prototype,"gch3","ch4",65)
v(r,"gaPN","OH",0)
v(r,"gcwC","zx",0)
v(r,"gbPq","Po",0)
v(r,"gcLc","zM",0)
v(r,"gcqj","a2i",0)
v(r,"gbKN","P6",0)
v(r,"gbPO","Yw",0)
w(r,"gbUS","bUT",78)
v(r,"gc5h","Qe",0)
v(r,"gbF4","B7",0)
v(C.aCA.prototype,"gcL8","Gw",0)
v(r=C.an0.prototype,"gbte","btf",2)
v(r,"gbt7","bt8",2)
v(r,"gcMg","cMh",2)
u(r,"gqH","kP",0)
u(r=C.al6.prototype,"gf7","fZ",2)
w(r,"gci5","ci6",27)
u(C.avI.prototype,"gqH","kP",0)
v(r=C.azG.prototype,"gcXU","cXV",2)
u(r,"gqH","kP",0)
u(C.aLK.prototype,"gbtc","btd",2)
v(C.an9.prototype,"gCG","cMs",2)
u(r=C.an7.prototype,"gcN7","cN8",2)
u(r,"gqH","kP",0)
v(r=C.an3.prototype,"gbs4","bs5",2)
v(r,"gcSm","cSn",2)
u(r=C.an5.prototype,"gf7","fZ",2)
u(r,"giO","cLM",2)
v(r=C.an1.prototype,"gcLB","cLC",2)
u(r,"gbqY","jB",2)
v(r=C.aG_.prototype,"gahK","wT",0)
v(r,"gcjL","a1s",0)
v(r,"gaTZ","Jc",0)
v(r=C.aFX.prototype,"gcH1","a4v",0)
v(r,"gahK","wT",0)
v(r,"gcuB","a30",0)
v(r,"gcjG","b41",2)
v(r,"gckJ","a1G",0)
w(r,"gcgZ","ch_",35)
v(r,"gbPI","Jh",0)
v(r,"gcI9","cIa",2)
v(r,"gc6K","a_g",0)
w(r,"gcfv","cfw",36)
v(r,"gcjw","cjx",2)
v(r=C.aEr.prototype,"gccG","R6",0)
v(r,"gccH","ccI",2)
v(r,"gbMi","abs",0)
v(r=C.aFZ.prototype,"gbTh","Z_",0)
v(r,"gc2G","ZD",0)
v(r,"gcB3","a3V",0)
v(r,"gcxb","a3u",0)
v(C.aFY.prototype,"gcwT","aju",0)
v(C.auW.prototype,"gcft","a13",0)
v(C.aBg.prototype,"ga4e","Lx",2)
v(C.aBf.prototype,"ga4e","Lx",2)
v(C.azS.prototype,"ga4e","Lx",2)
v(r=C.aHs.prototype,"gb58","S6",0)
v(r,"gbDZ","Xb",0)
v(r,"gckx","cky",2)
w(C.aHr.prototype,"gcgl","cgm",69)
t(C.aHt.prototype,"gaTU",0,0,null,["$1","$0"],["Jb","bNy"],70,0,0)
s(C,"hKe","inM",23)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.aF,[C.aqD,C.v_,C.nK,C.IN,C.agI,C.GY,C.v0,C.bUy,C.tu,C.bq3,C.ani,C.aeR,C.lM,C.bT9,C.av6,C.zQ,C.alP,C.Nf,C.bbt,C.aaU,C.biQ,C.agP,C.aAU,C.agD,C.aLK,C.Ld,C.H0,C.bhJ,C.aLE,C.as3,C.dkw,C.mi,C.aWb,C.aWa,C.aUb,C.up,C.rI,C.lX,C.ic,C.le,C.aJC])
u(A.hi,[C.fRE,C.fRD,C.fRF,C.h16,C.fDL,C.fDM,C.fDR,C.fPb,C.fPa,C.fP9,C.ca1,C.h1E,C.h1w,C.h1I,C.fIX,C.dQq,C.dQl,C.dQm,C.dPZ,C.dPV,C.dQF,C.dQG,C.dQz,C.dQA,C.dQH,C.dQI,C.fJH,C.fMB,C.fMC,C.h09,C.h8x,C.fIO,C.h0L,C.djJ,C.dj1,C.dja,C.djv,C.dj6,C.djc,C.djq,C.djp,C.dj3,C.djg,C.djh,C.djf,C.djA,C.djz,C.dlw,C.dlx,C.dly,C.djX,C.dk1,C.dk0,C.cRa,C.cRc,C.dad,C.daC,C.daD,C.daG,C.daI,C.daJ,C.daK,C.daM,C.daN,C.bSU,C.bSO,C.fwo,C.h8p,C.h8q,C.h8r,C.h8m,C.h8s,C.h8t,C.h8u,C.h8l,C.fKi,C.h_4,C.fFV,C.fNx,C.bNW,C.h8P,C.h_G,C.bM3,C.bLZ,C.bM0,C.bM_,C.cs8,C.cs3,C.cs4,C.cs2,C.cs0,C.cs5,C.cSe,C.cH7,C.cHa,C.cH8,C.cHb,C.cHc,C.f8e,C.fiw,C.bTG,C.bTA,C.bTE,C.bTh,C.e1Q,C.e1N,C.e1O,C.e1M,C.e1S,C.bTy,C.bTo,C.bT8,C.bT7,C.bT3,C.bT4,C.bT5,C.bT6,C.e3v,C.e2V,C.e2Q,C.e2h,C.e2x,C.e2A,C.e2w,C.e2v,C.e2M,C.e2N,C.e2H,C.e25,C.e2Y,C.e2S,C.e27,C.e28,C.e29,C.e2e,C.e2c,C.e2b,C.e2r,C.e2s,C.e2m,C.e34,C.e30,C.dk7,C.dk8,C.fJL,C.fJM,C.fJN,C.fJJ,C.fJK,C.fJQ,C.fJR,C.fJS,C.fJO,C.fJP,C.dkr,C.dkh,C.dkc,C.dkm,C.dkn,C.dkq,C.dke,C.dkt,C.dku,C.dkv,C.foi,C.eYX,C.dyw,C.dyG,C.dyH,C.dyI,C.dyL,C.dyK,C.dyM,C.dyR,C.dyS,C.dz1,C.chc,C.chb,C.ch7,C.ch8,C.ch9,C.cha,C.chh,C.che,C.chf,C.e3h,C.e3k,C.e3j,C.e3q,C.e3r,C.dPJ,C.h1d,C.h0B,C.h84,C.h0F,C.h0E,C.dbB,C.dbC,C.dbx,C.cIV,C.cIX,C.cIY,C.cIQ,C.cIZ,C.fnO,C.fZS,C.eW4,C.eW0,C.eVX,C.eVV,C.eW8,C.h7S,C.eWh,C.eWq,C.eWl,C.eWm,C.eWv,C.cI7,C.cI5,C.cI6,C.fIE,C.h8F,C.fFU,C.bU2,C.bU1,C.bTZ,C.bU_,C.bU0,C.frf,C.frg,C.h0p,C.h0q,C.h0r,C.h0s,C.h0t,C.h8D,C.fJ7,C.fMH,C.fMI,C.fMK,C.fML,C.h0b,C.h8y,C.h8z,C.h8A,C.fIP,C.fIQ,C.h8J,C.fIj,C.fIk,C.h85,C.fNy,C.h04,C.fME,C.fMF,C.h0_,C.frY,C.frZ,C.fs_,C.fs0,C.fs1,C.fsg,C.fsc,C.fsd,C.fwH,C.fwI,C.fzG,C.fF6,C.fF7])
u(A.av,[C.b0N,C.amZ,C.aXu,C.a_y,C.bdk,C.Rg,C.a7w,C.tS,C.IP,C.bhH,C.blw,C.bzv,C.boM,C.afe,C.blv,C.afd,C.blu,C.aEs,C.aKH,C.aff,C.GW,C.bhI,C.aes,C.bhG,C.bhL,C.b0L,C.auW,C.afw])
u(A.mY,[C.bdY,C.bf9,C.bf0,C.aJw,C.bkx,C.bq2,C.aXz,C.be_,C.aCw,C.bdt,C.bu8,C.bkF,C.bk4,C.bkb,C.bhK,C.bgK,C.bmA,C.bzk])
u(A.iJ,[C.h1B,C.h1C,C.h1D,C.h1u,C.h1v,C.h1G,C.h1H,C.dQC,C.dQo,C.dQr,C.dQ5,C.dQ6,C.dQ7,C.dQ4,C.dQc,C.dQ3,C.dQd,C.dQe,C.dQ2,C.dQf,C.dQ1,C.dQg,C.dQ0,C.dQh,C.dPT,C.dPU,C.dQ_,C.dQi,C.dPY,C.dQj,C.dPX,C.dQ8,C.dPW,C.dQ9,C.dPS,C.dQa,C.dQb,C.dQD,C.dQE,C.dQs,C.dQt,C.dQu,C.dQv,C.dQw,C.dQx,C.dQy,C.dQK,C.dQB,C.fJI,C.dj_,C.diY,C.diZ,C.dj0,C.djI,C.djx,C.dju,C.dj2,C.djy,C.dj8,C.dj9,C.djb,C.djw,C.dj7,C.djd,C.djF,C.djr,C.djs,C.djn,C.djm,C.djo,C.djt,C.dji,C.djk,C.djl,C.dje,C.djB,C.djE,C.dj4,C.dj5,C.dlv,C.dlu,C.dlt,C.dls,C.dlz,C.dlr,C.dlA,C.djY,C.djZ,C.dk_,C.dk2,C.djW,C.djV,C.cRb,C.dac,C.dap,C.dao,C.daE,C.dan,C.daF,C.dam,C.dal,C.daH,C.dak,C.dax,C.daw,C.daO,C.bSN,C.bSX,C.bSP,C.bSQ,C.bST,C.bSS,C.bSV,C.bSW,C.bSR,C.bSL,C.bSM,C.bUq,C.bUr,C.bUs,C.bUt,C.bUu,C.bUv,C.bUw,C.h8o,C.h_5,C.bM2,C.bLY,C.bLW,C.bLX,C.bLV,C.csa,C.csb,C.cs9,C.csc,C.cse,C.csf,C.csg,C.cs6,C.cH6,C.cHf,C.cHg,C.cHh,C.cHe,C.cHi,C.cHj,C.cHk,C.cHl,C.cH9,C.cHd,C.bTW,C.bTV,C.bTT,C.bTR,C.bTS,C.bTO,C.bTP,C.bTQ,C.bTU,C.bTN,C.f8f,C.f8g,C.f8h,C.f8i,C.f8j,C.bTK,C.bTL,C.bTM,C.bTF,C.bTH,C.bTI,C.bTJ,C.bTB,C.bTl,C.bTk,C.bTj,C.bTd,C.bTe,C.bTi,C.bTf,C.bTg,C.bTc,C.e1P,C.e1R,C.e1K,C.e1L,C.e1J,C.e1T,C.e1U,C.e1V,C.e1Y,C.e1Z,C.e2_,C.e20,C.e21,C.e22,C.e23,C.e24,C.e1W,C.e1X,C.bTx,C.bTw,C.bTn,C.bTm,C.bTt,C.bTu,C.bTq,C.bTr,C.bTs,C.bTp,C.bSY,C.bSZ,C.bT2,C.bT1,C.bT0,C.bT_,C.e3u,C.e3t,C.e3w,C.e3x,C.e3y,C.e3s,C.e3A,C.e3z,C.e2T,C.e2U,C.e2W,C.e2i,C.e2z,C.e2y,C.e2B,C.e2P,C.e2u,C.e2F,C.e2G,C.e2E,C.e2C,C.e2D,C.e2I,C.e2J,C.e2K,C.e2O,C.e26,C.e2R,C.e2a,C.e2d,C.e2f,C.e2X,C.e2l,C.e2j,C.e2n,C.e2o,C.e2k,C.e2p,C.e2t,C.e35,C.e36,C.e2Z,C.e31,C.e32,C.e33,C.e38,C.e3_,C.e2g,C.dk6,C.dk5,C.dka,C.dkk,C.dkb,C.eYW,C.dyx,C.dyu,C.dyv,C.dyF,C.dyE,C.dyD,C.dyN,C.dyC,C.dyO,C.dyB,C.dyP,C.dyA,C.dyQ,C.dyz,C.dyy,C.dyJ,C.dyT,C.dz2,C.e3i,C.e3m,C.e3n,C.e3e,C.e3f,C.e3g,C.e3l,C.e3p,C.e3o,C.e39,C.e3a,C.e3b,C.e3c,C.e3d,C.dPK,C.h1a,C.cqt,C.dbA,C.dbz,C.dbD,C.dbw,C.dby,C.cIN,C.cIT,C.cIU,C.cIS,C.cIW,C.cIR,C.cIO,C.cIP,C.cJ_,C.fnP,C.fnQ,C.eW6,C.eVY,C.eVZ,C.eW_,C.eW1,C.eW2,C.eW5,C.eVT,C.eVW,C.eW7,C.eVU,C.eWa,C.eWb,C.eWc,C.eWd,C.eW9,C.eVO,C.eVP,C.eVQ,C.eVS,C.eVR,C.eWw,C.eWx,C.eWf,C.eWg,C.eWn,C.eWo,C.eWp,C.eWj,C.eWk,C.eWD,C.eWC,C.eWE,C.eWB,C.eWe,C.eWi,C.eWz,C.eWy,C.eWt,C.eWu,C.eWs,C.eWr])
u(A.ah,[C.aqQ,C.UE,C.a0l,C.a0p,C.a0n,C.a_U,C.an_,C.al5,C.avH,C.azF,C.an8,C.an6,C.an2,C.X_,C.an4,C.UF,C.as6,C.as0,C.a13,C.as4,C.a1l,C.a1m,C.a8h,C.a_Z,C.a_Y,C.a_o,C.a39,C.GK,C.azL,C.auV,C.auP,C.auU,C.Px])
u(A.ai,[C.aFs,C.bhB,C.aCx,C.bi_,C.aCA,C.bf7,C.aCy,C.aAE,C.aHS,C.azG,C.aCC,C.aCB,C.aCz,C.bmW,C.an5,C.an1,C.aG_,C.aFX,C.aEr,C.aFZ,C.aFY,C.bmX,C.aO1,C.aBg,C.aBf,C.azS,C.bzn,C.aQ3,C.aQ4,C.aHs,C.boh,C.aHr,C.bB7])
u(A.jf,[C.dQn,C.dQp,C.dQk,C.dQJ,C.fMD,C.bSK,C.djH,C.djG,C.djj,C.djC,C.djD,C.dk3,C.bUx,C.bUp,C.bTa,C.bTb,C.h8n,C.h8O,C.bM1,C.csd,C.cs7,C.cs1,C.f8k,C.bTz,C.bTC,C.bTD,C.dtp,C.bTv,C.e2L,C.e2q,C.e37,C.dkj,C.dki,C.dkg,C.dkl,C.dko,C.dkp,C.dk9,C.dkd,C.dkf,C.dks,C.ch5,C.chd,C.chi,C.dPL,C.h1c,C.h1b,C.fnM,C.fnN,C.eW3,C.eWA,C.cI8,C.fvW,C.frh,C.fMJ,C.fIl,C.fMG,C.fsf,C.fse,C.fwJ])
u(A.lY,[C.a2E,C.agR,C.a2X,C.a0O,C.adt,C.aMs,C.IO,C.ana,C.cI9,C.cIa])
t(C.an0,C.aCy)
t(C.al6,C.aAE)
t(C.avI,C.aHS)
t(C.bhF,C.aCC)
t(C.an9,C.bhF)
t(C.bhE,C.aCB)
t(C.an7,C.bhE)
t(C.bhD,C.aCz)
t(C.an3,C.bhD)
t(C.bmB,C.aO1)
t(C.bzl,C.aQ3)
t(C.bzm,C.aQ4)
t(C.aHt,C.bB7)
t(C.bbH,A.bbu)
t(C.bzo,A.a7X)
t(C.bbG,C.bzo)
w(C.aCy,A.cl)
w(C.aAE,A.cl)
w(C.aHS,A.f3)
w(C.aCz,A.cl)
v(C.bhD,C.agD)
w(C.aCB,A.cl)
v(C.bhE,C.agD)
w(C.aCC,A.cl)
v(C.bhF,C.agD)
w(C.aO1,A.f3)
w(C.aQ3,A.cl)
w(C.aQ4,A.cl)
v(C.bB7,A.eS)
v(C.bzo,A.jv)})()
A.j9(b.typeUniverse,JSON.parse('{"b0N":{"av":[],"w":[]},"bdY":{"aC":[]},"aqQ":{"ah":[],"w":[]},"aFs":{"ai":["aqQ"]},"UE":{"ah":[],"w":[]},"amZ":{"av":[],"w":[]},"aXu":{"av":[],"w":[]},"bhB":{"ai":["UE"]},"a0l":{"ah":[],"w":[]},"a0p":{"ah":[],"w":[]},"a0n":{"ah":[],"w":[]},"a_U":{"ah":[],"w":[]},"aCx":{"ai":["a0l"]},"bi_":{"ai":["a0p"]},"aCA":{"ai":["a0n"]},"a_y":{"av":[],"w":[]},"bf9":{"aC":[]},"bf0":{"aC":[]},"bf7":{"ai":["a_U"]},"aJw":{"aC":[]},"bkx":{"aC":[]},"bdk":{"av":[],"w":[]},"an_":{"ah":[],"w":[]},"an0":{"ai":["an_"]},"bq2":{"aC":[]},"aXz":{"aC":[]},"al5":{"ah":[],"w":[]},"avH":{"ah":[],"w":[]},"azF":{"ah":[],"w":[]},"al6":{"ai":["al5"]},"be_":{"aC":[]},"Rg":{"av":[],"w":[]},"aCw":{"aC":[]},"avI":{"ai":["avH"]},"bdt":{"aC":[]},"azG":{"ai":["azF"]},"an8":{"ah":[],"w":[]},"an6":{"ah":[],"w":[]},"an2":{"ah":[],"w":[]},"an9":{"ai":["an8"]},"bu8":{"aC":[]},"an7":{"ai":["an6"]},"bkF":{"aC":[]},"an3":{"ai":["an2"]},"bk4":{"aC":[]},"X_":{"ah":[],"w":[]},"an4":{"ah":[],"w":[]},"UF":{"ah":[],"w":[]},"a7w":{"av":[],"w":[]},"bkb":{"aC":[]},"tS":{"av":[],"w":[]},"IP":{"av":[],"w":[]},"bmW":{"ai":["X_"]},"an5":{"ai":["an4"]},"an1":{"ai":["UF"]},"as6":{"ah":[],"w":[]},"as0":{"ah":[],"w":[]},"a13":{"ah":[],"w":[]},"aff":{"av":[],"w":[]},"aG_":{"ai":["as6"]},"aFX":{"ai":["as0"]},"bhH":{"av":[],"w":[]},"bhK":{"aC":[]},"blw":{"av":[],"w":[]},"bgK":{"aC":[]},"bzv":{"av":[],"w":[]},"boM":{"av":[],"w":[]},"aEr":{"ai":["a13"]},"afe":{"av":[],"w":[]},"blv":{"av":[],"w":[]},"afd":{"av":[],"w":[]},"blu":{"av":[],"w":[]},"aEs":{"av":[],"w":[]},"aKH":{"av":[],"w":[]},"GW":{"av":[],"w":[]},"as4":{"ah":[],"w":[]},"a1l":{"ah":[],"w":[]},"a1m":{"ah":[],"w":[]},"aFZ":{"ai":["as4"]},"bhI":{"av":[],"w":[]},"aes":{"av":[],"w":[]},"bhG":{"av":[],"w":[]},"bhL":{"av":[],"w":[]},"aFY":{"ai":["a1l"]},"bmX":{"ai":["a1m"]},"b0L":{"av":[],"w":[]},"a8h":{"ah":[],"w":[]},"bmB":{"ai":["a8h"]},"bmA":{"aC":[]},"auW":{"av":[],"w":[]},"a_Z":{"ah":[],"w":[]},"a_Y":{"ah":[],"w":[]},"a_o":{"ah":[],"w":[]},"a39":{"ah":[],"w":[]},"aBg":{"ai":["a_Z"]},"aBf":{"ai":["a_Y"]},"azS":{"ai":["a_o"]},"bzn":{"ai":["a39"]},"GK":{"ah":[],"w":[]},"azL":{"ah":[],"w":[]},"bzl":{"ai":["GK"]},"bzm":{"ai":["azL"]},"bzk":{"aC":[]},"auV":{"ah":[],"w":[]},"aHs":{"ai":["auV"]},"afw":{"av":[],"w":[]},"auP":{"ah":[],"w":[]},"auU":{"ah":[],"w":[]},"boh":{"ai":["auP"]},"aHr":{"ai":["auU"]},"Px":{"ah":[],"w":[]},"aHt":{"ai":["Px"],"eS":[]},"bbG":{"jv":[],"fo":[]}}'))
A.RP(b.typeUniverse,JSON.parse('{"agD":1}'))
var y={q:'\nSWAHILI THAT REAL SWAHILI SPEAKERS USE (critical): translate the MEANING and write the way a Swahili speaker in Tanzania, Kenya or eastern Congo would say it. NEVER translate word for word. Many English phrases have no literal Swahili twin and sound strange or are not understood if copied. Examples:\n- "family tree" is NOT "mti wa familia": say "ukoo" (the family line), "nasaba", or "historia ya ukoo wetu". "family book" -> "kitabu cha familia" or "kitabu cha ukoo".\n- ancestors -> "mababu" / "wazee wa zamani"; grandparents -> "babu na bibi"; great-grandparent -> "babu/bibi mkubwa"; descendants -> "wazao" / "vizazi vyetu"; generation -> "kizazi"; heritage / legacy -> "urithi", "mila na desturi"; bloodline -> "ukoo", "damu moja"; roots -> "asili yetu".\n- relatives: cousin -> "binamu"; father\'s brother -> "baba mdogo" / "baba mkubwa"; mother\'s brother -> "mjomba"; father\'s sister -> "shangazi"; mother\'s sister -> "mama mdogo" / "mama mkubwa"; nephew or niece -> "mpwa"; in-laws -> "wakwe"; brother- or sister-in-law -> "shemeji"; spouse -> "mke" (wife) / "mume" (husband) / "mwenzi wake"; firstborn -> "mzaliwa wa kwanza" / "kifungua mimba"; last-born -> "kitinda mimba"; elders -> "wazee"; clan -> "ukoo" / "kabila".\n- life events: was born -> "alizaliwa"; passed away / died -> "alifariki" / "alifariki dunia"; he married -> "alimuoa", she married -> "aliolewa na"; raised -> "alilea"; moved -> "alihamia"; blessing -> "baraka"; memories -> "kumbukumbu"; story -> "hadithi" / "simulizi"; chapter -> "sura"; page -> "ukurasa"; "our family" -> "familia yetu".\n- Use everyday words, short clear sentences and natural word order. If an idea has no good Swahili word, explain it simply instead of inventing a word. Never use a rare or strange word you are not sure about.\n- WRITE AS A NATIVE AUTHOR, NOT AS A TRANSLATOR. Build every sentence the Swahili way (short, clear, with the right subject and tense markers) and join ideas with "na", "kisha", "baadaye", "hivyo", "ndipo". Never keep the shape of an English sentence.\n- KEEP IT PLAIN AND WARM. Drop flowery English phrases and pictures that do not work in Swahili ("the tree grew wider", "bloodlines shaped nations", "carried great destinies", "sacred story", "anchors the beginning") and say the plain fact instead. Never add big claims that the facts do not give.\n- Correct Swahili grammar: noun-class agreement (mtoto mmoja, watoto watatu, kijiji kimoja, vijiji vitatu), tenses (a-li- past, a-na- now, a-ta- future, a-me- done) and the right "wa / cha / la / ya / za / vya".\n- Write people\'s names with normal capitals (Ikungu Ele, Muteleka), never in ALL CAPITALS. Place names and dates stay as they are.\n- Example. English: "Through Ekama Pele the family grew, and he had three children: Muteleka, Bembesile and Nyakasi Ebulo." Good Swahili: "Familia iliendelea kukua kupitia Ekama Pele, aliyepata watoto watatu: Muteleka, Bembesile na Nyakasi Ebulo." Bad, word for word (never write like this): "Kupitia Ekama Pele, mti ulikua mpana zaidi, ukizaa watoto watatu wa msingi."\n',z:"AI is not available right now. Please try again later.",k:"No internet connection. Try again when you are online.",B:'PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".',A:"The AI could not do that just now. Nothing was changed.",y:"The AI could not translate the book. Nothing was changed."}
var x=(function rtii(){var w=A.ar
return{e2:w("aUb"),cq:w("mC"),Q:w("rI"),r:w("bl<n,n>"),c5:w("aWa"),dY:w("aWb"),fH:w("Nf"),de:w("alP"),dN:w("No<G>"),gc:w("ES<G>"),A:w("f0<n?>"),e:w("IN"),B:w("nK"),P:w("ic"),df:w("lM"),k:w("le"),x:w("ay<~>"),Z:w("N<a5k>"),V:w("N<ad>"),C:w("N<rI>"),O:w("N<u>"),c:w("N<Nf>"),b:w("N<alP>"),ac:w("N<f0<n?>>"),I:w("N<nK>"),u:w("N<ic>"),J:w("N<lM>"),_:w("N<le>"),cl:w("N<ay<ag<a7<n,@>>>>"),R:w("N<n3>"),eU:w("N<ag<+(F,F)>>"),ez:w("N<a7<n,aF>>"),gE:w("N<a7<n,n>>"),Y:w("N<a7<n,@>>"),fD:w("N<n8>"),bp:w("N<p1>"),g:w("N<k>"),ar:w("N<av6>"),v:w("N<hd>"),gy:w("N<aaU>"),L:w("N<+(n,n)>"),G:w("N<+(F,F)>"),E:w("N<+(F,~())>"),bd:w("N<+(n,G,P)>"),bF:w("N<+count,id,name(G,n,n)>"),F:w("N<d0>"),s:w("N<n>"),cF:w("N<aw>"),aS:w("N<kv>"),dT:w("N<bbt>"),p:w("N<w>"),h:w("N<fo>"),D:w("N<lX>"),f9:w("N<aAU>"),cC:w("N<biQ>"),fp:w("N<GY>"),M:w("N<Ld>"),gZ:w("N<aJC>"),gA:w("N<agI>"),e4:w("N<agP>"),dE:w("N<aLE>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),d4:w("N<n?>"),eF:w("cA<ai<ah>>"),d:w("ag<nK>"),do:w("ag<ic>"),cg:w("ag<lM>"),ax:w("ag<le>"),fO:w("ag<a7<n,@>>"),cz:w("ag<+(n,n)>"),bC:w("ag<+count,id,name(G,n,n)>"),dy:w("ag<n>"),er:w("ag<aw>"),gk:w("ag<lX>"),j:w("ag<@>"),fK:w("bt<n,n>"),d2:w("bt<n,ag<a7<n,@>>>"),a:w("a7<n,@>"),f:w("a7<@,@>"),gv:w("O<n,IQ>"),cM:w("O<G,n>"),w:w("iL"),g2:w("t5"),bV:w("aqD"),fL:w("cu"),K:w("aF"),dc:w("hd"),fo:w("PS<G>"),fz:w("+(n,n)"),ei:w("+scope,text(n,n)"),bn:w("+games,limit(P,G)"),d9:w("+dx,hidden(F,ag<ic>)"),cs:w("+count,id,name(G,n,n)"),N:w("n"),fT:w("i9<ic>"),ec:w("i9<n>"),gW:w("rr<F>"),X:w("bp<F>"),bW:w("dE"),W:w("b7<n>"),b4:w("b7<G>"),cI:w("jk<n>"),da:w("jk<n?>"),av:w("X<zQ>"),U:w("X<n>"),l:w("w"),gF:w("fo"),fA:w("lX"),cc:w("H0"),bw:w("afd<n?>"),cy:w("Lf"),q:w("lj"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),eK:w("ag<le>?"),m:w("as3?"),cT:w("k?"),h5:w("+(n,n)?"),eo:w("+code,qrPayload,usesRemaining(n,n,G)?"),he:w("+qrPayload,token,usesRemaining(n,n,G)?"),gG:w("+members,trees,viewOnly(G,G,P)?"),az:w("oz?"),T:w("n?"),aD:w("dE?"),o:w("lX?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b8r=new A.bb(B.fR,B.bJ,B.fR,B.bJ)
D.afC=new A.bb(B.fR,B.hV,B.fR,B.hV)
D.b8G=new A.bb(B.kb,B.bJ,B.bJ,B.bJ)
D.b8K=new A.az(B.cW,1.4,B.r,-1)
D.b8R=new A.az(B.ae,1,B.r,-1)
D.ag8=new A.b_(140,1/0,0,1/0)
D.ba5=new A.b_(0,1/0,64,1/0)
D.ba9=new A.b_(0,84,0,1/0)
D.agg=new A.b_(130,1/0,0,1/0)
D.aFj=w([B.ny,B.t4,B.c],x.O)
D.cc3=new A.ab(B.aC,B.aH,B.x,D.aFj,null,null)
D.baR=new A.q(null,null,null,null,null,D.cc3,B.o)
D.dm_=w([B.b3,B.bW],x.O)
D.ce2=new A.ab(B.aY,B.b0,B.x,D.dm_,null,null)
D.bb9=new A.q(null,null,null,null,null,D.ce2,B.o)
D.ZO=new A.u(1,0.0784313725490196,0.0784313725490196,0.16862745098039217,B.q)
D.fD=new A.u(1,0.16470588235294117,0.08235294117647059,0.0392156862745098,B.q)
D.dqk=w([B.dD,D.ZO,D.fD],x.O)
D.cbl=new A.ab(B.aY,B.b0,B.x,D.dqk,null,null)
D.bbT=new A.q(null,null,null,null,null,D.cbl,B.o)
D.fLQ=new A.I(!0,B.bV,null,null,null,null,34,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hlj=new A.D("?",null,D.fLQ,null,null,null,null,null,null,null,null,null)
D.bfH=new A.cw(B.A,null,null,D.hlj,null)
D.Xh=new A.I(!0,null,null,null,null,null,70,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3Y=new A.D("\ud83c\udf33",null,D.Xh,null,null,null,null,null,null,null,null,null)
D.ah1=new A.cw(B.A,null,null,D.h3Y,null)
D.h6A=new A.D("\ud83c\udfc6",null,AC.X0,null,null,null,null,null,null,null,null,null)
D.bfR=new A.cw(B.A,null,null,D.h6A,null)
D.bhF=new A.fn(null,null,null,null,null,E.kk,null,null,null,null)
D.ah2=new A.cw(B.A,null,null,D.bhF,null)
D.kN=new A.u(1,0.984313725490196,0.9529411764705882,0.8784313725490196,B.q)
D.fMp=new A.I(!0,D.kN,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5C=new A.D("No books on the shelf yet.",null,D.fMp,null,null,null,null,null,null,null,null,null)
D.eHA=new A.C(B.nL,D.h5C,null)
D.bg7=new A.cw(B.A,null,null,D.eHA,null)
D.fTo=new A.I(!0,D.fD,null,null,null,null,16,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hmd=new A.D("\ud83d\ude8c  On the road\u2026",null,D.fTo,null,null,null,null,null,null,null,null,null)
D.eIb=new A.C(B.ct,D.hmd,null)
D.bgz=new A.cw(B.A,null,null,D.eIb,null)
D.aZN=new A.D("\ud83e\uddfa",null,D.Xh,null,null,null,null,null,null,null,null,null)
D.bgP=new A.cw(B.A,null,null,D.aZN,null)
D.h8T=new A.D("\ud83c\udfad",null,D.Xh,null,null,null,null,null,null,null,null,null)
D.bh1=new A.cw(B.A,null,null,D.h8T,null)
D.bh2=new A.cw(B.A,null,null,Ad.ZC,null)
D.ahm=new A.u(1,0.8980392156862745,0.39215686274509803,0.3568627450980392,B.q)
D.ahu=new A.u(1,0.08627450980392157,0.18823529411764706,0.12156862745098039,B.q)
D.bjg=new A.u(1,0.058823529411764705,0.1607843137254902,0.13333333333333333,B.q)
D.bjn=new A.u(1,0.16862745098039217,0.08627450980392157,0.03137254901960784,B.q)
D.bjz=new A.u(1,0.16862745098039217,0.14901960784313725,0.34509803921568627,B.q)
D.bjB=new A.u(1,0.7098039215686275,0.40784313725490196,0.22745098039215686,B.q)
D.bjD=new A.u(1,0.2901960784313726,0.22745098039215686,0.16470588235294117,B.q)
D.bjL=new A.u(1,0.47843137254901963,0.22745098039215686,0.09411764705882353,B.q)
D.lA=new A.u(1,0.7058823529411765,0.3254901960784314,0.16470588235294117,B.q)
D.bjP=new A.u(0.6666666666666666,0,0,0.06274509803921569,B.q)
D.bjU=new A.u(1,0.12156862745098039,0.23921568627450981,0.16862745098039217,B.q)
D.bjW=new A.u(1,0.07058823529411765,0.03137254901960784,0.01568627450980392,B.q)
D.bjX=new A.u(1,0.3568627450980392,0.4823529411764706,0.6509803921568628,B.q)
D.lB=new A.u(1,0.1803921568627451,0.6078431372549019,0.30980392156862746,B.q)
D.bkx=new A.u(1,0.12156862745098039,0.2,0.12549019607843137,B.q)
D.C4=new A.u(1,0.47843137254901963,0.2901960784313726,0.1411764705882353,B.q)
D.bkH=new A.u(1,0.8862745098039215,0.7529411764705882,0.4392156862745098,B.q)
D.bl1=new A.u(1,1,0.9568627450980393,0.8235294117647058,B.q)
D.bl5=new A.u(1,1,0.7764705882352941,0.4196078431372549,B.q)
D.bld=new A.u(1,0.16470588235294117,0.35294117647058826,0.22745098039215686,B.q)
D.bll=new A.u(1,0.2901960784313726,0.20784313725490197,0.1568627450980392,B.q)
D.ai8=new A.u(1,0.2901960784313726,0.24705882352941178,0.2901960784313726,B.q)
D.blr=new A.u(1,0.30980392156862746,0.6392156862745098,0.8901960784313725,B.q)
D.a__=new A.u(1,0.5411764705882353,0.48627450980392156,0.4,B.q)
D.aib=new A.u(1,0.10196078431372549,0.0784313725490196,0.19607843137254902,B.q)
D.blC=new A.u(1,0.12941176470588237,0.11764705882352941,0.2901960784313726,B.q)
D.a_1=new A.u(1,0.7490196078431373,0.9019607843137255,1,B.q)
D.blW=new A.u(1,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.ain=new A.u(1,0.12156862745098039,0.07450980392156863,0.043137254901960784,B.q)
D.bml=new A.u(0.13333333333333333,0.7215686274509804,0.6901960784313725,1,B.q)
D.bmA=new A.u(1,0.043137254901960784,0.043137254901960784,0.12549019607843137,B.q)
D.bmZ=new A.u(1,1,0.47843137254901963,0.10196078431372549,B.q)
D.bn9=new A.u(1,0.48627450980392156,0.41568627450980394,0.27450980392156865,B.q)
D.Gx=new A.u(1,0.8509803921568627,0.8235294117647058,0.7529411764705882,B.q)
D.bnC=new A.u(1,0.8980392156862745,0.8627450980392157,0.7843137254901961,B.q)
D.bnF=new A.u(1,0.10196078431372549,0.16470588235294117,0.22745098039215686,B.q)
D.bnJ=new A.u(1,0.23137254901960785,0.13725490196078433,0.0784313725490196,B.q)
D.aiT=new A.u(1,0.47843137254901963,0.35294117647058826,0.1803921568627451,B.q)
D.bo1=new A.u(1,0.1411764705882353,0.10588235294117647,0.24705882352941178,B.q)
D.bo7=new A.u(1,0.5411764705882353,0.35294117647058826,0.16470588235294117,B.q)
D.bod=new A.u(1,0.35294117647058826,0.26666666666666666,0.1411764705882353,B.q)
D.aiX=new A.u(1,0.788235294117647,0.5215686274509804,0.16862745098039217,B.q)
D.bom=new A.u(1,0.2901960784313726,0.2627450980392157,0.3137254901960784,B.q)
D.boP=new A.u(1,0.6039215686274509,0.47843137254901963,0.33725490196078434,B.q)
D.boZ=new A.u(1,0.16470588235294117,0.11372549019607843,0.10588235294117647,B.q)
D.bp0=new A.u(1,0.4196078431372549,0.30980392156862746,0.2,B.q)
D.bp6=new A.u(1,0.22745098039215686,0.16862745098039217,0.3607843137254902,B.q)
D.aje=new A.u(1,0.7215686274509804,0.7372549019607844,0.8470588235294118,B.q)
D.bpN=new A.u(0.3333333333333333,1,0.9529411764705882,0.7686274509803922,B.q)
D.bqL=new A.u(1,0.22745098039215686,0.058823529411764705,0.06274509803921569,B.q)
D.ajP=new A.u(1,0.9137254901960784,0.8470588235294118,0.7058823529411765,B.q)
D.bra=new A.u(1,1,0.6039215686274509,0.12156862745098039,B.q)
D.GL=new A.u(1,0.2901960784313726,0.17254901960784313,0.0784313725490196,B.q)
D.brg=new A.u(1,0.7215686274509804,0.7372549019607844,0.7843137254901961,B.q)
D.brq=new A.u(1,0.16470588235294117,0.17254901960784313,0.41568627450980394,B.q)
D.brt=new A.u(1,0.35294117647058826,0.12156862745098039,0.12156862745098039,B.q)
D.ajT=new A.u(1,0.22745098039215686,0.35294117647058826,0.20392156862745098,B.q)
D.brN=new A.u(1,0.08627450980392157,0.2196078431372549,0.12156862745098039,B.q)
D.brP=new A.u(1,0.09411764705882353,0.08627450980392157,0.2196078431372549,B.q)
D.brS=new A.u(1,0.9607843137254902,0.9411764705882353,0.8784313725490196,B.q)
D.ak0=new A.u(1,0.10196078431372549,0.06274509803921569,0.09411764705882353,B.q)
D.a_N=new A.u(1,0.10196078431372549,0.058823529411764705,0.03137254901960784,B.q)
D.bsh=new A.u(1,0.5411764705882353,0.41568627450980394,0.2196078431372549,B.q)
D.bsB=new A.u(1,1,0.7058823529411765,0.32941176470588235,B.q)
D.bsG=new A.u(1,0.9568627450980393,1,0.6901960784313725,B.q)
D.akd=new A.u(1,1,0.5411764705882353,0.11764705882352941,B.q)
D.bsO=new A.u(1,0.4196078431372549,0.2901960784313726,0.22745098039215686,B.q)
D.a_R=new A.u(1,0.7058823529411765,0.47058823529411764,0.22745098039215686,B.q)
D.btd=new A.u(1,0.4196078431372549,0.35294117647058826,0.22745098039215686,B.q)
D.bte=new A.u(1,0.9098039215686274,0.9333333333333333,0.9607843137254902,B.q)
D.GT=new A.u(1,0.47843137254901963,0.24313725490196078,0.11372549019607843,B.q)
D.bu3=new A.u(1,0.2901960784313726,0.22745098039215686,0.11764705882352941,B.q)
D.buE=new A.u(1,0.1843137254901961,0.36470588235294116,0.22745098039215686,B.q)
D.buL=new A.u(1,1,0.7686274509803922,0.4196078431372549,B.q)
D.buP=new A.u(0,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.qE=new A.u(1,1,0.9529411764705882,0.8627450980392157,B.q)
D.buZ=new A.u(1,0.8980392156862745,0.25882352941176473,0.10588235294117647,B.q)
D.bv2=new A.u(1,0.08235294117647059,0.11372549019607843,0.16862745098039217,B.q)
D.bv9=new A.u(0.4,1,0.9450980392156862,0.7215686274509804,B.q)
D.bvb=new A.u(1,0.4196078431372549,0.2901960784313726,0.16470588235294117,B.q)
D.akZ=new A.u(1,0.7098039215686275,0.396078431372549,0.11372549019607843,B.q)
D.al2=new A.u(1,0.8509803921568627,0.6980392156862745,0.4196078431372549,B.q)
D.H_=new A.u(1,0.5411764705882353,0.35294117647058826,0.2,B.q)
D.a0b=new A.u(0.13333333333333333,0.7215686274509804,0.6039215686274509,0.35294117647058826,B.q)
D.alb=new A.u(1,0.3568627450980392,0.22745098039215686,0.13333333333333333,B.q)
D.bwp=new A.u(1,0.23137254901960785,0.16470588235294117,0.4196078431372549,B.q)
D.bwE=new A.u(1,1,0.6039215686274509,0.1803921568627451,B.q)
D.bx3=new A.u(1,1,0.9411764705882353,0.6274509803921569,B.q)
D.bxc=new A.u(1,0.788235294117647,0.6274509803921569,0.30980392156862746,B.q)
D.alF=new A.u(1,0.8470588235294118,0.796078431372549,0.6901960784313725,B.q)
D.a0m=new A.u(1,0.4196078431372549,0.35294117647058826,0.34509803921568627,B.q)
D.bxp=new A.u(1,0.4196078431372549,0.2901960784313726,0.2196078431372549,B.q)
D.bxE=new A.u(1,0.34509803921568627,0.3764705882352941,0.43137254901960786,B.q)
D.a0s=new A.u(1,0.22745098039215686,0.16470588235294117,0.13333333333333333,B.q)
D.bxZ=new A.u(1,0.8509803921568627,0.7843137254901961,0.6274509803921569,B.q)
D.byd=new A.u(1,0.5450980392156862,0.17254901960784313,0.23137254901960785,B.q)
D.a0w=new A.u(1,0.06666666666666667,0.058823529411764705,0.16470588235294117,B.q)
D.byi=new A.u(1,0.8509803921568627,0.3843137254901961,0.3568627450980392,B.q)
D.alZ=new A.u(1,1,0.9098039215686274,0.6901960784313725,B.q)
D.am0=new A.u(1,0.3568627450980392,0.22745098039215686,0.07058823529411765,B.q)
D.byB=new A.u(1,0.8509803921568627,0.7607843137254902,0.611764705882353,B.q)
D.am7=new A.u(1,0.10196078431372549,0.1411764705882353,0.2,B.q)
D.bz6=new A.u(1,0.9019607843137255,0.8117647058823529,0.6274509803921569,B.q)
D.bza=new A.u(1,0.5411764705882353,0.47843137254901963,0.4,B.q)
D.bzh=new A.u(1,0.8509803921568627,1,0.41568627450980394,B.q)
D.bzq=new A.u(1,0.10196078431372549,0.10196078431372549,0.12156862745098039,B.q)
D.bzy=new A.u(1,0.29411764705882354,0.4196078431372549,0.47843137254901963,B.q)
D.bAb=new A.u(1,0.8980392156862745,0.7529411764705882,0.47843137254901963,B.q)
D.bAJ=new A.u(1,0.9607843137254902,0.8705882352941177,0.7019607843137254,B.q)
D.h_N=new A.D("None \u2014 root ancestor",null,null,null,null,null,null,null,null,null,null,null)
D.bEe=new A.f0(null,D.h_N,B.fJ,null,x.A)
D.h8K=new A.D("None",null,null,null,null,null,null,null,null,null,null,null)
D.bEg=new A.f0(null,D.h8K,B.fJ,null,x.A)
D.bEJ=new A.bh(38e5)
D.bFr=new A.iK(0,10,0,10)
D.bFL=new A.iK(0,4,0,4)
D.bFO=new A.R(0,4,5,0)
D.bG2=new A.R(10,10,14,10)
D.bGc=new A.iK(10,4,10,4)
D.bGl=new A.iK(10,8,10,8)
D.bGm=new A.R(10,8,8,8)
D.bGS=new A.R(12,6,12,2)
D.bH9=new A.R(14,0,14,6)
D.bHd=new A.R(14,10,6,6)
D.bHe=new A.R(14,12,14,0)
D.bHi=new A.R(14,12,14,8)
D.bHl=new A.R(14,12,8,14)
D.bHp=new A.iK(14,14,14,14)
D.ao0=new A.R(14,4,14,14)
D.bHI=new A.R(14,6,14,40)
D.bHL=new A.R(14,8,14,30)
D.bI1=new A.R(16,14,16,18)
D.bI7=new A.R(16,2,16,10)
D.bIi=new A.R(16,6,16,30)
D.bIk=new A.R(16,6,16,8)
D.bIz=new A.R(18,10,18,4)
D.bIB=new A.R(18,12,18,0)
D.bIH=new A.R(18,14,12,4)
D.aoI=new A.R(18,16,18,8)
D.bJ_=new A.R(18,20,18,22)
D.bJ4=new A.R(18,30,18,30)
D.bJl=new A.R(20,10,12,20)
D.bJn=new A.R(20,11,20,11)
D.bJz=new A.R(20,18,16,18)
D.bJA=new A.R(20,18,20,6)
D.bKq=new A.R(24,32,24,28)
D.bKr=new A.R(24,36,24,32)
D.bKu=new A.R(26,26,24,14)
D.bKH=new A.R(2,4,2,8)
D.bKL=new A.R(30,0,30,0)
D.bKW=new A.R(38,22,22,22)
D.apb=new A.R(40,24,24,24)
D.bKZ=new A.iK(40,40,40,40)
D.bL0=new A.R(46,30,30,30)
D.bLt=new A.R(56,40,40,40)
D.bLv=new A.R(1.25,1.25,1.25,1.25)
D.bLw=new A.R(60,0,60,0)
D.bLA=new A.R(6,14,6,16)
D.bLD=new A.R(6,4,12,0)
D.bLH=new A.R(6,6,10,2)
D.bLN=new A.iK(7,3,7,3)
D.bMi=new A.R(5,1.5,5,1.5)
D.bMt=new A.R(6,2.5,6,2.5)
D.hgD=new A.D("Family Games",null,B.jM,null,null,null,null,null,null,null,null,null)
D.fZq=new A.D("Quizzes, stories by the fire and tests made from the people in this tree. Win Family Stars.",null,B.X9,null,null,null,null,null,null,null,null,null)
D.cNq=w([D.hgD,D.fZq],x.p)
D.bBI=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.cNq,null)
D.bMU=new A.bz(1,B.b6,D.bBI,null)
D.hkR=new A.D("Signature",null,B.ob,null,null,null,null,null,null,null,null,null)
D.bMX=new A.bz(1,B.b6,D.hkR,null)
D.hdf=new A.D("MADE BY THE ONE WHO PLANTED THE TREE",null,W.u2,null,null,null,null,null,null,null,null,null)
D.bNt=new A.bz(1,B.b6,D.hdf,null)
D.hhZ=new A.D("Tell the AI what to fix",null,B.dj,null,null,null,null,null,null,null,null,null)
D.bNK=new A.bz(1,B.b6,D.hhZ,null)
D.hjX=new A.D("Worksheets",null,B.aZm,null,null,null,null,null,null,null,null,null)
D.fUj=new A.I(!0,E.ahS,null,null,null,null,13,B.cE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiM=new A.D("Track your project spending",null,D.fUj,null,null,null,null,null,null,null,null,null)
D.dcl=w([D.hjX,B.at,D.hiM],x.p)
D.bBm=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.dcl,null)
D.bNQ=new A.bz(1,B.b6,D.bBm,null)
D.fPd=new A.I(!0,E.kk,null,null,null,null,18,B.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZZ=new A.D("FAMILY LIBRARY",null,D.fPd,null,null,null,null,null,null,null,null,null)
D.bO5=new A.bz(1,B.b6,D.fZZ,null)
D.PT=new C.IN("leather","","",0,"gold",25,"middle","double","leather","",!0,"classic")
D.x1=new C.IO(0,"male")
D.oE=new C.IO(1,"female")
D.zq=new C.IO(2,"unknown")
D.uZ=new C.ana(0,"owner")
D.PU=new C.ana(1,"editor")
D.kV=new C.ana(2,"viewer")
D.arb=new A.Z(61199,"MaterialIcons",!1)
D.bTw=new A.Z(61504,"MaterialIcons",!1)
D.bTx=new A.Z(61505,"MaterialIcons",!1)
D.bTA=new A.Z(61587,"MaterialIcons",!1)
D.bUD=new A.Z(63034,"MaterialIcons",!0)
D.bUV=new A.Z(63153,"MaterialIcons",!1)
D.bVf=new A.Z(63334,"MaterialIcons",!1)
D.bVo=new A.Z(63429,"MaterialIcons",!1)
D.atv=new A.Z(984520,"MaterialIcons",!1)
D.bUa=new A.Z(62776,"MaterialIcons",!1)
D.bXR=new A.ae(D.bUa,26,B.b5,null,null,null)
D.bSr=new A.Z(57648,"MaterialIcons",!1)
D.bYb=new A.ae(D.bSr,14,B.c,null,null,null)
D.bYt=new A.ae(B.a3O,17,null,null,null,null)
D.bYA=new A.ae(B.Qp,null,B.bW,null,null,null)
D.bZ_=new A.ae(E.a43,null,null,null,null,null)
D.bZ2=new A.ae(B.j4,18,E.kk,null,null,null)
D.a3N=new A.Z(62044,"MaterialIcons",!1)
D.bZ8=new A.ae(D.a3N,null,B.b3,null,null,null)
D.bZf=new A.ae(B.zE,18,B.c,null,null,null)
D.bZW=new A.ae(B.e7,16,null,null,null,null)
D.c_3=new A.ae(D.a3N,32,B.b3,null,null,null)
D.c_m=new A.ae(E.arc,18,B.cW,null,null,null)
D.c0q=new A.ae(B.Ii,22,B.aA,null,null,null)
D.c0E=new A.ae(B.e7,22,B.b5,null,null,null)
D.c0R=new A.ae(A0.a3T,22,B.c,null,null,null)
D.c0X=new A.ae(B.v6,52,B.c,null,null,null)
D.c15=new A.ae(B.Ii,30,B.aA,null,null,null)
D.c1o=new A.ae(B.Ie,null,B.c,null,null,null)
D.aua=new A.ae(B.vg,22,B.c,null,null,null)
D.c1x=new A.ae(B.e7,17,null,null,null,null)
D.c1V=new A.ae(B.zS,26,B.cW,null,null,null)
D.c2F=new A.ae(B.a4b,16,null,null,null,null)
D.c3p=new A.ae(B.v6,24,B.c,null,null,null)
D.c3v=new A.ae(B.Qn,20,B.Em,null,null,null)
D.c3A=new A.ae(B.I6,null,B.bW,null,null,null)
D.c3I=new A.ae(B.j4,18,B.c,null,null,null)
D.c5a=new A.ae(B.ey,16,B.ae,null,null,null)
D.c5l=new A.ae(D.a3N,20,B.b3,null,null,null)
D.auA=new A.ae(B.fW,20,null,null,null,null)
D.c5U=new A.ae(B.cF,18,D.kN,null,null,null)
D.c6a=new A.ae(B.zR,28,B.c,null,null,null)
D.c6l=new A.ae(B.Qc,null,B.iE,null,null,null)
D.c6F=new A.ae(B.zR,24,B.c,null,null,null)
D.c73=new A.ae(B.v6,null,B.b3,null,null,null)
D.c74=new A.ae(B.lJ,20,B.cW,null,null,null)
D.c7n=new A.ae(B.a3O,16,null,null,null,null)
D.c8P=new A.ej(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B.jx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.f3,!0,null,null,null,null)
D.avj=new C.a7w(10,null)
D.c9k=new C.a7w(12,null)
D.c9l=new C.a7w(14,null)
D.duO=w([B.bs,B.b3,B.fs,B.b5],x.O)
D.cat=new A.ab(B.aC,B.aH,B.x,D.duO,null,null)
D.btO=new A.u(1,0.5411764705882353,0.35294117647058826,0.16862745098039217,B.q)
D.bAi=new A.u(1,0.23137254901960785,0.13725490196078433,0.07058823529411765,B.q)
D.d8s=w([D.btO,D.bAi],x.O)
D.caG=new A.ab(B.aY,B.b0,B.x,D.d8s,null,null)
D.do9=w([B.fF,B.hJ,B.fs],x.O)
D.caM=new A.ab(B.aC,B.aH,B.x,D.do9,null,null)
D.akR=new A.u(1,0.16470588235294117,0.09019607843137255,0.047058823529411764,B.q)
D.bjY=new A.u(1,0.08627450980392157,0.043137254901960784,0.0196078431372549,B.q)
D.daV=w([D.akR,D.bjY],x.O)
D.cbm=new A.ab(B.aY,B.b0,B.x,D.daV,null,null)
D.bnT=new A.u(1,0.2901960784313726,0.16470588235294117,0.08235294117647059,B.q)
D.aEB=w([D.bnT,D.akR],x.O)
D.cbA=new A.ab(B.aC,B.aH,B.x,D.aEB,null,null)
D.aju=new A.u(1,0.6039215686274509,0.3176470588235294,0.1568627450980392,B.q)
D.bqD=new A.u(1,0.35294117647058826,0.16470588235294117,0.07058823529411765,B.q)
D.dnb=w([D.aju,D.bqD],x.O)
D.cce=new A.ab(B.a5,B.a9,B.x,D.dnb,null,null)
D.dCA=w([B.bA,B.nx],x.O)
D.ccg=new A.ab(B.aY,B.b0,B.x,D.dCA,null,null)
D.btJ=new A.u(1,0.9137254901960784,0.8509803921568627,0.7019607843137254,B.q)
D.dDz=w([D.btJ,D.kN,D.kN,I.Ot],x.O)
D.dGu=w([0,0.07,0.9,1],x.n)
D.ccJ=new A.ab(B.a5,B.a9,B.x,D.dDz,D.dGu,null)
D.ccQ=new A.ab(B.aC,B.aH,B.x,B.aG2,null,null)
D.d5S=w([B.ax,D.lA],x.O)
D.ccR=new A.ab(B.a5,B.a9,B.x,D.d5S,null,null)
D.dC7=w([B.b5,B.b3,B.bW],x.O)
D.cdP=new A.ab(B.aC,B.aH,B.x,D.dC7,null,null)
D.ci8=w([10,20,30],x.t)
D.cs7=w([-1,-0.4,0.3,1],x.n)
D.czE=w([B.bs,B.b5,B.fF],x.O)
D.czM=w([B.bj,B.ax,B.kO],x.O)
D.czP=w(["\xd7","\xf7","100","0","\u221e","%"],x.s)
D.cAy=w([30,140,262,360],x.n)
D.brZ=new A.u(1,0.07058823529411765,0.20784313725490197,0.1803921568627451,B.q)
D.cG8=w([D.brZ,E.ako],x.O)
D.eC8=new A.k(1,2)
D.fxr=new A.d0(B.ba,D.eC8,3)
D.aBp=w([D.fxr],x.F)
D.cNI=w([B.hf,B.cl,B.fL],x.O)
D.cQA=w([B.bQ,B.bx,B.bu],x.O)
D.bOW=new C.v_("classic","Classic leather","Gold-edged brown leather",D.aEB,E.kk,E.kk,"\u2766",B.K,!0,!1,!1,!1)
D.bj0=new A.u(1,0.23137254901960785,0.12156862745098039,0.054901960784313725,B.q)
D.byX=new A.u(1,0.10980392156862745,0.058823529411764705,0.027450980392156862,B.q)
D.dee=w([D.bj0,D.byX],x.O)
D.akq=new A.u(1,0.9490196078431372,0.8235294117647058,0.47843137254901963,B.q)
D.bOR=new C.v_("ornate","Ornate gold","Double gold border and flourishes",D.dee,D.akq,D.akq,"\u2726",B.K,!0,!0,!0,!1)
D.bnn=new A.u(1,0.9647058823529412,0.9137254901960784,0.7843137254901961,B.q)
D.buw=new A.u(1,0.9019607843137255,0.8274509803921568,0.6392156862745098,B.q)
D.d4x=w([D.bnn,D.buw],x.O)
D.bOQ=new C.v_("parchment","Parchment","Old paper with dark ink",D.d4x,D.GT,L.j1,"\u2767",B.K,!0,!1,!1,!0)
D.ahw=new A.u(1,0.984313725490196,0.9686274509803922,0.9333333333333333,B.q)
D.bx0=new A.u(1,0.9450980392156862,0.9176470588235294,0.8588235294117647,B.q)
D.dA4=w([D.ahw,D.bx0],x.O)
D.brn=new A.u(1,0.6039215686274509,0.5607843137254902,0.47058823529411764,B.q)
D.bwj=new A.u(1,0.16862745098039217,0.16862745098039217,0.16862745098039217,B.q)
D.bOT=new C.v_("minimal","Clean paper","Plain and elegant, like a printed book",D.dA4,D.brn,D.bwj,"",B.K,!0,!0,!1,!0)
D.bOV=new C.v_("midnight","Midnight","Deep blue with silver stars",K.aEV,B.cI,B.cn,"\u2727",B.K,!0,!0,!1,!1)
D.bOP=new C.v_("emerald","Emerald library","Green cloth, title on the left",O.aBQ,E.kk,B.h0,"\u25c6",B.aP,!0,!1,!1,!1)
D.bxy=new A.u(1,0.24705882352941178,0.0392156862745098,0.0392156862745098,B.q)
D.dxZ=w([B.eF,D.bxy],x.O)
D.bsN=new A.u(1,0.9411764705882353,0.6588235294117647,0.7215686274509804,B.q)
D.bu8=new A.u(1,0.9882352941176471,0.9058823529411765,0.9254901960784314,B.q)
D.bOU=new C.v_("rose","Rose vintage","Burgundy with rose-gold lettering",D.dxZ,D.bsN,D.bu8,"\u2740",B.K,!0,!1,!0,!1)
D.dDa=w([B.cq,F.mX],x.O)
D.bOS=new C.v_("modern","Modern","Dark, bold, left-aligned",D.dDa,B.aI,B.c,"",B.aP,!1,!0,!1,!1)
D.a61=w([D.bOW,D.bOR,D.bOQ,D.bOT,D.bOV,D.bOP,D.bOU,D.bOS],A.ar("N<v_>"))
D.cTB=w(["Nairobi","Lagos","Accra","Kampala","Dar es Salaam","Kigali","Addis Ababa","Dakar"],x.s)
D.dCX=w(["I am because we are","Good morning","Big river","Come and eat"],x.s)
D.bP6=new C.lM('What does "Ubuntu" mean?',D.dCX,0,"Ubuntu means a person is a person through other people.","Listen, children. Ubuntu is an old word: I am because we are. Nobody grows alone.","culture",20)
D.d6E=w(["Bibi","Babu","Dada","Kaka"],x.s)
D.bP9=new C.lM("In Swahili, what do we call a grandmother?",D.d6E,0,"Bibi is grandmother. Babu is grandfather.","Your grandmother is Bibi, and your grandfather is Babu. Say it with respect.","culture",20)
D.d6v=w(["Babu","Mama","Baba","Dada"],x.s)
D.bP4=new C.lM("In Swahili, what do we call a grandfather?",D.d6v,0,"Babu is grandfather.","Babu is the grandfather, the one who keeps the old stories.","culture",20)
D.d8_=w(["Dada","Kaka","Bibi","Mtoto"],x.s)
D.bP8=new C.lM("What is a sister called in Swahili?",D.d8_,0,"Dada is sister. Kaka is brother.","A sister is Dada and a brother is Kaka. Brothers and sisters carry each other.","culture",20)
D.ddC=w(["Kaka","Dada","Babu","Mzee"],x.s)
D.bP5=new C.lM("What is a brother called in Swahili?",D.ddC,0,"Kaka is brother.","A brother is Kaka. Look after your Kaka and your Dada.","culture",20)
D.d6u=w(["Baba","Mama","Bibi","Kaka"],x.s)
D.bPg=new C.lM("Which word means father in Swahili?",D.d6u,0,"Baba is father and Mama is mother.","Baba is father and Mama is mother. They are the roots of the home.","culture",20)
D.dEc=w(["Unity is strength","Rain is coming","The market is open","The night is long"],x.s)
D.bPf=new C.lM('"Umoja ni nguvu" means...',D.dEc,0,"Together we are strong.","Umoja ni nguvu: unity is strength. One stick breaks, but a bundle of sticks does not.","culture",20)
D.dAO=w(["Little by little fills the measure","Big rivers need bridges","Cows love green grass","Fire needs wood"],x.s)
D.bPh=new C.lM('"Haba na haba hujaza kibaba" teaches us...',D.dAO,0,"Small steps add up to great things.","Haba na haba hujaza kibaba: little by little fills the measure. Patience builds a family.","culture",20)
D.db3=w(["Everyone helps to raise the children","Villages must be big","Children build houses","Only parents teach"],x.s)
D.bPe=new C.lM('The African saying "It takes a village to raise a child" means...',D.db3,0,"Aunts, uncles, elders and neighbours all help.","It takes a whole village to raise a child. Aunties, uncles, elders and neighbours all teach.","culture",20)
D.dEv=w(["The elders","The market","The river","The drum"],x.s)
D.bPa=new C.lM("Who is the traditional keeper of the family stories?",D.dEv,0,"Elders hold the memory of the family.","The elders are a library that walks. When an elder is gone, a library burns, so we listen while we can.","culture",20)
D.cXV=w(["To share stories and wisdom","To race each other","To hide from the sun","To count cows"],x.s)
D.bP7=new C.lM("Why do families sit round the fire at night?",D.cXV,0,"The fire is where the old teach the young.","At night we sit round the fire. The flames are warm, and the stories are warmer.","culture",20)
D.dDc=w(["Let us all pull together","A kind of fish","A long road","A rain dance"],x.s)
D.bPc=new C.lM('What does "Harambee" mean?',D.dDc,0,"Harambee: everyone pulls together.","Harambee! It means let us all pull together, like many hands on one rope.","culture",20)
D.dgS=w(["An elder","A baby","A market","A cow"],x.s)
D.bPb=new C.lM('"Mzee" is a respectful word for...',D.dgS,0,"We honour our Mzee.","Mzee is how we greet an elder with honour. We bow our heads and listen.","culture",20)
D.dxO=w(["Respect for an elder","Hunger","Sleepiness","A race"],x.s)
D.bPd=new C.lM('What does "Shikamoo" show?',D.dxO,0,"Children greet elders with Shikamoo, and the elder answers Marahaba.","Shikamoo is how a child greets an elder, and the elder says Marahaba. Respect travels both ways.","culture",20)
D.aBL=w([D.bP6,D.bP9,D.bP4,D.bP8,D.bP5,D.bPg,D.bPf,D.bPh,D.bPe,D.bPa,D.bP7,D.bPc,D.bPb,D.bPd],x.J)
D.d1m=w([90,360],x.n)
D.d44=w([B.bW,B.bm],x.O)
D.btx=new A.u(1,0.9372549019607843,0.9647058823529412,0.9372549019607843,B.q)
D.d4N=w([D.ahw,D.btx],x.O)
D.d5A=w([-1,-0.3,0.4,1],x.n)
D.d6A=w([0,0.45,0.72,0.92,1],x.n)
D.bnh=new A.u(1,0.054901960784313725,0.10196078431372549,0.09019607843137255,B.q)
D.d6Y=w([D.bnh,B.by],x.O)
D.bkX=new A.u(1,0.4196078431372549,0.1803921568627451,0.37254901960784315,B.q)
D.amj=new A.u(1,0.8784313725490196,0.5411764705882353,0.27058823529411763,B.q)
D.d7D=w([B.dD,D.bkX,D.amj],x.O)
D.d8N=w([B.bd,B.fC,B.pn],x.O)
D.bnW=new A.u(1,0.23137254901960785,0.16862745098039217,0.20392156862745098,B.q)
D.bwb=new A.u(1,0.22745098039215686,0.1568627450980392,0.1411764705882353,B.q)
D.bkB=new A.u(1,0.1411764705882353,0.09019607843137255,0.0784313725490196,B.q)
D.d8T=w([D.bnW,D.bwb,D.bkB],x.O)
D.d9f=w(["Rewrite the whole book in natural, professional Swahili","Correct the spelling in the whole book",'Change the word "tree" to the right Swahili word',"Use simple words everyone understands","Make every page a little shorter"],x.s)
D.d9o=w(["Really, Babu?","Eh! I did not know that.","Tell us more!","Wow...","Mmm, I see.","Ooh, that is a good one."],x.s)
D.hQp=new C.aeR(78,424,48,44,56)
D.hQn=new C.aeR(214,396,34,34,42)
D.hQo=new C.aeR(442,452,56,50,64)
D.aCK=w([D.hQp,D.hQn,D.hQo],A.ar("N<aeR>"))
D.d9Z=w(["Farmer","Teacher","Nurse","Driver","Builder","Trader","Doctor","Tailor"],x.s)
D.bjR=new A.u(1,0.4196078431372549,0.19607843137254902,0.08627450980392157,B.q)
D.bpM=new A.u(1,0.2901960784313726,0.13333333333333333,0.06274509803921569,B.q)
D.dGq=w([D.aju,D.bjR,D.bpM],x.O)
D.bOX=new C.v0("leather","Leather",D.dGq,"vintage")
D.di0=w([B.dc,B.GK,Ap.a_h],x.O)
D.bP3=new C.v0("midnight","Midnight",D.di0,"starry")
D.d8O=w([B.eQ,B.eq,B.lC],x.O)
D.bP2=new C.v0("forest","Forest",D.d8O,"story")
D.dIH=w([B.eG,B.eF,B.kl],x.O)
D.bP_=new C.v0("burgundy","Burgundy",D.dIH,"royal")
D.cQ4=w([B.ax,B.mR,B.no],x.O)
D.bP0=new C.v0("royal","Royal",D.cQ4,"royal")
D.dbC=w([B.bx,B.cq,F.mX],x.O)
D.bOY=new C.v0("charcoal","Charcoal",D.dbC,"geo")
D.dGA=w([B.ci,B.e3,B.yO],x.O)
D.bP1=new C.v0("sunset","Sunset",D.dGA,"sunset")
D.dHm=w([B.fC,B.yR,B.a_l],x.O)
D.bOZ=new C.v0("ocean","Ocean",D.dHm,"band")
D.Aj=w([D.bOX,D.bP3,D.bP2,D.bP_,D.bP0,D.bOY,D.bP1,D.bOZ],A.ar("N<v0>"))
D.dc8=w(["classic","ornate","parchment","minimal","midnight","emerald","rose","modern"],x.s)
D.dcO=w([B.ao,B.aM,B.a_],x.O)
D.del=w([B.eF,B.eq,B.dc,B.jr,B.wF,B.cW,B.jV,B.cT,B.df],x.O)
D.dem=w(["Make the cover dark blue with silver letters","Put the title at the top and make it bigger","Use a star sky and a heart picture","Add our family name under the title"],x.s)
D.fxs=new A.d0(B.dL,B.dV,8)
D.dex=w([D.fxs],x.F)
D.dfN=w([B.cc,B.e3,B.kj],x.O)
D.blO=new A.u(1,0.0196078431372549,0.03137254901960784,0.12156862745098039,B.q)
D.bq3=new A.u(1,0.22745098039215686,0.16470588235294117,0.3843137254901961,B.q)
D.buq=new A.u(1,0.5411764705882353,0.2901960784313726,0.3686274509803922,B.q)
D.dg3=w([D.blO,G.akX,D.bq3,D.buq,D.amj],x.O)
D.dgn=w(["each","pcs","boxes","bags","hours","days","sq ft","gallons","lbs","ft","other"],x.s)
D.dgE=w(["Yes! \ud83c\udf89","Hongera!","We did it!","Eeh, well done!"],x.s)
D.bjc=new A.u(1,0.8509803921568627,0.6431372549019608,0.2549019607843137,B.q)
D.bpm=new A.u(1,0.5411764705882353,0.35294117647058826,0.11764705882352941,B.q)
D.dhd=w([D.bjc,D.aiX,D.bpm],x.O)
D.dhW=w([B.cc,B.hK],x.O)
D.di1=w([G.nr,B.ie,G.ahG,B.cV],x.O)
D.djF=w([B.cV,G.nr,B.ie,D.lB,B.cV],x.O)
D.dko=w([B.aW,B.Cm,B.yG],x.O)
D.f_0=new A.y(-0.65,0.6)
D.fcw=new A.y(-0.2,0.95)
D.fdP=new A.y(0.25,0.95)
D.f2B=new A.y(0.7,0.6)
D.feq=new A.y(1,0.1)
D.dlf=w([AD.W_,D.f_0,D.fcw,D.fdP,D.f2B,D.feq],x.G)
D.bsi=new A.u(1,0.5411764705882353,0.35294117647058826,0.2823529411764706,B.q)
D.byP=new A.u(1,0.4196078431372549,0.25098039215686274,0.20392156862745098,B.q)
D.bmQ=new A.u(1,0.24705882352941178,0.1450980392156863,0.18823529411764706,B.q)
D.dlm=w([D.bsi,D.byP,D.bmQ],x.O)
D.dls=w([B.bO,B.c7,B.dN,B.aW],x.O)
D.dm0=w([B.i0,B.ci,B.wC],x.O)
D.dmq=w(["kahoot","fire","catch","plant","who","journey","lineup","school"],x.s)
D.dmD=w([B.fF,B.cW],x.O)
D.btS=new A.u(1,0.1411764705882353,0.2980392156862745,0.21176470588235294,B.q)
D.dn6=w([D.btS,D.ahu],x.O)
D.dni=w([B.cS,B.fE,B.fM],x.O)
D.dnu=w([B.aI,B.bm,B.dc],x.O)
D.do6=w([B.em,B.dm,B.eq],x.O)
D.dou=w([B.dS,B.dc,B.GK],x.O)
D.doy=w([B.bv,B.mO,B.df],x.O)
D.doQ=w(["\ud83e\udd47","\ud83e\udd48","\ud83e\udd49"],x.s)
D.bt2=new A.u(1,0.6352941176470588,0.4745098039215686,0.24313725490196078,B.q)
D.br5=new A.u(1,0.27450980392156865,0.20392156862745098,0.12156862745098039,B.q)
D.dpc=w([D.bt2,D.aiT,D.br5],x.O)
D.dq3=w(["7","3","+","42","\u03c0","\u2211"],x.s)
D.drc=w([1,0,7,6,3,2],x.t)
D.a72=w(["leather","linen","plain","stars","rays"],x.s)
D.dro=w([0.5,2,3.6],x.n)
D.drZ=w(["Pole, child. Listen again:","Do not worry. Even elders learn twice:","Eh, so close! Remember:"],x.s)
D.bX4=new A.Z(983781,"MaterialIcons",!1)
D.aEf=w([B.Qp,B.hA,B.kW,B.ij,F.atB,B.Iu,B.r_,D.bX4,K.atg,B.DA,B.r4,B.n0],A.ar("N<Z>"))
D.a76=w(["double","single","corners","none"],x.s)
D.bOM=new C.zQ("Little Seed","\ud83c\udf31",0)
D.bOO=new C.zQ("Young Listener","\ud83d\udc42",40)
D.bON=new C.zQ("Storyteller","\ud83e\ude98",120)
D.bOL=new C.zQ("Village Pride","\ud83c\udfe1",300)
D.bOJ=new C.zQ("Keeper of Roots","\ud83c\udf33",700)
D.bOK=new C.zQ("Elder of the Fire","\ud83d\udd25",1500)
D.aEh=w([D.bOM,D.bOO,D.bON,D.bOL,D.bOJ,D.bOK],A.ar("N<zQ>"))
D.dtf=w([B.cR,B.bq,B.cT],x.O)
D.dtw=w([],x.C)
D.E7=w([],x.u)
D.aOy=new A.k(225,528)
D.f0I=new A.y(D.aOy,1)
D.eCU=new A.k(350,548)
D.f7n=new A.y(D.eCU,0.95)
D.aOs=new A.k(158,656)
D.f7g=new A.y(D.aOs,1.12)
D.eDG=new A.k(92,544)
D.eX7=new A.y(D.eDG,0.93)
D.eCX=new A.k(398,614)
D.f2Z=new A.y(D.eCX,1.04)
D.eCL=new A.k(318,662)
D.eSh=new A.y(D.eCL,1.1)
D.a7f=w([D.f0I,D.f7n,D.f7g,D.eX7,D.f2Z,D.eSh],A.ar("N<+(k,F)>"))
D.dvJ=w(["Vizuri sana! That is very good.","Hongera! Congratulations, my child.","Safi! You listened well.","Asante, child. The fire is proud of you."],x.s)
D.dwi=w(["\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe","\ud83d\udc69\ud83c\udfff","\ud83d\udc69\ud83c\udffd","\ud83d\udc69\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb3","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb3","\ud83e\uddd5","\ud83d\udc69\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc69\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dxs=w([B.cV,G.nr,B.ie,D.lB,B.cV,B.ie],x.O)
D.dyU=w([B.av,B.fE,B.jr],x.O)
D.dzi=w([-17,17],x.n)
D.dzD=w([-70,58],x.n)
D.dzF=w([-70,-30,20],x.n)
D.dAL=w([B.bv,B.mO,B.a0n],x.O)
D.dB2=w(["\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe","\ud83d\udc68\ud83c\udfff","\ud83d\udc68\ud83c\udffd","\ud83e\uddd4\u200d\u2642\ufe0f","\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc68\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dXQ=new C.mi("construction","Construction","Jobsite & builds",B.r3)
D.dXX=new C.mi("house","Home Build","Houses & rooms",B.xd)
D.dXN=new C.mi("grocery","Grocery","Store & pantry",B.a4D)
D.dXM=new C.mi("calculator","Calculations","Math & estimates",O.arQ)
D.dXV=new C.mi("lumber","Materials","Lumber & supplies",B.Ir)
D.dXJ=new C.mi("kitchen","Kitchen","Remodel & meals",A8.QS)
D.bX0=new A.Z(983756,"MaterialIcons",!1)
D.dXO=new C.mi("landscape","Landscaping","Yard & garden",D.bX0)
D.dXI=new C.mi("plumbing","Plumbing","Pipes & water",B.pS)
D.dXY=new C.mi("electrical","Electrical","Wiring & power",B.hy)
D.dXG=new C.mi("store","Retail Shop","Daily business",B.k2)
D.dXH=new C.mi("paint_remodel","Paint & Remodel","Colors & walls",A8.QN)
D.bWl=new A.Z(983311,"MaterialIcons",!1)
D.dXU=new C.mi("roofing","Roofing","Roofs & exteriors",D.bWl)
D.bXe=new A.Z(983986,"MaterialIcons",!1)
D.dXF=new C.mi("warehouse","Warehouse","Storage & stock",D.bXe)
D.dXS=new C.mi("vehicles","Vehicles","Fleet & transport",B.Dw)
D.bUc=new A.Z(62785,"MaterialIcons",!1)
D.dXL=new C.mi("farm","Farm","Crops & livestock",D.bUc)
D.dXK=new C.mi("restaurant","Restaurant","Food & catering",B.ve)
D.dXR=new C.mi("tools","Tools","Workshop gear",B.Ds)
D.dXW=new C.mi("wallet","Cash & Wallet","Quick spending",B.lJ)
D.dXT=new C.mi("concrete","Concrete","Foundation work",F.ash)
D.dXP=new C.mi("blueprint","Blueprint","Plans & design",Az.arK)
D.a7G=w([D.dXQ,D.dXX,D.dXN,D.dXM,D.dXV,D.dXJ,D.dXO,D.dXI,D.dXY,D.dXG,D.dXH,D.dXU,D.dXF,D.dXS,D.dXL,D.dXK,D.dXR,D.dXW,D.dXT,D.dXP],A.ar("N<mi>"))
D.dBJ=w([B.bt,B.bq],x.O)
D.dCB=w([B.jd,B.po,B.e1],x.O)
D.ajI=new A.u(1,0.8862745098039215,0.10588235294117647,0.23529411764705882,B.q)
D.akJ=new A.u(1,0.07450980392156863,0.40784313725490196,0.807843137254902,B.q)
D.brs=new A.u(1,0.8470588235294118,0.6196078431372549,0,B.q)
D.biH=new A.u(1,0.14901960784313725,0.5372549019607843,0.047058823529411764,B.q)
D.aFr=w([D.ajI,D.akJ,D.brs,D.biH],x.O)
D.dDQ=w(["Oooh!","Pole!","Eh, so close!"],x.s)
D.a7P=w(["top","middle","bottom"],x.s)
D.dFv=w([B.cu,B.bm,B.dc],x.O)
D.aFJ=w(["\u25b2","\u25c6","\u25cf","\u25a0"],x.s)
D.bcm=new A.ad(0,B.I,B.ba,B.J,14)
D.aFN=w([D.bcm],x.V)
D.bqj=new A.u(1,0.22745098039215686,0.18823529411764706,0.25098039215686274,B.q)
D.dGi=w([D.ai8,D.a0m,D.bqj],x.O)
D.dGj=w([B.be,B.dm,B.eq],x.O)
D.eCu=new A.k(24,-8)
D.eDc=new A.k(48,0)
D.eCq=new A.k(24,6)
D.dI8=w([B.J,D.eCu,D.eDc,D.eCq],x.g)
D.dIA=w(["Rewrite this page in natural, professional Swahili","Correct the spelling","Rewrite this page in simpler words","Add a paragraph about the family farm","Make this page shorter"],x.s)
D.eyW={top:0,middle:1,bottom:2}
D.dLZ=new A.bl(D.eyW,["Top","Middle","Bottom"],x.r)
D.eyr={double:0,single:1,corners:2,none:3}
D.dM4=new A.bl(D.eyr,["Double line","One line","Corners","None"],x.r)
D.ezI={leather:0,linen:1,plain:2,stars:3,rays:4}
D.dNK=new A.bl(D.ezI,["Leather","Linen","Smooth","Stars","Light rays"],x.r)
D.dNW=new A.bl(B.hT,[],A.ar("bl<G,+(n,n)>"))
D.eyM={gold:0,silver:1,rose:2,white:3,copper:4,black:5}
D.El=new A.bl(D.eyM,[4293444714,4293257195,4293961912,4294967295,4292905548,4279310375],A.ar("bl<n,G>"))
D.dSe=new H.Or(32,null)
D.dSf=new H.Or(40,null)
D.dSg=new H.Or(46,null)
D.aO1=new C.auU(null)
D.eBl=new A.k(0,40)
D.eBm=new A.k(0,412)
D.eBp=new A.k(0,900)
D.eBy=new A.k(0,-34)
D.eBz=new A.k(0,-46)
D.eBB=new A.k(0,-74)
D.eBE=new A.k(100,300)
D.eBF=new A.k(10,14)
D.eBI=new A.k(10,-10)
D.eBN=new A.k(10,-46)
D.eBO=new A.k(10,-58)
D.eBP=new A.k(116,442)
D.eBR=new A.k(11,-1)
D.eBS=new A.k(11,-10)
D.eBT=new A.k(11,-21)
D.aOn=new A.k(11,-60)
D.eC_=new A.k(14,-2)
D.eC0=new A.k(150,520)
D.aa3=new A.k(150,592)
D.eC3=new A.k(15,-15)
D.eC4=new A.k(16,-1)
D.eC7=new A.k(190,444)
D.eCa=new A.k(1,5)
D.eCi=new A.k(21,-78)
D.eCj=new A.k(222,615)
D.Kw=new A.k(225,300)
D.aa5=new A.k(225,574)
D.eCt=new A.k(24,-52)
D.eCv=new A.k(250,210)
D.eCG=new A.k(2,-56)
D.aOC=new A.k(300,0)
D.eCH=new A.k(300,440)
D.eCK=new A.k(318,476)
D.eCN=new A.k(324,144)
D.aa8=new A.k(332,150)
D.eCP=new A.k(335,585)
D.eCQ=new A.k(338,140)
D.eCR=new A.k(340,158)
D.eCT=new A.k(34,-60)
D.EP=new A.k(36,-24)
D.eCV=new A.k(372,470)
D.eCW=new A.k(390,455)
D.eD4=new A.k(42,468)
D.eD5=new A.k(431,510)
D.eD6=new A.k(431,520)
D.eD7=new A.k(45,-92)
D.eD8=new A.k(46,20)
D.eD9=new A.k(46,-92)
D.eDa=new A.k(46,-94)
D.eDb=new A.k(47,-4)
D.eDd=new A.k(48,-4)
D.eDk=new A.k(4,-26)
D.eDs=new A.k(60,455)
D.eDB=new A.k(8,14)
D.eDF=new A.k(8,-76)
D.eDH=new A.k(95,575)
D.eDI=new A.k(98,-24)
D.eDK=new A.k(9,-2)
D.eDL=new A.k(9,-58)
D.aOL=new A.k(9,-79)
D.eDM=new A.k(9,-9)
D.eEr=new A.k(16.5,8)
D.eEt=new A.k(3.2,0)
D.eEu=new A.k(-16.5,8)
D.eEB=new A.k(16.5,2)
D.eEE=new A.k(-3.2,0)
D.eEM=new A.k(9.5,6)
D.eEP=new A.k(-10,14)
D.eEQ=new A.k(-10,-12)
D.eER=new A.k(-10,-58)
D.eET=new A.k(-11,-10)
D.eEV=new A.k(-11,-60)
D.eEW=new A.k(-12,-14)
D.eEX=new A.k(-12,-16)
D.eF1=new A.k(-14,-2)
D.eF4=new A.k(-15,-15)
D.eF5=new A.k(-15,-3)
D.eF7=new A.k(-16,-1)
D.eFn=new A.k(-24,-52)
D.eFw=new A.k(-2,-34)
D.eFx=new A.k(-2,-38)
D.eFz=new A.k(-30,-100)
D.aab=new A.k(-36,-24)
D.eFK=new A.k(-4,-26)
D.eFM=new A.k(-4,-6)
D.eFV=new A.k(-8,-3)
D.eFW=new A.k(-8,-48)
D.eFZ=new A.k(-9,-2)
D.eG0=new A.k(-9,-58)
D.eG1=new A.k(-9,-79)
D.eG2=new A.k(-9,-9)
D.eG5=new A.k(-9.5,6)
D.eGj=new A.k(-16.5,2)
D.h6i=new A.D("Write a new book",null,B.hq,null,B.K,null,null,null,null,null,null,null)
D.eGS=new A.C(B.lj,D.h6i,null)
D.hkq=new A.D("Tap to go on",null,B.vX,null,null,null,null,null,null,null,null,null)
D.eHf=new A.C(B.kT,D.hkq,null)
D.atK=new A.ae(B.i3,18,B.c,null,null,null)
D.h_l=new A.D("Add",null,B.lU,null,null,null,null,null,null,null,null,null)
D.dlH=w([D.atK,B.p4,D.h_l],x.p)
D.fuv=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dlH,null)
D.eHi=new A.C(B.nI,D.fuv,null)
D.eHk=new A.C(E.anv,Ad.ZC,null)
D.fU3=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2v=new A.D("New Project",null,D.fU3,null,null,null,null,null,null,null,null,null)
D.dqu=w([D.atK,B.aa,D.h2v],x.p)
D.fux=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dqu,null)
D.eHz=new A.C(B.hx,D.fux,null)
D.h53=new A.D("Choose your header",null,A4.vW,null,null,null,null,null,null,null,null,null)
D.eHW=new A.C(B.ih,D.h53,null)
D.bhU=new A.fn(2.2,null,null,null,null,B.cW,null,null,null,null)
D.fAg=new A.a6(22,22,D.bhU,null)
D.bg2=new A.cw(B.A,null,null,D.fAg,null)
D.eI0=new A.C(E.ant,D.bg2,null)
D.bHz=new A.R(14,2,14,6)
D.hix=new A.D("The top of your book. Tap a design to see it.",null,X.rw,null,null,null,null,null,null,null,null,null)
D.eI1=new A.C(D.bHz,D.hix,null)
D.h4b=new A.D("\ud83c\udfc6 A new record!",null,B.ha,null,null,null,null,null,null,null,null,null)
D.eI3=new A.C(B.kT,D.h4b,null)
D.eJE=new A.j4(1,0.9098039215686274,0.9607843137254902,0.9137254901960784)
D.eJI=new A.j4(1,0.8784313725490196,0.8784313725490196,0.8784313725490196)
D.aPs=new A.j4(1,0.9607843137254902,0.48627450980392156,0)
D.KE=new A.j4(1,0.8274509803921568,0.1843137254901961,0.1843137254901961)
D.AU=new A.j4(1,0.1803921568627451,0.49019607843137253,0.19607843137254902)
D.eJO=new A.j4(1,0.12941176470588237,0.12941176470588237,0.12941176470588237)
D.hSB=new C.bkx(null)
D.bCu=new A.mX(D.hSB,null,B.aw,null,null)
D.aT7=new A.cS(0,0,0,0,null,null,D.bCu,null)
D.h_n=new A.D("\ud83c\udfc5",null,B.acw,null,null,null,null,null,null,null,null,null)
D.eOd=new A.cS(null,0,-34,null,null,null,D.h_n,null)
D.eWL=new A.y("E","Sit by the fire again")
D.f1z=new A.y("C","Good Learner")
D.f5c=new A.y("D","Still Growing")
D.fa7=new A.y(-42,42)
D.fby=new A.y("B","Faithful Listener")
D.fdR=new A.y("A","Keeper of the Family")
D.fhi=new A.aR(-17,0.7,0)
D.fhU=new A.aR(-8,0.95,1.3)
D.fj3=new A.aR(18,0.65,5.2)
D.fj5=new A.aR(0,1.15,2.6)
D.fjp=new A.aR(9,0.9,3.9)
D.flo=new A.aY([0,0,1,1])
D.aUI=new A.a0(0,0,520,160)
D.frx=new A.a0(10,612,440,618)
D.fry=new A.a0(10,612,440,628)
D.frB=new A.a0(14,-64,34,-12)
D.frE=new A.a0(300,336,350,348)
D.ab5=new A.a0(30,96,420,346)
D.frF=new A.a0(30,-9,46,1)
D.frG=new A.a0(4,2,11,14)
D.frI=new A.a0(-8,-12.5,8,-7)
D.frJ=new A.a0(-16.5,-21,16.5,1)
D.frK=new A.a0(60,342,88,348)
D.W0=new A.a0(66,-66,94,-36)
D.frL=new A.a0(6,8,10,14)
D.frO=new A.a0(95,343,115,348)
D.frP=new A.a0(-6.5,-74,6.5,-58)
D.frX=new A.a0(-100,-74,100,-12)
D.frY=new A.a0(-10,8,-6,14)
D.frZ=new A.a0(-11,2,-4,14)
D.fs_=new A.a0(-11,-70,11,-56)
D.fs6=new A.a0(-13,-24,13,-4)
D.fsd=new A.a0(-15,-21,15,0)
D.fsg=new A.a0(-16,-21,16,1)
D.fsh=new A.a0(-16,-21,16,2)
D.fsk=new A.a0(-16,-26,16,-6)
D.fsr=new A.a0(-230,-26,230,26)
D.fsQ=new A.a0(-38,-26,12,-6)
D.fsT=new A.a0(-3,-70,3,-63)
D.fsU=new A.a0(-44,-22,44,0)
D.fsW=new A.a0(-46,-9,-30,1)
D.aUM=new A.a0(-80,-190,80,20)
D.ft2=new A.a0(-8,-26,40,-6)
D.ft3=new A.a0(-98,-80,92,-75)
D.ft4=new A.a0(-9,-15,9,-9)
D.hi4=new A.D("Let the AI write it from your tree",null,B.ke,null,B.K,null,null,null,null,null,null,null)
D.bPS=new A.cZ(1,B.c8,D.hi4,null)
D.dhV=w([E.Rk,B.aa,D.bPS],x.p)
D.fu8=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dhV,null)
D.h__=new A.D("Save member",null,B.cm,null,null,null,null,null,null,null,null,null)
D.dzl=w([D.auA,B.aa,D.h__],x.p)
D.fuj=new A.c1(B.aK,B.bb,B.j,B.m,null,B.p,null,0,D.dzl,null)
D.c0K=new A.ae(B.jD,14,B.b5,null,null,null)
D.fNL=new A.I(!0,B.b5,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2W=new A.D("Cashier",null,D.fNL,null,null,null,null,null,null,null,null,null)
D.dr1=w([D.c0K,B.b9,D.h2W],x.p)
D.fun=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dr1,null)
D.h_0=new A.D("Transfer & settings",null,B.dj,null,null,null,null,null,null,null,null,null)
D.bNA=new A.bz(1,B.b6,D.h_0,null)
D.d89=w([D.aua,B.ar,D.bNA],x.p)
D.fuo=new A.c1(B.aK,B.e,B.j,B.m,null,B.p,null,0,D.d89,null)
D.fyZ=new A.au(16,40)
D.fz3=new A.au(22,64)
D.fz9=new A.au(280,88)
D.fzW=new A.a6(30,null,null,null)
D.bhJ=new A.fn(2.5,null,null,null,null,B.b3,null,null,null,null)
D.fAj=new A.a6(22,22,D.bhJ,null)
D.fZ6=new A.D("The teacher is writing\u2026",null,B.Bf,null,null,null,null,null,null,null,null,null)
D.bh8=new A.cw(B.A,null,null,D.fZ6,null)
D.hMr=new A.b7("w",x.W)
D.fAm=new A.a6(null,56,D.bh8,D.hMr)
D.fB8=new A.is(5,8,8,1,null)
D.fBg=new A.is(2,12,12,1.05,null)
D.h2B=new A.D("Please enter a family tree name.",null,null,null,null,null,null,null,null,null,null,null)
D.fC_=new A.b3(D.h2B,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2R=new A.D("Your shelf is full: six books is the most. Remove one to write another.",null,null,null,null,null,null,null,null,null,null,null)
D.aX5=new A.b3(D.h2R,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.haX=new A.D("Could not save project on this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fCt=new A.b3(D.haX,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hls=new A.D("All projects cleared",null,null,null,null,null,null,null,null,null,null,null)
D.fCy=new A.b3(D.hls,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h51=new A.D("Syncing family trees with the database\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.fCG=new A.b3(D.h51,null,null,null,null,null,null,null,null,null,null,null,null,B.fO,!1,null,null,null,B.t,null)
D.hiI=new A.D("Your new book is on the shelf.",null,null,null,null,null,null,null,null,null,null,null)
D.aXa=new A.b3(D.hiI,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5_=new A.D("Give the game a name and write at least 2 complete questions (a question, two or more answers, and the right one chosen).",null,null,null,null,null,null,null,null,null,null,null)
D.fD5=new A.b3(D.h5_,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h_C=new A.D("Choose male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fD7=new A.b3(D.h_C,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h8A=new A.D("You can make two games at most. Delete one to make another.",null,null,null,null,null,null,null,null,null,null,null)
D.fDd=new A.b3(D.h8A,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hma=new A.D("Saved to QR Code Generator \u2192 Saved (NGMY Family Tree).",null,null,null,null,null,null,null,null,null,null,null)
D.fDU=new A.b3(D.hma,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hh4=new A.D("Project saved, but the photo could not be stored. Try choosing the photo again.",null,null,null,null,null,null,null,null,null,null,null)
D.fEh=new A.b3(D.hh4,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hlw=new A.D("Choose whether this person is male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fEk=new A.b3(D.hlw,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hcx=new A.D("Could not save imported project to this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fEm=new A.b3(D.hcx,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h6T=new A.D("Please enter a project name.",null,null,null,null,null,null,null,null,null,null,null)
D.fEn=new A.b3(D.h6T,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h6U=new A.D("Could not read that project QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fFn=new A.b3(D.h6U,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2D=new A.D("Enter a name and an amount greater than 0.",null,null,null,null,null,null,null,null,null,null,null)
D.fFE=new A.b3(D.h2D,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4F=new A.D("Could not open that file.",null,null,null,null,null,null,null,null,null,null,null)
D.fFY=new A.b3(D.h4F,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hc0=new A.D("Enter a name.",null,null,null,null,null,null,null,null,null,null,null)
D.fGe=new A.b3(D.hc0,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h7F=new A.D("Enter an amount greater than zero.",null,null,null,null,null,null,null,null,null,null,null)
D.fGf=new A.b3(D.h7F,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fSP=new A.I(!0,B.bG,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHP=new A.eT("\u2665",null,null,B.d3,null,null,null,null,null,null,D.fSP)
D.fQ1=new A.I(!0,B.aQ,null,null,null,null,28,B.Q,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI1=new A.eT("Today: how well do you know the family?",null,null,B.d3,null,null,null,null,null,null,D.fQ1)
D.fIg=new A.I(!0,B.qs,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJn=new A.I(!0,D.kN,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJK=new A.I(!0,D.kN,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJO=new A.I(!0,B.cV,null,null,null,null,17,B.u,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJW=new A.I(!0,D.fD,null,null,null,null,15,B.Q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fK5=new A.I(!0,D.fD,null,null,null,null,13,B.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKq=new A.tl(!0,B.tP,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKE=new A.I(!0,B.cV,null,null,null,null,10.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKI=new A.I(!0,D.kN,null,null,null,null,18,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKJ=new A.I(!0,B.cV,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKO=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKR=new A.I(!0,B.cV,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLp=new A.I(!0,B.b5,null,null,null,null,26,B.u,null,-0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLq=new A.I(!0,B.ae,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLs=new A.I(!0,B.aQ,null,null,null,null,15.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLS=new A.I(!0,B.c,null,null,null,null,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYo=new A.I(!0,B.aR,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYp=new A.I(!0,D.lA,null,null,null,null,12.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMi=new A.I(!0,B.cV,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acA=new A.tl(!0,B.Vy,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.WW=new A.I(!0,B.cV,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMs=new A.I(!0,B.a_,null,null,null,null,12.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMx=new A.I(!0,D.fD,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMZ=new A.I(!0,B.c,null,null,null,null,20,B.u,null,0.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fO3=new A.I(!0,D.fD,null,null,null,null,13,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYz=new A.I(!0,D.fD,null,null,null,null,14.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOn=new A.I(!0,B.ae,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOz=new A.I(!0,D.fD,null,null,null,null,null,B.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOB=new A.I(!0,null,null,null,null,null,8,B.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOH=new A.I(!0,L.j1,null,null,null,null,16.5,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYD=new A.I(!0,D.fD,null,null,null,null,14.5,B.Q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPD=new A.I(!0,D.fD,null,null,null,null,13,B.u,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPV=new A.I(!0,D.fD,null,null,null,null,22,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPX=new A.I(!0,B.a_,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPZ=new A.I(!0,B.cV,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQm=new A.I(!0,B.c,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,Aa.Jr,null,null,null)
D.aYT=new A.I(!0,D.fD,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQL=new A.I(!0,B.a_,null,null,null,null,17,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fR6=new A.I(!0,B.iE,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRv=new A.I(!0,B.bW,null,null,null,null,8,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRA=new A.I(!0,B.bA,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRM=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRP=new A.I(!0,D.fD,null,null,null,null,17,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRX=new A.I(!0,D.GT,null,null,null,null,40,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fS7=new A.I(!0,B.b5,null,null,null,null,13,B.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSu=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSC=new A.I(!0,B.ae,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.Ag,null,null,null)
D.fSZ=new A.I(!0,B.cV,null,null,null,null,130,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fT6=new A.I(!0,B.cW,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTi=new A.I(!0,D.lB,null,null,null,null,13,B.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZg=new A.I(!0,D.fD,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.LV=new A.I(!0,B.cV,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZi=new A.I(!0,B.cV,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.Ag,null,null,null)
D.fTB=new A.I(!0,B.bW,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTF=new A.I(!0,G.nr,null,null,null,null,84,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fU1=new A.I(!0,B.b5,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUi=new A.I(!0,D.fD,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUF=new A.I(!0,B.c,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fV3=new A.I(!0,D.fD,null,null,null,null,22,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVz=new A.I(!0,D.fD,null,null,null,null,18,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVE=new A.I(!0,B.ao,null,null,null,null,11.5,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVO=new A.I(!0,B.c,null,null,null,null,28,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ad3=new A.I(!0,B.ao,null,null,null,null,12,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ad7=new A.I(!0,D.lA,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXu=new A.I(!0,B.c,null,null,null,null,8.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXN=new A.I(!0,B.aQ,null,null,null,null,27,B.Q,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXT=new A.I(!0,L.j1,null,null,null,null,23,B.u,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXZ=new A.I(!0,L.j1,null,null,null,null,21,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYq=new A.D("Time:",null,B.hW,null,null,null,null,null,null,null,null,null)
D.fYM=new A.D("\ud83c\udfae",null,K.acT,null,null,null,null,null,null,null,null,null)
D.fYN=new A.D("Themes",null,B.rv,null,null,null,null,null,null,null,null,null)
D.fZe=new A.D("\ud83c\udfb2",null,B.y1,null,null,null,null,null,null,null,null,null)
D.fZi=new A.D("Delete this game?",null,B.ke,null,null,null,null,null,null,null,null,null)
D.fZp=new A.D("Add Item",null,B.cm,null,null,null,null,null,null,null,null,null)
D.fOi=new A.I(!0,B.a_,null,null,null,null,22,B.F,null,-0.3,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZP=new A.D("Debt receipt",null,D.fOi,null,B.K,null,null,null,null,null,null,null)
D.aZv=new A.I(!0,B.ao,null,null,null,null,11,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_7=new A.D("Person who owes",null,D.aZv,null,null,null,null,null,null,null,null,null)
D.h05=new A.D("Notes",null,B.acI,null,null,null,null,null,null,null,null,null)
D.h0z=new A.D("New Tree",null,null,null,null,null,null,null,null,null,null,null)
D.fNf=new A.I(!0,B.c,null,null,null,null,11,B.F,null,0.25,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0B=new A.D("Share",null,D.fNf,null,null,null,null,null,null,null,null,null)
D.h1x=new A.D("Move your family trees",null,I.ad0,null,null,null,null,null,null,null,null,null)
D.h2b=new A.D("Save invites",null,null,null,null,null,null,null,null,null,null,null)
D.h2Q=new A.D("The cover design",null,null,null,null,null,null,null,null,null,null,null)
D.h3e=new A.D("SAVE",null,D.LV,null,null,null,null,null,null,null,null,null)
D.h3R=new A.D("The round button is the right answer.",null,X.xZ,null,null,null,null,null,null,null,null,null)
D.h4a=new A.D("Remove this book?",null,B.ha,null,null,null,null,null,null,null,null,null)
D.fTZ=new A.I(!0,B.cV,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.Ag,null,null,null)
D.h4K=new A.D("Fireside Stories",null,D.fTZ,null,null,null,null,null,null,null,null,null)
D.aZV=new A.D("Download",null,B.cm,null,null,null,null,null,null,null,null,null)
D.h5o=new A.D("What should the AI do?",null,B.dj,null,null,null,null,null,null,null,null,null)
D.fMS=new A.I(!0,D.lA,null,null,null,null,13,B.u,null,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5D=new A.D("REPORT CARD",null,D.fMS,null,null,null,null,null,null,null,null,null)
D.h6p=new A.D("Calabash Catch",null,B.ad_,null,null,null,null,null,null,null,null,null)
D.h6P=new A.D("Take photo",null,null,null,null,null,null,null,null,null,null,null)
D.h7d=new A.D("\ud83c\udfe1",null,B.Fi,null,null,null,null,null,null,null,null,null)
D.h7T=new A.D("Ribbon bookmark",null,B.jN,null,null,null,null,null,null,null,null,null)
D.fVy=new A.I(!0,B.b5,null,null,null,null,15,B.u,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h8k=new A.D("NGMY.ORG",null,D.fVy,null,B.K,null,null,null,null,null,null,null)
D.h9y=new A.D("Scan family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.fRQ=new A.I(!0,B.c,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hah=new A.D("Hold steady \u2014 worksheet QR scans instantly when in frame.",null,D.fRQ,null,B.K,null,null,null,null,null,null,null)
D.hbp=new A.D("Delete",null,B.WQ,null,null,null,null,null,null,null,null,null)
D.hbq=new A.D("Scan project QR",null,null,null,null,null,null,null,null,null,null,null)
D.hby=new A.D("Thumbnail",null,B.rv,null,null,null,null,null,null,null,null,null)
D.hc5=new A.D("Save the cover",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hca=new A.D("A question appears, and gourds with the answers fall from the baobab. Slide the basket and catch the RIGHT one. Three lives.",null,B.Bl,null,B.K,null,null,null,null,null,null,null)
D.hcy=new A.D("Your photos",null,B.rv,null,null,null,null,null,null,null,null,null)
D.hcP=new A.D("Create Project",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hda=new A.D("\u2b50 stars",null,Aw.LO,null,null,null,null,null,null,null,null,null)
D.hdo=new A.D("Design your cover",null,A4.vW,null,null,null,null,null,null,null,null,null)
D.hdt=new A.D("Gallery",null,null,null,null,null,null,null,null,null,null,null)
D.hdw=new A.D("PICTURE",null,N.w2,null,null,null,null,null,null,null,null,null)
D.hdy=new A.D("\ud83c\udfaf",null,D.Xh,null,null,null,null,null,null,null,null,null)
D.hdU=new A.D("Paid",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hdW=new A.D("You can undo it right after.",null,X.xZ,null,null,null,null,null,null,null,null,null)
D.hes=new A.D("Print",null,B.w_,null,null,null,null,null,null,null,null,null)
D.heQ=new A.D("Amount owed",null,D.aZv,null,null,null,null,null,null,null,null,null)
D.hf5=new A.D("Got it",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hfE=new A.D("The whole book",null,null,null,null,null,null,null,null,null,null,null)
D.hfH=new A.D("Add to budget",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hg5=new A.D("Debtor signature",null,B.acI,null,null,null,null,null,null,null,null,null)
D.hgi=new A.D("Change icon",null,B.acH,null,null,null,null,null,null,null,null,null)
D.hh5=new A.D("MADE BY THE SYSTEM, FROM YOUR TREE",null,W.u2,null,null,null,null,null,null,null,null,null)
D.hhv=new A.D("Family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hhB=new A.D("Write a Kahoot-style game for your family. Everyone who opens this tree can play it. You can make 2 games at most.",null,B.Xf,null,null,null,null,null,null,null,null,null)
D.hhW=new A.D("Download",null,B.w_,null,null,null,null,null,null,null,null,null)
D.hhX=new A.D("The person who planted this tree has not made a game yet.",null,Ar.y0,null,null,null,null,null,null,null,null,null)
D.hi0=new A.D("Change",null,B.rv,null,null,null,null,null,null,null,null,null)
D.hiO=new A.D("Clear all",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hiS=new A.D("WHAT SHOULD IT CHANGE?",null,N.w2,null,null,null,null,null,null,null,null,null)
D.hjp=new A.D("COLOUR",null,N.w2,null,null,null,null,null,null,null,null,null)
D.hjD=new A.D("Do it",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hjH=new A.D("Create Tree",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hjS=new A.D("Give me another clue",null,D.LV,null,null,null,null,null,null,null,null,null)
D.hkL=new A.D("Create Family Tree",null,B.fd,null,null,null,null,null,null,null,null,null)
D.hkV=new A.D("THE TEACHER EXPLAINS THESE",null,W.u2,null,null,null,null,null,null,null,null,null)
D.fIf=new A.I(!0,E.kk,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hl0=new A.D("Write the first page myself",null,D.fIf,null,null,null,null,null,null,null,null,null)
D.hlz=new A.D("Use this header",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hlG=new A.D("Create Project",null,E.aZa,null,null,null,null,null,null,null,null,null)
D.hLl=new A.b7("family-member-listen",x.W)
D.hNW=new C.adt(1,"header")
D.aea=new C.adt(2,"projects")
D.hNX=new C.adt(3,"cashier")
D.aeb=new C.adt(4,"familyTree")
D.i2n=new C.cI9(0,"start")
D.i2o=new C.cIa(0,"start")
D.hO9=new C.a_o(null)
D.hPb=new C.a_Y(null)
D.dNT=new A.bl(B.hT,[],A.ar("bl<n,H0>"))
D.dtn=w([],x.dE)
D.dto=w([],x.M)
D.hPP=new C.bhJ(D.dNT,D.dtn,D.dto,0,0,null,null)
D.b3q=new C.a0O(0,"intro")
D.b3r=new C.a0O(1,"countdown")
D.aen=new C.a0O(2,"ask")
D.Yc=new C.a0O(3,"reveal")
D.b3s=new C.a0O(4,"end")
D.hSD=new C.tu(F.H2,D.lB,B.cV,F.m2,5,!1,!1,!1,0,null)
D.hSF=new C.tu(F.H2,B.eG,B.cV,B.bN,2,!0,!0,!1,2,B.cV)
D.hSH=new C.tu(B.qF,B.cW,B.cV,F.m2,2,!0,!1,!1,2,B.av)
D.hSI=new C.tu(F.H2,B.dS,B.cV,F.m2,5,!1,!1,!1,1,null)
D.hSL=new C.tu(F.a0C,D.akJ,B.cV,F.m2,4,!0,!1,!0,0,null)
D.b3v=new C.tu(F.a0C,B.e3,B.cV,F.m2,3,!0,!1,!0,2,null)
D.b3w=new C.tu(F.t6,D.lB,B.c,F.m2,0,!1,!1,!0,0,null)
D.b3x=new C.tu(B.qF,B.ax,B.cV,B.bN,2,!0,!0,!1,2,B.e3)
D.b3y=new C.tu(B.qF,G.nr,B.ie,F.m2,5,!1,!1,!0,3,null)
D.hSP=new C.tu(B.qF,B.e3,B.cV,F.m2,0,!0,!1,!1,0,B.ax)
D.b3z=new C.tu(F.H2,B.eG,B.cV,B.bN,1,!1,!0,!1,1,null)
D.b3A=new C.tu(F.Gz,B.av,B.ax,F.m2,4,!0,!1,!0,2,null)
D.hSR=new C.tu(F.t6,B.av,B.eG,F.m2,3,!0,!1,!1,0,null)
D.hST=new C.tu(B.qF,B.dS,B.cV,B.bN,1,!1,!0,!1,1,null)
D.hSU=new C.tu(F.Gz,D.ajI,B.c,F.m2,5,!1,!1,!0,0,null)
D.hTy=new C.a1m(null)
D.i2w=new C.agR(0,"still")
D.Yz=new C.agR(1,"walk")
D.b4m=new C.agR(2,"pound")
D.b4n=new C.agR(3,"drum")
D.hYW=new C.a2E(0,"greet")
D.b4o=new C.a2E(1,"teach")
D.aeH=new C.a2E(2,"ask")
D.hYX=new C.a2E(3,"feedback")
D.b4p=new C.a2E(4,"end")
D.YH=new C.a2X(0,"intro")
D.YI=new C.a2X(1,"asking")
D.BB=new C.a2X(2,"reacting")
D.aeR=new C.a2X(3,"driving")
D.aeS=new C.a2X(4,"arrived")
D.af_=new C.aMs(0,"projects")
D.b4P=new C.aMs(1,"cashier")
D.i01=new C.aMs(2,"familyTree")})()};
(a=>{a["sAGaITsGnsPxe/nVQNGaGtK5fYc="]=a.current})($__dart_deferred_initializers__);