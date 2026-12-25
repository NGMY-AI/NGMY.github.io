((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ag,Q,A1,Ah,R,A2,U,Ai,Aj,Ak,Al,Am,V,An,M,Ao,L,A3,W,H,E,A4,Ap,X,Aq,Y,Ar,As,At,Au,S,A5,Av,N,A6,A7,A8,Z,A9,A_,Aw,Ax,Aa,Ab,Ay,G,Ac,Ad,Az,AA,AB,O,AC,AD,P,F,AE,K,Ae,I,AF,A0,Af,T,AG,C={
bGA(b2,b3,b4){var w=0,v=A.j(x.cz),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bGA=A.e(function(b5,b6){if(b5===1)return A.f(b6,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uG(null,""),$async$bGA)
case 3:b1=b6
if(B.a.i(b1).length===0)throw A.V(y.z)
t=A.nf(b1)
s=A.c7(b3.length,null,!1,x.h5)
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
return A.b(A.qR(t,a1,B.hR,"book",E.H3),$async$bGA)
case 10:a4=b6
l=a4.a
a5=a4.b
if(a5==null){w=9
break}a6=H.RU(a5)
if(a6!=null&&o.b(a6.h(0,"pages"))&&J.aa(o.a(a6.h(0,"pages")))>=h.length)a2=o.a(a6.h(0,"pages"))
case 9:++a3
w=7
break
case 8:if(a2==null)throw A.V(l!=null&&A.HG(l)?y.k:y.y)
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
r.push(q==null?b3[a7]:q)}if(B.a.q(b4,"Swahili")){u=H.a4p(r,b2)
w=1
break}b2.$2("Done",1)
u=r
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGA,v)},
aiH(b7,b8,b9,c0,c1,c2,c3){var w=0,v=A.j(x.bV),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$aiH=A.e(function(c4,c5){if(c4===1)return A.f(c5,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uG(null,""),$async$aiH)
case 3:b6=c5
if(B.a.i(b6).length===0)throw A.V(y.z)
t=A.nf(b6)
s=x.S
r=A.cF(c1,0,A.ds(4,"count",s),A.U(c1).c)
q=H.Sy(new A.O(r,new C.fQM(),r.$ti.k("O<ak.E,m>")).aJ(0," "))
r=q==="sw"
if(!r){p=A.af("swahili|kiswahili",!1,!1,!1,!1)
o=p.b.test(b8)}else o=!0
if(r)r="The book is written in Swahili: keep it in Swahili unless they ask for another language."
else r=q==="en"?"The book is written in English: keep it in English unless they ask for another language.":"Keep the language the book is already written in unless they ask for another."
n=r+(o?y.q:"")
m=new C.fQL(t)
w=c2==="cover"?4:5
break
case 4:b9.$2("Designing the cover\u2026",0.3)
w=6
return A.b(m.$1('You design the cover of a family book. The person asked: """'+b8+'"""\nCurrent cover settings: '+B.S.au(b7,null)+"\nAllowed values: style one of "+B.d.aJ(c3,", ")+"; emblem a number 0 to 11 (0 family tree, 1 heart, 2 home, 3 star, 4 people, 5 flower, 6 open book, 7 castle, 8 church, 9 paw, 10 leaf, 11 trophy); titleSize 18 to 36; position top, middle or bottom; frame double, single, corners or none; texture leather, linen, plain, stars or rays; foil gold, silver, rose, white, copper or black; ribbon true or false.\nAlso allowed: title and subtitle (the words on the cover) and author (a name line). Change ONLY what they asked for; leave the other settings out.\n"+n+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","cover":{...only the settings you change...}}\n'),$async$aiH)
case 6:l=c5
k=H.RU(l==null?"":l)
if(k==null)throw A.V("The AI could not design the cover just now. Nothing was changed.")
s=k.h(0,"message")
s=A.v(s==null?"I updated the cover.":s)
r=x.f
u=new C.aqn(s,D.dLW,r.b(k.h(0,"cover"))?A.a4(r.a(k.h(0,"cover")),x.N,x.z):null)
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
return A.b(m.$1(f+B.S.au(a2,null)+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","pages":[{"index":0,"title":"...","body":"..."}]}\nInclude ONLY the pages you changed, each with its full new text. If nothing needs changing in these pages, use "pages":[].\n'),$async$aiH)
case 10:l=c5
k=l==null?null:H.RU(l)
if(k==null)throw A.V(y.A)
if(a0.length===0){a2=k.h(0,"message")
a2=B.a.i(A.v(a2==null?"":a2)).length!==0}else a2=!1
if(a2)a0=B.a.i(A.v(k.h(0,"message")))
a8=k.h(0,"pages")
if(s.b(a8))for(a2=J.cJ(a8,d),a5=J.aJ(a2.a),a2=a2.$ti,a7=new A.ju(a5,a2.k("ju<1>")),a2=a2.c;a7.A();){a9=a2.a(a5.gN(a5))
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
p=A.ct(new A.ba(h,s),new C.fQN(),s.k("K.E"),p)
p=H.Sy(A.pZ(p,3,A.a0(p).k("K.E")).aJ(0," "))==="sw"
s=p}else s=!1
w=s?11:12
break
case 11:s=h.$ti.k("cx<1>")
b4=A.A(new A.cx(h,s),s.k("K.E"))
s=A.a([],x.L)
for(r=b4.length,a6=0;a6<b4.length;b4.length===r||(0,A.H)(b4),++a6){p=h.h(0,b4[a6])
p.toString
s.push(p)}w=13
return A.b(H.a4p(s,b9),$async$aiH)
case 13:b5=c5
for(s=J.a2(b5),i=0;i<b4.length;++i)h.n(0,b4[i],s.h(b5,i))
case 12:b9.$2("Done",1)
if(a0.length===0){s=h.a
if(s===0)s="I looked, and nothing needed changing."
else{r=s===1?"page":"pages"
r="Done. I updated "+s+" "+r+"."
s=r}}else s=a0
u=new C.aqn(s,h,null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$aiH,v)},
hJF(d,e,f){return A.cp(null,B.w.j(0.65),!1,null,new C.h0e(e,f),d,null,!0,!0,x.g2)},
aqn:function aqn(d,e,f){this.a=d
this.b=e
this.c=f},
fQM:function fQM(){},
fQL:function fQL(d){this.a=d},
fQN:function fQN(){},
h0e:function h0e(d,e){this.a=d
this.b=e},
bEn(b1){var w=0,v=A.j(x.aD),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$bEn=A.e(function(b2,b3){if(b2===1)return A.f(b3,v)
for(;;)switch(w){case 0:if(!B.d.aS(b1,new C.fD1())){u=null
w=1
break}t=B.d.cD(b1,new C.fD2())
s=$.T()
r=new A.px(new A.p8())
q=A.wd(r,D.aTY)
p=A.L()
p.r=B.c.gp(0)
q.aG(D.aTY,p)
o=A.L()
o.r=B.a_.gp(0)
o.c=3.6
o.b=B.ab
o.d=B.bF
o.e=B.dL
n=new C.fD7(t)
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
return A.b(r.nD().w1(520,160),$async$bEn)
case 4:w=3
return A.b(b3.hu(B.h6),$async$bEn)
case 3:b0=b3
u=b0==null?null:J.eO(B.dH.gaT(b0))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bEn,v)},
fOg(d){return C.ioU(d)},
ioU(d){var w=0,v=A.j(x.bW),u,t,s,r,q,p,o,n
var $async$fOg=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=d.bk5()
n=d.x!=null&&d.Ao(null).length===0
if(d.x!=null)t=n?D.AI:D.Kj
else t=d.gV8()?D.Kj:D.aOI
w=3
return A.b(C.bEn(d.ax),$async$fOg)
case 3:s=f
p.a=null
if(s!=null)p.a=A.ap5(s)
r=A.a6a(null,"NGMY Cashier","Payment receipt \u2014 "+d.b)
p.b=p.c=null
q=d.x
if(q==null){p.c="Not paid yet"
p.b=D.aOI}else{p.c=C.xr(q,!0)
p.b=n?D.AI:D.Kj}r.a4S(A.haK(new C.fOi(p,d,new C.fOj(),t,n,o),null,D.bJf,B.vG))
u=r.jA(0)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fOg,v)},
fVF(d){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$fVF=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(C.fOg(d),$async$fVF)
case 3:t=f
s=B.a.i(d.b)
r=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
q=A.aE(s,r,"_")
if(q.length>40)q=B.a.aw(q,0,40)
u=Au.HF(t,"ngmy_cashier_receipt_"+(q.length===0?d.a:q)+".pdf",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fVF,v)},
fD1:function fD1(){},
fD2:function fD2(){},
fD7:function fD7(d){this.a=d},
fOj:function fOj(){},
fOi:function fOi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fOh:function fOh(){},
h0I(d,e){var w=0,v=A.j(x.H)
var $async$h0I=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,B.w.j(0.55),!0,null,new C.h0M(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h0I)
case 2:return A.h(null,v)}})
return A.i($async$h0I,v)},
bH0(d,e,f,g){return C.ixa(d,e,f,g)},
ixa(d,e,f,g){var w=0,v=A.j(x.H),u,t,s,r
var $async$bH0=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:r=null
try{t=B.a.q(e,",")?B.d.gak(e.split(",")):e
r=B.cN.aM(t)}catch(q){r=null}if(r==null||r.length===0){d.L(x.q).f.T(D.fDG)
w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.h0E(g,r,f),d,null,!0,!0,x.H),$async$bH0)
case 3:case 1:return A.h(u,v)}})
return A.i($async$bH0,v)},
h0N(d,e){var w=0,v=A.j(x.H)
var $async$h0N=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,null,!0,null,new C.h0Q(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h0N)
case 2:return A.h(null,v)}})
return A.i($async$h0N,v)},
b0u:function b0u(d,e){this.c=d
this.a=e},
c9m:function c9m(){},
bdD:function bdD(d,e){this.b=d
this.a=e},
h0M:function h0M(d,e){this.a=d
this.b=e},
h0J:function h0J(d){this.a=d},
h0K:function h0K(d,e,f){this.a=d
this.b=e
this.c=f},
h0L:function h0L(d,e){this.a=d
this.b=e},
h0E:function h0E(d,e,f){this.a=d
this.b=e
this.c=f},
h0C:function h0C(d){this.a=d},
h0D:function h0D(d,e,f){this.a=d
this.b=e
this.c=f},
h0Q:function h0Q(d,e){this.a=d
this.b=e},
h0O:function h0O(d){this.a=d},
h0P:function h0P(d,e,f){this.a=d
this.b=e
this.c=f},
fI2(d,e){var w=0,v=A.j(x.y),u,t
var $async$fI2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3T(d),$async$fI2)
case 3:t=g
J.mS(t,new C.fI3(e))
u=A.ajl(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fI2,v)},
fI3:function fI3(d){this.a=d},
aqA:function aqA(d,e,f){this.c=d
this.d=e
this.a=f},
aFc:function aFc(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dPT:function dPT(d,e){this.a=d
this.b=e},
dPE:function dPE(d,e){this.a=d
this.b=e},
dPH:function dPH(d,e,f){this.a=d
this.b=e
this.c=f},
dPG:function dPG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dPF:function dPF(d,e){this.a=d
this.b=e},
dPI:function dPI(d,e){this.a=d
this.b=e},
dPC:function dPC(){},
dPD:function dPD(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dPB:function dPB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dPm:function dPm(d){this.a=d},
dPn:function dPn(d,e,f){this.a=d
this.b=e
this.c=f},
dPo:function dPo(d,e){this.a=d
this.b=e},
dPl:function dPl(d){this.a=d},
dPt:function dPt(d,e){this.a=d
this.b=e},
dPk:function dPk(d){this.a=d},
dPu:function dPu(d,e,f){this.a=d
this.b=e
this.c=f},
dPv:function dPv(d,e,f){this.a=d
this.b=e
this.c=f},
dPj:function dPj(d,e){this.a=d
this.b=e},
dPw:function dPw(d,e,f){this.a=d
this.b=e
this.c=f},
dPi:function dPi(d,e){this.a=d
this.b=e},
dPx:function dPx(d,e){this.a=d
this.b=e},
dPh:function dPh(d){this.a=d},
dPy:function dPy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dPf:function dPf(){},
dP9:function dP9(d){this.a=d},
dPa:function dPa(d){this.a=d},
dPg:function dPg(d,e){this.a=d
this.b=e},
dPz:function dPz(d,e){this.a=d
this.b=e},
dPe:function dPe(d){this.a=d},
dPA:function dPA(d){this.a=d},
dPd:function dPd(){},
dPp:function dPp(d,e){this.a=d
this.b=e},
dPc:function dPc(d){this.a=d},
dPq:function dPq(d,e,f){this.a=d
this.b=e
this.c=f},
dPb:function dPb(d,e){this.a=d
this.b=e},
dP8:function dP8(d,e){this.a=d
this.b=e},
dPr:function dPr(d){this.a=d},
dPs:function dPs(d,e,f){this.a=d
this.b=e
this.c=f},
dPW:function dPW(){},
dPX:function dPX(d,e){this.a=d
this.b=e},
dPU:function dPU(d){this.a=d},
dPV:function dPV(d){this.a=d},
dPQ:function dPQ(d,e){this.a=d
this.b=e},
dPR:function dPR(d){this.a=d},
dPJ:function dPJ(d,e,f){this.a=d
this.b=e
this.c=f},
dPK:function dPK(d,e,f){this.a=d
this.b=e
this.c=f},
dPL:function dPL(d,e,f){this.a=d
this.b=e
this.c=f},
dPM:function dPM(d,e,f){this.a=d
this.b=e
this.c=f},
dPN:function dPN(d,e,f){this.a=d
this.b=e
this.c=f},
dPO:function dPO(d,e,f){this.a=d
this.b=e
this.c=f},
dPP:function dPP(d,e,f){this.a=d
this.b=e
this.c=f},
dPY:function dPY(){},
dPZ:function dPZ(){},
dQ_:function dQ_(){},
dQ0:function dQ0(d){this.a=d},
dPS:function dPS(d,e){this.a=d
this.b=e},
hFq(d){return B.d.dw(D.a5C,new C.fIO(d),new C.fIP())},
uX:function uX(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
fIO:function fIO(d){this.a=d},
fIP:function fIP(){},
amH:function amH(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aX9:function aX9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Uq:function Uq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhg:function bhg(){this.d=$
this.c=this.a=null},
dig:function dig(d,e){this.a=d
this.b=e},
die:function die(d,e){this.a=d
this.b=e},
dif:function dif(){},
dih:function dih(d,e){this.a=d
this.b=e},
hoR(d){var w,v,u,t=d.h(0,"id")
t=J.l(t==null?"":t)
w=d.h(0,"title")
w=J.l(w==null?"":w)
v=d.h(0,"body")
v=J.l(v==null?"":v)
u=d.h(0,"updatedAt")
u=A.bm(J.l(u==null?"":u))
return new C.nJ(t,w,v,u==null?new A.Y(Date.now(),0,!1):u)},
M1(d,e){return C.inw(d,e)},
inw(d,e){var w=0,v=A.j(x.d),u,t=2,s=[],r,q,p,o,n,m,l
var $async$M1=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.I)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$M1)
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
o=A.ct(o,new C.fLJ(),o.$ti.k("K.E"),x.B)
n=A.a0(o).k("X<K.E>")
o=A.A(new A.X(o,new C.fLK(),n),n.k("K.E"))
B.d.b_(o,new C.fLL())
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
return A.i($async$M1,v)},
BF(d,e,f){var w=0,v=A.j(x.H),u,t,s,r
var $async$BF=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}w=3
return A.b(A.aB(),$async$BF)
case 3:t=h
s=B.a.i(d.toLowerCase())
r=J.b9(f,new C.h_h(),x.a)
r=A.A(r,r.$ti.k("ak.E"))
w=4
return A.b(t.aE("String","ngmy_family_book_v1_"+s+"_"+e,B.S.au(r,null)),$async$BF)
case 4:case 1:return A.h(u,v)}})
return A.i($async$BF,v)},
aTh(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$aTh=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.M1(d,e),$async$aTh)
case 2:u=h
t=J.cL(u)
s=t.bp(u,new C.h7E(f))
if(s===-1)t.cf(u,0,f)
else t.n(u,s,f)
w=3
return A.b(C.BF(d,e,u),$async$aTh)
case 3:return A.h(null,v)}})
return A.i($async$aTh,v)},
bER(d,e,f){var w=0,v=A.j(x.H),u
var $async$bER=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.M1(d,e),$async$bER)
case 2:u=h
J.mS(u,new C.fHV(f))
w=3
return A.b(C.BF(d,e,u),$async$bER)
case 3:return A.h(null,v)}})
return A.i($async$bER,v)},
bF6(d,e){return C.inv(d,e)},
inv(a2,a3){var w=0,v=A.j(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$bF6=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bF6)
case 7:r=a5
o=B.a.i(a2.toLowerCase())
q=A.b_(J.t(r.a,"ngmy_family_book_cover_v1_"+o+"_"+a3))
if(q==null||q.length===0){u=D.Pu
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
if(D.Eb.am(0,o.h(0,"foil")))j=A.cU(o.h(0,"foil"))
else j=J.z(o.h(0,"silver"),!0)?"silver":"gold"
i=A.aT(o.h(0,"titleSize"))
if(i==null)i=null
i=B.h.D(i==null?25:i,18,36)
h=B.d.q(D.a7o,o.h(0,"position"))?A.cU(o.h(0,"position")):"middle"
g=B.d.q(D.a6G,o.h(0,"frame"))?A.cU(o.h(0,"frame")):"double"
f=B.d.q(D.a6C,o.h(0,"texture"))?A.cU(o.h(0,"texture")):"leather"
e=o.h(0,"author")
e=J.l(e==null?"":e)
d=J.z(o.h(0,"ribbon"),!1)
o=B.d.q(D.daj,o.h(0,"header"))?A.cU(o.h(0,"header")):"classic"
o=new C.IG(n,m,l,k,j,i,h,g,f,e,!d,o)}else o=D.Pu
u=o
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
u=D.Pu
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bF6,v)},
T3(d,e,f){return C.iwH(d,e,f)},
iwH(d,e,f){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$T3=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}t=4
w=7
return A.b(A.aB(),$async$T3)
case 7:r=h
w=8
return A.b(r.aE("String","ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+e,B.S.au(f.aj(),null)),$async$T3)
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
return A.i($async$T3,v)},
Ss(d,e){return C.inx(d,e)},
inx(d,e){var w=0,v=A.j(x.dy),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$Ss=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.s)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$Ss)
case 7:r=g
q=r.nS("ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e)
if(q!=null){n=A.A(q,x.N)
u=n
w=1
break}j=J
w=8
return A.b(C.M1(d,e),$async$Ss)
case 8:if(!j.cM(g)){n=B.a.i(d.toLowerCase())
m=J.m5(r.a,"ngmy_family_book_cover_v1_"+n+"_"+e)}else m=!0
p=m
n=x.s
o=p?A.a(["main"],n):A.a([],n)
w=9
return A.b(r.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,o),$async$Ss)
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
return A.i($async$Ss,v)},
ai0(d,e){var w=0,v=A.j(x.T),u,t,s,r
var $async$ai0=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Ss(d,e),$async$ai0)
case 3:s=g
r=J.a2(s)
if(r.gI(s)>=6){u=null
w=1
break}t=r.q(s,"main")?""+1000*Date.now()+"_"+r.gI(s):"main"
r.K(s,t)
w=5
return A.b(A.aB(),$async$ai0)
case 5:w=4
return A.b(g.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$ai0)
case 4:u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ai0,v)},
a4B(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$a4B=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Ss(d,e),$async$a4B)
case 2:s=h
J.fI(s,f)
w=3
return A.b(A.aB(),$async$a4B)
case 3:u=h
w=4
return A.b(u.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$a4B)
case 4:t=f==="main"?e:e+"~"+f
w=5
return A.b(u.U(0,"ngmy_family_book_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4B)
case 5:w=6
return A.b(u.U(0,"ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4B)
case 6:return A.h(null,v)}})
return A.i($async$a4B,v)},
nJ:function nJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fLJ:function fLJ(){},
fLK:function fLK(){},
fLL:function fLL(){},
h_h:function h_h(){},
h7E:function h7E(d){this.a=d},
fHV:function fHV(d){this.a=d},
IG:function IG(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bSm:function bSm(d){this.a=d},
ix_(d,e,f,g,h,i,j){return A.a8(d,!1).cg(A.ek(new C.h_T(j,i,f,e,h,g),!0,null,x.H))},
Sp(d,e,f,g,h){var w=0,v=A.j(x.y),u,t,s,r,q,p,o,n,m,l,k
var $async$Sp=A.e(function(i,j){if(i===1)return A.f(j,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Ss(h,g),$async$Sp)
case 3:k=j
if(d.e==null){u=!1
w=1
break}if(J.aa(k)>=6){d.L(x.q).f.T(D.aWl)
u=!1
w=1
break}w=4
return A.b(C.hJF(d,f,e),$async$Sp)
case 4:t=j
if(t==null||d.e==null){u=!1
w=1
break}w=5
return A.b(C.ai0(h,g),$async$Sp)
case 5:s=j
if(s==null){u=!1
w=1
break}r=s==="main"?g:g+"~"+s
q=1000*Date.now()
p=A.a([],x.I)
for(o=t.d,n=0;n<o.length;++n){m=o[n]
l=B.a.i(m.a)
if(l.length===0)l="Page "+(n+1)
p.push(new C.nJ(""+(q+n),l,B.a.i(m.b),new A.Y(Date.now(),0,!1)))}w=6
return A.b(C.BF(h,r,p),$async$Sp)
case 6:p=B.a.i(t.a)
w=p.length!==0?7:8
break
case 7:w=9
return A.b(C.T3(h,r,new C.IG("leather",p,"",0,"gold",25,"middle","double","leather","",!0,"classic")),$async$Sp)
case 9:case 8:u=!0
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Sp,v)},
h_T:function h_T(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a08:function a08(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aCh:function aCh(d,e){var _=this
_.d=d
_.e=!0
_.f=$
_.r=-1
_.x=_.w=!1
_.y=e
_.Q=_.z=$
_.as=!1
_.c=_.a=null},
dj_:function dj_(d){this.a=d},
diZ:function diZ(d,e){this.a=d
this.b=e},
diO:function diO(d,e){this.a=d
this.b=e},
diL:function diL(d,e){this.a=d
this.b=e},
dii:function dii(d){this.a=d},
dij:function dij(d,e){this.a=d
this.b=e},
diP:function diP(d){this.a=d},
dir:function dir(d){this.a=d},
dip:function dip(d){this.a=d},
diq:function diq(d){this.a=d},
dis:function dis(d){this.a=d},
diM:function diM(d){this.a=d},
diN:function diN(){},
din:function din(d){this.a=d},
dio:function dio(d,e){this.a=d
this.b=e},
dit:function dit(d){this.a=d},
diu:function diu(d,e){this.a=d
this.b=e},
diY:function diY(d){this.a=d},
diX:function diX(d,e){this.a=d
this.b=e},
diW:function diW(d){this.a=d},
diH:function diH(){},
diI:function diI(d){this.a=d},
diJ:function diJ(d){this.a=d},
diG:function diG(d){this.a=d},
diE:function diE(d){this.a=d},
diD:function diD(d){this.a=d},
diF:function diF(d){this.a=d},
dik:function dik(d,e){this.a=d
this.b=e},
diK:function diK(d,e){this.a=d
this.b=e},
dix:function dix(d){this.a=d},
diy:function diy(d){this.a=d},
diw:function diw(){},
diz:function diz(d){this.a=d},
diA:function diA(d){this.a=d},
diB:function diB(d,e){this.a=d
this.b=e},
diC:function diC(d,e,f){this.a=d
this.b=e
this.c=f},
div:function div(d,e){this.a=d
this.b=e},
diR:function diR(d){this.a=d},
diQ:function diQ(){},
diS:function diS(d){this.a=d},
diT:function diT(d){this.a=d},
diU:function diU(d){this.a=d},
diV:function diV(d,e){this.a=d
this.b=e},
dil:function dil(d){this.a=d},
dim:function dim(d){this.a=d},
a0c:function a0c(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhF:function bhF(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dkM:function dkM(d){this.a=d},
dkN:function dkN(d){this.a=d},
dkL:function dkL(d){this.a=d},
dkO:function dkO(d){this.a=d},
dkK:function dkK(d){this.a=d},
dkP:function dkP(d){this.a=d},
dkJ:function dkJ(d){this.a=d},
dkQ:function dkQ(d,e){this.a=d
this.b=e},
dkI:function dkI(d,e){this.a=d
this.b=e},
dkR:function dkR(d,e){this.a=d
this.b=e},
a0a:function a0a(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agr:function agr(d,e,f){this.a=d
this.b=e
this.c=f},
aCk:function aCk(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dje:function dje(d,e){this.a=d
this.b=e},
djd:function djd(d,e){this.a=d
this.b=e},
dji:function dji(d){this.a=d},
djh:function djh(d,e){this.a=d
this.b=e},
djf:function djf(d){this.a=d},
djg:function djg(d){this.a=d},
djj:function djj(d){this.a=d},
djk:function djk(d){this.a=d},
djc:function djc(d,e){this.a=d
this.b=e},
djb:function djb(d,e){this.a=d
this.b=e},
GR:function GR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_l:function a_l(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cQr:function cQr(d){this.a=d},
cQs:function cQs(){},
cQt:function cQt(d){this.a=d},
beP:function beP(d,e,f){this.b=d
this.c=e
this.a=f},
beG:function beG(d,e){this.b=d
this.a=e},
uY:function uY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_H:function a_H(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
beN:function beN(){var _=this
_.r=_.f=_.e=_.d=$
_.c=_.a=null},
d9u:function d9u(d,e,f){this.a=d
this.b=e
this.c=f},
d9t:function d9t(d,e){this.a=d
this.b=e},
d9T:function d9T(d){this.a=d},
d9G:function d9G(){},
d9U:function d9U(d){this.a=d},
d9F:function d9F(){},
d9V:function d9V(d,e){this.a=d
this.b=e},
d9E:function d9E(d,e){this.a=d
this.b=e},
d9W:function d9W(d,e){this.a=d
this.b=e},
d9D:function d9D(d,e){this.a=d
this.b=e},
d9X:function d9X(d){this.a=d},
d9C:function d9C(){},
d9Y:function d9Y(d,e){this.a=d
this.b=e},
d9B:function d9B(d,e){this.a=d
this.b=e},
d9Z:function d9Z(d){this.a=d},
d9O:function d9O(d,e){this.a=d
this.b=e},
da_:function da_(d){this.a=d},
da0:function da0(d){this.a=d},
da2:function da2(d){this.a=d},
da3:function da3(d){this.a=d},
d9N:function d9N(d,e){this.a=d
this.b=e},
da4:function da4(d,e){this.a=d
this.b=e},
aJg:function aJg(d){this.a=d},
bkc:function bkc(d){this.a=d},
bd0:function bd0(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.a=l},
amI:function amI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a2r:function a2r(d,e){this.a=d
this.b=e},
amJ:function amJ(d,e,f,g,h,i){var _=this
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
bSw:function bSw(d){this.a=d},
bSq:function bSq(d){this.a=d},
bSp:function bSp(d,e){this.a=d
this.b=e},
bSz:function bSz(d){this.a=d},
bSr:function bSr(d){this.a=d},
bSs:function bSs(d){this.a=d},
bSv:function bSv(d){this.a=d},
bSu:function bSu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSx:function bSx(d,e){this.a=d
this.b=e},
bSy:function bSy(){},
bSt:function bSt(d){this.a=d},
bSn:function bSn(d,e){this.a=d
this.b=e},
bSo:function bSo(d){this.a=d},
bpI:function bpI(d,e){this.b=d
this.a=e},
aCi:function aCi(){},
iO(d,e){var w
$.T()
w=A.L()
w.b=B.ab
w.c=e
w.r=d.gp(0)
w.d=B.bF
w.e=B.dL
return w},
bEp(d,e,f,g,h,i,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.c
J.bq(j.save())
j.translate(e.a,e.b)
d.nV(0,a0?-f:f,f)
w=A.bX(B.h7,8,36)
v=B.w.j(0.3)
u=$.T()
t=A.L()
t.r=v.gp(0)
d.c3(w,t)
w=a1===D.Y7
s=w?Math.sin(g*5*a2):0
r=w?Math.abs(Math.sin(g*10*a2))*1.6:0
q=h.a
w=h.b
v=A.ap(w,B.w,0.3)
v.toString
if(!a3){v=s*7
d.ag(D.eDK,new A.k(-4+v,-2),C.iO(q,5))
d.ag(D.eBk,new A.k(4-v,-2),C.iO(q,5))}else{t=A.bX(B.Ka,14,40)
p=A.L()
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
t=A.L()
t.r=w.gp(0)
d.ae(o,t)
u=new A.aG(v,B.ai,k,k,A.a([],u))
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
break}if(a1===D.b3B){n=-52+w*14
d.ag(new A.k(10,n-22),new A.k(10,n+44),C.iO(F.Gh,3.4))
d.ag(D.eE0,new A.k(9,n),C.iO(q,4))
d.ag(D.eBL,new A.k(10,n),C.iO(q,4))}else if(a1===D.b3C){d.ag(D.eCR,new A.k(-8,-26-Math.max(0,w)*6),C.iO(q,4))
d.ag(D.ezO,new A.k(8,-26-Math.max(0,-w)*6),C.iO(q,4))}else{w=s*3
v=-38-r
d.ag(D.eCV,new A.k(-12-w,v),C.iO(q,4))
d.ag(D.aND,new A.k(12+w,v),C.iO(q,4))}w=A.L()
w.r=q.gp(0)
d.aG(D.fqE,w)
m=new A.k(0,-77-r)
w=A.bX(m,22,19)
v=A.L()
v.r=q.gp(0)
d.c3(w,v)
w=h.y
if(w!=null){v=A.bX(m.X(0,I.vE),15,24)
u=A.L()
u.r=w.gp(0)
d.c3(v,u)
u=m.X(0,D.ezI)
v=A.L()
v.r=w.gp(0)
d.O(u,4,v)}else{w=A.bX(m.X(0,B.rl),23,20)
v=h.d
u=A.L()
u.r=v.gp(0)
d.cT(w,3.2986722862692828,2.827433388230814,!0,u)
w=h.e
if(w===3){d.ag(m.X(0,D.eDZ),m.X(0,D.eCP),C.iO(v,2.2))
d.ag(m.X(0,D.eBK),m.X(0,D.ezF),C.iO(v,2.2))}if(w===4){w=m.X(0,D.eE2)
u=A.L()
u.r=v.gp(0)
d.O(w,6,u)
u=m.X(0,D.eBM)
w=A.L()
w.r=v.gp(0)
d.O(u,6,w)}}w=m.X(0,D.eCE)
v=A.L()
v.r=B.ie.gp(0)
d.O(w,0.9,v)
v=m.X(0,D.eCt)
w=A.L()
w.r=B.ie.gp(0)
d.O(v,0.9,w)
if(i){l=m.X(0,I.a9A)
w=A.bX(l,21,22)
v=A.L()
v.r=D.lz.gp(0)
d.c3(w,v)
v=A.bX(l.X(0,I.aNA),5,12)
w=A.L()
w.r=D.biD.gp(0)
d.c3(v,w)
d.ag(l.X(0,D.eDV),l.X(0,I.aNY),C.iO(B.cU,1.4))
d.ag(D.aND,new A.k(15,-88-r),C.iO(q,3.6))}j.restore()},
hDY(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=d.c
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
d.lJ(D.aU1,A.L())
C.ibH(d,g,h,i,j)
s=(k==null?D.a9F:k).a-w>=0?1:-1
w=A.L()
w.a=B.MC
w.san(A.jL(new A.k(s*70,-60),new A.k(-s*70,-60),A.a([D.ajD.j(0.5),D.ajD.j(0.12),D.bq3.j(0.22)],x.O),A.a([0,0.55,1],x.n),B.x,null))
d.aG(D.aU1,w)
r.restore()
r.restore()},
ibH(a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,a0=A.ap(d,B.w,0.28)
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
s=A.bv(D.fqF,B.tN)
p=$.T()
o=A.L()
o.r=u.gp(0)
a1.ap(s,o)
o=A.bv(D.fqB,B.hD)
s=A.ap(v,B.w,0.18)
s.toString
n=A.L()
n.r=s.gp(0)
a1.ap(o,n)
n=A.bv(D.fqO,B.hD)
o=A.ap(v,B.w,0.1)
o.toString
s=A.L()
s.r=o.gp(0)
a1.ap(n,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.fqH,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.fpq,s)
s=a1.c
J.bq(s.save())
s.translate(a3.w,0)
J.bq(s.save())
a1.nV(0,q,q*(1+t*0.012))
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
k=A.L()
k.r=v.gp(0)
a1.ae(l,k)
J.bq(s.save())
a1.nA(0,l)
switch(a2.x){case 1:for(j=0;j<5;++j){u=j*5
k=D.dhN[j]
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
default:a1.ag(D.eDn,D.eAt,C.iO(a2.c.j(0.9),3))}a1.ag(D.eDW,D.eCX,C.iO(B.w.j(0.18),1.6))
a1.ag(D.ezN,I.aNF,C.iO(B.w.j(0.18),1.6))
u=B.w.j(0.12)
k=$.T()
i=A.L()
i.r=u.gp(0)
a1.aG(D.fpm,i)
s.restore()
i=A.L()
i.r=a0.gp(0)
a1.aG(D.fpA,i)
n=new A.aG(k.r,B.ai,e,e,A.a([],n))
n.E(new A.b0(-9,-66))
n.E(new A.cs(0,-57,9,-66))
n.E(new A.cs(0,-60,-9,-66))
k=A.L()
k.r=d.gp(0)
a1.ae(n,k)
if(a2.e!==1)u=a2.r&&!o
else u=!0
if(u)a1.cT(D.fpL,0.1,2.941592653589793,!1,C.iO(a2.c,2.2))
s.restore()
u=-56*q
o=a3.Q
if(o==null)o=D.a9L
n=25*q
k=23*q
i=9*q
C.hzq(a1,new A.k(p*q+2,u),o,n,k,-1,v,d,i)
o=a3.as
p=o==null?D.EF:o
C.hzq(a1,new A.k(m*q-2,u),p,n,k,1,v,d,i)
if(a3.at){a1.ag(D.eBd,D.eB9,C.iO(D.aky,4))
a1.ag(D.eBb,D.eB7,C.iO(D.GG.j(0.7),1.4))
u=A.L()
u.r=B.cU.gp(0)
a1.O(D.eBa,5,u)}s.restore()
u=a3.w
p=a3.e
o=a3.r
J.bq(s.save())
s.translate(u*1.2+p*4,-88+o-t*0.4)
a1.jL(0,a3.f)
a1.bS(0,r)
C.ibE(a1,a2,a3,a4,a5,d,a0,w)
s.restore()},
hzq(d,e,f,g,h,i,j,k,l){var w,v,u,t,s=f.av(0,e),r=s.gcC(),q=r===0?B.h7:s.eA(0,r),p=B.h.D(r,Math.abs(g-h)+0.5,g+h-0.5),o=g*g,n=(o-h*h+p*p)/(2*p),m=Math.sqrt(Math.max(0,o-n*n))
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
ibE(c2,c3,c4,c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=c3.d,c1=c3.e
if(c1===3||c1===4){w=A.bX(B.vD,40,38)
$.T()
v=A.L()
v.r=c0.gp(0)
c2.c3(w,v)}if(c1===4){$.T()
w=A.L()
w.r=c0.gp(0)
c2.O(D.eD4,9.5,w)
w=A.L()
w.r=c0.gp(0)
c2.O(D.eA3,9.5,w)}w=A.bX(D.eEj,10,6)
v=$.T()
u=A.L()
u.r=c8.gp(0)
c2.c3(w,u)
u=A.bX(D.eCB,10,6)
w=A.L()
w.r=c8.gp(0)
c2.c3(u,w)
v=v.r
w=x.v
t=new A.aG(v,B.ai,b9,b9,A.a([],w))
t.E(new A.b0(0,-20))
t.E(new A.i1(13,-20,17,-9,16,2))
t.E(new A.i1(15,13,8,20,0,20))
t.E(new A.i1(-8,20,-15,13,-16,2))
t.E(new A.i1(-17,-9,-13,-20,0,-20))
t.E(new A.by())
u=A.L()
u.san(A.wn(D.eDM,28,A.a([c9,c7,c8],x.O),A.a([0,0.55,1],x.n),B.x,b9,b9,0))
c2.ae(t,u)
u=c3.r
if(u){s=C.iO(c8.j(0.5),0.8)
c2.cT(D.fqQ,3.455751918948773,2.5132741228718345,!1,s)
c2.cT(D.fpt,3.455751918948773,2.5132741228718345,!1,s)
c2.ag(D.eD1,I.aO8,s)
c2.ag(D.eA_,D.ezR,s)
c2.cT(D.fpK,2.2,1.4,!1,s)
c2.cT(D.fpr,-0.4,1.4,!1,s)}switch(c1){case 0:for(r=0;r<16;++r){q=3.141592653589793*(1.02+0.96*r/15)
p=Math.cos(q)
o=Math.sin(q)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=c0.gp(0)
c2.O(new A.k(p*14.5,-3+o*17.5),4.3,n)}p=A.L()
p.r=c0.gp(0)
c2.cT(D.fpZ,3.141592653589793,3.141592653589793,!0,p)
break
case 1:p=new A.aG(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-15,-11))
p.E(new A.cs(0,-30,15,-11))
p.E(new A.aq(13,-6))
p.E(new A.cs(0,-12,-13,-6))
p.E(new A.by())
o=A.L()
o.r=c3.c.gp(0)
c2.ae(p,o)
c2.ag(D.eCT,D.ezS,C.iO(G.np,1.4))
o=A.L()
o.r=c0.gp(0)
c2.O(D.eD7,3,o)
o=A.L()
o.r=c0.gp(0)
c2.O(D.eA4,3,o)
o=new A.aG(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(-13,6))
o.E(new A.cs(-12,22,0,26))
o.E(new A.cs(12,22,13,6))
o.E(new A.cs(8,13,0,12))
o.E(new A.cs(-8,13,-13,6))
o.E(new A.by())
p=A.L()
p.r=B.j_.gp(0)
c2.ae(o,p)
p=new A.aG(v,B.ai,b9,b9,A.a([],w))
p.E(new A.b0(-7,8))
p.E(new A.cs(0,6,7,8))
p.E(new A.cs(0,10.5,-7,8))
o=A.L()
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
o=A.L()
o.r=m.gp(0)
c2.ae(p,o)
o=A.ap(m,B.w,0.3)
o.toString
c2.cT(D.fq5,3.4,2.5,!1,C.iO(o,1.4))
o=A.ap(m,B.c,0.3)
o.toString
c2.cT(D.fpS,3.6,2.2,!1,C.iO(o,1.2))
o=new A.aG(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(11,-22))
o.E(new A.cs(27,-34,25,-19))
o.E(new A.cs(18,-18,11,-22))
p=A.ap(m,B.c,0.1)
p.toString
n=A.L()
n.r=p.gp(0)
c2.ae(o,n)
n=new A.aG(v,B.ai,b9,b9,A.a([],w))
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
c2.O(D.ezT,3,p)
break
case 3:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fq2,3.204424506661589,3.015928947446201,!0,p)
for(r=-3;r<=3;++r){p=A.ap(c0,B.c,0.18)
p.toString
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=0.9
o.r=p.gp(0)
o.d=B.bF
o.e=B.dL
c2.ag(new A.k(r*3.6,-19+Math.abs(r)*0.8),new A.k(r*4.6,-4),o)}for(p=c3.c,l=0;l<2;++l){k=D.dxm[l]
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
c2.cT(D.fq1,3.204424506661589,3.015928947446201,!0,p)
p=A.ap(c0,B.c,0.25)
p.toString
c2.ag(I.a9A,I.a9z,C.iO(p,1))
break
default:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fpu,3.267256359733385,2.8902652413026098,!0,p)}i=B.h.D(c4.b,0,1)*0.4+0.1
p=A.bX(D.eE5,5,8)
o=D.agT.j(i)
n=A.L()
n.r=o.gp(0)
c2.c3(p,n)
n=A.bX(D.eCM,5,8)
p=D.agT.j(i)
o=A.L()
o.r=p.gp(0)
c2.c3(n,o)
h=c4.e*2.4
o=new A.aG(v,B.ai,b9,b9,A.a([],w))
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
for(p=f<0.15,o=c3.f,n=f>0.12,e=2.5*f,d=c2.c,a0=e*2,a1=e*2.2,l=0;l<2;++l){a2=F.ft[l]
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
a4=new A.aG(v,B.ai,b9,b9,a6)
a6.push(new A.k1(A.bX(new A.k(a5,-3),a3,7)))
a4.aa()
a3=a4.e
if(a3==null)a3=a4.e=new A.Ev(a4.gll().a.snapshot())
d.clipPath(a3.a,$.my(),!0)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=D.bmv.gp(0)
c2.O(new A.k(a7,a8),2.1,a3)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=B.w.gp(0)
c2.O(new A.k(a7,a8),1.05,a3)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=B.c.gp(0)
c2.O(new A.k(a7-0.7,a8-0.7),0.55,a3)
d.restore()}a3=o?D.a_l:c8.j(0.9)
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
if(o)b4=D.bwA
else{u=A.ap(c8,D.bq5,0.6)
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
v=A.L()
v.r=D.bpr.gp(0)
c2.ae(b8,v)
J.bq(d.save())
c2.nA(0,b8)
v=B.c.j(0.95)
u=A.L()
u.r=v.gp(0)
c2.aG(new A.a1(w,11,w+b6*2,13.2),u)
u=A.bX(new A.k(0,11.5+b7*1.1),b7*0.9,b6*1.4)
w=A.L()
w.r=D.bwF.gp(0)
c2.c3(u,w)
d.restore()
c2.ae(b8,C.iO(b4,1.1))}else{u=new A.aG(v,B.ai,b9,b9,A.a([],w))
p=11.5-b5*0.8
u.E(new A.b0(-5.2,p))
u.E(new A.cs(0,13.1+b5*2.8,5.2,p))
c2.ae(u,C.iO(b4,1.5))
if(b5>0.6){w=new A.aG(v,B.ai,b9,b9,A.a([],w))
w.E(new A.b0(-4.6,11.8))
w.E(new A.cs(0,15.1+b5*1.4,4.6,11.8))
w.E(new A.cs(0,13.5,-4.6,11.8))
v=B.c.j(0.9)
u=A.L()
u.r=v.gp(0)
c2.ae(w,u)}}if(c4.b>0.2){c2.cT(D.fpJ,-1.2,2.2,!1,C.iO(c8.j(0.5),0.8))
c2.cT(D.fpw,2.141592653589793,2.2,!1,C.iO(c8.j(0.5),0.8))}if(o&&c1!==2){c1=c3.c
w=A.L()
w.r=c1.gp(0)
c2.O(D.eCu,1.7,w)
w=A.L()
w.r=c1.gp(0)
c2.O(D.eCr,1.7,w)}},
ihp(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.T(),f=new A.px(new A.p8()),e=A.wd(f,h),d=a3.a,a0=a3.b,a1=Math.min(d/450,a0/900),a2=A.L()
a2.san(A.jL(B.J,new A.k(0,a0*0.46),D.dec,D.d4M,B.x,h))
e.aG(new A.a1(0,0,0+d,0+a0),a2)
a2=e.c
J.bq(a2.save())
a2.translate((d-450*a1)/2,(a0-900*a1)/2)
e.bS(0,a1)
w=new A.e6()
w.d_(8)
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
d.san(A.wn(B.J,230,A.a([D.bla,B.L],a0),h,B.x,h,h,0))
e.c3(D.fqc,d)
a2.restore()
d=A.L()
d.san(A.wn(D.a9I,58,A.a([D.bou,B.L],a0),h,B.x,h,h,0))
e.O(D.a9I,58,d)
d=A.L()
d.r=D.bjT.gp(0)
e.O(D.a9I,24,d)
d=A.L()
d.r=D.a_L.gp(0)
e.O(D.eAN,5,d)
d=A.L()
d.r=D.a_L.gp(0)
e.O(D.eAR,3.4,d)
d=A.L()
d.r=D.a_L.gp(0)
e.O(D.eAQ,2.4,d)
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
g=[D.bir,D.bkp,D.bqq][s]
u=$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=g.gp(0)
e.ae(r,t)}for(l=0;l<4;++l){o=D.cyM[l]
k=384+B.n.F(o,11)
g=o-2
d=k-24
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.b=B.ab
u.c=2.4
u.r=D.a05.gp(0)
u.d=B.bF
u.e=B.dL
e.ag(new A.k(o,k),new A.k(g,d),u)
g=A.bX(new A.k(g,k-27),11,46)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a05.gp(0)
e.c3(g,u)
d=A.bX(new A.k(o-12,d),8,24)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a05.gp(0)
e.c3(d,u)}for(v=0;v<9;++v){g=B.n.F(v,3)
d=B.n.F(v,4)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.bjW.j(0.8).gp(0)
e.O(new A.k(20+v*52+g*7,400+d*5),1.2,u)}g=A.L()
g.san(A.jL(D.ezm,D.ezp,D.d73,B.Ac,B.x,h))
e.aG(new A.a1(-200,412,650,1300),g)
j=new A.e6()
j.d_(21)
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
g.san(A.wn(B.J,250,A.a([D.brn,D.bkL,D.btf],a0),A.a([0,0.8,1],x.n),B.x,h,h,0))
e.O(B.J,250,g)
a2.restore()
for(v=0;v<40;++v){o=j.ah()*450
k=640+j.ah()*260
g=j.ah()
d=A.ap(D.ajj,D.bjp,j.ah())
d.toString
for(g=k-(6+g*10),i=-1;i<=1;++i){$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=1.3
a0.r=d.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o+i*2,k),new A.k(o+i*5,g+Math.abs(i)*3),a0)}}C.i9N(e)
for(l=0;l<3;++l)C.idi(e,D.aC0[l])
C.id7(e,D.eAH)
for(o=118;o<190;o+=11){g=B.n.F(o,3)
d=B.n.F(o,4)
$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=2.4
a0.r=D.a01.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o,452+g),new A.k(o+1,436+d),a0)}e.ag(D.ezP,D.eA7,C.iO(D.bk9,1.6))
a2.restore()
return f.nD()},
i9N(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=$.T().r,g=x.v,f=new A.aG(h,B.ai,i,i,A.a([],g))
f.E(new A.b0(358,462))
f.E(new A.i1(354,422,370,382,374,332))
f.E(new A.aq(410,332))
f.E(new A.i1(416,382,432,422,428,462))
f.E(new A.by())
w=A.L()
w.san(A.jL(new A.k(354,0),new A.k(430,0),D.dEj,B.lN,B.x,i))
d.ae(f,w)
v=new A.e6()
v.d_(4)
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
d.ag(new A.k(t,s),new A.k(t+w*3-1.5,s+8+r*12),p)}for(o=0;o<6;++o){n=D.djn[o]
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
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.b=B.ab
r.c=8
r.r=D.ahE.gp(0)
r.d=B.bF
r.e=B.dL
d.ae(k,r)
for(j=0;j<6;++j){r=v.ah()
p=v.ah()
m=v.ah()
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=A.ap(D.bk1,D.bqo,v.ah()).j(0.92).gp(0)
d.O(new A.k(w+(r*36-18),q+(p*18-14)),8+m*7,l)}w+=0
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.b=B.ab
r.c=1.2
r.r=D.a01.gp(0)
r.d=B.bF
r.e=B.dL
d.ag(new A.k(w,q+8),new A.k(w,q+22),r)
q=A.bX(new A.k(w,q+28),13,7)
w=new A.ar(B.U,B.T,B.W,B.X,B.V)
w.r=D.brK.gp(0)
d.c3(q,w)}},
idi(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=b5.a,a6=b5.b,a7=b5.c,a8=b5.d,a9=a7*0.5,b0=A.bX(new A.k(a5,a6+2),a9,a7*2.8),b1=B.w.j(0.3),b2=$.T(),b3=A.L()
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
u=A.L()
u.san(A.jL(new A.k(b0,0),new A.k(v,0),D.dju,B.lN,B.x,a4))
b4.ae(w,u)
t=new A.e6()
t.d_(B.n.R(a5*7))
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
o=D.ajg.j(0.75)
n=A.L()
n.r=o.gp(0)
b4.aG(new A.a1(b0,u,b0+p,u+7),n)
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
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=D.lz.j(0.85).gp(0)
b4.ae(i,j)}u=A.a([],b3)
f=new A.aG(b2,B.ai,a4,a4,u)
b2=a6-8
f.E(new A.b0(b0,b2))
for(p/=6,l=0;l<=B.h.bb(p);++l){o=(l&1)===0?0:-5
o=new A.aq(b0+l*6,b2+o)
u.push(o)
n=f.f
if(n!=null)o.ai(n)
f.aa()}b4.ae(f,C.iO(D.ajg.j(0.7),1.6))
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
m=A.L()
m.r=D.ajr.gp(0)
b4.ae(b2,m)
m=A.L()
m.r=D.ajr.gp(0)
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
b1=A.L()
n=a7*1.4
b1.san(A.jL(new A.k(a5-n,0),new A.k(a5+n,0),D.dnj,B.lN,B.x,a4))
b4.ae(e,b1)
J.bq(v.save())
b4.nA(0,e)
for(a9=p-o,s=0;s<70;++s){d=s/69
b1=Math.sin(d*3.141592653589793)
p=t.ah()
n=(t.hC()?B.w:D.bjz).j(0.16)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.b=B.ab
i.c=0.9
i.r=n.gp(0)
i.d=B.bF
i.e=B.dL
b4.ag(new A.k(a5+(p-0.5)*3,u),new A.k(o+a9*d,j+b1*a7*0.3),i)}for(l=1;l<5;++l){a0=u+m*l/4.6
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
v.r=D.bqR.gp(0)
v.d=B.bF
v.e=B.dL
b4.ag(new A.k(a2,a3),new A.k(a2+(b1-0.5)*2,a3+3+b2*4),v)}a9=new A.aG(b0,B.ai,a4,a4,A.a([],b3))
b0=u+4
a9.E(new A.b0(a5-2.5,b0))
a9.E(new A.aq(a5,u-7))
a9.E(new A.aq(a5+2.5,b0))
a9.E(new A.by())
b0=A.L()
b0.r=D.bmY.gp(0)
b4.ae(a9,b0)},
id7(d,e){var w,v,u,t,s,r,q
for(w=e.a,v=e.b,u=v+0,t=v+-16,s=0;s<2;++s){r=w+K.aEc[s]
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.b=B.ab
q.c=3
q.r=D.a01.gp(0)
q.d=B.bF
q.e=B.dL
d.ag(new A.k(r,u),new A.k(r,t),q)}u=A.bX(e.X(0,I.aNz),24,36)
t=$.T()
r=A.L()
r.r=D.bvP.gp(0)
d.c3(u,r)
t=new A.aG(t.r,B.ai,null,null,A.a([],x.v))
r=w-24
u=v-30
t.E(new A.b0(r,u))
t.E(new A.aq(w,v-54))
t.E(new A.aq(w+24,u))
t.E(new A.cs(w,v-24,r,u))
t.E(new A.by())
u=A.L()
u.r=D.ail.gp(0)
d.ae(t,u)},
icq(d){switch(B.n.F(d,8)){case 0:return D.b2O
case 1:return D.b2M
case 2:return D.b2L
case 3:return D.b2K
case 4:return D.b2N
case 5:return D.b2P
case 6:return D.hQ5
default:return D.hQ4}},
T1(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var w=new C.bpJ()
w.a=n
w.b=q
w.c=g
w.d=r
w.y=h
w.z=i
w.e=t
w.r=o
w.x=f
w.Q=j==null?D.a9L:j
w.as=k==null?D.EF:k
C.hDY(d,e,p,C.icq(m),w,s,m,l)},
hFw(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
bUa:function bUa(){var _=this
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
tq:function tq(d,e,f,g,h,i,j,k,l,m){var _=this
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
bpJ:function bpJ(){var _=this
_.a=0
_.b=0.25
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0
_.as=_.Q=null
_.at=!1},
an0:function an0(){this.b=this.a=null},
aXe:function aXe(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bU2:function bU2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU3:function bU3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU4:function bU4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU5:function bU5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU6:function bU6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU7:function bU7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU8:function bU8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU9:function bU9(){},
bU1:function bU1(d){this.a=d},
agA:function agA(d,e){this.a=d
this.b=e},
aeA:function aeA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
No(d){var w,v,u,t,s=A.a([],x.u)
for(w=d.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(!t.as&&B.a.i(t.b).length!==0)s.push(t)}s=new C.bSM(s)
s.bBZ(d)
return s},
Hi(d,e,f,g,h,i,j){var w,v=A.U(g).k("X<1>")
v=A.d8(new A.X(g,new C.fvF(f),v),v.k("K.E"))
w=A.A(v,A.a0(v).k("ck.E"))
B.d.eG(w,d)
if(w.length===0)return null
v=A.a([f],x.s)
B.d.u(v,A.cF(w,0,A.ds(3,"count",x.S),A.U(w).c))
B.d.eG(v,d)
return new C.lM(e,v,B.d.cd(v,f),h,i,"tree",j)},
iyF(c5,c6,c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4="tf",b5="child",b6="children",b7="grandfather",b8="grandmother",b9="grandparent",c0=x.N,c1=A.S(c0,x.cg),c2=new C.h7u(c1),c3=x.s,c4=A.a([],c3)
for(w=c5.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)c4.push(B.a.i(w[u].b))
c4=A.jC(c4,c0)
t=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].x)
if(s.length!==0)c4.push(s)}c4=A.jC(c4,c0)
r=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].z)
if(s.length!==0)c4.push(s)}c4=A.jC(c4,c0)
q=A.A(c4,A.a0(c4).k("ck.E"))
for(c4=w.length,v=A.U(t).k("X<1>"),s=v.k("K.E"),p=A.U(w).k("X<1>"),o=p.k("K.E"),n=x.S,u=0;u<w.length;w.length===c4||(0,A.H)(w),++u){m=w[u]
l=B.a.i(m.b)
k=m.d
j=k==null
if(j)i=b3
else{h=c5.c
h===$&&A.d()
i=h.h(0,k)}if(i!=null){h=i.c
if(h===D.wV)g="father"
else g=h===D.oC?"mother":"parent"
h=B.a.i(i.b)
f=A.A(new A.X(t,new C.h7w(l),v),s)
e=h+" is the "+g+" of "+l
c2.$2("parent",C.Hi(c6,"Who is the "+g+" of "+l+"?",h,f,e+".",e+". A family is a chain, and each person is a link.",20))
if(c7){d=A.A(new A.X(w,new C.h7x(i,m),p),o)
B.d.eG(d,c6)
c2.$2(b4,new C.lM("True or false: "+h+" is the "+g+" of "+l+".",A_.Ta,0,"Yes, "+h+" is the "+g+" of "+l+".","",b4,15))
if(d.length!==0)c2.$2(b4,new C.lM("True or false: "+B.a.i(B.d.gH(d).b)+" is the "+g+" of "+l+".",A_.Ta,1,"No, the "+g+" of "+l+" is "+h+".","",b4,15))}}a0=c5.GL(m)
h=a0.length
if(h!==0){a1=a0[c6.aL(h)]
h=B.a.i(a1.b)
f=A.A(new A.X(t,new C.h7y(l,a0,c5),v),s)
e=a1.c
if(e===D.wV)e="son"
else e=e===D.oC?"daughter":b5
a2=l+" has "
a3=a0.length
a4=a3===1?b5:b6
c2.$2(b5,C.Hi(c6,"Which of these people is a child of "+l+"?",h,f,h+" is the "+e+" of "+l+".",a2+a3+" "+a4+", and "+h+" is one of them.",20))
h=a0.length
a5=A.ey([h+1,h+2,Math.max(0,h-1)],n)
a5.U(0,a0.length)
h=a0.length
a4=A.a([],c3)
for(f=a5.$ti,e=new A.lZ(a5,a5.r,f.k("lZ<1>")),e.c=a5.e,f=f.c;e.A();){a3=e.d
a4.push(A.v(a3==null?f.a(a3):a3))}f=a0.length
e=""+f
f=f===1
a3=f?b5:b6
f=f?b5:b6
c2.$2("count",C.Hi(c6,"How many children does "+l+" have?",""+h,a4,a2+e+" "+a3+".","Count them with me: "+l+" has "+e+" "+f+".",15))
if(a0.length>=2&&a0[0].Q!==a0[1].Q){h=B.a.i(B.d.gH(a0).b)
f=A.a([],c3)
for(e=A.U(a0),a2=e.k("i7<1>"),a3=new A.i7(a0,1,b3,a2),a3.my(a0,1,b3,e.c),a3=new A.bN(a3,a3.gI(0),a2.k("bN<ak.E>")),a2=a2.k("ak.E");a3.A();){e=a3.d
f.push(B.a.i((e==null?a2.a(e):e).b))}c2.$2("oldest",C.Hi(c6,"Who is the oldest child of "+l+"?",h,f,B.a.i(B.d.gH(a0).b)+" was born first.","The first born of "+l+" is "+B.a.i(B.d.gH(a0).b)+". The eldest child often helps to guide the younger ones.",20))}}a6=c5.as2(m)
if(a6!=null){h=B.a.i(a6.b)
f=A.A(new A.X(t,new C.h7z(l),v),s)
e=l+" is married to "+h
c2.$2("spouse",C.Hi(c6,"Who is "+l+" married to?",h,f,e+".",e+". When two people marry, two families become one.",20))}if(j)i=b3
else{j=c5.c
j===$&&A.d()
i=j.h(0,k)}a7=b3
if(!(i==null)){k=i.d
if(!(k==null)){j=c5.c
j===$&&A.d()
k=j.h(0,k)
a7=k}}if(a7!=null){k=B.a.i(a7.b)
j=A.A(new A.X(t,new C.h7A(l),v),s)
h=k+" is the "
f=a7.c
e=f===D.wV
if(e)a2=b7
else a2=f===D.oC?b8:b9
if(e)f=b7
else f=f===D.oC?b8:b9
c2.$2("grand",C.Hi(c6,"Who is the grandparent of "+l+"?",k,j,h+a2+" of "+l+".",h+f+" of "+l+", two steps up the tree.",20))}a8=c5.aNL(m)
k=a8.length
if(k!==0){k=B.a.i(a8[c6.aL(k)].b)
j=A.A(new A.X(t,new C.h7B(l,a8,c5),v),s)
h=k+" and "+l
c2.$2("sibling",C.Hi(c6,"Who is a brother or sister of "+l+"?",k,j,h+" share the same parent.",h+" are brother and sister: the same roots, two branches.",20))}k=B.a.i(m.x)
if(k.length!==0){j=A.A(r,c0)
B.d.u(j,D.cRP)
h=l+" was born in "+k
c2.$2("place",C.Hi(c6,"Where was "+l+" born?",k,j,h+".",h+". Every one of us comes from a place.",20))}k=B.a.i(m.z)
if(k.length!==0){j=A.A(q,c0)
B.d.u(j,D.d89)
h=l+" works as "+k
f=h+"."
c2.$2("job",C.Hi(c6,"What work does "+l+" do?",k,j,f,h+". Work is how we serve the family and the village.",20))
h=A.a([],c3)
for(j=w.length,a9=0;a9<w.length;w.length===j||(0,A.H)(w),++a9){b0=w[a9]
if(B.a.i(b0.z).toLowerCase()!==k.toLowerCase())h.push(B.a.i(b0.b))}c2.$2("who",C.Hi(c6,"Who works as "+k+"?",l,h,f,"Remember: "+l+" works as "+k+".",20))}k=A.af("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(m.w)
b1=k==null?b3:k.b[1]
if(b1!=null){b2=A.j1(b1,b3,b3)
c2.$2("year",C.Hi(c6,"In which year was "+l+" born?",b1,A.a([""+(b2+2),""+(b2-3),""+(b2+5),""+(b2-1)],c3),l+" was born in "+b1+".",l+" was born in the year "+b1+".",25))}}return c1},
bF3(d,e,f,g){var w,v,u,t,s,r,q,p,o,n={},m=C.No(d),l=new A.e6()
l.d_(f)
w=C.iyF(m,l,g)
for(v=new A.dv(w,w.r,w.e);v.A();)J.hmV(v.d,l)
v=A.a0(w).k("cx<1>")
u=A.A(new A.cx(w,v),v.k("K.E"))
B.d.eG(u,l)
t=A.a([],x.J)
s=A.aS(x.N)
n.a=0
for(;;){if(!(t.length<e&&B.d.aS(u,new C.fJp(n,w))))break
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
if(v<e){v=A.A(D.aB1,x.df)
B.d.eG(v,l)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r){o=v[r]
if(t.length>=e)break
t.push(C.hE4(o,l))}}else if(!g&&v>3){o=C.hE4(D.aB1[l.aL(14)],l)
t[t.length-1-l.aL(3)]=o}return t},
hE4(d,e){var w=d.b,v=w[d.c]
w=A.A(w,x.N)
B.d.eG(w,e)
return new C.lM(d.a,w,B.d.cd(w,v),d.d,d.e,d.f,d.r)},
hJf(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=C.No(a2),a1=new A.e6()
a1.d_(a3)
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
if(new A.O(j,new C.fZc(),A.U(j).k("O<1,G>")).fI(0).a<j.length)continue
m=B.a.i(n.b)
l=A.a([],o)
for(k=j.length,i=0;i<j.length;j.length===k||(0,A.H)(j),++i)l.push(B.a.i(j[i].b))
k=A.a([],p)
for(h=0;h<j.length;++h)k.push(h)
g=A.a([],p)
for(f=j.length,i=0;i<j.length;j.length===f||(0,A.H)(j),++i)g.push(C.aT1(a0,j[i]))
w.push(new C.auR("The children of "+m,"Tap two people to swap them. Put them in a line from the oldest to the youngest.",g,l,k))
if(w.length>=4)return w}u=x.S
e=A.S(u,x.do)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
J.bR(e.bX(0,a0.an9(q),new C.fZd()),q)}if(e.a>=2&&w.length<4){t=e.$ti.k("cx<1>")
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
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r)s.push(C.aT1(a0,v[r]))
w.push(new C.auR("Which generation comes first?","Tap two people to swap them. Put the eldest generation first and the youngest last.",s,u,t))}return w},
aRw(d){return B.d.aoD(D.aDx,new C.fFb(d))},
io1(d){return A.nM(new A.X(D.aDx,new C.fMF(d),x.av))},
bTA(d){return C.hT7(d)},
hT7(d){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTA=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTA)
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
return A.i($async$bTA,v)},
BZ(d,e){return C.hT4(d,e)},
hT4(d,e){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o,n,m
var $async$BZ=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$BZ)
case 7:r=g
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_stars_v1_"+p.toLowerCase()))
if(o==null)o=0
q=o+(e<0?0:e)
w=8
return A.b(r.aE("Int","ngmy_family_stars_v1_"+p.toLowerCase(),q),$async$BZ)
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
return A.i($async$BZ,v)},
bTz(d,e,f){return C.hT5(d,e,f)},
hT5(d,e,f){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTz=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTz)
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
return A.i($async$bTz,v)},
C_(d,e,f,g){return C.hT6(d,e,f,g)},
hT6(d,e,f,g){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$C_=A.e(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$C_)
case 7:r=i
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f))
q=o==null?0:o
w=g>q?8:9
break
case 8:w=10
return A.b(r.aE("Int","ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f,g),$async$C_)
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
return A.i($async$C_,v)},
bHc(d,e,f){var w
if(f<=0)return 0
w=d===f?20:0
return d*5+w+Math.min(e,8)},
h9E(d,e,f,g){return new C.aly(g,d==null?A.a(["","","",""],x.s):d,e,f)},
hR8(d){var w,v,u,t=d.h(0,"q")
t=J.l(t==null?"":t)
w=A.a([],x.s)
v=x.j
u=J.aJ(v.b(d.h(0,"a"))?v.a(d.h(0,"a")):B.bK)
while(u.A())w.push(J.l(u.gN(u)))
u=x.N
w=A.cF(w,0,A.ds(4,"count",x.S),u).d1(0)
B.d.u(w,A.c7(Math.max(0,4-(v.b(d.h(0,"a"))?J.aa(v.a(d.h(0,"a"))):0)),"",!1,u))
v=A.aT(d.h(0,"c"))
v=v==null?null:B.h.M(v)
v=B.n.D(v==null?0:v,0,3)
u=A.aT(d.h(0,"s"))
u=u==null?null:B.h.M(u)
return C.h9E(w,v,B.n.D(u==null?20:u,5,60),t)},
ho4(d){var w,v,u,t,s,r,q=J.a2(d),p=q.h(d,"id")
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
if(u.b(r))v.push(C.hR8(A.a4(r,t,s)))}return new C.N6(p,w,v)},
hie(d){var w,v=A.a([],x.c)
for(w=J.aJ(d.z);w.A();)v.push(C.ho4(w.gN(w)))
return v},
aT1(d,e){var w=e.c===D.oC
if(d.an9(e)===0&&d.GL(e).length!==0)return w?0:1
if(d.GL(e).length!==0||d.as2(e)!=null)return w?2:3
return w?4:5},
hKk(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.No(a4),a3=new A.e6()
a3.d_(a5)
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
g=a2.as2(m)
f=a2.aNL(m)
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
if(k===D.wV)k="father"
else k=k===D.oC?"mother":"parent"
l.push("I am the "+k+" of "+B.a.i(B.d.gH(h).b)+".")}if(j!=null){k=j.c
if(k===D.wV)k="father"
else k=k===D.oC?"mother":"parent"
l.push("My "+k+" is "+B.a.i(j.b)+".")}if(l.length<3)continue
B.d.eG(l,a3)
B.d.b_(l,new C.h7V())
d=B.a.i(m.b)
a0=A.A(new A.X(s,new C.h7W(d),o),n)
B.d.eG(a0,a3)
k=A.a([d],t)
i=A.U(a0)
a1=new A.i7(a0,0,3,i.k("i7<1>"))
a1.my(a0,0,3,i.c)
B.d.u(k,a1)
B.d.eG(k,a3)
a1=C.aT1(a2,m)
i=new A.i7(l,0,4,p)
i.my(l,0,4,r)
w.push(new C.bb9(d,a1,i.d1(0),k))
if(w.length>=5)break}return w},
hB9(d){return B.a.q(d,"married to")||B.a.q(d," of ")||B.a.Z(d,"My ")?1:0},
hJp(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.No(a4),a3=new A.e6()
a3.d_(a5)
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
if(q.a!==j&&!B.d.aS(h,new C.fZO(q))&&q.d!==j)i.push(q)}B.d.eG(i,a3)
k=i.length
if(k===0)continue
k=Math.min(2,k)
j=new A.i7(i,0,k,m)
j.my(i,0,k,n)
f=j.d1(0)
j=B.a.i(l.b)
k=C.aT1(a2,l)
i=A.a([],o)
for(e=h.length,g=0;g<h.length;h.length===e||(0,A.H)(h),++g)i.push(B.a.i(h[g].b))
e=A.a([],p)
for(d=h.length,g=0;g<h.length;h.length===d||(0,A.H)(h),++g)e.push(C.aT1(a2,h[g]))
d=A.a([],o)
for(a0=f.length,g=0;g<f.length;f.length===a0||(0,A.H)(f),++g)d.push(B.a.i(f[g].b))
a0=A.a([],p)
for(a1=f.length,g=0;g<f.length;f.length===a1||(0,A.H)(f),++g)a0.push(C.aT1(a2,f[g]))
w.push(new C.aaD(j,k,i,e,d,a0))
if(w.length>=3)break}return w},
lM:function lM(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bSM:function bSM(d){this.b=d
this.c=$},
bSN:function bSN(){},
bSO:function bSO(d){this.a=d},
fvF:function fvF(d){this.a=d},
h7u:function h7u(d){this.a=d},
h7v:function h7v(){},
h7w:function h7w(d){this.a=d},
h7x:function h7x(d,e){this.a=d
this.b=e},
h7y:function h7y(d,e,f){this.a=d
this.b=e
this.c=f},
h7t:function h7t(d,e){this.a=d
this.b=e},
h7z:function h7z(d){this.a=d},
h7A:function h7A(d){this.a=d},
h7B:function h7B(d,e,f){this.a=d
this.b=e
this.c=f},
h7s:function h7s(d,e){this.a=d
this.b=e},
fJp:function fJp(d,e){this.a=d
this.b=e},
auR:function auR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fZc:function fZc(){},
fZd:function fZd(){},
zK:function zK(d,e,f){this.a=d
this.b=e
this.c=f},
fFb:function fFb(d){this.a=d},
fMF:function fMF(d){this.a=d},
aly:function aly(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNx:function bNx(){},
N6:function N6(d,e,f){this.a=d
this.b=e
this.c=f},
bb9:function bb9(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
h7V:function h7V(){},
h7W:function h7W(d){this.a=d},
aaD:function aaD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZO:function fZO(d){this.a=d},
biv:function biv(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=-0.05
_.f=_.e=!1
_.r=0},
agy:function agy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=1},
akP:function akP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akQ:function akQ(d,e,f,g,h){var _=this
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
bLE:function bLE(d){this.a=d},
bLz:function bLz(){},
bLF:function bLF(){},
bLx:function bLx(){},
bLy:function bLy(){},
bLD:function bLD(d){this.a=d},
bLA:function bLA(d,e){this.a=d
this.b=e},
bLC:function bLC(d,e){this.a=d
this.b=e},
bLB:function bLB(d,e){this.a=d
this.b=e},
bLw:function bLw(d){this.a=d},
bdF:function bdF(d,e){this.b=d
this.a=e},
R5:function R5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aCg:function aCg(d,e,f){this.b=d
this.c=e
this.a=f},
aAE:function aAE(d,e,f){this.a=d
this.b=e
this.c=f},
avr:function avr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
avs:function avs(d,e,f){var _=this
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
crv:function crv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crw:function crw(d){this.a=d},
cru:function cru(d){this.a=d},
crx:function crx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cry:function cry(){},
crz:function crz(d,e){this.a=d
this.b=e},
crA:function crA(){},
crB:function crB(d){this.a=d},
crr:function crr(d){this.a=d},
crs:function crs(d,e){this.a=d
this.b=e},
crt:function crt(d,e,f){this.a=d
this.b=e
this.c=f},
crm:function crm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cro:function cro(d,e){this.a=d
this.b=e},
crp:function crp(d,e){this.a=d
this.b=e},
crn:function crn(d,e){this.a=d
this.b=e},
crl:function crl(){},
crq:function crq(){},
bd9:function bd9(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cRv:function cRv(){},
azp:function azp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
azq:function azq(d){var _=this
_.d=$
_.e=0
_.f=1
_.y=_.x=_.w=_.r=0
_.z=d
_.Q=-1
_.ax=_.at=_.as=!1
_.ay=0
_.c=_.a=_.ch=null},
cGo:function cGo(d){this.a=d},
cGn:function cGn(d){this.a=d},
cGw:function cGw(d,e){this.a=d
this.b=e},
cGx:function cGx(d,e){this.a=d
this.b=e},
cGy:function cGy(d){this.a=d},
cGv:function cGv(d){this.a=d},
cGz:function cGz(d){this.a=d},
cGA:function cGA(d,e){this.a=d
this.b=e},
cGB:function cGB(){},
cGC:function cGC(d){this.a=d},
cGq:function cGq(d){this.a=d},
cGr:function cGr(d,e){this.a=d
this.b=e},
cGp:function cGp(d,e){this.a=d
this.b=e},
cGs:function cGs(){},
cGt:function cGt(){},
cGu:function cGu(d,e){this.a=d
this.b=e},
aAo:function aAo(){},
aHC:function aHC(){},
hfM(d){var w=d.a,v=d.b,u=Math.min(w/450,v/900)
return new A.bs5((w-450*u)/2,(v-900*u)/2,u)},
agm:function agm(){},
f7v:function f7v(d){this.a=d},
aLu:function aLu(d){var _=this
_.a=d
_.b=null
_.c=""
_.d=0},
fhN:function fhN(d){this.a=d},
amR:function amR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amS:function amS(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=$
_.w=e
_.z=_.y=_.x=0
_.at=_.as=_.Q=!1
_.ay=_.ax=-9
_.qr$=f
_.MG$=g
_.anI$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bTy:function bTy(d){this.a=d},
bTx:function bTx(){},
bTv:function bTv(d){this.a=d},
bTt:function bTt(){},
bTu:function bTu(d){this.a=d},
bTq:function bTq(d,e){this.a=d
this.b=e},
bTr:function bTr(){},
bTs:function bTs(d){this.a=d},
bTw:function bTw(d,e){this.a=d
this.b=e},
bTp:function bTp(d){this.a=d},
btO:function btO(d,e){this.b=d
this.a=e},
f7w:function f7w(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f7x:function f7x(d,e,f){this.a=d
this.b=e
this.c=f},
f7y:function f7y(d,e,f){this.a=d
this.b=e
this.c=f},
f7z:function f7z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7A:function f7A(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f7B:function f7B(){},
amP:function amP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amQ:function amQ(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.x=_.w=_.r=_.f=0
_.y=-1
_.Q=_.z=$
_.as=e
_.ch=_.ay=_.ax=_.at=!1
_.cx=_.CW=-9
_.qr$=f
_.MG$=g
_.anI$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bTb:function bTb(){},
bTm:function bTm(d,e){this.a=d
this.b=e},
bTn:function bTn(d){this.a=d},
bTo:function bTo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTi:function bTi(){},
bTh:function bTh(d,e){this.a=d
this.b=e},
bTj:function bTj(d,e){this.a=d
this.b=e},
bTk:function bTk(){},
bTl:function bTl(d){this.a=d},
bTd:function bTd(d){this.a=d},
bTe:function bTe(d){this.a=d},
bTf:function bTf(d){this.a=d},
bTc:function bTc(d,e){this.a=d
this.b=e},
bTg:function bTg(d){this.a=d},
bkk:function bkk(d,e){this.b=d
this.a=e},
dsG:function dsG(){},
a2K:function a2K(d,e){this.a=d
this.b=e},
amL:function amL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amM:function amM(d,e,f,g,h,i){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=-1
_.at=_.as=_.z=_.y=_.x=0
_.ch=_.ay=_.ax=!1
_.cy=_.cx=_.CW=0
_.db=2.6
_.qr$=e
_.MG$=f
_.anI$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
bSY:function bSY(d){this.a=d},
bSX:function bSX(){},
bSW:function bSW(){},
bSQ:function bSQ(){},
bSR:function bSR(){},
bSV:function bSV(d,e,f){this.a=d
this.b=e
this.c=f},
bSU:function bSU(d){this.a=d},
bSS:function bSS(d,e){this.a=d
this.b=e},
bST:function bST(d){this.a=d},
bjK:function bjK(d,e){this.b=d
this.a=e},
aCj:function aCj(){},
bhi:function bhi(){},
aCl:function aCl(){},
bhj:function bhj(){},
aCm:function aCm(){},
bhk:function bhk(){},
uy(d,e,f,g,h){var w,v,u=null,t=A.p(18),s=A.a([],x.V)
s.push(new A.ad(0,B.I,f.j(0.4),B.hT,14))
w=x.p
v=A.a([],w)
if(g!=null)B.d.u(v,A.a([A.W(g,h,u,u,u,20),B.aa],w))
v.push(A.c(d,u,u,u,u,u,u,A.n(u,u,h,u,u,u,u,u,u,u,u,15,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u))
return A.ay(u,A.r(u,A.B(v,B.m,u,B.e,B.O,0,u,u),B.f,u,u,new A.q(f,u,u,t,s,u,B.o),u,u,u,u,Ab.a1O,u,u,u),B.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,u,!1,B.a3)},
hoS(d,e,f,g,h,i,j){return new C.amN(i,h,d,j,e,f,g,null)},
a7f:function a7f(d,e){this.c=d
this.a=e},
bjR:function bjR(d){this.a=d},
tO:function tO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bSP:function bSP(d){this.a=d},
II:function II(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WN:function WN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bmB:function bmB(d,e){var _=this
_.d=$
_.e=0
_.f=d
_.r=e
_.c=_.a=null},
e15:function e15(d,e){this.a=d
this.b=e},
e16:function e16(d){this.a=d},
e17:function e17(d,e){this.a=d
this.b=e},
e13:function e13(d){this.a=d},
e14:function e14(d){this.a=d},
e12:function e12(d){this.a=d},
e10:function e10(d){this.a=d},
e11:function e11(d){this.a=d},
e1_:function e1_(d,e){this.a=d
this.b=e},
e18:function e18(d){this.a=d},
e19:function e19(d,e){this.a=d
this.b=e},
e1a:function e1a(d,e){this.a=d
this.b=e},
e1b:function e1b(d,e){this.a=d
this.b=e},
e1e:function e1e(d,e){this.a=d
this.b=e},
e1f:function e1f(d,e){this.a=d
this.b=e},
e1g:function e1g(d,e){this.a=d
this.b=e},
e1h:function e1h(d,e){this.a=d
this.b=e},
e1i:function e1i(d,e){this.a=d
this.b=e},
e1j:function e1j(d,e,f){this.a=d
this.b=e
this.c=f},
e1k:function e1k(d,e){this.a=d
this.b=e},
e1l:function e1l(d,e){this.a=d
this.b=e},
e1c:function e1c(d){this.a=d},
e1d:function e1d(d){this.a=d},
a0B:function a0B(d,e){this.a=d
this.b=e},
amN:function amN(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
amO:function amO(d){var _=this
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
bT9:function bT9(d){this.a=d},
bTa:function bTa(d){this.a=d},
bT8:function bT8(d){this.a=d},
bT_:function bT_(d){this.a=d},
bT0:function bT0(d){this.a=d},
bSZ:function bSZ(d){this.a=d},
bT5:function bT5(d,e,f){this.a=d
this.b=e
this.c=f},
bT6:function bT6(d){this.a=d},
bT2:function bT2(d,e){this.a=d
this.b=e},
bT3:function bT3(d,e,f){this.a=d
this.b=e
this.c=f},
bT7:function bT7(){},
bT4:function bT4(d,e){this.a=d
this.b=e},
bT1:function bT1(d){this.a=d},
Ur:function Ur(d,e){this.c=d
this.a=e},
amK:function amK(d){var _=this
_.e=_.d=$
_.f=d
_.c=_.a=null},
bSA:function bSA(d){this.a=d},
bSB:function bSB(d){this.a=d},
bSL:function bSL(){},
bSK:function bSK(d,e,f){this.a=d
this.b=e
this.c=f},
bSF:function bSF(d,e){this.a=d
this.b=e},
bSE:function bSE(d,e){this.a=d
this.b=e},
bSG:function bSG(d){this.a=d},
bSH:function bSH(d,e){this.a=d
this.b=e},
bSI:function bSI(d,e){this.a=d
this.b=e},
bSD:function bSD(d,e){this.a=d
this.b=e},
bSJ:function bSJ(d,e,f){this.a=d
this.b=e
this.c=f},
bSC:function bSC(d,e){this.a=d
this.b=e},
imv(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="(1[5-9]\\d\\d|20\\d\\d)",a4=C.ajB(a6),a5=a4.length
if(a5===0)return""
w=A.S(x.N,x.P)
for(v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
w.n(0,u.a,u)}t=A.bK(new A.Y(Date.now(),0,!1))
s=new C.fIS(w,a4)
a5=a4.length
r='Family tree "'+a6.b+'" ('+a5+" people):\n"
for(q=A.U(a4),p=q.k("X<1>"),q=q.k("cR<1,m>"),o=q.k("K.E"),n=x.s,v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
m=A.a([],n)
l=u.c
if(l!==D.zf)m.push(l===D.wV?"male":"female")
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
m.push("child of "+l+k)}a0=A.A(new A.cR(new A.X(a4,new C.fIQ(u,f),p),new C.fIR(),q),o)
if(a0.length!==0)m.push("children: "+B.d.aJ(a0,", "))
l=m.length===0?"":" \u2014 "+B.d.aJ(m,"; ")
l=r+("- "+u.b+l)
a1=B.a.i(u.r)
r=a1.length
if(r!==0){l+=". Notes: "+(r>600?B.a.aw(a1,0,600)+"\u2026":a1)
r=l}else r=l
r+="\n"}return B.a.i(r.charCodeAt(0)==0?r:r)},
imw(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=C.ajB(a0),d=e.length
if(d===0)return""
w=x.N
v=A.S(w,x.P)
for(u=0;t=e.length,u<t;e.length===d||(0,A.H)(e),++u){s=e[u]
v.n(0,s.a,s)}r=new C.fIX(v,e)
q=new C.fIV(v)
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
for(l=B.d.gad(e),k=new A.eo(l,new C.fIW(p,m));k.A();t=f){j=l.gN(0)
i=A.a([],w)
h=r.$1(j)
if(h!=null)i.push("married to "+v.h(0,h).b)
g=j.d
if(g!=null&&v.am(0,g)&&h!==g)i.push("child of "+v.h(0,g).b)
j=j.b
f=i.length===0?"":" \u2014 "+B.d.aJ(i,", ")
f=t+("\u2022 "+j+f+"\n")}t+="\n"}return B.a.i(t.charCodeAt(0)==0?t:t)},
i7b(d,e,f,g){var w,v,u=C.imx(d,e)
if(u<=0||f.length<=u)return new A.ag1(!1,D.DY,f)
if(g.q(0,e.a))return new A.ag1(!1,D.DY,f)
w=A.U(f).c
v=A.cF(f,0,A.ds(u,"count",x.S),w).d1(0)
return new A.ag1(!0,A.cF(f,u,null,w).d1(0),v)},
i7c(d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=d5?d3.f:C.ajB(d3),d2=d1.length
if(d2===0)return D.hNc
w=x.N
v=A.S(w,x.P)
for(u=0;u<d1.length;d1.length===d2||(0,A.H)(d1),++u){t=d1[u]
v.bX(0,t.a,new C.djr(t))}s=new C.djI(v)
d2=x.dy
r=A.S(w,d2)
q=new C.djA(r)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
n=o.e
if(!s.$1(n)||n===o.a)continue
o=o.a
n.toString
q.$2(o,n)
q.$2(n,o)}m=new C.djz(r)
l=A.S(w,x.do)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
k=o.d
j=!0
if(s.$1(k)){i=o.a
if(k!==i){k.toString
j=m.$2(k,i)}}if(j)continue
J.bR(l.bX(0,k,new C.djs()),o)}h=new C.djy(s)
g=new C.djx(l,r)
p=v.$ti.k("ba<2>")
o=p.k("X<K.E>")
f=A.A(new A.X(new A.ba(v,p),new C.djt(h),o),o.k("K.E"))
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
a9=new C.djG(new C.djC(a1,a2,v,r,a3,l,d3,d4,a4,a5,a6),a8,A.S(p,d2),a7)
p=e.a
a9.$2(p,0)
for(o=new A.dv(v,v.r,v.e),j=a2.gamF(a2);o.A();){b0=o.d
i=b0.a
if(a1.q(0,i))continue
b1=A.ey([i],w)
for(;h.$1(b0);b0=k){k=v.h(0,b0.d)
i=k.a
if(a1.q(0,i)||!b1.K(0,i))break}if(h.$1(b0)&&a2.am(0,b0.d)){i=a2.h(0,b0.d)
i.toString
b2=i+1}else{i=r.h(0,b0.a)
b3=A.nM(J.dM(i==null?B.M:i,j))
if(b3!=null){i=a2.h(0,b3)
i.toString
b2=i}else b2=0}a9.$2(b0.a,b2)}b4=A.S(w,x.cc)
b5=A.a([],x.M)
b6=A.S(w,d2)
b7=new C.djq(a2,new C.djH(),b6,a3,b4,v,a4,a5,a6,b5)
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
b4.n(0,b8,new C.GU(o,new A.k(j.a+c2,j.b)))}for(d2=b5.length,c4=0;c4<d2;++c4){c5=b5[c4]
w=c5.b
b5[c4]=new C.L6(c5.a,new A.k(w.a+c2,w.b),c5.c,c5.d)}d2=b6.$ti.k("cx<1>")
d2=A.A(new A.cx(b6,d2),d2.k("K.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.H)(d2),++u){b8=d2[u]
o=b6.h(0,b8)
o.toString
b6.n(0,b8,o+c2)}c6=A.a([],x.dE)
a3.bM(0,new C.dju(c6,b4))
for(d2=new A.ce(a4,a4.$ti.k("ce<1,2>")).gad(0),w=x.g;d2.A();){c7=d2.d
c8=c7.a
c9=b6.h(0,c8)
if(c9==null)continue
o=A.a([],w)
for(j=J.aJ(c7.b);j.A();){i=j.gN(j)
if(b6.am(0,i)){d0=b6.h(0,i)
d0.toString
o.push(new A.k(d0,b4.h(0,i).b.b))}}for(j=B.d.gad(b5),i=new A.eo(j,new C.djv(c8));i.A();)o.push(j.gN(0).b)
if(o.length===0)continue
B.d.b_(o,new C.djw())
c6.push(new C.aLo(new A.k(c9,b4.h(0,c8).b.b+112),B.J,!1,o))}return new C.bho(b4,c6,b5,c0+c2+24,c1+24,p,b6.h(0,p))},
hES(d){var w=A.af("(1[5-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(d)
return w==null?null:w.b[1]},
hy2(d,e,f,g,h,i,j,k,l,m,n){return new C.a0R(k,f,j,e,l,n,m,d,g,h,i,null)},
aEd(d,e,f,g,h,i,j){return new C.bla(i,d,e,f,j,h,g,null)},
arR:function arR(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFK:function aFK(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
e2L:function e2L(d){this.a=d},
e2K:function e2K(d){this.a=d},
e2N:function e2N(d,e){this.a=d
this.b=e},
e2O:function e2O(d,e){this.a=d
this.b=e},
e2P:function e2P(d){this.a=d},
e2J:function e2J(d,e){this.a=d
this.b=e},
e2M:function e2M(d){this.a=d},
e2R:function e2R(d){this.a=d},
e2Q:function e2Q(d,e){this.a=d
this.b=e},
arL:function arL(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFH:function aFH(d,e,f){var _=this
_.d=$
_.e=d
_.f=!1
_.r=e
_.w=f
_.x=!1
_.c=_.a=_.y=null},
e2b:function e2b(d){this.a=d},
e29:function e29(d){this.a=d},
e2a:function e2a(d){this.a=d},
e2c:function e2c(d,e){this.a=d
this.b=e},
e26:function e26(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1y:function e1y(d){this.a=d},
e1z:function e1z(d,e){this.a=d
this.b=e},
e1Q:function e1Q(d){this.a=d},
e1O:function e1O(d){this.a=d},
e1P:function e1P(d,e){this.a=d
this.b=e},
e1R:function e1R(d){this.a=d},
e1S:function e1S(d,e){this.a=d
this.b=e},
e25:function e25(d,e){this.a=d
this.b=e},
e1N:function e1N(d){this.a=d},
e1M:function e1M(d){this.a=d},
e1L:function e1L(d,e){this.a=d
this.b=e},
e22:function e22(){},
e23:function e23(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e21:function e21(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e1W:function e1W(d){this.a=d},
e1X:function e1X(d,e,f){this.a=d
this.b=e
this.c=f},
e1V:function e1V(d,e){this.a=d
this.b=e},
e1Y:function e1Y(d,e){this.a=d
this.b=e},
e1T:function e1T(d,e){this.a=d
this.b=e},
e1U:function e1U(){},
e1Z:function e1Z(d,e){this.a=d
this.b=e},
e2_:function e2_(d){this.a=d},
e20:function e20(d,e){this.a=d
this.b=e},
e24:function e24(d,e){this.a=d
this.b=e},
e1m:function e1m(d,e){this.a=d
this.b=e},
e1n:function e1n(d,e){this.a=d
this.b=e},
e2e:function e2e(d,e,f){this.a=d
this.b=e
this.c=f},
e28:function e28(d,e,f){this.a=d
this.b=e
this.c=f},
e27:function e27(d){this.a=d},
e1o:function e1o(d){this.a=d},
e1p:function e1p(d){this.a=d},
e1q:function e1q(){},
e1r:function e1r(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1v:function e1v(d,e){this.a=d
this.b=e},
e1u:function e1u(d,e){this.a=d
this.b=e},
e1t:function e1t(d){this.a=d},
e1w:function e1w(d,e){this.a=d
this.b=e},
e1s:function e1s(d){this.a=d},
e2d:function e2d(d){this.a=d},
e1I:function e1I(){},
e1J:function e1J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1H:function e1H(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1D:function e1D(d,e,f){this.a=d
this.b=e
this.c=f},
e1C:function e1C(d,e,f){this.a=d
this.b=e
this.c=f},
e1A:function e1A(d,e){this.a=d
this.b=e},
e1E:function e1E(d){this.a=d},
e1F:function e1F(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1B:function e1B(d,e){this.a=d
this.b=e},
e1G:function e1G(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1K:function e1K(d,e){this.a=d
this.b=e},
e2l:function e2l(){},
e2m:function e2m(d,e){this.a=d
this.b=e},
e2n:function e2n(d){this.a=d},
e2o:function e2o(d,e){this.a=d
this.b=e},
e2h:function e2h(d){this.a=d},
e2f:function e2f(d,e){this.a=d
this.b=e},
e2i:function e2i(d,e){this.a=d
this.b=e},
e2j:function e2j(d,e){this.a=d
this.b=e},
e2k:function e2k(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2p:function e2p(d){this.a=d},
e2g:function e2g(d){this.a=d},
e1x:function e1x(d){this.a=d},
bhm:function bhm(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
djo:function djo(d){this.a=d},
djn:function djn(d,e){this.a=d
this.b=e},
djp:function djp(d){this.a=d},
djm:function djm(d,e){this.a=d
this.b=e},
fIS:function fIS(d,e){this.a=d
this.b=e},
fIT:function fIT(d){this.a=d},
fIU:function fIU(){},
fIQ:function fIQ(d,e){this.a=d
this.b=e},
fIR:function fIR(){},
fIX:function fIX(d,e){this.a=d
this.b=e},
fIY:function fIY(d){this.a=d},
fIZ:function fIZ(){},
fIV:function fIV(d){this.a=d},
fIW:function fIW(d,e){this.a=d
this.b=e},
L6:function L6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
GU:function GU(d,e){this.a=d
this.b=e},
bho:function bho(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
djr:function djr(d){this.a=d},
djI:function djI(d){this.a=d},
djA:function djA(d){this.a=d},
djB:function djB(){},
djz:function djz(d){this.a=d},
djs:function djs(){},
djy:function djy(d){this.a=d},
djx:function djx(d,e){this.a=d
this.b=e},
djt:function djt(d){this.a=d},
djC:function djC(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
djD:function djD(d){this.a=d},
djE:function djE(d){this.a=d},
djF:function djF(){},
djG:function djG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
djH:function djH(){},
djq:function djq(d,e,f,g,h,i,j,k,l,m){var _=this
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
dju:function dju(d,e){this.a=d
this.b=e},
djv:function djv(d){this.a=d},
djw:function djw(){},
aLo:function aLo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhp:function bhp(d,e){this.b=d
this.a=e},
djJ:function djJ(){},
djK:function djK(d){this.a=d},
djL:function djL(d){this.a=d},
djM:function djM(){},
blb:function blb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bgp:function bgp(d,e){this.b=d
this.a=e},
bza:function bza(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
fnz:function fnz(d){this.a=d},
bor:function bor(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
eYd:function eYd(d){this.a=d},
eYc:function eYc(d,e){this.a=d
this.b=e},
a0R:function a0R(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aEb:function aEb(){var _=this
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.as=_.Q=_.z=null
_.at=1
_.ax=0
_.ay=!1
_.c=_.a=null},
dxO:function dxO(d,e){this.a=d
this.b=e},
dxN:function dxN(d){this.a=d},
dxL:function dxL(d){this.a=d},
dxM:function dxM(d){this.a=d},
dxX:function dxX(d){this.a=d},
dxY:function dxY(d){this.a=d},
dxW:function dxW(d,e){this.a=d
this.b=e},
dxZ:function dxZ(){},
dy1:function dy1(d){this.a=d},
dxV:function dxV(d,e){this.a=d
this.b=e},
dy0:function dy0(){},
dy2:function dy2(d){this.a=d},
dxU:function dxU(d,e){this.a=d
this.b=e},
dy3:function dy3(d){this.a=d},
dxT:function dxT(d){this.a=d},
dy4:function dy4(d){this.a=d},
dxS:function dxS(d){this.a=d},
dy5:function dy5(d){this.a=d},
dxR:function dxR(d){this.a=d},
dy6:function dy6(d){this.a=d},
dxQ:function dxQ(d){this.a=d},
dy7:function dy7(d){this.a=d},
dxP:function dxP(d,e){this.a=d
this.b=e},
dy_:function dy_(d){this.a=d},
aeY:function aeY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bla:function bla(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aeX:function aeX(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i
_.$ti=j},
bl9:function bl9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dy8:function dy8(d){this.a=d},
dy9:function dy9(d,e){this.a=d
this.b=e},
aEc:function aEc(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aKr:function aKr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeZ:function aeZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dyj:function dyj(d){this.a=d},
dyi:function dyi(){},
GP:function GP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
hsX(d){var w=d.dd,v=x.N
return w.j5(w,new C.cgq(),v,v)},
hZO(d){var w=d.bw
if(w>=0)return w
return 5},
hsZ(d,e){var w,v=B.a.i(e.toLowerCase())
if(v.length===0)return null
w=C.hsX(d).h(0,v)
if(w==null||w.length===0)return null
return A.bm(w)},
hsY(d,e){var w=C.hsZ(d,e)
if(w!=null&&w.ca(new A.Y(Date.now(),0,!1)))return!0
return!1},
hZP(d,e){var w,v,u,t,s=B.a.i(e.toLowerCase())
if(s.length===0)return
w=x.N
v=A.a4(C.hsX(d),w,w)
u=C.hsZ(d,e)
t=u!=null&&u.ca(new A.Y(Date.now(),0,!1))?u:new A.Y(Date.now(),0,!1)
v.n(0,s,t.bO(A.dF(30,0,0,0,0,0).a).ac().al())
d.dd=v},
b23(d,e,f,g,h,i,j){var w=0,v=A.j(x.y),u,t
var $async$b23=A.e(function(k,l){if(k===1)return A.f(l,v)
for(;;)switch(w){case 0:if(j.w){u=!0
w=1
break}t=j.a
w=3
return A.b(A.lU(t,B.K3),$async$b23)
case 3:if(l){u=!0
w=1
break}u=A.lu(!1,f,t,!1,g.length!==0?g:"Subscribe for Family Tree access \u2014 create trees and upload photos (30 days).",B.K3,i)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b23,v)},
cgq:function cgq(){},
hZM(){var w,v=$.oa(),u=J.eI(8,x.N)
for(w=0;w<8;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i5(u)},
JC(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$JC=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$JC)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_family_tree_backup_codes_v1",null,!1,B.bP),$async$JC)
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
return A.i($async$JC,v)},
a8W(d){return C.hZN(d)},
hZN(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$a8W=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$a8W)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iQ("ngmy_family_tree_backup_codes_v1",A.J(["codes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d3,null),$async$a8W)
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
return A.i($async$a8W,v)},
cgp(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m
var $async$cgp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:n=B.a.i(d.toLowerCase())
if(n.length===0){u=null
w=1
break}m=J
w=3
return A.b(C.JC(),$async$cgp)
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
return A.i($async$cgp,v)},
OJ(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n
var $async$OJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=null
w=1
break}w=3
return A.b(C.cgp(d),$async$OJ)
case 3:t=f
w=t!=null?4:5
break
case 4:w=6
return A.b(C.JC(),$async$OJ)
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
return A.b(C.a8W(s),$async$OJ)
case 9:case 8:u=t
w=1
break
case 5:n=C.hZM()
w=10
return A.b(C.JC(),$async$OJ)
case 10:s=f
J.aN(s,n,A.J(["email",B.a.i(d.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=11
return A.b(C.a8W(s),$async$OJ)
case 11:u=n
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$OJ,v)},
b22(d){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b22=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d.toLowerCase())
if(j.length===0){w=1
break}w=3
return A.b(C.JC(),$async$b22)
case 3:t=f
for(s=J.dm(t),r=s.gdT(t),r=r.d1(r),q=r.length,p=x.f,o=!1,n=0;n<r.length;r.length===q||(0,A.H)(r),++n){m=r[n]
l=m.b
if(p.b(l)){k=J.t(l,"email")
k=B.a.i(J.l(k==null?"":k).toLowerCase())===j}else k=!1
if(k){s.U(t,m.a)
o=!0}}w=o?4:5
break
case 4:w=6
return A.b(C.a8W(t),$async$b22)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$b22,v)},
a8X(d,e,f){var w=0,v=A.j(x.H),u
var $async$a8X=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(f||B.a.i(d).length===0){w=1
break}w=6
return A.b(C.arQ(d,e),$async$a8X)
case 6:w=h?3:5
break
case 3:w=7
return A.b(C.OJ(d),$async$a8X)
case 7:w=4
break
case 5:w=8
return A.b(C.b22(d),$async$a8X)
case 8:case 4:case 1:return A.h(u,v)}})
return A.i($async$a8X,v)},
arK(d,e,f,g,h,i){var w=0,v=A.j(x.y),u,t,s,r,q,p,o
var $async$arK=A.e(function(j,k){if(j===1)return A.f(k,v)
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
return A.b(C.arQ(f,e),$async$arK)
case 5:k=!k
case 4:if(k){u=!1
w=1
break}w=6
return A.b(A.cg(),$async$arK)
case 6:if(!k){u=!1
w=1
break}o=J
w=7
return A.b(C.JC(),$async$arK)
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
return A.i($async$arK,v)},
b21(d,e){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$b21=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=B.a.i(d).toUpperCase()
if(r.length===0||r==="ADMIN-LOCAL"){u=!0
w=1
break}w=3
return A.b(A.cg(),$async$b21)
case 3:if(!g){u=!1
w=1
break}q=J
w=4
return A.b(C.JC(),$async$b21)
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
return A.i($async$b21,v)},
hZQ(){var w,v=$.oa(),u=J.eI(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i5(u)},
arN(d,e){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$arN=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$arN)
case 3:if(!g){u=null
w=1
break}t=C.hZQ()
w=4
return A.b(A.WO(),$async$arN)
case 4:s=g
r=B.dX.aM(B.S.au(d.fz(),null))
r=B.cP.gcl().aM(r)
q=e?999:2
J.aN(s,t,A.J(["ownerEmail",d.b,"code",d.a,"payload",r,"usesRemaining",q,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(A.a8Y(s),$async$arN)
case 5:p=e?999:2
u=new A.a1Z("NGMYFTSYNC2|"+t,t,p)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arN,v)},
arM(d){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$arM=A.e(function(e,a0){if(e===1)return A.f(a0,v)
for(;;)switch(w){case 0:g=B.a.i(d)
if(g.length===0){u=null
w=1
break}w=3
return A.b(A.WO(),$async$arM)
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
return A.b(C.b21(J.l(l==null?"":l),j),$async$arM)
case 4:if(!a0)$.am.$1("[family tree qr stash] owner code inactive; allowing stash restore")
m=m.h(n,"payload")
t=J.l(m==null?"":m)
if(J.aa(t)===0){u=null
w=1
break}s=null
try{r=B.cf.cF(0,B.cN.aM(t))
s=C.ht_(r)}catch(f){q=A.ac(f)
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
return A.b(A.a8Y(p),$async$arM)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arM,v)},
ht_(d){var w,v,u,t,s=null
try{w=B.S.aN(0,d,s)
if(!x.f.b(w))return s
u=J.t(w,"marker")
if(J.l(u==null?"":u)!=="ngmyFamilyTreeSync")return s
u=C.hZS(A.a4(w,x.N,x.z))
return u}catch(t){v=A.ac(t)
$.am.$1("[family tree sync] parse: "+A.v(v))
return s}},
hbJ(d){var w=0,v=A.j(x.m),u,t,s
var $async$hbJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(B.a.Z(s,"NGMYFTSYNC2|")){t=s.split("|")
if(t.length>=2){u=C.arM(t[1])
w=1
break}u=null
w=1
break}u=C.ht_(s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hbJ,v)},
hZS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.h(0,"code"),h=J.l(i==null?"":i)
i=d.h(0,"ownerEmail")
w=J.l(i==null?"":i)
if(h.length===0||w.length===0)return null
v=d.h(0,"trees")
i=x.j
if(i.b(v)){u=J.cJ(v,x.f)
u=A.ct(u,new C.cgs(),u.$ti.k("K.E"),x.k)
t=A.a0(u).k("X<K.E>")
s=A.A(new A.X(u,new C.cgt(),t),t.k("K.E"))}else s=A.a([],x._)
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
n=A.ct(n,new C.cgu(),n.$ti.k("K.E"),o)
k=A.a0(n).k("X<K.E>")
j=A.A(new A.X(n,new C.cgv(),k),k.k("K.E"))
if(j.length!==0)q.n(0,m,j)}return new C.arO(h,w,s,r,q)},
arQ(d,e){var w=0,v=A.j(x.y),u,t
var $async$arQ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=!1
w=1
break}if(T.OB(e,d)){u=!0
w=1
break}t=J
w=3
return A.b(C.Bw(d),$async$arQ)
case 3:u=t.cM(g)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arQ,v)},
cgB(d){var w=0,v=A.j(x.bC),u,t,s
var $async$cgB=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=J
w=3
return A.b(C.Bw(d),$async$cgB)
case 3:t=s.b9(f,new C.cgC(),x.cs)
t=A.A(t,t.$ti.k("ak.E"))
B.d.b_(t,new C.cgD())
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cgB,v)},
WP(d,e,f,g){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m
var $async$WP=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:if(B.a.i(e).length===0){u=null
w=1
break}t=!f
m=t
if(m){w=3
break}else i=m
w=4
break
case 3:w=5
return A.b(C.arQ(e,d),$async$WP)
case 5:i=!i
case 4:if(i){u=null
w=1
break}w=t?6:8
break
case 6:w=9
return A.b(C.OJ(e),$async$WP)
case 9:s=i
if(s==null){u=null
w=1
break}w=7
break
case 8:s="ADMIN-LOCAL"
case 7:w=10
return A.b(C.Bw(e),$async$WP)
case 10:r=i
if(g!=null&&B.a.i(g).length!==0){t=J.dM(r,new C.cgz(g))
r=A.A(t,t.$ti.k("K.E"))}t=J.a2(r)
if(t.gar(r)){u=null
w=1
break}t=t.dW(r,new C.cgA(e),x.k)
r=A.A(t,t.$ti.k("ak.E"))
q=A.S(x.N,x.d)
t=r.length,p=0
case 11:if(!(p<r.length)){w=13
break}o=r[p].a
w=14
return A.b(C.M1(e,o),$async$WP)
case 14:n=i
if(J.cM(n))q.n(0,o,n)
case 12:r.length===t||(0,A.H)(r),++p
w=11
break
case 13:u=new C.arO(s,B.a.i(e.toLowerCase()),r,new A.Y(Date.now(),0,!1),q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$WP,v)},
b26(d,e,f,g){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$b26=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WP(d,e,f,g),$async$b26)
case 3:q=i
if(q==null){u=null
w=1
break}t=g!=null&&q.c.length!==0?B.d.gH(q.c).b:"all-family-trees"
s=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
s=A.aE(t,s,"_")
r=q.a
u=A.M0(A.aeI(q.fz(),null,"  "),"ngmy-family-trees-"+s.toLowerCase()+"-"+r+".ngmy.json",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b26,v)},
b25(d,e,f,g){var w=0,v=A.j(x.eo),u,t,s,r
var $async$b25=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WP(d,e,f,g),$async$b25)
case 3:r=i
if(r==null){u=null
w=1
break}w=4
return A.b(C.arN(r,f),$async$b25)
case 4:t=i
if(t==null){u=null
w=1
break}s=t.a
u=new A.aIo(r.a,s,t.c)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b25,v)},
WQ(d,e,f,a0){var w=0,v=A.j(x.gG),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$WQ=A.e(function(a1,a2){if(a1===1)return A.f(a2,v)
for(;;)switch(w){case 0:w=3
return A.b(C.hbJ(a0),$async$WQ)
case 3:g=a2
if(g==null){u=null
w=1
break}t=B.a.Z(B.a.i(a0),"NGMYFTSYNC2|")
s=g.b
r=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
w=!t?4:5
break
case 4:w=6
return A.b(C.arK(g.a,d,e,f,s,r),$async$WQ)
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
return A.b(C.bEI(e,j),$async$WQ)
case 12:case 11:w=13
return A.b(C.ajj(e,j,s),$async$WQ)
case 13:h=n.h(0,i)
w=h!=null&&J.cM(h)?14:15
break
case 14:w=16
return A.b(C.BF(e,i,h),$async$WQ)
case 16:case 15:++m
l+=j.f.length
case 8:p.length===o||(0,A.H)(p),++k
w=7
break
case 9:if(m===0){u=null
w=1
break}u=new A.bsb(l,m,q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$WQ,v)},
arO:function arO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cgx:function cgx(){},
cgy:function cgy(){},
cgw:function cgw(){},
cgs:function cgs(){},
cgt:function cgt(){},
cgu:function cgu(){},
cgv:function cgv(){},
cgC:function cgC(){},
cgD:function cgD(){},
cgz:function cgz(d){this.a=d},
cgA:function cgA(d){this.a=d},
hl1(d,e,f,g,h,i,j){var w=j.a
if(w.length===0)return A.fz(null,x.H)
return A.iy(d,new C.arP(w,e,g,i,f,h,null),!0,null,x.H)},
djl(d,e,f,g,h,i,j,k){return new C.bhl(i,e,k,j,g,f,h,d,null)},
arP:function arP(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFJ:function aFJ(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
e2y:function e2y(d){this.a=d},
e2z:function e2z(d,e,f){this.a=d
this.b=e
this.c=f},
e2D:function e2D(d,e){this.a=d
this.b=e},
e2E:function e2E(d){this.a=d},
e2v:function e2v(d){this.a=d},
e2w:function e2w(d,e){this.a=d
this.b=e},
e2x:function e2x(d,e){this.a=d
this.b=e},
e2C:function e2C(d){this.a=d},
e2B:function e2B(d,e){this.a=d
this.b=e},
e2A:function e2A(){},
e2G:function e2G(d){this.a=d},
e2H:function e2H(d,e){this.a=d
this.b=e},
e2F:function e2F(d,e){this.a=d
this.b=e},
djN:function djN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhn:function bhn(d,e,f){this.d=d
this.e=e
this.a=f},
aeb:function aeb(d,e,f){this.c=d
this.d=e
this.a=f},
bhl:function bhl(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
bhq:function bhq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a18:function a18(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aFI:function aFI(){var _=this
_.d=!1
_.c=_.a=_.e=null},
e2q:function e2q(d,e){this.a=d
this.b=e},
e2r:function e2r(d){this.a=d},
e2s:function e2s(d){this.a=d},
e2t:function e2t(d){this.a=d},
e2u:function e2u(d){this.a=d},
a19:function a19(d){this.a=d},
bmC:function bmC(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
e2I:function e2I(d,e){this.a=d
this.b=e},
b0t(d,e){return new C.b0s(d,e,null)},
b0s:function b0s(d,e,f){this.c=d
this.d=e
this.a=f},
ioZ(d){if(!(d!=null&&B.a.Z(d,"ngmy:thumb:")))return null
return B.a.aX(d,11)},
ix9(d){return A.bW(B.L,null,new C.h0l(new C.ul(A.Q(d).ax.a===B.H)),d,!0,!0,!0,null,!1,!1,x.N)},
huU(d,e){return new C.auG(e,d,null)},
aSW(d,e,f,g,h,i,j){var w=C.ioZ(i)
if(w!=null)return A.bB(e,new A.a6(j,f,new C.a80(w,!0,null),null),B.ap)
return A.aSk(e,B.c1,f,g,h,i,j)},
mi:function mi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a80:function a80(d,e,f){this.c=d
this.d=e
this.a=f},
bmg:function bmg(d,e){var _=this
_.e=_.d=$
_.dG$=d
_.bh$=e
_.c=_.a=null},
dP_:function dP_(d){this.a=d},
dP0:function dP0(){},
dP1:function dP1(d,e){this.a=d
this.b=e},
bmf:function bmf(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
h0l:function h0l(d){this.a=d},
h0k:function h0k(d,e){this.a=d
this.b=e},
h0j:function h0j(d,e){this.a=d
this.b=e},
h0i:function h0i(d,e){this.a=d
this.b=e},
auG:function auG(d,e,f){this.c=d
this.d=e
this.a=f},
cpO:function cpO(d,e){this.a=d
this.b=e},
aNL:function aNL(){},
iwV(d){var w=null
return A.cp(w,w,!0,w,new C.h_J(),d,w,!0,!0,x.e2)},
iya(d,e,f,g,h){var w=null
return A.cp(w,w,!0,w,new C.h7c(h,g,f,e),d,w,!0,!0,x.N)},
iwX(d,e){var w=null
return A.cp(w,w,!0,w,new C.h_N(e),d,w,!0,!0,x.dY)},
iwW(d){var w=null
return A.cp(w,w,!0,w,new C.h_M(),d,w,!0,!0,x.c5)},
aVT:function aVT(d,e){this.a=d
this.b=e},
aVS:function aVS(d){this.a=d},
aTW:function aTW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h_J:function h_J(){},
h7c:function h7c(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h_N:function h_N(d){this.a=d},
h_M:function h_M(){},
a_M:function a_M(d,e){this.c=d
this.a=e},
aB0:function aB0(){var _=this
_.d=$
_.c=_.a=_.e=null},
daR:function daR(d){this.a=d},
daS:function daS(d){this.a=d},
daQ:function daQ(d,e){this.a=d
this.b=e},
daT:function daT(d){this.a=d},
daU:function daU(d){this.a=d},
a_L:function a_L(d){this.a=d},
aB_:function aB_(){this.d=$
this.c=this.a=null},
daN:function daN(d){this.a=d},
daO:function daO(d){this.a=d},
daP:function daP(d){this.a=d},
a_b:function a_b(d){this.a=d},
azC:function azC(){var _=this
_.r=_.f=_.e=_.d=$
_.w="each"
_.c=_.a=null},
cI3:function cI3(){},
cI9:function cI9(d){this.a=d},
cIa:function cIa(d){this.a=d},
cIb:function cIb(d){this.a=d},
cI8:function cI8(){},
cIc:function cIc(d){this.a=d},
cId:function cId(d){this.a=d},
cI7:function cI7(){},
cIe:function cIe(d,e){this.a=d
this.b=e},
cI6:function cI6(d,e){this.a=d
this.b=e},
cI4:function cI4(d,e){this.a=d
this.b=e},
cIf:function cIf(d){this.a=d},
cI5:function cI5(){},
cIg:function cIg(d){this.a=d},
a2X:function a2X(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bz2:function bz2(){this.d=$
this.c=this.a=null},
fn4:function fn4(d,e){this.a=d
this.b=e},
fn5:function fn5(d){this.a=d},
fn6:function fn6(d,e){this.a=d
this.b=e},
adc:function adc(d,e){this.a=d
this.b=e},
GD:function GD(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bz0:function bz0(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fn2:function fn2(d,e){this.a=d
this.b=e},
azv:function azv(d,e){this.c=d
this.a=e},
bz1:function bz1(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fn3:function fn3(d){this.a=d},
bz_:function bz_(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aPN:function aPN(){},
aPO:function aPO(){},
bGG(d,e,f,g){var w,v=null,u=Math.abs(d),t=B.h.bb(u),s=B.n.D(B.h.R((u-t)*100),0,99),r=d<0?"-":"",q=A.o8(B.n.v(t),A.af("(\\d{1,3})(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new C.fZ_(),v),p=f?34:16,o=f?18:12,n=A.a([],x.R)
if(r.length!==0)n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p*0.7,v,v,g,v,v,!0,v,v,v,v,v,v,v,v),r))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.82),v,v,v,v,v,v,v,v,o,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),"$"))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p,v,v,g,v,1.05,!0,v,-0.6,v,v,v,v,v,v),q))
w=B.a.b3(B.n.v(s),2,"0")
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.88),v,v,v,v,v,v,v,v,o,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),"."+w))
return A.KF(A.cY(n,v,v,v,v,v,v,v,v,v,v),v,v,v,v)},
aSD(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aSD=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(new A.iv().lB(85,1280,B.f4),$async$aSD)
case 3:m=e
if(m==null){u=null
w=1
break}t=5
w=8
return A.b(m.fO(),$async$aSD)
case 8:r=e
if(J.aa(r)===0){u=null
w=1
break}q=C.huT()
w=9
return A.b(C.cpN(q,r),$async$aSD)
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
return A.i($async$aSD,v)},
aSU(d,e){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aSU=A.e(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d==null?null:B.a.i(d)
if(g==null||g.length===0){u=null
w=1
break}i=B.a.Z(g,"ngmy:ws-thumb:")
if(i){u=C.cpK(g)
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
return A.b(A.Hw(p,!0,null,o).d5(0,B.fN),$async$aSU)
case 9:n=a1
w=10
return A.b(n.li(),$async$aSU)
case 10:m=a1
w=11
return A.b(m.b.hu(B.h6),$async$aSU)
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
return A.i($async$aSU,v)},
fZ_:function fZ_(){},
ul:function ul(d){this.a=d},
auF:function auF(d,e,f){this.c=d
this.d=e
this.a=f},
aHc:function aHc(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
eVn:function eVn(d,e){this.a=d
this.b=e},
eVe:function eVe(d){this.a=d},
eVf:function eVf(d){this.a=d},
eVl:function eVl(d,e){this.a=d
this.b=e},
eVk:function eVk(d,e){this.a=d
this.b=e},
eVh:function eVh(d,e){this.a=d
this.b=e},
eVg:function eVg(d,e){this.a=d
this.b=e},
eVi:function eVi(d){this.a=d},
eVj:function eVj(d,e){this.a=d
this.b=e},
eVm:function eVm(d,e){this.a=d
this.b=e},
eV9:function eV9(d,e){this.a=d
this.b=e},
eVd:function eVd(d){this.a=d},
eVc:function eVc(d,e){this.a=d
this.b=e},
eVb:function eVb(d){this.a=d},
eVo:function eVo(d,e){this.a=d
this.b=e},
eVp:function eVp(d,e){this.a=d
this.b=e},
eVa:function eVa(d,e){this.a=d
this.b=e},
hJ2(d,e,f){var w="thumbnailPath",v=e.aj()
if(f!=null&&f.length!==0)v.n(0,w,f)
else v.U(0,w)
return A.J(["type","ngmy_worksheet_project_v1","ownerEmail",B.a.i(d),"exportedAt",new A.Y(Date.now(),0,!1).ac().al(),"project",v],x.N,x.z)},
fZ0(d,e,f){var w=0,v=A.j(x.N),u
var $async$fZ0=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:u=B.S.au(C.hJ2(e,f,f.c),null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fZ0,v)},
bGI(d,e){var w=0,v=A.j(x.N),u,t,s,r
var $async$bGI=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=C
w=4
return A.b(C.fZ0(!0,d,e),$async$bGI)
case 4:w=3
return A.b(r.auD(g,d,e.a),$async$bGI)
case 3:s=g
if(s!=null){u=s.a
w=1
break}t=B.dX.aM(B.S.au(C.hJ2(d,e,null),null))
u="NGMY_WS:"+B.kG.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGI,v)},
hzw(d){var w,v=d.z,u=v==null?null:B.a.i(v)
if(u!=null&&u.length!==0)return u
v=d.d
w=v==null?null:B.a.i(v)
if(w!=null&&w.length!==0)return w
return null},
hkF(d){var w,v,u,t="ngmy_worksheet_project_v1",s=B.a.i(d)
if(J.aa(s)===0)return!1
if(J.dx(s,"NGMYWSSYNC2|"))return!0
if(J.dx(s,"NGMY_WS:"))return!0
if(J.er(s,t))return!0
if(J.dx(s,"{"))try{w=B.S.aN(0,s,null)
if(x.f.b(w)){v=J.t(w,"type")
v=J.l(v==null?"":v)===t}else v=!1
if(v)return!0}catch(u){}return!1},
iuG(d){var w,v,u,t=C.hzw(d)
if(t==null)return null
if(C.hkF(t))return t
w=B.a.cd(t,"NGMYWSSYNC2|")
if(w>=0){v=B.a.i(B.a.aX(t,w))
if(C.hkF(v))return v}u=B.a.cd(t,"NGMY_WS:")
if(u>=0){v=B.a.i(B.a.aX(t,u))
if(C.hkF(v))return v}return null},
hkE(d){var w,v,u,t,s,r=null,q=B.a.i(d)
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
t=C.hej(A.a4(u,x.N,x.z))
return t}catch(s){return r}},
bGH(d){var w=0,v=A.j(x.o),u,t,s,r
var $async$bGH=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.a.i(d)
w=B.a.Z(r,"NGMYWSSYNC2|")?3:4
break
case 3:t=r.split("|")
w=t.length>=2?5:6
break
case 5:w=7
return A.b(C.auC(t[1]),$async$bGH)
case 7:s=f
if(s!=null&&B.a.i(s).length!==0){u=C.hkE(s)
w=1
break}case 6:u=null
w=1
break
case 4:u=C.hkE(r)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGH,v)},
hkD(d){var w=B.n.v(1000*Date.now()),v=d.b
if(B.a.i(v).length===0)v="Shared project"
return new C.lX(w,v,d.c,d.d,new A.Y(Date.now(),0,!1))},
bGc(){var w=0,v=A.j(x.o),u,t
var $async$bGc=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.Mi(),$async$bGc)
case 3:t=e
if(t==null||B.a.i(t).length===0){u=null
w=1
break}u=C.hkE(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGc,v)},
hK3(d,e,f,g){return A.bW(B.L,null,new C.h7_(f,g,e),d,!0,!0,!0,null,!1,!1,x.H)},
h7_:function h7_(d,e,f){this.a=d
this.b=e
this.c=f},
aff:function aff(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eVr:function eVr(d,e){this.a=d
this.b=e},
eVs:function eVs(d,e){this.a=d
this.b=e},
eVt:function eVt(d,e){this.a=d
this.b=e},
eVu:function eVu(d,e){this.a=d
this.b=e},
eVq:function eVq(d){this.a=d},
auz:function auz(d,e,f){this.c=d
this.d=e
this.a=f},
bnX:function bnX(){var _=this
_.c=_.a=_.e=_.d=null},
eV4:function eV4(d,e){this.a=d
this.b=e},
eV5:function eV5(d){this.a=d},
eV6:function eV6(d){this.a=d},
auE:function auE(d){this.a=d},
aHb:function aHb(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
eV8:function eV8(d){this.a=d},
eV7:function eV7(d){this.a=d},
i1Q(d,e,f,g,h){return new C.Pm(h,g,d,e,f,null)},
aMb:function aMb(d,e){this.a=d
this.b=e},
Pm:function Pm(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHd:function aHd(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=0
_.c=_.a=null},
eVR:function eVR(){},
eVN:function eVN(d,e){this.a=d
this.b=e},
eVO:function eVO(d){this.a=d},
eVy:function eVy(d){this.a=d},
eVw:function eVw(d){this.a=d},
eVx:function eVx(d){this.a=d},
eVH:function eVH(d,e){this.a=d
this.b=e},
eVE:function eVE(d,e){this.a=d
this.b=e},
eVF:function eVF(d,e){this.a=d
this.b=e},
eVG:function eVG(d,e,f){this.a=d
this.b=e
this.c=f},
eVC:function eVC(d,e,f){this.a=d
this.b=e
this.c=f},
eVA:function eVA(d){this.a=d},
eVB:function eVB(d){this.a=d},
eVD:function eVD(d){this.a=d},
eVU:function eVU(d){this.a=d},
eVT:function eVT(d){this.a=d},
eVV:function eVV(d){this.a=d},
eVS:function eVS(d){this.a=d},
eVv:function eVv(d){this.a=d},
eVz:function eVz(d,e){this.a=d
this.b=e},
eVQ:function eVQ(d,e){this.a=d
this.b=e},
eVP:function eVP(d,e){this.a=d
this.b=e},
eVK:function eVK(d){this.a=d},
eVL:function eVL(d){this.a=d},
eVM:function eVM(d,e){this.a=d
this.b=e},
eVJ:function eVJ(d,e){this.a=d
this.b=e},
eVI:function eVI(d,e,f){this.a=d
this.b=e
this.c=f},
bAN:function bAN(){},
Bj(d){var w,v=B.a.i(d.toLowerCase())
if(v.length===0)return""
w=A.af("[^a-z0-9@._+-]",!0,!1,!1,!1)
return A.aE(v,w,"_")},
ahP(d,e,f){return C.iim(d,e,f)},
iim(d,e,f){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o
var $async$ahP=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(d.aE("String",e,f),$async$ahP)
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
return A.i($async$ahP,v)},
ahO(d,e){return C.iil(d,e)},
iil(d,e){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$ahO=A.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.U(0,e),$async$ahO)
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
return A.i($async$ahO,v)},
ih9(d,e){var w,v,u=e==null?null:B.a.i(e)
if(u!=null&&u.length!==0)return d.U8(u)
w=d.c
v=w==null?null:B.a.i(w)
if(v!=null&&v.length!==0)return d
return d},
bDB(d){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$bDB=A.e(function(e,f){if(e===1)return A.f(f,v)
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
return A.b(C.b52(q),$async$bDB)
case 5:s=f
if(s!=null){u=s
w=1
break}w=6
return A.b(C.aSU(q,!1),$async$bDB)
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
return A.i($async$bDB,v)},
hQp(d){var w,v,u,t,s,r="unitLabel",q="each",p=A.aT(d.h(0,"price")),o=p==null?null:p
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
s=J.l(s==null?q:s)}return new C.rG(p,u,t,v,s)}p=d.h(0,"id")
p=J.l(p==null?"":p)
u=d.h(0,"name")
return new C.rG(p,J.l(u==null?"":u),1,o,q)},
hej(d){var w,v,u,t,s=d.h(0,"items"),r=A.a([],x.C)
if(x.j.b(s)){w=J.cJ(s,x.f)
w=A.ct(w,new C.cHm(),w.$ti.k("K.E"),x.Q)
v=A.a0(w).k("X<K.E>")
r=A.A(new A.X(w,new C.cHn(),v),v.k("K.E"))}w=d.h(0,"id")
w=J.l(w==null?"":w)
v=d.h(0,"name")
v=J.l(v==null?"":v)
u=d.h(0,"thumbnailPath")
u=u==null?null:J.l(u)
t=d.h(0,"createdAt")
t=A.bm(J.l(t==null?"":t))
return new C.lX(w,v,u,r,t==null?new A.Y(Date.now(),0,!1):t)},
imr(d){var w=d==null?"":d
switch(w.toLowerCase()){case"male":case"m":return D.wV
case"female":case"f":return D.oC
default:return D.zf}},
hFr(d){switch(d.a){case 0:return"male"
case 1:return"female"
case 2:return"unknown"}},
hoT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"id")
i=J.l(i==null?"":i)
w=d.h(0,"name")
w=J.l(w==null?"":w)
v=d.h(0,"gender")
v=C.imr(v==null?j:J.l(v))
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
imt(d){var w=d==null?"":d
switch(w.toLowerCase()){case"editor":return D.Pv
case"viewer":return D.kT
default:return D.uU}},
imu(d){switch(d.a){case 1:return"editor"
case 2:return"viewer"
case 0:return"owner"}},
Hx(d,e){var w=B.a.i(d.x)
if(w.length!==0)return B.a.i(w.toLowerCase())
return B.a.i(e.toLowerCase())},
aRC(d,e){return B.a.i(e.toLowerCase())===C.Hx(d,e)&&d.y!==D.kT},
uz(d,e){var w,v=d.y
if(v===D.kT)return!1
w=B.a.i(e.toLowerCase())
if(w===C.Hx(d,e))return!0
if(v===D.Pv)return!0
v=d.e
return new A.O(v,A.hkJ(),A.U(v).k("O<1,m>")).q(0,w)},
ilO(d){return J.dM(d,new C.fHL()).gI(0)},
h7L(d){var w=0,v=A.j(x.y),u,t
var $async$h7L=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=J
w=3
return A.b(C.Bw(d),$async$h7L)
case 3:u=t.uO(f,new C.h7M(d))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h7L,v)},
bEI(d,e){var w=0,v=A.j(x.H),u,t
var $async$bEI=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Bw(d),$async$bEI)
case 3:t=g
if(J.uO(t,new C.fFa(e))){w=1
break}if(C.ilO(t)>=2)throw A.V(A.bd("You can only keep 2 shared family trees. Remove one before importing another."))
case 1:return A.h(u,v)}})
return A.i($async$bEI,v)},
amU(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.h(0,"members"),g=A.a([],x.u),f=x.j
if(f.b(h)){w=J.cJ(h,x.f)
w=A.ct(w,new C.bTB(),w.$ti.k("K.E"),x.P)
v=A.a0(w).k("X<K.E>")
g=A.A(new A.X(w,new C.bTC(),v),v.k("K.E"))}u=d.h(0,"collaboratorEmails")
if(f.b(u)){w=J.b9(u,new C.bTD(),x.N)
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
n=C.imt(n==null?null:J.l(n))
m=A.a([],x.Y)
f=J.aJ(f.b(d.h(0,"games"))?f.a(d.h(0,"games")):B.bK)
l=x.f
k=x.N
j=x.z
while(f.A()){i=f.gN(f)
if(l.b(i))m.push(A.a4(i,k,j))}return new C.ld(w,v,s,!r,t,g,q,p,o,n,m)},
hFG(d){var w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(d.toUpperCase(),w,"")
w=v.length
if(w===0)return"TREE"
return w<=8?v:B.a.aw(v,0,8)},
DZ(d){var w=0,v=A.j(x.gk),u,t,s,r,q,p,o,n,m,l
var $async$DZ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.T0(d),$async$DZ)
case 3:l=f
if(l.length===0){u=A.a([],x.D)
w=1
break}w=4
return A.b(A.aB(),$async$DZ)
case 4:t=f
w=5
return A.b(t.a7W(0),$async$DZ)
case 5:w=6
return A.b(C.fvb(t,l),$async$DZ)
case 6:s=f
if(J.cM(s)){u=s
w=1
break}r=B.a.gY(B.a.i(l.toLowerCase()))
q=t.a
p=J.a2(q)
o=A.b_(p.h(q,"ngmy_worksheets_projects_v2_"+Math.abs(r)))
w=o!=null&&o.length!==0?7:8
break
case 7:n=C.hAd(o)
w=n.length!==0?9:10
break
case 9:w=11
return A.b(C.pp(l,n),$async$DZ)
case 11:u=n
w=1
break
case 10:case 8:m=A.b_(p.h(q,"ngmy_worksheets_projects_v1_"+Math.abs(B.a.gY(l))))
w=m!=null&&m.length!==0?12:13
break
case 12:n=C.hAd(m)
w=n.length!==0?14:15
break
case 14:w=16
return A.b(C.pp(l,n),$async$DZ)
case 16:u=n
w=1
break
case 15:case 13:u=A.a([],x.D)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$DZ,v)},
fvb(d,e){return C.ieu(d,e)},
ieu(a8,a9){var w=0,v=A.j(x.gk),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$fvb=A.e(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a8.a
a4=J.a2(a3)
a5=A.b_(a4.h(a3,"ngmy_worksheets_index_v3_"+C.Bj(a9)))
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
break}m=A.b_(a4.h(a3,"ngmy_worksheet_item_v3_"+C.Bj(a9)+"_"+n))
if(m==null||m.length===0){w=7
break}t=10
l=B.S.aN(0,m,null)
if(!a0.b(l)){w=7
break}k=C.hej(A.a4(l,e,d))
w=k.a.length!==0&&k.b.length!==0?13:14
break
case 13:j=A.b_(a4.h(a3,"ngmy_worksheet_thumb_v3_"+C.Bj(a9)+"_"+n))
i=C.ih9(k,j)
a1=i.c
h=a1==null?null:B.a.i(a1)
w=h!=null&&B.a.Z(h,"data:image")?15:16
break
case 15:w=17
return A.b(C.b52(h),$async$fvb)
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
case 8:J.Ta(q,new C.fvc())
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
return A.i($async$fvb,v)},
bFa(d,e){var w=0,v=A.j(x.o),u,t,s,r,q,p
var $async$bFa=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.T0(d),$async$bFa)
case 3:r=g
q=B.a.i(e)
if(r.length===0||q.length===0){u=null
w=1
break}p=J
w=4
return A.b(C.DZ(r),$async$bFa)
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
return A.i($async$bFa,v)},
hAd(d){var w,v,u,t
try{w=B.S.aN(0,d,null)
if(!x.j.b(w)){v=A.a([],x.D)
return v}v=J.cJ(w,x.f)
v=A.ct(v,new C.fqw(),v.$ti.k("K.E"),x.fA)
u=A.a0(v).k("X<K.E>")
v=A.A(new A.X(v,new C.fqx(),u),u.k("K.E"))
B.d.b_(v,new C.fqy())
return v}catch(t){v=A.a([],x.D)
return v}},
pp(d,e){return C.iwL(d,e)},
iwL(b2,b3){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$pp=A.e(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.T0(b2),$async$pp)
case 3:a8=b5
if(J.aa(a8)===0){u=!1
w=1
break}w=4
return A.b(A.aB(),$async$pp)
case 4:r=b5
q=A.a([],x.s)
t=6
a2=C.Bj(a8)
p=A.b_(J.t(r.a,"ngmy_worksheets_index_v3_"+a2))
w=p!=null&&p.length!==0?9:10
break
case 9:t=12
a2=x.N
o=J.b9(x.j.a(B.S.aN(0,p,null)),new C.h_x(),a2).fI(0)
a2=J.b9(b3,new C.h_y(),a2).c_(0,new C.h_z())
n=A.d8(a2,a2.$ti.k("K.E"))
a2=o,a2=A.e3(a2,a2.r,A.a0(a2).c),a3=a2.$ti.c,a4=x.f
case 15:if(!a2.A()){w=16
break}a5=a2.d
m=a5==null?a3.a(a5):a5
w=!J.er(n,m)?17:18
break
case 17:a5=C.Bj(a8)
l=A.b_(J.t(r.a,"ngmy_worksheet_thumb_v3_"+a5+"_"+m))
w=19
return A.b(C.aa8(l),$async$pp)
case 19:t=21
a5=C.Bj(a8)
k=A.b_(J.t(r.a,"ngmy_worksheet_item_v3_"+a5+"_"+m))
w=k!=null&&k.length!==0?24:25
break
case 24:j=B.S.aN(0,k,null)
w=a4.b(j)?26:27
break
case 26:a5=J.t(j,"thumbnailPath")
w=28
return A.b(C.aa8(a5==null?null:J.l(a5)),$async$pp)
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
return A.b(C.ahO(r,"ngmy_worksheet_item_v3_"+C.Bj(a8)+"_"+m),$async$pp)
case 29:w=30
return A.b(C.ahO(r,"ngmy_worksheet_thumb_v3_"+C.Bj(a8)+"_"+m),$async$pp)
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
return A.b(C.bDB(h),$async$pp)
case 36:f=b5
w=f!=null&&f.length!==0?37:39
break
case 37:a4=i.a
w=40
return A.b(C.ahP(r,"ngmy_worksheet_thumb_v3_"+C.Bj(a8)+"_"+a4,f),$async$pp)
case 40:g=i.U8(f)
w=38
break
case 39:$.am.$1("[worksheets] photo not saved for "+i.a+" \u2014 saving project without thumbnail")
a4=i.a
w=41
return A.b(C.ahO(r,"ngmy_worksheet_thumb_v3_"+C.Bj(a8)+"_"+a4),$async$pp)
case 41:g=i.U8(null)
case 38:w=34
break
case 35:a4=i.a
w=42
return A.b(C.ahO(r,"ngmy_worksheet_thumb_v3_"+C.Bj(a8)+"_"+a4),$async$pp)
case 42:case 34:a4=i.a
w=43
return A.b(C.ahP(r,"ngmy_worksheet_item_v3_"+C.Bj(a8)+"_"+a4,B.S.au(g.aj(),null)),$async$pp)
case 43:e=b5
if(!e){$.am.$1("[worksheets] failed to save project "+i.a+" for "+A.v(a8))
w=31
break}J.bR(q,i.a)
w=31
break
case 32:w=44
return A.b(C.ahP(r,"ngmy_worksheets_index_v3_"+C.Bj(a8),B.S.au(q,null)),$async$pp)
case 44:d=b5
if(!d){$.am.$1("[worksheets] failed to save project index for "+A.v(a8))
u=!1
w=1
break}a3=a2.f5(b3,new C.h_A(q))
a4=a3.$ti.k("cR<1,a7<m,@>>")
a7=A.A(new A.cR(a3,new C.h_B(),a4),a4.k("K.E"))
a0=a7
w=45
return A.b(C.ahP(r,"ngmy_worksheets_projects_v2_"+Math.abs(B.a.gY(B.a.i(a8.toLowerCase()))),B.S.au(a0,null)),$async$pp)
case 45:w=46
return A.b(J.hPu(r),$async$pp)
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
Ms(d,e){var w=0,v=A.j(x.y),u,t,s,r
var $async$Ms=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.DZ(d),$async$Ms)
case 3:t=g
s=J.cL(t)
r=s.bp(t,new C.h7K(e))
if(r===-1)s.cf(t,0,e)
else s.n(t,r,e)
u=C.pp(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Ms,v)},
bEX(d,e){var w=0,v=A.j(x.H),u
var $async$bEX=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.DZ(d),$async$bEX)
case 2:u=g
J.mS(u,new C.fIe(e))
w=3
return A.b(C.pp(d,u),$async$bEX)
case 3:return A.h(null,v)}})
return A.i($async$bEX,v)},
Hz(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Hz=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$Hz)
case 3:l=f
k=A.a([],x._)
j=B.a.gY(B.a.i(d.toLowerCase()))
i=A.b_(J.t(l.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(j)))
if(i!=null&&i.length!==0)try{t=B.S.aN(0,i,null)
if(x.j.b(t)){j=J.cJ(t,x.f)
j=A.ct(j,new C.fLP(),j.$ti.k("K.E"),x.k)
s=A.a0(j).k("X<K.E>")
r=A.A(new A.X(j,new C.fLQ(),s),s.k("K.E"))
B.d.b_(r,new C.fLR())
k=r}}catch(h){}w=4
return A.b(C.frs(d),$async$Hz)
case 4:p=f
if(p==null){u=k
w=1
break}o=C.ieU(k,p,d)
j=A.U(o)
s=j.k("O<1,a7<m,@>>")
s=A.A(new A.O(o,new C.fLS(),s),s.k("ak.E"))
n=B.S.au(s,null)
s=i
w=n!==(s==null?"":s)?5:6
break
case 5:w=7
return A.b(C.S7(d,o),$async$Hz)
case 7:case 6:j=j.k("X<1>")
m=A.A(new A.X(o,new C.fLT(d),j),j.k("K.E"))
if(m.length!==0)C.aRn(d,m)
u=o
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Hz,v)},
h_i(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$h_i=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.S7(d,e),$async$h_i)
case 3:t=J.dM(e,new C.h_j(d))
s=A.A(t,t.$ti.k("K.E"))
if(s.length===0){u=!0
w=1
break}u=C.aRn(d,s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h_i,v)},
a4F(d,e){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a4F=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=A.a([],x._)
w=2
return A.b(A.aB(),$async$a4F)
case 2:n=g
m=B.a.gY(B.a.i(d.toLowerCase()))
l=A.b_(J.t(n.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(m)))
if(l!=null&&l.length!==0)try{u=B.S.aN(0,l,null)
if(x.j.b(u)){m=J.cJ(u,x.f)
m=A.ct(m,new C.h7F(),m.$ti.k("K.E"),x.k)
t=A.a0(m).k("X<K.E>")
s=A.A(new A.X(m,new C.h7G(),t),t.k("K.E"))
o=s}}catch(k){}q=J.nF(o,new C.h7H(e))
if(B.a.i(e.x).length===0&&C.uz(e,d)){m=B.a.i(d.toLowerCase())
p=e.aGM(e.y===D.kT?D.kT:D.uU,m)}else p=e
if(q===-1)J.lG(o,0,p)
else J.aN(o,q,p)
w=3
return A.b(C.S7(d,o),$async$a4F)
case 3:w=C.uz(p,d)?4:5
break
case 4:w=6
return A.b(C.aRm(C.Hx(p,d),p),$async$a4F)
case 6:if(!g)$.am.$1("[family_trees] cloud save failed for "+p.a+" \u2014 run supabase/family_trees_table.sql if table is missing")
case 5:return A.h(null,v)}})
return A.i($async$a4F,v)},
aRA(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$aRA=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Hz(d),$async$aRA)
case 2:u=g
t=J.cL(u)
s=A.nM(t.f5(u,new C.fHW(e)))
t.bq(u,new C.fHX(e))
w=3
return A.b(C.S7(d,u),$async$aRA)
case 3:w=s!=null&&C.aRC(s,d)?4:5
break
case 4:w=6
return A.b(C.fqA(e),$async$aRA)
case 6:case 5:return A.h(null,v)}})
return A.i($async$aRA,v)},
ajB(d){var w=d.f,v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.h7Q(),v),v.k("K.E"))
return w},
hi2(d,e){var w,v=d.f,u=A.nM(new A.X(v,new C.fHq(e),A.U(v).k("X<1>")))
v=C.ajB(d)
w=A.U(v).k("X<1>")
v=A.A(new A.X(v,new C.fHr(e,u),w),w.k("K.E"))
B.d.b_(v,new C.fHs())
return v},
imx(d,e){var w=e.at
if(w>0)return w
w=d.w
if(w>0)return w
return 0},
hK7(d,e){var w,v,u=e.d
if(u==null||u.length===0)return 0
w=B.d.bp(C.hi2(d,u),new C.h7d(e))
if(w>=0)return w+1
v=e.Q
return v>0?v:0},
io2(d,e){var w
if(e==null||e.length===0)return 1
w=C.hi2(d,e)
if(w.length===0)return 1
return new A.O(w,new C.fMG(),A.U(w).k("O<1,G>")).eJ(0,B.wi)+1},
iwE(d){var w,v=C.ajB(d)
if(v.length===0)return null
w=new A.X(v,new C.h_c(),A.U(v).k("X<1>"))
if(!w.gar(0))return w.gH(0)
return B.d.gH(v)},
ims(d){return A.J(["id",d.a,"name",d.b,"gender",C.hFr(d.c),"birthDate",d.w,"birthPlace",d.x,"deathDate",d.y,"occupation",d.z,"notes",d.r,"parentId",d.d,"spouseId",d.e,"birthOrder",d.Q,"hidden",d.as,"visibleChildrenCap",d.at],x.N,x.z)},
inY(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=x.N,a1=A.S(a0,x.P)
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
n=n!==D.zf?n:q.c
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
d=q.aGH(m,f,l,k,n,e,p,i,j,h,q.f,g,d)
p=d}s.push(p)}for(a0=w.length,u=0;u<w.length;w.length===a0||(0,A.H)(w),++u){o=w[u]
if(!r.q(0,o.a))s.push(o)}a0=a3.b
a0=a0.length!==0?a0:a2.b
a1=a3.c
a1=a1.length!==0?a1:a2.c
w=a3.e
w=w.length!==0?w:a2.e
v=a2.x
v=v.length!==0?v:a3.x
return a2.cQj(a1,w,a3.d,a2.y,s,a0,v)},
Bw(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o
var $async$Bw=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$Bw)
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
p=A.ct(p,new C.fLM(),p.$ti.k("K.E"),x.k)
s=A.a0(p).k("X<K.E>")
p=A.A(new A.X(p,new C.fLN(),s),s.k("K.E"))
B.d.b_(p,new C.fLO())
u=p
w=1
break}catch(n){p=A.a([],x._)
u=p
w=1
break}case 1:return A.h(u,v)}})
return A.i($async$Bw,v)},
ajj(b1,b2,b3){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$ajj=A.e(function(b4,b5){if(b4===1)return A.f(b5,v)
for(;;)switch(w){case 0:a5=B.a.i(b3.toLowerCase())===B.a.i(b1.toLowerCase())
a6=a5?D.uU:D.kT
a7=C.Hx(b2,b3)
w=2
return A.b(C.Bw(b1),$async$ajj)
case 2:a8=b5
a9=J.cL(a8)
b0=a9.bp(a8,new C.h_7(b2))
w=!a5&&b0===-1?3:4
break
case 3:w=5
return A.b(C.bEI(b1,b2),$async$ajj)
case 5:case 4:if(b0===-1){u=b2.aGM(a6,a7)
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
i=i!==D.zf?i:l.c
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
s.n(0,m,l.aGH(d,a3,a0,a1,i,n.as,k,e,a2,h,f,g,a4))}}r=b2.b
r=r.length!==0?r:t.b
q=b2.c
q=q.length!==0?q:t.c
m=b2.e
m=m.length!==0?m:t.e
k=s.$ti.k("ba<2>")
s=A.A(new A.ba(s,k),k.k("K.E"))
k=a5?D.uU:D.kT
u=t.cQl(q,m,b2.d,k,s,r,a7,b2.w)
a9.n(a8,b0,u)}w=6
return A.b(C.S7(b1,a8),$async$ajj)
case 6:w=a5?7:8
break
case 7:w=9
return A.b(C.aRm(B.a.i(b3.toLowerCase()),u),$async$ajj)
case 9:case 8:return A.h(null,v)}})
return A.i($async$ajj,v)},
hAI(d,e){var w,v,u,t,s,r,q="collaboratorEmails",p="visibleChildrenPerParent",o=new A.Y(Date.now(),0,!1).ac().al(),n=B.a.i(e.toLowerCase()),m=d.f,l=A.U(m).k("O<1,a7<m,@>>"),k=A.A(new A.O(m,C.hJc(),l),l.k("ak.E"))
m=d.a
l=d.b
w=d.c
v=d.d
u=d.e
t=d.w
s=d.r
r=x.N
return A.J(["id",m,"userEmail",n,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"payload",A.J(["id",m,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"ownerEmail",n,"createdAt",s.ac().al(),"updatedAt",o],r,x.K),"createdAt",s.ac().al(),"updatedAt",o],r,x.z)},
hAJ(d,e){var w=new A.Y(Date.now(),0,!1).ac().al(),v=B.a.i(e.toLowerCase()),u=d.f,t=A.U(u).k("O<1,a7<m,@>>")
u=A.A(new A.O(u,C.hJc(),t),t.k("ak.E"))
return A.J(["id",d.a,"userEmail",v,"name",d.b,"code",d.c,"isPrivate",d.d,"collaboratorEmails",d.e,"members",u,"createdAt",d.r.ac().al(),"updatedAt",w],x.N,x.z)},
icc(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="userEmail",j=J.a2(d),i=j.h(d,"payload"),h=x.f
if(h.b(i)){w=C.amU(A.a4(i,x.N,x.z))
if(w.a.length!==0&&w.f.length!==0){j=j.h(d,k)
v=B.a.i(J.l(j==null?w.x:j).toLowerCase())
u=B.a.i(e.toLowerCase())
j=w.e
j=new A.O(j,A.hkJ(),A.U(j).k("O<1,m>")).c_(0,new C.fre())
t=A.A(j,j.$ti.k("K.E"))
if(u===v)s=D.uU
else s=B.d.q(t,u)?D.Pv:D.kT
return w.aGM(s,v)}}r=x.j
if(!r.b(j.h(d,"members"))&&h.b(j.h(d,"data")))return C.amU(A.a4(h.a(j.h(d,"data")),x.N,x.z))
q=j.h(d,"members")
if(r.b(q)){h=J.cJ(q,h)
h=A.ct(h,new C.frf(),h.$ti.k("K.E"),x.P)
p=A.a0(h).k("X<K.E>")
o=A.A(new A.X(h,new C.frg(),p),p.k("K.E"))}else o=A.a([],x.u)
n=j.h(d,"collaboratorEmails")
if(r.b(n)){h=J.b9(n,new C.frh(),x.N).c_(0,new C.fri())
t=A.A(h,h.$ti.k("K.E"))}else t=A.a([],x.s)
h=j.h(d,k)
v=B.a.i(J.l(h==null?"":h).toLowerCase())
u=B.a.i(e.toLowerCase())
if(u===v)s=D.uU
else s=B.d.q(t,u)?D.Pv:D.kT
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
return new C.ld(h,r,p,!m,t,o,l,j,v,s,B.cd)},
frs(a2){var w=0,v=A.j(x.eK),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$frs=A.e(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:a0=B.a.i(a2.toLowerCase())
if(J.aa(a0)===0){u=null
w=1
break}t=4
r=new C.frw()
h=x.N
g=x.z
w=7
return A.b(A.ha(A.a([A.mw("family_trees","*",null,A.J(["userEmail",a0],h,g),null,null,!0,null,null,!1,B.bP),r.$2(A.mw("family_trees","*",A.J(["collaboratorEmails",A.a([a0],x.s)],h,g),null,null,null,!0,null,null,!1,B.bP),"collaborator"),r.$2(A.mw("family_trees","*",null,A.J(["isPrivate",!1],h,g),null,null,!0,null,null,!1,B.bP),"public")],x.cl),x.fO),$async$frs)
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
h=A.ct(new A.ba(l,h),new C.frt(a0),h.k("K.E"),x.k)
l=A.a0(h).k("X<K.E>")
l=A.A(new A.X(h,new C.fru(),l),l.k("K.E"))
B.d.b_(l,new C.frv())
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
return A.i($async$frs,v)},
ieU(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.a2(e)
if(j.gar(e))return d
w=B.a.i(f.toLowerCase())
v=x.N
u=j.dW(e,new C.fvY(),v).c_(0,new C.fvZ())
t=A.d8(u,u.$ti.k("K.E"))
s=A.S(v,x.k)
for(v=d.length,u=w.length!==0,r=0;r<d.length;d.length===v||(0,A.H)(d),++r){q=d[r]
p=q.a
if(p.length===0)continue
o=C.Hx(q,w)
n=!1
if(u)if(o!==w){if(q.y===D.kT){m=q.e
m=!new A.O(m,A.hkJ(),A.U(m).k("O<1,m>")).q(0,w)}else m=n
n=m}if(n&&!t.q(0,p))continue
s.n(0,p,q)}for(j=j.gad(e);j.A();){v=j.gN(j)
u=v.a
if(u.length===0)continue
l=s.h(0,u)
if(l==null){s.n(0,u,v)
continue}k=C.inY(l,v)
o=C.Hx(k,w)
p=v.d
s.n(0,u,o===w?k.bfM(p,D.uU):k.bfM(p,v.y))}j=s.$ti.k("ba<2>")
j=A.A(new A.ba(s,j),j.k("K.E"))
B.d.b_(j,new C.fw_())
return j},
S7(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$S7=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.aB(),$async$S7)
case 2:u=g
t=B.a.gY(B.a.i(d.toLowerCase()))
s=J.b9(e,new C.fyX(),x.a)
s=A.A(s,s.$ti.k("ak.E"))
w=3
return A.b(u.aE("String","ngmy_worksheets_family_trees_v1_"+Math.abs(t),B.S.au(s,null)),$async$S7)
case 3:return A.h(null,v)}})
return A.i($async$S7,v)},
aRm(d,e){return C.ikc(d,e)},
ikc(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n
var $async$aRm=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=x.Y
w=7
return A.b(A.mx("family_trees",A.a([C.hAI(e,d)],p),null,B.d3),$async$aRm)
case 7:r=g
if(r){u=!0
w=1
break}w=8
return A.b(A.mx("family_trees",A.a([C.hAJ(e,d)],p),null,B.d3),$async$aRm)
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
return A.i($async$aRm,v)},
aRn(d,e){return C.ikd(d,e)},
ikd(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aRn=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(e.length===0){u=!1
w=1
break}t=4
n=A.U(e).k("O<1,a7<m,@>>")
m=n.k("ak.E")
l=A.A(new A.O(e,new C.fEn(d),n),m)
r=l
w=7
return A.b(A.mx("family_trees",r,null,B.d3),$async$aRn)
case 7:q=g
if(q){u=!0
w=1
break}k=A.A(new A.O(e,new C.fEo(d),n),m)
p=k
w=8
return A.b(A.mx("family_trees",p,null,B.d3),$async$aRn)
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
return A.i($async$aRn,v)},
fqA(d){return C.ibk(d)},
ibk(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$fqA=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){w=1
break}t=4
w=7
return A.b(A.Sw("family_trees",A.J(["id",d],x.N,x.z),null,B.d3),$async$fqA)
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
return A.i($async$fqA,v)},
rG:function rG(d,e,f,g,h){var _=this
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
cHp:function cHp(){},
cHo:function cHo(){},
cHm:function cHm(){},
cHn:function cHn(){},
IH:function IH(d,e){this.a=d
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
amT:function amT(d,e){this.a=d
this.b=e},
fHL:function fHL(){},
h7M:function h7M(d){this.a=d},
fFa:function fFa(d){this.a=d},
ld:function ld(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bTF:function bTF(){},
bTE:function bTE(){},
bTB:function bTB(){},
bTC:function bTC(){},
bTD:function bTD(){},
fvc:function fvc(){},
fqw:function fqw(){},
fqx:function fqx(){},
fqy:function fqy(){},
h_x:function h_x(){},
h_y:function h_y(){},
h_z:function h_z(){},
h_A:function h_A(d){this.a=d},
h_B:function h_B(){},
h7K:function h7K(d){this.a=d},
fIe:function fIe(d){this.a=d},
fLP:function fLP(){},
fLQ:function fLQ(){},
fLR:function fLR(){},
fLS:function fLS(){},
fLT:function fLT(d){this.a=d},
h_j:function h_j(d){this.a=d},
h7F:function h7F(){},
h7G:function h7G(){},
h7H:function h7H(d){this.a=d},
fHW:function fHW(d){this.a=d},
fHX:function fHX(d){this.a=d},
h7Q:function h7Q(){},
fHq:function fHq(d){this.a=d},
fHr:function fHr(d,e){this.a=d
this.b=e},
fHs:function fHs(){},
h7d:function h7d(d){this.a=d},
fMG:function fMG(){},
h_c:function h_c(){},
fLM:function fLM(){},
fLN:function fLN(){},
fLO:function fLO(){},
h_7:function h_7(d){this.a=d},
fre:function fre(){},
frf:function frf(){},
frg:function frg(){},
frh:function frh(){},
fri:function fri(){},
frw:function frw(){},
frx:function frx(d){this.a=d},
frt:function frt(d){this.a=d},
fru:function fru(){},
frv:function frv(){},
fvY:function fvY(){},
fvZ:function fvZ(){},
fw_:function fw_(){},
fyX:function fyX(){},
fEn:function fEn(d){this.a=d},
fEo:function fEo(d){this.a=d},
cHq:function cHq(d,e){this.a=d
this.b=e},
cHr:function cHr(d,e){this.a=d
this.b=e},
aJm:function aJm(d,e,f){this.a=d
this.b=e
this.c=f},
bbn:function bbn(){this.b=this.a=0},
bbm:function bbm(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
bz3:function bz3(){},
xr(d,e){var w,v
if(d==null)return""
w=d.c7()
v=""+w.gcs()+"/"+w.gcN()+"/"+w.gcu()
if(!e)return v
return v+" "+B.a.b3(B.n.v(w.gnI()),2,"0")+":"+B.a.b3(B.n.v(w.gHr()),2,"0")},
ilk(a5,a6,a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a5.c
J.bq(a4.save())
a4.translate(a6.a,a6.b-b0)
w=A.bX(new A.k(0,b0+a7*0.005),a7*0.06,a7*0.45)
v=B.w.j(0.22)
$.T()
u=A.L()
u.r=v.gp(0)
a5.c3(w,u)
for(w=a7*0.05,v=-a7,u=v*0.24,t=a7*0.1,s=u+a7*0.2,r=a7*0.04,q=a7*0.065,p=v*0.05,o=a7*0.14,n=p+w,m=a7*0.025,l=0;l<2;++l){k=F.ft[l]*a7*0.075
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
a5.ag(g,g.X(0,new A.k(s,a7*0.17)),P.ahN(F.t2,t))
s=g.X(0,new A.k(s,a7*0.18))
q=A.L()
q.r=F.t2.gp(0)
a5.O(s,r,q)
e=-2.5+b3*0.5
d=f.X(0,new A.k(Math.sin(e)*a7*0.2,Math.cos(e)*a7*0.2))
a5.ag(f,d,P.ahN(F.t2,t))
w=A.L()
w.r=F.t2.gp(0)
a5.O(d,r,w)
v*=0.7
a0=new A.k(0,v)
a1=a7*0.22
if(b1===1){w=a0.X(0,new A.k(0,-a1*0.12))
u=A.L()
u.r=F.m1.gp(0)
a5.O(w,a1*1.18,u)}w=A.L()
w.r=F.t2.gp(0)
a5.O(a0,a1,w)
if(b1===0){w=A.c0(a0,a1)
u=A.L()
u.r=F.m1.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)}else if(b1===2){w=A.c0(a0,a1)
u=A.L()
u.r=F.m1.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)
for(w=v+a1*0.3,u=a1*0.2,l=0;l<2;++l){a2=F.ft[l]
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=F.m1.gp(0)
a5.O(new A.k(0+a2*a1*1.05,w),u,t)}}a3=B.h.F(a8*0.8,3)>2.85
for(w=v+a1*0.42,u=a1*0.12,t=a1*0.25,s=a8*0.7,r=a1*0.13,v+=a1*0.05,q=-a1*0.15,p=v+0,o=a1*0.15,l=0;l<2;++l){n=F.ft[l]*a1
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
a5.O(new A.k(0+n*0.62,w),u,m)}a5.cT(A.bX(a0.X(0,new A.k(0,a1*0.5)).av(0,new A.k(0,a1*0.1)),a1*0.4,a1*0.65),0.2,2.741592653589793,!1,P.ahN(B.bq,1.8))
a4.restore()},
i1N(){var w,v=$.oa(),u=J.eI(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"WS"+B.d.i5(u)},
auA(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$auA=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auA)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_worksheet_project_qr_stashes_v1",null,!1,B.bP),$async$auA)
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
return A.i($async$auA,v)},
auB(d){return C.i1O(d)},
i1O(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$auB=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auB)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iQ("ngmy_worksheet_project_qr_stashes_v1",A.J(["stashes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d3,null),$async$auB)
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
return A.i($async$auB,v)},
auD(d,e,f){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$auD=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auD)
case 3:if(!h){u=null
w=1
break}t=B.a.i(d)
if(t.length===0){u=null
w=1
break}s=C.i1N()
w=4
return A.b(C.auA(),$async$auD)
case 4:r=h
q=B.a.i(e)
p=B.dX.aM(t)
J.aN(r,s,A.J(["ownerEmail",q,"projectId",f,"payload",B.cP.gcl().aM(p),"usesRemaining",25,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(C.auB(r),$async$auD)
case 5:u=new A.a1Z("NGMYWSSYNC2|"+s,s,25)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auD,v)},
auC(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$auC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:i=B.a.i(d)
if(i.length===0){u=null
w=1
break}w=3
return A.b(A.cg(),$async$auC)
case 3:if(!f){u=null
w=1
break}w=4
return A.b(C.auA(),$async$auC)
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
return A.b(C.auB(q),$async$auC)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auC,v)},
huT(){var w=new A.Y(Date.now(),0,!1).ac()
return"wst_"+(1000*w.a+w.b)+"_"+B.d6.aL(999999)},
i1P(d){var w,v,u,t,s,r,q
try{w=A.zf(d)
if(w==null)return d
v=w
if(J.Mz(v)>960||J.My(v)>960){s=v
r=J.Mz(v)>=J.My(v)?960:null
v=A.LX(s,J.My(v)>J.Mz(v)?960:null,B.Ix,r)}s=v
u=A.J1(82).A3(s,B.rd)
if(J.aa(u)===0)return d
s=new Uint8Array(A.c8(u))
return s}catch(q){t=A.ac(q)
$.am.$1("[worksheet-thumb] compress failed: "+A.v(t))
return d}},
cpN(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$cpN=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0||e.length===0){u=!1
w=1
break}t=C.i1P(e)
$.cpJ.n(0,s,t)
u=C.bGK(s,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cpN,v)},
b52(d){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b52=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(!J.dx(l,"data:image")){u=null
w=1
break}t=4
r=J.er(l,",")?B.d.gak(J.mT(l,",")):l
q=B.cN.aM(r)
if(J.aa(q)===0){u=null
w=1
break}p=C.huT()
w=7
return A.b(C.cpN(p,q),$async$b52)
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
return A.i($async$b52,v)},
cpK(d){var w=0,v=A.j(x.T),u,t,s
var $async$cpK=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0){u=null
w=1
break}if(B.a.Z(s,"data:image")){u=s
w=1
break}w=3
return A.b(A.cpM(s),$async$cpK)
case 3:t=f
if(t==null||t.length===0){u=null
w=1
break}u="data:image/jpeg;base64,"+B.cP.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cpK,v)},
aa8(d){var w=0,v=A.j(x.H),u,t
var $async$aa8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=A.hJ3(d)
if(t==null){w=1
break}$.cpJ.U(0,t)
w=3
return A.b(C.bGJ(t),$async$aa8)
case 3:case 1:return A.h(u,v)}})
return A.i($async$aa8,v)},
bGK(d,e){return C.iuJ(d,e)},
iuJ(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$bGK=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(l.length===0||e.length===0){u=!1
w=1
break}t=4
n=$.aQ5
w=7
return A.b(n==null?$.aQ5=A.hgP():n,$async$bGK)
case 7:r=g
q=new Uint8Array(A.c8(e))
p=J.mA(r,"thumbs","readwrite")
B.iF.ms(J.mz(p,"thumbs"),q,l)
w=8
return A.b(J.oP(p),$async$bGK)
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
return A.i($async$bGK,v)},
bGJ(d){return C.iuH(d)},
iuH(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bGJ=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=B.a.i(d)
if(m.length===0){w=1
break}t=4
o=$.aQ5
w=7
return A.b(o==null?$.aQ5=A.hgP():o,$async$bGJ)
case 7:r=f
q=J.mA(r,"thumbs","readwrite")
B.iF.H0(J.mz(q,"thumbs"),m)
w=8
return A.b(J.oP(q),$async$bGJ)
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
return A.i($async$bGJ,v)}},D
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
F=c[141]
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
C.aqn.prototype={}
C.b0u.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c,g=h.bk5(),f=h.x!=null&&h.Ao(i).length===0
if(h.x!=null)w=f?B.b5:B.bA
else w=h.gV8()?B.bA:B.ec
v=B.a.i(h.b)
if(v.length===0)v="\u2014"
u=A.p(22)
t=A.M(D.brL,B.r,1)
s=x.p
r=A.r(i,A.x(A.a([A.r(i,D.fs8,B.f,i,i,new A.q(B.b5.j(0.12),i,i,A.p(999),i,i,B.o),i,i,i,i,B.hx,i,i,i),B.Y,D.fXv,B.at,A.c(C.xr(new A.Y(Date.now(),0,!1),!0),i,i,i,i,i,i,D.fTk,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,D.b9K,i,i,i,i,B.Pa,i,i,i)
q=A.p(16)
p=A.M(B.bo,B.r,1)
o=A.M(B.b5.j(0.28),B.r,1)
n=A.hj6(h.d)
o=A.r(B.A,C.b0t(A.fP9(h.e,n),30),B.f,i,i,new A.q(B.nw,i,o,i,i,i,B.a6),i,56,i,i,i,i,i,56)
n=A.c(v,i,i,i,i,i,i,D.fOr,B.K,i,i)
m=A.p(14)
l=A.M(B.bo,B.r,1)
q=A.r(i,A.x(A.a([o,B.Q,n,B.bD,D.fXO,B.ad,A.r(i,A.x(A.a([D.hcu,B.bD,A.c(A.Bz(h.c),i,i,i,i,i,i,D.fJ6,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,l,m,i,i,B.o),i,i,i,i,B.fl,i,i,1/0)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,p,q,i,i,B.o),i,i,i,i,B.a1s,i,i,i)
p=A.p(16)
m=A.M(B.bo,B.r,1)
l=j.aTS("Original due",C.xr(h.r,!1))
n=j.aTS("Current due",C.xr(h.f,!1))
o=w.j(0.1)
k=A.p(12)
p=A.a([q,B.Y,A.r(i,A.x(A.a([l,B.Q,n,B.Y,A.r(i,A.c(h.gaNX(),i,i,i,i,i,i,A.n(i,i,w,i,i,i,i,i,i,i,i,12.5,i,i,B.u,i,i,!0,i,0.4,i,i,i,i,i,i),B.K,i,i),B.f,i,i,new A.q(o,i,i,k,i,i,B.o),i,i,i,i,B.wN,i,i,1/0),B.Y,j.cl0(),B.Q,j.c7C(g,f)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,m,p,i,i,B.o),i,i,i,i,B.bg,i,i,i)],s)
q=B.a.i(h.y)
if(q.length!==0){o=A.p(14)
n=A.M(B.bo,B.r,1)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.fYL,B.at,A.c(q,i,i,i,i,i,i,D.fND,i,i,i)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,n,o,i,i,B.o),i,i,i,i,B.bg,i,i,1/0)],s))}if(h.gaIp()){q=A.p(14)
o=A.M(B.cI,B.r,1.6)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.hdK,B.Q,A.bB(A.p(12),A.ex(new A.a6(1/0,88,A.b4(i,i,i,new A.XD(h.ax,B.a_,D.fwS,!0,3.5,i),B.aw),i),B.c,!0),B.ap)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,o,q,i,i,B.o),i,i,i,i,B.CD,i,i,i)],s))}p.push(B.ay)
p.push(D.h6_)
return A.r(i,A.x(A.a([r,new A.C(D.ani,A.x(p,B.al,i,B.e,B.j,0,B.p),i)],s),B.al,i,B.e,B.O,0,B.p),B.ap,i,i,new A.q(B.c,i,t,u,i,i,B.o),i,i,i,i,i,i,i,1/0)},
aTS(d,e){var w=null
return A.B(A.a([A.E(A.c(d,w,w,w,w,w,w,D.acB,w,w,w),1),A.c(e,w,w,w,w,w,w,D.fK8,w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
cl0(){var w,v,u="Date paid",t=this.c
if(t.x==null)return this.ab9(B.ec,u,"Not paid yet")
w=t.Ao(null).length
v=w===0?B.b5:B.bA
return this.ab9(v,u,C.xr(t.x,!0))},
c7C(d,e){var w,v,u=null,t="Missed days"
if(this.c.x!=null&&e)return this.ab9(B.b5,t,"None \u2014 paid on time")
w=d.length
if(w===0)return this.ab9(B.b5,t,"None yet")
w=A.c("Missed days ("+w+")",u,u,u,u,u,u,D.acB,u,u,u)
v=A.U(d).k("O<1,hr>")
v=A.A(new A.O(d,new C.c9m(),v),v.k("ak.E"))
return A.x(A.a([w,B.ak,A.bY(B.bE,v,B.bp,u,6,6)],x.p),B.B,u,B.e,B.j,0,B.p)},
ab9(d,e,f){var w=null
return A.B(A.a([A.E(A.c(e,w,w,w,w,w,w,D.acB,w,w,w),1),new A.cZ(1,B.cc,A.c(f,w,w,w,w,w,w,A.n(w,w,d,w,w,w,w,w,w,w,w,12.5,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.dI,w,w),w)],x.p),B.B,w,B.e,B.j,0,w,w)}}
C.bdD.prototype={
a2(d,e){new A.XD(this.b,B.a_,e,!0,3.5,null).a2(d,e)},
aH(d){return d.b!==this.b}}
C.aqA.prototype={
S(){return new C.aFc(A.a([],x.bp))},
ge4(){return this.c}}
C.aFc.prototype={
a1(){this.a3()
this.JZ()},
JZ(){var w=0,v=A.j(x.H),u,t=this,s
var $async$JZ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3T(t.a.c),$async$JZ)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dPT(t,s))
case 1:return A.h(u,v)}})
return A.i($async$JZ,v)},
aVR(d,e){var w,v=null,u=this.a.d.a,t=u?B.a_:B.aQ,s=A.n(v,v,u?B.bt:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),r=A.p(10)
u=(this.a.d.a?B.bt:B.br).j(0.22)
w=A.p(10)
return A.bC(v,new A.b7(4,r,new A.az(u,1,B.r,-1)),v,B.bg,v,v,v,v,!0,new A.b7(4,w,new A.az((this.a.d.a?B.bt:B.br).j(0.22),1,B.r,-1)),v,v,v,v,v,t,!0,v,v,v,v,new A.b7(4,A.p(10),D.b7D),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,s,d,!0,!0,!1,v,v,v,v,v,e,v,v,v,v,v,v,v,v)},
aVQ(d){return this.aVR(d,null)},
QO(d){return this.coF(d)},
coF(d){var w=0,v=A.j(x.T),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$QO=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=d?B.R3:B.f4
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
b40(d,e,f,g,h,i){var w,v,u,t,s=this,r=null,q=s.a.d.a,p=q?B.a_:B.aQ,o=A.p(10),n=A.M((q?B.bt:B.br).j(0.18),B.r,1)
if(d)q=B.cW
else q=s.a.d.a?B.bt:B.br
q=A.W(e,q,r,r,r,18)
w=A.c(i,r,r,r,r,r,r,A.n(r,r,s.a.d.a?B.aQ:B.aD,r,r,r,r,r,r,r,r,12.5,r,r,B.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
v=d?"Added \xb7 optional":h
if(d)u=B.cW
else u=s.a.d.a?B.bt:B.br
t=x.p
u=A.E(A.x(A.a([w,A.c(v,r,r,r,r,r,r,A.n(r,r,u,r,r,r,r,r,r,r,r,10.5,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t),B.B,r,B.e,B.j,0,B.p),1)
v=A.fP(r,r,r,r,r,r,r,r,r,r,r,B.cW,r,r,r,r,r,r,r,r,r,r,r,r,r,B.cy)
q=A.a([q,B.aa,u,A.bM(!1,A.c(d?"Change":"Add",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,f,r,v)],t)
if(d)q.push(A.aK(r,r,r,r,A.W(B.cF,s.a.d.a?B.bt:B.br,r,r,r,18),r,r,r,g,r,r,r,r,r,B.cy))
return A.r(r,A.B(q,B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(p,r,n,o,r,r,B.o),r,r,r,B.jZ,D.bED,r,r,r)},
Es(d){return this.bE7(d)},
bE6(){return this.Es(null)},
bE7(a5){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Es=A.e(function(a6,a7){if(a6===1)return A.f(a7,v)
for(;;)switch(w){case 0:a2={}
a3=a5==null
a4=a3?null:a5.b
if(a4==null)a4=""
s=$.aA()
r=new A.aw(new A.bi(a4,B.b7,B.aN),s)
if(a3)a4=""
else{a4=a5.c
q=B.h.b8(a4)
p=a5.c
a4=a4===q?B.n.v(B.h.M(p)):B.h.a7(p,2)}o=new A.aw(new A.bi(a4,B.b7,B.aN),s)
a4=a3?null:a5.y
if(a4==null)a4=""
n=new A.aw(new A.bi(a4,B.b7,B.aN),s)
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
i=a3?null:A.hj6(a5.d)
a2.d=i
h=a3?null:B.a.i(a5.e)
if(h==null)h=""
a2.e=h
if(h.length===0&&i!=null)a2.e=i===B.xy?"\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1":"\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"
a4=t.c
a4.toString
w=3
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",a4,new C.dPC(),new C.dPD(a2,t,a5,r,new C.dPE(a2,t),o,n,j),B.eR,!0,x.y),$async$Es)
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
break}if(f.length===0||e<=0){t.c.L(x.q).f.T(D.fDm)
w=1
break}a0=a2.d
if(a0==null){t.c.L(x.q).f.T(D.fC2)
w=1
break}a1=A.fP9(a2.e,a0)
w=a3?4:6
break
case 4:a3=t.a.c
a4=Date.now()
s=a2.a
q=a2.b
a2=a2.c
p=a0===B.xy?"male":"female"
w=7
return A.b(A.ajA(a3,A.hrC(0,e,a1,null,"",s,p,"iou_"+1000*a4,q,d,null,null,f,a2,j)),$async$Es)
case 7:w=5
break
case 6:a5.b=f
a5.c=e
a5.y=d
a5.as=a2.b
a5.at=a2.c
a5.d=a0===B.xy?"male":"female"
a5.e=a1
a3=a5.ax
B.d.a6(a3)
B.d.u(a3,j)
a3=a2.a
a3=A.cb(a3.gcu(),a3.gcs(),a3.gcN(),0,0,0,0,0)
a4=a5.f
if(!a3.B(0,A.cb(a4.gcu(),a4.gcs(),a4.gcN(),0,0,0,0,0)))a5.cSF(a2.a)
w=8
return A.b(A.ajA(t.a.c,a5),$async$Es)
case 8:case 5:w=9
return A.b(t.JZ(),$async$Es)
case 9:case 1:return A.h(u,v)}})
return A.i($async$Es,v)},
aWs(d,e,f,g){var w,v,u,t,s,r,q,p=null
if(g)w=B.cW.j(0.14)
else w=this.a.d.a?B.a_:B.aQ
v=A.p(12)
u=A.p(12)
t=A.p(12)
if(g)s=B.cW
else s=(this.a.d.a?B.bt:B.br).j(0.2)
s=A.M(s,B.r,g?1.5:1)
r=C.b0t(d,18)
if(g)q=B.cW
else q=this.a.d.a?B.aQ:B.aD
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.r(p,A.B(A.a([r,B.b9,A.c(e,p,p,p,p,p,p,A.n(p,p,q,p,p,p,p,p,p,p,p,13,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.m,p,B.bb,B.j,0,p,p),B.f,p,p,new A.q(p,p,s,t,p,p,B.o),p,p,p,p,B.bX,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,f,p,p,p,p,p,p,p),B.f,w,0,p,p,p,p,p,B.aj)},
Tp(d){return this.cGy(d)},
cGy(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Tp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d.x!=null?3:5
break
case 3:d.x=null
w=4
break
case 5:s=t.c
s.toString
w=6
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",s,new C.dPW(),new C.dPX(t,d),B.h2,!0,x.y),$async$Tp)
case 6:if(f!==!0){w=1
break}s=Date.now()
d.x=new A.Y(s,0,!1)
case 4:w=7
return A.b(A.ajA(t.a.c,d),$async$Tp)
case 7:w=8
return A.b(t.JZ(),$async$Tp)
case 8:case 1:return A.h(u,v)}})
return A.i($async$Tp,v)},
QN(d,e){return this.bOZ(0,e)},
bOZ(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$QN=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.m4(s,"Cancel","Delete",e.b+" \xb7 "+A.Bz(e.c)+" will be removed from this device.","Delete this debt?"),$async$QN)
case 3:if(!g){w=1
break}w=4
return A.b(C.fI2(t.a.c,e.a),$async$QN)
case 4:w=5
return A.b(t.JZ(),$async$QN)
case 5:case 1:return A.h(u,v)}})
return A.i($async$QN,v)},
agY(d){return this.cis(d)},
cis(d){var w=0,v=A.j(x.H),u=this,t
var $async$agY=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.bW(B.L,null,new C.dPQ(u,d),t,!0,!0,!1,null,!1,!1,x.H),$async$agY)
case 2:return A.h(null,v)}})
return A.i($async$agY,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.eG0
w=J.dM(m.d,new C.dPY())
v=A.A(w,w.$ti.k("K.E"))
w=J.dM(m.d,new C.dPZ())
u=A.A(w,w.$ti.k("K.E"))
t=B.d.cL(v,0,new C.dQ_())
w=A.p(18)
s=m.a.d.a
r=s?D.cEm:D.aEz
q=A.M(s?B.cW.j(0.35):B.cW.j(0.18),B.r,1)
s=A.r(l,D.c5k,B.f,l,l,new A.q(B.cW.j(m.a.d.a?0.28:0.14),l,l,A.p(12),l,l,B.o),l,38,l,l,l,l,l,38)
p=x.p
s=A.B(A.a([s,B.ar,A.E(A.c("Cashier",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,18,l,l,B.u,l,l,!0,l,-0.2,l,l,l,l,l,l),l,l,l),1),A.aI(!1,B.a4,!0,A.p(12),A.aM(!1,A.p(12),!0,D.eFi,l,!0,l,l,l,l,l,l,l,l,l,l,l,new C.dQ0(m),l,l,l,l,l,l,l),B.f,B.cW,0,l,l,l,l,l,B.aj)],p),B.m,l,B.e,B.j,0,l,l)
o=A.E(m.cCB("Open",""+v.length),1)
n=v.length===0?"$0.00":A.Bz(t)
r=A.a([A.r(l,A.x(A.a([s,B.ad,A.B(A.a([o,B.aa,A.E(m.b9Y(v.length!==0,"Owed",n),1)],p),B.m,l,B.e,B.j,0,l,l)],p),B.B,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(l,l,q,w,l,new A.ab(B.aC,B.aH,B.x,r,l,l),B.o),l,l,l,l,B.anc,l,l,l),B.ay],p)
if(J.ca(m.d)){w=m.a.d.a
s=w?B.ei:B.c
q=A.p(18)
o=A.M((w?B.bt:B.br).j(0.12),B.r,1)
n=A.r(l,D.c0a,B.f,l,l,new A.q(B.cW.j(0.12),l,l,A.p(16),l,l,B.o),l,52,l,l,l,l,l,52)
w=A.c("Nobody owes you yet",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,15,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)
r.push(A.r(l,A.x(A.a([n,B.ad,w,B.at,A.c("Add a name, amount, and pay-by date.",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bt:B.br,l,l,l,l,l,l,l,l,12.5,l,l,l,l,1.35,!0,l,l,l,l,l,l,l,l),B.K,l,l)],p),B.m,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(s,l,o,q,l,l,B.o),l,l,l,l,D.bHl,l,l,1/0))}else{w=m.gcnV()
s=A.A(new A.O(v,w,A.U(v).k("O<1,w>")),x.l)
if(u.length!==0){q=A.a([B.ak,new A.C(D.bIY,A.c("Paid",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bt:B.br,l,l,l,l,l,l,l,l,12,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l)],p)
B.d.u(q,new A.O(u,w,A.U(u).k("O<1,w>")))
B.d.u(s,q)}B.d.u(r,s)}return A.x(r,B.al,l,B.e,B.j,0,B.p)},
b9Y(d,e,f){var w,v=this,u=null,t=v.a.d.a?B.w.j(0.22):B.c.j(0.85),s=A.p(14),r=A.M((v.a.d.a?B.bt:B.br).j(0.12),B.r,1),q=A.c(e,u,u,u,u,u,u,A.n(u,u,v.a.d.a?B.bt:B.br,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
if(d)w=B.cW
else w=v.a.d.a?B.aQ:B.aD
return A.r(u,A.x(A.a([q,B.bD,A.c(f,u,1,B.a2,u,u,u,A.n(u,u,w,u,u,u,u,u,u,u,u,16,u,u,B.u,u,u,!0,u,-0.2,u,u,u,u,u,u),u,u,u)],x.p),B.B,u,B.e,B.j,0,B.p),B.f,u,u,new A.q(t,u,r,s,u,u,B.o),u,u,u,u,B.ek,u,u,u)},
cCB(d,e){return this.b9Y(!1,d,e)},
cnW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.Ao(j).length,h=d.bjm()
if(d.x!=null){w=d.Ao(j).length
v=w===0?B.cW:B.bA}else if(d.gV8())v=B.bA
else{if(h)w=B.cW
else w=k.a.d.a?B.bt:B.br
v=w}if(d.x!=null){w=d.Ao(j).length
u=d.x
if(w===0){u.toString
t="Paid on time \xb7 "+C.xr(u,!1)}else{u.toString
t="Paid "+C.xr(u,!1)+" \xb7 "+i+" missed"}}else if(h)t="Pays tomorrow"
else{w=d.f
t=i>0?"Due "+C.xr(w,!1)+" \xb7 "+i+" missed":"Due "+C.xr(w,!1)}w=k.a.d.a?B.ei:B.c
u=A.p(18)
if(d.gV8()&&d.x==null)s=B.bA.j(0.35)
else s=(k.a.d.a?B.bt:B.br).j(0.12)
s=A.M(s,B.r,1)
r=k.a.d.a?j:A.a([new A.ad(0,B.I,B.w.j(0.04),B.cZ,12)],x.V)
q=A.p(18)
p=k.a.d.a?B.bu:B.nw
o=A.M(d.gV8()&&d.x==null?B.bA.j(0.45):B.cW.j(0.28),B.r,1.4)
n=d.x!=null?0.55:1
m=A.hj6(d.d)
o=A.r(B.A,A.d1(C.b0t(A.fP9(d.e,m),24),n),B.f,j,j,new A.q(p,j,o,j,j,j,B.a6),j,46,j,j,j,j,j,46)
p=d.b
n=k.a.d.a?B.aQ:B.aD
m=x.p
n=A.a([new A.cZ(1,B.cc,A.c(p,j,1,B.a2,j,j,j,A.n(j,j,n.j(d.x!=null?0.6:1),j,j,j,j,j,j,j,j,14.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j)],m)
if(B.a.i(d.as).length!==0||B.a.i(d.at).length!==0||d.gaIp())B.d.u(n,A.a([B.eh,A.W(B.a3u,B.cW.j(0.8),j,j,j,14)],m))
p=A.E(A.x(A.a([A.B(n,B.m,j,B.e,B.j,0,j,j),B.cT,A.c(t,j,1,B.a2,j,j,j,A.n(j,j,v,j,j,j,j,j,j,j,j,11.5,j,j,B.P,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],m),B.B,j,B.e,B.j,0,B.p),1)
n=A.Bz(d.c)
l=k.a.d.a?B.aQ:B.aD
n=A.c(n,j,j,j,j,j,j,A.n(j,j,l.j(d.x!=null?0.55:1),j,j,j,j,j,j,j,j,14,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
return A.r(j,A.aI(!1,B.a4,!0,j,A.aM(!1,q,!0,new A.C(A5.amY,A.B(A.a([o,B.bc,p,B.aa,A.x(A.a([n,B.bD,A.W(B.eT,(k.a.d.a?B.bt:B.br).j(0.5),j,j,j,18)],m),B.dA,j,B.e,B.j,0,B.p)],m),B.m,j,B.e,B.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dPS(k,d),j,j,j,j,j,j,j),B.f,B.L,0,j,j,j,j,j,B.aj),B.f,j,j,new A.q(w,j,s,u,r,j,B.o),j,j,j,B.d7,j,j,j,j)}}
C.uX.prototype={}
C.amH.prototype={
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
l.push(A.c(a3,a0,1,a0,a0,!1,a0,A.n(a0,a0,i,a0,a0,a0,a0,a0,g,a0,a0,f,a0,a0,B.u,a0,a0,!0,a0,a2,a0,a0,a0,t?a0:D.aAG,a0,a0),a0,a0,a0))
if(j&&!v)l.push(new A.C(Al.CS,A.c(k,a0,a0,a0,a0,a0,a0,A.n(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
a2=A.a([new A.dy(B.dt,m,B.f,A.B(l,B.m,a0,B.e,B.O,0,a0,a0),a0)],o)
v=d.e
m=B.a.i(v)
if(m.length!==0){m=i.j(0.65)
a2.push(new A.C(B.amG,A.c(v,a0,1,B.a2,a0,a0,a0,A.n(a0,a0,m,a0,a0,a0,a0,a0,a0,a0,a0,10,h?B.cJ:B.bi,a0,a0,a0,a0,!0,a0,0.8,a0,a0,a0,a0,a0,a0),w,a0,a0),a0))}n.push(A.E(new A.C(B.fF,A.x(a2,u,a0,B.e,B.O,0,B.p),a0),1))
n.push(D.fxE)
a2=A.a([A.B(n,B.m,a0,B.e,B.j,0,a0,a0)],o)
w=d.r
if(w!=null)B.d.u(a2,A.a([new A.C(B.uK,A.r(a0,a0,B.f,a0,a0,new A.q(a0,a0,a0,a0,a0,new A.ab(B.a5,B.a9,B.x,A.a([B.L,r.j(0.75),B.L],x.O),a0,a0),B.o),a0,1,a0,a0,a0,a0,a0,a0),a0),w],o))
e=new A.C(B.li,A.x(a2,B.m,a0,B.e,B.O,0,B.p),a0)
if(a1.z){a2=A.p(t?9:19)
e=A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,A.M(r.j(0.45),B.r,1),a2,a0,a0,B.o),a0,a0,a0,B.h4,a0,a0,a0,a0)}return A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,q,s,p,new A.ab(B.aC,B.aH,B.x,a1.d,a0,a0),B.o),a0,a0,a0,D.bF8,a0,a0,a0,a0)}}
C.aX9.prototype={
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
C.Uq.prototype={
S(){return new C.bhg()}}
C.bhg.prototype={
gc2h(){var w=this.d
return w===$?this.d=this.a.c:w},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.aH(d,n,x.w).w,l=x.p,k=A.a([D.eFW,D.eG1],l)
for(w=0;w<8;++w){v=D.a5C[w]
u=o.d
if(u===$){u=o.d=o.a.c
t=u}else t=u
s=v.a
r=u===s?B.Il:B.zK
q=t===s
r=A.W(r,q?B.eZ:B.bV,n,n,n,17)
q=q?B.c:B.ae
r=A.a([r,B.b9,A.c(v.b,n,n,n,n,n,n,new A.I(!0,q,n,n,n,n,13.5,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.aa,new A.bz(1,B.b8,A.c(v.c,n,1,B.a2,n,n,n,B.vU,n,n,n),n)],l)
u=o.d
if((u===$?o.d=o.a.c:u)===s){s=new A.aL(24,24)
p=new A.az(B.eZ,2,B.r,-1)
s=new A.q(n,n,new A.bD(p,p,p,p),new A.bb(s,s,s,s),n,n,B.o)}else s=n
q=o.a
k.push(A.ay(n,new A.C(B.fg,A.x(A.a([new A.C(B.mX,new A.c1(B.aK,B.e,B.j,B.m,n,B.p,n,0,r,n),n),A.r(n,new A.du(!0,new C.amH(v,q.d,q.e,new C.dif(),n,n),n),B.f,n,n,s,n,n,n,n,n,n,n,n)],l),B.B,n,B.e,B.j,0,B.p),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dig(o,v),n,n,n,n,n,n,!1,B.a3))}k.push(new A.C(D.bFv,A.bS(D.hjc,n,new C.dih(o,d),A.br(B.b2,n,n,n,n,B.p1,n,n,new A.bc(A.p(16),B.a1),n,n,n)),n))
return A.bo(!0,new A.cV(new A.aZ(0,1/0,0,m.a.b*0.9),A.cj(k,n,n,D.bJR,n,n,B.ah,!0),n),!0,!1,B.af,!0,!0)}}
C.nJ.prototype={
aj(){var w=this
return A.J(["id",w.a,"title",w.b,"body",w.c,"updatedAt",w.d.ac().al()],x.N,x.z)},
bfY(d,e,f){return new C.nJ(this.a,e,d,f)}}
C.IG.prototype={
xy(d,e,f,g,h,i,j,k,a0,a1,a2,a3){var w=this,v=k==null?w.a:k,u=a2==null?w.b:a2,t=a0==null?w.c:a0,s=e==null?w.d:e,r=f==null?w.e:f,q=a3==null?w.f:a3,p=i==null?w.r:i,o=g==null?w.w:g,n=a1==null?w.x:a1,m=d==null?w.y:d,l=j==null?w.z:j
return new C.IG(v,u,t,s,r,q,p,o,n,m,l,h==null?w.Q:h)},
aGx(d){var w=null
return this.xy(w,w,w,w,w,d,w,w,w,w,w,w)},
cOe(d){var w=null
return this.xy(w,w,w,w,d,w,w,w,w,w,w,w)},
bfW(d,e,f){var w=null
return this.xy(d,w,w,w,w,w,w,w,e,w,f,w)},
cOT(d){var w=null
return this.xy(w,w,w,w,w,w,d,w,w,w,w,w)},
cP1(d){var w=null
return this.xy(w,w,w,w,w,w,w,w,w,d,w,w)},
cOc(d){var w=null
return this.xy(w,w,w,d,w,w,w,w,w,w,w,w)},
cP3(d){var w=null
return this.xy(w,w,w,w,w,w,w,w,w,w,w,d)},
cO9(d){var w=null
return this.xy(w,w,d,w,w,w,w,w,w,w,w,w)},
cO4(d){var w=null
return this.xy(w,d,w,w,w,w,w,w,w,w,w,w)},
GQ(d){var w=null
return this.xy(w,w,w,w,w,w,w,d,w,w,w,w)},
cPc(d,e,f,g,h,i,j,k,l,m,n){return this.xy(d,e,f,g,null,h,i,j,k,l,m,n)},
aj(){var w=this
return A.J(["style",w.a,"title",w.b,"subtitle",w.c,"emblem",w.d,"foil",w.e,"titleSize",w.f,"position",w.r,"frame",w.w,"texture",w.x,"author",w.y,"ribbon",w.z,"header",w.Q],x.N,x.z)},
cLK(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="title",m="subtitle",l=new C.bSm(d),k=A.aT(d.h(0,"emblem")),j=k==null?o:B.h.M(k),i=A.aT(d.h(0,"titleSize"))
if(i==null)i=o
k=l.$2("style",f)
w=typeof d.h(0,n)=="string"&&B.a.i(A.cU(d.h(0,n))).length!==0?B.a.i(A.cU(d.h(0,n))):o
v=typeof d.h(0,m)=="string"?B.a.i(A.cU(d.h(0,m))):o
u=j!=null&&j>=0&&j<e?j:o
t=l.$2("foil",D.Eb.geE(D.Eb))
s=i==null?o:B.h.D(i,18,36)
r=l.$2("position",D.a7o)
q=l.$2("frame",D.a6G)
l=l.$2("texture",D.a6C)
p=typeof d.h(0,"author")=="string"?B.a.i(A.cU(d.h(0,"author"))):o
return this.cPc(p,u,t,q,r,A.qL(d.h(0,"ribbon"))?A.DH(d.h(0,"ribbon")):o,k,v,l,w,s)}}
C.a08.prototype={
S(){return new C.aCh(A.a([],x.I),D.Pu)},
ge4(){return this.c}}
C.aCh.prototype={
a1(){var w,v=this
v.a3()
v.f=A.Ap(0,1)
w=$.aA()
v.z=new A.aw(B.az,w)
v.Q=new A.aw(B.az,w)
v.ln()
w=v.a
C.bF6(w.c,w.d).bD(new C.dj_(v),x.fL)},
t(){var w,v,u=this
if($.CA==="family-book")V.vj()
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
return A.b(C.M1(s.c,s.d),$async$ln)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.diO(t,r))
t.ayb()
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
gauM(){var w,v=this
if(!J.ca(v.d)){w=v.r
w=w<0||w>=J.aa(v.d)}else w=!0
return w?null:J.t(v.d,v.r)},
ayb(){var w,v,u=this.gauM(),t=this.z
t===$&&A.d()
w=u==null
v=w?null:u.b
t.sb7(0,v==null?"":v)
t=this.Q
t===$&&A.d()
w=w?null:u.c
t.sb7(0,w==null?"":w)},
cgM(d){this.l(new C.diL(this,d))
this.ayb()},
OG(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$OG=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=new C.nJ(B.n.v(1000*Date.now()),"Untitled page","",new A.Y(Date.now(),0,!1))
r=t.a
w=3
return A.b(C.aTh(r.c,r.d,s),$async$OG)
case 3:w=4
return A.b(t.ln(),$async$OG)
case 4:if(t.c==null||J.ca(t.d)){w=1
break}q=J.nF(t.d,new C.dii(s))
p=q>=0?q:J.aa(t.d)-1
t.l(new C.dij(t,p))
t.ayb()
r=t.f
r===$&&A.d()
w=r.f.length!==0?5:6
break
case 5:w=7
return A.b(r.Cu(p+1,B.cn,B.le),$async$OG)
case 7:case 6:case 1:return A.h(u,v)}})
return A.i($async$OG,v)},
zu(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$zu=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=t.z
s===$&&A.d()
r=B.a.i(s.a.a)
s=t.Q
s===$&&A.d()
q=B.a.i(s.a.a)
if(r.length===0){w=1
break}s=t.gauM()
s=s==null?null:s.a
if(s==null)s=B.n.v(1000*Date.now())
p=Date.now()
o=t.a
w=3
return A.b(C.aTh(o.c,o.d,new C.nJ(s,r,q,new A.Y(p,0,!1))),$async$zu)
case 3:w=4
return A.b(t.ln(),$async$zu)
case 4:if(t.c==null){w=1
break}t.l(new C.diP(t))
case 1:return A.h(u,v)}})
return A.i($async$zu,v)},
Pm(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pm=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.gauM()
if(!t.a.f||r==null){w=1
break}s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dir(r),s,null,!0,!0,x.y),$async$Pm)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.a
w=4
return A.b(C.bER(s.c,s.d,r.a),$async$Pm)
case 4:t.l(new C.dis(t))
w=5
return A.b(t.ln(),$async$Pm)
case 5:if(t.c!=null){s=t.f
s===$&&A.d()
s=s.f.length!==0}else s=!1
if(s){s=t.f
s===$&&A.d()
s.Vb(B.n.D(t.r+1,0,J.aa(t.d)))}case 1:return A.h(u,v)}})
return A.i($async$Pm,v)},
zJ(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$zJ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zu(),$async$zJ)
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
return A.b(C.Sp(s,r.r,o,p,q),$async$zJ)
case 8:if(e&&t.c!=null){s=t.c
s.toString
A.a8(s,!1).P(!0)}w=1
break
case 7:s=t.c
s.toString
r=t.a
w=9
return A.b(C.hJF(s,r.x,r.r),$async$zJ)
case 9:n=e
if(n==null||t.c==null){w=1
break}m=1000*Date.now()
s=t.a
w=10
return A.b(C.M1(s.c,s.d),$async$zJ)
case 10:l=e
for(s=n.d,r=J.cL(l),k=0;k<s.length;++k){j=s[k]
q=B.a.i(j.a)
if(q.length===0)q="Page "+(k+1)
r.K(l,new C.nJ(""+(m+k),q,B.a.i(j.b),new A.Y(Date.now(),0,!1)))}r=t.a
w=11
return A.b(C.BF(r.c,r.d,l),$async$zJ)
case 11:w=12
return A.b(t.ln(),$async$zJ)
case 12:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("The AI wrote your book: "+s.length+" pages.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$zJ,v)},
a2e(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a2e=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zu(),$async$a2e)
case 5:case 4:if(t.c==null){w=1
break}s=t.gxh(0)
r=B.a.i(t.y.c)
if(r.length===0)r="Family Book"
q=B.d.dw(D.A7,new C.diM(t),new C.diN())
p=A.a([],x.fD)
o=t.a.w
if(B.a.i(o).length!==0)p.push(new H.n8("Our Family",o,"",""))
for(o=J.aJ(t.d);o.A();){n=o.gN(o)
p.push(new H.n8(n.b,n.c,"",""))}o=t.c
o.toString
w=6
return A.b(H.hkZ(o,new H.t1(s,r,"",p,new H.vd(q.d,null,null,null,null,"","","")),null),$async$a2e)
case 6:case 1:return A.h(u,v)}})
return A.i($async$a2e,v)},
P4(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$P4=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zu(),$async$P4)
case 5:case 4:s=t.c
if(s==null){w=1
break}w=6
return A.b(A.bW(D.ahR,null,new C.din(t),s,!0,!0,!0,K.aaM,!1,!1,x.N),$async$P4)
case 6:r=e
if(r==null||t.c==null){w=1
break}q=t.y.cOe(r)
t.l(new C.dio(t,q))
s=t.a
w=7
return A.b(C.T3(s.c,s.d,q),$async$P4)
case 7:case 1:return A.h(u,v)}})
return A.i($async$P4,v)},
Ys(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Ys=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(D.ahR,null,new C.dit(t),r,!0,!0,!0,K.aaM,!1,!1,x.e),$async$Ys)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.diu(t,s))
r=t.a
w=4
return A.b(C.T3(r.c,r.d,s),$async$Ys)
case 4:r=t.f
r===$&&A.d()
if(r.f.length!==0)r.Cu(0,B.e6,B.nC)
case 1:return A.h(u,v)}})
return A.i($async$Ys,v)},
bUB(d){var w=d.c7(),v=B.a.b3(B.n.v(w.gcs()),2,"0"),u=B.a.b3(B.n.v(w.gcN()),2,"0")
return""+w.gcu()+"-"+v+"-"+u},
gxh(d){var w=B.a.i(this.y.b)
if(!(w.length!==0)){w=B.a.i(this.a.r)
if(w.length===0)w="Our Family Book"}return w},
C(d){var w,v,u,t,s,r=this,q=null,p=r.c1v()
if(r.e)w=D.agz
else if(J.ca(r.d)){w=r.y
v=r.gxh(0)
u=r.a.f
t=A.c(u?"Your book is waiting for its first page":"No pages yet",q,q,q,q,q,q,D.fIp,q,q,q)
u=u?"Add pages and turn them like a real book: stories, memories and notes about your family.":"The tree owner has not written any pages on this device."
s=x.p
u=A.a([new A.a6(q,330,new A.C(O.aor,new C.a_l(w,v,0,q),q),q),B.bI,t,B.ak,A.c(u,q,q,q,q,q,q,A.n(q,q,D.kL.j(0.8),q,q,q,q,q,q,q,q,q,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s)
if(r.a.f){w=A.a([B.bI],s)
if(B.a.i(r.a.x).length!==0)w.push(A.ay(q,A.r(q,D.frU,B.f,q,q,new A.q(q,q,q,A.p(18),A.a([new A.ad(0,B.I,B.e2.j(0.45),B.J,18)],x.V),E.xm,B.o),q,q,q,q,Ab.a1O,q,q,q),B.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,r.gcKM(),q,q,q,q,q,q,!1,B.a3))
w.push(B.Y)
w.push(A.iA(D.bXi,D.hiE,r.gaPD(),q))
B.d.u(u,w)}w=A.at(A.cf(A.x(u,B.m,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.eC,q,q,B.ah),q,q,q)}else{w=r.r
w=w<0?"Tap the cover to open the book":"Page "+(w+1)+" of "+J.aa(r.d)
w=A.c(w,q,q,q,q,q,q,A.n(q,q,D.kL.j(0.8),q,q,q,q,q,q,q,q,12,q,q,B.P,q,q,!0,q,0.4,q,q,q,q,q,q),q,q,q)
v=r.f
v===$&&A.d()
u=r.w?B.eg:B.yk
u=A.x(A.a([new A.C(D.bGB,w,q),A.E(A.K_(v,new C.diY(r),J.aa(r.d)+1,q,r.gcgL(),u,B.aK),1),r.bGX()],x.p),B.m,q,B.e,B.j,0,B.p)
w=u}v=x.p
return A.cc(q,D.a_l,new A.an(B.a0,q,B.b_,B.t,A.a([D.aSn,A.bo(!0,A.x(A.a([p,A.E(w,1)],v),B.m,q,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0)],v),q),q,!1,!1,q,q)},
Qc(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Qc=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.as){w=1
break}w=$.CA==="family-book"?3:4
break
case 3:w=5
return A.b(V.vj(),$async$Qc)
case 5:w=1
break
case 4:w=t.w?6:7
break
case 6:w=8
return A.b(t.zu(),$async$Qc)
case 8:case 7:s=t.r
if(s<0)s=0
r=A.a([],x.s)
if(t.r<0)r.push(t.gxh(0))
for(q=s;q<J.aa(t.d);++q)r.push(B.a.i(J.t(t.d,q).b)+".\n"+B.a.i(J.t(t.d,q).c))
p=new A.X(r,new C.diH(),x.U).aJ(0,"\n\n")
if(B.a.i(p).length===0){w=1
break}t.l(new C.diI(t))
r=H.Sy(p)
w=9
return A.b(V.a8V("family-book",r==null?"en":r,p),$async$Qc)
case 9:o=e
if(t.c==null){w=1
break}t.l(new C.diJ(t))
r=o.a
if(r!=null)t.c.L(x.q).f.T(A.b6(null,null,null,B.bA,null,B.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Qc,v)},
c1v(){return new A.jk($.a4H(),new C.diG(this),null,null,x.da)},
c1x(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.f)w=B.a.i(f.x).length!==0||J.cM(h.d)
else w=!1
f=A.a([],x.fp)
if(w)f.push(new C.GR(B.e7,"AI",h.gbEO(),!0))
if(h.a.f)f.push(new C.GR(B.lJ,"Cover",h.gbPw(),!1))
if(h.a.f)f.push(new C.GR(B.xe,"Header",h.gbKv(),!1))
if(J.cM(h.d)){v=h.as
if(v)u=B.n_
else u=d?An.a3t:Aj.mm
v=d&&!v?"Stop":"Listen"
f.push(new C.GR(u,v,h.gc5_(),!1))}if(J.cM(h.d)||B.a.i(h.a.w).length!==0)f.push(new C.GR(B.v8,"Print",h.gcpV(),!1))
if(h.a.f&&J.cM(h.d)&&h.r>=0){v=h.w
u=v?B.fW:B.j3
t=v?"Save":"Edit"
f.push(new C.GR(u,t,v?h.gcwd():new C.diE(h),!1))}if(h.a.f)f.push(new C.GR(B.i2,"Add page",h.gaPD(),!1))
v=C.hFq(h.y.Q)
u=h.gxh(0)
t=B.a.i(h.y.c)
if(t.length===0)t="Family Book"
s=J.aa(h.d)
r=J.aa(h.d)===1?"page":"pages"
q=x.p
p=A.a([],q)
for(o=f.length,n=x.O,m=0;m<f.length;f.length===o||(0,A.H)(f),++m){l=f[m]
if(l.d)k=D.dQe
else{k=new A.aL(10,10)
j=A.a([B.c.j(0.14),B.c.j(0.05)],n)
i=new A.az(E.kk.j(0.5),1,B.r,-1)
j=A.r(g,A.W(l.a,D.kL,g,g,g,17),B.f,g,g,new A.q(g,g,new A.bD(i,i,i,i),new A.bb(k,k,k,k),g,new A.ab(B.a5,B.a9,B.x,j,g,g),B.o),g,32,g,g,g,g,g,32)
k=j}j=D.kL.j(0.85)
p.push(new A.bz(1,B.b8,A.ay(B.c_,A.x(A.a([k,B.bD,A.c(l.b,g,1,g,g,g,g,new A.I(!0,j,g,g,g,g,9.5,B.F,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)],q),B.m,g,B.e,B.O,0,B.p),B.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l.c,g,g,g,g,g,g,!1,B.a3),g))}return new C.amH(v,u,t+" \xb7 "+s+" "+r,new C.diF(h),A.B(p,B.m,g,B.e,B.j,0,g,g),g)},
B4(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$B4=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.zu(),$async$B4)
case 5:case 4:if(t.c==null){w=1
break}s=A.a([],x.s)
for(r=J.aJ(t.d);r.A();){q=r.gN(r)
s.push(q.b+" "+q.c)}p=H.Sy(B.d.aJ(s," "))
s=t.c
s.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.dik(t,p),s,null,!0,!0,x.N),$async$B4)
case 6:o=e
if(o==null||t.c==null){w=1
break}w=o==="write"?7:9
break
case 7:w=10
return A.b(t.zJ(),$async$B4)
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
return A.b(t.cHc(o==="sw"?"Swahili (Kiswahili)":"English"),$async$B4)
case 19:case 16:case 12:case 8:case 1:return A.h(u,v)}})
return A.i($async$B4,v)},
a_o(d,e,f,g,h){var w=null,v=A.p(16),u=B.c.j(0.07),t=A.p(16),s=A.M(E.kk.j(0.3),B.r,1),r=x.p
return new A.C(B.cw,A.aM(!1,v,!0,A.r(w,A.B(A.a([A.r(w,A.W(e,B.c,w,w,w,21),B.f,w,w,new A.q(w,w,w,w,w,E.xm,B.a6),w,42,w,w,w,w,w,42),B.bc,A.E(A.x(A.a([A.c(f,w,w,w,w,w,w,A6.Wz,w,w,w),A.c(g,w,w,w,w,w,w,B.B4,w,w,w)],r),B.B,w,B.e,B.j,0,B.p),1)],r),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(u,w,s,t,w,w,B.o),w,w,w,w,B.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.diK(d,h),w,w,w,w,w,w,w),w)},
F1(){return this.bU4()},
bU4(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$F1=A.e(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6={}
a7=r.c
a7.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dix(r),a7,null,!0,!0,x.ei),$async$F1)
case 3:q=b0
if(q==null||r.c==null){w=1
break}g=A.A(r.d,x.B)
p=g
f=r.y
o=new A.eC("Working on it\u2026",$.aA())
a6.a=!0
a7=r.c
a7.toString
A.cp(null,null,!1,null,new C.diy(o),a7,null,!0,!0,x.H).fK(new C.diz(a6))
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
for(a1=0;a1<8;++a1){i=D.A7[a1]
J.bR(j,i.a)}w=8
return A.b(C.aiH(a0,a7,new C.diA(o),d,l,e,j),$async$F1)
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
if(l!=null&&a6.a)A.a8(l,!0).e9()
l=o
l.six($.aA())
J.aTM(l,0)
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
a7=j.bfY(m.b.h(0,a4).b,a7,new A.Y(Date.now(),0,!1))
j=a7}else j=J.t(p,a4)
l.push(j)}j=r.a
w=11
return A.b(C.BF(j.c,j.d,l),$async$F1)
case 11:w=12
return A.b(r.ln(),$async$F1)
case 12:case 10:w=m.c!=null&&m.c.a!==0?13:14
break
case 13:l=r.y
j=m.c
j.toString
a7=A.a([],x.s)
for(a1=0;a1<8;++a1)a7.push(D.A7[a1].a)
a5=l.cLK(j,12,a7)
l=r.a
w=15
return A.b(C.T3(l.c,l.d,a5),$async$F1)
case 15:if(r.c!=null)r.l(new C.diB(r,a5))
l=r.f
l===$&&A.d()
if(l.f.length!==0&&q.a==="cover")l.Cu(0,B.e6,B.nC)
a3=!0
case 14:l=r.c
if(l==null){w=1
break}l=l.L(x.q).f
j=A.c(m.a,null,null,null,null,null,null,null,null,null,null)
l.T(A.b6(a3?A.cBk("Undo",new C.diC(r,p,f),null):null,null,null,null,null,B.t,null,j,null,B.eo,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$F1,v)},
Gt(d,e){return this.cHd(d,e)},
cHc(d){return this.Gt(d,!1)},
cHd(a2,a3){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Gt=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:f={}
e=A.A(r.d,x.B)
d=e
a0=new A.eC("Starting\u2026",$.aA())
f.a=!0
k=r.c
k.toString
A.cp(null,null,!1,null,new C.diR(a0),k,null,!0,!0,x.H).fK(new C.diS(f))
q=null
p=null
t=4
o=A.a([],x.L)
for(k=d,j=k.length,i=0;i<k.length;k.length===j||(0,A.H)(k),++i){n=k[i]
J.bR(o,new A.y(n.b,n.c))}m=o
w=a3?7:9
break
case 7:w=10
return A.b(H.a4p(m,new C.diT(a0)),$async$Gt)
case 10:w=8
break
case 9:w=11
return A.b(C.bGA(new C.diU(a0),m,a2),$async$Gt)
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
if(o!=null&&f.a)A.a8(o,!0).e9()
o=a0
o.six($.aA())
J.aTM(o,0)
o=r.c
if(o==null){w=1
break}if(p==null){o=o.L(x.q).f
k=q
o.T(A.b6(null,null,null,null,null,B.t,null,A.c(k==null?y.y:k,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}o=A.a([],x.I)
for(g=0;g<J.aa(d);++g){k=J.t(d,g)
j=J.t(p,g)
o.push(k.bfY(J.t(p,g).b,j.a,new A.Y(Date.now(),0,!1)))}k=r.a
w=12
return A.b(C.BF(k.c,k.d,o),$async$Gt)
case 12:w=13
return A.b(r.ln(),$async$Gt)
case 13:o=r.c
if(o==null){w=1
break}o=o.L(x.q).f
if(a3)k="I rewrote your Swahili so it reads naturally."
else k="Your book is now in "+(B.a.Z(a2,"Swahili")?"Swahili":"English")+"."
k=A.c(k,null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(A.cBk("Undo",new C.diV(r,d),null),null,null,null,null,B.t,null,k,null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Gt,v)},
bGX(){var w,v=this,u=null,t=v.r+1,s=t>0,r=s?new C.dil(v):u
r=A.aK(u,u,u,u,A.W(D.bSU,s?D.kL:B.aY,u,u,u,30),u,u,u,r,u,u,u,u,"Previous page",u)
if(v.a.f&&J.cM(v.d)&&!v.w&&v.r>=0)s=A.iA(A.W(B.wZ,B.GS,u,u,u,16),A.c("Delete page",u,u,u,u,u,u,A.n(u,u,B.GS,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),v.gbP8(),u)
else{s=v.w?"Writing\u2026 swiping is off while you edit":"Swipe to turn the page"
s=A.c(s,u,u,u,u,u,u,A.n(u,u,D.kL.j(0.65),u,u,u,u,u,u,u,u,11.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)}s=A.E(A.at(s,u,u,u),1)
w=t<J.aa(v.d)?new C.dim(v):u
return A.bo(!0,new A.C(D.bGo,A.B(A.a([r,s,A.aK(u,u,u,u,A.W(B.eT,t<J.aa(v.d)?D.kL:B.aY,u,u,u,30),u,u,u,w,u,u,u,u,"Next page",u)],x.p),B.m,u,B.e,B.j,0,u,u),u),!0,!1,B.af,!0,!1)}}
C.a0c.prototype={
S(){return new C.bhF(new A.aw(B.az,$.aA()))}}
C.bhF.prototype={
ga3r(){var w,v=this.e
if(v===$){w=this.a
if(w.c)v="page"
else v=w.d?"book":"cover"
v=this.e=v}return v},
t(){var w=this.d
w.W$=$.aA()
w.V$=0
this.a4()},
gbSH(){switch(this.ga3r()){case"cover":var w=D.dcw
break
case"book":w=D.d7q
break
default:w=D.dGA
break}return w},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.p(26),n=E.kk.j(0.5),m=x.p,l=A.B(A.a([D.dQf,B.ar,D.bM0,A.aK(p,p,p,p,B.lL,p,p,p,new C.dkM(d),p,p,p,p,p,p)],m),B.m,p,B.e,B.j,0,p,p),k=A.a([],m),j=q.a
if(j.c)k.push(A.iT(p,p,p,p,A.c("This page ("+j.e+")",p,p,p,p,p,p,p,p,p,p),p,new C.dkN(q),q.ga3r()==="page",p,p,p,p))
if(q.a.d)k.push(A.iT(p,p,p,p,D.hdi,p,new C.dkO(q),q.ga3r()==="book",p,p,p,p))
k.push(A.iT(p,p,p,p,D.h0v,p,new C.dkP(q),q.ga3r()==="cover",p,p,p,p))
k=A.bY(B.bE,k,B.bp,p,6,8)
j=B.c.j(0.07)
j=A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),q.d,p,p,p,p,p,2,A.bC(p,new A.b7(4,A.p(16),B.a1),p,p,p,p,p,p,!0,p,p,p,p,p,p,j,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,B.jl,"Say it in your own words\u2026",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,6,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p)
w=A.a([],m)
for(v=q.gbSH(),u=v.length,t=0;t<u;++t){s=v[t]
r=A.c(s,p,p,p,p,p,p,Y.Lp,p,p,p)
w.push(A.mB(p,B.c.j(0.08),p,r,B.hV,new C.dkQ(q,s),p,p,p,p))}return A.eW(p,E.Cf,A.cf(A.x(A.a([l,B.Y,D.hgw,B.ak,k,B.ad,j,B.Q,A.bY(B.bE,w,B.bp,p,6,6),B.ay,A.dp(D.bXf,p,D.hhh,new C.dkR(q,d),A.br(B.b2,p,p,p,p,B.p1,p,p,new A.bc(A.p(16),B.a1),p,p,p)),B.at,D.hbA],m),B.B,p,B.e,B.O,0,B.p),B.t,p,B.y,p,p,B.f7,p,p,B.ah),p,p,p,B.Pb,p,B.dh,p,new A.bc(o,new A.az(n,1.4,B.r,-1)),p)}}
C.a0a.prototype={
S(){return new C.aCk(A.a([],x.gA))},
ge4(){return this.c}}
C.agr.prototype={}
C.aCk.prototype={
a1(){this.a3()
this.ln()},
ln(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$ln=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
w=3
return A.b(C.Ss(p.c,p.d),$async$ln)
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
return A.b(C.bF6(r.c,q),$async$ln)
case 6:j=e
i=J
w=7
return A.b(C.M1(t.a.c,q),$async$ln)
case 7:m.push(new l.agr(k,j,i.aa(e)))
w=4
break
case 5:if(t.c==null){w=1
break}t.l(new C.dje(t,n))
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
bbe(d){var w=B.a.i(d.b.b)
if(!(w.length!==0)){w=B.a.i(this.a.f)
if(w.length===0)w="Our Family Book"}return w},
RD(d,e){return this.cip(0,e)},
cip(d,e){var w=0,v=A.j(x.H),u=this,t,s
var $async$RD=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.a8(s,!1).cg(A.ek(new C.djd(u,e),!0,null,x.y)),$async$RD)
case 2:t=g
w=3
return A.b(u.ln(),$async$RD)
case 3:if(t===!0&&u.c!=null)u.c.L(x.q).f.T(D.aWq)
return A.h(null,v)}})
return A.i($async$RD,v)},
Gv(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gv=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.d.length>=6){t.c.L(x.q).f.T(D.aWl)
w=1
break}s=t.a
r=s.w
w=B.a.i(r).length===0?3:4
break
case 3:w=5
return A.b(C.ai0(s.c,s.d),$async$Gv)
case 5:q=e
w=6
return A.b(t.ln(),$async$Gv)
case 6:w=q!=null&&t.c!=null?7:8
break
case 7:w=9
return A.b(t.RD(0,B.d.f9(t.d,new C.dji(q))),$async$Gv)
case 9:case 8:w=1
break
case 4:p=t.c
p.toString
o=s.c
n=s.d
w=10
return A.b(C.Sp(p,s.f,r,n,o),$async$Gv)
case 10:m=e
w=11
return A.b(t.ln(),$async$Gv)
case 11:if(m&&t.c!=null)t.c.L(x.q).f.T(D.aWq)
case 1:return A.h(u,v)}})
return A.i($async$Gv,v)},
R1(d,e){return this.ctU(0,e)},
ctU(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$R1=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.djh(t,e),s,null,!0,!0,x.y),$async$R1)
case 3:if(g!==!0){w=1
break}s=t.a
w=4
return A.b(C.a4B(s.c,s.d,e.a),$async$R1)
case 4:w=5
return A.b(t.ln(),$async$R1)
case 5:case 1:return A.h(u,v)}})
return A.i($async$R1,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.e&&o.d.length<6,l=x.p,k=A.a([],l)
for(w=o.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)k.push(o.bH_(w[u]))
if(m){t=6-o.d.length
w=A.p(18)
v=B.c.j(0.05)
s=A.M(E.kk.j(0.6),B.r,1.6)
r=t===1?"space":"spaces"
k.push(A.ay(n,new A.h5(0.7142857142857143,A.r(n,A.x(A.a([D.dQg,B.ad,D.eES,B.at,A.c(""+t+" "+r+" left",n,n,n,n,n,n,A.n(n,n,D.kL.j(0.65),n,n,n,n,n,n,n,n,11.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],l),B.m,n,B.bb,B.j,0,B.p),B.f,n,n,new A.q(v,n,s,w,n,n,B.o),n,n,n,n,n,n,n,n),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,o.gcKI(),n,n,n,n,n,n,!1,B.a3))}w=A.p(22)
v=A.M(E.kk.j(0.85),B.r,1.6)
s=A.ay(n,A.r(n,D.c49,B.f,n,n,new A.q(B.w.j(0.3),n,A.M(E.kk.j(0.6),B.r,1),n,n,n,B.a6),n,32,n,n,n,n,n,32),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.djj(d),n,n,n,n,n,n,!1,B.a3)
r=A.p(14)
q=B.w.j(0.3)
p=A.M(E.kk.j(0.5),B.r,1)
w=A.r(n,A.B(A.a([s,B.bc,D.bMm,A.r(n,A.c(""+o.d.length+" of 6",n,n,n,n,n,n,D.fHr,n,n,n),B.f,n,n,new A.q(q,n,p,r,n,n,B.o),n,n,n,n,B.hx,n,n,n)],l),B.m,n,B.e,B.j,0,n,n),B.f,n,n,new A.q(n,n,v,w,n,D.c9Q,B.o),n,n,n,Ah.P_,D.bEj,n,n,n)
if(o.e)k=D.agz
else k=k.length===0?D.bf_:A.ch(new C.djk(k))
return A.cc(n,D.a_l,new A.an(B.a0,n,B.b_,B.t,A.a([D.aSn,A.bo(!0,A.x(A.a([w,A.E(k,1)],l),B.m,n,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0)],l),n),n,!1,!1,n,n)},
bH_(d){var w,v,u=this,t=null,s=u.bbe(d),r=d.c,q=x.p,p=A.a([A.bT(0,new A.dy(B.dP,B.A,B.f,new A.a6(300,420,new C.a_l(d.b,s,r,t),t),t),0,0,0)],q)
if(u.a.e)p.push(A.ao(t,A.ay(t,A.r(t,D.c3q,B.f,t,t,new A.q(B.w.j(0.55),t,A.M(B.aY,B.r,1),t,t,t,B.a6),t,28,t,t,t,t,t,28),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.djb(u,d),t,t,t,t,t,t,!1,B.a3),t,t,t,6,6,t))
w=A.c(s,t,1,B.a2,t,t,t,D.fH4,t,t,t)
v=r===1?"page":"pages"
return A.ay(t,A.x(A.a([new A.h5(0.7142857142857143,new A.an(B.a0,t,B.ac,B.t,p,t),t),B.Q,w,A.c(""+r+" "+v,t,t,t,t,t,t,A.n(t,t,D.kL.j(0.6),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],q),B.m,t,B.e,B.j,0,B.p),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.djc(u,d),t,t,t,t,t,t,!1,B.a3)}}
C.GR.prototype={}
C.a_l.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.d.dw(D.A7,new C.cQr(m),new C.cQs()),j=m.c,i=D.Eb.h(0,j.e),h=A.b1(i==null?4293444714:i)
i=j.r
if(i==="top")w=B.e
else w=i==="bottom"?B.o_:B.bb
v=new C.cQt(h)
i=A.a([new A.ad(0,B.I,B.w.j(0.6),D.eBB,28)],x.V)
u=x.p
t=A.a([A.bT(0,A.b4(l,l,l,new C.beP(j.x,h,l),B.aw),0,0,0),A.ao(0,A.r(l,l,B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.45),B.L],x.O),l,l),B.o),l,l,l,l,l,l,l,l),l,l,0,l,0,26)],u)
for(s=0;s<6;++s){r=new A.aL(3,3)
t.push(new A.cS(8,40+s*46,l,l,l,l,A.r(l,l,B.f,l,l,new A.q(h.j(0.7),l,l,new A.bb(r,r,r,r),l,l,B.o),l,22,l,l,l,l,l,6),l))}r=j.w
if(r==="double")B.d.u(t,A.a([v.$4(D.aot,8,0.85,2.2),v.$4(D.bJh,5,0.45,1)],u))
else if(r==="single")t.push(v.$4(D.aot,8,0.85,2.4))
else if(r==="corners")t.push(A.bT(0,new A.C(D.bJc,A.b4(l,l,l,new C.beG(h,l),B.aw),l),0,0,0))
r=A.W(D.aDv[B.n.D(j.d,0,11)],h.j(0.95),l,l,l,44)
q=A.c(m.d,l,4,B.a2,l,l,l,A.n(l,l,h,l,l,l,l,l,l,l,l,j.f,l,l,B.u,l,1.2,!0,l,0.5,l,l,l,D.aAG,l,l),B.K,l,l)
p=A.r(l,l,B.f,h.j(0.7),l,l,l,2,l,l,l,l,l,90)
o=B.a.i(j.c)
if(!(o.length!==0)){o=m.e
if(o===0)o="A family story"
else{n=o===1?"page":"pages"
n=""+o+" "+n+" of our story"
o=n}}o=A.a([r,B.ay,q,B.ad,p,B.ad,A.c(o,l,l,l,l,l,l,A.n(l,l,h.j(0.85),l,l,l,l,l,l,l,l,14,B.cJ,l,l,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)],u)
r=B.a.i(j.y)
if(r.length!==0)B.d.u(o,A.a([B.aO,A.c(r,l,2,B.a2,l,l,l,A.n(l,l,h.j(0.9),l,l,l,l,l,l,l,l,13,l,l,B.F,l,l,!0,l,1.2,l,l,l,l,l,l),B.K,l,l)],u))
t.push(A.bT(0,new A.C(D.bJK,A.x(o,B.m,l,w,B.j,0,B.p),l),0,0,0))
if(j.z)t.push(A.ao(l,A.b4(l,l,l,new C.aJg(l),D.fwM),l,l,l,46,0,l))
return A.r(l,A.bB(D.af8,new A.an(B.a0,l,B.ac,B.t,t,l),B.ap),B.f,l,l,new A.q(l,l,l,D.af8,i,new A.ab(B.aC,B.aH,B.x,k.c,l,l),B.o),l,l,l,l,l,l,l,l)}}
C.beP.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=new A.e6()
g.d_(11)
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
C.beG.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.T(),j=A.L(),i=this.b
j.r=i.j(0.9).gp(0)
j.b=B.ab
j.c=2.4
j.d=B.bF
for(w=e.a,v=e.b,v=[D.fj9,new A.aX([w,0,-1,1]),new A.aX([0,v,1,-1]),new A.aX([w,v,-1,-1])],w=v.length,u=x.v,k=k.r,t=0;t<w;++t){s=v[t].a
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
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=i.j(0.9).gp(0)
d.O(new A.k(r+p*9,q+o*9),3,s)}},
aH(d){return!d.b.B(0,this.b)}}
C.uY.prototype={}
C.a_H.prototype={
S(){return new C.beN()}}
C.beN.prototype={
goR(){var w=this.d
return w===$?this.d=this.a.c:w},
gxh(d){var w,v=this.e
if(v===$){w=this.a.c
v=this.e=new A.aw(new A.bi(w.b,B.b7,B.aN),$.aA())}return v},
gaDE(){var w,v=this.f
if(v===$){w=this.a.c
v=this.f=new A.aw(new A.bi(w.c,B.b7,B.aN),$.aA())}return v},
gato(){var w,v=this.r
if(v===$){w=this.a.c
v=this.r=new A.aw(new A.bi(w.y,B.b7,B.aN),$.aA())}return v},
t(){var w=this,v=w.gxh(0),u=v.W$=$.aA()
v.V$=0
v=w.gaDE()
v.W$=u
v.V$=0
v=w.gato()
v.W$=u
v.V$=0
w.a4()},
au_(d,e,f,g){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=d.length,v=0;v<w;++v){u=d[v]
t=g.h(0,u)
r.push(A.iT(s,s,s,s,A.c(t==null?u:t,s,s,s,s,s,s,s,s,s,s),s,new C.d9u(this,f,u),e===u,s,s,s,s))}return A.bY(B.bE,r,B.bp,s,6,8)},
azF(d){var w=null,v=B.c.j(0.07)
return A.bC(w,new A.b7(4,A.p(14),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,v,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.nc,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
C(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.goR(),a0=f.gxh(0),a1=a0.a.a,a2=f.gaDE(),a3=a2.a.a,a4=f.gato(),a5=d.bfW(a4.a.a,a3,a1)
a1=x.w
a3=A.aH(a6,e,a1).w
a1=A.aH(a6,e,a1).w
d=B.a.i(a5.b)
if(d.length===0)d=f.a.d
d=A.at(new A.a6(190,260,new A.dy(B.dP,B.A,B.f,new A.a6(270,370,new C.a_l(a5,d,f.a.e,e),e),e),e),e,e,e)
a0=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a0,e,e,e,e,e,2,f.azF("Title on the cover"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9T(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
a2=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a2,e,e,e,e,e,2,f.azF("Small line under it (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9U(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
w=x.p
v=A.a([],w)
for(u=0;u<8;++u){t=D.A7[u]
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
q=t.a
p=s.a===q?B.c:B.aY
q=r.a===q
o=new A.az(p,q?3:1,B.r,-1)
p=A.r(e,e,B.f,e,e,new A.q(e,e,new A.bD(o,o,o,o),e,e,new A.ab(B.aC,B.aH,B.x,t.c,e,e),B.a6),e,46,e,e,e,e,e,46)
q=q?B.c:B.aF
v.push(A.ay(e,A.x(A.a([p,B.cT,A.c(t.b,e,e,e,e,e,e,new A.I(!0,q,e,e,e,e,10.5,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9V(f,t),e,e,e,e,e,e,!1,B.a3))}v=A.bY(B.bE,v,B.bp,e,10,10)
q=A.a([],w)
for(n=0;n<12;++n){s=f.d
p=(s===$?f.d=f.a.c:s).d===n?B.b2.j(0.35):B.c.j(0.07)
m=new A.aL(14,14)
s=f.d
o=new A.az((s===$?f.d=f.a.c:s).d===n?B.eZ:B.L,2,B.r,-1)
q.push(A.ay(e,A.r(e,A.W(D.aDv[n],B.c,e,e,e,24),B.f,e,e,new A.q(p,e,new A.bD(o,o,o,o),new A.bb(m,m,m,m),e,e,B.o),e,46,e,e,e,e,e,46),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9W(f,n),e,e,e,e,e,e,!1,B.a3))}q=A.bY(B.bE,q,B.bp,e,8,8)
a4=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a4,e,e,e,e,e,2,f.azF("Author or family name line (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9X(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
p=A.c("LETTERING COLOUR",e,e,e,e,e,e,N.vY,e,e,e)
m=A.a([],w)
for(l=D.Eb.gdT(D.Eb),l=l.gad(l);l.A();){k=l.gN(l)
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
m.push(A.ay(e,A.x(A.a([j,B.bD,A.c(i,e,e,e,e,e,e,new A.I(!0,h,e,e,e,e,10,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9Y(f,k),e,e,e,e,e,e,!1,B.a3))}m=A.bY(B.bE,m,B.bp,e,8,10)
l=A.c("TITLE SIZE",e,e,e,e,e,e,N.vY,e,e,e)
k=f.goR()
return new A.C(new A.R(0,0,0,a3.f.d),A.bo(!0,new A.cV(new A.aZ(0,1/0,0,a1.a.b*0.92),A.cj(A.a([D.hb2,B.ad,d,B.aO,a0,B.Y,a2,B.ay,D.hh3,B.Q,v,B.ay,D.hba,B.Q,q,B.ay,a4,B.ay,p,B.Q,m,B.ay,l,A.lA(e,9,e,""+B.h.R(f.goR().f),36,18,e,new C.d9Z(f),k.f),A.c("WHERE THE WORDS SIT",e,e,e,e,e,e,N.vY,e,e,e),B.ak,f.au_(D.a7o,f.goR().r,new C.da_(f),D.dJZ),B.ad,A.c("BORDER",e,e,e,e,e,e,N.vY,e,e,e),B.ak,f.au_(D.a6G,f.goR().w,new C.da0(f),D.dK4),B.ad,A.c("COVER MATERIAL",e,e,e,e,e,e,N.vY,e,e,e),B.ak,f.au_(D.a6C,f.goR().x,new C.da2(f),D.dLK),B.ak,A.j7(e,B.b2,e,B.af,e,new C.da3(f),e,e,e,D.h5y,f.goR().z),B.bI,A.bS(D.h9K,e,new C.da4(f,a6),A.br(B.b2,e,e,e,e,B.p1,e,e,new A.bc(A.p(16),B.a1),e,e,e))],w),e,e,Q.anT,e,e,B.ah,!0),e),!0,!1,B.af,!0,!0),e)}}
C.aJg.prototype={
a2(d,e){var w,v,u,t=new A.aG($.T().r,B.ai,null,null,A.a([],x.v))
t.E(new A.b0(0,0))
w=e.a
t.E(new A.aq(w,0))
v=e.b
t.E(new A.aq(w,v))
t.E(new A.aq(w/2,v-12))
t.E(new A.aq(0,v))
t.E(new A.by())
u=A.L()
u.san(D.cau.aC(0,new A.a1(0,0,0+w,0+v)))
d.ae(t,u)},
aH(d){return!1}}
C.bkc.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a5.a,a1=a5.b,a2=0+a0,a3=0+a1
$.T()
w=A.L()
w.san(D.c9C.aC(0,new A.a1(0,0,a2,a3)))
a4.aG(new A.a1(0,0,a2,a3),w)
v=B.h.cA(a1/112)
u=new A.e6()
u.d_(4)
for(w=x.O,t=a4.c,s=0;s<v;){++s
r=s*112
for(q=r-14,p=q+2,o=-r,n=6;n<a0;){m=14+u.ah()*20
l=56+u.ah()*40
k=D.dcv[u.aL(9)]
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
p.san(D.c8W.aC(0,new A.a1(0,r,a2,q)))
a4.aG(new A.a1(0,r,a2,q),p)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.w.j(0.5).gp(0)
p.y=B.kS
a4.aG(new A.a1(0,q,a2,q+14),p)}t=A.L()
t.r=D.biO.j(0.72).gp(0)
a4.aG(new A.a1(0,0,a2,a3),t)
t=a0*0.5
a1*=0.36
a0*=0.95
a3=A.L()
a3.san(new A.c_(B.A,0.5,B.x,d,0,A.a([D.brb.j(0.22),B.L],w),d,d).aC(0,A.c0(new A.k(t,a1),a0)))
a4.O(new A.k(t,a1),a0,a3)},
aH(d){return!1}}
C.bd0.prototype={
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.c,m=B.a.i(n.c),l=A.af("[ \t]{2,}",!0,!1,!1,!1),k=A.aE(m,l," ")
m=x.p
l=A.a([],m)
for(w=3;w>=1;--w){v=-w
l.push(new A.cS(14,w*2,v*2.2,v*2,o,o,new A.bQ(new A.q(A.ap(D.kL,D.bwl,w/4),o,new A.bD(B.a1,new A.az(B.w.j(0.12),1,B.r,-1),B.a1,B.a1),B.ME,o,o,B.o),B.bl,o,o),o))}v=x.V
u=A.a([new A.ad(0,B.I,B.w.j(0.35),B.aNQ,8)],v)
t=A.a([],m)
for(w=0;w<5;++w){s=new A.aL(2,2)
t.push(A.r(o,o,B.f,o,o,new A.q(E.kk.j(0.6),o,o,new A.bb(s,s,s,s),o,o,B.o),o,14,o,o,o,o,o,3))}u=A.r(o,A.x(t,B.m,o,B.tA,B.j,0,B.p),B.f,o,o,new A.q(o,o,o,D.b7k,u,D.cas,B.o),o,o,o,o,o,o,o,14)
v=A.a([new A.ad(0,B.I,B.w.j(0.4),B.e_,18)],v)
t=A.ao(o,A.b4(o,o,o,new C.aJg(o),D.fwH),o,o,o,26,-2,o)
s=A.a([],m)
r=p.z
q=B.a.i(r)
if(q.length!==0)s.push(new C.aX9(p.y,r,L.j0,o))
r=n.d
q=p.x
if(p.f)n=A.x(A.a([A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.r,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Page title",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fVF,!0,B.a8,o,B.as,o,o,o,o),A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.45),o,o,o,o,o,o,o,o,11,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Y,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.w,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Write your family story here\u2026",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!0,o,B.am,o,o,o,o,o,o,o,o,o,o,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fMn,!0,B.a8,B.B0,B.as,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,B.p)
else{n=A.a([A.c(n.b,o,o,o,o,o,o,D.fVz,o,o,o),B.at,A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,11,B.cJ,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Q,A.B(A.a([A.E(A.r(o,o,B.f,D.GA.j(0.35),o,o,o,1,o,o,o,o,o,o),1),new A.C(B.fF,A.c("\u2766",o,o,o,o,o,o,A.n(o,o,D.GA.j(0.7),o,o,o,o,o,o,o,o,16,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),A.E(A.r(o,o,B.f,D.GA.j(0.35),o,o,o,1,o,o,o,o,o,o),1)],m),B.m,o,B.e,B.j,0,o,o),B.ay],m)
if(k.length===0)n.push(A.c("This page is blank. Tap the pencil to write.",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.4),o,o,o,o,o,o,o,o,16,o,o,o,o,1.7,!0,o,o,o,o,o,o,o,o),o,o,o))
else n.push(A.KF(A.cY(A.a([A.cY(o,o,o,o,o,o,o,o,o,D.fPD,B.a.aw(k,0,1)),A.cY(o,o,o,o,o,o,o,o,o,o,B.a.aX(k,1))],x.R),o,o,o,o,o,o,o,o,o,o),o,o,A.n(o,o,L.j0.j(0.93),o,o,o,o,o,o,o,o,16.5,o,o,o,o,1.72,!0,o,o,o,o,o,o,o,o),o))
n=A.cf(A.x(n,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,o,o,o,B.ah)}s.push(A.E(n,1))
s.push(new A.C(B.hh,A.c("\u2014 "+p.d+" \u2014",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,12,o,o,o,o,o,!0,o,1,o,o,o,o,o,o),B.K,o,o),o))
l.push(A.B(A.a([u,A.E(A.r(o,A.bB(B.ME,new A.an(B.a0,o,B.ac,B.t,A.a([t,new A.C(D.bIL,A.x(s,B.al,o,B.e,B.j,0,B.p),o),A.ao(0,new A.bQ(new A.q(o,o,o,o,o,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.16),B.L],x.O),o,o),B.o),B.bl,o,o),o,o,0,o,0,22)],m),o),B.ap),B.f,o,o,new A.q(o,o,o,B.ME,v,D.caX,B.o),o,o,o,o,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,o,o))
return new A.an(B.a0,o,B.ac,B.t,l,o)}}
C.amI.prototype={
S(){return new C.amJ(new A.eC(0,$.aA()),new C.bUa(),new C.an0(),D.hWj,null,null)},
gd4(){return this.d}}
C.a2r.prototype={
a8(){return"_Step."+this.b}}
C.amJ.prototype={
gDm(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bF3(w.c,6,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.No(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gUt(){var w=this.gho(0)
return w.gA1()==null?"Babu":B.a.i(w.gA1().b)},
a1(){var w,v=this
v.a3()
w=v.gho(0).gA1()
w=w==null?null:w.c
v.r.b=w===D.oC
w=v.qj(new C.bSw(v))
w.fZ(0)
v.x!==$&&A.aV()
v.x=w
v.a3n("Come closer, my children. I am "+v.gUt()+", elder of the "+v.a.c.b+" family. Tonight, by this fire, we remember who we are.")},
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
w.bwD()},
a3n(d){var w=this,v=w.y
if(v!=null)v.a5(0)
w.db=d
w.dx=0
w.r.c=!0
w.y=A.dD(E.a1_,new C.bSq(w))},
bt0(){var w,v=this
if(v.dx>=v.db.length)return
w=v.y
if(w!=null)w.a5(0)
v.l(new C.bSz(v))},
aev(d){var w=this.r
w.a=d
w.e=this.f.a
w.w=this.cy},
bsT(){return this.baM()},
baM(){var w=this,v=w.gDm()[w.as],u=v.e
u=u.length!==0?u:v.d
w.l(new C.bSr(w))
w.a3n(u)
v=w.z
if(v!=null)v.a5(0)
w.z=A.cG(B.ox,new C.bSs(w))},
cLR(){var w=this
w.l(new C.bSv(w))
w.a3n(w.gDm()[w.as].a)},
LS(d){var w,v,u,t,s,r,q,p=this
if(p.Q!==D.aed)return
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
q.d_(v*7+d)
p.l(new C.bSu(p,d,u,q))
p.a3n(u?D.dtO[q.aL(4)]+" "+w[p.as].d:D.dq4[q.aL(3)]+" "+w[p.as].d)},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.as
q=t.gDm()
p=q.length
w=r+1>=p?3:4
break
case 3:s=C.bHc(t.at,t.ay,p)
t.l(new C.bSx(t,s))
t.a3n(t.at>=q.length-1?"You carry the family now. Never let the fire go out.":"You listened well tonight. Come again, and the fire will burn higher.")
w=5
return A.b(C.BZ(t.a.d,s),$async$kO)
case 5:t.cx=f
r=t.a
w=6
return A.b(C.C_(r.d,r.c.a,"fire",t.at*10),$async$kO)
case 6:t.dy=f
if(t.c!=null)t.l(new C.bSy())
w=1
break
case 4:++t.as
t.baM()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w=this,v=null,u=w.f,t=x.p
return A.cc(v,D.Zl,new A.an(B.a0,v,B.ac,B.t,A.a([A.bT(0,new A.dS(A.b4(v,v,v,new C.aXe(u,w.r,w.w,u),B.aw),v),0,0,0),A.bo(!0,A.x(A.a([w.cch(0),B.b6,w.bRS()],t),B.m,v,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0)],t),v),v,!1,!1,v,v)},
cch(d){var w,v,u,t=this,s=null,r=A.aK(s,s,s,s,Af.a4G,s,s,s,new C.bSt(t),s,s,s,s,s,s),q=x.p,p=A.a([],q)
for(w=0;w<t.gDm().length;++w){v=t.as
if(w<v||t.Q===D.b3E)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,D.bE4,s,s,s,22))}p=A.E(A.x(A.a([D.h2p,A.B(p,B.m,s,B.e,B.j,0,s,s)],q),B.B,s,B.e,B.j,0,B.p),1)
v=A.p(14)
u=A.M(B.fB,B.r,1)
return new A.C(D.bJU,A.B(A.a([r,p,A.r(s,A.c("\ud83d\udd25 "+B.h.R(t.cy*100)+"%",s,s,s,s,s,s,B.kd,s,s,s),B.f,s,s,new A.q(B.ba,s,u,v,s,s,B.o),s,s,s,s,B.hx,s,s,s)],q),B.m,s,B.e,B.j,0,s,s),s)},
bRS(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gho(0).gA1()
if(h==null)w=1
else w=h.c===D.oC?0:1
v=j.dx
u=j.db
t=D.qC.j(0.96)
s=A.p(22)
r=A.M(B.cU,B.r,3)
q=A.b4(i,i,i,new C.bpI(w,i),B.aw)
p=A.c(j.Q===D.aed?j.gUt()+" asks":"Elder "+j.gUt(),i,i,i,i,i,i,D.aXF,i,i,i)
o=j.db
o=B.a.aw(o,0,Math.min(j.dx,o.length))
n=x.p
o=A.ay(B.c_,A.B(A.a([new A.a6(62,62,q,i),B.ar,A.E(A.x(A.a([p,B.bD,A.c(o+(v<u.length?"\u258d":""),i,i,i,i,i,i,D.aXT,i,i,i)],n),B.B,i,B.e,B.j,0,B.p),1)],n),B.B,i,B.e,B.j,0,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,j.gbt_(),i,i,i,i,i,i,!1,B.a3)
switch(j.Q.a){case 0:v=A.at(j.aaM("Sit down by the fire",j.gbsS()),i,i,i)
break
case 1:v=A.at(j.aaM("Ask me, Elder",j.gcLQ()),i,i,i)
break
case 2:v=A.a([],n)
for(m=0;u=j.gDm()[j.as].b,m<u.length;++m){q=new A.aL(14,14)
l=new A.az(D.lz,2.5,B.r,-1)
v.push(A.ay(i,A.r(i,A.c(u[m],i,i,i,i,i,i,D.aXP,B.K,i,i),B.f,i,D.afN,new A.q(D.alh,i,new A.bD(l,l,l,l),new A.bb(q,q,q,q),i,i,B.o),i,i,i,i,B.wP,i,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new C.bSn(j,m),i,i,i,i,i,i,!1,B.a3))}v=A.bY(B.bE,v,B.bp,i,8,8)
break
case 3:v=j.fr
u=v?B.kv:Ax.arE
u=A.W(u,v?B.eQ:D.lz,i,i,i,i)
q=v?"The fire grows!":"Listen and learn."
q=A.E(A.c(q,i,i,i,i,i,i,A.n(i,i,v?B.eQ:D.lz,i,i,i,i,i,i,i,i,i,i,i,B.u,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),1)
v=j.as+1>=j.gDm().length?"Finish":"Next story"
v=A.B(A.a([u,B.aa,q,j.aaM(v,j.gqE(j))],n),B.m,i,B.e,B.j,0,i,i)
break
case 4:v=A.a([A.c(""+j.at+" of "+j.gDm().length+" right  \xb7  +"+j.CW+" \u2b50",i,i,i,i,i,i,D.aY8,i,i,i)],n)
u=j.cx
if(u>0){u=C.aRw(u)
q=C.aRw(j.cx)
p=j.cx
k=j.dy?" \xb7 \ud83c\udfc6 new record!":""
v.push(A.c(u.b+" "+q.a+" \xb7 "+p+" stars"+k,i,i,i,i,i,i,D.acF,i,i,i))}v.push(B.Q)
v.push(j.aaM("Back to the games",new C.bSo(j)))
v=A.x(v,B.m,i,B.e,B.j,0,B.p)
break
default:v=i}return A.r(i,A.x(A.a([o,B.Y,v],n),B.B,i,B.e,B.O,0,B.p),B.f,i,i,new A.q(t,i,r,s,D.aF2,i,B.o),i,i,i,B.CB,B.bg,i,i,i)},
aaM(d,e){var w=null,v=A.p(16),u=A.M(B.cU,B.r,2)
return A.ay(w,A.r(w,A.c(d,w,w,w,w,w,w,A6.Wz,w,w,w),B.f,w,w,new A.q(D.lz,w,u,v,w,w,B.o),w,w,w,w,D.bHE,w,w,w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,!1,B.a3)}}
C.bpI.prototype={
a2(d,e){P.hkK(d,e.ek(B.J),e.gdi()*0.45,this.b,0,0.4)},
aH(d){return d.b!==this.b}}
C.aCi.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bUa.prototype={}
C.tq.prototype={}
C.bpJ.prototype={}
C.an0.prototype={
Nd(d){var w,v=this
if(v.a==null||!J.z(v.b,d)){w=v.a
if(w!=null)w.t()
v.a=C.ihp(d)
v.b=d}w=v.a
w.toString
return w},
t(){var w=this.a
return w==null?null:w.t()}}
C.aXe.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b.a,i=l.c
d.xH(l.d.Nd(e))
w=e.a
v=e.b
u=Math.min(w/450,v/900)
t=d.c
J.bq(t.save())
t.translate((w-450*u)/2,(v-900*u)/2)
d.bS(0,u)
l.cBg(d,j)
l.bQr(d,j)
l.cJC(d,j,i)
s=0.8+0.2*Math.sin(j*8)*Math.sin(j*3.7)+i.w*0.4
J.bq(t.save())
t.translate(225,580)
d.nV(0,1,0.42)
r=240*(0.6+0.5*i.w)
$.T()
q=A.L()
p=x.O
o=x.n
q.san(A.wn(B.J,r,A.a([D.bv2.j(0.55*s),F.Oi.j(0.2*s),B.L],p),A.a([0,0.5,1],o),B.x,k,k,0))
d.O(B.J,r,q)
t.restore()
n=A.a([new A.y(528,new C.bU2(l,d,j,i)),new A.y(540,new C.bU3(l,d,j,i)),new A.y(546,new C.bU4(l,d,j,i)),new A.y(574,new C.bU5(l,d,j,i)),new A.y(612,new C.bU6(l,d,j,i)),new A.y(650,new C.bU7(l,d,j,i)),new A.y(656,new C.bU8(l,d,j,i))],x.E)
B.d.b_(n,new C.bU9())
for(m=0;m<7;++m)n[m].b.$0()
l.bHi(d,j,i)
l.bU2(d,j)
t.restore()
$.T()
t=A.L()
t.san(A.wn(new A.k(w/2,v*0.6),e.gaoN()*0.75,A.a([B.L,D.biH],p),A.a([0.55,1],o),B.x,k,k,0))
d.aG(new A.a1(0,0,0+w,0+v),t)},
aH(d){return d.c!==this.c||d.d!==this.d},
cBg(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.e6()
h.d_(3)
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
d.ag(p,p.av(0,D.eB8),C.iO(B.c.j((1-q)*0.9),1.6))}for(v=e*0.035,u=e*9,t=x.v,o=0;o<3;++o){n=B.h.F(v+o*0.05,1)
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
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.b=B.ab
s.c=1.6
s.r=D.blp.gp(0)
s.d=B.bF
s.e=B.dL
d.ae(l,s)}},
bQr(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=0.75+0.25*Math.sin(e*9)*Math.sin(e*5.3)
for(w=e*0.12,v=0.78*g,u=0.7*g,t=0;t<3;++t){s=D.aC0[t]
r=s.a
q=s.c
p=r+q*0.1
o=s.b
n=s.d
m=o-n*0.38
l=A.bX(new A.k(p,m),n*0.74,q*0.5)
k=Aq.yP.j(v)
$.T()
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=k.gp(0)
d.c3(l,j)
q=A.bX(new A.k(p+0,m+n*0.1),n*0.4,q*0.28)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.wn.j(u).gp(0)
d.c3(q,m)
for(q=r*0.01,n=o-n-s.e*0.9,i=0;i<5;++i){h=B.h.F(w+i/5+q,1)
p=Math.sin(h*6+i)
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=D.aiG.j(0.16*(1-h)).gp(0)
d.O(new A.k(r+p*6+h*18,n-h*70),4+h*12,o)}}},
cJC(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
C.bEp(d,D.eB4,0.9,e,D.hQc,!1,!1,D.b3B,1,!1)
w=$.T().r
v=x.v
u=new A.aG(w,B.ai,g,g,A.a([],v))
u.E(new A.b0(52,470))
u.E(new A.aq(50,486))
u.E(new A.aq(66,486))
u.E(new A.aq(64,470))
u.E(new A.by())
t=A.L()
t.r=D.aky.gp(0)
d.ae(u,t)
C.bEp(d,D.eB6,0.95,e,D.hQ0,!1,!1,D.b3C,1,!0)
t=new A.aG(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(417,510))
t.E(new A.cs(431,532,445,510))
t.E(new A.aq(441,548))
t.E(new A.cs(431,553,421,548))
t.E(new A.by())
u=A.L()
u.r=F.Gh.gp(0)
d.ae(t,u)
u=A.bX(D.eB5,8,28)
t=A.L()
t.r=D.bxs.gp(0)
d.c3(u,t)
C.bEp(d,new A.k(-30+B.h.F(e/26,1)*510,492),0.82,e,D.hQe,!0,!1,D.Y7,1,!1)
t=B.h.F(e/11,1)*3.141592653589793*2
s=150+Math.sin(t)*110
r=507+Math.cos(t)*7
q=Math.cos(t)>=0?1:-1
d.c3(A.bX(new A.k(s+q*16,r-6),16,11),C.iO(D.akp,1.8))
u=q<0
C.bEp(d,new A.k(s-q*6,r),0.62,e,D.hQh,!1,u,D.Y7,2.2,!1)
C.bEp(d,new A.k(s-q*32,r+4),0.58,e+1,D.hQ8,!1,u,D.Y7,2.2,!1)
this.bWH(d,D.eAK,e)
for(u=e*0.5,t=e*4,p=0;p<3;++p){o=88+p*17+Math.sin(u+p)*6
n=520+B.n.F(p,2)*6
m=Math.max(0,Math.sin(t+p*2))*4
l=A.bX(new A.k(o,n),8,11)
k=p===1
j=k?D.akl:D.akY
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=j.gp(0)
d.c3(l,i)
l=k?D.akl:D.akY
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
u=A.bX(D.a9D,15+Math.sin(e*2)*0.8,40)
t=A.L()
t.r=D.aj3.gp(0)
d.c3(u,t)
u=A.bX(D.a9D.X(0,new A.k(-14,h?-9:-2)),12,15)
t=A.L()
t.r=D.bny.gp(0)
d.c3(u,t)
t=new A.aG(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(130,592-(h?16:6)))
t.E(new A.aq(134,592-(h?22:9)))
t.E(new A.aq(138,592-(h?16:6)))
t.E(new A.by())
u=A.L()
u.r=D.bnJ.gp(0)
d.ae(t,u)
u=D.a9D.X(0,new A.k(-17,h?-9:-2))
t=A.L()
t.r=B.ie.gp(0)
d.O(u,1.1,t)
v=new A.aG(w,B.ai,g,g,A.a([],v))
v.E(new A.b0(168,590))
w=Math.sin(e*8)
v.E(new A.cs(180,588+w*(h?6:0),178,595))
d.ae(v,C.iO(D.aj3,3.5))},
bWH(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=Math.max(0,Math.sin(f*0.6))*9,k=e.X(0,new A.k(Math.sin(f*0.25)*10,0))
for(w=[-9,-4,6,11],v=w.length,u=k.a,t=k.b,s=t+3,r=f*2,q=t+16,p=0;p<v;++p){o=w[p]
n=Math.sin(r+o)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.b=B.ab
m.c=2
m.r=D.Zy.gp(0)
m.d=B.bF
m.e=B.dL
d.ag(new A.k(u+o,s),new A.k(u+(o+n*1.5),q),m)}w=A.bX(k,17,32)
v=$.T()
r=A.L()
r.r=D.Gf.gp(0)
d.c3(w,r)
r=A.bX(k.X(0,D.eAa),7,26)
w=A.ap(D.Gf,B.w,0.12)
w.toString
q=A.L()
q.r=w.gp(0)
d.c3(r,q)
v=new A.aG(v.r,B.ai,null,null,A.a([],x.v))
v.E(new A.b0(u+13,t-3))
v.E(new A.aq(u+22,t-8+l))
v.E(new A.aq(u+20,t+l-0.5))
v.E(new A.aq(u+12,s))
v.E(new A.by())
s=A.L()
s.r=D.Gf.gp(0)
d.ae(v,s)
s=A.bX(k.X(0,new A.k(24,-7+l)),9,12)
v=A.L()
v.r=D.Gf.gp(0)
d.c3(s,v)
v=-11+l
d.ag(k.X(0,new A.k(22,v)),k.X(0,new A.k(21,-17+l)),C.iO(D.Zy,1.6))
d.ag(k.X(0,new A.k(26,v)),k.X(0,new A.k(28,-16+l)),C.iO(D.Zy,1.6))
v=k.X(0,new A.k(26,-8+l))
s=A.L()
s.r=B.w.gp(0)
d.O(v,0.9,s)
d.ag(k.X(0,new A.k(26,-3+l)),k.X(0,new A.k(26,1+l)),C.iO(D.bqt,1.4))
d.ag(k.X(0,D.eD5),k.X(0,new A.k(-19,-7+Math.sin(f*7)*2)),C.iO(D.Gf,2.4))},
bU0(a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
for(w=0;w<14;++w){v=w*3.141592653589793*2/14
u=Math.cos(v)
t=Math.sin(v)
if(Math.sin(v)<0){u=A.bX(new A.k(225+u*36,574+(t*13+6)),8,11)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bw3.gp(0)
a6.c3(u,t)}}u=A.bX(D.a9F.X(0,B.cH),17,52)
$.T()
t=A.L()
t.r=D.bif.gp(0)
a6.c3(u,t)
t=A.bX(D.a9F.X(0,B.cH),12,44)
u=D.blO.j(0.6+0.3*Math.sin(a7*6))
s=A.L()
s.r=u.gp(0)
a6.c3(t,s)
for(r=0;r<3;++r){v=D.dpu[r]
u=225+Math.cos(v)*3
t=Math.cos(v)
s=Math.sin(v)
q=Math.cos(v)
p=Math.sin(v)
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=7
o.r=D.Gs.gp(0)
o.d=B.bF
o.e=B.dL
a6.ag(new A.k(u+t*24,579+s*4),new A.k(u-q*24,579-p*4),o)
o=Math.cos(v)
p=Math.sin(v)
q=Math.cos(v)
s=Math.sin(v)
t=D.BT.j(0.6)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=2
n.r=t.gp(0)
n.d=B.bF
n.e=B.dL
a6.ag(new A.k(u+o*24,579+(p*4-2)),new A.k(u-q*24,579-(s*4+2)),n)}m=46+80*a8.w
l=[D.ff7,D.ffI,D.fgS,D.fhb,D.fgQ]
for(u=a7*8,t=a7*15,s=a7*3.3,q=x.v,k=0;k<3;++k){j=[1,0.72,0.42][k]
i=[D.btp,D.bpO,D.bvt][k]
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
p=G.akX.j((1-a5)*0.9)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=p.gp(0)
a6.O(new A.k(225+t*(10+a5*26),564-a5*(110+80*s)),1.2+q*0.6,o)}for(u=a7*0.1,t=574-m,w=0;w<6;++w){a5=B.h.F(u+w/6,1)
s=Math.sin(a5*5+w)
q=D.aiG.j(0.1*(1-a5))
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=q.gp(0)
a6.O(new A.k(225+s*16+a5*12,t-a5*120),7+a5*20,p)}},
bU2(d,e){var w,v,u,t,s,r,q,p,o,n
for(w=e*0.3,v=e*3,u=e*0.7,t=e*1.4,s=0;s<16;++s){r=B.h.F(s*83+Math.sin(w+s)*40+v,450)
q=420+B.n.F(s*37,300)+Math.sin(u+s*2)*26
p=Math.max(0,Math.sin(t+s*1.7))
o=D.bxD.j(0.18*p)
$.T()
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=o.gp(0)
d.O(new A.k(r,q),5,n)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=D.brg.j(0.9*p).gp(0)
d.O(new A.k(r,q),1.4,n)}},
c5N(d,e){switch(d){case 0:return e.b?D.hQ2:D.b2O
case 1:return e.b?D.hQg:D.b2M
case 2:return D.b2L
case 3:return D.b2K
case 4:return D.b2N
default:return D.b2P}},
aDS(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
RV(d,e,f,g){var w,v=this,u=D.a6P[e],t=v.c5N(e,g),s=new C.bpJ(),r=f-g.e,q=f<g.f,p=g.r,o=g.c,n=(Math.sin(f*1.3+e*7.1)+Math.sin(f*2.1+e*3.7)*0.6+Math.sin(f*0.7+e*11.3)*0.4)/2,m=D.a6P[e],l=e===0
m=B.h.D(((l?D.aNI:D.aNO).a-m.a.a)/160,-1,1)*0.8+n*0.25
s.y=m
s.z=l?0.35:-0.3+n*0.2
m=s.e=m*0.55
s.Q=D.a9L
s.as=D.EF
if(l){s.a=o?v.aDS(f,0):0
p=g.a
l=p===3&&g.d?0.7:0
w=p===4?0.8:0
s.b=0.3+l+w
s.c=p===2?0.5:0.1
s.f=n*0.05
if(o){s.r=Math.sin(f*4.2)*1.4
p=new A.k(46+Math.sin(f*3.1)*10,-64+Math.sin(f*4.3)*13)
s.as=p
s.Q=new A.k(-40+Math.sin(f*2.2+1)*4,-40+Math.sin(f*3.4)*6)}else p=D.EF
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
s.x=Math.max(0,Math.sin(p))*3}else if(g.a===3&&!g.d){s.as=D.eAi
s.e=m+Math.sin(r*5)*0.2*Math.max(0,1-r/2)
s.b=-0.2}}else{s.b=0.3+0.1*Math.sin(f*0.5+e)
s.w=2+(o?Math.sin(f*1.6+e)*1.6:0)
if(o)s.r=Math.max(0,Math.sin(f*1.9+e*2))*2.2
if(g.a===2){s.c=0.6
s.w=4
if(e===2)s.as=D.eBF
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
s.Q=D.eE1
s.as=D.aO0}if(e===2&&g.x!=null&&f<g.y){s.a=v.aDS(f,5)
s.b=0.4
s.as=new A.k(34+Math.sin(f*3)*6,-70+Math.sin(f*4)*8)}if(e===g.Q&&g.z!=null&&f<g.as){s.a=v.aDS(f,e*3)
s.b=0.5
s.c=0.4}}C.hDY(d,u.a,u.b*1.2,t,s,f,e,null)},
bHi(d,e,f){var w=new C.bU1(d),v=f.z
if(v!=null&&e<f.as)w.$2(f.Q,v)
v=f.x
if(v!=null&&e<f.y)w.$2(2,v)},
gd3(d){return this.c}}
C.agA.prototype={
a8(){return"_Stand."+this.b}}
C.aeA.prototype={}
C.lM.prototype={}
C.bSM.prototype={
bBZ(d){var w,v,u,t,s=A.S(x.N,x.P)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s.n(0,t.a,t)}this.c!==$&&A.aV()
this.c=s},
GL(d){var w,v,u,t,s,r=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
if(s.d===u)r.push(s)}B.d.b_(r,new C.bSN())
return r},
as2(d){var w,v,u,t,s,r=d.e
if(r==null)w=null
else{v=this.c
v===$&&A.d()
w=v.h(0,r)}if(w!=null)return w
for(r=this.b,v=r.length,u=d.a,t=0;t<v;++t){s=r[t]
if(s.e===u)return s}return null},
aNL(d){var w,v,u,t,s,r,q,p=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=d.d,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
if(r.a!==u){q=r.d
q=q!=null&&q===t}else q=!1
if(q)p.push(r)}return p},
an9(d){var w,v,u=A.aS(x.N),t=d,s=0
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
gA1(){var w=this.b
if(w.length===0)return null
w=A.A(w,x.P)
B.d.b_(w,new C.bSO(this))
return B.d.gH(w)}}
C.auR.prototype={}
C.zK.prototype={}
C.aly.prototype={
gCN(d){var w
if(B.a.i(this.a).length!==0){w=this.b
w=new A.X(w,new C.bNx(),A.U(w).k("X<1>")).gI(0)>=2&&B.a.i(w[this.c]).length!==0}else w=!1
return w},
aj(){var w=this
return A.J(["q",w.a,"a",w.b,"c",w.c,"s",w.d],x.N,x.z)}}
C.N6.prototype={
gaq4(d){var w,v,u,t,s=A.a([],x.b)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(t.gCN(0))s.push(t)}return s},
aj(){var w,v,u,t,s,r,q=this.b,p=A.a([],x.Y)
for(w=this.c,v=w.length,u=x.N,t=x.z,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
p.push(A.J(["q",r.a,"a",r.b,"c",r.c,"s",r.d],u,t))}return A.J(["id",this.a,"title",q,"qs",p],u,t)},
d2n(){var w,v,u,t,s,r,q,p,o,n,m,l=A.a([],x.J)
for(w=this.gaq4(0),v=w.length,u=x.s,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
r=s.b
q=B.a.i(r[s.c])
p=A.a([],u)
for(o=r.length,n=0;n<r.length;r.length===o||(0,A.H)(r),++n){m=B.a.i(r[n])
if(m.length!==0)p.push(m)}l.push(new C.lM(B.a.i(s.a),p,B.d.cd(p,q),"The right answer is "+q+".","","creator",s.d))}return l}}
C.bb9.prototype={}
C.aaD.prototype={}
C.biv.prototype={}
C.agy.prototype={}
C.akP.prototype={
S(){return new C.akQ(B.bB,A.a([],x.cC),A.a([],x.e4),null,null)},
gd4(){return this.d}}
C.akQ.prototype={
gNt(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bF3(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gbb7(){var w,v=this,u=v.e
if(u===$){w=v.qj(v.gchN())
v.e!==$&&A.bE()
v.e=w
u=w}return u},
a1(){this.a3()
this.gbb7().fZ(0)},
t(){this.gbb7().t()
this.bwy()},
fZ(d){this.l(new C.bLE(this))},
chO(d){var w=this,v=Math.min(0.05,(d.a-w.f.a)/1e6)
w.f=d
w.fR(0,v)
if(w.c!=null)w.l(new C.bLz())},
b9v(){var w,v,u,t=this,s=t.r
B.d.a6(s)
w=t.gNt()
v=w[t.x].b.length
for(u=0;u<v;++u)s.push(new C.biv(u,(u+0.5)/v,w[t.x].b[u]))},
fR(d,e){var w,v,u,t,s,r,q,p,o,n,m=this
m.dx+=e
if(!m.ch||m.CW)return
w=m.cy
m.cy=w+(m.db-w)*Math.min(1,e*9)
for(w=m.w,v=w.length,u=e*1.4,t=0;t<v;++t){s=w[t]
s.a=s.a+s.c*e
s.b=s.b+s.d*e
s.f-=u}B.d.bq(w,new C.bLF())
w=m.fx
if(w>0){m.fx=w-e
for(w=m.r,v=w.length,t=0;t<v;++t)w[t].r+=e
if(m.fx<=0)m.c8w()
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
m.atA(v,0.8,B.cU)
m.dy="Yes! "+w[m.x].d
m.fr=m.dx+2
m.fx=1.8}else{m.atA(m.cy,0.8,G.np)
m.b_a("That was not it. "+w[m.x].d)}return}if(p>0.9){r.f=!0
m.atA(q,0.88,D.lz)
p=m.gNt()[m.x]
n=p.c
if(u===n){m.b_a("The right gourd fell! It was "+p.b[n]+".")
return}}}},
atA(d,e,f){var w,v,u,t=new A.e6()
t.d_(B.h.R(this.dx*1000))
for(w=this.w,v=0;v<14;++v){u=t.ah()*3.141592653589793*2
w.push(new C.agy(d,e,Math.cos(u)*0.25,-0.1-Math.abs(Math.sin(u))*0.35,f))}},
b_a(d){var w,v=this
v.as=0
w=--v.y
v.dy=d
v.fr=v.dx+2.4
v.fx=2.2
if(w<=0){v.fx=0
v.R2()}},
c8w(){var w=this
if(w.x+1>=w.gNt().length){w.R2()
return}++w.x
w.b9v()},
R2(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$R2=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.CW=!0
t=u.Q
s=u.gNt().length
r=C.bHc(t,u.at,s)
u.ax=r
if(u.c!=null)u.l(new C.bLx())
w=2
return A.b(C.BZ(u.a.d,r),$async$R2)
case 2:u.ay=e
t=u.a
w=3
return A.b(C.C_(t.d,t.c.a,"catch",u.z),$async$R2)
case 3:u.cx=e
if(u.c!=null)u.l(new C.bLy())
return A.h(null,v)}})
return A.i($async$R2,v)},
C(d){var w,v=this,u=null
if(v.CW)w=v.cci()
else w=v.ch?v.ccj():A.at(new A.C(B.eC,A.x(A.a([D.aZ1,B.Q,D.h44,B.Y,D.h9P,B.ee,C.uy("Play",v.gf7(v),B.cU,B.fO,D.fA)],x.p),B.m,u,B.e,B.O,0,B.p),u),u,u,u)
return new C.tO("Calabash Catch",w,B.f9,u)},
ccj(){var w,v,u,t,s=this,r=null,q=x.p,p=A.a([],q)
for(w=0;w<3;++w){v=w<s.y
u=v?B.hA:B.I2
p.push(A.W(u,v?B.aA:B.bV,r,r,r,22))}p.push(B.b6)
v=s.x
u=s.gNt()
p.push(A.c(""+(v+1)+"/"+u.length,r,r,r,r,r,r,D.aXE,r,r,r))
p.push(B.bc)
v=A.p(14)
p.push(A.r(r,A.c(""+s.z,r,r,r,r,r,r,B.kd,r,r,r),B.f,r,r,new A.q(B.bC,r,r,v,r,r,B.o),r,r,r,r,A3.CF,r,r,r))
p=A.B(p,B.m,r,B.e,B.j,0,r,r)
v=A.p(18)
t=A.M(B.cU,B.r,3)
return A.x(A.a([new A.C(D.bFq,p,r),A.r(r,A.c(u[s.x].a,r,r,r,r,r,r,D.fPv,B.K,r,r),B.f,r,r,new A.q(D.qC,r,t,v,r,r,B.o),r,r,r,B.ew,B.bg,r,r,1/0),B.ak,A.E(A.ch(new C.bLD(s)),1)],q),B.m,r,B.e,B.j,0,B.p)},
cci(){var w=this,v=null,u=A.at(A.c(w.y<=0?"The gourds are all gone":"The basket is full!",v,v,v,v,v,v,B.rv,v,v,v),v,v,v),t=A.at(A.c(""+w.Q+" of "+w.gNt().length+" caught \xb7 "+w.z+" points",v,v,v,v,v,v,D.Wt,v,v,v),v,v,v),s=w.ax,r=w.ay
if(r===0)r=s
return A.cj(A.a([D.bfH,u,t,B.aO,new C.II(s,r,w.cx,v),B.aO,A.at(C.uy("Back to the games",new C.bLw(w),B.cU,B.jz,D.fA),v,v,v)],x.p),v,v,B.ag,v,v,B.ah,!1)}}
C.bdF.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a5.a,a0=a5.b,a1=0+d,a2=$.T(),a3=A.L()
a3.san(A.jL(B.J,new A.k(0,a0),D.d5P,G.aCh,B.x,e))
a4.aG(new A.a1(0,0,a1,0+a0),a3)
a3=A.L()
a3.r=G.Om.gp(0)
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
w=A.L()
w.r=D.bmM.gp(0)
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
w=A.L()
w.r=D.ahH.gp(0)
a4.ae(a2,w)
for(a2=a0*0.36,w=a0*0.24,t=a0*0.22,q=0;q<4;++q){p=D.cql[q]
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.ahH.gp(0)
s.c=7
s.d=B.bF
a4.ag(new A.k(r,a2),new A.k(r+p*46,w),s)
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.ah0.gp(0)
a4.O(new A.k(r+p*50,t),18,s)}a2=a0*0.88
w=A.L()
w.r=D.bnH.gp(0)
a4.aG(new A.a1(0,a2,a1,a2+a0*0.12),w)
for(a1=a0*0.9,a2=a1-8,o=0;o<18;++o){w=d*o/17
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.ajj.gp(0)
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
m.r=D.aip.gp(0)
a4.O(D.ezy,14,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.bsx.gp(0)
m.c=4
m.d=B.bF
a4.ag(D.ezz,D.eAG,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.san(new A.amt(D.eCQ,46,D.dfl,B.vj,B.x,e,e,0))
a4.O(B.J,34,m)
m=A.bX(D.eCW,8,12)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=B.c.j(0.35).gp(0)
a4.c3(m,l)
k=new A.j0(new A.f_(n.c,e,e,B.d5,e,e,e,e,e,e,D.fNj),B.K,B.cg,new A.kc(1),e,e,3,e,B.ci,e,B.cM)
k.nJ(62)
m=k.b
l=Math.max(40,m.c+10)
m=m.a.c
j=A.bv(A.bX(B.cZ,m.gb2(m)+8,l),B.fQ)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=D.qC.gp(0)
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
C.ilk(a4,new A.k(i,a0*0.93),a0*0.3,a2,!0,Math.abs(a1.db-a1.cy)*40*Math.abs(Math.sin(a1.dx*18)),2,B.e2,(w+1)/2)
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
m=A.L()
m.r=D.a_p.gp(0)
a4.ae(a3,m)
for(a3=t-w,o=1;o<6;++o){t=w+a3*o/6
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.BT.gp(0)
m.c=1.4
a4.ag(new A.k(t,a2),new A.k(t+(o-3)*2,s),m)}t=a2+(s-a2)*0.35
s=A.L()
s.r=G.np.gp(0)
a4.aG(new A.a1(w,t,w+a3,t+5),s)
w-=2
a2-=4
s=A.L()
s.r=D.bmS.gp(0)
a4.c3(new A.a1(w,a2,w+(a3+4),a2+8),s)
for(a2=a1.w,a3=a2.length,q=0;q<a2.length;a2.length===a3||(0,A.H)(a2),++q){g=a2[q]
w=g.a
t=g.b
s=g.f
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=g.e.j(B.h.D(s,0,1)).gp(0)
a4.O(new A.k(w*d,t*a0),3*s+1,m)}f=a1.dx-a1.go
if(f>=0&&f<1.2){a2=a1.fy
k=A.h9(e,B.cM,e,e,e,A.cY(e,e,e,e,e,e,e,e,e,A.n(e,e,B.cU.j(1-f/1.2),e,e,e,e,e,e,e,e,26,e,e,B.u,e,e,!0,e,e,e,e,e,K.DP,e,e),"+"+a2),B.a8,B.cg,e,B.e4,B.ci)
k.f3()
k.a2(a4,new A.k(a1.id*d-k.b.c/2,a0*0.72-f*60))}},
aH(d){return!0}}
C.R5.prototype={
C(d){var w=this,v=null,u=w.e,t=A.b4(v,v,v,new C.aCg(w.c,w.f,v),B.aw),s=A.p(10),r=A.M(B.bG,B.r,1.4)
return new A.a6(u+22,v,A.x(A.a([new A.a6(u,u,t,v),B.cT,A.r(v,A.c(w.d,v,1,B.a2,v,v,v,D.fFY,v,v,v),B.f,v,v,new A.q(B.c,v,r,s,v,v,B.o),v,v,v,v,B.nL,v,v,v)],x.p),B.m,v,B.e,B.O,0,B.p),v)},
ga_(d){return this.e}}
C.aCg.prototype={
a2(d,e){var w=e.ek(B.J),v=e.gdi(),u=this.c?0.8:0
return P.hkK(d,w,v*0.44,this.b,0,u)},
aH(d){return d.b!==this.b||d.c!==this.c}}
C.aAE.prototype={}
C.avr.prototype={
S(){return new C.avs(A.S(x.S,x.cq),null,null)},
gd4(){return this.d}}
C.avs.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hJp(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gaFY(){var w=this.z
return w===$?this.z=this.XW(0):w},
gj7(){var w,v=this.Q
if(v===$){w=this.gkV()
w=w.length===0?0:w[0].c.length
v=this.Q=A.c7(w,-1,!1,x.S)}return v},
XW(d){var w,v,u,t,s=this.gkV()
if(d>=s.length)return A.a([],x.f9)
w=s[d]
s=A.a([],x.f9)
for(v=w.c,u=w.d,t=0;t<v.length;++t)s.push(new C.aAE(v[t],u[t],t))
for(v=w.e,u=w.f,t=0;t<v.length;++t)s.push(new C.aAE(v[t],u[t],-1))
v=new A.e6()
v.d_(this.a.e*31+d)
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
u.a=0}v.e7$.a.a6(0)
v.qV()}this.bx1()},
cRZ(d,e){var w,v,u,t,s,r=this
if(d>=r.gj7().length||r.gj7()[d]!==-1||B.d.q(r.gj7(),e))return
w=r.gaFY()[e]
v=r.gkV()[r.e].a
if(w.c<0){++r.f;++r.y
r.l(new C.crv(r,e,w,v))
A.cG(B.mc,new C.crw(r))
return}++r.r
u=A.bs(null,B.hN,null,1,null,r)
t=r.as
s=t.h(0,d)
if(s!=null)s.t()
t.n(0,d,u)
r.l(new C.crx(r,d,e,w,v))
u.cz(0)},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.e
n=t.gkV()
w=o+1>=n.length?3:4
break
case 3:s=B.d.cL(n,0,new C.cry())
o=t.r
n=t.f
o=Math.max(0,o*4-n)
r=o+(n===0?12:0)
t.l(new C.crz(t,r))
w=5
return A.b(C.BZ(t.a.d,r),$async$kO)
case 5:t.x=f
o=t.a
w=6
return A.b(C.C_(o.d,o.c.a,"plant",Math.max(1,s*10-t.f*5)),$async$kO)
case 6:t.ch=f
if(t.c!=null)t.l(new C.crA())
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
p.a=0}q.e7$.a.a6(0)
q.qV()}o.a6(0)
t.l(new C.crB(t))
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w,v,u,t,s,r=this,q="Plant the Tree",p=null
if(r.ay){w=A.at(A.c(""+r.r+" branches grown",p,p,p,p,p,p,B.rv,p,p,p),p,p,p)
v=r.f
v=A.at(A.c(v===0?"Not one mistake!":""+v+" mistakes",p,p,p,p,p,p,D.Wt,p,p,p),p,p,p)
u=r.w
t=r.x
if(t===0)t=u
return new C.tO(q,A.cj(A.a([D.agy,w,v,B.aO,new C.II(u,t,r.ch,p),B.aO,A.at(C.uy("Back to the games",new C.crr(d),B.cU,B.jz,D.fA),p,p,p)],x.p),p,p,B.ag,p,p,B.ah,!1),B.f9,p)}w=r.gkV()
v=r.e
s=w[v]
return new C.tO(q,new A.C(B.te,A.x(A.a([A.c("Round "+(v+1)+" of "+w.length+" \xb7 drag the children of "+s.a+" onto the branches",p,p,p,p,p,p,E.aXz,B.K,p,p),A.E(A.ch(new C.crs(r,s)),1)],x.p),B.m,p,B.e,B.j,0,B.p),p),B.f9,p)}}
C.bd9.prototype={
a2(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.B,b2=a9.d,b3=new A.X(b2,new C.cRv(),A.U(b2).k("X<1>")).gI(0),b4=a9.b,b5=b4.X(0,B.K8)
$.T()
w=A.L()
w.r=D.lA.j(0.18+0.1*b3).gp(0)
b6.O(b5,70+b3*10,w)
w=b7.a
b5=b7.b
v=b4.X(0,D.ezl)
u=A.L()
u.r=B.qD.j(0.5).gp(0)
u.c=10
u.d=B.bF
b6.ag(new A.k(w/2,b5*0.98),v,u)
for(v=a9.c,u=b4.a,b4=b4.b,t=b4+90,s=x.v,b4+=46,r=x.dc,q=x.Z,p=0;p<v.length;++p){o=v[p]
n=o.a+0
m=B.e6.az(0,B.h.D(b2[p],0,1))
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
if(m<1)for(o=new A.aG(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),i=new A.uW(o,!1,n);i.A();){h=i.c
if(h===0||i.f)A.bf(A.jS(b1));--h
g=new A.BX(i,h)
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
b6.ae(new A.aG(l,d,b0,new A.aX([g,f,e,!0]),a0),a1)
f+=14}}if(m>0)for(o=new A.aG(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),k=new A.uW(o,!1,n),i=m>0.4,h=9-3*m,e=11*m,d=6*m;k.A();){a0=k.c
if(a0===0||k.f)A.bf(A.jS(b1));--a0
k.jX()
a1=n[a0].b
a1===$&&A.d()
a1=a1.a.length()
a2=o.b
a3=A.a([],s)
$.T()
a4=new A.ar(B.U,B.T,B.W,B.X,B.V)
a4.r=D.GG.gp(0)
a4.b=B.ab
a4.c=h
a4.d=B.bF
b6.ae(new A.aG(l,a2,b0,new A.aX([new A.BX(k,a0),0,a1*m,!0]),a3),a4)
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
b6.c3(a2,a3)}}}if(a9.e)for(b2=b5*0.3,p=0;p<6;++p){a8=new A.j0(D.fFw,B.a8,B.cg,new A.kc(1),b0,b0,b0,b0,B.ci,b0,B.cM)
a8.f3()
a8.a2(b6,new A.k(w*(0.15+p*0.14),b2-B.n.F(p,3)*14))}},
aH(d){return!0}}
C.azp.prototype={
S(){return new C.azq(A.aS(x.S))},
gd4(){return this.d}}
C.azq.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hKk(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
a1(){this.a3()
this.b9D()},
t(){var w=this.ch
if(w!=null)w.a5(0)
this.a4()},
b9D(){var w=this.ch
if(w!=null)w.a5(0)
this.ch=A.dD(B.uI,new C.cGo(this))},
bqD(d){var w,v=this
if(v.as||v.z.q(0,d))return
w=v.gkV()[v.e]
if(w.e[d]===w.b)v.l(new C.cGw(v,Math.max(10,100-25*(v.f-1)-15*v.z.a)))
else{v.l(new C.cGx(v,d))
A.cG(B.jg,new C.cGy(v))}},
cXw(){var w=this
if(!w.as&&w.f<w.gkV()[w.e].d.length)w.l(new C.cGz(w))},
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
t.l(new C.cGA(t,s))
w=5
return A.b(C.BZ(t.a.d,s),$async$kO)
case 5:t.y=f
q=t.a
w=6
return A.b(C.C_(q.d,q.c.a,"who",t.r),$async$kO)
case 6:t.ax=f
if(t.c!=null)t.l(new C.cGB())
w=1
break
case 4:t.l(new C.cGC(t))
t.b9D()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="Who Am I?",a2=null
if(a0.at){w=A.at(A.c(""+a0.w+" of "+a0.gkV().length+" guessed",a2,a2,a2,a2,a2,a2,B.rv,a2,a2,a2),a2,a2,a2)
v=A.at(A.c(""+a0.r+" points",a2,a2,a2,a2,a2,a2,D.Wt,a2,a2,a2),a2,a2,a2)
u=a0.x
t=a0.y
if(t===0)t=u
return new C.tO(a1,A.cj(A.a([D.bfU,w,v,B.aO,new C.II(u,t,a0.ax,a2),B.aO,A.at(C.uy("Back to the games",new C.cGq(a3),B.cU,B.jz,D.fA),a2,a2,a2)],x.p),a2,a2,B.ag,a2,a2,B.ah,!1),B.f9,a2)}w=a0.as
s=w?0:Math.max(1,13-3.5*(a0.f-1))
r=w?0:Math.max(0.1,0.92-0.25*(a0.f-1))
w=a0.e
v=a0.gkV()
u=x.X
t=x.p
w=A.a([A.c("Person "+(w+1)+" of "+v.length,a2,a2,a2,a2,a2,a2,D.LA,B.K,a2,a2),B.Y,A.at(A.lB(new C.cGr(a0,r),a2,B.b4,B.hN,a2,a2,new A.bp(a2,s,u),x.i),a2,a2,a2),B.ay],t)
for(q=x.W,p=x.gW,o=0;n=a0.f,o<n;o=k){n=a0.e
m=new A.aL(16,16)
l=new A.az(B.cU,2,B.r,-1)
k=o+1
w.push(new A.rp(new A.bp(0,1,u),new C.cGs(),A.r(a2,new A.c1(B.aK,B.e,B.j,B.m,a2,B.p,a2,0,A.a([new A.qT(A.c(""+k,a2,a2,a2,a2,a2,a2,B.ru,a2,a2,a2),D.lz,a2,12,a2),B.ar,new A.bz(1,B.b8,A.c(v[n].d[o],a2,a2,a2,a2,a2,a2,D.fRZ,a2,a2,a2),a2)],t),a2),B.f,a2,a2,new A.q(D.qC,a2,new A.bD(l,l,l,l),new A.bb(m,m,m,m),a2,a2,B.o),a2,a2,a2,B.cw,B.bg,a2,a2,a2),B.b4,B.jg,a2,new A.b8("clue-"+n+"-"+o,q),p))}if(!a0.as&&n<v[a0.e].d.length)w.push(A.at(A.bM(!1,D.hhw,a2,a2,!0,a2,a2,a2,a0.gcXv(),a2,a2),a2,a2,a2))
w.push(B.Q)
if(a0.as){u=D.lA.j(0.2)
q=A.p(16)
p=A.M(D.lA,B.r,1)
n=a0.e
m=A.c("It is "+v[n].b+"!  +"+a0.ay,a2,a2,a2,a2,a2,a2,B.fR,a2,a2,a2)
v=n+1>=v.length?"See my result":"Next person"
w.push(A.r(a2,A.x(A.a([m,B.Y,C.uy(v,a0.gqE(a0),B.cU,B.jh,D.fA)],t),B.m,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(u,a2,p,q,a2,a2,B.o),a2,a2,a2,a2,B.bH,a2,a2,a2))}else{t=A.a([],t)
for(n=a0.z,o=0;m=a0.e,o<v[m].e.length;++o){j=a0.Q===o
i=j?1:0
h=n.q(0,o)?B.dq:B.cU.j(0.2)
g=new A.aL(16,16)
l=new A.az(n.q(0,o)?B.iE:B.cU,2,B.r,-1)
f=v[a0.e].e[o]
e=n.q(0,o)?B.bV:B.c
d=n.q(0,o)?B.xL:a2
t.push(new A.rp(new A.bp(0,i,u),new C.cGt(),A.ay(a2,A.r(a2,A.c(f,a2,a2,a2,a2,a2,a2,new A.I(!0,e,a2,a2,a2,a2,16,B.u,a2,a2,a2,a2,a2,a2,a2,a2,a2,d,a2,a2,a2,a2,a2,a2,a2,a2),B.K,a2,a2),B.f,a2,D.afF,new A.q(h,a2,new A.bD(l,l,l,l),new A.bb(g,g,g,g),a2,a2,B.o),a2,a2,a2,a2,B.jx,a2,a2,a2),B.y,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cGu(a0,o),a2,a2,a2,a2,a2,a2,!1,B.a3),B.b4,B.mb,a2,new A.b8("opt-"+m+"-"+o+"-"+j,q),p))}w.push(A.bY(B.hb,t,B.bp,a2,10,10))}return new C.tO(a1,A.cj(w,a2,a2,B.anq,a2,a2,B.ah,!1),B.f9,a2)}}
C.aAo.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.aHC.prototype={
aY(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.agm.prototype={
arB(d){},
as7(){var w=this,v=w.qj(new C.f7v(w))
v.fZ(0)
w.MG$!==$&&A.aV()
w.MG$=v}}
C.aLu.prototype={
gbn0(d){var w=this.c
return B.a.aw(w,0,Math.min(this.d,w.length))},
Wz(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.c=d
w.d=0
w.b=A.dD(E.a1_,new C.fhN(w))},
bsZ(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.d=w.c.length
w.a.$0()},
t(){var w=this.b
return w==null?null:w.a5(0)}}
C.amR.prototype={
S(){return new C.amS(new C.an0(),A.a([],x.t),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amS.prototype={
gNr(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bF3(w.c,10,w.e,!0)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.No(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqL(){var w=this.r
return w===$?this.r=new C.aLu(new C.bTy(this)):w},
gaqs(d){var w,v,u=A.a([],x.t)
for(w=this.w,v=0;v<w.length;++v)if(w[v]===this.gNr()[v].c)u.push(1)
return u.length},
gbmf(){var w=this.gho(0)
return w.gA1()==null?"Elder":B.a.i(w.gA1().b)},
a1(){this.a3()
this.as7()},
t(){var w,v=this
v.gqL().t()
v.f.t()
w=v.MG$
w===$&&A.d()
w.t()
w=v.qr$
w.W$=$.aA()
w.V$=0
v.bwG()},
cM1(){var w=this
w.l(new C.bTv(w))
w.gqL().Wz(w.gNr()[w.x].a)},
LS(d){var w,v=this,u=!0
if(v.Q)if(!v.as){u=v.gqL()
w=u.d
u=u.c
u=w<u.length||v.w.length>v.x}if(u)return
v.w.push(d)
u=v.qr$.a
v.ax=u
v.ay=u+1
v.l(new C.bTt())
A.cG(B.hN,new C.bTu(v))},
bqz(){var w=this.gaqs(0)/this.gNr().length*100
if(w>=90)return D.fbP
if(w>=75)return D.f9w
if(w>=60)return D.f_x
if(w>=45)return D.f3a
return D.eUJ},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.as)return n.cun()
w=A.bT(0,new A.dS(A.b4(m,m,m,new C.btO(n,n.qr$),B.aw),m),0,0,0)
if(!n.Q){v=D.qC.j(0.96)
u=A.p(20)
t=A.M(B.cU,B.r,3)
u=A.r(m,A.x(A.a([A.c("Elder "+n.gbmf()+" is your teacher. Ten questions about the family are written on the board. Answer each one; the marks come at the end.",m,m,m,m,m,m,D.aYw,B.K,m,m),B.Y,C.uy("Start the test",n.gCD(),B.cU,B.j3,D.fA)],x.p),B.m,m,B.e,B.O,0,B.p),B.f,m,m,new A.q(v,m,t,u,m,m,B.o),m,m,m,m,B.bH,m,m,m)
v=u}else{v=n.x
u=n.gNr()
v=A.c("Question "+(v+1)+" of "+u.length,m,m,m,m,m,m,D.aYy,m,m,m)
if(n.Q){t=n.gqL()
t=t.d<t.c.length}else t=!1
if(t)u=D.fy4
else{t=n.x
s=A.a([],x.p)
for(r=0;q=u[n.x].b,r<q.length;++r){p=new A.aL(10,10)
o=new A.az(D.BT,4,B.r,-1)
s.push(A.ay(m,A.r(m,A.c(q[r],m,m,m,m,m,m,D.fJ9,B.K,m,m),B.f,m,D.afF,new A.q(D.biM,m,new A.bD(o,o,o,o),new A.bb(p,p,p,p),m,m,B.o),m,m,m,m,B.P4,m,m,m),B.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.bTw(n,r),m,m,m,m,m,m,!1,B.a3))}u=A.bY(B.hb,s,B.bp,new A.b8("o"+t,x.W),8,8)}u=A.x(A.a([v,B.ak,A.qe(u,B.nB,A.rw(),B.b4,B.b4,A.a3F())],x.p),B.m,m,B.e,B.O,0,B.p)
v=u}return new C.tO("Village School",new A.an(B.a0,m,B.ac,B.t,A.a([w,A.ao(10,v,m,m,10,10,m,m)],x.p),m),B.f9,m)},
cun(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.bqz(),g=A.a([],x.t)
for(w=j.w,v=0;v<w.length;++v)if(w[v]!==j.gNr()[v].c)g.push(v)
u=A.p(22)
t=A.M(B.cU,B.r,4)
s=A.c(j.a.c.b,i,i,i,i,i,i,D.fNB,B.K,i,i)
r=A.c("Signed by Elder "+j.gbmf(),i,i,i,i,i,i,D.fMf,i,i,i)
q=x.p
p=A.a([A.c(h.a,i,i,i,i,i,i,D.fRl,i,i,i),D.eMb],q)
o=A.c(h.b,i,i,i,i,i,i,D.fTf,i,i,i)
n=j.gaqs(0)
m=j.gNr()
u=A.r(i,A.x(A.a([D.h3i,B.at,s,r,B.Y,new A.an(B.A,i,B.ac,B.t,p,i),o,B.ak,A.c(""+n+" of "+m.length+" right",i,i,i,i,i,i,D.acF,i,i,i),B.Q,D.auA],q),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(D.qC,i,t,u,i,i,B.o),i,i,i,i,B.f7,i,i,i)
t=j.y
s=j.z
if(s===0)s=t
s=A.a([u,B.ay,new C.II(t,s,j.at,i)],q)
if(g.length!==0){u=A.a([B.aO,D.hiy,B.Q],q)
for(t=g.length,l=0;l<g.length;g.length===t||(0,A.H)(g),++l){v=g[l]
r=new A.aL(14,14)
k=new A.az(B.bC,1,B.r,-1)
p=m[v]
u.push(A.r(i,A.x(A.a([A.c(p.a,i,i,i,i,i,i,B.h9,i,i,i),B.at,A.c("You said: "+p.b[w[v]],i,i,i,i,i,i,D.fON,i,i,i),A.c(p.d,i,i,i,i,i,i,D.fQZ,i,i,i)],q),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.dq,i,new A.bD(k,k,k,k),new A.bb(r,r,r,r),i,i,B.o),i,i,i,B.cw,B.bg,i,i,i))}B.d.u(s,u)}s.push(B.ay)
s.push(A.at(C.uy("Back to the games",new C.bTp(j),B.cU,B.jz,D.fA),i,i,i))
return new C.tO("Village School",A.cj(s,i,i,B.bR,i,i,B.ah,!1),B.f9,i)}}
C.btO.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.b,d=e.qr$.a
a0.xH(e.f.Nd(a1))
w=C.hfM(a1)
v=a0.c
J.bq(v.save())
v.translate(w.a,w.b)
a0.bS(0,w.c)
if(e.Q){u=e.gqL()
t=u.d<u.c.length}else t=!1
for(s=0;s<2;++s){u=D.d_z[s]-6
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=D.Gs.gp(0)
a0.aG(new A.a1(u,340,u+12,450),r)}u=A.bv(D.aaF.cr(10),B.i5)
$.T()
r=A.L()
r.r=D.BT.gp(0)
a0.ap(u,r)
r=A.bv(D.aaF,B.ip)
u=A.L()
u.san(A.jL(new A.k(30,96),new A.k(420,346),D.dle,f,B.x,f))
a0.ap(r,u)
q=new A.e6()
q.d_(2)
for(p=0;p<18;++p){u=q.ah()
r=q.ah()
o=q.ah()
o=A.bX(new A.k(30+u*390,96+r*250),8+q.ah()*14,30+o*60)
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.025).gp(0)
a0.c3(o,r)}u=A.L()
u.r=K.ak8.gp(0)
a0.aG(new A.a1(30,354,420,362),u)
u=A.L()
u.r=B.aQ.gp(0)
a0.aG(D.fpv,u)
u=A.L()
u.r=B.bO.gp(0)
a0.aG(D.fpz,u)
u=A.bv(D.fpp,B.h8)
r=A.L()
r.r=D.a_p.gp(0)
a0.ap(u,r)
n=B.h.D((d-e.ax)/0.7,0,1)
if(e.Q){u=e.gqL().gbn0(0)
m=A.h9(f,B.cM,f,7,f,A.cY(f,f,f,f,f,f,f,f,f,D.fVt,u+(t?"|":"")),B.a8,B.cg,f,B.e4,B.ci)
m.nJ(346)
J.bq(v.save())
u=A.hA(D.aaF)
r=$.l8()
v.clipRect(u,r[1],!0)
u=n<1
if(u&&e.w.length>e.x)v.clipRect(A.hA(new A.a1(30+390*n,96,420,346)),r[1],!0)
m.a2(a0,new A.k(52,118))
v.restore()
if(n>0&&u){u=30+390*n-20
r=126+40*Math.sin(n*9)
r=A.bv(new A.a1(u,r,u+40,r+90),B.fQ)
u=A.L()
u.r=D.byw.gp(0)
a0.ap(r,u)}}else{m=A.h9(f,B.cM,f,f,f,D.fFJ,B.K,B.cg,f,B.e4,B.ci)
m.nJ(340)
m.a2(a0,new A.k(55,176))}if(t)for(u=d*1.2,r=d*3,p=0;p<8;++p){l=B.h.F(u+p/8,1)
o=B.n.F(e.gqL().d*9,310)
k=Math.sin(p+r)
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=B.c.j(0.7*(1-l)).gp(0)
a0.O(new A.k(70+o+k*6,166+l*70),1.6,j)}u=e.gho(0).gA1()
i=(u==null?f:u.c)===D.oC?1:0
h=d<e.ay
g=A.a([new A.y(470,new C.f7w(d,a0,i,t,h,D.eAv)),new A.y(520,new C.f7x(a0,d,t)),new A.y(575,new C.f7y(a0,d,t)),new A.y(585,new C.f7z(this,a0,d,t)),new A.y(615,new C.f7A(this,t,a0,d,h))],x.E)
B.d.b_(g,new C.f7B())
for(s=0;s<5;++s)g[s].b.$0()
v.restore()},
cck(d,e){var w,v,u,t,s,r,q,p=$.T(),o=A.a([],x.v),n=new A.aG(p.r,B.ai,null,null,o)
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
C.amP.prototype={
S(){return new C.amQ(new C.an0(),A.S(x.S,x.i),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amQ.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hJf(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gj7(){var w=this.z
return w===$?this.z=this.Gj(0):w},
gaMj(){var w,v,u,t,s=this,r=s.Q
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
u.d_(this.a.e+d*7)
B.d.eG(s,u)
if(w>1){u=A.a([],x.t)
for(v=0;v<w;++v)u.push(s[v]===v?1:0)
u=B.d.eJ(u,new C.bTb())===w}else u=!1
if(u){t=s[0]
s[0]=s[1]
s[1]=t}return s},
a1(){this.a3()
this.as7()},
t(){var w,v=this
v.e.t()
w=v.MG$
w===$&&A.d()
w.t()
w=v.qr$
w.W$=$.aA()
w.V$=0
v.bwF()},
arB(d){var w,v,u,t,s,r=this,q=r.gj7().length
for(w=d*9,v=0;v<q;++v){u=r.z
t=B.d.cd(u===$?r.z=r.Gj(0):u,v)
s=r.gaMj()
s[v]=s[v]+(450*(t+0.5)/q-r.gaMj()[v])*Math.min(1,w)}},
d1T(d){var w,v=this
if(v.at||v.ay||d<0||d>=v.gj7().length)return
w=v.y
if(w===-1){v.l(new C.bTm(v,d))
return}if(w===d){v.l(new C.bTn(v))
return}v.l(new C.bTo(v,B.d.cd(v.gj7(),v.y),d,B.d.cd(v.gj7(),d)))},
cMI(d){var w,v,u,t,s=this
if(s.at||s.ay)return
w=A.a([],x.f7)
v=0
for(;;){u=s.z
if(!(v<(u===$?s.z=s.Gj(0):u).length))break
t=s.gkV()[s.f]
u=s.z
w.push(t.e[(u===$?s.z=s.Gj(0):u)[v]]===v);++v}s.l(new C.bTh(s,B.d.cD(w,new C.bTi())))},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.f
q=t.gkV().length
w=r+1>=q?3:4
break
case 3:r=t.r
q=r===q?15:0
s=r*10+q
t.l(new C.bTj(t,s))
w=5
return A.b(C.BZ(t.a.d,s),$async$kO)
case 5:t.x=f
q=t.a
w=6
return A.b(C.C_(q.d,q.c.a,"lineup",t.r*10),$async$kO)
case 6:t.ch=f
if(t.c!=null)t.l(new C.bTk())
w=1
break
case 4:t.l(new C.bTl(t))
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.ay){w=A.at(A.c(""+l.r+" of "+l.gkV().length+" lines right",k,k,k,k,k,k,B.rv,k,k,k),k,k,k)
v=l.w
u=l.x
if(u===0)u=v
return new C.tO("Line Up",A.cj(A.a([D.agy,w,B.aO,new C.II(v,u,l.ch,k),B.aO,A.at(C.uy("Back to the games",new C.bTd(d),B.cU,B.jz,D.fA),k,k,k)],x.p),k,k,B.ag,k,k,B.ah,!1),B.f9,k)}w=A.a([],x.t)
for(t=0;v=l.gkV(),t<v[l.f].d.length;++t)w.push(t)
B.d.b_(w,new C.bTe(l))
u=A.bT(0,A.ch(new C.bTf(l)),0,0,0)
s=l.f
r=A.c("Round "+(s+1)+" of "+v.length,k,k,k,k,k,k,D.aYy,k,k,k)
s=v[s]
q=x.p
s=A.ao(k,A.x(A.a([r,A.c(s.a,k,k,k,k,k,k,D.fO2,B.K,k,k),A.c(s.b,k,k,k,k,k,k,D.fQi,B.K,k,k)],q),B.m,k,B.e,B.j,0,B.p),k,k,12,12,4,k)
r=A.a([],q)
if(l.at){p=B.w.j(0.7)
o=A.p(16)
n=l.ax
m=A.M(n?D.lA:G.np,B.r,2)
r.push(A.r(k,A.c(n?"Yes! That is the right line. The whole village cheers.":"Not quite. The right line is: "+new A.O(w,new C.bTg(l),x.cM).aJ(0,", then ")+".",k,k,k,k,k,k,D.fSl,k,k,k),B.f,k,k,new A.q(p,k,m,o,k,k,B.o),k,k,k,B.d7,B.bg,k,k,1/0))}if(!l.at)r.push(C.uy("That is my line!",l.gcMH(l),B.cU,B.fW,D.fA))
else{w=l.f+1>=v.length?"See my result":"Next family"
r.push(C.uy(w,l.gqE(l),B.cU,B.jh,D.fA))}return new C.tO("Line Up",new A.an(B.a0,k,B.ac,B.t,A.a([u,s,A.ao(12,A.x(r,B.m,k,B.e,B.O,0,B.p),k,k,12,12,k,k)],q),k),B.f9,k)}}
C.bkk.prototype={
a2(c7,c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=this.b,c6=c5.qr$.a
c7.xH(c5.e.Nd(c8))
w=C.hfM(c8)
v=c7.c
J.bq(v.save())
v.translate(w.a,w.b)
c7.bS(0,w.c)
u=c5.gj7().length
t=$.T().r
s=x.v
r=new A.aG(t,B.ai,c4,c4,A.a([],s))
r.E(new A.b0(10,470))
r.E(new A.cs(225,500,440,470))
q=A.L()
q.r=D.a_p.gp(0)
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
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=[B.cU,G.np,D.lA,B.aI][B.n.F(p,4)].gp(0)
c7.ae(k,m)}this.b1X(c7,"OLDEST",D.eBs,B.cU)
this.b1X(c7,"YOUNGEST",D.eAW,B.be)
t=A.bv(D.fpj,B.fQ)
s=A.L()
s.r=D.Gs.gp(0)
c7.ap(t,s)
s=A.bv(D.fpi,B.ip)
t=A.L()
t.r=D.BT.gp(0)
c7.ap(s,t)
i=c6<c5.CW
h=c6<c5.cx
g=u>=5?0.92:1.12
t=A.a([],x.t)
for(f=0;f<u;++f)t.push(f)
B.d.b_(t,new C.dsG())
for(s=t.length,q=440/u-8,m=c6*10,l=!i,k=c5.as,j=c6*9,e=c6*8,d=c6*12,a0=0;a0<t.length;t.length===s||(0,A.H)(t),++a0){f=t[a0]
a1=c5.z
a2=B.d.cd(a1===$?c5.z=c5.Gj(0):a1,f)
o=c5.gaMj()[f]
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
c7.O(new A.k(o,520),54,a9)}a9=D.dpi[B.n.F(b0,6)]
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
else b9=a3?D.eDz:c4
if(b1)c0=new A.k(3+b2*8,-56)
else if(h&&a7)c0=D.aO0
else c0=a3?new A.k(30,-104+Math.sin(e)*5):c4
C.T1(c7,new A.k(o,612),b8,b5,(225-o)/225*0.5,-0.3,b9,c0,D.Kb,a9,b4,0,g,b3,b6,c6,b7)
a8=a8[c5.f].d[f]
c1=new A.j0(new A.f_(a8,c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fLK),B.a8,B.cg,new A.kc(1),"\u2026",c4,1,c4,B.ci,c4,B.cM)
c1.nJ(q)
c2=A.bv(A.bX(new A.k(o,650),24,c1.b.c+16),B.fQ)
$.T()
a8=new A.ar(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=B.ix
else a9=a7?B.t1:D.qC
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
c3=new A.j0(new A.f_(""+(a2+1),c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fM3),B.a8,B.cg,new A.kc(1),c4,c4,c4,c4,B.ci,c4,B.cM)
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
b1X(d,e,f,g){var w,v,u=null,t=A.h9(u,B.cM,u,u,u,A.cY(u,u,u,u,u,u,u,u,u,A.n(u,u,g,u,u,u,u,u,u,u,u,13,u,u,B.u,u,u,!0,u,2,u,u,u,K.DP,u,u),e),B.a8,B.cg,u,B.e4,B.ci)
t.f3()
w=t.b
v=w.c
w=w.a.c
t.a2(d,f.av(0,new A.k(v/2,w.gb2(w)/2)))},
aH(d){return!1}}
C.a2K.prototype={
a8(){return"_Trip."+this.b}}
C.amL.prototype={
S(){return new C.amM(D.Yf,new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amM.prototype={
gEf(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bF3(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.No(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqL(){var w=this.f
return w===$?this.f=new C.aLu(new C.bSY(this)):w},
gUt(){var w=this.gho(0)
return w.gA1()==null?"Grandma":B.a.i(w.gA1().b)},
a1(){this.a3()
this.as7()},
t(){var w,v=this
v.gqL().t()
w=v.MG$
w===$&&A.d()
w.t()
w=v.qr$
w.W$=$.aA()
w.V$=0
v.bwE()},
arB(d){var w,v,u,t=this
if(t.r!==D.aen)return
w=B.dN.az(0,B.h.D((t.cy+=d)/t.db,0,1))
v=t.cx
t.CW=v+520*w
if(t.cy>=t.db){t.CW=v+520
v=t.w
u=t.gEf()
if(v+1>=u.length){t.r=D.aeo
t.Xs()}else{++t.w
t.ay=!1
t.r=D.Yg
t.gqL().Wz(u[t.w].a)}if(t.c!=null)t.l(new C.bSW())}},
Xs(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$Xs=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.gqL().Wz("Karibu! Welcome home, my child. You answered every stop, and the whole family is proud of you. Come, sit, the food is ready.")
t=u.x
s=u.gEf().length
r=C.bHc(t,u.z,s)
u.as=r
w=2
return A.b(C.BZ(u.a.d,r),$async$Xs)
case 2:u.at=e
s=u.a
w=3
return A.b(C.C_(s.d,s.c.a,"journey",u.x*10),$async$Xs)
case 3:u.ch=e
if(u.c!=null)u.l(new C.bSQ())
return A.h(null,v)}})
return A.i($async$Xs,v)},
brS(){this.aV3()},
aV3(){var w=this
w.cx=w.CW
w.cy=0
w.db=w.ay?3.4:2.6
w.r=D.aen
if(w.c!=null)w.l(new C.bSR())},
LS(d){var w,v,u,t,s=this
if(s.r!==D.Yg)return
w=s.gEf()
v=d===w[s.w].c
if(v){++s.x
u=++s.y
s.z=Math.max(s.z,u)}else{s.y=0
s.ay=!0}s.l(new C.bSV(s,d,v))
u=s.gqL()
t=s.w
u.Wz(v?"Hongera! "+w[t].d+" Beep beep, off you go!":"Pole, the tyre is flat! Listen: "+w[t].d+" We will limp on slowly.")},
cRY(){if(this.r!==D.Br)return
this.aV3()},
C(d){var w,v,u,t=this,s=null,r=A.bT(0,new A.dS(A.b4(s,s,s,new C.bjK(t,t.qr$),B.aw),s),0,0,0),q=x.p,p=A.a([],q)
for(w=0;w<=t.gEf().length;++w){v=t.w
if(w<v||t.r===D.aeo)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(new A.bz(1,B.b8,A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,B.wT,s,s,s,s),s))}p.push(B.b9)
p.push(D.h4T)
return new C.tO("Safari Journey",new A.an(B.a0,s,B.ac,B.t,A.a([r,A.ao(s,A.B(p,B.m,s,B.e,B.j,0,s,s),s,s,12,12,2,s),A.ao(10,t.cma(),s,s,10,10,s,s)],q),s),B.f9,s)},
cma(){var w,v,u,t,s,r,q,p,o=this,n=null,m=new C.bSU(o),l=D.qC.j(0.96),k=A.p(22),j=A.M(B.cU,B.r,3)
switch(o.r.a){case 0:w=A.x(A.a([A.c("A long drive to the village of Elder "+o.gUt()+". At every stop a villager asks you something about the family. Answer well and the bus flies. Get it wrong and a tyre goes flat!",n,n,n,n,n,n,D.aYw,B.K,n,n),B.Y,C.uy("Start the journey",o.gbrR(),B.cU,D.bTb,D.fA)],x.p),B.m,n,B.e,B.O,0,B.p)
break
case 3:w=D.bfr
break
case 1:w=o.w
v=o.gEf()
w=m.$1("Stop "+(w+1)+" of "+v.length+" \xb7 a villager asks")
u=x.p
t=A.a([],u)
for(s=0;r=v[o.w].b,s<r.length;++s){q=new A.aL(14,14)
p=new A.az(D.lz,2.5,B.r,-1)
t.push(A.ay(n,A.r(n,A.c(r[s],n,n,n,n,n,n,D.aXP,B.K,n,n),B.f,n,D.afN,new A.q(D.alh,n,new A.bD(p,p,p,p),new A.bb(q,q,q,q),n,n,B.o),n,n,n,n,B.wP,n,n,n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.bSS(o,s),n,n,n,n,n,n,!1,B.a3))}w=A.x(A.a([w,B.Q,A.bY(B.bE,t,B.bp,n,8,8)],u),B.B,n,B.e,B.O,0,B.p)
break
case 2:w=m.$1(o.ax?"The villager cheers":"A flat tyre!")
v=o.w+1>=o.gEf().length?"Drive home":"Drive on"
v=A.x(A.a([w,B.Q,new A.bJ(B.a9,n,n,C.uy(v,o.gcRX(),B.cU,B.jh,D.fA),n)],x.p),B.B,n,B.e,B.O,0,B.p)
w=v
break
case 4:w=A.a([m.$1("Elder "+o.gUt()),B.Q,A.c(""+o.x+" of "+o.gEf().length+" right  \xb7  +"+o.as+" \u2b50",n,n,n,n,n,n,D.aY8,n,n,n)],x.p)
v=o.at
if(v>0){v=C.aRw(v)
u=C.aRw(o.at)
t=o.at
r=o.ch?" \xb7 \ud83c\udfc6 new record!":""
w.push(A.c(v.b+" "+u.a+" \xb7 "+t+" stars"+r,n,n,n,n,n,n,D.acF,n,n,n))}w.push(B.Q)
w.push(A.at(C.uy("Back to the games",new C.bST(o),B.cU,B.jz,D.fA),n,n,n))
w=A.x(w,B.B,n,B.e,B.O,0,B.p)
break
default:w=n}return A.r(n,w,B.f,n,n,new A.q(l,n,j,k,D.aF2,n,B.o),n,n,n,n,B.bg,n,n,n)}}
C.bjK.prototype={
a2(d3,d4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=this.b,c5=c4.qr$.a,c6=d4.a,c7=d4.b,c8=c4.CW,c9=c4.gEf(),d0=B.h.D(c8/(520*(c9.length+1)),0,1),d1=c4.r===D.aen,d2=c7*0.5
c8=A.ap(D.bkf,D.buN,d0)
c8.toString
w=A.ap(D.ZA,G.aiV,d0)
w.toString
v=A.ap(B.up,D.btb,d0)
v.toString
$.T()
u=A.L()
t=x.O
u.san(A.jL(B.J,new A.k(0,d2),A.a([c8,w,v],t),G.a5g,B.x,c3))
d3.aG(new A.a1(0,0,0+c6,0+c7),u)
s=new A.k(c6*(0.15+0.7*d0),d2*(0.28+0.45*d0*d0))
u=A.L()
u.san(A.wn(s,60,A.a([D.btA,B.L],t),c3,B.x,c3,c3,0))
d3.O(s,60,u)
u=A.L()
u.r=B.Ge.gp(0)
d3.O(s,22,u)
for(c8=c5*4,w=c6+240,v=c7*0.06,r=0;r<5;++r){q=B.h.F(r*190-c4.CW*0.06-c8,w)-120
p=v+B.n.F(r,3)*22
for(o=0;o<4;++o){n=D.dG9[o]
$.T()
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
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
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=A.ap(l===0?D.biP:D.bxU,D.bnP,w).gp(0)
d3.ae(i,k)}for(w=d2+2,r=0;r<8;++r)this.ccl(d3,new A.k(B.h.F(B.h.F(r*300-c4.CW*0.5,2400)+2400,2400)-150,w),(r&1)===0,d0)
$.T()
w=A.L()
v=A.ap(D.akp,D.GG,d0)
v.toString
w.san(A.jL(new A.k(0,d2),new A.k(0,c7),A.a([v,D.btC],t),c3,B.x,c3))
d3.aG(new A.a1(0,d2,c6,c7),w)
a0=c7*0.56
a1=c7*0.66
w=A.L()
w.r=D.bn6.gp(0)
d3.aG(new A.a1(0,a0,c6,a1),w)
w=A.L()
w.r=D.bxw.gp(0)
d3.aG(new A.a1(0,a0-3,c6,a0),w)
for(q=-B.h.F(c4.CW,70),w=(a0+a1)/2-2,v=w+4;q<c6;q+=70){u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=K.Nv.gp(0)
d3.aG(new A.a1(q,w,q+36,v),u)}for(w=a0-6,v=w-36,u=v+36,t=w-34,k=c6*0.62,j=c6+160,h=c5*3,g=c5*6,f=w+40,e=w-20,d=e+20,a2=w-56,a3=a2+56,a4=w-66,a5=a4+20,a6=w-72,r=0;a7=c9.length,r<=a7;r=a8){a8=r+1
q=k+a8*520-c4.CW
if(q<-160||q>j)continue
a7=r===a7
a9=q+40
b0=a9-26
b1=$.T()
b2=new A.ar(B.U,B.T,B.W,B.X,B.V)
b2.r=D.bit.gp(0)
d3.aG(new A.a1(b0,v,b0+52,u),b2)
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
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.bvC.gp(0)
d3.ae(b1,b0)
b0=a9-6
b1=new A.ar(B.U,B.T,B.W,B.X,B.V)
b1.r=D.fA.gp(0)
d3.aG(new A.a1(b0,e,b0+12,d),b1)
b4=q-36
b1=b4-2
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.Gs.gp(0)
d3.aG(new A.a1(b1,a2,b1+4,a3),b0)
b0=b4-30
b5=A.bv(new A.a1(b0,a4,b0+60,a5),B.ka)
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.bz1.gp(0)
d3.ap(b5,b0)
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.BT.gp(0)
b0.b=B.ab
b0.c=2
d3.ap(b5,b0)
b6=a7?"HOME":"STOP "+a8
b7=new A.j0(new A.f_(b6,c3,c3,B.d5,c3,c3,c3,c3,c3,c3,D.fKd),B.a8,B.cg,new A.kc(1),c3,c3,c3,c3,B.ci,c3,B.cM)
b7.f3()
b0=b7.b
b1=b0.c
b0=b0.a.c
b7.a2(d3,new A.k(b4-b1/2,a2-b0.gb2(b0)/2))
if(a7)b8=c4.r===D.aeo
else if(r===c4.w){b0=c4.r
b0=b0===D.Yg||b0===D.Br
b8=b0}else b8=!1
if(a7){b0=c4.gho(0).gA1()
b9=(b0==null?c3:b0.c)===D.oC?1:0}else b9=[0,3,6,7,2,1,4,5][B.n.F(r,8)]
b0=c4.gqL()
c0=b0.d<b0.c.length&&b8
c1=b8&&c4.r===D.Br
b0=c0?C.hFw(c5,r):0
if(c1)b1=c4.ax?1:-0.3
else b1=a7&&b8?1:0.4
b2=b8&&c4.r===D.Yg?0.4:0
b3=c1&&c4.ax?0.5:0
if(a7&&b8)a7=new A.k(40,-110+Math.sin(g)*10)
else a7=c0?new A.k(44+Math.sin(h)*8,-66+Math.sin(c8)*10):c3
C.T1(d3,new A.k(q+4,f),0,b2,-0.8,-0.2,c3,a7,new A.k(q-200,w),b9,b0,0,0.85,b1,b3,c5+r,-0.3)}c9=c6*0.28
this.bIE(d3,new A.k(c9,a1-6),c5,d1,d4)
if(d1)for(w=c5*1.6,v=c9-90,u=a1-10,r=0;r<7;++r){c2=B.h.F(w+r/7,1)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bwY.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v-c2*70,u-c2*18),6+c2*16,t)}if(c4.ay&&c4.r!==D.Yf)for(w=c5*1.2,v=c9+62,u=a1-40,r=0;r<5;++r){c2=B.h.F(w+r/5,1)
t=Math.sin(r+c8)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v+t*5,u-c2*50),4+c2*10,m)}if(c4.r===D.Br&&c4.ax){b7=A.h9(c3,B.cM,c3,c3,c3,A.cY(c3,c3,c3,c3,c3,c3,c3,c3,c3,A.n(c3,c3,B.cU,c3,c3,c3,c3,c3,c3,c3,c3,24,c3,c3,B.u,c3,c3,!0,c3,c3,c3,c3,c3,Aa.J6,c3,c3),"BEEP BEEP!"),B.a8,B.cg,c3,B.e4,B.ci)
b7.f3()
b7.a2(d3,new A.k(c9-b7.b.c/2+40,a0-96-Math.abs(Math.sin(c5*9))*6))}},
ccl(d,e,f,g){var w,v,u,t,s,r,q,p,o=A.ap(D.bt5,D.bmr,g)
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
t=A.L()
t.r=D.a_W.gp(0)
d.ae(w,t)
for(w=v+0,t=u+-54,s=u+-72,u+=-76,r=0;r<4;++r){q=D.d3M[r]
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=D.a_W.gp(0)
p.c=4
p.d=B.bF
d.ag(new A.k(w,t),new A.k(v+q*24,s),p)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=o.gp(0)
d.O(new A.k(v+q*26,u),10,p)}}else{w=e.X(0,D.eDw)
$.T()
v=A.L()
v.r=D.biv.gp(0)
v.c=4
d.ag(e,w,v)
v=A.bX(e.X(0,D.eDx),16,60)
w=A.L()
w.r=o.gp(0)
d.c3(v,w)}},
bIE(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5?Math.sin(a4*22)*1.6:Math.sin(a4*2)*0.4,d=this.b,a0=d.ay&&d.r!==D.Yf?0.045:0,a1=a2.c
J.bq(a1.save())
a1.translate(a3.a,a3.b+e)
a2.jL(0,a0)
for(w=0;w<2;++w){v=D.dxG[w]
u=d.ay&&d.r!==D.Yf&&v>0
J.bq(a1.save())
a1.translate(v,-4+(u?4:0))
t=u?15:18
$.T()
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.bxM.gp(0)
a2.O(B.J,t,s)
a1.rotate(d.CW/18*180/3.141592653589793,0,0)
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.bpU.gp(0)
a2.O(B.J,9,s)
for(r=0;r<4;++r){t=r*3.141592653589793/2
s=Math.cos(t)
t=Math.sin(t)
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.br.gp(0)
q.c=2
a2.ag(B.J,new A.k(s*9,t*9),q)}a1.restore()}p=A.rd(D.fpI,B.fQ,B.fQ,B.hU,B.hD)
$.T()
t=A.L()
t.san(A.jL(D.ezB,B.a9y,D.dmF,G.a5g,B.x,f))
a2.ap(p,t)
for(o=0;o<20;++o){t=-100+o*10
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.dg9[B.n.F(o,4)].gp(0)
a2.aG(new A.a1(t,-26,t+10,-19),s)}n=d.r===D.Br&&d.ax
m=[2,3,4,5]
for(t=a4*10,o=0;o<4;++o){s=-88+o*38
q=s+32
l=new A.a1(s,-66,q,-36)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(l,B.oZ)),$.my(),!0)
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=D.ZA.gp(0)
a2.aG(l,k)
k=m[o]
j=n?1:0.35
i=n?0.5:0
h=d.ay&&d.r===D.Br?1:0
g=n?Math.max(0,Math.sin(t+o))*6:0
C.T1(a2,new A.k(s+(q-s)/2,-10),g,h,0.5,-0.2,f,f,D.aNS,k,i,0,0.4,j,0,a4,0)
a1.restore()
j=A.bv(l,B.oZ)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=D.alj.gp(0)
i.b=B.ab
i.c=2
a2.ap(j,i)}d=A.bv(D.Vy,B.oZ)
t=A.L()
t.r=D.ZA.gp(0)
a2.ap(d,t)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(D.Vy,B.oZ)),$.my(),!0)
C.T1(a2,new A.k(D.Vy.gbA().a,-10),0,0,0.7,-0.1,f,f,D.aNS,6,0,0,0.4,0.5,0,a4,0)
a1.restore()
t=A.bv(D.Vy,B.oZ)
d=A.L()
d.r=D.alj.gp(0)
d.b=B.ab
d.c=2
a2.ap(t,d)
d=A.L()
d.r=Ac.O7.gp(0)
a2.O(D.eBI,4,d)
d=A.L()
d.r=D.Gs.gp(0)
a2.aG(D.fqP,d)
for(w=0;w<3;++w){v=D.dxI[w]
d=A.bv(new A.a1(v,-96,v+28,-79),B.ka)
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.GG.gp(0)
a2.ap(d,t)}a1.restore()},
aH(d){return!1}}
C.aCj.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhi.prototype={}
C.aCl.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhj.prototype={}
C.aCm.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.bhk.prototype={}
C.a7f.prototype={
C(d){var w=null
return new A.a6(1/0,this.c,A.b4(w,w,w,new C.bjR(w),B.aw),w)}}
C.bjR.prototype={
a2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a0.b,e=f*1.1
for(w=a0.a,v=e+0.5,u=0+f,t=e*0.15,s=f/2,r=e/2,q=f*0.8,p=e*0.85,o=x.v,f*=0.2,n=0,m=0;m<w;m+=e){l=D.dvw[B.n.F(n,6)]
k=$.T()
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=l.gp(0)
d.aG(new A.a1(m,0,m+v,u),j)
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
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=B.c.j(0.85).gp(0)
d.ae(i,k)}++n}},
aH(d){return!1}}
C.tO.prototype={
C(d){var w=null,v=x.p,u=A.a([A.aK(w,w,w,w,Af.a4G,w,w,w,new C.bSP(d),w,w,w,w,w,w),A.E(A.c(this.c,w,1,B.a2,w,w,w,D.fHv,w,w,w),1)],v)
B.d.u(u,this.e)
return A.cc(w,D.Zl,A.r(w,A.bo(!0,A.x(A.a([D.c7B,new A.C(D.bJY,A.B(u,B.m,w,B.e,B.j,0,w,w),w),A.E(this.d,1)],v),B.m,w,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),B.f,w,w,D.baM,w,w,w,w,w,w,w,w),w,!1,!1,w,w)}}
C.II.prototype={
C(d){var w=null,v=this.d,u=C.aRw(v),t=C.io1(v),s=B.c.j(0.08),r=A.p(18),q=A.M(B.cU.j(0.6),B.r,1.5),p=A.a([A.c("+"+this.c+" \u2b50 Family Stars",w,w,w,w,w,w,D.fK_,w,w,w)],x.p)
if(this.e)p.push(D.eG3)
p.push(B.ak)
p.push(A.c(u.b+" "+u.a+"  \xb7  "+v+" stars",w,w,w,w,w,w,B.h9,w,w,w))
if(t!=null)p.push(new A.C(B.qR,A.c(""+(t.c-v)+" more stars for "+t.b+" "+t.a,w,w,w,w,w,w,B.B4,w,w,w),w))
return A.r(w,A.x(p,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(s,w,q,r,w,w,B.o),w,w,w,w,B.bH,w,w,w)}}
C.WN.prototype={
S(){return new C.bmB(A.S(x.N,x.S),B.n.F(Date.now(),1e5))},
cYP(d){return this.f.$1(d)},
ge4(){return this.d}}
C.bmB.prototype={
gTs(){var w=this.d
return w===$?this.d=this.a.c:w},
a1(){this.a3()
this.Qd()},
Qd(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$Qd=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.bTA(u.a.d),$async$Qd)
case 2:n=e
t=u.f,s=0
case 3:if(!(s<8)){w=5
break}r=D.dky[s]
q=u.a
p=q.d
o=u.d
m=t
l=r
w=6
return A.b(C.bTz(p,(o===$?u.d=q.c:o).a,r),$async$Qd)
case 6:m.n(0,l,e)
case 4:++s
w=3
break
case 5:if(u.c!=null)u.l(new C.e15(u,n))
return A.h(null,v)}})
return A.i($async$Qd,v)},
uW(d){return this.cp6(d)},
cp6(d){var w=0,v=A.j(x.H),u=this,t
var $async$uW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.a8(t,!1).cg(A.ek(new C.e16(d),!1,null,x.H)),$async$uW)
case 2:u.r=B.n.F(Date.now(),1e5)
if(u.c!=null)u.Qd()
return A.h(null,v)}})
return A.i($async$uW,v)},
gb77(){var w,v,u,t=C.No(this.gTs()),s=A.a([],x.s)
for(w=t.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)s.push(B.a.i(w[u].b))
return s},
a3g(d){return this.cwh(d)},
cwh(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a3g=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=A.a([],x.Y)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.H)(d),++s)r.push(d[s].aj())
w=2
return A.b(u.a.cYP(r),$async$a3g)
case 2:if(u.c!=null)u.l(new C.e17(u,r))
return A.h(null,v)}})
return A.i($async$a3g,v)},
Pw(d){return this.bRp(d)},
bRp(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Pw=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=C.hie(t.gTs())
if(d==null){s=Date.now()
r=A.a([],x.b)
q=new C.N6("g"+s,"",r)}else q=d
s=t.c
s.toString
r=x.fH
w=3
return A.b(A.a8(s,!1).cg(A.ek(new C.e13(q),!1,null,r)),$async$Pw)
case 3:p=f
if(p==null){w=1
break}s=A.a([],x.c)
for(o=j.length,n=p.a,m=0;m<j.length;j.length===o||(0,A.H)(j),++m){l=j[m]
if(l.a!==n)s.push(l)}k=B.d.bp(j,new C.e14(p))
o=s.length
B.d.cf(s,k<0?o:Math.min(k,o),p)
w=4
return A.b(t.a3g(A.cF(s,0,A.ds(2,"count",x.S),r).d1(0)),$async$Pw)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pw,v)},
Yn(d,e){return this.bP_(0,e)},
bP_(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o
var $async$Yn=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=u.c
o.toString
w=4
return A.b(A.cp(null,null,!0,null,new C.e12(e),o,null,!0,!0,x.y),$async$Yn)
case 4:w=g===!0?2:3
break
case 2:o=A.a([],x.c)
for(t=C.hie(u.gTs()),s=t.length,r=e.a,q=0;q<t.length;t.length===s||(0,A.H)(t),++q){p=t[q]
if(p.a!==r)o.push(p)}w=5
return A.b(u.a3g(o),$async$Yn)
case 5:case 3:return A.h(null,v)}})
return A.i($async$Yn,v)},
aaT(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=h==null,n=o?new C.e1_(this,j):h
o=o?0.55:1
w=A.ap(g,B.w,0.45)
w.toString
w=A.a([g,w],x.O)
v=A.p(20)
u=A.M(B.aY,B.r,1)
t=A.a([new A.ad(0,B.I,g.j(0.35),B.cH,12)],x.V)
s=x.p
r=A.a([A.c(d,p,p,p,p,p,p,B.Wo,p,p,p),B.b6],s)
q=A.p(10)
r.push(A.r(p,A.c(i,p,p,p,p,p,p,D.fIl,p,p,p),B.f,p,p,new A.q(B.hL,p,p,q,p,p,B.o),p,p,p,p,B.CR,p,p,p))
return A.ay(p,A.d1(A.r(p,A.x(A.a([A.B(r,B.m,p,B.e,B.j,0,p,p),B.b6,A.c(e,p,2,p,p,p,p,D.fQa,p,p,p),B.cT,A.c(f,p,3,B.a2,p,p,p,D.fJ7,p,p,p)],s),B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(p,p,u,v,t,new A.ab(B.aC,B.aH,B.x,w,p,p),B.o),p,p,p,p,B.Hf,p,p,p),o),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,!1,B.a3)},
XR(d,e,f,g,h,i){return this.aaT(d,e,f,g,h,i,null)},
C(a2){var w,v,u,t,s=this,r=null,q=C.No(s.gTs()),p=s.gTs(),o=C.aRw(s.e),n=C.hie(p),m=s.a.e&&J.aa(p.z)<2,l=new C.e18(s),k=C.hJf(p,1).length,j=C.hJp(p,1).length,i=C.hKk(p,1).length,h=B.c.j(0.07),g=A.p(20),f=A.M(B.cU.j(0.5),B.r,1),e=A.c(o.b,r,r,r,r,r,r,I.acq,r,r,r),d=A.c(o.a,r,r,r,r,r,r,D.fNF,r,r,r),a0=q.b.length,a1=x.p
g=A.r(r,A.B(A.a([e,B.bc,A.E(A.x(A.a([d,A.c(a0>=3?"The games are made from the "+a0+" people in this tree.":"Add at least 3 people to the tree for games about your own family. Until then the elders teach culture.",r,r,r,r,r,r,B.WH,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),1),A.x(A.a([A.c(""+s.e,r,r,r,r,r,r,B.rv,r,r,r),D.haP],a1),B.m,r,B.e,B.j,0,B.p)],a1),B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(h,r,f,g,r,r,B.o),r,r,r,r,B.bH,r,r,r)
f=s.XR("\ud83c\udfaf","Family Kahoot","Race the clock. Answer fast, keep a streak, climb the podium against your family.",B.ax,new C.e19(s,p),l.$1("kahoot"))
h=s.XR("\ud83d\udd25","Fireside Stories","Sit by the fire in the village. The elder teaches, the children answer.",D.lz,new C.e1a(s,p),l.$1("fire"))
a0=s.XR("\ud83e\uddfa","Calabash Catch","Gourds with the answers fall from the baobab. Slide the basket under the right one!",B.uB,new C.e1b(s,p),l.$1("catch"))
j=j!==0?new C.e1e(s,p):r
j=s.aaT("\ud83c\udf31","Plant the Tree","Drag the children onto the branches under their parent and watch the tree grow.",B.hZ,j,l.$1("plant"),"Add a parent with two children, and one more person.")
i=i!==0?new C.e1f(s,p):r
i=s.aaT("\ud83c\udfad","Who Am I?","A shadow turns into a face as the clues come. Who is hiding in it?",B.m0,i,l.$1("who"),"Add at least 3 people with some facts about them (parents, jobs, birthplaces).")
e=s.XR("\ud83d\ude8c","Safari Journey","Ride a bus across the savanna to the elder village. A villager asks a question at every stop. A wrong answer is a flat tyre!",B.eB,new C.e1g(s,p),l.$1("journey"))
k=k!==0?new C.e1h(s,p):r
k=A.a([g,B.aO,D.heK,B.Q,A.le(0.98,A.a([f,h,a0,j,i,e,s.aaT("\ud83c\udf33","Line Up","The family stands under the baobab. Swap them into a line, oldest to youngest.",B.eQ,k,l.$1("lineup"),"Add a parent with two children, or a family with more than one generation."),s.XR("\ud83c\udfeb","Village School","Sit with the children while the elder writes the questions on the chalkboard. A real test with a report card.",B.df,new C.e1i(s,p),l.$1("school"))],a1),2,12,12,r,B.eg,!0),B.dr,A.B(A.a([D.bLK,A.c(""+n.length+" of 2",r,r,r,r,r,r,D.fIq,r,r,r)],a1),B.m,r,B.e,B.j,0,r,r),B.Q],a1)
for(j=n.length,w=0;i=n.length,w<i;n.length===j||(0,A.H)(n),++w){v=n[w]
i=B.c.j(0.07)
h=new A.aL(18,18)
u=new A.az(B.aY,1,B.r,-1)
g=B.a.i(v.b)
g=A.a([D.fWV,B.bc,new A.bz(1,B.b8,A.x(A.a([A.c(g.length===0?"Untitled game":g,r,1,B.a2,r,r,r,B.hs,r,r,r),A.c(""+v.gaq4(0).length+" questions \xb7 Kahoot style",r,r,r,r,r,r,B.B4,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),r)],a1)
if(v.gaq4(0).length>=2){f=D.lA.j(0.2)
t=new A.az(D.lA,1,B.r,-1)
g.push(A.ay(r,A.r(r,A.W(B.fO,D.lA,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1j(s,v,p),r,r,r,r,r,r,!1,B.a3))}if(s.a.e){f=B.cU.j(0.2)
t=new A.az(B.cU,1,B.r,-1)
f=A.ay(r,A.r(r,A.W(B.j3,B.cU,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1k(s,v),r,r,r,r,r,r,!1,B.a3)
e=B.iE.j(0.2)
t=new A.az(B.iE,1,B.r,-1)
B.d.u(g,A.a([B.b9,f,B.b9,A.ay(r,A.r(r,A.W(B.ey,B.iE,r,r,r,20),B.f,r,r,new A.q(e,r,new A.bD(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1l(s,v),r,r,r,r,r,r,!1,B.a3)],a1))}k.push(A.r(r,new A.c1(B.aK,B.e,B.j,B.m,r,B.p,r,0,g,r),B.f,r,r,new A.q(i,r,new A.bD(u,u,u,u),new A.bb(h,h,h,h),r,r,B.o),r,r,r,B.d7,B.bg,r,r,r))}if(s.a.e){j=m?new C.e1c(s):new C.e1d(a2)
i=A.p(18)
h=A.M(m?B.cU:B.aY,B.r,2)
g=m?B.cU.j(0.12):B.dq
f=m?"\uff0b Make your own game  ("+(2-n.length)+" left)":"Both games are made"
k.push(A.ay(r,A.r(r,A.at(A.c(f,r,r,r,r,r,r,A.n(r,r,m?B.cU:B.aF,r,r,r,r,r,r,r,r,15,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),r,r,r),B.f,r,r,new A.q(g,r,h,i,r,r,B.o),r,r,r,r,B.a1a,r,r,r),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,j,r,r,r,r,r,r,!1,B.a3))}else if(i===0)k.push(D.hfB)
k.push(B.ay)
k.push(D.auA)
return new C.tO("Family Games \xb7 "+p.b,A.cj(k,r,r,D.bG1,r,r,B.ah,!1),B.f9,r)}}
C.a0B.prototype={
a8(){return"_KPhase."+this.b}}
C.amN.prototype={
S(){return new C.amO(D.b2F)},
gd4(){return this.e}}
C.amO.prototype={
t(){var w=this.at
if(w!=null)w.a5(0)
w=this.ax
if(w!=null)w.a5(0)
this.a4()},
fZ(d){var w,v=this
v.l(new C.bT9(v))
w=v.at
if(w!=null)w.a5(0)
v.at=A.dD(B.fM,new C.bTa(v))},
aQx(){var w=this,v=w.ax
if(v!=null)v.a5(0)
w.l(new C.bT_(w))
v=w.at
if(v!=null)v.a5(0)
w.at=A.dD(B.ff,new C.bT0(w))},
LS(d){var w
if(this.d!==D.adU)return
w=this.at
if(w!=null)w.a5(0)
this.b73(d)},
b73(d){var w,v=this,u={},t=v.a.w[v.e]
u.a=0
if(d===t.c){w=++v.r
v.w=Math.max(v.w,w);++v.x
w=B.h.R(500+500*B.h.D(v.as/t.r,0,1))+100*Math.min(w-1,5)
u.a=w
v.f+=w}else v.r=0
v.l(new C.bT5(u,v,d))
u=v.ax
if(u!=null)u.a5(0)
v.ax=A.cG(B.uI,v.giN(v))},
cLl(d){var w=this
if(w.d!==D.XL)return
if(w.e+1>=w.a.w.length)w.Z6()
else{w.l(new C.bT6(w))
w.aQx()}},
Z6(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$Z6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=u.ax
if(p!=null)p.a5(0)
p=u.x
t=u.a.w.length
s=C.bHc(p,u.w,t)
u.l(new C.bT2(u,s))
w=2
return A.b(C.BZ(u.a.e,s),$async$Z6)
case 2:r=e
t=u.a
w=3
return A.b(C.C_(t.e,t.f,t.r,u.f),$async$Z6)
case 3:q=e
if(u.c!=null)u.l(new C.bT3(u,r,q))
return A.h(null,v)}})
return A.i($async$Z6,v)},
cM8(){var w,v,u,t,s=this,r=s.a,q=new A.e6()
q.d_(r.w.length*31+B.a.gY(r.f))
w=s.a.w.length*900
v=A.a([new A.aY("You",s.f,!0)],x.bd)
r=A.A(s.a.x,x.N)
B.d.eG(r,q)
for(r=A.cF(r,0,A.ds(4,"count",x.S),A.U(r).c),u=r.$ti,r=new A.bN(r,r.gI(0),u.k("bN<ak.E>")),u=u.k("ak.E");r.A();){t=r.d
if(t==null)t=u.a(t)
v.push(new A.aY(t,B.h.R(w*(0.35+q.ah()*0.5)),!1))}B.d.b_(v,new C.bT7())
return v},
C(d){var w,v,u=this,t=null,s=u.a.c,r=u.d
A:{if(D.b2F===r){w=A.a([D.hbc,B.Y,A.c(s,t,t,t,t,t,t,B.acx,B.K,t,t)],x.p)
v=u.a.d
if(v.length!==0)w.push(A.c(v,t,t,t,t,t,t,D.fIy,t,t,t))
w.push(B.ay)
w.push(A.c(""+u.a.w.length+" questions. The faster you answer, the more points you win. Keep a streak for a bonus.",t,t,t,t,t,t,B.Ba,B.K,t,t))
w.push(B.ee)
w.push(C.uy("Play",u.gf7(u),B.cU,B.fO,D.fA))
w=A.at(new A.C(B.eC,A.x(w,B.m,t,B.e,B.O,0,B.p),t),t,t,t)
break A}if(D.b2G===r){w=A.at(A.c(""+u.z,t,t,t,t,t,t,D.fQF,t,t,t),t,t,t)
break A}if(D.adU===r||D.XL===r){w=u.crF()
break A}if(D.b2H===r){w=u.ccm()
break A}w=t}return new C.tO(s,w,B.f9,t)},
crF(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d===D.XL,h=k.y,g=k.a.w,f=k.e,e=h===g[f].c
h=x.p
g=A.a([A.c(""+(f+1)+"/"+g.length,j,j,j,j,j,j,D.aXE,j,j,j),B.b6],h)
f=k.r
if(f>=2)g.push(A.c("\ud83d\udd25 "+f+" in a row",j,j,j,j,j,j,D.LA,j,j,j))
g.push(B.ar)
f=A.p(14)
g.push(A.r(j,A.c(""+k.f,j,j,j,j,j,j,B.kd,j,j,j),B.f,j,j,new A.q(B.bC,j,j,f,j,j,B.o),j,j,j,j,A3.CF,j,j,j))
g=A.B(g,B.m,j,B.e,B.j,0,j,j)
f=A.p(6)
w=i?0:B.h.D(k.as/k.a.w[k.e].r,0,1)
f=A.bB(f,A.km(B.bC,j,k.as<5?B.iE:B.cU,9,j,w,j),B.ap)
w=A.p(22)
v=A.M(B.cU,B.r,3)
if(i){if(k.y<0)u="Time's up!"
else u=e?"Correct! +"+k.Q:"Not this time"
u=A.x(A.a([A.c(u,j,j,j,j,j,j,A.n(j,j,e?D.lA:G.np,j,j,j,j,j,j,j,j,24,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.Q,A.c(k.a.w[k.e].d,j,j,j,j,j,j,D.fHD,B.K,j,j)],h),B.m,j,B.e,B.O,0,B.p)}else u=A.c(k.a.w[k.e].a,j,j,j,j,j,j,D.fSK,B.K,j,j)
w=A.E(A.r(j,A.at(u,j,j,j),B.f,j,j,new A.q(D.qC,j,v,w,j,j,B.o),j,j,j,j,B.f7,j,j,1/0),3)
v=A.a([],h)
for(u=k.giN(k),t=0;s=k.a.w[k.e],r=s.b,t<r.length;++t){q=i?u:new C.bT4(k,t)
p=i&&t!==s.c&&t!==k.y?0.3:1
o=B.n.F(t,4)
n=D.aEH[o]
m=new A.aL(16,16)
l=new A.az(i&&t===s.c?B.c:B.L,4,B.r,-1)
r=A.a([A.c(D.aEZ[o],j,j,j,j,j,j,D.fJz,j,j,j),B.ar,new A.bz(1,B.b8,A.c(r[t],j,3,B.a2,j,j,j,D.fIv,j,j,j),j)],h)
if(i&&t===k.a.w[k.e].c)r.push(R.at5)
if(i&&t===k.y&&t!==k.a.w[k.e].c)r.push(D.c_E)
v.push(A.ay(j,new A.Tj(A.r(j,new A.c1(B.aK,B.e,B.j,B.m,j,B.p,j,0,r,j),B.f,j,j,new A.q(n,j,new A.bD(l,l,l,l),new A.bb(m,m,m,m),O.aD4,j,B.o),j,j,j,j,B.ew,j,j,j),p,B.b4,B.a4,j,j),B.y,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,q,j,j,j,j,j,j,!1,B.a3))}h=A.a([g,B.ak,f,B.ad,w,B.ad,A.E(A.le(1.45,v,2,10,10,j,B.eg,!1),4)],h)
if(i)h.push(D.eFf)
return new A.C(D.ani,A.x(h,B.m,j,B.e,B.j,0,B.p),j)},
ccm(){var w,v,u,t,s,r,q,p=this,o=null,n=p.cM8(),m=x.p,l=A.a([D.beJ,A.at(A.c(""+p.x+" of "+p.a.w.length+" right",o,o,o,o,o,o,B.rv,o,o,o),o,o,o),A.at(A.c(""+p.f+" points \xb7 best streak "+p.w,o,o,o,o,o,o,D.Wt,o,o,o),o,o,o),B.aO],m)
for(w=0;w<n.length;++w){v=n[w].c?B.cU.j(0.25):B.dq
u=new A.aL(14,14)
t=n[w]
s=t.c
r=new A.az(s?B.cU:B.bC,1,B.r,-1)
q=A.c(w<3?D.dmX[w]:""+(w+1),o,o,o,o,o,o,B.q8,o,o,o)
s=s?B.u:B.P
l.push(A.r(o,new A.c1(B.aK,B.e,B.j,B.m,o,B.p,o,0,A.a([new A.a6(34,o,q,o),new A.bz(1,B.b8,A.c(t.a,o,o,o,o,o,o,new A.I(!0,B.c,o,o,o,o,16,s,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o),A.c(""+t.b,o,o,o,o,o,o,B.kd,o,o,o)],m),o),B.f,o,o,new A.q(v,o,new A.bD(r,r,r,r),new A.bb(u,u,u,u),o,o,B.o),o,o,o,B.cw,B.fm,o,o,o))}l.push(B.Y)
m=p.ay
v=p.ch
if(v===0)v=m
l.push(new C.II(m,v,p.CW,o))
l.push(B.aO)
l.push(A.at(C.uy("Back to the games",new C.bT1(p),B.cU,B.jz,D.fA),o,o,o))
return A.cj(l,o,o,B.f7,o,o,B.ah,!1)}}
C.Ur.prototype={
S(){return new C.amK(A.S(x.de,x.er))}}
C.amK.prototype={
gDW(){var w,v=this,u=v.d
if(u===$){w=C.ho4(v.a.c.aj())
v.d!==$&&A.bE()
v.d=w
u=w}return u},
gm5(d){var w,v,u=this,t=u.e
if(t===$){w=u.gDW().b
v=$.aA()
u.e!==$&&A.bE()
t=u.e=new A.aw(new A.bi(w,B.b7,B.aN),v)}return t},
cfw(d){return this.f.bX(0,d,new C.bSA(d))},
a1(){this.a3()
var w=this.gDW().c
if(w.length===0)w.push(C.h9E(null,0,20,""))},
t(){var w,v,u=this.gm5(0)
u.W$=$.aA()
u.V$=0
for(u=this.f,u=new A.dv(u,u.r,u.e);u.A();)for(w=J.aJ(u.d);w.A();){v=w.gN(w)
v.W$=$.aA()
v.V$=0}this.a4()},
cLb(){if(this.gDW().c.length>=12)return
this.l(new C.bSB(this))},
jA(d){var w,v,u=this,t=u.gDW()
t.b=B.a.i(u.gm5(0).a.a)
w=t.gaq4(0)
if(t.b.length===0||w.length<2){u.c.L(x.q).f.T(D.fAO)
return}v=t.c
B.d.a6(v)
B.d.u(v,w)
v=u.c
v.toString
A.a8(v,!1).P(t)},
C(d){var w,v,u=this,t=null,s=new C.bSL(),r=x.p,q=A.a([A.bM(!1,D.h0U,t,t,!0,t,t,t,u.gbqK(u),t,t)],r),p=A.a([D.hff,B.ad,A.aQ(t,B.M,!1,t,!0,B.t,t,A.aR(),u.gm5(0),t,t,t,t,t,2,s.$1("Name of the game"),B.y,!0,t,!0,t,!1,t,B.am,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.ag,t,t,t,t,t,t,t,t,t,t,t,B.h9,!0,B.a8,t,B.as,t,t,t,t),B.ay],r)
for(w=0;v=u.gDW().c.length,w<v;++w)B.d.u(p,A.a([new A.fq(new C.bSK(u,w,s),t)],r))
if(v<12)p.push(A.at(C.uy("\uff0b Add a question",u.gcLa(),B.aY,t,B.c),t,t,t))
return new C.tO("Make your game",A.cj(p,t,t,D.bFZ,t,t,B.ah,!1),q,t)}}
C.arR.prototype={
S(){return new C.aFK(A.a([],x._))},
bU(){return this.r.$0()},
qF(){return this.w.$0()},
ge4(){return this.c}}
C.aFK.prototype={
a1(){var w,v
this.a3()
this.x0()
w=this.a
v=w.c
if(v.length!==0)C.a8X(v,w.e,w.d.w)},
wQ(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$wQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hl1(r,t.e,!1,s.w,new C.e2L(u),null,s),$async$wQ)
case 2:w=3
return A.b(u.x0(),$async$wQ)
case 3:return A.h(null,v)}})
return A.i($async$wQ,v)},
a1o(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a1o=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hl1(r,t.e,!0,s.w,new C.e2K(u),null,s),$async$a1o)
case 2:w=3
return A.b(u.x0(),$async$a1o)
case 3:return A.h(null,v)}})
return A.i($async$a1o,v)},
x0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$x0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.Bw(q.a.c),$async$x0)
case 7:p=e
if(q.c!=null)n=q.e||J.cM(p)
else n=!1
if(n)q.l(new C.e2N(q,p))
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
return A.b(C.Hz(q.a.c).d5(0,B.qO),$async$x0)
case 12:o=e
if(q.c==null){r=[1]
w=10
break}q.l(new C.e2O(q,o))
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
if(q.c!=null&&q.e)q.l(new C.e2P(q))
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
o.L(s).f.T(D.fAo)
w=3
return A.b(C.Hz(t.a.c),$async$PS)
case 3:r=e
w=4
return A.b(C.h_i(t.a.c,r),$async$PS)
case 4:q=e
w=5
return A.b(C.Hz(t.a.c),$async$PS)
case 5:p=e
if(t.c==null){w=1
break}t.l(new C.e2J(t,p))
o=t.c.L(s).f
s=A.c(q?"Family trees synced \u2014 "+J.aa(t.d)+" tree(s) on this phone and in the database.":"Could not sync to database. Run supabase/family_trees_table.sql in Supabase, then try again.",null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(null,null,null,q?B.dZ:B.dE,null,B.t,null,s,null,B.lg,null,null,null,null,null,null,null,null,null,null))
t.a.qF()
case 1:return A.h(u,v)}})
return A.i($async$PS,v)},
Jb(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Jb=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iwW(l),$async$Jb)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s.a)
if(r.length===0){w=1
break}q=C.hZO(t.a.e)
l=t.c
l.toString
p=t.a
o=p.d
w=4
return A.b(C.b23(q,p.e,l,"Each family tree costs $"+B.h.a7(q,2)+" (one-time per tree).",t.a.f,"Create Family Tree",o),$async$Jb)
case 4:if(!e||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
p=C.hFG(r)
o=Date.now()
n=t.a.c
m=new C.ld(l,r.toUpperCase(),p,!0,B.M,D.DY,new A.Y(o,0,!1),0,n,D.uU,B.cd)
w=5
return A.b(C.a4F(n,m),$async$Jb)
case 5:w=6
return A.b(t.x0(),$async$Jb)
case 6:t.a.bU()
t.a.qF()
if(t.c==null){w=1
break}t.FK(m)
case 1:return A.h(u,v)}})
return A.i($async$Jb,v)},
FK(d){return this.ckp(d)},
ckp(d){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$FK=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=A
k=J
w=2
return A.b(C.Bw(u.a.c),$async$FK)
case 2:n=l.nM(k.dM(f,new C.e2M(d)))
m=u.c
m.toString
t=u.a
s=t.c
r=t.d
q=t.e
p=t.f
t=t.r
w=3
return A.b(A.iy(m,new C.arL(s,r,q,p,t,n==null?d:n,null),!1,"NgmyFamilyTreeDetailScreen",x.k),$async$FK)
case 3:o=f
w=o!=null?4:5
break
case 4:w=6
return A.b(C.a4F(u.a.c,o),$async$FK)
case 6:case 5:w=7
return A.b(u.x0(),$async$FK)
case 7:u.a.qF()
return A.h(null,v)}})
return A.i($async$FK,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=new C.ul(p)
if(r.e)return A.at(A.of(q,p?B.bt:B.br,q,q,q,q,q,q,q,q),q,q,q)
if(J.ca(r.d)){w=p?B.ei:B.c
v=A.p(15)
u=A.aI(!1,B.a4,!0,q,A.aM(!1,q,!0,A.r(q,D.bYj,B.f,q,q,new A.q(B.b3.j(0.12),q,A.M(B.b3,B.r,2),q,q,q,B.a6),q,52,q,q,q,q,q,52),B.cA,!0,q,q,q,q,q,q,q,q,q,q,q,r.gcjs(),q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)
t=A.c("No Family Trees Yet",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
return new C.GD(A.r(q,A.x(A.a([u,B.aO,t,B.Q,A.c("Create a family tree with names, photos, notes, and generations.",q,q,q,q,q,q,A.n(q,q,p?B.bt:B.br,q,q,q,q,q,q,q,q,14,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q),B.ee,A.bS(D.hio,q,r.gaTN(),A.br(B.bW,q,q,q,q,q,Q.aom,q,new A.bc(A.p(12),B.a1),q,q,q))],x.p),B.m,q,B.e,B.j,0,B.p),B.f,q,q,new A.q(w,q,q,v,q,q,B.o),q,q,q,q,D.bII,q,q,1/0),15,B.af,1.05,D.adI,q)}w=J.aa(r.d)
v=x.p
w=A.a([A.c("Family Trees ("+w+")",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.b6],v)
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.Dx,B.b3,q,q,q,q),q,q,q,new C.e2R(r),q,q,q,q,"Sync family trees with database",q))
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.zN,B.b3,q,q,q,q),q,q,q,r.gahD(),q,q,q,q,"Transfer / backup file",q))
w.push(A.dp(E.au_,q,D.fZe,r.gaTN(),A.br(B.bW,q,q,q,q,q,q,q,q,q,q,q)))
p=A.B(w,B.m,q,B.e,B.j,0,q,q)
w=A.a([],v)
for(s=0;s<J.aa(r.d);++s){u=A.a([],v)
if(s>0)u.push(B.ad)
u.push(new C.GD(r.cHj(J.t(r.d,s),o),14,B.af,1,D.adI,q))
B.d.u(w,u)}return A.x(A.a([p,B.ay,A.x(w,B.m,q,B.e,B.j,0,B.p)],v),B.B,q,B.e,B.j,0,B.p)},
cHj(d,e){var w=null,v=e.a,u=v?B.ei:B.c,t=A.p(14),s=A.M((v?B.en:B.bN).j(0.55),B.r,1),r=A.a([new A.ad(0,B.I,B.w.j(v?0.35:0.08),B.eI,10)],x.V),q=A.p(14),p=A.r(w,D.bXo,B.f,w,w,new A.q(B.b3.j(0.15),w,w,A.p(12),w,w,B.o),w,48,w,w,w,w,w,48),o=A.c(d.b,w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),n=d.gar4(),m=d.d?"":" \xb7 Public",l=d.y===D.kT?" \xb7 View only":"",k=x.p
l=A.E(A.x(A.a([o,B.bD,A.c(""+n+" members \xb7 Code: "+d.c+m+l,w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],k),B.B,w,B.e,B.j,0,B.p),1)
return A.r(w,A.aI(!1,B.a4,!0,w,A.aM(!1,q,!0,new A.C(B.bH,A.B(A.a([p,B.bc,l,A.W(B.PH,v?B.bt:B.br,w,w,w,w)],k),B.m,w,B.e,B.j,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.e2Q(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj),B.f,w,w,new A.q(u,w,s,t,r,w,B.o),w,w,w,w,w,w,w,1/0)}}
C.arL.prototype={
S(){return new C.aFH(A.a([],x._),A.aS(x.N),A.cEK())},
bU(){return this.r.$0()},
ge4(){return this.c}}
C.aFH.prototype={
a1(){var w,v,u=this
u.a3()
u.d=u.a.w
u.aed()
w=u.a
v=w.c
if(v.length!==0)C.a8X(v,w.e,w.d.w)},
t(){var w=this.w
w.W$=$.aA()
w.V$=0
this.a4()},
a4r(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a4r=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.d.w){t.z6("Only an admin can make a family tree public or private.")
w=1
break}s=t.d
s===$&&A.d()
r=!s.d
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e2b(r),s,null,!0,!0,x.y),$async$a4r)
case 3:if(e!==!0||t.c==null){w=1
break}t.KN()
t.l(new C.e2c(t,r))
w=4
return A.b(t.uS(),$async$a4r)
case 4:t.a.bU()
t.z6(r?"Family tree is now private.":"Family tree is now public for all users.")
case 1:return A.h(u,v)}})
return A.i($async$a4r,v)},
cwS(d,e,f){var w=this,v=w.y,u=w.d
u===$&&A.d()
u=u.a
if(v===u&&w.x)return
w.x=!0
w.y=u
$.aU.ry$.push(new C.e26(w,f,d,e))},
aW2(d,e,f){var w,v,u=d.a,t=e.a,s=d.b,r=e.b,q=Math.min(1,Math.max(0.45,Math.min(u/t,s/r)))
t*=q
w=t<=u?(u-t)/2:u/2-f*q
u=r*q
v=u<=s?(s-u)/2:8
u=A.dA()
u.en(w,v,0,1)
u.kZ(q,q,1,1)
this.w.sp(0,u)},
bdx(d,e){var w,v,u,t,s=this.w,r=s.a,q=new A.eP(new Float64Array(16))
q.ep(r)
w=q.E0()
v=B.h.D(w*d,0.2,3)/w
r=e.a/2
u=e.b/2
t=A.dA()
t.en(r,u,0,1)
t.kZ(v,v,1,1)
t.en(-r,-u,0,1)
t.iP(0,q)
s.sp(0,t)},
aed(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$aed=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=A
r=J
w=2
return A.b(C.Bw(u.a.c),$async$aed)
case 2:t=s.nM(r.dM(e,new C.e1y(u)))
if(t!=null&&u.c!=null)u.l(new C.e1z(u,t))
return A.h(null,v)}})
return A.i($async$aed,v)},
z6(d){var w=null,v=this.c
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
return A.b(C.hl1(o,t,!1,r,new C.e1Q(u),q.a,s),$async$wQ)
case 2:n=A
m=J
w=3
return A.b(C.Hz(u.a.c),$async$wQ)
case 3:p=n.nM(m.dM(e,new C.e1R(u)))
if(p!=null&&u.c!=null)u.l(new C.e1S(u,p))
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
return A.b(C.a4F(t,s),$async$uS)
case 2:return A.h(null,v)}})
return A.i($async$uS,v)},
a2X(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a2X=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:q=t.d
q===$&&A.d()
if(!C.uz(q,t.a.c)){t.z6("View only \u2014 you cannot rename this shared tree.")
w=1
break}q=t.c
q.toString
w=3
return A.b(C.iya(q,"Save",t.d.b,"Family tree name","Edit family tree name"),$async$a2X)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s).toUpperCase()
if(r.length===0){w=1
break}t.KN()
t.l(new C.e25(t,r))
w=4
return A.b(t.uS(),$async$a2X)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a2X,v)},
b3Q(){var w=this.c
w.toString
A.a8(w,!1).cg(A.ek(new C.e1N(this),!1,null,x.H))},
a1C(){return this.ckr()},
ckr(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a1C=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n={}
m=t.d
m===$&&A.d()
if(!C.uz(m,t.a.c)){t.z6("View only \u2014 display settings are locked.")
w=1
break}m=t.c
m.toString
m=A.Q(m)
s=t.d
r=s.w
n.a=r
s=s.f
q=new A.X(s,new C.e22(),A.U(s).k("X<1>")).gI(0)
s=A.ey([0,2,3,4,5,6,8,r],x.S)
p=A.A(s,s.$ti.k("ck.E"))
B.d.fA(p)
s=t.c
s.toString
w=3
return A.b(A.bW(B.L,null,new C.e23(n,t,new C.ul(m.ax.a===B.H),p,q),s,!0,!0,!0,null,!1,!1,x.bn),$async$a1C)
case 3:o=e
if(o==null||t.c==null){w=1
break}w=o.b!==t.d.w?4:5
break
case 4:t.KN()
t.l(new C.e24(t,o))
w=6
return A.b(t.uS(),$async$a1C)
case 6:case 5:if(o.a&&t.c!=null)t.b3Q()
case 1:return A.h(u,v)}})
return A.i($async$a1C,v)},
Xd(d){return this.bE4(d)},
bE4(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Xd=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
if(!C.uz(r,t.a.c)){t.z6("View only \u2014 you cannot add members to this shared tree.")
w=1
break}r=t.c
r.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e1m(t,d),r,null,!0,!0,x.P),$async$Xd)
case 3:s=f
if(s==null){w=1
break}t.KN()
t.l(new C.e1n(t,s))
w=4
return A.b(t.uS(),$async$Xd)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Xd,v)},
a4K(d){return this.cJA(d)},
cJA(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$a4K=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.Q(s)
t=u.c
t.toString
w=2
return A.b(A.cp(null,null,!0,null,new C.e2e(u,d,new C.ul(s.ax.a===B.H)),t,null,!0,!0,x.H),$async$a4K)
case 2:return A.h(null,v)}})
return A.i($async$a4K,v)},
cgH(d){var w=this,v=w.d
v===$&&A.d()
if(C.uz(v,w.a.c))w.Px(d)
else w.a4K(d)},
ak2(d,e){return this.cAR(d,e)},
cAR(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ak2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
r=A.Q(r)
s=t.c
if(s==null){w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.e28(new C.ul(r.ax.a===B.H),d,e),s,null,!0,!0,x.H),$async$ak2)
case 3:case 1:return A.h(u,v)}})
return A.i($async$ak2,v)},
Jg(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Jg=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.d
o===$&&A.d()
w=o.y===D.kT?3:5
break
case 3:w=6
return A.b(C.h7L(t.a.c),$async$Jg)
case 6:s=e
o=t.a
r=C.hsY(o.e,o.c)
w=!s||!r?7:8
break
case 7:w=9
return A.b(t.ak2(!s,!r),$async$Jg)
case 9:w=1
break
case 8:w=4
break
case 5:if(!C.aRC(o,t.a.c)){t.z6("Only the tree creator can delete this family tree.")
w=1
break}case 4:o=t.c
if(o==null){w=1
break}q=t.d
p=q.b
w=10
return A.b(A.m4(o,"Cancel","Remove",q.y===D.kT?'This removes "'+p+"\" from this phone only. The creator's copy is not affected.":'Delete "'+p+'" permanently? This cannot be undone.',"Remove family tree?"),$async$Jg)
case 10:if(!e||t.c==null){w=1
break}w=11
return A.b(C.aRA(t.a.c,t.d.a),$async$Jg)
case 11:t.a.bU()
o=t.c
if(o==null){w=1
break}A.kJ(o,null)
case 1:return A.h(u,v)}})
return A.i($async$Jg,v)},
abK(d){return this.bPg(d)},
bPg(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$abK=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=t.d
o===$&&A.d()
if(!C.uz(o,t.a.c)){w=1
break}s=t.d.f
r=d.e
p.a=r
if(r==null||!B.d.aS(s,new C.e1o(p))){o=A.U(s)
p.a=A.nM(new A.cR(new A.X(s,new C.e1p(d),o.k("X<1>")),new C.e1q(),o.k("cR<1,m>")))}q=p.a
if(q==null)q=d.d
t.KN()
t.l(new C.e1r(t,s,d,q))
w=3
return A.b(t.uS(),$async$abK)
case 3:t.z6(d.b+" was removed. Tap Undo to bring them back.")
case 1:return A.h(u,v)}})
return A.i($async$abK,v)},
Px(d){return this.bRt(d)},
bRt(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Px=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
w=!C.uz(r,t.a.c)?3:4
break
case 3:w=5
return A.b(t.a4K(d),$async$Px)
case 5:w=1
break
case 4:r=t.c
r.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.e1v(t,d),r,null,!0,!0,x.P),$async$Px)
case 6:s=f
if(s==null){w=1
break}t.KN()
t.l(new C.e1w(t,s))
w=7
return A.b(t.uS(),$async$Px)
case 7:case 1:return A.h(u,v)}})
return A.i($async$Px,v)},
cHL(){var w=this,v=w.d
v===$&&A.d()
if(!C.uz(v,w.a.c))return
if(w.e.length===0)return
w.l(new C.e2d(w))
w.uS()},
a_c(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a_c=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=t.d
n===$&&A.d()
if(!C.aRC(n,t.a.c)){t.z6("Only the tree creator can invite collaborators.")
w=1
break}n=t.c
n.toString
n=A.Q(n)
s=$.aA()
r=new A.aw(B.az,s)
q=t.d.e
p=A.bA(new A.O(q,t.gcfc(),A.U(q).k("O<1,m>")).c_(0,new C.e1I()),!0,x.N)
q=t.c
q.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e1J(t,new C.ul(n.ax.a===B.H),p,r),q,null,!0,!0,x.y),$async$a_c)
case 3:o=e
r.W$=s
r.V$=0
if(o!==!0||t.c==null){w=1
break}t.KN()
t.l(new C.e1K(t,p))
w=4
return A.b(t.uS(),$async$a_c)
case 4:t.z6("Collaborators updated.")
case 1:return A.h(u,v)}})
return A.i($async$a_c,v)},
cfd(d){return B.a.i(d.toLowerCase())},
cje(){var w,v,u,t,s,r=this,q=r.c
q.toString
w=r.a.c
v=r.d
v===$&&A.d()
u=C.uz(v,w)
t=r.d
s=C.imw(t)
C.ix_(q,t.b,u,C.imv(r.d),s,v.a,w)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.ul(n),l=p.d
l===$&&A.d()
l=l.f
w=new A.X(l,new C.e2l(),A.U(l).k("X<1>")).gI(0)
l=n?B.c4:B.j_
v=A.W(B.a2Z,n?B.bt:B.br,o,o,o,18)
u=x.p
v=A.a([new A.C(A1.CG,A.aM(!1,o,!0,new A.C(B.hw,A.B(A.a([v,B.b9,A.c("Back to Family Trees",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),B.m,o,B.e,B.O,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.e2m(p,d),o,o,o,o,o,o,o),o),new A.C(B.nH,p.c1w(m),o)],u)
if(p.d.y===D.kT){t=B.Ec.j(0.15)
s=A.p(12)
r=A.M(B.Ec.j(0.45),B.r,1)
q=C.Hx(p.d,p.a.c)
v.push(new A.C(B.z3,A.r(o,A.B(A.a([D.c1L,B.ar,A.E(A.c("View only \u2014 shared by "+q+". You can keep up to 2 shared trees. Tap a member to view details.",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,1.35,!0,o,o,o,o,o,o,o,o),o,o,o),1)],u),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(t,o,r,s,o,o,B.o),o,o,o,o,B.hk,o,o,1/0),o))}u=A.a([A.c("Family Tree",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,15,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b6],u)
if(C.uz(p.d,p.a.c)&&p.e.length!==0)u.push(new C.GP("Undo",B.pN,p.gcHK(),m,o,o))
u.push(new C.GP("Family Book",E.aqD,p.gcjd(),m,B.wu,o))
u.push(new C.GP("Family games",B.r9,p.gcjn(),m,B.ax,o))
if(C.uz(p.d,p.a.c))u.push(new C.GP("Display settings",Ai.Ip,p.gckq(),m,B.b5,o))
u.push(new C.GP("Sync",B.zN,p.gahD(),m,o,o))
t=p.d
if(t.y===D.kT||C.aRC(t,p.a.c)){t=p.d.y===D.kT?"Remove shared tree":"Delete tree"
u.push(new C.GP(t,B.ey,p.gbPq(),m,B.iE,o))}if(C.uz(p.d,p.a.c))u.push(new C.GP("Add member",B.zH,new C.e2n(p),m,B.bW,o))
v.push(new A.C(Q.ans,A.B(u,B.m,o,B.e,B.j,0,o,o),o))
if(p.d.gar4()===0){u=A.at(A.c("Add your first member to build the tree.",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o)
n=u}else n=A.ch(new C.e2o(p,m))
v.push(A.E(n,1))
if(w>0){n=p.f
u=A.W(n?B.a32:B.PI,o,o,o,o,o)
v.push(A.at(A.iA(u,A.c(n?"Hide hidden members":""+w+" hidden",o,o,o,o,o,o,o,o,o,o),new C.e2p(p),o),o,o,o))}return A.cc(o,l,A.bo(!0,A.x(v,B.B,o,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),o,!1,!1,o,o)},
c1w(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
n.d===$&&A.d()
w=A.p(22)
v=A.a([new A.ad(0,B.I,B.hJ.j(0.35),B.e_,18)],x.V)
u=A.p(22)
t=A.ao(-26,A.W(B.zG,B.c.j(0.08),m,m,m,130),m,m,m,-18,m,m)
s=A.aI(!1,B.a4,!0,m,A.aM(!1,m,!0,A.r(m,D.c4V,B.f,m,m,new A.q(B.c.j(0.16),m,A.M(B.c.j(0.45),B.r,1.5),m,m,m,B.a6),m,46,m,m,m,m,m,46),B.cA,!0,m,m,m,m,m,m,m,m,m,m,m,n.gahD(),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)
r=n.d
q=A.c(r.b,m,1,B.a2,m,m,m,D.fKF,m,m,m)
r=r.gar4()
p=n.d.gar4()===1?"member":"members"
o=x.p
p=A.a([s,B.bc,A.E(A.x(A.a([q,B.bD,A.c(""+r+" "+p,m,m,m,m,m,m,A.n(m,m,B.c.j(0.8),m,m,m,m,m,m,m,m,12.5,m,m,B.a7,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.B,m,B.e,B.j,0,B.p),1)],o)
if(C.uz(n.d,n.a.c))p.push(A.aK(m,m,m,m,D.c1Y,m,m,m,n.gcuc(),m,m,m,m,"Rename",m))
s=A.B(p,B.m,m,B.e,B.j,0,m,m)
r=n.d.d
q=r?B.iO:B.n0
r=r?"Private":"Public"
r=A.E(n.axx(q,"Privacy",r,n.a.d.w?n.gcGC():m),1)
q=A.E(n.axx(B.zO,"Tree code",n.d.c,new C.e1x(n)),1)
p=n.d.e.length
p=p===0?"Invite":""+p+" \xb7 Manage"
p=A.a([s,B.ad,A.B(A.a([r,B.aa,q,B.aa,A.E(n.axx(D.bTF,"Collaborators",p,n.gc6s()),1)],o),B.m,m,B.e,B.j,0,m,m)],o)
if(n.d.y===D.kT){s=B.c.j(0.15)
B.d.u(p,A.a([B.Q,A.aI(!1,B.a4,!0,A.p(999),A.aM(!1,A.p(999),!0,new A.C(B.hi,A.B(A.a([A.W(B.nS,B.c,m,m,m,14),B.eh,A.c("View only",m,m,m,m,m,m,A_.aXJ,m,m,m)],o),B.m,m,B.e,B.O,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.f,s,0,m,m,m,m,m,B.aj)],o))}return A.r(m,A.bB(u,new A.an(B.a0,m,B.ac,B.t,A.a([t,new A.C(A7.P5,A.x(p,B.B,m,B.e,B.j,0,B.p),m)],o),m),B.ap),B.f,m,m,new A.q(m,m,m,w,v,D.c91,B.o),m,m,m,m,m,m,m,1/0)},
axx(d,e,f,g){var w=null,v=B.c.j(0.14)
return A.aI(!1,B.a4,!0,A.p(14),A.aM(!1,A.p(14),!0,new A.C(I.aoP,A.x(A.a([A.W(d,B.c,w,w,w,18),B.at,A.c(e,w,1,B.a2,w,w,w,A.n(w,w,B.c.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.vP,A.c(f,w,1,B.a2,w,w,w,Ac.xN,w,w,w)],x.p),B.m,w,B.e,B.j,0,B.p),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)}}
C.bhm.prototype={
C(d){var w,v,u,t=null,s=this.d,r=s.a
if(r.gar(r)&&s.c.length===0)return B.bL
w=s.d
v=s.e
u=A.a([A.b4(t,t,t,new C.bhp(s,t),new A.au(w,v))],x.p)
r=r.gdT(r)
B.d.u(u,r.dW(r,new C.djo(this),x.l))
r=s.c
B.d.u(u,new A.O(r,new C.djp(this),A.U(r).k("O<1,w>")))
return new A.C(B.uO,new A.a6(w,v,new A.an(B.a0,t,B.ac,B.f,u,t),t),t)}}
C.L6.prototype={}
C.GU.prototype={}
C.bho.prototype={
gbm1(){var w,v=this,u=v.r
if(u!=null)return u+16
u=v.f
if(u==null)return v.d/2
w=v.a.h(0,u)
if(w==null)return v.d/2
return w.b.a+16}}
C.aLo.prototype={}
C.bhp.prototype={
bR4(d,e,f,g){var w,v,u,t,s,r,q=f.a<=g.a,p=q?f:g,o=q?g:f,n=p.a+28+3,m=o.a-28-3
if(m<=n+2)return
w=(p.b+o.b)/2
q=$.T()
v=A.L()
v.r=B.bG.j(0.75).gp(0)
v.c=2
v.d=B.bF
d.ag(new A.k(n,w),new A.k(m,w),v)
u=(n+m)/2
t=new A.aG(q.r,B.ai,null,null,A.a([],x.v))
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
bR1(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(a0.length===0)return
B.d.b_(a0,new C.djJ())
w=f.b
v=w+(B.d.gH(a0).b-w)/2
u=B.d.aS(a0,new C.djK(f))
t=new A.O(a0,new C.djL(f),A.U(a0).k("O<1,F>")).c_(0,new C.djM()).cL(0,1/0,B.pe)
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
w=A.L()
w.r=B.bW.j(0.75).gp(0)
w.c=2.2
w.b=B.ab
w.d=B.bF
w.e=B.dL
for(v=this.b.b,u=v.length,t=0;s=v.length,t<s;v.length===u||(0,A.H)(v),++t){r=v[t]
s=r.d
if(s!=null&&s.length!==0)this.bR1(d,w,r.a,s)
else{if(!r.c){s=r.b
s=!(0===s.a&&0===s.b)}else s=!1
if(s)d.ag(r.a,r.b,w)}}for(t=0;t<v.length;v.length===s||(0,A.H)(v),++t){r=v[t]
if(r.c)this.bR4(d,w,r.a,r.b)}},
aH(d){return d.b!==this.b}}
C.blb.prototype={
gcvr(){var w=this.c
if(B.a.i(w.y).length!==0)return B.aFh
switch(w.c.a){case 0:return D.d2h
case 1:return D.dg3
case 2:return D.dzM}},
gccq(){var w=this.c,v=C.hES(w.w),u=C.hES(w.y)
w=v!=null
if(w&&u!=null)return v+" \u2013 "+u
if(w)return"b. "+v
if(u!=null)return"\u2020 "+u
return""},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=t.gcvr(),p=t.c,o=A.bFU(p.f),n=t.gccq(),m=x.V,l=A.a([new A.ad(0,B.I,B.d.gak(q).j(0.35),B.cZ,10)],m),k=r?B.aD:B.c,j=A.M(r?B.aD:B.c,B.r,2)
if(o!=null)w=A.tT(B.A,s,B.cp,B.c1,!1,s,o,!1,s,s)
else{w=A.a([B.d.gH(q).j(0.18),B.d.gak(q).j(0.28)],x.O)
v=B.a.i(p.b)
v=v.length===0?"?":v[0].toUpperCase()
w=A.r(B.A,A.c(v,s,s,s,s,s,s,A.n(s,s,B.d.gak(q),s,s,s,s,s,s,s,s,20,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.q(s,s,s,s,s,new A.ab(B.a5,B.a9,B.x,w,s,s),B.o),s,s,s,s,s,s,s,s)}v=x.p
l=A.a([A.r(s,A.r(s,A.i9(w,B.ap),B.f,s,s,new A.q(k,s,j,s,s,s,B.a6),s,s,s,s,s,s,s,s),B.f,s,s,new A.q(s,s,s,s,l,new A.ab(B.aC,B.aH,B.x,q,s,s),B.a6),s,56,s,s,B.CW,s,s,56)],v)
k=t.d
if(k>0){j=A.p(10)
w=A.M(r?B.aD:B.c,B.r,1.5)
l.push(A.ao(s,A.r(s,A.c(""+k,s,s,s,s,s,s,D.fVa,s,s,s),B.f,s,s,new A.q(B.ck,s,w,j,s,s,B.o),s,s,s,s,D.bKz,s,s,s),s,s,s,-6,-4,s))}k=r?B.cq:B.c
j=A.p(8)
w=A.M(B.d.gH(q).j(0.35),B.r,1)
m=A.a([new A.ad(0,B.I,B.w.j(r?0.3:0.06),B.dU,6)],m)
p=B.a.i(p.b)
u=p.length
if(u<=24)u=9.5
else u=u<=32?8.2:7.2
p=A.a([A.c(p,s,4,s,s,s,s,A.n(s,s,r?B.c:B.cq,s,s,s,s,s,s,s,s,u,s,s,B.F,s,1.15,!0,s,s,s,s,s,s,s,s),B.K,s,s)],v)
if(n.length!==0)p.push(A.c(n,s,1,s,s,s,s,A.n(s,s,r?B.aR:B.br,s,s,s,s,s,s,s,s,7.5,s,s,B.a7,s,1.1,!0,s,s,s,s,s,s,s,s),s,s,s))
return A.ay(s,new A.a6(84,112,A.x(A.a([new A.an(B.a0,s,B.ac,B.f,l,s),B.at,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,D.b92,new A.q(k,s,w,j,m,s,B.o),s,s,s,s,D.bKK,s,s,s)],v),B.m,s,B.e,B.j,0,B.p),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,!1,B.a3)}}
C.bgp.prototype={
a2(d,e){var w,v,u,t,s
$.T()
w=A.L()
v=this.b
u=v?B.c:D.blZ
w.r=u.j(v?0.05:0.09).gp(0)
for(v=e.b,u=e.a,t=10;t<v;t+=20)for(s=10;s<u;s+=20)d.O(new A.k(s,t),1,w)},
aH(d){return d.b!==this.b}}
C.bza.prototype={
C(d){var w=this,v=null,u=new C.fnz(w),t=w.c,s=t?B.cq:B.c,r=A.p(12),q=u.$3(B.i2,"Zoom in",w.d),p=A.r(v,v,B.f,t?B.bC:B.fk,v,v,v,1,v,v,v,v,v,22),o=u.$3(B.xb,"Zoom out",w.e)
return A.aI(!1,B.a4,!0,r,A.x(A.a([q,p,o,A.r(v,v,B.f,t?B.bC:B.fk,v,v,v,1,v,v,v,v,v,22),u.$3(D.bTw,"Fit the whole tree",w.f)],x.p),B.m,v,B.e,B.O,0,B.p),B.f,s,4,v,B.dK,v,v,v,B.aj)}}
C.bor.prototype={
C(d){var w=this,v=null,u=B.bW.j(0.15),t=A.M(B.bW,B.r,2),s=w.e,r=x.p
t=A.ay(v,A.r(v,A.x(A.a([A.W(s?B.a32:B.PI,B.bW,v,v,v,22),A.c("+"+w.c,v,v,v,v,v,v,D.fRh,v,v,v)],r),B.m,v,B.bb,B.j,0,B.p),B.f,v,v,new A.q(u,v,t,v,v,v,B.a6),v,56,v,v,v,v,v,56),B.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,!1,B.a3)
u=A.a([t,B.ak,A.c(s?"SHOW LESS":"MORE KIDS",v,v,v,v,v,v,D.fPb,B.K,v,v)],r)
if(s){t=A.a([B.ak],r)
s=w.d
B.d.u(t,new A.O(s,new C.eYd(w),A.U(s).k("O<1,w>")))
B.d.u(u,t)}return new A.a6(84,v,A.x(u,B.m,v,B.e,B.j,0,B.p),v)}}
C.a0R.prototype={
S(){return new C.aEb()},
bU(){return this.Q.$0()},
ge4(){return this.w}}
C.aEb.prototype={
a1(){var w,v,u,t,s,r=this,q=null
r.a3()
w=r.a
v=w.d
u=v==null
t=u?q:v.b
if(t==null)t=""
s=$.aA()
r.d!==$&&A.aV()
r.d=new A.aw(new A.bi(t,B.b7,B.aN),s)
t=u?q:v.r
if(t==null)t=""
r.e!==$&&A.aV()
r.e=new A.aw(new A.bi(t,B.b7,B.aN),s)
t=u?q:v.w
if(t==null)t=""
r.f!==$&&A.aV()
r.f=new A.aw(new A.bi(t,B.b7,B.aN),s)
t=u?q:v.x
if(t==null)t=""
r.r!==$&&A.aV()
r.r=new A.aw(new A.bi(t,B.b7,B.aN),s)
t=u?q:v.y
if(t==null)t=""
r.w!==$&&A.aV()
r.w=new A.aw(new A.bi(t,B.b7,B.aN),s)
t=u?q:v.z
if(t==null)t=""
r.x!==$&&A.aV()
r.x=new A.aw(new A.bi(t,B.b7,B.aN),s)
t=u?q:v.c
r.y=t==null?D.zf:t
t=u?q:v.d
r.z=t==null?w.f:t
r.Q=u?q:v.e
r.as=u?q:v.f
t=u?q:v.Q
if(t==null)w=C.io2(w.r,w.f)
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
o=C.hsY(p.y,p.w)
w=3
return A.b(A.lU(t.a.w,B.K3),$async$R3)
case 3:n=e
w=!o&&!n&&!t.a.x.w?4:5
break
case 4:p=t.c
p.toString
s=t.a
r=s.x
w=6
return A.b(C.b23(0,s.y,p,"Subscribe to upload family photos (30 days).",s.z,"Family Tree Photos",r),$async$R3)
case 6:if(!e||t.c==null){w=1
break}p=t.a
C.hZP(p.y,p.w)
t.a.bU()
case 5:w=7
return A.b(A.E0(78,800),$async$R3)
case 7:q=e
if(q!=null&&t.c!=null)t.l(new C.dxO(t,q))
case 1:return A.h(u,v)}})
return A.i($async$R3,v)},
ccp(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.d
k===$&&A.d()
w=B.a.i(k.a.a).toUpperCase()
if(w.length===0)return
k=l.c
k.toString
v=l.a.d
if(v==null)v=new C.ia(B.n.v(1000*Date.now()),w,D.zf,null,null,null,"","","","","",1,!1,0)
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
s=v.aGH(p,l.at,o,n,u,l.ay,w,q,m,t,r,s,l.ax)
A.a8(k,!1).P(s)},
abm(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$abm=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a.d
r=s==null?null:B.a.i(s.b)
if(r==null)r=""
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dxN(r),s,null,!0,!0,x.y),$async$abm)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.c
s.toString
A.a8(s,!1).P(null)
s=t.a.as
if(s!=null)s.$0()
case 1:return A.h(u,v)}})
return A.i($async$abm,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.H,i=new C.ul(j),h=l.a.e,g=A.U(h).k("X<1>"),f=A.A(new A.X(h,new C.dxX(l),g),g.k("K.E"))
h=j?B.ei:B.c
g=A.p(22)
w=l.a.c
v=x.p
w=A.a([new A.C(D.bJ1,A.c(w,k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,17,k,k,B.u,k,k,!0,k,0.3,k,k,k,k,k,k),B.K,k,k),k)],v)
u=l.a
if(u.as!=null&&u.d!=null)w.push(A.ao(k,A.fG(A.aM(!1,k,!0,new A.C(B.nK,A.W(B.ey,B.ps,k,k,k,17),k),B.cA,!0,k,k,k,k,k,k,k,k,k,k,k,l.gbM0(),k,k,k,k,k,k,k),k,"Delete member",k,k,k),k,k,k,0,k,k))
u=j?B.jq:B.js
t=A.bFU(l.as)
if(l.as==null)s=A.W(B.pD,j?B.bt:B.br,k,k,k,40)
else s=k
s=A.at(A.ay(k,new A.an(B.a0,k,B.ac,B.t,A.a([A.hC(u,t,s,k,42),A.ao(0,A.hC(B.bW,k,D.bWr,k,14),k,k,k,0,k,k)],v),k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,l.gccn(),k,k,k,k,k,k,!1,B.a3),k,k,k)
t=l.d
t===$&&A.d()
t=C.aEd(t,"Full name",B.nM,1,1,i,B.na)
u=l.y
u===$&&A.d()
u=A.x(A.a([t,B.Y,new C.bl9(i,u,new C.dxY(l),k)],v),B.m,k,B.e,B.j,0,B.p)
t=A.c("1. Parent",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
r=l.z
q=x.ac
p=A.a([D.bCv],q)
o=l.a.e
B.d.u(p,new A.O(o,new C.dxZ(),A.U(o).k("O<1,f0<m?>>")))
o=x.bw
n=A.c("2. Spouse",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
m=l.Q
q=A.a([D.bCx],q)
B.d.u(q,new A.O(f,new C.dy0(),A.U(f).k("O<1,f0<m?>>")))
o=A.x(A.a([t,B.ak,new C.aeX(i,r,"Who is their parent?",p,new C.dy1(l),k,o),B.ay,n,B.ak,new C.aeX(i,m,"Who is their spouse / partner?",q,new C.dy2(l),k,o)],v),B.al,k,B.e,B.j,0,B.p)
q=l.f
q===$&&A.d()
q=C.aEd(q,"Birth date",D.aqs,1,1,i,k)
m=l.r
m===$&&A.d()
m=C.aEd(m,"Birth place",B.a3n,1,1,i,k)
n=l.w
n===$&&A.d()
n=C.aEd(n,"Date of death (if deceased)",D.asM,1,1,i,k)
p=l.x
p===$&&A.d()
p=C.aEd(p,"Occupation",Ae.QP,1,1,i,k)
r=l.e
r===$&&A.d()
r=A.a([new A.an(B.A,k,B.ac,B.t,w,k),B.ay,s,B.bI,new C.aeY(i,"Identity",u,k),B.ad,new C.aeY(i,"Family links",o,k),B.ad,new C.aeY(i,"Life details",A.x(A.a([q,B.Y,m,B.Y,n,B.Y,p,B.Y,C.aEd(r,"Notes",B.lm,5,3,i,k)],v),B.m,k,B.e,B.j,0,B.p),k),B.ad,new C.aEc(i,"Child order",l.ckH(l.at),new C.dy3(l),new C.dy4(l),k)],v)
w=l.a
u=w.d
if(u!=null)w=C.hi2(w.r,u.a).length!==0
else w=!1
if(w){w=l.ax
u=w===0?"Uses tree default":"Show "+w+", rest in menu"
w=w>0?new C.dy5(l):k
B.d.u(r,A.a([B.Y,new C.aEc(i,"Visible in tree",u,w,new C.dy6(l),k)],v))}r.push(B.Y)
w=j?B.jq:B.js
u=A.p(14)
t=A.M(j?B.en:B.bN,B.r,1)
s=A.c("Hidden member",k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r.push(A.r(k,A.j7(k,B.bW,k,B.af,k,new C.dy7(l),k,A.c("Hide from the tree canvas",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,s,l.ay),B.f,k,k,new A.q(w,k,t,u,k,k,B.o),k,k,k,k,B.an3,k,k,k))
r.push(B.bI)
w=j?B.aQ:B.aD
j=j?B.en:B.bN
r.push(A.B(A.a([A.E(A.ec(B.qd,new C.dy_(d),A.dq(k,k,k,k,k,k,k,k,k,w,k,k,B.cB,k,new A.bc(A.p(14),B.a1),new A.az(j,1,B.r,-1),k,k,k,k)),1),B.bc,A.E(A.bS(D.fs4,k,l.gcco(),A.br(B.b3,k,k,0,B.c,k,B.cB,k,new A.bc(A.p(14),B.a1),k,k,k)),2)],v),B.m,k,B.e,B.j,0,k,k))
r.push(B.at)
return A.es(B.f9,k,B.af,h,new A.a6(420,k,A.cf(A.x(r,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),k),D.ao_,k,B.ang,new A.bc(g,B.a1),k,k)},
ckH(d){var w=B.n.F(d,100)
if(w>=11&&w<=13)return""+d+"th child"
w=""+d
switch(B.n.F(d,10)){case 1:return w+"st child"
case 2:return w+"nd child"
case 3:return w+"rd child"
default:return w+"th child"}}}
C.aeY.prototype={
C(d){var w=null,v=this.c.a,u=A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.jq:B.js,s=A.p(16)
return A.x(A.a([new A.C(B.a1T,u,w),A.r(w,this.e,B.f,w,w,new A.q(t,w,A.M(v?B.en:B.bN,B.r,1),s,w,w,B.o),w,w,w,w,B.bg,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)}}
C.bla.prototype={
C(d){var w,v=this,u=null,t=v.c.a,s=t?B.ei:B.c,r=A.p(12),q=A.M((t?B.en:B.bN).j(0.85),B.r,1),p=v.r
if(p==null)p=B.as
w=A.n(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,14,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u)
return A.r(u,A.aQ(u,B.M,!1,u,!0,B.t,u,A.aR(),v.d,u,u,u,u,u,2,A.bC(u,B.f3,u,B.tf,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.n(u,u,t?B.bt:B.br,u,u,u,u,u,u,u,u,u,u,u,B.cE,u,u,!0,u,u,u,u,u,u,u,u),v.e,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,A.W(v.f,B.bW,u,u,u,20),u,u,u,u,u,u,u,u,u,u,u,u),B.y,!0,u,!0,u,!1,u,B.am,u,u,u,u,u,u,u,u,u,v.x,v.w,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ag,u,u,u,u,u,u,u,u,u,u,u,w,!0,B.a8,u,p,u,u,u,u),B.f,u,u,new A.q(s,u,q,r,u,u,B.o),u,u,u,u,u,u,u,u)}}
C.aeX.prototype={
C(d){var w=this,v=null,u=w.c.a,t=u?B.ei:B.c,s=A.p(12),r=A.M((u?B.en:B.bN).j(0.85),B.r,1),q=A.W(B.v0,u?B.bt:B.br,v,v,v,v),p=A.n(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,14,v,v,B.a7,v,v,!0,v,v,v,v,v,v,v,v),o=u?B.ei:B.c
return A.r(v,new A.EM(A.a6c(v,o,A.c(w.f,v,v,v,v,v,v,A.n(v,v,u?B.bt:B.br,v,v,v,v,v,v,v,v,v,v,v,B.cE,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q,!1,!0,w.r,w.w,p,v,w.d,w.$ti.c),v),B.f,v,v,new A.q(t,v,r,s,v,v,B.o),v,v,v,v,B.lh,v,v,v)}}
C.bl9.prototype={
C(d){var w=new C.dy8(this)
return A.B(A.a([w.$3(D.wV,"Male",B.Qw),B.aa,w.$3(D.oC,"Female",B.Qh),B.aa,w.$3(D.zf,"Other",B.nP)],x.p),B.m,null,B.e,B.j,0,null,null)}}
C.aEc.prototype={
C(d){var w=this,v=null,u=w.c,t=u.a,s=t?B.jq:B.js,r=A.p(14),q=A.M(t?B.en:B.bN,B.r,1),p=A.c(w.d,v,v,v,v,v,v,A.n(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,13,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),o=x.p
return A.r(v,A.B(A.a([A.E(A.x(A.a([p,A.c(w.e,v,v,v,v,v,v,A.n(v,v,t?B.bt:B.br,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.B,v,B.e,B.j,0,B.p),1),new C.aKr(u,B.xb,w.f,v),B.b9,new C.aKr(u,B.i2,w.r,v)],o),B.m,v,B.e,B.j,0,v,v),B.f,v,v,new A.q(s,v,q,r,v,v,B.o),v,v,v,v,B.ek,v,v,v)}}
C.aKr.prototype={
C(d){var w,v,u,t,s=this,r=null,q=s.e,p=q!=null
if(p)w=B.bW.j(0.12)
else w=s.c.a?B.ei:B.c
v=A.p(10)
u=A.p(10)
if(p)t=B.bW
else t=(s.c.a?B.bt:B.br).j(0.4)
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,new A.a6(36,36,A.W(s.d,t,r,r,r,20),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,w,0,r,r,r,r,r,B.aj)}}
C.aeZ.prototype={
bV8(d){switch(d.a){case 0:return B.bW
case 1:return B.bG
case 2:return B.cG}},
bV9(d){switch(d.a){case 0:return"Male"
case 1:return"Female"
case 2:return"Not specified"}},
aeJ(d){var w,v,u,t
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
r.push(A.E(A.x(A.a([q,B.at,A.c(o,p,p,p,p,p,p,A.n(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,14,p,p,B.P,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.B,p,B.e,B.j,0,B.p),1))
return A.r(p,A.B(r,B.B,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(v,p,t,u,p,p,B.o),p,p,p,B.cw,B.CE,p,p,1/0)},
afZ(d,e){var w=null,v=this.e.a,u=A.c(d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.jq:B.js,s=A.p(16),r=A.M(v?B.en:B.bN,B.r,1)
return A.x(A.a([new A.C(B.a1T,u,w),A.r(w,A.x(e,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(t,w,r,s,w,w,B.o),w,w,w,w,B.bX,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)},
C(d){var w,v,u,t,s=this,r=null,q=s.d,p=s.c,o=C.hK7(q,p),n=p.c,m=s.bV8(n),l=A.bFU(p.f),k=s.e.a,j=k?B.ei:B.c,i=A.p(22),h=p.b,g=A.c(h,r,r,r,r,r,r,A.n(r,r,k?B.aQ:B.aD,r,r,r,r,r,r,r,r,18,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),B.K,r,r)
q=q.y===D.kT?"Shared family tree \xb7 view only":"Member profile"
q=A.c(q,r,r,r,r,r,r,A.n(r,r,k?B.bt:B.br,r,r,r,r,r,r,r,r,12,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),B.K,r,r)
w=A.M(m,B.r,3)
v=A.a([new A.ad(0,B.I,m.j(0.25),B.J,12)],x.V)
u=m.j(0.12)
w=A.at(A.r(r,A.hC(u,l,l==null?A.W(B.pD,m,r,r,r,48):r,r,52),B.f,r,r,new A.q(r,r,w,r,v,r,B.a6),r,r,r,r,B.ex,r,r,r),r,r,r)
v=m.j(0.14)
u=A.p(20)
t=A.M(m.j(0.45),B.r,1)
u=A.at(A.r(r,A.c(s.bV9(n),r,r,r,r,r,r,A.n(r,r,m,r,r,r,r,r,r,r,r,12,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),B.f,r,r,new A.q(v,r,t,u,r,r,B.o),r,r,r,r,B.mf,r,r,r),r,r,r)
t=x.p
h=A.a([s.Bq("Full name",h,B.nM)],t)
if(o>0)h.push(s.Bq("Child order","#"+o,B.Qn))
q=A.a([g,B.at,q,B.aO,w,B.Y,u,B.bI,s.afZ("Identity",h),B.ad,s.afZ("Life details",A.a([s.Bq("Birth date",p.w,D.aqs),s.Bq("Birth place",p.x,B.a3n),s.Bq("Date of death",p.y,D.asM),s.Bq("Occupation",p.z,Ae.QP)],t)),B.ad,s.afZ("Family links",A.a([s.Bq("1. Parent",s.aeJ(p.d),B.HN),s.Bq("2. Spouse",s.aeJ(p.e),B.I2)],t))],t)
n=p.r
if(B.a.i(n).length!==0)B.d.u(q,A.a([B.ad,s.afZ("Notes",A.a([s.Bq("Notes",n,B.lm)],t))],t))
q.push(B.bI)
q.push(A.bS(B.LJ,r,new C.dyj(d),A.br(B.b3,r,r,r,r,r,B.cB,r,new A.bc(A.p(14),B.a1),r,r,r)))
q=A.cf(A.x(q,B.al,r,B.e,B.O,0,B.p),B.t,r,B.y,r,r,B.z5,r,r,B.ah)
n=k?B.jq:B.js
h=A.M(k?B.en:B.bN,B.r,1)
return A.eW(r,j,new A.cV(B.lZ,new A.an(B.a0,r,B.ac,B.t,A.a([q,A.ao(r,A.r(r,new Am.Al(s.cBV(),"family-member-"+p.a,"en",B.b3,20,r,B.Hy,r),B.f,r,r,new A.q(n,r,h,r,r,r,B.a6),r,r,D.hII,r,r,r,r,r),r,r,r,8,8,r)],t),r),r),r,r,r,B.Hm,r,B.dh,r,new A.bc(i,B.a1),r)},
cBV(){var w,v,u=this.c,t=A.a([B.a.i(u.b)],x.s),s=B.a.i(u.w),r=s.length===0
if(!r||B.a.i(u.x).length!==0){s=!r?" on "+s:""
r=B.a.i(u.x)
r=r.length!==0?" in "+r:""
t.push("Born"+s+r)}s=B.a.i(u.y)
if(s.length!==0)t.push("Died on "+s)
s=B.a.i(u.z)
if(s.length!==0)t.push("Work: "+s)
w=this.aeJ(u.d)
if(w!=="\u2014")t.push("Parent: "+w)
v=this.aeJ(u.e)
if(v!=="\u2014")t.push("Spouse: "+v)
s=B.a.i(u.r)
if(s.length!==0)t.push(s)
return new A.X(t,new C.dyi(),x.U).aJ(0,".\n")}}
C.GP.prototype={
C(d){var w,v=this,u=null,t=v.r
if(t==null)t=v.f.a?B.bt:B.br
w=t.j(v.f.a?0.14:0.08)
return new A.C(B.qT,A.fG(A.aI(!1,B.a4,!0,A.p(8),A.aM(!1,A.p(8),!0,new A.a6(30,30,A.W(v.d,t,u,u,u,16),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,v.e,u,u,u,u,u,u,u),B.f,w,0,u,u,u,u,u,B.aj),u,v.c,u,u,u),u)}}
C.arO.prototype={
fz(){var w,v,u=this,t=x.N,s=A.S(t,x.z)
s.n(0,"marker","ngmyFamilyTreeSync")
s.n(0,"version",1)
s.n(0,"code",u.a)
s.n(0,"ownerEmail",u.b)
s.n(0,"exportedAt",u.d.ac().al())
w=u.c
v=A.U(w).k("O<1,a7<m,@>>")
w=A.A(new A.O(w,new C.cgx(),v),v.k("ak.E"))
s.n(0,"trees",w)
w=u.e
if(w.a!==0)s.n(0,"familyBooks",w.j5(w,new C.cgy(),t,x.fO))
return s}}
C.arP.prototype={
S(){return new C.aFJ(A.a([],x.bF))},
gd4(){return this.c}}
C.aFJ.prototype={
a1(){this.a3()
this.KU()},
KU(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$KU=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.cgB(t.a.c),$async$KU)
case 3:r=e
w=4
return A.b(C.Bw(t.a.c),$async$KU)
case 4:q=e
p=t.a
if(!p.r)s=p.e||J.uO(q,new C.e2y(t))
else s=!1
if(t.c==null){w=1
break}t.l(new C.e2z(t,r,s))
case 1:return A.h(u,v)}})
return A.i($async$KU,v)},
zI(d){var w=null,v=this.c
if(v==null)return
v.L(x.q).f.T(A.b6(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
LJ(d,e){return this.cKi(d,e)},
cKi(d,e){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this
var $async$LJ=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.r){w=1
break}q.l(new C.e2D(q,e))
t=3
w=6
return A.b(d.$0(),$async$LJ)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null){q.l(new C.e2E(q))
$.eJ.mU()}w=r.pop()
break
case 5:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$LJ,v)},
YW(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$YW=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.r8(r,s.c,s.e),$async$YW)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LJ(new C.e2v(t),"Preparing download\u2026"),$async$YW)
case 4:case 1:return A.h(u,v)}})
return A.i($async$YW,v)},
YZ(d){return this.bT5(d)},
bT5(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$YZ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.r8(r,s.c,s.e),$async$YZ)
case 3:if(!f||t.c==null){w=1
break}w=4
return A.b(t.LJ(new C.e2w(t,d),"Preparing file\u2026"),$async$YZ)
case 4:case 1:return A.h(u,v)}})
return A.i($async$YZ,v)},
ai_(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m
var $async$ai_=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.zL.co().Vy(B.a6Y,B.wW,!0),$async$ai_)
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
case 6:u=A.Mi()
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ai_,v)},
ZA(d){return this.c2r(d)},
c2r(d){var w=0,v=A.j(x.H),u=this
var $async$ZA=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.LJ(new C.e2x(u,d),"Restoring family trees\u2026"),$async$ZA)
case 2:return A.h(null,v)}})
return A.i($async$ZA,v)},
Zz(){var w=0,v=A.j(x.H),u,t=this,s
var $async$Zz=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ai_(),$async$Zz)
case 3:s=e
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(t.ZA(s),$async$Zz)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Zz,v)},
a3R(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3R=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.r8(r,s.c,s.e),$async$a3R)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LJ(new C.e2C(t),"Creating QR code\u2026"),$async$a3R)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a3R,v)},
a3q(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3q=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!A.HB()){t.zI("Use a phone camera to scan, or upload the backup file on desktop.")
w=1
break}s=t.c
s.toString
w=3
return A.b(A.a8(s,!1).cg(A.ek(new C.e2A(),!0,null,x.N)),$async$a3q)
case 3:r=e
w=r!=null&&B.a.i(r).length!==0?4:5
break
case 4:w=6
return A.b(t.ZA(r),$async$a3q)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$a3q,v)},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===B.H,n=o?B.C4:B.j_,m=o?D.alq:B.aQ,l=o?B.aM:B.bN,k=o?B.aQ:B.aD,j=new C.djN(n,m,l,k,o?B.bQ:B.br)
l=A.aK(p,p,p,p,A.W(B.eS,k,p,p,p,20),p,p,p,new C.e2G(d),p,p,p,p,p,p)
w=q.a.r?"Restore family tree":"Family tree sync"
w=A.fe(p,p,p,!0,!0,n,p,1,!0,p,0,!1,p,!1,p,p,l,p,!0,0,p,p,p,p,A.c(w,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,17,p,p,B.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
l=q.a
v=l.r
l=l.e
u=x.p
t=A.a([],u)
if(q.e){s=q.a.e?"Scannable backup":"2 scans max"
B.d.u(t,A.a([A.E(C.djl(!0,B.jC,B.aI,B.aI,q.r?p:q.gcAF(),j,s,"Show restore QR"),1),B.ar],u))}s=q.e
r=q.r?p:q.gcwN()
t.push(A.E(C.djl(!s,B.jD,B.b2,B.bj,r,j,"From another phone","Scan QR to restore"),1))
t=A.B(t,B.m,p,B.e,B.j,0,p,p)
r=A.a([],u)
if(q.e)B.d.u(r,A.a([A.E(C.djl(!1,B.hz,B.b3,B.bW,q.r?p:q.gbT_(),j,"Photos & books included","Download all trees"),1),B.ar],u))
s=q.a.r?"Restore shared file":"From saved file"
r.push(A.E(C.djl(!1,S.zP,B.av,B.aW,q.r?p:q.gc2o(),j,s,"Upload backup file"),1))
l=A.a([new C.bhn(v,l,p),B.lS,new C.aeb(j,"QR restore",p),B.Y,t,B.dr,new C.aeb(j,"Backup files",p),B.Y,A.B(r,B.m,p,B.e,B.j,0,p,p)],u)
if(q.e&&J.aa(q.d)>1&&q.a.f==null){v=A.a([B.lS,new C.aeb(j,"One tree",p),B.Y],u)
B.d.u(v,J.b9(q.d,new C.e2H(q,j),x.l))
B.d.u(l,v)}l=A.a([A.cj(l,p,p,AG.aoc,p,p,B.ah,!1)],u)
if(q.r){v=A.p(18)
t=A.M(B.b3.j(0.35),B.r,1)
s=A.a([new A.ad(0,B.I,B.w.j(o?0.3:0.1),B.e_,20)],x.V)
r=q.f
if(r==null)r="Working\u2026"
l.push(A.ao(24,A.bo(!0,A.r(p,A.B(A.a([D.fy1,B.bc,A.E(A.c(r,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,13,p,p,B.P,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),1)],u),B.m,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(m,p,t,v,s,p,B.o),p,p,p,p,Y.Hq,p,p,p),!0,!1,B.af,!0,!1),p,p,20,20,p,p))}return A.cc(w,n,new A.an(B.a0,p,B.ac,B.t,l,p),p,!1,!1,p,p)}}
C.djN.prototype={}
C.bhn.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w="Upload a file or scan a QR from someone who shared their tree. View only until you create your own tree."
else w=this.e?"Photos and family books stay on this device. Admin skips cloud codes.":"Full trees stay local. QR works 2 times \u2014 names & dates sync to cloud only."
v=A.p(24)
u=A.a([new A.ad(0,B.I,B.b3.j(0.32),B.kB,28)],x.V)
t=A.ao(p,A.W(B.vb,B.c.j(0.07),p,p,p,110),p,p,p,-20,-10,p)
s=B.c.j(0.16)
r=A.p(18)
q=x.p
return A.r(p,new A.an(B.a0,p,B.ac,B.t,A.a([t,new A.C(B.ag,A.B(A.a([A.r(p,D.c4q,B.f,p,p,new A.q(s,p,A.M(B.c.j(0.35),B.r,1.5),r,p,p,B.o),p,56,p,p,p,p,p,56),Z.vN,A.E(A.x(A.a([D.h_c,B.Q,A.c(w,p,p,p,p,p,p,A.n(p,p,B.c.j(0.9),p,p,p,p,p,p,p,p,13,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],q),B.B,p,B.e,B.j,0,B.p),1)],q),B.B,p,B.e,B.j,0,p,p),p)],q),p),B.f,p,p,new A.q(p,p,p,v,u,D.cc2,B.o),p,p,p,p,p,p,p,p)}}
C.aeb.prototype={
C(d){var w=null
return A.B(A.a([A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3),B.aa,A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,this.c.e,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)}}
C.bhl.prototype={
C(d){var w,v,u,t,s,r=this,q=null,p=r.x,o=A.p(18),n=A.p(18),m=r.c,l=r.y,k=l?B.aI.j(0.4):m.c
k=A.M(k,B.r,l?1.5:1)
l=l?A.a([new A.ad(0,B.I,B.aI.j(0.1),B.cZ,12)],x.V):q
w=p==null?0.45:1
v=r.w.j(0.14)
u=A.p(12)
t=r.r
s=A.M(t.j(0.35),B.r,1)
return A.aI(!1,B.a4,!0,q,A.aM(!1,o,!0,A.eM(A.d1(new A.C(E.a1r,A.x(A.a([A.r(q,A.W(r.d,t,q,q,q,22),B.f,q,q,new A.q(v,q,s,u,q,q,B.o),q,q,q,q,B.uS,q,q,q),B.ad,A.c(r.e,q,q,q,q,q,q,A.n(q,q,m.d,q,q,q,q,q,q,q,q,13,q,q,B.u,q,1.2,!0,q,q,q,q,q,q,q,q),q,q,q),B.bD,A.c(r.f,q,q,q,q,q,q,A.n(q,q,m.e,q,q,q,q,q,q,q,q,11,q,q,B.cE,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],x.p),B.B,q,B.e,B.j,0,B.p),q),w),q,new A.q(m.b,q,k,n,l,q,B.o),q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,p,q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)}}
C.bhq.prototype={
C(d){var w=this,v=null,u=A.p(18),t=A.p(18),s=w.c,r=A.M(s.c,B.r,1),q=B.b3.j(0.14),p=A.p(12),o=s.e,n=x.p
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.eM(new A.C(B.fm,A.B(A.a([A.r(v,D.c3B,B.f,v,v,new A.q(q,v,A.M(B.b3.j(0.35),B.r,1),p,v,v,B.o),v,v,v,v,B.uS,v,v,v),B.bc,A.E(A.x(A.a([A.c(w.d,v,v,v,v,v,v,A.n(v,v,s.d,v,v,v,v,v,v,v,v,v,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(""+w.e+" members",v,v,v,v,v,v,A.n(v,v,o,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],n),B.B,v,B.e,B.j,0,B.p),1),A.W(B.hz,o,v,v,v,20)],n),B.m,v,B.e,B.j,0,v,v),v),v,new A.q(s.b,v,r,t,v,v,B.o),v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v),B.f,B.L,0,v,v,v,v,v,B.aj)}}
C.a18.prototype={
S(){return new C.aFI()},
gd4(){return this.c}}
C.aFI.prototype={
a1(){this.a3()
this.aaX()},
aaX(){var w=0,v=A.j(x.H),u=this,t
var $async$aaX=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(T.b4o(u.a.c,B.EC),$async$aaX)
case 2:t=e
if(u.c!=null)u.l(new C.e2q(u,t))
return A.h(null,v)}})
return A.i($async$aaX,v)},
ajn(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$ajn=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}q.l(new C.e2r(q))
t=4
p=T.huD(q.a.d,B.EC)
if(p==null){n=A.bd("Could not read this QR code.")
throw A.V(n)}n=q.a
m=n.c
l=n.d
w=7
return A.b(T.atW(n.e,m,l,B.EC,p,n.f),$async$ajn)
case 7:if(q.c==null){r=[1]
w=5
break}q.l(new C.e2s(q))
q.c.L(x.q).f.T(D.fBC)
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
if(q.c!=null)q.l(new C.e2t(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ajn,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=p?B.wA:B.uv,n=p?B.BY:B.c,m=r.a.f,l=m>=999?"Unlimited (admin)":""+m+" scans left"
m=A.fe(q,q,q,!0,!0,o,q,1,!0,q,0,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,D.hf9,q,q,q,1,q,!0)
w=A.p(24)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.r0(q,q,!1,r.a.d,q,!0,!0,q,!1,B.c)
t=A.c(l,q,q,q,q,q,q,A.n(q,q,B.b3,q,q,q,q,q,q,q,q,q,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=x.p
w=A.E(A.r(q,A.x(A.a([B.Q,u,B.bI,t,B.Q,A.c("Scan on another phone to restore photos, family book, and all tree details. Works only 2 times total.",q,q,q,q,q,q,A.n(q,q,p?B.aR:B.ao,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s),B.m,q,B.bb,B.j,0,B.p),B.f,q,q,new A.q(n,q,v,w,q,q,B.o),q,q,q,q,B.ag,q,q,1/0),1)
v=r.a.e
v=A.c("Code: "+v,q,q,q,q,q,q,A.n(q,q,p?B.ae:B.bx,q,q,q,q,q,q,q,q,q,q,q,B.P,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
u=r.d
t=u||r.e===!0?q:r.gcwu()
if(u)u=B.W6
else u=A.W(r.e===!0?B.fW:Ak.a3f,q,q,q,q,q)
w=A.a([w,B.ad,v,B.ad,new A.a6(1/0,q,A.eh(u,q,A.c(r.e===!0?"Saved in QR Generator":"Save to QR Generator",q,q,q,q,q,q,B.cl,q,q,q),t,A.dq(q,q,q,q,q,q,q,q,q,B.b3,q,B.iV,q,q,q,new A.az(B.b3.j(0.55),1,B.r,-1),q,q,q,q)),q)],s)
if(r.e===!0)w.push(new A.C(B.hh,A.c("Labeled \u201cNGMY Family Tree\u201d in Hub \u2192 QR Code Generator \u2192 Saved. Delete it there to save a new one.",q,q,q,q,q,q,A.n(q,q,p?B.aF:B.ao,q,q,q,q,q,q,q,q,11,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),B.K,q,q),q))
w.push(B.Y)
w.push(new A.a6(1/0,q,A.bS(As.Ff,q,new C.e2u(d),A.br(B.b3,q,q,q,q,B.iV,q,q,q,q,q,q)),q))
return A.cc(m,o,new A.C(B.ag,A.x(w,B.m,q,B.e,B.j,0,B.p),q),q,!1,!1,q,q)}}
C.a19.prototype={
S(){return new C.bmC(A.Cl(B.Cr,B.pf,B.xs))}}
C.bmC.prototype={
t(){this.d.t()
this.a4()},
C(d){var w=null
return A.cc(A.fe(w,w,w,!0,!0,B.w,w,1,!0,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.h7d,w,w,w,1,w,!0),B.w,A.Ck(this.d,B.c1,new C.e2I(this,d)),w,!1,!1,w,w)}}
C.b0s.prototype={
C(d){var w=null
return A.c(this.c,w,w,w,w,w,w,A.n(w,w,w,w,w,w,w,w,"Noto Color Emoji",B.T9,w,this.d,w,w,w,w,1,!0,w,w,w,w,w,w,w,w),w,w,w)}}
C.mi.prototype={}
C.a80.prototype={
S(){return new C.bmg(null,null)}}
C.bmg.prototype={
a1(){var w=this,v=null
w.a3()
w.d=A.bs(v,B.uI,v,1,v,w)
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
this.bzo()},
C(d){var w,v,u=this,t=B.d.dw(D.a7f,new C.dP_(u),new C.dP0())
u.a.toString
w=u.d
w===$&&A.d()
v=u.e
v===$&&A.d()
return A.cDZ(A.c9(new A.hQ(A.a([w,v],x.dS)),new C.dP1(u,t),null),!0)}}
C.bmf.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this
switch(p.b){case"construction":p.b4g(d,e)
break
case"house":p.mA(d,e,D.dlC)
w=p.c
v=0.5+0.5*Math.sin(w*3.141592653589793*2)
u=e.gdi()
$.T()
t=A.L()
t.r=B.c.j(0.18+v*0.12).gp(0)
d.O(new A.k(e.a*0.5,e.b*0.38),u*(0.22+v*0.06),t)
p.mF(d,e,B.c.j(0.4),-w*3.141592653589793*2,20)
p.Cc(d,e,12)
p.zg(d,e,B.lb,5,14)
break
case"grocery":p.cls(d,e)
break
case"calculator":p.cl9(d,e)
break
case"lumber":p.clA(d,e)
break
case"kitchen":p.clv(d,e)
break
case"landscape":p.mA(d,e,D.dmd)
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
w=A.L()
w.r=B.eQ.j(0.85).gp(0)
d.ae(s,w)
p.Cc(d,e,8)
p.zg(d,e,B.ix,4,18)
break
case"plumbing":p.clK(d,e)
break
case"electrical":p.mA(d,e,D.dyN)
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
case"store":p.clU(d,e)
break
case"paint_remodel":p.clF(d,e)
break
case"roofing":p.clM(d,e)
break
case"warehouse":p.cm0(d,e)
break
case"vehicles":p.clZ(d,e)
break
case"farm":p.clm(d,e)
break
case"restaurant":p.clL(d,e)
break
case"tools":p.clX(d,e)
break
case"wallet":p.cm_(d,e)
break
case"concrete":p.clf(d,e)
break
case"blueprint":p.cl7(d,e)
break
default:p.b4g(d,e)}},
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
zg(d,e,f,g,h){var w,v,u,t,s,r,q=e.a/2,p=e.b/2,o=e.gdi()/2-h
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
b4g(d,e){var w,v=this
v.mA(d,e,D.dwY)
w=v.c
v.mF(d,e,B.c.j(0.55),w*3.141592653589793*2,12)
v.mF(d,e,B.bO.j(0.45),-w*3.141592653589793*1.4,22)
v.bQY(d,e,B.ia,w)
v.zg(d,e,B.c.j(0.7),6,8)},
bQY(d,e,f,g){var w,v,u,t,s,r
$.T()
w=A.L()
w.r=f.j(0.35).gp(0)
for(v=e.b,u=g*3.141592653589793*2,t=16+(e.a-32),s=0;s<3;++s){r=v*(0.25+s*0.22)+Math.sin(u+s)*4
d.aG(new A.a1(16,r,t,r+3),w)}},
cls(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.cxS)
for(w=l.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<6;++t){s=w+t*1.1
r=B.n.F(t,3)
q=Math.sin(s)
p=B.n.aq(t,3)
o=Math.cos(s*0.8)
n=B.n.F(t,2)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.djA[B.n.F(t,4)].j(0.85).gp(0)
d.O(new A.k(v*(0.15+r*0.28)+q*8,u*(0.18+p*0.55)+o*10),7+n*2,m)}l.mF(d,e,B.c.j(0.35),w,16)
l.zg(d,e,B.ix,5,12)},
cl9(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
i.mA(d,e,D.cy_)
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
p=A.h9(h,B.cM,h,h,h,h,B.a8,B.cg,h,B.e4,B.ci)
for(o=0;o<6;++o){n=v+o*0.9
r=D.doa[o]
q=B.c.j(0.35+0.25*Math.sin(n))
m=B.n.F(o,2)
p.sb7(0,new A.f_(r,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,q,h,h,h,h,14+m*4,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.08+B.n.F(o,3)*0.3)+Math.sin(n)*6,s*(0.12+B.n.aq(o,3)*0.62)+Math.cos(n)*5))}for(v=i.d,r=v*3.141592653589793,q=r*2,o=0;o<6;++o){n=q+o*0.85
m=D.cy2[o]
l=B.kJ.j(0.28+0.3*Math.sin(n))
k=B.n.F(o,2)
p.sb7(0,new A.f_(m,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,l,h,h,h,h,12+k*3,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.55+B.n.F(o,3)*0.12)+Math.cos(n)*7,s*(0.08+B.n.aq(o,3)*0.38)+Math.sin(n)*6))}i.mF(d,e,B.c.j(0.35),w*1.5,14)
i.mF(d,e,B.eZ.j(0.55),-v*3.141592653589793*2,8)
i.mF(d,e,B.ol.j(0.4),r*2.8,22)
i.zg(d,e,B.po,8,10)
i.Cc(d,e,14)
for(w=v*0.35,t-=12,o=0;o<4;++o){j=s*B.h.F(w+o*0.22,0.9)
$.T()
v=new A.ar(B.U,B.T,B.W,B.X,B.V)
v.r=B.c.j(0.08+0.06*Math.sin(q+o)).gp(0)
v.c=1.2
d.ag(new A.k(12,j),new A.k(t,j),v)}},
clA(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,O.aCm)
for(w=o.c*3.141592653589793*2,v=e.b*0.14,u=20+(e.a-40),t=0;t<5;++t){s=Math.sin(w+t*0.7)
r=v+t*v
q=A.bv(new A.a1(20,r,u,r+10),B.h8)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=A.ap(B.h0,B.nn,(s+1)/2).gp(0)
d.ap(q,p)}o.mF(d,e,B.h0.j(0.35),w,15)
o.Cc(d,e,8)},
clv(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.dk8)
for(w=l.c,v=w*3.141592653589793*2,u=e.a,t=e.b,s=0;s<8;++s){r=v+s*0.75
q=(Math.sin(r)+1)/2
p=B.h.F(s*0.11,0.85)
o=Math.sin(r*1.3)
n=B.h.F(s*0.13,0.7)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.25+q*0.55).gp(0)
d.O(new A.k(u*(0.1+p)+o*12,t*(0.15+n)),2+q*3,m)}l.mF(d,e,B.bO.j(0.4),-w*3.141592653589793*2.2,11)
l.zg(d,e,B.qr,4,14)},
clK(d,e){var w,v,u,t,s,r,q,p,o,n=this
n.mA(d,e,D.d6Y)
for(w=e.a,v=Math.abs(w),u=e.b,t=Math.abs(u),s=n.c*0.08,w/=2,u*=0.55,r=0;r<3;++r){q=Math.min(v,t)
p=B.h.F(s,0.12)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=2
o.r=B.c.j(0.45-r*0.12).gp(0)
d.O(new A.k(w,u),q*(0.12+r*0.14+p),o)}n.zg(d,e,B.uy,6,12)
n.mF(d,e,B.c.j(0.3),-n.d*3.141592653589793*2,18)},
clU(d,e){var w,v,u,t,s,r,q,p=this
p.mA(d,e,D.cLW)
for(w=p.c*3.141592653589793*2,v=e.a-28,u=v/4-4,t=0;t<4;++t){s=Math.sin(w+t*1.5)
r=14+t*v/4
r=A.bv(new A.a1(r,14,r+u,22),B.ka)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.fK,B.bO,(s+1)/2).gp(0)
d.ap(r,q)}p.mF(d,e,B.c.j(0.3),w,16)
p.Cc(d,e,8)
p.zg(d,e,B.yC,5,13)},
clF(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.ddX)
for(w=this.c,v=e.a,u=e.b,t=0;t<4;++t){s=B.h.F(w+t*0.2,1)
r=v*(0.18+t*0.18)
q=u*(0.15+s*0.55)
q=A.bv(new A.a1(r,q,r+8,q+(18+s*22)),B.ip)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=[B.iv,B.dM,B.bO,B.em][t].j(0.85).gp(0)
d.ap(q,r)}this.mF(d,e,B.c.j(0.45),w*3.141592653589793*2.5,13)},
clM(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.daZ)
for(w=e.b,v=this.c*0.35,u=e.a,t=0;t<8;++t){s=w*(0.12+B.h.F(v+t*0.12,0.75))
r=B.n.F(t,4)*0.22
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.25).gp(0)
q.c=1.5
d.ag(new A.k(u*(0.1+r),s),new A.k(u*(0.18+r),s+10),q)}this.zg(d,e,B.cI,7,11)},
cm0(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.cOO)
for(w=this.c,v=w*3.141592653589793*2,u=e.b*0.55,t=e.a-44,s=0;s<4;++s){r=v+s
q=22+s*16
p=u-s*14+Math.sin(r)*4
p=A.bv(new A.a1(q,p,q+(t-s*8),p+16),B.h8)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.cI,B.aQ,(Math.sin(r)+1)/2).gp(0)
d.ap(p,q)}this.mF(d,e,B.c.j(0.35),-w*3.141592653589793*1.8,15)},
clZ(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dDw)
for(w=e.a,v=this.c*0.45,u=e.b,t=0;t<5;++t){s=w*(B.h.F(v+t*0.18,1.1)-0.05)
r=u*(0.62+B.n.F(t,2)*0.08)
r=A.bv(new A.a1(s,r,s+28,r+8),B.h8)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.35+t*0.08).gp(0)
d.ap(r,q)}this.Cc(d,e,6)},
clm(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.diw)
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
clL(d,e){var w,v,u,t,s,r,q=this
q.mA(d,e,D.dlq)
for(w=q.c*3.141592653589793*2,v=e.a,u=e.b*0.42,t=0;t<4;++t){s=A.bX(new A.k(v*(0.28+t*0.16),u+Math.sin(w+t*0.9)*8),18,10)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.22).gp(0)
d.c3(s,r)}q.zg(d,e,B.qr,5,16)
q.Cc(d,e,7)},
clX(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dAE)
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
cm_(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dEk)
for(w=o.c*3.141592653589793,v=w*2,u=e.a,t=e.b,s=0;s<5;++s){r=(Math.sin(v+s*1.2)+1)/2
q=u*(0.2+s*0.03)
p=t*(0.28+r*0.08)
p=A.bv(new A.a1(q,p,q+36,p+22),B.ka)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.ix,B.os,r).gp(0)
d.ap(p,q)}o.Cc(d,e,9)
o.mF(d,e,B.c.j(0.4),w*2.2,12)},
clf(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.drl)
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
cl7(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dmB)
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
this.mF(d,e,B.lb.j(0.45),-r*3.141592653589793*2,11)},
aH(d){return d.c!==this.c||d.d!==this.d||d.b!==this.b}}
C.auG.prototype={
a1_(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a1_=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.aSD(),$async$a1_)
case 3:r=e
if(r==null){w=1
break}s=t.c
w=s!=null&&s!==r?4:5
break
case 4:w=6
return A.b(C.aa8(s),$async$a1_)
case 6:case 5:t.d.$1(r)
case 1:return A.h(u,v)}})
return A.i($async$a1_,v)},
ai0(d){return this.coh(d)},
coh(d){var w=0,v=A.j(x.H),u=this,t
var $async$ai0=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.ix9(d),$async$ai0)
case 2:t=f
if(t!=null)u.d.$1(t)
return A.h(null,v)}})
return A.i($async$ai0,v)},
C(d){var w,v,u=null,t=A.Q(d),s=this.c,r=s!=null&&B.a.i(s).length!==0
s=r?s:"ngmy:thumb:construction"
t=t.ax.a===B.H?B.jq:B.js
w=x.p
v=A.a([C.aSW(!0,B.ub,1/0,B.pG,u,s,1/0)],w)
if(!r)v.push(new A.bQ(new A.q(u,u,u,u,u,new A.ab(B.aZ,B.b1,B.x,A.a([B.L,B.w.j(0.35)],x.O),u,u),B.o),B.bl,new A.bJ(B.aZ,u,u,new A.C(B.tb,A.c("Pick a theme or your own photo",u,u,u,u,u,u,A.n(u,u,B.c.j(0.92),u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,B.aDl,u,u),u,u,u),u),u),u))
v.push(A.ao(8,A.B(A.a([A.E(A.dp(D.bYb,u,D.fWt,new C.cpO(this,d),A.br(B.b3,u,u,u,B.c,u,B.jv,u,u,u,u,B.cy)),1),B.aa,A.E(A.eh(D.c5D,u,D.hac,this.gcfa(),A.dq(u,u,B.w.j(0.35),u,u,u,u,u,u,B.c,u,u,B.jv,u,u,D.b7K,u,u,u,B.cy)),1)],w),B.m,u,B.e,B.j,0,u,u),u,u,8,8,u,u))
return new A.h5(1.7777777777777777,A.aI(!1,B.a4,!0,B.ub,new A.an(B.a0,u,B.b_,B.t,v,u),B.ap,t,0,u,u,u,u,u,B.aj),u)}}
C.aNL.prototype={
aY(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.aVT.prototype={}
C.aVS.prototype={}
C.aTW.prototype={}
C.a_M.prototype={
S(){return new C.aB0()}}
C.aB0.prototype={
a1(){var w,v,u=this
u.a3()
u.a.toString
w=new A.bi("",B.b7,B.aN)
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
if(w.length===0){u.c.L(x.q).f.T(D.fC5)
return}t=u.c
t.toString
v=u.e
A.a8(t,!1).P(new C.aVT(w,v))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.Q(d).ax.a===B.H,l=m?B.ei:B.c,k=A.p(20),j=A.r(n,D.c5j,B.f,n,n,new A.q(B.b3.j(0.15),n,n,A.p(12),n,n,B.o),n,44,n,n,n,n,n,44),i=A.c("Create Project",n,n,n,n,n,n,A.n(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,18,n,n,B.u,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.E(A.x(A.a([i,B.bD,A.c("Add a thumbnail and budget items after creating.",n,n,n,n,n,n,A.n(n,n,m?B.bt:B.br,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.B,n,B.e,B.j,0,B.p),1)
j=A.B(A.a([j,B.bc,i,A.aK(n,n,n,n,A.W(B.cF,m?B.bt:B.br,n,n,n,n),n,n,n,new C.daR(d),n,n,n,n,n,n)],h),B.m,n,B.e,B.j,0,n,n)
i=A.c("Project thumbnail (16:9)",n,n,n,n,n,n,A.n(n,n,m?B.bt:B.br,n,n,n,n,n,n,n,n,12,n,n,B.P,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
w=A.c("Full animated preview \u2014 use Themes or Your photos below",n,n,n,n,n,n,A.n(n,n,m?B.bt:B.br,n,n,n,n,n,n,n,n,11,n,n,B.cE,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
v=C.huU(new C.daS(o),o.e)
u=o.d
u===$&&A.d()
t=A.n(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,n,n,n,B.a7,n,n,!0,n,n,n,n,n,n,n,n)
s=m?B.jq:B.js
r=A.p(12)
q=A.p(12)
p=m?B.en:B.bN
t=A.aQ(n,B.M,!0,n,!0,B.t,n,A.aR(),u,n,n,n,n,n,2,A.bC(n,new A.b7(4,r,B.dB),n,n,n,n,n,n,!0,new A.b7(4,q,new A.az(p,1,B.r,-1)),n,n,n,n,n,s,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Kitchen remodel, Wedding, etc.",n,n,n,n,n,n,n,n,"Project name",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.y,!0,n,!0,n,!1,n,B.am,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new C.daT(o),n,!1,n,n,!1,n,!0,n,B.ag,n,n,n,n,n,n,n,n,n,n,n,t,!0,B.a8,n,A2.Lb,n,n,n,n)
u=m?B.aQ:B.aD
m=m?B.en:B.bN
return A.eW(n,l,new A.cV(B.lZ,A.cf(A.x(A.a([j,B.aO,i,B.at,w,B.Q,v,B.aO,t,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.daU(d),A.dq(n,n,n,n,n,n,n,n,n,u,n,n,B.cB,n,new A.bc(A.p(12),B.a1),new A.az(m,1,B.r,-1),n,n,n,n)),1),B.ar,A.E(A.bS(D.hat,n,o.ga4a(),A.br(B.b3,n,n,n,B.c,n,B.cB,n,new A.bc(A.p(12),B.a1),n,n,n)),1)],h),B.m,n,B.e,B.j,0,n,n)],h),B.B,n,B.e,B.O,0,B.p),B.t,n,B.y,n,n,B.CO,n,n,B.ah),n),n,n,n,B.CP,n,B.dh,n,new A.bc(k,B.a1),n)}}
C.a_L.prototype={
S(){return new C.aB_()}}
C.aB_.prototype={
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
if(w.length===0){this.c.L(x.q).f.T(D.fzI)
return}v=this.c
v.toString
A.a8(v,!1).P(new C.aVS(w))},
C(d){var w,v,u,t,s,r,q=null,p=A.Q(d).ax.a===B.H,o=p?B.ei:B.c,n=A.p(20),m=A.r(q,D.c1Q,B.f,q,q,new A.q(B.bW.j(0.15),q,q,A.p(12),q,q,B.o),q,44,q,q,q,q,q,44),l=A.c("Create Family Tree",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),k=x.p
l=A.E(A.x(A.a([l,B.bD,A.c("Build generations with photos, notes, and profiles.",q,q,q,q,q,q,A.n(q,q,p?B.bt:B.br,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],k),B.B,q,B.e,B.j,0,B.p),1)
m=A.B(A.a([m,B.bc,l,A.aK(q,q,q,q,A.W(B.cF,p?B.bt:B.br,q,q,q,q),q,q,q,new C.daN(d),q,q,q,q,q,q)],k),B.m,q,B.e,B.j,0,q,q)
l=B.b3.j(p?0.12:0.08)
w=A.p(12)
v=A.M(B.b3.j(0.25),B.r,1)
u=A.W(B.aqd,B.b3.j(0.9),q,q,q,18)
l=A.r(q,A.B(A.a([u,B.ar,A.E(A.c("Example: Historia ya M'Bembe",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),1)],k),B.m,q,B.e,B.j,0,q,q),B.f,q,q,new A.q(l,q,v,w,q,q,B.o),q,q,q,q,B.bH,q,q,1/0)
w=this.d
w===$&&A.d()
v=A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,q,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q)
u=p?B.jq:B.js
t=A.p(12)
s=A.p(12)
r=p?B.en:B.bN
v=A.aQ(q,B.M,!0,q,!0,B.t,q,A.aR(),w,q,q,q,q,q,2,A.bC(q,new A.b7(4,t,B.dB),q,q,q,q,q,q,!0,new A.b7(4,s,new A.az(r,1,B.r,-1)),q,q,q,q,q,u,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"Enter your family name or title",q,q,q,q,q,q,q,q,"Family tree name",!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.y,!0,q,!0,q,!1,q,B.am,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,q,q,new C.daO(this),q,!1,q,q,!1,q,!0,q,B.ag,q,q,q,q,q,q,q,q,q,q,q,v,!0,B.a8,q,B.l3,q,q,q,q)
w=p?B.aQ:B.aD
p=p?B.en:B.bN
return A.eW(q,o,new A.cV(B.lZ,A.cf(A.x(A.a([m,B.aO,l,B.ay,v,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.daP(d),A.dq(q,q,q,q,q,q,q,q,q,w,q,q,B.cB,q,new A.bc(A.p(12),B.a1),new A.az(p,1,B.r,-1),q,q,q,q)),1),B.ar,A.E(A.bS(D.hhl,q,this.ga4a(),A.br(B.bW,q,q,q,B.c,q,B.cB,q,new A.bc(A.p(12),B.a1),q,q,q)),1)],k),B.m,q,B.e,B.j,0,q,q)],k),B.B,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.CO,q,q,B.ah),q),q,q,q,B.CP,q,B.dh,q,new A.bc(n,B.a1),q)}}
C.a_b.prototype={
S(){return new C.azC()}}
C.azC.prototype={
a1(){var w,v=this
v.a3()
w=$.aA()
v.d!==$&&A.aV()
v.d=new A.aw(B.az,w)
v.e!==$&&A.aV()
v.e=new A.aw(new A.bi("1",B.b7,B.aN),w)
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
gal1(){var w=this.f
w===$&&A.d()
w=A.cK(B.a.i(w.a.a))
return w==null?0:w},
gb6Z(){var w,v=this.w
if(v==="other"){v=this.r
v===$&&A.d()
w=B.a.i(v.a.a)
return w.length===0?"units":w}return v},
aRn(d){var w,v=B.h.D(this.gKP()+d,0.25,999999),u=B.h.b8(v),t=this.e
t===$&&A.d()
if(v===u)u=B.n.v(B.h.M(v))
else{u=B.h.a7(v,2)
w=A.af("\\.?0+$",!0,!1,!1,!1)
u=A.aE(u,w,"")}t.sb7(0,u)
this.l(new C.cI3())},
aAp(d,e,f,g){var w=null,v=g!=null?A.W(g,B.b3,w,w,w,20):w,u=d.a,t=u?B.jq:B.js,s=A.p(14),r=A.p(14)
u=u?B.en:B.bN
return A.bC(w,new A.b7(4,s,B.dB),w,B.bH,w,w,w,w,!0,new A.b7(4,r,new A.az(u,1,B.r,-1)),w,w,w,w,w,t,!0,w,w,w,w,new A.b7(4,A.p(14),B.afe),w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,e,!0,!0,!1,w,v,w,w,w,w,w,w,w,w,w,w,w,w)},
cfb(d,e,f){return this.aAp(d,e,f,null)},
Lw(){var w,v,u,t,s=this,r=s.d
r===$&&A.d()
w=B.a.i(r.a.a)
if(s.gal1()<=0){s.c.L(x.q).f.T(D.fDY)
return}r=s.c
r.toString
v=s.gKP()
u=s.gal1()
t=s.gb6Z()
A.a8(r,!1).P(new C.aTW(w,v,u,t))},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.ul(n),l=n?B.ei:B.c,k=A.p(24),j=x.O,i=A.a([B.b3.j(0.22),B.bW.j(0.14)],j),h=A.p(14)
i=A.r(o,D.bW6,B.f,o,o,new A.q(o,o,A.M(B.b3.j(0.35),B.r,1),h,o,new A.ab(B.a5,B.a9,B.x,i,o,o),B.o),o,48,o,o,o,o,o,48)
h=A.c("Add Budget Item",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,19,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
w=x.p
h=A.E(A.x(A.a([h,B.bD,A.c("Amount required \xb7 name optional",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,12,o,o,B.cE,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1)
i=A.B(A.a([i,B.bc,h,A.aK(o,o,o,o,A.W(B.cF,n?B.bt:B.br,o,o,o,o),o,o,o,new C.cI9(d),o,o,o,o,o,o)],w),B.m,o,B.e,B.j,0,o,o)
h=p.d
h===$&&A.d()
v=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o)
v=A.aQ(o,B.M,!0,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.aAp(m,"Item name (optional)","Lumber, paint, labor\u2026",B.Qu),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,A2.Lb,o,o,o,o)
h=A.c("Units",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,12,o,o,B.F,o,o,!0,o,0.3,o,o,o,o,o,o),o,o,o)
u=n?B.jq:B.js
t=A.p(14)
s=A.M(n?B.en:B.bN,B.r,1)
r=A.aK(o,o,o,o,A.W(B.xb,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cIa(p),o,o,o,o,o,B.cy)
q=p.e
q===$&&A.d()
q=A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),q,o,o,o,o,o,2,D.c74,B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cIb(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),!0,B.K,o,B.as,o,o,o,o)
u=A.r(o,A.B(A.a([r,new A.a6(52,o,q,o),A.aK(o,o,o,o,A.W(B.i2,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cIc(p),o,o,o,o,o,B.cy)],w),B.m,o,B.e,B.O,0,o,o),B.f,o,o,new A.q(u,o,s,t,o,o,B.o),o,o,o,o,o,o,o,o)
t=p.f
t===$&&A.d()
s=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o)
s=A.B(A.a([u,B.ar,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),t,o,o,o,o,o,2,p.aAp(m,"Amount","0.00",B.ku),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cId(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,s,!0,B.a8,o,B.as,o,o,o,o),1)],w),B.B,o,B.e,B.j,0,o,o)
t=x.gv
u=A.A(new A.O(D.dew,new C.cIe(p,m),t),t.k("ak.E"))
i=A.a([i,B.bI,v,B.ay,h,B.Q,s,B.ad,A.bY(B.bE,u,B.bp,o,6,6)],w)
if(p.w==="other"){h=p.r
h===$&&A.d()
v=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
B.d.u(i,A.a([B.Y,A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.cfb(m,"Custom unit","rolls, sheets, trips\u2026"),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cIf(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,B.l3,o,o,o,o)],w))}i.push(B.aO)
h=B.b3.j(n?0.18:0.1)
j=A.a([h,B.bW.j(n?0.12:0.06)],j)
h=A.p(16)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.c("Line total",o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,11,o,o,B.P,o,o,!0,o,0.4,o,o,o,o,o,o),o,o,o)
t=p.gKP()===B.h.b8(p.gKP())?B.h.M(p.gKP()):p.gKP()
s=p.gb6Z()
r=A.Bz(p.gal1())
i.push(A.r(o,A.B(A.a([A.E(A.x(A.a([u,B.at,A.c(A.v(t)+" "+s+" \xd7 "+r,o,o,o,o,o,o,A.n(o,o,n?B.bt:B.br,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1),C.bGG(p.gKP()*p.gal1(),B.b5,!1,B.u)],w),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(o,o,v,h,o,new A.ab(B.a5,B.a9,B.x,j,o,o),B.o),o,o,o,o,B.jx,o,o,o))
i.push(B.bI)
j=A.p(14)
h=n?B.en:B.bN
h=A.dq(o,o,o,o,o,o,o,o,o,o,o,o,B.cB,o,new A.bc(j,B.a1),new A.az(h,1,B.r,-1),o,o,o,o)
i.push(A.B(A.a([A.E(A.ec(A.c("Cancel",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),new C.cIg(d),h),1),B.ar,A.E(A.dp(D.atR,o,D.hdl,p.ga4a(),A.br(B.b3,o,o,0,B.c,o,B.cB,o,new A.bc(A.p(14),B.a1),o,o,o)),2)],w),B.m,o,B.e,B.j,0,o,o))
return A.eW(o,l,new A.cV(B.MJ,A.cf(A.x(i,B.al,o,B.e,B.O,0,B.p),B.t,o,B.y,o,o,A5.uQ,o,o,B.ah),o),o,o,o,B.P7,o,B.dh,o,new A.bc(k,B.a1),o)}}
C.a2X.prototype={
S(){return new C.bz2()}}
C.bz2.prototype={
a1(){var w,v,u=this
u.a3()
w=u.a.e
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(new A.bi(w,B.b7,B.aN),v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=r?B.ei:B.c,p=A.p(20),o=t.a.c
o=A.c(o,s,s,s,s,s,s,A.n(s,s,r?B.aQ:B.aD,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
w=t.d
w===$&&A.d()
v=A.n(s,s,r?B.aQ:B.aD,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s)
u=t.a.d
r=r?B.jq:B.js
v=A.aQ(s,B.M,!0,s,!0,B.t,s,A.aR(),w,s,s,s,s,s,2,A.bC(s,new A.b7(4,A.p(12),B.dB),s,s,s,s,s,s,!0,s,s,s,s,s,s,r,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,u,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.y,!0,s,!0,s,!1,s,B.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,new C.fn4(t,d),s,!1,s,s,!1,s,!0,s,B.ag,s,s,s,s,s,s,s,s,s,s,s,v,!0,B.a8,s,B.as,s,s,s,s)
u=A.E(A.ec(B.dF,new C.fn5(d),s),1)
r=A.br(B.bW,s,s,s,s,s,s,s,s,s,s,s)
w=x.p
return A.eW(s,q,new A.C(B.CO,A.x(A.a([o,B.ay,v,B.aO,A.B(A.a([u,B.ar,A.E(A.bS(A.c(t.a.f,s,s,s,s,s,s,s,s,s,s),s,new C.fn6(t,d),r),1)],w),B.m,s,B.e,B.j,0,s,s)],w),B.m,s,B.e,B.O,0,B.p),s),s,s,s,s,s,B.dh,s,new A.bc(p,B.a1),s)}}
C.adc.prototype={
a8(){return"WorksheetFrameStyle."+this.b}}
C.GD.prototype={
S(){return new C.bz0(null,null)}}
C.bz0.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,D.bD_,null,1,null,v)
w.dB(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBC()},
gbDe(){switch(this.a.r.a){case 1:return A.a([B.b3,B.bW,B.b5],x.O)
case 2:return A.a([B.bs,B.b3,B.b5],x.O)
case 3:return A.a([B.aI,B.ck,B.jS],x.O)
case 4:return A.a([B.fz,B.bW,B.fp],x.O)
case 0:return A.a([B.b3,B.bW,B.b5],x.O)}},
C(d){var w=A.Q(d),v=this.d
v===$&&A.d()
return new A.dS(A.c9(v,new C.fn2(this,new C.ul(w.ax.a===B.H)),null),null)}}
C.azv.prototype={
S(){return new C.bz1(null,null)}}
C.bz1.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,B.oy,null,1,null,v)
w.dB(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBD()},
C(d){var w=this.d
w===$&&A.d()
return A.c9(w,new C.fn3(this),null)}}
C.bz_.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this,o=e.a
if(o<8||e.b<8)return
w=p.c
v=A.bv(new A.a1(1.5,1.5,1.5+(o-3),1.5+(e.b-3)),new A.aL(w,w))
u=new A.aG($.T().r,B.ai,null,null,A.a([],x.v))
u.E(new A.jn(v))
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
w=A.zH(u)
t=A.a([],x.Z)
w=new A.uW(w,!1,t)
for(o=p.b,s=-o*0.85;w.A();){r=w.c
if(r===0||w.f)A.bf(A.jS(y.B));--r
q=new A.BX(w,r)
w.jX()
r=t[r].b
r===$&&A.d()
r=r.a.length()
p.aV0(d,q,r,o,0,0.2,4.2,0.92)
p.aV0(d,q,r,s,0.52,0.11,3.2,0.58)}},
aV0(d,e,f,g,h,i,j,k){var w,v,u,t=B.h.F(g+h,1)*f,s=A.hSJ(e.a.a,e,t,t+f*i,!0),r=A.aif(s.gll().a.getBounds())
$.T()
w=A.L()
w.b=B.ab
w.c=j
w.d=B.bF
w.f=!0
v=this.f
u=k*this.e
w.san(new A.ab(B.a5,B.a9,B.x,A.a([v[0].j(0),v[0].j(u),v[1].j(u),v[0].j(0)],x.O),B.J_,null).aC(0,r))
d.ae(s,w)},
aH(d){return d.b!==this.b||d.d!==this.d}}
C.aPN.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.aPO.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
C.ul.prototype={}
C.auF.prototype={
S(){return new C.aHc()},
ge4(){return this.c}}
C.aHc.prototype={
a1(){var w=this
w.a3()
w.d=w.a.d
w.aiQ()},
t(){var w=this.a.c,v=this.d
v===$&&A.d()
C.Ms(w,v)
this.a4()},
aiQ(){var w=0,v=A.j(x.H),u=this,t,s
var $async$aiQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.bFa(t.c,t.d.a),$async$aiQ)
case 2:s=e
if(s!=null&&u.c!=null)u.l(new C.eVn(u,s))
return A.h(null,v)}})
return A.i($async$aiQ,v)},
Ry(){var w=0,v=A.j(x.H),u=this,t,s
var $async$Ry=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.l(new C.eVe(u))
t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.Ms(t,s),$async$Ry)
case 2:if(u.c!=null)u.l(new C.eVf(u))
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
return A.b(A.cp(null,null,!0,null,new C.eVl(t,new C.ul(p.ax.a===B.H)),s,null,!0,!0,x.T),$async$S3)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.d
p===$&&A.d()
q=p.c
w=q!=null&&q!==r?4:5
break
case 4:w=6
return A.b(C.aa8(q),$async$S3)
case 6:case 5:t.l(new C.eVm(t,r))
w=7
return A.b(t.Ry(),$async$S3)
case 7:case 1:return A.h(u,v)}})
return A.i($async$S3,v)},
X7(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$X7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(C.iwV(r),$async$X7)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.eV9(t,new C.rG(B.n.v(1000*Date.now()),s.a,s.b,s.c,s.d)))
w=4
return A.b(t.Ry(),$async$X7)
case 4:case 1:return A.h(u,v)}})
return A.i($async$X7,v)},
ckf(){var w,v,u=this,t=u.c
t.toString
w=u.a.c
v=u.d
v===$&&A.d()
C.hK3(t,new C.eVd(u),w,v)},
acH(d){var w=null,v=B.c.j(d?0.85:0.55)
return A.r(w,w,B.f,w,w,new A.q(w,w,new A.bD(new A.az(v,2.5,B.r,-1),B.a1,B.a1,new A.az(B.c.j(d?0.85:0.55),2.5,B.r,-1)),D.b7z,w,w,B.o),w,22,w,w,w,w,w,22)},
abJ(d){return this.bPd(d)},
bPd(d){var w=0,v=A.j(x.H),u=this
var $async$abJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:u.l(new C.eVc(u,d))
w=2
return A.b(u.Ry(),$async$abJ)
case 2:return A.h(null,v)}})
return A.i($async$abJ,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.Q(a2).ax.a===B.H,e=f?B.c4:B.j_,d=A.p(8),a0=A.W(A0.a3_,f?B.bt:B.br,g,g,g,16),a1=x.p
a0=A.aM(!1,d,!0,new A.C(B.Hw,A.B(A.a([a0,B.b9,A.c("Back to Projects",g,g,g,g,g,g,A.n(g,g,f?B.bt:B.br,g,g,g,g,g,g,g,g,g,g,g,B.a7,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1),B.m,g,B.e,B.O,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.eVo(h,a2),g,g,g,g,g,g,g)
d=h.d
d===$&&A.d()
d=d.c
if(d!=null&&B.a.Z(d,"ngmy:thumb:"))d=new A.an(B.a0,g,B.b_,B.t,A.a([A.bB(A.p(22),C.aSW(!0,A.p(22),1/0,B.pG,g,d,1/0),B.ap),A.ao(10,A.dp(D.c_N,g,D.hfF,h.gb4X(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hj,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g)
else{d=A.p(22)
w=x.V
v=A.a([new A.ad(0,B.I,B.b3.j(f?0.5:0.38),B.f5,22),new A.ad(-4,B.I,B.bW.j(0.2),B.J,32)],w)
u=A.p(17)
t=A.M(B.c.j(0.45),B.r,1.2)
w=A.a([new A.ad(-2,B.I,B.c.j(0.18),B.J,10)],w)
s=A.p(16)
r=h.d
v=A.r(g,A.r(g,A.bB(s,new A.an(B.a0,g,B.b_,B.t,A.a([C.aSW(!0,A.p(16),1/0,B.PU,g,r.c,1/0),new A.bQ(new A.q(g,g,g,g,g,new A.ab(B.aZ,B.b1,B.x,A.a([B.c.j(0.06),B.L,B.w.j(0.22)],x.O),g,g),B.o),B.bl,g,g),A.ao(g,h.acH(!0),g,g,8,g,8,g),A.ao(g,A.cEI(h.acH(!0),!0,!1),g,g,g,8,8,g),A.ao(8,A.cEI(h.acH(!1),!1,!0),g,g,8,g,g,g),A.ao(8,A.cEI(h.acH(!1),!0,!0),g,g,g,8,g,g),A.ao(10,A.dp(D.bWJ,g,D.h9c,h.gb4X(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hj,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,t,u,w,g,B.o),g,g,g,g,g,g,g,g),B.f,g,g,new A.q(g,g,g,d,v,D.c8J,B.o),g,g,g,g,B.nK,g,g,g)
d=v}w=h.d
w=A.c(w.b,g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,22,g,g,B.u,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
q=h.d.d.length
v=A.p(22)
u=x.O
u=f?A.a([D.bi8,B.oj,B.i0],u):A.a([B.b5,B.b3,B.bW],u)
t=x.V
s=A.a([new A.ad(0,B.I,B.b3.j(f?0.45:0.35),B.f5,24)],t)
r=A.p(22)
p=A.ao(g,A.W(B.lI,B.c.j(0.08),g,g,g,120),g,g,g,-24,-24,g)
o=B.c.j(0.16)
n=A.p(20)
m=A.M(B.c.j(0.22),B.r,1)
l=q===1?"item":"items"
n=A.a([A.B(A.a([A.r(g,A.c(""+q+" "+l,g,g,g,g,g,g,A.n(g,g,B.c.j(0.92),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,0.3,g,g,g,g,g,g),g,g,g),B.f,g,g,new A.q(o,g,m,n,g,g,B.o),g,g,g,g,B.hx,g,g,g)],a1),B.m,g,B.e,B.j,0,g,g),B.ay,A.c("PROJECT TOTAL",g,g,g,g,g,g,A.n(g,g,B.c.j(0.75),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,1.4,g,g,g,g,g,g),g,g,g),B.ak,C.bGG(h.d.gyi(),B.c,!0,B.u)],a1)
if(q>0)B.d.u(n,A.a([B.Q,A.c("Sum of all budget line items",g,g,g,g,g,g,A.n(g,g,B.c.j(0.65),g,g,g,g,g,g,g,g,11,g,g,B.cE,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1))
o=A.E(A.x(n,B.B,g,B.e,B.j,0,B.p),1)
n=A.p(14)
m=A.p(14)
l=B.c.j(0.12)
k=A.M(B.hg.j(0.75),B.r,1.6)
t=A.a([new A.ad(0,B.I,B.aI.j(0.28),B.cZ,14)],t)
j=B.aI.j(0.22)
i=A.p(10)
u=A.r(g,A.bB(r,new A.an(B.a0,g,B.ac,B.t,A.a([p,new A.C(D.bHQ,A.B(A.a([o,B.ar,A.aI(!1,B.a4,!0,g,A.aM(!1,n,!0,A.eM(new A.C(B.wP,A.x(A.a([A.r(g,D.atr,B.f,g,g,new A.q(j,g,A.M(B.aI.j(0.5),B.r,1),i,g,g,B.o),g,g,g,g,B.ct,g,g,g),B.hE,D.fZg],a1),B.m,g,B.e,B.O,0,B.p),g),g,new A.q(l,g,k,m,t,g,B.o),g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,h.gcke(),g,g,g,g,g,g,g),B.f,B.L,0,g,g,g,g,g,B.aj)],a1),B.m,g,B.e,B.j,0,g,g),g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,g,v,s,new A.ab(B.aC,B.aH,B.x,u,g,g),B.o),g,g,g,g,g,g,g,g)
s=h.d.d.length
d=A.a([new A.h5(1.7777777777777777,d,g),B.aO,w,B.Q,u,B.bI,A.B(A.a([A.c("Budget Items ("+s+")",g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,16,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.b6,A.dp(Ag.a4E,g,D.fX5,h.gbDI(),A.br(B.b3,g,g,g,B.c,g,B.hk,g,new A.bc(A.p(12),B.a1),g,g,g))],a1),B.m,g,B.e,B.j,0,g,g),B.ad],a1)
w=h.d.d
if(w.length===0){w=f?B.ei:B.c
v=A.p(14)
u=A.M(f?B.en:B.bN,B.r,1)
t=A.W(B.a3q,f?B.bt:B.br,g,g,g,48)
s=A.c("No budget items yet",g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,g,g,g,B.P,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
d.push(A.r(g,A.x(A.a([t,B.Y,s,B.ak,A.c("Add item names, units, and prices to track spending.",g,g,g,g,g,g,A.n(g,g,f?B.bt:B.br,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),B.K,g,g)],a1),B.m,g,B.e,B.j,0,B.p),B.f,g,g,new A.q(w,g,u,v,g,g,B.o),g,g,g,g,B.pz,g,g,1/0))}else B.d.u(d,new A.O(w,new C.eVp(h,new C.ul(f)),A.U(w).k("O<1,w>")))
if(h.e)d.push(new A.C(B.yZ,A.at(A.of(g,f?B.bt:B.br,g,g,g,g,g,g,g,g),g,g,g),g))
return A.cc(g,e,A.bo(!0,A.x(A.a([new A.C(A1.CG,a0,g),A.E(A.cf(A.x(d,B.B,g,B.e,B.j,0,B.p),B.t,g,B.y,g,g,E.z6,g,g,B.ah),1)],a1),B.B,g,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),g,!1,!1,g,g)},
bHj(d,e){var w,v,u=null,t=d.b,s=B.a.i(t).length===0,r=e.a,q=r?B.ei:B.c,p=A.p(16),o=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.cZ,12)],x.V),n=A.p(16),m=A.r(u,u,B.f,u,u,D.ba2,u,u,u,u,u,u,u,5),l=B.b3.j(r?0.22:0.12),k=A.p(12)
l=A.r(u,A.W(s?B.jB:B.hn,B.b5,u,u,u,20),B.f,u,u,new A.q(l,u,u,k,u,u,B.o),u,40,u,u,u,u,u,40)
if(s)t=B.bL
else{k=x.p
t=A.a([A.c(t,u,2,B.a2,u,u,u,A.n(u,u,r?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,1.25,!0,u,u,u,u,u,u,u,u),u,u,u)],k)
if(d.c!==1||d.e!=="each"){w=d.gd01()
v=A.Bz(d.d)
B.d.u(t,A.a([B.at,A.c(w+" "+v,u,u,u,u,u,u,A.n(u,u,r?B.bt:B.br,u,u,u,u,u,u,u,u,12,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],k))}t=A.x(t,B.B,u,B.bb,B.O,0,B.p)}t=A.E(t,1)
k=A.a([B.b3.j(0.14),B.bW.j(0.1)],x.O)
w=A.p(12)
k=A.r(u,C.bGG(d.c*d.d,B.b5,!1,B.u),B.f,u,u,new A.q(u,u,u,w,u,new A.ab(B.a5,B.a9,B.x,k,u,u),B.o),u,u,u,u,B.hj,u,u,u)
w=x.p
return A.r(u,A.bB(n,new A.NQ(A.B(A.a([m,A.E(new A.C(B.amV,A.B(A.a([l,B.bc,t,B.aa,k,A.aK(u,u,u,u,A.W(B.cF,(r?B.bt:B.br).j(0.75),u,u,u,20),u,u,u,new C.eVa(this,d),u,u,u,u,u,B.cy)],w),B.m,u,B.e,B.j,0,u,u),u),1)],w),B.al,u,B.e,B.j,0,u,u),u),B.ap),B.f,u,D.b8Z,new A.q(q,u,u,p,o,u,B.o),u,u,u,B.d7,u,u,u,u)}}
C.aff.prototype={
FF(d){return this.bQA(d)},
bQA(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$FF=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.c
w=3
return A.b(M.r8(d,o,!1),$async$FF)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
w=4
return A.b(A.bO(Av.OS,null,x.H),$async$FF)
case 4:s=t.d
w=5
return A.b(C.fZ0(!0,o,s),$async$FF)
case 5:r=f
q=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
w=6
return A.b(A.M0(r,"ngmy_project_"+A.aE(s.b,q,"_"),!1),$async$FF)
case 6:p=f
w=7
return A.b(M.r7(o,!1),$async$FF)
case 7:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(p,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$FF,v)},
a11(d){return this.cAG(d)},
cAG(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$a11=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
w=3
return A.b(M.r8(d,s,!1),$async$a11)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
A.iy(d,new C.auz(s,t.d,null),!1,"NgmyWorksheetProjectQr",x.H)
w=4
return A.b(M.r7(s,!1),$async$a11)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a11,v)},
Rz(d){return this.cwH(d)},
cwH(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Rz=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(A.iy(d,D.aNh,!0,"NgmyWorksheetProjectScan",x.N),$async$Rz)
case 3:s=f
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(C.bGH(s),$async$Rz)
case 4:r=f
if(r==null){if(d.e==null){w=1
break}d.L(x.q).f.T(D.fD5)
w=1
break}q=C.hkD(r)
p=t.e.$1(q)
w=5
return A.b(x.x.b(p)?p:A.ep(p,x.H),$async$Rz)
case 5:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+q.b+'" from QR',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Rz,v)},
a12(d){return this.cJ6(d)},
cJ6(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a12=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(C.bGc(),$async$a12)
case 3:s=f
if(s==null){w=1
break}r=C.hkD(s)
q=t.e.$1(r)
w=4
return A.b(x.x.b(q)?q:A.ep(q,x.H),$async$a12)
case 4:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+r.b+'" from file',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$a12,v)},
C(d){var w=this,v=null,u=A.Q(d).ax.a===B.H,t=new C.ul(u),s=w.d.d.length,r=u?B.ei:B.c,q=A.p(28),p=A.a([new A.ad(0,B.I,B.w.j(u?0.35:0.08),B.kB,36)],x.V),o=x.p
return A.bo(!0,new A.C(B.wO,A.r(v,A.x(A.a([w.czg(d,t,s),new A.C(D.bHg,A.x(A.a([w.b31(t,"QR restore"),B.Y,A.B(A.a([w.b30(t,!0,B.jC,B.aI,B.aI,new C.eVr(w,d),"Show to scan","QR code"),B.ar,w.aAq(t,B.jD,B.b2,B.bj,new C.eVs(w,d),"From camera","Scan QR")],o),B.m,v,B.e,B.j,0,v,v),B.dr,w.b31(t,"Backup files"),B.Y,A.B(A.a([w.aAq(t,B.hz,B.b3,B.bW,new C.eVt(w,d),"Full copy","Backup file"),B.ar,w.aAq(t,S.zP,B.av,B.aW,new C.eVu(w,d),".json backup","Upload file")],o),B.m,v,B.e,B.j,0,v,v)],o),B.B,v,B.e,B.j,0,B.p),v)],o),B.m,v,B.e,B.O,0,B.p),B.ap,v,v,new A.q(r,v,v,q,p,v,B.o),v,v,v,v,v,v,v,v),v),!0,!1,B.af,!0,!0)},
czg(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=x.O
k=e.a?A.a([B.fC,B.cW,B.hJ],k):A.a([B.b5,B.b3,B.bW],k)
w=A.ao(l,A.W(B.vb,B.c.j(0.07),l,l,l,110),l,l,l,-20,-10,l)
v=A.at(A.r(l,l,B.f,l,l,new A.q(B.c.j(0.35),l,l,A.p(4),l,l,B.o),l,4,l,B.lG,l,l,l,36),l,l,l)
u=A.p(14)
t=A.M(B.c.j(0.45),B.r,1.5)
s=A.a([new A.ad(0,B.I,B.w.j(0.2),B.cZ,12)],x.V)
r=this.d
s=A.r(l,C.aSW(!0,A.p(13),64,D.bRR,l,r.c,64),B.ap,l,l,new A.q(l,l,t,u,s,l,B.o),l,64,l,l,l,l,l,64)
u=A.c("Share project",l,l,l,l,l,l,A.n(l,l,B.c.j(0.78),l,l,l,l,l,l,l,l,11,l,l,B.F,l,l,!0,l,1.1,l,l,l,l,l,l),l,l,l)
t=A.c(r.b,l,2,B.a2,l,l,l,K.acy,l,l,l)
r=C.bGG(r.gyi(),B.c,!1,B.u)
q=B.c.j(0.16)
p=A.p(20)
o=A.M(B.c.j(0.22),B.r,1)
n=f===1?"item":"items"
m=x.p
return A.r(l,new A.an(B.a0,l,B.ac,B.t,A.a([w,new A.C(D.bHC,A.x(A.a([v,A.B(A.a([s,B.eO,A.E(A.x(A.a([u,B.at,t,B.Q,A.B(A.a([r,B.aa,A.r(l,A.c(""+f+" "+n,l,l,l,l,l,l,A.n(l,l,B.c.j(0.9),l,l,l,l,l,l,l,l,10,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),B.f,l,l,new A.q(q,l,o,p,l,l,B.o),l,l,l,l,B.f0,l,l,l)],m),B.m,l,B.e,B.j,0,l,l)],m),B.B,l,B.e,B.j,0,B.p),1),A.aK(l,l,l,l,A.W(B.cF,B.c.j(0.85),l,l,l,l),l,l,l,new C.eVq(d),l,l,l,A.n1(l,B.c.j(0.12),l,l,l,l,l,l,l,l,l,l,E.aVU,l,l,l,l),l,l)],m),B.B,l,B.e,B.j,0,l,l)],m),B.m,l,B.e,B.j,0,B.p),l)],m),l),B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.aC,B.aH,B.x,k,l,l),B.o),l,l,l,l,l,l,l,1/0)},
b31(d,e){var w=null,v=A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3)
return A.B(A.a([v,B.aa,A.c(e.toUpperCase(),w,w,w,w,w,w,A.n(w,w,d.a?B.bt:B.br,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
b30(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=null,q=A.p(18),p=A.p(18),o=d.a,n=o?D.alq:B.aQ
if(e)w=B.aI.j(o?0.45:0.35)
else{w=o?B.en:B.bN
w=w.j(o?0.8:1)}w=A.M(w,B.r,e?1.5:1)
v=e?A.a([new A.ad(0,B.I,B.aI.j(0.12),B.cZ,14)],x.V):r
u=g.j(o?0.22:0.14)
t=A.p(12)
s=A.M(h.j(0.35),B.r,1)
t=A.r(r,A.W(f,h,r,r,r,22),B.f,r,r,new A.q(u,r,s,t,r,r,B.o),r,r,r,r,B.uS,r,r,r)
u=A.c(k,r,r,r,r,r,r,A.n(r,r,o?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.eM(new A.C(E.a1r,A.x(A.a([t,B.ad,u,B.bD,A.c(j,r,r,r,r,r,r,A.n(r,r,o?B.bt:B.br,r,r,r,r,r,r,r,r,11,r,r,B.cE,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),r),r,new A.q(n,r,w,p,v,r,B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,i,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
aAq(d,e,f,g,h,i,j){return this.b30(d,!1,e,f,g,h,i,j)}}
C.auz.prototype={
S(){return new C.bnX()}}
C.bnX.prototype={
a1(){this.a3()
this.agM()},
agM(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$agM=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.a
w=7
return A.b(C.bGI(p.c,p.d),$async$agM)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.eV4(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.eV5(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$agM,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(d).ax.a===B.H,f=g?B.C4:B.j_,e=i.d
e=e==null?h:B.a.Z(e,"NGMYWSSYNC2|")
w=e===!0
v=i.a.d.d.length
e=A.aK(h,h,h,h,A.W(B.eS,g?B.ae:B.ao,h,h,h,18),h,h,h,new C.eV6(d),h,h,h,h,h,h)
u=x.p
e=A.B(A.a([e,A.E(A.c("Project QR",h,h,h,h,h,h,A.n(h,h,g?B.c:B.a_,h,h,h,h,h,h,h,h,17,h,h,B.u,h,h,!0,h,h,h,h,h,h,h,h),B.K,h,h),1),B.tV],u),B.m,h,B.e,B.j,0,h,h)
t=A.p(24)
s=x.O
s=g?A.a([B.fC,B.cW,B.hJ],s):A.a([B.b5,B.b3,B.bW],s)
r=x.V
q=A.a([new A.ad(0,B.I,B.b3.j(g?0.4:0.3),B.f5,24)],r)
p=i.a.d
o=A.c(p.b,h,h,h,h,h,h,B.dm,B.K,h,h)
p=C.bGG(p.gyi(),B.c,!1,B.u)
n=B.c.j(0.16)
m=A.p(20)
l=v===1?"item":"items"
s=A.r(h,A.x(A.a([o,B.ak,A.B(A.a([p,B.aa,A.r(h,A.c(""+v+" "+l,h,h,h,h,h,h,A.n(h,h,B.c.j(0.9),h,h,h,h,h,h,h,h,10,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),B.f,h,h,new A.q(n,h,h,m,h,h,B.o),h,h,h,h,B.f0,h,h,h)],u),B.m,h,B.bb,B.j,0,h,h)],u),B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(h,h,h,t,q,new A.ab(B.aC,B.aH,B.x,s,h,h),B.o),h,h,h,h,E.a1N,h,h,1/0)
t=g?D.btt:B.c
q=A.p(24)
p=A.M(w?B.aI.j(0.4):B.b3.j(0.3),B.r,1)
r=A.a([new A.ad(0,B.I,B.w.j(g?0.25:0.06),B.e_,20)],r)
o=A.a([],u)
n=i.e
if(n!=null)o.push(A.c(n,h,h,h,h,h,h,B.Wn,B.K,h,h))
else{n=i.d
if(n==null)o.push(D.eFk)
else{m=A.p(20)
l=A.M(B.bo,B.r,1)
o.push(A.r(h,A.r0(h,h,!1,n,h,!0,!0,h,!1,B.c),B.f,h,h,new A.q(B.c,h,l,m,h,h,B.o),h,h,h,h,B.bR,h,h,h))}}o.push(B.aO)
n=w?B.aI:B.b3
n=n.j(g?0.15:0.1)
m=A.p(12)
l=A.M((w?B.aI:B.b3).j(0.35),B.r,1)
k=w?B.Qb:B.QO
k=A.W(k,w?B.aI:B.b3,h,h,h,18)
j=w?"Cloud QR \u2014 includes thumbnail and all budget items.":"Offline QR \u2014 use backup file for the full project copy."
o.push(A.r(h,A.B(A.a([k,B.ar,A.E(A.c(j,h,h,h,h,h,h,A.n(h,h,g?B.ae:B.ao,h,h,h,h,h,h,h,h,12,h,h,B.a7,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),1)],u),B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(n,h,l,m,h,h,B.o),h,h,h,h,B.hk,h,h,h))
return A.cc(h,f,A.bo(!0,A.x(A.a([new A.C(At.Pg,e,h),A.E(A.cf(A.x(A.a([s,B.aO,A.r(h,A.x(o,B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(t,h,p,q,r,h,B.o),h,h,h,h,B.wS,h,h,1/0)],u),B.m,h,B.e,B.j,0,B.p),B.t,h,B.y,h,h,E.aod,h,h,B.ah),1)],u),B.m,h,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),h,!1,!1,h,h)}}
C.auE.prototype={
S(){return new C.aHb(A.Cl(B.OF,B.pf,B.xs))}}
C.aHb.prototype={
t(){this.d.t()
this.a4()},
aPo(d){var w,v=this
if(v.e||v.c==null)return
v.e=!0
w=v.c
w.toString
A.kJ(w,d)},
cg3(d){var w,v,u,t,s,r,q,p="NGMYWSSYNC2|"
if(this.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s=C.iuG(t)
if(s!=null){this.aPo(s)
return}r=C.hzw(t)
if(r!=null)q=A.dt(r,p,0)
else q=!1
if(q){this.aPo(B.a.i(B.a.aX(r,B.a.cd(r,p))))
return}}},
C(d){var w,v,u=this,t=null,s=x.p,r=A.fe(A.a([A.aK(t,t,t,t,A.W(u.f?B.r3:Ao.Qj,t,t,t,t,t),t,t,t,new C.eV8(u),t,t,t,t,t,t)],s),t,t,!0,!0,B.C4,t,1,t,t,t,!1,t,!1,B.c,t,t,t,!0,t,t,t,t,t,D.h94,t,t,t,1,t,!0),q=A.Ck(u.d,B.c1,u.gcg2()),p=A.p(28)
p=A.at(A.r(t,t,B.f,t,t,new A.q(t,t,A.M(B.b3,B.r,3),p,A.a([new A.ad(2,B.I,B.b3.j(0.35),B.J,24)],x.V),t,B.o),t,260,t,t,t,t,t,260),t,t,t)
w=B.w.j(0.72)
v=A.p(16)
return A.cc(r,B.w,new A.an(B.a0,t,B.b_,B.t,A.a([q,p,A.ao(32,A.r(t,D.h7W,B.f,t,t,new A.q(w,t,A.M(B.b3.j(0.45),B.r,1),v,t,t,B.o),t,t,t,t,B.jx,t,t,t),t,t,20,20,t,t)],s),t),t,!1,!1,t,t)}}
C.aMb.prototype={
a8(){return"_WorksheetTab."+this.b}}
C.Pm.prototype={
S(){return new C.aHd(D.aew,A.a([],x.D))},
bU(){return this.r.$0()},
ge4(){return this.c}}
C.aHd.prototype={
gcGQ(){return J.bHO(this.e,0,new C.eVR())},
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
return A.b(C.DZ(q.a.c).d5(0,B.jX),$async$wO)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.eVN(q,p))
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
if(q.c!=null&&q.f)q.l(new C.eVO(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$wO,v)},
Ja(d){return this.bNh(d)},
bNg(){return this.Ja(null)},
bNh(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Ja=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iwX(l,d),$async$Ja)
case 3:s=f
if(s==null||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
r=s.a
q=s.b
p=new C.lX(l,r,q,D.drC,new A.Y(Date.now(),0,!1))
w=4
return A.b(C.Ms(t.a.c,p),$async$Ja)
case 4:o=f
w=5
return A.b(t.wO(),$async$Ja)
case 5:n=t.c
if(n==null){w=1
break}if(!o){n.L(x.q).f.T(D.fAb)
w=1
break}n=J.aJ(t.e)
for(;;){if(!n.A()){m=p
break}m=n.gN(n)
if(m.a===l)break}l=!1
if(q!=null)if(B.a.i(q).length!==0){l=m.c
l=l==null||B.a.i(l).length===0}q=x.q
n=t.c
if(l)n.L(q).f.T(D.fC_)
else n.L(q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Project "'+r+'" saved on this device.',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FI(m)
case 1:return A.h(u,v)}})
return A.i($async$Ja,v)},
FI(d){return this.ck_(d)},
ck_(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$FI=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.iy(s,new C.auF(u.a.c,d,null),!1,"NgmyWorksheetProjectScreen",x.fA),$async$FI)
case 2:t=f
w=t!=null?3:4
break
case 3:w=5
return A.b(C.Ms(u.a.c,t),$async$FI)
case 5:case 4:w=6
return A.b(u.wO(),$async$FI)
case 6:return A.h(null,v)}})
return A.i($async$FI,v)},
wz(d){return this.c2t(d)},
c2t(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$wz=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d==="file"?3:5
break
case 3:w=6
return A.b(C.bGc(),$async$wz)
case 6:s=f
w=4
break
case 5:w=d==="scan"?7:9
break
case 7:r=t.c
r.toString
w=10
return A.b(A.iy(r,D.aNh,!0,"NgmyWorksheetProjectScan",x.N),$async$wz)
case 10:q=f
w=q!=null&&B.a.i(q).length!==0?11:13
break
case 11:w=14
return A.b(C.bGH(q),$async$wz)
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
break}p=C.hkD(s)
w=15
return A.b(C.Ms(t.a.c,p),$async$wz)
case 15:o=f
w=16
return A.b(t.wO(),$async$wz)
case 16:r=t.c
if(r==null){w=1
break}if(!o){r.L(x.q).f.T(D.fC4)
w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+p.b+'"',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FI(p)
case 1:return A.h(u,v)}})
return A.i($async$wz,v)},
P8(d){return this.bLY(d)},
bLY(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$P8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=5
return A.b(A.cp(null,null,!0,null,new C.eVy(d),s,null,!0,!0,x.y),$async$P8)
case 5:w=f===!0?3:4
break
case 3:w=6
return A.b(C.pp(t.a.c,A.a([],x.D)),$async$P8)
case 6:w=7
return A.b(t.wO(),$async$P8)
case 7:s=t.c
if(s==null){w=1
break}s.L(x.q).f.T(D.fAg)
case 4:case 1:return A.h(u,v)}})
return A.i($async$P8,v)},
ckd(d){var w=this.c
w.toString
A.bW(B.L,null,new C.eVH(this,d),w,!0,!0,!0,null,!1,!1,x.z)},
b8z(d,e,f,g,h,i){var w,v,u,t,s,r=null,q=A.p(16),p=g.a
if(p)w=B.jq
else w=B.c
v=A.p(16)
u=A.M(p?B.en:B.bN,B.r,1)
t=d.j(0.14)
s=A.p(12)
s=A.r(r,A.W(e,d,r,r,r,22),B.f,r,r,new A.q(t,r,r,s,r,r,B.o),r,r,r,r,B.bX,r,r,r)
t=A.c(i,r,r,r,r,r,r,A.n(r,r,p?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.r(r,A.x(A.a([s,B.ad,t,B.bD,A.c(h,r,r,r,r,r,r,A.n(r,r,p?B.bt:B.br,r,r,r,r,r,r,r,r,11,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),B.f,r,r,new A.q(w,r,u,v,r,r,B.o),r,r,r,r,B.tf,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,f,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
a1w(d,e){return this.ck0(d,e)},
ck0(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a1w=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(B.L,null,new C.eVC(t,e,d),r,!0,!0,!1,null,!1,!1,x.N),$async$a1w)
case 3:s=g
r=t.c
if(r==null||s==null){w=1
break}w=s==="transfer"?4:6
break
case 4:C.hK3(r,new C.eVD(t),t.a.c,d)
w=5
break
case 6:w=s==="delete"?7:8
break
case 7:w=9
return A.b(t.Pa(d,e),$async$a1w)
case 9:case 8:case 5:case 1:return A.h(u,v)}})
return A.i($async$a1w,v)},
b5y(d,e,f,g,h,i,j){var w,v,u=null,t=f.j(0.12),s=A.p(12)
s=A.r(u,A.W(e,f,u,u,u,22),B.f,u,u,new A.q(t,u,u,s,u,u,B.o),u,u,u,u,B.bX,u,u,u)
if(d)t=B.aA
else t=h.a?B.aQ:B.aD
t=A.c(j,u,u,u,u,u,u,A.n(u,u,t,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=h.a
v=x.p
t=A.E(A.x(A.a([t,A.c(i,u,u,u,u,u,u,A.n(u,u,w?B.bt:B.br,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],v),B.B,u,B.e,B.j,0,B.p),1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,u,!0,new A.C(Y.Hq,A.B(A.a([s,B.bc,t,A.W(B.eT,w?B.bt:B.br,u,u,u,u)],v),B.m,u,B.e,B.j,0,u,u),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,g,u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj)},
cqW(d,e,f,g,h,i){return this.b5y(!1,d,e,f,g,h,i)},
Pa(d,e){return this.bM5(d,e)},
bM5(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pa=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=d.b
w=5
return A.b(A.m4(r,"Cancel","Delete","Remove \u201c"+s+"\u201d and all of its budget items from this device?","Delete project?"),$async$Pa)
case 5:w=g?3:4
break
case 3:w=6
return A.b(C.bEX(t.a.c,d.a),$async$Pa)
case 6:w=7
return A.b(t.wO(),$async$Pa)
case 7:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("Deleted \u201c"+s+"\u201d",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pa,v)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.ul(n),l=n?B.c4:B.j_
if(p.f)n=D.bfV
else{w=A.aH(d,B.e9,x.w).w
v=p.bGp(m)
u=p.c1y(m)
t=p.gbDA()
if(n)s=B.jq
else s=B.c
r=A.p(13)
q=x.p
t=A.a([v,B.ad,u,B.aO,new C.GD(A.r(o,A.B(A.a([p.aDQ(R.PS,"Projects",m,D.aew),p.aDQ(B.x0,"Cashier",m,D.b43),p.aDQ(B.HN,"Family Tree",m,D.hYp)],q),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(s,o,o,r,o,o,B.o),o,o,o,o,o,o,o,o),14,B.ex,0.95,t,o),B.bI],q)
v=p.d
if(v===D.aew){v=J.aa(p.e)
B.d.u(t,A.a([A.B(A.a([A.c("Projects ("+v+")",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b6,new C.azv(p.gaTI(),o)],q),B.m,o,B.e,B.j,0,o,o),B.ay,p.cqY(m)],q))}else{n=p.a
if(v===D.b43)t.push(new C.aqA(n.c,m,o))
else{v=p.r
t.push(new C.arR(n.c,n.d,n.e,n.f,new C.eVU(p),new C.eVV(p),new A.b8(v,x.b4)))}}n=A.cf(A.x(t,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,new A.R(20,w.r.b+8,20,32),o,o,B.ah)}return A.cc(o,l,A.bo(!0,n,!0,!1,B.af,!0,!1),o,!1,!1,o,o)},
bGp(d){var w=null,v=A.p(8),u=d.a,t=A.W(A0.a3_,u?B.bt:B.br,w,w,w,16)
return A.aM(!1,v,!0,new A.C(B.jY,A.B(A.a([t,B.b9,A.c("Back to Profile",w,w,w,w,w,w,A.n(w,w,u?B.bt:B.br,w,w,w,w,w,w,w,w,14,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eVv(this),w,w,w,w,w,w,w)},
gbDA(){switch(this.d.a){case 0:return D.adH
case 1:return D.hLk
case 2:return D.adI}},
c1y(d){var w=null,v=A.p(15),u=A.a([new A.ad(0,B.I,B.b3.j(0.35),B.cH,16)],x.V),t=x.p,s=A.B(A.a([A.r(w,D.c1F,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,44,w,w,w,w,w,44),B.bc,D.bM6,A.aI(!1,B.a4,!0,w,A.aM(!1,A.p(12),!0,A.r(w,D.c_6,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,40,w,w,w,w,w,40),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eVz(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)],t),B.B,w,B.e,B.j,0,w,w),r=B.b5.j(0.55),q=A.p(12)
return new C.GD(A.r(w,A.x(A.a([new A.C(B.Hk,s,w),A.r(w,A.x(A.a([A.c("Total All Projects",w,w,w,w,w,w,A.n(w,w,B.c.j(0.85),w,w,w,w,w,w,w,w,12,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.at,A.c(A.Bz(this.gcGQ()),w,w,w,w,w,w,D.fTu,w,w,w)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(r,w,w,q,w,w,B.o),w,w,w,B.te,B.jx,w,w,1/0)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(B.b3,w,w,v,u,w,B.o),w,w,w,w,w,w,w,1/0),16,B.af,1,D.hLj,w)},
aDQ(d,e,f,g){var w,v,u=null,t=this.d===g,s=A.p(12),r=t?B.b3:B.L,q=A.p(12),p=t?A.M(B.c.j(0.55),B.r,2):A.M(B.L,B.r,2),o=t?A.a([new A.ad(0.5,B.I,B.b3.j(0.42),B.cZ,14)],x.V):u
if(t)w=B.c
else w=f.a?B.bt:B.br
w=A.W(d,w,u,u,u,16)
if(t)v=B.c
else v=f.a?B.bt:B.br
return A.E(A.aI(!1,B.a4,!0,u,A.aM(!1,s,!0,A.db(u,A.B(A.a([w,B.eh,new A.cZ(1,B.cc,A.c(e,u,1,B.a2,u,u,u,A.n(u,u,v,u,u,u,u,u,u,u,u,12,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u)],x.p),B.m,u,B.bb,B.j,0,u,u),u,u,B.cn,new A.q(r,u,p,q,o,u,B.o),B.iL,u,u,u,u,B.Pe,u,u,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eVQ(this,g),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),1)},
cqY(d){var w,v,u,t,s,r,q=this,p=null
if(J.ca(q.e)){w=d.a
v=w?B.ei:B.c
u=A.p(15)
t=A.r(p,D.c_c,B.f,p,p,new A.q(p,p,p,p,A.a([new A.ad(2,B.I,B.b3.j(0.5),B.f5,28)],x.V),D.cb3,B.a6),p,108,p,p,p,p,p,108)
s=A.c("No Projects Yet",p,p,p,p,p,p,A.n(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,18,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=x.p
return new C.GD(A.r(p,A.x(A.a([t,B.dr,s,B.Q,A.c("Create a new project, or import one someone shared with you.",p,p,p,p,p,p,A.n(p,p,w?B.bt:B.br,p,p,p,p,p,p,p,p,14,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),B.K,p,p),B.ee,A.B(A.a([A.E(q.aVm(B.jD,"Scan QR",new C.eVK(q),d),1),B.ar,A.E(q.aVm(S.zP,"Upload file",new C.eVL(q),d),1)],r),B.m,p,B.e,B.j,0,p,p),B.ay,A.bS(D.hjj,p,q.gaTI(),A.br(B.b3,p,p,p,B.c,B.iV,p,p,new A.bc(A.p(12),B.a1),p,p,p))],r),B.m,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(v,p,p,u,p,p,B.o),p,p,p,p,p,p,p,1/0),16,D.bIH,1.05,D.adH,p)}w=J.b9(q.e,new C.eVM(q,d),x.l)
w=A.A(w,w.$ti.k("ak.E"))
return new C.GD(A.x(w,B.m,p,B.e,B.j,0,B.p),16,B.bX,1,D.adH,p)},
aVm(d,e,f,g){var w=null,v=B.b3.j(g.a?0.18:0.1),u=A.p(12),t=A.p(12),s=A.p(12),r=A.M(B.b3.j(0.45),B.r,1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,t,!0,A.r(w,A.x(A.a([A.W(d,B.b5,w,w,w,26),B.Q,A.c(e,w,w,w,w,w,w,D.fRI,B.K,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),B.f,w,w,new A.q(w,w,r,s,w,w,B.o),w,w,w,w,AF.a1f,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)},
cqX(d,e){var w,v,u=null,t=e.a,s=t?B.ei:B.c,r=A.p(14),q=A.M(t?B.en:B.bN,B.r,1),p=A.a([new A.ad(0,B.I,B.w.j(t?0.35:0.08),B.eI,10)],x.V),o=A.p(14),n=t?B.bt:B.br
n=A.bB(B.Yz,new A.h5(1.7777777777777777,C.aSW(!0,B.fh,1/0,R.PS,n,d.c,1/0),u),B.ap)
w=x.p
v=A.E(A.x(A.a([A.c(d.b,u,u,u,u,u,u,A.n(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.at,A.c(""+d.d.length+" budget items \xb7 "+A.Bz(d.gyi()),u,u,u,u,u,u,D.fPO,u,u,u)],w),B.B,u,B.e,B.j,0,B.p),1)
return A.r(u,A.aI(!1,B.a4,!0,u,A.aM(!1,o,!0,A.x(A.a([n,new A.C(B.bH,A.B(A.a([v,A.aK(u,u,u,u,A.W(Ay.a41,t?B.bt:B.br,u,u,u,u),u,u,u,new C.eVI(this,d,e),u,u,u,u,"Project options",u)],w),B.m,u,B.e,B.j,0,u,u),u)],w),B.B,u,B.e,B.j,0,B.p),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eVJ(this,d),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),B.f,u,u,new A.q(s,u,q,r,p,u,B.o),u,u,u,B.ed,u,u,u,1/0)}}
C.bAN.prototype={}
C.rG.prototype={
aj(){var w=this,v=w.c,u=w.d
return A.J(["id",w.a,"name",w.b,"quantity",v,"unitPrice",u,"unitLabel",w.e,"price",v*u],x.N,x.z)},
gd01(){var w,v,u,t,s=this.c
if(s===B.h.b8(s))w=B.n.v(B.h.M(s))
else{v=B.h.a7(s,2)
u=A.af("\\.?0+$",!0,!1,!1,!1)
w=A.aE(v,u,"")}t=B.a.i(this.e)
if(t.length===0)t="each"
if(t==="each"||t==="pcs")return w+" \xd7"
return w+" "+t+" \xd7"}}
C.lX.prototype={
gyi(){return B.d.cL(this.d,0,new C.cHp())},
aj(){var w=this,v=w.d,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.cHo(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"thumbnailPath",w.c,"items",v,"createdAt",w.e.al()],x.N,x.z)},
bfN(d,e){var w=this,v=e==null?w.c:e,u=d==null?w.d:d
return new C.lX(w.a,w.b,v,u,w.e)},
bfu(d){return this.bfN(d,null)},
U8(d){return this.bfN(null,d)}}
C.IH.prototype={
a8(){return"FamilyGender."+this.b}}
C.ia.prototype={
aj(){var w=this
return A.J(["id",w.a,"name",w.b,"gender",C.hFr(w.c),"parentId",w.d,"spouseId",w.e,"photoPath",w.f,"notes",w.r,"birthDate",w.w,"birthPlace",w.x,"deathDate",w.y,"occupation",w.z,"birthOrder",w.Q,"hidden",w.as,"visibleChildrenCap",w.at],x.N,x.z)},
aGH(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=this,v=m==null?w.d:m,u=o==null?w.e:o,t=n==null?w.f:n
return new C.ia(w.a,j,h,v,u,t,k,d,f,g,l,e,i,p)}}
C.amT.prototype={
a8(){return"FamilyTreeAccessRole."+this.b}}
C.ld.prototype={
gar4(){var w=this.f
return new A.X(w,new C.bTF(),A.U(w).k("X<1>")).gI(0)},
aj(){var w=this,v=w.f,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.bTE(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"code",w.c,"isPrivate",w.d,"collaboratorEmails",w.e,"members",v,"createdAt",w.r.al(),"visibleChildrenPerParent",w.w,"ownerEmail",w.x,"localRole",C.imu(w.y),"games",w.z],x.N,x.z)},
xA(d,e,f,g,h,i,j,k,l){var w=this,v=j==null?w.b:j,u=d==null?w.c:d,t=g==null?w.d:g,s=e==null?w.e:e,r=i==null?w.f:i,q=l==null?w.w:l,p=k==null?w.x:k,o=h==null?w.y:h,n=f==null?w.z:f
return new C.ld(w.a,v,u,t,s,r,w.r,q,p,o,n)},
bfM(d,e){var w=null
return this.xA(w,w,w,d,e,w,w,w,w)},
cQj(d,e,f,g,h,i,j){return this.xA(d,e,null,f,g,h,i,j,null)},
aGM(d,e){var w=null
return this.xA(w,w,w,w,d,w,w,e,w)},
cQl(d,e,f,g,h,i,j,k){return this.xA(d,e,null,f,g,h,i,j,k)},
cOL(d){var w=null
return this.xA(w,w,w,w,w,w,w,d,w)},
cP9(d){var w=null
return this.xA(w,w,w,w,w,w,w,w,d)},
bfo(d){var w=null
return this.xA(w,w,d,w,w,w,w,w,w)},
aGt(d){var w=null
return this.xA(w,w,w,w,w,d,w,w,w)},
cPQ(d,e,f){var w=null
return this.xA(w,d,w,w,e,w,w,f,w)},
cOy(d){var w=null
return this.xA(w,w,w,d,w,w,w,w,w)},
cPl(d,e){var w=null
return this.xA(d,w,w,w,w,w,e,w,w)}}
C.cHq.prototype={
a8(){return"WrapAlignment."+this.b}}
C.cHr.prototype={
a8(){return"WrapCrossAlignment."+this.b}}
C.aJm.prototype={}
C.bbn.prototype={
ai(d){this.a=d.a
this.b=d.b},
d0(d){var w=new C.bbn()
w.a=this.a
w.b=this.b
return w},
v(d){return A.b5(this).v(0)+" first:"+this.a+" last:"+this.b}}
C.bbm.prototype={
gxq(){return!0},
gHd(){return this.z.b<this.b.length},
aWW(d){switch(0){case 0:return d.a.c}},
aWC(d){switch(0){case 0:return d.a.d}},
bW2(d,e){switch(0){case 0:return new A.hW(d,e)}},
bVq(d,e,f){var w=e-f
switch(0){case 0:return d?w:0}},
hr(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.b,b3=b2.length
if(b3===0||b1.z.a>=b3){b1.a=new A.j5(0,0,B.n.D(0,b5.a,b5.b),B.n.D(0,b5.c,b5.d))
return}w=A.Ir(b4)
switch(0){case 0:v=b5.b
u=new A.la(0,v,0,1/0)
t=w===B.Wf
break}s=A.a([],x.gZ)
r=A.S(x.gF,x.S)
for(b3=b1.z,q=B.d.fB(b2,b3.a),p=q.length,o=b1.f,n=b1.w,m=0,l=0,k=0,j=0,i=0,h=0;h<q.length;q.length===p||(0,A.H)(q),++h){g=q[h]
g.hr(b4,u,!0)
f=b1.aWW(g)
f.toString
e=b1.aWC(g)
e.toString
if(i>0&&k+o+f>v){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJm(k,j,i))
k=0
j=0
i=0}k+=f
if(i>0)k+=o
j=Math.max(j,e);++i
r.n(0,g,s.length)}if(i>0){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJm(k,j,i))}d=s.length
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
a8=b1.aWW(g)
e=b1.aWC(g)
e.toString
a9=b1.bVq(!0,j,e)
if(t){a8.toString
a6-=a8}e=b1.bW2(a6,a3+a9)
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
C.bz3.prototype={}
var z=a.updateTypes(["ax<~>()","P(ia)","~()","P(ld)","P(nJ)","a7<m,@>(ld)","G(ld,ld)","G(ia,ia)","m(ia)","ld(a7<@,@>)","P(lX)","nJ(a7<@,@>)","a7<m,@>(nJ)","P(uY)","uY()","G(ia)","ag<ia>()","P(zK)","a0R(a_)","m?(ia)","f0<m?>(ia)","ax<~>(lX)","P(rG)","a7<m,@>(ia)","ia(a7<@,@>)","G(lX,lX)","P(agy)","~(bh)","w(p1)","G(G,aaD)","P(qV<G>)","~(qV<G>)","Ur(a_)","P(N6)","P(uX)","~(ia)","m(m)","WN(a_)","Uq(a_)","aeZ(a_)","a_H(a_)","ia(ia)","cS(bt<m,GU>)","cS(L6)","a0c(a_)","G?(ia)","ia()","P(L6)","C(ia)","~(IH)","a08(a_)","w(IH,m,Z)","P(agr)","bt<m,ag<a7<m,@>>>(m,ag<nJ>)","a0a(a_)","+count,id,name(G,m,m)(ld)","m(ld)","a18(a_)","a19(a_)","P(mi)","mi()","a_b(a_)","a2X(a_)","a_M(a_)","a_L(a_)","~(G)","~(m,lM?)","w(rG)","aff(a_)","~(lJ)","ax<~>([m?])","F(F,lX)","w(lX)","F(F,rG)","a7<m,@>(rG)","rG(a7<@,@>)","ag<lM>()","uX()","m(Y)","lX(a7<@,@>)","cu(IG)","m(lX)","a7<m,@>(lX)","G(nJ,nJ)","ld(a7<m,@>)","ld(ld)"])
C.fQM.prototype={
$1(d){return d.a+" "+d.b},
$S:120}
C.fQL.prototype={
bp5(d){var w=0,v=A.j(x.T),u,t=this,s,r,q,p,o
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a,r=null,q=0
case 3:if(!(q<2)){w=5
break}w=6
return A.b(A.qR(s,d,B.hR,"book",E.H3),$async$$1)
case 6:p=f
o=p.b
if(o!=null&&B.a.i(o).length!==0){u=o
w=1
break}r=p.a
case 4:++q
w=3
break
case 5:throw A.V(r!=null&&A.HG(r)?y.k:y.A)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$1(d){return this.bp5(d)},
$S:243}
C.fQN.prototype={
$1(d){return d.b},
$S:120}
C.h0e.prototype={
$1(d){var w=null
return A.eW(w,B.L,new H.QM(this.a,this.b,w),w,w,0,B.a1t,w,B.dh,w,w,w)},
$S:44}
C.fD1.prototype={
$1(d){return d!=null},
$S:210}
C.fD2.prototype={
$1(d){var w
if(d!=null)w=Math.abs(d.a)<=1.5&&Math.abs(d.b)<=1.5
else w=!0
return w},
$S:210}
C.fD7.prototype={
$1(d){if(this.a)return new A.k(d.a*520,d.b*160)
return d},
$S:129}
C.fOj.prototype={
$4$bold$valueColor(d,e,f,g){var w=null,v=A.fb(d,w,w,w,A.ho(w,B.tL,w,w,w,w,w,w,w,B.dG,w,w,10.5,w,B.eD,w,!0,w,w,w,w),w),u=f?B.eD:B.uV
return new A.ow(D.bE1,A.abr(A.a([new A.h4(130,w,v),new A.zI(1,B.HI,A.fb(e,w,w,w,A.ho(w,g==null?D.eHO:g,w,w,w,w,w,w,w,B.dG,w,w,11,w,u,w,!0,w,w,w,w),w))],x.h),B.yT,B.lP))},
$2(d,e){return this.$4$bold$valueColor(d,e,!1,null)},
$3$bold(d,e,f){return this.$4$bold$valueColor(d,e,f,null)},
$S:1969}
C.fOi.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Missed days",f=A.wa(999)
f=A.xL(A.mb(h,A.fb("Cashier",h,h,h,A.ho(h,D.AI,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),h,new A.lb(D.eHE,h,f,B.i7,h),h,h,D.bEt,h))
w=A.xL(A.fb("Debt receipt",h,h,h,A.ho(h,h,h,h,h,h,h,h,h,B.dG,h,h,22,h,B.eD,h,!0,h,h,h,h),h))
v=A.xL(A.fb(C.xr(new A.Y(Date.now(),0,!1),!0),h,h,h,D.ac7,h))
u=A.wa(12)
t=i.b
s=B.a.i(t.b)
if(s.length===0)s="\u2014"
s=A.fb(s,h,h,h,A.ho(h,h,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,h,h,h,h),h)
r=A.fb("Person who owes",h,h,h,D.ac7,h)
q=A.wa(10)
p=x.h
u=A.mb(h,A.zA(A.a([s,new A.h4(h,2,h),r,new A.h4(h,10,h),A.mb(h,A.zA(A.a([A.fb("Amount owed",h,h,h,D.ac7,h),new A.h4(h,2,h),A.fb(A.Bz(t.c),h,h,h,A.ho(h,D.AI,h,h,h,h,h,h,h,B.dG,h,h,20,h,B.eD,h,!0,h,h,h,h),h)],p),B.t5,B.lP),h,new A.lb(B.q2,h,q,B.i7,h),h,h,D.bDI,1/0)],p),B.t5,B.lP),h,new A.lb(E.aOJ,h,u,B.i7,h),h,h,D.bFG,1/0)
q=new A.oe(D.eHI,0.9,B.l7)
r=A.wa(12)
s=i.c
o=s.$2("Original due",C.xr(t.r,!1))
n=s.$2("Current due",C.xr(t.f,!1))
m=i.d
l=new A.oe(m,1.1,B.l7)
k=A.wa(8)
j=i.a
k=A.a([o,n,new A.h4(h,6,h),A.mb(h,A.xL(A.fb(t.gaNX(),h,h,h,A.ho(h,m,h,h,h,h,h,h,h,B.dG,h,h,11,h,B.eD,h,!0,0.5,h,h,h),h)),h,new A.lb(h,new A.qg(l,l,l,l),k,B.i7,h),h,h,D.bEC,1/0),new A.h4(h,10,h),s.$4$bold$valueColor("Date paid",j.c,!0,j.b)],p)
if(t.x!=null&&i.e)k.push(s.$4$bold$valueColor(g,"None \u2014 paid on time",!0,D.AI))
else{o=i.f
n=o.length
if(n===0)k.push(s.$4$bold$valueColor(g,"None yet",!0,D.AI))
else{n=A.fb("Missed days ("+n+")",h,h,h,A.ho(h,B.tL,h,h,h,h,h,h,h,B.dG,h,h,10.5,h,B.eD,h,!0,h,h,h,h),h)
m=A.U(o).k("O<1,U0>")
o=A.A(new A.O(o,new C.fOh(),m),m.k("ak.E"))
B.d.u(k,A.a([new A.h4(h,4,h),n,new A.h4(h,6,h),new C.bbm(5,5,new C.bbn(),o)],p))}}o=B.a.i(t.y)
if(o.length!==0)B.d.u(k,A.a([new A.h4(h,8,h),s.$2("Notes",o)],p))
f=A.a([f,new A.h4(h,8,h),w,new A.h4(h,3,h),v,new A.h4(h,16,h),u,new A.h4(h,10,h),A.mb(h,A.zA(k,B.yT,B.lP),h,new A.lb(h,new A.qg(q,q,q,q),r,B.i7,h),h,h,B.amZ,1/0)],p)
w=j.a
if(w!=null){v=new A.oe(B.Ki,1,B.l7)
B.d.u(f,A.a([new A.h4(h,16,h),A.fb("Debtor signature",h,h,h,A.ho(h,B.tL,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),new A.h4(h,6,h),A.mb(h,new A.IX(w,B.YM,h,h),h,new A.lb(h,new A.qg(v,v,v,v),A.wa(6),B.i7,h),82,h,B.Pf,1/0)],p))}f.push(new A.h4(h,18,h))
if(t.x!=null)w=i.e?"Payment was received on time.":"Payment was received after one or more missed days (shown in red)."
else w="This debt is still unpaid. Missed days appear in red when the due date has passed."
f.push(A.fb(w,h,h,h,D.fI7,h))
f.push(new A.h4(h,18,h))
f.push(A.xL(A.fb("NGMY.ORG",h,h,h,A.ho(h,D.AI,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,1.8,h,h,h),h)))
return f},
$S:356}
C.fOh.prototype={
$1(d){var w=null,v=new A.oe(D.Kj,0.7,B.l7),u=A.wa(999)
return A.mb(w,A.fb(C.xr(d,!1),w,w,w,A.ho(w,D.Kj,w,w,w,w,w,w,w,B.dG,w,w,9.5,w,B.eD,w,!0,w,w,w,w),w),w,new A.lb(w,new A.qg(v,v,v,v),u,B.i7,w),w,w,D.bK3,w)},
$S:1970}
C.c9m.prototype={
$1(d){var w=null,v=B.bA.j(0.08),u=A.p(999),t=A.M(B.bA.j(0.28),B.r,1)
return A.r(w,A.c(C.xr(d,!1),w,w,w,w,w,w,D.fPg,w,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,w,B.fg,w,w,w)},
$S:1971}
C.h0M.prototype={
$1(d){var w=null,v=A.aH(d,B.c3,x.w).w,u=A.p(26),t=A.aK(w,w,w,w,E.atK,w,w,w,new C.h0J(d),w,w,w,w,w,B.cy),s=this.a,r=this.b,q=B.c.j(0.28),p=x.p
return A.eW(w,B.L,new A.cV(new A.aZ(0,380,0,v.a.b*0.9),A.aI(!1,B.a4,!0,u,new A.C(B.a1g,A.x(A.a([new A.bJ(B.a9,w,w,t,w),new A.cZ(1,B.cc,A.cf(A.x(A.a([new A.dS(new C.b0u(r,w),s),B.Y,A.B(A.a([A.E(A.eh(B.zW,w,D.hfA,new C.h0K(s,r,d),A.dq(w,w,w,w,w,w,w,w,w,B.c,w,w,B.fl,w,new A.bc(A.p(14),B.a1),new A.az(q,1,B.r,-1),w,w,w,w)),1),B.aa,A.E(A.dp(B.a4w,w,D.hc6,new C.h0L(r,d),A.br(B.b5,w,w,w,B.c,w,B.fl,w,new A.bc(A.p(14),B.a1),w,w,w)),1)],p),B.m,w,B.e,B.j,0,w,w)],p),B.m,w,B.e,B.O,0,B.p),B.t,w,B.y,w,w,w,w,w,B.ah),w)],p),B.m,w,B.e,B.O,0,B.p),w),B.f,B.aD,0,w,w,w,w,w,B.aj),w),w,w,0,B.ao3,w,B.dh,w,w,w)},
$S:44}
C.h0J.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h0K.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:m=$.aU.aB$.x.h(0,t.a)
m=m==null?null:m.gbg()
x.az.a(m)
if(m==null){w=1
break}w=4
return A.b(m.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h6),$async$$0)
case 3:s=e
if(s==null){w=1
break}r=J.eO(B.dH.gaT(s))
m=t.b
q=B.a.i(m.b)
p=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
o=A.aE(q,p,"_")
if(o.length>32)o=B.a.aw(o,0,32)
w=5
return A.b(A.rB(r,"ngmy_cashier_receipt_"+(o.length===0?m.a:o)+".png"),$async$$0)
case 5:n=e
m=t.c
if(m.e!=null)m.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(n,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.h0L.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.fVF(u.a),$async$$0)
case 2:t=e
s=u.b
if(s.e!=null){s=s.L(x.q).f
s.T(A.b6(null,null,null,null,null,B.t,null,A.c(t?"Print dialog opened.":"Could not print receipt.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))}return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.h0E.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.b
return A.eW(w,B.aD,A.x(A.a([new A.C(D.bFu,A.B(A.a([A.E(A.c(this.a,w,w,w,w,w,w,B.o9,w,w,w),1),A.aK(w,w,w,w,B.lL,w,w,w,new C.h0C(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),w),new A.cZ(1,B.cc,new A.C(B.ew,A.bB(A.p(14),A.hb(t,B.A,w,w,B.cp,B.dP,!1,w,!1,w,w),B.ap),w),w),new A.C(B.OY,new A.a6(1/0,w,A.dp(B.nU,w,D.aZ9,new C.h0D(t,this.c,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w),w)],u),B.m,w,B.e,B.O,0,B.p),w,w,w,B.P8,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:44}
C.h0C.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h0D.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(A.rB(u.a,u.b),$async$$0)
case 2:t=e
s=u.c
if(s.e!=null)s.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.h0Q.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.a,s=this.b
return A.eW(w,B.aD,new A.C(D.bFC,A.x(A.a([A.B(A.a([D.bLd,A.aK(w,w,w,w,B.lL,w,w,w,new C.h0O(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),B.Q,new A.dS(A.bB(A.p(14),A.r(w,A.b4(w,w,w,new C.bdD(s.ax,w),B.aw),B.f,B.c,w,w,w,200,w,w,w,w,w,1/0),B.ap),t),B.ad,new A.a6(1/0,w,A.dp(B.nU,w,D.aZ9,new C.h0P(t,s,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w)],u),B.m,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:44}
C.h0O.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h0P.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=$.aU.aB$.x.h(0,t.a)
n=n==null?null:n.gbg()
x.az.a(n)
if(n==null){w=1
break}w=4
return A.b(n.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h6),$async$$0)
case 3:s=e
if(s==null){w=1
break}n=t.b
r=B.a.i(n.b)
q=A.af("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
p=A.aE(r,q,"_")
if(p.length>32)p=B.a.aw(p,0,32)
r=J.eO(B.dH.gaT(s))
w=5
return A.b(A.rB(r,"ngmy_cashier_signature_"+(p.length===0?n.a:p)+".png"),$async$$0)
case 5:o=e
n=t.c
if(n.e!=null)n.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(o,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.fI3.prototype={
$1(d){return d.a===this.a},
$S:258}
C.dPT.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dPE.prototype={
boh(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:q=u.b
p=q.c
p.toString
t=q.a.d.a?B.ei:B.c
s=u.a
w=2
return A.b(A.bW(t,null,new C.dPH(s,q,e),p,!0,!0,!1,B.KF,!1,!1,x.N),$async$$2)
case 2:r=g
if(r!=null)d.$1(new C.dPI(s,r))
return A.h(null,v)}})
return A.i($async$$2,v)},
$2(d,e){return this.boh(d,e)},
$S:1972}
C.dPH.prototype={
$1(d){var w,v=null,u=this.c===B.xy,t=u?D.dz4:D.dum
u=u?"Male":"Female"
w=this.b
u=A.c("Choose "+u.toLowerCase()+" icon",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.aQ:B.aD,v,v,v,v,v,v,v,v,15,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return A.bo(!0,new A.C(D.bGi,A.x(A.a([u,B.at,A.c("Default is already set \u2014 pick another if you want.",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.bt:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad,A.jh(!0,v,v,B.y,D.fyR,new C.dPG(this.a,w,t,d),t.length,v,B.eg,B.ah,!0)],x.p),B.al,v,B.e,B.O,0,B.p),v),!0,!1,B.af,!0,!0)},
$S:27}
C.dPG.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.c[e],q=r===t.a.e,p=A.p(14)
if(q)w=B.cW.j(0.14)
else w=t.b.a.d.a?B.a_:B.aQ
v=A.p(14)
if(q)u=B.cW
else u=(t.b.a.d.a?B.bt:B.br).j(0.16)
u=A.M(u,B.r,q?1.6:1)
return A.aM(!1,p,!0,A.r(B.A,C.b0t(r,26),B.f,s,s,new A.q(w,s,u,v,s,s,B.o),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,new C.dPF(t.d,r),s,s,s,s,s,s,s)},
$S:198}
C.dPF.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.dPI.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dPC.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:89}
C.dPD.prototype={
$4(d,e,f,g){var w=this,v=null,u=x.X,t=A.cP(B.cn,e,v)
return new A.df(e,!1,A.iz(B.A,A.at(A.aI(!1,B.a4,!0,v,new A.e5(new C.dPB(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w),v),B.f,B.L,0,v,v,v,v,v,B.aj),v,v,v),v,new A.bk(t,new A.bp(0.96,1,u),u.k("bk<bP.T>"))),v)},
$S:34}
C.dPB.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aH(d,B.c3,x.w).w,i=l.b,h=i.a.d.a,g=h?B.ei:B.c,f=A.p(14),e=A.M((h?B.bt:B.br).j(0.16),B.r,1)
h=l.c==null
w=h?"Add person":"Edit"
w=A.E(A.c(w,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,16,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1)
v=A.p(8)
u=x.p
v=A.B(A.a([w,A.aM(!1,v,!0,new A.C(B.ex,A.W(B.cF,i.a.d.a?B.bt:B.br,k,k,k,20),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dPm(d),k,k,k,k,k,k,k)],u),B.m,k,B.e,B.j,0,k,k)
w=l.d
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=i.aVQ("Name")
r=l.a
q=r.d==null?k:new C.dPn(r,l.e,a0)
p=A.p(20)
o=i.a.d.a?B.bu:B.nw
n=A.M(B.cW.j(0.35),B.r,1)
m=r.d
t=A.aQ(k,B.M,h,k,!0,B.t,k,A.aR(),w,k,k,k,k,k,2,s.aGC(new A.C(B.eN,A.aM(!1,p,!0,A.r(B.A,C.b0t(m==null?"\ud83d\udc64":A.fP9(r.e,m),18),B.f,k,k,new A.q(o,k,n,k,k,k,B.a6),k,34,k,B.ct,k,k,k,34),k,!0,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k),k)),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.l3,k,B.abY,k,k)
v=A.a([v,B.ad,t,B.Q,A.c("Gender (required)",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.ak,A.B(A.a([A.E(i.aWs("\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","Male",new C.dPo(r,a0),r.d===B.xy),1),B.aa,A.E(i.aWs("\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","Female",new C.dPt(r,a0),r.d===B.a8o),1)],u),B.m,k,B.e,B.j,0,k,k)],u)
if(r.d!=null)B.d.u(v,A.a([B.Q,new A.bJ(B.a5,k,k,A.iA(D.c0V,D.hdX,new C.dPu(r,l.e,a0),A.fP(k,k,k,k,k,k,k,k,k,k,k,B.cW,k,k,k,k,k,k,k,k,k,k,k,k,k,B.cy)),k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=A.a([new A.zM(A.af("[0-9.]",!0,!1,!1,!1),!0,"")],x.aS)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.f,k,k,k,k,k,2,i.aVR("Amount","$ "),B.y,!0,k,!0,k,!1,k,B.am,k,k,s,k,k,B.eK,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.Y)
t=i.a.d.a
s=t?B.a_:B.aQ
q=A.p(10)
p=A.p(10)
o=A.p(10)
n=A.M((t?B.bt:B.br).j(0.22),B.r,1)
t=A.c("Pay by",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
m=C.xr(r.a,!1)
v.push(A.aI(!1,B.a4,!0,q,A.aM(!1,p,!0,A.r(k,A.B(A.a([A.E(A.x(A.a([t,B.bD,A.c(m,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],u),B.B,k,B.e,B.j,0,B.p),1),D.bYC],u),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,n,o,k,k,B.o),k,k,k,k,B.bg,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dPv(r,d,a0),k,k,k,k,k,k,k),B.f,s,0,k,k,k,k,k,B.aj))
if(!h)B.d.u(v,A.a([B.Q,A.c("Extending keeps missed days already counted.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.r,k,k,k,k,k,2,i.aVQ("Note (optional)"),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,2,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.ad)
v.push(A.c("Optional verification",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,12.5,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(A.c("ID photo, selfie, and signature from the person who owes you \u2014 all optional.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(i.b40(r.b.length!==0,B.nM,new C.dPw(r,i,a0),new C.dPx(r,a0),"Upload from gallery","ID photo"))
v.push(i.b40(r.c.length!==0,D.bRO,new C.dPy(r,i,d,a0),new C.dPz(r,a0),"Camera or gallery","Selfie"))
v.push(B.Q)
t=l.w
v.push(new AA.a9l("Signature (optional)",t,new C.dPA(a0),new C.dPp(a0,t),new C.dPq(d,t,a0),k))
v.push(B.ay)
i=i.a.d.a
t=i?B.bt:B.br
s=(i?B.bt:B.br).j(0.28)
s=A.E(A.ec(E.aZ3,new C.dPr(d),A.dq(k,k,k,k,k,k,k,k,k,t,k,k,B.tc,k,new A.bc(A.p(10),B.a1),new A.az(s,1,B.r,-1),k,k,k,k)),1)
t=A.br(B.cW,k,k,k,B.c,k,B.tc,k,new A.bc(A.p(10),B.a1),k,k,k)
v.push(A.B(A.a([s,B.aa,A.E(A.bS(A.c(h?"Save":"Update",k,k,k,k,k,k,B.vV,k,k,k),k,new C.dPs(r,w,d),t),1)],u),B.m,k,B.e,B.j,0,k,k))
return A.r(k,A.cf(A.x(v,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.f,k,new A.aZ(0,1/0,0,j.a.b*0.88),new A.q(g,k,e,f,k,k,B.o),k,k,k,B.tg,B.jx,k,k,360)},
$S:163}
C.dPm.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPn.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dPo.prototype={
$0(){return this.b.$1(new C.dPl(this.a))},
$S:0}
C.dPl.prototype={
$0(){var w=this.a
w.d=B.xy
w.e="\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dPt.prototype={
$0(){return this.b.$1(new C.dPk(this.a))},
$S:0}
C.dPk.prototype={
$0(){var w=this.a
w.d=B.a8o
w.e="\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dPu.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dPv.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(A.zo(null,u.b,A.cb(2020,1,1,0,0,0,0,0),null,s,A.cb(2100,1,1,0,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)u.c.$1(new C.dPj(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPj.prototype={
$0(){var w=this.b
return this.a.a=A.cb(w.gcu(),w.gcs(),w.gcN(),0,0,0,0,0)},
$S:0}
C.dPw.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.QO(!1),$async$$0)
case 2:t=e
if(t!=null)u.c.$1(new C.dPi(u.a,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPi.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dPx.prototype={
$0(){return this.b.$1(new C.dPh(this.a))},
$S:0}
C.dPh.prototype={
$0(){return this.a.b=""},
$S:0}
C.dPy.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.b
q=r.a.d.a?B.ei:B.c
w=3
return A.b(A.bW(q,null,new C.dPf(),t.c,!0,!0,!1,null,!1,!1,x.N),$async$$0)
case 3:p=e
if(p==null){w=1
break}w=4
return A.b(r.QO(p==="camera"),$async$$0)
case 4:s=e
if(s!=null)t.d.$1(new C.dPg(t.a,s))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPf.prototype={
$1(d){var w=null
return A.bo(!0,A.x(A.a([A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.ati,w,w,w,w,new C.dP9(d),!1,w,w,w,w,w,w,w,D.h4u,w,w,w),A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.atg,w,w,w,w,new C.dPa(d),!1,w,w,w,w,w,w,w,D.hb7,w,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),!0,!1,B.af,!0,!0)},
$S:27}
C.dP9.prototype={
$0(){A.a8(this.a,!1).P("camera")
return null},
$S:0}
C.dPa.prototype={
$0(){A.a8(this.a,!1).P("gallery")
return null},
$S:0}
C.dPg.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dPz.prototype={
$0(){return this.b.$1(new C.dPe(this.a))},
$S:0}
C.dPe.prototype={
$0(){return this.a.c=""},
$S:0}
C.dPA.prototype={
$0(){return this.a.$1(new C.dPd())},
$S:0}
C.dPd.prototype={
$0(){},
$S:0}
C.dPp.prototype={
$0(){return this.a.$1(new C.dPc(this.b))},
$S:0}
C.dPc.prototype={
$0(){return B.d.a6(this.a)},
$S:0}
C.dPq.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(A.ajq(u.a,null,null,new C.dPb(u.c,t),t,"Debtor signature"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dPb.prototype={
$4(d,e,f,g){this.a.$1(new C.dP8(this.b,d))},
$S:444}
C.dP8.prototype={
$0(){var w=this.a
B.d.a6(w)
B.d.u(w,this.b)},
$S:0}
C.dPr.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPs.prototype={
$0(){var w=this
if(B.a.i(w.b.a.a).length===0){w.c.L(x.q).f.T(D.fDX)
return}if(w.a.d==null){w.c.L(x.q).f.T(D.fAQ)
return}A.a8(w.c,!1).P(!0)},
$S:0}
C.dPW.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:89}
C.dPX.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=null,q=this.a,p=q.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bt:B.br).j(0.16),B.r,1)
p=A.c("Mark paid?",r,r,r,r,r,r,A.n(r,r,q.a.d.a?B.aQ:B.aD,r,r,r,r,r,r,r,r,16,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=this.b
v=w.b
u=A.Bz(w.c)
v=A.c(v+" \xb7 "+u,r,r,r,r,r,r,A.n(r,r,q.a.d.a?B.bt:B.br,r,r,r,r,r,r,r,r,13,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
u=w.Ao(r).length
u=A.c("Missed days: "+u,r,r,r,r,r,r,A.n(r,r,w.Ao(r).length>0?B.bA:B.cW,r,r,r,r,r,r,r,r,12,r,r,B.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
q=q.a.d.a
w=q?B.bt:B.br
t=(q?B.bt:B.br).j(0.28)
s=x.p
return new A.df(e,!1,A.at(A.aI(!1,B.a4,!0,r,A.r(r,A.x(A.a([p,B.Q,v,u,B.ay,A.B(A.a([A.E(A.ec(B.qd,new C.dPU(d),A.dq(r,r,r,r,r,r,r,r,r,w,r,r,B.jv,r,new A.bc(A.p(10),B.a1),new A.az(t,1,B.r,-1),r,r,r,r)),1),B.aa,A.E(A.bS(D.hby,r,new C.dPV(d),A.br(B.cW,r,r,r,B.c,r,B.jv,r,new A.bc(A.p(10),B.a1),r,r,r)),1)],s),B.m,r,B.e,B.j,0,r,r)],s),B.al,r,B.e,B.O,0,B.p),B.f,r,r,new A.q(o,r,m,n,r,r,B.o),r,r,r,B.z7,B.Hk,r,r,300),B.f,B.L,0,r,r,r,r,r,B.aj),r,r,r),r)},
$S:34}
C.dPU.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPV.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dPQ.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=new C.dPR(r),p=r.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bt:B.br).j(0.14),B.r,1),l=this.b,k=l.b
p=x.p
k=A.B(A.a([A.E(A.c(k,s,1,B.a2,s,s,s,A.n(s,s,r.a.d.a?B.aQ:B.aD,s,s,s,s,s,s,s,s,14,s,s,B.F,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1),A.c(A.Bz(l.c),s,s,s,s,s,s,D.fQN,s,s,s)],p),B.m,s,B.e,B.j,0,s,s)
w=A.kj((r.a.d.a?B.bt:B.br).j(0.12),s,1,s,s,s)
v=q.$3$icon$label$onTap(B.a3q,"View receipt",new C.dPJ(r,d,l))
u=l.x!=null
t=u?B.pN:B.r0
u=u?"Mark unpaid":"Mark paid"
p=A.a([new A.C(D.bFz,k,s),w,v,q.$3$icon$label$onTap(t,u,new C.dPK(r,d,l)),q.$3$icon$label$onTap(B.D5,"Edit",new C.dPL(r,d,l))],p)
if(B.a.i(l.as).length!==0)p.push(q.$3$icon$label$onTap(B.nM,"View / download ID",new C.dPM(r,d,l)))
if(B.a.i(l.at).length!==0)p.push(q.$3$icon$label$onTap(D.bRN,"View / download selfie",new C.dPN(r,d,l)))
if(l.gaIp())p.push(q.$3$icon$label$onTap(B.a4m,"View / download signature",new C.dPO(r,d,l)))
p.push(q.$4$color$icon$label$onTap(B.bA,B.ey,"Delete",new C.dPP(r,d,l)))
p.push(B.at)
return A.bo(!0,new A.C(B.te,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,s,new A.q(o,s,m,n,s,s,B.o),s,s,s,s,s,s,s,s),s),!0,!1,B.af,!0,!0)},
$S:27}
C.dPR.prototype={
$4$color$icon$label$onTap(d,e,f,g){var w,v=null
if(d==null)w=this.a.a.d.a?B.aQ:B.aD
else w=d
return A.aM(!1,v,!0,new A.C(B.fm,A.B(A.a([A.W(e,w,v,v,v,20),B.bc,A.c(f,v,v,v,v,v,v,A.n(v,v,w,v,v,v,v,v,v,v,v,14,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],x.p),B.m,v,B.e,B.j,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,g,v,v,v,v,v,v,v)},
$3$icon$label$onTap(d,e,f){return this.$4$color$icon$label$onTap(null,d,e,f)},
$S:1973}
C.dPJ.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h0I(w,this.c)},
$S:0}
C.dPK.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Tp(this.c)},
$S:0}
C.dPL.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Es(this.c)},
$S:0}
C.dPM.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bH0(w,v.as,"ngmy_cashier_id_"+v.a+".jpg","ID photo \xb7 "+u)},
$S:0}
C.dPN.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bH0(w,v.at,"ngmy_cashier_selfie_"+v.a+".jpg","Selfie \xb7 "+u)},
$S:0}
C.dPO.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h0N(w,this.c)},
$S:0}
C.dPP.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.QN(0,this.c)},
$S:0}
C.dPY.prototype={
$1(d){return d.x==null},
$S:258}
C.dPZ.prototype={
$1(d){return d.x!=null},
$S:258}
C.dQ_.prototype={
$2(d,e){return d+e.c},
$S:1974}
C.dQ0.prototype={
$0(){return this.a.bE6()},
$S:0}
C.dPS.prototype={
$0(){return this.a.agY(this.b)},
$S:0}
C.fIO.prototype={
$1(d){return d.a===this.a},
$S:z+34}
C.fIP.prototype={
$0(){return B.d.gH(D.a5C)},
$S:z+77}
C.dig.prototype={
$0(){var w=this.a
return w.l(new C.die(w,this.b))},
$S:0}
C.die.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.dif.prototype={
$0(){},
$S:0}
C.dih.prototype={
$0(){var w=this.a.gc2h()
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.fLJ.prototype={
$1(d){return C.hoR(A.a4(d,x.N,x.z))},
$S:z+11}
C.fLK.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.fLL.prototype={
$2(d,e){var w=A.co(d.a,null),v=A.co(e.a,null)
if(w!=null&&v!=null)return B.n.aQ(w,v)
return d.d.aQ(0,e.d)},
$S:z+83}
C.h_h.prototype={
$1(d){return d.aj()},
$S:z+12}
C.h7E.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.fHV.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.bSm.prototype={
$2(d,e){var w=this.a.h(0,d),v=w==null?null:B.a.i(J.l(w)).toLowerCase()
return v!=null&&J.er(e,v)?v:null},
$S:1975}
C.h_T.prototype={
$1(d){var w=this
return new C.a0a(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+54}
C.dj_.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.diZ(w,d))},
$S:z+80}
C.diZ.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diO.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=v.e=!1
if(J.cM(u)?v.r>=J.aa(v.d):w)v.r=J.aa(v.d)-1},
$S:0}
C.diL.prototype={
$0(){var w=this.a
w.r=this.b-1
w.w=w.x
w.x=!1},
$S:0}
C.dii.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.dij.prototype={
$0(){var w=this.a
w.r=this.b
w.x=w.w=!0},
$S:0}
C.diP.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dir.prototype={
$1(d){var w=null,v=A.Q(d).ax.a===B.H,u=v?B.ei:B.c,t=A.c("Remove this page?",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),s=A.c("\u201c"+this.a.b+"\u201d will be deleted from this device.",w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dip(d),w,w),A.bS(B.xV,w,new C.diq(d),A.br(B.nq,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,w,u,s,w,w,w,w,t,w)},
$S:18}
C.dip.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.diq.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dis.prototype={
$0(){var w=this.a
w.w=!1
w.r=B.n.D(w.r-1,-1,999)},
$S:0}
C.diM.prototype={
$1(d){return d.a===this.a.y.a},
$S:z+13}
C.diN.prototype={
$0(){return B.d.gH(D.A7)},
$S:z+14}
C.din.prototype={
$1(d){var w=this.a,v=w.y,u=w.gxh(0),t=J.aa(w.d)
w=J.aa(w.d)===1?"page":"pages"
return new C.Uq(v.Q,u,"Family Book \xb7 "+t+" "+w,null)},
$S:z+38}
C.dio.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dit.prototype={
$1(d){var w=this.a,v=w.y,u=B.a.i(w.a.r)
if(u.length===0)u="Our Family Book"
return new C.a_H(v,u,J.aa(w.d),null)},
$S:z+40}
C.diu.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diY.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f
q===$&&A.d()
if(e===0)w=A.ay(s,new C.a_l(r.y,r.gxh(0),J.aa(r.d),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.diW(r),s,s,s,s,s,s,!1,B.a3)
else{w=e-1
v=J.t(r.d,w)
J.aa(r.d)
w=w===r.r&&r.w&&r.a.f
u=r.z
u===$&&A.d()
t=r.Q
t===$&&A.d()
t=new C.bd0(v,e,w,u,t,r.gbUA(),C.hFq(r.y.Q),r.gxh(0),s)
w=t}return A.c9(q,new C.diX(r,e),new A.C(B.a1z,w,s))},
$S:1976}
C.diX.prototype={
$2(d,e){var w,v,u=this.a,t=u.f
t===$&&A.d()
t=t.f
if(t.length!==0&&B.d.gcZ(t).ay){t=this.b
u=x.cy.a(B.d.gcZ(u.f.f)).gvO(0)
w=t-(u==null?t:u)}else w=0
v=B.h.D(w,-1,0)
u=A.dA()
t=u.a
t.$flags&2&&A.aj(t)
t[11]=0.0013
u.fX(v*3.141592653589793*0.5)
return A.fQ(B.a5,A.d1(e,B.h.D(1+v*0.5,0,1)),null,u,!0)},
$S:47}
C.diW.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJC(B.qK,B.iz)},
$S:0}
C.diH.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.diI.prototype={
$0(){return this.a.as=!0},
$S:0}
C.diJ.prototype={
$0(){return this.a.as=!1},
$S:0}
C.diG.prototype={
$3(d,e,f){return this.a.c1x(e==="family-book")},
$S:1977}
C.diE.prototype={
$0(){var w=this.a
return w.l(new C.diD(w))},
$S:0}
C.diD.prototype={
$0(){return this.a.w=!0},
$S:0}
C.diF.prototype={
$0(){var w=this.a.c
w.toString
A.a8(w,!1).P(null)
return null},
$S:0}
C.dik.prototype={
$1(d){var w,v,u=null,t=A.p(26),s=E.kk.j(0.5),r=x.p,q=A.a([D.h33,B.ad],r),p=this.a
if(B.a.i(p.a.x).length!==0){w=J.ca(p.d)?"Write this book":"Write a new book"
q.push(p.a_o(d,B.e7,w,J.ca(p.d)?"Choose English or Swahili, then describe the book":"A brand new book for your shelf. Choose English or Swahili, then describe it","write"))}if(p.a.f)q.push(p.a_o(d,I.ar5,"Fix or change something","Correct a word, rewrite a page, add to it, or redesign the cover","fix"))
if(J.cM(p.d)){r=A.a([],r)
w=this.b
v=w==="en"
if(v)r.push(new A.C(B.cw,A.c("Your book is in English.",u,u,u,u,u,u,A.n(u,u,D.kL.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
w=w==="sw"
if(w)r.push(new A.C(B.cw,A.c("Your book is in Swahili.",u,u,u,u,u,u,A.n(u,u,D.kL.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
if(w)r.push(p.a_o(d,O.asf,"Make my Swahili sound natural","A native-speaker editor rewrites every page so it reads like real Swahili","polish"))
if(!w)r.push(p.a_o(d,B.oI,"Translate my book to Swahili","Every page, from English into Kiswahili","sw"))
if(!v)r.push(p.a_o(d,B.oI,"Translate my book to English","Every page, from Swahili into English","en"))
B.d.u(q,r)}return A.eW(u,E.Cf,A.bo(!0,new A.C(B.wQ,A.x(q,B.B,u,B.e,B.O,0,B.p),u),!0,!1,B.af,!0,!0),u,u,u,B.Pb,u,B.dh,u,new A.bc(t,new A.az(s,1.4,B.r,-1)),u)},
$S:44}
C.diK.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.dix.prototype={
$1(d){var w=this.a,v=w.r>=0&&J.cM(w.d)
return new C.a0c(v,J.cM(w.d),w.r+1,null)},
$S:z+44}
C.diy.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Cf,new A.jk(this.a,new C.diw(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:286}
C.diw.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.abC,Z.vN,A.E(A.c(e,w,w,w,w,w,w,B.jM,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:761}
C.diz.prototype={
$0(){return this.a.a=!1},
$S:51}
C.diA.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.diB.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diC.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.a
w=2
return A.b(C.BF(r.c,r.d,u.b),$async$$0)
case 2:r=s.a
t=u.c
w=3
return A.b(C.T3(r.c,r.d,t),$async$$0)
case 3:if(s.c!=null)s.l(new C.div(s,t))
w=4
return A.b(s.ln(),$async$$0)
case 4:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.div.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diR.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Cf,new A.jk(this.a,new C.diQ(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:286}
C.diQ.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.abC,Z.vN,A.E(A.c(e,w,w,w,w,w,w,B.jM,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:761}
C.diS.prototype={
$0(){return this.a.a=!1},
$S:51}
C.diT.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.diU.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.diV.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(C.BF(s.c,s.d,u.b),$async$$0)
case 2:w=3
return A.b(t.ln(),$async$$0)
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dil.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.bla(B.qK,A9.OP)},
$S:0}
C.dim.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJC(B.qK,A9.OP)},
$S:0}
C.dkM.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dkN.prototype={
$1(d){var w=this.a
return w.l(new C.dkL(w))},
$S:8}
C.dkL.prototype={
$0(){return this.a.e="page"},
$S:0}
C.dkO.prototype={
$1(d){var w=this.a
return w.l(new C.dkK(w))},
$S:8}
C.dkK.prototype={
$0(){return this.a.e="book"},
$S:0}
C.dkP.prototype={
$1(d){var w=this.a
return w.l(new C.dkJ(w))},
$S:8}
C.dkJ.prototype={
$0(){return this.a.e="cover"},
$S:0}
C.dkQ.prototype={
$0(){var w=this.a
return w.l(new C.dkI(w,this.b))},
$S:0}
C.dkI.prototype={
$0(){var w=this.b
this.a.d.sb7(0,w)
return w},
$S:0}
C.dkR.prototype={
$0(){var w=this.a,v=B.a.i(w.d.a.a)
if(v.length===0)return
w=w.ga3r()
A.a8(this.b,!1).P(new A.brQ(w,v))},
$S:0}
C.dje.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.djd.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d,t=this.b.a
t=t==="main"?u:u+"~"+t
return new C.a08(v,t,u,w.e,w.f,w.r,w.w,null)},
$S:z+50}
C.dji.prototype={
$1(d){return d.a===this.a},
$S:z+52}
C.djh.prototype={
$1(d){var w,v=null,u=this.b,t=this.a.bbe(u)
u=u.c
w=u===1?"page":"pages"
w=A.c("\u201c"+t+"\u201d and its "+u+" "+w+" will be deleted from this device.",v,v,v,v,v,v,B.hV,v,v,v)
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.djf(d),v,v),A.bS(B.xV,v,new C.djg(d),A.br(B.nq,v,v,v,v,v,v,v,v,v,v,v))],x.p),v,v,E.Cf,w,v,v,v,v,D.h1Q,v)},
$S:18}
C.djf.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.djg.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.djj.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.djk.prototype={
$2(d,e){var w,v,u,t=null,s=(e.b-32-14)/2,r=A.a([],x.p)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)r.push(new A.a6(s,t,w[u],t))
return A.cf(A.bY(B.bE,r,B.bp,t,18,14),B.t,t,B.y,t,t,D.bGz,t,t,B.ah)},
$S:325}
C.djc.prototype={
$0(){return this.a.RD(0,this.b)},
$S:0}
C.djb.prototype={
$0(){return this.a.R1(0,this.b)},
$S:0}
C.cQr.prototype={
$1(d){return d.a===this.a.c.a},
$S:z+13}
C.cQs.prototype={
$0(){return B.d.gH(D.A7)},
$S:z+14}
C.cQt.prototype={
$4(d,e,f,g){var w=null,v=A.p(e)
return A.bT(0,new A.C(d,new A.bQ(new A.q(w,w,A.M(this.a.j(f),B.r,g),v,w,w,B.o),B.bl,w,w),w),0,0,0)},
$S:1979}
C.d9u.prototype={
$1(d){return this.a.l(new C.d9t(this.b,this.c))},
$S:8}
C.d9t.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.d9T.prototype={
$1(d){return this.a.l(new C.d9G())},
$S:2}
C.d9G.prototype={
$0(){},
$S:0}
C.d9U.prototype={
$1(d){return this.a.l(new C.d9F())},
$S:2}
C.d9F.prototype={
$0(){},
$S:0}
C.d9V.prototype={
$0(){var w=this.a
return w.l(new C.d9E(w,this.b))},
$S:0}
C.d9E.prototype={
$0(){var w=this.a
return w.d=w.goR().GQ(this.b.a)},
$S:0}
C.d9W.prototype={
$0(){var w=this.a
return w.l(new C.d9D(w,this.b))},
$S:0}
C.d9D.prototype={
$0(){var w=this.a
return w.d=w.goR().cO4(this.b)},
$S:0}
C.d9X.prototype={
$1(d){return this.a.l(new C.d9C())},
$S:2}
C.d9C.prototype={
$0(){},
$S:0}
C.d9Y.prototype={
$0(){var w=this.a
return w.l(new C.d9B(w,this.b))},
$S:0}
C.d9B.prototype={
$0(){var w=this.a
return w.d=w.goR().cO9(this.b.a)},
$S:0}
C.d9Z.prototype={
$1(d){var w=this.a
return w.l(new C.d9O(w,d))},
$S:6}
C.d9O.prototype={
$0(){var w=this.a
return w.d=w.goR().cP3(this.b)},
$S:0}
C.da_.prototype={
$1(d){var w=this.a
return w.d=w.goR().aGx(d)},
$S:2}
C.da0.prototype={
$1(d){var w=this.a
return w.d=w.goR().cOc(d)},
$S:2}
C.da2.prototype={
$1(d){var w=this.a
return w.d=w.goR().cP1(d)},
$S:2}
C.da3.prototype={
$1(d){var w=this.a
return w.l(new C.d9N(w,d))},
$S:8}
C.d9N.prototype={
$0(){var w=this.a
return w.d=w.goR().cOT(this.b)},
$S:0}
C.da4.prototype={
$0(){var w=this.a,v=w.goR(),u=B.a.i(w.gxh(0).a.a),t=B.a.i(w.gaDE().a.a)
u=v.bfW(B.a.i(w.gato().a.a),t,u)
A.a8(this.b,!1).P(u)
return null},
$S:0}
C.bSw.prototype={
$1(d){this.a.f.sp(0,d.a/1e6)},
$S:7}
C.bSq.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bSp(w,d))},
$S:12}
C.bSp.prototype={
$0(){var w=this.a,v=w.db.length,u=Math.min(v,w.dx+2)
w.dx=u
if(u>=v){w.r.c=!1
this.b.a5(0)}},
$S:0}
C.bSz.prototype={
$0(){var w=this.a
w.dx=w.db.length
w.r.c=!1},
$S:0}
C.bSr.prototype={
$0(){var w=this.a
w.Q=D.b3D
w.aev(1)
w.r.x=null},
$S:0}
C.bSs.prototype={
$0(){var w,v,u=this.a
if(u.c==null||u.Q!==D.b3D)return
w=new A.e6()
w.d_(u.as*13+u.a.e)
v=u.r
v.Q=3+w.aL(3)
v.z=D.d7z[w.aL(6)]
v.as=u.f.a+2.6},
$S:0}
C.bSv.prototype={
$0(){var w=this.a
w.Q=D.aed
w.aev(2)
w.r.z=null},
$S:0}
C.bSu.prototype={
$0(){var w,v,u=this,t=u.a,s=t.fr=u.c
t.Q=D.hWk
t.aev(3)
w=t.r
w.d=s
w.x="I say: "+t.gDm()[t.as].b[u.b]
t=t.f
w.y=t.a+2.2
v=u.d
w.Q=3+v.aL(3)
w.z=s?D.deN[v.aL(4)]:D.dBS[v.aL(3)]
w.as=t.a+2.8},
$S:0}
C.bSx.prototype={
$0(){var w=this.a
w.Q=D.b3E
w.CW=this.b
w.cy=1
w.aev(4)
w.r.f=w.f.a+5},
$S:0}
C.bSy.prototype={
$0(){},
$S:0}
C.bSt.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSn.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bSo.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bU2.prototype={
$0(){var w=this
return w.a.RV(w.b,0,w.c,w.d)},
$S:0}
C.bU3.prototype={
$0(){var w=this
return w.a.RV(w.b,3,w.c,w.d)},
$S:0}
C.bU4.prototype={
$0(){var w=this
return w.a.RV(w.b,1,w.c,w.d)},
$S:0}
C.bU5.prototype={
$0(){var w=this
return w.a.bU0(w.b,w.c,w.d)},
$S:0}
C.bU6.prototype={
$0(){var w=this
return w.a.RV(w.b,4,w.c,w.d)},
$S:0}
C.bU7.prototype={
$0(){var w=this
return w.a.RV(w.b,2,w.c,w.d)},
$S:0}
C.bU8.prototype={
$0(){var w=this
return w.a.RV(w.b,5,w.c,w.d)},
$S:0}
C.bU9.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:762}
C.bU1.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=D.a6P[d],p=q.a.X(0,new A.k(0,-q.b*1.2*124)),o=A.h9(r,B.cM,r,3,r,A.cY(r,r,r,r,r,r,r,r,r,D.fHN,e),B.a8,B.cg,r,B.e4,B.ci)
o.nJ(130)
w=o.b.a.c
w=p.av(0,new A.k(0,w.gb2(w)/2+8))
v=o.b
u=v.c
v=v.a.c
t=A.bv(A.bX(w,v.gb2(v)+12,u+18),B.i5)
u=this.a
v=t.eN(B.dU)
w=$.T()
s=A.L()
s.r=B.dK.gp(0)
u.ap(v,s)
s=A.L()
s.r=D.qC.gp(0)
u.ap(t,s)
w=new A.aG(w.r,B.ai,r,r,A.a([],x.v))
s=p.a
v=t.d-1
w.E(new A.b0(s-5,v))
w.E(new A.aq(s+1,p.b+1))
w.E(new A.aq(s+6,v))
w.E(new A.by())
v=A.L()
v.r=D.qC.gp(0)
u.ae(w,v)
o.a2(u,new A.k(t.a+9,t.b+6))},
$S:763}
C.bSN.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.bSO.prototype={
$2(d,e){var w=this.a,v=B.n.aQ(w.an9(d),w.an9(e))
if(v!==0)return v
return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.fvF.prototype={
$1(d){return d!==this.a&&B.a.i(d).length!==0},
$S:3}
C.h7u.prototype={
$2(d,e){if(e!=null)J.bR(this.a.bX(0,d,new C.h7v()),e)},
$S:z+66}
C.h7v.prototype={
$0(){return A.a([],x.J)},
$S:z+76}
C.h7w.prototype={
$1(d){return d!==this.a},
$S:3}
C.h7x.prototype={
$1(d){var w=d.a,v=this.a
return w!==v.a&&w!==this.b.a&&d.c===v.c},
$S:z+1}
C.h7y.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h7t(this.c,d))},
$S:3}
C.h7t.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.h7z.prototype={
$1(d){return d!==this.a},
$S:3}
C.h7A.prototype={
$1(d){return d!==this.a},
$S:3}
C.h7B.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h7s(this.c,d))},
$S:3}
C.h7s.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.fJp.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return J.aa(w)>this.a.a},
$S:3}
C.fZc.prototype={
$1(d){return d.Q},
$S:z+15}
C.fZd.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.fFb.prototype={
$1(d){return this.a>=d.c},
$S:z+17}
C.fMF.prototype={
$1(d){return d.c>this.a},
$S:z+17}
C.bNx.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.h7V.prototype={
$2(d,e){return B.n.aQ(C.hB9(d),C.hB9(e))},
$S:229}
C.h7W.prototype={
$1(d){return d!==this.a},
$S:3}
C.fZO.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.bLE.prototype={
$0(){var w=this.a
w.ch=!0
w.b9v()},
$S:0}
C.bLz.prototype={
$0(){},
$S:0}
C.bLF.prototype={
$1(d){return d.f<=0},
$S:z+26}
C.bLx.prototype={
$0(){},
$S:0}
C.bLy.prototype={
$0(){},
$S:0}
C.bLD.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([A.bT(0,A.b4(u,u,u,new C.bdF(t,u),B.aw),0,0,0)],x.p)
if(t.dy.length!==0&&t.dx<t.fr){w=B.w.j(0.7)
v=A.p(14)
s.push(A.ao(u,A.r(u,A.c(t.dy,u,u,u,u,u,u,D.fPs,B.K,u,u),B.f,u,u,new A.q(w,u,u,v,u,u,B.o),u,u,u,u,B.bX,u,u,u),u,u,14,14,6,u))}return A.ay(B.c_,new A.an(B.a0,u,B.ac,B.t,s,u),B.y,!1,u,u,u,u,u,u,u,new C.bLA(t,e),u,u,u,u,u,u,u,new C.bLB(t,e),u,u,u,u,u,u,u,u,u,new C.bLC(t,e),u,u,u,u,!1,B.a3)},
$S:35}
C.bLA.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bLC.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:23}
C.bLB.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bLw.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.crv.prototype={
$0(){var w=this,v=w.a
v.ax=w.b
v.at=w.c.a+" is not a child of "+w.d+". Try someone else."},
$S:0}
C.crw.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cru(w))},
$S:0}
C.cru.prototype={
$0(){return this.a.ax=-1},
$S:0}
C.crx.prototype={
$0(){var w=this,v=w.a
v.gj7()[w.b]=w.c
v.at=w.d.a+" is a child of "+w.e+". The branch grows!"},
$S:0}
C.cry.prototype={
$2(d,e){return d+e.c.length},
$S:z+29}
C.crz.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.crA.prototype={
$0(){},
$S:0}
C.crB.prototype={
$0(){var w=this.a
w.z=w.XW(++w.e)
w.Q=A.c7(w.gkV()[w.e].c.length,-1,!1,x.S)
w.y=0
w.at=""},
$S:0}
C.crr.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.crs.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=a3.b,h=a3.d,g=this.a,f=g.gj7().length,e=i/2,d=new C.crt(i,f,h),a0=g.as,a1=A.a0(a0).k("ba<2>")
a0=A.A(new A.ba(a0,a1),a1.k("K.E"))
a0=A.bT(0,A.c9(new A.hQ(a0),new C.crm(g,new A.k(e,56),f,d),j),0,0,0)
a1=this.b
w=g.gj7().length!==0&&!B.d.q(g.gj7(),-1)
v=x.p
e=A.a([a0,A.ao(j,new C.R5(a1.b,a1.a,76,w,j),j,j,e-50,j,4,j)],v)
for(a0=x.W,a1=x.dN,u=0;u<f;++u)e.push(new A.cS(d.$1(u).a-44,d.$1(u).b-48,j,j,j,j,new U.Nf(new C.crn(g,u),new C.cro(g,u),new C.crp(g,u),j,j,new A.b8("slot-"+u,a0),a1),j))
a1=g.at
if(a1.length!==0)e.push(A.ao(j,A.c(a1,j,j,j,j,j,j,A.n(j,j,B.a.q(a1,"not a child")?B.iE:B.be,j,j,j,j,j,j,j,j,13,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),B.K,j,j),j,j,0,0,h*0.76-6,j))
if(g.gj7().length!==0&&!B.d.q(g.gj7(),-1)){a0=g.e+1>=g.gkV().length?"See my result":"Next family"
g=A.at(C.uy(a0,g.gqE(g),B.cU,B.jh,D.fA),j,j,j)}else{a1=A.a([],v)
w=x.gc
v=x.gW
t=x.X
u=0
for(;;){s=g.z
if(!(u<(s===$?g.z=g.XW(0):s).length))break
if(!B.d.q(g.gj7(),u)){r=""+u
q=g.e
p=g.ax===u?1:0
s=g.z
if(s===$){s=g.z=g.XW(0)
o=s}else o=s
n=s[u]
n=A.e0(B.A,new C.R5(n.b,o[u].a,62,!0,j),1.15,j,j)
s=g.z
if(s===$){s=g.z=g.XW(0)
o=s}else o=s
m=s[u]
l=o[u]
k=l.a
a1.push(new A.rp(new A.bp(0,p,t),new C.crq(),new U.EL(u,j,new C.R5(l.b,k,62,!1,j),new A.kK(0.25,new C.R5(m.b,k,62,!1,j),j),new A.mh(n,B.aj,!1,0,B.L,j,j,j,j,!0,B.f,B.a4,j,j),B.J,U.hFi(),!0,!0,j,j,j,j,j,j,!1,B.iM,j,new A.b8("chip-"+r,a0),w),B.b4,B.jg,j,new A.b8("t"+r+"-"+q,a0),v))}++u}g=A.bY(B.hb,a1,B.bp,j,6,8)}e.push(A.ao(0,g,j,j,0,0,j,j))
return new A.an(B.a0,j,B.ac,B.t,e,j)},
$S:64}
C.crt.prototype={
$1(d){return new A.k(this.a*(d+0.5)/this.b,this.c*0.62)},
$S:754}
C.crm.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.a([],x.g)
for(w=q.c,v=q.d,u=0;u<w;++u)o.push(v.$1(u))
v=A.a([],x.n)
for(t=q.a,s=t.as,u=0;u<w;++u){r=s.h(0,u)
if(r==null)r=p
else{r=r.x
r===$&&A.d()}v.push(r==null?0:r)}w=t.gj7().length!==0&&!B.d.q(t.gj7(),-1)
return A.b4(p,p,p,new C.bd9(q.b,o,v,w,p),B.aw)},
$S:57}
C.cro.prototype={
$1(d){return this.a.gj7()[this.b]===-1},
$S:z+30}
C.crp.prototype={
$1(d){return this.a.cRZ(this.b,d.a)},
$S:z+31}
C.crn.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=this.b,s=u.gj7()[t]!==-1,r=A.p(18),q=e.length!==0?B.cU.j(0.3):B.L
if(s)w=v
else w=A.M(e.length!==0?B.cU:B.kn,B.r,2)
u=s?A.lB(new C.crl(),A.at(new C.R5(u.gaFY()[u.gj7()[t]].b,u.gaFY()[u.gj7()[t]].a,62,!1,v),v,v,v),B.mE,B.jg,v,v,new A.bp(0.3,1,x.X),x.i):D.bez
return A.db(v,u,v,v,B.b4,new A.q(q,v,w,r,v,v,B.o),B.a4,v,100,v,v,v,v,v,88)},
$S:1982}
C.crl.prototype={
$3(d,e,f){return A.e0(B.A,f,e,null,null)},
$S:108}
C.crq.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*24)*8*(1-e),0))},
$S:108}
C.cRv.prototype={
$1(d){return d>=1},
$S:119}
C.cGo.prototype={
$1(d){var w=this.a
if(w.c==null||w.as)return
if(w.f<w.gkV()[w.e].d.length)w.l(new C.cGn(w))},
$S:12}
C.cGn.prototype={
$0(){return this.a.f++},
$S:0}
C.cGw.prototype={
$0(){var w,v=this.a
v.as=!0
w=this.b
v.ay=w
v.r+=w;++v.w},
$S:0}
C.cGx.prototype={
$0(){var w=this.a,v=this.b
w.z.K(0,v)
w.Q=v},
$S:0}
C.cGy.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cGv(w))},
$S:0}
C.cGv.prototype={
$0(){return this.a.Q=-1},
$S:0}
C.cGz.prototype={
$0(){return this.a.f++},
$S:0}
C.cGA.prototype={
$0(){var w=this.a
w.at=!0
w.x=this.b},
$S:0}
C.cGB.prototype={
$0(){},
$S:0}
C.cGC.prototype={
$0(){var w=this.a;++w.e
w.f=1
w.z.a6(0)
w.as=!1
w.ay=0},
$S:0}
C.cGq.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.cGr.prototype={
$3(d,e,f){var w=null
return A.lB(new C.cGp(this.a,e),w,B.b4,B.hN,w,w,new A.bp(w,this.b,x.X),x.i)},
$S:1983}
C.cGp.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=B.cU.j(u.as?0.6:0.15)
t=A.a([new A.ad(0,B.I,t,B.J,u.as?40:18)],x.V)
w=this.b
return A.r(v,A.i9(new A.BP(new A.uV(B.w.j(e),B.MC,v,B.Zd),H.bYi(A.b4(v,v,v,new C.aCg(u.gkV()[u.e].c,u.as,v),B.aw),new A.EQ(w,w,B.X3)),v),B.ap),B.f,v,v,new A.q(v,v,v,v,t,v,B.a6),v,190,v,v,v,v,v,190)},
$S:1984}
C.cGs.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,14*(1-e))),e)},
$S:91}
C.cGt.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*22)*8*(1-e),0))},
$S:108}
C.cGu.prototype={
$0(){return this.a.bqD(this.b)},
$S:0}
C.f7v.prototype={
$1(d){var w=d.a/1e6,v=this.a,u=Math.min(0.05,w-v.anI$)
v.anI$=w
v.qr$.sp(0,w)
v.arB(u)},
$S:7}
C.fhN.prototype={
$1(d){var w=this.a,v=w.c.length,u=Math.min(v,w.d+2)
w.d=u
if(u>=v)d.a5(0)
w.a.$0()},
$S:12}
C.bTy.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bTx())},
$S:0}
C.bTx.prototype={
$0(){},
$S:0}
C.bTv.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.bTt.prototype={
$0(){},
$S:0}
C.bTu.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
if(p.c==null){w=1
break}s=p.x
r=p.gNr()
w=s+1>=r.length?3:5
break
case 3:q=C.bHc(p.gaqs(0),0,r.length)
p.l(new C.bTq(p,q))
o=p
w=6
return A.b(C.BZ(p.a.d,q),$async$$0)
case 6:o.z=e
s=p.a
o=p
w=7
return A.b(C.C_(s.d,s.c.a,"school",p.gaqs(0)*10),$async$$0)
case 7:o.at=e
if(p.c!=null)p.l(new C.bTr())
w=4
break
case 5:p.l(new C.bTs(p))
p.gqL().Wz(r[p.x].a)
case 4:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.bTq.prototype={
$0(){var w=this.a
w.as=!0
w.y=this.b},
$S:0}
C.bTr.prototype={
$0(){},
$S:0}
C.bTs.prototype={
$0(){return this.a.x++},
$S:0}
C.bTw.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bTp.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.f7w.prototype={
$0(){var w,v=this,u=v.a,t=46+Math.sin(u*3.1)*8,s=-90+Math.sin(u*4.3)*10,r=new A.k(t,s),q=v.b,p=v.d,o=p?C.hFw(u,1):0,n=v.e,m=n?0.9:0.3
if(n)n=Math.sin(u*9)*2
else n=p?Math.sin(u*4):0
w=p?r:D.EF
C.T1(q,D.eAV,0,0.2,-0.6,-0.2,null,w,D.ezE,v.c,o,n,1.2,m,0,u,-0.3)
if(p){u=v.f.X(0,new A.k(Math.sin(u*3)*14,Math.sin(u*2)*6))
$.T()
p=A.L()
p.r=D.GG.gp(0)
p.c=3
p.d=B.bF
q.ag(new A.k(372+1.2*t,470+1.2*s),u,p)}},
$S:0}
C.f7x.prototype={
$0(){var w=this.b,v=this.c,u=v?0.3:0
v=v?Math.max(0,Math.sin(w*1.7))*2:0
return C.T1(this.a,D.eA0,0,u,0.7,-0.5,null,null,D.Kb,5,0,v,1.05,0.3,0,w,0.3)},
$S:0}
C.f7y.prototype={
$0(){var w=this.b,v=this.c?Math.max(0,Math.sin(w*1.9+1))*2.4:0
return C.T1(this.a,D.eBH,0,0,0.8,-0.5,null,null,D.Kb,2,0,v,1.2,0.3,0,w,0.35)},
$S:0}
C.f7z.prototype={
$0(){var w=this,v=w.a.b.Q&&!w.d?0.5:0.1
return C.T1(w.b,D.eAP,0,v,-0.8,-0.5,null,null,D.Kb,4,0,0,1.2,0.25,0,w.c,-0.35)},
$S:0}
C.f7A.prototype={
$0(){var w,v,u,t,s,r=this,q=r.a,p=q.b,o=p.Q&&!r.b&&p.w.length<=p.x
p=r.c
w=r.d
v=r.e
u=v?0.9:0.3
t=o?0.5:0
s=v?Math.sin(w*9)*2.4:0
if(o)v=new A.k(34,-122+Math.sin(w*5)*5)
else v=v?D.eAT:D.EF
C.T1(p,D.eAj,0,t,0,-0.6,null,v,D.Kb,3,0,s,1.3,u,0,w,0)
q=q.cck(new A.k(222,455),9)
$.T()
w=A.L()
w.r=B.cU.gp(0)
p.ae(q,w)},
$S:0}
C.f7B.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:762}
C.bTb.prototype={
$2(d,e){return d+e},
$S:70}
C.bTm.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bTn.prototype={
$0(){return this.a.y=-1},
$S:0}
C.bTo.prototype={
$0(){var w,v,u=this,t=u.a,s=u.c
t.gj7()[u.b]=s
t.gj7()[u.d]=t.y
w=t.as
v=t.qr$
w.n(0,s,v.a+0.5)
w.n(0,t.y,v.a+0.5)
t.y=-1},
$S:0}
C.bTi.prototype={
$1(d){return d},
$S:96}
C.bTh.prototype={
$0(){var w,v,u=this.a
u.at=!0
w=this.b
u.ax=w
u.y=-1
v=u.qr$
if(w){++u.r
u.CW=v.a+3}else u.cx=v.a+1.6},
$S:0}
C.bTj.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.bTk.prototype={
$0(){},
$S:0}
C.bTl.prototype={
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
C.bTd.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.bTe.prototype={
$2(d,e){var w=this.a
w=w.gkV()[w.f].e
return B.n.aQ(w[d],w[e])},
$S:70}
C.bTf.prototype={
$2(d,e){var w=null,v=C.hfM(new A.au(A.aO(1/0,e.a,e.b),A.aO(1/0,e.c,e.d))),u=this.a
return A.ay(B.c_,new A.dS(A.b4(w,w,w,new C.bkk(u,u.qr$),B.aw),w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bTc(u,v),w,w,w,w,!1,B.a3)},
$S:35}
C.bTc.prototype={
$1(d){var w,v,u,t=d.b,s=this.b,r=s.c,q=(t.b-s.b)/r
if(q>380&&q<760){w=this.a
v=w.gj7().length
u=B.n.D(B.h.bb((t.a-s.a)/r/450*v),0,v-1)
w.d1T(w.gj7()[u])}},
$S:23}
C.bTg.prototype={
$1(d){var w=this.a
return w.gkV()[w.f].d[d]},
$S:79}
C.dsG.prototype={
$2(d,e){return 0},
$S:70}
C.bSY.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bSX())},
$S:0}
C.bSX.prototype={
$0(){},
$S:0}
C.bSW.prototype={
$0(){},
$S:0}
C.bSQ.prototype={
$0(){},
$S:0}
C.bSR.prototype={
$0(){},
$S:0}
C.bSV.prototype={
$0(){var w=this.a
w.ax=this.c
w.r=D.Br},
$S:0}
C.bSU.prototype={
$1(d){var w=null,v=this.a.gqL(),u=A.c(d,w,w,w,w,w,w,D.aXF,w,w,w),t=v.gbn0(0)
return A.ay(B.c_,A.x(A.a([u,B.bD,A.c(t+(v.d<v.c.length?"\u258d":""),w,w,w,w,w,w,D.aXT,w,w,w)],x.p),B.B,w,B.e,B.j,0,B.p),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v.gbsY(v),w,w,w,w,w,w,!1,B.a3)},
$S:117}
C.bSS.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bST.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSP.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.e15.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e16.prototype={
$1(d){return this.a},
$S:41}
C.e17.prototype={
$0(){var w=this.a
return w.d=w.gTs().bfo(this.b)},
$S:0}
C.e13.prototype={
$1(d){return new C.Ur(this.a,null)},
$S:z+32}
C.e14.prototype={
$1(d){return d.a===this.a.a},
$S:z+33}
C.e12.prototype={
$1(d){var w=null,v=this.a.b
v=A.c('"'+(v.length===0?"Untitled":v)+'" will be removed for everyone in the family.',w,w,w,w,w,w,B.hV,w,w,w)
return A.es(A.a([A.bM(!1,E.aZa,w,w,!0,w,w,w,new C.e10(d),w,w),A.bM(!1,D.h93,w,w,!0,w,w,w,new C.e11(d),w,w)],x.p),w,w,D.fA,v,w,w,w,w,D.fWZ,w)},
$S:18}
C.e10.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e11.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e1_.prototype={
$0(){var w=null,v=this.a.c.L(x.q).f,u=this.b
return v.T(A.b6(w,w,w,w,w,B.t,w,A.c(u==null?"Not ready yet.":u,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
$S:0}
C.e18.prototype={
$1(d){var w=this.a.f,v=w.h(0,d)
return(v==null?0:v)>0?"Best "+A.v(w.h(0,d)):"NEW"},
$S:13}
C.e19.prototype={
$0(){var w=this.a,v=this.b,u=C.bF3(v,10,w.r,!1)
return w.uW(C.hoS(w.a.d,"kahoot",u,w.gb77(),v.b,"Family Kahoot",v.a))},
$S:0}
C.e1a.prototype={
$0(){var w=this.a
return w.uW(new C.amI(this.b,w.a.d,w.r,null))},
$S:0}
C.e1b.prototype={
$0(){var w=this.a
return w.uW(new C.akP(this.b,w.a.d,w.r,null))},
$S:0}
C.e1e.prototype={
$0(){var w=this.a
return w.uW(new C.avr(this.b,w.a.d,w.r,null))},
$S:0}
C.e1f.prototype={
$0(){var w=this.a
return w.uW(new C.azp(this.b,w.a.d,w.r,null))},
$S:0}
C.e1g.prototype={
$0(){var w=this.a
return w.uW(new C.amL(this.b,w.a.d,w.r,null))},
$S:0}
C.e1h.prototype={
$0(){var w=this.a
return w.uW(new C.amP(this.b,w.a.d,w.r,null))},
$S:0}
C.e1i.prototype={
$0(){var w=this.a
return w.uW(new C.amR(this.b,w.a.d,w.r,null))},
$S:0}
C.e1j.prototype={
$0(){var w,v=this.a,u=this.b,t=B.a.i(u.b)
if(t.length===0)t="Family game"
w=u.d2n()
return v.uW(C.hoS(v.a.d,"creator_"+u.a,w,v.gb77(),"A game by the family",t,this.c.a))},
$S:0}
C.e1k.prototype={
$0(){return this.a.Pw(this.b)},
$S:0}
C.e1l.prototype={
$0(){return this.a.Yn(0,this.b)},
$S:0}
C.e1c.prototype={
$0(){return this.a.Pw(null)},
$S:0}
C.e1d.prototype={
$0(){return this.a.L(x.q).f.T(D.fAW)},
$S:0}
C.bT9.prototype={
$0(){var w=this.a
w.d=D.b2G
w.z=3},
$S:0}
C.bTa.prototype={
$1(d){var w=this.a
if(w.z<=1){d.a5(0)
w.aQx()}else w.l(new C.bT8(w))},
$S:12}
C.bT8.prototype={
$0(){return this.a.z--},
$S:0}
C.bT_.prototype={
$0(){var w=this.a
w.d=D.adU
w.y=-1
w.as=w.a.w[w.e].r},
$S:0}
C.bT0.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bSZ(w))
if(w.as<=0){d.a5(0)
w.b73(-1)}},
$S:12}
C.bSZ.prototype={
$0(){var w=this.a
return w.as=Math.max(0,w.as-0.1)},
$S:0}
C.bT5.prototype={
$0(){var w=this.b
w.y=this.c
w.Q=this.a.a
w.d=D.XL},
$S:0}
C.bT6.prototype={
$0(){return this.a.e++},
$S:0}
C.bT2.prototype={
$0(){var w=this.a
w.d=D.b2H
w.ay=this.b},
$S:0}
C.bT3.prototype={
$0(){var w=this.a
w.ch=this.b
w.CW=this.c},
$S:0}
C.bT7.prototype={
$2(d,e){return B.n.aQ(e.b,d.b)},
$S:1985}
C.bT4.prototype={
$0(){return this.a.LS(this.b)},
$S:0}
C.bT1.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSA.prototype={
$0(){var w,v,u,t=this.a,s=t.a,r=$.aA()
s=A.a([new A.aw(new A.bi(s,B.b7,B.aN),r)],x.cF)
for(t=t.b,w=t.length,v=0;v<t.length;t.length===w||(0,A.H)(t),++v){u=t[v]
s.push(new A.aw(new A.bi(u,B.b7,B.aN),r))}return s},
$S:1986}
C.bSB.prototype={
$0(){return this.a.gDW().c.push(C.h9E(null,0,20,""))},
$S:0}
C.bSL.prototype={
$1(d){var w=null
return A.bC(w,new A.b7(4,A.p(12),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,B.dq,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.F8,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
$S:249}
C.bSK.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.gDW().c,m=this.b,l=n[m],k=o.cfw(l),j=B.c.j(0.06),i=A.p(18),h=A.M(B.aY,B.r,1),g=x.p,f=A.a([A.c("Question "+(m+1),p,p,p,p,p,p,D.LA,p,p,p),B.b6],g)
if(n.length>1)f.push(A.aK(p,p,p,p,B.at4,p,p,p,new C.bSF(o,m),p,p,p,p,p,p))
n=J.a2(k)
m=this.c
f=A.a([A.B(f,B.m,p,B.e,B.j,0,p,p),A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,0),p,p,p,p,p,2,m.$1("The question"),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSG(l),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),B.Q],g)
for(w=x.fo,v=0;v<4;v=s){u=D.aEZ[v]
t=D.aEH[v]
s=v+1
f.push(new A.C(B.f6,new A.c1(B.aK,B.e,B.j,B.m,p,B.p,p,0,A.a([A.c(u,p,p,p,p,p,p,new A.I(!0,t,p,p,p,p,22,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa,new A.bz(1,B.b8,A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,s),p,p,p,p,p,2,m.$1("Answer "+s),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSH(l,v),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),p),new AE.PH(v,l.c,new C.bSI(o,l),p,!1,D.lA,p,p,p,p,p,!1,!1,p,K.b3r,p,p,p,p,p,w)],g),p),p))}f.push(D.h1w)
f.push(B.ak)
n=A.a([D.fW6,B.aa],g)
for(r=0;r<3;++r){q=D.cgm[r]
n.push(new A.C(B.eN,A.iT(p,p,p,p,A.c(""+q+"s",p,p,p,p,p,p,p,p,p,p),p,new C.bSJ(o,l,q),l.d===q,p,p,p,p),p))}f.push(A.B(n,B.m,p,B.e,B.j,0,p,p))
return A.r(p,A.x(f,B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(j,p,h,i,p,p,B.o),p,p,p,B.lG,B.bg,p,p,p)},
$S:156}
C.bSF.prototype={
$0(){var w=this.a
return w.l(new C.bSE(w,this.b))},
$S:0}
C.bSE.prototype={
$0(){return B.d.cO(this.a.gDW().c,this.b)},
$S:0}
C.bSG.prototype={
$1(d){return this.a.a=d},
$S:2}
C.bSH.prototype={
$1(d){this.a.b[this.b]=d
return d},
$S:2}
C.bSI.prototype={
$1(d){return this.a.l(new C.bSD(this.b,d))},
$S:154}
C.bSD.prototype={
$0(){var w=this.b
if(w==null)w=0
return this.a.c=w},
$S:0}
C.bSJ.prototype={
$1(d){return this.a.l(new C.bSC(this.b,this.c))},
$S:8}
C.bSC.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2L.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qF()},
$S:0}
C.e2K.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qF()},
$S:0}
C.e2N.prototype={
$0(){var w=this,v=w.b
if(J.cM(v)||J.ca(w.a.d))w.a.d=v
w.a.e=!1},
$S:0}
C.e2O.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2P.prototype={
$0(){return this.a.e=!1},
$S:0}
C.e2J.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.e2M.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.e2R.prototype={
$0(){this.a.PS()
return null},
$S:0}
C.e2Q.prototype={
$0(){return this.a.FK(this.b)},
$S:0}
C.e2b.prototype={
$1(d){var w=null,v=this.a,u=A.c(v?"Make private?":"Make public?",w,w,w,w,w,w,w,w,w,w),t=A.c(v?"Private trees are only visible to the owner and invited collaborators.":"Public trees appear in Family Trees for every NGMY user (view only for others).",w,w,w,w,w,w,w,w,w,w),s=A.bM(!1,B.dF,w,w,!0,w,w,w,new C.e29(d),w,w),r=A.br(B.bW,w,w,w,w,w,w,w,w,w,w,w)
return A.es(A.a([s,A.bS(A.c(v?"Make private":"Make public",w,w,w,w,w,w,w,w,w,w),w,new C.e2a(d),r)],x.p),w,w,w,t,w,w,w,w,u,w)},
$S:18}
C.e29.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e2a.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e2c.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.cOy(this.b)},
$S:0}
C.e26.prototype={
$1(d){var w=this,v=w.a
if(v.c!=null)v.aW2(w.b,w.c,w.d)},
$S:7}
C.e1y.prototype={
$1(d){return d.a===this.a.a.w.a},
$S:z+3}
C.e1z.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1Q.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
r=A
q=J
w=2
return A.b(C.Hz(t.a.c),$async$$0)
case 2:s=r.nM(q.dM(e,new C.e1O(t)))
if(s!=null&&t.c!=null)t.l(new C.e1P(t,s))
t.a.bU()
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.e1O.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e1P.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1R.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e1S.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e25.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=this.b
v.d=u.cPl(C.hFG(w),w)},
$S:0}
C.e1N.prototype={
$1(d){var w,v=this.a,u=v.d
u===$&&A.d()
w=v.a.c
return new C.WN(u,w,C.aRC(u,w),new C.e1M(v),null)},
$S:z+37}
C.e1M.prototype={
$1(d){return this.boo(d)},
boo(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
if(s.c==null){w=1
break}s.l(new C.e1L(s,d))
w=3
return A.b(s.uS(),$async$$1)
case 3:case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:552}
C.e1L.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.bfo(this.b)},
$S:0}
C.e22.prototype={
$1(d){return d.as},
$S:z+1}
C.e23.prototype={
$1(d){var w=this
return new A.e5(new C.e21(w.a,w.b,w.c,w.d,w.e),null)},
$S:20}
C.e21.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c.a,i=j?B.ei:B.c,h=A.p(26),g=A.M(B.bW.j(0.5),B.r,1.5),f=A.r(k,D.bWQ,B.f,k,k,new A.q(B.bW.j(0.18),k,k,k,k,k,B.a6),k,42,k,k,k,k,k,42),e=A.c("Tree display settings",k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,18,k,k,B.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),d=l.b,a0=d.d
a0===$&&A.d()
w=x.p
a0=A.E(A.x(A.a([e,A.c(a0.b,k,1,B.a2,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,12.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],w),B.B,k,B.e,B.j,0,B.p),1)
f=A.B(A.a([f,B.bc,a0,A.aK(k,k,k,k,A.W(B.cF,j?B.bt:B.br,k,k,k,k),k,k,k,new C.e1W(a1),k,k,k,k,k,k)],w),B.m,k,B.e,B.j,0,k,k)
e=A.c("CHILDREN SHOWN UNDER EACH PARENT",k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,11,k,k,B.u,k,k,!0,k,1,k,k,k,k,k,k),k,k,k)
a0=A.a([],w)
for(v=l.d,u=v.length,t=l.a,s=0;s<v.length;v.length===u||(0,A.H)(v),++s){r=v[s]
q=t.a===r?B.bW:B.bW.j(0.1)
p=new A.aL(20,20)
o=t.a===r
n=new A.az(B.bW,o?2:1,B.r,-1)
m=r===0?"Show all":""+r
o=o?B.c:B.bW
a0.push(A.ay(k,A.db(k,A.c(m,k,k,k,k,k,k,new A.I(!0,o,k,k,k,k,14,B.u,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k,k,B.b4,new A.q(q,k,new A.bD(n,n,n,n),new A.bb(p,p,p,p),k,k,B.o),B.h2,k,k,k,k,B.Hi,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e1X(t,a2,r),k,k,k,k,k,k,!1,B.a3))}a0=A.bY(B.bE,a0,B.bp,k,8,8)
v=t.a
v=v===0?"Every child shows in the tree.":"Only "+v+' children show under a parent. The rest wait in a "+ more" dropdown.'
f=A.a([D.c7A,new A.C(D.bGY,f,k),new A.C(D.bGQ,e,k),new A.C(B.tg,a0,k),new A.C(O.ao5,A.c(v,k,k,k,k,k,k,A.n(k,k,j?B.bt:B.br,k,k,k,k,k,k,k,k,12.5,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),k)],w)
e=l.e
if(e>0){a0=A.W(A7.aqQ,j?B.bt:B.br,k,k,k,20)
v=e===1?"person":"people"
f.push(new A.C(D.bGS,A.B(A.a([a0,B.ar,A.E(A.c(""+e+" hidden "+v,k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,k,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1),A.ay9(k,B.bW,k,k,!1,B.y,k,k,k,k,k,k,new C.e1Y(d,a2),k,k,k,k,k,k,k,k,d.f)],w),B.m,k,B.e,B.j,0,k,k),k))}f.push(B.ay)
j=A.p(20)
e=A.a([new A.ad(0,B.I,B.ax.j(0.35),B.hT,12)],x.V)
f.push(A.ay(k,A.r(k,A.B(A.a([D.fWs,B.bc,D.bLa,D.bXv],w),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,k,j,e,D.cb4,B.o),k,k,k,B.ih,B.bH,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e1Z(t,a1),k,k,k,k,k,k,!1,B.a3))
f.push(new A.C(B.z5,A.B(A.a([A.E(A.ec(B.dF,new C.e2_(a1),k),1),B.ar,A.E(A.bS(N.aZC,k,new C.e20(t,a1),A.br(B.bW,k,k,k,k,k,B.cB,k,k,k,k,k)),1)],w),B.m,k,B.e,B.j,0,k,k),k))
return A.bo(!0,A.r(k,A.cf(A.x(f,B.B,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.ap,k,k,new A.q(i,k,g,h,k,k,B.o),k,k,k,B.CB,k,k,k,k),!0,!1,B.af,!0,!0)},
$S:81}
C.e1W.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1X.prototype={
$0(){return this.b.$1(new C.e1V(this.a,this.c))},
$S:0}
C.e1V.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.e1Y.prototype={
$1(d){var w=this.a
w.l(new C.e1T(w,d))
this.b.$1(new C.e1U())},
$S:8}
C.e1T.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e1U.prototype={
$0(){},
$S:0}
C.e1Z.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIe(!0,w))
return null},
$S:0}
C.e2_.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e20.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIe(!1,w))
return null},
$S:0}
C.e24.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cP9(this.b.b)
w.r.a6(0)},
$S:0}
C.e1m.prototype={
$1(d){var w,v,u,t=this.a,s=t.d
s===$&&A.d()
s=C.ajB(s)
w=t.d
t=t.a
v=t.c
u=t.d
return C.hy2(t.e,this.b,null,t.f,t.r,null,s,"Add Member",w,u,v)},
$S:z+18}
C.e1n.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.f,x.P)
w.push(this.b)
v.d=u.aGt(w)},
$S:0}
C.e2e.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return new C.aeZ(this.b,w,this.c,null)},
$S:z+39}
C.e28.prototype={
$1(d){var w=null,v=this.a.a,u=v?B.ei:B.c,t=A.p(20),s=A.W(B.lj,B.b3,w,w,w,36),r=A.c("Almost there",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.K,w,w),q=this.b,p=q?"To remove a shared family tree from this phone, first create your own family tree in NGMY.":"To remove a shared family tree, you also need an active Family Tree photo pass.",o=x.p
p=A.a([A.c(p,w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,14,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o)
if(this.c&&!q)B.d.u(p,A.a([B.ad,A.c("Photo access lets you upload member photos on trees you create. You can get it from any member profile when adding a photo.",w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o))
v=A.x(p,B.m,w,B.e,B.O,0,B.p)
return A.es(A.a([A.bS(D.hcK,w,new C.e27(d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w))],o),B.bb,w,u,v,w,s,w,new A.bc(t,B.a1),r,w)},
$S:18}
C.e27.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1o.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.e1p.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.e1q.prototype={
$1(d){return d.a},
$S:z+8}
C.e1r.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=l.d
k===$&&A.d()
w=A.a([],x.u)
for(v=m.b,u=v.length,t=m.c.a,s=m.d,r=0;r<v.length;v.length===u||(0,A.H)(v),++r){q=v[r]
p=q.a
if(p!==t){o=q.d
if(o===t)o=s
n=q.e
if(n===t)n=null
w.push(new C.ia(p,q.b,q.c,o,n,q.f,q.r,q.w,q.x,q.y,q.z,q.Q,q.as,q.at))}}l.d=k.aGt(w)},
$S:0}
C.e1v.prototype={
$1(d){var w,v,u,t,s=this.a,r=this.b,q=s.d
q===$&&A.d()
q=C.ajB(q)
w=A.U(q).k("X<1>")
q=A.A(new A.X(q,new C.e1t(r),w),w.k("K.E"))
w=s.d
v=s.a
u=v.c
t=v.d
return C.hy2(v.e,null,r,v.f,v.r,new C.e1u(s,r),q,"Member Profile",w,t,u)},
$S:z+18}
C.e1u.prototype={
$0(){return this.a.abK(this.b)},
$S:0}
C.e1t.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
C.e1w.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.f
v=A.U(w).k("O<1,ia>")
w=A.A(new A.O(w,new C.e1s(this.b),v),v.k("ak.E"))
u.d=t.aGt(w)},
$S:0}
C.e1s.prototype={
$1(d){var w=this.a
return d.a===w.a?w:d},
$S:z+41}
C.e2d.prototype={
$0(){var w=this.a
return w.d=w.e.pop()},
$S:0}
C.e1I.prototype={
$1(d){return d.length!==0},
$S:3}
C.e1J.prototype={
$1(d){var w=this
return new A.e5(new C.e1H(w.a,w.b,w.c,w.d),null)},
$S:20}
C.e1H.prototype={
$2(d,e){var w=this,v=null,u=w.b,t=u.a,s=t?B.ei:B.c,r=A.c("Collaborators",v,v,v,v,v,v,A.n(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,v,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q=x.p,p=A.a([A.c("Invited users can edit this tree and add members. QR/file recipients stay view-only.",v,v,v,v,v,v,A.n(v,v,t?B.bt:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad],q),o=w.c
if(o.length===0)p.push(A.c("No collaborators yet.",v,v,v,v,v,v,A.n(v,v,t?B.bt:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
else B.d.u(p,new A.O(o,new C.e1D(u,e,o),A.U(o).k("O<1,w>")))
p.push(B.Q)
u=w.d
p.push(A.aQ(v,B.M,!1,v,!0,B.t,v,A.aR(),u,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(12),B.dB),v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"friend@email.com",v,v,v,v,v,v,v,v,"Invite by email",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),B.y,!0,v,!0,v,!1,v,B.am,v,v,v,v,v,B.o6,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,B.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,B.a8,v,B.as,v,v,v,v))
p=A.x(p,B.al,v,B.e,B.O,0,B.p)
t=w.a
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.e1E(d),v,v),A.bS(B.LK,v,new C.e1F(t,u,o,e),A.br(B.bW,v,v,v,v,v,v,v,v,v,v,v)),A.bS(D.h_R,v,new C.e1G(t,u,o,d),A.br(B.b3,v,v,v,v,v,v,v,v,v,v,v))],q),v,v,s,new A.a6(360,v,p,v),v,v,v,v,r,v)},
$S:219}
C.e1D.prototype={
$1(d){var w=null
return A.dO(!1,B.af,w,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,!1,w,w,w,w,w,w,w,A.c(d,w,w,w,w,w,w,A.n(w,w,this.a.a?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,A.aK(w,w,w,w,D.c4B,w,w,w,new C.e1C(this.b,this.c,d),w,w,w,w,w,w),w)},
$S:1987}
C.e1C.prototype={
$0(){return this.a.$1(new C.e1A(this.b,this.c))},
$S:0}
C.e1A.prototype={
$0(){return B.d.U(this.a,this.b)},
$S:0}
C.e1E.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e1F.prototype={
$0(){var w=this,v=w.b,u=B.a.i(v.a.a.toLowerCase())
if(u.length!==0&&!B.d.q(w.c,u)&&u!==B.a.i(w.a.a.c.toLowerCase())){w.d.$1(new C.e1B(w.c,u))
v.bQ(0,B.cx)}},
$S:0}
C.e1B.prototype={
$0(){return this.a.push(this.b)},
$S:0}
C.e1G.prototype={
$0(){var w=this,v=B.a.i(w.b.a.a.toLowerCase())
if(v.length!==0&&!B.d.q(w.c,v)&&v!==B.a.i(w.a.a.c.toLowerCase()))w.c.push(v)
A.a8(w.d,!1).P(!0)},
$S:0}
C.e1K.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cPQ(this.b,D.uU,C.Hx(v,w.a.c))},
$S:0}
C.e2l.prototype={
$1(d){return d.as},
$S:z+1}
C.e2m.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.e2n.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
v=C.iwE(v)
return w.Xd(v==null?null:v.a)},
$S:0}
C.e2o.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.d
k===$&&A.d()
w=l.r
v=C.i7c(k,w,l.f)
u=v.d+32
t=v.e+32
k=v.a
if(k.gck(k)){k=A.aO(1/0,e.a,e.b)
s=A.aO(1/0,e.c,e.d)
l.cwS(new A.au(u,t),v.gbm1(),new A.au(k,s))}k=A.p(22)
s=this.b.a
r=s?D.d59:D.d3_
q=A.M(s?B.dq:D.bmo,B.r,1)
p=A.p(22)
o=A.bT(0,A.b4(m,m,m,new C.bgp(s,m),B.aw),0,0,0)
n=Math.max(e.b,e.d)
return A.r(m,A.bB(p,new A.an(B.a0,m,B.ac,B.t,A.a([o,A.bT(0,A.ws(new A.R(n,n,n,n),new A.a6(u,t,new C.bhm(l.d,v,l.f,w,new C.e2h(l),l.gcgG(),m),m),!1,3,0.2,l.w),0,0,0),A.ao(10,new C.bza(s,new C.e2i(l,e),new C.e2j(l,e),new C.e2k(l,e,u,t,v),m),m,m,m,10,m,m)],x.p),m),B.ap),B.f,m,m,new A.q(m,m,q,k,m,new A.ab(B.aZ,B.b1,B.x,r,m,m),B.o),m,m,m,Q.an4,m,m,m,m)},
$S:172}
C.e2h.prototype={
$1(d){var w=this.a
w.l(new C.e2f(w,d))},
$S:2}
C.e2f.prototype={
$0(){var w=this.a.r,v=this.b
if(w.q(0,v))w.U(0,v)
else w.K(0,v)},
$S:0}
C.e2i.prototype={
$0(){var w=this.b
return this.a.bdx(1.25,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e2j.prototype={
$0(){var w=this.b
return this.a.bdx(0.8,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e2k.prototype={
$0(){var w=this,v=w.b
return w.a.aW2(new A.au(A.aO(1/0,v.a,v.b),A.aO(1/0,v.c,v.d)),new A.au(w.c,w.d),w.e.gbm1())},
$S:0}
C.e2p.prototype={
$0(){var w=this.a
return w.l(new C.e2g(w))},
$S:0}
C.e2g.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.e1x.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.d
s===$&&A.d()
w=2
return A.b(A.h0(new A.fS(s.c)),$async$$0)
case 2:t.z6("Tree code copied.")
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.djo.prototype={
$1(d){var w=null,v=d.b,u=v.a,t=v.b
v=this.a
return A.ao(w,new C.blb(u,C.hK7(v.c,u),new C.djn(v,u),w),w,w,t.a-42,w,t.b,w)},
$S:z+42}
C.djn.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
C.djp.prototype={
$1(d){var w=null,v=d.b,u=this.a
return A.ao(w,new C.bor(d.d,d.c,u.f.q(0,d.a),new C.djm(u,d),u.w,w),w,w,v.a-42,w,v.b,w)},
$S:z+43}
C.djm.prototype={
$0(){return this.a.r.$1(this.b.a)},
$S:0}
C.fIS.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nM(new A.cR(new A.X(v,new C.fIT(d),w.k("X<1>")),new C.fIU(),w.k("cR<1,m>")))},
$S:z+19}
C.fIT.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fIU.prototype={
$1(d){return d.a},
$S:z+8}
C.fIQ.prototype={
$1(d){return d.d===this.a.a&&d.a!==this.b},
$S:z+1}
C.fIR.prototype={
$1(d){return d.b},
$S:z+8}
C.fIX.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nM(new A.cR(new A.X(v,new C.fIY(d),w.k("X<1>")),new C.fIZ(),w.k("cR<1,m>")))},
$S:z+19}
C.fIY.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fIZ.prototype={
$1(d){return d.a},
$S:z+8}
C.fIV.prototype={
$1(d){var w,v=A.ey([d.a],x.N),u=this.a,t=d,s=0
for(;;){w=t.d
if(!(w!=null&&u.am(0,w)&&v.K(0,w)))break
w=u.h(0,w)
w.toString;++s
t=w}return s},
$S:z+45}
C.fIW.prototype={
$1(d){return this.a.h(0,d.a)===this.b},
$S:z+1}
C.djr.prototype={
$0(){return this.a},
$S:z+46}
C.djI.prototype={
$1(d){return d!=null&&d.length!==0&&this.a.am(0,d)},
$S:475}
C.djA.prototype={
$2(d,e){var w=this.a.bX(0,d,new C.djB()),v=J.a2(w)
if(!v.q(w,e))v.K(w,e)},
$S:111}
C.djB.prototype={
$0(){return A.a([],x.s)},
$S:764}
C.djz.prototype={
$2(d,e){var w=this.a.h(0,d)
w=w==null?null:J.er(w,e)
return w===!0},
$S:263}
C.djs.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.djy.prototype={
$1(d){var w=d.d
return this.a.$1(w)&&w!==d.a},
$S:z+1}
C.djx.prototype={
$2(d,e){var w,v,u,t,s=this
if(!e.K(0,d))return 0
w=s.a
v=w.h(0,d)
v=J.aJ(v==null?D.DY:v)
u=1
while(v.A())u+=s.$2(v.gN(v).a,e)
v=s.b.h(0,d)
v=J.aJ(v==null?B.M:v)
while(v.A()){t=v.gN(v)
if(e.q(0,t))continue
e.K(0,t)
t=w.h(0,t)
t=J.aJ(t==null?D.DY:t)
while(t.A())u+=s.$2(t.gN(t).a,e)}return u},
$S:1990}
C.djt.prototype={
$1(d){return!this.a.$1(d)},
$S:z+1}
C.djC.prototype={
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
t=J.aJ(t==null?D.DY:t)
while(t.A()){r=t.gN(t)
if(r.a!==a9&&!B.d.aS(w,new C.djD(r)))w.push(r)}}B.d.bq(w,new C.djE(a8))
B.d.b_(w,new C.djF())
q=C.i7b(a7.r,v,w,a7.w)
p=u?95:42
o=A.a([],x.d4)
n=A.a([],x.eU)
for(w=q.c,v=w.length,u=b0+1,m=0;m<w.length;w.length===v||(0,A.H)(w),++m){t=w[m].a
if(a8.q(0,t))continue
o.push(t)
n.push(a7.$2(t,u))}if(q.a){o.push(null)
n.push(A.a([D.f85],x.G))}a8=A.a([],x.s)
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
else a8.n(0,a9,new A.brz(a3,w))
i=n[a2]
for(f=0;f<i.length;){u=i[f]
a5=a3+u.a
a6=a3+u.b;++f
if(f<a1.length){u=a1[f]
a1[f]=new A.y(Math.min(u.a,a5),Math.max(u.b,a6))}else a1.push(new A.y(a5,a6))}}return a1},
$S:1991}
C.djD.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.djE.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
C.djF.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.djG.prototype={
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
$S:1992}
C.djH.prototype={
$1(d){return 16+d*156},
$S:157}
C.djq.prototype={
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
t.n(0,d,new C.GU(r,new A.k(e-53,v)))
s=s.h(0,u)
s.toString
t.n(0,u,new C.GU(s,new A.k(e+53,v)))}else{s=s.h(0,d)
s.toString
t.n(0,d,new C.GU(s,new A.k(e,v)))}t=o.r.h(0,d)
t=J.aJ(t==null?B.M:t)
s=o.w
while(t.A()){r=t.gN(t)
q=s.h(0,r)
o.$2(r,e+(q==null?0:q))}p=o.x.h(0,d)
if(p!=null){t=p.a
w=w.$1(n+1)
s=p.b
o.y.push(new C.L6(d,new A.k(e+t,w),s,s.length))}},
$S:200}
C.dju.prototype={
$2(d,e){var w=this.b,v=w.h(0,d).b
w=w.h(0,e).b
this.a.push(new C.aLo(new A.k(v.a,v.b+28),new A.k(w.a,w.b+28),!0,null))},
$S:111}
C.djv.prototype={
$1(d){return d.a===this.a},
$S:z+47}
C.djw.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:765}
C.djJ.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:765}
C.djK.prototype={
$1(d){return Math.abs(d.a-this.a.a)<0.5},
$S:469}
C.djL.prototype={
$1(d){return Math.abs(d.a-this.a.a)},
$S:162}
C.djM.prototype={
$1(d){return d>=0.5},
$S:119}
C.fnz.prototype={
$3(d,e,f){var w=null,v=A.p(10)
return A.fG(A.aM(!1,v,!0,new A.a6(38,38,A.W(d,this.a.c?B.c:B.cq,w,w,w,20),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),w,e,w,w,w)},
$S:1994}
C.eYd.prototype={
$1(d){var w=null,v=A.p(8),u=B.bW.j(0.12),t=A.p(8)
return new A.C(B.kr,A.aM(!1,v,!0,A.r(w,A.c("#"+d.Q+" "+d.b,w,4,w,w,w,w,D.fMh,B.K,w,w),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.uR,w,w,1/0),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eYc(this.a,d),w,w,w,w,w,w,w),w)},
$S:z+48}
C.eYc.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.dxO.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dxN.prototype={
$1(d){var w=null,v=A.p(18),u=this.a
u=A.c("Delete "+(u.length===0?"this member":u)+"?",w,w,w,w,w,w,B.nb,B.K,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dxL(d),w,w),A.bM(!1,A.c("Delete",w,w,w,w,w,w,A.n(w,w,B.mQ,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,!0,w,w,w,new C.dxM(d),w,w)],x.p),B.bb,B.CC,w,u,D.bHR,w,D.bJN,new A.bc(v,B.a1),w,w)},
$S:18}
C.dxL.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dxM.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dxX.prototype={
$1(d){var w=this.a.a.d
w=w==null?null:w.a
return d.a!==w},
$S:z+1}
C.dxY.prototype={
$1(d){var w=this.a
return w.l(new C.dxW(w,d))},
$S:z+49}
C.dxW.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dxZ.prototype={
$1(d){var w=null
return A.qW(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dy1.prototype={
$1(d){var w=this.a
return w.l(new C.dxV(w,d))},
$S:36}
C.dxV.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.dy0.prototype={
$1(d){var w=null
return A.qW(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dy2.prototype={
$1(d){var w=this.a
return w.l(new C.dxU(w,d))},
$S:36}
C.dxU.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dy3.prototype={
$0(){var w=this.a
return w.l(new C.dxT(w))},
$S:0}
C.dxT.prototype={
$0(){var w=this.a
return w.at=Math.max(1,w.at-1)},
$S:0}
C.dy4.prototype={
$0(){var w=this.a
return w.l(new C.dxS(w))},
$S:0}
C.dxS.prototype={
$0(){return++this.a.at},
$S:0}
C.dy5.prototype={
$0(){var w=this.a
return w.l(new C.dxR(w))},
$S:0}
C.dxR.prototype={
$0(){return--this.a.ax},
$S:0}
C.dy6.prototype={
$0(){var w=this.a
return w.l(new C.dxQ(w))},
$S:0}
C.dxQ.prototype={
$0(){return++this.a.ax},
$S:0}
C.dy7.prototype={
$1(d){var w=this.a
return w.l(new C.dxP(w,d))},
$S:8}
C.dxP.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dy_.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dy8.prototype={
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
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,o,!0,A.db(r,A.x(A.a([t,B.at,A.c(e,r,r,r,r,r,r,A.n(r,r,s,r,r,r,r,r,r,r,r,11,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.m,r,B.e,B.j,0,B.p),r,r,B.b4,new A.q(w,r,u,v,r,r,B.o),B.eR,r,r,r,r,B.jv,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.dy9(q,d),r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
$S:z+51}
C.dy9.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.dyj.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dyi.prototype={
$1(d){return d.length!==0},
$S:3}
C.cgq.prototype={
$2(d,e){return new A.bt(B.a.i(J.l(d).toLowerCase()),J.l(e),x.fK)},
$S:94}
C.cgx.prototype={
$1(d){return d.aj()},
$S:z+5}
C.cgy.prototype={
$2(d,e){var w=J.b9(e,new C.cgw(),x.a)
w=A.A(w,w.$ti.k("ak.E"))
return new A.bt(d,w,x.d2)},
$S:z+53}
C.cgw.prototype={
$1(d){return d.aj()},
$S:z+12}
C.cgs.prototype={
$1(d){return C.amU(A.a4(d,x.N,x.z))},
$S:z+9}
C.cgt.prototype={
$1(d){return d.a.length!==0},
$S:z+3}
C.cgu.prototype={
$1(d){return C.hoR(A.a4(d,x.N,x.z))},
$S:z+11}
C.cgv.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.cgC.prototype={
$1(d){return new A.aIq(d.f.length,d.a,d.b)},
$S:z+55}
C.cgD.prototype={
$2(d,e){return B.a.aQ(d.c,e.c)},
$S:710}
C.cgz.prototype={
$1(d){return d.a===B.a.i(this.a)},
$S:z+3}
C.cgA.prototype={
$1(d){return d.cOL(C.Hx(d,this.a))},
$S:z+85}
C.e2y.prototype={
$1(d){return C.uz(d,this.a.a.c)},
$S:z+3}
C.e2z.prototype={
$0(){var w=this.a
w.d=this.b
w.e=this.c},
$S:0}
C.e2D.prototype={
$0(){var w=this.a
w.r=!0
w.f=this.b},
$S:0}
C.e2E.prototype={
$0(){var w=this.a
w.r=!1
w.f=null},
$S:0}
C.e2v.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b26(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zI("No family trees to export yet.")
w=1
break}r=s.a
w=4
return A.b(M.r7(r.c,r.e),$async$$0)
case 4:s.zI(p)
w=5
return A.b(s.KU(),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2w.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b26(r.d,q,r.e,t.b),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zI("Could not export this tree.")
w=1
break}r=s.a
w=4
return A.b(M.r7(r.c,r.e),$async$$0)
case 4:s.zI(p)
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2x.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
n=o.a
m=n.c
w=7
return A.b(C.WQ(n.d,m,n.e,r.b),$async$$0)
case 7:q=e
if(o.c==null){w=1
break}if(q==null){o.zI("No family trees found in that backup.")
w=1
break}o.a.w.$0()
if(q.c)o.zI("Restored "+q.a+" members on this phone (view only). Creator cloud data was not duplicated.")
else{n=q.a
m=q.b
l=q.b===1?"":"s"
o.zI("Restored "+n+" members across "+m+" tree"+l+".")}w=8
return A.b(o.KU(),$async$$0)
case 8:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.ac(j)
o=r.a
if(o.c==null){w=1
break}o.zI(B.a.ey(J.l(p),"StateError: ",""))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
C.e2C.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b25(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
r=s.c
if(r==null){w=1
break}if(p==null){s.zI("No family trees to share yet, or cloud is unavailable.")
w=1
break}w=4
return A.b(A.a8(r,!1).cg(A.ek(new C.e2B(s,p),!0,null,x.H)),$async$$0)
case 4:s=s.a
w=5
return A.b(M.r7(s.c,s.e),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2B.prototype={
$1(d){var w=this.b
return new C.a18(this.a.a.c,w.b,w.a,w.c,null)},
$S:z+57}
C.e2A.prototype={
$1(d){return D.hQW},
$S:z+58}
C.e2G.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2H.prototype={
$1(d){var w=this.a
w=w.r?null:new C.e2F(w,d)
return new A.C(B.d7,new C.bhq(this.b,d.c,d.a,w,null),null)},
$S:1995}
C.e2F.prototype={
$0(){return this.a.YZ(this.b.b)},
$S:0}
C.e2q.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e2r.prototype={
$0(){return this.a.d=!0},
$S:0}
C.e2s.prototype={
$0(){return this.a.e=!0},
$S:0}
C.e2t.prototype={
$0(){return this.a.d=!1},
$S:0}
C.e2u.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2I.prototype={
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
$S:271}
C.dP_.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+59}
C.dP0.prototype={
$0(){return B.d.gH(D.a7f)},
$S:z+60}
C.dP1.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c,t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
v=v.e
v===$&&A.d()
v=v.x
v===$&&A.d()
return A.b4(A.at(A.W(this.b.d,B.c.j(0.95),w,w,D.dcH,44),w,w,w),w,w,new C.bmf(u,t,v,w),B.aw)},
$S:57}
C.h0l.prototype={
$1(d){return A.pA(new C.h0k(this.a,d),!1,0.72,0.92,0.45,!1,null)},
$S:139}
C.h0k.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a,q=r?B.ei:B.c,p=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.tJ,24)],x.V),o=r?B.en:B.bN
o=A.r(t,t,B.f,t,t,new A.q(o,t,t,A.p(99),t,t,B.o),t,4,t,t,t,t,t,40)
w=A.a([B.b3.j(0.25),B.bW.j(0.18)],x.O)
w=A.r(t,D.bZU,B.f,t,t,new A.q(t,t,t,A.p(12),t,new A.ab(B.a5,B.a9,B.x,w,t,t),B.o),t,40,t,t,t,t,t,40)
v=A.c("Choose a theme",t,t,t,t,t,t,A.n(t,t,r?B.aQ:B.aD,t,t,t,t,t,t,t,t,17,t,t,B.u,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
return A.r(t,A.x(A.a([B.Y,o,new A.C(E.aoa,A.B(A.a([w,B.bc,A.E(A.x(A.a([v,A.c("Animated thumbnails for construction, grocery, and more.",t,t,t,t,t,t,A.n(t,t,r?B.bt:B.br,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.j,0,B.p),1)],u),B.m,t,B.e,B.j,0,t,t),t),A.E(A.jh(!0,t,e,B.y,D.fyZ,new C.h0j(this.b,s),20,B.anE,t,B.ah,!1),1)],u),B.m,t,B.e,B.j,0,B.p),B.f,t,t,new A.q(q,t,t,B.lx,p,t,B.o),t,t,t,t,t,t,t,t)},
$S:123}
C.h0j.prototype={
$2(d,e){var w=null,v=D.a7f[e],u=A.p(16),t=A.p(16),s=this.b.a,r=A.M(s?B.en:B.bN,B.r,1),q=A.a([new A.ad(0,B.I,B.w.j(s?0.35:0.08),B.eI,8)],x.V),p=A.p(15),o=A.E(new C.a80(v.a,!0,w),1),n=s?B.jq:B.js,m=A.c(v.b,w,1,B.a2,w,w,w,A.n(w,w,s?B.aQ:B.aD,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),l=x.p
return A.aI(!1,B.a4,!0,w,A.aM(!1,u,!0,A.eM(A.bB(p,A.x(A.a([o,A.r(w,A.x(A.a([m,A.c(v.c,w,1,B.a2,w,w,w,A.n(w,w,s?B.bt:B.br,w,w,w,w,w,w,w,w,10,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],l),B.B,w,B.e,B.j,0,B.p),B.f,n,w,w,w,w,w,w,B.jw,w,w,w)],l),B.al,w,B.e,B.j,0,B.p),B.ap),w,new A.q(w,w,r,t,q,w,B.o),w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.h0i(this.a,v),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)},
$S:87}
C.h0i.prototype={
$0(){A.a8(this.a,!1).P("ngmy:thumb:"+this.b.a)
return null},
$S:0}
C.cpO.prototype={
$0(){return this.a.ai0(this.b)},
$S:0}
C.h_J.prototype={
$1(d){return D.hLx},
$S:z+61}
C.h7c.prototype={
$1(d){var w=this
return new C.a2X(w.a,w.b,w.c,w.d,null)},
$S:z+62}
C.h_N.prototype={
$1(d){return new C.a_M(this.a,null)},
$S:z+63}
C.h_M.prototype={
$1(d){return D.hMz},
$S:z+64}
C.daR.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.daS.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.daQ(w,d))},
$S:36}
C.daQ.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.daT.prototype={
$1(d){return this.a.Lw()},
$S:2}
C.daU.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.daN.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.daO.prototype={
$1(d){return this.a.Lw()},
$S:2}
C.daP.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cI3.prototype={
$0(){},
$S:0}
C.cI9.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cIa.prototype={
$0(){return this.a.aRn(-1)},
$S:0}
C.cIb.prototype={
$1(d){return this.a.l(new C.cI8())},
$S:2}
C.cI8.prototype={
$0(){},
$S:0}
C.cIc.prototype={
$0(){return this.a.aRn(1)},
$S:0}
C.cId.prototype={
$1(d){return this.a.l(new C.cI7())},
$S:2}
C.cI7.prototype={
$0(){},
$S:0}
C.cIe.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.w===d,r=d==="other"?"Other":d
r=A.c(r,u,u,u,u,u,u,A.n(u,u,u,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=B.b3.j(0.2)
if(s)v=B.b3
else v=this.b.a?B.en:B.bN
return A.v_(u,u,B.b5,r,u,new C.cI6(t,d),B.wT,s,w,u,new A.az(v,1,B.r,-1),B.cy)},
$S:1996}
C.cI6.prototype={
$1(d){var w=this.a
return w.l(new C.cI4(w,this.b))},
$S:8}
C.cI4.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cIf.prototype={
$1(d){return this.a.l(new C.cI5())},
$S:2}
C.cI5.prototype={
$0(){},
$S:0}
C.cIg.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fn4.prototype={
$1(d){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length!==0)A.a8(this.b,!1).P(w)},
$S:2}
C.fn5.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fn6.prototype={
$0(){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0)return
A.a8(this.b,!1).P(w)},
$S:0}
C.fn2.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=q.a
v=w.d
u=w.f
t=q.gbDe()
w=w.e
s=A.p(B.n.D(v-1,0,v))
return A.b4(new A.C(D.bJM,new A.dS(A.r(r,q.a.c,B.f,r,r,new A.q(r,r,r,s,r,r,B.o),r,r,r,r,w,r,r,r),r),r),new C.bz_(p,v,this.b.a,u,t,r),r,r,B.aw)},
$S:57}
C.fn3.prototype={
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
return A.aI(!1,B.a4,!0,p,A.aM(!1,v,!0,A.eM(D.eFz,r,new A.q(r,r,A.M(B.c.j(0.4),B.r,1.5),u,r,new A.ab(new A.dn(-1.2+t,-0.5),new A.dn(1.2-t,0.8),B.x,s,r,r),B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
$S:143}
C.fZ_.prototype={
$1(d){return A.v(d.h(0,1))+","},
$S:58}
C.eVn.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVe.prototype={
$0(){return this.a.e=!0},
$S:0}
C.eVf.prototype={
$0(){return this.a.e=!1},
$S:0}
C.eVl.prototype={
$1(d){var w={},v=this.a.d
v===$&&A.d()
w.a=v.c
return new A.e5(new C.eVk(w,this.b),null)},
$S:20}
C.eVk.prototype={
$2(d,e){var w=null,v=this.b.a,u=v?B.ei:B.c,t=A.p(20),s=A.c("Project thumbnail",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,17,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),r=this.a,q=x.p
return A.eW(w,u,new A.C(B.ao1,A.x(A.a([s,B.ak,A.c("Tap circle for themes \xb7 tap frame for gallery",w,w,w,w,w,w,A.n(w,w,v?B.bt:B.br,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ad,C.huU(new C.eVh(r,e),r.a),B.ay,A.B(A.a([A.E(A.ec(B.dF,new C.eVi(d),w),1),B.ar,A.E(A.bS(B.WY,w,new C.eVj(r,d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w)),1)],q),B.m,w,B.e,B.j,0,w,w)],q),B.al,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(t,B.a1),w)},
$S:104}
C.eVh.prototype={
$1(d){return this.b.$1(new C.eVg(this.a,d))},
$S:36}
C.eVg.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eVi.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eVj.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.eVm.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.U8(this.b)},
$S:0}
C.eV9.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.d,x.Q)
w.push(this.b)
v.d=u.bfu(w)},
$S:0}
C.eVd.prototype={
$1(d){return this.boM(d)},
boM(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.Ms(s.a.c,d),$async$$1)
case 3:s=s.c
if(s.e==null){w=1
break}A.kJ(s,d)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eVc.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.d
v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.eVb(this.b),v),v.k("K.E"))
u.d=t.bfu(w)},
$S:0}
C.eVb.prototype={
$1(d){return d.a!==this.a.a},
$S:z+22}
C.eVo.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.eVp.prototype={
$1(d){return this.a.bHj(d,this.b)},
$S:z+67}
C.eVa.prototype={
$0(){return this.a.abJ(this.b)},
$S:0}
C.h7_.prototype={
$1(d){return new C.aff(this.a,this.b,this.c,null)},
$S:z+68}
C.eVr.prototype={
$0(){return this.a.a11(this.b)},
$S:0}
C.eVs.prototype={
$0(){return this.a.Rz(this.b)},
$S:0}
C.eVt.prototype={
$0(){return this.a.FF(this.b)},
$S:0}
C.eVu.prototype={
$0(){return this.a.a12(this.b)},
$S:0}
C.eVq.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eV4.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eV5.prototype={
$0(){return this.a.e="Could not create QR. Check your connection and try again."},
$S:0}
C.eV6.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eV8.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.d.qK(),$async$$0)
case 2:if(t.c!=null)t.l(new C.eV7(t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eV7.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.eVR.prototype={
$2(d,e){return d+e.gyi()},
$S:z+71}
C.eVN.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eVO.prototype={
$0(){return this.a.f=!1},
$S:0}
C.eVy.prototype={
$1(d){var w,v=null,u=this.a.a,t=u?B.ei:B.c,s=A.p(24),r=A.r(v,D.c_l,B.f,v,v,new A.q(B.aA.j(u?0.18:0.08),v,A.M(B.aA.j(0.28),B.r,1),v,v,v,B.a6),v,64,v,v,v,v,v,64),q=A.c("Clear all projects?",v,v,v,v,v,v,A.n(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,18,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),p=A.c("This permanently removes every worksheet project on this device. This cannot be undone.",v,v,v,v,v,v,A.n(v,v,u?B.bt:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,1.4,!0,v,v,v,v,v,v,v,v),B.K,v,v),o=u?B.aQ:B.aD
u=u?B.en:B.bN
w=x.p
return A.eW(v,t,new A.C(B.Hu,A.x(A.a([r,B.aO,q,B.Q,p,B.dr,A.B(A.a([A.E(A.ec(B.qd,new C.eVw(d),A.dq(v,v,v,v,v,v,v,v,v,o,v,v,B.fl,v,new A.bc(A.p(14),B.a1),new A.az(u,1,B.r,-1),v,v,v,v)),1),B.ar,A.E(A.bS(D.hgs,v,new C.eVx(d),A.br(B.aA,v,v,v,v,v,B.fl,v,new A.bc(A.p(14),B.a1),v,v,v)),1)],w),B.m,v,B.e,B.j,0,v,v)],w),B.m,v,B.e,B.O,0,B.p),v),v,v,v,v,v,B.dh,v,new A.bc(s,B.a1),v)},
$S:44}
C.eVw.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.eVx.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.eVH.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=l.a,j=k?B.ei:B.c,i=A.p(28),h=A.a([new A.ad(0,B.I,B.w.j(k?0.35:0.08),B.fP,28)],x.V),g=k?D.dkL:AB.a6t,f=x.p
g=A.r(m,A.x(A.a([A.r(m,m,B.f,m,m,new A.q(B.c.j(0.45),m,m,A.p(99),m,m,B.o),m,4,m,m,m,m,m,40),B.ay,D.fs9,B.at,new A.bJ(B.a5,m,m,A.c("Move worksheet projects between phones",m,m,m,m,m,m,A.n(m,m,B.c.j(0.82),m,m,m,m,m,m,m,m,12,m,m,B.cE,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m)],f),B.m,m,B.e,B.j,0,B.p),B.f,m,m,new A.q(m,m,m,m,m,new A.ab(B.aC,B.aH,B.x,g,m,m),B.o),m,m,m,m,E.ao8,m,m,1/0)
w=A.c("IMPORT PROJECT",m,m,m,m,m,m,A.n(m,m,k?B.bt:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
v=this.a
u=A.B(A.a([A.E(v.b8z(B.b2,B.jD,new C.eVE(v,d),l,"Camera import","Scan QR"),1),B.ar,A.E(v.b8z(B.cD,S.zP,new C.eVF(v,d),l,".json backup","Upload file"),1)],f),B.m,m,B.e,B.j,0,m,m)
t=A.c("DANGER ZONE",m,m,m,m,m,m,A.n(m,m,k?B.bt:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
s=A.p(16)
r=B.aA.j(k?0.14:0.06)
q=A.p(16)
p=A.M(B.aA.j(0.28),B.r,1)
o=A.r(m,D.bZG,B.f,m,m,new A.q(B.aA.j(0.12),m,m,A.p(12),m,m,B.o),m,m,m,m,B.bX,m,m,m)
n=A.c("Clear all projects",m,m,m,m,m,m,A.n(m,m,k?B.aQ:B.aD,m,m,m,m,m,m,m,m,m,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
n=A.E(A.x(A.a([n,A.c("Remove every project on this device",m,m,m,m,m,m,A.n(m,m,k?B.bt:B.br,m,m,m,m,m,m,m,m,12,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],f),B.B,m,B.e,B.j,0,B.p),1)
return A.bo(!0,new A.C(B.wO,A.r(m,A.x(A.a([g,new A.C(B.ao2,A.x(A.a([w,B.Y,u,B.bI,t,B.Y,A.aI(!1,B.a4,!0,m,A.aM(!1,s,!0,A.r(m,A.B(A.a([o,B.bc,n,A.W(B.eT,k?B.bt:B.br,m,m,m,m)],f),B.m,m,B.e,B.j,0,m,m),B.f,m,m,new A.q(r,m,p,q,m,m,B.o),m,m,m,m,B.bH,m,m,1/0),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.eVG(v,d,l),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)],f),B.B,m,B.e,B.j,0,B.p),m)],f),B.m,m,B.e,B.O,0,B.p),B.ap,m,m,new A.q(j,m,m,i,h,m,B.o),m,m,m,m,m,m,m,m),m),!0,!1,B.af,!0,!0)},
$S:27}
C.eVE.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("scan"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVF.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("file"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVG.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.P8(u.c),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVC.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=this.b,o=p.a,n=o?B.ei:B.c,m=A.p(24),l=A.a([new A.ad(0,B.I,B.w.j(o?0.35:0.08),B.f5,24)],x.V),k=o?B.en:B.bN
k=A.r(q,q,B.f,q,q,new A.q(k,q,q,A.p(99),q,q,B.o),q,4,q,q,q,q,q,40)
w=A.p(12)
v=this.c
u=o?B.bt:B.br
u=A.bB(w,new A.a6(48,48,C.aSW(!0,A.p(12),48,R.PS,u,v.c,48),q),B.ap)
w=A.c(v.b,q,1,B.a2,q,q,q,A.n(q,q,o?B.aQ:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
t=v.d.length
v=A.Bz(v.gyi())
s=x.p
r=this.a
return A.bo(!0,new A.C(B.wO,A.r(q,A.x(A.a([B.Y,k,new A.C(D.ao_,A.B(A.a([u,B.bc,A.E(A.x(A.a([w,A.c(""+t+" items \xb7 "+v,q,q,q,q,q,q,A.n(q,q,o?B.bt:B.br,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],s),B.B,q,B.e,B.j,0,B.p),1)],s),B.m,q,B.e,B.j,0,q,q),q),B.Ct,r.cqW(B.vb,B.b3,new C.eVA(d),p,"QR code or backup file","Transfer project"),r.b5y(!0,B.ey,B.aA,new C.eVB(d),p,"Remove from this device","Delete project"),B.Y],s),B.m,q,B.e,B.O,0,B.p),B.f,q,q,new A.q(n,q,q,m,l,q,B.o),q,q,q,q,q,q,q,q),q),!0,!1,B.af,!0,!0)},
$S:27}
C.eVA.prototype={
$0(){A.a8(this.a,!1).P("transfer")
return null},
$S:0}
C.eVB.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
C.eVD.prototype={
$1(d){return this.boN(d)},
boN(d){var w=0,v=A.j(x.H),u=this,t
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.Ms(t.a.c,d),$async$$1)
case 2:w=3
return A.b(t.wO(),$async$$1)
case 3:return A.h(null,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eVU.prototype={
$0(){var w=this.a
w.a.bU()
w.l(new C.eVT(w))},
$S:0}
C.eVT.prototype={
$0(){return this.a.r++},
$S:0}
C.eVV.prototype={
$0(){var w=this.a
return w.l(new C.eVS(w))},
$S:0}
C.eVS.prototype={
$0(){return this.a.r++},
$S:0}
C.eVv.prototype={
$0(){var w=this.a.c
w.toString
return A.kJ(w,null)},
$S:0}
C.eVz.prototype={
$0(){return this.a.ckd(this.b)},
$S:0}
C.eVQ.prototype={
$0(){var w=this.a
return w.l(new C.eVP(w,this.b))},
$S:0}
C.eVP.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVK.prototype={
$0(){return this.a.wz("scan")},
$S:0}
C.eVL.prototype={
$0(){return this.a.wz("file")},
$S:0}
C.eVM.prototype={
$1(d){return this.a.cqX(d,this.b)},
$S:z+72}
C.eVJ.prototype={
$0(){return this.a.FI(this.b)},
$S:0}
C.eVI.prototype={
$0(){return this.a.a1w(this.b,this.c)},
$S:0}
C.cHp.prototype={
$2(d,e){return d+e.c*e.d},
$S:z+73}
C.cHo.prototype={
$1(d){return d.aj()},
$S:z+74}
C.cHm.prototype={
$1(d){return C.hQp(A.a4(d,x.N,x.z))},
$S:z+75}
C.cHn.prototype={
$1(d){return d.a.length!==0},
$S:z+22}
C.fHL.prototype={
$1(d){return d.y===D.kT},
$S:z+3}
C.h7M.prototype={
$1(d){return C.aRC(d,this.a)},
$S:z+3}
C.fFa.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.bTF.prototype={
$1(d){return!d.as},
$S:z+1}
C.bTE.prototype={
$1(d){return d.aj()},
$S:z+23}
C.bTB.prototype={
$1(d){return C.hoT(A.a4(d,x.N,x.z))},
$S:z+24}
C.bTC.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bTD.prototype={
$1(d){return J.l(d)},
$S:14}
C.fvc.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.fqw.prototype={
$1(d){return C.hej(A.a4(d,x.N,x.z))},
$S:z+79}
C.fqx.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+10}
C.fqy.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.h_x.prototype={
$1(d){return J.l(d)},
$S:14}
C.h_y.prototype={
$1(d){return d.a},
$S:z+81}
C.h_z.prototype={
$1(d){return d.length!==0},
$S:3}
C.h_A.prototype={
$1(d){return B.d.q(this.a,d.a)},
$S:z+10}
C.h_B.prototype={
$1(d){return d.U8(null).aj()},
$S:z+82}
C.h7K.prototype={
$1(d){return d.a===this.a.a},
$S:z+10}
C.fIe.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.fLP.prototype={
$1(d){return C.amU(A.a4(d,x.N,x.z))},
$S:z+9}
C.fLQ.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fLR.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fLS.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fLT.prototype={
$1(d){return C.uz(d,this.a)},
$S:z+3}
C.h_j.prototype={
$1(d){return C.uz(d,this.a)},
$S:z+3}
C.h7F.prototype={
$1(d){return C.amU(A.a4(d,x.N,x.z))},
$S:z+9}
C.h7G.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.h7H.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fHW.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.fHX.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.h7Q.prototype={
$1(d){return!d.as},
$S:z+1}
C.fHq.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.fHr.prototype={
$1(d){var w,v=this.a
if(d.d!==v)return!1
w=this.b
if(w!=null)if(w.e===d.a||d.e===v)return!1
return!0},
$S:z+1}
C.fHs.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.h7d.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.fMG.prototype={
$1(d){return d.Q},
$S:z+15}
C.h_c.prototype={
$1(d){var w=d.d
return w==null||w.length===0},
$S:z+1}
C.fLM.prototype={
$1(d){return C.amU(A.a4(d,x.N,x.z))},
$S:z+9}
C.fLN.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fLO.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.h_7.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fre.prototype={
$1(d){return d.length!==0},
$S:3}
C.frf.prototype={
$1(d){return C.hoT(A.a4(d,x.N,x.z))},
$S:z+24}
C.frg.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.frh.prototype={
$1(d){return B.a.i(J.l(d).toLowerCase())},
$S:14}
C.fri.prototype={
$1(d){return d.length!==0},
$S:3}
C.frw.prototype={
$2(d,e){return d.eQ(new C.frx(e))},
$S:1997}
C.frx.prototype={
$1(d){$.am.$1("[family_trees] "+this.a+" fetch: "+A.v(d))
return B.cd},
$S:1998}
C.frt.prototype={
$1(d){return C.icc(d,this.a)},
$S:z+84}
C.fru.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.frv.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fvY.prototype={
$1(d){return d.a},
$S:z+56}
C.fvZ.prototype={
$1(d){return d.length!==0},
$S:3}
C.fw_.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fyX.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fEn.prototype={
$1(d){return C.hAI(d,C.Hx(d,this.a))},
$S:z+5}
C.fEo.prototype={
$1(d){return C.hAJ(d,C.Hx(d,this.a))},
$S:z+5};(function aliases(){var w=C.aCi.prototype
w.bwD=w.t
w=C.aAo.prototype
w.bwy=w.t
w=C.aHC.prototype
w.bx1=w.t
w=C.aCj.prototype
w.bwE=w.t
w=C.aCl.prototype
w.bwF=w.t
w=C.aCm.prototype
w.bwG=w.t
w=C.aNL.prototype
w.bzo=w.t
w=C.aPN.prototype
w.bBC=w.t
w=C.aPO.prototype
w.bBD=w.t})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._instance_0i,t=a.installInstanceTearOff,s=a._static_1
w(C.aFc.prototype,"gcnV","cnW",28)
var r
w(r=C.aCh.prototype,"gcgL","cgM",65)
v(r,"gaPD","OG",0)
v(r,"gcwd","zu",0)
v(r,"gbP8","Pm",0)
v(r,"gcKM","zJ",0)
v(r,"gcpV","a2e",0)
v(r,"gbKv","P4",0)
v(r,"gbPw","Ys",0)
w(r,"gbUA","bUB",78)
v(r,"gc5_","Qc",0)
v(r,"gbEO","B4",0)
v(C.aCk.prototype,"gcKI","Gv",0)
v(r=C.amJ.prototype,"gbt_","bt0",2)
v(r,"gbsS","bsT",2)
v(r,"gcLQ","cLR",2)
u(r,"gqE","kO",0)
u(r=C.akQ.prototype,"gf7","fZ",2)
w(r,"gchN","chO",27)
u(C.avs.prototype,"gqE","kO",0)
v(r=C.azq.prototype,"gcXv","cXw",2)
u(r,"gqE","kO",0)
u(C.aLu.prototype,"gbsY","bsZ",2)
v(C.amS.prototype,"gCD","cM1",2)
u(r=C.amQ.prototype,"gcMH","cMI",2)
u(r,"gqE","kO",0)
v(r=C.amM.prototype,"gbrR","brS",2)
v(r,"gcRX","cRY",2)
u(r=C.amO.prototype,"gf7","fZ",2)
u(r,"giN","cLl",2)
v(r=C.amK.prototype,"gcLa","cLb",2)
u(r,"gbqK","jA",2)
v(r=C.aFK.prototype,"gahD","wQ",0)
v(r,"gcjs","a1o",0)
v(r,"gaTN","Jb",0)
v(r=C.aFH.prototype,"gcGC","a4r",0)
v(r,"gahD","wQ",0)
v(r,"gcuc","a2X",0)
v(r,"gcjn","b3Q",2)
v(r,"gckq","a1C",0)
w(r,"gcgG","cgH",35)
v(r,"gbPq","Jg",0)
v(r,"gcHK","cHL",2)
v(r,"gc6s","a_c",0)
w(r,"gcfc","cfd",36)
v(r,"gcjd","cje",2)
v(r=C.aEb.prototype,"gccn","R3",0)
v(r,"gcco","ccp",2)
v(r,"gbM0","abm",0)
v(r=C.aFJ.prototype,"gbT_","YW",0)
v(r,"gc2o","Zz",0)
v(r,"gcAF","a3R",0)
v(r,"gcwN","a3q",0)
v(C.aFI.prototype,"gcwu","ajn",0)
v(C.auG.prototype,"gcfa","a1_",0)
v(C.aB0.prototype,"ga4a","Lw",2)
v(C.aB_.prototype,"ga4a","Lw",2)
v(C.azC.prototype,"ga4a","Lw",2)
v(r=C.aHc.prototype,"gb4X","S3",0)
v(r,"gbDI","X7",0)
v(r,"gcke","ckf",2)
w(C.aHb.prototype,"gcg2","cg3",69)
t(C.aHd.prototype,"gaTI",0,0,null,["$1","$0"],["Ja","bNg"],70,0,0)
s(C,"hJc","ims",23)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.aF,[C.aqn,C.uX,C.nJ,C.IG,C.agr,C.GR,C.uY,C.bUa,C.tq,C.bpJ,C.an0,C.aeA,C.lM,C.bSM,C.auR,C.zK,C.aly,C.N6,C.bb9,C.aaD,C.biv,C.agy,C.aAE,C.agm,C.aLu,C.L6,C.GU,C.bho,C.aLo,C.arO,C.djN,C.mi,C.aVT,C.aVS,C.aTW,C.ul,C.rG,C.lX,C.ia,C.ld,C.aJm])
u(A.hi,[C.fQM,C.fQL,C.fQN,C.h0e,C.fD1,C.fD2,C.fD7,C.fOj,C.fOi,C.fOh,C.c9m,C.h0M,C.h0E,C.h0Q,C.fI3,C.dPH,C.dPC,C.dPD,C.dPf,C.dPb,C.dPW,C.dPX,C.dPQ,C.dPR,C.dPY,C.dPZ,C.fIO,C.fLJ,C.fLK,C.h_h,C.h7E,C.fHV,C.h_T,C.dj_,C.dii,C.dir,C.diM,C.din,C.dit,C.diH,C.diG,C.dik,C.dix,C.diy,C.diw,C.diR,C.diQ,C.dkN,C.dkO,C.dkP,C.djd,C.dji,C.djh,C.cQr,C.cQt,C.d9u,C.d9T,C.d9U,C.d9X,C.d9Z,C.da_,C.da0,C.da2,C.da3,C.bSw,C.bSq,C.fvF,C.h7w,C.h7x,C.h7y,C.h7t,C.h7z,C.h7A,C.h7B,C.h7s,C.fJp,C.fZc,C.fFb,C.fMF,C.bNx,C.h7W,C.fZO,C.bLF,C.bLA,C.bLC,C.bLB,C.crt,C.cro,C.crp,C.crn,C.crl,C.crq,C.cRv,C.cGo,C.cGr,C.cGp,C.cGs,C.cGt,C.f7v,C.fhN,C.bTi,C.bTc,C.bTg,C.bSU,C.e16,C.e13,C.e14,C.e12,C.e18,C.bTa,C.bT0,C.bSL,C.bSK,C.bSG,C.bSH,C.bSI,C.bSJ,C.e2M,C.e2b,C.e26,C.e1y,C.e1O,C.e1R,C.e1N,C.e1M,C.e22,C.e23,C.e1Y,C.e1m,C.e2e,C.e28,C.e1o,C.e1p,C.e1q,C.e1v,C.e1t,C.e1s,C.e1I,C.e1J,C.e1D,C.e2l,C.e2h,C.djo,C.djp,C.fIS,C.fIT,C.fIU,C.fIQ,C.fIR,C.fIX,C.fIY,C.fIZ,C.fIV,C.fIW,C.djI,C.djy,C.djt,C.djD,C.djE,C.djH,C.djv,C.djK,C.djL,C.djM,C.fnz,C.eYd,C.dxN,C.dxX,C.dxY,C.dxZ,C.dy1,C.dy0,C.dy2,C.dy7,C.dy8,C.dyi,C.cgx,C.cgw,C.cgs,C.cgt,C.cgu,C.cgv,C.cgC,C.cgz,C.cgA,C.e2y,C.e2B,C.e2A,C.e2H,C.e2I,C.dP_,C.h0l,C.h_J,C.h7c,C.h_N,C.h_M,C.daS,C.daT,C.daO,C.cIb,C.cId,C.cIe,C.cI6,C.cIf,C.fn4,C.fZ_,C.eVl,C.eVh,C.eVd,C.eVb,C.eVp,C.h7_,C.eVy,C.eVH,C.eVC,C.eVD,C.eVM,C.cHo,C.cHm,C.cHn,C.fHL,C.h7M,C.fFa,C.bTF,C.bTE,C.bTB,C.bTC,C.bTD,C.fqw,C.fqx,C.h_x,C.h_y,C.h_z,C.h_A,C.h_B,C.h7K,C.fIe,C.fLP,C.fLQ,C.fLS,C.fLT,C.h_j,C.h7F,C.h7G,C.h7H,C.fHW,C.fHX,C.h7Q,C.fHq,C.fHr,C.h7d,C.fMG,C.h_c,C.fLM,C.fLN,C.h_7,C.fre,C.frf,C.frg,C.frh,C.fri,C.frx,C.frt,C.fru,C.fvY,C.fvZ,C.fyX,C.fEn,C.fEo])
u(A.av,[C.b0u,C.amH,C.aX9,C.a_l,C.bd0,C.R5,C.a7f,C.tO,C.II,C.bhm,C.blb,C.bza,C.bor,C.aeY,C.bla,C.aeX,C.bl9,C.aEc,C.aKr,C.aeZ,C.GP,C.bhn,C.aeb,C.bhl,C.bhq,C.b0s,C.auG,C.aff])
u(A.mY,[C.bdD,C.beP,C.beG,C.aJg,C.bkc,C.bpI,C.aXe,C.bdF,C.aCg,C.bd9,C.btO,C.bkk,C.bjK,C.bjR,C.bhp,C.bgp,C.bmf,C.bz_])
u(A.iI,[C.h0J,C.h0K,C.h0L,C.h0C,C.h0D,C.h0O,C.h0P,C.dPT,C.dPF,C.dPI,C.dPm,C.dPn,C.dPo,C.dPl,C.dPt,C.dPk,C.dPu,C.dPv,C.dPj,C.dPw,C.dPi,C.dPx,C.dPh,C.dPy,C.dP9,C.dPa,C.dPg,C.dPz,C.dPe,C.dPA,C.dPd,C.dPp,C.dPc,C.dPq,C.dP8,C.dPr,C.dPs,C.dPU,C.dPV,C.dPJ,C.dPK,C.dPL,C.dPM,C.dPN,C.dPO,C.dPP,C.dQ0,C.dPS,C.fIP,C.dig,C.die,C.dif,C.dih,C.diZ,C.diO,C.diL,C.dij,C.diP,C.dip,C.diq,C.dis,C.diN,C.dio,C.diu,C.diW,C.diI,C.diJ,C.diE,C.diD,C.diF,C.diK,C.diz,C.diB,C.diC,C.div,C.diS,C.diV,C.dil,C.dim,C.dkM,C.dkL,C.dkK,C.dkJ,C.dkQ,C.dkI,C.dkR,C.dje,C.djf,C.djg,C.djj,C.djc,C.djb,C.cQs,C.d9t,C.d9G,C.d9F,C.d9V,C.d9E,C.d9W,C.d9D,C.d9C,C.d9Y,C.d9B,C.d9O,C.d9N,C.da4,C.bSp,C.bSz,C.bSr,C.bSs,C.bSv,C.bSu,C.bSx,C.bSy,C.bSt,C.bSn,C.bSo,C.bU2,C.bU3,C.bU4,C.bU5,C.bU6,C.bU7,C.bU8,C.h7v,C.fZd,C.bLE,C.bLz,C.bLx,C.bLy,C.bLw,C.crv,C.crw,C.cru,C.crx,C.crz,C.crA,C.crB,C.crr,C.cGn,C.cGw,C.cGx,C.cGy,C.cGv,C.cGz,C.cGA,C.cGB,C.cGC,C.cGq,C.cGu,C.bTy,C.bTx,C.bTv,C.bTt,C.bTu,C.bTq,C.bTr,C.bTs,C.bTw,C.bTp,C.f7w,C.f7x,C.f7y,C.f7z,C.f7A,C.bTm,C.bTn,C.bTo,C.bTh,C.bTj,C.bTk,C.bTl,C.bTd,C.bSY,C.bSX,C.bSW,C.bSQ,C.bSR,C.bSV,C.bSS,C.bST,C.bSP,C.e15,C.e17,C.e10,C.e11,C.e1_,C.e19,C.e1a,C.e1b,C.e1e,C.e1f,C.e1g,C.e1h,C.e1i,C.e1j,C.e1k,C.e1l,C.e1c,C.e1d,C.bT9,C.bT8,C.bT_,C.bSZ,C.bT5,C.bT6,C.bT2,C.bT3,C.bT4,C.bT1,C.bSA,C.bSB,C.bSF,C.bSE,C.bSD,C.bSC,C.e2L,C.e2K,C.e2N,C.e2O,C.e2P,C.e2J,C.e2R,C.e2Q,C.e29,C.e2a,C.e2c,C.e1z,C.e1Q,C.e1P,C.e1S,C.e25,C.e1L,C.e1W,C.e1X,C.e1V,C.e1T,C.e1U,C.e1Z,C.e2_,C.e20,C.e24,C.e1n,C.e27,C.e1r,C.e1u,C.e1w,C.e2d,C.e1C,C.e1A,C.e1E,C.e1F,C.e1B,C.e1G,C.e1K,C.e2m,C.e2n,C.e2f,C.e2i,C.e2j,C.e2k,C.e2p,C.e2g,C.e1x,C.djn,C.djm,C.djr,C.djB,C.djs,C.eYc,C.dxO,C.dxL,C.dxM,C.dxW,C.dxV,C.dxU,C.dy3,C.dxT,C.dy4,C.dxS,C.dy5,C.dxR,C.dy6,C.dxQ,C.dxP,C.dy_,C.dy9,C.dyj,C.e2z,C.e2D,C.e2E,C.e2v,C.e2w,C.e2x,C.e2C,C.e2G,C.e2F,C.e2q,C.e2r,C.e2s,C.e2t,C.e2u,C.dP0,C.h0i,C.cpO,C.daR,C.daQ,C.daU,C.daN,C.daP,C.cI3,C.cI9,C.cIa,C.cI8,C.cIc,C.cI7,C.cI4,C.cI5,C.cIg,C.fn5,C.fn6,C.eVn,C.eVe,C.eVf,C.eVg,C.eVi,C.eVj,C.eVm,C.eV9,C.eVc,C.eVo,C.eVa,C.eVr,C.eVs,C.eVt,C.eVu,C.eVq,C.eV4,C.eV5,C.eV6,C.eV8,C.eV7,C.eVN,C.eVO,C.eVw,C.eVx,C.eVE,C.eVF,C.eVG,C.eVA,C.eVB,C.eVU,C.eVT,C.eVV,C.eVS,C.eVv,C.eVz,C.eVQ,C.eVP,C.eVK,C.eVL,C.eVJ,C.eVI])
u(A.ah,[C.aqA,C.Uq,C.a08,C.a0c,C.a0a,C.a_H,C.amI,C.akP,C.avr,C.azp,C.amR,C.amP,C.amL,C.WN,C.amN,C.Ur,C.arR,C.arL,C.a0R,C.arP,C.a18,C.a19,C.a80,C.a_M,C.a_L,C.a_b,C.a2X,C.GD,C.azv,C.auF,C.auz,C.auE,C.Pm])
u(A.ai,[C.aFc,C.bhg,C.aCh,C.bhF,C.aCk,C.beN,C.aCi,C.aAo,C.aHC,C.azq,C.aCm,C.aCl,C.aCj,C.bmB,C.amO,C.amK,C.aFK,C.aFH,C.aEb,C.aFJ,C.aFI,C.bmC,C.aNL,C.aB0,C.aB_,C.azC,C.bz2,C.aPN,C.aPO,C.aHc,C.bnX,C.aHb,C.bAN])
u(A.jf,[C.dPE,C.dPG,C.dPB,C.dQ_,C.fLL,C.bSm,C.diY,C.diX,C.diA,C.diT,C.diU,C.djk,C.bU9,C.bU1,C.bSN,C.bSO,C.h7u,C.h7V,C.bLD,C.cry,C.crs,C.crm,C.f7B,C.bTb,C.bTe,C.bTf,C.dsG,C.bT7,C.e21,C.e1H,C.e2o,C.djA,C.djz,C.djx,C.djC,C.djF,C.djG,C.djq,C.dju,C.djw,C.djJ,C.cgq,C.cgy,C.cgD,C.dP1,C.h0k,C.h0j,C.fn2,C.fn3,C.eVk,C.eVR,C.cHp,C.fvc,C.fqy,C.fLR,C.fHs,C.fLO,C.frw,C.frv,C.fw_])
u(A.lY,[C.a2r,C.agA,C.a2K,C.a0B,C.adc,C.aMb,C.IH,C.amT,C.cHq,C.cHr])
t(C.amJ,C.aCi)
t(C.akQ,C.aAo)
t(C.avs,C.aHC)
t(C.bhk,C.aCm)
t(C.amS,C.bhk)
t(C.bhj,C.aCl)
t(C.amQ,C.bhj)
t(C.bhi,C.aCj)
t(C.amM,C.bhi)
t(C.bmg,C.aNL)
t(C.bz0,C.aPN)
t(C.bz1,C.aPO)
t(C.aHd,C.bAN)
t(C.bbn,A.bba)
t(C.bz3,A.a7G)
t(C.bbm,C.bz3)
w(C.aCi,A.cl)
w(C.aAo,A.cl)
w(C.aHC,A.f3)
w(C.aCj,A.cl)
v(C.bhi,C.agm)
w(C.aCl,A.cl)
v(C.bhj,C.agm)
w(C.aCm,A.cl)
v(C.bhk,C.agm)
w(C.aNL,A.f3)
w(C.aPN,A.cl)
w(C.aPO,A.cl)
v(C.bAN,A.eS)
v(C.bz3,A.jt)})()
A.j9(b.typeUniverse,JSON.parse('{"b0u":{"av":[],"w":[]},"bdD":{"aC":[]},"aqA":{"ah":[],"w":[]},"aFc":{"ai":["aqA"]},"Uq":{"ah":[],"w":[]},"amH":{"av":[],"w":[]},"aX9":{"av":[],"w":[]},"bhg":{"ai":["Uq"]},"a08":{"ah":[],"w":[]},"a0c":{"ah":[],"w":[]},"a0a":{"ah":[],"w":[]},"a_H":{"ah":[],"w":[]},"aCh":{"ai":["a08"]},"bhF":{"ai":["a0c"]},"aCk":{"ai":["a0a"]},"a_l":{"av":[],"w":[]},"beP":{"aC":[]},"beG":{"aC":[]},"beN":{"ai":["a_H"]},"aJg":{"aC":[]},"bkc":{"aC":[]},"bd0":{"av":[],"w":[]},"amI":{"ah":[],"w":[]},"amJ":{"ai":["amI"]},"bpI":{"aC":[]},"aXe":{"aC":[]},"akP":{"ah":[],"w":[]},"avr":{"ah":[],"w":[]},"azp":{"ah":[],"w":[]},"akQ":{"ai":["akP"]},"bdF":{"aC":[]},"R5":{"av":[],"w":[]},"aCg":{"aC":[]},"avs":{"ai":["avr"]},"bd9":{"aC":[]},"azq":{"ai":["azp"]},"amR":{"ah":[],"w":[]},"amP":{"ah":[],"w":[]},"amL":{"ah":[],"w":[]},"amS":{"ai":["amR"]},"btO":{"aC":[]},"amQ":{"ai":["amP"]},"bkk":{"aC":[]},"amM":{"ai":["amL"]},"bjK":{"aC":[]},"WN":{"ah":[],"w":[]},"amN":{"ah":[],"w":[]},"Ur":{"ah":[],"w":[]},"a7f":{"av":[],"w":[]},"bjR":{"aC":[]},"tO":{"av":[],"w":[]},"II":{"av":[],"w":[]},"bmB":{"ai":["WN"]},"amO":{"ai":["amN"]},"amK":{"ai":["Ur"]},"arR":{"ah":[],"w":[]},"arL":{"ah":[],"w":[]},"a0R":{"ah":[],"w":[]},"aeZ":{"av":[],"w":[]},"aFK":{"ai":["arR"]},"aFH":{"ai":["arL"]},"bhm":{"av":[],"w":[]},"bhp":{"aC":[]},"blb":{"av":[],"w":[]},"bgp":{"aC":[]},"bza":{"av":[],"w":[]},"bor":{"av":[],"w":[]},"aEb":{"ai":["a0R"]},"aeY":{"av":[],"w":[]},"bla":{"av":[],"w":[]},"aeX":{"av":[],"w":[]},"bl9":{"av":[],"w":[]},"aEc":{"av":[],"w":[]},"aKr":{"av":[],"w":[]},"GP":{"av":[],"w":[]},"arP":{"ah":[],"w":[]},"a18":{"ah":[],"w":[]},"a19":{"ah":[],"w":[]},"aFJ":{"ai":["arP"]},"bhn":{"av":[],"w":[]},"aeb":{"av":[],"w":[]},"bhl":{"av":[],"w":[]},"bhq":{"av":[],"w":[]},"aFI":{"ai":["a18"]},"bmC":{"ai":["a19"]},"b0s":{"av":[],"w":[]},"a80":{"ah":[],"w":[]},"bmg":{"ai":["a80"]},"bmf":{"aC":[]},"auG":{"av":[],"w":[]},"a_M":{"ah":[],"w":[]},"a_L":{"ah":[],"w":[]},"a_b":{"ah":[],"w":[]},"a2X":{"ah":[],"w":[]},"aB0":{"ai":["a_M"]},"aB_":{"ai":["a_L"]},"azC":{"ai":["a_b"]},"bz2":{"ai":["a2X"]},"GD":{"ah":[],"w":[]},"azv":{"ah":[],"w":[]},"bz0":{"ai":["GD"]},"bz1":{"ai":["azv"]},"bz_":{"aC":[]},"auF":{"ah":[],"w":[]},"aHc":{"ai":["auF"]},"aff":{"av":[],"w":[]},"auz":{"ah":[],"w":[]},"auE":{"ah":[],"w":[]},"bnX":{"ai":["auz"]},"aHb":{"ai":["auE"]},"Pm":{"ah":[],"w":[]},"aHd":{"ai":["Pm"],"eS":[]},"bbm":{"jt":[],"fo":[]}}'))
A.RE(b.typeUniverse,JSON.parse('{"agm":1}'))
var y={q:'\nSWAHILI THAT REAL SWAHILI SPEAKERS USE (critical): translate the MEANING and write the way a Swahili speaker in Tanzania, Kenya or eastern Congo would say it. NEVER translate word for word. Many English phrases have no literal Swahili twin and sound strange or are not understood if copied. Examples:\n- "family tree" is NOT "mti wa familia": say "ukoo" (the family line), "nasaba", or "historia ya ukoo wetu". "family book" -> "kitabu cha familia" or "kitabu cha ukoo".\n- ancestors -> "mababu" / "wazee wa zamani"; grandparents -> "babu na bibi"; great-grandparent -> "babu/bibi mkubwa"; descendants -> "wazao" / "vizazi vyetu"; generation -> "kizazi"; heritage / legacy -> "urithi", "mila na desturi"; bloodline -> "ukoo", "damu moja"; roots -> "asili yetu".\n- relatives: cousin -> "binamu"; father\'s brother -> "baba mdogo" / "baba mkubwa"; mother\'s brother -> "mjomba"; father\'s sister -> "shangazi"; mother\'s sister -> "mama mdogo" / "mama mkubwa"; nephew or niece -> "mpwa"; in-laws -> "wakwe"; brother- or sister-in-law -> "shemeji"; spouse -> "mke" (wife) / "mume" (husband) / "mwenzi wake"; firstborn -> "mzaliwa wa kwanza" / "kifungua mimba"; last-born -> "kitinda mimba"; elders -> "wazee"; clan -> "ukoo" / "kabila".\n- life events: was born -> "alizaliwa"; passed away / died -> "alifariki" / "alifariki dunia"; he married -> "alimuoa", she married -> "aliolewa na"; raised -> "alilea"; moved -> "alihamia"; blessing -> "baraka"; memories -> "kumbukumbu"; story -> "hadithi" / "simulizi"; chapter -> "sura"; page -> "ukurasa"; "our family" -> "familia yetu".\n- Use everyday words, short clear sentences and natural word order. If an idea has no good Swahili word, explain it simply instead of inventing a word. Never use a rare or strange word you are not sure about.\n- WRITE AS A NATIVE AUTHOR, NOT AS A TRANSLATOR. Build every sentence the Swahili way (short, clear, with the right subject and tense markers) and join ideas with "na", "kisha", "baadaye", "hivyo", "ndipo". Never keep the shape of an English sentence.\n- KEEP IT PLAIN AND WARM. Drop flowery English phrases and pictures that do not work in Swahili ("the tree grew wider", "bloodlines shaped nations", "carried great destinies", "sacred story", "anchors the beginning") and say the plain fact instead. Never add big claims that the facts do not give.\n- Correct Swahili grammar: noun-class agreement (mtoto mmoja, watoto watatu, kijiji kimoja, vijiji vitatu), tenses (a-li- past, a-na- now, a-ta- future, a-me- done) and the right "wa / cha / la / ya / za / vya".\n- Write people\'s names with normal capitals (Ikungu Ele, Muteleka), never in ALL CAPITALS. Place names and dates stay as they are.\n- Example. English: "Through Ekama Pele the family grew, and he had three children: Muteleka, Bembesile and Nyakasi Ebulo." Good Swahili: "Familia iliendelea kukua kupitia Ekama Pele, aliyepata watoto watatu: Muteleka, Bembesile na Nyakasi Ebulo." Bad, word for word (never write like this): "Kupitia Ekama Pele, mti ulikua mpana zaidi, ukizaa watoto watatu wa msingi."\n',z:"AI is not available right now. Please try again later.",k:"No internet connection. Try again when you are online.",B:'PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".',A:"The AI could not do that just now. Nothing was changed.",y:"The AI could not translate the book. Nothing was changed."}
var x=(function rtii(){var w=A.as
return{e2:w("aTW"),cq:w("mC"),Q:w("rG"),r:w("bl<m,m>"),c5:w("aVS"),dY:w("aVT"),fH:w("N6"),de:w("aly"),dN:w("Nf<G>"),gc:w("EL<G>"),A:w("f0<m?>"),e:w("IG"),B:w("nJ"),P:w("ia"),df:w("lM"),k:w("ld"),x:w("ax<~>"),Z:w("N<a55>"),V:w("N<ad>"),C:w("N<rG>"),O:w("N<u>"),c:w("N<N6>"),b:w("N<aly>"),ac:w("N<f0<m?>>"),I:w("N<nJ>"),u:w("N<ia>"),J:w("N<lM>"),_:w("N<ld>"),cl:w("N<ax<ag<a7<m,@>>>>"),R:w("N<n3>"),eU:w("N<ag<+(F,F)>>"),ez:w("N<a7<m,aF>>"),gE:w("N<a7<m,m>>"),Y:w("N<a7<m,@>>"),fD:w("N<n8>"),bp:w("N<p1>"),g:w("N<k>"),ar:w("N<auR>"),v:w("N<hd>"),gy:w("N<aaD>"),L:w("N<+(m,m)>"),G:w("N<+(F,F)>"),E:w("N<+(F,~())>"),bd:w("N<+(m,G,P)>"),bF:w("N<+count,id,name(G,m,m)>"),F:w("N<d0>"),s:w("N<m>"),cF:w("N<aw>"),aS:w("N<kv>"),dT:w("N<bb9>"),p:w("N<w>"),h:w("N<fo>"),D:w("N<lX>"),f9:w("N<aAE>"),cC:w("N<biv>"),fp:w("N<GR>"),M:w("N<L6>"),gZ:w("N<aJm>"),gA:w("N<agr>"),e4:w("N<agy>"),dE:w("N<aLo>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),d4:w("N<m?>"),eF:w("cA<ai<ah>>"),d:w("ag<nJ>"),do:w("ag<ia>"),cg:w("ag<lM>"),ax:w("ag<ld>"),fO:w("ag<a7<m,@>>"),cz:w("ag<+(m,m)>"),bC:w("ag<+count,id,name(G,m,m)>"),dy:w("ag<m>"),er:w("ag<aw>"),gk:w("ag<lX>"),j:w("ag<@>"),fK:w("bt<m,m>"),d2:w("bt<m,ag<a7<m,@>>>"),a:w("a7<m,@>"),f:w("a7<@,@>"),gv:w("O<m,IJ>"),cM:w("O<G,m>"),w:w("iK"),g2:w("t1"),bV:w("aqn"),fL:w("cu"),K:w("aF"),dc:w("hd"),fo:w("PH<G>"),fz:w("+(m,m)"),ei:w("+scope,text(m,m)"),bn:w("+games,limit(P,G)"),d9:w("+dx,hidden(F,ag<ia>)"),cs:w("+count,id,name(G,m,m)"),N:w("m"),fT:w("i7<ia>"),ec:w("i7<m>"),gW:w("rp<F>"),X:w("bp<F>"),bW:w("dE"),W:w("b8<m>"),b4:w("b8<G>"),cI:w("jk<m>"),da:w("jk<m?>"),av:w("X<zK>"),U:w("X<m>"),l:w("w"),gF:w("fo"),fA:w("lX"),cc:w("GU"),bw:w("aeX<m?>"),cy:w("L8"),q:w("lj"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),eK:w("ag<ld>?"),m:w("arO?"),cT:w("k?"),h5:w("+(m,m)?"),eo:w("+code,qrPayload,usesRemaining(m,m,G)?"),he:w("+qrPayload,token,usesRemaining(m,m,G)?"),gG:w("+members,trees,viewOnly(G,G,P)?"),az:w("oz?"),T:w("m?"),aD:w("dE?"),o:w("lX?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b7k=new A.bb(B.fQ,B.bJ,B.fQ,B.bJ)
D.af8=new A.bb(B.fQ,B.hU,B.fQ,B.hU)
D.b7z=new A.bb(B.ka,B.bJ,B.bJ,B.bJ)
D.b7D=new A.az(B.cW,1.4,B.r,-1)
D.b7K=new A.az(B.ae,1,B.r,-1)
D.afF=new A.aZ(140,1/0,0,1/0)
D.b8Z=new A.aZ(0,1/0,64,1/0)
D.b92=new A.aZ(0,84,0,1/0)
D.afN=new A.aZ(130,1/0,0,1/0)
D.aEz=w([B.nw,B.t0,B.c],x.O)
D.cah=new A.ab(B.aC,B.aH,B.x,D.aEz,null,null)
D.b9K=new A.q(null,null,null,null,null,D.cah,B.o)
D.dk7=w([B.b3,B.bW],x.O)
D.ccg=new A.ab(B.aZ,B.b1,B.x,D.dk7,null,null)
D.ba2=new A.q(null,null,null,null,null,D.ccg,B.o)
D.Zl=new A.u(1,0.0784313725490196,0.0784313725490196,0.16862745098039217,B.q)
D.fA=new A.u(1,0.16470588235294117,0.08235294117647059,0.0392156862745098,B.q)
D.dor=w([B.dD,D.Zl,D.fA],x.O)
D.c9B=new A.ab(B.aZ,B.b1,B.x,D.dor,null,null)
D.baM=new A.q(null,null,null,null,null,D.c9B,B.o)
D.fJx=new A.I(!0,B.bV,null,null,null,null,34,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiX=new A.D("?",null,D.fJx,null,null,null,null,null,null,null,null,null)
D.bez=new A.cw(B.A,null,null,D.hiX,null)
D.WP=new A.I(!0,null,null,null,null,null,70,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1D=new A.D("\ud83c\udf33",null,D.WP,null,null,null,null,null,null,null,null,null)
D.agy=new A.cw(B.A,null,null,D.h1D,null)
D.h4f=new A.D("\ud83c\udfc6",null,AC.Wy,null,null,null,null,null,null,null,null,null)
D.beJ=new A.cw(B.A,null,null,D.h4f,null)
D.bgx=new A.fm(null,null,null,null,null,E.kk,null,null,null,null)
D.agz=new A.cw(B.A,null,null,D.bgx,null)
D.kL=new A.u(1,0.984313725490196,0.9529411764705882,0.8784313725490196,B.q)
D.fK5=new A.I(!0,D.kL,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3h=new A.D("No books on the shelf yet.",null,D.fK5,null,null,null,null,null,null,null,null,null)
D.eFA=new A.C(B.nJ,D.h3h,null)
D.bf_=new A.cw(B.A,null,null,D.eFA,null)
D.fR4=new A.I(!0,D.fA,null,null,null,null,16,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjR=new A.D("\ud83d\ude8c  On the road\u2026",null,D.fR4,null,null,null,null,null,null,null,null,null)
D.eGb=new A.C(B.ct,D.hjR,null)
D.bfr=new A.cw(B.A,null,null,D.eGb,null)
D.aZ1=new A.D("\ud83e\uddfa",null,D.WP,null,null,null,null,null,null,null,null,null)
D.bfH=new A.cw(B.A,null,null,D.aZ1,null)
D.h6y=new A.D("\ud83c\udfad",null,D.WP,null,null,null,null,null,null,null,null,null)
D.bfU=new A.cw(B.A,null,null,D.h6y,null)
D.bfV=new A.cw(B.A,null,null,Ad.Z8,null)
D.agT=new A.u(1,0.8980392156862745,0.39215686274509803,0.3568627450980392,B.q)
D.ah0=new A.u(1,0.08627450980392157,0.18823529411764706,0.12156862745098039,B.q)
D.bi8=new A.u(1,0.058823529411764705,0.1607843137254902,0.13333333333333333,B.q)
D.bif=new A.u(1,0.16862745098039217,0.08627450980392157,0.03137254901960784,B.q)
D.bir=new A.u(1,0.16862745098039217,0.14901960784313725,0.34509803921568627,B.q)
D.bit=new A.u(1,0.7098039215686275,0.40784313725490196,0.22745098039215686,B.q)
D.biv=new A.u(1,0.2901960784313726,0.22745098039215686,0.16470588235294117,B.q)
D.biD=new A.u(1,0.47843137254901963,0.22745098039215686,0.09411764705882353,B.q)
D.lz=new A.u(1,0.7058823529411765,0.3254901960784314,0.16470588235294117,B.q)
D.biH=new A.u(0.6666666666666666,0,0,0.06274509803921569,B.q)
D.biM=new A.u(1,0.12156862745098039,0.23921568627450981,0.16862745098039217,B.q)
D.biO=new A.u(1,0.07058823529411765,0.03137254901960784,0.01568627450980392,B.q)
D.biP=new A.u(1,0.3568627450980392,0.4823529411764706,0.6509803921568628,B.q)
D.lA=new A.u(1,0.1803921568627451,0.6078431372549019,0.30980392156862746,B.q)
D.bjp=new A.u(1,0.12156862745098039,0.2,0.12549019607843137,B.q)
D.BT=new A.u(1,0.47843137254901963,0.2901960784313726,0.1411764705882353,B.q)
D.bjz=new A.u(1,0.8862745098039215,0.7529411764705882,0.4392156862745098,B.q)
D.bjT=new A.u(1,1,0.9568627450980393,0.8235294117647058,B.q)
D.bjW=new A.u(1,1,0.7764705882352941,0.4196078431372549,B.q)
D.bk1=new A.u(1,0.16470588235294117,0.35294117647058826,0.22745098039215686,B.q)
D.bk9=new A.u(1,0.2901960784313726,0.20784313725490197,0.1568627450980392,B.q)
D.ahE=new A.u(1,0.2901960784313726,0.24705882352941178,0.2901960784313726,B.q)
D.bkf=new A.u(1,0.30980392156862746,0.6392156862745098,0.8901960784313725,B.q)
D.Zy=new A.u(1,0.5411764705882353,0.48627450980392156,0.4,B.q)
D.ahH=new A.u(1,0.10196078431372549,0.0784313725490196,0.19607843137254902,B.q)
D.bkp=new A.u(1,0.12941176470588237,0.11764705882352941,0.2901960784313726,B.q)
D.ZA=new A.u(1,0.7490196078431373,0.9019607843137255,1,B.q)
D.bkL=new A.u(1,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.ahR=new A.u(1,0.12156862745098039,0.07450980392156863,0.043137254901960784,B.q)
D.bla=new A.u(0.13333333333333333,0.7215686274509804,0.6901960784313725,1,B.q)
D.blp=new A.u(1,0.043137254901960784,0.043137254901960784,0.12549019607843137,B.q)
D.blO=new A.u(1,1,0.47843137254901963,0.10196078431372549,B.q)
D.blZ=new A.u(1,0.48627450980392156,0.41568627450980394,0.27450980392156865,B.q)
D.Gf=new A.u(1,0.8509803921568627,0.8235294117647058,0.7529411764705882,B.q)
D.bmo=new A.u(1,0.8980392156862745,0.8627450980392157,0.7843137254901961,B.q)
D.bmr=new A.u(1,0.10196078431372549,0.16470588235294117,0.22745098039215686,B.q)
D.bmv=new A.u(1,0.23137254901960785,0.13725490196078433,0.0784313725490196,B.q)
D.ail=new A.u(1,0.47843137254901963,0.35294117647058826,0.1803921568627451,B.q)
D.bmM=new A.u(1,0.1411764705882353,0.10588235294117647,0.24705882352941178,B.q)
D.bmS=new A.u(1,0.5411764705882353,0.35294117647058826,0.16470588235294117,B.q)
D.bmY=new A.u(1,0.35294117647058826,0.26666666666666666,0.1411764705882353,B.q)
D.aip=new A.u(1,0.788235294117647,0.5215686274509804,0.16862745098039217,B.q)
D.bn6=new A.u(1,0.2901960784313726,0.2627450980392157,0.3137254901960784,B.q)
D.bny=new A.u(1,0.6039215686274509,0.47843137254901963,0.33725490196078434,B.q)
D.bnH=new A.u(1,0.16470588235294117,0.11372549019607843,0.10588235294117647,B.q)
D.bnJ=new A.u(1,0.4196078431372549,0.30980392156862746,0.2,B.q)
D.bnP=new A.u(1,0.22745098039215686,0.16862745098039217,0.3607843137254902,B.q)
D.aiG=new A.u(1,0.7215686274509804,0.7372549019607844,0.8470588235294118,B.q)
D.bou=new A.u(0.3333333333333333,1,0.9529411764705882,0.7686274509803922,B.q)
D.aj3=new A.u(1,0.5411764705882353,0.41568627450980394,0.2823529411764706,B.q)
D.bpr=new A.u(1,0.22745098039215686,0.058823529411764705,0.06274509803921569,B.q)
D.ajg=new A.u(1,0.9137254901960784,0.8470588235294118,0.7058823529411765,B.q)
D.bpO=new A.u(1,1,0.6039215686274509,0.12156862745098039,B.q)
D.Gs=new A.u(1,0.2901960784313726,0.17254901960784313,0.0784313725490196,B.q)
D.bpU=new A.u(1,0.7215686274509804,0.7372549019607844,0.7843137254901961,B.q)
D.bq3=new A.u(1,0.16470588235294117,0.17254901960784313,0.41568627450980394,B.q)
D.bq5=new A.u(1,0.35294117647058826,0.12156862745098039,0.12156862745098039,B.q)
D.ajj=new A.u(1,0.22745098039215686,0.35294117647058826,0.20392156862745098,B.q)
D.bqo=new A.u(1,0.08627450980392157,0.2196078431372549,0.12156862745098039,B.q)
D.bqq=new A.u(1,0.09411764705882353,0.08627450980392157,0.2196078431372549,B.q)
D.bqt=new A.u(1,0.9607843137254902,0.9411764705882353,0.8784313725490196,B.q)
D.ajr=new A.u(1,0.10196078431372549,0.06274509803921569,0.09411764705882353,B.q)
D.a_l=new A.u(1,0.10196078431372549,0.058823529411764705,0.03137254901960784,B.q)
D.bqR=new A.u(1,0.5411764705882353,0.41568627450980394,0.2196078431372549,B.q)
D.brb=new A.u(1,1,0.7058823529411765,0.32941176470588235,B.q)
D.brg=new A.u(1,0.9568627450980393,1,0.6901960784313725,B.q)
D.ajD=new A.u(1,1,0.5411764705882353,0.11764705882352941,B.q)
D.brn=new A.u(1,0.4196078431372549,0.2901960784313726,0.22745098039215686,B.q)
D.a_p=new A.u(1,0.7058823529411765,0.47058823529411764,0.22745098039215686,B.q)
D.brK=new A.u(1,0.4196078431372549,0.35294117647058826,0.22745098039215686,B.q)
D.brL=new A.u(1,0.9098039215686274,0.9333333333333333,0.9607843137254902,B.q)
D.GA=new A.u(1,0.47843137254901963,0.24313725490196078,0.11372549019607843,B.q)
D.bsx=new A.u(1,0.2901960784313726,0.22745098039215686,0.11764705882352941,B.q)
D.bt5=new A.u(1,0.1843137254901961,0.36470588235294116,0.22745098039215686,B.q)
D.btb=new A.u(1,1,0.7686274509803922,0.4196078431372549,B.q)
D.btf=new A.u(0,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.qC=new A.u(1,1,0.9529411764705882,0.8627450980392157,B.q)
D.btp=new A.u(1,0.8980392156862745,0.25882352941176473,0.10588235294117647,B.q)
D.btt=new A.u(1,0.08235294117647059,0.11372549019607843,0.16862745098039217,B.q)
D.btA=new A.u(0.4,1,0.9450980392156862,0.7215686274509804,B.q)
D.btC=new A.u(1,0.4196078431372549,0.2901960784313726,0.16470588235294117,B.q)
D.akl=new A.u(1,0.7098039215686275,0.396078431372549,0.11372549019607843,B.q)
D.akp=new A.u(1,0.8509803921568627,0.6980392156862745,0.4196078431372549,B.q)
D.GG=new A.u(1,0.5411764705882353,0.35294117647058826,0.2,B.q)
D.a_L=new A.u(0.13333333333333333,0.7215686274509804,0.6039215686274509,0.35294117647058826,B.q)
D.aky=new A.u(1,0.3568627450980392,0.22745098039215686,0.13333333333333333,B.q)
D.buN=new A.u(1,0.23137254901960785,0.16470588235294117,0.4196078431372549,B.q)
D.bv2=new A.u(1,1,0.6039215686274509,0.1803921568627451,B.q)
D.bvt=new A.u(1,1,0.9411764705882353,0.6274509803921569,B.q)
D.bvC=new A.u(1,0.788235294117647,0.6274509803921569,0.30980392156862746,B.q)
D.akY=new A.u(1,0.8470588235294118,0.796078431372549,0.6901960784313725,B.q)
D.a_W=new A.u(1,0.4196078431372549,0.35294117647058826,0.34509803921568627,B.q)
D.bvP=new A.u(1,0.4196078431372549,0.2901960784313726,0.2196078431372549,B.q)
D.bw3=new A.u(1,0.34509803921568627,0.3764705882352941,0.43137254901960786,B.q)
D.a01=new A.u(1,0.22745098039215686,0.16470588235294117,0.13333333333333333,B.q)
D.bwl=new A.u(1,0.8509803921568627,0.7843137254901961,0.6274509803921569,B.q)
D.bwA=new A.u(1,0.5450980392156862,0.17254901960784313,0.23137254901960785,B.q)
D.a05=new A.u(1,0.06666666666666667,0.058823529411764705,0.16470588235294117,B.q)
D.bwF=new A.u(1,0.8509803921568627,0.3843137254901961,0.3568627450980392,B.q)
D.alh=new A.u(1,1,0.9098039215686274,0.6901960784313725,B.q)
D.alj=new A.u(1,0.3568627450980392,0.22745098039215686,0.07058823529411765,B.q)
D.bwY=new A.u(1,0.8509803921568627,0.7607843137254902,0.611764705882353,B.q)
D.alq=new A.u(1,0.10196078431372549,0.1411764705882353,0.2,B.q)
D.bxs=new A.u(1,0.9019607843137255,0.8117647058823529,0.6274509803921569,B.q)
D.bxw=new A.u(1,0.5411764705882353,0.47843137254901963,0.4,B.q)
D.bxD=new A.u(1,0.8509803921568627,1,0.41568627450980394,B.q)
D.bxM=new A.u(1,0.10196078431372549,0.10196078431372549,0.12156862745098039,B.q)
D.bxU=new A.u(1,0.29411764705882354,0.4196078431372549,0.47843137254901963,B.q)
D.byw=new A.u(1,0.8980392156862745,0.7529411764705882,0.47843137254901963,B.q)
D.bz1=new A.u(1,0.9607843137254902,0.8705882352941177,0.7019607843137254,B.q)
D.fYs=new A.D("None \u2014 root ancestor",null,null,null,null,null,null,null,null,null,null,null)
D.bCv=new A.f0(null,D.fYs,B.fJ,null,x.A)
D.h6p=new A.D("None",null,null,null,null,null,null,null,null,null,null,null)
D.bCx=new A.f0(null,D.h6p,B.fJ,null,x.A)
D.bD_=new A.bh(38e5)
D.bDI=new A.iJ(0,10,0,10)
D.bE1=new A.iJ(0,4,0,4)
D.bE4=new A.R(0,4,5,0)
D.bEj=new A.R(10,10,14,10)
D.bEt=new A.iJ(10,4,10,4)
D.bEC=new A.iJ(10,8,10,8)
D.bED=new A.R(10,8,8,8)
D.bF8=new A.R(12,6,12,2)
D.bFq=new A.R(14,0,14,6)
D.bFu=new A.R(14,10,6,6)
D.bFv=new A.R(14,12,14,0)
D.bFz=new A.R(14,12,14,8)
D.bFC=new A.R(14,12,8,14)
D.bFG=new A.iJ(14,14,14,14)
D.ani=new A.R(14,4,14,14)
D.bFZ=new A.R(14,6,14,40)
D.bG1=new A.R(14,8,14,30)
D.bGi=new A.R(16,14,16,18)
D.bGo=new A.R(16,2,16,10)
D.bGz=new A.R(16,6,16,30)
D.bGB=new A.R(16,6,16,8)
D.bGQ=new A.R(18,10,18,4)
D.bGS=new A.R(18,12,18,0)
D.bGY=new A.R(18,14,12,4)
D.ao_=new A.R(18,16,18,8)
D.bHg=new A.R(18,20,18,22)
D.bHl=new A.R(18,30,18,30)
D.bHC=new A.R(20,10,12,20)
D.bHE=new A.R(20,11,20,11)
D.bHQ=new A.R(20,18,16,18)
D.bHR=new A.R(20,18,20,6)
D.bIH=new A.R(24,32,24,28)
D.bII=new A.R(24,36,24,32)
D.bIL=new A.R(26,26,24,14)
D.bIY=new A.R(2,4,2,8)
D.bJ1=new A.R(30,0,30,0)
D.bJc=new A.R(38,22,22,22)
D.aot=new A.R(40,24,24,24)
D.bJf=new A.iJ(40,40,40,40)
D.bJh=new A.R(46,30,30,30)
D.bJK=new A.R(56,40,40,40)
D.bJM=new A.R(1.25,1.25,1.25,1.25)
D.bJN=new A.R(60,0,60,0)
D.bJR=new A.R(6,14,6,16)
D.bJU=new A.R(6,4,12,0)
D.bJY=new A.R(6,6,10,2)
D.bK3=new A.iJ(7,3,7,3)
D.bKz=new A.R(5,1.5,5,1.5)
D.bKK=new A.R(6,2.5,6,2.5)
D.heh=new A.D("Family Games",null,B.jL,null,null,null,null,null,null,null,null,null)
D.fX6=new A.D("Quizzes, stories by the fire and tests made from the people in this tree. Win Family Stars.",null,B.WH,null,null,null,null,null,null,null,null,null)
D.cLE=w([D.heh,D.fX6],x.p)
D.bA_=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.cLE,null)
D.bLa=new A.bz(1,B.b8,D.bA_,null)
D.hiu=new A.D("Signature",null,B.o9,null,null,null,null,null,null,null,null,null)
D.bLd=new A.bz(1,B.b8,D.hiu,null)
D.haU=new A.D("MADE BY THE ONE WHO PLANTED THE TREE",null,W.tZ,null,null,null,null,null,null,null,null,null)
D.bLK=new A.bz(1,B.b8,D.haU,null)
D.hfD=new A.D("Tell the AI what to fix",null,B.dm,null,null,null,null,null,null,null,null,null)
D.bM0=new A.bz(1,B.b8,D.hfD,null)
D.hhB=new A.D("Worksheets",null,B.aYC,null,null,null,null,null,null,null,null,null)
D.fS_=new A.I(!0,E.ahn,null,null,null,null,13,B.cE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hgq=new A.D("Track your project spending",null,D.fS_,null,null,null,null,null,null,null,null,null)
D.daw=w([D.hhB,B.at,D.hgq],x.p)
D.bzE=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.daw,null)
D.bM6=new A.bz(1,B.b8,D.bzE,null)
D.fMU=new A.I(!0,E.kk,null,null,null,null,18,B.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXF=new A.D("FAMILY LIBRARY",null,D.fMU,null,null,null,null,null,null,null,null,null)
D.bMm=new A.bz(1,B.b8,D.fXF,null)
D.Pu=new C.IG("leather","","",0,"gold",25,"middle","double","leather","",!0,"classic")
D.wV=new C.IH(0,"male")
D.oC=new C.IH(1,"female")
D.zf=new C.IH(2,"unknown")
D.uU=new C.amT(0,"owner")
D.Pv=new C.amT(1,"editor")
D.kT=new C.amT(2,"viewer")
D.aqs=new A.Z(61199,"MaterialIcons",!1)
D.bRN=new A.Z(61504,"MaterialIcons",!1)
D.bRO=new A.Z(61505,"MaterialIcons",!1)
D.bRR=new A.Z(61587,"MaterialIcons",!1)
D.bSU=new A.Z(63034,"MaterialIcons",!0)
D.bTb=new A.Z(63153,"MaterialIcons",!1)
D.bTw=new A.Z(63334,"MaterialIcons",!1)
D.bTF=new A.Z(63429,"MaterialIcons",!1)
D.asM=new A.Z(984520,"MaterialIcons",!1)
D.bSr=new A.Z(62776,"MaterialIcons",!1)
D.bW6=new A.ae(D.bSr,26,B.b5,null,null,null)
D.bQI=new A.Z(57648,"MaterialIcons",!1)
D.bWr=new A.ae(D.bQI,14,B.c,null,null,null)
D.bWJ=new A.ae(B.a3m,17,null,null,null,null)
D.bWQ=new A.ae(B.Q0,null,B.bW,null,null,null)
D.bXf=new A.ae(E.a3C,null,null,null,null,null)
D.bXi=new A.ae(B.j3,18,E.kk,null,null,null)
D.a3l=new A.Z(62044,"MaterialIcons",!1)
D.bXo=new A.ae(D.a3l,null,B.b3,null,null,null)
D.bXv=new A.ae(B.zt,18,B.c,null,null,null)
D.bYb=new A.ae(B.e7,16,null,null,null,null)
D.bYj=new A.ae(D.a3l,32,B.b3,null,null,null)
D.bYC=new A.ae(E.aqt,18,B.cW,null,null,null)
D.bZG=new A.ae(B.HZ,22,B.aA,null,null,null)
D.bZU=new A.ae(B.e7,22,B.b5,null,null,null)
D.c_6=new A.ae(A0.a3r,22,B.c,null,null,null)
D.c_c=new A.ae(B.v1,52,B.c,null,null,null)
D.c_l=new A.ae(B.HZ,30,B.aA,null,null,null)
D.c_E=new A.ae(B.HV,null,B.c,null,null,null)
D.atr=new A.ae(B.vb,22,B.c,null,null,null)
D.c_N=new A.ae(B.e7,17,null,null,null,null)
D.c0a=new A.ae(B.zH,26,B.cW,null,null,null)
D.c0V=new A.ae(B.a3K,16,null,null,null,null)
D.c1F=new A.ae(B.v1,24,B.c,null,null,null)
D.c1L=new A.ae(B.PZ,20,B.Ec,null,null,null)
D.c1Q=new A.ae(B.HN,null,B.bW,null,null,null)
D.c1Y=new A.ae(B.j3,18,B.c,null,null,null)
D.c3q=new A.ae(B.ey,16,B.ae,null,null,null)
D.c3B=new A.ae(D.a3l,20,B.b3,null,null,null)
D.atR=new A.ae(B.fW,20,null,null,null,null)
D.c49=new A.ae(B.cF,18,D.kL,null,null,null)
D.c4q=new A.ae(B.zG,28,B.c,null,null,null)
D.c4B=new A.ae(B.PO,null,B.iE,null,null,null)
D.c4V=new A.ae(B.zG,24,B.c,null,null,null)
D.c5j=new A.ae(B.v1,null,B.b3,null,null,null)
D.c5k=new A.ae(B.lI,20,B.cW,null,null,null)
D.c5D=new A.ae(B.a3m,16,null,null,null,null)
D.c74=new A.ej(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B.jv,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.f3,!0,null,null,null,null)
D.auA=new C.a7f(10,null)
D.c7A=new C.a7f(12,null)
D.c7B=new C.a7f(14,null)
D.dsT=w([B.bs,B.b3,B.fp,B.b5],x.O)
D.c8J=new A.ab(B.aC,B.aH,B.x,D.dsT,null,null)
D.bsj=new A.u(1,0.5411764705882353,0.35294117647058826,0.16862745098039217,B.q)
D.byD=new A.u(1,0.23137254901960785,0.13725490196078433,0.07058823529411765,B.q)
D.d6D=w([D.bsj,D.byD],x.O)
D.c8W=new A.ab(B.aZ,B.b1,B.x,D.d6D,null,null)
D.dmg=w([B.fC,B.hJ,B.fp],x.O)
D.c91=new A.ab(B.aC,B.aH,B.x,D.dmg,null,null)
D.akd=new A.u(1,0.16470588235294117,0.09019607843137255,0.047058823529411764,B.q)
D.biQ=new A.u(1,0.08627450980392157,0.043137254901960784,0.0196078431372549,B.q)
D.d95=w([D.akd,D.biQ],x.O)
D.c9C=new A.ab(B.aZ,B.b1,B.x,D.d95,null,null)
D.bmE=new A.u(1,0.2901960784313726,0.16470588235294117,0.08235294117647059,B.q)
D.aDR=w([D.bmE,D.akd],x.O)
D.c9Q=new A.ab(B.aC,B.aH,B.x,D.aDR,null,null)
D.aiW=new A.u(1,0.6039215686274509,0.3176470588235294,0.1568627450980392,B.q)
D.bpj=new A.u(1,0.35294117647058826,0.16470588235294117,0.07058823529411765,B.q)
D.dlj=w([D.aiW,D.bpj],x.O)
D.cas=new A.ab(B.a5,B.a9,B.x,D.dlj,null,null)
D.dAD=w([B.bA,B.nv],x.O)
D.cau=new A.ab(B.aZ,B.b1,B.x,D.dAD,null,null)
D.bse=new A.u(1,0.9137254901960784,0.8509803921568627,0.7019607843137254,B.q)
D.dBB=w([D.bse,D.kL,D.kL,K.O5],x.O)
D.dEv=w([0,0.07,0.9,1],x.n)
D.caX=new A.ab(B.a5,B.a9,B.x,D.dBB,D.dEv,null)
D.cb3=new A.ab(B.aC,B.aH,B.x,B.aFi,null,null)
D.d43=w([B.ax,D.lz],x.O)
D.cb4=new A.ab(B.a5,B.a9,B.x,D.d43,null,null)
D.dAa=w([B.b5,B.b3,B.bW],x.O)
D.cc2=new A.ab(B.aC,B.aH,B.x,D.dAa,null,null)
D.cgm=w([10,20,30],x.t)
D.cql=w([-1,-0.4,0.3,1],x.n)
D.cxS=w([B.bs,B.b5,B.fC],x.O)
D.cy_=w([B.bj,B.ax,B.kM],x.O)
D.cy2=w(["\xd7","\xf7","100","0","\u221e","%"],x.s)
D.cyM=w([30,140,262,360],x.n)
D.bqz=new A.u(1,0.07058823529411765,0.20784313725490197,0.1803921568627451,B.q)
D.cEm=w([D.bqz,E.ajN],x.O)
D.eA8=new A.k(1,2)
D.fv9=new A.d0(B.ba,D.eA8,3)
D.aAG=w([D.fv9],x.F)
D.cLW=w([B.hf,B.ck,B.fK],x.O)
D.cOO=w([B.bQ,B.bx,B.bu],x.O)
D.bNc=new C.uX("classic","Classic leather","Gold-edged brown leather",D.aDR,E.kk,E.kk,"\u2766",B.K,!0,!1,!1,!1)
D.bhT=new A.u(1,0.23137254901960785,0.12156862745098039,0.054901960784313725,B.q)
D.bxi=new A.u(1,0.10980392156862745,0.058823529411764705,0.027450980392156862,B.q)
D.dco=w([D.bhT,D.bxi],x.O)
D.ajP=new A.u(1,0.9490196078431372,0.8235294117647058,0.47843137254901963,B.q)
D.bN7=new C.uX("ornate","Ornate gold","Double gold border and flourishes",D.dco,D.ajP,D.ajP,"\u2726",B.K,!0,!0,!0,!1)
D.bma=new A.u(1,0.9647058823529412,0.9137254901960784,0.7843137254901961,B.q)
D.bt_=new A.u(1,0.9019607843137255,0.8274509803921568,0.6392156862745098,B.q)
D.d2K=w([D.bma,D.bt_],x.O)
D.bN6=new C.uX("parchment","Parchment","Old paper with dark ink",D.d2K,D.GA,L.j0,"\u2767",B.K,!0,!1,!1,!0)
D.ah2=new A.u(1,0.984313725490196,0.9686274509803922,0.9333333333333333,B.q)
D.bvq=new A.u(1,0.9450980392156862,0.9176470588235294,0.8588235294117647,B.q)
D.dy7=w([D.ah2,D.bvq],x.O)
D.bq0=new A.u(1,0.6039215686274509,0.5607843137254902,0.47058823529411764,B.q)
D.buH=new A.u(1,0.16862745098039217,0.16862745098039217,0.16862745098039217,B.q)
D.bN9=new C.uX("minimal","Clean paper","Plain and elegant, like a printed book",D.dy7,D.bq0,D.buH,"",B.K,!0,!0,!1,!0)
D.bNb=new C.uX("midnight","Midnight","Deep blue with silver stars",I.aEa,B.cI,B.cm,"\u2727",B.K,!0,!0,!1,!1)
D.bN5=new C.uX("emerald","Emerald library","Green cloth, title on the left",O.aB6,E.kk,B.h0,"\u25c6",B.aP,!0,!1,!1,!1)
D.bvY=new A.u(1,0.24705882352941178,0.0392156862745098,0.0392156862745098,B.q)
D.dw2=w([B.eF,D.bvY],x.O)
D.brm=new A.u(1,0.9411764705882353,0.6588235294117647,0.7215686274509804,B.q)
D.bsC=new A.u(1,0.9882352941176471,0.9058823529411765,0.9254901960784314,B.q)
D.bNa=new C.uX("rose","Rose vintage","Burgundy with rose-gold lettering",D.dw2,D.brm,D.bsC,"\u2740",B.K,!0,!1,!0,!1)
D.dBc=w([B.cq,F.mV],x.O)
D.bN8=new C.uX("modern","Modern","Dark, bold, left-aligned",D.dBc,B.aI,B.c,"",B.aP,!1,!0,!1,!1)
D.a5C=w([D.bNc,D.bN7,D.bN6,D.bN9,D.bNb,D.bN5,D.bNa,D.bN8],A.as("N<uX>"))
D.cRP=w(["Nairobi","Lagos","Accra","Kampala","Dar es Salaam","Kigali","Addis Ababa","Dakar"],x.s)
D.dB_=w(["I am because we are","Good morning","Big river","Come and eat"],x.s)
D.bNn=new C.lM('What does "Ubuntu" mean?',D.dB_,0,"Ubuntu means a person is a person through other people.","Listen, children. Ubuntu is an old word: I am because we are. Nobody grows alone.","culture",20)
D.d4Q=w(["Bibi","Babu","Dada","Kaka"],x.s)
D.bNq=new C.lM("In Swahili, what do we call a grandmother?",D.d4Q,0,"Bibi is grandmother. Babu is grandfather.","Your grandmother is Bibi, and your grandfather is Babu. Say it with respect.","culture",20)
D.d4H=w(["Babu","Mama","Baba","Dada"],x.s)
D.bNl=new C.lM("In Swahili, what do we call a grandfather?",D.d4H,0,"Babu is grandfather.","Babu is the grandfather, the one who keeps the old stories.","culture",20)
D.d6a=w(["Dada","Kaka","Bibi","Mtoto"],x.s)
D.bNp=new C.lM("What is a sister called in Swahili?",D.d6a,0,"Dada is sister. Kaka is brother.","A sister is Dada and a brother is Kaka. Brothers and sisters carry each other.","culture",20)
D.dbN=w(["Kaka","Dada","Babu","Mzee"],x.s)
D.bNm=new C.lM("What is a brother called in Swahili?",D.dbN,0,"Kaka is brother.","A brother is Kaka. Look after your Kaka and your Dada.","culture",20)
D.d4G=w(["Baba","Mama","Bibi","Kaka"],x.s)
D.bNx=new C.lM("Which word means father in Swahili?",D.d4G,0,"Baba is father and Mama is mother.","Baba is father and Mama is mother. They are the roots of the home.","culture",20)
D.dCe=w(["Unity is strength","Rain is coming","The market is open","The night is long"],x.s)
D.bNw=new C.lM('"Umoja ni nguvu" means...',D.dCe,0,"Together we are strong.","Umoja ni nguvu: unity is strength. One stick breaks, but a bundle of sticks does not.","culture",20)
D.dyQ=w(["Little by little fills the measure","Big rivers need bridges","Cows love green grass","Fire needs wood"],x.s)
D.bNy=new C.lM('"Haba na haba hujaza kibaba" teaches us...',D.dyQ,0,"Small steps add up to great things.","Haba na haba hujaza kibaba: little by little fills the measure. Patience builds a family.","culture",20)
D.d9e=w(["Everyone helps to raise the children","Villages must be big","Children build houses","Only parents teach"],x.s)
D.bNv=new C.lM('The African saying "It takes a village to raise a child" means...',D.d9e,0,"Aunts, uncles, elders and neighbours all help.","It takes a whole village to raise a child. Aunties, uncles, elders and neighbours all teach.","culture",20)
D.dCx=w(["The elders","The market","The river","The drum"],x.s)
D.bNr=new C.lM("Who is the traditional keeper of the family stories?",D.dCx,0,"Elders hold the memory of the family.","The elders are a library that walks. When an elder is gone, a library burns, so we listen while we can.","culture",20)
D.cW8=w(["To share stories and wisdom","To race each other","To hide from the sun","To count cows"],x.s)
D.bNo=new C.lM("Why do families sit round the fire at night?",D.cW8,0,"The fire is where the old teach the young.","At night we sit round the fire. The flames are warm, and the stories are warmer.","culture",20)
D.dBe=w(["Let us all pull together","A kind of fish","A long road","A rain dance"],x.s)
D.bNt=new C.lM('What does "Harambee" mean?',D.dBe,0,"Harambee: everyone pulls together.","Harambee! It means let us all pull together, like many hands on one rope.","culture",20)
D.df0=w(["An elder","A baby","A market","A cow"],x.s)
D.bNs=new C.lM('"Mzee" is a respectful word for...',D.df0,0,"We honour our Mzee.","Mzee is how we greet an elder with honour. We bow our heads and listen.","culture",20)
D.dvS=w(["Respect for an elder","Hunger","Sleepiness","A race"],x.s)
D.bNu=new C.lM('What does "Shikamoo" show?',D.dvS,0,"Children greet elders with Shikamoo, and the elder answers Marahaba.","Shikamoo is how a child greets an elder, and the elder says Marahaba. Respect travels both ways.","culture",20)
D.aB1=w([D.bNn,D.bNq,D.bNl,D.bNp,D.bNm,D.bNx,D.bNw,D.bNy,D.bNv,D.bNr,D.bNo,D.bNt,D.bNs,D.bNu],x.J)
D.d_z=w([90,360],x.n)
D.d2h=w([B.bW,B.bm],x.O)
D.bs2=new A.u(1,0.9372549019607843,0.9647058823529412,0.9372549019607843,B.q)
D.d3_=w([D.ah2,D.bs2],x.O)
D.d3M=w([-1,-0.3,0.4,1],x.n)
D.d4M=w([0,0.45,0.72,0.92,1],x.n)
D.bm5=new A.u(1,0.054901960784313725,0.10196078431372549,0.09019607843137255,B.q)
D.d59=w([D.bm5,B.by],x.O)
D.bjO=new A.u(1,0.4196078431372549,0.1803921568627451,0.37254901960784315,B.q)
D.alB=new A.u(1,0.8784313725490196,0.5411764705882353,0.27058823529411763,B.q)
D.d5P=w([B.dD,D.bjO,D.alB],x.O)
D.d6Y=w([B.bd,B.fy,B.pm],x.O)
D.bmG=new A.u(1,0.23137254901960785,0.16862745098039217,0.20392156862745098,B.q)
D.buz=new A.u(1,0.22745098039215686,0.1568627450980392,0.1411764705882353,B.q)
D.bjt=new A.u(1,0.1411764705882353,0.09019607843137255,0.0784313725490196,B.q)
D.d73=w([D.bmG,D.buz,D.bjt],x.O)
D.d7q=w(["Rewrite the whole book in natural, professional Swahili","Correct the spelling in the whole book",'Change the word "tree" to the right Swahili word',"Use simple words everyone understands","Make every page a little shorter"],x.s)
D.d7z=w(["Really, Babu?","Eh! I did not know that.","Tell us more!","Wow...","Mmm, I see.","Ooh, that is a good one."],x.s)
D.hNN=new C.aeA(78,424,48,44,56)
D.hNL=new C.aeA(214,396,34,34,42)
D.hNM=new C.aeA(442,452,56,50,64)
D.aC0=w([D.hNN,D.hNL,D.hNM],A.as("N<aeA>"))
D.d89=w(["Farmer","Teacher","Nurse","Driver","Builder","Trader","Doctor","Tailor"],x.s)
D.biJ=new A.u(1,0.4196078431372549,0.19607843137254902,0.08627450980392157,B.q)
D.bot=new A.u(1,0.2901960784313726,0.13333333333333333,0.06274509803921569,B.q)
D.dEr=w([D.aiW,D.biJ,D.bot],x.O)
D.bNd=new C.uY("leather","Leather",D.dEr,"vintage")
D.dg8=w([B.de,B.Gr,Ap.ZQ],x.O)
D.bNk=new C.uY("midnight","Midnight",D.dg8,"starry")
D.d6Z=w([B.eQ,B.eq,B.lB],x.O)
D.bNj=new C.uY("forest","Forest",D.d6Z,"story")
D.dGH=w([B.eG,B.eF,B.kl],x.O)
D.bNg=new C.uY("burgundy","Burgundy",D.dGH,"royal")
D.cOi=w([B.ax,B.mP,B.nm],x.O)
D.bNh=new C.uY("royal","Royal",D.cOi,"royal")
D.d9N=w([B.bx,B.cq,F.mV],x.O)
D.bNe=new C.uY("charcoal","Charcoal",D.d9N,"geo")
D.dEB=w([B.ch,B.e2,B.yE],x.O)
D.bNi=new C.uY("sunset","Sunset",D.dEB,"sunset")
D.dFn=w([B.fy,B.yG,B.ZU],x.O)
D.bNf=new C.uY("ocean","Ocean",D.dFn,"band")
D.A7=w([D.bNd,D.bNk,D.bNj,D.bNg,D.bNh,D.bNe,D.bNi,D.bNf],A.as("N<uY>"))
D.daj=w(["classic","ornate","parchment","minimal","midnight","emerald","rose","modern"],x.s)
D.daZ=w([B.ao,B.aM,B.a_],x.O)
D.dcv=w([B.eF,B.eq,B.de,B.jp,B.wy,B.cW,B.jU,B.cS,B.df],x.O)
D.dcw=w(["Make the cover dark blue with silver letters","Put the title at the top and make it bigger","Use a star sky and a heart picture","Add our family name under the title"],x.s)
D.fva=new A.d0(B.dK,B.dU,8)
D.dcH=w([D.fva],x.F)
D.ddX=w([B.cb,B.e2,B.kj],x.O)
D.bkD=new A.u(1,0.0196078431372549,0.03137254901960784,0.12156862745098039,B.q)
D.boL=new A.u(1,0.22745098039215686,0.16470588235294117,0.3843137254901961,B.q)
D.bsV=new A.u(1,0.5411764705882353,0.2901960784313726,0.3686274509803922,B.q)
D.dec=w([D.bkD,G.akj,D.boL,D.bsV,D.alB],x.O)
D.dew=w(["each","pcs","boxes","bags","hours","days","sq ft","gallons","lbs","ft","other"],x.s)
D.deN=w(["Yes! \ud83c\udf89","Hongera!","We did it!","Eeh, well done!"],x.s)
D.bi4=new A.u(1,0.8509803921568627,0.6431372549019608,0.2549019607843137,B.q)
D.bo4=new A.u(1,0.5411764705882353,0.35294117647058826,0.11764705882352941,B.q)
D.dfl=w([D.bi4,D.aip,D.bo4],x.O)
D.dg3=w([B.cb,B.hK],x.O)
D.dg9=w([G.np,B.ie,G.ahc,B.cU],x.O)
D.dhN=w([B.cU,G.np,B.ie,D.lA,B.cU],x.O)
D.diw=w([B.aW,B.Ca,B.yw],x.O)
D.eXZ=new A.y(-0.65,0.6)
D.fau=new A.y(-0.2,0.95)
D.fbN=new A.y(0.25,0.95)
D.f0z=new A.y(0.7,0.6)
D.fco=new A.y(1,0.1)
D.djn=w([AD.Vx,D.eXZ,D.fau,D.fbN,D.f0z,D.fco],x.G)
D.bqS=new A.u(1,0.5411764705882353,0.35294117647058826,0.2823529411764706,B.q)
D.bxa=new A.u(1,0.4196078431372549,0.25098039215686274,0.20392156862745098,B.q)
D.blF=new A.u(1,0.24705882352941178,0.1450980392156863,0.18823529411764706,B.q)
D.dju=w([D.bqS,D.bxa,D.blF],x.O)
D.djA=w([B.bO,B.c7,B.dM,B.aW],x.O)
D.dk8=w([B.i_,B.ch,B.wv],x.O)
D.dky=w(["kahoot","fire","catch","plant","who","journey","lineup","school"],x.s)
D.dkL=w([B.fC,B.cW],x.O)
D.bsn=new A.u(1,0.1411764705882353,0.2980392156862745,0.21176470588235294,B.q)
D.dle=w([D.bsn,D.ah0],x.O)
D.dlq=w([B.cR,B.fB,B.fL],x.O)
D.dlC=w([B.aI,B.bm,B.de],x.O)
D.dmd=w([B.em,B.dl,B.eq],x.O)
D.dmB=w([B.dY,B.de,B.Gr],x.O)
D.dmF=w([B.bv,B.mM,B.df],x.O)
D.dmX=w(["\ud83e\udd47","\ud83e\udd48","\ud83e\udd49"],x.s)
D.brB=new A.u(1,0.6352941176470588,0.4745098039215686,0.24313725490196078,B.q)
D.bpK=new A.u(1,0.27450980392156865,0.20392156862745098,0.12156862745098039,B.q)
D.dnj=w([D.brB,D.ail,D.bpK],x.O)
D.doa=w(["7","3","+","42","\u03c0","\u2211"],x.s)
D.dpi=w([1,0,7,6,3,2],x.t)
D.a6C=w(["leather","linen","plain","stars","rays"],x.s)
D.dpu=w([0.5,2,3.6],x.n)
D.dq4=w(["Pole, child. Listen again:","Do not worry. Even elders learn twice:","Eh, so close! Remember:"],x.s)
D.bVl=new A.Z(983781,"MaterialIcons",!1)
D.aDv=w([B.Q0,B.hA,B.kU,B.ij,F.asS,B.Ia,B.qY,D.bVl,I.asx,B.Do,B.r2,B.mZ],A.as("N<Z>"))
D.a6G=w(["double","single","corners","none"],x.s)
D.bN2=new C.zK("Little Seed","\ud83c\udf31",0)
D.bN4=new C.zK("Young Listener","\ud83d\udc42",40)
D.bN3=new C.zK("Storyteller","\ud83e\ude98",120)
D.bN1=new C.zK("Village Pride","\ud83c\udfe1",300)
D.bN_=new C.zK("Keeper of Roots","\ud83c\udf33",700)
D.bN0=new C.zK("Elder of the Fire","\ud83d\udd25",1500)
D.aDx=w([D.bN2,D.bN4,D.bN3,D.bN1,D.bN_,D.bN0],A.as("N<zK>"))
D.drl=w([B.cV,B.br,B.cS],x.O)
D.drC=w([],x.C)
D.DY=w([],x.u)
D.aNO=new A.k(225,528)
D.eZG=new A.y(D.aNO,1)
D.eAU=new A.k(350,548)
D.f5l=new A.y(D.eAU,0.95)
D.aNI=new A.k(158,656)
D.f5e=new A.y(D.aNI,1.12)
D.eBG=new A.k(92,544)
D.eV5=new A.y(D.eBG,0.93)
D.eAX=new A.k(398,614)
D.f0X=new A.y(D.eAX,1.04)
D.eAL=new A.k(318,662)
D.eQf=new A.y(D.eAL,1.1)
D.a6P=w([D.eZG,D.f5l,D.f5e,D.eV5,D.f0X,D.eQf],A.as("N<+(k,F)>"))
D.dtO=w(["Vizuri sana! That is very good.","Hongera! Congratulations, my child.","Safi! You listened well.","Asante, child. The fire is proud of you."],x.s)
D.dum=w(["\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe","\ud83d\udc69\ud83c\udfff","\ud83d\udc69\ud83c\udffd","\ud83d\udc69\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb3","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb3","\ud83e\uddd5","\ud83d\udc69\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc69\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dvw=w([B.cU,G.np,B.ie,D.lA,B.cU,B.ie],x.O)
D.dwY=w([B.av,B.fB,B.jp],x.O)
D.dxm=w([-17,17],x.n)
D.dxG=w([-70,58],x.n)
D.dxI=w([-70,-30,20],x.n)
D.dyN=w([B.bv,B.mM,B.a_X],x.O)
D.dz4=w(["\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe","\ud83d\udc68\ud83c\udfff","\ud83d\udc68\ud83c\udffd","\ud83e\uddd4\u200d\u2642\ufe0f","\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc68\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dVQ=new C.mi("construction","Construction","Jobsite & builds",B.r1)
D.dVX=new C.mi("house","Home Build","Houses & rooms",B.x6)
D.dVN=new C.mi("grocery","Grocery","Store & pantry",B.a4b)
D.dVM=new C.mi("calculator","Calculations","Math & estimates",O.ar6)
D.dVV=new C.mi("lumber","Materials","Lumber & supplies",B.I7)
D.dVJ=new C.mi("kitchen","Kitchen","Remodel & meals",A8.Qt)
D.bVh=new A.Z(983756,"MaterialIcons",!1)
D.dVO=new C.mi("landscape","Landscaping","Yard & garden",D.bVh)
D.dVI=new C.mi("plumbing","Plumbing","Pipes & water",B.pR)
D.dVY=new C.mi("electrical","Electrical","Wiring & power",B.hy)
D.dVG=new C.mi("store","Retail Shop","Daily business",B.k1)
D.dVH=new C.mi("paint_remodel","Paint & Remodel","Colors & walls",A8.Qo)
D.bUC=new A.Z(983311,"MaterialIcons",!1)
D.dVU=new C.mi("roofing","Roofing","Roofs & exteriors",D.bUC)
D.bVv=new A.Z(983986,"MaterialIcons",!1)
D.dVF=new C.mi("warehouse","Warehouse","Storage & stock",D.bVv)
D.dVS=new C.mi("vehicles","Vehicles","Fleet & transport",B.Dk)
D.bSt=new A.Z(62785,"MaterialIcons",!1)
D.dVL=new C.mi("farm","Farm","Crops & livestock",D.bSt)
D.dVK=new C.mi("restaurant","Restaurant","Food & catering",B.v9)
D.dVR=new C.mi("tools","Tools","Workshop gear",B.Dg)
D.dVW=new C.mi("wallet","Cash & Wallet","Quick spending",B.lI)
D.dVT=new C.mi("concrete","Concrete","Foundation work",F.ary)
D.dVP=new C.mi("blueprint","Blueprint","Plans & design",Az.ar0)
D.a7f=w([D.dVQ,D.dVX,D.dVN,D.dVM,D.dVV,D.dVJ,D.dVO,D.dVI,D.dVY,D.dVG,D.dVH,D.dVU,D.dVF,D.dVS,D.dVL,D.dVK,D.dVR,D.dVW,D.dVT,D.dVP],A.as("N<mi>"))
D.dzM=w([B.bt,B.br],x.O)
D.dAE=w([B.jc,B.pn,B.e0],x.O)
D.aj9=new A.u(1,0.8862745098039215,0.10588235294117647,0.23529411764705882,B.q)
D.ak7=new A.u(1,0.07450980392156863,0.40784313725490196,0.807843137254902,B.q)
D.bq4=new A.u(1,0.8470588235294118,0.6196078431372549,0,B.q)
D.bhz=new A.u(1,0.14901960784313725,0.5372549019607843,0.047058823529411764,B.q)
D.aEH=w([D.aj9,D.ak7,D.bq4,D.bhz],x.O)
D.dBS=w(["Oooh!","Pole!","Eh, so close!"],x.s)
D.a7o=w(["top","middle","bottom"],x.s)
D.dDw=w([B.cu,B.bm,B.de],x.O)
D.aEZ=w(["\u25b2","\u25c6","\u25cf","\u25a0"],x.s)
D.bbe=new A.ad(0,B.I,B.ba,B.J,14)
D.aF2=w([D.bbe],x.V)
D.bp0=new A.u(1,0.22745098039215686,0.18823529411764706,0.25098039215686274,B.q)
D.dEj=w([D.ahE,D.a_W,D.bp0],x.O)
D.dEk=w([B.be,B.dl,B.eq],x.O)
D.eAu=new A.k(24,-8)
D.eBc=new A.k(48,0)
D.eAq=new A.k(24,6)
D.dG9=w([B.J,D.eAu,D.eBc,D.eAq],x.g)
D.dGA=w(["Rewrite this page in natural, professional Swahili","Correct the spelling","Rewrite this page in simpler words","Add a paragraph about the family farm","Make this page shorter"],x.s)
D.ewW={top:0,middle:1,bottom:2}
D.dJZ=new A.bl(D.ewW,["Top","Middle","Bottom"],x.r)
D.ewr={double:0,single:1,corners:2,none:3}
D.dK4=new A.bl(D.ewr,["Double line","One line","Corners","None"],x.r)
D.exI={leather:0,linen:1,plain:2,stars:3,rays:4}
D.dLK=new A.bl(D.exI,["Leather","Linen","Smooth","Stars","Light rays"],x.r)
D.dLW=new A.bl(B.i4,[],A.as("bl<G,+(m,m)>"))
D.ewM={gold:0,silver:1,rose:2,white:3,copper:4,black:5}
D.Eb=new A.bl(D.ewM,[4293444714,4293257195,4293961912,4294967295,4292905548,4279310375],A.as("bl<m,G>"))
D.dQe=new H.Og(32,null)
D.dQf=new H.Og(40,null)
D.dQg=new H.Og(46,null)
D.aNh=new C.auE(null)
D.ezl=new A.k(0,40)
D.ezm=new A.k(0,412)
D.ezp=new A.k(0,900)
D.ezy=new A.k(0,-34)
D.ezz=new A.k(0,-46)
D.ezB=new A.k(0,-74)
D.ezE=new A.k(100,300)
D.ezF=new A.k(10,14)
D.ezI=new A.k(10,-10)
D.ezN=new A.k(10,-46)
D.ezO=new A.k(10,-58)
D.ezP=new A.k(116,442)
D.ezR=new A.k(11,-1)
D.ezS=new A.k(11,-10)
D.ezT=new A.k(11,-21)
D.aND=new A.k(11,-60)
D.eA_=new A.k(14,-2)
D.eA0=new A.k(150,520)
D.a9D=new A.k(150,592)
D.eA3=new A.k(15,-15)
D.eA4=new A.k(16,-1)
D.eA7=new A.k(190,444)
D.eAa=new A.k(1,5)
D.eAi=new A.k(21,-78)
D.eAj=new A.k(222,615)
D.Kb=new A.k(225,300)
D.a9F=new A.k(225,574)
D.eAt=new A.k(24,-52)
D.eAv=new A.k(250,210)
D.eAG=new A.k(2,-56)
D.aNS=new A.k(300,0)
D.eAH=new A.k(300,440)
D.eAK=new A.k(318,476)
D.eAN=new A.k(324,144)
D.a9I=new A.k(332,150)
D.eAP=new A.k(335,585)
D.eAQ=new A.k(338,140)
D.eAR=new A.k(340,158)
D.eAT=new A.k(34,-60)
D.EF=new A.k(36,-24)
D.eAV=new A.k(372,470)
D.eAW=new A.k(390,455)
D.eB4=new A.k(42,468)
D.eB5=new A.k(431,510)
D.eB6=new A.k(431,520)
D.eB7=new A.k(45,-92)
D.eB8=new A.k(46,20)
D.eB9=new A.k(46,-92)
D.eBa=new A.k(46,-94)
D.eBb=new A.k(47,-4)
D.eBd=new A.k(48,-4)
D.eBk=new A.k(4,-26)
D.eBs=new A.k(60,455)
D.eBB=new A.k(8,14)
D.eBF=new A.k(8,-76)
D.eBH=new A.k(95,575)
D.eBI=new A.k(98,-24)
D.eBK=new A.k(9,-2)
D.eBL=new A.k(9,-58)
D.aO0=new A.k(9,-79)
D.eBM=new A.k(9,-9)
D.eCr=new A.k(16.5,8)
D.eCt=new A.k(3.2,0)
D.eCu=new A.k(-16.5,8)
D.eCB=new A.k(16.5,2)
D.eCE=new A.k(-3.2,0)
D.eCM=new A.k(9.5,6)
D.eCP=new A.k(-10,14)
D.eCQ=new A.k(-10,-12)
D.eCR=new A.k(-10,-58)
D.eCT=new A.k(-11,-10)
D.eCV=new A.k(-11,-60)
D.eCW=new A.k(-12,-14)
D.eCX=new A.k(-12,-16)
D.eD1=new A.k(-14,-2)
D.eD4=new A.k(-15,-15)
D.eD5=new A.k(-15,-3)
D.eD7=new A.k(-16,-1)
D.eDn=new A.k(-24,-52)
D.eDw=new A.k(-2,-34)
D.eDx=new A.k(-2,-38)
D.eDz=new A.k(-30,-100)
D.a9L=new A.k(-36,-24)
D.eDK=new A.k(-4,-26)
D.eDM=new A.k(-4,-6)
D.eDV=new A.k(-8,-3)
D.eDW=new A.k(-8,-48)
D.eDZ=new A.k(-9,-2)
D.eE0=new A.k(-9,-58)
D.eE1=new A.k(-9,-79)
D.eE2=new A.k(-9,-9)
D.eE5=new A.k(-9.5,6)
D.eEj=new A.k(-16.5,2)
D.h3Y=new A.D("Write a new book",null,B.hs,null,B.K,null,null,null,null,null,null,null)
D.eES=new A.C(B.lh,D.h3Y,null)
D.hi3=new A.D("Tap to go on",null,B.vT,null,null,null,null,null,null,null,null,null)
D.eFf=new A.C(B.kR,D.hi3,null)
D.at0=new A.ae(B.i2,18,B.c,null,null,null)
D.fY1=new A.D("Add",null,B.lT,null,null,null,null,null,null,null,null,null)
D.djP=w([D.at0,B.p2,D.fY1],x.p)
D.fsg=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.djP,null)
D.eFi=new A.C(B.nG,D.fsg,null)
D.eFk=new A.C(E.amM,Ad.Z8,null)
D.fRK=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0a=new A.D("New Project",null,D.fRK,null,null,null,null,null,null,null,null,null)
D.doB=w([D.at0,B.aa,D.h0a],x.p)
D.fsi=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.doB,null)
D.eFz=new A.C(B.hk,D.fsi,null)
D.h2J=new A.D("Choose your header",null,A4.vS,null,null,null,null,null,null,null,null,null)
D.eFW=new A.C(B.ih,D.h2J,null)
D.bgM=new A.fm(2.2,null,null,null,null,B.cW,null,null,null,null)
D.fxZ=new A.a6(22,22,D.bgM,null)
D.beV=new A.cw(B.A,null,null,D.fxZ,null)
D.eG0=new A.C(E.amK,D.beV,null)
D.bFQ=new A.R(14,2,14,6)
D.hgb=new A.D("The top of your book. Tap a design to see it.",null,X.rt,null,null,null,null,null,null,null,null,null)
D.eG1=new A.C(D.bFQ,D.hgb,null)
D.h1R=new A.D("\ud83c\udfc6 A new record!",null,B.h9,null,null,null,null,null,null,null,null,null)
D.eG3=new A.C(B.kR,D.h1R,null)
D.eHE=new A.j4(1,0.9098039215686274,0.9607843137254902,0.9137254901960784)
D.eHI=new A.j4(1,0.8784313725490196,0.8784313725490196,0.8784313725490196)
D.aOI=new A.j4(1,0.9607843137254902,0.48627450980392156,0)
D.Kj=new A.j4(1,0.8274509803921568,0.1843137254901961,0.1843137254901961)
D.AI=new A.j4(1,0.1803921568627451,0.49019607843137253,0.19607843137254902)
D.eHO=new A.j4(1,0.12941176470588237,0.12941176470588237,0.12941176470588237)
D.hPZ=new C.bkc(null)
D.bAM=new A.mX(D.hPZ,null,B.aw,null,null)
D.aSn=new A.cS(0,0,0,0,null,null,D.bAM,null)
D.fY2=new A.D("\ud83c\udfc5",null,B.ac3,null,null,null,null,null,null,null,null,null)
D.eMb=new A.cS(null,0,-34,null,null,null,D.fY2,null)
D.eUJ=new A.y("E","Sit by the fire again")
D.f_x=new A.y("C","Good Learner")
D.f3a=new A.y("D","Still Growing")
D.f85=new A.y(-42,42)
D.f9w=new A.y("B","Faithful Listener")
D.fbP=new A.y("A","Keeper of the Family")
D.ff7=new A.aY(-17,0.7,0)
D.ffI=new A.aY(-8,0.95,1.3)
D.fgQ=new A.aY(18,0.65,5.2)
D.fgS=new A.aY(0,1.15,2.6)
D.fhb=new A.aY(9,0.9,3.9)
D.fj9=new A.aX([0,0,1,1])
D.aTY=new A.a1(0,0,520,160)
D.fpi=new A.a1(10,612,440,618)
D.fpj=new A.a1(10,612,440,628)
D.fpm=new A.a1(14,-64,34,-12)
D.fpp=new A.a1(300,336,350,348)
D.aaF=new A.a1(30,96,420,346)
D.fpq=new A.a1(30,-9,46,1)
D.fpr=new A.a1(4,2,11,14)
D.fpt=new A.a1(-8,-12.5,8,-7)
D.fpu=new A.a1(-16.5,-21,16.5,1)
D.fpv=new A.a1(60,342,88,348)
D.Vy=new A.a1(66,-66,94,-36)
D.fpw=new A.a1(6,8,10,14)
D.fpz=new A.a1(95,343,115,348)
D.fpA=new A.a1(-6.5,-74,6.5,-58)
D.fpI=new A.a1(-100,-74,100,-12)
D.fpJ=new A.a1(-10,8,-6,14)
D.fpK=new A.a1(-11,2,-4,14)
D.fpL=new A.a1(-11,-70,11,-56)
D.fpS=new A.a1(-13,-24,13,-4)
D.fpZ=new A.a1(-15,-21,15,0)
D.fq1=new A.a1(-16,-21,16,1)
D.fq2=new A.a1(-16,-21,16,2)
D.fq5=new A.a1(-16,-26,16,-6)
D.fqc=new A.a1(-230,-26,230,26)
D.fqB=new A.a1(-38,-26,12,-6)
D.fqE=new A.a1(-3,-70,3,-63)
D.fqF=new A.a1(-44,-22,44,0)
D.fqH=new A.a1(-46,-9,-30,1)
D.aU1=new A.a1(-80,-190,80,20)
D.fqO=new A.a1(-8,-26,40,-6)
D.fqP=new A.a1(-98,-80,92,-75)
D.fqQ=new A.a1(-9,-15,9,-9)
D.hfJ=new A.D("Let the AI write it from your tree",null,B.kd,null,B.K,null,null,null,null,null,null,null)
D.bO8=new A.cZ(1,B.cc,D.hfJ,null)
D.dg2=w([E.QW,B.aa,D.bO8],x.p)
D.frU=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dg2,null)
D.fXG=new A.D("Save member",null,B.cl,null,null,null,null,null,null,null,null,null)
D.dxp=w([D.atR,B.aa,D.fXG],x.p)
D.fs4=new A.c1(B.aK,B.bb,B.j,B.m,null,B.p,null,0,D.dxp,null)
D.c__=new A.ae(B.jB,14,B.b5,null,null,null)
D.fLr=new A.I(!0,B.b5,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0B=new A.D("Cashier",null,D.fLr,null,null,null,null,null,null,null,null,null)
D.dp7=w([D.c__,B.b9,D.h0B],x.p)
D.fs8=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dp7,null)
D.fXH=new A.D("Transfer & settings",null,B.dm,null,null,null,null,null,null,null,null,null)
D.bLR=new A.bz(1,B.b8,D.fXH,null)
D.d6k=w([D.atr,B.ar,D.bLR],x.p)
D.fs9=new A.c1(B.aK,B.e,B.j,B.m,null,B.p,null,0,D.d6k,null)
D.fwH=new A.au(16,40)
D.fwM=new A.au(22,64)
D.fwS=new A.au(280,88)
D.fxE=new A.a6(30,null,null,null)
D.bgB=new A.fm(2.5,null,null,null,null,B.b3,null,null,null,null)
D.fy1=new A.a6(22,22,D.bgB,null)
D.fWN=new A.D("The teacher is writing\u2026",null,B.B3,null,null,null,null,null,null,null,null,null)
D.bg0=new A.cw(B.A,null,null,D.fWN,null)
D.hJO=new A.b8("w",x.W)
D.fy4=new A.a6(null,56,D.bg0,D.hJO)
D.fyR=new A.iq(5,8,8,1,null)
D.fyZ=new A.iq(2,12,12,1.05,null)
D.h0g=new A.D("Please enter a family tree name.",null,null,null,null,null,null,null,null,null,null,null)
D.fzI=new A.b3(D.h0g,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h0w=new A.D("Your shelf is full: six books is the most. Remove one to write another.",null,null,null,null,null,null,null,null,null,null,null)
D.aWl=new A.b3(D.h0w,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h8B=new A.D("Could not save project on this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fAb=new A.b3(D.h8B,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hj5=new A.D("All projects cleared",null,null,null,null,null,null,null,null,null,null,null)
D.fAg=new A.b3(D.hj5,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2H=new A.D("Syncing family trees with the database\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.fAo=new A.b3(D.h2H,null,null,null,null,null,null,null,null,null,null,null,null,B.fN,!1,null,null,null,B.t,null)
D.hgm=new A.D("Your new book is on the shelf.",null,null,null,null,null,null,null,null,null,null,null)
D.aWq=new A.b3(D.hgm,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2F=new A.D("Give the game a name and write at least 2 complete questions (a question, two or more answers, and the right one chosen).",null,null,null,null,null,null,null,null,null,null,null)
D.fAO=new A.b3(D.h2F,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fYh=new A.D("Choose male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fAQ=new A.b3(D.fYh,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h6f=new A.D("You can make two games at most. Delete one to make another.",null,null,null,null,null,null,null,null,null,null,null)
D.fAW=new A.b3(D.h6f,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hjO=new A.D("Saved to QR Code Generator \u2192 Saved (NGMY Family Tree).",null,null,null,null,null,null,null,null,null,null,null)
D.fBC=new A.b3(D.hjO,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.heJ=new A.D("Project saved, but the photo could not be stored. Try choosing the photo again.",null,null,null,null,null,null,null,null,null,null,null)
D.fC_=new A.b3(D.heJ,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hj9=new A.D("Choose whether this person is male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fC2=new A.b3(D.hj9,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hab=new A.D("Could not save imported project to this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fC4=new A.b3(D.hab,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4y=new A.D("Please enter a project name.",null,null,null,null,null,null,null,null,null,null,null)
D.fC5=new A.b3(D.h4y,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4z=new A.D("Could not read that project QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fD5=new A.b3(D.h4z,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h0i=new A.D("Enter a name and an amount greater than 0.",null,null,null,null,null,null,null,null,null,null,null)
D.fDm=new A.b3(D.h0i,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2k=new A.D("Could not open that file.",null,null,null,null,null,null,null,null,null,null,null)
D.fDG=new A.b3(D.h2k,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h9F=new A.D("Enter a name.",null,null,null,null,null,null,null,null,null,null,null)
D.fDX=new A.b3(D.h9F,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5k=new A.D("Enter an amount greater than zero.",null,null,null,null,null,null,null,null,null,null,null)
D.fDY=new A.b3(D.h5k,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fQv=new A.I(!0,B.bG,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFw=new A.f_("\u2665",null,null,B.d5,null,null,null,null,null,null,D.fQv)
D.fNI=new A.I(!0,B.aQ,null,null,null,null,28,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFJ=new A.f_("Today: how well do you know the family?",null,null,B.d5,null,null,null,null,null,null,D.fNI)
D.fFY=new A.I(!0,B.qq,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fH4=new A.I(!0,D.kL,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHr=new A.I(!0,D.kL,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHv=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHD=new A.I(!0,D.fA,null,null,null,null,15,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHN=new A.I(!0,D.fA,null,null,null,null,13,B.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI7=new A.th(!0,B.tL,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIl=new A.I(!0,B.cU,null,null,null,null,10.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIp=new A.I(!0,D.kL,null,null,null,null,18,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIq=new A.I(!0,B.cU,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIv=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIy=new A.I(!0,B.cU,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ6=new A.I(!0,B.b5,null,null,null,null,26,B.u,null,-0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ7=new A.I(!0,B.ae,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ9=new A.I(!0,B.aQ,null,null,null,null,15.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJz=new A.I(!0,B.c,null,null,null,null,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXE=new A.I(!0,B.aR,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXF=new A.I(!0,D.lz,null,null,null,null,12.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fK_=new A.I(!0,B.cU,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ac7=new A.th(!0,B.V5,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.Wt=new A.I(!0,B.cU,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fK8=new A.I(!0,B.a_,null,null,null,null,12.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKd=new A.I(!0,D.fA,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKF=new A.I(!0,B.c,null,null,null,null,20,B.u,null,0.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLK=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXP=new A.I(!0,D.fA,null,null,null,null,14.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM3=new A.I(!0,B.ae,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMf=new A.I(!0,D.fA,null,null,null,null,null,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMh=new A.I(!0,null,null,null,null,null,8,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMn=new A.I(!0,L.j0,null,null,null,null,16.5,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXT=new A.I(!0,D.fA,null,null,null,null,14.5,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNj=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNB=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fND=new A.I(!0,B.a_,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNF=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fO2=new A.I(!0,B.c,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,Aa.J6,null,null,null)
D.aY8=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOr=new A.I(!0,B.a_,null,null,null,null,17,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fON=new A.I(!0,B.iE,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPb=new A.I(!0,B.bW,null,null,null,null,8,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPg=new A.I(!0,B.bA,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPs=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPv=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPD=new A.I(!0,D.GA,null,null,null,null,40,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPO=new A.I(!0,B.b5,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQa=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQi=new A.I(!0,B.ae,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DP,null,null,null)
D.fQF=new A.I(!0,B.cU,null,null,null,null,130,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQN=new A.I(!0,B.cW,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQZ=new A.I(!0,D.lA,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYw=new A.I(!0,D.fA,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.LA=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYy=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DP,null,null,null)
D.fRh=new A.I(!0,B.bW,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRl=new A.I(!0,G.np,null,null,null,null,84,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRI=new A.I(!0,B.b5,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRZ=new A.I(!0,D.fA,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSl=new A.I(!0,B.c,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSK=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTf=new A.I(!0,D.fA,null,null,null,null,18,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTk=new A.I(!0,B.ao,null,null,null,null,11.5,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTu=new A.I(!0,B.c,null,null,null,null,28,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acB=new A.I(!0,B.ao,null,null,null,null,12,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acF=new A.I(!0,D.lz,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVa=new A.I(!0,B.c,null,null,null,null,8.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVt=new A.I(!0,B.aQ,null,null,null,null,27,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVz=new A.I(!0,L.j0,null,null,null,null,23,B.u,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVF=new A.I(!0,L.j0,null,null,null,null,21,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fW6=new A.D("Time:",null,B.hV,null,null,null,null,null,null,null,null,null)
D.fWs=new A.D("\ud83c\udfae",null,I.acq,null,null,null,null,null,null,null,null,null)
D.fWt=new A.D("Themes",null,B.rs,null,null,null,null,null,null,null,null,null)
D.fWV=new A.D("\ud83c\udfb2",null,B.xU,null,null,null,null,null,null,null,null,null)
D.fWZ=new A.D("Delete this game?",null,B.kd,null,null,null,null,null,null,null,null,null)
D.fX5=new A.D("Add Item",null,B.cl,null,null,null,null,null,null,null,null,null)
D.fLZ=new A.I(!0,B.a_,null,null,null,null,22,B.F,null,-0.3,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXv=new A.D("Debt receipt",null,D.fLZ,null,B.K,null,null,null,null,null,null,null)
D.aYL=new A.I(!0,B.ao,null,null,null,null,11,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXO=new A.D("Person who owes",null,D.aYL,null,null,null,null,null,null,null,null,null)
D.fYL=new A.D("Notes",null,B.acf,null,null,null,null,null,null,null,null,null)
D.fZe=new A.D("New Tree",null,null,null,null,null,null,null,null,null,null,null)
D.fKW=new A.I(!0,B.c,null,null,null,null,11,B.F,null,0.25,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZg=new A.D("Share",null,D.fKW,null,null,null,null,null,null,null,null,null)
D.h_c=new A.D("Move your family trees",null,K.acy,null,null,null,null,null,null,null,null,null)
D.h_R=new A.D("Save invites",null,null,null,null,null,null,null,null,null,null,null)
D.h0v=new A.D("The cover design",null,null,null,null,null,null,null,null,null,null,null)
D.h0U=new A.D("SAVE",null,D.LA,null,null,null,null,null,null,null,null,null)
D.h1w=new A.D("The round button is the right answer.",null,X.xR,null,null,null,null,null,null,null,null,null)
D.h1Q=new A.D("Remove this book?",null,B.h9,null,null,null,null,null,null,null,null,null)
D.fRF=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DP,null,null,null)
D.h2p=new A.D("Fireside Stories",null,D.fRF,null,null,null,null,null,null,null,null,null)
D.aZ9=new A.D("Download",null,B.cl,null,null,null,null,null,null,null,null,null)
D.h33=new A.D("What should the AI do?",null,B.dm,null,null,null,null,null,null,null,null,null)
D.fKy=new A.I(!0,D.lz,null,null,null,null,13,B.u,null,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3i=new A.D("REPORT CARD",null,D.fKy,null,null,null,null,null,null,null,null,null)
D.h44=new A.D("Calabash Catch",null,B.acx,null,null,null,null,null,null,null,null,null)
D.h4u=new A.D("Take photo",null,null,null,null,null,null,null,null,null,null,null)
D.h4T=new A.D("\ud83c\udfe1",null,B.F7,null,null,null,null,null,null,null,null,null)
D.h5y=new A.D("Ribbon bookmark",null,B.jM,null,null,null,null,null,null,null,null,null)
D.fTe=new A.I(!0,B.b5,null,null,null,null,15,B.u,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h6_=new A.D("NGMY.ORG",null,D.fTe,null,B.K,null,null,null,null,null,null,null)
D.h7d=new A.D("Scan family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.fPw=new A.I(!0,B.c,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7W=new A.D("Hold steady \u2014 worksheet QR scans instantly when in frame.",null,D.fPw,null,B.K,null,null,null,null,null,null,null)
D.h93=new A.D("Delete",null,B.Wn,null,null,null,null,null,null,null,null,null)
D.h94=new A.D("Scan project QR",null,null,null,null,null,null,null,null,null,null,null)
D.h9c=new A.D("Thumbnail",null,B.rs,null,null,null,null,null,null,null,null,null)
D.h9K=new A.D("Save the cover",null,B.d2,null,null,null,null,null,null,null,null,null)
D.h9P=new A.D("A question appears, and gourds with the answers fall from the baobab. Slide the basket and catch the RIGHT one. Three lives.",null,B.Ba,null,B.K,null,null,null,null,null,null,null)
D.hac=new A.D("Your photos",null,B.rs,null,null,null,null,null,null,null,null,null)
D.hat=new A.D("Create Project",null,B.cl,null,null,null,null,null,null,null,null,null)
D.haP=new A.D("\u2b50 stars",null,Aw.Lt,null,null,null,null,null,null,null,null,null)
D.hb2=new A.D("Design your cover",null,A4.vS,null,null,null,null,null,null,null,null,null)
D.hb7=new A.D("Gallery",null,null,null,null,null,null,null,null,null,null,null)
D.hba=new A.D("PICTURE",null,N.vY,null,null,null,null,null,null,null,null,null)
D.hbc=new A.D("\ud83c\udfaf",null,D.WP,null,null,null,null,null,null,null,null,null)
D.hby=new A.D("Paid",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hbA=new A.D("You can undo it right after.",null,X.xR,null,null,null,null,null,null,null,null,null)
D.hc6=new A.D("Print",null,B.vV,null,null,null,null,null,null,null,null,null)
D.hcu=new A.D("Amount owed",null,D.aYL,null,null,null,null,null,null,null,null,null)
D.hcK=new A.D("Got it",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hdi=new A.D("The whole book",null,null,null,null,null,null,null,null,null,null,null)
D.hdl=new A.D("Add to budget",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hdK=new A.D("Debtor signature",null,B.acf,null,null,null,null,null,null,null,null,null)
D.hdX=new A.D("Change icon",null,B.ace,null,null,null,null,null,null,null,null,null)
D.heK=new A.D("MADE BY THE SYSTEM, FROM YOUR TREE",null,W.tZ,null,null,null,null,null,null,null,null,null)
D.hf9=new A.D("Family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hff=new A.D("Write a Kahoot-style game for your family. Everyone who opens this tree can play it. You can make 2 games at most.",null,B.WN,null,null,null,null,null,null,null,null,null)
D.hfA=new A.D("Download",null,B.vV,null,null,null,null,null,null,null,null,null)
D.hfB=new A.D("The person who planted this tree has not made a game yet.",null,Ar.xT,null,null,null,null,null,null,null,null,null)
D.hfF=new A.D("Change",null,B.rs,null,null,null,null,null,null,null,null,null)
D.hgs=new A.D("Clear all",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hgw=new A.D("WHAT SHOULD IT CHANGE?",null,N.vY,null,null,null,null,null,null,null,null,null)
D.hh3=new A.D("COLOUR",null,N.vY,null,null,null,null,null,null,null,null,null)
D.hhh=new A.D("Do it",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hhl=new A.D("Create Tree",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hhw=new A.D("Give me another clue",null,D.LA,null,null,null,null,null,null,null,null,null)
D.hio=new A.D("Create Family Tree",null,B.fc,null,null,null,null,null,null,null,null,null)
D.hiy=new A.D("THE TEACHER EXPLAINS THESE",null,W.tZ,null,null,null,null,null,null,null,null,null)
D.fFX=new A.I(!0,E.kk,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiE=new A.D("Write the first page myself",null,D.fFX,null,null,null,null,null,null,null,null,null)
D.hjc=new A.D("Use this header",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hjj=new A.D("Create Project",null,E.aYq,null,null,null,null,null,null,null,null,null)
D.hII=new A.b8("family-member-listen",x.W)
D.hLj=new C.adc(1,"header")
D.adH=new C.adc(2,"projects")
D.hLk=new C.adc(3,"cashier")
D.adI=new C.adc(4,"familyTree")
D.i_L=new C.cHq(0,"start")
D.i_M=new C.cHr(0,"start")
D.hLx=new C.a_b(null)
D.hMz=new C.a_L(null)
D.dLT=new A.bl(B.i4,[],A.as("bl<m,GU>"))
D.drt=w([],x.dE)
D.dru=w([],x.M)
D.hNc=new C.bho(D.dLT,D.drt,D.dru,0,0,null,null)
D.b2F=new C.a0B(0,"intro")
D.b2G=new C.a0B(1,"countdown")
D.adU=new C.a0B(2,"ask")
D.XL=new C.a0B(3,"reveal")
D.b2H=new C.a0B(4,"end")
D.hQ0=new C.tq(F.GJ,D.lA,B.cU,F.m1,5,!1,!1,!1,0,null)
D.hQ2=new C.tq(F.GJ,B.eG,B.cU,B.bN,2,!0,!0,!1,2,B.cU)
D.hQ4=new C.tq(B.qD,B.cW,B.cU,F.m1,2,!0,!1,!1,2,B.av)
D.hQ5=new C.tq(F.GJ,B.dY,B.cU,F.m1,5,!1,!1,!1,1,null)
D.hQ8=new C.tq(F.a0b,D.ak7,B.cU,F.m1,4,!0,!1,!0,0,null)
D.b2K=new C.tq(F.a0b,B.e2,B.cU,F.m1,3,!0,!1,!0,2,null)
D.b2L=new C.tq(F.t2,D.lA,B.c,F.m1,0,!1,!1,!0,0,null)
D.b2M=new C.tq(B.qD,B.ax,B.cU,B.bN,2,!0,!0,!1,2,B.e2)
D.b2N=new C.tq(B.qD,G.np,B.ie,F.m1,5,!1,!1,!0,3,null)
D.hQc=new C.tq(B.qD,B.e2,B.cU,F.m1,0,!0,!1,!1,0,B.ax)
D.b2O=new C.tq(F.GJ,B.eG,B.cU,B.bN,1,!1,!0,!1,1,null)
D.b2P=new C.tq(F.Gh,B.av,B.ax,F.m1,4,!0,!1,!0,2,null)
D.hQe=new C.tq(F.t2,B.av,B.eG,F.m1,3,!0,!1,!1,0,null)
D.hQg=new C.tq(B.qD,B.dY,B.cU,B.bN,1,!1,!0,!1,1,null)
D.hQh=new C.tq(F.Gh,D.aj9,B.c,F.m1,5,!1,!1,!0,0,null)
D.hQW=new C.a19(null)
D.i_U=new C.agA(0,"still")
D.Y7=new C.agA(1,"walk")
D.b3B=new C.agA(2,"pound")
D.b3C=new C.agA(3,"drum")
D.hWj=new C.a2r(0,"greet")
D.b3D=new C.a2r(1,"teach")
D.aed=new C.a2r(2,"ask")
D.hWk=new C.a2r(3,"feedback")
D.b3E=new C.a2r(4,"end")
D.Yf=new C.a2K(0,"intro")
D.Yg=new C.a2K(1,"asking")
D.Br=new C.a2K(2,"reacting")
D.aen=new C.a2K(3,"driving")
D.aeo=new C.a2K(4,"arrived")
D.aew=new C.aMb(0,"projects")
D.b43=new C.aMb(1,"cashier")
D.hYp=new C.aMb(2,"familyTree")})()};
(a=>{a["+8ZWe17cgDGVZs3Vhj8mu3dILB8="]=a.current})($__dart_deferred_initializers__);