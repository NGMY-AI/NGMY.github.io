((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Af,Q,A0,Ag,R,A1,U,Ah,Ai,Aj,M,Ak,L,A2,V,H,E,A3,Al,W,Am,X,An,Ao,Ap,Aq,S,A4,Ar,N,A5,A6,A7,A8,Y,Z,As,At,A9,Aa,Au,G,Ab,Ac,Av,Aw,Ax,O,Ay,Az,P,F,AA,K,Ad,I,AB,A_,Ae,T,AC,C={
bGv(b2,b3,b4){var w=0,v=A.j(x.cz),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bGv=A.e(function(b5,b6){if(b5===1)return A.f(b6,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uF(null,""),$async$bGv)
case 3:b1=b6
if(B.a.i(b1).length===0)throw A.V(y.z)
t=A.ne(b1)
s=A.c7(b3.length,null,!1,x.h5)
r=x.f,q=x.N,p=x.z,o=x.j,n=x.gE,m="Translate these book pages into "+b4+". Translate the MEANING, not the words: write what a native speaker would naturally say, never a literal copy of the other language (many phrases, like \"family tree\", have no word-for-word twin and would not be understood). Keep the warm tone, every person's name and every place name exactly as written, and keep the paragraph breaks (a blank line between paragraphs). Do not add or remove any fact. If the source is flowery or exaggerated, say it plainly and warmly. Write people's names with normal capitals (Ikungu Ele), not in ALL CAPITALS. Write natural, correct "+b4+".",l=null,k=0
case 4:if(!(j=b3.length,k<j)){w=6
break}i=k+3
h=B.d.dm(b3,k,Math.min(i,j))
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
return A.b(A.qR(t,a1,B.hR,"book",E.H1),$async$bGv)
case 10:a4=b6
l=a4.a
a5=a4.b
if(a5==null){w=9
break}a6=H.RR(a5)
if(a6!=null&&o.b(a6.h(0,"pages"))&&J.aa(o.a(a6.h(0,"pages")))>=h.length)a2=o.a(a6.h(0,"pages"))
case 9:++a3
w=7
break
case 8:if(a2==null)throw A.V(l!=null&&A.HA(l)?y.k:y.y)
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
r.push(q==null?b3[a7]:q)}if(B.a.q(b4,"Swahili")){u=H.a4m(r,b2)
w=1
break}b2.$2("Done",1)
u=r
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGv,v)},
aiC(b7,b8,b9,c0,c1,c2,c3){var w=0,v=A.j(x.bV),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$aiC=A.e(function(c4,c5){if(c4===1)return A.f(c5,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uF(null,""),$async$aiC)
case 3:b6=c5
if(B.a.i(b6).length===0)throw A.V(y.z)
t=A.ne(b6)
s=x.S
r=A.cF(c1,0,A.ds(4,"count",s),A.U(c1).c)
q=H.a44(new A.O(r,new C.fQv(),r.$ti.k("O<ak.E,m>")).aK(0," "))
r=q==="sw"
if(!r){p=A.ag("swahili|kiswahili",!1,!1,!1,!1)
o=p.b.test(b8)}else o=!0
if(r)r="The book is written in Swahili: keep it in Swahili unless they ask for another language."
else r=q==="en"?"The book is written in English: keep it in English unless they ask for another language.":"Keep the language the book is already written in unless they ask for another."
n=r+(o?y.q:"")
m=new C.fQu(t)
w=c2==="cover"?4:5
break
case 4:b9.$2("Designing the cover\u2026",0.3)
w=6
return A.b(m.$1('You design the cover of a family book. The person asked: """'+b8+'"""\nCurrent cover settings: '+B.S.au(b7,null)+"\nAllowed values: style one of "+B.d.aK(c3,", ")+"; emblem a number 0 to 11 (0 family tree, 1 heart, 2 home, 3 star, 4 people, 5 flower, 6 open book, 7 castle, 8 church, 9 paw, 10 leaf, 11 trophy); titleSize 18 to 36; position top, middle or bottom; frame double, single, corners or none; texture leather, linen, plain, stars or rays; foil gold, silver, rose, white, copper or black; ribbon true or false.\nAlso allowed: title and subtitle (the words on the cover) and author (a name line). Change ONLY what they asked for; leave the other settings out.\n"+n+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","cover":{...only the settings you change...}}\n'),$async$aiC)
case 6:l=c5
k=H.RR(l==null?"":l)
if(k==null)throw A.V("The AI could not design the cover just now. Nothing was changed.")
s=k.h(0,"message")
s=A.v(s==null?"I updated the cover.":s)
r=x.f
u=new C.aqj(s,D.dLT,r.b(k.h(0,"cover"))?A.a4(r.a(k.h(0,"cover")),x.N,x.z):null)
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
a4=B.d.dm(j,a1,Math.min(a3,a2))
a2=r?"Changing the page\u2026":"Checking pages "+(a1+1)+" to "+(a1+a4.length)+" of "+j.length+"\u2026"
b9.$2(a2,a1/j.length)
a2=A.a([],e)
for(a5=a4.length,a6=0;a6<a4.length;a4.length===a5||(0,A.H)(a4),++a6){i=a4[a6]
a7=c1[i]
a2.push(A.J(["index",i,"title",a7.a,"body",a7.b],p,g))}w=10
return A.b(m.$1(f+B.S.au(a2,null)+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","pages":[{"index":0,"title":"...","body":"..."}]}\nInclude ONLY the pages you changed, each with its full new text. If nothing needs changing in these pages, use "pages":[].\n'),$async$aiC)
case 10:l=c5
k=l==null?null:H.RR(l)
if(k==null)throw A.V(y.A)
if(a0.length===0){a2=k.h(0,"message")
a2=B.a.i(A.v(a2==null?"":a2)).length!==0}else a2=!1
if(a2)a0=B.a.i(A.v(k.h(0,"message")))
a8=k.h(0,"pages")
if(s.b(a8))for(a2=J.cJ(a8,d),a5=J.aJ(a2.a),a2=a2.$ti,a7=new A.jt(a5,a2.k("jt<1>")),a2=a2.c;a7.A();){a9=a2.a(a5.gN(a5))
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
p=A.ct(new A.ba(h,s),new C.fQw(),s.k("K.E"),p)
p=H.a44(A.pZ(p,3,A.a0(p).k("K.E")).aK(0," "))==="sw"
s=p}else s=!1
w=s?11:12
break
case 11:s=h.$ti.k("cx<1>")
b4=A.A(new A.cx(h,s),s.k("K.E"))
s=A.a([],x.L)
for(r=b4.length,a6=0;a6<b4.length;b4.length===r||(0,A.H)(b4),++a6){p=h.h(0,b4[a6])
p.toString
s.push(p)}w=13
return A.b(H.a4m(s,b9),$async$aiC)
case 13:b5=c5
for(s=J.a2(b5),i=0;i<b4.length;++i)h.n(0,b4[i],s.h(b5,i))
case 12:b9.$2("Done",1)
if(a0.length===0){s=h.a
if(s===0)s="I looked, and nothing needed changing."
else{r=s===1?"page":"pages"
r="Done. I updated "+s+" "+r+"."
s=r}}else s=a0
u=new C.aqj(s,h,null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$aiC,v)},
hJk(d,e,f){return A.cp(null,B.w.j(0.65),!1,null,new C.h_V(e,f),d,null,!0,!0,x.g2)},
aqj:function aqj(d,e,f){this.a=d
this.b=e
this.c=f},
fQv:function fQv(){},
fQu:function fQu(d){this.a=d},
fQw:function fQw(){},
h_V:function h_V(d,e){this.a=d
this.b=e},
bEi(b1){var w=0,v=A.j(x.aD),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$bEi=A.e(function(b2,b3){if(b2===1)return A.f(b3,v)
for(;;)switch(w){case 0:if(!B.d.aS(b1,new C.fCL())){u=null
w=1
break}t=B.d.cD(b1,new C.fCM())
s=$.T()
r=new A.px(new A.p6())
q=A.wa(r,D.aTY)
p=A.L()
p.r=B.c.gp(0)
q.aG(D.aTY,p)
o=A.L()
o.r=B.a_.gp(0)
o.c=3.6
o.b=B.ab
o.d=B.bF
o.e=B.dL
n=new C.fCR(t)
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
return A.b(r.nD().w1(520,160),$async$bEi)
case 4:w=3
return A.b(b3.hu(B.h5),$async$bEi)
case 3:b0=b3
u=b0==null?null:J.eO(B.dH.gaT(b0))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bEi,v)},
fO_(d){return C.ioy(d)},
ioy(d){var w=0,v=A.j(x.bW),u,t,s,r,q,p,o,n
var $async$fO_=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=d.bk2()
n=d.x!=null&&d.An(null).length===0
if(d.x!=null)t=n?D.AI:D.Kg
else t=d.gV8()?D.Kg:D.aOJ
w=3
return A.b(C.bEi(d.ax),$async$fO_)
case 3:s=f
p.a=null
if(s!=null)p.a=A.ap1(s)
r=A.a66(null,"NGMY Cashier","Payment receipt \u2014 "+d.b)
p.b=p.c=null
q=d.x
if(q==null){p.c="Not paid yet"
p.b=D.aOJ}else{p.c=C.xp(q,!0)
p.b=n?D.AI:D.Kg}r.a4R(A.haq(new C.fO1(p,d,new C.fO2(),t,n,o),null,D.bJd,B.vF))
u=r.jA(0)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fO_,v)},
fVl(d){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$fVl=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(C.fO_(d),$async$fVl)
case 3:t=f
s=B.a.i(d.b)
r=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
q=A.aF(s,r,"_")
if(q.length>40)q=B.a.aw(q,0,40)
u=Aq.Hz(t,"ngmy_cashier_receipt_"+(q.length===0?d.a:q)+".pdf",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fVl,v)},
fCL:function fCL(){},
fCM:function fCM(){},
fCR:function fCR(d){this.a=d},
fO2:function fO2(){},
fO1:function fO1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fO0:function fO0(){},
h0o(d,e){var w=0,v=A.j(x.H)
var $async$h0o=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,B.w.j(0.55),!0,null,new C.h0s(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h0o)
case 2:return A.h(null,v)}})
return A.i($async$h0o,v)},
bGW(d,e,f,g){return C.iwP(d,e,f,g)},
iwP(d,e,f,g){var w=0,v=A.j(x.H),u,t,s,r
var $async$bGW=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:r=null
try{t=B.a.q(e,",")?B.d.gak(e.split(",")):e
r=B.cN.aM(t)}catch(q){r=null}if(r==null||r.length===0){d.L(x.q).f.T(D.fDD)
w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.h0k(g,r,f),d,null,!0,!0,x.H),$async$bGW)
case 3:case 1:return A.h(u,v)}})
return A.i($async$bGW,v)},
h0t(d,e){var w=0,v=A.j(x.H)
var $async$h0t=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,null,!0,null,new C.h0w(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h0t)
case 2:return A.h(null,v)}})
return A.i($async$h0t,v)},
b0q:function b0q(d,e){this.c=d
this.a=e},
c9h:function c9h(){},
bdy:function bdy(d,e){this.b=d
this.a=e},
h0s:function h0s(d,e){this.a=d
this.b=e},
h0p:function h0p(d){this.a=d},
h0q:function h0q(d,e,f){this.a=d
this.b=e
this.c=f},
h0r:function h0r(d,e){this.a=d
this.b=e},
h0k:function h0k(d,e,f){this.a=d
this.b=e
this.c=f},
h0i:function h0i(d){this.a=d},
h0j:function h0j(d,e,f){this.a=d
this.b=e
this.c=f},
h0w:function h0w(d,e){this.a=d
this.b=e},
h0u:function h0u(d){this.a=d},
h0v:function h0v(d,e,f){this.a=d
this.b=e
this.c=f},
fHM(d,e){var w=0,v=A.j(x.y),u,t
var $async$fHM=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3P(d),$async$fHM)
case 3:t=g
J.mS(t,new C.fHN(e))
u=A.ajg(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fHM,v)},
fHN:function fHN(d){this.a=d},
aqw:function aqw(d,e,f){this.c=d
this.d=e
this.a=f},
aF9:function aF9(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dPE:function dPE(d,e){this.a=d
this.b=e},
dPp:function dPp(d,e){this.a=d
this.b=e},
dPs:function dPs(d,e,f){this.a=d
this.b=e
this.c=f},
dPr:function dPr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dPq:function dPq(d,e){this.a=d
this.b=e},
dPt:function dPt(d,e){this.a=d
this.b=e},
dPn:function dPn(){},
dPo:function dPo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dPm:function dPm(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dP7:function dP7(d){this.a=d},
dP8:function dP8(d,e,f){this.a=d
this.b=e
this.c=f},
dP9:function dP9(d,e){this.a=d
this.b=e},
dP6:function dP6(d){this.a=d},
dPe:function dPe(d,e){this.a=d
this.b=e},
dP5:function dP5(d){this.a=d},
dPf:function dPf(d,e,f){this.a=d
this.b=e
this.c=f},
dPg:function dPg(d,e,f){this.a=d
this.b=e
this.c=f},
dP4:function dP4(d,e){this.a=d
this.b=e},
dPh:function dPh(d,e,f){this.a=d
this.b=e
this.c=f},
dP3:function dP3(d,e){this.a=d
this.b=e},
dPi:function dPi(d,e){this.a=d
this.b=e},
dP2:function dP2(d){this.a=d},
dPj:function dPj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dP0:function dP0(){},
dOV:function dOV(d){this.a=d},
dOW:function dOW(d){this.a=d},
dP1:function dP1(d,e){this.a=d
this.b=e},
dPk:function dPk(d,e){this.a=d
this.b=e},
dP_:function dP_(d){this.a=d},
dPl:function dPl(d){this.a=d},
dOZ:function dOZ(){},
dPa:function dPa(d,e){this.a=d
this.b=e},
dOY:function dOY(d){this.a=d},
dPb:function dPb(d,e,f){this.a=d
this.b=e
this.c=f},
dOX:function dOX(d,e){this.a=d
this.b=e},
dOU:function dOU(d,e){this.a=d
this.b=e},
dPc:function dPc(d){this.a=d},
dPd:function dPd(d,e,f){this.a=d
this.b=e
this.c=f},
dPH:function dPH(){},
dPI:function dPI(d,e){this.a=d
this.b=e},
dPF:function dPF(d){this.a=d},
dPG:function dPG(d){this.a=d},
dPB:function dPB(d,e){this.a=d
this.b=e},
dPC:function dPC(d){this.a=d},
dPu:function dPu(d,e,f){this.a=d
this.b=e
this.c=f},
dPv:function dPv(d,e,f){this.a=d
this.b=e
this.c=f},
dPw:function dPw(d,e,f){this.a=d
this.b=e
this.c=f},
dPx:function dPx(d,e,f){this.a=d
this.b=e
this.c=f},
dPy:function dPy(d,e,f){this.a=d
this.b=e
this.c=f},
dPz:function dPz(d,e,f){this.a=d
this.b=e
this.c=f},
dPA:function dPA(d,e,f){this.a=d
this.b=e
this.c=f},
dPJ:function dPJ(){},
dPK:function dPK(){},
dPL:function dPL(){},
dPM:function dPM(d){this.a=d},
dPD:function dPD(d,e){this.a=d
this.b=e},
hF5(d){return B.d.dw(D.a5B,new C.fIx(d),new C.fIy())},
uW:function uW(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
fIx:function fIx(d){this.a=d},
fIy:function fIy(){},
amD:function amD(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aX5:function aX5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Un:function Un(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhb:function bhb(){this.d=$
this.c=this.a=null},
di6:function di6(d,e){this.a=d
this.b=e},
di4:function di4(d,e){this.a=d
this.b=e},
di5:function di5(){},
di7:function di7(d,e){this.a=d
this.b=e},
how(d){var w,v,u,t=d.h(0,"id")
t=J.l(t==null?"":t)
w=d.h(0,"title")
w=J.l(w==null?"":w)
v=d.h(0,"body")
v=J.l(v==null?"":v)
u=d.h(0,"updatedAt")
u=A.bm(J.l(u==null?"":u))
return new C.nJ(t,w,v,u==null?new A.Y(Date.now(),0,!1):u)},
LY(d,e){return C.ina(d,e)},
ina(d,e){var w=0,v=A.j(x.d),u,t=2,s=[],r,q,p,o,n,m,l
var $async$LY=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.I)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$LY)
case 7:r=g
o=B.a.i(d.toLowerCase())
q=A.aZ(J.t(r.a,"ngmy_family_book_v1_"+o+"_"+e))
if(q==null||q.length===0){o=A.a([],x.I)
u=o
w=1
break}p=B.S.aN(0,q,null)
if(!x.j.b(p)){o=A.a([],x.I)
u=o
w=1
break}o=J.cJ(p,x.f)
o=A.ct(o,new C.fLs(),o.$ti.k("K.E"),x.B)
n=A.a0(o).k("X<K.E>")
o=A.A(new A.X(o,new C.fLt(),n),n.k("K.E"))
B.d.b_(o,new C.fLu())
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
return A.i($async$LY,v)},
BC(d,e,f){var w=0,v=A.j(x.H),u,t,s,r
var $async$BC=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}w=3
return A.b(A.aB(),$async$BC)
case 3:t=h
s=B.a.i(d.toLowerCase())
r=J.b9(f,new C.fZY(),x.a)
r=A.A(r,r.$ti.k("ak.E"))
w=4
return A.b(t.aE("String","ngmy_family_book_v1_"+s+"_"+e,B.S.au(r,null)),$async$BC)
case 4:case 1:return A.h(u,v)}})
return A.i($async$BC,v)},
aTd(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$aTd=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.LY(d,e),$async$aTd)
case 2:u=h
t=J.cL(u)
s=t.bp(u,new C.h7k(f))
if(s===-1)t.ci(u,0,f)
else t.n(u,s,f)
w=3
return A.b(C.BC(d,e,u),$async$aTd)
case 3:return A.h(null,v)}})
return A.i($async$aTd,v)},
bEM(d,e,f){var w=0,v=A.j(x.H),u
var $async$bEM=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.LY(d,e),$async$bEM)
case 2:u=h
J.mS(u,new C.fHE(f))
w=3
return A.b(C.BC(d,e,u),$async$bEM)
case 3:return A.h(null,v)}})
return A.i($async$bEM,v)},
bF1(d,e){return C.in9(d,e)},
in9(a2,a3){var w=0,v=A.j(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$bF1=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bF1)
case 7:r=a5
o=B.a.i(a2.toLowerCase())
q=A.aZ(J.t(r.a,"ngmy_family_book_cover_v1_"+o+"_"+a3))
if(q==null||q.length===0){u=D.Pt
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
if(D.Ea.am(0,o.h(0,"foil")))j=A.cU(o.h(0,"foil"))
else j=J.z(o.h(0,"silver"),!0)?"silver":"gold"
i=A.aT(o.h(0,"titleSize"))
if(i==null)i=null
i=B.h.D(i==null?25:i,18,36)
h=B.d.q(D.a7n,o.h(0,"position"))?A.cU(o.h(0,"position")):"middle"
g=B.d.q(D.a6F,o.h(0,"frame"))?A.cU(o.h(0,"frame")):"double"
f=B.d.q(D.a6B,o.h(0,"texture"))?A.cU(o.h(0,"texture")):"leather"
e=o.h(0,"author")
e=J.l(e==null?"":e)
d=J.z(o.h(0,"ribbon"),!1)
o=B.d.q(D.dah,o.h(0,"header"))?A.cU(o.h(0,"header")):"classic"
o=new C.Iz(n,m,l,k,j,i,h,g,f,e,!d,o)}else o=D.Pt
u=o
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
u=D.Pt
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bF1,v)},
T_(d,e,f){return C.iwl(d,e,f)},
iwl(d,e,f){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$T_=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}t=4
w=7
return A.b(A.aB(),$async$T_)
case 7:r=h
w=8
return A.b(r.aE("String","ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+e,B.S.au(f.aj(),null)),$async$T_)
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
return A.i($async$T_,v)},
Sp(d,e){return C.inb(d,e)},
inb(d,e){var w=0,v=A.j(x.dy),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$Sp=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.s)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$Sp)
case 7:r=g
q=r.nS("ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e)
if(q!=null){n=A.A(q,x.N)
u=n
w=1
break}j=J
w=8
return A.b(C.LY(d,e),$async$Sp)
case 8:if(!j.cM(g)){n=B.a.i(d.toLowerCase())
m=J.m5(r.a,"ngmy_family_book_cover_v1_"+n+"_"+e)}else m=!0
p=m
n=x.s
o=p?A.a(["main"],n):A.a([],n)
w=9
return A.b(r.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,o),$async$Sp)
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
return A.i($async$Sp,v)},
ahW(d,e){var w=0,v=A.j(x.T),u,t,s,r
var $async$ahW=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Sp(d,e),$async$ahW)
case 3:s=g
r=J.a2(s)
if(r.gI(s)>=6){u=null
w=1
break}t=r.q(s,"main")?""+1000*Date.now()+"_"+r.gI(s):"main"
r.K(s,t)
w=5
return A.b(A.aB(),$async$ahW)
case 5:w=4
return A.b(g.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$ahW)
case 4:u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ahW,v)},
a4y(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$a4y=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Sp(d,e),$async$a4y)
case 2:s=h
J.fH(s,f)
w=3
return A.b(A.aB(),$async$a4y)
case 3:u=h
w=4
return A.b(u.aE("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$a4y)
case 4:t=f==="main"?e:e+"~"+f
w=5
return A.b(u.U(0,"ngmy_family_book_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4y)
case 5:w=6
return A.b(u.U(0,"ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4y)
case 6:return A.h(null,v)}})
return A.i($async$a4y,v)},
nJ:function nJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fLs:function fLs(){},
fLt:function fLt(){},
fLu:function fLu(){},
fZY:function fZY(){},
h7k:function h7k(d){this.a=d},
fHE:function fHE(d){this.a=d},
Iz:function Iz(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bSh:function bSh(d){this.a=d},
iwE(d,e,f,g,h,i,j){return A.a8(d,!1).cf(A.ek(new C.h_z(j,i,f,e,h,g),!0,null,x.H))},
Sm(d,e,f,g,h){var w=0,v=A.j(x.y),u,t,s,r,q,p,o,n,m,l,k
var $async$Sm=A.e(function(i,j){if(i===1)return A.f(j,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Sp(h,g),$async$Sm)
case 3:k=j
if(d.e==null){u=!1
w=1
break}if(J.aa(k)>=6){d.L(x.q).f.T(D.aWl)
u=!1
w=1
break}w=4
return A.b(C.hJk(d,f,e),$async$Sm)
case 4:t=j
if(t==null||d.e==null){u=!1
w=1
break}w=5
return A.b(C.ahW(h,g),$async$Sm)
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
return A.b(C.BC(h,r,p),$async$Sm)
case 6:p=B.a.i(t.a)
w=p.length!==0?7:8
break
case 7:w=9
return A.b(C.T_(h,r,new C.Iz("leather",p,"",0,"gold",25,"middle","double","leather","",!0,"classic")),$async$Sm)
case 9:case 8:u=!0
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Sm,v)},
h_z:function h_z(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a05:function a05(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aCe:function aCe(d,e){var _=this
_.d=d
_.e=!0
_.f=$
_.r=-1
_.x=_.w=!1
_.y=e
_.Q=_.z=$
_.c=_.a=null},
diM:function diM(d){this.a=d},
diL:function diL(d,e){this.a=d
this.b=e},
diA:function diA(d,e){this.a=d
this.b=e},
dix:function dix(d,e){this.a=d
this.b=e},
di8:function di8(d){this.a=d},
di9:function di9(d,e){this.a=d
this.b=e},
diB:function diB(d){this.a=d},
dih:function dih(d){this.a=d},
dif:function dif(d){this.a=d},
dig:function dig(d){this.a=d},
dii:function dii(d){this.a=d},
diy:function diy(d){this.a=d},
diz:function diz(){},
did:function did(d){this.a=d},
die:function die(d,e){this.a=d
this.b=e},
dij:function dij(d){this.a=d},
dik:function dik(d,e){this.a=d
this.b=e},
diK:function diK(d){this.a=d},
diJ:function diJ(d,e){this.a=d
this.b=e},
diI:function diI(d){this.a=d},
diu:function diu(d){this.a=d},
dit:function dit(d){this.a=d},
div:function div(d){this.a=d},
dia:function dia(d,e){this.a=d
this.b=e},
diw:function diw(d,e){this.a=d
this.b=e},
din:function din(d){this.a=d},
dio:function dio(d){this.a=d},
dim:function dim(){},
dip:function dip(d){this.a=d},
diq:function diq(d){this.a=d},
dir:function dir(d,e){this.a=d
this.b=e},
dis:function dis(d,e,f){this.a=d
this.b=e
this.c=f},
dil:function dil(d,e){this.a=d
this.b=e},
diD:function diD(d){this.a=d},
diC:function diC(){},
diE:function diE(d){this.a=d},
diF:function diF(d){this.a=d},
diG:function diG(d){this.a=d},
diH:function diH(d,e){this.a=d
this.b=e},
dib:function dib(d){this.a=d},
dic:function dic(d){this.a=d},
a09:function a09(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhA:function bhA(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dky:function dky(d){this.a=d},
dkz:function dkz(d){this.a=d},
dkx:function dkx(d){this.a=d},
dkA:function dkA(d){this.a=d},
dkw:function dkw(d){this.a=d},
dkB:function dkB(d){this.a=d},
dkv:function dkv(d){this.a=d},
dkC:function dkC(d,e){this.a=d
this.b=e},
dku:function dku(d,e){this.a=d
this.b=e},
dkD:function dkD(d,e){this.a=d
this.b=e},
a07:function a07(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agm:function agm(d,e,f){this.a=d
this.b=e
this.c=f},
aCh:function aCh(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dj0:function dj0(d,e){this.a=d
this.b=e},
dj_:function dj_(d,e){this.a=d
this.b=e},
dj4:function dj4(d){this.a=d},
dj3:function dj3(d,e){this.a=d
this.b=e},
dj1:function dj1(d){this.a=d},
dj2:function dj2(d){this.a=d},
dj5:function dj5(d){this.a=d},
dj6:function dj6(d){this.a=d},
diZ:function diZ(d,e){this.a=d
this.b=e},
diY:function diY(d,e){this.a=d
this.b=e},
KW:function KW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_i:function a_i(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cQh:function cQh(d){this.a=d},
cQi:function cQi(){},
cQj:function cQj(d){this.a=d},
beK:function beK(d,e,f){this.b=d
this.c=e
this.a=f},
beB:function beB(d,e){this.b=d
this.a=e},
uX:function uX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_E:function a_E(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
beI:function beI(){var _=this
_.r=_.f=_.e=_.d=$
_.c=_.a=null},
d9k:function d9k(d,e,f){this.a=d
this.b=e
this.c=f},
d9j:function d9j(d,e){this.a=d
this.b=e},
d9J:function d9J(d){this.a=d},
d9w:function d9w(){},
d9K:function d9K(d){this.a=d},
d9v:function d9v(){},
d9L:function d9L(d,e){this.a=d
this.b=e},
d9u:function d9u(d,e){this.a=d
this.b=e},
d9M:function d9M(d,e){this.a=d
this.b=e},
d9t:function d9t(d,e){this.a=d
this.b=e},
d9N:function d9N(d){this.a=d},
d9s:function d9s(){},
d9O:function d9O(d,e){this.a=d
this.b=e},
d9r:function d9r(d,e){this.a=d
this.b=e},
d9P:function d9P(d){this.a=d},
d9E:function d9E(d,e){this.a=d
this.b=e},
d9Q:function d9Q(d){this.a=d},
d9R:function d9R(d){this.a=d},
d9T:function d9T(d){this.a=d},
d9U:function d9U(d){this.a=d},
d9D:function d9D(d,e){this.a=d
this.b=e},
d9V:function d9V(d,e){this.a=d
this.b=e},
aJc:function aJc(d){this.a=d},
bk7:function bk7(d){this.a=d},
bcW:function bcW(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.a=l},
amE:function amE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a2n:function a2n(d,e){this.a=d
this.b=e},
amF:function amF(d,e,f,g,h,i){var _=this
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
bSr:function bSr(d){this.a=d},
bSl:function bSl(d){this.a=d},
bSk:function bSk(d,e){this.a=d
this.b=e},
bSu:function bSu(d){this.a=d},
bSm:function bSm(d){this.a=d},
bSn:function bSn(d){this.a=d},
bSq:function bSq(d){this.a=d},
bSp:function bSp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSs:function bSs(d,e){this.a=d
this.b=e},
bSt:function bSt(){},
bSo:function bSo(d){this.a=d},
bSi:function bSi(d,e){this.a=d
this.b=e},
bSj:function bSj(d){this.a=d},
bpD:function bpD(d,e){this.b=d
this.a=e},
aCf:function aCf(){},
iN(d,e){var w
$.T()
w=A.L()
w.b=B.ab
w.c=e
w.r=d.gp(0)
w.d=B.bF
w.e=B.dL
return w},
bEk(d,e,f,g,h,i,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.c
J.bq(j.save())
j.translate(e.a,e.b)
d.nV(0,a0?-f:f,f)
w=A.bX(B.h6,8,36)
v=B.w.j(0.3)
u=$.T()
t=A.L()
t.r=v.gp(0)
d.c3(w,t)
w=a1===D.Y6
s=w?Math.sin(g*5*a2):0
r=w?Math.abs(Math.sin(g*10*a2))*1.6:0
q=h.a
w=h.b
v=A.ap(w,B.w,0.3)
v.toString
if(!a3){v=s*7
d.ag(D.eDH,new A.k(-4+v,-2),C.iN(q,5))
d.ag(D.eBh,new A.k(4-v,-2),C.iN(q,5))}else{t=A.bX(B.K7,14,40)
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
d.ag(new A.k(10,n-22),new A.k(10,n+44),C.iN(F.Gf,3.4))
d.ag(D.eDY,new A.k(9,n),C.iN(q,4))
d.ag(D.eBI,new A.k(10,n),C.iN(q,4))}else if(a1===D.b3C){d.ag(D.eCO,new A.k(-8,-26-Math.max(0,w)*6),C.iN(q,4))
d.ag(D.ezL,new A.k(8,-26-Math.max(0,-w)*6),C.iN(q,4))}else{w=s*3
v=-38-r
d.ag(D.eCS,new A.k(-12-w,v),C.iN(q,4))
d.ag(D.aNE,new A.k(12+w,v),C.iN(q,4))}w=A.L()
w.r=q.gp(0)
d.aG(D.fqC,w)
m=new A.k(0,-77-r)
w=A.bX(m,22,19)
v=A.L()
v.r=q.gp(0)
d.c3(w,v)
w=h.y
if(w!=null){v=A.bX(m.X(0,I.vD),15,24)
u=A.L()
u.r=w.gp(0)
d.c3(v,u)
u=m.X(0,D.ezF)
v=A.L()
v.r=w.gp(0)
d.O(u,4,v)}else{w=A.bX(m.X(0,B.rk),23,20)
v=h.d
u=A.L()
u.r=v.gp(0)
d.cT(w,3.2986722862692828,2.827433388230814,!0,u)
w=h.e
if(w===3){d.ag(m.X(0,D.eDW),m.X(0,D.eCM),C.iN(v,2.2))
d.ag(m.X(0,D.eBH),m.X(0,D.ezC),C.iN(v,2.2))}if(w===4){w=m.X(0,D.eE_)
u=A.L()
u.r=v.gp(0)
d.O(w,6,u)
u=m.X(0,D.eBJ)
w=A.L()
w.r=v.gp(0)
d.O(u,6,w)}}w=m.X(0,D.eCB)
v=A.L()
v.r=B.ie.gp(0)
d.O(w,0.9,v)
v=m.X(0,D.eCq)
w=A.L()
w.r=B.ie.gp(0)
d.O(v,0.9,w)
if(i){l=m.X(0,I.a9z)
w=A.bX(l,21,22)
v=A.L()
v.r=D.lz.gp(0)
d.c3(w,v)
v=A.bX(l.X(0,I.aNB),5,12)
w=A.L()
w.r=D.biD.gp(0)
d.c3(v,w)
d.ag(l.X(0,D.eDS),l.X(0,I.aNZ),C.iN(B.cU,1.4))
d.ag(D.aNE,new A.k(15,-88-r),C.iN(q,3.6))}j.restore()},
hDD(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=d.c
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
C.ibl(d,g,h,i,j)
s=(k==null?D.a9E:k).a-w>=0?1:-1
w=A.L()
w.a=B.Mz
w.san(A.jK(new A.k(s*70,-60),new A.k(-s*70,-60),A.a([D.ajC.j(0.5),D.ajC.j(0.12),D.bq3.j(0.22)],x.O),A.a([0,0.55,1],x.n),B.x,null))
d.aG(D.aU1,w)
r.restore()
r.restore()},
ibl(a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,a0=A.ap(d,B.w,0.28)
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
s=A.bv(D.fqD,B.tN)
p=$.T()
o=A.L()
o.r=u.gp(0)
a1.ap(s,o)
o=A.bv(D.fqz,B.hD)
s=A.ap(v,B.w,0.18)
s.toString
n=A.L()
n.r=s.gp(0)
a1.ap(o,n)
n=A.bv(D.fqM,B.hD)
o=A.ap(v,B.w,0.1)
o.toString
s=A.L()
s.r=o.gp(0)
a1.ap(n,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.fqF,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.fpo,s)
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
k=D.dhL[j]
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
default:a1.ag(D.eDk,D.eAq,C.iN(a2.c.j(0.9),3))}a1.ag(D.eDT,D.eCU,C.iN(B.w.j(0.18),1.6))
a1.ag(D.ezK,I.aNG,C.iN(B.w.j(0.18),1.6))
u=B.w.j(0.12)
k=$.T()
i=A.L()
i.r=u.gp(0)
a1.aG(D.fpk,i)
s.restore()
i=A.L()
i.r=a0.gp(0)
a1.aG(D.fpy,i)
n=new A.aG(k.r,B.ai,e,e,A.a([],n))
n.E(new A.b0(-9,-66))
n.E(new A.cs(0,-57,9,-66))
n.E(new A.cs(0,-60,-9,-66))
k=A.L()
k.r=d.gp(0)
a1.ae(n,k)
if(a2.e!==1)u=a2.r&&!o
else u=!0
if(u)a1.cT(D.fpJ,0.1,2.941592653589793,!1,C.iN(a2.c,2.2))
s.restore()
u=-56*q
o=a3.Q
if(o==null)o=D.a9K
n=25*q
k=23*q
i=9*q
C.hz5(a1,new A.k(p*q+2,u),o,n,k,-1,v,d,i)
o=a3.as
p=o==null?D.EE:o
C.hz5(a1,new A.k(m*q-2,u),p,n,k,1,v,d,i)
if(a3.at){a1.ag(D.eBa,D.eB6,C.iN(D.akx,4))
a1.ag(D.eB8,D.eB4,C.iN(D.GE.j(0.7),1.4))
u=A.L()
u.r=B.cU.gp(0)
a1.O(D.eB7,5,u)}s.restore()
u=a3.w
p=a3.e
o=a3.r
J.bq(s.save())
s.translate(u*1.2+p*4,-88+o-t*0.4)
a1.jL(0,a3.f)
a1.bS(0,r)
C.ibi(a1,a2,a3,a4,a5,d,a0,w)
s.restore()},
hz5(d,e,f,g,h,i,j,k,l){var w,v,u,t,s=f.av(0,e),r=s.gcC(),q=r===0?B.h6:s.eA(0,r),p=B.h.D(r,Math.abs(g-h)+0.5,g+h-0.5),o=g*g,n=(o-h*h+p*p)/(2*p),m=Math.sqrt(Math.max(0,o-n*n))
o=-q.b
w=q.a
v=new A.k(o,w)
if(o*i<0)v=new A.k(-o,-w)
u=e.X(0,q.aD(0,n)).X(0,v.aD(0,m))
t=e.X(0,q.aD(0,p))
d.ag(e,u,C.iN(j,l))
o=A.ap(j,B.w,0.2)
o.toString
d.ag(e,u,C.iN(o,l*0.35))
d.ag(u,t,C.iN(k,l*0.78))
o=A.ap(k,B.w,0.22)
o.toString
d.ag(u,t,C.iN(o,l*0.22))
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
ibi(c2,c3,c4,c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=c3.d,c1=c3.e
if(c1===3||c1===4){w=A.bX(B.vC,40,38)
$.T()
v=A.L()
v.r=c0.gp(0)
c2.c3(w,v)}if(c1===4){$.T()
w=A.L()
w.r=c0.gp(0)
c2.O(D.eD1,9.5,w)
w=A.L()
w.r=c0.gp(0)
c2.O(D.eA0,9.5,w)}w=A.bX(D.eEg,10,6)
v=$.T()
u=A.L()
u.r=c8.gp(0)
c2.c3(w,u)
u=A.bX(D.eCy,10,6)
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
u.san(A.wk(D.eDJ,28,A.a([c9,c7,c8],x.O),A.a([0,0.55,1],x.n),B.x,b9,b9,0))
c2.ae(t,u)
u=c3.r
if(u){s=C.iN(c8.j(0.5),0.8)
c2.cT(D.fqO,3.455751918948773,2.5132741228718345,!1,s)
c2.cT(D.fpr,3.455751918948773,2.5132741228718345,!1,s)
c2.ag(D.eCZ,I.aO9,s)
c2.ag(D.ezX,D.ezO,s)
c2.cT(D.fpI,2.2,1.4,!1,s)
c2.cT(D.fpp,-0.4,1.4,!1,s)}switch(c1){case 0:for(r=0;r<16;++r){q=3.141592653589793*(1.02+0.96*r/15)
p=Math.cos(q)
o=Math.sin(q)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=c0.gp(0)
c2.O(new A.k(p*14.5,-3+o*17.5),4.3,n)}p=A.L()
p.r=c0.gp(0)
c2.cT(D.fpX,3.141592653589793,3.141592653589793,!0,p)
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
c2.ag(D.eCQ,D.ezP,C.iN(G.nn,1.4))
o=A.L()
o.r=c0.gp(0)
c2.O(D.eD4,3,o)
o=A.L()
o.r=c0.gp(0)
c2.O(D.eA1,3,o)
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
o.r=B.bO.gp(0)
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
c2.cT(D.fq3,3.4,2.5,!1,C.iN(o,1.4))
o=A.ap(m,B.c,0.3)
o.toString
c2.cT(D.fpQ,3.6,2.2,!1,C.iN(o,1.2))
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
c2.O(D.ezQ,3,p)
break
case 3:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fq0,3.204424506661589,3.015928947446201,!0,p)
for(r=-3;r<=3;++r){p=A.ap(c0,B.c,0.18)
p.toString
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=0.9
o.r=p.gp(0)
o.d=B.bF
o.e=B.dL
c2.ag(new A.k(r*3.6,-19+Math.abs(r)*0.8),new A.k(r*4.6,-4),o)}for(p=c3.c,l=0;l<2;++l){k=D.dxk[l]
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
c2.cT(D.fq_,3.204424506661589,3.015928947446201,!0,p)
p=A.ap(c0,B.c,0.25)
p.toString
c2.ag(I.a9z,I.a9y,C.iN(p,1))
break
default:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fps,3.267256359733385,2.8902652413026098,!0,p)}i=B.h.D(c4.b,0,1)*0.4+0.1
p=A.bX(D.eE2,5,8)
o=D.agS.j(i)
n=A.L()
n.r=o.gp(0)
c2.c3(p,n)
n=A.bX(D.eCJ,5,8)
p=D.agS.j(i)
o=A.L()
o.r=p.gp(0)
c2.c3(n,o)
h=c4.e*2.4
o=new A.aG(v,B.ai,b9,b9,A.a([],w))
o.E(new A.b0(h-0.6,-2))
o.E(new A.cs(h-3.4,6,h-2.6,7.4))
o.E(new A.cs(h,8.8,h+2.6,7.4))
c2.ae(o,C.iN(c8.j(0.75),1.1))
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
a6.push(new A.k_(A.bX(new A.k(a5,-3),a3,7)))
a4.aa()
a3=a4.e
if(a3==null)a3=a4.e=new A.Er(a4.gll().a.snapshot())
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
d.restore()}a3=o?D.a_k:c8.j(0.9)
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
c2.ae(b8,C.iN(b4,1.1))}else{u=new A.aG(v,B.ai,b9,b9,A.a([],w))
p=11.5-b5*0.8
u.E(new A.b0(-5.2,p))
u.E(new A.cs(0,13.1+b5*2.8,5.2,p))
c2.ae(u,C.iN(b4,1.5))
if(b5>0.6){w=new A.aG(v,B.ai,b9,b9,A.a([],w))
w.E(new A.b0(-4.6,11.8))
w.E(new A.cs(0,15.1+b5*1.4,4.6,11.8))
w.E(new A.cs(0,13.5,-4.6,11.8))
v=B.c.j(0.9)
u=A.L()
u.r=v.gp(0)
c2.ae(w,u)}}if(c4.b>0.2){c2.cT(D.fpH,-1.2,2.2,!1,C.iN(c8.j(0.5),0.8))
c2.cT(D.fpu,2.141592653589793,2.2,!1,C.iN(c8.j(0.5),0.8))}if(o&&c1!==2){c1=c3.c
w=A.L()
w.r=c1.gp(0)
c2.O(D.eCr,1.7,w)
w=A.L()
w.r=c1.gp(0)
c2.O(D.eCo,1.7,w)}},
ih3(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.T(),f=new A.px(new A.p6()),e=A.wa(f,h),d=a3.a,a0=a3.b,a1=Math.min(d/450,a0/900),a2=A.L()
a2.san(A.jK(B.J,new A.k(0,a0*0.46),D.dea,D.d4K,B.x,h))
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
d.san(A.wk(B.J,230,A.a([D.bla,B.L],a0),h,B.x,h,h,0))
e.c3(D.fqa,d)
a2.restore()
d=A.L()
d.san(A.wk(D.a9H,58,A.a([D.bou,B.L],a0),h,B.x,h,h,0))
e.O(D.a9H,58,d)
d=A.L()
d.r=D.bjT.gp(0)
e.O(D.a9H,24,d)
d=A.L()
d.r=D.a_K.gp(0)
e.O(D.eAK,5,d)
d=A.L()
d.r=D.a_K.gp(0)
e.O(D.eAO,3.4,d)
d=A.L()
d.r=D.a_K.gp(0)
e.O(D.eAN,2.4,d)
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
e.ae(r,t)}for(l=0;l<4;++l){o=D.cyK[l]
k=384+B.n.F(o,11)
g=o-2
d=k-24
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.b=B.ab
u.c=2.4
u.r=D.a04.gp(0)
u.d=B.bF
u.e=B.dL
e.ag(new A.k(o,k),new A.k(g,d),u)
g=A.bX(new A.k(g,k-27),11,46)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a04.gp(0)
e.c3(g,u)
d=A.bX(new A.k(o-12,d),8,24)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a04.gp(0)
e.c3(d,u)}for(v=0;v<9;++v){g=B.n.F(v,3)
d=B.n.F(v,4)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.bjW.j(0.8).gp(0)
e.O(new A.k(20+v*52+g*7,400+d*5),1.2,u)}g=A.L()
g.san(A.jK(D.ezj,D.ezm,D.d71,B.Ac,B.x,h))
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
g.san(A.wk(B.J,250,A.a([D.brn,D.bkL,D.btf],a0),A.a([0,0.8,1],x.n),B.x,h,h,0))
e.O(B.J,250,g)
a2.restore()
for(v=0;v<40;++v){o=j.ah()*450
k=640+j.ah()*260
g=j.ah()
d=A.ap(D.aji,D.bjp,j.ah())
d.toString
for(g=k-(6+g*10),i=-1;i<=1;++i){$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=1.3
a0.r=d.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o+i*2,k),new A.k(o+i*5,g+Math.abs(i)*3),a0)}}C.i9r(e)
for(l=0;l<3;++l)C.icX(e,D.aC1[l])
C.icM(e,D.eAE)
for(o=118;o<190;o+=11){g=B.n.F(o,3)
d=B.n.F(o,4)
$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=2.4
a0.r=D.a00.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o,452+g),new A.k(o+1,436+d),a0)}e.ag(D.ezM,D.eA4,C.iN(D.bk9,1.6))
a2.restore()
return f.nD()},
i9r(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=$.T().r,g=x.v,f=new A.aG(h,B.ai,i,i,A.a([],g))
f.E(new A.b0(358,462))
f.E(new A.i1(354,422,370,382,374,332))
f.E(new A.aq(410,332))
f.E(new A.i1(416,382,432,422,428,462))
f.E(new A.by())
w=A.L()
w.san(A.jK(new A.k(354,0),new A.k(430,0),D.dEg,B.lM,B.x,i))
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
d.ag(new A.k(t,s),new A.k(t+w*3-1.5,s+8+r*12),p)}for(o=0;o<6;++o){n=D.djl[o]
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
r.r=D.ahD.gp(0)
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
r.r=D.a00.gp(0)
r.d=B.bF
r.e=B.dL
d.ag(new A.k(w,q+8),new A.k(w,q+22),r)
q=A.bX(new A.k(w,q+28),13,7)
w=new A.ar(B.U,B.T,B.W,B.X,B.V)
w.r=D.brK.gp(0)
d.c3(q,w)}},
icX(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=b5.a,a6=b5.b,a7=b5.c,a8=b5.d,a9=a7*0.5,b0=A.bX(new A.k(a5,a6+2),a9,a7*2.8),b1=B.w.j(0.3),b2=$.T(),b3=A.L()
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
u.san(A.jK(new A.k(b0,0),new A.k(v,0),D.djs,B.lM,B.x,a4))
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
o=D.ajf.j(0.75)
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
f.aa()}b4.ae(f,C.iN(D.ajf.j(0.7),1.6))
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
m.r=D.ajq.gp(0)
b4.ae(b2,m)
m=A.L()
m.r=D.ajq.gp(0)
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
b1.san(A.jK(new A.k(a5-n,0),new A.k(a5+n,0),D.dnh,B.lM,B.x,a4))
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
icM(d,e){var w,v,u,t,s,r,q
for(w=e.a,v=e.b,u=v+0,t=v+-16,s=0;s<2;++s){r=w+K.aEd[s]
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.b=B.ab
q.c=3
q.r=D.a00.gp(0)
q.d=B.bF
q.e=B.dL
d.ag(new A.k(r,u),new A.k(r,t),q)}u=A.bX(e.X(0,I.aNA),24,36)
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
u.r=D.aik.gp(0)
d.ae(t,u)},
ic4(d){switch(B.n.F(d,8)){case 0:return D.b2O
case 1:return D.b2M
case 2:return D.b2L
case 3:return D.b2K
case 4:return D.b2N
case 5:return D.b2P
case 6:return D.hPY
default:return D.hPX}},
SY(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var w=new C.bpE()
w.a=n
w.b=q
w.c=g
w.d=r
w.y=h
w.z=i
w.e=t
w.r=o
w.x=f
w.Q=j==null?D.a9K:j
w.as=k==null?D.EE:k
C.hDD(d,e,p,C.ic4(m),w,s,m,l)},
hFb(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
bU5:function bU5(){var _=this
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
bpE:function bpE(){var _=this
_.a=0
_.b=0.25
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0
_.as=_.Q=null
_.at=!1},
amX:function amX(){this.b=this.a=null},
aXa:function aXa(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bTY:function bTY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTZ:function bTZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU_:function bU_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU0:function bU0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bU1:function bU1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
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
bU4:function bU4(){},
bTX:function bTX(d){this.a=d},
agv:function agv(d,e){this.a=d
this.b=e},
aev:function aev(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Nk(d){var w,v,u,t,s=A.a([],x.u)
for(w=d.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(!t.as&&B.a.i(t.b).length!==0)s.push(t)}s=new C.bSH(s)
s.bBW(d)
return s},
Hc(d,e,f,g,h,i,j){var w,v=A.U(g).k("X<1>")
v=A.d8(new A.X(g,new C.fvo(f),v),v.k("K.E"))
w=A.A(v,A.a0(v).k("ck.E"))
B.d.eG(w,d)
if(w.length===0)return null
v=A.a([f],x.s)
B.d.u(v,A.cF(w,0,A.ds(3,"count",x.S),A.U(w).c))
B.d.eG(v,d)
return new C.lM(e,v,B.d.cd(v,f),h,i,"tree",j)},
iyj(c5,c6,c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4="tf",b5="child",b6="children",b7="grandfather",b8="grandmother",b9="grandparent",c0=x.N,c1=A.S(c0,x.cg),c2=new C.h7a(c1),c3=x.s,c4=A.a([],c3)
for(w=c5.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)c4.push(B.a.i(w[u].b))
c4=A.jB(c4,c0)
t=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].x)
if(s.length!==0)c4.push(s)}c4=A.jB(c4,c0)
r=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].z)
if(s.length!==0)c4.push(s)}c4=A.jB(c4,c0)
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
else g=h===D.oB?"mother":"parent"
h=B.a.i(i.b)
f=A.A(new A.X(t,new C.h7c(l),v),s)
e=h+" is the "+g+" of "+l
c2.$2("parent",C.Hc(c6,"Who is the "+g+" of "+l+"?",h,f,e+".",e+". A family is a chain, and each person is a link.",20))
if(c7){d=A.A(new A.X(w,new C.h7d(i,m),p),o)
B.d.eG(d,c6)
c2.$2(b4,new C.lM("True or false: "+h+" is the "+g+" of "+l+".",Y.T9,0,"Yes, "+h+" is the "+g+" of "+l+".","",b4,15))
if(d.length!==0)c2.$2(b4,new C.lM("True or false: "+B.a.i(B.d.gH(d).b)+" is the "+g+" of "+l+".",Y.T9,1,"No, the "+g+" of "+l+" is "+h+".","",b4,15))}}a0=c5.GJ(m)
h=a0.length
if(h!==0){a1=a0[c6.aL(h)]
h=B.a.i(a1.b)
f=A.A(new A.X(t,new C.h7e(l,a0,c5),v),s)
e=a1.c
if(e===D.wV)e="son"
else e=e===D.oB?"daughter":b5
a2=l+" has "
a3=a0.length
a4=a3===1?b5:b6
c2.$2(b5,C.Hc(c6,"Which of these people is a child of "+l+"?",h,f,h+" is the "+e+" of "+l+".",a2+a3+" "+a4+", and "+h+" is one of them.",20))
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
c2.$2("count",C.Hc(c6,"How many children does "+l+" have?",""+h,a4,a2+e+" "+a3+".","Count them with me: "+l+" has "+e+" "+f+".",15))
if(a0.length>=2&&a0[0].Q!==a0[1].Q){h=B.a.i(B.d.gH(a0).b)
f=A.a([],c3)
for(e=A.U(a0),a2=e.k("i7<1>"),a3=new A.i7(a0,1,b3,a2),a3.my(a0,1,b3,e.c),a3=new A.bN(a3,a3.gI(0),a2.k("bN<ak.E>")),a2=a2.k("ak.E");a3.A();){e=a3.d
f.push(B.a.i((e==null?a2.a(e):e).b))}c2.$2("oldest",C.Hc(c6,"Who is the oldest child of "+l+"?",h,f,B.a.i(B.d.gH(a0).b)+" was born first.","The first born of "+l+" is "+B.a.i(B.d.gH(a0).b)+". The eldest child often helps to guide the younger ones.",20))}}a6=c5.as1(m)
if(a6!=null){h=B.a.i(a6.b)
f=A.A(new A.X(t,new C.h7f(l),v),s)
e=l+" is married to "+h
c2.$2("spouse",C.Hc(c6,"Who is "+l+" married to?",h,f,e+".",e+". When two people marry, two families become one.",20))}if(j)i=b3
else{j=c5.c
j===$&&A.d()
i=j.h(0,k)}a7=b3
if(!(i==null)){k=i.d
if(!(k==null)){j=c5.c
j===$&&A.d()
k=j.h(0,k)
a7=k}}if(a7!=null){k=B.a.i(a7.b)
j=A.A(new A.X(t,new C.h7g(l),v),s)
h=k+" is the "
f=a7.c
e=f===D.wV
if(e)a2=b7
else a2=f===D.oB?b8:b9
if(e)f=b7
else f=f===D.oB?b8:b9
c2.$2("grand",C.Hc(c6,"Who is the grandparent of "+l+"?",k,j,h+a2+" of "+l+".",h+f+" of "+l+", two steps up the tree.",20))}a8=c5.aNH(m)
k=a8.length
if(k!==0){k=B.a.i(a8[c6.aL(k)].b)
j=A.A(new A.X(t,new C.h7h(l,a8,c5),v),s)
h=k+" and "+l
c2.$2("sibling",C.Hc(c6,"Who is a brother or sister of "+l+"?",k,j,h+" share the same parent.",h+" are brother and sister: the same roots, two branches.",20))}k=B.a.i(m.x)
if(k.length!==0){j=A.A(r,c0)
B.d.u(j,D.cRM)
h=l+" was born in "+k
c2.$2("place",C.Hc(c6,"Where was "+l+" born?",k,j,h+".",h+". Every one of us comes from a place.",20))}k=B.a.i(m.z)
if(k.length!==0){j=A.A(q,c0)
B.d.u(j,D.d87)
h=l+" works as "+k
f=h+"."
c2.$2("job",C.Hc(c6,"What work does "+l+" do?",k,j,f,h+". Work is how we serve the family and the village.",20))
h=A.a([],c3)
for(j=w.length,a9=0;a9<w.length;w.length===j||(0,A.H)(w),++a9){b0=w[a9]
if(B.a.i(b0.z).toLowerCase()!==k.toLowerCase())h.push(B.a.i(b0.b))}c2.$2("who",C.Hc(c6,"Who works as "+k+"?",l,h,f,"Remember: "+l+" works as "+k+".",20))}k=A.ag("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(m.w)
b1=k==null?b3:k.b[1]
if(b1!=null){b2=A.j0(b1,b3,b3)
c2.$2("year",C.Hc(c6,"In which year was "+l+" born?",b1,A.a([""+(b2+2),""+(b2-3),""+(b2+5),""+(b2-1)],c3),l+" was born in "+b1+".",l+" was born in the year "+b1+".",25))}}return c1},
bEZ(d,e,f,g){var w,v,u,t,s,r,q,p,o,n={},m=C.Nk(d),l=new A.e6()
l.d_(f)
w=C.iyj(m,l,g)
for(v=new A.dv(w,w.r,w.e);v.A();)J.hmA(v.d,l)
v=A.a0(w).k("cx<1>")
u=A.A(new A.cx(w,v),v.k("K.E"))
B.d.eG(u,l)
t=A.a([],x.J)
s=A.aS(x.N)
n.a=0
for(;;){if(!(t.length<e&&B.d.aS(u,new C.fJ8(n,w))))break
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
if(v<e){v=A.A(D.aB2,x.df)
B.d.eG(v,l)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r){o=v[r]
if(t.length>=e)break
t.push(C.hDK(o,l))}}else if(!g&&v>3){o=C.hDK(D.aB2[l.aL(14)],l)
t[t.length-1-l.aL(3)]=o}return t},
hDK(d,e){var w=d.b,v=w[d.c]
w=A.A(w,x.N)
B.d.eG(w,e)
return new C.lM(d.a,w,B.d.cd(w,v),d.d,d.e,d.f,d.r)},
hIV(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=C.Nk(a2),a1=new A.e6()
a1.d_(a3)
w=A.a([],x.ar)
v=x.u
u=A.a([],v)
for(t=a0.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
if(a0.GJ(q).length>=2)u.push(q)}B.d.eG(u,a1)
for(s=u.length,p=x.t,o=x.s,r=0;r<u.length;u.length===s||(0,A.H)(u),++r){n=u[r]
m=a0.GJ(n)
l=A.U(m)
k=new A.i7(m,0,5,l.k("i7<1>"))
k.my(m,0,5,l.c)
j=k.d1(0)
if(new A.O(j,new C.fYT(),A.U(j).k("O<1,G>")).fI(0).a<j.length)continue
m=B.a.i(n.b)
l=A.a([],o)
for(k=j.length,i=0;i<j.length;j.length===k||(0,A.H)(j),++i)l.push(B.a.i(j[i].b))
k=A.a([],p)
for(h=0;h<j.length;++h)k.push(h)
g=A.a([],p)
for(f=j.length,i=0;i<j.length;j.length===f||(0,A.H)(j),++i)g.push(C.aSY(a0,j[i]))
w.push(new C.auN("The children of "+m,"Tap two people to swap them. Put them in a line from the oldest to the youngest.",g,l,k))
if(w.length>=4)return w}u=x.S
e=A.S(u,x.do)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
J.bR(e.bX(0,a0.an7(q),new C.fYU()),q)}if(e.a>=2&&w.length<4){t=e.$ti.k("cx<1>")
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
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r)s.push(C.aSY(a0,v[r]))
w.push(new C.auN("Which generation comes first?","Tap two people to swap them. Put the eldest generation first and the youngest last.",s,u,t))}return w},
aRs(d){return B.d.aoB(D.aDy,new C.fEV(d))},
inG(d){return A.nM(new A.X(D.aDy,new C.fMo(d),x.av))},
bTv(d){return C.hSN(d)},
hSN(d){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTv=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTv)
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
return A.i($async$bTv,v)},
BW(d,e){return C.hSK(d,e)},
hSK(d,e){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o,n,m
var $async$BW=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$BW)
case 7:r=g
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_stars_v1_"+p.toLowerCase()))
if(o==null)o=0
q=o+(e<0?0:e)
w=8
return A.b(r.aE("Int","ngmy_family_stars_v1_"+p.toLowerCase(),q),$async$BW)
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
return A.i($async$BW,v)},
bTu(d,e,f){return C.hSL(d,e,f)},
hSL(d,e,f){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bTu=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bTu)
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
return A.i($async$bTu,v)},
BX(d,e,f,g){return C.hSM(d,e,f,g)},
hSM(d,e,f,g){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$BX=A.e(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$BX)
case 7:r=i
p=B.a.i(d)
o=A.eu(J.t(r.a,"ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f))
q=o==null?0:o
w=g>q?8:9
break
case 8:w=10
return A.b(r.aE("Int","ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f,g),$async$BX)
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
return A.i($async$BX,v)},
bH7(d,e,f){var w
if(f<=0)return 0
w=d===f?20:0
return d*5+w+Math.min(e,8)},
h9k(d,e,f,g){return new C.alu(g,d==null?A.a(["","","",""],x.s):d,e,f)},
hQO(d){var w,v,u,t=d.h(0,"q")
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
return C.h9k(w,v,B.n.D(u==null?20:u,5,60),t)},
hnK(d){var w,v,u,t,s,r,q=J.a2(d),p=q.h(d,"id")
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
if(u.b(r))v.push(C.hQO(A.a4(r,t,s)))}return new C.N2(p,w,v)},
hhV(d){var w,v=A.a([],x.c)
for(w=J.aJ(d.z);w.A();)v.push(C.hnK(w.gN(w)))
return v},
aSY(d,e){var w=e.c===D.oB
if(d.an7(e)===0&&d.GJ(e).length!==0)return w?0:1
if(d.GJ(e).length!==0||d.as1(e)!=null)return w?2:3
return w?4:5},
hK_(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nk(a4),a3=new A.e6()
a3.d_(a5)
w=A.a([],x.dT)
v=a2.b
u=A.A(v,x.P)
B.d.eG(u,a3)
t=x.s
s=A.a([],t)
for(r=v.length,q=0;q<v.length;v.length===r||(0,A.H)(v),++q)s.push(B.a.i(v[q].b))
for(v=u.length,r=x.N,p=x.ec,o=x.cc,n=o.k("K.E"),q=0;q<u.length;u.length===v||(0,A.H)(u),++q){m=u[q]
l=A.a([],t)
k=m.d
if(k==null)j=null
else{i=a2.c
i===$&&A.d()
j=i.h(0,k)}h=a2.GJ(m)
g=a2.as1(m)
f=a2.aNH(m)
k=B.a.i(m.x)
if(k.length!==0)l.push("I was born in "+k+".")
k=B.a.i(m.z)
if(k.length!==0)l.push("I work as "+k+".")
k=A.ag("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(m.w)
e=k==null?null:k.b[1]
if(e!=null)l.push("I was born in the year "+e+".")
k=f.length
if(k!==0){i=k===1?"brother or sister":"brothers and sisters"
l.push("I have "+k+" "+i+".")}k=h.length
if(k!==0){i=k===1?"child":"children"
l.push("I have "+k+" "+i+".")}if(g!=null)l.push("I am married to "+B.a.i(g.b)+".")
if(h.length!==0){k=m.c
if(k===D.wV)k="father"
else k=k===D.oB?"mother":"parent"
l.push("I am the "+k+" of "+B.a.i(B.d.gH(h).b)+".")}if(j!=null){k=j.c
if(k===D.wV)k="father"
else k=k===D.oB?"mother":"parent"
l.push("My "+k+" is "+B.a.i(j.b)+".")}if(l.length<3)continue
B.d.eG(l,a3)
B.d.b_(l,new C.h7B())
d=B.a.i(m.b)
a0=A.A(new A.X(s,new C.h7C(d),o),n)
B.d.eG(a0,a3)
k=A.a([d],t)
i=A.U(a0)
a1=new A.i7(a0,0,3,i.k("i7<1>"))
a1.my(a0,0,3,i.c)
B.d.u(k,a1)
B.d.eG(k,a3)
a1=C.aSY(a2,m)
i=new A.i7(l,0,4,p)
i.my(l,0,4,r)
w.push(new C.bb4(d,a1,i.d1(0),k))
if(w.length>=5)break}return w},
hAP(d){return B.a.q(d,"married to")||B.a.q(d," of ")||B.a.Z(d,"My ")?1:0},
hJ4(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nk(a4),a3=new A.e6()
a3.d_(a5)
w=A.a([],x.gy)
v=x.u
u=A.a([],v)
for(t=a2.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r){q=t[r]
if(a2.GJ(q).length>=2)u.push(q)}B.d.eG(u,a3)
for(s=u.length,p=x.t,o=x.s,n=x.P,m=x.fT,r=0;r<u.length;u.length===s||(0,A.H)(u),++r){l=u[r]
k=a2.GJ(l)
j=A.U(k)
i=new A.i7(k,0,4,j.k("i7<1>"))
i.my(k,0,4,j.c)
h=i.d1(0)
i=A.a([],v)
for(k=t.length,j=l.a,g=0;g<t.length;t.length===k||(0,A.H)(t),++g){q=t[g]
if(q.a!==j&&!B.d.aS(h,new C.fZu(q))&&q.d!==j)i.push(q)}B.d.eG(i,a3)
k=i.length
if(k===0)continue
k=Math.min(2,k)
j=new A.i7(i,0,k,m)
j.my(i,0,k,n)
f=j.d1(0)
j=B.a.i(l.b)
k=C.aSY(a2,l)
i=A.a([],o)
for(e=h.length,g=0;g<h.length;h.length===e||(0,A.H)(h),++g)i.push(B.a.i(h[g].b))
e=A.a([],p)
for(d=h.length,g=0;g<h.length;h.length===d||(0,A.H)(h),++g)e.push(C.aSY(a2,h[g]))
d=A.a([],o)
for(a0=f.length,g=0;g<f.length;f.length===a0||(0,A.H)(f),++g)d.push(B.a.i(f[g].b))
a0=A.a([],p)
for(a1=f.length,g=0;g<f.length;f.length===a1||(0,A.H)(f),++g)a0.push(C.aSY(a2,f[g]))
w.push(new C.aaz(j,k,i,e,d,a0))
if(w.length>=3)break}return w},
lM:function lM(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bSH:function bSH(d){this.b=d
this.c=$},
bSI:function bSI(){},
bSJ:function bSJ(d){this.a=d},
fvo:function fvo(d){this.a=d},
h7a:function h7a(d){this.a=d},
h7b:function h7b(){},
h7c:function h7c(d){this.a=d},
h7d:function h7d(d,e){this.a=d
this.b=e},
h7e:function h7e(d,e,f){this.a=d
this.b=e
this.c=f},
h79:function h79(d,e){this.a=d
this.b=e},
h7f:function h7f(d){this.a=d},
h7g:function h7g(d){this.a=d},
h7h:function h7h(d,e,f){this.a=d
this.b=e
this.c=f},
h78:function h78(d,e){this.a=d
this.b=e},
fJ8:function fJ8(d,e){this.a=d
this.b=e},
auN:function auN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fYT:function fYT(){},
fYU:function fYU(){},
zJ:function zJ(d,e,f){this.a=d
this.b=e
this.c=f},
fEV:function fEV(d){this.a=d},
fMo:function fMo(d){this.a=d},
alu:function alu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNs:function bNs(){},
N2:function N2(d,e,f){this.a=d
this.b=e
this.c=f},
bb4:function bb4(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
h7B:function h7B(){},
h7C:function h7C(d){this.a=d},
aaz:function aaz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZu:function fZu(d){this.a=d},
biq:function biq(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=-0.05
_.f=_.e=!1
_.r=0},
agt:function agt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=1},
akL:function akL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akM:function akM(d,e,f,g,h){var _=this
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
bLz:function bLz(d){this.a=d},
bLu:function bLu(){},
bLA:function bLA(){},
bLs:function bLs(){},
bLt:function bLt(){},
bLy:function bLy(d){this.a=d},
bLv:function bLv(d,e){this.a=d
this.b=e},
bLx:function bLx(d,e){this.a=d
this.b=e},
bLw:function bLw(d,e){this.a=d
this.b=e},
bLr:function bLr(d){this.a=d},
bdA:function bdA(d,e){this.b=d
this.a=e},
R2:function R2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aCd:function aCd(d,e,f){this.b=d
this.c=e
this.a=f},
aAB:function aAB(d,e,f){this.a=d
this.b=e
this.c=f},
avn:function avn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
avo:function avo(d,e,f){var _=this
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
cro:function cro(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crp:function crp(d){this.a=d},
crn:function crn(d){this.a=d},
crq:function crq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crr:function crr(){},
crs:function crs(d,e){this.a=d
this.b=e},
crt:function crt(){},
cru:function cru(d){this.a=d},
crk:function crk(d){this.a=d},
crl:function crl(d,e){this.a=d
this.b=e},
crm:function crm(d,e,f){this.a=d
this.b=e
this.c=f},
crf:function crf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crh:function crh(d,e){this.a=d
this.b=e},
cri:function cri(d,e){this.a=d
this.b=e},
crg:function crg(d,e){this.a=d
this.b=e},
cre:function cre(){},
crj:function crj(){},
bd4:function bd4(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cRl:function cRl(){},
azm:function azm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
azn:function azn(d){var _=this
_.d=$
_.e=0
_.f=1
_.y=_.x=_.w=_.r=0
_.z=d
_.Q=-1
_.ax=_.at=_.as=!1
_.ay=0
_.c=_.a=_.ch=null},
cGh:function cGh(d){this.a=d},
cGg:function cGg(d){this.a=d},
cGp:function cGp(d,e){this.a=d
this.b=e},
cGq:function cGq(d,e){this.a=d
this.b=e},
cGr:function cGr(d){this.a=d},
cGo:function cGo(d){this.a=d},
cGs:function cGs(d){this.a=d},
cGt:function cGt(d,e){this.a=d
this.b=e},
cGu:function cGu(){},
cGv:function cGv(d){this.a=d},
cGj:function cGj(d){this.a=d},
cGk:function cGk(d,e){this.a=d
this.b=e},
cGi:function cGi(d,e){this.a=d
this.b=e},
cGl:function cGl(){},
cGm:function cGm(){},
cGn:function cGn(d,e){this.a=d
this.b=e},
aAl:function aAl(){},
aHy:function aHy(){},
hfs(d){var w=d.a,v=d.b,u=Math.min(w/450,v/900)
return new A.bs0((w-450*u)/2,(v-900*u)/2,u)},
agh:function agh(){},
f7e:function f7e(d){this.a=d},
aLq:function aLq(d){var _=this
_.a=d
_.b=null
_.c=""
_.d=0},
fhw:function fhw(d){this.a=d},
amN:function amN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amO:function amO(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=$
_.w=e
_.z=_.y=_.x=0
_.at=_.as=_.Q=!1
_.ay=_.ax=-9
_.qq$=f
_.MF$=g
_.anG$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bTt:function bTt(d){this.a=d},
bTs:function bTs(){},
bTq:function bTq(d){this.a=d},
bTo:function bTo(){},
bTp:function bTp(d){this.a=d},
bTl:function bTl(d,e){this.a=d
this.b=e},
bTm:function bTm(){},
bTn:function bTn(d){this.a=d},
bTr:function bTr(d,e){this.a=d
this.b=e},
bTk:function bTk(d){this.a=d},
btJ:function btJ(d,e){this.b=d
this.a=e},
f7f:function f7f(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f7g:function f7g(d,e,f){this.a=d
this.b=e
this.c=f},
f7h:function f7h(d,e,f){this.a=d
this.b=e
this.c=f},
f7i:function f7i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7j:function f7j(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f7k:function f7k(){},
amL:function amL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amM:function amM(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.x=_.w=_.r=_.f=0
_.y=-1
_.Q=_.z=$
_.as=e
_.ch=_.ay=_.ax=_.at=!1
_.cx=_.CW=-9
_.qq$=f
_.MF$=g
_.anG$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
bT6:function bT6(){},
bTh:function bTh(d,e){this.a=d
this.b=e},
bTi:function bTi(d){this.a=d},
bTj:function bTj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTd:function bTd(){},
bTc:function bTc(d,e){this.a=d
this.b=e},
bTe:function bTe(d,e){this.a=d
this.b=e},
bTf:function bTf(){},
bTg:function bTg(d){this.a=d},
bT8:function bT8(d){this.a=d},
bT9:function bT9(d){this.a=d},
bTa:function bTa(d){this.a=d},
bT7:function bT7(d,e){this.a=d
this.b=e},
bTb:function bTb(d){this.a=d},
bkf:function bkf(d,e){this.b=d
this.a=e},
dss:function dss(){},
a2G:function a2G(d,e){this.a=d
this.b=e},
amH:function amH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amI:function amI(d,e,f,g,h,i){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=-1
_.at=_.as=_.z=_.y=_.x=0
_.ch=_.ay=_.ax=!1
_.cy=_.cx=_.CW=0
_.db=2.6
_.qq$=e
_.MF$=f
_.anG$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
bST:function bST(d){this.a=d},
bSS:function bSS(){},
bSR:function bSR(){},
bSL:function bSL(){},
bSM:function bSM(){},
bSQ:function bSQ(d,e,f){this.a=d
this.b=e
this.c=f},
bSP:function bSP(d){this.a=d},
bSN:function bSN(d,e){this.a=d
this.b=e},
bSO:function bSO(d){this.a=d},
bjF:function bjF(d,e){this.b=d
this.a=e},
aCg:function aCg(){},
bhd:function bhd(){},
aCi:function aCi(){},
bhe:function bhe(){},
aCj:function aCj(){},
bhf:function bhf(){},
ux(d,e,f,g,h){var w,v,u=null,t=A.p(18),s=A.a([],x.V)
s.push(new A.ad(0,B.I,f.j(0.4),B.hT,14))
w=x.p
v=A.a([],w)
if(g!=null)B.d.u(v,A.a([A.W(g,h,u,u,u,20),B.aa],w))
v.push(A.c(d,u,u,u,u,u,u,A.n(u,u,h,u,u,u,u,u,u,u,u,15,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u))
return A.ax(u,A.r(u,A.B(v,B.m,u,B.e,B.O,0,u,u),B.f,u,u,new A.q(f,u,u,t,s,u,B.o),u,u,u,u,Aa.a1N,u,u,u),B.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,u,!1,B.a3)},
hox(d,e,f,g,h,i,j){return new C.amJ(i,h,d,j,e,f,g,null)},
a7b:function a7b(d,e){this.c=d
this.a=e},
bjM:function bjM(d){this.a=d},
tO:function tO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bSK:function bSK(d){this.a=d},
IB:function IB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WK:function WK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bmw:function bmw(d,e){var _=this
_.d=$
_.e=0
_.f=d
_.r=e
_.c=_.a=null},
e0X:function e0X(d,e){this.a=d
this.b=e},
e0Y:function e0Y(d){this.a=d},
e0Z:function e0Z(d,e){this.a=d
this.b=e},
e0V:function e0V(d){this.a=d},
e0W:function e0W(d){this.a=d},
e0U:function e0U(d){this.a=d},
e0S:function e0S(d){this.a=d},
e0T:function e0T(d){this.a=d},
e0R:function e0R(d,e){this.a=d
this.b=e},
e1_:function e1_(d){this.a=d},
e10:function e10(d,e){this.a=d
this.b=e},
e11:function e11(d,e){this.a=d
this.b=e},
e12:function e12(d,e){this.a=d
this.b=e},
e15:function e15(d,e){this.a=d
this.b=e},
e16:function e16(d,e){this.a=d
this.b=e},
e17:function e17(d,e){this.a=d
this.b=e},
e18:function e18(d,e){this.a=d
this.b=e},
e19:function e19(d,e){this.a=d
this.b=e},
e1a:function e1a(d,e,f){this.a=d
this.b=e
this.c=f},
e1b:function e1b(d,e){this.a=d
this.b=e},
e1c:function e1c(d,e){this.a=d
this.b=e},
e13:function e13(d){this.a=d},
e14:function e14(d){this.a=d},
a0y:function a0y(d,e){this.a=d
this.b=e},
amJ:function amJ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
amK:function amK(d){var _=this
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
bT4:function bT4(d){this.a=d},
bT5:function bT5(d){this.a=d},
bT3:function bT3(d){this.a=d},
bSV:function bSV(d){this.a=d},
bSW:function bSW(d){this.a=d},
bSU:function bSU(d){this.a=d},
bT0:function bT0(d,e,f){this.a=d
this.b=e
this.c=f},
bT1:function bT1(d){this.a=d},
bSY:function bSY(d,e){this.a=d
this.b=e},
bSZ:function bSZ(d,e,f){this.a=d
this.b=e
this.c=f},
bT2:function bT2(){},
bT_:function bT_(d,e){this.a=d
this.b=e},
bSX:function bSX(d){this.a=d},
Uo:function Uo(d,e){this.c=d
this.a=e},
amG:function amG(d){var _=this
_.e=_.d=$
_.f=d
_.c=_.a=null},
bSv:function bSv(d){this.a=d},
bSw:function bSw(d){this.a=d},
bSG:function bSG(){},
bSF:function bSF(d,e,f){this.a=d
this.b=e
this.c=f},
bSA:function bSA(d,e){this.a=d
this.b=e},
bSz:function bSz(d,e){this.a=d
this.b=e},
bSB:function bSB(d){this.a=d},
bSC:function bSC(d,e){this.a=d
this.b=e},
bSD:function bSD(d,e){this.a=d
this.b=e},
bSy:function bSy(d,e){this.a=d
this.b=e},
bSE:function bSE(d,e,f){this.a=d
this.b=e
this.c=f},
bSx:function bSx(d,e){this.a=d
this.b=e},
im9(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="(1[5-9]\\d\\d|20\\d\\d)",a4=C.ajw(a6),a5=a4.length
if(a5===0)return""
w=A.S(x.N,x.P)
for(v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
w.n(0,u.a,u)}t=A.bK(new A.Y(Date.now(),0,!1))
s=new C.fIB(w,a4)
a5=a4.length
r='Family tree "'+a6.b+'" ('+a5+" people):\n"
for(q=A.U(a4),p=q.k("X<1>"),q=q.k("cR<1,m>"),o=q.k("K.E"),n=x.s,v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
m=A.a([],n)
l=u.c
if(l!==D.zf)m.push(l===D.wV?"male":"female")
l=u.w
k=A.ag(a3,!0,!1,!1,!1).cE(l)
j=k==null?a2:k.b[1]
k=u.y
i=A.ag(a3,!0,!1,!1,!1).cE(k)
h=i==null?a2:i.b[1]
l=B.a.i(l)
i=l.length===0
if(!i){g=B.a.i(u.x)
g=g.length!==0?" in "+g:""
m.push("born "+l+g)}if(i&&B.a.i(u.x).length!==0)m.push("from "+B.a.i(u.x))
l=B.a.i(k)
if(l.length!==0)m.push("died "+l)
l=j!=null
if(l&&h==null)m.push("about "+(t-A.j0(j,a2,a2))+" years old")
if(l&&h!=null)m.push("lived about "+(A.j0(h,a2,a2)-A.j0(j,a2,a2))+" years")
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
m.push("child of "+l+k)}a0=A.A(new A.cR(new A.X(a4,new C.fIz(u,f),p),new C.fIA(),q),o)
if(a0.length!==0)m.push("children: "+B.d.aK(a0,", "))
l=m.length===0?"":" \u2014 "+B.d.aK(m,"; ")
l=r+("- "+u.b+l)
a1=B.a.i(u.r)
r=a1.length
if(r!==0){l+=". Notes: "+(r>600?B.a.aw(a1,0,600)+"\u2026":a1)
r=l}else r=l
r+="\n"}return B.a.i(r.charCodeAt(0)==0?r:r)},
ima(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=C.ajw(a0),d=e.length
if(d===0)return""
w=x.N
v=A.S(w,x.P)
for(u=0;t=e.length,u<t;e.length===d||(0,A.H)(e),++u){s=e[u]
v.n(0,s.a,s)}r=new C.fIG(v,e)
q=new C.fIE(v)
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
for(l=B.d.gad(e),k=new A.eo(l,new C.fIF(p,m));k.A();t=f){j=l.gN(0)
i=A.a([],w)
h=r.$1(j)
if(h!=null)i.push("married to "+v.h(0,h).b)
g=j.d
if(g!=null&&v.am(0,g)&&h!==g)i.push("child of "+v.h(0,g).b)
j=j.b
f=i.length===0?"":" \u2014 "+B.d.aK(i,", ")
f=t+("\u2022 "+j+f+"\n")}t+="\n"}return B.a.i(t.charCodeAt(0)==0?t:t)},
i6Q(d,e,f,g){var w,v,u=C.imb(d,e)
if(u<=0||f.length<=u)return new A.afX(!1,D.DX,f)
if(g.q(0,e.a))return new A.afX(!1,D.DX,f)
w=A.U(f).c
v=A.cF(f,0,A.ds(u,"count",x.S),w).d1(0)
return new A.afX(!0,A.cF(f,u,null,w).d1(0),v)},
i6R(d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=d5?d3.f:C.ajw(d3),d2=d1.length
if(d2===0)return D.hN4
w=x.N
v=A.S(w,x.P)
for(u=0;u<d1.length;d1.length===d2||(0,A.H)(d1),++u){t=d1[u]
v.bX(0,t.a,new C.djd(t))}s=new C.dju(v)
d2=x.dy
r=A.S(w,d2)
q=new C.djm(r)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
n=o.e
if(!s.$1(n)||n===o.a)continue
o=o.a
n.toString
q.$2(o,n)
q.$2(n,o)}m=new C.djl(r)
l=A.S(w,x.do)
for(p=new A.dv(v,v.r,v.e);p.A();){o=p.d
k=o.d
j=!0
if(s.$1(k)){i=o.a
if(k!==i){k.toString
j=m.$2(k,i)}}if(j)continue
J.bR(l.bX(0,k,new C.dje()),o)}h=new C.djk(s)
g=new C.djj(l,r)
p=v.$ti.k("ba<2>")
o=p.k("X<K.E>")
f=A.A(new A.X(new A.ba(v,p),new C.djf(h),o),o.k("K.E"))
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
a9=new C.djs(new C.djo(a1,a2,v,r,a3,l,d3,d4,a4,a5,a6),a8,A.S(p,d2),a7)
p=e.a
a9.$2(p,0)
for(o=new A.dv(v,v.r,v.e),j=a2.gamD(a2);o.A();){b0=o.d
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
b2=i}else b2=0}a9.$2(b0.a,b2)}b4=A.S(w,x.dO)
b5=A.a([],x.M)
b6=A.S(w,d2)
b7=new C.djc(a2,new C.djt(),b6,a3,b4,v,a4,a5,a6,b5)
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
b4.n(0,b8,new C.GO(o,new A.k(j.a+c2,j.b)))}for(d2=b5.length,c4=0;c4<d2;++c4){c5=b5[c4]
w=c5.b
b5[c4]=new C.L2(c5.a,new A.k(w.a+c2,w.b),c5.c,c5.d)}d2=b6.$ti.k("cx<1>")
d2=A.A(new A.cx(b6,d2),d2.k("K.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.H)(d2),++u){b8=d2[u]
o=b6.h(0,b8)
o.toString
b6.n(0,b8,o+c2)}c6=A.a([],x.dE)
a3.bM(0,new C.djg(c6,b4))
for(d2=new A.ce(a4,a4.$ti.k("ce<1,2>")).gad(0),w=x.g;d2.A();){c7=d2.d
c8=c7.a
c9=b6.h(0,c8)
if(c9==null)continue
o=A.a([],w)
for(j=J.aJ(c7.b);j.A();){i=j.gN(j)
if(b6.am(0,i)){d0=b6.h(0,i)
d0.toString
o.push(new A.k(d0,b4.h(0,i).b.b))}}for(j=B.d.gad(b5),i=new A.eo(j,new C.djh(c8));i.A();)o.push(j.gN(0).b)
if(o.length===0)continue
B.d.b_(o,new C.dji())
c6.push(new C.aLk(new A.k(c9,b4.h(0,c8).b.b+112),B.J,!1,o))}return new C.bhj(b4,c6,b5,c0+c2+24,c1+24,p,b6.h(0,p))},
hEx(d){var w=A.ag("(1[5-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(d)
return w==null?null:w.b[1]},
hxI(d,e,f,g,h,i,j,k,l,m,n){return new C.a0O(k,f,j,e,l,n,m,d,g,h,i,null)},
aEa(d,e,f,g,h,i,j){return new C.bl5(i,d,e,f,j,h,g,null)},
arN:function arN(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFH:function aFH(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
e2C:function e2C(d){this.a=d},
e2B:function e2B(d){this.a=d},
e2E:function e2E(d,e){this.a=d
this.b=e},
e2F:function e2F(d,e){this.a=d
this.b=e},
e2G:function e2G(d){this.a=d},
e2A:function e2A(d,e){this.a=d
this.b=e},
e2D:function e2D(d){this.a=d},
e2I:function e2I(d){this.a=d},
e2H:function e2H(d,e){this.a=d
this.b=e},
arH:function arH(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFE:function aFE(d,e,f){var _=this
_.d=$
_.e=d
_.f=!1
_.r=e
_.w=f
_.x=!1
_.c=_.a=_.y=null},
e22:function e22(d){this.a=d},
e20:function e20(d){this.a=d},
e21:function e21(d){this.a=d},
e23:function e23(d,e){this.a=d
this.b=e},
e1Y:function e1Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1p:function e1p(d){this.a=d},
e1q:function e1q(d,e){this.a=d
this.b=e},
e1H:function e1H(d){this.a=d},
e1F:function e1F(d){this.a=d},
e1G:function e1G(d,e){this.a=d
this.b=e},
e1I:function e1I(d){this.a=d},
e1J:function e1J(d,e){this.a=d
this.b=e},
e1X:function e1X(d,e){this.a=d
this.b=e},
e1E:function e1E(d){this.a=d},
e1D:function e1D(d){this.a=d},
e1C:function e1C(d,e){this.a=d
this.b=e},
e1U:function e1U(){},
e1V:function e1V(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e1T:function e1T(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e1N:function e1N(d){this.a=d},
e1O:function e1O(d,e,f){this.a=d
this.b=e
this.c=f},
e1M:function e1M(d,e){this.a=d
this.b=e},
e1P:function e1P(d,e){this.a=d
this.b=e},
e1K:function e1K(d,e){this.a=d
this.b=e},
e1L:function e1L(){},
e1Q:function e1Q(d,e){this.a=d
this.b=e},
e1R:function e1R(d){this.a=d},
e1S:function e1S(d,e){this.a=d
this.b=e},
e1W:function e1W(d,e){this.a=d
this.b=e},
e1d:function e1d(d,e){this.a=d
this.b=e},
e1e:function e1e(d,e){this.a=d
this.b=e},
e25:function e25(d,e,f){this.a=d
this.b=e
this.c=f},
e2_:function e2_(d,e,f){this.a=d
this.b=e
this.c=f},
e1Z:function e1Z(d){this.a=d},
e1f:function e1f(d){this.a=d},
e1g:function e1g(d){this.a=d},
e1h:function e1h(){},
e1i:function e1i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1m:function e1m(d,e){this.a=d
this.b=e},
e1l:function e1l(d,e){this.a=d
this.b=e},
e1k:function e1k(d){this.a=d},
e1n:function e1n(d,e){this.a=d
this.b=e},
e1j:function e1j(d){this.a=d},
e24:function e24(d){this.a=d},
e1z:function e1z(){},
e1A:function e1A(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1y:function e1y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1u:function e1u(d,e,f){this.a=d
this.b=e
this.c=f},
e1t:function e1t(d,e,f){this.a=d
this.b=e
this.c=f},
e1r:function e1r(d,e){this.a=d
this.b=e},
e1v:function e1v(d){this.a=d},
e1w:function e1w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1s:function e1s(d,e){this.a=d
this.b=e},
e1x:function e1x(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1B:function e1B(d,e){this.a=d
this.b=e},
e2c:function e2c(){},
e2d:function e2d(d,e){this.a=d
this.b=e},
e2e:function e2e(d){this.a=d},
e2f:function e2f(d,e){this.a=d
this.b=e},
e28:function e28(d){this.a=d},
e26:function e26(d,e){this.a=d
this.b=e},
e29:function e29(d,e){this.a=d
this.b=e},
e2a:function e2a(d,e){this.a=d
this.b=e},
e2b:function e2b(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2g:function e2g(d){this.a=d},
e27:function e27(d){this.a=d},
e1o:function e1o(d){this.a=d},
bhh:function bhh(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
dja:function dja(d){this.a=d},
dj9:function dj9(d,e){this.a=d
this.b=e},
djb:function djb(d){this.a=d},
dj8:function dj8(d,e){this.a=d
this.b=e},
fIB:function fIB(d,e){this.a=d
this.b=e},
fIC:function fIC(d){this.a=d},
fID:function fID(){},
fIz:function fIz(d,e){this.a=d
this.b=e},
fIA:function fIA(){},
fIG:function fIG(d,e){this.a=d
this.b=e},
fIH:function fIH(d){this.a=d},
fII:function fII(){},
fIE:function fIE(d){this.a=d},
fIF:function fIF(d,e){this.a=d
this.b=e},
L2:function L2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
GO:function GO(d,e){this.a=d
this.b=e},
bhj:function bhj(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
djd:function djd(d){this.a=d},
dju:function dju(d){this.a=d},
djm:function djm(d){this.a=d},
djn:function djn(){},
djl:function djl(d){this.a=d},
dje:function dje(){},
djk:function djk(d){this.a=d},
djj:function djj(d,e){this.a=d
this.b=e},
djf:function djf(d){this.a=d},
djo:function djo(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
djp:function djp(d){this.a=d},
djq:function djq(d){this.a=d},
djr:function djr(){},
djs:function djs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
djt:function djt(){},
djc:function djc(d,e,f,g,h,i,j,k,l,m){var _=this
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
djg:function djg(d,e){this.a=d
this.b=e},
djh:function djh(d){this.a=d},
dji:function dji(){},
aLk:function aLk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhk:function bhk(d,e){this.b=d
this.a=e},
djv:function djv(){},
djw:function djw(d){this.a=d},
djx:function djx(d){this.a=d},
djy:function djy(){},
bl6:function bl6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bgk:function bgk(d,e){this.b=d
this.a=e},
bz5:function bz5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
fni:function fni(d){this.a=d},
bom:function bom(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
eXX:function eXX(d){this.a=d},
eXW:function eXW(d,e){this.a=d
this.b=e},
a0O:function a0O(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aE8:function aE8(){var _=this
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.as=_.Q=_.z=null
_.at=1
_.ax=0
_.ay=!1
_.c=_.a=null},
dxA:function dxA(d,e){this.a=d
this.b=e},
dxz:function dxz(d){this.a=d},
dxx:function dxx(d){this.a=d},
dxy:function dxy(d){this.a=d},
dxJ:function dxJ(d){this.a=d},
dxK:function dxK(d){this.a=d},
dxI:function dxI(d,e){this.a=d
this.b=e},
dxL:function dxL(){},
dxO:function dxO(d){this.a=d},
dxH:function dxH(d,e){this.a=d
this.b=e},
dxN:function dxN(){},
dxP:function dxP(d){this.a=d},
dxG:function dxG(d,e){this.a=d
this.b=e},
dxQ:function dxQ(d){this.a=d},
dxF:function dxF(d){this.a=d},
dxR:function dxR(d){this.a=d},
dxE:function dxE(d){this.a=d},
dxS:function dxS(d){this.a=d},
dxD:function dxD(d){this.a=d},
dxT:function dxT(d){this.a=d},
dxC:function dxC(d){this.a=d},
dxU:function dxU(d){this.a=d},
dxB:function dxB(d,e){this.a=d
this.b=e},
dxM:function dxM(d){this.a=d},
aeT:function aeT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bl5:function bl5(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aeS:function aeS(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i
_.$ti=j},
bl4:function bl4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dxV:function dxV(d){this.a=d},
dxW:function dxW(d,e){this.a=d
this.b=e},
aE9:function aE9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aKn:function aKn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeU:function aeU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dy4:function dy4(d){this.a=d},
GK:function GK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
hsC(d){var w=d.dc,v=x.N
return w.j5(w,new C.cgj(),v,v)},
hZs(d){var w=d.bw
if(w>=0)return w
return 5},
hsE(d,e){var w,v=B.a.i(e.toLowerCase())
if(v.length===0)return null
w=C.hsC(d).h(0,v)
if(w==null||w.length===0)return null
return A.bm(w)},
hsD(d,e){var w=C.hsE(d,e)
if(w!=null&&w.ca(new A.Y(Date.now(),0,!1)))return!0
return!1},
hZt(d,e){var w,v,u,t,s=B.a.i(e.toLowerCase())
if(s.length===0)return
w=x.N
v=A.a4(C.hsC(d),w,w)
u=C.hsE(d,e)
t=u!=null&&u.ca(new A.Y(Date.now(),0,!1))?u:new A.Y(Date.now(),0,!1)
v.n(0,s,t.bO(A.dE(30,0,0,0,0,0).a).ac().al())
d.dc=v},
b1Z(d,e,f,g,h,i,j){var w=0,v=A.j(x.y),u,t
var $async$b1Z=A.e(function(k,l){if(k===1)return A.f(l,v)
for(;;)switch(w){case 0:if(j.w){u=!0
w=1
break}t=j.a
w=3
return A.b(A.lU(t,B.K0),$async$b1Z)
case 3:if(l){u=!0
w=1
break}u=A.lu(!1,f,t,!1,g.length!==0?g:"Subscribe for Family Tree access \u2014 create trees and upload photos (30 days).",B.K0,i)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b1Z,v)},
cgj:function cgj(){},
hZq(){var w,v=$.o8(),u=J.eI(8,x.N)
for(w=0;w<8;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i4(u)},
Jw(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$Jw=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$Jw)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_family_tree_backup_codes_v1",null,!1,B.bP),$async$Jw)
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
return A.i($async$Jw,v)},
a8S(d){return C.hZr(d)},
hZr(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$a8S=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$a8S)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iP("ngmy_family_tree_backup_codes_v1",A.J(["codes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d3,null),$async$a8S)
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
return A.i($async$a8S,v)},
cgi(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m
var $async$cgi=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:n=B.a.i(d.toLowerCase())
if(n.length===0){u=null
w=1
break}m=J
w=3
return A.b(C.Jw(),$async$cgi)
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
return A.i($async$cgi,v)},
OG(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n
var $async$OG=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=null
w=1
break}w=3
return A.b(C.cgi(d),$async$OG)
case 3:t=f
w=t!=null?4:5
break
case 4:w=6
return A.b(C.Jw(),$async$OG)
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
return A.b(C.a8S(s),$async$OG)
case 9:case 8:u=t
w=1
break
case 5:n=C.hZq()
w=10
return A.b(C.Jw(),$async$OG)
case 10:s=f
J.aN(s,n,A.J(["email",B.a.i(d.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=11
return A.b(C.a8S(s),$async$OG)
case 11:u=n
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$OG,v)},
b1Y(d){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b1Y=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d.toLowerCase())
if(j.length===0){w=1
break}w=3
return A.b(C.Jw(),$async$b1Y)
case 3:t=f
for(s=J.dm(t),r=s.gdT(t),r=r.d1(r),q=r.length,p=x.f,o=!1,n=0;n<r.length;r.length===q||(0,A.H)(r),++n){m=r[n]
l=m.b
if(p.b(l)){k=J.t(l,"email")
k=B.a.i(J.l(k==null?"":k).toLowerCase())===j}else k=!1
if(k){s.U(t,m.a)
o=!0}}w=o?4:5
break
case 4:w=6
return A.b(C.a8S(t),$async$b1Y)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$b1Y,v)},
a8T(d,e,f){var w=0,v=A.j(x.H),u
var $async$a8T=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(f||B.a.i(d).length===0){w=1
break}w=6
return A.b(C.arM(d,e),$async$a8T)
case 6:w=h?3:5
break
case 3:w=7
return A.b(C.OG(d),$async$a8T)
case 7:w=4
break
case 5:w=8
return A.b(C.b1Y(d),$async$a8T)
case 8:case 4:case 1:return A.h(u,v)}})
return A.i($async$a8T,v)},
arG(d,e,f,g,h,i){var w=0,v=A.j(x.y),u,t,s,r,q,p,o
var $async$arG=A.e(function(j,k){if(j===1)return A.f(k,v)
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
return A.b(C.arM(f,e),$async$arG)
case 5:k=!k
case 4:if(k){u=!1
w=1
break}w=6
return A.b(A.cg(),$async$arG)
case 6:if(!k){u=!1
w=1
break}o=J
w=7
return A.b(C.Jw(),$async$arG)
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
return A.i($async$arG,v)},
b1X(d,e){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$b1X=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=B.a.i(d).toUpperCase()
if(r.length===0||r==="ADMIN-LOCAL"){u=!0
w=1
break}w=3
return A.b(A.cg(),$async$b1X)
case 3:if(!g){u=!1
w=1
break}q=J
w=4
return A.b(C.Jw(),$async$b1X)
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
return A.i($async$b1X,v)},
hZu(){var w,v=$.o8(),u=J.eI(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i4(u)},
arJ(d,e){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$arJ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$arJ)
case 3:if(!g){u=null
w=1
break}t=C.hZu()
w=4
return A.b(A.WL(),$async$arJ)
case 4:s=g
r=B.dX.aM(B.S.au(d.fz(),null))
r=B.cO.gcl().aM(r)
q=e?999:2
J.aN(s,t,A.J(["ownerEmail",d.b,"code",d.a,"payload",r,"usesRemaining",q,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(A.a8U(s),$async$arJ)
case 5:p=e?999:2
u=new A.a1V("NGMYFTSYNC2|"+t,t,p)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arJ,v)},
arI(d){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$arI=A.e(function(e,a0){if(e===1)return A.f(a0,v)
for(;;)switch(w){case 0:g=B.a.i(d)
if(g.length===0){u=null
w=1
break}w=3
return A.b(A.WL(),$async$arI)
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
return A.b(C.b1X(J.l(l==null?"":l),j),$async$arI)
case 4:if(!a0)$.am.$1("[family tree qr stash] owner code inactive; allowing stash restore")
m=m.h(n,"payload")
t=J.l(m==null?"":m)
if(J.aa(t)===0){u=null
w=1
break}s=null
try{r=B.cf.cF(0,B.cN.aM(t))
s=C.hsF(r)}catch(f){q=A.ac(f)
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
return A.b(A.a8U(p),$async$arI)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arI,v)},
hsF(d){var w,v,u,t,s=null
try{w=B.S.aN(0,d,s)
if(!x.f.b(w))return s
u=J.t(w,"marker")
if(J.l(u==null?"":u)!=="ngmyFamilyTreeSync")return s
u=C.hZw(A.a4(w,x.N,x.z))
return u}catch(t){v=A.ac(t)
$.am.$1("[family tree sync] parse: "+A.v(v))
return s}},
hbp(d){var w=0,v=A.j(x.m),u,t,s
var $async$hbp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(B.a.Z(s,"NGMYFTSYNC2|")){t=s.split("|")
if(t.length>=2){u=C.arI(t[1])
w=1
break}u=null
w=1
break}u=C.hsF(s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hbp,v)},
hZw(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.h(0,"code"),h=J.l(i==null?"":i)
i=d.h(0,"ownerEmail")
w=J.l(i==null?"":i)
if(h.length===0||w.length===0)return null
v=d.h(0,"trees")
i=x.j
if(i.b(v)){u=J.cJ(v,x.f)
u=A.ct(u,new C.cgl(),u.$ti.k("K.E"),x.k)
t=A.a0(u).k("X<K.E>")
s=A.A(new A.X(u,new C.cgm(),t),t.k("K.E"))}else s=A.a([],x._)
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
n=A.ct(n,new C.cgn(),n.$ti.k("K.E"),o)
k=A.a0(n).k("X<K.E>")
j=A.A(new A.X(n,new C.cgo(),k),k.k("K.E"))
if(j.length!==0)q.n(0,m,j)}return new C.arK(h,w,s,r,q)},
arM(d,e){var w=0,v=A.j(x.y),u,t
var $async$arM=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=!1
w=1
break}if(T.Ox(e,d)){u=!0
w=1
break}t=J
w=3
return A.b(C.Bt(d),$async$arM)
case 3:u=t.cM(g)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arM,v)},
cgu(d){var w=0,v=A.j(x.bC),u,t,s
var $async$cgu=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=J
w=3
return A.b(C.Bt(d),$async$cgu)
case 3:t=s.b9(f,new C.cgv(),x.cs)
t=A.A(t,t.$ti.k("ak.E"))
B.d.b_(t,new C.cgw())
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cgu,v)},
WM(d,e,f,g){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m
var $async$WM=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:if(B.a.i(e).length===0){u=null
w=1
break}t=!f
m=t
if(m){w=3
break}else i=m
w=4
break
case 3:w=5
return A.b(C.arM(e,d),$async$WM)
case 5:i=!i
case 4:if(i){u=null
w=1
break}w=t?6:8
break
case 6:w=9
return A.b(C.OG(e),$async$WM)
case 9:s=i
if(s==null){u=null
w=1
break}w=7
break
case 8:s="ADMIN-LOCAL"
case 7:w=10
return A.b(C.Bt(e),$async$WM)
case 10:r=i
if(g!=null&&B.a.i(g).length!==0){t=J.dM(r,new C.cgs(g))
r=A.A(t,t.$ti.k("K.E"))}t=J.a2(r)
if(t.gar(r)){u=null
w=1
break}t=t.dW(r,new C.cgt(e),x.k)
r=A.A(t,t.$ti.k("ak.E"))
q=A.S(x.N,x.d)
t=r.length,p=0
case 11:if(!(p<r.length)){w=13
break}o=r[p].a
w=14
return A.b(C.LY(e,o),$async$WM)
case 14:n=i
if(J.cM(n))q.n(0,o,n)
case 12:r.length===t||(0,A.H)(r),++p
w=11
break
case 13:u=new C.arK(s,B.a.i(e.toLowerCase()),r,new A.Y(Date.now(),0,!1),q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$WM,v)},
b21(d,e,f,g){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$b21=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WM(d,e,f,g),$async$b21)
case 3:q=i
if(q==null){u=null
w=1
break}t=g!=null&&q.c.length!==0?B.d.gH(q.c).b:"all-family-trees"
s=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
s=A.aF(t,s,"_")
r=q.a
u=A.LX(A.aeD(q.fz(),null,"  "),"ngmy-family-trees-"+s.toLowerCase()+"-"+r+".ngmy.json",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b21,v)},
b20(d,e,f,g){var w=0,v=A.j(x.eo),u,t,s,r
var $async$b20=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WM(d,e,f,g),$async$b20)
case 3:r=i
if(r==null){u=null
w=1
break}w=4
return A.b(C.arJ(r,f),$async$b20)
case 4:t=i
if(t==null){u=null
w=1
break}s=t.a
u=new A.aIk(r.a,s,t.c)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b20,v)},
WN(d,e,f,a0){var w=0,v=A.j(x.gG),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$WN=A.e(function(a1,a2){if(a1===1)return A.f(a2,v)
for(;;)switch(w){case 0:w=3
return A.b(C.hbp(a0),$async$WN)
case 3:g=a2
if(g==null){u=null
w=1
break}t=B.a.Z(B.a.i(a0),"NGMYFTSYNC2|")
s=g.b
r=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
w=!t?4:5
break
case 4:w=6
return A.b(C.arG(g.a,d,e,f,s,r),$async$WN)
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
return A.b(C.bED(e,j),$async$WN)
case 12:case 11:w=13
return A.b(C.aje(e,j,s),$async$WN)
case 13:h=n.h(0,i)
w=h!=null&&J.cM(h)?14:15
break
case 14:w=16
return A.b(C.BC(e,i,h),$async$WN)
case 16:case 15:++m
l+=j.f.length
case 8:p.length===o||(0,A.H)(p),++k
w=7
break
case 9:if(m===0){u=null
w=1
break}u=new A.bs6(l,m,q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$WN,v)},
arK:function arK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cgq:function cgq(){},
cgr:function cgr(){},
cgp:function cgp(){},
cgl:function cgl(){},
cgm:function cgm(){},
cgn:function cgn(){},
cgo:function cgo(){},
cgv:function cgv(){},
cgw:function cgw(){},
cgs:function cgs(d){this.a=d},
cgt:function cgt(d){this.a=d},
hkI(d,e,f,g,h,i,j){var w=j.a
if(w.length===0)return A.fy(null,x.H)
return A.iy(d,new C.arL(w,e,g,i,f,h,null),!0,null,x.H)},
dj7(d,e,f,g,h,i,j,k){return new C.bhg(i,e,k,j,g,f,h,d,null)},
arL:function arL(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFG:function aFG(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
e2p:function e2p(d){this.a=d},
e2q:function e2q(d,e,f){this.a=d
this.b=e
this.c=f},
e2u:function e2u(d,e){this.a=d
this.b=e},
e2v:function e2v(d){this.a=d},
e2m:function e2m(d){this.a=d},
e2n:function e2n(d,e){this.a=d
this.b=e},
e2o:function e2o(d,e){this.a=d
this.b=e},
e2t:function e2t(d){this.a=d},
e2s:function e2s(d,e){this.a=d
this.b=e},
e2r:function e2r(){},
e2x:function e2x(d){this.a=d},
e2y:function e2y(d,e){this.a=d
this.b=e},
e2w:function e2w(d,e){this.a=d
this.b=e},
djz:function djz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhi:function bhi(d,e,f){this.d=d
this.e=e
this.a=f},
ae6:function ae6(d,e,f){this.c=d
this.d=e
this.a=f},
bhg:function bhg(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
bhl:function bhl(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a15:function a15(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aFF:function aFF(){var _=this
_.d=!1
_.c=_.a=_.e=null},
e2h:function e2h(d,e){this.a=d
this.b=e},
e2i:function e2i(d){this.a=d},
e2j:function e2j(d){this.a=d},
e2k:function e2k(d){this.a=d},
e2l:function e2l(d){this.a=d},
a16:function a16(d){this.a=d},
bmx:function bmx(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
e2z:function e2z(d,e){this.a=d
this.b=e},
b0p(d,e){return new C.b0o(d,e,null)},
b0o:function b0o(d,e,f){this.c=d
this.d=e
this.a=f},
ioD(d){if(!(d!=null&&B.a.Z(d,"ngmy:thumb:")))return null
return B.a.aZ(d,11)},
iwO(d){return A.bW(B.L,null,new C.h01(new C.uk(A.Q(d).ax.a===B.H)),d,!0,!0,!0,null,!1,!1,x.N)},
huz(d,e){return new C.auC(e,d,null)},
aSS(d,e,f,g,h,i,j){var w=C.ioD(i)
if(w!=null)return A.bB(e,new A.a6(j,f,new C.a7X(w,!0,null),null),B.ap)
return A.aSg(e,B.c1,f,g,h,i,j)},
mi:function mi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a7X:function a7X(d,e,f){this.c=d
this.d=e
this.a=f},
bmb:function bmb(d,e){var _=this
_.e=_.d=$
_.dG$=d
_.bh$=e
_.c=_.a=null},
dOL:function dOL(d){this.a=d},
dOM:function dOM(){},
dON:function dON(d,e){this.a=d
this.b=e},
bma:function bma(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
h01:function h01(d){this.a=d},
h00:function h00(d,e){this.a=d
this.b=e},
h0_:function h0_(d,e){this.a=d
this.b=e},
h_Z:function h_Z(d,e){this.a=d
this.b=e},
auC:function auC(d,e,f){this.c=d
this.d=e
this.a=f},
cpH:function cpH(d,e){this.a=d
this.b=e},
aNH:function aNH(){},
iwz(d){var w=null
return A.cp(w,w,!0,w,new C.h_p(),d,w,!0,!0,x.e2)},
ixP(d,e,f,g,h){var w=null
return A.cp(w,w,!0,w,new C.h6T(h,g,f,e),d,w,!0,!0,x.N)},
iwB(d,e){var w=null
return A.cp(w,w,!0,w,new C.h_t(e),d,w,!0,!0,x.dY)},
iwA(d){var w=null
return A.cp(w,w,!0,w,new C.h_s(),d,w,!0,!0,x.c5)},
aVP:function aVP(d,e){this.a=d
this.b=e},
aVO:function aVO(d){this.a=d},
aTS:function aTS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h_p:function h_p(){},
h6T:function h6T(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h_t:function h_t(d){this.a=d},
h_s:function h_s(){},
a_J:function a_J(d,e){this.c=d
this.a=e},
aAY:function aAY(){var _=this
_.d=$
_.c=_.a=_.e=null},
daH:function daH(d){this.a=d},
daI:function daI(d){this.a=d},
daG:function daG(d,e){this.a=d
this.b=e},
daJ:function daJ(d){this.a=d},
daK:function daK(d){this.a=d},
a_I:function a_I(d){this.a=d},
aAX:function aAX(){this.d=$
this.c=this.a=null},
daD:function daD(d){this.a=d},
daE:function daE(d){this.a=d},
daF:function daF(d){this.a=d},
a_8:function a_8(d){this.a=d},
azz:function azz(){var _=this
_.r=_.f=_.e=_.d=$
_.w="each"
_.c=_.a=null},
cHX:function cHX(){},
cI2:function cI2(d){this.a=d},
cI3:function cI3(d){this.a=d},
cI4:function cI4(d){this.a=d},
cI1:function cI1(){},
cI5:function cI5(d){this.a=d},
cI6:function cI6(d){this.a=d},
cI0:function cI0(){},
cI7:function cI7(d,e){this.a=d
this.b=e},
cI_:function cI_(d,e){this.a=d
this.b=e},
cHY:function cHY(d,e){this.a=d
this.b=e},
cI8:function cI8(d){this.a=d},
cHZ:function cHZ(){},
cI9:function cI9(d){this.a=d},
a2T:function a2T(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
byY:function byY(){this.d=$
this.c=this.a=null},
fmO:function fmO(d,e){this.a=d
this.b=e},
fmP:function fmP(d){this.a=d},
fmQ:function fmQ(d,e){this.a=d
this.b=e},
ad7:function ad7(d,e){this.a=d
this.b=e},
Gy:function Gy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
byW:function byW(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fmM:function fmM(d,e){this.a=d
this.b=e},
azs:function azs(d,e){this.c=d
this.a=e},
byX:function byX(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fmN:function fmN(d){this.a=d},
byV:function byV(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aPJ:function aPJ(){},
aPK:function aPK(){},
bGB(d,e,f,g){var w,v=null,u=Math.abs(d),t=B.h.bb(u),s=B.n.D(B.h.R((u-t)*100),0,99),r=d<0?"-":"",q=A.pp(B.n.v(t),A.ag("(\\d{1,3})(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new C.fYG(),v),p=f?34:16,o=f?18:12,n=A.a([],x.R)
if(r.length!==0)n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p*0.7,v,v,g,v,v,!0,v,v,v,v,v,v,v,v),r))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.82),v,v,v,v,v,v,v,v,o,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),"$"))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p,v,v,g,v,1.05,!0,v,-0.6,v,v,v,v,v,v),q))
w=B.a.b3(B.n.v(s),2,"0")
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.88),v,v,v,v,v,v,v,v,o,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),"."+w))
return A.KA(A.cY(n,v,v,v,v,v,v,v,v,v,v),v,v,v,v)},
aSz(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aSz=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(new A.iv().lB(85,1280,B.f4),$async$aSz)
case 3:m=e
if(m==null){u=null
w=1
break}t=5
w=8
return A.b(m.fO(),$async$aSz)
case 8:r=e
if(J.aa(r)===0){u=null
w=1
break}q=C.huy()
w=9
return A.b(C.cpG(q,r),$async$aSz)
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
return A.i($async$aSz,v)},
aSQ(d,e){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aSQ=A.e(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d==null?null:B.a.i(d)
if(g==null||g.length===0){u=null
w=1
break}i=B.a.Z(g,"ngmy:ws-thumb:")
if(i){u=C.cpD(g)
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
return A.b(A.Hq(p,!0,null,o).d5(0,B.fN),$async$aSQ)
case 9:n=a1
w=10
return A.b(n.li(),$async$aSQ)
case 10:m=a1
w=11
return A.b(m.b.hu(B.h5),$async$aSQ)
case 11:l=a1
m.b.t()
if(l==null){w=8
break}i=J.eO(B.dH.gaT(l))
k="data:image/png;base64,"+B.cO.gcl().aM(i)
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
return A.i($async$aSQ,v)},
fYG:function fYG(){},
uk:function uk(d){this.a=d},
auB:function auB(d,e,f){this.c=d
this.d=e
this.a=f},
aH8:function aH8(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
eV6:function eV6(d,e){this.a=d
this.b=e},
eUY:function eUY(d){this.a=d},
eUZ:function eUZ(d){this.a=d},
eV4:function eV4(d,e){this.a=d
this.b=e},
eV3:function eV3(d,e){this.a=d
this.b=e},
eV0:function eV0(d,e){this.a=d
this.b=e},
eV_:function eV_(d,e){this.a=d
this.b=e},
eV1:function eV1(d){this.a=d},
eV2:function eV2(d,e){this.a=d
this.b=e},
eV5:function eV5(d,e){this.a=d
this.b=e},
eUT:function eUT(d,e){this.a=d
this.b=e},
eUX:function eUX(d){this.a=d},
eUW:function eUW(d,e){this.a=d
this.b=e},
eUV:function eUV(d){this.a=d},
eV7:function eV7(d,e){this.a=d
this.b=e},
eV8:function eV8(d,e){this.a=d
this.b=e},
eUU:function eUU(d,e){this.a=d
this.b=e},
hII(d,e,f){var w="thumbnailPath",v=e.aj()
if(f!=null&&f.length!==0)v.n(0,w,f)
else v.U(0,w)
return A.J(["type","ngmy_worksheet_project_v1","ownerEmail",B.a.i(d),"exportedAt",new A.Y(Date.now(),0,!1).ac().al(),"project",v],x.N,x.z)},
fYH(d,e,f){var w=0,v=A.j(x.N),u
var $async$fYH=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:u=B.S.au(C.hII(e,f,f.c),null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fYH,v)},
bGD(d,e){var w=0,v=A.j(x.N),u,t,s,r
var $async$bGD=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=C
w=4
return A.b(C.fYH(!0,d,e),$async$bGD)
case 4:w=3
return A.b(r.auz(g,d,e.a),$async$bGD)
case 3:s=g
if(s!=null){u=s.a
w=1
break}t=B.dX.aM(B.S.au(C.hII(d,e,null),null))
u="NGMY_WS:"+B.kG.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGD,v)},
hzb(d){var w,v=d.z,u=v==null?null:B.a.i(v)
if(u!=null&&u.length!==0)return u
v=d.d
w=v==null?null:B.a.i(v)
if(w!=null&&w.length!==0)return w
return null},
hkl(d){var w,v,u,t="ngmy_worksheet_project_v1",s=B.a.i(d)
if(J.aa(s)===0)return!1
if(J.dw(s,"NGMYWSSYNC2|"))return!0
if(J.dw(s,"NGMY_WS:"))return!0
if(J.er(s,t))return!0
if(J.dw(s,"{"))try{w=B.S.aN(0,s,null)
if(x.f.b(w)){v=J.t(w,"type")
v=J.l(v==null?"":v)===t}else v=!1
if(v)return!0}catch(u){}return!1},
iuk(d){var w,v,u,t=C.hzb(d)
if(t==null)return null
if(C.hkl(t))return t
w=B.a.cd(t,"NGMYWSSYNC2|")
if(w>=0){v=B.a.i(B.a.aZ(t,w))
if(C.hkl(v))return v}u=B.a.cd(t,"NGMY_WS:")
if(u>=0){v=B.a.i(B.a.aZ(t,u))
if(C.hkl(v))return v}return null},
hkk(d){var w,v,u,t,s,r=null,q=B.a.i(d)
if(J.aa(q)===0)return r
if(J.dw(q,"NGMYWSSYNC2|"))return r
try{w=null
t=x.a
if(J.dw(q,"NGMY_WS:")){v=B.cf.cF(0,B.cN.aM(J.oa(q,8)))
w=t.a(B.S.aN(0,v,r))}else w=t.a(B.S.aN(0,q,r))
t=J.t(w,"type")
if(J.l(t==null?"":t)!=="ngmy_worksheet_project_v1")return r
u=J.t(w,"project")
if(!x.f.b(u))return r
t=C.he_(A.a4(u,x.N,x.z))
return t}catch(s){return r}},
bGC(d){var w=0,v=A.j(x.o),u,t,s,r
var $async$bGC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.a.i(d)
w=B.a.Z(r,"NGMYWSSYNC2|")?3:4
break
case 3:t=r.split("|")
w=t.length>=2?5:6
break
case 5:w=7
return A.b(C.auy(t[1]),$async$bGC)
case 7:s=f
if(s!=null&&B.a.i(s).length!==0){u=C.hkk(s)
w=1
break}case 6:u=null
w=1
break
case 4:u=C.hkk(r)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGC,v)},
hkj(d){var w=B.n.v(1000*Date.now()),v=d.b
if(B.a.i(v).length===0)v="Shared project"
return new C.lX(w,v,d.c,d.d,new A.Y(Date.now(),0,!1))},
bG7(){var w=0,v=A.j(x.o),u,t
var $async$bG7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.Me(),$async$bG7)
case 3:t=e
if(t==null||B.a.i(t).length===0){u=null
w=1
break}u=C.hkk(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bG7,v)},
hJJ(d,e,f,g){return A.bW(B.L,null,new C.h6G(f,g,e),d,!0,!0,!0,null,!1,!1,x.H)},
h6G:function h6G(d,e,f){this.a=d
this.b=e
this.c=f},
afa:function afa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eVa:function eVa(d,e){this.a=d
this.b=e},
eVb:function eVb(d,e){this.a=d
this.b=e},
eVc:function eVc(d,e){this.a=d
this.b=e},
eVd:function eVd(d,e){this.a=d
this.b=e},
eV9:function eV9(d){this.a=d},
auv:function auv(d,e,f){this.c=d
this.d=e
this.a=f},
bnS:function bnS(){var _=this
_.c=_.a=_.e=_.d=null},
eUO:function eUO(d,e){this.a=d
this.b=e},
eUP:function eUP(d){this.a=d},
eUQ:function eUQ(d){this.a=d},
auA:function auA(d){this.a=d},
aH7:function aH7(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
eUS:function eUS(d){this.a=d},
eUR:function eUR(d){this.a=d},
i1u(d,e,f,g,h){return new C.Pj(h,g,d,e,f,null)},
aM7:function aM7(d,e){this.a=d
this.b=e},
Pj:function Pj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aH9:function aH9(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=0
_.c=_.a=null},
eVA:function eVA(){},
eVw:function eVw(d,e){this.a=d
this.b=e},
eVx:function eVx(d){this.a=d},
eVh:function eVh(d){this.a=d},
eVf:function eVf(d){this.a=d},
eVg:function eVg(d){this.a=d},
eVq:function eVq(d,e){this.a=d
this.b=e},
eVn:function eVn(d,e){this.a=d
this.b=e},
eVo:function eVo(d,e){this.a=d
this.b=e},
eVp:function eVp(d,e,f){this.a=d
this.b=e
this.c=f},
eVl:function eVl(d,e,f){this.a=d
this.b=e
this.c=f},
eVj:function eVj(d){this.a=d},
eVk:function eVk(d){this.a=d},
eVm:function eVm(d){this.a=d},
eVD:function eVD(d){this.a=d},
eVC:function eVC(d){this.a=d},
eVE:function eVE(d){this.a=d},
eVB:function eVB(d){this.a=d},
eVe:function eVe(d){this.a=d},
eVi:function eVi(d,e){this.a=d
this.b=e},
eVz:function eVz(d,e){this.a=d
this.b=e},
eVy:function eVy(d,e){this.a=d
this.b=e},
eVt:function eVt(d){this.a=d},
eVu:function eVu(d){this.a=d},
eVv:function eVv(d,e){this.a=d
this.b=e},
eVs:function eVs(d,e){this.a=d
this.b=e},
eVr:function eVr(d,e,f){this.a=d
this.b=e
this.c=f},
bAI:function bAI(){},
Bg(d){var w,v=B.a.i(d.toLowerCase())
if(v.length===0)return""
w=A.ag("[^a-z0-9@._+-]",!0,!1,!1,!1)
return A.aF(v,w,"_")},
ahK(d,e,f){return C.ii0(d,e,f)},
ii0(d,e,f){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o
var $async$ahK=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(d.aE("String",e,f),$async$ahK)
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
return A.i($async$ahK,v)},
ahJ(d,e){return C.ii_(d,e)},
ii_(d,e){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$ahJ=A.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.U(0,e),$async$ahJ)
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
return A.i($async$ahJ,v)},
igO(d,e){var w,v,u=e==null?null:B.a.i(e)
if(u!=null&&u.length!==0)return d.U8(u)
w=d.c
v=w==null?null:B.a.i(w)
if(v!=null&&v.length!==0)return d
return d},
bDw(d){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$bDw=A.e(function(e,f){if(e===1)return A.f(f,v)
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
return A.b(C.b4Y(q),$async$bDw)
case 5:s=f
if(s!=null){u=s
w=1
break}w=6
return A.b(C.aSQ(q,!1),$async$bDw)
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
return A.i($async$bDw,v)},
hQ4(d){var w,v,u,t,s,r="unitLabel",q="each",p=A.aT(d.h(0,"price")),o=p==null?null:p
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
he_(d){var w,v,u,t,s=d.h(0,"items"),r=A.a([],x.C)
if(x.j.b(s)){w=J.cJ(s,x.f)
w=A.ct(w,new C.cHf(),w.$ti.k("K.E"),x.Q)
v=A.a0(w).k("X<K.E>")
r=A.A(new A.X(w,new C.cHg(),v),v.k("K.E"))}w=d.h(0,"id")
w=J.l(w==null?"":w)
v=d.h(0,"name")
v=J.l(v==null?"":v)
u=d.h(0,"thumbnailPath")
u=u==null?null:J.l(u)
t=d.h(0,"createdAt")
t=A.bm(J.l(t==null?"":t))
return new C.lX(w,v,u,r,t==null?new A.Y(Date.now(),0,!1):t)},
im5(d){var w=d==null?"":d
switch(w.toLowerCase()){case"male":case"m":return D.wV
case"female":case"f":return D.oB
default:return D.zf}},
hF6(d){switch(d.a){case 0:return"male"
case 1:return"female"
case 2:return"unknown"}},
hoy(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"id")
i=J.l(i==null?"":i)
w=d.h(0,"name")
w=J.l(w==null?"":w)
v=d.h(0,"gender")
v=C.im5(v==null?j:J.l(v))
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
im7(d){var w=d==null?"":d
switch(w.toLowerCase()){case"editor":return D.Pu
case"viewer":return D.kT
default:return D.uT}},
im8(d){switch(d.a){case 1:return"editor"
case 2:return"viewer"
case 0:return"owner"}},
Hr(d,e){var w=B.a.i(d.x)
if(w.length!==0)return B.a.i(w.toLowerCase())
return B.a.i(e.toLowerCase())},
aRy(d,e){return B.a.i(e.toLowerCase())===C.Hr(d,e)&&d.y!==D.kT},
uy(d,e){var w,v=d.y
if(v===D.kT)return!1
w=B.a.i(e.toLowerCase())
if(w===C.Hr(d,e))return!0
if(v===D.Pu)return!0
v=d.e
return new A.O(v,A.hkp(),A.U(v).k("O<1,m>")).q(0,w)},
ils(d){return J.dM(d,new C.fHu()).gI(0)},
h7r(d){var w=0,v=A.j(x.y),u,t
var $async$h7r=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=J
w=3
return A.b(C.Bt(d),$async$h7r)
case 3:u=t.uN(f,new C.h7s(d))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h7r,v)},
bED(d,e){var w=0,v=A.j(x.H),u,t
var $async$bED=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Bt(d),$async$bED)
case 3:t=g
if(J.uN(t,new C.fEU(e))){w=1
break}if(C.ils(t)>=2)throw A.V(A.bd("You can only keep 2 shared family trees. Remove one before importing another."))
case 1:return A.h(u,v)}})
return A.i($async$bED,v)},
amQ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.h(0,"members"),g=A.a([],x.u),f=x.j
if(f.b(h)){w=J.cJ(h,x.f)
w=A.ct(w,new C.bTw(),w.$ti.k("K.E"),x.P)
v=A.a0(w).k("X<K.E>")
g=A.A(new A.X(w,new C.bTx(),v),v.k("K.E"))}u=d.h(0,"collaboratorEmails")
if(f.b(u)){w=J.b9(u,new C.bTy(),x.N)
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
n=C.im7(n==null?null:J.l(n))
m=A.a([],x.Y)
f=J.aJ(f.b(d.h(0,"games"))?f.a(d.h(0,"games")):B.bK)
l=x.f
k=x.N
j=x.z
while(f.A()){i=f.gN(f)
if(l.b(i))m.push(A.a4(i,k,j))}return new C.ld(w,v,s,!r,t,g,q,p,o,n,m)},
hFl(d){var w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aF(d.toUpperCase(),w,"")
w=v.length
if(w===0)return"TREE"
return w<=8?v:B.a.aw(v,0,8)},
DV(d){var w=0,v=A.j(x.gk),u,t,s,r,q,p,o,n,m,l
var $async$DV=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.SX(d),$async$DV)
case 3:l=f
if(l.length===0){u=A.a([],x.D)
w=1
break}w=4
return A.b(A.aB(),$async$DV)
case 4:t=f
w=5
return A.b(t.a7V(0),$async$DV)
case 5:w=6
return A.b(C.fuV(t,l),$async$DV)
case 6:s=f
if(J.cM(s)){u=s
w=1
break}r=B.a.gY(B.a.i(l.toLowerCase()))
q=t.a
p=J.a2(q)
o=A.aZ(p.h(q,"ngmy_worksheets_projects_v2_"+Math.abs(r)))
w=o!=null&&o.length!==0?7:8
break
case 7:n=C.hzT(o)
w=n.length!==0?9:10
break
case 9:w=11
return A.b(C.po(l,n),$async$DV)
case 11:u=n
w=1
break
case 10:case 8:m=A.aZ(p.h(q,"ngmy_worksheets_projects_v1_"+Math.abs(B.a.gY(l))))
w=m!=null&&m.length!==0?12:13
break
case 12:n=C.hzT(m)
w=n.length!==0?14:15
break
case 14:w=16
return A.b(C.po(l,n),$async$DV)
case 16:u=n
w=1
break
case 15:case 13:u=A.a([],x.D)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$DV,v)},
fuV(d,e){return C.ie8(d,e)},
ie8(a8,a9){var w=0,v=A.j(x.gk),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$fuV=A.e(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a8.a
a4=J.a2(a3)
a5=A.aZ(a4.h(a3,"ngmy_worksheets_index_v3_"+C.Bg(a9)))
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
break}m=A.aZ(a4.h(a3,"ngmy_worksheet_item_v3_"+C.Bg(a9)+"_"+n))
if(m==null||m.length===0){w=7
break}t=10
l=B.S.aN(0,m,null)
if(!a0.b(l)){w=7
break}k=C.he_(A.a4(l,e,d))
w=k.a.length!==0&&k.b.length!==0?13:14
break
case 13:j=A.aZ(a4.h(a3,"ngmy_worksheet_thumb_v3_"+C.Bg(a9)+"_"+n))
i=C.igO(k,j)
a1=i.c
h=a1==null?null:B.a.i(a1)
w=h!=null&&B.a.Z(h,"data:image")?15:16
break
case 15:w=17
return A.b(C.b4Y(h),$async$fuV)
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
case 8:J.T6(q,new C.fuW())
if(p&&J.aa(q)!==0)C.po(a9,q)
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
return A.i($async$fuV,v)},
bF5(d,e){var w=0,v=A.j(x.o),u,t,s,r,q,p
var $async$bF5=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.SX(d),$async$bF5)
case 3:r=g
q=B.a.i(e)
if(r.length===0||q.length===0){u=null
w=1
break}p=J
w=4
return A.b(C.DV(r),$async$bF5)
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
return A.i($async$bF5,v)},
hzT(d){var w,v,u,t
try{w=B.S.aN(0,d,null)
if(!x.j.b(w)){v=A.a([],x.D)
return v}v=J.cJ(w,x.f)
v=A.ct(v,new C.fqf(),v.$ti.k("K.E"),x.fA)
u=A.a0(v).k("X<K.E>")
v=A.A(new A.X(v,new C.fqg(),u),u.k("K.E"))
B.d.b_(v,new C.fqh())
return v}catch(t){v=A.a([],x.D)
return v}},
po(d,e){return C.iwp(d,e)},
iwp(b2,b3){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$po=A.e(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.SX(b2),$async$po)
case 3:a8=b5
if(J.aa(a8)===0){u=!1
w=1
break}w=4
return A.b(A.aB(),$async$po)
case 4:r=b5
q=A.a([],x.s)
t=6
a2=C.Bg(a8)
p=A.aZ(J.t(r.a,"ngmy_worksheets_index_v3_"+a2))
w=p!=null&&p.length!==0?9:10
break
case 9:t=12
a2=x.N
o=J.b9(x.j.a(B.S.aN(0,p,null)),new C.h_d(),a2).fI(0)
a2=J.b9(b3,new C.h_e(),a2).c_(0,new C.h_f())
n=A.d8(a2,a2.$ti.k("K.E"))
a2=o,a2=A.e3(a2,a2.r,A.a0(a2).c),a3=a2.$ti.c,a4=x.f
case 15:if(!a2.A()){w=16
break}a5=a2.d
m=a5==null?a3.a(a5):a5
w=!J.er(n,m)?17:18
break
case 17:a5=C.Bg(a8)
l=A.aZ(J.t(r.a,"ngmy_worksheet_thumb_v3_"+a5+"_"+m))
w=19
return A.b(C.aa4(l),$async$po)
case 19:t=21
a5=C.Bg(a8)
k=A.aZ(J.t(r.a,"ngmy_worksheet_item_v3_"+a5+"_"+m))
w=k!=null&&k.length!==0?24:25
break
case 24:j=B.S.aN(0,k,null)
w=a4.b(j)?26:27
break
case 26:a5=J.t(j,"thumbnailPath")
w=28
return A.b(C.aa4(a5==null?null:J.l(a5)),$async$po)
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
return A.b(C.ahJ(r,"ngmy_worksheet_item_v3_"+C.Bg(a8)+"_"+m),$async$po)
case 29:w=30
return A.b(C.ahJ(r,"ngmy_worksheet_thumb_v3_"+C.Bg(a8)+"_"+m),$async$po)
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
return A.b(C.bDw(h),$async$po)
case 36:f=b5
w=f!=null&&f.length!==0?37:39
break
case 37:a4=i.a
w=40
return A.b(C.ahK(r,"ngmy_worksheet_thumb_v3_"+C.Bg(a8)+"_"+a4,f),$async$po)
case 40:g=i.U8(f)
w=38
break
case 39:$.am.$1("[worksheets] photo not saved for "+i.a+" \u2014 saving project without thumbnail")
a4=i.a
w=41
return A.b(C.ahJ(r,"ngmy_worksheet_thumb_v3_"+C.Bg(a8)+"_"+a4),$async$po)
case 41:g=i.U8(null)
case 38:w=34
break
case 35:a4=i.a
w=42
return A.b(C.ahJ(r,"ngmy_worksheet_thumb_v3_"+C.Bg(a8)+"_"+a4),$async$po)
case 42:case 34:a4=i.a
w=43
return A.b(C.ahK(r,"ngmy_worksheet_item_v3_"+C.Bg(a8)+"_"+a4,B.S.au(g.aj(),null)),$async$po)
case 43:e=b5
if(!e){$.am.$1("[worksheets] failed to save project "+i.a+" for "+A.v(a8))
w=31
break}J.bR(q,i.a)
w=31
break
case 32:w=44
return A.b(C.ahK(r,"ngmy_worksheets_index_v3_"+C.Bg(a8),B.S.au(q,null)),$async$po)
case 44:d=b5
if(!d){$.am.$1("[worksheets] failed to save project index for "+A.v(a8))
u=!1
w=1
break}a3=a2.f5(b3,new C.h_g(q))
a4=a3.$ti.k("cR<1,a7<m,@>>")
a7=A.A(new A.cR(a3,new C.h_h(),a4),a4.k("K.E"))
a0=a7
w=45
return A.b(C.ahK(r,"ngmy_worksheets_projects_v2_"+Math.abs(B.a.gY(B.a.i(a8.toLowerCase()))),B.S.au(a0,null)),$async$po)
case 45:w=46
return A.b(J.hP9(r),$async$po)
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
return A.i($async$po,v)},
Mo(d,e){var w=0,v=A.j(x.y),u,t,s,r
var $async$Mo=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.DV(d),$async$Mo)
case 3:t=g
s=J.cL(t)
r=s.bp(t,new C.h7q(e))
if(r===-1)s.ci(t,0,e)
else s.n(t,r,e)
u=C.po(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Mo,v)},
bES(d,e){var w=0,v=A.j(x.H),u
var $async$bES=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.DV(d),$async$bES)
case 2:u=g
J.mS(u,new C.fHY(e))
w=3
return A.b(C.po(d,u),$async$bES)
case 3:return A.h(null,v)}})
return A.i($async$bES,v)},
Ht(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Ht=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$Ht)
case 3:l=f
k=A.a([],x._)
j=B.a.gY(B.a.i(d.toLowerCase()))
i=A.aZ(J.t(l.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(j)))
if(i!=null&&i.length!==0)try{t=B.S.aN(0,i,null)
if(x.j.b(t)){j=J.cJ(t,x.f)
j=A.ct(j,new C.fLy(),j.$ti.k("K.E"),x.k)
s=A.a0(j).k("X<K.E>")
r=A.A(new A.X(j,new C.fLz(),s),s.k("K.E"))
B.d.b_(r,new C.fLA())
k=r}}catch(h){}w=4
return A.b(C.frb(d),$async$Ht)
case 4:p=f
if(p==null){u=k
w=1
break}o=C.iey(k,p,d)
j=A.U(o)
s=j.k("O<1,a7<m,@>>")
s=A.A(new A.O(o,new C.fLB(),s),s.k("ak.E"))
n=B.S.au(s,null)
s=i
w=n!==(s==null?"":s)?5:6
break
case 5:w=7
return A.b(C.S4(d,o),$async$Ht)
case 7:case 6:j=j.k("X<1>")
m=A.A(new A.X(o,new C.fLC(d),j),j.k("K.E"))
if(m.length!==0)C.aRj(d,m)
u=o
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Ht,v)},
fZZ(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$fZZ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.S4(d,e),$async$fZZ)
case 3:t=J.dM(e,new C.h__(d))
s=A.A(t,t.$ti.k("K.E"))
if(s.length===0){u=!0
w=1
break}u=C.aRj(d,s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fZZ,v)},
a4C(d,e){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a4C=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=A.a([],x._)
w=2
return A.b(A.aB(),$async$a4C)
case 2:n=g
m=B.a.gY(B.a.i(d.toLowerCase()))
l=A.aZ(J.t(n.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(m)))
if(l!=null&&l.length!==0)try{u=B.S.aN(0,l,null)
if(x.j.b(u)){m=J.cJ(u,x.f)
m=A.ct(m,new C.h7l(),m.$ti.k("K.E"),x.k)
t=A.a0(m).k("X<K.E>")
s=A.A(new A.X(m,new C.h7m(),t),t.k("K.E"))
o=s}}catch(k){}q=J.nF(o,new C.h7n(e))
if(B.a.i(e.x).length===0&&C.uy(e,d)){m=B.a.i(d.toLowerCase())
p=e.aGK(e.y===D.kT?D.kT:D.uT,m)}else p=e
if(q===-1)J.lG(o,0,p)
else J.aN(o,q,p)
w=3
return A.b(C.S4(d,o),$async$a4C)
case 3:w=C.uy(p,d)?4:5
break
case 4:w=6
return A.b(C.aRi(C.Hr(p,d),p),$async$a4C)
case 6:if(!g)$.am.$1("[family_trees] cloud save failed for "+p.a+" \u2014 run supabase/family_trees_table.sql if table is missing")
case 5:return A.h(null,v)}})
return A.i($async$a4C,v)},
aRw(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$aRw=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Ht(d),$async$aRw)
case 2:u=g
t=J.cL(u)
s=A.nM(t.f5(u,new C.fHF(e)))
t.bq(u,new C.fHG(e))
w=3
return A.b(C.S4(d,u),$async$aRw)
case 3:w=s!=null&&C.aRy(s,d)?4:5
break
case 4:w=6
return A.b(C.fqj(e),$async$aRw)
case 6:case 5:return A.h(null,v)}})
return A.i($async$aRw,v)},
ajw(d){var w=d.f,v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.h7w(),v),v.k("K.E"))
return w},
hhJ(d,e){var w,v=d.f,u=A.nM(new A.X(v,new C.fH9(e),A.U(v).k("X<1>")))
v=C.ajw(d)
w=A.U(v).k("X<1>")
v=A.A(new A.X(v,new C.fHa(e,u),w),w.k("K.E"))
B.d.b_(v,new C.fHb())
return v},
imb(d,e){var w=e.at
if(w>0)return w
w=d.w
if(w>0)return w
return 0},
hJN(d,e){var w,v,u=e.d
if(u==null||u.length===0)return 0
w=B.d.bp(C.hhJ(d,u),new C.h6U(e))
if(w>=0)return w+1
v=e.Q
return v>0?v:0},
inH(d,e){var w
if(e==null||e.length===0)return 1
w=C.hhJ(d,e)
if(w.length===0)return 1
return new A.O(w,new C.fMp(),A.U(w).k("O<1,G>")).eJ(0,B.wi)+1},
iwi(d){var w,v=C.ajw(d)
if(v.length===0)return null
w=new A.X(v,new C.fZT(),A.U(v).k("X<1>"))
if(!w.gar(0))return w.gH(0)
return B.d.gH(v)},
im6(d){return A.J(["id",d.a,"name",d.b,"gender",C.hF6(d.c),"birthDate",d.w,"birthPlace",d.x,"deathDate",d.y,"occupation",d.z,"notes",d.r,"parentId",d.d,"spouseId",d.e,"birthOrder",d.Q,"hidden",d.as,"visibleChildrenCap",d.at],x.N,x.z)},
inC(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=x.N,a1=A.S(a0,x.P)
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
d=q.aGF(m,f,l,k,n,e,p,i,j,h,q.f,g,d)
p=d}s.push(p)}for(a0=w.length,u=0;u<w.length;w.length===a0||(0,A.H)(w),++u){o=w[u]
if(!r.q(0,o.a))s.push(o)}a0=a3.b
a0=a0.length!==0?a0:a2.b
a1=a3.c
a1=a1.length!==0?a1:a2.c
w=a3.e
w=w.length!==0?w:a2.e
v=a2.x
v=v.length!==0?v:a3.x
return a2.cQ8(a1,w,a3.d,a2.y,s,a0,v)},
Bt(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o
var $async$Bt=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$Bt)
case 3:q=f
p=B.a.gY(B.a.i(d.toLowerCase()))
o=A.aZ(J.t(q.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(p)))
if(o==null||o.length===0){u=A.a([],x._)
w=1
break}try{t=B.S.aN(0,o,null)
if(!x.j.b(t)){p=A.a([],x._)
u=p
w=1
break}p=J.cJ(t,x.f)
p=A.ct(p,new C.fLv(),p.$ti.k("K.E"),x.k)
s=A.a0(p).k("X<K.E>")
p=A.A(new A.X(p,new C.fLw(),s),s.k("K.E"))
B.d.b_(p,new C.fLx())
u=p
w=1
break}catch(n){p=A.a([],x._)
u=p
w=1
break}case 1:return A.h(u,v)}})
return A.i($async$Bt,v)},
aje(b1,b2,b3){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$aje=A.e(function(b4,b5){if(b4===1)return A.f(b5,v)
for(;;)switch(w){case 0:a5=B.a.i(b3.toLowerCase())===B.a.i(b1.toLowerCase())
a6=a5?D.uT:D.kT
a7=C.Hr(b2,b3)
w=2
return A.b(C.Bt(b1),$async$aje)
case 2:a8=b5
a9=J.cL(a8)
b0=a9.bp(a8,new C.fZO(b2))
w=!a5&&b0===-1?3:4
break
case 3:w=5
return A.b(C.bED(b1,b2),$async$aje)
case 5:case 4:if(b0===-1){u=b2.aGK(a6,a7)
a9.ci(a8,0,u)}else{t=a9.h(a8,b0)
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
s.n(0,m,l.aGF(d,a3,a0,a1,i,n.as,k,e,a2,h,f,g,a4))}}r=b2.b
r=r.length!==0?r:t.b
q=b2.c
q=q.length!==0?q:t.c
m=b2.e
m=m.length!==0?m:t.e
k=s.$ti.k("ba<2>")
s=A.A(new A.ba(s,k),k.k("K.E"))
k=a5?D.uT:D.kT
u=t.cQa(q,m,b2.d,k,s,r,a7,b2.w)
a9.n(a8,b0,u)}w=6
return A.b(C.S4(b1,a8),$async$aje)
case 6:w=a5?7:8
break
case 7:w=9
return A.b(C.aRi(B.a.i(b3.toLowerCase()),u),$async$aje)
case 9:case 8:return A.h(null,v)}})
return A.i($async$aje,v)},
hAn(d,e){var w,v,u,t,s,r,q="collaboratorEmails",p="visibleChildrenPerParent",o=new A.Y(Date.now(),0,!1).ac().al(),n=B.a.i(e.toLowerCase()),m=d.f,l=A.U(m).k("O<1,a7<m,@>>"),k=A.A(new A.O(m,C.hIS(),l),l.k("ak.E"))
m=d.a
l=d.b
w=d.c
v=d.d
u=d.e
t=d.w
s=d.r
r=x.N
return A.J(["id",m,"userEmail",n,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"payload",A.J(["id",m,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"ownerEmail",n,"createdAt",s.ac().al(),"updatedAt",o],r,x.K),"createdAt",s.ac().al(),"updatedAt",o],r,x.z)},
hAo(d,e){var w=new A.Y(Date.now(),0,!1).ac().al(),v=B.a.i(e.toLowerCase()),u=d.f,t=A.U(u).k("O<1,a7<m,@>>")
u=A.A(new A.O(u,C.hIS(),t),t.k("ak.E"))
return A.J(["id",d.a,"userEmail",v,"name",d.b,"code",d.c,"isPrivate",d.d,"collaboratorEmails",d.e,"members",u,"createdAt",d.r.ac().al(),"updatedAt",w],x.N,x.z)},
ibR(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="userEmail",j=J.a2(d),i=j.h(d,"payload"),h=x.f
if(h.b(i)){w=C.amQ(A.a4(i,x.N,x.z))
if(w.a.length!==0&&w.f.length!==0){j=j.h(d,k)
v=B.a.i(J.l(j==null?w.x:j).toLowerCase())
u=B.a.i(e.toLowerCase())
j=w.e
j=new A.O(j,A.hkp(),A.U(j).k("O<1,m>")).c_(0,new C.fqY())
t=A.A(j,j.$ti.k("K.E"))
if(u===v)s=D.uT
else s=B.d.q(t,u)?D.Pu:D.kT
return w.aGK(s,v)}}r=x.j
if(!r.b(j.h(d,"members"))&&h.b(j.h(d,"data")))return C.amQ(A.a4(h.a(j.h(d,"data")),x.N,x.z))
q=j.h(d,"members")
if(r.b(q)){h=J.cJ(q,h)
h=A.ct(h,new C.fqZ(),h.$ti.k("K.E"),x.P)
p=A.a0(h).k("X<K.E>")
o=A.A(new A.X(h,new C.fr_(),p),p.k("K.E"))}else o=A.a([],x.u)
n=j.h(d,"collaboratorEmails")
if(r.b(n)){h=J.b9(n,new C.fr0(),x.N).c_(0,new C.fr1())
t=A.A(h,h.$ti.k("K.E"))}else t=A.a([],x.s)
h=j.h(d,k)
v=B.a.i(J.l(h==null?"":h).toLowerCase())
u=B.a.i(e.toLowerCase())
if(u===v)s=D.uT
else s=B.d.q(t,u)?D.Pu:D.kT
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
return new C.ld(h,r,p,!m,t,o,l,j,v,s,B.cc)},
frb(a2){var w=0,v=A.j(x.eK),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$frb=A.e(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:a0=B.a.i(a2.toLowerCase())
if(J.aa(a0)===0){u=null
w=1
break}t=4
r=new C.frf()
h=x.N
g=x.z
w=7
return A.b(A.ha(A.a([A.mw("family_trees","*",null,A.J(["userEmail",a0],h,g),null,null,!0,null,null,!1,B.bP),r.$2(A.mw("family_trees","*",A.J(["collaboratorEmails",A.a([a0],x.s)],h,g),null,null,null,!0,null,null,!1,B.bP),"collaborator"),r.$2(A.mw("family_trees","*",null,A.J(["isPrivate",!1],h,g),null,null,!0,null,null,!1,B.bP),"public")],x.cl),x.fO),$async$frb)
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
h=A.ct(new A.ba(l,h),new C.frc(a0),h.k("K.E"),x.k)
l=A.a0(h).k("X<K.E>")
l=A.A(new A.X(h,new C.frd(),l),l.k("K.E"))
B.d.b_(l,new C.fre())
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
return A.i($async$frb,v)},
iey(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.a2(e)
if(j.gar(e))return d
w=B.a.i(f.toLowerCase())
v=x.N
u=j.dW(e,new C.fvH(),v).c_(0,new C.fvI())
t=A.d8(u,u.$ti.k("K.E"))
s=A.S(v,x.k)
for(v=d.length,u=w.length!==0,r=0;r<d.length;d.length===v||(0,A.H)(d),++r){q=d[r]
p=q.a
if(p.length===0)continue
o=C.Hr(q,w)
n=!1
if(u)if(o!==w){if(q.y===D.kT){m=q.e
m=!new A.O(m,A.hkp(),A.U(m).k("O<1,m>")).q(0,w)}else m=n
n=m}if(n&&!t.q(0,p))continue
s.n(0,p,q)}for(j=j.gad(e);j.A();){v=j.gN(j)
u=v.a
if(u.length===0)continue
l=s.h(0,u)
if(l==null){s.n(0,u,v)
continue}k=C.inC(l,v)
o=C.Hr(k,w)
p=v.d
s.n(0,u,o===w?k.bfI(p,D.uT):k.bfI(p,v.y))}j=s.$ti.k("ba<2>")
j=A.A(new A.ba(s,j),j.k("K.E"))
B.d.b_(j,new C.fvJ())
return j},
S4(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$S4=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.aB(),$async$S4)
case 2:u=g
t=B.a.gY(B.a.i(d.toLowerCase()))
s=J.b9(e,new C.fyG(),x.a)
s=A.A(s,s.$ti.k("ak.E"))
w=3
return A.b(u.aE("String","ngmy_worksheets_family_trees_v1_"+Math.abs(t),B.S.au(s,null)),$async$S4)
case 3:return A.h(null,v)}})
return A.i($async$S4,v)},
aRi(d,e){return C.ijR(d,e)},
ijR(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n
var $async$aRi=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=x.Y
w=7
return A.b(A.mx("family_trees",A.a([C.hAn(e,d)],p),null,B.d3),$async$aRi)
case 7:r=g
if(r){u=!0
w=1
break}w=8
return A.b(A.mx("family_trees",A.a([C.hAo(e,d)],p),null,B.d3),$async$aRi)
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
return A.i($async$aRi,v)},
aRj(d,e){return C.ijS(d,e)},
ijS(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aRj=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(e.length===0){u=!1
w=1
break}t=4
n=A.U(e).k("O<1,a7<m,@>>")
m=n.k("ak.E")
l=A.A(new A.O(e,new C.fE6(d),n),m)
r=l
w=7
return A.b(A.mx("family_trees",r,null,B.d3),$async$aRj)
case 7:q=g
if(q){u=!0
w=1
break}k=A.A(new A.O(e,new C.fE7(d),n),m)
p=k
w=8
return A.b(A.mx("family_trees",p,null,B.d3),$async$aRj)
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
return A.i($async$aRj,v)},
fqj(d){return C.iaZ(d)},
iaZ(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$fqj=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){w=1
break}t=4
w=7
return A.b(A.St("family_trees",A.J(["id",d],x.N,x.z),null,B.d3),$async$fqj)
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
return A.i($async$fqj,v)},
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
cHi:function cHi(){},
cHh:function cHh(){},
cHf:function cHf(){},
cHg:function cHg(){},
IA:function IA(d,e){this.a=d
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
amP:function amP(d,e){this.a=d
this.b=e},
fHu:function fHu(){},
h7s:function h7s(d){this.a=d},
fEU:function fEU(d){this.a=d},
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
bTA:function bTA(){},
bTz:function bTz(){},
bTw:function bTw(){},
bTx:function bTx(){},
bTy:function bTy(){},
fuW:function fuW(){},
fqf:function fqf(){},
fqg:function fqg(){},
fqh:function fqh(){},
h_d:function h_d(){},
h_e:function h_e(){},
h_f:function h_f(){},
h_g:function h_g(d){this.a=d},
h_h:function h_h(){},
h7q:function h7q(d){this.a=d},
fHY:function fHY(d){this.a=d},
fLy:function fLy(){},
fLz:function fLz(){},
fLA:function fLA(){},
fLB:function fLB(){},
fLC:function fLC(d){this.a=d},
h__:function h__(d){this.a=d},
h7l:function h7l(){},
h7m:function h7m(){},
h7n:function h7n(d){this.a=d},
fHF:function fHF(d){this.a=d},
fHG:function fHG(d){this.a=d},
h7w:function h7w(){},
fH9:function fH9(d){this.a=d},
fHa:function fHa(d,e){this.a=d
this.b=e},
fHb:function fHb(){},
h6U:function h6U(d){this.a=d},
fMp:function fMp(){},
fZT:function fZT(){},
fLv:function fLv(){},
fLw:function fLw(){},
fLx:function fLx(){},
fZO:function fZO(d){this.a=d},
fqY:function fqY(){},
fqZ:function fqZ(){},
fr_:function fr_(){},
fr0:function fr0(){},
fr1:function fr1(){},
frf:function frf(){},
frg:function frg(d){this.a=d},
frc:function frc(d){this.a=d},
frd:function frd(){},
fre:function fre(){},
fvH:function fvH(){},
fvI:function fvI(){},
fvJ:function fvJ(){},
fyG:function fyG(){},
fE6:function fE6(d){this.a=d},
fE7:function fE7(d){this.a=d},
cHj:function cHj(d,e){this.a=d
this.b=e},
cHk:function cHk(d,e){this.a=d
this.b=e},
aJi:function aJi(d,e,f){this.a=d
this.b=e
this.c=f},
bbi:function bbi(){this.b=this.a=0},
bbh:function bbh(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
byZ:function byZ(){},
xp(d,e){var w,v
if(d==null)return""
w=d.c7()
v=""+w.gcs()+"/"+w.gcN()+"/"+w.gcu()
if(!e)return v
return v+" "+B.a.b3(B.n.v(w.gnI()),2,"0")+":"+B.a.b3(B.n.v(w.gHq()),2,"0")},
ikZ(a5,a6,a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a5.c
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
a5.ag(g,g.X(0,new A.k(s,a7*0.17)),P.ahI(F.t1,t))
s=g.X(0,new A.k(s,a7*0.18))
q=A.L()
q.r=F.t1.gp(0)
a5.O(s,r,q)
e=-2.5+b3*0.5
d=f.X(0,new A.k(Math.sin(e)*a7*0.2,Math.cos(e)*a7*0.2))
a5.ag(f,d,P.ahI(F.t1,t))
w=A.L()
w.r=F.t1.gp(0)
a5.O(d,r,w)
v*=0.7
a0=new A.k(0,v)
a1=a7*0.22
if(b1===1){w=a0.X(0,new A.k(0,-a1*0.12))
u=A.L()
u.r=F.m0.gp(0)
a5.O(w,a1*1.18,u)}w=A.L()
w.r=F.t1.gp(0)
a5.O(a0,a1,w)
if(b1===0){w=A.c0(a0,a1)
u=A.L()
u.r=F.m0.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)}else if(b1===2){w=A.c0(a0,a1)
u=A.L()
u.r=F.m0.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)
for(w=v+a1*0.3,u=a1*0.2,l=0;l<2;++l){a2=F.ft[l]
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=F.m0.gp(0)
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
a5.O(new A.k(0+n*0.62,w),u,m)}a5.cT(A.bX(a0.X(0,new A.k(0,a1*0.5)).av(0,new A.k(0,a1*0.1)),a1*0.4,a1*0.65),0.2,2.741592653589793,!1,P.ahI(B.bq,1.8))
a4.restore()},
i1r(){var w,v=$.o8(),u=J.eI(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"WS"+B.d.i4(u)},
auw(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$auw=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auw)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.fr("ngmy_worksheet_project_qr_stashes_v1",null,!1,B.bP),$async$auw)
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
return A.i($async$auw,v)},
aux(d){return C.i1s(d)},
i1s(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$aux=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$aux)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.iP("ngmy_worksheet_project_qr_stashes_v1",A.J(["stashes",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.z),!1,!1,B.d3,null),$async$aux)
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
return A.i($async$aux,v)},
auz(d,e,f){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$auz=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$auz)
case 3:if(!h){u=null
w=1
break}t=B.a.i(d)
if(t.length===0){u=null
w=1
break}s=C.i1r()
w=4
return A.b(C.auw(),$async$auz)
case 4:r=h
q=B.a.i(e)
p=B.dX.aM(t)
J.aN(r,s,A.J(["ownerEmail",q,"projectId",f,"payload",B.cO.gcl().aM(p),"usesRemaining",25,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(C.aux(r),$async$auz)
case 5:u=new A.a1V("NGMYWSSYNC2|"+s,s,25)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auz,v)},
auy(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$auy=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:i=B.a.i(d)
if(i.length===0){u=null
w=1
break}w=3
return A.b(A.cg(),$async$auy)
case 3:if(!f){u=null
w=1
break}w=4
return A.b(C.auw(),$async$auy)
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
return A.b(C.aux(q),$async$auy)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$auy,v)},
huy(){var w=new A.Y(Date.now(),0,!1).ac()
return"wst_"+(1000*w.a+w.b)+"_"+B.d6.aL(999999)},
i1t(d){var w,v,u,t,s,r,q
try{w=A.ze(d)
if(w==null)return d
v=w
if(J.Mv(v)>960||J.Mu(v)>960){s=v
r=J.Mv(v)>=J.Mu(v)?960:null
v=A.LT(s,J.Mu(v)>J.Mv(v)?960:null,B.Iu,r)}s=v
u=A.IW(82).A2(s,B.rc)
if(J.aa(u)===0)return d
s=new Uint8Array(A.c8(u))
return s}catch(q){t=A.ac(q)
$.am.$1("[worksheet-thumb] compress failed: "+A.v(t))
return d}},
cpG(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$cpG=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0||e.length===0){u=!1
w=1
break}t=C.i1t(e)
$.cpC.n(0,s,t)
u=C.bGF(s,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cpG,v)},
b4Y(d){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b4Y=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(!J.dw(l,"data:image")){u=null
w=1
break}t=4
r=J.er(l,",")?B.d.gak(J.mT(l,",")):l
q=B.cN.aM(r)
if(J.aa(q)===0){u=null
w=1
break}p=C.huy()
w=7
return A.b(C.cpG(p,q),$async$b4Y)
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
return A.i($async$b4Y,v)},
cpD(d){var w=0,v=A.j(x.T),u,t,s
var $async$cpD=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0){u=null
w=1
break}if(B.a.Z(s,"data:image")){u=s
w=1
break}w=3
return A.b(A.cpF(s),$async$cpD)
case 3:t=f
if(t==null||t.length===0){u=null
w=1
break}u="data:image/jpeg;base64,"+B.cO.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cpD,v)},
aa4(d){var w=0,v=A.j(x.H),u,t
var $async$aa4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=A.hIJ(d)
if(t==null){w=1
break}$.cpC.U(0,t)
w=3
return A.b(C.bGE(t),$async$aa4)
case 3:case 1:return A.h(u,v)}})
return A.i($async$aa4,v)},
bGF(d,e){return C.iun(d,e)},
iun(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$bGF=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(l.length===0||e.length===0){u=!1
w=1
break}t=4
n=$.aQ1
w=7
return A.b(n==null?$.aQ1=A.hgv():n,$async$bGF)
case 7:r=g
q=new Uint8Array(A.c8(e))
p=J.mA(r,"thumbs","readwrite")
B.iE.ms(J.mz(p,"thumbs"),q,l)
w=8
return A.b(J.oN(p),$async$bGF)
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
return A.i($async$bGF,v)},
bGE(d){return C.iul(d)},
iul(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bGE=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=B.a.i(d)
if(m.length===0){w=1
break}t=4
o=$.aQ1
w=7
return A.b(o==null?$.aQ1=A.hgv():o,$async$bGE)
case 7:r=f
q=J.mA(r,"thumbs","readwrite")
B.iE.GZ(J.mz(q,"thumbs"),m)
w=8
return A.b(J.oN(q),$async$bGE)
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
return A.i($async$bGE,v)}},D
J=c[1]
A=c[0]
B=c[2]
Af=c[86]
Q=c[299]
A0=c[119]
Ag=c[298]
R=c[302]
A1=c[214]
U=c[65]
Ah=c[190]
Ai=c[122]
Aj=c[269]
M=c[68]
Ak=c[272]
L=c[242]
A2=c[125]
V=c[167]
H=c[40]
E=c[259]
A3=c[165]
Al=c[275]
W=c[146]
Am=c[179]
X=c[111]
An=c[113]
Ao=c[71]
Ap=c[271]
Aq=c[50]
S=c[270]
A4=c[296]
Ar=c[303]
N=c[101]
A5=c[96]
A6=c[211]
A7=c[176]
A8=c[225]
Y=c[254]
Z=c[84]
As=c[114]
At=c[300]
A9=c[289]
Aa=c[297]
Au=c[87]
G=c[301]
Ab=c[166]
Ac=c[246]
Av=c[39]
Aw=c[207]
Ax=c[304]
O=c[282]
Ay=c[200]
Az=c[172]
P=c[49]
F=c[138]
AA=c[38]
K=c[145]
Ad=c[124]
I=c[184]
AB=c[126]
A_=c[82]
Ae=c[206]
T=c[37]
AC=c[121]
C=a.updateHolder(c[6],C)
D=c[295]
C.aqj.prototype={}
C.b0q.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c,g=h.bk2(),f=h.x!=null&&h.An(i).length===0
if(h.x!=null)w=f?B.b5:B.bB
else w=h.gV8()?B.bB:B.ec
v=B.a.i(h.b)
if(v.length===0)v="\u2014"
u=A.p(22)
t=A.M(D.brL,B.r,1)
s=x.p
r=A.r(i,A.x(A.a([A.r(i,D.fs6,B.f,i,i,new A.q(B.b5.j(0.12),i,i,A.p(999),i,i,B.o),i,i,i,i,B.hx,i,i,i),B.Y,D.fXs,B.at,A.c(C.xp(new A.Y(Date.now(),0,!1),!0),i,i,i,i,i,i,D.fTh,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,D.b9K,i,i,i,i,B.P8,i,i,i)
q=A.p(16)
p=A.M(B.bo,B.r,1)
o=A.M(B.b5.j(0.28),B.r,1)
n=A.hiN(h.d)
o=A.r(B.A,C.b0p(A.fOT(h.e,n),30),B.f,i,i,new A.q(B.nu,i,o,i,i,i,B.a7),i,56,i,i,i,i,i,56)
n=A.c(v,i,i,i,i,i,i,D.fOo,B.K,i,i)
m=A.p(14)
l=A.M(B.bo,B.r,1)
q=A.r(i,A.x(A.a([o,B.Q,n,B.bD,D.fXL,B.ad,A.r(i,A.x(A.a([D.hcq,B.bD,A.c(A.Bw(h.c),i,i,i,i,i,i,D.fJ3,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,l,m,i,i,B.o),i,i,i,i,B.fl,i,i,1/0)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,p,q,i,i,B.o),i,i,i,i,B.a1r,i,i,i)
p=A.p(16)
m=A.M(B.bo,B.r,1)
l=j.aTO("Original due",C.xp(h.r,!1))
n=j.aTO("Current due",C.xp(h.f,!1))
o=w.j(0.1)
k=A.p(12)
p=A.a([q,B.Y,A.r(i,A.x(A.a([l,B.Q,n,B.Y,A.r(i,A.c(h.gaNT(),i,i,i,i,i,i,A.n(i,i,w,i,i,i,i,i,i,i,i,12.5,i,i,B.u,i,i,!0,i,0.4,i,i,i,i,i,i),B.K,i,i),B.f,i,i,new A.q(o,i,i,k,i,i,B.o),i,i,i,i,B.wN,i,i,1/0),B.Y,j.ckU(),B.Q,j.c7y(g,f)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,m,p,i,i,B.o),i,i,i,i,B.bg,i,i,i)],s)
q=B.a.i(h.y)
if(q.length!==0){o=A.p(14)
n=A.M(B.bo,B.r,1)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.fYI,B.at,A.c(q,i,i,i,i,i,i,D.fNA,i,i,i)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,n,o,i,i,B.o),i,i,i,i,B.bg,i,i,1/0)],s))}if(h.gaIm()){q=A.p(14)
o=A.M(B.cI,B.r,1.6)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.hdG,B.Q,A.bB(A.p(12),A.ex(new A.a6(1/0,88,A.b4(i,i,i,new A.XA(h.ax,B.a_,D.fwQ,!0,3.5,i),B.aw),i),B.c,!0),B.ap)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,o,q,i,i,B.o),i,i,i,i,B.CD,i,i,i)],s))}p.push(B.ay)
p.push(D.h5W)
return A.r(i,A.x(A.a([r,new A.C(D.ani,A.x(p,B.al,i,B.e,B.j,0,B.p),i)],s),B.al,i,B.e,B.O,0,B.p),B.ap,i,i,new A.q(B.c,i,t,u,i,i,B.o),i,i,i,i,i,i,i,1/0)},
aTO(d,e){var w=null
return A.B(A.a([A.E(A.c(d,w,w,w,w,w,w,D.acA,w,w,w),1),A.c(e,w,w,w,w,w,w,D.fK5,w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
ckU(){var w,v,u="Date paid",t=this.c
if(t.x==null)return this.ab8(B.ec,u,"Not paid yet")
w=t.An(null).length
v=w===0?B.b5:B.bB
return this.ab8(v,u,C.xp(t.x,!0))},
c7y(d,e){var w,v,u=null,t="Missed days"
if(this.c.x!=null&&e)return this.ab8(B.b5,t,"None \u2014 paid on time")
w=d.length
if(w===0)return this.ab8(B.b5,t,"None yet")
w=A.c("Missed days ("+w+")",u,u,u,u,u,u,D.acA,u,u,u)
v=A.U(d).k("O<1,hq>")
v=A.A(new A.O(d,new C.c9h(),v),v.k("ak.E"))
return A.x(A.a([w,B.ak,A.bY(B.bE,v,B.bp,u,6,6)],x.p),B.B,u,B.e,B.j,0,B.p)},
ab8(d,e,f){var w=null
return A.B(A.a([A.E(A.c(e,w,w,w,w,w,w,D.acA,w,w,w),1),new A.cZ(1,B.cb,A.c(f,w,w,w,w,w,w,A.n(w,w,d,w,w,w,w,w,w,w,w,12.5,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.dI,w,w),w)],x.p),B.B,w,B.e,B.j,0,w,w)}}
C.bdy.prototype={
a2(d,e){new A.XA(this.b,B.a_,e,!0,3.5,null).a2(d,e)},
aH(d){return d.b!==this.b}}
C.aqw.prototype={
S(){return new C.aF9(A.a([],x.bp))},
ge4(){return this.c}}
C.aF9.prototype={
a1(){this.a3()
this.JY()},
JY(){var w=0,v=A.j(x.H),u,t=this,s
var $async$JY=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3P(t.a.c),$async$JY)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dPE(t,s))
case 1:return A.h(u,v)}})
return A.i($async$JY,v)},
aVN(d,e){var w,v=null,u=this.a.d.a,t=u?B.a_:B.aQ,s=A.n(v,v,u?B.bs:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),r=A.p(10)
u=(this.a.d.a?B.bs:B.br).j(0.22)
w=A.p(10)
return A.bC(v,new A.b7(4,r,new A.ay(u,1,B.r,-1)),v,B.bg,v,v,v,v,!0,new A.b7(4,w,new A.ay((this.a.d.a?B.bs:B.br).j(0.22),1,B.r,-1)),v,v,v,v,v,t,!0,v,v,v,v,new A.b7(4,A.p(10),D.b7D),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,s,d,!0,!0,!1,v,v,v,v,v,e,v,v,v,v,v,v,v,v)},
aVM(d){return this.aVN(d,null)},
QN(d){return this.coy(d)},
coy(d){var w=0,v=A.j(x.T),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$QN=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=d?B.R2:B.f4
w=7
return A.b(new A.iv().Dx(72,900,900,n),$async$QN)
case 7:q=f
if(q==null){u=null
w=1
break}w=8
return A.b(q.fO(),$async$QN)
case 8:p=f
n=B.cO.gcl().aM(p)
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
return A.i($async$QN,v)},
b3X(d,e,f,g,h,i){var w,v,u,t,s=this,r=null,q=s.a.d.a,p=q?B.a_:B.aQ,o=A.p(10),n=A.M((q?B.bs:B.br).j(0.18),B.r,1)
if(d)q=B.cW
else q=s.a.d.a?B.bs:B.br
q=A.W(e,q,r,r,r,18)
w=A.c(i,r,r,r,r,r,r,A.n(r,r,s.a.d.a?B.aQ:B.aD,r,r,r,r,r,r,r,r,12.5,r,r,B.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
v=d?"Added \xb7 optional":h
if(d)u=B.cW
else u=s.a.d.a?B.bs:B.br
t=x.p
u=A.E(A.x(A.a([w,A.c(v,r,r,r,r,r,r,A.n(r,r,u,r,r,r,r,r,r,r,r,10.5,r,r,B.a6,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t),B.B,r,B.e,B.j,0,B.p),1)
v=A.fO(r,r,r,r,r,r,r,r,r,r,r,B.cW,r,r,r,r,r,r,r,r,r,r,r,r,r,B.cu)
q=A.a([q,B.aa,u,A.bM(!1,A.c(d?"Change":"Add",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,f,r,v)],t)
if(d)q.push(A.aK(r,r,r,r,A.W(B.cF,s.a.d.a?B.bs:B.br,r,r,r,18),r,r,r,g,r,r,r,r,r,B.cu))
return A.r(r,A.B(q,B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(p,r,n,o,r,r,B.o),r,r,r,B.jZ,D.bEB,r,r,r)},
Eq(d){return this.bE4(d)},
bE3(){return this.Eq(null)},
bE4(a5){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Eq=A.e(function(a6,a7){if(a6===1)return A.f(a7,v)
for(;;)switch(w){case 0:a2={}
a3=a5==null
a4=a3?null:a5.b
if(a4==null)a4=""
s=$.aA()
r=new A.aw(new A.bh(a4,B.b6,B.aN),s)
if(a3)a4=""
else{a4=a5.c
q=B.h.b8(a4)
p=a5.c
a4=a4===q?B.n.v(B.h.M(p)):B.h.a7(p,2)}o=new A.aw(new A.bh(a4,B.b6,B.aN),s)
a4=a3?null:a5.y
if(a4==null)a4=""
n=new A.aw(new A.bh(a4,B.b6,B.aN),s)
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
i=a3?null:A.hiN(a5.d)
a2.d=i
h=a3?null:B.a.i(a5.e)
if(h==null)h=""
a2.e=h
if(h.length===0&&i!=null)a2.e=i===B.xy?"\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1":"\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"
a4=t.c
a4.toString
w=3
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",a4,new C.dPn(),new C.dPo(a2,t,a5,r,new C.dPp(a2,t),o,n,j),B.eR,!0,x.y),$async$Eq)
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
break}if(f.length===0||e<=0){t.c.L(x.q).f.T(D.fDj)
w=1
break}a0=a2.d
if(a0==null){t.c.L(x.q).f.T(D.fC_)
w=1
break}a1=A.fOT(a2.e,a0)
w=a3?4:6
break
case 4:a3=t.a.c
a4=Date.now()
s=a2.a
q=a2.b
a2=a2.c
p=a0===B.xy?"male":"female"
w=7
return A.b(A.ajv(a3,A.hrh(0,e,a1,null,"",s,p,"iou_"+1000*a4,q,d,null,null,f,a2,j)),$async$Eq)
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
if(!a3.B(0,A.cb(a4.gcu(),a4.gcs(),a4.gcN(),0,0,0,0,0)))a5.cSu(a2.a)
w=8
return A.b(A.ajv(t.a.c,a5),$async$Eq)
case 8:case 5:w=9
return A.b(t.JY(),$async$Eq)
case 9:case 1:return A.h(u,v)}})
return A.i($async$Eq,v)},
aWo(d,e,f,g){var w,v,u,t,s,r,q,p=null
if(g)w=B.cW.j(0.14)
else w=this.a.d.a?B.a_:B.aQ
v=A.p(12)
u=A.p(12)
t=A.p(12)
if(g)s=B.cW
else s=(this.a.d.a?B.bs:B.br).j(0.2)
s=A.M(s,B.r,g?1.5:1)
r=C.b0p(d,18)
if(g)q=B.cW
else q=this.a.d.a?B.aQ:B.aD
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.r(p,A.B(A.a([r,B.b9,A.c(e,p,p,p,p,p,p,A.n(p,p,q,p,p,p,p,p,p,p,p,13,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.m,p,B.bb,B.j,0,p,p),B.f,p,p,new A.q(p,p,s,t,p,p,B.o),p,p,p,p,B.bX,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,f,p,p,p,p,p,p,p),B.f,w,0,p,p,p,p,p,B.aj)},
Tp(d){return this.cGn(d)},
cGn(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Tp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d.x!=null?3:5
break
case 3:d.x=null
w=4
break
case 5:s=t.c
s.toString
w=6
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",s,new C.dPH(),new C.dPI(t,d),B.h2,!0,x.y),$async$Tp)
case 6:if(f!==!0){w=1
break}s=Date.now()
d.x=new A.Y(s,0,!1)
case 4:w=7
return A.b(A.ajv(t.a.c,d),$async$Tp)
case 7:w=8
return A.b(t.JY(),$async$Tp)
case 8:case 1:return A.h(u,v)}})
return A.i($async$Tp,v)},
QM(d,e){return this.bOW(0,e)},
bOW(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$QM=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.m4(s,"Cancel","Delete",e.b+" \xb7 "+A.Bw(e.c)+" will be removed from this device.","Delete this debt?"),$async$QM)
case 3:if(!g){w=1
break}w=4
return A.b(C.fHM(t.a.c,e.a),$async$QM)
case 4:w=5
return A.b(t.JY(),$async$QM)
case 5:case 1:return A.h(u,v)}})
return A.i($async$QM,v)},
agW(d){return this.cil(d)},
cil(d){var w=0,v=A.j(x.H),u=this,t
var $async$agW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.bW(B.L,null,new C.dPB(u,d),t,!0,!0,!1,null,!1,!1,x.H),$async$agW)
case 2:return A.h(null,v)}})
return A.i($async$agW,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.eFY
w=J.dM(m.d,new C.dPJ())
v=A.A(w,w.$ti.k("K.E"))
w=J.dM(m.d,new C.dPK())
u=A.A(w,w.$ti.k("K.E"))
t=B.d.cL(v,0,new C.dPL())
w=A.p(18)
s=m.a.d.a
r=s?D.cEk:D.aEA
q=A.M(s?B.cW.j(0.35):B.cW.j(0.18),B.r,1)
s=A.r(l,D.c5i,B.f,l,l,new A.q(B.cW.j(m.a.d.a?0.28:0.14),l,l,A.p(12),l,l,B.o),l,38,l,l,l,l,l,38)
p=x.p
s=A.B(A.a([s,B.ar,A.E(A.c("Cashier",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,18,l,l,B.u,l,l,!0,l,-0.2,l,l,l,l,l,l),l,l,l),1),A.aI(!1,B.a4,!0,A.p(12),A.aM(!1,A.p(12),!0,D.eFf,l,!0,l,l,l,l,l,l,l,l,l,l,l,new C.dPM(m),l,l,l,l,l,l,l),B.f,B.cW,0,l,l,l,l,l,B.aj)],p),B.m,l,B.e,B.j,0,l,l)
o=A.E(m.cCt("Open",""+v.length),1)
n=v.length===0?"$0.00":A.Bw(t)
r=A.a([A.r(l,A.x(A.a([s,B.ad,A.B(A.a([o,B.aa,A.E(m.b9U(v.length!==0,"Owed",n),1)],p),B.m,l,B.e,B.j,0,l,l)],p),B.B,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(l,l,q,w,l,new A.ab(B.aC,B.aG,B.x,r,l,l),B.o),l,l,l,l,B.anc,l,l,l),B.ay],p)
if(J.ca(m.d)){w=m.a.d.a
s=w?B.ei:B.c
q=A.p(18)
o=A.M((w?B.bs:B.br).j(0.12),B.r,1)
n=A.r(l,D.c08,B.f,l,l,new A.q(B.cW.j(0.12),l,l,A.p(16),l,l,B.o),l,52,l,l,l,l,l,52)
w=A.c("Nobody owes you yet",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,15,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)
r.push(A.r(l,A.x(A.a([n,B.ad,w,B.at,A.c("Add a name, amount, and pay-by date.",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bs:B.br,l,l,l,l,l,l,l,l,12.5,l,l,l,l,1.35,!0,l,l,l,l,l,l,l,l),B.K,l,l)],p),B.m,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(s,l,o,q,l,l,B.o),l,l,l,l,D.bHj,l,l,1/0))}else{w=m.gcnO()
s=A.A(new A.O(v,w,A.U(v).k("O<1,w>")),x.l)
if(u.length!==0){q=A.a([B.ak,new A.C(D.bIW,A.c("Paid",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bs:B.br,l,l,l,l,l,l,l,l,12,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l)],p)
B.d.u(q,new A.O(u,w,A.U(u).k("O<1,w>")))
B.d.u(s,q)}B.d.u(r,s)}return A.x(r,B.al,l,B.e,B.j,0,B.p)},
b9U(d,e,f){var w,v=this,u=null,t=v.a.d.a?B.w.j(0.22):B.c.j(0.85),s=A.p(14),r=A.M((v.a.d.a?B.bs:B.br).j(0.12),B.r,1),q=A.c(e,u,u,u,u,u,u,A.n(u,u,v.a.d.a?B.bs:B.br,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
if(d)w=B.cW
else w=v.a.d.a?B.aQ:B.aD
return A.r(u,A.x(A.a([q,B.bD,A.c(f,u,1,B.a2,u,u,u,A.n(u,u,w,u,u,u,u,u,u,u,u,16,u,u,B.u,u,u,!0,u,-0.2,u,u,u,u,u,u),u,u,u)],x.p),B.B,u,B.e,B.j,0,B.p),B.f,u,u,new A.q(t,u,r,s,u,u,B.o),u,u,u,u,B.ek,u,u,u)},
cCt(d,e){return this.b9U(!1,d,e)},
cnP(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.An(j).length,h=d.bjj()
if(d.x!=null){w=d.An(j).length
v=w===0?B.cW:B.bB}else if(d.gV8())v=B.bB
else{if(h)w=B.cW
else w=k.a.d.a?B.bs:B.br
v=w}if(d.x!=null){w=d.An(j).length
u=d.x
if(w===0){u.toString
t="Paid on time \xb7 "+C.xp(u,!1)}else{u.toString
t="Paid "+C.xp(u,!1)+" \xb7 "+i+" missed"}}else if(h)t="Pays tomorrow"
else{w=d.f
t=i>0?"Due "+C.xp(w,!1)+" \xb7 "+i+" missed":"Due "+C.xp(w,!1)}w=k.a.d.a?B.ei:B.c
u=A.p(18)
if(d.gV8()&&d.x==null)s=B.bB.j(0.35)
else s=(k.a.d.a?B.bs:B.br).j(0.12)
s=A.M(s,B.r,1)
r=k.a.d.a?j:A.a([new A.ad(0,B.I,B.w.j(0.04),B.cZ,12)],x.V)
q=A.p(18)
p=k.a.d.a?B.bt:B.nu
o=A.M(d.gV8()&&d.x==null?B.bB.j(0.45):B.cW.j(0.28),B.r,1.4)
n=d.x!=null?0.55:1
m=A.hiN(d.d)
o=A.r(B.A,A.d1(C.b0p(A.fOT(d.e,m),24),n),B.f,j,j,new A.q(p,j,o,j,j,j,B.a7),j,46,j,j,j,j,j,46)
p=d.b
n=k.a.d.a?B.aQ:B.aD
m=x.p
n=A.a([new A.cZ(1,B.cb,A.c(p,j,1,B.a2,j,j,j,A.n(j,j,n.j(d.x!=null?0.6:1),j,j,j,j,j,j,j,j,14.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j)],m)
if(B.a.i(d.as).length!==0||B.a.i(d.at).length!==0||d.gaIm())B.d.u(n,A.a([B.eh,A.W(B.a3t,B.cW.j(0.8),j,j,j,14)],m))
p=A.E(A.x(A.a([A.B(n,B.m,j,B.e,B.j,0,j,j),B.cT,A.c(t,j,1,B.a2,j,j,j,A.n(j,j,v,j,j,j,j,j,j,j,j,11.5,j,j,B.P,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],m),B.B,j,B.e,B.j,0,B.p),1)
n=A.Bw(d.c)
l=k.a.d.a?B.aQ:B.aD
n=A.c(n,j,j,j,j,j,j,A.n(j,j,l.j(d.x!=null?0.55:1),j,j,j,j,j,j,j,j,14,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
return A.r(j,A.aI(!1,B.a4,!0,j,A.aM(!1,q,!0,new A.C(A4.amY,A.B(A.a([o,B.bc,p,B.aa,A.x(A.a([n,B.bD,A.W(B.eT,(k.a.d.a?B.bs:B.br).j(0.5),j,j,j,18)],m),B.dz,j,B.e,B.j,0,B.p)],m),B.m,j,B.e,B.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dPD(k,d),j,j,j,j,j,j,j),B.f,B.L,0,j,j,j,j,j,B.aj),B.f,j,j,new A.q(w,j,s,u,r,j,B.o),j,j,j,B.d7,j,j,j,j)}}
C.uW.prototype={}
C.amD.prototype={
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
n.push(A.ax(a0,A.r(a0,A.W(B.cF,t?a1.f:B.c,a0,a0,a0,17),B.f,a0,a0,new A.q(m,a0,l,a0,a0,a0,B.a7),a0,30,a0,a0,a0,a0,a0,30),B.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,d.f,a0,a0,a0,a0,a0,a0,!1,B.a3))
m=v?B.a5:B.A
l=A.a([],o)
k=a1.r
j=k.length!==0
if(j&&!v)l.push(new A.C(B.iz,A.c(k,a0,a0,a0,a0,a0,a0,A.n(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
i=a1.f
h=a1.x
g=h?"Georgia":a0
f=a2?16:19
a2=a2?2.2:0.5
l.push(A.c(a3,a0,1,a0,a0,!1,a0,A.n(a0,a0,i,a0,a0,a0,a0,a0,g,a0,a0,f,a0,a0,B.u,a0,a0,!0,a0,a2,a0,a0,a0,t?a0:D.aAH,a0,a0),a0,a0,a0))
if(j&&!v)l.push(new A.C(Aj.Hv,A.c(k,a0,a0,a0,a0,a0,a0,A.n(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
a2=A.a([new A.dy(B.dt,m,B.f,A.B(l,B.m,a0,B.e,B.O,0,a0,a0),a0)],o)
v=d.e
m=B.a.i(v)
if(m.length!==0){m=i.j(0.65)
a2.push(new A.C(B.amG,A.c(v,a0,1,B.a2,a0,a0,a0,A.n(a0,a0,m,a0,a0,a0,a0,a0,a0,a0,a0,10,h?B.cJ:B.bi,a0,a0,a0,a0,!0,a0,0.8,a0,a0,a0,a0,a0,a0),w,a0,a0),a0))}n.push(A.E(new A.C(B.fF,A.x(a2,u,a0,B.e,B.O,0,B.p),a0),1))
n.push(D.fxC)
a2=A.a([A.B(n,B.m,a0,B.e,B.j,0,a0,a0)],o)
w=d.r
if(w!=null)B.d.u(a2,A.a([new A.C(B.uK,A.r(a0,a0,B.f,a0,a0,new A.q(a0,a0,a0,a0,a0,new A.ab(B.a5,B.a9,B.x,A.a([B.L,r.j(0.75),B.L],x.O),a0,a0),B.o),a0,1,a0,a0,a0,a0,a0,a0),a0),w],o))
e=new A.C(B.li,A.x(a2,B.m,a0,B.e,B.O,0,B.p),a0)
if(a1.z){a2=A.p(t?9:19)
e=A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,A.M(r.j(0.45),B.r,1),a2,a0,a0,B.o),a0,a0,a0,B.hl,a0,a0,a0,a0)}return A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,q,s,p,new A.ab(B.aC,B.aG,B.x,a1.d,a0,a0),B.o),a0,a0,a0,D.bF6,a0,a0,a0,a0)}}
C.aX5.prototype={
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
if(p.z)o.push(new A.C(B.pz,n,q))
return new A.C(B.d7,A.x(o,B.m,q,B.e,B.O,0,B.p),q)}}
C.Un.prototype={
S(){return new C.bhb()}}
C.bhb.prototype={
gc2d(){var w=this.d
return w===$?this.d=this.a.c:w},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.aH(d,n,x.w).w,l=x.p,k=A.a([D.eFT,D.eFZ],l)
for(w=0;w<8;++w){v=D.a5B[w]
u=o.d
if(u===$){u=o.d=o.a.c
t=u}else t=u
s=v.a
r=u===s?B.Ii:B.zK
q=t===s
r=A.W(r,q?B.eZ:B.bV,n,n,n,17)
q=q?B.c:B.af
r=A.a([r,B.b9,A.c(v.b,n,n,n,n,n,n,new A.I(!0,q,n,n,n,n,13.5,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.aa,new A.bz(1,B.b7,A.c(v.c,n,1,B.a2,n,n,n,B.vU,n,n,n),n)],l)
u=o.d
if((u===$?o.d=o.a.c:u)===s){s=new A.aL(24,24)
p=new A.ay(B.eZ,2,B.r,-1)
s=new A.q(n,n,new A.bD(p,p,p,p),new A.bb(s,s,s,s),n,n,B.o)}else s=n
q=o.a
k.push(A.ax(n,new A.C(B.fg,A.x(A.a([new A.C(B.mW,new A.c1(B.aK,B.e,B.j,B.m,n,B.p,n,0,r,n),n),A.r(n,new A.du(!0,new C.amD(v,q.d,q.e,new C.di5(),n,n),n),B.f,n,n,s,n,n,n,n,n,n,n,n)],l),B.B,n,B.e,B.j,0,B.p),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.di6(o,v),n,n,n,n,n,n,!1,B.a3))}k.push(new A.C(D.bFt,A.bS(D.hj8,n,new C.di7(o,d),A.br(B.b2,n,n,n,n,B.p0,n,n,new A.bc(A.p(16),B.a1),n,n,n)),n))
return A.bo(!0,new A.cV(new A.b_(0,1/0,0,m.a.b*0.9),A.cj(k,n,n,D.bJP,n,n,B.ah,!0),n),!0,!1,B.ae,!0,!0)}}
C.nJ.prototype={
aj(){var w=this
return A.J(["id",w.a,"title",w.b,"body",w.c,"updatedAt",w.d.ac().al()],x.N,x.z)},
bfU(d,e,f){return new C.nJ(this.a,e,d,f)}}
C.Iz.prototype={
xx(d,e,f,g,h,i,j,k,a0,a1,a2,a3){var w=this,v=k==null?w.a:k,u=a2==null?w.b:a2,t=a0==null?w.c:a0,s=e==null?w.d:e,r=f==null?w.e:f,q=a3==null?w.f:a3,p=i==null?w.r:i,o=g==null?w.w:g,n=a1==null?w.x:a1,m=d==null?w.y:d,l=j==null?w.z:j
return new C.Iz(v,u,t,s,r,q,p,o,n,m,l,h==null?w.Q:h)},
aGv(d){var w=null
return this.xx(w,w,w,w,w,d,w,w,w,w,w,w)},
cO3(d){var w=null
return this.xx(w,w,w,w,d,w,w,w,w,w,w,w)},
bfS(d,e,f){var w=null
return this.xx(d,w,w,w,w,w,w,w,e,w,f,w)},
cOI(d){var w=null
return this.xx(w,w,w,w,w,w,d,w,w,w,w,w)},
cOR(d){var w=null
return this.xx(w,w,w,w,w,w,w,w,w,d,w,w)},
cO1(d){var w=null
return this.xx(w,w,w,d,w,w,w,w,w,w,w,w)},
cOT(d){var w=null
return this.xx(w,w,w,w,w,w,w,w,w,w,w,d)},
cNZ(d){var w=null
return this.xx(w,w,d,w,w,w,w,w,w,w,w,w)},
cNU(d){var w=null
return this.xx(w,d,w,w,w,w,w,w,w,w,w,w)},
GO(d){var w=null
return this.xx(w,w,w,w,w,w,w,d,w,w,w,w)},
cP1(d,e,f,g,h,i,j,k,l,m,n){return this.xx(d,e,f,g,null,h,i,j,k,l,m,n)},
aj(){var w=this
return A.J(["style",w.a,"title",w.b,"subtitle",w.c,"emblem",w.d,"foil",w.e,"titleSize",w.f,"position",w.r,"frame",w.w,"texture",w.x,"author",w.y,"ribbon",w.z,"header",w.Q],x.N,x.z)},
cLz(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="title",m="subtitle",l=new C.bSh(d),k=A.aT(d.h(0,"emblem")),j=k==null?o:B.h.M(k),i=A.aT(d.h(0,"titleSize"))
if(i==null)i=o
k=l.$2("style",f)
w=typeof d.h(0,n)=="string"&&B.a.i(A.cU(d.h(0,n))).length!==0?B.a.i(A.cU(d.h(0,n))):o
v=typeof d.h(0,m)=="string"?B.a.i(A.cU(d.h(0,m))):o
u=j!=null&&j>=0&&j<e?j:o
t=l.$2("foil",D.Ea.geE(D.Ea))
s=i==null?o:B.h.D(i,18,36)
r=l.$2("position",D.a7n)
q=l.$2("frame",D.a6F)
l=l.$2("texture",D.a6B)
p=typeof d.h(0,"author")=="string"?B.a.i(A.cU(d.h(0,"author"))):o
return this.cP1(p,u,t,q,r,A.qL(d.h(0,"ribbon"))?A.DD(d.h(0,"ribbon")):o,k,v,l,w,s)}}
C.a05.prototype={
S(){return new C.aCe(A.a([],x.I),D.Pt)},
ge4(){return this.c}}
C.aCe.prototype={
a1(){var w,v=this
v.a3()
v.f=A.An(0,1)
w=$.aA()
v.z=new A.aw(B.az,w)
v.Q=new A.aw(B.az,w)
v.ln()
w=v.a
C.bF1(w.c,w.d).bD(new C.diM(v),x.fL)},
t(){var w,v=this,u=v.f
u===$&&A.d()
u.t()
u=v.z
u===$&&A.d()
w=$.aA()
u.W$=w
u.V$=0
u=v.Q
u===$&&A.d()
u.W$=w
u.V$=0
v.a4()},
ln(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ln=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.LY(s.c,s.d),$async$ln)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.diA(t,r))
t.ay9()
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
gauK(){var w,v=this
if(!J.ca(v.d)){w=v.r
w=w<0||w>=J.aa(v.d)}else w=!0
return w?null:J.t(v.d,v.r)},
ay9(){var w,v,u=this.gauK(),t=this.z
t===$&&A.d()
w=u==null
v=w?null:u.b
t.sb7(0,v==null?"":v)
t=this.Q
t===$&&A.d()
w=w?null:u.c
t.sb7(0,w==null?"":w)},
cgG(d){this.l(new C.dix(this,d))
this.ay9()},
OG(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$OG=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=new C.nJ(B.n.v(1000*Date.now()),"Untitled page","",new A.Y(Date.now(),0,!1))
r=t.a
w=3
return A.b(C.aTd(r.c,r.d,s),$async$OG)
case 3:w=4
return A.b(t.ln(),$async$OG)
case 4:if(t.c==null||J.ca(t.d)){w=1
break}q=J.nF(t.d,new C.di8(s))
p=q>=0?q:J.aa(t.d)-1
t.l(new C.di9(t,p))
t.ay9()
r=t.f
r===$&&A.d()
w=r.f.length!==0?5:6
break
case 5:w=7
return A.b(r.Cu(p+1,B.cn,B.le),$async$OG)
case 7:case 6:case 1:return A.h(u,v)}})
return A.i($async$OG,v)},
C5(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$C5=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=t.z
s===$&&A.d()
r=B.a.i(s.a.a)
s=t.Q
s===$&&A.d()
q=B.a.i(s.a.a)
if(r.length===0){w=1
break}s=t.gauK()
s=s==null?null:s.a
if(s==null)s=B.n.v(1000*Date.now())
p=Date.now()
o=t.a
w=3
return A.b(C.aTd(o.c,o.d,new C.nJ(s,r,q,new A.Y(p,0,!1))),$async$C5)
case 3:w=4
return A.b(t.ln(),$async$C5)
case 4:if(t.c==null){w=1
break}t.l(new C.diB(t))
case 1:return A.h(u,v)}})
return A.i($async$C5,v)},
Pm(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pm=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.gauK()
if(!t.a.f||r==null){w=1
break}s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dih(r),s,null,!0,!0,x.y),$async$Pm)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.a
w=4
return A.b(C.bEM(s.c,s.d,r.a),$async$Pm)
case 4:t.l(new C.dii(t))
w=5
return A.b(t.ln(),$async$Pm)
case 5:if(t.c!=null){s=t.f
s===$&&A.d()
s=s.f.length!==0}else s=!1
if(s){s=t.f
s===$&&A.d()
s.Vb(B.n.D(t.r+1,0,J.aa(t.d)))}case 1:return A.h(u,v)}})
return A.i($async$Pm,v)},
zI(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$zI=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.C5(),$async$zI)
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
return A.b(C.Sm(s,r.r,o,p,q),$async$zI)
case 8:if(e&&t.c!=null){s=t.c
s.toString
A.a8(s,!1).P(!0)}w=1
break
case 7:s=t.c
s.toString
r=t.a
w=9
return A.b(C.hJk(s,r.x,r.r),$async$zI)
case 9:n=e
if(n==null||t.c==null){w=1
break}m=1000*Date.now()
s=t.a
w=10
return A.b(C.LY(s.c,s.d),$async$zI)
case 10:l=e
for(s=n.d,r=J.cL(l),k=0;k<s.length;++k){j=s[k]
q=B.a.i(j.a)
if(q.length===0)q="Page "+(k+1)
r.K(l,new C.nJ(""+(m+k),q,B.a.i(j.b),new A.Y(Date.now(),0,!1)))}r=t.a
w=11
return A.b(C.BC(r.c,r.d,l),$async$zI)
case 11:w=12
return A.b(t.ln(),$async$zI)
case 12:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("The AI wrote your book: "+s.length+" pages.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$zI,v)},
a2d(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a2d=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.C5(),$async$a2d)
case 5:case 4:if(t.c==null){w=1
break}s=t.gzG(0)
r=B.a.i(t.y.c)
if(r.length===0)r="Family Book"
q=B.d.dw(D.A7,new C.diy(t),new C.diz())
p=A.a([],x.fD)
o=t.a.w
if(B.a.i(o).length!==0)p.push(new H.n7("Our Family",o,"",""))
for(o=J.aJ(t.d);o.A();){n=o.gN(o)
p.push(new H.n7(n.b,n.c,"",""))}o=t.c
o.toString
w=6
return A.b(H.hkF(o,new H.t1(s,r,"",p,new H.vc(q.d,null,null,null,null,"","","")),null),$async$a2d)
case 6:case 1:return A.h(u,v)}})
return A.i($async$a2d,v)},
P4(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$P4=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.C5(),$async$P4)
case 5:case 4:s=t.c
if(s==null){w=1
break}w=6
return A.b(A.bW(D.ahQ,null,new C.did(t),s,!0,!0,!0,K.aaL,!1,!1,x.N),$async$P4)
case 6:r=e
if(r==null||t.c==null){w=1
break}q=t.y.cO3(r)
t.l(new C.die(t,q))
s=t.a
w=7
return A.b(C.T_(s.c,s.d,q),$async$P4)
case 7:case 1:return A.h(u,v)}})
return A.i($async$P4,v)},
Ys(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Ys=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(D.ahQ,null,new C.dij(t),r,!0,!0,!0,K.aaL,!1,!1,x.e),$async$Ys)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.dik(t,s))
r=t.a
w=4
return A.b(C.T_(r.c,r.d,s),$async$Ys)
case 4:r=t.f
r===$&&A.d()
if(r.f.length!==0)r.Cu(0,B.e6,B.nA)
case 1:return A.h(u,v)}})
return A.i($async$Ys,v)},
bUy(d){var w=d.c7(),v=B.a.b3(B.n.v(w.gcs()),2,"0"),u=B.a.b3(B.n.v(w.gcN()),2,"0")
return""+w.gcu()+"-"+v+"-"+u},
gzG(d){var w=B.a.i(this.y.b)
if(!(w.length!==0)){w=B.a.i(this.a.r)
if(w.length===0)w="Our Family Book"}return w},
C(d){var w,v,u,t,s,r=this,q=null,p=r.c1s()
if(r.e)w=D.agy
else if(J.ca(r.d)){w=r.y
v=r.gzG(0)
u=r.a.f
t=A.c(u?"Your book is waiting for its first page":"No pages yet",q,q,q,q,q,q,D.fIm,q,q,q)
u=u?"Add pages and turn them like a real book: stories, memories and notes about your family.":"The tree owner has not written any pages on this device."
s=x.p
u=A.a([new A.a6(q,330,new A.C(O.aor,new C.a_i(w,v,0,q),q),q),B.bI,t,B.ak,A.c(u,q,q,q,q,q,q,A.n(q,q,D.kL.j(0.8),q,q,q,q,q,q,q,q,q,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s)
if(r.a.f){w=A.a([B.bI],s)
if(B.a.i(r.a.x).length!==0)w.push(A.ax(q,A.r(q,D.frS,B.f,q,q,new A.q(q,q,q,A.p(18),A.a([new A.ad(0,B.I,B.e2.j(0.45),B.J,18)],x.V),E.xm,B.o),q,q,q,q,Aa.a1N,q,q,q),B.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,r.gcKB(),q,q,q,q,q,q,!1,B.a3))
w.push(B.Y)
w.push(A.iA(D.bXg,D.hiA,r.gaPz(),q))
B.d.u(u,w)}w=A.at(A.cf(A.x(u,B.m,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.eB,q,q,B.ah),q,q,q)}else{w=r.r
w=w<0?"Tap the cover to open the book":"Page "+(w+1)+" of "+J.aa(r.d)
w=A.c(w,q,q,q,q,q,q,A.n(q,q,D.kL.j(0.8),q,q,q,q,q,q,q,q,12,q,q,B.P,q,q,!0,q,0.4,q,q,q,q,q,q),q,q,q)
v=r.f
v===$&&A.d()
u=r.w?B.eg:B.yk
u=A.x(A.a([new A.C(D.bGz,w,q),A.E(A.JU(v,new C.diK(r),J.aa(r.d)+1,q,r.gcgF(),u,B.aK),1),r.bGU()],x.p),B.m,q,B.e,B.j,0,B.p)
w=u}v=x.p
return A.cc(q,D.a_k,new A.an(B.a0,q,B.b_,B.t,A.a([D.aSn,A.bo(!0,A.x(A.a([p,A.E(w,1)],v),B.m,q,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],v),q),q,!1,!1,q,q)},
c1s(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.f)w=B.a.i(f.x).length!==0||J.cM(h.d)
else w=!1
f=A.a([],x.fp)
if(w)f.push(new C.KW(B.e7,"AI",h.gbEL(),!0))
if(h.a.f)f.push(new C.KW(B.lI,"Cover",h.gbPt(),!1))
if(h.a.f)f.push(new C.KW(B.xe,"Header",h.gbKs(),!1))
if(J.cM(h.d)||B.a.i(h.a.w).length!==0)f.push(new C.KW(B.v7,"Print",h.gcpO(),!1))
if(h.a.f&&J.cM(h.d)&&h.r>=0){v=h.w
u=v?B.fW:B.j3
t=v?"Save":"Edit"
f.push(new C.KW(u,t,v?h.gcw6():new C.diu(h),!1))}if(h.a.f)f.push(new C.KW(B.i2,"Add page",h.gaPz(),!1))
v=C.hF5(h.y.Q)
u=h.gzG(0)
t=B.a.i(h.y.c)
if(t.length===0)t="Family Book"
s=J.aa(h.d)
r=J.aa(h.d)===1?"page":"pages"
q=x.p
p=A.a([],q)
for(o=f.length,n=x.O,m=0;m<f.length;f.length===o||(0,A.H)(f),++m){l=f[m]
if(l.d)k=D.dQb
else{k=new A.aL(10,10)
j=A.a([B.c.j(0.14),B.c.j(0.05)],n)
i=new A.ay(E.kk.j(0.5),1,B.r,-1)
j=A.r(g,A.W(l.a,D.kL,g,g,g,17),B.f,g,g,new A.q(g,g,new A.bD(i,i,i,i),new A.bb(k,k,k,k),g,new A.ab(B.a5,B.a9,B.x,j,g,g),B.o),g,32,g,g,g,g,g,32)
k=j}j=D.kL.j(0.85)
p.push(new A.bz(1,B.b7,A.ax(B.c_,A.x(A.a([k,B.bD,A.c(l.b,g,1,g,g,g,g,new A.I(!0,j,g,g,g,g,9.5,B.F,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)],q),B.m,g,B.e,B.O,0,B.p),B.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l.c,g,g,g,g,g,g,!1,B.a3),g))}return new C.amD(v,u,t+" \xb7 "+s+" "+r,new C.div(h),A.B(p,B.m,g,B.e,B.j,0,g,g),g)},
B3(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$B3=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.C5(),$async$B3)
case 5:case 4:if(t.c==null){w=1
break}s=A.a([],x.s)
for(r=J.aJ(t.d);r.A();){q=r.gN(r)
s.push(q.b+" "+q.c)}p=H.a44(B.d.aK(s," "))
s=t.c
s.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.dia(t,p),s,null,!0,!0,x.N),$async$B3)
case 6:o=e
if(o==null||t.c==null){w=1
break}w=o==="write"?7:9
break
case 7:w=10
return A.b(t.zI(),$async$B3)
case 10:w=8
break
case 9:w=o==="fix"?11:13
break
case 11:w=14
return A.b(t.F_(),$async$B3)
case 14:w=12
break
case 13:w=o==="polish"?15:17
break
case 15:w=18
return A.b(t.Gr("Swahili (Kiswahili)",!0),$async$B3)
case 18:w=16
break
case 17:w=19
return A.b(t.cH1(o==="sw"?"Swahili (Kiswahili)":"English"),$async$B3)
case 19:case 16:case 12:case 8:case 1:return A.h(u,v)}})
return A.i($async$B3,v)},
a_o(d,e,f,g,h){var w=null,v=A.p(16),u=B.c.j(0.07),t=A.p(16),s=A.M(E.kk.j(0.3),B.r,1),r=x.p
return new A.C(B.cx,A.aM(!1,v,!0,A.r(w,A.B(A.a([A.r(w,A.W(e,B.c,w,w,w,21),B.f,w,w,new A.q(w,w,w,w,w,E.xm,B.a7),w,42,w,w,w,w,w,42),B.bc,A.E(A.x(A.a([A.c(f,w,w,w,w,w,w,A5.Wy,w,w,w),A.c(g,w,w,w,w,w,w,B.B4,w,w,w)],r),B.B,w,B.e,B.j,0,B.p),1)],r),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(u,w,s,t,w,w,B.o),w,w,w,w,B.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.diw(d,h),w,w,w,w,w,w,w),w)},
F_(){return this.bU1()},
bU1(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$F_=A.e(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6={}
a7=r.c
a7.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.din(r),a7,null,!0,!0,x.ei),$async$F_)
case 3:q=b0
if(q==null||r.c==null){w=1
break}g=A.A(r.d,x.B)
p=g
f=r.y
o=new A.eC("Working on it\u2026",$.aA())
a6.a=!0
a7=r.c
a7.toString
A.cp(null,null,!1,null,new C.dio(o),a7,null,!0,!0,x.H).fK(new C.dip(a6))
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
return A.b(C.aiC(a0,a7,new C.diq(o),d,l,e,j),$async$F_)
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
J.aTI(l,0)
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
a7=j.bfU(m.b.h(0,a4).b,a7,new A.Y(Date.now(),0,!1))
j=a7}else j=J.t(p,a4)
l.push(j)}j=r.a
w=11
return A.b(C.BC(j.c,j.d,l),$async$F_)
case 11:w=12
return A.b(r.ln(),$async$F_)
case 12:case 10:w=m.c!=null&&m.c.a!==0?13:14
break
case 13:l=r.y
j=m.c
j.toString
a7=A.a([],x.s)
for(a1=0;a1<8;++a1)a7.push(D.A7[a1].a)
a5=l.cLz(j,12,a7)
l=r.a
w=15
return A.b(C.T_(l.c,l.d,a5),$async$F_)
case 15:if(r.c!=null)r.l(new C.dir(r,a5))
l=r.f
l===$&&A.d()
if(l.f.length!==0&&q.a==="cover")l.Cu(0,B.e6,B.nA)
a3=!0
case 14:l=r.c
if(l==null){w=1
break}l=l.L(x.q).f
j=A.c(m.a,null,null,null,null,null,null,null,null,null,null)
l.T(A.b6(a3?A.cBd("Undo",new C.dis(r,p,f),null):null,null,null,null,null,B.t,null,j,null,B.en,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$F_,v)},
Gr(d,e){return this.cH2(d,e)},
cH1(d){return this.Gr(d,!1)},
cH2(a2,a3){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Gr=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:f={}
e=A.A(r.d,x.B)
d=e
a0=new A.eC("Starting\u2026",$.aA())
f.a=!0
k=r.c
k.toString
A.cp(null,null,!1,null,new C.diD(a0),k,null,!0,!0,x.H).fK(new C.diE(f))
q=null
p=null
t=4
o=A.a([],x.L)
for(k=d,j=k.length,i=0;i<k.length;k.length===j||(0,A.H)(k),++i){n=k[i]
J.bR(o,new A.y(n.b,n.c))}m=o
w=a3?7:9
break
case 7:w=10
return A.b(H.a4m(m,new C.diF(a0)),$async$Gr)
case 10:w=8
break
case 9:w=11
return A.b(C.bGv(new C.diG(a0),m,a2),$async$Gr)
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
J.aTI(o,0)
o=r.c
if(o==null){w=1
break}if(p==null){o=o.L(x.q).f
k=q
o.T(A.b6(null,null,null,null,null,B.t,null,A.c(k==null?y.y:k,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}o=A.a([],x.I)
for(g=0;g<J.aa(d);++g){k=J.t(d,g)
j=J.t(p,g)
o.push(k.bfU(J.t(p,g).b,j.a,new A.Y(Date.now(),0,!1)))}k=r.a
w=12
return A.b(C.BC(k.c,k.d,o),$async$Gr)
case 12:w=13
return A.b(r.ln(),$async$Gr)
case 13:o=r.c
if(o==null){w=1
break}o=o.L(x.q).f
if(a3)k="I rewrote your Swahili so it reads naturally."
else k="Your book is now in "+(B.a.Z(a2,"Swahili")?"Swahili":"English")+"."
k=A.c(k,null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(A.cBd("Undo",new C.diH(r,d),null),null,null,null,null,B.t,null,k,null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Gr,v)},
bGU(){var w,v=this,u=null,t=v.r+1,s=t>0,r=s?new C.dib(v):u
r=A.aK(u,u,u,u,A.W(D.bSS,s?D.kL:B.aY,u,u,u,30),u,u,u,r,u,u,u,u,"Previous page",u)
if(v.a.f&&J.cM(v.d)&&!v.w&&v.r>=0)s=A.iA(A.W(B.wZ,B.GQ,u,u,u,16),A.c("Delete page",u,u,u,u,u,u,A.n(u,u,B.GQ,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),v.gbP5(),u)
else{s=v.w?"Writing\u2026 swiping is off while you edit":"Swipe to turn the page"
s=A.c(s,u,u,u,u,u,u,A.n(u,u,D.kL.j(0.65),u,u,u,u,u,u,u,u,11.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)}s=A.E(A.at(s,u,u,u),1)
w=t<J.aa(v.d)?new C.dic(v):u
return A.bo(!0,new A.C(D.bGm,A.B(A.a([r,s,A.aK(u,u,u,u,A.W(B.eT,t<J.aa(v.d)?D.kL:B.aY,u,u,u,30),u,u,u,w,u,u,u,u,"Next page",u)],x.p),B.m,u,B.e,B.j,0,u,u),u),!0,!1,B.ae,!0,!1)}}
C.a09.prototype={
S(){return new C.bhA(new A.aw(B.az,$.aA()))}}
C.bhA.prototype={
ga3q(){var w,v=this.e
if(v===$){w=this.a
if(w.c)v="page"
else v=w.d?"book":"cover"
v=this.e=v}return v},
t(){var w=this.d
w.W$=$.aA()
w.V$=0
this.a4()},
gbSE(){switch(this.ga3q()){case"cover":var w=D.dcu
break
case"book":w=D.d7o
break
default:w=D.dGx
break}return w},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.p(26),n=E.kk.j(0.5),m=x.p,l=A.B(A.a([D.dQc,B.ar,D.bLZ,A.aK(p,p,p,p,B.lK,p,p,p,new C.dky(d),p,p,p,p,p,p)],m),B.m,p,B.e,B.j,0,p,p),k=A.a([],m),j=q.a
if(j.c)k.push(A.iS(p,p,p,p,A.c("This page ("+j.e+")",p,p,p,p,p,p,p,p,p,p),p,new C.dkz(q),q.ga3q()==="page",p,p,p,p))
if(q.a.d)k.push(A.iS(p,p,p,p,D.hde,p,new C.dkA(q),q.ga3q()==="book",p,p,p,p))
k.push(A.iS(p,p,p,p,D.h0r,p,new C.dkB(q),q.ga3q()==="cover",p,p,p,p))
k=A.bY(B.bE,k,B.bp,p,6,8)
j=B.c.j(0.07)
j=A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),q.d,p,p,p,p,p,2,A.bC(p,new A.b7(4,A.p(16),B.a1),p,p,p,p,p,p,!0,p,p,p,p,p,p,j,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,B.jl,"Say it in your own words\u2026",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,6,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p)
w=A.a([],m)
for(v=q.gbSE(),u=v.length,t=0;t<u;++t){s=v[t]
r=A.c(s,p,p,p,p,p,p,X.Lm,p,p,p)
w.push(A.mB(p,B.c.j(0.08),p,r,B.hV,new C.dkC(q,s),p,p,p,p))}return A.eW(p,E.Cf,A.cf(A.x(A.a([l,B.Y,D.hgs,B.ak,k,B.ad,j,B.Q,A.bY(B.bE,w,B.bp,p,6,6),B.ay,A.dp(D.bXd,p,D.hhd,new C.dkD(q,d),A.br(B.b2,p,p,p,p,B.p0,p,p,new A.bc(A.p(16),B.a1),p,p,p)),B.at,D.hbw],m),B.B,p,B.e,B.O,0,B.p),B.t,p,B.y,p,p,B.f7,p,p,B.ah),p,p,p,B.P9,p,B.dh,p,new A.bc(o,new A.ay(n,1.4,B.r,-1)),p)}}
C.a07.prototype={
S(){return new C.aCh(A.a([],x.gA))},
ge4(){return this.c}}
C.agm.prototype={}
C.aCh.prototype={
a1(){this.a3()
this.ln()},
ln(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$ln=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
w=3
return A.b(C.Sp(p.c,p.d),$async$ln)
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
return A.b(C.bF1(r.c,q),$async$ln)
case 6:j=e
i=J
w=7
return A.b(C.LY(t.a.c,q),$async$ln)
case 7:m.push(new l.agm(k,j,i.aa(e)))
w=4
break
case 5:if(t.c==null){w=1
break}t.l(new C.dj0(t,n))
case 1:return A.h(u,v)}})
return A.i($async$ln,v)},
bba(d){var w=B.a.i(d.b.b)
if(!(w.length!==0)){w=B.a.i(this.a.f)
if(w.length===0)w="Our Family Book"}return w},
RC(d,e){return this.cii(0,e)},
cii(d,e){var w=0,v=A.j(x.H),u=this,t,s
var $async$RC=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.a8(s,!1).cf(A.ek(new C.dj_(u,e),!0,null,x.y)),$async$RC)
case 2:t=g
w=3
return A.b(u.ln(),$async$RC)
case 3:if(t===!0&&u.c!=null)u.c.L(x.q).f.T(D.aWq)
return A.h(null,v)}})
return A.i($async$RC,v)},
Gt(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gt=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.d.length>=6){t.c.L(x.q).f.T(D.aWl)
w=1
break}s=t.a
r=s.w
w=B.a.i(r).length===0?3:4
break
case 3:w=5
return A.b(C.ahW(s.c,s.d),$async$Gt)
case 5:q=e
w=6
return A.b(t.ln(),$async$Gt)
case 6:w=q!=null&&t.c!=null?7:8
break
case 7:w=9
return A.b(t.RC(0,B.d.fb(t.d,new C.dj4(q))),$async$Gt)
case 9:case 8:w=1
break
case 4:p=t.c
p.toString
o=s.c
n=s.d
w=10
return A.b(C.Sm(p,s.f,r,n,o),$async$Gt)
case 10:m=e
w=11
return A.b(t.ln(),$async$Gt)
case 11:if(m&&t.c!=null)t.c.L(x.q).f.T(D.aWq)
case 1:return A.h(u,v)}})
return A.i($async$Gt,v)},
R0(d,e){return this.ctN(0,e)},
ctN(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$R0=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dj3(t,e),s,null,!0,!0,x.y),$async$R0)
case 3:if(g!==!0){w=1
break}s=t.a
w=4
return A.b(C.a4y(s.c,s.d,e.a),$async$R0)
case 4:w=5
return A.b(t.ln(),$async$R0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$R0,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.e&&o.d.length<6,l=x.p,k=A.a([],l)
for(w=o.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)k.push(o.bGX(w[u]))
if(m){t=6-o.d.length
w=A.p(18)
v=B.c.j(0.05)
s=A.M(E.kk.j(0.6),B.r,1.6)
r=t===1?"space":"spaces"
k.push(A.ax(n,new A.h5(0.7142857142857143,A.r(n,A.x(A.a([D.dQd,B.ad,D.eEP,B.at,A.c(""+t+" "+r+" left",n,n,n,n,n,n,A.n(n,n,D.kL.j(0.65),n,n,n,n,n,n,n,n,11.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],l),B.m,n,B.bb,B.j,0,B.p),B.f,n,n,new A.q(v,n,s,w,n,n,B.o),n,n,n,n,n,n,n,n),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,o.gcKx(),n,n,n,n,n,n,!1,B.a3))}w=A.p(22)
v=A.M(E.kk.j(0.85),B.r,1.6)
s=A.ax(n,A.r(n,D.c47,B.f,n,n,new A.q(B.w.j(0.3),n,A.M(E.kk.j(0.6),B.r,1),n,n,n,B.a7),n,32,n,n,n,n,n,32),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dj5(d),n,n,n,n,n,n,!1,B.a3)
r=A.p(14)
q=B.w.j(0.3)
p=A.M(E.kk.j(0.5),B.r,1)
w=A.r(n,A.B(A.a([s,B.bc,D.bMk,A.r(n,A.c(""+o.d.length+" of 6",n,n,n,n,n,n,D.fHo,n,n,n),B.f,n,n,new A.q(q,n,p,r,n,n,B.o),n,n,n,n,B.hx,n,n,n)],l),B.m,n,B.e,B.j,0,n,n),B.f,n,n,new A.q(n,n,v,w,n,D.c9O,B.o),n,n,n,Ag.OY,D.bEh,n,n,n)
if(o.e)k=D.agy
else k=k.length===0?D.bf_:A.ch(new C.dj6(k))
return A.cc(n,D.a_k,new A.an(B.a0,n,B.b_,B.t,A.a([D.aSn,A.bo(!0,A.x(A.a([w,A.E(k,1)],l),B.m,n,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],l),n),n,!1,!1,n,n)},
bGX(d){var w,v,u=this,t=null,s=u.bba(d),r=d.c,q=x.p,p=A.a([A.bT(0,new A.dy(B.dP,B.A,B.f,new A.a6(300,420,new C.a_i(d.b,s,r,t),t),t),0,0,0)],q)
if(u.a.e)p.push(A.ao(t,A.ax(t,A.r(t,D.c3o,B.f,t,t,new A.q(B.w.j(0.55),t,A.M(B.aY,B.r,1),t,t,t,B.a7),t,28,t,t,t,t,t,28),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.diY(u,d),t,t,t,t,t,t,!1,B.a3),t,t,t,6,6,t))
w=A.c(s,t,1,B.a2,t,t,t,D.fH1,t,t,t)
v=r===1?"page":"pages"
return A.ax(t,A.x(A.a([new A.h5(0.7142857142857143,new A.an(B.a0,t,B.ac,B.t,p,t),t),B.Q,w,A.c(""+r+" "+v,t,t,t,t,t,t,A.n(t,t,D.kL.j(0.6),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],q),B.m,t,B.e,B.j,0,B.p),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.diZ(u,d),t,t,t,t,t,t,!1,B.a3)}}
C.KW.prototype={}
C.a_i.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.d.dw(D.A7,new C.cQh(m),new C.cQi()),j=m.c,i=D.Ea.h(0,j.e),h=A.b1(i==null?4293444714:i)
i=j.r
if(i==="top")w=B.e
else w=i==="bottom"?B.o_:B.bb
v=new C.cQj(h)
i=A.a([new A.ad(0,B.I,B.w.j(0.6),D.eBy,28)],x.V)
u=x.p
t=A.a([A.bT(0,A.b4(l,l,l,new C.beK(j.x,h,l),B.aw),0,0,0),A.ao(0,A.r(l,l,B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.45),B.L],x.O),l,l),B.o),l,l,l,l,l,l,l,l),l,l,0,l,0,26)],u)
for(s=0;s<6;++s){r=new A.aL(3,3)
t.push(new A.cS(8,40+s*46,l,l,l,l,A.r(l,l,B.f,l,l,new A.q(h.j(0.7),l,l,new A.bb(r,r,r,r),l,l,B.o),l,22,l,l,l,l,l,6),l))}r=j.w
if(r==="double")B.d.u(t,A.a([v.$4(D.aot,8,0.85,2.2),v.$4(D.bJf,5,0.45,1)],u))
else if(r==="single")t.push(v.$4(D.aot,8,0.85,2.4))
else if(r==="corners")t.push(A.bT(0,new A.C(D.bJa,A.b4(l,l,l,new C.beB(h,l),B.aw),l),0,0,0))
r=A.W(D.aDw[B.n.D(j.d,0,11)],h.j(0.95),l,l,l,44)
q=A.c(m.d,l,4,B.a2,l,l,l,A.n(l,l,h,l,l,l,l,l,l,l,l,j.f,l,l,B.u,l,1.2,!0,l,0.5,l,l,l,D.aAH,l,l),B.K,l,l)
p=A.r(l,l,B.f,h.j(0.7),l,l,l,2,l,l,l,l,l,90)
o=B.a.i(j.c)
if(!(o.length!==0)){o=m.e
if(o===0)o="A family story"
else{n=o===1?"page":"pages"
n=""+o+" "+n+" of our story"
o=n}}o=A.a([r,B.ay,q,B.ad,p,B.ad,A.c(o,l,l,l,l,l,l,A.n(l,l,h.j(0.85),l,l,l,l,l,l,l,l,14,B.cJ,l,l,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)],u)
r=B.a.i(j.y)
if(r.length!==0)B.d.u(o,A.a([B.aO,A.c(r,l,2,B.a2,l,l,l,A.n(l,l,h.j(0.9),l,l,l,l,l,l,l,l,13,l,l,B.F,l,l,!0,l,1.2,l,l,l,l,l,l),B.K,l,l)],u))
t.push(A.bT(0,new A.C(D.bJI,A.x(o,B.m,l,w,B.j,0,B.p),l),0,0,0))
if(j.z)t.push(A.ao(l,A.b4(l,l,l,new C.aJc(l),D.fwK),l,l,l,46,0,l))
return A.r(l,A.bB(D.af7,new A.an(B.a0,l,B.ac,B.t,t,l),B.ap),B.f,l,l,new A.q(l,l,l,D.af7,i,new A.ab(B.aC,B.aG,B.x,k.c,l,l),B.o),l,l,l,l,l,l,l,l)}}
C.beK.prototype={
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
C.beB.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.T(),j=A.L(),i=this.b
j.r=i.j(0.9).gp(0)
j.b=B.ab
j.c=2.4
j.d=B.bF
for(w=e.a,v=e.b,v=[D.fj7,new A.aX([w,0,-1,1]),new A.aX([0,v,1,-1]),new A.aX([w,v,-1,-1])],w=v.length,u=x.v,k=k.r,t=0;t<w;++t){s=v[t].a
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
C.uX.prototype={}
C.a_E.prototype={
S(){return new C.beI()}}
C.beI.prototype={
goQ(){var w=this.d
return w===$?this.d=this.a.c:w},
gzG(d){var w,v=this.e
if(v===$){w=this.a.c
v=this.e=new A.aw(new A.bh(w.b,B.b6,B.aN),$.aA())}return v},
gaDC(){var w,v=this.f
if(v===$){w=this.a.c
v=this.f=new A.aw(new A.bh(w.c,B.b6,B.aN),$.aA())}return v},
gatm(){var w,v=this.r
if(v===$){w=this.a.c
v=this.r=new A.aw(new A.bh(w.y,B.b6,B.aN),$.aA())}return v},
t(){var w=this,v=w.gzG(0),u=v.W$=$.aA()
v.V$=0
v=w.gaDC()
v.W$=u
v.V$=0
v=w.gatm()
v.W$=u
v.V$=0
w.a4()},
atY(d,e,f,g){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=d.length,v=0;v<w;++v){u=d[v]
t=g.h(0,u)
r.push(A.iS(s,s,s,s,A.c(t==null?u:t,s,s,s,s,s,s,s,s,s,s),s,new C.d9k(this,f,u),e===u,s,s,s,s))}return A.bY(B.bE,r,B.bp,s,6,8)},
azD(d){var w=null,v=B.c.j(0.07)
return A.bC(w,new A.b7(4,A.p(14),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,v,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.na,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
C(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.goQ(),a0=f.gzG(0),a1=a0.a.a,a2=f.gaDC(),a3=a2.a.a,a4=f.gatm(),a5=d.bfS(a4.a.a,a3,a1)
a1=x.w
a3=A.aH(a6,e,a1).w
a1=A.aH(a6,e,a1).w
d=B.a.i(a5.b)
if(d.length===0)d=f.a.d
d=A.at(new A.a6(190,260,new A.dy(B.dP,B.A,B.f,new A.a6(270,370,new C.a_i(a5,d,f.a.e,e),e),e),e),e,e,e)
a0=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a0,e,e,e,e,e,2,f.azD("Title on the cover"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9J(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
a2=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a2,e,e,e,e,e,2,f.azD("Small line under it (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9K(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
w=x.p
v=A.a([],w)
for(u=0;u<8;++u){t=D.A7[u]
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
q=t.a
p=s.a===q?B.c:B.aY
q=r.a===q
o=new A.ay(p,q?3:1,B.r,-1)
p=A.r(e,e,B.f,e,e,new A.q(e,e,new A.bD(o,o,o,o),e,e,new A.ab(B.aC,B.aG,B.x,t.c,e,e),B.a7),e,46,e,e,e,e,e,46)
q=q?B.c:B.aF
v.push(A.ax(e,A.x(A.a([p,B.cT,A.c(t.b,e,e,e,e,e,e,new A.I(!0,q,e,e,e,e,10.5,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9L(f,t),e,e,e,e,e,e,!1,B.a3))}v=A.bY(B.bE,v,B.bp,e,10,10)
q=A.a([],w)
for(n=0;n<12;++n){s=f.d
p=(s===$?f.d=f.a.c:s).d===n?B.b2.j(0.35):B.c.j(0.07)
m=new A.aL(14,14)
s=f.d
o=new A.ay((s===$?f.d=f.a.c:s).d===n?B.eZ:B.L,2,B.r,-1)
q.push(A.ax(e,A.r(e,A.W(D.aDw[n],B.c,e,e,e,24),B.f,e,e,new A.q(p,e,new A.bD(o,o,o,o),new A.bb(m,m,m,m),e,e,B.o),e,46,e,e,e,e,e,46),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9M(f,n),e,e,e,e,e,e,!1,B.a3))}q=A.bY(B.bE,q,B.bp,e,8,8)
a4=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a4,e,e,e,e,e,2,f.azD("Author or family name line (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9N(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
p=A.c("LETTERING COLOUR",e,e,e,e,e,e,N.vY,e,e,e)
m=A.a([],w)
for(l=D.Ea.gdT(D.Ea),l=l.gad(l);l.A();){k=l.gN(l)
j=A.b1(k.b)
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
i=k.a
h=s.e===i?B.eZ:B.aY
g=r.e===i
o=new A.ay(h,g?3:1,B.r,-1)
j=A.r(e,e,B.f,e,e,new A.q(j,e,new A.bD(o,o,o,o),e,e,e,B.a7),e,34,e,e,e,e,e,34)
h=g?B.c:B.aF
m.push(A.ax(e,A.x(A.a([j,B.bD,A.c(i,e,e,e,e,e,e,new A.I(!0,h,e,e,e,e,10,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9O(f,k),e,e,e,e,e,e,!1,B.a3))}m=A.bY(B.bE,m,B.bp,e,8,10)
l=A.c("TITLE SIZE",e,e,e,e,e,e,N.vY,e,e,e)
k=f.goQ()
return new A.C(new A.R(0,0,0,a3.f.d),A.bo(!0,new A.cV(new A.b_(0,1/0,0,a1.a.b*0.92),A.cj(A.a([D.haZ,B.ad,d,B.aO,a0,B.Y,a2,B.ay,D.hh_,B.Q,v,B.ay,D.hb6,B.Q,q,B.ay,a4,B.ay,p,B.Q,m,B.ay,l,A.lA(e,9,e,""+B.h.R(f.goQ().f),36,18,e,new C.d9P(f),k.f),A.c("WHERE THE WORDS SIT",e,e,e,e,e,e,N.vY,e,e,e),B.ak,f.atY(D.a7n,f.goQ().r,new C.d9Q(f),D.dJW),B.ad,A.c("BORDER",e,e,e,e,e,e,N.vY,e,e,e),B.ak,f.atY(D.a6F,f.goQ().w,new C.d9R(f),D.dK1),B.ad,A.c("COVER MATERIAL",e,e,e,e,e,e,N.vY,e,e,e),B.ak,f.atY(D.a6B,f.goQ().x,new C.d9T(f),D.dLH),B.ak,A.j7(e,B.b2,e,B.ae,e,new C.d9U(f),e,e,e,D.h5u,f.goQ().z),B.bI,A.bS(D.h9G,e,new C.d9V(f,a6),A.br(B.b2,e,e,e,e,B.p0,e,e,new A.bc(A.p(16),B.a1),e,e,e))],w),e,e,Q.anT,e,e,B.ah,!0),e),!0,!1,B.ae,!0,!0),e)}}
C.aJc.prototype={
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
u.san(D.cas.aC(0,new A.a1(0,0,0+w,0+v)))
d.ae(t,u)},
aH(d){return!1}}
C.bk7.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a5.a,a1=a5.b,a2=0+a0,a3=0+a1
$.T()
w=A.L()
w.san(D.c9A.aC(0,new A.a1(0,0,a2,a3)))
a4.aG(new A.a1(0,0,a2,a3),w)
v=B.h.cA(a1/112)
u=new A.e6()
u.d_(4)
for(w=x.O,t=a4.c,s=0;s<v;){++s
r=s*112
for(q=r-14,p=q+2,o=-r,n=6;n<a0;){m=14+u.ah()*20
l=56+u.ah()*40
k=D.dct[u.aL(9)]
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
p.san(D.c8U.aC(0,new A.a1(0,r,a2,q)))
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
C.bcW.prototype={
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.c,m=B.a.i(n.c),l=A.ag("[ \t]{2,}",!0,!1,!1,!1),k=A.aF(m,l," ")
m=x.p
l=A.a([],m)
for(w=3;w>=1;--w){v=-w
l.push(new A.cS(14,w*2,v*2.2,v*2,o,o,new A.bQ(new A.q(A.ap(D.kL,D.bwl,w/4),o,new A.bD(B.a1,new A.ay(B.w.j(0.12),1,B.r,-1),B.a1,B.a1),B.MB,o,o,B.o),B.bl,o,o),o))}v=x.V
u=A.a([new A.ad(0,B.I,B.w.j(0.35),B.aNR,8)],v)
t=A.a([],m)
for(w=0;w<5;++w){s=new A.aL(2,2)
t.push(A.r(o,o,B.f,o,o,new A.q(E.kk.j(0.6),o,o,new A.bb(s,s,s,s),o,o,B.o),o,14,o,o,o,o,o,3))}u=A.r(o,A.x(t,B.m,o,B.tA,B.j,0,B.p),B.f,o,o,new A.q(o,o,o,D.b7k,u,D.caq,B.o),o,o,o,o,o,o,o,14)
v=A.a([new A.ad(0,B.I,B.w.j(0.4),B.e_,18)],v)
t=A.ao(o,A.b4(o,o,o,new C.aJc(o),D.fwF),o,o,o,26,-2,o)
s=A.a([],m)
r=p.z
q=B.a.i(r)
if(q.length!==0)s.push(new C.aX5(p.y,r,L.j0,o))
r=n.d
q=p.x
if(p.f)n=A.x(A.a([A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.r,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Page title",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fVC,!0,B.a8,o,B.as,o,o,o,o),A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.45),o,o,o,o,o,o,o,o,11,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Y,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.w,o,o,o,o,o,2,A.bC(o,B.f3,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Write your family story here\u2026",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!0,o,B.am,o,o,o,o,o,o,o,o,o,o,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fMk,!0,B.a8,B.B0,B.as,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,B.p)
else{n=A.a([A.c(n.b,o,o,o,o,o,o,D.fVw,o,o,o),B.at,A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,11,B.cJ,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Q,A.B(A.a([A.E(A.r(o,o,B.f,D.Gy.j(0.35),o,o,o,1,o,o,o,o,o,o),1),new A.C(B.fF,A.c("\u2766",o,o,o,o,o,o,A.n(o,o,D.Gy.j(0.7),o,o,o,o,o,o,o,o,16,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),A.E(A.r(o,o,B.f,D.Gy.j(0.35),o,o,o,1,o,o,o,o,o,o),1)],m),B.m,o,B.e,B.j,0,o,o),B.ay],m)
if(k.length===0)n.push(A.c("This page is blank. Tap the pencil to write.",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.4),o,o,o,o,o,o,o,o,16,o,o,o,o,1.7,!0,o,o,o,o,o,o,o,o),o,o,o))
else n.push(A.KA(A.cY(A.a([A.cY(o,o,o,o,o,o,o,o,o,D.fPA,B.a.aw(k,0,1)),A.cY(o,o,o,o,o,o,o,o,o,o,B.a.aZ(k,1))],x.R),o,o,o,o,o,o,o,o,o,o),o,o,A.n(o,o,L.j0.j(0.93),o,o,o,o,o,o,o,o,16.5,o,o,o,o,1.72,!0,o,o,o,o,o,o,o,o),o))
n=A.cf(A.x(n,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,o,o,o,B.ah)}s.push(A.E(n,1))
s.push(new A.C(B.hg,A.c("\u2014 "+p.d+" \u2014",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,12,o,o,o,o,o,!0,o,1,o,o,o,o,o,o),B.K,o,o),o))
l.push(A.B(A.a([u,A.E(A.r(o,A.bB(B.MB,new A.an(B.a0,o,B.ac,B.t,A.a([t,new A.C(D.bIJ,A.x(s,B.al,o,B.e,B.j,0,B.p),o),A.ao(0,new A.bQ(new A.q(o,o,o,o,o,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.16),B.L],x.O),o,o),B.o),B.bl,o,o),o,o,0,o,0,22)],m),o),B.ap),B.f,o,o,new A.q(o,o,o,B.MB,v,D.caV,B.o),o,o,o,o,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,o,o))
return new A.an(B.a0,o,B.ac,B.t,l,o)}}
C.amE.prototype={
S(){return new C.amF(new A.eC(0,$.aA()),new C.bU5(),new C.amX(),D.hWb,null,null)},
gd4(){return this.d}}
C.a2n.prototype={
a8(){return"_Step."+this.b}}
C.amF.prototype={
gDk(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,6,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nk(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gUt(){var w=this.gho(0)
return w.gA0()==null?"Babu":B.a.i(w.gA0().b)},
a1(){var w,v=this
v.a3()
w=v.gho(0).gA0()
w=w==null?null:w.c
v.r.b=w===D.oB
w=v.qi(new C.bSr(v))
w.fZ(0)
v.x!==$&&A.aV()
v.x=w
v.a3m("Come closer, my children. I am "+v.gUt()+", elder of the "+v.a.c.b+" family. Tonight, by this fire, we remember who we are.")},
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
w.bwA()},
a3m(d){var w=this,v=w.y
if(v!=null)v.a5(0)
w.db=d
w.dx=0
w.r.c=!0
w.y=A.dD(E.a0Z,new C.bSl(w))},
bsY(){var w,v=this
if(v.dx>=v.db.length)return
w=v.y
if(w!=null)w.a5(0)
v.l(new C.bSu(v))},
aeu(d){var w=this.r
w.a=d
w.e=this.f.a
w.w=this.cy},
bsQ(){return this.baI()},
baI(){var w=this,v=w.gDk()[w.as],u=v.e
u=u.length!==0?u:v.d
w.l(new C.bSm(w))
w.a3m(u)
v=w.z
if(v!=null)v.a5(0)
w.z=A.cG(B.pw,new C.bSn(w))},
cLG(){var w=this
w.l(new C.bSq(w))
w.a3m(w.gDk()[w.as].a)},
LR(d){var w,v,u,t,s,r,q,p=this
if(p.Q!==D.aec)return
w=p.gDk()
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
p.l(new C.bSp(p,d,u,q))
p.a3m(u?D.dtM[q.aL(4)]+" "+w[p.as].d:D.dq2[q.aL(3)]+" "+w[p.as].d)},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.as
q=t.gDk()
p=q.length
w=r+1>=p?3:4
break
case 3:s=C.bH7(t.at,t.ay,p)
t.l(new C.bSs(t,s))
t.a3m(t.at>=q.length-1?"You carry the family now. Never let the fire go out.":"You listened well tonight. Come again, and the fire will burn higher.")
w=5
return A.b(C.BW(t.a.d,s),$async$kO)
case 5:t.cx=f
r=t.a
w=6
return A.b(C.BX(r.d,r.c.a,"fire",t.at*10),$async$kO)
case 6:t.dy=f
if(t.c!=null)t.l(new C.bSt())
w=1
break
case 4:++t.as
t.baI()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w=this,v=null,u=w.f,t=x.p
return A.cc(v,D.Zk,new A.an(B.a0,v,B.ac,B.t,A.a([A.bT(0,new A.dS(A.b4(v,v,v,new C.aXa(u,w.r,w.w,u),B.aw),v),0,0,0),A.bo(!0,A.x(A.a([w.ccd(0),B.b8,w.bRP()],t),B.m,v,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],t),v),v,!1,!1,v,v)},
ccd(d){var w,v,u,t=this,s=null,r=A.aK(s,s,s,s,Ae.a4F,s,s,s,new C.bSo(t),s,s,s,s,s,s),q=x.p,p=A.a([],q)
for(w=0;w<t.gDk().length;++w){v=t.as
if(w<v||t.Q===D.b3E)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,D.bE2,s,s,s,22))}p=A.E(A.x(A.a([D.h2l,A.B(p,B.m,s,B.e,B.j,0,s,s)],q),B.B,s,B.e,B.j,0,B.p),1)
v=A.p(14)
u=A.M(B.fB,B.r,1)
return new A.C(D.bJS,A.B(A.a([r,p,A.r(s,A.c("\ud83d\udd25 "+B.h.R(t.cy*100)+"%",s,s,s,s,s,s,B.kd,s,s,s),B.f,s,s,new A.q(B.ba,s,u,v,s,s,B.o),s,s,s,s,B.hx,s,s,s)],q),B.m,s,B.e,B.j,0,s,s),s)},
bRP(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gho(0).gA0()
if(h==null)w=1
else w=h.c===D.oB?0:1
v=j.dx
u=j.db
t=D.qC.j(0.96)
s=A.p(22)
r=A.M(B.cU,B.r,3)
q=A.b4(i,i,i,new C.bpD(w,i),B.aw)
p=A.c(j.Q===D.aec?j.gUt()+" asks":"Elder "+j.gUt(),i,i,i,i,i,i,D.aXF,i,i,i)
o=j.db
o=B.a.aw(o,0,Math.min(j.dx,o.length))
n=x.p
o=A.ax(B.c_,A.B(A.a([new A.a6(62,62,q,i),B.ar,A.E(A.x(A.a([p,B.bD,A.c(o+(v<u.length?"\u258d":""),i,i,i,i,i,i,D.aXT,i,i,i)],n),B.B,i,B.e,B.j,0,B.p),1)],n),B.B,i,B.e,B.j,0,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,j.gbsX(),i,i,i,i,i,i,!1,B.a3)
switch(j.Q.a){case 0:v=A.at(j.aaL("Sit down by the fire",j.gbsP()),i,i,i)
break
case 1:v=A.at(j.aaL("Ask me, Elder",j.gcLF()),i,i,i)
break
case 2:v=A.a([],n)
for(m=0;u=j.gDk()[j.as].b,m<u.length;++m){q=new A.aL(14,14)
l=new A.ay(D.lz,2.5,B.r,-1)
v.push(A.ax(i,A.r(i,A.c(u[m],i,i,i,i,i,i,D.aXP,B.K,i,i),B.f,i,D.afM,new A.q(D.alg,i,new A.bD(l,l,l,l),new A.bb(q,q,q,q),i,i,B.o),i,i,i,i,B.wP,i,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new C.bSi(j,m),i,i,i,i,i,i,!1,B.a3))}v=A.bY(B.bE,v,B.bp,i,8,8)
break
case 3:v=j.fr
u=v?B.kv:At.arF
u=A.W(u,v?B.eQ:D.lz,i,i,i,i)
q=v?"The fire grows!":"Listen and learn."
q=A.E(A.c(q,i,i,i,i,i,i,A.n(i,i,v?B.eQ:D.lz,i,i,i,i,i,i,i,i,i,i,i,B.u,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),1)
v=j.as+1>=j.gDk().length?"Finish":"Next story"
v=A.B(A.a([u,B.aa,q,j.aaL(v,j.gqC(j))],n),B.m,i,B.e,B.j,0,i,i)
break
case 4:v=A.a([A.c(""+j.at+" of "+j.gDk().length+" right  \xb7  +"+j.CW+" \u2b50",i,i,i,i,i,i,D.aY8,i,i,i)],n)
u=j.cx
if(u>0){u=C.aRs(u)
q=C.aRs(j.cx)
p=j.cx
k=j.dy?" \xb7 \ud83c\udfc6 new record!":""
v.push(A.c(u.b+" "+q.a+" \xb7 "+p+" stars"+k,i,i,i,i,i,i,D.acE,i,i,i))}v.push(B.Q)
v.push(j.aaL("Back to the games",new C.bSj(j)))
v=A.x(v,B.m,i,B.e,B.j,0,B.p)
break
default:v=i}return A.r(i,A.x(A.a([o,B.Y,v],n),B.B,i,B.e,B.O,0,B.p),B.f,i,i,new A.q(t,i,r,s,D.aF3,i,B.o),i,i,i,B.CB,B.bg,i,i,i)},
aaL(d,e){var w=null,v=A.p(16),u=A.M(B.cU,B.r,2)
return A.ax(w,A.r(w,A.c(d,w,w,w,w,w,w,A5.Wy,w,w,w),B.f,w,w,new A.q(D.lz,w,u,v,w,w,B.o),w,w,w,w,D.bHC,w,w,w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,!1,B.a3)}}
C.bpD.prototype={
a2(d,e){P.hkq(d,e.ek(B.J),e.gdi()*0.45,this.b,0,0.4)},
aH(d){return d.b!==this.b}}
C.aCf.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
C.bU5.prototype={}
C.tq.prototype={}
C.bpE.prototype={}
C.amX.prototype={
Nd(d){var w,v=this
if(v.a==null||!J.z(v.b,d)){w=v.a
if(w!=null)w.t()
v.a=C.ih3(d)
v.b=d}w=v.a
w.toString
return w},
t(){var w=this.a
return w==null?null:w.t()}}
C.aXa.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b.a,i=l.c
d.xG(l.d.Nd(e))
w=e.a
v=e.b
u=Math.min(w/450,v/900)
t=d.c
J.bq(t.save())
t.translate((w-450*u)/2,(v-900*u)/2)
d.bS(0,u)
l.cB9(d,j)
l.bQo(d,j)
l.cJr(d,j,i)
s=0.8+0.2*Math.sin(j*8)*Math.sin(j*3.7)+i.w*0.4
J.bq(t.save())
t.translate(225,580)
d.nV(0,1,0.42)
r=240*(0.6+0.5*i.w)
$.T()
q=A.L()
p=x.O
o=x.n
q.san(A.wk(B.J,r,A.a([D.bv2.j(0.55*s),F.Of.j(0.2*s),B.L],p),A.a([0,0.5,1],o),B.x,k,k,0))
d.O(B.J,r,q)
t.restore()
n=A.a([new A.y(528,new C.bTY(l,d,j,i)),new A.y(540,new C.bTZ(l,d,j,i)),new A.y(546,new C.bU_(l,d,j,i)),new A.y(574,new C.bU0(l,d,j,i)),new A.y(612,new C.bU1(l,d,j,i)),new A.y(650,new C.bU2(l,d,j,i)),new A.y(656,new C.bU3(l,d,j,i))],x.E)
B.d.b_(n,new C.bU4())
for(m=0;m<7;++m)n[m].b.$0()
l.bHf(d,j,i)
l.bU_(d,j)
t.restore()
$.T()
t=A.L()
t.san(A.wk(new A.k(w/2,v*0.6),e.gaoL()*0.75,A.a([B.L,D.biH],p),A.a([0.55,1],o),B.x,k,k,0))
d.aG(new A.a1(0,0,0+w,0+v),t)},
aH(d){return d.c!==this.c||d.d!==this.d},
cB9(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.e6()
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
d.ag(p,p.av(0,D.eB5),C.iN(B.c.j((1-q)*0.9),1.6))}for(v=e*0.035,u=e*9,t=x.v,o=0;o<3;++o){n=B.h.F(v+o*0.05,1)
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
bQo(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=0.75+0.25*Math.sin(e*9)*Math.sin(e*5.3)
for(w=e*0.12,v=0.78*g,u=0.7*g,t=0;t<3;++t){s=D.aC1[t]
r=s.a
q=s.c
p=r+q*0.1
o=s.b
n=s.d
m=o-n*0.38
l=A.bX(new A.k(p,m),n*0.74,q*0.5)
k=Am.yP.j(v)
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
o.r=D.aiF.j(0.16*(1-h)).gp(0)
d.O(new A.k(r+p*6+h*18,n-h*70),4+h*12,o)}}},
cJr(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
C.bEk(d,D.eB1,0.9,e,D.hQ4,!1,!1,D.b3B,1,!1)
w=$.T().r
v=x.v
u=new A.aG(w,B.ai,g,g,A.a([],v))
u.E(new A.b0(52,470))
u.E(new A.aq(50,486))
u.E(new A.aq(66,486))
u.E(new A.aq(64,470))
u.E(new A.by())
t=A.L()
t.r=D.akx.gp(0)
d.ae(u,t)
C.bEk(d,D.eB3,0.95,e,D.hPT,!1,!1,D.b3C,1,!0)
t=new A.aG(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(417,510))
t.E(new A.cs(431,532,445,510))
t.E(new A.aq(441,548))
t.E(new A.cs(431,553,421,548))
t.E(new A.by())
u=A.L()
u.r=F.Gf.gp(0)
d.ae(t,u)
u=A.bX(D.eB2,8,28)
t=A.L()
t.r=D.bxs.gp(0)
d.c3(u,t)
C.bEk(d,new A.k(-30+B.h.F(e/26,1)*510,492),0.82,e,D.hQ6,!0,!1,D.Y6,1,!1)
t=B.h.F(e/11,1)*3.141592653589793*2
s=150+Math.sin(t)*110
r=507+Math.cos(t)*7
q=Math.cos(t)>=0?1:-1
d.c3(A.bX(new A.k(s+q*16,r-6),16,11),C.iN(D.ako,1.8))
u=q<0
C.bEk(d,new A.k(s-q*6,r),0.62,e,D.hQ9,!1,u,D.Y6,2.2,!1)
C.bEk(d,new A.k(s-q*32,r+4),0.58,e+1,D.hQ0,!1,u,D.Y6,2.2,!1)
this.bWE(d,D.eAH,e)
for(u=e*0.5,t=e*4,p=0;p<3;++p){o=88+p*17+Math.sin(u+p)*6
n=520+B.n.F(p,2)*6
m=Math.max(0,Math.sin(t+p*2))*4
l=A.bX(new A.k(o,n),8,11)
k=p===1
j=k?D.akk:D.akX
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=j.gp(0)
d.c3(l,i)
l=k?D.akk:D.akX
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
u=A.bX(D.a9C,15+Math.sin(e*2)*0.8,40)
t=A.L()
t.r=D.aj2.gp(0)
d.c3(u,t)
u=A.bX(D.a9C.X(0,new A.k(-14,h?-9:-2)),12,15)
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
u=D.a9C.X(0,new A.k(-17,h?-9:-2))
t=A.L()
t.r=B.ie.gp(0)
d.O(u,1.1,t)
v=new A.aG(w,B.ai,g,g,A.a([],v))
v.E(new A.b0(168,590))
w=Math.sin(e*8)
v.E(new A.cs(180,588+w*(h?6:0),178,595))
d.ae(v,C.iN(D.aj2,3.5))},
bWE(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=Math.max(0,Math.sin(f*0.6))*9,k=e.X(0,new A.k(Math.sin(f*0.25)*10,0))
for(w=[-9,-4,6,11],v=w.length,u=k.a,t=k.b,s=t+3,r=f*2,q=t+16,p=0;p<v;++p){o=w[p]
n=Math.sin(r+o)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.b=B.ab
m.c=2
m.r=D.Zx.gp(0)
m.d=B.bF
m.e=B.dL
d.ag(new A.k(u+o,s),new A.k(u+(o+n*1.5),q),m)}w=A.bX(k,17,32)
v=$.T()
r=A.L()
r.r=D.Gd.gp(0)
d.c3(w,r)
r=A.bX(k.X(0,D.eA7),7,26)
w=A.ap(D.Gd,B.w,0.12)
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
s.r=D.Gd.gp(0)
d.ae(v,s)
s=A.bX(k.X(0,new A.k(24,-7+l)),9,12)
v=A.L()
v.r=D.Gd.gp(0)
d.c3(s,v)
v=-11+l
d.ag(k.X(0,new A.k(22,v)),k.X(0,new A.k(21,-17+l)),C.iN(D.Zx,1.6))
d.ag(k.X(0,new A.k(26,v)),k.X(0,new A.k(28,-16+l)),C.iN(D.Zx,1.6))
v=k.X(0,new A.k(26,-8+l))
s=A.L()
s.r=B.w.gp(0)
d.O(v,0.9,s)
d.ag(k.X(0,new A.k(26,-3+l)),k.X(0,new A.k(26,1+l)),C.iN(D.bqt,1.4))
d.ag(k.X(0,D.eD2),k.X(0,new A.k(-19,-7+Math.sin(f*7)*2)),C.iN(D.Gd,2.4))},
bTY(a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
for(w=0;w<14;++w){v=w*3.141592653589793*2/14
u=Math.cos(v)
t=Math.sin(v)
if(Math.sin(v)<0){u=A.bX(new A.k(225+u*36,574+(t*13+6)),8,11)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bw3.gp(0)
a6.c3(u,t)}}u=A.bX(D.a9E.X(0,B.cH),17,52)
$.T()
t=A.L()
t.r=D.bif.gp(0)
a6.c3(u,t)
t=A.bX(D.a9E.X(0,B.cH),12,44)
u=D.blO.j(0.6+0.3*Math.sin(a7*6))
s=A.L()
s.r=u.gp(0)
a6.c3(t,s)
for(r=0;r<3;++r){v=D.dps[r]
u=225+Math.cos(v)*3
t=Math.cos(v)
s=Math.sin(v)
q=Math.cos(v)
p=Math.sin(v)
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=7
o.r=D.Gq.gp(0)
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
l=[D.ff5,D.ffG,D.fgQ,D.fh9,D.fgO]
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
p=G.akW.j((1-a5)*0.9)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=p.gp(0)
a6.O(new A.k(225+t*(10+a5*26),564-a5*(110+80*s)),1.2+q*0.6,o)}for(u=a7*0.1,t=574-m,w=0;w<6;++w){a5=B.h.F(u+w/6,1)
s=Math.sin(a5*5+w)
q=D.aiF.j(0.1*(1-a5))
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=q.gp(0)
a6.O(new A.k(225+s*16+a5*12,t-a5*120),7+a5*20,p)}},
bU_(d,e){var w,v,u,t,s,r,q,p,o,n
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
c5J(d,e){switch(d){case 0:return e.b?D.hPV:D.b2O
case 1:return e.b?D.hQ8:D.b2M
case 2:return D.b2L
case 3:return D.b2K
case 4:return D.b2N
default:return D.b2P}},
aDQ(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
RU(d,e,f,g){var w,v=this,u=D.a6O[e],t=v.c5J(e,g),s=new C.bpE(),r=f-g.e,q=f<g.f,p=g.r,o=g.c,n=(Math.sin(f*1.3+e*7.1)+Math.sin(f*2.1+e*3.7)*0.6+Math.sin(f*0.7+e*11.3)*0.4)/2,m=D.a6O[e],l=e===0
m=B.h.D(((l?D.aNJ:D.aNP).a-m.a.a)/160,-1,1)*0.8+n*0.25
s.y=m
s.z=l?0.35:-0.3+n*0.2
m=s.e=m*0.55
s.Q=D.a9K
s.as=D.EE
if(l){s.a=o?v.aDQ(f,0):0
p=g.a
l=p===3&&g.d?0.7:0
w=p===4?0.8:0
s.b=0.3+l+w
s.c=p===2?0.5:0.1
s.f=n*0.05
if(o){s.r=Math.sin(f*4.2)*1.4
p=new A.k(46+Math.sin(f*3.1)*10,-64+Math.sin(f*4.3)*13)
s.as=p
s.Q=new A.k(-40+Math.sin(f*2.2+1)*4,-40+Math.sin(f*3.4)*6)}else p=D.EE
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
s.x=Math.max(0,Math.sin(p))*3}else if(g.a===3&&!g.d){s.as=D.eAf
s.e=m+Math.sin(r*5)*0.2*Math.max(0,1-r/2)
s.b=-0.2}}else{s.b=0.3+0.1*Math.sin(f*0.5+e)
s.w=2+(o?Math.sin(f*1.6+e)*1.6:0)
if(o)s.r=Math.max(0,Math.sin(f*1.9+e*2))*2.2
if(g.a===2){s.c=0.6
s.w=4
if(e===2)s.as=D.eBC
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
s.Q=D.eDZ
s.as=D.aO1}if(e===2&&g.x!=null&&f<g.y){s.a=v.aDQ(f,5)
s.b=0.4
s.as=new A.k(34+Math.sin(f*3)*6,-70+Math.sin(f*4)*8)}if(e===g.Q&&g.z!=null&&f<g.as){s.a=v.aDQ(f,e*3)
s.b=0.5
s.c=0.4}}C.hDD(d,u.a,u.b*1.2,t,s,f,e,null)},
bHf(d,e,f){var w=new C.bTX(d),v=f.z
if(v!=null&&e<f.as)w.$2(f.Q,v)
v=f.x
if(v!=null&&e<f.y)w.$2(2,v)},
gd3(d){return this.c}}
C.agv.prototype={
a8(){return"_Stand."+this.b}}
C.aev.prototype={}
C.lM.prototype={}
C.bSH.prototype={
bBW(d){var w,v,u,t,s=A.S(x.N,x.P)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s.n(0,t.a,t)}this.c!==$&&A.aV()
this.c=s},
GJ(d){var w,v,u,t,s,r=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
if(s.d===u)r.push(s)}B.d.b_(r,new C.bSI())
return r},
as1(d){var w,v,u,t,s,r=d.e
if(r==null)w=null
else{v=this.c
v===$&&A.d()
w=v.h(0,r)}if(w!=null)return w
for(r=this.b,v=r.length,u=d.a,t=0;t<v;++t){s=r[t]
if(s.e===u)return s}return null},
aNH(d){var w,v,u,t,s,r,q,p=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=d.d,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
if(r.a!==u){q=r.d
q=q!=null&&q===t}else q=!1
if(q)p.push(r)}return p},
an7(d){var w,v,u=A.aS(x.N),t=d,s=0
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
gA0(){var w=this.b
if(w.length===0)return null
w=A.A(w,x.P)
B.d.b_(w,new C.bSJ(this))
return B.d.gH(w)}}
C.auN.prototype={}
C.zJ.prototype={}
C.alu.prototype={
gCN(d){var w
if(B.a.i(this.a).length!==0){w=this.b
w=new A.X(w,new C.bNs(),A.U(w).k("X<1>")).gI(0)>=2&&B.a.i(w[this.c]).length!==0}else w=!1
return w},
aj(){var w=this
return A.J(["q",w.a,"a",w.b,"c",w.c,"s",w.d],x.N,x.z)}}
C.N2.prototype={
gaq3(d){var w,v,u,t,s=A.a([],x.b)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(t.gCN(0))s.push(t)}return s},
aj(){var w,v,u,t,s,r,q=this.b,p=A.a([],x.Y)
for(w=this.c,v=w.length,u=x.N,t=x.z,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
p.push(A.J(["q",r.a,"a",r.b,"c",r.c,"s",r.d],u,t))}return A.J(["id",this.a,"title",q,"qs",p],u,t)},
d2c(){var w,v,u,t,s,r,q,p,o,n,m,l=A.a([],x.J)
for(w=this.gaq3(0),v=w.length,u=x.s,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
r=s.b
q=B.a.i(r[s.c])
p=A.a([],u)
for(o=r.length,n=0;n<r.length;r.length===o||(0,A.H)(r),++n){m=B.a.i(r[n])
if(m.length!==0)p.push(m)}l.push(new C.lM(B.a.i(s.a),p,B.d.cd(p,q),"The right answer is "+q+".","","creator",s.d))}return l}}
C.bb4.prototype={}
C.aaz.prototype={}
C.biq.prototype={}
C.agt.prototype={}
C.akL.prototype={
S(){return new C.akM(B.bA,A.a([],x.cC),A.a([],x.e4),null,null)},
gd4(){return this.d}}
C.akM.prototype={
gNt(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gbb3(){var w,v=this,u=v.e
if(u===$){w=v.qi(v.gchH())
v.e!==$&&A.bE()
v.e=w
u=w}return u},
a1(){this.a3()
this.gbb3().fZ(0)},
t(){this.gbb3().t()
this.bwv()},
fZ(d){this.l(new C.bLz(this))},
chI(d){var w=this,v=Math.min(0.05,(d.a-w.f.a)/1e6)
w.f=d
w.fR(0,v)
if(w.c!=null)w.l(new C.bLu())},
b9q(){var w,v,u,t=this,s=t.r
B.d.a6(s)
w=t.gNt()
v=w[t.x].b.length
for(u=0;u<v;++u)s.push(new C.biq(u,(u+0.5)/v,w[t.x].b[u]))},
fR(d,e){var w,v,u,t,s,r,q,p,o,n,m=this
m.dx+=e
if(!m.ch||m.CW)return
w=m.cy
m.cy=w+(m.db-w)*Math.min(1,e*9)
for(w=m.w,v=w.length,u=e*1.4,t=0;t<v;++t){s=w[t]
s.a=s.a+s.c*e
s.b=s.b+s.d*e
s.f-=u}B.d.bq(w,new C.bLA())
w=m.fx
if(w>0){m.fx=w-e
for(w=m.r,v=w.length,t=0;t<v;++t)w[t].r+=e
if(m.fx<=0)m.c8s()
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
m.aty(v,0.8,B.cU)
m.dy="Yes! "+w[m.x].d
m.fr=m.dx+2
m.fx=1.8}else{m.aty(m.cy,0.8,G.nn)
m.b_6("That was not it. "+w[m.x].d)}return}if(p>0.9){r.f=!0
m.aty(q,0.88,D.lz)
p=m.gNt()[m.x]
n=p.c
if(u===n){m.b_6("The right gourd fell! It was "+p.b[n]+".")
return}}}},
aty(d,e,f){var w,v,u,t=new A.e6()
t.d_(B.h.R(this.dx*1000))
for(w=this.w,v=0;v<14;++v){u=t.ah()*3.141592653589793*2
w.push(new C.agt(d,e,Math.cos(u)*0.25,-0.1-Math.abs(Math.sin(u))*0.35,f))}},
b_6(d){var w,v=this
v.as=0
w=--v.y
v.dy=d
v.fr=v.dx+2.4
v.fx=2.2
if(w<=0){v.fx=0
v.R1()}},
c8s(){var w=this
if(w.x+1>=w.gNt().length){w.R1()
return}++w.x
w.b9q()},
R1(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$R1=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.CW=!0
t=u.Q
s=u.gNt().length
r=C.bH7(t,u.at,s)
u.ax=r
if(u.c!=null)u.l(new C.bLs())
w=2
return A.b(C.BW(u.a.d,r),$async$R1)
case 2:u.ay=e
t=u.a
w=3
return A.b(C.BX(t.d,t.c.a,"catch",u.z),$async$R1)
case 3:u.cx=e
if(u.c!=null)u.l(new C.bLt())
return A.h(null,v)}})
return A.i($async$R1,v)},
C(d){var w,v=this,u=null
if(v.CW)w=v.cce()
else w=v.ch?v.ccf():A.at(new A.C(B.eB,A.x(A.a([D.aZ1,B.Q,D.h40,B.Y,D.h9L,B.ee,C.ux("Play",v.gf7(v),B.cU,B.fO,D.fA)],x.p),B.m,u,B.e,B.O,0,B.p),u),u,u,u)
return new C.tO("Calabash Catch",w,B.f9,u)},
ccf(){var w,v,u,t,s=this,r=null,q=x.p,p=A.a([],q)
for(w=0;w<3;++w){v=w<s.y
u=v?B.hA:B.I_
p.push(A.W(u,v?B.aA:B.bV,r,r,r,22))}p.push(B.b8)
v=s.x
u=s.gNt()
p.push(A.c(""+(v+1)+"/"+u.length,r,r,r,r,r,r,D.aXE,r,r,r))
p.push(B.bc)
v=A.p(14)
p.push(A.r(r,A.c(""+s.z,r,r,r,r,r,r,B.kd,r,r,r),B.f,r,r,new A.q(B.bC,r,r,v,r,r,B.o),r,r,r,r,A2.CF,r,r,r))
p=A.B(p,B.m,r,B.e,B.j,0,r,r)
v=A.p(18)
t=A.M(B.cU,B.r,3)
return A.x(A.a([new A.C(D.bFo,p,r),A.r(r,A.c(u[s.x].a,r,r,r,r,r,r,D.fPs,B.K,r,r),B.f,r,r,new A.q(D.qC,r,t,v,r,r,B.o),r,r,r,B.ew,B.bg,r,r,1/0),B.ak,A.E(A.ch(new C.bLy(s)),1)],q),B.m,r,B.e,B.j,0,B.p)},
cce(){var w=this,v=null,u=A.at(A.c(w.y<=0?"The gourds are all gone":"The basket is full!",v,v,v,v,v,v,B.ru,v,v,v),v,v,v),t=A.at(A.c(""+w.Q+" of "+w.gNt().length+" caught \xb7 "+w.z+" points",v,v,v,v,v,v,D.Ws,v,v,v),v,v,v),s=w.ax,r=w.ay
if(r===0)r=s
return A.cj(A.a([D.bfH,u,t,B.aO,new C.IB(s,r,w.cx,v),B.aO,A.at(C.ux("Back to the games",new C.bLr(w),B.cU,B.jx,D.fA),v,v,v)],x.p),v,v,B.ag,v,v,B.ah,!1)}}
C.bdA.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a5.a,a0=a5.b,a1=0+d,a2=$.T(),a3=A.L()
a3.san(A.jK(B.J,new A.k(0,a0),D.d5N,G.aCi,B.x,e))
a4.aG(new A.a1(0,0,a1,0+a0),a3)
a3=A.L()
a3.r=G.Oj.gp(0)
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
w.r=D.ahG.gp(0)
a4.ae(a2,w)
for(a2=a0*0.36,w=a0*0.24,t=a0*0.22,q=0;q<4;++q){p=D.cqj[q]
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.ahG.gp(0)
s.c=7
s.d=B.bF
a4.ag(new A.k(r,a2),new A.k(r+p*46,w),s)
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.ah_.gp(0)
a4.O(new A.k(r+p*50,t),18,s)}a2=a0*0.88
w=A.L()
w.r=D.bnH.gp(0)
a4.aG(new A.a1(0,a2,a1,a2+a0*0.12),w)
for(a1=a0*0.9,a2=a1-8,o=0;o<18;++o){w=d*o/17
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.aji.gp(0)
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
m.r=D.aio.gp(0)
a4.O(D.ezv,14,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.bsx.gp(0)
m.c=4
m.d=B.bF
a4.ag(D.ezw,D.eAD,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.san(new A.amp(D.eCN,46,D.dfj,B.vi,B.x,e,e,0))
a4.O(B.J,34,m)
m=A.bX(D.eCT,8,12)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=B.c.j(0.35).gp(0)
a4.c3(m,l)
k=new A.j_(new A.f_(n.c,e,e,B.d5,e,e,e,e,e,e,D.fNg),B.K,B.cg,new A.kc(1),e,e,3,e,B.ci,e,B.cM)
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
C.ikZ(a4,new A.k(i,a0*0.93),a0*0.3,a2,!0,Math.abs(a1.db-a1.cy)*40*Math.abs(Math.sin(a1.dx*18)),2,B.e2,(w+1)/2)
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
m.r=D.a_o.gp(0)
a4.ae(a3,m)
for(a3=t-w,o=1;o<6;++o){t=w+a3*o/6
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.BT.gp(0)
m.c=1.4
a4.ag(new A.k(t,a2),new A.k(t+(o-3)*2,s),m)}t=a2+(s-a2)*0.35
s=A.L()
s.r=G.nn.gp(0)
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
k=A.h9(e,B.cM,e,e,e,A.cY(e,e,e,e,e,e,e,e,e,A.n(e,e,B.cU.j(1-f/1.2),e,e,e,e,e,e,e,e,26,e,e,B.u,e,e,!0,e,e,e,e,e,K.DO,e,e),"+"+a2),B.a8,B.cg,e,B.e4,B.ci)
k.f3()
k.a2(a4,new A.k(a1.id*d-k.b.c/2,a0*0.72-f*60))}},
aH(d){return!0}}
C.R2.prototype={
C(d){var w=this,v=null,u=w.e,t=A.b4(v,v,v,new C.aCd(w.c,w.f,v),B.aw),s=A.p(10),r=A.M(B.bG,B.r,1.4)
return new A.a6(u+22,v,A.x(A.a([new A.a6(u,u,t,v),B.cT,A.r(v,A.c(w.d,v,1,B.a2,v,v,v,D.fFV,v,v,v),B.f,v,v,new A.q(B.c,v,r,s,v,v,B.o),v,v,v,v,B.nJ,v,v,v)],x.p),B.m,v,B.e,B.O,0,B.p),v)},
ga_(d){return this.e}}
C.aCd.prototype={
a2(d,e){var w=e.ek(B.J),v=e.gdi(),u=this.c?0.8:0
return P.hkq(d,w,v*0.44,this.b,0,u)},
aH(d){return d.b!==this.b||d.c!==this.c}}
C.aAB.prototype={}
C.avn.prototype={
S(){return new C.avo(A.S(x.S,x.cq),null,null)},
gd4(){return this.d}}
C.avo.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hJ4(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gaFW(){var w=this.z
return w===$?this.z=this.XW(0):w},
gj7(){var w,v=this.Q
if(v===$){w=this.gkV()
w=w.length===0?0:w[0].c.length
v=this.Q=A.c7(w,-1,!1,x.S)}return v},
XW(d){var w,v,u,t,s=this.gkV()
if(d>=s.length)return A.a([],x.h)
w=s[d]
s=A.a([],x.h)
for(v=w.c,u=w.d,t=0;t<v.length;++t)s.push(new C.aAB(v[t],u[t],t))
for(v=w.e,u=w.f,t=0;t<v.length;++t)s.push(new C.aAB(v[t],u[t],-1))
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
u=u.goX()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}v.e7$.a.a6(0)
v.qT()}this.bwZ()},
cRO(d,e){var w,v,u,t,s,r=this
if(d>=r.gj7().length||r.gj7()[d]!==-1||B.d.q(r.gj7(),e))return
w=r.gaFW()[e]
v=r.gkV()[r.e].a
if(w.c<0){++r.f;++r.y
r.l(new C.cro(r,e,w,v))
A.cG(B.mc,new C.crp(r))
return}++r.r
u=A.bs(null,B.hN,null,1,null,r)
t=r.as
s=t.h(0,d)
if(s!=null)s.t()
t.n(0,d,u)
r.l(new C.crq(r,d,e,w,v))
u.cz(0)},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.e
n=t.gkV()
w=o+1>=n.length?3:4
break
case 3:s=B.d.cL(n,0,new C.crr())
o=t.r
n=t.f
o=Math.max(0,o*4-n)
r=o+(n===0?12:0)
t.l(new C.crs(t,r))
w=5
return A.b(C.BW(t.a.d,r),$async$kO)
case 5:t.x=f
o=t.a
w=6
return A.b(C.BX(o.d,o.c.a,"plant",Math.max(1,s*10-t.f*5)),$async$kO)
case 6:t.ch=f
if(t.c!=null)t.l(new C.crt())
w=1
break
case 4:for(o=t.as,n=new A.dv(o,o.r,o.e);n.A();){q=n.d
q.r.t()
q.r=null
p=q.eR$
p.b=!1
B.d.a6(p.a)
p=p.goX()
if(p.a>0){p.b=p.c=p.d=p.e=null
p.a=0}q.e7$.a.a6(0)
q.qT()}o.a6(0)
t.l(new C.cru(t))
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w,v,u,t,s,r=this,q="Plant the Tree",p=null
if(r.ay){w=A.at(A.c(""+r.r+" branches grown",p,p,p,p,p,p,B.ru,p,p,p),p,p,p)
v=r.f
v=A.at(A.c(v===0?"Not one mistake!":""+v+" mistakes",p,p,p,p,p,p,D.Ws,p,p,p),p,p,p)
u=r.w
t=r.x
if(t===0)t=u
return new C.tO(q,A.cj(A.a([D.agx,w,v,B.aO,new C.IB(u,t,r.ch,p),B.aO,A.at(C.ux("Back to the games",new C.crk(d),B.cU,B.jx,D.fA),p,p,p)],x.p),p,p,B.ag,p,p,B.ah,!1),B.f9,p)}w=r.gkV()
v=r.e
s=w[v]
return new C.tO(q,new A.C(B.td,A.x(A.a([A.c("Round "+(v+1)+" of "+w.length+" \xb7 drag the children of "+s.a+" onto the branches",p,p,p,p,p,p,E.aXz,B.K,p,p),A.E(A.ch(new C.crl(r,s)),1)],x.p),B.m,p,B.e,B.j,0,B.p),p),B.f9,p)}}
C.bd4.prototype={
a2(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.B,b2=a9.d,b3=new A.X(b2,new C.cRl(),A.U(b2).k("X<1>")).gI(0),b4=a9.b,b5=b4.X(0,B.K5)
$.T()
w=A.L()
w.r=D.lA.j(0.18+0.1*b3).gp(0)
b6.O(b5,70+b3*10,w)
w=b7.a
b5=b7.b
v=b4.X(0,D.ezi)
u=A.L()
u.r=B.qD.j(0.5).gp(0)
u.c=10
u.d=B.bF
b6.ag(new A.k(w/2,b5*0.98),v,u)
for(v=a9.c,u=b4.a,b4=b4.b,t=b4+90,s=x.v,b4+=46,r=x.dc,q=x.U,p=0;p<v.length;++p){o=v[p]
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
if(m<1)for(o=new A.aG(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),i=new A.uV(o,!1,n);i.A();){h=i.c
if(h===0||i.f)A.bf(A.jR(b1));--h
g=new A.BU(i,h)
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
f+=14}}if(m>0)for(o=new A.aG(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),k=new A.uV(o,!1,n),i=m>0.4,h=9-3*m,e=11*m,d=6*m;k.A();){a0=k.c
if(a0===0||k.f)A.bf(A.jR(b1));--a0
k.jX()
a1=n[a0].b
a1===$&&A.d()
a1=a1.a.length()
a2=o.b
a3=A.a([],s)
$.T()
a4=new A.ar(B.U,B.T,B.W,B.X,B.V)
a4.r=D.GE.gp(0)
a4.b=B.ab
a4.c=h
a4.d=B.bF
b6.ae(new A.aG(l,a2,b0,new A.aX([new A.BU(k,a0),0,a1*m,!0]),a3),a4)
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
b6.c3(a2,a3)}}}if(a9.e)for(b2=b5*0.3,p=0;p<6;++p){a8=new A.j_(D.fFt,B.a8,B.cg,new A.kc(1),b0,b0,b0,b0,B.ci,b0,B.cM)
a8.f3()
a8.a2(b6,new A.k(w*(0.15+p*0.14),b2-B.n.F(p,3)*14))}},
aH(d){return!0}}
C.azm.prototype={
S(){return new C.azn(A.aS(x.S))},
gd4(){return this.d}}
C.azn.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hK_(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
a1(){this.a3()
this.b9z()},
t(){var w=this.ch
if(w!=null)w.a5(0)
this.a4()},
b9z(){var w=this.ch
if(w!=null)w.a5(0)
this.ch=A.dD(B.uI,new C.cGh(this))},
bqA(d){var w,v=this
if(v.as||v.z.q(0,d))return
w=v.gkV()[v.e]
if(w.e[d]===w.b)v.l(new C.cGp(v,Math.max(10,100-25*(v.f-1)-15*v.z.a)))
else{v.l(new C.cGq(v,d))
A.cG(B.jg,new C.cGr(v))}},
cXl(){var w=this
if(!w.as&&w.f<w.gkV()[w.e].d.length)w.l(new C.cGs(w))},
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
t.l(new C.cGt(t,s))
w=5
return A.b(C.BW(t.a.d,s),$async$kO)
case 5:t.y=f
q=t.a
w=6
return A.b(C.BX(q.d,q.c.a,"who",t.r),$async$kO)
case 6:t.ax=f
if(t.c!=null)t.l(new C.cGu())
w=1
break
case 4:t.l(new C.cGv(t))
t.b9z()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="Who Am I?",a2=null
if(a0.at){w=A.at(A.c(""+a0.w+" of "+a0.gkV().length+" guessed",a2,a2,a2,a2,a2,a2,B.ru,a2,a2,a2),a2,a2,a2)
v=A.at(A.c(""+a0.r+" points",a2,a2,a2,a2,a2,a2,D.Ws,a2,a2,a2),a2,a2,a2)
u=a0.x
t=a0.y
if(t===0)t=u
return new C.tO(a1,A.cj(A.a([D.bfU,w,v,B.aO,new C.IB(u,t,a0.ax,a2),B.aO,A.at(C.ux("Back to the games",new C.cGj(a3),B.cU,B.jx,D.fA),a2,a2,a2)],x.p),a2,a2,B.ag,a2,a2,B.ah,!1),B.f9,a2)}w=a0.as
s=w?0:Math.max(1,13-3.5*(a0.f-1))
r=w?0:Math.max(0.1,0.92-0.25*(a0.f-1))
w=a0.e
v=a0.gkV()
u=x.X
t=x.p
w=A.a([A.c("Person "+(w+1)+" of "+v.length,a2,a2,a2,a2,a2,a2,D.Lx,B.K,a2,a2),B.Y,A.at(A.lB(new C.cGk(a0,r),a2,B.b4,B.hN,a2,a2,new A.bp(a2,s,u),x.i),a2,a2,a2),B.ay],t)
for(q=x.W,p=x.gW,o=0;n=a0.f,o<n;o=k){n=a0.e
m=new A.aL(16,16)
l=new A.ay(B.cU,2,B.r,-1)
k=o+1
w.push(new A.rp(new A.bp(0,1,u),new C.cGl(),A.r(a2,new A.c1(B.aK,B.e,B.j,B.m,a2,B.p,a2,0,A.a([new A.qT(A.c(""+k,a2,a2,a2,a2,a2,a2,B.rt,a2,a2,a2),D.lz,a2,12,a2),B.ar,new A.bz(1,B.b7,A.c(v[n].d[o],a2,a2,a2,a2,a2,a2,D.fRW,a2,a2,a2),a2)],t),a2),B.f,a2,a2,new A.q(D.qC,a2,new A.bD(l,l,l,l),new A.bb(m,m,m,m),a2,a2,B.o),a2,a2,a2,B.cx,B.bg,a2,a2,a2),B.b4,B.jg,a2,new A.b8("clue-"+n+"-"+o,q),p))}if(!a0.as&&n<v[a0.e].d.length)w.push(A.at(A.bM(!1,D.hhs,a2,a2,!0,a2,a2,a2,a0.gcXk(),a2,a2),a2,a2,a2))
w.push(B.Q)
if(a0.as){u=D.lA.j(0.2)
q=A.p(16)
p=A.M(D.lA,B.r,1)
n=a0.e
m=A.c("It is "+v[n].b+"!  +"+a0.ay,a2,a2,a2,a2,a2,a2,B.fR,a2,a2,a2)
v=n+1>=v.length?"See my result":"Next person"
w.push(A.r(a2,A.x(A.a([m,B.Y,C.ux(v,a0.gqC(a0),B.cU,B.jh,D.fA)],t),B.m,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(u,a2,p,q,a2,a2,B.o),a2,a2,a2,a2,B.bH,a2,a2,a2))}else{t=A.a([],t)
for(n=a0.z,o=0;m=a0.e,o<v[m].e.length;++o){j=a0.Q===o
i=j?1:0
h=n.q(0,o)?B.dq:B.cU.j(0.2)
g=new A.aL(16,16)
l=new A.ay(n.q(0,o)?B.iD:B.cU,2,B.r,-1)
f=v[a0.e].e[o]
e=n.q(0,o)?B.bV:B.c
d=n.q(0,o)?B.xL:a2
t.push(new A.rp(new A.bp(0,i,u),new C.cGm(),A.ax(a2,A.r(a2,A.c(f,a2,a2,a2,a2,a2,a2,new A.I(!0,e,a2,a2,a2,a2,16,B.u,a2,a2,a2,a2,a2,a2,a2,a2,a2,d,a2,a2,a2,a2,a2,a2,a2,a2),B.K,a2,a2),B.f,a2,D.afE,new A.q(h,a2,new A.bD(l,l,l,l),new A.bb(g,g,g,g),a2,a2,B.o),a2,a2,a2,a2,B.jv,a2,a2,a2),B.y,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cGn(a0,o),a2,a2,a2,a2,a2,a2,!1,B.a3),B.b4,B.mb,a2,new A.b8("opt-"+m+"-"+o+"-"+j,q),p))}w.push(A.bY(B.ha,t,B.bp,a2,10,10))}return new C.tO(a1,A.cj(w,a2,a2,B.anq,a2,a2,B.ah,!1),B.f9,a2)}}
C.aAl.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
C.aHy.prototype={
aX(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.agh.prototype={
arA(d){},
as6(){var w=this,v=w.qi(new C.f7e(w))
v.fZ(0)
w.MF$!==$&&A.aV()
w.MF$=v}}
C.aLq.prototype={
gbmY(d){var w=this.c
return B.a.aw(w,0,Math.min(this.d,w.length))},
Wz(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.c=d
w.d=0
w.b=A.dD(E.a0Z,new C.fhw(w))},
bsW(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.d=w.c.length
w.a.$0()},
t(){var w=this.b
return w==null?null:w.a5(0)}}
C.amN.prototype={
S(){return new C.amO(new C.amX(),A.a([],x.t),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amO.prototype={
gNr(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,10,w.e,!0)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nk(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqJ(){var w=this.r
return w===$?this.r=new C.aLq(new C.bTt(this)):w},
gaqr(d){var w,v,u=A.a([],x.t)
for(w=this.w,v=0;v<w.length;++v)if(w[v]===this.gNr()[v].c)u.push(1)
return u.length},
gbmc(){var w=this.gho(0)
return w.gA0()==null?"Elder":B.a.i(w.gA0().b)},
a1(){this.a3()
this.as6()},
t(){var w,v=this
v.gqJ().t()
v.f.t()
w=v.MF$
w===$&&A.d()
w.t()
w=v.qq$
w.W$=$.aA()
w.V$=0
v.bwD()},
cLR(){var w=this
w.l(new C.bTq(w))
w.gqJ().Wz(w.gNr()[w.x].a)},
LR(d){var w,v=this,u=!0
if(v.Q)if(!v.as){u=v.gqJ()
w=u.d
u=u.c
u=w<u.length||v.w.length>v.x}if(u)return
v.w.push(d)
u=v.qq$.a
v.ax=u
v.ay=u+1
v.l(new C.bTo())
A.cG(B.hN,new C.bTp(v))},
bqw(){var w=this.gaqr(0)/this.gNr().length*100
if(w>=90)return D.fbN
if(w>=75)return D.f9u
if(w>=60)return D.f_v
if(w>=45)return D.f38
return D.eUH},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.as)return n.cug()
w=A.bT(0,new A.dS(A.b4(m,m,m,new C.btJ(n,n.qq$),B.aw),m),0,0,0)
if(!n.Q){v=D.qC.j(0.96)
u=A.p(20)
t=A.M(B.cU,B.r,3)
u=A.r(m,A.x(A.a([A.c("Elder "+n.gbmc()+" is your teacher. Ten questions about the family are written on the board. Answer each one; the marks come at the end.",m,m,m,m,m,m,D.aYw,B.K,m,m),B.Y,C.ux("Start the test",n.gCD(),B.cU,B.j3,D.fA)],x.p),B.m,m,B.e,B.O,0,B.p),B.f,m,m,new A.q(v,m,t,u,m,m,B.o),m,m,m,m,B.bH,m,m,m)
v=u}else{v=n.x
u=n.gNr()
v=A.c("Question "+(v+1)+" of "+u.length,m,m,m,m,m,m,D.aYy,m,m,m)
if(n.Q){t=n.gqJ()
t=t.d<t.c.length}else t=!1
if(t)u=D.fy2
else{t=n.x
s=A.a([],x.p)
for(r=0;q=u[n.x].b,r<q.length;++r){p=new A.aL(10,10)
o=new A.ay(D.BT,4,B.r,-1)
s.push(A.ax(m,A.r(m,A.c(q[r],m,m,m,m,m,m,D.fJ6,B.K,m,m),B.f,m,D.afE,new A.q(D.biM,m,new A.bD(o,o,o,o),new A.bb(p,p,p,p),m,m,B.o),m,m,m,m,B.P2,m,m,m),B.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.bTr(n,r),m,m,m,m,m,m,!1,B.a3))}u=A.bY(B.ha,s,B.bp,new A.b8("o"+t,x.W),8,8)}u=A.x(A.a([v,B.ak,A.qe(u,B.nz,A.rw(),B.b4,B.b4,A.a3B())],x.p),B.m,m,B.e,B.O,0,B.p)
v=u}return new C.tO("Village School",new A.an(B.a0,m,B.ac,B.t,A.a([w,A.ao(10,v,m,m,10,10,m,m)],x.p),m),B.f9,m)},
cug(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.bqw(),g=A.a([],x.t)
for(w=j.w,v=0;v<w.length;++v)if(w[v]!==j.gNr()[v].c)g.push(v)
u=A.p(22)
t=A.M(B.cU,B.r,4)
s=A.c(j.a.c.b,i,i,i,i,i,i,D.fNy,B.K,i,i)
r=A.c("Signed by Elder "+j.gbmc(),i,i,i,i,i,i,D.fMc,i,i,i)
q=x.p
p=A.a([A.c(h.a,i,i,i,i,i,i,D.fRi,i,i,i),D.eM9],q)
o=A.c(h.b,i,i,i,i,i,i,D.fTc,i,i,i)
n=j.gaqr(0)
m=j.gNr()
u=A.r(i,A.x(A.a([D.h3e,B.at,s,r,B.Y,new A.an(B.A,i,B.ac,B.t,p,i),o,B.ak,A.c(""+n+" of "+m.length+" right",i,i,i,i,i,i,D.acE,i,i,i),B.Q,D.auB],q),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(D.qC,i,t,u,i,i,B.o),i,i,i,i,B.f7,i,i,i)
t=j.y
s=j.z
if(s===0)s=t
s=A.a([u,B.ay,new C.IB(t,s,j.at,i)],q)
if(g.length!==0){u=A.a([B.aO,D.hiu,B.Q],q)
for(t=g.length,l=0;l<g.length;g.length===t||(0,A.H)(g),++l){v=g[l]
r=new A.aL(14,14)
k=new A.ay(B.bC,1,B.r,-1)
p=m[v]
u.push(A.r(i,A.x(A.a([A.c(p.a,i,i,i,i,i,i,B.h8,i,i,i),B.at,A.c("You said: "+p.b[w[v]],i,i,i,i,i,i,D.fOK,i,i,i),A.c(p.d,i,i,i,i,i,i,D.fQW,i,i,i)],q),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.dq,i,new A.bD(k,k,k,k),new A.bb(r,r,r,r),i,i,B.o),i,i,i,B.cx,B.bg,i,i,i))}B.d.u(s,u)}s.push(B.ay)
s.push(A.at(C.ux("Back to the games",new C.bTk(j),B.cU,B.jx,D.fA),i,i,i))
return new C.tO("Village School",A.cj(s,i,i,B.bR,i,i,B.ah,!1),B.f9,i)}}
C.btJ.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.b,d=e.qq$.a
a0.xG(e.f.Nd(a1))
w=C.hfs(a1)
v=a0.c
J.bq(v.save())
v.translate(w.a,w.b)
a0.bS(0,w.c)
if(e.Q){u=e.gqJ()
t=u.d<u.c.length}else t=!1
for(s=0;s<2;++s){u=D.d_x[s]-6
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=D.Gq.gp(0)
a0.aG(new A.a1(u,340,u+12,450),r)}u=A.bv(D.aaE.cr(10),B.i5)
$.T()
r=A.L()
r.r=D.BT.gp(0)
a0.ap(u,r)
r=A.bv(D.aaE,B.ip)
u=A.L()
u.san(A.jK(new A.k(30,96),new A.k(420,346),D.dlc,f,B.x,f))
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
u.r=K.ak7.gp(0)
a0.aG(new A.a1(30,354,420,362),u)
u=A.L()
u.r=B.aQ.gp(0)
a0.aG(D.fpt,u)
u=A.L()
u.r=B.bN.gp(0)
a0.aG(D.fpx,u)
u=A.bv(D.fpn,B.h7)
r=A.L()
r.r=D.a_o.gp(0)
a0.ap(u,r)
n=B.h.D((d-e.ax)/0.7,0,1)
if(e.Q){u=e.gqJ().gbmY(0)
m=A.h9(f,B.cM,f,7,f,A.cY(f,f,f,f,f,f,f,f,f,D.fVq,u+(t?"|":"")),B.a8,B.cg,f,B.e4,B.ci)
m.nJ(346)
J.bq(v.save())
u=A.hA(D.aaE)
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
a0.ap(r,u)}}else{m=A.h9(f,B.cM,f,f,f,D.fFG,B.K,B.cg,f,B.e4,B.ci)
m.nJ(340)
m.a2(a0,new A.k(55,176))}if(t)for(u=d*1.2,r=d*3,p=0;p<8;++p){l=B.h.F(u+p/8,1)
o=B.n.F(e.gqJ().d*9,310)
k=Math.sin(p+r)
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=B.c.j(0.7*(1-l)).gp(0)
a0.O(new A.k(70+o+k*6,166+l*70),1.6,j)}u=e.gho(0).gA0()
i=(u==null?f:u.c)===D.oB?1:0
h=d<e.ay
g=A.a([new A.y(470,new C.f7f(d,a0,i,t,h,D.eAs)),new A.y(520,new C.f7g(a0,d,t)),new A.y(575,new C.f7h(a0,d,t)),new A.y(585,new C.f7i(this,a0,d,t)),new A.y(615,new C.f7j(this,t,a0,d,h))],x.E)
B.d.b_(g,new C.f7k())
for(s=0;s<5;++s)g[s].b.$0()
v.restore()},
ccg(d,e){var w,v,u,t,s,r,q,p=$.T(),o=A.a([],x.v),n=new A.aG(p.r,B.ai,null,null,o)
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
C.amL.prototype={
S(){return new C.amM(new C.amX(),A.S(x.S,x.i),new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amM.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hIV(w.c,w.e)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gj7(){var w=this.z
return w===$?this.z=this.Gh(0):w},
gaMf(){var w,v,u,t,s=this,r=s.Q
if(r===$){w=A.a([],x.n)
v=0
for(;;){r=s.z
if(r===$){r=s.z=s.Gh(0)
u=r}else u=r
if(!(v<r.length))break
t=B.d.cd(u,v)
r=s.z
w.push(450*(t+0.5)/(r===$?s.z=s.Gh(0):r).length);++v}s.Q=w
r=w}return r},
Gh(d){var w,v,u,t,s=this.gkV()
if(d>=s.length)return A.a([],x.t)
w=s[d].d.length
s=J.eI(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=new A.e6()
u.d_(this.a.e+d*7)
B.d.eG(s,u)
if(w>1){u=A.a([],x.t)
for(v=0;v<w;++v)u.push(s[v]===v?1:0)
u=B.d.eJ(u,new C.bT6())===w}else u=!1
if(u){t=s[0]
s[0]=s[1]
s[1]=t}return s},
a1(){this.a3()
this.as6()},
t(){var w,v=this
v.e.t()
w=v.MF$
w===$&&A.d()
w.t()
w=v.qq$
w.W$=$.aA()
w.V$=0
v.bwC()},
arA(d){var w,v,u,t,s,r=this,q=r.gj7().length
for(w=d*9,v=0;v<q;++v){u=r.z
t=B.d.cd(u===$?r.z=r.Gh(0):u,v)
s=r.gaMf()
s[v]=s[v]+(450*(t+0.5)/q-r.gaMf()[v])*Math.min(1,w)}},
d1I(d){var w,v=this
if(v.at||v.ay||d<0||d>=v.gj7().length)return
w=v.y
if(w===-1){v.l(new C.bTh(v,d))
return}if(w===d){v.l(new C.bTi(v))
return}v.l(new C.bTj(v,B.d.cd(v.gj7(),v.y),d,B.d.cd(v.gj7(),d)))},
cMx(d){var w,v,u,t,s=this
if(s.at||s.ay)return
w=A.a([],x.f7)
v=0
for(;;){u=s.z
if(!(v<(u===$?s.z=s.Gh(0):u).length))break
t=s.gkV()[s.f]
u=s.z
w.push(t.e[(u===$?s.z=s.Gh(0):u)[v]]===v);++v}s.l(new C.bTc(s,B.d.cD(w,new C.bTd())))},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.f
q=t.gkV().length
w=r+1>=q?3:4
break
case 3:r=t.r
q=r===q?15:0
s=r*10+q
t.l(new C.bTe(t,s))
w=5
return A.b(C.BW(t.a.d,s),$async$kO)
case 5:t.x=f
q=t.a
w=6
return A.b(C.BX(q.d,q.c.a,"lineup",t.r*10),$async$kO)
case 6:t.ch=f
if(t.c!=null)t.l(new C.bTf())
w=1
break
case 4:t.l(new C.bTg(t))
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.ay){w=A.at(A.c(""+l.r+" of "+l.gkV().length+" lines right",k,k,k,k,k,k,B.ru,k,k,k),k,k,k)
v=l.w
u=l.x
if(u===0)u=v
return new C.tO("Line Up",A.cj(A.a([D.agx,w,B.aO,new C.IB(v,u,l.ch,k),B.aO,A.at(C.ux("Back to the games",new C.bT8(d),B.cU,B.jx,D.fA),k,k,k)],x.p),k,k,B.ag,k,k,B.ah,!1),B.f9,k)}w=A.a([],x.t)
for(t=0;v=l.gkV(),t<v[l.f].d.length;++t)w.push(t)
B.d.b_(w,new C.bT9(l))
u=A.bT(0,A.ch(new C.bTa(l)),0,0,0)
s=l.f
r=A.c("Round "+(s+1)+" of "+v.length,k,k,k,k,k,k,D.aYy,k,k,k)
s=v[s]
q=x.p
s=A.ao(k,A.x(A.a([r,A.c(s.a,k,k,k,k,k,k,D.fO_,B.K,k,k),A.c(s.b,k,k,k,k,k,k,D.fQf,B.K,k,k)],q),B.m,k,B.e,B.j,0,B.p),k,k,12,12,4,k)
r=A.a([],q)
if(l.at){p=B.w.j(0.7)
o=A.p(16)
n=l.ax
m=A.M(n?D.lA:G.nn,B.r,2)
r.push(A.r(k,A.c(n?"Yes! That is the right line. The whole village cheers.":"Not quite. The right line is: "+new A.O(w,new C.bTb(l),x.cM).aK(0,", then ")+".",k,k,k,k,k,k,D.fSi,k,k,k),B.f,k,k,new A.q(p,k,m,o,k,k,B.o),k,k,k,B.d7,B.bg,k,k,1/0))}if(!l.at)r.push(C.ux("That is my line!",l.gcMw(l),B.cU,B.fW,D.fA))
else{w=l.f+1>=v.length?"See my result":"Next family"
r.push(C.ux(w,l.gqC(l),B.cU,B.jh,D.fA))}return new C.tO("Line Up",new A.an(B.a0,k,B.ac,B.t,A.a([u,s,A.ao(12,A.x(r,B.m,k,B.e,B.O,0,B.p),k,k,12,12,k,k)],q),k),B.f9,k)}}
C.bkf.prototype={
a2(c7,c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=this.b,c6=c5.qq$.a
c7.xG(c5.e.Nd(c8))
w=C.hfs(c8)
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
q.r=D.a_o.gp(0)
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
m.r=[B.cU,G.nn,D.lA,B.aI][B.n.F(p,4)].gp(0)
c7.ae(k,m)}this.b1U(c7,"OLDEST",D.eBp,B.cU)
this.b1U(c7,"YOUNGEST",D.eAT,B.be)
t=A.bv(D.fph,B.fQ)
s=A.L()
s.r=D.Gq.gp(0)
c7.ap(t,s)
s=A.bv(D.fpg,B.ip)
t=A.L()
t.r=D.BT.gp(0)
c7.ap(s,t)
i=c6<c5.CW
h=c6<c5.cx
g=u>=5?0.92:1.12
t=A.a([],x.t)
for(f=0;f<u;++f)t.push(f)
B.d.b_(t,new C.dss())
for(s=t.length,q=440/u-8,m=c6*10,l=!i,k=c5.as,j=c6*9,e=c6*8,d=c6*12,a0=0;a0<t.length;t.length===s||(0,A.H)(t),++a0){f=t[a0]
a1=c5.z
a2=B.d.cd(a1===$?c5.z=c5.Gh(0):a1,f)
o=c5.gaMf()[f]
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
c7.O(new A.k(o,520),54,a9)}a9=D.dpg[B.n.F(b0,6)]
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
else b9=a3?D.eDw:c4
if(b1)c0=new A.k(3+b2*8,-56)
else if(h&&a7)c0=D.aO1
else c0=a3?new A.k(30,-104+Math.sin(e)*5):c4
C.SY(c7,new A.k(o,612),b8,b5,(225-o)/225*0.5,-0.3,b9,c0,D.K8,a9,b4,0,g,b3,b6,c6,b7)
a8=a8[c5.f].d[f]
c1=new A.j_(new A.f_(a8,c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fLH),B.a8,B.cg,new A.kc(1),"\u2026",c4,1,c4,B.ci,c4,B.cM)
c1.nJ(q)
c2=A.bv(A.bX(new A.k(o,650),24,c1.b.c+16),B.fQ)
$.T()
a8=new A.ar(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=B.iw
else a9=a7?B.t0:D.qC
a8.r=a9.gp(0)
c7.ap(c2,a8)
a8=new A.ar(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=D.lA
else a9=a7?G.nn:D.lz
a8.r=a9.gp(0)
a8.b=B.ab
a8.c=2
c7.ap(c2,a8)
a8=c1.b
a9=a8.c
a8=a8.a.c
c1.a2(c7,new A.k(o-a9/2,650-a8.gb2(a8)/2))
c3=new A.j_(new A.f_(""+(a2+1),c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fM0),B.a8,B.cg,new A.kc(1),c4,c4,c4,c4,B.ci,c4,B.cM)
c3.f3()
c3.a2(c7,new A.k(o-c3.b.c/2,668))}if(i)for(c5=c6*2,t=c6*120,s=c6*4,p=0;p<26;++p){o=B.h.F(p*53+Math.sin(c5+p)*20,450)
q=B.h.F(t+p*37,420)
J.bq(v.save())
v.translate(o,140+q)
v.rotate((s+p)*180/3.141592653589793,0,0)
q=A.bX(B.J,4,8)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=[B.cU,G.nn,D.lA,B.aI,B.c][B.n.F(p,5)].gp(0)
c7.aG(q,m)
v.restore()}v.restore()},
b1U(d,e,f,g){var w,v,u=null,t=A.h9(u,B.cM,u,u,u,A.cY(u,u,u,u,u,u,u,u,u,A.n(u,u,g,u,u,u,u,u,u,u,u,13,u,u,B.u,u,u,!0,u,2,u,u,u,K.DO,u,u),e),B.a8,B.cg,u,B.e4,B.ci)
t.f3()
w=t.b
v=w.c
w=w.a.c
t.a2(d,f.av(0,new A.k(v/2,w.gb2(w)/2)))},
aH(d){return!1}}
C.a2G.prototype={
a8(){return"_Trip."+this.b}}
C.amH.prototype={
S(){return new C.amI(D.Ye,new A.eC(0,$.aA()),$,0,null,null)},
gd4(){return this.d}}
C.amI.prototype={
gEd(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,8,w.e,!1)
u.d!==$&&A.bE()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nk(v.a.c)
v.e!==$&&A.bE()
v.e=w
u=w}return u},
gqJ(){var w=this.f
return w===$?this.f=new C.aLq(new C.bST(this)):w},
gUt(){var w=this.gho(0)
return w.gA0()==null?"Grandma":B.a.i(w.gA0().b)},
a1(){this.a3()
this.as6()},
t(){var w,v=this
v.gqJ().t()
w=v.MF$
w===$&&A.d()
w.t()
w=v.qq$
w.W$=$.aA()
w.V$=0
v.bwB()},
arA(d){var w,v,u,t=this
if(t.r!==D.aem)return
w=B.dN.az(0,B.h.D((t.cy+=d)/t.db,0,1))
v=t.cx
t.CW=v+520*w
if(t.cy>=t.db){t.CW=v+520
v=t.w
u=t.gEd()
if(v+1>=u.length){t.r=D.aen
t.Xs()}else{++t.w
t.ay=!1
t.r=D.Yf
t.gqJ().Wz(u[t.w].a)}if(t.c!=null)t.l(new C.bSR())}},
Xs(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$Xs=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.gqJ().Wz("Karibu! Welcome home, my child. You answered every stop, and the whole family is proud of you. Come, sit, the food is ready.")
t=u.x
s=u.gEd().length
r=C.bH7(t,u.z,s)
u.as=r
w=2
return A.b(C.BW(u.a.d,r),$async$Xs)
case 2:u.at=e
s=u.a
w=3
return A.b(C.BX(s.d,s.c.a,"journey",u.x*10),$async$Xs)
case 3:u.ch=e
if(u.c!=null)u.l(new C.bSL())
return A.h(null,v)}})
return A.i($async$Xs,v)},
brP(){this.aV_()},
aV_(){var w=this
w.cx=w.CW
w.cy=0
w.db=w.ay?3.4:2.6
w.r=D.aem
if(w.c!=null)w.l(new C.bSM())},
LR(d){var w,v,u,t,s=this
if(s.r!==D.Yf)return
w=s.gEd()
v=d===w[s.w].c
if(v){++s.x
u=++s.y
s.z=Math.max(s.z,u)}else{s.y=0
s.ay=!0}s.l(new C.bSQ(s,d,v))
u=s.gqJ()
t=s.w
u.Wz(v?"Hongera! "+w[t].d+" Beep beep, off you go!":"Pole, the tyre is flat! Listen: "+w[t].d+" We will limp on slowly.")},
cRN(){if(this.r!==D.Br)return
this.aV_()},
C(d){var w,v,u,t=this,s=null,r=A.bT(0,new A.dS(A.b4(s,s,s,new C.bjF(t,t.qq$),B.aw),s),0,0,0),q=x.p,p=A.a([],q)
for(w=0;w<=t.gEd().length;++w){v=t.w
if(w<v||t.r===D.aen)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(new A.bz(1,B.b7,A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,B.wT,s,s,s,s),s))}p.push(B.b9)
p.push(D.h4P)
return new C.tO("Safari Journey",new A.an(B.a0,s,B.ac,B.t,A.a([r,A.ao(s,A.B(p,B.m,s,B.e,B.j,0,s,s),s,s,12,12,2,s),A.ao(10,t.cm3(),s,s,10,10,s,s)],q),s),B.f9,s)},
cm3(){var w,v,u,t,s,r,q,p,o=this,n=null,m=new C.bSP(o),l=D.qC.j(0.96),k=A.p(22),j=A.M(B.cU,B.r,3)
switch(o.r.a){case 0:w=A.x(A.a([A.c("A long drive to the village of Elder "+o.gUt()+". At every stop a villager asks you something about the family. Answer well and the bus flies. Get it wrong and a tyre goes flat!",n,n,n,n,n,n,D.aYw,B.K,n,n),B.Y,C.ux("Start the journey",o.gbrO(),B.cU,D.bT9,D.fA)],x.p),B.m,n,B.e,B.O,0,B.p)
break
case 3:w=D.bfr
break
case 1:w=o.w
v=o.gEd()
w=m.$1("Stop "+(w+1)+" of "+v.length+" \xb7 a villager asks")
u=x.p
t=A.a([],u)
for(s=0;r=v[o.w].b,s<r.length;++s){q=new A.aL(14,14)
p=new A.ay(D.lz,2.5,B.r,-1)
t.push(A.ax(n,A.r(n,A.c(r[s],n,n,n,n,n,n,D.aXP,B.K,n,n),B.f,n,D.afM,new A.q(D.alg,n,new A.bD(p,p,p,p),new A.bb(q,q,q,q),n,n,B.o),n,n,n,n,B.wP,n,n,n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.bSN(o,s),n,n,n,n,n,n,!1,B.a3))}w=A.x(A.a([w,B.Q,A.bY(B.bE,t,B.bp,n,8,8)],u),B.B,n,B.e,B.O,0,B.p)
break
case 2:w=m.$1(o.ax?"The villager cheers":"A flat tyre!")
v=o.w+1>=o.gEd().length?"Drive home":"Drive on"
v=A.x(A.a([w,B.Q,new A.bJ(B.a9,n,n,C.ux(v,o.gcRM(),B.cU,B.jh,D.fA),n)],x.p),B.B,n,B.e,B.O,0,B.p)
w=v
break
case 4:w=A.a([m.$1("Elder "+o.gUt()),B.Q,A.c(""+o.x+" of "+o.gEd().length+" right  \xb7  +"+o.as+" \u2b50",n,n,n,n,n,n,D.aY8,n,n,n)],x.p)
v=o.at
if(v>0){v=C.aRs(v)
u=C.aRs(o.at)
t=o.at
r=o.ch?" \xb7 \ud83c\udfc6 new record!":""
w.push(A.c(v.b+" "+u.a+" \xb7 "+t+" stars"+r,n,n,n,n,n,n,D.acE,n,n,n))}w.push(B.Q)
w.push(A.at(C.ux("Back to the games",new C.bSO(o),B.cU,B.jx,D.fA),n,n,n))
w=A.x(w,B.B,n,B.e,B.O,0,B.p)
break
default:w=n}return A.r(n,w,B.f,n,n,new A.q(l,n,j,k,D.aF3,n,B.o),n,n,n,n,B.bg,n,n,n)}}
C.bjF.prototype={
a2(d3,d4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=this.b,c5=c4.qq$.a,c6=d4.a,c7=d4.b,c8=c4.CW,c9=c4.gEd(),d0=B.h.D(c8/(520*(c9.length+1)),0,1),d1=c4.r===D.aem,d2=c7*0.5
c8=A.ap(D.bkf,D.buN,d0)
c8.toString
w=A.ap(D.Zz,G.aiU,d0)
w.toString
v=A.ap(B.up,D.btb,d0)
v.toString
$.T()
u=A.L()
t=x.O
u.san(A.jK(B.J,new A.k(0,d2),A.a([c8,w,v],t),G.a5f,B.x,c3))
d3.aG(new A.a1(0,0,0+c6,0+c7),u)
s=new A.k(c6*(0.15+0.7*d0),d2*(0.28+0.45*d0*d0))
u=A.L()
u.san(A.wk(s,60,A.a([D.btA,B.L],t),c3,B.x,c3,c3,0))
d3.O(s,60,u)
u=A.L()
u.r=B.Gc.gp(0)
d3.O(s,22,u)
for(c8=c5*4,w=c6+240,v=c7*0.06,r=0;r<5;++r){q=B.h.F(r*190-c4.CW*0.06-c8,w)-120
p=v+B.n.F(r,3)*22
for(o=0;o<4;++o){n=D.dG6[o]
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
d3.ae(i,k)}for(w=d2+2,r=0;r<8;++r)this.cch(d3,new A.k(B.h.F(B.h.F(r*300-c4.CW*0.5,2400)+2400,2400)-150,w),(r&1)===0,d0)
$.T()
w=A.L()
v=A.ap(D.ako,D.GE,d0)
v.toString
w.san(A.jK(new A.k(0,d2),new A.k(0,c7),A.a([v,D.btC],t),c3,B.x,c3))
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
u.r=K.Ns.gp(0)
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
b0.r=D.Gq.gp(0)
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
b7=new A.j_(new A.f_(b6,c3,c3,B.d5,c3,c3,c3,c3,c3,c3,D.fKa),B.a8,B.cg,new A.kc(1),c3,c3,c3,c3,B.ci,c3,B.cM)
b7.f3()
b0=b7.b
b1=b0.c
b0=b0.a.c
b7.a2(d3,new A.k(b4-b1/2,a2-b0.gb2(b0)/2))
if(a7)b8=c4.r===D.aen
else if(r===c4.w){b0=c4.r
b0=b0===D.Yf||b0===D.Br
b8=b0}else b8=!1
if(a7){b0=c4.gho(0).gA0()
b9=(b0==null?c3:b0.c)===D.oB?1:0}else b9=[0,3,6,7,2,1,4,5][B.n.F(r,8)]
b0=c4.gqJ()
c0=b0.d<b0.c.length&&b8
c1=b8&&c4.r===D.Br
b0=c0?C.hFb(c5,r):0
if(c1)b1=c4.ax?1:-0.3
else b1=a7&&b8?1:0.4
b2=b8&&c4.r===D.Yf?0.4:0
b3=c1&&c4.ax?0.5:0
if(a7&&b8)a7=new A.k(40,-110+Math.sin(g)*10)
else a7=c0?new A.k(44+Math.sin(h)*8,-66+Math.sin(c8)*10):c3
C.SY(d3,new A.k(q+4,f),0,b2,-0.8,-0.2,c3,a7,new A.k(q-200,w),b9,b0,0,0.85,b1,b3,c5+r,-0.3)}c9=c6*0.28
this.bIB(d3,new A.k(c9,a1-6),c5,d1,d4)
if(d1)for(w=c5*1.6,v=c9-90,u=a1-10,r=0;r<7;++r){c2=B.h.F(w+r/7,1)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bwY.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v-c2*70,u-c2*18),6+c2*16,t)}if(c4.ay&&c4.r!==D.Ye)for(w=c5*1.2,v=c9+62,u=a1-40,r=0;r<5;++r){c2=B.h.F(w+r/5,1)
t=Math.sin(r+c8)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v+t*5,u-c2*50),4+c2*10,m)}if(c4.r===D.Br&&c4.ax){b7=A.h9(c3,B.cM,c3,c3,c3,A.cY(c3,c3,c3,c3,c3,c3,c3,c3,c3,A.n(c3,c3,B.cU,c3,c3,c3,c3,c3,c3,c3,c3,24,c3,c3,B.u,c3,c3,!0,c3,c3,c3,c3,c3,A9.J3,c3,c3),"BEEP BEEP!"),B.a8,B.cg,c3,B.e4,B.ci)
b7.f3()
b7.a2(d3,new A.k(c9-b7.b.c/2+40,a0-96-Math.abs(Math.sin(c5*9))*6))}},
cch(d,e,f,g){var w,v,u,t,s,r,q,p,o=A.ap(D.bt5,D.bmr,g)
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
t.r=D.a_V.gp(0)
d.ae(w,t)
for(w=v+0,t=u+-54,s=u+-72,u+=-76,r=0;r<4;++r){q=D.d3K[r]
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=D.a_V.gp(0)
p.c=4
p.d=B.bF
d.ag(new A.k(w,t),new A.k(v+q*24,s),p)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=o.gp(0)
d.O(new A.k(v+q*26,u),10,p)}}else{w=e.X(0,D.eDt)
$.T()
v=A.L()
v.r=D.biv.gp(0)
v.c=4
d.ag(e,w,v)
v=A.bX(e.X(0,D.eDu),16,60)
w=A.L()
w.r=o.gp(0)
d.c3(v,w)}},
bIB(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5?Math.sin(a4*22)*1.6:Math.sin(a4*2)*0.4,d=this.b,a0=d.ay&&d.r!==D.Ye?0.045:0,a1=a2.c
J.bq(a1.save())
a1.translate(a3.a,a3.b+e)
a2.jL(0,a0)
for(w=0;w<2;++w){v=D.dxE[w]
u=d.ay&&d.r!==D.Ye&&v>0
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
a2.ag(B.J,new A.k(s*9,t*9),q)}a1.restore()}p=A.rd(D.fpG,B.fQ,B.fQ,B.hU,B.hD)
$.T()
t=A.L()
t.san(A.jK(D.ezy,B.a9x,D.dmD,G.a5f,B.x,f))
a2.ap(p,t)
for(o=0;o<20;++o){t=-100+o*10
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.dg7[B.n.F(o,4)].gp(0)
a2.aG(new A.a1(t,-26,t+10,-19),s)}n=d.r===D.Br&&d.ax
m=[2,3,4,5]
for(t=a4*10,o=0;o<4;++o){s=-88+o*38
q=s+32
l=new A.a1(s,-66,q,-36)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(l,B.oY)),$.my(),!0)
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=D.Zz.gp(0)
a2.aG(l,k)
k=m[o]
j=n?1:0.35
i=n?0.5:0
h=d.ay&&d.r===D.Br?1:0
g=n?Math.max(0,Math.sin(t+o))*6:0
C.SY(a2,new A.k(s+(q-s)/2,-10),g,h,0.5,-0.2,f,f,D.aNT,k,i,0,0.4,j,0,a4,0)
a1.restore()
j=A.bv(l,B.oY)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=D.ali.gp(0)
i.b=B.ab
i.c=2
a2.ap(j,i)}d=A.bv(D.Vx,B.oY)
t=A.L()
t.r=D.Zz.gp(0)
a2.ap(d,t)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(D.Vx,B.oY)),$.my(),!0)
C.SY(a2,new A.k(D.Vx.gbA().a,-10),0,0,0.7,-0.1,f,f,D.aNT,6,0,0,0.4,0.5,0,a4,0)
a1.restore()
t=A.bv(D.Vx,B.oY)
d=A.L()
d.r=D.ali.gp(0)
d.b=B.ab
d.c=2
a2.ap(t,d)
d=A.L()
d.r=Ab.O4.gp(0)
a2.O(D.eBF,4,d)
d=A.L()
d.r=D.Gq.gp(0)
a2.aG(D.fqN,d)
for(w=0;w<3;++w){v=D.dxG[w]
d=A.bv(new A.a1(v,-96,v+28,-79),B.ka)
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.GE.gp(0)
a2.ap(d,t)}a1.restore()},
aH(d){return!1}}
C.aCg.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
C.bhd.prototype={}
C.aCi.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
C.bhe.prototype={}
C.aCj.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
C.bhf.prototype={}
C.a7b.prototype={
C(d){var w=null
return new A.a6(1/0,this.c,A.b4(w,w,w,new C.bjM(w),B.aw),w)}}
C.bjM.prototype={
a2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a0.b,e=f*1.1
for(w=a0.a,v=e+0.5,u=0+f,t=e*0.15,s=f/2,r=e/2,q=f*0.8,p=e*0.85,o=x.v,f*=0.2,n=0,m=0;m<w;m+=e){l=D.dvu[B.n.F(n,6)]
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
C(d){var w=null,v=x.p,u=A.a([A.aK(w,w,w,w,Ae.a4F,w,w,w,new C.bSK(d),w,w,w,w,w,w),A.E(A.c(this.c,w,1,B.a2,w,w,w,D.fHs,w,w,w),1)],v)
B.d.u(u,this.e)
return A.cc(w,D.Zk,A.r(w,A.bo(!0,A.x(A.a([D.c7z,new A.C(D.bJW,A.B(u,B.m,w,B.e,B.j,0,w,w),w),A.E(this.d,1)],v),B.m,w,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),B.f,w,w,D.baM,w,w,w,w,w,w,w,w),w,!1,!1,w,w)}}
C.IB.prototype={
C(d){var w=null,v=this.d,u=C.aRs(v),t=C.inG(v),s=B.c.j(0.08),r=A.p(18),q=A.M(B.cU.j(0.6),B.r,1.5),p=A.a([A.c("+"+this.c+" \u2b50 Family Stars",w,w,w,w,w,w,D.fJX,w,w,w)],x.p)
if(this.e)p.push(D.eG0)
p.push(B.ak)
p.push(A.c(u.b+" "+u.a+"  \xb7  "+v+" stars",w,w,w,w,w,w,B.h8,w,w,w))
if(t!=null)p.push(new A.C(B.qR,A.c(""+(t.c-v)+" more stars for "+t.b+" "+t.a,w,w,w,w,w,w,B.B4,w,w,w),w))
return A.r(w,A.x(p,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(s,w,q,r,w,w,B.o),w,w,w,w,B.bH,w,w,w)}}
C.WK.prototype={
S(){return new C.bmw(A.S(x.N,x.S),B.n.F(Date.now(),1e5))},
cYE(d){return this.f.$1(d)},
ge4(){return this.d}}
C.bmw.prototype={
gTs(){var w=this.d
return w===$?this.d=this.a.c:w},
a1(){this.a3()
this.Qc()},
Qc(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$Qc=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.bTv(u.a.d),$async$Qc)
case 2:n=e
t=u.f,s=0
case 3:if(!(s<8)){w=5
break}r=D.dkw[s]
q=u.a
p=q.d
o=u.d
m=t
l=r
w=6
return A.b(C.bTu(p,(o===$?u.d=q.c:o).a,r),$async$Qc)
case 6:m.n(0,l,e)
case 4:++s
w=3
break
case 5:if(u.c!=null)u.l(new C.e0X(u,n))
return A.h(null,v)}})
return A.i($async$Qc,v)},
uW(d){return this.cp_(d)},
cp_(d){var w=0,v=A.j(x.H),u=this,t
var $async$uW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.a8(t,!1).cf(A.ek(new C.e0Y(d),!1,null,x.H)),$async$uW)
case 2:u.r=B.n.F(Date.now(),1e5)
if(u.c!=null)u.Qc()
return A.h(null,v)}})
return A.i($async$uW,v)},
gb72(){var w,v,u,t=C.Nk(this.gTs()),s=A.a([],x.s)
for(w=t.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)s.push(B.a.i(w[u].b))
return s},
a3f(d){return this.cwa(d)},
cwa(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a3f=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=A.a([],x.Y)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.H)(d),++s)r.push(d[s].aj())
w=2
return A.b(u.a.cYE(r),$async$a3f)
case 2:if(u.c!=null)u.l(new C.e0Z(u,r))
return A.h(null,v)}})
return A.i($async$a3f,v)},
Pw(d){return this.bRm(d)},
bRm(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Pw=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=C.hhV(t.gTs())
if(d==null){s=Date.now()
r=A.a([],x.b)
q=new C.N2("g"+s,"",r)}else q=d
s=t.c
s.toString
r=x.fH
w=3
return A.b(A.a8(s,!1).cf(A.ek(new C.e0V(q),!1,null,r)),$async$Pw)
case 3:p=f
if(p==null){w=1
break}s=A.a([],x.c)
for(o=j.length,n=p.a,m=0;m<j.length;j.length===o||(0,A.H)(j),++m){l=j[m]
if(l.a!==n)s.push(l)}k=B.d.bp(j,new C.e0W(p))
o=s.length
B.d.ci(s,k<0?o:Math.min(k,o),p)
w=4
return A.b(t.a3f(A.cF(s,0,A.ds(2,"count",x.S),r).d1(0)),$async$Pw)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pw,v)},
Yn(d,e){return this.bOX(0,e)},
bOX(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o
var $async$Yn=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=u.c
o.toString
w=4
return A.b(A.cp(null,null,!0,null,new C.e0U(e),o,null,!0,!0,x.y),$async$Yn)
case 4:w=g===!0?2:3
break
case 2:o=A.a([],x.c)
for(t=C.hhV(u.gTs()),s=t.length,r=e.a,q=0;q<t.length;t.length===s||(0,A.H)(t),++q){p=t[q]
if(p.a!==r)o.push(p)}w=5
return A.b(u.a3f(o),$async$Yn)
case 5:case 3:return A.h(null,v)}})
return A.i($async$Yn,v)},
aaS(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=h==null,n=o?new C.e0R(this,j):h
o=o?0.55:1
w=A.ap(g,B.w,0.45)
w.toString
w=A.a([g,w],x.O)
v=A.p(20)
u=A.M(B.aY,B.r,1)
t=A.a([new A.ad(0,B.I,g.j(0.35),B.cH,12)],x.V)
s=x.p
r=A.a([A.c(d,p,p,p,p,p,p,B.Wn,p,p,p),B.b8],s)
q=A.p(10)
r.push(A.r(p,A.c(i,p,p,p,p,p,p,D.fIi,p,p,p),B.f,p,p,new A.q(B.hL,p,p,q,p,p,B.o),p,p,p,p,B.CR,p,p,p))
return A.ax(p,A.d1(A.r(p,A.x(A.a([A.B(r,B.m,p,B.e,B.j,0,p,p),B.b8,A.c(e,p,2,p,p,p,p,D.fQ7,p,p,p),B.cT,A.c(f,p,3,B.a2,p,p,p,D.fJ4,p,p,p)],s),B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(p,p,u,v,t,new A.ab(B.aC,B.aG,B.x,w,p,p),B.o),p,p,p,p,B.Hc,p,p,p),o),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,!1,B.a3)},
XR(d,e,f,g,h,i){return this.aaS(d,e,f,g,h,i,null)},
C(a2){var w,v,u,t,s=this,r=null,q=C.Nk(s.gTs()),p=s.gTs(),o=C.aRs(s.e),n=C.hhV(p),m=s.a.e&&J.aa(p.z)<2,l=new C.e1_(s),k=C.hIV(p,1).length,j=C.hJ4(p,1).length,i=C.hK_(p,1).length,h=B.c.j(0.07),g=A.p(20),f=A.M(B.cU.j(0.5),B.r,1),e=A.c(o.b,r,r,r,r,r,r,I.acp,r,r,r),d=A.c(o.a,r,r,r,r,r,r,D.fNC,r,r,r),a0=q.b.length,a1=x.p
g=A.r(r,A.B(A.a([e,B.bc,A.E(A.x(A.a([d,A.c(a0>=3?"The games are made from the "+a0+" people in this tree.":"Add at least 3 people to the tree for games about your own family. Until then the elders teach culture.",r,r,r,r,r,r,B.WG,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),1),A.x(A.a([A.c(""+s.e,r,r,r,r,r,r,B.ru,r,r,r),D.haL],a1),B.m,r,B.e,B.j,0,B.p)],a1),B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(h,r,f,g,r,r,B.o),r,r,r,r,B.bH,r,r,r)
f=s.XR("\ud83c\udfaf","Family Kahoot","Race the clock. Answer fast, keep a streak, climb the podium against your family.",B.ax,new C.e10(s,p),l.$1("kahoot"))
h=s.XR("\ud83d\udd25","Fireside Stories","Sit by the fire in the village. The elder teaches, the children answer.",D.lz,new C.e11(s,p),l.$1("fire"))
a0=s.XR("\ud83e\uddfa","Calabash Catch","Gourds with the answers fall from the baobab. Slide the basket under the right one!",B.uB,new C.e12(s,p),l.$1("catch"))
j=j!==0?new C.e15(s,p):r
j=s.aaS("\ud83c\udf31","Plant the Tree","Drag the children onto the branches under their parent and watch the tree grow.",B.hZ,j,l.$1("plant"),"Add a parent with two children, and one more person.")
i=i!==0?new C.e16(s,p):r
i=s.aaS("\ud83c\udfad","Who Am I?","A shadow turns into a face as the clues come. Who is hiding in it?",B.m_,i,l.$1("who"),"Add at least 3 people with some facts about them (parents, jobs, birthplaces).")
e=s.XR("\ud83d\ude8c","Safari Journey","Ride a bus across the savanna to the elder village. A villager asks a question at every stop. A wrong answer is a flat tyre!",B.eA,new C.e17(s,p),l.$1("journey"))
k=k!==0?new C.e18(s,p):r
k=A.a([g,B.aO,D.heG,B.Q,A.le(0.98,A.a([f,h,a0,j,i,e,s.aaS("\ud83c\udf33","Line Up","The family stands under the baobab. Swap them into a line, oldest to youngest.",B.eQ,k,l.$1("lineup"),"Add a parent with two children, or a family with more than one generation."),s.XR("\ud83c\udfeb","Village School","Sit with the children while the elder writes the questions on the chalkboard. A real test with a report card.",B.df,new C.e19(s,p),l.$1("school"))],a1),2,12,12,r,B.eg,!0),B.dr,A.B(A.a([D.bLI,A.c(""+n.length+" of 2",r,r,r,r,r,r,D.fIn,r,r,r)],a1),B.m,r,B.e,B.j,0,r,r),B.Q],a1)
for(j=n.length,w=0;i=n.length,w<i;n.length===j||(0,A.H)(n),++w){v=n[w]
i=B.c.j(0.07)
h=new A.aL(18,18)
u=new A.ay(B.aY,1,B.r,-1)
g=B.a.i(v.b)
g=A.a([D.fWS,B.bc,new A.bz(1,B.b7,A.x(A.a([A.c(g.length===0?"Untitled game":g,r,1,B.a2,r,r,r,B.hs,r,r,r),A.c(""+v.gaq3(0).length+" questions \xb7 Kahoot style",r,r,r,r,r,r,B.B4,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),r)],a1)
if(v.gaq3(0).length>=2){f=D.lA.j(0.2)
t=new A.ay(D.lA,1,B.r,-1)
g.push(A.ax(r,A.r(r,A.W(B.fO,D.lA,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a7),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1a(s,v,p),r,r,r,r,r,r,!1,B.a3))}if(s.a.e){f=B.cU.j(0.2)
t=new A.ay(B.cU,1,B.r,-1)
f=A.ax(r,A.r(r,A.W(B.j3,B.cU,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bD(t,t,t,t),r,r,r,B.a7),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1b(s,v),r,r,r,r,r,r,!1,B.a3)
e=B.iD.j(0.2)
t=new A.ay(B.iD,1,B.r,-1)
B.d.u(g,A.a([B.b9,f,B.b9,A.ax(r,A.r(r,A.W(B.ex,B.iD,r,r,r,20),B.f,r,r,new A.q(e,r,new A.bD(t,t,t,t),r,r,r,B.a7),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1c(s,v),r,r,r,r,r,r,!1,B.a3)],a1))}k.push(A.r(r,new A.c1(B.aK,B.e,B.j,B.m,r,B.p,r,0,g,r),B.f,r,r,new A.q(i,r,new A.bD(u,u,u,u),new A.bb(h,h,h,h),r,r,B.o),r,r,r,B.d7,B.bg,r,r,r))}if(s.a.e){j=m?new C.e13(s):new C.e14(a2)
i=A.p(18)
h=A.M(m?B.cU:B.aY,B.r,2)
g=m?B.cU.j(0.12):B.dq
f=m?"\uff0b Make your own game  ("+(2-n.length)+" left)":"Both games are made"
k.push(A.ax(r,A.r(r,A.at(A.c(f,r,r,r,r,r,r,A.n(r,r,m?B.cU:B.aF,r,r,r,r,r,r,r,r,15,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),r,r,r),B.f,r,r,new A.q(g,r,h,i,r,r,B.o),r,r,r,r,B.a19,r,r,r),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,j,r,r,r,r,r,r,!1,B.a3))}else if(i===0)k.push(D.hfx)
k.push(B.ay)
k.push(D.auB)
return new C.tO("Family Games \xb7 "+p.b,A.cj(k,r,r,D.bG_,r,r,B.ah,!1),B.f9,r)}}
C.a0y.prototype={
a8(){return"_KPhase."+this.b}}
C.amJ.prototype={
S(){return new C.amK(D.b2F)},
gd4(){return this.e}}
C.amK.prototype={
t(){var w=this.at
if(w!=null)w.a5(0)
w=this.ax
if(w!=null)w.a5(0)
this.a4()},
fZ(d){var w,v=this
v.l(new C.bT4(v))
w=v.at
if(w!=null)w.a5(0)
v.at=A.dD(B.fM,new C.bT5(v))},
aQt(){var w=this,v=w.ax
if(v!=null)v.a5(0)
w.l(new C.bSV(w))
v=w.at
if(v!=null)v.a5(0)
w.at=A.dD(B.ff,new C.bSW(w))},
LR(d){var w
if(this.d!==D.adT)return
w=this.at
if(w!=null)w.a5(0)
this.b6Z(d)},
b6Z(d){var w,v=this,u={},t=v.a.w[v.e]
u.a=0
if(d===t.c){w=++v.r
v.w=Math.max(v.w,w);++v.x
w=B.h.R(500+500*B.h.D(v.as/t.r,0,1))+100*Math.min(w-1,5)
u.a=w
v.f+=w}else v.r=0
v.l(new C.bT0(u,v,d))
u=v.ax
if(u!=null)u.a5(0)
v.ax=A.cG(B.uI,v.giN(v))},
cLa(d){var w=this
if(w.d!==D.XK)return
if(w.e+1>=w.a.w.length)w.Z6()
else{w.l(new C.bT1(w))
w.aQt()}},
Z6(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$Z6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=u.ax
if(p!=null)p.a5(0)
p=u.x
t=u.a.w.length
s=C.bH7(p,u.w,t)
u.l(new C.bSY(u,s))
w=2
return A.b(C.BW(u.a.e,s),$async$Z6)
case 2:r=e
t=u.a
w=3
return A.b(C.BX(t.e,t.f,t.r,u.f),$async$Z6)
case 3:q=e
if(u.c!=null)u.l(new C.bSZ(u,r,q))
return A.h(null,v)}})
return A.i($async$Z6,v)},
cLY(){var w,v,u,t,s=this,r=s.a,q=new A.e6()
q.d_(r.w.length*31+B.a.gY(r.f))
w=s.a.w.length*900
v=A.a([new A.aY("You",s.f,!0)],x.bd)
r=A.A(s.a.x,x.N)
B.d.eG(r,q)
for(r=A.cF(r,0,A.ds(4,"count",x.S),A.U(r).c),u=r.$ti,r=new A.bN(r,r.gI(0),u.k("bN<ak.E>")),u=u.k("ak.E");r.A();){t=r.d
if(t==null)t=u.a(t)
v.push(new A.aY(t,B.h.R(w*(0.35+q.ah()*0.5)),!1))}B.d.b_(v,new C.bT2())
return v},
C(d){var w,v,u=this,t=null,s=u.a.c,r=u.d
A:{if(D.b2F===r){w=A.a([D.hb8,B.Y,A.c(s,t,t,t,t,t,t,B.acw,B.K,t,t)],x.p)
v=u.a.d
if(v.length!==0)w.push(A.c(v,t,t,t,t,t,t,D.fIv,t,t,t))
w.push(B.ay)
w.push(A.c(""+u.a.w.length+" questions. The faster you answer, the more points you win. Keep a streak for a bonus.",t,t,t,t,t,t,B.Ba,B.K,t,t))
w.push(B.ee)
w.push(C.ux("Play",u.gf7(u),B.cU,B.fO,D.fA))
w=A.at(new A.C(B.eB,A.x(w,B.m,t,B.e,B.O,0,B.p),t),t,t,t)
break A}if(D.b2G===r){w=A.at(A.c(""+u.z,t,t,t,t,t,t,D.fQC,t,t,t),t,t,t)
break A}if(D.adT===r||D.XK===r){w=u.cry()
break A}if(D.b2H===r){w=u.cci()
break A}w=t}return new C.tO(s,w,B.f9,t)},
cry(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d===D.XK,h=k.y,g=k.a.w,f=k.e,e=h===g[f].c
h=x.p
g=A.a([A.c(""+(f+1)+"/"+g.length,j,j,j,j,j,j,D.aXE,j,j,j),B.b8],h)
f=k.r
if(f>=2)g.push(A.c("\ud83d\udd25 "+f+" in a row",j,j,j,j,j,j,D.Lx,j,j,j))
g.push(B.ar)
f=A.p(14)
g.push(A.r(j,A.c(""+k.f,j,j,j,j,j,j,B.kd,j,j,j),B.f,j,j,new A.q(B.bC,j,j,f,j,j,B.o),j,j,j,j,A2.CF,j,j,j))
g=A.B(g,B.m,j,B.e,B.j,0,j,j)
f=A.p(6)
w=i?0:B.h.D(k.as/k.a.w[k.e].r,0,1)
f=A.bB(f,A.km(B.bC,j,k.as<5?B.iD:B.cU,9,j,w,j),B.ap)
w=A.p(22)
v=A.M(B.cU,B.r,3)
if(i){if(k.y<0)u="Time's up!"
else u=e?"Correct! +"+k.Q:"Not this time"
u=A.x(A.a([A.c(u,j,j,j,j,j,j,A.n(j,j,e?D.lA:G.nn,j,j,j,j,j,j,j,j,24,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.Q,A.c(k.a.w[k.e].d,j,j,j,j,j,j,D.fHA,B.K,j,j)],h),B.m,j,B.e,B.O,0,B.p)}else u=A.c(k.a.w[k.e].a,j,j,j,j,j,j,D.fSH,B.K,j,j)
w=A.E(A.r(j,A.at(u,j,j,j),B.f,j,j,new A.q(D.qC,j,v,w,j,j,B.o),j,j,j,j,B.f7,j,j,1/0),3)
v=A.a([],h)
for(u=k.giN(k),t=0;s=k.a.w[k.e],r=s.b,t<r.length;++t){q=i?u:new C.bT_(k,t)
p=i&&t!==s.c&&t!==k.y?0.3:1
o=B.n.F(t,4)
n=D.aEI[o]
m=new A.aL(16,16)
l=new A.ay(i&&t===s.c?B.c:B.L,4,B.r,-1)
r=A.a([A.c(D.aF_[o],j,j,j,j,j,j,D.fJw,j,j,j),B.ar,new A.bz(1,B.b7,A.c(r[t],j,3,B.a2,j,j,j,D.fIs,j,j,j),j)],h)
if(i&&t===k.a.w[k.e].c)r.push(R.at6)
if(i&&t===k.y&&t!==k.a.w[k.e].c)r.push(D.c_C)
v.push(A.ax(j,new A.Tf(A.r(j,new A.c1(B.aK,B.e,B.j,B.m,j,B.p,j,0,r,j),B.f,j,j,new A.q(n,j,new A.bD(l,l,l,l),new A.bb(m,m,m,m),O.aD5,j,B.o),j,j,j,j,B.ew,j,j,j),p,B.b4,B.a4,j,j),B.y,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,q,j,j,j,j,j,j,!1,B.a3))}h=A.a([g,B.ak,f,B.ad,w,B.ad,A.E(A.le(1.45,v,2,10,10,j,B.eg,!1),4)],h)
if(i)h.push(D.eFc)
return new A.C(D.ani,A.x(h,B.m,j,B.e,B.j,0,B.p),j)},
cci(){var w,v,u,t,s,r,q,p=this,o=null,n=p.cLY(),m=x.p,l=A.a([D.beJ,A.at(A.c(""+p.x+" of "+p.a.w.length+" right",o,o,o,o,o,o,B.ru,o,o,o),o,o,o),A.at(A.c(""+p.f+" points \xb7 best streak "+p.w,o,o,o,o,o,o,D.Ws,o,o,o),o,o,o),B.aO],m)
for(w=0;w<n.length;++w){v=n[w].c?B.cU.j(0.25):B.dq
u=new A.aL(14,14)
t=n[w]
s=t.c
r=new A.ay(s?B.cU:B.bC,1,B.r,-1)
q=A.c(w<3?D.dmV[w]:""+(w+1),o,o,o,o,o,o,B.q9,o,o,o)
s=s?B.u:B.P
l.push(A.r(o,new A.c1(B.aK,B.e,B.j,B.m,o,B.p,o,0,A.a([new A.a6(34,o,q,o),new A.bz(1,B.b7,A.c(t.a,o,o,o,o,o,o,new A.I(!0,B.c,o,o,o,o,16,s,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o),A.c(""+t.b,o,o,o,o,o,o,B.kd,o,o,o)],m),o),B.f,o,o,new A.q(v,o,new A.bD(r,r,r,r),new A.bb(u,u,u,u),o,o,B.o),o,o,o,B.cx,B.fm,o,o,o))}l.push(B.Y)
m=p.ay
v=p.ch
if(v===0)v=m
l.push(new C.IB(m,v,p.CW,o))
l.push(B.aO)
l.push(A.at(C.ux("Back to the games",new C.bSX(p),B.cU,B.jx,D.fA),o,o,o))
return A.cj(l,o,o,B.f7,o,o,B.ah,!1)}}
C.Uo.prototype={
S(){return new C.amG(A.S(x.de,x.er))}}
C.amG.prototype={
gDU(){var w,v=this,u=v.d
if(u===$){w=C.hnK(v.a.c.aj())
v.d!==$&&A.bE()
v.d=w
u=w}return u},
gm5(d){var w,v,u=this,t=u.e
if(t===$){w=u.gDU().b
v=$.aA()
u.e!==$&&A.bE()
t=u.e=new A.aw(new A.bh(w,B.b6,B.aN),v)}return t},
cfq(d){return this.f.bX(0,d,new C.bSv(d))},
a1(){this.a3()
var w=this.gDU().c
if(w.length===0)w.push(C.h9k(null,0,20,""))},
t(){var w,v,u=this.gm5(0)
u.W$=$.aA()
u.V$=0
for(u=this.f,u=new A.dv(u,u.r,u.e);u.A();)for(w=J.aJ(u.d);w.A();){v=w.gN(w)
v.W$=$.aA()
v.V$=0}this.a4()},
cL0(){if(this.gDU().c.length>=12)return
this.l(new C.bSw(this))},
jA(d){var w,v,u=this,t=u.gDU()
t.b=B.a.i(u.gm5(0).a.a)
w=t.gaq3(0)
if(t.b.length===0||w.length<2){u.c.L(x.q).f.T(D.fAL)
return}v=t.c
B.d.a6(v)
B.d.u(v,w)
v=u.c
v.toString
A.a8(v,!1).P(t)},
C(d){var w,v,u=this,t=null,s=new C.bSG(),r=x.p,q=A.a([A.bM(!1,D.h0Q,t,t,!0,t,t,t,u.gbqH(u),t,t)],r),p=A.a([D.hfb,B.ad,A.aQ(t,B.M,!1,t,!0,B.t,t,A.aR(),u.gm5(0),t,t,t,t,t,2,s.$1("Name of the game"),B.y,!0,t,!0,t,!1,t,B.am,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.ag,t,t,t,t,t,t,t,t,t,t,t,B.h8,!0,B.a8,t,B.as,t,t,t,t),B.ay],r)
for(w=0;v=u.gDU().c.length,w<v;++w)B.d.u(p,A.a([new A.fq(new C.bSF(u,w,s),t)],r))
if(v<12)p.push(A.at(C.ux("\uff0b Add a question",u.gcL_(),B.aY,t,B.c),t,t,t))
return new C.tO("Make your game",A.cj(p,t,t,D.bFX,t,t,B.ah,!1),q,t)}}
C.arN.prototype={
S(){return new C.aFH(A.a([],x._))},
bU(){return this.r.$0()},
qD(){return this.w.$0()},
ge4(){return this.c}}
C.aFH.prototype={
a1(){var w,v
this.a3()
this.x0()
w=this.a
v=w.c
if(v.length!==0)C.a8T(v,w.e,w.d.w)},
wQ(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$wQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hkI(r,t.e,!1,s.w,new C.e2C(u),null,s),$async$wQ)
case 2:w=3
return A.b(u.x0(),$async$wQ)
case 3:return A.h(null,v)}})
return A.i($async$wQ,v)},
a1n(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a1n=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hkI(r,t.e,!0,s.w,new C.e2B(u),null,s),$async$a1n)
case 2:w=3
return A.b(u.x0(),$async$a1n)
case 3:return A.h(null,v)}})
return A.i($async$a1n,v)},
x0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$x0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.Bt(q.a.c),$async$x0)
case 7:p=e
if(q.c!=null)n=q.e||J.cM(p)
else n=!1
if(n)q.l(new C.e2E(q,p))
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
return A.b(C.Ht(q.a.c).d5(0,B.qO),$async$x0)
case 12:o=e
if(q.c==null){r=[1]
w=10
break}q.l(new C.e2F(q,o))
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
if(q.c!=null&&q.e)q.l(new C.e2G(q))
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
o.L(s).f.T(D.fAl)
w=3
return A.b(C.Ht(t.a.c),$async$PS)
case 3:r=e
w=4
return A.b(C.fZZ(t.a.c,r),$async$PS)
case 4:q=e
w=5
return A.b(C.Ht(t.a.c),$async$PS)
case 5:p=e
if(t.c==null){w=1
break}t.l(new C.e2A(t,p))
o=t.c.L(s).f
s=A.c(q?"Family trees synced \u2014 "+J.aa(t.d)+" tree(s) on this phone and in the database.":"Could not sync to database. Run supabase/family_trees_table.sql in Supabase, then try again.",null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(null,null,null,q?B.dZ:B.dE,null,B.t,null,s,null,B.lg,null,null,null,null,null,null,null,null,null,null))
t.a.qD()
case 1:return A.h(u,v)}})
return A.i($async$PS,v)},
Ja(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Ja=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iwA(l),$async$Ja)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s.a)
if(r.length===0){w=1
break}q=C.hZs(t.a.e)
l=t.c
l.toString
p=t.a
o=p.d
w=4
return A.b(C.b1Z(q,p.e,l,"Each family tree costs $"+B.h.a7(q,2)+" (one-time per tree).",t.a.f,"Create Family Tree",o),$async$Ja)
case 4:if(!e||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
p=C.hFl(r)
o=Date.now()
n=t.a.c
m=new C.ld(l,r.toUpperCase(),p,!0,B.M,D.DX,new A.Y(o,0,!1),0,n,D.uT,B.cc)
w=5
return A.b(C.a4C(n,m),$async$Ja)
case 5:w=6
return A.b(t.x0(),$async$Ja)
case 6:t.a.bU()
t.a.qD()
if(t.c==null){w=1
break}t.FI(m)
case 1:return A.h(u,v)}})
return A.i($async$Ja,v)},
FI(d){return this.cki(d)},
cki(d){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$FI=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=A
k=J
w=2
return A.b(C.Bt(u.a.c),$async$FI)
case 2:n=l.nM(k.dM(f,new C.e2D(d)))
m=u.c
m.toString
t=u.a
s=t.c
r=t.d
q=t.e
p=t.f
t=t.r
w=3
return A.b(A.iy(m,new C.arH(s,r,q,p,t,n==null?d:n,null),!1,"NgmyFamilyTreeDetailScreen",x.k),$async$FI)
case 3:o=f
w=o!=null?4:5
break
case 4:w=6
return A.b(C.a4C(u.a.c,o),$async$FI)
case 6:case 5:w=7
return A.b(u.x0(),$async$FI)
case 7:u.a.qD()
return A.h(null,v)}})
return A.i($async$FI,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=new C.uk(p)
if(r.e)return A.at(A.od(q,p?B.bs:B.br,q,q,q,q,q,q,q,q),q,q,q)
if(J.ca(r.d)){w=p?B.ei:B.c
v=A.p(15)
u=A.aI(!1,B.a4,!0,q,A.aM(!1,q,!0,A.r(q,D.bYh,B.f,q,q,new A.q(B.b3.j(0.12),q,A.M(B.b3,B.r,2),q,q,q,B.a7),q,52,q,q,q,q,q,52),B.cA,!0,q,q,q,q,q,q,q,q,q,q,q,r.gcjl(),q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)
t=A.c("No Family Trees Yet",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
return new C.Gy(A.r(q,A.x(A.a([u,B.aO,t,B.Q,A.c("Create a family tree with names, photos, notes, and generations.",q,q,q,q,q,q,A.n(q,q,p?B.bs:B.br,q,q,q,q,q,q,q,q,14,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q),B.ee,A.bS(D.hik,q,r.gaTJ(),A.br(B.bW,q,q,q,q,q,Q.aom,q,new A.bc(A.p(12),B.a1),q,q,q))],x.p),B.m,q,B.e,B.j,0,B.p),B.f,q,q,new A.q(w,q,q,v,q,q,B.o),q,q,q,q,D.bIG,q,q,1/0),15,B.ae,1.05,D.adH,q)}w=J.aa(r.d)
v=x.p
w=A.a([A.c("Family Trees ("+w+")",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.b8],v)
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.Dw,B.b3,q,q,q,q),q,q,q,new C.e2I(r),q,q,q,q,"Sync family trees with database",q))
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.zN,B.b3,q,q,q,q),q,q,q,r.gahB(),q,q,q,q,"Transfer / backup file",q))
w.push(A.dp(E.au0,q,D.fZb,r.gaTJ(),A.br(B.bW,q,q,q,q,q,q,q,q,q,q,q)))
p=A.B(w,B.m,q,B.e,B.j,0,q,q)
w=A.a([],v)
for(s=0;s<J.aa(r.d);++s){u=A.a([],v)
if(s>0)u.push(B.ad)
u.push(new C.Gy(r.cH8(J.t(r.d,s),o),14,B.ae,1,D.adH,q))
B.d.u(w,u)}return A.x(A.a([p,B.ay,A.x(w,B.m,q,B.e,B.j,0,B.p)],v),B.B,q,B.e,B.j,0,B.p)},
cH8(d,e){var w=null,v=e.a,u=v?B.ei:B.c,t=A.p(14),s=A.M((v?B.eq:B.bO).j(0.55),B.r,1),r=A.a([new A.ad(0,B.I,B.w.j(v?0.35:0.08),B.eI,10)],x.V),q=A.p(14),p=A.r(w,D.bXm,B.f,w,w,new A.q(B.b3.j(0.15),w,w,A.p(12),w,w,B.o),w,48,w,w,w,w,w,48),o=A.c(d.b,w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),n=d.gar3(),m=d.d?"":" \xb7 Public",l=d.y===D.kT?" \xb7 View only":"",k=x.p
l=A.E(A.x(A.a([o,B.bD,A.c(""+n+" members \xb7 Code: "+d.c+m+l,w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],k),B.B,w,B.e,B.j,0,B.p),1)
return A.r(w,A.aI(!1,B.a4,!0,w,A.aM(!1,q,!0,new A.C(B.bH,A.B(A.a([p,B.bc,l,A.W(B.PG,v?B.bs:B.br,w,w,w,w)],k),B.m,w,B.e,B.j,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.e2H(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj),B.f,w,w,new A.q(u,w,s,t,r,w,B.o),w,w,w,w,w,w,w,1/0)}}
C.arH.prototype={
S(){return new C.aFE(A.a([],x._),A.aS(x.N),A.cED())},
bU(){return this.r.$0()},
ge4(){return this.c}}
C.aFE.prototype={
a1(){var w,v,u=this
u.a3()
u.d=u.a.w
u.aec()
w=u.a
v=w.c
if(v.length!==0)C.a8T(v,w.e,w.d.w)},
t(){var w=this.w
w.W$=$.aA()
w.V$=0
this.a4()},
a4q(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a4q=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.d.w){t.z5("Only an admin can make a family tree public or private.")
w=1
break}s=t.d
s===$&&A.d()
r=!s.d
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e22(r),s,null,!0,!0,x.y),$async$a4q)
case 3:if(e!==!0||t.c==null){w=1
break}t.KM()
t.l(new C.e23(t,r))
w=4
return A.b(t.uS(),$async$a4q)
case 4:t.a.bU()
t.z5(r?"Family tree is now private.":"Family tree is now public for all users.")
case 1:return A.h(u,v)}})
return A.i($async$a4q,v)},
cwL(d,e,f){var w=this,v=w.y,u=w.d
u===$&&A.d()
u=u.a
if(v===u&&w.x)return
w.x=!0
w.y=u
$.aU.ry$.push(new C.e1Y(w,f,d,e))},
aVZ(d,e,f){var w,v,u=d.a,t=e.a,s=d.b,r=e.b,q=Math.min(1,Math.max(0.45,Math.min(u/t,s/r)))
t*=q
w=t<=u?(u-t)/2:u/2-f*q
u=r*q
v=u<=s?(s-u)/2:8
u=A.dA()
u.en(w,v,0,1)
u.kZ(q,q,1,1)
this.w.sp(0,u)},
bdt(d,e){var w,v,u,t,s=this.w,r=s.a,q=new A.eP(new Float64Array(16))
q.ep(r)
w=q.DZ()
v=B.h.D(w*d,0.2,3)/w
r=e.a/2
u=e.b/2
t=A.dA()
t.en(r,u,0,1)
t.kZ(v,v,1,1)
t.en(-r,-u,0,1)
t.iP(0,q)
s.sp(0,t)},
aec(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$aec=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=A
r=J
w=2
return A.b(C.Bt(u.a.c),$async$aec)
case 2:t=s.nM(r.dM(e,new C.e1p(u)))
if(t!=null&&u.c!=null)u.l(new C.e1q(u,t))
return A.h(null,v)}})
return A.i($async$aec,v)},
z5(d){var w=null,v=this.c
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
return A.b(C.hkI(o,t,!1,r,new C.e1H(u),q.a,s),$async$wQ)
case 2:n=A
m=J
w=3
return A.b(C.Ht(u.a.c),$async$wQ)
case 3:p=n.nM(m.dM(e,new C.e1I(u)))
if(p!=null&&u.c!=null)u.l(new C.e1J(u,p))
return A.h(null,v)}})
return A.i($async$wQ,v)},
KM(){var w=this.e,v=this.d
v===$&&A.d()
w.push(v)
if(w.length>25)B.d.cO(w,0)},
uS(){var w=0,v=A.j(x.H),u=this,t,s
var $async$uS=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.a4C(t,s),$async$uS)
case 2:return A.h(null,v)}})
return A.i($async$uS,v)},
a2W(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a2W=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:q=t.d
q===$&&A.d()
if(!C.uy(q,t.a.c)){t.z5("View only \u2014 you cannot rename this shared tree.")
w=1
break}q=t.c
q.toString
w=3
return A.b(C.ixP(q,"Save",t.d.b,"Family tree name","Edit family tree name"),$async$a2W)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s).toUpperCase()
if(r.length===0){w=1
break}t.KM()
t.l(new C.e1X(t,r))
w=4
return A.b(t.uS(),$async$a2W)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a2W,v)},
b3M(){var w=this.c
w.toString
A.a8(w,!1).cf(A.ek(new C.e1E(this),!1,null,x.H))},
a1B(){return this.ckk()},
ckk(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a1B=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n={}
m=t.d
m===$&&A.d()
if(!C.uy(m,t.a.c)){t.z5("View only \u2014 display settings are locked.")
w=1
break}m=t.c
m.toString
m=A.Q(m)
s=t.d
r=s.w
n.a=r
s=s.f
q=new A.X(s,new C.e1U(),A.U(s).k("X<1>")).gI(0)
s=A.ey([0,2,3,4,5,6,8,r],x.S)
p=A.A(s,s.$ti.k("ck.E"))
B.d.fA(p)
s=t.c
s.toString
w=3
return A.b(A.bW(B.L,null,new C.e1V(n,t,new C.uk(m.ax.a===B.H),p,q),s,!0,!0,!0,null,!1,!1,x.bn),$async$a1B)
case 3:o=e
if(o==null||t.c==null){w=1
break}w=o.b!==t.d.w?4:5
break
case 4:t.KM()
t.l(new C.e1W(t,o))
w=6
return A.b(t.uS(),$async$a1B)
case 6:case 5:if(o.a&&t.c!=null)t.b3M()
case 1:return A.h(u,v)}})
return A.i($async$a1B,v)},
Xd(d){return this.bE1(d)},
bE1(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Xd=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
if(!C.uy(r,t.a.c)){t.z5("View only \u2014 you cannot add members to this shared tree.")
w=1
break}r=t.c
r.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e1d(t,d),r,null,!0,!0,x.P),$async$Xd)
case 3:s=f
if(s==null){w=1
break}t.KM()
t.l(new C.e1e(t,s))
w=4
return A.b(t.uS(),$async$Xd)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Xd,v)},
a4J(d){return this.cJp(d)},
cJp(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$a4J=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.Q(s)
t=u.c
t.toString
w=2
return A.b(A.cp(null,null,!0,null,new C.e25(u,d,new C.uk(s.ax.a===B.H)),t,null,!0,!0,x.H),$async$a4J)
case 2:return A.h(null,v)}})
return A.i($async$a4J,v)},
cgB(d){var w=this,v=w.d
v===$&&A.d()
if(C.uy(v,w.a.c))w.Px(d)
else w.a4J(d)},
ak0(d,e){return this.cAK(d,e)},
cAK(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ak0=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
r=A.Q(r)
s=t.c
if(s==null){w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.e2_(new C.uk(r.ax.a===B.H),d,e),s,null,!0,!0,x.H),$async$ak0)
case 3:case 1:return A.h(u,v)}})
return A.i($async$ak0,v)},
Jf(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Jf=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.d
o===$&&A.d()
w=o.y===D.kT?3:5
break
case 3:w=6
return A.b(C.h7r(t.a.c),$async$Jf)
case 6:s=e
o=t.a
r=C.hsD(o.e,o.c)
w=!s||!r?7:8
break
case 7:w=9
return A.b(t.ak0(!s,!r),$async$Jf)
case 9:w=1
break
case 8:w=4
break
case 5:if(!C.aRy(o,t.a.c)){t.z5("Only the tree creator can delete this family tree.")
w=1
break}case 4:o=t.c
if(o==null){w=1
break}q=t.d
p=q.b
w=10
return A.b(A.m4(o,"Cancel","Remove",q.y===D.kT?'This removes "'+p+"\" from this phone only. The creator's copy is not affected.":'Delete "'+p+'" permanently? This cannot be undone.',"Remove family tree?"),$async$Jf)
case 10:if(!e||t.c==null){w=1
break}w=11
return A.b(C.aRw(t.a.c,t.d.a),$async$Jf)
case 11:t.a.bU()
o=t.c
if(o==null){w=1
break}A.kJ(o,null)
case 1:return A.h(u,v)}})
return A.i($async$Jf,v)},
abJ(d){return this.bPd(d)},
bPd(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$abJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=t.d
o===$&&A.d()
if(!C.uy(o,t.a.c)){w=1
break}s=t.d.f
r=d.e
p.a=r
if(r==null||!B.d.aS(s,new C.e1f(p))){o=A.U(s)
p.a=A.nM(new A.cR(new A.X(s,new C.e1g(d),o.k("X<1>")),new C.e1h(),o.k("cR<1,m>")))}q=p.a
if(q==null)q=d.d
t.KM()
t.l(new C.e1i(t,s,d,q))
w=3
return A.b(t.uS(),$async$abJ)
case 3:t.z5(d.b+" was removed. Tap Undo to bring them back.")
case 1:return A.h(u,v)}})
return A.i($async$abJ,v)},
Px(d){return this.bRq(d)},
bRq(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Px=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
w=!C.uy(r,t.a.c)?3:4
break
case 3:w=5
return A.b(t.a4J(d),$async$Px)
case 5:w=1
break
case 4:r=t.c
r.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.e1m(t,d),r,null,!0,!0,x.P),$async$Px)
case 6:s=f
if(s==null){w=1
break}t.KM()
t.l(new C.e1n(t,s))
w=7
return A.b(t.uS(),$async$Px)
case 7:case 1:return A.h(u,v)}})
return A.i($async$Px,v)},
cHA(){var w=this,v=w.d
v===$&&A.d()
if(!C.uy(v,w.a.c))return
if(w.e.length===0)return
w.l(new C.e24(w))
w.uS()},
a_c(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a_c=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=t.d
n===$&&A.d()
if(!C.aRy(n,t.a.c)){t.z5("Only the tree creator can invite collaborators.")
w=1
break}n=t.c
n.toString
n=A.Q(n)
s=$.aA()
r=new A.aw(B.az,s)
q=t.d.e
p=A.bA(new A.O(q,t.gcf6(),A.U(q).k("O<1,m>")).c_(0,new C.e1z()),!0,x.N)
q=t.c
q.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e1A(t,new C.uk(n.ax.a===B.H),p,r),q,null,!0,!0,x.y),$async$a_c)
case 3:o=e
r.W$=s
r.V$=0
if(o!==!0||t.c==null){w=1
break}t.KM()
t.l(new C.e1B(t,p))
w=4
return A.b(t.uS(),$async$a_c)
case 4:t.z5("Collaborators updated.")
case 1:return A.h(u,v)}})
return A.i($async$a_c,v)},
cf7(d){return B.a.i(d.toLowerCase())},
cj7(){var w,v,u,t,s,r=this,q=r.c
q.toString
w=r.a.c
v=r.d
v===$&&A.d()
u=C.uy(v,w)
t=r.d
s=C.ima(t)
C.iwE(q,t.b,u,C.im9(r.d),s,v.a,w)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.uk(n),l=p.d
l===$&&A.d()
l=l.f
w=new A.X(l,new C.e2c(),A.U(l).k("X<1>")).gI(0)
l=n?B.c4:B.j_
v=A.W(B.a2Z,n?B.bs:B.br,o,o,o,18)
u=x.p
v=A.a([new A.C(A0.CG,A.aM(!1,o,!0,new A.C(B.hw,A.B(A.a([v,B.b9,A.c("Back to Family Trees",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,o,o,o,B.a6,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),B.m,o,B.e,B.O,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.e2d(p,d),o,o,o,o,o,o,o),o),new A.C(B.nF,p.c1t(m),o)],u)
if(p.d.y===D.kT){t=B.Eb.j(0.15)
s=A.p(12)
r=A.M(B.Eb.j(0.45),B.r,1)
q=C.Hr(p.d,p.a.c)
v.push(new A.C(B.z3,A.r(o,A.B(A.a([D.c1J,B.ar,A.E(A.c("View only \u2014 shared by "+q+". You can keep up to 2 shared trees. Tap a member to view details.",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,12,o,o,B.a6,o,1.35,!0,o,o,o,o,o,o,o,o),o,o,o),1)],u),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(t,o,r,s,o,o,B.o),o,o,o,o,B.hj,o,o,1/0),o))}u=A.a([A.c("Family Tree",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,15,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b8],u)
if(C.uy(p.d,p.a.c)&&p.e.length!==0)u.push(new C.GK("Undo",B.pO,p.gcHz(),m,o,o))
u.push(new C.GK("Family Book",E.aqD,p.gcj6(),m,B.wu,o))
u.push(new C.GK("Family games",B.r9,p.gcjg(),m,B.ax,o))
if(C.uy(p.d,p.a.c))u.push(new C.GK("Display settings",Ah.Im,p.gckj(),m,B.b5,o))
u.push(new C.GK("Sync",B.zN,p.gahB(),m,o,o))
t=p.d
if(t.y===D.kT||C.aRy(t,p.a.c)){t=p.d.y===D.kT?"Remove shared tree":"Delete tree"
u.push(new C.GK(t,B.ex,p.gbPn(),m,B.iD,o))}if(C.uy(p.d,p.a.c))u.push(new C.GK("Add member",B.zH,new C.e2e(p),m,B.bW,o))
v.push(new A.C(Q.ans,A.B(u,B.m,o,B.e,B.j,0,o,o),o))
if(p.d.gar3()===0){u=A.at(A.c("Add your first member to build the tree.",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o)
n=u}else n=A.ch(new C.e2f(p,m))
v.push(A.E(n,1))
if(w>0){n=p.f
u=A.W(n?B.a32:B.PH,o,o,o,o,o)
v.push(A.at(A.iA(u,A.c(n?"Hide hidden members":""+w+" hidden",o,o,o,o,o,o,o,o,o,o),new C.e2g(p),o),o,o,o))}return A.cc(o,l,A.bo(!0,A.x(v,B.B,o,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),o,!1,!1,o,o)},
c1t(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
n.d===$&&A.d()
w=A.p(22)
v=A.a([new A.ad(0,B.I,B.hJ.j(0.35),B.e_,18)],x.V)
u=A.p(22)
t=A.ao(-26,A.W(B.zG,B.c.j(0.08),m,m,m,130),m,m,m,-18,m,m)
s=A.aI(!1,B.a4,!0,m,A.aM(!1,m,!0,A.r(m,D.c4T,B.f,m,m,new A.q(B.c.j(0.16),m,A.M(B.c.j(0.45),B.r,1.5),m,m,m,B.a7),m,46,m,m,m,m,m,46),B.cA,!0,m,m,m,m,m,m,m,m,m,m,m,n.gahB(),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)
r=n.d
q=A.c(r.b,m,1,B.a2,m,m,m,D.fKC,m,m,m)
r=r.gar3()
p=n.d.gar3()===1?"member":"members"
o=x.p
p=A.a([s,B.bc,A.E(A.x(A.a([q,B.bD,A.c(""+r+" "+p,m,m,m,m,m,m,A.n(m,m,B.c.j(0.8),m,m,m,m,m,m,m,m,12.5,m,m,B.a6,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.B,m,B.e,B.j,0,B.p),1)],o)
if(C.uy(n.d,n.a.c))p.push(A.aK(m,m,m,m,D.c1W,m,m,m,n.gcu5(),m,m,m,m,"Rename",m))
s=A.B(p,B.m,m,B.e,B.j,0,m,m)
r=n.d.d
q=r?B.iO:B.mZ
r=r?"Private":"Public"
r=A.E(n.axv(q,"Privacy",r,n.a.d.w?n.gcGr():m),1)
q=A.E(n.axv(B.zO,"Tree code",n.d.c,new C.e1o(n)),1)
p=n.d.e.length
p=p===0?"Invite":""+p+" \xb7 Manage"
p=A.a([s,B.ad,A.B(A.a([r,B.aa,q,B.aa,A.E(n.axv(D.bTD,"Collaborators",p,n.gc6o()),1)],o),B.m,m,B.e,B.j,0,m,m)],o)
if(n.d.y===D.kT){s=B.c.j(0.15)
B.d.u(p,A.a([B.Q,A.aI(!1,B.a4,!0,A.p(999),A.aM(!1,A.p(999),!0,new A.C(B.hh,A.B(A.a([A.W(B.nR,B.c,m,m,m,14),B.eh,A.c("View only",m,m,m,m,m,m,Y.aXJ,m,m,m)],o),B.m,m,B.e,B.O,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.f,s,0,m,m,m,m,m,B.aj)],o))}return A.r(m,A.bB(u,new A.an(B.a0,m,B.ac,B.t,A.a([t,new A.C(A6.P3,A.x(p,B.B,m,B.e,B.j,0,B.p),m)],o),m),B.ap),B.f,m,m,new A.q(m,m,m,w,v,D.c9_,B.o),m,m,m,m,m,m,m,1/0)},
axv(d,e,f,g){var w=null,v=B.c.j(0.14)
return A.aI(!1,B.a4,!0,A.p(14),A.aM(!1,A.p(14),!0,new A.C(I.aoP,A.x(A.a([A.W(d,B.c,w,w,w,18),B.at,A.c(e,w,1,B.a2,w,w,w,A.n(w,w,B.c.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.vP,A.c(f,w,1,B.a2,w,w,w,Ab.xN,w,w,w)],x.p),B.m,w,B.e,B.j,0,B.p),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)}}
C.bhh.prototype={
C(d){var w,v,u,t=null,s=this.d,r=s.a
if(r.gar(r)&&s.c.length===0)return B.bL
w=s.d
v=s.e
u=A.a([A.b4(t,t,t,new C.bhk(s,t),new A.au(w,v))],x.p)
r=r.gdT(r)
B.d.u(u,r.dW(r,new C.dja(this),x.l))
r=s.c
B.d.u(u,new A.O(r,new C.djb(this),A.U(r).k("O<1,w>")))
return new A.C(B.uO,new A.a6(w,v,new A.an(B.a0,t,B.ac,B.f,u,t),t),t)}}
C.L2.prototype={}
C.GO.prototype={}
C.bhj.prototype={
gblZ(){var w,v=this,u=v.r
if(u!=null)return u+16
u=v.f
if(u==null)return v.d/2
w=v.a.h(0,u)
if(w==null)return v.d/2
return w.b.a+16}}
C.aLk.prototype={}
C.bhk.prototype={
bR1(d,e,f,g){var w,v,u,t,s,r,q=f.a<=g.a,p=q?f:g,o=q?g:f,n=p.a+28+3,m=o.a-28-3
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
bQZ(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(a0.length===0)return
B.d.b_(a0,new C.djv())
w=f.b
v=w+(B.d.gH(a0).b-w)/2
u=B.d.aS(a0,new C.djw(f))
t=new A.O(a0,new C.djx(f),A.U(a0).k("O<1,F>")).c_(0,new C.djy()).cL(0,1/0,B.pe)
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
if(s!=null&&s.length!==0)this.bQZ(d,w,r.a,s)
else{if(!r.c){s=r.b
s=!(0===s.a&&0===s.b)}else s=!1
if(s)d.ag(r.a,r.b,w)}}for(t=0;t<v.length;v.length===s||(0,A.H)(v),++t){r=v[t]
if(r.c)this.bR1(d,w,r.a,r.b)}},
aH(d){return d.b!==this.b}}
C.bl6.prototype={
gcvk(){var w=this.c
if(B.a.i(w.y).length!==0)return B.aFi
switch(w.c.a){case 0:return D.d2f
case 1:return D.dg1
case 2:return D.dzJ}},
gccm(){var w=this.c,v=C.hEx(w.w),u=C.hEx(w.y)
w=v!=null
if(w&&u!=null)return v+" \u2013 "+u
if(w)return"b. "+v
if(u!=null)return"\u2020 "+u
return""},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=t.gcvk(),p=t.c,o=A.bFP(p.f),n=t.gccm(),m=x.V,l=A.a([new A.ad(0,B.I,B.d.gak(q).j(0.35),B.cZ,10)],m),k=r?B.aD:B.c,j=A.M(r?B.aD:B.c,B.r,2)
if(o!=null)w=A.tT(B.A,s,B.cp,B.c1,!1,s,o,!1,s,s)
else{w=A.a([B.d.gH(q).j(0.18),B.d.gak(q).j(0.28)],x.O)
v=B.a.i(p.b)
v=v.length===0?"?":v[0].toUpperCase()
w=A.r(B.A,A.c(v,s,s,s,s,s,s,A.n(s,s,B.d.gak(q),s,s,s,s,s,s,s,s,20,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.q(s,s,s,s,s,new A.ab(B.a5,B.a9,B.x,w,s,s),B.o),s,s,s,s,s,s,s,s)}v=x.p
l=A.a([A.r(s,A.r(s,A.i9(w,B.ap),B.f,s,s,new A.q(k,s,j,s,s,s,B.a7),s,s,s,s,s,s,s,s),B.f,s,s,new A.q(s,s,s,s,l,new A.ab(B.aC,B.aG,B.x,q,s,s),B.a7),s,56,s,s,B.CV,s,s,56)],v)
k=t.d
if(k>0){j=A.p(10)
w=A.M(r?B.aD:B.c,B.r,1.5)
l.push(A.ao(s,A.r(s,A.c(""+k,s,s,s,s,s,s,D.fV7,s,s,s),B.f,s,s,new A.q(B.ck,s,w,j,s,s,B.o),s,s,s,s,D.bKx,s,s,s),s,s,s,-6,-4,s))}k=r?B.cq:B.c
j=A.p(8)
w=A.M(B.d.gH(q).j(0.35),B.r,1)
m=A.a([new A.ad(0,B.I,B.w.j(r?0.3:0.06),B.dU,6)],m)
p=B.a.i(p.b)
u=p.length
if(u<=24)u=9.5
else u=u<=32?8.2:7.2
p=A.a([A.c(p,s,4,s,s,s,s,A.n(s,s,r?B.c:B.cq,s,s,s,s,s,s,s,s,u,s,s,B.F,s,1.15,!0,s,s,s,s,s,s,s,s),B.K,s,s)],v)
if(n.length!==0)p.push(A.c(n,s,1,s,s,s,s,A.n(s,s,r?B.aR:B.br,s,s,s,s,s,s,s,s,7.5,s,s,B.a6,s,1.1,!0,s,s,s,s,s,s,s,s),s,s,s))
return A.ax(s,new A.a6(84,112,A.x(A.a([new A.an(B.a0,s,B.ac,B.f,l,s),B.at,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,D.b92,new A.q(k,s,w,j,m,s,B.o),s,s,s,s,D.bKI,s,s,s)],v),B.m,s,B.e,B.j,0,B.p),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,!1,B.a3)}}
C.bgk.prototype={
a2(d,e){var w,v,u,t,s
$.T()
w=A.L()
v=this.b
u=v?B.c:D.blZ
w.r=u.j(v?0.05:0.09).gp(0)
for(v=e.b,u=e.a,t=10;t<v;t+=20)for(s=10;s<u;s+=20)d.O(new A.k(s,t),1,w)},
aH(d){return d.b!==this.b}}
C.bz5.prototype={
C(d){var w=this,v=null,u=new C.fni(w),t=w.c,s=t?B.cq:B.c,r=A.p(12),q=u.$3(B.i2,"Zoom in",w.d),p=A.r(v,v,B.f,t?B.bC:B.fk,v,v,v,1,v,v,v,v,v,22),o=u.$3(B.xb,"Zoom out",w.e)
return A.aI(!1,B.a4,!0,r,A.x(A.a([q,p,o,A.r(v,v,B.f,t?B.bC:B.fk,v,v,v,1,v,v,v,v,v,22),u.$3(D.bTu,"Fit the whole tree",w.f)],x.p),B.m,v,B.e,B.O,0,B.p),B.f,s,4,v,B.dK,v,v,v,B.aj)}}
C.bom.prototype={
C(d){var w=this,v=null,u=B.bW.j(0.15),t=A.M(B.bW,B.r,2),s=w.e,r=x.p
t=A.ax(v,A.r(v,A.x(A.a([A.W(s?B.a32:B.PH,B.bW,v,v,v,22),A.c("+"+w.c,v,v,v,v,v,v,D.fRe,v,v,v)],r),B.m,v,B.bb,B.j,0,B.p),B.f,v,v,new A.q(u,v,t,v,v,v,B.a7),v,56,v,v,v,v,v,56),B.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,!1,B.a3)
u=A.a([t,B.ak,A.c(s?"SHOW LESS":"MORE KIDS",v,v,v,v,v,v,D.fP8,B.K,v,v)],r)
if(s){t=A.a([B.ak],r)
s=w.d
B.d.u(t,new A.O(s,new C.eXX(w),A.U(s).k("O<1,w>")))
B.d.u(u,t)}return new A.a6(84,v,A.x(u,B.m,v,B.e,B.j,0,B.p),v)}}
C.a0O.prototype={
S(){return new C.aE8()},
bU(){return this.Q.$0()},
ge4(){return this.w}}
C.aE8.prototype={
a1(){var w,v,u,t,s,r=this,q=null
r.a3()
w=r.a
v=w.d
u=v==null
t=u?q:v.b
if(t==null)t=""
s=$.aA()
r.d!==$&&A.aV()
r.d=new A.aw(new A.bh(t,B.b6,B.aN),s)
t=u?q:v.r
if(t==null)t=""
r.e!==$&&A.aV()
r.e=new A.aw(new A.bh(t,B.b6,B.aN),s)
t=u?q:v.w
if(t==null)t=""
r.f!==$&&A.aV()
r.f=new A.aw(new A.bh(t,B.b6,B.aN),s)
t=u?q:v.x
if(t==null)t=""
r.r!==$&&A.aV()
r.r=new A.aw(new A.bh(t,B.b6,B.aN),s)
t=u?q:v.y
if(t==null)t=""
r.w!==$&&A.aV()
r.w=new A.aw(new A.bh(t,B.b6,B.aN),s)
t=u?q:v.z
if(t==null)t=""
r.x!==$&&A.aV()
r.x=new A.aw(new A.bh(t,B.b6,B.aN),s)
t=u?q:v.c
r.y=t==null?D.zf:t
t=u?q:v.d
r.z=t==null?w.f:t
r.Q=u?q:v.e
r.as=u?q:v.f
t=u?q:v.Q
if(t==null)w=C.inH(w.r,w.f)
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
R2(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$R2=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
o=C.hsD(p.y,p.w)
w=3
return A.b(A.lU(t.a.w,B.K0),$async$R2)
case 3:n=e
w=!o&&!n&&!t.a.x.w?4:5
break
case 4:p=t.c
p.toString
s=t.a
r=s.x
w=6
return A.b(C.b1Z(0,s.y,p,"Subscribe to upload family photos (30 days).",s.z,"Family Tree Photos",r),$async$R2)
case 6:if(!e||t.c==null){w=1
break}p=t.a
C.hZt(p.y,p.w)
t.a.bU()
case 5:w=7
return A.b(A.DX(78,800),$async$R2)
case 7:q=e
if(q!=null&&t.c!=null)t.l(new C.dxA(t,q))
case 1:return A.h(u,v)}})
return A.i($async$R2,v)},
ccl(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.d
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
s=v.aGF(p,l.at,o,n,u,l.ay,w,q,m,t,r,s,l.ax)
A.a8(k,!1).P(s)},
abl(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$abl=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a.d
r=s==null?null:B.a.i(s.b)
if(r==null)r=""
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dxz(r),s,null,!0,!0,x.y),$async$abl)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.c
s.toString
A.a8(s,!1).P(null)
s=t.a.as
if(s!=null)s.$0()
case 1:return A.h(u,v)}})
return A.i($async$abl,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.H,i=new C.uk(j),h=l.a.e,g=A.U(h).k("X<1>"),f=A.A(new A.X(h,new C.dxJ(l),g),g.k("K.E"))
h=j?B.ei:B.c
g=A.p(22)
w=l.a.c
v=x.p
w=A.a([new A.C(D.bJ_,A.c(w,k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,17,k,k,B.u,k,k,!0,k,0.3,k,k,k,k,k,k),B.K,k,k),k)],v)
u=l.a
if(u.as!=null&&u.d!=null)w.push(A.ao(k,A.fP(A.aM(!1,k,!0,new A.C(B.nI,A.W(B.ex,B.ps,k,k,k,17),k),B.cA,!0,k,k,k,k,k,k,k,k,k,k,k,l.gbLY(),k,k,k,k,k,k,k),k,"Delete member",k,k,k),k,k,k,0,k,k))
u=j?B.jQ:B.jS
t=A.bFP(l.as)
if(l.as==null)s=A.W(B.pE,j?B.bs:B.br,k,k,k,40)
else s=k
s=A.at(A.ax(k,new A.an(B.a0,k,B.ac,B.t,A.a([A.hC(u,t,s,k,42),A.ao(0,A.hC(B.bW,k,D.bWp,k,14),k,k,k,0,k,k)],v),k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,l.gccj(),k,k,k,k,k,k,!1,B.a3),k,k,k)
t=l.d
t===$&&A.d()
t=C.aEa(t,"Full name",B.nK,1,1,i,B.n8)
u=l.y
u===$&&A.d()
u=A.x(A.a([t,B.Y,new C.bl4(i,u,new C.dxK(l),k)],v),B.m,k,B.e,B.j,0,B.p)
t=A.c("1. Parent",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
r=l.z
q=x.ac
p=A.a([D.bCv],q)
o=l.a.e
B.d.u(p,new A.O(o,new C.dxL(),A.U(o).k("O<1,f0<m?>>")))
o=x.bw
n=A.c("2. Spouse",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
m=l.Q
q=A.a([D.bCx],q)
B.d.u(q,new A.O(f,new C.dxN(),A.U(f).k("O<1,f0<m?>>")))
o=A.x(A.a([t,B.ak,new C.aeS(i,r,"Who is their parent?",p,new C.dxO(l),k,o),B.ay,n,B.ak,new C.aeS(i,m,"Who is their spouse / partner?",q,new C.dxP(l),k,o)],v),B.al,k,B.e,B.j,0,B.p)
q=l.f
q===$&&A.d()
q=C.aEa(q,"Birth date",D.aqs,1,1,i,k)
m=l.r
m===$&&A.d()
m=C.aEa(m,"Birth place",B.a3n,1,1,i,k)
n=l.w
n===$&&A.d()
n=C.aEa(n,"Date of death (if deceased)",D.asN,1,1,i,k)
p=l.x
p===$&&A.d()
p=C.aEa(p,"Occupation",Ad.QO,1,1,i,k)
r=l.e
r===$&&A.d()
r=A.a([new A.an(B.A,k,B.ac,B.t,w,k),B.ay,s,B.bI,new C.aeT(i,"Identity",u,k),B.ad,new C.aeT(i,"Family links",o,k),B.ad,new C.aeT(i,"Life details",A.x(A.a([q,B.Y,m,B.Y,n,B.Y,p,B.Y,C.aEa(r,"Notes",B.lm,5,3,i,k)],v),B.m,k,B.e,B.j,0,B.p),k),B.ad,new C.aE9(i,"Child order",l.ckA(l.at),new C.dxQ(l),new C.dxR(l),k)],v)
w=l.a
u=w.d
if(u!=null)w=C.hhJ(w.r,u.a).length!==0
else w=!1
if(w){w=l.ax
u=w===0?"Uses tree default":"Show "+w+", rest in menu"
w=w>0?new C.dxS(l):k
B.d.u(r,A.a([B.Y,new C.aE9(i,"Visible in tree",u,w,new C.dxT(l),k)],v))}r.push(B.Y)
w=j?B.jQ:B.jS
u=A.p(14)
t=A.M(j?B.eq:B.bO,B.r,1)
s=A.c("Hidden member",k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r.push(A.r(k,A.j7(k,B.bW,k,B.ae,k,new C.dxU(l),k,A.c("Hide from the tree canvas",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,s,l.ay),B.f,k,k,new A.q(w,k,t,u,k,k,B.o),k,k,k,k,B.an3,k,k,k))
r.push(B.bI)
w=j?B.aQ:B.aD
j=j?B.eq:B.bO
r.push(A.B(A.a([A.E(A.ec(B.qe,new C.dxM(d),A.dq(k,k,k,k,k,k,k,k,k,w,k,k,B.cB,k,new A.bc(A.p(14),B.a1),new A.ay(j,1,B.r,-1),k,k,k,k)),1),B.bc,A.E(A.bS(D.fs2,k,l.gcck(),A.br(B.b3,k,k,0,B.c,k,B.cB,k,new A.bc(A.p(14),B.a1),k,k,k)),2)],v),B.m,k,B.e,B.j,0,k,k))
r.push(B.at)
return A.es(B.f9,k,B.ae,h,new A.a6(420,k,A.cf(A.x(r,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),k),D.ao_,k,B.ang,new A.bc(g,B.a1),k,k)},
ckA(d){var w=B.n.F(d,100)
if(w>=11&&w<=13)return""+d+"th child"
w=""+d
switch(B.n.F(d,10)){case 1:return w+"st child"
case 2:return w+"nd child"
case 3:return w+"rd child"
default:return w+"th child"}}}
C.aeT.prototype={
C(d){var w=null,v=this.c.a,u=A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.jQ:B.jS,s=A.p(16)
return A.x(A.a([new A.C(B.a1S,u,w),A.r(w,this.e,B.f,w,w,new A.q(t,w,A.M(v?B.eq:B.bO,B.r,1),s,w,w,B.o),w,w,w,w,B.bg,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)}}
C.bl5.prototype={
C(d){var w,v=this,u=null,t=v.c.a,s=t?B.ei:B.c,r=A.p(12),q=A.M((t?B.eq:B.bO).j(0.85),B.r,1),p=v.r
if(p==null)p=B.as
w=A.n(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,14,u,u,B.a6,u,u,!0,u,u,u,u,u,u,u,u)
return A.r(u,A.aQ(u,B.M,!1,u,!0,B.t,u,A.aR(),v.d,u,u,u,u,u,2,A.bC(u,B.f3,u,B.te,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.n(u,u,t?B.bs:B.br,u,u,u,u,u,u,u,u,u,u,u,B.cE,u,u,!0,u,u,u,u,u,u,u,u),v.e,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,A.W(v.f,B.bW,u,u,u,20),u,u,u,u,u,u,u,u,u,u,u,u),B.y,!0,u,!0,u,!1,u,B.am,u,u,u,u,u,u,u,u,u,v.x,v.w,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ag,u,u,u,u,u,u,u,u,u,u,u,w,!0,B.a8,u,p,u,u,u,u),B.f,u,u,new A.q(s,u,q,r,u,u,B.o),u,u,u,u,u,u,u,u)}}
C.aeS.prototype={
C(d){var w=this,v=null,u=w.c.a,t=u?B.ei:B.c,s=A.p(12),r=A.M((u?B.eq:B.bO).j(0.85),B.r,1),q=A.W(B.v_,u?B.bs:B.br,v,v,v,v),p=A.n(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,14,v,v,B.a6,v,v,!0,v,v,v,v,v,v,v,v),o=u?B.ei:B.c
return A.r(v,new A.EI(A.a68(v,o,A.c(w.f,v,v,v,v,v,v,A.n(v,v,u?B.bs:B.br,v,v,v,v,v,v,v,v,v,v,v,B.cE,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q,!1,!0,w.r,w.w,p,v,w.d,w.$ti.c),v),B.f,v,v,new A.q(t,v,r,s,v,v,B.o),v,v,v,v,B.lh,v,v,v)}}
C.bl4.prototype={
C(d){var w=new C.dxV(this)
return A.B(A.a([w.$3(D.wV,"Male",B.Qv),B.aa,w.$3(D.oB,"Female",B.Qg),B.aa,w.$3(D.zf,"Other",B.nO)],x.p),B.m,null,B.e,B.j,0,null,null)}}
C.aE9.prototype={
C(d){var w=this,v=null,u=w.c,t=u.a,s=t?B.jQ:B.jS,r=A.p(14),q=A.M(t?B.eq:B.bO,B.r,1),p=A.c(w.d,v,v,v,v,v,v,A.n(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,13,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),o=x.p
return A.r(v,A.B(A.a([A.E(A.x(A.a([p,A.c(w.e,v,v,v,v,v,v,A.n(v,v,t?B.bs:B.br,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.B,v,B.e,B.j,0,B.p),1),new C.aKn(u,B.xb,w.f,v),B.b9,new C.aKn(u,B.i2,w.r,v)],o),B.m,v,B.e,B.j,0,v,v),B.f,v,v,new A.q(s,v,q,r,v,v,B.o),v,v,v,v,B.ek,v,v,v)}}
C.aKn.prototype={
C(d){var w,v,u,t,s=this,r=null,q=s.e,p=q!=null
if(p)w=B.bW.j(0.12)
else w=s.c.a?B.ei:B.c
v=A.p(10)
u=A.p(10)
if(p)t=B.bW
else t=(s.c.a?B.bs:B.br).j(0.4)
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,new A.a6(36,36,A.W(s.d,t,r,r,r,20),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,w,0,r,r,r,r,r,B.aj)}}
C.aeU.prototype={
bV5(d){switch(d.a){case 0:return B.bW
case 1:return B.bG
case 2:return B.cG}},
bV6(d){switch(d.a){case 0:return"Male"
case 1:return"Female"
case 2:return"Not specified"}},
b_v(d){var w,v,u,t
if(d==null||d.length===0)return"\u2014"
for(w=this.d.f,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===d)return t.b}return"\u2014"},
Bp(d,e,f){var w,v,u,t,s,r,q,p=null,o=B.a.i(e)
if(o.length===0)o="\u2014"
w=this.e.a
v=w?B.ei:B.c
u=A.p(12)
t=A.M((w?B.eq:B.bO).j(0.85),B.r,1)
s=x.p
r=A.a([],s)
B.d.u(r,A.a([A.W(f,B.bW,p,p,p,18),B.ar],s))
q=A.c(d.toUpperCase(),p,p,p,p,p,p,A.n(p,p,w?B.bs:B.br,p,p,p,p,p,p,p,p,9,p,p,B.F,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
r.push(A.E(A.x(A.a([q,B.at,A.c(o,p,p,p,p,p,p,A.n(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,14,p,p,B.P,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.B,p,B.e,B.j,0,B.p),1))
return A.r(p,A.B(r,B.B,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(v,p,t,u,p,p,B.o),p,p,p,B.cx,B.CE,p,p,1/0)},
afX(d,e){var w=null,v=this.e.a,u=A.c(d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.jQ:B.jS,s=A.p(16),r=A.M(v?B.eq:B.bO,B.r,1)
return A.x(A.a([new A.C(B.a1S,u,w),A.r(w,A.x(e,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(t,w,r,s,w,w,B.o),w,w,w,w,B.bX,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)},
C(d){var w,v,u,t=this,s=null,r=t.d,q=t.c,p=C.hJN(r,q),o=q.c,n=t.bV5(o),m=A.bFP(q.f),l=t.e.a,k=l?B.ei:B.c,j=A.p(22),i=q.b,h=A.c(i,s,s,s,s,s,s,A.n(s,s,l?B.aQ:B.aD,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
r=r.y===D.kT?"Shared family tree \xb7 view only":"Member profile"
r=A.c(r,s,s,s,s,s,s,A.n(s,s,l?B.bs:B.br,s,s,s,s,s,s,s,s,12,s,s,B.a6,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
w=A.M(n,B.r,3)
v=A.a([new A.ad(0,B.I,n.j(0.25),B.J,12)],x.V)
u=n.j(0.12)
l=A.at(A.r(s,A.hC(u,m,m==null?A.W(B.pE,n,s,s,s,48):s,s,52),B.f,s,s,new A.q(s,s,w,s,v,s,B.a7),s,s,s,s,B.eC,s,s,s),s,s,s)
w=n.j(0.14)
v=A.p(20)
u=A.M(n.j(0.45),B.r,1)
v=A.at(A.r(s,A.c(t.bV6(o),s,s,s,s,s,s,A.n(s,s,n,s,s,s,s,s,s,s,s,12,s,s,B.F,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.q(w,s,u,v,s,s,B.o),s,s,s,s,B.mf,s,s,s),s,s,s)
u=x.p
i=A.a([t.Bp("Full name",i,B.nK)],u)
if(p>0)i.push(t.Bp("Child order","#"+p,B.Qm))
r=A.a([h,B.at,r,B.aO,l,B.Y,v,B.bI,t.afX("Identity",i),B.ad,t.afX("Life details",A.a([t.Bp("Birth date",q.w,D.aqs),t.Bp("Birth place",q.x,B.a3n),t.Bp("Date of death",q.y,D.asN),t.Bp("Occupation",q.z,Ad.QO)],u)),B.ad,t.afX("Family links",A.a([t.Bp("1. Parent",t.b_v(q.d),B.HK),t.Bp("2. Spouse",t.b_v(q.e),B.I_)],u))],u)
q=q.r
if(B.a.i(q).length!==0)B.d.u(r,A.a([B.ad,t.afX("Notes",A.a([t.Bp("Notes",q,B.lm)],u))],u))
r.push(B.bI)
r.push(A.bS(B.LG,s,new C.dy4(d),A.br(B.b3,s,s,s,s,s,B.cB,s,new A.bc(A.p(14),B.a1),s,s,s)))
return A.eW(s,k,new A.cV(B.lY,A.cf(A.x(r,B.al,s,B.e,B.O,0,B.p),B.t,s,B.y,s,s,B.z5,s,s,B.ah),s),s,s,s,B.Hj,s,B.dh,s,new A.bc(j,B.a1),s)}}
C.GK.prototype={
C(d){var w,v=this,u=null,t=v.r
if(t==null)t=v.f.a?B.bs:B.br
w=t.j(v.f.a?0.14:0.08)
return new A.C(B.qT,A.fP(A.aI(!1,B.a4,!0,A.p(8),A.aM(!1,A.p(8),!0,new A.a6(30,30,A.W(v.d,t,u,u,u,16),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,v.e,u,u,u,u,u,u,u),B.f,w,0,u,u,u,u,u,B.aj),u,v.c,u,u,u),u)}}
C.arK.prototype={
fz(){var w,v,u=this,t=x.N,s=A.S(t,x.z)
s.n(0,"marker","ngmyFamilyTreeSync")
s.n(0,"version",1)
s.n(0,"code",u.a)
s.n(0,"ownerEmail",u.b)
s.n(0,"exportedAt",u.d.ac().al())
w=u.c
v=A.U(w).k("O<1,a7<m,@>>")
w=A.A(new A.O(w,new C.cgq(),v),v.k("ak.E"))
s.n(0,"trees",w)
w=u.e
if(w.a!==0)s.n(0,"familyBooks",w.j5(w,new C.cgr(),t,x.fO))
return s}}
C.arL.prototype={
S(){return new C.aFG(A.a([],x.bF))},
gd4(){return this.c}}
C.aFG.prototype={
a1(){this.a3()
this.KT()},
KT(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$KT=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.cgu(t.a.c),$async$KT)
case 3:r=e
w=4
return A.b(C.Bt(t.a.c),$async$KT)
case 4:q=e
p=t.a
if(!p.r)s=p.e||J.uN(q,new C.e2p(t))
else s=!1
if(t.c==null){w=1
break}t.l(new C.e2q(t,r,s))
case 1:return A.h(u,v)}})
return A.i($async$KT,v)},
zH(d){var w=null,v=this.c
if(v==null)return
v.L(x.q).f.T(A.b6(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
LI(d,e){return this.cK7(d,e)},
cK7(d,e){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this
var $async$LI=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.r){w=1
break}q.l(new C.e2u(q,e))
t=3
w=6
return A.b(d.$0(),$async$LI)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null){q.l(new C.e2v(q))
$.eJ.mU()}w=r.pop()
break
case 5:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$LI,v)},
YW(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$YW=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.r8(r,s.c,s.e),$async$YW)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LI(new C.e2m(t),"Preparing download\u2026"),$async$YW)
case 4:case 1:return A.h(u,v)}})
return A.i($async$YW,v)},
YZ(d){return this.bT2(d)},
bT2(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$YZ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.r8(r,s.c,s.e),$async$YZ)
case 3:if(!f||t.c==null){w=1
break}w=4
return A.b(t.LI(new C.e2n(t,d),"Preparing file\u2026"),$async$YZ)
case 4:case 1:return A.h(u,v)}})
return A.i($async$YZ,v)},
ahY(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m
var $async$ahY=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.zK.co().Vy(B.a6X,B.wW,!0),$async$ahY)
case 7:r=e
o=r
q=o==null?null:J.eD(o.a)
if(q==null){u=null
w=1
break}if(q.c!=null){o=q.c
o.toString
o=!B.aH.gar(o)}else o=!1
if(o){o=q.c
o.toString
o=A.ka(o,0,null)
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
case 6:u=A.Me()
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ahY,v)},
ZA(d){return this.c2n(d)},
c2n(d){var w=0,v=A.j(x.H),u=this
var $async$ZA=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.LI(new C.e2o(u,d),"Restoring family trees\u2026"),$async$ZA)
case 2:return A.h(null,v)}})
return A.i($async$ZA,v)},
Zz(){var w=0,v=A.j(x.H),u,t=this,s
var $async$Zz=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ahY(),$async$Zz)
case 3:s=e
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(t.ZA(s),$async$Zz)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Zz,v)},
a3Q(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3Q=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.r8(r,s.c,s.e),$async$a3Q)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.LI(new C.e2t(t),"Creating QR code\u2026"),$async$a3Q)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a3Q,v)},
a3p(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3p=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!A.Hv()){t.zH("Use a phone camera to scan, or upload the backup file on desktop.")
w=1
break}s=t.c
s.toString
w=3
return A.b(A.a8(s,!1).cf(A.ek(new C.e2r(),!0,null,x.N)),$async$a3p)
case 3:r=e
w=r!=null&&B.a.i(r).length!==0?4:5
break
case 4:w=6
return A.b(t.ZA(r),$async$a3p)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$a3p,v)},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===B.H,n=o?B.C4:B.j_,m=o?D.alp:B.aQ,l=o?B.aM:B.bO,k=o?B.aQ:B.aD,j=new C.djz(n,m,l,k,o?B.bQ:B.br)
l=A.aK(p,p,p,p,A.W(B.eS,k,p,p,p,20),p,p,p,new C.e2x(d),p,p,p,p,p,p)
w=q.a.r?"Restore family tree":"Family tree sync"
w=A.fe(p,p,p,!0,!0,n,p,1,!0,p,0,!1,p,!1,p,p,l,p,!0,0,p,p,p,p,A.c(w,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,17,p,p,B.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
l=q.a
v=l.r
l=l.e
u=x.p
t=A.a([],u)
if(q.e){s=q.a.e?"Scannable backup":"2 scans max"
B.d.u(t,A.a([A.E(C.dj7(!0,B.jA,B.aI,B.aI,q.r?p:q.gcAy(),j,s,"Show restore QR"),1),B.ar],u))}s=q.e
r=q.r?p:q.gcwG()
t.push(A.E(C.dj7(!s,B.jB,B.b2,B.bj,r,j,"From another phone","Scan QR to restore"),1))
t=A.B(t,B.m,p,B.e,B.j,0,p,p)
r=A.a([],u)
if(q.e)B.d.u(r,A.a([A.E(C.dj7(!1,B.hz,B.b3,B.bW,q.r?p:q.gbSX(),j,"Photos & books included","Download all trees"),1),B.ar],u))
s=q.a.r?"Restore shared file":"From saved file"
r.push(A.E(C.dj7(!1,S.zP,B.av,B.aW,q.r?p:q.gc2k(),j,s,"Upload backup file"),1))
l=A.a([new C.bhi(v,l,p),B.lR,new C.ae6(j,"QR restore",p),B.Y,t,B.dr,new C.ae6(j,"Backup files",p),B.Y,A.B(r,B.m,p,B.e,B.j,0,p,p)],u)
if(q.e&&J.aa(q.d)>1&&q.a.f==null){v=A.a([B.lR,new C.ae6(j,"One tree",p),B.Y],u)
B.d.u(v,J.b9(q.d,new C.e2y(q,j),x.l))
B.d.u(l,v)}l=A.a([A.cj(l,p,p,AC.aoc,p,p,B.ah,!1)],u)
if(q.r){v=A.p(18)
t=A.M(B.b3.j(0.35),B.r,1)
s=A.a([new A.ad(0,B.I,B.w.j(o?0.3:0.1),B.e_,20)],x.V)
r=q.f
if(r==null)r="Working\u2026"
l.push(A.ao(24,A.bo(!0,A.r(p,A.B(A.a([D.fy_,B.bc,A.E(A.c(r,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,13,p,p,B.P,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),1)],u),B.m,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(m,p,t,v,s,p,B.o),p,p,p,p,X.Hn,p,p,p),!0,!1,B.ae,!0,!1),p,p,20,20,p,p))}return A.cc(w,n,new A.an(B.a0,p,B.ac,B.t,l,p),p,!1,!1,p,p)}}
C.djz.prototype={}
C.bhi.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w="Upload a file or scan a QR from someone who shared their tree. View only until you create your own tree."
else w=this.e?"Photos and family books stay on this device. Admin skips cloud codes.":"Full trees stay local. QR works 2 times \u2014 names & dates sync to cloud only."
v=A.p(24)
u=A.a([new A.ad(0,B.I,B.b3.j(0.32),B.kB,28)],x.V)
t=A.ao(p,A.W(B.va,B.c.j(0.07),p,p,p,110),p,p,p,-20,-10,p)
s=B.c.j(0.16)
r=A.p(18)
q=x.p
return A.r(p,new A.an(B.a0,p,B.ac,B.t,A.a([t,new A.C(B.ag,A.B(A.a([A.r(p,D.c4o,B.f,p,p,new A.q(s,p,A.M(B.c.j(0.35),B.r,1.5),r,p,p,B.o),p,56,p,p,p,p,p,56),Z.vN,A.E(A.x(A.a([D.h_9,B.Q,A.c(w,p,p,p,p,p,p,A.n(p,p,B.c.j(0.9),p,p,p,p,p,p,p,p,13,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],q),B.B,p,B.e,B.j,0,B.p),1)],q),B.B,p,B.e,B.j,0,p,p),p)],q),p),B.f,p,p,new A.q(p,p,p,v,u,D.cc0,B.o),p,p,p,p,p,p,p,p)}}
C.ae6.prototype={
C(d){var w=null
return A.B(A.a([A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3),B.aa,A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,this.c.e,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)}}
C.bhg.prototype={
C(d){var w,v,u,t,s,r=this,q=null,p=r.x,o=A.p(18),n=A.p(18),m=r.c,l=r.y,k=l?B.aI.j(0.4):m.c
k=A.M(k,B.r,l?1.5:1)
l=l?A.a([new A.ad(0,B.I,B.aI.j(0.1),B.cZ,12)],x.V):q
w=p==null?0.45:1
v=r.w.j(0.14)
u=A.p(12)
t=r.r
s=A.M(t.j(0.35),B.r,1)
return A.aI(!1,B.a4,!0,q,A.aM(!1,o,!0,A.eM(A.d1(new A.C(E.a1q,A.x(A.a([A.r(q,A.W(r.d,t,q,q,q,22),B.f,q,q,new A.q(v,q,s,u,q,q,B.o),q,q,q,q,B.uR,q,q,q),B.ad,A.c(r.e,q,q,q,q,q,q,A.n(q,q,m.d,q,q,q,q,q,q,q,q,13,q,q,B.u,q,1.2,!0,q,q,q,q,q,q,q,q),q,q,q),B.bD,A.c(r.f,q,q,q,q,q,q,A.n(q,q,m.e,q,q,q,q,q,q,q,q,11,q,q,B.cE,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],x.p),B.B,q,B.e,B.j,0,B.p),q),w),q,new A.q(m.b,q,k,n,l,q,B.o),q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,p,q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)}}
C.bhl.prototype={
C(d){var w=this,v=null,u=A.p(18),t=A.p(18),s=w.c,r=A.M(s.c,B.r,1),q=B.b3.j(0.14),p=A.p(12),o=s.e,n=x.p
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.eM(new A.C(B.fm,A.B(A.a([A.r(v,D.c3z,B.f,v,v,new A.q(q,v,A.M(B.b3.j(0.35),B.r,1),p,v,v,B.o),v,v,v,v,B.uR,v,v,v),B.bc,A.E(A.x(A.a([A.c(w.d,v,v,v,v,v,v,A.n(v,v,s.d,v,v,v,v,v,v,v,v,v,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(""+w.e+" members",v,v,v,v,v,v,A.n(v,v,o,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],n),B.B,v,B.e,B.j,0,B.p),1),A.W(B.hz,o,v,v,v,20)],n),B.m,v,B.e,B.j,0,v,v),v),v,new A.q(s.b,v,r,t,v,v,B.o),v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v),B.f,B.L,0,v,v,v,v,v,B.aj)}}
C.a15.prototype={
S(){return new C.aFF()},
gd4(){return this.c}}
C.aFF.prototype={
a1(){this.a3()
this.aaW()},
aaW(){var w=0,v=A.j(x.H),u=this,t
var $async$aaW=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(T.b4j(u.a.c,B.EB),$async$aaW)
case 2:t=e
if(u.c!=null)u.l(new C.e2h(u,t))
return A.h(null,v)}})
return A.i($async$aaW,v)},
ajl(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$ajl=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}q.l(new C.e2i(q))
t=4
p=T.hui(q.a.d,B.EB)
if(p==null){n=A.bd("Could not read this QR code.")
throw A.V(n)}n=q.a
m=n.c
l=n.d
w=7
return A.b(T.atS(n.e,m,l,B.EB,p,n.f),$async$ajl)
case 7:if(q.c==null){r=[1]
w=5
break}q.l(new C.e2j(q))
q.c.L(x.q).f.T(D.fBz)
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
if(q.c!=null)q.l(new C.e2k(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ajl,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=p?B.wA:B.uv,n=p?B.BY:B.c,m=r.a.f,l=m>=999?"Unlimited (admin)":""+m+" scans left"
m=A.fe(q,q,q,!0,!0,o,q,1,!0,q,0,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,D.hf5,q,q,q,1,q,!0)
w=A.p(24)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.r0(q,q,!1,r.a.d,q,!0,!0,q,!1,B.c)
t=A.c(l,q,q,q,q,q,q,A.n(q,q,B.b3,q,q,q,q,q,q,q,q,q,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=x.p
w=A.E(A.r(q,A.x(A.a([B.Q,u,B.bI,t,B.Q,A.c("Scan on another phone to restore photos, family book, and all tree details. Works only 2 times total.",q,q,q,q,q,q,A.n(q,q,p?B.aR:B.ao,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s),B.m,q,B.bb,B.j,0,B.p),B.f,q,q,new A.q(n,q,v,w,q,q,B.o),q,q,q,q,B.ag,q,q,1/0),1)
v=r.a.e
v=A.c("Code: "+v,q,q,q,q,q,q,A.n(q,q,p?B.af:B.bx,q,q,q,q,q,q,q,q,q,q,q,B.P,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
u=r.d
t=u||r.e===!0?q:r.gcwn()
if(u)u=B.W5
else u=A.W(r.e===!0?B.fW:Ai.a3f,q,q,q,q,q)
w=A.a([w,B.ad,v,B.ad,new A.a6(1/0,q,A.eh(u,q,A.c(r.e===!0?"Saved in QR Generator":"Save to QR Generator",q,q,q,q,q,q,B.cl,q,q,q),t,A.dq(q,q,q,q,q,q,q,q,q,B.b3,q,B.iV,q,q,q,new A.ay(B.b3.j(0.55),1,B.r,-1),q,q,q,q)),q)],s)
if(r.e===!0)w.push(new A.C(B.hg,A.c("Labeled \u201cNGMY Family Tree\u201d in Hub \u2192 QR Code Generator \u2192 Saved. Delete it there to save a new one.",q,q,q,q,q,q,A.n(q,q,p?B.aF:B.ao,q,q,q,q,q,q,q,q,11,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),B.K,q,q),q))
w.push(B.Y)
w.push(new A.a6(1/0,q,A.bS(Ao.Fd,q,new C.e2l(d),A.br(B.b3,q,q,q,q,B.iV,q,q,q,q,q,q)),q))
return A.cc(m,o,new A.C(B.ag,A.x(w,B.m,q,B.e,B.j,0,B.p),q),q,!1,!1,q,q)}}
C.a16.prototype={
S(){return new C.bmx(A.Ci(B.Cr,B.pf,B.xs))}}
C.bmx.prototype={
t(){this.d.t()
this.a4()},
C(d){var w=null
return A.cc(A.fe(w,w,w,!0,!0,B.w,w,1,!0,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.h79,w,w,w,1,w,!0),B.w,A.Ch(this.d,B.c1,new C.e2z(this,d)),w,!1,!1,w,w)}}
C.b0o.prototype={
C(d){var w=null
return A.c(this.c,w,w,w,w,w,w,A.n(w,w,w,w,w,w,w,w,"Noto Color Emoji",B.T8,w,this.d,w,w,w,w,1,!0,w,w,w,w,w,w,w,w),w,w,w)}}
C.mi.prototype={}
C.a7X.prototype={
S(){return new C.bmb(null,null)}}
C.bmb.prototype={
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
this.bzl()},
C(d){var w,v,u=this,t=B.d.dw(D.a7e,new C.dOL(u),new C.dOM())
u.a.toString
w=u.d
w===$&&A.d()
v=u.e
v===$&&A.d()
return A.cDS(A.c9(new A.hQ(A.a([w,v],x.dS)),new C.dON(u,t),null),!0)}}
C.bma.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this
switch(p.b){case"construction":p.b4c(d,e)
break
case"house":p.mA(d,e,D.dlA)
w=p.c
v=0.5+0.5*Math.sin(w*3.141592653589793*2)
u=e.gdi()
$.T()
t=A.L()
t.r=B.c.j(0.18+v*0.12).gp(0)
d.O(new A.k(e.a*0.5,e.b*0.38),u*(0.22+v*0.06),t)
p.mF(d,e,B.c.j(0.4),-w*3.141592653589793*2,20)
p.Cc(d,e,12)
p.zf(d,e,B.lb,5,14)
break
case"grocery":p.cll(d,e)
break
case"calculator":p.cl2(d,e)
break
case"lumber":p.clt(d,e)
break
case"kitchen":p.clo(d,e)
break
case"landscape":p.mA(d,e,D.dmb)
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
p.zf(d,e,B.iw,4,18)
break
case"plumbing":p.clD(d,e)
break
case"electrical":p.mA(d,e,D.dyL)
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
case"store":p.clN(d,e)
break
case"paint_remodel":p.cly(d,e)
break
case"roofing":p.clF(d,e)
break
case"warehouse":p.clU(d,e)
break
case"vehicles":p.clS(d,e)
break
case"farm":p.clf(d,e)
break
case"restaurant":p.clE(d,e)
break
case"tools":p.clQ(d,e)
break
case"wallet":p.clT(d,e)
break
case"concrete":p.cl8(d,e)
break
case"blueprint":p.cl0(d,e)
break
default:p.b4c(d,e)}},
mA(d,e,f){var w,v=new A.a1(0,0,0+e.a,0+e.b)
$.T()
w=A.L()
w.san(new A.ab(B.aC,B.aG,B.x,f,null,null).aC(0,v))
d.aG(v,w)},
mF(d,e,f,g,h){var w,v,u,t=new A.k(e.a/2,e.b/2),s=e.gdi()/2-h
$.T()
w=A.L()
w.b=B.ab
w.c=2.4
w.r=f.gp(0)
for(v=0;v<24;++v){u=v/24*3.141592653589793*2+g
d.cT(A.c0(t,s),u,u+0.1439896632895322-u,!1,w)}},
zf(d,e,f,g,h){var w,v,u,t,s,r,q=e.a/2,p=e.b/2,o=e.gdi()/2-h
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
b4c(d,e){var w,v=this
v.mA(d,e,D.dwW)
w=v.c
v.mF(d,e,B.c.j(0.55),w*3.141592653589793*2,12)
v.mF(d,e,B.bN.j(0.45),-w*3.141592653589793*1.4,22)
v.bQV(d,e,B.ia,w)
v.zf(d,e,B.c.j(0.7),6,8)},
bQV(d,e,f,g){var w,v,u,t,s,r
$.T()
w=A.L()
w.r=f.j(0.35).gp(0)
for(v=e.b,u=g*3.141592653589793*2,t=16+(e.a-32),s=0;s<3;++s){r=v*(0.25+s*0.22)+Math.sin(u+s)*4
d.aG(new A.a1(16,r,t,r+3),w)}},
cll(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.cxQ)
for(w=l.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<6;++t){s=w+t*1.1
r=B.n.F(t,3)
q=Math.sin(s)
p=B.n.aq(t,3)
o=Math.cos(s*0.8)
n=B.n.F(t,2)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.djy[B.n.F(t,4)].j(0.85).gp(0)
d.O(new A.k(v*(0.15+r*0.28)+q*8,u*(0.18+p*0.55)+o*10),7+n*2,m)}l.mF(d,e,B.c.j(0.35),w,16)
l.zf(d,e,B.iw,5,12)},
cl2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
i.mA(d,e,D.cxY)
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
r=D.do8[o]
q=B.c.j(0.35+0.25*Math.sin(n))
m=B.n.F(o,2)
p.sb7(0,new A.f_(r,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,q,h,h,h,h,14+m*4,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.08+B.n.F(o,3)*0.3)+Math.sin(n)*6,s*(0.12+B.n.aq(o,3)*0.62)+Math.cos(n)*5))}for(v=i.d,r=v*3.141592653589793,q=r*2,o=0;o<6;++o){n=q+o*0.85
m=D.cy0[o]
l=B.kJ.j(0.28+0.3*Math.sin(n))
k=B.n.F(o,2)
p.sb7(0,new A.f_(m,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,l,h,h,h,h,12+k*3,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.55+B.n.F(o,3)*0.12)+Math.cos(n)*7,s*(0.08+B.n.aq(o,3)*0.38)+Math.sin(n)*6))}i.mF(d,e,B.c.j(0.35),w*1.5,14)
i.mF(d,e,B.eZ.j(0.55),-v*3.141592653589793*2,8)
i.mF(d,e,B.ol.j(0.4),r*2.8,22)
i.zf(d,e,B.po,8,10)
i.Cc(d,e,14)
for(w=v*0.35,t-=12,o=0;o<4;++o){j=s*B.h.F(w+o*0.22,0.9)
$.T()
v=new A.ar(B.U,B.T,B.W,B.X,B.V)
v.r=B.c.j(0.08+0.06*Math.sin(q+o)).gp(0)
v.c=1.2
d.ag(new A.k(12,j),new A.k(t,j),v)}},
clt(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,O.aCn)
for(w=o.c*3.141592653589793*2,v=e.b*0.14,u=20+(e.a-40),t=0;t<5;++t){s=Math.sin(w+t*0.7)
r=v+t*v
q=A.bv(new A.a1(20,r,u,r+10),B.h7)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=A.ap(B.h0,B.nl,(s+1)/2).gp(0)
d.ap(q,p)}o.mF(d,e,B.h0.j(0.35),w,15)
o.Cc(d,e,8)},
clo(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mA(d,e,D.dk6)
for(w=l.c,v=w*3.141592653589793*2,u=e.a,t=e.b,s=0;s<8;++s){r=v+s*0.75
q=(Math.sin(r)+1)/2
p=B.h.F(s*0.11,0.85)
o=Math.sin(r*1.3)
n=B.h.F(s*0.13,0.7)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.25+q*0.55).gp(0)
d.O(new A.k(u*(0.1+p)+o*12,t*(0.15+n)),2+q*3,m)}l.mF(d,e,B.bN.j(0.4),-w*3.141592653589793*2.2,11)
l.zf(d,e,B.qr,4,14)},
clD(d,e){var w,v,u,t,s,r,q,p,o,n=this
n.mA(d,e,D.d6W)
for(w=e.a,v=Math.abs(w),u=e.b,t=Math.abs(u),s=n.c*0.08,w/=2,u*=0.55,r=0;r<3;++r){q=Math.min(v,t)
p=B.h.F(s,0.12)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=2
o.r=B.c.j(0.45-r*0.12).gp(0)
d.O(new A.k(w,u),q*(0.12+r*0.14+p),o)}n.zf(d,e,B.uy,6,12)
n.mF(d,e,B.c.j(0.3),-n.d*3.141592653589793*2,18)},
clN(d,e){var w,v,u,t,s,r,q,p=this
p.mA(d,e,D.cLU)
for(w=p.c*3.141592653589793*2,v=e.a-28,u=v/4-4,t=0;t<4;++t){s=Math.sin(w+t*1.5)
r=14+t*v/4
r=A.bv(new A.a1(r,14,r+u,22),B.ka)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.fK,B.bN,(s+1)/2).gp(0)
d.ap(r,q)}p.mF(d,e,B.c.j(0.3),w,16)
p.Cc(d,e,8)
p.zf(d,e,B.yC,5,13)},
cly(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.ddV)
for(w=this.c,v=e.a,u=e.b,t=0;t<4;++t){s=B.h.F(w+t*0.2,1)
r=v*(0.18+t*0.18)
q=u*(0.15+s*0.55)
q=A.bv(new A.a1(r,q,r+8,q+(18+s*22)),B.ip)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=[B.iu,B.dM,B.bN,B.em][t].j(0.85).gp(0)
d.ap(q,r)}this.mF(d,e,B.c.j(0.45),w*3.141592653589793*2.5,13)},
clF(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.daX)
for(w=e.b,v=this.c*0.35,u=e.a,t=0;t<8;++t){s=w*(0.12+B.h.F(v+t*0.12,0.75))
r=B.n.F(t,4)*0.22
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.25).gp(0)
q.c=1.5
d.ag(new A.k(u*(0.1+r),s),new A.k(u*(0.18+r),s+10),q)}this.zf(d,e,B.cI,7,11)},
clU(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.cOL)
for(w=this.c,v=w*3.141592653589793*2,u=e.b*0.55,t=e.a-44,s=0;s<4;++s){r=v+s
q=22+s*16
p=u-s*14+Math.sin(r)*4
p=A.bv(new A.a1(q,p,q+(t-s*8),p+16),B.h7)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.cI,B.aQ,(Math.sin(r)+1)/2).gp(0)
d.ap(p,q)}this.mF(d,e,B.c.j(0.35),-w*3.141592653589793*1.8,15)},
clS(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dDt)
for(w=e.a,v=this.c*0.45,u=e.b,t=0;t<5;++t){s=w*(B.h.F(v+t*0.18,1.1)-0.05)
r=u*(0.62+B.n.F(t,2)*0.08)
r=A.bv(new A.a1(s,r,s+28,r+8),B.h7)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.35+t*0.08).gp(0)
d.ap(r,q)}this.Cc(d,e,6)},
clf(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.diu)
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
clE(d,e){var w,v,u,t,s,r,q=this
q.mA(d,e,D.dlo)
for(w=q.c*3.141592653589793*2,v=e.a,u=e.b*0.42,t=0;t<4;++t){s=A.bX(new A.k(v*(0.28+t*0.16),u+Math.sin(w+t*0.9)*8),18,10)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.22).gp(0)
d.c3(s,r)}q.zf(d,e,B.qr,5,16)
q.Cc(d,e,7)},
clQ(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dAB)
w=o.c
v=w*3.141592653589793
o.mF(d,e,B.nl.j(0.55),v*3,10)
o.mF(d,e,B.c.j(0.25),-w*3.141592653589793*2,24)
for(w=v*2,v=e.a/2,u=e.b/2,t=0;t<3;++t){s=w+t*2.1
r=Math.cos(s)
q=Math.sin(s)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.nl.j(0.8).gp(0)
d.O(new A.k(v+r*34,u+q*22),4,p)}},
clT(d,e){var w,v,u,t,s,r,q,p,o=this
o.mA(d,e,D.dEh)
for(w=o.c*3.141592653589793,v=w*2,u=e.a,t=e.b,s=0;s<5;++s){r=(Math.sin(v+s*1.2)+1)/2
q=u*(0.2+s*0.03)
p=t*(0.28+r*0.08)
p=A.bv(new A.a1(q,p,q+36,p+22),B.ka)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.iw,B.os,r).gp(0)
d.ap(p,q)}o.Cc(d,e,9)
o.mF(d,e,B.c.j(0.4),w*2.2,12)},
cl8(d,e){var w,v,u,t,s,r,q,p
this.mA(d,e,D.drj)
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
p.r=B.bO.j(0.85).gp(0)
d.O(new A.k(v+t*34,u+s*34),3,p)}},
cl0(d,e){var w,v,u,t,s,r,q
this.mA(d,e,D.dmz)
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
C.auC.prototype={
a0Z(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a0Z=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.aSz(),$async$a0Z)
case 3:r=e
if(r==null){w=1
break}s=t.c
w=s!=null&&s!==r?4:5
break
case 4:w=6
return A.b(C.aa4(s),$async$a0Z)
case 6:case 5:t.d.$1(r)
case 1:return A.h(u,v)}})
return A.i($async$a0Z,v)},
ahZ(d){return this.coa(d)},
coa(d){var w=0,v=A.j(x.H),u=this,t
var $async$ahZ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.iwO(d),$async$ahZ)
case 2:t=f
if(t!=null)u.d.$1(t)
return A.h(null,v)}})
return A.i($async$ahZ,v)},
C(d){var w,v,u=null,t=A.Q(d),s=this.c,r=s!=null&&B.a.i(s).length!==0
s=r?s:"ngmy:thumb:construction"
t=t.ax.a===B.H?B.jQ:B.jS
w=x.p
v=A.a([C.aSS(!0,B.ub,1/0,B.pH,u,s,1/0)],w)
if(!r)v.push(new A.bQ(new A.q(u,u,u,u,u,new A.ab(B.aZ,B.b1,B.x,A.a([B.L,B.w.j(0.35)],x.O),u,u),B.o),B.bl,new A.bJ(B.aZ,u,u,new A.C(B.ta,A.c("Pick a theme or your own photo",u,u,u,u,u,u,A.n(u,u,B.c.j(0.92),u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,B.aDm,u,u),u,u,u),u),u),u))
v.push(A.ao(8,A.B(A.a([A.E(A.dp(D.bY9,u,D.fWq,new C.cpH(this,d),A.br(B.b3,u,u,u,B.c,u,B.jt,u,u,u,u,B.cu)),1),B.aa,A.E(A.eh(D.c5B,u,D.ha8,this.gcf4(),A.dq(u,u,B.w.j(0.35),u,u,u,u,u,u,B.c,u,u,B.jt,u,u,D.b7K,u,u,u,B.cu)),1)],w),B.m,u,B.e,B.j,0,u,u),u,u,8,8,u,u))
return new A.h5(1.7777777777777777,A.aI(!1,B.a4,!0,B.ub,new A.an(B.a0,u,B.b_,B.t,v,u),B.ap,t,0,u,u,u,u,u,B.aj),u)}}
C.aNH.prototype={
aX(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.aVP.prototype={}
C.aVO.prototype={}
C.aTS.prototype={}
C.a_J.prototype={
S(){return new C.aAY()}}
C.aAY.prototype={
a1(){var w,v,u=this
u.a3()
u.a.toString
w=new A.bh("",B.b6,B.aN)
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(w,v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
Lv(){var w,v,u=this,t=u.d
t===$&&A.d()
w=B.a.i(t.a.a)
if(w.length===0){u.c.L(x.q).f.T(D.fC2)
return}t=u.c
t.toString
v=u.e
A.a8(t,!1).P(new C.aVP(w,v))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.Q(d).ax.a===B.H,l=m?B.ei:B.c,k=A.p(20),j=A.r(n,D.c5h,B.f,n,n,new A.q(B.b3.j(0.15),n,n,A.p(12),n,n,B.o),n,44,n,n,n,n,n,44),i=A.c("Create Project",n,n,n,n,n,n,A.n(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,18,n,n,B.u,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.E(A.x(A.a([i,B.bD,A.c("Add a thumbnail and budget items after creating.",n,n,n,n,n,n,A.n(n,n,m?B.bs:B.br,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.B,n,B.e,B.j,0,B.p),1)
j=A.B(A.a([j,B.bc,i,A.aK(n,n,n,n,A.W(B.cF,m?B.bs:B.br,n,n,n,n),n,n,n,new C.daH(d),n,n,n,n,n,n)],h),B.m,n,B.e,B.j,0,n,n)
i=A.c("Project thumbnail (16:9)",n,n,n,n,n,n,A.n(n,n,m?B.bs:B.br,n,n,n,n,n,n,n,n,12,n,n,B.P,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
w=A.c("Full animated preview \u2014 use Themes or Your photos below",n,n,n,n,n,n,A.n(n,n,m?B.bs:B.br,n,n,n,n,n,n,n,n,11,n,n,B.cE,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
v=C.huz(new C.daI(o),o.e)
u=o.d
u===$&&A.d()
t=A.n(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,n,n,n,B.a6,n,n,!0,n,n,n,n,n,n,n,n)
s=m?B.jQ:B.jS
r=A.p(12)
q=A.p(12)
p=m?B.eq:B.bO
t=A.aQ(n,B.M,!0,n,!0,B.t,n,A.aR(),u,n,n,n,n,n,2,A.bC(n,new A.b7(4,r,B.dB),n,n,n,n,n,n,!0,new A.b7(4,q,new A.ay(p,1,B.r,-1)),n,n,n,n,n,s,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Kitchen remodel, Wedding, etc.",n,n,n,n,n,n,n,n,"Project name",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.y,!0,n,!0,n,!1,n,B.am,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new C.daJ(o),n,!1,n,n,!1,n,!0,n,B.ag,n,n,n,n,n,n,n,n,n,n,n,t,!0,B.a8,n,A1.L8,n,n,n,n)
u=m?B.aQ:B.aD
m=m?B.eq:B.bO
return A.eW(n,l,new A.cV(B.lY,A.cf(A.x(A.a([j,B.aO,i,B.at,w,B.Q,v,B.aO,t,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.daK(d),A.dq(n,n,n,n,n,n,n,n,n,u,n,n,B.cB,n,new A.bc(A.p(12),B.a1),new A.ay(m,1,B.r,-1),n,n,n,n)),1),B.ar,A.E(A.bS(D.hap,n,o.ga49(),A.br(B.b3,n,n,n,B.c,n,B.cB,n,new A.bc(A.p(12),B.a1),n,n,n)),1)],h),B.m,n,B.e,B.j,0,n,n)],h),B.B,n,B.e,B.O,0,B.p),B.t,n,B.y,n,n,B.CO,n,n,B.ah),n),n,n,n,B.CP,n,B.dh,n,new A.bc(k,B.a1),n)}}
C.a_I.prototype={
S(){return new C.aAX()}}
C.aAX.prototype={
a1(){this.a3()
var w=$.aA()
this.d!==$&&A.aV()
this.d=new A.aw(B.az,w)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.aA()
w.V$=0
this.a4()},
Lv(){var w,v=this.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0){this.c.L(x.q).f.T(D.fzG)
return}v=this.c
v.toString
A.a8(v,!1).P(new C.aVO(w))},
C(d){var w,v,u,t,s,r,q=null,p=A.Q(d).ax.a===B.H,o=p?B.ei:B.c,n=A.p(20),m=A.r(q,D.c1O,B.f,q,q,new A.q(B.bW.j(0.15),q,q,A.p(12),q,q,B.o),q,44,q,q,q,q,q,44),l=A.c("Create Family Tree",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),k=x.p
l=A.E(A.x(A.a([l,B.bD,A.c("Build generations with photos, notes, and profiles.",q,q,q,q,q,q,A.n(q,q,p?B.bs:B.br,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],k),B.B,q,B.e,B.j,0,B.p),1)
m=A.B(A.a([m,B.bc,l,A.aK(q,q,q,q,A.W(B.cF,p?B.bs:B.br,q,q,q,q),q,q,q,new C.daD(d),q,q,q,q,q,q)],k),B.m,q,B.e,B.j,0,q,q)
l=B.b3.j(p?0.12:0.08)
w=A.p(12)
v=A.M(B.b3.j(0.25),B.r,1)
u=A.W(B.aqd,B.b3.j(0.9),q,q,q,18)
l=A.r(q,A.B(A.a([u,B.ar,A.E(A.c("Example: Historia ya M'Bembe",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,12,q,q,B.a6,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),1)],k),B.m,q,B.e,B.j,0,q,q),B.f,q,q,new A.q(l,q,v,w,q,q,B.o),q,q,q,q,B.bH,q,q,1/0)
w=this.d
w===$&&A.d()
v=A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,q,q,q,B.a6,q,q,!0,q,q,q,q,q,q,q,q)
u=p?B.jQ:B.jS
t=A.p(12)
s=A.p(12)
r=p?B.eq:B.bO
v=A.aQ(q,B.M,!0,q,!0,B.t,q,A.aR(),w,q,q,q,q,q,2,A.bC(q,new A.b7(4,t,B.dB),q,q,q,q,q,q,!0,new A.b7(4,s,new A.ay(r,1,B.r,-1)),q,q,q,q,q,u,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"Enter your family name or title",q,q,q,q,q,q,q,q,"Family tree name",!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.y,!0,q,!0,q,!1,q,B.am,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,q,q,new C.daE(this),q,!1,q,q,!1,q,!0,q,B.ag,q,q,q,q,q,q,q,q,q,q,q,v,!0,B.a8,q,B.l3,q,q,q,q)
w=p?B.aQ:B.aD
p=p?B.eq:B.bO
return A.eW(q,o,new A.cV(B.lY,A.cf(A.x(A.a([m,B.aO,l,B.ay,v,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.daF(d),A.dq(q,q,q,q,q,q,q,q,q,w,q,q,B.cB,q,new A.bc(A.p(12),B.a1),new A.ay(p,1,B.r,-1),q,q,q,q)),1),B.ar,A.E(A.bS(D.hhh,q,this.ga49(),A.br(B.bW,q,q,q,B.c,q,B.cB,q,new A.bc(A.p(12),B.a1),q,q,q)),1)],k),B.m,q,B.e,B.j,0,q,q)],k),B.B,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.CO,q,q,B.ah),q),q,q,q,B.CP,q,B.dh,q,new A.bc(n,B.a1),q)}}
C.a_8.prototype={
S(){return new C.azz()}}
C.azz.prototype={
a1(){var w,v=this
v.a3()
w=$.aA()
v.d!==$&&A.aV()
v.d=new A.aw(B.az,w)
v.e!==$&&A.aV()
v.e=new A.aw(new A.bh("1",B.b6,B.aN),w)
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
gKO(){var w,v=this.e
v===$&&A.d()
w=A.cK(B.a.i(v.a.a))
if(w==null||w<=0)return 1
return w},
gal_(){var w=this.f
w===$&&A.d()
w=A.cK(B.a.i(w.a.a))
return w==null?0:w},
gb6U(){var w,v=this.w
if(v==="other"){v=this.r
v===$&&A.d()
w=B.a.i(v.a.a)
return w.length===0?"units":w}return v},
aRj(d){var w,v=B.h.D(this.gKO()+d,0.25,999999),u=B.h.b8(v),t=this.e
t===$&&A.d()
if(v===u)u=B.n.v(B.h.M(v))
else{u=B.h.a7(v,2)
w=A.ag("\\.?0+$",!0,!1,!1,!1)
u=A.aF(u,w,"")}t.sb7(0,u)
this.l(new C.cHX())},
aAn(d,e,f,g){var w=null,v=g!=null?A.W(g,B.b3,w,w,w,20):w,u=d.a,t=u?B.jQ:B.jS,s=A.p(14),r=A.p(14)
u=u?B.eq:B.bO
return A.bC(w,new A.b7(4,s,B.dB),w,B.bH,w,w,w,w,!0,new A.b7(4,r,new A.ay(u,1,B.r,-1)),w,w,w,w,w,t,!0,w,w,w,w,new A.b7(4,A.p(14),B.afd),w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,e,!0,!0,!1,w,v,w,w,w,w,w,w,w,w,w,w,w,w)},
cf5(d,e,f){return this.aAn(d,e,f,null)},
Lv(){var w,v,u,t,s=this,r=s.d
r===$&&A.d()
w=B.a.i(r.a.a)
if(s.gal_()<=0){s.c.L(x.q).f.T(D.fDV)
return}r=s.c
r.toString
v=s.gKO()
u=s.gal_()
t=s.gb6U()
A.a8(r,!1).P(new C.aTS(w,v,u,t))},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.uk(n),l=n?B.ei:B.c,k=A.p(24),j=x.O,i=A.a([B.b3.j(0.22),B.bW.j(0.14)],j),h=A.p(14)
i=A.r(o,D.bW4,B.f,o,o,new A.q(o,o,A.M(B.b3.j(0.35),B.r,1),h,o,new A.ab(B.a5,B.a9,B.x,i,o,o),B.o),o,48,o,o,o,o,o,48)
h=A.c("Add Budget Item",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,19,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
w=x.p
h=A.E(A.x(A.a([h,B.bD,A.c("Amount required \xb7 name optional",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,12,o,o,B.cE,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1)
i=A.B(A.a([i,B.bc,h,A.aK(o,o,o,o,A.W(B.cF,n?B.bs:B.br,o,o,o,o),o,o,o,new C.cI2(d),o,o,o,o,o,o)],w),B.m,o,B.e,B.j,0,o,o)
h=p.d
h===$&&A.d()
v=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.a6,o,o,!0,o,o,o,o,o,o,o,o)
v=A.aQ(o,B.M,!0,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.aAn(m,"Item name (optional)","Lumber, paint, labor\u2026",B.Qt),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,A1.L8,o,o,o,o)
h=A.c("Units",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,12,o,o,B.F,o,o,!0,o,0.3,o,o,o,o,o,o),o,o,o)
u=n?B.jQ:B.jS
t=A.p(14)
s=A.M(n?B.eq:B.bO,B.r,1)
r=A.aK(o,o,o,o,A.W(B.xb,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cI3(p),o,o,o,o,o,B.cu)
q=p.e
q===$&&A.d()
q=A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),q,o,o,o,o,o,2,D.c72,B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cI4(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),!0,B.K,o,B.as,o,o,o,o)
u=A.r(o,A.B(A.a([r,new A.a6(52,o,q,o),A.aK(o,o,o,o,A.W(B.i2,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cI5(p),o,o,o,o,o,B.cu)],w),B.m,o,B.e,B.O,0,o,o),B.f,o,o,new A.q(u,o,s,t,o,o,B.o),o,o,o,o,o,o,o,o)
t=p.f
t===$&&A.d()
s=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o)
s=A.B(A.a([u,B.ar,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),t,o,o,o,o,o,2,p.aAn(m,"Amount","0.00",B.ku),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eK,o,o,o,1,o,o,!1,"\u2022",o,new C.cI6(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,s,!0,B.a8,o,B.as,o,o,o,o),1)],w),B.B,o,B.e,B.j,0,o,o)
t=x.gv
u=A.A(new A.O(D.deu,new C.cI7(p,m),t),t.k("ak.E"))
i=A.a([i,B.bI,v,B.ay,h,B.Q,s,B.ad,A.bY(B.bE,u,B.bp,o,6,6)],w)
if(p.w==="other"){h=p.r
h===$&&A.d()
v=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
B.d.u(i,A.a([B.Y,A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.cf5(m,"Custom unit","rolls, sheets, trips\u2026"),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cI8(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,B.l3,o,o,o,o)],w))}i.push(B.aO)
h=B.b3.j(n?0.18:0.1)
j=A.a([h,B.bW.j(n?0.12:0.06)],j)
h=A.p(16)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.c("Line total",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,11,o,o,B.P,o,o,!0,o,0.4,o,o,o,o,o,o),o,o,o)
t=p.gKO()===B.h.b8(p.gKO())?B.h.M(p.gKO()):p.gKO()
s=p.gb6U()
r=A.Bw(p.gal_())
i.push(A.r(o,A.B(A.a([A.E(A.x(A.a([u,B.at,A.c(A.v(t)+" "+s+" \xd7 "+r,o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,12,o,o,B.a6,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1),C.bGB(p.gKO()*p.gal_(),B.b5,!1,B.u)],w),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(o,o,v,h,o,new A.ab(B.a5,B.a9,B.x,j,o,o),B.o),o,o,o,o,B.jv,o,o,o))
i.push(B.bI)
j=A.p(14)
h=n?B.eq:B.bO
h=A.dq(o,o,o,o,o,o,o,o,o,o,o,o,B.cB,o,new A.bc(j,B.a1),new A.ay(h,1,B.r,-1),o,o,o,o)
i.push(A.B(A.a([A.E(A.ec(A.c("Cancel",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),new C.cI9(d),h),1),B.ar,A.E(A.dp(D.atS,o,D.hdh,p.ga49(),A.br(B.b3,o,o,0,B.c,o,B.cB,o,new A.bc(A.p(14),B.a1),o,o,o)),2)],w),B.m,o,B.e,B.j,0,o,o))
return A.eW(o,l,new A.cV(B.MG,A.cf(A.x(i,B.al,o,B.e,B.O,0,B.p),B.t,o,B.y,o,o,A4.uQ,o,o,B.ah),o),o,o,o,B.P5,o,B.dh,o,new A.bc(k,B.a1),o)}}
C.a2T.prototype={
S(){return new C.byY()}}
C.byY.prototype={
a1(){var w,v,u=this
u.a3()
w=u.a.e
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(new A.bh(w,B.b6,B.aN),v)},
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
r=r?B.jQ:B.jS
v=A.aQ(s,B.M,!0,s,!0,B.t,s,A.aR(),w,s,s,s,s,s,2,A.bC(s,new A.b7(4,A.p(12),B.dB),s,s,s,s,s,s,!0,s,s,s,s,s,s,r,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,u,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.y,!0,s,!0,s,!1,s,B.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,new C.fmO(t,d),s,!1,s,s,!1,s,!0,s,B.ag,s,s,s,s,s,s,s,s,s,s,s,v,!0,B.a8,s,B.as,s,s,s,s)
u=A.E(A.ec(B.dF,new C.fmP(d),s),1)
r=A.br(B.bW,s,s,s,s,s,s,s,s,s,s,s)
w=x.p
return A.eW(s,q,new A.C(B.CO,A.x(A.a([o,B.ay,v,B.aO,A.B(A.a([u,B.ar,A.E(A.bS(A.c(t.a.f,s,s,s,s,s,s,s,s,s,s),s,new C.fmQ(t,d),r),1)],w),B.m,s,B.e,B.j,0,s,s)],w),B.m,s,B.e,B.O,0,B.p),s),s,s,s,s,s,B.dh,s,new A.bc(p,B.a1),s)}}
C.ad7.prototype={
a8(){return"WorksheetFrameStyle."+this.b}}
C.Gy.prototype={
S(){return new C.byW(null,null)}}
C.byW.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,D.bD_,null,1,null,v)
w.dB(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBz()},
gbDb(){switch(this.a.r.a){case 1:return A.a([B.b3,B.bW,B.b5],x.O)
case 2:return A.a([B.bu,B.b3,B.b5],x.O)
case 3:return A.a([B.aI,B.ck,B.jR],x.O)
case 4:return A.a([B.fz,B.bW,B.fp],x.O)
case 0:return A.a([B.b3,B.bW,B.b5],x.O)}},
C(d){var w=A.Q(d),v=this.d
v===$&&A.d()
return new A.dS(A.c9(v,new C.fmM(this,new C.uk(w.ax.a===B.H)),null),null)}}
C.azs.prototype={
S(){return new C.byX(null,null)}}
C.byX.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,B.ox,null,1,null,v)
w.dB(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBA()},
C(d){var w=this.d
w===$&&A.d()
return A.c9(w,new C.fmN(this),null)}}
C.byV.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this,o=e.a
if(o<8||e.b<8)return
w=p.c
v=A.bv(new A.a1(1.5,1.5,1.5+(o-3),1.5+(e.b-3)),new A.aL(w,w))
u=new A.aG($.T().r,B.ai,null,null,A.a([],x.v))
u.E(new A.jm(v))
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
w=A.zG(u)
t=A.a([],x.U)
w=new A.uV(w,!1,t)
for(o=p.b,s=-o*0.85;w.A();){r=w.c
if(r===0||w.f)A.bf(A.jR(y.B));--r
q=new A.BU(w,r)
w.jX()
r=t[r].b
r===$&&A.d()
r=r.a.length()
p.aUX(d,q,r,o,0,0.2,4.2,0.92)
p.aUX(d,q,r,s,0.52,0.11,3.2,0.58)}},
aUX(d,e,f,g,h,i,j,k){var w,v,u,t=B.h.F(g+h,1)*f,s=A.hSo(e.a.a,e,t,t+f*i,!0),r=A.aia(s.gll().a.getBounds())
$.T()
w=A.L()
w.b=B.ab
w.c=j
w.d=B.bF
w.f=!0
v=this.f
u=k*this.e
w.san(new A.ab(B.a5,B.a9,B.x,A.a([v[0].j(0),v[0].j(u),v[1].j(u),v[0].j(0)],x.O),B.IX,null).aC(0,r))
d.ae(s,w)},
aH(d){return d.b!==this.b||d.d!==this.d}}
C.aPJ.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
C.aPK.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
C.uk.prototype={}
C.auB.prototype={
S(){return new C.aH8()},
ge4(){return this.c}}
C.aH8.prototype={
a1(){var w=this
w.a3()
w.d=w.a.d
w.aiO()},
t(){var w=this.a.c,v=this.d
v===$&&A.d()
C.Mo(w,v)
this.a4()},
aiO(){var w=0,v=A.j(x.H),u=this,t,s
var $async$aiO=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.bF5(t.c,t.d.a),$async$aiO)
case 2:s=e
if(s!=null&&u.c!=null)u.l(new C.eV6(u,s))
return A.h(null,v)}})
return A.i($async$aiO,v)},
Rx(){var w=0,v=A.j(x.H),u=this,t,s
var $async$Rx=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.l(new C.eUY(u))
t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.Mo(t,s),$async$Rx)
case 2:if(u.c!=null)u.l(new C.eUZ(u))
return A.h(null,v)}})
return A.i($async$Rx,v)},
S2(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$S2=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
p=A.Q(p)
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.eV4(t,new C.uk(p.ax.a===B.H)),s,null,!0,!0,x.T),$async$S2)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.d
p===$&&A.d()
q=p.c
w=q!=null&&q!==r?4:5
break
case 4:w=6
return A.b(C.aa4(q),$async$S2)
case 6:case 5:t.l(new C.eV5(t,r))
w=7
return A.b(t.Rx(),$async$S2)
case 7:case 1:return A.h(u,v)}})
return A.i($async$S2,v)},
X7(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$X7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(C.iwz(r),$async$X7)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.eUT(t,new C.rG(B.n.v(1000*Date.now()),s.a,s.b,s.c,s.d)))
w=4
return A.b(t.Rx(),$async$X7)
case 4:case 1:return A.h(u,v)}})
return A.i($async$X7,v)},
ck8(){var w,v,u=this,t=u.c
t.toString
w=u.a.c
v=u.d
v===$&&A.d()
C.hJJ(t,new C.eUX(u),w,v)},
acG(d){var w=null,v=B.c.j(d?0.85:0.55)
return A.r(w,w,B.f,w,w,new A.q(w,w,new A.bD(new A.ay(v,2.5,B.r,-1),B.a1,B.a1,new A.ay(B.c.j(d?0.85:0.55),2.5,B.r,-1)),D.b7z,w,w,B.o),w,22,w,w,w,w,w,22)},
abI(d){return this.bPa(d)},
bPa(d){var w=0,v=A.j(x.H),u=this
var $async$abI=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:u.l(new C.eUW(u,d))
w=2
return A.b(u.Rx(),$async$abI)
case 2:return A.h(null,v)}})
return A.i($async$abI,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.Q(a2).ax.a===B.H,e=f?B.c4:B.j_,d=A.p(8),a0=A.W(A_.a3_,f?B.bs:B.br,g,g,g,16),a1=x.p
a0=A.aM(!1,d,!0,new A.C(B.Ht,A.B(A.a([a0,B.b9,A.c("Back to Projects",g,g,g,g,g,g,A.n(g,g,f?B.bs:B.br,g,g,g,g,g,g,g,g,g,g,g,B.a6,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1),B.m,g,B.e,B.O,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.eV7(h,a2),g,g,g,g,g,g,g)
d=h.d
d===$&&A.d()
d=d.c
if(d!=null&&B.a.Z(d,"ngmy:thumb:"))d=new A.an(B.a0,g,B.b_,B.t,A.a([A.bB(A.p(22),C.aSS(!0,A.p(22),1/0,B.pH,g,d,1/0),B.ap),A.ao(10,A.dp(D.c_L,g,D.hfB,h.gb4T(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hi,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g)
else{d=A.p(22)
w=x.V
v=A.a([new A.ad(0,B.I,B.b3.j(f?0.5:0.38),B.f5,22),new A.ad(-4,B.I,B.bW.j(0.2),B.J,32)],w)
u=A.p(17)
t=A.M(B.c.j(0.45),B.r,1.2)
w=A.a([new A.ad(-2,B.I,B.c.j(0.18),B.J,10)],w)
s=A.p(16)
r=h.d
v=A.r(g,A.r(g,A.bB(s,new A.an(B.a0,g,B.b_,B.t,A.a([C.aSS(!0,A.p(16),1/0,B.PT,g,r.c,1/0),new A.bQ(new A.q(g,g,g,g,g,new A.ab(B.aZ,B.b1,B.x,A.a([B.c.j(0.06),B.L,B.w.j(0.22)],x.O),g,g),B.o),B.bl,g,g),A.ao(g,h.acG(!0),g,g,8,g,8,g),A.ao(g,A.cEB(h.acG(!0),!0,!1),g,g,g,8,8,g),A.ao(8,A.cEB(h.acG(!1),!1,!0),g,g,8,g,g,g),A.ao(8,A.cEB(h.acG(!1),!0,!0),g,g,g,8,g,g),A.ao(10,A.dp(D.bWH,g,D.h98,h.gb4T(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hi,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,t,u,w,g,B.o),g,g,g,g,g,g,g,g),B.f,g,g,new A.q(g,g,g,d,v,D.c8H,B.o),g,g,g,g,B.nI,g,g,g)
d=v}w=h.d
w=A.c(w.b,g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,22,g,g,B.u,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
q=h.d.d.length
v=A.p(22)
u=x.O
u=f?A.a([D.bi8,B.oj,B.i0],u):A.a([B.b5,B.b3,B.bW],u)
t=x.V
s=A.a([new A.ad(0,B.I,B.b3.j(f?0.45:0.35),B.f5,24)],t)
r=A.p(22)
p=A.ao(g,A.W(B.lH,B.c.j(0.08),g,g,g,120),g,g,g,-24,-24,g)
o=B.c.j(0.16)
n=A.p(20)
m=A.M(B.c.j(0.22),B.r,1)
l=q===1?"item":"items"
n=A.a([A.B(A.a([A.r(g,A.c(""+q+" "+l,g,g,g,g,g,g,A.n(g,g,B.c.j(0.92),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,0.3,g,g,g,g,g,g),g,g,g),B.f,g,g,new A.q(o,g,m,n,g,g,B.o),g,g,g,g,B.hx,g,g,g)],a1),B.m,g,B.e,B.j,0,g,g),B.ay,A.c("PROJECT TOTAL",g,g,g,g,g,g,A.n(g,g,B.c.j(0.75),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,1.4,g,g,g,g,g,g),g,g,g),B.ak,C.bGB(h.d.gyh(),B.c,!0,B.u)],a1)
if(q>0)B.d.u(n,A.a([B.Q,A.c("Sum of all budget line items",g,g,g,g,g,g,A.n(g,g,B.c.j(0.65),g,g,g,g,g,g,g,g,11,g,g,B.cE,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1))
o=A.E(A.x(n,B.B,g,B.e,B.j,0,B.p),1)
n=A.p(14)
m=A.p(14)
l=B.c.j(0.12)
k=A.M(B.hf.j(0.75),B.r,1.6)
t=A.a([new A.ad(0,B.I,B.aI.j(0.28),B.cZ,14)],t)
j=B.aI.j(0.22)
i=A.p(10)
u=A.r(g,A.bB(r,new A.an(B.a0,g,B.ac,B.t,A.a([p,new A.C(D.bHO,A.B(A.a([o,B.ar,A.aI(!1,B.a4,!0,g,A.aM(!1,n,!0,A.eM(new A.C(B.wP,A.x(A.a([A.r(g,D.ats,B.f,g,g,new A.q(j,g,A.M(B.aI.j(0.5),B.r,1),i,g,g,B.o),g,g,g,g,B.ct,g,g,g),B.hE,D.fZd],a1),B.m,g,B.e,B.O,0,B.p),g),g,new A.q(l,g,k,m,t,g,B.o),g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,h.gck7(),g,g,g,g,g,g,g),B.f,B.L,0,g,g,g,g,g,B.aj)],a1),B.m,g,B.e,B.j,0,g,g),g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,g,v,s,new A.ab(B.aC,B.aG,B.x,u,g,g),B.o),g,g,g,g,g,g,g,g)
s=h.d.d.length
d=A.a([new A.h5(1.7777777777777777,d,g),B.aO,w,B.Q,u,B.bI,A.B(A.a([A.c("Budget Items ("+s+")",g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,16,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.b8,A.dp(Af.a4D,g,D.fX2,h.gbDF(),A.br(B.b3,g,g,g,B.c,g,B.hj,g,new A.bc(A.p(12),B.a1),g,g,g))],a1),B.m,g,B.e,B.j,0,g,g),B.ad],a1)
w=h.d.d
if(w.length===0){w=f?B.ei:B.c
v=A.p(14)
u=A.M(f?B.eq:B.bO,B.r,1)
t=A.W(B.a3q,f?B.bs:B.br,g,g,g,48)
s=A.c("No budget items yet",g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,g,g,g,B.P,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
d.push(A.r(g,A.x(A.a([t,B.Y,s,B.ak,A.c("Add item names, units, and prices to track spending.",g,g,g,g,g,g,A.n(g,g,f?B.bs:B.br,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),B.K,g,g)],a1),B.m,g,B.e,B.j,0,B.p),B.f,g,g,new A.q(w,g,u,v,g,g,B.o),g,g,g,g,B.pA,g,g,1/0))}else B.d.u(d,new A.O(w,new C.eV8(h,new C.uk(f)),A.U(w).k("O<1,w>")))
if(h.e)d.push(new A.C(B.yZ,A.at(A.od(g,f?B.bs:B.br,g,g,g,g,g,g,g,g),g,g,g),g))
return A.cc(g,e,A.bo(!0,A.x(A.a([new A.C(A0.CG,a0,g),A.E(A.cf(A.x(d,B.B,g,B.e,B.j,0,B.p),B.t,g,B.y,g,g,E.z6,g,g,B.ah),1)],a1),B.B,g,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),g,!1,!1,g,g)},
bHg(d,e){var w,v,u=null,t=d.b,s=B.a.i(t).length===0,r=e.a,q=r?B.ei:B.c,p=A.p(16),o=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.cZ,12)],x.V),n=A.p(16),m=A.r(u,u,B.f,u,u,D.ba2,u,u,u,u,u,u,u,5),l=B.b3.j(r?0.22:0.12),k=A.p(12)
l=A.r(u,A.W(s?B.jz:B.hn,B.b5,u,u,u,20),B.f,u,u,new A.q(l,u,u,k,u,u,B.o),u,40,u,u,u,u,u,40)
if(s)t=B.bL
else{k=x.p
t=A.a([A.c(t,u,2,B.a2,u,u,u,A.n(u,u,r?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,1.25,!0,u,u,u,u,u,u,u,u),u,u,u)],k)
if(d.c!==1||d.e!=="each"){w=d.gd_R()
v=A.Bw(d.d)
B.d.u(t,A.a([B.at,A.c(w+" "+v,u,u,u,u,u,u,A.n(u,u,r?B.bs:B.br,u,u,u,u,u,u,u,u,12,u,u,B.a6,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],k))}t=A.x(t,B.B,u,B.bb,B.O,0,B.p)}t=A.E(t,1)
k=A.a([B.b3.j(0.14),B.bW.j(0.1)],x.O)
w=A.p(12)
k=A.r(u,C.bGB(d.c*d.d,B.b5,!1,B.u),B.f,u,u,new A.q(u,u,u,w,u,new A.ab(B.a5,B.a9,B.x,k,u,u),B.o),u,u,u,u,B.hi,u,u,u)
w=x.p
return A.r(u,A.bB(n,new A.NM(A.B(A.a([m,A.E(new A.C(B.amV,A.B(A.a([l,B.bc,t,B.aa,k,A.aK(u,u,u,u,A.W(B.cF,(r?B.bs:B.br).j(0.75),u,u,u,20),u,u,u,new C.eUU(this,d),u,u,u,u,u,B.cu)],w),B.m,u,B.e,B.j,0,u,u),u),1)],w),B.al,u,B.e,B.j,0,u,u),u),B.ap),B.f,u,D.b8Z,new A.q(q,u,u,p,o,u,B.o),u,u,u,B.d7,u,u,u,u)}}
C.afa.prototype={
FD(d){return this.bQx(d)},
bQx(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$FD=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.c
w=3
return A.b(M.r8(d,o,!1),$async$FD)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
w=4
return A.b(A.bP(Ar.OP,null,x.H),$async$FD)
case 4:s=t.d
w=5
return A.b(C.fYH(!0,o,s),$async$FD)
case 5:r=f
q=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
w=6
return A.b(A.LX(r,"ngmy_project_"+A.aF(s.b,q,"_"),!1),$async$FD)
case 6:p=f
w=7
return A.b(M.r7(o,!1),$async$FD)
case 7:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(p,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$FD,v)},
a10(d){return this.cAz(d)},
cAz(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$a10=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
w=3
return A.b(M.r8(d,s,!1),$async$a10)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
A.iy(d,new C.auv(s,t.d,null),!1,"NgmyWorksheetProjectQr",x.H)
w=4
return A.b(M.r7(s,!1),$async$a10)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a10,v)},
Ry(d){return this.cwA(d)},
cwA(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Ry=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(A.iy(d,D.aNi,!0,"NgmyWorksheetProjectScan",x.N),$async$Ry)
case 3:s=f
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(C.bGC(s),$async$Ry)
case 4:r=f
if(r==null){if(d.e==null){w=1
break}d.L(x.q).f.T(D.fD2)
w=1
break}q=C.hkj(r)
p=t.e.$1(q)
w=5
return A.b(x.x.b(p)?p:A.ep(p,x.H),$async$Ry)
case 5:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+q.b+'" from QR',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Ry,v)},
a11(d){return this.cIW(d)},
cIW(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a11=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(C.bG7(),$async$a11)
case 3:s=f
if(s==null){w=1
break}r=C.hkj(s)
q=t.e.$1(r)
w=4
return A.b(x.x.b(q)?q:A.ep(q,x.H),$async$a11)
case 4:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+r.b+'" from file',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$a11,v)},
C(d){var w=this,v=null,u=A.Q(d).ax.a===B.H,t=new C.uk(u),s=w.d.d.length,r=u?B.ei:B.c,q=A.p(28),p=A.a([new A.ad(0,B.I,B.w.j(u?0.35:0.08),B.kB,36)],x.V),o=x.p
return A.bo(!0,new A.C(B.wO,A.r(v,A.x(A.a([w.cz9(d,t,s),new A.C(D.bHe,A.x(A.a([w.b2Z(t,"QR restore"),B.Y,A.B(A.a([w.b2Y(t,!0,B.jA,B.aI,B.aI,new C.eVa(w,d),"Show to scan","QR code"),B.ar,w.aAo(t,B.jB,B.b2,B.bj,new C.eVb(w,d),"From camera","Scan QR")],o),B.m,v,B.e,B.j,0,v,v),B.dr,w.b2Z(t,"Backup files"),B.Y,A.B(A.a([w.aAo(t,B.hz,B.b3,B.bW,new C.eVc(w,d),"Full copy","Backup file"),B.ar,w.aAo(t,S.zP,B.av,B.aW,new C.eVd(w,d),".json backup","Upload file")],o),B.m,v,B.e,B.j,0,v,v)],o),B.B,v,B.e,B.j,0,B.p),v)],o),B.m,v,B.e,B.O,0,B.p),B.ap,v,v,new A.q(r,v,v,q,p,v,B.o),v,v,v,v,v,v,v,v),v),!0,!1,B.ae,!0,!0)},
cz9(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=x.O
k=e.a?A.a([B.fC,B.cW,B.hJ],k):A.a([B.b5,B.b3,B.bW],k)
w=A.ao(l,A.W(B.va,B.c.j(0.07),l,l,l,110),l,l,l,-20,-10,l)
v=A.at(A.r(l,l,B.f,l,l,new A.q(B.c.j(0.35),l,l,A.p(4),l,l,B.o),l,4,l,B.lF,l,l,l,36),l,l,l)
u=A.p(14)
t=A.M(B.c.j(0.45),B.r,1.5)
s=A.a([new A.ad(0,B.I,B.w.j(0.2),B.cZ,12)],x.V)
r=this.d
s=A.r(l,C.aSS(!0,A.p(13),64,D.bRP,l,r.c,64),B.ap,l,l,new A.q(l,l,t,u,s,l,B.o),l,64,l,l,l,l,l,64)
u=A.c("Share project",l,l,l,l,l,l,A.n(l,l,B.c.j(0.78),l,l,l,l,l,l,l,l,11,l,l,B.F,l,l,!0,l,1.1,l,l,l,l,l,l),l,l,l)
t=A.c(r.b,l,2,B.a2,l,l,l,K.acx,l,l,l)
r=C.bGB(r.gyh(),B.c,!1,B.u)
q=B.c.j(0.16)
p=A.p(20)
o=A.M(B.c.j(0.22),B.r,1)
n=f===1?"item":"items"
m=x.p
return A.r(l,new A.an(B.a0,l,B.ac,B.t,A.a([w,new A.C(D.bHA,A.x(A.a([v,A.B(A.a([s,B.eO,A.E(A.x(A.a([u,B.at,t,B.Q,A.B(A.a([r,B.aa,A.r(l,A.c(""+f+" "+n,l,l,l,l,l,l,A.n(l,l,B.c.j(0.9),l,l,l,l,l,l,l,l,10,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),B.f,l,l,new A.q(q,l,o,p,l,l,B.o),l,l,l,l,B.f0,l,l,l)],m),B.m,l,B.e,B.j,0,l,l)],m),B.B,l,B.e,B.j,0,B.p),1),A.aK(l,l,l,l,A.W(B.cF,B.c.j(0.85),l,l,l,l),l,l,l,new C.eV9(d),l,l,l,A.nm(l,B.c.j(0.12),l,l,l,l,l,l,l,l,l,l,E.aVU,l,l,l,l),l,l)],m),B.B,l,B.e,B.j,0,l,l)],m),B.m,l,B.e,B.j,0,B.p),l)],m),l),B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.aC,B.aG,B.x,k,l,l),B.o),l,l,l,l,l,l,l,1/0)},
b2Z(d,e){var w=null,v=A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3)
return A.B(A.a([v,B.aa,A.c(e.toUpperCase(),w,w,w,w,w,w,A.n(w,w,d.a?B.bs:B.br,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
b2Y(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=null,q=A.p(18),p=A.p(18),o=d.a,n=o?D.alp:B.aQ
if(e)w=B.aI.j(o?0.45:0.35)
else{w=o?B.eq:B.bO
w=w.j(o?0.8:1)}w=A.M(w,B.r,e?1.5:1)
v=e?A.a([new A.ad(0,B.I,B.aI.j(0.12),B.cZ,14)],x.V):r
u=g.j(o?0.22:0.14)
t=A.p(12)
s=A.M(h.j(0.35),B.r,1)
t=A.r(r,A.W(f,h,r,r,r,22),B.f,r,r,new A.q(u,r,s,t,r,r,B.o),r,r,r,r,B.uR,r,r,r)
u=A.c(k,r,r,r,r,r,r,A.n(r,r,o?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.eM(new A.C(E.a1q,A.x(A.a([t,B.ad,u,B.bD,A.c(j,r,r,r,r,r,r,A.n(r,r,o?B.bs:B.br,r,r,r,r,r,r,r,r,11,r,r,B.cE,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),r),r,new A.q(n,r,w,p,v,r,B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,i,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
aAo(d,e,f,g,h,i,j){return this.b2Y(d,!1,e,f,g,h,i,j)}}
C.auv.prototype={
S(){return new C.bnS()}}
C.bnS.prototype={
a1(){this.a3()
this.agK()},
agK(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$agK=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.a
w=7
return A.b(C.bGD(p.c,p.d),$async$agK)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.eUO(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.eUP(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$agK,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(d).ax.a===B.H,f=g?B.C4:B.j_,e=i.d
e=e==null?h:B.a.Z(e,"NGMYWSSYNC2|")
w=e===!0
v=i.a.d.d.length
e=A.aK(h,h,h,h,A.W(B.eS,g?B.af:B.ao,h,h,h,18),h,h,h,new C.eUQ(d),h,h,h,h,h,h)
u=x.p
e=A.B(A.a([e,A.E(A.c("Project QR",h,h,h,h,h,h,A.n(h,h,g?B.c:B.a_,h,h,h,h,h,h,h,h,17,h,h,B.u,h,h,!0,h,h,h,h,h,h,h,h),B.K,h,h),1),B.tV],u),B.m,h,B.e,B.j,0,h,h)
t=A.p(24)
s=x.O
s=g?A.a([B.fC,B.cW,B.hJ],s):A.a([B.b5,B.b3,B.bW],s)
r=x.V
q=A.a([new A.ad(0,B.I,B.b3.j(g?0.4:0.3),B.f5,24)],r)
p=i.a.d
o=A.c(p.b,h,h,h,h,h,h,B.dl,B.K,h,h)
p=C.bGB(p.gyh(),B.c,!1,B.u)
n=B.c.j(0.16)
m=A.p(20)
l=v===1?"item":"items"
s=A.r(h,A.x(A.a([o,B.ak,A.B(A.a([p,B.aa,A.r(h,A.c(""+v+" "+l,h,h,h,h,h,h,A.n(h,h,B.c.j(0.9),h,h,h,h,h,h,h,h,10,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),B.f,h,h,new A.q(n,h,h,m,h,h,B.o),h,h,h,h,B.f0,h,h,h)],u),B.m,h,B.bb,B.j,0,h,h)],u),B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(h,h,h,t,q,new A.ab(B.aC,B.aG,B.x,s,h,h),B.o),h,h,h,h,E.a1M,h,h,1/0)
t=g?D.btt:B.c
q=A.p(24)
p=A.M(w?B.aI.j(0.4):B.b3.j(0.3),B.r,1)
r=A.a([new A.ad(0,B.I,B.w.j(g?0.25:0.06),B.e_,20)],r)
o=A.a([],u)
n=i.e
if(n!=null)o.push(A.c(n,h,h,h,h,h,h,B.Wm,B.K,h,h))
else{n=i.d
if(n==null)o.push(D.eFh)
else{m=A.p(20)
l=A.M(B.bo,B.r,1)
o.push(A.r(h,A.r0(h,h,!1,n,h,!0,!0,h,!1,B.c),B.f,h,h,new A.q(B.c,h,l,m,h,h,B.o),h,h,h,h,B.bR,h,h,h))}}o.push(B.aO)
n=w?B.aI:B.b3
n=n.j(g?0.15:0.1)
m=A.p(12)
l=A.M((w?B.aI:B.b3).j(0.35),B.r,1)
k=w?B.Qa:B.QN
k=A.W(k,w?B.aI:B.b3,h,h,h,18)
j=w?"Cloud QR \u2014 includes thumbnail and all budget items.":"Offline QR \u2014 use backup file for the full project copy."
o.push(A.r(h,A.B(A.a([k,B.ar,A.E(A.c(j,h,h,h,h,h,h,A.n(h,h,g?B.af:B.ao,h,h,h,h,h,h,h,h,12,h,h,B.a6,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),1)],u),B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(n,h,l,m,h,h,B.o),h,h,h,h,B.hj,h,h,h))
return A.cc(h,f,A.bo(!0,A.x(A.a([new A.C(Ap.Pf,e,h),A.E(A.cf(A.x(A.a([s,B.aO,A.r(h,A.x(o,B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(t,h,p,q,r,h,B.o),h,h,h,h,B.wS,h,h,1/0)],u),B.m,h,B.e,B.j,0,B.p),B.t,h,B.y,h,h,E.aod,h,h,B.ah),1)],u),B.m,h,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),h,!1,!1,h,h)}}
C.auA.prototype={
S(){return new C.aH7(A.Ci(B.OC,B.pf,B.xs))}}
C.aH7.prototype={
t(){this.d.t()
this.a4()},
aPk(d){var w,v=this
if(v.e||v.c==null)return
v.e=!0
w=v.c
w.toString
A.kJ(w,d)},
cfY(d){var w,v,u,t,s,r,q,p="NGMYWSSYNC2|"
if(this.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s=C.iuk(t)
if(s!=null){this.aPk(s)
return}r=C.hzb(t)
if(r!=null)q=A.dt(r,p,0)
else q=!1
if(q){this.aPk(B.a.i(B.a.aZ(r,B.a.cd(r,p))))
return}}},
C(d){var w,v,u=this,t=null,s=x.p,r=A.fe(A.a([A.aK(t,t,t,t,A.W(u.f?B.r3:Ak.Qi,t,t,t,t,t),t,t,t,new C.eUS(u),t,t,t,t,t,t)],s),t,t,!0,!0,B.C4,t,1,t,t,t,!1,t,!1,B.c,t,t,t,!0,t,t,t,t,t,D.h90,t,t,t,1,t,!0),q=A.Ch(u.d,B.c1,u.gcfX()),p=A.p(28)
p=A.at(A.r(t,t,B.f,t,t,new A.q(t,t,A.M(B.b3,B.r,3),p,A.a([new A.ad(2,B.I,B.b3.j(0.35),B.J,24)],x.V),t,B.o),t,260,t,t,t,t,t,260),t,t,t)
w=B.w.j(0.72)
v=A.p(16)
return A.cc(r,B.w,new A.an(B.a0,t,B.b_,B.t,A.a([q,p,A.ao(32,A.r(t,D.h7S,B.f,t,t,new A.q(w,t,A.M(B.b3.j(0.45),B.r,1),v,t,t,B.o),t,t,t,t,B.jv,t,t,t),t,t,20,20,t,t)],s),t),t,!1,!1,t,t)}}
C.aM7.prototype={
a8(){return"_WorksheetTab."+this.b}}
C.Pj.prototype={
S(){return new C.aH9(D.aev,A.a([],x.D))},
bU(){return this.r.$0()},
ge4(){return this.c}}
C.aH9.prototype={
gcGF(){return J.bHJ(this.e,0,new C.eVA())},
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
return A.b(C.DV(q.a.c).d5(0,B.jX),$async$wO)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.eVw(q,p))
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
if(q.c!=null&&q.f)q.l(new C.eVx(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$wO,v)},
J9(d){return this.bNe(d)},
bNd(){return this.J9(null)},
bNe(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$J9=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iwB(l,d),$async$J9)
case 3:s=f
if(s==null||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
r=s.a
q=s.b
p=new C.lX(l,r,q,D.drA,new A.Y(Date.now(),0,!1))
w=4
return A.b(C.Mo(t.a.c,p),$async$J9)
case 4:o=f
w=5
return A.b(t.wO(),$async$J9)
case 5:n=t.c
if(n==null){w=1
break}if(!o){n.L(x.q).f.T(D.fA9)
w=1
break}n=J.aJ(t.e)
for(;;){if(!n.A()){m=p
break}m=n.gN(n)
if(m.a===l)break}l=!1
if(q!=null)if(B.a.i(q).length!==0){l=m.c
l=l==null||B.a.i(l).length===0}q=x.q
n=t.c
if(l)n.L(q).f.T(D.fBX)
else n.L(q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Project "'+r+'" saved on this device.',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FG(m)
case 1:return A.h(u,v)}})
return A.i($async$J9,v)},
FG(d){return this.cjT(d)},
cjT(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$FG=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.iy(s,new C.auB(u.a.c,d,null),!1,"NgmyWorksheetProjectScreen",x.fA),$async$FG)
case 2:t=f
w=t!=null?3:4
break
case 3:w=5
return A.b(C.Mo(u.a.c,t),$async$FG)
case 5:case 4:w=6
return A.b(u.wO(),$async$FG)
case 6:return A.h(null,v)}})
return A.i($async$FG,v)},
wz(d){return this.c2p(d)},
c2p(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$wz=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d==="file"?3:5
break
case 3:w=6
return A.b(C.bG7(),$async$wz)
case 6:s=f
w=4
break
case 5:w=d==="scan"?7:9
break
case 7:r=t.c
r.toString
w=10
return A.b(A.iy(r,D.aNi,!0,"NgmyWorksheetProjectScan",x.N),$async$wz)
case 10:q=f
w=q!=null&&B.a.i(q).length!==0?11:13
break
case 11:w=14
return A.b(C.bGC(q),$async$wz)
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
break}p=C.hkj(s)
w=15
return A.b(C.Mo(t.a.c,p),$async$wz)
case 15:o=f
w=16
return A.b(t.wO(),$async$wz)
case 16:r=t.c
if(r==null){w=1
break}if(!o){r.L(x.q).f.T(D.fC1)
w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+p.b+'"',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FG(p)
case 1:return A.h(u,v)}})
return A.i($async$wz,v)},
P8(d){return this.bLV(d)},
bLV(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$P8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=5
return A.b(A.cp(null,null,!0,null,new C.eVh(d),s,null,!0,!0,x.y),$async$P8)
case 5:w=f===!0?3:4
break
case 3:w=6
return A.b(C.po(t.a.c,A.a([],x.D)),$async$P8)
case 6:w=7
return A.b(t.wO(),$async$P8)
case 7:s=t.c
if(s==null){w=1
break}s.L(x.q).f.T(D.fAe)
case 4:case 1:return A.h(u,v)}})
return A.i($async$P8,v)},
ck6(d){var w=this.c
w.toString
A.bW(B.L,null,new C.eVq(this,d),w,!0,!0,!0,null,!1,!1,x.z)},
b8u(d,e,f,g,h,i){var w,v,u,t,s,r=null,q=A.p(16),p=g.a
if(p)w=B.jQ
else w=B.c
v=A.p(16)
u=A.M(p?B.eq:B.bO,B.r,1)
t=d.j(0.14)
s=A.p(12)
s=A.r(r,A.W(e,d,r,r,r,22),B.f,r,r,new A.q(t,r,r,s,r,r,B.o),r,r,r,r,B.bX,r,r,r)
t=A.c(i,r,r,r,r,r,r,A.n(r,r,p?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.r(r,A.x(A.a([s,B.ad,t,B.bD,A.c(h,r,r,r,r,r,r,A.n(r,r,p?B.bs:B.br,r,r,r,r,r,r,r,r,11,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),B.f,r,r,new A.q(w,r,u,v,r,r,B.o),r,r,r,r,B.te,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,f,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
a1v(d,e){return this.cjU(d,e)},
cjU(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a1v=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(B.L,null,new C.eVl(t,e,d),r,!0,!0,!1,null,!1,!1,x.N),$async$a1v)
case 3:s=g
r=t.c
if(r==null||s==null){w=1
break}w=s==="transfer"?4:6
break
case 4:C.hJJ(r,new C.eVm(t),t.a.c,d)
w=5
break
case 6:w=s==="delete"?7:8
break
case 7:w=9
return A.b(t.Pa(d,e),$async$a1v)
case 9:case 8:case 5:case 1:return A.h(u,v)}})
return A.i($async$a1v,v)},
b5u(d,e,f,g,h,i,j){var w,v,u=null,t=f.j(0.12),s=A.p(12)
s=A.r(u,A.W(e,f,u,u,u,22),B.f,u,u,new A.q(t,u,u,s,u,u,B.o),u,u,u,u,B.bX,u,u,u)
if(d)t=B.aA
else t=h.a?B.aQ:B.aD
t=A.c(j,u,u,u,u,u,u,A.n(u,u,t,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=h.a
v=x.p
t=A.E(A.x(A.a([t,A.c(i,u,u,u,u,u,u,A.n(u,u,w?B.bs:B.br,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],v),B.B,u,B.e,B.j,0,B.p),1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,u,!0,new A.C(X.Hn,A.B(A.a([s,B.bc,t,A.W(B.eT,w?B.bs:B.br,u,u,u,u)],v),B.m,u,B.e,B.j,0,u,u),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,g,u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj)},
cqP(d,e,f,g,h,i){return this.b5u(!1,d,e,f,g,h,i)},
Pa(d,e){return this.bM2(d,e)},
bM2(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pa=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=d.b
w=5
return A.b(A.m4(r,"Cancel","Delete","Remove \u201c"+s+"\u201d and all of its budget items from this device?","Delete project?"),$async$Pa)
case 5:w=g?3:4
break
case 3:w=6
return A.b(C.bES(t.a.c,d.a),$async$Pa)
case 6:w=7
return A.b(t.wO(),$async$Pa)
case 7:r=t.c
if(r==null){w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c("Deleted \u201c"+s+"\u201d",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pa,v)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.uk(n),l=n?B.c4:B.j_
if(p.f)n=D.bfV
else{w=A.aH(d,B.e9,x.w).w
v=p.bGm(m)
u=p.c1u(m)
t=p.gbDx()
if(n)s=B.jQ
else s=B.c
r=A.p(13)
q=x.p
t=A.a([v,B.ad,u,B.aO,new C.Gy(A.r(o,A.B(A.a([p.aDO(R.PR,"Projects",m,D.aev),p.aDO(B.x0,"Cashier",m,D.b43),p.aDO(B.HK,"Family Tree",m,D.hYh)],q),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(s,o,o,r,o,o,B.o),o,o,o,o,o,o,o,o),14,B.eC,0.95,t,o),B.bI],q)
v=p.d
if(v===D.aev){v=J.aa(p.e)
B.d.u(t,A.a([A.B(A.a([A.c("Projects ("+v+")",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b8,new C.azs(p.gaTE(),o)],q),B.m,o,B.e,B.j,0,o,o),B.ay,p.cqR(m)],q))}else{n=p.a
if(v===D.b43)t.push(new C.aqw(n.c,m,o))
else{v=p.r
t.push(new C.arN(n.c,n.d,n.e,n.f,new C.eVD(p),new C.eVE(p),new A.b8(v,x.b4)))}}n=A.cf(A.x(t,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,new A.R(20,w.r.b+8,20,32),o,o,B.ah)}return A.cc(o,l,A.bo(!0,n,!0,!1,B.ae,!0,!1),o,!1,!1,o,o)},
bGm(d){var w=null,v=A.p(8),u=d.a,t=A.W(A_.a3_,u?B.bs:B.br,w,w,w,16)
return A.aM(!1,v,!0,new A.C(B.jY,A.B(A.a([t,B.b9,A.c("Back to Profile",w,w,w,w,w,w,A.n(w,w,u?B.bs:B.br,w,w,w,w,w,w,w,w,14,w,w,B.a6,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eVe(this),w,w,w,w,w,w,w)},
gbDx(){switch(this.d.a){case 0:return D.adG
case 1:return D.hLc
case 2:return D.adH}},
c1u(d){var w=null,v=A.p(15),u=A.a([new A.ad(0,B.I,B.b3.j(0.35),B.cH,16)],x.V),t=x.p,s=A.B(A.a([A.r(w,D.c1D,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,44,w,w,w,w,w,44),B.bc,D.bM4,A.aI(!1,B.a4,!0,w,A.aM(!1,A.p(12),!0,A.r(w,D.c_4,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,40,w,w,w,w,w,40),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eVi(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)],t),B.B,w,B.e,B.j,0,w,w),r=B.b5.j(0.55),q=A.p(12)
return new C.Gy(A.r(w,A.x(A.a([new A.C(B.Hh,s,w),A.r(w,A.x(A.a([A.c("Total All Projects",w,w,w,w,w,w,A.n(w,w,B.c.j(0.85),w,w,w,w,w,w,w,w,12,w,w,B.a6,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.at,A.c(A.Bw(this.gcGF()),w,w,w,w,w,w,D.fTr,w,w,w)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(r,w,w,q,w,w,B.o),w,w,w,B.td,B.jv,w,w,1/0)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(B.b3,w,w,v,u,w,B.o),w,w,w,w,w,w,w,1/0),16,B.ae,1,D.hLb,w)},
aDO(d,e,f,g){var w,v,u=null,t=this.d===g,s=A.p(12),r=t?B.b3:B.L,q=A.p(12),p=t?A.M(B.c.j(0.55),B.r,2):A.M(B.L,B.r,2),o=t?A.a([new A.ad(0.5,B.I,B.b3.j(0.42),B.cZ,14)],x.V):u
if(t)w=B.c
else w=f.a?B.bs:B.br
w=A.W(d,w,u,u,u,16)
if(t)v=B.c
else v=f.a?B.bs:B.br
return A.E(A.aI(!1,B.a4,!0,u,A.aM(!1,s,!0,A.db(u,A.B(A.a([w,B.eh,new A.cZ(1,B.cb,A.c(e,u,1,B.a2,u,u,u,A.n(u,u,v,u,u,u,u,u,u,u,u,12,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u)],x.p),B.m,u,B.bb,B.j,0,u,u),u,u,B.cn,new A.q(r,u,p,q,o,u,B.o),B.iL,u,u,u,u,B.Pc,u,u,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eVz(this,g),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),1)},
cqR(d){var w,v,u,t,s,r,q=this,p=null
if(J.ca(q.e)){w=d.a
v=w?B.ei:B.c
u=A.p(15)
t=A.r(p,D.c_a,B.f,p,p,new A.q(p,p,p,p,A.a([new A.ad(2,B.I,B.b3.j(0.5),B.f5,28)],x.V),D.cb1,B.a7),p,108,p,p,p,p,p,108)
s=A.c("No Projects Yet",p,p,p,p,p,p,A.n(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,18,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=x.p
return new C.Gy(A.r(p,A.x(A.a([t,B.dr,s,B.Q,A.c("Create a new project, or import one someone shared with you.",p,p,p,p,p,p,A.n(p,p,w?B.bs:B.br,p,p,p,p,p,p,p,p,14,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),B.K,p,p),B.ee,A.B(A.a([A.E(q.aVi(B.jB,"Scan QR",new C.eVt(q),d),1),B.ar,A.E(q.aVi(S.zP,"Upload file",new C.eVu(q),d),1)],r),B.m,p,B.e,B.j,0,p,p),B.ay,A.bS(D.hjf,p,q.gaTE(),A.br(B.b3,p,p,p,B.c,B.iV,p,p,new A.bc(A.p(12),B.a1),p,p,p))],r),B.m,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(v,p,p,u,p,p,B.o),p,p,p,p,p,p,p,1/0),16,D.bIF,1.05,D.adG,p)}w=J.b9(q.e,new C.eVv(q,d),x.l)
w=A.A(w,w.$ti.k("ak.E"))
return new C.Gy(A.x(w,B.m,p,B.e,B.j,0,B.p),16,B.bX,1,D.adG,p)},
aVi(d,e,f,g){var w=null,v=B.b3.j(g.a?0.18:0.1),u=A.p(12),t=A.p(12),s=A.p(12),r=A.M(B.b3.j(0.45),B.r,1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,t,!0,A.r(w,A.x(A.a([A.W(d,B.b5,w,w,w,26),B.Q,A.c(e,w,w,w,w,w,w,D.fRF,B.K,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),B.f,w,w,new A.q(w,w,r,s,w,w,B.o),w,w,w,w,AB.a1e,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)},
cqQ(d,e){var w,v,u=null,t=e.a,s=t?B.ei:B.c,r=A.p(14),q=A.M(t?B.eq:B.bO,B.r,1),p=A.a([new A.ad(0,B.I,B.w.j(t?0.35:0.08),B.eI,10)],x.V),o=A.p(14),n=t?B.bs:B.br
n=A.bB(B.Yy,new A.h5(1.7777777777777777,C.aSS(!0,B.fh,1/0,R.PR,n,d.c,1/0),u),B.ap)
w=x.p
v=A.E(A.x(A.a([A.c(d.b,u,u,u,u,u,u,A.n(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.at,A.c(""+d.d.length+" budget items \xb7 "+A.Bw(d.gyh()),u,u,u,u,u,u,D.fPL,u,u,u)],w),B.B,u,B.e,B.j,0,B.p),1)
return A.r(u,A.aI(!1,B.a4,!0,u,A.aM(!1,o,!0,A.x(A.a([n,new A.C(B.bH,A.B(A.a([v,A.aK(u,u,u,u,A.W(Au.a40,t?B.bs:B.br,u,u,u,u),u,u,u,new C.eVr(this,d,e),u,u,u,u,"Project options",u)],w),B.m,u,B.e,B.j,0,u,u),u)],w),B.B,u,B.e,B.j,0,B.p),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eVs(this,d),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),B.f,u,u,new A.q(s,u,q,r,p,u,B.o),u,u,u,B.ed,u,u,u,1/0)}}
C.bAI.prototype={}
C.rG.prototype={
aj(){var w=this,v=w.c,u=w.d
return A.J(["id",w.a,"name",w.b,"quantity",v,"unitPrice",u,"unitLabel",w.e,"price",v*u],x.N,x.z)},
gd_R(){var w,v,u,t,s=this.c
if(s===B.h.b8(s))w=B.n.v(B.h.M(s))
else{v=B.h.a7(s,2)
u=A.ag("\\.?0+$",!0,!1,!1,!1)
w=A.aF(v,u,"")}t=B.a.i(this.e)
if(t.length===0)t="each"
if(t==="each"||t==="pcs")return w+" \xd7"
return w+" "+t+" \xd7"}}
C.lX.prototype={
gyh(){return B.d.cL(this.d,0,new C.cHi())},
aj(){var w=this,v=w.d,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.cHh(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"thumbnailPath",w.c,"items",v,"createdAt",w.e.al()],x.N,x.z)},
bfJ(d,e){var w=this,v=e==null?w.c:e,u=d==null?w.d:d
return new C.lX(w.a,w.b,v,u,w.e)},
bfq(d){return this.bfJ(d,null)},
U8(d){return this.bfJ(null,d)}}
C.IA.prototype={
a8(){return"FamilyGender."+this.b}}
C.ia.prototype={
aj(){var w=this
return A.J(["id",w.a,"name",w.b,"gender",C.hF6(w.c),"parentId",w.d,"spouseId",w.e,"photoPath",w.f,"notes",w.r,"birthDate",w.w,"birthPlace",w.x,"deathDate",w.y,"occupation",w.z,"birthOrder",w.Q,"hidden",w.as,"visibleChildrenCap",w.at],x.N,x.z)},
aGF(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=this,v=m==null?w.d:m,u=o==null?w.e:o,t=n==null?w.f:n
return new C.ia(w.a,j,h,v,u,t,k,d,f,g,l,e,i,p)}}
C.amP.prototype={
a8(){return"FamilyTreeAccessRole."+this.b}}
C.ld.prototype={
gar3(){var w=this.f
return new A.X(w,new C.bTA(),A.U(w).k("X<1>")).gI(0)},
aj(){var w=this,v=w.f,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.bTz(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"code",w.c,"isPrivate",w.d,"collaboratorEmails",w.e,"members",v,"createdAt",w.r.al(),"visibleChildrenPerParent",w.w,"ownerEmail",w.x,"localRole",C.im8(w.y),"games",w.z],x.N,x.z)},
xz(d,e,f,g,h,i,j,k,l){var w=this,v=j==null?w.b:j,u=d==null?w.c:d,t=g==null?w.d:g,s=e==null?w.e:e,r=i==null?w.f:i,q=l==null?w.w:l,p=k==null?w.x:k,o=h==null?w.y:h,n=f==null?w.z:f
return new C.ld(w.a,v,u,t,s,r,w.r,q,p,o,n)},
bfI(d,e){var w=null
return this.xz(w,w,w,d,e,w,w,w,w)},
cQ8(d,e,f,g,h,i,j){return this.xz(d,e,null,f,g,h,i,j,null)},
aGK(d,e){var w=null
return this.xz(w,w,w,w,d,w,w,e,w)},
cQa(d,e,f,g,h,i,j,k){return this.xz(d,e,null,f,g,h,i,j,k)},
cOA(d){var w=null
return this.xz(w,w,w,w,w,w,w,d,w)},
cOZ(d){var w=null
return this.xz(w,w,w,w,w,w,w,w,d)},
bfk(d){var w=null
return this.xz(w,w,d,w,w,w,w,w,w)},
aGr(d){var w=null
return this.xz(w,w,w,w,w,d,w,w,w)},
cPF(d,e,f){var w=null
return this.xz(w,d,w,w,e,w,w,f,w)},
cOn(d){var w=null
return this.xz(w,w,w,d,w,w,w,w,w)},
cPa(d,e){var w=null
return this.xz(d,w,w,w,w,w,e,w,w)}}
C.cHj.prototype={
a8(){return"WrapAlignment."+this.b}}
C.cHk.prototype={
a8(){return"WrapCrossAlignment."+this.b}}
C.aJi.prototype={}
C.bbi.prototype={
ai(d){this.a=d.a
this.b=d.b},
d0(d){var w=new C.bbi()
w.a=this.a
w.b=this.b
return w},
v(d){return A.b5(this).v(0)+" first:"+this.a+" last:"+this.b}}
C.bbh.prototype={
gxp(){return!0},
gHb(){return this.z.b<this.b.length},
aWS(d){switch(0){case 0:return d.a.c}},
aWy(d){switch(0){case 0:return d.a.d}},
bW_(d,e){switch(0){case 0:return new A.hW(d,e)}},
bVn(d,e,f){var w=e-f
switch(0){case 0:return d?w:0}},
hr(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.b,b3=b2.length
if(b3===0||b1.z.a>=b3){b1.a=new A.j5(0,0,B.n.D(0,b5.a,b5.b),B.n.D(0,b5.c,b5.d))
return}w=A.Ik(b4)
switch(0){case 0:v=b5.b
u=new A.la(0,v,0,1/0)
t=w===B.We
break}s=A.a([],x.gZ)
r=A.S(x.gF,x.S)
for(b3=b1.z,q=B.d.fB(b2,b3.a),p=q.length,o=b1.f,n=b1.w,m=0,l=0,k=0,j=0,i=0,h=0;h<q.length;q.length===p||(0,A.H)(q),++h){g=q[h]
g.hr(b4,u,!0)
f=b1.aWS(g)
f.toString
e=b1.aWy(g)
e.toString
if(i>0&&k+o+f>v){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJi(k,j,i))
k=0
j=0
i=0}k+=f
if(i>0)k+=o
j=Math.max(j,e);++i
r.n(0,g,s.length)}if(i>0){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aJi(k,j,i))}d=s.length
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
a8=b1.aWS(g)
e=b1.aWy(g)
e.toString
a9=b1.bVn(!0,j,e)
if(t){a8.toString
a6-=a8}e=b1.bW_(a6,a3+a9)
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
w.pH(0,v)
for(u=r.z,u=B.d.dm(r.b,u.a,u.b),t=u.length,s=0;s<u.length;u.length===t||(0,A.H)(u),++s)u[s].h7(d)
w.nO(0)},
HL(d,e){var w=this.z
w.a=e.a
w.b=e.b
w.a=e.b},
iJ(){return this.z}}
C.byZ.prototype={}
var z=a.updateTypes(["az<~>()","P(ia)","~()","P(ld)","P(nJ)","a7<m,@>(ld)","G(ld,ld)","G(ia,ia)","m(ia)","ld(a7<@,@>)","P(lX)","nJ(a7<@,@>)","a7<m,@>(nJ)","P(uX)","uX()","G(ia)","af<ia>()","P(zJ)","a0O(a_)","m?(ia)","f0<m?>(ia)","az<~>(lX)","P(rG)","a7<m,@>(ia)","ia(a7<@,@>)","G(lX,lX)","P(agt)","~(bl)","w(p_)","G(G,aaz)","P(qV<G>)","~(qV<G>)","Uo(a_)","P(N2)","P(uW)","~(ia)","m(m)","WK(a_)","Un(a_)","aeU(a_)","a_E(a_)","ia(ia)","cS(bt<m,GO>)","cS(L2)","a09(a_)","G?(ia)","ia()","P(L2)","C(ia)","~(IA)","a05(a_)","w(IA,m,Z)","P(agm)","bt<m,af<a7<m,@>>>(m,af<nJ>)","a07(a_)","+count,id,name(G,m,m)(ld)","m(ld)","a15(a_)","a16(a_)","P(mi)","mi()","a_8(a_)","a2T(a_)","a_J(a_)","a_I(a_)","~(G)","~(m,lM?)","w(rG)","afa(a_)","~(lJ)","az<~>([m?])","F(F,lX)","w(lX)","F(F,rG)","a7<m,@>(rG)","rG(a7<@,@>)","af<lM>()","uW()","m(Y)","lX(a7<@,@>)","cw(Iz)","m(lX)","a7<m,@>(lX)","G(nJ,nJ)","ld(a7<m,@>)","ld(ld)"])
C.fQv.prototype={
$1(d){return d.a+" "+d.b},
$S:120}
C.fQu.prototype={
bp2(d){var w=0,v=A.j(x.T),u,t=this,s,r,q,p,o
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a,r=null,q=0
case 3:if(!(q<2)){w=5
break}w=6
return A.b(A.qR(s,d,B.hR,"book",E.H1),$async$$1)
case 6:p=f
o=p.b
if(o!=null&&B.a.i(o).length!==0){u=o
w=1
break}r=p.a
case 4:++q
w=3
break
case 5:throw A.V(r!=null&&A.HA(r)?y.k:y.A)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$1(d){return this.bp2(d)},
$S:243}
C.fQw.prototype={
$1(d){return d.b},
$S:120}
C.h_V.prototype={
$1(d){var w=null
return A.eW(w,B.L,new H.QJ(this.a,this.b,w),w,w,0,B.a1s,w,B.dh,w,w,w)},
$S:46}
C.fCL.prototype={
$1(d){return d!=null},
$S:210}
C.fCM.prototype={
$1(d){var w
if(d!=null)w=Math.abs(d.a)<=1.5&&Math.abs(d.b)<=1.5
else w=!0
return w},
$S:210}
C.fCR.prototype={
$1(d){if(this.a)return new A.k(d.a*520,d.b*160)
return d},
$S:129}
C.fO2.prototype={
$4$bold$valueColor(d,e,f,g){var w=null,v=A.fb(d,w,w,w,A.hn(w,B.tL,w,w,w,w,w,w,w,B.dG,w,w,10.5,w,B.eD,w,!0,w,w,w,w),w),u=f?B.eD:B.uU
return new A.ou(D.bE_,A.abn(A.a([new A.h4(130,w,v),new A.zH(1,B.HF,A.fb(e,w,w,w,A.hn(w,g==null?D.eHL:g,w,w,w,w,w,w,w,B.dG,w,w,11,w,u,w,!0,w,w,w,w),w))],x.Z),B.yT,B.lO))},
$2(d,e){return this.$4$bold$valueColor(d,e,!1,null)},
$3$bold(d,e,f){return this.$4$bold$valueColor(d,e,f,null)},
$S:1968}
C.fO1.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Missed days",f=A.w7(999)
f=A.xK(A.mb(h,A.fb("Cashier",h,h,h,A.hn(h,D.AI,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),h,new A.lb(D.eHB,h,f,B.i7,h),h,h,D.bEr,h))
w=A.xK(A.fb("Debt receipt",h,h,h,A.hn(h,h,h,h,h,h,h,h,h,B.dG,h,h,22,h,B.eD,h,!0,h,h,h,h),h))
v=A.xK(A.fb(C.xp(new A.Y(Date.now(),0,!1),!0),h,h,h,D.ac6,h))
u=A.w7(12)
t=i.b
s=B.a.i(t.b)
if(s.length===0)s="\u2014"
s=A.fb(s,h,h,h,A.hn(h,h,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,h,h,h,h),h)
r=A.fb("Person who owes",h,h,h,D.ac6,h)
q=A.w7(10)
p=x.Z
u=A.mb(h,A.zz(A.a([s,new A.h4(h,2,h),r,new A.h4(h,10,h),A.mb(h,A.zz(A.a([A.fb("Amount owed",h,h,h,D.ac6,h),new A.h4(h,2,h),A.fb(A.Bw(t.c),h,h,h,A.hn(h,D.AI,h,h,h,h,h,h,h,B.dG,h,h,20,h,B.eD,h,!0,h,h,h,h),h)],p),B.t4,B.lO),h,new A.lb(B.q3,h,q,B.i7,h),h,h,D.bDG,1/0)],p),B.t4,B.lO),h,new A.lb(E.aOK,h,u,B.i7,h),h,h,D.bFE,1/0)
q=new A.oc(D.eHF,0.9,B.l7)
r=A.w7(12)
s=i.c
o=s.$2("Original due",C.xp(t.r,!1))
n=s.$2("Current due",C.xp(t.f,!1))
m=i.d
l=new A.oc(m,1.1,B.l7)
k=A.w7(8)
j=i.a
k=A.a([o,n,new A.h4(h,6,h),A.mb(h,A.xK(A.fb(t.gaNT(),h,h,h,A.hn(h,m,h,h,h,h,h,h,h,B.dG,h,h,11,h,B.eD,h,!0,0.5,h,h,h),h)),h,new A.lb(h,new A.qg(l,l,l,l),k,B.i7,h),h,h,D.bEA,1/0),new A.h4(h,10,h),s.$4$bold$valueColor("Date paid",j.c,!0,j.b)],p)
if(t.x!=null&&i.e)k.push(s.$4$bold$valueColor(g,"None \u2014 paid on time",!0,D.AI))
else{o=i.f
n=o.length
if(n===0)k.push(s.$4$bold$valueColor(g,"None yet",!0,D.AI))
else{n=A.fb("Missed days ("+n+")",h,h,h,A.hn(h,B.tL,h,h,h,h,h,h,h,B.dG,h,h,10.5,h,B.eD,h,!0,h,h,h,h),h)
m=A.U(o).k("O<1,TY>")
o=A.A(new A.O(o,new C.fO0(),m),m.k("ak.E"))
B.d.u(k,A.a([new A.h4(h,4,h),n,new A.h4(h,6,h),new C.bbh(5,5,new C.bbi(),o)],p))}}o=B.a.i(t.y)
if(o.length!==0)B.d.u(k,A.a([new A.h4(h,8,h),s.$2("Notes",o)],p))
f=A.a([f,new A.h4(h,8,h),w,new A.h4(h,3,h),v,new A.h4(h,16,h),u,new A.h4(h,10,h),A.mb(h,A.zz(k,B.yT,B.lO),h,new A.lb(h,new A.qg(q,q,q,q),r,B.i7,h),h,h,B.amZ,1/0)],p)
w=j.a
if(w!=null){v=new A.oc(B.Kf,1,B.l7)
B.d.u(f,A.a([new A.h4(h,16,h),A.fb("Debtor signature",h,h,h,A.hn(h,B.tL,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eD,h,!0,h,h,h,h),h),new A.h4(h,6,h),A.mb(h,new A.IR(w,B.YL,h,h),h,new A.lb(h,new A.qg(v,v,v,v),A.w7(6),B.i7,h),82,h,B.Pd,1/0)],p))}f.push(new A.h4(h,18,h))
if(t.x!=null)w=i.e?"Payment was received on time.":"Payment was received after one or more missed days (shown in red)."
else w="This debt is still unpaid. Missed days appear in red when the due date has passed."
f.push(A.fb(w,h,h,h,D.fI4,h))
f.push(new A.h4(h,18,h))
f.push(A.xK(A.fb("NGMY.ORG",h,h,h,A.hn(h,D.AI,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eD,h,!0,1.8,h,h,h),h)))
return f},
$S:356}
C.fO0.prototype={
$1(d){var w=null,v=new A.oc(D.Kg,0.7,B.l7),u=A.w7(999)
return A.mb(w,A.fb(C.xp(d,!1),w,w,w,A.hn(w,D.Kg,w,w,w,w,w,w,w,B.dG,w,w,9.5,w,B.eD,w,!0,w,w,w,w),w),w,new A.lb(w,new A.qg(v,v,v,v),u,B.i7,w),w,w,D.bK1,w)},
$S:1969}
C.c9h.prototype={
$1(d){var w=null,v=B.bB.j(0.08),u=A.p(999),t=A.M(B.bB.j(0.28),B.r,1)
return A.r(w,A.c(C.xp(d,!1),w,w,w,w,w,w,D.fPd,w,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,w,B.fg,w,w,w)},
$S:1970}
C.h0s.prototype={
$1(d){var w=null,v=A.aH(d,B.c3,x.w).w,u=A.p(26),t=A.aK(w,w,w,w,E.atL,w,w,w,new C.h0p(d),w,w,w,w,w,B.cu),s=this.a,r=this.b,q=B.c.j(0.28),p=x.p
return A.eW(w,B.L,new A.cV(new A.b_(0,380,0,v.a.b*0.9),A.aI(!1,B.a4,!0,u,new A.C(B.a1f,A.x(A.a([new A.bJ(B.a9,w,w,t,w),new A.cZ(1,B.cb,A.cf(A.x(A.a([new A.dS(new C.b0q(r,w),s),B.Y,A.B(A.a([A.E(A.eh(B.zW,w,D.hfw,new C.h0q(s,r,d),A.dq(w,w,w,w,w,w,w,w,w,B.c,w,w,B.fl,w,new A.bc(A.p(14),B.a1),new A.ay(q,1,B.r,-1),w,w,w,w)),1),B.aa,A.E(A.dp(B.a4v,w,D.hc2,new C.h0r(r,d),A.br(B.b5,w,w,w,B.c,w,B.fl,w,new A.bc(A.p(14),B.a1),w,w,w)),1)],p),B.m,w,B.e,B.j,0,w,w)],p),B.m,w,B.e,B.O,0,B.p),B.t,w,B.y,w,w,w,w,w,B.ah),w)],p),B.m,w,B.e,B.O,0,B.p),w),B.f,B.aD,0,w,w,w,w,w,B.aj),w),w,w,0,B.ao3,w,B.dh,w,w,w)},
$S:46}
C.h0p.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h0q.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:m=$.aU.aB$.x.h(0,t.a)
m=m==null?null:m.gbg()
x.az.a(m)
if(m==null){w=1
break}w=4
return A.b(m.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h5),$async$$0)
case 3:s=e
if(s==null){w=1
break}r=J.eO(B.dH.gaT(s))
m=t.b
q=B.a.i(m.b)
p=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
o=A.aF(q,p,"_")
if(o.length>32)o=B.a.aw(o,0,32)
w=5
return A.b(A.rB(r,"ngmy_cashier_receipt_"+(o.length===0?m.a:o)+".png"),$async$$0)
case 5:n=e
m=t.c
if(m.e!=null)m.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(n,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.h0r.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.fVl(u.a),$async$$0)
case 2:t=e
s=u.b
if(s.e!=null){s=s.L(x.q).f
s.T(A.b6(null,null,null,null,null,B.t,null,A.c(t?"Print dialog opened.":"Could not print receipt.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))}return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.h0k.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.b
return A.eW(w,B.aD,A.x(A.a([new A.C(D.bFs,A.B(A.a([A.E(A.c(this.a,w,w,w,w,w,w,B.o9,w,w,w),1),A.aK(w,w,w,w,B.lK,w,w,w,new C.h0i(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),w),new A.cZ(1,B.cb,new A.C(B.ew,A.bB(A.p(14),A.hb(t,B.A,w,w,B.cp,B.dP,!1,w,!1,w,w),B.ap),w),w),new A.C(B.OW,new A.a6(1/0,w,A.dp(B.nU,w,D.aZ9,new C.h0j(t,this.c,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w),w)],u),B.m,w,B.e,B.O,0,B.p),w,w,w,B.P6,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:46}
C.h0i.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h0j.prototype={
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
C.h0w.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.a,s=this.b
return A.eW(w,B.aD,new A.C(D.bFA,A.x(A.a([A.B(A.a([D.bLb,A.aK(w,w,w,w,B.lK,w,w,w,new C.h0u(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),B.Q,new A.dS(A.bB(A.p(14),A.r(w,A.b4(w,w,w,new C.bdy(s.ax,w),B.aw),B.f,B.c,w,w,w,200,w,w,w,w,w,1/0),B.ap),t),B.ad,new A.a6(1/0,w,A.dp(B.nU,w,D.aZ9,new C.h0v(t,s,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w)],u),B.m,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(v,B.a1),w)},
$S:46}
C.h0u.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h0v.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=$.aU.aB$.x.h(0,t.a)
n=n==null?null:n.gbg()
x.az.a(n)
if(n==null){w=1
break}w=4
return A.b(n.lG(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h5),$async$$0)
case 3:s=e
if(s==null){w=1
break}n=t.b
r=B.a.i(n.b)
q=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
p=A.aF(r,q,"_")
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
C.fHN.prototype={
$1(d){return d.a===this.a},
$S:258}
C.dPE.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dPp.prototype={
boe(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:q=u.b
p=q.c
p.toString
t=q.a.d.a?B.ei:B.c
s=u.a
w=2
return A.b(A.bW(t,null,new C.dPs(s,q,e),p,!0,!0,!1,B.KC,!1,!1,x.N),$async$$2)
case 2:r=g
if(r!=null)d.$1(new C.dPt(s,r))
return A.h(null,v)}})
return A.i($async$$2,v)},
$2(d,e){return this.boe(d,e)},
$S:1971}
C.dPs.prototype={
$1(d){var w,v=null,u=this.c===B.xy,t=u?D.dz2:D.duk
u=u?"Male":"Female"
w=this.b
u=A.c("Choose "+u.toLowerCase()+" icon",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.aQ:B.aD,v,v,v,v,v,v,v,v,15,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return A.bo(!0,new A.C(D.bGg,A.x(A.a([u,B.at,A.c("Default is already set \u2014 pick another if you want.",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.bs:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad,A.jg(!0,v,v,B.y,D.fyP,new C.dPr(this.a,w,t,d),t.length,v,B.eg,B.ah,!0)],x.p),B.al,v,B.e,B.O,0,B.p),v),!0,!1,B.ae,!0,!0)},
$S:27}
C.dPr.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.c[e],q=r===t.a.e,p=A.p(14)
if(q)w=B.cW.j(0.14)
else w=t.b.a.d.a?B.a_:B.aQ
v=A.p(14)
if(q)u=B.cW
else u=(t.b.a.d.a?B.bs:B.br).j(0.16)
u=A.M(u,B.r,q?1.6:1)
return A.aM(!1,p,!0,A.r(B.A,C.b0p(r,26),B.f,s,s,new A.q(w,s,u,v,s,s,B.o),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,new C.dPq(t.d,r),s,s,s,s,s,s,s)},
$S:198}
C.dPq.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.dPt.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dPn.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:89}
C.dPo.prototype={
$4(d,e,f,g){var w=this,v=null,u=x.X,t=A.cP(B.cn,e,v)
return new A.df(e,!1,A.iz(B.A,A.at(A.aI(!1,B.a4,!0,v,new A.e5(new C.dPm(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w),v),B.f,B.L,0,v,v,v,v,v,B.aj),v,v,v),v,new A.bj(t,new A.bp(0.96,1,u),u.k("bj<bO.T>"))),v)},
$S:34}
C.dPm.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aH(d,B.c3,x.w).w,i=l.b,h=i.a.d.a,g=h?B.ei:B.c,f=A.p(14),e=A.M((h?B.bs:B.br).j(0.16),B.r,1)
h=l.c==null
w=h?"Add person":"Edit"
w=A.E(A.c(w,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,16,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1)
v=A.p(8)
u=x.p
v=A.B(A.a([w,A.aM(!1,v,!0,new A.C(B.eC,A.W(B.cF,i.a.d.a?B.bs:B.br,k,k,k,20),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dP7(d),k,k,k,k,k,k,k)],u),B.m,k,B.e,B.j,0,k,k)
w=l.d
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a6,k,k,!0,k,k,k,k,k,k,k,k)
s=i.aVM("Name")
r=l.a
q=r.d==null?k:new C.dP8(r,l.e,a0)
p=A.p(20)
o=i.a.d.a?B.bt:B.nu
n=A.M(B.cW.j(0.35),B.r,1)
m=r.d
t=A.aQ(k,B.M,h,k,!0,B.t,k,A.aR(),w,k,k,k,k,k,2,s.aGA(new A.C(B.eN,A.aM(!1,p,!0,A.r(B.A,C.b0p(m==null?"\ud83d\udc64":A.fOT(r.e,m),18),B.f,k,k,new A.q(o,k,n,k,k,k,B.a7),k,34,k,B.ct,k,k,k,34),k,!0,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k),k)),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.l3,k,B.abX,k,k)
v=A.a([v,B.ad,t,B.Q,A.c("Gender (required)",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.ak,A.B(A.a([A.E(i.aWo("\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","Male",new C.dP9(r,a0),r.d===B.xy),1),B.aa,A.E(i.aWo("\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","Female",new C.dPe(r,a0),r.d===B.a8n),1)],u),B.m,k,B.e,B.j,0,k,k)],u)
if(r.d!=null)B.d.u(v,A.a([B.Q,new A.bJ(B.a5,k,k,A.iA(D.c0T,D.hdT,new C.dPf(r,l.e,a0),A.fO(k,k,k,k,k,k,k,k,k,k,k,B.cW,k,k,k,k,k,k,k,k,k,k,k,k,k,B.cu)),k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a6,k,k,!0,k,k,k,k,k,k,k,k)
s=A.a([new A.zL(A.ag("[0-9.]",!0,!1,!1,!1),!0,"")],x.aS)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.f,k,k,k,k,k,2,i.aVN("Amount","$ "),B.y,!0,k,!0,k,!1,k,B.am,k,k,s,k,k,B.eK,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.Y)
t=i.a.d.a
s=t?B.a_:B.aQ
q=A.p(10)
p=A.p(10)
o=A.p(10)
n=A.M((t?B.bs:B.br).j(0.22),B.r,1)
t=A.c("Pay by",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.a6,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
m=C.xp(r.a,!1)
v.push(A.aI(!1,B.a4,!0,q,A.aM(!1,p,!0,A.r(k,A.B(A.a([A.E(A.x(A.a([t,B.bD,A.c(m,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],u),B.B,k,B.e,B.j,0,B.p),1),D.bYA],u),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,n,o,k,k,B.o),k,k,k,k,B.bg,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dPg(r,d,a0),k,k,k,k,k,k,k),B.f,s,0,k,k,k,k,k,B.aj))
if(!h)B.d.u(v,A.a([B.Q,A.c("Extending keeps missed days already counted.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.r,k,k,k,k,k,2,i.aVM("Note (optional)"),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,2,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.ad)
v.push(A.c("Optional verification",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,12.5,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(A.c("ID photo, selfie, and signature from the person who owes you \u2014 all optional.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(i.b3X(r.b.length!==0,B.nK,new C.dPh(r,i,a0),new C.dPi(r,a0),"Upload from gallery","ID photo"))
v.push(i.b3X(r.c.length!==0,D.bRM,new C.dPj(r,i,d,a0),new C.dPk(r,a0),"Camera or gallery","Selfie"))
v.push(B.Q)
t=l.w
v.push(new Av.a9h("Signature (optional)",t,new C.dPl(a0),new C.dPa(a0,t),new C.dPb(d,t,a0),k))
v.push(B.ay)
i=i.a.d.a
t=i?B.bs:B.br
s=(i?B.bs:B.br).j(0.28)
s=A.E(A.ec(E.aZ3,new C.dPc(d),A.dq(k,k,k,k,k,k,k,k,k,t,k,k,B.tb,k,new A.bc(A.p(10),B.a1),new A.ay(s,1,B.r,-1),k,k,k,k)),1)
t=A.br(B.cW,k,k,k,B.c,k,B.tb,k,new A.bc(A.p(10),B.a1),k,k,k)
v.push(A.B(A.a([s,B.aa,A.E(A.bS(A.c(h?"Save":"Update",k,k,k,k,k,k,B.vV,k,k,k),k,new C.dPd(r,w,d),t),1)],u),B.m,k,B.e,B.j,0,k,k))
return A.r(k,A.cf(A.x(v,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.f,k,new A.b_(0,1/0,0,j.a.b*0.88),new A.q(g,k,e,f,k,k,B.o),k,k,k,B.tf,B.jv,k,k,360)},
$S:163}
C.dP7.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dP8.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dP9.prototype={
$0(){return this.b.$1(new C.dP6(this.a))},
$S:0}
C.dP6.prototype={
$0(){var w=this.a
w.d=B.xy
w.e="\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dPe.prototype={
$0(){return this.b.$1(new C.dP5(this.a))},
$S:0}
C.dP5.prototype={
$0(){var w=this.a
w.d=B.a8n
w.e="\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dPf.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dPg.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(A.zn(null,u.b,A.cb(2020,1,1,0,0,0,0,0),null,s,A.cb(2100,1,1,0,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)u.c.$1(new C.dP4(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dP4.prototype={
$0(){var w=this.b
return this.a.a=A.cb(w.gcu(),w.gcs(),w.gcN(),0,0,0,0,0)},
$S:0}
C.dPh.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.QN(!1),$async$$0)
case 2:t=e
if(t!=null)u.c.$1(new C.dP3(u.a,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dP3.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dPi.prototype={
$0(){return this.b.$1(new C.dP2(this.a))},
$S:0}
C.dP2.prototype={
$0(){return this.a.b=""},
$S:0}
C.dPj.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.b
q=r.a.d.a?B.ei:B.c
w=3
return A.b(A.bW(q,null,new C.dP0(),t.c,!0,!0,!1,null,!1,!1,x.N),$async$$0)
case 3:p=e
if(p==null){w=1
break}w=4
return A.b(r.QN(p==="camera"),$async$$0)
case 4:s=e
if(s!=null)t.d.$1(new C.dP1(t.a,s))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.dP0.prototype={
$1(d){var w=null
return A.bo(!0,A.x(A.a([A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.atj,w,w,w,w,new C.dOV(d),!1,w,w,w,w,w,w,w,D.h4q,w,w,w),A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.ath,w,w,w,w,new C.dOW(d),!1,w,w,w,w,w,w,w,D.hb3,w,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),!0,!1,B.ae,!0,!0)},
$S:27}
C.dOV.prototype={
$0(){A.a8(this.a,!1).P("camera")
return null},
$S:0}
C.dOW.prototype={
$0(){A.a8(this.a,!1).P("gallery")
return null},
$S:0}
C.dP1.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dPk.prototype={
$0(){return this.b.$1(new C.dP_(this.a))},
$S:0}
C.dP_.prototype={
$0(){return this.a.c=""},
$S:0}
C.dPl.prototype={
$0(){return this.a.$1(new C.dOZ())},
$S:0}
C.dOZ.prototype={
$0(){},
$S:0}
C.dPa.prototype={
$0(){return this.a.$1(new C.dOY(this.b))},
$S:0}
C.dOY.prototype={
$0(){return B.d.a6(this.a)},
$S:0}
C.dPb.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(A.ajl(u.a,null,null,new C.dOX(u.c,t),t,"Debtor signature"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dOX.prototype={
$4(d,e,f,g){this.a.$1(new C.dOU(this.b,d))},
$S:444}
C.dOU.prototype={
$0(){var w=this.a
B.d.a6(w)
B.d.u(w,this.b)},
$S:0}
C.dPc.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPd.prototype={
$0(){var w=this
if(B.a.i(w.b.a.a).length===0){w.c.L(x.q).f.T(D.fDU)
return}if(w.a.d==null){w.c.L(x.q).f.T(D.fAN)
return}A.a8(w.c,!1).P(!0)},
$S:0}
C.dPH.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:89}
C.dPI.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=null,q=this.a,p=q.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bs:B.br).j(0.16),B.r,1)
p=A.c("Mark paid?",r,r,r,r,r,r,A.n(r,r,q.a.d.a?B.aQ:B.aD,r,r,r,r,r,r,r,r,16,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=this.b
v=w.b
u=A.Bw(w.c)
v=A.c(v+" \xb7 "+u,r,r,r,r,r,r,A.n(r,r,q.a.d.a?B.bs:B.br,r,r,r,r,r,r,r,r,13,r,r,B.a6,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
u=w.An(r).length
u=A.c("Missed days: "+u,r,r,r,r,r,r,A.n(r,r,w.An(r).length>0?B.bB:B.cW,r,r,r,r,r,r,r,r,12,r,r,B.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
q=q.a.d.a
w=q?B.bs:B.br
t=(q?B.bs:B.br).j(0.28)
s=x.p
return new A.df(e,!1,A.at(A.aI(!1,B.a4,!0,r,A.r(r,A.x(A.a([p,B.Q,v,u,B.ay,A.B(A.a([A.E(A.ec(B.qe,new C.dPF(d),A.dq(r,r,r,r,r,r,r,r,r,w,r,r,B.jt,r,new A.bc(A.p(10),B.a1),new A.ay(t,1,B.r,-1),r,r,r,r)),1),B.aa,A.E(A.bS(D.hbu,r,new C.dPG(d),A.br(B.cW,r,r,r,B.c,r,B.jt,r,new A.bc(A.p(10),B.a1),r,r,r)),1)],s),B.m,r,B.e,B.j,0,r,r)],s),B.al,r,B.e,B.O,0,B.p),B.f,r,r,new A.q(o,r,m,n,r,r,B.o),r,r,r,B.z7,B.Hh,r,r,300),B.f,B.L,0,r,r,r,r,r,B.aj),r,r,r),r)},
$S:34}
C.dPF.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPG.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dPB.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=new C.dPC(r),p=r.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bs:B.br).j(0.14),B.r,1),l=this.b,k=l.b
p=x.p
k=A.B(A.a([A.E(A.c(k,s,1,B.a2,s,s,s,A.n(s,s,r.a.d.a?B.aQ:B.aD,s,s,s,s,s,s,s,s,14,s,s,B.F,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1),A.c(A.Bw(l.c),s,s,s,s,s,s,D.fQK,s,s,s)],p),B.m,s,B.e,B.j,0,s,s)
w=A.kj((r.a.d.a?B.bs:B.br).j(0.12),s,1,s,s,s)
v=q.$3$icon$label$onTap(B.a3q,"View receipt",new C.dPu(r,d,l))
u=l.x!=null
t=u?B.pO:B.r0
u=u?"Mark unpaid":"Mark paid"
p=A.a([new A.C(D.bFx,k,s),w,v,q.$3$icon$label$onTap(t,u,new C.dPv(r,d,l)),q.$3$icon$label$onTap(B.D4,"Edit",new C.dPw(r,d,l))],p)
if(B.a.i(l.as).length!==0)p.push(q.$3$icon$label$onTap(B.nK,"View / download ID",new C.dPx(r,d,l)))
if(B.a.i(l.at).length!==0)p.push(q.$3$icon$label$onTap(D.bRL,"View / download selfie",new C.dPy(r,d,l)))
if(l.gaIm())p.push(q.$3$icon$label$onTap(B.a4l,"View / download signature",new C.dPz(r,d,l)))
p.push(q.$4$color$icon$label$onTap(B.bB,B.ex,"Delete",new C.dPA(r,d,l)))
p.push(B.at)
return A.bo(!0,new A.C(B.td,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,s,new A.q(o,s,m,n,s,s,B.o),s,s,s,s,s,s,s,s),s),!0,!1,B.ae,!0,!0)},
$S:27}
C.dPC.prototype={
$4$color$icon$label$onTap(d,e,f,g){var w,v=null
if(d==null)w=this.a.a.d.a?B.aQ:B.aD
else w=d
return A.aM(!1,v,!0,new A.C(B.fm,A.B(A.a([A.W(e,w,v,v,v,20),B.bc,A.c(f,v,v,v,v,v,v,A.n(v,v,w,v,v,v,v,v,v,v,v,14,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],x.p),B.m,v,B.e,B.j,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,g,v,v,v,v,v,v,v)},
$3$icon$label$onTap(d,e,f){return this.$4$color$icon$label$onTap(null,d,e,f)},
$S:1972}
C.dPu.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h0o(w,this.c)},
$S:0}
C.dPv.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Tp(this.c)},
$S:0}
C.dPw.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Eq(this.c)},
$S:0}
C.dPx.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bGW(w,v.as,"ngmy_cashier_id_"+v.a+".jpg","ID photo \xb7 "+u)},
$S:0}
C.dPy.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bGW(w,v.at,"ngmy_cashier_selfie_"+v.a+".jpg","Selfie \xb7 "+u)},
$S:0}
C.dPz.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h0t(w,this.c)},
$S:0}
C.dPA.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.QM(0,this.c)},
$S:0}
C.dPJ.prototype={
$1(d){return d.x==null},
$S:258}
C.dPK.prototype={
$1(d){return d.x!=null},
$S:258}
C.dPL.prototype={
$2(d,e){return d+e.c},
$S:1973}
C.dPM.prototype={
$0(){return this.a.bE3()},
$S:0}
C.dPD.prototype={
$0(){return this.a.agW(this.b)},
$S:0}
C.fIx.prototype={
$1(d){return d.a===this.a},
$S:z+34}
C.fIy.prototype={
$0(){return B.d.gH(D.a5B)},
$S:z+77}
C.di6.prototype={
$0(){var w=this.a
return w.l(new C.di4(w,this.b))},
$S:0}
C.di4.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.di5.prototype={
$0(){},
$S:0}
C.di7.prototype={
$0(){var w=this.a.gc2d()
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.fLs.prototype={
$1(d){return C.how(A.a4(d,x.N,x.z))},
$S:z+11}
C.fLt.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.fLu.prototype={
$2(d,e){var w=A.co(d.a,null),v=A.co(e.a,null)
if(w!=null&&v!=null)return B.n.aQ(w,v)
return d.d.aQ(0,e.d)},
$S:z+83}
C.fZY.prototype={
$1(d){return d.aj()},
$S:z+12}
C.h7k.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.fHE.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.bSh.prototype={
$2(d,e){var w=this.a.h(0,d),v=w==null?null:B.a.i(J.l(w)).toLowerCase()
return v!=null&&J.er(e,v)?v:null},
$S:1974}
C.h_z.prototype={
$1(d){var w=this
return new C.a07(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+54}
C.diM.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.diL(w,d))},
$S:z+80}
C.diL.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diA.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=v.e=!1
if(J.cM(u)?v.r>=J.aa(v.d):w)v.r=J.aa(v.d)-1},
$S:0}
C.dix.prototype={
$0(){var w=this.a
w.r=this.b-1
w.w=w.x
w.x=!1},
$S:0}
C.di8.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.di9.prototype={
$0(){var w=this.a
w.r=this.b
w.x=w.w=!0},
$S:0}
C.diB.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dih.prototype={
$1(d){var w=null,v=A.Q(d).ax.a===B.H,u=v?B.ei:B.c,t=A.c("Remove this page?",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),s=A.c("\u201c"+this.a.b+"\u201d will be deleted from this device.",w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dif(d),w,w),A.bS(B.xV,w,new C.dig(d),A.br(B.no,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,w,u,s,w,w,w,w,t,w)},
$S:18}
C.dif.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dig.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dii.prototype={
$0(){var w=this.a
w.w=!1
w.r=B.n.D(w.r-1,-1,999)},
$S:0}
C.diy.prototype={
$1(d){return d.a===this.a.y.a},
$S:z+13}
C.diz.prototype={
$0(){return B.d.gH(D.A7)},
$S:z+14}
C.did.prototype={
$1(d){var w=this.a,v=w.y,u=w.gzG(0),t=J.aa(w.d)
w=J.aa(w.d)===1?"page":"pages"
return new C.Un(v.Q,u,"Family Book \xb7 "+t+" "+w,null)},
$S:z+38}
C.die.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dij.prototype={
$1(d){var w=this.a,v=w.y,u=B.a.i(w.a.r)
if(u.length===0)u="Our Family Book"
return new C.a_E(v,u,J.aa(w.d),null)},
$S:z+40}
C.dik.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diK.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f
q===$&&A.d()
if(e===0)w=A.ax(s,new C.a_i(r.y,r.gzG(0),J.aa(r.d),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.diI(r),s,s,s,s,s,s,!1,B.a3)
else{w=e-1
v=J.t(r.d,w)
J.aa(r.d)
w=w===r.r&&r.w&&r.a.f
u=r.z
u===$&&A.d()
t=r.Q
t===$&&A.d()
t=new C.bcW(v,e,w,u,t,r.gbUx(),C.hF5(r.y.Q),r.gzG(0),s)
w=t}return A.c9(q,new C.diJ(r,e),new A.C(B.a1y,w,s))},
$S:1975}
C.diJ.prototype={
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
u.fW(v*3.141592653589793*0.5)
return A.fQ(B.a5,A.d1(e,B.h.D(1+v*0.5,0,1)),null,u,!0)},
$S:47}
C.diI.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJz(B.qK,B.iy)},
$S:0}
C.diu.prototype={
$0(){var w=this.a
return w.l(new C.dit(w))},
$S:0}
C.dit.prototype={
$0(){return this.a.w=!0},
$S:0}
C.div.prototype={
$0(){var w=this.a.c
w.toString
A.a8(w,!1).P(null)
return null},
$S:0}
C.dia.prototype={
$1(d){var w,v,u=null,t=A.p(26),s=E.kk.j(0.5),r=x.p,q=A.a([D.h3_,B.ad],r),p=this.a
if(B.a.i(p.a.x).length!==0){w=J.ca(p.d)?"Write this book":"Write a new book"
q.push(p.a_o(d,B.e7,w,J.ca(p.d)?"Choose English or Swahili, then describe the book":"A brand new book for your shelf. Choose English or Swahili, then describe it","write"))}if(p.a.f)q.push(p.a_o(d,I.ar6,"Fix or change something","Correct a word, rewrite a page, add to it, or redesign the cover","fix"))
if(J.cM(p.d)){r=A.a([],r)
w=this.b
v=w==="en"
if(v)r.push(new A.C(B.cx,A.c("Your book is in English.",u,u,u,u,u,u,A.n(u,u,D.kL.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
w=w==="sw"
if(w)r.push(new A.C(B.cx,A.c("Your book is in Swahili.",u,u,u,u,u,u,A.n(u,u,D.kL.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
if(w)r.push(p.a_o(d,O.asg,"Make my Swahili sound natural","A native-speaker editor rewrites every page so it reads like real Swahili","polish"))
if(!w)r.push(p.a_o(d,B.oH,"Translate my book to Swahili","Every page, from English into Kiswahili","sw"))
if(!v)r.push(p.a_o(d,B.oH,"Translate my book to English","Every page, from Swahili into English","en"))
B.d.u(q,r)}return A.eW(u,E.Cf,A.bo(!0,new A.C(B.wQ,A.x(q,B.B,u,B.e,B.O,0,B.p),u),!0,!1,B.ae,!0,!0),u,u,u,B.P9,u,B.dh,u,new A.bc(t,new A.ay(s,1.4,B.r,-1)),u)},
$S:46}
C.diw.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.din.prototype={
$1(d){var w=this.a,v=w.r>=0&&J.cM(w.d)
return new C.a09(v,J.cM(w.d),w.r+1,null)},
$S:z+44}
C.dio.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Cf,new A.kb(this.a,new C.dim(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:286}
C.dim.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.abB,Z.vN,A.E(A.c(e,w,w,w,w,w,w,B.jK,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:761}
C.dip.prototype={
$0(){return this.a.a=!1},
$S:51}
C.diq.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.dir.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dis.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.a
w=2
return A.b(C.BC(r.c,r.d,u.b),$async$$0)
case 2:r=s.a
t=u.c
w=3
return A.b(C.T_(r.c,r.d,t),$async$$0)
case 3:if(s.c!=null)s.l(new C.dil(s,t))
w=4
return A.b(s.ln(),$async$$0)
case 4:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dil.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.diD.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Cf,new A.kb(this.a,new C.diC(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:286}
C.diC.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.abB,Z.vN,A.E(A.c(e,w,w,w,w,w,w,B.jK,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:761}
C.diE.prototype={
$0(){return this.a.a=!1},
$S:51}
C.diF.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.diG.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.diH.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(C.BC(s.c,s.d,u.b),$async$$0)
case 2:w=3
return A.b(t.ln(),$async$$0)
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dib.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.bl7(B.qK,A8.OM)},
$S:0}
C.dic.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJz(B.qK,A8.OM)},
$S:0}
C.dky.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dkz.prototype={
$1(d){var w=this.a
return w.l(new C.dkx(w))},
$S:8}
C.dkx.prototype={
$0(){return this.a.e="page"},
$S:0}
C.dkA.prototype={
$1(d){var w=this.a
return w.l(new C.dkw(w))},
$S:8}
C.dkw.prototype={
$0(){return this.a.e="book"},
$S:0}
C.dkB.prototype={
$1(d){var w=this.a
return w.l(new C.dkv(w))},
$S:8}
C.dkv.prototype={
$0(){return this.a.e="cover"},
$S:0}
C.dkC.prototype={
$0(){var w=this.a
return w.l(new C.dku(w,this.b))},
$S:0}
C.dku.prototype={
$0(){var w=this.b
this.a.d.sb7(0,w)
return w},
$S:0}
C.dkD.prototype={
$0(){var w=this.a,v=B.a.i(w.d.a.a)
if(v.length===0)return
w=w.ga3q()
A.a8(this.b,!1).P(new A.brL(w,v))},
$S:0}
C.dj0.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dj_.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d,t=this.b.a
t=t==="main"?u:u+"~"+t
return new C.a05(v,t,u,w.e,w.f,w.r,w.w,null)},
$S:z+50}
C.dj4.prototype={
$1(d){return d.a===this.a},
$S:z+52}
C.dj3.prototype={
$1(d){var w,v=null,u=this.b,t=this.a.bba(u)
u=u.c
w=u===1?"page":"pages"
w=A.c("\u201c"+t+"\u201d and its "+u+" "+w+" will be deleted from this device.",v,v,v,v,v,v,B.hV,v,v,v)
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.dj1(d),v,v),A.bS(B.xV,v,new C.dj2(d),A.br(B.no,v,v,v,v,v,v,v,v,v,v,v))],x.p),v,v,E.Cf,w,v,v,v,v,D.h1M,v)},
$S:18}
C.dj1.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dj2.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dj5.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dj6.prototype={
$2(d,e){var w,v,u,t=null,s=(e.b-32-14)/2,r=A.a([],x.p)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)r.push(new A.a6(s,t,w[u],t))
return A.cf(A.bY(B.bE,r,B.bp,t,18,14),B.t,t,B.y,t,t,D.bGx,t,t,B.ah)},
$S:325}
C.diZ.prototype={
$0(){return this.a.RC(0,this.b)},
$S:0}
C.diY.prototype={
$0(){return this.a.R0(0,this.b)},
$S:0}
C.cQh.prototype={
$1(d){return d.a===this.a.c.a},
$S:z+13}
C.cQi.prototype={
$0(){return B.d.gH(D.A7)},
$S:z+14}
C.cQj.prototype={
$4(d,e,f,g){var w=null,v=A.p(e)
return A.bT(0,new A.C(d,new A.bQ(new A.q(w,w,A.M(this.a.j(f),B.r,g),v,w,w,B.o),B.bl,w,w),w),0,0,0)},
$S:1977}
C.d9k.prototype={
$1(d){return this.a.l(new C.d9j(this.b,this.c))},
$S:8}
C.d9j.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.d9J.prototype={
$1(d){return this.a.l(new C.d9w())},
$S:2}
C.d9w.prototype={
$0(){},
$S:0}
C.d9K.prototype={
$1(d){return this.a.l(new C.d9v())},
$S:2}
C.d9v.prototype={
$0(){},
$S:0}
C.d9L.prototype={
$0(){var w=this.a
return w.l(new C.d9u(w,this.b))},
$S:0}
C.d9u.prototype={
$0(){var w=this.a
return w.d=w.goQ().GO(this.b.a)},
$S:0}
C.d9M.prototype={
$0(){var w=this.a
return w.l(new C.d9t(w,this.b))},
$S:0}
C.d9t.prototype={
$0(){var w=this.a
return w.d=w.goQ().cNU(this.b)},
$S:0}
C.d9N.prototype={
$1(d){return this.a.l(new C.d9s())},
$S:2}
C.d9s.prototype={
$0(){},
$S:0}
C.d9O.prototype={
$0(){var w=this.a
return w.l(new C.d9r(w,this.b))},
$S:0}
C.d9r.prototype={
$0(){var w=this.a
return w.d=w.goQ().cNZ(this.b.a)},
$S:0}
C.d9P.prototype={
$1(d){var w=this.a
return w.l(new C.d9E(w,d))},
$S:6}
C.d9E.prototype={
$0(){var w=this.a
return w.d=w.goQ().cOT(this.b)},
$S:0}
C.d9Q.prototype={
$1(d){var w=this.a
return w.d=w.goQ().aGv(d)},
$S:2}
C.d9R.prototype={
$1(d){var w=this.a
return w.d=w.goQ().cO1(d)},
$S:2}
C.d9T.prototype={
$1(d){var w=this.a
return w.d=w.goQ().cOR(d)},
$S:2}
C.d9U.prototype={
$1(d){var w=this.a
return w.l(new C.d9D(w,d))},
$S:8}
C.d9D.prototype={
$0(){var w=this.a
return w.d=w.goQ().cOI(this.b)},
$S:0}
C.d9V.prototype={
$0(){var w=this.a,v=w.goQ(),u=B.a.i(w.gzG(0).a.a),t=B.a.i(w.gaDC().a.a)
u=v.bfS(B.a.i(w.gatm().a.a),t,u)
A.a8(this.b,!1).P(u)
return null},
$S:0}
C.bSr.prototype={
$1(d){this.a.f.sp(0,d.a/1e6)},
$S:7}
C.bSl.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bSk(w,d))},
$S:12}
C.bSk.prototype={
$0(){var w=this.a,v=w.db.length,u=Math.min(v,w.dx+2)
w.dx=u
if(u>=v){w.r.c=!1
this.b.a5(0)}},
$S:0}
C.bSu.prototype={
$0(){var w=this.a
w.dx=w.db.length
w.r.c=!1},
$S:0}
C.bSm.prototype={
$0(){var w=this.a
w.Q=D.b3D
w.aeu(1)
w.r.x=null},
$S:0}
C.bSn.prototype={
$0(){var w,v,u=this.a
if(u.c==null||u.Q!==D.b3D)return
w=new A.e6()
w.d_(u.as*13+u.a.e)
v=u.r
v.Q=3+w.aL(3)
v.z=D.d7x[w.aL(6)]
v.as=u.f.a+2.6},
$S:0}
C.bSq.prototype={
$0(){var w=this.a
w.Q=D.aec
w.aeu(2)
w.r.z=null},
$S:0}
C.bSp.prototype={
$0(){var w,v,u=this,t=u.a,s=t.fr=u.c
t.Q=D.hWc
t.aeu(3)
w=t.r
w.d=s
w.x="I say: "+t.gDk()[t.as].b[u.b]
t=t.f
w.y=t.a+2.2
v=u.d
w.Q=3+v.aL(3)
w.z=s?D.deL[v.aL(4)]:D.dBP[v.aL(3)]
w.as=t.a+2.8},
$S:0}
C.bSs.prototype={
$0(){var w=this.a
w.Q=D.b3E
w.CW=this.b
w.cy=1
w.aeu(4)
w.r.f=w.f.a+5},
$S:0}
C.bSt.prototype={
$0(){},
$S:0}
C.bSo.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSi.prototype={
$0(){return this.a.LR(this.b)},
$S:0}
C.bSj.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bTY.prototype={
$0(){var w=this
return w.a.RU(w.b,0,w.c,w.d)},
$S:0}
C.bTZ.prototype={
$0(){var w=this
return w.a.RU(w.b,3,w.c,w.d)},
$S:0}
C.bU_.prototype={
$0(){var w=this
return w.a.RU(w.b,1,w.c,w.d)},
$S:0}
C.bU0.prototype={
$0(){var w=this
return w.a.bTY(w.b,w.c,w.d)},
$S:0}
C.bU1.prototype={
$0(){var w=this
return w.a.RU(w.b,4,w.c,w.d)},
$S:0}
C.bU2.prototype={
$0(){var w=this
return w.a.RU(w.b,2,w.c,w.d)},
$S:0}
C.bU3.prototype={
$0(){var w=this
return w.a.RU(w.b,5,w.c,w.d)},
$S:0}
C.bU4.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:762}
C.bTX.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=D.a6O[d],p=q.a.X(0,new A.k(0,-q.b*1.2*124)),o=A.h9(r,B.cM,r,3,r,A.cY(r,r,r,r,r,r,r,r,r,D.fHK,e),B.a8,B.cg,r,B.e4,B.ci)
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
C.bSI.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.bSJ.prototype={
$2(d,e){var w=this.a,v=B.n.aQ(w.an7(d),w.an7(e))
if(v!==0)return v
return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.fvo.prototype={
$1(d){return d!==this.a&&B.a.i(d).length!==0},
$S:3}
C.h7a.prototype={
$2(d,e){if(e!=null)J.bR(this.a.bX(0,d,new C.h7b()),e)},
$S:z+66}
C.h7b.prototype={
$0(){return A.a([],x.J)},
$S:z+76}
C.h7c.prototype={
$1(d){return d!==this.a},
$S:3}
C.h7d.prototype={
$1(d){var w=d.a,v=this.a
return w!==v.a&&w!==this.b.a&&d.c===v.c},
$S:z+1}
C.h7e.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h79(this.c,d))},
$S:3}
C.h79.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.h7f.prototype={
$1(d){return d!==this.a},
$S:3}
C.h7g.prototype={
$1(d){return d!==this.a},
$S:3}
C.h7h.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h78(this.c,d))},
$S:3}
C.h78.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.fJ8.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return J.aa(w)>this.a.a},
$S:3}
C.fYT.prototype={
$1(d){return d.Q},
$S:z+15}
C.fYU.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.fEV.prototype={
$1(d){return this.a>=d.c},
$S:z+17}
C.fMo.prototype={
$1(d){return d.c>this.a},
$S:z+17}
C.bNs.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.h7B.prototype={
$2(d,e){return B.n.aQ(C.hAP(d),C.hAP(e))},
$S:229}
C.h7C.prototype={
$1(d){return d!==this.a},
$S:3}
C.fZu.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.bLz.prototype={
$0(){var w=this.a
w.ch=!0
w.b9q()},
$S:0}
C.bLu.prototype={
$0(){},
$S:0}
C.bLA.prototype={
$1(d){return d.f<=0},
$S:z+26}
C.bLs.prototype={
$0(){},
$S:0}
C.bLt.prototype={
$0(){},
$S:0}
C.bLy.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([A.bT(0,A.b4(u,u,u,new C.bdA(t,u),B.aw),0,0,0)],x.p)
if(t.dy.length!==0&&t.dx<t.fr){w=B.w.j(0.7)
v=A.p(14)
s.push(A.ao(u,A.r(u,A.c(t.dy,u,u,u,u,u,u,D.fPp,B.K,u,u),B.f,u,u,new A.q(w,u,u,v,u,u,B.o),u,u,u,u,B.bX,u,u,u),u,u,14,14,6,u))}return A.ax(B.c_,new A.an(B.a0,u,B.ac,B.t,s,u),B.y,!1,u,u,u,u,u,u,u,new C.bLv(t,e),u,u,u,u,u,u,u,new C.bLw(t,e),u,u,u,u,u,u,u,u,u,new C.bLx(t,e),u,u,u,u,!1,B.a3)},
$S:35}
C.bLv.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bLx.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:23}
C.bLw.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:17}
C.bLr.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.cro.prototype={
$0(){var w=this,v=w.a
v.ax=w.b
v.at=w.c.a+" is not a child of "+w.d+". Try someone else."},
$S:0}
C.crp.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.crn(w))},
$S:0}
C.crn.prototype={
$0(){return this.a.ax=-1},
$S:0}
C.crq.prototype={
$0(){var w=this,v=w.a
v.gj7()[w.b]=w.c
v.at=w.d.a+" is a child of "+w.e+". The branch grows!"},
$S:0}
C.crr.prototype={
$2(d,e){return d+e.c.length},
$S:z+29}
C.crs.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.crt.prototype={
$0(){},
$S:0}
C.cru.prototype={
$0(){var w=this.a
w.z=w.XW(++w.e)
w.Q=A.c7(w.gkV()[w.e].c.length,-1,!1,x.S)
w.y=0
w.at=""},
$S:0}
C.crk.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.crl.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=a3.b,h=a3.d,g=this.a,f=g.gj7().length,e=i/2,d=new C.crm(i,f,h),a0=g.as,a1=A.a0(a0).k("ba<2>")
a0=A.A(new A.ba(a0,a1),a1.k("K.E"))
a0=A.bT(0,A.c9(new A.hQ(a0),new C.crf(g,new A.k(e,56),f,d),j),0,0,0)
a1=this.b
w=g.gj7().length!==0&&!B.d.q(g.gj7(),-1)
v=x.p
e=A.a([a0,A.ao(j,new C.R2(a1.b,a1.a,76,w,j),j,j,e-50,j,4,j)],v)
for(a0=x.W,a1=x.dN,u=0;u<f;++u)e.push(new A.cS(d.$1(u).a-44,d.$1(u).b-48,j,j,j,j,new U.Nb(new C.crg(g,u),new C.crh(g,u),new C.cri(g,u),j,j,new A.b8("slot-"+u,a0),a1),j))
a1=g.at
if(a1.length!==0)e.push(A.ao(j,A.c(a1,j,j,j,j,j,j,A.n(j,j,B.a.q(a1,"not a child")?B.iD:B.be,j,j,j,j,j,j,j,j,13,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),B.K,j,j),j,j,0,0,h*0.76-6,j))
if(g.gj7().length!==0&&!B.d.q(g.gj7(),-1)){a0=g.e+1>=g.gkV().length?"See my result":"Next family"
g=A.at(C.ux(a0,g.gqC(g),B.cU,B.jh,D.fA),j,j,j)}else{a1=A.a([],v)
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
n=A.e0(B.A,new C.R2(n.b,o[u].a,62,!0,j),1.15,j,j)
s=g.z
if(s===$){s=g.z=g.XW(0)
o=s}else o=s
m=s[u]
l=o[u]
k=l.a
a1.push(new A.rp(new A.bp(0,p,t),new C.crj(),new U.EH(u,j,new C.R2(l.b,k,62,!1,j),new A.kK(0.25,new C.R2(m.b,k,62,!1,j),j),new A.mh(n,B.aj,!1,0,B.L,j,j,j,j,!0,B.f,B.a4,j,j),B.J,U.hEY(),!0,!0,j,j,j,j,j,j,!1,B.iM,j,new A.b8("chip-"+r,a0),w),B.b4,B.jg,j,new A.b8("t"+r+"-"+q,a0),v))}++u}g=A.bY(B.ha,a1,B.bp,j,6,8)}e.push(A.ao(0,g,j,j,0,0,j,j))
return new A.an(B.a0,j,B.ac,B.t,e,j)},
$S:64}
C.crm.prototype={
$1(d){return new A.k(this.a*(d+0.5)/this.b,this.c*0.62)},
$S:754}
C.crf.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.a([],x.g)
for(w=q.c,v=q.d,u=0;u<w;++u)o.push(v.$1(u))
v=A.a([],x.n)
for(t=q.a,s=t.as,u=0;u<w;++u){r=s.h(0,u)
if(r==null)r=p
else{r=r.x
r===$&&A.d()}v.push(r==null?0:r)}w=t.gj7().length!==0&&!B.d.q(t.gj7(),-1)
return A.b4(p,p,p,new C.bd4(q.b,o,v,w,p),B.aw)},
$S:57}
C.crh.prototype={
$1(d){return this.a.gj7()[this.b]===-1},
$S:z+30}
C.cri.prototype={
$1(d){return this.a.cRO(this.b,d.a)},
$S:z+31}
C.crg.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=this.b,s=u.gj7()[t]!==-1,r=A.p(18),q=e.length!==0?B.cU.j(0.3):B.L
if(s)w=v
else w=A.M(e.length!==0?B.cU:B.kn,B.r,2)
u=s?A.lB(new C.cre(),A.at(new C.R2(u.gaFW()[u.gj7()[t]].b,u.gaFW()[u.gj7()[t]].a,62,!1,v),v,v,v),B.mD,B.jg,v,v,new A.bp(0.3,1,x.X),x.i):D.bez
return A.db(v,u,v,v,B.b4,new A.q(q,v,w,r,v,v,B.o),B.a4,v,100,v,v,v,v,v,88)},
$S:1980}
C.cre.prototype={
$3(d,e,f){return A.e0(B.A,f,e,null,null)},
$S:108}
C.crj.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*24)*8*(1-e),0))},
$S:108}
C.cRl.prototype={
$1(d){return d>=1},
$S:119}
C.cGh.prototype={
$1(d){var w=this.a
if(w.c==null||w.as)return
if(w.f<w.gkV()[w.e].d.length)w.l(new C.cGg(w))},
$S:12}
C.cGg.prototype={
$0(){return this.a.f++},
$S:0}
C.cGp.prototype={
$0(){var w,v=this.a
v.as=!0
w=this.b
v.ay=w
v.r+=w;++v.w},
$S:0}
C.cGq.prototype={
$0(){var w=this.a,v=this.b
w.z.K(0,v)
w.Q=v},
$S:0}
C.cGr.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cGo(w))},
$S:0}
C.cGo.prototype={
$0(){return this.a.Q=-1},
$S:0}
C.cGs.prototype={
$0(){return this.a.f++},
$S:0}
C.cGt.prototype={
$0(){var w=this.a
w.at=!0
w.x=this.b},
$S:0}
C.cGu.prototype={
$0(){},
$S:0}
C.cGv.prototype={
$0(){var w=this.a;++w.e
w.f=1
w.z.a6(0)
w.as=!1
w.ay=0},
$S:0}
C.cGj.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.cGk.prototype={
$3(d,e,f){var w=null
return A.lB(new C.cGi(this.a,e),w,B.b4,B.hN,w,w,new A.bp(w,this.b,x.X),x.i)},
$S:1981}
C.cGi.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=B.cU.j(u.as?0.6:0.15)
t=A.a([new A.ad(0,B.I,t,B.J,u.as?40:18)],x.V)
w=this.b
return A.r(v,A.i9(new A.BM(new A.uU(B.w.j(e),B.Mz,v,B.Zc),H.bYd(A.b4(v,v,v,new C.aCd(u.gkV()[u.e].c,u.as,v),B.aw),new A.EM(w,w,B.X2)),v),B.ap),B.f,v,v,new A.q(v,v,v,v,t,v,B.a7),v,190,v,v,v,v,v,190)},
$S:1982}
C.cGl.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,14*(1-e))),e)},
$S:91}
C.cGm.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*22)*8*(1-e),0))},
$S:108}
C.cGn.prototype={
$0(){return this.a.bqA(this.b)},
$S:0}
C.f7e.prototype={
$1(d){var w=d.a/1e6,v=this.a,u=Math.min(0.05,w-v.anG$)
v.anG$=w
v.qq$.sp(0,w)
v.arA(u)},
$S:7}
C.fhw.prototype={
$1(d){var w=this.a,v=w.c.length,u=Math.min(v,w.d+2)
w.d=u
if(u>=v)d.a5(0)
w.a.$0()},
$S:12}
C.bTt.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bTs())},
$S:0}
C.bTs.prototype={
$0(){},
$S:0}
C.bTq.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.bTo.prototype={
$0(){},
$S:0}
C.bTp.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
if(p.c==null){w=1
break}s=p.x
r=p.gNr()
w=s+1>=r.length?3:5
break
case 3:q=C.bH7(p.gaqr(0),0,r.length)
p.l(new C.bTl(p,q))
o=p
w=6
return A.b(C.BW(p.a.d,q),$async$$0)
case 6:o.z=e
s=p.a
o=p
w=7
return A.b(C.BX(s.d,s.c.a,"school",p.gaqr(0)*10),$async$$0)
case 7:o.at=e
if(p.c!=null)p.l(new C.bTm())
w=4
break
case 5:p.l(new C.bTn(p))
p.gqJ().Wz(r[p.x].a)
case 4:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.bTl.prototype={
$0(){var w=this.a
w.as=!0
w.y=this.b},
$S:0}
C.bTm.prototype={
$0(){},
$S:0}
C.bTn.prototype={
$0(){return this.a.x++},
$S:0}
C.bTr.prototype={
$0(){return this.a.LR(this.b)},
$S:0}
C.bTk.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.f7f.prototype={
$0(){var w,v=this,u=v.a,t=46+Math.sin(u*3.1)*8,s=-90+Math.sin(u*4.3)*10,r=new A.k(t,s),q=v.b,p=v.d,o=p?C.hFb(u,1):0,n=v.e,m=n?0.9:0.3
if(n)n=Math.sin(u*9)*2
else n=p?Math.sin(u*4):0
w=p?r:D.EE
C.SY(q,D.eAS,0,0.2,-0.6,-0.2,null,w,D.ezB,v.c,o,n,1.2,m,0,u,-0.3)
if(p){u=v.f.X(0,new A.k(Math.sin(u*3)*14,Math.sin(u*2)*6))
$.T()
p=A.L()
p.r=D.GE.gp(0)
p.c=3
p.d=B.bF
q.ag(new A.k(372+1.2*t,470+1.2*s),u,p)}},
$S:0}
C.f7g.prototype={
$0(){var w=this.b,v=this.c,u=v?0.3:0
v=v?Math.max(0,Math.sin(w*1.7))*2:0
return C.SY(this.a,D.ezY,0,u,0.7,-0.5,null,null,D.K8,5,0,v,1.05,0.3,0,w,0.3)},
$S:0}
C.f7h.prototype={
$0(){var w=this.b,v=this.c?Math.max(0,Math.sin(w*1.9+1))*2.4:0
return C.SY(this.a,D.eBE,0,0,0.8,-0.5,null,null,D.K8,2,0,v,1.2,0.3,0,w,0.35)},
$S:0}
C.f7i.prototype={
$0(){var w=this,v=w.a.b.Q&&!w.d?0.5:0.1
return C.SY(w.b,D.eAM,0,v,-0.8,-0.5,null,null,D.K8,4,0,0,1.2,0.25,0,w.c,-0.35)},
$S:0}
C.f7j.prototype={
$0(){var w,v,u,t,s,r=this,q=r.a,p=q.b,o=p.Q&&!r.b&&p.w.length<=p.x
p=r.c
w=r.d
v=r.e
u=v?0.9:0.3
t=o?0.5:0
s=v?Math.sin(w*9)*2.4:0
if(o)v=new A.k(34,-122+Math.sin(w*5)*5)
else v=v?D.eAQ:D.EE
C.SY(p,D.eAg,0,t,0,-0.6,null,v,D.K8,3,0,s,1.3,u,0,w,0)
q=q.ccg(new A.k(222,455),9)
$.T()
w=A.L()
w.r=B.cU.gp(0)
p.ae(q,w)},
$S:0}
C.f7k.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:762}
C.bT6.prototype={
$2(d,e){return d+e},
$S:70}
C.bTh.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bTi.prototype={
$0(){return this.a.y=-1},
$S:0}
C.bTj.prototype={
$0(){var w,v,u=this,t=u.a,s=u.c
t.gj7()[u.b]=s
t.gj7()[u.d]=t.y
w=t.as
v=t.qq$
w.n(0,s,v.a+0.5)
w.n(0,t.y,v.a+0.5)
t.y=-1},
$S:0}
C.bTd.prototype={
$1(d){return d},
$S:96}
C.bTc.prototype={
$0(){var w,v,u=this.a
u.at=!0
w=this.b
u.ax=w
u.y=-1
v=u.qq$
if(w){++u.r
u.CW=v.a+3}else u.cx=v.a+1.6},
$S:0}
C.bTe.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.bTf.prototype={
$0(){},
$S:0}
C.bTg.prototype={
$0(){var w,v,u,t,s=this.a
s.z=s.Gh(++s.f)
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
C.bT8.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.bT9.prototype={
$2(d,e){var w=this.a
w=w.gkV()[w.f].e
return B.n.aQ(w[d],w[e])},
$S:70}
C.bTa.prototype={
$2(d,e){var w=null,v=C.hfs(new A.au(A.aO(1/0,e.a,e.b),A.aO(1/0,e.c,e.d))),u=this.a
return A.ax(B.c_,new A.dS(A.b4(w,w,w,new C.bkf(u,u.qq$),B.aw),w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bT7(u,v),w,w,w,w,!1,B.a3)},
$S:35}
C.bT7.prototype={
$1(d){var w,v,u,t=d.b,s=this.b,r=s.c,q=(t.b-s.b)/r
if(q>380&&q<760){w=this.a
v=w.gj7().length
u=B.n.D(B.h.bb((t.a-s.a)/r/450*v),0,v-1)
w.d1I(w.gj7()[u])}},
$S:23}
C.bTb.prototype={
$1(d){var w=this.a
return w.gkV()[w.f].d[d]},
$S:82}
C.dss.prototype={
$2(d,e){return 0},
$S:70}
C.bST.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bSS())},
$S:0}
C.bSS.prototype={
$0(){},
$S:0}
C.bSR.prototype={
$0(){},
$S:0}
C.bSL.prototype={
$0(){},
$S:0}
C.bSM.prototype={
$0(){},
$S:0}
C.bSQ.prototype={
$0(){var w=this.a
w.ax=this.c
w.r=D.Br},
$S:0}
C.bSP.prototype={
$1(d){var w=null,v=this.a.gqJ(),u=A.c(d,w,w,w,w,w,w,D.aXF,w,w,w),t=v.gbmY(0)
return A.ax(B.c_,A.x(A.a([u,B.bD,A.c(t+(v.d<v.c.length?"\u258d":""),w,w,w,w,w,w,D.aXT,w,w,w)],x.p),B.B,w,B.e,B.j,0,B.p),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v.gbsV(v),w,w,w,w,w,w,!1,B.a3)},
$S:117}
C.bSN.prototype={
$0(){return this.a.LR(this.b)},
$S:0}
C.bSO.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSK.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.e0X.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e0Y.prototype={
$1(d){return this.a},
$S:41}
C.e0Z.prototype={
$0(){var w=this.a
return w.d=w.gTs().bfk(this.b)},
$S:0}
C.e0V.prototype={
$1(d){return new C.Uo(this.a,null)},
$S:z+32}
C.e0W.prototype={
$1(d){return d.a===this.a.a},
$S:z+33}
C.e0U.prototype={
$1(d){var w=null,v=this.a.b
v=A.c('"'+(v.length===0?"Untitled":v)+'" will be removed for everyone in the family.',w,w,w,w,w,w,B.hV,w,w,w)
return A.es(A.a([A.bM(!1,E.aZa,w,w,!0,w,w,w,new C.e0S(d),w,w),A.bM(!1,D.h9_,w,w,!0,w,w,w,new C.e0T(d),w,w)],x.p),w,w,D.fA,v,w,w,w,w,D.fWW,w)},
$S:18}
C.e0S.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e0T.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e0R.prototype={
$0(){var w=null,v=this.a.c.L(x.q).f,u=this.b
return v.T(A.b6(w,w,w,w,w,B.t,w,A.c(u==null?"Not ready yet.":u,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
$S:0}
C.e1_.prototype={
$1(d){var w=this.a.f,v=w.h(0,d)
return(v==null?0:v)>0?"Best "+A.v(w.h(0,d)):"NEW"},
$S:13}
C.e10.prototype={
$0(){var w=this.a,v=this.b,u=C.bEZ(v,10,w.r,!1)
return w.uW(C.hox(w.a.d,"kahoot",u,w.gb72(),v.b,"Family Kahoot",v.a))},
$S:0}
C.e11.prototype={
$0(){var w=this.a
return w.uW(new C.amE(this.b,w.a.d,w.r,null))},
$S:0}
C.e12.prototype={
$0(){var w=this.a
return w.uW(new C.akL(this.b,w.a.d,w.r,null))},
$S:0}
C.e15.prototype={
$0(){var w=this.a
return w.uW(new C.avn(this.b,w.a.d,w.r,null))},
$S:0}
C.e16.prototype={
$0(){var w=this.a
return w.uW(new C.azm(this.b,w.a.d,w.r,null))},
$S:0}
C.e17.prototype={
$0(){var w=this.a
return w.uW(new C.amH(this.b,w.a.d,w.r,null))},
$S:0}
C.e18.prototype={
$0(){var w=this.a
return w.uW(new C.amL(this.b,w.a.d,w.r,null))},
$S:0}
C.e19.prototype={
$0(){var w=this.a
return w.uW(new C.amN(this.b,w.a.d,w.r,null))},
$S:0}
C.e1a.prototype={
$0(){var w,v=this.a,u=this.b,t=B.a.i(u.b)
if(t.length===0)t="Family game"
w=u.d2c()
return v.uW(C.hox(v.a.d,"creator_"+u.a,w,v.gb72(),"A game by the family",t,this.c.a))},
$S:0}
C.e1b.prototype={
$0(){return this.a.Pw(this.b)},
$S:0}
C.e1c.prototype={
$0(){return this.a.Yn(0,this.b)},
$S:0}
C.e13.prototype={
$0(){return this.a.Pw(null)},
$S:0}
C.e14.prototype={
$0(){return this.a.L(x.q).f.T(D.fAT)},
$S:0}
C.bT4.prototype={
$0(){var w=this.a
w.d=D.b2G
w.z=3},
$S:0}
C.bT5.prototype={
$1(d){var w=this.a
if(w.z<=1){d.a5(0)
w.aQt()}else w.l(new C.bT3(w))},
$S:12}
C.bT3.prototype={
$0(){return this.a.z--},
$S:0}
C.bSV.prototype={
$0(){var w=this.a
w.d=D.adT
w.y=-1
w.as=w.a.w[w.e].r},
$S:0}
C.bSW.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bSU(w))
if(w.as<=0){d.a5(0)
w.b6Z(-1)}},
$S:12}
C.bSU.prototype={
$0(){var w=this.a
return w.as=Math.max(0,w.as-0.1)},
$S:0}
C.bT0.prototype={
$0(){var w=this.b
w.y=this.c
w.Q=this.a.a
w.d=D.XK},
$S:0}
C.bT1.prototype={
$0(){return this.a.e++},
$S:0}
C.bSY.prototype={
$0(){var w=this.a
w.d=D.b2H
w.ay=this.b},
$S:0}
C.bSZ.prototype={
$0(){var w=this.a
w.ch=this.b
w.CW=this.c},
$S:0}
C.bT2.prototype={
$2(d,e){return B.n.aQ(e.b,d.b)},
$S:1983}
C.bT_.prototype={
$0(){return this.a.LR(this.b)},
$S:0}
C.bSX.prototype={
$0(){var w=this.a.c
w.toString
return A.a8(w,!1).hQ()},
$S:0}
C.bSv.prototype={
$0(){var w,v,u,t=this.a,s=t.a,r=$.aA()
s=A.a([new A.aw(new A.bh(s,B.b6,B.aN),r)],x.cF)
for(t=t.b,w=t.length,v=0;v<t.length;t.length===w||(0,A.H)(t),++v){u=t[v]
s.push(new A.aw(new A.bh(u,B.b6,B.aN),r))}return s},
$S:1984}
C.bSw.prototype={
$0(){return this.a.gDU().c.push(C.h9k(null,0,20,""))},
$S:0}
C.bSG.prototype={
$1(d){var w=null
return A.bC(w,new A.b7(4,A.p(12),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,B.dq,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.F6,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
$S:249}
C.bSF.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.gDU().c,m=this.b,l=n[m],k=o.cfq(l),j=B.c.j(0.06),i=A.p(18),h=A.M(B.aY,B.r,1),g=x.p,f=A.a([A.c("Question "+(m+1),p,p,p,p,p,p,D.Lx,p,p,p),B.b8],g)
if(n.length>1)f.push(A.aK(p,p,p,p,B.at5,p,p,p,new C.bSA(o,m),p,p,p,p,p,p))
n=J.a2(k)
m=this.c
f=A.a([A.B(f,B.m,p,B.e,B.j,0,p,p),A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,0),p,p,p,p,p,2,m.$1("The question"),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSB(l),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),B.Q],g)
for(w=x.fo,v=0;v<4;v=s){u=D.aF_[v]
t=D.aEI[v]
s=v+1
f.push(new A.C(B.f6,new A.c1(B.aK,B.e,B.j,B.m,p,B.p,p,0,A.a([A.c(u,p,p,p,p,p,p,new A.I(!0,t,p,p,p,p,22,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa,new A.bz(1,B.b7,A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,s),p,p,p,p,p,2,m.$1("Answer "+s),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSC(l,v),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),p),new AA.PE(v,l.c,new C.bSD(o,l),p,!1,D.lA,p,p,p,p,p,!1,!1,p,K.b3r,p,p,p,p,p,w)],g),p),p))}f.push(D.h1s)
f.push(B.ak)
n=A.a([D.fW3,B.aa],g)
for(r=0;r<3;++r){q=D.cgk[r]
n.push(new A.C(B.eN,A.iS(p,p,p,p,A.c(""+q+"s",p,p,p,p,p,p,p,p,p,p),p,new C.bSE(o,l,q),l.d===q,p,p,p,p),p))}f.push(A.B(n,B.m,p,B.e,B.j,0,p,p))
return A.r(p,A.x(f,B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(j,p,h,i,p,p,B.o),p,p,p,B.lF,B.bg,p,p,p)},
$S:156}
C.bSA.prototype={
$0(){var w=this.a
return w.l(new C.bSz(w,this.b))},
$S:0}
C.bSz.prototype={
$0(){return B.d.cO(this.a.gDU().c,this.b)},
$S:0}
C.bSB.prototype={
$1(d){return this.a.a=d},
$S:2}
C.bSC.prototype={
$1(d){this.a.b[this.b]=d
return d},
$S:2}
C.bSD.prototype={
$1(d){return this.a.l(new C.bSy(this.b,d))},
$S:154}
C.bSy.prototype={
$0(){var w=this.b
if(w==null)w=0
return this.a.c=w},
$S:0}
C.bSE.prototype={
$1(d){return this.a.l(new C.bSx(this.b,this.c))},
$S:8}
C.bSx.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2C.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qD()},
$S:0}
C.e2B.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qD()},
$S:0}
C.e2E.prototype={
$0(){var w=this,v=w.b
if(J.cM(v)||J.ca(w.a.d))w.a.d=v
w.a.e=!1},
$S:0}
C.e2F.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2G.prototype={
$0(){return this.a.e=!1},
$S:0}
C.e2A.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.e2D.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.e2I.prototype={
$0(){this.a.PS()
return null},
$S:0}
C.e2H.prototype={
$0(){return this.a.FI(this.b)},
$S:0}
C.e22.prototype={
$1(d){var w=null,v=this.a,u=A.c(v?"Make private?":"Make public?",w,w,w,w,w,w,w,w,w,w),t=A.c(v?"Private trees are only visible to the owner and invited collaborators.":"Public trees appear in Family Trees for every NGMY user (view only for others).",w,w,w,w,w,w,w,w,w,w),s=A.bM(!1,B.dF,w,w,!0,w,w,w,new C.e20(d),w,w),r=A.br(B.bW,w,w,w,w,w,w,w,w,w,w,w)
return A.es(A.a([s,A.bS(A.c(v?"Make private":"Make public",w,w,w,w,w,w,w,w,w,w),w,new C.e21(d),r)],x.p),w,w,w,t,w,w,w,w,u,w)},
$S:18}
C.e20.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e21.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e23.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.cOn(this.b)},
$S:0}
C.e1Y.prototype={
$1(d){var w=this,v=w.a
if(v.c!=null)v.aVZ(w.b,w.c,w.d)},
$S:7}
C.e1p.prototype={
$1(d){return d.a===this.a.a.w.a},
$S:z+3}
C.e1q.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1H.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
r=A
q=J
w=2
return A.b(C.Ht(t.a.c),$async$$0)
case 2:s=r.nM(q.dM(e,new C.e1F(t)))
if(s!=null&&t.c!=null)t.l(new C.e1G(t,s))
t.a.bU()
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.e1F.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e1G.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1I.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e1J.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1X.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=this.b
v.d=u.cPa(C.hFl(w),w)},
$S:0}
C.e1E.prototype={
$1(d){var w,v=this.a,u=v.d
u===$&&A.d()
w=v.a.c
return new C.WK(u,w,C.aRy(u,w),new C.e1D(v),null)},
$S:z+37}
C.e1D.prototype={
$1(d){return this.bol(d)},
bol(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
if(s.c==null){w=1
break}s.l(new C.e1C(s,d))
w=3
return A.b(s.uS(),$async$$1)
case 3:case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:552}
C.e1C.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.bfk(this.b)},
$S:0}
C.e1U.prototype={
$1(d){return d.as},
$S:z+1}
C.e1V.prototype={
$1(d){var w=this
return new A.e5(new C.e1T(w.a,w.b,w.c,w.d,w.e),null)},
$S:20}
C.e1T.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c.a,i=j?B.ei:B.c,h=A.p(26),g=A.M(B.bW.j(0.5),B.r,1.5),f=A.r(k,D.bWO,B.f,k,k,new A.q(B.bW.j(0.18),k,k,k,k,k,B.a7),k,42,k,k,k,k,k,42),e=A.c("Tree display settings",k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,18,k,k,B.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),d=l.b,a0=d.d
a0===$&&A.d()
w=x.p
a0=A.E(A.x(A.a([e,A.c(a0.b,k,1,B.a2,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,12.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],w),B.B,k,B.e,B.j,0,B.p),1)
f=A.B(A.a([f,B.bc,a0,A.aK(k,k,k,k,A.W(B.cF,j?B.bs:B.br,k,k,k,k),k,k,k,new C.e1N(a1),k,k,k,k,k,k)],w),B.m,k,B.e,B.j,0,k,k)
e=A.c("CHILDREN SHOWN UNDER EACH PARENT",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.u,k,k,!0,k,1,k,k,k,k,k,k),k,k,k)
a0=A.a([],w)
for(v=l.d,u=v.length,t=l.a,s=0;s<v.length;v.length===u||(0,A.H)(v),++s){r=v[s]
q=t.a===r?B.bW:B.bW.j(0.1)
p=new A.aL(20,20)
o=t.a===r
n=new A.ay(B.bW,o?2:1,B.r,-1)
m=r===0?"Show all":""+r
o=o?B.c:B.bW
a0.push(A.ax(k,A.db(k,A.c(m,k,k,k,k,k,k,new A.I(!0,o,k,k,k,k,14,B.u,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k,k,B.b4,new A.q(q,k,new A.bD(n,n,n,n),new A.bb(p,p,p,p),k,k,B.o),B.h2,k,k,k,k,B.Hf,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e1O(t,a2,r),k,k,k,k,k,k,!1,B.a3))}a0=A.bY(B.bE,a0,B.bp,k,8,8)
v=t.a
v=v===0?"Every child shows in the tree.":"Only "+v+' children show under a parent. The rest wait in a "+ more" dropdown.'
f=A.a([D.c7y,new A.C(D.bGW,f,k),new A.C(D.bGO,e,k),new A.C(B.tf,a0,k),new A.C(O.ao5,A.c(v,k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,12.5,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),k)],w)
e=l.e
if(e>0){a0=A.W(A6.aqR,j?B.bs:B.br,k,k,k,20)
v=e===1?"person":"people"
f.push(new A.C(D.bGQ,A.B(A.a([a0,B.ar,A.E(A.c(""+e+" hidden "+v,k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,k,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1),A.ay5(k,B.bW,k,k,!1,B.y,k,k,k,k,k,k,new C.e1P(d,a2),k,k,k,k,k,k,k,k,d.f)],w),B.m,k,B.e,B.j,0,k,k),k))}f.push(B.ay)
j=A.p(20)
e=A.a([new A.ad(0,B.I,B.ax.j(0.35),B.hT,12)],x.V)
f.push(A.ax(k,A.r(k,A.B(A.a([D.fWp,B.bc,D.bL8,D.bXt],w),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,k,j,e,D.cb2,B.o),k,k,k,B.ih,B.bH,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e1Q(t,a1),k,k,k,k,k,k,!1,B.a3))
f.push(new A.C(B.z5,A.B(A.a([A.E(A.ec(B.dF,new C.e1R(a1),k),1),B.ar,A.E(A.bS(N.aZC,k,new C.e1S(t,a1),A.br(B.bW,k,k,k,k,k,B.cB,k,k,k,k,k)),1)],w),B.m,k,B.e,B.j,0,k,k),k))
return A.bo(!0,A.r(k,A.cf(A.x(f,B.B,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.ap,k,k,new A.q(i,k,g,h,k,k,B.o),k,k,k,B.CB,k,k,k,k),!0,!1,B.ae,!0,!0)},
$S:80}
C.e1N.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1O.prototype={
$0(){return this.b.$1(new C.e1M(this.a,this.c))},
$S:0}
C.e1M.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.e1P.prototype={
$1(d){var w=this.a
w.l(new C.e1K(w,d))
this.b.$1(new C.e1L())},
$S:8}
C.e1K.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e1L.prototype={
$0(){},
$S:0}
C.e1Q.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIa(!0,w))
return null},
$S:0}
C.e1R.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1S.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIa(!1,w))
return null},
$S:0}
C.e1W.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cOZ(this.b.b)
w.r.a6(0)},
$S:0}
C.e1d.prototype={
$1(d){var w,v,u,t=this.a,s=t.d
s===$&&A.d()
s=C.ajw(s)
w=t.d
t=t.a
v=t.c
u=t.d
return C.hxI(t.e,this.b,null,t.f,t.r,null,s,"Add Member",w,u,v)},
$S:z+18}
C.e1e.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.f,x.P)
w.push(this.b)
v.d=u.aGr(w)},
$S:0}
C.e25.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return new C.aeU(this.b,w,this.c,null)},
$S:z+39}
C.e2_.prototype={
$1(d){var w=null,v=this.a.a,u=v?B.ei:B.c,t=A.p(20),s=A.W(B.lj,B.b3,w,w,w,36),r=A.c("Almost there",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.K,w,w),q=this.b,p=q?"To remove a shared family tree from this phone, first create your own family tree in NGMY.":"To remove a shared family tree, you also need an active Family Tree photo pass.",o=x.p
p=A.a([A.c(p,w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,14,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o)
if(this.c&&!q)B.d.u(p,A.a([B.ad,A.c("Photo access lets you upload member photos on trees you create. You can get it from any member profile when adding a photo.",w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o))
v=A.x(p,B.m,w,B.e,B.O,0,B.p)
return A.es(A.a([A.bS(D.hcG,w,new C.e1Z(d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w))],o),B.bb,w,u,v,w,s,w,new A.bc(t,B.a1),r,w)},
$S:18}
C.e1Z.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1f.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.e1g.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.e1h.prototype={
$1(d){return d.a},
$S:z+8}
C.e1i.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=l.d
k===$&&A.d()
w=A.a([],x.u)
for(v=m.b,u=v.length,t=m.c.a,s=m.d,r=0;r<v.length;v.length===u||(0,A.H)(v),++r){q=v[r]
p=q.a
if(p!==t){o=q.d
if(o===t)o=s
n=q.e
if(n===t)n=null
w.push(new C.ia(p,q.b,q.c,o,n,q.f,q.r,q.w,q.x,q.y,q.z,q.Q,q.as,q.at))}}l.d=k.aGr(w)},
$S:0}
C.e1m.prototype={
$1(d){var w,v,u,t,s=this.a,r=this.b,q=s.d
q===$&&A.d()
q=C.ajw(q)
w=A.U(q).k("X<1>")
q=A.A(new A.X(q,new C.e1k(r),w),w.k("K.E"))
w=s.d
v=s.a
u=v.c
t=v.d
return C.hxI(v.e,null,r,v.f,v.r,new C.e1l(s,r),q,"Member Profile",w,t,u)},
$S:z+18}
C.e1l.prototype={
$0(){return this.a.abJ(this.b)},
$S:0}
C.e1k.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
C.e1n.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.f
v=A.U(w).k("O<1,ia>")
w=A.A(new A.O(w,new C.e1j(this.b),v),v.k("ak.E"))
u.d=t.aGr(w)},
$S:0}
C.e1j.prototype={
$1(d){var w=this.a
return d.a===w.a?w:d},
$S:z+41}
C.e24.prototype={
$0(){var w=this.a
return w.d=w.e.pop()},
$S:0}
C.e1z.prototype={
$1(d){return d.length!==0},
$S:3}
C.e1A.prototype={
$1(d){var w=this
return new A.e5(new C.e1y(w.a,w.b,w.c,w.d),null)},
$S:20}
C.e1y.prototype={
$2(d,e){var w=this,v=null,u=w.b,t=u.a,s=t?B.ei:B.c,r=A.c("Collaborators",v,v,v,v,v,v,A.n(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,v,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q=x.p,p=A.a([A.c("Invited users can edit this tree and add members. QR/file recipients stay view-only.",v,v,v,v,v,v,A.n(v,v,t?B.bs:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad],q),o=w.c
if(o.length===0)p.push(A.c("No collaborators yet.",v,v,v,v,v,v,A.n(v,v,t?B.bs:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
else B.d.u(p,new A.O(o,new C.e1u(u,e,o),A.U(o).k("O<1,w>")))
p.push(B.Q)
u=w.d
p.push(A.aQ(v,B.M,!1,v,!0,B.t,v,A.aR(),u,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(12),B.dB),v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"friend@email.com",v,v,v,v,v,v,v,v,"Invite by email",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),B.y,!0,v,!0,v,!1,v,B.am,v,v,v,v,v,B.o6,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,B.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,B.a8,v,B.as,v,v,v,v))
p=A.x(p,B.al,v,B.e,B.O,0,B.p)
t=w.a
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.e1v(d),v,v),A.bS(B.LH,v,new C.e1w(t,u,o,e),A.br(B.bW,v,v,v,v,v,v,v,v,v,v,v)),A.bS(D.h_N,v,new C.e1x(t,u,o,d),A.br(B.b3,v,v,v,v,v,v,v,v,v,v,v))],q),v,v,s,new A.a6(360,v,p,v),v,v,v,v,r,v)},
$S:219}
C.e1u.prototype={
$1(d){var w=null
return A.dO(!1,B.ae,w,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,!1,w,w,w,w,w,w,w,A.c(d,w,w,w,w,w,w,A.n(w,w,this.a.a?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,A.aK(w,w,w,w,D.c4z,w,w,w,new C.e1t(this.b,this.c,d),w,w,w,w,w,w),w)},
$S:1985}
C.e1t.prototype={
$0(){return this.a.$1(new C.e1r(this.b,this.c))},
$S:0}
C.e1r.prototype={
$0(){return B.d.U(this.a,this.b)},
$S:0}
C.e1v.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e1w.prototype={
$0(){var w=this,v=w.b,u=B.a.i(v.a.a.toLowerCase())
if(u.length!==0&&!B.d.q(w.c,u)&&u!==B.a.i(w.a.a.c.toLowerCase())){w.d.$1(new C.e1s(w.c,u))
v.bQ(0,B.cy)}},
$S:0}
C.e1s.prototype={
$0(){return this.a.push(this.b)},
$S:0}
C.e1x.prototype={
$0(){var w=this,v=B.a.i(w.b.a.a.toLowerCase())
if(v.length!==0&&!B.d.q(w.c,v)&&v!==B.a.i(w.a.a.c.toLowerCase()))w.c.push(v)
A.a8(w.d,!1).P(!0)},
$S:0}
C.e1B.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cPF(this.b,D.uT,C.Hr(v,w.a.c))},
$S:0}
C.e2c.prototype={
$1(d){return d.as},
$S:z+1}
C.e2d.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.e2e.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
v=C.iwi(v)
return w.Xd(v==null?null:v.a)},
$S:0}
C.e2f.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.d
k===$&&A.d()
w=l.r
v=C.i6R(k,w,l.f)
u=v.d+32
t=v.e+32
k=v.a
if(k.gck(k)){k=A.aO(1/0,e.a,e.b)
s=A.aO(1/0,e.c,e.d)
l.cwL(new A.au(u,t),v.gblZ(),new A.au(k,s))}k=A.p(22)
s=this.b.a
r=s?D.d57:D.d2Y
q=A.M(s?B.dq:D.bmo,B.r,1)
p=A.p(22)
o=A.bT(0,A.b4(m,m,m,new C.bgk(s,m),B.aw),0,0,0)
n=Math.max(e.b,e.d)
return A.r(m,A.bB(p,new A.an(B.a0,m,B.ac,B.t,A.a([o,A.bT(0,A.wp(new A.R(n,n,n,n),new A.a6(u,t,new C.bhh(l.d,v,l.f,w,new C.e28(l),l.gcgA(),m),m),!1,3,0.2,l.w),0,0,0),A.ao(10,new C.bz5(s,new C.e29(l,e),new C.e2a(l,e),new C.e2b(l,e,u,t,v),m),m,m,m,10,m,m)],x.p),m),B.ap),B.f,m,m,new A.q(m,m,q,k,m,new A.ab(B.aZ,B.b1,B.x,r,m,m),B.o),m,m,m,Q.an4,m,m,m,m)},
$S:172}
C.e28.prototype={
$1(d){var w=this.a
w.l(new C.e26(w,d))},
$S:2}
C.e26.prototype={
$0(){var w=this.a.r,v=this.b
if(w.q(0,v))w.U(0,v)
else w.K(0,v)},
$S:0}
C.e29.prototype={
$0(){var w=this.b
return this.a.bdt(1.25,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e2a.prototype={
$0(){var w=this.b
return this.a.bdt(0.8,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e2b.prototype={
$0(){var w=this,v=w.b
return w.a.aVZ(new A.au(A.aO(1/0,v.a,v.b),A.aO(1/0,v.c,v.d)),new A.au(w.c,w.d),w.e.gblZ())},
$S:0}
C.e2g.prototype={
$0(){var w=this.a
return w.l(new C.e27(w))},
$S:0}
C.e27.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.e1o.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.d
s===$&&A.d()
w=2
return A.b(A.h0(new A.fS(s.c)),$async$$0)
case 2:t.z5("Tree code copied.")
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dja.prototype={
$1(d){var w=null,v=d.b,u=v.a,t=v.b
v=this.a
return A.ao(w,new C.bl6(u,C.hJN(v.c,u),new C.dj9(v,u),w),w,w,t.a-42,w,t.b,w)},
$S:z+42}
C.dj9.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
C.djb.prototype={
$1(d){var w=null,v=d.b,u=this.a
return A.ao(w,new C.bom(d.d,d.c,u.f.q(0,d.a),new C.dj8(u,d),u.w,w),w,w,v.a-42,w,v.b,w)},
$S:z+43}
C.dj8.prototype={
$0(){return this.a.r.$1(this.b.a)},
$S:0}
C.fIB.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nM(new A.cR(new A.X(v,new C.fIC(d),w.k("X<1>")),new C.fID(),w.k("cR<1,m>")))},
$S:z+19}
C.fIC.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fID.prototype={
$1(d){return d.a},
$S:z+8}
C.fIz.prototype={
$1(d){return d.d===this.a.a&&d.a!==this.b},
$S:z+1}
C.fIA.prototype={
$1(d){return d.b},
$S:z+8}
C.fIG.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nM(new A.cR(new A.X(v,new C.fIH(d),w.k("X<1>")),new C.fII(),w.k("cR<1,m>")))},
$S:z+19}
C.fIH.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fII.prototype={
$1(d){return d.a},
$S:z+8}
C.fIE.prototype={
$1(d){var w,v=A.ey([d.a],x.N),u=this.a,t=d,s=0
for(;;){w=t.d
if(!(w!=null&&u.am(0,w)&&v.K(0,w)))break
w=u.h(0,w)
w.toString;++s
t=w}return s},
$S:z+45}
C.fIF.prototype={
$1(d){return this.a.h(0,d.a)===this.b},
$S:z+1}
C.djd.prototype={
$0(){return this.a},
$S:z+46}
C.dju.prototype={
$1(d){return d!=null&&d.length!==0&&this.a.am(0,d)},
$S:475}
C.djm.prototype={
$2(d,e){var w=this.a.bX(0,d,new C.djn()),v=J.a2(w)
if(!v.q(w,e))v.K(w,e)},
$S:111}
C.djn.prototype={
$0(){return A.a([],x.s)},
$S:764}
C.djl.prototype={
$2(d,e){var w=this.a.h(0,d)
w=w==null?null:J.er(w,e)
return w===!0},
$S:263}
C.dje.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.djk.prototype={
$1(d){var w=d.d
return this.a.$1(w)&&w!==d.a},
$S:z+1}
C.djj.prototype={
$2(d,e){var w,v,u,t,s=this
if(!e.K(0,d))return 0
w=s.a
v=w.h(0,d)
v=J.aJ(v==null?D.DX:v)
u=1
while(v.A())u+=s.$2(v.gN(v).a,e)
v=s.b.h(0,d)
v=J.aJ(v==null?B.M:v)
while(v.A()){t=v.gN(v)
if(e.q(0,t))continue
e.K(0,t)
t=w.h(0,t)
t=J.aJ(t==null?D.DX:t)
while(t.A())u+=s.$2(t.gN(t).a,e)}return u},
$S:1988}
C.djf.prototype={
$1(d){return!this.a.$1(d)},
$S:z+1}
C.djo.prototype={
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
t=J.aJ(t==null?D.DX:t)
while(t.A()){r=t.gN(t)
if(r.a!==a9&&!B.d.aS(w,new C.djp(r)))w.push(r)}}B.d.bq(w,new C.djq(a8))
B.d.b_(w,new C.djr())
q=C.i6Q(a7.r,v,w,a7.w)
p=u?95:42
o=A.a([],x.d4)
n=A.a([],x.eU)
for(w=q.c,v=w.length,u=b0+1,m=0;m<w.length;w.length===v||(0,A.H)(w),++m){t=w[m].a
if(a8.q(0,t))continue
o.push(t)
n.push(a7.$2(t,u))}if(q.a){o.push(null)
n.push(A.a([D.f83],x.G))}a8=A.a([],x.s)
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
else a8.n(0,a9,new A.bru(a3,w))
i=n[a2]
for(f=0;f<i.length;){u=i[f]
a5=a3+u.a
a6=a3+u.b;++f
if(f<a1.length){u=a1[f]
a1[f]=new A.y(Math.min(u.a,a5),Math.max(u.b,a6))}else a1.push(new A.y(a5,a6))}}return a1},
$S:1989}
C.djp.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.djq.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
C.djr.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.djs.prototype={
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
$S:1990}
C.djt.prototype={
$1(d){return 16+d*156},
$S:157}
C.djc.prototype={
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
t.n(0,d,new C.GO(r,new A.k(e-53,v)))
s=s.h(0,u)
s.toString
t.n(0,u,new C.GO(s,new A.k(e+53,v)))}else{s=s.h(0,d)
s.toString
t.n(0,d,new C.GO(s,new A.k(e,v)))}t=o.r.h(0,d)
t=J.aJ(t==null?B.M:t)
s=o.w
while(t.A()){r=t.gN(t)
q=s.h(0,r)
o.$2(r,e+(q==null?0:q))}p=o.x.h(0,d)
if(p!=null){t=p.a
w=w.$1(n+1)
s=p.b
o.y.push(new C.L2(d,new A.k(e+t,w),s,s.length))}},
$S:200}
C.djg.prototype={
$2(d,e){var w=this.b,v=w.h(0,d).b
w=w.h(0,e).b
this.a.push(new C.aLk(new A.k(v.a,v.b+28),new A.k(w.a,w.b+28),!0,null))},
$S:111}
C.djh.prototype={
$1(d){return d.a===this.a},
$S:z+47}
C.dji.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:765}
C.djv.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:765}
C.djw.prototype={
$1(d){return Math.abs(d.a-this.a.a)<0.5},
$S:469}
C.djx.prototype={
$1(d){return Math.abs(d.a-this.a.a)},
$S:162}
C.djy.prototype={
$1(d){return d>=0.5},
$S:119}
C.fni.prototype={
$3(d,e,f){var w=null,v=A.p(10)
return A.fP(A.aM(!1,v,!0,new A.a6(38,38,A.W(d,this.a.c?B.c:B.cq,w,w,w,20),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),w,e,w,w,w)},
$S:1992}
C.eXX.prototype={
$1(d){var w=null,v=A.p(8),u=B.bW.j(0.12),t=A.p(8)
return new A.C(B.kr,A.aM(!1,v,!0,A.r(w,A.c("#"+d.Q+" "+d.b,w,4,w,w,w,w,D.fMe,B.K,w,w),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.a1X,w,w,1/0),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eXW(this.a,d),w,w,w,w,w,w,w),w)},
$S:z+48}
C.eXW.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.dxA.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dxz.prototype={
$1(d){var w=null,v=A.p(18),u=this.a
u=A.c("Delete "+(u.length===0?"this member":u)+"?",w,w,w,w,w,w,B.n9,B.K,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dxx(d),w,w),A.bM(!1,A.c("Delete",w,w,w,w,w,w,A.n(w,w,B.mP,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,!0,w,w,w,new C.dxy(d),w,w)],x.p),B.bb,B.CC,w,u,D.bHP,w,D.bJL,new A.bc(v,B.a1),w,w)},
$S:18}
C.dxx.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dxy.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dxJ.prototype={
$1(d){var w=this.a.a.d
w=w==null?null:w.a
return d.a!==w},
$S:z+1}
C.dxK.prototype={
$1(d){var w=this.a
return w.l(new C.dxI(w,d))},
$S:z+49}
C.dxI.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dxL.prototype={
$1(d){var w=null
return A.qW(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dxO.prototype={
$1(d){var w=this.a
return w.l(new C.dxH(w,d))},
$S:36}
C.dxH.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.dxN.prototype={
$1(d){var w=null
return A.qW(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dxP.prototype={
$1(d){var w=this.a
return w.l(new C.dxG(w,d))},
$S:36}
C.dxG.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dxQ.prototype={
$0(){var w=this.a
return w.l(new C.dxF(w))},
$S:0}
C.dxF.prototype={
$0(){var w=this.a
return w.at=Math.max(1,w.at-1)},
$S:0}
C.dxR.prototype={
$0(){var w=this.a
return w.l(new C.dxE(w))},
$S:0}
C.dxE.prototype={
$0(){return++this.a.at},
$S:0}
C.dxS.prototype={
$0(){var w=this.a
return w.l(new C.dxD(w))},
$S:0}
C.dxD.prototype={
$0(){return--this.a.ax},
$S:0}
C.dxT.prototype={
$0(){var w=this.a
return w.l(new C.dxC(w))},
$S:0}
C.dxC.prototype={
$0(){return++this.a.ax},
$S:0}
C.dxU.prototype={
$1(d){var w=this.a
return w.l(new C.dxB(w,d))},
$S:8}
C.dxB.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dxM.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dxV.prototype={
$3(d,e,f){var w,v,u,t,s,r=null,q=this.a,p=q.d===d,o=A.p(12)
if(p)w=B.bW.j(0.18)
else w=q.c.a?B.ei:B.c
v=A.p(12)
if(p)u=B.bW
else u=(q.c.a?B.eq:B.bO).j(0.85)
u=A.M(u,B.r,p?1.5:1)
if(p)t=B.bW
else t=q.c.a?B.bs:B.br
t=A.W(f,t,r,r,r,18)
if(p)s=B.bW
else s=q.c.a?B.bs:B.br
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,o,!0,A.db(r,A.x(A.a([t,B.at,A.c(e,r,r,r,r,r,r,A.n(r,r,s,r,r,r,r,r,r,r,r,11,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.m,r,B.e,B.j,0,B.p),r,r,B.b4,new A.q(w,r,u,v,r,r,B.o),B.eR,r,r,r,r,B.jt,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.dxW(q,d),r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
$S:z+51}
C.dxW.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.dy4.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cgj.prototype={
$2(d,e){return new A.bt(B.a.i(J.l(d).toLowerCase()),J.l(e),x.fK)},
$S:94}
C.cgq.prototype={
$1(d){return d.aj()},
$S:z+5}
C.cgr.prototype={
$2(d,e){var w=J.b9(e,new C.cgp(),x.a)
w=A.A(w,w.$ti.k("ak.E"))
return new A.bt(d,w,x.d2)},
$S:z+53}
C.cgp.prototype={
$1(d){return d.aj()},
$S:z+12}
C.cgl.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.cgm.prototype={
$1(d){return d.a.length!==0},
$S:z+3}
C.cgn.prototype={
$1(d){return C.how(A.a4(d,x.N,x.z))},
$S:z+11}
C.cgo.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.cgv.prototype={
$1(d){return new A.aIm(d.f.length,d.a,d.b)},
$S:z+55}
C.cgw.prototype={
$2(d,e){return B.a.aQ(d.c,e.c)},
$S:709}
C.cgs.prototype={
$1(d){return d.a===B.a.i(this.a)},
$S:z+3}
C.cgt.prototype={
$1(d){return d.cOA(C.Hr(d,this.a))},
$S:z+85}
C.e2p.prototype={
$1(d){return C.uy(d,this.a.a.c)},
$S:z+3}
C.e2q.prototype={
$0(){var w=this.a
w.d=this.b
w.e=this.c},
$S:0}
C.e2u.prototype={
$0(){var w=this.a
w.r=!0
w.f=this.b},
$S:0}
C.e2v.prototype={
$0(){var w=this.a
w.r=!1
w.f=null},
$S:0}
C.e2m.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b21(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zH("No family trees to export yet.")
w=1
break}r=s.a
w=4
return A.b(M.r7(r.c,r.e),$async$$0)
case 4:s.zH(p)
w=5
return A.b(s.KT(),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2n.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b21(r.d,q,r.e,t.b),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zH("Could not export this tree.")
w=1
break}r=s.a
w=4
return A.b(M.r7(r.c,r.e),$async$$0)
case 4:s.zH(p)
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2o.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
n=o.a
m=n.c
w=7
return A.b(C.WN(n.d,m,n.e,r.b),$async$$0)
case 7:q=e
if(o.c==null){w=1
break}if(q==null){o.zH("No family trees found in that backup.")
w=1
break}o.a.w.$0()
if(q.c)o.zH("Restored "+q.a+" members on this phone (view only). Creator cloud data was not duplicated.")
else{n=q.a
m=q.b
l=q.b===1?"":"s"
o.zH("Restored "+n+" members across "+m+" tree"+l+".")}w=8
return A.b(o.KT(),$async$$0)
case 8:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.ac(j)
o=r.a
if(o.c==null){w=1
break}o.zH(B.a.ey(J.l(p),"StateError: ",""))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
C.e2t.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b20(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
r=s.c
if(r==null){w=1
break}if(p==null){s.zH("No family trees to share yet, or cloud is unavailable.")
w=1
break}w=4
return A.b(A.a8(r,!1).cf(A.ek(new C.e2s(s,p),!0,null,x.H)),$async$$0)
case 4:s=s.a
w=5
return A.b(M.r7(s.c,s.e),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2s.prototype={
$1(d){var w=this.b
return new C.a15(this.a.a.c,w.b,w.a,w.c,null)},
$S:z+57}
C.e2r.prototype={
$1(d){return D.hQO},
$S:z+58}
C.e2x.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2y.prototype={
$1(d){var w=this.a
w=w.r?null:new C.e2w(w,d)
return new A.C(B.d7,new C.bhl(this.b,d.c,d.a,w,null),null)},
$S:1993}
C.e2w.prototype={
$0(){return this.a.YZ(this.b.b)},
$S:0}
C.e2h.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e2i.prototype={
$0(){return this.a.d=!0},
$S:0}
C.e2j.prototype={
$0(){return this.a.e=!0},
$S:0}
C.e2k.prototype={
$0(){return this.a.d=!1},
$S:0}
C.e2l.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2z.prototype={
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
C.dOL.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+59}
C.dOM.prototype={
$0(){return B.d.gH(D.a7e)},
$S:z+60}
C.dON.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c,t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
v=v.e
v===$&&A.d()
v=v.x
v===$&&A.d()
return A.b4(A.at(A.W(this.b.d,B.c.j(0.95),w,w,D.dcF,44),w,w,w),w,w,new C.bma(u,t,v,w),B.aw)},
$S:57}
C.h01.prototype={
$1(d){return A.pA(new C.h00(this.a,d),!1,0.72,0.92,0.45,!1,null)},
$S:139}
C.h00.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a,q=r?B.ei:B.c,p=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.tJ,24)],x.V),o=r?B.eq:B.bO
o=A.r(t,t,B.f,t,t,new A.q(o,t,t,A.p(99),t,t,B.o),t,4,t,t,t,t,t,40)
w=A.a([B.b3.j(0.25),B.bW.j(0.18)],x.O)
w=A.r(t,D.bZS,B.f,t,t,new A.q(t,t,t,A.p(12),t,new A.ab(B.a5,B.a9,B.x,w,t,t),B.o),t,40,t,t,t,t,t,40)
v=A.c("Choose a theme",t,t,t,t,t,t,A.n(t,t,r?B.aQ:B.aD,t,t,t,t,t,t,t,t,17,t,t,B.u,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
return A.r(t,A.x(A.a([B.Y,o,new A.C(E.aoa,A.B(A.a([w,B.bc,A.E(A.x(A.a([v,A.c("Animated thumbnails for construction, grocery, and more.",t,t,t,t,t,t,A.n(t,t,r?B.bs:B.br,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.j,0,B.p),1)],u),B.m,t,B.e,B.j,0,t,t),t),A.E(A.jg(!0,t,e,B.y,D.fyX,new C.h0_(this.b,s),20,B.anE,t,B.ah,!1),1)],u),B.m,t,B.e,B.j,0,B.p),B.f,t,t,new A.q(q,t,t,B.lx,p,t,B.o),t,t,t,t,t,t,t,t)},
$S:123}
C.h0_.prototype={
$2(d,e){var w=null,v=D.a7e[e],u=A.p(16),t=A.p(16),s=this.b.a,r=A.M(s?B.eq:B.bO,B.r,1),q=A.a([new A.ad(0,B.I,B.w.j(s?0.35:0.08),B.eI,8)],x.V),p=A.p(15),o=A.E(new C.a7X(v.a,!0,w),1),n=s?B.jQ:B.jS,m=A.c(v.b,w,1,B.a2,w,w,w,A.n(w,w,s?B.aQ:B.aD,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),l=x.p
return A.aI(!1,B.a4,!0,w,A.aM(!1,u,!0,A.eM(A.bB(p,A.x(A.a([o,A.r(w,A.x(A.a([m,A.c(v.c,w,1,B.a2,w,w,w,A.n(w,w,s?B.bs:B.br,w,w,w,w,w,w,w,w,10,w,w,B.a6,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],l),B.B,w,B.e,B.j,0,B.p),B.f,n,w,w,w,w,w,w,B.ju,w,w,w)],l),B.al,w,B.e,B.j,0,B.p),B.ap),w,new A.q(w,w,r,t,q,w,B.o),w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.h_Z(this.a,v),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)},
$S:87}
C.h_Z.prototype={
$0(){A.a8(this.a,!1).P("ngmy:thumb:"+this.b.a)
return null},
$S:0}
C.cpH.prototype={
$0(){return this.a.ahZ(this.b)},
$S:0}
C.h_p.prototype={
$1(d){return D.hLp},
$S:z+61}
C.h6T.prototype={
$1(d){var w=this
return new C.a2T(w.a,w.b,w.c,w.d,null)},
$S:z+62}
C.h_t.prototype={
$1(d){return new C.a_J(this.a,null)},
$S:z+63}
C.h_s.prototype={
$1(d){return D.hMr},
$S:z+64}
C.daH.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.daI.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.daG(w,d))},
$S:36}
C.daG.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.daJ.prototype={
$1(d){return this.a.Lv()},
$S:2}
C.daK.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.daD.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.daE.prototype={
$1(d){return this.a.Lv()},
$S:2}
C.daF.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cHX.prototype={
$0(){},
$S:0}
C.cI2.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cI3.prototype={
$0(){return this.a.aRj(-1)},
$S:0}
C.cI4.prototype={
$1(d){return this.a.l(new C.cI1())},
$S:2}
C.cI1.prototype={
$0(){},
$S:0}
C.cI5.prototype={
$0(){return this.a.aRj(1)},
$S:0}
C.cI6.prototype={
$1(d){return this.a.l(new C.cI0())},
$S:2}
C.cI0.prototype={
$0(){},
$S:0}
C.cI7.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.w===d,r=d==="other"?"Other":d
r=A.c(r,u,u,u,u,u,u,A.n(u,u,u,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=B.b3.j(0.2)
if(s)v=B.b3
else v=this.b.a?B.eq:B.bO
return A.uZ(u,u,B.b5,r,u,new C.cI_(t,d),B.wT,s,w,u,new A.ay(v,1,B.r,-1),B.cu)},
$S:1994}
C.cI_.prototype={
$1(d){var w=this.a
return w.l(new C.cHY(w,this.b))},
$S:8}
C.cHY.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cI8.prototype={
$1(d){return this.a.l(new C.cHZ())},
$S:2}
C.cHZ.prototype={
$0(){},
$S:0}
C.cI9.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fmO.prototype={
$1(d){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length!==0)A.a8(this.b,!1).P(w)},
$S:2}
C.fmP.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fmQ.prototype={
$0(){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0)return
A.a8(this.b,!1).P(w)},
$S:0}
C.fmM.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=q.a
v=w.d
u=w.f
t=q.gbDb()
w=w.e
s=A.p(B.n.D(v-1,0,v))
return A.b4(new A.C(D.bJK,new A.dS(A.r(r,q.a.c,B.f,r,r,new A.q(r,r,r,s,r,r,B.o),r,r,r,r,w,r,r,r),r),r),new C.byV(p,v,this.b.a,u,t,r),r,r,B.aw)},
$S:57}
C.fmN.prototype={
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
return A.aI(!1,B.a4,!0,p,A.aM(!1,v,!0,A.eM(D.eFw,r,new A.q(r,r,A.M(B.c.j(0.4),B.r,1.5),u,r,new A.ab(new A.dn(-1.2+t,-0.5),new A.dn(1.2-t,0.8),B.x,s,r,r),B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
$S:143}
C.fYG.prototype={
$1(d){return A.v(d.h(0,1))+","},
$S:61}
C.eV6.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eUY.prototype={
$0(){return this.a.e=!0},
$S:0}
C.eUZ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.eV4.prototype={
$1(d){var w={},v=this.a.d
v===$&&A.d()
w.a=v.c
return new A.e5(new C.eV3(w,this.b),null)},
$S:20}
C.eV3.prototype={
$2(d,e){var w=null,v=this.b.a,u=v?B.ei:B.c,t=A.p(20),s=A.c("Project thumbnail",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,17,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),r=this.a,q=x.p
return A.eW(w,u,new A.C(B.ao1,A.x(A.a([s,B.ak,A.c("Tap circle for themes \xb7 tap frame for gallery",w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ad,C.huz(new C.eV0(r,e),r.a),B.ay,A.B(A.a([A.E(A.ec(B.dF,new C.eV1(d),w),1),B.ar,A.E(A.bS(B.WX,w,new C.eV2(r,d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w)),1)],q),B.m,w,B.e,B.j,0,w,w)],q),B.al,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dh,w,new A.bc(t,B.a1),w)},
$S:104}
C.eV0.prototype={
$1(d){return this.b.$1(new C.eV_(this.a,d))},
$S:36}
C.eV_.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eV1.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eV2.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.eV5.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.U8(this.b)},
$S:0}
C.eUT.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.d,x.Q)
w.push(this.b)
v.d=u.bfq(w)},
$S:0}
C.eUX.prototype={
$1(d){return this.boJ(d)},
boJ(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.Mo(s.a.c,d),$async$$1)
case 3:s=s.c
if(s.e==null){w=1
break}A.kJ(s,d)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eUW.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.d
v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.eUV(this.b),v),v.k("K.E"))
u.d=t.bfq(w)},
$S:0}
C.eUV.prototype={
$1(d){return d.a!==this.a.a},
$S:z+22}
C.eV7.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kJ(this.b,w)},
$S:0}
C.eV8.prototype={
$1(d){return this.a.bHg(d,this.b)},
$S:z+67}
C.eUU.prototype={
$0(){return this.a.abI(this.b)},
$S:0}
C.h6G.prototype={
$1(d){return new C.afa(this.a,this.b,this.c,null)},
$S:z+68}
C.eVa.prototype={
$0(){return this.a.a10(this.b)},
$S:0}
C.eVb.prototype={
$0(){return this.a.Ry(this.b)},
$S:0}
C.eVc.prototype={
$0(){return this.a.FD(this.b)},
$S:0}
C.eVd.prototype={
$0(){return this.a.a11(this.b)},
$S:0}
C.eV9.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eUO.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eUP.prototype={
$0(){return this.a.e="Could not create QR. Check your connection and try again."},
$S:0}
C.eUQ.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eUS.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.d.qI(),$async$$0)
case 2:if(t.c!=null)t.l(new C.eUR(t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eUR.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.eVA.prototype={
$2(d,e){return d+e.gyh()},
$S:z+71}
C.eVw.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eVx.prototype={
$0(){return this.a.f=!1},
$S:0}
C.eVh.prototype={
$1(d){var w,v=null,u=this.a.a,t=u?B.ei:B.c,s=A.p(24),r=A.r(v,D.c_j,B.f,v,v,new A.q(B.aA.j(u?0.18:0.08),v,A.M(B.aA.j(0.28),B.r,1),v,v,v,B.a7),v,64,v,v,v,v,v,64),q=A.c("Clear all projects?",v,v,v,v,v,v,A.n(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,18,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),p=A.c("This permanently removes every worksheet project on this device. This cannot be undone.",v,v,v,v,v,v,A.n(v,v,u?B.bs:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,1.4,!0,v,v,v,v,v,v,v,v),B.K,v,v),o=u?B.aQ:B.aD
u=u?B.eq:B.bO
w=x.p
return A.eW(v,t,new A.C(B.Hr,A.x(A.a([r,B.aO,q,B.Q,p,B.dr,A.B(A.a([A.E(A.ec(B.qe,new C.eVf(d),A.dq(v,v,v,v,v,v,v,v,v,o,v,v,B.fl,v,new A.bc(A.p(14),B.a1),new A.ay(u,1,B.r,-1),v,v,v,v)),1),B.ar,A.E(A.bS(D.hgo,v,new C.eVg(d),A.br(B.aA,v,v,v,v,v,B.fl,v,new A.bc(A.p(14),B.a1),v,v,v)),1)],w),B.m,v,B.e,B.j,0,v,v)],w),B.m,v,B.e,B.O,0,B.p),v),v,v,v,v,v,B.dh,v,new A.bc(s,B.a1),v)},
$S:46}
C.eVf.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.eVg.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.eVq.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=l.a,j=k?B.ei:B.c,i=A.p(28),h=A.a([new A.ad(0,B.I,B.w.j(k?0.35:0.08),B.fP,28)],x.V),g=k?D.dkJ:Aw.a6s,f=x.p
g=A.r(m,A.x(A.a([A.r(m,m,B.f,m,m,new A.q(B.c.j(0.45),m,m,A.p(99),m,m,B.o),m,4,m,m,m,m,m,40),B.ay,D.fs7,B.at,new A.bJ(B.a5,m,m,A.c("Move worksheet projects between phones",m,m,m,m,m,m,A.n(m,m,B.c.j(0.82),m,m,m,m,m,m,m,m,12,m,m,B.cE,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m)],f),B.m,m,B.e,B.j,0,B.p),B.f,m,m,new A.q(m,m,m,m,m,new A.ab(B.aC,B.aG,B.x,g,m,m),B.o),m,m,m,m,E.ao8,m,m,1/0)
w=A.c("IMPORT PROJECT",m,m,m,m,m,m,A.n(m,m,k?B.bs:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
v=this.a
u=A.B(A.a([A.E(v.b8u(B.b2,B.jB,new C.eVn(v,d),l,"Camera import","Scan QR"),1),B.ar,A.E(v.b8u(B.cD,S.zP,new C.eVo(v,d),l,".json backup","Upload file"),1)],f),B.m,m,B.e,B.j,0,m,m)
t=A.c("DANGER ZONE",m,m,m,m,m,m,A.n(m,m,k?B.bs:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
s=A.p(16)
r=B.aA.j(k?0.14:0.06)
q=A.p(16)
p=A.M(B.aA.j(0.28),B.r,1)
o=A.r(m,D.bZE,B.f,m,m,new A.q(B.aA.j(0.12),m,m,A.p(12),m,m,B.o),m,m,m,m,B.bX,m,m,m)
n=A.c("Clear all projects",m,m,m,m,m,m,A.n(m,m,k?B.aQ:B.aD,m,m,m,m,m,m,m,m,m,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
n=A.E(A.x(A.a([n,A.c("Remove every project on this device",m,m,m,m,m,m,A.n(m,m,k?B.bs:B.br,m,m,m,m,m,m,m,m,12,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],f),B.B,m,B.e,B.j,0,B.p),1)
return A.bo(!0,new A.C(B.wO,A.r(m,A.x(A.a([g,new A.C(B.ao2,A.x(A.a([w,B.Y,u,B.bI,t,B.Y,A.aI(!1,B.a4,!0,m,A.aM(!1,s,!0,A.r(m,A.B(A.a([o,B.bc,n,A.W(B.eT,k?B.bs:B.br,m,m,m,m)],f),B.m,m,B.e,B.j,0,m,m),B.f,m,m,new A.q(r,m,p,q,m,m,B.o),m,m,m,m,B.bH,m,m,1/0),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.eVp(v,d,l),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)],f),B.B,m,B.e,B.j,0,B.p),m)],f),B.m,m,B.e,B.O,0,B.p),B.ap,m,m,new A.q(j,m,m,i,h,m,B.o),m,m,m,m,m,m,m,m),m),!0,!1,B.ae,!0,!0)},
$S:27}
C.eVn.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("scan"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVo.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("file"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVp.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.P8(u.c),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eVl.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=this.b,o=p.a,n=o?B.ei:B.c,m=A.p(24),l=A.a([new A.ad(0,B.I,B.w.j(o?0.35:0.08),B.f5,24)],x.V),k=o?B.eq:B.bO
k=A.r(q,q,B.f,q,q,new A.q(k,q,q,A.p(99),q,q,B.o),q,4,q,q,q,q,q,40)
w=A.p(12)
v=this.c
u=o?B.bs:B.br
u=A.bB(w,new A.a6(48,48,C.aSS(!0,A.p(12),48,R.PR,u,v.c,48),q),B.ap)
w=A.c(v.b,q,1,B.a2,q,q,q,A.n(q,q,o?B.aQ:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
t=v.d.length
v=A.Bw(v.gyh())
s=x.p
r=this.a
return A.bo(!0,new A.C(B.wO,A.r(q,A.x(A.a([B.Y,k,new A.C(D.ao_,A.B(A.a([u,B.bc,A.E(A.x(A.a([w,A.c(""+t+" items \xb7 "+v,q,q,q,q,q,q,A.n(q,q,o?B.bs:B.br,q,q,q,q,q,q,q,q,12,q,q,B.a6,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],s),B.B,q,B.e,B.j,0,B.p),1)],s),B.m,q,B.e,B.j,0,q,q),q),B.Ct,r.cqP(B.va,B.b3,new C.eVj(d),p,"QR code or backup file","Transfer project"),r.b5u(!0,B.ex,B.aA,new C.eVk(d),p,"Remove from this device","Delete project"),B.Y],s),B.m,q,B.e,B.O,0,B.p),B.f,q,q,new A.q(n,q,q,m,l,q,B.o),q,q,q,q,q,q,q,q),q),!0,!1,B.ae,!0,!0)},
$S:27}
C.eVj.prototype={
$0(){A.a8(this.a,!1).P("transfer")
return null},
$S:0}
C.eVk.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
C.eVm.prototype={
$1(d){return this.boK(d)},
boK(d){var w=0,v=A.j(x.H),u=this,t
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.Mo(t.a.c,d),$async$$1)
case 2:w=3
return A.b(t.wO(),$async$$1)
case 3:return A.h(null,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eVD.prototype={
$0(){var w=this.a
w.a.bU()
w.l(new C.eVC(w))},
$S:0}
C.eVC.prototype={
$0(){return this.a.r++},
$S:0}
C.eVE.prototype={
$0(){var w=this.a
return w.l(new C.eVB(w))},
$S:0}
C.eVB.prototype={
$0(){return this.a.r++},
$S:0}
C.eVe.prototype={
$0(){var w=this.a.c
w.toString
return A.kJ(w,null)},
$S:0}
C.eVi.prototype={
$0(){return this.a.ck6(this.b)},
$S:0}
C.eVz.prototype={
$0(){var w=this.a
return w.l(new C.eVy(w,this.b))},
$S:0}
C.eVy.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVt.prototype={
$0(){return this.a.wz("scan")},
$S:0}
C.eVu.prototype={
$0(){return this.a.wz("file")},
$S:0}
C.eVv.prototype={
$1(d){return this.a.cqQ(d,this.b)},
$S:z+72}
C.eVs.prototype={
$0(){return this.a.FG(this.b)},
$S:0}
C.eVr.prototype={
$0(){return this.a.a1v(this.b,this.c)},
$S:0}
C.cHi.prototype={
$2(d,e){return d+e.c*e.d},
$S:z+73}
C.cHh.prototype={
$1(d){return d.aj()},
$S:z+74}
C.cHf.prototype={
$1(d){return C.hQ4(A.a4(d,x.N,x.z))},
$S:z+75}
C.cHg.prototype={
$1(d){return d.a.length!==0},
$S:z+22}
C.fHu.prototype={
$1(d){return d.y===D.kT},
$S:z+3}
C.h7s.prototype={
$1(d){return C.aRy(d,this.a)},
$S:z+3}
C.fEU.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.bTA.prototype={
$1(d){return!d.as},
$S:z+1}
C.bTz.prototype={
$1(d){return d.aj()},
$S:z+23}
C.bTw.prototype={
$1(d){return C.hoy(A.a4(d,x.N,x.z))},
$S:z+24}
C.bTx.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bTy.prototype={
$1(d){return J.l(d)},
$S:14}
C.fuW.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.fqf.prototype={
$1(d){return C.he_(A.a4(d,x.N,x.z))},
$S:z+79}
C.fqg.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+10}
C.fqh.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.h_d.prototype={
$1(d){return J.l(d)},
$S:14}
C.h_e.prototype={
$1(d){return d.a},
$S:z+81}
C.h_f.prototype={
$1(d){return d.length!==0},
$S:3}
C.h_g.prototype={
$1(d){return B.d.q(this.a,d.a)},
$S:z+10}
C.h_h.prototype={
$1(d){return d.U8(null).aj()},
$S:z+82}
C.h7q.prototype={
$1(d){return d.a===this.a.a},
$S:z+10}
C.fHY.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.fLy.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.fLz.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fLA.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fLB.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fLC.prototype={
$1(d){return C.uy(d,this.a)},
$S:z+3}
C.h__.prototype={
$1(d){return C.uy(d,this.a)},
$S:z+3}
C.h7l.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.h7m.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.h7n.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fHF.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.fHG.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.h7w.prototype={
$1(d){return!d.as},
$S:z+1}
C.fH9.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.fHa.prototype={
$1(d){var w,v=this.a
if(d.d!==v)return!1
w=this.b
if(w!=null)if(w.e===d.a||d.e===v)return!1
return!0},
$S:z+1}
C.fHb.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.h6U.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.fMp.prototype={
$1(d){return d.Q},
$S:z+15}
C.fZT.prototype={
$1(d){var w=d.d
return w==null||w.length===0},
$S:z+1}
C.fLv.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.fLw.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fLx.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fZO.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fqY.prototype={
$1(d){return d.length!==0},
$S:3}
C.fqZ.prototype={
$1(d){return C.hoy(A.a4(d,x.N,x.z))},
$S:z+24}
C.fr_.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.fr0.prototype={
$1(d){return B.a.i(J.l(d).toLowerCase())},
$S:14}
C.fr1.prototype={
$1(d){return d.length!==0},
$S:3}
C.frf.prototype={
$2(d,e){return d.eQ(new C.frg(e))},
$S:1995}
C.frg.prototype={
$1(d){$.am.$1("[family_trees] "+this.a+" fetch: "+A.v(d))
return B.cc},
$S:1996}
C.frc.prototype={
$1(d){return C.ibR(d,this.a)},
$S:z+84}
C.frd.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fre.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fvH.prototype={
$1(d){return d.a},
$S:z+56}
C.fvI.prototype={
$1(d){return d.length!==0},
$S:3}
C.fvJ.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fyG.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fE6.prototype={
$1(d){return C.hAn(d,C.Hr(d,this.a))},
$S:z+5}
C.fE7.prototype={
$1(d){return C.hAo(d,C.Hr(d,this.a))},
$S:z+5};(function aliases(){var w=C.aCf.prototype
w.bwA=w.t
w=C.aAl.prototype
w.bwv=w.t
w=C.aHy.prototype
w.bwZ=w.t
w=C.aCg.prototype
w.bwB=w.t
w=C.aCi.prototype
w.bwC=w.t
w=C.aCj.prototype
w.bwD=w.t
w=C.aNH.prototype
w.bzl=w.t
w=C.aPJ.prototype
w.bBz=w.t
w=C.aPK.prototype
w.bBA=w.t})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._instance_0i,t=a.installInstanceTearOff,s=a._static_1
w(C.aF9.prototype,"gcnO","cnP",28)
var r
w(r=C.aCe.prototype,"gcgF","cgG",65)
v(r,"gaPz","OG",0)
v(r,"gcw6","C5",0)
v(r,"gbP5","Pm",0)
v(r,"gcKB","zI",0)
v(r,"gcpO","a2d",0)
v(r,"gbKs","P4",0)
v(r,"gbPt","Ys",0)
w(r,"gbUx","bUy",78)
v(r,"gbEL","B3",0)
v(C.aCh.prototype,"gcKx","Gt",0)
v(r=C.amF.prototype,"gbsX","bsY",2)
v(r,"gbsP","bsQ",2)
v(r,"gcLF","cLG",2)
u(r,"gqC","kO",0)
u(r=C.akM.prototype,"gf7","fZ",2)
w(r,"gchH","chI",27)
u(C.avo.prototype,"gqC","kO",0)
v(r=C.azn.prototype,"gcXk","cXl",2)
u(r,"gqC","kO",0)
u(C.aLq.prototype,"gbsV","bsW",2)
v(C.amO.prototype,"gCD","cLR",2)
u(r=C.amM.prototype,"gcMw","cMx",2)
u(r,"gqC","kO",0)
v(r=C.amI.prototype,"gbrO","brP",2)
v(r,"gcRM","cRN",2)
u(r=C.amK.prototype,"gf7","fZ",2)
u(r,"giN","cLa",2)
v(r=C.amG.prototype,"gcL_","cL0",2)
u(r,"gbqH","jA",2)
v(r=C.aFH.prototype,"gahB","wQ",0)
v(r,"gcjl","a1n",0)
v(r,"gaTJ","Ja",0)
v(r=C.aFE.prototype,"gcGr","a4q",0)
v(r,"gahB","wQ",0)
v(r,"gcu5","a2W",0)
v(r,"gcjg","b3M",2)
v(r,"gckj","a1B",0)
w(r,"gcgA","cgB",35)
v(r,"gbPn","Jf",0)
v(r,"gcHz","cHA",2)
v(r,"gc6o","a_c",0)
w(r,"gcf6","cf7",36)
v(r,"gcj6","cj7",2)
v(r=C.aE8.prototype,"gccj","R2",0)
v(r,"gcck","ccl",2)
v(r,"gbLY","abl",0)
v(r=C.aFG.prototype,"gbSX","YW",0)
v(r,"gc2k","Zz",0)
v(r,"gcAy","a3Q",0)
v(r,"gcwG","a3p",0)
v(C.aFF.prototype,"gcwn","ajl",0)
v(C.auC.prototype,"gcf4","a0Z",0)
v(C.aAY.prototype,"ga49","Lv",2)
v(C.aAX.prototype,"ga49","Lv",2)
v(C.azz.prototype,"ga49","Lv",2)
v(r=C.aH8.prototype,"gb4T","S2",0)
v(r,"gbDF","X7",0)
v(r,"gck7","ck8",2)
w(C.aH7.prototype,"gcfX","cfY",69)
t(C.aH9.prototype,"gaTE",0,0,null,["$1","$0"],["J9","bNd"],70,0,0)
s(C,"hIS","im6",23)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.aE,[C.aqj,C.uW,C.nJ,C.Iz,C.agm,C.KW,C.uX,C.bU5,C.tq,C.bpE,C.amX,C.aev,C.lM,C.bSH,C.auN,C.zJ,C.alu,C.N2,C.bb4,C.aaz,C.biq,C.agt,C.aAB,C.agh,C.aLq,C.L2,C.GO,C.bhj,C.aLk,C.arK,C.djz,C.mi,C.aVP,C.aVO,C.aTS,C.uk,C.rG,C.lX,C.ia,C.ld,C.aJi])
u(A.hv,[C.fQv,C.fQu,C.fQw,C.h_V,C.fCL,C.fCM,C.fCR,C.fO2,C.fO1,C.fO0,C.c9h,C.h0s,C.h0k,C.h0w,C.fHN,C.dPs,C.dPn,C.dPo,C.dP0,C.dOX,C.dPH,C.dPI,C.dPB,C.dPC,C.dPJ,C.dPK,C.fIx,C.fLs,C.fLt,C.fZY,C.h7k,C.fHE,C.h_z,C.diM,C.di8,C.dih,C.diy,C.did,C.dij,C.dia,C.din,C.dio,C.dim,C.diD,C.diC,C.dkz,C.dkA,C.dkB,C.dj_,C.dj4,C.dj3,C.cQh,C.cQj,C.d9k,C.d9J,C.d9K,C.d9N,C.d9P,C.d9Q,C.d9R,C.d9T,C.d9U,C.bSr,C.bSl,C.fvo,C.h7c,C.h7d,C.h7e,C.h79,C.h7f,C.h7g,C.h7h,C.h78,C.fJ8,C.fYT,C.fEV,C.fMo,C.bNs,C.h7C,C.fZu,C.bLA,C.bLv,C.bLx,C.bLw,C.crm,C.crh,C.cri,C.crg,C.cre,C.crj,C.cRl,C.cGh,C.cGk,C.cGi,C.cGl,C.cGm,C.f7e,C.fhw,C.bTd,C.bT7,C.bTb,C.bSP,C.e0Y,C.e0V,C.e0W,C.e0U,C.e1_,C.bT5,C.bSW,C.bSG,C.bSF,C.bSB,C.bSC,C.bSD,C.bSE,C.e2D,C.e22,C.e1Y,C.e1p,C.e1F,C.e1I,C.e1E,C.e1D,C.e1U,C.e1V,C.e1P,C.e1d,C.e25,C.e2_,C.e1f,C.e1g,C.e1h,C.e1m,C.e1k,C.e1j,C.e1z,C.e1A,C.e1u,C.e2c,C.e28,C.dja,C.djb,C.fIB,C.fIC,C.fID,C.fIz,C.fIA,C.fIG,C.fIH,C.fII,C.fIE,C.fIF,C.dju,C.djk,C.djf,C.djp,C.djq,C.djt,C.djh,C.djw,C.djx,C.djy,C.fni,C.eXX,C.dxz,C.dxJ,C.dxK,C.dxL,C.dxO,C.dxN,C.dxP,C.dxU,C.dxV,C.cgq,C.cgp,C.cgl,C.cgm,C.cgn,C.cgo,C.cgv,C.cgs,C.cgt,C.e2p,C.e2s,C.e2r,C.e2y,C.e2z,C.dOL,C.h01,C.h_p,C.h6T,C.h_t,C.h_s,C.daI,C.daJ,C.daE,C.cI4,C.cI6,C.cI7,C.cI_,C.cI8,C.fmO,C.fYG,C.eV4,C.eV0,C.eUX,C.eUV,C.eV8,C.h6G,C.eVh,C.eVq,C.eVl,C.eVm,C.eVv,C.cHh,C.cHf,C.cHg,C.fHu,C.h7s,C.fEU,C.bTA,C.bTz,C.bTw,C.bTx,C.bTy,C.fqf,C.fqg,C.h_d,C.h_e,C.h_f,C.h_g,C.h_h,C.h7q,C.fHY,C.fLy,C.fLz,C.fLB,C.fLC,C.h__,C.h7l,C.h7m,C.h7n,C.fHF,C.fHG,C.h7w,C.fH9,C.fHa,C.h6U,C.fMp,C.fZT,C.fLv,C.fLw,C.fZO,C.fqY,C.fqZ,C.fr_,C.fr0,C.fr1,C.frg,C.frc,C.frd,C.fvH,C.fvI,C.fyG,C.fE6,C.fE7])
u(A.av,[C.b0q,C.amD,C.aX5,C.a_i,C.bcW,C.R2,C.a7b,C.tO,C.IB,C.bhh,C.bl6,C.bz5,C.bom,C.aeT,C.bl5,C.aeS,C.bl4,C.aE9,C.aKn,C.aeU,C.GK,C.bhi,C.ae6,C.bhg,C.bhl,C.b0o,C.auC,C.afa])
u(A.mY,[C.bdy,C.beK,C.beB,C.aJc,C.bk7,C.bpD,C.aXa,C.bdA,C.aCd,C.bd4,C.btJ,C.bkf,C.bjF,C.bjM,C.bhk,C.bgk,C.bma,C.byV])
u(A.j1,[C.h0p,C.h0q,C.h0r,C.h0i,C.h0j,C.h0u,C.h0v,C.dPE,C.dPq,C.dPt,C.dP7,C.dP8,C.dP9,C.dP6,C.dPe,C.dP5,C.dPf,C.dPg,C.dP4,C.dPh,C.dP3,C.dPi,C.dP2,C.dPj,C.dOV,C.dOW,C.dP1,C.dPk,C.dP_,C.dPl,C.dOZ,C.dPa,C.dOY,C.dPb,C.dOU,C.dPc,C.dPd,C.dPF,C.dPG,C.dPu,C.dPv,C.dPw,C.dPx,C.dPy,C.dPz,C.dPA,C.dPM,C.dPD,C.fIy,C.di6,C.di4,C.di5,C.di7,C.diL,C.diA,C.dix,C.di9,C.diB,C.dif,C.dig,C.dii,C.diz,C.die,C.dik,C.diI,C.diu,C.dit,C.div,C.diw,C.dip,C.dir,C.dis,C.dil,C.diE,C.diH,C.dib,C.dic,C.dky,C.dkx,C.dkw,C.dkv,C.dkC,C.dku,C.dkD,C.dj0,C.dj1,C.dj2,C.dj5,C.diZ,C.diY,C.cQi,C.d9j,C.d9w,C.d9v,C.d9L,C.d9u,C.d9M,C.d9t,C.d9s,C.d9O,C.d9r,C.d9E,C.d9D,C.d9V,C.bSk,C.bSu,C.bSm,C.bSn,C.bSq,C.bSp,C.bSs,C.bSt,C.bSo,C.bSi,C.bSj,C.bTY,C.bTZ,C.bU_,C.bU0,C.bU1,C.bU2,C.bU3,C.h7b,C.fYU,C.bLz,C.bLu,C.bLs,C.bLt,C.bLr,C.cro,C.crp,C.crn,C.crq,C.crs,C.crt,C.cru,C.crk,C.cGg,C.cGp,C.cGq,C.cGr,C.cGo,C.cGs,C.cGt,C.cGu,C.cGv,C.cGj,C.cGn,C.bTt,C.bTs,C.bTq,C.bTo,C.bTp,C.bTl,C.bTm,C.bTn,C.bTr,C.bTk,C.f7f,C.f7g,C.f7h,C.f7i,C.f7j,C.bTh,C.bTi,C.bTj,C.bTc,C.bTe,C.bTf,C.bTg,C.bT8,C.bST,C.bSS,C.bSR,C.bSL,C.bSM,C.bSQ,C.bSN,C.bSO,C.bSK,C.e0X,C.e0Z,C.e0S,C.e0T,C.e0R,C.e10,C.e11,C.e12,C.e15,C.e16,C.e17,C.e18,C.e19,C.e1a,C.e1b,C.e1c,C.e13,C.e14,C.bT4,C.bT3,C.bSV,C.bSU,C.bT0,C.bT1,C.bSY,C.bSZ,C.bT_,C.bSX,C.bSv,C.bSw,C.bSA,C.bSz,C.bSy,C.bSx,C.e2C,C.e2B,C.e2E,C.e2F,C.e2G,C.e2A,C.e2I,C.e2H,C.e20,C.e21,C.e23,C.e1q,C.e1H,C.e1G,C.e1J,C.e1X,C.e1C,C.e1N,C.e1O,C.e1M,C.e1K,C.e1L,C.e1Q,C.e1R,C.e1S,C.e1W,C.e1e,C.e1Z,C.e1i,C.e1l,C.e1n,C.e24,C.e1t,C.e1r,C.e1v,C.e1w,C.e1s,C.e1x,C.e1B,C.e2d,C.e2e,C.e26,C.e29,C.e2a,C.e2b,C.e2g,C.e27,C.e1o,C.dj9,C.dj8,C.djd,C.djn,C.dje,C.eXW,C.dxA,C.dxx,C.dxy,C.dxI,C.dxH,C.dxG,C.dxQ,C.dxF,C.dxR,C.dxE,C.dxS,C.dxD,C.dxT,C.dxC,C.dxB,C.dxM,C.dxW,C.dy4,C.e2q,C.e2u,C.e2v,C.e2m,C.e2n,C.e2o,C.e2t,C.e2x,C.e2w,C.e2h,C.e2i,C.e2j,C.e2k,C.e2l,C.dOM,C.h_Z,C.cpH,C.daH,C.daG,C.daK,C.daD,C.daF,C.cHX,C.cI2,C.cI3,C.cI1,C.cI5,C.cI0,C.cHY,C.cHZ,C.cI9,C.fmP,C.fmQ,C.eV6,C.eUY,C.eUZ,C.eV_,C.eV1,C.eV2,C.eV5,C.eUT,C.eUW,C.eV7,C.eUU,C.eVa,C.eVb,C.eVc,C.eVd,C.eV9,C.eUO,C.eUP,C.eUQ,C.eUS,C.eUR,C.eVw,C.eVx,C.eVf,C.eVg,C.eVn,C.eVo,C.eVp,C.eVj,C.eVk,C.eVD,C.eVC,C.eVE,C.eVB,C.eVe,C.eVi,C.eVz,C.eVy,C.eVt,C.eVu,C.eVs,C.eVr])
u(A.ah,[C.aqw,C.Un,C.a05,C.a09,C.a07,C.a_E,C.amE,C.akL,C.avn,C.azm,C.amN,C.amL,C.amH,C.WK,C.amJ,C.Uo,C.arN,C.arH,C.a0O,C.arL,C.a15,C.a16,C.a7X,C.a_J,C.a_I,C.a_8,C.a2T,C.Gy,C.azs,C.auB,C.auv,C.auA,C.Pj])
u(A.ai,[C.aF9,C.bhb,C.aCe,C.bhA,C.aCh,C.beI,C.aCf,C.aAl,C.aHy,C.azn,C.aCj,C.aCi,C.aCg,C.bmw,C.amK,C.amG,C.aFH,C.aFE,C.aE8,C.aFG,C.aFF,C.bmx,C.aNH,C.aAY,C.aAX,C.azz,C.byY,C.aPJ,C.aPK,C.aH8,C.bnS,C.aH7,C.bAI])
u(A.je,[C.dPp,C.dPr,C.dPm,C.dPL,C.fLu,C.bSh,C.diK,C.diJ,C.diq,C.diF,C.diG,C.dj6,C.bU4,C.bTX,C.bSI,C.bSJ,C.h7a,C.h7B,C.bLy,C.crr,C.crl,C.crf,C.f7k,C.bT6,C.bT9,C.bTa,C.dss,C.bT2,C.e1T,C.e1y,C.e2f,C.djm,C.djl,C.djj,C.djo,C.djr,C.djs,C.djc,C.djg,C.dji,C.djv,C.cgj,C.cgr,C.cgw,C.dON,C.h00,C.h0_,C.fmM,C.fmN,C.eV3,C.eVA,C.cHi,C.fuW,C.fqh,C.fLA,C.fHb,C.fLx,C.frf,C.fre,C.fvJ])
u(A.lY,[C.a2n,C.agv,C.a2G,C.a0y,C.ad7,C.aM7,C.IA,C.amP,C.cHj,C.cHk])
t(C.amF,C.aCf)
t(C.akM,C.aAl)
t(C.avo,C.aHy)
t(C.bhf,C.aCj)
t(C.amO,C.bhf)
t(C.bhe,C.aCi)
t(C.amM,C.bhe)
t(C.bhd,C.aCg)
t(C.amI,C.bhd)
t(C.bmb,C.aNH)
t(C.byW,C.aPJ)
t(C.byX,C.aPK)
t(C.aH9,C.bAI)
t(C.bbi,A.bb5)
t(C.byZ,A.a7C)
t(C.bbh,C.byZ)
w(C.aCf,A.cl)
w(C.aAl,A.cl)
w(C.aHy,A.f3)
w(C.aCg,A.cl)
v(C.bhd,C.agh)
w(C.aCi,A.cl)
v(C.bhe,C.agh)
w(C.aCj,A.cl)
v(C.bhf,C.agh)
w(C.aNH,A.f3)
w(C.aPJ,A.cl)
w(C.aPK,A.cl)
v(C.bAI,A.eS)
v(C.byZ,A.js)})()
A.jj(b.typeUniverse,JSON.parse('{"b0q":{"av":[],"w":[]},"bdy":{"aC":[]},"aqw":{"ah":[],"w":[]},"aF9":{"ai":["aqw"]},"Un":{"ah":[],"w":[]},"amD":{"av":[],"w":[]},"aX5":{"av":[],"w":[]},"bhb":{"ai":["Un"]},"a05":{"ah":[],"w":[]},"a09":{"ah":[],"w":[]},"a07":{"ah":[],"w":[]},"a_E":{"ah":[],"w":[]},"aCe":{"ai":["a05"]},"bhA":{"ai":["a09"]},"aCh":{"ai":["a07"]},"a_i":{"av":[],"w":[]},"beK":{"aC":[]},"beB":{"aC":[]},"beI":{"ai":["a_E"]},"aJc":{"aC":[]},"bk7":{"aC":[]},"bcW":{"av":[],"w":[]},"amE":{"ah":[],"w":[]},"amF":{"ai":["amE"]},"bpD":{"aC":[]},"aXa":{"aC":[]},"akL":{"ah":[],"w":[]},"avn":{"ah":[],"w":[]},"azm":{"ah":[],"w":[]},"akM":{"ai":["akL"]},"bdA":{"aC":[]},"R2":{"av":[],"w":[]},"aCd":{"aC":[]},"avo":{"ai":["avn"]},"bd4":{"aC":[]},"azn":{"ai":["azm"]},"amN":{"ah":[],"w":[]},"amL":{"ah":[],"w":[]},"amH":{"ah":[],"w":[]},"amO":{"ai":["amN"]},"btJ":{"aC":[]},"amM":{"ai":["amL"]},"bkf":{"aC":[]},"amI":{"ai":["amH"]},"bjF":{"aC":[]},"WK":{"ah":[],"w":[]},"amJ":{"ah":[],"w":[]},"Uo":{"ah":[],"w":[]},"a7b":{"av":[],"w":[]},"bjM":{"aC":[]},"tO":{"av":[],"w":[]},"IB":{"av":[],"w":[]},"bmw":{"ai":["WK"]},"amK":{"ai":["amJ"]},"amG":{"ai":["Uo"]},"arN":{"ah":[],"w":[]},"arH":{"ah":[],"w":[]},"a0O":{"ah":[],"w":[]},"aeU":{"av":[],"w":[]},"aFH":{"ai":["arN"]},"aFE":{"ai":["arH"]},"bhh":{"av":[],"w":[]},"bhk":{"aC":[]},"bl6":{"av":[],"w":[]},"bgk":{"aC":[]},"bz5":{"av":[],"w":[]},"bom":{"av":[],"w":[]},"aE8":{"ai":["a0O"]},"aeT":{"av":[],"w":[]},"bl5":{"av":[],"w":[]},"aeS":{"av":[],"w":[]},"bl4":{"av":[],"w":[]},"aE9":{"av":[],"w":[]},"aKn":{"av":[],"w":[]},"GK":{"av":[],"w":[]},"arL":{"ah":[],"w":[]},"a15":{"ah":[],"w":[]},"a16":{"ah":[],"w":[]},"aFG":{"ai":["arL"]},"bhi":{"av":[],"w":[]},"ae6":{"av":[],"w":[]},"bhg":{"av":[],"w":[]},"bhl":{"av":[],"w":[]},"aFF":{"ai":["a15"]},"bmx":{"ai":["a16"]},"b0o":{"av":[],"w":[]},"a7X":{"ah":[],"w":[]},"bmb":{"ai":["a7X"]},"bma":{"aC":[]},"auC":{"av":[],"w":[]},"a_J":{"ah":[],"w":[]},"a_I":{"ah":[],"w":[]},"a_8":{"ah":[],"w":[]},"a2T":{"ah":[],"w":[]},"aAY":{"ai":["a_J"]},"aAX":{"ai":["a_I"]},"azz":{"ai":["a_8"]},"byY":{"ai":["a2T"]},"Gy":{"ah":[],"w":[]},"azs":{"ah":[],"w":[]},"byW":{"ai":["Gy"]},"byX":{"ai":["azs"]},"byV":{"aC":[]},"auB":{"ah":[],"w":[]},"aH8":{"ai":["auB"]},"afa":{"av":[],"w":[]},"auv":{"ah":[],"w":[]},"auA":{"ah":[],"w":[]},"bnS":{"ai":["auv"]},"aH7":{"ai":["auA"]},"Pj":{"ah":[],"w":[]},"aH9":{"ai":["Pj"],"eS":[]},"bbh":{"js":[],"fo":[]}}'))
A.RB(b.typeUniverse,JSON.parse('{"agh":1}'))
var y={q:'\nSWAHILI THAT REAL SWAHILI SPEAKERS USE (critical): translate the MEANING and write the way a Swahili speaker in Tanzania, Kenya or eastern Congo would say it. NEVER translate word for word. Many English phrases have no literal Swahili twin and sound strange or are not understood if copied. Examples:\n- "family tree" is NOT "mti wa familia": say "ukoo" (the family line), "nasaba", or "historia ya ukoo wetu". "family book" -> "kitabu cha familia" or "kitabu cha ukoo".\n- ancestors -> "mababu" / "wazee wa zamani"; grandparents -> "babu na bibi"; great-grandparent -> "babu/bibi mkubwa"; descendants -> "wazao" / "vizazi vyetu"; generation -> "kizazi"; heritage / legacy -> "urithi", "mila na desturi"; bloodline -> "ukoo", "damu moja"; roots -> "asili yetu".\n- relatives: cousin -> "binamu"; father\'s brother -> "baba mdogo" / "baba mkubwa"; mother\'s brother -> "mjomba"; father\'s sister -> "shangazi"; mother\'s sister -> "mama mdogo" / "mama mkubwa"; nephew or niece -> "mpwa"; in-laws -> "wakwe"; brother- or sister-in-law -> "shemeji"; spouse -> "mke" (wife) / "mume" (husband) / "mwenzi wake"; firstborn -> "mzaliwa wa kwanza" / "kifungua mimba"; last-born -> "kitinda mimba"; elders -> "wazee"; clan -> "ukoo" / "kabila".\n- life events: was born -> "alizaliwa"; passed away / died -> "alifariki" / "alifariki dunia"; he married -> "alimuoa", she married -> "aliolewa na"; raised -> "alilea"; moved -> "alihamia"; blessing -> "baraka"; memories -> "kumbukumbu"; story -> "hadithi" / "simulizi"; chapter -> "sura"; page -> "ukurasa"; "our family" -> "familia yetu".\n- Use everyday words, short clear sentences and natural word order. If an idea has no good Swahili word, explain it simply instead of inventing a word. Never use a rare or strange word you are not sure about.\n- WRITE AS A NATIVE AUTHOR, NOT AS A TRANSLATOR. Build every sentence the Swahili way (short, clear, with the right subject and tense markers) and join ideas with "na", "kisha", "baadaye", "hivyo", "ndipo". Never keep the shape of an English sentence.\n- KEEP IT PLAIN AND WARM. Drop flowery English phrases and pictures that do not work in Swahili ("the tree grew wider", "bloodlines shaped nations", "carried great destinies", "sacred story", "anchors the beginning") and say the plain fact instead. Never add big claims that the facts do not give.\n- Correct Swahili grammar: noun-class agreement (mtoto mmoja, watoto watatu, kijiji kimoja, vijiji vitatu), tenses (a-li- past, a-na- now, a-ta- future, a-me- done) and the right "wa / cha / la / ya / za / vya".\n- Write people\'s names with normal capitals (Ikungu Ele, Muteleka), never in ALL CAPITALS. Place names and dates stay as they are.\n- Example. English: "Through Ekama Pele the family grew, and he had three children: Muteleka, Bembesile and Nyakasi Ebulo." Good Swahili: "Familia iliendelea kukua kupitia Ekama Pele, aliyepata watoto watatu: Muteleka, Bembesile na Nyakasi Ebulo." Bad, word for word (never write like this): "Kupitia Ekama Pele, mti ulikua mpana zaidi, ukizaa watoto watatu wa msingi."\n',z:"AI is not available right now. Please try again later.",k:"No internet connection. Try again when you are online.",B:'PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".',A:"The AI could not do that just now. Nothing was changed.",y:"The AI could not translate the book. Nothing was changed."}
var x=(function rtii(){var w=A.as
return{e2:w("aTS"),cq:w("mC"),Q:w("rG"),r:w("bk<m,m>"),c5:w("aVO"),dY:w("aVP"),fH:w("N2"),de:w("alu"),dN:w("Nb<G>"),gc:w("EH<G>"),A:w("f0<m?>"),e:w("Iz"),B:w("nJ"),P:w("ia"),df:w("lM"),k:w("ld"),x:w("az<~>"),U:w("N<a51>"),V:w("N<ad>"),C:w("N<rG>"),O:w("N<u>"),c:w("N<N2>"),b:w("N<alu>"),ac:w("N<f0<m?>>"),I:w("N<nJ>"),u:w("N<ia>"),J:w("N<lM>"),_:w("N<ld>"),cl:w("N<az<af<a7<m,@>>>>"),R:w("N<n2>"),eU:w("N<af<+(F,F)>>"),ez:w("N<a7<m,aE>>"),gE:w("N<a7<m,m>>"),Y:w("N<a7<m,@>>"),fD:w("N<n7>"),bp:w("N<p_>"),g:w("N<k>"),ar:w("N<auN>"),v:w("N<hd>"),gy:w("N<aaz>"),L:w("N<+(m,m)>"),G:w("N<+(F,F)>"),E:w("N<+(F,~())>"),bd:w("N<+(m,G,P)>"),bF:w("N<+count,id,name(G,m,m)>"),F:w("N<d0>"),s:w("N<m>"),cF:w("N<aw>"),aS:w("N<kv>"),dT:w("N<bb4>"),p:w("N<w>"),Z:w("N<fo>"),D:w("N<lX>"),h:w("N<aAB>"),cC:w("N<biq>"),fp:w("N<KW>"),M:w("N<L2>"),gZ:w("N<aJi>"),gA:w("N<agm>"),e4:w("N<agt>"),dE:w("N<aLk>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),d4:w("N<m?>"),eF:w("cA<ai<ah>>"),d:w("af<nJ>"),do:w("af<ia>"),cg:w("af<lM>"),ax:w("af<ld>"),fO:w("af<a7<m,@>>"),cz:w("af<+(m,m)>"),bC:w("af<+count,id,name(G,m,m)>"),dy:w("af<m>"),er:w("af<aw>"),gk:w("af<lX>"),j:w("af<@>"),fK:w("bt<m,m>"),d2:w("bt<m,af<a7<m,@>>>"),a:w("a7<m,@>"),f:w("a7<@,@>"),gv:w("O<m,IC>"),cM:w("O<G,m>"),w:w("iJ"),g2:w("t1"),bV:w("aqj"),fL:w("cw"),K:w("aE"),dc:w("hd"),fo:w("PE<G>"),fz:w("+(m,m)"),ei:w("+scope,text(m,m)"),bn:w("+games,limit(P,G)"),d9:w("+dx,hidden(F,af<ia>)"),cs:w("+count,id,name(G,m,m)"),N:w("m"),fT:w("i7<ia>"),ec:w("i7<m>"),gW:w("rp<F>"),X:w("bp<F>"),bW:w("dF"),W:w("b8<m>"),b4:w("b8<G>"),cI:w("kb<m>"),av:w("X<zJ>"),cc:w("X<m>"),l:w("w"),gF:w("fo"),fA:w("lX"),dO:w("GO"),bw:w("aeS<m?>"),cy:w("L4"),q:w("lj"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),eK:w("af<ld>?"),m:w("arK?"),cT:w("k?"),h5:w("+(m,m)?"),eo:w("+code,qrPayload,usesRemaining(m,m,G)?"),he:w("+qrPayload,token,usesRemaining(m,m,G)?"),gG:w("+members,trees,viewOnly(G,G,P)?"),az:w("ox?"),T:w("m?"),aD:w("dF?"),o:w("lX?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b7k=new A.bb(B.fQ,B.bJ,B.fQ,B.bJ)
D.af7=new A.bb(B.fQ,B.hU,B.fQ,B.hU)
D.b7z=new A.bb(B.ka,B.bJ,B.bJ,B.bJ)
D.b7D=new A.ay(B.cW,1.4,B.r,-1)
D.b7K=new A.ay(B.af,1,B.r,-1)
D.afE=new A.b_(140,1/0,0,1/0)
D.b8Z=new A.b_(0,1/0,64,1/0)
D.b92=new A.b_(0,84,0,1/0)
D.afM=new A.b_(130,1/0,0,1/0)
D.aEA=w([B.nu,B.t_,B.c],x.O)
D.caf=new A.ab(B.aC,B.aG,B.x,D.aEA,null,null)
D.b9K=new A.q(null,null,null,null,null,D.caf,B.o)
D.dk5=w([B.b3,B.bW],x.O)
D.cce=new A.ab(B.aZ,B.b1,B.x,D.dk5,null,null)
D.ba2=new A.q(null,null,null,null,null,D.cce,B.o)
D.Zk=new A.u(1,0.0784313725490196,0.0784313725490196,0.16862745098039217,B.q)
D.fA=new A.u(1,0.16470588235294117,0.08235294117647059,0.0392156862745098,B.q)
D.dop=w([B.dD,D.Zk,D.fA],x.O)
D.c9z=new A.ab(B.aZ,B.b1,B.x,D.dop,null,null)
D.baM=new A.q(null,null,null,null,null,D.c9z,B.o)
D.fJu=new A.I(!0,B.bV,null,null,null,null,34,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiT=new A.D("?",null,D.fJu,null,null,null,null,null,null,null,null,null)
D.bez=new A.cv(B.A,null,null,D.hiT,null)
D.WO=new A.I(!0,null,null,null,null,null,70,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1z=new A.D("\ud83c\udf33",null,D.WO,null,null,null,null,null,null,null,null,null)
D.agx=new A.cv(B.A,null,null,D.h1z,null)
D.h4b=new A.D("\ud83c\udfc6",null,Ay.Wx,null,null,null,null,null,null,null,null,null)
D.beJ=new A.cv(B.A,null,null,D.h4b,null)
D.bgx=new A.fm(null,null,null,null,null,E.kk,null,null,null,null)
D.agy=new A.cv(B.A,null,null,D.bgx,null)
D.kL=new A.u(1,0.984313725490196,0.9529411764705882,0.8784313725490196,B.q)
D.fK2=new A.I(!0,D.kL,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3d=new A.D("No books on the shelf yet.",null,D.fK2,null,null,null,null,null,null,null,null,null)
D.eFx=new A.C(B.nH,D.h3d,null)
D.bf_=new A.cv(B.A,null,null,D.eFx,null)
D.fR1=new A.I(!0,D.fA,null,null,null,null,16,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjN=new A.D("\ud83d\ude8c  On the road\u2026",null,D.fR1,null,null,null,null,null,null,null,null,null)
D.eG8=new A.C(B.ct,D.hjN,null)
D.bfr=new A.cv(B.A,null,null,D.eG8,null)
D.aZ1=new A.D("\ud83e\uddfa",null,D.WO,null,null,null,null,null,null,null,null,null)
D.bfH=new A.cv(B.A,null,null,D.aZ1,null)
D.h6u=new A.D("\ud83c\udfad",null,D.WO,null,null,null,null,null,null,null,null,null)
D.bfU=new A.cv(B.A,null,null,D.h6u,null)
D.bfV=new A.cv(B.A,null,null,Ac.Z7,null)
D.agS=new A.u(1,0.8980392156862745,0.39215686274509803,0.3568627450980392,B.q)
D.ah_=new A.u(1,0.08627450980392157,0.18823529411764706,0.12156862745098039,B.q)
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
D.ahD=new A.u(1,0.2901960784313726,0.24705882352941178,0.2901960784313726,B.q)
D.bkf=new A.u(1,0.30980392156862746,0.6392156862745098,0.8901960784313725,B.q)
D.Zx=new A.u(1,0.5411764705882353,0.48627450980392156,0.4,B.q)
D.ahG=new A.u(1,0.10196078431372549,0.0784313725490196,0.19607843137254902,B.q)
D.bkp=new A.u(1,0.12941176470588237,0.11764705882352941,0.2901960784313726,B.q)
D.Zz=new A.u(1,0.7490196078431373,0.9019607843137255,1,B.q)
D.bkL=new A.u(1,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.ahQ=new A.u(1,0.12156862745098039,0.07450980392156863,0.043137254901960784,B.q)
D.bla=new A.u(0.13333333333333333,0.7215686274509804,0.6901960784313725,1,B.q)
D.blp=new A.u(1,0.043137254901960784,0.043137254901960784,0.12549019607843137,B.q)
D.blO=new A.u(1,1,0.47843137254901963,0.10196078431372549,B.q)
D.blZ=new A.u(1,0.48627450980392156,0.41568627450980394,0.27450980392156865,B.q)
D.Gd=new A.u(1,0.8509803921568627,0.8235294117647058,0.7529411764705882,B.q)
D.bmo=new A.u(1,0.8980392156862745,0.8627450980392157,0.7843137254901961,B.q)
D.bmr=new A.u(1,0.10196078431372549,0.16470588235294117,0.22745098039215686,B.q)
D.bmv=new A.u(1,0.23137254901960785,0.13725490196078433,0.0784313725490196,B.q)
D.aik=new A.u(1,0.47843137254901963,0.35294117647058826,0.1803921568627451,B.q)
D.bmM=new A.u(1,0.1411764705882353,0.10588235294117647,0.24705882352941178,B.q)
D.bmS=new A.u(1,0.5411764705882353,0.35294117647058826,0.16470588235294117,B.q)
D.bmY=new A.u(1,0.35294117647058826,0.26666666666666666,0.1411764705882353,B.q)
D.aio=new A.u(1,0.788235294117647,0.5215686274509804,0.16862745098039217,B.q)
D.bn6=new A.u(1,0.2901960784313726,0.2627450980392157,0.3137254901960784,B.q)
D.bny=new A.u(1,0.6039215686274509,0.47843137254901963,0.33725490196078434,B.q)
D.bnH=new A.u(1,0.16470588235294117,0.11372549019607843,0.10588235294117647,B.q)
D.bnJ=new A.u(1,0.4196078431372549,0.30980392156862746,0.2,B.q)
D.bnP=new A.u(1,0.22745098039215686,0.16862745098039217,0.3607843137254902,B.q)
D.aiF=new A.u(1,0.7215686274509804,0.7372549019607844,0.8470588235294118,B.q)
D.bou=new A.u(0.3333333333333333,1,0.9529411764705882,0.7686274509803922,B.q)
D.aj2=new A.u(1,0.5411764705882353,0.41568627450980394,0.2823529411764706,B.q)
D.bpr=new A.u(1,0.22745098039215686,0.058823529411764705,0.06274509803921569,B.q)
D.ajf=new A.u(1,0.9137254901960784,0.8470588235294118,0.7058823529411765,B.q)
D.bpO=new A.u(1,1,0.6039215686274509,0.12156862745098039,B.q)
D.Gq=new A.u(1,0.2901960784313726,0.17254901960784313,0.0784313725490196,B.q)
D.bpU=new A.u(1,0.7215686274509804,0.7372549019607844,0.7843137254901961,B.q)
D.bq3=new A.u(1,0.16470588235294117,0.17254901960784313,0.41568627450980394,B.q)
D.bq5=new A.u(1,0.35294117647058826,0.12156862745098039,0.12156862745098039,B.q)
D.aji=new A.u(1,0.22745098039215686,0.35294117647058826,0.20392156862745098,B.q)
D.bqo=new A.u(1,0.08627450980392157,0.2196078431372549,0.12156862745098039,B.q)
D.bqq=new A.u(1,0.09411764705882353,0.08627450980392157,0.2196078431372549,B.q)
D.bqt=new A.u(1,0.9607843137254902,0.9411764705882353,0.8784313725490196,B.q)
D.ajq=new A.u(1,0.10196078431372549,0.06274509803921569,0.09411764705882353,B.q)
D.a_k=new A.u(1,0.10196078431372549,0.058823529411764705,0.03137254901960784,B.q)
D.bqR=new A.u(1,0.5411764705882353,0.41568627450980394,0.2196078431372549,B.q)
D.brb=new A.u(1,1,0.7058823529411765,0.32941176470588235,B.q)
D.brg=new A.u(1,0.9568627450980393,1,0.6901960784313725,B.q)
D.ajC=new A.u(1,1,0.5411764705882353,0.11764705882352941,B.q)
D.brn=new A.u(1,0.4196078431372549,0.2901960784313726,0.22745098039215686,B.q)
D.a_o=new A.u(1,0.7058823529411765,0.47058823529411764,0.22745098039215686,B.q)
D.brK=new A.u(1,0.4196078431372549,0.35294117647058826,0.22745098039215686,B.q)
D.brL=new A.u(1,0.9098039215686274,0.9333333333333333,0.9607843137254902,B.q)
D.Gy=new A.u(1,0.47843137254901963,0.24313725490196078,0.11372549019607843,B.q)
D.bsx=new A.u(1,0.2901960784313726,0.22745098039215686,0.11764705882352941,B.q)
D.bt5=new A.u(1,0.1843137254901961,0.36470588235294116,0.22745098039215686,B.q)
D.btb=new A.u(1,1,0.7686274509803922,0.4196078431372549,B.q)
D.btf=new A.u(0,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.qC=new A.u(1,1,0.9529411764705882,0.8627450980392157,B.q)
D.btp=new A.u(1,0.8980392156862745,0.25882352941176473,0.10588235294117647,B.q)
D.btt=new A.u(1,0.08235294117647059,0.11372549019607843,0.16862745098039217,B.q)
D.btA=new A.u(0.4,1,0.9450980392156862,0.7215686274509804,B.q)
D.btC=new A.u(1,0.4196078431372549,0.2901960784313726,0.16470588235294117,B.q)
D.akk=new A.u(1,0.7098039215686275,0.396078431372549,0.11372549019607843,B.q)
D.ako=new A.u(1,0.8509803921568627,0.6980392156862745,0.4196078431372549,B.q)
D.GE=new A.u(1,0.5411764705882353,0.35294117647058826,0.2,B.q)
D.a_K=new A.u(0.13333333333333333,0.7215686274509804,0.6039215686274509,0.35294117647058826,B.q)
D.akx=new A.u(1,0.3568627450980392,0.22745098039215686,0.13333333333333333,B.q)
D.buN=new A.u(1,0.23137254901960785,0.16470588235294117,0.4196078431372549,B.q)
D.bv2=new A.u(1,1,0.6039215686274509,0.1803921568627451,B.q)
D.bvt=new A.u(1,1,0.9411764705882353,0.6274509803921569,B.q)
D.bvC=new A.u(1,0.788235294117647,0.6274509803921569,0.30980392156862746,B.q)
D.akX=new A.u(1,0.8470588235294118,0.796078431372549,0.6901960784313725,B.q)
D.a_V=new A.u(1,0.4196078431372549,0.35294117647058826,0.34509803921568627,B.q)
D.bvP=new A.u(1,0.4196078431372549,0.2901960784313726,0.2196078431372549,B.q)
D.bw3=new A.u(1,0.34509803921568627,0.3764705882352941,0.43137254901960786,B.q)
D.a00=new A.u(1,0.22745098039215686,0.16470588235294117,0.13333333333333333,B.q)
D.bwl=new A.u(1,0.8509803921568627,0.7843137254901961,0.6274509803921569,B.q)
D.bwA=new A.u(1,0.5450980392156862,0.17254901960784313,0.23137254901960785,B.q)
D.a04=new A.u(1,0.06666666666666667,0.058823529411764705,0.16470588235294117,B.q)
D.bwF=new A.u(1,0.8509803921568627,0.3843137254901961,0.3568627450980392,B.q)
D.alg=new A.u(1,1,0.9098039215686274,0.6901960784313725,B.q)
D.ali=new A.u(1,0.3568627450980392,0.22745098039215686,0.07058823529411765,B.q)
D.bwY=new A.u(1,0.8509803921568627,0.7607843137254902,0.611764705882353,B.q)
D.alp=new A.u(1,0.10196078431372549,0.1411764705882353,0.2,B.q)
D.bxs=new A.u(1,0.9019607843137255,0.8117647058823529,0.6274509803921569,B.q)
D.bxw=new A.u(1,0.5411764705882353,0.47843137254901963,0.4,B.q)
D.bxD=new A.u(1,0.8509803921568627,1,0.41568627450980394,B.q)
D.bxM=new A.u(1,0.10196078431372549,0.10196078431372549,0.12156862745098039,B.q)
D.bxU=new A.u(1,0.29411764705882354,0.4196078431372549,0.47843137254901963,B.q)
D.byw=new A.u(1,0.8980392156862745,0.7529411764705882,0.47843137254901963,B.q)
D.bz1=new A.u(1,0.9607843137254902,0.8705882352941177,0.7019607843137254,B.q)
D.fYp=new A.D("None \u2014 root ancestor",null,null,null,null,null,null,null,null,null,null,null)
D.bCv=new A.f0(null,D.fYp,B.fJ,null,x.A)
D.h6l=new A.D("None",null,null,null,null,null,null,null,null,null,null,null)
D.bCx=new A.f0(null,D.h6l,B.fJ,null,x.A)
D.bD_=new A.bl(38e5)
D.bDG=new A.iI(0,10,0,10)
D.bE_=new A.iI(0,4,0,4)
D.bE2=new A.R(0,4,5,0)
D.bEh=new A.R(10,10,14,10)
D.bEr=new A.iI(10,4,10,4)
D.bEA=new A.iI(10,8,10,8)
D.bEB=new A.R(10,8,8,8)
D.bF6=new A.R(12,6,12,2)
D.bFo=new A.R(14,0,14,6)
D.bFs=new A.R(14,10,6,6)
D.bFt=new A.R(14,12,14,0)
D.bFx=new A.R(14,12,14,8)
D.bFA=new A.R(14,12,8,14)
D.bFE=new A.iI(14,14,14,14)
D.ani=new A.R(14,4,14,14)
D.bFX=new A.R(14,6,14,40)
D.bG_=new A.R(14,8,14,30)
D.bGg=new A.R(16,14,16,18)
D.bGm=new A.R(16,2,16,10)
D.bGx=new A.R(16,6,16,30)
D.bGz=new A.R(16,6,16,8)
D.bGO=new A.R(18,10,18,4)
D.bGQ=new A.R(18,12,18,0)
D.bGW=new A.R(18,14,12,4)
D.ao_=new A.R(18,16,18,8)
D.bHe=new A.R(18,20,18,22)
D.bHj=new A.R(18,30,18,30)
D.bHA=new A.R(20,10,12,20)
D.bHC=new A.R(20,11,20,11)
D.bHO=new A.R(20,18,16,18)
D.bHP=new A.R(20,18,20,6)
D.bIF=new A.R(24,32,24,28)
D.bIG=new A.R(24,36,24,32)
D.bIJ=new A.R(26,26,24,14)
D.bIW=new A.R(2,4,2,8)
D.bJ_=new A.R(30,0,30,0)
D.bJa=new A.R(38,22,22,22)
D.aot=new A.R(40,24,24,24)
D.bJd=new A.iI(40,40,40,40)
D.bJf=new A.R(46,30,30,30)
D.bJI=new A.R(56,40,40,40)
D.bJK=new A.R(1.25,1.25,1.25,1.25)
D.bJL=new A.R(60,0,60,0)
D.bJP=new A.R(6,14,6,16)
D.bJS=new A.R(6,4,12,0)
D.bJW=new A.R(6,6,10,2)
D.bK1=new A.iI(7,3,7,3)
D.bKx=new A.R(5,1.5,5,1.5)
D.bKI=new A.R(6,2.5,6,2.5)
D.hed=new A.D("Family Games",null,B.jJ,null,null,null,null,null,null,null,null,null)
D.fX3=new A.D("Quizzes, stories by the fire and tests made from the people in this tree. Win Family Stars.",null,B.WG,null,null,null,null,null,null,null,null,null)
D.cLC=w([D.hed,D.fX3],x.p)
D.bA_=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.cLC,null)
D.bL8=new A.bz(1,B.b7,D.bA_,null)
D.hiq=new A.D("Signature",null,B.o9,null,null,null,null,null,null,null,null,null)
D.bLb=new A.bz(1,B.b7,D.hiq,null)
D.haQ=new A.D("MADE BY THE ONE WHO PLANTED THE TREE",null,V.tZ,null,null,null,null,null,null,null,null,null)
D.bLI=new A.bz(1,B.b7,D.haQ,null)
D.hfz=new A.D("Tell the AI what to fix",null,B.dl,null,null,null,null,null,null,null,null,null)
D.bLZ=new A.bz(1,B.b7,D.hfz,null)
D.hhx=new A.D("Worksheets",null,B.aYC,null,null,null,null,null,null,null,null,null)
D.fRX=new A.I(!0,E.ahm,null,null,null,null,13,B.cE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hgm=new A.D("Track your project spending",null,D.fRX,null,null,null,null,null,null,null,null,null)
D.dau=w([D.hhx,B.at,D.hgm],x.p)
D.bzE=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.dau,null)
D.bM4=new A.bz(1,B.b7,D.bzE,null)
D.fMR=new A.I(!0,E.kk,null,null,null,null,18,B.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXC=new A.D("FAMILY LIBRARY",null,D.fMR,null,null,null,null,null,null,null,null,null)
D.bMk=new A.bz(1,B.b7,D.fXC,null)
D.Pt=new C.Iz("leather","","",0,"gold",25,"middle","double","leather","",!0,"classic")
D.wV=new C.IA(0,"male")
D.oB=new C.IA(1,"female")
D.zf=new C.IA(2,"unknown")
D.uT=new C.amP(0,"owner")
D.Pu=new C.amP(1,"editor")
D.kT=new C.amP(2,"viewer")
D.aqs=new A.Z(61199,"MaterialIcons",!1)
D.bRL=new A.Z(61504,"MaterialIcons",!1)
D.bRM=new A.Z(61505,"MaterialIcons",!1)
D.bRP=new A.Z(61587,"MaterialIcons",!1)
D.bSS=new A.Z(63034,"MaterialIcons",!0)
D.bT9=new A.Z(63153,"MaterialIcons",!1)
D.bTu=new A.Z(63334,"MaterialIcons",!1)
D.bTD=new A.Z(63429,"MaterialIcons",!1)
D.asN=new A.Z(984520,"MaterialIcons",!1)
D.bSp=new A.Z(62776,"MaterialIcons",!1)
D.bW4=new A.ae(D.bSp,26,B.b5,null,null,null)
D.bQG=new A.Z(57648,"MaterialIcons",!1)
D.bWp=new A.ae(D.bQG,14,B.c,null,null,null)
D.bWH=new A.ae(B.a3m,17,null,null,null,null)
D.bWO=new A.ae(B.Q_,null,B.bW,null,null,null)
D.bXd=new A.ae(E.a3B,null,null,null,null,null)
D.bXg=new A.ae(B.j3,18,E.kk,null,null,null)
D.a3l=new A.Z(62044,"MaterialIcons",!1)
D.bXm=new A.ae(D.a3l,null,B.b3,null,null,null)
D.bXt=new A.ae(B.zt,18,B.c,null,null,null)
D.bY9=new A.ae(B.e7,16,null,null,null,null)
D.bYh=new A.ae(D.a3l,32,B.b3,null,null,null)
D.bYA=new A.ae(E.aqt,18,B.cW,null,null,null)
D.bZE=new A.ae(B.HW,22,B.aA,null,null,null)
D.bZS=new A.ae(B.e7,22,B.b5,null,null,null)
D.c_4=new A.ae(A_.a3r,22,B.c,null,null,null)
D.c_a=new A.ae(B.v0,52,B.c,null,null,null)
D.c_j=new A.ae(B.HW,30,B.aA,null,null,null)
D.c_C=new A.ae(B.HS,null,B.c,null,null,null)
D.ats=new A.ae(B.va,22,B.c,null,null,null)
D.c_L=new A.ae(B.e7,17,null,null,null,null)
D.c08=new A.ae(B.zH,26,B.cW,null,null,null)
D.c0T=new A.ae(B.a3J,16,null,null,null,null)
D.c1D=new A.ae(B.v0,24,B.c,null,null,null)
D.c1J=new A.ae(B.PY,20,B.Eb,null,null,null)
D.c1O=new A.ae(B.HK,null,B.bW,null,null,null)
D.c1W=new A.ae(B.j3,18,B.c,null,null,null)
D.c3o=new A.ae(B.ex,16,B.af,null,null,null)
D.c3z=new A.ae(D.a3l,20,B.b3,null,null,null)
D.atS=new A.ae(B.fW,20,null,null,null,null)
D.c47=new A.ae(B.cF,18,D.kL,null,null,null)
D.c4o=new A.ae(B.zG,28,B.c,null,null,null)
D.c4z=new A.ae(B.PN,null,B.iD,null,null,null)
D.c4T=new A.ae(B.zG,24,B.c,null,null,null)
D.c5h=new A.ae(B.v0,null,B.b3,null,null,null)
D.c5i=new A.ae(B.lH,20,B.cW,null,null,null)
D.c5B=new A.ae(B.a3m,16,null,null,null,null)
D.c72=new A.ej(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B.jt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.f3,!0,null,null,null,null)
D.auB=new C.a7b(10,null)
D.c7y=new C.a7b(12,null)
D.c7z=new C.a7b(14,null)
D.dsR=w([B.bu,B.b3,B.fp,B.b5],x.O)
D.c8H=new A.ab(B.aC,B.aG,B.x,D.dsR,null,null)
D.bsj=new A.u(1,0.5411764705882353,0.35294117647058826,0.16862745098039217,B.q)
D.byD=new A.u(1,0.23137254901960785,0.13725490196078433,0.07058823529411765,B.q)
D.d6B=w([D.bsj,D.byD],x.O)
D.c8U=new A.ab(B.aZ,B.b1,B.x,D.d6B,null,null)
D.dme=w([B.fC,B.hJ,B.fp],x.O)
D.c9_=new A.ab(B.aC,B.aG,B.x,D.dme,null,null)
D.akc=new A.u(1,0.16470588235294117,0.09019607843137255,0.047058823529411764,B.q)
D.biQ=new A.u(1,0.08627450980392157,0.043137254901960784,0.0196078431372549,B.q)
D.d93=w([D.akc,D.biQ],x.O)
D.c9A=new A.ab(B.aZ,B.b1,B.x,D.d93,null,null)
D.bmE=new A.u(1,0.2901960784313726,0.16470588235294117,0.08235294117647059,B.q)
D.aDS=w([D.bmE,D.akc],x.O)
D.c9O=new A.ab(B.aC,B.aG,B.x,D.aDS,null,null)
D.aiV=new A.u(1,0.6039215686274509,0.3176470588235294,0.1568627450980392,B.q)
D.bpj=new A.u(1,0.35294117647058826,0.16470588235294117,0.07058823529411765,B.q)
D.dlh=w([D.aiV,D.bpj],x.O)
D.caq=new A.ab(B.a5,B.a9,B.x,D.dlh,null,null)
D.dAA=w([B.bB,B.nt],x.O)
D.cas=new A.ab(B.aZ,B.b1,B.x,D.dAA,null,null)
D.bse=new A.u(1,0.9137254901960784,0.8509803921568627,0.7019607843137254,B.q)
D.dBy=w([D.bse,D.kL,D.kL,K.O2],x.O)
D.dEs=w([0,0.07,0.9,1],x.n)
D.caV=new A.ab(B.a5,B.a9,B.x,D.dBy,D.dEs,null)
D.cb1=new A.ab(B.aC,B.aG,B.x,B.aFj,null,null)
D.d41=w([B.ax,D.lz],x.O)
D.cb2=new A.ab(B.a5,B.a9,B.x,D.d41,null,null)
D.dA7=w([B.b5,B.b3,B.bW],x.O)
D.cc0=new A.ab(B.aC,B.aG,B.x,D.dA7,null,null)
D.cgk=w([10,20,30],x.t)
D.cqj=w([-1,-0.4,0.3,1],x.n)
D.cxQ=w([B.bu,B.b5,B.fC],x.O)
D.cxY=w([B.bj,B.ax,B.kM],x.O)
D.cy0=w(["\xd7","\xf7","100","0","\u221e","%"],x.s)
D.cyK=w([30,140,262,360],x.n)
D.bqz=new A.u(1,0.07058823529411765,0.20784313725490197,0.1803921568627451,B.q)
D.cEk=w([D.bqz,E.ajM],x.O)
D.eA5=new A.k(1,2)
D.fv7=new A.d0(B.ba,D.eA5,3)
D.aAH=w([D.fv7],x.F)
D.cLU=w([B.he,B.ck,B.fK],x.O)
D.cOL=w([B.bQ,B.bx,B.bt],x.O)
D.bNa=new C.uW("classic","Classic leather","Gold-edged brown leather",D.aDS,E.kk,E.kk,"\u2766",B.K,!0,!1,!1,!1)
D.bhT=new A.u(1,0.23137254901960785,0.12156862745098039,0.054901960784313725,B.q)
D.bxi=new A.u(1,0.10980392156862745,0.058823529411764705,0.027450980392156862,B.q)
D.dcm=w([D.bhT,D.bxi],x.O)
D.ajO=new A.u(1,0.9490196078431372,0.8235294117647058,0.47843137254901963,B.q)
D.bN5=new C.uW("ornate","Ornate gold","Double gold border and flourishes",D.dcm,D.ajO,D.ajO,"\u2726",B.K,!0,!0,!0,!1)
D.bma=new A.u(1,0.9647058823529412,0.9137254901960784,0.7843137254901961,B.q)
D.bt_=new A.u(1,0.9019607843137255,0.8274509803921568,0.6392156862745098,B.q)
D.d2I=w([D.bma,D.bt_],x.O)
D.bN4=new C.uW("parchment","Parchment","Old paper with dark ink",D.d2I,D.Gy,L.j0,"\u2767",B.K,!0,!1,!1,!0)
D.ah1=new A.u(1,0.984313725490196,0.9686274509803922,0.9333333333333333,B.q)
D.bvq=new A.u(1,0.9450980392156862,0.9176470588235294,0.8588235294117647,B.q)
D.dy5=w([D.ah1,D.bvq],x.O)
D.bq0=new A.u(1,0.6039215686274509,0.5607843137254902,0.47058823529411764,B.q)
D.buH=new A.u(1,0.16862745098039217,0.16862745098039217,0.16862745098039217,B.q)
D.bN7=new C.uW("minimal","Clean paper","Plain and elegant, like a printed book",D.dy5,D.bq0,D.buH,"",B.K,!0,!0,!1,!0)
D.bN9=new C.uW("midnight","Midnight","Deep blue with silver stars",I.aEb,B.cI,B.cm,"\u2727",B.K,!0,!0,!1,!1)
D.bN3=new C.uW("emerald","Emerald library","Green cloth, title on the left",O.aB7,E.kk,B.h0,"\u25c6",B.aP,!0,!1,!1,!1)
D.bvY=new A.u(1,0.24705882352941178,0.0392156862745098,0.0392156862745098,B.q)
D.dw0=w([B.eF,D.bvY],x.O)
D.brm=new A.u(1,0.9411764705882353,0.6588235294117647,0.7215686274509804,B.q)
D.bsC=new A.u(1,0.9882352941176471,0.9058823529411765,0.9254901960784314,B.q)
D.bN8=new C.uW("rose","Rose vintage","Burgundy with rose-gold lettering",D.dw0,D.brm,D.bsC,"\u2740",B.K,!0,!1,!0,!1)
D.dB9=w([B.cq,F.mU],x.O)
D.bN6=new C.uW("modern","Modern","Dark, bold, left-aligned",D.dB9,B.aI,B.c,"",B.aP,!1,!0,!1,!1)
D.a5B=w([D.bNa,D.bN5,D.bN4,D.bN7,D.bN9,D.bN3,D.bN8,D.bN6],A.as("N<uW>"))
D.cRM=w(["Nairobi","Lagos","Accra","Kampala","Dar es Salaam","Kigali","Addis Ababa","Dakar"],x.s)
D.dAX=w(["I am because we are","Good morning","Big river","Come and eat"],x.s)
D.bNl=new C.lM('What does "Ubuntu" mean?',D.dAX,0,"Ubuntu means a person is a person through other people.","Listen, children. Ubuntu is an old word: I am because we are. Nobody grows alone.","culture",20)
D.d4O=w(["Bibi","Babu","Dada","Kaka"],x.s)
D.bNo=new C.lM("In Swahili, what do we call a grandmother?",D.d4O,0,"Bibi is grandmother. Babu is grandfather.","Your grandmother is Bibi, and your grandfather is Babu. Say it with respect.","culture",20)
D.d4F=w(["Babu","Mama","Baba","Dada"],x.s)
D.bNj=new C.lM("In Swahili, what do we call a grandfather?",D.d4F,0,"Babu is grandfather.","Babu is the grandfather, the one who keeps the old stories.","culture",20)
D.d68=w(["Dada","Kaka","Bibi","Mtoto"],x.s)
D.bNn=new C.lM("What is a sister called in Swahili?",D.d68,0,"Dada is sister. Kaka is brother.","A sister is Dada and a brother is Kaka. Brothers and sisters carry each other.","culture",20)
D.dbL=w(["Kaka","Dada","Babu","Mzee"],x.s)
D.bNk=new C.lM("What is a brother called in Swahili?",D.dbL,0,"Kaka is brother.","A brother is Kaka. Look after your Kaka and your Dada.","culture",20)
D.d4E=w(["Baba","Mama","Bibi","Kaka"],x.s)
D.bNv=new C.lM("Which word means father in Swahili?",D.d4E,0,"Baba is father and Mama is mother.","Baba is father and Mama is mother. They are the roots of the home.","culture",20)
D.dCb=w(["Unity is strength","Rain is coming","The market is open","The night is long"],x.s)
D.bNu=new C.lM('"Umoja ni nguvu" means...',D.dCb,0,"Together we are strong.","Umoja ni nguvu: unity is strength. One stick breaks, but a bundle of sticks does not.","culture",20)
D.dyO=w(["Little by little fills the measure","Big rivers need bridges","Cows love green grass","Fire needs wood"],x.s)
D.bNw=new C.lM('"Haba na haba hujaza kibaba" teaches us...',D.dyO,0,"Small steps add up to great things.","Haba na haba hujaza kibaba: little by little fills the measure. Patience builds a family.","culture",20)
D.d9c=w(["Everyone helps to raise the children","Villages must be big","Children build houses","Only parents teach"],x.s)
D.bNt=new C.lM('The African saying "It takes a village to raise a child" means...',D.d9c,0,"Aunts, uncles, elders and neighbours all help.","It takes a whole village to raise a child. Aunties, uncles, elders and neighbours all teach.","culture",20)
D.dCu=w(["The elders","The market","The river","The drum"],x.s)
D.bNp=new C.lM("Who is the traditional keeper of the family stories?",D.dCu,0,"Elders hold the memory of the family.","The elders are a library that walks. When an elder is gone, a library burns, so we listen while we can.","culture",20)
D.cW6=w(["To share stories and wisdom","To race each other","To hide from the sun","To count cows"],x.s)
D.bNm=new C.lM("Why do families sit round the fire at night?",D.cW6,0,"The fire is where the old teach the young.","At night we sit round the fire. The flames are warm, and the stories are warmer.","culture",20)
D.dBb=w(["Let us all pull together","A kind of fish","A long road","A rain dance"],x.s)
D.bNr=new C.lM('What does "Harambee" mean?',D.dBb,0,"Harambee: everyone pulls together.","Harambee! It means let us all pull together, like many hands on one rope.","culture",20)
D.deZ=w(["An elder","A baby","A market","A cow"],x.s)
D.bNq=new C.lM('"Mzee" is a respectful word for...',D.deZ,0,"We honour our Mzee.","Mzee is how we greet an elder with honour. We bow our heads and listen.","culture",20)
D.dvQ=w(["Respect for an elder","Hunger","Sleepiness","A race"],x.s)
D.bNs=new C.lM('What does "Shikamoo" show?',D.dvQ,0,"Children greet elders with Shikamoo, and the elder answers Marahaba.","Shikamoo is how a child greets an elder, and the elder says Marahaba. Respect travels both ways.","culture",20)
D.aB2=w([D.bNl,D.bNo,D.bNj,D.bNn,D.bNk,D.bNv,D.bNu,D.bNw,D.bNt,D.bNp,D.bNm,D.bNr,D.bNq,D.bNs],x.J)
D.d_x=w([90,360],x.n)
D.d2f=w([B.bW,B.bm],x.O)
D.bs2=new A.u(1,0.9372549019607843,0.9647058823529412,0.9372549019607843,B.q)
D.d2Y=w([D.ah1,D.bs2],x.O)
D.d3K=w([-1,-0.3,0.4,1],x.n)
D.d4K=w([0,0.45,0.72,0.92,1],x.n)
D.bm5=new A.u(1,0.054901960784313725,0.10196078431372549,0.09019607843137255,B.q)
D.d57=w([D.bm5,B.by],x.O)
D.bjO=new A.u(1,0.4196078431372549,0.1803921568627451,0.37254901960784315,B.q)
D.alA=new A.u(1,0.8784313725490196,0.5411764705882353,0.27058823529411763,B.q)
D.d5N=w([B.dD,D.bjO,D.alA],x.O)
D.d6W=w([B.bd,B.fy,B.pm],x.O)
D.bmG=new A.u(1,0.23137254901960785,0.16862745098039217,0.20392156862745098,B.q)
D.buz=new A.u(1,0.22745098039215686,0.1568627450980392,0.1411764705882353,B.q)
D.bjt=new A.u(1,0.1411764705882353,0.09019607843137255,0.0784313725490196,B.q)
D.d71=w([D.bmG,D.buz,D.bjt],x.O)
D.d7o=w(["Rewrite the whole book in natural, professional Swahili","Correct the spelling in the whole book",'Change the word "tree" to the right Swahili word',"Use simple words everyone understands","Make every page a little shorter"],x.s)
D.d7x=w(["Really, Babu?","Eh! I did not know that.","Tell us more!","Wow...","Mmm, I see.","Ooh, that is a good one."],x.s)
D.hNF=new C.aev(78,424,48,44,56)
D.hND=new C.aev(214,396,34,34,42)
D.hNE=new C.aev(442,452,56,50,64)
D.aC1=w([D.hNF,D.hND,D.hNE],A.as("N<aev>"))
D.d87=w(["Farmer","Teacher","Nurse","Driver","Builder","Trader","Doctor","Tailor"],x.s)
D.biJ=new A.u(1,0.4196078431372549,0.19607843137254902,0.08627450980392157,B.q)
D.bot=new A.u(1,0.2901960784313726,0.13333333333333333,0.06274509803921569,B.q)
D.dEo=w([D.aiV,D.biJ,D.bot],x.O)
D.bNb=new C.uX("leather","Leather",D.dEo,"vintage")
D.dg6=w([B.de,B.Gp,Al.ZP],x.O)
D.bNi=new C.uX("midnight","Midnight",D.dg6,"starry")
D.d6X=w([B.eQ,B.ep,B.lB],x.O)
D.bNh=new C.uX("forest","Forest",D.d6X,"story")
D.dGE=w([B.eG,B.eF,B.kl],x.O)
D.bNe=new C.uX("burgundy","Burgundy",D.dGE,"royal")
D.cOg=w([B.ax,B.mO,B.nk],x.O)
D.bNf=new C.uX("royal","Royal",D.cOg,"royal")
D.d9L=w([B.bx,B.cq,F.mU],x.O)
D.bNc=new C.uX("charcoal","Charcoal",D.d9L,"geo")
D.dEy=w([B.ch,B.e2,B.yE],x.O)
D.bNg=new C.uX("sunset","Sunset",D.dEy,"sunset")
D.dFk=w([B.fy,B.yG,B.ZT],x.O)
D.bNd=new C.uX("ocean","Ocean",D.dFk,"band")
D.A7=w([D.bNb,D.bNi,D.bNh,D.bNe,D.bNf,D.bNc,D.bNg,D.bNd],A.as("N<uX>"))
D.dah=w(["classic","ornate","parchment","minimal","midnight","emerald","rose","modern"],x.s)
D.daX=w([B.ao,B.aM,B.a_],x.O)
D.dct=w([B.eF,B.ep,B.de,B.jp,B.wy,B.cW,B.jU,B.cS,B.df],x.O)
D.dcu=w(["Make the cover dark blue with silver letters","Put the title at the top and make it bigger","Use a star sky and a heart picture","Add our family name under the title"],x.s)
D.fv8=new A.d0(B.dK,B.dU,8)
D.dcF=w([D.fv8],x.F)
D.ddV=w([B.ca,B.e2,B.kj],x.O)
D.bkD=new A.u(1,0.0196078431372549,0.03137254901960784,0.12156862745098039,B.q)
D.boL=new A.u(1,0.22745098039215686,0.16470588235294117,0.3843137254901961,B.q)
D.bsV=new A.u(1,0.5411764705882353,0.2901960784313726,0.3686274509803922,B.q)
D.dea=w([D.bkD,G.aki,D.boL,D.bsV,D.alA],x.O)
D.deu=w(["each","pcs","boxes","bags","hours","days","sq ft","gallons","lbs","ft","other"],x.s)
D.deL=w(["Yes! \ud83c\udf89","Hongera!","We did it!","Eeh, well done!"],x.s)
D.bi4=new A.u(1,0.8509803921568627,0.6431372549019608,0.2549019607843137,B.q)
D.bo4=new A.u(1,0.5411764705882353,0.35294117647058826,0.11764705882352941,B.q)
D.dfj=w([D.bi4,D.aio,D.bo4],x.O)
D.dg1=w([B.ca,B.hK],x.O)
D.dg7=w([G.nn,B.ie,G.ahb,B.cU],x.O)
D.dhL=w([B.cU,G.nn,B.ie,D.lA,B.cU],x.O)
D.diu=w([B.aW,B.Ca,B.yw],x.O)
D.eXX=new A.y(-0.65,0.6)
D.fas=new A.y(-0.2,0.95)
D.fbL=new A.y(0.25,0.95)
D.f0x=new A.y(0.7,0.6)
D.fcm=new A.y(1,0.1)
D.djl=w([Az.Vw,D.eXX,D.fas,D.fbL,D.f0x,D.fcm],x.G)
D.bqS=new A.u(1,0.5411764705882353,0.35294117647058826,0.2823529411764706,B.q)
D.bxa=new A.u(1,0.4196078431372549,0.25098039215686274,0.20392156862745098,B.q)
D.blF=new A.u(1,0.24705882352941178,0.1450980392156863,0.18823529411764706,B.q)
D.djs=w([D.bqS,D.bxa,D.blF],x.O)
D.djy=w([B.bN,B.c7,B.dM,B.aW],x.O)
D.dk6=w([B.i_,B.ch,B.wv],x.O)
D.dkw=w(["kahoot","fire","catch","plant","who","journey","lineup","school"],x.s)
D.dkJ=w([B.fC,B.cW],x.O)
D.bsn=new A.u(1,0.1411764705882353,0.2980392156862745,0.21176470588235294,B.q)
D.dlc=w([D.bsn,D.ah_],x.O)
D.dlo=w([B.cR,B.fB,B.fL],x.O)
D.dlA=w([B.aI,B.bm,B.de],x.O)
D.dmb=w([B.em,B.dm,B.ep],x.O)
D.dmz=w([B.dY,B.de,B.Gp],x.O)
D.dmD=w([B.bv,B.mL,B.df],x.O)
D.dmV=w(["\ud83e\udd47","\ud83e\udd48","\ud83e\udd49"],x.s)
D.brB=new A.u(1,0.6352941176470588,0.4745098039215686,0.24313725490196078,B.q)
D.bpK=new A.u(1,0.27450980392156865,0.20392156862745098,0.12156862745098039,B.q)
D.dnh=w([D.brB,D.aik,D.bpK],x.O)
D.do8=w(["7","3","+","42","\u03c0","\u2211"],x.s)
D.dpg=w([1,0,7,6,3,2],x.t)
D.a6B=w(["leather","linen","plain","stars","rays"],x.s)
D.dps=w([0.5,2,3.6],x.n)
D.dq2=w(["Pole, child. Listen again:","Do not worry. Even elders learn twice:","Eh, so close! Remember:"],x.s)
D.bVj=new A.Z(983781,"MaterialIcons",!1)
D.aDw=w([B.Q_,B.hA,B.kU,B.ij,F.asT,B.I7,B.qY,D.bVj,I.asy,B.Dn,B.r2,B.mY],A.as("N<Z>"))
D.a6F=w(["double","single","corners","none"],x.s)
D.bN0=new C.zJ("Little Seed","\ud83c\udf31",0)
D.bN2=new C.zJ("Young Listener","\ud83d\udc42",40)
D.bN1=new C.zJ("Storyteller","\ud83e\ude98",120)
D.bN_=new C.zJ("Village Pride","\ud83c\udfe1",300)
D.bMY=new C.zJ("Keeper of Roots","\ud83c\udf33",700)
D.bMZ=new C.zJ("Elder of the Fire","\ud83d\udd25",1500)
D.aDy=w([D.bN0,D.bN2,D.bN1,D.bN_,D.bMY,D.bMZ],A.as("N<zJ>"))
D.drj=w([B.cV,B.br,B.cS],x.O)
D.drA=w([],x.C)
D.DX=w([],x.u)
D.aNP=new A.k(225,528)
D.eZE=new A.y(D.aNP,1)
D.eAR=new A.k(350,548)
D.f5j=new A.y(D.eAR,0.95)
D.aNJ=new A.k(158,656)
D.f5c=new A.y(D.aNJ,1.12)
D.eBD=new A.k(92,544)
D.eV3=new A.y(D.eBD,0.93)
D.eAU=new A.k(398,614)
D.f0V=new A.y(D.eAU,1.04)
D.eAI=new A.k(318,662)
D.eQd=new A.y(D.eAI,1.1)
D.a6O=w([D.eZE,D.f5j,D.f5c,D.eV3,D.f0V,D.eQd],A.as("N<+(k,F)>"))
D.dtM=w(["Vizuri sana! That is very good.","Hongera! Congratulations, my child.","Safi! You listened well.","Asante, child. The fire is proud of you."],x.s)
D.duk=w(["\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe","\ud83d\udc69\ud83c\udfff","\ud83d\udc69\ud83c\udffd","\ud83d\udc69\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb3","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb3","\ud83e\uddd5","\ud83d\udc69\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc69\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dvu=w([B.cU,G.nn,B.ie,D.lA,B.cU,B.ie],x.O)
D.dwW=w([B.av,B.fB,B.jp],x.O)
D.dxk=w([-17,17],x.n)
D.dxE=w([-70,58],x.n)
D.dxG=w([-70,-30,20],x.n)
D.dyL=w([B.bv,B.mL,B.a_W],x.O)
D.dz2=w(["\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe","\ud83d\udc68\ud83c\udfff","\ud83d\udc68\ud83c\udffd","\ud83e\uddd4\u200d\u2642\ufe0f","\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc68\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dVN=new C.mi("construction","Construction","Jobsite & builds",B.r1)
D.dVU=new C.mi("house","Home Build","Houses & rooms",B.x6)
D.dVK=new C.mi("grocery","Grocery","Store & pantry",B.a4a)
D.dVJ=new C.mi("calculator","Calculations","Math & estimates",O.ar7)
D.dVS=new C.mi("lumber","Materials","Lumber & supplies",B.I4)
D.dVG=new C.mi("kitchen","Kitchen","Remodel & meals",A7.Qs)
D.bVf=new A.Z(983756,"MaterialIcons",!1)
D.dVL=new C.mi("landscape","Landscaping","Yard & garden",D.bVf)
D.dVF=new C.mi("plumbing","Plumbing","Pipes & water",B.pS)
D.dVV=new C.mi("electrical","Electrical","Wiring & power",B.hy)
D.dVD=new C.mi("store","Retail Shop","Daily business",B.k1)
D.dVE=new C.mi("paint_remodel","Paint & Remodel","Colors & walls",A7.Qn)
D.bUA=new A.Z(983311,"MaterialIcons",!1)
D.dVR=new C.mi("roofing","Roofing","Roofs & exteriors",D.bUA)
D.bVt=new A.Z(983986,"MaterialIcons",!1)
D.dVC=new C.mi("warehouse","Warehouse","Storage & stock",D.bVt)
D.dVP=new C.mi("vehicles","Vehicles","Fleet & transport",B.Dj)
D.bSr=new A.Z(62785,"MaterialIcons",!1)
D.dVI=new C.mi("farm","Farm","Crops & livestock",D.bSr)
D.dVH=new C.mi("restaurant","Restaurant","Food & catering",B.v8)
D.dVO=new C.mi("tools","Tools","Workshop gear",B.Df)
D.dVT=new C.mi("wallet","Cash & Wallet","Quick spending",B.lH)
D.dVQ=new C.mi("concrete","Concrete","Foundation work",F.arz)
D.dVM=new C.mi("blueprint","Blueprint","Plans & design",Ax.ar1)
D.a7e=w([D.dVN,D.dVU,D.dVK,D.dVJ,D.dVS,D.dVG,D.dVL,D.dVF,D.dVV,D.dVD,D.dVE,D.dVR,D.dVC,D.dVP,D.dVI,D.dVH,D.dVO,D.dVT,D.dVQ,D.dVM],A.as("N<mi>"))
D.dzJ=w([B.bs,B.br],x.O)
D.dAB=w([B.jc,B.pn,B.e0],x.O)
D.aj8=new A.u(1,0.8862745098039215,0.10588235294117647,0.23529411764705882,B.q)
D.ak6=new A.u(1,0.07450980392156863,0.40784313725490196,0.807843137254902,B.q)
D.bq4=new A.u(1,0.8470588235294118,0.6196078431372549,0,B.q)
D.bhz=new A.u(1,0.14901960784313725,0.5372549019607843,0.047058823529411764,B.q)
D.aEI=w([D.aj8,D.ak6,D.bq4,D.bhz],x.O)
D.dBP=w(["Oooh!","Pole!","Eh, so close!"],x.s)
D.a7n=w(["top","middle","bottom"],x.s)
D.dDt=w([B.cv,B.bm,B.de],x.O)
D.aF_=w(["\u25b2","\u25c6","\u25cf","\u25a0"],x.s)
D.bbe=new A.ad(0,B.I,B.ba,B.J,14)
D.aF3=w([D.bbe],x.V)
D.bp0=new A.u(1,0.22745098039215686,0.18823529411764706,0.25098039215686274,B.q)
D.dEg=w([D.ahD,D.a_V,D.bp0],x.O)
D.dEh=w([B.be,B.dm,B.ep],x.O)
D.eAr=new A.k(24,-8)
D.eB9=new A.k(48,0)
D.eAn=new A.k(24,6)
D.dG6=w([B.J,D.eAr,D.eB9,D.eAn],x.g)
D.dGx=w(["Rewrite this page in natural, professional Swahili","Correct the spelling","Rewrite this page in simpler words","Add a paragraph about the family farm","Make this page shorter"],x.s)
D.ewT={top:0,middle:1,bottom:2}
D.dJW=new A.bk(D.ewT,["Top","Middle","Bottom"],x.r)
D.ewo={double:0,single:1,corners:2,none:3}
D.dK1=new A.bk(D.ewo,["Double line","One line","Corners","None"],x.r)
D.exF={leather:0,linen:1,plain:2,stars:3,rays:4}
D.dLH=new A.bk(D.exF,["Leather","Linen","Smooth","Stars","Light rays"],x.r)
D.dLT=new A.bk(B.i4,[],A.as("bk<G,+(m,m)>"))
D.ewJ={gold:0,silver:1,rose:2,white:3,copper:4,black:5}
D.Ea=new A.bk(D.ewJ,[4293444714,4293257195,4293961912,4294967295,4292905548,4279310375],A.as("bk<m,G>"))
D.dQb=new H.Oc(32,null)
D.dQc=new H.Oc(40,null)
D.dQd=new H.Oc(46,null)
D.aNi=new C.auA(null)
D.ezi=new A.k(0,40)
D.ezj=new A.k(0,412)
D.ezm=new A.k(0,900)
D.ezv=new A.k(0,-34)
D.ezw=new A.k(0,-46)
D.ezy=new A.k(0,-74)
D.ezB=new A.k(100,300)
D.ezC=new A.k(10,14)
D.ezF=new A.k(10,-10)
D.ezK=new A.k(10,-46)
D.ezL=new A.k(10,-58)
D.ezM=new A.k(116,442)
D.ezO=new A.k(11,-1)
D.ezP=new A.k(11,-10)
D.ezQ=new A.k(11,-21)
D.aNE=new A.k(11,-60)
D.ezX=new A.k(14,-2)
D.ezY=new A.k(150,520)
D.a9C=new A.k(150,592)
D.eA0=new A.k(15,-15)
D.eA1=new A.k(16,-1)
D.eA4=new A.k(190,444)
D.eA7=new A.k(1,5)
D.eAf=new A.k(21,-78)
D.eAg=new A.k(222,615)
D.K8=new A.k(225,300)
D.a9E=new A.k(225,574)
D.eAq=new A.k(24,-52)
D.eAs=new A.k(250,210)
D.eAD=new A.k(2,-56)
D.aNT=new A.k(300,0)
D.eAE=new A.k(300,440)
D.eAH=new A.k(318,476)
D.eAK=new A.k(324,144)
D.a9H=new A.k(332,150)
D.eAM=new A.k(335,585)
D.eAN=new A.k(338,140)
D.eAO=new A.k(340,158)
D.eAQ=new A.k(34,-60)
D.EE=new A.k(36,-24)
D.eAS=new A.k(372,470)
D.eAT=new A.k(390,455)
D.eB1=new A.k(42,468)
D.eB2=new A.k(431,510)
D.eB3=new A.k(431,520)
D.eB4=new A.k(45,-92)
D.eB5=new A.k(46,20)
D.eB6=new A.k(46,-92)
D.eB7=new A.k(46,-94)
D.eB8=new A.k(47,-4)
D.eBa=new A.k(48,-4)
D.eBh=new A.k(4,-26)
D.eBp=new A.k(60,455)
D.eBy=new A.k(8,14)
D.eBC=new A.k(8,-76)
D.eBE=new A.k(95,575)
D.eBF=new A.k(98,-24)
D.eBH=new A.k(9,-2)
D.eBI=new A.k(9,-58)
D.aO1=new A.k(9,-79)
D.eBJ=new A.k(9,-9)
D.eCo=new A.k(16.5,8)
D.eCq=new A.k(3.2,0)
D.eCr=new A.k(-16.5,8)
D.eCy=new A.k(16.5,2)
D.eCB=new A.k(-3.2,0)
D.eCJ=new A.k(9.5,6)
D.eCM=new A.k(-10,14)
D.eCN=new A.k(-10,-12)
D.eCO=new A.k(-10,-58)
D.eCQ=new A.k(-11,-10)
D.eCS=new A.k(-11,-60)
D.eCT=new A.k(-12,-14)
D.eCU=new A.k(-12,-16)
D.eCZ=new A.k(-14,-2)
D.eD1=new A.k(-15,-15)
D.eD2=new A.k(-15,-3)
D.eD4=new A.k(-16,-1)
D.eDk=new A.k(-24,-52)
D.eDt=new A.k(-2,-34)
D.eDu=new A.k(-2,-38)
D.eDw=new A.k(-30,-100)
D.a9K=new A.k(-36,-24)
D.eDH=new A.k(-4,-26)
D.eDJ=new A.k(-4,-6)
D.eDS=new A.k(-8,-3)
D.eDT=new A.k(-8,-48)
D.eDW=new A.k(-9,-2)
D.eDY=new A.k(-9,-58)
D.eDZ=new A.k(-9,-79)
D.eE_=new A.k(-9,-9)
D.eE2=new A.k(-9.5,6)
D.eEg=new A.k(-16.5,2)
D.h3U=new A.D("Write a new book",null,B.hs,null,B.K,null,null,null,null,null,null,null)
D.eEP=new A.C(B.lh,D.h3U,null)
D.hi_=new A.D("Tap to go on",null,B.vT,null,null,null,null,null,null,null,null,null)
D.eFc=new A.C(B.kR,D.hi_,null)
D.at1=new A.ae(B.i2,18,B.c,null,null,null)
D.fXZ=new A.D("Add",null,B.lS,null,null,null,null,null,null,null,null,null)
D.djN=w([D.at1,B.p1,D.fXZ],x.p)
D.fse=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.djN,null)
D.eFf=new A.C(B.nE,D.fse,null)
D.eFh=new A.C(E.amM,Ac.Z7,null)
D.fRH=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h06=new A.D("New Project",null,D.fRH,null,null,null,null,null,null,null,null,null)
D.doz=w([D.at1,B.aa,D.h06],x.p)
D.fsg=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.doz,null)
D.eFw=new A.C(B.hj,D.fsg,null)
D.h2F=new A.D("Choose your header",null,A3.vS,null,null,null,null,null,null,null,null,null)
D.eFT=new A.C(B.ih,D.h2F,null)
D.bgM=new A.fm(2.2,null,null,null,null,B.cW,null,null,null,null)
D.fxX=new A.a6(22,22,D.bgM,null)
D.beV=new A.cv(B.A,null,null,D.fxX,null)
D.eFY=new A.C(E.amK,D.beV,null)
D.bFO=new A.R(14,2,14,6)
D.hg7=new A.D("The top of your book. Tap a design to see it.",null,W.rs,null,null,null,null,null,null,null,null,null)
D.eFZ=new A.C(D.bFO,D.hg7,null)
D.h1N=new A.D("\ud83c\udfc6 A new record!",null,B.h8,null,null,null,null,null,null,null,null,null)
D.eG0=new A.C(B.kR,D.h1N,null)
D.eHB=new A.j4(1,0.9098039215686274,0.9607843137254902,0.9137254901960784)
D.eHF=new A.j4(1,0.8784313725490196,0.8784313725490196,0.8784313725490196)
D.aOJ=new A.j4(1,0.9607843137254902,0.48627450980392156,0)
D.Kg=new A.j4(1,0.8274509803921568,0.1843137254901961,0.1843137254901961)
D.AI=new A.j4(1,0.1803921568627451,0.49019607843137253,0.19607843137254902)
D.eHL=new A.j4(1,0.12941176470588237,0.12941176470588237,0.12941176470588237)
D.hPR=new C.bk7(null)
D.bAM=new A.mX(D.hPR,null,B.aw,null,null)
D.aSn=new A.cS(0,0,0,0,null,null,D.bAM,null)
D.fY_=new A.D("\ud83c\udfc5",null,B.ac2,null,null,null,null,null,null,null,null,null)
D.eM9=new A.cS(null,0,-34,null,null,null,D.fY_,null)
D.eUH=new A.y("E","Sit by the fire again")
D.f_v=new A.y("C","Good Learner")
D.f38=new A.y("D","Still Growing")
D.f83=new A.y(-42,42)
D.f9u=new A.y("B","Faithful Listener")
D.fbN=new A.y("A","Keeper of the Family")
D.ff5=new A.aY(-17,0.7,0)
D.ffG=new A.aY(-8,0.95,1.3)
D.fgO=new A.aY(18,0.65,5.2)
D.fgQ=new A.aY(0,1.15,2.6)
D.fh9=new A.aY(9,0.9,3.9)
D.fj7=new A.aX([0,0,1,1])
D.aTY=new A.a1(0,0,520,160)
D.fpg=new A.a1(10,612,440,618)
D.fph=new A.a1(10,612,440,628)
D.fpk=new A.a1(14,-64,34,-12)
D.fpn=new A.a1(300,336,350,348)
D.aaE=new A.a1(30,96,420,346)
D.fpo=new A.a1(30,-9,46,1)
D.fpp=new A.a1(4,2,11,14)
D.fpr=new A.a1(-8,-12.5,8,-7)
D.fps=new A.a1(-16.5,-21,16.5,1)
D.fpt=new A.a1(60,342,88,348)
D.Vx=new A.a1(66,-66,94,-36)
D.fpu=new A.a1(6,8,10,14)
D.fpx=new A.a1(95,343,115,348)
D.fpy=new A.a1(-6.5,-74,6.5,-58)
D.fpG=new A.a1(-100,-74,100,-12)
D.fpH=new A.a1(-10,8,-6,14)
D.fpI=new A.a1(-11,2,-4,14)
D.fpJ=new A.a1(-11,-70,11,-56)
D.fpQ=new A.a1(-13,-24,13,-4)
D.fpX=new A.a1(-15,-21,15,0)
D.fq_=new A.a1(-16,-21,16,1)
D.fq0=new A.a1(-16,-21,16,2)
D.fq3=new A.a1(-16,-26,16,-6)
D.fqa=new A.a1(-230,-26,230,26)
D.fqz=new A.a1(-38,-26,12,-6)
D.fqC=new A.a1(-3,-70,3,-63)
D.fqD=new A.a1(-44,-22,44,0)
D.fqF=new A.a1(-46,-9,-30,1)
D.aU1=new A.a1(-80,-190,80,20)
D.fqM=new A.a1(-8,-26,40,-6)
D.fqN=new A.a1(-98,-80,92,-75)
D.fqO=new A.a1(-9,-15,9,-9)
D.hfF=new A.D("Let the AI write it from your tree",null,B.kd,null,B.K,null,null,null,null,null,null,null)
D.bO6=new A.cZ(1,B.cb,D.hfF,null)
D.dg0=w([E.QV,B.aa,D.bO6],x.p)
D.frS=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dg0,null)
D.fXD=new A.D("Save member",null,B.cl,null,null,null,null,null,null,null,null,null)
D.dxn=w([D.atS,B.aa,D.fXD],x.p)
D.fs2=new A.c1(B.aK,B.bb,B.j,B.m,null,B.p,null,0,D.dxn,null)
D.bZY=new A.ae(B.jz,14,B.b5,null,null,null)
D.fLo=new A.I(!0,B.b5,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0x=new A.D("Cashier",null,D.fLo,null,null,null,null,null,null,null,null,null)
D.dp5=w([D.bZY,B.b9,D.h0x],x.p)
D.fs6=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dp5,null)
D.fXE=new A.D("Transfer & settings",null,B.dl,null,null,null,null,null,null,null,null,null)
D.bLP=new A.bz(1,B.b7,D.fXE,null)
D.d6i=w([D.ats,B.ar,D.bLP],x.p)
D.fs7=new A.c1(B.aK,B.e,B.j,B.m,null,B.p,null,0,D.d6i,null)
D.fwF=new A.au(16,40)
D.fwK=new A.au(22,64)
D.fwQ=new A.au(280,88)
D.fxC=new A.a6(30,null,null,null)
D.bgB=new A.fm(2.5,null,null,null,null,B.b3,null,null,null,null)
D.fy_=new A.a6(22,22,D.bgB,null)
D.fWK=new A.D("The teacher is writing\u2026",null,B.B3,null,null,null,null,null,null,null,null,null)
D.bg0=new A.cv(B.A,null,null,D.fWK,null)
D.hJG=new A.b8("w",x.W)
D.fy2=new A.a6(null,56,D.bg0,D.hJG)
D.fyP=new A.iq(5,8,8,1,null)
D.fyX=new A.iq(2,12,12,1.05,null)
D.h0c=new A.D("Please enter a family tree name.",null,null,null,null,null,null,null,null,null,null,null)
D.fzG=new A.b3(D.h0c,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h0s=new A.D("Your shelf is full: six books is the most. Remove one to write another.",null,null,null,null,null,null,null,null,null,null,null)
D.aWl=new A.b3(D.h0s,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h8x=new A.D("Could not save project on this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fA9=new A.b3(D.h8x,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hj1=new A.D("All projects cleared",null,null,null,null,null,null,null,null,null,null,null)
D.fAe=new A.b3(D.hj1,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2D=new A.D("Syncing family trees with the database\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.fAl=new A.b3(D.h2D,null,null,null,null,null,null,null,null,null,null,null,null,B.fN,!1,null,null,null,B.t,null)
D.hgi=new A.D("Your new book is on the shelf.",null,null,null,null,null,null,null,null,null,null,null)
D.aWq=new A.b3(D.hgi,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2B=new A.D("Give the game a name and write at least 2 complete questions (a question, two or more answers, and the right one chosen).",null,null,null,null,null,null,null,null,null,null,null)
D.fAL=new A.b3(D.h2B,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fYe=new A.D("Choose male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fAN=new A.b3(D.fYe,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h6b=new A.D("You can make two games at most. Delete one to make another.",null,null,null,null,null,null,null,null,null,null,null)
D.fAT=new A.b3(D.h6b,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hjK=new A.D("Saved to QR Code Generator \u2192 Saved (NGMY Family Tree).",null,null,null,null,null,null,null,null,null,null,null)
D.fBz=new A.b3(D.hjK,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.heF=new A.D("Project saved, but the photo could not be stored. Try choosing the photo again.",null,null,null,null,null,null,null,null,null,null,null)
D.fBX=new A.b3(D.heF,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hj5=new A.D("Choose whether this person is male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fC_=new A.b3(D.hj5,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.ha7=new A.D("Could not save imported project to this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fC1=new A.b3(D.ha7,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4u=new A.D("Please enter a project name.",null,null,null,null,null,null,null,null,null,null,null)
D.fC2=new A.b3(D.h4u,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4v=new A.D("Could not read that project QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fD2=new A.b3(D.h4v,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h0e=new A.D("Enter a name and an amount greater than 0.",null,null,null,null,null,null,null,null,null,null,null)
D.fDj=new A.b3(D.h0e,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2g=new A.D("Could not open that file.",null,null,null,null,null,null,null,null,null,null,null)
D.fDD=new A.b3(D.h2g,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h9B=new A.D("Enter a name.",null,null,null,null,null,null,null,null,null,null,null)
D.fDU=new A.b3(D.h9B,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5g=new A.D("Enter an amount greater than zero.",null,null,null,null,null,null,null,null,null,null,null)
D.fDV=new A.b3(D.h5g,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fQs=new A.I(!0,B.bG,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFt=new A.f_("\u2665",null,null,B.d5,null,null,null,null,null,null,D.fQs)
D.fNF=new A.I(!0,B.aQ,null,null,null,null,28,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFG=new A.f_("Today: how well do you know the family?",null,null,B.d5,null,null,null,null,null,null,D.fNF)
D.fFV=new A.I(!0,B.qq,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fH1=new A.I(!0,D.kL,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHo=new A.I(!0,D.kL,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHs=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHA=new A.I(!0,D.fA,null,null,null,null,15,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHK=new A.I(!0,D.fA,null,null,null,null,13,B.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI4=new A.th(!0,B.tL,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIi=new A.I(!0,B.cU,null,null,null,null,10.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIm=new A.I(!0,D.kL,null,null,null,null,18,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIn=new A.I(!0,B.cU,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIs=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIv=new A.I(!0,B.cU,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ3=new A.I(!0,B.b5,null,null,null,null,26,B.u,null,-0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ4=new A.I(!0,B.af,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ6=new A.I(!0,B.aQ,null,null,null,null,15.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJw=new A.I(!0,B.c,null,null,null,null,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXE=new A.I(!0,B.aR,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXF=new A.I(!0,D.lz,null,null,null,null,12.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJX=new A.I(!0,B.cU,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ac6=new A.th(!0,B.V4,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ws=new A.I(!0,B.cU,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fK5=new A.I(!0,B.a_,null,null,null,null,12.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKa=new A.I(!0,D.fA,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKC=new A.I(!0,B.c,null,null,null,null,20,B.u,null,0.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLH=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXP=new A.I(!0,D.fA,null,null,null,null,14.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM0=new A.I(!0,B.af,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMc=new A.I(!0,D.fA,null,null,null,null,null,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMe=new A.I(!0,null,null,null,null,null,8,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMk=new A.I(!0,L.j0,null,null,null,null,16.5,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXT=new A.I(!0,D.fA,null,null,null,null,14.5,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNg=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNy=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNA=new A.I(!0,B.a_,null,null,null,null,13,B.a6,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNC=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fO_=new A.I(!0,B.c,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,A9.J3,null,null,null)
D.aY8=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOo=new A.I(!0,B.a_,null,null,null,null,17,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOK=new A.I(!0,B.iD,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fP8=new A.I(!0,B.bW,null,null,null,null,8,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPd=new A.I(!0,B.bB,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPp=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPs=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPA=new A.I(!0,D.Gy,null,null,null,null,40,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPL=new A.I(!0,B.b5,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQ7=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQf=new A.I(!0,B.af,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DO,null,null,null)
D.fQC=new A.I(!0,B.cU,null,null,null,null,130,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQK=new A.I(!0,B.cW,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQW=new A.I(!0,D.lA,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYw=new A.I(!0,D.fA,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Lx=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYy=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DO,null,null,null)
D.fRe=new A.I(!0,B.bW,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRi=new A.I(!0,G.nn,null,null,null,null,84,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRF=new A.I(!0,B.b5,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRW=new A.I(!0,D.fA,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSi=new A.I(!0,B.c,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSH=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTc=new A.I(!0,D.fA,null,null,null,null,18,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTh=new A.I(!0,B.ao,null,null,null,null,11.5,B.a6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTr=new A.I(!0,B.c,null,null,null,null,28,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acA=new A.I(!0,B.ao,null,null,null,null,12,B.a6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acE=new A.I(!0,D.lz,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fV7=new A.I(!0,B.c,null,null,null,null,8.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVq=new A.I(!0,B.aQ,null,null,null,null,27,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVw=new A.I(!0,L.j0,null,null,null,null,23,B.u,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVC=new A.I(!0,L.j0,null,null,null,null,21,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fW3=new A.D("Time:",null,B.hV,null,null,null,null,null,null,null,null,null)
D.fWp=new A.D("\ud83c\udfae",null,I.acp,null,null,null,null,null,null,null,null,null)
D.fWq=new A.D("Themes",null,B.rr,null,null,null,null,null,null,null,null,null)
D.fWS=new A.D("\ud83c\udfb2",null,B.xU,null,null,null,null,null,null,null,null,null)
D.fWW=new A.D("Delete this game?",null,B.kd,null,null,null,null,null,null,null,null,null)
D.fX2=new A.D("Add Item",null,B.cl,null,null,null,null,null,null,null,null,null)
D.fLW=new A.I(!0,B.a_,null,null,null,null,22,B.F,null,-0.3,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXs=new A.D("Debt receipt",null,D.fLW,null,B.K,null,null,null,null,null,null,null)
D.aYL=new A.I(!0,B.ao,null,null,null,null,11,B.a6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXL=new A.D("Person who owes",null,D.aYL,null,null,null,null,null,null,null,null,null)
D.fYI=new A.D("Notes",null,B.ace,null,null,null,null,null,null,null,null,null)
D.fZb=new A.D("New Tree",null,null,null,null,null,null,null,null,null,null,null)
D.fKT=new A.I(!0,B.c,null,null,null,null,11,B.F,null,0.25,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZd=new A.D("Share",null,D.fKT,null,null,null,null,null,null,null,null,null)
D.h_9=new A.D("Move your family trees",null,K.acx,null,null,null,null,null,null,null,null,null)
D.h_N=new A.D("Save invites",null,null,null,null,null,null,null,null,null,null,null)
D.h0r=new A.D("The cover design",null,null,null,null,null,null,null,null,null,null,null)
D.h0Q=new A.D("SAVE",null,D.Lx,null,null,null,null,null,null,null,null,null)
D.h1s=new A.D("The round button is the right answer.",null,W.xR,null,null,null,null,null,null,null,null,null)
D.h1M=new A.D("Remove this book?",null,B.h8,null,null,null,null,null,null,null,null,null)
D.fRC=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DO,null,null,null)
D.h2l=new A.D("Fireside Stories",null,D.fRC,null,null,null,null,null,null,null,null,null)
D.aZ9=new A.D("Download",null,B.cl,null,null,null,null,null,null,null,null,null)
D.h3_=new A.D("What should the AI do?",null,B.dl,null,null,null,null,null,null,null,null,null)
D.fKv=new A.I(!0,D.lz,null,null,null,null,13,B.u,null,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3e=new A.D("REPORT CARD",null,D.fKv,null,null,null,null,null,null,null,null,null)
D.h40=new A.D("Calabash Catch",null,B.acw,null,null,null,null,null,null,null,null,null)
D.h4q=new A.D("Take photo",null,null,null,null,null,null,null,null,null,null,null)
D.h4P=new A.D("\ud83c\udfe1",null,B.F5,null,null,null,null,null,null,null,null,null)
D.h5u=new A.D("Ribbon bookmark",null,B.jK,null,null,null,null,null,null,null,null,null)
D.fTb=new A.I(!0,B.b5,null,null,null,null,15,B.u,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5W=new A.D("NGMY.ORG",null,D.fTb,null,B.K,null,null,null,null,null,null,null)
D.h79=new A.D("Scan family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.fPt=new A.I(!0,B.c,null,null,null,null,13,B.a6,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7S=new A.D("Hold steady \u2014 worksheet QR scans instantly when in frame.",null,D.fPt,null,B.K,null,null,null,null,null,null,null)
D.h9_=new A.D("Delete",null,B.Wm,null,null,null,null,null,null,null,null,null)
D.h90=new A.D("Scan project QR",null,null,null,null,null,null,null,null,null,null,null)
D.h98=new A.D("Thumbnail",null,B.rr,null,null,null,null,null,null,null,null,null)
D.h9G=new A.D("Save the cover",null,B.d2,null,null,null,null,null,null,null,null,null)
D.h9L=new A.D("A question appears, and gourds with the answers fall from the baobab. Slide the basket and catch the RIGHT one. Three lives.",null,B.Ba,null,B.K,null,null,null,null,null,null,null)
D.ha8=new A.D("Your photos",null,B.rr,null,null,null,null,null,null,null,null,null)
D.hap=new A.D("Create Project",null,B.cl,null,null,null,null,null,null,null,null,null)
D.haL=new A.D("\u2b50 stars",null,As.Lq,null,null,null,null,null,null,null,null,null)
D.haZ=new A.D("Design your cover",null,A3.vS,null,null,null,null,null,null,null,null,null)
D.hb3=new A.D("Gallery",null,null,null,null,null,null,null,null,null,null,null)
D.hb6=new A.D("PICTURE",null,N.vY,null,null,null,null,null,null,null,null,null)
D.hb8=new A.D("\ud83c\udfaf",null,D.WO,null,null,null,null,null,null,null,null,null)
D.hbu=new A.D("Paid",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hbw=new A.D("You can undo it right after.",null,W.xR,null,null,null,null,null,null,null,null,null)
D.hc2=new A.D("Print",null,B.vV,null,null,null,null,null,null,null,null,null)
D.hcq=new A.D("Amount owed",null,D.aYL,null,null,null,null,null,null,null,null,null)
D.hcG=new A.D("Got it",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hde=new A.D("The whole book",null,null,null,null,null,null,null,null,null,null,null)
D.hdh=new A.D("Add to budget",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hdG=new A.D("Debtor signature",null,B.ace,null,null,null,null,null,null,null,null,null)
D.hdT=new A.D("Change icon",null,B.acd,null,null,null,null,null,null,null,null,null)
D.heG=new A.D("MADE BY THE SYSTEM, FROM YOUR TREE",null,V.tZ,null,null,null,null,null,null,null,null,null)
D.hf5=new A.D("Family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hfb=new A.D("Write a Kahoot-style game for your family. Everyone who opens this tree can play it. You can make 2 games at most.",null,B.WM,null,null,null,null,null,null,null,null,null)
D.hfw=new A.D("Download",null,B.vV,null,null,null,null,null,null,null,null,null)
D.hfx=new A.D("The person who planted this tree has not made a game yet.",null,An.xT,null,null,null,null,null,null,null,null,null)
D.hfB=new A.D("Change",null,B.rr,null,null,null,null,null,null,null,null,null)
D.hgo=new A.D("Clear all",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hgs=new A.D("WHAT SHOULD IT CHANGE?",null,N.vY,null,null,null,null,null,null,null,null,null)
D.hh_=new A.D("COLOUR",null,N.vY,null,null,null,null,null,null,null,null,null)
D.hhd=new A.D("Do it",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hhh=new A.D("Create Tree",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hhs=new A.D("Give me another clue",null,D.Lx,null,null,null,null,null,null,null,null,null)
D.hik=new A.D("Create Family Tree",null,B.fc,null,null,null,null,null,null,null,null,null)
D.hiu=new A.D("THE TEACHER EXPLAINS THESE",null,V.tZ,null,null,null,null,null,null,null,null,null)
D.fFU=new A.I(!0,E.kk,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiA=new A.D("Write the first page myself",null,D.fFU,null,null,null,null,null,null,null,null,null)
D.hj8=new A.D("Use this header",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hjf=new A.D("Create Project",null,E.aYq,null,null,null,null,null,null,null,null,null)
D.hLb=new C.ad7(1,"header")
D.adG=new C.ad7(2,"projects")
D.hLc=new C.ad7(3,"cashier")
D.adH=new C.ad7(4,"familyTree")
D.i_D=new C.cHj(0,"start")
D.i_E=new C.cHk(0,"start")
D.hLp=new C.a_8(null)
D.hMr=new C.a_I(null)
D.dLQ=new A.bk(B.i4,[],A.as("bk<m,GO>"))
D.drr=w([],x.dE)
D.drs=w([],x.M)
D.hN4=new C.bhj(D.dLQ,D.drr,D.drs,0,0,null,null)
D.b2F=new C.a0y(0,"intro")
D.b2G=new C.a0y(1,"countdown")
D.adT=new C.a0y(2,"ask")
D.XK=new C.a0y(3,"reveal")
D.b2H=new C.a0y(4,"end")
D.hPT=new C.tq(F.GH,D.lA,B.cU,F.m0,5,!1,!1,!1,0,null)
D.hPV=new C.tq(F.GH,B.eG,B.cU,B.bO,2,!0,!0,!1,2,B.cU)
D.hPX=new C.tq(B.qD,B.cW,B.cU,F.m0,2,!0,!1,!1,2,B.av)
D.hPY=new C.tq(F.GH,B.dY,B.cU,F.m0,5,!1,!1,!1,1,null)
D.hQ0=new C.tq(F.a0a,D.ak6,B.cU,F.m0,4,!0,!1,!0,0,null)
D.b2K=new C.tq(F.a0a,B.e2,B.cU,F.m0,3,!0,!1,!0,2,null)
D.b2L=new C.tq(F.t1,D.lA,B.c,F.m0,0,!1,!1,!0,0,null)
D.b2M=new C.tq(B.qD,B.ax,B.cU,B.bO,2,!0,!0,!1,2,B.e2)
D.b2N=new C.tq(B.qD,G.nn,B.ie,F.m0,5,!1,!1,!0,3,null)
D.hQ4=new C.tq(B.qD,B.e2,B.cU,F.m0,0,!0,!1,!1,0,B.ax)
D.b2O=new C.tq(F.GH,B.eG,B.cU,B.bO,1,!1,!0,!1,1,null)
D.b2P=new C.tq(F.Gf,B.av,B.ax,F.m0,4,!0,!1,!0,2,null)
D.hQ6=new C.tq(F.t1,B.av,B.eG,F.m0,3,!0,!1,!1,0,null)
D.hQ8=new C.tq(B.qD,B.dY,B.cU,B.bO,1,!1,!0,!1,1,null)
D.hQ9=new C.tq(F.Gf,D.aj8,B.c,F.m0,5,!1,!1,!0,0,null)
D.hQO=new C.a16(null)
D.i_M=new C.agv(0,"still")
D.Y6=new C.agv(1,"walk")
D.b3B=new C.agv(2,"pound")
D.b3C=new C.agv(3,"drum")
D.hWb=new C.a2n(0,"greet")
D.b3D=new C.a2n(1,"teach")
D.aec=new C.a2n(2,"ask")
D.hWc=new C.a2n(3,"feedback")
D.b3E=new C.a2n(4,"end")
D.Ye=new C.a2G(0,"intro")
D.Yf=new C.a2G(1,"asking")
D.Br=new C.a2G(2,"reacting")
D.aem=new C.a2G(3,"driving")
D.aen=new C.a2G(4,"arrived")
D.aev=new C.aM7(0,"projects")
D.b43=new C.aM7(1,"cashier")
D.hYh=new C.aM7(2,"familyTree")})()};
(a=>{a["fyWs5xEK9uj9M5lCQM1+nAJaF/Y="]=a.current})($__dart_deferred_initializers__);