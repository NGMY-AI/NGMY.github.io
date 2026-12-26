((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ag,Q,A1,Ah,R,A2,U,Ai,Aj,Ak,Al,Am,V,An,M,Ao,L,A3,W,H,E,A4,Ap,X,Aq,Y,Ar,As,At,Au,S,A5,Av,N,A6,A7,A8,Z,A9,A_,Aw,Ax,Aa,Ab,Ay,G,Ac,Ad,Az,AA,AB,O,AC,AD,P,F,AE,K,Ae,I,AF,A0,Af,T,AG,C={
bGL(b2,b3,b4){var w=0,v=A.j(x.cz),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bGL=A.e(function(b5,b6){if(b5===1)return A.f(b6,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uI(null,""),$async$bGL)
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
f.push(A.J(["title",a0.a,"body",a0.b],q,q))}a1=m+j+"\nReply with JSON only, with exactly "+g+' pages in the same order: {"pages":[{"title":"...","body":"..."}]}\nPages:\n'+B.S.au(f,null)+"\n"
a2=null
a3=0
case 7:if(!(a3<2&&a2==null)){w=8
break}w=10
return A.b(A.qT(t,a1,B.hR,"book",E.H7),$async$bGL)
case 10:a4=b6
l=a4.a
a5=a4.b
if(a5==null){w=9
break}a6=H.RY(a5)
if(a6!=null&&o.b(a6.h(0,"pages"))&&J.aa(o.a(a6.h(0,"pages")))>=h.length)a2=o.a(a6.h(0,"pages"))
case 9:++a3
w=7
break
case 8:if(a2==null)throw A.V(l!=null&&A.HH(l)?y.k:y.y)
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
r.push(q==null?b3[a7]:q)}if(B.a.q(b4,"Swahili")){u=H.a4u(r,b2)
w=1
break}b2.$2("Done",1)
u=r
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGL,v)},
aiO(b7,b8,b9,c0,c1,c2,c3){var w=0,v=A.j(x.bV),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$aiO=A.e(function(c4,c5){if(c4===1)return A.f(c5,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uI(null,""),$async$aiO)
case 3:b6=c5
if(B.a.i(b6).length===0)throw A.V(y.z)
t=A.nf(b6)
s=x.S
r=A.cF(c1,0,A.ds(4,"count",s),A.U(c1).c)
q=H.SC(new A.O(r,new C.fRe(),r.$ti.k("O<ak.E,m>")).aJ(0," "))
r=q==="sw"
if(!r){p=A.af("swahili|kiswahili",!1,!1,!1,!1)
o=p.b.test(b8)}else o=!0
if(r)r="The book is written in Swahili: keep it in Swahili unless they ask for another language."
else r=q==="en"?"The book is written in English: keep it in English unless they ask for another language.":"Keep the language the book is already written in unless they ask for another."
n=r+(o?y.q:"")
m=new C.fRd(t)
w=c2==="cover"?4:5
break
case 4:b9.$2("Designing the cover\u2026",0.3)
w=6
return A.b(m.$1('You design the cover of a family book. The person asked: """'+b8+'"""\nCurrent cover settings: '+B.S.au(b7,null)+"\nAllowed values: style one of "+B.d.aJ(c3,", ")+"; emblem a number 0 to 11 (0 family tree, 1 heart, 2 home, 3 star, 4 people, 5 flower, 6 open book, 7 castle, 8 church, 9 paw, 10 leaf, 11 trophy); titleSize 18 to 36; position top, middle or bottom; frame double, single, corners or none; texture leather, linen, plain, stars or rays; foil gold, silver, rose, white, copper or black; ribbon true or false.\nAlso allowed: title and subtitle (the words on the cover) and author (a name line). Change ONLY what they asked for; leave the other settings out.\n"+n+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","cover":{...only the settings you change...}}\n'),$async$aiO)
case 6:l=c5
k=H.RY(l==null?"":l)
if(k==null)throw A.V("The AI could not design the cover just now. Nothing was changed.")
s=k.h(0,"message")
s=A.v(s==null?"I updated the cover.":s)
r=x.f
u=new C.aqu(s,D.dMu,r.b(k.h(0,"cover"))?A.a4(r.a(k.h(0,"cover")),x.N,x.z):null)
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
return A.b(m.$1(f+B.S.au(a2,null)+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","pages":[{"index":0,"title":"...","body":"..."}]}\nInclude ONLY the pages you changed, each with its full new text. If nothing needs changing in these pages, use "pages":[].\n'),$async$aiO)
case 10:l=c5
k=l==null?null:H.RY(l)
if(k==null)throw A.V(y.A)
if(a0.length===0){a2=k.h(0,"message")
a2=B.a.i(A.v(a2==null?"":a2)).length!==0}else a2=!1
if(a2)a0=B.a.i(A.v(k.h(0,"message")))
a8=k.h(0,"pages")
if(s.b(a8))for(a2=J.cJ(a8,d),a5=J.aJ(a2.a),a2=a2.$ti,a7=new A.jw(a5,a2.k("jw<1>")),a2=a2.c;a7.A();){a9=a2.a(a5.gN(a5))
b0=J.a2(a9)
b1=A.aT(b0.h(a9,"index"))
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
p=A.ct(new A.ba(h,s),new C.fRf(),s.k("K.E"),p)
p=H.SC(A.pZ(p,3,A.a0(p).k("K.E")).aJ(0," "))==="sw"
s=p}else s=!1
w=s?11:12
break
case 11:s=h.$ti.k("cx<1>")
b4=A.A(new A.cx(h,s),s.k("K.E"))
s=A.a([],x.L)
for(r=b4.length,a6=0;a6<b4.length;b4.length===r||(0,A.H)(b4),++a6){p=h.h(0,b4[a6])
p.toString
s.push(p)}w=13
return A.b(H.a4u(s,b9),$async$aiO)
case 13:b5=c5
for(s=J.a2(b5),i=0;i<b4.length;++i)h.n(0,b4[i],s.h(b5,i))
case 12:b9.$2("Done",1)
if(a0.length===0){s=h.a
if(s===0)s="I looked, and nothing needed changing."
else{r=s===1?"page":"pages"
r="Done. I updated "+s+" "+r+"."
s=r}}else s=a0
u=new C.aqu(s,h,null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$aiO,v)},
hKd(d,e,f){return A.cp(null,B.w.j(0.65),!1,null,new C.h0H(e,f),d,null,!0,!0,x.g2)},
aqu:function aqu(d,e,f){this.a=d
this.b=e
this.c=f},
fRe:function fRe(){},
fRd:function fRd(d){this.a=d},
fRf:function fRf(){},
h0H:function h0H(d,e){this.a=d
this.b=e},
bEx(b1){var w=0,v=A.j(x.aD),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$bEx=A.e(function(b2,b3){if(b2===1)return A.f(b3,v)
for(;;)switch(w){case 0:if(!B.d.aS(b1,new C.fDq())){u=null
w=1
break}t=B.d.cD(b1,new C.fDr())
s=$.T()
r=new A.px(new A.p8())
q=A.we(r,D.aU5)
p=A.L()
p.r=B.c.gp(0)
q.aG(D.aU5,p)
o=A.L()
o.r=B.a_.gp(0)
o.c=3.6
o.b=B.ab
o.d=B.bF
o.e=B.dL
n=new C.fDw(t)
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
a3=new A.aH(s.r,B.ai,null,null,p)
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
a3=new A.aH(s.r,B.ai,null,null,p)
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
return A.b(r.nD().w1(520,160),$async$bEx)
case 4:w=3
return A.b(b3.hu(B.h7),$async$bEx)
case 3:b0=b3
u=b0==null?null:J.eO(B.dH.gaT(b0))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bEx,v)},
fOJ(d){return C.ipy(d)},
ipy(d){var w=0,v=A.j(x.bW),u,t,s,r,q,p,o,n
var $async$fOJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=d.bkb()
n=d.x!=null&&d.Ap(null).length===0
if(d.x!=null)t=n?D.AM:D.Ko
else t=d.gV8()?D.Ko:D.aOQ
w=3
return A.b(C.bEx(d.ax),$async$fOJ)
case 3:s=f
p.a=null
if(s!=null)p.a=A.apd(s)
r=A.a6g(null,"NGMY Cashier","Payment receipt \u2014 "+d.b)
p.b=p.c=null
q=d.x
if(q==null){p.c="Not paid yet"
p.b=D.aOQ}else{p.c=C.xs(q,!0)
p.b=n?D.AM:D.Ko}r.a4U(A.hbd(new C.fOL(p,d,new C.fOM(),t,n,o),null,D.bJI,B.vI))
u=r.jA(0)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fOJ,v)},
fW7(d){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$fW7=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(C.fOJ(d),$async$fW7)
case 3:t=f
s=B.a.i(d.b)
r=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
q=A.aE(s,r,"_")
if(q.length>40)q=B.a.aw(q,0,40)
u=Au.HG(t,"ngmy_cashier_receipt_"+(q.length===0?d.a:q)+".pdf",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fW7,v)},
fDq:function fDq(){},
fDr:function fDr(){},
fDw:function fDw(d){this.a=d},
fOM:function fOM(){},
fOL:function fOL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fOK:function fOK(){},
h1a(d,e){var w=0,v=A.j(x.H)
var $async$h1a=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,B.w.j(0.55),!0,null,new C.h1e(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h1a)
case 2:return A.h(null,v)}})
return A.i($async$h1a,v)},
bHb(d,e,f,g){return C.ixP(d,e,f,g)},
ixP(d,e,f,g){var w=0,v=A.j(x.H),u,t,s,r
var $async$bHb=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:r=null
try{t=B.a.q(e,",")?B.d.gak(e.split(",")):e
r=B.cN.aM(t)}catch(q){r=null}if(r==null||r.length===0){d.L(x.q).f.T(D.fEf)
w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.h16(g,r,f),d,null,!0,!0,x.H),$async$bHb)
case 3:case 1:return A.h(u,v)}})
return A.i($async$bHb,v)},
h1f(d,e){var w=0,v=A.j(x.H)
var $async$h1f=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,null,!0,null,new C.h1i(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h1f)
case 2:return A.h(null,v)}})
return A.i($async$h1f,v)},
b0C:function b0C(d,e){this.c=d
this.a=e},
c9I:function c9I(){},
bdN:function bdN(d,e){this.b=d
this.a=e},
h1e:function h1e(d,e){this.a=d
this.b=e},
h1b:function h1b(d){this.a=d},
h1c:function h1c(d,e,f){this.a=d
this.b=e
this.c=f},
h1d:function h1d(d,e){this.a=d
this.b=e},
h16:function h16(d,e,f){this.a=d
this.b=e
this.c=f},
h14:function h14(d){this.a=d},
h15:function h15(d,e,f){this.a=d
this.b=e
this.c=f},
h1i:function h1i(d,e){this.a=d
this.b=e},
h1g:function h1g(d){this.a=d},
h1h:function h1h(d,e,f){this.a=d
this.b=e
this.c=f},
fIu(d,e){var w=0,v=A.j(x.y),u,t
var $async$fIu=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3Y(d),$async$fIu)
case 3:t=g
J.mS(t,new C.fIv(e))
u=A.ajs(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fIu,v)},
fIv:function fIv(d){this.a=d},
aqH:function aqH(d,e,f){this.c=d
this.d=e
this.a=f},
aFj:function aFj(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dQh:function dQh(d,e){this.a=d
this.b=e},
dQ2:function dQ2(d,e){this.a=d
this.b=e},
dQ5:function dQ5(d,e,f){this.a=d
this.b=e
this.c=f},
dQ4:function dQ4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dQ3:function dQ3(d,e){this.a=d
this.b=e},
dQ6:function dQ6(d,e){this.a=d
this.b=e},
dQ0:function dQ0(){},
dQ1:function dQ1(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dQ_:function dQ_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dPL:function dPL(d){this.a=d},
dPM:function dPM(d,e,f){this.a=d
this.b=e
this.c=f},
dPN:function dPN(d,e){this.a=d
this.b=e},
dPK:function dPK(d){this.a=d},
dPS:function dPS(d,e){this.a=d
this.b=e},
dPJ:function dPJ(d){this.a=d},
dPT:function dPT(d,e,f){this.a=d
this.b=e
this.c=f},
dPU:function dPU(d,e,f){this.a=d
this.b=e
this.c=f},
dPI:function dPI(d,e){this.a=d
this.b=e},
dPV:function dPV(d,e,f){this.a=d
this.b=e
this.c=f},
dPH:function dPH(d,e){this.a=d
this.b=e},
dPW:function dPW(d,e){this.a=d
this.b=e},
dPG:function dPG(d){this.a=d},
dPX:function dPX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dPE:function dPE(){},
dPy:function dPy(d){this.a=d},
dPz:function dPz(d){this.a=d},
dPF:function dPF(d,e){this.a=d
this.b=e},
dPY:function dPY(d,e){this.a=d
this.b=e},
dPD:function dPD(d){this.a=d},
dPZ:function dPZ(d){this.a=d},
dPC:function dPC(){},
dPO:function dPO(d,e){this.a=d
this.b=e},
dPB:function dPB(d){this.a=d},
dPP:function dPP(d,e,f){this.a=d
this.b=e
this.c=f},
dPA:function dPA(d,e){this.a=d
this.b=e},
dPx:function dPx(d,e){this.a=d
this.b=e},
dPQ:function dPQ(d){this.a=d},
dPR:function dPR(d,e,f){this.a=d
this.b=e
this.c=f},
dQk:function dQk(){},
dQl:function dQl(d,e){this.a=d
this.b=e},
dQi:function dQi(d){this.a=d},
dQj:function dQj(d){this.a=d},
dQe:function dQe(d,e){this.a=d
this.b=e},
dQf:function dQf(d){this.a=d},
dQ7:function dQ7(d,e,f){this.a=d
this.b=e
this.c=f},
dQ8:function dQ8(d,e,f){this.a=d
this.b=e
this.c=f},
dQ9:function dQ9(d,e,f){this.a=d
this.b=e
this.c=f},
dQa:function dQa(d,e,f){this.a=d
this.b=e
this.c=f},
dQb:function dQb(d,e,f){this.a=d
this.b=e
this.c=f},
dQc:function dQc(d,e,f){this.a=d
this.b=e
this.c=f},
dQd:function dQd(d,e,f){this.a=d
this.b=e
this.c=f},
dQm:function dQm(){},
dQn:function dQn(){},
dQo:function dQo(){},
dQp:function dQp(d){this.a=d},
dQg:function dQg(d,e){this.a=d
this.b=e},
hFZ(d){return B.d.dt(D.a5I,new C.fJf(d),new C.fJg())},
uZ:function uZ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
fJf:function fJf(d){this.a=d},
fJg:function fJg(){},
amO:function amO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aXi:function aXi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Uv:function Uv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhq:function bhq(){this.d=$
this.c=this.a=null},
diF:function diF(d,e){this.a=d
this.b=e},
diD:function diD(d,e){this.a=d
this.b=e},
diE:function diE(){},
diG:function diG(d,e){this.a=d
this.b=e},
hpn(d){var w,v,u,t=d.h(0,"id")
t=J.l(t==null?"":t)
w=d.h(0,"title")
w=J.l(w==null?"":w)
v=d.h(0,"body")
v=J.l(v==null?"":v)
u=d.h(0,"updatedAt")
u=A.bm(J.l(u==null?"":u))
return new C.nK(t,w,v,u==null?new A.Y(Date.now(),0,!1):u)},
M3(d,e){return C.ioa(d,e)},
ioa(d,e){var w=0,v=A.j(x.d),u,t=2,s=[],r,q,p,o,n,m,l
var $async$M3=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.I)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$M3)
case 7:r=g
o=B.a.i(d.toLowerCase())
q=A.b_(J.t(r.a,"ngmy_family_book_v1_"+o+"_"+e))
if(q==null||q.length===0){o=A.a([],x.I)
u=o
w=1
break}p=B.S.aN(0,q,null)
if(!x.j.b(p)){o=A.a([],x.I)
u=o
w=1
break}o=J.cJ(p,x.f)
o=A.ct(o,new C.fMb(),o.$ti.k("K.E"),x.B)
n=A.a0(o).k("X<K.E>")
o=A.A(new A.X(o,new C.fMc(),n),n.k("K.E"))
B.d.b_(o,new C.fMd())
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
return A.i($async$M3,v)},
BG(d,e,f){var w=0,v=A.j(x.H),u,t,s,r
var $async$BG=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}w=3
return A.b(A.aB(),$async$BG)
case 3:t=h
s=B.a.i(d.toLowerCase())
r=J.b9(f,new C.h_K(),x.a)
r=A.A(r,r.$ti.k("ak.E"))
w=4
return A.b(t.aE("String","ngmy_family_book_v1_"+s+"_"+e,B.S.au(r,null)),$async$BG)
case 4:case 1:return A.h(u,v)}})
return A.i($async$BG,v)},
aTo(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$aTo=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.M3(d,e),$async$aTo)
case 2:u=h
t=J.cL(u)
s=t.bp(u,new C.h87(f))
if(s===-1)t.cf(u,0,f)
else t.n(u,s,f)
w=3
return A.b(C.BG(d,e,u),$async$aTo)
case 3:return A.h(null,v)}})
return A.i($async$aTo,v)},
bF0(d,e,f){var w=0,v=A.j(x.H),u
var $async$bF0=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.M3(d,e),$async$bF0)
case 2:u=h
J.mS(u,new C.fIm(f))
w=3
return A.b(C.BG(d,e,u),$async$bF0)
case 3:return A.h(null,v)}})
return A.i($async$bF0,v)},
bFh(d,e){return C.io9(d,e)},
io9(a2,a3){var w=0,v=A.j(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$bFh=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bFh)
case 7:r=a5
o=B.a.i(a2.toLowerCase())
q=A.b_(J.t(r.a,"ngmy_family_book_cover_v1_"+o+"_"+a3))
if(q==null||q.length===0){u=D.Pz
w=1
break}p=B.S.aN(0,q,null)
if(x.f.b(p)){o=A.a4(p,x.N,x.z)
n=o.h(0,"style")
n=J.l(n==null?"leather":n)
m=o.h(0,"title")
m=J.l(m==null?"":m)
l=o.h(0,"subtitle")
l=J.l(l==null?"":l)
k=A.aT(o.h(0,"emblem"))
k=k==null?null:B.h.M(k)
if(k==null)k=0
if(D.Ee.am(0,o.h(0,"foil")))j=A.cV(o.h(0,"foil"))
else j=J.z(o.h(0,"silver"),!0)?"silver":"gold"
i=A.aT(o.h(0,"titleSize"))
if(i==null)i=null
i=B.h.D(i==null?25:i,18,36)
h=B.d.q(D.a7u,o.h(0,"position"))?A.cV(o.h(0,"position")):"middle"
g=B.d.q(D.a6M,o.h(0,"frame"))?A.cV(o.h(0,"frame")):"double"
f=B.d.q(D.a6I,o.h(0,"texture"))?A.cV(o.h(0,"texture")):"leather"
e=o.h(0,"author")
e=J.l(e==null?"":e)
d=J.z(o.h(0,"ribbon"),!1)
o=B.d.q(D.daP,o.h(0,"header"))?A.cV(o.h(0,"header")):"classic"
o=new C.IH(n,m,l,k,j,i,h,g,f,e,!d,o)}else o=D.Pz
u=o
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
u=D.Pz
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bFh,v)},
T7(d,e,f){return C.ixl(d,e,f)},
ixl(d,e,f){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$T7=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}t=4
w=7
return A.b(A.aB(),$async$T7)
case 7:r=h
w=8
return A.b(r.aE("String","ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+e,B.S.au(f.aj(),null)),$async$T7)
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
return A.i($async$T7,v)},
Sw(d,e){return C.iob(d,e)},
iob(d,e){var w=0,v=A.j(x.dy),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$Sw=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.s)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$Sw)
case 7:r=g
q=r.nS("ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e)
if(q!=null){n=A.A(q,x.N)
u=n
w=1
break}j=J
w=8
return A.b(C.M3(d,e),$async$Sw)
case 8:if(!j.cM(g)){n=B.a.i(d.toLowerCase())
m=J.m5(r.a,"ngmy_family_book_cover_v1_"+n+"_"+e)}else m=!0
p=m
n=x.s
o=p?A.a(["main"],n):A.a([],n)
w=9
return A.b(r.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,o),$async$Sw)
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
return A.i($async$Sw,v)},
ai7(d,e){var w=0,v=A.j(x.T),u,t,s,r
var $async$ai7=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Sw(d,e),$async$ai7)
case 3:s=g
r=J.a2(s)
if(r.gI(s)>=6){u=null
w=1
break}t=r.q(s,"main")?""+1000*Date.now()+"_"+r.gI(s):"main"
r.K(s,t)
w=5
return A.b(A.aB(),$async$ai7)
case 5:w=4
return A.b(g.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$ai7)
case 4:u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ai7,v)},
a4G(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$a4G=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Sw(d,e),$async$a4G)
case 2:s=h
J.fI(s,f)
w=3
return A.b(A.aB(),$async$a4G)
case 3:u=h
w=4
return A.b(u.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$a4G)
case 4:t=f==="main"?e:e+"~"+f
w=5
return A.b(u.U(0,"ngmy_family_book_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4G)
case 5:w=6
return A.b(u.U(0,"ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4G)
case 6:return A.h(null,v)}})
return A.i($async$a4G,v)},
nK:function nK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fMb:function fMb(){},
fMc:function fMc(){},
fMd:function fMd(){},
h_K:function h_K(){},
h87:function h87(d){this.a=d},
fIm:function fIm(d){this.a=d},
IH:function IH(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bSx:function bSx(d){this.a=d},
ixE(d,e,f,g,h,i,j){return A.a8(d,!1).cg(A.ek(new C.h0l(j,i,f,e,h,g),!0,null,x.H))},
St(d,e,f,g,h){var w=0,v=A.j(x.y),u,t,s,r,q,p,o,n,m,l,k
var $async$St=A.e(function(i,j){if(i===1)return A.f(j,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Sw(h,g),$async$St)
case 3:k=j
if(d.e==null){u=!1
w=1
break}if(J.aa(k)>=6){d.L(x.q).f.T(D.aWt)
u=!1
w=1
break}w=4
return A.b(C.hKd(d,f,e),$async$St)
case 4:t=j
if(t==null||d.e==null){u=!1
w=1
break}w=5
return A.b(C.ai7(h,g),$async$St)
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
return A.b(C.BG(h,r,p),$async$St)
case 6:p=B.a.i(t.a)
w=p.length!==0?7:8
break
case 7:w=9
return A.b(C.T7(h,r,new C.IH("leather",p,"",0,"gold",25,"middle","double","leather","",!0,"classic")),$async$St)
case 9:case 8:u=!0
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$St,v)},
h0l:function h0l(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a0d:function a0d(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aCo:function aCo(d,e){var _=this
_.d=d
_.e=!0
_.f=$
_.r=-1
_.x=_.w=!1
_.y=e
_.Q=_.z=$
_.as=!1
_.c=_.a=null},
djo:function djo(d){this.a=d},
djn:function djn(d,e){this.a=d
this.b=e},
djc:function djc(d,e){this.a=d
this.b=e},
dj9:function dj9(d,e){this.a=d
this.b=e},
diH:function diH(d){this.a=d},
diI:function diI(d,e){this.a=d
this.b=e},
djd:function djd(d){this.a=d},
diQ:function diQ(d){this.a=d},
diO:function diO(d){this.a=d},
diP:function diP(d){this.a=d},
diR:function diR(d){this.a=d},
dja:function dja(d){this.a=d},
djb:function djb(){},
diM:function diM(d){this.a=d},
diN:function diN(d,e){this.a=d
this.b=e},
diS:function diS(d){this.a=d},
diT:function diT(d,e){this.a=d
this.b=e},
djm:function djm(d){this.a=d},
djl:function djl(d,e){this.a=d
this.b=e},
djk:function djk(d){this.a=d},
dj5:function dj5(){},
dj6:function dj6(d){this.a=d},
dj7:function dj7(d){this.a=d},
dj4:function dj4(d){this.a=d},
dj2:function dj2(d){this.a=d},
dj1:function dj1(d){this.a=d},
dj3:function dj3(d){this.a=d},
diJ:function diJ(d,e){this.a=d
this.b=e},
dj8:function dj8(d,e){this.a=d
this.b=e},
diW:function diW(d){this.a=d},
diX:function diX(d){this.a=d},
diV:function diV(){},
diY:function diY(d){this.a=d},
diZ:function diZ(d){this.a=d},
dj_:function dj_(d,e){this.a=d
this.b=e},
dj0:function dj0(d,e,f){this.a=d
this.b=e
this.c=f},
diU:function diU(d,e){this.a=d
this.b=e},
djf:function djf(d){this.a=d},
dje:function dje(){},
djg:function djg(d){this.a=d},
djh:function djh(d){this.a=d},
dji:function dji(d){this.a=d},
djj:function djj(d,e){this.a=d
this.b=e},
diK:function diK(d){this.a=d},
diL:function diL(d){this.a=d},
a0h:function a0h(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhP:function bhP(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dla:function dla(d){this.a=d},
dlb:function dlb(d){this.a=d},
dl9:function dl9(d){this.a=d},
dlc:function dlc(d){this.a=d},
dl8:function dl8(d){this.a=d},
dld:function dld(d){this.a=d},
dl7:function dl7(d){this.a=d},
dle:function dle(d,e){this.a=d
this.b=e},
dl6:function dl6(d,e){this.a=d
this.b=e},
dlf:function dlf(d,e){this.a=d
this.b=e},
a0f:function a0f(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agy:function agy(d,e,f){this.a=d
this.b=e
this.c=f},
aCr:function aCr(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
djD:function djD(d,e){this.a=d
this.b=e},
djC:function djC(d,e){this.a=d
this.b=e},
djH:function djH(d){this.a=d},
djG:function djG(d,e){this.a=d
this.b=e},
djE:function djE(d){this.a=d},
djF:function djF(d){this.a=d},
djI:function djI(d){this.a=d},
djJ:function djJ(d){this.a=d},
djB:function djB(d,e){this.a=d
this.b=e},
djA:function djA(d,e){this.a=d
this.b=e},
GS:function GS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_q:function a_q(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cQQ:function cQQ(d){this.a=d},
cQR:function cQR(){},
cQS:function cQS(d){this.a=d},
beZ:function beZ(d,e,f){this.b=d
this.c=e
this.a=f},
beQ:function beQ(d,e){this.b=d
this.a=e},
v_:function v_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_M:function a_M(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
beX:function beX(){var _=this
_.r=_.f=_.e=_.d=$
_.c=_.a=null},
d9T:function d9T(d,e,f){this.a=d
this.b=e
this.c=f},
d9S:function d9S(d,e){this.a=d
this.b=e},
dah:function dah(d){this.a=d},
da4:function da4(){},
dai:function dai(d){this.a=d},
da3:function da3(){},
daj:function daj(d,e){this.a=d
this.b=e},
da2:function da2(d,e){this.a=d
this.b=e},
dak:function dak(d,e){this.a=d
this.b=e},
da1:function da1(d,e){this.a=d
this.b=e},
dal:function dal(d){this.a=d},
da0:function da0(){},
dam:function dam(d,e){this.a=d
this.b=e},
da_:function da_(d,e){this.a=d
this.b=e},
dan:function dan(d){this.a=d},
dac:function dac(d,e){this.a=d
this.b=e},
dao:function dao(d){this.a=d},
dap:function dap(d){this.a=d},
dar:function dar(d){this.a=d},
das:function das(d){this.a=d},
dab:function dab(d,e){this.a=d
this.b=e},
dat:function dat(d,e){this.a=d
this.b=e},
aJn:function aJn(d){this.a=d},
bkm:function bkm(d){this.a=d},
bda:function bda(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.a=l},
amP:function amP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a2w:function a2w(d,e){this.a=d
this.b=e},
amQ:function amQ(d,e,f,g,h,i){var _=this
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
bSH:function bSH(d){this.a=d},
bSB:function bSB(d){this.a=d},
bSA:function bSA(d,e){this.a=d
this.b=e},
bSK:function bSK(d){this.a=d},
bSC:function bSC(d){this.a=d},
bSD:function bSD(d){this.a=d},
bSG:function bSG(d){this.a=d},
bSF:function bSF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSI:function bSI(d,e){this.a=d
this.b=e},
bSJ:function bSJ(){},
bSE:function bSE(d){this.a=d},
bSy:function bSy(d,e){this.a=d
this.b=e},
bSz:function bSz(d){this.a=d},
bpS:function bpS(d,e){this.b=d
this.a=e},
aCp:function aCp(){},
iO(d,e){var w
$.T()
w=A.L()
w.b=B.ab
w.c=e
w.r=d.gp(0)
w.d=B.bF
w.e=B.dL
return w},
bEz(d,e,f,g,h,i,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.c
J.bq(j.save())
j.translate(e.a,e.b)
d.nV(0,a0?-f:f,f)
w=A.bX(B.h8,8,36)
v=B.w.j(0.3)
u=$.T()
t=A.L()
t.r=v.gp(0)
d.c3(w,t)
w=a1===D.Yc
s=w?Math.sin(g*5*a2):0
r=w?Math.abs(Math.sin(g*10*a2))*1.6:0
q=h.a
w=h.b
v=A.ap(w,B.w,0.3)
v.toString
if(!a3){v=s*7
d.ag(D.eEi,new A.k(-4+v,-2),C.iO(q,5))
d.ag(D.eBT,new A.k(4-v,-2),C.iO(q,5))}else{t=A.bX(B.Kf,14,40)
p=A.L()
p.r=v.gp(0)
d.c3(t,p)}v=u.r
u=x.v
o=new A.aH(v,B.ai,k,k,A.a([],u))
t=-64-r
o.E(new A.b0(-11,t))
o.E(new A.cs(-15,-40,-14,a3?-12:-18))
o.E(new A.aq(14,a3?-12:-18))
o.E(new A.cs(15,-40,11,t))
o.E(new A.by())
t=A.L()
t.r=w.gp(0)
d.ae(o,t)
u=new A.aH(v,B.ai,k,k,A.a([],u))
u.E(new A.b0(-12,-50-r))
v=-46-r
u.E(new A.aq(12,v))
u.E(new A.aq(12.5,-42-r))
u.E(new A.aq(-12.5,v))
u.E(new A.by())
v=A.L()
v.r=h.c.gp(0)
d.ae(u,v)
switch(a1.a){case 2:w=Math.sin(g*3.4)
break
case 3:w=Math.sin(g*7.5)
break
default:w=s
break}if(a1===D.b3I){n=-52+w*14
d.ag(new A.k(10,n-22),new A.k(10,n+44),C.iO(F.Gl,3.4))
d.ag(D.eEz,new A.k(9,n),C.iO(q,4))
d.ag(D.eCj,new A.k(10,n),C.iO(q,4))}else if(a1===D.b3J){d.ag(D.eDp,new A.k(-8,-26-Math.max(0,w)*6),C.iO(q,4))
d.ag(D.eAm,new A.k(8,-26-Math.max(0,-w)*6),C.iO(q,4))}else{w=s*3
v=-38-r
d.ag(D.eDt,new A.k(-12-w,v),C.iO(q,4))
d.ag(D.aNL,new A.k(12+w,v),C.iO(q,4))}w=A.L()
w.r=q.gp(0)
d.aG(D.frd,w)
m=new A.k(0,-77-r)
w=A.bX(m,22,19)
v=A.L()
v.r=q.gp(0)
d.c3(w,v)
w=h.y
if(w!=null){v=A.bX(m.X(0,I.vG),15,24)
u=A.L()
u.r=w.gp(0)
d.c3(v,u)
u=m.X(0,D.eAg)
v=A.L()
v.r=w.gp(0)
d.O(u,4,v)}else{w=A.bX(m.X(0,B.rm),23,20)
v=h.d
u=A.L()
u.r=v.gp(0)
d.cT(w,3.2986722862692828,2.827433388230814,!0,u)
w=h.e
if(w===3){d.ag(m.X(0,D.eEx),m.X(0,D.eDn),C.iO(v,2.2))
d.ag(m.X(0,D.eCi),m.X(0,D.eAd),C.iO(v,2.2))}if(w===4){w=m.X(0,D.eEB)
u=A.L()
u.r=v.gp(0)
d.O(w,6,u)
u=m.X(0,D.eCk)
w=A.L()
w.r=v.gp(0)
d.O(u,6,w)}}w=m.X(0,D.eDc)
v=A.L()
v.r=B.ie.gp(0)
d.O(w,0.9,v)
v=m.X(0,D.eD1)
w=A.L()
w.r=B.ie.gp(0)
d.O(v,0.9,w)
if(i){l=m.X(0,I.a9G)
w=A.bX(l,21,22)
v=A.L()
v.r=D.lz.gp(0)
d.c3(w,v)
v=A.bX(l.X(0,I.aNI),5,12)
w=A.L()
w.r=D.biV.gp(0)
d.c3(v,w)
d.ag(l.X(0,D.eEt),l.X(0,I.aO5),C.iO(B.cU,1.4))
d.ag(D.aNL,new A.k(15,-88-r),C.iO(q,3.6))}j.restore()},
hEv(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=d.c
J.bq(r.save())
w=e.a
r.translate(w,e.b-h.x*f)
d.bS(0,f)
v=A.bX(B.dU,18,96)
u=B.w.j(0.28)
$.T()
t=A.L()
t.r=u.gp(0)
d.c3(v,t)
t=A.bX(B.dU,11,70)
v=B.w.j(0.2)
u=A.L()
u.r=v.gp(0)
d.c3(t,u)
d.lJ(D.aU9,A.L())
C.icl(d,g,h,i,j)
s=(k==null?D.a9L:k).a-w>=0?1:-1
w=A.L()
w.a=B.MH
w.san(A.jL(new A.k(s*70,-60),new A.k(-s*70,-60),A.a([D.ajK.j(0.5),D.ajK.j(0.12),D.bqo.j(0.22)],x.O),A.a([0,0.55,1],x.n),B.x,null))
d.aG(D.aU9,w)
r.restore()
r.restore()},
icl(a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,a0=A.ap(d,B.w,0.28)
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
s=A.bv(D.fre,B.tP)
p=$.T()
o=A.L()
o.r=u.gp(0)
a1.ap(s,o)
o=A.bv(D.fra,B.hD)
s=A.ap(v,B.w,0.18)
s.toString
n=A.L()
n.r=s.gp(0)
a1.ap(o,n)
n=A.bv(D.frn,B.hD)
o=A.ap(v,B.w,0.1)
o.toString
s=A.L()
s.r=o.gp(0)
a1.ap(n,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.frg,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.fq_,s)
s=a1.c
J.bq(s.save())
s.translate(a3.w,0)
J.bq(s.save())
a1.nV(0,q,q*(1+t*0.012))
o=a2.f
m=o&&!a2.r?25:28
n=x.v
l=new A.aH(p.r,B.ai,e,e,A.a([],n))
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
k=A.L()
k.r=v.gp(0)
a1.ae(l,k)
J.bq(s.save())
a1.nA(0,l)
switch(a2.x){case 1:for(j=0;j<5;++j){u=j*5
k=D.dij[j]
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=5
i.r=k.gp(0)
i.d=B.bF
i.e=B.dL
a1.ag(new A.k(-34+u,-64),new A.k(14+u,-14),i)}break
case 2:for(k=a2.c,h=-56;h<-14;h+=11)for(g=-26+B.n.F(B.n.aq(h,11),2)*6;g<28;g+=12){i=k.j(0.85)
$.T()
f=new A.ar(B.U,B.T,B.W,B.X,B.V)
f.r=i.gp(0)
a1.O(new A.k(g,h),3.6,f)
f=new A.ar(B.U,B.T,B.W,B.X,B.V)
f.r=u.gp(0)
a1.O(new A.k(g,h),1.6,f)}break
case 3:for(u=a2.c,g=-28;g<30;g+=8){k=u.j(0.7)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=1.6
i.r=k.gp(0)
i.d=B.bF
i.e=B.dL
a1.ag(new A.k(g,-64),new A.k(g,-14),i)}for(h=-60;h<-14;h+=8){k=u.j(0.7)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=1.6
i.r=k.gp(0)
i.d=B.bF
i.e=B.dL
a1.ag(new A.k(-30,h),new A.k(30,h),i)}break
default:a1.ag(D.eDW,D.eB1,C.iO(a2.c.j(0.9),3))}a1.ag(D.eEu,D.eDv,C.iO(B.w.j(0.18),1.6))
a1.ag(D.eAl,I.aNN,C.iO(B.w.j(0.18),1.6))
u=B.w.j(0.12)
k=$.T()
i=A.L()
i.r=u.gp(0)
a1.aG(D.fpW,i)
s.restore()
i=A.L()
i.r=a0.gp(0)
a1.aG(D.fq9,i)
n=new A.aH(k.r,B.ai,e,e,A.a([],n))
n.E(new A.b0(-9,-66))
n.E(new A.cs(0,-57,9,-66))
n.E(new A.cs(0,-60,-9,-66))
k=A.L()
k.r=d.gp(0)
a1.ae(n,k)
if(a2.e!==1)u=a2.r&&!o
else u=!0
if(u)a1.cT(D.fqk,0.1,2.941592653589793,!1,C.iO(a2.c,2.2))
s.restore()
u=-56*q
o=a3.Q
if(o==null)o=D.a9R
n=25*q
k=23*q
i=9*q
C.hzY(a1,new A.k(p*q+2,u),o,n,k,-1,v,d,i)
o=a3.as
p=o==null?D.EI:o
C.hzY(a1,new A.k(m*q-2,u),p,n,k,1,v,d,i)
if(a3.at){a1.ag(D.eBM,D.eBI,C.iO(D.akF,4))
a1.ag(D.eBK,D.eBG,C.iO(D.GK.j(0.7),1.4))
u=A.L()
u.r=B.cU.gp(0)
a1.O(D.eBJ,5,u)}s.restore()
u=a3.w
p=a3.e
o=a3.r
J.bq(s.save())
s.translate(u*1.2+p*4,-88+o-t*0.4)
a1.jL(0,a3.f)
a1.bS(0,r)
C.ici(a1,a2,a3,a4,a5,d,a0,w)
s.restore()},
hzY(d,e,f,g,h,i,j,k,l){var w,v,u,t,s=f.av(0,e),r=s.gcC(),q=r===0?B.h8:s.eA(0,r),p=B.h.D(r,Math.abs(g-h)+0.5,g+h-0.5),o=g*g,n=(o-h*h+p*p)/(2*p),m=Math.sqrt(Math.max(0,o-n*n))
o=-q.b
w=q.a
v=new A.k(o,w)
if(o*i<0)v=new A.k(-o,-w)
u=e.X(0,q.aD(0,n)).X(0,v.aD(0,m))
t=e.X(0,q.aD(0,p))
d.ag(e,u,C.iO(j,l))
o=A.ap(j,B.w,0.2)
o.toString
d.ag(e,u,C.iO(o,l*0.35))
d.ag(u,t,C.iO(k,l*0.78))
o=A.ap(k,B.w,0.22)
o.toString
d.ag(u,t,C.iO(o,l*0.22))
$.T()
o=A.L()
o.r=j.gp(0)
d.O(u,l*0.55,o)
o=A.bX(t,l*1.15,l)
w=A.L()
w.r=k.gp(0)
d.c3(o,w)
w=-l
w=t.X(0,new A.k(i*w*0.45,w*0.1))
o=A.L()
o.r=k.gp(0)
d.O(w,l*0.28,o)},
ici(c2,c3,c4,c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=c3.d,c1=c3.e
if(c1===3||c1===4){w=A.bX(B.vF,40,38)
$.T()
v=A.L()
v.r=c0.gp(0)
c2.c3(w,v)}if(c1===4){$.T()
w=A.L()
w.r=c0.gp(0)
c2.O(D.eDD,9.5,w)
w=A.L()
w.r=c0.gp(0)
c2.O(D.eAC,9.5,w)}w=A.bX(D.eES,10,6)
v=$.T()
u=A.L()
u.r=c8.gp(0)
c2.c3(w,u)
u=A.bX(D.eD9,10,6)
w=A.L()
w.r=c8.gp(0)
c2.c3(u,w)
v=v.r
w=x.v
t=new A.aH(v,B.ai,b9,b9,A.a([],w))
t.E(new A.b0(0,-20))
t.E(new A.i1(13,-20,17,-9,16,2))
t.E(new A.i1(15,13,8,20,0,20))
t.E(new A.i1(-8,20,-15,13,-16,2))
t.E(new A.i1(-17,-9,-13,-20,0,-20))
t.E(new A.by())
u=A.L()
u.san(A.wo(D.eEk,28,A.a([c9,c7,c8],x.O),A.a([0,0.55,1],x.n),B.x,b9,b9,0))
c2.ae(t,u)
u=c3.r
if(u){s=C.iO(c8.j(0.5),0.8)
c2.cT(D.frp,3.455751918948773,2.5132741228718345,!1,s)
c2.cT(D.fq2,3.455751918948773,2.5132741228718345,!1,s)
c2.ag(D.eDA,I.aOg,s)
c2.ag(D.eAy,D.eAp,s)
c2.cT(D.fqj,2.2,1.4,!1,s)
c2.cT(D.fq0,-0.4,1.4,!1,s)}switch(c1){case 0:for(r=0;r<16;++r){q=3.141592653589793*(1.02+0.96*r/15)
p=Math.cos(q)
o=Math.sin(q)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=c0.gp(0)
c2.O(new A.k(p*14.5,-3+o*17.5),4.3,n)}p=A.L()
p.r=c0.gp(0)
c2.cT(D.fqy,3.141592653589793,3.141592653589793,!0,p)
break
case 1:p=new A.aH(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-15,-11))
p.E(new A.cs(0,-30,15,-11))
p.E(new A.aq(13,-6))
p.E(new A.cs(0,-12,-13,-6))
p.E(new A.by())
o=A.L()
o.r=c3.c.gp(0)
c2.ae(p,o)
c2.ag(D.eDr,D.eAq,C.iO(G.np,1.4))
o=A.L()
o.r=c0.gp(0)
c2.O(D.eDG,3,o)
o=A.L()
o.r=c0.gp(0)
c2.O(D.eAD,3,o)
o=new A.aH(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(-13,6))
o.E(new A.cs(-12,22,0,26))
o.E(new A.cs(12,22,13,6))
o.E(new A.cs(8,13,0,12))
o.E(new A.cs(-8,13,-13,6))
o.E(new A.by())
p=A.L()
p.r=B.j_.gp(0)
c2.ae(o,p)
p=new A.aH(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-7,8))
p.E(new A.cs(0,6,7,8))
p.E(new A.cs(0,10.5,-7,8))
o=A.L()
o.r=B.bN.gp(0)
c2.ae(p,o)
break
case 2:m=c3.y
if(m==null)m=c3.b
p=new A.aH(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-17,-4))
p.E(new A.cs(-20,-27,0,-29))
p.E(new A.cs(20,-27,17,-4))
p.E(new A.cs(0,-14,-17,-4))
p.E(new A.by())
o=A.L()
o.r=m.gp(0)
c2.ae(p,o)
o=A.ap(m,B.w,0.3)
o.toString
c2.cT(D.fqF,3.4,2.5,!1,C.iO(o,1.4))
o=A.ap(m,B.c,0.3)
o.toString
c2.cT(D.fqr,3.6,2.2,!1,C.iO(o,1.2))
o=new A.aH(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(11,-22))
o.E(new A.cs(27,-34,25,-19))
o.E(new A.cs(18,-18,11,-22))
p=A.ap(m,B.c,0.1)
p.toString
n=A.L()
n.r=p.gp(0)
c2.ae(o,n)
n=new A.aH(v,B.ai,b9,b9,A.a([],w))
n.E(new A.b0(11,-22))
n.E(new A.cs(24,-12,27,-26))
n.E(new A.cs(18,-22,11,-22))
o=A.ap(m,B.w,0.2)
o.toString
p=A.L()
p.r=o.gp(0)
c2.ae(n,p)
p=A.L()
p.r=c3.c.gp(0)
c2.O(D.eAr,3,p)
break
case 3:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fqC,3.204424506661589,3.015928947446201,!0,p)
for(r=-3;r<=3;++r){p=A.ap(c0,B.c,0.18)
p.toString
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=0.9
o.r=p.gp(0)
o.d=B.bF
o.e=B.dL
c2.ag(new A.k(r*3.6,-19+Math.abs(r)*0.8),new A.k(r*4.6,-4),o)}for(p=c3.c,l=0;l<2;++l){k=D.dxV[l]
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=4.5
o.r=c0.gp(0)
o.d=B.bF
o.e=B.dL
c2.ag(new A.k(k,0),new A.k(k*1.12,22),o)
for(j=0;j<3;++j){o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=p.gp(0)
c2.O(new A.k(k*(1+j*0.04),7+j*6.5),1.8,o)}}break
case 4:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fqB,3.204424506661589,3.015928947446201,!0,p)
p=A.ap(c0,B.c,0.25)
p.toString
c2.ag(I.a9G,I.a9F,C.iO(p,1))
break
default:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fq3,3.267256359733385,2.8902652413026098,!0,p)}i=B.h.D(c4.b,0,1)*0.4+0.1
p=A.bX(D.eEE,5,8)
o=D.ah_.j(i)
n=A.L()
n.r=o.gp(0)
c2.c3(p,n)
n=A.bX(D.eDk,5,8)
p=D.ah_.j(i)
o=A.L()
o.r=p.gp(0)
c2.c3(n,o)
h=c4.e*2.4
o=new A.aH(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(h-0.6,-2))
o.E(new A.cs(h-3.4,6,h-2.6,7.4))
o.E(new A.cs(h,8.8,h+2.6,7.4))
c2.ae(o,C.iO(c8.j(0.75),1.1))
o=A.L()
o.r=c8.gp(0)
c2.O(new A.k(h-1.5,7.2),0.7,o)
o=A.L()
o.r=c8.gp(0)
c2.O(new A.k(h+1.5,7.2),0.7,o)
g=B.h.F(c5*0.33+c6*0.37,1)>0.965?1:0
p=c4.d
o=c4.c>0.8?1.25:1
f=(1-g)*(1-p*0.6)*o
for(p=f<0.15,o=c3.f,n=f>0.12,e=2.5*f,d=c2.c,a0=e*2,a1=e*2.2,l=0;l<2;++l){a2=F.fu[l]
a3=c4.e
a4=a2>0?0.7:1
a5=a2*6.4+a3*2*a4
if(n){a3=Math.max(0.6,a0)
a4=A.bX(new A.k(a5,-3),a3,7)
a6=new A.ar(B.U,B.T,B.W,B.X,B.V)
a6.r=B.c.j(0.96).gp(0)
c2.c3(a4,a6)
a7=a5+c4.y*1.5
a8=-3+c4.z*0.7
J.bq(d.save())
a6=A.a([],w)
a4=new A.aH(v,B.ai,b9,b9,a6)
a6.push(new A.k1(A.bX(new A.k(a5,-3),a3,7)))
a4.aa()
a3=a4.e
if(a3==null)a3=a4.e=new A.Ew(a4.gll().a.snapshot())
d.clipPath(a3.a,$.my(),!0)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=D.bmP.gp(0)
c2.O(new A.k(a7,a8),2.1,a3)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=B.w.gp(0)
c2.O(new A.k(a7,a8),1.05,a3)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=B.c.gp(0)
c2.O(new A.k(a7-0.7,a8-0.7),0.55,a3)
d.restore()}a3=o?D.a_q:c8.j(0.9)
a4=o?1.5:1.1
a9=new A.ar(B.U,B.T,B.W,B.X,B.V)
a9.b=B.ab
a9.c=a4
a9.r=a3.gp(0)
a9.d=B.bF
a9.e=B.dL
a3=p?0.8:0
c2.cT(A.bX(new A.k(a5,-3+a3),Math.max(1.2,a1),7.3500000000000005),3.2986722862692828,2.827433388230814,!1,a9)
a3=c4.c
b0=-9.2-a3*2.2
a4=a2*3.6
a6=a3<0?-a3*1.6:0
a3=a3>0?a3*0.6:0
if(u)b1=B.e1
else{b1=A.ap(c0,B.w,0.2)
b1.toString}b2=new A.ar(B.U,B.T,B.W,B.X,B.V)
b2.b=B.ab
b2.c=1.7
b2.r=b1.gp(0)
b2.d=B.bF
b2.e=B.dL
c2.ag(new A.k(a5-a4,b0-a6+0.4),new A.k(a5+a4,b0-0.6-a3),b2)}b3=B.h.D(c4.a,0,1)
if(o)b4=D.bwY
else{u=A.ap(c8,D.bqq,0.6)
u.toString
b4=u}b5=c4.b
if(b3>0.06){b6=5+B.h.D(b5,0,1)*2.2
b7=1.2+b3*6.5
b8=new A.aH(v,B.ai,b9,b9,A.a([],w))
w=-b6
b8.E(new A.b0(w,11.5))
b8.E(new A.cs(0,11.5+b7*0.2-c4.b*1.5,b6,11.5))
b8.E(new A.cs(0,11.5+b7*1.5+c4.b*1.5,w,11.5))
b8.E(new A.by())
v=A.L()
v.r=D.bpM.gp(0)
c2.ae(b8,v)
J.bq(d.save())
c2.nA(0,b8)
v=B.c.j(0.95)
u=A.L()
u.r=v.gp(0)
c2.aG(new A.a1(w,11,w+b6*2,13.2),u)
u=A.bX(new A.k(0,11.5+b7*1.1),b7*0.9,b6*1.4)
w=A.L()
w.r=D.bx2.gp(0)
c2.c3(u,w)
d.restore()
c2.ae(b8,C.iO(b4,1.1))}else{u=new A.aH(v,B.ai,b9,b9,A.a([],w))
p=11.5-b5*0.8
u.E(new A.b0(-5.2,p))
u.E(new A.cs(0,13.1+b5*2.8,5.2,p))
c2.ae(u,C.iO(b4,1.5))
if(b5>0.6){w=new A.aH(v,B.ai,b9,b9,A.a([],w))
w.E(new A.b0(-4.6,11.8))
w.E(new A.cs(0,15.1+b5*1.4,4.6,11.8))
w.E(new A.cs(0,13.5,-4.6,11.8))
v=B.c.j(0.9)
u=A.L()
u.r=v.gp(0)
c2.ae(w,u)}}if(c4.b>0.2){c2.cT(D.fqi,-1.2,2.2,!1,C.iO(c8.j(0.5),0.8))
c2.cT(D.fq5,2.141592653589793,2.2,!1,C.iO(c8.j(0.5),0.8))}if(o&&c1!==2){c1=c3.c
w=A.L()
w.r=c1.gp(0)
c2.O(D.eD2,1.7,w)
w=A.L()
w.r=c1.gp(0)
c2.O(D.eD_,1.7,w)}},
ii3(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.T(),f=new A.px(new A.p8()),e=A.we(f,h),d=a3.a,a0=a3.b,a1=Math.min(d/450,a0/900),a2=A.L()
a2.san(A.jL(B.J,new A.k(0,a0*0.46),D.deJ,D.d5h,B.x,h))
e.aG(new A.a1(0,0,0+d,0+a0),a2)
a2=e.c
J.bq(a2.save())
a2.translate((d-450*a1)/2,(a0-900*a1)/2)
e.bS(0,a1)
w=new A.e6()
w.d0(8)
for(v=0;v<120;++v){d=w.ah()
a0=w.ah()
u=w.ah()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=B.c.j(0.2+w.ah()*0.5).gp(0)
e.O(new A.k(d*450*1.4-90,a0*330-40),0.5+u*0.9,t)}J.bq(a2.save())
a2.translate(200,120)
e.jL(0,-0.5)
d=A.L()
a0=x.O
d.san(A.wo(B.J,230,A.a([D.bls,B.L],a0),h,B.x,h,h,0))
e.c3(D.fqM,d)
a2.restore()
d=A.L()
d.san(A.wo(D.a9O,58,A.a([D.boP,B.L],a0),h,B.x,h,h,0))
e.O(D.a9O,58,d)
d=A.L()
d.r=D.bka.gp(0)
e.O(D.a9O,24,d)
d=A.L()
d.r=D.a_Q.gp(0)
e.O(D.eBl,5,d)
d=A.L()
d.r=D.a_Q.gp(0)
e.O(D.eBp,3.4,d)
d=A.L()
d.r=D.a_Q.gp(0)
e.O(D.eBo,2.4,d)
for(d=x.v,s=0;s<3;++s,g=u){u=A.a([],d)
r=new A.aH(g.r,B.ai,h,h,u)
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
g=[D.biJ,D.bkH,D.bqL][s]
u=$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=g.gp(0)
e.ae(r,t)}for(l=0;l<4;++l){o=D.czh[l]
k=384+B.n.F(o,11)
g=o-2
d=k-24
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.b=B.ab
u.c=2.4
u.r=D.a0a.gp(0)
u.d=B.bF
u.e=B.dL
e.ag(new A.k(o,k),new A.k(g,d),u)
g=A.bX(new A.k(g,k-27),11,46)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a0a.gp(0)
e.c3(g,u)
d=A.bX(new A.k(o-12,d),8,24)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a0a.gp(0)
e.c3(d,u)}for(v=0;v<9;++v){g=B.n.F(v,3)
d=B.n.F(v,4)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.bkd.j(0.8).gp(0)
e.O(new A.k(20+v*52+g*7,400+d*5),1.2,u)}g=A.L()
g.san(A.jL(D.ezV,D.ezY,D.d7z,B.Af,B.x,h))
e.aG(new A.a1(-200,412,650,1300),g)
j=new A.e6()
j.d0(21)
for(v=0;v<260;++v){g=j.ah()
k=420+j.ah()*480
d=j.ah()
u=k/900+0.4
u=A.bX(new A.k(g*450,k),1+j.ah()*2*u,1.5+d*4*u)
g=j.hC()?B.c:B.w
d=new A.ar(B.U,B.T,B.W,B.X,B.V)
d.r=g.j(0.06+j.ah()*0.06).gp(0)
e.c3(u,d)}J.bq(a2.save())
a2.translate(225,590)
e.nV(0,1,0.34)
g=A.L()
g.san(A.wo(B.J,250,A.a([D.brI,D.bl2,D.btD],a0),A.a([0,0.8,1],x.n),B.x,h,h,0))
e.O(B.J,250,g)
a2.restore()
for(v=0;v<40;++v){o=j.ah()*450
k=640+j.ah()*260
g=j.ah()
d=A.ap(D.ajq,D.bjH,j.ah())
d.toString
for(g=k-(6+g*10),i=-1;i<=1;++i){$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=1.3
a0.r=d.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o+i*2,k),new A.k(o+i*5,g+Math.abs(i)*3),a0)}}C.iar(e)
for(l=0;l<3;++l)C.idX(e,D.aC8[l])
C.idM(e,D.eBf)
for(o=118;o<190;o+=11){g=B.n.F(o,3)
d=B.n.F(o,4)
$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=2.4
a0.r=D.a06.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o,452+g),new A.k(o+1,436+d),a0)}e.ag(D.eAn,D.eAG,C.iO(D.bkr,1.6))
a2.restore()
return f.nD()},
iar(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=$.T().r,g=x.v,f=new A.aH(h,B.ai,i,i,A.a([],g))
f.E(new A.b0(358,462))
f.E(new A.i1(354,422,370,382,374,332))
f.E(new A.aq(410,332))
f.E(new A.i1(416,382,432,422,428,462))
f.E(new A.by())
w=A.L()
w.san(A.jL(new A.k(354,0),new A.k(430,0),D.dES,B.lN,B.x,i))
d.ae(f,w)
v=new A.e6()
v.d0(4)
for(u=0;u<30;++u){t=364+v.ah()*56
s=462-v.ah()*126
w=v.ah()
r=v.ah()
q=B.w.j(0.18)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.b=B.ab
p.c=1.1
p.r=q.gp(0)
p.d=B.bF
p.e=B.dL
d.ag(new A.k(t,s),new A.k(t+w*3-1.5,s+8+r*12),p)}for(o=0;o<6;++o){n=D.djU[o]
w=n.a
r=392+w*12
q=-n.b
p=r+w*52
m=336+(q*46-8)
w=p+w*42
q=m+(q*34+4)
l=A.a([],g)
k=new A.aH(h,B.ai,i,i,l)
l.push(new A.b0(r,336))
k.aa()
r=new A.cs(p,m,w,q)
l.push(r)
p=k.f
if(p!=null)r.ai(p)
k.aa()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.b=B.ab
r.c=8
r.r=D.ahL.gp(0)
r.d=B.bF
r.e=B.dL
d.ae(k,r)
for(j=0;j<6;++j){r=v.ah()
p=v.ah()
m=v.ah()
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=A.ap(D.bkj,D.bqJ,v.ah()).j(0.92).gp(0)
d.O(new A.k(w+(r*36-18),q+(p*18-14)),8+m*7,l)}w+=0
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.b=B.ab
r.c=1.2
r.r=D.a06.gp(0)
r.d=B.bF
r.e=B.dL
d.ag(new A.k(w,q+8),new A.k(w,q+22),r)
q=A.bX(new A.k(w,q+28),13,7)
w=new A.ar(B.U,B.T,B.W,B.X,B.V)
w.r=D.bs5.gp(0)
d.c3(q,w)}},
idX(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=b5.a,a6=b5.b,a7=b5.c,a8=b5.d,a9=a7*0.5,b0=A.bX(new A.k(a5,a6+2),a9,a7*2.8),b1=B.w.j(0.3),b2=$.T(),b3=A.L()
b3.r=b1.gp(0)
b4.c3(b0,b3)
b2=b2.r
b3=x.v
w=new A.aH(b2,B.ai,a4,a4,A.a([],b3))
b0=a5-a7
b1=a6-a8
w.E(new A.b0(b0,b1))
w.E(new A.aq(b0,a6))
v=a5+a7
w.E(new A.cs(a5,a6+a7*0.22,v,a6))
w.E(new A.aq(v,b1))
w.E(new A.by())
u=A.L()
u.san(A.jL(new A.k(b0,0),new A.k(v,0),D.dk0,B.lN,B.x,a4))
b4.ae(w,u)
t=new A.e6()
t.d0(B.n.R(a5*7))
v=b4.c
J.bq(v.save())
b4.nA(0,w)
for(s=0;s<40;++s){r=b0+t.ah()*a7*2
q=b1+t.ah()*a8
u=t.ah()
p=t.ah()
o=B.w.j(0.14)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=1
n.r=o.gp(0)
n.d=B.bF
n.e=B.dL
b4.ag(new A.k(r,q),new A.k(r+4+u*5,q+p*2-1),n)}u=b1+5
p=a7*2
o=D.ajn.j(0.75)
n=A.L()
n.r=o.gp(0)
b4.aG(new A.a1(b0,u,b0+p,u+7),n)
for(u=a7/5,o=b1+12,n=b1+20,m=b0+2,l=0;l<B.h.bb(u);++l){k=m+l*10
j=A.a([],b3)
i=new A.aH(b2,B.ai,a4,a4,j)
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
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=D.lz.j(0.85).gp(0)
b4.ae(i,j)}u=A.a([],b3)
f=new A.aH(b2,B.ai,a4,a4,u)
b2=a6-8
f.E(new A.b0(b0,b2))
for(p/=6,l=0;l<=B.h.bb(p);++l){o=(l&1)===0?0:-5
o=new A.aq(b0+l*6,b2+o)
u.push(o)
n=f.f
if(n!=null)o.ai(n)
f.aa()}b4.ae(f,C.iO(D.ajn.j(0.7),1.6))
v.restore()
b0=$.T().r
b2=new A.aH(b0,B.ai,a4,a4,A.a([],b3))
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
m=A.L()
m.r=D.ajy.gp(0)
b4.ae(b2,m)
m=A.L()
m.r=D.ajy.gp(0)
b4.O(new A.k(a5-a7*0.62,a6-a8*0.5),u,m)
m=b5.e
u=b1-m
b2=a7*1.38
o=a5-b2
j=b1+4
p=a5+b2
e=new A.aH(b0,B.ai,a4,a4,A.a([],b3))
e.E(new A.b0(o,j))
n=b1-m*0.55
e.E(new A.cs(a5-a9,n,a5,u))
e.E(new A.cs(a5+a9,n,p,j))
e.E(new A.cs(a5,b1+a7*0.34,o,j))
e.E(new A.by())
b1=A.L()
n=a7*1.4
b1.san(A.jL(new A.k(a5-n,0),new A.k(a5+n,0),D.dnR,B.lN,B.x,a4))
b4.ae(e,b1)
J.bq(v.save())
b4.nA(0,e)
for(a9=p-o,s=0;s<70;++s){d=s/69
b1=Math.sin(d*3.141592653589793)
p=t.ah()
n=(t.hC()?B.w:D.bjR).j(0.16)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=0.9
i.r=n.gp(0)
i.d=B.bF
i.e=B.dL
b4.ag(new A.k(a5+(p-0.5)*3,u),new A.k(o+a9*d,j+b1*a7*0.3),i)}for(l=1;l<5;++l){a0=u+m*l/4.6
a1=b2*l/4.6
b1=A.a([],b3)
p=new A.aH(b0,B.ai,a4,a4,b1)
n=a0+2
b1.push(new A.b0(a5-a1,n))
p.aa()
n=new A.cs(a5,a0+7+l*1.5,a5+a1,n)
b1.push(n)
b1=p.f
if(b1!=null)n.ai(b1)
p.aa()
b1=B.w.j(0.22)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=1.2
n.r=b1.gp(0)
n.d=B.bF
n.e=B.dL
b4.ae(p,n)}v.restore()
for(s=0;s<46;++s){d=s/45
a2=o+a9*d
a3=j+Math.sin(d*3.141592653589793)*a7*0.3
b1=t.ah()
b2=t.ah()
v=new A.ar(B.U,B.T,B.W,B.X,B.V)
v.b=B.ab
v.c=1.1
v.r=D.brb.gp(0)
v.d=B.bF
v.e=B.dL
b4.ag(new A.k(a2,a3),new A.k(a2+(b1-0.5)*2,a3+3+b2*4),v)}a9=new A.aH(b0,B.ai,a4,a4,A.a([],b3))
b0=u+4
a9.E(new A.b0(a5-2.5,b0))
a9.E(new A.aq(a5,u-7))
a9.E(new A.aq(a5+2.5,b0))
a9.E(new A.by())
b0=A.L()
b0.r=D.bni.gp(0)
b4.ae(a9,b0)},
idM(d,e){var w,v,u,t,s,r,q
for(w=e.a,v=e.b,u=v+0,t=v+-16,s=0;s<2;++s){r=w+K.aEk[s]
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.b=B.ab
q.c=3
q.r=D.a06.gp(0)
q.d=B.bF
q.e=B.dL
d.ag(new A.k(r,u),new A.k(r,t),q)}u=A.bX(e.X(0,I.aNH),24,36)
t=$.T()
r=A.L()
r.r=D.bwb.gp(0)
d.c3(u,r)
t=new A.aH(t.r,B.ai,null,null,A.a([],x.v))
r=w-24
u=v-30
t.E(new A.b0(r,u))
t.E(new A.aq(w,v-54))
t.E(new A.aq(w+24,u))
t.E(new A.cs(w,v-24,r,u))
t.E(new A.by())
u=A.L()
u.r=D.ais.gp(0)
d.ae(t,u)},
id4(d){switch(B.n.F(d,8)){case 0:return D.b2V
case 1:return D.b2T
case 2:return D.b2S
case 3:return D.b2R
case 4:return D.b2U
case 5:return D.b2W
case 6:return D.hQJ
default:return D.hQI}},
T5(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var w=new C.bpT()
w.a=n
w.b=q
w.c=g
w.d=r
w.y=h
w.z=i
w.e=t
w.r=o
w.x=f
w.Q=j==null?D.a9R:j
w.as=k==null?D.EI:k
C.hEv(d,e,p,C.id4(m),w,s,m,l)},
hG4(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
bUl:function bUl(){var _=this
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
ts:function ts(d,e,f,g,h,i,j,k,l,m){var _=this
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
bpT:function bpT(){var _=this
_.a=0
_.b=0.25
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0
_.as=_.Q=null
_.at=!1},
an7:function an7(){this.b=this.a=null},
aXn:function aXn(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bUd:function bUd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUe:function bUe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUf:function bUf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUg:function bUg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUh:function bUh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUi:function bUi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUj:function bUj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUk:function bUk(){},
bUc:function bUc(d){this.a=d},
agH:function agH(d,e){this.a=d
this.b=e},
aeH:function aeH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Nr(d){var w,v,u,t,s=A.a([],x.u)
for(w=d.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(!t.as&&B.a.i(t.b).length!==0)s.push(t)}s=new C.bSX(s)
s.bC7(d)
return s},
Hj(d,e,f,g,h,i,j){var w,v=A.U(g).k("X<1>")
v=A.d8(new A.X(g,new C.fw3(f),v),v.k("K.E"))
w=A.A(v,A.a0(v).k("ck.E"))
B.d.eG(w,d)
if(w.length===0)return null
v=A.a([f],x.s)
B.d.u(v,A.cF(w,0,A.ds(3,"count",x.S),A.U(w).c))
B.d.eG(v,d)
return new C.lM(e,v,B.d.cd(v,f),h,i,"tree",j)},
izj(c5,c6,c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4="tf",b5="child",b6="children",b7="grandfather",b8="grandmother",b9="grandparent",c0=x.N,c1=A.S(c0,x.cg),c2=new C.h7Y(c1),c3=x.s,c4=A.a([],c3)
for(w=c5.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)c4.push(B.a.i(w[u].b))
c4=A.jD(c4,c0)
t=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].x)
if(s.length!==0)c4.push(s)}c4=A.jD(c4,c0)
r=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].z)
if(s.length!==0)c4.push(s)}c4=A.jD(c4,c0)
q=A.A(c4,A.a0(c4).k("ck.E"))
for(c4=w.length,v=A.U(t).k("X<1>"),s=v.k("K.E"),p=A.U(w).k("X<1>"),o=p.k("K.E"),n=x.S,u=0;u<w.length;w.length===c4||(0,A.H)(w),++u){m=w[u]
l=B.a.i(m.b)
k=m.d
j=k==null
if(j)i=b3
else{h=c5.c
h===$&&A.d()
i=h.h(0,k)}if(i!=null){h=i.c
if(h===D.wX)g="father"
else g=h===D.oC?"mother":"parent"
h=B.a.i(i.b)
f=A.A(new A.X(t,new C.h8_(l),v),s)
e=h+" is the "+g+" of "+l
c2.$2("parent",C.Hj(c6,"Who is the "+g+" of "+l+"?",h,f,e+".",e+". A family is a chain, and each person is a link.",20))
if(c7){d=A.A(new A.X(w,new C.h80(i,m),p),o)
B.d.eG(d,c6)
c2.$2(b4,new C.lM("True or false: "+h+" is the "+g+" of "+l+".",A_.Tf,0,"Yes, "+h+" is the "+g+" of "+l+".","",b4,15))
if(d.length!==0)c2.$2(b4,new C.lM("True or false: "+B.a.i(B.d.gH(d).b)+" is the "+g+" of "+l+".",A_.Tf,1,"No, the "+g+" of "+l+" is "+h+".","",b4,15))}}a0=c5.GL(m)
h=a0.length
if(h!==0){a1=a0[c6.aL(h)]
h=B.a.i(a1.b)
f=A.A(new A.X(t,new C.h81(l,a0,c5),v),s)
e=a1.c
if(e===D.wX)e="son"
else e=e===D.oC?"daughter":b5
a2=l+" has "
a3=a0.length
a4=a3===1?b5:b6
c2.$2(b5,C.Hj(c6,"Which of these people is a child of "+l+"?",h,f,h+" is the "+e+" of "+l+".",a2+a3+" "+a4+", and "+h+" is one of them.",20))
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
c2.$2("count",C.Hj(c6,"How many children does "+l+" have?",""+h,a4,a2+e+" "+a3+".","Count them with me: "+l+" has "+e+" "+f+".",15))
if(a0.length>=2&&a0[0].Q!==a0[1].Q){h=B.a.i(B.d.gH(a0).b)
f=A.a([],c3)
for(e=A.U(a0),a2=e.k("i7<1>"),a3=new A.i7(a0,1,b3,a2),a3.my(a0,1,b3,e.c),a3=new A.bN(a3,a3.gI(0),a2.k("bN<ak.E>")),a2=a2.k("ak.E");a3.A();){e=a3.d
f.push(B.a.i((e==null?a2.a(e):e).b))}c2.$2("oldest",C.Hj(c6,"Who is the oldest child of "+l+"?",h,f,B.a.i(B.d.gH(a0).b)+" was born first.","The first born of "+l+" is "+B.a.i(B.d.gH(a0).b)+". The eldest child often helps to guide the younger ones.",20))}}a6=c5.as8(m)
if(a6!=null){h=B.a.i(a6.b)
f=A.A(new A.X(t,new C.h82(l),v),s)
e=l+" is married to "+h
c2.$2("spouse",C.Hj(c6,"Who is "+l+" married to?",h,f,e+".",e+". When two people marry, two families become one.",20))}if(j)i=b3
else{j=c5.c
j===$&&A.d()
i=j.h(0,k)}a7=b3
if(!(i==null)){k=i.d
if(!(k==null)){j=c5.c
j===$&&A.d()
k=j.h(0,k)
a7=k}}if(a7!=null){k=B.a.i(a7.b)
j=A.A(new A.X(t,new C.h83(l),v),s)
h=k+" is the "
f=a7.c
e=f===D.wX
if(e)a2=b7
else a2=f===D.oC?b8:b9
if(e)f=b7
else f=f===D.oC?b8:b9
c2.$2("grand",C.Hj(c6,"Who is the grandparent of "+l+"?",k,j,h+a2+" of "+l+".",h+f+" of "+l+", two steps up the tree.",20))}a8=c5.aNP(m)
k=a8.length
if(k!==0){k=B.a.i(a8[c6.aL(k)].b)
j=A.A(new A.X(t,new C.h84(l,a8,c5),v),s)
h=k+" and "+l
c2.$2("sibling",C.Hj(c6,"Who is a brother or sister of "+l+"?",k,j,h+" share the same parent.",h+" are brother and sister: the same roots, two branches.",20))}k=B.a.i(m.x)
if(k.length!==0){j=A.A(r,c0)
B.d.u(j,D.cSk)
h=l+" was born in "+k
c2.$2("place",C.Hj(c6,"Where was "+l+" born?",k,j,h+".",h+". Every one of us comes from a place.",20))}k=B.a.i(m.z)
if(k.length!==0){j=A.A(q,c0)
B.d.u(j,D.d8F)
h=l+" works as "+k
f=h+"."
c2.$2("job",C.Hj(c6,"What work does "+l+" do?",k,j,f,h+". Work is how we serve the family and the village.",20))
h=A.a([],c3)
for(j=w.length,a9=0;a9<w.length;w.length===j||(0,A.H)(w),++a9){b0=w[a9]
if(B.a.i(b0.z).toLowerCase()!==k.toLowerCase())h.push(B.a.i(b0.b))}c2.$2("who",C.Hj(c6,"Who works as "+k+"?",l,h,f,"Remember: "+l+" works as "+k+".",20))}k=A.af("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(m.w)
b1=k==null?b3:k.b[1]
if(b1!=null){b2=A.j1(b1,b3,b3)
c2.$2("year",C.Hj(c6,"In which year was "+l+" born?",b1,A.a([""+(b2+2),""+(b2-3),""+(b2+5),""+(b2-1)],c3),l+" was born in "+b1+".",l+" was born in the year "+b1+".",25))}}return c1},
bFd(d,e,f,g){var w,v,u,t,s,r,q,p,o,n={},m=C.Nr(d),l=new A.e6()
l.d0(f)
w=C.izj(m,l,g)
for(v=new A.dv(w,w.r,w.e);v.A();)J.hnr(v.d,l)
v=A.a0(w).k("cx<1>")
u=A.A(new A.cx(w,v),v.k("K.E"))
B.d.eG(u,l)
t=A.a([],x.J)
s=A.aS(x.N)
n.a=0
for(;;){if(!(t.length<e&&B.d.aS(u,new C.fJR(n,w))))break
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
if(v<e){v=A.A(D.aB9,x.df)
B.d.eG(v,l)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r){o=v[r]
if(t.length>=e)break
t.push(C.hEC(o,l))}}else if(!g&&v>3){o=C.hEC(D.aB9[l.aL(14)],l)
t[t.length-1-l.aL(3)]=o}return t},
hEC(d,e){var w=d.b,v=w[d.c]
w=A.A(w,x.N)
B.d.eG(w,e)
return new C.lM(d.a,w,B.d.cd(w,v),d.d,d.e,d.f,d.r)},
hJO(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=C.Nr(a2),a1=new A.e6()
a1.d0(a3)
w=A.a([],x.ar)
v=x.u
u=A.a([],v)
for(t=a0.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
if(a0.GL(q).length>=2)u.push(q)}B.d.eG(u,a1)
for(s=u.length,p=x.t,o=x.s,r=0;r<u.length;u.length===s||(0,A.H)(u),++r){n=u[r]
m=a0.GL(n)
l=A.U(m)
k=new A.i7(m,0,5,l.k("i7<1>"))
k.my(m,0,5,l.c)
j=k.d1(0)
if(new A.O(j,new C.fZF(),A.U(j).k("O<1,G>")).fI(0).a<j.length)continue
m=B.a.i(n.b)
l=A.a([],o)
for(k=j.length,i=0;i<j.length;j.length===k||(0,A.H)(j),++i)l.push(B.a.i(j[i].b))
k=A.a([],p)
for(h=0;h<j.length;++h)k.push(h)
g=A.a([],p)
for(f=j.length,i=0;i<j.length;j.length===f||(0,A.H)(j),++i)g.push(C.aT8(a0,j[i]))
w.push(new C.auY("The children of "+m,"Tap two people to swap them. Put them in a line from the oldest to the youngest.",g,l,k))
if(w.length>=4)return w}u=x.S
e=A.S(u,x.do)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
J.bR(e.bX(0,a0.and(q),new C.fZG()),q)}if(e.a>=2&&w.length<4){t=e.$ti.k("cx<1>")
d=A.A(new A.cx(e,t),t.k("K.E"))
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
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r)s.push(C.aT8(a0,v[r]))
w.push(new C.auY("Which generation comes first?","Tap two people to swap them. Put the eldest generation first and the youngest last.",s,u,t))}return w},
aRD(d){return B.d.aoH(D.aDF,new C.fFA(d))},
ioG(d){return A.nN(new A.X(D.aDF,new C.fN7(d),x.av))},
bTL(d){return C.hTO(d)},
hTO(d){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTL=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTL)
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
return A.i($async$bTL,v)},
C_(d,e){return C.hTL(d,e)},
hTL(d,e){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o,n,m
var $async$C_=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$C_)
case 7:r=g
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_stars_v1_"+p.toLowerCase()))
if(o==null)o=0
q=o+(e<0?0:e)
w=8
return A.b(r.aE("Int","ngmy_family_stars_v1_"+p.toLowerCase(),q),$async$C_)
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
return A.i($async$C_,v)},
bTK(d,e,f){return C.hTM(d,e,f)},
hTM(d,e,f){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTK=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTK)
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
return A.i($async$bTK,v)},
C0(d,e,f,g){return C.hTN(d,e,f,g)},
hTN(d,e,f,g){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$C0=A.e(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$C0)
case 7:r=i
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f))
q=o==null?0:o
w=g>q?8:9
break
case 8:w=10
return A.b(r.aE("Int","ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f,g),$async$C0)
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
return A.i($async$C0,v)},
bHn(d,e,f){var w
if(f<=0)return 0
w=d===f?20:0
return d*5+w+Math.min(e,8)},
ha6(d,e,f,g){return new C.alF(g,d==null?A.a(["","","",""],x.s):d,e,f)},
hRQ(d){var w,v,u,t=d.h(0,"q")
t=J.l(t==null?"":t)
w=A.a([],x.s)
v=x.j
u=J.aJ(v.b(d.h(0,"a"))?v.a(d.h(0,"a")):B.bK)
while(u.A())w.push(J.l(u.gN(u)))
u=x.N
w=A.cF(w,0,A.ds(4,"count",x.S),u).d1(0)
B.d.u(w,A.c8(Math.max(0,4-(v.b(d.h(0,"a"))?J.aa(v.a(d.h(0,"a"))):0)),"",!1,u))
v=A.aT(d.h(0,"c"))
v=v==null?null:B.h.M(v)
v=B.n.D(v==null?0:v,0,3)
u=A.aT(d.h(0,"s"))
u=u==null?null:B.h.M(u)
return C.ha6(w,v,B.n.D(u==null?20:u,5,60),t)},
hoB(d){var w,v,u,t,s,r,q=J.a2(d),p=q.h(d,"id")
p=J.l(p==null?"":p)
w=q.h(d,"title")
w=J.l(w==null?"":w)
v=A.a([],x.b)
u=x.j
q=J.aJ(u.b(q.h(d,"qs"))?u.a(q.h(d,"qs")):B.bK)
u=x.f
t=x.N
s=x.z
while(q.A()){r=q.gN(q)
if(u.b(r))v.push(C.hRQ(A.a4(r,t,s)))}return new C.N9(p,w,v)},
hiI(d){var w,v=A.a([],x.c)
for(w=J.aJ(d.z);w.A();)v.push(C.hoB(w.gN(w)))
return v},
aT8(d,e){var w=e.c===D.oC
if(d.and(e)===0&&d.GL(e).length!==0)return w?0:1
if(d.GL(e).length!==0||d.as8(e)!=null)return w?2:3
return w?4:5},
hKQ(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nr(a4),a3=new A.e6()
a3.d0(a5)
w=A.a([],x.dT)
v=a2.b
u=A.A(v,x.P)
B.d.eG(u,a3)
t=x.s
s=A.a([],t)
for(r=v.length,q=0;q<v.length;v.length===r||(0,A.H)(v),++q)s.push(B.a.i(v[q].b))
for(v=u.length,r=x.N,p=x.ec,o=x.U,n=o.k("K.E"),q=0;q<u.length;u.length===v||(0,A.H)(u),++q){m=u[q]
l=A.a([],t)
k=m.d
if(k==null)j=null
else{i=a2.c
i===$&&A.d()
j=i.h(0,k)}h=a2.GL(m)
g=a2.as8(m)
f=a2.aNP(m)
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
if(k===D.wX)k="father"
else k=k===D.oC?"mother":"parent"
l.push("I am the "+k+" of "+B.a.i(B.d.gH(h).b)+".")}if(j!=null){k=j.c
if(k===D.wX)k="father"
else k=k===D.oC?"mother":"parent"
l.push("My "+k+" is "+B.a.i(j.b)+".")}if(l.length<3)continue
B.d.eG(l,a3)
B.d.b_(l,new C.h8o())
d=B.a.i(m.b)
a0=A.A(new A.X(s,new C.h8p(d),o),n)
B.d.eG(a0,a3)
k=A.a([d],t)
i=A.U(a0)
a1=new A.i7(a0,0,3,i.k("i7<1>"))
a1.my(a0,0,3,i.c)
B.d.u(k,a1)
B.d.eG(k,a3)
a1=C.aT8(a2,m)
i=new A.i7(l,0,4,p)
i.my(l,0,4,r)
w.push(new C.bbj(d,a1,i.d1(0),k))
if(w.length>=5)break}return w},
hBH(d){return B.a.q(d,"married to")||B.a.q(d," of ")||B.a.Z(d,"My ")?1:0},
hJY(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nr(a4),a3=new A.e6()
a3.d0(a5)
w=A.a([],x.gy)
v=x.u
u=A.a([],v)
for(t=a2.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
if(a2.GL(q).length>=2)u.push(q)}B.d.eG(u,a3)
for(s=u.length,p=x.t,o=x.s,n=x.P,m=x.fT,r=0;r<u.length;u.length===s||(0,A.H)(u),++r){l=u[r]
k=a2.GL(l)
j=A.U(k)
i=new A.i7(k,0,4,j.k("i7<1>"))
i.my(k,0,4,j.c)
h=i.d1(0)
i=A.a([],v)
for(k=t.length,j=l.a,g=0;g<t.length;t.length===k||(0,A.H)(t),++g){q=t[g]
if(q.a!==j&&!B.d.aS(h,new C.h_g(q))&&q.d!==j)i.push(q)}B.d.eG(i,a3)
k=i.length
if(k===0)continue
k=Math.min(2,k)
j=new A.i7(i,0,k,m)
j.my(i,0,k,n)
f=j.d1(0)
j=B.a.i(l.b)
k=C.aT8(a2,l)
i=A.a([],o)
for(e=h.length,g=0;g<h.length;h.length===e||(0,A.H)(h),++g)i.push(B.a.i(h[g].b))
e=A.a([],p)
for(d=h.length,g=0;g<h.length;h.length===d||(0,A.H)(h),++g)e.push(C.aT8(a2,h[g]))
d=A.a([],o)
for(a0=f.length,g=0;g<f.length;f.length===a0||(0,A.H)(f),++g)d.push(B.a.i(f[g].b))
a0=A.a([],p)
for(a1=f.length,g=0;g<f.length;f.length===a1||(0,A.H)(f),++g)a0.push(C.aT8(a2,f[g]))
w.push(new C.aaK(j,k,i,e,d,a0))
if(w.length>=3)break}return w},
lM:function lM(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bSX:function bSX(d){this.b=d
this.c=$},
bSY:function bSY(){},
bSZ:function bSZ(d){this.a=d},
fw3:function fw3(d){this.a=d},
h7Y:function h7Y(d){this.a=d},
h7Z:function h7Z(){},
h8_:function h8_(d){this.a=d},
h80:function h80(d,e){this.a=d
this.b=e},
h81:function h81(d,e,f){this.a=d
this.b=e
this.c=f},
h7X:function h7X(d,e){this.a=d
this.b=e},
h82:function h82(d){this.a=d},
h83:function h83(d){this.a=d},
h84:function h84(d,e,f){this.a=d
this.b=e
this.c=f},
h7W:function h7W(d,e){this.a=d
this.b=e},
fJR:function fJR(d,e){this.a=d
this.b=e},
auY:function auY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fZF:function fZF(){},
fZG:function fZG(){},
zL:function zL(d,e,f){this.a=d
this.b=e
this.c=f},
fFA:function fFA(d){this.a=d},
fN7:function fN7(d){this.a=d},
alF:function alF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNH:function bNH(){},
N9:function N9(d,e,f){this.a=d
this.b=e
this.c=f},
bbj:function bbj(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
h8o:function h8o(){},
h8p:function h8p(d){this.a=d},
aaK:function aaK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
h_g:function h_g(d){this.a=d},
biF:function biF(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=-0.05
_.f=_.e=!1
_.r=0},
agF:function agF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=1},
akW:function akW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akX:function akX(d,e,f,g,h){var _=this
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
bLO:function bLO(d){this.a=d},
bLJ:function bLJ(){},
bLP:function bLP(){},
bLH:function bLH(){},
bLI:function bLI(){},
bLN:function bLN(d){this.a=d},
bLK:function bLK(d,e){this.a=d
this.b=e},
bLM:function bLM(d,e){this.a=d
this.b=e},
bLL:function bLL(d,e){this.a=d
this.b=e},
bLG:function bLG(d){this.a=d},
bdP:function bdP(d,e){this.b=d
this.a=e},
R9:function R9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aCn:function aCn(d,e,f){this.b=d
this.c=e
this.a=f},
aAL:function aAL(d,e,f){this.a=d
this.b=e
this.c=f},
avy:function avy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
avz:function avz(d,e,f){var _=this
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
crR:function crR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crS:function crS(d){this.a=d},
crQ:function crQ(d){this.a=d},
crT:function crT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crU:function crU(){},
crV:function crV(d,e){this.a=d
this.b=e},
crW:function crW(){},
crX:function crX(d){this.a=d},
crN:function crN(d){this.a=d},
crO:function crO(d,e){this.a=d
this.b=e},
crP:function crP(d,e,f){this.a=d
this.b=e
this.c=f},
crI:function crI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crK:function crK(d,e){this.a=d
this.b=e},
crL:function crL(d,e){this.a=d
this.b=e},
crJ:function crJ(d,e){this.a=d
this.b=e},
crH:function crH(){},
crM:function crM(){},
bdj:function bdj(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cRU:function cRU(){},
azw:function azw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
azx:function azx(d){var _=this
_.d=$
_.e=0
_.f=1
_.y=_.x=_.w=_.r=0
_.z=d
_.Q=-1
_.ax=_.at=_.as=!1
_.ay=0
_.c=_.a=_.ch=null},
cGN:function cGN(d){this.a=d},
cGM:function cGM(d){this.a=d},
cGV:function cGV(d,e){this.a=d
this.b=e},
cGW:function cGW(d,e){this.a=d
this.b=e},
cGX:function cGX(d){this.a=d},
cGU:function cGU(d){this.a=d},
cGY:function cGY(d){this.a=d},
cGZ:function cGZ(d,e){this.a=d
this.b=e},
cH_:function cH_(){},
cH0:function cH0(d){this.a=d},
cGP:function cGP(d){this.a=d},
cGQ:function cGQ(d,e){this.a=d
this.b=e},
cGO:function cGO(d,e){this.a=d
this.b=e},
cGR:function cGR(){},
cGS:function cGS(){},
cGT:function cGT(d,e){this.a=d
this.b=e},
aAv:function aAv(){},
aHJ:function aHJ(){},
hgg(d){var w=d.a,v=d.b,u=Math.min(w/450,v/900)
return new A.bsf((w-450*u)/2,(v-900*u)/2,u)},
agt:function agt(){},
f7U:function f7U(d){this.a=d},
aLB:function aLB(d){var _=this
_.a=d
_.b=null
_.c=""
_.d=0},
fib:function fib(d){this.a=d},
amY:function amY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amZ:function amZ(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=$
_.w=e
_.z=_.y=_.x=0
_.at=_.as=_.Q=!1
_.ay=_.ax=-9
_.qs$=f
_.MG$=g
_.anM$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bTJ:function bTJ(d){this.a=d},
bTI:function bTI(){},
bTG:function bTG(d){this.a=d},
bTE:function bTE(){},
bTF:function bTF(d){this.a=d},
bTB:function bTB(d,e){this.a=d
this.b=e},
bTC:function bTC(){},
bTD:function bTD(d){this.a=d},
bTH:function bTH(d,e){this.a=d
this.b=e},
bTA:function bTA(d){this.a=d},
btY:function btY(d,e){this.b=d
this.a=e},
f7V:function f7V(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f7W:function f7W(d,e,f){this.a=d
this.b=e
this.c=f},
f7X:function f7X(d,e,f){this.a=d
this.b=e
this.c=f},
f7Y:function f7Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7Z:function f7Z(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f8_:function f8_(){},
amW:function amW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amX:function amX(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.x=_.w=_.r=_.f=0
_.y=-1
_.Q=_.z=$
_.as=e
_.ch=_.ay=_.ax=_.at=!1
_.cx=_.CW=-9
_.qs$=f
_.MG$=g
_.anM$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bTm:function bTm(){},
bTx:function bTx(d,e){this.a=d
this.b=e},
bTy:function bTy(d){this.a=d},
bTz:function bTz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTt:function bTt(){},
bTs:function bTs(d,e){this.a=d
this.b=e},
bTu:function bTu(d,e){this.a=d
this.b=e},
bTv:function bTv(){},
bTw:function bTw(d){this.a=d},
bTo:function bTo(d){this.a=d},
bTp:function bTp(d){this.a=d},
bTq:function bTq(d){this.a=d},
bTn:function bTn(d,e){this.a=d
this.b=e},
bTr:function bTr(d){this.a=d},
bku:function bku(d,e){this.b=d
this.a=e},
dt4:function dt4(){},
a2P:function a2P(d,e){this.a=d
this.b=e},
amS:function amS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amT:function amT(d,e,f,g,h,i){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=-1
_.at=_.as=_.z=_.y=_.x=0
_.ch=_.ay=_.ax=!1
_.cy=_.cx=_.CW=0
_.db=2.6
_.qs$=e
_.MG$=f
_.anM$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
bT8:function bT8(d){this.a=d},
bT7:function bT7(){},
bT6:function bT6(){},
bT0:function bT0(){},
bT1:function bT1(){},
bT5:function bT5(d,e,f){this.a=d
this.b=e
this.c=f},
bT4:function bT4(d){this.a=d},
bT2:function bT2(d,e){this.a=d
this.b=e},
bT3:function bT3(d){this.a=d},
bjU:function bjU(d,e){this.b=d
this.a=e},
aCq:function aCq(){},
bhs:function bhs(){},
aCs:function aCs(){},
bht:function bht(){},
aCt:function aCt(){},
bhu:function bhu(){},
uA(d,e,f,g,h){var w,v,u=null,t=A.p(18),s=A.a([],x.V)
s.push(new A.ad(0,B.I,f.j(0.4),B.hT,14))
w=x.p
v=A.a([],w)
if(g!=null)B.d.u(v,A.a([A.W(g,h,u,u,u,20),B.aa],w))
v.push(A.c(d,u,u,u,u,u,u,A.n(u,u,h,u,u,u,u,u,u,u,u,15,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u))
return A.ay(u,A.r(u,A.B(v,B.m,u,B.e,B.O,0,u,u),B.f,u,u,new A.q(f,u,u,t,s,u,B.o),u,u,u,u,Ab.a1U,u,u,u),B.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,u,!1,B.a3)},
hpo(d,e,f,g,h,i,j){return new C.amU(i,h,d,j,e,f,g,null)},
a7m:function a7m(d,e){this.c=d
this.a=e},
bk0:function bk0(d){this.a=d},
tQ:function tQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bT_:function bT_(d){this.a=d},
IJ:function IJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WS:function WS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bmL:function bmL(d,e){var _=this
_.d=$
_.e=0
_.f=d
_.r=e
_.c=_.a=null},
e1u:function e1u(d,e){this.a=d
this.b=e},
e1v:function e1v(d){this.a=d},
e1w:function e1w(d,e){this.a=d
this.b=e},
e1s:function e1s(d){this.a=d},
e1t:function e1t(d){this.a=d},
e1r:function e1r(d){this.a=d},
e1p:function e1p(d){this.a=d},
e1q:function e1q(d){this.a=d},
e1o:function e1o(d,e){this.a=d
this.b=e},
e1x:function e1x(d){this.a=d},
e1y:function e1y(d,e){this.a=d
this.b=e},
e1z:function e1z(d,e){this.a=d
this.b=e},
e1A:function e1A(d,e){this.a=d
this.b=e},
e1D:function e1D(d,e){this.a=d
this.b=e},
e1E:function e1E(d,e){this.a=d
this.b=e},
e1F:function e1F(d,e){this.a=d
this.b=e},
e1G:function e1G(d,e){this.a=d
this.b=e},
e1H:function e1H(d,e){this.a=d
this.b=e},
e1I:function e1I(d,e,f){this.a=d
this.b=e
this.c=f},
e1J:function e1J(d,e){this.a=d
this.b=e},
e1K:function e1K(d,e){this.a=d
this.b=e},
e1B:function e1B(d){this.a=d},
e1C:function e1C(d){this.a=d},
a0G:function a0G(d,e){this.a=d
this.b=e},
amU:function amU(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
amV:function amV(d){var _=this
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
bTk:function bTk(d){this.a=d},
bTl:function bTl(d){this.a=d},
bTj:function bTj(d){this.a=d},
bTa:function bTa(d){this.a=d},
bTb:function bTb(d){this.a=d},
bT9:function bT9(d){this.a=d},
bTg:function bTg(d,e,f){this.a=d
this.b=e
this.c=f},
bTh:function bTh(d){this.a=d},
bTd:function bTd(d,e){this.a=d
this.b=e},
bTe:function bTe(d,e,f){this.a=d
this.b=e
this.c=f},
bTi:function bTi(){},
bTf:function bTf(d,e){this.a=d
this.b=e},
bTc:function bTc(d){this.a=d},
Uw:function Uw(d,e){this.c=d
this.a=e},
amR:function amR(d){var _=this
_.e=_.d=$
_.f=d
_.c=_.a=null},
bSL:function bSL(d){this.a=d},
bSM:function bSM(d){this.a=d},
bSW:function bSW(){},
bSV:function bSV(d,e,f){this.a=d
this.b=e
this.c=f},
bSQ:function bSQ(d,e){this.a=d
this.b=e},
bSP:function bSP(d,e){this.a=d
this.b=e},
bSR:function bSR(d){this.a=d},
bSS:function bSS(d,e){this.a=d
this.b=e},
bST:function bST(d,e){this.a=d
this.b=e},
bSO:function bSO(d,e){this.a=d
this.b=e},
bSU:function bSU(d,e,f){this.a=d
this.b=e
this.c=f},
bSN:function bSN(d,e){this.a=d
this.b=e},
in9(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="(1[5-9]\\d\\d|20\\d\\d)",a4=C.ajI(a6),a5=a4.length
if(a5===0)return""
w=A.S(x.N,x.P)
for(v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
w.n(0,u.a,u)}t=A.bK(new A.Y(Date.now(),0,!1))
s=new C.fJj(w,a4)
a5=a4.length
r='Family tree "'+a6.b+'" ('+a5+" people):\n"
for(q=A.U(a4),p=q.k("X<1>"),q=q.k("cR<1,m>"),o=q.k("K.E"),n=x.s,v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
m=A.a([],n)
l=u.c
if(l!==D.zh)m.push(l===D.wX?"male":"female")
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
if(e!=null&&w.am(0,e)&&e!==f){l=w.h(0,e)
l.toString
d=s.$1(l)
l=w.h(0,e).b
k=d!=null&&d!==u.a?" and "+w.h(0,d).b:""
m.push("child of "+l+k)}a0=A.A(new A.cR(new A.X(a4,new C.fJh(u,f),p),new C.fJi(),q),o)
if(a0.length!==0)m.push("children: "+B.d.aJ(a0,", "))
l=m.length===0?"":" \u2014 "+B.d.aJ(m,"; ")
l=r+("- "+u.b+l)
a1=B.a.i(u.r)
r=a1.length
if(r!==0){l+=". Notes: "+(r>600?B.a.aw(a1,0,600)+"\u2026":a1)
r=l}else r=l
r+="\n"}return B.a.i(r.charCodeAt(0)==0?r:r)},
ina(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=C.ajI(a0),d=e.length
if(d===0)return""
w=x.N
v=A.S(w,x.P)
for(u=0;t=e.length,u<t;e.length===d||(0,A.H)(e),++u){s=e[u]
v.n(0,s.a,s)}r=new C.fJo(v,e)
q=new C.fJm(v)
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
if(d!=null&&v.am(0,d))continue
o=r.$1(s)
if(o==null)continue
d=v.h(0,o).d
if(d!=null&&v.am(0,d)&&d!==s.a){d=p.h(0,o)
d.toString
p.n(0,s.a,d)}}d=p.$ti.k("ba<2>")
d=A.d8(new A.ba(p,d),d.k("K.E"))
n=A.A(d,A.a0(d).k("ck.E"))
B.d.fA(n)
for(d=n.length,w=x.s,u=0,t="";u<n.length;n.length===d||(0,A.H)(n),++u){m=n[u]
t+="Generation "+(m+1)+"\n"
for(l=B.d.gad(e),k=new A.eo(l,new C.fJn(p,m));k.A();t=f){j=l.gN(0)
i=A.a([],w)
h=r.$1(j)
if(h!=null)i.push("married to "+v.h(0,h).b)
g=j.d
if(g!=null&&v.am(0,g)&&h!==g)i.push("child of "+v.h(0,g).b)
j=j.b
f=i.length===0?"":" \u2014 "+B.d.aJ(i,", ")
f=t+("\u2022 "+j+f+"\n")}t+="\n"}return B.a.i(t.charCodeAt(0)==0?t:t)},
i7Q(d,e,f,g){var w,v,u=C.inb(d,e)
if(u<=0||f.length<=u)return new A.ag8(!1,D.E0,f)
if(g.q(0,e.a))return new A.ag8(!1,D.E0,f)
w=A.U(f).c
v=A.cF(f,0,A.ds(u,"count",x.S),w).d1(0)
return new A.ag8(!0,A.cF(f,u,null,w).d1(0),v)},
i7R(d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=d5?d3.f:C.ajI(d3),d2=d1.length
if(d2===0)return D.hNQ
w=x.N
v=A.S(w,x.P)
for(u=0;u<d1.length;d1.length===d2||(0,A.H)(d1),++u){t=d1[u]
v.bX(0,t.a,new C.djQ(t))}s=new C.dk6(v)
d2=x.dy
r=A.S(w,d2)
q=new C.djZ(r)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
n=o.e
if(!s.$1(n)||n===o.a)continue
o=o.a
n.toString
q.$2(o,n)
q.$2(n,o)}m=new C.djY(r)
l=A.S(w,x.do)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
k=o.d
j=!0
if(s.$1(k)){i=o.a
if(k!==i){k.toString
j=m.$2(k,i)}}if(j)continue
J.bR(l.bX(0,k,new C.djR()),o)}h=new C.djX(s)
g=new C.djW(l,r)
p=v.$ti.k("ba<2>")
o=p.k("X<K.E>")
f=A.A(new A.X(new A.ba(v,p),new C.djS(h),o),o.k("K.E"))
e=f.length===0?new A.ba(v,p).gH(0):B.d.gH(f)
p=f.length
if(p>1)for(d=-1,u=0;u<f.length;f.length===p||(0,A.H)(f),++u){t=f[u]
a0=g.$2(t.a,A.aS(w))
if(a0>d){d=a0
e=t}}a1=A.aS(w)
p=x.S
a2=A.S(w,p)
a3=A.S(w,w)
a4=A.S(w,d2)
d2=x.i
a5=A.S(w,d2)
a6=A.S(w,x.d9)
a7=A.S(w,d2)
a8=A.a([],x.s)
a9=new C.dk4(new C.dk0(a1,a2,v,r,a3,l,d3,d4,a4,a5,a6),a8,A.S(p,d2),a7)
p=e.a
a9.$2(p,0)
for(o=new A.dv(v,v.r,v.e),j=a2.gamJ(a2);o.A();){b0=o.d
i=b0.a
if(a1.q(0,i))continue
b1=A.ez([i],w)
for(;h.$1(b0);b0=k){k=v.h(0,b0.d)
i=k.a
if(a1.q(0,i)||!b1.K(0,i))break}if(h.$1(b0)&&a2.am(0,b0.d)){i=a2.h(0,b0.d)
i.toString
b2=i+1}else{i=r.h(0,b0.a)
b3=A.nN(J.dM(i==null?B.M:i,j))
if(b3!=null){i=a2.h(0,b3)
i.toString
b2=i}else b2=0}a9.$2(b0.a,b2)}b4=A.S(w,x.cc)
b5=A.a([],x.M)
b6=A.S(w,d2)
b7=new C.djP(a2,new C.dk5(),b6,a3,b4,v,a4,a5,a6,b5)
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
d2=A.A(new A.cx(b4,d2),d2.k("K.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.H)(d2),++u){b8=d2[u]
c3=b4.h(0,b8)
o=c3.a
j=c3.b
b4.n(0,b8,new C.GV(o,new A.k(j.a+c2,j.b)))}for(d2=b5.length,c4=0;c4<d2;++c4){c5=b5[c4]
w=c5.b
b5[c4]=new C.L8(c5.a,new A.k(w.a+c2,w.b),c5.c,c5.d)}d2=b6.$ti.k("cx<1>")
d2=A.A(new A.cx(b6,d2),d2.k("K.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.H)(d2),++u){b8=d2[u]
o=b6.h(0,b8)
o.toString
b6.n(0,b8,o+c2)}c6=A.a([],x.dE)
a3.bM(0,new C.djT(c6,b4))
for(d2=new A.ce(a4,a4.$ti.k("ce<1,2>")).gad(0),w=x.g;d2.A();){c7=d2.d
c8=c7.a
c9=b6.h(0,c8)
if(c9==null)continue
o=A.a([],w)
for(j=J.aJ(c7.b);j.A();){i=j.gN(j)
if(b6.am(0,i)){d0=b6.h(0,i)
d0.toString
o.push(new A.k(d0,b4.h(0,i).b.b))}}for(j=B.d.gad(b5),i=new A.eo(j,new C.djU(c8));i.A();)o.push(j.gN(0).b)
if(o.length===0)continue
B.d.b_(o,new C.djV())
c6.push(new C.aLv(new A.k(c9,b4.h(0,c8).b.b+112),B.J,!1,o))}return new C.bhy(b4,c6,b5,c0+c2+24,c1+24,p,b6.h(0,p))},
hFp(d){var w=A.af("(1[5-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(d)
return w==null?null:w.b[1]},
hyA(d,e,f,g,h,i,j,k,l,m,n){return new C.a0W(k,f,j,e,l,n,m,d,g,h,i,null)},
aEk(d,e,f,g,h,i,j){return new C.blk(i,d,e,f,j,h,g,null)},
arY:function arY(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFR:function aFR(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
e39:function e39(d){this.a=d},
e38:function e38(d){this.a=d},
e3b:function e3b(d,e){this.a=d
this.b=e},
e3c:function e3c(d,e){this.a=d
this.b=e},
e3d:function e3d(d){this.a=d},
e37:function e37(d,e){this.a=d
this.b=e},
e3a:function e3a(d){this.a=d},
e3f:function e3f(d){this.a=d},
e3e:function e3e(d,e){this.a=d
this.b=e},
arS:function arS(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFO:function aFO(d,e,f){var _=this
_.d=$
_.e=d
_.f=!1
_.r=e
_.w=f
_.x=!1
_.c=_.a=_.y=null},
e2A:function e2A(d){this.a=d},
e2y:function e2y(d){this.a=d},
e2z:function e2z(d){this.a=d},
e2B:function e2B(d,e){this.a=d
this.b=e},
e2v:function e2v(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1X:function e1X(d){this.a=d},
e1Y:function e1Y(d,e){this.a=d
this.b=e},
e2e:function e2e(d){this.a=d},
e2c:function e2c(d){this.a=d},
e2d:function e2d(d,e){this.a=d
this.b=e},
e2f:function e2f(d){this.a=d},
e2g:function e2g(d,e){this.a=d
this.b=e},
e2u:function e2u(d,e){this.a=d
this.b=e},
e2b:function e2b(d){this.a=d},
e2a:function e2a(d){this.a=d},
e29:function e29(d,e){this.a=d
this.b=e},
e2r:function e2r(){},
e2s:function e2s(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2q:function e2q(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2k:function e2k(d){this.a=d},
e2l:function e2l(d,e,f){this.a=d
this.b=e
this.c=f},
e2j:function e2j(d,e){this.a=d
this.b=e},
e2m:function e2m(d,e){this.a=d
this.b=e},
e2h:function e2h(d,e){this.a=d
this.b=e},
e2i:function e2i(){},
e2n:function e2n(d,e){this.a=d
this.b=e},
e2o:function e2o(d){this.a=d},
e2p:function e2p(d,e){this.a=d
this.b=e},
e2t:function e2t(d,e){this.a=d
this.b=e},
e1L:function e1L(d,e){this.a=d
this.b=e},
e1M:function e1M(d,e){this.a=d
this.b=e},
e2D:function e2D(d,e,f){this.a=d
this.b=e
this.c=f},
e2x:function e2x(d,e,f){this.a=d
this.b=e
this.c=f},
e2w:function e2w(d){this.a=d},
e1N:function e1N(d){this.a=d},
e1O:function e1O(d){this.a=d},
e1P:function e1P(){},
e1Q:function e1Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1U:function e1U(d,e){this.a=d
this.b=e},
e1T:function e1T(d,e){this.a=d
this.b=e},
e1S:function e1S(d){this.a=d},
e1V:function e1V(d,e){this.a=d
this.b=e},
e1R:function e1R(d){this.a=d},
e2C:function e2C(d){this.a=d},
e26:function e26(){},
e27:function e27(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e25:function e25(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e21:function e21(d,e,f){this.a=d
this.b=e
this.c=f},
e20:function e20(d,e,f){this.a=d
this.b=e
this.c=f},
e1Z:function e1Z(d,e){this.a=d
this.b=e},
e22:function e22(d){this.a=d},
e23:function e23(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2_:function e2_(d,e){this.a=d
this.b=e},
e24:function e24(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e28:function e28(d,e){this.a=d
this.b=e},
e2K:function e2K(){},
e2L:function e2L(d,e){this.a=d
this.b=e},
e2M:function e2M(d){this.a=d},
e2N:function e2N(d,e){this.a=d
this.b=e},
e2G:function e2G(d){this.a=d},
e2E:function e2E(d,e){this.a=d
this.b=e},
e2H:function e2H(d,e){this.a=d
this.b=e},
e2I:function e2I(d,e){this.a=d
this.b=e},
e2J:function e2J(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2O:function e2O(d){this.a=d},
e2F:function e2F(d){this.a=d},
e1W:function e1W(d){this.a=d},
bhw:function bhw(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
djN:function djN(d){this.a=d},
djM:function djM(d,e){this.a=d
this.b=e},
djO:function djO(d){this.a=d},
djL:function djL(d,e){this.a=d
this.b=e},
fJj:function fJj(d,e){this.a=d
this.b=e},
fJk:function fJk(d){this.a=d},
fJl:function fJl(){},
fJh:function fJh(d,e){this.a=d
this.b=e},
fJi:function fJi(){},
fJo:function fJo(d,e){this.a=d
this.b=e},
fJp:function fJp(d){this.a=d},
fJq:function fJq(){},
fJm:function fJm(d){this.a=d},
fJn:function fJn(d,e){this.a=d
this.b=e},
L8:function L8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
GV:function GV(d,e){this.a=d
this.b=e},
bhy:function bhy(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
djQ:function djQ(d){this.a=d},
dk6:function dk6(d){this.a=d},
djZ:function djZ(d){this.a=d},
dk_:function dk_(){},
djY:function djY(d){this.a=d},
djR:function djR(){},
djX:function djX(d){this.a=d},
djW:function djW(d,e){this.a=d
this.b=e},
djS:function djS(d){this.a=d},
dk0:function dk0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dk1:function dk1(d){this.a=d},
dk2:function dk2(d){this.a=d},
dk3:function dk3(){},
dk4:function dk4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dk5:function dk5(){},
djP:function djP(d,e,f,g,h,i,j,k,l,m){var _=this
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
djT:function djT(d,e){this.a=d
this.b=e},
djU:function djU(d){this.a=d},
djV:function djV(){},
aLv:function aLv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhz:function bhz(d,e){this.b=d
this.a=e},
dk7:function dk7(){},
dk8:function dk8(d){this.a=d},
dk9:function dk9(d){this.a=d},
dka:function dka(){},
bll:function bll(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bgz:function bgz(d,e){this.b=d
this.a=e},
bzk:function bzk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
fnY:function fnY(d){this.a=d},
boB:function boB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
eYC:function eYC(d){this.a=d},
eYB:function eYB(d,e){this.a=d
this.b=e},
a0W:function a0W(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aEi:function aEi(){var _=this
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.as=_.Q=_.z=null
_.at=1
_.ax=0
_.ay=!1
_.c=_.a=null},
dyc:function dyc(d,e){this.a=d
this.b=e},
dyb:function dyb(d){this.a=d},
dy9:function dy9(d){this.a=d},
dya:function dya(d){this.a=d},
dyl:function dyl(d){this.a=d},
dym:function dym(d){this.a=d},
dyk:function dyk(d,e){this.a=d
this.b=e},
dyn:function dyn(){},
dyq:function dyq(d){this.a=d},
dyj:function dyj(d,e){this.a=d
this.b=e},
dyp:function dyp(){},
dyr:function dyr(d){this.a=d},
dyi:function dyi(d,e){this.a=d
this.b=e},
dys:function dys(d){this.a=d},
dyh:function dyh(d){this.a=d},
dyt:function dyt(d){this.a=d},
dyg:function dyg(d){this.a=d},
dyu:function dyu(d){this.a=d},
dyf:function dyf(d){this.a=d},
dyv:function dyv(d){this.a=d},
dye:function dye(d){this.a=d},
dyw:function dyw(d){this.a=d},
dyd:function dyd(d,e){this.a=d
this.b=e},
dyo:function dyo(d){this.a=d},
af4:function af4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
blk:function blk(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
af3:function af3(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i
_.$ti=j},
blj:function blj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dyx:function dyx(d){this.a=d},
dyy:function dyy(d,e){this.a=d
this.b=e},
aEj:function aEj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aKy:function aKy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af5:function af5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dyI:function dyI(d){this.a=d},
dyH:function dyH(){},
GQ:function GQ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
htt(d){var w=d.dd,v=x.N
return w.j5(w,new C.cgM(),v,v)},
i_t(d){var w=d.bw
if(w>=0)return w
return 5},
htv(d,e){var w,v=B.a.i(e.toLowerCase())
if(v.length===0)return null
w=C.htt(d).h(0,v)
if(w==null||w.length===0)return null
return A.bm(w)},
htu(d,e){var w=C.htv(d,e)
if(w!=null&&w.ca(new A.Y(Date.now(),0,!1)))return!0
return!1},
i_u(d,e){var w,v,u,t,s=B.a.i(e.toLowerCase())
if(s.length===0)return
w=x.N
v=A.a4(C.htt(d),w,w)
u=C.htv(d,e)
t=u!=null&&u.ca(new A.Y(Date.now(),0,!1))?u:new A.Y(Date.now(),0,!1)
v.n(0,s,t.bO(A.dG(30,0,0,0,0,0).a).ac().al())
d.dd=v},
b2b(d,e,f,g,h,i,j){var w=0,v=A.j(x.y),u,t
var $async$b2b=A.e(function(k,l){if(k===1)return A.f(l,v)
for(;;)switch(w){case 0:if(j.w){u=!0
w=1
break}t=j.a
w=3
return A.b(A.lU(t,B.K8),$async$b2b)
case 3:if(l){u=!0
w=1
break}u=A.lu(!1,f,t,!1,g.length!==0?g:"Subscribe for Family Tree access \u2014 create trees and upload photos (30 days).",B.K8,i)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b2b,v)},
cgM:function cgM(){},
i_r(){var w,v=$.ob(),u=J.eI(8,x.N)
for(w=0;w<8;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i5(u)},
JE(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$JE=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$JE)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_family_tree_backup_codes_v1",null,!1,B.bP),$async$JE)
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
return A.i($async$JE,v)},
a92(d){return C.i_s(d)},
i_s(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$a92=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$a92)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iQ("ngmy_family_tree_backup_codes_v1",A.J(["codes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d3,null),$async$a92)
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
return A.i($async$a92,v)},
cgL(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m
var $async$cgL=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:n=B.a.i(d.toLowerCase())
if(n.length===0){u=null
w=1
break}m=J
w=3
return A.b(C.JE(),$async$cgL)
case 3:t=m.ir(f),t=t.gad(t),s=x.f
case 4:if(!t.A()){w=5
break}r=t.gN(t)
q=r.b
if(s.b(q)){p=J.a2(q)
o=p.h(q,"email")
p=B.a.i(J.l(o==null?"":o).toLowerCase())===n&&J.z(p.h(q,"active"),!0)}else p=!1
if(p){u=r.a
w=1
break}w=4
break
case 5:u=null
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cgL,v)},
ON(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n
var $async$ON=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=null
w=1
break}w=3
return A.b(C.cgL(d),$async$ON)
case 3:t=f
w=t!=null?4:5
break
case 4:w=6
return A.b(C.JE(),$async$ON)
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
return A.b(C.a92(s),$async$ON)
case 9:case 8:u=t
w=1
break
case 5:n=C.i_r()
w=10
return A.b(C.JE(),$async$ON)
case 10:s=f
J.aN(s,n,A.J(["email",B.a.i(d.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=11
return A.b(C.a92(s),$async$ON)
case 11:u=n
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ON,v)},
b2a(d){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b2a=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d.toLowerCase())
if(j.length===0){w=1
break}w=3
return A.b(C.JE(),$async$b2a)
case 3:t=f
for(s=J.dm(t),r=s.gdT(t),r=r.d1(r),q=r.length,p=x.f,o=!1,n=0;n<r.length;r.length===q||(0,A.H)(r),++n){m=r[n]
l=m.b
if(p.b(l)){k=J.t(l,"email")
k=B.a.i(J.l(k==null?"":k).toLowerCase())===j}else k=!1
if(k){s.U(t,m.a)
o=!0}}w=o?4:5
break
case 4:w=6
return A.b(C.a92(t),$async$b2a)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$b2a,v)},
a93(d,e,f){var w=0,v=A.j(x.H),u
var $async$a93=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(f||B.a.i(d).length===0){w=1
break}w=6
return A.b(C.arX(d,e),$async$a93)
case 6:w=h?3:5
break
case 3:w=7
return A.b(C.ON(d),$async$a93)
case 7:w=4
break
case 5:w=8
return A.b(C.b2a(d),$async$a93)
case 8:case 4:case 1:return A.h(u,v)}})
return A.i($async$a93,v)},
arR(d,e,f,g,h,i){var w=0,v=A.j(x.y),u,t,s,r,q,p,o
var $async$arR=A.e(function(j,k){if(j===1)return A.f(k,v)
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
return A.b(C.arX(f,e),$async$arR)
case 5:k=!k
case 4:if(k){u=!1
w=1
break}w=6
return A.b(A.cg(),$async$arR)
case 6:if(!k){u=!1
w=1
break}o=J
w=7
return A.b(C.JE(),$async$arR)
case 7:q=o.t(k,t)
if(!x.f.b(q)){u=!1
w=1
break}p=J.a2(q)
if(!J.z(p.h(q,"active"),!0)){u=!1
w=1
break}p=p.h(q,"email")
u=B.a.i(J.l(p==null?"":p).toLowerCase())===s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arR,v)},
b29(d,e){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$b29=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=B.a.i(d).toUpperCase()
if(r.length===0||r==="ADMIN-LOCAL"){u=!0
w=1
break}w=3
return A.b(A.cg(),$async$b29)
case 3:if(!g){u=!1
w=1
break}q=J
w=4
return A.b(C.JE(),$async$b29)
case 4:t=q.t(g,r)
if(!x.f.b(t)){u=!1
w=1
break}s=J.a2(t)
if(!J.z(s.h(t,"active"),!0)){u=!1
w=1
break}s=s.h(t,"email")
u=B.a.i(J.l(s==null?"":s).toLowerCase())===B.a.i(e.toLowerCase())
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b29,v)},
i_v(){var w,v=$.ob(),u=J.eI(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i5(u)},
arU(d,e){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$arU=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$arU)
case 3:if(!g){u=null
w=1
break}t=C.i_v()
w=4
return A.b(A.WT(),$async$arU)
case 4:s=g
r=B.dX.aM(B.S.au(d.fz(),null))
r=B.cP.gcl().aM(r)
q=e?999:2
J.aN(s,t,A.J(["ownerEmail",d.b,"code",d.a,"payload",r,"usesRemaining",q,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(A.a94(s),$async$arU)
case 5:p=e?999:2
u=new A.a23("NGMYFTSYNC2|"+t,t,p)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arU,v)},
arT(d){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$arT=A.e(function(e,a0){if(e===1)return A.f(a0,v)
for(;;)switch(w){case 0:g=B.a.i(d)
if(g.length===0){u=null
w=1
break}w=3
return A.b(A.WT(),$async$arT)
case 3:p=a0
o=J.a2(p)
n=o.h(p,g)
if(!x.f.b(n)){u=null
w=1
break}m=J.a2(n)
l=A.aT(m.h(n,"usesRemaining"))
k=l==null?null:B.h.M(l)
if(k==null)k=0
if(k<=0){u=null
w=1
break}l=m.h(n,"ownerEmail")
j=J.l(l==null?"":l)
l=m.h(n,"code")
w=4
return A.b(C.b29(J.l(l==null?"":l),j),$async$arT)
case 4:if(!a0)$.am.$1("[family tree qr stash] owner code inactive; allowing stash restore")
m=m.h(n,"payload")
t=J.l(m==null?"":m)
if(J.aa(t)===0){u=null
w=1
break}s=null
try{r=B.cf.cF(0,B.cN.aM(t))
s=C.htw(r)}catch(f){q=A.ac(f)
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
return A.b(A.a94(p),$async$arT)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arT,v)},
htw(d){var w,v,u,t,s=null
try{w=B.S.aN(0,d,s)
if(!x.f.b(w))return s
u=J.t(w,"marker")
if(J.l(u==null?"":u)!=="ngmyFamilyTreeSync")return s
u=C.i_x(A.a4(w,x.N,x.z))
return u}catch(t){v=A.ac(t)
$.am.$1("[family tree sync] parse: "+A.v(v))
return s}},
hcc(d){var w=0,v=A.j(x.m),u,t,s
var $async$hcc=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(B.a.Z(s,"NGMYFTSYNC2|")){t=s.split("|")
if(t.length>=2){u=C.arT(t[1])
w=1
break}u=null
w=1
break}u=C.htw(s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hcc,v)},
i_x(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.h(0,"code"),h=J.l(i==null?"":i)
i=d.h(0,"ownerEmail")
w=J.l(i==null?"":i)
if(h.length===0||w.length===0)return null
v=d.h(0,"trees")
i=x.j
if(i.b(v)){u=J.cJ(v,x.f)
u=A.ct(u,new C.cgO(),u.$ti.k("K.E"),x.k)
t=A.a0(u).k("X<K.E>")
s=A.A(new A.X(u,new C.cgP(),t),t.k("K.E"))}else s=A.a([],x._)
u=d.h(0,"exportedAt")
r=A.bm(J.l(u==null?"":u))
if(r==null)r=new A.Y(Date.now(),0,!1)
q=A.S(x.N,x.d)
p=d.h(0,"familyBooks")
u=x.f
if(u.b(p))for(t=J.ir(p),t=t.gad(t),o=x.B;t.A();){n=t.gN(t)
m=J.l(n.a)
l=n.b
if(!i.b(l))continue
n=J.cJ(l,u)
n=A.ct(n,new C.cgQ(),n.$ti.k("K.E"),o)
k=A.a0(n).k("X<K.E>")
j=A.A(new A.X(n,new C.cgR(),k),k.k("K.E"))
if(j.length!==0)q.n(0,m,j)}return new C.arV(h,w,s,r,q)},
arX(d,e){var w=0,v=A.j(x.y),u,t
var $async$arX=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=!1
w=1
break}if(T.OF(e,d)){u=!0
w=1
break}t=J
w=3
return A.b(C.Bx(d),$async$arX)
case 3:u=t.cM(g)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arX,v)},
cgX(d){var w=0,v=A.j(x.bC),u,t,s
var $async$cgX=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=J
w=3
return A.b(C.Bx(d),$async$cgX)
case 3:t=s.b9(f,new C.cgY(),x.cs)
t=A.A(t,t.$ti.k("ak.E"))
B.d.b_(t,new C.cgZ())
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cgX,v)},
WU(d,e,f,g){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m
var $async$WU=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:if(B.a.i(e).length===0){u=null
w=1
break}t=!f
m=t
if(m){w=3
break}else i=m
w=4
break
case 3:w=5
return A.b(C.arX(e,d),$async$WU)
case 5:i=!i
case 4:if(i){u=null
w=1
break}w=t?6:8
break
case 6:w=9
return A.b(C.ON(e),$async$WU)
case 9:s=i
if(s==null){u=null
w=1
break}w=7
break
case 8:s="ADMIN-LOCAL"
case 7:w=10
return A.b(C.Bx(e),$async$WU)
case 10:r=i
if(g!=null&&B.a.i(g).length!==0){t=J.dM(r,new C.cgV(g))
r=A.A(t,t.$ti.k("K.E"))}t=J.a2(r)
if(t.gar(r)){u=null
w=1
break}t=t.dW(r,new C.cgW(e),x.k)
r=A.A(t,t.$ti.k("ak.E"))
q=A.S(x.N,x.d)
t=r.length,p=0
case 11:if(!(p<r.length)){w=13
break}o=r[p].a
w=14
return A.b(C.M3(e,o),$async$WU)
case 14:n=i
if(J.cM(n))q.n(0,o,n)
case 12:r.length===t||(0,A.H)(r),++p
w=11
break
case 13:u=new C.arV(s,B.a.i(e.toLowerCase()),r,new A.Y(Date.now(),0,!1),q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$WU,v)},
b2e(d,e,f,g){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$b2e=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WU(d,e,f,g),$async$b2e)
case 3:q=i
if(q==null){u=null
w=1
break}t=g!=null&&q.c.length!==0?B.d.gH(q.c).b:"all-family-trees"
s=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
s=A.aE(t,s,"_")
r=q.a
u=A.M2(A.aeP(q.fz(),null,"  "),"ngmy-family-trees-"+s.toLowerCase()+"-"+r+".ngmy.json",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b2e,v)},
b2d(d,e,f,g){var w=0,v=A.j(x.eo),u,t,s,r
var $async$b2d=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WU(d,e,f,g),$async$b2d)
case 3:r=i
if(r==null){u=null
w=1
break}w=4
return A.b(C.arU(r,f),$async$b2d)
case 4:t=i
if(t==null){u=null
w=1
break}s=t.a
u=new A.aIv(r.a,s,t.c)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b2d,v)},
WV(d,e,f,a0){var w=0,v=A.j(x.gG),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$WV=A.e(function(a1,a2){if(a1===1)return A.f(a2,v)
for(;;)switch(w){case 0:w=3
return A.b(C.hcc(a0),$async$WV)
case 3:g=a2
if(g==null){u=null
w=1
break}t=B.a.Z(B.a.i(a0),"NGMYFTSYNC2|")
s=g.b
r=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
w=!t?4:5
break
case 4:w=6
return A.b(C.arR(g.a,d,e,f,s,r),$async$WV)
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
return A.b(C.bES(e,j),$async$WV)
case 12:case 11:w=13
return A.b(C.ajq(e,j,s),$async$WV)
case 13:h=n.h(0,i)
w=h!=null&&J.cM(h)?14:15
break
case 14:w=16
return A.b(C.BG(e,i,h),$async$WV)
case 16:case 15:++m
l+=j.f.length
case 8:p.length===o||(0,A.H)(p),++k
w=7
break
case 9:if(m===0){u=null
w=1
break}u=new A.bsl(l,m,q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$WV,v)},
arV:function arV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cgT:function cgT(){},
cgU:function cgU(){},
cgS:function cgS(){},
cgO:function cgO(){},
cgP:function cgP(){},
cgQ:function cgQ(){},
cgR:function cgR(){},
cgY:function cgY(){},
cgZ:function cgZ(){},
cgV:function cgV(d){this.a=d},
cgW:function cgW(d){this.a=d},
hlv(d,e,f,g,h,i,j){var w=j.a
if(w.length===0)return A.fz(null,x.H)
return A.iy(d,new C.arW(w,e,g,i,f,h,null),!0,null,x.H)},
djK(d,e,f,g,h,i,j,k){return new C.bhv(i,e,k,j,g,f,h,d,null)},
arW:function arW(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFQ:function aFQ(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
e2X:function e2X(d){this.a=d},
e2Y:function e2Y(d,e,f){this.a=d
this.b=e
this.c=f},
e31:function e31(d,e){this.a=d
this.b=e},
e32:function e32(d){this.a=d},
e2U:function e2U(d){this.a=d},
e2V:function e2V(d,e){this.a=d
this.b=e},
e2W:function e2W(d,e){this.a=d
this.b=e},
e30:function e30(d){this.a=d},
e3_:function e3_(d,e){this.a=d
this.b=e},
e2Z:function e2Z(){},
e34:function e34(d){this.a=d},
e35:function e35(d,e){this.a=d
this.b=e},
e33:function e33(d,e){this.a=d
this.b=e},
dkb:function dkb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhx:function bhx(d,e,f){this.d=d
this.e=e
this.a=f},
aei:function aei(d,e,f){this.c=d
this.d=e
this.a=f},
bhv:function bhv(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
bhA:function bhA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a1d:function a1d(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aFP:function aFP(){var _=this
_.d=!1
_.c=_.a=_.e=null},
e2P:function e2P(d,e){this.a=d
this.b=e},
e2Q:function e2Q(d){this.a=d},
e2R:function e2R(d){this.a=d},
e2S:function e2S(d){this.a=d},
e2T:function e2T(d){this.a=d},
a1e:function a1e(d){this.a=d},
bmM:function bmM(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
e36:function e36(d,e){this.a=d
this.b=e},
b0B(d,e){return new C.b0A(d,e,null)},
b0A:function b0A(d,e,f){this.c=d
this.d=e
this.a=f},
ipD(d){if(!(d!=null&&B.a.Z(d,"ngmy:thumb:")))return null
return B.a.aX(d,11)},
ixO(d){return A.bW(B.L,null,new C.h0O(new C.un(A.Q(d).ax.a===B.H)),d,!0,!0,!0,null,!1,!1,x.N)},
hvr(d,e){return new C.auN(e,d,null)},
aT2(d,e,f,g,h,i,j){var w=C.ipD(i)
if(w!=null)return A.bB(e,new A.a6(j,f,new C.a87(w,!0,null),null),B.ap)
return A.aSr(e,B.c1,f,g,h,i,j)},
mi:function mi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a87:function a87(d,e,f){this.c=d
this.d=e
this.a=f},
bmq:function bmq(d,e){var _=this
_.e=_.d=$
_.dG$=d
_.bh$=e
_.c=_.a=null},
dPo:function dPo(d){this.a=d},
dPp:function dPp(){},
dPq:function dPq(d,e){this.a=d
this.b=e},
bmp:function bmp(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
h0O:function h0O(d){this.a=d},
h0N:function h0N(d,e){this.a=d
this.b=e},
h0M:function h0M(d,e){this.a=d
this.b=e},
h0L:function h0L(d,e){this.a=d
this.b=e},
auN:function auN(d,e,f){this.c=d
this.d=e
this.a=f},
cq9:function cq9(d,e){this.a=d
this.b=e},
aNS:function aNS(){},
ixz(d){var w=null
return A.cp(w,w,!0,w,new C.h0b(),d,w,!0,!0,x.e2)},
iyP(d,e,f,g,h){var w=null
return A.cp(w,w,!0,w,new C.h7F(h,g,f,e),d,w,!0,!0,x.N)},
ixB(d,e){var w=null
return A.cp(w,w,!0,w,new C.h0f(e),d,w,!0,!0,x.dY)},
ixA(d){var w=null
return A.cp(w,w,!0,w,new C.h0e(),d,w,!0,!0,x.c5)},
aW0:function aW0(d,e){this.a=d
this.b=e},
aW_:function aW_(d){this.a=d},
aU1:function aU1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h0b:function h0b(){},
h7F:function h7F(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h0f:function h0f(d){this.a=d},
h0e:function h0e(){},
a_R:function a_R(d,e){this.c=d
this.a=e},
aB7:function aB7(){var _=this
_.d=$
_.c=_.a=_.e=null},
dbf:function dbf(d){this.a=d},
dbg:function dbg(d){this.a=d},
dbe:function dbe(d,e){this.a=d
this.b=e},
dbh:function dbh(d){this.a=d},
dbi:function dbi(d){this.a=d},
a_Q:function a_Q(d){this.a=d},
aB6:function aB6(){this.d=$
this.c=this.a=null},
dbb:function dbb(d){this.a=d},
dbc:function dbc(d){this.a=d},
dbd:function dbd(d){this.a=d},
a_g:function a_g(d){this.a=d},
azJ:function azJ(){var _=this
_.r=_.f=_.e=_.d=$
_.w="each"
_.c=_.a=null},
cIs:function cIs(){},
cIy:function cIy(d){this.a=d},
cIz:function cIz(d){this.a=d},
cIA:function cIA(d){this.a=d},
cIx:function cIx(){},
cIB:function cIB(d){this.a=d},
cIC:function cIC(d){this.a=d},
cIw:function cIw(){},
cID:function cID(d,e){this.a=d
this.b=e},
cIv:function cIv(d,e){this.a=d
this.b=e},
cIt:function cIt(d,e){this.a=d
this.b=e},
cIE:function cIE(d){this.a=d},
cIu:function cIu(){},
cIF:function cIF(d){this.a=d},
a31:function a31(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bzc:function bzc(){this.d=$
this.c=this.a=null},
fnt:function fnt(d,e){this.a=d
this.b=e},
fnu:function fnu(d){this.a=d},
fnv:function fnv(d,e){this.a=d
this.b=e},
adj:function adj(d,e){this.a=d
this.b=e},
GE:function GE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bza:function bza(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fnr:function fnr(d,e){this.a=d
this.b=e},
azC:function azC(d,e){this.c=d
this.a=e},
bzb:function bzb(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fns:function fns(d){this.a=d},
bz9:function bz9(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aPU:function aPU(){},
aPV:function aPV(){},
bGR(d,e,f,g){var w,v=null,u=Math.abs(d),t=B.h.bb(u),s=B.n.D(B.h.R((u-t)*100),0,99),r=d<0?"-":"",q=A.o9(B.n.v(t),A.af("(\\d{1,3})(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new C.fZs(),v),p=f?34:16,o=f?18:12,n=A.a([],x.R)
if(r.length!==0)n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p*0.7,v,v,g,v,v,!0,v,v,v,v,v,v,v,v),r))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.82),v,v,v,v,v,v,v,v,o,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),"$"))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p,v,v,g,v,1.05,!0,v,-0.6,v,v,v,v,v,v),q))
w=B.a.b3(B.n.v(s),2,"0")
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.88),v,v,v,v,v,v,v,v,o,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),"."+w))
return A.KH(A.cY(n,v,v,v,v,v,v,v,v,v,v),v,v,v,v)},
aSK(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aSK=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(new A.iv().lB(85,1280,B.f4),$async$aSK)
case 3:m=e
if(m==null){u=null
w=1
break}t=5
w=8
return A.b(m.fO(),$async$aSK)
case 8:r=e
if(J.aa(r)===0){u=null
w=1
break}q=C.hvq()
w=9
return A.b(C.cq8(q,r),$async$aSK)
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
return A.i($async$aSK,v)},
aT0(d,e){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aT0=A.e(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d==null?null:B.a.i(d)
if(g==null||g.length===0){u=null
w=1
break}i=B.a.Z(g,"ngmy:ws-thumb:")
if(i){u=C.cq5(g)
w=1
break}if(!B.a.Z(g,"data:image")){u=g
w=1
break}r=5e5
if(g.length<=r){u=g
w=1
break}t=4
q=B.a.q(g,",")?B.d.gak(g.split(",")):g
p=B.cN.aM(q)
o=960
case 7:if(!(o>=96)){w=8
break}w=9
return A.b(A.Hx(p,!0,null,o).d5(0,B.fN),$async$aT0)
case 9:n=a1
w=10
return A.b(n.kY(),$async$aT0)
case 10:m=a1
w=11
return A.b(m.b.hu(B.h7),$async$aT0)
case 11:l=a1
m.b.t()
if(l==null){w=8
break}i=J.eO(B.dH.gaT(l))
k="data:image/png;base64,"+B.cP.gcl().aM(i)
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
return A.i($async$aT0,v)},
fZs:function fZs(){},
un:function un(d){this.a=d},
auM:function auM(d,e,f){this.c=d
this.d=e
this.a=f},
aHj:function aHj(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
eVM:function eVM(d,e){this.a=d
this.b=e},
eVD:function eVD(d){this.a=d},
eVE:function eVE(d){this.a=d},
eVK:function eVK(d,e){this.a=d
this.b=e},
eVJ:function eVJ(d,e){this.a=d
this.b=e},
eVG:function eVG(d,e){this.a=d
this.b=e},
eVF:function eVF(d,e){this.a=d
this.b=e},
eVH:function eVH(d){this.a=d},
eVI:function eVI(d,e){this.a=d
this.b=e},
eVL:function eVL(d,e){this.a=d
this.b=e},
eVy:function eVy(d,e){this.a=d
this.b=e},
eVC:function eVC(d){this.a=d},
eVB:function eVB(d,e){this.a=d
this.b=e},
eVA:function eVA(d){this.a=d},
eVN:function eVN(d,e){this.a=d
this.b=e},
eVO:function eVO(d,e){this.a=d
this.b=e},
eVz:function eVz(d,e){this.a=d
this.b=e},
hJB(d,e,f){var w="thumbnailPath",v=e.aj()
if(f!=null&&f.length!==0)v.n(0,w,f)
else v.U(0,w)
return A.J(["type","ngmy_worksheet_project_v1","ownerEmail",B.a.i(d),"exportedAt",new A.Y(Date.now(),0,!1).ac().al(),"project",v],x.N,x.z)},
fZt(d,e,f){var w=0,v=A.j(x.N),u
var $async$fZt=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:u=B.S.au(C.hJB(e,f,f.c),null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fZt,v)},
bGT(d,e){var w=0,v=A.j(x.N),u,t,s,r
var $async$bGT=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=C
w=4
return A.b(C.fZt(!0,d,e),$async$bGT)
case 4:w=3
return A.b(r.auK(g,d,e.a),$async$bGT)
case 3:s=g
if(s!=null){u=s.a
w=1
break}t=B.dX.aM(B.S.au(C.hJB(d,e,null),null))
u="NGMY_WS:"+B.kH.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGT,v)},
hA3(d){var w,v=d.z,u=v==null?null:B.a.i(v)
if(u!=null&&u.length!==0)return u
v=d.d
w=v==null?null:B.a.i(v)
if(w!=null&&w.length!==0)return w
return null},
hl8(d){var w,v,u,t="ngmy_worksheet_project_v1",s=B.a.i(d)
if(J.aa(s)===0)return!1
if(J.dx(s,"NGMYWSSYNC2|"))return!0
if(J.dx(s,"NGMY_WS:"))return!0
if(J.er(s,t))return!0
if(J.dx(s,"{"))try{w=B.S.aN(0,s,null)
if(x.f.b(w)){v=J.t(w,"type")
v=J.l(v==null?"":v)===t}else v=!1
if(v)return!0}catch(u){}return!1},
ivk(d){var w,v,u,t=C.hA3(d)
if(t==null)return null
if(C.hl8(t))return t
w=B.a.cd(t,"NGMYWSSYNC2|")
if(w>=0){v=B.a.i(B.a.aX(t,w))
if(C.hl8(v))return v}u=B.a.cd(t,"NGMY_WS:")
if(u>=0){v=B.a.i(B.a.aX(t,u))
if(C.hl8(v))return v}return null},
hl7(d){var w,v,u,t,s,r=null,q=B.a.i(d)
if(J.aa(q)===0)return r
if(J.dx(q,"NGMYWSSYNC2|"))return r
try{w=null
t=x.a
if(J.dx(q,"NGMY_WS:")){v=B.cf.cF(0,B.cN.aM(J.oc(q,8)))
w=t.a(B.S.aN(0,v,r))}else w=t.a(B.S.aN(0,q,r))
t=J.t(w,"type")
if(J.l(t==null?"":t)!=="ngmy_worksheet_project_v1")return r
u=J.t(w,"project")
if(!x.f.b(u))return r
t=C.heO(A.a4(u,x.N,x.z))
return t}catch(s){return r}},
bGS(d){var w=0,v=A.j(x.o),u,t,s,r
var $async$bGS=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.a.i(d)
w=B.a.Z(r,"NGMYWSSYNC2|")?3:4
break
case 3:t=r.split("|")
w=t.length>=2?5:6
break
case 5:w=7
return A.b(C.auJ(t[1]),$async$bGS)
case 7:s=f
if(s!=null&&B.a.i(s).length!==0){u=C.hl7(s)
w=1
break}case 6:u=null
w=1
break
case 4:u=C.hl7(r)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGS,v)},
hl6(d){var w=B.n.v(1000*Date.now()),v=d.b
if(B.a.i(v).length===0)v="Shared project"
return new C.lX(w,v,d.c,d.d,new A.Y(Date.now(),0,!1))},
bGn(){var w=0,v=A.j(x.o),u,t
var $async$bGn=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.Mk(),$async$bGn)
case 3:t=e
if(t==null||B.a.i(t).length===0){u=null
w=1
break}u=C.hl7(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGn,v)},
hKC(d,e,f,g){return A.bW(B.L,null,new C.h7s(f,g,e),d,!0,!0,!0,null,!1,!1,x.H)},
h7s:function h7s(d,e,f){this.a=d
this.b=e
this.c=f},
afm:function afm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eVQ:function eVQ(d,e){this.a=d
this.b=e},
eVR:function eVR(d,e){this.a=d
this.b=e},
eVS:function eVS(d,e){this.a=d
this.b=e},
eVT:function eVT(d,e){this.a=d
this.b=e},
eVP:function eVP(d){this.a=d},
auG:function auG(d,e,f){this.c=d
this.d=e
this.a=f},
bo6:function bo6(){var _=this
_.c=_.a=_.e=_.d=null},
eVt:function eVt(d,e){this.a=d
this.b=e},
eVu:function eVu(d){this.a=d},
eVv:function eVv(d){this.a=d},
auL:function auL(d){this.a=d},
aHi:function aHi(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
eVx:function eVx(d){this.a=d},
eVw:function eVw(d){this.a=d},
i2v(d,e,f,g,h){return new C.Pq(h,g,d,e,f,null)},
aMi:function aMi(d,e){this.a=d
this.b=e},
Pq:function Pq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHk:function aHk(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=0
_.c=_.a=null},
eWf:function eWf(){},
eWb:function eWb(d,e){this.a=d
this.b=e},
eWc:function eWc(d){this.a=d},
eVX:function eVX(d){this.a=d},
eVV:function eVV(d){this.a=d},
eVW:function eVW(d){this.a=d},
eW5:function eW5(d,e){this.a=d
this.b=e},
eW2:function eW2(d,e){this.a=d
this.b=e},
eW3:function eW3(d,e){this.a=d
this.b=e},
eW4:function eW4(d,e,f){this.a=d
this.b=e
this.c=f},
eW0:function eW0(d,e,f){this.a=d
this.b=e
this.c=f},
eVZ:function eVZ(d){this.a=d},
eW_:function eW_(d){this.a=d},
eW1:function eW1(d){this.a=d},
eWi:function eWi(d){this.a=d},
eWh:function eWh(d){this.a=d},
eWj:function eWj(d){this.a=d},
eWg:function eWg(d){this.a=d},
eVU:function eVU(d){this.a=d},
eVY:function eVY(d,e){this.a=d
this.b=e},
eWe:function eWe(d,e){this.a=d
this.b=e},
eWd:function eWd(d,e){this.a=d
this.b=e},
eW8:function eW8(d){this.a=d},
eW9:function eW9(d){this.a=d},
eWa:function eWa(d,e){this.a=d
this.b=e},
eW7:function eW7(d,e){this.a=d
this.b=e},
eW6:function eW6(d,e,f){this.a=d
this.b=e
this.c=f},
bAX:function bAX(){},
Bk(d){var w,v=B.a.i(d.toLowerCase())
if(v.length===0)return""
w=A.af("[^a-z0-9@._+-]",!0,!1,!1,!1)
return A.aE(v,w,"_")},
ahW(d,e,f){return C.ij0(d,e,f)},
ij0(d,e,f){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o
var $async$ahW=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(d.aE("String",e,f),$async$ahW)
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
return A.i($async$ahW,v)},
ahV(d,e){return C.ij_(d,e)},
ij_(d,e){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$ahV=A.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.U(0,e),$async$ahV)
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
return A.i($async$ahV,v)},
ihO(d,e){var w,v,u=e==null?null:B.a.i(e)
if(u!=null&&u.length!==0)return d.U8(u)
w=d.c
v=w==null?null:B.a.i(w)
if(v!=null&&v.length!==0)return d
return d},
bDL(d){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$bDL=A.e(function(e,f){if(e===1)return A.f(f,v)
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
return A.b(C.b5b(q),$async$bDL)
case 5:s=f
if(s!=null){u=s
w=1
break}w=6
return A.b(C.aT0(q,!1),$async$bDL)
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
return A.i($async$bDL,v)},
hR6(d){var w,v,u,t,s,r="unitLabel",q="each",p=A.aT(d.h(0,"price")),o=p==null?null:p
if(o==null)o=0
w=A.aT(d.h(0,"quantity"))
if(w==null)w=null
v=A.aT(d.h(0,"unitPrice"))
if(v==null)v=null
if(w!=null&&v!=null){p=d.h(0,"id")
p=J.l(p==null?"":p)
u=d.h(0,"name")
u=J.l(u==null?"":u)
t=w<=0?1:w
s=d.h(0,r)
if(B.a.i(J.l(s==null?q:s)).length===0)s=q
else{s=d.h(0,r)
s=J.l(s==null?q:s)}return new C.rI(p,u,t,v,s)}p=d.h(0,"id")
p=J.l(p==null?"":p)
u=d.h(0,"name")
return new C.rI(p,J.l(u==null?"":u),1,o,q)},
heO(d){var w,v,u,t,s=d.h(0,"items"),r=A.a([],x.C)
if(x.j.b(s)){w=J.cJ(s,x.f)
w=A.ct(w,new C.cHL(),w.$ti.k("K.E"),x.Q)
v=A.a0(w).k("X<K.E>")
r=A.A(new A.X(w,new C.cHM(),v),v.k("K.E"))}w=d.h(0,"id")
w=J.l(w==null?"":w)
v=d.h(0,"name")
v=J.l(v==null?"":v)
u=d.h(0,"thumbnailPath")
u=u==null?null:J.l(u)
t=d.h(0,"createdAt")
t=A.bm(J.l(t==null?"":t))
return new C.lX(w,v,u,r,t==null?new A.Y(Date.now(),0,!1):t)},
in5(d){var w=d==null?"":d
switch(w.toLowerCase()){case"male":case"m":return D.wX
case"female":case"f":return D.oC
default:return D.zh}},
hG_(d){switch(d.a){case 0:return"male"
case 1:return"female"
case 2:return"unknown"}},
hpp(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"id")
i=J.l(i==null?"":i)
w=d.h(0,"name")
w=J.l(w==null?"":w)
v=d.h(0,"gender")
v=C.in5(v==null?j:J.l(v))
u=d.h(0,"parentId")
u=u==null?j:J.l(u)
t=d.h(0,"spouseId")
t=t==null?j:J.l(t)
s=d.h(0,"photoPath")
s=s==null?j:J.l(s)
r=d.h(0,"notes")
r=J.l(r==null?"":r)
q=d.h(0,"birthDate")
q=J.l(q==null?"":q)
p=d.h(0,"birthPlace")
p=J.l(p==null?"":p)
o=d.h(0,"deathDate")
o=J.l(o==null?"":o)
n=d.h(0,"occupation")
n=J.l(n==null?"":n)
m=A.aT(d.h(0,"birthOrder"))
m=m==null?j:B.h.M(m)
if(m==null)m=1
l=J.z(d.h(0,"hidden"),!0)
k=A.aT(d.h(0,"visibleChildrenCap"))
k=k==null?j:B.h.M(k)
return new C.ia(i,w,v,u,t,s,r,q,p,o,n,m,l,k==null?0:k)},
in7(d){var w=d==null?"":d
switch(w.toLowerCase()){case"editor":return D.PA
case"viewer":return D.kU
default:return D.uW}},
in8(d){switch(d.a){case 1:return"editor"
case 2:return"viewer"
case 0:return"owner"}},
Hy(d,e){var w=B.a.i(d.x)
if(w.length!==0)return B.a.i(w.toLowerCase())
return B.a.i(e.toLowerCase())},
aRJ(d,e){return B.a.i(e.toLowerCase())===C.Hy(d,e)&&d.y!==D.kU},
uB(d,e){var w,v=d.y
if(v===D.kU)return!1
w=B.a.i(e.toLowerCase())
if(w===C.Hy(d,e))return!0
if(v===D.PA)return!0
v=d.e
return new A.O(v,A.hlc(),A.U(v).k("O<1,m>")).q(0,w)},
ims(d){return J.dM(d,new C.fIc()).gI(0)},
h8e(d){var w=0,v=A.j(x.y),u,t
var $async$h8e=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=J
w=3
return A.b(C.Bx(d),$async$h8e)
case 3:u=t.uQ(f,new C.h8f(d))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h8e,v)},
bES(d,e){var w=0,v=A.j(x.H),u,t
var $async$bES=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Bx(d),$async$bES)
case 3:t=g
if(J.uQ(t,new C.fFz(e))){w=1
break}if(C.ims(t)>=2)throw A.V(A.bd("You can only keep 2 shared family trees. Remove one before importing another."))
case 1:return A.h(u,v)}})
return A.i($async$bES,v)},
an0(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.h(0,"members"),g=A.a([],x.u),f=x.j
if(f.b(h)){w=J.cJ(h,x.f)
w=A.ct(w,new C.bTM(),w.$ti.k("K.E"),x.P)
v=A.a0(w).k("X<K.E>")
g=A.A(new A.X(w,new C.bTN(),v),v.k("K.E"))}u=d.h(0,"collaboratorEmails")
if(f.b(u)){w=J.b9(u,new C.bTO(),x.N)
t=A.A(w,w.$ti.k("ak.E"))}else t=A.a([],x.s)
w=d.h(0,"id")
w=J.l(w==null?"":w)
v=d.h(0,"name")
v=J.l(v==null?"":v)
s=d.h(0,"code")
s=J.l(s==null?"":s)
r=J.z(d.h(0,"isPrivate"),!1)
q=d.h(0,"createdAt")
q=A.bm(J.l(q==null?"":q))
if(q==null)q=new A.Y(Date.now(),0,!1)
p=A.aT(d.h(0,"visibleChildrenPerParent"))
p=p==null?null:B.h.M(p)
if(p==null)p=0
o=d.h(0,"ownerEmail")
o=J.l(o==null?"":o)
n=d.h(0,"localRole")
n=C.in7(n==null?null:J.l(n))
m=A.a([],x.Y)
f=J.aJ(f.b(d.h(0,"games"))?f.a(d.h(0,"games")):B.bK)
l=x.f
k=x.N
j=x.z
while(f.A()){i=f.gN(f)
if(l.b(i))m.push(A.a4(i,k,j))}return new C.le(w,v,s,!r,t,g,q,p,o,n,m)},
hGe(d){var w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(d.toUpperCase(),w,"")
w=v.length
if(w===0)return"TREE"
return w<=8?v:B.a.aw(v,0,8)},
E_(d){var w=0,v=A.j(x.gk),u,t,s,r,q,p,o,n,m,l
var $async$E_=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.T4(d),$async$E_)
case 3:l=f
if(l.length===0){u=A.a([],x.D)
w=1
break}w=4
return A.b(A.aB(),$async$E_)
case 4:t=f
w=5
return A.b(t.a7Z(0),$async$E_)
case 5:w=6
return A.b(C.fvA(t,l),$async$E_)
case 6:s=f
if(J.cM(s)){u=s
w=1
break}r=B.a.gY(B.a.i(l.toLowerCase()))
q=t.a
p=J.a2(q)
o=A.b_(p.h(q,"ngmy_worksheets_projects_v2_"+Math.abs(r)))
w=o!=null&&o.length!==0?7:8
break
case 7:n=C.hAL(o)
w=n.length!==0?9:10
break
case 9:w=11
return A.b(C.pp(l,n),$async$E_)
case 11:u=n
w=1
break
case 10:case 8:m=A.b_(p.h(q,"ngmy_worksheets_projects_v1_"+Math.abs(B.a.gY(l))))
w=m!=null&&m.length!==0?12:13
break
case 12:n=C.hAL(m)
w=n.length!==0?14:15
break
case 14:w=16
return A.b(C.pp(l,n),$async$E_)
case 16:u=n
w=1
break
case 15:case 13:u=A.a([],x.D)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$E_,v)},
fvA(d,e){return C.if8(d,e)},
if8(a8,a9){var w=0,v=A.j(x.gk),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$fvA=A.e(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a8.a
a4=J.a2(a3)
a5=A.b_(a4.h(a3,"ngmy_worksheets_index_v3_"+C.Bk(a9)))
if(a5==null||B.a.i(a5).length===0){u=A.a([],x.D)
w=1
break}t=4
r=B.S.aN(0,a5,null)
if(!x.j.b(r)){a3=A.a([],x.D)
u=a3
w=1
break}q=A.a([],x.D)
p=!1
f=J.aJ(r),e=x.N,d=x.z,a0=x.f
case 7:if(!f.A()){w=8
break}o=f.gN(f)
n=B.a.i(J.l(o))
if(J.aa(n)===0){w=7
break}m=A.b_(a4.h(a3,"ngmy_worksheet_item_v3_"+C.Bk(a9)+"_"+n))
if(m==null||m.length===0){w=7
break}t=10
l=B.S.aN(0,m,null)
if(!a0.b(l)){w=7
break}k=C.heO(A.a4(l,e,d))
w=k.a.length!==0&&k.b.length!==0?13:14
break
case 13:j=A.b_(a4.h(a3,"ngmy_worksheet_thumb_v3_"+C.Bk(a9)+"_"+n))
i=C.ihO(k,j)
a1=i.c
h=a1==null?null:B.a.i(a1)
w=h!=null&&B.a.Z(h,"data:image")?15:16
break
case 15:w=17
return A.b(C.b5b(h),$async$fvA)
case 17:g=b1
if(g!=null){i=i.U8(g)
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
case 8:J.Tf(q,new C.fvB())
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
return A.i($async$fvA,v)},
bFl(d,e){var w=0,v=A.j(x.o),u,t,s,r,q,p
var $async$bFl=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.T4(d),$async$bFl)
case 3:r=g
q=B.a.i(e)
if(r.length===0||q.length===0){u=null
w=1
break}p=J
w=4
return A.b(C.E_(r),$async$bFl)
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
return A.i($async$bFl,v)},
hAL(d){var w,v,u,t
try{w=B.S.aN(0,d,null)
if(!x.j.b(w)){v=A.a([],x.D)
return v}v=J.cJ(w,x.f)
v=A.ct(v,new C.fqV(),v.$ti.k("K.E"),x.fA)
u=A.a0(v).k("X<K.E>")
v=A.A(new A.X(v,new C.fqW(),u),u.k("K.E"))
B.d.b_(v,new C.fqX())
return v}catch(t){v=A.a([],x.D)
return v}},
pp(d,e){return C.ixp(d,e)},
ixp(b2,b3){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$pp=A.e(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.T4(b2),$async$pp)
case 3:a8=b5
if(J.aa(a8)===0){u=!1
w=1
break}w=4
return A.b(A.aB(),$async$pp)
case 4:r=b5
q=A.a([],x.s)
t=6
a2=C.Bk(a8)
p=A.b_(J.t(r.a,"ngmy_worksheets_index_v3_"+a2))
w=p!=null&&p.length!==0?9:10
break
case 9:t=12
a2=x.N
o=J.b9(x.j.a(B.S.aN(0,p,null)),new C.h0_(),a2).fI(0)
a2=J.b9(b3,new C.h00(),a2).c_(0,new C.h01())
n=A.d8(a2,a2.$ti.k("K.E"))
a2=o,a2=A.e3(a2,a2.r,A.a0(a2).c),a3=a2.$ti.c,a4=x.f
case 15:if(!a2.A()){w=16
break}a5=a2.d
m=a5==null?a3.a(a5):a5
w=!J.er(n,m)?17:18
break
case 17:a5=C.Bk(a8)
l=A.b_(J.t(r.a,"ngmy_worksheet_thumb_v3_"+a5+"_"+m))
w=19
return A.b(C.aaf(l),$async$pp)
case 19:t=21
a5=C.Bk(a8)
k=A.b_(J.t(r.a,"ngmy_worksheet_item_v3_"+a5+"_"+m))
w=k!=null&&k.length!==0?24:25
break
case 24:j=B.S.aN(0,k,null)
w=a4.b(j)?26:27
break
case 26:a5=J.t(j,"thumbnailPath")
w=28
return A.b(C.aaf(a5==null?null:J.l(a5)),$async$pp)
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
return A.b(C.ahV(r,"ngmy_worksheet_item_v3_"+C.Bk(a8)+"_"+m),$async$pp)
case 29:w=30
return A.b(C.ahV(r,"ngmy_worksheet_thumb_v3_"+C.Bk(a8)+"_"+m),$async$pp)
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
return A.b(C.bDL(h),$async$pp)
case 36:f=b5
w=f!=null&&f.length!==0?37:39
break
case 37:a4=i.a
w=40
return A.b(C.ahW(r,"ngmy_worksheet_thumb_v3_"+C.Bk(a8)+"_"+a4,f),$async$pp)
case 40:g=i.U8(f)
w=38
break
case 39:$.am.$1("[worksheets] photo not saved for "+i.a+" \u2014 saving project without thumbnail")
a4=i.a
w=41
return A.b(C.ahV(r,"ngmy_worksheet_thumb_v3_"+C.Bk(a8)+"_"+a4),$async$pp)
case 41:g=i.U8(null)
case 38:w=34
break
case 35:a4=i.a
w=42
return A.b(C.ahV(r,"ngmy_worksheet_thumb_v3_"+C.Bk(a8)+"_"+a4),$async$pp)
case 42:case 34:a4=i.a
w=43
return A.b(C.ahW(r,"ngmy_worksheet_item_v3_"+C.Bk(a8)+"_"+a4,B.S.au(g.aj(),null)),$async$pp)
case 43:e=b5
if(!e){$.am.$1("[worksheets] failed to save project "+i.a+" for "+A.v(a8))
w=31
break}J.bR(q,i.a)
w=31
break
case 32:w=44
return A.b(C.ahW(r,"ngmy_worksheets_index_v3_"+C.Bk(a8),B.S.au(q,null)),$async$pp)
case 44:d=b5
if(!d){$.am.$1("[worksheets] failed to save project index for "+A.v(a8))
u=!1
w=1
break}a3=a2.f5(b3,new C.h02(q))
a4=a3.$ti.k("cR<1,a7<m,@>>")
a7=A.A(new A.cR(a3,new C.h03(),a4),a4.k("K.E"))
a0=a7
w=45
return A.b(C.ahW(r,"ngmy_worksheets_projects_v2_"+Math.abs(B.a.gY(B.a.i(a8.toLowerCase()))),B.S.au(a0,null)),$async$pp)
case 45:w=46
return A.b(J.hQb(r),$async$pp)
case 46:if(a2.gck(b3)&&J.aa(q)===0){u=!1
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
Mu(d,e){var w=0,v=A.j(x.y),u,t,s,r
var $async$Mu=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.E_(d),$async$Mu)
case 3:t=g
s=J.cL(t)
r=s.bp(t,new C.h8d(e))
if(r===-1)s.cf(t,0,e)
else s.n(t,r,e)
u=C.pp(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Mu,v)},
bF6(d,e){var w=0,v=A.j(x.H),u
var $async$bF6=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.E_(d),$async$bF6)
case 2:u=g
J.mS(u,new C.fIG(e))
w=3
return A.b(C.pp(d,u),$async$bF6)
case 3:return A.h(null,v)}})
return A.i($async$bF6,v)},
HA(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$HA=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$HA)
case 3:l=f
k=A.a([],x._)
j=B.a.gY(B.a.i(d.toLowerCase()))
i=A.b_(J.t(l.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(j)))
if(i!=null&&i.length!==0)try{t=B.S.aN(0,i,null)
if(x.j.b(t)){j=J.cJ(t,x.f)
j=A.ct(j,new C.fMh(),j.$ti.k("K.E"),x.k)
s=A.a0(j).k("X<K.E>")
r=A.A(new A.X(j,new C.fMi(),s),s.k("K.E"))
B.d.b_(r,new C.fMj())
k=r}}catch(h){}w=4
return A.b(C.frR(d),$async$HA)
case 4:p=f
if(p==null){u=k
w=1
break}o=C.ify(k,p,d)
j=A.U(o)
s=j.k("O<1,a7<m,@>>")
s=A.A(new A.O(o,new C.fMk(),s),s.k("ak.E"))
n=B.S.au(s,null)
s=i
w=n!==(s==null?"":s)?5:6
break
case 5:w=7
return A.b(C.Sb(d,o),$async$HA)
case 7:case 6:j=j.k("X<1>")
m=A.A(new A.X(o,new C.fMl(d),j),j.k("K.E"))
if(m.length!==0)C.aRu(d,m)
u=o
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$HA,v)},
h_L(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$h_L=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Sb(d,e),$async$h_L)
case 3:t=J.dM(e,new C.h_M(d))
s=A.A(t,t.$ti.k("K.E"))
if(s.length===0){u=!0
w=1
break}u=C.aRu(d,s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h_L,v)},
a4K(d,e){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a4K=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=A.a([],x._)
w=2
return A.b(A.aB(),$async$a4K)
case 2:n=g
m=B.a.gY(B.a.i(d.toLowerCase()))
l=A.b_(J.t(n.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(m)))
if(l!=null&&l.length!==0)try{u=B.S.aN(0,l,null)
if(x.j.b(u)){m=J.cJ(u,x.f)
m=A.ct(m,new C.h88(),m.$ti.k("K.E"),x.k)
t=A.a0(m).k("X<K.E>")
s=A.A(new A.X(m,new C.h89(),t),t.k("K.E"))
o=s}}catch(k){}q=J.nG(o,new C.h8a(e))
if(B.a.i(e.x).length===0&&C.uB(e,d)){m=B.a.i(d.toLowerCase())
p=e.aGR(e.y===D.kU?D.kU:D.uW,m)}else p=e
if(q===-1)J.lG(o,0,p)
else J.aN(o,q,p)
w=3
return A.b(C.Sb(d,o),$async$a4K)
case 3:w=C.uB(p,d)?4:5
break
case 4:w=6
return A.b(C.aRt(C.Hy(p,d),p),$async$a4K)
case 6:if(!g)$.am.$1("[family_trees] cloud save failed for "+p.a+" \u2014 run supabase/family_trees_table.sql if table is missing")
case 5:return A.h(null,v)}})
return A.i($async$a4K,v)},
aRH(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$aRH=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.HA(d),$async$aRH)
case 2:u=g
t=J.cL(u)
s=A.nN(t.f5(u,new C.fIn(e)))
t.bq(u,new C.fIo(e))
w=3
return A.b(C.Sb(d,u),$async$aRH)
case 3:w=s!=null&&C.aRJ(s,d)?4:5
break
case 4:w=6
return A.b(C.fqZ(e),$async$aRH)
case 6:case 5:return A.h(null,v)}})
return A.i($async$aRH,v)},
ajI(d){var w=d.f,v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.h8j(),v),v.k("K.E"))
return w},
hiw(d,e){var w,v=d.f,u=A.nN(new A.X(v,new C.fHS(e),A.U(v).k("X<1>")))
v=C.ajI(d)
w=A.U(v).k("X<1>")
v=A.A(new A.X(v,new C.fHT(e,u),w),w.k("K.E"))
B.d.b_(v,new C.fHU())
return v},
inb(d,e){var w=e.at
if(w>0)return w
w=d.w
if(w>0)return w
return 0},
hKG(d,e){var w,v,u=e.d
if(u==null||u.length===0)return 0
w=B.d.bp(C.hiw(d,u),new C.h7G(e))
if(w>=0)return w+1
v=e.Q
return v>0?v:0},
ioH(d,e){var w
if(e==null||e.length===0)return 1
w=C.hiw(d,e)
if(w.length===0)return 1
return new A.O(w,new C.fN8(),A.U(w).k("O<1,G>")).eJ(0,B.wk)+1},
ixi(d){var w,v=C.ajI(d)
if(v.length===0)return null
w=new A.X(v,new C.h_F(),A.U(v).k("X<1>"))
if(!w.gar(0))return w.gH(0)
return B.d.gH(v)},
in6(d){return A.J(["id",d.a,"name",d.b,"gender",C.hG_(d.c),"birthDate",d.w,"birthPlace",d.x,"deathDate",d.y,"occupation",d.z,"notes",d.r,"parentId",d.d,"spouseId",d.e,"birthOrder",d.Q,"hidden",d.as,"visibleChildrenCap",d.at],x.N,x.z)},
ioC(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=x.N,a1=A.S(a0,x.P)
for(w=a3.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
a1.n(0,t.a,t)}s=A.a([],x.u)
r=A.aS(a0)
for(a0=a2.f,v=a0.length,u=0;u<a0.length;a0.length===v||(0,A.H)(a0),++u){q=a0[u]
p=q.a
r.K(0,p)
o=a1.h(0,p)
if(o==null)p=q
else{p=o.b
p=p.length!==0?p:q.b
n=o.c
n=n!==D.zh?n:q.c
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
d=q.aGM(m,f,l,k,n,e,p,i,j,h,q.f,g,d)
p=d}s.push(p)}for(a0=w.length,u=0;u<w.length;w.length===a0||(0,A.H)(w),++u){o=w[u]
if(!r.q(0,o.a))s.push(o)}a0=a3.b
a0=a0.length!==0?a0:a2.b
a1=a3.c
a1=a1.length!==0?a1:a2.c
w=a3.e
w=w.length!==0?w:a2.e
v=a2.x
v=v.length!==0?v:a3.x
return a2.cQw(a1,w,a3.d,a2.y,s,a0,v)},
Bx(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o
var $async$Bx=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$Bx)
case 3:q=f
p=B.a.gY(B.a.i(d.toLowerCase()))
o=A.b_(J.t(q.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(p)))
if(o==null||o.length===0){u=A.a([],x._)
w=1
break}try{t=B.S.aN(0,o,null)
if(!x.j.b(t)){p=A.a([],x._)
u=p
w=1
break}p=J.cJ(t,x.f)
p=A.ct(p,new C.fMe(),p.$ti.k("K.E"),x.k)
s=A.a0(p).k("X<K.E>")
p=A.A(new A.X(p,new C.fMf(),s),s.k("K.E"))
B.d.b_(p,new C.fMg())
u=p
w=1
break}catch(n){p=A.a([],x._)
u=p
w=1
break}case 1:return A.h(u,v)}})
return A.i($async$Bx,v)},
ajq(b1,b2,b3){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$ajq=A.e(function(b4,b5){if(b4===1)return A.f(b5,v)
for(;;)switch(w){case 0:a5=B.a.i(b3.toLowerCase())===B.a.i(b1.toLowerCase())
a6=a5?D.uW:D.kU
a7=C.Hy(b2,b3)
w=2
return A.b(C.Bx(b1),$async$ajq)
case 2:a8=b5
a9=J.cL(a8)
b0=a9.bp(a8,new C.h_A(b2))
w=!a5&&b0===-1?3:4
break
case 3:w=5
return A.b(C.bES(b1,b2),$async$ajq)
case 5:case 4:if(b0===-1){u=b2.aGR(a6,a7)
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
i=i!==D.zh?i:l.c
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
s.n(0,m,l.aGM(d,a3,a0,a1,i,n.as,k,e,a2,h,f,g,a4))}}r=b2.b
r=r.length!==0?r:t.b
q=b2.c
q=q.length!==0?q:t.c
m=b2.e
m=m.length!==0?m:t.e
k=s.$ti.k("ba<2>")
s=A.A(new A.ba(s,k),k.k("K.E"))
k=a5?D.uW:D.kU
u=t.cQy(q,m,b2.d,k,s,r,a7,b2.w)
a9.n(a8,b0,u)}w=6
return A.b(C.Sb(b1,a8),$async$ajq)
case 6:w=a5?7:8
break
case 7:w=9
return A.b(C.aRt(B.a.i(b3.toLowerCase()),u),$async$ajq)
case 9:case 8:return A.h(null,v)}})
return A.i($async$ajq,v)},
hBf(d,e){var w,v,u,t,s,r,q="collaboratorEmails",p="visibleChildrenPerParent",o=new A.Y(Date.now(),0,!1).ac().al(),n=B.a.i(e.toLowerCase()),m=d.f,l=A.U(m).k("O<1,a7<m,@>>"),k=A.A(new A.O(m,C.hJL(),l),l.k("ak.E"))
m=d.a
l=d.b
w=d.c
v=d.d
u=d.e
t=d.w
s=d.r
r=x.N
return A.J(["id",m,"userEmail",n,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"payload",A.J(["id",m,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"ownerEmail",n,"createdAt",s.ac().al(),"updatedAt",o],r,x.K),"createdAt",s.ac().al(),"updatedAt",o],r,x.z)},
hBg(d,e){var w=new A.Y(Date.now(),0,!1).ac().al(),v=B.a.i(e.toLowerCase()),u=d.f,t=A.U(u).k("O<1,a7<m,@>>")
u=A.A(new A.O(u,C.hJL(),t),t.k("ak.E"))
return A.J(["id",d.a,"userEmail",v,"name",d.b,"code",d.c,"isPrivate",d.d,"collaboratorEmails",d.e,"members",u,"createdAt",d.r.ac().al(),"updatedAt",w],x.N,x.z)},
icR(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="userEmail",j=J.a2(d),i=j.h(d,"payload"),h=x.f
if(h.b(i)){w=C.an0(A.a4(i,x.N,x.z))
if(w.a.length!==0&&w.f.length!==0){j=j.h(d,k)
v=B.a.i(J.l(j==null?w.x:j).toLowerCase())
u=B.a.i(e.toLowerCase())
j=w.e
j=new A.O(j,A.hlc(),A.U(j).k("O<1,m>")).c_(0,new C.frD())
t=A.A(j,j.$ti.k("K.E"))
if(u===v)s=D.uW
else s=B.d.q(t,u)?D.PA:D.kU
return w.aGR(s,v)}}r=x.j
if(!r.b(j.h(d,"members"))&&h.b(j.h(d,"data")))return C.an0(A.a4(h.a(j.h(d,"data")),x.N,x.z))
q=j.h(d,"members")
if(r.b(q)){h=J.cJ(q,h)
h=A.ct(h,new C.frE(),h.$ti.k("K.E"),x.P)
p=A.a0(h).k("X<K.E>")
o=A.A(new A.X(h,new C.frF(),p),p.k("K.E"))}else o=A.a([],x.u)
n=j.h(d,"collaboratorEmails")
if(r.b(n)){h=J.b9(n,new C.frG(),x.N).c_(0,new C.frH())
t=A.A(h,h.$ti.k("K.E"))}else t=A.a([],x.s)
h=j.h(d,k)
v=B.a.i(J.l(h==null?"":h).toLowerCase())
u=B.a.i(e.toLowerCase())
if(u===v)s=D.uW
else s=B.d.q(t,u)?D.PA:D.kU
h=j.h(d,"id")
h=J.l(h==null?"":h)
r=j.h(d,"name")
r=J.l(r==null?"":r)
p=j.h(d,"code")
p=J.l(p==null?"":p)
m=J.z(j.h(d,"isPrivate"),!1)
l=j.h(d,"createdAt")
l=A.bm(J.l(l==null?"":l))
if(l==null)l=new A.Y(Date.now(),0,!1)
j=A.aT(j.h(d,"visibleChildrenPerParent"))
j=j==null?null:B.h.M(j)
if(j==null)j=0
return new C.le(h,r,p,!m,t,o,l,j,v,s,B.cd)},
frR(a2){var w=0,v=A.j(x.eK),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$frR=A.e(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:a0=B.a.i(a2.toLowerCase())
if(J.aa(a0)===0){u=null
w=1
break}t=4
r=new C.frV()
h=x.N
g=x.z
w=7
return A.b(A.h7(A.a([A.mw("family_trees","*",null,A.J(["userEmail",a0],h,g),null,null,!0,null,null,!1,B.bP),r.$2(A.mw("family_trees","*",A.J(["collaboratorEmails",A.a([a0],x.s)],h,g),null,null,null,!0,null,null,!1,B.bP),"collaborator"),r.$2(A.mw("family_trees","*",null,A.J(["isPrivate",!1],h,g),null,null,!0,null,null,!1,B.bP),"public")],x.cl),x.fO),$async$frR)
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
j=J.l(g==null?"":g)
if(J.aa(j)!==0)J.aN(m,j,k)}l=m
h=A.a0(l).k("ba<2>")
h=A.ct(new A.ba(l,h),new C.frS(a0),h.k("K.E"),x.k)
l=A.a0(h).k("X<K.E>")
l=A.A(new A.X(h,new C.frT(),l),l.k("K.E"))
B.d.b_(l,new C.frU())
u=l
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
i=A.ac(a1)
d=J.l(i)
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
return A.i($async$frR,v)},
ify(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.a2(e)
if(j.gar(e))return d
w=B.a.i(f.toLowerCase())
v=x.N
u=j.dW(e,new C.fwm(),v).c_(0,new C.fwn())
t=A.d8(u,u.$ti.k("K.E"))
s=A.S(v,x.k)
for(v=d.length,u=w.length!==0,r=0;r<d.length;d.length===v||(0,A.H)(d),++r){q=d[r]
p=q.a
if(p.length===0)continue
o=C.Hy(q,w)
n=!1
if(u)if(o!==w){if(q.y===D.kU){m=q.e
m=!new A.O(m,A.hlc(),A.U(m).k("O<1,m>")).q(0,w)}else m=n
n=m}if(n&&!t.q(0,p))continue
s.n(0,p,q)}for(j=j.gad(e);j.A();){v=j.gN(j)
u=v.a
if(u.length===0)continue
l=s.h(0,u)
if(l==null){s.n(0,u,v)
continue}k=C.ioC(l,v)
o=C.Hy(k,w)
p=v.d
s.n(0,u,o===w?k.bfR(p,D.uW):k.bfR(p,v.y))}j=s.$ti.k("ba<2>")
j=A.A(new A.ba(s,j),j.k("K.E"))
B.d.b_(j,new C.fwo())
return j},
Sb(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$Sb=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.aB(),$async$Sb)
case 2:u=g
t=B.a.gY(B.a.i(d.toLowerCase()))
s=J.b9(e,new C.fzl(),x.a)
s=A.A(s,s.$ti.k("ak.E"))
w=3
return A.b(u.aE("String","ngmy_worksheets_family_trees_v1_"+Math.abs(t),B.S.au(s,null)),$async$Sb)
case 3:return A.h(null,v)}})
return A.i($async$Sb,v)},
aRt(d,e){return C.ikR(d,e)},
ikR(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n
var $async$aRt=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=x.Y
w=7
return A.b(A.mx("family_trees",A.a([C.hBf(e,d)],p),null,B.d3),$async$aRt)
case 7:r=g
if(r){u=!0
w=1
break}w=8
return A.b(A.mx("family_trees",A.a([C.hBg(e,d)],p),null,B.d3),$async$aRt)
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
return A.i($async$aRt,v)},
aRu(d,e){return C.ikS(d,e)},
ikS(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aRu=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(e.length===0){u=!1
w=1
break}t=4
n=A.U(e).k("O<1,a7<m,@>>")
m=n.k("ak.E")
l=A.A(new A.O(e,new C.fEM(d),n),m)
r=l
w=7
return A.b(A.mx("family_trees",r,null,B.d3),$async$aRu)
case 7:q=g
if(q){u=!0
w=1
break}k=A.A(new A.O(e,new C.fEN(d),n),m)
p=k
w=8
return A.b(A.mx("family_trees",p,null,B.d3),$async$aRu)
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
return A.i($async$aRu,v)},
fqZ(d){return C.ibZ(d)},
ibZ(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$fqZ=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){w=1
break}t=4
w=7
return A.b(A.SA("family_trees",A.J(["id",d],x.N,x.z),null,B.d3),$async$fqZ)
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
return A.i($async$fqZ,v)},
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
cHO:function cHO(){},
cHN:function cHN(){},
cHL:function cHL(){},
cHM:function cHM(){},
II:function II(d,e){this.a=d
this.b=e},
ia:function ia(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
an_:function an_(d,e){this.a=d
this.b=e},
fIc:function fIc(){},
h8f:function h8f(d){this.a=d},
fFz:function fFz(d){this.a=d},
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
bTQ:function bTQ(){},
bTP:function bTP(){},
bTM:function bTM(){},
bTN:function bTN(){},
bTO:function bTO(){},
fvB:function fvB(){},
fqV:function fqV(){},
fqW:function fqW(){},
fqX:function fqX(){},
h0_:function h0_(){},
h00:function h00(){},
h01:function h01(){},
h02:function h02(d){this.a=d},
h03:function h03(){},
h8d:function h8d(d){this.a=d},
fIG:function fIG(d){this.a=d},
fMh:function fMh(){},
fMi:function fMi(){},
fMj:function fMj(){},
fMk:function fMk(){},
fMl:function fMl(d){this.a=d},
h_M:function h_M(d){this.a=d},
h88:function h88(){},
h89:function h89(){},
h8a:function h8a(d){this.a=d},
fIn:function fIn(d){this.a=d},
fIo:function fIo(d){this.a=d},
h8j:function h8j(){},
fHS:function fHS(d){this.a=d},
fHT:function fHT(d,e){this.a=d
this.b=e},
fHU:function fHU(){},
h7G:function h7G(d){this.a=d},
fN8:function fN8(){},
h_F:function h_F(){},
fMe:function fMe(){},
fMf:function fMf(){},
fMg:function fMg(){},
h_A:function h_A(d){this.a=d},
frD:function frD(){},
frE:function frE(){},
frF:function frF(){},
frG:function frG(){},
frH:function frH(){},
frV:function frV(){},
frW:function frW(d){this.a=d},
frS:function frS(d){this.a=d},
frT:function frT(){},
frU:function frU(){},
fwm:function fwm(){},
fwn:function fwn(){},
fwo:function fwo(){},
fzl:function fzl(){},
fEM:function fEM(d){this.a=d},
fEN:function fEN(d){this.a=d},
cHP:function cHP(d,e){this.a=d
this.b=e},
cHQ:function cHQ(d,e){this.a=d
this.b=e},
aJt:function aJt(d,e,f){this.a=d
this.b=e
this.c=f},
bbx:function bbx(){this.b=this.a=0},
bbw:function bbw(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
bzd:function bzd(){},
xs(d,e){var w,v
if(d==null)return""
w=d.c7()
v=""+w.gcs()+"/"+w.gcN()+"/"+w.gcu()
if(!e)return v
return v+" "+B.a.b3(B.n.v(w.gnI()),2,"0")+":"+B.a.b3(B.n.v(w.gHr()),2,"0")},
ilZ(a5,a6,a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a5.c
J.bq(a4.save())
a4.translate(a6.a,a6.b-b0)
w=A.bX(new A.k(0,b0+a7*0.005),a7*0.06,a7*0.45)
v=B.w.j(0.22)
$.T()
u=A.L()
u.r=v.gp(0)
a5.c3(w,u)
for(w=a7*0.05,v=-a7,u=v*0.24,t=a7*0.1,s=u+a7*0.2,r=a7*0.04,q=a7*0.065,p=v*0.05,o=a7*0.14,n=p+w,m=a7*0.025,l=0;l<2;++l){k=F.fu[l]*a7*0.075
j=k-w
j=A.bv(new A.a1(j,u,j+t,s),new A.aL(r,r))
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=B.de.gp(0)
a5.ap(j,i)
k-=q
k=A.bv(new A.a1(k,p,k+o,n),new A.aL(m,m))
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=B.c.gp(0)
a5.ap(k,i)}w=v*0.16
u=v*0.52
t=a7*0.32
s=w+t
q=a7*0.09
h=A.bv(new A.a1(w,u,s,u+t),new A.aL(q,q))
q=A.L()
q.r=b2.gp(0)
a5.ap(h,q)
q=v*0.27
t=a7*0.02
t=A.bv(new A.a1(w,q,s,q+a7*0.045),new A.aL(t,t))
q=B.c.j(0.35)
s=A.L()
s.r=q.gp(0)
a5.ap(t,s)
s=v*0.47
g=new A.k(v*0.15,s)
f=new A.k(a7*0.15,s)
s=v*0.06
t=a7*0.07
a5.ag(g,g.X(0,new A.k(s,a7*0.17)),P.ahU(F.t4,t))
s=g.X(0,new A.k(s,a7*0.18))
q=A.L()
q.r=F.t4.gp(0)
a5.O(s,r,q)
e=-2.5+b3*0.5
d=f.X(0,new A.k(Math.sin(e)*a7*0.2,Math.cos(e)*a7*0.2))
a5.ag(f,d,P.ahU(F.t4,t))
w=A.L()
w.r=F.t4.gp(0)
a5.O(d,r,w)
v*=0.7
a0=new A.k(0,v)
a1=a7*0.22
if(b1===1){w=a0.X(0,new A.k(0,-a1*0.12))
u=A.L()
u.r=F.m1.gp(0)
a5.O(w,a1*1.18,u)}w=A.L()
w.r=F.t4.gp(0)
a5.O(a0,a1,w)
if(b1===0){w=A.c0(a0,a1)
u=A.L()
u.r=F.m1.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)}else if(b1===2){w=A.c0(a0,a1)
u=A.L()
u.r=F.m1.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)
for(w=v+a1*0.3,u=a1*0.2,l=0;l<2;++l){a2=F.fu[l]
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=F.m1.gp(0)
a5.O(new A.k(0+a2*a1*1.05,w),u,t)}}a3=B.h.F(a8*0.8,3)>2.85
for(w=v+a1*0.42,u=a1*0.12,t=a1*0.25,s=a8*0.7,r=a1*0.13,v+=a1*0.05,q=-a1*0.15,p=v+0,o=a1*0.15,l=0;l<2;++l){n=F.fu[l]*a1
m=0+n*0.4
if(a3){k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.b=B.ab
k.c=1.6
k.r=B.bq.gp(0)
k.d=B.bF
a5.ag(new A.k(m+q,p),new A.k(m+o,p),k)}else{k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=B.c.gp(0)
a5.O(new A.k(m,v),t,k)
k=Math.sin(s)
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=B.w.gp(0)
a5.O(new A.k(m+k*a1*0.06,p),r,j)}m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.i_.j(0.5).gp(0)
a5.O(new A.k(0+n*0.62,w),u,m)}a5.cT(A.bX(a0.X(0,new A.k(0,a1*0.5)).av(0,new A.k(0,a1*0.1)),a1*0.4,a1*0.65),0.2,2.741592653589793,!1,P.ahU(B.bq,1.8))
a4.restore()},
i2s(){var w,v=$.ob(),u=J.eI(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"WS"+B.d.i5(u)},
auH(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$auH=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auH)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_worksheet_project_qr_stashes_v1",null,!1,B.bP),$async$auH)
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
return A.i($async$auH,v)},
auI(d){return C.i2t(d)},
i2t(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$auI=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auI)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iQ("ngmy_worksheet_project_qr_stashes_v1",A.J(["stashes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d3,null),$async$auI)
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
return A.i($async$auI,v)},
auK(d,e,f){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$auK=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auK)
case 3:if(!h){u=null
w=1
break}t=B.a.i(d)
if(t.length===0){u=null
w=1
break}s=C.i2s()
w=4
return A.b(C.auH(),$async$auK)
case 4:r=h
q=B.a.i(e)
p=B.dX.aM(t)
J.aN(r,s,A.J(["ownerEmail",q,"projectId",f,"payload",B.cP.gcl().aM(p),"usesRemaining",25,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(C.auI(r),$async$auK)
case 5:u=new A.a23("NGMYWSSYNC2|"+s,s,25)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auK,v)},
auJ(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$auJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:i=B.a.i(d)
if(i.length===0){u=null
w=1
break}w=3
return A.b(A.cg(),$async$auJ)
case 3:if(!f){u=null
w=1
break}w=4
return A.b(C.auH(),$async$auJ)
case 4:q=f
p=J.a2(q)
o=p.h(q,i)
if(!x.f.b(o)){u=null
w=1
break}n=J.a2(o)
m=A.aT(n.h(o,"usesRemaining"))
l=m==null?null:B.h.M(m)
if(l==null)l=0
if(l<=0){u=null
w=1
break}n=n.h(o,"payload")
t=J.l(n==null?"":n)
if(J.aa(t)===0){u=null
w=1
break}s=null
try{s=B.cf.cF(0,B.cN.aM(t))}catch(h){r=A.ac(h)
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
return A.b(C.auI(q),$async$auJ)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auJ,v)},
hvq(){var w=new A.Y(Date.now(),0,!1).ac()
return"wst_"+(1000*w.a+w.b)+"_"+B.d6.aL(999999)},
i2u(d){var w,v,u,t,s,r,q
try{w=A.zg(d)
if(w==null)return d
v=w
if(J.MB(v)>960||J.MA(v)>960){s=v
r=J.MB(v)>=J.MA(v)?960:null
v=A.LZ(s,J.MA(v)>J.MB(v)?960:null,B.IB,r)}s=v
u=A.J2(82).A4(s,B.re)
if(J.aa(u)===0)return d
s=new Uint8Array(A.c7(u))
return s}catch(q){t=A.ac(q)
$.am.$1("[worksheet-thumb] compress failed: "+A.v(t))
return d}},
cq8(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$cq8=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0||e.length===0){u=!1
w=1
break}t=C.i2u(e)
$.cq4.n(0,s,t)
u=C.bGV(s,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cq8,v)},
b5b(d){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b5b=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(!J.dx(l,"data:image")){u=null
w=1
break}t=4
r=J.er(l,",")?B.d.gak(J.mT(l,",")):l
q=B.cN.aM(r)
if(J.aa(q)===0){u=null
w=1
break}p=C.hvq()
w=7
return A.b(C.cq8(p,q),$async$b5b)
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
return A.i($async$b5b,v)},
cq5(d){var w=0,v=A.j(x.T),u,t,s
var $async$cq5=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0){u=null
w=1
break}if(B.a.Z(s,"data:image")){u=s
w=1
break}w=3
return A.b(A.cq7(s),$async$cq5)
case 3:t=f
if(t==null||t.length===0){u=null
w=1
break}u="data:image/jpeg;base64,"+B.cP.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cq5,v)},
aaf(d){var w=0,v=A.j(x.H),u,t
var $async$aaf=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=A.hJC(d)
if(t==null){w=1
break}$.cq4.U(0,t)
w=3
return A.b(C.bGU(t),$async$aaf)
case 3:case 1:return A.h(u,v)}})
return A.i($async$aaf,v)},
bGV(d,e){return C.ivn(d,e)},
ivn(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$bGV=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(l.length===0||e.length===0){u=!1
w=1
break}t=4
n=$.aQc
w=7
return A.b(n==null?$.aQc=A.hhj():n,$async$bGV)
case 7:r=g
q=new Uint8Array(A.c7(e))
p=J.mA(r,"thumbs","readwrite")
B.iF.ms(J.mz(p,"thumbs"),q,l)
w=8
return A.b(J.oP(p),$async$bGV)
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
return A.i($async$bGV,v)},
bGU(d){return C.ivl(d)},
ivl(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bGU=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=B.a.i(d)
if(m.length===0){w=1
break}t=4
o=$.aQc
w=7
return A.b(o==null?$.aQc=A.hhj():o,$async$bGU)
case 7:r=f
q=J.mA(r,"thumbs","readwrite")
B.iF.H0(J.mz(q,"thumbs"),m)
w=8
return A.b(J.oP(q),$async$bGU)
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
return A.i($async$bGU,v)}},D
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
K=c[148]
Ae=c[126]
I=c[187]
AF=c[128]
A0=c[84]
Af=c[209]
T=c[37]
AG=c[123]
C=a.updateHolder(c[6],C)
D=c[298]
C.aqu.prototype={}
C.b0C.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c,g=h.bkb(),f=h.x!=null&&h.Ap(i).length===0
if(h.x!=null)w=f?B.b5:B.bA
else w=h.gV8()?B.bA:B.ec
v=B.a.i(h.b)
if(v.length===0)v="\u2014"
u=A.p(22)
t=A.M(D.bs6,B.r,1)
s=x.p
r=A.r(i,A.x(A.a([A.r(i,D.fsI,B.f,i,i,new A.q(B.b5.j(0.12),i,i,A.p(999),i,i,B.o),i,i,i,i,B.hx,i,i,i),B.Y,D.fY6,B.at,A.c(C.xs(new A.Y(Date.now(),0,!1),!0),i,i,i,i,i,i,D.fTV,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,D.ba0,i,i,i,i,B.Pf,i,i,i)
q=A.p(16)
p=A.M(B.bo,B.r,1)
o=A.M(B.b5.j(0.28),B.r,1)
n=A.hjA(h.d)
o=A.r(B.A,C.b0B(A.fPC(h.e,n),30),B.f,i,i,new A.q(B.nw,i,o,i,i,i,B.a6),i,56,i,i,i,i,i,56)
n=A.c(v,i,i,i,i,i,i,D.fP1,B.K,i,i)
m=A.p(14)
l=A.M(B.bo,B.r,1)
q=A.r(i,A.x(A.a([o,B.Q,n,B.bD,D.fYp,B.ad,A.r(i,A.x(A.a([D.hd6,B.bD,A.c(A.BA(h.c),i,i,i,i,i,i,D.fJG,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,l,m,i,i,B.o),i,i,i,i,B.fm,i,i,1/0)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aR,i,p,q,i,i,B.o),i,i,i,i,B.a1x,i,i,i)
p=A.p(16)
m=A.M(B.bo,B.r,1)
l=j.aTX("Original due",C.xs(h.r,!1))
n=j.aTX("Current due",C.xs(h.f,!1))
o=w.j(0.1)
k=A.p(12)
p=A.a([q,B.Y,A.r(i,A.x(A.a([l,B.Q,n,B.Y,A.r(i,A.c(h.gaO1(),i,i,i,i,i,i,A.n(i,i,w,i,i,i,i,i,i,i,i,12.5,i,i,B.u,i,i,!0,i,0.4,i,i,i,i,i,i),B.K,i,i),B.f,i,i,new A.q(o,i,i,k,i,i,B.o),i,i,i,i,B.wP,i,i,1/0),B.Y,j.cl9(),B.Q,j.c7L(g,f)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,m,p,i,i,B.o),i,i,i,i,B.bg,i,i,i)],s)
q=B.a.i(h.y)
if(q.length!==0){o=A.p(14)
n=A.M(B.bo,B.r,1)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.fZm,B.at,A.c(q,i,i,i,i,i,i,D.fOd,i,i,i)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aR,i,n,o,i,i,B.o),i,i,i,i,B.bg,i,i,1/0)],s))}if(h.gaIu()){q=A.p(14)
o=A.M(B.cI,B.r,1.6)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.hem,B.Q,A.bB(A.p(12),A.ey(new A.a6(1/0,88,A.b4(i,i,i,new A.XI(h.ax,B.a_,D.fxr,!0,3.5,i),B.aw),i),B.c,!0),B.ap)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,o,q,i,i,B.o),i,i,i,i,B.CI,i,i,i)],s))}p.push(B.ay)
p.push(D.h6C)
return A.r(i,A.x(A.a([r,new A.C(D.anq,A.x(p,B.al,i,B.e,B.j,0,B.p),i)],s),B.al,i,B.e,B.O,0,B.p),B.ap,i,i,new A.q(B.c,i,t,u,i,i,B.o),i,i,i,i,i,i,i,1/0)},
aTX(d,e){var w=null
return A.B(A.a([A.E(A.c(d,w,w,w,w,w,w,D.acH,w,w,w),1),A.c(e,w,w,w,w,w,w,D.fKJ,w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
cl9(){var w,v,u="Date paid",t=this.c
if(t.x==null)return this.abc(B.ec,u,"Not paid yet")
w=t.Ap(null).length
v=w===0?B.b5:B.bA
return this.abc(v,u,C.xs(t.x,!0))},
c7L(d,e){var w,v,u=null,t="Missed days"
if(this.c.x!=null&&e)return this.abc(B.b5,t,"None \u2014 paid on time")
w=d.length
if(w===0)return this.abc(B.b5,t,"None yet")
w=A.c("Missed days ("+w+")",u,u,u,u,u,u,D.acH,u,u,u)
v=A.U(d).k("O<1,hr>")
v=A.A(new A.O(d,new C.c9I(),v),v.k("ak.E"))
return A.x(A.a([w,B.ak,A.bY(B.bE,v,B.bp,u,6,6)],x.p),B.B,u,B.e,B.j,0,B.p)},
abc(d,e,f){var w=null
return A.B(A.a([A.E(A.c(e,w,w,w,w,w,w,D.acH,w,w,w),1),new A.cZ(1,B.cc,A.c(f,w,w,w,w,w,w,A.n(w,w,d,w,w,w,w,w,w,w,w,12.5,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.dI,w,w),w)],x.p),B.B,w,B.e,B.j,0,w,w)}}
C.bdN.prototype={
a2(d,e){new A.XI(this.b,B.a_,e,!0,3.5,null).a2(d,e)},
aH(d){return d.b!==this.b}}
C.aqH.prototype={
S(){return new C.aFj(A.a([],x.bp))},
ge4(){return this.c}}
C.aFj.prototype={
a1(){this.a3()
this.JZ()},
JZ(){var w=0,v=A.j(x.H),u,t=this,s
var $async$JZ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3Y(t.a.c),$async$JZ)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dQh(t,s))
case 1:return A.h(u,v)}})
return A.i($async$JZ,v)},
aVW(d,e){var w,v=null,u=this.a.d.a,t=u?B.a_:B.aR,s=A.n(v,v,u?B.bt:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),r=A.p(10)
u=(this.a.d.a?B.bt:B.br).j(0.22)
w=A.p(10)
return A.bC(v,new A.b7(4,r,new A.az(u,1,B.r,-1)),v,B.bg,v,v,v,v,!0,new A.b7(4,w,new A.az((this.a.d.a?B.bt:B.br).j(0.22),1,B.r,-1)),v,v,v,v,v,t,!0,v,v,v,v,new A.b7(4,A.p(10),D.b7U),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,s,d,!0,!0,!1,v,v,v,v,v,e,v,v,v,v,v,v,v,v)},
aVV(d){return this.aVW(d,null)},
QO(d){return this.coQ(d)},
coQ(d){var w=0,v=A.j(x.T),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$QO=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=d?B.R8:B.f4
w=7
return A.b(new A.iv().Dz(72,900,900,n),$async$QO)
case 7:q=f
if(q==null){u=null
w=1
break}w=8
return A.b(q.fO(),$async$QO)
case 8:p=f
n=B.cP.gcl().aM(p)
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
return A.i($async$QO,v)},
b45(d,e,f,g,h,i){var w,v,u,t,s=this,r=null,q=s.a.d.a,p=q?B.a_:B.aR,o=A.p(10),n=A.M((q?B.bt:B.br).j(0.18),B.r,1)
if(d)q=B.cW
else q=s.a.d.a?B.bt:B.br
q=A.W(e,q,r,r,r,18)
w=A.c(i,r,r,r,r,r,r,A.n(r,r,s.a.d.a?B.aR:B.aD,r,r,r,r,r,r,r,r,12.5,r,r,B.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
v=d?"Added \xb7 optional":h
if(d)u=B.cW
else u=s.a.d.a?B.bt:B.br
t=x.p
u=A.E(A.x(A.a([w,A.c(v,r,r,r,r,r,r,A.n(r,r,u,r,r,r,r,r,r,r,r,10.5,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t),B.B,r,B.e,B.j,0,B.p),1)
v=A.fP(r,r,r,r,r,r,r,r,r,r,r,B.cW,r,r,r,r,r,r,r,r,r,r,r,r,r,B.cy)
q=A.a([q,B.aa,u,A.bM(!1,A.c(d?"Change":"Add",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,f,r,v)],t)
if(d)q.push(A.aK(r,r,r,r,A.W(B.cF,s.a.d.a?B.bt:B.br,r,r,r,18),r,r,r,g,r,r,r,r,r,B.cy))
return A.r(r,A.B(q,B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(p,r,n,o,r,r,B.o),r,r,r,B.k_,D.bF5,r,r,r)},
Es(d){return this.bEg(d)},
bEf(){return this.Es(null)},
bEg(a5){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Es=A.e(function(a6,a7){if(a6===1)return A.f(a7,v)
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
m=A.cb(a4.gcu(),a4.gcs(),a4.gcN(),0,0,0,0,0)}else{a4=a5.f
m=A.cb(a4.gcu(),a4.gcs(),a4.gcN(),0,0,0,0,0)}a2.a=m
l=a3?null:a5.as
a2.b=l==null?"":l
k=a3?null:a5.at
a2.c=k==null?"":k
a4=a3?null:a5.ax
if(a4==null)a4=[]
j=A.bA(a4,!0,x.cT)
i=a3?null:A.hjA(a5.d)
a2.d=i
h=a3?null:B.a.i(a5.e)
if(h==null)h=""
a2.e=h
if(h.length===0&&i!=null)a2.e=i===B.xA?"\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1":"\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"
a4=t.c
a4.toString
w=3
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",a4,new C.dQ0(),new C.dQ1(a2,t,a5,r,new C.dQ2(a2,t),o,n,j),B.eR,!0,x.y),$async$Es)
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
break}if(f.length===0||e<=0){t.c.L(x.q).f.T(D.fDW)
w=1
break}a0=a2.d
if(a0==null){t.c.L(x.q).f.T(D.fCC)
w=1
break}a1=A.fPC(a2.e,a0)
w=a3?4:6
break
case 4:a3=t.a.c
a4=Date.now()
s=a2.a
q=a2.b
a2=a2.c
p=a0===B.xA?"male":"female"
w=7
return A.b(A.ajH(a3,A.hs8(0,e,a1,null,"",s,p,"iou_"+1000*a4,q,d,null,null,f,a2,j)),$async$Es)
case 7:w=5
break
case 6:a5.b=f
a5.c=e
a5.y=d
a5.as=a2.b
a5.at=a2.c
a5.d=a0===B.xA?"male":"female"
a5.e=a1
a3=a5.ax
B.d.a6(a3)
B.d.u(a3,j)
a3=a2.a
a3=A.cb(a3.gcu(),a3.gcs(),a3.gcN(),0,0,0,0,0)
a4=a5.f
if(!a3.B(0,A.cb(a4.gcu(),a4.gcs(),a4.gcN(),0,0,0,0,0)))a5.cSR(a2.a)
w=8
return A.b(A.ajH(t.a.c,a5),$async$Es)
case 8:case 5:w=9
return A.b(t.JZ(),$async$Es)
case 9:case 1:return A.h(u,v)}})
return A.i($async$Es,v)},
aWx(d,e,f,g){var w,v,u,t,s,r,q,p=null
if(g)w=B.cW.j(0.14)
else w=this.a.d.a?B.a_:B.aR
v=A.p(12)
u=A.p(12)
t=A.p(12)
if(g)s=B.cW
else s=(this.a.d.a?B.bt:B.br).j(0.2)
s=A.M(s,B.r,g?1.5:1)
r=C.b0B(d,18)
if(g)q=B.cW
else q=this.a.d.a?B.aR:B.aD
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.r(p,A.B(A.a([r,B.b9,A.c(e,p,p,p,p,p,p,A.n(p,p,q,p,p,p,p,p,p,p,p,13,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.m,p,B.bb,B.j,0,p,p),B.f,p,p,new A.q(p,p,s,t,p,p,B.o),p,p,p,p,B.bX,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,f,p,p,p,p,p,p,p),B.f,w,0,p,p,p,p,p,B.aj)},
Tp(d){return this.cGL(d)},
cGL(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Tp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d.x!=null?3:5
break
case 3:d.x=null
w=4
break
case 5:s=t.c
s.toString
w=6
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",s,new C.dQk(),new C.dQl(t,d),B.h2,!0,x.y),$async$Tp)
case 6:if(f!==!0){w=1
break}s=Date.now()
d.x=new A.Y(s,0,!1)
case 4:w=7
return A.b(A.ajH(t.a.c,d),$async$Tp)
case 7:w=8
return A.b(t.JZ(),$async$Tp)
case 8:case 1:return A.h(u,v)}})
return A.i($async$Tp,v)},
QN(d,e){return this.bP7(0,e)},
bP7(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$QN=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.m4(s,"Cancel","Delete",e.b+" \xb7 "+A.BA(e.c)+" will be removed from this device.","Delete this debt?"),$async$QN)
case 3:if(!g){w=1
break}w=4
return A.b(C.fIu(t.a.c,e.a),$async$QN)
case 4:w=5
return A.b(t.JZ(),$async$QN)
case 5:case 1:return A.h(u,v)}})
return A.i($async$QN,v)},
ah_(d){return this.ciB(d)},
ciB(d){var w=0,v=A.j(x.H),u=this,t
var $async$ah_=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.bW(B.L,null,new C.dQe(u,d),t,!0,!0,!1,null,!1,!1,x.H),$async$ah_)
case 2:return A.h(null,v)}})
return A.i($async$ah_,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.eGz
w=J.dM(m.d,new C.dQm())
v=A.A(w,w.$ti.k("K.E"))
w=J.dM(m.d,new C.dQn())
u=A.A(w,w.$ti.k("K.E"))
t=B.d.cL(v,0,new C.dQo())
w=A.p(18)
s=m.a.d.a
r=s?D.cES:D.aEH
q=A.M(s?B.cW.j(0.35):B.cW.j(0.18),B.r,1)
s=A.r(l,D.c5P,B.f,l,l,new A.q(B.cW.j(m.a.d.a?0.28:0.14),l,l,A.p(12),l,l,B.o),l,38,l,l,l,l,l,38)
p=x.p
s=A.B(A.a([s,B.ar,A.E(A.c("Cashier",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aR:B.aD,l,l,l,l,l,l,l,l,18,l,l,B.u,l,l,!0,l,-0.2,l,l,l,l,l,l),l,l,l),1),A.aI(!1,B.a4,!0,A.p(12),A.aM(!1,A.p(12),!0,D.eFR,l,!0,l,l,l,l,l,l,l,l,l,l,l,new C.dQp(m),l,l,l,l,l,l,l),B.f,B.cW,0,l,l,l,l,l,B.aj)],p),B.m,l,B.e,B.j,0,l,l)
o=A.E(m.cCO("Open",""+v.length),1)
n=v.length===0?"$0.00":A.BA(t)
r=A.a([A.r(l,A.x(A.a([s,B.ad,A.B(A.a([o,B.aa,A.E(m.ba2(v.length!==0,"Owed",n),1)],p),B.m,l,B.e,B.j,0,l,l)],p),B.B,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(l,l,q,w,l,new A.ab(B.aC,B.aH,B.x,r,l,l),B.o),l,l,l,l,B.anl,l,l,l),B.ay],p)
if(J.ca(m.d)){w=m.a.d.a
s=w?B.ei:B.c
q=A.p(18)
o=A.M((w?B.bt:B.br).j(0.12),B.r,1)
n=A.r(l,D.c0F,B.f,l,l,new A.q(B.cW.j(0.12),l,l,A.p(16),l,l,B.o),l,52,l,l,l,l,l,52)
w=A.c("Nobody owes you yet",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aR:B.aD,l,l,l,l,l,l,l,l,15,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)
r.push(A.r(l,A.x(A.a([n,B.ad,w,B.at,A.c("Add a name, amount, and pay-by date.",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bt:B.br,l,l,l,l,l,l,l,l,12.5,l,l,l,l,1.35,!0,l,l,l,l,l,l,l,l),B.K,l,l)],p),B.m,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(s,l,o,q,l,l,B.o),l,l,l,l,D.bHO,l,l,1/0))}else{w=m.gco5()
s=A.A(new A.O(v,w,A.U(v).k("O<1,w>")),x.l)
if(u.length!==0){q=A.a([B.ak,new A.C(D.bJq,A.c("Paid",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bt:B.br,l,l,l,l,l,l,l,l,12,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l)],p)
B.d.u(q,new A.O(u,w,A.U(u).k("O<1,w>")))
B.d.u(s,q)}B.d.u(r,s)}return A.x(r,B.al,l,B.e,B.j,0,B.p)},
ba2(d,e,f){var w,v=this,u=null,t=v.a.d.a?B.w.j(0.22):B.c.j(0.85),s=A.p(14),r=A.M((v.a.d.a?B.bt:B.br).j(0.12),B.r,1),q=A.c(e,u,u,u,u,u,u,A.n(u,u,v.a.d.a?B.bt:B.br,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
if(d)w=B.cW
else w=v.a.d.a?B.aR:B.aD
return A.r(u,A.x(A.a([q,B.bD,A.c(f,u,1,B.a2,u,u,u,A.n(u,u,w,u,u,u,u,u,u,u,u,16,u,u,B.u,u,u,!0,u,-0.2,u,u,u,u,u,u),u,u,u)],x.p),B.B,u,B.e,B.j,0,B.p),B.f,u,u,new A.q(t,u,r,s,u,u,B.o),u,u,u,u,B.ek,u,u,u)},
cCO(d,e){return this.ba2(!1,d,e)},
co6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.Ap(j).length,h=d.bjr()
if(d.x!=null){w=d.Ap(j).length
v=w===0?B.cW:B.bA}else if(d.gV8())v=B.bA
else{if(h)w=B.cW
else w=k.a.d.a?B.bt:B.br
v=w}if(d.x!=null){w=d.Ap(j).length
u=d.x
if(w===0){u.toString
t="Paid on time \xb7 "+C.xs(u,!1)}else{u.toString
t="Paid "+C.xs(u,!1)+" \xb7 "+i+" missed"}}else if(h)t="Pays tomorrow"
else{w=d.f
t=i>0?"Due "+C.xs(w,!1)+" \xb7 "+i+" missed":"Due "+C.xs(w,!1)}w=k.a.d.a?B.ei:B.c
u=A.p(18)
if(d.gV8()&&d.x==null)s=B.bA.j(0.35)
else s=(k.a.d.a?B.bt:B.br).j(0.12)
s=A.M(s,B.r,1)
r=k.a.d.a?j:A.a([new A.ad(0,B.I,B.w.j(0.04),B.cZ,12)],x.V)
q=A.p(18)
p=k.a.d.a?B.bu:B.nw
o=A.M(d.gV8()&&d.x==null?B.bA.j(0.45):B.cW.j(0.28),B.r,1.4)
n=d.x!=null?0.55:1
m=A.hjA(d.d)
o=A.r(B.A,A.d1(C.b0B(A.fPC(d.e,m),24),n),B.f,j,j,new A.q(p,j,o,j,j,j,B.a6),j,46,j,j,j,j,j,46)
p=d.b
n=k.a.d.a?B.aR:B.aD
m=x.p
n=A.a([new A.cZ(1,B.cc,A.c(p,j,1,B.a2,j,j,j,A.n(j,j,n.j(d.x!=null?0.6:1),j,j,j,j,j,j,j,j,14.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j)],m)
if(B.a.i(d.as).length!==0||B.a.i(d.at).length!==0||d.gaIu())B.d.u(n,A.a([B.eh,A.W(B.a3A,B.cW.j(0.8),j,j,j,14)],m))
p=A.E(A.x(A.a([A.B(n,B.m,j,B.e,B.j,0,j,j),B.cT,A.c(t,j,1,B.a2,j,j,j,A.n(j,j,v,j,j,j,j,j,j,j,j,11.5,j,j,B.P,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],m),B.B,j,B.e,B.j,0,B.p),1)
n=A.BA(d.c)
l=k.a.d.a?B.aR:B.aD
n=A.c(n,j,j,j,j,j,j,A.n(j,j,l.j(d.x!=null?0.55:1),j,j,j,j,j,j,j,j,14,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
return A.r(j,A.aI(!1,B.a4,!0,j,A.aM(!1,q,!0,new A.C(A5.an6,A.B(A.a([o,B.bc,p,B.aa,A.x(A.a([n,B.bD,A.W(B.eT,(k.a.d.a?B.bt:B.br).j(0.5),j,j,j,18)],m),B.dA,j,B.e,B.j,0,B.p)],m),B.m,j,B.e,B.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dQg(k,d),j,j,j,j,j,j,j),B.f,B.L,0,j,j,j,j,j,B.aj),B.f,j,j,new A.q(w,j,s,u,r,j,B.o),j,j,j,B.d7,j,j,j,j)}}
C.uZ.prototype={}
C.amO.prototype={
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
n.push(A.ay(a0,A.r(a0,A.W(B.cF,t?a1.f:B.c,a0,a0,a0,17),B.f,a0,a0,new A.q(m,a0,l,a0,a0,a0,B.a6),a0,30,a0,a0,a0,a0,a0,30),B.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,d.f,a0,a0,a0,a0,a0,a0,!1,B.a3))
m=v?B.a5:B.A
l=A.a([],o)
k=a1.r
j=k.length!==0
if(j&&!v)l.push(new A.C(B.iA,A.c(k,a0,a0,a0,a0,a0,a0,A.n(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
i=a1.f
h=a1.x
g=h?"Georgia":a0
f=a2?16:19
a2=a2?2.2:0.5
l.push(A.c(a3,a0,1,a0,a0,!1,a0,A.n(a0,a0,i,a0,a0,a0,a0,a0,g,a0,a0,f,a0,a0,B.u,a0,a0,!0,a0,a2,a0,a0,a0,t?a0:D.aAO,a0,a0),a0,a0,a0))
if(j&&!v)l.push(new A.C(Al.CX,A.c(k,a0,a0,a0,a0,a0,a0,A.n(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
a2=A.a([new A.dy(B.dt,m,B.f,A.B(l,B.m,a0,B.e,B.O,0,a0,a0),a0)],o)
v=d.e
m=B.a.i(v)
if(m.length!==0){m=i.j(0.65)
a2.push(new A.C(B.amP,A.c(v,a0,1,B.a2,a0,a0,a0,A.n(a0,a0,m,a0,a0,a0,a0,a0,a0,a0,a0,10,h?B.cJ:B.bi,a0,a0,a0,a0,!0,a0,0.8,a0,a0,a0,a0,a0,a0),w,a0,a0),a0))}n.push(A.E(new A.C(B.fF,A.x(a2,u,a0,B.e,B.O,0,B.p),a0),1))
n.push(D.fyd)
a2=A.a([A.B(n,B.m,a0,B.e,B.j,0,a0,a0)],o)
w=d.r
if(w!=null)B.d.u(a2,A.a([new A.C(B.uM,A.r(a0,a0,B.f,a0,a0,new A.q(a0,a0,a0,a0,a0,new A.ab(B.a5,B.a9,B.x,A.a([B.L,r.j(0.75),B.L],x.O),a0,a0),B.o),a0,1,a0,a0,a0,a0,a0,a0),a0),w],o))
e=new A.C(B.lj,A.x(a2,B.m,a0,B.e,B.O,0,B.p),a0)
if(a1.z){a2=A.p(t?9:19)
e=A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,A.M(r.j(0.45),B.r,1),a2,a0,a0,B.o),a0,a0,a0,B.h4,a0,a0,a0,a0)}return A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,q,s,p,new A.ab(B.aC,B.aH,B.x,a1.d,a0,a0),B.o),a0,a0,a0,D.bFB,a0,a0,a0,a0)}}
C.aXi.prototype={
C(d){var w,v,u,t,s,r,q=null,p=this.c,o=this.e,n=A.r(q,q,B.f,o.j(0.28),q,q,q,1,q,q,q,q,q,q),m=x.p,l=A.a([],m),k=p.r,j=k.length!==0
if(j)l.push(A.c(k,q,q,q,q,q,q,A.n(q,q,o.j(0.55),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
w=p.y
v=this.d
if(w)v=v.toUpperCase()
u=p.w===B.aP?B.aP:B.K
t=o.j(0.6)
s=p.x?"Georgia":q
r=w?1.6:0.6
l.push(A.E(A.c(v,q,1,B.a2,q,q,q,A.n(q,q,t,q,q,q,q,q,s,q,q,10.5,w?B.bi:B.cJ,q,B.P,q,q,!0,q,r,q,q,q,q,q,q),u,q,q),1))
if(j)l.push(A.c(k,q,q,q,q,q,q,A.n(q,q,o.j(0.55),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
o=A.a([A.B(l,B.m,q,B.e,B.j,0,q,q),B.cT,n],m)
if(p.z)o.push(new A.C(B.py,n,q))
return new A.C(B.d7,A.x(o,B.m,q,B.e,B.O,0,B.p),q)}}
C.Uv.prototype={
S(){return new C.bhq()}}
C.bhq.prototype={
gc2q(){var w=this.d
return w===$?this.d=this.a.c:w},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.aG(d,n,x.w).w,l=x.p,k=A.a([D.eGu,D.eGA],l)
for(w=0;w<8;++w){v=D.a5I[w]
u=o.d
if(u===$){u=o.d=o.a.c
t=u}else t=u
s=v.a
r=u===s?B.Ip:B.zM
q=t===s
r=A.W(r,q?B.eZ:B.bV,n,n,n,17)
q=q?B.c:B.af
r=A.a([r,B.b9,A.c(v.b,n,n,n,n,n,n,new A.I(!0,q,n,n,n,n,13.5,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.aa,new A.bz(1,B.b6,A.c(v.c,n,1,B.a2,n,n,n,B.vW,n,n,n),n)],l)
u=o.d
if((u===$?o.d=o.a.c:u)===s){s=new A.aL(24,24)
p=new A.az(B.eZ,2,B.r,-1)
s=new A.q(n,n,new A.bD(p,p,p,p),new A.bb(s,s,s,s),n,n,B.o)}else s=n
q=o.a
k.push(A.ay(n,new A.C(B.fh,A.x(A.a([new A.C(B.mX,new A.c1(B.aK,B.e,B.j,B.m,n,B.p,n,0,r,n),n),A.r(n,new A.du(!0,new C.amO(v,q.d,q.e,new C.diE(),n,n),n),B.f,n,n,s,n,n,n,n,n,n,n,n)],l),B.B,n,B.e,B.j,0,B.p),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.diF(o,v),n,n,n,n,n,n,!1,B.a3))}k.push(new A.C(D.bFY,A.bS(D.hjQ,n,new C.diG(o,d),A.br(B.b2,n,n,n,n,B.p1,n,n,new A.bc(A.p(16),B.a1),n,n,n)),n))
return A.bo(!0,new A.cU(new A.aZ(0,1/0,0,m.a.b*0.9),A.cj(k,n,n,D.bKj,n,n,B.ah,!0),n),!0,!1,B.ae,!0,!0)}}
C.nK.prototype={
aj(){var w=this
return A.J(["id",w.a,"title",w.b,"body",w.c,"updatedAt",w.d.ac().al()],x.N,x.z)},
bg2(d,e,f){return new C.nK(this.a,e,d,f)}}
C.IH.prototype={
xy(d,e,f,g,h,i,j,k,a0,a1,a2,a3){var w=this,v=k==null?w.a:k,u=a2==null?w.b:a2,t=a0==null?w.c:a0,s=e==null?w.d:e,r=f==null?w.e:f,q=a3==null?w.f:a3,p=i==null?w.r:i,o=g==null?w.w:g,n=a1==null?w.x:a1,m=d==null?w.y:d,l=j==null?w.z:j
return new C.IH(v,u,t,s,r,q,p,o,n,m,l,h==null?w.Q:h)},
aGC(d){var w=null
return this.xy(w,w,w,w,w,d,w,w,w,w,w,w)},
cOr(d){var w=null
return this.xy(w,w,w,w,d,w,w,w,w,w,w,w)},
bg0(d,e,f){var w=null
return this.xy(d,w,w,w,w,w,w,w,e,w,f,w)},
cP5(d){var w=null
return this.xy(w,w,w,w,w,w,d,w,w,w,w,w)},
cPe(d){var w=null
return this.xy(w,w,w,w,w,w,w,w,w,d,w,w)},
cOp(d){var w=null
return this.xy(w,w,w,d,w,w,w,w,w,w,w,w)},
cPg(d){var w=null
return this.xy(w,w,w,w,w,w,w,w,w,w,w,d)},
cOm(d){var w=null
return this.xy(w,w,d,w,w,w,w,w,w,w,w,w)},
cOh(d){var w=null
return this.xy(w,d,w,w,w,w,w,w,w,w,w,w)},
GQ(d){var w=null
return this.xy(w,w,w,w,w,w,w,d,w,w,w,w)},
cPp(d,e,f,g,h,i,j,k,l,m,n){return this.xy(d,e,f,g,null,h,i,j,k,l,m,n)},
aj(){var w=this
return A.J(["style",w.a,"title",w.b,"subtitle",w.c,"emblem",w.d,"foil",w.e,"titleSize",w.f,"position",w.r,"frame",w.w,"texture",w.x,"author",w.y,"ribbon",w.z,"header",w.Q],x.N,x.z)},
cLX(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="title",m="subtitle",l=new C.bSx(d),k=A.aT(d.h(0,"emblem")),j=k==null?o:B.h.M(k),i=A.aT(d.h(0,"titleSize"))
if(i==null)i=o
k=l.$2("style",f)
w=typeof d.h(0,n)=="string"&&B.a.i(A.cV(d.h(0,n))).length!==0?B.a.i(A.cV(d.h(0,n))):o
v=typeof d.h(0,m)=="string"?B.a.i(A.cV(d.h(0,m))):o
u=j!=null&&j>=0&&j<e?j:o
t=l.$2("foil",D.Ee.geE(D.Ee))
s=i==null?o:B.h.D(i,18,36)
r=l.$2("position",D.a7u)
q=l.$2("frame",D.a6M)
l=l.$2("texture",D.a6I)
p=typeof d.h(0,"author")=="string"?B.a.i(A.cV(d.h(0,"author"))):o
return this.cPp(p,u,t,q,r,A.qN(d.h(0,"ribbon"))?A.DI(d.h(0,"ribbon")):o,k,v,l,w,s)}}
C.a0d.prototype={
S(){return new C.aCo(A.a([],x.I),D.Pz)},
ge4(){return this.c}}
C.aCo.prototype={
a1(){var w,v=this
v.a3()
v.f=A.Aq(0,1)
w=$.aA()
v.z=new A.aw(B.az,w)
v.Q=new A.aw(B.az,w)
v.ln()
w=v.a
C.bFh(w.c,w.d).bD(new C.djo(v),x.fL)},
t(){var w,v,u=this
if($.CB==="family-book")V.vk()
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
return A.b(C.M3(s.c,s.d),$async$ln)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.djc(t,r))
t.ayh()
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
gauS(){var w,v=this
if(!J.ca(v.d)){w=v.r
w=w<0||w>=J.aa(v.d)}else w=!0
return w?null:J.t(v.d,v.r)},
ayh(){var w,v,u=this.gauS(),t=this.z
t===$&&A.d()
w=u==null
v=w?null:u.b
t.sb7(0,v==null?"":v)
t=this.Q
t===$&&A.d()
w=w?null:u.c
t.sb7(0,w==null?"":w)},
cgV(d){this.l(new C.dj9(this,d))
this.ayh()},
OG(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$OG=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=new C.nK(B.n.v(1000*Date.now()),"Untitled page","",new A.Y(Date.now(),0,!1))
r=t.a
w=3
return A.b(C.aTo(r.c,r.d,s),$async$OG)
case 3:w=4
return A.b(t.ln(),$async$OG)
case 4:if(t.c==null||J.ca(t.d)){w=1
break}q=J.nG(t.d,new C.diH(s))
p=q>=0?q:J.aa(t.d)-1
t.l(new C.diI(t,p))
t.ayh()
r=t.f
r===$&&A.d()
w=r.f.length!==0?5:6
break
case 5:w=7
return A.b(r.Cu(p+1,B.co,B.lf),$async$OG)
case 7:case 6:case 1:return A.h(u,v)}})
return A.i($async$OG,v)},
zv(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$zv=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=t.z
s===$&&A.d()
r=B.a.i(s.a.a)
s=t.Q
s===$&&A.d()
q=B.a.i(s.a.a)
if(r.length===0){w=1
break}s=t.gauS()
s=s==null?null:s.a
if(s==null)s=B.n.v(1000*Date.now())
p=Date.now()
o=t.a
w=3
return A.b(C.aTo(o.c,o.d,new C.nK(s,r,q,new A.Y(p,0,!1))),$async$zv)
case 3:w=4
return A.b(t.ln(),$async$zv)
case 4:if(t.c==null){w=1
break}t.l(new C.djd(t))
case 1:return A.h(u,v)}})
return A.i($async$zv,v)},
Pm(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pm=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.gauS()
if(!t.a.f||r==null){w=1
break}s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.diQ(r),s,null,!0,!0,x.y),$async$Pm)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.a
w=4
return A.b(C.bF0(s.c,s.d,r.a),$async$Pm)
case 4:t.l(new C.diR(t))
w=5
return A.b(t.ln(),$async$Pm)
case 5:if(t.c!=null){s=t.f
s===$&&A.d()
s=s.f.length!==0}else s=!1
if(s){s=t.f
s===$&&A.d()
s.Vb(B.n.D(t.r+1,0,J.aa(t.d)))}case 1:return A.h(u,v)}})
return A.i($async$Pm,v)},
zK(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$zK=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zv(),$async$zK)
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
return A.b(C.St(s,r.r,o,p,q),$async$zK)
case 8:if(e&&t.c!=null){s=t.c
s.toString
A.a8(s,!1).P(!0)}w=1
break
case 7:s=t.c
s.toString
r=t.a
w=9
return A.b(C.hKd(s,r.x,r.r),$async$zK)
case 9:n=e
if(n==null||t.c==null){w=1
break}m=1000*Date.now()
s=t.a
w=10
return A.b(C.M3(s.c,s.d),$async$zK)
case 10:l=e
for(s=n.d,r=J.cL(l),k=0;k<s.length;++k){j=s[k]
q=B.a.i(j.a)
if(q.length===0)q="Page "+(k+1)
r.K(l,new C.nK(""+(m+k),q,B.a.i(j.b),new A.Y(Date.now(),0,!1)))}r=t.a
w=11
return A.b(C.BG(r.c,r.d,l),$async$zK)
case 11:w=12
return A.b(t.ln(),$async$zK)
case 12:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("The AI wrote your book: "+s.length+" pages.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$zK,v)},
a2g(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a2g=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zv(),$async$a2g)
case 5:case 4:if(t.c==null){w=1
break}s=t.gxh(0)
r=B.a.i(t.y.c)
if(r.length===0)r="Family Book"
q=B.d.dt(D.Aa,new C.dja(t),new C.djb())
p=A.a([],x.fD)
o=t.a.w
if(B.a.i(o).length!==0)p.push(new H.n8("Our Family",o,"",""))
for(o=J.aJ(t.d);o.A();){n=o.gN(o)
p.push(new H.n8(n.b,n.c,"",""))}o=t.c
o.toString
w=6
return A.b(H.hls(o,new H.t3(s,r,"",p,new H.ve(q.d,null,null,null,null,"","","")),null),$async$a2g)
case 6:case 1:return A.h(u,v)}})
return A.i($async$a2g,v)},
P4(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$P4=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zv(),$async$P4)
case 5:case 4:s=t.c
if(s==null){w=1
break}w=6
return A.b(A.bW(D.ahY,null,new C.diM(t),s,!0,!0,!0,K.aaS,!1,!1,x.N),$async$P4)
case 6:r=e
if(r==null||t.c==null){w=1
break}q=t.y.cOr(r)
t.l(new C.diN(t,q))
s=t.a
w=7
return A.b(C.T7(s.c,s.d,q),$async$P4)
case 7:case 1:return A.h(u,v)}})
return A.i($async$P4,v)},
Yt(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Yt=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(D.ahY,null,new C.diS(t),r,!0,!0,!0,K.aaS,!1,!1,x.e),$async$Yt)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.diT(t,s))
r=t.a
w=4
return A.b(C.T7(r.c,r.d,s),$async$Yt)
case 4:r=t.f
r===$&&A.d()
if(r.f.length!==0)r.Cu(0,B.e6,B.nC)
case 1:return A.h(u,v)}})
return A.i($async$Yt,v)},
bUK(d){var w=d.c7(),v=B.a.b3(B.n.v(w.gcs()),2,"0"),u=B.a.b3(B.n.v(w.gcN()),2,"0")
return""+w.gcu()+"-"+v+"-"+u},
gxh(d){var w=B.a.i(this.y.b)
if(!(w.length!==0)){w=B.a.i(this.a.r)
if(w.length===0)w="Our Family Book"}return w},
C(d){var w,v,u,t,s,r=this,q=null,p=r.c1E()
if(r.e)w=D.agG
else if(J.ca(r.d)){w=r.y
v=r.gxh(0)
u=r.a.f
t=A.c(u?"Your book is waiting for its first page":"No pages yet",q,q,q,q,q,q,D.fIZ,q,q,q)
u=u?"Add pages and turn them like a real book: stories, memories and notes about your family.":"The tree owner has not written any pages on this device."
s=x.p
u=A.a([new A.a6(q,330,new A.C(O.aoz,new C.a_q(w,v,0,q),q),q),B.bI,t,B.ak,A.c(u,q,q,q,q,q,q,A.n(q,q,D.kM.j(0.8),q,q,q,q,q,q,q,q,q,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s)
if(r.a.f){w=A.a([B.bI],s)
if(B.a.i(r.a.x).length!==0)w.push(A.ay(q,A.r(q,D.fst,B.f,q,q,new A.q(q,q,q,A.p(18),A.a([new A.ad(0,B.I,B.e2.j(0.45),B.J,18)],x.V),E.xo,B.o),q,q,q,q,Ab.a1U,q,q,q),B.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,r.gcKZ(),q,q,q,q,q,q,!1,B.a3))
w.push(B.Y)
w.push(A.iA(D.bXN,D.hjh,r.gaPI(),q))
B.d.u(u,w)}w=A.at(A.cf(A.x(u,B.m,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.eC,q,q,B.ah),q,q,q)}else{w=r.r
w=w<0?"Tap the cover to open the book":"Page "+(w+1)+" of "+J.aa(r.d)
w=A.c(w,q,q,q,q,q,q,A.n(q,q,D.kM.j(0.8),q,q,q,q,q,q,q,q,12,q,q,B.P,q,q,!0,q,0.4,q,q,q,q,q,q),q,q,q)
v=r.f
v===$&&A.d()
u=r.w?B.eg:B.ym
u=A.x(A.a([new A.C(D.bH3,w,q),A.E(A.K1(v,new C.djm(r),J.aa(r.d)+1,q,r.gcgU(),u,B.aK),1),r.bH5()],x.p),B.m,q,B.e,B.j,0,B.p)
w=u}v=x.p
return A.cc(q,D.a_q,new A.an(B.a0,q,B.b_,B.t,A.a([D.aSv,A.bo(!0,A.x(A.a([p,A.E(w,1)],v),B.m,q,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],v),q),q,!1,!1,q,q)},
Qc(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Qc=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.as){w=1
break}w=$.CB==="family-book"?3:4
break
case 3:w=5
return A.b(V.vk(),$async$Qc)
case 5:w=1
break
case 4:w=t.w?6:7
break
case 6:w=8
return A.b(t.zv(),$async$Qc)
case 8:case 7:s=t.r
if(s<0)s=0
r=A.a([],x.s)
if(t.r<0)r.push(t.gxh(0))
for(q=s;q<J.aa(t.d);++q)r.push(B.a.i(J.t(t.d,q).b)+".\n"+B.a.i(J.t(t.d,q).c))
p=new A.X(r,new C.dj5(),x.U).aJ(0,"\n\n")
if(B.a.i(p).length===0){w=1
break}t.l(new C.dj6(t))
r=H.SC(p)
w=9
return A.b(V.a91("family-book",r==null?"en":r,p),$async$Qc)
case 9:o=e
if(t.c==null){w=1
break}t.l(new C.dj7(t))
r=o.a
if(r!=null)t.c.L(x.q).f.T(A.b6(null,null,null,B.bA,null,B.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Qc,v)},
c1E(){return new A.jk($.a4M(),new C.dj4(this),null,null,x.da)},
c1G(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.f)w=B.a.i(f.x).length!==0||J.cM(h.d)
else w=!1
f=A.a([],x.fp)
if(w)f.push(new C.GS(B.e7,"AI",h.gbEX(),!0))
if(h.a.f)f.push(new C.GS(B.lJ,"Cover",h.gbPF(),!1))
if(h.a.f)f.push(new C.GS(B.xg,"Header",h.gbKE(),!1))
if(J.cM(h.d)){v=h.as
if(v)u=B.n_
else u=d?An.a3z:Aj.mm
v=d&&!v?"Stop":"Listen"
f.push(new C.GS(u,v,h.gc58(),!1))}if(J.cM(h.d)||B.a.i(h.a.w).length!==0)f.push(new C.GS(B.va,"Print",h.gcq7(),!1))
if(h.a.f&&J.cM(h.d)&&h.r>=0){v=h.w
u=v?B.fW:B.j3
t=v?"Save":"Edit"
f.push(new C.GS(u,t,v?h.gcwq():new C.dj2(h),!1))}if(h.a.f)f.push(new C.GS(B.i2,"Add page",h.gaPI(),!1))
v=C.hFZ(h.y.Q)
u=h.gxh(0)
t=B.a.i(h.y.c)
if(t.length===0)t="Family Book"
s=J.aa(h.d)
r=J.aa(h.d)===1?"page":"pages"
q=x.p
p=A.a([],q)
for(o=f.length,n=x.O,m=0;m<f.length;f.length===o||(0,A.H)(f),++m){l=f[m]
if(l.d)k=D.dQN
else{k=new A.aL(10,10)
j=A.a([B.c.j(0.14),B.c.j(0.05)],n)
i=new A.az(E.kk.j(0.5),1,B.r,-1)
j=A.r(g,A.W(l.a,D.kM,g,g,g,17),B.f,g,g,new A.q(g,g,new A.bD(i,i,i,i),new A.bb(k,k,k,k),g,new A.ab(B.a5,B.a9,B.x,j,g,g),B.o),g,32,g,g,g,g,g,32)
k=j}j=D.kM.j(0.85)
p.push(new A.bz(1,B.b6,A.ay(B.c_,A.x(A.a([k,B.bD,A.c(l.b,g,1,g,g,g,g,new A.I(!0,j,g,g,g,g,9.5,B.F,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)],q),B.m,g,B.e,B.O,0,B.p),B.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l.c,g,g,g,g,g,g,!1,B.a3),g))}return new C.amO(v,u,t+" \xb7 "+s+" "+r,new C.dj3(h),A.B(p,B.m,g,B.e,B.j,0,g,g),g)},
B4(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$B4=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zv(),$async$B4)
case 5:case 4:if(t.c==null){w=1
break}s=A.a([],x.s)
for(r=J.aJ(t.d);r.A();){q=r.gN(r)
s.push(q.b+" "+q.c)}p=H.SC(B.d.aJ(s," "))
s=t.c
s.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.diJ(t,p),s,null,!0,!0,x.N),$async$B4)
case 6:o=e
if(o==null||t.c==null){w=1
break}w=o==="write"?7:9
break
case 7:w=10
return A.b(t.zK(),$async$B4)
case 10:w=8
break
case 9:w=o==="fix"?11:13
break
case 11:w=14
return A.b(t.F1(),$async$B4)
case 14:w=12
break
case 13:w=o==="polish"?15:17
break
case 15:w=18
return A.b(t.Gt("Swahili (Kiswahili)",!0),$async$B4)
case 18:w=16
break
case 17:w=19
return A.b(t.cHp(o==="sw"?"Swahili (Kiswahili)":"English"),$async$B4)
case 19:case 16:case 12:case 8:case 1:return A.h(u,v)}})
return A.i($async$B4,v)},
a_p(d,e,f,g,h){var w=null,v=A.p(16),u=B.c.j(0.07),t=A.p(16),s=A.M(E.kk.j(0.3),B.r,1),r=x.p
return new A.C(B.cw,A.aM(!1,v,!0,A.r(w,A.B(A.a([A.r(w,A.W(e,B.c,w,w,w,21),B.f,w,w,new A.q(w,w,w,w,w,E.xo,B.a6),w,42,w,w,w,w,w,42),B.bc,A.E(A.x(A.a([A.c(f,w,w,w,w,w,w,A6.WE,w,w,w),A.c(g,w,w,w,w,w,w,B.B8,w,w,w)],r),B.B,w,B.e,B.j,0,B.p),1)],r),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(u,w,s,t,w,w,B.o),w,w,w,w,B.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dj8(d,h),w,w,w,w,w,w,w),w)},
F1(){return this.bUd()},
bUd(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$F1=A.e(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6={}
a7=r.c
a7.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.diW(r),a7,null,!0,!0,x.ei),$async$F1)
case 3:q=b0
if(q==null||r.c==null){w=1
break}g=A.A(r.d,x.B)
p=g
f=r.y
o=new A.eC("Working on it\u2026",$.aA())
a6.a=!0
a7=r.c
a7.toString
A.cp(null,null,!1,null,new C.diX(o),a7,null,!0,!0,x.H).fK(new C.diY(a6))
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
for(a1=0;a1<8;++a1){i=D.Aa[a1]
J.bR(j,i.a)}w=8
return A.b(C.aiO(a0,a7,new C.diZ(o),d,l,e,j),$async$F1)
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
if(l!=null&&a6.a)A.a8(l,!0).ea()
l=o
l.six($.aA())
J.aTS(l,0)
l=r.c
if(l==null){w=1
break}if(m==null){l=l.L(x.q).f
j=n
l.T(A.b6(null,null,null,null,null,B.t,null,A.c(j==null?y.A:j,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}l=m.b
a3=l.gck(l)
w=a3?9:10
break
case 9:l=A.a([],x.I)
for(a4=0;a4<J.aa(p);++a4){if(m.b.am(0,a4)){j=J.t(p,a4)
a7=m.b.h(0,a4).a
a7=j.bg2(m.b.h(0,a4).b,a7,new A.Y(Date.now(),0,!1))
j=a7}else j=J.t(p,a4)
l.push(j)}j=r.a
w=11
return A.b(C.BG(j.c,j.d,l),$async$F1)
case 11:w=12
return A.b(r.ln(),$async$F1)
case 12:case 10:w=m.c!=null&&m.c.a!==0?13:14
break
case 13:l=r.y
j=m.c
j.toString
a7=A.a([],x.s)
for(a1=0;a1<8;++a1)a7.push(D.Aa[a1].a)
a5=l.cLX(j,12,a7)
l=r.a
w=15
return A.b(C.T7(l.c,l.d,a5),$async$F1)
case 15:if(r.c!=null)r.l(new C.dj_(r,a5))
l=r.f
l===$&&A.d()
if(l.f.length!==0&&q.a==="cover")l.Cu(0,B.e6,B.nC)
a3=!0
case 14:l=r.c
if(l==null){w=1
break}l=l.L(x.q).f
j=A.c(m.a,null,null,null,null,null,null,null,null,null,null)
l.T(A.b6(a3?A.cBJ("Undo",new C.dj0(r,p,f),null):null,null,null,null,null,B.t,null,j,null,B.eo,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$F1,v)},
Gt(d,e){return this.cHq(d,e)},
cHp(d){return this.Gt(d,!1)},
cHq(a2,a3){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Gt=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:f={}
e=A.A(r.d,x.B)
d=e
a0=new A.eC("Starting\u2026",$.aA())
f.a=!0
k=r.c
k.toString
A.cp(null,null,!1,null,new C.djf(a0),k,null,!0,!0,x.H).fK(new C.djg(f))
q=null
p=null
t=4
o=A.a([],x.L)
for(k=d,j=k.length,i=0;i<k.length;k.length===j||(0,A.H)(k),++i){n=k[i]
J.bR(o,new A.y(n.b,n.c))}m=o
w=a3?7:9
break
case 7:w=10
return A.b(H.a4u(m,new C.djh(a0)),$async$Gt)
case 10:w=8
break
case 9:w=11
return A.b(C.bGL(new C.dji(a0),m,a2),$async$Gt)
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
if(o!=null&&f.a)A.a8(o,!0).ea()
o=a0
o.six($.aA())
J.aTS(o,0)
o=r.c
if(o==null){w=1
break}if(p==null){o=o.L(x.q).f
k=q
o.T(A.b6(null,null,null,null,null,B.t,null,A.c(k==null?y.y:k,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}o=A.a([],x.I)
for(g=0;g<J.aa(d);++g){k=J.t(d,g)
j=J.t(p,g)
o.push(k.bg2(J.t(p,g).b,j.a,new A.Y(Date.now(),0,!1)))}k=r.a
w=12
return A.b(C.BG(k.c,k.d,o),$async$Gt)
case 12:w=13
return A.b(r.ln(),$async$Gt)
case 13:o=r.c
if(o==null){w=1
break}o=o.L(x.q).f
if(a3)k="I rewrote your Swahili so it reads naturally."
else k="Your book is now in "+(B.a.Z(a2,"Swahili")?"Swahili":"English")+"."
k=A.c(k,null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(A.cBJ("Undo",new C.djj(r,d),null),null,null,null,null,B.t,null,k,null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Gt,v)},
bH5(){var w,v=this,u=null,t=v.r+1,s=t>0,r=s?new C.diK(v):u
r=A.aK(u,u,u,u,A.W(D.bTn,s?D.kM:B.aY,u,u,u,30),u,u,u,r,u,u,u,u,"Previous page",u)
if(v.a.f&&J.cM(v.d)&&!v.w&&v.r>=0)s=A.iA(A.W(B.x0,B.GW,u,u,u,16),A.c("Delete page",u,u,u,u,u,u,A.n(u,u,B.GW,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),v.gbPh(),u)
else{s=v.w?"Writing\u2026 swiping is off while you edit":"Swipe to turn the page"
s=A.c(s,u,u,u,u,u,u,A.n(u,u,D.kM.j(0.65),u,u,u,u,u,u,u,u,11.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)}s=A.E(A.at(s,u,u,u),1)
w=t<J.aa(v.d)?new C.diL(v):u
return A.bo(!0,new A.C(D.bGR,A.B(A.a([r,s,A.aK(u,u,u,u,A.W(B.eT,t<J.aa(v.d)?D.kM:B.aY,u,u,u,30),u,u,u,w,u,u,u,u,"Next page",u)],x.p),B.m,u,B.e,B.j,0,u,u),u),!0,!1,B.ae,!0,!1)}}
C.a0h.prototype={
S(){return new C.bhP(new A.aw(B.az,$.aA()))}}
C.bhP.prototype={
ga3t(){var w,v=this.e
if(v===$){w=this.a
if(w.c)v="page"
else v=w.d?"book":"cover"
v=this.e=v}return v},
t(){var w=this.d
w.W$=$.aA()
w.V$=0
this.a4()},
gbSQ(){switch(this.ga3t()){case"cover":var w=D.dd1
break
case"book":w=D.d7W
break
default:w=D.dH8
break}return w},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.p(26),n=E.kk.j(0.5),m=x.p,l=A.B(A.a([D.dQO,B.ar,D.bMu,A.aK(p,p,p,p,B.lL,p,p,p,new C.dla(d),p,p,p,p,p,p)],m),B.m,p,B.e,B.j,0,p,p),k=A.a([],m),j=q.a
if(j.c)k.push(A.iT(p,p,p,p,A.c("This page ("+j.e+")",p,p,p,p,p,p,p,p,p,p),p,new C.dlb(q),q.ga3t()==="page",p,p,p,p))
if(q.a.d)k.push(A.iT(p,p,p,p,D.hdV,p,new C.dlc(q),q.ga3t()==="book",p,p,p,p))
k.push(A.iT(p,p,p,p,D.h16,p,new C.dld(q),q.ga3t()==="cover",p,p,p,p))
k=A.bY(B.bE,k,B.bp,p,6,8)
j=B.c.j(0.07)
j=A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),q.d,p,p,p,p,p,2,A.bC(p,new A.b7(4,A.p(16),B.a1),p,p,p,p,p,p,!0,p,p,p,p,p,p,j,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,B.jm,"Say it in your own words\u2026",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,6,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p)
w=A.a([],m)
for(v=q.gbSQ(),u=v.length,t=0;t<u;++t){s=v[t]
r=A.c(s,p,p,p,p,p,p,Y.Lu,p,p,p)
w.push(A.mB(p,B.c.j(0.08),p,r,B.hV,new C.dle(q,s),p,p,p,p))}return A.eW(p,E.Ck,A.cf(A.x(A.a([l,B.Y,D.hh8,B.ak,k,B.ad,j,B.Q,A.bY(B.bE,w,B.bp,p,6,6),B.ay,A.dp(D.bXK,p,D.hhU,new C.dlf(q,d),A.br(B.b2,p,p,p,p,B.p1,p,p,new A.bc(A.p(16),B.a1),p,p,p)),B.at,D.hcc],m),B.B,p,B.e,B.O,0,B.p),B.t,p,B.y,p,p,B.f7,p,p,B.ah),p,p,p,B.Pg,p,B.dh,p,new A.bc(o,new A.az(n,1.4,B.r,-1)),p)}}
C.a0f.prototype={
S(){return new C.aCr(A.a([],x.gA))},
ge4(){return this.c}}
C.agy.prototype={}
C.aCr.prototype={
a1(){this.a3()
this.ln()},
ln(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$ln=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
w=3
return A.b(C.Sw(p.c,p.d),$async$ln)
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
return A.b(C.bFh(r.c,q),$async$ln)
case 6:j=e
i=J
w=7
return A.b(C.M3(t.a.c,q),$async$ln)
case 7:m.push(new l.agy(k,j,i.aa(e)))
w=4
break
case 5:if(t.c==null){w=1
break}t.l(new C.djD(t,n))
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
bbj(d){var w=B.a.i(d.b.b)
if(!(w.length!==0)){w=B.a.i(this.a.f)
if(w.length===0)w="Our Family Book"}return w},
RD(d,e){return this.ciy(0,e)},
ciy(d,e){var w=0,v=A.j(x.H),u=this,t,s
var $async$RD=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.a8(s,!1).cg(A.ek(new C.djC(u,e),!0,null,x.y)),$async$RD)
case 2:t=g
w=3
return A.b(u.ln(),$async$RD)
case 3:if(t===!0&&u.c!=null)u.c.L(x.q).f.T(D.aWy)
return A.h(null,v)}})
return A.i($async$RD,v)},
Gv(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gv=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.d.length>=6){t.c.L(x.q).f.T(D.aWt)
w=1
break}s=t.a
r=s.w
w=B.a.i(r).length===0?3:4
break
case 3:w=5
return A.b(C.ai7(s.c,s.d),$async$Gv)
case 5:q=e
w=6
return A.b(t.ln(),$async$Gv)
case 6:w=q!=null&&t.c!=null?7:8
break
case 7:w=9
return A.b(t.RD(0,B.d.f9(t.d,new C.djH(q))),$async$Gv)
case 9:case 8:w=1
break
case 4:p=t.c
p.toString
o=s.c
n=s.d
w=10
return A.b(C.St(p,s.f,r,n,o),$async$Gv)
case 10:m=e
w=11
return A.b(t.ln(),$async$Gv)
case 11:if(m&&t.c!=null)t.c.L(x.q).f.T(D.aWy)
case 1:return A.h(u,v)}})
return A.i($async$Gv,v)},
R1(d,e){return this.cu6(0,e)},
cu6(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$R1=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.djG(t,e),s,null,!0,!0,x.y),$async$R1)
case 3:if(g!==!0){w=1
break}s=t.a
w=4
return A.b(C.a4G(s.c,s.d,e.a),$async$R1)
case 4:w=5
return A.b(t.ln(),$async$R1)
case 5:case 1:return A.h(u,v)}})
return A.i($async$R1,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.e&&o.d.length<6,l=x.p,k=A.a([],l)
for(w=o.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)k.push(o.bH8(w[u]))
if(m){t=6-o.d.length
w=A.p(18)
v=B.c.j(0.05)
s=A.M(E.kk.j(0.6),B.r,1.6)
r=t===1?"space":"spaces"
k.push(A.ay(n,new A.h5(0.7142857142857143,A.r(n,A.x(A.a([D.dQP,B.ad,D.eFq,B.at,A.c(""+t+" "+r+" left",n,n,n,n,n,n,A.n(n,n,D.kM.j(0.65),n,n,n,n,n,n,n,n,11.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],l),B.m,n,B.bb,B.j,0,B.p),B.f,n,n,new A.q(v,n,s,w,n,n,B.o),n,n,n,n,n,n,n,n),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,o.gcKV(),n,n,n,n,n,n,!1,B.a3))}w=A.p(22)
v=A.M(E.kk.j(0.85),B.r,1.6)
s=A.ay(n,A.r(n,D.c4E,B.f,n,n,new A.q(B.w.j(0.3),n,A.M(E.kk.j(0.6),B.r,1),n,n,n,B.a6),n,32,n,n,n,n,n,32),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.djI(d),n,n,n,n,n,n,!1,B.a3)
r=A.p(14)
q=B.w.j(0.3)
p=A.M(E.kk.j(0.5),B.r,1)
w=A.r(n,A.B(A.a([s,B.bc,D.bMQ,A.r(n,A.c(""+o.d.length+" of 6",n,n,n,n,n,n,D.fI0,n,n,n),B.f,n,n,new A.q(q,n,p,r,n,n,B.o),n,n,n,n,B.hx,n,n,n)],l),B.m,n,B.e,B.j,0,n,n),B.f,n,n,new A.q(n,n,v,w,n,D.cak,B.o),n,n,n,Ah.P4,D.bEM,n,n,n)
if(o.e)k=D.agG
else k=k.length===0?D.bfh:A.ch(new C.djJ(k))
return A.cc(n,D.a_q,new A.an(B.a0,n,B.b_,B.t,A.a([D.aSv,A.bo(!0,A.x(A.a([w,A.E(k,1)],l),B.m,n,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],l),n),n,!1,!1,n,n)},
bH8(d){var w,v,u=this,t=null,s=u.bbj(d),r=d.c,q=x.p,p=A.a([A.bT(0,new A.dy(B.dP,B.A,B.f,new A.a6(300,420,new C.a_q(d.b,s,r,t),t),t),0,0,0)],q)
if(u.a.e)p.push(A.ao(t,A.ay(t,A.r(t,D.c3V,B.f,t,t,new A.q(B.w.j(0.55),t,A.M(B.aY,B.r,1),t,t,t,B.a6),t,28,t,t,t,t,t,28),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.djA(u,d),t,t,t,t,t,t,!1,B.a3),t,t,t,6,6,t))
w=A.c(s,t,1,B.a2,t,t,t,D.fHE,t,t,t)
v=r===1?"page":"pages"
return A.ay(t,A.x(A.a([new A.h5(0.7142857142857143,new A.an(B.a0,t,B.ac,B.t,p,t),t),B.Q,w,A.c(""+r+" "+v,t,t,t,t,t,t,A.n(t,t,D.kM.j(0.6),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],q),B.m,t,B.e,B.j,0,B.p),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.djB(u,d),t,t,t,t,t,t,!1,B.a3)}}
C.GS.prototype={}
C.a_q.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.d.dt(D.Aa,new C.cQQ(m),new C.cQR()),j=m.c,i=D.Ee.h(0,j.e),h=A.b1(i==null?4293444714:i)
i=j.r
if(i==="top")w=B.e
else w=i==="bottom"?B.o_:B.bb
v=new C.cQS(h)
i=A.a([new A.ad(0,B.I,B.w.j(0.6),D.eC9,28)],x.V)
u=x.p
t=A.a([A.bT(0,A.b4(l,l,l,new C.beZ(j.x,h,l),B.aw),0,0,0),A.ao(0,A.r(l,l,B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.45),B.L],x.O),l,l),B.o),l,l,l,l,l,l,l,l),l,l,0,l,0,26)],u)
for(s=0;s<6;++s){r=new A.aL(3,3)
t.push(new A.cS(8,40+s*46,l,l,l,l,A.r(l,l,B.f,l,l,new A.q(h.j(0.7),l,l,new A.bb(r,r,r,r),l,l,B.o),l,22,l,l,l,l,l,6),l))}r=j.w
if(r==="double")B.d.u(t,A.a([v.$4(D.aoB,8,0.85,2.2),v.$4(D.bJK,5,0.45,1)],u))
else if(r==="single")t.push(v.$4(D.aoB,8,0.85,2.4))
else if(r==="corners")t.push(A.bT(0,new A.C(D.bJF,A.b4(l,l,l,new C.beQ(h,l),B.aw),l),0,0,0))
r=A.W(D.aDD[B.n.D(j.d,0,11)],h.j(0.95),l,l,l,44)
q=A.c(m.d,l,4,B.a2,l,l,l,A.n(l,l,h,l,l,l,l,l,l,l,l,j.f,l,l,B.u,l,1.2,!0,l,0.5,l,l,l,D.aAO,l,l),B.K,l,l)
p=A.r(l,l,B.f,h.j(0.7),l,l,l,2,l,l,l,l,l,90)
o=B.a.i(j.c)
if(!(o.length!==0)){o=m.e
if(o===0)o="A family story"
else{n=o===1?"page":"pages"
n=""+o+" "+n+" of our story"
o=n}}o=A.a([r,B.ay,q,B.ad,p,B.ad,A.c(o,l,l,l,l,l,l,A.n(l,l,h.j(0.85),l,l,l,l,l,l,l,l,14,B.cJ,l,l,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)],u)
r=B.a.i(j.y)
if(r.length!==0)B.d.u(o,A.a([B.aO,A.c(r,l,2,B.a2,l,l,l,A.n(l,l,h.j(0.9),l,l,l,l,l,l,l,l,13,l,l,B.F,l,l,!0,l,1.2,l,l,l,l,l,l),B.K,l,l)],u))
t.push(A.bT(0,new A.C(D.bKc,A.x(o,B.m,l,w,B.j,0,B.p),l),0,0,0))
if(j.z)t.push(A.ao(l,A.b4(l,l,l,new C.aJn(l),D.fxl),l,l,l,46,0,l))
return A.r(l,A.bB(D.aff,new A.an(B.a0,l,B.ac,B.t,t,l),B.ap),B.f,l,l,new A.q(l,l,l,D.aff,i,new A.ab(B.aC,B.aH,B.x,k.c,l,l),B.o),l,l,l,l,l,l,l,l)}}
C.beZ.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=new A.e6()
g.d0(11)
switch(this.b){case"plain":return
case"linen":$.T()
w=A.L()
w.r=B.w.j(0.07).gp(0)
w.c=1
for(v=e.b,u=e.a,t=0;t<v;t+=4)d.ag(new A.k(0,t),new A.k(u,t),w)
$.T()
s=A.L()
s.r=B.c.j(0.05).gp(0)
s.c=1
for(r=0;r<u;r+=4)d.ag(new A.k(r,0),new A.k(r,v),s)
break
case"stars":for(v=e.a,u=e.b,q=this.c,p=0;p<70;++p){o=g.ah()
n=g.ah()
m=g.ah()
$.T()
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=q.j(0.25+g.ah()*0.5).gp(0)
d.O(new A.k(o*v,n*u),0.6+m*1.6,l)}break
case"rays":v=e.a*0.55
u=e.b
q=u*0.1
for(o=this.c,n=x.v,p=0;p<14;++p){k=0.47123889803846897+p*0.1691626813471427
m=$.T()
l=A.a([],n)
j=new A.aH(m.r,B.ai,null,null,l)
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
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=o.j((p&1)===0?0.09:0.03).gp(0)
d.ae(j,m)}break
default:$.T()
w=A.L()
w.r=B.w.j(0.07).gp(0)
for(v=e.a,u=e.b,p=0;p<260;++p)d.O(new A.k(g.ah()*v,g.ah()*u),0.8+g.ah()*1.8,w)
$.T()
h=A.L()
h.r=B.c.j(0.035).gp(0)
for(p=0;p<120;++p)d.O(new A.k(g.ah()*v,g.ah()*u),0.6+g.ah()*1.2,h)}},
aH(d){return d.b!==this.b||!d.c.B(0,this.c)}}
C.beQ.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.T(),j=A.L(),i=this.b
j.r=i.j(0.9).gp(0)
j.b=B.ab
j.c=2.4
j.d=B.bF
for(w=e.a,v=e.b,v=[D.fjJ,new A.aX([w,0,-1,1]),new A.aX([0,v,1,-1]),new A.aX([w,v,-1,-1])],w=v.length,u=x.v,k=k.r,t=0;t<w;++t){s=v[t].a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
s=A.a([],u)
n=new A.aH(k,B.ai,null,null,s)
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
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=i.j(0.9).gp(0)
d.O(new A.k(r+p*9,q+o*9),3,s)}},
aH(d){return!d.b.B(0,this.b)}}
C.v_.prototype={}
C.a_M.prototype={
S(){return new C.beX()}}
C.beX.prototype={
goR(){var w=this.d
return w===$?this.d=this.a.c:w},
gxh(d){var w,v=this.e
if(v===$){w=this.a.c
v=this.e=new A.aw(new A.bi(w.b,B.b8,B.aN),$.aA())}return v},
gaDK(){var w,v=this.f
if(v===$){w=this.a.c
v=this.f=new A.aw(new A.bi(w.c,B.b8,B.aN),$.aA())}return v},
gatu(){var w,v=this.r
if(v===$){w=this.a.c
v=this.r=new A.aw(new A.bi(w.y,B.b8,B.aN),$.aA())}return v},
t(){var w=this,v=w.gxh(0),u=v.W$=$.aA()
v.V$=0
v=w.gaDK()
v.W$=u
v.V$=0
v=w.gatu()
v.W$=u
v.V$=0
w.a4()},
au5(d,e,f,g){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=d.length,v=0;v<w;++v){u=d[v]
t=g.h(0,u)
r.push(A.iT(s,s,s,s,A.c(t==null?u:t,s,s,s,s,s,s,s,s,s,s),s,new C.d9T(this,f,u),e===u,s,s,s,s))}return A.bY(B.bE,r,B.bp,s,6,8)},
azL(d){var w=null,v=B.c.j(0.07)
return A.bC(w,new A.b7(4,A.p(14),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,v,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.nc,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
C(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.goR(),a0=f.gxh(0),a1=a0.a.a,a2=f.gaDK(),a3=a2.a.a,a4=f.gatu(),a5=d.bg0(a4.a.a,a3,a1)
a1=x.w
a3=A.aG(a6,e,a1).w
a1=A.aG(a6,e,a1).w
d=B.a.i(a5.b)
if(d.length===0)d=f.a.d
d=A.at(new A.a6(190,260,new A.dy(B.dP,B.A,B.f,new A.a6(270,370,new C.a_q(a5,d,f.a.e,e),e),e),e),e,e,e)
a0=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a0,e,e,e,e,e,2,f.azL("Title on the cover"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.dah(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
a2=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a2,e,e,e,e,e,2,f.azL("Small line under it (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.dai(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
w=x.p
v=A.a([],w)
for(u=0;u<8;++u){t=D.Aa[u]
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
q=t.a
p=s.a===q?B.c:B.aY
q=r.a===q
o=new A.az(p,q?3:1,B.r,-1)
p=A.r(e,e,B.f,e,e,new A.q(e,e,new A.bD(o,o,o,o),e,e,new A.ab(B.aC,B.aH,B.x,t.c,e,e),B.a6),e,46,e,e,e,e,e,46)
q=q?B.c:B.aF
v.push(A.ay(e,A.x(A.a([p,B.cT,A.c(t.b,e,e,e,e,e,e,new A.I(!0,q,e,e,e,e,10.5,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.daj(f,t),e,e,e,e,e,e,!1,B.a3))}v=A.bY(B.bE,v,B.bp,e,10,10)
q=A.a([],w)
for(n=0;n<12;++n){s=f.d
p=(s===$?f.d=f.a.c:s).d===n?B.b2.j(0.35):B.c.j(0.07)
m=new A.aL(14,14)
s=f.d
o=new A.az((s===$?f.d=f.a.c:s).d===n?B.eZ:B.L,2,B.r,-1)
q.push(A.ay(e,A.r(e,A.W(D.aDD[n],B.c,e,e,e,24),B.f,e,e,new A.q(p,e,new A.bD(o,o,o,o),new A.bb(m,m,m,m),e,e,B.o),e,46,e,e,e,e,e,46),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.dak(f,n),e,e,e,e,e,e,!1,B.a3))}q=A.bY(B.bE,q,B.bp,e,8,8)
a4=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a4,e,e,e,e,e,2,f.azL("Author or family name line (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.dal(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
p=A.c("LETTERING COLOUR",e,e,e,e,e,e,N.w_,e,e,e)
m=A.a([],w)
for(l=D.Ee.gdT(D.Ee),l=l.gad(l);l.A();){k=l.gN(l)
j=A.b1(k.b)
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
i=k.a
h=s.e===i?B.eZ:B.aY
g=r.e===i
o=new A.az(h,g?3:1,B.r,-1)
j=A.r(e,e,B.f,e,e,new A.q(j,e,new A.bD(o,o,o,o),e,e,e,B.a6),e,34,e,e,e,e,e,34)
h=g?B.c:B.aF
m.push(A.ay(e,A.x(A.a([j,B.bD,A.c(i,e,e,e,e,e,e,new A.I(!0,h,e,e,e,e,10,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.dam(f,k),e,e,e,e,e,e,!1,B.a3))}m=A.bY(B.bE,m,B.bp,e,8,10)
l=A.c("TITLE SIZE",e,e,e,e,e,e,N.w_,e,e,e)
k=f.goR()
return new A.C(new A.R(0,0,0,a3.f.d),A.bo(!0,new A.cU(new A.aZ(0,1/0,0,a1.a.b*0.92),A.cj(A.a([D.hbF,B.ad,d,B.aO,a0,B.Y,a2,B.ay,D.hhG,B.Q,v,B.ay,D.hbN,B.Q,q,B.ay,a4,B.ay,p,B.Q,m,B.ay,l,A.lA(e,9,e,""+B.h.R(f.goR().f),36,18,e,new C.dan(f),k.f),A.c("WHERE THE WORDS SIT",e,e,e,e,e,e,N.w_,e,e,e),B.ak,f.au5(D.a7u,f.goR().r,new C.dao(f),D.dKx),B.ad,A.c("BORDER",e,e,e,e,e,e,N.w_,e,e,e),B.ak,f.au5(D.a6M,f.goR().w,new C.dap(f),D.dKD),B.ad,A.c("COVER MATERIAL",e,e,e,e,e,e,N.w_,e,e,e),B.ak,f.au5(D.a6I,f.goR().x,new C.dar(f),D.dMi),B.ak,A.j7(e,B.b2,e,B.ae,e,new C.das(f),e,e,e,D.h6a,f.goR().z),B.bI,A.bS(D.ham,e,new C.dat(f,a6),A.br(B.b2,e,e,e,e,B.p1,e,e,new A.bc(A.p(16),B.a1),e,e,e))],w),e,e,Q.ao0,e,e,B.ah,!0),e),!0,!1,B.ae,!0,!0),e)}}
C.aJn.prototype={
a2(d,e){var w,v,u,t=new A.aH($.T().r,B.ai,null,null,A.a([],x.v))
t.E(new A.b0(0,0))
w=e.a
t.E(new A.aq(w,0))
v=e.b
t.E(new A.aq(w,v))
t.E(new A.aq(w/2,v-12))
t.E(new A.aq(0,v))
t.E(new A.by())
u=A.L()
u.san(D.cb_.aC(0,new A.a1(0,0,0+w,0+v)))
d.ae(t,u)},
aH(d){return!1}}
C.bkm.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a5.a,a1=a5.b,a2=0+a0,a3=0+a1
$.T()
w=A.L()
w.san(D.ca6.aC(0,new A.a1(0,0,a2,a3)))
a4.aG(new A.a1(0,0,a2,a3),w)
v=B.h.cz(a1/112)
u=new A.e6()
u.d0(4)
for(w=x.O,t=a4.c,s=0;s<v;){++s
r=s*112
for(q=r-14,p=q+2,o=-r,n=6;n<a0;){m=14+u.ah()*20
l=56+u.ah()*40
k=D.dd0[u.aL(9)]
j=u.aL(14)
J.bq(t.save())
if(j===0){j=n+m
t.translate(j,r)
t.rotate(-10.313240312354818,0,0)
t.translate(-j,o)}j=r-l
i=new A.a1(n,j,n+m,j+l)
h=A.bv(i,B.hq)
g=new A.ar(B.U,B.T,B.W,B.X,B.V)
f=A.ap(k,B.c,0.12)
f.toString
e=A.ap(k,B.w,0.45)
e.toString
g.san(new A.ab(B.a5,B.a9,B.x,A.a([f,k,e],w),d,d).aC(0,i))
a4.ap(h,g)
g=n+2
j+=10
h=g+(m-4)
e=new A.ar(B.U,B.T,B.W,B.X,B.V)
e.r=E.kk.j(0.55).gp(0)
a4.aG(new A.a1(g,j,h,j+2),e)
e=new A.ar(B.U,B.T,B.W,B.X,B.V)
e.r=E.kk.j(0.4).gp(0)
a4.aG(new A.a1(g,q,h,p),e)
t.restore()
j=u.aL(9)===0?18:0
n+=m+1+j}q=r+10
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.san(D.c9q.aC(0,new A.a1(0,r,a2,q)))
a4.aG(new A.a1(0,r,a2,q),p)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.w.j(0.5).gp(0)
p.y=B.kT
a4.aG(new A.a1(0,q,a2,q+14),p)}t=A.L()
t.r=D.bj5.j(0.72).gp(0)
a4.aG(new A.a1(0,0,a2,a3),t)
t=a0*0.5
a1*=0.36
a0*=0.95
a3=A.L()
a3.san(new A.c_(B.A,0.5,B.x,d,0,A.a([D.brw.j(0.22),B.L],w),d,d).aC(0,A.c0(new A.k(t,a1),a0)))
a4.O(new A.k(t,a1),a0,a3)},
aH(d){return!1}}
C.bda.prototype={
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.c,m=B.a.i(n.c),l=A.af("[ \t]{2,}",!0,!1,!1,!1),k=A.aE(m,l," ")
m=x.p
l=A.a([],m)
for(w=3;w>=1;--w){v=-w
l.push(new A.cS(14,w*2,v*2.2,v*2,o,o,new A.bQ(new A.q(A.ap(D.kM,D.bwJ,w/4),o,new A.bD(B.a1,new A.az(B.w.j(0.12),1,B.r,-1),B.a1,B.a1),B.MJ,o,o,B.o),B.bl,o,o),o))}v=x.V
u=A.a([new A.ad(0,B.I,B.w.j(0.35),B.aNY,8)],v)
t=A.a([],m)
for(w=0;w<5;++w){s=new A.aL(2,2)
t.push(A.r(o,o,B.f,o,o,new A.q(E.kk.j(0.6),o,o,new A.bb(s,s,s,s),o,o,B.o),o,14,o,o,o,o,o,3))}u=A.r(o,A.x(t,B.m,o,B.tC,B.j,0,B.p),B.f,o,o,new A.q(o,o,o,D.b7B,u,D.caY,B.o),o,o,o,o,o,o,o,14)
v=A.a([new A.ad(0,B.I,B.w.j(0.4),B.e_,18)],v)
t=A.ao(o,A.b4(o,o,o,new C.aJn(o),D.fxg),o,o,o,26,-2,o)
s=A.a([],m)
r=p.z
q=B.a.i(r)
if(q.length!==0)s.push(new C.aXi(p.y,r,L.j0,o))
r=n.d
q=p.x
if(p.f)n=A.x(A.a([A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.r,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Page title",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fWg,!0,B.a8,o,B.as,o,o,o,o),A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.45),o,o,o,o,o,o,o,o,11,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Y,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.w,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Write your family story here\u2026",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!0,o,B.am,o,o,o,o,o,o,o,o,o,o,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fMY,!0,B.a8,B.B4,B.as,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,B.p)
else{n=A.a([A.c(n.b,o,o,o,o,o,o,D.fWa,o,o,o),B.at,A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,11,B.cJ,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Q,A.B(A.a([A.E(A.r(o,o,B.f,D.GE.j(0.35),o,o,o,1,o,o,o,o,o,o),1),new A.C(B.fF,A.c("\u2766",o,o,o,o,o,o,A.n(o,o,D.GE.j(0.7),o,o,o,o,o,o,o,o,16,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),A.E(A.r(o,o,B.f,D.GE.j(0.35),o,o,o,1,o,o,o,o,o,o),1)],m),B.m,o,B.e,B.j,0,o,o),B.ay],m)
if(k.length===0)n.push(A.c("This page is blank. Tap the pencil to write.",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.4),o,o,o,o,o,o,o,o,16,o,o,o,o,1.7,!0,o,o,o,o,o,o,o,o),o,o,o))
else n.push(A.KH(A.cY(A.a([A.cY(o,o,o,o,o,o,o,o,o,D.fQd,B.a.aw(k,0,1)),A.cY(o,o,o,o,o,o,o,o,o,o,B.a.aX(k,1))],x.R),o,o,o,o,o,o,o,o,o,o),o,o,A.n(o,o,L.j0.j(0.93),o,o,o,o,o,o,o,o,16.5,o,o,o,o,1.72,!0,o,o,o,o,o,o,o,o),o))
n=A.cf(A.x(n,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,o,o,o,B.ah)}s.push(A.E(n,1))
s.push(new A.C(B.hi,A.c("\u2014 "+p.d+" \u2014",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,12,o,o,o,o,o,!0,o,1,o,o,o,o,o,o),B.K,o,o),o))
l.push(A.B(A.a([u,A.E(A.r(o,A.bB(B.MJ,new A.an(B.a0,o,B.ac,B.t,A.a([t,new A.C(D.bJd,A.x(s,B.al,o,B.e,B.j,0,B.p),o),A.ao(0,new A.bQ(new A.q(o,o,o,o,o,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.16),B.L],x.O),o,o),B.o),B.bl,o,o),o,o,0,o,0,22)],m),o),B.ap),B.f,o,o,new A.q(o,o,o,B.MJ,v,D.cbs,B.o),o,o,o,o,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,o,o))
return new A.an(B.a0,o,B.ac,B.t,l,o)}}
C.amP.prototype={
S(){return new C.amQ(new A.eC(0,$.aA()),new C.bUl(),new C.an7(),D.hWX,null,null)},
gd4(){return this.d}}
C.a2w.prototype={
a8(){return"_Step."+this.b}}
C.amQ.prototype={
gDm(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFd(w.c,6,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nr(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gUt(){var w=this.gho(0)
return w.gA2()==null?"Babu":B.a.i(w.gA2().b)},
a1(){var w,v=this
v.a3()
w=v.gho(0).gA2()
w=w==null?null:w.c
v.r.b=w===D.oC
w=v.qk(new C.bSH(v))
w.fZ(0)
v.x!==$&&A.aV()
v.x=w
v.a3p("Come closer, my children. I am "+v.gUt()+", elder of the "+v.a.c.b+" family. Tonight, by this fire, we remember who we are.")},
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
w.bwM()},
a3p(d){var w=this,v=w.y
if(v!=null)v.a5(0)
w.db=d
w.dx=0
w.r.c=!0
w.y=A.dD(E.a14,new C.bSB(w))},
bt8(){var w,v=this
if(v.dx>=v.db.length)return
w=v.y
if(w!=null)w.a5(0)
v.l(new C.bSK(v))},
aey(d){var w=this.r
w.a=d
w.e=this.f.a
w.w=this.cy},
bt1(){return this.baR()},
baR(){var w=this,v=w.gDm()[w.as],u=v.e
u=u.length!==0?u:v.d
w.l(new C.bSC(w))
w.a3p(u)
v=w.z
if(v!=null)v.a5(0)
w.z=A.cG(B.ox,new C.bSD(w))},
cM3(){var w=this
w.l(new C.bSG(w))
w.a3p(w.gDm()[w.as].a)},
LS(d){var w,v,u,t,s,r,q,p=this
if(p.Q!==D.aej)return
w=p.gDm()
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
t.r=s.a+1.5}q=new A.e6()
q.d0(v*7+d)
p.l(new C.bSF(p,d,u,q))
p.a3p(u?D.dul[q.aL(4)]+" "+w[p.as].d:D.dqC[q.aL(3)]+" "+w[p.as].d)},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.as
q=t.gDm()
p=q.length
w=r+1>=p?3:4
break
case 3:s=C.bHn(t.at,t.ay,p)
t.l(new C.bSI(t,s))
t.a3p(t.at>=q.length-1?"You carry the family now. Never let the fire go out.":"You listened well tonight. Come again, and the fire will burn higher.")
w=5
return A.b(C.C_(t.a.d,s),$async$kO)
case 5:t.cx=f
r=t.a
w=6
return A.b(C.C0(r.d,r.c.a,"fire",t.at*10),$async$kO)
case 6:t.dy=f
if(t.c!=null)t.l(new C.bSJ())
w=1
break
case 4:++t.as
t.baR()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w=this,v=null,u=w.f,t=x.p
return A.cc(v,D.Zq,new A.an(B.a0,v,B.ac,B.t,A.a([A.bT(0,new A.dS(A.b4(v,v,v,new C.aXn(u,w.r,w.w,u),B.aw),v),0,0,0),A.bo(!0,A.x(A.a([w.ccq(0),B.b7,w.bS0()],t),B.m,v,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],t),v),v,!1,!1,v,v)},
ccq(d){var w,v,u,t=this,s=null,r=A.aK(s,s,s,s,Af.a4M,s,s,s,new C.bSE(t),s,s,s,s,s,s),q=x.p,p=A.a([],q)
for(w=0;w<t.gDm().length;++w){v=t.as
if(w<v||t.Q===D.b3L)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,D.bEx,s,s,s,22))}p=A.E(A.x(A.a([D.h31,A.B(p,B.m,s,B.e,B.j,0,s,s)],q),B.B,s,B.e,B.j,0,B.p),1)
v=A.p(14)
u=A.M(B.fB,B.r,1)
return new A.C(D.bKm,A.B(A.a([r,p,A.r(s,A.c("\ud83d\udd25 "+B.h.R(t.cy*100)+"%",s,s,s,s,s,s,B.ke,s,s,s),B.f,s,s,new A.q(B.ba,s,u,v,s,s,B.o),s,s,s,s,B.hx,s,s,s)],q),B.m,s,B.e,B.j,0,s,s),s)},
bS0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gho(0).gA2()
if(h==null)w=1
else w=h.c===D.oC?0:1
v=j.dx
u=j.db
t=D.qD.j(0.96)
s=A.p(22)
r=A.M(B.cU,B.r,3)
q=A.b4(i,i,i,new C.bpS(w,i),B.aw)
p=A.c(j.Q===D.aej?j.gUt()+" asks":"Elder "+j.gUt(),i,i,i,i,i,i,D.aXN,i,i,i)
o=j.db
o=B.a.aw(o,0,Math.min(j.dx,o.length))
n=x.p
o=A.ay(B.c_,A.B(A.a([new A.a6(62,62,q,i),B.ar,A.E(A.x(A.a([p,B.bD,A.c(o+(v<u.length?"\u258d":""),i,i,i,i,i,i,D.aY0,i,i,i)],n),B.B,i,B.e,B.j,0,B.p),1)],n),B.B,i,B.e,B.j,0,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,j.gbt7(),i,i,i,i,i,i,!1,B.a3)
switch(j.Q.a){case 0:v=A.at(j.aaP("Sit down by the fire",j.gbt0()),i,i,i)
break
case 1:v=A.at(j.aaP("Ask me, Elder",j.gcM2()),i,i,i)
break
case 2:v=A.a([],n)
for(m=0;u=j.gDm()[j.as].b,m<u.length;++m){q=new A.aL(14,14)
l=new A.az(D.lz,2.5,B.r,-1)
v.push(A.ay(i,A.r(i,A.c(u[m],i,i,i,i,i,i,D.aXX,B.K,i,i),B.f,i,D.afU,new A.q(D.alp,i,new A.bD(l,l,l,l),new A.bb(q,q,q,q),i,i,B.o),i,i,i,i,B.wR,i,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new C.bSy(j,m),i,i,i,i,i,i,!1,B.a3))}v=A.bY(B.bE,v,B.bp,i,8,8)
break
case 3:v=j.fr
u=v?B.kv:Ax.arM
u=A.W(u,v?B.eQ:D.lz,i,i,i,i)
q=v?"The fire grows!":"Listen and learn."
q=A.E(A.c(q,i,i,i,i,i,i,A.n(i,i,v?B.eQ:D.lz,i,i,i,i,i,i,i,i,i,i,i,B.u,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),1)
v=j.as+1>=j.gDm().length?"Finish":"Next story"
v=A.B(A.a([u,B.aa,q,j.aaP(v,j.gqF(j))],n),B.m,i,B.e,B.j,0,i,i)
break
case 4:v=A.a([A.c(""+j.at+" of "+j.gDm().length+" right  \xb7  +"+j.CW+" \u2b50",i,i,i,i,i,i,D.aYg,i,i,i)],n)
u=j.cx
if(u>0){u=C.aRD(u)
q=C.aRD(j.cx)
p=j.cx
k=j.dy?" \xb7 \ud83c\udfc6 new record!":""
v.push(A.c(u.b+" "+q.a+" \xb7 "+p+" stars"+k,i,i,i,i,i,i,D.acL,i,i,i))}v.push(B.Q)
v.push(j.aaP("Back to the games",new C.bSz(j)))
v=A.x(v,B.m,i,B.e,B.j,0,B.p)
break
default:v=i}return A.r(i,A.x(A.a([o,B.Y,v],n),B.B,i,B.e,B.O,0,B.p),B.f,i,i,new A.q(t,i,r,s,D.aFa,i,B.o),i,i,i,B.CG,B.bg,i,i,i)},
aaP(d,e){var w=null,v=A.p(16),u=A.M(B.cU,B.r,2)
return A.ay(w,A.r(w,A.c(d,w,w,w,w,w,w,A6.WE,w,w,w),B.f,w,w,new A.q(D.lz,w,u,v,w,w,B.o),w,w,w,w,D.bI6,w,w,w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,!1,B.a3)}}
C.bpS.prototype={
a2(d,e){P.hld(d,e.ek(B.J),e.gdi()*0.45,this.b,0,0.4)},
aH(d){return d.b!==this.b}}
C.aCp.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bUl.prototype={}
C.ts.prototype={}
C.bpT.prototype={}
C.an7.prototype={
Nd(d){var w,v=this
if(v.a==null||!J.z(v.b,d)){w=v.a
if(w!=null)w.t()
v.a=C.ii3(d)
v.b=d}w=v.a
w.toString
return w},
t(){var w=this.a
return w==null?null:w.t()}}
C.aXn.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b.a,i=l.c
d.xH(l.d.Nd(e))
w=e.a
v=e.b
u=Math.min(w/450,v/900)
t=d.c
J.bq(t.save())
t.translate((w-450*u)/2,(v-900*u)/2)
d.bS(0,u)
l.cBt(d,j)
l.bQA(d,j)
l.cJP(d,j,i)
s=0.8+0.2*Math.sin(j*8)*Math.sin(j*3.7)+i.w*0.4
J.bq(t.save())
t.translate(225,580)
d.nV(0,1,0.42)
r=240*(0.6+0.5*i.w)
$.T()
q=A.L()
p=x.O
o=x.n
q.san(A.wo(B.J,r,A.a([D.bvp.j(0.55*s),F.On.j(0.2*s),B.L],p),A.a([0,0.5,1],o),B.x,k,k,0))
d.O(B.J,r,q)
t.restore()
n=A.a([new A.y(528,new C.bUd(l,d,j,i)),new A.y(540,new C.bUe(l,d,j,i)),new A.y(546,new C.bUf(l,d,j,i)),new A.y(574,new C.bUg(l,d,j,i)),new A.y(612,new C.bUh(l,d,j,i)),new A.y(650,new C.bUi(l,d,j,i)),new A.y(656,new C.bUj(l,d,j,i))],x.E)
B.d.b_(n,new C.bUk())
for(m=0;m<7;++m)n[m].b.$0()
l.bHr(d,j,i)
l.bUb(d,j)
t.restore()
$.T()
t=A.L()
t.san(A.wo(new A.k(w/2,v*0.6),e.gaoR()*0.75,A.a([B.L,D.biZ],p),A.a([0.55,1],o),B.x,k,k,0))
d.aG(new A.a1(0,0,0+w,0+v),t)},
aH(d){return d.c!==this.c||d.d!==this.d},
cBt(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.e6()
h.d0(3)
for(w=0;w<36;++w){v=h.ah()
u=h.ah()
t=Math.sin(e*(1.5+h.ah()*2)+w)
s=h.ah()
t=B.c.j(0.25+0.7*(0.5+0.5*t))
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=t.gp(0)
d.O(new A.k(v*450,20+u*300),0.8+s*1.1,r)}q=B.h.F(e,17)/1.2
if(q<1){p=new A.k(60+q*220,70+q*90)
d.ag(p,p.av(0,D.eBH),C.iO(B.c.j((1-q)*0.9),1.6))}for(v=e*0.035,u=e*9,t=x.v,o=0;o<3;++o){n=B.h.F(v+o*0.05,1)
s=-20+n*500
r=120+Math.sin(n*9+o)*14+o*12
m=Math.sin(u+o*2)
l=$.T()
k=A.a([],t)
l=new A.aH(l.r,B.ai,null,null,k)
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
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.b=B.ab
s.c=1.6
s.r=D.blH.gp(0)
s.d=B.bF
s.e=B.dL
d.ae(l,s)}},
bQA(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=0.75+0.25*Math.sin(e*9)*Math.sin(e*5.3)
for(w=e*0.12,v=0.78*g,u=0.7*g,t=0;t<3;++t){s=D.aC8[t]
r=s.a
q=s.c
p=r+q*0.1
o=s.b
n=s.d
m=o-n*0.38
l=A.bX(new A.k(p,m),n*0.74,q*0.5)
k=Aq.yR.j(v)
$.T()
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=k.gp(0)
d.c3(l,j)
q=A.bX(new A.k(p+0,m+n*0.1),n*0.4,q*0.28)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.wp.j(u).gp(0)
d.c3(q,m)
for(q=r*0.01,n=o-n-s.e*0.9,i=0;i<5;++i){h=B.h.F(w+i/5+q,1)
p=Math.sin(h*6+i)
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=D.aiN.j(0.16*(1-h)).gp(0)
d.O(new A.k(r+p*6+h*18,n-h*70),4+h*12,o)}}},
cJP(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
C.bEz(d,D.eBD,0.9,e,D.hQQ,!1,!1,D.b3I,1,!1)
w=$.T().r
v=x.v
u=new A.aH(w,B.ai,g,g,A.a([],v))
u.E(new A.b0(52,470))
u.E(new A.aq(50,486))
u.E(new A.aq(66,486))
u.E(new A.aq(64,470))
u.E(new A.by())
t=A.L()
t.r=D.akF.gp(0)
d.ae(u,t)
C.bEz(d,D.eBF,0.95,e,D.hQE,!1,!1,D.b3J,1,!0)
t=new A.aH(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(417,510))
t.E(new A.cs(431,532,445,510))
t.E(new A.aq(441,548))
t.E(new A.cs(431,553,421,548))
t.E(new A.by())
u=A.L()
u.r=F.Gl.gp(0)
d.ae(t,u)
u=A.bX(D.eBE,8,28)
t=A.L()
t.r=D.bxT.gp(0)
d.c3(u,t)
C.bEz(d,new A.k(-30+B.h.F(e/26,1)*510,492),0.82,e,D.hQS,!0,!1,D.Yc,1,!1)
t=B.h.F(e/11,1)*3.141592653589793*2
s=150+Math.sin(t)*110
r=507+Math.cos(t)*7
q=Math.cos(t)>=0?1:-1
d.c3(A.bX(new A.k(s+q*16,r-6),16,11),C.iO(D.akw,1.8))
u=q<0
C.bEz(d,new A.k(s-q*6,r),0.62,e,D.hQV,!1,u,D.Yc,2.2,!1)
C.bEz(d,new A.k(s-q*32,r+4),0.58,e+1,D.hQM,!1,u,D.Yc,2.2,!1)
this.bWQ(d,D.eBi,e)
for(u=e*0.5,t=e*4,p=0;p<3;++p){o=88+p*17+Math.sin(u+p)*6
n=520+B.n.F(p,2)*6
m=Math.max(0,Math.sin(t+p*2))*4
l=A.bX(new A.k(o,n),8,11)
k=p===1
j=k?D.aks:D.al5
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=j.gp(0)
d.c3(l,i)
l=k?D.aks:D.al5
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=l.gp(0)
d.O(new A.k(o+5,n+(-3+m)),2.6,k)
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.b=B.ab
k.c=1
k.r=B.av.gp(0)
k.d=B.bF
k.e=B.dL
d.ag(new A.k(o+7.5,n+(-2+m)),new A.k(o+10,n+(-1.5+m)),k)
o+=-1
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.b=B.ab
k.c=1
k.r=B.av.gp(0)
k.d=B.bF
k.e=B.dL
d.ag(new A.k(o,n+4),new A.k(o,n+8),k)}h=e<f.f
u=A.bX(D.a9J,15+Math.sin(e*2)*0.8,40)
t=A.L()
t.r=D.aja.gp(0)
d.c3(u,t)
u=A.bX(D.a9J.X(0,new A.k(-14,h?-9:-2)),12,15)
t=A.L()
t.r=D.bnT.gp(0)
d.c3(u,t)
t=new A.aH(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(130,592-(h?16:6)))
t.E(new A.aq(134,592-(h?22:9)))
t.E(new A.aq(138,592-(h?16:6)))
t.E(new A.by())
u=A.L()
u.r=D.bo3.gp(0)
d.ae(t,u)
u=D.a9J.X(0,new A.k(-17,h?-9:-2))
t=A.L()
t.r=B.ie.gp(0)
d.O(u,1.1,t)
v=new A.aH(w,B.ai,g,g,A.a([],v))
v.E(new A.b0(168,590))
w=Math.sin(e*8)
v.E(new A.cs(180,588+w*(h?6:0),178,595))
d.ae(v,C.iO(D.aja,3.5))},
bWQ(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=Math.max(0,Math.sin(f*0.6))*9,k=e.X(0,new A.k(Math.sin(f*0.25)*10,0))
for(w=[-9,-4,6,11],v=w.length,u=k.a,t=k.b,s=t+3,r=f*2,q=t+16,p=0;p<v;++p){o=w[p]
n=Math.sin(r+o)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.b=B.ab
m.c=2
m.r=D.ZD.gp(0)
m.d=B.bF
m.e=B.dL
d.ag(new A.k(u+o,s),new A.k(u+(o+n*1.5),q),m)}w=A.bX(k,17,32)
v=$.T()
r=A.L()
r.r=D.Gj.gp(0)
d.c3(w,r)
r=A.bX(k.X(0,D.eAJ),7,26)
w=A.ap(D.Gj,B.w,0.12)
w.toString
q=A.L()
q.r=w.gp(0)
d.c3(r,q)
v=new A.aH(v.r,B.ai,null,null,A.a([],x.v))
v.E(new A.b0(u+13,t-3))
v.E(new A.aq(u+22,t-8+l))
v.E(new A.aq(u+20,t+l-0.5))
v.E(new A.aq(u+12,s))
v.E(new A.by())
s=A.L()
s.r=D.Gj.gp(0)
d.ae(v,s)
s=A.bX(k.X(0,new A.k(24,-7+l)),9,12)
v=A.L()
v.r=D.Gj.gp(0)
d.c3(s,v)
v=-11+l
d.ag(k.X(0,new A.k(22,v)),k.X(0,new A.k(21,-17+l)),C.iO(D.ZD,1.6))
d.ag(k.X(0,new A.k(26,v)),k.X(0,new A.k(28,-16+l)),C.iO(D.ZD,1.6))
v=k.X(0,new A.k(26,-8+l))
s=A.L()
s.r=B.w.gp(0)
d.O(v,0.9,s)
d.ag(k.X(0,new A.k(26,-3+l)),k.X(0,new A.k(26,1+l)),C.iO(D.bqO,1.4))
d.ag(k.X(0,D.eDE),k.X(0,new A.k(-19,-7+Math.sin(f*7)*2)),C.iO(D.Gj,2.4))},
bU9(a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
for(w=0;w<14;++w){v=w*3.141592653589793*2/14
u=Math.cos(v)
t=Math.sin(v)
if(Math.sin(v)<0){u=A.bX(new A.k(225+u*36,574+(t*13+6)),8,11)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bwq.gp(0)
a6.c3(u,t)}}u=A.bX(D.a9L.X(0,B.cH),17,52)
$.T()
t=A.L()
t.r=D.bix.gp(0)
a6.c3(u,t)
t=A.bX(D.a9L.X(0,B.cH),12,44)
u=D.bm5.j(0.6+0.3*Math.sin(a7*6))
s=A.L()
s.r=u.gp(0)
a6.c3(t,s)
for(r=0;r<3;++r){v=D.dq1[r]
u=225+Math.cos(v)*3
t=Math.cos(v)
s=Math.sin(v)
q=Math.cos(v)
p=Math.sin(v)
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=7
o.r=D.Gw.gp(0)
o.d=B.bF
o.e=B.dL
a6.ag(new A.k(u+t*24,579+s*4),new A.k(u-q*24,579-p*4),o)
o=Math.cos(v)
p=Math.sin(v)
q=Math.cos(v)
s=Math.sin(v)
t=D.BY.j(0.6)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=2
n.r=t.gp(0)
n.d=B.bF
n.e=B.dL
a6.ag(new A.k(u+o*24,579+(p*4-2)),new A.k(u-q*24,579-(s*4+2)),n)}m=46+80*a8.w
l=[D.ffH,D.fgh,D.fhr,D.fhL,D.fhp]
for(u=a7*8,t=a7*15,s=a7*3.3,q=x.v,k=0;k<3;++k){j=[1,0.72,0.42][k]
i=[D.btN,D.bq8,D.bvQ][k]
for(p=l.length,o=k===0,n=1-k*0.15,r=0;r<p;++r){h=l[r]
g=h.b
f=h.c
e=m*g*j*(0.9+0.12*Math.sin(u+f)+0.06*Math.sin(t+f*2))
d=Math.sin(s+f)*5*(e/m)
a0=225+h.a*n
a1=(12+8*a8.w)*g*j
g=$.T()
f=A.a([],q)
a2=new A.aH(g.r,B.ai,null,null,f)
f.push(new A.b0(a0-a1,578))
a2.aa()
g=a0+d*0.6
a3=new A.i1(a0-a1*1.1,578-e*0.45,g-a1*0.2,578-e*0.7,a0+d,578-e)
f.push(a3)
a4=a2.f
if(a4!=null)a3.ai(a4)
a2.aa()
g=new A.i1(g+a1*0.3,578-e*0.65,a0+a1*1.15,578-e*0.4,a0+a1,578)
f.push(g)
a3=a2.f
if(a3!=null)g.ai(a3)
a2.aa()
g=new A.by()
f.push(g)
f=a2.f
if(f!=null)g.ai(f)
a2.aa()
g=new A.ar(B.U,B.T,B.W,B.X,B.V)
g.r=i.j(o?0.9:0.95).gp(0)
a6.ae(a2,g)}}for(u=a7*1.5,w=0;w<22;++w){a5=B.h.F(a7*(0.35+B.n.F(w,5)*0.06)+w/22,1)
t=Math.sin(w*1.9+u)
s=a8.w
q=B.n.F(w,3)
p=G.al4.j((1-a5)*0.9)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=p.gp(0)
a6.O(new A.k(225+t*(10+a5*26),564-a5*(110+80*s)),1.2+q*0.6,o)}for(u=a7*0.1,t=574-m,w=0;w<6;++w){a5=B.h.F(u+w/6,1)
s=Math.sin(a5*5+w)
q=D.aiN.j(0.1*(1-a5))
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=q.gp(0)
a6.O(new A.k(225+s*16+a5*12,t-a5*120),7+a5*20,p)}},
bUb(d,e){var w,v,u,t,s,r,q,p,o,n
for(w=e*0.3,v=e*3,u=e*0.7,t=e*1.4,s=0;s<16;++s){r=B.h.F(s*83+Math.sin(w+s)*40+v,450)
q=420+B.n.F(s*37,300)+Math.sin(u+s*2)*26
p=Math.max(0,Math.sin(t+s*1.7))
o=D.by3.j(0.18*p)
$.T()
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=o.gp(0)
d.O(new A.k(r,q),5,n)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=D.brB.j(0.9*p).gp(0)
d.O(new A.k(r,q),1.4,n)}},
c5W(d,e){switch(d){case 0:return e.b?D.hQG:D.b2V
case 1:return e.b?D.hQU:D.b2T
case 2:return D.b2S
case 3:return D.b2R
case 4:return D.b2U
default:return D.b2W}},
aDY(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
RV(d,e,f,g){var w,v=this,u=D.a6V[e],t=v.c5W(e,g),s=new C.bpT(),r=f-g.e,q=f<g.f,p=g.r,o=g.c,n=(Math.sin(f*1.3+e*7.1)+Math.sin(f*2.1+e*3.7)*0.6+Math.sin(f*0.7+e*11.3)*0.4)/2,m=D.a6V[e],l=e===0
m=B.h.D(((l?D.aNQ:D.aNW).a-m.a.a)/160,-1,1)*0.8+n*0.25
s.y=m
s.z=l?0.35:-0.3+n*0.2
m=s.e=m*0.55
s.Q=D.a9R
s.as=D.EI
if(l){s.a=o?v.aDY(f,0):0
p=g.a
l=p===3&&g.d?0.7:0
w=p===4?0.8:0
s.b=0.3+l+w
s.c=p===2?0.5:0.1
s.f=n*0.05
if(o){s.r=Math.sin(f*4.2)*1.4
p=new A.k(46+Math.sin(f*3.1)*10,-64+Math.sin(f*4.3)*13)
s.as=p
s.Q=new A.k(-40+Math.sin(f*2.2+1)*4,-40+Math.sin(f*3.4)*6)}else p=D.EI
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
s.x=Math.max(0,Math.sin(p))*3}else if(g.a===3&&!g.d){s.as=D.eAR
s.e=m+Math.sin(r*5)*0.2*Math.max(0,1-r/2)
s.b=-0.2}}else{s.b=0.3+0.1*Math.sin(f*0.5+e)
s.w=2+(o?Math.sin(f*1.6+e)*1.6:0)
if(o)s.r=Math.max(0,Math.sin(f*1.9+e*2))*2.2
if(g.a===2){s.c=0.6
s.w=4
if(e===2)s.as=D.eCd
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
s.Q=D.eEA
s.as=D.aO8}if(e===2&&g.x!=null&&f<g.y){s.a=v.aDY(f,5)
s.b=0.4
s.as=new A.k(34+Math.sin(f*3)*6,-70+Math.sin(f*4)*8)}if(e===g.Q&&g.z!=null&&f<g.as){s.a=v.aDY(f,e*3)
s.b=0.5
s.c=0.4}}C.hEv(d,u.a,u.b*1.2,t,s,f,e,null)},
bHr(d,e,f){var w=new C.bUc(d),v=f.z
if(v!=null&&e<f.as)w.$2(f.Q,v)
v=f.x
if(v!=null&&e<f.y)w.$2(2,v)},
gd3(d){return this.c}}
C.agH.prototype={
a8(){return"_Stand."+this.b}}
C.aeH.prototype={}
C.lM.prototype={}
C.bSX.prototype={
bC7(d){var w,v,u,t,s=A.S(x.N,x.P)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s.n(0,t.a,t)}this.c!==$&&A.aV()
this.c=s},
GL(d){var w,v,u,t,s,r=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
if(s.d===u)r.push(s)}B.d.b_(r,new C.bSY())
return r},
as8(d){var w,v,u,t,s,r=d.e
if(r==null)w=null
else{v=this.c
v===$&&A.d()
w=v.h(0,r)}if(w!=null)return w
for(r=this.b,v=r.length,u=d.a,t=0;t<v;++t){s=r[t]
if(s.e===u)return s}return null},
aNP(d){var w,v,u,t,s,r,q,p=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=d.d,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
if(r.a!==u){q=r.d
q=q!=null&&q===t}else q=!1
if(q)p.push(r)}return p},
and(d){var w,v,u=A.aS(x.N),t=d,s=0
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
gA2(){var w=this.b
if(w.length===0)return null
w=A.A(w,x.P)
B.d.b_(w,new C.bSZ(this))
return B.d.gH(w)}}
C.auY.prototype={}
C.zL.prototype={}
C.alF.prototype={
gCN(d){var w
if(B.a.i(this.a).length!==0){w=this.b
w=new A.X(w,new C.bNH(),A.U(w).k("X<1>")).gI(0)>=2&&B.a.i(w[this.c]).length!==0}else w=!1
return w},
aj(){var w=this
return A.J(["q",w.a,"a",w.b,"c",w.c,"s",w.d],x.N,x.z)}}
C.N9.prototype={
gaq8(d){var w,v,u,t,s=A.a([],x.b)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(t.gCN(0))s.push(t)}return s},
aj(){var w,v,u,t,s,r,q=this.b,p=A.a([],x.Y)
for(w=this.c,v=w.length,u=x.N,t=x.z,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
p.push(A.J(["q",r.a,"a",r.b,"c",r.c,"s",r.d],u,t))}return A.J(["id",this.a,"title",q,"qs",p],u,t)},
d2y(){var w,v,u,t,s,r,q,p,o,n,m,l=A.a([],x.J)
for(w=this.gaq8(0),v=w.length,u=x.s,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
r=s.b
q=B.a.i(r[s.c])
p=A.a([],u)
for(o=r.length,n=0;n<r.length;r.length===o||(0,A.H)(r),++n){m=B.a.i(r[n])
if(m.length!==0)p.push(m)}l.push(new C.lM(B.a.i(s.a),p,B.d.cd(p,q),"The right answer is "+q+".","","creator",s.d))}return l}}
C.bbj.prototype={}
C.aaK.prototype={}
C.biF.prototype={}
C.agF.prototype={}
C.akW.prototype={
S(){return new C.akX(B.bC,A.a([],x.cC),A.a([],x.e4),null,null)},
gd4(){return this.d}}
C.akX.prototype={
gNt(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFd(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gbbc(){var w,v=this,u=v.e
if(u===$){w=v.qk(v.gchW())
v.e!==$&&A.bE()
v.e=w
u=w}return u},
a1(){this.a3()
this.gbbc().fZ(0)},
t(){this.gbbc().t()
this.bwH()},
fZ(d){this.l(new C.bLO(this))},
chX(d){var w=this,v=Math.min(0.05,(d.a-w.f.a)/1e6)
w.f=d
w.fR(0,v)
if(w.c!=null)w.l(new C.bLJ())},
b9A(){var w,v,u,t=this,s=t.r
B.d.a6(s)
w=t.gNt()
v=w[t.x].b.length
for(u=0;u<v;++u)s.push(new C.biF(u,(u+0.5)/v,w[t.x].b[u]))},
fR(d,e){var w,v,u,t,s,r,q,p,o,n,m=this
m.dx+=e
if(!m.ch||m.CW)return
w=m.cy
m.cy=w+(m.db-w)*Math.min(1,e*9)
for(w=m.w,v=w.length,u=e*1.4,t=0;t<v;++t){s=w[t]
s.a=s.a+s.c*e
s.b=s.b+s.d*e
s.f-=u}B.d.bq(w,new C.bLP())
w=m.fx
if(w>0){m.fx=w-e
for(w=m.r,v=w.length,t=0;t<v;++t)w[t].r+=e
if(m.fx<=0)m.c8F()
return}for(w=m.r,v=w.length,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){r=w[t]
if(r.e||r.f)continue
r.d=r.d+e/(9.5-Math.min(m.x,6)*0.6)
r.r+=e
u=r.a
q=r.b+Math.sin(m.dx*1.7+u)*0.012
p=r.d
if(p>=0.74&&p<=0.86&&Math.abs(q-m.cy)<0.12){r.e=!0
w=m.gNt()
if(u===w[m.x].c){v=++m.as
m.at=Math.max(m.at,v);++m.Q
o=100+B.h.R((1-r.d)*100)+20*Math.min(v-1,4)
m.z+=o
m.fy=o
m.go=m.dx
v=m.cy
m.id=v
m.atG(v,0.8,B.cU)
m.dy="Yes! "+w[m.x].d
m.fr=m.dx+2
m.fx=1.8}else{m.atG(m.cy,0.8,G.np)
m.b_f("That was not it. "+w[m.x].d)}return}if(p>0.9){r.f=!0
m.atG(q,0.88,D.lz)
p=m.gNt()[m.x]
n=p.c
if(u===n){m.b_f("The right gourd fell! It was "+p.b[n]+".")
return}}}},
atG(d,e,f){var w,v,u,t=new A.e6()
t.d0(B.h.R(this.dx*1000))
for(w=this.w,v=0;v<14;++v){u=t.ah()*3.141592653589793*2
w.push(new C.agF(d,e,Math.cos(u)*0.25,-0.1-Math.abs(Math.sin(u))*0.35,f))}},
b_f(d){var w,v=this
v.as=0
w=--v.y
v.dy=d
v.fr=v.dx+2.4
v.fx=2.2
if(w<=0){v.fx=0
v.R2()}},
c8F(){var w=this
if(w.x+1>=w.gNt().length){w.R2()
return}++w.x
w.b9A()},
R2(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$R2=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.CW=!0
t=u.Q
s=u.gNt().length
r=C.bHn(t,u.at,s)
u.ax=r
if(u.c!=null)u.l(new C.bLH())
w=2
return A.b(C.C_(u.a.d,r),$async$R2)
case 2:u.ay=e
t=u.a
w=3
return A.b(C.C0(t.d,t.c.a,"catch",u.z),$async$R2)
case 3:u.cx=e
if(u.c!=null)u.l(new C.bLI())
return A.h(null,v)}})
return A.i($async$R2,v)},
C(d){var w,v=this,u=null
if(v.CW)w=v.ccr()
else w=v.ch?v.ccs():A.at(new A.C(B.eC,A.x(A.a([D.aZ9,B.Q,D.h4H,B.Y,D.har,B.ee,C.uA("Play",v.gf7(v),B.cU,B.fO,D.fA)],x.p),B.m,u,B.e,B.O,0,B.p),u),u,u,u)
return new C.tQ("Calabash Catch",w,B.f9,u)},
ccs(){var w,v,u,t,s=this,r=null,q=x.p,p=A.a([],q)
for(w=0;w<3;++w){v=w<s.y
u=v?B.hA:B.I6
p.push(A.W(u,v?B.aA:B.bV,r,r,r,22))}p.push(B.b7)
v=s.x
u=s.gNt()
p.push(A.c(""+(v+1)+"/"+u.length,r,r,r,r,r,r,D.aXM,r,r,r))
p.push(B.bc)
v=A.p(14)
p.push(A.r(r,A.c(""+s.z,r,r,r,r,r,r,B.ke,r,r,r),B.f,r,r,new A.q(B.bB,r,r,v,r,r,B.o),r,r,r,r,A3.CK,r,r,r))
p=A.B(p,B.m,r,B.e,B.j,0,r,r)
v=A.p(18)
t=A.M(B.cU,B.r,3)
return A.x(A.a([new A.C(D.bFT,p,r),A.r(r,A.c(u[s.x].a,r,r,r,r,r,r,D.fQ5,B.K,r,r),B.f,r,r,new A.q(D.qD,r,t,v,r,r,B.o),r,r,r,B.ew,B.bg,r,r,1/0),B.ak,A.E(A.ch(new C.bLN(s)),1)],q),B.m,r,B.e,B.j,0,B.p)},
ccr(){var w=this,v=null,u=A.at(A.c(w.y<=0?"The gourds are all gone":"The basket is full!",v,v,v,v,v,v,B.rv,v,v,v),v,v,v),t=A.at(A.c(""+w.Q+" of "+w.gNt().length+" caught \xb7 "+w.z+" points",v,v,v,v,v,v,D.Wy,v,v,v),v,v,v),s=w.ax,r=w.ay
if(r===0)r=s
return A.cj(A.a([D.bfZ,u,t,B.aO,new C.IJ(s,r,w.cx,v),B.aO,A.at(C.uA("Back to the games",new C.bLG(w),B.cU,B.jB,D.fA),v,v,v)],x.p),v,v,B.ag,v,v,B.ah,!1)}}
C.bdP.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a5.a,a0=a5.b,a1=0+d,a2=$.T(),a3=A.L()
a3.san(A.jL(B.J,new A.k(0,a0),D.d6k,G.aCp,B.x,e))
a4.aG(new A.a1(0,0,a1,0+a0),a3)
a3=A.L()
a3.r=G.Or.gp(0)
a4.O(new A.k(d*0.82,a0*0.16),22,a3)
a3=x.v
w=A.a([],a3)
v=new A.aH(a2.r,B.ai,e,e,w)
a2=a0*0.7
v.E(new A.b0(0,a2))
for(u=0;u<=d;u+=6){t=new A.aq(u,a2+Math.sin(u/55)*10)
w.push(t)
s=v.f
if(s!=null)t.ai(s)
v.aa()}v.E(new A.aq(d,a0))
v.E(new A.aq(0,a0))
a2=$.T()
w=A.L()
w.r=D.bn6.gp(0)
a4.ae(v,w)
r=d*0.12
a2=new A.aH(a2.r,B.ai,e,e,A.a([],a3))
w=a0*0.86
a2.E(new A.b0(r-26,w))
t=a0*0.5
s=a0*0.34
a2.E(new A.cs(r-14,t,r-10,s))
a2.E(new A.aq(r+10,s))
a2.E(new A.cs(r+14,t,r+26,w))
a2.E(new A.by())
w=A.L()
w.r=D.ahO.gp(0)
a4.ae(a2,w)
for(a2=a0*0.36,w=a0*0.24,t=a0*0.22,q=0;q<4;++q){p=D.cqR[q]
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.ahO.gp(0)
s.c=7
s.d=B.bF
a4.ag(new A.k(r,a2),new A.k(r+p*46,w),s)
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.ah7.gp(0)
a4.O(new A.k(r+p*50,t),18,s)}a2=a0*0.88
w=A.L()
w.r=D.bo1.gp(0)
a4.aG(new A.a1(0,a2,a1,a2+a0*0.12),w)
for(a1=a0*0.9,a2=a1-8,o=0;o<18;++o){w=d*o/17
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.ajq.gp(0)
t.c=2
a4.ag(new A.k(w,a1),new A.k(w+3,a2),t)}for(a1=this.b,a2=a1.r,w=a2.length,t=a4.c,s=a0*0.89,q=0;q<a2.length;a2.length===w||(0,A.H)(a2),++q){n=a2[q]
if(n.e)continue
m=n.a
u=(n.b+Math.sin(a1.dx*1.7+m)*0.012)*d
l=n.d
if(n.f){m=A.bX(new A.k(u,s),12,54)
$.T()
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=D.lz.j(0.6).gp(0)
a4.c3(m,l)
continue}m=Math.sin(a1.dx*2+m)
J.bq(t.save())
t.translate(u,l*a0)
t.rotate(m*0.1*180/3.141592653589793,0,0)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.aiw.gp(0)
a4.O(D.eA6,14,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.bsT.gp(0)
m.c=4
m.d=B.bF
a4.ag(D.eA7,D.eBe,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.san(new A.amA(D.eDo,46,D.dfS,B.vl,B.x,e,e,0))
a4.O(B.J,34,m)
m=A.bX(D.eDu,8,12)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=B.c.j(0.35).gp(0)
a4.c3(m,l)
k=new A.j0(new A.f_(n.c,e,e,B.d5,e,e,e,e,e,e,D.fNU),B.K,B.cg,new A.kd(1),e,e,3,e,B.ci,e,B.cM)
k.nJ(62)
m=k.b
l=Math.max(40,m.c+10)
m=m.a.c
j=A.bv(A.bX(B.cZ,m.gb2(m)+8,l),B.fQ)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=D.qD.gp(0)
a4.ap(j,l)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=D.lz.gp(0)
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
C.ilZ(a4,new A.k(i,a0*0.93),a0*0.3,a2,!0,Math.abs(a1.db-a1.cy)*40*Math.abs(Math.sin(a1.dx*18)),2,B.e2,(w+1)/2)
h=A.bX(new A.k(i,a0*0.8),a0*0.07,d*0.24)
a3=new A.aH($.T().r,B.ai,e,e,A.a([],a3))
w=h.a
a2=h.b
a3.E(new A.b0(w,a2))
t=h.c
a3.E(new A.aq(t,a2))
s=h.d
a3.E(new A.aq(t-8,s))
a3.E(new A.cs(h.gbA().a,s+8,w+8,s))
a3.E(new A.by())
m=A.L()
m.r=D.a_u.gp(0)
a4.ae(a3,m)
for(a3=t-w,o=1;o<6;++o){t=w+a3*o/6
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.BY.gp(0)
m.c=1.4
a4.ag(new A.k(t,a2),new A.k(t+(o-3)*2,s),m)}t=a2+(s-a2)*0.35
s=A.L()
s.r=G.np.gp(0)
a4.aG(new A.a1(w,t,w+a3,t+5),s)
w-=2
a2-=4
s=A.L()
s.r=D.bnc.gp(0)
a4.c3(new A.a1(w,a2,w+(a3+4),a2+8),s)
for(a2=a1.w,a3=a2.length,q=0;q<a2.length;a2.length===a3||(0,A.H)(a2),++q){g=a2[q]
w=g.a
t=g.b
s=g.f
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=g.e.j(B.h.D(s,0,1)).gp(0)
a4.O(new A.k(w*d,t*a0),3*s+1,m)}f=a1.dx-a1.go
if(f>=0&&f<1.2){a2=a1.fy
k=A.ha(e,B.cM,e,e,e,A.cY(e,e,e,e,e,e,e,e,e,A.n(e,e,B.cU.j(1-f/1.2),e,e,e,e,e,e,e,e,26,e,e,B.u,e,e,!0,e,e,e,e,e,K.A7,e,e),"+"+a2),B.a8,B.cg,e,B.e5,B.ci)
k.f3()
k.a2(a4,new A.k(a1.id*d-k.b.c/2,a0*0.72-f*60))}},
aH(d){return!0}}
C.R9.prototype={
C(d){var w=this,v=null,u=w.e,t=A.b4(v,v,v,new C.aCn(w.c,w.f,v),B.aw),s=A.p(10),r=A.M(B.bG,B.r,1.4)
return new A.a6(u+22,v,A.x(A.a([new A.a6(u,u,t,v),B.cT,A.r(v,A.c(w.d,v,1,B.a2,v,v,v,D.fGx,v,v,v),B.f,v,v,new A.q(B.c,v,r,s,v,v,B.o),v,v,v,v,B.nL,v,v,v)],x.p),B.m,v,B.e,B.O,0,B.p),v)},
ga_(d){return this.e}}
C.aCn.prototype={
a2(d,e){var w=e.ek(B.J),v=e.gdi(),u=this.c?0.8:0
return P.hld(d,w,v*0.44,this.b,0,u)},
aH(d){return d.b!==this.b||d.c!==this.c}}
C.aAL.prototype={}
C.avy.prototype={
S(){return new C.avz(A.S(x.S,x.cq),null,null)},
gd4(){return this.d}}
C.avz.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hJY(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gaG2(){var w=this.z
return w===$?this.z=this.XX(0):w},
gj7(){var w,v=this.Q
if(v===$){w=this.gkV()
w=w.length===0?0:w[0].c.length
v=this.Q=A.c8(w,-1,!1,x.S)}return v},
XX(d){var w,v,u,t,s=this.gkV()
if(d>=s.length)return A.a([],x.f9)
w=s[d]
s=A.a([],x.f9)
for(v=w.c,u=w.d,t=0;t<v.length;++t)s.push(new C.aAL(v[t],u[t],t))
for(v=w.e,u=w.f,t=0;t<v.length;++t)s.push(new C.aAL(v[t],u[t],-1))
v=new A.e6()
v.d0(this.a.e*31+d)
B.d.eG(s,v)
return s},
t(){var w,v,u
for(w=this.as,w=new A.dv(w,w.r,w.e);w.A();){v=w.d
v.r.t()
v.r=null
u=v.eR$
u.b=!1
B.d.a6(u.a)
u=u.goY()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}v.e8$.a.a6(0)
v.qW()}this.bxa()},
cSa(d,e){var w,v,u,t,s,r=this
if(d>=r.gj7().length||r.gj7()[d]!==-1||B.d.q(r.gj7(),e))return
w=r.gaG2()[e]
v=r.gkV()[r.e].a
if(w.c<0){++r.f;++r.y
r.l(new C.crR(r,e,w,v))
A.cG(B.mc,new C.crS(r))
return}++r.r
u=A.bs(null,B.hN,null,1,null,r)
t=r.as
s=t.h(0,d)
if(s!=null)s.t()
t.n(0,d,u)
r.l(new C.crT(r,d,e,w,v))
u.cA(0)},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.e
n=t.gkV()
w=o+1>=n.length?3:4
break
case 3:s=B.d.cL(n,0,new C.crU())
o=t.r
n=t.f
o=Math.max(0,o*4-n)
r=o+(n===0?12:0)
t.l(new C.crV(t,r))
w=5
return A.b(C.C_(t.a.d,r),$async$kO)
case 5:t.x=f
o=t.a
w=6
return A.b(C.C0(o.d,o.c.a,"plant",Math.max(1,s*10-t.f*5)),$async$kO)
case 6:t.ch=f
if(t.c!=null)t.l(new C.crW())
w=1
break
case 4:for(o=t.as,n=new A.dv(o,o.r,o.e);n.A();){q=n.d
q.r.t()
q.r=null
p=q.eR$
p.b=!1
B.d.a6(p.a)
p=p.goY()
if(p.a>0){p.b=p.c=p.d=p.e=null
p.a=0}q.e8$.a.a6(0)
q.qW()}o.a6(0)
t.l(new C.crX(t))
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w,v,u,t,s,r=this,q="Plant the Tree",p=null
if(r.ay){w=A.at(A.c(""+r.r+" branches grown",p,p,p,p,p,p,B.rv,p,p,p),p,p,p)
v=r.f
v=A.at(A.c(v===0?"Not one mistake!":""+v+" mistakes",p,p,p,p,p,p,D.Wy,p,p,p),p,p,p)
u=r.w
t=r.x
if(t===0)t=u
return new C.tQ(q,A.cj(A.a([D.agF,w,v,B.aO,new C.IJ(u,t,r.ch,p),B.aO,A.at(C.uA("Back to the games",new C.crN(d),B.cU,B.jB,D.fA),p,p,p)],x.p),p,p,B.ag,p,p,B.ah,!1),B.f9,p)}w=r.gkV()
v=r.e
s=w[v]
return new C.tQ(q,new A.C(B.tg,A.x(A.a([A.c("Round "+(v+1)+" of "+w.length+" \xb7 drag the children of "+s.a+" onto the branches",p,p,p,p,p,p,E.aXH,B.K,p,p),A.E(A.ch(new C.crO(r,s)),1)],x.p),B.m,p,B.e,B.j,0,B.p),p),B.f9,p)}}
C.bdj.prototype={
a2(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.B,b2=a9.d,b3=new A.X(b2,new C.cRU(),A.U(b2).k("X<1>")).gI(0),b4=a9.b,b5=b4.X(0,B.Kd)
$.T()
w=A.L()
w.r=D.lA.j(0.18+0.1*b3).gp(0)
b6.O(b5,70+b3*10,w)
w=b7.a
b5=b7.b
v=b4.X(0,D.ezU)
u=A.L()
u.r=B.qE.j(0.5).gp(0)
u.c=10
u.d=B.bF
b6.ag(new A.k(w/2,b5*0.98),v,u)
for(v=a9.c,u=b4.a,b4=b4.b,t=b4+90,s=x.v,b4+=46,r=x.dc,q=x.Z,p=0;p<v.length;++p){o=v[p]
n=o.a+0
m=B.e6.az(0,B.h.D(b2[p],0,1))
l=$.T().r
k=A.a([],s)
j=new A.aH(l,B.ai,b0,b0,k)
k.push(new A.b0(u,b4))
j.aa()
o=new A.cs((u+n)/2,t,n,o.b+-46)
k.push(o)
n=j.f
if(n!=null)o.ai(n)
j.aa()
if(m<1)for(o=new A.aH(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),i=new A.uY(o,!1,n);i.A();){h=i.c
if(h===0||i.f)A.bf(A.jS(b1));--h
g=new A.BY(i,h)
f=0
for(;;){i.jX()
e=n[h].b
e===$&&A.d()
if(!(f<e.a.length()))break
i.jX()
e=n[h].b
e===$&&A.d()
e=Math.min(e.a.length(),f+7)
d=o.b
a0=A.a([],s)
$.T()
a1=new A.ar(B.U,B.T,B.W,B.X,B.V)
a1.r=B.aY.gp(0)
a1.b=B.ab
a1.c=3
b6.ae(new A.aH(l,d,b0,new A.aX([g,f,e,!0]),a0),a1)
f+=14}}if(m>0)for(o=new A.aH(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),k=new A.uY(o,!1,n),i=m>0.4,h=9-3*m,e=11*m,d=6*m;k.A();){a0=k.c
if(a0===0||k.f)A.bf(A.jS(b1));--a0
k.jX()
a1=n[a0].b
a1===$&&A.d()
a1=a1.a.length()
a2=o.b
a3=A.a([],s)
$.T()
a4=new A.ar(B.U,B.T,B.W,B.X,B.V)
a4.r=D.GK.gp(0)
a4.b=B.ab
a4.c=h
a4.d=B.bF
b6.ae(new A.aH(l,a2,b0,new A.aX([new A.BY(k,a0),0,a1*m,!0]),a3),a4)
k.jX()
a4=n[a0].b
a4===$&&A.d()
a4=a4.a.length()
k.jX()
a5=n[a0].Ws(a4*m)
if(i)for(a0=a5.a,a1=a0.a,a0=a0.b,a6=0;a6<4;++a6){a7=a6*1.6+p
a2=A.bX(new A.k(a1+Math.cos(a7)*14,a0+Math.sin(a7)*10),d,e)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=B.be.gp(0)
b6.c3(a2,a3)}}}if(a9.e)for(b2=b5*0.3,p=0;p<6;++p){a8=new A.j0(D.fG5,B.a8,B.cg,new A.kd(1),b0,b0,b0,b0,B.ci,b0,B.cM)
a8.f3()
a8.a2(b6,new A.k(w*(0.15+p*0.14),b2-B.n.F(p,3)*14))}},
aH(d){return!0}}
C.azw.prototype={
S(){return new C.azx(A.aS(x.S))},
gd4(){return this.d}}
C.azx.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hKQ(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
a1(){this.a3()
this.b9I()},
t(){var w=this.ch
if(w!=null)w.a5(0)
this.a4()},
b9I(){var w=this.ch
if(w!=null)w.a5(0)
this.ch=A.dD(B.uK,new C.cGN(this))},
bqK(d){var w,v=this
if(v.as||v.z.q(0,d))return
w=v.gkV()[v.e]
if(w.e[d]===w.b)v.l(new C.cGV(v,Math.max(10,100-25*(v.f-1)-15*v.z.a)))
else{v.l(new C.cGW(v,d))
A.cG(B.jg,new C.cGX(v))}},
cXH(){var w=this
if(!w.as&&w.f<w.gkV()[w.e].d.length)w.l(new C.cGY(w))},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.e
q=t.gkV()
w=r+1>=q.length?3:4
break
case 3:r=t.ch
if(r!=null)r.a5(0)
r=t.w
q=r===q.length?15:0
s=r*6+q
t.l(new C.cGZ(t,s))
w=5
return A.b(C.C_(t.a.d,s),$async$kO)
case 5:t.y=f
q=t.a
w=6
return A.b(C.C0(q.d,q.c.a,"who",t.r),$async$kO)
case 6:t.ax=f
if(t.c!=null)t.l(new C.cH_())
w=1
break
case 4:t.l(new C.cH0(t))
t.b9I()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="Who Am I?",a2=null
if(a0.at){w=A.at(A.c(""+a0.w+" of "+a0.gkV().length+" guessed",a2,a2,a2,a2,a2,a2,B.rv,a2,a2,a2),a2,a2,a2)
v=A.at(A.c(""+a0.r+" points",a2,a2,a2,a2,a2,a2,D.Wy,a2,a2,a2),a2,a2,a2)
u=a0.x
t=a0.y
if(t===0)t=u
return new C.tQ(a1,A.cj(A.a([D.bgb,w,v,B.aO,new C.IJ(u,t,a0.ax,a2),B.aO,A.at(C.uA("Back to the games",new C.cGP(a3),B.cU,B.jB,D.fA),a2,a2,a2)],x.p),a2,a2,B.ag,a2,a2,B.ah,!1),B.f9,a2)}w=a0.as
s=w?0:Math.max(1,13-3.5*(a0.f-1))
r=w?0:Math.max(0.1,0.92-0.25*(a0.f-1))
w=a0.e
v=a0.gkV()
u=x.X
t=x.p
w=A.a([A.c("Person "+(w+1)+" of "+v.length,a2,a2,a2,a2,a2,a2,D.LE,B.K,a2,a2),B.Y,A.at(A.lB(new C.cGQ(a0,r),a2,B.b4,B.hN,a2,a2,new A.bp(a2,s,u),x.i),a2,a2,a2),B.ay],t)
for(q=x.W,p=x.gW,o=0;n=a0.f,o<n;o=k){n=a0.e
m=new A.aL(16,16)
l=new A.az(B.cU,2,B.r,-1)
k=o+1
w.push(new A.rr(new A.bp(0,1,u),new C.cGR(),A.r(a2,new A.c1(B.aK,B.e,B.j,B.m,a2,B.p,a2,0,A.a([new A.qV(A.c(""+k,a2,a2,a2,a2,a2,a2,B.ru,a2,a2,a2),D.lz,a2,12,a2),B.ar,new A.bz(1,B.b6,A.c(v[n].d[o],a2,a2,a2,a2,a2,a2,D.fSz,a2,a2,a2),a2)],t),a2),B.f,a2,a2,new A.q(D.qD,a2,new A.bD(l,l,l,l),new A.bb(m,m,m,m),a2,a2,B.o),a2,a2,a2,B.cw,B.bg,a2,a2,a2),B.b4,B.jg,a2,new A.b8("clue-"+n+"-"+o,q),p))}if(!a0.as&&n<v[a0.e].d.length)w.push(A.at(A.bM(!1,D.hi8,a2,a2,!0,a2,a2,a2,a0.gcXG(),a2,a2),a2,a2,a2))
w.push(B.Q)
if(a0.as){u=D.lA.j(0.2)
q=A.p(16)
p=A.M(D.lA,B.r,1)
n=a0.e
m=A.c("It is "+v[n].b+"!  +"+a0.ay,a2,a2,a2,a2,a2,a2,B.fR,a2,a2,a2)
v=n+1>=v.length?"See my result":"Next person"
w.push(A.r(a2,A.x(A.a([m,B.Y,C.uA(v,a0.gqF(a0),B.cU,B.jh,D.fA)],t),B.m,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(u,a2,p,q,a2,a2,B.o),a2,a2,a2,a2,B.bH,a2,a2,a2))}else{t=A.a([],t)
for(n=a0.z,o=0;m=a0.e,o<v[m].e.length;++o){j=a0.Q===o
i=j?1:0
h=n.q(0,o)?B.dq:B.cU.j(0.2)
g=new A.aL(16,16)
l=new A.az(n.q(0,o)?B.iE:B.cU,2,B.r,-1)
f=v[a0.e].e[o]
e=n.q(0,o)?B.bV:B.c
d=n.q(0,o)?B.xN:a2
t.push(new A.rr(new A.bp(0,i,u),new C.cGS(),A.ay(a2,A.r(a2,A.c(f,a2,a2,a2,a2,a2,a2,new A.I(!0,e,a2,a2,a2,a2,16,B.u,a2,a2,a2,a2,a2,a2,a2,a2,a2,d,a2,a2,a2,a2,a2,a2,a2,a2),B.K,a2,a2),B.f,a2,D.afM,new A.q(h,a2,new A.bD(l,l,l,l),new A.bb(g,g,g,g),a2,a2,B.o),a2,a2,a2,a2,B.jz,a2,a2,a2),B.y,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cGT(a0,o),a2,a2,a2,a2,a2,a2,!1,B.a3),B.b4,B.mb,a2,new A.b8("opt-"+m+"-"+o+"-"+j,q),p))}w.push(A.bY(B.hc,t,B.bp,a2,10,10))}return new C.tQ(a1,A.cj(w,a2,a2,B.any,a2,a2,B.ah,!1),B.f9,a2)}}
C.aAv.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.aHJ.prototype={
aY(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.agt.prototype={
arH(d){},
asd(){var w=this,v=w.qk(new C.f7U(w))
v.fZ(0)
w.MG$!==$&&A.aV()
w.MG$=v}}
C.aLB.prototype={
gbn6(d){var w=this.c
return B.a.aw(w,0,Math.min(this.d,w.length))},
Wz(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.c=d
w.d=0
w.b=A.dD(E.a14,new C.fib(w))},
bt6(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.d=w.c.length
w.a.$0()},
t(){var w=this.b
return w==null?null:w.a5(0)}}
C.amY.prototype={
S(){return new C.amZ(new C.an7(),A.a([],x.t),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amZ.prototype={
gNr(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFd(w.c,10,w.e,!0)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nr(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqM(){var w=this.r
return w===$?this.r=new C.aLB(new C.bTJ(this)):w},
gaqx(d){var w,v,u=A.a([],x.t)
for(w=this.w,v=0;v<w.length;++v)if(w[v]===this.gNr()[v].c)u.push(1)
return u.length},
gbml(){var w=this.gho(0)
return w.gA2()==null?"Elder":B.a.i(w.gA2().b)},
a1(){this.a3()
this.asd()},
t(){var w,v=this
v.gqM().t()
v.f.t()
w=v.MG$
w===$&&A.d()
w.t()
w=v.qs$
w.W$=$.aA()
w.V$=0
v.bwP()},
cMe(){var w=this
w.l(new C.bTG(w))
w.gqM().Wz(w.gNr()[w.x].a)},
LS(d){var w,v=this,u=!0
if(v.Q)if(!v.as){u=v.gqM()
w=u.d
u=u.c
u=w<u.length||v.w.length>v.x}if(u)return
v.w.push(d)
u=v.qs$.a
v.ax=u
v.ay=u+1
v.l(new C.bTE())
A.cG(B.hN,new C.bTF(v))},
bqG(){var w=this.gaqx(0)/this.gNr().length*100
if(w>=90)return D.fco
if(w>=75)return D.fa5
if(w>=60)return D.f06
if(w>=45)return D.f3K
return D.eVi},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.as)return n.cuA()
w=A.bT(0,new A.dS(A.b4(m,m,m,new C.btY(n,n.qs$),B.aw),m),0,0,0)
if(!n.Q){v=D.qD.j(0.96)
u=A.p(20)
t=A.M(B.cU,B.r,3)
u=A.r(m,A.x(A.a([A.c("Elder "+n.gbml()+" is your teacher. Ten questions about the family are written on the board. Answer each one; the marks come at the end.",m,m,m,m,m,m,D.aYE,B.K,m,m),B.Y,C.uA("Start the test",n.gCD(),B.cU,B.j3,D.fA)],x.p),B.m,m,B.e,B.O,0,B.p),B.f,m,m,new A.q(v,m,t,u,m,m,B.o),m,m,m,m,B.bH,m,m,m)
v=u}else{v=n.x
u=n.gNr()
v=A.c("Question "+(v+1)+" of "+u.length,m,m,m,m,m,m,D.aYG,m,m,m)
if(n.Q){t=n.gqM()
t=t.d<t.c.length}else t=!1
if(t)u=D.fyE
else{t=n.x
s=A.a([],x.p)
for(r=0;q=u[n.x].b,r<q.length;++r){p=new A.aL(10,10)
o=new A.az(D.BY,4,B.r,-1)
s.push(A.ay(m,A.r(m,A.c(q[r],m,m,m,m,m,m,D.fJJ,B.K,m,m),B.f,m,D.afM,new A.q(D.bj3,m,new A.bD(o,o,o,o),new A.bb(p,p,p,p),m,m,B.o),m,m,m,m,B.P9,m,m,m),B.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.bTH(n,r),m,m,m,m,m,m,!1,B.a3))}u=A.bY(B.hc,s,B.bp,new A.b8("o"+t,x.W),8,8)}u=A.x(A.a([v,B.ak,A.qe(u,B.nB,A.ry(),B.b4,B.b4,A.a3K())],x.p),B.m,m,B.e,B.O,0,B.p)
v=u}return new C.tQ("Village School",new A.an(B.a0,m,B.ac,B.t,A.a([w,A.ao(10,v,m,m,10,10,m,m)],x.p),m),B.f9,m)},
cuA(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.bqG(),g=A.a([],x.t)
for(w=j.w,v=0;v<w.length;++v)if(w[v]!==j.gNr()[v].c)g.push(v)
u=A.p(22)
t=A.M(B.cU,B.r,4)
s=A.c(j.a.c.b,i,i,i,i,i,i,D.fOb,B.K,i,i)
r=A.c("Signed by Elder "+j.gbml(),i,i,i,i,i,i,D.fMQ,i,i,i)
q=x.p
p=A.a([A.c(h.a,i,i,i,i,i,i,D.fRW,i,i,i),D.eML],q)
o=A.c(h.b,i,i,i,i,i,i,D.fTQ,i,i,i)
n=j.gaqx(0)
m=j.gNr()
u=A.r(i,A.x(A.a([D.h3V,B.at,s,r,B.Y,new A.an(B.A,i,B.ac,B.t,p,i),o,B.ak,A.c(""+n+" of "+m.length+" right",i,i,i,i,i,i,D.acL,i,i,i),B.Q,D.auI],q),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(D.qD,i,t,u,i,i,B.o),i,i,i,i,B.f7,i,i,i)
t=j.y
s=j.z
if(s===0)s=t
s=A.a([u,B.ay,new C.IJ(t,s,j.at,i)],q)
if(g.length!==0){u=A.a([B.aO,D.hjb,B.Q],q)
for(t=g.length,l=0;l<g.length;g.length===t||(0,A.H)(g),++l){v=g[l]
r=new A.aL(14,14)
k=new A.az(B.bB,1,B.r,-1)
p=m[v]
u.push(A.r(i,A.x(A.a([A.c(p.a,i,i,i,i,i,i,B.ha,i,i,i),B.at,A.c("You said: "+p.b[w[v]],i,i,i,i,i,i,D.fPn,i,i,i),A.c(p.d,i,i,i,i,i,i,D.fRz,i,i,i)],q),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.dq,i,new A.bD(k,k,k,k),new A.bb(r,r,r,r),i,i,B.o),i,i,i,B.cw,B.bg,i,i,i))}B.d.u(s,u)}s.push(B.ay)
s.push(A.at(C.uA("Back to the games",new C.bTA(j),B.cU,B.jB,D.fA),i,i,i))
return new C.tQ("Village School",A.cj(s,i,i,B.bR,i,i,B.ah,!1),B.f9,i)}}
C.btY.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.b,d=e.qs$.a
a0.xH(e.f.Nd(a1))
w=C.hgg(a1)
v=a0.c
J.bq(v.save())
v.translate(w.a,w.b)
a0.bS(0,w.c)
if(e.Q){u=e.gqM()
t=u.d<u.c.length}else t=!1
for(s=0;s<2;++s){u=D.d04[s]-6
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=D.Gw.gp(0)
a0.aG(new A.a1(u,340,u+12,450),r)}u=A.bv(D.aaL.cr(10),B.i5)
$.T()
r=A.L()
r.r=D.BY.gp(0)
a0.ap(u,r)
r=A.bv(D.aaL,B.ip)
u=A.L()
u.san(A.jL(new A.k(30,96),new A.k(420,346),D.dlL,f,B.x,f))
a0.ap(r,u)
q=new A.e6()
q.d0(2)
for(p=0;p<18;++p){u=q.ah()
r=q.ah()
o=q.ah()
o=A.bX(new A.k(30+u*390,96+r*250),8+q.ah()*14,30+o*60)
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.025).gp(0)
a0.c3(o,r)}u=A.L()
u.r=K.akf.gp(0)
a0.aG(new A.a1(30,354,420,362),u)
u=A.L()
u.r=B.aR.gp(0)
a0.aG(D.fq4,u)
u=A.L()
u.r=B.bO.gp(0)
a0.aG(D.fq8,u)
u=A.bv(D.fpZ,B.h9)
r=A.L()
r.r=D.a_u.gp(0)
a0.ap(u,r)
n=B.h.D((d-e.ax)/0.7,0,1)
if(e.Q){u=e.gqM().gbn6(0)
m=A.ha(f,B.cM,f,7,f,A.cY(f,f,f,f,f,f,f,f,f,D.fW4,u+(t?"|":"")),B.a8,B.cg,f,B.e5,B.ci)
m.nJ(346)
J.bq(v.save())
u=A.hA(D.aaL)
r=$.l9()
v.clipRect(u,r[1],!0)
u=n<1
if(u&&e.w.length>e.x)v.clipRect(A.hA(new A.a1(30+390*n,96,420,346)),r[1],!0)
m.a2(a0,new A.k(52,118))
v.restore()
if(n>0&&u){u=30+390*n-20
r=126+40*Math.sin(n*9)
r=A.bv(new A.a1(u,r,u+40,r+90),B.fQ)
u=A.L()
u.r=D.byX.gp(0)
a0.ap(r,u)}}else{m=A.ha(f,B.cM,f,f,f,D.fGi,B.K,B.cg,f,B.e5,B.ci)
m.nJ(340)
m.a2(a0,new A.k(55,176))}if(t)for(u=d*1.2,r=d*3,p=0;p<8;++p){l=B.h.F(u+p/8,1)
o=B.n.F(e.gqM().d*9,310)
k=Math.sin(p+r)
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=B.c.j(0.7*(1-l)).gp(0)
a0.O(new A.k(70+o+k*6,166+l*70),1.6,j)}u=e.gho(0).gA2()
i=(u==null?f:u.c)===D.oC?1:0
h=d<e.ay
g=A.a([new A.y(470,new C.f7V(d,a0,i,t,h,D.eB3)),new A.y(520,new C.f7W(a0,d,t)),new A.y(575,new C.f7X(a0,d,t)),new A.y(585,new C.f7Y(this,a0,d,t)),new A.y(615,new C.f7Z(this,t,a0,d,h))],x.E)
B.d.b_(g,new C.f8_())
for(s=0;s<5;++s)g[s].b.$0()
v.restore()},
cct(d,e){var w,v,u,t,s,r,q,p=$.T(),o=A.a([],x.v),n=new A.aH(p.r,B.ai,null,null,o)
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
C.amW.prototype={
S(){return new C.amX(new C.an7(),A.S(x.S,x.i),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amX.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hJO(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gj7(){var w=this.z
return w===$?this.z=this.Gj(0):w},
gaMn(){var w,v,u,t,s=this,r=s.Q
if(r===$){w=A.a([],x.n)
v=0
for(;;){r=s.z
if(r===$){r=s.z=s.Gj(0)
u=r}else u=r
if(!(v<r.length))break
t=B.d.cd(u,v)
r=s.z
w.push(450*(t+0.5)/(r===$?s.z=s.Gj(0):r).length);++v}s.Q=w
r=w}return r},
Gj(d){var w,v,u,t,s=this.gkV()
if(d>=s.length)return A.a([],x.t)
w=s[d].d.length
s=J.eI(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=new A.e6()
u.d0(this.a.e+d*7)
B.d.eG(s,u)
if(w>1){u=A.a([],x.t)
for(v=0;v<w;++v)u.push(s[v]===v?1:0)
u=B.d.eJ(u,new C.bTm())===w}else u=!1
if(u){t=s[0]
s[0]=s[1]
s[1]=t}return s},
a1(){this.a3()
this.asd()},
t(){var w,v=this
v.e.t()
w=v.MG$
w===$&&A.d()
w.t()
w=v.qs$
w.W$=$.aA()
w.V$=0
v.bwO()},
arH(d){var w,v,u,t,s,r=this,q=r.gj7().length
for(w=d*9,v=0;v<q;++v){u=r.z
t=B.d.cd(u===$?r.z=r.Gj(0):u,v)
s=r.gaMn()
s[v]=s[v]+(450*(t+0.5)/q-r.gaMn()[v])*Math.min(1,w)}},
d23(d){var w,v=this
if(v.at||v.ay||d<0||d>=v.gj7().length)return
w=v.y
if(w===-1){v.l(new C.bTx(v,d))
return}if(w===d){v.l(new C.bTy(v))
return}v.l(new C.bTz(v,B.d.cd(v.gj7(),v.y),d,B.d.cd(v.gj7(),d)))},
cMV(d){var w,v,u,t,s=this
if(s.at||s.ay)return
w=A.a([],x.f7)
v=0
for(;;){u=s.z
if(!(v<(u===$?s.z=s.Gj(0):u).length))break
t=s.gkV()[s.f]
u=s.z
w.push(t.e[(u===$?s.z=s.Gj(0):u)[v]]===v);++v}s.l(new C.bTs(s,B.d.cD(w,new C.bTt())))},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.f
q=t.gkV().length
w=r+1>=q?3:4
break
case 3:r=t.r
q=r===q?15:0
s=r*10+q
t.l(new C.bTu(t,s))
w=5
return A.b(C.C_(t.a.d,s),$async$kO)
case 5:t.x=f
q=t.a
w=6
return A.b(C.C0(q.d,q.c.a,"lineup",t.r*10),$async$kO)
case 6:t.ch=f
if(t.c!=null)t.l(new C.bTv())
w=1
break
case 4:t.l(new C.bTw(t))
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.ay){w=A.at(A.c(""+l.r+" of "+l.gkV().length+" lines right",k,k,k,k,k,k,B.rv,k,k,k),k,k,k)
v=l.w
u=l.x
if(u===0)u=v
return new C.tQ("Line Up",A.cj(A.a([D.agF,w,B.aO,new C.IJ(v,u,l.ch,k),B.aO,A.at(C.uA("Back to the games",new C.bTo(d),B.cU,B.jB,D.fA),k,k,k)],x.p),k,k,B.ag,k,k,B.ah,!1),B.f9,k)}w=A.a([],x.t)
for(t=0;v=l.gkV(),t<v[l.f].d.length;++t)w.push(t)
B.d.b_(w,new C.bTp(l))
u=A.bT(0,A.ch(new C.bTq(l)),0,0,0)
s=l.f
r=A.c("Round "+(s+1)+" of "+v.length,k,k,k,k,k,k,D.aYG,k,k,k)
s=v[s]
q=x.p
s=A.ao(k,A.x(A.a([r,A.c(s.a,k,k,k,k,k,k,D.fOD,B.K,k,k),A.c(s.b,k,k,k,k,k,k,D.fQT,B.K,k,k)],q),B.m,k,B.e,B.j,0,B.p),k,k,12,12,4,k)
r=A.a([],q)
if(l.at){p=B.w.j(0.7)
o=A.p(16)
n=l.ax
m=A.M(n?D.lA:G.np,B.r,2)
r.push(A.r(k,A.c(n?"Yes! That is the right line. The whole village cheers.":"Not quite. The right line is: "+new A.O(w,new C.bTr(l),x.cM).aJ(0,", then ")+".",k,k,k,k,k,k,D.fSW,k,k,k),B.f,k,k,new A.q(p,k,m,o,k,k,B.o),k,k,k,B.d7,B.bg,k,k,1/0))}if(!l.at)r.push(C.uA("That is my line!",l.gcMU(l),B.cU,B.fW,D.fA))
else{w=l.f+1>=v.length?"See my result":"Next family"
r.push(C.uA(w,l.gqF(l),B.cU,B.jh,D.fA))}return new C.tQ("Line Up",new A.an(B.a0,k,B.ac,B.t,A.a([u,s,A.ao(12,A.x(r,B.m,k,B.e,B.O,0,B.p),k,k,12,12,k,k)],q),k),B.f9,k)}}
C.bku.prototype={
a2(c7,c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=this.b,c6=c5.qs$.a
c7.xH(c5.e.Nd(c8))
w=C.hgg(c8)
v=c7.c
J.bq(v.save())
v.translate(w.a,w.b)
c7.bS(0,w.c)
u=c5.gj7().length
t=$.T().r
s=x.v
r=new A.aH(t,B.ai,c4,c4,A.a([],s))
r.E(new A.b0(10,470))
r.E(new A.cs(225,500,440,470))
q=A.L()
q.r=D.a_u.gp(0)
q.b=B.ab
q.c=4
c7.ae(r,q)
for(q=c6*3,p=0;p<12;++p){o=30+p*36
n=470+30*Math.sin(3.141592653589793*(o-10)/430)*0.95
m=Math.sin(q+p)
l=A.a([],s)
k=new A.aH(t,B.ai,c4,c4,l)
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
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=[B.cU,G.np,D.lA,B.aI][B.n.F(p,4)].gp(0)
c7.ae(k,m)}this.b21(c7,"OLDEST",D.eC0,B.cU)
this.b21(c7,"YOUNGEST",D.eBu,B.be)
t=A.bv(D.fpT,B.fQ)
s=A.L()
s.r=D.Gw.gp(0)
c7.ap(t,s)
s=A.bv(D.fpS,B.ip)
t=A.L()
t.r=D.BY.gp(0)
c7.ap(s,t)
i=c6<c5.CW
h=c6<c5.cx
g=u>=5?0.92:1.12
t=A.a([],x.t)
for(f=0;f<u;++f)t.push(f)
B.d.b_(t,new C.dt4())
for(s=t.length,q=440/u-8,m=c6*10,l=!i,k=c5.as,j=c6*9,e=c6*8,d=c6*12,a0=0;a0<t.length;t.length===s||(0,A.H)(t),++a0){f=t[a0]
a1=c5.z
a2=B.d.cd(a1===$?c5.z=c5.Gj(0):a1,f)
o=c5.gaMn()[f]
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
a9=new A.ar(B.U,B.T,B.W,B.X,B.V)
a9.r=B.cU.j(0.22+0.1*Math.sin(e)).gp(0)
c7.O(new A.k(o,520),54,a9)}a9=D.dpQ[B.n.F(b0,6)]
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
else b9=a3?D.eE7:c4
if(b1)c0=new A.k(3+b2*8,-56)
else if(h&&a7)c0=D.aO8
else c0=a3?new A.k(30,-104+Math.sin(e)*5):c4
C.T5(c7,new A.k(o,612),b8,b5,(225-o)/225*0.5,-0.3,b9,c0,D.Kg,a9,b4,0,g,b3,b6,c6,b7)
a8=a8[c5.f].d[f]
c1=new A.j0(new A.f_(a8,c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fMk),B.a8,B.cg,new A.kd(1),"\u2026",c4,1,c4,B.ci,c4,B.cM)
c1.nJ(q)
c2=A.bv(A.bX(new A.k(o,650),24,c1.b.c+16),B.fQ)
$.T()
a8=new A.ar(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=B.ix
else a9=a7?B.t3:D.qD
a8.r=a9.gp(0)
c7.ap(c2,a8)
a8=new A.ar(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=D.lA
else a9=a7?G.np:D.lz
a8.r=a9.gp(0)
a8.b=B.ab
a8.c=2
c7.ap(c2,a8)
a8=c1.b
a9=a8.c
a8=a8.a.c
c1.a2(c7,new A.k(o-a9/2,650-a8.gb2(a8)/2))
c3=new A.j0(new A.f_(""+(a2+1),c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fME),B.a8,B.cg,new A.kd(1),c4,c4,c4,c4,B.ci,c4,B.cM)
c3.f3()
c3.a2(c7,new A.k(o-c3.b.c/2,668))}if(i)for(c5=c6*2,t=c6*120,s=c6*4,p=0;p<26;++p){o=B.h.F(p*53+Math.sin(c5+p)*20,450)
q=B.h.F(t+p*37,420)
J.bq(v.save())
v.translate(o,140+q)
v.rotate((s+p)*180/3.141592653589793,0,0)
q=A.bX(B.J,4,8)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=[B.cU,G.np,D.lA,B.aI,B.c][B.n.F(p,5)].gp(0)
c7.aG(q,m)
v.restore()}v.restore()},
b21(d,e,f,g){var w,v,u=null,t=A.ha(u,B.cM,u,u,u,A.cY(u,u,u,u,u,u,u,u,u,A.n(u,u,g,u,u,u,u,u,u,u,u,13,u,u,B.u,u,u,!0,u,2,u,u,u,K.A7,u,u),e),B.a8,B.cg,u,B.e5,B.ci)
t.f3()
w=t.b
v=w.c
w=w.a.c
t.a2(d,f.av(0,new A.k(v/2,w.gb2(w)/2)))},
aH(d){return!1}}
C.a2P.prototype={
a8(){return"_Trip."+this.b}}
C.amS.prototype={
S(){return new C.amT(D.Yk,new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amT.prototype={
gEf(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bFd(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nr(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqM(){var w=this.f
return w===$?this.f=new C.aLB(new C.bT8(this)):w},
gUt(){var w=this.gho(0)
return w.gA2()==null?"Grandma":B.a.i(w.gA2().b)},
a1(){this.a3()
this.asd()},
t(){var w,v=this
v.gqM().t()
w=v.MG$
w===$&&A.d()
w.t()
w=v.qs$
w.W$=$.aA()
w.V$=0
v.bwN()},
arH(d){var w,v,u,t=this
if(t.r!==D.aet)return
w=B.dN.az(0,B.h.D((t.cy+=d)/t.db,0,1))
v=t.cx
t.CW=v+520*w
if(t.cy>=t.db){t.CW=v+520
v=t.w
u=t.gEf()
if(v+1>=u.length){t.r=D.aeu
t.Xt()}else{++t.w
t.ay=!1
t.r=D.Yl
t.gqM().Wz(u[t.w].a)}if(t.c!=null)t.l(new C.bT6())}},
Xt(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$Xt=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.gqM().Wz("Karibu! Welcome home, my child. You answered every stop, and the whole family is proud of you. Come, sit, the food is ready.")
t=u.x
s=u.gEf().length
r=C.bHn(t,u.z,s)
u.as=r
w=2
return A.b(C.C_(u.a.d,r),$async$Xt)
case 2:u.at=e
s=u.a
w=3
return A.b(C.C0(s.d,s.c.a,"journey",u.x*10),$async$Xt)
case 3:u.ch=e
if(u.c!=null)u.l(new C.bT0())
return A.h(null,v)}})
return A.i($async$Xt,v)},
brZ(){this.aV8()},
aV8(){var w=this
w.cx=w.CW
w.cy=0
w.db=w.ay?3.4:2.6
w.r=D.aet
if(w.c!=null)w.l(new C.bT1())},
LS(d){var w,v,u,t,s=this
if(s.r!==D.Yl)return
w=s.gEf()
v=d===w[s.w].c
if(v){++s.x
u=++s.y
s.z=Math.max(s.z,u)}else{s.y=0
s.ay=!0}s.l(new C.bT5(s,d,v))
u=s.gqM()
t=s.w
u.Wz(v?"Hongera! "+w[t].d+" Beep beep, off you go!":"Pole, the tyre is flat! Listen: "+w[t].d+" We will limp on slowly.")},
cS9(){if(this.r!==D.Bw)return
this.aV8()},
C(d){var w,v,u,t=this,s=null,r=A.bT(0,new A.dS(A.b4(s,s,s,new C.bjU(t,t.qs$),B.aw),s),0,0,0),q=x.p,p=A.a([],q)
for(w=0;w<=t.gEf().length;++w){v=t.w
if(w<v||t.r===D.aeu)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(new A.bz(1,B.b6,A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,B.wV,s,s,s,s),s))}p.push(B.b9)
p.push(D.h5v)
return new C.tQ("Safari Journey",new A.an(B.a0,s,B.ac,B.t,A.a([r,A.ao(s,A.B(p,B.m,s,B.e,B.j,0,s,s),s,s,12,12,2,s),A.ao(10,t.cml(),s,s,10,10,s,s)],q),s),B.f9,s)},
cml(){var w,v,u,t,s,r,q,p,o=this,n=null,m=new C.bT4(o),l=D.qD.j(0.96),k=A.p(22),j=A.M(B.cU,B.r,3)
switch(o.r.a){case 0:w=A.x(A.a([A.c("A long drive to the village of Elder "+o.gUt()+". At every stop a villager asks you something about the family. Answer well and the bus flies. Get it wrong and a tyre goes flat!",n,n,n,n,n,n,D.aYE,B.K,n,n),B.Y,C.uA("Start the journey",o.gbrY(),B.cU,D.bTF,D.fA)],x.p),B.m,n,B.e,B.O,0,B.p)
break
case 3:w=D.bfJ
break
case 1:w=o.w
v=o.gEf()
w=m.$1("Stop "+(w+1)+" of "+v.length+" \xb7 a villager asks")
u=x.p
t=A.a([],u)
for(s=0;r=v[o.w].b,s<r.length;++s){q=new A.aL(14,14)
p=new A.az(D.lz,2.5,B.r,-1)
t.push(A.ay(n,A.r(n,A.c(r[s],n,n,n,n,n,n,D.aXX,B.K,n,n),B.f,n,D.afU,new A.q(D.alp,n,new A.bD(p,p,p,p),new A.bb(q,q,q,q),n,n,B.o),n,n,n,n,B.wR,n,n,n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.bT2(o,s),n,n,n,n,n,n,!1,B.a3))}w=A.x(A.a([w,B.Q,A.bY(B.bE,t,B.bp,n,8,8)],u),B.B,n,B.e,B.O,0,B.p)
break
case 2:w=m.$1(o.ax?"The villager cheers":"A flat tyre!")
v=o.w+1>=o.gEf().length?"Drive home":"Drive on"
v=A.x(A.a([w,B.Q,new A.bJ(B.a9,n,n,C.uA(v,o.gcS8(),B.cU,B.jh,D.fA),n)],x.p),B.B,n,B.e,B.O,0,B.p)
w=v
break
case 4:w=A.a([m.$1("Elder "+o.gUt()),B.Q,A.c(""+o.x+" of "+o.gEf().length+" right  \xb7  +"+o.as+" \u2b50",n,n,n,n,n,n,D.aYg,n,n,n)],x.p)
v=o.at
if(v>0){v=C.aRD(v)
u=C.aRD(o.at)
t=o.at
r=o.ch?" \xb7 \ud83c\udfc6 new record!":""
w.push(A.c(v.b+" "+u.a+" \xb7 "+t+" stars"+r,n,n,n,n,n,n,D.acL,n,n,n))}w.push(B.Q)
w.push(A.at(C.uA("Back to the games",new C.bT3(o),B.cU,B.jB,D.fA),n,n,n))
w=A.x(w,B.B,n,B.e,B.O,0,B.p)
break
default:w=n}return A.r(n,w,B.f,n,n,new A.q(l,n,j,k,D.aFa,n,B.o),n,n,n,n,B.bg,n,n,n)}}
C.bjU.prototype={
a2(d3,d4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=this.b,c5=c4.qs$.a,c6=d4.a,c7=d4.b,c8=c4.CW,c9=c4.gEf(),d0=B.h.D(c8/(520*(c9.length+1)),0,1),d1=c4.r===D.aet,d2=c7*0.5
c8=A.ap(D.bkx,D.bva,d0)
c8.toString
w=A.ap(D.ZF,G.aj1,d0)
w.toString
v=A.ap(B.ur,D.btz,d0)
v.toString
$.T()
u=A.L()
t=x.O
u.san(A.jL(B.J,new A.k(0,d2),A.a([c8,w,v],t),G.a5m,B.x,c3))
d3.aG(new A.a1(0,0,0+c6,0+c7),u)
s=new A.k(c6*(0.15+0.7*d0),d2*(0.28+0.45*d0*d0))
u=A.L()
u.san(A.wo(s,60,A.a([D.btY,B.L],t),c3,B.x,c3,c3,0))
d3.O(s,60,u)
u=A.L()
u.r=B.Gi.gp(0)
d3.O(s,22,u)
for(c8=c5*4,w=c6+240,v=c7*0.06,r=0;r<5;++r){q=B.h.F(r*190-c4.CW*0.06-c8,w)-120
p=v+B.n.F(r,3)*22
for(o=0;o<4;++o){n=D.dGI[o]
$.T()
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=B.c.j(0.75).gp(0)
d3.O(new A.k(q+n.a,p+n.b),18,u)}}for(w=d0*0.7,v=d2+4,u=d2-16,m=x.v,l=0;l<2;++l){k=$.T()
j=A.a([],m)
i=new A.aH(k.r,B.ai,c3,c3,j)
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
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=A.ap(l===0?D.bj6:D.byk,D.bo9,w).gp(0)
d3.ae(i,k)}for(w=d2+2,r=0;r<8;++r)this.ccu(d3,new A.k(B.h.F(B.h.F(r*300-c4.CW*0.5,2400)+2400,2400)-150,w),(r&1)===0,d0)
$.T()
w=A.L()
v=A.ap(D.akw,D.GK,d0)
v.toString
w.san(A.jL(new A.k(0,d2),new A.k(0,c7),A.a([v,D.bu_],t),c3,B.x,c3))
d3.aG(new A.a1(0,d2,c6,c7),w)
a0=c7*0.56
a1=c7*0.66
w=A.L()
w.r=D.bnr.gp(0)
d3.aG(new A.a1(0,a0,c6,a1),w)
w=A.L()
w.r=D.bxX.gp(0)
d3.aG(new A.a1(0,a0-3,c6,a0),w)
for(q=-B.h.F(c4.CW,70),w=(a0+a1)/2-2,v=w+4;q<c6;q+=70){u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=K.NA.gp(0)
d3.aG(new A.a1(q,w,q+36,v),u)}for(w=a0-6,v=w-36,u=v+36,t=w-34,k=c6*0.62,j=c6+160,h=c5*3,g=c5*6,f=w+40,e=w-20,d=e+20,a2=w-56,a3=a2+56,a4=w-66,a5=a4+20,a6=w-72,r=0;a7=c9.length,r<=a7;r=a8){a8=r+1
q=k+a8*520-c4.CW
if(q<-160||q>j)continue
a7=r===a7
a9=q+40
b0=a9-26
b1=$.T()
b2=new A.ar(B.U,B.T,B.W,B.X,B.V)
b2.r=D.biL.gp(0)
d3.aG(new A.a1(b0,v,b0+52,u),b2)
b2=A.a([],m)
b1=new A.aH(b1.r,B.ai,c3,c3,b2)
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
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.bvZ.gp(0)
d3.ae(b1,b0)
b0=a9-6
b1=new A.ar(B.U,B.T,B.W,B.X,B.V)
b1.r=D.fA.gp(0)
d3.aG(new A.a1(b0,e,b0+12,d),b1)
b4=q-36
b1=b4-2
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.Gw.gp(0)
d3.aG(new A.a1(b1,a2,b1+4,a3),b0)
b0=b4-30
b5=A.bv(new A.a1(b0,a4,b0+60,a5),B.kb)
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.bzs.gp(0)
d3.ap(b5,b0)
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.BY.gp(0)
b0.b=B.ab
b0.c=2
d3.ap(b5,b0)
b6=a7?"HOME":"STOP "+a8
b7=new A.j0(new A.f_(b6,c3,c3,B.d5,c3,c3,c3,c3,c3,c3,D.fKO),B.a8,B.cg,new A.kd(1),c3,c3,c3,c3,B.ci,c3,B.cM)
b7.f3()
b0=b7.b
b1=b0.c
b0=b0.a.c
b7.a2(d3,new A.k(b4-b1/2,a2-b0.gb2(b0)/2))
if(a7)b8=c4.r===D.aeu
else if(r===c4.w){b0=c4.r
b0=b0===D.Yl||b0===D.Bw
b8=b0}else b8=!1
if(a7){b0=c4.gho(0).gA2()
b9=(b0==null?c3:b0.c)===D.oC?1:0}else b9=[0,3,6,7,2,1,4,5][B.n.F(r,8)]
b0=c4.gqM()
c0=b0.d<b0.c.length&&b8
c1=b8&&c4.r===D.Bw
b0=c0?C.hG4(c5,r):0
if(c1)b1=c4.ax?1:-0.3
else b1=a7&&b8?1:0.4
b2=b8&&c4.r===D.Yl?0.4:0
b3=c1&&c4.ax?0.5:0
if(a7&&b8)a7=new A.k(40,-110+Math.sin(g)*10)
else a7=c0?new A.k(44+Math.sin(h)*8,-66+Math.sin(c8)*10):c3
C.T5(d3,new A.k(q+4,f),0,b2,-0.8,-0.2,c3,a7,new A.k(q-200,w),b9,b0,0,0.85,b1,b3,c5+r,-0.3)}c9=c6*0.28
this.bIN(d3,new A.k(c9,a1-6),c5,d1,d4)
if(d1)for(w=c5*1.6,v=c9-90,u=a1-10,r=0;r<7;++r){c2=B.h.F(w+r/7,1)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bxm.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v-c2*70,u-c2*18),6+c2*16,t)}if(c4.ay&&c4.r!==D.Yk)for(w=c5*1.2,v=c9+62,u=a1-40,r=0;r<5;++r){c2=B.h.F(w+r/5,1)
t=Math.sin(r+c8)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v+t*5,u-c2*50),4+c2*10,m)}if(c4.r===D.Bw&&c4.ax){b7=A.ha(c3,B.cM,c3,c3,c3,A.cY(c3,c3,c3,c3,c3,c3,c3,c3,c3,A.n(c3,c3,B.cU,c3,c3,c3,c3,c3,c3,c3,c3,24,c3,c3,B.u,c3,c3,!0,c3,c3,c3,c3,c3,Aa.Jb,c3,c3),"BEEP BEEP!"),B.a8,B.cg,c3,B.e5,B.ci)
b7.f3()
b7.a2(d3,new A.k(c9-b7.b.c/2+40,a0-96-Math.abs(Math.sin(c5*9))*6))}},
ccu(d,e,f,g){var w,v,u,t,s,r,q,p,o=A.ap(D.bts,D.bmL,g)
o.toString
if(f){w=new A.aH($.T().r,B.ai,null,null,A.a([],x.v))
v=e.a
u=e.b
w.E(new A.b0(v-16,u))
t=u-36
s=u-56
w.E(new A.cs(v-9,t,v-7,s))
w.E(new A.aq(v+7,s))
w.E(new A.cs(v+9,t,v+16,u))
w.E(new A.by())
t=A.L()
t.r=D.a00.gp(0)
d.ae(w,t)
for(w=v+0,t=u+-54,s=u+-72,u+=-76,r=0;r<4;++r){q=D.d4h[r]
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=D.a00.gp(0)
p.c=4
p.d=B.bF
d.ag(new A.k(w,t),new A.k(v+q*24,s),p)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=o.gp(0)
d.O(new A.k(v+q*26,u),10,p)}}else{w=e.X(0,D.eE4)
$.T()
v=A.L()
v.r=D.biN.gp(0)
v.c=4
d.ag(e,w,v)
v=A.bX(e.X(0,D.eE5),16,60)
w=A.L()
w.r=o.gp(0)
d.c3(v,w)}},
bIN(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5?Math.sin(a4*22)*1.6:Math.sin(a4*2)*0.4,d=this.b,a0=d.ay&&d.r!==D.Yk?0.045:0,a1=a2.c
J.bq(a1.save())
a1.translate(a3.a,a3.b+e)
a2.jL(0,a0)
for(w=0;w<2;++w){v=D.dye[w]
u=d.ay&&d.r!==D.Yk&&v>0
J.bq(a1.save())
a1.translate(v,-4+(u?4:0))
t=u?15:18
$.T()
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.byc.gp(0)
a2.O(B.J,t,s)
a1.rotate(d.CW/18*180/3.141592653589793,0,0)
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.bqe.gp(0)
a2.O(B.J,9,s)
for(r=0;r<4;++r){t=r*3.141592653589793/2
s=Math.cos(t)
t=Math.sin(t)
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.br.gp(0)
q.c=2
a2.ag(B.J,new A.k(s*9,t*9),q)}a1.restore()}p=A.rf(D.fqh,B.fQ,B.fQ,B.hU,B.hD)
$.T()
t=A.L()
t.san(A.jL(D.eA9,B.a9E,D.dnc,G.a5m,B.x,f))
a2.ap(p,t)
for(o=0;o<20;++o){t=-100+o*10
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.dgG[B.n.F(o,4)].gp(0)
a2.aG(new A.a1(t,-26,t+10,-19),s)}n=d.r===D.Bw&&d.ax
m=[2,3,4,5]
for(t=a4*10,o=0;o<4;++o){s=-88+o*38
q=s+32
l=new A.a1(s,-66,q,-36)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(l,B.oZ)),$.my(),!0)
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=D.ZF.gp(0)
a2.aG(l,k)
k=m[o]
j=n?1:0.35
i=n?0.5:0
h=d.ay&&d.r===D.Bw?1:0
g=n?Math.max(0,Math.sin(t+o))*6:0
C.T5(a2,new A.k(s+(q-s)/2,-10),g,h,0.5,-0.2,f,f,D.aO_,k,i,0,0.4,j,0,a4,0)
a1.restore()
j=A.bv(l,B.oZ)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=D.alr.gp(0)
i.b=B.ab
i.c=2
a2.ap(j,i)}d=A.bv(D.VD,B.oZ)
t=A.L()
t.r=D.ZF.gp(0)
a2.ap(d,t)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(D.VD,B.oZ)),$.my(),!0)
C.T5(a2,new A.k(D.VD.gbA().a,-10),0,0,0.7,-0.1,f,f,D.aO_,6,0,0,0.4,0.5,0,a4,0)
a1.restore()
t=A.bv(D.VD,B.oZ)
d=A.L()
d.r=D.alr.gp(0)
d.b=B.ab
d.c=2
a2.ap(t,d)
d=A.L()
d.r=Ac.Oc.gp(0)
a2.O(D.eCg,4,d)
d=A.L()
d.r=D.Gw.gp(0)
a2.aG(D.fro,d)
for(w=0;w<3;++w){v=D.dyg[w]
d=A.bv(new A.a1(v,-96,v+28,-79),B.kb)
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.GK.gp(0)
a2.ap(d,t)}a1.restore()},
aH(d){return!1}}
C.aCq.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhs.prototype={}
C.aCs.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bht.prototype={}
C.aCt.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhu.prototype={}
C.a7m.prototype={
C(d){var w=null
return new A.a6(1/0,this.c,A.b4(w,w,w,new C.bk0(w),B.aw),w)}}
C.bk0.prototype={
a2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a0.b,e=f*1.1
for(w=a0.a,v=e+0.5,u=0+f,t=e*0.15,s=f/2,r=e/2,q=f*0.8,p=e*0.85,o=x.v,f*=0.2,n=0,m=0;m<w;m+=e){l=D.dw4[B.n.F(n,6)]
k=$.T()
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=l.gp(0)
d.aG(new A.a1(m,0,m+v,u),j)
if(B.n.F(n,3)===0){j=A.a([],o)
i=new A.aH(k.r,B.ai,null,null,j)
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
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=B.c.j(0.85).gp(0)
d.ae(i,k)}++n}},
aH(d){return!1}}
C.tQ.prototype={
C(d){var w=null,v=x.p,u=A.a([A.aK(w,w,w,w,Af.a4M,w,w,w,new C.bT_(d),w,w,w,w,w,w),A.E(A.c(this.c,w,1,B.a2,w,w,w,D.fI4,w,w,w),1)],v)
B.d.u(u,this.e)
return A.cc(w,D.Zq,A.r(w,A.bo(!0,A.x(A.a([D.c85,new A.C(D.bKq,A.B(u,B.m,w,B.e,B.j,0,w,w),w),A.E(this.d,1)],v),B.m,w,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),B.f,w,w,D.bb2,w,w,w,w,w,w,w,w),w,!1,!1,w,w)}}
C.IJ.prototype={
C(d){var w=null,v=this.d,u=C.aRD(v),t=C.ioG(v),s=B.c.j(0.08),r=A.p(18),q=A.M(B.cU.j(0.6),B.r,1.5),p=A.a([A.c("+"+this.c+" \u2b50 Family Stars",w,w,w,w,w,w,D.fKz,w,w,w)],x.p)
if(this.e)p.push(D.eGC)
p.push(B.ak)
p.push(A.c(u.b+" "+u.a+"  \xb7  "+v+" stars",w,w,w,w,w,w,B.ha,w,w,w))
if(t!=null)p.push(new A.C(B.qS,A.c(""+(t.c-v)+" more stars for "+t.b+" "+t.a,w,w,w,w,w,w,B.B8,w,w,w),w))
return A.r(w,A.x(p,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(s,w,q,r,w,w,B.o),w,w,w,w,B.bH,w,w,w)}}
C.WS.prototype={
S(){return new C.bmL(A.S(x.N,x.S),B.n.F(Date.now(),1e5))},
cZ_(d){return this.f.$1(d)},
ge4(){return this.d}}
C.bmL.prototype={
gTs(){var w=this.d
return w===$?this.d=this.a.c:w},
a1(){this.a3()
this.Qd()},
Qd(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$Qd=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.bTL(u.a.d),$async$Qd)
case 2:n=e
t=u.f,s=0
case 3:if(!(s<8)){w=5
break}r=D.dl4[s]
q=u.a
p=q.d
o=u.d
m=t
l=r
w=6
return A.b(C.bTK(p,(o===$?u.d=q.c:o).a,r),$async$Qd)
case 6:m.n(0,l,e)
case 4:++s
w=3
break
case 5:if(u.c!=null)u.l(new C.e1u(u,n))
return A.h(null,v)}})
return A.i($async$Qd,v)},
uW(d){return this.cpj(d)},
cpj(d){var w=0,v=A.j(x.H),u=this,t
var $async$uW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.a8(t,!1).cg(A.ek(new C.e1v(d),!1,null,x.H)),$async$uW)
case 2:u.r=B.n.F(Date.now(),1e5)
if(u.c!=null)u.Qd()
return A.h(null,v)}})
return A.i($async$uW,v)},
gb7c(){var w,v,u,t=C.Nr(this.gTs()),s=A.a([],x.s)
for(w=t.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)s.push(B.a.i(w[u].b))
return s},
a3i(d){return this.cwu(d)},
cwu(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a3i=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=A.a([],x.Y)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.H)(d),++s)r.push(d[s].aj())
w=2
return A.b(u.a.cZ_(r),$async$a3i)
case 2:if(u.c!=null)u.l(new C.e1w(u,r))
return A.h(null,v)}})
return A.i($async$a3i,v)},
Pw(d){return this.bRy(d)},
bRy(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Pw=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=C.hiI(t.gTs())
if(d==null){s=Date.now()
r=A.a([],x.b)
q=new C.N9("g"+s,"",r)}else q=d
s=t.c
s.toString
r=x.fH
w=3
return A.b(A.a8(s,!1).cg(A.ek(new C.e1s(q),!1,null,r)),$async$Pw)
case 3:p=f
if(p==null){w=1
break}s=A.a([],x.c)
for(o=j.length,n=p.a,m=0;m<j.length;j.length===o||(0,A.H)(j),++m){l=j[m]
if(l.a!==n)s.push(l)}k=B.d.bp(j,new C.e1t(p))
o=s.length
B.d.cf(s,k<0?o:Math.min(k,o),p)
w=4
return A.b(t.a3i(A.cF(s,0,A.ds(2,"count",x.S),r).d1(0)),$async$Pw)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pw,v)},
Yo(d,e){return this.bP8(0,e)},
bP8(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o
var $async$Yo=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=u.c
o.toString
w=4
return A.b(A.cp(null,null,!0,null,new C.e1r(e),o,null,!0,!0,x.y),$async$Yo)
case 4:w=g===!0?2:3
break
case 2:o=A.a([],x.c)
for(t=C.hiI(u.gTs()),s=t.length,r=e.a,q=0;q<t.length;t.length===s||(0,A.H)(t),++q){p=t[q]
if(p.a!==r)o.push(p)}w=5
return A.b(u.a3i(o),$async$Yo)
case 5:case 3:return A.h(null,v)}})
return A.i($async$Yo,v)},
aaW(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=h==null,n=o?new C.e1o(this,j):h
o=o?0.55:1
w=A.ap(g,B.w,0.45)
w.toString
w=A.a([g,w],x.O)
v=A.p(20)
u=A.M(B.aY,B.r,1)
t=A.a([new A.ad(0,B.I,g.j(0.35),B.cH,12)],x.V)
s=x.p
r=A.a([A.c(d,p,p,p,p,p,p,B.Wt,p,p,p),B.b7],s)
q=A.p(10)
r.push(A.r(p,A.c(i,p,p,p,p,p,p,D.fIV,p,p,p),B.f,p,p,new A.q(B.hL,p,p,q,p,p,B.o),p,p,p,p,B.CW,p,p,p))
return A.ay(p,A.d1(A.r(p,A.x(A.a([A.B(r,B.m,p,B.e,B.j,0,p,p),B.b7,A.c(e,p,2,p,p,p,p,D.fQL,p,p,p),B.cT,A.c(f,p,3,B.a2,p,p,p,D.fJH,p,p,p)],s),B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(p,p,u,v,t,new A.ab(B.aC,B.aH,B.x,w,p,p),B.o),p,p,p,p,B.Hj,p,p,p),o),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,!1,B.a3)},
XS(d,e,f,g,h,i){return this.aaW(d,e,f,g,h,i,null)},
C(a2){var w,v,u,t,s=this,r=null,q=C.Nr(s.gTs()),p=s.gTs(),o=C.aRD(s.e),n=C.hiI(p),m=s.a.e&&J.aa(p.z)<2,l=new C.e1x(s),k=C.hJO(p,1).length,j=C.hJY(p,1).length,i=C.hKQ(p,1).length,h=B.c.j(0.07),g=A.p(20),f=A.M(B.cU.j(0.5),B.r,1),e=A.c(o.b,r,r,r,r,r,r,I.acw,r,r,r),d=A.c(o.a,r,r,r,r,r,r,D.fOf,r,r,r),a0=q.b.length,a1=x.p
g=A.r(r,A.B(A.a([e,B.bc,A.E(A.x(A.a([d,A.c(a0>=3?"The games are made from the "+a0+" people in this tree.":"Add at least 3 people to the tree for games about your own family. Until then the elders teach culture.",r,r,r,r,r,r,B.WM,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),1),A.x(A.a([A.c(""+s.e,r,r,r,r,r,r,B.rv,r,r,r),D.hbr],a1),B.m,r,B.e,B.j,0,B.p)],a1),B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(h,r,f,g,r,r,B.o),r,r,r,r,B.bH,r,r,r)
f=s.XS("\ud83c\udfaf","Family Kahoot","Race the clock. Answer fast, keep a streak, climb the podium against your family.",B.ax,new C.e1y(s,p),l.$1("kahoot"))
h=s.XS("\ud83d\udd25","Fireside Stories","Sit by the fire in the village. The elder teaches, the children answer.",D.lz,new C.e1z(s,p),l.$1("fire"))
a0=s.XS("\ud83e\uddfa","Calabash Catch","Gourds with the answers fall from the baobab. Slide the basket under the right one!",B.uD,new C.e1A(s,p),l.$1("catch"))
j=j!==0?new C.e1D(s,p):r
j=s.aaW("\ud83c\udf31","Plant the Tree","Drag the children onto the branches under their parent and watch the tree grow.",B.hZ,j,l.$1("plant"),"Add a parent with two children, and one more person.")
i=i!==0?new C.e1E(s,p):r
i=s.aaW("\ud83c\udfad","Who Am I?","A shadow turns into a face as the clues come. Who is hiding in it?",B.m0,i,l.$1("who"),"Add at least 3 people with some facts about them (parents, jobs, birthplaces).")
e=s.XS("\ud83d\ude8c","Safari Journey","Ride a bus across the savanna to the elder village. A villager asks a question at every stop. A wrong answer is a flat tyre!",B.eB,new C.e1F(s,p),l.$1("journey"))
k=k!==0?new C.e1G(s,p):r
k=A.a([g,B.aO,D.hfm,B.Q,A.kY(0.98,A.a([f,h,a0,j,i,e,s.aaW("\ud83c\udf33","Line Up","The family stands under the baobab. Swap them into a line, oldest to youngest.",B.eQ,k,l.$1("lineup"),"Add a parent with two children, or a family with more than one generation."),s.XS("\ud83c\udfeb","Village School","Sit with the children while the elder writes the questions on the chalkboard. A real test with a report card.",B.df,new C.e1H(s,p),l.$1("school"))],a1),2,12,r,12,r,B.eg,!0),B.dr,A.B(A.a([D.bMd,A.c(""+n.length+" of 2",r,r,r,r,r,r,D.fJ_,r,r,r)],a1),B.m,r,B.e,B.j,0,r,r),B.Q],a1)
for(j=n.length,w=0;i=n.length,w<i;n.length===j||(0,A.H)(n),++w){v=n[w]
i=B.c.j(0.07)
h=new A.aL(18,18)
u=new A.az(B.aY,1,B.r,-1)
g=B.a.i(v.b)
g=A.a([D.fXw,B.bc,new A.bz(1,B.b6,A.x(A.a([A.c(g.length===0?"Untitled game":g,r,1,B.a2,r,r,r,B.hs,r,r,r),A.c(""+v.gaq8(0).length+" questions \xb7 Kahoot style",r,r,r,r,r,r,B.B8,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),r)],a1)
if(v.gaq8(0).length>=2){f=D.lA.j(0.2)
t=new A.az(D.lA,1,B.r,-1)
g.push(A.ay(r,A.r(r,A.W(B.fO,D.lA,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1I(s,v,p),r,r,r,r,r,r,!1,B.a3))}if(s.a.e){f=B.cU.j(0.2)
t=new A.az(B.cU,1,B.r,-1)
f=A.ay(r,A.r(r,A.W(B.j3,B.cU,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1J(s,v),r,r,r,r,r,r,!1,B.a3)
e=B.iE.j(0.2)
t=new A.az(B.iE,1,B.r,-1)
B.d.u(g,A.a([B.b9,f,B.b9,A.ay(r,A.r(r,A.W(B.ey,B.iE,r,r,r,20),B.f,r,r,new A.q(e,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1K(s,v),r,r,r,r,r,r,!1,B.a3)],a1))}k.push(A.r(r,new A.c1(B.aK,B.e,B.j,B.m,r,B.p,r,0,g,r),B.f,r,r,new A.q(i,r,new A.bD(u,u,u,u),new A.bb(h,h,h,h),r,r,B.o),r,r,r,B.d7,B.bg,r,r,r))}if(s.a.e){j=m?new C.e1B(s):new C.e1C(a2)
i=A.p(18)
h=A.M(m?B.cU:B.aY,B.r,2)
g=m?B.cU.j(0.12):B.dq
f=m?"\uff0b Make your own game  ("+(2-n.length)+" left)":"Both games are made"
k.push(A.ay(r,A.r(r,A.at(A.c(f,r,r,r,r,r,r,A.n(r,r,m?B.cU:B.aF,r,r,r,r,r,r,r,r,15,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),r,r,r),B.f,r,r,new A.q(g,r,h,i,r,r,B.o),r,r,r,r,B.a1f,r,r,r),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,j,r,r,r,r,r,r,!1,B.a3))}else if(i===0)k.push(D.hgd)
k.push(B.ay)
k.push(D.auI)
return new C.tQ("Family Games \xb7 "+p.b,A.cj(k,r,r,D.bGu,r,r,B.ah,!1),B.f9,r)}}
C.a0G.prototype={
a8(){return"_KPhase."+this.b}}
C.amU.prototype={
S(){return new C.amV(D.b2M)},
gd4(){return this.e}}
C.amV.prototype={
t(){var w=this.at
if(w!=null)w.a5(0)
w=this.ax
if(w!=null)w.a5(0)
this.a4()},
fZ(d){var w,v=this
v.l(new C.bTk(v))
w=v.at
if(w!=null)w.a5(0)
v.at=A.dD(B.fM,new C.bTl(v))},
aQC(){var w=this,v=w.ax
if(v!=null)v.a5(0)
w.l(new C.bTa(w))
v=w.at
if(v!=null)v.a5(0)
w.at=A.dD(B.fg,new C.bTb(w))},
LS(d){var w
if(this.d!==D.ae_)return
w=this.at
if(w!=null)w.a5(0)
this.b78(d)},
b78(d){var w,v=this,u={},t=v.a.w[v.e]
u.a=0
if(d===t.c){w=++v.r
v.w=Math.max(v.w,w);++v.x
w=B.h.R(500+500*B.h.D(v.as/t.r,0,1))+100*Math.min(w-1,5)
u.a=w
v.f+=w}else v.r=0
v.l(new C.bTg(u,v,d))
u=v.ax
if(u!=null)u.a5(0)
v.ax=A.cG(B.uK,v.giN(v))},
cLy(d){var w=this
if(w.d!==D.XQ)return
if(w.e+1>=w.a.w.length)w.Z7()
else{w.l(new C.bTh(w))
w.aQC()}},
Z7(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$Z7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=u.ax
if(p!=null)p.a5(0)
p=u.x
t=u.a.w.length
s=C.bHn(p,u.w,t)
u.l(new C.bTd(u,s))
w=2
return A.b(C.C_(u.a.e,s),$async$Z7)
case 2:r=e
t=u.a
w=3
return A.b(C.C0(t.e,t.f,t.r,u.f),$async$Z7)
case 3:q=e
if(u.c!=null)u.l(new C.bTe(u,r,q))
return A.h(null,v)}})
return A.i($async$Z7,v)},
cMl(){var w,v,u,t,s=this,r=s.a,q=new A.e6()
q.d0(r.w.length*31+B.a.gY(r.f))
w=s.a.w.length*900
v=A.a([new A.aY("You",s.f,!0)],x.bd)
r=A.A(s.a.x,x.N)
B.d.eG(r,q)
for(r=A.cF(r,0,A.ds(4,"count",x.S),A.U(r).c),u=r.$ti,r=new A.bN(r,r.gI(0),u.k("bN<ak.E>")),u=u.k("ak.E");r.A();){t=r.d
if(t==null)t=u.a(t)
v.push(new A.aY(t,B.h.R(w*(0.35+q.ah()*0.5)),!1))}B.d.b_(v,new C.bTi())
return v},
C(d){var w,v,u=this,t=null,s=u.a.c,r=u.d
A:{if(D.b2M===r){w=A.a([D.hbP,B.Y,A.c(s,t,t,t,t,t,t,B.acD,B.K,t,t)],x.p)
v=u.a.d
if(v.length!==0)w.push(A.c(v,t,t,t,t,t,t,D.fJ7,t,t,t))
w.push(B.ay)
w.push(A.c(""+u.a.w.length+" questions. The faster you answer, the more points you win. Keep a streak for a bonus.",t,t,t,t,t,t,B.Be,B.K,t,t))
w.push(B.ee)
w.push(C.uA("Play",u.gf7(u),B.cU,B.fO,D.fA))
w=A.at(new A.C(B.eC,A.x(w,B.m,t,B.e,B.O,0,B.p),t),t,t,t)
break A}if(D.b2N===r){w=A.at(A.c(""+u.z,t,t,t,t,t,t,D.fRf,t,t,t),t,t,t)
break A}if(D.ae_===r||D.XQ===r){w=u.crS()
break A}if(D.b2O===r){w=u.ccv()
break A}w=t}return new C.tQ(s,w,B.f9,t)},
crS(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d===D.XQ,h=k.y,g=k.a.w,f=k.e,e=h===g[f].c
h=x.p
g=A.a([A.c(""+(f+1)+"/"+g.length,j,j,j,j,j,j,D.aXM,j,j,j),B.b7],h)
f=k.r
if(f>=2)g.push(A.c("\ud83d\udd25 "+f+" in a row",j,j,j,j,j,j,D.LE,j,j,j))
g.push(B.ar)
f=A.p(14)
g.push(A.r(j,A.c(""+k.f,j,j,j,j,j,j,B.ke,j,j,j),B.f,j,j,new A.q(B.bB,j,j,f,j,j,B.o),j,j,j,j,A3.CK,j,j,j))
g=A.B(g,B.m,j,B.e,B.j,0,j,j)
f=A.p(6)
w=i?0:B.h.D(k.as/k.a.w[k.e].r,0,1)
f=A.bB(f,A.kn(B.bB,j,k.as<5?B.iE:B.cU,9,j,w,j),B.ap)
w=A.p(22)
v=A.M(B.cU,B.r,3)
if(i){if(k.y<0)u="Time's up!"
else u=e?"Correct! +"+k.Q:"Not this time"
u=A.x(A.a([A.c(u,j,j,j,j,j,j,A.n(j,j,e?D.lA:G.np,j,j,j,j,j,j,j,j,24,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.Q,A.c(k.a.w[k.e].d,j,j,j,j,j,j,D.fIc,B.K,j,j)],h),B.m,j,B.e,B.O,0,B.p)}else u=A.c(k.a.w[k.e].a,j,j,j,j,j,j,D.fTk,B.K,j,j)
w=A.E(A.r(j,A.at(u,j,j,j),B.f,j,j,new A.q(D.qD,j,v,w,j,j,B.o),j,j,j,j,B.f7,j,j,1/0),3)
v=A.a([],h)
for(u=k.giN(k),t=0;s=k.a.w[k.e],r=s.b,t<r.length;++t){q=i?u:new C.bTf(k,t)
p=i&&t!==s.c&&t!==k.y?0.3:1
o=B.n.F(t,4)
n=D.aEP[o]
m=new A.aL(16,16)
l=new A.az(i&&t===s.c?B.c:B.L,4,B.r,-1)
r=A.a([A.c(D.aF6[o],j,j,j,j,j,j,D.fK8,j,j,j),B.ar,new A.bz(1,B.b6,A.c(r[t],j,3,B.a2,j,j,j,D.fJ4,j,j,j),j)],h)
if(i&&t===k.a.w[k.e].c)r.push(R.atd)
if(i&&t===k.y&&t!==k.a.w[k.e].c)r.push(D.c08)
v.push(A.ay(j,new A.To(A.r(j,new A.c1(B.aK,B.e,B.j,B.m,j,B.p,j,0,r,j),B.f,j,j,new A.q(n,j,new A.bD(l,l,l,l),new A.bb(m,m,m,m),O.aDc,j,B.o),j,j,j,j,B.ew,j,j,j),p,B.b4,B.a4,j,j),B.y,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,q,j,j,j,j,j,j,!1,B.a3))}h=A.a([g,B.ak,f,B.ad,w,B.ad,A.E(A.kY(1.45,v,2,10,j,10,j,B.eg,!1),4)],h)
if(i)h.push(D.eFO)
return new A.C(D.anq,A.x(h,B.m,j,B.e,B.j,0,B.p),j)},
ccv(){var w,v,u,t,s,r,q,p=this,o=null,n=p.cMl(),m=x.p,l=A.a([D.bf0,A.at(A.c(""+p.x+" of "+p.a.w.length+" right",o,o,o,o,o,o,B.rv,o,o,o),o,o,o),A.at(A.c(""+p.f+" points \xb7 best streak "+p.w,o,o,o,o,o,o,D.Wy,o,o,o),o,o,o),B.aO],m)
for(w=0;w<n.length;++w){v=n[w].c?B.cU.j(0.25):B.dq
u=new A.aL(14,14)
t=n[w]
s=t.c
r=new A.az(s?B.cU:B.bB,1,B.r,-1)
q=A.c(w<3?D.dnu[w]:""+(w+1),o,o,o,o,o,o,B.q8,o,o,o)
s=s?B.u:B.P
l.push(A.r(o,new A.c1(B.aK,B.e,B.j,B.m,o,B.p,o,0,A.a([new A.a6(34,o,q,o),new A.bz(1,B.b6,A.c(t.a,o,o,o,o,o,o,new A.I(!0,B.c,o,o,o,o,16,s,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o),A.c(""+t.b,o,o,o,o,o,o,B.ke,o,o,o)],m),o),B.f,o,o,new A.q(v,o,new A.bD(r,r,r,r),new A.bb(u,u,u,u),o,o,B.o),o,o,o,B.cw,B.fn,o,o,o))}l.push(B.Y)
m=p.ay
v=p.ch
if(v===0)v=m
l.push(new C.IJ(m,v,p.CW,o))
l.push(B.aO)
l.push(A.at(C.uA("Back to the games",new C.bTc(p),B.cU,B.jB,D.fA),o,o,o))
return A.cj(l,o,o,B.f7,o,o,B.ah,!1)}}
C.Uw.prototype={
S(){return new C.amR(A.S(x.de,x.er))}}
C.amR.prototype={
gDW(){var w,v=this,u=v.d
if(u===$){w=C.hoB(v.a.c.aj())
v.d!==$&&A.bE()
v.d=w
u=w}return u},
gm5(d){var w,v,u=this,t=u.e
if(t===$){w=u.gDW().b
v=$.aA()
u.e!==$&&A.bE()
t=u.e=new A.aw(new A.bi(w,B.b8,B.aN),v)}return t},
cfF(d){return this.f.bX(0,d,new C.bSL(d))},
a1(){this.a3()
var w=this.gDW().c
if(w.length===0)w.push(C.ha6(null,0,20,""))},
t(){var w,v,u=this.gm5(0)
u.W$=$.aA()
u.V$=0
for(u=this.f,u=new A.dv(u,u.r,u.e);u.A();)for(w=J.aJ(u.d);w.A();){v=w.gN(w)
v.W$=$.aA()
v.V$=0}this.a4()},
cLo(){if(this.gDW().c.length>=12)return
this.l(new C.bSM(this))},
jA(d){var w,v,u=this,t=u.gDW()
t.b=B.a.i(u.gm5(0).a.a)
w=t.gaq8(0)
if(t.b.length===0||w.length<2){u.c.L(x.q).f.T(D.fBn)
return}v=t.c
B.d.a6(v)
B.d.u(v,w)
v=u.c
v.toString
A.a8(v,!1).P(t)},
C(d){var w,v,u=this,t=null,s=new C.bSW(),r=x.p,q=A.a([A.bM(!1,D.h1v,t,t,!0,t,t,t,u.gbqR(u),t,t)],r),p=A.a([D.hfS,B.ad,A.aQ(t,B.M,!1,t,!0,B.t,t,A.aR(),u.gm5(0),t,t,t,t,t,2,s.$1("Name of the game"),B.y,!0,t,!0,t,!1,t,B.am,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.ag,t,t,t,t,t,t,t,t,t,t,t,B.ha,!0,B.a8,t,B.as,t,t,t,t),B.ay],r)
for(w=0;v=u.gDW().c.length,w<v;++w)B.d.u(p,A.a([new A.fq(new C.bSV(u,w,s),t)],r))
if(v<12)p.push(A.at(C.uA("\uff0b Add a question",u.gcLn(),B.aY,t,B.c),t,t,t))
return new C.tQ("Make your game",A.cj(p,t,t,D.bGr,t,t,B.ah,!1),q,t)}}
C.arY.prototype={
S(){return new C.aFR(A.a([],x._))},
bU(){return this.r.$0()},
qG(){return this.w.$0()},
ge4(){return this.c}}
C.aFR.prototype={
a1(){var w,v
this.a3()
this.x0()
w=this.a
v=w.c
if(v.length!==0)C.a93(v,w.e,w.d.w)},
wQ(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$wQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hlv(r,t.e,!1,s.w,new C.e39(u),null,s),$async$wQ)
case 2:w=3
return A.b(u.x0(),$async$wQ)
case 3:return A.h(null,v)}})
return A.i($async$wQ,v)},
a1q(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a1q=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hlv(r,t.e,!0,s.w,new C.e38(u),null,s),$async$a1q)
case 2:w=3
return A.b(u.x0(),$async$a1q)
case 3:return A.h(null,v)}})
return A.i($async$a1q,v)},
x0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$x0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.Bx(q.a.c),$async$x0)
case 7:p=e
if(q.c!=null)n=q.e||J.cM(p)
else n=!1
if(n)q.l(new C.e3b(q,p))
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
return A.b(C.HA(q.a.c).d5(0,B.qP),$async$x0)
case 12:o=e
if(q.c==null){r=[1]
w=10
break}q.l(new C.e3c(q,o))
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
if(q.c!=null&&q.e)q.l(new C.e3d(q))
w=r.pop()
break
case 11:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$x0,v)},
PS(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$PS=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.c
if(o==null){w=1
break}s=x.q
o.L(s).f.T(D.fAY)
w=3
return A.b(C.HA(t.a.c),$async$PS)
case 3:r=e
w=4
return A.b(C.h_L(t.a.c,r),$async$PS)
case 4:q=e
w=5
return A.b(C.HA(t.a.c),$async$PS)
case 5:p=e
if(t.c==null){w=1
break}t.l(new C.e37(t,p))
o=t.c.L(s).f
s=A.c(q?"Family trees synced \u2014 "+J.aa(t.d)+" tree(s) on this phone and in the database.":"Could not sync to database. Run supabase/family_trees_table.sql in Supabase, then try again.",null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(null,null,null,q?B.dZ:B.dE,null,B.t,null,s,null,B.lh,null,null,null,null,null,null,null,null,null,null))
t.a.qG()
case 1:return A.h(u,v)}})
return A.i($async$PS,v)},
Jb(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Jb=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.ixA(l),$async$Jb)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s.a)
if(r.length===0){w=1
break}q=C.i_t(t.a.e)
l=t.c
l.toString
p=t.a
o=p.d
w=4
return A.b(C.b2b(q,p.e,l,"Each family tree costs $"+B.h.a7(q,2)+" (one-time per tree).",t.a.f,"Create Family Tree",o),$async$Jb)
case 4:if(!e||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
p=C.hGe(r)
o=Date.now()
n=t.a.c
m=new C.le(l,r.toUpperCase(),p,!0,B.M,D.E0,new A.Y(o,0,!1),0,n,D.uW,B.cd)
w=5
return A.b(C.a4K(n,m),$async$Jb)
case 5:w=6
return A.b(t.x0(),$async$Jb)
case 6:t.a.bU()
t.a.qG()
if(t.c==null){w=1
break}t.FK(m)
case 1:return A.h(u,v)}})
return A.i($async$Jb,v)},
FK(d){return this.cky(d)},
cky(d){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$FK=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=A
k=J
w=2
return A.b(C.Bx(u.a.c),$async$FK)
case 2:n=l.nN(k.dM(f,new C.e3a(d)))
m=u.c
m.toString
t=u.a
s=t.c
r=t.d
q=t.e
p=t.f
t=t.r
w=3
return A.b(A.iy(m,new C.arS(s,r,q,p,t,n==null?d:n,null),!1,"NgmyFamilyTreeDetailScreen",x.k),$async$FK)
case 3:o=f
w=o!=null?4:5
break
case 4:w=6
return A.b(C.a4K(u.a.c,o),$async$FK)
case 6:case 5:w=7
return A.b(u.x0(),$async$FK)
case 7:u.a.qG()
return A.h(null,v)}})
return A.i($async$FK,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=new C.un(p)
if(r.e)return A.at(A.of(q,p?B.bt:B.br,q,q,q,q,q,q,q,q),q,q,q)
if(J.ca(r.d)){w=p?B.ei:B.c
v=A.p(15)
u=A.aI(!1,B.a4,!0,q,A.aM(!1,q,!0,A.r(q,D.bYO,B.f,q,q,new A.q(B.b3.j(0.12),q,A.M(B.b3,B.r,2),q,q,q,B.a6),q,52,q,q,q,q,q,52),B.cA,!0,q,q,q,q,q,q,q,q,q,q,q,r.gcjB(),q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)
t=A.c("No Family Trees Yet",q,q,q,q,q,q,A.n(q,q,p?B.aR:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
return new C.GE(A.r(q,A.x(A.a([u,B.aO,t,B.Q,A.c("Create a family tree with names, photos, notes, and generations.",q,q,q,q,q,q,A.n(q,q,p?B.bt:B.br,q,q,q,q,q,q,q,q,14,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q),B.ee,A.bS(D.hj1,q,r.gaTS(),A.br(B.bW,q,q,q,q,q,Q.aou,q,new A.bc(A.p(12),B.a1),q,q,q))],x.p),B.m,q,B.e,B.j,0,B.p),B.f,q,q,new A.q(w,q,q,v,q,q,B.o),q,q,q,q,D.bJa,q,q,1/0),15,B.ae,1.05,D.adO,q)}w=J.aa(r.d)
v=x.p
w=A.a([A.c("Family Trees ("+w+")",q,q,q,q,q,q,A.n(q,q,p?B.aR:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.b7],v)
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.DC,B.b3,q,q,q,q),q,q,q,new C.e3f(r),q,q,q,q,"Sync family trees with database",q))
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.zP,B.b3,q,q,q,q),q,q,q,r.gahF(),q,q,q,q,"Transfer / backup file",q))
w.push(A.dp(E.au7,q,D.fZQ,r.gaTS(),A.br(B.bW,q,q,q,q,q,q,q,q,q,q,q)))
p=A.B(w,B.m,q,B.e,B.j,0,q,q)
w=A.a([],v)
for(s=0;s<J.aa(r.d);++s){u=A.a([],v)
if(s>0)u.push(B.ad)
u.push(new C.GE(r.cHw(J.t(r.d,s),o),14,B.ae,1,D.adO,q))
B.d.u(w,u)}return A.x(A.a([p,B.ay,A.x(w,B.m,q,B.e,B.j,0,B.p)],v),B.B,q,B.e,B.j,0,B.p)},
cHw(d,e){var w=null,v=e.a,u=v?B.ei:B.c,t=A.p(14),s=A.M((v?B.en:B.bN).j(0.55),B.r,1),r=A.a([new A.ad(0,B.I,B.w.j(v?0.35:0.08),B.eI,10)],x.V),q=A.p(14),p=A.r(w,D.bXT,B.f,w,w,new A.q(B.b3.j(0.15),w,w,A.p(12),w,w,B.o),w,48,w,w,w,w,w,48),o=A.c(d.b,w,w,w,w,w,w,A.n(w,w,v?B.aR:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),n=d.gar9(),m=d.d?"":" \xb7 Public",l=d.y===D.kU?" \xb7 View only":"",k=x.p
l=A.E(A.x(A.a([o,B.bD,A.c(""+n+" members \xb7 Code: "+d.c+m+l,w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],k),B.B,w,B.e,B.j,0,B.p),1)
return A.r(w,A.aI(!1,B.a4,!0,w,A.aM(!1,q,!0,new A.C(B.bH,A.B(A.a([p,B.bc,l,A.W(B.PM,v?B.bt:B.br,w,w,w,w)],k),B.m,w,B.e,B.j,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.e3e(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj),B.f,w,w,new A.q(u,w,s,t,r,w,B.o),w,w,w,w,w,w,w,1/0)}}
C.arS.prototype={
S(){return new C.aFO(A.a([],x._),A.aS(x.N),A.cF8())},
bU(){return this.r.$0()},
ge4(){return this.c}}
C.aFO.prototype={
a1(){var w,v,u=this
u.a3()
u.d=u.a.w
u.aeg()
w=u.a
v=w.c
if(v.length!==0)C.a93(v,w.e,w.d.w)},
t(){var w=this.w
w.W$=$.aA()
w.V$=0
this.a4()},
a4t(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a4t=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.d.w){t.z7("Only an admin can make a family tree public or private.")
w=1
break}s=t.d
s===$&&A.d()
r=!s.d
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e2A(r),s,null,!0,!0,x.y),$async$a4t)
case 3:if(e!==!0||t.c==null){w=1
break}t.KN()
t.l(new C.e2B(t,r))
w=4
return A.b(t.uS(),$async$a4t)
case 4:t.a.bU()
t.z7(r?"Family tree is now private.":"Family tree is now public for all users.")
case 1:return A.h(u,v)}})
return A.i($async$a4t,v)},
cx4(d,e,f){var w=this,v=w.y,u=w.d
u===$&&A.d()
u=u.a
if(v===u&&w.x)return
w.x=!0
w.y=u
$.aU.ry$.push(new C.e2v(w,f,d,e))},
aW7(d,e,f){var w,v,u=d.a,t=e.a,s=d.b,r=e.b,q=Math.min(1,Math.max(0.45,Math.min(u/t,s/r)))
t*=q
w=t<=u?(u-t)/2:u/2-f*q
u=r*q
v=u<=s?(s-u)/2:8
u=A.dA()
u.en(w,v,0,1)
u.l_(q,q,1,1)
this.w.sp(0,u)},
bdC(d,e){var w,v,u,t,s=this.w,r=s.a,q=new A.eP(new Float64Array(16))
q.ep(r)
w=q.E0()
v=B.h.D(w*d,0.2,3)/w
r=e.a/2
u=e.b/2
t=A.dA()
t.en(r,u,0,1)
t.l_(v,v,1,1)
t.en(-r,-u,0,1)
t.iP(0,q)
s.sp(0,t)},
aeg(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$aeg=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=A
r=J
w=2
return A.b(C.Bx(u.a.c),$async$aeg)
case 2:t=s.nN(r.dM(e,new C.e1X(u)))
if(t!=null&&u.c!=null)u.l(new C.e1Y(u,t))
return A.h(null,v)}})
return A.i($async$aeg,v)},
z7(d){var w=null,v=this.c
if(v==null)return
v.L(x.q).f.T(A.b6(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
wQ(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m
var $async$wQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=u.c
o.toString
t=u.a
s=t.d
t=t.e
r=s.w
q=u.d
q===$&&A.d()
w=2
return A.b(C.hlv(o,t,!1,r,new C.e2e(u),q.a,s),$async$wQ)
case 2:n=A
m=J
w=3
return A.b(C.HA(u.a.c),$async$wQ)
case 3:p=n.nN(m.dM(e,new C.e2f(u)))
if(p!=null&&u.c!=null)u.l(new C.e2g(u,p))
return A.h(null,v)}})
return A.i($async$wQ,v)},
KN(){var w=this.e,v=this.d
v===$&&A.d()
w.push(v)
if(w.length>25)B.d.cO(w,0)},
uS(){var w=0,v=A.j(x.H),u=this,t,s
var $async$uS=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.a4K(t,s),$async$uS)
case 2:return A.h(null,v)}})
return A.i($async$uS,v)},
a2Z(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a2Z=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:q=t.d
q===$&&A.d()
if(!C.uB(q,t.a.c)){t.z7("View only \u2014 you cannot rename this shared tree.")
w=1
break}q=t.c
q.toString
w=3
return A.b(C.iyP(q,"Save",t.d.b,"Family tree name","Edit family tree name"),$async$a2Z)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s).toUpperCase()
if(r.length===0){w=1
break}t.KN()
t.l(new C.e2u(t,r))
w=4
return A.b(t.uS(),$async$a2Z)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a2Z,v)},
b3V(){var w=this.c
w.toString
A.a8(w,!1).cg(A.ek(new C.e2b(this),!1,null,x.H))},
a1E(){return this.ckA()},
ckA(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a1E=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n={}
m=t.d
m===$&&A.d()
if(!C.uB(m,t.a.c)){t.z7("View only \u2014 display settings are locked.")
w=1
break}m=t.c
m.toString
m=A.Q(m)
s=t.d
r=s.w
n.a=r
s=s.f
q=new A.X(s,new C.e2r(),A.U(s).k("X<1>")).gI(0)
s=A.ez([0,2,3,4,5,6,8,r],x.S)
p=A.A(s,s.$ti.k("ck.E"))
B.d.fA(p)
s=t.c
s.toString
w=3
return A.b(A.bW(B.L,null,new C.e2s(n,t,new C.un(m.ax.a===B.H),p,q),s,!0,!0,!0,null,!1,!1,x.bn),$async$a1E)
case 3:o=e
if(o==null||t.c==null){w=1
break}w=o.b!==t.d.w?4:5
break
case 4:t.KN()
t.l(new C.e2t(t,o))
w=6
return A.b(t.uS(),$async$a1E)
case 6:case 5:if(o.a&&t.c!=null)t.b3V()
case 1:return A.h(u,v)}})
return A.i($async$a1E,v)},
Xe(d){return this.bEd(d)},
bEd(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Xe=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
if(!C.uB(r,t.a.c)){t.z7("View only \u2014 you cannot add members to this shared tree.")
w=1
break}r=t.c
r.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e1L(t,d),r,null,!0,!0,x.P),$async$Xe)
case 3:s=f
if(s==null){w=1
break}t.KN()
t.l(new C.e1M(t,s))
w=4
return A.b(t.uS(),$async$Xe)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Xe,v)},
a4M(d){return this.cJN(d)},
cJN(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$a4M=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.Q(s)
t=u.c
t.toString
w=2
return A.b(A.cp(null,null,!0,null,new C.e2D(u,d,new C.un(s.ax.a===B.H)),t,null,!0,!0,x.H),$async$a4M)
case 2:return A.h(null,v)}})
return A.i($async$a4M,v)},
cgQ(d){var w=this,v=w.d
v===$&&A.d()
if(C.uB(v,w.a.c))w.Px(d)
else w.a4M(d)},
ak4(d,e){return this.cB3(d,e)},
cB3(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ak4=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
r=A.Q(r)
s=t.c
if(s==null){w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.e2x(new C.un(r.ax.a===B.H),d,e),s,null,!0,!0,x.H),$async$ak4)
case 3:case 1:return A.h(u,v)}})
return A.i($async$ak4,v)},
Jg(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Jg=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.d
o===$&&A.d()
w=o.y===D.kU?3:5
break
case 3:w=6
return A.b(C.h8e(t.a.c),$async$Jg)
case 6:s=e
o=t.a
r=C.htu(o.e,o.c)
w=!s||!r?7:8
break
case 7:w=9
return A.b(t.ak4(!s,!r),$async$Jg)
case 9:w=1
break
case 8:w=4
break
case 5:if(!C.aRJ(o,t.a.c)){t.z7("Only the tree creator can delete this family tree.")
w=1
break}case 4:o=t.c
if(o==null){w=1
break}q=t.d
p=q.b
w=10
return A.b(A.m4(o,"Cancel","Remove",q.y===D.kU?'This removes "'+p+"\" from this phone only. The creator's copy is not affected.":'Delete "'+p+'" permanently? This cannot be undone.',"Remove family tree?"),$async$Jg)
case 10:if(!e||t.c==null){w=1
break}w=11
return A.b(C.aRH(t.a.c,t.d.a),$async$Jg)
case 11:t.a.bU()
o=t.c
if(o==null){w=1
break}A.kJ(o,null)
case 1:return A.h(u,v)}})
return A.i($async$Jg,v)},
abN(d){return this.bPp(d)},
bPp(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$abN=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=t.d
o===$&&A.d()
if(!C.uB(o,t.a.c)){w=1
break}s=t.d.f
r=d.e
p.a=r
if(r==null||!B.d.aS(s,new C.e1N(p))){o=A.U(s)
p.a=A.nN(new A.cR(new A.X(s,new C.e1O(d),o.k("X<1>")),new C.e1P(),o.k("cR<1,m>")))}q=p.a
if(q==null)q=d.d
t.KN()
t.l(new C.e1Q(t,s,d,q))
w=3
return A.b(t.uS(),$async$abN)
case 3:t.z7(d.b+" was removed. Tap Undo to bring them back.")
case 1:return A.h(u,v)}})
return A.i($async$abN,v)},
Px(d){return this.bRC(d)},
bRC(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Px=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
w=!C.uB(r,t.a.c)?3:4
break
case 3:w=5
return A.b(t.a4M(d),$async$Px)
case 5:w=1
break
case 4:r=t.c
r.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.e1U(t,d),r,null,!0,!0,x.P),$async$Px)
case 6:s=f
if(s==null){w=1
break}t.KN()
t.l(new C.e1V(t,s))
w=7
return A.b(t.uS(),$async$Px)
case 7:case 1:return A.h(u,v)}})
return A.i($async$Px,v)},
cHY(){var w=this,v=w.d
v===$&&A.d()
if(!C.uB(v,w.a.c))return
if(w.e.length===0)return
w.l(new C.e2C(w))
w.uS()},
a_d(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a_d=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=t.d
n===$&&A.d()
if(!C.aRJ(n,t.a.c)){t.z7("Only the tree creator can invite collaborators.")
w=1
break}n=t.c
n.toString
n=A.Q(n)
s=$.aA()
r=new A.aw(B.az,s)
q=t.d.e
p=A.bA(new A.O(q,t.gcfl(),A.U(q).k("O<1,m>")).c_(0,new C.e26()),!0,x.N)
q=t.c
q.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e27(t,new C.un(n.ax.a===B.H),p,r),q,null,!0,!0,x.y),$async$a_d)
case 3:o=e
r.W$=s
r.V$=0
if(o!==!0||t.c==null){w=1
break}t.KN()
t.l(new C.e28(t,p))
w=4
return A.b(t.uS(),$async$a_d)
case 4:t.z7("Collaborators updated.")
case 1:return A.h(u,v)}})
return A.i($async$a_d,v)},
cfm(d){return B.a.i(d.toLowerCase())},
cjn(){var w,v,u,t,s,r=this,q=r.c
q.toString
w=r.a.c
v=r.d
v===$&&A.d()
u=C.uB(v,w)
t=r.d
s=C.ina(t)
C.ixE(q,t.b,u,C.in9(r.d),s,v.a,w)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.un(n),l=p.d
l===$&&A.d()
l=l.f
w=new A.X(l,new C.e2K(),A.U(l).k("X<1>")).gI(0)
l=n?B.c4:B.j_
v=A.W(B.a34,n?B.bt:B.br,o,o,o,18)
u=x.p
v=A.a([new A.C(A1.CL,A.aM(!1,o,!0,new A.C(B.hw,A.B(A.a([v,B.b9,A.c("Back to Family Trees",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),B.m,o,B.e,B.O,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.e2L(p,d),o,o,o,o,o,o,o),o),new A.C(B.nH,p.c1F(m),o)],u)
if(p.d.y===D.kU){t=B.Ef.j(0.15)
s=A.p(12)
r=A.M(B.Ef.j(0.45),B.r,1)
q=C.Hy(p.d,p.a.c)
v.push(new A.C(B.z5,A.r(o,A.B(A.a([D.c2f,B.ar,A.E(A.c("View only \u2014 shared by "+q+". You can keep up to 2 shared trees. Tap a member to view details.",o,o,o,o,o,o,A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,1.35,!0,o,o,o,o,o,o,o,o),o,o,o),1)],u),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(t,o,r,s,o,o,B.o),o,o,o,o,B.hl,o,o,1/0),o))}u=A.a([A.c("Family Tree",o,o,o,o,o,o,A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,15,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b7],u)
if(C.uB(p.d,p.a.c)&&p.e.length!==0)u.push(new C.GQ("Undo",B.pN,p.gcHX(),m,o,o))
u.push(new C.GQ("Family Book",E.aqL,p.gcjm(),m,B.ww,o))
u.push(new C.GQ("Family games",B.ra,p.gcjw(),m,B.ax,o))
if(C.uB(p.d,p.a.c))u.push(new C.GQ("Display settings",Ai.It,p.gckz(),m,B.b5,o))
u.push(new C.GQ("Sync",B.zP,p.gahF(),m,o,o))
t=p.d
if(t.y===D.kU||C.aRJ(t,p.a.c)){t=p.d.y===D.kU?"Remove shared tree":"Delete tree"
u.push(new C.GQ(t,B.ey,p.gbPz(),m,B.iE,o))}if(C.uB(p.d,p.a.c))u.push(new C.GQ("Add member",B.zJ,new C.e2M(p),m,B.bW,o))
v.push(new A.C(Q.anA,A.B(u,B.m,o,B.e,B.j,0,o,o),o))
if(p.d.gar9()===0){u=A.at(A.c("Add your first member to build the tree.",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o)
n=u}else n=A.ch(new C.e2N(p,m))
v.push(A.E(n,1))
if(w>0){n=p.f
u=A.W(n?B.a38:B.PN,o,o,o,o,o)
v.push(A.at(A.iA(u,A.c(n?"Hide hidden members":""+w+" hidden",o,o,o,o,o,o,o,o,o,o),new C.e2O(p),o),o,o,o))}return A.cc(o,l,A.bo(!0,A.x(v,B.B,o,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),o,!1,!1,o,o)},
c1F(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
n.d===$&&A.d()
w=A.p(22)
v=A.a([new A.ad(0,B.I,B.hJ.j(0.35),B.e_,18)],x.V)
u=A.p(22)
t=A.ao(-26,A.W(B.zI,B.c.j(0.08),m,m,m,130),m,m,m,-18,m,m)
s=A.aI(!1,B.a4,!0,m,A.aM(!1,m,!0,A.r(m,D.c5p,B.f,m,m,new A.q(B.c.j(0.16),m,A.M(B.c.j(0.45),B.r,1.5),m,m,m,B.a6),m,46,m,m,m,m,m,46),B.cA,!0,m,m,m,m,m,m,m,m,m,m,m,n.gahF(),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)
r=n.d
q=A.c(r.b,m,1,B.a2,m,m,m,D.fLf,m,m,m)
r=r.gar9()
p=n.d.gar9()===1?"member":"members"
o=x.p
p=A.a([s,B.bc,A.E(A.x(A.a([q,B.bD,A.c(""+r+" "+p,m,m,m,m,m,m,A.n(m,m,B.c.j(0.8),m,m,m,m,m,m,m,m,12.5,m,m,B.a7,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.B,m,B.e,B.j,0,B.p),1)],o)
if(C.uB(n.d,n.a.c))p.push(A.aK(m,m,m,m,D.c2s,m,m,m,n.gcup(),m,m,m,m,"Rename",m))
s=A.B(p,B.m,m,B.e,B.j,0,m,m)
r=n.d.d
q=r?B.iO:B.n0
r=r?"Private":"Public"
r=A.E(n.axD(q,"Privacy",r,n.a.d.w?n.gcGP():m),1)
q=A.E(n.axD(B.zQ,"Tree code",n.d.c,new C.e1W(n)),1)
p=n.d.e.length
p=p===0?"Invite":""+p+" \xb7 Manage"
p=A.a([s,B.ad,A.B(A.a([r,B.aa,q,B.aa,A.E(n.axD(D.bU8,"Collaborators",p,n.gc6B()),1)],o),B.m,m,B.e,B.j,0,m,m)],o)
if(n.d.y===D.kU){s=B.c.j(0.15)
B.d.u(p,A.a([B.Q,A.aI(!1,B.a4,!0,A.p(999),A.aM(!1,A.p(999),!0,new A.C(B.hj,A.B(A.a([A.W(B.nS,B.c,m,m,m,14),B.eh,A.c("View only",m,m,m,m,m,m,A_.aXR,m,m,m)],o),B.m,m,B.e,B.O,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.f,s,0,m,m,m,m,m,B.aj)],o))}return A.r(m,A.bB(u,new A.an(B.a0,m,B.ac,B.t,A.a([t,new A.C(A7.Pa,A.x(p,B.B,m,B.e,B.j,0,B.p),m)],o),m),B.ap),B.f,m,m,new A.q(m,m,m,w,v,D.c9w,B.o),m,m,m,m,m,m,m,1/0)},
axD(d,e,f,g){var w=null,v=B.c.j(0.14)
return A.aI(!1,B.a4,!0,A.p(14),A.aM(!1,A.p(14),!0,new A.C(I.aoX,A.x(A.a([A.W(d,B.c,w,w,w,18),B.at,A.c(e,w,1,B.a2,w,w,w,A.n(w,w,B.c.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.vR,A.c(f,w,1,B.a2,w,w,w,Ac.xP,w,w,w)],x.p),B.m,w,B.e,B.j,0,B.p),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)}}
C.bhw.prototype={
C(d){var w,v,u,t=null,s=this.d,r=s.a
if(r.gar(r)&&s.c.length===0)return B.bL
w=s.d
v=s.e
u=A.a([A.b4(t,t,t,new C.bhz(s,t),new A.au(w,v))],x.p)
r=r.gdT(r)
B.d.u(u,r.dW(r,new C.djN(this),x.l))
r=s.c
B.d.u(u,new A.O(r,new C.djO(this),A.U(r).k("O<1,w>")))
return new A.C(B.uQ,new A.a6(w,v,new A.an(B.a0,t,B.ac,B.f,u,t),t),t)}}
C.L8.prototype={}
C.GV.prototype={}
C.bhy.prototype={
gbm7(){var w,v=this,u=v.r
if(u!=null)return u+16
u=v.f
if(u==null)return v.d/2
w=v.a.h(0,u)
if(w==null)return v.d/2
return w.b.a+16}}
C.aLv.prototype={}
C.bhz.prototype={
bRd(d,e,f,g){var w,v,u,t,s,r,q=f.a<=g.a,p=q?f:g,o=q?g:f,n=p.a+28+3,m=o.a-28-3
if(m<=n+2)return
w=(p.b+o.b)/2
q=$.T()
v=A.L()
v.r=B.bG.j(0.75).gp(0)
v.c=2
v.d=B.bF
d.ag(new A.k(n,w),new A.k(m,w),v)
u=(n+m)/2
t=new A.aH(q.r,B.ai,null,null,A.a([],x.v))
q=w+5.5
t.E(new A.b0(u,q))
s=w-1.1
r=w-8.8
t.E(new A.i1(u-9.9,s,u-4.95,r,u,w-3.0250000000000004))
t.E(new A.i1(u+4.95,r,u+9.9,s,u,q))
t.E(new A.by())
q=A.L()
q.r=B.c.gp(0)
d.O(new A.k(u,w),9,q)
q=A.L()
q.r=B.bG.gp(0)
d.ae(t,q)},
bRa(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(a0.length===0)return
B.d.b_(a0,new C.dk7())
w=f.b
v=w+(B.d.gH(a0).b-w)/2
u=B.d.aS(a0,new C.dk8(f))
t=new A.O(a0,new C.dk9(f),A.U(a0).k("O<1,F>")).c_(0,new C.dka()).cL(0,1/0,B.pe)
w=f.a
d.ag(f,new A.k(w,u?v:v-Math.min(10,t/2)),e)
for(s=a0.length,r=x.v,q=0;q<a0.length;a0.length===s||(0,A.H)(a0),++q){p=a0[q]
o=p.a
n=o-w
m=Math.abs(n)
if(m<0.5){d.ag(new A.k(o,v),p,e)
continue}l=J.m6(n)
k=Math.min(10,m/2)
m=$.T()
j=A.a([],r)
i=new A.aH(m.r,B.ai,null,null,j)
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
w=A.L()
w.r=B.bW.j(0.75).gp(0)
w.c=2.2
w.b=B.ab
w.d=B.bF
w.e=B.dL
for(v=this.b.b,u=v.length,t=0;s=v.length,t<s;v.length===u||(0,A.H)(v),++t){r=v[t]
s=r.d
if(s!=null&&s.length!==0)this.bRa(d,w,r.a,s)
else{if(!r.c){s=r.b
s=!(0===s.a&&0===s.b)}else s=!1
if(s)d.ag(r.a,r.b,w)}}for(t=0;t<v.length;v.length===s||(0,A.H)(v),++t){r=v[t]
if(r.c)this.bRd(d,w,r.a,r.b)}},
aH(d){return d.b!==this.b}}
C.bll.prototype={
gcvE(){var w=this.c
if(B.a.i(w.y).length!==0)return B.aFp
switch(w.c.a){case 0:return D.d2N
case 1:return D.dgA
case 2:return D.dAj}},
gccz(){var w=this.c,v=C.hFp(w.w),u=C.hFp(w.y)
w=v!=null
if(w&&u!=null)return v+" \u2013 "+u
if(w)return"b. "+v
if(u!=null)return"\u2020 "+u
return""},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=t.gcvE(),p=t.c,o=A.bG4(p.f),n=t.gccz(),m=x.V,l=A.a([new A.ad(0,B.I,B.d.gak(q).j(0.35),B.cZ,10)],m),k=r?B.aD:B.c,j=A.M(r?B.aD:B.c,B.r,2)
if(o!=null)w=A.tV(B.A,s,B.cl,B.c1,!1,s,o,!1,s,s)
else{w=A.a([B.d.gH(q).j(0.18),B.d.gak(q).j(0.28)],x.O)
v=B.a.i(p.b)
v=v.length===0?"?":v[0].toUpperCase()
w=A.r(B.A,A.c(v,s,s,s,s,s,s,A.n(s,s,B.d.gak(q),s,s,s,s,s,s,s,s,20,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.q(s,s,s,s,s,new A.ab(B.a5,B.a9,B.x,w,s,s),B.o),s,s,s,s,s,s,s,s)}v=x.p
l=A.a([A.r(s,A.r(s,A.i9(w,B.ap),B.f,s,s,new A.q(k,s,j,s,s,s,B.a6),s,s,s,s,s,s,s,s),B.f,s,s,new A.q(s,s,s,s,l,new A.ab(B.aC,B.aH,B.x,q,s,s),B.a6),s,56,s,s,B.D0,s,s,56)],v)
k=t.d
if(k>0){j=A.p(10)
w=A.M(r?B.aD:B.c,B.r,1.5)
l.push(A.ao(s,A.r(s,A.c(""+k,s,s,s,s,s,s,D.fVM,s,s,s),B.f,s,s,new A.q(B.ck,s,w,j,s,s,B.o),s,s,s,s,D.bL2,s,s,s),s,s,s,-6,-4,s))}k=r?B.cq:B.c
j=A.p(8)
w=A.M(B.d.gH(q).j(0.35),B.r,1)
m=A.a([new A.ad(0,B.I,B.w.j(r?0.3:0.06),B.dU,6)],m)
p=B.a.i(p.b)
u=p.length
if(u<=24)u=9.5
else u=u<=32?8.2:7.2
p=A.a([A.c(p,s,4,s,s,s,s,A.n(s,s,r?B.c:B.cq,s,s,s,s,s,s,s,s,u,s,s,B.F,s,1.15,!0,s,s,s,s,s,s,s,s),B.K,s,s)],v)
if(n.length!==0)p.push(A.c(n,s,1,s,s,s,s,A.n(s,s,r?B.aQ:B.br,s,s,s,s,s,s,s,s,7.5,s,s,B.a7,s,1.1,!0,s,s,s,s,s,s,s,s),s,s,s))
return A.ay(s,new A.a6(84,112,A.x(A.a([new A.an(B.a0,s,B.ac,B.f,l,s),B.at,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,D.b9j,new A.q(k,s,w,j,m,s,B.o),s,s,s,s,D.bLd,s,s,s)],v),B.m,s,B.e,B.j,0,B.p),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,!1,B.a3)}}
C.bgz.prototype={
a2(d,e){var w,v,u,t,s
$.T()
w=A.L()
v=this.b
u=v?B.c:D.bmg
w.r=u.j(v?0.05:0.09).gp(0)
for(v=e.b,u=e.a,t=10;t<v;t+=20)for(s=10;s<u;s+=20)d.O(new A.k(s,t),1,w)},
aH(d){return d.b!==this.b}}
C.bzk.prototype={
C(d){var w=this,v=null,u=new C.fnY(w),t=w.c,s=t?B.cq:B.c,r=A.p(12),q=u.$3(B.i2,"Zoom in",w.d),p=A.r(v,v,B.f,t?B.bB:B.fl,v,v,v,1,v,v,v,v,v,22),o=u.$3(B.xd,"Zoom out",w.e)
return A.aI(!1,B.a4,!0,r,A.x(A.a([q,p,o,A.r(v,v,B.f,t?B.bB:B.fl,v,v,v,1,v,v,v,v,v,22),u.$3(D.bU_,"Fit the whole tree",w.f)],x.p),B.m,v,B.e,B.O,0,B.p),B.f,s,4,v,B.dK,v,v,v,B.aj)}}
C.boB.prototype={
C(d){var w=this,v=null,u=B.bW.j(0.15),t=A.M(B.bW,B.r,2),s=w.e,r=x.p
t=A.ay(v,A.r(v,A.x(A.a([A.W(s?B.a38:B.PN,B.bW,v,v,v,22),A.c("+"+w.c,v,v,v,v,v,v,D.fRS,v,v,v)],r),B.m,v,B.bb,B.j,0,B.p),B.f,v,v,new A.q(u,v,t,v,v,v,B.a6),v,56,v,v,v,v,v,56),B.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,!1,B.a3)
u=A.a([t,B.ak,A.c(s?"SHOW LESS":"MORE KIDS",v,v,v,v,v,v,D.fPM,B.K,v,v)],r)
if(s){t=A.a([B.ak],r)
s=w.d
B.d.u(t,new A.O(s,new C.eYC(w),A.U(s).k("O<1,w>")))
B.d.u(u,t)}return new A.a6(84,v,A.x(u,B.m,v,B.e,B.j,0,B.p),v)}}
C.a0W.prototype={
S(){return new C.aEi()},
bU(){return this.Q.$0()},
ge4(){return this.w}}
C.aEi.prototype={
a1(){var w,v,u,t,s,r=this,q=null
r.a3()
w=r.a
v=w.d
u=v==null
t=u?q:v.b
if(t==null)t=""
s=$.aA()
r.d!==$&&A.aV()
r.d=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.r
if(t==null)t=""
r.e!==$&&A.aV()
r.e=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.w
if(t==null)t=""
r.f!==$&&A.aV()
r.f=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.x
if(t==null)t=""
r.r!==$&&A.aV()
r.r=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.y
if(t==null)t=""
r.w!==$&&A.aV()
r.w=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.z
if(t==null)t=""
r.x!==$&&A.aV()
r.x=new A.aw(new A.bi(t,B.b8,B.aN),s)
t=u?q:v.c
r.y=t==null?D.zh:t
t=u?q:v.d
r.z=t==null?w.f:t
r.Q=u?q:v.e
r.as=u?q:v.f
t=u?q:v.Q
if(t==null)w=C.ioH(w.r,w.f)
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
R3(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$R3=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
o=C.htu(p.y,p.w)
w=3
return A.b(A.lU(t.a.w,B.K8),$async$R3)
case 3:n=e
w=!o&&!n&&!t.a.x.w?4:5
break
case 4:p=t.c
p.toString
s=t.a
r=s.x
w=6
return A.b(C.b2b(0,s.y,p,"Subscribe to upload family photos (30 days).",s.z,"Family Tree Photos",r),$async$R3)
case 6:if(!e||t.c==null){w=1
break}p=t.a
C.i_u(p.y,p.w)
t.a.bU()
case 5:w=7
return A.b(A.E1(78,800),$async$R3)
case 7:q=e
if(q!=null&&t.c!=null)t.l(new C.dyc(t,q))
case 1:return A.h(u,v)}})
return A.i($async$R3,v)},
ccy(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.d
k===$&&A.d()
w=B.a.i(k.a.a).toUpperCase()
if(w.length===0)return
k=l.c
k.toString
v=l.a.d
if(v==null)v=new C.ia(B.n.v(1000*Date.now()),w,D.zh,null,null,null,"","","","","",1,!1,0)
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
s=v.aGM(p,l.at,o,n,u,l.ay,w,q,m,t,r,s,l.ax)
A.a8(k,!1).P(s)},
abp(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$abp=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a.d
r=s==null?null:B.a.i(s.b)
if(r==null)r=""
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dyb(r),s,null,!0,!0,x.y),$async$abp)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.c
s.toString
A.a8(s,!1).P(null)
s=t.a.as
if(s!=null)s.$0()
case 1:return A.h(u,v)}})
return A.i($async$abp,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.H,i=new C.un(j),h=l.a.e,g=A.U(h).k("X<1>"),f=A.A(new A.X(h,new C.dyl(l),g),g.k("K.E"))
h=j?B.ei:B.c
g=A.p(22)
w=l.a.c
v=x.p
w=A.a([new A.C(D.bJu,A.c(w,k,k,k,k,k,k,A.n(k,k,j?B.aR:B.aD,k,k,k,k,k,k,k,k,17,k,k,B.u,k,k,!0,k,0.3,k,k,k,k,k,k),B.K,k,k),k)],v)
u=l.a
if(u.as!=null&&u.d!=null)w.push(A.ao(k,A.fG(A.aM(!1,k,!0,new A.C(B.nK,A.W(B.ey,B.ps,k,k,k,17),k),B.cA,!0,k,k,k,k,k,k,k,k,k,k,k,l.gbM9(),k,k,k,k,k,k,k),k,"Delete member",k,k,k),k,k,k,0,k,k))
u=j?B.js:B.ju
t=A.bG4(l.as)
if(l.as==null)s=A.W(B.pD,j?B.bt:B.br,k,k,k,40)
else s=k
s=A.at(A.ay(k,new A.an(B.a0,k,B.ac,B.t,A.a([A.hC(u,t,s,k,42),A.ao(0,A.hC(B.bW,k,D.bWW,k,14),k,k,k,0,k,k)],v),k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,l.gccw(),k,k,k,k,k,k,!1,B.a3),k,k,k)
t=l.d
t===$&&A.d()
t=C.aEk(t,"Full name",B.nM,1,1,i,B.na)
u=l.y
u===$&&A.d()
u=A.x(A.a([t,B.Y,new C.blj(i,u,new C.dym(l),k)],v),B.m,k,B.e,B.j,0,B.p)
t=A.c("1. Parent",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
r=l.z
q=x.ac
p=A.a([D.bCY],q)
o=l.a.e
B.d.u(p,new A.O(o,new C.dyn(),A.U(o).k("O<1,f0<m?>>")))
o=x.bw
n=A.c("2. Spouse",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
m=l.Q
q=A.a([D.bD_],q)
B.d.u(q,new A.O(f,new C.dyp(),A.U(f).k("O<1,f0<m?>>")))
o=A.x(A.a([t,B.ak,new C.af3(i,r,"Who is their parent?",p,new C.dyq(l),k,o),B.ay,n,B.ak,new C.af3(i,m,"Who is their spouse / partner?",q,new C.dyr(l),k,o)],v),B.al,k,B.e,B.j,0,B.p)
q=l.f
q===$&&A.d()
q=C.aEk(q,"Birth date",D.aqA,1,1,i,k)
m=l.r
m===$&&A.d()
m=C.aEk(m,"Birth place",B.a3t,1,1,i,k)
n=l.w
n===$&&A.d()
n=C.aEk(n,"Date of death (if deceased)",D.asU,1,1,i,k)
p=l.x
p===$&&A.d()
p=C.aEk(p,"Occupation",Ae.QU,1,1,i,k)
r=l.e
r===$&&A.d()
r=A.a([new A.an(B.A,k,B.ac,B.t,w,k),B.ay,s,B.bI,new C.af4(i,"Identity",u,k),B.ad,new C.af4(i,"Family links",o,k),B.ad,new C.af4(i,"Life details",A.x(A.a([q,B.Y,m,B.Y,n,B.Y,p,B.Y,C.aEk(r,"Notes",B.ln,5,3,i,k)],v),B.m,k,B.e,B.j,0,B.p),k),B.ad,new C.aEj(i,"Child order",l.ckQ(l.at),new C.dys(l),new C.dyt(l),k)],v)
w=l.a
u=w.d
if(u!=null)w=C.hiw(w.r,u.a).length!==0
else w=!1
if(w){w=l.ax
u=w===0?"Uses tree default":"Show "+w+", rest in menu"
w=w>0?new C.dyu(l):k
B.d.u(r,A.a([B.Y,new C.aEj(i,"Visible in tree",u,w,new C.dyv(l),k)],v))}r.push(B.Y)
w=j?B.js:B.ju
u=A.p(14)
t=A.M(j?B.en:B.bN,B.r,1)
s=A.c("Hidden member",k,k,k,k,k,k,A.n(k,k,j?B.aR:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r.push(A.r(k,A.j7(k,B.bW,k,B.ae,k,new C.dyw(l),k,A.c("Hide from the tree canvas",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,s,l.ay),B.f,k,k,new A.q(w,k,t,u,k,k,B.o),k,k,k,k,B.anc,k,k,k))
r.push(B.bI)
w=j?B.aR:B.aD
j=j?B.en:B.bN
r.push(A.B(A.a([A.E(A.ec(B.qe,new C.dyo(d),A.dq(k,k,k,k,k,k,k,k,k,w,k,k,B.cB,k,new A.bc(A.p(14),B.a1),new A.az(j,1,B.r,-1),k,k,k,k)),1),B.bc,A.E(A.bS(D.fsE,k,l.gccx(),A.br(B.b3,k,k,0,B.c,k,B.cB,k,new A.bc(A.p(14),B.a1),k,k,k)),2)],v),B.m,k,B.e,B.j,0,k,k))
r.push(B.at)
return A.es(B.f9,k,B.ae,h,new A.a6(420,k,A.cf(A.x(r,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),k),D.ao7,k,B.ano,new A.bc(g,B.a1),k,k)},
ckQ(d){var w=B.n.F(d,100)
if(w>=11&&w<=13)return""+d+"th child"
w=""+d
switch(B.n.F(d,10)){case 1:return w+"st child"
case 2:return w+"nd child"
case 3:return w+"rd child"
default:return w+"th child"}}}
C.af4.prototype={
C(d){var w=null,v=this.c.a,u=A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.js:B.ju,s=A.p(16)
return A.x(A.a([new A.C(B.a1Z,u,w),A.r(w,this.e,B.f,w,w,new A.q(t,w,A.M(v?B.en:B.bN,B.r,1),s,w,w,B.o),w,w,w,w,B.bg,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)}}
C.blk.prototype={
C(d){var w,v=this,u=null,t=v.c.a,s=t?B.ei:B.c,r=A.p(12),q=A.M((t?B.en:B.bN).j(0.85),B.r,1),p=v.r
if(p==null)p=B.as
w=A.n(u,u,t?B.aR:B.aD,u,u,u,u,u,u,u,u,14,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u)
return A.r(u,A.aQ(u,B.M,!1,u,!0,B.t,u,A.aR(),v.d,u,u,u,u,u,2,A.bC(u,B.f3,u,B.th,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.n(u,u,t?B.bt:B.br,u,u,u,u,u,u,u,u,u,u,u,B.cE,u,u,!0,u,u,u,u,u,u,u,u),v.e,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,A.W(v.f,B.bW,u,u,u,20),u,u,u,u,u,u,u,u,u,u,u,u),B.y,!0,u,!0,u,!1,u,B.am,u,u,u,u,u,u,u,u,u,v.x,v.w,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ag,u,u,u,u,u,u,u,u,u,u,u,w,!0,B.a8,u,p,u,u,u,u),B.f,u,u,new A.q(s,u,q,r,u,u,B.o),u,u,u,u,u,u,u,u)}}
C.af3.prototype={
C(d){var w=this,v=null,u=w.c.a,t=u?B.ei:B.c,s=A.p(12),r=A.M((u?B.en:B.bN).j(0.85),B.r,1),q=A.W(B.v2,u?B.bt:B.br,v,v,v,v),p=A.n(v,v,u?B.aR:B.aD,v,v,v,v,v,v,v,v,14,v,v,B.a7,v,v,!0,v,v,v,v,v,v,v,v),o=u?B.ei:B.c
return A.r(v,new A.EN(A.a6i(v,o,A.c(w.f,v,v,v,v,v,v,A.n(v,v,u?B.bt:B.br,v,v,v,v,v,v,v,v,v,v,v,B.cE,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q,!1,!0,w.r,w.w,p,v,w.d,w.$ti.c),v),B.f,v,v,new A.q(t,v,r,s,v,v,B.o),v,v,v,v,B.li,v,v,v)}}
C.blj.prototype={
C(d){var w=new C.dyx(this)
return A.B(A.a([w.$3(D.wX,"Male",B.QB),B.aa,w.$3(D.oC,"Female",B.Qm),B.aa,w.$3(D.zh,"Other",B.nP)],x.p),B.m,null,B.e,B.j,0,null,null)}}
C.aEj.prototype={
C(d){var w=this,v=null,u=w.c,t=u.a,s=t?B.js:B.ju,r=A.p(14),q=A.M(t?B.en:B.bN,B.r,1),p=A.c(w.d,v,v,v,v,v,v,A.n(v,v,t?B.aR:B.aD,v,v,v,v,v,v,v,v,13,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),o=x.p
return A.r(v,A.B(A.a([A.E(A.x(A.a([p,A.c(w.e,v,v,v,v,v,v,A.n(v,v,t?B.bt:B.br,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.B,v,B.e,B.j,0,B.p),1),new C.aKy(u,B.xd,w.f,v),B.b9,new C.aKy(u,B.i2,w.r,v)],o),B.m,v,B.e,B.j,0,v,v),B.f,v,v,new A.q(s,v,q,r,v,v,B.o),v,v,v,v,B.ek,v,v,v)}}
C.aKy.prototype={
C(d){var w,v,u,t,s=this,r=null,q=s.e,p=q!=null
if(p)w=B.bW.j(0.12)
else w=s.c.a?B.ei:B.c
v=A.p(10)
u=A.p(10)
if(p)t=B.bW
else t=(s.c.a?B.bt:B.br).j(0.4)
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,new A.a6(36,36,A.W(s.d,t,r,r,r,20),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,w,0,r,r,r,r,r,B.aj)}}
C.af5.prototype={
bVh(d){switch(d.a){case 0:return B.bW
case 1:return B.bG
case 2:return B.cG}},
bVi(d){switch(d.a){case 0:return"Male"
case 1:return"Female"
case 2:return"Not specified"}},
aeM(d){var w,v,u,t
if(d==null||d.length===0)return"\u2014"
for(w=this.d.f,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===d)return t.b}return"\u2014"},
Bq(d,e,f){var w,v,u,t,s,r,q,p=null,o=B.a.i(e)
if(o.length===0)o="\u2014"
w=this.e.a
v=w?B.ei:B.c
u=A.p(12)
t=A.M((w?B.en:B.bN).j(0.85),B.r,1)
s=x.p
r=A.a([],s)
B.d.u(r,A.a([A.W(f,B.bW,p,p,p,18),B.ar],s))
q=A.c(d.toUpperCase(),p,p,p,p,p,p,A.n(p,p,w?B.bt:B.br,p,p,p,p,p,p,p,p,9,p,p,B.F,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
r.push(A.E(A.x(A.a([q,B.at,A.c(o,p,p,p,p,p,p,A.n(p,p,w?B.aR:B.aD,p,p,p,p,p,p,p,p,14,p,p,B.P,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.B,p,B.e,B.j,0,B.p),1))
return A.r(p,A.B(r,B.B,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(v,p,t,u,p,p,B.o),p,p,p,B.cw,B.CJ,p,p,1/0)},
ag0(d,e){var w=null,v=this.e.a,u=A.c(d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.js:B.ju,s=A.p(16),r=A.M(v?B.en:B.bN,B.r,1)
return A.x(A.a([new A.C(B.a1Z,u,w),A.r(w,A.x(e,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(t,w,r,s,w,w,B.o),w,w,w,w,B.bX,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)},
C(d){var w,v,u,t,s=this,r=null,q=s.d,p=s.c,o=C.hKG(q,p),n=p.c,m=s.bVh(n),l=A.bG4(p.f),k=s.e.a,j=k?B.ei:B.c,i=A.p(22),h=p.b,g=A.c(h,r,r,r,r,r,r,A.n(r,r,k?B.aR:B.aD,r,r,r,r,r,r,r,r,18,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),B.K,r,r)
q=q.y===D.kU?"Shared family tree \xb7 view only":"Member profile"
q=A.c(q,r,r,r,r,r,r,A.n(r,r,k?B.bt:B.br,r,r,r,r,r,r,r,r,12,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),B.K,r,r)
w=A.M(m,B.r,3)
v=A.a([new A.ad(0,B.I,m.j(0.25),B.J,12)],x.V)
u=m.j(0.12)
w=A.at(A.r(r,A.hC(u,l,l==null?A.W(B.pD,m,r,r,r,48):r,r,52),B.f,r,r,new A.q(r,r,w,r,v,r,B.a6),r,r,r,r,B.ex,r,r,r),r,r,r)
v=m.j(0.14)
u=A.p(20)
t=A.M(m.j(0.45),B.r,1)
u=A.at(A.r(r,A.c(s.bVi(n),r,r,r,r,r,r,A.n(r,r,m,r,r,r,r,r,r,r,r,12,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),B.f,r,r,new A.q(v,r,t,u,r,r,B.o),r,r,r,r,B.mf,r,r,r),r,r,r)
t=x.p
h=A.a([s.Bq("Full name",h,B.nM)],t)
if(o>0)h.push(s.Bq("Child order","#"+o,B.Qs))
q=A.a([g,B.at,q,B.aO,w,B.Y,u,B.bI,s.ag0("Identity",h),B.ad,s.ag0("Life details",A.a([s.Bq("Birth date",p.w,D.aqA),s.Bq("Birth place",p.x,B.a3t),s.Bq("Date of death",p.y,D.asU),s.Bq("Occupation",p.z,Ae.QU)],t)),B.ad,s.ag0("Family links",A.a([s.Bq("1. Parent",s.aeM(p.d),B.HR),s.Bq("2. Spouse",s.aeM(p.e),B.I6)],t))],t)
n=p.r
if(B.a.i(n).length!==0)B.d.u(q,A.a([B.ad,s.ag0("Notes",A.a([s.Bq("Notes",n,B.ln)],t))],t))
q.push(B.bI)
q.push(A.bS(B.LN,r,new C.dyI(d),A.br(B.b3,r,r,r,r,r,B.cB,r,new A.bc(A.p(14),B.a1),r,r,r)))
q=A.cf(A.x(q,B.al,r,B.e,B.O,0,B.p),B.t,r,B.y,r,r,B.z7,r,r,B.ah)
n=k?B.js:B.ju
h=A.M(k?B.en:B.bN,B.r,1)
return A.eW(r,j,new A.cU(B.lZ,new A.an(B.a0,r,B.ac,B.t,A.a([q,A.ao(r,A.r(r,new Am.Am(s.cC7(),"family-member-"+p.a,"en",B.b3,20,r,B.HC,r),B.f,r,r,new A.q(n,r,h,r,r,r,B.a6),r,r,D.hJm,r,r,r,r,r),r,r,r,8,8,r)],t),r),r),r,r,r,B.Hq,r,B.dh,r,new A.bc(i,B.a1),r)},
cC7(){var w,v,u=this.c,t=A.a([B.a.i(u.b)],x.s),s=B.a.i(u.w),r=s.length===0
if(!r||B.a.i(u.x).length!==0){s=!r?" on "+s:""
r=B.a.i(u.x)
r=r.length!==0?" in "+r:""
t.push("Born"+s+r)}s=B.a.i(u.y)
if(s.length!==0)t.push("Died on "+s)
s=B.a.i(u.z)
if(s.length!==0)t.push("Work: "+s)
w=this.aeM(u.d)
if(w!=="\u2014")t.push("Parent: "+w)
v=this.aeM(u.e)
if(v!=="\u2014")t.push("Spouse: "+v)
s=B.a.i(u.r)
if(s.length!==0)t.push(s)
return new A.X(t,new C.dyH(),x.U).aJ(0,".\n")}}
C.GQ.prototype={
C(d){var w,v=this,u=null,t=v.r
if(t==null)t=v.f.a?B.bt:B.br
w=t.j(v.f.a?0.14:0.08)
return new A.C(B.qU,A.fG(A.aI(!1,B.a4,!0,A.p(8),A.aM(!1,A.p(8),!0,new A.a6(30,30,A.W(v.d,t,u,u,u,16),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,v.e,u,u,u,u,u,u,u),B.f,w,0,u,u,u,u,u,B.aj),u,v.c,u,u,u),u)}}
C.arV.prototype={
fz(){var w,v,u=this,t=x.N,s=A.S(t,x.z)
s.n(0,"marker","ngmyFamilyTreeSync")
s.n(0,"version",1)
s.n(0,"code",u.a)
s.n(0,"ownerEmail",u.b)
s.n(0,"exportedAt",u.d.ac().al())
w=u.c
v=A.U(w).k("O<1,a7<m,@>>")
w=A.A(new A.O(w,new C.cgT(),v),v.k("ak.E"))
s.n(0,"trees",w)
w=u.e
if(w.a!==0)s.n(0,"familyBooks",w.j5(w,new C.cgU(),t,x.fO))
return s}}
C.arW.prototype={
S(){return new C.aFQ(A.a([],x.bF))},
gd4(){return this.c}}
C.aFQ.prototype={
a1(){this.a3()
this.KU()},
KU(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$KU=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.cgX(t.a.c),$async$KU)
case 3:r=e
w=4
return A.b(C.Bx(t.a.c),$async$KU)
case 4:q=e
p=t.a
if(!p.r)s=p.e||J.uQ(q,new C.e2X(t))
else s=!1
if(t.c==null){w=1
break}t.l(new C.e2Y(t,r,s))
case 1:return A.h(u,v)}})
return A.i($async$KU,v)},
zJ(d){var w=null,v=this.c
if(v==null)return
v.L(x.q).f.T(A.b6(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
LJ(d,e){return this.cKv(d,e)},
cKv(d,e){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this
var $async$LJ=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.r){w=1
break}q.l(new C.e31(q,e))
t=3
w=6
return A.b(d.$0(),$async$LJ)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null){q.l(new C.e32(q))
$.eJ.mU()}w=r.pop()
break
case 5:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$LJ,v)},
YX(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$YX=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.ra(r,s.c,s.e),$async$YX)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LJ(new C.e2U(t),"Preparing download\u2026"),$async$YX)
case 4:case 1:return A.h(u,v)}})
return A.i($async$YX,v)},
Z_(d){return this.bTe(d)},
bTe(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Z_=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.ra(r,s.c,s.e),$async$Z_)
case 3:if(!f||t.c==null){w=1
break}w=4
return A.b(t.LJ(new C.e2V(t,d),"Preparing file\u2026"),$async$Z_)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Z_,v)},
ai1(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m
var $async$ai1=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.zM.co().Vy(B.a73,B.wY,!0),$async$ai1)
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
case 6:u=A.Mk()
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ai1,v)},
ZB(d){return this.c2A(d)},
c2A(d){var w=0,v=A.j(x.H),u=this
var $async$ZB=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.LJ(new C.e2W(u,d),"Restoring family trees\u2026"),$async$ZB)
case 2:return A.h(null,v)}})
return A.i($async$ZB,v)},
ZA(){var w=0,v=A.j(x.H),u,t=this,s
var $async$ZA=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ai1(),$async$ZA)
case 3:s=e
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(t.ZB(s),$async$ZA)
case 4:case 1:return A.h(u,v)}})
return A.i($async$ZA,v)},
a3T(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3T=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.ra(r,s.c,s.e),$async$a3T)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LJ(new C.e30(t),"Creating QR code\u2026"),$async$a3T)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a3T,v)},
a3s(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3s=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!A.HC()){t.zJ("Use a phone camera to scan, or upload the backup file on desktop.")
w=1
break}s=t.c
s.toString
w=3
return A.b(A.a8(s,!1).cg(A.ek(new C.e2Z(),!0,null,x.N)),$async$a3s)
case 3:r=e
w=r!=null&&B.a.i(r).length!==0?4:5
break
case 4:w=6
return A.b(t.ZB(r),$async$a3s)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$a3s,v)},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===B.H,n=o?B.C9:B.j_,m=o?D.aly:B.aR,l=o?B.aM:B.bN,k=o?B.aR:B.aD,j=new C.dkb(n,m,l,k,o?B.bQ:B.br)
l=A.aK(p,p,p,p,A.W(B.eS,k,p,p,p,20),p,p,p,new C.e34(d),p,p,p,p,p,p)
w=q.a.r?"Restore family tree":"Family tree sync"
w=A.fe(p,p,p,!0,!0,n,p,1,!0,p,0,!1,p,!1,p,p,l,p,!0,0,p,p,p,p,A.c(w,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,17,p,p,B.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
l=q.a
v=l.r
l=l.e
u=x.p
t=A.a([],u)
if(q.e){s=q.a.e?"Scannable backup":"2 scans max"
B.d.u(t,A.a([A.E(C.djK(!0,B.jE,B.aI,B.aI,q.r?p:q.gcAS(),j,s,"Show restore QR"),1),B.ar],u))}s=q.e
r=q.r?p:q.gcx_()
t.push(A.E(C.djK(!s,B.jF,B.b2,B.bj,r,j,"From another phone","Scan QR to restore"),1))
t=A.B(t,B.m,p,B.e,B.j,0,p,p)
r=A.a([],u)
if(q.e)B.d.u(r,A.a([A.E(C.djK(!1,B.hz,B.b3,B.bW,q.r?p:q.gbT8(),j,"Photos & books included","Download all trees"),1),B.ar],u))
s=q.a.r?"Restore shared file":"From saved file"
r.push(A.E(C.djK(!1,S.zR,B.av,B.aW,q.r?p:q.gc2x(),j,s,"Upload backup file"),1))
l=A.a([new C.bhx(v,l,p),B.lS,new C.aei(j,"QR restore",p),B.Y,t,B.dr,new C.aei(j,"Backup files",p),B.Y,A.B(r,B.m,p,B.e,B.j,0,p,p)],u)
if(q.e&&J.aa(q.d)>1&&q.a.f==null){v=A.a([B.lS,new C.aei(j,"One tree",p),B.Y],u)
B.d.u(v,J.b9(q.d,new C.e35(q,j),x.l))
B.d.u(l,v)}l=A.a([A.cj(l,p,p,AG.aok,p,p,B.ah,!1)],u)
if(q.r){v=A.p(18)
t=A.M(B.b3.j(0.35),B.r,1)
s=A.a([new A.ad(0,B.I,B.w.j(o?0.3:0.1),B.e_,20)],x.V)
r=q.f
if(r==null)r="Working\u2026"
l.push(A.ao(24,A.bo(!0,A.r(p,A.B(A.a([D.fyB,B.bc,A.E(A.c(r,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,13,p,p,B.P,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),1)],u),B.m,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(m,p,t,v,s,p,B.o),p,p,p,p,Y.Hu,p,p,p),!0,!1,B.ae,!0,!1),p,p,20,20,p,p))}return A.cc(w,n,new A.an(B.a0,p,B.ac,B.t,l,p),p,!1,!1,p,p)}}
C.dkb.prototype={}
C.bhx.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w="Upload a file or scan a QR from someone who shared their tree. View only until you create your own tree."
else w=this.e?"Photos and family books stay on this device. Admin skips cloud codes.":"Full trees stay local. QR works 2 times \u2014 names & dates sync to cloud only."
v=A.p(24)
u=A.a([new A.ad(0,B.I,B.b3.j(0.32),B.kC,28)],x.V)
t=A.ao(p,A.W(B.vd,B.c.j(0.07),p,p,p,110),p,p,p,-20,-10,p)
s=B.c.j(0.16)
r=A.p(18)
q=x.p
return A.r(p,new A.an(B.a0,p,B.ac,B.t,A.a([t,new A.C(B.ag,A.B(A.a([A.r(p,D.c4V,B.f,p,p,new A.q(s,p,A.M(B.c.j(0.35),B.r,1.5),r,p,p,B.o),p,56,p,p,p,p,p,56),Z.vP,A.E(A.x(A.a([D.h_O,B.Q,A.c(w,p,p,p,p,p,p,A.n(p,p,B.c.j(0.9),p,p,p,p,p,p,p,p,13,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],q),B.B,p,B.e,B.j,0,B.p),1)],q),B.B,p,B.e,B.j,0,p,p),p)],q),p),B.f,p,p,new A.q(p,p,p,v,u,D.ccy,B.o),p,p,p,p,p,p,p,p)}}
C.aei.prototype={
C(d){var w=null
return A.B(A.a([A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3),B.aa,A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,this.c.e,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)}}
C.bhv.prototype={
C(d){var w,v,u,t,s,r=this,q=null,p=r.x,o=A.p(18),n=A.p(18),m=r.c,l=r.y,k=l?B.aI.j(0.4):m.c
k=A.M(k,B.r,l?1.5:1)
l=l?A.a([new A.ad(0,B.I,B.aI.j(0.1),B.cZ,12)],x.V):q
w=p==null?0.45:1
v=r.w.j(0.14)
u=A.p(12)
t=r.r
s=A.M(t.j(0.35),B.r,1)
return A.aI(!1,B.a4,!0,q,A.aM(!1,o,!0,A.eM(A.d1(new A.C(E.a1w,A.x(A.a([A.r(q,A.W(r.d,t,q,q,q,22),B.f,q,q,new A.q(v,q,s,u,q,q,B.o),q,q,q,q,B.uU,q,q,q),B.ad,A.c(r.e,q,q,q,q,q,q,A.n(q,q,m.d,q,q,q,q,q,q,q,q,13,q,q,B.u,q,1.2,!0,q,q,q,q,q,q,q,q),q,q,q),B.bD,A.c(r.f,q,q,q,q,q,q,A.n(q,q,m.e,q,q,q,q,q,q,q,q,11,q,q,B.cE,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],x.p),B.B,q,B.e,B.j,0,B.p),q),w),q,new A.q(m.b,q,k,n,l,q,B.o),q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,p,q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)}}
C.bhA.prototype={
C(d){var w=this,v=null,u=A.p(18),t=A.p(18),s=w.c,r=A.M(s.c,B.r,1),q=B.b3.j(0.14),p=A.p(12),o=s.e,n=x.p
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.eM(new A.C(B.fn,A.B(A.a([A.r(v,D.c45,B.f,v,v,new A.q(q,v,A.M(B.b3.j(0.35),B.r,1),p,v,v,B.o),v,v,v,v,B.uU,v,v,v),B.bc,A.E(A.x(A.a([A.c(w.d,v,v,v,v,v,v,A.n(v,v,s.d,v,v,v,v,v,v,v,v,v,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(""+w.e+" members",v,v,v,v,v,v,A.n(v,v,o,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],n),B.B,v,B.e,B.j,0,B.p),1),A.W(B.hz,o,v,v,v,20)],n),B.m,v,B.e,B.j,0,v,v),v),v,new A.q(s.b,v,r,t,v,v,B.o),v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v),B.f,B.L,0,v,v,v,v,v,B.aj)}}
C.a1d.prototype={
S(){return new C.aFP()},
gd4(){return this.c}}
C.aFP.prototype={
a1(){this.a3()
this.ab_()},
ab_(){var w=0,v=A.j(x.H),u=this,t
var $async$ab_=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(T.b4x(u.a.c,B.EF),$async$ab_)
case 2:t=e
if(u.c!=null)u.l(new C.e2P(u,t))
return A.h(null,v)}})
return A.i($async$ab_,v)},
ajp(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$ajp=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}q.l(new C.e2Q(q))
t=4
p=T.hva(q.a.d,B.EF)
if(p==null){n=A.bd("Could not read this QR code.")
throw A.V(n)}n=q.a
m=n.c
l=n.d
w=7
return A.b(T.au2(n.e,m,l,B.EF,p,n.f),$async$ajp)
case 7:if(q.c==null){r=[1]
w=5
break}q.l(new C.e2R(q))
q.c.L(x.q).f.T(D.fCb)
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.ac(j)
n=q.c
if(n==null){r=[1]
w=5
break}n.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(B.a.ey(J.l(o),"StateError: ",""),null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.e2S(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ajp,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=p?B.wC:B.ux,n=p?B.C2:B.c,m=r.a.f,l=m>=999?"Unlimited (admin)":""+m+" scans left"
m=A.fe(q,q,q,!0,!0,o,q,1,!0,q,0,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,D.hfM,q,q,q,1,q,!0)
w=A.p(24)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.r2(q,q,!1,r.a.d,q,!0,!0,q,!1,B.c)
t=A.c(l,q,q,q,q,q,q,A.n(q,q,B.b3,q,q,q,q,q,q,q,q,q,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=x.p
w=A.E(A.r(q,A.x(A.a([B.Q,u,B.bI,t,B.Q,A.c("Scan on another phone to restore photos, family book, and all tree details. Works only 2 times total.",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.ao,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s),B.m,q,B.bb,B.j,0,B.p),B.f,q,q,new A.q(n,q,v,w,q,q,B.o),q,q,q,q,B.ag,q,q,1/0),1)
v=r.a.e
v=A.c("Code: "+v,q,q,q,q,q,q,A.n(q,q,p?B.af:B.bx,q,q,q,q,q,q,q,q,q,q,q,B.P,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
u=r.d
t=u||r.e===!0?q:r.gcwH()
if(u)u=B.Wb
else u=A.W(r.e===!0?B.fW:Ak.a3l,q,q,q,q,q)
w=A.a([w,B.ad,v,B.ad,new A.a6(1/0,q,A.eh(u,q,A.c(r.e===!0?"Saved in QR Generator":"Save to QR Generator",q,q,q,q,q,q,B.cm,q,q,q),t,A.dq(q,q,q,q,q,q,q,q,q,B.b3,q,B.iV,q,q,q,new A.az(B.b3.j(0.55),1,B.r,-1),q,q,q,q)),q)],s)
if(r.e===!0)w.push(new A.C(B.hi,A.c("Labeled \u201cNGMY Family Tree\u201d in Hub \u2192 QR Code Generator \u2192 Saved. Delete it there to save a new one.",q,q,q,q,q,q,A.n(q,q,p?B.aF:B.ao,q,q,q,q,q,q,q,q,11,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),B.K,q,q),q))
w.push(B.Y)
w.push(new A.a6(1/0,q,A.bS(As.Fj,q,new C.e2T(d),A.br(B.b3,q,q,q,q,B.iV,q,q,q,q,q,q)),q))
return A.cc(m,o,new A.C(B.ag,A.x(w,B.m,q,B.e,B.j,0,B.p),q),q,!1,!1,q,q)}}
C.a1e.prototype={
S(){return new C.bmM(A.Cm(B.Cw,B.pf,B.xu))}}
C.bmM.prototype={
t(){this.d.t()
this.a4()},
C(d){var w=null
return A.cc(A.fe(w,w,w,!0,!0,B.w,w,1,!0,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.h7Q,w,w,w,1,w,!0),B.w,A.Cl(this.d,B.c1,new C.e36(this,d)),w,!1,!1,w,w)}}
C.b0A.prototype={
C(d){var w=null
return A.c(this.c,w,w,w,w,w,w,A.n(w,w,w,w,w,w,w,w,"Noto Color Emoji",B.Te,w,this.d,w,w,w,w,1,!0,w,w,w,w,w,w,w,w),w,w,w)}}
C.mi.prototype={}
C.a87.prototype={
S(){return new C.bmq(null,null)}}
C.bmq.prototype={
a1(){var w=this,v=null
w.a3()
w.d=A.bs(v,B.uK,v,1,v,w)
w.e=A.bs(v,B.ow,v,1,v,w)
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
this.bzx()},
C(d){var w,v,u=this,t=B.d.dt(D.a7l,new C.dPo(u),new C.dPp())
u.a.toString
w=u.d
w===$&&A.d()
v=u.e
v===$&&A.d()
return A.cEn(A.c9(new A.hR(A.a([w,v],x.dS)),new C.dPq(u,t),null),!0)}}
C.bmp.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this
switch(p.b){case"construction":p.b4l(d,e)
break
case"house":p.mA(d,e,D.dm8)
w=p.c
v=0.5+0.5*Math.sin(w*3.141592653589793*2)
u=e.gdi()
$.T()
t=A.L()
t.r=B.c.j(0.18+v*0.12).gp(0)
d.O(new A.k(e.a*0.5,e.b*0.38),u*(0.22+v*0.06),t)
p.mF(d,e,B.c.j(0.4),-w*3.141592653589793*2,20)
p.Cc(d,e,12)
p.zh(d,e,B.lc,5,14)
break
case"grocery":p.clB(d,e)
break
case"calculator":p.cli(d,e)
break
case"lumber":p.clJ(d,e)
break
case"kitchen":p.clE(d,e)
break
case"landscape":p.mA(d,e,D.dmL)
s=new A.aH($.T().r,B.ai,null,null,A.a([],x.v))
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
w=A.L()
w.r=B.eQ.j(0.85).gp(0)
d.ae(s,w)
p.Cc(d,e,8)
p.zh(d,e,B.ix,4,18)
break
case"plumbing":p.clV(d,e)
break
case"electrical":p.mA(d,e,D.dzl)
w=p.c
q=(Math.sin(w*3.141592653589793*4)+1)/2
$.T()
u=A.L()
u.r=B.c.j(q*0.12).gp(0)
d.aG(new A.a1(0,0,0+e.a,0+e.b),u)
p.mF(d,e,B.c.j(0.5+q*0.3),-w*3.141592653589793*3,10)
p.mF(d,e,B.os.j(0.35+q*0.2),p.d*3.141592653589793*4,18)
p.Cc(d,e,10)
break
case"store":p.cm4(d,e)
break
case"paint_remodel":p.clO(d,e)
break
case"roofing":p.clX(d,e)
break
case"warehouse":p.cmb(d,e)
break
case"vehicles":p.cm9(d,e)
break
case"farm":p.clv(d,e)
break
case"restaurant":p.clW(d,e)
break
case"tools":p.cm7(d,e)
break
case"wallet":p.cma(d,e)
break
case"concrete":p.clo(d,e)
break
case"blueprint":p.clg(d,e)
break
default:p.b4l(d,e)}},
mA(d,e,f){var w,v=new A.a1(0,0,0+e.a,0+e.b)
$.T()
w=A.L()
w.san(new A.ab(B.aC,B.aH,B.x,f,null,null).aC(0,v))
d.aG(v,w)},
mF(d,e,f,g,h){var w,v,u,t=new A.k(e.a/2,e.b/2),s=e.gdi()/2-h
$.T()
w=A.L()
w.b=B.ab
w.c=2.4
w.r=f.gp(0)
for(v=0;v<24;++v){u=v/24*3.141592653589793*2+g
d.cT(A.c0(t,s),u,u+0.1439896632895322-u,!1,w)}},
zh(d,e,f,g,h){var w,v,u,t,s,r,q=e.a/2,p=e.b/2,o=e.gdi()/2-h
for(w=this.c*3.141592653589793*2,v=0;v<g;++v){u=w+v/g*3.141592653589793*2
t=Math.cos(u)
s=Math.sin(u)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=f.j(0.55+0.35*Math.sin(u*2)).gp(0)
d.O(new A.k(q+t*o,p+s*o),3.5,r)}},
Cc(d,e,f){var w,v,u,t,s,r,q,p
for(w=this.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<f;++t){s=(Math.sin(w+t*0.8)+1)/2
r=B.h.F(t*0.17,0.9)
q=B.h.F(t*0.23,0.85)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.c.j(0.2+s*0.6).gp(0)
d.O(new A.k(v*(r+0.05),u*(q+0.08)),1.5+s*2.5,p)}},
b4l(d,e){var w,v=this
v.mA(d,e,D.dxw)
w=v.c
v.mF(d,e,B.c.j(0.55),w*3.141592653589793*2,12)
v.mF(d,e,B.bO.j(0.45),-w*3.141592653589793*1.4,22)
v.bR6(d,e,B.ia,w)
v.zh(d,e,B.c.j(0.7),6,8)},
bR6(d,e,f,g){var w,v,u,t,s,r
$.T()
w=A.L()
w.r=f.j(0.35).gp(0)
for(v=e.b,u=g*3.141592653589793*2,t=16+(e.a-32),s=0;s<3;++s){r=v*(0.25+s*0.22)+Math.sin(u+s)*4
d.aG(new A.a1(16,r,t,r+3),w)}},
clB(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.cyn)
for(w=l.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<6;++t){s=w+t*1.1
r=B.n.F(t,3)
q=Math.sin(s)
p=B.n.aq(t,3)
o=Math.cos(s*0.8)
n=B.n.F(t,2)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.dk6[B.n.F(t,4)].j(0.85).gp(0)
d.O(new A.k(v*(0.15+r*0.28)+q*8,u*(0.18+p*0.55)+o*10),7+n*2,m)}l.mF(d,e,B.c.j(0.35),w,16)
l.zh(d,e,B.ix,5,12)},
cli(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
i.mA(d,e,D.cyv)
w=i.c*3.141592653589793
v=w*2
u=0.5+0.5*Math.sin(v)
t=e.a
s=e.b
r=e.gdi()
$.T()
q=A.L()
q.r=B.c.j(0.1+u*0.12).gp(0)
d.O(new A.k(t/2,s/2),r*(0.18+u*0.08),q)
p=A.ha(h,B.cM,h,h,h,h,B.a8,B.cg,h,B.e5,B.ci)
for(o=0;o<6;++o){n=v+o*0.9
r=D.doI[o]
q=B.c.j(0.35+0.25*Math.sin(n))
m=B.n.F(o,2)
p.sb7(0,new A.f_(r,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,q,h,h,h,h,14+m*4,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.08+B.n.F(o,3)*0.3)+Math.sin(n)*6,s*(0.12+B.n.aq(o,3)*0.62)+Math.cos(n)*5))}for(v=i.d,r=v*3.141592653589793,q=r*2,o=0;o<6;++o){n=q+o*0.85
m=D.cyy[o]
l=B.kK.j(0.28+0.3*Math.sin(n))
k=B.n.F(o,2)
p.sb7(0,new A.f_(m,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,l,h,h,h,h,12+k*3,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.55+B.n.F(o,3)*0.12)+Math.cos(n)*7,s*(0.08+B.n.aq(o,3)*0.38)+Math.sin(n)*6))}i.mF(d,e,B.c.j(0.35),w*1.5,14)
i.mF(d,e,B.eZ.j(0.55),-v*3.141592653589793*2,8)
i.mF(d,e,B.ol.j(0.4),r*2.8,22)
i.zh(d,e,B.po,8,10)
i.Cc(d,e,14)
for(w=v*0.35,t-=12,o=0;o<4;++o){j=s*B.h.F(w+o*0.22,0.9)
$.T()
v=new A.ar(B.U,B.T,B.W,B.X,B.V)
v.r=B.c.j(0.08+0.06*Math.sin(q+o)).gp(0)
v.c=1.2
d.ag(new A.k(12,j),new A.k(t,j),v)}},
clJ(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,O.aCu)
for(w=o.c*3.141592653589793*2,v=e.b*0.14,u=20+(e.a-40),t=0;t<5;++t){s=Math.sin(w+t*0.7)
r=v+t*v
q=A.bv(new A.a1(20,r,u,r+10),B.h9)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=A.ap(B.h0,B.nn,(s+1)/2).gp(0)
d.ap(q,p)}o.mF(d,e,B.h0.j(0.35),w,15)
o.Cc(d,e,8)},
clE(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.dkF)
for(w=l.c,v=w*3.141592653589793*2,u=e.a,t=e.b,s=0;s<8;++s){r=v+s*0.75
q=(Math.sin(r)+1)/2
p=B.h.F(s*0.11,0.85)
o=Math.sin(r*1.3)
n=B.h.F(s*0.13,0.7)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.25+q*0.55).gp(0)
d.O(new A.k(u*(0.1+p)+o*12,t*(0.15+n)),2+q*3,m)}l.mF(d,e,B.bO.j(0.4),-w*3.141592653589793*2.2,11)
l.zh(d,e,B.qs,4,14)},
clV(d,e){var w,v,u,t,s,r,q,p,o,n=this
n.mA(d,e,D.d7t)
for(w=e.a,v=Math.abs(w),u=e.b,t=Math.abs(u),s=n.c*0.08,w/=2,u*=0.55,r=0;r<3;++r){q=Math.min(v,t)
p=B.h.F(s,0.12)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=2
o.r=B.c.j(0.45-r*0.12).gp(0)
d.O(new A.k(w,u),q*(0.12+r*0.14+p),o)}n.zh(d,e,B.uA,6,12)
n.mF(d,e,B.c.j(0.3),-n.d*3.141592653589793*2,18)},
cm4(d,e){var w,v,u,t,s,r,q,p=this
p.mA(d,e,D.cMr)
for(w=p.c*3.141592653589793*2,v=e.a-28,u=v/4-4,t=0;t<4;++t){s=Math.sin(w+t*1.5)
r=14+t*v/4
r=A.bv(new A.a1(r,14,r+u,22),B.kb)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.fK,B.bO,(s+1)/2).gp(0)
d.ap(r,q)}p.mF(d,e,B.c.j(0.3),w,16)
p.Cc(d,e,8)
p.zh(d,e,B.yE,5,13)},
clO(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.des)
for(w=this.c,v=e.a,u=e.b,t=0;t<4;++t){s=B.h.F(w+t*0.2,1)
r=v*(0.18+t*0.18)
q=u*(0.15+s*0.55)
q=A.bv(new A.a1(r,q,r+8,q+(18+s*22)),B.ip)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=[B.iv,B.dM,B.bO,B.em][t].j(0.85).gp(0)
d.ap(q,r)}this.mF(d,e,B.c.j(0.45),w*3.141592653589793*2.5,13)},
clX(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dbu)
for(w=e.b,v=this.c*0.35,u=e.a,t=0;t<8;++t){s=w*(0.12+B.h.F(v+t*0.12,0.75))
r=B.n.F(t,4)*0.22
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.25).gp(0)
q.c=1.5
d.ag(new A.k(u*(0.1+r),s),new A.k(u*(0.18+r),s+10),q)}this.zh(d,e,B.cI,7,11)},
cmb(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.cPj)
for(w=this.c,v=w*3.141592653589793*2,u=e.b*0.55,t=e.a-44,s=0;s<4;++s){r=v+s
q=22+s*16
p=u-s*14+Math.sin(r)*4
p=A.bv(new A.a1(q,p,q+(t-s*8),p+16),B.h9)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.cI,B.aR,(Math.sin(r)+1)/2).gp(0)
d.ap(p,q)}this.mF(d,e,B.c.j(0.35),-w*3.141592653589793*1.8,15)},
cm9(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dE4)
for(w=e.a,v=this.c*0.45,u=e.b,t=0;t<5;++t){s=w*(B.h.F(v+t*0.18,1.1)-0.05)
r=u*(0.62+B.n.F(t,2)*0.08)
r=A.bv(new A.a1(s,r,s+28,r+8),B.h9)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.35+t*0.08).gp(0)
d.ap(r,q)}this.Cc(d,e,6)},
clv(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.dj2)
w=this.c*3.141592653589793*2
v=Math.sin(w)
u=e.a
t=e.b
$.T()
s=A.L()
s.r=B.os.j(0.75).gp(0)
d.O(new A.k(u*0.82,t*0.18),14+(0.5+0.5*v)*4,s)
for(v=t*0.72,t*=0.52,r=0;r<6;++r){s=Math.sin(w+r)
q=u*(0.12+r*0.14)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.hZ.j(0.85).gp(0)
p.c=3
d.ag(new A.k(q,v),new A.k(q+s*6,t),p)}this.mF(d,e,B.os.j(0.35),w,14)},
clW(d,e){var w,v,u,t,s,r,q=this
q.mA(d,e,D.dlX)
for(w=q.c*3.141592653589793*2,v=e.a,u=e.b*0.42,t=0;t<4;++t){s=A.bX(new A.k(v*(0.28+t*0.16),u+Math.sin(w+t*0.9)*8),18,10)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.22).gp(0)
d.c3(s,r)}q.zh(d,e,B.qs,5,16)
q.Cc(d,e,7)},
cm7(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dBb)
w=o.c
v=w*3.141592653589793
o.mF(d,e,B.nn.j(0.55),v*3,10)
o.mF(d,e,B.c.j(0.25),-w*3.141592653589793*2,24)
for(w=v*2,v=e.a/2,u=e.b/2,t=0;t<3;++t){s=w+t*2.1
r=Math.cos(s)
q=Math.sin(s)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.nn.j(0.8).gp(0)
d.O(new A.k(v+r*34,u+q*22),4,p)}},
cma(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dET)
for(w=o.c*3.141592653589793,v=w*2,u=e.a,t=e.b,s=0;s<5;++s){r=(Math.sin(v+s*1.2)+1)/2
q=u*(0.2+s*0.03)
p=t*(0.28+r*0.08)
p=A.bv(new A.a1(q,p,q+36,p+22),B.kb)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.ix,B.os,r).gp(0)
d.ap(p,q)}o.Cc(d,e,9)
o.mF(d,e,B.c.j(0.4),w*2.2,12)},
clo(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.drT)
w=this.c*3.141592653589793*2
v=e.a/2
u=e.b*0.55
t=A.c0(new A.k(v,u),34)
$.T()
s=A.L()
s.b=B.ab
s.c=5
s.r=B.c.j(0.45).gp(0)
d.cT(t,w,3.7699111843077517,!1,s)
for(r=0;r<6;++r){q=w+r*1.05
t=Math.cos(q)
s=Math.sin(q)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.bN.j(0.85).gp(0)
d.O(new A.k(v+t*34,u+s*34),3,p)}},
clg(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dn8)
$.T()
w=A.L()
w.r=B.c.j(0.12).gp(0)
w.c=1
for(v=e.a,u=e.b,t=0;t<v;t+=18)d.ag(new A.k(t,0),new A.k(t,u),w)
for(s=0;s<u;s+=18)d.ag(new A.k(0,s),new A.k(v,s),w)
r=this.c
q=u*B.h.F(r*0.85,1)
$.T()
u=A.L()
u.r=B.dM.j(0.45).gp(0)
d.aG(new A.a1(0,q,0+v,q+6),u)
this.mF(d,e,B.lc.j(0.45),-r*3.141592653589793*2,11)},
aH(d){return d.c!==this.c||d.d!==this.d||d.b!==this.b}}
C.auN.prototype={
a11(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a11=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.aSK(),$async$a11)
case 3:r=e
if(r==null){w=1
break}s=t.c
w=s!=null&&s!==r?4:5
break
case 4:w=6
return A.b(C.aaf(s),$async$a11)
case 6:case 5:t.d.$1(r)
case 1:return A.h(u,v)}})
return A.i($async$a11,v)},
ai2(d){return this.cos(d)},
cos(d){var w=0,v=A.j(x.H),u=this,t
var $async$ai2=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.ixO(d),$async$ai2)
case 2:t=f
if(t!=null)u.d.$1(t)
return A.h(null,v)}})
return A.i($async$ai2,v)},
C(d){var w,v,u=null,t=A.Q(d),s=this.c,r=s!=null&&B.a.i(s).length!==0
s=r?s:"ngmy:thumb:construction"
t=t.ax.a===B.H?B.js:B.ju
w=x.p
v=A.a([C.aT2(!0,B.ud,1/0,B.pG,u,s,1/0)],w)
if(!r)v.push(new A.bQ(new A.q(u,u,u,u,u,new A.ab(B.aZ,B.b0,B.x,A.a([B.L,B.w.j(0.35)],x.O),u,u),B.o),B.bl,new A.bJ(B.aZ,u,u,new A.C(B.td,A.c("Pick a theme or your own photo",u,u,u,u,u,u,A.n(u,u,B.c.j(0.92),u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,B.aDt,u,u),u,u,u),u),u),u))
v.push(A.ao(8,A.B(A.a([A.E(A.dp(D.bYG,u,D.fX4,new C.cq9(this,d),A.br(B.b3,u,u,u,B.c,u,B.jx,u,u,u,u,B.cy)),1),B.aa,A.E(A.eh(D.c67,u,D.haP,this.gcfj(),A.dq(u,u,B.w.j(0.35),u,u,u,u,u,u,B.c,u,u,B.jx,u,u,D.b80,u,u,u,B.cy)),1)],w),B.m,u,B.e,B.j,0,u,u),u,u,8,8,u,u))
return new A.h5(1.7777777777777777,A.aI(!1,B.a4,!0,B.ud,new A.an(B.a0,u,B.b_,B.t,v,u),B.ap,t,0,u,u,u,u,u,B.aj),u)}}
C.aNS.prototype={
aY(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.aW0.prototype={}
C.aW_.prototype={}
C.aU1.prototype={}
C.a_R.prototype={
S(){return new C.aB7()}}
C.aB7.prototype={
a1(){var w,v,u=this
u.a3()
u.a.toString
w=new A.bi("",B.b8,B.aN)
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(w,v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
Lw(){var w,v,u=this,t=u.d
t===$&&A.d()
w=B.a.i(t.a.a)
if(w.length===0){u.c.L(x.q).f.T(D.fCF)
return}t=u.c
t.toString
v=u.e
A.a8(t,!1).P(new C.aW0(w,v))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.Q(d).ax.a===B.H,l=m?B.ei:B.c,k=A.p(20),j=A.r(n,D.c5O,B.f,n,n,new A.q(B.b3.j(0.15),n,n,A.p(12),n,n,B.o),n,44,n,n,n,n,n,44),i=A.c("Create Project",n,n,n,n,n,n,A.n(n,n,m?B.aR:B.aD,n,n,n,n,n,n,n,n,18,n,n,B.u,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.E(A.x(A.a([i,B.bD,A.c("Add a thumbnail and budget items after creating.",n,n,n,n,n,n,A.n(n,n,m?B.bt:B.br,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.B,n,B.e,B.j,0,B.p),1)
j=A.B(A.a([j,B.bc,i,A.aK(n,n,n,n,A.W(B.cF,m?B.bt:B.br,n,n,n,n),n,n,n,new C.dbf(d),n,n,n,n,n,n)],h),B.m,n,B.e,B.j,0,n,n)
i=A.c("Project thumbnail (16:9)",n,n,n,n,n,n,A.n(n,n,m?B.bt:B.br,n,n,n,n,n,n,n,n,12,n,n,B.P,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
w=A.c("Full animated preview \u2014 use Themes or Your photos below",n,n,n,n,n,n,A.n(n,n,m?B.bt:B.br,n,n,n,n,n,n,n,n,11,n,n,B.cE,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
v=C.hvr(new C.dbg(o),o.e)
u=o.d
u===$&&A.d()
t=A.n(n,n,m?B.aR:B.aD,n,n,n,n,n,n,n,n,n,n,n,B.a7,n,n,!0,n,n,n,n,n,n,n,n)
s=m?B.js:B.ju
r=A.p(12)
q=A.p(12)
p=m?B.en:B.bN
t=A.aQ(n,B.M,!0,n,!0,B.t,n,A.aR(),u,n,n,n,n,n,2,A.bC(n,new A.b7(4,r,B.dB),n,n,n,n,n,n,!0,new A.b7(4,q,new A.az(p,1,B.r,-1)),n,n,n,n,n,s,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Kitchen remodel, Wedding, etc.",n,n,n,n,n,n,n,n,"Project name",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.y,!0,n,!0,n,!1,n,B.am,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new C.dbh(o),n,!1,n,n,!1,n,!0,n,B.ag,n,n,n,n,n,n,n,n,n,n,n,t,!0,B.a8,n,A2.Lg,n,n,n,n)
u=m?B.aR:B.aD
m=m?B.en:B.bN
return A.eW(n,l,new A.cU(B.lZ,A.cf(A.x(A.a([j,B.aO,i,B.at,w,B.Q,v,B.aO,t,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.dbi(d),A.dq(n,n,n,n,n,n,n,n,n,u,n,n,B.cB,n,new A.bc(A.p(12),B.a1),new A.az(m,1,B.r,-1),n,n,n,n)),1),B.ar,A.E(A.bS(D.hb5,n,o.ga4c(),A.br(B.b3,n,n,n,B.c,n,B.cB,n,new A.bc(A.p(12),B.a1),n,n,n)),1)],h),B.m,n,B.e,B.j,0,n,n)],h),B.B,n,B.e,B.O,0,B.p),B.t,n,B.y,n,n,B.CT,n,n,B.ah),n),n,n,n,B.CU,n,B.dh,n,new A.bc(k,B.a1),n)}}
C.a_Q.prototype={
S(){return new C.aB6()}}
C.aB6.prototype={
a1(){this.a3()
var w=$.aA()
this.d!==$&&A.aV()
this.d=new A.aw(B.az,w)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
Lw(){var w,v=this.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0){this.c.L(x.q).f.T(D.fAh)
return}v=this.c
v.toString
A.a8(v,!1).P(new C.aW_(w))},
C(d){var w,v,u,t,s,r,q=null,p=A.Q(d).ax.a===B.H,o=p?B.ei:B.c,n=A.p(20),m=A.r(q,D.c2k,B.f,q,q,new A.q(B.bW.j(0.15),q,q,A.p(12),q,q,B.o),q,44,q,q,q,q,q,44),l=A.c("Create Family Tree",q,q,q,q,q,q,A.n(q,q,p?B.aR:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),k=x.p
l=A.E(A.x(A.a([l,B.bD,A.c("Build generations with photos, notes, and profiles.",q,q,q,q,q,q,A.n(q,q,p?B.bt:B.br,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],k),B.B,q,B.e,B.j,0,B.p),1)
m=A.B(A.a([m,B.bc,l,A.aK(q,q,q,q,A.W(B.cF,p?B.bt:B.br,q,q,q,q),q,q,q,new C.dbb(d),q,q,q,q,q,q)],k),B.m,q,B.e,B.j,0,q,q)
l=B.b3.j(p?0.12:0.08)
w=A.p(12)
v=A.M(B.b3.j(0.25),B.r,1)
u=A.W(B.aql,B.b3.j(0.9),q,q,q,18)
l=A.r(q,A.B(A.a([u,B.ar,A.E(A.c("Example: Historia ya M'Bembe",q,q,q,q,q,q,A.n(q,q,p?B.aR:B.aD,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),1)],k),B.m,q,B.e,B.j,0,q,q),B.f,q,q,new A.q(l,q,v,w,q,q,B.o),q,q,q,q,B.bH,q,q,1/0)
w=this.d
w===$&&A.d()
v=A.n(q,q,p?B.aR:B.aD,q,q,q,q,q,q,q,q,q,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q)
u=p?B.js:B.ju
t=A.p(12)
s=A.p(12)
r=p?B.en:B.bN
v=A.aQ(q,B.M,!0,q,!0,B.t,q,A.aR(),w,q,q,q,q,q,2,A.bC(q,new A.b7(4,t,B.dB),q,q,q,q,q,q,!0,new A.b7(4,s,new A.az(r,1,B.r,-1)),q,q,q,q,q,u,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"Enter your family name or title",q,q,q,q,q,q,q,q,"Family tree name",!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.y,!0,q,!0,q,!1,q,B.am,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,q,q,new C.dbc(this),q,!1,q,q,!1,q,!0,q,B.ag,q,q,q,q,q,q,q,q,q,q,q,v,!0,B.a8,q,B.l4,q,q,q,q)
w=p?B.aR:B.aD
p=p?B.en:B.bN
return A.eW(q,o,new A.cU(B.lZ,A.cf(A.x(A.a([m,B.aO,l,B.ay,v,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.dbd(d),A.dq(q,q,q,q,q,q,q,q,q,w,q,q,B.cB,q,new A.bc(A.p(12),B.a1),new A.az(p,1,B.r,-1),q,q,q,q)),1),B.ar,A.E(A.bS(D.hhY,q,this.ga4c(),A.br(B.bW,q,q,q,B.c,q,B.cB,q,new A.bc(A.p(12),B.a1),q,q,q)),1)],k),B.m,q,B.e,B.j,0,q,q)],k),B.B,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.CT,q,q,B.ah),q),q,q,q,B.CU,q,B.dh,q,new A.bc(n,B.a1),q)}}
C.a_g.prototype={
S(){return new C.azJ()}}
C.azJ.prototype={
a1(){var w,v=this
v.a3()
w=$.aA()
v.d!==$&&A.aV()
v.d=new A.aw(B.az,w)
v.e!==$&&A.aV()
v.e=new A.aw(new A.bi("1",B.b8,B.aN),w)
v.f!==$&&A.aV()
v.f=new A.aw(B.az,w)
v.r!==$&&A.aV()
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
gKP(){var w,v=this.e
v===$&&A.d()
w=A.cK(B.a.i(v.a.a))
if(w==null||w<=0)return 1
return w},
gal3(){var w=this.f
w===$&&A.d()
w=A.cK(B.a.i(w.a.a))
return w==null?0:w},
gb73(){var w,v=this.w
if(v==="other"){v=this.r
v===$&&A.d()
w=B.a.i(v.a.a)
return w.length===0?"units":w}return v},
aRs(d){var w,v=B.h.D(this.gKP()+d,0.25,999999),u=B.h.b8(v),t=this.e
t===$&&A.d()
if(v===u)u=B.n.v(B.h.M(v))
else{u=B.h.a7(v,2)
w=A.af("\\.?0+$",!0,!1,!1,!1)
u=A.aE(u,w,"")}t.sb7(0,u)
this.l(new C.cIs())},
aAv(d,e,f,g){var w=null,v=g!=null?A.W(g,B.b3,w,w,w,20):w,u=d.a,t=u?B.js:B.ju,s=A.p(14),r=A.p(14)
u=u?B.en:B.bN
return A.bC(w,new A.b7(4,s,B.dB),w,B.bH,w,w,w,w,!0,new A.b7(4,r,new A.az(u,1,B.r,-1)),w,w,w,w,w,t,!0,w,w,w,w,new A.b7(4,A.p(14),B.afl),w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,e,!0,!0,!1,w,v,w,w,w,w,w,w,w,w,w,w,w,w)},
cfk(d,e,f){return this.aAv(d,e,f,null)},
Lw(){var w,v,u,t,s=this,r=s.d
r===$&&A.d()
w=B.a.i(r.a.a)
if(s.gal3()<=0){s.c.L(x.q).f.T(D.fEx)
return}r=s.c
r.toString
v=s.gKP()
u=s.gal3()
t=s.gb73()
A.a8(r,!1).P(new C.aU1(w,v,u,t))},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.un(n),l=n?B.ei:B.c,k=A.p(24),j=x.O,i=A.a([B.b3.j(0.22),B.bW.j(0.14)],j),h=A.p(14)
i=A.r(o,D.bWB,B.f,o,o,new A.q(o,o,A.M(B.b3.j(0.35),B.r,1),h,o,new A.ab(B.a5,B.a9,B.x,i,o,o),B.o),o,48,o,o,o,o,o,48)
h=A.c("Add Budget Item",o,o,o,o,o,o,A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,19,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
w=x.p
h=A.E(A.x(A.a([h,B.bD,A.c("Amount required \xb7 name optional",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,12,o,o,B.cE,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1)
i=A.B(A.a([i,B.bc,h,A.aK(o,o,o,o,A.W(B.cF,n?B.bt:B.br,o,o,o,o),o,o,o,new C.cIy(d),o,o,o,o,o,o)],w),B.m,o,B.e,B.j,0,o,o)
h=p.d
h===$&&A.d()
v=A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o)
v=A.aQ(o,B.M,!0,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.aAv(m,"Item name (optional)","Lumber, paint, labor\u2026",B.Qz),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,A2.Lg,o,o,o,o)
h=A.c("Units",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,12,o,o,B.F,o,o,!0,o,0.3,o,o,o,o,o,o),o,o,o)
u=n?B.js:B.ju
t=A.p(14)
s=A.M(n?B.en:B.bN,B.r,1)
r=A.aK(o,o,o,o,A.W(B.xd,n?B.aR:B.aD,o,o,o,20),o,o,o,new C.cIz(p),o,o,o,o,o,B.cy)
q=p.e
q===$&&A.d()
q=A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),q,o,o,o,o,o,2,D.c7z,B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cIA(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),!0,B.K,o,B.as,o,o,o,o)
u=A.r(o,A.B(A.a([r,new A.a6(52,o,q,o),A.aK(o,o,o,o,A.W(B.i2,n?B.aR:B.aD,o,o,o,20),o,o,o,new C.cIB(p),o,o,o,o,o,B.cy)],w),B.m,o,B.e,B.O,0,o,o),B.f,o,o,new A.q(u,o,s,t,o,o,B.o),o,o,o,o,o,o,o,o)
t=p.f
t===$&&A.d()
s=A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o)
s=A.B(A.a([u,B.ar,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),t,o,o,o,o,o,2,p.aAv(m,"Amount","0.00",B.ku),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cIC(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,s,!0,B.a8,o,B.as,o,o,o,o),1)],w),B.B,o,B.e,B.j,0,o,o)
t=x.gv
u=A.A(new A.O(D.df2,new C.cID(p,m),t),t.k("ak.E"))
i=A.a([i,B.bI,v,B.ay,h,B.Q,s,B.ad,A.bY(B.bE,u,B.bp,o,6,6)],w)
if(p.w==="other"){h=p.r
h===$&&A.d()
v=A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
B.d.u(i,A.a([B.Y,A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.cfk(m,"Custom unit","rolls, sheets, trips\u2026"),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cIE(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,B.l4,o,o,o,o)],w))}i.push(B.aO)
h=B.b3.j(n?0.18:0.1)
j=A.a([h,B.bW.j(n?0.12:0.06)],j)
h=A.p(16)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.c("Line total",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,11,o,o,B.P,o,o,!0,o,0.4,o,o,o,o,o,o),o,o,o)
t=p.gKP()===B.h.b8(p.gKP())?B.h.M(p.gKP()):p.gKP()
s=p.gb73()
r=A.BA(p.gal3())
i.push(A.r(o,A.B(A.a([A.E(A.x(A.a([u,B.at,A.c(A.v(t)+" "+s+" \xd7 "+r,o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1),C.bGR(p.gKP()*p.gal3(),B.b5,!1,B.u)],w),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(o,o,v,h,o,new A.ab(B.a5,B.a9,B.x,j,o,o),B.o),o,o,o,o,B.jz,o,o,o))
i.push(B.bI)
j=A.p(14)
h=n?B.en:B.bN
h=A.dq(o,o,o,o,o,o,o,o,o,o,o,o,B.cB,o,new A.bc(j,B.a1),new A.az(h,1,B.r,-1),o,o,o,o)
i.push(A.B(A.a([A.E(A.ec(A.c("Cancel",o,o,o,o,o,o,A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),new C.cIF(d),h),1),B.ar,A.E(A.dp(D.atZ,o,D.hdY,p.ga4c(),A.br(B.b3,o,o,0,B.c,o,B.cB,o,new A.bc(A.p(14),B.a1),o,o,o)),2)],w),B.m,o,B.e,B.j,0,o,o))
return A.eW(o,l,new A.cU(B.MO,A.cf(A.x(i,B.al,o,B.e,B.O,0,B.p),B.t,o,B.y,o,o,A5.uS,o,o,B.ah),o),o,o,o,B.Pc,o,B.dh,o,new A.bc(k,B.a1),o)}}
C.a31.prototype={
S(){return new C.bzc()}}
C.bzc.prototype={
a1(){var w,v,u=this
u.a3()
w=u.a.e
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(new A.bi(w,B.b8,B.aN),v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=r?B.ei:B.c,p=A.p(20),o=t.a.c
o=A.c(o,s,s,s,s,s,s,A.n(s,s,r?B.aR:B.aD,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
w=t.d
w===$&&A.d()
v=A.n(s,s,r?B.aR:B.aD,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s)
u=t.a.d
r=r?B.js:B.ju
v=A.aQ(s,B.M,!0,s,!0,B.t,s,A.aR(),w,s,s,s,s,s,2,A.bC(s,new A.b7(4,A.p(12),B.dB),s,s,s,s,s,s,!0,s,s,s,s,s,s,r,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,u,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.y,!0,s,!0,s,!1,s,B.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,new C.fnt(t,d),s,!1,s,s,!1,s,!0,s,B.ag,s,s,s,s,s,s,s,s,s,s,s,v,!0,B.a8,s,B.as,s,s,s,s)
u=A.E(A.ec(B.dF,new C.fnu(d),s),1)
r=A.br(B.bW,s,s,s,s,s,s,s,s,s,s,s)
w=x.p
return A.eW(s,q,new A.C(B.CT,A.x(A.a([o,B.ay,v,B.aO,A.B(A.a([u,B.ar,A.E(A.bS(A.c(t.a.f,s,s,s,s,s,s,s,s,s,s),s,new C.fnv(t,d),r),1)],w),B.m,s,B.e,B.j,0,s,s)],w),B.m,s,B.e,B.O,0,B.p),s),s,s,s,s,s,B.dh,s,new A.bc(p,B.a1),s)}}
C.adj.prototype={
a8(){return"WorksheetFrameStyle."+this.b}}
C.GE.prototype={
S(){return new C.bza(null,null)}}
C.bza.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,D.bDs,null,1,null,v)
w.dB(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBL()},
gbDn(){switch(this.a.r.a){case 1:return A.a([B.b3,B.bW,B.b5],x.O)
case 2:return A.a([B.bs,B.b3,B.b5],x.O)
case 3:return A.a([B.aI,B.ck,B.jT],x.O)
case 4:return A.a([B.fe,B.bW,B.fq],x.O)
case 0:return A.a([B.b3,B.bW,B.b5],x.O)}},
C(d){var w=A.Q(d),v=this.d
v===$&&A.d()
return new A.dS(A.c9(v,new C.fnr(this,new C.un(w.ax.a===B.H)),null),null)}}
C.azC.prototype={
S(){return new C.bzb(null,null)}}
C.bzb.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,B.oy,null,1,null,v)
w.dB(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBM()},
C(d){var w=this.d
w===$&&A.d()
return A.c9(w,new C.fns(this),null)}}
C.bz9.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this,o=e.a
if(o<8||e.b<8)return
w=p.c
v=A.bv(new A.a1(1.5,1.5,1.5+(o-3),1.5+(e.b-3)),new A.aL(w,w))
u=new A.aH($.T().r,B.ai,null,null,A.a([],x.v))
u.E(new A.jp(v))
w=A.L()
w.b=B.ab
w.c=5
o=p.f
t=p.e
w.r=o[1].j(0.14*t).gp(0)
d.ap(v,w)
w=A.L()
w.b=B.ab
w.c=2.8
o=p.d?o[0]:o[2]
w.r=o.j(0.55*t).gp(0)
d.ae(u,w)
w=A.zI(u)
t=A.a([],x.Z)
w=new A.uY(w,!1,t)
for(o=p.b,s=-o*0.85;w.A();){r=w.c
if(r===0||w.f)A.bf(A.jS(y.B));--r
q=new A.BY(w,r)
w.jX()
r=t[r].b
r===$&&A.d()
r=r.a.length()
p.aV5(d,q,r,o,0,0.2,4.2,0.92)
p.aV5(d,q,r,s,0.52,0.11,3.2,0.58)}},
aV5(d,e,f,g,h,i,j,k){var w,v,u,t=B.h.F(g+h,1)*f,s=A.hTq(e.a.a,e,t,t+f*i,!0),r=A.aim(s.gll().a.getBounds())
$.T()
w=A.L()
w.b=B.ab
w.c=j
w.d=B.bF
w.f=!0
v=this.f
u=k*this.e
w.san(new A.ab(B.a5,B.a9,B.x,A.a([v[0].j(0),v[0].j(u),v[1].j(u),v[0].j(0)],x.O),B.J4,null).aC(0,r))
d.ae(s,w)},
aH(d){return d.b!==this.b||d.d!==this.d}}
C.aPU.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.aPV.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.un.prototype={}
C.auM.prototype={
S(){return new C.aHj()},
ge4(){return this.c}}
C.aHj.prototype={
a1(){var w=this
w.a3()
w.d=w.a.d
w.aiS()},
t(){var w=this.a.c,v=this.d
v===$&&A.d()
C.Mu(w,v)
this.a4()},
aiS(){var w=0,v=A.j(x.H),u=this,t,s
var $async$aiS=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.bFl(t.c,t.d.a),$async$aiS)
case 2:s=e
if(s!=null&&u.c!=null)u.l(new C.eVM(u,s))
return A.h(null,v)}})
return A.i($async$aiS,v)},
Ry(){var w=0,v=A.j(x.H),u=this,t,s
var $async$Ry=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.l(new C.eVD(u))
t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.Mu(t,s),$async$Ry)
case 2:if(u.c!=null)u.l(new C.eVE(u))
return A.h(null,v)}})
return A.i($async$Ry,v)},
S3(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$S3=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
p=A.Q(p)
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.eVK(t,new C.un(p.ax.a===B.H)),s,null,!0,!0,x.T),$async$S3)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.d
p===$&&A.d()
q=p.c
w=q!=null&&q!==r?4:5
break
case 4:w=6
return A.b(C.aaf(q),$async$S3)
case 6:case 5:t.l(new C.eVL(t,r))
w=7
return A.b(t.Ry(),$async$S3)
case 7:case 1:return A.h(u,v)}})
return A.i($async$S3,v)},
X8(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$X8=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(C.ixz(r),$async$X8)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.eVy(t,new C.rI(B.n.v(1000*Date.now()),s.a,s.b,s.c,s.d)))
w=4
return A.b(t.Ry(),$async$X8)
case 4:case 1:return A.h(u,v)}})
return A.i($async$X8,v)},
cko(){var w,v,u=this,t=u.c
t.toString
w=u.a.c
v=u.d
v===$&&A.d()
C.hKC(t,new C.eVC(u),w,v)},
acK(d){var w=null,v=B.c.j(d?0.85:0.55)
return A.r(w,w,B.f,w,w,new A.q(w,w,new A.bD(new A.az(v,2.5,B.r,-1),B.a1,B.a1,new A.az(B.c.j(d?0.85:0.55),2.5,B.r,-1)),D.b7Q,w,w,B.o),w,22,w,w,w,w,w,22)},
abM(d){return this.bPm(d)},
bPm(d){var w=0,v=A.j(x.H),u=this
var $async$abM=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:u.l(new C.eVB(u,d))
w=2
return A.b(u.Ry(),$async$abM)
case 2:return A.h(null,v)}})
return A.i($async$abM,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.Q(a2).ax.a===B.H,e=f?B.c4:B.j_,d=A.p(8),a0=A.W(A0.a35,f?B.bt:B.br,g,g,g,16),a1=x.p
a0=A.aM(!1,d,!0,new A.C(B.HA,A.B(A.a([a0,B.b9,A.c("Back to Projects",g,g,g,g,g,g,A.n(g,g,f?B.bt:B.br,g,g,g,g,g,g,g,g,g,g,g,B.a7,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1),B.m,g,B.e,B.O,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.eVN(h,a2),g,g,g,g,g,g,g)
d=h.d
d===$&&A.d()
d=d.c
if(d!=null&&B.a.Z(d,"ngmy:thumb:"))d=new A.an(B.a0,g,B.b_,B.t,A.a([A.bB(A.p(22),C.aT2(!0,A.p(22),1/0,B.pG,g,d,1/0),B.ap),A.ao(10,A.dp(D.c0h,g,D.hgh,h.gb51(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hk,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g)
else{d=A.p(22)
w=x.V
v=A.a([new A.ad(0,B.I,B.b3.j(f?0.5:0.38),B.f5,22),new A.ad(-4,B.I,B.bW.j(0.2),B.J,32)],w)
u=A.p(17)
t=A.M(B.c.j(0.45),B.r,1.2)
w=A.a([new A.ad(-2,B.I,B.c.j(0.18),B.J,10)],w)
s=A.p(16)
r=h.d
v=A.r(g,A.r(g,A.bB(s,new A.an(B.a0,g,B.b_,B.t,A.a([C.aT2(!0,A.p(16),1/0,B.PZ,g,r.c,1/0),new A.bQ(new A.q(g,g,g,g,g,new A.ab(B.aZ,B.b0,B.x,A.a([B.c.j(0.06),B.L,B.w.j(0.22)],x.O),g,g),B.o),B.bl,g,g),A.ao(g,h.acK(!0),g,g,8,g,8,g),A.ao(g,A.cF6(h.acK(!0),!0,!1),g,g,g,8,8,g),A.ao(8,A.cF6(h.acK(!1),!1,!0),g,g,8,g,g,g),A.ao(8,A.cF6(h.acK(!1),!0,!0),g,g,g,8,g,g),A.ao(10,A.dp(D.bXd,g,D.h9P,h.gb51(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hk,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,t,u,w,g,B.o),g,g,g,g,g,g,g,g),B.f,g,g,new A.q(g,g,g,d,v,D.c9d,B.o),g,g,g,g,B.nK,g,g,g)
d=v}w=h.d
w=A.c(w.b,g,g,g,g,g,g,A.n(g,g,f?B.aR:B.aD,g,g,g,g,g,g,g,g,22,g,g,B.u,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
q=h.d.d.length
v=A.p(22)
u=x.O
u=f?A.a([D.biq,B.oj,B.i0],u):A.a([B.b5,B.b3,B.bW],u)
t=x.V
s=A.a([new A.ad(0,B.I,B.b3.j(f?0.45:0.35),B.f5,24)],t)
r=A.p(22)
p=A.ao(g,A.W(B.lI,B.c.j(0.08),g,g,g,120),g,g,g,-24,-24,g)
o=B.c.j(0.16)
n=A.p(20)
m=A.M(B.c.j(0.22),B.r,1)
l=q===1?"item":"items"
n=A.a([A.B(A.a([A.r(g,A.c(""+q+" "+l,g,g,g,g,g,g,A.n(g,g,B.c.j(0.92),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,0.3,g,g,g,g,g,g),g,g,g),B.f,g,g,new A.q(o,g,m,n,g,g,B.o),g,g,g,g,B.hx,g,g,g)],a1),B.m,g,B.e,B.j,0,g,g),B.ay,A.c("PROJECT TOTAL",g,g,g,g,g,g,A.n(g,g,B.c.j(0.75),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,1.4,g,g,g,g,g,g),g,g,g),B.ak,C.bGR(h.d.gyi(),B.c,!0,B.u)],a1)
if(q>0)B.d.u(n,A.a([B.Q,A.c("Sum of all budget line items",g,g,g,g,g,g,A.n(g,g,B.c.j(0.65),g,g,g,g,g,g,g,g,11,g,g,B.cE,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1))
o=A.E(A.x(n,B.B,g,B.e,B.j,0,B.p),1)
n=A.p(14)
m=A.p(14)
l=B.c.j(0.12)
k=A.M(B.hh.j(0.75),B.r,1.6)
t=A.a([new A.ad(0,B.I,B.aI.j(0.28),B.cZ,14)],t)
j=B.aI.j(0.22)
i=A.p(10)
u=A.r(g,A.bB(r,new A.an(B.a0,g,B.ac,B.t,A.a([p,new A.C(D.bIi,A.B(A.a([o,B.ar,A.aI(!1,B.a4,!0,g,A.aM(!1,n,!0,A.eM(new A.C(B.wR,A.x(A.a([A.r(g,D.atz,B.f,g,g,new A.q(j,g,A.M(B.aI.j(0.5),B.r,1),i,g,g,B.o),g,g,g,g,B.ct,g,g,g),B.hE,D.fZS],a1),B.m,g,B.e,B.O,0,B.p),g),g,new A.q(l,g,k,m,t,g,B.o),g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,h.gckn(),g,g,g,g,g,g,g),B.f,B.L,0,g,g,g,g,g,B.aj)],a1),B.m,g,B.e,B.j,0,g,g),g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,g,v,s,new A.ab(B.aC,B.aH,B.x,u,g,g),B.o),g,g,g,g,g,g,g,g)
s=h.d.d.length
d=A.a([new A.h5(1.7777777777777777,d,g),B.aO,w,B.Q,u,B.bI,A.B(A.a([A.c("Budget Items ("+s+")",g,g,g,g,g,g,A.n(g,g,f?B.aR:B.aD,g,g,g,g,g,g,g,g,16,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.b7,A.dp(Ag.a4K,g,D.fXH,h.gbDR(),A.br(B.b3,g,g,g,B.c,g,B.hl,g,new A.bc(A.p(12),B.a1),g,g,g))],a1),B.m,g,B.e,B.j,0,g,g),B.ad],a1)
w=h.d.d
if(w.length===0){w=f?B.ei:B.c
v=A.p(14)
u=A.M(f?B.en:B.bN,B.r,1)
t=A.W(B.a3w,f?B.bt:B.br,g,g,g,48)
s=A.c("No budget items yet",g,g,g,g,g,g,A.n(g,g,f?B.aR:B.aD,g,g,g,g,g,g,g,g,g,g,g,B.P,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
d.push(A.r(g,A.x(A.a([t,B.Y,s,B.ak,A.c("Add item names, units, and prices to track spending.",g,g,g,g,g,g,A.n(g,g,f?B.bt:B.br,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),B.K,g,g)],a1),B.m,g,B.e,B.j,0,B.p),B.f,g,g,new A.q(w,g,u,v,g,g,B.o),g,g,g,g,B.pz,g,g,1/0))}else B.d.u(d,new A.O(w,new C.eVO(h,new C.un(f)),A.U(w).k("O<1,w>")))
if(h.e)d.push(new A.C(B.z0,A.at(A.of(g,f?B.bt:B.br,g,g,g,g,g,g,g,g),g,g,g),g))
return A.cc(g,e,A.bo(!0,A.x(A.a([new A.C(A1.CL,a0,g),A.E(A.cf(A.x(d,B.B,g,B.e,B.j,0,B.p),B.t,g,B.y,g,g,E.z8,g,g,B.ah),1)],a1),B.B,g,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),g,!1,!1,g,g)},
bHs(d,e){var w,v,u=null,t=d.b,s=B.a.i(t).length===0,r=e.a,q=r?B.ei:B.c,p=A.p(16),o=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.cZ,12)],x.V),n=A.p(16),m=A.r(u,u,B.f,u,u,D.baj,u,u,u,u,u,u,u,5),l=B.b3.j(r?0.22:0.12),k=A.p(12)
l=A.r(u,A.W(s?B.jD:B.hn,B.b5,u,u,u,20),B.f,u,u,new A.q(l,u,u,k,u,u,B.o),u,40,u,u,u,u,u,40)
if(s)t=B.bL
else{k=x.p
t=A.a([A.c(t,u,2,B.a2,u,u,u,A.n(u,u,r?B.aR:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,1.25,!0,u,u,u,u,u,u,u,u),u,u,u)],k)
if(d.c!==1||d.e!=="each"){w=d.gd0c()
v=A.BA(d.d)
B.d.u(t,A.a([B.at,A.c(w+" "+v,u,u,u,u,u,u,A.n(u,u,r?B.bt:B.br,u,u,u,u,u,u,u,u,12,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],k))}t=A.x(t,B.B,u,B.bb,B.O,0,B.p)}t=A.E(t,1)
k=A.a([B.b3.j(0.14),B.bW.j(0.1)],x.O)
w=A.p(12)
k=A.r(u,C.bGR(d.c*d.d,B.b5,!1,B.u),B.f,u,u,new A.q(u,u,u,w,u,new A.ab(B.a5,B.a9,B.x,k,u,u),B.o),u,u,u,u,B.hk,u,u,u)
w=x.p
return A.r(u,A.bB(n,new A.NU(A.B(A.a([m,A.E(new A.C(B.an3,A.B(A.a([l,B.bc,t,B.aa,k,A.aK(u,u,u,u,A.W(B.cF,(r?B.bt:B.br).j(0.75),u,u,u,20),u,u,u,new C.eVz(this,d),u,u,u,u,u,B.cy)],w),B.m,u,B.e,B.j,0,u,u),u),1)],w),B.al,u,B.e,B.j,0,u,u),u),B.ap),B.f,u,D.b9f,new A.q(q,u,u,p,o,u,B.o),u,u,u,B.d7,u,u,u,u)}}
C.afm.prototype={
FF(d){return this.bQJ(d)},
bQJ(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$FF=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.c
w=3
return A.b(M.ra(d,o,!1),$async$FF)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
w=4
return A.b(A.bO(Av.OX,null,x.H),$async$FF)
case 4:s=t.d
w=5
return A.b(C.fZt(!0,o,s),$async$FF)
case 5:r=f
q=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
w=6
return A.b(A.M2(r,"ngmy_project_"+A.aE(s.b,q,"_"),!1),$async$FF)
case 6:p=f
w=7
return A.b(M.r9(o,!1),$async$FF)
case 7:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(p,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$FF,v)},
a13(d){return this.cAT(d)},
cAT(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$a13=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
w=3
return A.b(M.ra(d,s,!1),$async$a13)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
A.iy(d,new C.auG(s,t.d,null),!1,"NgmyWorksheetProjectQr",x.H)
w=4
return A.b(M.r9(s,!1),$async$a13)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a13,v)},
Rz(d){return this.cwU(d)},
cwU(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Rz=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(A.iy(d,D.aNp,!0,"NgmyWorksheetProjectScan",x.N),$async$Rz)
case 3:s=f
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(C.bGS(s),$async$Rz)
case 4:r=f
if(r==null){if(d.e==null){w=1
break}d.L(x.q).f.T(D.fDF)
w=1
break}q=C.hl6(r)
p=t.e.$1(q)
w=5
return A.b(x.x.b(p)?p:A.ep(p,x.H),$async$Rz)
case 5:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+q.b+'" from QR',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Rz,v)},
a14(d){return this.cJj(d)},
cJj(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a14=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(C.bGn(),$async$a14)
case 3:s=f
if(s==null){w=1
break}r=C.hl6(s)
q=t.e.$1(r)
w=4
return A.b(x.x.b(q)?q:A.ep(q,x.H),$async$a14)
case 4:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+r.b+'" from file',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$a14,v)},
C(d){var w=this,v=null,u=A.Q(d).ax.a===B.H,t=new C.un(u),s=w.d.d.length,r=u?B.ei:B.c,q=A.p(28),p=A.a([new A.ad(0,B.I,B.w.j(u?0.35:0.08),B.kC,36)],x.V),o=x.p
return A.bo(!0,new A.C(B.wQ,A.r(v,A.x(A.a([w.czt(d,t,s),new A.C(D.bHJ,A.x(A.a([w.b36(t,"QR restore"),B.Y,A.B(A.a([w.b35(t,!0,B.jE,B.aI,B.aI,new C.eVQ(w,d),"Show to scan","QR code"),B.ar,w.aAw(t,B.jF,B.b2,B.bj,new C.eVR(w,d),"From camera","Scan QR")],o),B.m,v,B.e,B.j,0,v,v),B.dr,w.b36(t,"Backup files"),B.Y,A.B(A.a([w.aAw(t,B.hz,B.b3,B.bW,new C.eVS(w,d),"Full copy","Backup file"),B.ar,w.aAw(t,S.zR,B.av,B.aW,new C.eVT(w,d),".json backup","Upload file")],o),B.m,v,B.e,B.j,0,v,v)],o),B.B,v,B.e,B.j,0,B.p),v)],o),B.m,v,B.e,B.O,0,B.p),B.ap,v,v,new A.q(r,v,v,q,p,v,B.o),v,v,v,v,v,v,v,v),v),!0,!1,B.ae,!0,!0)},
czt(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=x.O
k=e.a?A.a([B.fC,B.cW,B.hJ],k):A.a([B.b5,B.b3,B.bW],k)
w=A.ao(l,A.W(B.vd,B.c.j(0.07),l,l,l,110),l,l,l,-20,-10,l)
v=A.at(A.r(l,l,B.f,l,l,new A.q(B.c.j(0.35),l,l,A.p(4),l,l,B.o),l,4,l,B.lG,l,l,l,36),l,l,l)
u=A.p(14)
t=A.M(B.c.j(0.45),B.r,1.5)
s=A.a([new A.ad(0,B.I,B.w.j(0.2),B.cZ,12)],x.V)
r=this.d
s=A.r(l,C.aT2(!0,A.p(13),64,D.bSk,l,r.c,64),B.ap,l,l,new A.q(l,l,t,u,s,l,B.o),l,64,l,l,l,l,l,64)
u=A.c("Share project",l,l,l,l,l,l,A.n(l,l,B.c.j(0.78),l,l,l,l,l,l,l,l,11,l,l,B.F,l,l,!0,l,1.1,l,l,l,l,l,l),l,l,l)
t=A.c(r.b,l,2,B.a2,l,l,l,K.acE,l,l,l)
r=C.bGR(r.gyi(),B.c,!1,B.u)
q=B.c.j(0.16)
p=A.p(20)
o=A.M(B.c.j(0.22),B.r,1)
n=f===1?"item":"items"
m=x.p
return A.r(l,new A.an(B.a0,l,B.ac,B.t,A.a([w,new A.C(D.bI4,A.x(A.a([v,A.B(A.a([s,B.eO,A.E(A.x(A.a([u,B.at,t,B.Q,A.B(A.a([r,B.aa,A.r(l,A.c(""+f+" "+n,l,l,l,l,l,l,A.n(l,l,B.c.j(0.9),l,l,l,l,l,l,l,l,10,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),B.f,l,l,new A.q(q,l,o,p,l,l,B.o),l,l,l,l,B.f0,l,l,l)],m),B.m,l,B.e,B.j,0,l,l)],m),B.B,l,B.e,B.j,0,B.p),1),A.aK(l,l,l,l,A.W(B.cF,B.c.j(0.85),l,l,l,l),l,l,l,new C.eVP(d),l,l,l,A.n1(l,B.c.j(0.12),l,l,l,l,l,l,l,l,l,l,E.aW1,l,l,l,l),l,l)],m),B.B,l,B.e,B.j,0,l,l)],m),B.m,l,B.e,B.j,0,B.p),l)],m),l),B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.aC,B.aH,B.x,k,l,l),B.o),l,l,l,l,l,l,l,1/0)},
b36(d,e){var w=null,v=A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3)
return A.B(A.a([v,B.aa,A.c(e.toUpperCase(),w,w,w,w,w,w,A.n(w,w,d.a?B.bt:B.br,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
b35(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=null,q=A.p(18),p=A.p(18),o=d.a,n=o?D.aly:B.aR
if(e)w=B.aI.j(o?0.45:0.35)
else{w=o?B.en:B.bN
w=w.j(o?0.8:1)}w=A.M(w,B.r,e?1.5:1)
v=e?A.a([new A.ad(0,B.I,B.aI.j(0.12),B.cZ,14)],x.V):r
u=g.j(o?0.22:0.14)
t=A.p(12)
s=A.M(h.j(0.35),B.r,1)
t=A.r(r,A.W(f,h,r,r,r,22),B.f,r,r,new A.q(u,r,s,t,r,r,B.o),r,r,r,r,B.uU,r,r,r)
u=A.c(k,r,r,r,r,r,r,A.n(r,r,o?B.aR:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.eM(new A.C(E.a1w,A.x(A.a([t,B.ad,u,B.bD,A.c(j,r,r,r,r,r,r,A.n(r,r,o?B.bt:B.br,r,r,r,r,r,r,r,r,11,r,r,B.cE,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),r),r,new A.q(n,r,w,p,v,r,B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,i,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
aAw(d,e,f,g,h,i,j){return this.b35(d,!1,e,f,g,h,i,j)}}
C.auG.prototype={
S(){return new C.bo6()}}
C.bo6.prototype={
a1(){this.a3()
this.agO()},
agO(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$agO=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.a
w=7
return A.b(C.bGT(p.c,p.d),$async$agO)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.eVt(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.eVu(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$agO,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(d).ax.a===B.H,f=g?B.C9:B.j_,e=i.d
e=e==null?h:B.a.Z(e,"NGMYWSSYNC2|")
w=e===!0
v=i.a.d.d.length
e=A.aK(h,h,h,h,A.W(B.eS,g?B.af:B.ao,h,h,h,18),h,h,h,new C.eVv(d),h,h,h,h,h,h)
u=x.p
e=A.B(A.a([e,A.E(A.c("Project QR",h,h,h,h,h,h,A.n(h,h,g?B.c:B.a_,h,h,h,h,h,h,h,h,17,h,h,B.u,h,h,!0,h,h,h,h,h,h,h,h),B.K,h,h),1),B.tX],u),B.m,h,B.e,B.j,0,h,h)
t=A.p(24)
s=x.O
s=g?A.a([B.fC,B.cW,B.hJ],s):A.a([B.b5,B.b3,B.bW],s)
r=x.V
q=A.a([new A.ad(0,B.I,B.b3.j(g?0.4:0.3),B.f5,24)],r)
p=i.a.d
o=A.c(p.b,h,h,h,h,h,h,B.dl,B.K,h,h)
p=C.bGR(p.gyi(),B.c,!1,B.u)
n=B.c.j(0.16)
m=A.p(20)
l=v===1?"item":"items"
s=A.r(h,A.x(A.a([o,B.ak,A.B(A.a([p,B.aa,A.r(h,A.c(""+v+" "+l,h,h,h,h,h,h,A.n(h,h,B.c.j(0.9),h,h,h,h,h,h,h,h,10,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),B.f,h,h,new A.q(n,h,h,m,h,h,B.o),h,h,h,h,B.f0,h,h,h)],u),B.m,h,B.bb,B.j,0,h,h)],u),B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(h,h,h,t,q,new A.ab(B.aC,B.aH,B.x,s,h,h),B.o),h,h,h,h,E.a1T,h,h,1/0)
t=g?D.btR:B.c
q=A.p(24)
p=A.M(w?B.aI.j(0.4):B.b3.j(0.3),B.r,1)
r=A.a([new A.ad(0,B.I,B.w.j(g?0.25:0.06),B.e_,20)],r)
o=A.a([],u)
n=i.e
if(n!=null)o.push(A.c(n,h,h,h,h,h,h,B.Ws,B.K,h,h))
else{n=i.d
if(n==null)o.push(D.eFT)
else{m=A.p(20)
l=A.M(B.bo,B.r,1)
o.push(A.r(h,A.r2(h,h,!1,n,h,!0,!0,h,!1,B.c),B.f,h,h,new A.q(B.c,h,l,m,h,h,B.o),h,h,h,h,B.bR,h,h,h))}}o.push(B.aO)
n=w?B.aI:B.b3
n=n.j(g?0.15:0.1)
m=A.p(12)
l=A.M((w?B.aI:B.b3).j(0.35),B.r,1)
k=w?B.Qg:B.QT
k=A.W(k,w?B.aI:B.b3,h,h,h,18)
j=w?"Cloud QR \u2014 includes thumbnail and all budget items.":"Offline QR \u2014 use backup file for the full project copy."
o.push(A.r(h,A.B(A.a([k,B.ar,A.E(A.c(j,h,h,h,h,h,h,A.n(h,h,g?B.af:B.ao,h,h,h,h,h,h,h,h,12,h,h,B.a7,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),1)],u),B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(n,h,l,m,h,h,B.o),h,h,h,h,B.hl,h,h,h))
return A.cc(h,f,A.bo(!0,A.x(A.a([new A.C(At.Pl,e,h),A.E(A.cf(A.x(A.a([s,B.aO,A.r(h,A.x(o,B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(t,h,p,q,r,h,B.o),h,h,h,h,B.wU,h,h,1/0)],u),B.m,h,B.e,B.j,0,B.p),B.t,h,B.y,h,h,E.aol,h,h,B.ah),1)],u),B.m,h,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),h,!1,!1,h,h)}}
C.auL.prototype={
S(){return new C.aHi(A.Cm(B.OK,B.pf,B.xu))}}
C.aHi.prototype={
t(){this.d.t()
this.a4()},
aPt(d){var w,v=this
if(v.e||v.c==null)return
v.e=!0
w=v.c
w.toString
A.kJ(w,d)},
cgc(d){var w,v,u,t,s,r,q,p="NGMYWSSYNC2|"
if(this.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s=C.ivk(t)
if(s!=null){this.aPt(s)
return}r=C.hA3(t)
if(r!=null)q=A.dt(r,p,0)
else q=!1
if(q){this.aPt(B.a.i(B.a.aX(r,B.a.cd(r,p))))
return}}},
C(d){var w,v,u=this,t=null,s=x.p,r=A.fe(A.a([A.aK(t,t,t,t,A.W(u.f?B.r4:Ao.Qo,t,t,t,t,t),t,t,t,new C.eVx(u),t,t,t,t,t,t)],s),t,t,!0,!0,B.C9,t,1,t,t,t,!1,t,!1,B.c,t,t,t,!0,t,t,t,t,t,D.h9H,t,t,t,1,t,!0),q=A.Cl(u.d,B.c1,u.gcgb()),p=A.p(28)
p=A.at(A.r(t,t,B.f,t,t,new A.q(t,t,A.M(B.b3,B.r,3),p,A.a([new A.ad(2,B.I,B.b3.j(0.35),B.J,24)],x.V),t,B.o),t,260,t,t,t,t,t,260),t,t,t)
w=B.w.j(0.72)
v=A.p(16)
return A.cc(r,B.w,new A.an(B.a0,t,B.b_,B.t,A.a([q,p,A.ao(32,A.r(t,D.h8y,B.f,t,t,new A.q(w,t,A.M(B.b3.j(0.45),B.r,1),v,t,t,B.o),t,t,t,t,B.jz,t,t,t),t,t,20,20,t,t)],s),t),t,!1,!1,t,t)}}
C.aMi.prototype={
a8(){return"_WorksheetTab."+this.b}}
C.Pq.prototype={
S(){return new C.aHk(D.aeC,A.a([],x.D))},
bU(){return this.r.$0()},
ge4(){return this.c}}
C.aHk.prototype={
gcH2(){return J.bHY(this.e,0,new C.eWf())},
a1(){this.a3()
$.aU.bu$.push(this)
this.wO()},
t(){$.aU.ir(this)
this.a4()},
jH(d){if(d===B.h_)this.wO()},
wO(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$wO=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.E_(q.a.c).d5(0,B.jY),$async$wO)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.eWb(q,p))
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
if(q.c!=null&&q.f)q.l(new C.eWc(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$wO,v)},
Ja(d){return this.bNq(d)},
bNp(){return this.Ja(null)},
bNq(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Ja=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.ixB(l,d),$async$Ja)
case 3:s=f
if(s==null||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
r=s.a
q=s.b
p=new C.lX(l,r,q,D.ds9,new A.Y(Date.now(),0,!1))
w=4
return A.b(C.Mu(t.a.c,p),$async$Ja)
case 4:o=f
w=5
return A.b(t.wO(),$async$Ja)
case 5:n=t.c
if(n==null){w=1
break}if(!o){n.L(x.q).f.T(D.fAL)
w=1
break}n=J.aJ(t.e)
for(;;){if(!n.A()){m=p
break}m=n.gN(n)
if(m.a===l)break}l=!1
if(q!=null)if(B.a.i(q).length!==0){l=m.c
l=l==null||B.a.i(l).length===0}q=x.q
n=t.c
if(l)n.L(q).f.T(D.fCz)
else n.L(q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Project "'+r+'" saved on this device.',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FI(m)
case 1:return A.h(u,v)}})
return A.i($async$Ja,v)},
FI(d){return this.ck8(d)},
ck8(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$FI=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.iy(s,new C.auM(u.a.c,d,null),!1,"NgmyWorksheetProjectScreen",x.fA),$async$FI)
case 2:t=f
w=t!=null?3:4
break
case 3:w=5
return A.b(C.Mu(u.a.c,t),$async$FI)
case 5:case 4:w=6
return A.b(u.wO(),$async$FI)
case 6:return A.h(null,v)}})
return A.i($async$FI,v)},
wz(d){return this.c2C(d)},
c2C(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$wz=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d==="file"?3:5
break
case 3:w=6
return A.b(C.bGn(),$async$wz)
case 6:s=f
w=4
break
case 5:w=d==="scan"?7:9
break
case 7:r=t.c
r.toString
w=10
return A.b(A.iy(r,D.aNp,!0,"NgmyWorksheetProjectScan",x.N),$async$wz)
case 10:q=f
w=q!=null&&B.a.i(q).length!==0?11:13
break
case 11:w=14
return A.b(C.bGS(q),$async$wz)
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
break}p=C.hl6(s)
w=15
return A.b(C.Mu(t.a.c,p),$async$wz)
case 15:o=f
w=16
return A.b(t.wO(),$async$wz)
case 16:r=t.c
if(r==null){w=1
break}if(!o){r.L(x.q).f.T(D.fCE)
w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+p.b+'"',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FI(p)
case 1:return A.h(u,v)}})
return A.i($async$wz,v)},
P8(d){return this.bM6(d)},
bM6(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$P8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=5
return A.b(A.cp(null,null,!0,null,new C.eVX(d),s,null,!0,!0,x.y),$async$P8)
case 5:w=f===!0?3:4
break
case 3:w=6
return A.b(C.pp(t.a.c,A.a([],x.D)),$async$P8)
case 6:w=7
return A.b(t.wO(),$async$P8)
case 7:s=t.c
if(s==null){w=1
break}s.L(x.q).f.T(D.fAQ)
case 4:case 1:return A.h(u,v)}})
return A.i($async$P8,v)},
ckm(d){var w=this.c
w.toString
A.bW(B.L,null,new C.eW5(this,d),w,!0,!0,!0,null,!1,!1,x.z)},
b8E(d,e,f,g,h,i){var w,v,u,t,s,r=null,q=A.p(16),p=g.a
if(p)w=B.js
else w=B.c
v=A.p(16)
u=A.M(p?B.en:B.bN,B.r,1)
t=d.j(0.14)
s=A.p(12)
s=A.r(r,A.W(e,d,r,r,r,22),B.f,r,r,new A.q(t,r,r,s,r,r,B.o),r,r,r,r,B.bX,r,r,r)
t=A.c(i,r,r,r,r,r,r,A.n(r,r,p?B.aR:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.r(r,A.x(A.a([s,B.ad,t,B.bD,A.c(h,r,r,r,r,r,r,A.n(r,r,p?B.bt:B.br,r,r,r,r,r,r,r,r,11,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),B.f,r,r,new A.q(w,r,u,v,r,r,B.o),r,r,r,r,B.th,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,f,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
a1y(d,e){return this.ck9(d,e)},
ck9(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a1y=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(B.L,null,new C.eW0(t,e,d),r,!0,!0,!1,null,!1,!1,x.N),$async$a1y)
case 3:s=g
r=t.c
if(r==null||s==null){w=1
break}w=s==="transfer"?4:6
break
case 4:C.hKC(r,new C.eW1(t),t.a.c,d)
w=5
break
case 6:w=s==="delete"?7:8
break
case 7:w=9
return A.b(t.Pa(d,e),$async$a1y)
case 9:case 8:case 5:case 1:return A.h(u,v)}})
return A.i($async$a1y,v)},
b5D(d,e,f,g,h,i,j){var w,v,u=null,t=f.j(0.12),s=A.p(12)
s=A.r(u,A.W(e,f,u,u,u,22),B.f,u,u,new A.q(t,u,u,s,u,u,B.o),u,u,u,u,B.bX,u,u,u)
if(d)t=B.aA
else t=h.a?B.aR:B.aD
t=A.c(j,u,u,u,u,u,u,A.n(u,u,t,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=h.a
v=x.p
t=A.E(A.x(A.a([t,A.c(i,u,u,u,u,u,u,A.n(u,u,w?B.bt:B.br,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],v),B.B,u,B.e,B.j,0,B.p),1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,u,!0,new A.C(Y.Hu,A.B(A.a([s,B.bc,t,A.W(B.eT,w?B.bt:B.br,u,u,u,u)],v),B.m,u,B.e,B.j,0,u,u),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,g,u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj)},
cr8(d,e,f,g,h,i){return this.b5D(!1,d,e,f,g,h,i)},
Pa(d,e){return this.bMe(d,e)},
bMe(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pa=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=d.b
w=5
return A.b(A.m4(r,"Cancel","Delete","Remove \u201c"+s+"\u201d and all of its budget items from this device?","Delete project?"),$async$Pa)
case 5:w=g?3:4
break
case 3:w=6
return A.b(C.bF6(t.a.c,d.a),$async$Pa)
case 6:w=7
return A.b(t.wO(),$async$Pa)
case 7:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("Deleted \u201c"+s+"\u201d",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pa,v)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.un(n),l=n?B.c4:B.j_
if(p.f)n=D.bgc
else{w=A.aG(d,B.e9,x.w).w
v=p.bGy(m)
u=p.c1H(m)
t=p.gbDJ()
if(n)s=B.js
else s=B.c
r=A.p(13)
q=x.p
t=A.a([v,B.ad,u,B.aO,new C.GE(A.r(o,A.B(A.a([p.aDW(R.PX,"Projects",m,D.aeC),p.aDW(B.x2,"Cashier",m,D.b4a),p.aDW(B.HR,"Family Tree",m,D.hZ2)],q),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(s,o,o,r,o,o,B.o),o,o,o,o,o,o,o,o),14,B.ex,0.95,t,o),B.bI],q)
v=p.d
if(v===D.aeC){v=J.aa(p.e)
B.d.u(t,A.a([A.B(A.a([A.c("Projects ("+v+")",o,o,o,o,o,o,A.n(o,o,n?B.aR:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b7,new C.azC(p.gaTN(),o)],q),B.m,o,B.e,B.j,0,o,o),B.ay,p.cra(m)],q))}else{n=p.a
if(v===D.b4a)t.push(new C.aqH(n.c,m,o))
else{v=p.r
t.push(new C.arY(n.c,n.d,n.e,n.f,new C.eWi(p),new C.eWj(p),new A.b8(v,x.b4)))}}n=A.cf(A.x(t,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,new A.R(20,w.r.b+8,20,32),o,o,B.ah)}return A.cc(o,l,A.bo(!0,n,!0,!1,B.ae,!0,!1),o,!1,!1,o,o)},
bGy(d){var w=null,v=A.p(8),u=d.a,t=A.W(A0.a35,u?B.bt:B.br,w,w,w,16)
return A.aM(!1,v,!0,new A.C(B.jZ,A.B(A.a([t,B.b9,A.c("Back to Profile",w,w,w,w,w,w,A.n(w,w,u?B.bt:B.br,w,w,w,w,w,w,w,w,14,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eVU(this),w,w,w,w,w,w,w)},
gbDJ(){switch(this.d.a){case 0:return D.adN
case 1:return D.hLY
case 2:return D.adO}},
c1H(d){var w=null,v=A.p(15),u=A.a([new A.ad(0,B.I,B.b3.j(0.35),B.cH,16)],x.V),t=x.p,s=A.B(A.a([A.r(w,D.c29,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,44,w,w,w,w,w,44),B.bc,D.bMA,A.aI(!1,B.a4,!0,w,A.aM(!1,A.p(12),!0,A.r(w,D.c_B,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,40,w,w,w,w,w,40),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eVY(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)],t),B.B,w,B.e,B.j,0,w,w),r=B.b5.j(0.55),q=A.p(12)
return new C.GE(A.r(w,A.x(A.a([new A.C(B.Ho,s,w),A.r(w,A.x(A.a([A.c("Total All Projects",w,w,w,w,w,w,A.n(w,w,B.c.j(0.85),w,w,w,w,w,w,w,w,12,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.at,A.c(A.BA(this.gcH2()),w,w,w,w,w,w,D.fU4,w,w,w)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(r,w,w,q,w,w,B.o),w,w,w,B.tg,B.jz,w,w,1/0)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(B.b3,w,w,v,u,w,B.o),w,w,w,w,w,w,w,1/0),16,B.ae,1,D.hLX,w)},
aDW(d,e,f,g){var w,v,u=null,t=this.d===g,s=A.p(12),r=t?B.b3:B.L,q=A.p(12),p=t?A.M(B.c.j(0.55),B.r,2):A.M(B.L,B.r,2),o=t?A.a([new A.ad(0.5,B.I,B.b3.j(0.42),B.cZ,14)],x.V):u
if(t)w=B.c
else w=f.a?B.bt:B.br
w=A.W(d,w,u,u,u,16)
if(t)v=B.c
else v=f.a?B.bt:B.br
return A.E(A.aI(!1,B.a4,!0,u,A.aM(!1,s,!0,A.db(u,A.B(A.a([w,B.eh,new A.cZ(1,B.cc,A.c(e,u,1,B.a2,u,u,u,A.n(u,u,v,u,u,u,u,u,u,u,u,12,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u)],x.p),B.m,u,B.bb,B.j,0,u,u),u,u,B.co,new A.q(r,u,p,q,o,u,B.o),B.iL,u,u,u,u,B.Pj,u,u,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eWe(this,g),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),1)},
cra(d){var w,v,u,t,s,r,q=this,p=null
if(J.ca(q.e)){w=d.a
v=w?B.ei:B.c
u=A.p(15)
t=A.r(p,D.c_H,B.f,p,p,new A.q(p,p,p,p,A.a([new A.ad(2,B.I,B.b3.j(0.5),B.f5,28)],x.V),D.cbz,B.a6),p,108,p,p,p,p,p,108)
s=A.c("No Projects Yet",p,p,p,p,p,p,A.n(p,p,w?B.aR:B.aD,p,p,p,p,p,p,p,p,18,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=x.p
return new C.GE(A.r(p,A.x(A.a([t,B.dr,s,B.Q,A.c("Create a new project, or import one someone shared with you.",p,p,p,p,p,p,A.n(p,p,w?B.bt:B.br,p,p,p,p,p,p,p,p,14,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),B.K,p,p),B.ee,A.B(A.a([A.E(q.aVr(B.jF,"Scan QR",new C.eW8(q),d),1),B.ar,A.E(q.aVr(S.zR,"Upload file",new C.eW9(q),d),1)],r),B.m,p,B.e,B.j,0,p,p),B.ay,A.bS(D.hjX,p,q.gaTN(),A.br(B.b3,p,p,p,B.c,B.iV,p,p,new A.bc(A.p(12),B.a1),p,p,p))],r),B.m,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(v,p,p,u,p,p,B.o),p,p,p,p,p,p,p,1/0),16,D.bJ9,1.05,D.adN,p)}w=J.b9(q.e,new C.eWa(q,d),x.l)
w=A.A(w,w.$ti.k("ak.E"))
return new C.GE(A.x(w,B.m,p,B.e,B.j,0,B.p),16,B.bX,1,D.adN,p)},
aVr(d,e,f,g){var w=null,v=B.b3.j(g.a?0.18:0.1),u=A.p(12),t=A.p(12),s=A.p(12),r=A.M(B.b3.j(0.45),B.r,1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,t,!0,A.r(w,A.x(A.a([A.W(d,B.b5,w,w,w,26),B.Q,A.c(e,w,w,w,w,w,w,D.fSi,B.K,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),B.f,w,w,new A.q(w,w,r,s,w,w,B.o),w,w,w,w,AF.a1k,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)},
cr9(d,e){var w,v,u=null,t=e.a,s=t?B.ei:B.c,r=A.p(14),q=A.M(t?B.en:B.bN,B.r,1),p=A.a([new A.ad(0,B.I,B.w.j(t?0.35:0.08),B.eI,10)],x.V),o=A.p(14),n=t?B.bt:B.br
n=A.bB(B.YE,new A.h5(1.7777777777777777,C.aT2(!0,B.fi,1/0,R.PX,n,d.c,1/0),u),B.ap)
w=x.p
v=A.E(A.x(A.a([A.c(d.b,u,u,u,u,u,u,A.n(u,u,t?B.aR:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.at,A.c(""+d.d.length+" budget items \xb7 "+A.BA(d.gyi()),u,u,u,u,u,u,D.fQo,u,u,u)],w),B.B,u,B.e,B.j,0,B.p),1)
return A.r(u,A.aI(!1,B.a4,!0,u,A.aM(!1,o,!0,A.x(A.a([n,new A.C(B.bH,A.B(A.a([v,A.aK(u,u,u,u,A.W(Ay.a47,t?B.bt:B.br,u,u,u,u),u,u,u,new C.eW6(this,d,e),u,u,u,u,"Project options",u)],w),B.m,u,B.e,B.j,0,u,u),u)],w),B.B,u,B.e,B.j,0,B.p),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eW7(this,d),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),B.f,u,u,new A.q(s,u,q,r,p,u,B.o),u,u,u,B.ed,u,u,u,1/0)}}
C.bAX.prototype={}
C.rI.prototype={
aj(){var w=this,v=w.c,u=w.d
return A.J(["id",w.a,"name",w.b,"quantity",v,"unitPrice",u,"unitLabel",w.e,"price",v*u],x.N,x.z)},
gd0c(){var w,v,u,t,s=this.c
if(s===B.h.b8(s))w=B.n.v(B.h.M(s))
else{v=B.h.a7(s,2)
u=A.af("\\.?0+$",!0,!1,!1,!1)
w=A.aE(v,u,"")}t=B.a.i(this.e)
if(t.length===0)t="each"
if(t==="each"||t==="pcs")return w+" \xd7"
return w+" "+t+" \xd7"}}
C.lX.prototype={
gyi(){return B.d.cL(this.d,0,new C.cHO())},
aj(){var w=this,v=w.d,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.cHN(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"thumbnailPath",w.c,"items",v,"createdAt",w.e.al()],x.N,x.z)},
bfS(d,e){var w=this,v=e==null?w.c:e,u=d==null?w.d:d
return new C.lX(w.a,w.b,v,u,w.e)},
bfz(d){return this.bfS(d,null)},
U8(d){return this.bfS(null,d)}}
C.II.prototype={
a8(){return"FamilyGender."+this.b}}
C.ia.prototype={
aj(){var w=this
return A.J(["id",w.a,"name",w.b,"gender",C.hG_(w.c),"parentId",w.d,"spouseId",w.e,"photoPath",w.f,"notes",w.r,"birthDate",w.w,"birthPlace",w.x,"deathDate",w.y,"occupation",w.z,"birthOrder",w.Q,"hidden",w.as,"visibleChildrenCap",w.at],x.N,x.z)},
aGM(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=this,v=m==null?w.d:m,u=o==null?w.e:o,t=n==null?w.f:n
return new C.ia(w.a,j,h,v,u,t,k,d,f,g,l,e,i,p)}}
C.an_.prototype={
a8(){return"FamilyTreeAccessRole."+this.b}}
C.le.prototype={
gar9(){var w=this.f
return new A.X(w,new C.bTQ(),A.U(w).k("X<1>")).gI(0)},
aj(){var w=this,v=w.f,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.bTP(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"code",w.c,"isPrivate",w.d,"collaboratorEmails",w.e,"members",v,"createdAt",w.r.al(),"visibleChildrenPerParent",w.w,"ownerEmail",w.x,"localRole",C.in8(w.y),"games",w.z],x.N,x.z)},
xA(d,e,f,g,h,i,j,k,l){var w=this,v=j==null?w.b:j,u=d==null?w.c:d,t=g==null?w.d:g,s=e==null?w.e:e,r=i==null?w.f:i,q=l==null?w.w:l,p=k==null?w.x:k,o=h==null?w.y:h,n=f==null?w.z:f
return new C.le(w.a,v,u,t,s,r,w.r,q,p,o,n)},
bfR(d,e){var w=null
return this.xA(w,w,w,d,e,w,w,w,w)},
cQw(d,e,f,g,h,i,j){return this.xA(d,e,null,f,g,h,i,j,null)},
aGR(d,e){var w=null
return this.xA(w,w,w,w,d,w,w,e,w)},
cQy(d,e,f,g,h,i,j,k){return this.xA(d,e,null,f,g,h,i,j,k)},
cOY(d){var w=null
return this.xA(w,w,w,w,w,w,w,d,w)},
cPm(d){var w=null
return this.xA(w,w,w,w,w,w,w,w,d)},
bft(d){var w=null
return this.xA(w,w,d,w,w,w,w,w,w)},
aGy(d){var w=null
return this.xA(w,w,w,w,w,d,w,w,w)},
cQ2(d,e,f){var w=null
return this.xA(w,d,w,w,e,w,w,f,w)},
cOL(d){var w=null
return this.xA(w,w,w,d,w,w,w,w,w)},
cPy(d,e){var w=null
return this.xA(d,w,w,w,w,w,e,w,w)}}
C.cHP.prototype={
a8(){return"WrapAlignment."+this.b}}
C.cHQ.prototype={
a8(){return"WrapCrossAlignment."+this.b}}
C.aJt.prototype={}
C.bbx.prototype={
ai(d){this.a=d.a
this.b=d.b},
cY(d){var w=new C.bbx()
w.a=this.a
w.b=this.b
return w},
v(d){return A.b5(this).v(0)+" first:"+this.a+" last:"+this.b}}
C.bbw.prototype={
gxq(){return!0},
gHd(){return this.z.b<this.b.length},
aX0(d){switch(0){case 0:return d.a.c}},
aWH(d){switch(0){case 0:return d.a.d}},
bWb(d,e){switch(0){case 0:return new A.hW(d,e)}},
bVz(d,e,f){var w=e-f
switch(0){case 0:return d?w:0}},
hr(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.b,b3=b2.length
if(b3===0||b1.z.a>=b3){b1.a=new A.j5(0,0,B.n.D(0,b5.a,b5.b),B.n.D(0,b5.c,b5.d))
return}w=A.Is(b4)
switch(0){case 0:v=b5.b
u=new A.lb(0,v,0,1/0)
t=w===B.Wk
break}s=A.a([],x.gZ)
r=A.S(x.gF,x.S)
for(b3=b1.z,q=B.d.fB(b2,b3.a),p=q.length,o=b1.f,n=b1.w,m=0,l=0,k=0,j=0,i=0,h=0;h<q.length;q.length===p||(0,A.H)(q),++h){g=q[h]
g.hr(b4,u,!0)
f=b1.aX0(g)
f.toString
e=b1.aWH(g)
e.toString
if(i>0&&k+o+f>v){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJt(k,j,i))
k=0
j=0
i=0}k+=f
if(i>0)k+=o
j=Math.max(j,e);++i
r.n(0,g,s.length)}if(i>0){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJt(k,j,i))}d=s.length
switch(0){case 0:q=b5.cp(new A.hW(m,l))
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
a8=b1.aX0(g)
e=b1.aWH(g)
e.toString
a9=b1.bVz(!0,j,e)
if(t){a8.toString
a6-=a8}e=b1.bWb(a6,a3+a9)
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
w.iJ()
v=A.dA()
u=r.a
v.en(u.a,u.b,0,1)
w.pI(0,v)
for(u=r.z,u=B.d.dj(r.b,u.a,u.b),t=u.length,s=0;s<u.length;u.length===t||(0,A.H)(u),++s)u[s].h7(d)
w.nO(0)},
HM(d,e){var w=this.z
w.a=e.a
w.b=e.b
w.a=e.b},
iJ(){return this.z}}
C.bzd.prototype={}
var z=a.updateTypes(["ax<~>()","P(ia)","~()","P(le)","P(nK)","a7<m,@>(le)","G(le,le)","G(ia,ia)","m(ia)","le(a7<@,@>)","P(lX)","nK(a7<@,@>)","a7<m,@>(nK)","P(v_)","v_()","G(ia)","ag<ia>()","P(zL)","a0W(a_)","m?(ia)","f0<m?>(ia)","ax<~>(lX)","P(rI)","a7<m,@>(ia)","ia(a7<@,@>)","G(lX,lX)","P(agF)","~(bh)","w(p1)","G(G,aaK)","P(qX<G>)","~(qX<G>)","Uw(a_)","P(N9)","P(uZ)","~(ia)","m(m)","WS(a_)","Uv(a_)","af5(a_)","a_M(a_)","ia(ia)","cS(bt<m,GV>)","cS(L8)","a0h(a_)","G?(ia)","ia()","P(L8)","C(ia)","~(II)","a0d(a_)","w(II,m,Z)","P(agy)","bt<m,ag<a7<m,@>>>(m,ag<nK>)","a0f(a_)","+count,id,name(G,m,m)(le)","m(le)","a1d(a_)","a1e(a_)","P(mi)","mi()","a_g(a_)","a31(a_)","a_R(a_)","a_Q(a_)","~(G)","~(m,lM?)","w(rI)","afm(a_)","~(lJ)","ax<~>([m?])","F(F,lX)","w(lX)","F(F,rI)","a7<m,@>(rI)","rI(a7<@,@>)","ag<lM>()","uZ()","m(Y)","lX(a7<@,@>)","cu(IH)","m(lX)","a7<m,@>(lX)","G(nK,nK)","le(a7<m,@>)","le(le)"])
C.fRe.prototype={
$1(d){return d.a+" "+d.b},
$S:125}
C.fRd.prototype={
bpc(d){var w=0,v=A.j(x.T),u,t=this,s,r,q,p,o
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a,r=null,q=0
case 3:if(!(q<2)){w=5
break}w=6
return A.b(A.qT(s,d,B.hR,"book",E.H7),$async$$1)
case 6:p=f
o=p.b
if(o!=null&&B.a.i(o).length!==0){u=o
w=1
break}r=p.a
case 4:++q
w=3
break
case 5:throw A.V(r!=null&&A.HH(r)?y.k:y.A)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$1(d){return this.bpc(d)},
$S:276}
C.fRf.prototype={
$1(d){return d.b},
$S:125}
C.h0H.prototype={
$1(d){var w=null
return A.eW(w,B.L,new H.QQ(this.a,this.b,w),w,w,0,B.a1z,w,B.dh,w,w,w)},
$S:44}
C.fDq.prototype={
$1(d){return d!=null},
$S:211}
C.fDr.prototype={
$1(d){var w
if(d!=null)w=Math.abs(d.a)<=1.5&&Math.abs(d.b)<=1.5
else w=!0
return w},
$S:211}
C.fDw.prototype={
$1(d){if(this.a)return new A.k(d.a*520,d.b*160)
return d},
$S:132}
C.fOM.prototype={
$4$bold$valueColor(d,e,f,g){var w=null,v=A.fb(d,w,w,w,A.ho(w,B.tN,w,w,w,w,w,w,w,B.dG,w,w,10.5,w,B.eD,w,!0,w,w,w,w),w),u=f?B.eD:B.uX
return new A.ow(D.bEu,A.aby(A.a([new A.h4(130,w,v),new A.zJ(1,B.HM,A.fb(e,w,w,w,A.ho(w,g==null?D.eIm:g,w,w,w,w,w,w,w,B.dG,w,w,11,w,u,w,!0,w,w,w,w),w))],x.h),B.yV,B.lP))},
$2(d,e){return this.$4$bold$valueColor(d,e,!1,null)},
$3$bold(d,e,f){return this.$4$bold$valueColor(d,e,f,null)},
$S:1971}
C.fOL.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Missed days",f=A.wb(999)
f=A.xM(A.mb(h,A.fb("Cashier",h,h,h,A.ho(h,D.AM,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),h,new A.lc(D.eIc,h,f,B.i7,h),h,h,D.bEW,h))
w=A.xM(A.fb("Debt receipt",h,h,h,A.ho(h,h,h,h,h,h,h,h,h,B.dG,h,h,22,h,B.eD,h,!0,h,h,h,h),h))
v=A.xM(A.fb(C.xs(new A.Y(Date.now(),0,!1),!0),h,h,h,D.acd,h))
u=A.wb(12)
t=i.b
s=B.a.i(t.b)
if(s.length===0)s="\u2014"
s=A.fb(s,h,h,h,A.ho(h,h,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,h,h,h,h),h)
r=A.fb("Person who owes",h,h,h,D.acd,h)
q=A.wb(10)
p=x.h
u=A.mb(h,A.zB(A.a([s,new A.h4(h,2,h),r,new A.h4(h,10,h),A.mb(h,A.zB(A.a([A.fb("Amount owed",h,h,h,D.acd,h),new A.h4(h,2,h),A.fb(A.BA(t.c),h,h,h,A.ho(h,D.AM,h,h,h,h,h,h,h,B.dG,h,h,20,h,B.eD,h,!0,h,h,h,h),h)],p),B.t7,B.lP),h,new A.lc(B.q2,h,q,B.i7,h),h,h,D.bEa,1/0)],p),B.t7,B.lP),h,new A.lc(E.aOR,h,u,B.i7,h),h,h,D.bG8,1/0)
q=new A.oe(D.eIg,0.9,B.l8)
r=A.wb(12)
s=i.c
o=s.$2("Original due",C.xs(t.r,!1))
n=s.$2("Current due",C.xs(t.f,!1))
m=i.d
l=new A.oe(m,1.1,B.l8)
k=A.wb(8)
j=i.a
k=A.a([o,n,new A.h4(h,6,h),A.mb(h,A.xM(A.fb(t.gaO1(),h,h,h,A.ho(h,m,h,h,h,h,h,h,h,B.dG,h,h,11,h,B.eD,h,!0,0.5,h,h,h),h)),h,new A.lc(h,new A.qh(l,l,l,l),k,B.i7,h),h,h,D.bF4,1/0),new A.h4(h,10,h),s.$4$bold$valueColor("Date paid",j.c,!0,j.b)],p)
if(t.x!=null&&i.e)k.push(s.$4$bold$valueColor(g,"None \u2014 paid on time",!0,D.AM))
else{o=i.f
n=o.length
if(n===0)k.push(s.$4$bold$valueColor(g,"None yet",!0,D.AM))
else{n=A.fb("Missed days ("+n+")",h,h,h,A.ho(h,B.tN,h,h,h,h,h,h,h,B.dG,h,h,10.5,h,B.eD,h,!0,h,h,h,h),h)
m=A.U(o).k("O<1,U5>")
o=A.A(new A.O(o,new C.fOK(),m),m.k("ak.E"))
B.d.u(k,A.a([new A.h4(h,4,h),n,new A.h4(h,6,h),new C.bbw(5,5,new C.bbx(),o)],p))}}o=B.a.i(t.y)
if(o.length!==0)B.d.u(k,A.a([new A.h4(h,8,h),s.$2("Notes",o)],p))
f=A.a([f,new A.h4(h,8,h),w,new A.h4(h,3,h),v,new A.h4(h,16,h),u,new A.h4(h,10,h),A.mb(h,A.zB(k,B.yV,B.lP),h,new A.lc(h,new A.qh(q,q,q,q),r,B.i7,h),h,h,B.an7,1/0)],p)
w=j.a
if(w!=null){v=new A.oe(B.Kn,1,B.l8)
B.d.u(f,A.a([new A.h4(h,16,h),A.fb("Debtor signature",h,h,h,A.ho(h,B.tN,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),new A.h4(h,6,h),A.mb(h,new A.IY(w,B.YR,h,h),h,new A.lc(h,new A.qh(v,v,v,v),A.wb(6),B.i7,h),82,h,B.Pk,1/0)],p))}f.push(new A.h4(h,18,h))
if(t.x!=null)w=i.e?"Payment was received on time.":"Payment was received after one or more missed days (shown in red)."
else w="This debt is still unpaid. Missed days appear in red when the due date has passed."
f.push(A.fb(w,h,h,h,D.fIH,h))
f.push(new A.h4(h,18,h))
f.push(A.xM(A.fb("NGMY.ORG",h,h,h,A.ho(h,D.AM,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,1.8,h,h,h),h)))
return f},
$S:417}
C.fOK.prototype={
$1(d){var w=null,v=new A.oe(D.Ko,0.7,B.l8),u=A.wb(999)
return A.mb(w,A.fb(C.xs(d,!1),w,w,w,A.ho(w,D.Ko,w,w,w,w,w,w,w,B.dG,w,w,9.5,w,B.eD,w,!0,w,w,w,w),w),w,new A.lc(w,new A.qh(v,v,v,v),u,B.i7,w),w,w,D.bKw,w)},
$S:1972}
C.c9I.prototype={
$1(d){var w=null,v=B.bA.j(0.08),u=A.p(999),t=A.M(B.bA.j(0.28),B.r,1)
return A.r(w,A.c(C.xs(d,!1),w,w,w,w,w,w,D.fPR,w,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,w,B.fh,w,w,w)},
$S:1973}
C.h1e.prototype={
$1(d){var w=null,v=A.aG(d,B.c3,x.w).w,u=A.p(26),t=A.aK(w,w,w,w,E.atS,w,w,w,new C.h1b(d),w,w,w,w,w,B.cy),s=this.a,r=this.b,q=B.c.j(0.28),p=x.p
return A.eW(w,B.L,new A.cU(new A.aZ(0,380,0,v.a.b*0.9),A.aI(!1,B.a4,!0,u,new A.C(B.a1l,A.x(A.a([new A.bJ(B.a9,w,w,t,w),new A.cZ(1,B.cc,A.cf(A.x(A.a([new A.dS(new C.b0C(r,w),s),B.Y,A.B(A.a([A.E(A.eh(B.zY,w,D.hgc,new C.h1c(s,r,d),A.dq(w,w,w,w,w,w,w,w,w,B.c,w,w,B.fm,w,new A.bc(A.p(14),B.a1),new A.az(q,1,B.r,-1),w,w,w,w)),1),B.aa,A.E(A.dp(B.a4C,w,D.hcJ,new C.h1d(r,d),A.br(B.b5,w,w,w,B.c,w,B.fm,w,new A.bc(A.p(14),B.a1),w,w,w)),1)],p),B.m,w,B.e,B.j,0,w,w)],p),B.m,w,B.e,B.O,0,B.p),B.t,w,B.y,w,w,w,w,w,B.ah),w)],p),B.m,w,B.e,B.O,0,B.p),w),B.f,B.aD,0,w,w,w,w,w,B.aj),w),w,w,0,B.aob,w,B.dh,w,w,w)},
$S:44}
C.h1b.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h1c.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:m=$.aU.aB$.x.h(0,t.a)
m=m==null?null:m.gbg()
x.az.a(m)
if(m==null){w=1
break}w=4
return A.b(m.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h7),$async$$0)
case 3:s=e
if(s==null){w=1
break}r=J.eO(B.dH.gaT(s))
m=t.b
q=B.a.i(m.b)
p=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
o=A.aE(q,p,"_")
if(o.length>32)o=B.a.aw(o,0,32)
w=5
return A.b(A.rD(r,"ngmy_cashier_receipt_"+(o.length===0?m.a:o)+".png"),$async$$0)
case 5:n=e
m=t.c
if(m.e!=null)m.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(n,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.h1d.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.fW7(u.a),$async$$0)
case 2:t=e
s=u.b
if(s.e!=null){s=s.L(x.q).f
s.T(A.b6(null,null,null,null,null,B.t,null,A.c(t?"Print dialog opened.":"Could not print receipt.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))}return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.h16.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.b
return A.eW(w,B.aD,A.x(A.a([new A.C(D.bFX,A.B(A.a([A.E(A.c(this.a,w,w,w,w,w,w,B.o9,w,w,w),1),A.aK(w,w,w,w,B.lL,w,w,w,new C.h14(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),w),new A.cZ(1,B.cc,new A.C(B.ew,A.bB(A.p(14),A.hb(t,B.A,w,w,B.cl,B.dP,!1,w,!1,w,w),B.ap),w),w),new A.C(B.P2,new A.a6(1/0,w,A.dp(B.nU,w,D.aZh,new C.h15(t,this.c,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w),w)],u),B.m,w,B.e,B.O,0,B.p),w,w,w,B.Pd,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:44}
C.h14.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h15.prototype={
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
C.h1i.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.a,s=this.b
return A.eW(w,B.aD,new A.C(D.bG4,A.x(A.a([A.B(A.a([D.bLH,A.aK(w,w,w,w,B.lL,w,w,w,new C.h1g(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),B.Q,new A.dS(A.bB(A.p(14),A.r(w,A.b4(w,w,w,new C.bdN(s.ax,w),B.aw),B.f,B.c,w,w,w,200,w,w,w,w,w,1/0),B.ap),t),B.ad,new A.a6(1/0,w,A.dp(B.nU,w,D.aZh,new C.h1h(t,s,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w)],u),B.m,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:44}
C.h1g.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h1h.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=$.aU.aB$.x.h(0,t.a)
n=n==null?null:n.gbg()
x.az.a(n)
if(n==null){w=1
break}w=4
return A.b(n.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h7),$async$$0)
case 3:s=e
if(s==null){w=1
break}n=t.b
r=B.a.i(n.b)
q=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
p=A.aE(r,q,"_")
if(p.length>32)p=B.a.aw(p,0,32)
r=J.eO(B.dH.gaT(s))
w=5
return A.b(A.rD(r,"ngmy_cashier_signature_"+(p.length===0?n.a:p)+".png"),$async$$0)
case 5:o=e
n=t.c
if(n.e!=null)n.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(o,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.fIv.prototype={
$1(d){return d.a===this.a},
$S:263}
C.dQh.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dQ2.prototype={
bon(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:q=u.b
p=q.c
p.toString
t=q.a.d.a?B.ei:B.c
s=u.a
w=2
return A.b(A.bW(t,null,new C.dQ5(s,q,e),p,!0,!0,!1,B.KK,!1,!1,x.N),$async$$2)
case 2:r=g
if(r!=null)d.$1(new C.dQ6(s,r))
return A.h(null,v)}})
return A.i($async$$2,v)},
$2(d,e){return this.bon(d,e)},
$S:1974}
C.dQ5.prototype={
$1(d){var w,v=null,u=this.c===B.xA,t=u?D.dzD:D.duV
u=u?"Male":"Female"
w=this.b
u=A.c("Choose "+u.toLowerCase()+" icon",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.aR:B.aD,v,v,v,v,v,v,v,v,15,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return A.bo(!0,new A.C(D.bGL,A.x(A.a([u,B.at,A.c("Default is already set \u2014 pick another if you want.",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.bt:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad,A.jh(!0,v,v,B.y,D.fzq,new C.dQ4(this.a,w,t,d),t.length,v,B.eg,B.ah,!0)],x.p),B.al,v,B.e,B.O,0,B.p),v),!0,!1,B.ae,!0,!0)},
$S:27}
C.dQ4.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.c[e],q=r===t.a.e,p=A.p(14)
if(q)w=B.cW.j(0.14)
else w=t.b.a.d.a?B.a_:B.aR
v=A.p(14)
if(q)u=B.cW
else u=(t.b.a.d.a?B.bt:B.br).j(0.16)
u=A.M(u,B.r,q?1.6:1)
return A.aM(!1,p,!0,A.r(B.A,C.b0B(r,26),B.f,s,s,new A.q(w,s,u,v,s,s,B.o),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,new C.dQ3(t.d,r),s,s,s,s,s,s,s)},
$S:199}
C.dQ3.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.dQ6.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dQ0.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:91}
C.dQ1.prototype={
$4(d,e,f,g){var w=this,v=null,u=x.X,t=A.cP(B.co,e,v)
return new A.df(e,!1,A.iz(B.A,A.at(A.aI(!1,B.a4,!0,v,new A.e5(new C.dQ_(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w),v),B.f,B.L,0,v,v,v,v,v,B.aj),v,v,v),v,new A.bk(t,new A.bp(0.96,1,u),u.k("bk<bP.T>"))),v)},
$S:34}
C.dQ_.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aG(d,B.c3,x.w).w,i=l.b,h=i.a.d.a,g=h?B.ei:B.c,f=A.p(14),e=A.M((h?B.bt:B.br).j(0.16),B.r,1)
h=l.c==null
w=h?"Add person":"Edit"
w=A.E(A.c(w,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aR:B.aD,k,k,k,k,k,k,k,k,16,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1)
v=A.p(8)
u=x.p
v=A.B(A.a([w,A.aM(!1,v,!0,new A.C(B.ex,A.W(B.cF,i.a.d.a?B.bt:B.br,k,k,k,20),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dPL(d),k,k,k,k,k,k,k)],u),B.m,k,B.e,B.j,0,k,k)
w=l.d
t=A.n(k,k,i.a.d.a?B.aR:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=i.aVV("Name")
r=l.a
q=r.d==null?k:new C.dPM(r,l.e,a0)
p=A.p(20)
o=i.a.d.a?B.bu:B.nw
n=A.M(B.cW.j(0.35),B.r,1)
m=r.d
t=A.aQ(k,B.M,h,k,!0,B.t,k,A.aR(),w,k,k,k,k,k,2,s.aGH(new A.C(B.eN,A.aM(!1,p,!0,A.r(B.A,C.b0B(m==null?"\ud83d\udc64":A.fPC(r.e,m),18),B.f,k,k,new A.q(o,k,n,k,k,k,B.a6),k,34,k,B.ct,k,k,k,34),k,!0,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k),k)),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.l4,k,B.ac3,k,k)
v=A.a([v,B.ad,t,B.Q,A.c("Gender (required)",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.ak,A.B(A.a([A.E(i.aWx("\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","Male",new C.dPN(r,a0),r.d===B.xA),1),B.aa,A.E(i.aWx("\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","Female",new C.dPS(r,a0),r.d===B.a8u),1)],u),B.m,k,B.e,B.j,0,k,k)],u)
if(r.d!=null)B.d.u(v,A.a([B.Q,new A.bJ(B.a5,k,k,A.iA(D.c1p,D.hez,new C.dPT(r,l.e,a0),A.fP(k,k,k,k,k,k,k,k,k,k,k,B.cW,k,k,k,k,k,k,k,k,k,k,k,k,k,B.cy)),k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aR:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=A.a([new A.zN(A.af("[0-9.]",!0,!1,!1,!1),!0,"")],x.aS)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.f,k,k,k,k,k,2,i.aVW("Amount","$ "),B.y,!0,k,!0,k,!1,k,B.am,k,k,s,k,k,B.eK,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.Y)
t=i.a.d.a
s=t?B.a_:B.aR
q=A.p(10)
p=A.p(10)
o=A.p(10)
n=A.M((t?B.bt:B.br).j(0.22),B.r,1)
t=A.c("Pay by",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
m=C.xs(r.a,!1)
v.push(A.aI(!1,B.a4,!0,q,A.aM(!1,p,!0,A.r(k,A.B(A.a([A.E(A.x(A.a([t,B.bD,A.c(m,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aR:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],u),B.B,k,B.e,B.j,0,B.p),1),D.bZ6],u),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,n,o,k,k,B.o),k,k,k,k,B.bg,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dPU(r,d,a0),k,k,k,k,k,k,k),B.f,s,0,k,k,k,k,k,B.aj))
if(!h)B.d.u(v,A.a([B.Q,A.c("Extending keeps missed days already counted.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aR:B.aD,k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.r,k,k,k,k,k,2,i.aVV("Note (optional)"),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,2,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.ad)
v.push(A.c("Optional verification",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aR:B.aD,k,k,k,k,k,k,k,k,12.5,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(A.c("ID photo, selfie, and signature from the person who owes you \u2014 all optional.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(i.b45(r.b.length!==0,B.nM,new C.dPV(r,i,a0),new C.dPW(r,a0),"Upload from gallery","ID photo"))
v.push(i.b45(r.c.length!==0,D.bSh,new C.dPX(r,i,d,a0),new C.dPY(r,a0),"Camera or gallery","Selfie"))
v.push(B.Q)
t=l.w
v.push(new AA.a9s("Signature (optional)",t,new C.dPZ(a0),new C.dPO(a0,t),new C.dPP(d,t,a0),k))
v.push(B.ay)
i=i.a.d.a
t=i?B.bt:B.br
s=(i?B.bt:B.br).j(0.28)
s=A.E(A.ec(E.aZb,new C.dPQ(d),A.dq(k,k,k,k,k,k,k,k,k,t,k,k,B.te,k,new A.bc(A.p(10),B.a1),new A.az(s,1,B.r,-1),k,k,k,k)),1)
t=A.br(B.cW,k,k,k,B.c,k,B.te,k,new A.bc(A.p(10),B.a1),k,k,k)
v.push(A.B(A.a([s,B.aa,A.E(A.bS(A.c(h?"Save":"Update",k,k,k,k,k,k,B.vX,k,k,k),k,new C.dPR(r,w,d),t),1)],u),B.m,k,B.e,B.j,0,k,k))
return A.r(k,A.cf(A.x(v,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.f,k,new A.aZ(0,1/0,0,j.a.b*0.88),new A.q(g,k,e,f,k,k,B.o),k,k,k,B.ti,B.jz,k,k,360)},
$S:167}
C.dPL.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPM.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dPN.prototype={
$0(){return this.b.$1(new C.dPK(this.a))},
$S:0}
C.dPK.prototype={
$0(){var w=this.a
w.d=B.xA
w.e="\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dPS.prototype={
$0(){return this.b.$1(new C.dPJ(this.a))},
$S:0}
C.dPJ.prototype={
$0(){var w=this.a
w.d=B.a8u
w.e="\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dPT.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dPU.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(A.zp(null,u.b,A.cb(2020,1,1,0,0,0,0,0),null,s,A.cb(2100,1,1,0,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)u.c.$1(new C.dPI(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPI.prototype={
$0(){var w=this.b
return this.a.a=A.cb(w.gcu(),w.gcs(),w.gcN(),0,0,0,0,0)},
$S:0}
C.dPV.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.QO(!1),$async$$0)
case 2:t=e
if(t!=null)u.c.$1(new C.dPH(u.a,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPH.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dPW.prototype={
$0(){return this.b.$1(new C.dPG(this.a))},
$S:0}
C.dPG.prototype={
$0(){return this.a.b=""},
$S:0}
C.dPX.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.b
q=r.a.d.a?B.ei:B.c
w=3
return A.b(A.bW(q,null,new C.dPE(),t.c,!0,!0,!1,null,!1,!1,x.N),$async$$0)
case 3:p=e
if(p==null){w=1
break}w=4
return A.b(r.QO(p==="camera"),$async$$0)
case 4:s=e
if(s!=null)t.d.$1(new C.dPF(t.a,s))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPE.prototype={
$1(d){var w=null
return A.bo(!0,A.x(A.a([A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.atq,w,w,w,w,new C.dPy(d),!1,w,w,w,w,w,w,w,D.h56,w,w,w),A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.ato,w,w,w,w,new C.dPz(d),!1,w,w,w,w,w,w,w,D.hbK,w,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),!0,!1,B.ae,!0,!0)},
$S:27}
C.dPy.prototype={
$0(){A.a8(this.a,!1).P("camera")
return null},
$S:0}
C.dPz.prototype={
$0(){A.a8(this.a,!1).P("gallery")
return null},
$S:0}
C.dPF.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dPY.prototype={
$0(){return this.b.$1(new C.dPD(this.a))},
$S:0}
C.dPD.prototype={
$0(){return this.a.c=""},
$S:0}
C.dPZ.prototype={
$0(){return this.a.$1(new C.dPC())},
$S:0}
C.dPC.prototype={
$0(){},
$S:0}
C.dPO.prototype={
$0(){return this.a.$1(new C.dPB(this.b))},
$S:0}
C.dPB.prototype={
$0(){return B.d.a6(this.a)},
$S:0}
C.dPP.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(A.ajx(u.a,null,null,new C.dPA(u.c,t),t,"Debtor signature"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPA.prototype={
$4(d,e,f,g){this.a.$1(new C.dPx(this.b,d))},
$S:405}
C.dPx.prototype={
$0(){var w=this.a
B.d.a6(w)
B.d.u(w,this.b)},
$S:0}
C.dPQ.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPR.prototype={
$0(){var w=this
if(B.a.i(w.b.a.a).length===0){w.c.L(x.q).f.T(D.fEw)
return}if(w.a.d==null){w.c.L(x.q).f.T(D.fBp)
return}A.a8(w.c,!1).P(!0)},
$S:0}
C.dQk.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:91}
C.dQl.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=null,q=this.a,p=q.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bt:B.br).j(0.16),B.r,1)
p=A.c("Mark paid?",r,r,r,r,r,r,A.n(r,r,q.a.d.a?B.aR:B.aD,r,r,r,r,r,r,r,r,16,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=this.b
v=w.b
u=A.BA(w.c)
v=A.c(v+" \xb7 "+u,r,r,r,r,r,r,A.n(r,r,q.a.d.a?B.bt:B.br,r,r,r,r,r,r,r,r,13,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
u=w.Ap(r).length
u=A.c("Missed days: "+u,r,r,r,r,r,r,A.n(r,r,w.Ap(r).length>0?B.bA:B.cW,r,r,r,r,r,r,r,r,12,r,r,B.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
q=q.a.d.a
w=q?B.bt:B.br
t=(q?B.bt:B.br).j(0.28)
s=x.p
return new A.df(e,!1,A.at(A.aI(!1,B.a4,!0,r,A.r(r,A.x(A.a([p,B.Q,v,u,B.ay,A.B(A.a([A.E(A.ec(B.qe,new C.dQi(d),A.dq(r,r,r,r,r,r,r,r,r,w,r,r,B.jx,r,new A.bc(A.p(10),B.a1),new A.az(t,1,B.r,-1),r,r,r,r)),1),B.aa,A.E(A.bS(D.hca,r,new C.dQj(d),A.br(B.cW,r,r,r,B.c,r,B.jx,r,new A.bc(A.p(10),B.a1),r,r,r)),1)],s),B.m,r,B.e,B.j,0,r,r)],s),B.al,r,B.e,B.O,0,B.p),B.f,r,r,new A.q(o,r,m,n,r,r,B.o),r,r,r,B.z9,B.Ho,r,r,300),B.f,B.L,0,r,r,r,r,r,B.aj),r,r,r),r)},
$S:34}
C.dQi.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dQj.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dQe.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=new C.dQf(r),p=r.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bt:B.br).j(0.14),B.r,1),l=this.b,k=l.b
p=x.p
k=A.B(A.a([A.E(A.c(k,s,1,B.a2,s,s,s,A.n(s,s,r.a.d.a?B.aR:B.aD,s,s,s,s,s,s,s,s,14,s,s,B.F,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1),A.c(A.BA(l.c),s,s,s,s,s,s,D.fRn,s,s,s)],p),B.m,s,B.e,B.j,0,s,s)
w=A.kk((r.a.d.a?B.bt:B.br).j(0.12),s,1,s,s,s)
v=q.$3$icon$label$onTap(B.a3w,"View receipt",new C.dQ7(r,d,l))
u=l.x!=null
t=u?B.pN:B.r1
u=u?"Mark unpaid":"Mark paid"
p=A.a([new A.C(D.bG1,k,s),w,v,q.$3$icon$label$onTap(t,u,new C.dQ8(r,d,l)),q.$3$icon$label$onTap(B.Da,"Edit",new C.dQ9(r,d,l))],p)
if(B.a.i(l.as).length!==0)p.push(q.$3$icon$label$onTap(B.nM,"View / download ID",new C.dQa(r,d,l)))
if(B.a.i(l.at).length!==0)p.push(q.$3$icon$label$onTap(D.bSg,"View / download selfie",new C.dQb(r,d,l)))
if(l.gaIu())p.push(q.$3$icon$label$onTap(B.a4s,"View / download signature",new C.dQc(r,d,l)))
p.push(q.$4$color$icon$label$onTap(B.bA,B.ey,"Delete",new C.dQd(r,d,l)))
p.push(B.at)
return A.bo(!0,new A.C(B.tg,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,s,new A.q(o,s,m,n,s,s,B.o),s,s,s,s,s,s,s,s),s),!0,!1,B.ae,!0,!0)},
$S:27}
C.dQf.prototype={
$4$color$icon$label$onTap(d,e,f,g){var w,v=null
if(d==null)w=this.a.a.d.a?B.aR:B.aD
else w=d
return A.aM(!1,v,!0,new A.C(B.fn,A.B(A.a([A.W(e,w,v,v,v,20),B.bc,A.c(f,v,v,v,v,v,v,A.n(v,v,w,v,v,v,v,v,v,v,v,14,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],x.p),B.m,v,B.e,B.j,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,g,v,v,v,v,v,v,v)},
$3$icon$label$onTap(d,e,f){return this.$4$color$icon$label$onTap(null,d,e,f)},
$S:1975}
C.dQ7.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h1a(w,this.c)},
$S:0}
C.dQ8.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Tp(this.c)},
$S:0}
C.dQ9.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Es(this.c)},
$S:0}
C.dQa.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bHb(w,v.as,"ngmy_cashier_id_"+v.a+".jpg","ID photo \xb7 "+u)},
$S:0}
C.dQb.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bHb(w,v.at,"ngmy_cashier_selfie_"+v.a+".jpg","Selfie \xb7 "+u)},
$S:0}
C.dQc.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h1f(w,this.c)},
$S:0}
C.dQd.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.QN(0,this.c)},
$S:0}
C.dQm.prototype={
$1(d){return d.x==null},
$S:263}
C.dQn.prototype={
$1(d){return d.x!=null},
$S:263}
C.dQo.prototype={
$2(d,e){return d+e.c},
$S:1976}
C.dQp.prototype={
$0(){return this.a.bEf()},
$S:0}
C.dQg.prototype={
$0(){return this.a.ah_(this.b)},
$S:0}
C.fJf.prototype={
$1(d){return d.a===this.a},
$S:z+34}
C.fJg.prototype={
$0(){return B.d.gH(D.a5I)},
$S:z+77}
C.diF.prototype={
$0(){var w=this.a
return w.l(new C.diD(w,this.b))},
$S:0}
C.diD.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.diE.prototype={
$0(){},
$S:0}
C.diG.prototype={
$0(){var w=this.a.gc2q()
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.fMb.prototype={
$1(d){return C.hpn(A.a4(d,x.N,x.z))},
$S:z+11}
C.fMc.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.fMd.prototype={
$2(d,e){var w=A.co(d.a,null),v=A.co(e.a,null)
if(w!=null&&v!=null)return B.n.aQ(w,v)
return d.d.aQ(0,e.d)},
$S:z+83}
C.h_K.prototype={
$1(d){return d.aj()},
$S:z+12}
C.h87.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.fIm.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.bSx.prototype={
$2(d,e){var w=this.a.h(0,d),v=w==null?null:B.a.i(J.l(w)).toLowerCase()
return v!=null&&J.er(e,v)?v:null},
$S:1977}
C.h0l.prototype={
$1(d){var w=this
return new C.a0f(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+54}
C.djo.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.djn(w,d))},
$S:z+80}
C.djn.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djc.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=v.e=!1
if(J.cM(u)?v.r>=J.aa(v.d):w)v.r=J.aa(v.d)-1},
$S:0}
C.dj9.prototype={
$0(){var w=this.a
w.r=this.b-1
w.w=w.x
w.x=!1},
$S:0}
C.diH.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.diI.prototype={
$0(){var w=this.a
w.r=this.b
w.x=w.w=!0},
$S:0}
C.djd.prototype={
$0(){return this.a.w=!1},
$S:0}
C.diQ.prototype={
$1(d){var w=null,v=A.Q(d).ax.a===B.H,u=v?B.ei:B.c,t=A.c("Remove this page?",w,w,w,w,w,w,A.n(w,w,v?B.aR:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),s=A.c("\u201c"+this.a.b+"\u201d will be deleted from this device.",w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.diO(d),w,w),A.bS(B.xX,w,new C.diP(d),A.br(B.nq,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,w,u,s,w,w,w,w,t,w)},
$S:18}
C.diO.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.diP.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.diR.prototype={
$0(){var w=this.a
w.w=!1
w.r=B.n.D(w.r-1,-1,999)},
$S:0}
C.dja.prototype={
$1(d){return d.a===this.a.y.a},
$S:z+13}
C.djb.prototype={
$0(){return B.d.gH(D.Aa)},
$S:z+14}
C.diM.prototype={
$1(d){var w=this.a,v=w.y,u=w.gxh(0),t=J.aa(w.d)
w=J.aa(w.d)===1?"page":"pages"
return new C.Uv(v.Q,u,"Family Book \xb7 "+t+" "+w,null)},
$S:z+38}
C.diN.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diS.prototype={
$1(d){var w=this.a,v=w.y,u=B.a.i(w.a.r)
if(u.length===0)u="Our Family Book"
return new C.a_M(v,u,J.aa(w.d),null)},
$S:z+40}
C.diT.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djm.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f
q===$&&A.d()
if(e===0)w=A.ay(s,new C.a_q(r.y,r.gxh(0),J.aa(r.d),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.djk(r),s,s,s,s,s,s,!1,B.a3)
else{w=e-1
v=J.t(r.d,w)
J.aa(r.d)
w=w===r.r&&r.w&&r.a.f
u=r.z
u===$&&A.d()
t=r.Q
t===$&&A.d()
t=new C.bda(v,e,w,u,t,r.gbUJ(),C.hFZ(r.y.Q),r.gxh(0),s)
w=t}return A.c9(q,new C.djl(r,e),new A.C(B.a1F,w,s))},
$S:1978}
C.djl.prototype={
$2(d,e){var w,v,u=this.a,t=u.f
t===$&&A.d()
t=t.f
if(t.length!==0&&B.d.gd_(t).ay){t=this.b
u=x.cy.a(B.d.gd_(u.f.f)).gvO(0)
w=t-(u==null?t:u)}else w=0
v=B.h.D(w,-1,0)
u=A.dA()
t=u.a
t.$flags&2&&A.aj(t)
t[11]=0.0013
u.fX(v*3.141592653589793*0.5)
return A.fQ(B.a5,A.d1(e,B.h.D(1+v*0.5,0,1)),null,u,!0)},
$S:48}
C.djk.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJH(B.qL,B.iz)},
$S:0}
C.dj5.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.dj6.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dj7.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dj4.prototype={
$3(d,e,f){return this.a.c1G(e==="family-book")},
$S:1979}
C.dj2.prototype={
$0(){var w=this.a
return w.l(new C.dj1(w))},
$S:0}
C.dj1.prototype={
$0(){return this.a.w=!0},
$S:0}
C.dj3.prototype={
$0(){var w=this.a.c
w.toString
A.a8(w,!1).P(null)
return null},
$S:0}
C.diJ.prototype={
$1(d){var w,v,u=null,t=A.p(26),s=E.kk.j(0.5),r=x.p,q=A.a([D.h3G,B.ad],r),p=this.a
if(B.a.i(p.a.x).length!==0){w=J.ca(p.d)?"Write this book":"Write a new book"
q.push(p.a_p(d,B.e7,w,J.ca(p.d)?"Choose English or Swahili, then describe the book":"A brand new book for your shelf. Choose English or Swahili, then describe it","write"))}if(p.a.f)q.push(p.a_p(d,I.ard,"Fix or change something","Correct a word, rewrite a page, add to it, or redesign the cover","fix"))
if(J.cM(p.d)){r=A.a([],r)
w=this.b
v=w==="en"
if(v)r.push(new A.C(B.cw,A.c("Your book is in English.",u,u,u,u,u,u,A.n(u,u,D.kM.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
w=w==="sw"
if(w)r.push(new A.C(B.cw,A.c("Your book is in Swahili.",u,u,u,u,u,u,A.n(u,u,D.kM.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
if(w)r.push(p.a_p(d,O.asn,"Make my Swahili sound natural","A native-speaker editor rewrites every page so it reads like real Swahili","polish"))
if(!w)r.push(p.a_p(d,B.oI,"Translate my book to Swahili","Every page, from English into Kiswahili","sw"))
if(!v)r.push(p.a_p(d,B.oI,"Translate my book to English","Every page, from Swahili into English","en"))
B.d.u(q,r)}return A.eW(u,E.Ck,A.bo(!0,new A.C(B.wS,A.x(q,B.B,u,B.e,B.O,0,B.p),u),!0,!1,B.ae,!0,!0),u,u,u,B.Pg,u,B.dh,u,new A.bc(t,new A.az(s,1.4,B.r,-1)),u)},
$S:44}
C.dj8.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.diW.prototype={
$1(d){var w=this.a,v=w.r>=0&&J.cM(w.d)
return new C.a0h(v,J.cM(w.d),w.r+1,null)},
$S:z+44}
C.diX.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Ck,new A.jk(this.a,new C.diV(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:310}
C.diV.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.abI,Z.vP,A.E(A.c(e,w,w,w,w,w,w,B.jN,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:521}
C.diY.prototype={
$0(){return this.a.a=!1},
$S:51}
C.diZ.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:193}
C.dj_.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dj0.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.a
w=2
return A.b(C.BG(r.c,r.d,u.b),$async$$0)
case 2:r=s.a
t=u.c
w=3
return A.b(C.T7(r.c,r.d,t),$async$$0)
case 3:if(s.c!=null)s.l(new C.diU(s,t))
w=4
return A.b(s.ln(),$async$$0)
case 4:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.diU.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.djf.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Ck,new A.jk(this.a,new C.dje(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:310}
C.dje.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.abI,Z.vP,A.E(A.c(e,w,w,w,w,w,w,B.jN,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:521}
C.djg.prototype={
$0(){return this.a.a=!1},
$S:51}
C.djh.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:193}
C.dji.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:193}
C.djj.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(C.BG(s.c,s.d,u.b),$async$$0)
case 2:w=3
return A.b(t.ln(),$async$$0)
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.diK.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.blg(B.qL,A9.OU)},
$S:0}
C.diL.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJH(B.qL,A9.OU)},
$S:0}
C.dla.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dlb.prototype={
$1(d){var w=this.a
return w.l(new C.dl9(w))},
$S:8}
C.dl9.prototype={
$0(){return this.a.e="page"},
$S:0}
C.dlc.prototype={
$1(d){var w=this.a
return w.l(new C.dl8(w))},
$S:8}
C.dl8.prototype={
$0(){return this.a.e="book"},
$S:0}
C.dld.prototype={
$1(d){var w=this.a
return w.l(new C.dl7(w))},
$S:8}
C.dl7.prototype={
$0(){return this.a.e="cover"},
$S:0}
C.dle.prototype={
$0(){var w=this.a
return w.l(new C.dl6(w,this.b))},
$S:0}
C.dl6.prototype={
$0(){var w=this.b
this.a.d.sb7(0,w)
return w},
$S:0}
C.dlf.prototype={
$0(){var w=this.a,v=B.a.i(w.d.a.a)
if(v.length===0)return
w=w.ga3t()
A.a8(this.b,!1).P(new A.bs_(w,v))},
$S:0}
C.djD.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.djC.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d,t=this.b.a
t=t==="main"?u:u+"~"+t
return new C.a0d(v,t,u,w.e,w.f,w.r,w.w,null)},
$S:z+50}
C.djH.prototype={
$1(d){return d.a===this.a},
$S:z+52}
C.djG.prototype={
$1(d){var w,v=null,u=this.b,t=this.a.bbj(u)
u=u.c
w=u===1?"page":"pages"
w=A.c("\u201c"+t+"\u201d and its "+u+" "+w+" will be deleted from this device.",v,v,v,v,v,v,B.hV,v,v,v)
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.djE(d),v,v),A.bS(B.xX,v,new C.djF(d),A.br(B.nq,v,v,v,v,v,v,v,v,v,v,v))],x.p),v,v,E.Ck,w,v,v,v,v,D.h2s,v)},
$S:18}
C.djE.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.djF.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.djI.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.djJ.prototype={
$2(d,e){var w,v,u,t=null,s=(e.b-32-14)/2,r=A.a([],x.p)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)r.push(new A.a6(s,t,w[u],t))
return A.cf(A.bY(B.bE,r,B.bp,t,18,14),B.t,t,B.y,t,t,D.bH1,t,t,B.ah)},
$S:290}
C.djB.prototype={
$0(){return this.a.RD(0,this.b)},
$S:0}
C.djA.prototype={
$0(){return this.a.R1(0,this.b)},
$S:0}
C.cQQ.prototype={
$1(d){return d.a===this.a.c.a},
$S:z+13}
C.cQR.prototype={
$0(){return B.d.gH(D.Aa)},
$S:z+14}
C.cQS.prototype={
$4(d,e,f,g){var w=null,v=A.p(e)
return A.bT(0,new A.C(d,new A.bQ(new A.q(w,w,A.M(this.a.j(f),B.r,g),v,w,w,B.o),B.bl,w,w),w),0,0,0)},
$S:1981}
C.d9T.prototype={
$1(d){return this.a.l(new C.d9S(this.b,this.c))},
$S:8}
C.d9S.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.dah.prototype={
$1(d){return this.a.l(new C.da4())},
$S:2}
C.da4.prototype={
$0(){},
$S:0}
C.dai.prototype={
$1(d){return this.a.l(new C.da3())},
$S:2}
C.da3.prototype={
$0(){},
$S:0}
C.daj.prototype={
$0(){var w=this.a
return w.l(new C.da2(w,this.b))},
$S:0}
C.da2.prototype={
$0(){var w=this.a
return w.d=w.goR().GQ(this.b.a)},
$S:0}
C.dak.prototype={
$0(){var w=this.a
return w.l(new C.da1(w,this.b))},
$S:0}
C.da1.prototype={
$0(){var w=this.a
return w.d=w.goR().cOh(this.b)},
$S:0}
C.dal.prototype={
$1(d){return this.a.l(new C.da0())},
$S:2}
C.da0.prototype={
$0(){},
$S:0}
C.dam.prototype={
$0(){var w=this.a
return w.l(new C.da_(w,this.b))},
$S:0}
C.da_.prototype={
$0(){var w=this.a
return w.d=w.goR().cOm(this.b.a)},
$S:0}
C.dan.prototype={
$1(d){var w=this.a
return w.l(new C.dac(w,d))},
$S:6}
C.dac.prototype={
$0(){var w=this.a
return w.d=w.goR().cPg(this.b)},
$S:0}
C.dao.prototype={
$1(d){var w=this.a
return w.d=w.goR().aGC(d)},
$S:2}
C.dap.prototype={
$1(d){var w=this.a
return w.d=w.goR().cOp(d)},
$S:2}
C.dar.prototype={
$1(d){var w=this.a
return w.d=w.goR().cPe(d)},
$S:2}
C.das.prototype={
$1(d){var w=this.a
return w.l(new C.dab(w,d))},
$S:8}
C.dab.prototype={
$0(){var w=this.a
return w.d=w.goR().cP5(this.b)},
$S:0}
C.dat.prototype={
$0(){var w=this.a,v=w.goR(),u=B.a.i(w.gxh(0).a.a),t=B.a.i(w.gaDK().a.a)
u=v.bg0(B.a.i(w.gatu().a.a),t,u)
A.a8(this.b,!1).P(u)
return null},
$S:0}
C.bSH.prototype={
$1(d){this.a.f.sp(0,d.a/1e6)},
$S:7}
C.bSB.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bSA(w,d))},
$S:12}
C.bSA.prototype={
$0(){var w=this.a,v=w.db.length,u=Math.min(v,w.dx+2)
w.dx=u
if(u>=v){w.r.c=!1
this.b.a5(0)}},
$S:0}
C.bSK.prototype={
$0(){var w=this.a
w.dx=w.db.length
w.r.c=!1},
$S:0}
C.bSC.prototype={
$0(){var w=this.a
w.Q=D.b3K
w.aey(1)
w.r.x=null},
$S:0}
C.bSD.prototype={
$0(){var w,v,u=this.a
if(u.c==null||u.Q!==D.b3K)return
w=new A.e6()
w.d0(u.as*13+u.a.e)
v=u.r
v.Q=3+w.aL(3)
v.z=D.d84[w.aL(6)]
v.as=u.f.a+2.6},
$S:0}
C.bSG.prototype={
$0(){var w=this.a
w.Q=D.aej
w.aey(2)
w.r.z=null},
$S:0}
C.bSF.prototype={
$0(){var w,v,u=this,t=u.a,s=t.fr=u.c
t.Q=D.hWY
t.aey(3)
w=t.r
w.d=s
w.x="I say: "+t.gDm()[t.as].b[u.b]
t=t.f
w.y=t.a+2.2
v=u.d
w.Q=3+v.aL(3)
w.z=s?D.dfj[v.aL(4)]:D.dCp[v.aL(3)]
w.as=t.a+2.8},
$S:0}
C.bSI.prototype={
$0(){var w=this.a
w.Q=D.b3L
w.CW=this.b
w.cy=1
w.aey(4)
w.r.f=w.f.a+5},
$S:0}
C.bSJ.prototype={
$0(){},
$S:0}
C.bSE.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSy.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bSz.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bUd.prototype={
$0(){var w=this
return w.a.RV(w.b,0,w.c,w.d)},
$S:0}
C.bUe.prototype={
$0(){var w=this
return w.a.RV(w.b,3,w.c,w.d)},
$S:0}
C.bUf.prototype={
$0(){var w=this
return w.a.RV(w.b,1,w.c,w.d)},
$S:0}
C.bUg.prototype={
$0(){var w=this
return w.a.bU9(w.b,w.c,w.d)},
$S:0}
C.bUh.prototype={
$0(){var w=this
return w.a.RV(w.b,4,w.c,w.d)},
$S:0}
C.bUi.prototype={
$0(){var w=this
return w.a.RV(w.b,2,w.c,w.d)},
$S:0}
C.bUj.prototype={
$0(){var w=this
return w.a.RV(w.b,5,w.c,w.d)},
$S:0}
C.bUk.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:504}
C.bUc.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=D.a6V[d],p=q.a.X(0,new A.k(0,-q.b*1.2*124)),o=A.ha(r,B.cM,r,3,r,A.cY(r,r,r,r,r,r,r,r,r,D.fIm,e),B.a8,B.cg,r,B.e5,B.ci)
o.nJ(130)
w=o.b.a.c
w=p.av(0,new A.k(0,w.gb2(w)/2+8))
v=o.b
u=v.c
v=v.a.c
t=A.bv(A.bX(w,v.gb2(v)+12,u+18),B.i5)
u=this.a
v=t.eO(B.dU)
w=$.T()
s=A.L()
s.r=B.dK.gp(0)
u.ap(v,s)
s=A.L()
s.r=D.qD.gp(0)
u.ap(t,s)
w=new A.aH(w.r,B.ai,r,r,A.a([],x.v))
s=p.a
v=t.d-1
w.E(new A.b0(s-5,v))
w.E(new A.aq(s+1,p.b+1))
w.E(new A.aq(s+6,v))
w.E(new A.by())
v=A.L()
v.r=D.qD.gp(0)
u.ae(w,v)
o.a2(u,new A.k(t.a+9,t.b+6))},
$S:776}
C.bSY.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.bSZ.prototype={
$2(d,e){var w=this.a,v=B.n.aQ(w.and(d),w.and(e))
if(v!==0)return v
return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.fw3.prototype={
$1(d){return d!==this.a&&B.a.i(d).length!==0},
$S:3}
C.h7Y.prototype={
$2(d,e){if(e!=null)J.bR(this.a.bX(0,d,new C.h7Z()),e)},
$S:z+66}
C.h7Z.prototype={
$0(){return A.a([],x.J)},
$S:z+76}
C.h8_.prototype={
$1(d){return d!==this.a},
$S:3}
C.h80.prototype={
$1(d){var w=d.a,v=this.a
return w!==v.a&&w!==this.b.a&&d.c===v.c},
$S:z+1}
C.h81.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h7X(this.c,d))},
$S:3}
C.h7X.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.h82.prototype={
$1(d){return d!==this.a},
$S:3}
C.h83.prototype={
$1(d){return d!==this.a},
$S:3}
C.h84.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h7W(this.c,d))},
$S:3}
C.h7W.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.fJR.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return J.aa(w)>this.a.a},
$S:3}
C.fZF.prototype={
$1(d){return d.Q},
$S:z+15}
C.fZG.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.fFA.prototype={
$1(d){return this.a>=d.c},
$S:z+17}
C.fN7.prototype={
$1(d){return d.c>this.a},
$S:z+17}
C.bNH.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.h8o.prototype={
$2(d,e){return B.n.aQ(C.hBH(d),C.hBH(e))},
$S:206}
C.h8p.prototype={
$1(d){return d!==this.a},
$S:3}
C.h_g.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.bLO.prototype={
$0(){var w=this.a
w.ch=!0
w.b9A()},
$S:0}
C.bLJ.prototype={
$0(){},
$S:0}
C.bLP.prototype={
$1(d){return d.f<=0},
$S:z+26}
C.bLH.prototype={
$0(){},
$S:0}
C.bLI.prototype={
$0(){},
$S:0}
C.bLN.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([A.bT(0,A.b4(u,u,u,new C.bdP(t,u),B.aw),0,0,0)],x.p)
if(t.dy.length!==0&&t.dx<t.fr){w=B.w.j(0.7)
v=A.p(14)
s.push(A.ao(u,A.r(u,A.c(t.dy,u,u,u,u,u,u,D.fQ2,B.K,u,u),B.f,u,u,new A.q(w,u,u,v,u,u,B.o),u,u,u,u,B.bX,u,u,u),u,u,14,14,6,u))}return A.ay(B.c_,new A.an(B.a0,u,B.ac,B.t,s,u),B.y,!1,u,u,u,u,u,u,u,new C.bLK(t,e),u,u,u,u,u,u,u,new C.bLL(t,e),u,u,u,u,u,u,u,u,u,new C.bLM(t,e),u,u,u,u,!1,B.a3)},
$S:35}
C.bLK.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bLM.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:23}
C.bLL.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bLG.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.crR.prototype={
$0(){var w=this,v=w.a
v.ax=w.b
v.at=w.c.a+" is not a child of "+w.d+". Try someone else."},
$S:0}
C.crS.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.crQ(w))},
$S:0}
C.crQ.prototype={
$0(){return this.a.ax=-1},
$S:0}
C.crT.prototype={
$0(){var w=this,v=w.a
v.gj7()[w.b]=w.c
v.at=w.d.a+" is a child of "+w.e+". The branch grows!"},
$S:0}
C.crU.prototype={
$2(d,e){return d+e.c.length},
$S:z+29}
C.crV.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.crW.prototype={
$0(){},
$S:0}
C.crX.prototype={
$0(){var w=this.a
w.z=w.XX(++w.e)
w.Q=A.c8(w.gkV()[w.e].c.length,-1,!1,x.S)
w.y=0
w.at=""},
$S:0}
C.crN.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.crO.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=a3.b,h=a3.d,g=this.a,f=g.gj7().length,e=i/2,d=new C.crP(i,f,h),a0=g.as,a1=A.a0(a0).k("ba<2>")
a0=A.A(new A.ba(a0,a1),a1.k("K.E"))
a0=A.bT(0,A.c9(new A.hR(a0),new C.crI(g,new A.k(e,56),f,d),j),0,0,0)
a1=this.b
w=g.gj7().length!==0&&!B.d.q(g.gj7(),-1)
v=x.p
e=A.a([a0,A.ao(j,new C.R9(a1.b,a1.a,76,w,j),j,j,e-50,j,4,j)],v)
for(a0=x.W,a1=x.dN,u=0;u<f;++u)e.push(new A.cS(d.$1(u).a-44,d.$1(u).b-48,j,j,j,j,new U.Ni(new C.crJ(g,u),new C.crK(g,u),new C.crL(g,u),j,j,new A.b8("slot-"+u,a0),a1),j))
a1=g.at
if(a1.length!==0)e.push(A.ao(j,A.c(a1,j,j,j,j,j,j,A.n(j,j,B.a.q(a1,"not a child")?B.iE:B.be,j,j,j,j,j,j,j,j,13,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),B.K,j,j),j,j,0,0,h*0.76-6,j))
if(g.gj7().length!==0&&!B.d.q(g.gj7(),-1)){a0=g.e+1>=g.gkV().length?"See my result":"Next family"
g=A.at(C.uA(a0,g.gqF(g),B.cU,B.jh,D.fA),j,j,j)}else{a1=A.a([],v)
w=x.gc
v=x.gW
t=x.X
u=0
for(;;){s=g.z
if(!(u<(s===$?g.z=g.XX(0):s).length))break
if(!B.d.q(g.gj7(),u)){r=""+u
q=g.e
p=g.ax===u?1:0
s=g.z
if(s===$){s=g.z=g.XX(0)
o=s}else o=s
n=s[u]
n=A.e0(B.A,new C.R9(n.b,o[u].a,62,!0,j),1.15,j,j)
s=g.z
if(s===$){s=g.z=g.XX(0)
o=s}else o=s
m=s[u]
l=o[u]
k=l.a
a1.push(new A.rr(new A.bp(0,p,t),new C.crM(),new U.EM(u,j,new C.R9(l.b,k,62,!1,j),new A.kK(0.25,new C.R9(m.b,k,62,!1,j),j),new A.mh(n,B.aj,!1,0,B.L,j,j,j,j,!0,B.f,B.a4,j,j),B.J,U.hFR(),!0,!0,j,j,j,j,j,j,!1,B.iM,j,new A.b8("chip-"+r,a0),w),B.b4,B.jg,j,new A.b8("t"+r+"-"+q,a0),v))}++u}g=A.bY(B.hc,a1,B.bp,j,6,8)}e.push(A.ao(0,g,j,j,0,0,j,j))
return new A.an(B.a0,j,B.ac,B.t,e,j)},
$S:69}
C.crP.prototype={
$1(d){return new A.k(this.a*(d+0.5)/this.b,this.c*0.62)},
$S:602}
C.crI.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.a([],x.g)
for(w=q.c,v=q.d,u=0;u<w;++u)o.push(v.$1(u))
v=A.a([],x.n)
for(t=q.a,s=t.as,u=0;u<w;++u){r=s.h(0,u)
if(r==null)r=p
else{r=r.x
r===$&&A.d()}v.push(r==null?0:r)}w=t.gj7().length!==0&&!B.d.q(t.gj7(),-1)
return A.b4(p,p,p,new C.bdj(q.b,o,v,w,p),B.aw)},
$S:57}
C.crK.prototype={
$1(d){return this.a.gj7()[this.b]===-1},
$S:z+30}
C.crL.prototype={
$1(d){return this.a.cSa(this.b,d.a)},
$S:z+31}
C.crJ.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=this.b,s=u.gj7()[t]!==-1,r=A.p(18),q=e.length!==0?B.cU.j(0.3):B.L
if(s)w=v
else w=A.M(e.length!==0?B.cU:B.kn,B.r,2)
u=s?A.lB(new C.crH(),A.at(new C.R9(u.gaG2()[u.gj7()[t]].b,u.gaG2()[u.gj7()[t]].a,62,!1,v),v,v,v),B.mE,B.jg,v,v,new A.bp(0.3,1,x.X),x.i):D.beR
return A.db(v,u,v,v,B.b4,new A.q(q,v,w,r,v,v,B.o),B.a4,v,100,v,v,v,v,v,88)},
$S:1984}
C.crH.prototype={
$3(d,e,f){return A.e0(B.A,f,e,null,null)},
$S:108}
C.crM.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*24)*8*(1-e),0))},
$S:108}
C.cRU.prototype={
$1(d){return d>=1},
$S:120}
C.cGN.prototype={
$1(d){var w=this.a
if(w.c==null||w.as)return
if(w.f<w.gkV()[w.e].d.length)w.l(new C.cGM(w))},
$S:12}
C.cGM.prototype={
$0(){return this.a.f++},
$S:0}
C.cGV.prototype={
$0(){var w,v=this.a
v.as=!0
w=this.b
v.ay=w
v.r+=w;++v.w},
$S:0}
C.cGW.prototype={
$0(){var w=this.a,v=this.b
w.z.K(0,v)
w.Q=v},
$S:0}
C.cGX.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cGU(w))},
$S:0}
C.cGU.prototype={
$0(){return this.a.Q=-1},
$S:0}
C.cGY.prototype={
$0(){return this.a.f++},
$S:0}
C.cGZ.prototype={
$0(){var w=this.a
w.at=!0
w.x=this.b},
$S:0}
C.cH_.prototype={
$0(){},
$S:0}
C.cH0.prototype={
$0(){var w=this.a;++w.e
w.f=1
w.z.a6(0)
w.as=!1
w.ay=0},
$S:0}
C.cGP.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.cGQ.prototype={
$3(d,e,f){var w=null
return A.lB(new C.cGO(this.a,e),w,B.b4,B.hN,w,w,new A.bp(w,this.b,x.X),x.i)},
$S:1985}
C.cGO.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=B.cU.j(u.as?0.6:0.15)
t=A.a([new A.ad(0,B.I,t,B.J,u.as?40:18)],x.V)
w=this.b
return A.r(v,A.i9(new A.BQ(new A.uX(B.w.j(e),B.MH,v,B.Zi),H.bYt(A.b4(v,v,v,new C.aCn(u.gkV()[u.e].c,u.as,v),B.aw),new A.ER(w,w,B.X8)),v),B.ap),B.f,v,v,new A.q(v,v,v,v,t,v,B.a6),v,190,v,v,v,v,v,190)},
$S:1986}
C.cGR.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,14*(1-e))),e)},
$S:88}
C.cGS.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*22)*8*(1-e),0))},
$S:108}
C.cGT.prototype={
$0(){return this.a.bqK(this.b)},
$S:0}
C.f7U.prototype={
$1(d){var w=d.a/1e6,v=this.a,u=Math.min(0.05,w-v.anM$)
v.anM$=w
v.qs$.sp(0,w)
v.arH(u)},
$S:7}
C.fib.prototype={
$1(d){var w=this.a,v=w.c.length,u=Math.min(v,w.d+2)
w.d=u
if(u>=v)d.a5(0)
w.a.$0()},
$S:12}
C.bTJ.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bTI())},
$S:0}
C.bTI.prototype={
$0(){},
$S:0}
C.bTG.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.bTE.prototype={
$0(){},
$S:0}
C.bTF.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
if(p.c==null){w=1
break}s=p.x
r=p.gNr()
w=s+1>=r.length?3:5
break
case 3:q=C.bHn(p.gaqx(0),0,r.length)
p.l(new C.bTB(p,q))
o=p
w=6
return A.b(C.C_(p.a.d,q),$async$$0)
case 6:o.z=e
s=p.a
o=p
w=7
return A.b(C.C0(s.d,s.c.a,"school",p.gaqx(0)*10),$async$$0)
case 7:o.at=e
if(p.c!=null)p.l(new C.bTC())
w=4
break
case 5:p.l(new C.bTD(p))
p.gqM().Wz(r[p.x].a)
case 4:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.bTB.prototype={
$0(){var w=this.a
w.as=!0
w.y=this.b},
$S:0}
C.bTC.prototype={
$0(){},
$S:0}
C.bTD.prototype={
$0(){return this.a.x++},
$S:0}
C.bTH.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bTA.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.f7V.prototype={
$0(){var w,v=this,u=v.a,t=46+Math.sin(u*3.1)*8,s=-90+Math.sin(u*4.3)*10,r=new A.k(t,s),q=v.b,p=v.d,o=p?C.hG4(u,1):0,n=v.e,m=n?0.9:0.3
if(n)n=Math.sin(u*9)*2
else n=p?Math.sin(u*4):0
w=p?r:D.EI
C.T5(q,D.eBt,0,0.2,-0.6,-0.2,null,w,D.eAc,v.c,o,n,1.2,m,0,u,-0.3)
if(p){u=v.f.X(0,new A.k(Math.sin(u*3)*14,Math.sin(u*2)*6))
$.T()
p=A.L()
p.r=D.GK.gp(0)
p.c=3
p.d=B.bF
q.ag(new A.k(372+1.2*t,470+1.2*s),u,p)}},
$S:0}
C.f7W.prototype={
$0(){var w=this.b,v=this.c,u=v?0.3:0
v=v?Math.max(0,Math.sin(w*1.7))*2:0
return C.T5(this.a,D.eAz,0,u,0.7,-0.5,null,null,D.Kg,5,0,v,1.05,0.3,0,w,0.3)},
$S:0}
C.f7X.prototype={
$0(){var w=this.b,v=this.c?Math.max(0,Math.sin(w*1.9+1))*2.4:0
return C.T5(this.a,D.eCf,0,0,0.8,-0.5,null,null,D.Kg,2,0,v,1.2,0.3,0,w,0.35)},
$S:0}
C.f7Y.prototype={
$0(){var w=this,v=w.a.b.Q&&!w.d?0.5:0.1
return C.T5(w.b,D.eBn,0,v,-0.8,-0.5,null,null,D.Kg,4,0,0,1.2,0.25,0,w.c,-0.35)},
$S:0}
C.f7Z.prototype={
$0(){var w,v,u,t,s,r=this,q=r.a,p=q.b,o=p.Q&&!r.b&&p.w.length<=p.x
p=r.c
w=r.d
v=r.e
u=v?0.9:0.3
t=o?0.5:0
s=v?Math.sin(w*9)*2.4:0
if(o)v=new A.k(34,-122+Math.sin(w*5)*5)
else v=v?D.eBr:D.EI
C.T5(p,D.eAS,0,t,0,-0.6,null,v,D.Kg,3,0,s,1.3,u,0,w,0)
q=q.cct(new A.k(222,455),9)
$.T()
w=A.L()
w.r=B.cU.gp(0)
p.ae(q,w)},
$S:0}
C.f8_.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:504}
C.bTm.prototype={
$2(d,e){return d+e},
$S:71}
C.bTx.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bTy.prototype={
$0(){return this.a.y=-1},
$S:0}
C.bTz.prototype={
$0(){var w,v,u=this,t=u.a,s=u.c
t.gj7()[u.b]=s
t.gj7()[u.d]=t.y
w=t.as
v=t.qs$
w.n(0,s,v.a+0.5)
w.n(0,t.y,v.a+0.5)
t.y=-1},
$S:0}
C.bTt.prototype={
$1(d){return d},
$S:92}
C.bTs.prototype={
$0(){var w,v,u=this.a
u.at=!0
w=this.b
u.ax=w
u.y=-1
v=u.qs$
if(w){++u.r
u.CW=v.a+3}else u.cx=v.a+1.6},
$S:0}
C.bTu.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.bTv.prototype={
$0(){},
$S:0}
C.bTw.prototype={
$0(){var w,v,u,t,s=this.a
s.z=s.Gj(++s.f)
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
C.bTo.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.bTp.prototype={
$2(d,e){var w=this.a
w=w.gkV()[w.f].e
return B.n.aQ(w[d],w[e])},
$S:71}
C.bTq.prototype={
$2(d,e){var w=null,v=C.hgg(new A.au(A.aO(1/0,e.a,e.b),A.aO(1/0,e.c,e.d))),u=this.a
return A.ay(B.c_,new A.dS(A.b4(w,w,w,new C.bku(u,u.qs$),B.aw),w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bTn(u,v),w,w,w,w,!1,B.a3)},
$S:35}
C.bTn.prototype={
$1(d){var w,v,u,t=d.b,s=this.b,r=s.c,q=(t.b-s.b)/r
if(q>380&&q<760){w=this.a
v=w.gj7().length
u=B.n.D(B.h.bb((t.a-s.a)/r/450*v),0,v-1)
w.d23(w.gj7()[u])}},
$S:23}
C.bTr.prototype={
$1(d){var w=this.a
return w.gkV()[w.f].d[d]},
$S:79}
C.dt4.prototype={
$2(d,e){return 0},
$S:71}
C.bT8.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bT7())},
$S:0}
C.bT7.prototype={
$0(){},
$S:0}
C.bT6.prototype={
$0(){},
$S:0}
C.bT0.prototype={
$0(){},
$S:0}
C.bT1.prototype={
$0(){},
$S:0}
C.bT5.prototype={
$0(){var w=this.a
w.ax=this.c
w.r=D.Bw},
$S:0}
C.bT4.prototype={
$1(d){var w=null,v=this.a.gqM(),u=A.c(d,w,w,w,w,w,w,D.aXN,w,w,w),t=v.gbn6(0)
return A.ay(B.c_,A.x(A.a([u,B.bD,A.c(t+(v.d<v.c.length?"\u258d":""),w,w,w,w,w,w,D.aY0,w,w,w)],x.p),B.B,w,B.e,B.j,0,B.p),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v.gbt5(v),w,w,w,w,w,w,!1,B.a3)},
$S:124}
C.bT2.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bT3.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bT_.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.e1u.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e1v.prototype={
$1(d){return this.a},
$S:42}
C.e1w.prototype={
$0(){var w=this.a
return w.d=w.gTs().bft(this.b)},
$S:0}
C.e1s.prototype={
$1(d){return new C.Uw(this.a,null)},
$S:z+32}
C.e1t.prototype={
$1(d){return d.a===this.a.a},
$S:z+33}
C.e1r.prototype={
$1(d){var w=null,v=this.a.b
v=A.c('"'+(v.length===0?"Untitled":v)+'" will be removed for everyone in the family.',w,w,w,w,w,w,B.hV,w,w,w)
return A.es(A.a([A.bM(!1,E.aZi,w,w,!0,w,w,w,new C.e1p(d),w,w),A.bM(!1,D.h9G,w,w,!0,w,w,w,new C.e1q(d),w,w)],x.p),w,w,D.fA,v,w,w,w,w,D.fXA,w)},
$S:18}
C.e1p.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e1q.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e1o.prototype={
$0(){var w=null,v=this.a.c.L(x.q).f,u=this.b
return v.T(A.b6(w,w,w,w,w,B.t,w,A.c(u==null?"Not ready yet.":u,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
$S:0}
C.e1x.prototype={
$1(d){var w=this.a.f,v=w.h(0,d)
return(v==null?0:v)>0?"Best "+A.v(w.h(0,d)):"NEW"},
$S:13}
C.e1y.prototype={
$0(){var w=this.a,v=this.b,u=C.bFd(v,10,w.r,!1)
return w.uW(C.hpo(w.a.d,"kahoot",u,w.gb7c(),v.b,"Family Kahoot",v.a))},
$S:0}
C.e1z.prototype={
$0(){var w=this.a
return w.uW(new C.amP(this.b,w.a.d,w.r,null))},
$S:0}
C.e1A.prototype={
$0(){var w=this.a
return w.uW(new C.akW(this.b,w.a.d,w.r,null))},
$S:0}
C.e1D.prototype={
$0(){var w=this.a
return w.uW(new C.avy(this.b,w.a.d,w.r,null))},
$S:0}
C.e1E.prototype={
$0(){var w=this.a
return w.uW(new C.azw(this.b,w.a.d,w.r,null))},
$S:0}
C.e1F.prototype={
$0(){var w=this.a
return w.uW(new C.amS(this.b,w.a.d,w.r,null))},
$S:0}
C.e1G.prototype={
$0(){var w=this.a
return w.uW(new C.amW(this.b,w.a.d,w.r,null))},
$S:0}
C.e1H.prototype={
$0(){var w=this.a
return w.uW(new C.amY(this.b,w.a.d,w.r,null))},
$S:0}
C.e1I.prototype={
$0(){var w,v=this.a,u=this.b,t=B.a.i(u.b)
if(t.length===0)t="Family game"
w=u.d2y()
return v.uW(C.hpo(v.a.d,"creator_"+u.a,w,v.gb7c(),"A game by the family",t,this.c.a))},
$S:0}
C.e1J.prototype={
$0(){return this.a.Pw(this.b)},
$S:0}
C.e1K.prototype={
$0(){return this.a.Yo(0,this.b)},
$S:0}
C.e1B.prototype={
$0(){return this.a.Pw(null)},
$S:0}
C.e1C.prototype={
$0(){return this.a.L(x.q).f.T(D.fBv)},
$S:0}
C.bTk.prototype={
$0(){var w=this.a
w.d=D.b2N
w.z=3},
$S:0}
C.bTl.prototype={
$1(d){var w=this.a
if(w.z<=1){d.a5(0)
w.aQC()}else w.l(new C.bTj(w))},
$S:12}
C.bTj.prototype={
$0(){return this.a.z--},
$S:0}
C.bTa.prototype={
$0(){var w=this.a
w.d=D.ae_
w.y=-1
w.as=w.a.w[w.e].r},
$S:0}
C.bTb.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bT9(w))
if(w.as<=0){d.a5(0)
w.b78(-1)}},
$S:12}
C.bT9.prototype={
$0(){var w=this.a
return w.as=Math.max(0,w.as-0.1)},
$S:0}
C.bTg.prototype={
$0(){var w=this.b
w.y=this.c
w.Q=this.a.a
w.d=D.XQ},
$S:0}
C.bTh.prototype={
$0(){return this.a.e++},
$S:0}
C.bTd.prototype={
$0(){var w=this.a
w.d=D.b2O
w.ay=this.b},
$S:0}
C.bTe.prototype={
$0(){var w=this.a
w.ch=this.b
w.CW=this.c},
$S:0}
C.bTi.prototype={
$2(d,e){return B.n.aQ(e.b,d.b)},
$S:1987}
C.bTf.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bTc.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSL.prototype={
$0(){var w,v,u,t=this.a,s=t.a,r=$.aA()
s=A.a([new A.aw(new A.bi(s,B.b8,B.aN),r)],x.cF)
for(t=t.b,w=t.length,v=0;v<t.length;t.length===w||(0,A.H)(t),++v){u=t[v]
s.push(new A.aw(new A.bi(u,B.b8,B.aN),r))}return s},
$S:1988}
C.bSM.prototype={
$0(){return this.a.gDW().c.push(C.ha6(null,0,20,""))},
$S:0}
C.bSW.prototype={
$1(d){var w=null
return A.bC(w,new A.b7(4,A.p(12),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,B.dq,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.Fc,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
$S:261}
C.bSV.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.gDW().c,m=this.b,l=n[m],k=o.cfF(l),j=B.c.j(0.06),i=A.p(18),h=A.M(B.aY,B.r,1),g=x.p,f=A.a([A.c("Question "+(m+1),p,p,p,p,p,p,D.LE,p,p,p),B.b7],g)
if(n.length>1)f.push(A.aK(p,p,p,p,B.atc,p,p,p,new C.bSQ(o,m),p,p,p,p,p,p))
n=J.a2(k)
m=this.c
f=A.a([A.B(f,B.m,p,B.e,B.j,0,p,p),A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,0),p,p,p,p,p,2,m.$1("The question"),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSR(l),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),B.Q],g)
for(w=x.fo,v=0;v<4;v=s){u=D.aF6[v]
t=D.aEP[v]
s=v+1
f.push(new A.C(B.f6,new A.c1(B.aK,B.e,B.j,B.m,p,B.p,p,0,A.a([A.c(u,p,p,p,p,p,p,new A.I(!0,t,p,p,p,p,22,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa,new A.bz(1,B.b6,A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,s),p,p,p,p,p,2,m.$1("Answer "+s),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSS(l,v),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),p),new AE.PL(v,l.c,new C.bST(o,l),p,!1,D.lA,p,p,p,p,p,!1,!1,p,K.b3y,p,p,p,p,p,w)],g),p),p))}f.push(D.h28)
f.push(B.ak)
n=A.a([D.fWI,B.aa],g)
for(r=0;r<3;++r){q=D.cgS[r]
n.push(new A.C(B.eN,A.iT(p,p,p,p,A.c(""+q+"s",p,p,p,p,p,p,p,p,p,p),p,new C.bSU(o,l,q),l.d===q,p,p,p,p),p))}f.push(A.B(n,B.m,p,B.e,B.j,0,p,p))
return A.r(p,A.x(f,B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(j,p,h,i,p,p,B.o),p,p,p,B.lG,B.bg,p,p,p)},
$S:151}
C.bSQ.prototype={
$0(){var w=this.a
return w.l(new C.bSP(w,this.b))},
$S:0}
C.bSP.prototype={
$0(){return B.d.cO(this.a.gDW().c,this.b)},
$S:0}
C.bSR.prototype={
$1(d){return this.a.a=d},
$S:2}
C.bSS.prototype={
$1(d){this.a.b[this.b]=d
return d},
$S:2}
C.bST.prototype={
$1(d){return this.a.l(new C.bSO(this.b,d))},
$S:157}
C.bSO.prototype={
$0(){var w=this.b
if(w==null)w=0
return this.a.c=w},
$S:0}
C.bSU.prototype={
$1(d){return this.a.l(new C.bSN(this.b,this.c))},
$S:8}
C.bSN.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e39.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qG()},
$S:0}
C.e38.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qG()},
$S:0}
C.e3b.prototype={
$0(){var w=this,v=w.b
if(J.cM(v)||J.ca(w.a.d))w.a.d=v
w.a.e=!1},
$S:0}
C.e3c.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e3d.prototype={
$0(){return this.a.e=!1},
$S:0}
C.e37.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.e3a.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.e3f.prototype={
$0(){this.a.PS()
return null},
$S:0}
C.e3e.prototype={
$0(){return this.a.FK(this.b)},
$S:0}
C.e2A.prototype={
$1(d){var w=null,v=this.a,u=A.c(v?"Make private?":"Make public?",w,w,w,w,w,w,w,w,w,w),t=A.c(v?"Private trees are only visible to the owner and invited collaborators.":"Public trees appear in Family Trees for every NGMY user (view only for others).",w,w,w,w,w,w,w,w,w,w),s=A.bM(!1,B.dF,w,w,!0,w,w,w,new C.e2y(d),w,w),r=A.br(B.bW,w,w,w,w,w,w,w,w,w,w,w)
return A.es(A.a([s,A.bS(A.c(v?"Make private":"Make public",w,w,w,w,w,w,w,w,w,w),w,new C.e2z(d),r)],x.p),w,w,w,t,w,w,w,w,u,w)},
$S:18}
C.e2y.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e2z.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e2B.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.cOL(this.b)},
$S:0}
C.e2v.prototype={
$1(d){var w=this,v=w.a
if(v.c!=null)v.aW7(w.b,w.c,w.d)},
$S:7}
C.e1X.prototype={
$1(d){return d.a===this.a.a.w.a},
$S:z+3}
C.e1Y.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2e.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
r=A
q=J
w=2
return A.b(C.HA(t.a.c),$async$$0)
case 2:s=r.nN(q.dM(e,new C.e2c(t)))
if(s!=null&&t.c!=null)t.l(new C.e2d(t,s))
t.a.bU()
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2c.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e2d.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2f.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e2g.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2u.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=this.b
v.d=u.cPy(C.hGe(w),w)},
$S:0}
C.e2b.prototype={
$1(d){var w,v=this.a,u=v.d
u===$&&A.d()
w=v.a.c
return new C.WS(u,w,C.aRJ(u,w),new C.e2a(v),null)},
$S:z+37}
C.e2a.prototype={
$1(d){return this.bou(d)},
bou(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
if(s.c==null){w=1
break}s.l(new C.e29(s,d))
w=3
return A.b(s.uS(),$async$$1)
case 3:case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:756}
C.e29.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.bft(this.b)},
$S:0}
C.e2r.prototype={
$1(d){return d.as},
$S:z+1}
C.e2s.prototype={
$1(d){var w=this
return new A.e5(new C.e2q(w.a,w.b,w.c,w.d,w.e),null)},
$S:19}
C.e2q.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c.a,i=j?B.ei:B.c,h=A.p(26),g=A.M(B.bW.j(0.5),B.r,1.5),f=A.r(k,D.bXk,B.f,k,k,new A.q(B.bW.j(0.18),k,k,k,k,k,B.a6),k,42,k,k,k,k,k,42),e=A.c("Tree display settings",k,k,k,k,k,k,A.n(k,k,j?B.aR:B.aD,k,k,k,k,k,k,k,k,18,k,k,B.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),d=l.b,a0=d.d
a0===$&&A.d()
w=x.p
a0=A.E(A.x(A.a([e,A.c(a0.b,k,1,B.a2,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,12.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],w),B.B,k,B.e,B.j,0,B.p),1)
f=A.B(A.a([f,B.bc,a0,A.aK(k,k,k,k,A.W(B.cF,j?B.bt:B.br,k,k,k,k),k,k,k,new C.e2k(a1),k,k,k,k,k,k)],w),B.m,k,B.e,B.j,0,k,k)
e=A.c("CHILDREN SHOWN UNDER EACH PARENT",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.u,k,k,!0,k,1,k,k,k,k,k,k),k,k,k)
a0=A.a([],w)
for(v=l.d,u=v.length,t=l.a,s=0;s<v.length;v.length===u||(0,A.H)(v),++s){r=v[s]
q=t.a===r?B.bW:B.bW.j(0.1)
p=new A.aL(20,20)
o=t.a===r
n=new A.az(B.bW,o?2:1,B.r,-1)
m=r===0?"Show all":""+r
o=o?B.c:B.bW
a0.push(A.ay(k,A.db(k,A.c(m,k,k,k,k,k,k,new A.I(!0,o,k,k,k,k,14,B.u,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k,k,B.b4,new A.q(q,k,new A.bD(n,n,n,n),new A.bb(p,p,p,p),k,k,B.o),B.h2,k,k,k,k,B.Hm,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e2l(t,a2,r),k,k,k,k,k,k,!1,B.a3))}a0=A.bY(B.bE,a0,B.bp,k,8,8)
v=t.a
v=v===0?"Every child shows in the tree.":"Only "+v+' children show under a parent. The rest wait in a "+ more" dropdown.'
f=A.a([D.c84,new A.C(D.bHq,f,k),new A.C(D.bHi,e,k),new A.C(B.ti,a0,k),new A.C(O.aod,A.c(v,k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,12.5,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),k)],w)
e=l.e
if(e>0){a0=A.W(A7.aqY,j?B.bt:B.br,k,k,k,20)
v=e===1?"person":"people"
f.push(new A.C(D.bHk,A.B(A.a([a0,B.ar,A.E(A.c(""+e+" hidden "+v,k,k,k,k,k,k,A.n(k,k,j?B.aR:B.aD,k,k,k,k,k,k,k,k,k,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1),A.ayg(k,B.bW,k,k,!1,B.y,k,k,k,k,k,k,new C.e2m(d,a2),k,k,k,k,k,k,k,k,d.f)],w),B.m,k,B.e,B.j,0,k,k),k))}f.push(B.ay)
j=A.p(20)
e=A.a([new A.ad(0,B.I,B.ax.j(0.35),B.hT,12)],x.V)
f.push(A.ay(k,A.r(k,A.B(A.a([D.fX3,B.bc,D.bLE,D.bY_],w),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,k,j,e,D.cbA,B.o),k,k,k,B.ih,B.bH,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e2n(t,a1),k,k,k,k,k,k,!1,B.a3))
f.push(new A.C(B.z7,A.B(A.a([A.E(A.ec(B.dF,new C.e2o(a1),k),1),B.ar,A.E(A.bS(N.aZK,k,new C.e2p(t,a1),A.br(B.bW,k,k,k,k,k,B.cB,k,k,k,k,k)),1)],w),B.m,k,B.e,B.j,0,k,k),k))
return A.bo(!0,A.r(k,A.cf(A.x(f,B.B,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.ap,k,k,new A.q(i,k,g,h,k,k,B.o),k,k,k,B.CG,k,k,k,k),!0,!1,B.ae,!0,!0)},
$S:83}
C.e2k.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2l.prototype={
$0(){return this.b.$1(new C.e2j(this.a,this.c))},
$S:0}
C.e2j.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.e2m.prototype={
$1(d){var w=this.a
w.l(new C.e2h(w,d))
this.b.$1(new C.e2i())},
$S:8}
C.e2h.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e2i.prototype={
$0(){},
$S:0}
C.e2n.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIl(!0,w))
return null},
$S:0}
C.e2o.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2p.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIl(!1,w))
return null},
$S:0}
C.e2t.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cPm(this.b.b)
w.r.a6(0)},
$S:0}
C.e1L.prototype={
$1(d){var w,v,u,t=this.a,s=t.d
s===$&&A.d()
s=C.ajI(s)
w=t.d
t=t.a
v=t.c
u=t.d
return C.hyA(t.e,this.b,null,t.f,t.r,null,s,"Add Member",w,u,v)},
$S:z+18}
C.e1M.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.f,x.P)
w.push(this.b)
v.d=u.aGy(w)},
$S:0}
C.e2D.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return new C.af5(this.b,w,this.c,null)},
$S:z+39}
C.e2x.prototype={
$1(d){var w=null,v=this.a.a,u=v?B.ei:B.c,t=A.p(20),s=A.W(B.lk,B.b3,w,w,w,36),r=A.c("Almost there",w,w,w,w,w,w,A.n(w,w,v?B.aR:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.K,w,w),q=this.b,p=q?"To remove a shared family tree from this phone, first create your own family tree in NGMY.":"To remove a shared family tree, you also need an active Family Tree photo pass.",o=x.p
p=A.a([A.c(p,w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,14,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o)
if(this.c&&!q)B.d.u(p,A.a([B.ad,A.c("Photo access lets you upload member photos on trees you create. You can get it from any member profile when adding a photo.",w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o))
v=A.x(p,B.m,w,B.e,B.O,0,B.p)
return A.es(A.a([A.bS(D.hdm,w,new C.e2w(d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w))],o),B.bb,w,u,v,w,s,w,new A.bc(t,B.a1),r,w)},
$S:18}
C.e2w.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1N.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.e1O.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.e1P.prototype={
$1(d){return d.a},
$S:z+8}
C.e1Q.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=l.d
k===$&&A.d()
w=A.a([],x.u)
for(v=m.b,u=v.length,t=m.c.a,s=m.d,r=0;r<v.length;v.length===u||(0,A.H)(v),++r){q=v[r]
p=q.a
if(p!==t){o=q.d
if(o===t)o=s
n=q.e
if(n===t)n=null
w.push(new C.ia(p,q.b,q.c,o,n,q.f,q.r,q.w,q.x,q.y,q.z,q.Q,q.as,q.at))}}l.d=k.aGy(w)},
$S:0}
C.e1U.prototype={
$1(d){var w,v,u,t,s=this.a,r=this.b,q=s.d
q===$&&A.d()
q=C.ajI(q)
w=A.U(q).k("X<1>")
q=A.A(new A.X(q,new C.e1S(r),w),w.k("K.E"))
w=s.d
v=s.a
u=v.c
t=v.d
return C.hyA(v.e,null,r,v.f,v.r,new C.e1T(s,r),q,"Member Profile",w,t,u)},
$S:z+18}
C.e1T.prototype={
$0(){return this.a.abN(this.b)},
$S:0}
C.e1S.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
C.e1V.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.f
v=A.U(w).k("O<1,ia>")
w=A.A(new A.O(w,new C.e1R(this.b),v),v.k("ak.E"))
u.d=t.aGy(w)},
$S:0}
C.e1R.prototype={
$1(d){var w=this.a
return d.a===w.a?w:d},
$S:z+41}
C.e2C.prototype={
$0(){var w=this.a
return w.d=w.e.pop()},
$S:0}
C.e26.prototype={
$1(d){return d.length!==0},
$S:3}
C.e27.prototype={
$1(d){var w=this
return new A.e5(new C.e25(w.a,w.b,w.c,w.d),null)},
$S:19}
C.e25.prototype={
$2(d,e){var w=this,v=null,u=w.b,t=u.a,s=t?B.ei:B.c,r=A.c("Collaborators",v,v,v,v,v,v,A.n(v,v,t?B.aR:B.aD,v,v,v,v,v,v,v,v,v,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q=x.p,p=A.a([A.c("Invited users can edit this tree and add members. QR/file recipients stay view-only.",v,v,v,v,v,v,A.n(v,v,t?B.bt:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad],q),o=w.c
if(o.length===0)p.push(A.c("No collaborators yet.",v,v,v,v,v,v,A.n(v,v,t?B.bt:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
else B.d.u(p,new A.O(o,new C.e21(u,e,o),A.U(o).k("O<1,w>")))
p.push(B.Q)
u=w.d
p.push(A.aQ(v,B.M,!1,v,!0,B.t,v,A.aR(),u,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(12),B.dB),v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"friend@email.com",v,v,v,v,v,v,v,v,"Invite by email",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),B.y,!0,v,!0,v,!1,v,B.am,v,v,v,v,v,B.o6,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,B.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,B.a8,v,B.as,v,v,v,v))
p=A.x(p,B.al,v,B.e,B.O,0,B.p)
t=w.a
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.e22(d),v,v),A.bS(B.LO,v,new C.e23(t,u,o,e),A.br(B.bW,v,v,v,v,v,v,v,v,v,v,v)),A.bS(D.h0s,v,new C.e24(t,u,o,d),A.br(B.b3,v,v,v,v,v,v,v,v,v,v,v))],q),v,v,s,new A.a6(360,v,p,v),v,v,v,v,r,v)},
$S:214}
C.e21.prototype={
$1(d){var w=null
return A.dO(!1,B.ae,w,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,!1,w,w,w,w,w,w,w,A.c(d,w,w,w,w,w,w,A.n(w,w,this.a.a?B.aR:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,A.aK(w,w,w,w,D.c55,w,w,w,new C.e20(this.b,this.c,d),w,w,w,w,w,w),w)},
$S:1989}
C.e20.prototype={
$0(){return this.a.$1(new C.e1Z(this.b,this.c))},
$S:0}
C.e1Z.prototype={
$0(){return B.d.U(this.a,this.b)},
$S:0}
C.e22.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e23.prototype={
$0(){var w=this,v=w.b,u=B.a.i(v.a.a.toLowerCase())
if(u.length!==0&&!B.d.q(w.c,u)&&u!==B.a.i(w.a.a.c.toLowerCase())){w.d.$1(new C.e2_(w.c,u))
v.bQ(0,B.cx)}},
$S:0}
C.e2_.prototype={
$0(){return this.a.push(this.b)},
$S:0}
C.e24.prototype={
$0(){var w=this,v=B.a.i(w.b.a.a.toLowerCase())
if(v.length!==0&&!B.d.q(w.c,v)&&v!==B.a.i(w.a.a.c.toLowerCase()))w.c.push(v)
A.a8(w.d,!1).P(!0)},
$S:0}
C.e28.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cQ2(this.b,D.uW,C.Hy(v,w.a.c))},
$S:0}
C.e2K.prototype={
$1(d){return d.as},
$S:z+1}
C.e2L.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.e2M.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
v=C.ixi(v)
return w.Xe(v==null?null:v.a)},
$S:0}
C.e2N.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.d
k===$&&A.d()
w=l.r
v=C.i7R(k,w,l.f)
u=v.d+32
t=v.e+32
k=v.a
if(k.gck(k)){k=A.aO(1/0,e.a,e.b)
s=A.aO(1/0,e.c,e.d)
l.cx4(new A.au(u,t),v.gbm7(),new A.au(k,s))}k=A.p(22)
s=this.b.a
r=s?D.d5F:D.d3v
q=A.M(s?B.dq:D.bmI,B.r,1)
p=A.p(22)
o=A.bT(0,A.b4(m,m,m,new C.bgz(s,m),B.aw),0,0,0)
n=Math.max(e.b,e.d)
return A.r(m,A.bB(p,new A.an(B.a0,m,B.ac,B.t,A.a([o,A.bT(0,A.wt(new A.R(n,n,n,n),new A.a6(u,t,new C.bhw(l.d,v,l.f,w,new C.e2G(l),l.gcgP(),m),m),!1,3,0.2,l.w),0,0,0),A.ao(10,new C.bzk(s,new C.e2H(l,e),new C.e2I(l,e),new C.e2J(l,e,u,t,v),m),m,m,m,10,m,m)],x.p),m),B.ap),B.f,m,m,new A.q(m,m,q,k,m,new A.ab(B.aZ,B.b0,B.x,r,m,m),B.o),m,m,m,Q.and,m,m,m,m)},
$S:177}
C.e2G.prototype={
$1(d){var w=this.a
w.l(new C.e2E(w,d))},
$S:2}
C.e2E.prototype={
$0(){var w=this.a.r,v=this.b
if(w.q(0,v))w.U(0,v)
else w.K(0,v)},
$S:0}
C.e2H.prototype={
$0(){var w=this.b
return this.a.bdC(1.25,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e2I.prototype={
$0(){var w=this.b
return this.a.bdC(0.8,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e2J.prototype={
$0(){var w=this,v=w.b
return w.a.aW7(new A.au(A.aO(1/0,v.a,v.b),A.aO(1/0,v.c,v.d)),new A.au(w.c,w.d),w.e.gbm7())},
$S:0}
C.e2O.prototype={
$0(){var w=this.a
return w.l(new C.e2F(w))},
$S:0}
C.e2F.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.e1W.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.d
s===$&&A.d()
w=2
return A.b(A.h0(new A.fS(s.c)),$async$$0)
case 2:t.z7("Tree code copied.")
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.djN.prototype={
$1(d){var w=null,v=d.b,u=v.a,t=v.b
v=this.a
return A.ao(w,new C.bll(u,C.hKG(v.c,u),new C.djM(v,u),w),w,w,t.a-42,w,t.b,w)},
$S:z+42}
C.djM.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
C.djO.prototype={
$1(d){var w=null,v=d.b,u=this.a
return A.ao(w,new C.boB(d.d,d.c,u.f.q(0,d.a),new C.djL(u,d),u.w,w),w,w,v.a-42,w,v.b,w)},
$S:z+43}
C.djL.prototype={
$0(){return this.a.r.$1(this.b.a)},
$S:0}
C.fJj.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nN(new A.cR(new A.X(v,new C.fJk(d),w.k("X<1>")),new C.fJl(),w.k("cR<1,m>")))},
$S:z+19}
C.fJk.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fJl.prototype={
$1(d){return d.a},
$S:z+8}
C.fJh.prototype={
$1(d){return d.d===this.a.a&&d.a!==this.b},
$S:z+1}
C.fJi.prototype={
$1(d){return d.b},
$S:z+8}
C.fJo.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nN(new A.cR(new A.X(v,new C.fJp(d),w.k("X<1>")),new C.fJq(),w.k("cR<1,m>")))},
$S:z+19}
C.fJp.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fJq.prototype={
$1(d){return d.a},
$S:z+8}
C.fJm.prototype={
$1(d){var w,v=A.ez([d.a],x.N),u=this.a,t=d,s=0
for(;;){w=t.d
if(!(w!=null&&u.am(0,w)&&v.K(0,w)))break
w=u.h(0,w)
w.toString;++s
t=w}return s},
$S:z+45}
C.fJn.prototype={
$1(d){return this.a.h(0,d.a)===this.b},
$S:z+1}
C.djQ.prototype={
$0(){return this.a},
$S:z+46}
C.dk6.prototype={
$1(d){return d!=null&&d.length!==0&&this.a.am(0,d)},
$S:471}
C.djZ.prototype={
$2(d,e){var w=this.a.bX(0,d,new C.dk_()),v=J.a2(w)
if(!v.q(w,e))v.K(w,e)},
$S:111}
C.dk_.prototype={
$0(){return A.a([],x.s)},
$S:758}
C.djY.prototype={
$2(d,e){var w=this.a.h(0,d)
w=w==null?null:J.er(w,e)
return w===!0},
$S:272}
C.djR.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.djX.prototype={
$1(d){var w=d.d
return this.a.$1(w)&&w!==d.a},
$S:z+1}
C.djW.prototype={
$2(d,e){var w,v,u,t,s=this
if(!e.K(0,d))return 0
w=s.a
v=w.h(0,d)
v=J.aJ(v==null?D.E0:v)
u=1
while(v.A())u+=s.$2(v.gN(v).a,e)
v=s.b.h(0,d)
v=J.aJ(v==null?B.M:v)
while(v.A()){t=v.gN(v)
if(e.q(0,t))continue
e.K(0,t)
t=w.h(0,t)
t=J.aJ(t==null?D.E0:t)
while(t.A())u+=s.$2(t.gN(t).a,e)}return u},
$S:1992}
C.djS.prototype={
$1(d){return!this.a.$1(d)},
$S:z+1}
C.dk0.prototype={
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
t=J.aJ(t==null?D.E0:t)
while(t.A()){r=t.gN(t)
if(r.a!==a9&&!B.d.aS(w,new C.dk1(r)))w.push(r)}}B.d.bq(w,new C.dk2(a8))
B.d.b_(w,new C.dk3())
q=C.i7Q(a7.r,v,w,a7.w)
p=u?95:42
o=A.a([],x.d4)
n=A.a([],x.eU)
for(w=q.c,v=w.length,u=b0+1,m=0;m<w.length;w.length===v||(0,A.H)(w),++m){t=w[m].a
if(a8.q(0,t))continue
o.push(t)
n.push(a7.$2(t,u))}if(q.a){o.push(null)
n.push(A.a([D.f8F],x.G))}a8=A.a([],x.s)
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
else a8.n(0,a9,new A.brJ(a3,w))
i=n[a2]
for(f=0;f<i.length;){u=i[f]
a5=a3+u.a
a6=a3+u.b;++f
if(f<a1.length){u=a1[f]
a1[f]=new A.y(Math.min(u.a,a5),Math.max(u.b,a6))}else a1.push(new A.y(a5,a6))}}return a1},
$S:1993}
C.dk1.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.dk2.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
C.dk3.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.dk4.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b
if(m.length!==0){for(w=J.a2(n),v=o.c,u=-1/0,t=0;t<w.gI(n);++t){s=v.h(0,e+t)
if(s==null)continue
u=Math.max(u,s+88-w.h(n,t).a)}if(u===-1/0)u=new A.ba(v,A.a0(v).k("ba<2>")).cL(0,0,B.of)+88-w.gH(n).a}else u=0
for(w=J.a2(n),v=o.c,t=0;t<w.gI(n);++t){r=w.h(n,t)
q=e+t
p=v.h(0,q)
if(p==null)p=-1/0
v.n(0,q,Math.max(p,u+r.b))}m.push(d)
o.d.n(0,d,u)},
$S:1994}
C.dk5.prototype={
$1(d){return 16+d*156},
$S:159}
C.djP.prototype={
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
t.n(0,d,new C.GV(r,new A.k(e-53,v)))
s=s.h(0,u)
s.toString
t.n(0,u,new C.GV(s,new A.k(e+53,v)))}else{s=s.h(0,d)
s.toString
t.n(0,d,new C.GV(s,new A.k(e,v)))}t=o.r.h(0,d)
t=J.aJ(t==null?B.M:t)
s=o.w
while(t.A()){r=t.gN(t)
q=s.h(0,r)
o.$2(r,e+(q==null?0:q))}p=o.x.h(0,d)
if(p!=null){t=p.a
w=w.$1(n+1)
s=p.b
o.y.push(new C.L8(d,new A.k(e+t,w),s,s.length))}},
$S:193}
C.djT.prototype={
$2(d,e){var w=this.b,v=w.h(0,d).b
w=w.h(0,e).b
this.a.push(new C.aLv(new A.k(v.a,v.b+28),new A.k(w.a,w.b+28),!0,null))},
$S:111}
C.djU.prototype={
$1(d){return d.a===this.a},
$S:z+47}
C.djV.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:730}
C.dk7.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:730}
C.dk8.prototype={
$1(d){return Math.abs(d.a-this.a.a)<0.5},
$S:446}
C.dk9.prototype={
$1(d){return Math.abs(d.a-this.a.a)},
$S:169}
C.dka.prototype={
$1(d){return d>=0.5},
$S:120}
C.fnY.prototype={
$3(d,e,f){var w=null,v=A.p(10)
return A.fG(A.aM(!1,v,!0,new A.a6(38,38,A.W(d,this.a.c?B.c:B.cq,w,w,w,20),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),w,e,w,w,w)},
$S:1996}
C.eYC.prototype={
$1(d){var w=null,v=A.p(8),u=B.bW.j(0.12),t=A.p(8)
return new A.C(B.kr,A.aM(!1,v,!0,A.r(w,A.c("#"+d.Q+" "+d.b,w,4,w,w,w,w,D.fMS,B.K,w,w),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.uT,w,w,1/0),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eYB(this.a,d),w,w,w,w,w,w,w),w)},
$S:z+48}
C.eYB.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.dyc.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dyb.prototype={
$1(d){var w=null,v=A.p(18),u=this.a
u=A.c("Delete "+(u.length===0?"this member":u)+"?",w,w,w,w,w,w,B.nb,B.K,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dy9(d),w,w),A.bM(!1,A.c("Delete",w,w,w,w,w,w,A.n(w,w,B.mQ,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,!0,w,w,w,new C.dya(d),w,w)],x.p),B.bb,B.CH,w,u,D.bIj,w,D.bKf,new A.bc(v,B.a1),w,w)},
$S:18}
C.dy9.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dya.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dyl.prototype={
$1(d){var w=this.a.a.d
w=w==null?null:w.a
return d.a!==w},
$S:z+1}
C.dym.prototype={
$1(d){var w=this.a
return w.l(new C.dyk(w,d))},
$S:z+49}
C.dyk.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dyn.prototype={
$1(d){var w=null
return A.qY(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dyq.prototype={
$1(d){var w=this.a
return w.l(new C.dyj(w,d))},
$S:36}
C.dyj.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.dyp.prototype={
$1(d){var w=null
return A.qY(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dyr.prototype={
$1(d){var w=this.a
return w.l(new C.dyi(w,d))},
$S:36}
C.dyi.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dys.prototype={
$0(){var w=this.a
return w.l(new C.dyh(w))},
$S:0}
C.dyh.prototype={
$0(){var w=this.a
return w.at=Math.max(1,w.at-1)},
$S:0}
C.dyt.prototype={
$0(){var w=this.a
return w.l(new C.dyg(w))},
$S:0}
C.dyg.prototype={
$0(){return++this.a.at},
$S:0}
C.dyu.prototype={
$0(){var w=this.a
return w.l(new C.dyf(w))},
$S:0}
C.dyf.prototype={
$0(){return--this.a.ax},
$S:0}
C.dyv.prototype={
$0(){var w=this.a
return w.l(new C.dye(w))},
$S:0}
C.dye.prototype={
$0(){return++this.a.ax},
$S:0}
C.dyw.prototype={
$1(d){var w=this.a
return w.l(new C.dyd(w,d))},
$S:8}
C.dyd.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dyo.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dyx.prototype={
$3(d,e,f){var w,v,u,t,s,r=null,q=this.a,p=q.d===d,o=A.p(12)
if(p)w=B.bW.j(0.18)
else w=q.c.a?B.ei:B.c
v=A.p(12)
if(p)u=B.bW
else u=(q.c.a?B.en:B.bN).j(0.85)
u=A.M(u,B.r,p?1.5:1)
if(p)t=B.bW
else t=q.c.a?B.bt:B.br
t=A.W(f,t,r,r,r,18)
if(p)s=B.bW
else s=q.c.a?B.bt:B.br
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,o,!0,A.db(r,A.x(A.a([t,B.at,A.c(e,r,r,r,r,r,r,A.n(r,r,s,r,r,r,r,r,r,r,r,11,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.m,r,B.e,B.j,0,B.p),r,r,B.b4,new A.q(w,r,u,v,r,r,B.o),B.eR,r,r,r,r,B.jx,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.dyy(q,d),r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
$S:z+51}
C.dyy.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.dyI.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dyH.prototype={
$1(d){return d.length!==0},
$S:3}
C.cgM.prototype={
$2(d,e){return new A.bt(B.a.i(J.l(d).toLowerCase()),J.l(e),x.fK)},
$S:99}
C.cgT.prototype={
$1(d){return d.aj()},
$S:z+5}
C.cgU.prototype={
$2(d,e){var w=J.b9(e,new C.cgS(),x.a)
w=A.A(w,w.$ti.k("ak.E"))
return new A.bt(d,w,x.d2)},
$S:z+53}
C.cgS.prototype={
$1(d){return d.aj()},
$S:z+12}
C.cgO.prototype={
$1(d){return C.an0(A.a4(d,x.N,x.z))},
$S:z+9}
C.cgP.prototype={
$1(d){return d.a.length!==0},
$S:z+3}
C.cgQ.prototype={
$1(d){return C.hpn(A.a4(d,x.N,x.z))},
$S:z+11}
C.cgR.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.cgY.prototype={
$1(d){return new A.aIx(d.f.length,d.a,d.b)},
$S:z+55}
C.cgZ.prototype={
$2(d,e){return B.a.aQ(d.c,e.c)},
$S:588}
C.cgV.prototype={
$1(d){return d.a===B.a.i(this.a)},
$S:z+3}
C.cgW.prototype={
$1(d){return d.cOY(C.Hy(d,this.a))},
$S:z+85}
C.e2X.prototype={
$1(d){return C.uB(d,this.a.a.c)},
$S:z+3}
C.e2Y.prototype={
$0(){var w=this.a
w.d=this.b
w.e=this.c},
$S:0}
C.e31.prototype={
$0(){var w=this.a
w.r=!0
w.f=this.b},
$S:0}
C.e32.prototype={
$0(){var w=this.a
w.r=!1
w.f=null},
$S:0}
C.e2U.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b2e(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zJ("No family trees to export yet.")
w=1
break}r=s.a
w=4
return A.b(M.r9(r.c,r.e),$async$$0)
case 4:s.zJ(p)
w=5
return A.b(s.KU(),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2V.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b2e(r.d,q,r.e,t.b),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zJ("Could not export this tree.")
w=1
break}r=s.a
w=4
return A.b(M.r9(r.c,r.e),$async$$0)
case 4:s.zJ(p)
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2W.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
n=o.a
m=n.c
w=7
return A.b(C.WV(n.d,m,n.e,r.b),$async$$0)
case 7:q=e
if(o.c==null){w=1
break}if(q==null){o.zJ("No family trees found in that backup.")
w=1
break}o.a.w.$0()
if(q.c)o.zJ("Restored "+q.a+" members on this phone (view only). Creator cloud data was not duplicated.")
else{n=q.a
m=q.b
l=q.b===1?"":"s"
o.zJ("Restored "+n+" members across "+m+" tree"+l+".")}w=8
return A.b(o.KU(),$async$$0)
case 8:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.ac(j)
o=r.a
if(o.c==null){w=1
break}o.zJ(B.a.ey(J.l(p),"StateError: ",""))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
C.e30.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b2d(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
r=s.c
if(r==null){w=1
break}if(p==null){s.zJ("No family trees to share yet, or cloud is unavailable.")
w=1
break}w=4
return A.b(A.a8(r,!1).cg(A.ek(new C.e3_(s,p),!0,null,x.H)),$async$$0)
case 4:s=s.a
w=5
return A.b(M.r9(s.c,s.e),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e3_.prototype={
$1(d){var w=this.b
return new C.a1d(this.a.a.c,w.b,w.a,w.c,null)},
$S:z+57}
C.e2Z.prototype={
$1(d){return D.hRz},
$S:z+58}
C.e34.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e35.prototype={
$1(d){var w=this.a
w=w.r?null:new C.e33(w,d)
return new A.C(B.d7,new C.bhA(this.b,d.c,d.a,w,null),null)},
$S:1997}
C.e33.prototype={
$0(){return this.a.Z_(this.b.b)},
$S:0}
C.e2P.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e2Q.prototype={
$0(){return this.a.d=!0},
$S:0}
C.e2R.prototype={
$0(){return this.a.e=!0},
$S:0}
C.e2S.prototype={
$0(){return this.a.d=!1},
$S:0}
C.e2T.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e36.prototype={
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
C.dPo.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+59}
C.dPp.prototype={
$0(){return B.d.gH(D.a7l)},
$S:z+60}
C.dPq.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c,t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
v=v.e
v===$&&A.d()
v=v.x
v===$&&A.d()
return A.b4(A.at(A.W(this.b.d,B.c.j(0.95),w,w,D.ddc,44),w,w,w),w,w,new C.bmp(u,t,v,w),B.aw)},
$S:57}
C.h0O.prototype={
$1(d){return A.pA(new C.h0N(this.a,d),!1,0.72,0.92,0.45,!1,null)},
$S:140}
C.h0N.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a,q=r?B.ei:B.c,p=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.tL,24)],x.V),o=r?B.en:B.bN
o=A.r(t,t,B.f,t,t,new A.q(o,t,t,A.p(99),t,t,B.o),t,4,t,t,t,t,t,40)
w=A.a([B.b3.j(0.25),B.bW.j(0.18)],x.O)
w=A.r(t,D.c_o,B.f,t,t,new A.q(t,t,t,A.p(12),t,new A.ab(B.a5,B.a9,B.x,w,t,t),B.o),t,40,t,t,t,t,t,40)
v=A.c("Choose a theme",t,t,t,t,t,t,A.n(t,t,r?B.aR:B.aD,t,t,t,t,t,t,t,t,17,t,t,B.u,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
return A.r(t,A.x(A.a([B.Y,o,new A.C(E.aoi,A.B(A.a([w,B.bc,A.E(A.x(A.a([v,A.c("Animated thumbnails for construction, grocery, and more.",t,t,t,t,t,t,A.n(t,t,r?B.bt:B.br,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.j,0,B.p),1)],u),B.m,t,B.e,B.j,0,t,t),t),A.E(A.jh(!0,t,e,B.y,D.fzy,new C.h0M(this.b,s),20,B.anM,t,B.ah,!1),1)],u),B.m,t,B.e,B.j,0,B.p),B.f,t,t,new A.q(q,t,t,B.lx,p,t,B.o),t,t,t,t,t,t,t,t)},
$S:122}
C.h0M.prototype={
$2(d,e){var w=null,v=D.a7l[e],u=A.p(16),t=A.p(16),s=this.b.a,r=A.M(s?B.en:B.bN,B.r,1),q=A.a([new A.ad(0,B.I,B.w.j(s?0.35:0.08),B.eI,8)],x.V),p=A.p(15),o=A.E(new C.a87(v.a,!0,w),1),n=s?B.js:B.ju,m=A.c(v.b,w,1,B.a2,w,w,w,A.n(w,w,s?B.aR:B.aD,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),l=x.p
return A.aI(!1,B.a4,!0,w,A.aM(!1,u,!0,A.eM(A.bB(p,A.x(A.a([o,A.r(w,A.x(A.a([m,A.c(v.c,w,1,B.a2,w,w,w,A.n(w,w,s?B.bt:B.br,w,w,w,w,w,w,w,w,10,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],l),B.B,w,B.e,B.j,0,B.p),B.f,n,w,w,w,w,w,w,B.jy,w,w,w)],l),B.al,w,B.e,B.j,0,B.p),B.ap),w,new A.q(w,w,r,t,q,w,B.o),w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.h0L(this.a,v),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)},
$S:85}
C.h0L.prototype={
$0(){A.a8(this.a,!1).P("ngmy:thumb:"+this.b.a)
return null},
$S:0}
C.cq9.prototype={
$0(){return this.a.ai2(this.b)},
$S:0}
C.h0b.prototype={
$1(d){return D.hMa},
$S:z+61}
C.h7F.prototype={
$1(d){var w=this
return new C.a31(w.a,w.b,w.c,w.d,null)},
$S:z+62}
C.h0f.prototype={
$1(d){return new C.a_R(this.a,null)},
$S:z+63}
C.h0e.prototype={
$1(d){return D.hNc},
$S:z+64}
C.dbf.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dbg.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.dbe(w,d))},
$S:36}
C.dbe.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dbh.prototype={
$1(d){return this.a.Lw()},
$S:2}
C.dbi.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dbb.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dbc.prototype={
$1(d){return this.a.Lw()},
$S:2}
C.dbd.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cIs.prototype={
$0(){},
$S:0}
C.cIy.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cIz.prototype={
$0(){return this.a.aRs(-1)},
$S:0}
C.cIA.prototype={
$1(d){return this.a.l(new C.cIx())},
$S:2}
C.cIx.prototype={
$0(){},
$S:0}
C.cIB.prototype={
$0(){return this.a.aRs(1)},
$S:0}
C.cIC.prototype={
$1(d){return this.a.l(new C.cIw())},
$S:2}
C.cIw.prototype={
$0(){},
$S:0}
C.cID.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.w===d,r=d==="other"?"Other":d
r=A.c(r,u,u,u,u,u,u,A.n(u,u,u,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=B.b3.j(0.2)
if(s)v=B.b3
else v=this.b.a?B.en:B.bN
return A.v1(u,u,B.b5,r,u,new C.cIv(t,d),B.wV,s,w,u,new A.az(v,1,B.r,-1),B.cy)},
$S:1998}
C.cIv.prototype={
$1(d){var w=this.a
return w.l(new C.cIt(w,this.b))},
$S:8}
C.cIt.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cIE.prototype={
$1(d){return this.a.l(new C.cIu())},
$S:2}
C.cIu.prototype={
$0(){},
$S:0}
C.cIF.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fnt.prototype={
$1(d){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length!==0)A.a8(this.b,!1).P(w)},
$S:2}
C.fnu.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fnv.prototype={
$0(){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0)return
A.a8(this.b,!1).P(w)},
$S:0}
C.fnr.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=q.a
v=w.d
u=w.f
t=q.gbDn()
w=w.e
s=A.p(B.n.D(v-1,0,v))
return A.b4(new A.C(D.bKe,new A.dS(A.r(r,q.a.c,B.f,r,r,new A.q(r,r,r,s,r,r,B.o),r,r,r,r,w,r,r,r),r),r),new C.bz9(p,v,this.b.a,u,t,r),r,r,B.aw)},
$S:57}
C.fns.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=B.dN.az(0,p)
p=A.p(12)
q=q.a.c
v=A.p(12)
u=A.p(12)
t=w*2.4
s=A.ap(B.b3,B.bW,w)
s.toString
s=A.a([B.b5,s,B.b3],x.O)
return A.aI(!1,B.a4,!0,p,A.aM(!1,v,!0,A.eM(D.eG7,r,new A.q(r,r,A.M(B.c.j(0.4),B.r,1.5),u,r,new A.ab(new A.dn(-1.2+t,-0.5),new A.dn(1.2-t,0.8),B.x,s,r,r),B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
$S:142}
C.fZs.prototype={
$1(d){return A.v(d.h(0,1))+","},
$S:58}
C.eVM.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVD.prototype={
$0(){return this.a.e=!0},
$S:0}
C.eVE.prototype={
$0(){return this.a.e=!1},
$S:0}
C.eVK.prototype={
$1(d){var w={},v=this.a.d
v===$&&A.d()
w.a=v.c
return new A.e5(new C.eVJ(w,this.b),null)},
$S:19}
C.eVJ.prototype={
$2(d,e){var w=null,v=this.b.a,u=v?B.ei:B.c,t=A.p(20),s=A.c("Project thumbnail",w,w,w,w,w,w,A.n(w,w,v?B.aR:B.aD,w,w,w,w,w,w,w,w,17,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),r=this.a,q=x.p
return A.eW(w,u,new A.C(B.ao9,A.x(A.a([s,B.ak,A.c("Tap circle for themes \xb7 tap frame for gallery",w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ad,C.hvr(new C.eVG(r,e),r.a),B.ay,A.B(A.a([A.E(A.ec(B.dF,new C.eVH(d),w),1),B.ar,A.E(A.bS(B.X2,w,new C.eVI(r,d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w)),1)],q),B.m,w,B.e,B.j,0,w,w)],q),B.al,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(t,B.a1),w)},
$S:103}
C.eVG.prototype={
$1(d){return this.b.$1(new C.eVF(this.a,d))},
$S:36}
C.eVF.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eVH.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eVI.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.eVL.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.U8(this.b)},
$S:0}
C.eVy.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.d,x.Q)
w.push(this.b)
v.d=u.bfz(w)},
$S:0}
C.eVC.prototype={
$1(d){return this.boS(d)},
boS(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.Mu(s.a.c,d),$async$$1)
case 3:s=s.c
if(s.e==null){w=1
break}A.kJ(s,d)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eVB.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.d
v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.eVA(this.b),v),v.k("K.E"))
u.d=t.bfz(w)},
$S:0}
C.eVA.prototype={
$1(d){return d.a!==this.a.a},
$S:z+22}
C.eVN.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.eVO.prototype={
$1(d){return this.a.bHs(d,this.b)},
$S:z+67}
C.eVz.prototype={
$0(){return this.a.abM(this.b)},
$S:0}
C.h7s.prototype={
$1(d){return new C.afm(this.a,this.b,this.c,null)},
$S:z+68}
C.eVQ.prototype={
$0(){return this.a.a13(this.b)},
$S:0}
C.eVR.prototype={
$0(){return this.a.Rz(this.b)},
$S:0}
C.eVS.prototype={
$0(){return this.a.FF(this.b)},
$S:0}
C.eVT.prototype={
$0(){return this.a.a14(this.b)},
$S:0}
C.eVP.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eVt.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVu.prototype={
$0(){return this.a.e="Could not create QR. Check your connection and try again."},
$S:0}
C.eVv.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eVx.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.d.qL(),$async$$0)
case 2:if(t.c!=null)t.l(new C.eVw(t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVw.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.eWf.prototype={
$2(d,e){return d+e.gyi()},
$S:z+71}
C.eWb.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eWc.prototype={
$0(){return this.a.f=!1},
$S:0}
C.eVX.prototype={
$1(d){var w,v=null,u=this.a.a,t=u?B.ei:B.c,s=A.p(24),r=A.r(v,D.c_Q,B.f,v,v,new A.q(B.aA.j(u?0.18:0.08),v,A.M(B.aA.j(0.28),B.r,1),v,v,v,B.a6),v,64,v,v,v,v,v,64),q=A.c("Clear all projects?",v,v,v,v,v,v,A.n(v,v,u?B.aR:B.aD,v,v,v,v,v,v,v,v,18,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),p=A.c("This permanently removes every worksheet project on this device. This cannot be undone.",v,v,v,v,v,v,A.n(v,v,u?B.bt:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,1.4,!0,v,v,v,v,v,v,v,v),B.K,v,v),o=u?B.aR:B.aD
u=u?B.en:B.bN
w=x.p
return A.eW(v,t,new A.C(B.Hy,A.x(A.a([r,B.aO,q,B.Q,p,B.dr,A.B(A.a([A.E(A.ec(B.qe,new C.eVV(d),A.dq(v,v,v,v,v,v,v,v,v,o,v,v,B.fm,v,new A.bc(A.p(14),B.a1),new A.az(u,1,B.r,-1),v,v,v,v)),1),B.ar,A.E(A.bS(D.hh4,v,new C.eVW(d),A.br(B.aA,v,v,v,v,v,B.fm,v,new A.bc(A.p(14),B.a1),v,v,v)),1)],w),B.m,v,B.e,B.j,0,v,v)],w),B.m,v,B.e,B.O,0,B.p),v),v,v,v,v,v,B.dh,v,new A.bc(s,B.a1),v)},
$S:44}
C.eVV.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.eVW.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.eW5.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=l.a,j=k?B.ei:B.c,i=A.p(28),h=A.a([new A.ad(0,B.I,B.w.j(k?0.35:0.08),B.fP,28)],x.V),g=k?D.dlh:AB.a6z,f=x.p
g=A.r(m,A.x(A.a([A.r(m,m,B.f,m,m,new A.q(B.c.j(0.45),m,m,A.p(99),m,m,B.o),m,4,m,m,m,m,m,40),B.ay,D.fsJ,B.at,new A.bJ(B.a5,m,m,A.c("Move worksheet projects between phones",m,m,m,m,m,m,A.n(m,m,B.c.j(0.82),m,m,m,m,m,m,m,m,12,m,m,B.cE,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m)],f),B.m,m,B.e,B.j,0,B.p),B.f,m,m,new A.q(m,m,m,m,m,new A.ab(B.aC,B.aH,B.x,g,m,m),B.o),m,m,m,m,E.aog,m,m,1/0)
w=A.c("IMPORT PROJECT",m,m,m,m,m,m,A.n(m,m,k?B.bt:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
v=this.a
u=A.B(A.a([A.E(v.b8E(B.b2,B.jF,new C.eW2(v,d),l,"Camera import","Scan QR"),1),B.ar,A.E(v.b8E(B.cD,S.zR,new C.eW3(v,d),l,".json backup","Upload file"),1)],f),B.m,m,B.e,B.j,0,m,m)
t=A.c("DANGER ZONE",m,m,m,m,m,m,A.n(m,m,k?B.bt:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
s=A.p(16)
r=B.aA.j(k?0.14:0.06)
q=A.p(16)
p=A.M(B.aA.j(0.28),B.r,1)
o=A.r(m,D.c_a,B.f,m,m,new A.q(B.aA.j(0.12),m,m,A.p(12),m,m,B.o),m,m,m,m,B.bX,m,m,m)
n=A.c("Clear all projects",m,m,m,m,m,m,A.n(m,m,k?B.aR:B.aD,m,m,m,m,m,m,m,m,m,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
n=A.E(A.x(A.a([n,A.c("Remove every project on this device",m,m,m,m,m,m,A.n(m,m,k?B.bt:B.br,m,m,m,m,m,m,m,m,12,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],f),B.B,m,B.e,B.j,0,B.p),1)
return A.bo(!0,new A.C(B.wQ,A.r(m,A.x(A.a([g,new A.C(B.aoa,A.x(A.a([w,B.Y,u,B.bI,t,B.Y,A.aI(!1,B.a4,!0,m,A.aM(!1,s,!0,A.r(m,A.B(A.a([o,B.bc,n,A.W(B.eT,k?B.bt:B.br,m,m,m,m)],f),B.m,m,B.e,B.j,0,m,m),B.f,m,m,new A.q(r,m,p,q,m,m,B.o),m,m,m,m,B.bH,m,m,1/0),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.eW4(v,d,l),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)],f),B.B,m,B.e,B.j,0,B.p),m)],f),B.m,m,B.e,B.O,0,B.p),B.ap,m,m,new A.q(j,m,m,i,h,m,B.o),m,m,m,m,m,m,m,m),m),!0,!1,B.ae,!0,!0)},
$S:27}
C.eW2.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("scan"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eW3.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("file"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eW4.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.P8(u.c),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eW0.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=this.b,o=p.a,n=o?B.ei:B.c,m=A.p(24),l=A.a([new A.ad(0,B.I,B.w.j(o?0.35:0.08),B.f5,24)],x.V),k=o?B.en:B.bN
k=A.r(q,q,B.f,q,q,new A.q(k,q,q,A.p(99),q,q,B.o),q,4,q,q,q,q,q,40)
w=A.p(12)
v=this.c
u=o?B.bt:B.br
u=A.bB(w,new A.a6(48,48,C.aT2(!0,A.p(12),48,R.PX,u,v.c,48),q),B.ap)
w=A.c(v.b,q,1,B.a2,q,q,q,A.n(q,q,o?B.aR:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
t=v.d.length
v=A.BA(v.gyi())
s=x.p
r=this.a
return A.bo(!0,new A.C(B.wQ,A.r(q,A.x(A.a([B.Y,k,new A.C(D.ao7,A.B(A.a([u,B.bc,A.E(A.x(A.a([w,A.c(""+t+" items \xb7 "+v,q,q,q,q,q,q,A.n(q,q,o?B.bt:B.br,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],s),B.B,q,B.e,B.j,0,B.p),1)],s),B.m,q,B.e,B.j,0,q,q),q),B.Cy,r.cr8(B.vd,B.b3,new C.eVZ(d),p,"QR code or backup file","Transfer project"),r.b5D(!0,B.ey,B.aA,new C.eW_(d),p,"Remove from this device","Delete project"),B.Y],s),B.m,q,B.e,B.O,0,B.p),B.f,q,q,new A.q(n,q,q,m,l,q,B.o),q,q,q,q,q,q,q,q),q),!0,!1,B.ae,!0,!0)},
$S:27}
C.eVZ.prototype={
$0(){A.a8(this.a,!1).P("transfer")
return null},
$S:0}
C.eW_.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
C.eW1.prototype={
$1(d){return this.boT(d)},
boT(d){var w=0,v=A.j(x.H),u=this,t
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.Mu(t.a.c,d),$async$$1)
case 2:w=3
return A.b(t.wO(),$async$$1)
case 3:return A.h(null,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eWi.prototype={
$0(){var w=this.a
w.a.bU()
w.l(new C.eWh(w))},
$S:0}
C.eWh.prototype={
$0(){return this.a.r++},
$S:0}
C.eWj.prototype={
$0(){var w=this.a
return w.l(new C.eWg(w))},
$S:0}
C.eWg.prototype={
$0(){return this.a.r++},
$S:0}
C.eVU.prototype={
$0(){var w=this.a.c
w.toString
return A.kJ(w,null)},
$S:0}
C.eVY.prototype={
$0(){return this.a.ckm(this.b)},
$S:0}
C.eWe.prototype={
$0(){var w=this.a
return w.l(new C.eWd(w,this.b))},
$S:0}
C.eWd.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eW8.prototype={
$0(){return this.a.wz("scan")},
$S:0}
C.eW9.prototype={
$0(){return this.a.wz("file")},
$S:0}
C.eWa.prototype={
$1(d){return this.a.cr9(d,this.b)},
$S:z+72}
C.eW7.prototype={
$0(){return this.a.FI(this.b)},
$S:0}
C.eW6.prototype={
$0(){return this.a.a1y(this.b,this.c)},
$S:0}
C.cHO.prototype={
$2(d,e){return d+e.c*e.d},
$S:z+73}
C.cHN.prototype={
$1(d){return d.aj()},
$S:z+74}
C.cHL.prototype={
$1(d){return C.hR6(A.a4(d,x.N,x.z))},
$S:z+75}
C.cHM.prototype={
$1(d){return d.a.length!==0},
$S:z+22}
C.fIc.prototype={
$1(d){return d.y===D.kU},
$S:z+3}
C.h8f.prototype={
$1(d){return C.aRJ(d,this.a)},
$S:z+3}
C.fFz.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.bTQ.prototype={
$1(d){return!d.as},
$S:z+1}
C.bTP.prototype={
$1(d){return d.aj()},
$S:z+23}
C.bTM.prototype={
$1(d){return C.hpp(A.a4(d,x.N,x.z))},
$S:z+24}
C.bTN.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bTO.prototype={
$1(d){return J.l(d)},
$S:14}
C.fvB.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.fqV.prototype={
$1(d){return C.heO(A.a4(d,x.N,x.z))},
$S:z+79}
C.fqW.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+10}
C.fqX.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.h0_.prototype={
$1(d){return J.l(d)},
$S:14}
C.h00.prototype={
$1(d){return d.a},
$S:z+81}
C.h01.prototype={
$1(d){return d.length!==0},
$S:3}
C.h02.prototype={
$1(d){return B.d.q(this.a,d.a)},
$S:z+10}
C.h03.prototype={
$1(d){return d.U8(null).aj()},
$S:z+82}
C.h8d.prototype={
$1(d){return d.a===this.a.a},
$S:z+10}
C.fIG.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.fMh.prototype={
$1(d){return C.an0(A.a4(d,x.N,x.z))},
$S:z+9}
C.fMi.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fMj.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fMk.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fMl.prototype={
$1(d){return C.uB(d,this.a)},
$S:z+3}
C.h_M.prototype={
$1(d){return C.uB(d,this.a)},
$S:z+3}
C.h88.prototype={
$1(d){return C.an0(A.a4(d,x.N,x.z))},
$S:z+9}
C.h89.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.h8a.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fIn.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.fIo.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.h8j.prototype={
$1(d){return!d.as},
$S:z+1}
C.fHS.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.fHT.prototype={
$1(d){var w,v=this.a
if(d.d!==v)return!1
w=this.b
if(w!=null)if(w.e===d.a||d.e===v)return!1
return!0},
$S:z+1}
C.fHU.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.h7G.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.fN8.prototype={
$1(d){return d.Q},
$S:z+15}
C.h_F.prototype={
$1(d){var w=d.d
return w==null||w.length===0},
$S:z+1}
C.fMe.prototype={
$1(d){return C.an0(A.a4(d,x.N,x.z))},
$S:z+9}
C.fMf.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fMg.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.h_A.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.frD.prototype={
$1(d){return d.length!==0},
$S:3}
C.frE.prototype={
$1(d){return C.hpp(A.a4(d,x.N,x.z))},
$S:z+24}
C.frF.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.frG.prototype={
$1(d){return B.a.i(J.l(d).toLowerCase())},
$S:14}
C.frH.prototype={
$1(d){return d.length!==0},
$S:3}
C.frV.prototype={
$2(d,e){return d.eK(new C.frW(e))},
$S:1999}
C.frW.prototype={
$1(d){$.am.$1("[family_trees] "+this.a+" fetch: "+A.v(d))
return B.cd},
$S:2000}
C.frS.prototype={
$1(d){return C.icR(d,this.a)},
$S:z+84}
C.frT.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.frU.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fwm.prototype={
$1(d){return d.a},
$S:z+56}
C.fwn.prototype={
$1(d){return d.length!==0},
$S:3}
C.fwo.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fzl.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fEM.prototype={
$1(d){return C.hBf(d,C.Hy(d,this.a))},
$S:z+5}
C.fEN.prototype={
$1(d){return C.hBg(d,C.Hy(d,this.a))},
$S:z+5};(function aliases(){var w=C.aCp.prototype
w.bwM=w.t
w=C.aAv.prototype
w.bwH=w.t
w=C.aHJ.prototype
w.bxa=w.t
w=C.aCq.prototype
w.bwN=w.t
w=C.aCs.prototype
w.bwO=w.t
w=C.aCt.prototype
w.bwP=w.t
w=C.aNS.prototype
w.bzx=w.t
w=C.aPU.prototype
w.bBL=w.t
w=C.aPV.prototype
w.bBM=w.t})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._instance_0i,t=a.installInstanceTearOff,s=a._static_1
w(C.aFj.prototype,"gco5","co6",28)
var r
w(r=C.aCo.prototype,"gcgU","cgV",65)
v(r,"gaPI","OG",0)
v(r,"gcwq","zv",0)
v(r,"gbPh","Pm",0)
v(r,"gcKZ","zK",0)
v(r,"gcq7","a2g",0)
v(r,"gbKE","P4",0)
v(r,"gbPF","Yt",0)
w(r,"gbUJ","bUK",78)
v(r,"gc58","Qc",0)
v(r,"gbEX","B4",0)
v(C.aCr.prototype,"gcKV","Gv",0)
v(r=C.amQ.prototype,"gbt7","bt8",2)
v(r,"gbt0","bt1",2)
v(r,"gcM2","cM3",2)
u(r,"gqF","kO",0)
u(r=C.akX.prototype,"gf7","fZ",2)
w(r,"gchW","chX",27)
u(C.avz.prototype,"gqF","kO",0)
v(r=C.azx.prototype,"gcXG","cXH",2)
u(r,"gqF","kO",0)
u(C.aLB.prototype,"gbt5","bt6",2)
v(C.amZ.prototype,"gCD","cMe",2)
u(r=C.amX.prototype,"gcMU","cMV",2)
u(r,"gqF","kO",0)
v(r=C.amT.prototype,"gbrY","brZ",2)
v(r,"gcS8","cS9",2)
u(r=C.amV.prototype,"gf7","fZ",2)
u(r,"giN","cLy",2)
v(r=C.amR.prototype,"gcLn","cLo",2)
u(r,"gbqR","jA",2)
v(r=C.aFR.prototype,"gahF","wQ",0)
v(r,"gcjB","a1q",0)
v(r,"gaTS","Jb",0)
v(r=C.aFO.prototype,"gcGP","a4t",0)
v(r,"gahF","wQ",0)
v(r,"gcup","a2Z",0)
v(r,"gcjw","b3V",2)
v(r,"gckz","a1E",0)
w(r,"gcgP","cgQ",35)
v(r,"gbPz","Jg",0)
v(r,"gcHX","cHY",2)
v(r,"gc6B","a_d",0)
w(r,"gcfl","cfm",36)
v(r,"gcjm","cjn",2)
v(r=C.aEi.prototype,"gccw","R3",0)
v(r,"gccx","ccy",2)
v(r,"gbM9","abp",0)
v(r=C.aFQ.prototype,"gbT8","YX",0)
v(r,"gc2x","ZA",0)
v(r,"gcAS","a3T",0)
v(r,"gcx_","a3s",0)
v(C.aFP.prototype,"gcwH","ajp",0)
v(C.auN.prototype,"gcfj","a11",0)
v(C.aB7.prototype,"ga4c","Lw",2)
v(C.aB6.prototype,"ga4c","Lw",2)
v(C.azJ.prototype,"ga4c","Lw",2)
v(r=C.aHj.prototype,"gb51","S3",0)
v(r,"gbDR","X8",0)
v(r,"gckn","cko",2)
w(C.aHi.prototype,"gcgb","cgc",69)
t(C.aHk.prototype,"gaTN",0,0,null,["$1","$0"],["Ja","bNp"],70,0,0)
s(C,"hJL","in6",23)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.aF,[C.aqu,C.uZ,C.nK,C.IH,C.agy,C.GS,C.v_,C.bUl,C.ts,C.bpT,C.an7,C.aeH,C.lM,C.bSX,C.auY,C.zL,C.alF,C.N9,C.bbj,C.aaK,C.biF,C.agF,C.aAL,C.agt,C.aLB,C.L8,C.GV,C.bhy,C.aLv,C.arV,C.dkb,C.mi,C.aW0,C.aW_,C.aU1,C.un,C.rI,C.lX,C.ia,C.le,C.aJt])
u(A.hi,[C.fRe,C.fRd,C.fRf,C.h0H,C.fDq,C.fDr,C.fDw,C.fOM,C.fOL,C.fOK,C.c9I,C.h1e,C.h16,C.h1i,C.fIv,C.dQ5,C.dQ0,C.dQ1,C.dPE,C.dPA,C.dQk,C.dQl,C.dQe,C.dQf,C.dQm,C.dQn,C.fJf,C.fMb,C.fMc,C.h_K,C.h87,C.fIm,C.h0l,C.djo,C.diH,C.diQ,C.dja,C.diM,C.diS,C.dj5,C.dj4,C.diJ,C.diW,C.diX,C.diV,C.djf,C.dje,C.dlb,C.dlc,C.dld,C.djC,C.djH,C.djG,C.cQQ,C.cQS,C.d9T,C.dah,C.dai,C.dal,C.dan,C.dao,C.dap,C.dar,C.das,C.bSH,C.bSB,C.fw3,C.h8_,C.h80,C.h81,C.h7X,C.h82,C.h83,C.h84,C.h7W,C.fJR,C.fZF,C.fFA,C.fN7,C.bNH,C.h8p,C.h_g,C.bLP,C.bLK,C.bLM,C.bLL,C.crP,C.crK,C.crL,C.crJ,C.crH,C.crM,C.cRU,C.cGN,C.cGQ,C.cGO,C.cGR,C.cGS,C.f7U,C.fib,C.bTt,C.bTn,C.bTr,C.bT4,C.e1v,C.e1s,C.e1t,C.e1r,C.e1x,C.bTl,C.bTb,C.bSW,C.bSV,C.bSR,C.bSS,C.bST,C.bSU,C.e3a,C.e2A,C.e2v,C.e1X,C.e2c,C.e2f,C.e2b,C.e2a,C.e2r,C.e2s,C.e2m,C.e1L,C.e2D,C.e2x,C.e1N,C.e1O,C.e1P,C.e1U,C.e1S,C.e1R,C.e26,C.e27,C.e21,C.e2K,C.e2G,C.djN,C.djO,C.fJj,C.fJk,C.fJl,C.fJh,C.fJi,C.fJo,C.fJp,C.fJq,C.fJm,C.fJn,C.dk6,C.djX,C.djS,C.dk1,C.dk2,C.dk5,C.djU,C.dk8,C.dk9,C.dka,C.fnY,C.eYC,C.dyb,C.dyl,C.dym,C.dyn,C.dyq,C.dyp,C.dyr,C.dyw,C.dyx,C.dyH,C.cgT,C.cgS,C.cgO,C.cgP,C.cgQ,C.cgR,C.cgY,C.cgV,C.cgW,C.e2X,C.e3_,C.e2Z,C.e35,C.e36,C.dPo,C.h0O,C.h0b,C.h7F,C.h0f,C.h0e,C.dbg,C.dbh,C.dbc,C.cIA,C.cIC,C.cID,C.cIv,C.cIE,C.fnt,C.fZs,C.eVK,C.eVG,C.eVC,C.eVA,C.eVO,C.h7s,C.eVX,C.eW5,C.eW0,C.eW1,C.eWa,C.cHN,C.cHL,C.cHM,C.fIc,C.h8f,C.fFz,C.bTQ,C.bTP,C.bTM,C.bTN,C.bTO,C.fqV,C.fqW,C.h0_,C.h00,C.h01,C.h02,C.h03,C.h8d,C.fIG,C.fMh,C.fMi,C.fMk,C.fMl,C.h_M,C.h88,C.h89,C.h8a,C.fIn,C.fIo,C.h8j,C.fHS,C.fHT,C.h7G,C.fN8,C.h_F,C.fMe,C.fMf,C.h_A,C.frD,C.frE,C.frF,C.frG,C.frH,C.frW,C.frS,C.frT,C.fwm,C.fwn,C.fzl,C.fEM,C.fEN])
u(A.av,[C.b0C,C.amO,C.aXi,C.a_q,C.bda,C.R9,C.a7m,C.tQ,C.IJ,C.bhw,C.bll,C.bzk,C.boB,C.af4,C.blk,C.af3,C.blj,C.aEj,C.aKy,C.af5,C.GQ,C.bhx,C.aei,C.bhv,C.bhA,C.b0A,C.auN,C.afm])
u(A.mY,[C.bdN,C.beZ,C.beQ,C.aJn,C.bkm,C.bpS,C.aXn,C.bdP,C.aCn,C.bdj,C.btY,C.bku,C.bjU,C.bk0,C.bhz,C.bgz,C.bmp,C.bz9])
u(A.iI,[C.h1b,C.h1c,C.h1d,C.h14,C.h15,C.h1g,C.h1h,C.dQh,C.dQ3,C.dQ6,C.dPL,C.dPM,C.dPN,C.dPK,C.dPS,C.dPJ,C.dPT,C.dPU,C.dPI,C.dPV,C.dPH,C.dPW,C.dPG,C.dPX,C.dPy,C.dPz,C.dPF,C.dPY,C.dPD,C.dPZ,C.dPC,C.dPO,C.dPB,C.dPP,C.dPx,C.dPQ,C.dPR,C.dQi,C.dQj,C.dQ7,C.dQ8,C.dQ9,C.dQa,C.dQb,C.dQc,C.dQd,C.dQp,C.dQg,C.fJg,C.diF,C.diD,C.diE,C.diG,C.djn,C.djc,C.dj9,C.diI,C.djd,C.diO,C.diP,C.diR,C.djb,C.diN,C.diT,C.djk,C.dj6,C.dj7,C.dj2,C.dj1,C.dj3,C.dj8,C.diY,C.dj_,C.dj0,C.diU,C.djg,C.djj,C.diK,C.diL,C.dla,C.dl9,C.dl8,C.dl7,C.dle,C.dl6,C.dlf,C.djD,C.djE,C.djF,C.djI,C.djB,C.djA,C.cQR,C.d9S,C.da4,C.da3,C.daj,C.da2,C.dak,C.da1,C.da0,C.dam,C.da_,C.dac,C.dab,C.dat,C.bSA,C.bSK,C.bSC,C.bSD,C.bSG,C.bSF,C.bSI,C.bSJ,C.bSE,C.bSy,C.bSz,C.bUd,C.bUe,C.bUf,C.bUg,C.bUh,C.bUi,C.bUj,C.h7Z,C.fZG,C.bLO,C.bLJ,C.bLH,C.bLI,C.bLG,C.crR,C.crS,C.crQ,C.crT,C.crV,C.crW,C.crX,C.crN,C.cGM,C.cGV,C.cGW,C.cGX,C.cGU,C.cGY,C.cGZ,C.cH_,C.cH0,C.cGP,C.cGT,C.bTJ,C.bTI,C.bTG,C.bTE,C.bTF,C.bTB,C.bTC,C.bTD,C.bTH,C.bTA,C.f7V,C.f7W,C.f7X,C.f7Y,C.f7Z,C.bTx,C.bTy,C.bTz,C.bTs,C.bTu,C.bTv,C.bTw,C.bTo,C.bT8,C.bT7,C.bT6,C.bT0,C.bT1,C.bT5,C.bT2,C.bT3,C.bT_,C.e1u,C.e1w,C.e1p,C.e1q,C.e1o,C.e1y,C.e1z,C.e1A,C.e1D,C.e1E,C.e1F,C.e1G,C.e1H,C.e1I,C.e1J,C.e1K,C.e1B,C.e1C,C.bTk,C.bTj,C.bTa,C.bT9,C.bTg,C.bTh,C.bTd,C.bTe,C.bTf,C.bTc,C.bSL,C.bSM,C.bSQ,C.bSP,C.bSO,C.bSN,C.e39,C.e38,C.e3b,C.e3c,C.e3d,C.e37,C.e3f,C.e3e,C.e2y,C.e2z,C.e2B,C.e1Y,C.e2e,C.e2d,C.e2g,C.e2u,C.e29,C.e2k,C.e2l,C.e2j,C.e2h,C.e2i,C.e2n,C.e2o,C.e2p,C.e2t,C.e1M,C.e2w,C.e1Q,C.e1T,C.e1V,C.e2C,C.e20,C.e1Z,C.e22,C.e23,C.e2_,C.e24,C.e28,C.e2L,C.e2M,C.e2E,C.e2H,C.e2I,C.e2J,C.e2O,C.e2F,C.e1W,C.djM,C.djL,C.djQ,C.dk_,C.djR,C.eYB,C.dyc,C.dy9,C.dya,C.dyk,C.dyj,C.dyi,C.dys,C.dyh,C.dyt,C.dyg,C.dyu,C.dyf,C.dyv,C.dye,C.dyd,C.dyo,C.dyy,C.dyI,C.e2Y,C.e31,C.e32,C.e2U,C.e2V,C.e2W,C.e30,C.e34,C.e33,C.e2P,C.e2Q,C.e2R,C.e2S,C.e2T,C.dPp,C.h0L,C.cq9,C.dbf,C.dbe,C.dbi,C.dbb,C.dbd,C.cIs,C.cIy,C.cIz,C.cIx,C.cIB,C.cIw,C.cIt,C.cIu,C.cIF,C.fnu,C.fnv,C.eVM,C.eVD,C.eVE,C.eVF,C.eVH,C.eVI,C.eVL,C.eVy,C.eVB,C.eVN,C.eVz,C.eVQ,C.eVR,C.eVS,C.eVT,C.eVP,C.eVt,C.eVu,C.eVv,C.eVx,C.eVw,C.eWb,C.eWc,C.eVV,C.eVW,C.eW2,C.eW3,C.eW4,C.eVZ,C.eW_,C.eWi,C.eWh,C.eWj,C.eWg,C.eVU,C.eVY,C.eWe,C.eWd,C.eW8,C.eW9,C.eW7,C.eW6])
u(A.ah,[C.aqH,C.Uv,C.a0d,C.a0h,C.a0f,C.a_M,C.amP,C.akW,C.avy,C.azw,C.amY,C.amW,C.amS,C.WS,C.amU,C.Uw,C.arY,C.arS,C.a0W,C.arW,C.a1d,C.a1e,C.a87,C.a_R,C.a_Q,C.a_g,C.a31,C.GE,C.azC,C.auM,C.auG,C.auL,C.Pq])
u(A.ai,[C.aFj,C.bhq,C.aCo,C.bhP,C.aCr,C.beX,C.aCp,C.aAv,C.aHJ,C.azx,C.aCt,C.aCs,C.aCq,C.bmL,C.amV,C.amR,C.aFR,C.aFO,C.aEi,C.aFQ,C.aFP,C.bmM,C.aNS,C.aB7,C.aB6,C.azJ,C.bzc,C.aPU,C.aPV,C.aHj,C.bo6,C.aHi,C.bAX])
u(A.jf,[C.dQ2,C.dQ4,C.dQ_,C.dQo,C.fMd,C.bSx,C.djm,C.djl,C.diZ,C.djh,C.dji,C.djJ,C.bUk,C.bUc,C.bSY,C.bSZ,C.h7Y,C.h8o,C.bLN,C.crU,C.crO,C.crI,C.f8_,C.bTm,C.bTp,C.bTq,C.dt4,C.bTi,C.e2q,C.e25,C.e2N,C.djZ,C.djY,C.djW,C.dk0,C.dk3,C.dk4,C.djP,C.djT,C.djV,C.dk7,C.cgM,C.cgU,C.cgZ,C.dPq,C.h0N,C.h0M,C.fnr,C.fns,C.eVJ,C.eWf,C.cHO,C.fvB,C.fqX,C.fMj,C.fHU,C.fMg,C.frV,C.frU,C.fwo])
u(A.lY,[C.a2w,C.agH,C.a2P,C.a0G,C.adj,C.aMi,C.II,C.an_,C.cHP,C.cHQ])
t(C.amQ,C.aCp)
t(C.akX,C.aAv)
t(C.avz,C.aHJ)
t(C.bhu,C.aCt)
t(C.amZ,C.bhu)
t(C.bht,C.aCs)
t(C.amX,C.bht)
t(C.bhs,C.aCq)
t(C.amT,C.bhs)
t(C.bmq,C.aNS)
t(C.bza,C.aPU)
t(C.bzb,C.aPV)
t(C.aHk,C.bAX)
t(C.bbx,A.bbk)
t(C.bzd,A.a7N)
t(C.bbw,C.bzd)
w(C.aCp,A.cl)
w(C.aAv,A.cl)
w(C.aHJ,A.f3)
w(C.aCq,A.cl)
v(C.bhs,C.agt)
w(C.aCs,A.cl)
v(C.bht,C.agt)
w(C.aCt,A.cl)
v(C.bhu,C.agt)
w(C.aNS,A.f3)
w(C.aPU,A.cl)
w(C.aPV,A.cl)
v(C.bAX,A.eS)
v(C.bzd,A.jv)})()
A.j9(b.typeUniverse,JSON.parse('{"b0C":{"av":[],"w":[]},"bdN":{"aC":[]},"aqH":{"ah":[],"w":[]},"aFj":{"ai":["aqH"]},"Uv":{"ah":[],"w":[]},"amO":{"av":[],"w":[]},"aXi":{"av":[],"w":[]},"bhq":{"ai":["Uv"]},"a0d":{"ah":[],"w":[]},"a0h":{"ah":[],"w":[]},"a0f":{"ah":[],"w":[]},"a_M":{"ah":[],"w":[]},"aCo":{"ai":["a0d"]},"bhP":{"ai":["a0h"]},"aCr":{"ai":["a0f"]},"a_q":{"av":[],"w":[]},"beZ":{"aC":[]},"beQ":{"aC":[]},"beX":{"ai":["a_M"]},"aJn":{"aC":[]},"bkm":{"aC":[]},"bda":{"av":[],"w":[]},"amP":{"ah":[],"w":[]},"amQ":{"ai":["amP"]},"bpS":{"aC":[]},"aXn":{"aC":[]},"akW":{"ah":[],"w":[]},"avy":{"ah":[],"w":[]},"azw":{"ah":[],"w":[]},"akX":{"ai":["akW"]},"bdP":{"aC":[]},"R9":{"av":[],"w":[]},"aCn":{"aC":[]},"avz":{"ai":["avy"]},"bdj":{"aC":[]},"azx":{"ai":["azw"]},"amY":{"ah":[],"w":[]},"amW":{"ah":[],"w":[]},"amS":{"ah":[],"w":[]},"amZ":{"ai":["amY"]},"btY":{"aC":[]},"amX":{"ai":["amW"]},"bku":{"aC":[]},"amT":{"ai":["amS"]},"bjU":{"aC":[]},"WS":{"ah":[],"w":[]},"amU":{"ah":[],"w":[]},"Uw":{"ah":[],"w":[]},"a7m":{"av":[],"w":[]},"bk0":{"aC":[]},"tQ":{"av":[],"w":[]},"IJ":{"av":[],"w":[]},"bmL":{"ai":["WS"]},"amV":{"ai":["amU"]},"amR":{"ai":["Uw"]},"arY":{"ah":[],"w":[]},"arS":{"ah":[],"w":[]},"a0W":{"ah":[],"w":[]},"af5":{"av":[],"w":[]},"aFR":{"ai":["arY"]},"aFO":{"ai":["arS"]},"bhw":{"av":[],"w":[]},"bhz":{"aC":[]},"bll":{"av":[],"w":[]},"bgz":{"aC":[]},"bzk":{"av":[],"w":[]},"boB":{"av":[],"w":[]},"aEi":{"ai":["a0W"]},"af4":{"av":[],"w":[]},"blk":{"av":[],"w":[]},"af3":{"av":[],"w":[]},"blj":{"av":[],"w":[]},"aEj":{"av":[],"w":[]},"aKy":{"av":[],"w":[]},"GQ":{"av":[],"w":[]},"arW":{"ah":[],"w":[]},"a1d":{"ah":[],"w":[]},"a1e":{"ah":[],"w":[]},"aFQ":{"ai":["arW"]},"bhx":{"av":[],"w":[]},"aei":{"av":[],"w":[]},"bhv":{"av":[],"w":[]},"bhA":{"av":[],"w":[]},"aFP":{"ai":["a1d"]},"bmM":{"ai":["a1e"]},"b0A":{"av":[],"w":[]},"a87":{"ah":[],"w":[]},"bmq":{"ai":["a87"]},"bmp":{"aC":[]},"auN":{"av":[],"w":[]},"a_R":{"ah":[],"w":[]},"a_Q":{"ah":[],"w":[]},"a_g":{"ah":[],"w":[]},"a31":{"ah":[],"w":[]},"aB7":{"ai":["a_R"]},"aB6":{"ai":["a_Q"]},"azJ":{"ai":["a_g"]},"bzc":{"ai":["a31"]},"GE":{"ah":[],"w":[]},"azC":{"ah":[],"w":[]},"bza":{"ai":["GE"]},"bzb":{"ai":["azC"]},"bz9":{"aC":[]},"auM":{"ah":[],"w":[]},"aHj":{"ai":["auM"]},"afm":{"av":[],"w":[]},"auG":{"ah":[],"w":[]},"auL":{"ah":[],"w":[]},"bo6":{"ai":["auG"]},"aHi":{"ai":["auL"]},"Pq":{"ah":[],"w":[]},"aHk":{"ai":["Pq"],"eS":[]},"bbw":{"jv":[],"fo":[]}}'))
A.RI(b.typeUniverse,JSON.parse('{"agt":1}'))
var y={q:'\nSWAHILI THAT REAL SWAHILI SPEAKERS USE (critical): translate the MEANING and write the way a Swahili speaker in Tanzania, Kenya or eastern Congo would say it. NEVER translate word for word. Many English phrases have no literal Swahili twin and sound strange or are not understood if copied. Examples:\n- "family tree" is NOT "mti wa familia": say "ukoo" (the family line), "nasaba", or "historia ya ukoo wetu". "family book" -> "kitabu cha familia" or "kitabu cha ukoo".\n- ancestors -> "mababu" / "wazee wa zamani"; grandparents -> "babu na bibi"; great-grandparent -> "babu/bibi mkubwa"; descendants -> "wazao" / "vizazi vyetu"; generation -> "kizazi"; heritage / legacy -> "urithi", "mila na desturi"; bloodline -> "ukoo", "damu moja"; roots -> "asili yetu".\n- relatives: cousin -> "binamu"; father\'s brother -> "baba mdogo" / "baba mkubwa"; mother\'s brother -> "mjomba"; father\'s sister -> "shangazi"; mother\'s sister -> "mama mdogo" / "mama mkubwa"; nephew or niece -> "mpwa"; in-laws -> "wakwe"; brother- or sister-in-law -> "shemeji"; spouse -> "mke" (wife) / "mume" (husband) / "mwenzi wake"; firstborn -> "mzaliwa wa kwanza" / "kifungua mimba"; last-born -> "kitinda mimba"; elders -> "wazee"; clan -> "ukoo" / "kabila".\n- life events: was born -> "alizaliwa"; passed away / died -> "alifariki" / "alifariki dunia"; he married -> "alimuoa", she married -> "aliolewa na"; raised -> "alilea"; moved -> "alihamia"; blessing -> "baraka"; memories -> "kumbukumbu"; story -> "hadithi" / "simulizi"; chapter -> "sura"; page -> "ukurasa"; "our family" -> "familia yetu".\n- Use everyday words, short clear sentences and natural word order. If an idea has no good Swahili word, explain it simply instead of inventing a word. Never use a rare or strange word you are not sure about.\n- WRITE AS A NATIVE AUTHOR, NOT AS A TRANSLATOR. Build every sentence the Swahili way (short, clear, with the right subject and tense markers) and join ideas with "na", "kisha", "baadaye", "hivyo", "ndipo". Never keep the shape of an English sentence.\n- KEEP IT PLAIN AND WARM. Drop flowery English phrases and pictures that do not work in Swahili ("the tree grew wider", "bloodlines shaped nations", "carried great destinies", "sacred story", "anchors the beginning") and say the plain fact instead. Never add big claims that the facts do not give.\n- Correct Swahili grammar: noun-class agreement (mtoto mmoja, watoto watatu, kijiji kimoja, vijiji vitatu), tenses (a-li- past, a-na- now, a-ta- future, a-me- done) and the right "wa / cha / la / ya / za / vya".\n- Write people\'s names with normal capitals (Ikungu Ele, Muteleka), never in ALL CAPITALS. Place names and dates stay as they are.\n- Example. English: "Through Ekama Pele the family grew, and he had three children: Muteleka, Bembesile and Nyakasi Ebulo." Good Swahili: "Familia iliendelea kukua kupitia Ekama Pele, aliyepata watoto watatu: Muteleka, Bembesile na Nyakasi Ebulo." Bad, word for word (never write like this): "Kupitia Ekama Pele, mti ulikua mpana zaidi, ukizaa watoto watatu wa msingi."\n',z:"AI is not available right now. Please try again later.",k:"No internet connection. Try again when you are online.",B:'PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".',A:"The AI could not do that just now. Nothing was changed.",y:"The AI could not translate the book. Nothing was changed."}
var x=(function rtii(){var w=A.as
return{e2:w("aU1"),cq:w("mC"),Q:w("rI"),r:w("bl<m,m>"),c5:w("aW_"),dY:w("aW0"),fH:w("N9"),de:w("alF"),dN:w("Ni<G>"),gc:w("EM<G>"),A:w("f0<m?>"),e:w("IH"),B:w("nK"),P:w("ia"),df:w("lM"),k:w("le"),x:w("ax<~>"),Z:w("N<a5c>"),V:w("N<ad>"),C:w("N<rI>"),O:w("N<u>"),c:w("N<N9>"),b:w("N<alF>"),ac:w("N<f0<m?>>"),I:w("N<nK>"),u:w("N<ia>"),J:w("N<lM>"),_:w("N<le>"),cl:w("N<ax<ag<a7<m,@>>>>"),R:w("N<n3>"),eU:w("N<ag<+(F,F)>>"),ez:w("N<a7<m,aF>>"),gE:w("N<a7<m,m>>"),Y:w("N<a7<m,@>>"),fD:w("N<n8>"),bp:w("N<p1>"),g:w("N<k>"),ar:w("N<auY>"),v:w("N<hd>"),gy:w("N<aaK>"),L:w("N<+(m,m)>"),G:w("N<+(F,F)>"),E:w("N<+(F,~())>"),bd:w("N<+(m,G,P)>"),bF:w("N<+count,id,name(G,m,m)>"),F:w("N<d0>"),s:w("N<m>"),cF:w("N<aw>"),aS:w("N<kv>"),dT:w("N<bbj>"),p:w("N<w>"),h:w("N<fo>"),D:w("N<lX>"),f9:w("N<aAL>"),cC:w("N<biF>"),fp:w("N<GS>"),M:w("N<L8>"),gZ:w("N<aJt>"),gA:w("N<agy>"),e4:w("N<agF>"),dE:w("N<aLv>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),d4:w("N<m?>"),eF:w("cA<ai<ah>>"),d:w("ag<nK>"),do:w("ag<ia>"),cg:w("ag<lM>"),ax:w("ag<le>"),fO:w("ag<a7<m,@>>"),cz:w("ag<+(m,m)>"),bC:w("ag<+count,id,name(G,m,m)>"),dy:w("ag<m>"),er:w("ag<aw>"),gk:w("ag<lX>"),j:w("ag<@>"),fK:w("bt<m,m>"),d2:w("bt<m,ag<a7<m,@>>>"),a:w("a7<m,@>"),f:w("a7<@,@>"),gv:w("O<m,IK>"),cM:w("O<G,m>"),w:w("iK"),g2:w("t3"),bV:w("aqu"),fL:w("cu"),K:w("aF"),dc:w("hd"),fo:w("PL<G>"),fz:w("+(m,m)"),ei:w("+scope,text(m,m)"),bn:w("+games,limit(P,G)"),d9:w("+dx,hidden(F,ag<ia>)"),cs:w("+count,id,name(G,m,m)"),N:w("m"),fT:w("i7<ia>"),ec:w("i7<m>"),gW:w("rr<F>"),X:w("bp<F>"),bW:w("dE"),W:w("b8<m>"),b4:w("b8<G>"),cI:w("jk<m>"),da:w("jk<m?>"),av:w("X<zL>"),U:w("X<m>"),l:w("w"),gF:w("fo"),fA:w("lX"),cc:w("GV"),bw:w("af3<m?>"),cy:w("La"),q:w("lj"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),eK:w("ag<le>?"),m:w("arV?"),cT:w("k?"),h5:w("+(m,m)?"),eo:w("+code,qrPayload,usesRemaining(m,m,G)?"),he:w("+qrPayload,token,usesRemaining(m,m,G)?"),gG:w("+members,trees,viewOnly(G,G,P)?"),az:w("oz?"),T:w("m?"),aD:w("dE?"),o:w("lX?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b7B=new A.bb(B.fQ,B.bJ,B.fQ,B.bJ)
D.aff=new A.bb(B.fQ,B.hU,B.fQ,B.hU)
D.b7Q=new A.bb(B.kb,B.bJ,B.bJ,B.bJ)
D.b7U=new A.az(B.cW,1.4,B.r,-1)
D.b80=new A.az(B.af,1,B.r,-1)
D.afM=new A.aZ(140,1/0,0,1/0)
D.b9f=new A.aZ(0,1/0,64,1/0)
D.b9j=new A.aZ(0,84,0,1/0)
D.afU=new A.aZ(130,1/0,0,1/0)
D.aEH=w([B.nw,B.t2,B.c],x.O)
D.caN=new A.ab(B.aC,B.aH,B.x,D.aEH,null,null)
D.ba0=new A.q(null,null,null,null,null,D.caN,B.o)
D.dkE=w([B.b3,B.bW],x.O)
D.ccM=new A.ab(B.aZ,B.b0,B.x,D.dkE,null,null)
D.baj=new A.q(null,null,null,null,null,D.ccM,B.o)
D.Zq=new A.u(1,0.0784313725490196,0.0784313725490196,0.16862745098039217,B.q)
D.fA=new A.u(1,0.16470588235294117,0.08235294117647059,0.0392156862745098,B.q)
D.doZ=w([B.dD,D.Zq,D.fA],x.O)
D.ca5=new A.ab(B.aZ,B.b0,B.x,D.doZ,null,null)
D.bb2=new A.q(null,null,null,null,null,D.ca5,B.o)
D.fK6=new A.I(!0,B.bV,null,null,null,null,34,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjA=new A.D("?",null,D.fK6,null,null,null,null,null,null,null,null,null)
D.beR=new A.cw(B.A,null,null,D.hjA,null)
D.WU=new A.I(!0,null,null,null,null,null,70,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2f=new A.D("\ud83c\udf33",null,D.WU,null,null,null,null,null,null,null,null,null)
D.agF=new A.cw(B.A,null,null,D.h2f,null)
D.h4S=new A.D("\ud83c\udfc6",null,AC.WD,null,null,null,null,null,null,null,null,null)
D.bf0=new A.cw(B.A,null,null,D.h4S,null)
D.bgP=new A.fm(null,null,null,null,null,E.kk,null,null,null,null)
D.agG=new A.cw(B.A,null,null,D.bgP,null)
D.kM=new A.u(1,0.984313725490196,0.9529411764705882,0.8784313725490196,B.q)
D.fKG=new A.I(!0,D.kM,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3U=new A.D("No books on the shelf yet.",null,D.fKG,null,null,null,null,null,null,null,null,null)
D.eG8=new A.C(B.nJ,D.h3U,null)
D.bfh=new A.cw(B.A,null,null,D.eG8,null)
D.fRF=new A.I(!0,D.fA,null,null,null,null,16,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hku=new A.D("\ud83d\ude8c  On the road\u2026",null,D.fRF,null,null,null,null,null,null,null,null,null)
D.eGK=new A.C(B.ct,D.hku,null)
D.bfJ=new A.cw(B.A,null,null,D.eGK,null)
D.aZ9=new A.D("\ud83e\uddfa",null,D.WU,null,null,null,null,null,null,null,null,null)
D.bfZ=new A.cw(B.A,null,null,D.aZ9,null)
D.h7a=new A.D("\ud83c\udfad",null,D.WU,null,null,null,null,null,null,null,null,null)
D.bgb=new A.cw(B.A,null,null,D.h7a,null)
D.bgc=new A.cw(B.A,null,null,Ad.Zd,null)
D.ah_=new A.u(1,0.8980392156862745,0.39215686274509803,0.3568627450980392,B.q)
D.ah7=new A.u(1,0.08627450980392157,0.18823529411764706,0.12156862745098039,B.q)
D.biq=new A.u(1,0.058823529411764705,0.1607843137254902,0.13333333333333333,B.q)
D.bix=new A.u(1,0.16862745098039217,0.08627450980392157,0.03137254901960784,B.q)
D.biJ=new A.u(1,0.16862745098039217,0.14901960784313725,0.34509803921568627,B.q)
D.biL=new A.u(1,0.7098039215686275,0.40784313725490196,0.22745098039215686,B.q)
D.biN=new A.u(1,0.2901960784313726,0.22745098039215686,0.16470588235294117,B.q)
D.biV=new A.u(1,0.47843137254901963,0.22745098039215686,0.09411764705882353,B.q)
D.lz=new A.u(1,0.7058823529411765,0.3254901960784314,0.16470588235294117,B.q)
D.biZ=new A.u(0.6666666666666666,0,0,0.06274509803921569,B.q)
D.bj3=new A.u(1,0.12156862745098039,0.23921568627450981,0.16862745098039217,B.q)
D.bj5=new A.u(1,0.07058823529411765,0.03137254901960784,0.01568627450980392,B.q)
D.bj6=new A.u(1,0.3568627450980392,0.4823529411764706,0.6509803921568628,B.q)
D.lA=new A.u(1,0.1803921568627451,0.6078431372549019,0.30980392156862746,B.q)
D.bjH=new A.u(1,0.12156862745098039,0.2,0.12549019607843137,B.q)
D.BY=new A.u(1,0.47843137254901963,0.2901960784313726,0.1411764705882353,B.q)
D.bjR=new A.u(1,0.8862745098039215,0.7529411764705882,0.4392156862745098,B.q)
D.bka=new A.u(1,1,0.9568627450980393,0.8235294117647058,B.q)
D.bkd=new A.u(1,1,0.7764705882352941,0.4196078431372549,B.q)
D.bkj=new A.u(1,0.16470588235294117,0.35294117647058826,0.22745098039215686,B.q)
D.bkr=new A.u(1,0.2901960784313726,0.20784313725490197,0.1568627450980392,B.q)
D.ahL=new A.u(1,0.2901960784313726,0.24705882352941178,0.2901960784313726,B.q)
D.bkx=new A.u(1,0.30980392156862746,0.6392156862745098,0.8901960784313725,B.q)
D.ZD=new A.u(1,0.5411764705882353,0.48627450980392156,0.4,B.q)
D.ahO=new A.u(1,0.10196078431372549,0.0784313725490196,0.19607843137254902,B.q)
D.bkH=new A.u(1,0.12941176470588237,0.11764705882352941,0.2901960784313726,B.q)
D.ZF=new A.u(1,0.7490196078431373,0.9019607843137255,1,B.q)
D.bl2=new A.u(1,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.ahY=new A.u(1,0.12156862745098039,0.07450980392156863,0.043137254901960784,B.q)
D.bls=new A.u(0.13333333333333333,0.7215686274509804,0.6901960784313725,1,B.q)
D.blH=new A.u(1,0.043137254901960784,0.043137254901960784,0.12549019607843137,B.q)
D.bm5=new A.u(1,1,0.47843137254901963,0.10196078431372549,B.q)
D.bmg=new A.u(1,0.48627450980392156,0.41568627450980394,0.27450980392156865,B.q)
D.Gj=new A.u(1,0.8509803921568627,0.8235294117647058,0.7529411764705882,B.q)
D.bmI=new A.u(1,0.8980392156862745,0.8627450980392157,0.7843137254901961,B.q)
D.bmL=new A.u(1,0.10196078431372549,0.16470588235294117,0.22745098039215686,B.q)
D.bmP=new A.u(1,0.23137254901960785,0.13725490196078433,0.0784313725490196,B.q)
D.ais=new A.u(1,0.47843137254901963,0.35294117647058826,0.1803921568627451,B.q)
D.bn6=new A.u(1,0.1411764705882353,0.10588235294117647,0.24705882352941178,B.q)
D.bnc=new A.u(1,0.5411764705882353,0.35294117647058826,0.16470588235294117,B.q)
D.bni=new A.u(1,0.35294117647058826,0.26666666666666666,0.1411764705882353,B.q)
D.aiw=new A.u(1,0.788235294117647,0.5215686274509804,0.16862745098039217,B.q)
D.bnr=new A.u(1,0.2901960784313726,0.2627450980392157,0.3137254901960784,B.q)
D.bnT=new A.u(1,0.6039215686274509,0.47843137254901963,0.33725490196078434,B.q)
D.bo1=new A.u(1,0.16470588235294117,0.11372549019607843,0.10588235294117647,B.q)
D.bo3=new A.u(1,0.4196078431372549,0.30980392156862746,0.2,B.q)
D.bo9=new A.u(1,0.22745098039215686,0.16862745098039217,0.3607843137254902,B.q)
D.aiN=new A.u(1,0.7215686274509804,0.7372549019607844,0.8470588235294118,B.q)
D.boP=new A.u(0.3333333333333333,1,0.9529411764705882,0.7686274509803922,B.q)
D.aja=new A.u(1,0.5411764705882353,0.41568627450980394,0.2823529411764706,B.q)
D.bpM=new A.u(1,0.22745098039215686,0.058823529411764705,0.06274509803921569,B.q)
D.ajn=new A.u(1,0.9137254901960784,0.8470588235294118,0.7058823529411765,B.q)
D.bq8=new A.u(1,1,0.6039215686274509,0.12156862745098039,B.q)
D.Gw=new A.u(1,0.2901960784313726,0.17254901960784313,0.0784313725490196,B.q)
D.bqe=new A.u(1,0.7215686274509804,0.7372549019607844,0.7843137254901961,B.q)
D.bqo=new A.u(1,0.16470588235294117,0.17254901960784313,0.41568627450980394,B.q)
D.bqq=new A.u(1,0.35294117647058826,0.12156862745098039,0.12156862745098039,B.q)
D.ajq=new A.u(1,0.22745098039215686,0.35294117647058826,0.20392156862745098,B.q)
D.bqJ=new A.u(1,0.08627450980392157,0.2196078431372549,0.12156862745098039,B.q)
D.bqL=new A.u(1,0.09411764705882353,0.08627450980392157,0.2196078431372549,B.q)
D.bqO=new A.u(1,0.9607843137254902,0.9411764705882353,0.8784313725490196,B.q)
D.ajy=new A.u(1,0.10196078431372549,0.06274509803921569,0.09411764705882353,B.q)
D.a_q=new A.u(1,0.10196078431372549,0.058823529411764705,0.03137254901960784,B.q)
D.brb=new A.u(1,0.5411764705882353,0.41568627450980394,0.2196078431372549,B.q)
D.brw=new A.u(1,1,0.7058823529411765,0.32941176470588235,B.q)
D.brB=new A.u(1,0.9568627450980393,1,0.6901960784313725,B.q)
D.ajK=new A.u(1,1,0.5411764705882353,0.11764705882352941,B.q)
D.brI=new A.u(1,0.4196078431372549,0.2901960784313726,0.22745098039215686,B.q)
D.a_u=new A.u(1,0.7058823529411765,0.47058823529411764,0.22745098039215686,B.q)
D.bs5=new A.u(1,0.4196078431372549,0.35294117647058826,0.22745098039215686,B.q)
D.bs6=new A.u(1,0.9098039215686274,0.9333333333333333,0.9607843137254902,B.q)
D.GE=new A.u(1,0.47843137254901963,0.24313725490196078,0.11372549019607843,B.q)
D.bsT=new A.u(1,0.2901960784313726,0.22745098039215686,0.11764705882352941,B.q)
D.bts=new A.u(1,0.1843137254901961,0.36470588235294116,0.22745098039215686,B.q)
D.btz=new A.u(1,1,0.7686274509803922,0.4196078431372549,B.q)
D.btD=new A.u(0,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.qD=new A.u(1,1,0.9529411764705882,0.8627450980392157,B.q)
D.btN=new A.u(1,0.8980392156862745,0.25882352941176473,0.10588235294117647,B.q)
D.btR=new A.u(1,0.08235294117647059,0.11372549019607843,0.16862745098039217,B.q)
D.btY=new A.u(0.4,1,0.9450980392156862,0.7215686274509804,B.q)
D.bu_=new A.u(1,0.4196078431372549,0.2901960784313726,0.16470588235294117,B.q)
D.aks=new A.u(1,0.7098039215686275,0.396078431372549,0.11372549019607843,B.q)
D.akw=new A.u(1,0.8509803921568627,0.6980392156862745,0.4196078431372549,B.q)
D.GK=new A.u(1,0.5411764705882353,0.35294117647058826,0.2,B.q)
D.a_Q=new A.u(0.13333333333333333,0.7215686274509804,0.6039215686274509,0.35294117647058826,B.q)
D.akF=new A.u(1,0.3568627450980392,0.22745098039215686,0.13333333333333333,B.q)
D.bva=new A.u(1,0.23137254901960785,0.16470588235294117,0.4196078431372549,B.q)
D.bvp=new A.u(1,1,0.6039215686274509,0.1803921568627451,B.q)
D.bvQ=new A.u(1,1,0.9411764705882353,0.6274509803921569,B.q)
D.bvZ=new A.u(1,0.788235294117647,0.6274509803921569,0.30980392156862746,B.q)
D.al5=new A.u(1,0.8470588235294118,0.796078431372549,0.6901960784313725,B.q)
D.a00=new A.u(1,0.4196078431372549,0.35294117647058826,0.34509803921568627,B.q)
D.bwb=new A.u(1,0.4196078431372549,0.2901960784313726,0.2196078431372549,B.q)
D.bwq=new A.u(1,0.34509803921568627,0.3764705882352941,0.43137254901960786,B.q)
D.a06=new A.u(1,0.22745098039215686,0.16470588235294117,0.13333333333333333,B.q)
D.bwJ=new A.u(1,0.8509803921568627,0.7843137254901961,0.6274509803921569,B.q)
D.bwY=new A.u(1,0.5450980392156862,0.17254901960784313,0.23137254901960785,B.q)
D.a0a=new A.u(1,0.06666666666666667,0.058823529411764705,0.16470588235294117,B.q)
D.bx2=new A.u(1,0.8509803921568627,0.3843137254901961,0.3568627450980392,B.q)
D.alp=new A.u(1,1,0.9098039215686274,0.6901960784313725,B.q)
D.alr=new A.u(1,0.3568627450980392,0.22745098039215686,0.07058823529411765,B.q)
D.bxm=new A.u(1,0.8509803921568627,0.7607843137254902,0.611764705882353,B.q)
D.aly=new A.u(1,0.10196078431372549,0.1411764705882353,0.2,B.q)
D.bxT=new A.u(1,0.9019607843137255,0.8117647058823529,0.6274509803921569,B.q)
D.bxX=new A.u(1,0.5411764705882353,0.47843137254901963,0.4,B.q)
D.by3=new A.u(1,0.8509803921568627,1,0.41568627450980394,B.q)
D.byc=new A.u(1,0.10196078431372549,0.10196078431372549,0.12156862745098039,B.q)
D.byk=new A.u(1,0.29411764705882354,0.4196078431372549,0.47843137254901963,B.q)
D.byX=new A.u(1,0.8980392156862745,0.7529411764705882,0.47843137254901963,B.q)
D.bzs=new A.u(1,0.9607843137254902,0.8705882352941177,0.7019607843137254,B.q)
D.fZ3=new A.D("None \u2014 root ancestor",null,null,null,null,null,null,null,null,null,null,null)
D.bCY=new A.f0(null,D.fZ3,B.fJ,null,x.A)
D.h71=new A.D("None",null,null,null,null,null,null,null,null,null,null,null)
D.bD_=new A.f0(null,D.h71,B.fJ,null,x.A)
D.bDs=new A.bh(38e5)
D.bEa=new A.iJ(0,10,0,10)
D.bEu=new A.iJ(0,4,0,4)
D.bEx=new A.R(0,4,5,0)
D.bEM=new A.R(10,10,14,10)
D.bEW=new A.iJ(10,4,10,4)
D.bF4=new A.iJ(10,8,10,8)
D.bF5=new A.R(10,8,8,8)
D.bFB=new A.R(12,6,12,2)
D.bFT=new A.R(14,0,14,6)
D.bFX=new A.R(14,10,6,6)
D.bFY=new A.R(14,12,14,0)
D.bG1=new A.R(14,12,14,8)
D.bG4=new A.R(14,12,8,14)
D.bG8=new A.iJ(14,14,14,14)
D.anq=new A.R(14,4,14,14)
D.bGr=new A.R(14,6,14,40)
D.bGu=new A.R(14,8,14,30)
D.bGL=new A.R(16,14,16,18)
D.bGR=new A.R(16,2,16,10)
D.bH1=new A.R(16,6,16,30)
D.bH3=new A.R(16,6,16,8)
D.bHi=new A.R(18,10,18,4)
D.bHk=new A.R(18,12,18,0)
D.bHq=new A.R(18,14,12,4)
D.ao7=new A.R(18,16,18,8)
D.bHJ=new A.R(18,20,18,22)
D.bHO=new A.R(18,30,18,30)
D.bI4=new A.R(20,10,12,20)
D.bI6=new A.R(20,11,20,11)
D.bIi=new A.R(20,18,16,18)
D.bIj=new A.R(20,18,20,6)
D.bJ9=new A.R(24,32,24,28)
D.bJa=new A.R(24,36,24,32)
D.bJd=new A.R(26,26,24,14)
D.bJq=new A.R(2,4,2,8)
D.bJu=new A.R(30,0,30,0)
D.bJF=new A.R(38,22,22,22)
D.aoB=new A.R(40,24,24,24)
D.bJI=new A.iJ(40,40,40,40)
D.bJK=new A.R(46,30,30,30)
D.bKc=new A.R(56,40,40,40)
D.bKe=new A.R(1.25,1.25,1.25,1.25)
D.bKf=new A.R(60,0,60,0)
D.bKj=new A.R(6,14,6,16)
D.bKm=new A.R(6,4,12,0)
D.bKq=new A.R(6,6,10,2)
D.bKw=new A.iJ(7,3,7,3)
D.bL2=new A.R(5,1.5,5,1.5)
D.bLd=new A.R(6,2.5,6,2.5)
D.heU=new A.D("Family Games",null,B.jM,null,null,null,null,null,null,null,null,null)
D.fXI=new A.D("Quizzes, stories by the fire and tests made from the people in this tree. Win Family Stars.",null,B.WM,null,null,null,null,null,null,null,null,null)
D.cM9=w([D.heU,D.fXI],x.p)
D.bAr=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.cM9,null)
D.bLE=new A.bz(1,B.b6,D.bAr,null)
D.hj7=new A.D("Signature",null,B.o9,null,null,null,null,null,null,null,null,null)
D.bLH=new A.bz(1,B.b6,D.hj7,null)
D.hbw=new A.D("MADE BY THE ONE WHO PLANTED THE TREE",null,W.u0,null,null,null,null,null,null,null,null,null)
D.bMd=new A.bz(1,B.b6,D.hbw,null)
D.hgf=new A.D("Tell the AI what to fix",null,B.dl,null,null,null,null,null,null,null,null,null)
D.bMu=new A.bz(1,B.b6,D.hgf,null)
D.hid=new A.D("Worksheets",null,B.aYK,null,null,null,null,null,null,null,null,null)
D.fSA=new A.I(!0,E.ahu,null,null,null,null,13,B.cE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hh2=new A.D("Track your project spending",null,D.fSA,null,null,null,null,null,null,null,null,null)
D.db1=w([D.hid,B.at,D.hh2],x.p)
D.bA5=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.db1,null)
D.bMA=new A.bz(1,B.b6,D.bA5,null)
D.fNu=new A.I(!0,E.kk,null,null,null,null,18,B.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYg=new A.D("FAMILY LIBRARY",null,D.fNu,null,null,null,null,null,null,null,null,null)
D.bMQ=new A.bz(1,B.b6,D.fYg,null)
D.Pz=new C.IH("leather","","",0,"gold",25,"middle","double","leather","",!0,"classic")
D.wX=new C.II(0,"male")
D.oC=new C.II(1,"female")
D.zh=new C.II(2,"unknown")
D.uW=new C.an_(0,"owner")
D.PA=new C.an_(1,"editor")
D.kU=new C.an_(2,"viewer")
D.aqA=new A.Z(61199,"MaterialIcons",!1)
D.bSg=new A.Z(61504,"MaterialIcons",!1)
D.bSh=new A.Z(61505,"MaterialIcons",!1)
D.bSk=new A.Z(61587,"MaterialIcons",!1)
D.bTn=new A.Z(63034,"MaterialIcons",!0)
D.bTF=new A.Z(63153,"MaterialIcons",!1)
D.bU_=new A.Z(63334,"MaterialIcons",!1)
D.bU8=new A.Z(63429,"MaterialIcons",!1)
D.asU=new A.Z(984520,"MaterialIcons",!1)
D.bSV=new A.Z(62776,"MaterialIcons",!1)
D.bWB=new A.ae(D.bSV,26,B.b5,null,null,null)
D.bRb=new A.Z(57648,"MaterialIcons",!1)
D.bWW=new A.ae(D.bRb,14,B.c,null,null,null)
D.bXd=new A.ae(B.a3s,17,null,null,null,null)
D.bXk=new A.ae(B.Q5,null,B.bW,null,null,null)
D.bXK=new A.ae(E.a3I,null,null,null,null,null)
D.bXN=new A.ae(B.j3,18,E.kk,null,null,null)
D.a3r=new A.Z(62044,"MaterialIcons",!1)
D.bXT=new A.ae(D.a3r,null,B.b3,null,null,null)
D.bY_=new A.ae(B.zv,18,B.c,null,null,null)
D.bYG=new A.ae(B.e7,16,null,null,null,null)
D.bYO=new A.ae(D.a3r,32,B.b3,null,null,null)
D.bZ6=new A.ae(E.aqB,18,B.cW,null,null,null)
D.c_a=new A.ae(B.I2,22,B.aA,null,null,null)
D.c_o=new A.ae(B.e7,22,B.b5,null,null,null)
D.c_B=new A.ae(A0.a3x,22,B.c,null,null,null)
D.c_H=new A.ae(B.v3,52,B.c,null,null,null)
D.c_Q=new A.ae(B.I2,30,B.aA,null,null,null)
D.c08=new A.ae(B.HZ,null,B.c,null,null,null)
D.atz=new A.ae(B.vd,22,B.c,null,null,null)
D.c0h=new A.ae(B.e7,17,null,null,null,null)
D.c0F=new A.ae(B.zJ,26,B.cW,null,null,null)
D.c1p=new A.ae(B.a3Q,16,null,null,null,null)
D.c29=new A.ae(B.v3,24,B.c,null,null,null)
D.c2f=new A.ae(B.Q3,20,B.Ef,null,null,null)
D.c2k=new A.ae(B.HR,null,B.bW,null,null,null)
D.c2s=new A.ae(B.j3,18,B.c,null,null,null)
D.c3V=new A.ae(B.ey,16,B.af,null,null,null)
D.c45=new A.ae(D.a3r,20,B.b3,null,null,null)
D.atZ=new A.ae(B.fW,20,null,null,null,null)
D.c4E=new A.ae(B.cF,18,D.kM,null,null,null)
D.c4V=new A.ae(B.zI,28,B.c,null,null,null)
D.c55=new A.ae(B.PT,null,B.iE,null,null,null)
D.c5p=new A.ae(B.zI,24,B.c,null,null,null)
D.c5O=new A.ae(B.v3,null,B.b3,null,null,null)
D.c5P=new A.ae(B.lI,20,B.cW,null,null,null)
D.c67=new A.ae(B.a3s,16,null,null,null,null)
D.c7z=new A.ej(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B.jx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.f3,!0,null,null,null,null)
D.auI=new C.a7m(10,null)
D.c84=new C.a7m(12,null)
D.c85=new C.a7m(14,null)
D.dtq=w([B.bs,B.b3,B.fq,B.b5],x.O)
D.c9d=new A.ab(B.aC,B.aH,B.x,D.dtq,null,null)
D.bsF=new A.u(1,0.5411764705882353,0.35294117647058826,0.16862745098039217,B.q)
D.bz3=new A.u(1,0.23137254901960785,0.13725490196078433,0.07058823529411765,B.q)
D.d78=w([D.bsF,D.bz3],x.O)
D.c9q=new A.ab(B.aZ,B.b0,B.x,D.d78,null,null)
D.dmO=w([B.fC,B.hJ,B.fq],x.O)
D.c9w=new A.ab(B.aC,B.aH,B.x,D.dmO,null,null)
D.akk=new A.u(1,0.16470588235294117,0.09019607843137255,0.047058823529411764,B.q)
D.bj7=new A.u(1,0.08627450980392157,0.043137254901960784,0.0196078431372549,B.q)
D.d9B=w([D.akk,D.bj7],x.O)
D.ca6=new A.ab(B.aZ,B.b0,B.x,D.d9B,null,null)
D.bmY=new A.u(1,0.2901960784313726,0.16470588235294117,0.08235294117647059,B.q)
D.aDZ=w([D.bmY,D.akk],x.O)
D.cak=new A.ab(B.aC,B.aH,B.x,D.aDZ,null,null)
D.aj2=new A.u(1,0.6039215686274509,0.3176470588235294,0.1568627450980392,B.q)
D.bpE=new A.u(1,0.35294117647058826,0.16470588235294117,0.07058823529411765,B.q)
D.dlQ=w([D.aj2,D.bpE],x.O)
D.caY=new A.ab(B.a5,B.a9,B.x,D.dlQ,null,null)
D.dBa=w([B.bA,B.nv],x.O)
D.cb_=new A.ab(B.aZ,B.b0,B.x,D.dBa,null,null)
D.bsA=new A.u(1,0.9137254901960784,0.8509803921568627,0.7019607843137254,B.q)
D.dC8=w([D.bsA,D.kM,D.kM,K.Oa],x.O)
D.dF3=w([0,0.07,0.9,1],x.n)
D.cbs=new A.ab(B.a5,B.a9,B.x,D.dC8,D.dF3,null)
D.cbz=new A.ab(B.aC,B.aH,B.x,B.aFq,null,null)
D.d4z=w([B.ax,D.lz],x.O)
D.cbA=new A.ab(B.a5,B.a9,B.x,D.d4z,null,null)
D.dAI=w([B.b5,B.b3,B.bW],x.O)
D.ccy=new A.ab(B.aC,B.aH,B.x,D.dAI,null,null)
D.cgS=w([10,20,30],x.t)
D.cqR=w([-1,-0.4,0.3,1],x.n)
D.cyn=w([B.bs,B.b5,B.fC],x.O)
D.cyv=w([B.bj,B.ax,B.kN],x.O)
D.cyy=w(["\xd7","\xf7","100","0","\u221e","%"],x.s)
D.czh=w([30,140,262,360],x.n)
D.bqU=new A.u(1,0.07058823529411765,0.20784313725490197,0.1803921568627451,B.q)
D.cES=w([D.bqU,E.ajU],x.O)
D.eAH=new A.k(1,2)
D.fvJ=new A.d0(B.ba,D.eAH,3)
D.aAO=w([D.fvJ],x.F)
D.cMr=w([B.hg,B.ck,B.fK],x.O)
D.cPj=w([B.bQ,B.bx,B.bu],x.O)
D.bNG=new C.uZ("classic","Classic leather","Gold-edged brown leather",D.aDZ,E.kk,E.kk,"\u2766",B.K,!0,!1,!1,!1)
D.bia=new A.u(1,0.23137254901960785,0.12156862745098039,0.054901960784313725,B.q)
D.bxH=new A.u(1,0.10980392156862745,0.058823529411764705,0.027450980392156862,B.q)
D.dcU=w([D.bia,D.bxH],x.O)
D.ajW=new A.u(1,0.9490196078431372,0.8235294117647058,0.47843137254901963,B.q)
D.bNB=new C.uZ("ornate","Ornate gold","Double gold border and flourishes",D.dcU,D.ajW,D.ajW,"\u2726",B.K,!0,!0,!0,!1)
D.bmt=new A.u(1,0.9647058823529412,0.9137254901960784,0.7843137254901961,B.q)
D.btl=new A.u(1,0.9019607843137255,0.8274509803921568,0.6392156862745098,B.q)
D.d3f=w([D.bmt,D.btl],x.O)
D.bNA=new C.uZ("parchment","Parchment","Old paper with dark ink",D.d3f,D.GE,L.j0,"\u2767",B.K,!0,!1,!1,!0)
D.ah9=new A.u(1,0.984313725490196,0.9686274509803922,0.9333333333333333,B.q)
D.bvN=new A.u(1,0.9450980392156862,0.9176470588235294,0.8588235294117647,B.q)
D.dyG=w([D.ah9,D.bvN],x.O)
D.bql=new A.u(1,0.6039215686274509,0.5607843137254902,0.47058823529411764,B.q)
D.bv4=new A.u(1,0.16862745098039217,0.16862745098039217,0.16862745098039217,B.q)
D.bND=new C.uZ("minimal","Clean paper","Plain and elegant, like a printed book",D.dyG,D.bql,D.bv4,"",B.K,!0,!0,!1,!0)
D.bNF=new C.uZ("midnight","Midnight","Deep blue with silver stars",I.aEi,B.cI,B.cn,"\u2727",B.K,!0,!0,!1,!1)
D.bNz=new C.uZ("emerald","Emerald library","Green cloth, title on the left",O.aBe,E.kk,B.h0,"\u25c6",B.aP,!0,!1,!1,!1)
D.bwk=new A.u(1,0.24705882352941178,0.0392156862745098,0.0392156862745098,B.q)
D.dwB=w([B.eF,D.bwk],x.O)
D.brH=new A.u(1,0.9411764705882353,0.6588235294117647,0.7215686274509804,B.q)
D.bsY=new A.u(1,0.9882352941176471,0.9058823529411765,0.9254901960784314,B.q)
D.bNE=new C.uZ("rose","Rose vintage","Burgundy with rose-gold lettering",D.dwB,D.brH,D.bsY,"\u2740",B.K,!0,!1,!0,!1)
D.dBK=w([B.cq,F.mV],x.O)
D.bNC=new C.uZ("modern","Modern","Dark, bold, left-aligned",D.dBK,B.aI,B.c,"",B.aP,!1,!0,!1,!1)
D.a5I=w([D.bNG,D.bNB,D.bNA,D.bND,D.bNF,D.bNz,D.bNE,D.bNC],A.as("N<uZ>"))
D.cSk=w(["Nairobi","Lagos","Accra","Kampala","Dar es Salaam","Kigali","Addis Ababa","Dakar"],x.s)
D.dBx=w(["I am because we are","Good morning","Big river","Come and eat"],x.s)
D.bNR=new C.lM('What does "Ubuntu" mean?',D.dBx,0,"Ubuntu means a person is a person through other people.","Listen, children. Ubuntu is an old word: I am because we are. Nobody grows alone.","culture",20)
D.d5l=w(["Bibi","Babu","Dada","Kaka"],x.s)
D.bNU=new C.lM("In Swahili, what do we call a grandmother?",D.d5l,0,"Bibi is grandmother. Babu is grandfather.","Your grandmother is Bibi, and your grandfather is Babu. Say it with respect.","culture",20)
D.d5c=w(["Babu","Mama","Baba","Dada"],x.s)
D.bNP=new C.lM("In Swahili, what do we call a grandfather?",D.d5c,0,"Babu is grandfather.","Babu is the grandfather, the one who keeps the old stories.","culture",20)
D.d6G=w(["Dada","Kaka","Bibi","Mtoto"],x.s)
D.bNT=new C.lM("What is a sister called in Swahili?",D.d6G,0,"Dada is sister. Kaka is brother.","A sister is Dada and a brother is Kaka. Brothers and sisters carry each other.","culture",20)
D.dci=w(["Kaka","Dada","Babu","Mzee"],x.s)
D.bNQ=new C.lM("What is a brother called in Swahili?",D.dci,0,"Kaka is brother.","A brother is Kaka. Look after your Kaka and your Dada.","culture",20)
D.d5b=w(["Baba","Mama","Bibi","Kaka"],x.s)
D.bO0=new C.lM("Which word means father in Swahili?",D.d5b,0,"Baba is father and Mama is mother.","Baba is father and Mama is mother. They are the roots of the home.","culture",20)
D.dCN=w(["Unity is strength","Rain is coming","The market is open","The night is long"],x.s)
D.bO_=new C.lM('"Umoja ni nguvu" means...',D.dCN,0,"Together we are strong.","Umoja ni nguvu: unity is strength. One stick breaks, but a bundle of sticks does not.","culture",20)
D.dzo=w(["Little by little fills the measure","Big rivers need bridges","Cows love green grass","Fire needs wood"],x.s)
D.bO1=new C.lM('"Haba na haba hujaza kibaba" teaches us...',D.dzo,0,"Small steps add up to great things.","Haba na haba hujaza kibaba: little by little fills the measure. Patience builds a family.","culture",20)
D.d9K=w(["Everyone helps to raise the children","Villages must be big","Children build houses","Only parents teach"],x.s)
D.bNZ=new C.lM('The African saying "It takes a village to raise a child" means...',D.d9K,0,"Aunts, uncles, elders and neighbours all help.","It takes a whole village to raise a child. Aunties, uncles, elders and neighbours all teach.","culture",20)
D.dD5=w(["The elders","The market","The river","The drum"],x.s)
D.bNV=new C.lM("Who is the traditional keeper of the family stories?",D.dD5,0,"Elders hold the memory of the family.","The elders are a library that walks. When an elder is gone, a library burns, so we listen while we can.","culture",20)
D.cWE=w(["To share stories and wisdom","To race each other","To hide from the sun","To count cows"],x.s)
D.bNS=new C.lM("Why do families sit round the fire at night?",D.cWE,0,"The fire is where the old teach the young.","At night we sit round the fire. The flames are warm, and the stories are warmer.","culture",20)
D.dBM=w(["Let us all pull together","A kind of fish","A long road","A rain dance"],x.s)
D.bNX=new C.lM('What does "Harambee" mean?',D.dBM,0,"Harambee: everyone pulls together.","Harambee! It means let us all pull together, like many hands on one rope.","culture",20)
D.dfx=w(["An elder","A baby","A market","A cow"],x.s)
D.bNW=new C.lM('"Mzee" is a respectful word for...',D.dfx,0,"We honour our Mzee.","Mzee is how we greet an elder with honour. We bow our heads and listen.","culture",20)
D.dwq=w(["Respect for an elder","Hunger","Sleepiness","A race"],x.s)
D.bNY=new C.lM('What does "Shikamoo" show?',D.dwq,0,"Children greet elders with Shikamoo, and the elder answers Marahaba.","Shikamoo is how a child greets an elder, and the elder says Marahaba. Respect travels both ways.","culture",20)
D.aB9=w([D.bNR,D.bNU,D.bNP,D.bNT,D.bNQ,D.bO0,D.bO_,D.bO1,D.bNZ,D.bNV,D.bNS,D.bNX,D.bNW,D.bNY],x.J)
D.d04=w([90,360],x.n)
D.d2N=w([B.bW,B.bm],x.O)
D.bso=new A.u(1,0.9372549019607843,0.9647058823529412,0.9372549019607843,B.q)
D.d3v=w([D.ah9,D.bso],x.O)
D.d4h=w([-1,-0.3,0.4,1],x.n)
D.d5h=w([0,0.45,0.72,0.92,1],x.n)
D.bmn=new A.u(1,0.054901960784313725,0.10196078431372549,0.09019607843137255,B.q)
D.d5F=w([D.bmn,B.by],x.O)
D.bk5=new A.u(1,0.4196078431372549,0.1803921568627451,0.37254901960784315,B.q)
D.alK=new A.u(1,0.8784313725490196,0.5411764705882353,0.27058823529411763,B.q)
D.d6k=w([B.dD,D.bk5,D.alK],x.O)
D.d7t=w([B.bd,B.fz,B.pm],x.O)
D.bn0=new A.u(1,0.23137254901960785,0.16862745098039217,0.20392156862745098,B.q)
D.buX=new A.u(1,0.22745098039215686,0.1568627450980392,0.1411764705882353,B.q)
D.bjL=new A.u(1,0.1411764705882353,0.09019607843137255,0.0784313725490196,B.q)
D.d7z=w([D.bn0,D.buX,D.bjL],x.O)
D.d7W=w(["Rewrite the whole book in natural, professional Swahili","Correct the spelling in the whole book",'Change the word "tree" to the right Swahili word',"Use simple words everyone understands","Make every page a little shorter"],x.s)
D.d84=w(["Really, Babu?","Eh! I did not know that.","Tell us more!","Wow...","Mmm, I see.","Ooh, that is a good one."],x.s)
D.hOq=new C.aeH(78,424,48,44,56)
D.hOo=new C.aeH(214,396,34,34,42)
D.hOp=new C.aeH(442,452,56,50,64)
D.aC8=w([D.hOq,D.hOo,D.hOp],A.as("N<aeH>"))
D.d8F=w(["Farmer","Teacher","Nurse","Driver","Builder","Trader","Doctor","Tailor"],x.s)
D.bj0=new A.u(1,0.4196078431372549,0.19607843137254902,0.08627450980392157,B.q)
D.boO=new A.u(1,0.2901960784313726,0.13333333333333333,0.06274509803921569,B.q)
D.dF_=w([D.aj2,D.bj0,D.boO],x.O)
D.bNH=new C.v_("leather","Leather",D.dF_,"vintage")
D.dgF=w([B.de,B.Gv,Ap.ZV],x.O)
D.bNO=new C.v_("midnight","Midnight",D.dgF,"starry")
D.d7u=w([B.eQ,B.eq,B.lB],x.O)
D.bNN=new C.v_("forest","Forest",D.d7u,"story")
D.dHf=w([B.eG,B.eF,B.kl],x.O)
D.bNK=new C.v_("burgundy","Burgundy",D.dHf,"royal")
D.cOO=w([B.ax,B.mP,B.nm],x.O)
D.bNL=new C.v_("royal","Royal",D.cOO,"royal")
D.dai=w([B.bx,B.cq,F.mV],x.O)
D.bNI=new C.v_("charcoal","Charcoal",D.dai,"geo")
D.dF9=w([B.ch,B.e2,B.yG],x.O)
D.bNM=new C.v_("sunset","Sunset",D.dF9,"sunset")
D.dFW=w([B.fz,B.yI,B.ZZ],x.O)
D.bNJ=new C.v_("ocean","Ocean",D.dFW,"band")
D.Aa=w([D.bNH,D.bNO,D.bNN,D.bNK,D.bNL,D.bNI,D.bNM,D.bNJ],A.as("N<v_>"))
D.daP=w(["classic","ornate","parchment","minimal","midnight","emerald","rose","modern"],x.s)
D.dbu=w([B.ao,B.aM,B.a_],x.O)
D.dd0=w([B.eF,B.eq,B.de,B.jr,B.wA,B.cW,B.jV,B.cS,B.df],x.O)
D.dd1=w(["Make the cover dark blue with silver letters","Put the title at the top and make it bigger","Use a star sky and a heart picture","Add our family name under the title"],x.s)
D.fvK=new A.d0(B.dK,B.dU,8)
D.ddc=w([D.fvK],x.F)
D.des=w([B.cb,B.e2,B.kj],x.O)
D.bkV=new A.u(1,0.0196078431372549,0.03137254901960784,0.12156862745098039,B.q)
D.bp5=new A.u(1,0.22745098039215686,0.16470588235294117,0.3843137254901961,B.q)
D.btg=new A.u(1,0.5411764705882353,0.2901960784313726,0.3686274509803922,B.q)
D.deJ=w([D.bkV,G.akq,D.bp5,D.btg,D.alK],x.O)
D.df2=w(["each","pcs","boxes","bags","hours","days","sq ft","gallons","lbs","ft","other"],x.s)
D.dfj=w(["Yes! \ud83c\udf89","Hongera!","We did it!","Eeh, well done!"],x.s)
D.bim=new A.u(1,0.8509803921568627,0.6431372549019608,0.2549019607843137,B.q)
D.bop=new A.u(1,0.5411764705882353,0.35294117647058826,0.11764705882352941,B.q)
D.dfS=w([D.bim,D.aiw,D.bop],x.O)
D.dgA=w([B.cb,B.hK],x.O)
D.dgG=w([G.np,B.ie,G.ahj,B.cU],x.O)
D.dij=w([B.cU,G.np,B.ie,D.lA,B.cU],x.O)
D.dj2=w([B.aW,B.Cf,B.yy],x.O)
D.eYy=new A.y(-0.65,0.6)
D.fb3=new A.y(-0.2,0.95)
D.fcm=new A.y(0.25,0.95)
D.f18=new A.y(0.7,0.6)
D.fcY=new A.y(1,0.1)
D.djU=w([AD.VC,D.eYy,D.fb3,D.fcm,D.f18,D.fcY],x.G)
D.brc=new A.u(1,0.5411764705882353,0.35294117647058826,0.2823529411764706,B.q)
D.bxz=new A.u(1,0.4196078431372549,0.25098039215686274,0.20392156862745098,B.q)
D.blX=new A.u(1,0.24705882352941178,0.1450980392156863,0.18823529411764706,B.q)
D.dk0=w([D.brc,D.bxz,D.blX],x.O)
D.dk6=w([B.bO,B.c7,B.dM,B.aW],x.O)
D.dkF=w([B.i_,B.ch,B.wx],x.O)
D.dl4=w(["kahoot","fire","catch","plant","who","journey","lineup","school"],x.s)
D.dlh=w([B.fC,B.cW],x.O)
D.bsJ=new A.u(1,0.1411764705882353,0.2980392156862745,0.21176470588235294,B.q)
D.dlL=w([D.bsJ,D.ah7],x.O)
D.dlX=w([B.cR,B.fB,B.fL],x.O)
D.dm8=w([B.aI,B.bm,B.de],x.O)
D.dmL=w([B.em,B.dm,B.eq],x.O)
D.dn8=w([B.dY,B.de,B.Gv],x.O)
D.dnc=w([B.bv,B.mM,B.df],x.O)
D.dnu=w(["\ud83e\udd47","\ud83e\udd48","\ud83e\udd49"],x.s)
D.brX=new A.u(1,0.6352941176470588,0.4745098039215686,0.24313725490196078,B.q)
D.bq4=new A.u(1,0.27450980392156865,0.20392156862745098,0.12156862745098039,B.q)
D.dnR=w([D.brX,D.ais,D.bq4],x.O)
D.doI=w(["7","3","+","42","\u03c0","\u2211"],x.s)
D.dpQ=w([1,0,7,6,3,2],x.t)
D.a6I=w(["leather","linen","plain","stars","rays"],x.s)
D.dq1=w([0.5,2,3.6],x.n)
D.dqC=w(["Pole, child. Listen again:","Do not worry. Even elders learn twice:","Eh, so close! Remember:"],x.s)
D.bVP=new A.Z(983781,"MaterialIcons",!1)
D.aDD=w([B.Q5,B.hA,B.kV,B.ij,F.at_,B.Ie,B.qZ,D.bVP,I.asF,B.Dt,B.r3,B.mZ],A.as("N<Z>"))
D.a6M=w(["double","single","corners","none"],x.s)
D.bNw=new C.zL("Little Seed","\ud83c\udf31",0)
D.bNy=new C.zL("Young Listener","\ud83d\udc42",40)
D.bNx=new C.zL("Storyteller","\ud83e\ude98",120)
D.bNv=new C.zL("Village Pride","\ud83c\udfe1",300)
D.bNt=new C.zL("Keeper of Roots","\ud83c\udf33",700)
D.bNu=new C.zL("Elder of the Fire","\ud83d\udd25",1500)
D.aDF=w([D.bNw,D.bNy,D.bNx,D.bNv,D.bNt,D.bNu],A.as("N<zL>"))
D.drT=w([B.cV,B.br,B.cS],x.O)
D.ds9=w([],x.C)
D.E0=w([],x.u)
D.aNW=new A.k(225,528)
D.f_f=new A.y(D.aNW,1)
D.eBs=new A.k(350,548)
D.f5V=new A.y(D.eBs,0.95)
D.aNQ=new A.k(158,656)
D.f5O=new A.y(D.aNQ,1.12)
D.eCe=new A.k(92,544)
D.eVF=new A.y(D.eCe,0.93)
D.eBv=new A.k(398,614)
D.f1w=new A.y(D.eBv,1.04)
D.eBj=new A.k(318,662)
D.eQP=new A.y(D.eBj,1.1)
D.a6V=w([D.f_f,D.f5V,D.f5O,D.eVF,D.f1w,D.eQP],A.as("N<+(k,F)>"))
D.dul=w(["Vizuri sana! That is very good.","Hongera! Congratulations, my child.","Safi! You listened well.","Asante, child. The fire is proud of you."],x.s)
D.duV=w(["\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe","\ud83d\udc69\ud83c\udfff","\ud83d\udc69\ud83c\udffd","\ud83d\udc69\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb3","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb3","\ud83e\uddd5","\ud83d\udc69\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc69\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dw4=w([B.cU,G.np,B.ie,D.lA,B.cU,B.ie],x.O)
D.dxw=w([B.av,B.fB,B.jr],x.O)
D.dxV=w([-17,17],x.n)
D.dye=w([-70,58],x.n)
D.dyg=w([-70,-30,20],x.n)
D.dzl=w([B.bv,B.mM,B.a01],x.O)
D.dzD=w(["\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe","\ud83d\udc68\ud83c\udfff","\ud83d\udc68\ud83c\udffd","\ud83e\uddd4\u200d\u2642\ufe0f","\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc68\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dWo=new C.mi("construction","Construction","Jobsite & builds",B.r2)
D.dWv=new C.mi("house","Home Build","Houses & rooms",B.x8)
D.dWl=new C.mi("grocery","Grocery","Store & pantry",B.a4h)
D.dWk=new C.mi("calculator","Calculations","Math & estimates",O.are)
D.dWt=new C.mi("lumber","Materials","Lumber & supplies",B.Ib)
D.dWh=new C.mi("kitchen","Kitchen","Remodel & meals",A8.Qy)
D.bVL=new A.Z(983756,"MaterialIcons",!1)
D.dWm=new C.mi("landscape","Landscaping","Yard & garden",D.bVL)
D.dWg=new C.mi("plumbing","Plumbing","Pipes & water",B.pR)
D.dWw=new C.mi("electrical","Electrical","Wiring & power",B.hy)
D.dWe=new C.mi("store","Retail Shop","Daily business",B.k2)
D.dWf=new C.mi("paint_remodel","Paint & Remodel","Colors & walls",A8.Qt)
D.bV5=new A.Z(983311,"MaterialIcons",!1)
D.dWs=new C.mi("roofing","Roofing","Roofs & exteriors",D.bV5)
D.bVZ=new A.Z(983986,"MaterialIcons",!1)
D.dWd=new C.mi("warehouse","Warehouse","Storage & stock",D.bVZ)
D.dWq=new C.mi("vehicles","Vehicles","Fleet & transport",B.Dp)
D.bSX=new A.Z(62785,"MaterialIcons",!1)
D.dWj=new C.mi("farm","Farm","Crops & livestock",D.bSX)
D.dWi=new C.mi("restaurant","Restaurant","Food & catering",B.vb)
D.dWp=new C.mi("tools","Tools","Workshop gear",B.Dl)
D.dWu=new C.mi("wallet","Cash & Wallet","Quick spending",B.lI)
D.dWr=new C.mi("concrete","Concrete","Foundation work",F.arG)
D.dWn=new C.mi("blueprint","Blueprint","Plans & design",Az.ar8)
D.a7l=w([D.dWo,D.dWv,D.dWl,D.dWk,D.dWt,D.dWh,D.dWm,D.dWg,D.dWw,D.dWe,D.dWf,D.dWs,D.dWd,D.dWq,D.dWj,D.dWi,D.dWp,D.dWu,D.dWr,D.dWn],A.as("N<mi>"))
D.dAj=w([B.bt,B.br],x.O)
D.dBb=w([B.jc,B.pn,B.e0],x.O)
D.ajg=new A.u(1,0.8862745098039215,0.10588235294117647,0.23529411764705882,B.q)
D.ake=new A.u(1,0.07450980392156863,0.40784313725490196,0.807843137254902,B.q)
D.bqp=new A.u(1,0.8470588235294118,0.6196078431372549,0,B.q)
D.bhR=new A.u(1,0.14901960784313725,0.5372549019607843,0.047058823529411764,B.q)
D.aEP=w([D.ajg,D.ake,D.bqp,D.bhR],x.O)
D.dCp=w(["Oooh!","Pole!","Eh, so close!"],x.s)
D.a7u=w(["top","middle","bottom"],x.s)
D.dE4=w([B.cu,B.bm,B.de],x.O)
D.aF6=w(["\u25b2","\u25c6","\u25cf","\u25a0"],x.s)
D.bbw=new A.ad(0,B.I,B.ba,B.J,14)
D.aFa=w([D.bbw],x.V)
D.bpl=new A.u(1,0.22745098039215686,0.18823529411764706,0.25098039215686274,B.q)
D.dES=w([D.ahL,D.a00,D.bpl],x.O)
D.dET=w([B.be,B.dm,B.eq],x.O)
D.eB2=new A.k(24,-8)
D.eBL=new A.k(48,0)
D.eAZ=new A.k(24,6)
D.dGI=w([B.J,D.eB2,D.eBL,D.eAZ],x.g)
D.dH8=w(["Rewrite this page in natural, professional Swahili","Correct the spelling","Rewrite this page in simpler words","Add a paragraph about the family farm","Make this page shorter"],x.s)
D.exu={top:0,middle:1,bottom:2}
D.dKx=new A.bl(D.exu,["Top","Middle","Bottom"],x.r)
D.ex_={double:0,single:1,corners:2,none:3}
D.dKD=new A.bl(D.ex_,["Double line","One line","Corners","None"],x.r)
D.eyg={leather:0,linen:1,plain:2,stars:3,rays:4}
D.dMi=new A.bl(D.eyg,["Leather","Linen","Smooth","Stars","Light rays"],x.r)
D.dMu=new A.bl(B.i4,[],A.as("bl<G,+(m,m)>"))
D.exk={gold:0,silver:1,rose:2,white:3,copper:4,black:5}
D.Ee=new A.bl(D.exk,[4293444714,4293257195,4293961912,4294967295,4292905548,4279310375],A.as("bl<m,G>"))
D.dQN=new H.Ok(32,null)
D.dQO=new H.Ok(40,null)
D.dQP=new H.Ok(46,null)
D.aNp=new C.auL(null)
D.ezU=new A.k(0,40)
D.ezV=new A.k(0,412)
D.ezY=new A.k(0,900)
D.eA6=new A.k(0,-34)
D.eA7=new A.k(0,-46)
D.eA9=new A.k(0,-74)
D.eAc=new A.k(100,300)
D.eAd=new A.k(10,14)
D.eAg=new A.k(10,-10)
D.eAl=new A.k(10,-46)
D.eAm=new A.k(10,-58)
D.eAn=new A.k(116,442)
D.eAp=new A.k(11,-1)
D.eAq=new A.k(11,-10)
D.eAr=new A.k(11,-21)
D.aNL=new A.k(11,-60)
D.eAy=new A.k(14,-2)
D.eAz=new A.k(150,520)
D.a9J=new A.k(150,592)
D.eAC=new A.k(15,-15)
D.eAD=new A.k(16,-1)
D.eAG=new A.k(190,444)
D.eAJ=new A.k(1,5)
D.eAR=new A.k(21,-78)
D.eAS=new A.k(222,615)
D.Kg=new A.k(225,300)
D.a9L=new A.k(225,574)
D.eB1=new A.k(24,-52)
D.eB3=new A.k(250,210)
D.eBe=new A.k(2,-56)
D.aO_=new A.k(300,0)
D.eBf=new A.k(300,440)
D.eBi=new A.k(318,476)
D.eBl=new A.k(324,144)
D.a9O=new A.k(332,150)
D.eBn=new A.k(335,585)
D.eBo=new A.k(338,140)
D.eBp=new A.k(340,158)
D.eBr=new A.k(34,-60)
D.EI=new A.k(36,-24)
D.eBt=new A.k(372,470)
D.eBu=new A.k(390,455)
D.eBD=new A.k(42,468)
D.eBE=new A.k(431,510)
D.eBF=new A.k(431,520)
D.eBG=new A.k(45,-92)
D.eBH=new A.k(46,20)
D.eBI=new A.k(46,-92)
D.eBJ=new A.k(46,-94)
D.eBK=new A.k(47,-4)
D.eBM=new A.k(48,-4)
D.eBT=new A.k(4,-26)
D.eC0=new A.k(60,455)
D.eC9=new A.k(8,14)
D.eCd=new A.k(8,-76)
D.eCf=new A.k(95,575)
D.eCg=new A.k(98,-24)
D.eCi=new A.k(9,-2)
D.eCj=new A.k(9,-58)
D.aO8=new A.k(9,-79)
D.eCk=new A.k(9,-9)
D.eD_=new A.k(16.5,8)
D.eD1=new A.k(3.2,0)
D.eD2=new A.k(-16.5,8)
D.eD9=new A.k(16.5,2)
D.eDc=new A.k(-3.2,0)
D.eDk=new A.k(9.5,6)
D.eDn=new A.k(-10,14)
D.eDo=new A.k(-10,-12)
D.eDp=new A.k(-10,-58)
D.eDr=new A.k(-11,-10)
D.eDt=new A.k(-11,-60)
D.eDu=new A.k(-12,-14)
D.eDv=new A.k(-12,-16)
D.eDA=new A.k(-14,-2)
D.eDD=new A.k(-15,-15)
D.eDE=new A.k(-15,-3)
D.eDG=new A.k(-16,-1)
D.eDW=new A.k(-24,-52)
D.eE4=new A.k(-2,-34)
D.eE5=new A.k(-2,-38)
D.eE7=new A.k(-30,-100)
D.a9R=new A.k(-36,-24)
D.eEi=new A.k(-4,-26)
D.eEk=new A.k(-4,-6)
D.eEt=new A.k(-8,-3)
D.eEu=new A.k(-8,-48)
D.eEx=new A.k(-9,-2)
D.eEz=new A.k(-9,-58)
D.eEA=new A.k(-9,-79)
D.eEB=new A.k(-9,-9)
D.eEE=new A.k(-9.5,6)
D.eES=new A.k(-16.5,2)
D.h4A=new A.D("Write a new book",null,B.hs,null,B.K,null,null,null,null,null,null,null)
D.eFq=new A.C(B.li,D.h4A,null)
D.hiH=new A.D("Tap to go on",null,B.vV,null,null,null,null,null,null,null,null,null)
D.eFO=new A.C(B.kS,D.hiH,null)
D.at8=new A.ae(B.i2,18,B.c,null,null,null)
D.fYD=new A.D("Add",null,B.lT,null,null,null,null,null,null,null,null,null)
D.dkl=w([D.at8,B.p2,D.fYD],x.p)
D.fsQ=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dkl,null)
D.eFR=new A.C(B.nG,D.fsQ,null)
D.eFT=new A.C(E.amV,Ad.Zd,null)
D.fSk=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0M=new A.D("New Project",null,D.fSk,null,null,null,null,null,null,null,null,null)
D.dp8=w([D.at8,B.aa,D.h0M],x.p)
D.fsS=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dp8,null)
D.eG7=new A.C(B.hl,D.fsS,null)
D.h3l=new A.D("Choose your header",null,A4.vU,null,null,null,null,null,null,null,null,null)
D.eGu=new A.C(B.ih,D.h3l,null)
D.bh3=new A.fm(2.2,null,null,null,null,B.cW,null,null,null,null)
D.fyy=new A.a6(22,22,D.bh3,null)
D.bfc=new A.cw(B.A,null,null,D.fyy,null)
D.eGz=new A.C(E.amT,D.bfc,null)
D.bGi=new A.R(14,2,14,6)
D.hgO=new A.D("The top of your book. Tap a design to see it.",null,X.q9,null,null,null,null,null,null,null,null,null)
D.eGA=new A.C(D.bGi,D.hgO,null)
D.h2t=new A.D("\ud83c\udfc6 A new record!",null,B.ha,null,null,null,null,null,null,null,null,null)
D.eGC=new A.C(B.kS,D.h2t,null)
D.eIc=new A.j4(1,0.9098039215686274,0.9607843137254902,0.9137254901960784)
D.eIg=new A.j4(1,0.8784313725490196,0.8784313725490196,0.8784313725490196)
D.aOQ=new A.j4(1,0.9607843137254902,0.48627450980392156,0)
D.Ko=new A.j4(1,0.8274509803921568,0.1843137254901961,0.1843137254901961)
D.AM=new A.j4(1,0.1803921568627451,0.49019607843137253,0.19607843137254902)
D.eIm=new A.j4(1,0.12941176470588237,0.12941176470588237,0.12941176470588237)
D.hQC=new C.bkm(null)
D.bBd=new A.mX(D.hQC,null,B.aw,null,null)
D.aSv=new A.cS(0,0,0,0,null,null,D.bBd,null)
D.fYE=new A.D("\ud83c\udfc5",null,B.ac9,null,null,null,null,null,null,null,null,null)
D.eML=new A.cS(null,0,-34,null,null,null,D.fYE,null)
D.eVi=new A.y("E","Sit by the fire again")
D.f06=new A.y("C","Good Learner")
D.f3K=new A.y("D","Still Growing")
D.f8F=new A.y(-42,42)
D.fa5=new A.y("B","Faithful Listener")
D.fco=new A.y("A","Keeper of the Family")
D.ffH=new A.aY(-17,0.7,0)
D.fgh=new A.aY(-8,0.95,1.3)
D.fhp=new A.aY(18,0.65,5.2)
D.fhr=new A.aY(0,1.15,2.6)
D.fhL=new A.aY(9,0.9,3.9)
D.fjJ=new A.aX([0,0,1,1])
D.aU5=new A.a1(0,0,520,160)
D.fpS=new A.a1(10,612,440,618)
D.fpT=new A.a1(10,612,440,628)
D.fpW=new A.a1(14,-64,34,-12)
D.fpZ=new A.a1(300,336,350,348)
D.aaL=new A.a1(30,96,420,346)
D.fq_=new A.a1(30,-9,46,1)
D.fq0=new A.a1(4,2,11,14)
D.fq2=new A.a1(-8,-12.5,8,-7)
D.fq3=new A.a1(-16.5,-21,16.5,1)
D.fq4=new A.a1(60,342,88,348)
D.VD=new A.a1(66,-66,94,-36)
D.fq5=new A.a1(6,8,10,14)
D.fq8=new A.a1(95,343,115,348)
D.fq9=new A.a1(-6.5,-74,6.5,-58)
D.fqh=new A.a1(-100,-74,100,-12)
D.fqi=new A.a1(-10,8,-6,14)
D.fqj=new A.a1(-11,2,-4,14)
D.fqk=new A.a1(-11,-70,11,-56)
D.fqr=new A.a1(-13,-24,13,-4)
D.fqy=new A.a1(-15,-21,15,0)
D.fqB=new A.a1(-16,-21,16,1)
D.fqC=new A.a1(-16,-21,16,2)
D.fqF=new A.a1(-16,-26,16,-6)
D.fqM=new A.a1(-230,-26,230,26)
D.fra=new A.a1(-38,-26,12,-6)
D.frd=new A.a1(-3,-70,3,-63)
D.fre=new A.a1(-44,-22,44,0)
D.frg=new A.a1(-46,-9,-30,1)
D.aU9=new A.a1(-80,-190,80,20)
D.frn=new A.a1(-8,-26,40,-6)
D.fro=new A.a1(-98,-80,92,-75)
D.frp=new A.a1(-9,-15,9,-9)
D.hgl=new A.D("Let the AI write it from your tree",null,B.ke,null,B.K,null,null,null,null,null,null,null)
D.bOC=new A.cZ(1,B.cc,D.hgl,null)
D.dgz=w([E.R0,B.aa,D.bOC],x.p)
D.fst=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dgz,null)
D.fYh=new A.D("Save member",null,B.cm,null,null,null,null,null,null,null,null,null)
D.dxY=w([D.atZ,B.aa,D.fYh],x.p)
D.fsE=new A.c1(B.aK,B.bb,B.j,B.m,null,B.p,null,0,D.dxY,null)
D.c_u=new A.ae(B.jD,14,B.b5,null,null,null)
D.fM1=new A.I(!0,B.b5,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1c=new A.D("Cashier",null,D.fM1,null,null,null,null,null,null,null,null,null)
D.dpF=w([D.c_u,B.b9,D.h1c],x.p)
D.fsI=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dpF,null)
D.fYi=new A.D("Transfer & settings",null,B.dl,null,null,null,null,null,null,null,null,null)
D.bMk=new A.bz(1,B.b6,D.fYi,null)
D.d6Q=w([D.atz,B.ar,D.bMk],x.p)
D.fsJ=new A.c1(B.aK,B.e,B.j,B.m,null,B.p,null,0,D.d6Q,null)
D.fxg=new A.au(16,40)
D.fxl=new A.au(22,64)
D.fxr=new A.au(280,88)
D.fyd=new A.a6(30,null,null,null)
D.bgT=new A.fm(2.5,null,null,null,null,B.b3,null,null,null,null)
D.fyB=new A.a6(22,22,D.bgT,null)
D.fXo=new A.D("The teacher is writing\u2026",null,B.B7,null,null,null,null,null,null,null,null,null)
D.bgi=new A.cw(B.A,null,null,D.fXo,null)
D.hKs=new A.b8("w",x.W)
D.fyE=new A.a6(null,56,D.bgi,D.hKs)
D.fzq=new A.iq(5,8,8,1,null)
D.fzy=new A.iq(2,12,12,1.05,null)
D.h0S=new A.D("Please enter a family tree name.",null,null,null,null,null,null,null,null,null,null,null)
D.fAh=new A.b3(D.h0S,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h17=new A.D("Your shelf is full: six books is the most. Remove one to write another.",null,null,null,null,null,null,null,null,null,null,null)
D.aWt=new A.b3(D.h17,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h9d=new A.D("Could not save project on this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fAL=new A.b3(D.h9d,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hjJ=new A.D("All projects cleared",null,null,null,null,null,null,null,null,null,null,null)
D.fAQ=new A.b3(D.hjJ,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h3j=new A.D("Syncing family trees with the database\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.fAY=new A.b3(D.h3j,null,null,null,null,null,null,null,null,null,null,null,null,B.fN,!1,null,null,null,B.t,null)
D.hgZ=new A.D("Your new book is on the shelf.",null,null,null,null,null,null,null,null,null,null,null)
D.aWy=new A.b3(D.hgZ,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h3h=new A.D("Give the game a name and write at least 2 complete questions (a question, two or more answers, and the right one chosen).",null,null,null,null,null,null,null,null,null,null,null)
D.fBn=new A.b3(D.h3h,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fYT=new A.D("Choose male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fBp=new A.b3(D.fYT,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h6S=new A.D("You can make two games at most. Delete one to make another.",null,null,null,null,null,null,null,null,null,null,null)
D.fBv=new A.b3(D.h6S,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hkr=new A.D("Saved to QR Code Generator \u2192 Saved (NGMY Family Tree).",null,null,null,null,null,null,null,null,null,null,null)
D.fCb=new A.b3(D.hkr,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hfl=new A.D("Project saved, but the photo could not be stored. Try choosing the photo again.",null,null,null,null,null,null,null,null,null,null,null)
D.fCz=new A.b3(D.hfl,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hjN=new A.D("Choose whether this person is male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fCC=new A.b3(D.hjN,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.haO=new A.D("Could not save imported project to this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fCE=new A.b3(D.haO,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5a=new A.D("Please enter a project name.",null,null,null,null,null,null,null,null,null,null,null)
D.fCF=new A.b3(D.h5a,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5b=new A.D("Could not read that project QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fDF=new A.b3(D.h5b,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h0U=new A.D("Enter a name and an amount greater than 0.",null,null,null,null,null,null,null,null,null,null,null)
D.fDW=new A.b3(D.h0U,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2X=new A.D("Could not open that file.",null,null,null,null,null,null,null,null,null,null,null)
D.fEf=new A.b3(D.h2X,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hah=new A.D("Enter a name.",null,null,null,null,null,null,null,null,null,null,null)
D.fEw=new A.b3(D.hah,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5X=new A.D("Enter an amount greater than zero.",null,null,null,null,null,null,null,null,null,null,null)
D.fEx=new A.b3(D.h5X,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fR5=new A.I(!0,B.bG,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fG5=new A.f_("\u2665",null,null,B.d5,null,null,null,null,null,null,D.fR5)
D.fOi=new A.I(!0,B.aR,null,null,null,null,28,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fGi=new A.f_("Today: how well do you know the family?",null,null,B.d5,null,null,null,null,null,null,D.fOi)
D.fGx=new A.I(!0,B.qr,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHE=new A.I(!0,D.kM,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI0=new A.I(!0,D.kM,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI4=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIc=new A.I(!0,D.fA,null,null,null,null,15,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIm=new A.I(!0,D.fA,null,null,null,null,13,B.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIH=new A.tj(!0,B.tN,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIV=new A.I(!0,B.cU,null,null,null,null,10.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIZ=new A.I(!0,D.kM,null,null,null,null,18,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ_=new A.I(!0,B.cU,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ4=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ7=new A.I(!0,B.cU,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJG=new A.I(!0,B.b5,null,null,null,null,26,B.u,null,-0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJH=new A.I(!0,B.af,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJJ=new A.I(!0,B.aR,null,null,null,null,15.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fK8=new A.I(!0,B.c,null,null,null,null,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXM=new A.I(!0,B.aQ,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXN=new A.I(!0,D.lz,null,null,null,null,12.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKz=new A.I(!0,B.cU,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acd=new A.tj(!0,B.Va,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.Wy=new A.I(!0,B.cU,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKJ=new A.I(!0,B.a_,null,null,null,null,12.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKO=new A.I(!0,D.fA,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLf=new A.I(!0,B.c,null,null,null,null,20,B.u,null,0.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMk=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXX=new A.I(!0,D.fA,null,null,null,null,14.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fME=new A.I(!0,B.af,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMQ=new A.I(!0,D.fA,null,null,null,null,null,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMS=new A.I(!0,null,null,null,null,null,8,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMY=new A.I(!0,L.j0,null,null,null,null,16.5,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aY0=new A.I(!0,D.fA,null,null,null,null,14.5,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNU=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOb=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOd=new A.I(!0,B.a_,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOf=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOD=new A.I(!0,B.c,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,Aa.Jb,null,null,null)
D.aYg=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fP1=new A.I(!0,B.a_,null,null,null,null,17,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPn=new A.I(!0,B.iE,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPM=new A.I(!0,B.bW,null,null,null,null,8,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPR=new A.I(!0,B.bA,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQ2=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQ5=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQd=new A.I(!0,D.GE,null,null,null,null,40,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQo=new A.I(!0,B.b5,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQL=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQT=new A.I(!0,B.af,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.A7,null,null,null)
D.fRf=new A.I(!0,B.cU,null,null,null,null,130,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRn=new A.I(!0,B.cW,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRz=new A.I(!0,D.lA,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYE=new A.I(!0,D.fA,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.LE=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYG=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.A7,null,null,null)
D.fRS=new A.I(!0,B.bW,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRW=new A.I(!0,G.np,null,null,null,null,84,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSi=new A.I(!0,B.b5,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSz=new A.I(!0,D.fA,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSW=new A.I(!0,B.c,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTk=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTQ=new A.I(!0,D.fA,null,null,null,null,18,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTV=new A.I(!0,B.ao,null,null,null,null,11.5,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fU4=new A.I(!0,B.c,null,null,null,null,28,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acH=new A.I(!0,B.ao,null,null,null,null,12,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acL=new A.I(!0,D.lz,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVM=new A.I(!0,B.c,null,null,null,null,8.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fW4=new A.I(!0,B.aR,null,null,null,null,27,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWa=new A.I(!0,L.j0,null,null,null,null,23,B.u,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWg=new A.I(!0,L.j0,null,null,null,null,21,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWI=new A.D("Time:",null,B.hV,null,null,null,null,null,null,null,null,null)
D.fX3=new A.D("\ud83c\udfae",null,I.acw,null,null,null,null,null,null,null,null,null)
D.fX4=new A.D("Themes",null,B.rt,null,null,null,null,null,null,null,null,null)
D.fXw=new A.D("\ud83c\udfb2",null,B.xW,null,null,null,null,null,null,null,null,null)
D.fXA=new A.D("Delete this game?",null,B.ke,null,null,null,null,null,null,null,null,null)
D.fXH=new A.D("Add Item",null,B.cm,null,null,null,null,null,null,null,null,null)
D.fMz=new A.I(!0,B.a_,null,null,null,null,22,B.F,null,-0.3,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fY6=new A.D("Debt receipt",null,D.fMz,null,B.K,null,null,null,null,null,null,null)
D.aYT=new A.I(!0,B.ao,null,null,null,null,11,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYp=new A.D("Person who owes",null,D.aYT,null,null,null,null,null,null,null,null,null)
D.fZm=new A.D("Notes",null,B.acl,null,null,null,null,null,null,null,null,null)
D.fZQ=new A.D("New Tree",null,null,null,null,null,null,null,null,null,null,null)
D.fLw=new A.I(!0,B.c,null,null,null,null,11,B.F,null,0.25,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZS=new A.D("Share",null,D.fLw,null,null,null,null,null,null,null,null,null)
D.h_O=new A.D("Move your family trees",null,K.acE,null,null,null,null,null,null,null,null,null)
D.h0s=new A.D("Save invites",null,null,null,null,null,null,null,null,null,null,null)
D.h16=new A.D("The cover design",null,null,null,null,null,null,null,null,null,null,null)
D.h1v=new A.D("SAVE",null,D.LE,null,null,null,null,null,null,null,null,null)
D.h28=new A.D("The round button is the right answer.",null,X.xT,null,null,null,null,null,null,null,null,null)
D.h2s=new A.D("Remove this book?",null,B.ha,null,null,null,null,null,null,null,null,null)
D.fSf=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.A7,null,null,null)
D.h31=new A.D("Fireside Stories",null,D.fSf,null,null,null,null,null,null,null,null,null)
D.aZh=new A.D("Download",null,B.cm,null,null,null,null,null,null,null,null,null)
D.h3G=new A.D("What should the AI do?",null,B.dl,null,null,null,null,null,null,null,null,null)
D.fL8=new A.I(!0,D.lz,null,null,null,null,13,B.u,null,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3V=new A.D("REPORT CARD",null,D.fL8,null,null,null,null,null,null,null,null,null)
D.h4H=new A.D("Calabash Catch",null,B.acD,null,null,null,null,null,null,null,null,null)
D.h56=new A.D("Take photo",null,null,null,null,null,null,null,null,null,null,null)
D.h5v=new A.D("\ud83c\udfe1",null,B.Fb,null,null,null,null,null,null,null,null,null)
D.h6a=new A.D("Ribbon bookmark",null,B.jN,null,null,null,null,null,null,null,null,null)
D.fTP=new A.I(!0,B.b5,null,null,null,null,15,B.u,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h6C=new A.D("NGMY.ORG",null,D.fTP,null,B.K,null,null,null,null,null,null,null)
D.h7Q=new A.D("Scan family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.fQ6=new A.I(!0,B.c,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h8y=new A.D("Hold steady \u2014 worksheet QR scans instantly when in frame.",null,D.fQ6,null,B.K,null,null,null,null,null,null,null)
D.h9G=new A.D("Delete",null,B.Ws,null,null,null,null,null,null,null,null,null)
D.h9H=new A.D("Scan project QR",null,null,null,null,null,null,null,null,null,null,null)
D.h9P=new A.D("Thumbnail",null,B.rt,null,null,null,null,null,null,null,null,null)
D.ham=new A.D("Save the cover",null,B.d2,null,null,null,null,null,null,null,null,null)
D.har=new A.D("A question appears, and gourds with the answers fall from the baobab. Slide the basket and catch the RIGHT one. Three lives.",null,B.Be,null,B.K,null,null,null,null,null,null,null)
D.haP=new A.D("Your photos",null,B.rt,null,null,null,null,null,null,null,null,null)
D.hb5=new A.D("Create Project",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hbr=new A.D("\u2b50 stars",null,Aw.Lx,null,null,null,null,null,null,null,null,null)
D.hbF=new A.D("Design your cover",null,A4.vU,null,null,null,null,null,null,null,null,null)
D.hbK=new A.D("Gallery",null,null,null,null,null,null,null,null,null,null,null)
D.hbN=new A.D("PICTURE",null,N.w_,null,null,null,null,null,null,null,null,null)
D.hbP=new A.D("\ud83c\udfaf",null,D.WU,null,null,null,null,null,null,null,null,null)
D.hca=new A.D("Paid",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hcc=new A.D("You can undo it right after.",null,X.xT,null,null,null,null,null,null,null,null,null)
D.hcJ=new A.D("Print",null,B.vX,null,null,null,null,null,null,null,null,null)
D.hd6=new A.D("Amount owed",null,D.aYT,null,null,null,null,null,null,null,null,null)
D.hdm=new A.D("Got it",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hdV=new A.D("The whole book",null,null,null,null,null,null,null,null,null,null,null)
D.hdY=new A.D("Add to budget",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hem=new A.D("Debtor signature",null,B.acl,null,null,null,null,null,null,null,null,null)
D.hez=new A.D("Change icon",null,B.ack,null,null,null,null,null,null,null,null,null)
D.hfm=new A.D("MADE BY THE SYSTEM, FROM YOUR TREE",null,W.u0,null,null,null,null,null,null,null,null,null)
D.hfM=new A.D("Family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hfS=new A.D("Write a Kahoot-style game for your family. Everyone who opens this tree can play it. You can make 2 games at most.",null,B.WS,null,null,null,null,null,null,null,null,null)
D.hgc=new A.D("Download",null,B.vX,null,null,null,null,null,null,null,null,null)
D.hgd=new A.D("The person who planted this tree has not made a game yet.",null,Ar.xV,null,null,null,null,null,null,null,null,null)
D.hgh=new A.D("Change",null,B.rt,null,null,null,null,null,null,null,null,null)
D.hh4=new A.D("Clear all",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hh8=new A.D("WHAT SHOULD IT CHANGE?",null,N.w_,null,null,null,null,null,null,null,null,null)
D.hhG=new A.D("COLOUR",null,N.w_,null,null,null,null,null,null,null,null,null)
D.hhU=new A.D("Do it",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hhY=new A.D("Create Tree",null,B.cm,null,null,null,null,null,null,null,null,null)
D.hi8=new A.D("Give me another clue",null,D.LE,null,null,null,null,null,null,null,null,null)
D.hj1=new A.D("Create Family Tree",null,B.fc,null,null,null,null,null,null,null,null,null)
D.hjb=new A.D("THE TEACHER EXPLAINS THESE",null,W.u0,null,null,null,null,null,null,null,null,null)
D.fGw=new A.I(!0,E.kk,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjh=new A.D("Write the first page myself",null,D.fGw,null,null,null,null,null,null,null,null,null)
D.hjQ=new A.D("Use this header",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hjX=new A.D("Create Project",null,E.aYy,null,null,null,null,null,null,null,null,null)
D.hJm=new A.b8("family-member-listen",x.W)
D.hLX=new C.adj(1,"header")
D.adN=new C.adj(2,"projects")
D.hLY=new C.adj(3,"cashier")
D.adO=new C.adj(4,"familyTree")
D.i0p=new C.cHP(0,"start")
D.i0q=new C.cHQ(0,"start")
D.hMa=new C.a_g(null)
D.hNc=new C.a_Q(null)
D.dMr=new A.bl(B.i4,[],A.as("bl<m,GV>"))
D.ds0=w([],x.dE)
D.ds1=w([],x.M)
D.hNQ=new C.bhy(D.dMr,D.ds0,D.ds1,0,0,null,null)
D.b2M=new C.a0G(0,"intro")
D.b2N=new C.a0G(1,"countdown")
D.ae_=new C.a0G(2,"ask")
D.XQ=new C.a0G(3,"reveal")
D.b2O=new C.a0G(4,"end")
D.hQE=new C.ts(F.GN,D.lA,B.cU,F.m1,5,!1,!1,!1,0,null)
D.hQG=new C.ts(F.GN,B.eG,B.cU,B.bN,2,!0,!0,!1,2,B.cU)
D.hQI=new C.ts(B.qE,B.cW,B.cU,F.m1,2,!0,!1,!1,2,B.av)
D.hQJ=new C.ts(F.GN,B.dY,B.cU,F.m1,5,!1,!1,!1,1,null)
D.hQM=new C.ts(F.a0g,D.ake,B.cU,F.m1,4,!0,!1,!0,0,null)
D.b2R=new C.ts(F.a0g,B.e2,B.cU,F.m1,3,!0,!1,!0,2,null)
D.b2S=new C.ts(F.t4,D.lA,B.c,F.m1,0,!1,!1,!0,0,null)
D.b2T=new C.ts(B.qE,B.ax,B.cU,B.bN,2,!0,!0,!1,2,B.e2)
D.b2U=new C.ts(B.qE,G.np,B.ie,F.m1,5,!1,!1,!0,3,null)
D.hQQ=new C.ts(B.qE,B.e2,B.cU,F.m1,0,!0,!1,!1,0,B.ax)
D.b2V=new C.ts(F.GN,B.eG,B.cU,B.bN,1,!1,!0,!1,1,null)
D.b2W=new C.ts(F.Gl,B.av,B.ax,F.m1,4,!0,!1,!0,2,null)
D.hQS=new C.ts(F.t4,B.av,B.eG,F.m1,3,!0,!1,!1,0,null)
D.hQU=new C.ts(B.qE,B.dY,B.cU,B.bN,1,!1,!0,!1,1,null)
D.hQV=new C.ts(F.Gl,D.ajg,B.c,F.m1,5,!1,!1,!0,0,null)
D.hRz=new C.a1e(null)
D.i0y=new C.agH(0,"still")
D.Yc=new C.agH(1,"walk")
D.b3I=new C.agH(2,"pound")
D.b3J=new C.agH(3,"drum")
D.hWX=new C.a2w(0,"greet")
D.b3K=new C.a2w(1,"teach")
D.aej=new C.a2w(2,"ask")
D.hWY=new C.a2w(3,"feedback")
D.b3L=new C.a2w(4,"end")
D.Yk=new C.a2P(0,"intro")
D.Yl=new C.a2P(1,"asking")
D.Bw=new C.a2P(2,"reacting")
D.aet=new C.a2P(3,"driving")
D.aeu=new C.a2P(4,"arrived")
D.aeC=new C.aMi(0,"projects")
D.b4a=new C.aMi(1,"cashier")
D.hZ2=new C.aMi(2,"familyTree")})()};
(a=>{a["GwEHfoH8fKjzgquZ9ZxWDSacau0="]=a.current})($__dart_deferred_initializers__);