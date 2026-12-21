((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A9,S,Z,Aa,P,A_,T,Ab,M,Ac,L,A0,U,H,E,Ad,V,Ae,A1,Af,Ag,Ah,Ai,Aj,Q,Ak,Al,N,A2,Am,A3,A4,A5,W,A6,An,Ao,Ap,G,Aq,Ar,As,A7,At,Au,Av,Aw,X,O,F,Ax,K,A8,I,Ay,Y,R,C={
bJP(b2,b3,b4){var w=0,v=A.j(x.cz),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bJP=A.e(function(b5,b6){if(b5===1)return A.f(b6,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uZ(null,""),$async$bJP)
case 3:b1=b6
if(B.a.i(b1).length===0)throw A.Y(y.z)
t=A.np(b1)
s=A.c4(b3.length,null,!1,x.h5)
r=x.f,q=x.N,p=x.z,o=x.j,n=x.gE,m="Translate these book pages into "+b4+". Translate the MEANING, not the words: write what a native speaker would naturally say, never a literal copy of the other language (many phrases, like \"family tree\", have no word-for-word twin and would not be understood). Keep the warm tone, every person's name and every place name exactly as written, and keep the paragraph breaks (a blank line between paragraphs). Do not add or remove any fact. If the source is flowery or exaggerated, say it plainly and warmly. Write people's names with normal capitals (Ikungu Ele), not in ALL CAPITALS. Write natural, correct "+b4+".",l=null,k=0
case 4:if(!(j=b3.length,k<j)){w=6
break}i=k+3
h=B.d.dq(b3,k,Math.min(i,j))
j=h.length
g=b3.length
b2.$2("Translating pages "+(k+1)+" to "+(k+j)+" of "+g+"\u2026",k/g)
j=A.cU(b4,"Swahili",0)?y.q:""
g=h.length
f=A.a([],n)
for(e=h.length,d=0;d<h.length;h.length===e||(0,A.I)(h),++d){a0=h[d]
f.push(A.J(["title",a0.a,"body",a0.b],q,q))}a1=m+j+"\nReply with JSON only, with exactly "+g+' pages in the same order: {"pages":[{"title":"...","body":"..."}]}\nPages:\n'+B.R.ar(f,null)+"\n"
a2=null
a3=0
case 7:if(!(a3<2&&a2==null)){w=8
break}w=10
return A.b(A.r3(t,a1,B.i9,"book",E.HU),$async$bJP)
case 10:a4=b6
l=a4.a
a5=a4.b
if(a5==null){w=9
break}a6=H.Sx(a5)
if(a6!=null&&o.b(a6.h(0,"pages"))&&J.ab(o.a(a6.h(0,"pages")))>=h.length)a2=o.a(a6.h(0,"pages"))
case 9:++a3
w=7
break
case 8:if(a2==null)throw A.Y(l!=null&&A.I4(l)?y.k:y.y)
for(j=J.a0(a2),a7=0;a7<h.length;++a7){a8=r.b(j.h(a2,a7))?A.a1(r.a(j.h(a2,a7)),q,p):B.cF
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
r.push(q==null?b3[a7]:q)}if(B.a.q(b4,"Swahili")){u=H.a5g(r,b2)
w=1
break}b2.$2("Done",1)
u=r
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJP,v)},
ajR(b7,b8,b9,c0,c1,c2,c3){var w=0,v=A.j(x.bV),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$ajR=A.e(function(c4,c5){if(c4===1)return A.f(c5,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uZ(null,""),$async$ajR)
case 3:b6=c5
if(B.a.i(b6).length===0)throw A.Y(y.z)
t=A.np(b6)
s=x.S
r=A.cD(c1,0,A.dw(4,"count",s),A.T(c1).c)
q=H.a5_(new A.O(r,new C.h2K(),r.$ti.k("O<aj.E,n>")).aL(0," "))
r=q==="sw"
if(!r){p=A.ag("swahili|kiswahili",!1,!1,!1,!1)
o=p.b.test(b8)}else o=!0
if(r)r="The book is written in Swahili: keep it in Swahili unless they ask for another language."
else r=q==="en"?"The book is written in English: keep it in English unless they ask for another language.":"Keep the language the book is already written in unless they ask for another."
n=r+(o?y.q:"")
m=new C.h2J(t)
w=c2==="cover"?4:5
break
case 4:b9.$2("Designing the cover\u2026",0.3)
w=6
return A.b(m.$1('You design the cover of a family book. The person asked: """'+b8+'"""\nCurrent cover settings: '+B.R.ar(b7,null)+"\nAllowed values: style one of "+B.d.aL(c3,", ")+"; emblem a number 0 to 11 (0 family tree, 1 heart, 2 home, 3 star, 4 people, 5 flower, 6 open book, 7 castle, 8 church, 9 paw, 10 leaf, 11 trophy); titleSize 18 to 36; position top, middle or bottom; frame double, single, corners or none; texture leather, linen, plain, stars or rays; foil gold, silver, rose, white, copper or black; ribbon true or false.\nAlso allowed: title and subtitle (the words on the cover) and author (a name line). Change ONLY what they asked for; leave the other settings out.\n"+n+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","cover":{...only the settings you change...}}\n'),$async$ajR)
case 6:l=c5
k=H.Sx(l==null?"":l)
if(k==null)throw A.Y("The AI could not design the cover just now. Nothing was changed.")
s=k.h(0,"message")
s=A.v(s==null?"I updated the cover.":s)
r=x.f
u=new C.arM(s,D.dS3,r.b(k.h(0,"cover"))?A.a1(r.a(k.h(0,"cover")),x.N,x.z):null)
w=1
break
case 5:r=c2==="page"
p=x.t
if(r){p=A.a([],p)
if(c0>=0&&c0<c1.length)p.push(c0)
j=p}else{p=A.a([],p)
for(i=0;i<c1.length;++i)p.push(i)
j=p}if(j.length===0)throw A.Y("There is no page to change.")
h=A.S(s,x.fz)
s=x.j,p=x.N,g=x.K,f='You edit a family book. The person asked: """'+b8+'"""\nRules: change ONLY what they asked for and keep everything else word for word. Keep every person\'s name, date and fact exactly (a name may be written with normal capitals, not ALL CAPITALS). Keep the paragraph breaks (a blank line between paragraphs). If they ask to correct or replace a word, change it everywhere it appears in these pages, including in the titles. If they ask to rewrite, shorten, add to or improve a page, do it properly with good, natural writing.\n'+n+"\nPages: ",e=x.ez,d=x.f,a0="",a1=0
case 7:if(!(a2=j.length,a1<a2)){w=9
break}a3=a1+5
a4=B.d.dq(j,a1,Math.min(a3,a2))
a2=r?"Changing the page\u2026":"Checking pages "+(a1+1)+" to "+(a1+a4.length)+" of "+j.length+"\u2026"
b9.$2(a2,a1/j.length)
a2=A.a([],e)
for(a5=a4.length,a6=0;a6<a4.length;a4.length===a5||(0,A.I)(a4),++a6){i=a4[a6]
a7=c1[i]
a2.push(A.J(["index",i,"title",a7.a,"body",a7.b],p,g))}w=10
return A.b(m.$1(f+B.R.ar(a2,null)+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","pages":[{"index":0,"title":"...","body":"..."}]}\nInclude ONLY the pages you changed, each with its full new text. If nothing needs changing in these pages, use "pages":[].\n'),$async$ajR)
case 10:l=c5
k=l==null?null:H.Sx(l)
if(k==null)throw A.Y(y.A)
if(a0.length===0){a2=k.h(0,"message")
a2=B.a.i(A.v(a2==null?"":a2)).length!==0}else a2=!1
if(a2)a0=B.a.i(A.v(k.h(0,"message")))
a8=k.h(0,"pages")
if(s.b(a8))for(a2=J.cL(a8,d),a5=J.aL(a2.a),a2=a2.$ti,a7=new A.jC(a5,a2.k("jC<1>")),a2=a2.c;a7.A();){a9=a2.a(a5.gO(a5))
b0=J.a0(a9)
b1=A.aJ(b0.h(a9,"index"))
i=b1==null?null:B.h.L(b1)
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
case 9:if(h.a!==0){s=h.$ti.k("bb<2>")
p=A.cv(new A.bb(h,s),new C.h2L(),s.k("L.E"),p)
p=H.a5_(A.oJ(p,3,A.a3(p).k("L.E")).aL(0," "))==="sw"
s=p}else s=!1
w=s?11:12
break
case 11:s=h.$ti.k("cx<1>")
b4=A.B(new A.cx(h,s),s.k("L.E"))
s=A.a([],x.L)
for(r=b4.length,a6=0;a6<b4.length;b4.length===r||(0,A.I)(b4),++a6){p=h.h(0,b4[a6])
p.toString
s.push(p)}w=13
return A.b(H.a5g(s,b9),$async$ajR)
case 13:b5=c5
for(s=J.a0(b5),i=0;i<b4.length;++i)h.n(0,b4[i],s.h(b5,i))
case 12:b9.$2("Done",1)
if(a0.length===0){s=h.a
if(s===0)s="I looked, and nothing needed changing."
else{r=s===1?"page":"pages"
r="Done. I updated "+s+" "+r+"."
s=r}}else s=a0
u=new C.arM(s,h,null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ajR,v)},
hYs(d,e,f){return A.cf(null,B.v.j(0.65),!1,null,new C.hdC(e,f),d,null,!0,!0,x.g2)},
arM:function arM(d,e,f){this.a=d
this.b=e
this.c=f},
h2K:function h2K(){},
h2J:function h2J(d){this.a=d},
h2L:function h2L(){},
hdC:function hdC(d,e){this.a=d
this.b=e},
bHv(b1){var w=0,v=A.j(x.aD),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$bHv=A.e(function(b2,b3){if(b2===1)return A.f(b3,v)
for(;;)switch(w){case 0:if(!B.d.aR(b1,new C.fPB())){u=null
w=1
break}t=B.d.cF(b1,new C.fPC())
s=$.U()
r=new A.pK(new A.pj())
q=A.wy(r,D.aVL)
p=A.M()
p.r=B.c.gp(0)
q.aF(D.aVL,p)
o=A.M()
o.r=B.a_.gp(0)
o.c=3.6
o.b=B.ae
o.d=B.bH
o.e=B.dR
n=new C.fPH(t)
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
s=$.U()
p=A.a([],x.v)
a3=new A.aK(s.r,B.ak,null,null,p)
for(s=b1.length,a4=!1,i=0;i<b1.length;b1.length===s||(0,A.I)(b1),++i){h=b1[i]
if(h==null){a4=!1
continue}a5=a1+(h.a-m)*a0
a6=a2+(h.b-l)*a0
if(!a4){a7=new A.b0(a5,a6)
p.push(a7)
a8=a3.f
if(a8!=null)a7.aj(a8)
a3.ac()
a4=!0}else{a7=new A.aq(a5,a6)
p.push(a7)
a8=a3.f
if(a8!=null)a7.aj(a8)
a3.ac()}}q.ae(a3,o)}else{p=A.a([],x.v)
a3=new A.aK(s.r,B.ak,null,null,p)
for(s=b1.length,a4=!1,i=0;i<b1.length;b1.length===s||(0,A.I)(b1),++i){h=b1[i]
if(h==null){a4=!1
continue}a9=n.$1(h)
a7=a9.a
a8=a9.b
if(!a4){a7=new A.b0(a7,a8)
p.push(a7)
a8=a3.f
if(a8!=null)a7.aj(a8)
a3.ac()
a4=!0}else{a7=new A.aq(a7,a8)
p.push(a7)
a8=a3.f
if(a8!=null)a7.aj(a8)
a3.ac()}}q.ae(a3,o)}w=4
return A.b(r.nJ().wf(520,160),$async$bHv)
case 4:w=3
return A.b(b3.hw(B.ht),$async$bHv)
case 3:b0=b3
u=b0==null?null:J.eW(B.dN.gaT(b0))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bHv,v)},
h0a(d){return C.iEK(d)},
iEK(d){var w=0,v=A.j(x.bW),u,t,s,r,q,p,o,n
var $async$h0a=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=d.bnz()
n=d.x!=null&&d.AD(null).length===0
if(d.x!=null)t=n?D.Bn:D.L0
else t=d.gWc()?D.L0:D.aQx
w=3
return A.b(C.bHv(d.ax),$async$h0a)
case 3:s=f
p.a=null
if(s!=null)p.a=A.aqp(s)
r=A.a72(null,"NGMY Cashier","Payment receipt \u2014 "+d.b)
p.b=p.c=null
q=d.x
if(q==null){p.c="Not paid yet"
p.b=D.aQx}else{p.c=C.xM(q,!0)
p.b=n?D.Bn:D.L0}r.a6g(A.hoA(new C.h0c(p,d,new C.h0d(),t,n,o),null,D.bMy,B.wf))
u=r.jF(0)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h0a,v)},
h7W(d){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$h7W=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(C.h0a(d),$async$h7W)
case 3:t=f
s=B.a.i(d.b)
r=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
q=A.aD(s,r,"_")
if(q.length>40)q=B.a.av(q,0,40)
u=Aj.I3(t,"ngmy_cashier_receipt_"+(q.length===0?d.a:q)+".pdf",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h7W,v)},
fPB:function fPB(){},
fPC:function fPC(){},
fPH:function fPH(d){this.a=d},
h0d:function h0d(){},
h0c:function h0c(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
h0b:function h0b(){},
he5(d,e){var w=0,v=A.j(x.H)
var $async$he5=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cf(null,B.v.j(0.55),!0,null,new C.he9(new A.cB(null,x.eF),e),d,null,!0,!0,x.H),$async$he5)
case 2:return A.h(null,v)}})
return A.i($async$he5,v)},
bKg(d,e,f,g){return C.iNi(d,e,f,g)},
iNi(d,e,f,g){var w=0,v=A.j(x.H),u,t,s,r
var $async$bKg=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:r=null
try{t=B.a.q(e,",")?B.d.gal(e.split(",")):e
r=B.cM.aN(t)}catch(q){r=null}if(r==null||r.length===0){d.M(x.q).f.T(D.fKE)
w=1
break}w=3
return A.b(A.cf(null,null,!0,null,new C.he1(g,r,f),d,null,!0,!0,x.H),$async$bKg)
case 3:case 1:return A.h(u,v)}})
return A.i($async$bKg,v)},
hea(d,e){var w=0,v=A.j(x.H)
var $async$hea=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cf(null,null,!0,null,new C.hed(new A.cB(null,x.eF),e),d,null,!0,!0,x.H),$async$hea)
case 2:return A.h(null,v)}})
return A.i($async$hea,v)},
b2N:function b2N(d,e){this.c=d
this.a=e},
ccA:function ccA(){},
bgj:function bgj(d,e){this.b=d
this.a=e},
he9:function he9(d,e){this.a=d
this.b=e},
he6:function he6(d){this.a=d},
he7:function he7(d,e,f){this.a=d
this.b=e
this.c=f},
he8:function he8(d,e){this.a=d
this.b=e},
he1:function he1(d,e,f){this.a=d
this.b=e
this.c=f},
he_:function he_(d){this.a=d},
he0:function he0(d,e,f){this.a=d
this.b=e
this.c=f},
hed:function hed(d,e){this.a=d
this.b=e},
heb:function heb(d){this.a=d},
hec:function hec(d,e,f){this.a=d
this.b=e
this.c=f},
fUR(d,e){var w=0,v=A.j(x.y),u,t
var $async$fUR=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a4K(d),$async$fUR)
case 3:t=g
J.n2(t,new C.fUS(e))
u=A.akA(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fUR,v)},
fUS:function fUS(d){this.a=d},
arZ:function arZ(d,e,f){this.c=d
this.d=e
this.a=f},
aH3:function aH3(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dYg:function dYg(d,e){this.a=d
this.b=e},
dY1:function dY1(d,e){this.a=d
this.b=e},
dY4:function dY4(d,e,f){this.a=d
this.b=e
this.c=f},
dY3:function dY3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dY2:function dY2(d,e){this.a=d
this.b=e},
dY5:function dY5(d,e){this.a=d
this.b=e},
dY_:function dY_(){},
dY0:function dY0(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dXZ:function dXZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dXK:function dXK(d){this.a=d},
dXL:function dXL(d,e,f){this.a=d
this.b=e
this.c=f},
dXM:function dXM(d,e){this.a=d
this.b=e},
dXJ:function dXJ(d){this.a=d},
dXR:function dXR(d,e){this.a=d
this.b=e},
dXI:function dXI(d){this.a=d},
dXS:function dXS(d,e,f){this.a=d
this.b=e
this.c=f},
dXT:function dXT(d,e,f){this.a=d
this.b=e
this.c=f},
dXH:function dXH(d,e){this.a=d
this.b=e},
dXU:function dXU(d,e,f){this.a=d
this.b=e
this.c=f},
dXG:function dXG(d,e){this.a=d
this.b=e},
dXV:function dXV(d,e){this.a=d
this.b=e},
dXF:function dXF(d){this.a=d},
dXW:function dXW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dXD:function dXD(){},
dXx:function dXx(d){this.a=d},
dXy:function dXy(d){this.a=d},
dXE:function dXE(d,e){this.a=d
this.b=e},
dXX:function dXX(d,e){this.a=d
this.b=e},
dXC:function dXC(d){this.a=d},
dXY:function dXY(d){this.a=d},
dXB:function dXB(){},
dXN:function dXN(d,e){this.a=d
this.b=e},
dXA:function dXA(d){this.a=d},
dXO:function dXO(d,e,f){this.a=d
this.b=e
this.c=f},
dXz:function dXz(d,e){this.a=d
this.b=e},
dXw:function dXw(d,e){this.a=d
this.b=e},
dXP:function dXP(d){this.a=d},
dXQ:function dXQ(d,e,f){this.a=d
this.b=e
this.c=f},
dYj:function dYj(){},
dYk:function dYk(d,e){this.a=d
this.b=e},
dYh:function dYh(d){this.a=d},
dYi:function dYi(d){this.a=d},
dYd:function dYd(d,e){this.a=d
this.b=e},
dYe:function dYe(d){this.a=d},
dY6:function dY6(d,e,f){this.a=d
this.b=e
this.c=f},
dY7:function dY7(d,e,f){this.a=d
this.b=e
this.c=f},
dY8:function dY8(d,e,f){this.a=d
this.b=e
this.c=f},
dY9:function dY9(d,e,f){this.a=d
this.b=e
this.c=f},
dYa:function dYa(d,e,f){this.a=d
this.b=e
this.c=f},
dYb:function dYb(d,e,f){this.a=d
this.b=e
this.c=f},
dYc:function dYc(d,e,f){this.a=d
this.b=e
this.c=f},
dYl:function dYl(){},
dYm:function dYm(){},
dYn:function dYn(){},
dYo:function dYo(d){this.a=d},
dYf:function dYf(d,e){this.a=d
this.b=e},
hU_(d){return B.d.du(D.a6Z,new C.fVC(d),new C.fVD())},
vg:function vg(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
fVC:function fVC(d){this.a=d},
fVD:function fVD(){},
anX:function anX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aZs:function aZs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V4:function V4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bk_:function bk_(){this.d=$
this.c=this.a=null},
dmI:function dmI(d,e){this.a=d
this.b=e},
dmG:function dmG(d,e){this.a=d
this.b=e},
dmH:function dmH(){},
dmJ:function dmJ(d,e){this.a=d
this.b=e},
hDa(d){var w,v,u,t=d.h(0,"id")
t=J.k(t==null?"":t)
w=d.h(0,"title")
w=J.k(w==null?"":w)
v=d.h(0,"body")
v=J.k(v==null?"":v)
u=d.h(0,"updatedAt")
u=A.bf(J.k(u==null?"":u))
return new C.nT(t,w,v,u==null?new A.W(Date.now(),0,!1):u)},
Mw(d,e){return C.iDj(d,e)},
iDj(d,e){var w=0,v=A.j(x.d),u,t=2,s=[],r,q,p,o,n,m,l
var $async$Mw=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.I)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$Mw)
case 7:r=g
o=B.a.i(d.toLowerCase())
q=A.aX(J.t(r.a,"ngmy_family_book_v1_"+o+"_"+e))
if(q==null||q.length===0){o=A.a([],x.I)
u=o
w=1
break}p=B.R.aM(0,q,null)
if(!x.j.b(p)){o=A.a([],x.I)
u=o
w=1
break}o=J.cL(p,x.f)
o=A.cv(o,new C.fYy(),o.$ti.k("L.E"),x.B)
n=A.a3(o).k("X<L.E>")
o=A.B(new A.X(o,new C.fYz(),n),n.k("L.E"))
B.d.aZ(o,new C.fYA())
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
return A.i($async$Mw,v)},
C0(d,e,f){var w=0,v=A.j(x.H),u,t,s,r
var $async$C0=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}w=3
return A.b(A.aB(),$async$C0)
case 3:t=h
s=B.a.i(d.toLowerCase())
r=J.b8(f,new C.hcE(),x.a)
r=A.B(r,r.$ti.k("aj.E"))
w=4
return A.b(t.aA("String","ngmy_family_book_v1_"+s+"_"+e,B.R.ar(r,null)),$async$C0)
case 4:case 1:return A.h(u,v)}})
return A.i($async$C0,v)},
aVz(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$aVz=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Mw(d,e),$async$aVz)
case 2:u=h
t=J.cK(u)
s=t.bn(u,new C.hlw(f))
if(s===-1)t.ck(u,0,f)
else t.n(u,s,f)
w=3
return A.b(C.C0(d,e,u),$async$aVz)
case 3:return A.h(null,v)}})
return A.i($async$aVz,v)},
bHZ(d,e,f){var w=0,v=A.j(x.H),u
var $async$bHZ=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Mw(d,e),$async$bHZ)
case 2:u=h
J.n2(u,new C.fUJ(f))
w=3
return A.b(C.C0(d,e,u),$async$bHZ)
case 3:return A.h(null,v)}})
return A.i($async$bHZ,v)},
bIf(d,e){return C.iDi(d,e)},
iDi(a2,a3){var w=0,v=A.j(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$bIf=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bIf)
case 7:r=a5
o=B.a.i(a2.toLowerCase())
q=A.aX(J.t(r.a,"ngmy_family_book_cover_v1_"+o+"_"+a3))
if(q==null||q.length===0){u=D.Qk
w=1
break}p=B.R.aM(0,q,null)
if(x.f.b(p)){o=A.a1(p,x.N,x.z)
n=o.h(0,"style")
n=J.k(n==null?"leather":n)
m=o.h(0,"title")
m=J.k(m==null?"":m)
l=o.h(0,"subtitle")
l=J.k(l==null?"":l)
k=A.aJ(o.h(0,"emblem"))
k=k==null?null:B.h.L(k)
if(k==null)k=0
if(D.EY.am(0,o.h(0,"foil")))j=A.cW(o.h(0,"foil"))
else j=J.z(o.h(0,"silver"),!0)?"silver":"gold"
i=A.aJ(o.h(0,"titleSize"))
if(i==null)i=null
i=B.h.D(i==null?25:i,18,36)
h=B.d.q(D.a8M,o.h(0,"position"))?A.cW(o.h(0,"position")):"middle"
g=B.d.q(D.a84,o.h(0,"frame"))?A.cW(o.h(0,"frame")):"double"
f=B.d.q(D.a80,o.h(0,"texture"))?A.cW(o.h(0,"texture")):"leather"
e=o.h(0,"author")
e=J.k(e==null?"":e)
d=J.z(o.h(0,"ribbon"),!1)
o=B.d.q(D.dfD,o.h(0,"header"))?A.cW(o.h(0,"header")):"classic"
o=new C.J5(n,m,l,k,j,i,h,g,f,e,!d,o)}else o=D.Qk
u=o
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
u=D.Qk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bIf,v)},
TI(d,e,f){return C.iMN(d,e,f)},
iMN(d,e,f){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$TI=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}t=4
w=7
return A.b(A.aB(),$async$TI)
case 7:r=h
w=8
return A.b(r.aA("String","ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+e,B.R.ar(f.ak(),null)),$async$TI)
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
return A.i($async$TI,v)},
T7(d,e){return C.iDk(d,e)},
iDk(d,e){var w=0,v=A.j(x.dy),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$T7=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.s)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$T7)
case 7:r=g
q=r.nX("ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e)
if(q!=null){n=A.B(q,x.N)
u=n
w=1
break}j=J
w=8
return A.b(C.Mw(d,e),$async$T7)
case 8:if(!j.cM(g)){n=B.a.i(d.toLowerCase())
m=J.lM(r.a,"ngmy_family_book_cover_v1_"+n+"_"+e)}else m=!0
p=m
n=x.s
o=p?A.a(["main"],n):A.a([],n)
w=9
return A.b(r.aA("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,o),$async$T7)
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
return A.i($async$T7,v)},
aja(d,e){var w=0,v=A.j(x.T),u,t,s,r
var $async$aja=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.T7(d,e),$async$aja)
case 3:s=g
r=J.a0(s)
if(r.gI(s)>=6){u=null
w=1
break}t=r.q(s,"main")?""+1000*Date.now()+"_"+r.gI(s):"main"
r.K(s,t)
w=5
return A.b(A.aB(),$async$aja)
case 5:w=4
return A.b(g.aA("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$aja)
case 4:u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$aja,v)},
a5s(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$a5s=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.T7(d,e),$async$a5s)
case 2:s=h
J.fO(s,f)
w=3
return A.b(A.aB(),$async$a5s)
case 3:u=h
w=4
return A.b(u.aA("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$a5s)
case 4:t=f==="main"?e:e+"~"+f
w=5
return A.b(u.U(0,"ngmy_family_book_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a5s)
case 5:w=6
return A.b(u.U(0,"ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a5s)
case 6:return A.h(null,v)}})
return A.i($async$a5s,v)},
nT:function nT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fYy:function fYy(){},
fYz:function fYz(){},
fYA:function fYA(){},
hcE:function hcE(){},
hlw:function hlw(d){this.a=d},
fUJ:function fUJ(d){this.a=d},
J5:function J5(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bVF:function bVF(d){this.a=d},
iN6(d,e,f,g,h,i,j){return A.a6(d,!1).c7(A.e2(new C.hdf(j,i,f,e,h,g),!0,null,x.H))},
T4(d,e,f,g,h){var w=0,v=A.j(x.y),u,t,s,r,q,p,o,n,m,l,k
var $async$T4=A.e(function(i,j){if(i===1)return A.f(j,v)
for(;;)switch(w){case 0:w=3
return A.b(C.T7(h,g),$async$T4)
case 3:k=j
if(d.e==null){u=!1
w=1
break}if(J.ab(k)>=6){d.M(x.q).f.T(D.aYb)
u=!1
w=1
break}w=4
return A.b(C.hYs(d,f,e),$async$T4)
case 4:t=j
if(t==null||d.e==null){u=!1
w=1
break}w=5
return A.b(C.aja(h,g),$async$T4)
case 5:s=j
if(s==null){u=!1
w=1
break}r=s==="main"?g:g+"~"+s
q=1000*Date.now()
p=A.a([],x.I)
for(o=t.d,n=0;n<o.length;++n){m=o[n]
l=B.a.i(m.a)
if(l.length===0)l="Page "+(n+1)
p.push(new C.nT(""+(q+n),l,B.a.i(m.b),new A.W(Date.now(),0,!1)))}w=6
return A.b(C.C0(h,r,p),$async$T4)
case 6:p=B.a.i(t.a)
w=p.length!==0?7:8
break
case 7:w=9
return A.b(C.TI(h,r,new C.J5("leather",p,"",0,"gold",25,"middle","double","leather","",!0,"classic")),$async$T4)
case 9:case 8:u=!0
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$T4,v)},
hdf:function hdf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a0U:function a0U(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aDY:function aDY(d,e){var _=this
_.d=d
_.e=!0
_.f=$
_.r=-1
_.x=_.w=!1
_.y=e
_.Q=_.z=$
_.c=_.a=null},
dnn:function dnn(d){this.a=d},
dnm:function dnm(d,e){this.a=d
this.b=e},
dnb:function dnb(d,e){this.a=d
this.b=e},
dn8:function dn8(d,e){this.a=d
this.b=e},
dmK:function dmK(d){this.a=d},
dmL:function dmL(d,e){this.a=d
this.b=e},
dnc:function dnc(d){this.a=d},
dmT:function dmT(d){this.a=d},
dmR:function dmR(d){this.a=d},
dmS:function dmS(d){this.a=d},
dmU:function dmU(d){this.a=d},
dn9:function dn9(d){this.a=d},
dna:function dna(){},
dmP:function dmP(d){this.a=d},
dmQ:function dmQ(d,e){this.a=d
this.b=e},
dmV:function dmV(d){this.a=d},
dmW:function dmW(d,e){this.a=d
this.b=e},
dnl:function dnl(d){this.a=d},
dnk:function dnk(d,e){this.a=d
this.b=e},
dnj:function dnj(d){this.a=d},
dn5:function dn5(d){this.a=d},
dn4:function dn4(d){this.a=d},
dn6:function dn6(d){this.a=d},
dmM:function dmM(d,e){this.a=d
this.b=e},
dn7:function dn7(d,e){this.a=d
this.b=e},
dmZ:function dmZ(d){this.a=d},
dn_:function dn_(d){this.a=d},
dmY:function dmY(){},
dn0:function dn0(d){this.a=d},
dn1:function dn1(d){this.a=d},
dn2:function dn2(d,e){this.a=d
this.b=e},
dn3:function dn3(d,e,f){this.a=d
this.b=e
this.c=f},
dmX:function dmX(d,e){this.a=d
this.b=e},
dne:function dne(d){this.a=d},
dnd:function dnd(){},
dnf:function dnf(d){this.a=d},
dng:function dng(d){this.a=d},
dnh:function dnh(d){this.a=d},
dni:function dni(d,e){this.a=d
this.b=e},
dmN:function dmN(d){this.a=d},
dmO:function dmO(d){this.a=d},
a0Y:function a0Y(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bko:function bko(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dp9:function dp9(d){this.a=d},
dpa:function dpa(d){this.a=d},
dp8:function dp8(d){this.a=d},
dpb:function dpb(d){this.a=d},
dp7:function dp7(d){this.a=d},
dpc:function dpc(d){this.a=d},
dp6:function dp6(d){this.a=d},
dpd:function dpd(d,e){this.a=d
this.b=e},
dp5:function dp5(d,e){this.a=d
this.b=e},
dpe:function dpe(d,e){this.a=d
this.b=e},
a0W:function a0W(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahA:function ahA(d,e,f){this.a=d
this.b=e
this.c=f},
aE0:function aE0(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dnC:function dnC(d,e){this.a=d
this.b=e},
dnB:function dnB(d,e){this.a=d
this.b=e},
dnG:function dnG(d){this.a=d},
dnF:function dnF(d,e){this.a=d
this.b=e},
dnD:function dnD(d){this.a=d},
dnE:function dnE(d){this.a=d},
dnH:function dnH(d){this.a=d},
dnI:function dnI(d){this.a=d},
dnA:function dnA(d,e){this.a=d
this.b=e},
dnz:function dnz(d,e){this.a=d
this.b=e},
Lw:function Lw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a05:function a05(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cUP:function cUP(d){this.a=d},
cUQ:function cUQ(){},
cUR:function cUR(d){this.a=d},
bhy:function bhy(d,e,f){this.b=d
this.c=e
this.a=f},
bhp:function bhp(d,e){this.b=d
this.a=e},
vh:function vh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0r:function a0r(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhw:function bhw(){var _=this
_.r=_.f=_.e=_.d=$
_.c=_.a=null},
ddS:function ddS(d,e,f){this.a=d
this.b=e
this.c=f},
ddR:function ddR(d,e){this.a=d
this.b=e},
deg:function deg(d){this.a=d},
de3:function de3(){},
deh:function deh(d){this.a=d},
de2:function de2(){},
dei:function dei(d,e){this.a=d
this.b=e},
de1:function de1(d,e){this.a=d
this.b=e},
dej:function dej(d,e){this.a=d
this.b=e},
de0:function de0(d,e){this.a=d
this.b=e},
dek:function dek(d){this.a=d},
de_:function de_(){},
del:function del(d,e){this.a=d
this.b=e},
ddZ:function ddZ(d,e){this.a=d
this.b=e},
dem:function dem(d){this.a=d},
deb:function deb(d,e){this.a=d
this.b=e},
den:function den(d){this.a=d},
deo:function deo(d){this.a=d},
deq:function deq(d){this.a=d},
der:function der(d){this.a=d},
dea:function dea(d,e){this.a=d
this.b=e},
des:function des(d,e){this.a=d
this.b=e},
aLh:function aLh(d){this.a=d},
bmY:function bmY(d){this.a=d},
bfG:function bfG(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.a=l},
anY:function anY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a3h:function a3h(d,e){this.a=d
this.b=e},
anZ:function anZ(d,e,f,g,h,i){var _=this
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
_.by$=h
_.ab$=i
_.c=_.a=null},
bVP:function bVP(d){this.a=d},
bVJ:function bVJ(d){this.a=d},
bVI:function bVI(d,e){this.a=d
this.b=e},
bVS:function bVS(d){this.a=d},
bVK:function bVK(d){this.a=d},
bVL:function bVL(d){this.a=d},
bVO:function bVO(d){this.a=d},
bVN:function bVN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bVQ:function bVQ(d,e){this.a=d
this.b=e},
bVR:function bVR(){},
bVM:function bVM(d){this.a=d},
bVG:function bVG(d,e){this.a=d
this.b=e},
bVH:function bVH(d){this.a=d},
bsD:function bsD(d,e){this.b=d
this.a=e},
aDZ:function aDZ(){},
iX(d,e){var w
$.U()
w=A.M()
w.b=B.ae
w.c=e
w.r=d.gp(0)
w.d=B.bH
w.e=B.dR
return w},
bHx(d,e,f,g,h,i,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.c
J.bs(j.save())
j.translate(e.a,e.b)
d.o_(0,a0?-f:f,f)
w=A.c1(B.hu,8,36)
v=B.v.j(0.3)
u=$.U()
t=A.M()
t.r=v.gp(0)
d.c5(w,t)
w=a1===D.Z8
s=w?Math.sin(g*5*a2):0
r=w?Math.abs(Math.sin(g*10*a2))*1.6:0
q=h.a
w=h.b
v=A.ap(w,B.v,0.3)
v.toString
if(!a3){v=s*7
d.ag(D.eKi,new A.m(-4+v,-2),C.iX(q,5))
d.ag(D.eHT,new A.m(4-v,-2),C.iX(q,5))}else{t=A.c1(B.KT,14,40)
p=A.M()
p.r=v.gp(0)
d.c5(t,p)}v=u.r
u=x.v
o=new A.aK(v,B.ak,k,k,A.a([],u))
t=-64-r
o.E(new A.b0(-11,t))
o.E(new A.co(-15,-40,-14,a3?-12:-18))
o.E(new A.aq(14,a3?-12:-18))
o.E(new A.co(15,-40,11,t))
o.E(new A.bA())
t=A.M()
t.r=w.gp(0)
d.ae(o,t)
u=new A.aK(v,B.ak,k,k,A.a([],u))
u.E(new A.b0(-12,-50-r))
v=-46-r
u.E(new A.aq(12,v))
u.E(new A.aq(12.5,-42-r))
u.E(new A.aq(-12.5,v))
u.E(new A.bA())
v=A.M()
v.r=h.c.gp(0)
d.ae(u,v)
switch(a1.a){case 2:w=Math.sin(g*3.4)
break
case 3:w=Math.sin(g*7.5)
break
default:w=s
break}if(a1===D.b5B){n=-52+w*14
d.ag(new A.m(10,n-22),new A.m(10,n+44),C.iX(F.H5,3.4))
d.ag(D.eKz,new A.m(9,n),C.iX(q,4))
d.ag(D.eIj,new A.m(10,n),C.iX(q,4))}else if(a1===D.b5C){d.ag(D.eJp,new A.m(-8,-26-Math.max(0,w)*6),C.iX(q,4))
d.ag(D.eGl,new A.m(8,-26-Math.max(0,-w)*6),C.iX(q,4))}else{w=s*3
v=-38-r
d.ag(D.eJt,new A.m(-12-w,v),C.iX(q,4))
d.ag(D.aPt,new A.m(12+w,v),C.iX(q,4))}w=A.M()
w.r=q.gp(0)
d.aF(D.fxm,w)
m=new A.m(0,-77-r)
w=A.c1(m,22,19)
v=A.M()
v.r=q.gp(0)
d.c5(w,v)
w=h.y
if(w!=null){v=A.c1(m.a_(0,I.we),15,24)
u=A.M()
u.r=w.gp(0)
d.c5(v,u)
u=m.a_(0,D.eGf)
v=A.M()
v.r=w.gp(0)
d.P(u,4,v)}else{w=A.c1(m.a_(0,B.rT),23,20)
v=h.d
u=A.M()
u.r=v.gp(0)
d.cQ(w,3.2986722862692828,2.827433388230814,!0,u)
w=h.e
if(w===3){d.ag(m.a_(0,D.eKx),m.a_(0,D.eJn),C.iX(v,2.2))
d.ag(m.a_(0,D.eIi),m.a_(0,D.eGc),C.iX(v,2.2))}if(w===4){w=m.a_(0,D.eKB)
u=A.M()
u.r=v.gp(0)
d.P(w,6,u)
u=m.a_(0,D.eIk)
w=A.M()
w.r=v.gp(0)
d.P(u,6,w)}}w=m.a_(0,D.eJc)
v=A.M()
v.r=B.iv.gp(0)
d.P(w,0.9,v)
v=m.a_(0,D.eJ1)
w=A.M()
w.r=B.iv.gp(0)
d.P(v,0.9,w)
if(i){l=m.a_(0,I.ab1)
w=A.c1(l,21,22)
v=A.M()
v.r=D.lZ.gp(0)
d.c5(w,v)
v=A.c1(l.a_(0,I.aPq),5,12)
w=A.M()
w.r=D.bl3.gp(0)
d.c5(v,w)
d.ag(l.a_(0,D.eKt),l.a_(0,I.aPO),C.iX(B.d0,1.4))
d.ag(D.aPt,new A.m(15,-88-r),C.iX(q,3.6))}j.restore()},
hSx(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=d.c
J.bs(r.save())
w=e.a
r.translate(w,e.b-h.x*f)
d.bU(0,f)
v=A.c1(B.dQ,18,96)
u=B.v.j(0.28)
$.U()
t=A.M()
t.r=u.gp(0)
d.c5(v,t)
t=A.c1(B.dQ,11,70)
v=B.v.j(0.2)
u=A.M()
u.r=v.gp(0)
d.c5(t,u)
d.lM(D.aVP,A.M())
C.ir4(d,g,h,i,j)
s=(k==null?D.ab6:k).a-w>=0?1:-1
w=A.M()
w.a=B.Nj
w.san(A.jU(new A.m(s*70,-60),new A.m(-s*70,-60),A.a([D.alh.j(0.5),D.alh.j(0.12),D.bsO.j(0.22)],x.O),A.a([0,0.55,1],x.n),B.w,null))
d.aF(D.aVP,w)
r.restore()
r.restore()},
ir4(a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,a0=A.ap(d,B.v,0.28)
a0.toString
w=A.ap(d,B.c,0.16)
w.toString
v=a2.b
u=A.ap(v,B.v,0.32)
u.toString
t=Math.sin(a4*1.9+a5)*0.8
s=a2.w
r=s?1.06:1
q=s?0.86:1
s=A.bx(D.fxn,B.us)
p=$.U()
o=A.M()
o.r=u.gp(0)
a1.aq(s,o)
o=A.bx(D.fxi,B.hV)
s=A.ap(v,B.v,0.18)
s.toString
n=A.M()
n.r=s.gp(0)
a1.aq(o,n)
n=A.bx(D.fxw,B.hV)
o=A.ap(v,B.v,0.1)
o.toString
s=A.M()
s.r=o.gp(0)
a1.aq(n,s)
s=A.M()
s.r=d.gp(0)
a1.c5(D.fxp,s)
s=A.M()
s.r=d.gp(0)
a1.c5(D.fw6,s)
s=a1.c
J.bs(s.save())
s.translate(a3.w,0)
J.bs(s.save())
a1.o_(0,q,q*(1+t*0.012))
o=a2.f
m=o&&!a2.r?25:28
n=x.v
l=new A.aK(p.r,B.ak,e,e,A.a([],n))
p=-m
k=p+2
l.E(new A.b0(k,-58))
l.E(new A.co(p-3,-62,p,-52))
l.E(new A.aq(p+4,-14))
l.E(new A.aq(m-4,-14))
l.E(new A.aq(m,-52))
l.E(new A.co(m+3,-62,m-2,-58))
l.E(new A.co(0,-70,k,-58))
l.E(new A.bA())
k=A.M()
k.r=v.gp(0)
a1.ae(l,k)
J.bs(s.save())
a1.ne(0,l)
switch(a2.x){case 1:for(j=0;j<5;++j){u=j*5
k=D.dnl[j]
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.b=B.ae
i.c=5
i.r=k.gp(0)
i.d=B.bH
i.e=B.dR
a1.ag(new A.m(-34+u,-64),new A.m(14+u,-14),i)}break
case 2:for(k=a2.c,h=-56;h<-14;h+=11)for(g=-26+B.n.F(B.n.ao(h,11),2)*6;g<28;g+=12){i=k.j(0.85)
$.U()
f=new A.ar(B.V,B.S,B.X,B.Y,B.W)
f.r=i.gp(0)
a1.P(new A.m(g,h),3.6,f)
f=new A.ar(B.V,B.S,B.X,B.Y,B.W)
f.r=u.gp(0)
a1.P(new A.m(g,h),1.6,f)}break
case 3:for(u=a2.c,g=-28;g<30;g+=8){k=u.j(0.7)
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.b=B.ae
i.c=1.6
i.r=k.gp(0)
i.d=B.bH
i.e=B.dR
a1.ag(new A.m(g,-64),new A.m(g,-14),i)}for(h=-60;h<-14;h+=8){k=u.j(0.7)
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.b=B.ae
i.c=1.6
i.r=k.gp(0)
i.d=B.bH
i.e=B.dR
a1.ag(new A.m(-30,h),new A.m(30,h),i)}break
default:a1.ag(D.eJW,D.eH0,C.iX(a2.c.j(0.9),3))}a1.ag(D.eKu,D.eJv,C.iX(B.v.j(0.18),1.6))
a1.ag(D.eGk,I.aPv,C.iX(B.v.j(0.18),1.6))
u=B.v.j(0.12)
k=$.U()
i=A.M()
i.r=u.gp(0)
a1.aF(D.fw2,i)
s.restore()
i=A.M()
i.r=a0.gp(0)
a1.aF(D.fwg,i)
n=new A.aK(k.r,B.ak,e,e,A.a([],n))
n.E(new A.b0(-9,-66))
n.E(new A.co(0,-57,9,-66))
n.E(new A.co(0,-60,-9,-66))
k=A.M()
k.r=d.gp(0)
a1.ae(n,k)
if(a2.e!==1)u=a2.r&&!o
else u=!0
if(u)a1.cQ(D.fwr,0.1,2.941592653589793,!1,C.iX(a2.c,2.2))
s.restore()
u=-56*q
o=a3.Q
if(o==null)o=D.abc
n=25*q
k=23*q
i=9*q
C.hNX(a1,new A.m(p*q+2,u),o,n,k,-1,v,d,i)
o=a3.as
p=o==null?D.Fq:o
C.hNX(a1,new A.m(m*q-2,u),p,n,k,1,v,d,i)
if(a3.at){a1.ag(D.eHL,D.eHH,C.iX(D.amg,4))
a1.ag(D.eHJ,D.eHF,C.iX(D.Hw.j(0.7),1.4))
u=A.M()
u.r=B.d0.gp(0)
a1.P(D.eHI,5,u)}s.restore()
u=a3.w
p=a3.e
o=a3.r
J.bs(s.save())
s.translate(u*1.2+p*4,-88+o-t*0.4)
a1.jC(0,a3.f)
a1.bU(0,r)
C.ir1(a1,a2,a3,a4,a5,d,a0,w)
s.restore()},
hNX(d,e,f,g,h,i,j,k,l){var w,v,u,t,s=f.aH(0,e),r=s.gcE(),q=r===0?B.hu:s.eC(0,r),p=B.h.D(r,Math.abs(g-h)+0.5,g+h-0.5),o=g*g,n=(o-h*h+p*p)/(2*p),m=Math.sqrt(Math.max(0,o-n*n))
o=-q.b
w=q.a
v=new A.m(o,w)
if(o*i<0)v=new A.m(-o,-w)
u=e.a_(0,q.aI(0,n)).a_(0,v.aI(0,m))
t=e.a_(0,q.aI(0,p))
d.ag(e,u,C.iX(j,l))
o=A.ap(j,B.v,0.2)
o.toString
d.ag(e,u,C.iX(o,l*0.35))
d.ag(u,t,C.iX(k,l*0.78))
o=A.ap(k,B.v,0.22)
o.toString
d.ag(u,t,C.iX(o,l*0.22))
$.U()
o=A.M()
o.r=j.gp(0)
d.P(u,l*0.55,o)
o=A.c1(t,l*1.15,l)
w=A.M()
w.r=k.gp(0)
d.c5(o,w)
w=-l
w=t.a_(0,new A.m(i*w*0.45,w*0.1))
o=A.M()
o.r=k.gp(0)
d.P(w,l*0.28,o)},
ir1(c2,c3,c4,c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=c3.d,c1=c3.e
if(c1===3||c1===4){w=A.c1(B.wd,40,38)
$.U()
v=A.M()
v.r=c0.gp(0)
c2.c5(w,v)}if(c1===4){$.U()
w=A.M()
w.r=c0.gp(0)
c2.P(D.eJD,9.5,w)
w=A.M()
w.r=c0.gp(0)
c2.P(D.eGB,9.5,w)}w=A.c1(D.eKS,10,6)
v=$.U()
u=A.M()
u.r=c8.gp(0)
c2.c5(w,u)
u=A.c1(D.eJ9,10,6)
w=A.M()
w.r=c8.gp(0)
c2.c5(u,w)
v=v.r
w=x.v
t=new A.aK(v,B.ak,b9,b9,A.a([],w))
t.E(new A.b0(0,-20))
t.E(new A.i8(13,-20,17,-9,16,2))
t.E(new A.i8(15,13,8,20,0,20))
t.E(new A.i8(-8,20,-15,13,-16,2))
t.E(new A.i8(-17,-9,-13,-20,0,-20))
t.E(new A.bA())
u=A.M()
u.san(A.wI(D.eKk,28,A.a([c9,c7,c8],x.O),A.a([0,0.55,1],x.n),B.w,b9,b9,0))
c2.ae(t,u)
u=c3.r
if(u){s=C.iX(c8.j(0.5),0.8)
c2.cQ(D.fxy,3.455751918948773,2.5132741228718345,!1,s)
c2.cQ(D.fw9,3.455751918948773,2.5132741228718345,!1,s)
c2.ag(D.eJA,I.aPZ,s)
c2.ag(D.eGx,D.eGo,s)
c2.cQ(D.fwq,2.2,1.4,!1,s)
c2.cQ(D.fw7,-0.4,1.4,!1,s)}switch(c1){case 0:for(r=0;r<16;++r){q=3.141592653589793*(1.02+0.96*r/15)
p=Math.cos(q)
o=Math.sin(q)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.r=c0.gp(0)
c2.P(new A.m(p*14.5,-3+o*17.5),4.3,n)}p=A.M()
p.r=c0.gp(0)
c2.cQ(D.fwF,3.141592653589793,3.141592653589793,!0,p)
break
case 1:p=new A.aK(v,B.ak,b9,b9,A.a([],w))
p.E(new A.b0(-15,-11))
p.E(new A.co(0,-30,15,-11))
p.E(new A.aq(13,-6))
p.E(new A.co(0,-12,-13,-6))
p.E(new A.bA())
o=A.M()
o.r=c3.c.gp(0)
c2.ae(p,o)
c2.ag(D.eJr,D.eGp,C.iX(G.nR,1.4))
o=A.M()
o.r=c0.gp(0)
c2.P(D.eJG,3,o)
o=A.M()
o.r=c0.gp(0)
c2.P(D.eGC,3,o)
o=new A.aK(v,B.ak,b9,b9,A.a([],w))
o.E(new A.b0(-13,6))
o.E(new A.co(-12,22,0,26))
o.E(new A.co(12,22,13,6))
o.E(new A.co(8,13,0,12))
o.E(new A.co(-8,13,-13,6))
o.E(new A.bA())
p=A.M()
p.r=B.hZ.gp(0)
c2.ae(o,p)
p=new A.aK(v,B.ak,b9,b9,A.a([],w))
p.E(new A.b0(-7,8))
p.E(new A.co(0,6,7,8))
p.E(new A.co(0,10.5,-7,8))
o=A.M()
o.r=B.bP.gp(0)
c2.ae(p,o)
break
case 2:m=c3.y
if(m==null)m=c3.b
p=new A.aK(v,B.ak,b9,b9,A.a([],w))
p.E(new A.b0(-17,-4))
p.E(new A.co(-20,-27,0,-29))
p.E(new A.co(20,-27,17,-4))
p.E(new A.co(0,-14,-17,-4))
p.E(new A.bA())
o=A.M()
o.r=m.gp(0)
c2.ae(p,o)
o=A.ap(m,B.v,0.3)
o.toString
c2.cQ(D.fwM,3.4,2.5,!1,C.iX(o,1.4))
o=A.ap(m,B.c,0.3)
o.toString
c2.cQ(D.fwy,3.6,2.2,!1,C.iX(o,1.2))
o=new A.aK(v,B.ak,b9,b9,A.a([],w))
o.E(new A.b0(11,-22))
o.E(new A.co(27,-34,25,-19))
o.E(new A.co(18,-18,11,-22))
p=A.ap(m,B.c,0.1)
p.toString
n=A.M()
n.r=p.gp(0)
c2.ae(o,n)
n=new A.aK(v,B.ak,b9,b9,A.a([],w))
n.E(new A.b0(11,-22))
n.E(new A.co(24,-12,27,-26))
n.E(new A.co(18,-22,11,-22))
o=A.ap(m,B.v,0.2)
o.toString
p=A.M()
p.r=o.gp(0)
c2.ae(n,p)
p=A.M()
p.r=c3.c.gp(0)
c2.P(D.eGq,3,p)
break
case 3:p=A.M()
p.r=c0.gp(0)
c2.cQ(D.fwJ,3.204424506661589,3.015928947446201,!0,p)
for(r=-3;r<=3;++r){p=A.ap(c0,B.c,0.18)
p.toString
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.ae
o.c=0.9
o.r=p.gp(0)
o.d=B.bH
o.e=B.dR
c2.ag(new A.m(r*3.6,-19+Math.abs(r)*0.8),new A.m(r*4.6,-4),o)}for(p=c3.c,l=0;l<2;++l){k=D.dDe[l]
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.ae
o.c=4.5
o.r=c0.gp(0)
o.d=B.bH
o.e=B.dR
c2.ag(new A.m(k,0),new A.m(k*1.12,22),o)
for(j=0;j<3;++j){o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.r=p.gp(0)
c2.P(new A.m(k*(1+j*0.04),7+j*6.5),1.8,o)}}break
case 4:p=A.M()
p.r=c0.gp(0)
c2.cQ(D.fwI,3.204424506661589,3.015928947446201,!0,p)
p=A.ap(c0,B.c,0.25)
p.toString
c2.ag(I.ab1,I.ab0,C.iX(p,1))
break
default:p=A.M()
p.r=c0.gp(0)
c2.cQ(D.fwa,3.267256359733385,2.8902652413026098,!0,p)}i=B.h.D(c4.b,0,1)*0.4+0.1
p=A.c1(D.eKE,5,8)
o=D.air.j(i)
n=A.M()
n.r=o.gp(0)
c2.c5(p,n)
n=A.c1(D.eJk,5,8)
p=D.air.j(i)
o=A.M()
o.r=p.gp(0)
c2.c5(n,o)
h=c4.e*2.4
o=new A.aK(v,B.ak,b9,b9,A.a([],w))
o.E(new A.b0(h-0.6,-2))
o.E(new A.co(h-3.4,6,h-2.6,7.4))
o.E(new A.co(h,8.8,h+2.6,7.4))
c2.ae(o,C.iX(c8.j(0.75),1.1))
o=A.M()
o.r=c8.gp(0)
c2.P(new A.m(h-1.5,7.2),0.7,o)
o=A.M()
o.r=c8.gp(0)
c2.P(new A.m(h+1.5,7.2),0.7,o)
g=B.h.F(c5*0.33+c6*0.37,1)>0.965?1:0
p=c4.d
o=c4.c>0.8?1.25:1
f=(1-g)*(1-p*0.6)*o
for(p=f<0.15,o=c3.f,n=f>0.12,e=2.5*f,d=c2.c,a0=e*2,a1=e*2.2,l=0;l<2;++l){a2=F.fG[l]
a3=c4.e
a4=a2>0?0.7:1
a5=a2*6.4+a3*2*a4
if(n){a3=Math.max(0.6,a0)
a4=A.c1(new A.m(a5,-3),a3,7)
a6=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a6.r=B.c.j(0.96).gp(0)
c2.c5(a4,a6)
a7=a5+c4.y*1.5
a8=-3+c4.z*0.7
J.bs(d.save())
a6=A.a([],w)
a4=new A.aK(v,B.ak,b9,b9,a6)
a6.push(new A.jP(A.c1(new A.m(a5,-3),a3,7)))
a4.ac()
a3=a4.e
if(a3==null)a3=a4.e=new A.EN(a4.glo().a.snapshot())
d.clipPath(a3.a,$.mI(),!0)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=D.bp3.gp(0)
c2.P(new A.m(a7,a8),2.1,a3)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=B.v.gp(0)
c2.P(new A.m(a7,a8),1.05,a3)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=B.c.gp(0)
c2.P(new A.m(a7-0.7,a8-0.7),0.55,a3)
d.restore()}a3=o?D.a0k:c8.j(0.9)
a4=o?1.5:1.1
a9=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a9.b=B.ae
a9.c=a4
a9.r=a3.gp(0)
a9.d=B.bH
a9.e=B.dR
a3=p?0.8:0
c2.cQ(A.c1(new A.m(a5,-3+a3),Math.max(1.2,a1),7.3500000000000005),3.2986722862692828,2.827433388230814,!1,a9)
a3=c4.c
b0=-9.2-a3*2.2
a4=a2*3.6
a6=a3<0?-a3*1.6:0
a3=a3>0?a3*0.6:0
if(u)b1=B.dY
else{b1=A.ap(c0,B.v,0.2)
b1.toString}b2=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b2.b=B.ae
b2.c=1.7
b2.r=b1.gp(0)
b2.d=B.bH
b2.e=B.dR
c2.ag(new A.m(a5-a4,b0-a6+0.4),new A.m(a5+a4,b0-0.6-a3),b2)}b3=B.h.D(c4.a,0,1)
if(o)b4=D.bzC
else{u=A.ap(c8,D.bsQ,0.6)
u.toString
b4=u}b5=c4.b
if(b3>0.06){b6=5+B.h.D(b5,0,1)*2.2
b7=1.2+b3*6.5
b8=new A.aK(v,B.ak,b9,b9,A.a([],w))
w=-b6
b8.E(new A.b0(w,11.5))
b8.E(new A.co(0,11.5+b7*0.2-c4.b*1.5,b6,11.5))
b8.E(new A.co(0,11.5+b7*1.5+c4.b*1.5,w,11.5))
b8.E(new A.bA())
v=A.M()
v.r=D.bsa.gp(0)
c2.ae(b8,v)
J.bs(d.save())
c2.ne(0,b8)
v=B.c.j(0.95)
u=A.M()
u.r=v.gp(0)
c2.aF(new A.a5(w,11,w+b6*2,13.2),u)
u=A.c1(new A.m(0,11.5+b7*1.1),b7*0.9,b6*1.4)
w=A.M()
w.r=D.bzH.gp(0)
c2.c5(u,w)
d.restore()
c2.ae(b8,C.iX(b4,1.1))}else{u=new A.aK(v,B.ak,b9,b9,A.a([],w))
p=11.5-b5*0.8
u.E(new A.b0(-5.2,p))
u.E(new A.co(0,13.1+b5*2.8,5.2,p))
c2.ae(u,C.iX(b4,1.5))
if(b5>0.6){w=new A.aK(v,B.ak,b9,b9,A.a([],w))
w.E(new A.b0(-4.6,11.8))
w.E(new A.co(0,15.1+b5*1.4,4.6,11.8))
w.E(new A.co(0,13.5,-4.6,11.8))
v=B.c.j(0.9)
u=A.M()
u.r=v.gp(0)
c2.ae(w,u)}}if(c4.b>0.2){c2.cQ(D.fwp,-1.2,2.2,!1,C.iX(c8.j(0.5),0.8))
c2.cQ(D.fwc,2.141592653589793,2.2,!1,C.iX(c8.j(0.5),0.8))}if(o&&c1!==2){c1=c3.c
w=A.M()
w.r=c1.gp(0)
c2.P(D.eJ2,1.7,w)
w=A.M()
w.r=c1.gp(0)
c2.P(D.eJ_,1.7,w)}},
iwZ(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.U(),f=new A.pK(new A.pj()),e=A.wy(f,h),d=a3.a,a0=a3.b,a1=Math.min(d/450,a0/900),a2=A.M()
a2.san(A.jU(B.J,new A.m(0,a0*0.46),D.djI,D.d9V,B.w,h))
e.aF(new A.a5(0,0,0+d,0+a0),a2)
a2=e.c
J.bs(a2.save())
a2.translate((d-450*a1)/2,(a0-900*a1)/2)
e.bU(0,a1)
w=new A.dZ()
w.cP(8)
for(v=0;v<120;++v){d=w.ah()
a0=w.ah()
u=w.ah()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=B.c.j(0.2+w.ah()*0.5).gp(0)
e.P(new A.m(d*450*1.4-90,a0*330-40),0.5+u*0.9,t)}J.bs(a2.save())
a2.translate(200,120)
e.jC(0,-0.5)
d=A.M()
a0=x.O
d.san(A.wI(B.J,230,A.a([D.bnG,B.L],a0),h,B.w,h,h,0))
e.c5(D.fwU,d)
a2.restore()
d=A.M()
d.san(A.wI(D.ab9,58,A.a([D.br9,B.L],a0),h,B.w,h,h,0))
e.P(D.ab9,58,d)
d=A.M()
d.r=D.bml.gp(0)
e.P(D.ab9,24,d)
d=A.M()
d.r=D.a0L.gp(0)
e.P(D.eHk,5,d)
d=A.M()
d.r=D.a0L.gp(0)
e.P(D.eHo,3.4,d)
d=A.M()
d.r=D.a0L.gp(0)
e.P(D.eHn,2.4,d)
for(d=x.v,s=0;s<3;++s,g=u){u=A.a([],d)
r=new A.aK(g.r,B.ak,h,h,u)
u.push(new A.b0(-60,420))
r.ac()
for(g=372+s*12,t=60+s*20,q=s*2,p=14-s*3,o=-60;o<=510;o+=8){n=new A.aq(o,g+Math.sin(o/t+q)*p+Math.sin(o/23+s)*3)
u.push(n)
m=r.f
if(m!=null)n.aj(m)
r.ac()}g=new A.aq(510,470)
u.push(g)
t=r.f
if(t!=null)g.aj(t)
r.ac()
g=new A.aq(-60,470)
u.push(g)
t=r.f
if(t!=null)g.aj(t)
r.ac()
g=new A.bA()
u.push(g)
u=r.f
if(u!=null)g.aj(u)
r.ac()
g=[D.bkS,D.bmV,D.bta][s]
u=$.U()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=g.gp(0)
e.ae(r,t)}for(l=0;l<4;++l){o=D.cDI[l]
k=384+B.n.F(o,11)
g=o-2
d=k-24
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.b=B.ae
u.c=2.4
u.r=D.a16.gp(0)
u.d=B.bH
u.e=B.dR
e.ag(new A.m(o,k),new A.m(g,d),u)
g=A.c1(new A.m(g,k-27),11,46)
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=D.a16.gp(0)
e.c5(g,u)
d=A.c1(new A.m(o-12,d),8,24)
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=D.a16.gp(0)
e.c5(d,u)}for(v=0;v<9;++v){g=B.n.F(v,3)
d=B.n.F(v,4)
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=D.bmo.j(0.8).gp(0)
e.P(new A.m(20+v*52+g*7,400+d*5),1.2,u)}g=A.M()
g.san(A.jU(D.eFU,D.eFX,D.dcg,B.xT,B.w,h))
e.aF(new A.a5(-200,412,650,1300),g)
j=new A.dZ()
j.cP(21)
for(v=0;v<260;++v){g=j.ah()
k=420+j.ah()*480
d=j.ah()
u=k/900+0.4
u=A.c1(new A.m(g*450,k),1+j.ah()*2*u,1.5+d*4*u)
g=j.hg()?B.c:B.v
d=new A.ar(B.V,B.S,B.X,B.Y,B.W)
d.r=g.j(0.06+j.ah()*0.06).gp(0)
e.c5(u,d)}J.bs(a2.save())
a2.translate(225,590)
e.o_(0,1,0.34)
g=A.M()
g.san(A.wI(B.J,250,A.a([D.bub,D.bng,D.bw6],a0),A.a([0,0.8,1],x.n),B.w,h,h,0))
e.P(B.J,250,g)
a2.restore()
for(v=0;v<40;++v){o=j.ah()*450
k=640+j.ah()*260
g=j.ah()
d=A.ap(D.akY,D.blT,j.ah())
d.toString
for(g=k-(6+g*10),i=-1;i<=1;++i){$.U()
a0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a0.b=B.ae
a0.c=1.3
a0.r=d.gp(0)
a0.d=B.bH
a0.e=B.dR
e.ag(new A.m(o+i*2,k),new A.m(o+i*5,g+Math.abs(i)*3),a0)}}C.ip6(e)
for(l=0;l<3;++l)C.isH(e,D.aDM[l])
C.isv(e,D.eHe)
for(o=118;o<190;o+=11){g=B.n.F(o,3)
d=B.n.F(o,4)
$.U()
a0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a0.b=B.ae
a0.c=2.4
a0.r=D.a12.gp(0)
a0.d=B.bH
a0.e=B.dR
e.ag(new A.m(o,452+g),new A.m(o+1,436+d),a0)}e.ag(D.eGm,D.eGF,C.iX(D.bmD,1.6))
a2.restore()
return f.nJ()},
ip6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=$.U().r,g=x.v,f=new A.aK(h,B.ak,i,i,A.a([],g))
f.E(new A.b0(358,462))
f.E(new A.i8(354,422,370,382,374,332))
f.E(new A.aq(410,332))
f.E(new A.i8(416,382,432,422,428,462))
f.E(new A.bA())
w=A.M()
w.san(A.jU(new A.m(354,0),new A.m(430,0),D.dKl,B.mf,B.w,i))
d.ae(f,w)
v=new A.dZ()
v.cP(4)
for(u=0;u<30;++u){t=364+v.ah()*56
s=462-v.ah()*126
w=v.ah()
r=v.ah()
q=B.v.j(0.18)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.b=B.ae
p.c=1.1
p.r=q.gp(0)
p.d=B.bH
p.e=B.dR
d.ag(new A.m(t,s),new A.m(t+w*3-1.5,s+8+r*12),p)}for(o=0;o<6;++o){n=D.doX[o]
w=n.a
r=392+w*12
q=-n.b
p=r+w*52
m=336+(q*46-8)
w=p+w*42
q=m+(q*34+4)
l=A.a([],g)
k=new A.aK(h,B.ak,i,i,l)
l.push(new A.b0(r,336))
k.ac()
r=new A.co(p,m,w,q)
l.push(r)
p=k.f
if(p!=null)r.aj(p)
k.ac()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.b=B.ae
r.c=8
r.r=D.ajf.gp(0)
r.d=B.bH
r.e=B.dR
d.ae(k,r)
for(j=0;j<6;++j){r=v.ah()
p=v.ah()
m=v.ah()
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=A.ap(D.bmu,D.bt8,v.ah()).j(0.92).gp(0)
d.P(new A.m(w+(r*36-18),q+(p*18-14)),8+m*7,l)}w+=0
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.b=B.ae
r.c=1.2
r.r=D.a12.gp(0)
r.d=B.bH
r.e=B.dR
d.ag(new A.m(w,q+8),new A.m(w,q+22),r)
q=A.c1(new A.m(w,q+28),13,7)
w=new A.ar(B.V,B.S,B.X,B.Y,B.W)
w.r=D.buy.gp(0)
d.c5(q,w)}},
isH(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=b5.a,a6=b5.b,a7=b5.c,a8=b5.d,a9=a7*0.5,b0=A.c1(new A.m(a5,a6+2),a9,a7*2.8),b1=B.v.j(0.3),b2=$.U(),b3=A.M()
b3.r=b1.gp(0)
b4.c5(b0,b3)
b2=b2.r
b3=x.v
w=new A.aK(b2,B.ak,a4,a4,A.a([],b3))
b0=a5-a7
b1=a6-a8
w.E(new A.b0(b0,b1))
w.E(new A.aq(b0,a6))
v=a5+a7
w.E(new A.co(a5,a6+a7*0.22,v,a6))
w.E(new A.aq(v,b1))
w.E(new A.bA())
u=A.M()
u.san(A.jU(new A.m(b0,0),new A.m(v,0),D.dp3,B.mf,B.w,a4))
b4.ae(w,u)
t=new A.dZ()
t.cP(B.n.S(a5*7))
v=b4.c
J.bs(v.save())
b4.ne(0,w)
for(s=0;s<40;++s){r=b0+t.ah()*a7*2
q=b1+t.ah()*a8
u=t.ah()
p=t.ah()
o=B.v.j(0.14)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.b=B.ae
n.c=1
n.r=o.gp(0)
n.d=B.bH
n.e=B.dR
b4.ag(new A.m(r,q),new A.m(r+4+u*5,q+p*2-1),n)}u=b1+5
p=a7*2
o=D.akU.j(0.75)
n=A.M()
n.r=o.gp(0)
b4.aF(new A.a5(b0,u,b0+p,u+7),n)
for(u=a7/5,o=b1+12,n=b1+20,m=b0+2,l=0;l<B.h.bb(u);++l){k=m+l*10
j=A.a([],b3)
i=new A.aK(b2,B.ak,a4,a4,j)
j.push(new A.b0(k,o))
i.ac()
h=new A.aq(k+5,n)
j.push(h)
g=i.f
if(g!=null)h.aj(g)
i.ac()
h=new A.aq(k+10,o)
j.push(h)
g=i.f
if(g!=null)h.aj(g)
i.ac()
h=new A.bA()
j.push(h)
j=i.f
if(j!=null)h.aj(j)
i.ac()
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=D.lZ.j(0.85).gp(0)
b4.ae(i,j)}u=A.a([],b3)
f=new A.aK(b2,B.ak,a4,a4,u)
b2=a6-8
f.E(new A.b0(b0,b2))
for(p/=6,l=0;l<=B.h.bb(p);++l){o=(l&1)===0?0:-5
o=new A.aq(b0+l*6,b2+o)
u.push(o)
n=f.f
if(n!=null)o.aj(n)
f.ac()}b4.ae(f,C.iX(D.akU.j(0.7),1.6))
v.restore()
b0=$.U().r
b2=new A.aK(b0,B.ak,a4,a4,A.a([],b3))
u=a7*0.1
p=a5+u
o=a7*0.28
n=p-o
m=a6+1
b2.E(new A.b0(n,m))
j=a6-a8*0.55
b2.E(new A.aq(n,j))
o=p+o
b2.E(new A.co(p,a6-a8*0.82,o,j))
b2.E(new A.aq(o,m))
b2.E(new A.bA())
m=A.M()
m.r=D.al5.gp(0)
b4.ae(b2,m)
m=A.M()
m.r=D.al5.gp(0)
b4.P(new A.m(a5-a7*0.62,a6-a8*0.5),u,m)
m=b5.e
u=b1-m
b2=a7*1.38
o=a5-b2
j=b1+4
p=a5+b2
e=new A.aK(b0,B.ak,a4,a4,A.a([],b3))
e.E(new A.b0(o,j))
n=b1-m*0.55
e.E(new A.co(a5-a9,n,a5,u))
e.E(new A.co(a5+a9,n,p,j))
e.E(new A.co(a5,b1+a7*0.34,o,j))
e.E(new A.bA())
b1=A.M()
n=a7*1.4
b1.san(A.jU(new A.m(a5-n,0),new A.m(a5+n,0),D.dsV,B.mf,B.w,a4))
b4.ae(e,b1)
J.bs(v.save())
b4.ne(0,e)
for(a9=p-o,s=0;s<70;++s){d=s/69
b1=Math.sin(d*3.141592653589793)
p=t.ah()
n=(t.hg()?B.v:D.bm1).j(0.16)
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.b=B.ae
i.c=0.9
i.r=n.gp(0)
i.d=B.bH
i.e=B.dR
b4.ag(new A.m(a5+(p-0.5)*3,u),new A.m(o+a9*d,j+b1*a7*0.3),i)}for(l=1;l<5;++l){a0=u+m*l/4.6
a1=b2*l/4.6
b1=A.a([],b3)
p=new A.aK(b0,B.ak,a4,a4,b1)
n=a0+2
b1.push(new A.b0(a5-a1,n))
p.ac()
n=new A.co(a5,a0+7+l*1.5,a5+a1,n)
b1.push(n)
b1=p.f
if(b1!=null)n.aj(b1)
p.ac()
b1=B.v.j(0.22)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.b=B.ae
n.c=1.2
n.r=b1.gp(0)
n.d=B.bH
n.e=B.dR
b4.ae(p,n)}v.restore()
for(s=0;s<46;++s){d=s/45
a2=o+a9*d
a3=j+Math.sin(d*3.141592653589793)*a7*0.3
b1=t.ah()
b2=t.ah()
v=new A.ar(B.V,B.S,B.X,B.Y,B.W)
v.b=B.ae
v.c=1.1
v.r=D.btC.gp(0)
v.d=B.bH
v.e=B.dR
b4.ag(new A.m(a2,a3),new A.m(a2+(b1-0.5)*2,a3+3+b2*4),v)}a9=new A.aK(b0,B.ak,a4,a4,A.a([],b3))
b0=u+4
a9.E(new A.b0(a5-2.5,b0))
a9.E(new A.aq(a5,u-7))
a9.E(new A.aq(a5+2.5,b0))
a9.E(new A.bA())
b0=A.M()
b0.r=D.bpy.gp(0)
b4.ae(a9,b0)},
isv(d,e){var w,v,u,t,s,r,q
for(w=e.a,v=e.b,u=v+0,t=v+-16,s=0;s<2;++s){r=w+K.aFZ[s]
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.b=B.ae
q.c=3
q.r=D.a12.gp(0)
q.d=B.bH
q.e=B.dR
d.ag(new A.m(r,u),new A.m(r,t),q)}u=A.c1(e.a_(0,I.aPp),24,36)
t=$.U()
r=A.M()
r.r=D.byO.gp(0)
d.c5(u,r)
t=new A.aK(t.r,B.ak,null,null,A.a([],x.v))
r=w-24
u=v-30
t.E(new A.b0(r,u))
t.E(new A.aq(w,v-54))
t.E(new A.aq(w+24,u))
t.E(new A.co(w,v-24,r,u))
t.E(new A.bA())
u=A.M()
u.r=D.ajZ.gp(0)
d.ae(t,u)},
irO(d){switch(B.n.F(d,8)){case 0:return D.b4O
case 1:return D.b4M
case 2:return D.b4L
case 3:return D.b4K
case 4:return D.b4N
case 5:return D.b4P
case 6:return D.hZz
default:return D.hZy}},
TG(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var w=new C.bsE()
w.a=n
w.b=q
w.c=g
w.d=r
w.y=h
w.z=i
w.e=t
w.r=o
w.x=f
w.Q=j==null?D.abc:j
w.as=k==null?D.Fq:k
C.hSx(d,e,p,C.irO(m),w,s,m,l)},
hU5(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
bXt:function bXt(){var _=this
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
tD:function tD(d,e,f,g,h,i,j,k,l,m){var _=this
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
bsE:function bsE(){var _=this
_.a=0
_.b=0.25
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0
_.as=_.Q=null
_.at=!1},
aog:function aog(){this.b=this.a=null},
aZx:function aZx(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bXl:function bXl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXm:function bXm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXn:function bXn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXo:function bXo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXp:function bXp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXq:function bXq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXr:function bXr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXs:function bXs(){},
bXk:function bXk(d){this.a=d},
ahJ:function ahJ(d,e){this.a=d
this.b=e},
afD:function afD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
NR(d){var w,v,u,t,s=A.a([],x.u)
for(w=d.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(!t.as&&B.a.i(t.b).length!==0)s.push(t)}s=new C.bW4(s)
s.bFT(d)
return s},
HH(d,e,f,g,h,i,j){var w,v=A.T(g).k("X<1>")
v=A.db(new A.X(g,new C.fI6(f),v),v.k("L.E"))
w=A.B(v,A.a3(v).k("cl.E"))
B.d.e_(w,d)
if(w.length===0)return null
v=A.a([f],x.s)
B.d.u(v,A.cD(w,0,A.dw(3,"count",x.S),A.T(w).c))
B.d.e_(v,d)
return new C.lT(e,v,B.d.c6(v,f),h,i,"tree",j)},
iOR(c5,c6,c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4="tf",b5="child",b6="children",b7="grandfather",b8="grandmother",b9="grandparent",c0=x.N,c1=A.S(c0,x.cg),c2=new C.hlm(c1),c3=x.s,c4=A.a([],c3)
for(w=c5.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)c4.push(B.a.i(w[u].b))
c4=A.jx(c4,c0)
t=A.B(c4,A.a3(c4).k("cl.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){s=B.a.i(w[u].x)
if(s.length!==0)c4.push(s)}c4=A.jx(c4,c0)
r=A.B(c4,A.a3(c4).k("cl.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){s=B.a.i(w[u].z)
if(s.length!==0)c4.push(s)}c4=A.jx(c4,c0)
q=A.B(c4,A.a3(c4).k("cl.E"))
for(c4=w.length,v=A.T(t).k("X<1>"),s=v.k("L.E"),p=A.T(w).k("X<1>"),o=p.k("L.E"),n=x.S,u=0;u<w.length;w.length===c4||(0,A.I)(w),++u){m=w[u]
l=B.a.i(m.b)
k=m.d
j=k==null
if(j)i=b3
else{h=c5.c
h===$&&A.d()
i=h.h(0,k)}if(i!=null){h=i.c
if(h===D.xn)g="father"
else g=h===D.p5?"mother":"parent"
h=B.a.i(i.b)
f=A.B(new A.X(t,new C.hlo(l),v),s)
e=h+" is the "+g+" of "+l
c2.$2("parent",C.HH(c6,"Who is the "+g+" of "+l+"?",h,f,e+".",e+". A family is a chain, and each person is a link.",20))
if(c7){d=A.B(new A.X(w,new C.hlp(i,m),p),o)
B.d.e_(d,c6)
c2.$2(b4,new C.lT("True or false: "+h+" is the "+g+" of "+l+".",A5.U2,0,"Yes, "+h+" is the "+g+" of "+l+".","",b4,15))
if(d.length!==0)c2.$2(b4,new C.lT("True or false: "+B.a.i(B.d.gH(d).b)+" is the "+g+" of "+l+".",A5.U2,1,"No, the "+g+" of "+l+" is "+h+".","",b4,15))}}a0=c5.Hg(m)
h=a0.length
if(h!==0){a1=a0[c6.aw(h)]
h=B.a.i(a1.b)
f=A.B(new A.X(t,new C.hlq(l,a0,c5),v),s)
e=a1.c
if(e===D.xn)e="son"
else e=e===D.p5?"daughter":b5
a2=l+" has "
a3=a0.length
a4=a3===1?b5:b6
c2.$2(b5,C.HH(c6,"Which of these people is a child of "+l+"?",h,f,h+" is the "+e+" of "+l+".",a2+a3+" "+a4+", and "+h+" is one of them.",20))
h=a0.length
a5=A.eC([h+1,h+2,Math.max(0,h-1)],n)
a5.U(0,a0.length)
h=a0.length
a4=A.a([],c3)
for(f=a5.$ti,e=new A.m7(a5,a5.r,f.k("m7<1>")),e.c=a5.e,f=f.c;e.A();){a3=e.d
a4.push(A.v(a3==null?f.a(a3):a3))}f=a0.length
e=""+f
f=f===1
a3=f?b5:b6
f=f?b5:b6
c2.$2("count",C.HH(c6,"How many children does "+l+" have?",""+h,a4,a2+e+" "+a3+".","Count them with me: "+l+" has "+e+" "+f+".",15))
if(a0.length>=2&&a0[0].Q!==a0[1].Q){h=B.a.i(B.d.gH(a0).b)
f=A.a([],c3)
for(e=A.T(a0),a2=e.k("ic<1>"),a3=new A.ic(a0,1,b3,a2),a3.mB(a0,1,b3,e.c),a3=new A.bO(a3,a3.gI(0),a2.k("bO<aj.E>")),a2=a2.k("aj.E");a3.A();){e=a3.d
f.push(B.a.i((e==null?a2.a(e):e).b))}c2.$2("oldest",C.HH(c6,"Who is the oldest child of "+l+"?",h,f,B.a.i(B.d.gH(a0).b)+" was born first.","The first born of "+l+" is "+B.a.i(B.d.gH(a0).b)+". The eldest child often helps to guide the younger ones.",20))}}a6=c5.au7(m)
if(a6!=null){h=B.a.i(a6.b)
f=A.B(new A.X(t,new C.hlr(l),v),s)
e=l+" is married to "+h
c2.$2("spouse",C.HH(c6,"Who is "+l+" married to?",h,f,e+".",e+". When two people marry, two families become one.",20))}if(j)i=b3
else{j=c5.c
j===$&&A.d()
i=j.h(0,k)}a7=b3
if(!(i==null)){k=i.d
if(!(k==null)){j=c5.c
j===$&&A.d()
k=j.h(0,k)
a7=k}}if(a7!=null){k=B.a.i(a7.b)
j=A.B(new A.X(t,new C.hls(l),v),s)
h=k+" is the "
f=a7.c
e=f===D.xn
if(e)a2=b7
else a2=f===D.p5?b8:b9
if(e)f=b7
else f=f===D.p5?b8:b9
c2.$2("grand",C.HH(c6,"Who is the grandparent of "+l+"?",k,j,h+a2+" of "+l+".",h+f+" of "+l+", two steps up the tree.",20))}a8=c5.aQd(m)
k=a8.length
if(k!==0){k=B.a.i(a8[c6.aw(k)].b)
j=A.B(new A.X(t,new C.hlt(l,a8,c5),v),s)
h=k+" and "+l
c2.$2("sibling",C.HH(c6,"Who is a brother or sister of "+l+"?",k,j,h+" share the same parent.",h+" are brother and sister: the same roots, two branches.",20))}k=B.a.i(m.x)
if(k.length!==0){j=A.B(r,c0)
B.d.u(j,D.cWQ)
h=l+" was born in "+k
c2.$2("place",C.HH(c6,"Where was "+l+" born?",k,j,h+".",h+". Every one of us comes from a place.",20))}k=B.a.i(m.z)
if(k.length!==0){j=A.B(q,c0)
B.d.u(j,D.ddo)
h=l+" works as "+k
f=h+"."
c2.$2("job",C.HH(c6,"What work does "+l+" do?",k,j,f,h+". Work is how we serve the family and the village.",20))
h=A.a([],c3)
for(j=w.length,a9=0;a9<w.length;w.length===j||(0,A.I)(w),++a9){b0=w[a9]
if(B.a.i(b0.z).toLowerCase()!==k.toLowerCase())h.push(B.a.i(b0.b))}c2.$2("who",C.HH(c6,"Who works as "+k+"?",l,h,f,"Remember: "+l+" works as "+k+".",20))}k=A.ag("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cH(m.w)
b1=k==null?b3:k.b[1]
if(b1!=null){b2=A.jc(b1,b3,b3)
c2.$2("year",C.HH(c6,"In which year was "+l+" born?",b1,A.a([""+(b2+2),""+(b2-3),""+(b2+5),""+(b2-1)],c3),l+" was born in "+b1+".",l+" was born in the year "+b1+".",25))}}return c1},
bIb(d,e,f,g){var w,v,u,t,s,r,q,p,o,n={},m=C.NR(d),l=new A.dZ()
l.cP(f)
w=C.iOR(m,l,g)
for(v=new A.dz(w,w.r,w.e);v.A();)J.hBe(v.d,l)
v=A.a3(w).k("cx<1>")
u=A.B(new A.cx(w,v),v.k("L.E"))
B.d.e_(u,l)
t=A.a([],x.J)
s=A.aS(x.N)
n.a=0
for(;;){if(!(t.length<e&&B.d.aR(u,new C.fWd(n,w))))break
for(v=u.length,r=0;r<u.length;u.length===v||(0,A.I)(u),++r){q=u[r]
if(t.length>=e)break
p=w.h(0,q)
p.toString
if(J.ab(p)>n.a){p=w.h(0,q)
p.toString
p=s.K(0,J.t(p,n.a).a)}else p=!1
if(p){p=w.h(0,q)
p.toString
t.push(J.t(p,n.a))}}++n.a}v=t.length
if(v<e){v=A.B(D.aCO,x.df)
B.d.e_(v,l)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.I)(v),++r){o=v[r]
if(t.length>=e)break
t.push(C.hSE(o,l))}}else if(!g&&v>3){o=C.hSE(D.aCO[l.aw(14)],l)
t[t.length-1-l.aw(3)]=o}return t},
hSE(d,e){var w=d.b,v=w[d.c]
w=A.B(w,x.N)
B.d.e_(w,e)
return new C.lT(d.a,w,B.d.c6(w,v),d.d,d.e,d.f,d.r)},
hY1(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=C.NR(a2),a1=new A.dZ()
a1.cP(a3)
w=A.a([],x.ar)
v=x.u
u=A.a([],v)
for(t=a0.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
if(a0.Hg(q).length>=2)u.push(q)}B.d.e_(u,a1)
for(s=u.length,p=x.t,o=x.s,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){n=u[r]
m=a0.Hg(n)
l=A.T(m)
k=new A.ic(m,0,5,l.k("ic<1>"))
k.mB(m,0,5,l.c)
j=k.d7(0)
if(new A.O(j,new C.hby(),A.T(j).k("O<1,G>")).fK(0).a<j.length)continue
m=B.a.i(n.b)
l=A.a([],o)
for(k=j.length,i=0;i<j.length;j.length===k||(0,A.I)(j),++i)l.push(B.a.i(j[i].b))
k=A.a([],p)
for(h=0;h<j.length;++h)k.push(h)
g=A.a([],p)
for(f=j.length,i=0;i<j.length;j.length===f||(0,A.I)(j),++i)g.push(C.aVj(a0,j[i]))
w.push(new C.aww("The children of "+m,"Tap two people to swap them. Put them in a line from the oldest to the youngest.",g,l,k))
if(w.length>=4)return w}u=x.S
e=A.S(u,x.do)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
J.bU(e.bZ(0,a0.apd(q),new C.hbz()),q)}if(e.a>=2&&w.length<4){t=e.$ti.k("cx<1>")
d=A.B(new A.cx(e,t),t.k("L.E"))
B.d.fn(d)
v=A.a([],v)
for(u=A.cD(d,0,A.dw(5,"count",u),A.T(d).c),t=u.$ti,u=new A.bO(u,u.gI(0),t.k("bO<aj.E>")),t=t.k("aj.E");u.A();){s=u.d
s=e.h(0,s==null?t.a(s):s)
s.toString
m=J.cK(s)
m.e_(s,a1)
v.push(m.gH(s))}u=A.a([],o)
for(t=v.length,r=0;r<v.length;v.length===t||(0,A.I)(v),++r)u.push(B.a.i(v[r].b))
t=A.a([],p)
for(h=0;h<v.length;++h)t.push(h)
s=A.a([],p)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.I)(v),++r)s.push(C.aVj(a0,v[r]))
w.push(new C.aww("Which generation comes first?","Tap two people to swap them. Put the eldest generation first and the youngest last.",s,u,t))}return w},
aTH(d){return B.d.aqH(D.aFj,new C.fRT(d))},
iDQ(d){return A.nW(new A.X(D.aFj,new C.fZu(d),x.av))},
bWT(d){return C.i6U(d)},
i6U(d){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bWT=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bWT)
case 7:r=f
q=B.a.i(d)
q=A.ew(J.t(r.a,"ngmy_family_stars_v1_"+q.toLowerCase()))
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
return A.i($async$bWT,v)},
Cj(d,e){return C.i6R(d,e)},
i6R(d,e){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o,n,m
var $async$Cj=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Cj)
case 7:r=g
p=B.a.i(d)
o=A.ew(J.t(r.a,"ngmy_family_stars_v1_"+p.toLowerCase()))
if(o==null)o=0
q=o+(e<0?0:e)
w=8
return A.b(r.aA("Int","ngmy_family_stars_v1_"+p.toLowerCase(),q),$async$Cj)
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
return A.i($async$Cj,v)},
bWS(d,e,f){return C.i6S(d,e,f)},
i6S(d,e,f){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bWS=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bWS)
case 7:r=h
q=B.a.i(d)
q=A.ew(J.t(r.a,"ngmy_family_best_v1_"+q.toLowerCase()+"_"+e+"_"+f))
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
return A.i($async$bWS,v)},
Ck(d,e,f,g){return C.i6T(d,e,f,g)},
i6T(d,e,f,g){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$Ck=A.e(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Ck)
case 7:r=i
p=B.a.i(d)
o=A.ew(J.t(r.a,"ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f))
q=o==null?0:o
w=g>q?8:9
break
case 8:w=10
return A.b(r.aA("Int","ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f,g),$async$Ck)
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
return A.i($async$Ck,v)},
bKu(d,e,f){var w
if(f<=0)return 0
w=d===f?20:0
return d*5+w+Math.min(e,8)},
hnt(d,e,f,g){return new C.amO(g,d==null?A.a(["","","",""],x.s):d,e,f)},
i4V(d){var w,v,u,t=d.h(0,"q")
t=J.k(t==null?"":t)
w=A.a([],x.s)
v=x.j
u=J.aL(v.b(d.h(0,"a"))?v.a(d.h(0,"a")):B.bK)
while(u.A())w.push(J.k(u.gO(u)))
u=x.N
w=A.cD(w,0,A.dw(4,"count",x.S),u).d7(0)
B.d.u(w,A.c4(Math.max(0,4-(v.b(d.h(0,"a"))?J.ab(v.a(d.h(0,"a"))):0)),"",!1,u))
v=A.aJ(d.h(0,"c"))
v=v==null?null:B.h.L(v)
v=B.n.D(v==null?0:v,0,3)
u=A.aJ(d.h(0,"s"))
u=u==null?null:B.h.L(u)
return C.hnt(w,v,B.n.D(u==null?20:u,5,60),t)},
hCo(d){var w,v,u,t,s,r,q=J.a0(d),p=q.h(d,"id")
p=J.k(p==null?"":p)
w=q.h(d,"title")
w=J.k(w==null?"":w)
v=A.a([],x.b)
u=x.j
q=J.aL(u.b(q.h(d,"qs"))?u.a(q.h(d,"qs")):B.bK)
u=x.f
t=x.N
s=x.z
while(q.A()){r=q.gO(q)
if(u.b(r))v.push(C.i4V(A.a1(r,t,s)))}return new C.Nz(p,w,v)},
hwm(d){var w,v=A.a([],x.c)
for(w=J.aL(d.z);w.A();)v.push(C.hCo(w.gO(w)))
return v},
aVj(d,e){var w=e.c===D.p5
if(d.apd(e)===0&&d.Hg(e).length!==0)return w?0:1
if(d.Hg(e).length!==0||d.au7(e)!=null)return w?2:3
return w?4:5},
hZ7(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.NR(a4),a3=new A.dZ()
a3.cP(a5)
w=A.a([],x.dT)
v=a2.b
u=A.B(v,x.P)
B.d.e_(u,a3)
t=x.s
s=A.a([],t)
for(r=v.length,q=0;q<v.length;v.length===r||(0,A.I)(v),++q)s.push(B.a.i(v[q].b))
for(v=u.length,r=x.N,p=x.ec,o=x.cc,n=o.k("L.E"),q=0;q<u.length;u.length===v||(0,A.I)(u),++q){m=u[q]
l=A.a([],t)
k=m.d
if(k==null)j=null
else{i=a2.c
i===$&&A.d()
j=i.h(0,k)}h=a2.Hg(m)
g=a2.au7(m)
f=a2.aQd(m)
k=B.a.i(m.x)
if(k.length!==0)l.push("I was born in "+k+".")
k=B.a.i(m.z)
if(k.length!==0)l.push("I work as "+k+".")
k=A.ag("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cH(m.w)
e=k==null?null:k.b[1]
if(e!=null)l.push("I was born in the year "+e+".")
k=f.length
if(k!==0){i=k===1?"brother or sister":"brothers and sisters"
l.push("I have "+k+" "+i+".")}k=h.length
if(k!==0){i=k===1?"child":"children"
l.push("I have "+k+" "+i+".")}if(g!=null)l.push("I am married to "+B.a.i(g.b)+".")
if(h.length!==0){k=m.c
if(k===D.xn)k="father"
else k=k===D.p5?"mother":"parent"
l.push("I am the "+k+" of "+B.a.i(B.d.gH(h).b)+".")}if(j!=null){k=j.c
if(k===D.xn)k="father"
else k=k===D.p5?"mother":"parent"
l.push("My "+k+" is "+B.a.i(j.b)+".")}if(l.length<3)continue
B.d.e_(l,a3)
B.d.aZ(l,new C.hlN())
d=B.a.i(m.b)
a0=A.B(new A.X(s,new C.hlO(d),o),n)
B.d.e_(a0,a3)
k=A.a([d],t)
i=A.T(a0)
a1=new A.ic(a0,0,3,i.k("ic<1>"))
a1.mB(a0,0,3,i.c)
B.d.u(k,a1)
B.d.e_(k,a3)
a1=C.aVj(a2,m)
i=new A.ic(l,0,4,p)
i.mB(l,0,4,r)
w.push(new C.bdP(d,a1,i.d7(0),k))
if(w.length>=5)break}return w},
hPG(d){return B.a.q(d,"married to")||B.a.q(d," of ")||B.a.X(d,"My ")?1:0},
hYc(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.NR(a4),a3=new A.dZ()
a3.cP(a5)
w=A.a([],x.gy)
v=x.u
u=A.a([],v)
for(t=a2.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
if(a2.Hg(q).length>=2)u.push(q)}B.d.e_(u,a3)
for(s=u.length,p=x.t,o=x.s,n=x.P,m=x.fT,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){l=u[r]
k=a2.Hg(l)
j=A.T(k)
i=new A.ic(k,0,4,j.k("ic<1>"))
i.mB(k,0,4,j.c)
h=i.d7(0)
i=A.a([],v)
for(k=t.length,j=l.a,g=0;g<t.length;t.length===k||(0,A.I)(t),++g){q=t[g]
if(q.a!==j&&!B.d.aR(h,new C.hca(q))&&q.d!==j)i.push(q)}B.d.e_(i,a3)
k=i.length
if(k===0)continue
k=Math.min(2,k)
j=new A.ic(i,0,k,m)
j.mB(i,0,k,n)
f=j.d7(0)
j=B.a.i(l.b)
k=C.aVj(a2,l)
i=A.a([],o)
for(e=h.length,g=0;g<h.length;h.length===e||(0,A.I)(h),++g)i.push(B.a.i(h[g].b))
e=A.a([],p)
for(d=h.length,g=0;g<h.length;h.length===d||(0,A.I)(h),++g)e.push(C.aVj(a2,h[g]))
d=A.a([],o)
for(a0=f.length,g=0;g<f.length;f.length===a0||(0,A.I)(f),++g)d.push(B.a.i(f[g].b))
a0=A.a([],p)
for(a1=f.length,g=0;g<f.length;f.length===a1||(0,A.I)(f),++g)a0.push(C.aVj(a2,f[g]))
w.push(new C.abH(j,k,i,e,d,a0))
if(w.length>=3)break}return w},
lT:function lT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bW4:function bW4(d){this.b=d
this.c=$},
bW5:function bW5(){},
bW6:function bW6(d){this.a=d},
fI6:function fI6(d){this.a=d},
hlm:function hlm(d){this.a=d},
hln:function hln(){},
hlo:function hlo(d){this.a=d},
hlp:function hlp(d,e){this.a=d
this.b=e},
hlq:function hlq(d,e,f){this.a=d
this.b=e
this.c=f},
hll:function hll(d,e){this.a=d
this.b=e},
hlr:function hlr(d){this.a=d},
hls:function hls(d){this.a=d},
hlt:function hlt(d,e,f){this.a=d
this.b=e
this.c=f},
hlk:function hlk(d,e){this.a=d
this.b=e},
fWd:function fWd(d,e){this.a=d
this.b=e},
aww:function aww(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
hby:function hby(){},
hbz:function hbz(){},
A6:function A6(d,e,f){this.a=d
this.b=e
this.c=f},
fRT:function fRT(d){this.a=d},
fZu:function fZu(d){this.a=d},
amO:function amO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQR:function bQR(){},
Nz:function Nz(d,e,f){this.a=d
this.b=e
this.c=f},
bdP:function bdP(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
hlN:function hlN(){},
hlO:function hlO(d){this.a=d},
abH:function abH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hca:function hca(d){this.a=d},
blf:function blf(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=-0.05
_.f=_.e=!1
_.r=0},
ahH:function ahH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=1},
am5:function am5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am6:function am6(d,e,f,g,h){var _=this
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
_.by$=g
_.ab$=h
_.c=_.a=null},
bOY:function bOY(d){this.a=d},
bOT:function bOT(){},
bOZ:function bOZ(){},
bOR:function bOR(){},
bOS:function bOS(){},
bOX:function bOX(d){this.a=d},
bOU:function bOU(d,e){this.a=d
this.b=e},
bOW:function bOW(d,e){this.a=d
this.b=e},
bOV:function bOV(d,e){this.a=d
this.b=e},
bOQ:function bOQ(d){this.a=d},
bgl:function bgl(d,e){this.b=d
this.a=e},
RJ:function RJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aDX:function aDX(d,e,f){this.b=d
this.c=e
this.a=f},
aCj:function aCj(d,e,f){this.a=d
this.b=e
this.c=f},
ax6:function ax6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ax7:function ax7(d,e,f){var _=this
_.d=$
_.y=_.x=_.w=_.r=_.f=_.e=0
_.Q=_.z=$
_.as=d
_.at=""
_.ax=-1
_.ch=_.ay=!1
_.dz$=e
_.bf$=f
_.c=_.a=null},
cvu:function cvu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvv:function cvv(d){this.a=d},
cvt:function cvt(d){this.a=d},
cvw:function cvw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cvx:function cvx(){},
cvy:function cvy(d,e){this.a=d
this.b=e},
cvz:function cvz(){},
cvA:function cvA(d){this.a=d},
cvq:function cvq(d){this.a=d},
cvr:function cvr(d,e){this.a=d
this.b=e},
cvs:function cvs(d,e,f){this.a=d
this.b=e
this.c=f},
cvl:function cvl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvn:function cvn(d,e){this.a=d
this.b=e},
cvo:function cvo(d,e){this.a=d
this.b=e},
cvm:function cvm(d,e){this.a=d
this.b=e},
cvk:function cvk(){},
cvp:function cvp(){},
bfP:function bfP(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cVT:function cVT(){},
aB4:function aB4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aB5:function aB5(d){var _=this
_.d=$
_.e=0
_.f=1
_.y=_.x=_.w=_.r=0
_.z=d
_.Q=-1
_.ax=_.at=_.as=!1
_.ay=0
_.c=_.a=_.ch=null},
cKs:function cKs(d){this.a=d},
cKr:function cKr(d){this.a=d},
cKA:function cKA(d,e){this.a=d
this.b=e},
cKB:function cKB(d,e){this.a=d
this.b=e},
cKC:function cKC(d){this.a=d},
cKz:function cKz(d){this.a=d},
cKD:function cKD(d){this.a=d},
cKE:function cKE(d,e){this.a=d
this.b=e},
cKF:function cKF(){},
cKG:function cKG(d){this.a=d},
cKu:function cKu(d){this.a=d},
cKv:function cKv(d,e){this.a=d
this.b=e},
cKt:function cKt(d,e){this.a=d
this.b=e},
cKw:function cKw(){},
cKx:function cKx(){},
cKy:function cKy(d,e){this.a=d
this.b=e},
aC3:function aC3(){},
aJB:function aJB(){},
htS(d){var w=d.a,v=d.b,u=Math.min(w/450,v/900)
return new A.bv2((w-450*u)/2,(v-900*u)/2,u)},
ahv:function ahv(){},
fjH:function fjH(d){this.a=d},
aNw:function aNw(d){var _=this
_.a=d
_.b=null
_.c=""
_.d=0},
fu5:function fu5(d){this.a=d},
ao6:function ao6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao7:function ao7(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=$
_.w=e
_.z=_.y=_.x=0
_.at=_.as=_.Q=!1
_.ay=_.ax=-9
_.qA$=f
_.Nq$=g
_.apM$=h
_.by$=i
_.ab$=j
_.c=_.a=null},
bWR:function bWR(d){this.a=d},
bWQ:function bWQ(){},
bWO:function bWO(d){this.a=d},
bWM:function bWM(){},
bWN:function bWN(d){this.a=d},
bWJ:function bWJ(d,e){this.a=d
this.b=e},
bWK:function bWK(){},
bWL:function bWL(d){this.a=d},
bWP:function bWP(d,e){this.a=d
this.b=e},
bWI:function bWI(d){this.a=d},
bwN:function bwN(d,e){this.b=d
this.a=e},
fjI:function fjI(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fjJ:function fjJ(d,e,f){this.a=d
this.b=e
this.c=f},
fjK:function fjK(d,e,f){this.a=d
this.b=e
this.c=f},
fjL:function fjL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fjM:function fjM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fjN:function fjN(){},
ao4:function ao4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao5:function ao5(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.x=_.w=_.r=_.f=0
_.y=-1
_.Q=_.z=$
_.as=e
_.ch=_.ay=_.ax=_.at=!1
_.cx=_.CW=-9
_.qA$=f
_.Nq$=g
_.apM$=h
_.by$=i
_.ab$=j
_.c=_.a=null},
bWu:function bWu(){},
bWF:function bWF(d,e){this.a=d
this.b=e},
bWG:function bWG(d){this.a=d},
bWH:function bWH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bWB:function bWB(){},
bWA:function bWA(d,e){this.a=d
this.b=e},
bWC:function bWC(d,e){this.a=d
this.b=e},
bWD:function bWD(){},
bWE:function bWE(d){this.a=d},
bWw:function bWw(d){this.a=d},
bWx:function bWx(d){this.a=d},
bWy:function bWy(d){this.a=d},
bWv:function bWv(d,e){this.a=d
this.b=e},
bWz:function bWz(d){this.a=d},
bn5:function bn5(d,e){this.b=d
this.a=e},
dz9:function dz9(){},
a3A:function a3A(d,e){this.a=d
this.b=e},
ao0:function ao0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao1:function ao1(d,e,f,g,h,i){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=-1
_.at=_.as=_.z=_.y=_.x=0
_.ch=_.ay=_.ax=!1
_.cy=_.cx=_.CW=0
_.db=2.6
_.qA$=e
_.Nq$=f
_.apM$=g
_.by$=h
_.ab$=i
_.c=_.a=null},
bWg:function bWg(d){this.a=d},
bWf:function bWf(){},
bWe:function bWe(){},
bW8:function bW8(){},
bW9:function bW9(){},
bWd:function bWd(d,e,f){this.a=d
this.b=e
this.c=f},
bWc:function bWc(d){this.a=d},
bWa:function bWa(d,e){this.a=d
this.b=e},
bWb:function bWb(d){this.a=d},
bmv:function bmv(d,e){this.b=d
this.a=e},
aE_:function aE_(){},
bk1:function bk1(){},
aE1:function aE1(){},
bk2:function bk2(){},
aE2:function aE2(){},
bk3:function bk3(){},
uQ(d,e,f,g,h){var w,v,u=null,t=A.o(18),s=A.a([],x.V)
s.push(new A.ac(0,B.G,f.j(0.4),B.hI,14))
w=x.p
v=A.a([],w)
if(g!=null)B.d.u(v,A.a([A.V(g,h,u,u,u,20),B.aa],w))
v.push(A.c(d,u,u,u,u,u,u,A.l(u,u,h,u,u,u,u,u,u,u,u,15,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u))
return A.aA(u,A.q(u,A.A(v,B.l,u,B.e,B.P,0,u,u),B.f,u,u,new A.p(f,u,u,t,s,u,B.m),u,u,u,u,B.PZ,u,u,u),B.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,u,!1,B.a4)},
hDb(d,e,f,g,h,i,j){return new C.ao2(i,h,d,j,e,f,g,null)},
a8a:function a8a(d,e){this.c=d
this.a=e},
bmC:function bmC(d){this.a=d},
u2:function u2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bW7:function bW7(d){this.a=d},
J7:function J7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Xr:function Xr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bps:function bps(d,e){var _=this
_.d=$
_.e=0
_.f=d
_.r=e
_.c=_.a=null},
e9T:function e9T(d,e){this.a=d
this.b=e},
e9U:function e9U(d){this.a=d},
e9V:function e9V(d,e){this.a=d
this.b=e},
e9R:function e9R(d){this.a=d},
e9S:function e9S(d){this.a=d},
e9Q:function e9Q(d){this.a=d},
e9O:function e9O(d){this.a=d},
e9P:function e9P(d){this.a=d},
e9N:function e9N(d,e){this.a=d
this.b=e},
e9W:function e9W(d){this.a=d},
e9X:function e9X(d,e){this.a=d
this.b=e},
e9Y:function e9Y(d,e){this.a=d
this.b=e},
e9Z:function e9Z(d,e){this.a=d
this.b=e},
ea1:function ea1(d,e){this.a=d
this.b=e},
ea2:function ea2(d,e){this.a=d
this.b=e},
ea3:function ea3(d,e){this.a=d
this.b=e},
ea4:function ea4(d,e){this.a=d
this.b=e},
ea5:function ea5(d,e){this.a=d
this.b=e},
ea6:function ea6(d,e,f){this.a=d
this.b=e
this.c=f},
ea7:function ea7(d,e){this.a=d
this.b=e},
ea8:function ea8(d,e){this.a=d
this.b=e},
ea_:function ea_(d){this.a=d},
ea0:function ea0(d){this.a=d},
a1m:function a1m(d,e){this.a=d
this.b=e},
ao2:function ao2(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
ao3:function ao3(d){var _=this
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
bWs:function bWs(d){this.a=d},
bWt:function bWt(d){this.a=d},
bWr:function bWr(d){this.a=d},
bWi:function bWi(d){this.a=d},
bWj:function bWj(d){this.a=d},
bWh:function bWh(d){this.a=d},
bWo:function bWo(d,e,f){this.a=d
this.b=e
this.c=f},
bWp:function bWp(d){this.a=d},
bWl:function bWl(d,e){this.a=d
this.b=e},
bWm:function bWm(d,e,f){this.a=d
this.b=e
this.c=f},
bWq:function bWq(){},
bWn:function bWn(d,e){this.a=d
this.b=e},
bWk:function bWk(d){this.a=d},
V5:function V5(d,e){this.c=d
this.a=e},
ao_:function ao_(d){var _=this
_.e=_.d=$
_.f=d
_.c=_.a=null},
bVT:function bVT(d){this.a=d},
bVU:function bVU(d){this.a=d},
bW3:function bW3(){},
bW2:function bW2(d,e,f){this.a=d
this.b=e
this.c=f},
bVY:function bVY(d,e){this.a=d
this.b=e},
bVX:function bVX(d,e){this.a=d
this.b=e},
bVZ:function bVZ(d){this.a=d},
bW_:function bW_(d,e){this.a=d
this.b=e},
bW0:function bW0(d,e){this.a=d
this.b=e},
bVW:function bVW(d,e){this.a=d
this.b=e},
bW1:function bW1(d,e,f){this.a=d
this.b=e
this.c=f},
bVV:function bVV(d,e){this.a=d
this.b=e},
iCg(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="(1[5-9]\\d\\d|20\\d\\d)",a4=C.akQ(a6),a5=a4.length
if(a5===0)return""
w=A.S(x.N,x.P)
for(v=0;v<a4.length;a4.length===a5||(0,A.I)(a4),++v){u=a4[v]
w.n(0,u.a,u)}t=A.bD(new A.W(Date.now(),0,!1))
s=new C.fVG(w,a4)
a5=a4.length
r='Family tree "'+a6.b+'" ('+a5+" people):\n"
for(q=A.T(a4),p=q.k("X<1>"),q=q.k("cQ<1,n>"),o=q.k("L.E"),n=x.s,v=0;v<a4.length;a4.length===a5||(0,A.I)(a4),++v){u=a4[v]
m=A.a([],n)
l=u.c
if(l!==D.zV)m.push(l===D.xn?"male":"female")
l=u.w
k=A.ag(a3,!0,!1,!1,!1).cH(l)
j=k==null?a2:k.b[1]
k=u.y
i=A.ag(a3,!0,!1,!1,!1).cH(k)
h=i==null?a2:i.b[1]
l=B.a.i(l)
i=l.length===0
if(!i){g=B.a.i(u.x)
g=g.length!==0?" in "+g:""
m.push("born "+l+g)}if(i&&B.a.i(u.x).length!==0)m.push("from "+B.a.i(u.x))
l=B.a.i(k)
if(l.length!==0)m.push("died "+l)
l=j!=null
if(l&&h==null)m.push("about "+(t-A.jc(j,a2,a2))+" years old")
if(l&&h!=null)m.push("lived about "+(A.jc(h,a2,a2)-A.jc(j,a2,a2))+" years")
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
m.push("child of "+l+k)}a0=A.B(new A.cQ(new A.X(a4,new C.fVE(u,f),p),new C.fVF(),q),o)
if(a0.length!==0)m.push("children: "+B.d.aL(a0,", "))
l=m.length===0?"":" \u2014 "+B.d.aL(m,"; ")
l=r+("- "+u.b+l)
a1=B.a.i(u.r)
r=a1.length
if(r!==0){l+=". Notes: "+(r>600?B.a.av(a1,0,600)+"\u2026":a1)
r=l}else r=l
r+="\n"}return B.a.i(r.charCodeAt(0)==0?r:r)},
iCh(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=C.akQ(a0),d=e.length
if(d===0)return""
w=x.N
v=A.S(w,x.P)
for(u=0;t=e.length,u<t;e.length===d||(0,A.I)(e),++u){s=e[u]
v.n(0,s.a,s)}r=new C.fVL(v,e)
q=new C.fVJ(v)
p=A.S(w,x.S)
for(u=0;d=e.length,u<d;e.length===t||(0,A.I)(e),++u){s=e[u]
d=q.$1(s)
d.toString
p.n(0,s.a,d)}for(u=0;w=e.length,u<w;e.length===d||(0,A.I)(e),++u){s=e[u]
o=r.$1(s)
if(o!=null&&s.d===o){w=p.h(0,o)
w.toString
p.n(0,s.a,w)}}for(u=0;u<e.length;e.length===w||(0,A.I)(e),++u){s=e[u]
d=s.d
if(d!=null&&v.am(0,d))continue
o=r.$1(s)
if(o==null)continue
d=v.h(0,o).d
if(d!=null&&v.am(0,d)&&d!==s.a){d=p.h(0,o)
d.toString
p.n(0,s.a,d)}}d=p.$ti.k("bb<2>")
d=A.db(new A.bb(p,d),d.k("L.E"))
n=A.B(d,A.a3(d).k("cl.E"))
B.d.fn(n)
for(d=n.length,w=x.s,u=0,t="";u<n.length;n.length===d||(0,A.I)(n),++u){m=n[u]
t+="Generation "+(m+1)+"\n"
for(l=B.d.gad(e),k=new A.eu(l,new C.fVK(p,m));k.A();t=f){j=l.gO(0)
i=A.a([],w)
h=r.$1(j)
if(h!=null)i.push("married to "+v.h(0,h).b)
g=j.d
if(g!=null&&v.am(0,g)&&h!==g)i.push("child of "+v.h(0,g).b)
j=j.b
f=i.length===0?"":" \u2014 "+B.d.aL(i,", ")
f=t+("\u2022 "+j+f+"\n")}t+="\n"}return B.a.i(t.charCodeAt(0)==0?t:t)},
ims(d,e,f,g){var w,v,u=C.iCi(d,e)
if(u<=0||f.length<=u)return new A.ah9(!1,D.EJ,f)
if(g.q(0,e.a))return new A.ah9(!1,D.EJ,f)
w=A.T(f).c
v=A.cD(f,0,A.dw(u,"count",x.S),w).d7(0)
return new A.ah9(!0,A.cD(f,u,null,w).d7(0),v)},
imt(d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=d5?d3.f:C.akQ(d3),d2=d1.length
if(d2===0)return D.hWz
w=x.N
v=A.S(w,x.P)
for(u=0;u<d1.length;d1.length===d2||(0,A.I)(d1),++u){t=d1[u]
v.bZ(0,t.a,new C.dnP(t))}s=new C.do5(v)
d2=x.dy
r=A.S(w,d2)
q=new C.dnY(r)
for(p=new A.dz(v,v.r,v.e);p.A();){o=p.d
n=o.e
if(!s.$1(n)||n===o.a)continue
o=o.a
n.toString
q.$2(o,n)
q.$2(n,o)}m=new C.dnX(r)
l=A.S(w,x.do)
for(p=new A.dz(v,v.r,v.e);p.A();){o=p.d
k=o.d
j=!0
if(s.$1(k)){i=o.a
if(k!==i){k.toString
j=m.$2(k,i)}}if(j)continue
J.bU(l.bZ(0,k,new C.dnQ()),o)}h=new C.dnW(s)
g=new C.dnV(l,r)
p=v.$ti.k("bb<2>")
o=p.k("X<L.E>")
f=A.B(new A.X(new A.bb(v,p),new C.dnR(h),o),o.k("L.E"))
e=f.length===0?new A.bb(v,p).gH(0):B.d.gH(f)
p=f.length
if(p>1)for(d=-1,u=0;u<f.length;f.length===p||(0,A.I)(f),++u){t=f[u]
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
a9=new C.do3(new C.do_(a1,a2,v,r,a3,l,d3,d4,a4,a5,a6),a8,A.S(p,d2),a7)
p=e.a
a9.$2(p,0)
for(o=new A.dz(v,v.r,v.e),j=a2.gaoI(a2);o.A();){b0=o.d
i=b0.a
if(a1.q(0,i))continue
b1=A.eC([i],w)
for(;h.$1(b0);b0=k){k=v.h(0,b0.d)
i=k.a
if(a1.q(0,i)||!b1.K(0,i))break}if(h.$1(b0)&&a2.am(0,b0.d)){i=a2.h(0,b0.d)
i.toString
b2=i+1}else{i=r.h(0,b0.a)
b3=A.nW(J.dM(i==null?B.M:i,j))
if(b3!=null){i=a2.h(0,b3)
i.toString
b2=i}else b2=0}a9.$2(b0.a,b2)}b4=A.S(w,x.dO)
b5=A.a([],x.M)
b6=A.S(w,d2)
b7=new C.dnO(a2,new C.do4(),b6,a3,b4,v,a4,a5,a6,b5)
for(d2=a8.length,u=0;u<a8.length;a8.length===d2||(0,A.I)(a8),++u){b8=a8[u]
w=a7.h(0,b8)
w.toString
b7.$2(b8,w)}for(d2=new A.dz(b4,b4.r,b4.e),b9=1/0,c0=0,c1=16;d2.A();){w=d2.d.b
o=w.a
b9=Math.min(b9,o-42)
c0=Math.max(c0,o+42)
c1=Math.max(c1,w.b+112+156)}for(d2=b5.length,u=0;u<d2;++u){w=b5[u].b
o=w.a
b9=Math.min(b9,o-42)
c0=Math.max(c0,o+42)
c1=Math.max(c1,w.b+112+40)}c2=24-(b9===1/0?0:b9)
d2=b4.$ti.k("cx<1>")
d2=A.B(new A.cx(b4,d2),d2.k("L.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.I)(d2),++u){b8=d2[u]
c3=b4.h(0,b8)
o=c3.a
j=c3.b
b4.n(0,b8,new C.Hf(o,new A.m(j.a+c2,j.b)))}for(d2=b5.length,c4=0;c4<d2;++c4){c5=b5[c4]
w=c5.b
b5[c4]=new C.LE(c5.a,new A.m(w.a+c2,w.b),c5.c,c5.d)}d2=b6.$ti.k("cx<1>")
d2=A.B(new A.cx(b6,d2),d2.k("L.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.I)(d2),++u){b8=d2[u]
o=b6.h(0,b8)
o.toString
b6.n(0,b8,o+c2)}c6=A.a([],x.dE)
a3.bP(0,new C.dnS(c6,b4))
for(d2=new A.cj(a4,a4.$ti.k("cj<1,2>")).gad(0),w=x.g;d2.A();){c7=d2.d
c8=c7.a
c9=b6.h(0,c8)
if(c9==null)continue
o=A.a([],w)
for(j=J.aL(c7.b);j.A();){i=j.gO(j)
if(b6.am(0,i)){d0=b6.h(0,i)
d0.toString
o.push(new A.m(d0,b4.h(0,i).b.b))}}for(j=B.d.gad(b5),i=new A.eu(j,new C.dnT(c8));i.A();)o.push(j.gO(0).b)
if(o.length===0)continue
B.d.aZ(o,new C.dnU())
c6.push(new C.aNq(new A.m(c9,b4.h(0,c8).b.b+112),B.J,!1,o))}return new C.bk7(b4,c6,b5,c0+c2+24,c1+24,p,b6.h(0,p))},
hTr(d){var w=A.ag("(1[5-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cH(d)
return w==null?null:w.b[1]},
hMA(d,e,f,g,h,i,j,k,l,m,n){return new C.a1C(k,f,j,e,l,n,m,d,g,h,i,null)},
aG2(d,e,f,g,h,i,j){return new C.bnX(i,d,e,f,j,h,g,null)},
atf:function atf(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHD:function aHD(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
eby:function eby(d){this.a=d},
ebx:function ebx(d){this.a=d},
ebA:function ebA(d,e){this.a=d
this.b=e},
ebB:function ebB(d,e){this.a=d
this.b=e},
ebC:function ebC(d){this.a=d},
ebw:function ebw(d,e){this.a=d
this.b=e},
ebz:function ebz(d){this.a=d},
ebE:function ebE(d){this.a=d},
ebD:function ebD(d,e){this.a=d
this.b=e},
at9:function at9(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHA:function aHA(d,e,f){var _=this
_.d=$
_.e=d
_.f=!1
_.r=e
_.w=f
_.x=!1
_.c=_.a=_.y=null},
eaZ:function eaZ(d){this.a=d},
eaX:function eaX(d){this.a=d},
eaY:function eaY(d){this.a=d},
eb_:function eb_(d,e){this.a=d
this.b=e},
eaU:function eaU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eal:function eal(d){this.a=d},
eam:function eam(d,e){this.a=d
this.b=e},
eaD:function eaD(d){this.a=d},
eaB:function eaB(d){this.a=d},
eaC:function eaC(d,e){this.a=d
this.b=e},
eaE:function eaE(d){this.a=d},
eaF:function eaF(d,e){this.a=d
this.b=e},
eaT:function eaT(d,e){this.a=d
this.b=e},
eaA:function eaA(d){this.a=d},
eaz:function eaz(d){this.a=d},
eay:function eay(d,e){this.a=d
this.b=e},
eaQ:function eaQ(){},
eaR:function eaR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eaP:function eaP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eaJ:function eaJ(d){this.a=d},
eaK:function eaK(d,e,f){this.a=d
this.b=e
this.c=f},
eaI:function eaI(d,e){this.a=d
this.b=e},
eaL:function eaL(d,e){this.a=d
this.b=e},
eaG:function eaG(d,e){this.a=d
this.b=e},
eaH:function eaH(){},
eaM:function eaM(d,e){this.a=d
this.b=e},
eaN:function eaN(d){this.a=d},
eaO:function eaO(d,e){this.a=d
this.b=e},
eaS:function eaS(d,e){this.a=d
this.b=e},
ea9:function ea9(d,e){this.a=d
this.b=e},
eaa:function eaa(d,e){this.a=d
this.b=e},
eb1:function eb1(d,e,f){this.a=d
this.b=e
this.c=f},
eaW:function eaW(d,e,f){this.a=d
this.b=e
this.c=f},
eaV:function eaV(d){this.a=d},
eab:function eab(d){this.a=d},
eac:function eac(d){this.a=d},
ead:function ead(){},
eae:function eae(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eai:function eai(d,e){this.a=d
this.b=e},
eah:function eah(d,e){this.a=d
this.b=e},
eag:function eag(d){this.a=d},
eaj:function eaj(d,e){this.a=d
this.b=e},
eaf:function eaf(d){this.a=d},
eb0:function eb0(d){this.a=d},
eav:function eav(){},
eaw:function eaw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eau:function eau(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eaq:function eaq(d,e,f){this.a=d
this.b=e
this.c=f},
eap:function eap(d,e,f){this.a=d
this.b=e
this.c=f},
ean:function ean(d,e){this.a=d
this.b=e},
ear:function ear(d){this.a=d},
eas:function eas(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eao:function eao(d,e){this.a=d
this.b=e},
eat:function eat(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eax:function eax(d,e){this.a=d
this.b=e},
eb8:function eb8(){},
eb9:function eb9(d,e){this.a=d
this.b=e},
eba:function eba(d){this.a=d},
ebb:function ebb(d,e){this.a=d
this.b=e},
eb4:function eb4(d){this.a=d},
eb2:function eb2(d,e){this.a=d
this.b=e},
eb5:function eb5(d,e){this.a=d
this.b=e},
eb6:function eb6(d,e){this.a=d
this.b=e},
eb7:function eb7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ebc:function ebc(d){this.a=d},
eb3:function eb3(d){this.a=d},
eak:function eak(d){this.a=d},
bk5:function bk5(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
dnM:function dnM(d){this.a=d},
dnL:function dnL(d,e){this.a=d
this.b=e},
dnN:function dnN(d){this.a=d},
dnK:function dnK(d,e){this.a=d
this.b=e},
fVG:function fVG(d,e){this.a=d
this.b=e},
fVH:function fVH(d){this.a=d},
fVI:function fVI(){},
fVE:function fVE(d,e){this.a=d
this.b=e},
fVF:function fVF(){},
fVL:function fVL(d,e){this.a=d
this.b=e},
fVM:function fVM(d){this.a=d},
fVN:function fVN(){},
fVJ:function fVJ(d){this.a=d},
fVK:function fVK(d,e){this.a=d
this.b=e},
LE:function LE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Hf:function Hf(d,e){this.a=d
this.b=e},
bk7:function bk7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dnP:function dnP(d){this.a=d},
do5:function do5(d){this.a=d},
dnY:function dnY(d){this.a=d},
dnZ:function dnZ(){},
dnX:function dnX(d){this.a=d},
dnQ:function dnQ(){},
dnW:function dnW(d){this.a=d},
dnV:function dnV(d,e){this.a=d
this.b=e},
dnR:function dnR(d){this.a=d},
do_:function do_(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
do0:function do0(d){this.a=d},
do1:function do1(d){this.a=d},
do2:function do2(){},
do3:function do3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
do4:function do4(){},
dnO:function dnO(d,e,f,g,h,i,j,k,l,m){var _=this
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
dnS:function dnS(d,e){this.a=d
this.b=e},
dnT:function dnT(d){this.a=d},
dnU:function dnU(){},
aNq:function aNq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bk8:function bk8(d,e){this.b=d
this.a=e},
do6:function do6(){},
do7:function do7(d){this.a=d},
do8:function do8(d){this.a=d},
do9:function do9(){},
bnY:function bnY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bj8:function bj8(d,e){this.b=d
this.a=e},
bCc:function bCc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
fzS:function fzS(d){this.a=d},
brm:function brm(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
f9n:function f9n(d){this.a=d},
f9m:function f9m(d,e){this.a=d
this.b=e},
a1C:function a1C(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aG0:function aG0(){var _=this
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.as=_.Q=_.z=null
_.at=1
_.ax=0
_.ay=!1
_.c=_.a=null},
dEV:function dEV(d,e){this.a=d
this.b=e},
dEU:function dEU(d){this.a=d},
dES:function dES(d){this.a=d},
dET:function dET(d){this.a=d},
dF3:function dF3(d){this.a=d},
dF4:function dF4(d){this.a=d},
dF2:function dF2(d,e){this.a=d
this.b=e},
dF5:function dF5(){},
dF8:function dF8(d){this.a=d},
dF1:function dF1(d,e){this.a=d
this.b=e},
dF7:function dF7(){},
dF9:function dF9(d){this.a=d},
dF0:function dF0(d,e){this.a=d
this.b=e},
dFa:function dFa(d){this.a=d},
dF_:function dF_(d){this.a=d},
dFb:function dFb(d){this.a=d},
dEZ:function dEZ(d){this.a=d},
dFc:function dFc(d){this.a=d},
dEY:function dEY(d){this.a=d},
dFd:function dFd(d){this.a=d},
dEX:function dEX(d){this.a=d},
dFe:function dFe(d){this.a=d},
dEW:function dEW(d,e){this.a=d
this.b=e},
dF6:function dF6(d){this.a=d},
ag_:function ag_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bnX:function bnX(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
afZ:function afZ(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i
_.$ti=j},
bnW:function bnW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dFf:function dFf(d){this.a=d},
dFg:function dFg(d,e){this.a=d
this.b=e},
aG1:function aG1(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aMs:function aMs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag0:function ag0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dFp:function dFp(d){this.a=d},
Hb:function Hb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
hHg(d){var w=d.de,v=x.N
return w.j9(w,new C.cjL(),v,v)},
idC(d){var w=d.bx
if(w>=0)return w
return 5},
hHi(d,e){var w,v=B.a.i(e.toLowerCase())
if(v.length===0)return null
w=C.hHg(d).h(0,v)
if(w==null||w.length===0)return null
return A.bf(w)},
hHh(d,e){var w=C.hHi(d,e)
if(w!=null&&w.c9(new A.W(Date.now(),0,!1)))return!0
return!1},
idD(d,e){var w,v,u,t,s=B.a.i(e.toLowerCase())
if(s.length===0)return
w=x.N
v=A.a1(C.hHg(d),w,w)
u=C.hHi(d,e)
t=u!=null&&u.c9(new A.W(Date.now(),0,!1))?u:new A.W(Date.now(),0,!1)
v.n(0,s,t.bN(A.dy(30,0,0,0,0,0).a).aa().af())
d.de=v},
b4m(d,e,f,g,h,i,j){var w=0,v=A.j(x.y),u,t
var $async$b4m=A.e(function(k,l){if(k===1)return A.f(l,v)
for(;;)switch(w){case 0:if(j.w){u=!0
w=1
break}t=j.a
w=3
return A.b(A.m1(t,B.KM),$async$b4m)
case 3:if(l){u=!0
w=1
break}u=A.lB(!1,f,t,!1,g.length!==0?g:"Subscribe for Family Tree access \u2014 create trees and upload photos (30 days).",B.KM,i)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b4m,v)},
cjL:function cjL(){},
idA(){var w,v=$.oj(),u=J.e6(8,x.N)
for(w=0;w<8;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aw(32)]
return"FT"+B.d.hs(u)},
K4(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$K4=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$K4)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.f9("ngmy_family_tree_backup_codes_v1",null,!1,B.bN),$async$K4)
case 8:r=e
if(r==null){u=A.S(x.N,x.z)
w=1
break}q=J.t(r,"codes")
if(x.f.b(q)){o=A.a1(q,x.N,x.z)
u=o
w=1
break}t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.ad(m)
$.an.$1("[family tree sync codes] load: "+A.v(p))
w=7
break
case 4:w=2
break
case 7:u=A.S(x.N,x.z)
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$K4,v)},
a9U(d){return C.idB(d)},
idB(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$a9U=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$a9U)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.i5("ngmy_family_tree_backup_codes_v1",A.J(["codes",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.z),!1,!1,B.d_,null),$async$a9U)
case 8:t=2
w=7
break
case 5:t=4
p=s.pop()
r=A.ad(p)
$.an.$1("[family tree sync codes] save: "+A.v(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$a9U,v)},
cjK(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m
var $async$cjK=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:n=B.a.i(d.toLowerCase())
if(n.length===0){u=null
w=1
break}m=J
w=3
return A.b(C.K4(),$async$cjK)
case 3:t=m.ip(f),t=t.gad(t),s=x.f
case 4:if(!t.A()){w=5
break}r=t.gO(t)
q=r.b
if(s.b(q)){p=J.a0(q)
o=p.h(q,"email")
p=B.a.i(J.k(o==null?"":o).toLowerCase())===n&&J.z(p.h(q,"active"),!0)}else p=!1
if(p){u=r.a
w=1
break}w=4
break
case 5:u=null
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cjK,v)},
Pc(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n
var $async$Pc=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=null
w=1
break}w=3
return A.b(C.cjK(d),$async$Pc)
case 3:t=f
w=t!=null?4:5
break
case 4:w=6
return A.b(C.K4(),$async$Pc)
case 6:s=f
r=J.a0(s)
q=r.h(s,t)
w=x.f.b(q)?7:8
break
case 7:p=x.N
o=x.z
o=A.dD(A.a1(q,p,o),p,o)
o.n(0,"active",!0)
o.n(0,"updatedAt",new A.W(Date.now(),0,!1).aa().af())
r.n(s,t,o)
w=9
return A.b(C.a9U(s),$async$Pc)
case 9:case 8:u=t
w=1
break
case 5:n=C.idA()
w=10
return A.b(C.K4(),$async$Pc)
case 10:s=f
J.aM(s,n,A.J(["email",B.a.i(d.toLowerCase()),"active",!0,"createdAt",new A.W(Date.now(),0,!1).aa().af(),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.K))
w=11
return A.b(C.a9U(s),$async$Pc)
case 11:u=n
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Pc,v)},
b4l(d){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b4l=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d.toLowerCase())
if(j.length===0){w=1
break}w=3
return A.b(C.K4(),$async$b4l)
case 3:t=f
for(s=J.dx(t),r=s.gdV(t),r=r.d7(r),q=r.length,p=x.f,o=!1,n=0;n<r.length;r.length===q||(0,A.I)(r),++n){m=r[n]
l=m.b
if(p.b(l)){k=J.t(l,"email")
k=B.a.i(J.k(k==null?"":k).toLowerCase())===j}else k=!1
if(k){s.U(t,m.a)
o=!0}}w=o?4:5
break
case 4:w=6
return A.b(C.a9U(t),$async$b4l)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$b4l,v)},
a9V(d,e,f){var w=0,v=A.j(x.H),u
var $async$a9V=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(f||B.a.i(d).length===0){w=1
break}w=6
return A.b(C.ate(d,e),$async$a9V)
case 6:w=h?3:5
break
case 3:w=7
return A.b(C.Pc(d),$async$a9V)
case 7:w=4
break
case 5:w=8
return A.b(C.b4l(d),$async$a9V)
case 8:case 4:case 1:return A.h(u,v)}})
return A.i($async$a9V,v)},
at8(d,e,f,g,h,i){var w=0,v=A.j(x.y),u,t,s,r,q,p,o
var $async$at8=A.e(function(j,k){if(j===1)return A.f(k,v)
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
return A.b(C.ate(f,e),$async$at8)
case 5:k=!k
case 4:if(k){u=!1
w=1
break}w=6
return A.b(A.ce(),$async$at8)
case 6:if(!k){u=!1
w=1
break}o=J
w=7
return A.b(C.K4(),$async$at8)
case 7:q=o.t(k,t)
if(!x.f.b(q)){u=!1
w=1
break}p=J.a0(q)
if(!J.z(p.h(q,"active"),!0)){u=!1
w=1
break}p=p.h(q,"email")
u=B.a.i(J.k(p==null?"":p).toLowerCase())===s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$at8,v)},
b4k(d,e){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$b4k=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=B.a.i(d).toUpperCase()
if(r.length===0||r==="ADMIN-LOCAL"){u=!0
w=1
break}w=3
return A.b(A.ce(),$async$b4k)
case 3:if(!g){u=!1
w=1
break}q=J
w=4
return A.b(C.K4(),$async$b4k)
case 4:t=q.t(g,r)
if(!x.f.b(t)){u=!1
w=1
break}s=J.a0(t)
if(!J.z(s.h(t,"active"),!0)){u=!1
w=1
break}s=s.h(t,"email")
u=B.a.i(J.k(s==null?"":s).toLowerCase())===B.a.i(e.toLowerCase())
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b4k,v)},
idE(){var w,v=$.oj(),u=J.e6(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aw(32)]
return"FT"+B.d.hs(u)},
atb(d,e){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$atb=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$atb)
case 3:if(!g){u=null
w=1
break}t=C.idE()
w=4
return A.b(A.Xs(),$async$atb)
case 4:s=g
r=B.e7.aN(B.R.ar(d.fe(),null))
r=B.cS.gcp().aN(r)
q=e?999:2
J.aM(s,t,A.J(["ownerEmail",d.b,"code",d.a,"payload",r,"usesRemaining",q,"createdAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.K))
w=5
return A.b(A.a9W(s),$async$atb)
case 5:p=e?999:2
u=new A.a2O("NGMYFTSYNC2|"+t,t,p)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$atb,v)},
ata(d){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$ata=A.e(function(e,a0){if(e===1)return A.f(a0,v)
for(;;)switch(w){case 0:g=B.a.i(d)
if(g.length===0){u=null
w=1
break}w=3
return A.b(A.Xs(),$async$ata)
case 3:p=a0
o=J.a0(p)
n=o.h(p,g)
if(!x.f.b(n)){u=null
w=1
break}m=J.a0(n)
l=A.aJ(m.h(n,"usesRemaining"))
k=l==null?null:B.h.L(l)
if(k==null)k=0
if(k<=0){u=null
w=1
break}l=m.h(n,"ownerEmail")
j=J.k(l==null?"":l)
l=m.h(n,"code")
w=4
return A.b(C.b4k(J.k(l==null?"":l),j),$async$ata)
case 4:if(!a0)$.an.$1("[family tree qr stash] owner code inactive; allowing stash restore")
m=m.h(n,"payload")
t=J.k(m==null?"":m)
if(J.ab(t)===0){u=null
w=1
break}s=null
try{r=B.ce.cG(0,B.cM.aN(t))
s=C.hHj(r)}catch(f){q=A.ad(f)
$.an.$1("[family tree qr stash] decode: "+A.v(q))
u=null
w=1
break}if(s==null){u=null
w=1
break}h=k-1
if(h<=0)o.U(p,g)
else{m=x.N
l=x.z
l=A.dD(A.a1(n,m,l),m,l)
l.n(0,"usesRemaining",h)
l.n(0,"lastUsedAt",new A.W(Date.now(),0,!1).aa().af())
o.n(p,g,l)}w=5
return A.b(A.a9W(p),$async$ata)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ata,v)},
hHj(d){var w,v,u,t,s=null
try{w=B.R.aM(0,d,s)
if(!x.f.b(w))return s
u=J.t(w,"marker")
if(J.k(u==null?"":u)!=="ngmyFamilyTreeSync")return s
u=C.idG(A.a1(w,x.N,x.z))
return u}catch(t){v=A.ad(t)
$.an.$1("[family tree sync] parse: "+A.v(v))
return s}},
hpB(d){var w=0,v=A.j(x.m),u,t,s
var $async$hpB=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(B.a.X(s,"NGMYFTSYNC2|")){t=s.split("|")
if(t.length>=2){u=C.ata(t[1])
w=1
break}u=null
w=1
break}u=C.hHj(s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hpB,v)},
idG(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.h(0,"code"),h=J.k(i==null?"":i)
i=d.h(0,"ownerEmail")
w=J.k(i==null?"":i)
if(h.length===0||w.length===0)return null
v=d.h(0,"trees")
i=x.j
if(i.b(v)){u=J.cL(v,x.f)
u=A.cv(u,new C.cjN(),u.$ti.k("L.E"),x.k)
t=A.a3(u).k("X<L.E>")
s=A.B(new A.X(u,new C.cjO(),t),t.k("L.E"))}else s=A.a([],x._)
u=d.h(0,"exportedAt")
r=A.bf(J.k(u==null?"":u))
if(r==null)r=new A.W(Date.now(),0,!1)
q=A.S(x.N,x.d)
p=d.h(0,"familyBooks")
u=x.f
if(u.b(p))for(t=J.ip(p),t=t.gad(t),o=x.B;t.A();){n=t.gO(t)
m=J.k(n.a)
l=n.b
if(!i.b(l))continue
n=J.cL(l,u)
n=A.cv(n,new C.cjP(),n.$ti.k("L.E"),o)
k=A.a3(n).k("X<L.E>")
j=A.B(new A.X(n,new C.cjQ(),k),k.k("L.E"))
if(j.length!==0)q.n(0,m,j)}return new C.atc(h,w,s,r,q)},
ate(d,e){var w=0,v=A.j(x.y),u,t
var $async$ate=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=!1
w=1
break}if(R.P2(e,d)){u=!0
w=1
break}t=J
w=3
return A.b(C.BR(d),$async$ate)
case 3:u=t.cM(g)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ate,v)},
cjW(d){var w=0,v=A.j(x.bC),u,t,s
var $async$cjW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=J
w=3
return A.b(C.BR(d),$async$cjW)
case 3:t=s.b8(f,new C.cjX(),x.cs)
t=A.B(t,t.$ti.k("aj.E"))
B.d.aZ(t,new C.cjY())
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cjW,v)},
Xt(d,e,f,g){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m
var $async$Xt=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:if(B.a.i(e).length===0){u=null
w=1
break}t=!f
m=t
if(m){w=3
break}else i=m
w=4
break
case 3:w=5
return A.b(C.ate(e,d),$async$Xt)
case 5:i=!i
case 4:if(i){u=null
w=1
break}w=t?6:8
break
case 6:w=9
return A.b(C.Pc(e),$async$Xt)
case 9:s=i
if(s==null){u=null
w=1
break}w=7
break
case 8:s="ADMIN-LOCAL"
case 7:w=10
return A.b(C.BR(e),$async$Xt)
case 10:r=i
if(g!=null&&B.a.i(g).length!==0){t=J.dM(r,new C.cjU(g))
r=A.B(t,t.$ti.k("L.E"))}t=J.a0(r)
if(t.gau(r)){u=null
w=1
break}t=t.dS(r,new C.cjV(e),x.k)
r=A.B(t,t.$ti.k("aj.E"))
q=A.S(x.N,x.d)
t=r.length,p=0
case 11:if(!(p<r.length)){w=13
break}o=r[p].a
w=14
return A.b(C.Mw(e,o),$async$Xt)
case 14:n=i
if(J.cM(n))q.n(0,o,n)
case 12:r.length===t||(0,A.I)(r),++p
w=11
break
case 13:u=new C.atc(s,B.a.i(e.toLowerCase()),r,new A.W(Date.now(),0,!1),q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Xt,v)},
b4p(d,e,f,g){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$b4p=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Xt(d,e,f,g),$async$b4p)
case 3:q=i
if(q==null){u=null
w=1
break}t=g!=null&&q.c.length!==0?B.d.gH(q.c).b:"all-family-trees"
s=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
s=A.aD(t,s,"_")
r=q.a
u=A.HV(A.Lz(q.fe(),null,"  "),"ngmy-family-trees-"+s.toLowerCase()+"-"+r+".ngmy.json",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b4p,v)},
b4o(d,e,f,g){var w=0,v=A.j(x.eo),u,t,s,r
var $async$b4o=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Xt(d,e,f,g),$async$b4o)
case 3:r=i
if(r==null){u=null
w=1
break}w=4
return A.b(C.atb(r,f),$async$b4o)
case 4:t=i
if(t==null){u=null
w=1
break}s=t.a
u=new A.aKo(r.a,s,t.c)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b4o,v)},
Xu(d,e,f,a0){var w=0,v=A.j(x.gG),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Xu=A.e(function(a1,a2){if(a1===1)return A.f(a2,v)
for(;;)switch(w){case 0:w=3
return A.b(C.hpB(a0),$async$Xu)
case 3:g=a2
if(g==null){u=null
w=1
break}t=B.a.X(B.a.i(a0),"NGMYFTSYNC2|")
s=g.b
r=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
w=!t?4:5
break
case 4:w=6
return A.b(C.at8(g.a,d,e,f,s,r),$async$Xu)
case 6:if(!a2){if(r)throw A.Y(A.be("This backup expired or the sender's tree is no longer available."))
throw A.Y(A.be("Backup code is locked. Create a family tree or renew your advisor pass to restore."))}case 5:q=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
p=g.c,o=p.length,n=g.e,m=0,l=0,k=0
case 7:if(!(k<p.length)){w=9
break}j=p[k]
i=j.a
if(i.length===0){w=8
break}w=q?10:11
break
case 10:w=12
return A.b(C.bHQ(e,j),$async$Xu)
case 12:case 11:w=13
return A.b(C.aky(e,j,s),$async$Xu)
case 13:h=n.h(0,i)
w=h!=null&&J.cM(h)?14:15
break
case 14:w=16
return A.b(C.C0(e,i,h),$async$Xu)
case 16:case 15:++m
l+=j.f.length
case 8:p.length===o||(0,A.I)(p),++k
w=7
break
case 9:if(m===0){u=null
w=1
break}u=new A.bv8(l,m,q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Xu,v)},
atc:function atc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cjS:function cjS(){},
cjT:function cjT(){},
cjR:function cjR(){},
cjN:function cjN(){},
cjO:function cjO(){},
cjP:function cjP(){},
cjQ:function cjQ(){},
cjX:function cjX(){},
cjY:function cjY(){},
cjU:function cjU(d){this.a=d},
cjV:function cjV(d){this.a=d},
hzj(d,e,f,g,h,i,j){var w=j.a
if(w.length===0)return A.fc(null,x.H)
return A.hg(d,new C.atd(w,e,g,i,f,h,null),!0,null,x.H)},
dnJ(d,e,f,g,h,i,j,k){return new C.bk4(i,e,k,j,g,f,h,d,null)},
atd:function atd(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHC:function aHC(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
ebl:function ebl(d){this.a=d},
ebm:function ebm(d,e,f){this.a=d
this.b=e
this.c=f},
ebq:function ebq(d,e){this.a=d
this.b=e},
ebr:function ebr(d){this.a=d},
ebi:function ebi(d){this.a=d},
ebj:function ebj(d,e){this.a=d
this.b=e},
ebk:function ebk(d,e){this.a=d
this.b=e},
ebp:function ebp(d){this.a=d},
ebo:function ebo(d,e){this.a=d
this.b=e},
ebn:function ebn(){},
ebt:function ebt(d){this.a=d},
ebu:function ebu(d,e){this.a=d
this.b=e},
ebs:function ebs(d,e){this.a=d
this.b=e},
doa:function doa(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bk6:function bk6(d,e,f){this.d=d
this.e=e
this.a=f},
afe:function afe(d,e,f){this.c=d
this.d=e
this.a=f},
bk4:function bk4(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
bk9:function bk9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a1W:function a1W(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aHB:function aHB(){var _=this
_.d=!1
_.c=_.a=_.e=null},
ebd:function ebd(d,e){this.a=d
this.b=e},
ebe:function ebe(d){this.a=d},
ebf:function ebf(d){this.a=d},
ebg:function ebg(d){this.a=d},
ebh:function ebh(d){this.a=d},
a1X:function a1X(d){this.a=d},
bpt:function bpt(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
ebv:function ebv(d,e){this.a=d
this.b=e},
b2M(d,e){return new C.b2L(d,e,null)},
b2L:function b2L(d,e,f){this.c=d
this.d=e
this.a=f},
iEQ(d){if(!(d!=null&&B.a.X(d,"ngmy:thumb:")))return null
return B.a.aW(d,11)},
iNh(d){return A.bW(B.L,null,new C.hdJ(new C.uC(A.R(d).ax.a===B.I)),d,!0,!0,!0,null,!1,!1,x.N)},
hJp(d,e){return new C.awl(e,d,null)},
aVd(d,e,f,g,h,i,j){var w=C.iEQ(i)
if(w!=null)return A.bv(e,new A.a4(j,f,new C.a8X(w,!0,null),null),B.ap)
return A.aUy(e,B.c2,f,g,h,i,j)},
mr:function mr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a8X:function a8X(d,e,f){this.c=d
this.d=e
this.a=f},
bp6:function bp6(d,e){var _=this
_.e=_.d=$
_.dz$=d
_.bf$=e
_.c=_.a=null},
dXn:function dXn(d){this.a=d},
dXo:function dXo(){},
dXp:function dXp(d,e){this.a=d
this.b=e},
bp5:function bp5(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
hdJ:function hdJ(d){this.a=d},
hdI:function hdI(d,e){this.a=d
this.b=e},
hdH:function hdH(d,e){this.a=d
this.b=e},
hdG:function hdG(d,e){this.a=d
this.b=e},
awl:function awl(d,e,f){this.c=d
this.d=e
this.a=f},
ctN:function ctN(d,e){this.a=d
this.b=e},
aPT:function aPT(){},
iN1(d){var w=null
return A.cf(w,w,!0,w,new C.hd5(),d,w,!0,!0,x.e2)},
iOm(d,e,f,g,h){var w=null
return A.cf(w,w,!0,w,new C.hl4(h,g,f,e),d,w,!0,!0,x.N)},
iN3(d,e){var w=null
return A.cf(w,w,!0,w,new C.hd9(e),d,w,!0,!0,x.dY)},
iN2(d){var w=null
return A.cf(w,w,!0,w,new C.hd8(),d,w,!0,!0,x.c5)},
aYb:function aYb(d,e){this.a=d
this.b=e},
aYa:function aYa(d){this.a=d},
aWe:function aWe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hd5:function hd5(){},
hl4:function hl4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hd9:function hd9(d){this.a=d},
hd8:function hd8(){},
a0w:function a0w(d,e){this.c=d
this.a=e},
aCG:function aCG(){var _=this
_.d=$
_.c=_.a=_.e=null},
dfe:function dfe(d){this.a=d},
dff:function dff(d){this.a=d},
dfd:function dfd(d,e){this.a=d
this.b=e},
dfg:function dfg(d){this.a=d},
dfh:function dfh(d){this.a=d},
a0v:function a0v(d){this.a=d},
aCF:function aCF(){this.d=$
this.c=this.a=null},
dfa:function dfa(d){this.a=d},
dfb:function dfb(d){this.a=d},
dfc:function dfc(d){this.a=d},
a_W:function a_W(d){this.a=d},
aBh:function aBh(){var _=this
_.r=_.f=_.e=_.d=$
_.w="each"
_.c=_.a=null},
cM7:function cM7(){},
cMd:function cMd(d){this.a=d},
cMe:function cMe(d){this.a=d},
cMf:function cMf(d){this.a=d},
cMc:function cMc(){},
cMg:function cMg(d){this.a=d},
cMh:function cMh(d){this.a=d},
cMb:function cMb(){},
cMi:function cMi(d,e){this.a=d
this.b=e},
cMa:function cMa(d,e){this.a=d
this.b=e},
cM8:function cM8(d,e){this.a=d
this.b=e},
cMj:function cMj(d){this.a=d},
cM9:function cM9(){},
cMk:function cMk(d){this.a=d},
a3N:function a3N(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bC4:function bC4(){this.d=$
this.c=this.a=null},
fzn:function fzn(d,e){this.a=d
this.b=e},
fzo:function fzo(d){this.a=d},
fzp:function fzp(d,e){this.a=d
this.b=e},
aef:function aef(d,e){this.a=d
this.b=e},
H0:function H0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bC2:function bC2(d,e){var _=this
_.d=$
_.by$=d
_.ab$=e
_.c=_.a=null},
fzl:function fzl(d,e){this.a=d
this.b=e},
aBa:function aBa(d,e){this.c=d
this.a=e},
bC3:function bC3(d,e){var _=this
_.d=$
_.by$=d
_.ab$=e
_.c=_.a=null},
fzm:function fzm(d){this.a=d},
bC1:function bC1(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aS_:function aS_(){},
aS0:function aS0(){},
bJV(d,e,f,g){var w,v=null,u=Math.abs(d),t=B.h.bb(u),s=B.n.D(B.h.S((u-t)*100),0,99),r=d<0?"-":"",q=A.oh(B.n.v(t),A.ag("(\\d{1,3})(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new C.hbl(),v),p=f?34:16,o=f?18:12,n=A.a([],x.R)
if(r.length!==0)n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e,v,v,v,v,v,v,v,v,p*0.7,v,v,g,v,v,!0,v,v,v,v,v,v,v,v),r))
n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e.j(0.82),v,v,v,v,v,v,v,v,o,v,v,B.O,v,v,!0,v,v,v,v,v,v,v,v),"$"))
n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e,v,v,v,v,v,v,v,v,p,v,v,g,v,1.05,!0,v,-0.6,v,v,v,v,v,v),q))
w=B.a.b0(B.n.v(s),2,"0")
n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e.j(0.88),v,v,v,v,v,v,v,v,o,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),"."+w))
return A.GS(A.cX(n,v,v,v,v,v,v,v,v,v,v),v,v,v,v)},
aUR(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aUR=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(new A.ih().li(85,1280,B.f5),$async$aUR)
case 3:m=e
if(m==null){u=null
w=1
break}t=5
w=8
return A.b(m.fG(),$async$aUR)
case 8:r=e
if(J.ab(r)===0){u=null
w=1
break}q=C.hJo()
w=9
return A.b(C.ctM(q,r),$async$aUR)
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
o=A.ad(l)
$.an.$1("[worksheets] pick photo failed: "+A.v(o))
u=null
w=1
break
w=7
break
case 4:w=2
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aUR,v)},
aVb(d,e){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aVb=A.e(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d==null?null:B.a.i(d)
if(g==null||g.length===0){u=null
w=1
break}i=B.a.X(g,"ngmy:ws-thumb:")
if(i){u=C.ctJ(g)
w=1
break}if(!B.a.X(g,"data:image")){u=g
w=1
break}r=5e5
if(g.length<=r){u=g
w=1
break}t=4
q=B.a.q(g,",")?B.d.gal(g.split(",")):g
p=B.cM.aN(q)
o=960
case 7:if(!(o>=96)){w=8
break}w=9
return A.b(A.HW(p,!0,null,o).d3(0,B.fT),$async$aVb)
case 9:n=a1
w=10
return A.b(n.ll(),$async$aVb)
case 10:m=a1
w=11
return A.b(m.b.hw(B.ht),$async$aVb)
case 11:l=a1
m.b.t()
if(l==null){w=8
break}i=J.eW(B.dN.gaT(l))
k="data:image/png;base64,"+B.cS.gcp().aN(i)
if(J.ab(k)<=r){u=k
w=1
break}o=B.h.S(o*0.72)
w=7
break
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
j=A.ad(f)
$.an.$1("[worksheets] thumbnail shrink failed: "+A.v(j))
w=6
break
case 3:w=2
break
case 6:u=g
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aVb,v)},
hbl:function hbl(){},
uC:function uC(d){this.a=d},
awk:function awk(d,e,f){this.c=d
this.d=e
this.a=f},
aJb:function aJb(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
f6x:function f6x(d,e){this.a=d
this.b=e},
f6o:function f6o(d){this.a=d},
f6p:function f6p(d){this.a=d},
f6v:function f6v(d,e){this.a=d
this.b=e},
f6u:function f6u(d,e){this.a=d
this.b=e},
f6r:function f6r(d,e){this.a=d
this.b=e},
f6q:function f6q(d,e){this.a=d
this.b=e},
f6s:function f6s(d){this.a=d},
f6t:function f6t(d,e){this.a=d
this.b=e},
f6w:function f6w(d,e){this.a=d
this.b=e},
f6j:function f6j(d,e){this.a=d
this.b=e},
f6n:function f6n(d){this.a=d},
f6m:function f6m(d,e){this.a=d
this.b=e},
f6l:function f6l(d){this.a=d},
f6y:function f6y(d,e){this.a=d
this.b=e},
f6z:function f6z(d,e){this.a=d
this.b=e},
f6k:function f6k(d,e){this.a=d
this.b=e},
hXP(d,e,f){var w="thumbnailPath",v=e.ak()
if(f!=null&&f.length!==0)v.n(0,w,f)
else v.U(0,w)
return A.J(["type","ngmy_worksheet_project_v1","ownerEmail",B.a.i(d),"exportedAt",new A.W(Date.now(),0,!1).aa().af(),"project",v],x.N,x.z)},
hbm(d,e,f){var w=0,v=A.j(x.N),u
var $async$hbm=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:u=B.R.ar(C.hXP(e,f,f.c),null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hbm,v)},
bJX(d,e){var w=0,v=A.j(x.N),u,t,s,r
var $async$bJX=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=C
w=4
return A.b(C.hbm(!0,d,e),$async$bJX)
case 4:w=3
return A.b(r.awi(g,d,e.a),$async$bJX)
case 3:s=g
if(s!=null){u=s.a
w=1
break}t=B.e7.aN(B.R.ar(C.hXP(d,e,null),null))
u="NGMY_WS:"+B.l5.gcp().aN(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJX,v)},
hO2(d){var w,v=d.z,u=v==null?null:B.a.i(v)
if(u!=null&&u.length!==0)return u
v=d.d
w=v==null?null:B.a.i(v)
if(w!=null&&w.length!==0)return w
return null},
hyW(d){var w,v,u,t="ngmy_worksheet_project_v1",s=B.a.i(d)
if(J.ab(s)===0)return!1
if(J.dh(s,"NGMYWSSYNC2|"))return!0
if(J.dh(s,"NGMY_WS:"))return!0
if(J.ex(s,t))return!0
if(J.dh(s,"{"))try{w=B.R.aM(0,s,null)
if(x.f.b(w)){v=J.t(w,"type")
v=J.k(v==null?"":v)===t}else v=!1
if(v)return!0}catch(u){}return!1},
iKH(d){var w,v,u,t=C.hO2(d)
if(t==null)return null
if(C.hyW(t))return t
w=B.a.c6(t,"NGMYWSSYNC2|")
if(w>=0){v=B.a.i(B.a.aW(t,w))
if(C.hyW(v))return v}u=B.a.c6(t,"NGMY_WS:")
if(u>=0){v=B.a.i(B.a.aW(t,u))
if(C.hyW(v))return v}return null},
hyV(d){var w,v,u,t,s,r=null,q=B.a.i(d)
if(J.ab(q)===0)return r
if(J.dh(q,"NGMYWSSYNC2|"))return r
try{w=null
t=x.a
if(J.dh(q,"NGMY_WS:")){v=B.ce.cG(0,B.cM.aN(J.n3(q,8)))
w=t.a(B.R.aM(0,v,r))}else w=t.a(B.R.aM(0,q,r))
t=J.t(w,"type")
if(J.k(t==null?"":t)!=="ngmy_worksheet_project_v1")return r
u=J.t(w,"project")
if(!x.f.b(u))return r
t=C.hso(A.a1(u,x.N,x.z))
return t}catch(s){return r}},
bJW(d){var w=0,v=A.j(x.o),u,t,s,r
var $async$bJW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.a.i(d)
w=B.a.X(r,"NGMYWSSYNC2|")?3:4
break
case 3:t=r.split("|")
w=t.length>=2?5:6
break
case 5:w=7
return A.b(C.awh(t[1]),$async$bJW)
case 7:s=f
if(s!=null&&B.a.i(s).length!==0){u=C.hyV(s)
w=1
break}case 6:u=null
w=1
break
case 4:u=C.hyV(r)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJW,v)},
hyU(d){var w=B.n.v(1000*Date.now()),v=d.b
if(B.a.i(v).length===0)v="Shared project"
return new C.m6(w,v,d.c,d.d,new A.W(Date.now(),0,!1))},
bJq(){var w=0,v=A.j(x.o),u,t
var $async$bJq=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.I5(),$async$bJq)
case 3:t=e
if(t==null||B.a.i(t).length===0){u=null
w=1
break}u=C.hyV(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJq,v)},
hYR(d,e,f,g){return A.bW(B.L,null,new C.hkS(f,g,e),d,!0,!0,!0,null,!1,!1,x.H)},
hkS:function hkS(d,e,f){this.a=d
this.b=e
this.c=f},
agl:function agl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
f6B:function f6B(d,e){this.a=d
this.b=e},
f6C:function f6C(d,e){this.a=d
this.b=e},
f6D:function f6D(d,e){this.a=d
this.b=e},
f6E:function f6E(d,e){this.a=d
this.b=e},
f6A:function f6A(d){this.a=d},
awe:function awe(d,e,f){this.c=d
this.d=e
this.a=f},
bqS:function bqS(){var _=this
_.c=_.a=_.e=_.d=null},
f6e:function f6e(d,e){this.a=d
this.b=e},
f6f:function f6f(d){this.a=d},
f6g:function f6g(d){this.a=d},
awj:function awj(d){this.a=d},
aJa:function aJa(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
f6i:function f6i(d){this.a=d},
f6h:function f6h(d){this.a=d},
ih6(d,e,f,g,h){return new C.PZ(h,g,d,e,f,null)},
aOd:function aOd(d,e){this.a=d
this.b=e},
PZ:function PZ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJc:function aJc(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=0
_.c=_.a=null},
f70:function f70(){},
f6X:function f6X(d,e){this.a=d
this.b=e},
f6Y:function f6Y(d){this.a=d},
f6I:function f6I(d){this.a=d},
f6G:function f6G(d){this.a=d},
f6H:function f6H(d){this.a=d},
f6R:function f6R(d,e){this.a=d
this.b=e},
f6O:function f6O(d,e){this.a=d
this.b=e},
f6P:function f6P(d,e){this.a=d
this.b=e},
f6Q:function f6Q(d,e,f){this.a=d
this.b=e
this.c=f},
f6M:function f6M(d,e,f){this.a=d
this.b=e
this.c=f},
f6K:function f6K(d){this.a=d},
f6L:function f6L(d){this.a=d},
f6N:function f6N(d){this.a=d},
f73:function f73(d){this.a=d},
f72:function f72(d){this.a=d},
f74:function f74(d){this.a=d},
f71:function f71(d){this.a=d},
f6F:function f6F(d){this.a=d},
f6J:function f6J(d,e){this.a=d
this.b=e},
f7_:function f7_(d,e){this.a=d
this.b=e},
f6Z:function f6Z(d,e){this.a=d
this.b=e},
f6U:function f6U(d){this.a=d},
f6V:function f6V(d){this.a=d},
f6W:function f6W(d,e){this.a=d
this.b=e},
f6T:function f6T(d,e){this.a=d
this.b=e},
f6S:function f6S(d,e,f){this.a=d
this.b=e
this.c=f},
bDS:function bDS(){},
BE(d){var w,v=B.a.i(d.toLowerCase())
if(v.length===0)return""
w=A.ag("[^a-z0-9@._+-]",!0,!1,!1,!1)
return A.aD(v,w,"_")},
aiZ(d,e,f){return C.ixW(d,e,f)},
ixW(d,e,f){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o
var $async$aiZ=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(d.aA("String",e,f),$async$aiZ)
case 7:q=h
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
r=A.ad(o)
$.an.$1("[worksheets] setString failed for "+e+": "+A.v(r))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aiZ,v)},
aiY(d,e){return C.ixV(d,e)},
ixV(d,e){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$aiY=A.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.U(0,e),$async$aiY)
case 6:u=1
w=5
break
case 3:u=2
q=t.pop()
s=A.ad(q)
$.an.$1("[worksheets] remove failed for "+e+": "+A.v(s))
w=5
break
case 2:w=1
break
case 5:return A.h(null,v)
case 1:return A.f(t.at(-1),v)}})
return A.i($async$aiY,v)},
iwJ(d,e){var w,v,u=e==null?null:B.a.i(e)
if(u!=null&&u.length!==0)return d.Vc(u)
w=d.c
v=w==null?null:B.a.i(w)
if(v!=null&&v.length!==0)return d
return d},
bGJ(d){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$bGJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:q=B.a.i(d)
if(q.length===0){u=null
w=1
break}t=B.a.X(q,"ngmy:thumb:")
if(!t)t=B.a.X(q,"ngmy:ws-thumb:")
else t=!0
if(t){u=q
w=1
break}w=B.a.X(q,"data:image")?3:4
break
case 3:w=5
return A.b(C.b7H(q),$async$bGJ)
case 5:s=f
if(s!=null){u=s
w=1
break}w=6
return A.b(C.aVb(q,!1),$async$bGJ)
case 6:r=f
if(r!=null&&B.a.X(r,"data:image")&&r.length<=12e4){u=r
w=1
break}u=null
w=1
break
case 4:u=q
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGJ,v)},
i4b(d){var w,v,u,t,s,r="unitLabel",q="each",p=A.aJ(d.h(0,"price")),o=p==null?null:p
if(o==null)o=0
w=A.aJ(d.h(0,"quantity"))
if(w==null)w=null
v=A.aJ(d.h(0,"unitPrice"))
if(v==null)v=null
if(w!=null&&v!=null){p=d.h(0,"id")
p=J.k(p==null?"":p)
u=d.h(0,"name")
u=J.k(u==null?"":u)
t=w<=0?1:w
s=d.h(0,r)
if(B.a.i(J.k(s==null?q:s)).length===0)s=q
else{s=d.h(0,r)
s=J.k(s==null?q:s)}return new C.rS(p,u,t,v,s)}p=d.h(0,"id")
p=J.k(p==null?"":p)
u=d.h(0,"name")
return new C.rS(p,J.k(u==null?"":u),1,o,q)},
hso(d){var w,v,u,t,s=d.h(0,"items"),r=A.a([],x.C)
if(x.j.b(s)){w=J.cL(s,x.f)
w=A.cv(w,new C.cLq(),w.$ti.k("L.E"),x.Q)
v=A.a3(w).k("X<L.E>")
r=A.B(new A.X(w,new C.cLr(),v),v.k("L.E"))}w=d.h(0,"id")
w=J.k(w==null?"":w)
v=d.h(0,"name")
v=J.k(v==null?"":v)
u=d.h(0,"thumbnailPath")
u=u==null?null:J.k(u)
t=d.h(0,"createdAt")
t=A.bf(J.k(t==null?"":t))
return new C.m6(w,v,u,r,t==null?new A.W(Date.now(),0,!1):t)},
iCc(d){var w=d==null?"":d
switch(w.toLowerCase()){case"male":case"m":return D.xn
case"female":case"f":return D.p5
default:return D.zV}},
hU0(d){switch(d.a){case 0:return"male"
case 1:return"female"
case 2:return"unknown"}},
hDc(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"id")
i=J.k(i==null?"":i)
w=d.h(0,"name")
w=J.k(w==null?"":w)
v=d.h(0,"gender")
v=C.iCc(v==null?j:J.k(v))
u=d.h(0,"parentId")
u=u==null?j:J.k(u)
t=d.h(0,"spouseId")
t=t==null?j:J.k(t)
s=d.h(0,"photoPath")
s=s==null?j:J.k(s)
r=d.h(0,"notes")
r=J.k(r==null?"":r)
q=d.h(0,"birthDate")
q=J.k(q==null?"":q)
p=d.h(0,"birthPlace")
p=J.k(p==null?"":p)
o=d.h(0,"deathDate")
o=J.k(o==null?"":o)
n=d.h(0,"occupation")
n=J.k(n==null?"":n)
m=A.aJ(d.h(0,"birthOrder"))
m=m==null?j:B.h.L(m)
if(m==null)m=1
l=J.z(d.h(0,"hidden"),!0)
k=A.aJ(d.h(0,"visibleChildrenCap"))
k=k==null?j:B.h.L(k)
return new C.ig(i,w,v,u,t,s,r,q,p,o,n,m,l,k==null?0:k)},
iCe(d){var w=d==null?"":d
switch(w.toLowerCase()){case"editor":return D.Ql
case"viewer":return D.lg
default:return D.vt}},
iCf(d){switch(d.a){case 1:return"editor"
case 2:return"viewer"
case 0:return"owner"}},
HX(d,e){var w=B.a.i(d.x)
if(w.length!==0)return B.a.i(w.toLowerCase())
return B.a.i(e.toLowerCase())},
aTN(d,e){return B.a.i(e.toLowerCase())===C.HX(d,e)&&d.y!==D.lg},
uR(d,e){var w,v=d.y
if(v===D.lg)return!1
w=B.a.i(e.toLowerCase())
if(w===C.HX(d,e))return!0
if(v===D.Ql)return!0
v=d.e
return new A.O(v,A.hz0(),A.T(v).k("O<1,n>")).q(0,w)},
iBz(d){return J.dM(d,new C.fUz()).gI(0)},
hlD(d){var w=0,v=A.j(x.y),u,t
var $async$hlD=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=J
w=3
return A.b(C.BR(d),$async$hlD)
case 3:u=t.rN(f,new C.hlE(d))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hlD,v)},
bHQ(d,e){var w=0,v=A.j(x.H),u,t
var $async$bHQ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.BR(d),$async$bHQ)
case 3:t=g
if(J.rN(t,new C.fRS(e))){w=1
break}if(C.iBz(t)>=2)throw A.Y(A.be("You can only keep 2 shared family trees. Remove one before importing another."))
case 1:return A.h(u,v)}})
return A.i($async$bHQ,v)},
ao9(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.h(0,"members"),g=A.a([],x.u),f=x.j
if(f.b(h)){w=J.cL(h,x.f)
w=A.cv(w,new C.bWU(),w.$ti.k("L.E"),x.P)
v=A.a3(w).k("X<L.E>")
g=A.B(new A.X(w,new C.bWV(),v),v.k("L.E"))}u=d.h(0,"collaboratorEmails")
if(f.b(u)){w=J.b8(u,new C.bWW(),x.N)
t=A.B(w,w.$ti.k("aj.E"))}else t=A.a([],x.s)
w=d.h(0,"id")
w=J.k(w==null?"":w)
v=d.h(0,"name")
v=J.k(v==null?"":v)
s=d.h(0,"code")
s=J.k(s==null?"":s)
r=J.z(d.h(0,"isPrivate"),!1)
q=d.h(0,"createdAt")
q=A.bf(J.k(q==null?"":q))
if(q==null)q=new A.W(Date.now(),0,!1)
p=A.aJ(d.h(0,"visibleChildrenPerParent"))
p=p==null?null:B.h.L(p)
if(p==null)p=0
o=d.h(0,"ownerEmail")
o=J.k(o==null?"":o)
n=d.h(0,"localRole")
n=C.iCe(n==null?null:J.k(n))
m=A.a([],x.Y)
f=J.aL(f.b(d.h(0,"games"))?f.a(d.h(0,"games")):B.bK)
l=x.f
k=x.N
j=x.z
while(f.A()){i=f.gO(f)
if(l.b(i))m.push(A.a1(i,k,j))}return new C.ll(w,v,s,!r,t,g,q,p,o,n,m)},
hUf(d){var w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aD(d.toUpperCase(),w,"")
w=v.length
if(w===0)return"TREE"
return w<=8?v:B.a.av(v,0,8)},
Ed(d){var w=0,v=A.j(x.gk),u,t,s,r,q,p,o,n,m,l
var $async$Ed=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.TF(d),$async$Ed)
case 3:l=f
if(l.length===0){u=A.a([],x.D)
w=1
break}w=4
return A.b(A.aB(),$async$Ed)
case 4:t=f
w=5
return A.b(t.a9n(0),$async$Ed)
case 5:w=6
return A.b(C.fHD(t,l),$async$Ed)
case 6:s=f
if(J.cM(s)){u=s
w=1
break}r=B.a.gZ(B.a.i(l.toLowerCase()))
q=t.a
p=J.a0(q)
o=A.aX(p.h(q,"ngmy_worksheets_projects_v2_"+Math.abs(r)))
w=o!=null&&o.length!==0?7:8
break
case 7:n=C.hOK(o)
w=n.length!==0?9:10
break
case 9:w=11
return A.b(C.pC(l,n),$async$Ed)
case 11:u=n
w=1
break
case 10:case 8:m=A.aX(p.h(q,"ngmy_worksheets_projects_v1_"+Math.abs(B.a.gZ(l))))
w=m!=null&&m.length!==0?12:13
break
case 12:n=C.hOK(m)
w=n.length!==0?14:15
break
case 14:w=16
return A.b(C.pC(l,n),$async$Ed)
case 16:u=n
w=1
break
case 15:case 13:u=A.a([],x.D)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Ed,v)},
fHD(d,e){return C.itU(d,e)},
itU(a8,a9){var w=0,v=A.j(x.gk),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$fHD=A.e(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a8.a
a4=J.a0(a3)
a5=A.aX(a4.h(a3,"ngmy_worksheets_index_v3_"+C.BE(a9)))
if(a5==null||B.a.i(a5).length===0){u=A.a([],x.D)
w=1
break}t=4
r=B.R.aM(0,a5,null)
if(!x.j.b(r)){a3=A.a([],x.D)
u=a3
w=1
break}q=A.a([],x.D)
p=!1
f=J.aL(r),e=x.N,d=x.z,a0=x.f
case 7:if(!f.A()){w=8
break}o=f.gO(f)
n=B.a.i(J.k(o))
if(J.ab(n)===0){w=7
break}m=A.aX(a4.h(a3,"ngmy_worksheet_item_v3_"+C.BE(a9)+"_"+n))
if(m==null||m.length===0){w=7
break}t=10
l=B.R.aM(0,m,null)
if(!a0.b(l)){w=7
break}k=C.hso(A.a1(l,e,d))
w=k.a.length!==0&&k.b.length!==0?13:14
break
case 13:j=A.aX(a4.h(a3,"ngmy_worksheet_thumb_v3_"+C.BE(a9)+"_"+n))
i=C.iwJ(k,j)
a1=i.c
h=a1==null?null:B.a.i(a1)
w=h!=null&&B.a.X(h,"data:image")?15:16
break
case 15:w=17
return A.b(C.b7H(h),$async$fHD)
case 17:g=b1
if(g!=null){i=i.Vc(g)
p=!0}case 16:J.bU(q,i)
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
case 8:J.TP(q,new C.fHE())
if(p&&J.ab(q)!==0)C.pC(a9,q)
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
return A.i($async$fHD,v)},
bIj(d,e){var w=0,v=A.j(x.o),u,t,s,r,q,p
var $async$bIj=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.TF(d),$async$bIj)
case 3:r=g
q=B.a.i(e)
if(r.length===0||q.length===0){u=null
w=1
break}p=J
w=4
return A.b(C.Ed(r),$async$bIj)
case 4:t=p.aL(g)
case 5:if(!t.A()){w=6
break}s=t.gO(t)
if(s.a===q){u=s
w=1
break}w=5
break
case 6:u=null
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bIj,v)},
hOK(d){var w,v,u,t
try{w=B.R.aM(0,d,null)
if(!x.j.b(w)){v=A.a([],x.D)
return v}v=J.cL(w,x.f)
v=A.cv(v,new C.fCX(),v.$ti.k("L.E"),x.fA)
u=A.a3(v).k("X<L.E>")
v=A.B(new A.X(v,new C.fCY(),u),u.k("L.E"))
B.d.aZ(v,new C.fCZ())
return v}catch(t){v=A.a([],x.D)
return v}},
pC(d,e){return C.iMR(d,e)},
iMR(b2,b3){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$pC=A.e(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.TF(b2),$async$pC)
case 3:a8=b5
if(J.ab(a8)===0){u=!1
w=1
break}w=4
return A.b(A.aB(),$async$pC)
case 4:r=b5
q=A.a([],x.s)
t=6
a2=C.BE(a8)
p=A.aX(J.t(r.a,"ngmy_worksheets_index_v3_"+a2))
w=p!=null&&p.length!==0?9:10
break
case 9:t=12
a2=x.N
o=J.b8(x.j.a(B.R.aM(0,p,null)),new C.hcU(),a2).fK(0)
a2=J.b8(b3,new C.hcV(),a2).c0(0,new C.hcW())
n=A.db(a2,a2.$ti.k("L.E"))
a2=o,a2=A.ea(a2,a2.r,A.a3(a2).c),a3=a2.$ti.c,a4=x.f
case 15:if(!a2.A()){w=16
break}a5=a2.d
m=a5==null?a3.a(a5):a5
w=!J.ex(n,m)?17:18
break
case 17:a5=C.BE(a8)
l=A.aX(J.t(r.a,"ngmy_worksheet_thumb_v3_"+a5+"_"+m))
w=19
return A.b(C.abd(l),$async$pC)
case 19:t=21
a5=C.BE(a8)
k=A.aX(J.t(r.a,"ngmy_worksheet_item_v3_"+a5+"_"+m))
w=k!=null&&k.length!==0?24:25
break
case 24:j=B.R.aM(0,k,null)
w=a4.b(j)?26:27
break
case 26:a5=J.t(j,"thumbnailPath")
w=28
return A.b(C.abd(a5==null?null:J.k(a5)),$async$pC)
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
return A.b(C.aiY(r,"ngmy_worksheet_item_v3_"+C.BE(a8)+"_"+m),$async$pC)
case 29:w=30
return A.b(C.aiY(r,"ngmy_worksheet_thumb_v3_"+C.BE(a8)+"_"+m),$async$pC)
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
case 14:case 10:a2=J.cK(b3),a3=a2.gad(b3)
case 31:if(!a3.A()){w=32
break}i=a3.gO(a3)
if(i.a.length===0||B.a.i(i.b).length===0){w=31
break}a4=i.c
h=a4==null?null:B.a.i(a4)
g=i
w=h!=null&&h.length!==0?33:35
break
case 33:w=36
return A.b(C.bGJ(h),$async$pC)
case 36:f=b5
w=f!=null&&f.length!==0?37:39
break
case 37:a4=i.a
w=40
return A.b(C.aiZ(r,"ngmy_worksheet_thumb_v3_"+C.BE(a8)+"_"+a4,f),$async$pC)
case 40:g=i.Vc(f)
w=38
break
case 39:$.an.$1("[worksheets] photo not saved for "+i.a+" \u2014 saving project without thumbnail")
a4=i.a
w=41
return A.b(C.aiY(r,"ngmy_worksheet_thumb_v3_"+C.BE(a8)+"_"+a4),$async$pC)
case 41:g=i.Vc(null)
case 38:w=34
break
case 35:a4=i.a
w=42
return A.b(C.aiY(r,"ngmy_worksheet_thumb_v3_"+C.BE(a8)+"_"+a4),$async$pC)
case 42:case 34:a4=i.a
w=43
return A.b(C.aiZ(r,"ngmy_worksheet_item_v3_"+C.BE(a8)+"_"+a4,B.R.ar(g.ak(),null)),$async$pC)
case 43:e=b5
if(!e){$.an.$1("[worksheets] failed to save project "+i.a+" for "+A.v(a8))
w=31
break}J.bU(q,i.a)
w=31
break
case 32:w=44
return A.b(C.aiZ(r,"ngmy_worksheets_index_v3_"+C.BE(a8),B.R.ar(q,null)),$async$pC)
case 44:d=b5
if(!d){$.an.$1("[worksheets] failed to save project index for "+A.v(a8))
u=!1
w=1
break}a3=a2.f2(b3,new C.hcX(q))
a4=a3.$ti.k("cQ<1,a9<n,@>>")
a7=A.B(new A.cQ(a3,new C.hcY(),a4),a4.k("L.E"))
a0=a7
w=45
return A.b(C.aiZ(r,"ngmy_worksheets_projects_v2_"+Math.abs(B.a.gZ(B.a.i(a8.toLowerCase()))),B.R.ar(a0,null)),$async$pC)
case 45:w=46
return A.b(J.i3h(r),$async$pC)
case 46:if(a2.gco(b3)&&J.ab(q)===0){u=!1
w=1
break}u=!0
w=1
break
t=2
w=8
break
case 6:t=5
b1=s.pop()
a1=A.ad(b1)
$.an.$1("[worksheets] saveWorksheetProjects error: "+A.v(a1))
u=!1
w=1
break
w=8
break
case 5:w=2
break
case 8:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$pC,v)},
MZ(d,e){var w=0,v=A.j(x.y),u,t,s,r
var $async$MZ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Ed(d),$async$MZ)
case 3:t=g
s=J.cK(t)
r=s.bn(t,new C.hlC(e))
if(r===-1)s.ck(t,0,e)
else s.n(t,r,e)
u=C.pC(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$MZ,v)},
bI4(d,e){var w=0,v=A.j(x.H),u
var $async$bI4=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Ed(d),$async$bI4)
case 2:u=g
J.n2(u,new C.fV2(e))
w=3
return A.b(C.pC(d,u),$async$bI4)
case 3:return A.h(null,v)}})
return A.i($async$bI4,v)},
HZ(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$HZ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$HZ)
case 3:l=f
k=A.a([],x._)
j=B.a.gZ(B.a.i(d.toLowerCase()))
i=A.aX(J.t(l.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(j)))
if(i!=null&&i.length!==0)try{t=B.R.aM(0,i,null)
if(x.j.b(t)){j=J.cL(t,x.f)
j=A.cv(j,new C.fYE(),j.$ti.k("L.E"),x.k)
s=A.a3(j).k("X<L.E>")
r=A.B(new A.X(j,new C.fYF(),s),s.k("L.E"))
B.d.aZ(r,new C.fYG())
k=r}}catch(h){}w=4
return A.b(C.fDS(d),$async$HZ)
case 4:p=f
if(p==null){u=k
w=1
break}o=C.iuj(k,p,d)
j=A.T(o)
s=j.k("O<1,a9<n,@>>")
s=A.B(new A.O(o,new C.fYH(),s),s.k("aj.E"))
n=B.R.ar(s,null)
s=i
w=n!==(s==null?"":s)?5:6
break
case 5:w=7
return A.b(C.SL(d,o),$async$HZ)
case 7:case 6:j=j.k("X<1>")
m=A.B(new A.X(o,new C.fYI(d),j),j.k("L.E"))
if(m.length!==0)C.aTy(d,m)
u=o
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$HZ,v)},
hcF(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$hcF=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.SL(d,e),$async$hcF)
case 3:t=J.dM(e,new C.hcG(d))
s=A.B(t,t.$ti.k("L.E"))
if(s.length===0){u=!0
w=1
break}u=C.aTy(d,s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hcF,v)},
a5w(d,e){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a5w=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=A.a([],x._)
w=2
return A.b(A.aB(),$async$a5w)
case 2:n=g
m=B.a.gZ(B.a.i(d.toLowerCase()))
l=A.aX(J.t(n.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(m)))
if(l!=null&&l.length!==0)try{u=B.R.aM(0,l,null)
if(x.j.b(u)){m=J.cL(u,x.f)
m=A.cv(m,new C.hlx(),m.$ti.k("L.E"),x.k)
t=A.a3(m).k("X<L.E>")
s=A.B(new A.X(m,new C.hly(),t),t.k("L.E"))
o=s}}catch(k){}q=J.nO(o,new C.hlz(e))
if(B.a.i(e.x).length===0&&C.uR(e,d)){m=B.a.i(d.toLowerCase())
p=e.aJf(e.y===D.lg?D.lg:D.vt,m)}else p=e
if(q===-1)J.lu(o,0,p)
else J.aM(o,q,p)
w=3
return A.b(C.SL(d,o),$async$a5w)
case 3:w=C.uR(p,d)?4:5
break
case 4:w=6
return A.b(C.aTx(C.HX(p,d),p),$async$a5w)
case 6:if(!g)$.an.$1("[family_trees] cloud save failed for "+p.a+" \u2014 run supabase/family_trees_table.sql if table is missing")
case 5:return A.h(null,v)}})
return A.i($async$a5w,v)},
aTL(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$aTL=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.HZ(d),$async$aTL)
case 2:u=g
t=J.cK(u)
s=A.nW(t.f2(u,new C.fUK(e)))
t.bt(u,new C.fUL(e))
w=3
return A.b(C.SL(d,u),$async$aTL)
case 3:w=s!=null&&C.aTN(s,d)?4:5
break
case 4:w=6
return A.b(C.fD0(e),$async$aTL)
case 6:case 5:return A.h(null,v)}})
return A.i($async$aTL,v)},
akQ(d){var w=d.f,v=A.T(w).k("X<1>")
w=A.B(new A.X(w,new C.hlI(),v),v.k("L.E"))
return w},
hwa(d,e){var w,v=d.f,u=A.nW(new A.X(v,new C.fUe(e),A.T(v).k("X<1>")))
v=C.akQ(d)
w=A.T(v).k("X<1>")
v=A.B(new A.X(v,new C.fUf(e,u),w),w.k("L.E"))
B.d.aZ(v,new C.fUg())
return v},
iCi(d,e){var w=e.at
if(w>0)return w
w=d.w
if(w>0)return w
return 0},
hYV(d,e){var w,v,u=e.d
if(u==null||u.length===0)return 0
w=B.d.bn(C.hwa(d,u),new C.hl5(e))
if(w>=0)return w+1
v=e.Q
return v>0?v:0},
iDR(d,e){var w
if(e==null||e.length===0)return 1
w=C.hwa(d,e)
if(w.length===0)return 1
return new A.O(w,new C.fZv(),A.T(w).k("O<1,G>")).eL(0,B.wO)+1},
iMK(d){var w,v=C.akQ(d)
if(v.length===0)return null
w=new A.X(v,new C.hcz(),A.T(v).k("X<1>"))
if(!w.gau(0))return w.gH(0)
return B.d.gH(v)},
iCd(d){return A.J(["id",d.a,"name",d.b,"gender",C.hU0(d.c),"birthDate",d.w,"birthPlace",d.x,"deathDate",d.y,"occupation",d.z,"notes",d.r,"parentId",d.d,"spouseId",d.e,"birthOrder",d.Q,"hidden",d.as,"visibleChildrenCap",d.at],x.N,x.z)},
iDM(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=x.N,a1=A.S(a0,x.P)
for(w=a3.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
a1.n(0,t.a,t)}s=A.a([],x.u)
r=A.aS(a0)
for(a0=a2.f,v=a0.length,u=0;u<a0.length;a0.length===v||(0,A.I)(a0),++u){q=a0[u]
p=q.a
r.K(0,p)
o=a1.h(0,p)
if(o==null)p=q
else{p=o.b
p=p.length!==0?p:q.b
n=o.c
n=n!==D.zV?n:q.c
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
d=q.aJa(m,f,l,k,n,e,p,i,j,h,q.f,g,d)
p=d}s.push(p)}for(a0=w.length,u=0;u<w.length;w.length===a0||(0,A.I)(w),++u){o=w[u]
if(!r.q(0,o.a))s.push(o)}a0=a3.b
a0=a0.length!==0?a0:a2.b
a1=a3.c
a1=a1.length!==0?a1:a2.c
w=a3.e
w=w.length!==0?w:a2.e
v=a2.x
v=v.length!==0?v:a3.x
return a2.cWs(a1,w,a3.d,a2.y,s,a0,v)},
BR(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o
var $async$BR=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$BR)
case 3:q=f
p=B.a.gZ(B.a.i(d.toLowerCase()))
o=A.aX(J.t(q.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(p)))
if(o==null||o.length===0){u=A.a([],x._)
w=1
break}try{t=B.R.aM(0,o,null)
if(!x.j.b(t)){p=A.a([],x._)
u=p
w=1
break}p=J.cL(t,x.f)
p=A.cv(p,new C.fYB(),p.$ti.k("L.E"),x.k)
s=A.a3(p).k("X<L.E>")
p=A.B(new A.X(p,new C.fYC(),s),s.k("L.E"))
B.d.aZ(p,new C.fYD())
u=p
w=1
break}catch(n){p=A.a([],x._)
u=p
w=1
break}case 1:return A.h(u,v)}})
return A.i($async$BR,v)},
aky(b1,b2,b3){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$aky=A.e(function(b4,b5){if(b4===1)return A.f(b5,v)
for(;;)switch(w){case 0:a5=B.a.i(b3.toLowerCase())===B.a.i(b1.toLowerCase())
a6=a5?D.vt:D.lg
a7=C.HX(b2,b3)
w=2
return A.b(C.BR(b1),$async$aky)
case 2:a8=b5
a9=J.cK(a8)
b0=a9.bn(a8,new C.hcu(b2))
w=!a5&&b0===-1?3:4
break
case 3:w=5
return A.b(C.bHQ(b1,b2),$async$aky)
case 5:case 4:if(b0===-1){u=b2.aJf(a6,a7)
a9.ck(a8,0,u)}else{t=a9.h(a8,b0)
s=A.S(x.N,x.P)
for(r=t.f,q=r.length,p=0;p<r.length;r.length===q||(0,A.I)(r),++p){o=r[p]
s.n(0,o.a,o)}for(r=b2.f,q=r.length,p=0;p<r.length;r.length===q||(0,A.I)(r),++p){n=r[p]
m=n.a
l=s.h(0,m)
if(l==null)s.n(0,m,n)
else{k=n.f
j=k==null?null:B.a.i(k)
k=n.b
k=k.length!==0?k:l.b
i=n.c
i=i!==D.zV?i:l.c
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
s.n(0,m,l.aJa(d,a3,a0,a1,i,n.as,k,e,a2,h,f,g,a4))}}r=b2.b
r=r.length!==0?r:t.b
q=b2.c
q=q.length!==0?q:t.c
m=b2.e
m=m.length!==0?m:t.e
k=s.$ti.k("bb<2>")
s=A.B(new A.bb(s,k),k.k("L.E"))
k=a5?D.vt:D.lg
u=t.cWu(q,m,b2.d,k,s,r,a7,b2.w)
a9.n(a8,b0,u)}w=6
return A.b(C.SL(b1,a8),$async$aky)
case 6:w=a5?7:8
break
case 7:w=9
return A.b(C.aTx(B.a.i(b3.toLowerCase()),u),$async$aky)
case 9:case 8:return A.h(null,v)}})
return A.i($async$aky,v)},
hPe(d,e){var w,v,u,t,s,r,q="collaboratorEmails",p="visibleChildrenPerParent",o=new A.W(Date.now(),0,!1).aa().af(),n=B.a.i(e.toLowerCase()),m=d.f,l=A.T(m).k("O<1,a9<n,@>>"),k=A.B(new A.O(m,C.hXZ(),l),l.k("aj.E"))
m=d.a
l=d.b
w=d.c
v=d.d
u=d.e
t=d.w
s=d.r
r=x.N
return A.J(["id",m,"userEmail",n,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"payload",A.J(["id",m,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"ownerEmail",n,"createdAt",s.aa().af(),"updatedAt",o],r,x.K),"createdAt",s.aa().af(),"updatedAt",o],r,x.z)},
hPf(d,e){var w=new A.W(Date.now(),0,!1).aa().af(),v=B.a.i(e.toLowerCase()),u=d.f,t=A.T(u).k("O<1,a9<n,@>>")
u=A.B(new A.O(u,C.hXZ(),t),t.k("aj.E"))
return A.J(["id",d.a,"userEmail",v,"name",d.b,"code",d.c,"isPrivate",d.d,"collaboratorEmails",d.e,"members",u,"createdAt",d.r.aa().af(),"updatedAt",w],x.N,x.z)},
irA(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="userEmail",j=J.a0(d),i=j.h(d,"payload"),h=x.f
if(h.b(i)){w=C.ao9(A.a1(i,x.N,x.z))
if(w.a.length!==0&&w.f.length!==0){j=j.h(d,k)
v=B.a.i(J.k(j==null?w.x:j).toLowerCase())
u=B.a.i(e.toLowerCase())
j=w.e
j=new A.O(j,A.hz0(),A.T(j).k("O<1,n>")).c0(0,new C.fDE())
t=A.B(j,j.$ti.k("L.E"))
if(u===v)s=D.vt
else s=B.d.q(t,u)?D.Ql:D.lg
return w.aJf(s,v)}}r=x.j
if(!r.b(j.h(d,"members"))&&h.b(j.h(d,"data")))return C.ao9(A.a1(h.a(j.h(d,"data")),x.N,x.z))
q=j.h(d,"members")
if(r.b(q)){h=J.cL(q,h)
h=A.cv(h,new C.fDF(),h.$ti.k("L.E"),x.P)
p=A.a3(h).k("X<L.E>")
o=A.B(new A.X(h,new C.fDG(),p),p.k("L.E"))}else o=A.a([],x.u)
n=j.h(d,"collaboratorEmails")
if(r.b(n)){h=J.b8(n,new C.fDH(),x.N).c0(0,new C.fDI())
t=A.B(h,h.$ti.k("L.E"))}else t=A.a([],x.s)
h=j.h(d,k)
v=B.a.i(J.k(h==null?"":h).toLowerCase())
u=B.a.i(e.toLowerCase())
if(u===v)s=D.vt
else s=B.d.q(t,u)?D.Ql:D.lg
h=j.h(d,"id")
h=J.k(h==null?"":h)
r=j.h(d,"name")
r=J.k(r==null?"":r)
p=j.h(d,"code")
p=J.k(p==null?"":p)
m=J.z(j.h(d,"isPrivate"),!1)
l=j.h(d,"createdAt")
l=A.bf(J.k(l==null?"":l))
if(l==null)l=new A.W(Date.now(),0,!1)
j=A.aJ(j.h(d,"visibleChildrenPerParent"))
j=j==null?null:B.h.L(j)
if(j==null)j=0
return new C.ll(h,r,p,!m,t,o,l,j,v,s,B.co)},
fDS(a2){var w=0,v=A.j(x.eK),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$fDS=A.e(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:a0=B.a.i(a2.toLowerCase())
if(J.ab(a0)===0){u=null
w=1
break}t=4
r=new C.fDW()
h=x.N
g=x.z
w=7
return A.b(A.he(A.a([A.mc("family_trees","*",null,A.J(["userEmail",a0],h,g),null,null,null,!0,null,null,!1,B.bN),r.$2(A.mc("family_trees","*",A.J(["collaboratorEmails",A.a([a0],x.s)],h,g),null,null,null,null,!0,null,null,!1,B.bN),"collaborator"),r.$2(A.mc("family_trees","*",null,A.J(["isPrivate",!1],h,g),null,null,null,!0,null,null,!1,B.bN),"public")],x.cl),x.fO),$async$fDS)
case 7:q=a4
p=J.t(q,0)
o=J.t(q,1)
n=J.t(q,2)
g=x.a
m=A.S(h,g)
h=A.B(p,g)
l=h
J.fw(l,o)
J.fw(l,n)
l=l
h=l.length
f=0
for(;f<l.length;l.length===h||(0,A.I)(l),++f){k=l[f]
g=J.t(k,"id")
j=J.k(g==null?"":g)
if(J.ab(j)!==0)J.aM(m,j,k)}l=m
h=A.a3(l).k("bb<2>")
h=A.cv(new A.bb(l,h),new C.fDT(a0),h.k("L.E"),x.k)
l=A.a3(h).k("X<L.E>")
l=A.B(new A.X(h,new C.fDU(),l),l.k("L.E"))
B.d.aZ(l,new C.fDV())
u=l
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
i=A.ad(a1)
d=J.k(i)
l=B.a.q(d,"Could not find the table 'public.family_trees'")||B.a.q(d,'relation "public.family_trees" does not exist')
h=$.an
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
return A.i($async$fDS,v)},
iuj(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.a0(e)
if(j.gau(e))return d
w=B.a.i(f.toLowerCase())
v=x.N
u=j.dS(e,new C.fIp(),v).c0(0,new C.fIq())
t=A.db(u,u.$ti.k("L.E"))
s=A.S(v,x.k)
for(v=d.length,u=w.length!==0,r=0;r<d.length;d.length===v||(0,A.I)(d),++r){q=d[r]
p=q.a
if(p.length===0)continue
o=C.HX(q,w)
n=!1
if(u)if(o!==w){if(q.y===D.lg){m=q.e
m=!new A.O(m,A.hz0(),A.T(m).k("O<1,n>")).q(0,w)}else m=n
n=m}if(n&&!t.q(0,p))continue
s.n(0,p,q)}for(j=j.gad(e);j.A();){v=j.gO(j)
u=v.a
if(u.length===0)continue
l=s.h(0,u)
if(l==null){s.n(0,u,v)
continue}k=C.iDM(l,v)
o=C.HX(k,w)
p=v.d
s.n(0,u,o===w?k.bje(p,D.vt):k.bje(p,v.y))}j=s.$ti.k("bb<2>")
j=A.B(new A.bb(s,j),j.k("L.E"))
B.d.aZ(j,new C.fIr())
return j},
SL(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$SL=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.aB(),$async$SL)
case 2:u=g
t=B.a.gZ(B.a.i(d.toLowerCase()))
s=J.b8(e,new C.fLq(),x.a)
s=A.B(s,s.$ti.k("aj.E"))
w=3
return A.b(u.aA("String","ngmy_worksheets_family_trees_v1_"+Math.abs(t),B.R.ar(s,null)),$async$SL)
case 3:return A.h(null,v)}})
return A.i($async$SL,v)},
aTx(d,e){return C.izT(d,e)},
izT(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n
var $async$aTx=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=x.Y
w=7
return A.b(A.mG("family_trees",A.a([C.hPe(e,d)],p),null,B.d_),$async$aTx)
case 7:r=g
if(r){u=!0
w=1
break}w=8
return A.b(A.mG("family_trees",A.a([C.hPf(e,d)],p),null,B.d_),$async$aTx)
case 8:p=g
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
q=A.ad(n)
$.an.$1("[family_trees] upsert error: "+A.v(q))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aTx,v)},
aTy(d,e){return C.izU(d,e)},
izU(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aTy=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(e.length===0){u=!1
w=1
break}t=4
n=A.T(e).k("O<1,a9<n,@>>")
m=n.k("aj.E")
l=A.B(new A.O(e,new C.fR2(d),n),m)
r=l
w=7
return A.b(A.mG("family_trees",r,null,B.d_),$async$aTy)
case 7:q=g
if(q){u=!0
w=1
break}k=A.B(new A.O(e,new C.fR3(d),n),m)
p=k
w=8
return A.b(A.mG("family_trees",p,null,B.d_),$async$aTy)
case 8:n=g
u=n
w=1
break
t=2
w=6
break
case 4:t=3
i=s.pop()
o=A.ad(i)
$.an.$1("[family_trees] bulk upsert error: "+A.v(o))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aTy,v)},
fD0(d){return C.iqI(d)},
iqI(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$fD0=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){w=1
break}t=4
w=7
return A.b(A.Tb("family_trees",A.J(["id",d],x.N,x.z),null,B.d_),$async$fD0)
case 7:t=2
w=6
break
case 4:t=3
p=s.pop()
r=A.ad(p)
$.an.$1("[family_trees] delete error: "+A.v(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$fD0,v)},
rS:function rS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
m6:function m6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cLt:function cLt(){},
cLs:function cLs(){},
cLq:function cLq(){},
cLr:function cLr(){},
J6:function J6(d,e){this.a=d
this.b=e},
ig:function ig(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
ao8:function ao8(d,e){this.a=d
this.b=e},
fUz:function fUz(){},
hlE:function hlE(d){this.a=d},
fRS:function fRS(d){this.a=d},
ll:function ll(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bWY:function bWY(){},
bWX:function bWX(){},
bWU:function bWU(){},
bWV:function bWV(){},
bWW:function bWW(){},
fHE:function fHE(){},
fCX:function fCX(){},
fCY:function fCY(){},
fCZ:function fCZ(){},
hcU:function hcU(){},
hcV:function hcV(){},
hcW:function hcW(){},
hcX:function hcX(d){this.a=d},
hcY:function hcY(){},
hlC:function hlC(d){this.a=d},
fV2:function fV2(d){this.a=d},
fYE:function fYE(){},
fYF:function fYF(){},
fYG:function fYG(){},
fYH:function fYH(){},
fYI:function fYI(d){this.a=d},
hcG:function hcG(d){this.a=d},
hlx:function hlx(){},
hly:function hly(){},
hlz:function hlz(d){this.a=d},
fUK:function fUK(d){this.a=d},
fUL:function fUL(d){this.a=d},
hlI:function hlI(){},
fUe:function fUe(d){this.a=d},
fUf:function fUf(d,e){this.a=d
this.b=e},
fUg:function fUg(){},
hl5:function hl5(d){this.a=d},
fZv:function fZv(){},
hcz:function hcz(){},
fYB:function fYB(){},
fYC:function fYC(){},
fYD:function fYD(){},
hcu:function hcu(d){this.a=d},
fDE:function fDE(){},
fDF:function fDF(){},
fDG:function fDG(){},
fDH:function fDH(){},
fDI:function fDI(){},
fDW:function fDW(){},
fDX:function fDX(d){this.a=d},
fDT:function fDT(d){this.a=d},
fDU:function fDU(){},
fDV:function fDV(){},
fIp:function fIp(){},
fIq:function fIq(){},
fIr:function fIr(){},
fLq:function fLq(){},
fR2:function fR2(d){this.a=d},
fR3:function fR3(d){this.a=d},
cLu:function cLu(d,e){this.a=d
this.b=e},
cLv:function cLv(d,e){this.a=d
this.b=e},
aLn:function aLn(d,e,f){this.a=d
this.b=e
this.c=f},
be2:function be2(){this.b=this.a=0},
be1:function be1(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
bC5:function bC5(){},
xM(d,e){var w,v
if(d==null)return""
w=d.bS()
v=""+w.gcg()+"/"+w.gcD()+"/"+w.gcl()
if(!e)return v
return v+" "+B.a.b0(B.n.v(w.gnO()),2,"0")+":"+B.a.b0(B.n.v(w.gHY()),2,"0")},
iB5(a5,a6,a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a5.c
J.bs(a4.save())
a4.translate(a6.a,a6.b-b0)
w=A.c1(new A.m(0,b0+a7*0.005),a7*0.06,a7*0.45)
v=B.v.j(0.22)
$.U()
u=A.M()
u.r=v.gp(0)
a5.c5(w,u)
for(w=a7*0.05,v=-a7,u=v*0.24,t=a7*0.1,s=u+a7*0.2,r=a7*0.04,q=a7*0.065,p=v*0.05,o=a7*0.14,n=p+w,m=a7*0.025,l=0;l<2;++l){k=F.fG[l]*a7*0.075
j=k-w
j=A.bx(new A.a5(j,u,j+t,s),new A.aO(r,r))
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.r=B.di.gp(0)
a5.aq(j,i)
k-=q
k=A.bx(new A.a5(k,p,k+o,n),new A.aO(m,m))
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.r=B.c.gp(0)
a5.aq(k,i)}w=v*0.16
u=v*0.52
t=a7*0.32
s=w+t
q=a7*0.09
h=A.bx(new A.a5(w,u,s,u+t),new A.aO(q,q))
q=A.M()
q.r=b2.gp(0)
a5.aq(h,q)
q=v*0.27
t=a7*0.02
t=A.bx(new A.a5(w,q,s,q+a7*0.045),new A.aO(t,t))
q=B.c.j(0.35)
s=A.M()
s.r=q.gp(0)
a5.aq(t,s)
s=v*0.47
g=new A.m(v*0.15,s)
f=new A.m(a7*0.15,s)
s=v*0.06
t=a7*0.07
a5.ag(g,g.a_(0,new A.m(s,a7*0.17)),O.aiX(F.tF,t))
s=g.a_(0,new A.m(s,a7*0.18))
q=A.M()
q.r=F.tF.gp(0)
a5.P(s,r,q)
e=-2.5+b3*0.5
d=f.a_(0,new A.m(Math.sin(e)*a7*0.2,Math.cos(e)*a7*0.2))
a5.ag(f,d,O.aiX(F.tF,t))
w=A.M()
w.r=F.tF.gp(0)
a5.P(d,r,w)
v*=0.7
a0=new A.m(0,v)
a1=a7*0.22
if(b1===1){w=a0.a_(0,new A.m(0,-a1*0.12))
u=A.M()
u.r=F.ms.gp(0)
a5.P(w,a1*1.18,u)}w=A.M()
w.r=F.tF.gp(0)
a5.P(a0,a1,w)
if(b1===0){w=A.c0(a0,a1)
u=A.M()
u.r=F.ms.gp(0)
a5.cQ(w,3.141592653589793,3.141592653589793,!0,u)}else if(b1===2){w=A.c0(a0,a1)
u=A.M()
u.r=F.ms.gp(0)
a5.cQ(w,3.141592653589793,3.141592653589793,!0,u)
for(w=v+a1*0.3,u=a1*0.2,l=0;l<2;++l){a2=F.fG[l]
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=F.ms.gp(0)
a5.P(new A.m(0+a2*a1*1.05,w),u,t)}}a3=B.h.F(a8*0.8,3)>2.85
for(w=v+a1*0.42,u=a1*0.12,t=a1*0.25,s=a8*0.7,r=a1*0.13,v+=a1*0.05,q=-a1*0.15,p=v+0,o=a1*0.15,l=0;l<2;++l){n=F.fG[l]*a1
m=0+n*0.4
if(a3){k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.b=B.ae
k.c=1.6
k.r=B.br.gp(0)
k.d=B.bH
a5.ag(new A.m(m+q,p),new A.m(m+o,p),k)}else{k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=B.c.gp(0)
a5.P(new A.m(m,v),t,k)
k=Math.sin(s)
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=B.v.gp(0)
a5.P(new A.m(m+k*a1*0.06,p),r,j)}m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=B.i0.j(0.5).gp(0)
a5.P(new A.m(0+n*0.62,w),u,m)}a5.cQ(A.c1(a0.a_(0,new A.m(0,a1*0.5)).aH(0,new A.m(0,a1*0.1)),a1*0.4,a1*0.65),0.2,2.741592653589793,!1,O.aiX(B.br,1.8))
a4.restore()},
ih3(){var w,v=$.oj(),u=J.e6(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aw(32)]
return"WS"+B.d.hs(u)},
awf(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$awf=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$awf)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.f9("ngmy_worksheet_project_qr_stashes_v1",null,!1,B.bN),$async$awf)
case 8:r=e
if(r==null){u=A.S(x.N,x.z)
w=1
break}q=J.t(r,"stashes")
if(x.f.b(q)){o=A.a1(q,x.N,x.z)
u=o
w=1
break}t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.ad(m)
$.an.$1("[worksheet qr stash] load: "+A.v(p))
w=7
break
case 4:w=2
break
case 7:u=A.S(x.N,x.z)
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$awf,v)},
awg(d){return C.ih4(d)},
ih4(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$awg=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$awg)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.i5("ngmy_worksheet_project_qr_stashes_v1",A.J(["stashes",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.z),!1,!1,B.d_,null),$async$awg)
case 8:t=2
w=7
break
case 5:t=4
p=s.pop()
r=A.ad(p)
$.an.$1("[worksheet qr stash] save: "+A.v(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$awg,v)},
awi(d,e,f){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$awi=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$awi)
case 3:if(!h){u=null
w=1
break}t=B.a.i(d)
if(t.length===0){u=null
w=1
break}s=C.ih3()
w=4
return A.b(C.awf(),$async$awi)
case 4:r=h
q=B.a.i(e)
p=B.e7.aN(t)
J.aM(r,s,A.J(["ownerEmail",q,"projectId",f,"payload",B.cS.gcp().aN(p),"usesRemaining",25,"createdAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.K))
w=5
return A.b(C.awg(r),$async$awi)
case 5:u=new A.a2O("NGMYWSSYNC2|"+s,s,25)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$awi,v)},
awh(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$awh=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:i=B.a.i(d)
if(i.length===0){u=null
w=1
break}w=3
return A.b(A.ce(),$async$awh)
case 3:if(!f){u=null
w=1
break}w=4
return A.b(C.awf(),$async$awh)
case 4:q=f
p=J.a0(q)
o=p.h(q,i)
if(!x.f.b(o)){u=null
w=1
break}n=J.a0(o)
m=A.aJ(n.h(o,"usesRemaining"))
l=m==null?null:B.h.L(m)
if(l==null)l=0
if(l<=0){u=null
w=1
break}n=n.h(o,"payload")
t=J.k(n==null?"":n)
if(J.ab(t)===0){u=null
w=1
break}s=null
try{s=B.ce.cG(0,B.cM.aN(t))}catch(h){r=A.ad(h)
$.an.$1("[worksheet qr stash] decode: "+A.v(r))
u=null
w=1
break}if(B.a.i(s).length===0){u=null
w=1
break}j=l-1
if(j<=0)p.U(q,i)
else{n=x.N
m=x.z
m=A.dD(A.a1(o,n,m),n,m)
m.n(0,"usesRemaining",j)
m.n(0,"lastUsedAt",new A.W(Date.now(),0,!1).aa().af())
p.n(q,i,m)}w=5
return A.b(C.awg(q),$async$awh)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$awh,v)},
hJo(){var w=new A.W(Date.now(),0,!1).aa()
return"wst_"+(1000*w.a+w.b)+"_"+B.cX.aw(999999)},
ih5(d){var w,v,u,t,s,r,q
try{w=A.zB(d)
if(w==null)return d
v=w
if(J.N4(v)>960||J.N3(v)>960){s=v
r=J.N4(v)>=J.N3(v)?960:null
v=A.Mt(s,J.N3(v)>J.N4(v)?960:null,B.Jc,r)}s=v
u=A.Jt(82).Ai(s,B.rI)
if(J.ab(u)===0)return d
s=new Uint8Array(A.cd(u))
return s}catch(q){t=A.ad(q)
$.an.$1("[worksheet-thumb] compress failed: "+A.v(t))
return d}},
ctM(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$ctM=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0||e.length===0){u=!1
w=1
break}t=C.ih5(e)
$.ctI.n(0,s,t)
u=C.bJZ(s,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ctM,v)},
b7H(d){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b7H=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(!J.dh(l,"data:image")){u=null
w=1
break}t=4
r=J.ex(l,",")?B.d.gal(J.mg(l,",")):l
q=B.cM.aN(r)
if(J.ab(q)===0){u=null
w=1
break}p=C.hJo()
w=7
return A.b(C.ctM(p,q),$async$b7H)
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
n=A.ad(k)
$.an.$1("[worksheet-thumb] persistDataUrl failed: "+A.v(n))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$b7H,v)},
ctJ(d){var w=0,v=A.j(x.T),u,t,s
var $async$ctJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0){u=null
w=1
break}if(B.a.X(s,"data:image")){u=s
w=1
break}w=3
return A.b(A.ctL(s),$async$ctJ)
case 3:t=f
if(t==null||t.length===0){u=null
w=1
break}u="data:image/jpeg;base64,"+B.cS.gcp().aN(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ctJ,v)},
abd(d){var w=0,v=A.j(x.H),u,t
var $async$abd=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=A.hXQ(d)
if(t==null){w=1
break}$.ctI.U(0,t)
w=3
return A.b(C.bJY(t),$async$abd)
case 3:case 1:return A.h(u,v)}})
return A.i($async$abd,v)},
bJZ(d,e){return C.iKK(d,e)},
iKK(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$bJZ=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(l.length===0||e.length===0){u=!1
w=1
break}t=4
n=$.aSi
w=7
return A.b(n==null?$.aSi=A.huT():n,$async$bJZ)
case 7:r=g
q=new Uint8Array(A.cd(e))
p=J.mK(r,"thumbs","readwrite")
B.iX.mv(J.mJ(p,"thumbs"),q,l)
w=8
return A.b(J.oZ(p),$async$bJZ)
case 8:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.ad(k)
$.an.$1("[worksheet-thumb idb put] "+A.v(o))
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bJZ,v)},
bJY(d){return C.iKI(d)},
iKI(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bJY=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=B.a.i(d)
if(m.length===0){w=1
break}t=4
o=$.aSi
w=7
return A.b(o==null?$.aSi=A.huT():o,$async$bJY)
case 7:r=f
q=J.mK(r,"thumbs","readwrite")
B.iX.Hw(J.mJ(q,"thumbs"),m)
w=8
return A.b(J.oZ(q),$async$bJY)
case 8:t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.ad(l)
$.an.$1("[worksheet-thumb idb delete] "+A.v(p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bJY,v)}},D
J=c[1]
A=c[0]
B=c[2]
A9=c[87]
S=c[301]
Z=c[115]
Aa=c[300]
P=c[305]
A_=c[212]
T=c[67]
Ab=c[120]
M=c[70]
Ac=c[277]
L=c[249]
A0=c[123]
U=c[162]
H=c[42]
E=c[265]
Ad=c[280]
V=c[144]
Ae=c[177]
A1=c[118]
Af=c[108]
Ag=c[110]
Ah=c[73]
Ai=c[276]
Aj=c[51]
Q=c[275]
Ak=c[299]
Al=c[245]
N=c[100]
A2=c[95]
Am=c[219]
A3=c[172]
A4=c[223]
A5=c[261]
W=c[306]
A6=c[304]
An=c[168]
Ao=c[302]
Ap=c[88]
G=c[303]
Aq=c[176]
Ar=c[307]
As=c[161]
A7=c[253]
At=c[41]
Au=c[205]
Av=c[117]
Aw=c[241]
X=c[292]
O=c[50]
F=c[136]
Ax=c[40]
K=c[143]
A8=c[122]
I=c[182]
Ay=c[124]
Y=c[84]
R=c[39]
C=a.updateHolder(c[7],C)
D=c[298]
C.arM.prototype={}
C.b2N.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c,g=h.bnz(),f=h.x!=null&&h.AD(i).length===0
if(h.x!=null)w=f?B.b8:B.bF
else w=h.gWc()?B.bF:B.ef
v=B.a.i(h.b)
if(v.length===0)v="\u2014"
u=A.o(22)
t=A.K(D.buz,B.r,1)
s=x.p
r=A.q(i,A.w(A.a([A.q(i,D.fyW,B.f,i,i,new A.p(B.b8.j(0.12),i,i,A.o(999),i,i,B.m),i,i,i,i,B.hj,i,i,i),B.T,D.h4v,B.at,A.c(C.xM(new A.W(Date.now(),0,!1),!0),i,i,i,i,i,i,D.h01,i,i,i)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,D.bc_,i,i,i,i,B.PW,i,i,i)
q=A.o(16)
p=A.K(B.bo,B.r,1)
o=A.K(B.b8.j(0.28),B.r,1)
n=A.hxh(h.d)
o=A.q(B.z,C.b2M(A.h13(h.e,n),30),B.f,i,i,new A.p(B.mv,i,o,i,i,i,B.a6),i,56,i,i,i,i,i,56)
n=A.c(v,i,i,i,i,i,i,D.fVT,B.K,i,i)
m=A.o(14)
l=A.K(B.bo,B.r,1)
q=A.q(i,A.w(A.a([o,B.N,n,B.bs,D.h4O,B.af,A.q(i,A.w(A.a([D.hlr,B.bs,A.c(A.BU(h.c),i,i,i,i,i,i,D.fQj,i,i,i)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.c,i,l,m,i,i,B.m),i,i,i,i,B.fd,i,i,1/0)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.aT,i,p,q,i,i,B.m),i,i,i,i,B.a2B,i,i,i)
p=A.o(16)
m=A.K(B.bo,B.r,1)
l=j.aWt("Original due",C.xM(h.r,!1))
n=j.aWt("Current due",C.xM(h.f,!1))
o=w.j(0.1)
k=A.o(12)
p=A.a([q,B.T,A.q(i,A.w(A.a([l,B.N,n,B.T,A.q(i,A.c(h.gaQp(),i,i,i,i,i,i,A.l(i,i,w,i,i,i,i,i,i,i,i,12.5,i,i,B.u,i,i,!0,i,0.4,i,i,i,i,i,i),B.K,i,i),B.f,i,i,new A.p(o,i,i,k,i,i,B.m),i,i,i,i,B.xe,i,i,1/0),B.T,j.cql(),B.N,j.ccp(g,f)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.c,i,m,p,i,i,B.m),i,i,i,i,B.bg,i,i,i)],s)
q=B.a.i(h.y)
if(q.length!==0){o=A.o(14)
n=A.K(B.bo,B.r,1)
B.d.u(p,A.a([B.T,A.q(i,A.w(A.a([D.h5P,B.at,A.c(q,i,i,i,i,i,i,D.fV1,i,i,i)],s),B.B,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.aT,i,n,o,i,i,B.m),i,i,i,i,B.bg,i,i,1/0)],s))}if(h.gaKT()){q=A.o(14)
o=A.K(B.cG,B.r,1.6)
B.d.u(p,A.a([B.T,A.q(i,A.w(A.a([D.hmM,B.N,A.bv(A.o(12),A.ej(new A.a4(1/0,88,A.b5(i,i,i,new A.Yk(h.ax,B.a_,D.fDK,!0,3.5,i),B.az),i),B.c,!0),B.ap)],s),B.B,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.c,i,o,q,i,i,B.m),i,i,i,i,B.Dl,i,i,i)],s))}p.push(B.aA)
p.push(D.hes)
return A.q(i,A.w(A.a([r,new A.C(B.a2D,A.w(p,B.al,i,B.e,B.i,0,B.p),i)],s),B.al,i,B.e,B.P,0,B.p),B.ap,i,i,new A.p(B.c,i,t,u,i,i,B.m),i,i,i,i,i,i,i,1/0)},
aWt(d,e){var w=null
return A.A(A.a([A.E(A.c(d,w,w,w,w,w,w,D.ae8,w,w,w),1),A.c(e,w,w,w,w,w,w,D.fRp,w,w,w)],x.p),B.l,w,B.e,B.i,0,w,w)},
cql(){var w,v,u="Date paid",t=this.c
if(t.x==null)return this.acH(B.ef,u,"Not paid yet")
w=t.AD(null).length
v=w===0?B.b8:B.bF
return this.acH(v,u,C.xM(t.x,!0))},
ccp(d,e){var w,v,u=null,t="Missed days"
if(this.c.x!=null&&e)return this.acH(B.b8,t,"None \u2014 paid on time")
w=d.length
if(w===0)return this.acH(B.b8,t,"None yet")
w=A.c("Missed days ("+w+")",u,u,u,u,u,u,D.ae8,u,u,u)
v=A.T(d).k("O<1,hm>")
v=A.B(new A.O(d,new C.ccA(),v),v.k("aj.E"))
return A.w(A.a([w,B.aj,A.bV(B.bE,v,B.bp,u,6,6)],x.p),B.B,u,B.e,B.i,0,B.p)},
acH(d,e,f){var w=null
return A.A(A.a([A.E(A.c(e,w,w,w,w,w,w,D.ae8,w,w,w),1),new A.cZ(1,B.c6,A.c(f,w,w,w,w,w,w,A.l(w,w,d,w,w,w,w,w,w,w,w,12.5,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.dL,w,w),w)],x.p),B.B,w,B.e,B.i,0,w,w)}}
C.bgj.prototype={
a6(d,e){new A.Yk(this.b,B.a_,e,!0,3.5,null).a6(d,e)},
aE(d){return d.b!==this.b}}
C.arZ.prototype={
R(){return new C.aH3(A.a([],x.bp))},
ge8(){return this.c}}
C.aH3.prototype={
Y(){this.a5()
this.KC()},
KC(){var w=0,v=A.j(x.H),u,t=this,s
var $async$KC=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a4K(t.a.c),$async$KC)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dYg(t,s))
case 1:return A.h(u,v)}})
return A.i($async$KC,v)},
aYv(d,e){var w,v=null,u=this.a.d.a,t=u?B.a_:B.aT,s=A.l(v,v,u?B.bu:B.bl,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),r=A.o(10)
u=(this.a.d.a?B.bu:B.bl).j(0.22)
w=A.o(10)
return A.bB(v,new A.b6(4,r,new A.ax(u,1,B.r,-1)),v,B.bg,v,v,v,v,!0,new A.b6(4,w,new A.ax((this.a.d.a?B.bu:B.bl).j(0.22),1,B.r,-1)),v,v,v,v,v,t,!0,v,v,v,v,new A.b6(4,A.o(10),D.b9G),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,s,d,!0,!0,!1,v,v,v,v,v,e,v,v,v,v,v,v,v,v)},
aYu(d){return this.aYv(d,null)},
RE(d){return this.cu9(d)},
cu9(d){var w=0,v=A.j(x.T),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$RE=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=d?B.Jb:B.f5
w=7
return A.b(new A.ih().DR(72,900,900,n),$async$RE)
case 7:q=f
if(q==null){u=null
w=1
break}w=8
return A.b(q.fG(),$async$RE)
case 8:p=f
n=B.cS.gcp().aN(p)
u="data:image/jpeg;base64,"+n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.ad(l)
n=r.c
if(n!=null)n.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c("Could not pick photo: "+A.v(o),null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$RE,v)},
b6Z(d,e,f,g,h,i){var w,v,u,t,s=this,r=null,q=s.a.d.a,p=q?B.a_:B.aT,o=A.o(10),n=A.K((q?B.bu:B.bl).j(0.18),B.r,1)
if(d)q=B.cZ
else q=s.a.d.a?B.bu:B.bl
q=A.V(e,q,r,r,r,18)
w=A.c(i,r,r,r,r,r,r,A.l(r,r,s.a.d.a?B.aT:B.ay,r,r,r,r,r,r,r,r,12.5,r,r,B.O,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
v=d?"Added \xb7 optional":h
if(d)u=B.cZ
else u=s.a.d.a?B.bu:B.bl
t=x.p
u=A.E(A.w(A.a([w,A.c(v,r,r,r,r,r,r,A.l(r,r,u,r,r,r,r,r,r,r,r,10.5,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t),B.B,r,B.e,B.i,0,B.p),1)
v=A.fu(r,r,r,r,r,r,r,r,r,r,r,B.cZ,r,r,r,r,r,r,r,r,r,r,r,r,r,B.cp)
q=A.a([q,B.aa,u,A.bG(!1,A.c(d?"Change":"Add",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,f,r,v)],t)
if(d)q.push(A.aI(r,r,r,r,A.V(B.cE,s.a.d.a?B.bu:B.bl,r,r,r,18),r,r,r,g,r,r,r,r,r,B.cp))
return A.q(r,A.A(q,B.l,r,B.e,B.i,0,r,r),B.f,r,r,new A.p(p,r,n,o,r,r,B.m),r,r,r,B.jF,D.bHS,r,r,r)},
EM(d){return this.bI2(d)},
bI1(){return this.EM(null)},
bI2(a5){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$EM=A.e(function(a6,a7){if(a6===1)return A.f(a7,v)
for(;;)switch(w){case 0:a2={}
a3=a5==null
a4=a3?null:a5.b
if(a4==null)a4=""
s=$.ay()
r=new A.au(new A.bd(a4,B.bb,B.aP),s)
if(a3)a4=""
else{a4=a5.c
q=B.h.ba(a4)
p=a5.c
a4=a4===q?B.n.v(B.h.L(p)):B.h.a2(p,2)}o=new A.au(new A.bd(a4,B.bb,B.aP),s)
a4=a3?null:a5.y
if(a4==null)a4=""
n=new A.au(new A.bd(a4,B.bb,B.aP),s)
if(a3){a4=new A.W(Date.now(),0,!1).bN(6048e8)
m=A.c3(a4.gcl(),a4.gcg(),a4.gcD(),0,0,0,0,0)}else{a4=a5.f
m=A.c3(a4.gcl(),a4.gcg(),a4.gcD(),0,0,0,0,0)}a2.a=m
l=a3?null:a5.as
a2.b=l==null?"":l
k=a3?null:a5.at
a2.c=k==null?"":k
a4=a3?null:a5.ax
if(a4==null)a4=[]
j=A.bt(a4,!0,x.cT)
i=a3?null:A.hxh(a5.d)
a2.d=i
h=a3?null:B.a.i(a5.e)
if(h==null)h=""
a2.e=h
if(h.length===0&&i!=null)a2.e=i===B.xZ?"\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1":"\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"
a4=t.c
a4.toString
w=3
return A.b(A.hV(B.v.j(0.55),!0,"Dismiss",a4,new C.dY_(),new C.dY0(a2,t,a5,r,new C.dY1(a2,t),o,n,j),B.eM,!0,x.y),$async$EM)
case 3:g=a7
f=B.a.i(r.a.a)
e=A.cA(B.a.i(o.a.a))
if(e==null)e=0
d=B.a.i(n.a.a)
r.W$=s
r.V$=0
o.W$=s
o.V$=0
n.W$=s
n.V$=0
if(g!==!0||t.c==null){w=1
break}if(f.length===0||e<=0){t.c.M(x.q).f.T(D.fKk)
w=1
break}a0=a2.d
if(a0==null){t.c.M(x.q).f.T(D.fIZ)
w=1
break}a1=A.h13(a2.e,a0)
w=a3?4:6
break
case 4:a3=t.a.c
a4=Date.now()
s=a2.a
q=a2.b
a2=a2.c
p=a0===B.xZ?"male":"female"
w=7
return A.b(A.akP(a3,A.hFU(0,e,a1,null,"",s,p,"iou_"+1000*a4,q,d,null,null,f,a2,j)),$async$EM)
case 7:w=5
break
case 6:a5.b=f
a5.c=e
a5.y=d
a5.as=a2.b
a5.at=a2.c
a5.d=a0===B.xZ?"male":"female"
a5.e=a1
a3=a5.ax
B.d.a7(a3)
B.d.u(a3,j)
a3=a2.a
a3=A.c3(a3.gcl(),a3.gcg(),a3.gcD(),0,0,0,0,0)
a4=a5.f
if(!a3.B(0,A.c3(a4.gcl(),a4.gcg(),a4.gcD(),0,0,0,0,0)))a5.cYP(a2.a)
w=8
return A.b(A.akP(t.a.c,a5),$async$EM)
case 8:case 5:w=9
return A.b(t.KC(),$async$EM)
case 9:case 1:return A.h(u,v)}})
return A.i($async$EM,v)},
aZa(d,e,f,g){var w,v,u,t,s,r,q,p=null
if(g)w=B.cZ.j(0.14)
else w=this.a.d.a?B.a_:B.aT
v=A.o(12)
u=A.o(12)
t=A.o(12)
if(g)s=B.cZ
else s=(this.a.d.a?B.bu:B.bl).j(0.2)
s=A.K(s,B.r,g?1.5:1)
r=C.b2M(d,18)
if(g)q=B.cZ
else q=this.a.d.a?B.aT:B.ay
return A.aE(!1,B.a3,!0,v,A.aN(!1,u,!0,A.q(p,A.A(A.a([r,B.b5,A.c(e,p,p,p,p,p,p,A.l(p,p,q,p,p,p,p,p,p,p,p,13,p,p,B.C,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.l,p,B.ba,B.i,0,p,p),B.f,p,p,new A.p(p,p,s,t,p,p,B.m),p,p,p,p,B.bS,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,f,p,p,p,p,p,p,p),B.f,w,0,p,p,p,p,p,B.ai)},
Us(d){return this.cMy(d)},
cMy(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Us=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d.x!=null?3:5
break
case 3:d.x=null
w=4
break
case 5:s=t.c
s.toString
w=6
return A.b(A.hV(B.v.j(0.55),!0,"Dismiss",s,new C.dYj(),new C.dYk(t,d),B.hh,!0,x.y),$async$Us)
case 6:if(f!==!0){w=1
break}s=Date.now()
d.x=new A.W(s,0,!1)
case 4:w=7
return A.b(A.akP(t.a.c,d),$async$Us)
case 7:w=8
return A.b(t.KC(),$async$Us)
case 8:case 1:return A.h(u,v)}})
return A.i($async$Us,v)},
RD(d,e){return this.bTi(0,e)},
bTi(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$RD=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.lJ(s,"Cancel","Delete",e.b+" \xb7 "+A.BU(e.c)+" will be removed from this device.","Delete this debt?"),$async$RD)
case 3:if(!g){w=1
break}w=4
return A.b(C.fUR(t.a.c,e.a),$async$RD)
case 4:w=5
return A.b(t.KC(),$async$RD)
case 5:case 1:return A.h(u,v)}})
return A.i($async$RD,v)},
aiR(d){return this.cnC(d)},
cnC(d){var w=0,v=A.j(x.H),u=this,t
var $async$aiR=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.bW(B.L,null,new C.dYd(u,d),t,!0,!0,!1,null,!1,!1,x.H),$async$aiR)
case 2:return A.h(null,v)}})
return A.i($async$aiR,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.eMz
w=J.dM(m.d,new C.dYl())
v=A.B(w,w.$ti.k("L.E"))
w=J.dM(m.d,new C.dYm())
u=A.B(w,w.$ti.k("L.E"))
t=B.d.cI(v,0,new C.dYn())
w=A.o(18)
s=m.a.d.a
r=s?D.cJk:D.aGn
q=A.K(s?B.cZ.j(0.35):B.cZ.j(0.18),B.r,1)
s=A.q(l,D.c9u,B.f,l,l,new A.p(B.cZ.j(m.a.d.a?0.28:0.14),l,l,A.o(12),l,l,B.m),l,38,l,l,l,l,l,38)
p=x.p
s=A.A(A.a([s,B.ar,A.E(A.c("Cashier",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.aT:B.ay,l,l,l,l,l,l,l,l,18,l,l,B.u,l,l,!0,l,-0.2,l,l,l,l,l,l),l,l,l),1),A.aE(!1,B.a3,!0,A.o(12),A.aN(!1,A.o(12),!0,D.eLR,l,!0,l,l,l,l,l,l,l,l,l,l,l,new C.dYo(m),l,l,l,l,l,l,l),B.f,B.cZ,0,l,l,l,l,l,B.ai)],p),B.l,l,B.e,B.i,0,l,l)
o=A.E(m.cIv("Open",""+v.length),1)
n=v.length===0?"$0.00":A.BU(t)
r=A.a([A.q(l,A.w(A.a([s,B.af,A.A(A.a([o,B.aa,A.E(m.bdg(v.length!==0,"Owed",n),1)],p),B.l,l,B.e,B.i,0,l,l)],p),B.B,l,B.e,B.i,0,B.p),B.f,l,l,new A.p(l,l,q,w,l,new A.a7(B.ax,B.aD,B.w,r,l,l),B.m),l,l,l,l,B.aoQ,l,l,l),B.aA],p)
if(J.ch(m.d)){w=m.a.d.a
s=w?B.ep:B.c
q=A.o(18)
o=A.K((w?B.bu:B.bl).j(0.12),B.r,1)
n=A.q(l,D.c3Z,B.f,l,l,new A.p(B.cZ.j(0.12),l,l,A.o(16),l,l,B.m),l,52,l,l,l,l,l,52)
w=A.c("Nobody owes you yet",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.aT:B.ay,l,l,l,l,l,l,l,l,15,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)
r.push(A.q(l,A.w(A.a([n,B.af,w,B.at,A.c("Add a name, amount, and pay-by date.",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.bu:B.bl,l,l,l,l,l,l,l,l,12.5,l,l,l,l,1.35,!0,l,l,l,l,l,l,l,l),B.K,l,l)],p),B.l,l,B.e,B.i,0,B.p),B.f,l,l,new A.p(s,l,o,q,l,l,B.m),l,l,l,l,D.bKD,l,l,1/0))}else{w=m.gctm()
s=A.B(new A.O(v,w,A.T(v).k("O<1,x>")),x.l)
if(u.length!==0){q=A.a([B.aj,new A.C(D.bMh,A.c("Paid",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.bu:B.bl,l,l,l,l,l,l,l,l,12,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l)],p)
B.d.u(q,new A.O(u,w,A.T(u).k("O<1,x>")))
B.d.u(s,q)}B.d.u(r,s)}return A.w(r,B.al,l,B.e,B.i,0,B.p)},
bdg(d,e,f){var w,v=this,u=null,t=v.a.d.a?B.v.j(0.22):B.c.j(0.85),s=A.o(14),r=A.K((v.a.d.a?B.bu:B.bl).j(0.12),B.r,1),q=A.c(e,u,u,u,u,u,u,A.l(u,u,v.a.d.a?B.bu:B.bl,u,u,u,u,u,u,u,u,11,u,u,B.O,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
if(d)w=B.cZ
else w=v.a.d.a?B.aT:B.ay
return A.q(u,A.w(A.a([q,B.bs,A.c(f,u,1,B.a2,u,u,u,A.l(u,u,w,u,u,u,u,u,u,u,u,16,u,u,B.u,u,u,!0,u,-0.2,u,u,u,u,u,u),u,u,u)],x.p),B.B,u,B.e,B.i,0,B.p),B.f,u,u,new A.p(t,u,r,s,u,u,B.m),u,u,u,u,B.en,u,u,u)},
cIv(d,e){return this.bdg(!1,d,e)},
ctn(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.AD(j).length,h=d.bmQ()
if(d.x!=null){w=d.AD(j).length
v=w===0?B.cZ:B.bF}else if(d.gWc())v=B.bF
else{if(h)w=B.cZ
else w=k.a.d.a?B.bu:B.bl
v=w}if(d.x!=null){w=d.AD(j).length
u=d.x
if(w===0){u.toString
t="Paid on time \xb7 "+C.xM(u,!1)}else{u.toString
t="Paid "+C.xM(u,!1)+" \xb7 "+i+" missed"}}else if(h)t="Pays tomorrow"
else{w=d.f
t=i>0?"Due "+C.xM(w,!1)+" \xb7 "+i+" missed":"Due "+C.xM(w,!1)}w=k.a.d.a?B.ep:B.c
u=A.o(18)
if(d.gWc()&&d.x==null)s=B.bF.j(0.35)
else s=(k.a.d.a?B.bu:B.bl).j(0.12)
s=A.K(s,B.r,1)
r=k.a.d.a?j:A.a([new A.ac(0,B.G,B.v.j(0.04),B.cO,12)],x.V)
q=A.o(18)
p=k.a.d.a?B.bt:B.mv
o=A.K(d.gWc()&&d.x==null?B.bF.j(0.45):B.cZ.j(0.28),B.r,1.4)
n=d.x!=null?0.55:1
m=A.hxh(d.d)
o=A.q(B.z,A.d4(C.b2M(A.h13(d.e,m),24),n),B.f,j,j,new A.p(p,j,o,j,j,j,B.a6),j,46,j,j,j,j,j,46)
p=d.b
n=k.a.d.a?B.aT:B.ay
m=x.p
n=A.a([new A.cZ(1,B.c6,A.c(p,j,1,B.a2,j,j,j,A.l(j,j,n.j(d.x!=null?0.6:1),j,j,j,j,j,j,j,j,14.5,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j)],m)
if(B.a.i(d.as).length!==0||B.a.i(d.at).length!==0||d.gaKT())B.d.u(n,A.a([B.dU,A.V(B.QO,B.cZ.j(0.8),j,j,j,14)],m))
p=A.E(A.w(A.a([A.A(n,B.l,j,B.e,B.i,0,j,j),B.cR,A.c(t,j,1,B.a2,j,j,j,A.l(j,j,v,j,j,j,j,j,j,j,j,11.5,j,j,B.O,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],m),B.B,j,B.e,B.i,0,B.p),1)
n=A.BU(d.c)
l=k.a.d.a?B.aT:B.ay
n=A.c(n,j,j,j,j,j,j,A.l(j,j,l.j(d.x!=null?0.55:1),j,j,j,j,j,j,j,j,14,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
return A.q(j,A.aE(!1,B.a3,!0,j,A.aN(!1,q,!0,new A.C(Ak.aoC,A.A(A.a([o,B.bd,p,B.aa,A.w(A.a([n,B.bs,A.V(B.eO,(k.a.d.a?B.bu:B.bl).j(0.5),j,j,j,18)],m),B.ds,j,B.e,B.i,0,B.p)],m),B.l,j,B.e,B.i,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dYf(k,d),j,j,j,j,j,j,j),B.f,B.L,0,j,j,j,j,j,B.ai),B.f,j,j,new A.p(w,j,s,u,r,j,B.m),j,j,j,B.d2,j,j,j,j)}}
C.vg.prototype={}
C.anX.prototype={
C(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.c,a2=a1.y,a3=d.d
if(a2)a3=a3.toUpperCase()
w=a1.w
v=w===B.aU
u=v?B.B:B.l
t=a1.as
s=A.o(t?12:22)
r=a1.e
q=r.j(t?0.6:0.85)
q=A.K(q,B.r,t?1.2:1.6)
p=A.a([new A.ac(0,B.G,B.v.j(0.45),B.cC,16)],x.V)
o=x.p
n=A.a([],o)
m=B.v.j(t?0.07:0.3)
l=A.K(r.j(0.6),B.r,1)
n.push(A.aA(a0,A.q(a0,A.V(B.cE,t?a1.f:B.c,a0,a0,a0,17),B.f,a0,a0,new A.p(m,a0,l,a0,a0,a0,B.a6),a0,30,a0,a0,a0,a0,a0,30),B.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,d.f,a0,a0,a0,a0,a0,a0,!1,B.a4))
m=v?B.a5:B.z
l=A.a([],o)
k=a1.r
j=k.length!==0
if(j&&!v)l.push(new A.C(B.i5,A.c(k,a0,a0,a0,a0,a0,a0,A.l(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
i=a1.f
h=a1.x
g=h?"Georgia":a0
f=a2?16:19
a2=a2?2.2:0.5
l.push(A.c(a3,a0,1,a0,a0,!1,a0,A.l(a0,a0,i,a0,a0,a0,a0,a0,g,a0,a0,f,a0,a0,B.u,a0,a0,!0,a0,a2,a0,a0,a0,t?a0:D.aCs,a0,a0),a0,a0,a0))
if(j&&!v)l.push(new A.C(B.DA,A.c(k,a0,a0,a0,a0,a0,a0,A.l(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
a2=A.a([new A.da(B.dn,m,B.f,A.A(l,B.l,a0,B.e,B.P,0,a0,a0),a0)],o)
v=d.e
m=B.a.i(v)
if(m.length!==0){m=i.j(0.65)
a2.push(new A.C(B.aom,A.c(v,a0,1,B.a2,a0,a0,a0,A.l(a0,a0,m,a0,a0,a0,a0,a0,a0,a0,a0,10,h?B.cN:B.bm,a0,a0,a0,a0,!0,a0,0.8,a0,a0,a0,a0,a0,a0),w,a0,a0),a0))}n.push(A.E(new A.C(B.fF,A.w(a2,u,a0,B.e,B.P,0,B.p),a0),1))
n.push(D.fEx)
a2=A.a([A.A(n,B.l,a0,B.e,B.i,0,a0,a0)],o)
w=d.r
if(w!=null)B.d.u(a2,A.a([new A.C(B.vk,A.q(a0,a0,B.f,a0,a0,new A.p(a0,a0,a0,a0,a0,new A.a7(B.a5,B.a9,B.w,A.a([B.L,r.j(0.75),B.L],x.O),a0,a0),B.m),a0,1,a0,a0,a0,a0,a0,a0),a0),w],o))
e=new A.C(B.lG,A.w(a2,B.l,a0,B.e,B.P,0,B.p),a0)
if(a1.z){a2=A.o(t?9:19)
e=A.q(a0,e,B.f,a0,a0,new A.p(a0,a0,A.K(r.j(0.45),B.r,1),a2,a0,a0,B.m),a0,a0,a0,B.hP,a0,a0,a0,a0)}return A.q(a0,e,B.f,a0,a0,new A.p(a0,a0,q,s,p,new A.a7(B.ax,B.aD,B.w,a1.d,a0,a0),B.m),a0,a0,a0,D.bIn,a0,a0,a0,a0)}}
C.aZs.prototype={
C(d){var w,v,u,t,s,r,q=null,p=this.c,o=this.e,n=A.q(q,q,B.f,o.j(0.28),q,q,q,1,q,q,q,q,q,q),m=x.p,l=A.a([],m),k=p.r,j=k.length!==0
if(j)l.push(A.c(k,q,q,q,q,q,q,A.l(q,q,o.j(0.55),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
w=p.y
v=this.d
if(w)v=v.toUpperCase()
u=p.w===B.aU?B.aU:B.K
t=o.j(0.6)
s=p.x?"Georgia":q
r=w?1.6:0.6
l.push(A.E(A.c(v,q,1,B.a2,q,q,q,A.l(q,q,t,q,q,q,q,q,s,q,q,10.5,w?B.bm:B.cN,q,B.O,q,q,!0,q,r,q,q,q,q,q,q),u,q,q),1))
if(j)l.push(A.c(k,q,q,q,q,q,q,A.l(q,q,o.j(0.55),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
o=A.a([A.A(l,B.l,q,B.e,B.i,0,q,q),B.cR,n],m)
if(p.z)o.push(new A.C(B.rm,n,q))
return new A.C(B.d2,A.w(o,B.l,q,B.e,B.P,0,B.p),q)}}
C.V4.prototype={
R(){return new C.bk_()}}
C.bk_.prototype={
gc6T(){var w=this.d
return w===$?this.d=this.a.c:w},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.aH(d,n,x.w).w,l=x.p,k=A.a([D.eMu,D.eMA],l)
for(w=0;w<8;++w){v=D.a6Z[w]
u=o.d
if(u===$){u=o.d=o.a.c
t=u}else t=u
s=v.a
r=u===s?B.J_:B.Ao
q=t===s
r=A.V(r,q?B.eQ:B.bX,n,n,n,17)
q=q?B.c:B.ab
r=A.a([r,B.b5,A.c(v.b,n,n,n,n,n,n,new A.H(!0,q,n,n,n,n,13.5,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.aa,new A.bu(1,B.b9,A.c(v.c,n,1,B.a2,n,n,n,B.wq,n,n,n),n)],l)
u=o.d
if((u===$?o.d=o.a.c:u)===s){s=new A.aO(24,24)
p=new A.ax(B.eQ,2,B.r,-1)
s=new A.p(n,n,new A.bE(p,p,p,p),new A.bc(s,s,s,s),n,n,B.m)}else s=n
q=o.a
k.push(A.aA(n,new A.C(B.f4,A.w(A.a([new A.C(B.mD,new A.c_(B.aJ,B.e,B.i,B.l,n,B.p,n,0,r,n),n),A.q(n,new A.dj(!0,new C.anX(v,q.d,q.e,new C.dmH(),n,n),n),B.f,n,n,s,n,n,n,n,n,n,n,n)],l),B.B,n,B.e,B.i,0,B.p),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dmI(o,v),n,n,n,n,n,n,!1,B.a4))}k.push(new A.C(D.bIL,A.bI(D.hsw,n,new C.dmJ(o,d),A.bp(B.b4,n,n,n,n,B.pw,n,n,new A.ba(A.o(16),B.a1),n,n,n)),n))
return A.bl(!0,new A.cO(new A.aZ(0,1/0,0,m.a.b*0.9),A.ck(k,n,n,D.bNa,n,n,B.ah,!0),n),!0,!1,B.ag,!0,!0)}}
C.nT.prototype={
ak(){var w=this
return A.J(["id",w.a,"title",w.b,"body",w.c,"updatedAt",w.d.aa().af()],x.N,x.z)},
bjq(d,e,f){return new C.nT(this.a,e,d,f)}}
C.J5.prototype={
xL(d,e,f,g,h,i,j,k,a0,a1,a2,a3){var w=this,v=k==null?w.a:k,u=a2==null?w.b:a2,t=a0==null?w.c:a0,s=e==null?w.d:e,r=f==null?w.e:f,q=a3==null?w.f:a3,p=i==null?w.r:i,o=g==null?w.w:g,n=a1==null?w.x:a1,m=d==null?w.y:d,l=j==null?w.z:j
return new C.J5(v,u,t,s,r,q,p,o,n,m,l,h==null?w.Q:h)},
aJ1(d){var w=null
return this.xL(w,w,w,w,w,d,w,w,w,w,w,w)},
cUn(d){var w=null
return this.xL(w,w,w,w,d,w,w,w,w,w,w,w)},
bjo(d,e,f){var w=null
return this.xL(d,w,w,w,w,w,w,w,e,w,f,w)},
cV1(d){var w=null
return this.xL(w,w,w,w,w,w,d,w,w,w,w,w)},
cVa(d){var w=null
return this.xL(w,w,w,w,w,w,w,w,w,d,w,w)},
cUl(d){var w=null
return this.xL(w,w,w,d,w,w,w,w,w,w,w,w)},
cVc(d){var w=null
return this.xL(w,w,w,w,w,w,w,w,w,w,w,d)},
cUi(d){var w=null
return this.xL(w,w,d,w,w,w,w,w,w,w,w,w)},
cUd(d){var w=null
return this.xL(w,d,w,w,w,w,w,w,w,w,w,w)},
Hl(d){var w=null
return this.xL(w,w,w,w,w,w,w,d,w,w,w,w)},
cVl(d,e,f,g,h,i,j,k,l,m,n){return this.xL(d,e,f,g,null,h,i,j,k,l,m,n)},
ak(){var w=this
return A.J(["style",w.a,"title",w.b,"subtitle",w.c,"emblem",w.d,"foil",w.e,"titleSize",w.f,"position",w.r,"frame",w.w,"texture",w.x,"author",w.y,"ribbon",w.z,"header",w.Q],x.N,x.z)},
cRQ(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="title",m="subtitle",l=new C.bVF(d),k=A.aJ(d.h(0,"emblem")),j=k==null?o:B.h.L(k),i=A.aJ(d.h(0,"titleSize"))
if(i==null)i=o
k=l.$2("style",f)
w=typeof d.h(0,n)=="string"&&B.a.i(A.cW(d.h(0,n))).length!==0?B.a.i(A.cW(d.h(0,n))):o
v=typeof d.h(0,m)=="string"?B.a.i(A.cW(d.h(0,m))):o
u=j!=null&&j>=0&&j<e?j:o
t=l.$2("foil",D.EY.geG(D.EY))
s=i==null?o:B.h.D(i,18,36)
r=l.$2("position",D.a8M)
q=l.$2("frame",D.a84)
l=l.$2("texture",D.a80)
p=typeof d.h(0,"author")=="string"?B.a.i(A.cW(d.h(0,"author"))):o
return this.cVl(p,u,t,q,r,A.qY(d.h(0,"ribbon"))?A.DW(d.h(0,"ribbon")):o,k,v,l,w,s)}}
C.a0U.prototype={
R(){return new C.aDY(A.a([],x.I),D.Qk)},
ge8(){return this.c}}
C.aDY.prototype={
Y(){var w,v=this
v.a5()
v.f=A.AL(0,1)
w=$.ay()
v.z=new A.au(B.aw,w)
v.Q=new A.au(B.aw,w)
v.lr()
w=v.a
C.bIf(w.c,w.d).bC(new C.dnn(v),x.fL)},
t(){var w,v=this,u=v.f
u===$&&A.d()
u.t()
u=v.z
u===$&&A.d()
w=$.ay()
u.W$=w
u.V$=0
u=v.Q
u===$&&A.d()
u.W$=w
u.V$=0
v.a4()},
lr(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$lr=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.Mw(s.c,s.d),$async$lr)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.dnb(t,r))
t.aAn()
case 1:return A.h(u,v)}})
return A.i($async$lr,v)},
gawW(){var w,v=this
if(!J.ch(v.d)){w=v.r
w=w<0||w>=J.ab(v.d)}else w=!0
return w?null:J.t(v.d,v.r)},
aAn(){var w,v,u=this.gawW(),t=this.z
t===$&&A.d()
w=u==null
v=w?null:u.b
t.sb1(0,v==null?"":v)
t=this.Q
t===$&&A.d()
w=w?null:u.c
t.sb1(0,w==null?"":w)},
clV(d){this.l(new C.dn8(this,d))
this.aAn()},
Pr(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Pr=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=new C.nT(B.n.v(1000*Date.now()),"Untitled page","",new A.W(Date.now(),0,!1))
r=t.a
w=3
return A.b(C.aVz(r.c,r.d,s),$async$Pr)
case 3:w=4
return A.b(t.lr(),$async$Pr)
case 4:if(t.c==null||J.ch(t.d)){w=1
break}q=J.nO(t.d,new C.dmK(s))
p=q>=0?q:J.ab(t.d)-1
t.l(new C.dmL(t,p))
t.aAn()
r=t.f
r===$&&A.d()
w=r.f.length!==0?5:6
break
case 5:w=7
return A.b(r.CO(p+1,B.cn,B.ld),$async$Pr)
case 7:case 6:case 1:return A.h(u,v)}})
return A.i($async$Pr,v)},
Cp(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Cp=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=t.z
s===$&&A.d()
r=B.a.i(s.a.a)
s=t.Q
s===$&&A.d()
q=B.a.i(s.a.a)
if(r.length===0){w=1
break}s=t.gawW()
s=s==null?null:s.a
if(s==null)s=B.n.v(1000*Date.now())
p=Date.now()
o=t.a
w=3
return A.b(C.aVz(o.c,o.d,new C.nT(s,r,q,new A.W(p,0,!1))),$async$Cp)
case 3:w=4
return A.b(t.lr(),$async$Cp)
case 4:if(t.c==null){w=1
break}t.l(new C.dnc(t))
case 1:return A.h(u,v)}})
return A.i($async$Cp,v)},
Q8(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Q8=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.gawW()
if(!t.a.f||r==null){w=1
break}s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dmT(r),s,null,!0,!0,x.y),$async$Q8)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.a
w=4
return A.b(C.bHZ(s.c,s.d,r.a),$async$Q8)
case 4:t.l(new C.dmU(t))
w=5
return A.b(t.lr(),$async$Q8)
case 5:if(t.c!=null){s=t.f
s===$&&A.d()
s=s.f.length!==0}else s=!1
if(s){s=t.f
s===$&&A.d()
s.Wf(B.n.D(t.r+1,0,J.ab(t.d)))}case 1:return A.h(u,v)}})
return A.i($async$Q8,v)},
zY(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$zY=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$zY)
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
return A.b(C.T4(s,r.r,o,p,q),$async$zY)
case 8:if(e&&t.c!=null){s=t.c
s.toString
A.a6(s,!1).N(!0)}w=1
break
case 7:s=t.c
s.toString
r=t.a
w=9
return A.b(C.hYs(s,r.x,r.r),$async$zY)
case 9:n=e
if(n==null||t.c==null){w=1
break}m=1000*Date.now()
s=t.a
w=10
return A.b(C.Mw(s.c,s.d),$async$zY)
case 10:l=e
for(s=n.d,r=J.cK(l),k=0;k<s.length;++k){j=s[k]
q=B.a.i(j.a)
if(q.length===0)q="Page "+(k+1)
r.K(l,new C.nT(""+(m+k),q,B.a.i(j.b),new A.W(Date.now(),0,!1)))}r=t.a
w=11
return A.b(C.C0(r.c,r.d,l),$async$zY)
case 11:w=12
return A.b(t.lr(),$async$zY)
case 12:r=t.c
if(r==null){w=1
break}r.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c("The AI wrote your book: "+s.length+" pages.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$zY,v)},
a3D(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a3D=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$a3D)
case 5:case 4:if(t.c==null){w=1
break}s=t.gzW(0)
r=B.a.i(t.y.c)
if(r.length===0)r="Family Book"
q=B.d.du(D.AO,new C.dn9(t),new C.dna())
p=A.a([],x.fD)
o=t.a.w
if(B.a.i(o).length!==0)p.push(new H.ni("Our Family",o,"",""))
for(o=J.aL(t.d);o.A();){n=o.gO(o)
p.push(new H.ni(n.b,n.c,"",""))}o=t.c
o.toString
w=6
return A.b(H.hzg(o,new H.td(s,r,"",p,new H.vy(q.d,null,null,null,null,"","","")),null),$async$a3D)
case 6:case 1:return A.h(u,v)}})
return A.i($async$a3D,v)},
PR(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$PR=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$PR)
case 5:case 4:s=t.c
if(s==null){w=1
break}w=6
return A.b(A.bW(D.aju,null,new C.dmP(t),s,!0,!0,!0,K.acd,!1,!1,x.N),$async$PR)
case 6:r=e
if(r==null||t.c==null){w=1
break}q=t.y.cUn(r)
t.l(new C.dmQ(t,q))
s=t.a
w=7
return A.b(C.TI(s.c,s.d,q),$async$PR)
case 7:case 1:return A.h(u,v)}})
return A.i($async$PR,v)},
ZB(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ZB=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(D.aju,null,new C.dmV(t),r,!0,!0,!0,K.acd,!1,!1,x.e),$async$ZB)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.dmW(t,s))
r=t.a
w=4
return A.b(C.TI(r.c,r.d,s),$async$ZB)
case 4:r=t.f
r===$&&A.d()
if(r.f.length!==0)r.CO(0,B.ed,B.mz)
case 1:return A.h(u,v)}})
return A.i($async$ZB,v)},
bZ1(d){var w=d.bS(),v=B.a.b0(B.n.v(w.gcg()),2,"0"),u=B.a.b0(B.n.v(w.gcD()),2,"0")
return""+w.gcl()+"-"+v+"-"+u},
gzW(d){var w=B.a.i(this.y.b)
if(!(w.length!==0)){w=B.a.i(this.a.r)
if(w.length===0)w="Our Family Book"}return w},
C(d){var w,v,u,t,s,r=this,q=null,p=r.c65()
if(r.e)w=D.ai7
else if(J.ch(r.d)){w=r.y
v=r.gzW(0)
u=r.a.f
t=A.c(u?"Your book is waiting for its first page":"No pages yet",q,q,q,q,q,q,D.fPD,q,q,q)
u=u?"Add pages and turn them like a real book: stories, memories and notes about your family.":"The tree owner has not written any pages on this device."
s=x.p
u=A.a([new A.a4(q,330,new A.C(X.aq4,new C.a05(w,v,0,q),q),q),B.bx,t,B.aj,A.c(u,q,q,q,q,q,q,A.l(q,q,D.l9.j(0.8),q,q,q,q,q,q,q,q,q,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s)
if(r.a.f){w=A.a([B.bx],s)
if(B.a.i(r.a.x).length!==0)w.push(A.aA(q,A.q(q,D.fyG,B.f,q,q,new A.p(q,q,q,A.o(18),A.a([new A.ac(0,B.G,B.e2.j(0.45),B.J,18)],x.V),E.xO,B.m),q,q,q,q,B.PZ,q,q,q),B.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,r.gcQS(),q,q,q,q,q,q,!1,B.a4))
w.push(B.T)
w.push(A.hB(D.c_U,D.hrY,r.gaS5(),q))
B.d.u(u,w)}w=A.at(A.cb(A.w(u,B.l,q,B.e,B.P,0,B.p),B.t,q,B.y,q,q,B.eA,q,q,B.ah),q,q,q)}else{w=r.r
w=w<0?"Tap the cover to open the book":"Page "+(w+1)+" of "+J.ab(r.d)
w=A.c(w,q,q,q,q,q,q,A.l(q,q,D.l9.j(0.8),q,q,q,q,q,q,q,q,12,q,q,B.O,q,q,!0,q,0.4,q,q,q,q,q,q),q,q,q)
v=r.f
v===$&&A.d()
u=r.w?B.ea:B.yS
u=A.w(A.a([new A.C(D.bJS,w,q),A.E(A.Kw(v,new C.dnl(r),J.ab(r.d)+1,q,r.gclU(),u,B.aJ),1),r.bL1()],x.p),B.l,q,B.e,B.i,0,B.p)
w=u}v=x.p
return A.c5(q,D.a0k,new A.am(B.a0,q,B.b7,B.t,A.a([D.aUa,A.bl(!0,A.w(A.a([p,A.E(w,1)],v),B.l,q,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0)],v),q),q,!1,!1,q,q)},
c65(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.f)w=B.a.i(f.x).length!==0||J.cM(h.d)
else w=!1
f=A.a([],x.fp)
if(w)f.push(new C.Lw(B.ec,"AI",h.gbIP(),!0))
if(h.a.f)f.push(new C.Lw(B.mc,"Cover",h.gbTS(),!1))
if(h.a.f)f.push(new C.Lw(B.xF,"Header",h.gbOI(),!1))
if(J.cM(h.d)||B.a.i(h.a.w).length!==0)f.push(new C.Lw(B.vJ,"Print",h.gcvv(),!1))
if(h.a.f&&J.cM(h.d)&&h.r>=0){v=h.w
u=v?B.h6:B.jo
t=v?"Save":"Edit"
f.push(new C.Lw(u,t,v?h.gcBV():new C.dn5(h),!1))}if(h.a.f)f.push(new C.Lw(B.ii,"Add page",h.gaS5(),!1))
v=C.hU_(h.y.Q)
u=h.gzW(0)
t=B.a.i(h.y.c)
if(t.length===0)t="Family Book"
s=J.ab(h.d)
r=J.ab(h.d)===1?"page":"pages"
q=x.p
p=A.a([],q)
for(o=f.length,n=x.O,m=0;m<f.length;f.length===o||(0,A.I)(f),++m){l=f[m]
if(l.d)k=D.dWo
else{k=new A.aO(10,10)
j=A.a([B.c.j(0.14),B.c.j(0.05)],n)
i=new A.ax(E.kJ.j(0.5),1,B.r,-1)
j=A.q(g,A.V(l.a,D.l9,g,g,g,17),B.f,g,g,new A.p(g,g,new A.bE(i,i,i,i),new A.bc(k,k,k,k),g,new A.a7(B.a5,B.a9,B.w,j,g,g),B.m),g,32,g,g,g,g,g,32)
k=j}j=D.l9.j(0.85)
p.push(new A.bu(1,B.b9,A.aA(B.c0,A.w(A.a([k,B.bs,A.c(l.b,g,1,g,g,g,g,new A.H(!0,j,g,g,g,g,9.5,B.C,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)],q),B.l,g,B.e,B.P,0,B.p),B.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l.c,g,g,g,g,g,g,!1,B.a4),g))}return new C.anX(v,u,t+" \xb7 "+s+" "+r,new C.dn6(h),A.A(p,B.l,g,B.e,B.i,0,g,g),g)},
Bi(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Bi=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$Bi)
case 5:case 4:if(t.c==null){w=1
break}s=A.a([],x.s)
for(r=J.aL(t.d);r.A();){q=r.gO(r)
s.push(q.b+" "+q.c)}p=H.a5_(B.d.aL(s," "))
s=t.c
s.toString
w=6
return A.b(A.cf(null,null,!0,null,new C.dmM(t,p),s,null,!0,!0,x.N),$async$Bi)
case 6:o=e
if(o==null||t.c==null){w=1
break}w=o==="write"?7:9
break
case 7:w=10
return A.b(t.zY(),$async$Bi)
case 10:w=8
break
case 9:w=o==="fix"?11:13
break
case 11:w=14
return A.b(t.Fl(),$async$Bi)
case 14:w=12
break
case 13:w=o==="polish"?15:17
break
case 15:w=18
return A.b(t.GZ("Swahili (Kiswahili)",!0),$async$Bi)
case 18:w=16
break
case 17:w=19
return A.b(t.cNd(o==="sw"?"Swahili (Kiswahili)":"English"),$async$Bi)
case 19:case 16:case 12:case 8:case 1:return A.h(u,v)}})
return A.i($async$Bi,v)},
a0E(d,e,f,g,h){var w=null,v=A.o(16),u=B.c.j(0.07),t=A.o(16),s=A.K(E.kJ.j(0.3),B.r,1),r=x.p
return new A.C(B.cA,A.aN(!1,v,!0,A.q(w,A.A(A.a([A.q(w,A.V(e,B.c,w,w,w,21),B.f,w,w,new A.p(w,w,w,w,w,E.xO,B.a6),w,42,w,w,w,w,w,42),B.bd,A.E(A.w(A.a([A.c(f,w,w,w,w,w,w,A2.M8,w,w,w),A.c(g,w,w,w,w,w,w,B.BK,w,w,w)],r),B.B,w,B.e,B.i,0,B.p),1)],r),B.l,w,B.e,B.i,0,w,w),B.f,w,w,new A.p(u,w,s,t,w,w,B.m),w,w,w,w,B.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dn7(d,h),w,w,w,w,w,w,w),w)},
Fl(){return this.bYu()},
bYu(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$Fl=A.e(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6={}
a7=r.c
a7.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dmZ(r),a7,null,!0,!0,x.ei),$async$Fl)
case 3:q=b0
if(q==null||r.c==null){w=1
break}g=A.B(r.d,x.B)
p=g
f=r.y
o=new A.eJ("Working on it\u2026",$.ay())
a6.a=!0
a7=r.c
a7.toString
A.cf(null,null,!1,null,new C.dn_(o),a7,null,!0,!0,x.H).fI(new C.dn0(a6))
n=null
m=null
t=5
a7=q.b
e=q.a
l=A.a([],x.L)
for(d=p,a0=d.length,a1=0;a1<d.length;d.length===a0||(0,A.I)(d),++a1){k=d[a1]
J.bU(l,new A.y(k.b,k.c))}d=r.r
a0=r.y.ak()
j=A.a([],x.s)
for(a1=0;a1<8;++a1){i=D.AO[a1]
J.bU(j,i.a)}w=8
return A.b(C.ajR(a0,a7,new C.dn1(o),d,l,e,j),$async$Fl)
case 8:m=b0
t=2
w=7
break
case 5:t=4
a8=s.pop()
h=A.ad(a8)
n=A.v(h)
w=7
break
case 4:w=2
break
case 7:l=r.c
if(l!=null&&a6.a)A.a6(l,!0).e3()
l=o
l.siz($.ay())
J.aW4(l,0)
l=r.c
if(l==null){w=1
break}if(m==null){l=l.M(x.q).f
j=n
l.T(A.b3(null,null,null,null,null,B.t,null,A.c(j==null?y.A:j,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}l=m.b
a3=l.gco(l)
w=a3?9:10
break
case 9:l=A.a([],x.I)
for(a4=0;a4<J.ab(p);++a4){if(m.b.am(0,a4)){j=J.t(p,a4)
a7=m.b.h(0,a4).a
a7=j.bjq(m.b.h(0,a4).b,a7,new A.W(Date.now(),0,!1))
j=a7}else j=J.t(p,a4)
l.push(j)}j=r.a
w=11
return A.b(C.C0(j.c,j.d,l),$async$Fl)
case 11:w=12
return A.b(r.lr(),$async$Fl)
case 12:case 10:w=m.c!=null&&m.c.a!==0?13:14
break
case 13:l=r.y
j=m.c
j.toString
a7=A.a([],x.s)
for(a1=0;a1<8;++a1)a7.push(D.AO[a1].a)
a5=l.cRQ(j,12,a7)
l=r.a
w=15
return A.b(C.TI(l.c,l.d,a5),$async$Fl)
case 15:if(r.c!=null)r.l(new C.dn2(r,a5))
l=r.f
l===$&&A.d()
if(l.f.length!==0&&q.a==="cover")l.CO(0,B.ed,B.mz)
a3=!0
case 14:l=r.c
if(l==null){w=1
break}l=l.M(x.q).f
j=A.c(m.a,null,null,null,null,null,null,null,null,null,null)
l.T(A.b3(a3?A.cFj("Undo",new C.dn3(r,p,f),null):null,null,null,null,null,B.t,null,j,null,B.er,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Fl,v)},
GZ(d,e){return this.cNe(d,e)},
cNd(d){return this.GZ(d,!1)},
cNe(a2,a3){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$GZ=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:f={}
e=A.B(r.d,x.B)
d=e
a0=new A.eJ("Starting\u2026",$.ay())
f.a=!0
k=r.c
k.toString
A.cf(null,null,!1,null,new C.dne(a0),k,null,!0,!0,x.H).fI(new C.dnf(f))
q=null
p=null
t=4
o=A.a([],x.L)
for(k=d,j=k.length,i=0;i<k.length;k.length===j||(0,A.I)(k),++i){n=k[i]
J.bU(o,new A.y(n.b,n.c))}m=o
w=a3?7:9
break
case 7:w=10
return A.b(H.a5g(m,new C.dng(a0)),$async$GZ)
case 10:w=8
break
case 9:w=11
return A.b(C.bJP(new C.dnh(a0),m,a2),$async$GZ)
case 11:case 8:p=a5
t=2
w=6
break
case 4:t=3
a1=s.pop()
l=A.ad(a1)
q=A.v(l)
w=6
break
case 3:w=2
break
case 6:o=r.c
if(o!=null&&f.a)A.a6(o,!0).e3()
o=a0
o.siz($.ay())
J.aW4(o,0)
o=r.c
if(o==null){w=1
break}if(p==null){o=o.M(x.q).f
k=q
o.T(A.b3(null,null,null,null,null,B.t,null,A.c(k==null?y.y:k,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}o=A.a([],x.I)
for(g=0;g<J.ab(d);++g){k=J.t(d,g)
j=J.t(p,g)
o.push(k.bjq(J.t(p,g).b,j.a,new A.W(Date.now(),0,!1)))}k=r.a
w=12
return A.b(C.C0(k.c,k.d,o),$async$GZ)
case 12:w=13
return A.b(r.lr(),$async$GZ)
case 13:o=r.c
if(o==null){w=1
break}o=o.M(x.q).f
if(a3)k="I rewrote your Swahili so it reads naturally."
else k="Your book is now in "+(B.a.X(a2,"Swahili")?"Swahili":"English")+"."
k=A.c(k,null,null,null,null,null,null,null,null,null,null)
o.T(A.b3(A.cFj("Undo",new C.dni(r,d),null),null,null,null,null,B.t,null,k,null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$GZ,v)},
bL1(){var w,v=this,u=null,t=v.r+1,s=t>0,r=s?new C.dmN(v):u
r=A.aI(u,u,u,u,A.V(D.bWm,s?D.l9:B.aS,u,u,u,30),u,u,u,r,u,u,u,u,"Previous page",u)
if(v.a.f&&J.cM(v.d)&&!v.w&&v.r>=0)s=A.hB(A.V(B.xr,B.HG,u,u,u,16),A.c("Delete page",u,u,u,u,u,u,A.l(u,u,B.HG,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),v.gbTs(),u)
else{s=v.w?"Writing\u2026 swiping is off while you edit":"Swipe to turn the page"
s=A.c(s,u,u,u,u,u,u,A.l(u,u,D.l9.j(0.65),u,u,u,u,u,u,u,u,11.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)}s=A.E(A.at(s,u,u,u),1)
w=t<J.ab(v.d)?new C.dmO(v):u
return A.bl(!0,new A.C(D.bJF,A.A(A.a([r,s,A.aI(u,u,u,u,A.V(B.eO,t<J.ab(v.d)?D.l9:B.aS,u,u,u,30),u,u,u,w,u,u,u,u,"Next page",u)],x.p),B.l,u,B.e,B.i,0,u,u),u),!0,!1,B.ag,!0,!1)}}
C.a0Y.prototype={
R(){return new C.bko(new A.au(B.aw,$.ay()))}}
C.bko.prototype={
ga4N(){var w,v=this.e
if(v===$){w=this.a
if(w.c)v="page"
else v=w.d?"book":"cover"
v=this.e=v}return v},
t(){var w=this.d
w.W$=$.ay()
w.V$=0
this.a4()},
gbX3(){switch(this.ga4N()){case"cover":var w=D.dhV
break
case"book":w=D.dcE
break
default:w=D.dMG
break}return w},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.o(26),n=E.kJ.j(0.5),m=x.p,l=A.A(A.a([D.dWp,B.ar,D.bPo,A.aI(p,p,p,p,B.lL,p,p,p,new C.dp9(d),p,p,p,p,p,p)],m),B.l,p,B.e,B.i,0,p,p),k=A.a([],m),j=q.a
if(j.c)k.push(A.iC(p,p,p,p,A.c("This page ("+j.e+")",p,p,p,p,p,p,p,p,p,p),p,new C.dpa(q),q.ga4N()==="page",p,p,p,p))
if(q.a.d)k.push(A.iC(p,p,p,p,D.hmj,p,new C.dpb(q),q.ga4N()==="book",p,p,p,p))
k.push(A.iC(p,p,p,p,D.h8I,p,new C.dpc(q),q.ga4N()==="cover",p,p,p,p))
k=A.bV(B.bE,k,B.bp,p,6,8)
j=B.c.j(0.07)
j=A.aP(p,B.M,!1,p,!0,B.t,p,A.aQ(),q.d,p,p,p,p,p,2,A.bB(p,new A.b6(4,A.o(16),B.a1),p,p,p,p,p,p,!0,p,p,p,p,p,p,j,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,B.jQ,"Say it in your own words\u2026",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,6,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ad,p,p,p,p,p,p,p,p,p,p,p,B.dr,!0,B.a8,p,B.an,p,p,p,p)
w=A.a([],m)
for(v=q.gbX3(),u=v.length,t=0;t<u;++t){s=v[t]
r=A.c(s,p,p,p,p,p,p,Af.M5,p,p,p)
w.push(A.lN(p,B.c.j(0.08),p,r,B.hK,new C.dpd(q,s),p,p,p,p))}return A.eG(p,E.CV,A.cb(A.w(A.a([l,B.T,D.hpL,B.aj,k,B.af,j,B.N,A.bV(B.bE,w,B.bp,p,6,6),B.aA,A.di(D.c_R,p,D.hqy,new C.dpe(q,d),A.bp(B.b4,p,p,p,p,B.pw,p,p,new A.ba(A.o(16),B.a1),p,p,p)),B.at,D.hkr],m),B.B,p,B.e,B.P,0,B.p),B.t,p,B.y,p,p,B.f8,p,p,B.ah),p,p,p,B.PX,p,B.db,p,new A.ba(o,new A.ax(n,1.4,B.r,-1)),p)}}
C.a0W.prototype={
R(){return new C.aE0(A.a([],x.gA))},
ge8(){return this.c}}
C.ahA.prototype={}
C.aE0.prototype={
Y(){this.a5()
this.lr()},
lr(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$lr=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
w=3
return A.b(C.T7(p.c,p.d),$async$lr)
case 3:o=e
n=A.a([],x.gA)
p=J.aL(o)
case 4:if(!p.A()){w=5
break}s=p.gO(p)
r=t.a
q=r.d
q=s==="main"?q:q+"~"+s
m=n
l=C
k=s
w=6
return A.b(C.bIf(r.c,q),$async$lr)
case 6:j=e
i=J
w=7
return A.b(C.Mw(t.a.c,q),$async$lr)
case 7:m.push(new l.ahA(k,j,i.ab(e)))
w=4
break
case 5:if(t.c==null){w=1
break}t.l(new C.dnC(t,n))
case 1:return A.h(u,v)}})
return A.i($async$lr,v)},
beA(d){var w=B.a.i(d.b.b)
if(!(w.length!==0)){w=B.a.i(this.a.f)
if(w.length===0)w="Our Family Book"}return w},
Su(d,e){return this.cnz(0,e)},
cnz(d,e){var w=0,v=A.j(x.H),u=this,t,s
var $async$Su=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.a6(s,!1).c7(A.e2(new C.dnB(u,e),!0,null,x.y)),$async$Su)
case 2:t=g
w=3
return A.b(u.lr(),$async$Su)
case 3:if(t===!0&&u.c!=null)u.c.M(x.q).f.T(D.aYg)
return A.h(null,v)}})
return A.i($async$Su,v)},
H0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$H0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.d.length>=6){t.c.M(x.q).f.T(D.aYb)
w=1
break}s=t.a
r=s.w
w=B.a.i(r).length===0?3:4
break
case 3:w=5
return A.b(C.aja(s.c,s.d),$async$H0)
case 5:q=e
w=6
return A.b(t.lr(),$async$H0)
case 6:w=q!=null&&t.c!=null?7:8
break
case 7:w=9
return A.b(t.Su(0,B.d.fb(t.d,new C.dnG(q))),$async$H0)
case 9:case 8:w=1
break
case 4:p=t.c
p.toString
o=s.c
n=s.d
w=10
return A.b(C.T4(p,s.f,r,n,o),$async$H0)
case 10:m=e
w=11
return A.b(t.lr(),$async$H0)
case 11:if(m&&t.c!=null)t.c.M(x.q).f.T(D.aYg)
case 1:return A.h(u,v)}})
return A.i($async$H0,v)},
RT(d,e){return this.czz(0,e)},
czz(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$RT=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dnF(t,e),s,null,!0,!0,x.y),$async$RT)
case 3:if(g!==!0){w=1
break}s=t.a
w=4
return A.b(C.a5s(s.c,s.d,e.a),$async$RT)
case 4:w=5
return A.b(t.lr(),$async$RT)
case 5:case 1:return A.h(u,v)}})
return A.i($async$RT,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.e&&o.d.length<6,l=x.p,k=A.a([],l)
for(w=o.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)k.push(o.bL4(w[u]))
if(m){t=6-o.d.length
w=A.o(18)
v=B.c.j(0.05)
s=A.K(E.kJ.j(0.6),B.r,1.6)
r=t===1?"space":"spaces"
k.push(A.aA(n,new A.fD(0.7142857142857143,A.q(n,A.w(A.a([D.dWq,B.af,D.eLr,B.at,A.c(""+t+" "+r+" left",n,n,n,n,n,n,A.l(n,n,D.l9.j(0.65),n,n,n,n,n,n,n,n,11.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],l),B.l,n,B.ba,B.i,0,B.p),B.f,n,n,new A.p(v,n,s,w,n,n,B.m),n,n,n,n,n,n,n,n),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,o.gcQO(),n,n,n,n,n,n,!1,B.a4))}w=A.o(22)
v=A.K(E.kJ.j(0.85),B.r,1.6)
s=A.aA(n,A.q(n,D.c8d,B.f,n,n,new A.p(B.v.j(0.3),n,A.K(E.kJ.j(0.6),B.r,1),n,n,n,B.a6),n,32,n,n,n,n,n,32),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dnH(d),n,n,n,n,n,n,!1,B.a4)
r=A.o(14)
q=B.v.j(0.3)
p=A.K(E.kJ.j(0.5),B.r,1)
w=A.q(n,A.A(A.a([s,B.bd,D.bPM,A.q(n,A.c(""+o.d.length+" of 6",n,n,n,n,n,n,D.fOB,n,n,n),B.f,n,n,new A.p(q,n,p,r,n,n,B.m),n,n,n,n,B.hj,n,n,n)],l),B.l,n,B.e,B.i,0,n,n),B.f,n,n,new A.p(n,n,v,w,n,D.cej,B.m),n,n,n,Aa.PK,D.bHx,n,n,n)
if(o.e)k=D.ai7
else k=k.length===0?D.bho:A.cg(new C.dnI(k))
return A.c5(n,D.a0k,new A.am(B.a0,n,B.b7,B.t,A.a([D.aUa,A.bl(!0,A.w(A.a([w,A.E(k,1)],l),B.l,n,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0)],l),n),n,!1,!1,n,n)},
bL4(d){var w,v,u=this,t=null,s=u.beA(d),r=d.c,q=x.p,p=A.a([A.bS(0,new A.da(B.dE,B.z,B.f,new A.a4(300,420,new C.a05(d.b,s,r,t),t),t),0,0,0)],q)
if(u.a.e)p.push(A.ao(t,A.aA(t,A.q(t,D.c7s,B.f,t,t,new A.p(B.v.j(0.55),t,A.K(B.aS,B.r,1),t,t,t,B.a6),t,28,t,t,t,t,t,28),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dnz(u,d),t,t,t,t,t,t,!1,B.a4),t,t,t,6,6,t))
w=A.c(s,t,1,B.a2,t,t,t,D.fOd,t,t,t)
v=r===1?"page":"pages"
return A.aA(t,A.w(A.a([new A.fD(0.7142857142857143,new A.am(B.a0,t,B.ac,B.t,p,t),t),B.N,w,A.c(""+r+" "+v,t,t,t,t,t,t,A.l(t,t,D.l9.j(0.6),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],q),B.l,t,B.e,B.i,0,B.p),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dnA(u,d),t,t,t,t,t,t,!1,B.a4)}}
C.Lw.prototype={}
C.a05.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.d.du(D.AO,new C.cUP(m),new C.cUQ()),j=m.c,i=D.EY.h(0,j.e),h=A.b1(i==null?4293444714:i)
i=j.r
if(i==="top")w=B.e
else w=i==="bottom"?B.mP:B.ba
v=new C.cUR(h)
i=A.a([new A.ac(0,B.G,B.v.j(0.6),D.eI9,28)],x.V)
u=x.p
t=A.a([A.bS(0,A.b5(l,l,l,new C.bhy(j.x,h,l),B.az),0,0,0),A.ao(0,A.q(l,l,B.f,l,l,new A.p(l,l,l,l,l,new A.a7(B.a5,B.a9,B.w,A.a([B.v.j(0.45),B.L],x.O),l,l),B.m),l,l,l,l,l,l,l,l),l,l,0,l,0,26)],u)
for(s=0;s<6;++s){r=new A.aO(3,3)
t.push(new A.cS(8,40+s*46,l,l,l,l,A.q(l,l,B.f,l,l,new A.p(h.j(0.7),l,l,new A.bc(r,r,r,r),l,l,B.m),l,22,l,l,l,l,l,6),l))}r=j.w
if(r==="double")B.d.u(t,A.a([v.$4(D.aq5,8,0.85,2.2),v.$4(D.bMA,5,0.45,1)],u))
else if(r==="single")t.push(v.$4(D.aq5,8,0.85,2.4))
else if(r==="corners")t.push(A.bS(0,new A.C(D.bMw,A.b5(l,l,l,new C.bhp(h,l),B.az),l),0,0,0))
r=A.V(D.aFh[B.n.D(j.d,0,11)],h.j(0.95),l,l,l,44)
q=A.c(m.d,l,4,B.a2,l,l,l,A.l(l,l,h,l,l,l,l,l,l,l,l,j.f,l,l,B.u,l,1.2,!0,l,0.5,l,l,l,D.aCs,l,l),B.K,l,l)
p=A.q(l,l,B.f,h.j(0.7),l,l,l,2,l,l,l,l,l,90)
o=B.a.i(j.c)
if(!(o.length!==0)){o=m.e
if(o===0)o="A family story"
else{n=o===1?"page":"pages"
n=""+o+" "+n+" of our story"
o=n}}o=A.a([r,B.aA,q,B.af,p,B.af,A.c(o,l,l,l,l,l,l,A.l(l,l,h.j(0.85),l,l,l,l,l,l,l,l,14,B.cN,l,l,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)],u)
r=B.a.i(j.y)
if(r.length!==0)B.d.u(o,A.a([B.aN,A.c(r,l,2,B.a2,l,l,l,A.l(l,l,h.j(0.9),l,l,l,l,l,l,l,l,13,l,l,B.C,l,l,!0,l,1.2,l,l,l,l,l,l),B.K,l,l)],u))
t.push(A.bS(0,new A.C(D.bN2,A.w(o,B.l,l,w,B.i,0,B.p),l),0,0,0))
if(j.z)t.push(A.ao(l,A.b5(l,l,l,new C.aLh(l),D.fDD),l,l,l,46,0,l))
return A.q(l,A.bv(D.agF,new A.am(B.a0,l,B.ac,B.t,t,l),B.ap),B.f,l,l,new A.p(l,l,l,D.agF,i,new A.a7(B.ax,B.aD,B.w,k.c,l,l),B.m),l,l,l,l,l,l,l,l)}}
C.bhy.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=new A.dZ()
g.cP(11)
switch(this.b){case"plain":return
case"linen":$.U()
w=A.M()
w.r=B.v.j(0.07).gp(0)
w.c=1
for(v=e.b,u=e.a,t=0;t<v;t+=4)d.ag(new A.m(0,t),new A.m(u,t),w)
$.U()
s=A.M()
s.r=B.c.j(0.05).gp(0)
s.c=1
for(r=0;r<u;r+=4)d.ag(new A.m(r,0),new A.m(r,v),s)
break
case"stars":for(v=e.a,u=e.b,q=this.c,p=0;p<70;++p){o=g.ah()
n=g.ah()
m=g.ah()
$.U()
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=q.j(0.25+g.ah()*0.5).gp(0)
d.P(new A.m(o*v,n*u),0.6+m*1.6,l)}break
case"rays":v=e.a*0.55
u=e.b
q=u*0.1
for(o=this.c,n=x.v,p=0;p<14;++p){k=0.47123889803846897+p*0.1691626813471427
m=$.U()
l=A.a([],n)
j=new A.aK(m.r,B.ak,null,null,l)
l.push(new A.b0(v,q))
j.ac()
m=k-0.04
m=new A.aq(v+Math.cos(m)*u*1.4,q+Math.sin(m)*u*1.4)
l.push(m)
i=j.f
if(i!=null)m.aj(i)
j.ac()
m=k+0.04
m=new A.aq(v+Math.cos(m)*u*1.4,q+Math.sin(m)*u*1.4)
l.push(m)
i=j.f
if(i!=null)m.aj(i)
j.ac()
m=new A.bA()
l.push(m)
l=j.f
if(l!=null)m.aj(l)
j.ac()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=o.j((p&1)===0?0.09:0.03).gp(0)
d.ae(j,m)}break
default:$.U()
w=A.M()
w.r=B.v.j(0.07).gp(0)
for(v=e.a,u=e.b,p=0;p<260;++p)d.P(new A.m(g.ah()*v,g.ah()*u),0.8+g.ah()*1.8,w)
$.U()
h=A.M()
h.r=B.c.j(0.035).gp(0)
for(p=0;p<120;++p)d.P(new A.m(g.ah()*v,g.ah()*u),0.6+g.ah()*1.2,h)}},
aE(d){return d.b!==this.b||!d.c.B(0,this.c)}}
C.bhp.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.U(),j=A.M(),i=this.b
j.r=i.j(0.9).gp(0)
j.b=B.ae
j.c=2.4
j.d=B.bH
for(w=e.a,v=e.b,v=[D.fpV,new A.b_([w,0,-1,1]),new A.b_([0,v,1,-1]),new A.b_([w,v,-1,-1])],w=v.length,u=x.v,k=k.r,t=0;t<w;++t){s=v[t].a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
s=A.a([],u)
n=new A.aK(k,B.ak,null,null,s)
s.push(new A.b0(r+p*34,q))
n.ac()
m=new A.aq(r,q)
s.push(m)
l=n.f
if(l!=null)m.aj(l)
n.ac()
m=new A.aq(r,q+o*34)
s.push(m)
s=n.f
if(s!=null)m.aj(s)
n.ac()
d.ae(n,j)
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=i.j(0.9).gp(0)
d.P(new A.m(r+p*9,q+o*9),3,s)}},
aE(d){return!d.b.B(0,this.b)}}
C.vh.prototype={}
C.a0r.prototype={
R(){return new C.bhw()}}
C.bhw.prototype={
goW(){var w=this.d
return w===$?this.d=this.a.c:w},
gzW(d){var w,v=this.e
if(v===$){w=this.a.c
v=this.e=new A.au(new A.bd(w.b,B.bb,B.aP),$.ay())}return v},
gaG7(){var w,v=this.f
if(v===$){w=this.a.c
v=this.f=new A.au(new A.bd(w.c,B.bb,B.aP),$.ay())}return v},
gavv(){var w,v=this.r
if(v===$){w=this.a.c
v=this.r=new A.au(new A.bd(w.y,B.bb,B.aP),$.ay())}return v},
t(){var w=this,v=w.gzW(0),u=v.W$=$.ay()
v.V$=0
v=w.gaG7()
v.W$=u
v.V$=0
v=w.gavv()
v.W$=u
v.V$=0
w.a4()},
aw7(d,e,f,g){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=d.length,v=0;v<w;++v){u=d[v]
t=g.h(0,u)
r.push(A.iC(s,s,s,s,A.c(t==null?u:t,s,s,s,s,s,s,s,s,s,s),s,new C.ddS(this,f,u),e===u,s,s,s,s))}return A.bV(B.bE,r,B.bp,s,6,8)},
aBS(d){var w=null,v=B.c.j(0.07)
return A.bB(w,new A.b6(4,A.o(14),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,v,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.ml,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
C(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.goW(),a0=f.gzW(0),a1=a0.a.a,a2=f.gaG7(),a3=a2.a.a,a4=f.gavv(),a5=d.bjo(a4.a.a,a3,a1)
a1=x.w
a3=A.aH(a6,e,a1).w
a1=A.aH(a6,e,a1).w
d=B.a.i(a5.b)
if(d.length===0)d=f.a.d
d=A.at(new A.a4(190,260,new A.da(B.dE,B.z,B.f,new A.a4(270,370,new C.a05(a5,d,f.a.e,e),e),e),e),e,e,e)
a0=A.aP(e,B.M,!1,e,!0,B.t,e,A.aQ(),a0,e,e,e,e,e,2,f.aBS("Title on the cover"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.deg(f),e,e,e,!1,e,e,!1,e,!0,e,B.ad,e,e,e,e,e,e,e,e,e,e,e,B.dr,!0,B.a8,e,B.an,e,e,e,e)
a2=A.aP(e,B.M,!1,e,!0,B.t,e,A.aQ(),a2,e,e,e,e,e,2,f.aBS("Small line under it (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.deh(f),e,e,e,!1,e,e,!1,e,!0,e,B.ad,e,e,e,e,e,e,e,e,e,e,e,B.dr,!0,B.a8,e,B.an,e,e,e,e)
w=x.p
v=A.a([],w)
for(u=0;u<8;++u){t=D.AO[u]
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
q=t.a
p=s.a===q?B.c:B.aS
q=r.a===q
o=new A.ax(p,q?3:1,B.r,-1)
p=A.q(e,e,B.f,e,e,new A.p(e,e,new A.bE(o,o,o,o),e,e,new A.a7(B.ax,B.aD,B.w,t.c,e,e),B.a6),e,46,e,e,e,e,e,46)
q=q?B.c:B.aE
v.push(A.aA(e,A.w(A.a([p,B.cR,A.c(t.b,e,e,e,e,e,e,new A.H(!0,q,e,e,e,e,10.5,B.O,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.l,e,B.e,B.P,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.dei(f,t),e,e,e,e,e,e,!1,B.a4))}v=A.bV(B.bE,v,B.bp,e,10,10)
q=A.a([],w)
for(n=0;n<12;++n){s=f.d
p=(s===$?f.d=f.a.c:s).d===n?B.b4.j(0.35):B.c.j(0.07)
m=new A.aO(14,14)
s=f.d
o=new A.ax((s===$?f.d=f.a.c:s).d===n?B.eQ:B.L,2,B.r,-1)
q.push(A.aA(e,A.q(e,A.V(D.aFh[n],B.c,e,e,e,24),B.f,e,e,new A.p(p,e,new A.bE(o,o,o,o),new A.bc(m,m,m,m),e,e,B.m),e,46,e,e,e,e,e,46),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.dej(f,n),e,e,e,e,e,e,!1,B.a4))}q=A.bV(B.bE,q,B.bp,e,8,8)
a4=A.aP(e,B.M,!1,e,!0,B.t,e,A.aQ(),a4,e,e,e,e,e,2,f.aBS("Author or family name line (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.dek(f),e,e,e,!1,e,e,!1,e,!0,e,B.ad,e,e,e,e,e,e,e,e,e,e,e,B.dr,!0,B.a8,e,B.an,e,e,e,e)
p=A.c("LETTERING COLOUR",e,e,e,e,e,e,N.wt,e,e,e)
m=A.a([],w)
for(l=D.EY.gdV(D.EY),l=l.gad(l);l.A();){k=l.gO(l)
j=A.b1(k.b)
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
i=k.a
h=s.e===i?B.eQ:B.aS
g=r.e===i
o=new A.ax(h,g?3:1,B.r,-1)
j=A.q(e,e,B.f,e,e,new A.p(j,e,new A.bE(o,o,o,o),e,e,e,B.a6),e,34,e,e,e,e,e,34)
h=g?B.c:B.aE
m.push(A.aA(e,A.w(A.a([j,B.bs,A.c(i,e,e,e,e,e,e,new A.H(!0,h,e,e,e,e,10,B.O,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.l,e,B.e,B.P,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.del(f,k),e,e,e,e,e,e,!1,B.a4))}m=A.bV(B.bE,m,B.bp,e,8,10)
l=A.c("TITLE SIZE",e,e,e,e,e,e,N.wt,e,e,e)
k=f.goW()
return new A.C(new A.Q(0,0,0,a3.f.d),A.bl(!0,new A.cO(new A.aZ(0,1/0,0,a1.a.b*0.92),A.ck(A.a([D.hjS,B.af,d,B.aN,a0,B.T,a2,B.aA,D.hqj,B.N,v,B.aA,D.hk0,B.N,q,B.aA,a4,B.aA,p,B.N,m,B.aA,l,A.kU(e,9,e,""+B.h.S(f.goW().f),36,18,e,new C.dem(f),k.f),A.c("WHERE THE WORDS SIT",e,e,e,e,e,e,N.wt,e,e,e),B.aj,f.aw7(D.a8M,f.goW().r,new C.den(f),D.dQ5),B.af,A.c("BORDER",e,e,e,e,e,e,N.wt,e,e,e),B.aj,f.aw7(D.a84,f.goW().w,new C.deo(f),D.dQb),B.af,A.c("COVER MATERIAL",e,e,e,e,e,e,N.wt,e,e,e),B.aj,f.aw7(D.a80,f.goW().x,new C.deq(f),D.dRS),B.aj,A.ji(e,B.b4,e,B.ag,e,new C.der(f),e,e,e,D.hdY,f.goW().z),B.bx,A.bI(D.hix,e,new C.des(f,a6),A.bp(B.b4,e,e,e,e,B.pw,e,e,new A.ba(A.o(16),B.a1),e,e,e))],w),e,e,S.apx,e,e,B.ah,!0),e),!0,!1,B.ag,!0,!0),e)}}
C.aLh.prototype={
a6(d,e){var w,v,u,t=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
t.E(new A.b0(0,0))
w=e.a
t.E(new A.aq(w,0))
v=e.b
t.E(new A.aq(w,v))
t.E(new A.aq(w/2,v-12))
t.E(new A.aq(0,v))
t.E(new A.bA())
u=A.M()
u.san(D.cf0.aB(0,new A.a5(0,0,0+w,0+v)))
d.ae(t,u)},
aE(d){return!1}}
C.bmY.prototype={
a6(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a5.a,a1=a5.b,a2=0+a0,a3=0+a1
$.U()
w=A.M()
w.san(D.ce0.aB(0,new A.a5(0,0,a2,a3)))
a4.aF(new A.a5(0,0,a2,a3),w)
v=B.h.cB(a1/112)
u=new A.dZ()
u.cP(4)
for(w=x.O,t=a4.c,s=0;s<v;){++s
r=s*112
for(q=r-14,p=q+2,o=-r,n=6;n<a0;){m=14+u.ah()*20
l=56+u.ah()*40
k=D.dhU[u.aw(9)]
j=u.aw(14)
J.bs(t.save())
if(j===0){j=n+m
t.translate(j,r)
t.rotate(-10.313240312354818,0,0)
t.translate(-j,o)}j=r-l
i=new A.a5(n,j,n+m,j+l)
h=A.bx(i,B.hJ)
g=new A.ar(B.V,B.S,B.X,B.Y,B.W)
f=A.ap(k,B.c,0.12)
f.toString
e=A.ap(k,B.v,0.45)
e.toString
g.san(new A.a7(B.a5,B.a9,B.w,A.a([f,k,e],w),d,d).aB(0,i))
a4.aq(h,g)
g=n+2
j+=10
h=g+(m-4)
e=new A.ar(B.V,B.S,B.X,B.Y,B.W)
e.r=E.kJ.j(0.55).gp(0)
a4.aF(new A.a5(g,j,h,j+2),e)
e=new A.ar(B.V,B.S,B.X,B.Y,B.W)
e.r=E.kJ.j(0.4).gp(0)
a4.aF(new A.a5(g,q,h,p),e)
t.restore()
j=u.aw(9)===0?18:0
n+=m+1+j}q=r+10
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.san(D.cdi.aB(0,new A.a5(0,r,a2,q)))
a4.aF(new A.a5(0,r,a2,q),p)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.v.j(0.5).gp(0)
p.y=B.lf
a4.aF(new A.a5(0,q,a2,q+14),p)}t=A.M()
t.r=D.ble.j(0.72).gp(0)
a4.aF(new A.a5(0,0,a2,a3),t)
t=a0*0.5
a1*=0.36
a0*=0.95
a3=A.M()
a3.san(new A.bX(B.z,0.5,B.w,d,0,A.a([D.bu_.j(0.22),B.L],w),d,d).aB(0,A.c0(new A.m(t,a1),a0)))
a4.P(new A.m(t,a1),a0,a3)},
aE(d){return!1}}
C.bfG.prototype={
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.c,m=B.a.i(n.c),l=A.ag("[ \t]{2,}",!0,!1,!1,!1),k=A.aD(m,l," ")
m=x.p
l=A.a([],m)
for(w=3;w>=1;--w){v=-w
l.push(new A.cS(14,w*2,v*2.2,v*2,o,o,new A.bQ(new A.p(A.ap(D.l9,D.bzl,w/4),o,new A.bE(B.a1,new A.ax(B.v.j(0.12),1,B.r,-1),B.a1,B.a1),B.Nl,o,o,B.m),B.bn,o,o),o))}v=x.V
u=A.a([new A.ac(0,B.G,B.v.j(0.35),B.aPG,8)],v)
t=A.a([],m)
for(w=0;w<5;++w){s=new A.aO(2,2)
t.push(A.q(o,o,B.f,o,o,new A.p(E.kJ.j(0.6),o,o,new A.bc(s,s,s,s),o,o,B.m),o,14,o,o,o,o,o,3))}u=A.q(o,A.w(t,B.l,o,B.rM,B.i,0,B.p),B.f,o,o,new A.p(o,o,o,D.b9n,u,D.ceZ,B.m),o,o,o,o,o,o,o,14)
v=A.a([new A.ac(0,B.G,B.v.j(0.4),B.dw,18)],v)
t=A.ao(o,A.b5(o,o,o,new C.aLh(o),D.fDy),o,o,o,26,-2,o)
s=A.a([],m)
r=p.z
q=B.a.i(r)
if(q.length!==0)s.push(new C.aZs(p.y,r,L.jk,o))
r=n.d
q=p.x
if(p.f)n=A.w(A.a([A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),p.r,o,o,o,o,o,2,A.bB(o,B.f_,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.l(o,o,L.jk.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Page title",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,D.h2y,!0,B.a8,o,B.an,o,o,o,o),A.c(q.$1(r),o,o,o,o,o,o,A.l(o,o,L.jk.j(0.45),o,o,o,o,o,o,o,o,11,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.T,A.E(A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),p.w,o,o,o,o,o,2,A.bB(o,B.f_,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.l(o,o,L.jk.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Write your family story here\u2026",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!0,o,B.am,o,o,o,o,o,o,o,o,o,o,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,D.fTK,!0,B.a8,B.BG,B.an,o,o,o,o),1)],m),B.al,o,B.e,B.i,0,B.p)
else{n=A.a([A.c(n.b,o,o,o,o,o,o,D.h2q,o,o,o),B.at,A.c(q.$1(r),o,o,o,o,o,o,A.l(o,o,L.jk.j(0.5),o,o,o,o,o,o,o,o,11,B.cN,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.N,A.A(A.a([A.E(A.q(o,o,B.f,D.Hq.j(0.35),o,o,o,1,o,o,o,o,o,o),1),new A.C(B.fF,A.c("\u2766",o,o,o,o,o,o,A.l(o,o,D.Hq.j(0.7),o,o,o,o,o,o,o,o,16,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),A.E(A.q(o,o,B.f,D.Hq.j(0.35),o,o,o,1,o,o,o,o,o,o),1)],m),B.l,o,B.e,B.i,0,o,o),B.aA],m)
if(k.length===0)n.push(A.c("This page is blank. Tap the pencil to write.",o,o,o,o,o,o,A.l(o,o,L.jk.j(0.4),o,o,o,o,o,o,o,o,16,o,o,o,o,1.7,!0,o,o,o,o,o,o,o,o),o,o,o))
else n.push(A.GS(A.cX(A.a([A.cX(o,o,o,o,o,o,o,o,o,D.fX4,B.a.av(k,0,1)),A.cX(o,o,o,o,o,o,o,o,o,o,B.a.aW(k,1))],x.R),o,o,o,o,o,o,o,o,o,o),o,o,A.l(o,o,L.jk.j(0.93),o,o,o,o,o,o,o,o,16.5,o,o,o,o,1.72,!0,o,o,o,o,o,o,o,o),o))
n=A.cb(A.w(n,B.B,o,B.e,B.i,0,B.p),B.t,o,B.y,o,o,o,o,o,B.ah)}s.push(A.E(n,1))
s.push(new A.C(B.hr,A.c("\u2014 "+p.d+" \u2014",o,o,o,o,o,o,A.l(o,o,L.jk.j(0.5),o,o,o,o,o,o,o,o,12,o,o,o,o,o,!0,o,1,o,o,o,o,o,o),B.K,o,o),o))
l.push(A.A(A.a([u,A.E(A.q(o,A.bv(B.Nl,new A.am(B.a0,o,B.ac,B.t,A.a([t,new A.C(D.bM3,A.w(s,B.al,o,B.e,B.i,0,B.p),o),A.ao(0,new A.bQ(new A.p(o,o,o,o,o,new A.a7(B.a5,B.a9,B.w,A.a([B.v.j(0.16),B.L],x.O),o,o),B.m),B.bn,o,o),o,o,0,o,0,22)],m),o),B.ap),B.f,o,o,new A.p(o,o,o,B.Nl,v,D.cfv,B.m),o,o,o,o,o,o,o,o),1)],m),B.al,o,B.e,B.i,0,o,o))
return new A.am(B.a0,o,B.ac,B.t,l,o)}}
C.anY.prototype={
R(){return new C.anZ(new A.eJ(0,$.ay()),new C.bXt(),new C.aog(),D.i4O,null,null)},
gd6(){return this.d}}
C.a3h.prototype={
a9(){return"_Step."+this.b}}
C.anZ.prototype={
gDE(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bIb(w.c,6,w.e,!1)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.NR(v.a.c)
v.e!==$&&A.bF()
v.e=w
u=w}return u},
gVw(){var w=this.ghp(0)
return w.gAg()==null?"Babu":B.a.i(w.gAg().b)},
Y(){var w,v=this
v.a5()
w=v.ghp(0).gAg()
w=w==null?null:w.c
v.r.b=w===D.p5
w=v.qs(new C.bVP(v))
w.fW(0)
v.x!==$&&A.aV()
v.x=w
v.a4J("Come closer, my children. I am "+v.gVw()+", elder of the "+v.a.c.b+" family. Tonight, by this fire, we remember who we are.")},
t(){var w=this,v=w.x
v===$&&A.d()
v.t()
v=w.y
if(v!=null)v.a3(0)
v=w.z
if(v!=null)v.a3(0)
w.w.t()
v=w.f
v.W$=$.ay()
v.V$=0
w.bAi()},
a4J(d){var w=this,v=w.y
if(v!=null)v.a3(0)
w.db=d
w.dx=0
w.r.c=!0
w.y=A.d5(E.a22,new C.bVJ(w))},
bwG(){var w,v=this
if(v.dx>=v.db.length)return
w=v.y
if(w!=null)w.a3(0)
v.l(new C.bVS(v))},
agh(d){var w=this.r
w.a=d
w.e=this.f.a
w.w=this.cy},
bwy(){return this.be7()},
be7(){var w=this,v=w.gDE()[w.as],u=v.e
u=u.length!==0?u:v.d
w.l(new C.bVK(w))
w.a4J(u)
v=w.z
if(v!=null)v.a3(0)
w.z=A.cE(B.o3,new C.bVL(w))},
cRX(){var w=this
w.l(new C.bVO(w))
w.a4J(w.gDE()[w.as].a)},
MB(d){var w,v,u,t,s,r,q,p=this
if(p.Q!==D.afJ)return
w=p.gDE()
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
t.r=s.a+1.5}q=new A.dZ()
q.cP(v*7+d)
p.l(new C.bVN(p,d,u,q))
p.a4J(u?D.dzB[q.aw(4)]+" "+w[p.as].d:D.dvL[q.aw(3)]+" "+w[p.as].d)},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.as
q=t.gDE()
p=q.length
w=r+1>=p?3:4
break
case 3:s=C.bKu(t.at,t.ay,p)
t.l(new C.bVQ(t,s))
t.a4J(t.at>=q.length-1?"You carry the family now. Never let the fire go out.":"You listened well tonight. Come again, and the fire will burn higher.")
w=5
return A.b(C.Cj(t.a.d,s),$async$kT)
case 5:t.cx=f
r=t.a
w=6
return A.b(C.Ck(r.d,r.c.a,"fire",t.at*10),$async$kT)
case 6:t.dy=f
if(t.c!=null)t.l(new C.bVR())
w=1
break
case 4:++t.as
t.be7()
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(d){var w=this,v=null,u=w.f,t=x.p
return A.c5(v,D.a_m,new A.am(B.a0,v,B.ac,B.t,A.a([A.bS(0,new A.dU(A.b5(v,v,v,new C.aZx(u,w.r,w.w,u),B.az),v),0,0,0),A.bl(!0,A.w(A.a([w.chf(0),B.aW,w.bWe()],t),B.l,v,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0)],t),v),v,!1,!1,v,v)},
chf(d){var w,v,u,t=this,s=null,r=A.aI(s,s,s,s,B.RU,s,s,s,new C.bVM(t),s,s,s,s,s,s),q=x.p,p=A.a([],q)
for(w=0;w<t.gDE().length;++w){v=t.as
if(w<v||t.Q===D.b5E)v=B.d0
else v=w===v?B.c:B.aS
u=new A.aO(4,4)
p.push(A.q(s,s,B.f,s,s,new A.p(v,s,s,new A.bc(u,u,u,u),s,s,B.m),s,7,s,D.bHh,s,s,s,22))}p=A.E(A.w(A.a([D.haE,A.A(p,B.l,s,B.e,B.i,0,s,s)],q),B.B,s,B.e,B.i,0,B.p),1)
v=A.o(14)
u=A.K(B.fR,B.r,1)
return new A.C(D.bNd,A.A(A.a([r,p,A.q(s,A.c("\ud83d\udd25 "+B.h.S(t.cy*100)+"%",s,s,s,s,s,s,B.iZ,s,s,s),B.f,s,s,new A.p(B.bc,s,u,v,s,s,B.m),s,s,s,s,B.hj,s,s,s)],q),B.l,s,B.e,B.i,0,s,s),s)},
bWe(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.ghp(0).gAg()
if(h==null)w=1
else w=h.c===D.p5?0:1
v=j.dx
u=j.db
t=D.r4.j(0.96)
s=A.o(22)
r=A.K(B.d0,B.r,3)
q=A.b5(i,i,i,new C.bsD(w,i),B.az)
p=A.c(j.Q===D.afJ?j.gVw()+" asks":"Elder "+j.gVw(),i,i,i,i,i,i,D.aZy,i,i,i)
o=j.db
o=B.a.av(o,0,Math.min(j.dx,o.length))
n=x.p
o=A.aA(B.c0,A.A(A.a([new A.a4(62,62,q,i),B.ar,A.E(A.w(A.a([p,B.bs,A.c(o+(v<u.length?"\u258d":""),i,i,i,i,i,i,D.aZM,i,i,i)],n),B.B,i,B.e,B.i,0,B.p),1)],n),B.B,i,B.e,B.i,0,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,j.gbwF(),i,i,i,i,i,i,!1,B.a4)
switch(j.Q.a){case 0:v=A.at(j.acf("Sit down by the fire",j.gbwx()),i,i,i)
break
case 1:v=A.at(j.acf("Ask me, Elder",j.gcRW()),i,i,i)
break
case 2:v=A.a([],n)
for(m=0;u=j.gDE()[j.as].b,m<u.length;++m){q=new A.aO(14,14)
l=new A.ax(D.lZ,2.5,B.r,-1)
v.push(A.aA(i,A.q(i,A.c(u[m],i,i,i,i,i,i,D.aZI,B.K,i,i),B.f,i,D.ahl,new A.p(D.an0,i,new A.bE(l,l,l,l),new A.bc(q,q,q,q),i,i,B.m),i,i,i,i,B.xg,i,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new C.bVG(j,m),i,i,i,i,i,i,!1,B.a4))}v=A.bV(B.bE,v,B.bp,i,8,8)
break
case 3:v=j.fr
u=v?B.kp:Ao.atd
u=A.V(u,v?B.eu:D.lZ,i,i,i,i)
q=v?"The fire grows!":"Listen and learn."
q=A.E(A.c(q,i,i,i,i,i,i,A.l(i,i,v?B.eu:D.lZ,i,i,i,i,i,i,i,i,i,i,i,B.u,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),1)
v=j.as+1>=j.gDE().length?"Finish":"Next story"
v=A.A(A.a([u,B.aa,q,j.acf(v,j.gqM(j))],n),B.l,i,B.e,B.i,0,i,i)
break
case 4:v=A.a([A.c(""+j.at+" of "+j.gDE().length+" right  \xb7  +"+j.CW+" \u2b50",i,i,i,i,i,i,D.b_0,i,i,i)],n)
u=j.cx
if(u>0){u=C.aTH(u)
q=C.aTH(j.cx)
p=j.cx
k=j.dy?" \xb7 \ud83c\udfc6 new record!":""
v.push(A.c(u.b+" "+q.a+" \xb7 "+p+" stars"+k,i,i,i,i,i,i,D.aec,i,i,i))}v.push(B.N)
v.push(j.acf("Back to the games",new C.bVH(j)))
v=A.w(v,B.l,i,B.e,B.i,0,B.p)
break
default:v=i}return A.q(i,A.w(A.a([o,B.T,v],n),B.B,i,B.e,B.P,0,B.p),B.f,i,i,new A.p(t,i,r,s,D.aGT,i,B.m),i,i,i,B.zz,B.bg,i,i,i)},
acf(d,e){var w=null,v=A.o(16),u=A.K(B.d0,B.r,2)
return A.aA(w,A.q(w,A.c(d,w,w,w,w,w,w,A2.M8,w,w,w),B.f,w,w,new A.p(D.lZ,w,u,v,w,w,B.m),w,w,w,w,D.bKY,w,w,w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,!1,B.a4)}}
C.bsD.prototype={
a6(d,e){O.hz1(d,e.en(B.J),e.gdk()*0.45,this.b,0,0.4)},
aE(d){return d.b!==this.b}}
C.aDZ.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bXt.prototype={}
C.tD.prototype={}
C.bsE.prototype={}
C.aog.prototype={
NZ(d){var w,v=this
if(v.a==null||!J.z(v.b,d)){w=v.a
if(w!=null)w.t()
v.a=C.iwZ(d)
v.b=d}w=v.a
w.toString
return w},
t(){var w=this.a
return w==null?null:w.t()}}
C.aZx.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b.a,i=l.c
d.xU(l.d.NZ(e))
w=e.a
v=e.b
u=Math.min(w/450,v/900)
t=d.c
J.bs(t.save())
t.translate((w-450*u)/2,(v-900*u)/2)
d.bU(0,u)
l.cH7(d,j)
l.bUN(d,j)
l.cPE(d,j,i)
s=0.8+0.2*Math.sin(j*8)*Math.sin(j*3.7)+i.w*0.4
J.bs(t.save())
t.translate(225,580)
d.o_(0,1,0.42)
r=240*(0.6+0.5*i.w)
$.U()
q=A.M()
p=x.O
o=x.n
q.san(A.wI(B.J,r,A.a([D.by_.j(0.55*s),F.P_.j(0.2*s),B.L],p),A.a([0,0.5,1],o),B.w,k,k,0))
d.P(B.J,r,q)
t.restore()
n=A.a([new A.y(528,new C.bXl(l,d,j,i)),new A.y(540,new C.bXm(l,d,j,i)),new A.y(546,new C.bXn(l,d,j,i)),new A.y(574,new C.bXo(l,d,j,i)),new A.y(612,new C.bXp(l,d,j,i)),new A.y(650,new C.bXq(l,d,j,i)),new A.y(656,new C.bXr(l,d,j,i))],x.E)
B.d.aZ(n,new C.bXs())
for(m=0;m<7;++m)n[m].b.$0()
l.bLn(d,j,i)
l.bYs(d,j)
t.restore()
$.U()
t=A.M()
t.san(A.wI(new A.m(w/2,v*0.6),e.gaqR()*0.75,A.a([B.L,D.bl7],p),A.a([0.55,1],o),B.w,k,k,0))
d.aF(new A.a5(0,0,0+w,0+v),t)},
aE(d){return d.c!==this.c||d.d!==this.d},
cH7(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.dZ()
h.cP(3)
for(w=0;w<36;++w){v=h.ah()
u=h.ah()
t=Math.sin(e*(1.5+h.ah()*2)+w)
s=h.ah()
t=B.c.j(0.25+0.7*(0.5+0.5*t))
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=t.gp(0)
d.P(new A.m(v*450,20+u*300),0.8+s*1.1,r)}q=B.h.F(e,17)/1.2
if(q<1){p=new A.m(60+q*220,70+q*90)
d.ag(p,p.aH(0,D.eHG),C.iX(B.c.j((1-q)*0.9),1.6))}for(v=e*0.035,u=e*9,t=x.v,o=0;o<3;++o){n=B.h.F(v+o*0.05,1)
s=-20+n*500
r=120+Math.sin(n*9+o)*14+o*12
m=Math.sin(u+o*2)
l=$.U()
k=A.a([],t)
l=new A.aK(l.r,B.ak,null,null,k)
m=r+m*4
k.push(new A.b0(s-6,m))
l.ac()
j=r-3
r=new A.co(s-2,j,s,r)
k.push(r)
i=l.f
if(i!=null)r.aj(i)
l.ac()
s=new A.co(s+2,j,s+6,m)
k.push(s)
r=l.f
if(r!=null)s.aj(r)
l.ac()
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.b=B.ae
s.c=1.6
s.r=D.bnX.gp(0)
s.d=B.bH
s.e=B.dR
d.ae(l,s)}},
bUN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=0.75+0.25*Math.sin(e*9)*Math.sin(e*5.3)
for(w=e*0.12,v=0.78*g,u=0.7*g,t=0;t<3;++t){s=D.aDM[t]
r=s.a
q=s.c
p=r+q*0.1
o=s.b
n=s.d
m=o-n*0.38
l=A.c1(new A.m(p,m),n*0.74,q*0.5)
k=Ae.zk.j(v)
$.U()
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=k.gp(0)
d.c5(l,j)
q=A.c1(new A.m(p+0,m+n*0.1),n*0.4,q*0.28)
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=B.wT.j(u).gp(0)
d.c5(q,m)
for(q=r*0.01,n=o-n-s.e*0.9,i=0;i<5;++i){h=B.h.F(w+i/5+q,1)
p=Math.sin(h*6+i)
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.r=D.akj.j(0.16*(1-h)).gp(0)
d.P(new A.m(r+p*6+h*18,n-h*70),4+h*12,o)}}},
cPE(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
C.bHx(d,D.eHC,0.9,e,D.hZG,!1,!1,D.b5B,1,!1)
w=$.U().r
v=x.v
u=new A.aK(w,B.ak,g,g,A.a([],v))
u.E(new A.b0(52,470))
u.E(new A.aq(50,486))
u.E(new A.aq(66,486))
u.E(new A.aq(64,470))
u.E(new A.bA())
t=A.M()
t.r=D.amg.gp(0)
d.ae(u,t)
C.bHx(d,D.eHE,0.95,e,D.hZu,!1,!1,D.b5C,1,!0)
t=new A.aK(w,B.ak,g,g,A.a([],v))
t.E(new A.b0(417,510))
t.E(new A.co(431,532,445,510))
t.E(new A.aq(441,548))
t.E(new A.co(431,553,421,548))
t.E(new A.bA())
u=A.M()
u.r=F.H5.gp(0)
d.ae(t,u)
u=A.c1(D.eHD,8,28)
t=A.M()
t.r=D.bAv.gp(0)
d.c5(u,t)
C.bHx(d,new A.m(-30+B.h.F(e/26,1)*510,492),0.82,e,D.hZI,!0,!1,D.Z8,1,!1)
t=B.h.F(e/11,1)*3.141592653589793*2
s=150+Math.sin(t)*110
r=507+Math.cos(t)*7
q=Math.cos(t)>=0?1:-1
d.c5(A.c1(new A.m(s+q*16,r-6),16,11),C.iX(D.am7,1.8))
u=q<0
C.bHx(d,new A.m(s-q*6,r),0.62,e,D.hZL,!1,u,D.Z8,2.2,!1)
C.bHx(d,new A.m(s-q*32,r+4),0.58,e+1,D.hZC,!1,u,D.Z8,2.2,!1)
this.c0d(d,D.eHh,e)
for(u=e*0.5,t=e*4,p=0;p<3;++p){o=88+p*17+Math.sin(u+p)*6
n=520+B.n.F(p,2)*6
m=Math.max(0,Math.sin(t+p*2))*4
l=A.c1(new A.m(o,n),8,11)
k=p===1
j=k?D.am3:D.amH
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.r=j.gp(0)
d.c5(l,i)
l=k?D.am3:D.amH
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=l.gp(0)
d.P(new A.m(o+5,n+(-3+m)),2.6,k)
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.b=B.ae
k.c=1
k.r=B.as.gp(0)
k.d=B.bH
k.e=B.dR
d.ag(new A.m(o+7.5,n+(-2+m)),new A.m(o+10,n+(-1.5+m)),k)
o+=-1
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.b=B.ae
k.c=1
k.r=B.as.gp(0)
k.d=B.bH
k.e=B.dR
d.ag(new A.m(o,n+4),new A.m(o,n+8),k)}h=e<f.f
u=A.c1(D.ab4,15+Math.sin(e*2)*0.8,40)
t=A.M()
t.r=D.akH.gp(0)
d.c5(u,t)
u=A.c1(D.ab4.a_(0,new A.m(-14,h?-9:-2)),12,15)
t=A.M()
t.r=D.bqb.gp(0)
d.c5(u,t)
t=new A.aK(w,B.ak,g,g,A.a([],v))
t.E(new A.b0(130,592-(h?16:6)))
t.E(new A.aq(134,592-(h?22:9)))
t.E(new A.aq(138,592-(h?16:6)))
t.E(new A.bA())
u=A.M()
u.r=D.bqn.gp(0)
d.ae(t,u)
u=D.ab4.a_(0,new A.m(-17,h?-9:-2))
t=A.M()
t.r=B.iv.gp(0)
d.P(u,1.1,t)
v=new A.aK(w,B.ak,g,g,A.a([],v))
v.E(new A.b0(168,590))
w=Math.sin(e*8)
v.E(new A.co(180,588+w*(h?6:0),178,595))
d.ae(v,C.iX(D.akH,3.5))},
c0d(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=Math.max(0,Math.sin(f*0.6))*9,k=e.a_(0,new A.m(Math.sin(f*0.25)*10,0))
for(w=[-9,-4,6,11],v=w.length,u=k.a,t=k.b,s=t+3,r=f*2,q=t+16,p=0;p<v;++p){o=w[p]
n=Math.sin(r+o)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.b=B.ae
m.c=2
m.r=D.a_A.gp(0)
m.d=B.bH
m.e=B.dR
d.ag(new A.m(u+o,s),new A.m(u+(o+n*1.5),q),m)}w=A.c1(k,17,32)
v=$.U()
r=A.M()
r.r=D.H3.gp(0)
d.c5(w,r)
r=A.c1(k.a_(0,D.eGI),7,26)
w=A.ap(D.H3,B.v,0.12)
w.toString
q=A.M()
q.r=w.gp(0)
d.c5(r,q)
v=new A.aK(v.r,B.ak,null,null,A.a([],x.v))
v.E(new A.b0(u+13,t-3))
v.E(new A.aq(u+22,t-8+l))
v.E(new A.aq(u+20,t+l-0.5))
v.E(new A.aq(u+12,s))
v.E(new A.bA())
s=A.M()
s.r=D.H3.gp(0)
d.ae(v,s)
s=A.c1(k.a_(0,new A.m(24,-7+l)),9,12)
v=A.M()
v.r=D.H3.gp(0)
d.c5(s,v)
v=-11+l
d.ag(k.a_(0,new A.m(22,v)),k.a_(0,new A.m(21,-17+l)),C.iX(D.a_A,1.6))
d.ag(k.a_(0,new A.m(26,v)),k.a_(0,new A.m(28,-16+l)),C.iX(D.a_A,1.6))
v=k.a_(0,new A.m(26,-8+l))
s=A.M()
s.r=B.v.gp(0)
d.P(v,0.9,s)
d.ag(k.a_(0,new A.m(26,-3+l)),k.a_(0,new A.m(26,1+l)),C.iX(D.btd,1.4))
d.ag(k.a_(0,D.eJE),k.a_(0,new A.m(-19,-7+Math.sin(f*7)*2)),C.iX(D.H3,2.4))},
bYq(a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
for(w=0;w<14;++w){v=w*3.141592653589793*2/14
u=Math.cos(v)
t=Math.sin(v)
if(Math.sin(v)<0){u=A.c1(new A.m(225+u*36,574+(t*13+6)),8,11)
$.U()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.bz3.gp(0)
a6.c5(u,t)}}u=A.c1(D.ab6.a_(0,B.cC),17,52)
$.U()
t=A.M()
t.r=D.bkG.gp(0)
a6.c5(u,t)
t=A.c1(D.ab6.a_(0,B.cC),12,44)
u=D.bom.j(0.6+0.3*Math.sin(a7*6))
s=A.M()
s.r=u.gp(0)
a6.c5(t,s)
for(r=0;r<3;++r){v=D.dv9[r]
u=225+Math.cos(v)*3
t=Math.cos(v)
s=Math.sin(v)
q=Math.cos(v)
p=Math.sin(v)
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.ae
o.c=7
o.r=D.Hh.gp(0)
o.d=B.bH
o.e=B.dR
a6.ag(new A.m(u+t*24,579+s*4),new A.m(u-q*24,579-p*4),o)
o=Math.cos(v)
p=Math.sin(v)
q=Math.cos(v)
s=Math.sin(v)
t=D.Cy.j(0.6)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.b=B.ae
n.c=2
n.r=t.gp(0)
n.d=B.bH
n.e=B.dR
a6.ag(new A.m(u+o*24,579+(p*4-2)),new A.m(u-q*24,579-(s*4+2)),n)}m=46+80*a8.w
l=[D.flP,D.fmp,D.fnz,D.fnU,D.fnx]
for(u=a7*8,t=a7*15,s=a7*3.3,q=x.v,k=0;k<3;++k){j=[1,0.72,0.42][k]
i=[D.bwi,D.bsy,D.byt][k]
for(p=l.length,o=k===0,n=1-k*0.15,r=0;r<p;++r){h=l[r]
g=h.b
f=h.c
e=m*g*j*(0.9+0.12*Math.sin(u+f)+0.06*Math.sin(t+f*2))
d=Math.sin(s+f)*5*(e/m)
a0=225+h.a*n
a1=(12+8*a8.w)*g*j
g=$.U()
f=A.a([],q)
a2=new A.aK(g.r,B.ak,null,null,f)
f.push(new A.b0(a0-a1,578))
a2.ac()
g=a0+d*0.6
a3=new A.i8(a0-a1*1.1,578-e*0.45,g-a1*0.2,578-e*0.7,a0+d,578-e)
f.push(a3)
a4=a2.f
if(a4!=null)a3.aj(a4)
a2.ac()
g=new A.i8(g+a1*0.3,578-e*0.65,a0+a1*1.15,578-e*0.4,a0+a1,578)
f.push(g)
a3=a2.f
if(a3!=null)g.aj(a3)
a2.ac()
g=new A.bA()
f.push(g)
f=a2.f
if(f!=null)g.aj(f)
a2.ac()
g=new A.ar(B.V,B.S,B.X,B.Y,B.W)
g.r=i.j(o?0.9:0.95).gp(0)
a6.ae(a2,g)}}for(u=a7*1.5,w=0;w<22;++w){a5=B.h.F(a7*(0.35+B.n.F(w,5)*0.06)+w/22,1)
t=Math.sin(w*1.9+u)
s=a8.w
q=B.n.F(w,3)
p=G.amF.j((1-a5)*0.9)
$.U()
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.r=p.gp(0)
a6.P(new A.m(225+t*(10+a5*26),564-a5*(110+80*s)),1.2+q*0.6,o)}for(u=a7*0.1,t=574-m,w=0;w<6;++w){a5=B.h.F(u+w/6,1)
s=Math.sin(a5*5+w)
q=D.akj.j(0.1*(1-a5))
$.U()
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=q.gp(0)
a6.P(new A.m(225+s*16+a5*12,t-a5*120),7+a5*20,p)}},
bYs(d,e){var w,v,u,t,s,r,q,p,o,n
for(w=e*0.3,v=e*3,u=e*0.7,t=e*1.4,s=0;s<16;++s){r=B.h.F(s*83+Math.sin(w+s)*40+v,450)
q=420+B.n.F(s*37,300)+Math.sin(u+s*2)*26
p=Math.max(0,Math.sin(t+s*1.7))
o=D.bAG.j(0.18*p)
$.U()
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.r=o.gp(0)
d.P(new A.m(r,q),5,n)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.r=D.bu4.j(0.9*p).gp(0)
d.P(new A.m(r,q),1.4,n)}},
cav(d,e){switch(d){case 0:return e.b?D.hZw:D.b4O
case 1:return e.b?D.hZK:D.b4M
case 2:return D.b4L
case 3:return D.b4K
case 4:return D.b4N
default:return D.b4P}},
aGl(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
SN(d,e,f,g){var w,v=this,u=D.a8c[e],t=v.cav(e,g),s=new C.bsE(),r=f-g.e,q=f<g.f,p=g.r,o=g.c,n=(Math.sin(f*1.3+e*7.1)+Math.sin(f*2.1+e*3.7)*0.6+Math.sin(f*0.7+e*11.3)*0.4)/2,m=D.a8c[e],l=e===0
m=B.h.D(((l?D.aPy:D.aPE).a-m.a.a)/160,-1,1)*0.8+n*0.25
s.y=m
s.z=l?0.35:-0.3+n*0.2
m=s.e=m*0.55
s.Q=D.abc
s.as=D.Fq
if(l){s.a=o?v.aGl(f,0):0
p=g.a
l=p===3&&g.d?0.7:0
w=p===4?0.8:0
s.b=0.3+l+w
s.c=p===2?0.5:0.1
s.f=n*0.05
if(o){s.r=Math.sin(f*4.2)*1.4
p=new A.m(46+Math.sin(f*3.1)*10,-64+Math.sin(f*4.3)*13)
s.as=p
s.Q=new A.m(-40+Math.sin(f*2.2+1)*4,-40+Math.sin(f*3.4)*6)}else p=D.Fq
if(g.a===3&&!g.d)s.e=m+Math.sin(r*6)*0.35*Math.max(0,1-r/1.8)
if(q){s.a=0.5
s.b=1
p=f*9
s.Q=new A.m(-4-Math.max(0,Math.sin(p))*7,-58)
p=s.as=new A.m(4+Math.max(0,Math.sin(p))*7,-58)}if(!q)p=!(o&&p.b<-50)
else p=!1
s.at=p}else if(e===1){s.b=0.35
if(o)s.r=Math.sin(f*2.4+1)*1.6
if(q){s.b=1
s.a=0.35+0.35*Math.max(0,Math.sin(f*13))
s.d=0.7
p=f*8
s.Q=new A.m(-4-Math.max(0,Math.sin(p))*7,-56)
s.as=new A.m(4+Math.max(0,Math.sin(p))*7,-56)
s.x=Math.max(0,Math.sin(p))*3}else if(g.a===3&&!g.d){s.as=D.eGQ
s.e=m+Math.sin(r*5)*0.2*Math.max(0,1-r/2)
s.b=-0.2}}else{s.b=0.3+0.1*Math.sin(f*0.5+e)
s.w=2+(o?Math.sin(f*1.6+e)*1.6:0)
if(o)s.r=Math.max(0,Math.sin(f*1.9+e*2))*2.2
if(g.a===2){s.c=0.6
s.w=4
if(e===2)s.as=D.eId
if(e===4)s.as=new A.m(36,-128+Math.sin(f*5)*4)}if(q){s.b=1
s.a=0.45+0.4*Math.max(0,Math.sin(f*12+e))
s.d=0.5
p=Math.max(0,Math.sin(f*9+e*1.3))*9
s.x=p
m=Math.max(0,Math.sin(f*10+e))*8
p=-56-p*0.3
s.Q=new A.m(-3-m,p)
s.as=new A.m(3+m,p)}else if(f<p){s.a=0.55
s.b=-0.1
s.c=1
s.Q=D.eKA
s.as=D.aPR}if(e===2&&g.x!=null&&f<g.y){s.a=v.aGl(f,5)
s.b=0.4
s.as=new A.m(34+Math.sin(f*3)*6,-70+Math.sin(f*4)*8)}if(e===g.Q&&g.z!=null&&f<g.as){s.a=v.aGl(f,e*3)
s.b=0.5
s.c=0.4}}C.hSx(d,u.a,u.b*1.2,t,s,f,e,null)},
bLn(d,e,f){var w=new C.bXk(d),v=f.z
if(v!=null&&e<f.as)w.$2(f.Q,v)
v=f.x
if(v!=null&&e<f.y)w.$2(2,v)},
gd5(d){return this.c}}
C.ahJ.prototype={
a9(){return"_Stand."+this.b}}
C.afD.prototype={}
C.lT.prototype={}
C.bW4.prototype={
bFT(d){var w,v,u,t,s=A.S(x.N,x.P)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s.n(0,t.a,t)}this.c!==$&&A.aV()
this.c=s},
Hg(d){var w,v,u,t,s,r=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
if(s.d===u)r.push(s)}B.d.aZ(r,new C.bW5())
return r},
au7(d){var w,v,u,t,s,r=d.e
if(r==null)w=null
else{v=this.c
v===$&&A.d()
w=v.h(0,r)}if(w!=null)return w
for(r=this.b,v=r.length,u=d.a,t=0;t<v;++t){s=r[t]
if(s.e===u)return s}return null},
aQd(d){var w,v,u,t,s,r,q,p=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=d.d,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
if(r.a!==u){q=r.d
q=q!=null&&q===t}else q=!1
if(q)p.push(r)}return p},
apd(d){var w,v,u=A.aS(x.N),t=d,s=0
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
gAg(){var w=this.b
if(w.length===0)return null
w=A.B(w,x.P)
B.d.aZ(w,new C.bW6(this))
return B.d.gH(w)}}
C.aww.prototype={}
C.A6.prototype={}
C.amO.prototype={
gD7(d){var w
if(B.a.i(this.a).length!==0){w=this.b
w=new A.X(w,new C.bQR(),A.T(w).k("X<1>")).gI(0)>=2&&B.a.i(w[this.c]).length!==0}else w=!1
return w},
ak(){var w=this
return A.J(["q",w.a,"a",w.b,"c",w.c,"s",w.d],x.N,x.z)}}
C.Nz.prototype={
gasa(d){var w,v,u,t,s=A.a([],x.b)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(t.gD7(0))s.push(t)}return s},
ak(){var w,v,u,t,s,r,q=this.b,p=A.a([],x.Y)
for(w=this.c,v=w.length,u=x.N,t=x.z,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
p.push(A.J(["q",r.a,"a",r.b,"c",r.c,"s",r.d],u,t))}return A.J(["id",this.a,"title",q,"qs",p],u,t)},
d8H(){var w,v,u,t,s,r,q,p,o,n,m,l=A.a([],x.J)
for(w=this.gasa(0),v=w.length,u=x.s,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
r=s.b
q=B.a.i(r[s.c])
p=A.a([],u)
for(o=r.length,n=0;n<r.length;r.length===o||(0,A.I)(r),++n){m=B.a.i(r[n])
if(m.length!==0)p.push(m)}l.push(new C.lT(B.a.i(s.a),p,B.d.c6(p,q),"The right answer is "+q+".","","creator",s.d))}return l}}
C.bdP.prototype={}
C.abH.prototype={}
C.blf.prototype={}
C.ahH.prototype={}
C.am5.prototype={
R(){return new C.am6(B.bG,A.a([],x.cC),A.a([],x.e4),null,null)},
gd6(){return this.d}}
C.am6.prototype={
gOf(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bIb(w.c,8,w.e,!1)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
gbet(){var w,v=this,u=v.e
if(u===$){w=v.qs(v.gcmY())
v.e!==$&&A.bF()
v.e=w
u=w}return u},
Y(){this.a5()
this.gbet().fW(0)},
t(){this.gbet().t()
this.bAd()},
fW(d){this.l(new C.bOY(this))},
cmZ(d){var w=this,v=Math.min(0.05,(d.a-w.f.a)/1e6)
w.f=d
w.fT(0,v)
if(w.c!=null)w.l(new C.bOT())},
bcM(){var w,v,u,t=this,s=t.r
B.d.a7(s)
w=t.gOf()
v=w[t.x].b.length
for(u=0;u<v;++u)s.push(new C.blf(u,(u+0.5)/v,w[t.x].b[u]))},
fT(d,e){var w,v,u,t,s,r,q,p,o,n,m=this
m.dx+=e
if(!m.ch||m.CW)return
w=m.cy
m.cy=w+(m.db-w)*Math.min(1,e*9)
for(w=m.w,v=w.length,u=e*1.4,t=0;t<v;++t){s=w[t]
s.a=s.a+s.c*e
s.b=s.b+s.d*e
s.f-=u}B.d.bt(w,new C.bOZ())
w=m.fx
if(w>0){m.fx=w-e
for(w=m.r,v=w.length,t=0;t<v;++t)w[t].r+=e
if(m.fx<=0)m.cdn()
return}for(w=m.r,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
if(r.e||r.f)continue
r.d=r.d+e/(9.5-Math.min(m.x,6)*0.6)
r.r+=e
u=r.a
q=r.b+Math.sin(m.dx*1.7+u)*0.012
p=r.d
if(p>=0.74&&p<=0.86&&Math.abs(q-m.cy)<0.12){r.e=!0
w=m.gOf()
if(u===w[m.x].c){v=++m.as
m.at=Math.max(m.at,v);++m.Q
o=100+B.h.S((1-r.d)*100)+20*Math.min(v-1,4)
m.z+=o
m.fy=o
m.go=m.dx
v=m.cy
m.id=v
m.avH(v,0.8,B.d0)
m.dy="Yes! "+w[m.x].d
m.fr=m.dx+2
m.fx=1.8}else{m.avH(m.cy,0.8,G.nR)
m.b1V("That was not it. "+w[m.x].d)}return}if(p>0.9){r.f=!0
m.avH(q,0.88,D.lZ)
p=m.gOf()[m.x]
n=p.c
if(u===n){m.b1V("The right gourd fell! It was "+p.b[n]+".")
return}}}},
avH(d,e,f){var w,v,u,t=new A.dZ()
t.cP(B.h.S(this.dx*1000))
for(w=this.w,v=0;v<14;++v){u=t.ah()*3.141592653589793*2
w.push(new C.ahH(d,e,Math.cos(u)*0.25,-0.1-Math.abs(Math.sin(u))*0.35,f))}},
b1V(d){var w,v=this
v.as=0
w=--v.y
v.dy=d
v.fr=v.dx+2.4
v.fx=2.2
if(w<=0){v.fx=0
v.RU()}},
cdn(){var w=this
if(w.x+1>=w.gOf().length){w.RU()
return}++w.x
w.bcM()},
RU(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$RU=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.CW=!0
t=u.Q
s=u.gOf().length
r=C.bKu(t,u.at,s)
u.ax=r
if(u.c!=null)u.l(new C.bOR())
w=2
return A.b(C.Cj(u.a.d,r),$async$RU)
case 2:u.ay=e
t=u.a
w=3
return A.b(C.Ck(t.d,t.c.a,"catch",u.z),$async$RU)
case 3:u.cx=e
if(u.c!=null)u.l(new C.bOS())
return A.h(null,v)}})
return A.i($async$RU,v)},
C(d){var w,v=this,u=null
if(v.CW)w=v.chg()
else w=v.ch?v.chh():A.at(new A.C(B.eA,A.w(A.a([D.b_Z,B.N,D.hcm,B.T,D.hiC,B.ee,C.uQ("Play",v.gf7(v),B.d0,B.fV,D.fQ)],x.p),B.l,u,B.e,B.P,0,B.p),u),u,u,u)
return new C.u2("Calabash Catch",w,B.fi,u)},
chh(){var w,v,u,t,s=this,r=null,q=x.p,p=A.a([],q)
for(w=0;w<3;++w){v=w<s.y
u=v?B.hS:B.IJ
p.push(A.V(u,v?B.aC:B.bX,r,r,r,22))}p.push(B.aW)
v=s.x
u=s.gOf()
p.push(A.c(""+(v+1)+"/"+u.length,r,r,r,r,r,r,D.aZx,r,r,r))
p.push(B.bd)
v=A.o(14)
p.push(A.q(r,A.c(""+s.z,r,r,r,r,r,r,B.iZ,r,r,r),B.f,r,r,new A.p(B.bz,r,r,v,r,r,B.m),r,r,r,r,A0.Dm,r,r,r))
p=A.A(p,B.l,r,B.e,B.i,0,r,r)
v=A.o(18)
t=A.K(B.d0,B.r,3)
return A.w(A.a([new A.C(D.bIG,p,r),A.q(r,A.c(u[s.x].a,r,r,r,r,r,r,D.fWX,B.K,r,r),B.f,r,r,new A.p(D.r4,r,t,v,r,r,B.m),r,r,r,B.ez,B.bg,r,r,1/0),B.aj,A.E(A.cg(new C.bOX(s)),1)],q),B.l,r,B.e,B.i,0,B.p)},
chg(){var w=this,v=null,u=A.at(A.c(w.y<=0?"The gourds are all gone":"The basket is full!",v,v,v,v,v,v,B.qG,v,v,v),v,v,v),t=A.at(A.c(""+w.Q+" of "+w.gOf().length+" caught \xb7 "+w.z+" points",v,v,v,v,v,v,D.Xu,v,v,v),v,v,v),s=w.ax,r=w.ay
if(r===0)r=s
return A.ck(A.a([D.bi6,u,t,B.aN,new C.J7(s,r,w.cx,v),B.aN,A.at(C.uQ("Back to the games",new C.bOQ(w),B.d0,B.k1,D.fQ),v,v,v)],x.p),v,v,B.ad,v,v,B.ah,!1)}}
C.bgl.prototype={
a6(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a5.a,a0=a5.b,a1=0+d,a2=$.U(),a3=A.M()
a3.san(A.jU(B.J,new A.m(0,a0),D.daZ,G.aE2,B.w,e))
a4.aF(new A.a5(0,0,a1,0+a0),a3)
a3=A.M()
a3.r=G.P3.gp(0)
a4.P(new A.m(d*0.82,a0*0.16),22,a3)
a3=x.v
w=A.a([],a3)
v=new A.aK(a2.r,B.ak,e,e,w)
a2=a0*0.7
v.E(new A.b0(0,a2))
for(u=0;u<=d;u+=6){t=new A.aq(u,a2+Math.sin(u/55)*10)
w.push(t)
s=v.f
if(s!=null)t.aj(s)
v.ac()}v.E(new A.aq(d,a0))
v.E(new A.aq(0,a0))
a2=$.U()
w=A.M()
w.r=D.bpl.gp(0)
a4.ae(v,w)
r=d*0.12
a2=new A.aK(a2.r,B.ak,e,e,A.a([],a3))
w=a0*0.86
a2.E(new A.b0(r-26,w))
t=a0*0.5
s=a0*0.34
a2.E(new A.co(r-14,t,r-10,s))
a2.E(new A.aq(r+10,s))
a2.E(new A.co(r+14,t,r+26,w))
a2.E(new A.bA())
w=A.M()
w.r=D.aji.gp(0)
a4.ae(a2,w)
for(a2=a0*0.36,w=a0*0.24,t=a0*0.22,q=0;q<4;++q){p=D.cve[q]
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.aji.gp(0)
s.c=7
s.d=B.bH
a4.ag(new A.m(r,a2),new A.m(r+p*46,w),s)
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.aiz.gp(0)
a4.P(new A.m(r+p*50,t),18,s)}a2=a0*0.88
w=A.M()
w.r=D.bqk.gp(0)
a4.aF(new A.a5(0,a2,a1,a2+a0*0.12),w)
for(a1=a0*0.9,a2=a1-8,o=0;o<18;++o){w=d*o/17
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.akY.gp(0)
t.c=2
a4.ag(new A.m(w,a1),new A.m(w+3,a2),t)}for(a1=this.b,a2=a1.r,w=a2.length,t=a4.c,s=a0*0.89,q=0;q<a2.length;a2.length===w||(0,A.I)(a2),++q){n=a2[q]
if(n.e)continue
m=n.a
u=(n.b+Math.sin(a1.dx*1.7+m)*0.012)*d
l=n.d
if(n.f){m=A.c1(new A.m(u,s),12,54)
$.U()
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=D.lZ.j(0.6).gp(0)
a4.c5(m,l)
continue}m=Math.sin(a1.dx*2+m)
J.bs(t.save())
t.translate(u,l*a0)
t.rotate(m*0.1*180/3.141592653589793,0,0)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=D.ak2.gp(0)
a4.P(D.eG5,14,m)
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=D.bvm.gp(0)
m.c=4
m.d=B.bH
a4.ag(D.eG6,D.eHd,m)
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.san(new A.anJ(D.eJo,46,D.dkQ,B.vT,B.w,e,e,0))
a4.P(B.J,34,m)
m=A.c1(D.eJu,8,12)
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=B.c.j(0.35).gp(0)
a4.c5(m,l)
k=new A.iV(new A.eI(n.c,e,e,B.cW,e,e,e,e,e,e,D.fUH),B.K,B.cb,new A.k3(1),e,e,3,e,B.cc,e,B.cK)
k.nP(62)
m=k.b
l=Math.max(40,m.c+10)
m=m.a.c
j=A.bx(A.c1(B.cO,m.gb5(m)+8,l),B.h9)
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=D.r4.gp(0)
a4.aq(j,l)
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=D.lZ.gp(0)
l.b=B.ae
l.c=1.5
a4.aq(j,l)
l=k.b
m=l.c
l=l.a.c
k.a6(a4,new A.m(-m/2,4-l.gb5(l)/2))
t.restore()}i=a1.cy*d
a2=a1.dx
w=Math.sin(a2*4)
C.iB5(a4,new A.m(i,a0*0.93),a0*0.3,a2,!0,Math.abs(a1.db-a1.cy)*40*Math.abs(Math.sin(a1.dx*18)),2,B.e2,(w+1)/2)
h=A.c1(new A.m(i,a0*0.8),a0*0.07,d*0.24)
a3=new A.aK($.U().r,B.ak,e,e,A.a([],a3))
w=h.a
a2=h.b
a3.E(new A.b0(w,a2))
t=h.c
a3.E(new A.aq(t,a2))
s=h.d
a3.E(new A.aq(t-8,s))
a3.E(new A.co(h.gbE().a,s+8,w+8,s))
a3.E(new A.bA())
m=A.M()
m.r=D.a0p.gp(0)
a4.ae(a3,m)
for(a3=t-w,o=1;o<6;++o){t=w+a3*o/6
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=D.Cy.gp(0)
m.c=1.4
a4.ag(new A.m(t,a2),new A.m(t+(o-3)*2,s),m)}t=a2+(s-a2)*0.35
s=A.M()
s.r=G.nR.gp(0)
a4.aF(new A.a5(w,t,w+a3,t+5),s)
w-=2
a2-=4
s=A.M()
s.r=D.bpr.gp(0)
a4.c5(new A.a5(w,a2,w+(a3+4),a2+8),s)
for(a2=a1.w,a3=a2.length,q=0;q<a2.length;a2.length===a3||(0,A.I)(a2),++q){g=a2[q]
w=g.a
t=g.b
s=g.f
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=g.e.j(B.h.D(s,0,1)).gp(0)
a4.P(new A.m(w*d,t*a0),3*s+1,m)}f=a1.dx-a1.go
if(f>=0&&f<1.2){a2=a1.fy
k=A.h2(e,B.cK,e,e,e,A.cX(e,e,e,e,e,e,e,e,e,A.l(e,e,B.d0.j(1-f/1.2),e,e,e,e,e,e,e,e,26,e,e,B.u,e,e,!0,e,e,e,e,e,K.Ez,e,e),"+"+a2),B.a8,B.cb,e,B.e8,B.cc)
k.eO()
k.a6(a4,new A.m(a1.id*d-k.b.c/2,a0*0.72-f*60))}},
aE(d){return!0}}
C.RJ.prototype={
C(d){var w=this,v=null,u=w.e,t=A.b5(v,v,v,new C.aDX(w.c,w.f,v),B.az),s=A.o(10),r=A.K(B.bI,B.r,1.4)
return new A.a4(u+22,v,A.w(A.a([new A.a4(u,u,t,v),B.cR,A.q(v,A.c(w.d,v,1,B.a2,v,v,v,D.fN0,v,v,v),B.f,v,v,new A.p(B.c,v,r,s,v,v,B.m),v,v,v,v,B.np,v,v,v)],x.p),B.l,v,B.e,B.P,0,B.p),v)},
ga0(d){return this.e}}
C.aDX.prototype={
a6(d,e){var w=e.en(B.J),v=e.gdk(),u=this.c?0.8:0
return O.hz1(d,w,v*0.44,this.b,0,u)},
aE(d){return d.b!==this.b||d.c!==this.c}}
C.aCj.prototype={}
C.ax6.prototype={
R(){return new C.ax7(A.S(x.S,x.cq),null,null)},
gd6(){return this.d}}
C.ax7.prototype={
gkZ(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hYc(w.c,w.e)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
gaIs(){var w=this.z
return w===$?this.z=this.Z3(0):w},
gjc(){var w,v=this.Q
if(v===$){w=this.gkZ()
w=w.length===0?0:w[0].c.length
v=this.Q=A.c4(w,-1,!1,x.S)}return v},
Z3(d){var w,v,u,t,s=this.gkZ()
if(d>=s.length)return A.a([],x.h)
w=s[d]
s=A.a([],x.h)
for(v=w.c,u=w.d,t=0;t<v.length;++t)s.push(new C.aCj(v[t],u[t],t))
for(v=w.e,u=w.f,t=0;t<v.length;++t)s.push(new C.aCj(v[t],u[t],-1))
v=new A.dZ()
v.cP(this.a.e*31+d)
B.d.e_(s,v)
return s},
t(){var w,v,u
for(w=this.as,w=new A.dz(w,w.r,w.e);w.A();){v=w.d
v.r.t()
v.r=null
u=v.eT$
u.b=!1
B.d.a7(u.a)
u=u.gp6()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}v.e1$.a.a7(0)
v.r1()}this.bAH()},
cY6(d,e){var w,v,u,t,s,r=this
if(d>=r.gjc().length||r.gjc()[d]!==-1||B.d.q(r.gjc(),e))return
w=r.gaIs()[e]
v=r.gkZ()[r.e].a
if(w.c<0){++r.f;++r.y
r.l(new C.cvu(r,e,w,v))
A.cE(B.m7,new C.cvv(r))
return}++r.r
u=A.br(null,B.hC,null,1,null,r)
t=r.as
s=t.h(0,d)
if(s!=null)s.t()
t.n(0,d,u)
r.l(new C.cvw(r,d,e,w,v))
u.cv(0)},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.e
n=t.gkZ()
w=o+1>=n.length?3:4
break
case 3:s=B.d.cI(n,0,new C.cvx())
o=t.r
n=t.f
o=Math.max(0,o*4-n)
r=o+(n===0?12:0)
t.l(new C.cvy(t,r))
w=5
return A.b(C.Cj(t.a.d,r),$async$kT)
case 5:t.x=f
o=t.a
w=6
return A.b(C.Ck(o.d,o.c.a,"plant",Math.max(1,s*10-t.f*5)),$async$kT)
case 6:t.ch=f
if(t.c!=null)t.l(new C.cvz())
w=1
break
case 4:for(o=t.as,n=new A.dz(o,o.r,o.e);n.A();){q=n.d
q.r.t()
q.r=null
p=q.eT$
p.b=!1
B.d.a7(p.a)
p=p.gp6()
if(p.a>0){p.b=p.c=p.d=p.e=null
p.a=0}q.e1$.a.a7(0)
q.r1()}o.a7(0)
t.l(new C.cvA(t))
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(d){var w,v,u,t,s,r=this,q="Plant the Tree",p=null
if(r.ay){w=A.at(A.c(""+r.r+" branches grown",p,p,p,p,p,p,B.qG,p,p,p),p,p,p)
v=r.f
v=A.at(A.c(v===0?"Not one mistake!":""+v+" mistakes",p,p,p,p,p,p,D.Xu,p,p,p),p,p,p)
u=r.w
t=r.x
if(t===0)t=u
return new C.u2(q,A.ck(A.a([D.ai6,w,v,B.aN,new C.J7(u,t,r.ch,p),B.aN,A.at(C.uQ("Back to the games",new C.cvq(d),B.d0,B.k1,D.fQ),p,p,p)],x.p),p,p,B.ad,p,p,B.ah,!1),B.fi,p)}w=r.gkZ()
v=r.e
s=w[v]
return new C.u2(q,new A.C(B.tQ,A.w(A.a([A.c("Round "+(v+1)+" of "+w.length+" \xb7 drag the children of "+s.a+" onto the branches",p,p,p,p,p,p,E.aZs,B.K,p,p),A.E(A.cg(new C.cvr(r,s)),1)],x.p),B.l,p,B.e,B.i,0,B.p),p),B.fi,p)}}
C.bfP.prototype={
a6(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.B,b2=a9.d,b3=new A.X(b2,new C.cVT(),A.T(b2).k("X<1>")).gI(0),b4=a9.b,b5=b4.a_(0,B.KR)
$.U()
w=A.M()
w.r=D.m_.j(0.18+0.1*b3).gp(0)
b6.P(b5,70+b3*10,w)
w=b7.a
b5=b7.b
v=b4.a_(0,D.eFT)
u=A.M()
u.r=B.r5.j(0.5).gp(0)
u.c=10
u.d=B.bH
b6.ag(new A.m(w/2,b5*0.98),v,u)
for(v=a9.c,u=b4.a,b4=b4.b,t=b4+90,s=x.v,b4+=46,r=x.dc,q=x.U,p=0;p<v.length;++p){o=v[p]
n=o.a+0
m=B.ed.aC(0,B.h.D(b2[p],0,1))
l=$.U().r
k=A.a([],s)
j=new A.aK(l,B.ak,b0,b0,k)
k.push(new A.b0(u,b4))
j.ac()
o=new A.co((u+n)/2,t,n,o.b+-46)
k.push(o)
n=j.f
if(n!=null)o.aj(n)
j.ac()
if(m<1)for(o=new A.aK(l,j.b,j.c,b0,A.bt(k,!0,r)),n=A.a([],q),i=new A.vf(o,!1,n);i.A();){h=i.c
if(h===0||i.f)A.bj(A.k_(b1));--h
g=new A.Ch(i,h)
f=0
for(;;){i.k_()
e=n[h].b
e===$&&A.d()
if(!(f<e.a.length()))break
i.k_()
e=n[h].b
e===$&&A.d()
e=Math.min(e.a.length(),f+7)
d=o.b
a0=A.a([],s)
$.U()
a1=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a1.r=B.aS.gp(0)
a1.b=B.ae
a1.c=3
b6.ae(new A.aK(l,d,b0,new A.b_([g,f,e,!0]),a0),a1)
f+=14}}if(m>0)for(o=new A.aK(l,j.b,j.c,b0,A.bt(k,!0,r)),n=A.a([],q),k=new A.vf(o,!1,n),i=m>0.4,h=9-3*m,e=11*m,d=6*m;k.A();){a0=k.c
if(a0===0||k.f)A.bj(A.k_(b1));--a0
k.k_()
a1=n[a0].b
a1===$&&A.d()
a1=a1.a.length()
a2=o.b
a3=A.a([],s)
$.U()
a4=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a4.r=D.Hw.gp(0)
a4.b=B.ae
a4.c=h
a4.d=B.bH
b6.ae(new A.aK(l,a2,b0,new A.b_([new A.Ch(k,a0),0,a1*m,!0]),a3),a4)
k.k_()
a4=n[a0].b
a4===$&&A.d()
a4=a4.a.length()
k.k_()
a5=n[a0].Xu(a4*m)
if(i)for(a0=a5.a,a1=a0.a,a0=a0.b,a6=0;a6<4;++a6){a7=a6*1.6+p
a2=A.c1(new A.m(a1+Math.cos(a7)*14,a0+Math.sin(a7)*10),d,e)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=B.bf.gp(0)
b6.c5(a2,a3)}}}if(a9.e)for(b2=b5*0.3,p=0;p<6;++p){a8=new A.iV(D.fMu,B.a8,B.cb,new A.k3(1),b0,b0,b0,b0,B.cc,b0,B.cK)
a8.eO()
a8.a6(b6,new A.m(w*(0.15+p*0.14),b2-B.n.F(p,3)*14))}},
aE(d){return!0}}
C.aB4.prototype={
R(){return new C.aB5(A.aS(x.S))},
gd6(){return this.d}}
C.aB5.prototype={
gkZ(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hZ7(w.c,w.e)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
Y(){this.a5()
this.bcV()},
t(){var w=this.ch
if(w!=null)w.a3(0)
this.a4()},
bcV(){var w=this.ch
if(w!=null)w.a3(0)
this.ch=A.d5(B.vi,new C.cKs(this))},
bug(d){var w,v=this
if(v.as||v.z.q(0,d))return
w=v.gkZ()[v.e]
if(w.e[d]===w.b)v.l(new C.cKA(v,Math.max(10,100-25*(v.f-1)-15*v.z.a)))
else{v.l(new C.cKB(v,d))
A.cE(B.j5,new C.cKC(v))}},
d2G(){var w=this
if(!w.as&&w.f<w.gkZ()[w.e].d.length)w.l(new C.cKD(w))},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.e
q=t.gkZ()
w=r+1>=q.length?3:4
break
case 3:r=t.ch
if(r!=null)r.a3(0)
r=t.w
q=r===q.length?15:0
s=r*6+q
t.l(new C.cKE(t,s))
w=5
return A.b(C.Cj(t.a.d,s),$async$kT)
case 5:t.y=f
q=t.a
w=6
return A.b(C.Ck(q.d,q.c.a,"who",t.r),$async$kT)
case 6:t.ax=f
if(t.c!=null)t.l(new C.cKF())
w=1
break
case 4:t.l(new C.cKG(t))
t.bcV()
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="Who Am I?",a2=null
if(a0.at){w=A.at(A.c(""+a0.w+" of "+a0.gkZ().length+" guessed",a2,a2,a2,a2,a2,a2,B.qG,a2,a2,a2),a2,a2,a2)
v=A.at(A.c(""+a0.r+" points",a2,a2,a2,a2,a2,a2,D.Xu,a2,a2,a2),a2,a2,a2)
u=a0.x
t=a0.y
if(t===0)t=u
return new C.u2(a1,A.ck(A.a([D.bij,w,v,B.aN,new C.J7(u,t,a0.ax,a2),B.aN,A.at(C.uQ("Back to the games",new C.cKu(a3),B.d0,B.k1,D.fQ),a2,a2,a2)],x.p),a2,a2,B.ad,a2,a2,B.ah,!1),B.fi,a2)}w=a0.as
s=w?0:Math.max(1,13-3.5*(a0.f-1))
r=w?0:Math.max(0.1,0.92-0.25*(a0.f-1))
w=a0.e
v=a0.gkZ()
u=x.X
t=x.p
w=A.a([A.c("Person "+(w+1)+" of "+v.length,a2,a2,a2,a2,a2,a2,D.Mf,B.K,a2,a2),B.T,A.at(A.l7(new C.cKv(a0,r),a2,B.b0,B.hC,a2,a2,new A.bq(a2,s,u),x.i),a2,a2,a2),B.aA],t)
for(q=x.W,p=x.gW,o=0;n=a0.f,o<n;o=k){n=a0.e
m=new A.aO(16,16)
l=new A.ax(B.d0,2,B.r,-1)
k=o+1
w.push(new A.rA(new A.bq(0,1,u),new C.cKw(),A.q(a2,new A.c_(B.aJ,B.e,B.i,B.l,a2,B.p,a2,0,A.a([new A.r6(A.c(""+k,a2,a2,a2,a2,a2,a2,B.oz,a2,a2,a2),D.lZ,a2,12,a2),B.ar,new A.bu(1,B.b9,A.c(v[n].d[o],a2,a2,a2,a2,a2,a2,D.fZB,a2,a2,a2),a2)],t),a2),B.f,a2,a2,new A.p(D.r4,a2,new A.bE(l,l,l,l),new A.bc(m,m,m,m),a2,a2,B.m),a2,a2,a2,B.cA,B.bg,a2,a2,a2),B.b0,B.j5,a2,new A.b9("clue-"+n+"-"+o,q),p))}if(!a0.as&&n<v[a0.e].d.length)w.push(A.at(A.bG(!1,D.hqN,a2,a2,!0,a2,a2,a2,a0.gd2F(),a2,a2),a2,a2,a2))
w.push(B.N)
if(a0.as){u=D.m_.j(0.2)
q=A.o(16)
p=A.K(D.m_,B.r,1)
n=a0.e
m=A.c("It is "+v[n].b+"!  +"+a0.ay,a2,a2,a2,a2,a2,a2,B.fX,a2,a2,a2)
v=n+1>=v.length?"See my result":"Next person"
w.push(A.q(a2,A.w(A.a([m,B.T,C.uQ(v,a0.gqM(a0),B.d0,B.jI,D.fQ)],t),B.l,a2,B.e,B.i,0,B.p),B.f,a2,a2,new A.p(u,a2,p,q,a2,a2,B.m),a2,a2,a2,a2,B.bD,a2,a2,a2))}else{t=A.a([],t)
for(n=a0.z,o=0;m=a0.e,o<v[m].e.length;++o){j=a0.Q===o
i=j?1:0
h=n.q(0,o)?B.dA:B.d0.j(0.2)
g=new A.aO(16,16)
l=new A.ax(n.q(0,o)?B.fs:B.d0,2,B.r,-1)
f=v[a0.e].e[o]
e=n.q(0,o)?B.bX:B.c
d=n.q(0,o)?B.yc:a2
t.push(new A.rA(new A.bq(0,i,u),new C.cKx(),A.aA(a2,A.q(a2,A.c(f,a2,a2,a2,a2,a2,a2,new A.H(!0,e,a2,a2,a2,a2,16,B.u,a2,a2,a2,a2,a2,a2,a2,a2,a2,d,a2,a2,a2,a2,a2,a2,a2,a2),B.K,a2,a2),B.f,a2,D.ahd,new A.p(h,a2,new A.bE(l,l,l,l),new A.bc(g,g,g,g),a2,a2,B.m),a2,a2,a2,a2,B.jG,a2,a2,a2),B.y,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cKy(a0,o),a2,a2,a2,a2,a2,a2,!1,B.a4),B.b0,B.mA,a2,new A.b9("opt-"+m+"-"+o+"-"+j,q),p))}w.push(A.bV(B.fN,t,B.bp,a2,10,10))}return new C.u2(a1,A.ck(w,a2,a2,B.ap2,a2,a2,B.ah,!1),B.fi,a2)}}
C.aC3.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.aJB.prototype={
b_(){this.b9()
this.b6()
this.dU()},
t(){var w=this,v=w.bf$
if(v!=null)v.a8(0,w.gdP())
w.bf$=null
w.a4()}}
C.ahv.prototype={
atG(d){},
auc(){var w=this,v=w.qs(new C.fjH(w))
v.fW(0)
w.Nq$!==$&&A.aV()
w.Nq$=v}}
C.aNw.prototype={
gbqz(d){var w=this.c
return B.a.av(w,0,Math.min(this.d,w.length))},
XC(d){var w=this,v=w.b
if(v!=null)v.a3(0)
w.c=d
w.d=0
w.b=A.d5(E.a22,new C.fu5(w))},
bwE(d){var w=this,v=w.b
if(v!=null)v.a3(0)
w.d=w.c.length
w.a.$0()},
t(){var w=this.b
return w==null?null:w.a3(0)}}
C.ao6.prototype={
R(){return new C.ao7(new C.aog(),A.a([],x.t),new A.eJ(0,$.ay()),$,0,null,null)},
gd6(){return this.d}}
C.ao7.prototype={
gOd(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bIb(w.c,10,w.e,!0)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.NR(v.a.c)
v.e!==$&&A.bF()
v.e=w
u=w}return u},
gqT(){var w=this.r
return w===$?this.r=new C.aNw(new C.bWR(this)):w},
gasx(d){var w,v,u=A.a([],x.t)
for(w=this.w,v=0;v<w.length;++v)if(w[v]===this.gOd()[v].c)u.push(1)
return u.length},
gbpO(){var w=this.ghp(0)
return w.gAg()==null?"Elder":B.a.i(w.gAg().b)},
Y(){this.a5()
this.auc()},
t(){var w,v=this
v.gqT().t()
v.f.t()
w=v.Nq$
w===$&&A.d()
w.t()
w=v.qA$
w.W$=$.ay()
w.V$=0
v.bAl()},
cS8(){var w=this
w.l(new C.bWO(w))
w.gqT().XC(w.gOd()[w.x].a)},
MB(d){var w,v=this,u=!0
if(v.Q)if(!v.as){u=v.gqT()
w=u.d
u=u.c
u=w<u.length||v.w.length>v.x}if(u)return
v.w.push(d)
u=v.qA$.a
v.ax=u
v.ay=u+1
v.l(new C.bWM())
A.cE(B.hC,new C.bWN(v))},
buc(){var w=this.gasx(0)/this.gOd().length*100
if(w>=90)return D.fiu
if(w>=75)return D.fgb
if(w>=60)return D.f6a
if(w>=45)return D.f9P
return D.f0l},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.as)return n.cA2()
w=A.bS(0,new A.dU(A.b5(m,m,m,new C.bwN(n,n.qA$),B.az),m),0,0,0)
if(!n.Q){v=D.r4.j(0.96)
u=A.o(20)
t=A.K(B.d0,B.r,3)
u=A.q(m,A.w(A.a([A.c("Elder "+n.gbpO()+" is your teacher. Ten questions about the family are written on the board. Answer each one; the marks come at the end.",m,m,m,m,m,m,D.b_p,B.K,m,m),B.T,C.uQ("Start the test",n.gCY(),B.d0,B.jo,D.fQ)],x.p),B.l,m,B.e,B.P,0,B.p),B.f,m,m,new A.p(v,m,t,u,m,m,B.m),m,m,m,m,B.bD,m,m,m)
v=u}else{v=n.x
u=n.gOd()
v=A.c("Question "+(v+1)+" of "+u.length,m,m,m,m,m,m,D.b_r,m,m,m)
if(n.Q){t=n.gqT()
t=t.d<t.c.length}else t=!1
if(t)u=D.fEY
else{t=n.x
s=A.a([],x.p)
for(r=0;q=u[n.x].b,r<q.length;++r){p=new A.aO(10,10)
o=new A.ax(D.Cy,4,B.r,-1)
s.push(A.aA(m,A.q(m,A.c(q[r],m,m,m,m,m,m,D.fQm,B.K,m,m),B.f,m,D.ahd,new A.p(D.blc,m,new A.bE(o,o,o,o),new A.bc(p,p,p,p),m,m,B.m),m,m,m,m,B.PQ,m,m,m),B.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.bWP(n,r),m,m,m,m,m,m,!1,B.a4))}u=A.bV(B.fN,s,B.bp,new A.b9("o"+t,x.W),8,8)}u=A.w(A.a([v,B.aj,A.p1(u,B.nm,A.ql(),B.b0,B.b0,A.Ms())],x.p),B.l,m,B.e,B.P,0,B.p)
v=u}return new C.u2("Village School",new A.am(B.a0,m,B.ac,B.t,A.a([w,A.ao(10,v,m,m,10,10,m,m)],x.p),m),B.fi,m)},
cA2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.buc(),g=A.a([],x.t)
for(w=j.w,v=0;v<w.length;++v)if(w[v]!==j.gOd()[v].c)g.push(v)
u=A.o(22)
t=A.K(B.d0,B.r,4)
s=A.c(j.a.c.b,i,i,i,i,i,i,D.fV_,B.K,i,i)
r=A.c("Signed by Elder "+j.gbpO(),i,i,i,i,i,i,D.fTB,i,i,i)
q=x.p
p=A.a([A.c(h.a,i,i,i,i,i,i,D.fYX,i,i,i),D.eSM],q)
o=A.c(h.b,i,i,i,i,i,i,D.h_X,i,i,i)
n=j.gasx(0)
m=j.gOd()
u=A.q(i,A.w(A.a([D.hbz,B.at,s,r,B.T,new A.am(B.z,i,B.ac,B.t,p,i),o,B.aj,A.c(""+n+" of "+m.length+" right",i,i,i,i,i,i,D.aec,i,i,i),B.N,D.awf],q),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(D.r4,i,t,u,i,i,B.m),i,i,i,i,B.f8,i,i,i)
t=j.y
s=j.z
if(s===0)s=t
s=A.a([u,B.aA,new C.J7(t,s,j.at,i)],q)
if(g.length!==0){u=A.a([B.aN,D.hrS,B.N],q)
for(t=g.length,l=0;l<g.length;g.length===t||(0,A.I)(g),++l){v=g[l]
r=new A.aO(14,14)
k=new A.ax(B.bz,1,B.r,-1)
p=m[v]
u.push(A.q(i,A.w(A.a([A.c(p.a,i,i,i,i,i,i,B.ha,i,i,i),B.at,A.c("You said: "+p.b[w[v]],i,i,i,i,i,i,D.fWe,i,i,i),A.c(p.d,i,i,i,i,i,i,D.fYy,i,i,i)],q),B.B,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.dA,i,new A.bE(k,k,k,k),new A.bc(r,r,r,r),i,i,B.m),i,i,i,B.cA,B.bg,i,i,i))}B.d.u(s,u)}s.push(B.aA)
s.push(A.at(C.uQ("Back to the games",new C.bWI(j),B.d0,B.k1,D.fQ),i,i,i))
return new C.u2("Village School",A.ck(s,i,i,B.bR,i,i,B.ah,!1),B.fi,i)}}
C.bwN.prototype={
a6(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.b,d=e.qA$.a
a0.xU(e.f.NZ(a1))
w=C.htS(a1)
v=a0.c
J.bs(v.save())
v.translate(w.a,w.b)
a0.bU(0,w.c)
if(e.Q){u=e.gqT()
t=u.d<u.c.length}else t=!1
for(s=0;s<2;++s){u=D.d4F[s]-6
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=D.Hh.gp(0)
a0.aF(new A.a5(u,340,u+12,450),r)}u=A.bx(D.ac6.ct(10),B.im)
$.U()
r=A.M()
r.r=D.Cy.gp(0)
a0.aq(u,r)
r=A.bx(D.ac6,B.iF)
u=A.M()
u.san(A.jU(new A.m(30,96),new A.m(420,346),D.dqO,f,B.w,f))
a0.aq(r,u)
q=new A.dZ()
q.cP(2)
for(p=0;p<18;++p){u=q.ah()
r=q.ah()
o=q.ah()
o=A.c1(new A.m(30+u*390,96+r*250),8+q.ah()*14,30+o*60)
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=B.c.j(0.025).gp(0)
a0.c5(o,r)}u=A.M()
u.r=K.alO.gp(0)
a0.aF(new A.a5(30,354,420,362),u)
u=A.M()
u.r=B.aT.gp(0)
a0.aF(D.fwb,u)
u=A.M()
u.r=B.bO.gp(0)
a0.aF(D.fwf,u)
u=A.bx(D.fw5,B.hv)
r=A.M()
r.r=D.a0p.gp(0)
a0.aq(u,r)
n=B.h.D((d-e.ax)/0.7,0,1)
if(e.Q){u=e.gqT().gbqz(0)
m=A.h2(f,B.cK,f,7,f,A.cX(f,f,f,f,f,f,f,f,f,D.h2j,u+(t?"|":"")),B.a8,B.cb,f,B.e8,B.cc)
m.nP(346)
J.bs(v.save())
u=A.hE(D.ac6)
r=$.lf()
v.clipRect(u,r[1],!0)
u=n<1
if(u&&e.w.length>e.x)v.clipRect(A.hE(new A.a5(30+390*n,96,420,346)),r[1],!0)
m.a6(a0,new A.m(52,118))
v.restore()
if(n>0&&u){u=30+390*n-20
r=126+40*Math.sin(n*9)
r=A.bx(new A.a5(u,r,u+40,r+90),B.h9)
u=A.M()
u.r=D.bBA.gp(0)
a0.aq(r,u)}}else{m=A.h2(f,B.cK,f,f,f,D.fMK,B.K,B.cb,f,B.e8,B.cc)
m.nP(340)
m.a6(a0,new A.m(55,176))}if(t)for(u=d*1.2,r=d*3,p=0;p<8;++p){l=B.h.F(u+p/8,1)
o=B.n.F(e.gqT().d*9,310)
k=Math.sin(p+r)
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=B.c.j(0.7*(1-l)).gp(0)
a0.P(new A.m(70+o+k*6,166+l*70),1.6,j)}u=e.ghp(0).gAg()
i=(u==null?f:u.c)===D.p5?1:0
h=d<e.ay
g=A.a([new A.y(470,new C.fjI(d,a0,i,t,h,D.eH2)),new A.y(520,new C.fjJ(a0,d,t)),new A.y(575,new C.fjK(a0,d,t)),new A.y(585,new C.fjL(this,a0,d,t)),new A.y(615,new C.fjM(this,t,a0,d,h))],x.E)
B.d.aZ(g,new C.fjN())
for(s=0;s<5;++s)g[s].b.$0()
v.restore()},
chi(d,e){var w,v,u,t,s,r,q,p=$.U(),o=A.a([],x.v),n=new A.aK(p.r,B.ak,null,null,o)
for(p=d.a,w=d.b,v=e*0.45,u=0;u<10;++u){t=-1.5707963267948966+u*3.141592653589793/5
s=(u&1)===0?e:v
r=p+Math.cos(t)*s
q=w+Math.sin(t)*s
if(u===0){r=new A.b0(r,q)
o.push(r)
q=n.f
if(q!=null)r.aj(q)
n.ac()}else{r=new A.aq(r,q)
o.push(r)
q=n.f
if(q!=null)r.aj(q)
n.ac()}}n.E(new A.bA())
return n},
aE(d){return!1}}
C.ao4.prototype={
R(){return new C.ao5(new C.aog(),A.S(x.S,x.i),new A.eJ(0,$.ay()),$,0,null,null)},
gd6(){return this.d}}
C.ao5.prototype={
gkZ(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hY1(w.c,w.e)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
gjc(){var w=this.z
return w===$?this.z=this.GP(0):w},
gaON(){var w,v,u,t,s=this,r=s.Q
if(r===$){w=A.a([],x.n)
v=0
for(;;){r=s.z
if(r===$){r=s.z=s.GP(0)
u=r}else u=r
if(!(v<r.length))break
t=B.d.c6(u,v)
r=s.z
w.push(450*(t+0.5)/(r===$?s.z=s.GP(0):r).length);++v}s.Q=w
r=w}return r},
GP(d){var w,v,u,t,s=this.gkZ()
if(d>=s.length)return A.a([],x.t)
w=s[d].d.length
s=J.e6(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=new A.dZ()
u.cP(this.a.e+d*7)
B.d.e_(s,u)
if(w>1){u=A.a([],x.t)
for(v=0;v<w;++v)u.push(s[v]===v?1:0)
u=B.d.eL(u,new C.bWu())===w}else u=!1
if(u){t=s[0]
s[0]=s[1]
s[1]=t}return s},
Y(){this.a5()
this.auc()},
t(){var w,v=this
v.e.t()
w=v.Nq$
w===$&&A.d()
w.t()
w=v.qA$
w.W$=$.ay()
w.V$=0
v.bAk()},
atG(d){var w,v,u,t,s,r=this,q=r.gjc().length
for(w=d*9,v=0;v<q;++v){u=r.z
t=B.d.c6(u===$?r.z=r.GP(0):u,v)
s=r.gaON()
s[v]=s[v]+(450*(t+0.5)/q-r.gaON()[v])*Math.min(1,w)}},
d8b(d){var w,v=this
if(v.at||v.ay||d<0||d>=v.gjc().length)return
w=v.y
if(w===-1){v.l(new C.bWF(v,d))
return}if(w===d){v.l(new C.bWG(v))
return}v.l(new C.bWH(v,B.d.c6(v.gjc(),v.y),d,B.d.c6(v.gjc(),d)))},
cSR(d){var w,v,u,t,s=this
if(s.at||s.ay)return
w=A.a([],x.f7)
v=0
for(;;){u=s.z
if(!(v<(u===$?s.z=s.GP(0):u).length))break
t=s.gkZ()[s.f]
u=s.z
w.push(t.e[(u===$?s.z=s.GP(0):u)[v]]===v);++v}s.l(new C.bWA(s,B.d.cF(w,new C.bWB())))},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.f
q=t.gkZ().length
w=r+1>=q?3:4
break
case 3:r=t.r
q=r===q?15:0
s=r*10+q
t.l(new C.bWC(t,s))
w=5
return A.b(C.Cj(t.a.d,s),$async$kT)
case 5:t.x=f
q=t.a
w=6
return A.b(C.Ck(q.d,q.c.a,"lineup",t.r*10),$async$kT)
case 6:t.ch=f
if(t.c!=null)t.l(new C.bWD())
w=1
break
case 4:t.l(new C.bWE(t))
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.ay){w=A.at(A.c(""+l.r+" of "+l.gkZ().length+" lines right",k,k,k,k,k,k,B.qG,k,k,k),k,k,k)
v=l.w
u=l.x
if(u===0)u=v
return new C.u2("Line Up",A.ck(A.a([D.ai6,w,B.aN,new C.J7(v,u,l.ch,k),B.aN,A.at(C.uQ("Back to the games",new C.bWw(d),B.d0,B.k1,D.fQ),k,k,k)],x.p),k,k,B.ad,k,k,B.ah,!1),B.fi,k)}w=A.a([],x.t)
for(t=0;v=l.gkZ(),t<v[l.f].d.length;++t)w.push(t)
B.d.aZ(w,new C.bWx(l))
u=A.bS(0,A.cg(new C.bWy(l)),0,0,0)
s=l.f
r=A.c("Round "+(s+1)+" of "+v.length,k,k,k,k,k,k,D.b_r,k,k,k)
s=v[s]
q=x.p
s=A.ao(k,A.w(A.a([r,A.c(s.a,k,k,k,k,k,k,D.fVs,B.K,k,k),A.c(s.b,k,k,k,k,k,k,D.fXN,B.K,k,k)],q),B.l,k,B.e,B.i,0,B.p),k,k,12,12,4,k)
r=A.a([],q)
if(l.at){p=B.v.j(0.7)
o=A.o(16)
n=l.ax
m=A.K(n?D.m_:G.nR,B.r,2)
r.push(A.q(k,A.c(n?"Yes! That is the right line. The whole village cheers.":"Not quite. The right line is: "+new A.O(w,new C.bWz(l),x.cM).aL(0,", then ")+".",k,k,k,k,k,k,D.h__,k,k,k),B.f,k,k,new A.p(p,k,m,o,k,k,B.m),k,k,k,B.d2,B.bg,k,k,1/0))}if(!l.at)r.push(C.uQ("That is my line!",l.gcSQ(l),B.d0,B.h6,D.fQ))
else{w=l.f+1>=v.length?"See my result":"Next family"
r.push(C.uQ(w,l.gqM(l),B.d0,B.jI,D.fQ))}return new C.u2("Line Up",new A.am(B.a0,k,B.ac,B.t,A.a([u,s,A.ao(12,A.w(r,B.l,k,B.e,B.P,0,B.p),k,k,12,12,k,k)],q),k),B.fi,k)}}
C.bn5.prototype={
a6(c7,c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=this.b,c6=c5.qA$.a
c7.xU(c5.e.NZ(c8))
w=C.htS(c8)
v=c7.c
J.bs(v.save())
v.translate(w.a,w.b)
c7.bU(0,w.c)
u=c5.gjc().length
t=$.U().r
s=x.v
r=new A.aK(t,B.ak,c4,c4,A.a([],s))
r.E(new A.b0(10,470))
r.E(new A.co(225,500,440,470))
q=A.M()
q.r=D.a0p.gp(0)
q.b=B.ae
q.c=4
c7.ae(r,q)
for(q=c6*3,p=0;p<12;++p){o=30+p*36
n=470+30*Math.sin(3.141592653589793*(o-10)/430)*0.95
m=Math.sin(q+p)
l=A.a([],s)
k=new A.aK(t,B.ak,c4,c4,l)
l.push(new A.b0(o,n))
k.ac()
m=new A.aq(o+16,n+6+m*3)
l.push(m)
j=k.f
if(j!=null)m.aj(j)
k.ac()
m=new A.aq(o,n+20)
l.push(m)
j=k.f
if(j!=null)m.aj(j)
k.ac()
m=new A.bA()
l.push(m)
l=k.f
if(l!=null)m.aj(l)
k.ac()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=[B.d0,G.nR,D.m_,B.aH][B.n.F(p,4)].gp(0)
c7.ae(k,m)}this.b4K(c7,"OLDEST",D.eI0,B.d0)
this.b4K(c7,"YOUNGEST",D.eHt,B.bf)
t=A.bx(D.fw_,B.h9)
s=A.M()
s.r=D.Hh.gp(0)
c7.aq(t,s)
s=A.bx(D.fvZ,B.iF)
t=A.M()
t.r=D.Cy.gp(0)
c7.aq(s,t)
i=c6<c5.CW
h=c6<c5.cx
g=u>=5?0.92:1.12
t=A.a([],x.t)
for(f=0;f<u;++f)t.push(f)
B.d.aZ(t,new C.dz9())
for(s=t.length,q=440/u-8,m=c6*10,l=!i,k=c5.as,j=c6*9,e=c6*8,d=c6*12,a0=0;a0<t.length;t.length===s||(0,A.I)(t),++a0){f=t[a0]
a1=c5.z
a2=B.d.c6(a1===$?c5.z=c5.GP(0):a1,f)
o=c5.gaON()[f]
a3=c5.y===f
a4=a3?Math.abs(Math.sin(j))*10:0
a5=k.h(0,f)
if(a5!=null&&c6<a5)a4+=Math.sin((1-(a5-c6)/0.5)*3.141592653589793)*14
a6=c5.at&&c5.gkZ()[c5.f].e[f]===a2
a7=c5.at&&!c5.ax&&!a6
a8=c5.gkZ()
a9=a8[c5.f].c
b0=a9.length>f?a9[f]:f
if(l)b1=c5.at&&a6
else b1=!0
b2=Math.max(0,Math.sin(m+f))
if(a3){$.U()
a9=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a9.r=B.d0.j(0.22+0.1*Math.sin(e)).gp(0)
c7.P(new A.m(o,520),54,a9)}a9=D.duY[B.n.F(b0,6)]
if(b1)b3=1
else b3=a7?-0.4:0.35
if(b1)b4=0.4+0.4*b2
else b4=h&&a7?0.5:0
if(h&&a7)b5=1
else b5=a3?0.6:0
b6=b1?0.5:0
b7=a7?Math.sin(d)*0.5:0
b8=b1?a4+b2*8:a4
if(b1)b9=new A.m(-3-b2*8,-56)
else b9=a3?D.eK7:c4
if(b1)c0=new A.m(3+b2*8,-56)
else if(h&&a7)c0=D.aPR
else c0=a3?new A.m(30,-104+Math.sin(e)*5):c4
C.TG(c7,new A.m(o,612),b8,b5,(225-o)/225*0.5,-0.3,b9,c0,D.KU,a9,b4,0,g,b3,b6,c6,b7)
a8=a8[c5.f].d[f]
c1=new A.iV(new A.eI(a8,c4,c4,B.cW,c4,c4,c4,c4,c4,c4,D.fT5),B.a8,B.cb,new A.k3(1),"\u2026",c4,1,c4,B.cc,c4,B.cK)
c1.nP(q)
c2=A.bx(A.c1(new A.m(o,650),24,c1.b.c+16),B.h9)
$.U()
a8=new A.ar(B.V,B.S,B.X,B.Y,B.W)
if(a6)a9=B.iQ
else a9=a7?B.tE:D.r4
a8.r=a9.gp(0)
c7.aq(c2,a8)
a8=new A.ar(B.V,B.S,B.X,B.Y,B.W)
if(a6)a9=D.m_
else a9=a7?G.nR:D.lZ
a8.r=a9.gp(0)
a8.b=B.ae
a8.c=2
c7.aq(c2,a8)
a8=c1.b
a9=a8.c
a8=a8.a.c
c1.a6(c7,new A.m(o-a9/2,650-a8.gb5(a8)/2))
c3=new A.iV(new A.eI(""+(a2+1),c4,c4,B.cW,c4,c4,c4,c4,c4,c4,D.fTp),B.a8,B.cb,new A.k3(1),c4,c4,c4,c4,B.cc,c4,B.cK)
c3.eO()
c3.a6(c7,new A.m(o-c3.b.c/2,668))}if(i)for(c5=c6*2,t=c6*120,s=c6*4,p=0;p<26;++p){o=B.h.F(p*53+Math.sin(c5+p)*20,450)
q=B.h.F(t+p*37,420)
J.bs(v.save())
v.translate(o,140+q)
v.rotate((s+p)*180/3.141592653589793,0,0)
q=A.c1(B.J,4,8)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=[B.d0,G.nR,D.m_,B.aH,B.c][B.n.F(p,5)].gp(0)
c7.aF(q,m)
v.restore()}v.restore()},
b4K(d,e,f,g){var w,v,u=null,t=A.h2(u,B.cK,u,u,u,A.cX(u,u,u,u,u,u,u,u,u,A.l(u,u,g,u,u,u,u,u,u,u,u,13,u,u,B.u,u,u,!0,u,2,u,u,u,K.Ez,u,u),e),B.a8,B.cb,u,B.e8,B.cc)
t.eO()
w=t.b
v=w.c
w=w.a.c
t.a6(d,f.aH(0,new A.m(v/2,w.gb5(w)/2)))},
aE(d){return!1}}
C.a3A.prototype={
a9(){return"_Trip."+this.b}}
C.ao0.prototype={
R(){return new C.ao1(D.Zg,new A.eJ(0,$.ay()),$,0,null,null)},
gd6(){return this.d}}
C.ao1.prototype={
gEz(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bIb(w.c,8,w.e,!1)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.NR(v.a.c)
v.e!==$&&A.bF()
v.e=w
u=w}return u},
gqT(){var w=this.f
return w===$?this.f=new C.aNw(new C.bWg(this)):w},
gVw(){var w=this.ghp(0)
return w.gAg()==null?"Grandma":B.a.i(w.gAg().b)},
Y(){this.a5()
this.auc()},
t(){var w,v=this
v.gqT().t()
w=v.Nq$
w===$&&A.d()
w.t()
w=v.qA$
w.W$=$.ay()
w.V$=0
v.bAj()},
atG(d){var w,v,u,t=this
if(t.r!==D.afT)return
w=B.dS.aC(0,B.h.D((t.cy+=d)/t.db,0,1))
v=t.cx
t.CW=v+520*w
if(t.cy>=t.db){t.CW=v+520
v=t.w
u=t.gEz()
if(v+1>=u.length){t.r=D.afU
t.Yz()}else{++t.w
t.ay=!1
t.r=D.Zh
t.gqT().XC(u[t.w].a)}if(t.c!=null)t.l(new C.bWe())}},
Yz(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$Yz=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.gqT().XC("Karibu! Welcome home, my child. You answered every stop, and the whole family is proud of you. Come, sit, the food is ready.")
t=u.x
s=u.gEz().length
r=C.bKu(t,u.z,s)
u.as=r
w=2
return A.b(C.Cj(u.a.d,r),$async$Yz)
case 2:u.at=e
s=u.a
w=3
return A.b(C.Ck(s.d,s.c.a,"journey",u.x*10),$async$Yz)
case 3:u.ch=e
if(u.c!=null)u.l(new C.bW8())
return A.h(null,v)}})
return A.i($async$Yz,v)},
bvw(){this.aXF()},
aXF(){var w=this
w.cx=w.CW
w.cy=0
w.db=w.ay?3.4:2.6
w.r=D.afT
if(w.c!=null)w.l(new C.bW9())},
MB(d){var w,v,u,t,s=this
if(s.r!==D.Zh)return
w=s.gEz()
v=d===w[s.w].c
if(v){++s.x
u=++s.y
s.z=Math.max(s.z,u)}else{s.y=0
s.ay=!0}s.l(new C.bWd(s,d,v))
u=s.gqT()
t=s.w
u.XC(v?"Hongera! "+w[t].d+" Beep beep, off you go!":"Pole, the tyre is flat! Listen: "+w[t].d+" We will limp on slowly.")},
cY5(){if(this.r!==D.C6)return
this.aXF()},
C(d){var w,v,u,t=this,s=null,r=A.bS(0,new A.dU(A.b5(s,s,s,new C.bmv(t,t.qA$),B.az),s),0,0,0),q=x.p,p=A.a([],q)
for(w=0;w<=t.gEz().length;++w){v=t.w
if(w<v||t.r===D.afU)v=B.d0
else v=w===v?B.c:B.aS
u=new A.aO(4,4)
p.push(new A.bu(1,B.b9,A.q(s,s,B.f,s,s,new A.p(v,s,s,new A.bc(u,u,u,u),s,s,B.m),s,7,s,B.xl,s,s,s,s),s))}p.push(B.b5)
p.push(D.hdg)
return new C.u2("Safari Journey",new A.am(B.a0,s,B.ac,B.t,A.a([r,A.ao(s,A.A(p,B.l,s,B.e,B.i,0,s,s),s,s,12,12,2,s),A.ao(10,t.crv(),s,s,10,10,s,s)],q),s),B.fi,s)},
crv(){var w,v,u,t,s,r,q,p,o=this,n=null,m=new C.bWc(o),l=D.r4.j(0.96),k=A.o(22),j=A.K(B.d0,B.r,3)
switch(o.r.a){case 0:w=A.w(A.a([A.c("A long drive to the village of Elder "+o.gVw()+". At every stop a villager asks you something about the family. Answer well and the bus flies. Get it wrong and a tyre goes flat!",n,n,n,n,n,n,D.b_p,B.K,n,n),B.T,C.uQ("Start the journey",o.gbvv(),B.d0,D.bWF,D.fQ)],x.p),B.l,n,B.e,B.P,0,B.p)
break
case 3:w=D.bhR
break
case 1:w=o.w
v=o.gEz()
w=m.$1("Stop "+(w+1)+" of "+v.length+" \xb7 a villager asks")
u=x.p
t=A.a([],u)
for(s=0;r=v[o.w].b,s<r.length;++s){q=new A.aO(14,14)
p=new A.ax(D.lZ,2.5,B.r,-1)
t.push(A.aA(n,A.q(n,A.c(r[s],n,n,n,n,n,n,D.aZI,B.K,n,n),B.f,n,D.ahl,new A.p(D.an0,n,new A.bE(p,p,p,p),new A.bc(q,q,q,q),n,n,B.m),n,n,n,n,B.xg,n,n,n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.bWa(o,s),n,n,n,n,n,n,!1,B.a4))}w=A.w(A.a([w,B.N,A.bV(B.bE,t,B.bp,n,8,8)],u),B.B,n,B.e,B.P,0,B.p)
break
case 2:w=m.$1(o.ax?"The villager cheers":"A flat tyre!")
v=o.w+1>=o.gEz().length?"Drive home":"Drive on"
v=A.w(A.a([w,B.N,new A.bK(B.a9,n,n,C.uQ(v,o.gcY4(),B.d0,B.jI,D.fQ),n)],x.p),B.B,n,B.e,B.P,0,B.p)
w=v
break
case 4:w=A.a([m.$1("Elder "+o.gVw()),B.N,A.c(""+o.x+" of "+o.gEz().length+" right  \xb7  +"+o.as+" \u2b50",n,n,n,n,n,n,D.b_0,n,n,n)],x.p)
v=o.at
if(v>0){v=C.aTH(v)
u=C.aTH(o.at)
t=o.at
r=o.ch?" \xb7 \ud83c\udfc6 new record!":""
w.push(A.c(v.b+" "+u.a+" \xb7 "+t+" stars"+r,n,n,n,n,n,n,D.aec,n,n,n))}w.push(B.N)
w.push(A.at(C.uQ("Back to the games",new C.bWb(o),B.d0,B.k1,D.fQ),n,n,n))
w=A.w(w,B.B,n,B.e,B.P,0,B.p)
break
default:w=n}return A.q(n,w,B.f,n,n,new A.p(l,n,j,k,D.aGT,n,B.m),n,n,n,n,B.bg,n,n,n)}}
C.bmv.prototype={
a6(d3,d4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=this.b,c5=c4.qA$.a,c6=d4.a,c7=d4.b,c8=c4.CW,c9=c4.gEz(),d0=B.h.D(c8/(520*(c9.length+1)),0,1),d1=c4.r===D.afT,d2=c7*0.5
c8=A.ap(D.bmK,D.bxJ,d0)
c8.toString
w=A.ap(D.a_C,G.aky,d0)
w.toString
v=A.ap(B.v_,D.bw2,d0)
v.toString
$.U()
u=A.M()
t=x.O
u.san(A.jU(B.J,new A.m(0,d2),A.a([c8,w,v],t),G.a6B,B.w,c3))
d3.aF(new A.a5(0,0,0+c6,0+c7),u)
s=new A.m(c6*(0.15+0.7*d0),d2*(0.28+0.45*d0*d0))
u=A.M()
u.san(A.wI(s,60,A.a([D.bws,B.L],t),c3,B.w,c3,c3,0))
d3.P(s,60,u)
u=A.M()
u.r=B.H2.gp(0)
d3.P(s,22,u)
for(c8=c5*4,w=c6+240,v=c7*0.06,r=0;r<5;++r){q=B.h.F(r*190-c4.CW*0.06-c8,w)-120
p=v+B.n.F(r,3)*22
for(o=0;o<4;++o){n=D.dMe[o]
$.U()
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=B.c.j(0.75).gp(0)
d3.P(new A.m(q+n.a,p+n.b),18,u)}}for(w=d0*0.7,v=d2+4,u=d2-16,m=x.v,l=0;l<2;++l){k=$.U()
j=A.a([],m)
i=new A.aK(k.r,B.ak,c3,c3,j)
j.push(new A.b0(0,v))
i.ac()
for(k=u-l*12,h=0.12+l*0.1,g=70+l*30,f=14-l*3,q=0;q<=c6;q+=6){e=new A.aq(q,k+Math.sin((q+c4.CW*h)/g)*f)
j.push(e)
d=i.f
if(d!=null)e.aj(d)
i.ac()}k=new A.aq(c6,v)
j.push(k)
j=i.f
if(j!=null)k.aj(j)
i.ac()
$.U()
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=A.ap(l===0?D.blf:D.bAY,D.bqt,w).gp(0)
d3.ae(i,k)}for(w=d2+2,r=0;r<8;++r)this.chj(d3,new A.m(B.h.F(B.h.F(r*300-c4.CW*0.5,2400)+2400,2400)-150,w),(r&1)===0,d0)
$.U()
w=A.M()
v=A.ap(D.am7,D.Hw,d0)
v.toString
w.san(A.jU(new A.m(0,d2),new A.m(0,c7),A.a([v,D.bwu],t),c3,B.w,c3))
d3.aF(new A.a5(0,d2,c6,c7),w)
a0=c7*0.56
a1=c7*0.66
w=A.M()
w.r=D.bpH.gp(0)
d3.aF(new A.a5(0,a0,c6,a1),w)
w=A.M()
w.r=D.bAz.gp(0)
d3.aF(new A.a5(0,a0-3,c6,a0),w)
for(q=-B.h.F(c4.CW,70),w=(a0+a1)/2-2,v=w+4;q<c6;q+=70){u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=K.Oe.gp(0)
d3.aF(new A.a5(q,w,q+36,v),u)}for(w=a0-6,v=w-36,u=v+36,t=w-34,k=c6*0.62,j=c6+160,h=c5*3,g=c5*6,f=w+40,e=w-20,d=e+20,a2=w-56,a3=a2+56,a4=w-66,a5=a4+20,a6=w-72,r=0;a7=c9.length,r<=a7;r=a8){a8=r+1
q=k+a8*520-c4.CW
if(q<-160||q>j)continue
a7=r===a7
a9=q+40
b0=a9-26
b1=$.U()
b2=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b2.r=D.bkU.gp(0)
d3.aF(new A.a5(b0,v,b0+52,u),b2)
b2=A.a([],m)
b1=new A.aK(b1.r,B.ak,c3,c3,b2)
b2.push(new A.b0(a9-36,t))
b1.ac()
b0=new A.aq(a9,a6)
b2.push(b0)
b3=b1.f
if(b3!=null)b0.aj(b3)
b1.ac()
b0=new A.aq(a9+36,t)
b2.push(b0)
b3=b1.f
if(b3!=null)b0.aj(b3)
b1.ac()
b0=new A.bA()
b2.push(b0)
b2=b1.f
if(b2!=null)b0.aj(b2)
b1.ac()
b0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b0.r=D.byC.gp(0)
d3.ae(b1,b0)
b0=a9-6
b1=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b1.r=D.fQ.gp(0)
d3.aF(new A.a5(b0,e,b0+12,d),b1)
b4=q-36
b1=b4-2
b0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b0.r=D.Hh.gp(0)
d3.aF(new A.a5(b1,a2,b1+4,a3),b0)
b0=b4-30
b5=A.bx(new A.a5(b0,a4,b0+60,a5),B.jM)
b0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b0.r=D.bC6.gp(0)
d3.aq(b5,b0)
b0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b0.r=D.Cy.gp(0)
b0.b=B.ae
b0.c=2
d3.aq(b5,b0)
b6=a7?"HOME":"STOP "+a8
b7=new A.iV(new A.eI(b6,c3,c3,B.cW,c3,c3,c3,c3,c3,c3,D.fRu),B.a8,B.cb,new A.k3(1),c3,c3,c3,c3,B.cc,c3,B.cK)
b7.eO()
b0=b7.b
b1=b0.c
b0=b0.a.c
b7.a6(d3,new A.m(b4-b1/2,a2-b0.gb5(b0)/2))
if(a7)b8=c4.r===D.afU
else if(r===c4.w){b0=c4.r
b0=b0===D.Zh||b0===D.C6
b8=b0}else b8=!1
if(a7){b0=c4.ghp(0).gAg()
b9=(b0==null?c3:b0.c)===D.p5?1:0}else b9=[0,3,6,7,2,1,4,5][B.n.F(r,8)]
b0=c4.gqT()
c0=b0.d<b0.c.length&&b8
c1=b8&&c4.r===D.C6
b0=c0?C.hU5(c5,r):0
if(c1)b1=c4.ax?1:-0.3
else b1=a7&&b8?1:0.4
b2=b8&&c4.r===D.Zh?0.4:0
b3=c1&&c4.ax?0.5:0
if(a7&&b8)a7=new A.m(40,-110+Math.sin(g)*10)
else a7=c0?new A.m(44+Math.sin(h)*8,-66+Math.sin(c8)*10):c3
C.TG(d3,new A.m(q+4,f),0,b2,-0.8,-0.2,c3,a7,new A.m(q-200,w),b9,b0,0,0.85,b1,b3,c5+r,-0.3)}c9=c6*0.28
this.bML(d3,new A.m(c9,a1-6),c5,d1,d4)
if(d1)for(w=c5*1.6,v=c9-90,u=a1-10,r=0;r<7;++r){c2=B.h.F(w+r/7,1)
$.U()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.bA_.j(0.5*(1-c2)).gp(0)
d3.P(new A.m(v-c2*70,u-c2*18),6+c2*16,t)}if(c4.ay&&c4.r!==D.Zg)for(w=c5*1.2,v=c9+62,u=a1-40,r=0;r<5;++r){c2=B.h.F(w+r/5,1)
t=Math.sin(r+c8)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=B.c.j(0.5*(1-c2)).gp(0)
d3.P(new A.m(v+t*5,u-c2*50),4+c2*10,m)}if(c4.r===D.C6&&c4.ax){b7=A.h2(c3,B.cK,c3,c3,c3,A.cX(c3,c3,c3,c3,c3,c3,c3,c3,c3,A.l(c3,c3,B.d0,c3,c3,c3,c3,c3,c3,c3,c3,24,c3,c3,B.u,c3,c3,!0,c3,c3,c3,c3,c3,A6.JN,c3,c3),"BEEP BEEP!"),B.a8,B.cb,c3,B.e8,B.cc)
b7.eO()
b7.a6(d3,new A.m(c9-b7.b.c/2+40,a0-96-Math.abs(Math.sin(c5*9))*6))}},
chj(d,e,f,g){var w,v,u,t,s,r,q,p,o=A.ap(D.bvX,D.bp_,g)
o.toString
if(f){w=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
v=e.a
u=e.b
w.E(new A.b0(v-16,u))
t=u-36
s=u-56
w.E(new A.co(v-9,t,v-7,s))
w.E(new A.aq(v+7,s))
w.E(new A.co(v+9,t,v+16,u))
w.E(new A.bA())
t=A.M()
t.r=D.a0X.gp(0)
d.ae(w,t)
for(w=v+0,t=u+-54,s=u+-72,u+=-76,r=0;r<4;++r){q=D.d8U[r]
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=D.a0X.gp(0)
p.c=4
p.d=B.bH
d.ag(new A.m(w,t),new A.m(v+q*24,s),p)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=o.gp(0)
d.P(new A.m(v+q*26,u),10,p)}}else{w=e.a_(0,D.eK4)
$.U()
v=A.M()
v.r=D.bkW.gp(0)
v.c=4
d.ag(e,w,v)
v=A.c1(e.a_(0,D.eK5),16,60)
w=A.M()
w.r=o.gp(0)
d.c5(v,w)}},
bML(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5?Math.sin(a4*22)*1.6:Math.sin(a4*2)*0.4,d=this.b,a0=d.ay&&d.r!==D.Zg?0.045:0,a1=a2.c
J.bs(a1.save())
a1.translate(a3.a,a3.b+e)
a2.jC(0,a0)
for(w=0;w<2;++w){v=D.dDy[w]
u=d.ay&&d.r!==D.Zg&&v>0
J.bs(a1.save())
a1.translate(v,-4+(u?4:0))
t=u?15:18
$.U()
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.bAP.gp(0)
a2.P(B.J,t,s)
a1.rotate(d.CW/18*180/3.141592653589793,0,0)
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.bsE.gp(0)
a2.P(B.J,9,s)
for(r=0;r<4;++r){t=r*3.141592653589793/2
s=Math.cos(t)
t=Math.sin(t)
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=B.bl.gp(0)
q.c=2
a2.ag(B.J,new A.m(s*9,t*9),q)}a1.restore()}p=A.rp(D.fwo,B.h9,B.h9,B.ib,B.hV)
$.U()
t=A.M()
t.san(A.jU(D.eG8,B.ab_,D.dsg,G.a6B,B.w,f))
a2.aq(p,t)
for(o=0;o<20;++o){t=-100+o*10
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.dlD[B.n.F(o,4)].gp(0)
a2.aF(new A.a5(t,-26,t+10,-19),s)}n=d.r===D.C6&&d.ax
m=[2,3,4,5]
for(t=a4*10,o=0;o<4;++o){s=-88+o*38
q=s+32
l=new A.a5(s,-66,q,-36)
J.bs(a1.save())
a1.clipRRect(A.n1(A.bx(l,B.pt)),$.mI(),!0)
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=D.a_C.gp(0)
a2.aF(l,k)
k=m[o]
j=n?1:0.35
i=n?0.5:0
h=d.ay&&d.r===D.C6?1:0
g=n?Math.max(0,Math.sin(t+o))*6:0
C.TG(a2,new A.m(s+(q-s)/2,-10),g,h,0.5,-0.2,f,f,D.aPI,k,i,0,0.4,j,0,a4,0)
a1.restore()
j=A.bx(l,B.pt)
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.r=D.an2.gp(0)
i.b=B.ae
i.c=2
a2.aq(j,i)}d=A.bx(D.WB,B.pt)
t=A.M()
t.r=D.a_C.gp(0)
a2.aq(d,t)
J.bs(a1.save())
a1.clipRRect(A.n1(A.bx(D.WB,B.pt)),$.mI(),!0)
C.TG(a2,new A.m(D.WB.gbE().a,-10),0,0,0.7,-0.1,f,f,D.aPI,6,0,0,0.4,0.5,0,a4,0)
a1.restore()
t=A.bx(D.WB,B.pt)
d=A.M()
d.r=D.an2.gp(0)
d.b=B.ae
d.c=2
a2.aq(t,d)
d=A.M()
d.r=Aq.CZ.gp(0)
a2.P(D.eIg,4,d)
d=A.M()
d.r=D.Hh.gp(0)
a2.aF(D.fxx,d)
for(w=0;w<3;++w){v=D.dDA[w]
d=A.bx(new A.a5(v,-96,v+28,-79),B.jM)
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.Hw.gp(0)
a2.aq(d,t)}a1.restore()},
aE(d){return!1}}
C.aE_.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bk1.prototype={}
C.aE1.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bk2.prototype={}
C.aE2.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bk3.prototype={}
C.a8a.prototype={
C(d){var w=null
return new A.a4(1/0,this.c,A.b5(w,w,w,new C.bmC(w),B.az),w)}}
C.bmC.prototype={
a6(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a0.b,e=f*1.1
for(w=a0.a,v=e+0.5,u=0+f,t=e*0.15,s=f/2,r=e/2,q=f*0.8,p=e*0.85,o=x.v,f*=0.2,n=0,m=0;m<w;m+=e){l=D.dBk[B.n.F(n,6)]
k=$.U()
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=l.gp(0)
d.aF(new A.a5(m,0,m+v,u),j)
if(B.n.F(n,3)===0){j=A.a([],o)
i=new A.aK(k.r,B.ak,null,null,j)
k=m+r
j.push(new A.b0(k,f))
i.ac()
h=new A.aq(m+p,s)
j.push(h)
g=i.f
if(g!=null)h.aj(g)
i.ac()
k=new A.aq(k,q)
j.push(k)
h=i.f
if(h!=null)k.aj(h)
i.ac()
k=new A.aq(m+t,s)
j.push(k)
h=i.f
if(h!=null)k.aj(h)
i.ac()
k=new A.bA()
j.push(k)
j=i.f
if(j!=null)k.aj(j)
i.ac()
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=B.c.j(0.85).gp(0)
d.ae(i,k)}++n}},
aE(d){return!1}}
C.u2.prototype={
C(d){var w=null,v=x.p,u=A.a([A.aI(w,w,w,w,B.RU,w,w,w,new C.bW7(d),w,w,w,w,w,w),A.E(A.c(this.c,w,1,B.a2,w,w,w,D.fOF,w,w,w),1)],v)
B.d.u(u,this.e)
return A.c5(w,D.a_m,A.q(w,A.bl(!0,A.w(A.a([D.cbW,new A.C(D.bNh,A.A(u,B.l,w,B.e,B.i,0,w,w),w),A.E(this.d,1)],v),B.l,w,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),B.f,w,w,D.bd4,w,w,w,w,w,w,w,w),w,!1,!1,w,w)}}
C.J7.prototype={
C(d){var w=null,v=this.d,u=C.aTH(v),t=C.iDQ(v),s=B.c.j(0.08),r=A.o(18),q=A.K(B.d0.j(0.6),B.r,1.5),p=A.a([A.c("+"+this.c+" \u2b50 Family Stars",w,w,w,w,w,w,D.fRf,w,w,w)],x.p)
if(this.e)p.push(D.eMC)
p.push(B.aj)
p.push(A.c(u.b+" "+u.a+"  \xb7  "+v+" stars",w,w,w,w,w,w,B.ha,w,w,w))
if(t!=null)p.push(new A.C(B.rn,A.c(""+(t.c-v)+" more stars for "+t.b+" "+t.a,w,w,w,w,w,w,B.BK,w,w,w),w))
return A.q(w,A.w(p,B.l,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(s,w,q,r,w,w,B.m),w,w,w,w,B.bD,w,w,w)}}
C.Xr.prototype={
R(){return new C.bps(A.S(x.N,x.S),B.n.F(Date.now(),1e5))},
d46(d){return this.f.$1(d)},
ge8(){return this.d}}
C.bps.prototype={
gUv(){var w=this.d
return w===$?this.d=this.a.c:w},
Y(){this.a5()
this.R_()},
R_(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$R_=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.bWT(u.a.d),$async$R_)
case 2:n=e
t=u.f,s=0
case 3:if(!(s<8)){w=5
break}r=D.dq7[s]
q=u.a
p=q.d
o=u.d
m=t
l=r
w=6
return A.b(C.bWS(p,(o===$?u.d=q.c:o).a,r),$async$R_)
case 6:m.n(0,l,e)
case 4:++s
w=3
break
case 5:if(u.c!=null)u.l(new C.e9T(u,n))
return A.h(null,v)}})
return A.i($async$R_,v)},
v8(d){return this.cuF(d)},
cuF(d){var w=0,v=A.j(x.H),u=this,t
var $async$v8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.a6(t,!1).c7(A.e2(new C.e9U(d),!1,null,x.H)),$async$v8)
case 2:u.r=B.n.F(Date.now(),1e5)
if(u.c!=null)u.R_()
return A.h(null,v)}})
return A.i($async$v8,v)},
gbae(){var w,v,u,t=C.NR(this.gUv()),s=A.a([],x.s)
for(w=t.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)s.push(B.a.i(w[u].b))
return s},
a4C(d){return this.cC_(d)},
cC_(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a4C=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=A.a([],x.Y)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s)r.push(d[s].ak())
w=2
return A.b(u.a.d46(r),$async$a4C)
case 2:if(u.c!=null)u.l(new C.e9V(u,r))
return A.h(null,v)}})
return A.i($async$a4C,v)},
Qi(d){return this.bVL(d)},
bVL(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Qi=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=C.hwm(t.gUv())
if(d==null){s=Date.now()
r=A.a([],x.b)
q=new C.Nz("g"+s,"",r)}else q=d
s=t.c
s.toString
r=x.fH
w=3
return A.b(A.a6(s,!1).c7(A.e2(new C.e9R(q),!1,null,r)),$async$Qi)
case 3:p=f
if(p==null){w=1
break}s=A.a([],x.c)
for(o=j.length,n=p.a,m=0;m<j.length;j.length===o||(0,A.I)(j),++m){l=j[m]
if(l.a!==n)s.push(l)}k=B.d.bn(j,new C.e9S(p))
o=s.length
B.d.ck(s,k<0?o:Math.min(k,o),p)
w=4
return A.b(t.a4C(A.cD(s,0,A.dw(2,"count",x.S),r).d7(0)),$async$Qi)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Qi,v)},
Zw(d,e){return this.bTj(0,e)},
bTj(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o
var $async$Zw=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=u.c
o.toString
w=4
return A.b(A.cf(null,null,!0,null,new C.e9Q(e),o,null,!0,!0,x.y),$async$Zw)
case 4:w=g===!0?2:3
break
case 2:o=A.a([],x.c)
for(t=C.hwm(u.gUv()),s=t.length,r=e.a,q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
if(p.a!==r)o.push(p)}w=5
return A.b(u.a4C(o),$async$Zw)
case 5:case 3:return A.h(null,v)}})
return A.i($async$Zw,v)},
acn(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=h==null,n=o?new C.e9N(this,j):h
o=o?0.55:1
w=A.ap(g,B.v,0.45)
w.toString
w=A.a([g,w],x.O)
v=A.o(20)
u=A.K(B.aS,B.r,1)
t=A.a([new A.ac(0,B.G,g.j(0.35),B.cC,12)],x.V)
s=x.p
r=A.a([A.c(d,p,p,p,p,p,p,B.Xp,p,p,p),B.aW],s)
q=A.o(10)
r.push(A.q(p,A.c(i,p,p,p,p,p,p,D.fPz,p,p,p),B.f,p,p,new A.p(B.i2,p,p,q,p,p,B.m),p,p,p,p,B.zO,p,p,p))
return A.aA(p,A.d4(A.q(p,A.w(A.a([A.A(r,B.l,p,B.e,B.i,0,p,p),B.aW,A.c(e,p,2,p,p,p,p,D.fXF,p,p,p),B.cR,A.c(f,p,3,B.a2,p,p,p,D.fQk,p,p,p)],s),B.B,p,B.e,B.i,0,B.p),B.f,p,p,new A.p(p,p,u,v,t,new A.a7(B.ax,B.aD,B.w,w,p,p),B.m),p,p,p,p,B.zE,p,p,p),o),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,!1,B.a4)},
YZ(d,e,f,g,h,i){return this.acn(d,e,f,g,h,i,null)},
C(a2){var w,v,u,t,s=this,r=null,q=C.NR(s.gUv()),p=s.gUv(),o=C.aTH(s.e),n=C.hwm(p),m=s.a.e&&J.ab(p.z)<2,l=new C.e9W(s),k=C.hY1(p,1).length,j=C.hYc(p,1).length,i=C.hZ7(p,1).length,h=B.c.j(0.07),g=A.o(20),f=A.K(B.d0.j(0.5),B.r,1),e=A.c(o.b,r,r,r,r,r,r,I.adZ,r,r,r),d=A.c(o.a,r,r,r,r,r,r,D.fV3,r,r,r),a0=q.b.length,a1=x.p
g=A.q(r,A.A(A.a([e,B.bd,A.E(A.w(A.a([d,A.c(a0>=3?"The games are made from the "+a0+" people in this tree.":"Add at least 3 people to the tree for games about your own family. Until then the elders teach culture.",r,r,r,r,r,r,B.XG,r,r,r)],a1),B.B,r,B.e,B.i,0,B.p),1),A.w(A.a([A.c(""+s.e,r,r,r,r,r,r,B.qG,r,r,r),D.hjE],a1),B.l,r,B.e,B.i,0,B.p)],a1),B.l,r,B.e,B.i,0,r,r),B.f,r,r,new A.p(h,r,f,g,r,r,B.m),r,r,r,r,B.bD,r,r,r)
f=s.YZ("\ud83c\udfaf","Family Kahoot","Race the clock. Answer fast, keep a streak, climb the podium against your family.",B.aB,new C.e9X(s,p),l.$1("kahoot"))
h=s.YZ("\ud83d\udd25","Fireside Stories","Sit by the fire in the village. The elder teaches, the children answer.",D.lZ,new C.e9Y(s,p),l.$1("fire"))
a0=s.YZ("\ud83e\uddfa","Calabash Catch","Gourds with the answers fall from the baobab. Slide the basket under the right one!",B.vc,new C.e9Z(s,p),l.$1("catch"))
j=j!==0?new C.ea1(s,p):r
j=s.acn("\ud83c\udf31","Plant the Tree","Drag the children onto the branches under their parent and watch the tree grow.",B.i_,j,l.$1("plant"),"Add a parent with two children, and one more person.")
i=i!==0?new C.ea2(s,p):r
i=s.acn("\ud83c\udfad","Who Am I?","A shadow turns into a face as the clues come. Who is hiding in it?",B.lY,i,l.$1("who"),"Add at least 3 people with some facts about them (parents, jobs, birthplaces).")
e=s.YZ("\ud83d\ude8c","Safari Journey","Ride a bus across the savanna to the elder village. A villager asks a question at every stop. A wrong answer is a flat tyre!",B.ex,new C.ea3(s,p),l.$1("journey"))
k=k!==0?new C.ea4(s,p):r
k=A.a([g,B.aN,D.hnP,B.N,A.l1(0.98,A.a([f,h,a0,j,i,e,s.acn("\ud83c\udf33","Line Up","The family stands under the baobab. Swap them into a line, oldest to youngest.",B.eu,k,l.$1("lineup"),"Add a parent with two children, or a family with more than one generation."),s.YZ("\ud83c\udfeb","Village School","Sit with the children while the elder writes the questions on the chalkboard. A real test with a report card.",B.df,new C.ea5(s,p),l.$1("school"))],a1),2,12,12,r,B.ea,!0),B.dg,A.A(A.a([D.bP6,A.c(""+n.length+" of 2",r,r,r,r,r,r,D.fPE,r,r,r)],a1),B.l,r,B.e,B.i,0,r,r),B.N],a1)
for(j=n.length,w=0;i=n.length,w<i;n.length===j||(0,A.I)(n),++w){v=n[w]
i=B.c.j(0.07)
h=new A.aO(18,18)
u=new A.ax(B.aS,1,B.r,-1)
g=B.a.i(v.b)
g=A.a([D.h3U,B.bd,new A.bu(1,B.b9,A.w(A.a([A.c(g.length===0?"Untitled game":g,r,1,B.a2,r,r,r,B.hn,r,r,r),A.c(""+v.gasa(0).length+" questions \xb7 Kahoot style",r,r,r,r,r,r,B.BK,r,r,r)],a1),B.B,r,B.e,B.i,0,B.p),r)],a1)
if(v.gasa(0).length>=2){f=D.m_.j(0.2)
t=new A.ax(D.m_,1,B.r,-1)
g.push(A.aA(r,A.q(r,A.V(B.fV,D.m_,r,r,r,20),B.f,r,r,new A.p(f,r,new A.bE(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.ea6(s,v,p),r,r,r,r,r,r,!1,B.a4))}if(s.a.e){f=B.d0.j(0.2)
t=new A.ax(B.d0,1,B.r,-1)
f=A.aA(r,A.q(r,A.V(B.jo,B.d0,r,r,r,20),B.f,r,r,new A.p(f,r,new A.bE(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.ea7(s,v),r,r,r,r,r,r,!1,B.a4)
e=B.fs.j(0.2)
t=new A.ax(B.fs,1,B.r,-1)
B.d.u(g,A.a([B.b5,f,B.b5,A.aA(r,A.q(r,A.V(B.es,B.fs,r,r,r,20),B.f,r,r,new A.p(e,r,new A.bE(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.ea8(s,v),r,r,r,r,r,r,!1,B.a4)],a1))}k.push(A.q(r,new A.c_(B.aJ,B.e,B.i,B.l,r,B.p,r,0,g,r),B.f,r,r,new A.p(i,r,new A.bE(u,u,u,u),new A.bc(h,h,h,h),r,r,B.m),r,r,r,B.d2,B.bg,r,r,r))}if(s.a.e){j=m?new C.ea_(s):new C.ea0(a2)
i=A.o(18)
h=A.K(m?B.d0:B.aS,B.r,2)
g=m?B.d0.j(0.12):B.dA
f=m?"\uff0b Make your own game  ("+(2-n.length)+" left)":"Both games are made"
k.push(A.aA(r,A.q(r,A.at(A.c(f,r,r,r,r,r,r,A.l(r,r,m?B.d0:B.aE,r,r,r,r,r,r,r,r,15,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),r,r,r),B.f,r,r,new A.p(g,r,h,i,r,r,B.m),r,r,r,r,B.PF,r,r,r),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,j,r,r,r,r,r,r,!1,B.a4))}else if(i===0)k.push(D.hoN)
k.push(B.aA)
k.push(D.awf)
return new C.u2("Family Games \xb7 "+p.b,A.ck(k,r,r,D.bJh,r,r,B.ah,!1),B.fi,r)}}
C.a1m.prototype={
a9(){return"_KPhase."+this.b}}
C.ao2.prototype={
R(){return new C.ao3(D.b4F)},
gd6(){return this.e}}
C.ao3.prototype={
t(){var w=this.at
if(w!=null)w.a3(0)
w=this.ax
if(w!=null)w.a3(0)
this.a4()},
fW(d){var w,v=this
v.l(new C.bWs(v))
w=v.at
if(w!=null)w.a3(0)
v.at=A.d5(B.fg,new C.bWt(v))},
aT1(){var w=this,v=w.ax
if(v!=null)v.a3(0)
w.l(new C.bWi(w))
v=w.at
if(v!=null)v.a3(0)
w.at=A.d5(B.fr,new C.bWj(w))},
MB(d){var w
if(this.d!==D.afp)return
w=this.at
if(w!=null)w.a3(0)
this.baa(d)},
baa(d){var w,v=this,u={},t=v.a.w[v.e]
u.a=0
if(d===t.c){w=++v.r
v.w=Math.max(v.w,w);++v.x
w=B.h.S(500+500*B.h.D(v.as/t.r,0,1))+100*Math.min(w-1,5)
u.a=w
v.f+=w}else v.r=0
v.l(new C.bWo(u,v,d))
u=v.ax
if(u!=null)u.a3(0)
v.ax=A.cE(B.vi,v.giO(v))},
cRr(d){var w=this
if(w.d!==D.YM)return
if(w.e+1>=w.a.w.length)w.a_j()
else{w.l(new C.bWp(w))
w.aT1()}},
a_j(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$a_j=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=u.ax
if(p!=null)p.a3(0)
p=u.x
t=u.a.w.length
s=C.bKu(p,u.w,t)
u.l(new C.bWl(u,s))
w=2
return A.b(C.Cj(u.a.e,s),$async$a_j)
case 2:r=e
t=u.a
w=3
return A.b(C.Ck(t.e,t.f,t.r,u.f),$async$a_j)
case 3:q=e
if(u.c!=null)u.l(new C.bWm(u,r,q))
return A.h(null,v)}})
return A.i($async$a_j,v)},
cSh(){var w,v,u,t,s=this,r=s.a,q=new A.dZ()
q.cP(r.w.length*31+B.a.gZ(r.f))
w=s.a.w.length*900
v=A.a([new A.aW("You",s.f,!0)],x.bd)
r=A.B(s.a.x,x.N)
B.d.e_(r,q)
for(r=A.cD(r,0,A.dw(4,"count",x.S),A.T(r).c),u=r.$ti,r=new A.bO(r,r.gI(0),u.k("bO<aj.E>")),u=u.k("aj.E");r.A();){t=r.d
if(t==null)t=u.a(t)
v.push(new A.aW(t,B.h.S(w*(0.35+q.ah()*0.5)),!1))}B.d.aZ(v,new C.bWq())
return v},
C(d){var w,v,u=this,t=null,s=u.a.c,r=u.d
A:{if(D.b4F===r){w=A.a([D.hk2,B.T,A.c(s,t,t,t,t,t,t,B.XO,B.K,t,t)],x.p)
v=u.a.d
if(v.length!==0)w.push(A.c(v,t,t,t,t,t,t,D.fPM,t,t,t))
w.push(B.aA)
w.push(A.c(""+u.a.w.length+" questions. The faster you answer, the more points you win. Keep a streak for a bonus.",t,t,t,t,t,t,B.BO,B.K,t,t))
w.push(B.ee)
w.push(C.uQ("Play",u.gf7(u),B.d0,B.fV,D.fQ))
w=A.at(new A.C(B.eA,A.w(w,B.l,t,B.e,B.P,0,B.p),t),t,t,t)
break A}if(D.b4G===r){w=A.at(A.c(""+u.z,t,t,t,t,t,t,D.fYd,t,t,t),t,t,t)
break A}if(D.afp===r||D.YM===r){w=u.cxi()
break A}if(D.b4H===r){w=u.chk()
break A}w=t}return new C.u2(s,w,B.fi,t)},
cxi(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d===D.YM,h=k.y,g=k.a.w,f=k.e,e=h===g[f].c
h=x.p
g=A.a([A.c(""+(f+1)+"/"+g.length,j,j,j,j,j,j,D.aZx,j,j,j),B.aW],h)
f=k.r
if(f>=2)g.push(A.c("\ud83d\udd25 "+f+" in a row",j,j,j,j,j,j,D.Mf,j,j,j))
g.push(B.ar)
f=A.o(14)
g.push(A.q(j,A.c(""+k.f,j,j,j,j,j,j,B.iZ,j,j,j),B.f,j,j,new A.p(B.bz,j,j,f,j,j,B.m),j,j,j,j,A0.Dm,j,j,j))
g=A.A(g,B.l,j,B.e,B.i,0,j,j)
f=A.o(6)
w=i?0:B.h.D(k.as/k.a.w[k.e].r,0,1)
f=A.bv(f,A.jL(B.bz,j,k.as<5?B.fs:B.d0,9,j,w,j),B.ap)
w=A.o(22)
v=A.K(B.d0,B.r,3)
if(i){if(k.y<0)u="Time's up!"
else u=e?"Correct! +"+k.Q:"Not this time"
u=A.w(A.a([A.c(u,j,j,j,j,j,j,A.l(j,j,e?D.m_:G.nR,j,j,j,j,j,j,j,j,24,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.N,A.c(k.a.w[k.e].d,j,j,j,j,j,j,D.fOO,B.K,j,j)],h),B.l,j,B.e,B.P,0,B.p)}else u=A.c(k.a.w[k.e].a,j,j,j,j,j,j,D.h_p,B.K,j,j)
w=A.E(A.q(j,A.at(u,j,j,j),B.f,j,j,new A.p(D.r4,j,v,w,j,j,B.m),j,j,j,j,B.f8,j,j,1/0),3)
v=A.a([],h)
for(u=k.giO(k),t=0;s=k.a.w[k.e],r=s.b,t<r.length;++t){q=i?u:new C.bWn(k,t)
p=i&&t!==s.c&&t!==k.y?0.3:1
o=B.n.F(t,4)
n=D.aGv[o]
m=new A.aO(16,16)
l=new A.ax(i&&t===s.c?B.c:B.L,4,B.r,-1)
r=A.a([A.c(D.aGP[o],j,j,j,j,j,j,D.fQP,j,j,j),B.ar,new A.bu(1,B.b9,A.c(r[t],j,3,B.a2,j,j,j,D.fPJ,j,j,j),j)],h)
if(i&&t===k.a.w[k.e].c)r.push(P.auF)
if(i&&t===k.y&&t!==k.a.w[k.e].c)r.push(D.c3r)
v.push(A.aA(j,new A.TX(A.q(j,new A.c_(B.aJ,B.e,B.i,B.l,j,B.p,j,0,r,j),B.f,j,j,new A.p(n,j,new A.bE(l,l,l,l),new A.bc(m,m,m,m),W.aER,j,B.m),j,j,j,j,B.ez,j,j,j),p,B.b0,B.a3,j,j),B.y,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,q,j,j,j,j,j,j,!1,B.a4))}h=A.a([g,B.aj,f,B.af,w,B.af,A.E(A.l1(1.45,v,2,10,10,j,B.ea,!1),4)],h)
if(i)h.push(D.eLO)
return new A.C(B.a2D,A.w(h,B.l,j,B.e,B.i,0,B.p),j)},
chk(){var w,v,u,t,s,r,q,p=this,o=null,n=p.cSh(),m=x.p,l=A.a([D.bh7,A.at(A.c(""+p.x+" of "+p.a.w.length+" right",o,o,o,o,o,o,B.qG,o,o,o),o,o,o),A.at(A.c(""+p.f+" points \xb7 best streak "+p.w,o,o,o,o,o,o,D.Xu,o,o,o),o,o,o),B.aN],m)
for(w=0;w<n.length;++w){v=n[w].c?B.d0.j(0.25):B.dA
u=new A.aO(14,14)
t=n[w]
s=t.c
r=new A.ax(s?B.d0:B.bz,1,B.r,-1)
q=A.c(w<3?D.dsy[w]:""+(w+1),o,o,o,o,o,o,B.mj,o,o,o)
s=s?B.u:B.O
l.push(A.q(o,new A.c_(B.aJ,B.e,B.i,B.l,o,B.p,o,0,A.a([new A.a4(34,o,q,o),new A.bu(1,B.b9,A.c(t.a,o,o,o,o,o,o,new A.H(!0,B.c,o,o,o,o,16,s,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o),A.c(""+t.b,o,o,o,o,o,o,B.iZ,o,o,o)],m),o),B.f,o,o,new A.p(v,o,new A.bE(r,r,r,r),new A.bc(u,u,u,u),o,o,B.m),o,o,o,B.cA,B.f3,o,o,o))}l.push(B.T)
m=p.ay
v=p.ch
if(v===0)v=m
l.push(new C.J7(m,v,p.CW,o))
l.push(B.aN)
l.push(A.at(C.uQ("Back to the games",new C.bWk(p),B.d0,B.k1,D.fQ),o,o,o))
return A.ck(l,o,o,B.f8,o,o,B.ah,!1)}}
C.V5.prototype={
R(){return new C.ao_(A.S(x.de,x.er))}}
C.ao_.prototype={
gEe(){var w,v=this,u=v.d
if(u===$){w=C.hCo(v.a.c.ak())
v.d!==$&&A.bF()
v.d=w
u=w}return u},
gm8(d){var w,v,u=this,t=u.e
if(t===$){w=u.gEe().b
v=$.ay()
u.e!==$&&A.bF()
t=u.e=new A.au(new A.bd(w,B.bb,B.aP),v)}return t},
ckC(d){return this.f.bZ(0,d,new C.bVT(d))},
Y(){this.a5()
var w=this.gEe().c
if(w.length===0)w.push(C.hnt(null,0,20,""))},
t(){var w,v,u=this.gm8(0)
u.W$=$.ay()
u.V$=0
for(u=this.f,u=new A.dz(u,u.r,u.e);u.A();)for(w=J.aL(u.d);w.A();){v=w.gO(w)
v.W$=$.ay()
v.V$=0}this.a4()},
cRh(){if(this.gEe().c.length>=12)return
this.l(new C.bVU(this))},
jF(d){var w,v,u=this,t=u.gEe()
t.b=B.a.i(u.gm8(0).a.a)
w=t.gasa(0)
if(t.b.length===0||w.length<2){u.c.M(x.q).f.T(D.fHI)
return}v=t.c
B.d.a7(v)
B.d.u(v,w)
v=u.c
v.toString
A.a6(v,!1).N(t)},
C(d){var w,v,u=this,t=null,s=new C.bW3(),r=x.p,q=A.a([A.bG(!1,D.h97,t,t,!0,t,t,t,u.gbun(u),t,t)],r),p=A.a([D.hoo,B.af,A.aP(t,B.M,!1,t,!0,B.t,t,A.aQ(),u.gm8(0),t,t,t,t,t,2,s.$1("Name of the game"),B.y,!0,t,!0,t,!1,t,B.am,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.ad,t,t,t,t,t,t,t,t,t,t,t,B.ha,!0,B.a8,t,B.an,t,t,t,t),B.aA],r)
for(w=0;v=u.gEe().c.length,w<v;++w)B.d.u(p,A.a([new A.fo(new C.bW2(u,w,s),t)],r))
if(v<12)p.push(A.at(C.uQ("\uff0b Add a question",u.gcRg(),B.aS,t,B.c),t,t,t))
return new C.u2("Make your game",A.ck(p,t,t,D.bJe,t,t,B.ah,!1),q,t)}}
C.atf.prototype={
R(){return new C.aHD(A.a([],x._))},
bz(){return this.r.$0()},
qN(){return this.w.$0()},
ge8(){return this.c}}
C.aHD.prototype={
Y(){var w,v
this.a5()
this.xg()
w=this.a
v=w.c
if(v.length!==0)C.a9V(v,w.e,w.d.w)},
x6(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$x6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hzj(r,t.e,!1,s.w,new C.eby(u),null,s),$async$x6)
case 2:w=3
return A.b(u.xg(),$async$x6)
case 3:return A.h(null,v)}})
return A.i($async$x6,v)},
a2J(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a2J=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hzj(r,t.e,!0,s.w,new C.ebx(u),null,s),$async$a2J)
case 2:w=3
return A.b(u.xg(),$async$a2J)
case 3:return A.h(null,v)}})
return A.i($async$a2J,v)},
xg(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$xg=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.BR(q.a.c),$async$xg)
case 7:p=e
if(q.c!=null)n=q.e||J.cM(p)
else n=!1
if(n)q.l(new C.ebA(q,p))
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
return A.b(C.HZ(q.a.c).d3(0,B.rg),$async$xg)
case 12:o=e
if(q.c==null){r=[1]
w=10
break}q.l(new C.ebB(q,o))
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
if(q.c!=null&&q.e)q.l(new C.ebC(q))
w=r.pop()
break
case 11:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$xg,v)},
QE(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$QE=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.c
if(o==null){w=1
break}s=x.q
o.M(s).f.T(D.fHi)
w=3
return A.b(C.HZ(t.a.c),$async$QE)
case 3:r=e
w=4
return A.b(C.hcF(t.a.c,r),$async$QE)
case 4:q=e
w=5
return A.b(C.HZ(t.a.c),$async$QE)
case 5:p=e
if(t.c==null){w=1
break}t.l(new C.ebw(t,p))
o=t.c.M(s).f
s=A.c(q?"Family trees synced \u2014 "+J.ab(t.d)+" tree(s) on this phone and in the database.":"Could not sync to database. Run supabase/family_trees_table.sql in Supabase, then try again.",null,null,null,null,null,null,null,null,null,null)
o.T(A.b3(null,null,null,q?B.dT:B.d9,null,B.t,null,s,null,B.lE,null,null,null,null,null,null,null,null,null,null))
t.a.qN()
case 1:return A.h(u,v)}})
return A.i($async$QE,v)},
JL(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$JL=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iN2(l),$async$JL)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s.a)
if(r.length===0){w=1
break}q=C.idC(t.a.e)
l=t.c
l.toString
p=t.a
o=p.d
w=4
return A.b(C.b4m(q,p.e,l,"Each family tree costs $"+B.h.a2(q,2)+" (one-time per tree).",t.a.f,"Create Family Tree",o),$async$JL)
case 4:if(!e||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
p=C.hUf(r)
o=Date.now()
n=t.a.c
m=new C.ll(l,r.toUpperCase(),p,!0,B.M,D.EJ,new A.W(o,0,!1),0,n,D.vt,B.co)
w=5
return A.b(C.a5w(n,m),$async$JL)
case 5:w=6
return A.b(t.xg(),$async$JL)
case 6:t.a.bz()
t.a.qN()
if(t.c==null){w=1
break}t.G8(m)
case 1:return A.h(u,v)}})
return A.i($async$JL,v)},
G8(d){return this.cpK(d)},
cpK(d){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$G8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=A
k=J
w=2
return A.b(C.BR(u.a.c),$async$G8)
case 2:n=l.nW(k.dM(f,new C.ebz(d)))
m=u.c
m.toString
t=u.a
s=t.c
r=t.d
q=t.e
p=t.f
t=t.r
w=3
return A.b(A.hg(m,new C.at9(s,r,q,p,t,n==null?d:n,null),!1,"NgmyFamilyTreeDetailScreen",x.k),$async$G8)
case 3:o=f
w=o!=null?4:5
break
case 4:w=6
return A.b(C.a5w(u.a.c,o),$async$G8)
case 6:case 5:w=7
return A.b(u.xg(),$async$G8)
case 7:u.a.qN()
return A.h(null,v)}})
return A.i($async$G8,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.R(d).ax.a===B.I,o=new C.uC(p)
if(r.e)return A.at(A.ns(q,p?B.bu:B.bl,q,q,q,q,q,q,q,q),q,q,q)
if(J.ch(r.d)){w=p?B.ep:B.c
v=A.o(15)
u=A.aE(!1,B.a3,!0,q,A.aN(!1,q,!0,A.q(q,D.c0W,B.f,q,q,new A.p(B.aZ.j(0.12),q,A.K(B.aZ,B.r,2),q,q,q,B.a6),q,52,q,q,q,q,q,52),B.cz,!0,q,q,q,q,q,q,q,q,q,q,q,r.gcoK(),q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.ai)
t=A.c("No Family Trees Yet",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,18,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
return new C.H0(A.q(q,A.w(A.a([u,B.aN,t,B.N,A.c("Create a family tree with names, photos, notes, and generations.",q,q,q,q,q,q,A.l(q,q,p?B.bu:B.bl,q,q,q,q,q,q,q,q,14,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q),B.ee,A.bI(D.hrI,q,r.gaWo(),A.bp(B.bW,q,q,q,q,q,B.a31,q,new A.ba(A.o(12),B.a1),q,q,q))],x.p),B.l,q,B.e,B.i,0,B.p),B.f,q,q,new A.p(w,q,q,v,q,q,B.m),q,q,q,q,D.bM0,q,q,1/0),15,B.ag,1.05,D.afd,q)}w=J.ab(r.d)
v=x.p
w=A.a([A.c("Family Trees ("+w+")",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,16,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.aW],v)
if(J.cM(r.d))w.push(A.aI(q,q,q,q,A.V(B.Ax,B.aZ,q,q,q,q),q,q,q,new C.ebE(r),q,q,q,q,"Sync family trees with database",q))
if(J.cM(r.d))w.push(A.aI(q,q,q,q,A.V(B.At,B.aZ,q,q,q,q),q,q,q,r.gajz(),q,q,q,q,"Transfer / backup file",q))
w.push(A.di(E.avD,q,D.h6j,r.gaWo(),A.bp(B.bW,q,q,q,q,q,q,q,q,q,q,q)))
p=A.A(w,B.l,q,B.e,B.i,0,q,q)
w=A.a([],v)
for(s=0;s<J.ab(r.d);++s){u=A.a([],v)
if(s>0)u.push(B.af)
u.push(new C.H0(r.cNk(J.t(r.d,s),o),14,B.ag,1,D.afd,q))
B.d.u(w,u)}return A.w(A.a([p,B.aA,A.w(w,B.l,q,B.e,B.i,0,B.p)],v),B.B,q,B.e,B.i,0,B.p)},
cNk(d,e){var w=null,v=e.a,u=v?B.ep:B.c,t=A.o(14),s=A.K((v?B.ew:B.bP).j(0.55),B.r,1),r=A.a([new A.ac(0,B.G,B.v.j(v?0.35:0.08),B.eJ,10)],x.V),q=A.o(14),p=A.q(w,D.c0_,B.f,w,w,new A.p(B.aZ.j(0.15),w,w,A.o(12),w,w,B.m),w,48,w,w,w,w,w,48),o=A.c(d.b,w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),n=d.gata(),m=d.d?"":" \xb7 Public",l=d.y===D.lg?" \xb7 View only":"",k=x.p
l=A.E(A.w(A.a([o,B.bs,A.c(""+n+" members \xb7 Code: "+d.c+m+l,w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],k),B.B,w,B.e,B.i,0,B.p),1)
return A.q(w,A.aE(!1,B.a3,!0,w,A.aN(!1,q,!0,new A.C(B.bD,A.A(A.a([p,B.bd,l,A.V(B.Qx,v?B.bu:B.bl,w,w,w,w)],k),B.l,w,B.e,B.i,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.ebD(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.ai),B.f,w,w,new A.p(u,w,s,t,r,w,B.m),w,w,w,w,w,w,w,1/0)}}
C.at9.prototype={
R(){return new C.aHA(A.a([],x._),A.aS(x.N),A.bdc())},
bz(){return this.r.$0()},
ge8(){return this.c}}
C.aHA.prototype={
Y(){var w,v,u=this
u.a5()
u.d=u.a.w
u.afX()
w=u.a
v=w.c
if(v.length!==0)C.a9V(v,w.e,w.d.w)},
t(){var w=this.w
w.W$=$.ay()
w.V$=0
this.a4()},
a5P(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a5P=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.d.w){t.zk("Only an admin can make a family tree public or private.")
w=1
break}s=t.d
s===$&&A.d()
r=!s.d
s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.eaZ(r),s,null,!0,!0,x.y),$async$a5P)
case 3:if(e!==!0||t.c==null){w=1
break}t.Lt()
t.l(new C.eb_(t,r))
w=4
return A.b(t.v4(),$async$a5P)
case 4:t.a.bz()
t.zk(r?"Family tree is now private.":"Family tree is now public for all users.")
case 1:return A.h(u,v)}})
return A.i($async$a5P,v)},
cCC(d,e,f){var w=this,v=w.y,u=w.d
u===$&&A.d()
u=u.a
if(v===u&&w.x)return
w.x=!0
w.y=u
$.aU.ry$.push(new C.eaU(w,f,d,e))},
aYL(d,e,f){var w,v,u=d.a,t=e.a,s=d.b,r=e.b,q=Math.min(1,Math.max(0.45,Math.min(u/t,s/r)))
t*=q
w=t<=u?(u-t)/2:u/2-f*q
u=r*q
v=u<=s?(s-u)/2:8
u=A.dB()
u.eq(w,v,0,1)
u.kh(q,q,1,1)
this.w.sp(0,u)},
bgX(d,e){var w,v,u,t,s=this.w,r=s.a,q=new A.eV(new Float64Array(16))
q.ei(r)
w=q.Ej()
v=B.h.D(w*d,0.2,3)/w
r=e.a/2
u=e.b/2
t=A.dB()
t.eq(r,u,0,1)
t.kh(v,v,1,1)
t.eq(-r,-u,0,1)
t.iR(0,q)
s.sp(0,t)},
afX(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$afX=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=A
r=J
w=2
return A.b(C.BR(u.a.c),$async$afX)
case 2:t=s.nW(r.dM(e,new C.eal(u)))
if(t!=null&&u.c!=null)u.l(new C.eam(u,t))
return A.h(null,v)}})
return A.i($async$afX,v)},
zk(d){var w=null,v=this.c
if(v==null)return
v.M(x.q).f.T(A.b3(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
x6(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m
var $async$x6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=u.c
o.toString
t=u.a
s=t.d
t=t.e
r=s.w
q=u.d
q===$&&A.d()
w=2
return A.b(C.hzj(o,t,!1,r,new C.eaD(u),q.a,s),$async$x6)
case 2:n=A
m=J
w=3
return A.b(C.HZ(u.a.c),$async$x6)
case 3:p=n.nW(m.dM(e,new C.eaE(u)))
if(p!=null&&u.c!=null)u.l(new C.eaF(u,p))
return A.h(null,v)}})
return A.i($async$x6,v)},
Lt(){var w=this.e,v=this.d
v===$&&A.d()
w.push(v)
if(w.length>25)B.d.cO(w,0)},
v4(){var w=0,v=A.j(x.H),u=this,t,s
var $async$v4=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.a5w(t,s),$async$v4)
case 2:return A.h(null,v)}})
return A.i($async$v4,v)},
a4i(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a4i=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:q=t.d
q===$&&A.d()
if(!C.uR(q,t.a.c)){t.zk("View only \u2014 you cannot rename this shared tree.")
w=1
break}q=t.c
q.toString
w=3
return A.b(C.iOm(q,"Save",t.d.b,"Family tree name","Edit family tree name"),$async$a4i)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s).toUpperCase()
if(r.length===0){w=1
break}t.Lt()
t.l(new C.eaT(t,r))
w=4
return A.b(t.v4(),$async$a4i)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a4i,v)},
b6O(){var w=this.c
w.toString
A.a6(w,!1).c7(A.e2(new C.eaA(this),!1,null,x.H))},
a2Z(){return this.cpM()},
cpM(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a2Z=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n={}
m=t.d
m===$&&A.d()
if(!C.uR(m,t.a.c)){t.zk("View only \u2014 display settings are locked.")
w=1
break}m=t.c
m.toString
m=A.R(m)
s=t.d
r=s.w
n.a=r
s=s.f
q=new A.X(s,new C.eaQ(),A.T(s).k("X<1>")).gI(0)
s=A.eC([0,2,3,4,5,6,8,r],x.S)
p=A.B(s,s.$ti.k("cl.E"))
B.d.fn(p)
s=t.c
s.toString
w=3
return A.b(A.bW(B.L,null,new C.eaR(n,t,new C.uC(m.ax.a===B.I),p,q),s,!0,!0,!0,null,!1,!1,x.bn),$async$a2Z)
case 3:o=e
if(o==null||t.c==null){w=1
break}w=o.b!==t.d.w?4:5
break
case 4:t.Lt()
t.l(new C.eaS(t,o))
w=6
return A.b(t.v4(),$async$a2Z)
case 6:case 5:if(o.a&&t.c!=null)t.b6O()
case 1:return A.h(u,v)}})
return A.i($async$a2Z,v)},
Yh(d){return this.bI_(d)},
bI_(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Yh=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
if(!C.uR(r,t.a.c)){t.zk("View only \u2014 you cannot add members to this shared tree.")
w=1
break}r=t.c
r.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.ea9(t,d),r,null,!0,!0,x.P),$async$Yh)
case 3:s=f
if(s==null){w=1
break}t.Lt()
t.l(new C.eaa(t,s))
w=4
return A.b(t.v4(),$async$Yh)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Yh,v)},
a68(d){return this.cPC(d)},
cPC(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$a68=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.R(s)
t=u.c
t.toString
w=2
return A.b(A.cf(null,null,!0,null,new C.eb1(u,d,new C.uC(s.ax.a===B.I)),t,null,!0,!0,x.H),$async$a68)
case 2:return A.h(null,v)}})
return A.i($async$a68,v)},
clP(d){var w=this,v=w.d
v===$&&A.d()
if(C.uR(v,w.a.c))w.Qj(d)
else w.a68(d)},
am4(d,e){return this.cGI(d,e)},
cGI(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$am4=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
r=A.R(r)
s=t.c
if(s==null){w=1
break}w=3
return A.b(A.cf(null,null,!0,null,new C.eaW(new C.uC(r.ax.a===B.I),d,e),s,null,!0,!0,x.H),$async$am4)
case 3:case 1:return A.h(u,v)}})
return A.i($async$am4,v)},
JQ(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$JQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.d
o===$&&A.d()
w=o.y===D.lg?3:5
break
case 3:w=6
return A.b(C.hlD(t.a.c),$async$JQ)
case 6:s=e
o=t.a
r=C.hHh(o.e,o.c)
w=!s||!r?7:8
break
case 7:w=9
return A.b(t.am4(!s,!r),$async$JQ)
case 9:w=1
break
case 8:w=4
break
case 5:if(!C.aTN(o,t.a.c)){t.zk("Only the tree creator can delete this family tree.")
w=1
break}case 4:o=t.c
if(o==null){w=1
break}q=t.d
p=q.b
w=10
return A.b(A.lJ(o,"Cancel","Remove",q.y===D.lg?'This removes "'+p+"\" from this phone only. The creator's copy is not affected.":'Delete "'+p+'" permanently? This cannot be undone.',"Remove family tree?"),$async$JQ)
case 10:if(!e||t.c==null){w=1
break}w=11
return A.b(C.aTL(t.a.c,t.d.a),$async$JQ)
case 11:t.a.bz()
o=t.c
if(o==null){w=1
break}A.j8(o,null)
case 1:return A.h(u,v)}})
return A.i($async$JQ,v)},
adl(d){return this.bTA(d)},
bTA(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$adl=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=t.d
o===$&&A.d()
if(!C.uR(o,t.a.c)){w=1
break}s=t.d.f
r=d.e
p.a=r
if(r==null||!B.d.aR(s,new C.eab(p))){o=A.T(s)
p.a=A.nW(new A.cQ(new A.X(s,new C.eac(d),o.k("X<1>")),new C.ead(),o.k("cQ<1,n>")))}q=p.a
if(q==null)q=d.d
t.Lt()
t.l(new C.eae(t,s,d,q))
w=3
return A.b(t.v4(),$async$adl)
case 3:t.zk(d.b+" was removed. Tap Undo to bring them back.")
case 1:return A.h(u,v)}})
return A.i($async$adl,v)},
Qj(d){return this.bVP(d)},
bVP(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Qj=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
w=!C.uR(r,t.a.c)?3:4
break
case 3:w=5
return A.b(t.a68(d),$async$Qj)
case 5:w=1
break
case 4:r=t.c
r.toString
w=6
return A.b(A.cf(null,null,!0,null,new C.eai(t,d),r,null,!0,!0,x.P),$async$Qj)
case 6:s=f
if(s==null){w=1
break}t.Lt()
t.l(new C.eaj(t,s))
w=7
return A.b(t.v4(),$async$Qj)
case 7:case 1:return A.h(u,v)}})
return A.i($async$Qj,v)},
cNN(){var w=this,v=w.d
v===$&&A.d()
if(!C.uR(v,w.a.c))return
if(w.e.length===0)return
w.l(new C.eb0(w))
w.v4()},
a0r(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a0r=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=t.d
n===$&&A.d()
if(!C.aTN(n,t.a.c)){t.zk("Only the tree creator can invite collaborators.")
w=1
break}n=t.c
n.toString
n=A.R(n)
s=$.ay()
r=new A.au(B.aw,s)
q=t.d.e
p=A.bt(new A.O(q,t.gcki(),A.T(q).k("O<1,n>")).c0(0,new C.eav()),!0,x.N)
q=t.c
q.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.eaw(t,new C.uC(n.ax.a===B.I),p,r),q,null,!0,!0,x.y),$async$a0r)
case 3:o=e
r.W$=s
r.V$=0
if(o!==!0||t.c==null){w=1
break}t.Lt()
t.l(new C.eax(t,p))
w=4
return A.b(t.v4(),$async$a0r)
case 4:t.zk("Collaborators updated.")
case 1:return A.h(u,v)}})
return A.i($async$a0r,v)},
ckj(d){return B.a.i(d.toLowerCase())},
cor(){var w,v,u,t,s,r=this,q=r.c
q.toString
w=r.a.c
v=r.d
v===$&&A.d()
u=C.uR(v,w)
t=r.d
s=C.iCh(t)
C.iN6(q,t.b,u,C.iCg(r.d),s,v.a,w)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.R(d).ax.a===B.I,m=new C.uC(n),l=p.d
l===$&&A.d()
l=l.f
w=new A.X(l,new C.eb8(),A.T(l).k("X<1>")).gI(0)
l=n?B.c7:B.hZ
v=A.V(B.a4b,n?B.bu:B.bl,o,o,o,18)
u=x.p
v=A.a([new A.C(Z.Dn,A.aN(!1,o,!0,new A.C(B.hD,A.A(A.a([v,B.b5,A.c("Back to Family Trees",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),B.l,o,B.e,B.P,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.eb9(p,d),o,o,o,o,o,o,o),o),new A.C(B.o9,p.c66(m),o)],u)
if(p.d.y===D.lg){t=B.uf.j(0.15)
s=A.o(12)
r=A.K(B.uf.j(0.45),B.r,1)
q=C.HX(p.d,p.a.c)
v.push(new A.C(B.zH,A.q(o,A.A(A.a([D.c5D,B.ar,A.E(A.c("View only \u2014 shared by "+q+". You can keep up to 2 shared trees. Tap a member to view details.",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,1.35,!0,o,o,o,o,o,o,o,o),o,o,o),1)],u),B.l,o,B.e,B.i,0,o,o),B.f,o,o,new A.p(t,o,r,s,o,o,B.m),o,o,o,o,B.hs,o,o,1/0),o))}u=A.a([A.c("Family Tree",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,15,o,o,B.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.aW],u)
if(C.uR(p.d,p.a.c)&&p.e.length!==0)u.push(new C.Hb("Undo",B.qf,p.gcNM(),m,o,o))
u.push(new C.Hb("Family Book",E.asi,p.gcoq(),m,B.v1,o))
u.push(new C.Hb("Family games",B.oh,p.gcoC(),m,B.aB,o))
if(C.uR(p.d,p.a.c))u.push(new C.Hb("Display settings",B.Ee,p.gcpL(),m,B.b8,o))
u.push(new C.Hb("Sync",B.At,p.gajz(),m,o,o))
t=p.d
if(t.y===D.lg||C.aTN(t,p.a.c)){t=p.d.y===D.lg?"Remove shared tree":"Delete tree"
u.push(new C.Hb(t,B.es,p.gbTK(),m,B.fs,o))}if(C.uR(p.d,p.a.c))u.push(new C.Hb("Add member",B.xz,new C.eba(p),m,B.bW,o))
v.push(new A.C(S.ap4,A.A(u,B.l,o,B.e,B.i,0,o,o),o))
if(p.d.gata()===0){u=A.at(A.c("Add your first member to build the tree.",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o)
n=u}else n=A.cg(new C.ebb(p,m))
v.push(A.E(n,1))
if(w>0){n=p.f
u=A.V(n?B.a4f:B.Qy,o,o,o,o,o)
v.push(A.at(A.hB(u,A.c(n?"Hide hidden members":""+w+" hidden",o,o,o,o,o,o,o,o,o,o),new C.ebc(p),o),o,o,o))}return A.c5(o,l,A.bl(!0,A.w(v,B.B,o,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),o,!1,!1,o,o)},
c66(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
n.d===$&&A.d()
w=A.o(22)
v=A.a([new A.ac(0,B.G,B.hd.j(0.35),B.dw,18)],x.V)
u=A.o(22)
t=A.ao(-26,A.V(B.Ak,B.c.j(0.08),m,m,m,130),m,m,m,-18,m,m)
s=A.aE(!1,B.a3,!0,m,A.aN(!1,m,!0,A.q(m,D.c90,B.f,m,m,new A.p(B.c.j(0.16),m,A.K(B.c.j(0.45),B.r,1.5),m,m,m,B.a6),m,46,m,m,m,m,m,46),B.cz,!0,m,m,m,m,m,m,m,m,m,m,m,n.gajz(),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.ai)
r=n.d
q=A.c(r.b,m,1,B.a2,m,m,m,D.fRW,m,m,m)
r=r.gata()
p=n.d.gata()===1?"member":"members"
o=x.p
p=A.a([s,B.bd,A.E(A.w(A.a([q,B.bs,A.c(""+r+" "+p,m,m,m,m,m,m,A.l(m,m,B.c.j(0.8),m,m,m,m,m,m,m,m,12.5,m,m,B.a7,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.B,m,B.e,B.i,0,B.p),1)],o)
if(C.uR(n.d,n.a.c))p.push(A.aI(m,m,m,m,D.c5S,m,m,m,n.gczS(),m,m,m,m,"Rename",m))
s=A.A(p,B.l,m,B.e,B.i,0,m,m)
r=n.d.d
q=r?B.j8:B.ns
r=r?"Private":"Public"
r=A.E(n.azJ(q,"Privacy",r,n.a.d.w?n.gcMC():m),1)
q=A.E(n.azJ(B.xE,"Tree code",n.d.c,new C.eak(n)),1)
p=n.d.e.length
p=p===0?"Invite":""+p+" \xb7 Manage"
p=A.a([s,B.af,A.A(A.a([r,B.aa,q,B.aa,A.E(n.azJ(D.bXa,"Collaborators",p,n.gcbd()),1)],o),B.l,m,B.e,B.i,0,m,m)],o)
if(n.d.y===D.lg){s=B.c.j(0.15)
B.d.u(p,A.a([B.N,A.aE(!1,B.a3,!0,A.o(999),A.aN(!1,A.o(999),!0,new A.C(B.h3,A.A(A.a([A.V(B.oi,B.c,m,m,m,14),B.dU,A.c("View only",m,m,m,m,m,m,B.adD,m,m,m)],o),B.l,m,B.e,B.P,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.f,s,0,m,m,m,m,m,B.ai)],o))}return A.q(m,A.bv(u,new A.am(B.a0,m,B.ac,B.t,A.a([t,new A.C(B.I3,A.w(p,B.B,m,B.e,B.i,0,B.p),m)],o),m),B.ap),B.f,m,m,new A.p(m,m,m,w,v,D.cdo,B.m),m,m,m,m,m,m,m,1/0)},
azJ(d,e,f,g){var w=null,v=B.c.j(0.14)
return A.aE(!1,B.a3,!0,A.o(14),A.aN(!1,A.o(14),!0,new A.C(I.aqu,A.w(A.a([A.V(d,B.c,w,w,w,18),B.at,A.c(e,w,1,B.a2,w,w,w,A.l(w,w,B.c.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,B.O,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.rZ,A.c(f,w,1,B.a2,w,w,w,As.yf,w,w,w)],x.p),B.l,w,B.e,B.i,0,B.p),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.ai)}}
C.bk5.prototype={
C(d){var w,v,u,t=null,s=this.d,r=s.a
if(r.gau(r)&&s.c.length===0)return B.bL
w=s.d
v=s.e
u=A.a([A.b5(t,t,t,new C.bk8(s,t),new A.aw(w,v))],x.p)
r=r.gdV(r)
B.d.u(u,r.dS(r,new C.dnM(this),x.l))
r=s.c
B.d.u(u,new A.O(r,new C.dnN(this),A.T(r).k("O<1,x>")))
return new A.C(B.vo,new A.a4(w,v,new A.am(B.a0,t,B.ac,B.f,u,t),t),t)}}
C.LE.prototype={}
C.Hf.prototype={}
C.bk7.prototype={
gbpA(){var w,v=this,u=v.r
if(u!=null)return u+16
u=v.f
if(u==null)return v.d/2
w=v.a.h(0,u)
if(w==null)return v.d/2
return w.b.a+16}}
C.aNq.prototype={}
C.bk8.prototype={
bVq(d,e,f,g){var w,v,u,t,s,r,q=f.a<=g.a,p=q?f:g,o=q?g:f,n=p.a+28+3,m=o.a-28-3
if(m<=n+2)return
w=(p.b+o.b)/2
q=$.U()
v=A.M()
v.r=B.bI.j(0.75).gp(0)
v.c=2
v.d=B.bH
d.ag(new A.m(n,w),new A.m(m,w),v)
u=(n+m)/2
t=new A.aK(q.r,B.ak,null,null,A.a([],x.v))
q=w+5.5
t.E(new A.b0(u,q))
s=w-1.1
r=w-8.8
t.E(new A.i8(u-9.9,s,u-4.95,r,u,w-3.0250000000000004))
t.E(new A.i8(u+4.95,r,u+9.9,s,u,q))
t.E(new A.bA())
q=A.M()
q.r=B.c.gp(0)
d.P(new A.m(u,w),9,q)
q=A.M()
q.r=B.bI.gp(0)
d.ae(t,q)},
bVn(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(a0.length===0)return
B.d.aZ(a0,new C.do6())
w=f.b
v=w+(B.d.gH(a0).b-w)/2
u=B.d.aR(a0,new C.do7(f))
t=new A.O(a0,new C.do8(f),A.T(a0).k("O<1,F>")).c0(0,new C.do9()).cI(0,1/0,B.pM)
w=f.a
d.ag(f,new A.m(w,u?v:v-Math.min(10,t/2)),e)
for(s=a0.length,r=x.v,q=0;q<a0.length;a0.length===s||(0,A.I)(a0),++q){p=a0[q]
o=p.a
n=o-w
m=Math.abs(n)
if(m<0.5){d.ag(new A.m(o,v),p,e)
continue}l=J.me(n)
k=Math.min(10,m/2)
m=$.U()
j=A.a([],r)
i=new A.aK(m.r,B.ak,null,null,j)
j.push(new A.b0(w,v-k))
i.ac()
m=l*k
h=new A.co(w,v,w+m,v)
j.push(h)
g=i.f
if(g!=null)h.aj(g)
i.ac()
m=new A.aq(o-m,v)
j.push(m)
h=i.f
if(h!=null)m.aj(h)
i.ac()
m=new A.co(o,v,o,v+k)
j.push(m)
h=i.f
if(h!=null)m.aj(h)
i.ac()
o=new A.aq(o,p.b)
j.push(o)
m=i.f
if(m!=null)o.aj(m)
i.ac()
d.ae(i,e)}},
a6(d,e){var w,v,u,t,s,r
$.U()
w=A.M()
w.r=B.bW.j(0.75).gp(0)
w.c=2.2
w.b=B.ae
w.d=B.bH
w.e=B.dR
for(v=this.b.b,u=v.length,t=0;s=v.length,t<s;v.length===u||(0,A.I)(v),++t){r=v[t]
s=r.d
if(s!=null&&s.length!==0)this.bVn(d,w,r.a,s)
else{if(!r.c){s=r.b
s=!(0===s.a&&0===s.b)}else s=!1
if(s)d.ag(r.a,r.b,w)}}for(t=0;t<v.length;v.length===s||(0,A.I)(v),++t){r=v[t]
if(r.c)this.bVq(d,w,r.a,r.b)}},
aE(d){return d.b!==this.b}}
C.bnY.prototype={
gchm(){var w=this.c
if(B.a.i(w.y).length!==0)return B.aH7
switch(w.c.a){case 0:return D.d7n
case 1:return D.dlx
case 2:return D.dFK}},
gchp(){var w=this.c,v=C.hTr(w.w),u=C.hTr(w.y)
w=v!=null
if(w&&u!=null)return v+" \u2013 "+u
if(w)return"b. "+v
if(u!=null)return"\u2020 "+u
return""},
C(d){var w,v,u,t=this,s=null,r=A.R(d).ax.a===B.I,q=t.gchm(),p=t.c,o=A.bJ4(p.f),n=t.gchp(),m=x.V,l=A.a([new A.ac(0,B.G,B.d.gal(q).j(0.35),B.cO,10)],m),k=r?B.ay:B.c,j=A.K(r?B.ay:B.c,B.r,2)
if(o!=null)w=A.u6(B.z,s,B.cr,B.c2,!1,s,o,!1,s,s)
else{w=A.a([B.d.gH(q).j(0.18),B.d.gal(q).j(0.28)],x.O)
v=B.a.i(p.b)
v=v.length===0?"?":v[0].toUpperCase()
w=A.q(B.z,A.c(v,s,s,s,s,s,s,A.l(s,s,B.d.gal(q),s,s,s,s,s,s,s,s,20,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.p(s,s,s,s,s,new A.a7(B.a5,B.a9,B.w,w,s,s),B.m),s,s,s,s,s,s,s,s)}v=x.p
l=A.a([A.q(s,A.q(s,A.ie(w,B.ap),B.f,s,s,new A.p(k,s,j,s,s,s,B.a6),s,s,s,s,s,s,s,s),B.f,s,s,new A.p(s,s,s,s,l,new A.a7(B.ax,B.aD,B.w,q,s,s),B.a6),s,56,s,s,B.DE,s,s,56)],v)
k=t.d
if(k>0){j=A.o(10)
w=A.K(r?B.ay:B.c,B.r,1.5)
l.push(A.ao(s,A.q(s,A.c(""+k,s,s,s,s,s,s,D.h1Z,s,s,s),B.f,s,s,new A.p(B.ci,s,w,j,s,s,B.m),s,s,s,s,D.bNV,s,s,s),s,s,s,-6,-4,s))}k=r?B.cu:B.c
j=A.o(8)
w=A.K(B.d.gH(q).j(0.35),B.r,1)
m=A.a([new A.ac(0,B.G,B.v.j(r?0.3:0.06),B.dQ,6)],m)
p=B.a.i(p.b)
u=p.length
if(u<=24)u=9.5
else u=u<=32?8.2:7.2
p=A.a([A.c(p,s,4,s,s,s,s,A.l(s,s,r?B.c:B.cu,s,s,s,s,s,s,s,s,u,s,s,B.C,s,1.15,!0,s,s,s,s,s,s,s,s),B.K,s,s)],v)
if(n.length!==0)p.push(A.c(n,s,1,s,s,s,s,A.l(s,s,r?B.aR:B.bl,s,s,s,s,s,s,s,s,7.5,s,s,B.a7,s,1.1,!0,s,s,s,s,s,s,s,s),s,s,s))
return A.aA(s,new A.a4(84,112,A.w(A.a([new A.am(B.a0,s,B.ac,B.f,l,s),B.at,A.q(s,A.w(p,B.l,s,B.e,B.P,0,B.p),B.f,s,D.bbe,new A.p(k,s,w,j,m,s,B.m),s,s,s,s,D.bO5,s,s,s)],v),B.l,s,B.e,B.i,0,B.p),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,!1,B.a4)}}
C.bj8.prototype={
a6(d,e){var w,v,u,t,s
$.U()
w=A.M()
v=this.b
u=v?B.c:D.box
w.r=u.j(v?0.05:0.09).gp(0)
for(v=e.b,u=e.a,t=10;t<v;t+=20)for(s=10;s<u;s+=20)d.P(new A.m(s,t),1,w)},
aE(d){return d.b!==this.b}}
C.bCc.prototype={
C(d){var w=this,v=null,u=new C.fzS(w),t=w.c,s=t?B.cu:B.c,r=A.o(12),q=u.$3(B.ii,"Zoom in",w.d),p=A.q(v,v,B.f,t?B.bz:B.fw,v,v,v,1,v,v,v,v,v,22),o=u.$3(B.xB,"Zoom out",w.e)
return A.aE(!1,B.a3,!0,r,A.w(A.a([q,p,o,A.q(v,v,B.f,t?B.bz:B.fw,v,v,v,1,v,v,v,v,v,22),u.$3(B.at_,"Fit the whole tree",w.f)],x.p),B.l,v,B.e,B.P,0,B.p),B.f,s,4,v,B.dI,v,v,v,B.ai)}}
C.brm.prototype={
C(d){var w=this,v=null,u=B.bW.j(0.15),t=A.K(B.bW,B.r,2),s=w.e,r=x.p
t=A.aA(v,A.q(v,A.w(A.a([A.V(s?B.a4f:B.Qy,B.bW,v,v,v,22),A.c("+"+w.c,v,v,v,v,v,v,D.fYT,v,v,v)],r),B.l,v,B.ba,B.i,0,B.p),B.f,v,v,new A.p(u,v,t,v,v,v,B.a6),v,56,v,v,v,v,v,56),B.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,!1,B.a4)
u=A.a([t,B.aj,A.c(s?"SHOW LESS":"MORE KIDS",v,v,v,v,v,v,D.fWC,B.K,v,v)],r)
if(s){t=A.a([B.aj],r)
s=w.d
B.d.u(t,new A.O(s,new C.f9n(w),A.T(s).k("O<1,x>")))
B.d.u(u,t)}return new A.a4(84,v,A.w(u,B.l,v,B.e,B.i,0,B.p),v)}}
C.a1C.prototype={
R(){return new C.aG0()},
bz(){return this.Q.$0()},
ge8(){return this.w}}
C.aG0.prototype={
Y(){var w,v,u,t,s,r=this,q=null
r.a5()
w=r.a
v=w.d
u=v==null
t=u?q:v.b
if(t==null)t=""
s=$.ay()
r.d!==$&&A.aV()
r.d=new A.au(new A.bd(t,B.bb,B.aP),s)
t=u?q:v.r
if(t==null)t=""
r.e!==$&&A.aV()
r.e=new A.au(new A.bd(t,B.bb,B.aP),s)
t=u?q:v.w
if(t==null)t=""
r.f!==$&&A.aV()
r.f=new A.au(new A.bd(t,B.bb,B.aP),s)
t=u?q:v.x
if(t==null)t=""
r.r!==$&&A.aV()
r.r=new A.au(new A.bd(t,B.bb,B.aP),s)
t=u?q:v.y
if(t==null)t=""
r.w!==$&&A.aV()
r.w=new A.au(new A.bd(t,B.bb,B.aP),s)
t=u?q:v.z
if(t==null)t=""
r.x!==$&&A.aV()
r.x=new A.au(new A.bd(t,B.bb,B.aP),s)
t=u?q:v.c
r.y=t==null?D.zV:t
t=u?q:v.d
r.z=t==null?w.f:t
r.Q=u?q:v.e
r.as=u?q:v.f
t=u?q:v.Q
if(t==null)w=C.iDR(w.r,w.f)
else w=t
r.at=w
w=u?q:v.at
r.ax=w==null?0:w
w=u?q:v.as
r.ay=w===!0},
t(){var w,v=this,u=v.d
u===$&&A.d()
w=u.W$=$.ay()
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
RV(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$RV=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
o=C.hHh(p.y,p.w)
w=3
return A.b(A.m1(t.a.w,B.KM),$async$RV)
case 3:n=e
w=!o&&!n&&!t.a.x.w?4:5
break
case 4:p=t.c
p.toString
s=t.a
r=s.x
w=6
return A.b(C.b4m(0,s.y,p,"Subscribe to upload family photos (30 days).",s.z,"Family Tree Photos",r),$async$RV)
case 6:if(!e||t.c==null){w=1
break}p=t.a
C.idD(p.y,p.w)
t.a.bz()
case 5:w=7
return A.b(A.Eg(78,800),$async$RV)
case 7:q=e
if(q!=null&&t.c!=null)t.l(new C.dEV(t,q))
case 1:return A.h(u,v)}})
return A.i($async$RV,v)},
cho(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.d
k===$&&A.d()
w=B.a.i(k.a.a).toUpperCase()
if(w.length===0)return
k=l.c
k.toString
v=l.a.d
if(v==null)v=new C.ig(B.n.v(1000*Date.now()),w,D.zV,null,null,null,"","","","","",1,!1,0)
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
s=v.aJa(p,l.at,o,n,u,l.ay,w,q,m,t,r,s,l.ax)
A.a6(k,!1).N(s)},
acV(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$acV=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a.d
r=s==null?null:B.a.i(s.b)
if(r==null)r=""
s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dEU(r),s,null,!0,!0,x.y),$async$acV)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.c
s.toString
A.a6(s,!1).N(null)
s=t.a.as
if(s!=null)s.$0()
case 1:return A.h(u,v)}})
return A.i($async$acV,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.R(d).ax.a===B.I,i=new C.uC(j),h=l.a.e,g=A.T(h).k("X<1>"),f=A.B(new A.X(h,new C.dF3(l),g),g.k("L.E"))
h=j?B.ep:B.c
g=A.o(22)
w=l.a.c
v=x.p
w=A.a([new A.C(D.bMl,A.c(w,k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,17,k,k,B.u,k,k,!0,k,0.3,k,k,k,k,k,k),B.K,k,k),k)],v)
u=l.a
if(u.as!=null&&u.d!=null)w.push(A.ao(k,A.fJ(A.aN(!1,k,!0,new A.C(B.m9,A.V(B.es,B.pY,k,k,k,17),k),B.cz,!0,k,k,k,k,k,k,k,k,k,k,k,l.gbQe(),k,k,k,k,k,k,k),k,"Delete member",k,k,k),k,k,k,0,k,k))
u=j?B.kh:B.iO
t=A.bJ4(l.as)
if(l.as==null)s=A.V(B.q6,j?B.bu:B.bl,k,k,k,40)
else s=k
s=A.at(A.aA(k,new A.am(B.a0,k,B.ac,B.t,A.a([A.hu(u,t,s,k,42),A.ao(0,A.hu(B.bW,k,D.c_1,k,14),k,k,k,0,k,k)],v),k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,l.gchl(),k,k,k,k,k,k,!1,B.a4),k,k,k)
t=l.d
t===$&&A.d()
t=C.aG2(t,"Full name",B.mF,1,1,i,B.mV)
u=l.y
u===$&&A.d()
u=A.w(A.a([t,B.T,new C.bnW(i,u,new C.dF4(l),k)],v),B.l,k,B.e,B.i,0,B.p)
t=A.c("1. Parent",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.C,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
r=l.z
q=x.ac
p=A.a([D.bFC],q)
o=l.a.e
B.d.u(p,new A.O(o,new C.dF5(),A.T(o).k("O<1,eT<n?>>")))
o=x.bw
n=A.c("2. Spouse",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.C,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
m=l.Q
q=A.a([D.bFE],q)
B.d.u(q,new A.O(f,new C.dF7(),A.T(f).k("O<1,eT<n?>>")))
o=A.w(A.a([t,B.aj,new C.afZ(i,r,"Who is their parent?",p,new C.dF8(l),k,o),B.aA,n,B.aj,new C.afZ(i,m,"Who is their spouse / partner?",q,new C.dF9(l),k,o)],v),B.al,k,B.e,B.i,0,B.p)
q=l.f
q===$&&A.d()
q=C.aG2(q,"Birth date",D.as7,1,1,i,k)
m=l.r
m===$&&A.d()
m=C.aG2(m,"Birth place",B.a4y,1,1,i,k)
n=l.w
n===$&&A.d()
n=C.aG2(n,"Date of death (if deceased)",D.aui,1,1,i,k)
p=l.x
p===$&&A.d()
p=C.aG2(p,"Occupation",A8.RG,1,1,i,k)
r=l.e
r===$&&A.d()
r=A.a([new A.am(B.z,k,B.ac,B.t,w,k),B.aA,s,B.bx,new C.ag_(i,"Identity",u,k),B.af,new C.ag_(i,"Family links",o,k),B.af,new C.ag_(i,"Life details",A.w(A.a([q,B.T,m,B.T,n,B.T,p,B.T,C.aG2(r,"Notes",B.li,5,3,i,k)],v),B.l,k,B.e,B.i,0,B.p),k),B.af,new C.aG1(i,"Child order",l.cq1(l.at),new C.dFa(l),new C.dFb(l),k)],v)
w=l.a
u=w.d
if(u!=null)w=C.hwa(w.r,u.a).length!==0
else w=!1
if(w){w=l.ax
u=w===0?"Uses tree default":"Show "+w+", rest in menu"
w=w>0?new C.dFc(l):k
B.d.u(r,A.a([B.T,new C.aG1(i,"Visible in tree",u,w,new C.dFd(l),k)],v))}r.push(B.T)
w=j?B.kh:B.iO
u=A.o(14)
t=A.K(j?B.ew:B.bP,B.r,1)
s=A.c("Hidden member",k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r.push(A.q(k,A.ji(k,B.bW,k,B.ag,k,new C.dFe(l),k,A.c("Hide from the tree canvas",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,s,l.ay),B.f,k,k,new A.p(w,k,t,u,k,k,B.m),k,k,k,k,B.aoH,k,k,k))
r.push(B.bx)
w=j?B.aT:B.ay
j=j?B.ew:B.bP
r.push(A.A(A.a([A.E(A.dW(B.oA,new C.dF6(d),A.dm(k,k,k,k,k,k,k,k,k,w,k,k,B.cq,k,new A.ba(A.o(14),B.a1),new A.ax(j,1,B.r,-1),k,k,k,k)),1),B.bd,A.E(A.bI(D.fyS,k,l.gchn(),A.bp(B.aZ,k,k,0,B.c,k,B.cq,k,new A.ba(A.o(14),B.a1),k,k,k)),2)],v),B.l,k,B.e,B.i,0,k,k))
r.push(B.at)
return A.en(B.fi,k,B.ag,h,new A.a4(420,k,A.cb(A.w(r,B.al,k,B.e,B.P,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),k),D.apF,k,B.aoU,new A.ba(g,B.a1),k,k)},
cq1(d){var w=B.n.F(d,100)
if(w>=11&&w<=13)return""+d+"th child"
w=""+d
switch(B.n.F(d,10)){case 1:return w+"st child"
case 2:return w+"nd child"
case 3:return w+"rd child"
default:return w+"th child"}}}
C.ag_.prototype={
C(d){var w=null,v=this.c.a,u=A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,10,w,w,B.C,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.kh:B.iO,s=A.o(16)
return A.w(A.a([new A.C(B.a35,u,w),A.q(w,this.e,B.f,w,w,new A.p(t,w,A.K(v?B.ew:B.bP,B.r,1),s,w,w,B.m),w,w,w,w,B.bg,w,w,1/0)],x.p),B.B,w,B.e,B.i,0,B.p)}}
C.bnX.prototype={
C(d){var w,v=this,u=null,t=v.c.a,s=t?B.ep:B.c,r=A.o(12),q=A.K((t?B.ew:B.bP).j(0.85),B.r,1),p=v.r
if(p==null)p=B.an
w=A.l(u,u,t?B.aT:B.ay,u,u,u,u,u,u,u,u,14,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u)
return A.q(u,A.aP(u,B.M,!1,u,!0,B.t,u,A.aQ(),v.d,u,u,u,u,u,2,A.bB(u,B.f_,u,B.tR,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.l(u,u,t?B.bu:B.bl,u,u,u,u,u,u,u,u,u,u,u,B.cD,u,u,!0,u,u,u,u,u,u,u,u),v.e,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,A.V(v.f,B.bW,u,u,u,20),u,u,u,u,u,u,u,u,u,u,u,u),B.y,!0,u,!0,u,!1,u,B.am,u,u,u,u,u,u,u,u,u,v.x,v.w,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ad,u,u,u,u,u,u,u,u,u,u,u,w,!0,B.a8,u,p,u,u,u,u),B.f,u,u,new A.p(s,u,q,r,u,u,B.m),u,u,u,u,u,u,u,u)}}
C.afZ.prototype={
C(d){var w=this,v=null,u=w.c.a,t=u?B.ep:B.c,s=A.o(12),r=A.K((u?B.ew:B.bP).j(0.85),B.r,1),q=A.V(B.tY,u?B.bu:B.bl,v,v,v,v),p=A.l(v,v,u?B.aT:B.ay,v,v,v,v,v,v,v,v,14,v,v,B.a7,v,v,!0,v,v,v,v,v,v,v,v),o=u?B.ep:B.c
return A.q(v,new A.F4(A.a74(v,o,A.c(w.f,v,v,v,v,v,v,A.l(v,v,u?B.bu:B.bl,v,v,v,v,v,v,v,v,v,v,v,B.cD,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q,!1,!0,w.r,w.w,p,v,w.d,w.$ti.c),v),B.f,v,v,new A.p(t,v,r,s,v,v,B.m),v,v,v,v,B.le,v,v,v)}}
C.bnW.prototype={
C(d){var w=new C.dFf(this)
return A.A(A.a([w.$3(D.xn,"Male",B.Ro),B.aa,w.$3(D.p5,"Female",B.R9),B.aa,w.$3(D.zV,"Other",B.of)],x.p),B.l,null,B.e,B.i,0,null,null)}}
C.aG1.prototype={
C(d){var w=this,v=null,u=w.c,t=u.a,s=t?B.kh:B.iO,r=A.o(14),q=A.K(t?B.ew:B.bP,B.r,1),p=A.c(w.d,v,v,v,v,v,v,A.l(v,v,t?B.aT:B.ay,v,v,v,v,v,v,v,v,13,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),o=x.p
return A.q(v,A.A(A.a([A.E(A.w(A.a([p,A.c(w.e,v,v,v,v,v,v,A.l(v,v,t?B.bu:B.bl,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.B,v,B.e,B.i,0,B.p),1),new C.aMs(u,B.xB,w.f,v),B.b5,new C.aMs(u,B.ii,w.r,v)],o),B.l,v,B.e,B.i,0,v,v),B.f,v,v,new A.p(s,v,q,r,v,v,B.m),v,v,v,v,B.en,v,v,v)}}
C.aMs.prototype={
C(d){var w,v,u,t,s=this,r=null,q=s.e,p=q!=null
if(p)w=B.bW.j(0.12)
else w=s.c.a?B.ep:B.c
v=A.o(10)
u=A.o(10)
if(p)t=B.bW
else t=(s.c.a?B.bu:B.bl).j(0.4)
return A.aE(!1,B.a3,!0,v,A.aN(!1,u,!0,new A.a4(36,36,A.V(s.d,t,r,r,r,20),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,w,0,r,r,r,r,r,B.ai)}}
C.ag0.prototype={
bZE(d){switch(d.a){case 0:return B.bW
case 1:return B.bI
case 2:return B.cH}},
bZF(d){switch(d.a){case 0:return"Male"
case 1:return"Female"
case 2:return"Not specified"}},
b2j(d){var w,v,u,t
if(d==null||d.length===0)return"\u2014"
for(w=this.d.f,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===d)return t.b}return"\u2014"},
BG(d,e,f){var w,v,u,t,s,r,q,p=null,o=B.a.i(e)
if(o.length===0)o="\u2014"
w=this.e.a
v=w?B.ep:B.c
u=A.o(12)
t=A.K((w?B.ew:B.bP).j(0.85),B.r,1)
s=x.p
r=A.a([],s)
B.d.u(r,A.a([A.V(f,B.bW,p,p,p,18),B.ar],s))
q=A.c(d.toUpperCase(),p,p,p,p,p,p,A.l(p,p,w?B.bu:B.bl,p,p,p,p,p,p,p,p,9,p,p,B.C,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
r.push(A.E(A.w(A.a([q,B.at,A.c(o,p,p,p,p,p,p,A.l(p,p,w?B.aT:B.ay,p,p,p,p,p,p,p,p,14,p,p,B.O,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.B,p,B.e,B.i,0,B.p),1))
return A.q(p,A.A(r,B.B,p,B.e,B.i,0,p,p),B.f,p,p,new A.p(v,p,t,u,p,p,B.m),p,p,p,B.cA,B.zD,p,p,1/0)},
ahN(d,e){var w=null,v=this.e.a,u=A.c(d.toUpperCase(),w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,10,w,w,B.C,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.kh:B.iO,s=A.o(16),r=A.K(v?B.ew:B.bP,B.r,1)
return A.w(A.a([new A.C(B.a35,u,w),A.q(w,A.w(e,B.l,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(t,w,r,s,w,w,B.m),w,w,w,w,B.bS,w,w,1/0)],x.p),B.B,w,B.e,B.i,0,B.p)},
C(d){var w,v,u,t=this,s=null,r=t.d,q=t.c,p=C.hYV(r,q),o=q.c,n=t.bZE(o),m=A.bJ4(q.f),l=t.e.a,k=l?B.ep:B.c,j=A.o(22),i=q.b,h=A.c(i,s,s,s,s,s,s,A.l(s,s,l?B.aT:B.ay,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
r=r.y===D.lg?"Shared family tree \xb7 view only":"Member profile"
r=A.c(r,s,s,s,s,s,s,A.l(s,s,l?B.bu:B.bl,s,s,s,s,s,s,s,s,12,s,s,B.a7,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
w=A.K(n,B.r,3)
v=A.a([new A.ac(0,B.G,n.j(0.25),B.J,12)],x.V)
u=n.j(0.12)
l=A.at(A.q(s,A.hu(u,m,m==null?A.V(B.q6,n,s,s,s,48):s,s,52),B.f,s,s,new A.p(s,s,w,s,v,s,B.a6),s,s,s,s,B.eH,s,s,s),s,s,s)
w=n.j(0.14)
v=A.o(20)
u=A.K(n.j(0.45),B.r,1)
v=A.at(A.q(s,A.c(t.bZF(o),s,s,s,s,s,s,A.l(s,s,n,s,s,s,s,s,s,s,s,12,s,s,B.C,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.p(w,s,u,v,s,s,B.m),s,s,s,s,B.lF,s,s,s),s,s,s)
u=x.p
i=A.a([t.BG("Full name",i,B.mF)],u)
if(p>0)i.push(t.BG("Child order","#"+p,B.Rf))
r=A.a([h,B.at,r,B.aN,l,B.T,v,B.bx,t.ahN("Identity",i),B.af,t.ahN("Life details",A.a([t.BG("Birth date",q.w,D.as7),t.BG("Birth place",q.x,B.a4y),t.BG("Date of death",q.y,D.aui),t.BG("Occupation",q.z,A8.RG)],u)),B.af,t.ahN("Family links",A.a([t.BG("1. Parent",t.b2j(q.d),B.Iu),t.BG("2. Spouse",t.b2j(q.e),B.IJ)],u))],u)
q=q.r
if(B.a.i(q).length!==0)B.d.u(r,A.a([B.af,t.ahN("Notes",A.a([t.BG("Notes",q,B.li)],u))],u))
r.push(B.bx)
r.push(A.bI(B.Mp,s,new C.dFp(d),A.bp(B.aZ,s,s,s,s,s,B.cq,s,new A.ba(A.o(14),B.a1),s,s,s)))
return A.eG(s,k,new A.cO(B.mq,A.cb(A.w(r,B.al,s,B.e,B.P,0,B.p),B.t,s,B.y,s,s,B.xi,s,s,B.ah),s),s,s,s,B.I6,s,B.db,s,new A.ba(j,B.a1),s)}}
C.Hb.prototype={
C(d){var w,v=this,u=null,t=v.r
if(t==null)t=v.f.a?B.bu:B.bl
w=t.j(v.f.a?0.14:0.08)
return new A.C(B.rq,A.fJ(A.aE(!1,B.a3,!0,A.o(8),A.aN(!1,A.o(8),!0,new A.a4(30,30,A.V(v.d,t,u,u,u,16),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,v.e,u,u,u,u,u,u,u),B.f,w,0,u,u,u,u,u,B.ai),u,v.c,u,u,u),u)}}
C.atc.prototype={
fe(){var w,v,u=this,t=x.N,s=A.S(t,x.z)
s.n(0,"marker","ngmyFamilyTreeSync")
s.n(0,"version",1)
s.n(0,"code",u.a)
s.n(0,"ownerEmail",u.b)
s.n(0,"exportedAt",u.d.aa().af())
w=u.c
v=A.T(w).k("O<1,a9<n,@>>")
w=A.B(new A.O(w,new C.cjS(),v),v.k("aj.E"))
s.n(0,"trees",w)
w=u.e
if(w.a!==0)s.n(0,"familyBooks",w.j9(w,new C.cjT(),t,x.fO))
return s}}
C.atd.prototype={
R(){return new C.aHC(A.a([],x.bF))},
gd6(){return this.c}}
C.aHC.prototype={
Y(){this.a5()
this.LA()},
LA(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$LA=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.cjW(t.a.c),$async$LA)
case 3:r=e
w=4
return A.b(C.BR(t.a.c),$async$LA)
case 4:q=e
p=t.a
if(!p.r)s=p.e||J.rN(q,new C.ebl(t))
else s=!1
if(t.c==null){w=1
break}t.l(new C.ebm(t,r,s))
case 1:return A.h(u,v)}})
return A.i($async$LA,v)},
zX(d){var w=null,v=this.c
if(v==null)return
v.M(x.q).f.T(A.b3(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
Ms(d,e){return this.cQl(d,e)},
cQl(d,e){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this
var $async$Ms=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.r){w=1
break}q.l(new C.ebq(q,e))
t=3
w=6
return A.b(d.$0(),$async$Ms)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null){q.l(new C.ebr(q))
$.eP.mZ()}w=r.pop()
break
case 5:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Ms,v)},
a_6(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a_6=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.q2(r,s.c,s.e),$async$a_6)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.Ms(new C.ebi(t),"Preparing download\u2026"),$async$a_6)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a_6,v)},
a_a(d){return this.bXt(d)},
bXt(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a_a=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.q2(r,s.c,s.e),$async$a_a)
case 3:if(!f||t.c==null){w=1
break}w=4
return A.b(t.Ms(new C.ebj(t,d),"Preparing file\u2026"),$async$a_a)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a_a,v)},
ajW(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m
var $async$ajW=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.yc.cq().O8(B.UA,B.vu,!0),$async$ajW)
case 7:r=e
o=r
q=o==null?null:J.eF(o.a)
if(q==null){u=null
w=1
break}if(q.c!=null){o=q.c
o.toString
o=!B.aI.gau(o)}else o=!1
if(o){o=q.c
o.toString
o=A.k1(o,0,null)
u=o
w=1
break}t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.ad(m)
$.an.$1("[family tree sync pick] file_picker: "+A.v(p))
w=6
break
case 3:w=2
break
case 6:u=A.I5()
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ajW,v)},
a_O(d){return this.c72(d)},
c72(d){var w=0,v=A.j(x.H),u=this
var $async$a_O=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Ms(new C.ebk(u,d),"Restoring family trees\u2026"),$async$a_O)
case 2:return A.h(null,v)}})
return A.i($async$a_O,v)},
a_N(){var w=0,v=A.j(x.H),u,t=this,s
var $async$a_N=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ajW(),$async$a_N)
case 3:s=e
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(t.a_O(s),$async$a_N)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a_N,v)},
a5c(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a5c=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.q2(r,s.c,s.e),$async$a5c)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.Ms(new C.ebp(t),"Creating QR code\u2026"),$async$a5c)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a5c,v)},
a4M(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a4M=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!A.Ee()){t.zX("Use a phone camera to scan, or upload the backup file on desktop.")
w=1
break}s=t.c
s.toString
w=3
return A.b(A.a6(s,!1).c7(A.e2(new C.ebn(),!0,null,x.N)),$async$a4M)
case 3:r=e
w=r!=null&&B.a.i(r).length!==0?4:5
break
case 4:w=6
return A.b(t.a_O(r),$async$a4M)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$a4M,v)},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.R(d).ax.a===B.I,n=o?B.CK:B.hZ,m=o?D.an9:B.aT,l=o?B.aM:B.bP,k=o?B.aT:B.ay,j=new C.doa(n,m,l,k,o?B.bQ:B.bl)
l=A.aI(p,p,p,p,A.V(B.eI,k,p,p,p,20),p,p,p,new C.ebt(d),p,p,p,p,p,p)
w=q.a.r?"Restore family tree":"Family tree sync"
w=A.eS(p,p,p,!0,!0,n,p,1,!0,p,0,!1,p,!1,p,p,l,p,!0,0,p,p,p,p,A.c(w,p,p,p,p,p,p,A.l(p,p,k,p,p,p,p,p,p,p,p,17,p,p,B.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
l=q.a
v=l.r
l=l.e
u=x.p
t=A.a([],u)
if(q.e){s=q.a.e?"Scannable backup":"2 scans max"
B.d.u(t,A.a([A.E(C.dnJ(!0,B.jJ,B.aH,B.aH,q.r?p:q.gcGw(),j,s,"Show restore QR"),1),B.ar],u))}s=q.e
r=q.r?p:q.gcCw()
t.push(A.E(C.dnJ(!s,B.jK,B.b4,B.bj,r,j,"From another phone","Scan QR to restore"),1))
t=A.A(t,B.l,p,B.e,B.i,0,p,p)
r=A.a([],u)
if(q.e)B.d.u(r,A.a([A.E(C.dnJ(!1,B.hR,B.aZ,B.bW,q.r?p:q.gbXm(),j,"Photos & books included","Download all trees"),1),B.ar],u))
s=q.a.r?"Restore shared file":"From saved file"
r.push(A.E(C.dnJ(!1,Q.Au,B.as,B.aQ,q.r?p:q.gc7_(),j,s,"Upload backup file"),1))
l=A.a([new C.bk6(v,l,p),B.lr,new C.afe(j,"QR restore",p),B.T,t,B.dg,new C.afe(j,"Backup files",p),B.T,A.A(r,B.l,p,B.e,B.i,0,p,p)],u)
if(q.e&&J.ab(q.d)>1&&q.a.f==null){v=A.a([B.lr,new C.afe(j,"One tree",p),B.T],u)
B.d.u(v,J.b8(q.d,new C.ebu(q,j),x.l))
B.d.u(l,v)}l=A.a([A.ck(l,p,p,Av.a2Y,p,p,B.ah,!1)],u)
if(q.r){v=A.o(18)
t=A.K(B.aZ.j(0.35),B.r,1)
s=A.a([new A.ac(0,B.G,B.v.j(o?0.3:0.1),B.dw,20)],x.V)
r=q.f
if(r==null)r="Working\u2026"
l.push(A.ao(24,A.bl(!0,A.q(p,A.A(A.a([Aw.aXS,B.bd,A.E(A.c(r,p,p,p,p,p,p,A.l(p,p,k,p,p,p,p,p,p,p,p,13,p,p,B.O,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),1)],u),B.l,p,B.e,B.i,0,p,p),B.f,p,p,new A.p(m,p,t,v,s,p,B.m),p,p,p,p,A1.Dv,p,p,p),!0,!1,B.ag,!0,!1),p,p,20,20,p,p))}return A.c5(w,n,new A.am(B.a0,p,B.ac,B.t,l,p),p,!1,!1,p,p)}}
C.doa.prototype={}
C.bk6.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w="Upload a file or scan a QR from someone who shared their tree. View only until you create your own tree."
else w=this.e?"Photos and family books stay on this device. Admin skips cloud codes.":"Full trees stay local. QR works 2 times \u2014 names & dates sync to cloud only."
v=A.o(24)
u=A.a([new A.ac(0,B.G,B.aZ.j(0.32),B.ky,28)],x.V)
t=A.ao(p,A.V(B.vN,B.c.j(0.07),p,p,p,110),p,p,p,-20,-10,p)
s=B.c.j(0.16)
r=A.o(18)
q=x.p
return A.q(p,new A.am(B.a0,p,B.ac,B.t,A.a([t,new A.C(B.ad,A.A(A.a([A.q(p,D.c8v,B.f,p,p,new A.p(s,p,A.K(B.c.j(0.35),B.r,1.5),r,p,p,B.m),p,56,p,p,p,p,p,56),B.px,A.E(A.w(A.a([D.h7m,B.N,A.c(w,p,p,p,p,p,p,A.l(p,p,B.c.j(0.9),p,p,p,p,p,p,p,p,13,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],q),B.B,p,B.e,B.i,0,B.p),1)],q),B.B,p,B.e,B.i,0,p,p),p)],q),p),B.f,p,p,new A.p(p,p,p,v,u,D.cgM,B.m),p,p,p,p,p,p,p,p)}}
C.afe.prototype={
C(d){var w=null
return A.A(A.a([A.q(w,w,B.f,w,w,new A.p(B.aZ,w,w,A.o(2),w,w,B.m),w,14,w,w,w,w,w,3),B.aa,A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.l(w,w,this.c.e,w,w,w,w,w,w,w,w,11,w,w,B.C,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.i,0,w,w)}}
C.bk4.prototype={
C(d){var w,v,u,t,s,r=this,q=null,p=r.x,o=A.o(18),n=A.o(18),m=r.c,l=r.y,k=l?B.aH.j(0.4):m.c
k=A.K(k,B.r,l?1.5:1)
l=l?A.a([new A.ac(0,B.G,B.aH.j(0.1),B.cO,12)],x.V):q
w=p==null?0.45:1
v=r.w.j(0.14)
u=A.o(12)
t=r.r
s=A.K(t.j(0.35),B.r,1)
return A.aE(!1,B.a3,!0,q,A.aN(!1,o,!0,A.eL(A.d4(new A.C(E.a2A,A.w(A.a([A.q(q,A.V(r.d,t,q,q,q,22),B.f,q,q,new A.p(v,q,s,u,q,q,B.m),q,q,q,q,B.vr,q,q,q),B.af,A.c(r.e,q,q,q,q,q,q,A.l(q,q,m.d,q,q,q,q,q,q,q,q,13,q,q,B.u,q,1.2,!0,q,q,q,q,q,q,q,q),q,q,q),B.bs,A.c(r.f,q,q,q,q,q,q,A.l(q,q,m.e,q,q,q,q,q,q,q,q,11,q,q,B.cD,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],x.p),B.B,q,B.e,B.i,0,B.p),q),w),q,new A.p(m.b,q,k,n,l,q,B.m),q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,p,q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.ai)}}
C.bk9.prototype={
C(d){var w=this,v=null,u=A.o(18),t=A.o(18),s=w.c,r=A.K(s.c,B.r,1),q=B.aZ.j(0.14),p=A.o(12),o=s.e,n=x.p
return A.aE(!1,B.a3,!0,v,A.aN(!1,u,!0,A.eL(new A.C(B.f3,A.A(A.a([A.q(v,D.c7E,B.f,v,v,new A.p(q,v,A.K(B.aZ.j(0.35),B.r,1),p,v,v,B.m),v,v,v,v,B.vr,v,v,v),B.bd,A.E(A.w(A.a([A.c(w.d,v,v,v,v,v,v,A.l(v,v,s.d,v,v,v,v,v,v,v,v,v,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(""+w.e+" members",v,v,v,v,v,v,A.l(v,v,o,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],n),B.B,v,B.e,B.i,0,B.p),1),A.V(B.hR,o,v,v,v,20)],n),B.l,v,B.e,B.i,0,v,v),v),v,new A.p(s.b,v,r,t,v,v,B.m),v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v),B.f,B.L,0,v,v,v,v,v,B.ai)}}
C.a1W.prototype={
R(){return new C.aHB()},
gd6(){return this.c}}
C.aHB.prototype={
Y(){this.a5()
this.acs()},
acs(){var w=0,v=A.j(x.H),u=this,t
var $async$acs=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(R.b72(u.a.c,B.Fn),$async$acs)
case 2:t=e
if(u.c!=null)u.l(new C.ebd(u,t))
return A.h(null,v)}})
return A.i($async$acs,v)},
aln(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$aln=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}q.l(new C.ebe(q))
t=4
p=R.hJ8(q.a.d,B.Fn)
if(p==null){n=A.be("Could not read this QR code.")
throw A.Y(n)}n=q.a
m=n.c
l=n.d
w=7
return A.b(R.avA(n.e,m,l,B.Fn,p,n.f),$async$aln)
case 7:if(q.c==null){r=[1]
w=5
break}q.l(new C.ebf(q))
q.c.M(x.q).f.T(D.fIw)
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.ad(j)
n=q.c
if(n==null){r=[1]
w=5
break}n.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(B.a.ev(J.k(o),"StateError: ",""),null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.ebg(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aln,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.R(d).ax.a===B.I,o=p?B.o_:B.nk,n=p?B.j0:B.c,m=r.a.f,l=m>=999?"Unlimited (admin)":""+m+" scans left"
m=A.eS(q,q,q,!0,!0,o,q,1,!0,q,0,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,D.hoi,q,q,q,1,q,!0)
w=A.o(24)
v=A.K(B.aZ.j(0.35),B.r,1)
u=A.qB(q,q,!1,r.a.d,q,!0,!0,q,!1,B.c)
t=A.c(l,q,q,q,q,q,q,A.l(q,q,B.aZ,q,q,q,q,q,q,q,q,q,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=x.p
w=A.E(A.q(q,A.w(A.a([B.N,u,B.bx,t,B.N,A.c("Scan on another phone to restore photos, family book, and all tree details. Works only 2 times total.",q,q,q,q,q,q,A.l(q,q,p?B.aR:B.ao,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s),B.l,q,B.ba,B.i,0,B.p),B.f,q,q,new A.p(n,q,v,w,q,q,B.m),q,q,q,q,B.ad,q,q,1/0),1)
v=r.a.e
v=A.c("Code: "+v,q,q,q,q,q,q,A.l(q,q,p?B.ab:B.bw,q,q,q,q,q,q,q,q,q,q,q,B.O,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
u=r.d
t=u||r.e===!0?q:r.gcCd()
if(u)u=B.LM
else u=A.V(r.e===!0?B.h6:Ab.a4r,q,q,q,q,q)
w=A.a([w,B.af,v,B.af,new A.a4(1/0,q,A.eo(u,q,A.c(r.e===!0?"Saved in QR Generator":"Save to QR Generator",q,q,q,q,q,q,B.cg,q,q,q),t,A.dm(q,q,q,q,q,q,q,q,q,B.aZ,q,B.hw,q,q,q,new A.ax(B.aZ.j(0.55),1,B.r,-1),q,q,q,q)),q)],s)
if(r.e===!0)w.push(new A.C(B.hr,A.c("Labeled \u201cNGMY Family Tree\u201d in Hub \u2192 QR Code Generator \u2192 Saved. Delete it there to save a new one.",q,q,q,q,q,q,A.l(q,q,p?B.aE:B.ao,q,q,q,q,q,q,q,q,11,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),B.K,q,q),q))
w.push(B.T)
w.push(new A.a4(1/0,q,A.bI(Ah.BR,q,new C.ebh(d),A.bp(B.aZ,q,q,q,q,B.hw,q,q,q,q,q,q)),q))
return A.c5(m,o,new A.C(B.ad,A.w(w,B.l,q,B.e,B.i,0,B.p),q),q,!1,!1,q,q)}}
C.a1X.prototype={
R(){return new C.bpt(A.An(B.zs,B.oH,B.vU))}}
C.bpt.prototype={
t(){this.d.t()
this.a4()},
C(d){var w=null
return A.c5(A.eS(w,w,w,!0,!0,B.v,w,1,!0,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.hfM,w,w,w,1,w,!0),B.v,A.Am(this.d,B.c2,new C.ebv(this,d)),w,!1,!1,w,w)}}
C.b2L.prototype={
C(d){var w=null
return A.c(this.c,w,w,w,w,w,w,A.l(w,w,w,w,w,w,w,w,"Noto Color Emoji",B.U1,w,this.d,w,w,w,w,1,!0,w,w,w,w,w,w,w,w),w,w,w)}}
C.mr.prototype={}
C.a8X.prototype={
R(){return new C.bp6(null,null)}}
C.bp6.prototype={
Y(){var w=this,v=null
w.a5()
w.d=A.br(v,B.vi,v,1,v,w)
w.e=A.br(v,B.p0,v,1,v,w)
w.a.toString
w.d.d2(0)
w.e.d2(0)},
bB(d){var w,v,u=this
u.bJ(d)
u.a.toString
w=u.d
w===$&&A.d()
v=w.r
if(!(v!=null&&v.a!=null))w.d2(0)
w=u.e
w===$&&A.d()
v=w.r
if(!(v!=null&&v.a!=null))w.d2(0)},
t(){var w=this.d
w===$&&A.d()
w.t()
w=this.e
w===$&&A.d()
w.t()
this.bDc()},
C(d){var w,v,u=this,t=B.d.du(D.a8C,new C.dXn(u),new C.dXo())
u.a.toString
w=u.d
w===$&&A.d()
v=u.e
v===$&&A.d()
return A.cI3(A.ca(new A.hy(A.a([w,v],x.dS)),new C.dXp(u,t),null),!0)}}
C.bp5.prototype={
a6(d,e){var w,v,u,t,s,r,q,p=this
switch(p.b){case"construction":p.b7e(d,e)
break
case"house":p.mD(d,e,D.drc)
w=p.c
v=0.5+0.5*Math.sin(w*3.141592653589793*2)
u=e.gdk()
$.U()
t=A.M()
t.r=B.c.j(0.18+v*0.12).gp(0)
d.P(new A.m(e.a*0.5,e.b*0.38),u*(0.22+v*0.06),t)
p.mJ(d,e,B.c.j(0.4),-w*3.141592653589793*2,20)
p.Cw(d,e,12)
p.zv(d,e,B.lB,5,14)
break
case"grocery":p.cqN(d,e)
break
case"calculator":p.cqu(d,e)
break
case"lumber":p.cqV(d,e)
break
case"kitchen":p.cqQ(d,e)
break
case"landscape":p.mD(d,e,D.drO)
s=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
w=e.b
u=w*0.72
s.E(new A.b0(0,u))
t=e.a
r=p.c*3.141592653589793*2
s.E(new A.co(t*0.25,w*(0.62+Math.sin(r)*0.04),t*0.5,u))
s.E(new A.co(t*0.75,w*(0.82+Math.cos(r)*0.04),t,w*0.68))
s.E(new A.aq(t,w))
s.E(new A.aq(0,w))
s.E(new A.bA())
w=A.M()
w.r=B.eu.j(0.85).gp(0)
d.ae(s,w)
p.Cw(d,e,8)
p.zv(d,e,B.iQ,4,18)
break
case"plumbing":p.cr4(d,e)
break
case"electrical":p.mD(d,e,D.dEK)
w=p.c
q=(Math.sin(w*3.141592653589793*4)+1)/2
$.U()
u=A.M()
u.r=B.c.j(q*0.12).gp(0)
d.aF(new A.a5(0,0,0+e.a,0+e.b),u)
p.mJ(d,e,B.c.j(0.5+q*0.3),-w*3.141592653589793*3,10)
p.mJ(d,e,B.oW.j(0.35+q*0.2),p.d*3.141592653589793*4,18)
p.Cw(d,e,10)
break
case"store":p.cre(d,e)
break
case"paint_remodel":p.cr_(d,e)
break
case"roofing":p.cr6(d,e)
break
case"warehouse":p.crl(d,e)
break
case"vehicles":p.crj(d,e)
break
case"farm":p.cqH(d,e)
break
case"restaurant":p.cr5(d,e)
break
case"tools":p.crh(d,e)
break
case"wallet":p.crk(d,e)
break
case"concrete":p.cqA(d,e)
break
case"blueprint":p.cqs(d,e)
break
default:p.b7e(d,e)}},
mD(d,e,f){var w,v=new A.a5(0,0,0+e.a,0+e.b)
$.U()
w=A.M()
w.san(new A.a7(B.ax,B.aD,B.w,f,null,null).aB(0,v))
d.aF(v,w)},
mJ(d,e,f,g,h){var w,v,u,t=new A.m(e.a/2,e.b/2),s=e.gdk()/2-h
$.U()
w=A.M()
w.b=B.ae
w.c=2.4
w.r=f.gp(0)
for(v=0;v<24;++v){u=v/24*3.141592653589793*2+g
d.cQ(A.c0(t,s),u,u+0.1439896632895322-u,!1,w)}},
zv(d,e,f,g,h){var w,v,u,t,s,r,q=e.a/2,p=e.b/2,o=e.gdk()/2-h
for(w=this.c*3.141592653589793*2,v=0;v<g;++v){u=w+v/g*3.141592653589793*2
t=Math.cos(u)
s=Math.sin(u)
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=f.j(0.55+0.35*Math.sin(u*2)).gp(0)
d.P(new A.m(q+t*o,p+s*o),3.5,r)}},
Cw(d,e,f){var w,v,u,t,s,r,q,p
for(w=this.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<f;++t){s=(Math.sin(w+t*0.8)+1)/2
r=B.h.F(t*0.17,0.9)
q=B.h.F(t*0.23,0.85)
$.U()
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.c.j(0.2+s*0.6).gp(0)
d.P(new A.m(v*(r+0.05),u*(q+0.08)),1.5+s*2.5,p)}},
b7e(d,e){var w,v=this
v.mD(d,e,D.dCP)
w=v.c
v.mJ(d,e,B.c.j(0.55),w*3.141592653589793*2,12)
v.mJ(d,e,B.bO.j(0.45),-w*3.141592653589793*1.4,22)
v.bVj(d,e,B.i1,w)
v.zv(d,e,B.c.j(0.7),6,8)},
bVj(d,e,f,g){var w,v,u,t,s,r
$.U()
w=A.M()
w.r=f.j(0.35).gp(0)
for(v=e.b,u=g*3.141592653589793*2,t=16+(e.a-32),s=0;s<3;++s){r=v*(0.25+s*0.22)+Math.sin(u+s)*4
d.aF(new A.a5(16,r,t,r+3),w)}},
cqN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mD(d,e,D.cCO)
for(w=l.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<6;++t){s=w+t*1.1
r=B.n.F(t,3)
q=Math.sin(s)
p=B.n.ao(t,3)
o=Math.cos(s*0.8)
n=B.n.F(t,2)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=D.dp9[B.n.F(t,4)].j(0.85).gp(0)
d.P(new A.m(v*(0.15+r*0.28)+q*8,u*(0.18+p*0.55)+o*10),7+n*2,m)}l.mJ(d,e,B.c.j(0.35),w,16)
l.zv(d,e,B.iQ,5,12)},
cqu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
i.mD(d,e,D.cCW)
w=i.c*3.141592653589793
v=w*2
u=0.5+0.5*Math.sin(v)
t=e.a
s=e.b
r=e.gdk()
$.U()
q=A.M()
q.r=B.c.j(0.1+u*0.12).gp(0)
d.P(new A.m(t/2,s/2),r*(0.18+u*0.08),q)
p=A.h2(h,B.cK,h,h,h,h,B.a8,B.cb,h,B.e8,B.cc)
for(o=0;o<6;++o){n=v+o*0.9
r=D.dtO[o]
q=B.c.j(0.35+0.25*Math.sin(n))
m=B.n.F(o,2)
p.sb1(0,new A.eI(r,h,h,B.cW,h,h,h,h,h,h,new A.H(!0,q,h,h,h,h,14+m*4,B.C,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.eO()
p.a6(d,new A.m(t*(0.08+B.n.F(o,3)*0.3)+Math.sin(n)*6,s*(0.12+B.n.ao(o,3)*0.62)+Math.cos(n)*5))}for(v=i.d,r=v*3.141592653589793,q=r*2,o=0;o<6;++o){n=q+o*0.85
m=D.cCZ[o]
l=B.kF.j(0.28+0.3*Math.sin(n))
k=B.n.F(o,2)
p.sb1(0,new A.eI(m,h,h,B.cW,h,h,h,h,h,h,new A.H(!0,l,h,h,h,h,12+k*3,B.C,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.eO()
p.a6(d,new A.m(t*(0.55+B.n.F(o,3)*0.12)+Math.cos(n)*7,s*(0.08+B.n.ao(o,3)*0.38)+Math.sin(n)*6))}i.mJ(d,e,B.c.j(0.35),w*1.5,14)
i.mJ(d,e,B.eQ.j(0.55),-v*3.141592653589793*2,8)
i.mJ(d,e,B.oQ.j(0.4),r*2.8,22)
i.zv(d,e,B.pU,8,10)
i.Cw(d,e,14)
for(w=v*0.35,t-=12,o=0;o<4;++o){j=s*B.h.F(w+o*0.22,0.9)
$.U()
v=new A.ar(B.V,B.S,B.X,B.Y,B.W)
v.r=B.c.j(0.08+0.06*Math.sin(q+o)).gp(0)
v.c=1.2
d.ag(new A.m(12,j),new A.m(t,j),v)}},
cqV(d,e){var w,v,u,t,s,r,q,p,o=this
o.mD(d,e,W.aE8)
for(w=o.c*3.141592653589793*2,v=e.b*0.14,u=20+(e.a-40),t=0;t<5;++t){s=Math.sin(w+t*0.7)
r=v+t*v
q=A.bx(new A.a5(20,r,u,r+10),B.hv)
$.U()
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=A.ap(B.he,B.nP,(s+1)/2).gp(0)
d.aq(q,p)}o.mJ(d,e,B.he.j(0.35),w,15)
o.Cw(d,e,8)},
cqQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mD(d,e,D.dpI)
for(w=l.c,v=w*3.141592653589793*2,u=e.a,t=e.b,s=0;s<8;++s){r=v+s*0.75
q=(Math.sin(r)+1)/2
p=B.h.F(s*0.11,0.85)
o=Math.sin(r*1.3)
n=B.h.F(s*0.13,0.7)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=B.c.j(0.25+q*0.55).gp(0)
d.P(new A.m(u*(0.1+p)+o*12,t*(0.15+n)),2+q*3,m)}l.mJ(d,e,B.bO.j(0.4),-w*3.141592653589793*2.2,11)
l.zv(d,e,B.qT,4,14)},
cr4(d,e){var w,v,u,t,s,r,q,p,o,n=this
n.mD(d,e,D.dca)
for(w=e.a,v=Math.abs(w),u=e.b,t=Math.abs(u),s=n.c*0.08,w/=2,u*=0.55,r=0;r<3;++r){q=Math.min(v,t)
p=B.h.F(s,0.12)
$.U()
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.ae
o.c=2
o.r=B.c.j(0.45-r*0.12).gp(0)
d.P(new A.m(w,u),q*(0.12+r*0.14+p),o)}n.zv(d,e,B.pX,6,12)
n.mJ(d,e,B.c.j(0.3),-n.d*3.141592653589793*2,18)},
cre(d,e){var w,v,u,t,s,r,q,p=this
p.mD(d,e,D.cQV)
for(w=p.c*3.141592653589793*2,v=e.a-28,u=v/4-4,t=0;t<4;++t){s=Math.sin(w+t*1.5)
r=14+t*v/4
r=A.bx(new A.a5(r,14,r+u,22),B.jM)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=A.ap(B.fB,B.bO,(s+1)/2).gp(0)
d.aq(r,q)}p.mJ(d,e,B.c.j(0.3),w,16)
p.Cw(d,e,8)
p.zv(d,e,B.wY,5,13)},
cr_(d,e){var w,v,u,t,s,r,q
this.mD(d,e,D.djq)
for(w=this.c,v=e.a,u=e.b,t=0;t<4;++t){s=B.h.F(w+t*0.2,1)
r=v*(0.18+t*0.18)
q=u*(0.15+s*0.55)
q=A.bx(new A.a5(r,q,r+8,q+(18+s*22)),B.iF)
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=[B.iL,B.dJ,B.bO,B.el][t].j(0.85).gp(0)
d.aq(q,r)}this.mJ(d,e,B.c.j(0.45),w*3.141592653589793*2.5,13)},
cr6(d,e){var w,v,u,t,s,r,q
this.mD(d,e,D.dgm)
for(w=e.b,v=this.c*0.35,u=e.a,t=0;t<8;++t){s=w*(0.12+B.h.F(v+t*0.12,0.75))
r=B.n.F(t,4)*0.22
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=B.c.j(0.25).gp(0)
q.c=1.5
d.ag(new A.m(u*(0.1+r),s),new A.m(u*(0.18+r),s+10),q)}this.zv(d,e,B.cG,7,11)},
crl(d,e){var w,v,u,t,s,r,q,p
this.mD(d,e,D.cTM)
for(w=this.c,v=w*3.141592653589793*2,u=e.b*0.55,t=e.a-44,s=0;s<4;++s){r=v+s
q=22+s*16
p=u-s*14+Math.sin(r)*4
p=A.bx(new A.a5(q,p,q+(t-s*8),p+16),B.hv)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=A.ap(B.cG,B.aT,(Math.sin(r)+1)/2).gp(0)
d.aq(p,q)}this.mJ(d,e,B.c.j(0.35),-w*3.141592653589793*1.8,15)},
crj(d,e){var w,v,u,t,s,r,q
this.mD(d,e,D.dJy)
for(w=e.a,v=this.c*0.45,u=e.b,t=0;t<5;++t){s=w*(B.h.F(v+t*0.18,1.1)-0.05)
r=u*(0.62+B.n.F(t,2)*0.08)
r=A.bx(new A.a5(s,r,s+28,r+8),B.hv)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=B.c.j(0.35+t*0.08).gp(0)
d.aq(r,q)}this.Cw(d,e,6)},
cqH(d,e){var w,v,u,t,s,r,q,p
this.mD(d,e,D.do4)
w=this.c*3.141592653589793*2
v=Math.sin(w)
u=e.a
t=e.b
$.U()
s=A.M()
s.r=B.oW.j(0.75).gp(0)
d.P(new A.m(u*0.82,t*0.18),14+(0.5+0.5*v)*4,s)
for(v=t*0.72,t*=0.52,r=0;r<6;++r){s=Math.sin(w+r)
q=u*(0.12+r*0.14)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.i_.j(0.85).gp(0)
p.c=3
d.ag(new A.m(q,v),new A.m(q+s*6,t),p)}this.mJ(d,e,B.oW.j(0.35),w,14)},
cr5(d,e){var w,v,u,t,s,r,q=this
q.mD(d,e,D.dr_)
for(w=q.c*3.141592653589793*2,v=e.a,u=e.b*0.42,t=0;t<4;++t){s=A.c1(new A.m(v*(0.28+t*0.16),u+Math.sin(w+t*0.9)*8),18,10)
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=B.c.j(0.22).gp(0)
d.c5(s,r)}q.zv(d,e,B.qT,5,16)
q.Cw(d,e,7)},
crh(d,e){var w,v,u,t,s,r,q,p,o=this
o.mD(d,e,D.dGD)
w=o.c
v=w*3.141592653589793
o.mJ(d,e,B.nP.j(0.55),v*3,10)
o.mJ(d,e,B.c.j(0.25),-w*3.141592653589793*2,24)
for(w=v*2,v=e.a/2,u=e.b/2,t=0;t<3;++t){s=w+t*2.1
r=Math.cos(s)
q=Math.sin(s)
$.U()
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.nP.j(0.8).gp(0)
d.P(new A.m(v+r*34,u+q*22),4,p)}},
crk(d,e){var w,v,u,t,s,r,q,p,o=this
o.mD(d,e,D.dKm)
for(w=o.c*3.141592653589793,v=w*2,u=e.a,t=e.b,s=0;s<5;++s){r=(Math.sin(v+s*1.2)+1)/2
q=u*(0.2+s*0.03)
p=t*(0.28+r*0.08)
p=A.bx(new A.a5(q,p,q+36,p+22),B.jM)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=A.ap(B.iQ,B.oW,r).gp(0)
d.aq(p,q)}o.Cw(d,e,9)
o.mJ(d,e,B.c.j(0.4),w*2.2,12)},
cqA(d,e){var w,v,u,t,s,r,q,p
this.mD(d,e,D.dx4)
w=this.c*3.141592653589793*2
v=e.a/2
u=e.b*0.55
t=A.c0(new A.m(v,u),34)
$.U()
s=A.M()
s.b=B.ae
s.c=5
s.r=B.c.j(0.45).gp(0)
d.cQ(t,w,3.7699111843077517,!1,s)
for(r=0;r<6;++r){q=w+r*1.05
t=Math.cos(q)
s=Math.sin(q)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.bP.j(0.85).gp(0)
d.P(new A.m(v+t*34,u+s*34),3,p)}},
cqs(d,e){var w,v,u,t,s,r,q
this.mD(d,e,D.dsc)
$.U()
w=A.M()
w.r=B.c.j(0.12).gp(0)
w.c=1
for(v=e.a,u=e.b,t=0;t<v;t+=18)d.ag(new A.m(t,0),new A.m(t,u),w)
for(s=0;s<u;s+=18)d.ag(new A.m(0,s),new A.m(v,s),w)
r=this.c
q=u*B.h.F(r*0.85,1)
$.U()
u=A.M()
u.r=B.dJ.j(0.45).gp(0)
d.aF(new A.a5(0,q,0+v,q+6),u)
this.mJ(d,e,B.lB.j(0.45),-r*3.141592653589793*2,11)},
aE(d){return d.c!==this.c||d.d!==this.d||d.b!==this.b}}
C.awl.prototype={
a2i(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a2i=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.aUR(),$async$a2i)
case 3:r=e
if(r==null){w=1
break}s=t.c
w=s!=null&&s!==r?4:5
break
case 4:w=6
return A.b(C.abd(s),$async$a2i)
case 6:case 5:t.d.$1(r)
case 1:return A.h(u,v)}})
return A.i($async$a2i,v)},
ajX(d){return this.ctK(d)},
ctK(d){var w=0,v=A.j(x.H),u=this,t
var $async$ajX=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.iNh(d),$async$ajX)
case 2:t=f
if(t!=null)u.d.$1(t)
return A.h(null,v)}})
return A.i($async$ajX,v)},
C(d){var w,v,u=null,t=A.R(d),s=this.c,r=s!=null&&B.a.i(s).length!==0
s=r?s:"ngmy:thumb:construction"
t=t.ax.a===B.I?B.kh:B.iO
w=x.p
v=A.a([C.aVd(!0,B.tb,1/0,B.q9,u,s,1/0)],w)
if(!r)v.push(new A.bQ(new A.p(u,u,u,u,u,new A.a7(B.aY,B.b2,B.w,A.a([B.L,B.v.j(0.35)],x.O),u,u),B.m),B.bn,new A.bK(B.aY,u,u,new A.C(B.tN,A.c("Pick a theme or your own photo",u,u,u,u,u,u,A.l(u,u,B.c.j(0.92),u,u,u,u,u,u,u,u,11,u,u,B.O,u,u,!0,u,u,u,u,u,B.aF7,u,u),u,u,u),u),u),u))
v.push(A.ao(8,A.A(A.a([A.E(A.di(D.c0O,u,D.h3o,new C.ctN(this,d),A.bp(B.aZ,u,u,u,B.c,u,B.jE,u,u,u,u,B.cp)),1),B.aa,A.E(A.eo(D.c9Q,u,D.hj0,this.gckg(),A.dm(u,u,B.v.j(0.35),u,u,u,u,u,u,B.c,u,u,B.jE,u,u,D.b9R,u,u,u,B.cp)),1)],w),B.l,u,B.e,B.i,0,u,u),u,u,8,8,u,u))
return new A.fD(1.7777777777777777,A.aE(!1,B.a3,!0,B.tb,new A.am(B.a0,u,B.b7,B.t,v,u),B.ap,t,0,u,u,u,u,u,B.ai),u)}}
C.aPT.prototype={
b_(){this.b9()
this.b6()
this.dU()},
t(){var w=this,v=w.bf$
if(v!=null)v.a8(0,w.gdP())
w.bf$=null
w.a4()}}
C.aYb.prototype={}
C.aYa.prototype={}
C.aWe.prototype={}
C.a0w.prototype={
R(){return new C.aCG()}}
C.aCG.prototype={
Y(){var w,v,u=this
u.a5()
u.a.toString
w=new A.bd("",B.bb,B.aP)
v=$.ay()
u.d!==$&&A.aV()
u.d=new A.au(w,v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.ay()
w.V$=0
this.a4()},
Mf(){var w,v,u=this,t=u.d
t===$&&A.d()
w=B.a.i(t.a.a)
if(w.length===0){u.c.M(x.q).f.T(D.fJ1)
return}t=u.c
t.toString
v=u.e
A.a6(t,!1).N(new C.aYb(w,v))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.R(d).ax.a===B.I,l=m?B.ep:B.c,k=A.o(20),j=A.q(n,D.c9t,B.f,n,n,new A.p(B.aZ.j(0.15),n,n,A.o(12),n,n,B.m),n,44,n,n,n,n,n,44),i=A.c("Create Project",n,n,n,n,n,n,A.l(n,n,m?B.aT:B.ay,n,n,n,n,n,n,n,n,18,n,n,B.u,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.E(A.w(A.a([i,B.bs,A.c("Add a thumbnail and budget items after creating.",n,n,n,n,n,n,A.l(n,n,m?B.bu:B.bl,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.B,n,B.e,B.i,0,B.p),1)
j=A.A(A.a([j,B.bd,i,A.aI(n,n,n,n,A.V(B.cE,m?B.bu:B.bl,n,n,n,n),n,n,n,new C.dfe(d),n,n,n,n,n,n)],h),B.l,n,B.e,B.i,0,n,n)
i=A.c("Project thumbnail (16:9)",n,n,n,n,n,n,A.l(n,n,m?B.bu:B.bl,n,n,n,n,n,n,n,n,12,n,n,B.O,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
w=A.c("Full animated preview \u2014 use Themes or Your photos below",n,n,n,n,n,n,A.l(n,n,m?B.bu:B.bl,n,n,n,n,n,n,n,n,11,n,n,B.cD,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
v=C.hJp(new C.dff(o),o.e)
u=o.d
u===$&&A.d()
t=A.l(n,n,m?B.aT:B.ay,n,n,n,n,n,n,n,n,n,n,n,B.a7,n,n,!0,n,n,n,n,n,n,n,n)
s=m?B.kh:B.iO
r=A.o(12)
q=A.o(12)
p=m?B.ew:B.bP
t=A.aP(n,B.M,!0,n,!0,B.t,n,A.aQ(),u,n,n,n,n,n,2,A.bB(n,new A.b6(4,r,B.dz),n,n,n,n,n,n,!0,new A.b6(4,q,new A.ax(p,1,B.r,-1)),n,n,n,n,n,s,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Kitchen remodel, Wedding, etc.",n,n,n,n,n,n,n,n,"Project name",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.y,!0,n,!0,n,!1,n,B.am,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new C.dfg(o),n,!1,n,n,!1,n,!0,n,B.ad,n,n,n,n,n,n,n,n,n,n,n,t,!0,B.a8,n,A_.LV,n,n,n,n)
u=m?B.aT:B.ay
m=m?B.ew:B.bP
return A.eG(n,l,new A.cO(B.mq,A.cb(A.w(A.a([j,B.aN,i,B.at,w,B.N,v,B.aN,t,B.bx,A.A(A.a([A.E(A.dW(B.dy,new C.dfh(d),A.dm(n,n,n,n,n,n,n,n,n,u,n,n,B.cq,n,new A.ba(A.o(12),B.a1),new A.ax(m,1,B.r,-1),n,n,n,n)),1),B.ar,A.E(A.bI(D.hjh,n,o.ga5x(),A.bp(B.aZ,n,n,n,B.c,n,B.cq,n,new A.ba(A.o(12),B.a1),n,n,n)),1)],h),B.l,n,B.e,B.i,0,n,n)],h),B.B,n,B.e,B.P,0,B.p),B.t,n,B.y,n,n,B.Dy,n,n,B.ah),n),n,n,n,B.Dz,n,B.db,n,new A.ba(k,B.a1),n)}}
C.a0v.prototype={
R(){return new C.aCF()}}
C.aCF.prototype={
Y(){this.a5()
var w=$.ay()
this.d!==$&&A.aV()
this.d=new A.au(B.aw,w)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.ay()
w.V$=0
this.a4()},
Mf(){var w,v=this.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0){this.c.M(x.q).f.T(D.fGD)
return}v=this.c
v.toString
A.a6(v,!1).N(new C.aYa(w))},
C(d){var w,v,u,t,s,r,q=null,p=A.R(d).ax.a===B.I,o=p?B.ep:B.c,n=A.o(20),m=A.q(q,D.c5J,B.f,q,q,new A.p(B.bW.j(0.15),q,q,A.o(12),q,q,B.m),q,44,q,q,q,q,q,44),l=A.c("Create Family Tree",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,18,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),k=x.p
l=A.E(A.w(A.a([l,B.bs,A.c("Build generations with photos, notes, and profiles.",q,q,q,q,q,q,A.l(q,q,p?B.bu:B.bl,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],k),B.B,q,B.e,B.i,0,B.p),1)
m=A.A(A.a([m,B.bd,l,A.aI(q,q,q,q,A.V(B.cE,p?B.bu:B.bl,q,q,q,q),q,q,q,new C.dfa(d),q,q,q,q,q,q)],k),B.l,q,B.e,B.i,0,q,q)
l=B.aZ.j(p?0.12:0.08)
w=A.o(12)
v=A.K(B.aZ.j(0.25),B.r,1)
u=A.V(B.arT,B.aZ.j(0.9),q,q,q,18)
l=A.q(q,A.A(A.a([u,B.ar,A.E(A.c("Example: Historia ya M'Bembe",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),1)],k),B.l,q,B.e,B.i,0,q,q),B.f,q,q,new A.p(l,q,v,w,q,q,B.m),q,q,q,q,B.bD,q,q,1/0)
w=this.d
w===$&&A.d()
v=A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,q,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q)
u=p?B.kh:B.iO
t=A.o(12)
s=A.o(12)
r=p?B.ew:B.bP
v=A.aP(q,B.M,!0,q,!0,B.t,q,A.aQ(),w,q,q,q,q,q,2,A.bB(q,new A.b6(4,t,B.dz),q,q,q,q,q,q,!0,new A.b6(4,s,new A.ax(r,1,B.r,-1)),q,q,q,q,q,u,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"Enter your family name or title",q,q,q,q,q,q,q,q,"Family tree name",!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.y,!0,q,!0,q,!1,q,B.am,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,q,q,new C.dfb(this),q,!1,q,q,!1,q,!0,q,B.ad,q,q,q,q,q,q,q,q,q,q,q,v,!0,B.a8,q,B.ls,q,q,q,q)
w=p?B.aT:B.ay
p=p?B.ew:B.bP
return A.eG(q,o,new A.cO(B.mq,A.cb(A.w(A.a([m,B.aN,l,B.aA,v,B.bx,A.A(A.a([A.E(A.dW(B.dy,new C.dfc(d),A.dm(q,q,q,q,q,q,q,q,q,w,q,q,B.cq,q,new A.ba(A.o(12),B.a1),new A.ax(p,1,B.r,-1),q,q,q,q)),1),B.ar,A.E(A.bI(D.hqC,q,this.ga5x(),A.bp(B.bW,q,q,q,B.c,q,B.cq,q,new A.ba(A.o(12),B.a1),q,q,q)),1)],k),B.l,q,B.e,B.i,0,q,q)],k),B.B,q,B.e,B.P,0,B.p),B.t,q,B.y,q,q,B.Dy,q,q,B.ah),q),q,q,q,B.Dz,q,B.db,q,new A.ba(n,B.a1),q)}}
C.a_W.prototype={
R(){return new C.aBh()}}
C.aBh.prototype={
Y(){var w,v=this
v.a5()
w=$.ay()
v.d!==$&&A.aV()
v.d=new A.au(B.aw,w)
v.e!==$&&A.aV()
v.e=new A.au(new A.bd("1",B.bb,B.aP),w)
v.f!==$&&A.aV()
v.f=new A.au(B.aw,w)
v.r!==$&&A.aV()
v.r=new A.au(B.aw,w)},
t(){var w,v=this,u=v.d
u===$&&A.d()
w=u.W$=$.ay()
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
gLv(){var w,v=this.e
v===$&&A.d()
w=A.cA(B.a.i(v.a.a))
if(w==null||w<=0)return 1
return w},
gan7(){var w=this.f
w===$&&A.d()
w=A.cA(B.a.i(w.a.a))
return w==null?0:w},
gba4(){var w,v=this.w
if(v==="other"){v=this.r
v===$&&A.d()
w=B.a.i(v.a.a)
return w.length===0?"units":w}return v},
aTV(d){var w,v=B.h.D(this.gLv()+d,0.25,999999),u=B.h.ba(v),t=this.e
t===$&&A.d()
if(v===u)u=B.n.v(B.h.L(v))
else{u=B.h.a2(v,2)
w=A.ag("\\.?0+$",!0,!1,!1,!1)
u=A.aD(u,w,"")}t.sb1(0,u)
this.l(new C.cM7())},
aCH(d,e,f,g){var w=null,v=g!=null?A.V(g,B.aZ,w,w,w,20):w,u=d.a,t=u?B.kh:B.iO,s=A.o(14),r=A.o(14)
u=u?B.ew:B.bP
return A.bB(w,new A.b6(4,s,B.dz),w,B.bD,w,w,w,w,!0,new A.b6(4,r,new A.ax(u,1,B.r,-1)),w,w,w,w,w,t,!0,w,w,w,w,new A.b6(4,A.o(14),B.agL),w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,e,!0,!0,!1,w,v,w,w,w,w,w,w,w,w,w,w,w,w)},
ckh(d,e,f){return this.aCH(d,e,f,null)},
Mf(){var w,v,u,t,s=this,r=s.d
r===$&&A.d()
w=B.a.i(r.a.a)
if(s.gan7()<=0){s.c.M(x.q).f.T(D.fKW)
return}r=s.c
r.toString
v=s.gLv()
u=s.gan7()
t=s.gba4()
A.a6(r,!1).N(new C.aWe(w,v,u,t))},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.R(d).ax.a===B.I,m=new C.uC(n),l=n?B.ep:B.c,k=A.o(24),j=x.O,i=A.a([B.aZ.j(0.22),B.bW.j(0.14)],j),h=A.o(14)
i=A.q(o,D.bZG,B.f,o,o,new A.p(o,o,A.K(B.aZ.j(0.35),B.r,1),h,o,new A.a7(B.a5,B.a9,B.w,i,o,o),B.m),o,48,o,o,o,o,o,48)
h=A.c("Add Budget Item",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,19,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
w=x.p
h=A.E(A.w(A.a([h,B.bs,A.c("Amount required \xb7 name optional",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,12,o,o,B.cD,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.i,0,B.p),1)
i=A.A(A.a([i,B.bd,h,A.aI(o,o,o,o,A.V(B.cE,n?B.bu:B.bl,o,o,o,o),o,o,o,new C.cMd(d),o,o,o,o,o,o)],w),B.l,o,B.e,B.i,0,o,o)
h=p.d
h===$&&A.d()
v=A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o)
v=A.aP(o,B.M,!0,o,!0,B.t,o,A.aQ(),h,o,o,o,o,o,2,p.aCH(m,"Item name (optional)","Lumber, paint, labor\u2026",B.Rm),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,A_.LV,o,o,o,o)
h=A.c("Units",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,12,o,o,B.C,o,o,!0,o,0.3,o,o,o,o,o,o),o,o,o)
u=n?B.kh:B.iO
t=A.o(14)
s=A.K(n?B.ew:B.bP,B.r,1)
r=A.aI(o,o,o,o,A.V(B.xB,n?B.aT:B.ay,o,o,o,20),o,o,o,new C.cMe(p),o,o,o,o,o,B.cp)
q=p.e
q===$&&A.d()
q=A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),q,o,o,o,o,o,2,D.cbo,B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.ek,o,o,o,1,o,o,!1,"\u2022",o,new C.cMf(p),o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,16,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),!0,B.K,o,B.an,o,o,o,o)
u=A.q(o,A.A(A.a([r,new A.a4(52,o,q,o),A.aI(o,o,o,o,A.V(B.ii,n?B.aT:B.ay,o,o,o,20),o,o,o,new C.cMg(p),o,o,o,o,o,B.cp)],w),B.l,o,B.e,B.P,0,o,o),B.f,o,o,new A.p(u,o,s,t,o,o,B.m),o,o,o,o,o,o,o,o)
t=p.f
t===$&&A.d()
s=A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,16,o,o,B.O,o,o,!0,o,o,o,o,o,o,o,o)
s=A.A(A.a([u,B.ar,A.E(A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),t,o,o,o,o,o,2,p.aCH(m,"Amount","0.00",B.hF),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.ek,o,o,o,1,o,o,!1,"\u2022",o,new C.cMh(p),o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,s,!0,B.a8,o,B.an,o,o,o,o),1)],w),B.B,o,B.e,B.i,0,o,o)
t=x.gv
u=A.B(new A.O(D.dk1,new C.cMi(p,m),t),t.k("aj.E"))
i=A.a([i,B.bx,v,B.aA,h,B.N,s,B.af,A.bV(B.bE,u,B.bp,o,6,6)],w)
if(p.w==="other"){h=p.r
h===$&&A.d()
v=A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
B.d.u(i,A.a([B.T,A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),h,o,o,o,o,o,2,p.ckh(m,"Custom unit","rolls, sheets, trips\u2026"),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cMj(p),o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,B.ls,o,o,o,o)],w))}i.push(B.aN)
h=B.aZ.j(n?0.18:0.1)
j=A.a([h,B.bW.j(n?0.12:0.06)],j)
h=A.o(16)
v=A.K(B.aZ.j(0.35),B.r,1)
u=A.c("Line total",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,11,o,o,B.O,o,o,!0,o,0.4,o,o,o,o,o,o),o,o,o)
t=p.gLv()===B.h.ba(p.gLv())?B.h.L(p.gLv()):p.gLv()
s=p.gba4()
r=A.BU(p.gan7())
i.push(A.q(o,A.A(A.a([A.E(A.w(A.a([u,B.at,A.c(A.v(t)+" "+s+" \xd7 "+r,o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.i,0,B.p),1),C.bJV(p.gLv()*p.gan7(),B.b8,!1,B.u)],w),B.l,o,B.e,B.i,0,o,o),B.f,o,o,new A.p(o,o,v,h,o,new A.a7(B.a5,B.a9,B.w,j,o,o),B.m),o,o,o,o,B.jG,o,o,o))
i.push(B.bx)
j=A.o(14)
h=n?B.ew:B.bP
h=A.dm(o,o,o,o,o,o,o,o,o,o,o,o,B.cq,o,new A.ba(j,B.a1),new A.ax(h,1,B.r,-1),o,o,o,o)
i.push(A.A(A.a([A.E(A.dW(A.c("Cancel",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,o,o,o,B.O,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),new C.cMk(d),h),1),B.ar,A.E(A.di(D.avu,o,D.hmm,p.ga5x(),A.bp(B.aZ,o,o,0,B.c,o,B.cq,o,new A.ba(A.o(14),B.a1),o,o,o)),2)],w),B.l,o,B.e,B.i,0,o,o))
return A.eG(o,l,new A.cO(B.Np,A.cb(A.w(i,B.al,o,B.e,B.P,0,B.p),B.t,o,B.y,o,o,Al.tS,o,o,B.ah),o),o,o,o,B.PT,o,B.db,o,new A.ba(k,B.a1),o)}}
C.a3N.prototype={
R(){return new C.bC4()}}
C.bC4.prototype={
Y(){var w,v,u=this
u.a5()
w=u.a.e
v=$.ay()
u.d!==$&&A.aV()
u.d=new A.au(new A.bd(w,B.bb,B.aP),v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.ay()
w.V$=0
this.a4()},
C(d){var w,v,u,t=this,s=null,r=A.R(d).ax.a===B.I,q=r?B.ep:B.c,p=A.o(20),o=t.a.c
o=A.c(o,s,s,s,s,s,s,A.l(s,s,r?B.aT:B.ay,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
w=t.d
w===$&&A.d()
v=A.l(s,s,r?B.aT:B.ay,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s)
u=t.a.d
r=r?B.kh:B.iO
v=A.aP(s,B.M,!0,s,!0,B.t,s,A.aQ(),w,s,s,s,s,s,2,A.bB(s,new A.b6(4,A.o(12),B.dz),s,s,s,s,s,s,!0,s,s,s,s,s,s,r,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,u,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.y,!0,s,!0,s,!1,s,B.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,new C.fzn(t,d),s,!1,s,s,!1,s,!0,s,B.ad,s,s,s,s,s,s,s,s,s,s,s,v,!0,B.a8,s,B.an,s,s,s,s)
u=A.E(A.dW(B.dy,new C.fzo(d),s),1)
r=A.bp(B.bW,s,s,s,s,s,s,s,s,s,s,s)
w=x.p
return A.eG(s,q,new A.C(B.Dy,A.w(A.a([o,B.aA,v,B.aN,A.A(A.a([u,B.ar,A.E(A.bI(A.c(t.a.f,s,s,s,s,s,s,s,s,s,s),s,new C.fzp(t,d),r),1)],w),B.l,s,B.e,B.i,0,s,s)],w),B.l,s,B.e,B.P,0,B.p),s),s,s,s,s,s,B.db,s,new A.ba(p,B.a1),s)}}
C.aef.prototype={
a9(){return"WorksheetFrameStyle."+this.b}}
C.H0.prototype={
R(){return new C.bC2(null,null)}}
C.bC2.prototype={
Y(){var w,v=this
v.a5()
w=A.br(null,D.bGb,null,1,null,v)
w.d2(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bFw()},
gbH8(){switch(this.a.r.a){case 1:return A.a([B.aZ,B.bW,B.b8],x.O)
case 2:return A.a([B.bv,B.aZ,B.b8],x.O)
case 3:return A.a([B.aH,B.ci,B.jV],x.O)
case 4:return A.a([B.fP,B.bW,B.fC],x.O)
case 0:return A.a([B.aZ,B.bW,B.b8],x.O)}},
C(d){var w=A.R(d),v=this.d
v===$&&A.d()
return new A.dU(A.ca(v,new C.fzl(this,new C.uC(w.ax.a===B.I)),null),null)}}
C.aBa.prototype={
R(){return new C.bC3(null,null)}}
C.bC3.prototype={
Y(){var w,v=this
v.a5()
w=A.br(null,B.p1,null,1,null,v)
w.d2(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bFx()},
C(d){var w=this.d
w===$&&A.d()
return A.ca(w,new C.fzm(this),null)}}
C.bC1.prototype={
a6(d,e){var w,v,u,t,s,r,q,p=this,o=e.a
if(o<8||e.b<8)return
w=p.c
v=A.bx(new A.a5(1.5,1.5,1.5+(o-3),1.5+(e.b-3)),new A.aO(w,w))
u=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
u.E(new A.jv(v))
w=A.M()
w.b=B.ae
w.c=5
o=p.f
t=p.e
w.r=o[1].j(0.14*t).gp(0)
d.aq(v,w)
w=A.M()
w.b=B.ae
w.c=2.8
o=p.d?o[0]:o[2]
w.r=o.j(0.55*t).gp(0)
d.ae(u,w)
w=A.A3(u)
t=A.a([],x.U)
w=new A.vf(w,!1,t)
for(o=p.b,s=-o*0.85;w.A();){r=w.c
if(r===0||w.f)A.bj(A.k_(y.B));--r
q=new A.Ch(w,r)
w.k_()
r=t[r].b
r===$&&A.d()
r=r.a.length()
p.aXC(d,q,r,o,0,0.2,4.2,0.92)
p.aXC(d,q,r,s,0.52,0.11,3.2,0.58)}},
aXC(d,e,f,g,h,i,j,k){var w,v,u,t=B.h.F(g+h,1)*f,s=A.i6v(e.a.a,e,t,t+f*i,!0),r=A.ajp(s.glo().a.getBounds())
$.U()
w=A.M()
w.b=B.ae
w.c=j
w.d=B.bH
w.f=!0
v=this.f
u=k*this.e
w.san(new A.a7(B.a5,B.a9,B.w,A.a([v[0].j(0),v[0].j(u),v[1].j(u),v[0].j(0)],x.O),B.JG,null).aB(0,r))
d.ae(s,w)},
aE(d){return d.b!==this.b||d.d!==this.d}}
C.aS_.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.aS0.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.uC.prototype={}
C.awk.prototype={
R(){return new C.aJb()},
ge8(){return this.c}}
C.aJb.prototype={
Y(){var w=this
w.a5()
w.d=w.a.d
w.akN()},
t(){var w=this.a.c,v=this.d
v===$&&A.d()
C.MZ(w,v)
this.a4()},
akN(){var w=0,v=A.j(x.H),u=this,t,s
var $async$akN=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.bIj(t.c,t.d.a),$async$akN)
case 2:s=e
if(s!=null&&u.c!=null)u.l(new C.f6x(u,s))
return A.h(null,v)}})
return A.i($async$akN,v)},
Sp(){var w=0,v=A.j(x.H),u=this,t,s
var $async$Sp=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.l(new C.f6o(u))
t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.MZ(t,s),$async$Sp)
case 2:if(u.c!=null)u.l(new C.f6p(u))
return A.h(null,v)}})
return A.i($async$Sp,v)},
SW(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$SW=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
p=A.R(p)
s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.f6v(t,new C.uC(p.ax.a===B.I)),s,null,!0,!0,x.T),$async$SW)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.d
p===$&&A.d()
q=p.c
w=q!=null&&q!==r?4:5
break
case 4:w=6
return A.b(C.abd(q),$async$SW)
case 6:case 5:t.l(new C.f6w(t,r))
w=7
return A.b(t.Sp(),$async$SW)
case 7:case 1:return A.h(u,v)}})
return A.i($async$SW,v)},
Yb(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Yb=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(C.iN1(r),$async$Yb)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.f6j(t,new C.rS(B.n.v(1000*Date.now()),s.a,s.b,s.c,s.d)))
w=4
return A.b(t.Sp(),$async$Yb)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Yb,v)},
cpA(){var w,v,u=this,t=u.c
t.toString
w=u.a.c
v=u.d
v===$&&A.d()
C.hYR(t,new C.f6n(u),w,v)},
aej(d){var w=null,v=B.c.j(d?0.85:0.55)
return A.q(w,w,B.f,w,w,new A.p(w,w,new A.bE(new A.ax(v,2.5,B.r,-1),B.a1,B.a1,new A.ax(B.c.j(d?0.85:0.55),2.5,B.r,-1)),D.b9C,w,w,B.m),w,22,w,w,w,w,w,22)},
adk(d){return this.bTx(d)},
bTx(d){var w=0,v=A.j(x.H),u=this
var $async$adk=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:u.l(new C.f6m(u,d))
w=2
return A.b(u.Sp(),$async$adk)
case 2:return A.h(null,v)}})
return A.i($async$adk,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.R(a2).ax.a===B.I,e=f?B.c7:B.hZ,d=A.o(8),a0=A.V(Y.a4c,f?B.bu:B.bl,g,g,g,16),a1=x.p
a0=A.aN(!1,d,!0,new A.C(B.Id,A.A(A.a([a0,B.b5,A.c("Back to Projects",g,g,g,g,g,g,A.l(g,g,f?B.bu:B.bl,g,g,g,g,g,g,g,g,g,g,g,B.a7,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1),B.l,g,B.e,B.P,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.f6y(h,a2),g,g,g,g,g,g,g)
d=h.d
d===$&&A.d()
d=d.c
if(d!=null&&B.a.X(d,"ngmy:thumb:"))d=new A.am(B.a0,g,B.b7,B.t,A.a([A.bv(A.o(22),C.aVd(!0,A.o(22),1/0,B.q9,g,d,1/0),B.ap),A.ao(10,A.di(D.c3A,g,D.hoR,h.gb8_(),A.bp(B.v.j(0.45),g,g,g,B.c,g,B.h4,g,new A.ba(A.o(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g)
else{d=A.o(22)
w=x.V
v=A.a([new A.ac(0,B.G,B.aZ.j(f?0.5:0.38),B.eS,22),new A.ac(-4,B.G,B.bW.j(0.2),B.J,32)],w)
u=A.o(17)
t=A.K(B.c.j(0.45),B.r,1.2)
w=A.a([new A.ac(-2,B.G,B.c.j(0.18),B.J,10)],w)
s=A.o(16)
r=h.d
v=A.q(g,A.q(g,A.bv(s,new A.am(B.a0,g,B.b7,B.t,A.a([C.aVd(!0,A.o(16),1/0,B.QK,g,r.c,1/0),new A.bQ(new A.p(g,g,g,g,g,new A.a7(B.aY,B.b2,B.w,A.a([B.c.j(0.06),B.L,B.v.j(0.22)],x.O),g,g),B.m),B.bn,g,g),A.ao(g,h.aej(!0),g,g,8,g,8,g),A.ao(g,A.cIN(h.aej(!0),!0,!1),g,g,g,8,8,g),A.ao(8,A.cIN(h.aej(!1),!1,!0),g,g,8,g,g,g),A.ao(8,A.cIN(h.aej(!1),!0,!0),g,g,g,8,g,g),A.ao(10,A.di(D.c_j,g,D.hhY,h.gb8_(),A.bp(B.v.j(0.45),g,g,g,B.c,g,B.h4,g,new A.ba(A.o(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g),B.ap),B.f,g,g,new A.p(g,g,t,u,w,g,B.m),g,g,g,g,g,g,g,g),B.f,g,g,new A.p(g,g,g,d,v,D.cd5,B.m),g,g,g,g,B.m9,g,g,g)
d=v}w=h.d
w=A.c(w.b,g,g,g,g,g,g,A.l(g,g,f?B.aT:B.ay,g,g,g,g,g,g,g,g,22,g,g,B.u,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
q=h.d.d.length
v=A.o(22)
u=x.O
u=f?A.a([D.bkB,B.oO,B.hB],u):A.a([B.b8,B.aZ,B.bW],u)
t=x.V
s=A.a([new A.ac(0,B.G,B.aZ.j(f?0.45:0.35),B.eS,24)],t)
r=A.o(22)
p=A.ao(g,A.V(B.jH,B.c.j(0.08),g,g,g,120),g,g,g,-24,-24,g)
o=B.c.j(0.16)
n=A.o(20)
m=A.K(B.c.j(0.22),B.r,1)
l=q===1?"item":"items"
n=A.a([A.A(A.a([A.q(g,A.c(""+q+" "+l,g,g,g,g,g,g,A.l(g,g,B.c.j(0.92),g,g,g,g,g,g,g,g,11,g,g,B.C,g,g,!0,g,0.3,g,g,g,g,g,g),g,g,g),B.f,g,g,new A.p(o,g,m,n,g,g,B.m),g,g,g,g,B.hj,g,g,g)],a1),B.l,g,B.e,B.i,0,g,g),B.aA,A.c("PROJECT TOTAL",g,g,g,g,g,g,A.l(g,g,B.c.j(0.75),g,g,g,g,g,g,g,g,11,g,g,B.C,g,g,!0,g,1.4,g,g,g,g,g,g),g,g,g),B.aj,C.bJV(h.d.gyv(),B.c,!0,B.u)],a1)
if(q>0)B.d.u(n,A.a([B.N,A.c("Sum of all budget line items",g,g,g,g,g,g,A.l(g,g,B.c.j(0.65),g,g,g,g,g,g,g,g,11,g,g,B.cD,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1))
o=A.E(A.w(n,B.B,g,B.e,B.i,0,B.p),1)
n=A.o(14)
m=A.o(14)
l=B.c.j(0.12)
k=A.K(B.hq.j(0.75),B.r,1.6)
t=A.a([new A.ac(0,B.G,B.aH.j(0.28),B.cO,14)],t)
j=B.aH.j(0.22)
i=A.o(10)
u=A.q(g,A.bv(r,new A.am(B.a0,g,B.ac,B.t,A.a([p,new A.C(D.bL9,A.A(A.a([o,B.ar,A.aE(!1,B.a3,!0,g,A.aN(!1,n,!0,A.eL(new A.C(B.xg,A.w(A.a([A.q(g,D.av2,B.f,g,g,new A.p(j,g,A.K(B.aH.j(0.5),B.r,1),i,g,g,B.m),g,g,g,g,B.ct,g,g,g),B.fW,D.h6l],a1),B.l,g,B.e,B.P,0,B.p),g),g,new A.p(l,g,k,m,t,g,B.m),g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,h.gcpz(),g,g,g,g,g,g,g),B.f,B.L,0,g,g,g,g,g,B.ai)],a1),B.l,g,B.e,B.i,0,g,g),g)],a1),g),B.ap),B.f,g,g,new A.p(g,g,g,v,s,new A.a7(B.ax,B.aD,B.w,u,g,g),B.m),g,g,g,g,g,g,g,g)
s=h.d.d.length
d=A.a([new A.fD(1.7777777777777777,d,g),B.aN,w,B.N,u,B.bx,A.A(A.a([A.c("Budget Items ("+s+")",g,g,g,g,g,g,A.l(g,g,f?B.aT:B.ay,g,g,g,g,g,g,g,g,16,g,g,B.C,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.aW,A.di(A9.a5Z,g,D.h44,h.gbHD(),A.bp(B.aZ,g,g,g,B.c,g,B.hs,g,new A.ba(A.o(12),B.a1),g,g,g))],a1),B.l,g,B.e,B.i,0,g,g),B.af],a1)
w=h.d.d
if(w.length===0){w=f?B.ep:B.c
v=A.o(14)
u=A.K(f?B.ew:B.bP,B.r,1)
t=A.V(B.a4B,f?B.bu:B.bl,g,g,g,48)
s=A.c("No budget items yet",g,g,g,g,g,g,A.l(g,g,f?B.aT:B.ay,g,g,g,g,g,g,g,g,g,g,g,B.O,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
d.push(A.q(g,A.w(A.a([t,B.T,s,B.aj,A.c("Add item names, units, and prices to track spending.",g,g,g,g,g,g,A.l(g,g,f?B.bu:B.bl,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),B.K,g,g)],a1),B.l,g,B.e,B.i,0,B.p),B.f,g,g,new A.p(w,g,u,v,g,g,B.m),g,g,g,g,B.q3,g,g,1/0))}else B.d.u(d,new A.O(w,new C.f6z(h,new C.uC(f)),A.T(w).k("O<1,x>")))
if(h.e)d.push(new A.C(B.zx,A.at(A.ns(g,f?B.bu:B.bl,g,g,g,g,g,g,g,g),g,g,g),g))
return A.c5(g,e,A.bl(!0,A.w(A.a([new A.C(Z.Dn,a0,g),A.E(A.cb(A.w(d,B.B,g,B.e,B.i,0,B.p),B.t,g,B.y,g,g,E.zK,g,g,B.ah),1)],a1),B.B,g,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),g,!1,!1,g,g)},
bLo(d,e){var w,v,u=null,t=d.b,s=B.a.i(t).length===0,r=e.a,q=r?B.ep:B.c,p=A.o(16),o=A.a([new A.ac(0,B.G,B.v.j(r?0.35:0.08),B.cO,12)],x.V),n=A.o(16),m=A.q(u,u,B.f,u,u,D.bck,u,u,u,u,u,u,u,5),l=B.aZ.j(r?0.22:0.12),k=A.o(12)
l=A.q(u,A.V(s?B.iy:B.h8,B.b8,u,u,u,20),B.f,u,u,new A.p(l,u,u,k,u,u,B.m),u,40,u,u,u,u,u,40)
if(s)t=B.bL
else{k=x.p
t=A.a([A.c(t,u,2,B.a2,u,u,u,A.l(u,u,r?B.aT:B.ay,u,u,u,u,u,u,u,u,15,u,u,B.C,u,1.25,!0,u,u,u,u,u,u,u,u),u,u,u)],k)
if(d.c!==1||d.e!=="each"){w=d.gd6j()
v=A.BU(d.d)
B.d.u(t,A.a([B.at,A.c(w+" "+v,u,u,u,u,u,u,A.l(u,u,r?B.bu:B.bl,u,u,u,u,u,u,u,u,12,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],k))}t=A.w(t,B.B,u,B.ba,B.P,0,B.p)}t=A.E(t,1)
k=A.a([B.aZ.j(0.14),B.bW.j(0.1)],x.O)
w=A.o(12)
k=A.q(u,C.bJV(d.c*d.d,B.b8,!1,B.u),B.f,u,u,new A.p(u,u,u,w,u,new A.a7(B.a5,B.a9,B.w,k,u,u),B.m),u,u,u,u,B.h4,u,u,u)
w=x.p
return A.q(u,A.bv(n,new A.Fs(A.A(A.a([m,A.E(new A.C(B.aoz,A.A(A.a([l,B.bd,t,B.aa,k,A.aI(u,u,u,u,A.V(B.cE,(r?B.bu:B.bl).j(0.75),u,u,u,20),u,u,u,new C.f6k(this,d),u,u,u,u,u,B.cp)],w),B.l,u,B.e,B.i,0,u,u),u),1)],w),B.al,u,B.e,B.i,0,u,u),u),B.ap),B.f,u,D.bba,new A.p(q,u,u,p,o,u,B.m),u,u,u,B.d2,u,u,u,u)}}
C.agl.prototype={
G2(d){return this.bUW(d)},
bUW(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$G2=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.c
w=3
return A.b(M.q2(d,o,!1),$async$G2)
case 3:if(!f||d.e==null){w=1
break}A.a6(d,!1).N(null)
w=4
return A.b(A.bP(B.Df,null,x.H),$async$G2)
case 4:s=t.d
w=5
return A.b(C.hbm(!0,o,s),$async$G2)
case 5:r=f
q=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
w=6
return A.b(A.HV(r,"ngmy_project_"+A.aD(s.b,q,"_"),!1),$async$G2)
case 6:p=f
w=7
return A.b(M.q1(o,!1),$async$G2)
case 7:if(d.e==null){w=1
break}d.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(p,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$G2,v)},
a2k(d){return this.cGx(d)},
cGx(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$a2k=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
w=3
return A.b(M.q2(d,s,!1),$async$a2k)
case 3:if(!f||d.e==null){w=1
break}A.a6(d,!1).N(null)
A.hg(d,new C.awe(s,t.d,null),!1,"NgmyWorksheetProjectQr",x.H)
w=4
return A.b(M.q1(s,!1),$async$a2k)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a2k,v)},
Sq(d){return this.cCq(d)},
cCq(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Sq=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a6(d,!1).N(null)
w=3
return A.b(A.hg(d,D.aP7,!0,"NgmyWorksheetProjectScan",x.N),$async$Sq)
case 3:s=f
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(C.bJW(s),$async$Sq)
case 4:r=f
if(r==null){if(d.e==null){w=1
break}d.M(x.q).f.T(D.fK2)
w=1
break}q=C.hyU(r)
p=t.e.$1(q)
w=5
return A.b(x.x.b(p)?p:A.dS(p,x.H),$async$Sq)
case 5:if(d.e==null){w=1
break}d.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Imported "'+q.b+'" from QR',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Sq,v)},
a2l(d){return this.cP8(d)},
cP8(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a2l=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a6(d,!1).N(null)
w=3
return A.b(C.bJq(),$async$a2l)
case 3:s=f
if(s==null){w=1
break}r=C.hyU(s)
q=t.e.$1(r)
w=4
return A.b(x.x.b(q)?q:A.dS(q,x.H),$async$a2l)
case 4:if(d.e==null){w=1
break}d.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Imported "'+r.b+'" from file',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$a2l,v)},
C(d){var w=this,v=null,u=A.R(d).ax.a===B.I,t=new C.uC(u),s=w.d.d.length,r=u?B.ep:B.c,q=A.o(28),p=A.a([new A.ac(0,B.G,B.v.j(u?0.35:0.08),B.ky,36)],x.V),o=x.p
return A.bl(!0,new A.C(B.xf,A.q(v,A.w(A.a([w.cF5(d,t,s),new A.C(D.bKy,A.w(A.a([w.b5Y(t,"QR restore"),B.T,A.A(A.a([w.b5X(t,!0,B.jJ,B.aH,B.aH,new C.f6B(w,d),"Show to scan","QR code"),B.ar,w.aCI(t,B.jK,B.b4,B.bj,new C.f6C(w,d),"From camera","Scan QR")],o),B.l,v,B.e,B.i,0,v,v),B.dg,w.b5Y(t,"Backup files"),B.T,A.A(A.a([w.aCI(t,B.hR,B.aZ,B.bW,new C.f6D(w,d),"Full copy","Backup file"),B.ar,w.aCI(t,Q.Au,B.as,B.aQ,new C.f6E(w,d),".json backup","Upload file")],o),B.l,v,B.e,B.i,0,v,v)],o),B.B,v,B.e,B.i,0,B.p),v)],o),B.l,v,B.e,B.P,0,B.p),B.ap,v,v,new A.p(r,v,v,q,p,v,B.m),v,v,v,v,v,v,v,v),v),!0,!1,B.ag,!0,!0)},
cF5(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=x.O
k=e.a?A.a([B.fp,B.cZ,B.hd],k):A.a([B.b8,B.aZ,B.bW],k)
w=A.ao(l,A.V(B.vN,B.c.j(0.07),l,l,l,110),l,l,l,-20,-10,l)
v=A.at(A.q(l,l,B.f,l,l,new A.p(B.c.j(0.35),l,l,A.o(4),l,l,B.m),l,4,l,B.kO,l,l,l,36),l,l,l)
u=A.o(14)
t=A.K(B.c.j(0.45),B.r,1.5)
s=A.a([new A.ac(0,B.G,B.v.j(0.2),B.cO,12)],x.V)
r=this.d
s=A.q(l,C.aVd(!0,A.o(13),64,D.bVh,l,r.c,64),B.ap,l,l,new A.p(l,l,t,u,s,l,B.m),l,64,l,l,l,l,l,64)
u=A.c("Share project",l,l,l,l,l,l,A.l(l,l,B.c.j(0.78),l,l,l,l,l,l,l,l,11,l,l,B.C,l,l,!0,l,1.1,l,l,l,l,l,l),l,l,l)
t=A.c(r.b,l,2,B.a2,l,l,l,K.ae6,l,l,l)
r=C.bJV(r.gyv(),B.c,!1,B.u)
q=B.c.j(0.16)
p=A.o(20)
o=A.K(B.c.j(0.22),B.r,1)
n=f===1?"item":"items"
m=x.p
return A.q(l,new A.am(B.a0,l,B.ac,B.t,A.a([w,new A.C(D.bKV,A.w(A.a([v,A.A(A.a([s,B.eD,A.E(A.w(A.a([u,B.at,t,B.N,A.A(A.a([r,B.aa,A.q(l,A.c(""+f+" "+n,l,l,l,l,l,l,A.l(l,l,B.c.j(0.9),l,l,l,l,l,l,l,l,10,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),B.f,l,l,new A.p(q,l,o,p,l,l,B.m),l,l,l,l,B.f9,l,l,l)],m),B.l,l,B.e,B.i,0,l,l)],m),B.B,l,B.e,B.i,0,B.p),1),A.aI(l,l,l,l,A.V(B.cE,B.c.j(0.85),l,l,l,l),l,l,l,new C.f6A(d),l,l,l,A.nw(l,B.c.j(0.12),l,l,l,l,l,l,l,l,l,l,E.aXH,l,l,l,l),l,l)],m),B.B,l,B.e,B.i,0,l,l)],m),B.l,l,B.e,B.i,0,B.p),l)],m),l),B.f,l,l,new A.p(l,l,l,l,l,new A.a7(B.ax,B.aD,B.w,k,l,l),B.m),l,l,l,l,l,l,l,1/0)},
b5Y(d,e){var w=null,v=A.q(w,w,B.f,w,w,new A.p(B.aZ,w,w,A.o(2),w,w,B.m),w,14,w,w,w,w,w,3)
return A.A(A.a([v,B.aa,A.c(e.toUpperCase(),w,w,w,w,w,w,A.l(w,w,d.a?B.bu:B.bl,w,w,w,w,w,w,w,w,11,w,w,B.C,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.i,0,w,w)},
b5X(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=null,q=A.o(18),p=A.o(18),o=d.a,n=o?D.an9:B.aT
if(e)w=B.aH.j(o?0.45:0.35)
else{w=o?B.ew:B.bP
w=w.j(o?0.8:1)}w=A.K(w,B.r,e?1.5:1)
v=e?A.a([new A.ac(0,B.G,B.aH.j(0.12),B.cO,14)],x.V):r
u=g.j(o?0.22:0.14)
t=A.o(12)
s=A.K(h.j(0.35),B.r,1)
t=A.q(r,A.V(f,h,r,r,r,22),B.f,r,r,new A.p(u,r,s,t,r,r,B.m),r,r,r,r,B.vr,r,r,r)
u=A.c(k,r,r,r,r,r,r,A.l(r,r,o?B.aT:B.ay,r,r,r,r,r,r,r,r,14,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.E(A.aE(!1,B.a3,!0,r,A.aN(!1,q,!0,A.eL(new A.C(E.a2A,A.w(A.a([t,B.af,u,B.bs,A.c(j,r,r,r,r,r,r,A.l(r,r,o?B.bu:B.bl,r,r,r,r,r,r,r,r,11,r,r,B.cD,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.i,0,B.p),r),r,new A.p(n,r,w,p,v,r,B.m),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,i,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai),1)},
aCI(d,e,f,g,h,i,j){return this.b5X(d,!1,e,f,g,h,i,j)}}
C.awe.prototype={
R(){return new C.bqS()}}
C.bqS.prototype={
Y(){this.a5()
this.aiE()},
aiE(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$aiE=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.a
w=7
return A.b(C.bJX(p.c,p.d),$async$aiE)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.f6e(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.f6f(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aiE,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.R(d).ax.a===B.I,f=g?B.CK:B.hZ,e=i.d
e=e==null?h:B.a.X(e,"NGMYWSSYNC2|")
w=e===!0
v=i.a.d.d.length
e=A.aI(h,h,h,h,A.V(B.eI,g?B.ab:B.ao,h,h,h,18),h,h,h,new C.f6g(d),h,h,h,h,h,h)
u=x.p
e=A.A(A.a([e,A.E(A.c("Project QR",h,h,h,h,h,h,A.l(h,h,g?B.c:B.a_,h,h,h,h,h,h,h,h,17,h,h,B.u,h,h,!0,h,h,h,h,h,h,h,h),B.K,h,h),1),B.uA],u),B.l,h,B.e,B.i,0,h,h)
t=A.o(24)
s=x.O
s=g?A.a([B.fp,B.cZ,B.hd],s):A.a([B.b8,B.aZ,B.bW],s)
r=x.V
q=A.a([new A.ac(0,B.G,B.aZ.j(g?0.4:0.3),B.eS,24)],r)
p=i.a.d
o=A.c(p.b,h,h,h,h,h,h,B.dv,B.K,h,h)
p=C.bJV(p.gyv(),B.c,!1,B.u)
n=B.c.j(0.16)
m=A.o(20)
l=v===1?"item":"items"
s=A.q(h,A.w(A.a([o,B.aj,A.A(A.a([p,B.aa,A.q(h,A.c(""+v+" "+l,h,h,h,h,h,h,A.l(h,h,B.c.j(0.9),h,h,h,h,h,h,h,h,10,h,h,B.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),B.f,h,h,new A.p(n,h,h,m,h,h,B.m),h,h,h,h,B.f9,h,h,h)],u),B.l,h,B.ba,B.i,0,h,h)],u),B.l,h,B.e,B.i,0,B.p),B.f,h,h,new A.p(h,h,h,t,q,new A.a7(B.ax,B.aD,B.w,s,h,h),B.m),h,h,h,h,E.a2X,h,h,1/0)
t=g?D.bwm:B.c
q=A.o(24)
p=A.K(w?B.aH.j(0.4):B.aZ.j(0.3),B.r,1)
r=A.a([new A.ac(0,B.G,B.v.j(g?0.25:0.06),B.dw,20)],r)
o=A.a([],u)
n=i.e
if(n!=null)o.push(A.c(n,h,h,h,h,h,h,B.Xo,B.K,h,h))
else{n=i.d
if(n==null)o.push(D.eLT)
else{m=A.o(20)
l=A.K(B.bo,B.r,1)
o.push(A.q(h,A.qB(h,h,!1,n,h,!0,!0,h,!1,B.c),B.f,h,h,new A.p(B.c,h,l,m,h,h,B.m),h,h,h,h,B.bR,h,h,h))}}o.push(B.aN)
n=w?B.aH:B.aZ
n=n.j(g?0.15:0.1)
m=A.o(12)
l=A.K((w?B.aH:B.aZ).j(0.35),B.r,1)
k=w?B.R2:B.RF
k=A.V(k,w?B.aH:B.aZ,h,h,h,18)
j=w?"Cloud QR \u2014 includes thumbnail and all budget items.":"Offline QR \u2014 use backup file for the full project copy."
o.push(A.q(h,A.A(A.a([k,B.ar,A.E(A.c(j,h,h,h,h,h,h,A.l(h,h,g?B.ab:B.ao,h,h,h,h,h,h,h,h,12,h,h,B.a7,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),1)],u),B.l,h,B.e,B.i,0,h,h),B.f,h,h,new A.p(n,h,l,m,h,h,B.m),h,h,h,h,B.hs,h,h,h))
return A.c5(h,f,A.bl(!0,A.w(A.a([new A.C(Ai.Q5,e,h),A.E(A.cb(A.w(A.a([s,B.aN,A.q(h,A.w(o,B.l,h,B.e,B.i,0,B.p),B.f,h,h,new A.p(t,h,p,q,r,h,B.m),h,h,h,h,B.vq,h,h,1/0)],u),B.l,h,B.e,B.i,0,B.p),B.t,h,B.y,h,h,E.apR,h,h,B.ah),1)],u),B.l,h,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),h,!1,!1,h,h)}}
C.awj.prototype={
R(){return new C.aJa(A.An(B.Pm,B.oH,B.vU))}}
C.aJa.prototype={
t(){this.d.t()
this.a4()},
aRR(d){var w,v=this
if(v.e||v.c==null)return
v.e=!0
w=v.c
w.toString
A.j8(w,d)},
cl9(d){var w,v,u,t,s,r,q,p="NGMYWSSYNC2|"
if(this.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=C.iKH(t)
if(s!=null){this.aRR(s)
return}r=C.hO2(t)
if(r!=null)q=A.cU(r,p,0)
else q=!1
if(q){this.aRR(B.a.i(B.a.aW(r,B.a.c6(r,p))))
return}}},
C(d){var w,v,u=this,t=null,s=x.p,r=A.eS(A.a([A.aI(t,t,t,t,A.V(u.f?B.rA:Ac.Rb,t,t,t,t,t),t,t,t,new C.f6i(u),t,t,t,t,t,t)],s),t,t,!0,!0,B.CK,t,1,t,t,t,!1,t,!1,B.c,t,t,t,!0,t,t,t,t,t,D.hhQ,t,t,t,1,t,!0),q=A.Am(u.d,B.c2,u.gcl8()),p=A.o(28)
p=A.at(A.q(t,t,B.f,t,t,new A.p(t,t,A.K(B.aZ,B.r,3),p,A.a([new A.ac(2,B.G,B.aZ.j(0.35),B.J,24)],x.V),t,B.m),t,260,t,t,t,t,t,260),t,t,t)
w=B.v.j(0.72)
v=A.o(16)
return A.c5(r,B.v,new A.am(B.a0,t,B.b7,B.t,A.a([q,p,A.ao(32,A.q(t,D.hgz,B.f,t,t,new A.p(w,t,A.K(B.aZ.j(0.45),B.r,1),v,t,t,B.m),t,t,t,t,B.jG,t,t,t),t,t,20,20,t,t)],s),t),t,!1,!1,t,t)}}
C.aOd.prototype={
a9(){return"_WorksheetTab."+this.b}}
C.PZ.prototype={
R(){return new C.aJc(D.ag1,A.a([],x.D))},
bz(){return this.r.$0()},
ge8(){return this.c}}
C.aJc.prototype={
gcMQ(){return J.bL5(this.e,0,new C.f70())},
Y(){this.a5()
$.aU.bl$.push(this)
this.x4()},
t(){$.aU.hS(this)
this.a4()},
j5(d){if(d===B.fO)this.x4()},
x4(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$x4=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.Ed(q.a.c).d3(0,B.jD),$async$x4)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.f6X(q,p))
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
if(q.c!=null&&q.f)q.l(new C.f6Y(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$x4,v)},
JK(d){return this.bRA(d)},
bRz(){return this.JK(null)},
bRA(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$JK=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iN3(l,d),$async$JK)
case 3:s=f
if(s==null||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
r=s.a
q=s.b
p=new C.m6(l,r,q,D.dxm,new A.W(Date.now(),0,!1))
w=4
return A.b(C.MZ(t.a.c,p),$async$JK)
case 4:o=f
w=5
return A.b(t.x4(),$async$JK)
case 5:n=t.c
if(n==null){w=1
break}if(!o){n.M(x.q).f.T(D.fH6)
w=1
break}n=J.aL(t.e)
for(;;){if(!n.A()){m=p
break}m=n.gO(n)
if(m.a===l)break}l=!1
if(q!=null)if(B.a.i(q).length!==0){l=m.c
l=l==null||B.a.i(l).length===0}q=x.q
n=t.c
if(l)n.M(q).f.T(D.fIW)
else n.M(q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Project "'+r+'" saved on this device.',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.G6(m)
case 1:return A.h(u,v)}})
return A.i($async$JK,v)},
G6(d){return this.cpk(d)},
cpk(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$G6=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.hg(s,new C.awk(u.a.c,d,null),!1,"NgmyWorksheetProjectScreen",x.fA),$async$G6)
case 2:t=f
w=t!=null?3:4
break
case 3:w=5
return A.b(C.MZ(u.a.c,t),$async$G6)
case 5:case 4:w=6
return A.b(u.x4(),$async$G6)
case 6:return A.h(null,v)}})
return A.i($async$G6,v)},
wN(d){return this.c74(d)},
c74(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$wN=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d==="file"?3:5
break
case 3:w=6
return A.b(C.bJq(),$async$wN)
case 6:s=f
w=4
break
case 5:w=d==="scan"?7:9
break
case 7:r=t.c
r.toString
w=10
return A.b(A.hg(r,D.aP7,!0,"NgmyWorksheetProjectScan",x.N),$async$wN)
case 10:q=f
w=q!=null&&B.a.i(q).length!==0?11:13
break
case 11:w=14
return A.b(C.bJW(q),$async$wN)
case 14:w=12
break
case 13:f=null
case 12:s=f
w=8
break
case 9:s=null
case 8:case 4:if(s==null){r=t.c
if(r==null){w=1
break}r=r.M(x.q).f
r.T(A.b3(null,null,null,null,null,B.t,null,A.c(d==="scan"?"Could not read that QR. Stay online for cloud project codes, or try Upload file.":"Could not read that project backup.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}p=C.hyU(s)
w=15
return A.b(C.MZ(t.a.c,p),$async$wN)
case 15:o=f
w=16
return A.b(t.x4(),$async$wN)
case 16:r=t.c
if(r==null){w=1
break}if(!o){r.M(x.q).f.T(D.fJ0)
w=1
break}r.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Imported "'+p.b+'"',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.G6(p)
case 1:return A.h(u,v)}})
return A.i($async$wN,v)},
PV(d){return this.bQb(d)},
bQb(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$PV=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=5
return A.b(A.cf(null,null,!0,null,new C.f6I(d),s,null,!0,!0,x.y),$async$PV)
case 5:w=f===!0?3:4
break
case 3:w=6
return A.b(C.pC(t.a.c,A.a([],x.D)),$async$PV)
case 6:w=7
return A.b(t.x4(),$async$PV)
case 7:s=t.c
if(s==null){w=1
break}s.M(x.q).f.T(D.fHb)
case 4:case 1:return A.h(u,v)}})
return A.i($async$PV,v)},
cpy(d){var w=this.c
w.toString
A.bW(B.L,null,new C.f6R(this,d),w,!0,!0,!0,null,!1,!1,x.z)},
bbG(d,e,f,g,h,i){var w,v,u,t,s,r=null,q=A.o(16),p=g.a
if(p)w=B.kh
else w=B.c
v=A.o(16)
u=A.K(p?B.ew:B.bP,B.r,1)
t=d.j(0.14)
s=A.o(12)
s=A.q(r,A.V(e,d,r,r,r,22),B.f,r,r,new A.p(t,r,r,s,r,r,B.m),r,r,r,r,B.bS,r,r,r)
t=A.c(i,r,r,r,r,r,r,A.l(r,r,p?B.aT:B.ay,r,r,r,r,r,r,r,r,14,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.aE(!1,B.a3,!0,r,A.aN(!1,q,!0,A.q(r,A.w(A.a([s,B.af,t,B.bs,A.c(h,r,r,r,r,r,r,A.l(r,r,p?B.bu:B.bl,r,r,r,r,r,r,r,r,11,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.i,0,B.p),B.f,r,r,new A.p(w,r,u,v,r,r,B.m),r,r,r,r,B.tR,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,f,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai)},
a2T(d,e){return this.cpl(d,e)},
cpl(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a2T=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(B.L,null,new C.f6M(t,e,d),r,!0,!0,!1,null,!1,!1,x.N),$async$a2T)
case 3:s=g
r=t.c
if(r==null||s==null){w=1
break}w=s==="transfer"?4:6
break
case 4:C.hYR(r,new C.f6N(t),t.a.c,d)
w=5
break
case 6:w=s==="delete"?7:8
break
case 7:w=9
return A.b(t.PX(d,e),$async$a2T)
case 9:case 8:case 5:case 1:return A.h(u,v)}})
return A.i($async$a2T,v)},
b8C(d,e,f,g,h,i,j){var w,v,u=null,t=f.j(0.12),s=A.o(12)
s=A.q(u,A.V(e,f,u,u,u,22),B.f,u,u,new A.p(t,u,u,s,u,u,B.m),u,u,u,u,B.bS,u,u,u)
if(d)t=B.aC
else t=h.a?B.aT:B.ay
t=A.c(j,u,u,u,u,u,u,A.l(u,u,t,u,u,u,u,u,u,u,u,u,u,u,B.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=h.a
v=x.p
t=A.E(A.w(A.a([t,A.c(i,u,u,u,u,u,u,A.l(u,u,w?B.bu:B.bl,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],v),B.B,u,B.e,B.i,0,B.p),1)
return A.aE(!1,B.a3,!0,u,A.aN(!1,u,!0,new A.C(A1.Dv,A.A(A.a([s,B.bd,t,A.V(B.eO,w?B.bu:B.bl,u,u,u,u)],v),B.l,u,B.e,B.i,0,u,u),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,g,u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.ai)},
cwx(d,e,f,g,h,i){return this.b8C(!1,d,e,f,g,h,i)},
PX(d,e){return this.bQl(d,e)},
bQl(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$PX=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=d.b
w=5
return A.b(A.lJ(r,"Cancel","Delete","Remove \u201c"+s+"\u201d and all of its budget items from this device?","Delete project?"),$async$PX)
case 5:w=g?3:4
break
case 3:w=6
return A.b(C.bI4(t.a.c,d.a),$async$PX)
case 6:w=7
return A.b(t.x4(),$async$PX)
case 7:r=t.c
if(r==null){w=1
break}r.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c("Deleted \u201c"+s+"\u201d",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 4:case 1:return A.h(u,v)}})
return A.i($async$PX,v)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.R(d).ax.a===B.I,m=new C.uC(n),l=n?B.c7:B.hZ
if(p.f)n=D.bik
else{w=A.aH(d,B.dM,x.w).w
v=p.bKu(m)
u=p.c67(m)
t=p.gbHv()
if(n)s=B.kh
else s=B.c
r=A.o(13)
q=x.p
t=A.a([v,B.af,u,B.aN,new C.H0(A.q(o,A.A(A.a([p.aGj(P.QI,"Projects",m,D.ag1),p.aGj(B.vy,"Cashier",m,D.b63),p.aGj(B.Iu,"Family Tree",m,D.i6U)],q),B.l,o,B.e,B.i,0,o,o),B.f,o,o,new A.p(s,o,o,r,o,o,B.m),o,o,o,o,o,o,o,o),14,B.eH,0.95,t,o),B.bx],q)
v=p.d
if(v===D.ag1){v=J.ab(p.e)
B.d.u(t,A.a([A.A(A.a([A.c("Projects ("+v+")",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,16,o,o,B.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.aW,new C.aBa(p.gaWj(),o)],q),B.l,o,B.e,B.i,0,o,o),B.aA,p.cwz(m)],q))}else{n=p.a
if(v===D.b63)t.push(new C.arZ(n.c,m,o))
else{v=p.r
t.push(new C.atf(n.c,n.d,n.e,n.f,new C.f73(p),new C.f74(p),new A.b9(v,x.b4)))}}n=A.cb(A.w(t,B.B,o,B.e,B.i,0,B.p),B.t,o,B.y,o,o,new A.Q(20,w.r.b+8,20,32),o,o,B.ah)}return A.c5(o,l,A.bl(!0,n,!0,!1,B.ag,!0,!1),o,!1,!1,o,o)},
bKu(d){var w=null,v=A.o(8),u=d.a,t=A.V(Y.a4c,u?B.bu:B.bl,w,w,w,16)
return A.aN(!1,v,!0,new A.C(B.k_,A.A(A.a([t,B.b5,A.c("Back to Profile",w,w,w,w,w,w,A.l(w,w,u?B.bu:B.bl,w,w,w,w,w,w,w,w,14,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.P,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.f6F(this),w,w,w,w,w,w,w)},
gbHv(){switch(this.d.a){case 0:return D.afc
case 1:return D.hUG
case 2:return D.afd}},
c67(d){var w=null,v=A.o(15),u=A.a([new A.ac(0,B.G,B.aZ.j(0.35),B.cC,16)],x.V),t=x.p,s=A.A(A.a([A.q(w,D.c5x,B.f,w,w,new A.p(B.c.j(0.22),w,w,A.o(12),w,w,B.m),w,44,w,w,w,w,w,44),B.bd,D.bPu,A.aE(!1,B.a3,!0,w,A.aN(!1,A.o(12),!0,A.q(w,D.c2P,B.f,w,w,new A.p(B.c.j(0.22),w,w,A.o(12),w,w,B.m),w,40,w,w,w,w,w,40),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.f6J(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.ai)],t),B.B,w,B.e,B.i,0,w,w),r=B.b8.j(0.55),q=A.o(12)
return new C.H0(A.q(w,A.w(A.a([new A.C(B.I5,s,w),A.q(w,A.w(A.a([A.c("Total All Projects",w,w,w,w,w,w,A.l(w,w,B.c.j(0.85),w,w,w,w,w,w,w,w,12,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.at,A.c(A.BU(this.gcMQ()),w,w,w,w,w,w,D.h0b,w,w,w)],t),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(r,w,w,q,w,w,B.m),w,w,w,B.tQ,B.jG,w,w,1/0)],t),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(B.aZ,w,w,v,u,w,B.m),w,w,w,w,w,w,w,1/0),16,B.ag,1,D.hUF,w)},
aGj(d,e,f,g){var w,v,u=null,t=this.d===g,s=A.o(12),r=t?B.aZ:B.L,q=A.o(12),p=t?A.K(B.c.j(0.55),B.r,2):A.K(B.L,B.r,2),o=t?A.a([new A.ac(0.5,B.G,B.aZ.j(0.42),B.cO,14)],x.V):u
if(t)w=B.c
else w=f.a?B.bu:B.bl
w=A.V(d,w,u,u,u,16)
if(t)v=B.c
else v=f.a?B.bu:B.bl
return A.E(A.aE(!1,B.a3,!0,u,A.aN(!1,s,!0,A.cY(u,A.A(A.a([w,B.dU,new A.cZ(1,B.c6,A.c(e,u,1,B.a2,u,u,u,A.l(u,u,v,u,u,u,u,u,u,u,u,12,u,u,B.O,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u)],x.p),B.l,u,B.ba,B.i,0,u,u),u,u,B.cn,new A.p(r,u,p,q,o,u,B.m),B.iw,u,u,u,u,B.Ie,u,u,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.f7_(this,g),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.ai),1)},
cwz(d){var w,v,u,t,s,r,q=this,p=null
if(J.ch(q.e)){w=d.a
v=w?B.ep:B.c
u=A.o(15)
t=A.q(p,D.c2W,B.f,p,p,new A.p(p,p,p,p,A.a([new A.ac(2,B.G,B.aZ.j(0.5),B.eS,28)],x.V),D.cfE,B.a6),p,108,p,p,p,p,p,108)
s=A.c("No Projects Yet",p,p,p,p,p,p,A.l(p,p,w?B.aT:B.ay,p,p,p,p,p,p,p,p,18,p,p,B.C,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=x.p
return new C.H0(A.q(p,A.w(A.a([t,B.dg,s,B.N,A.c("Create a new project, or import one someone shared with you.",p,p,p,p,p,p,A.l(p,p,w?B.bu:B.bl,p,p,p,p,p,p,p,p,14,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),B.K,p,p),B.ee,A.A(A.a([A.E(q.aXY(B.jK,"Scan QR",new C.f6U(q),d),1),B.ar,A.E(q.aXY(Q.Au,"Upload file",new C.f6V(q),d),1)],r),B.l,p,B.e,B.i,0,p,p),B.aA,A.bI(D.hsD,p,q.gaWj(),A.bp(B.aZ,p,p,p,B.c,B.hw,p,p,new A.ba(A.o(12),B.a1),p,p,p))],r),B.l,p,B.e,B.i,0,B.p),B.f,p,p,new A.p(v,p,p,u,p,p,B.m),p,p,p,p,p,p,p,1/0),16,D.bM_,1.05,D.afc,p)}w=J.b8(q.e,new C.f6W(q,d),x.l)
w=A.B(w,w.$ti.k("aj.E"))
return new C.H0(A.w(w,B.l,p,B.e,B.i,0,B.p),16,B.bS,1,D.afc,p)},
aXY(d,e,f,g){var w=null,v=B.aZ.j(g.a?0.18:0.1),u=A.o(12),t=A.o(12),s=A.o(12),r=A.K(B.aZ.j(0.45),B.r,1)
return A.aE(!1,B.a3,!0,u,A.aN(!1,t,!0,A.q(w,A.w(A.a([A.V(d,B.b8,w,w,w,26),B.N,A.c(e,w,w,w,w,w,w,D.fZk,B.K,w,w)],x.p),B.l,w,B.e,B.P,0,B.p),B.f,w,w,new A.p(w,w,r,s,w,w,B.m),w,w,w,w,Ay.a2m,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.ai)},
cwy(d,e){var w,v,u=null,t=e.a,s=t?B.ep:B.c,r=A.o(14),q=A.K(t?B.ew:B.bP,B.r,1),p=A.a([new A.ac(0,B.G,B.v.j(t?0.35:0.08),B.eJ,10)],x.V),o=A.o(14),n=t?B.bu:B.bl
n=A.bv(B.ZA,new A.fD(1.7777777777777777,C.aVd(!0,B.ft,1/0,P.QI,n,d.c,1/0),u),B.ap)
w=x.p
v=A.E(A.w(A.a([A.c(d.b,u,u,u,u,u,u,A.l(u,u,t?B.aT:B.ay,u,u,u,u,u,u,u,u,15,u,u,B.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.at,A.c(""+d.d.length+" budget items \xb7 "+A.BU(d.gyv()),u,u,u,u,u,u,D.fXg,u,u,u)],w),B.B,u,B.e,B.i,0,B.p),1)
return A.q(u,A.aE(!1,B.a3,!0,u,A.aN(!1,o,!0,A.w(A.a([n,new A.C(B.bD,A.A(A.a([v,A.aI(u,u,u,u,A.V(Ap.a5h,t?B.bu:B.bl,u,u,u,u),u,u,u,new C.f6S(this,d,e),u,u,u,u,"Project options",u)],w),B.l,u,B.e,B.i,0,u,u),u)],w),B.B,u,B.e,B.i,0,B.p),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.f6T(this,d),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.ai),B.f,u,u,new A.p(s,u,q,r,p,u,B.m),u,u,u,B.dZ,u,u,u,1/0)}}
C.bDS.prototype={}
C.rS.prototype={
ak(){var w=this,v=w.c,u=w.d
return A.J(["id",w.a,"name",w.b,"quantity",v,"unitPrice",u,"unitLabel",w.e,"price",v*u],x.N,x.z)},
gd6j(){var w,v,u,t,s=this.c
if(s===B.h.ba(s))w=B.n.v(B.h.L(s))
else{v=B.h.a2(s,2)
u=A.ag("\\.?0+$",!0,!1,!1,!1)
w=A.aD(v,u,"")}t=B.a.i(this.e)
if(t.length===0)t="each"
if(t==="each"||t==="pcs")return w+" \xd7"
return w+" "+t+" \xd7"}}
C.m6.prototype={
gyv(){return B.d.cI(this.d,0,new C.cLt())},
ak(){var w=this,v=w.d,u=A.T(v).k("O<1,a9<n,@>>")
v=A.B(new A.O(v,new C.cLs(),u),u.k("aj.E"))
return A.J(["id",w.a,"name",w.b,"thumbnailPath",w.c,"items",v,"createdAt",w.e.af()],x.N,x.z)},
bjf(d,e){var w=this,v=e==null?w.c:e,u=d==null?w.d:d
return new C.m6(w.a,w.b,v,u,w.e)},
biX(d){return this.bjf(d,null)},
Vc(d){return this.bjf(null,d)}}
C.J6.prototype={
a9(){return"FamilyGender."+this.b}}
C.ig.prototype={
ak(){var w=this
return A.J(["id",w.a,"name",w.b,"gender",C.hU0(w.c),"parentId",w.d,"spouseId",w.e,"photoPath",w.f,"notes",w.r,"birthDate",w.w,"birthPlace",w.x,"deathDate",w.y,"occupation",w.z,"birthOrder",w.Q,"hidden",w.as,"visibleChildrenCap",w.at],x.N,x.z)},
aJa(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=this,v=m==null?w.d:m,u=o==null?w.e:o,t=n==null?w.f:n
return new C.ig(w.a,j,h,v,u,t,k,d,f,g,l,e,i,p)}}
C.ao8.prototype={
a9(){return"FamilyTreeAccessRole."+this.b}}
C.ll.prototype={
gata(){var w=this.f
return new A.X(w,new C.bWY(),A.T(w).k("X<1>")).gI(0)},
ak(){var w=this,v=w.f,u=A.T(v).k("O<1,a9<n,@>>")
v=A.B(new A.O(v,new C.bWX(),u),u.k("aj.E"))
return A.J(["id",w.a,"name",w.b,"code",w.c,"isPrivate",w.d,"collaboratorEmails",w.e,"members",v,"createdAt",w.r.af(),"visibleChildrenPerParent",w.w,"ownerEmail",w.x,"localRole",C.iCf(w.y),"games",w.z],x.N,x.z)},
xN(d,e,f,g,h,i,j,k,l){var w=this,v=j==null?w.b:j,u=d==null?w.c:d,t=g==null?w.d:g,s=e==null?w.e:e,r=i==null?w.f:i,q=l==null?w.w:l,p=k==null?w.x:k,o=h==null?w.y:h,n=f==null?w.z:f
return new C.ll(w.a,v,u,t,s,r,w.r,q,p,o,n)},
bje(d,e){var w=null
return this.xN(w,w,w,d,e,w,w,w,w)},
cWs(d,e,f,g,h,i,j){return this.xN(d,e,null,f,g,h,i,j,null)},
aJf(d,e){var w=null
return this.xN(w,w,w,w,d,w,w,e,w)},
cWu(d,e,f,g,h,i,j,k){return this.xN(d,e,null,f,g,h,i,j,k)},
cUU(d){var w=null
return this.xN(w,w,w,w,w,w,w,d,w)},
cVi(d){var w=null
return this.xN(w,w,w,w,w,w,w,w,d)},
biR(d){var w=null
return this.xN(w,w,d,w,w,w,w,w,w)},
aIY(d){var w=null
return this.xN(w,w,w,w,w,d,w,w,w)},
cVZ(d,e,f){var w=null
return this.xN(w,d,w,w,e,w,w,f,w)},
cUH(d){var w=null
return this.xN(w,w,w,d,w,w,w,w,w)},
cVu(d,e){var w=null
return this.xN(d,w,w,w,w,w,e,w,w)}}
C.cLu.prototype={
a9(){return"WrapAlignment."+this.b}}
C.cLv.prototype={
a9(){return"WrapCrossAlignment."+this.b}}
C.aLn.prototype={}
C.be2.prototype={
aj(d){this.a=d.a
this.b=d.b},
d1(d){var w=new C.be2()
w.a=this.a
w.b=this.b
return w},
v(d){return A.b7(this).v(0)+" first:"+this.a+" last:"+this.b}}
C.be1.prototype={
gxE(){return!0},
gHJ(){return this.z.b<this.b.length},
aZE(d){switch(0){case 0:return d.a.c}},
aZk(d){switch(0){case 0:return d.a.d}},
c_y(d,e){switch(0){case 0:return new A.i2(d,e)}},
bZW(d,e,f){var w=e-f
switch(0){case 0:return d?w:0}},
ht(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.b,b3=b2.length
if(b3===0||b1.z.a>=b3){b1.a=new A.jg(0,0,B.n.D(0,b5.a,b5.b),B.n.D(0,b5.c,b5.d))
return}w=A.IR(b4)
switch(0){case 0:v=b5.b
u=new A.li(0,v,0,1/0)
t=w===B.Xg
break}s=A.a([],x.gZ)
r=A.S(x.gF,x.S)
for(b3=b1.z,q=B.d.fB(b2,b3.a),p=q.length,o=b1.f,n=b1.w,m=0,l=0,k=0,j=0,i=0,h=0;h<q.length;q.length===p||(0,A.I)(q),++h){g=q[h]
g.ht(b4,u,!0)
f=b1.aZE(g)
f.toString
e=b1.aZk(g)
e.toString
if(i>0&&k+o+f>v){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aLn(k,j,i))
k=0
j=0
i=0}k+=f
if(i>0)k+=o
j=Math.max(j,e);++i
r.n(0,g,s.length)}if(i>0){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aLn(k,j,i))}d=s.length
switch(0){case 0:q=b5.cs(new A.i2(m,l))
a0=q.a
a1=q.b
b1.a=new A.jg(0,0,a0,a1)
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
for(q=B.d.fB(b2,a2),f=q.length,h=0;h<q.length;q.length===f||(0,A.I)(q),++h){g=q[h]
if(r.h(0,g)!==a4)break;++a2
a8=b1.aZE(g)
e=b1.aZk(g)
e.toString
a9=b1.bZW(!0,j,e)
if(t){a8.toString
a6-=a8}e=b1.c_y(a6,a3+a9)
b0=g.a
g.a=new A.jg(e.a,e.b,b0.c,b0.d)
if(t)a6-=o
else{a8.toString
a6+=a8+o}}a3-=n
a3=a3
b3.b=a2}},
h8(d){var w,v,u,t,s,r=this
r.lO(d)
w=d.b
w.iK()
v=A.dB()
u=r.a
v.eq(u.a,u.b,0,1)
w.pO(0,v)
for(u=r.z,u=B.d.dq(r.b,u.a,u.b),t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)u[s].h8(d)
w.nU(0)},
Ii(d,e){var w=this.z
w.a=e.a
w.b=e.b
w.a=e.b},
iK(){return this.z}}
C.bC5.prototype={}
var z=a.updateTypes(["az<~>()","P(ig)","~()","P(ll)","P(nT)","a9<n,@>(ll)","G(ll,ll)","G(ig,ig)","n(ig)","ll(a9<@,@>)","P(m6)","nT(a9<@,@>)","a9<n,@>(nT)","P(vh)","vh()","G(ig)","ah<ig>()","P(A6)","a1C(Z)","n?(ig)","eT<n?>(ig)","az<~>(m6)","P(rS)","a9<n,@>(ig)","ig(a9<@,@>)","G(m6,m6)","P(ahH)","~(bh)","x(pd)","G(G,abH)","P(r8<G>)","~(r8<G>)","V5(Z)","P(Nz)","P(vg)","~(ig)","n(n)","Xr(Z)","V4(Z)","ag0(Z)","a0r(Z)","ig(ig)","cS(bw<n,Hf>)","cS(LE)","a0Y(Z)","G?(ig)","ig()","P(LE)","C(ig)","~(J6)","a0U(Z)","x(J6,n,a_)","P(ahA)","bw<n,ah<a9<n,@>>>(n,ah<nT>)","a0W(Z)","+count,id,name(G,n,n)(ll)","n(ll)","a1W(Z)","a1X(Z)","P(mr)","mr()","a_W(Z)","a3N(Z)","a0w(Z)","a0v(Z)","~(G)","~(n,lT?)","x(rS)","agl(Z)","~(lP)","az<~>([n?])","F(F,m6)","x(m6)","F(F,rS)","a9<n,@>(rS)","rS(a9<@,@>)","ah<lT>()","vg()","n(W)","m6(a9<@,@>)","cs(J5)","n(m6)","a9<n,@>(m6)","G(nT,nT)","ll(a9<n,@>)","ll(ll)"])
C.h2K.prototype={
$1(d){return d.a+" "+d.b},
$S:123}
C.h2J.prototype={
bsJ(d){var w=0,v=A.j(x.T),u,t=this,s,r,q,p,o
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a,r=null,q=0
case 3:if(!(q<2)){w=5
break}w=6
return A.b(A.r3(s,d,B.i9,"book",E.HU),$async$$1)
case 6:p=f
o=p.b
if(o!=null&&B.a.i(o).length!==0){u=o
w=1
break}r=p.a
case 4:++q
w=3
break
case 5:throw A.Y(r!=null&&A.I4(r)?y.k:y.A)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$1(d){return this.bsJ(d)},
$S:251}
C.h2L.prototype={
$1(d){return d.b},
$S:123}
C.hdC.prototype={
$1(d){var w=null
return A.eG(w,B.L,new H.Rp(this.a,this.b,w),w,w,0,B.a2C,w,B.db,w,w,w)},
$S:45}
C.fPB.prototype={
$1(d){return d!=null},
$S:219}
C.fPC.prototype={
$1(d){var w
if(d!=null)w=Math.abs(d.a)<=1.5&&Math.abs(d.b)<=1.5
else w=!0
return w},
$S:219}
C.fPH.prototype={
$1(d){if(this.a)return new A.m(d.a*520,d.b*160)
return d},
$S:139}
C.h0d.prototype={
$4$bold$valueColor(d,e,f,g){var w=null,v=A.ff(d,w,w,w,A.hr(w,B.uq,w,w,w,w,w,w,w,B.dK,w,w,10.5,w,B.eN,w,!0,w,w,w,w),w),u=f?B.eN:B.vv
return new A.oC(D.bHe,A.acu(A.a([new A.h8(130,w,v),new A.A4(1,B.Io,A.ff(e,w,w,w,A.hr(w,g==null?D.eOl:g,w,w,w,w,w,w,w,B.dK,w,w,11,w,u,w,!0,w,w,w,w),w))],x.Z),B.zp,B.mh))},
$2(d,e){return this.$4$bold$valueColor(d,e,!1,null)},
$3$bold(d,e,f){return this.$4$bold$valueColor(d,e,f,null)},
$S:2033}
C.h0c.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Missed days",f=A.ww(999)
f=A.y4(A.mk(h,A.ff("Cashier",h,h,h,A.hr(h,D.Bn,h,h,h,h,h,h,h,B.dK,h,h,10,h,B.eN,h,!0,h,h,h,h),h),h,new A.lj(D.eOb,h,f,B.ip,h),h,h,D.bHI,h))
w=A.y4(A.ff("Debt receipt",h,h,h,A.hr(h,h,h,h,h,h,h,h,h,B.dK,h,h,22,h,B.eN,h,!0,h,h,h,h),h))
v=A.y4(A.ff(C.xM(new A.W(Date.now(),0,!1),!0),h,h,h,D.adA,h))
u=A.ww(12)
t=i.b
s=B.a.i(t.b)
if(s.length===0)s="\u2014"
s=A.ff(s,h,h,h,A.hr(h,h,h,h,h,h,h,h,h,B.dK,h,h,14,h,B.eN,h,!0,h,h,h,h),h)
r=A.ff("Person who owes",h,h,h,D.adA,h)
q=A.ww(10)
p=x.Z
u=A.mk(h,A.zX(A.a([s,new A.h8(h,2,h),r,new A.h8(h,10,h),A.mk(h,A.zX(A.a([A.ff("Amount owed",h,h,h,D.adA,h),new A.h8(h,2,h),A.ff(A.BU(t.c),h,h,h,A.hr(h,D.Bn,h,h,h,h,h,h,h,B.dK,h,h,20,h,B.eN,h,!0,h,h,h,h),h)],p),B.tI,B.mh),h,new A.lj(B.qv,h,q,B.ip,h),h,h,D.bGU,1/0)],p),B.tI,B.mh),h,new A.lj(E.aQy,h,u,B.ip,h),h,h,D.bIW,1/0)
q=new A.om(D.eOf,0.9,B.lx)
r=A.ww(12)
s=i.c
o=s.$2("Original due",C.xM(t.r,!1))
n=s.$2("Current due",C.xM(t.f,!1))
m=i.d
l=new A.om(m,1.1,B.lx)
k=A.ww(8)
j=i.a
k=A.a([o,n,new A.h8(h,6,h),A.mk(h,A.y4(A.ff(t.gaQp(),h,h,h,A.hr(h,m,h,h,h,h,h,h,h,B.dK,h,h,11,h,B.eN,h,!0,0.5,h,h,h),h)),h,new A.lj(h,new A.qs(l,l,l,l),k,B.ip,h),h,h,D.bHR,1/0),new A.h8(h,10,h),s.$4$bold$valueColor("Date paid",j.c,!0,j.b)],p)
if(t.x!=null&&i.e)k.push(s.$4$bold$valueColor(g,"None \u2014 paid on time",!0,D.Bn))
else{o=i.f
n=o.length
if(n===0)k.push(s.$4$bold$valueColor(g,"None yet",!0,D.Bn))
else{n=A.ff("Missed days ("+n+")",h,h,h,A.hr(h,B.uq,h,h,h,h,h,h,h,B.dK,h,h,10.5,h,B.eN,h,!0,h,h,h,h),h)
m=A.T(o).k("O<1,UF>")
o=A.B(new A.O(o,new C.h0b(),m),m.k("aj.E"))
B.d.u(k,A.a([new A.h8(h,4,h),n,new A.h8(h,6,h),new C.be1(5,5,new C.be2(),o)],p))}}o=B.a.i(t.y)
if(o.length!==0)B.d.u(k,A.a([new A.h8(h,8,h),s.$2("Notes",o)],p))
f=A.a([f,new A.h8(h,8,h),w,new A.h8(h,3,h),v,new A.h8(h,16,h),u,new A.h8(h,10,h),A.mk(h,A.zX(k,B.zp,B.mh),h,new A.lj(h,new A.qs(q,q,q,q),r,B.ip,h),h,h,B.aoD,1/0)],p)
w=j.a
if(w!=null){v=new A.om(B.L_,1,B.lx)
B.d.u(f,A.a([new A.h8(h,16,h),A.ff("Debtor signature",h,h,h,A.hr(h,B.uq,h,h,h,h,h,h,h,B.dK,h,h,10,h,B.eN,h,!0,h,h,h,h),h),new A.h8(h,6,h),A.mk(h,new A.Jo(w,B.ZM,h,h),h,new A.lj(h,new A.qs(v,v,v,v),A.ww(6),B.ip,h),82,h,B.Q2,1/0)],p))}f.push(new A.h8(h,18,h))
if(t.x!=null)w=i.e?"Payment was received on time.":"Payment was received after one or more missed days (shown in red)."
else w="This debt is still unpaid. Missed days appear in red when the due date has passed."
f.push(A.ff(w,h,h,h,D.fPj,h))
f.push(new A.h8(h,18,h))
f.push(A.y4(A.ff("NGMY.ORG",h,h,h,A.hr(h,D.Bn,h,h,h,h,h,h,h,B.dK,h,h,14,h,B.eN,h,!0,1.8,h,h,h),h)))
return f},
$S:414}
C.h0b.prototype={
$1(d){var w=null,v=new A.om(D.L0,0.7,B.lx),u=A.ww(999)
return A.mk(w,A.ff(C.xM(d,!1),w,w,w,A.hr(w,D.L0,w,w,w,w,w,w,w,B.dK,w,w,9.5,w,B.eN,w,!0,w,w,w,w),w),w,new A.lj(w,new A.qs(v,v,v,v),u,B.ip,w),w,w,D.bNp,w)},
$S:2034}
C.ccA.prototype={
$1(d){var w=null,v=B.bF.j(0.08),u=A.o(999),t=A.K(B.bF.j(0.28),B.r,1)
return A.q(w,A.c(C.xM(d,!1),w,w,w,w,w,w,D.fWH,w,w,w),B.f,w,w,new A.p(v,w,t,u,w,w,B.m),w,w,w,w,B.f4,w,w,w)},
$S:2035}
C.he9.prototype={
$1(d){var w=null,v=A.aH(d,B.c1,x.w).w,u=A.o(26),t=A.aI(w,w,w,w,E.avl,w,w,w,new C.he6(d),w,w,w,w,w,B.cp),s=this.a,r=this.b,q=B.c.j(0.28),p=x.p
return A.eG(w,B.L,new A.cO(new A.aZ(0,380,0,v.a.b*0.9),A.aE(!1,B.a3,!0,u,new A.C(B.a2n,A.w(A.a([new A.bK(B.a9,w,w,t,w),new A.cZ(1,B.c6,A.cb(A.w(A.a([new A.dU(new C.b2N(r,w),s),B.T,A.A(A.a([A.E(A.eo(B.AC,w,D.hoM,new C.he7(s,r,d),A.dm(w,w,w,w,w,w,w,w,w,B.c,w,w,B.fd,w,new A.ba(A.o(14),B.a1),new A.ax(q,1,B.r,-1),w,w,w,w)),1),B.aa,A.E(A.di(B.a5R,w,D.hl0,new C.he8(r,d),A.bp(B.b8,w,w,w,B.c,w,B.fd,w,new A.ba(A.o(14),B.a1),w,w,w)),1)],p),B.l,w,B.e,B.i,0,w,w)],p),B.l,w,B.e,B.P,0,B.p),B.t,w,B.y,w,w,w,w,w,B.ah),w)],p),B.l,w,B.e,B.P,0,B.p),w),B.f,B.ay,0,w,w,w,w,w,B.ai),w),w,w,0,B.a2Q,w,B.db,w,w,w)},
$S:45}
C.he6.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.he7.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:m=$.aU.az$.x.h(0,t.a)
m=m==null?null:m.gbi()
x.az.a(m)
if(m==null){w=1
break}w=4
return A.b(m.lJ(2.5),$async$$0)
case 4:w=3
return A.b(e.hw(B.ht),$async$$0)
case 3:s=e
if(s==null){w=1
break}r=J.eW(B.dN.gaT(s))
m=t.b
q=B.a.i(m.b)
p=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
o=A.aD(q,p,"_")
if(o.length>32)o=B.a.av(o,0,32)
w=5
return A.b(A.rL(r,"ngmy_cashier_receipt_"+(o.length===0?m.a:o)+".png"),$async$$0)
case 5:n=e
m=t.c
if(m.e!=null)m.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(n,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.he8.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.h7W(u.a),$async$$0)
case 2:t=e
s=u.b
if(s.e!=null){s=s.M(x.q).f
s.T(A.b3(null,null,null,null,null,B.t,null,A.c(t?"Print dialog opened.":"Could not print receipt.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))}return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.he1.prototype={
$1(d){var w=null,v=A.o(20),u=x.p,t=this.b
return A.eG(w,B.ay,A.w(A.a([new A.C(D.bIK,A.A(A.a([A.E(A.c(this.a,w,w,w,w,w,w,B.nH,w,w,w),1),A.aI(w,w,w,w,B.lL,w,w,w,new C.he_(d),w,w,w,w,w,w)],u),B.l,w,B.e,B.i,0,w,w),w),new A.cZ(1,B.c6,new A.C(B.ez,A.bv(A.o(14),A.hb(t,B.z,w,w,B.cr,B.dE,!1,w,!1,w,w),B.ap),w),w),new A.C(B.PI,new A.a4(1/0,w,A.di(B.ol,w,D.b07,new C.he0(t,this.c,d),A.bp(B.b8,w,w,w,B.c,w,w,w,new A.ba(A.o(14),B.a1),w,w,w)),w),w)],u),B.l,w,B.e,B.P,0,B.p),w,w,w,B.PU,w,B.db,w,new A.ba(v,B.a1),w)},
$S:45}
C.he_.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.he0.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(A.rL(u.a,u.b),$async$$0)
case 2:t=e
s=u.c
if(s.e!=null)s.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.hed.prototype={
$1(d){var w=null,v=A.o(20),u=x.p,t=this.a,s=this.b
return A.eG(w,B.ay,new A.C(D.bIS,A.w(A.a([A.A(A.a([D.bOz,A.aI(w,w,w,w,B.lL,w,w,w,new C.heb(d),w,w,w,w,w,w)],u),B.l,w,B.e,B.i,0,w,w),B.N,new A.dU(A.bv(A.o(14),A.q(w,A.b5(w,w,w,new C.bgj(s.ax,w),B.az),B.f,B.c,w,w,w,200,w,w,w,w,w,1/0),B.ap),t),B.af,new A.a4(1/0,w,A.di(B.ol,w,D.b07,new C.hec(t,s,d),A.bp(B.b8,w,w,w,B.c,w,w,w,new A.ba(A.o(14),B.a1),w,w,w)),w)],u),B.l,w,B.e,B.P,0,B.p),w),w,w,w,w,w,B.db,w,new A.ba(v,B.a1),w)},
$S:45}
C.heb.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.hec.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=$.aU.az$.x.h(0,t.a)
n=n==null?null:n.gbi()
x.az.a(n)
if(n==null){w=1
break}w=4
return A.b(n.lJ(2.5),$async$$0)
case 4:w=3
return A.b(e.hw(B.ht),$async$$0)
case 3:s=e
if(s==null){w=1
break}n=t.b
r=B.a.i(n.b)
q=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
p=A.aD(r,q,"_")
if(p.length>32)p=B.a.av(p,0,32)
r=J.eW(B.dN.gaT(s))
w=5
return A.b(A.rL(r,"ngmy_cashier_signature_"+(p.length===0?n.a:p)+".png"),$async$$0)
case 5:o=e
n=t.c
if(n.e!=null)n.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(o,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.fUS.prototype={
$1(d){return d.a===this.a},
$S:269}
C.dYg.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dY1.prototype={
brV(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:q=u.b
p=q.c
p.toString
t=q.a.d.a?B.ep:B.c
s=u.a
w=2
return A.b(A.bW(t,null,new C.dY4(s,q,e),p,!0,!0,!1,B.Lk,!1,!1,x.N),$async$$2)
case 2:r=g
if(r!=null)d.$1(new C.dY5(s,r))
return A.h(null,v)}})
return A.i($async$$2,v)},
$2(d,e){return this.brV(d,e)},
$S:2036}
C.dY4.prototype={
$1(d){var w,v=null,u=this.c===B.xZ,t=u?D.dF2:D.dAb
u=u?"Male":"Female"
w=this.b
u=A.c("Choose "+u.toLowerCase()+" icon",v,v,v,v,v,v,A.l(v,v,w.a.d.a?B.aT:B.ay,v,v,v,v,v,v,v,v,15,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return A.bl(!0,new A.C(B.apd,A.w(A.a([u,B.at,A.c("Default is already set \u2014 pick another if you want.",v,v,v,v,v,v,A.l(v,v,w.a.d.a?B.bu:B.bl,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.af,A.ir(!0,v,v,B.y,D.fFK,new C.dY3(this.a,w,t,d),t.length,v,B.ea,B.ah,!0)],x.p),B.al,v,B.e,B.P,0,B.p),v),!0,!1,B.ag,!0,!0)},
$S:27}
C.dY3.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.c[e],q=r===t.a.e,p=A.o(14)
if(q)w=B.cZ.j(0.14)
else w=t.b.a.d.a?B.a_:B.aT
v=A.o(14)
if(q)u=B.cZ
else u=(t.b.a.d.a?B.bu:B.bl).j(0.16)
u=A.K(u,B.r,q?1.6:1)
return A.aN(!1,p,!0,A.q(B.z,C.b2M(r,26),B.f,s,s,new A.p(w,s,u,v,s,s,B.m),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,new C.dY2(t.d,r),s,s,s,s,s,s,s)},
$S:178}
C.dY2.prototype={
$0(){A.a6(this.a,!1).N(this.b)
return null},
$S:0}
C.dY5.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dY_.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:90}
C.dY0.prototype={
$4(d,e,f,g){var w=this,v=null,u=x.X,t=A.cN(B.cn,e,v)
return new A.df(e,!1,A.iA(B.z,A.at(A.aE(!1,B.a3,!0,v,new A.ec(new C.dXZ(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w),v),B.f,B.L,0,v,v,v,v,v,B.ai),v,v,v),v,new A.bi(t,new A.bq(0.96,1,u),u.k("bi<bT.T>"))),v)},
$S:34}
C.dXZ.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aH(d,B.c1,x.w).w,i=l.b,h=i.a.d.a,g=h?B.ep:B.c,f=A.o(14),e=A.K((h?B.bu:B.bl).j(0.16),B.r,1)
h=l.c==null
w=h?"Add person":"Edit"
w=A.E(A.c(w,k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,16,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1)
v=A.o(8)
u=x.p
v=A.A(A.a([w,A.aN(!1,v,!0,new A.C(B.eH,A.V(B.cE,i.a.d.a?B.bu:B.bl,k,k,k,20),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dXK(d),k,k,k,k,k,k,k)],u),B.l,k,B.e,B.i,0,k,k)
w=l.d
t=A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=i.aYu("Name")
r=l.a
q=r.d==null?k:new C.dXL(r,l.e,a0)
p=A.o(20)
o=i.a.d.a?B.bt:B.mv
n=A.K(B.cZ.j(0.35),B.r,1)
m=r.d
t=A.aP(k,B.M,h,k,!0,B.t,k,A.aQ(),w,k,k,k,k,k,2,s.aJ6(new A.C(B.eW,A.aN(!1,p,!0,A.q(B.z,C.b2M(m==null?"\ud83d\udc64":A.h13(r.e,m),18),B.f,k,k,new A.p(o,k,n,k,k,k,B.a6),k,34,k,B.ct,k,k,k,34),k,!0,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k),k)),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ad,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.ls,k,B.adp,k,k)
v=A.a([v,B.af,t,B.N,A.c("Gender (required)",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11.5,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.aj,A.A(A.a([A.E(i.aZa("\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","Male",new C.dXM(r,a0),r.d===B.xZ),1),B.aa,A.E(i.aZa("\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","Female",new C.dXR(r,a0),r.d===B.a9P),1)],u),B.l,k,B.e,B.i,0,k,k)],u)
if(r.d!=null)B.d.u(v,A.a([B.N,new A.bK(B.a5,k,k,A.hB(D.c4L,D.hmZ,new C.dXS(r,l.e,a0),A.fu(k,k,k,k,k,k,k,k,k,k,k,B.cZ,k,k,k,k,k,k,k,k,k,k,k,k,k,B.cp)),k)],u))
v.push(B.T)
t=A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=A.a([new A.vk(A.ag("[0-9.]",!0,!1,!1,!1),!0,"")],x.aS)
v.push(A.aP(k,B.M,!1,k,!0,B.t,k,A.aQ(),l.f,k,k,k,k,k,2,i.aYv("Amount","$ "),B.y,!0,k,!0,k,!1,k,B.am,k,k,s,k,k,B.ek,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ad,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.an,k,k,k,k))
v.push(B.T)
t=i.a.d.a
s=t?B.a_:B.aT
q=A.o(10)
p=A.o(10)
o=A.o(10)
n=A.K((t?B.bu:B.bl).j(0.22),B.r,1)
t=A.c("Pay by",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
m=C.xM(r.a,!1)
v.push(A.aE(!1,B.a3,!0,q,A.aN(!1,p,!0,A.q(k,A.A(A.a([A.E(A.w(A.a([t,B.bs,A.c(m,k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],u),B.B,k,B.e,B.i,0,B.p),1),D.c1f],u),B.l,k,B.e,B.i,0,k,k),B.f,k,k,new A.p(k,k,n,o,k,k,B.m),k,k,k,k,B.bg,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dXT(r,d,a0),k,k,k,k,k,k,k),B.f,s,0,k,k,k,k,k,B.ai))
if(!h)B.d.u(v,A.a([B.N,A.c("Extending keeps missed days already counted.",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k)],u))
v.push(B.T)
t=A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v.push(A.aP(k,B.M,!1,k,!0,B.t,k,A.aQ(),l.r,k,k,k,k,k,2,i.aYu("Note (optional)"),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,2,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ad,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.an,k,k,k,k))
v.push(B.af)
v.push(A.c("Optional verification",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,12.5,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(A.c("ID photo, selfie, and signature from the person who owes you \u2014 all optional.",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(i.b6Z(r.b.length!==0,B.mF,new C.dXU(r,i,a0),new C.dXV(r,a0),"Upload from gallery","ID photo"))
v.push(i.b6Z(r.c.length!==0,D.bVe,new C.dXW(r,i,d,a0),new C.dXX(r,a0),"Camera or gallery","Selfie"))
v.push(B.N)
t=l.w
v.push(new At.aam("Signature (optional)",t,new C.dXY(a0),new C.dXN(a0,t),new C.dXO(d,t,a0),k))
v.push(B.aA)
i=i.a.d.a
t=i?B.bu:B.bl
s=(i?B.bu:B.bl).j(0.28)
s=A.E(A.dW(E.b00,new C.dXP(d),A.dm(k,k,k,k,k,k,k,k,k,t,k,k,B.rl,k,new A.ba(A.o(10),B.a1),new A.ax(s,1,B.r,-1),k,k,k,k)),1)
t=A.bp(B.cZ,k,k,k,B.c,k,B.rl,k,new A.ba(A.o(10),B.a1),k,k,k)
v.push(A.A(A.a([s,B.aa,A.E(A.bI(A.c(h?"Save":"Update",k,k,k,k,k,k,B.wr,k,k,k),k,new C.dXQ(r,w,d),t),1)],u),B.l,k,B.e,B.i,0,k,k))
return A.q(k,A.cb(A.w(v,B.al,k,B.e,B.P,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.f,k,new A.aZ(0,1/0,0,j.a.b*0.88),new A.p(g,k,e,f,k,k,B.m),k,k,k,B.rp,B.jG,k,k,360)},
$S:168}
C.dXK.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dXL.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dXM.prototype={
$0(){return this.b.$1(new C.dXJ(this.a))},
$S:0}
C.dXJ.prototype={
$0(){var w=this.a
w.d=B.xZ
w.e="\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dXR.prototype={
$0(){return this.b.$1(new C.dXI(this.a))},
$S:0}
C.dXI.prototype={
$0(){var w=this.a
w.d=B.a9P
w.e="\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dXS.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dXT.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(A.wq(null,u.b,A.c3(2020,1,1,0,0,0,0,0),null,s,A.c3(2100,1,1,0,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)u.c.$1(new C.dXH(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXH.prototype={
$0(){var w=this.b
return this.a.a=A.c3(w.gcl(),w.gcg(),w.gcD(),0,0,0,0,0)},
$S:0}
C.dXU.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.RE(!1),$async$$0)
case 2:t=e
if(t!=null)u.c.$1(new C.dXG(u.a,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXG.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dXV.prototype={
$0(){return this.b.$1(new C.dXF(this.a))},
$S:0}
C.dXF.prototype={
$0(){return this.a.b=""},
$S:0}
C.dXW.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.b
q=r.a.d.a?B.ep:B.c
w=3
return A.b(A.bW(q,null,new C.dXD(),t.c,!0,!0,!1,null,!1,!1,x.N),$async$$0)
case 3:p=e
if(p==null){w=1
break}w=4
return A.b(r.RE(p==="camera"),$async$$0)
case 4:s=e
if(s!=null)t.d.$1(new C.dXE(t.a,s))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXD.prototype={
$1(d){var w=null
return A.bl(!0,A.w(A.a([A.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,B.auT,w,w,w,w,new C.dXx(d),!1,w,w,w,w,w,w,w,D.hcO,w,w,w),A.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,B.auR,w,w,w,w,new C.dXy(d),!1,w,w,w,w,w,w,w,D.hjY,w,w,w)],x.p),B.l,w,B.e,B.P,0,B.p),!0,!1,B.ag,!0,!0)},
$S:27}
C.dXx.prototype={
$0(){A.a6(this.a,!1).N("camera")
return null},
$S:0}
C.dXy.prototype={
$0(){A.a6(this.a,!1).N("gallery")
return null},
$S:0}
C.dXE.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dXX.prototype={
$0(){return this.b.$1(new C.dXC(this.a))},
$S:0}
C.dXC.prototype={
$0(){return this.a.c=""},
$S:0}
C.dXY.prototype={
$0(){return this.a.$1(new C.dXB())},
$S:0}
C.dXB.prototype={
$0(){},
$S:0}
C.dXN.prototype={
$0(){return this.a.$1(new C.dXA(this.b))},
$S:0}
C.dXA.prototype={
$0(){return B.d.a7(this.a)},
$S:0}
C.dXO.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(A.akF(u.a,null,null,new C.dXz(u.c,t),t,"Debtor signature"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXz.prototype={
$4(d,e,f,g){this.a.$1(new C.dXw(this.b,d))},
$S:472}
C.dXw.prototype={
$0(){var w=this.a
B.d.a7(w)
B.d.u(w,this.b)},
$S:0}
C.dXP.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dXQ.prototype={
$0(){var w=this
if(B.a.i(w.b.a.a).length===0){w.c.M(x.q).f.T(D.fKV)
return}if(w.a.d==null){w.c.M(x.q).f.T(D.fHK)
return}A.a6(w.c,!1).N(!0)},
$S:0}
C.dYj.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:90}
C.dYk.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=null,q=this.a,p=q.a.d.a,o=p?B.ep:B.c,n=A.o(14),m=A.K((p?B.bu:B.bl).j(0.16),B.r,1)
p=A.c("Mark paid?",r,r,r,r,r,r,A.l(r,r,q.a.d.a?B.aT:B.ay,r,r,r,r,r,r,r,r,16,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=this.b
v=w.b
u=A.BU(w.c)
v=A.c(v+" \xb7 "+u,r,r,r,r,r,r,A.l(r,r,q.a.d.a?B.bu:B.bl,r,r,r,r,r,r,r,r,13,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
u=w.AD(r).length
u=A.c("Missed days: "+u,r,r,r,r,r,r,A.l(r,r,w.AD(r).length>0?B.bF:B.cZ,r,r,r,r,r,r,r,r,12,r,r,B.O,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
q=q.a.d.a
w=q?B.bu:B.bl
t=(q?B.bu:B.bl).j(0.28)
s=x.p
return new A.df(e,!1,A.at(A.aE(!1,B.a3,!0,r,A.q(r,A.w(A.a([p,B.N,v,u,B.aA,A.A(A.a([A.E(A.dW(B.oA,new C.dYh(d),A.dm(r,r,r,r,r,r,r,r,r,w,r,r,B.jE,r,new A.ba(A.o(10),B.a1),new A.ax(t,1,B.r,-1),r,r,r,r)),1),B.aa,A.E(A.bI(D.hkp,r,new C.dYi(d),A.bp(B.cZ,r,r,r,B.c,r,B.jE,r,new A.ba(A.o(10),B.a1),r,r,r)),1)],s),B.l,r,B.e,B.i,0,r,r)],s),B.al,r,B.e,B.P,0,B.p),B.f,r,r,new A.p(o,r,m,n,r,r,B.m),r,r,r,B.zL,B.I5,r,r,300),B.f,B.L,0,r,r,r,r,r,B.ai),r,r,r),r)},
$S:34}
C.dYh.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dYi.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dYd.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=new C.dYe(r),p=r.a.d.a,o=p?B.ep:B.c,n=A.o(14),m=A.K((p?B.bu:B.bl).j(0.14),B.r,1),l=this.b,k=l.b
p=x.p
k=A.A(A.a([A.E(A.c(k,s,1,B.a2,s,s,s,A.l(s,s,r.a.d.a?B.aT:B.ay,s,s,s,s,s,s,s,s,14,s,s,B.C,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1),A.c(A.BU(l.c),s,s,s,s,s,s,D.fYl,s,s,s)],p),B.l,s,B.e,B.i,0,s,s)
w=A.jd((r.a.d.a?B.bu:B.bl).j(0.12),s,1,s,s,s)
v=q.$3$icon$label$onTap(B.a4B,"View receipt",new C.dY6(r,d,l))
u=l.x!=null
t=u?B.qf:B.rx
u=u?"Mark unpaid":"Mark paid"
p=A.a([new A.C(D.bIP,k,s),w,v,q.$3$icon$label$onTap(t,u,new C.dY7(r,d,l)),q.$3$icon$label$onTap(B.DP,"Edit",new C.dY8(r,d,l))],p)
if(B.a.i(l.as).length!==0)p.push(q.$3$icon$label$onTap(B.mF,"View / download ID",new C.dY9(r,d,l)))
if(B.a.i(l.at).length!==0)p.push(q.$3$icon$label$onTap(D.bVd,"View / download selfie",new C.dYa(r,d,l)))
if(l.gaKT())p.push(q.$3$icon$label$onTap(B.a5H,"View / download signature",new C.dYb(r,d,l)))
p.push(q.$4$color$icon$label$onTap(B.bF,B.es,"Delete",new C.dYc(r,d,l)))
p.push(B.at)
return A.bl(!0,new A.C(B.tQ,A.q(s,A.w(p,B.l,s,B.e,B.P,0,B.p),B.f,s,s,new A.p(o,s,m,n,s,s,B.m),s,s,s,s,s,s,s,s),s),!0,!1,B.ag,!0,!0)},
$S:27}
C.dYe.prototype={
$4$color$icon$label$onTap(d,e,f,g){var w,v=null
if(d==null)w=this.a.a.d.a?B.aT:B.ay
else w=d
return A.aN(!1,v,!0,new A.C(B.f3,A.A(A.a([A.V(e,w,v,v,v,20),B.bd,A.c(f,v,v,v,v,v,v,A.l(v,v,w,v,v,v,v,v,v,v,v,14,v,v,B.O,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],x.p),B.l,v,B.e,B.i,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,g,v,v,v,v,v,v,v)},
$3$icon$label$onTap(d,e,f){return this.$4$color$icon$label$onTap(null,d,e,f)},
$S:2037}
C.dY6.prototype={
$0(){A.a6(this.b,!1).N(null)
var w=this.a.c
w.toString
C.he5(w,this.c)},
$S:0}
C.dY7.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.Us(this.c)},
$S:0}
C.dY8.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.EM(this.c)},
$S:0}
C.dY9.prototype={
$0(){var w,v,u
A.a6(this.b,!1).N(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bKg(w,v.as,"ngmy_cashier_id_"+v.a+".jpg","ID photo \xb7 "+u)},
$S:0}
C.dYa.prototype={
$0(){var w,v,u
A.a6(this.b,!1).N(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bKg(w,v.at,"ngmy_cashier_selfie_"+v.a+".jpg","Selfie \xb7 "+u)},
$S:0}
C.dYb.prototype={
$0(){A.a6(this.b,!1).N(null)
var w=this.a.c
w.toString
C.hea(w,this.c)},
$S:0}
C.dYc.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.RD(0,this.c)},
$S:0}
C.dYl.prototype={
$1(d){return d.x==null},
$S:269}
C.dYm.prototype={
$1(d){return d.x!=null},
$S:269}
C.dYn.prototype={
$2(d,e){return d+e.c},
$S:2038}
C.dYo.prototype={
$0(){return this.a.bI1()},
$S:0}
C.dYf.prototype={
$0(){return this.a.aiR(this.b)},
$S:0}
C.fVC.prototype={
$1(d){return d.a===this.a},
$S:z+34}
C.fVD.prototype={
$0(){return B.d.gH(D.a6Z)},
$S:z+77}
C.dmI.prototype={
$0(){var w=this.a
return w.l(new C.dmG(w,this.b))},
$S:0}
C.dmG.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.dmH.prototype={
$0(){},
$S:0}
C.dmJ.prototype={
$0(){var w=this.a.gc6T()
A.a6(this.b,!1).N(w)
return null},
$S:0}
C.fYy.prototype={
$1(d){return C.hDa(A.a1(d,x.N,x.z))},
$S:z+11}
C.fYz.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.fYA.prototype={
$2(d,e){var w=A.c9(d.a,null),v=A.c9(e.a,null)
if(w!=null&&v!=null)return B.n.aQ(w,v)
return d.d.aQ(0,e.d)},
$S:z+83}
C.hcE.prototype={
$1(d){return d.ak()},
$S:z+12}
C.hlw.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.fUJ.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.bVF.prototype={
$2(d,e){var w=this.a.h(0,d),v=w==null?null:B.a.i(J.k(w)).toLowerCase()
return v!=null&&J.ex(e,v)?v:null},
$S:2039}
C.hdf.prototype={
$1(d){var w=this
return new C.a0W(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+54}
C.dnn.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.dnm(w,d))},
$S:z+80}
C.dnm.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dnb.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=v.e=!1
if(J.cM(u)?v.r>=J.ab(v.d):w)v.r=J.ab(v.d)-1},
$S:0}
C.dn8.prototype={
$0(){var w=this.a
w.r=this.b-1
w.w=w.x
w.x=!1},
$S:0}
C.dmK.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.dmL.prototype={
$0(){var w=this.a
w.r=this.b
w.x=w.w=!0},
$S:0}
C.dnc.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dmT.prototype={
$1(d){var w=null,v=A.R(d).ax.a===B.I,u=v?B.ep:B.c,t=A.c("Remove this page?",w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),s=A.c("\u201c"+this.a.b+"\u201d will be deleted from this device.",w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.en(A.a([A.bG(!1,B.dy,w,w,!0,w,w,w,new C.dmR(d),w,w),A.bI(B.yr,w,new C.dmS(d),A.bp(B.nS,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,w,u,s,w,w,w,w,t,w)},
$S:18}
C.dmR.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dmS.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dmU.prototype={
$0(){var w=this.a
w.w=!1
w.r=B.n.D(w.r-1,-1,999)},
$S:0}
C.dn9.prototype={
$1(d){return d.a===this.a.y.a},
$S:z+13}
C.dna.prototype={
$0(){return B.d.gH(D.AO)},
$S:z+14}
C.dmP.prototype={
$1(d){var w=this.a,v=w.y,u=w.gzW(0),t=J.ab(w.d)
w=J.ab(w.d)===1?"page":"pages"
return new C.V4(v.Q,u,"Family Book \xb7 "+t+" "+w,null)},
$S:z+38}
C.dmQ.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dmV.prototype={
$1(d){var w=this.a,v=w.y,u=B.a.i(w.a.r)
if(u.length===0)u="Our Family Book"
return new C.a0r(v,u,J.ab(w.d),null)},
$S:z+40}
C.dmW.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dnl.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f
q===$&&A.d()
if(e===0)w=A.aA(s,new C.a05(r.y,r.gzW(0),J.ab(r.d),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dnj(r),s,s,s,s,s,s,!1,B.a4)
else{w=e-1
v=J.t(r.d,w)
J.ab(r.d)
w=w===r.r&&r.w&&r.a.f
u=r.z
u===$&&A.d()
t=r.Q
t===$&&A.d()
t=new C.bfG(v,e,w,u,t,r.gbZ0(),C.hU_(r.y.Q),r.gzW(0),s)
w=t}return A.ca(q,new C.dnk(r,e),new A.C(B.a2H,w,s))},
$S:2040}
C.dnk.prototype={
$2(d,e){var w,v,u=this.a,t=u.f
t===$&&A.d()
t=t.f
if(t.length!==0&&B.d.gd0(t).ay){t=this.b
u=x.cy.a(B.d.gd0(u.f.f)).gw1(0)
w=t-(u==null?t:u)}else w=0
v=B.h.D(w,-1,0)
u=A.dB()
t=u.a
t.$flags&2&&A.ak(t)
t[11]=0.0013
u.fQ(v*3.141592653589793*0.5)
return A.fK(B.a5,A.d4(e,B.h.D(1+v*0.5,0,1)),null,u,!0)},
$S:48}
C.dnj.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aM5(B.rd,B.iS)},
$S:0}
C.dn5.prototype={
$0(){var w=this.a
return w.l(new C.dn4(w))},
$S:0}
C.dn4.prototype={
$0(){return this.a.w=!0},
$S:0}
C.dn6.prototype={
$0(){var w=this.a.c
w.toString
A.a6(w,!1).N(null)
return null},
$S:0}
C.dmM.prototype={
$1(d){var w,v,u=null,t=A.o(26),s=E.kJ.j(0.5),r=x.p,q=A.a([D.hbk,B.af],r),p=this.a
if(B.a.i(p.a.x).length!==0){w=J.ch(p.d)?"Write this book":"Write a new book"
q.push(p.a0E(d,B.ec,w,J.ch(p.d)?"Choose English or Swahili, then describe the book":"A brand new book for your shelf. Choose English or Swahili, then describe it","write"))}if(p.a.f)q.push(p.a0E(d,I.asK,"Fix or change something","Correct a word, rewrite a page, add to it, or redesign the cover","fix"))
if(J.cM(p.d)){r=A.a([],r)
w=this.b
v=w==="en"
if(v)r.push(new A.C(B.cA,A.c("Your book is in English.",u,u,u,u,u,u,A.l(u,u,D.l9.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
w=w==="sw"
if(w)r.push(new A.C(B.cA,A.c("Your book is in Swahili.",u,u,u,u,u,u,A.l(u,u,D.l9.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
if(w)r.push(p.a0E(d,X.atL,"Make my Swahili sound natural","A native-speaker editor rewrites every page so it reads like real Swahili","polish"))
if(!w)r.push(p.a0E(d,B.pc,"Translate my book to Swahili","Every page, from English into Kiswahili","sw"))
if(!v)r.push(p.a0E(d,B.pc,"Translate my book to English","Every page, from Swahili into English","en"))
B.d.u(q,r)}return A.eG(u,E.CV,A.bl(!0,new A.C(B.xh,A.w(q,B.B,u,B.e,B.P,0,B.p),u),!0,!1,B.ag,!0,!0),u,u,u,B.PX,u,B.db,u,new A.ba(t,new A.ax(s,1.4,B.r,-1)),u)},
$S:45}
C.dn7.prototype={
$0(){A.a6(this.a,!1).N(this.b)
return null},
$S:0}
C.dmZ.prototype={
$1(d){var w=this.a,v=w.r>=0&&J.cM(w.d)
return new C.a0Y(v,J.cM(w.d),w.r+1,null)},
$S:z+44}
C.dn_.prototype={
$1(d){var w=null
return A.pk(!1,A.en(w,w,w,E.CV,new A.js(this.a,new C.dmY(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:296}
C.dmY.prototype={
$3(d,e,f){var w=null
return A.A(A.a([E.ad3,B.px,A.E(A.c(e,w,w,w,w,w,w,B.jP,w,w,w),1)],x.p),B.l,w,B.e,B.i,0,w,w)},
$S:776}
C.dn0.prototype={
$0(){return this.a.a=!1},
$S:53}
C.dn1.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.dn2.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dn3.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.a
w=2
return A.b(C.C0(r.c,r.d,u.b),$async$$0)
case 2:r=s.a
t=u.c
w=3
return A.b(C.TI(r.c,r.d,t),$async$$0)
case 3:if(s.c!=null)s.l(new C.dmX(s,t))
w=4
return A.b(s.lr(),$async$$0)
case 4:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dmX.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dne.prototype={
$1(d){var w=null
return A.pk(!1,A.en(w,w,w,E.CV,new A.js(this.a,new C.dnd(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:296}
C.dnd.prototype={
$3(d,e,f){var w=null
return A.A(A.a([E.ad3,B.px,A.E(A.c(e,w,w,w,w,w,w,B.jP,w,w,w),1)],x.p),B.l,w,B.e,B.i,0,w,w)},
$S:776}
C.dnf.prototype={
$0(){return this.a.a=!1},
$S:53}
C.dng.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.dnh.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:200}
C.dni.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(C.C0(s.c,s.d,u.b),$async$$0)
case 2:w=3
return A.b(t.lr(),$async$$0)
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dmN.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.boI(B.rd,A4.Pw)},
$S:0}
C.dmO.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aM5(B.rd,A4.Pw)},
$S:0}
C.dp9.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dpa.prototype={
$1(d){var w=this.a
return w.l(new C.dp8(w))},
$S:8}
C.dp8.prototype={
$0(){return this.a.e="page"},
$S:0}
C.dpb.prototype={
$1(d){var w=this.a
return w.l(new C.dp7(w))},
$S:8}
C.dp7.prototype={
$0(){return this.a.e="book"},
$S:0}
C.dpc.prototype={
$1(d){var w=this.a
return w.l(new C.dp6(w))},
$S:8}
C.dp6.prototype={
$0(){return this.a.e="cover"},
$S:0}
C.dpd.prototype={
$0(){var w=this.a
return w.l(new C.dp5(w,this.b))},
$S:0}
C.dp5.prototype={
$0(){var w=this.b
this.a.d.sb1(0,w)
return w},
$S:0}
C.dpe.prototype={
$0(){var w=this.a,v=B.a.i(w.d.a.a)
if(v.length===0)return
w=w.ga4N()
A.a6(this.b,!1).N(new A.buN(w,v))},
$S:0}
C.dnC.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dnB.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d,t=this.b.a
t=t==="main"?u:u+"~"+t
return new C.a0U(v,t,u,w.e,w.f,w.r,w.w,null)},
$S:z+50}
C.dnG.prototype={
$1(d){return d.a===this.a},
$S:z+52}
C.dnF.prototype={
$1(d){var w,v=null,u=this.b,t=this.a.beA(u)
u=u.c
w=u===1?"page":"pages"
w=A.c("\u201c"+t+"\u201d and its "+u+" "+w+" will be deleted from this device.",v,v,v,v,v,v,B.hK,v,v,v)
return A.en(A.a([A.bG(!1,B.dy,v,v,!0,v,v,v,new C.dnD(d),v,v),A.bI(B.yr,v,new C.dnE(d),A.bp(B.nS,v,v,v,v,v,v,v,v,v,v,v))],x.p),v,v,E.CV,w,v,v,v,v,D.ha5,v)},
$S:18}
C.dnD.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dnE.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dnH.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dnI.prototype={
$2(d,e){var w,v,u,t=null,s=(e.b-32-14)/2,r=A.a([],x.p)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)r.push(new A.a4(s,t,w[u],t))
return A.cb(A.bV(B.bE,r,B.bp,t,18,14),B.t,t,B.y,t,t,D.bJQ,t,t,B.ah)},
$S:353}
C.dnA.prototype={
$0(){return this.a.Su(0,this.b)},
$S:0}
C.dnz.prototype={
$0(){return this.a.RT(0,this.b)},
$S:0}
C.cUP.prototype={
$1(d){return d.a===this.a.c.a},
$S:z+13}
C.cUQ.prototype={
$0(){return B.d.gH(D.AO)},
$S:z+14}
C.cUR.prototype={
$4(d,e,f,g){var w=null,v=A.o(e)
return A.bS(0,new A.C(d,new A.bQ(new A.p(w,w,A.K(this.a.j(f),B.r,g),v,w,w,B.m),B.bn,w,w),w),0,0,0)},
$S:2042}
C.ddS.prototype={
$1(d){return this.a.l(new C.ddR(this.b,this.c))},
$S:8}
C.ddR.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.deg.prototype={
$1(d){return this.a.l(new C.de3())},
$S:2}
C.de3.prototype={
$0(){},
$S:0}
C.deh.prototype={
$1(d){return this.a.l(new C.de2())},
$S:2}
C.de2.prototype={
$0(){},
$S:0}
C.dei.prototype={
$0(){var w=this.a
return w.l(new C.de1(w,this.b))},
$S:0}
C.de1.prototype={
$0(){var w=this.a
return w.d=w.goW().Hl(this.b.a)},
$S:0}
C.dej.prototype={
$0(){var w=this.a
return w.l(new C.de0(w,this.b))},
$S:0}
C.de0.prototype={
$0(){var w=this.a
return w.d=w.goW().cUd(this.b)},
$S:0}
C.dek.prototype={
$1(d){return this.a.l(new C.de_())},
$S:2}
C.de_.prototype={
$0(){},
$S:0}
C.del.prototype={
$0(){var w=this.a
return w.l(new C.ddZ(w,this.b))},
$S:0}
C.ddZ.prototype={
$0(){var w=this.a
return w.d=w.goW().cUi(this.b.a)},
$S:0}
C.dem.prototype={
$1(d){var w=this.a
return w.l(new C.deb(w,d))},
$S:6}
C.deb.prototype={
$0(){var w=this.a
return w.d=w.goW().cVc(this.b)},
$S:0}
C.den.prototype={
$1(d){var w=this.a
return w.d=w.goW().aJ1(d)},
$S:2}
C.deo.prototype={
$1(d){var w=this.a
return w.d=w.goW().cUl(d)},
$S:2}
C.deq.prototype={
$1(d){var w=this.a
return w.d=w.goW().cVa(d)},
$S:2}
C.der.prototype={
$1(d){var w=this.a
return w.l(new C.dea(w,d))},
$S:8}
C.dea.prototype={
$0(){var w=this.a
return w.d=w.goW().cV1(this.b)},
$S:0}
C.des.prototype={
$0(){var w=this.a,v=w.goW(),u=B.a.i(w.gzW(0).a.a),t=B.a.i(w.gaG7().a.a)
u=v.bjo(B.a.i(w.gavv().a.a),t,u)
A.a6(this.b,!1).N(u)
return null},
$S:0}
C.bVP.prototype={
$1(d){this.a.f.sp(0,d.a/1e6)},
$S:7}
C.bVJ.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bVI(w,d))},
$S:10}
C.bVI.prototype={
$0(){var w=this.a,v=w.db.length,u=Math.min(v,w.dx+2)
w.dx=u
if(u>=v){w.r.c=!1
this.b.a3(0)}},
$S:0}
C.bVS.prototype={
$0(){var w=this.a
w.dx=w.db.length
w.r.c=!1},
$S:0}
C.bVK.prototype={
$0(){var w=this.a
w.Q=D.b5D
w.agh(1)
w.r.x=null},
$S:0}
C.bVL.prototype={
$0(){var w,v,u=this.a
if(u.c==null||u.Q!==D.b5D)return
w=new A.dZ()
w.cP(u.as*13+u.a.e)
v=u.r
v.Q=3+w.aw(3)
v.z=D.dcO[w.aw(6)]
v.as=u.f.a+2.6},
$S:0}
C.bVO.prototype={
$0(){var w=this.a
w.Q=D.afJ
w.agh(2)
w.r.z=null},
$S:0}
C.bVN.prototype={
$0(){var w,v,u=this,t=u.a,s=t.fr=u.c
t.Q=D.i4P
t.agh(3)
w=t.r
w.d=s
w.x="I say: "+t.gDE()[t.as].b[u.b]
t=t.f
w.y=t.a+2.2
v=u.d
w.Q=3+v.aw(3)
w.z=s?D.dki[v.aw(4)]:D.dHV[v.aw(3)]
w.as=t.a+2.8},
$S:0}
C.bVQ.prototype={
$0(){var w=this.a
w.Q=D.b5E
w.CW=this.b
w.cy=1
w.agh(4)
w.r.f=w.f.a+5},
$S:0}
C.bVR.prototype={
$0(){},
$S:0}
C.bVM.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hR()},
$S:0}
C.bVG.prototype={
$0(){return this.a.MB(this.b)},
$S:0}
C.bVH.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hR()},
$S:0}
C.bXl.prototype={
$0(){var w=this
return w.a.SN(w.b,0,w.c,w.d)},
$S:0}
C.bXm.prototype={
$0(){var w=this
return w.a.SN(w.b,3,w.c,w.d)},
$S:0}
C.bXn.prototype={
$0(){var w=this
return w.a.SN(w.b,1,w.c,w.d)},
$S:0}
C.bXo.prototype={
$0(){var w=this
return w.a.bYq(w.b,w.c,w.d)},
$S:0}
C.bXp.prototype={
$0(){var w=this
return w.a.SN(w.b,4,w.c,w.d)},
$S:0}
C.bXq.prototype={
$0(){var w=this
return w.a.SN(w.b,2,w.c,w.d)},
$S:0}
C.bXr.prototype={
$0(){var w=this
return w.a.SN(w.b,5,w.c,w.d)},
$S:0}
C.bXs.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:777}
C.bXk.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=D.a8c[d],p=q.a.a_(0,new A.m(0,-q.b*1.2*124)),o=A.h2(r,B.cK,r,3,r,A.cX(r,r,r,r,r,r,r,r,r,D.fOZ,e),B.a8,B.cb,r,B.e8,B.cc)
o.nP(130)
w=o.b.a.c
w=p.aH(0,new A.m(0,w.gb5(w)/2+8))
v=o.b
u=v.c
v=v.a.c
t=A.bx(A.c1(w,v.gb5(v)+12,u+18),B.im)
u=this.a
v=t.eQ(B.dQ)
w=$.U()
s=A.M()
s.r=B.dI.gp(0)
u.aq(v,s)
s=A.M()
s.r=D.r4.gp(0)
u.aq(t,s)
w=new A.aK(w.r,B.ak,r,r,A.a([],x.v))
s=p.a
v=t.d-1
w.E(new A.b0(s-5,v))
w.E(new A.aq(s+1,p.b+1))
w.E(new A.aq(s+6,v))
w.E(new A.bA())
v=A.M()
v.r=D.r4.gp(0)
u.ae(w,v)
o.a6(u,new A.m(t.a+9,t.b+6))},
$S:778}
C.bW5.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.bW6.prototype={
$2(d,e){var w=this.a,v=B.n.aQ(w.apd(d),w.apd(e))
if(v!==0)return v
return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.fI6.prototype={
$1(d){return d!==this.a&&B.a.i(d).length!==0},
$S:3}
C.hlm.prototype={
$2(d,e){if(e!=null)J.bU(this.a.bZ(0,d,new C.hln()),e)},
$S:z+66}
C.hln.prototype={
$0(){return A.a([],x.J)},
$S:z+76}
C.hlo.prototype={
$1(d){return d!==this.a},
$S:3}
C.hlp.prototype={
$1(d){var w=d.a,v=this.a
return w!==v.a&&w!==this.b.a&&d.c===v.c},
$S:z+1}
C.hlq.prototype={
$1(d){return d!==this.a&&!B.d.aR(this.b,new C.hll(this.c,d))},
$S:3}
C.hll.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.hlr.prototype={
$1(d){return d!==this.a},
$S:3}
C.hls.prototype={
$1(d){return d!==this.a},
$S:3}
C.hlt.prototype={
$1(d){return d!==this.a&&!B.d.aR(this.b,new C.hlk(this.c,d))},
$S:3}
C.hlk.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.fWd.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return J.ab(w)>this.a.a},
$S:3}
C.hby.prototype={
$1(d){return d.Q},
$S:z+15}
C.hbz.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.fRT.prototype={
$1(d){return this.a>=d.c},
$S:z+17}
C.fZu.prototype={
$1(d){return d.c>this.a},
$S:z+17}
C.bQR.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.hlN.prototype={
$2(d,e){return B.n.aQ(C.hPG(d),C.hPG(e))},
$S:240}
C.hlO.prototype={
$1(d){return d!==this.a},
$S:3}
C.hca.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.bOY.prototype={
$0(){var w=this.a
w.ch=!0
w.bcM()},
$S:0}
C.bOT.prototype={
$0(){},
$S:0}
C.bOZ.prototype={
$1(d){return d.f<=0},
$S:z+26}
C.bOR.prototype={
$0(){},
$S:0}
C.bOS.prototype={
$0(){},
$S:0}
C.bOX.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([A.bS(0,A.b5(u,u,u,new C.bgl(t,u),B.az),0,0,0)],x.p)
if(t.dy.length!==0&&t.dx<t.fr){w=B.v.j(0.7)
v=A.o(14)
s.push(A.ao(u,A.q(u,A.c(t.dy,u,u,u,u,u,u,D.fWU,B.K,u,u),B.f,u,u,new A.p(w,u,u,v,u,u,B.m),u,u,u,u,B.bS,u,u,u),u,u,14,14,6,u))}return A.aA(B.c0,new A.am(B.a0,u,B.ac,B.t,s,u),B.y,!1,u,u,u,u,u,u,u,new C.bOU(t,e),u,u,u,u,u,u,u,new C.bOV(t,e),u,u,u,u,u,u,u,u,u,new C.bOW(t,e),u,u,u,u,!1,B.a4)},
$S:35}
C.bOU.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:19}
C.bOW.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:24}
C.bOV.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:19}
C.bOQ.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hR()},
$S:0}
C.cvu.prototype={
$0(){var w=this,v=w.a
v.ax=w.b
v.at=w.c.a+" is not a child of "+w.d+". Try someone else."},
$S:0}
C.cvv.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cvt(w))},
$S:0}
C.cvt.prototype={
$0(){return this.a.ax=-1},
$S:0}
C.cvw.prototype={
$0(){var w=this,v=w.a
v.gjc()[w.b]=w.c
v.at=w.d.a+" is a child of "+w.e+". The branch grows!"},
$S:0}
C.cvx.prototype={
$2(d,e){return d+e.c.length},
$S:z+29}
C.cvy.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.cvz.prototype={
$0(){},
$S:0}
C.cvA.prototype={
$0(){var w=this.a
w.z=w.Z3(++w.e)
w.Q=A.c4(w.gkZ()[w.e].c.length,-1,!1,x.S)
w.y=0
w.at=""},
$S:0}
C.cvq.prototype={
$0(){return A.a6(this.a,!1).hR()},
$S:0}
C.cvr.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=a3.b,h=a3.d,g=this.a,f=g.gjc().length,e=i/2,d=new C.cvs(i,f,h),a0=g.as,a1=A.a3(a0).k("bb<2>")
a0=A.B(new A.bb(a0,a1),a1.k("L.E"))
a0=A.bS(0,A.ca(new A.hy(a0),new C.cvl(g,new A.m(e,56),f,d),j),0,0,0)
a1=this.b
w=g.gjc().length!==0&&!B.d.q(g.gjc(),-1)
v=x.p
e=A.a([a0,A.ao(j,new C.RJ(a1.b,a1.a,76,w,j),j,j,e-50,j,4,j)],v)
for(a0=x.W,a1=x.dN,u=0;u<f;++u)e.push(new A.cS(d.$1(u).a-44,d.$1(u).b-48,j,j,j,j,new T.NI(new C.cvm(g,u),new C.cvn(g,u),new C.cvo(g,u),j,j,new A.b9("slot-"+u,a0),a1),j))
a1=g.at
if(a1.length!==0)e.push(A.ao(j,A.c(a1,j,j,j,j,j,j,A.l(j,j,B.a.q(a1,"not a child")?B.fs:B.bf,j,j,j,j,j,j,j,j,13,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),B.K,j,j),j,j,0,0,h*0.76-6,j))
if(g.gjc().length!==0&&!B.d.q(g.gjc(),-1)){a0=g.e+1>=g.gkZ().length?"See my result":"Next family"
g=A.at(C.uQ(a0,g.gqM(g),B.d0,B.jI,D.fQ),j,j,j)}else{a1=A.a([],v)
w=x.gc
v=x.gW
t=x.X
u=0
for(;;){s=g.z
if(!(u<(s===$?g.z=g.Z3(0):s).length))break
if(!B.d.q(g.gjc(),u)){r=""+u
q=g.e
p=g.ax===u?1:0
s=g.z
if(s===$){s=g.z=g.Z3(0)
o=s}else o=s
n=s[u]
n=A.dY(B.z,new C.RJ(n.b,o[u].a,62,!0,j),1.15,j,j)
s=g.z
if(s===$){s=g.z=g.Z3(0)
o=s}else o=s
m=s[u]
l=o[u]
k=l.a
a1.push(new A.rA(new A.bq(0,p,t),new C.cvp(),new T.F3(u,j,new C.RJ(l.b,k,62,!1,j),new A.kO(0.25,new C.RJ(m.b,k,62,!1,j),j),new A.kf(n,B.ai,!1,0,B.L,j,j,j,j,!0,B.f,B.a3,j,j),B.J,T.hTS(),!0,!0,j,j,j,j,j,j,!1,B.j6,j,new A.b9("chip-"+r,a0),w),B.b0,B.j5,j,new A.b9("t"+r+"-"+q,a0),v))}++u}g=A.bV(B.fN,a1,B.bp,j,6,8)}e.push(A.ao(0,g,j,j,0,0,j,j))
return new A.am(B.a0,j,B.ac,B.t,e,j)},
$S:65}
C.cvs.prototype={
$1(d){return new A.m(this.a*(d+0.5)/this.b,this.c*0.62)},
$S:764}
C.cvl.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.a([],x.g)
for(w=q.c,v=q.d,u=0;u<w;++u)o.push(v.$1(u))
v=A.a([],x.n)
for(t=q.a,s=t.as,u=0;u<w;++u){r=s.h(0,u)
if(r==null)r=p
else{r=r.x
r===$&&A.d()}v.push(r==null?0:r)}w=t.gjc().length!==0&&!B.d.q(t.gjc(),-1)
return A.b5(p,p,p,new C.bfP(q.b,o,v,w,p),B.az)},
$S:52}
C.cvn.prototype={
$1(d){return this.a.gjc()[this.b]===-1},
$S:z+30}
C.cvo.prototype={
$1(d){return this.a.cY6(this.b,d.a)},
$S:z+31}
C.cvm.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=this.b,s=u.gjc()[t]!==-1,r=A.o(18),q=e.length!==0?B.d0.j(0.3):B.L
if(s)w=v
else w=A.K(e.length!==0?B.d0:B.jY,B.r,2)
u=s?A.l7(new C.cvk(),A.at(new C.RJ(u.gaIs()[u.gjc()[t]].b,u.gaIs()[u.gjc()[t]].a,62,!1,v),v,v,v),B.n4,B.j5,v,v,new A.bq(0.3,1,x.X),x.i):D.bgX
return A.cY(v,u,v,v,B.b0,new A.p(q,v,w,r,v,v,B.m),B.a3,v,100,v,v,v,v,v,88)},
$S:2045}
C.cvk.prototype={
$3(d,e,f){return A.dY(B.z,f,e,null,null)},
$S:111}
C.cvp.prototype={
$3(d,e,f){return A.dR(f,new A.m(Math.sin(e*24)*8*(1-e),0))},
$S:111}
C.cVT.prototype={
$1(d){return d>=1},
$S:125}
C.cKs.prototype={
$1(d){var w=this.a
if(w.c==null||w.as)return
if(w.f<w.gkZ()[w.e].d.length)w.l(new C.cKr(w))},
$S:10}
C.cKr.prototype={
$0(){return this.a.f++},
$S:0}
C.cKA.prototype={
$0(){var w,v=this.a
v.as=!0
w=this.b
v.ay=w
v.r+=w;++v.w},
$S:0}
C.cKB.prototype={
$0(){var w=this.a,v=this.b
w.z.K(0,v)
w.Q=v},
$S:0}
C.cKC.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cKz(w))},
$S:0}
C.cKz.prototype={
$0(){return this.a.Q=-1},
$S:0}
C.cKD.prototype={
$0(){return this.a.f++},
$S:0}
C.cKE.prototype={
$0(){var w=this.a
w.at=!0
w.x=this.b},
$S:0}
C.cKF.prototype={
$0(){},
$S:0}
C.cKG.prototype={
$0(){var w=this.a;++w.e
w.f=1
w.z.a7(0)
w.as=!1
w.ay=0},
$S:0}
C.cKu.prototype={
$0(){return A.a6(this.a,!1).hR()},
$S:0}
C.cKv.prototype={
$3(d,e,f){var w=null
return A.l7(new C.cKt(this.a,e),w,B.b0,B.hC,w,w,new A.bq(w,this.b,x.X),x.i)},
$S:2046}
C.cKt.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=B.d0.j(u.as?0.6:0.15)
t=A.a([new A.ac(0,B.G,t,B.J,u.as?40:18)],x.V)
w=this.b
return A.q(v,A.ie(new A.C9(new A.ve(B.v.j(e),B.Nj,v,B.a_e),H.c0C(A.b5(v,v,v,new C.aDX(u.gkZ()[u.e].c,u.as,v),B.az),new A.F8(w,w,B.Y4)),v),B.ap),B.f,v,v,new A.p(v,v,v,v,t,v,B.a6),v,190,v,v,v,v,v,190)},
$S:2047}
C.cKw.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,14*(1-e))),e)},
$S:95}
C.cKx.prototype={
$3(d,e,f){return A.dR(f,new A.m(Math.sin(e*22)*8*(1-e),0))},
$S:111}
C.cKy.prototype={
$0(){return this.a.bug(this.b)},
$S:0}
C.fjH.prototype={
$1(d){var w=d.a/1e6,v=this.a,u=Math.min(0.05,w-v.apM$)
v.apM$=w
v.qA$.sp(0,w)
v.atG(u)},
$S:7}
C.fu5.prototype={
$1(d){var w=this.a,v=w.c.length,u=Math.min(v,w.d+2)
w.d=u
if(u>=v)d.a3(0)
w.a.$0()},
$S:10}
C.bWR.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bWQ())},
$S:0}
C.bWQ.prototype={
$0(){},
$S:0}
C.bWO.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.bWM.prototype={
$0(){},
$S:0}
C.bWN.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
if(p.c==null){w=1
break}s=p.x
r=p.gOd()
w=s+1>=r.length?3:5
break
case 3:q=C.bKu(p.gasx(0),0,r.length)
p.l(new C.bWJ(p,q))
o=p
w=6
return A.b(C.Cj(p.a.d,q),$async$$0)
case 6:o.z=e
s=p.a
o=p
w=7
return A.b(C.Ck(s.d,s.c.a,"school",p.gasx(0)*10),$async$$0)
case 7:o.at=e
if(p.c!=null)p.l(new C.bWK())
w=4
break
case 5:p.l(new C.bWL(p))
p.gqT().XC(r[p.x].a)
case 4:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.bWJ.prototype={
$0(){var w=this.a
w.as=!0
w.y=this.b},
$S:0}
C.bWK.prototype={
$0(){},
$S:0}
C.bWL.prototype={
$0(){return this.a.x++},
$S:0}
C.bWP.prototype={
$0(){return this.a.MB(this.b)},
$S:0}
C.bWI.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hR()},
$S:0}
C.fjI.prototype={
$0(){var w,v=this,u=v.a,t=46+Math.sin(u*3.1)*8,s=-90+Math.sin(u*4.3)*10,r=new A.m(t,s),q=v.b,p=v.d,o=p?C.hU5(u,1):0,n=v.e,m=n?0.9:0.3
if(n)n=Math.sin(u*9)*2
else n=p?Math.sin(u*4):0
w=p?r:D.Fq
C.TG(q,D.eHs,0,0.2,-0.6,-0.2,null,w,D.eGb,v.c,o,n,1.2,m,0,u,-0.3)
if(p){u=v.f.a_(0,new A.m(Math.sin(u*3)*14,Math.sin(u*2)*6))
$.U()
p=A.M()
p.r=D.Hw.gp(0)
p.c=3
p.d=B.bH
q.ag(new A.m(372+1.2*t,470+1.2*s),u,p)}},
$S:0}
C.fjJ.prototype={
$0(){var w=this.b,v=this.c,u=v?0.3:0
v=v?Math.max(0,Math.sin(w*1.7))*2:0
return C.TG(this.a,D.eGy,0,u,0.7,-0.5,null,null,D.KU,5,0,v,1.05,0.3,0,w,0.3)},
$S:0}
C.fjK.prototype={
$0(){var w=this.b,v=this.c?Math.max(0,Math.sin(w*1.9+1))*2.4:0
return C.TG(this.a,D.eIf,0,0,0.8,-0.5,null,null,D.KU,2,0,v,1.2,0.3,0,w,0.35)},
$S:0}
C.fjL.prototype={
$0(){var w=this,v=w.a.b.Q&&!w.d?0.5:0.1
return C.TG(w.b,D.eHm,0,v,-0.8,-0.5,null,null,D.KU,4,0,0,1.2,0.25,0,w.c,-0.35)},
$S:0}
C.fjM.prototype={
$0(){var w,v,u,t,s,r=this,q=r.a,p=q.b,o=p.Q&&!r.b&&p.w.length<=p.x
p=r.c
w=r.d
v=r.e
u=v?0.9:0.3
t=o?0.5:0
s=v?Math.sin(w*9)*2.4:0
if(o)v=new A.m(34,-122+Math.sin(w*5)*5)
else v=v?D.eHq:D.Fq
C.TG(p,D.eGR,0,t,0,-0.6,null,v,D.KU,3,0,s,1.3,u,0,w,0)
q=q.chi(new A.m(222,455),9)
$.U()
w=A.M()
w.r=B.d0.gp(0)
p.ae(q,w)},
$S:0}
C.fjN.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:777}
C.bWu.prototype={
$2(d,e){return d+e},
$S:63}
C.bWF.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bWG.prototype={
$0(){return this.a.y=-1},
$S:0}
C.bWH.prototype={
$0(){var w,v,u=this,t=u.a,s=u.c
t.gjc()[u.b]=s
t.gjc()[u.d]=t.y
w=t.as
v=t.qA$
w.n(0,s,v.a+0.5)
w.n(0,t.y,v.a+0.5)
t.y=-1},
$S:0}
C.bWB.prototype={
$1(d){return d},
$S:100}
C.bWA.prototype={
$0(){var w,v,u=this.a
u.at=!0
w=this.b
u.ax=w
u.y=-1
v=u.qA$
if(w){++u.r
u.CW=v.a+3}else u.cx=v.a+1.6},
$S:0}
C.bWC.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.bWD.prototype={
$0(){},
$S:0}
C.bWE.prototype={
$0(){var w,v,u,t,s=this.a
s.z=s.GP(++s.f)
w=A.a([],x.n)
v=0
for(;;){u=s.z
if(!(v<u.length))break
t=B.d.c6(u,v)
u=s.z
w.push(450*(t+0.5)/u.length);++v}s.Q=w
s.y=-1
s.at=!1
s.as.a7(0)},
$S:0}
C.bWw.prototype={
$0(){return A.a6(this.a,!1).hR()},
$S:0}
C.bWx.prototype={
$2(d,e){var w=this.a
w=w.gkZ()[w.f].e
return B.n.aQ(w[d],w[e])},
$S:63}
C.bWy.prototype={
$2(d,e){var w=null,v=C.htS(new A.aw(A.aR(1/0,e.a,e.b),A.aR(1/0,e.c,e.d))),u=this.a
return A.aA(B.c0,new A.dU(A.b5(w,w,w,new C.bn5(u,u.qA$),B.az),w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bWv(u,v),w,w,w,w,!1,B.a4)},
$S:35}
C.bWv.prototype={
$1(d){var w,v,u,t=d.b,s=this.b,r=s.c,q=(t.b-s.b)/r
if(q>380&&q<760){w=this.a
v=w.gjc().length
u=B.n.D(B.h.bb((t.a-s.a)/r/450*v),0,v-1)
w.d8b(w.gjc()[u])}},
$S:24}
C.bWz.prototype={
$1(d){var w=this.a
return w.gkZ()[w.f].d[d]},
$S:76}
C.dz9.prototype={
$2(d,e){return 0},
$S:63}
C.bWg.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bWf())},
$S:0}
C.bWf.prototype={
$0(){},
$S:0}
C.bWe.prototype={
$0(){},
$S:0}
C.bW8.prototype={
$0(){},
$S:0}
C.bW9.prototype={
$0(){},
$S:0}
C.bWd.prototype={
$0(){var w=this.a
w.ax=this.c
w.r=D.C6},
$S:0}
C.bWc.prototype={
$1(d){var w=null,v=this.a.gqT(),u=A.c(d,w,w,w,w,w,w,D.aZy,w,w,w),t=v.gbqz(0)
return A.aA(B.c0,A.w(A.a([u,B.bs,A.c(t+(v.d<v.c.length?"\u258d":""),w,w,w,w,w,w,D.aZM,w,w,w)],x.p),B.B,w,B.e,B.i,0,B.p),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v.gbwD(v),w,w,w,w,w,w,!1,B.a4)},
$S:126}
C.bWa.prototype={
$0(){return this.a.MB(this.b)},
$S:0}
C.bWb.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hR()},
$S:0}
C.bW7.prototype={
$0(){return A.a6(this.a,!1).hR()},
$S:0}
C.e9T.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e9U.prototype={
$1(d){return this.a},
$S:43}
C.e9V.prototype={
$0(){var w=this.a
return w.d=w.gUv().biR(this.b)},
$S:0}
C.e9R.prototype={
$1(d){return new C.V5(this.a,null)},
$S:z+32}
C.e9S.prototype={
$1(d){return d.a===this.a.a},
$S:z+33}
C.e9Q.prototype={
$1(d){var w=null,v=this.a.b
v=A.c('"'+(v.length===0?"Untitled":v)+'" will be removed for everyone in the family.',w,w,w,w,w,w,B.hK,w,w,w)
return A.en(A.a([A.bG(!1,E.b0a,w,w,!0,w,w,w,new C.e9O(d),w,w),A.bG(!1,D.hhP,w,w,!0,w,w,w,new C.e9P(d),w,w)],x.p),w,w,D.fQ,v,w,w,w,w,D.h3Y,w)},
$S:18}
C.e9O.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.e9P.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.e9N.prototype={
$0(){var w=null,v=this.a.c.M(x.q).f,u=this.b
return v.T(A.b3(w,w,w,w,w,B.t,w,A.c(u==null?"Not ready yet.":u,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
$S:0}
C.e9W.prototype={
$1(d){var w=this.a.f,v=w.h(0,d)
return(v==null?0:v)>0?"Best "+A.v(w.h(0,d)):"NEW"},
$S:13}
C.e9X.prototype={
$0(){var w=this.a,v=this.b,u=C.bIb(v,10,w.r,!1)
return w.v8(C.hDb(w.a.d,"kahoot",u,w.gbae(),v.b,"Family Kahoot",v.a))},
$S:0}
C.e9Y.prototype={
$0(){var w=this.a
return w.v8(new C.anY(this.b,w.a.d,w.r,null))},
$S:0}
C.e9Z.prototype={
$0(){var w=this.a
return w.v8(new C.am5(this.b,w.a.d,w.r,null))},
$S:0}
C.ea1.prototype={
$0(){var w=this.a
return w.v8(new C.ax6(this.b,w.a.d,w.r,null))},
$S:0}
C.ea2.prototype={
$0(){var w=this.a
return w.v8(new C.aB4(this.b,w.a.d,w.r,null))},
$S:0}
C.ea3.prototype={
$0(){var w=this.a
return w.v8(new C.ao0(this.b,w.a.d,w.r,null))},
$S:0}
C.ea4.prototype={
$0(){var w=this.a
return w.v8(new C.ao4(this.b,w.a.d,w.r,null))},
$S:0}
C.ea5.prototype={
$0(){var w=this.a
return w.v8(new C.ao6(this.b,w.a.d,w.r,null))},
$S:0}
C.ea6.prototype={
$0(){var w,v=this.a,u=this.b,t=B.a.i(u.b)
if(t.length===0)t="Family game"
w=u.d8H()
return v.v8(C.hDb(v.a.d,"creator_"+u.a,w,v.gbae(),"A game by the family",t,this.c.a))},
$S:0}
C.ea7.prototype={
$0(){return this.a.Qi(this.b)},
$S:0}
C.ea8.prototype={
$0(){return this.a.Zw(0,this.b)},
$S:0}
C.ea_.prototype={
$0(){return this.a.Qi(null)},
$S:0}
C.ea0.prototype={
$0(){return this.a.M(x.q).f.T(D.fHQ)},
$S:0}
C.bWs.prototype={
$0(){var w=this.a
w.d=D.b4G
w.z=3},
$S:0}
C.bWt.prototype={
$1(d){var w=this.a
if(w.z<=1){d.a3(0)
w.aT1()}else w.l(new C.bWr(w))},
$S:10}
C.bWr.prototype={
$0(){return this.a.z--},
$S:0}
C.bWi.prototype={
$0(){var w=this.a
w.d=D.afp
w.y=-1
w.as=w.a.w[w.e].r},
$S:0}
C.bWj.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bWh(w))
if(w.as<=0){d.a3(0)
w.baa(-1)}},
$S:10}
C.bWh.prototype={
$0(){var w=this.a
return w.as=Math.max(0,w.as-0.1)},
$S:0}
C.bWo.prototype={
$0(){var w=this.b
w.y=this.c
w.Q=this.a.a
w.d=D.YM},
$S:0}
C.bWp.prototype={
$0(){return this.a.e++},
$S:0}
C.bWl.prototype={
$0(){var w=this.a
w.d=D.b4H
w.ay=this.b},
$S:0}
C.bWm.prototype={
$0(){var w=this.a
w.ch=this.b
w.CW=this.c},
$S:0}
C.bWq.prototype={
$2(d,e){return B.n.aQ(e.b,d.b)},
$S:2048}
C.bWn.prototype={
$0(){return this.a.MB(this.b)},
$S:0}
C.bWk.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hR()},
$S:0}
C.bVT.prototype={
$0(){var w,v,u,t=this.a,s=t.a,r=$.ay()
s=A.a([new A.au(new A.bd(s,B.bb,B.aP),r)],x.cF)
for(t=t.b,w=t.length,v=0;v<t.length;t.length===w||(0,A.I)(t),++v){u=t[v]
s.push(new A.au(new A.bd(u,B.bb,B.aP),r))}return s},
$S:2049}
C.bVU.prototype={
$0(){return this.a.gEe().c.push(C.hnt(null,0,20,""))},
$S:0}
C.bW3.prototype={
$1(d){var w=null
return A.bB(w,new A.b6(4,A.o(12),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,B.dA,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.FX,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
$S:288}
C.bW2.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.gEe().c,m=this.b,l=n[m],k=o.ckC(l),j=B.c.j(0.06),i=A.o(18),h=A.K(B.aS,B.r,1),g=x.p,f=A.a([A.c("Question "+(m+1),p,p,p,p,p,p,D.Mf,p,p,p),B.aW],g)
if(n.length>1)f.push(A.aI(p,p,p,p,B.auE,p,p,p,new C.bVY(o,m),p,p,p,p,p,p))
n=J.a0(k)
m=this.c
f=A.a([A.A(f,B.l,p,B.e,B.i,0,p,p),A.aP(p,B.M,!1,p,!0,B.t,p,A.aQ(),n.h(k,0),p,p,p,p,p,2,m.$1("The question"),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bVZ(l),p,p,p,!1,p,p,!1,p,!0,p,B.ad,p,p,p,p,p,p,p,p,p,p,p,B.dr,!0,B.a8,p,B.an,p,p,p,p),B.N],g)
for(w=x.fo,v=0;v<4;v=s){u=D.aGP[v]
t=D.aGv[v]
s=v+1
f.push(new A.C(B.ey,new A.c_(B.aJ,B.e,B.i,B.l,p,B.p,p,0,A.a([A.c(u,p,p,p,p,p,p,new A.H(!0,t,p,p,p,p,22,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa,new A.bu(1,B.b9,A.aP(p,B.M,!1,p,!0,B.t,p,A.aQ(),n.h(k,s),p,p,p,p,p,2,m.$1("Answer "+s),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bW_(l,v),p,p,p,!1,p,p,!1,p,!0,p,B.ad,p,p,p,p,p,p,p,p,p,p,p,B.dr,!0,B.a8,p,B.an,p,p,p,p),p),new Ax.Qk(v,l.c,new C.bW0(o,l),p,!1,D.m_,p,p,p,p,p,!1,!1,p,K.b5r,p,p,p,p,p,w)],g),p),p))}f.push(D.h9L)
f.push(B.aj)
n=A.a([D.h31,B.aa],g)
for(r=0;r<3;++r){q=D.clb[r]
n.push(new A.C(B.eW,A.iC(p,p,p,p,A.c(""+q+"s",p,p,p,p,p,p,p,p,p,p),p,new C.bW1(o,l,q),l.d===q,p,p,p,p),p))}f.push(A.A(n,B.l,p,B.e,B.i,0,p,p))
return A.q(p,A.w(f,B.B,p,B.e,B.i,0,B.p),B.f,p,p,new A.p(j,p,h,i,p,p,B.m),p,p,p,B.kO,B.bg,p,p,p)},
$S:160}
C.bVY.prototype={
$0(){var w=this.a
return w.l(new C.bVX(w,this.b))},
$S:0}
C.bVX.prototype={
$0(){return B.d.cO(this.a.gEe().c,this.b)},
$S:0}
C.bVZ.prototype={
$1(d){return this.a.a=d},
$S:2}
C.bW_.prototype={
$1(d){this.a.b[this.b]=d
return d},
$S:2}
C.bW0.prototype={
$1(d){return this.a.l(new C.bVW(this.b,d))},
$S:159}
C.bVW.prototype={
$0(){var w=this.b
if(w==null)w=0
return this.a.c=w},
$S:0}
C.bW1.prototype={
$1(d){return this.a.l(new C.bVV(this.b,this.c))},
$S:8}
C.bVV.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eby.prototype={
$0(){var w=this.a
w.xg()
w.a.bz()
w.a.qN()},
$S:0}
C.ebx.prototype={
$0(){var w=this.a
w.xg()
w.a.bz()
w.a.qN()},
$S:0}
C.ebA.prototype={
$0(){var w=this,v=w.b
if(J.cM(v)||J.ch(w.a.d))w.a.d=v
w.a.e=!1},
$S:0}
C.ebB.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ebC.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ebw.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.ebz.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.ebE.prototype={
$0(){this.a.QE()
return null},
$S:0}
C.ebD.prototype={
$0(){return this.a.G8(this.b)},
$S:0}
C.eaZ.prototype={
$1(d){var w=null,v=this.a,u=A.c(v?"Make private?":"Make public?",w,w,w,w,w,w,w,w,w,w),t=A.c(v?"Private trees are only visible to the owner and invited collaborators.":"Public trees appear in Family Trees for every NGMY user (view only for others).",w,w,w,w,w,w,w,w,w,w),s=A.bG(!1,B.dy,w,w,!0,w,w,w,new C.eaX(d),w,w),r=A.bp(B.bW,w,w,w,w,w,w,w,w,w,w,w)
return A.en(A.a([s,A.bI(A.c(v?"Make private":"Make public",w,w,w,w,w,w,w,w,w,w),w,new C.eaY(d),r)],x.p),w,w,w,t,w,w,w,w,u,w)},
$S:18}
C.eaX.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.eaY.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.eb_.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.cUH(this.b)},
$S:0}
C.eaU.prototype={
$1(d){var w=this,v=w.a
if(v.c!=null)v.aYL(w.b,w.c,w.d)},
$S:7}
C.eal.prototype={
$1(d){return d.a===this.a.a.w.a},
$S:z+3}
C.eam.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eaD.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
r=A
q=J
w=2
return A.b(C.HZ(t.a.c),$async$$0)
case 2:s=r.nW(q.dM(e,new C.eaB(t)))
if(s!=null&&t.c!=null)t.l(new C.eaC(t,s))
t.a.bz()
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eaB.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.eaC.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eaE.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.eaF.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eaT.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=this.b
v.d=u.cVu(C.hUf(w),w)},
$S:0}
C.eaA.prototype={
$1(d){var w,v=this.a,u=v.d
u===$&&A.d()
w=v.a.c
return new C.Xr(u,w,C.aTN(u,w),new C.eaz(v),null)},
$S:z+37}
C.eaz.prototype={
$1(d){return this.bs1(d)},
bs1(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
if(s.c==null){w=1
break}s.l(new C.eay(s,d))
w=3
return A.b(s.v4(),$async$$1)
case 3:case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:769}
C.eay.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.biR(this.b)},
$S:0}
C.eaQ.prototype={
$1(d){return d.as},
$S:z+1}
C.eaR.prototype={
$1(d){var w=this
return new A.ec(new C.eaP(w.a,w.b,w.c,w.d,w.e),null)},
$S:20}
C.eaP.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c.a,i=j?B.ep:B.c,h=A.o(26),g=A.K(B.bW.j(0.5),B.r,1.5),f=A.q(k,D.c_q,B.f,k,k,new A.p(B.bW.j(0.18),k,k,k,k,k,B.a6),k,42,k,k,k,k,k,42),e=A.c("Tree display settings",k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,18,k,k,B.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),d=l.b,a0=d.d
a0===$&&A.d()
w=x.p
a0=A.E(A.w(A.a([e,A.c(a0.b,k,1,B.a2,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,12.5,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],w),B.B,k,B.e,B.i,0,B.p),1)
f=A.A(A.a([f,B.bd,a0,A.aI(k,k,k,k,A.V(B.cE,j?B.bu:B.bl,k,k,k,k),k,k,k,new C.eaJ(a1),k,k,k,k,k,k)],w),B.l,k,B.e,B.i,0,k,k)
e=A.c("CHILDREN SHOWN UNDER EACH PARENT",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.u,k,k,!0,k,1,k,k,k,k,k,k),k,k,k)
a0=A.a([],w)
for(v=l.d,u=v.length,t=l.a,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){r=v[s]
q=t.a===r?B.bW:B.bW.j(0.1)
p=new A.aO(20,20)
o=t.a===r
n=new A.ax(B.bW,o?2:1,B.r,-1)
m=r===0?"Show all":""+r
o=o?B.c:B.bW
a0.push(A.aA(k,A.cY(k,A.c(m,k,k,k,k,k,k,new A.H(!0,o,k,k,k,k,14,B.u,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k,k,B.b0,new A.p(q,k,new A.bE(n,n,n,n),new A.bc(p,p,p,p),k,k,B.m),B.hh,k,k,k,k,B.Dr,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.eaK(t,a2,r),k,k,k,k,k,k,!1,B.a4))}a0=A.bV(B.bE,a0,B.bp,k,8,8)
v=t.a
v=v===0?"Every child shows in the tree.":"Only "+v+' children show under a parent. The rest wait in a "+ more" dropdown.'
f=A.a([D.cbV,new A.C(D.bKg,f,k),new A.C(D.bK7,e,k),new A.C(B.rp,a0,k),new A.C(X.apK,A.c(v,k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,12.5,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),k)],w)
e=l.e
if(e>0){a0=A.V(Am.asw,j?B.bu:B.bl,k,k,k,20)
v=e===1?"person":"people"
f.push(new A.C(D.bK9,A.A(A.a([a0,B.ar,A.E(A.c(""+e+" hidden "+v,k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,k,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1),A.azO(k,B.bW,k,k,!1,B.y,k,k,k,k,k,k,new C.eaL(d,a2),k,k,k,k,k,k,k,k,d.f)],w),B.l,k,B.e,B.i,0,k,k),k))}f.push(B.aA)
j=A.o(20)
e=A.a([new A.ac(0,B.G,B.aB.j(0.35),B.hI,12)],x.V)
f.push(A.aA(k,A.q(k,A.A(A.a([D.h3n,B.bd,D.bOw,D.c06],w),B.l,k,B.e,B.i,0,k,k),B.f,k,k,new A.p(k,k,k,j,e,D.cfH,B.m),k,k,k,B.ih,B.bD,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.eaM(t,a1),k,k,k,k,k,k,!1,B.a4))
f.push(new A.C(B.xi,A.A(A.a([A.E(A.dW(B.dy,new C.eaN(a1),k),1),B.ar,A.E(A.bI(N.b0C,k,new C.eaO(t,a1),A.bp(B.bW,k,k,k,k,k,B.cq,k,k,k,k,k)),1)],w),B.l,k,B.e,B.i,0,k,k),k))
return A.bl(!0,A.q(k,A.cb(A.w(f,B.B,k,B.e,B.P,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.ap,k,k,new A.p(i,k,g,h,k,k,B.m),k,k,k,B.zz,k,k,k,k),!0,!1,B.ag,!0,!0)},
$S:87}
C.eaJ.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.eaK.prototype={
$0(){return this.b.$1(new C.eaI(this.a,this.c))},
$S:0}
C.eaI.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eaL.prototype={
$1(d){var w=this.a
w.l(new C.eaG(w,d))
this.b.$1(new C.eaH())},
$S:8}
C.eaG.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.eaH.prototype={
$0(){},
$S:0}
C.eaM.prototype={
$0(){var w=this.a.a
A.a6(this.b,!1).N(new A.aKd(!0,w))
return null},
$S:0}
C.eaN.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.eaO.prototype={
$0(){var w=this.a.a
A.a6(this.b,!1).N(new A.aKd(!1,w))
return null},
$S:0}
C.eaS.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cVi(this.b.b)
w.r.a7(0)},
$S:0}
C.ea9.prototype={
$1(d){var w,v,u,t=this.a,s=t.d
s===$&&A.d()
s=C.akQ(s)
w=t.d
t=t.a
v=t.c
u=t.d
return C.hMA(t.e,this.b,null,t.f,t.r,null,s,"Add Member",w,u,v)},
$S:z+18}
C.eaa.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.B(u.f,x.P)
w.push(this.b)
v.d=u.aIY(w)},
$S:0}
C.eb1.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return new C.ag0(this.b,w,this.c,null)},
$S:z+39}
C.eaW.prototype={
$1(d){var w=null,v=this.a.a,u=v?B.ep:B.c,t=A.o(20),s=A.V(B.kU,B.aZ,w,w,w,36),r=A.c("Almost there",w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.K,w,w),q=this.b,p=q?"To remove a shared family tree from this phone, first create your own family tree in NGMY.":"To remove a shared family tree, you also need an active Family Tree photo pass.",o=x.p
p=A.a([A.c(p,w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,14,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o)
if(this.c&&!q)B.d.u(p,A.a([B.af,A.c("Photo access lets you upload member photos on trees you create. You can get it from any member profile when adding a photo.",w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,12,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o))
v=A.w(p,B.l,w,B.e,B.P,0,B.p)
return A.en(A.a([A.bI(D.hlH,w,new C.eaV(d),A.bp(B.aZ,w,w,w,w,w,w,w,w,w,w,w))],o),B.ba,w,u,v,w,s,w,new A.ba(t,B.a1),r,w)},
$S:18}
C.eaV.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.eab.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.eac.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.ead.prototype={
$1(d){return d.a},
$S:z+8}
C.eae.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=l.d
k===$&&A.d()
w=A.a([],x.u)
for(v=m.b,u=v.length,t=m.c.a,s=m.d,r=0;r<v.length;v.length===u||(0,A.I)(v),++r){q=v[r]
p=q.a
if(p!==t){o=q.d
if(o===t)o=s
n=q.e
if(n===t)n=null
w.push(new C.ig(p,q.b,q.c,o,n,q.f,q.r,q.w,q.x,q.y,q.z,q.Q,q.as,q.at))}}l.d=k.aIY(w)},
$S:0}
C.eai.prototype={
$1(d){var w,v,u,t,s=this.a,r=this.b,q=s.d
q===$&&A.d()
q=C.akQ(q)
w=A.T(q).k("X<1>")
q=A.B(new A.X(q,new C.eag(r),w),w.k("L.E"))
w=s.d
v=s.a
u=v.c
t=v.d
return C.hMA(v.e,null,r,v.f,v.r,new C.eah(s,r),q,"Member Profile",w,t,u)},
$S:z+18}
C.eah.prototype={
$0(){return this.a.adl(this.b)},
$S:0}
C.eag.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
C.eaj.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.f
v=A.T(w).k("O<1,ig>")
w=A.B(new A.O(w,new C.eaf(this.b),v),v.k("aj.E"))
u.d=t.aIY(w)},
$S:0}
C.eaf.prototype={
$1(d){var w=this.a
return d.a===w.a?w:d},
$S:z+41}
C.eb0.prototype={
$0(){var w=this.a
return w.d=w.e.pop()},
$S:0}
C.eav.prototype={
$1(d){return d.length!==0},
$S:3}
C.eaw.prototype={
$1(d){var w=this
return new A.ec(new C.eau(w.a,w.b,w.c,w.d),null)},
$S:20}
C.eau.prototype={
$2(d,e){var w=this,v=null,u=w.b,t=u.a,s=t?B.ep:B.c,r=A.c("Collaborators",v,v,v,v,v,v,A.l(v,v,t?B.aT:B.ay,v,v,v,v,v,v,v,v,v,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q=x.p,p=A.a([A.c("Invited users can edit this tree and add members. QR/file recipients stay view-only.",v,v,v,v,v,v,A.l(v,v,t?B.bu:B.bl,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),B.af],q),o=w.c
if(o.length===0)p.push(A.c("No collaborators yet.",v,v,v,v,v,v,A.l(v,v,t?B.bu:B.bl,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
else B.d.u(p,new A.O(o,new C.eaq(u,e,o),A.T(o).k("O<1,x>")))
p.push(B.N)
u=w.d
p.push(A.aP(v,B.M,!1,v,!0,B.t,v,A.aQ(),u,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.o(12),B.dz),v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"friend@email.com",v,v,v,v,v,v,v,v,"Invite by email",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),B.y,!0,v,!0,v,!1,v,B.am,v,v,v,v,v,B.mW,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,B.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,B.a8,v,B.an,v,v,v,v))
p=A.w(p,B.al,v,B.e,B.P,0,B.p)
t=w.a
return A.en(A.a([A.bG(!1,B.dy,v,v,!0,v,v,v,new C.ear(d),v,v),A.bI(B.Mr,v,new C.eas(t,u,o,e),A.bp(B.bW,v,v,v,v,v,v,v,v,v,v,v)),A.bI(D.h81,v,new C.eat(t,u,o,d),A.bp(B.aZ,v,v,v,v,v,v,v,v,v,v,v))],q),v,v,s,new A.a4(360,v,p,v),v,v,v,v,r,v)},
$S:230}
C.eaq.prototype={
$1(d){var w=null
return A.dQ(!1,B.ag,w,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,!1,w,w,w,w,w,w,w,A.c(d,w,w,w,w,w,w,A.l(w,w,this.a.a?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.O,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,A.aI(w,w,w,w,D.c8H,w,w,w,new C.eap(this.b,this.c,d),w,w,w,w,w,w),w)},
$S:2050}
C.eap.prototype={
$0(){return this.a.$1(new C.ean(this.b,this.c))},
$S:0}
C.ean.prototype={
$0(){return B.d.U(this.a,this.b)},
$S:0}
C.ear.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.eas.prototype={
$0(){var w=this,v=w.b,u=B.a.i(v.a.a.toLowerCase())
if(u.length!==0&&!B.d.q(w.c,u)&&u!==B.a.i(w.a.a.c.toLowerCase())){w.d.$1(new C.eao(w.c,u))
v.bM(0,B.ck)}},
$S:0}
C.eao.prototype={
$0(){return this.a.push(this.b)},
$S:0}
C.eat.prototype={
$0(){var w=this,v=B.a.i(w.b.a.a.toLowerCase())
if(v.length!==0&&!B.d.q(w.c,v)&&v!==B.a.i(w.a.a.c.toLowerCase()))w.c.push(v)
A.a6(w.d,!1).N(!0)},
$S:0}
C.eax.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cVZ(this.b,D.vt,C.HX(v,w.a.c))},
$S:0}
C.eb8.prototype={
$1(d){return d.as},
$S:z+1}
C.eb9.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.j8(this.b,w)},
$S:0}
C.eba.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
v=C.iMK(v)
return w.Yh(v==null?null:v.a)},
$S:0}
C.ebb.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.d
k===$&&A.d()
w=l.r
v=C.imt(k,w,l.f)
u=v.d+32
t=v.e+32
k=v.a
if(k.gco(k)){k=A.aR(1/0,e.a,e.b)
s=A.aR(1/0,e.c,e.d)
l.cCC(new A.aw(u,t),v.gbpA(),new A.aw(k,s))}k=A.o(22)
s=this.b.a
r=s?D.dai:D.d87
q=A.K(s?B.dA:D.boX,B.r,1)
p=A.o(22)
o=A.bS(0,A.b5(m,m,m,new C.bj8(s,m),B.az),0,0,0)
n=Math.max(e.b,e.d)
return A.q(m,A.bv(p,new A.am(B.a0,m,B.ac,B.t,A.a([o,A.bS(0,A.u9(new A.Q(n,n,n,n),new A.a4(u,t,new C.bk5(l.d,v,l.f,w,new C.eb4(l),l.gclO(),m),m),!1,3,0.2,!0,!0,l.w),0,0,0),A.ao(10,new C.bCc(s,new C.eb5(l,e),new C.eb6(l,e),new C.eb7(l,e,u,t,v),m),m,m,m,10,m,m)],x.p),m),B.ap),B.f,m,m,new A.p(m,m,q,k,m,new A.a7(B.aY,B.b2,B.w,r,m,m),B.m),m,m,m,S.aoI,m,m,m,m)},
$S:173}
C.eb4.prototype={
$1(d){var w=this.a
w.l(new C.eb2(w,d))},
$S:2}
C.eb2.prototype={
$0(){var w=this.a.r,v=this.b
if(w.q(0,v))w.U(0,v)
else w.K(0,v)},
$S:0}
C.eb5.prototype={
$0(){var w=this.b
return this.a.bgX(1.25,new A.aw(A.aR(1/0,w.a,w.b),A.aR(1/0,w.c,w.d)))},
$S:0}
C.eb6.prototype={
$0(){var w=this.b
return this.a.bgX(0.8,new A.aw(A.aR(1/0,w.a,w.b),A.aR(1/0,w.c,w.d)))},
$S:0}
C.eb7.prototype={
$0(){var w=this,v=w.b
return w.a.aYL(new A.aw(A.aR(1/0,v.a,v.b),A.aR(1/0,v.c,v.d)),new A.aw(w.c,w.d),w.e.gbpA())},
$S:0}
C.ebc.prototype={
$0(){var w=this.a
return w.l(new C.eb3(w))},
$S:0}
C.eb3.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.eak.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.d
s===$&&A.d()
w=2
return A.b(A.fT(new A.fG(s.c)),$async$$0)
case 2:t.zk("Tree code copied.")
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dnM.prototype={
$1(d){var w=null,v=d.b,u=v.a,t=v.b
v=this.a
return A.ao(w,new C.bnY(u,C.hYV(v.c,u),new C.dnL(v,u),w),w,w,t.a-42,w,t.b,w)},
$S:z+42}
C.dnL.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
C.dnN.prototype={
$1(d){var w=null,v=d.b,u=this.a
return A.ao(w,new C.brm(d.d,d.c,u.f.q(0,d.a),new C.dnK(u,d),u.w,w),w,w,v.a-42,w,v.b,w)},
$S:z+43}
C.dnK.prototype={
$0(){return this.a.r.$1(this.b.a)},
$S:0}
C.fVG.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.T(v)
return A.nW(new A.cQ(new A.X(v,new C.fVH(d),w.k("X<1>")),new C.fVI(),w.k("cQ<1,n>")))},
$S:z+19}
C.fVH.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fVI.prototype={
$1(d){return d.a},
$S:z+8}
C.fVE.prototype={
$1(d){return d.d===this.a.a&&d.a!==this.b},
$S:z+1}
C.fVF.prototype={
$1(d){return d.b},
$S:z+8}
C.fVL.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.T(v)
return A.nW(new A.cQ(new A.X(v,new C.fVM(d),w.k("X<1>")),new C.fVN(),w.k("cQ<1,n>")))},
$S:z+19}
C.fVM.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fVN.prototype={
$1(d){return d.a},
$S:z+8}
C.fVJ.prototype={
$1(d){var w,v=A.eC([d.a],x.N),u=this.a,t=d,s=0
for(;;){w=t.d
if(!(w!=null&&u.am(0,w)&&v.K(0,w)))break
w=u.h(0,w)
w.toString;++s
t=w}return s},
$S:z+45}
C.fVK.prototype={
$1(d){return this.a.h(0,d.a)===this.b},
$S:z+1}
C.dnP.prototype={
$0(){return this.a},
$S:z+46}
C.do5.prototype={
$1(d){return d!=null&&d.length!==0&&this.a.am(0,d)},
$S:248}
C.dnY.prototype={
$2(d,e){var w=this.a.bZ(0,d,new C.dnZ()),v=J.a0(w)
if(!v.q(w,e))v.K(w,e)},
$S:119}
C.dnZ.prototype={
$0(){return A.a([],x.s)},
$S:779}
C.dnX.prototype={
$2(d,e){var w=this.a.h(0,d)
w=w==null?null:J.ex(w,e)
return w===!0},
$S:261}
C.dnQ.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.dnW.prototype={
$1(d){var w=d.d
return this.a.$1(w)&&w!==d.a},
$S:z+1}
C.dnV.prototype={
$2(d,e){var w,v,u,t,s=this
if(!e.K(0,d))return 0
w=s.a
v=w.h(0,d)
v=J.aL(v==null?D.EJ:v)
u=1
while(v.A())u+=s.$2(v.gO(v).a,e)
v=s.b.h(0,d)
v=J.aL(v==null?B.M:v)
while(v.A()){t=v.gO(v)
if(e.q(0,t))continue
e.K(0,t)
t=w.h(0,t)
t=J.aL(t==null?D.EJ:t)
while(t.A())u+=s.$2(t.gO(t).a,e)}return u},
$S:2052}
C.dnR.prototype={
$1(d){return!this.a.$1(d)},
$S:z+1}
C.do_.prototype={
$2(a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a7.a
a8.K(0,a9)
w=a7.b
w.n(0,a9,b0)
v=a7.c.h(0,a9)
v.toString
u=a7.d.h(0,a9)
u=J.aL(u==null?B.M:u)
t=v.d
for(;;){if(!u.A()){s=null
break}A:{s=u.gO(u)
if(a8.q(0,s)||t===s)break A
break}}u=s!=null
if(u){a8.K(0,s)
w.n(0,s,b0)
a7.e.n(0,a9,s)}w=A.a([],x.u)
t=a7.f
r=t.h(0,a9)
if(r!=null)B.d.u(w,r)
if(u){t=t.h(0,s)
t=J.aL(t==null?D.EJ:t)
while(t.A()){r=t.gO(t)
if(r.a!==a9&&!B.d.aR(w,new C.do0(r)))w.push(r)}}B.d.bt(w,new C.do1(a8))
B.d.aZ(w,new C.do2())
q=C.ims(a7.r,v,w,a7.w)
p=u?95:42
o=A.a([],x.d4)
n=A.a([],x.eU)
for(w=q.c,v=w.length,u=b0+1,m=0;m<w.length;w.length===v||(0,A.I)(w),++m){t=w[m].a
if(a8.q(0,t))continue
o.push(t)
n.push(a7.$2(t,u))}if(q.a){o.push(null)
n.push(A.a([D.feL],x.G))}a8=A.a([],x.s)
for(w=o.length,m=0;m<o.length;o.length===w||(0,A.I)(o),++m){l=o[m]
if(l!=null)a8.push(l)}a7.x.n(0,a9,a8)
if(o.length===0)return A.a([new A.y(-p,p)],x.G)
a8=x.n
k=A.a([],a8)
j=A.a([],a8)
for(a8=n.length,m=0;m<n.length;n.length===a8||(0,A.I)(n),++m){i=n[m]
if(k.length!==0){h=Math.min(j.length,i.length)
for(g=-1/0,f=0;f<h;++f){e=f===0?22:44
g=Math.max(g,j[f]+e-i[f].a)}}else g=0
k.push(g)
for(f=0;f<i.length;++f){d=g+i[f].b
if(f<j.length)j[f]=Math.max(j[f],d)
else j.push(d)}}a0=(B.d.gH(k)+B.d.gal(k))/2
a1=A.a([new A.y(-p,p)],x.G)
for(a8=a7.z,w=q.b,v=a7.y,a2=0;a2<n.length;++a2){a3=k[a2]-a0
a4=o[a2]
if(a4!=null)v.n(0,a4,a3)
else a8.n(0,a9,new A.buv(a3,w))
i=n[a2]
for(f=0;f<i.length;){u=i[f]
a5=a3+u.a
a6=a3+u.b;++f
if(f<a1.length){u=a1[f]
a1[f]=new A.y(Math.min(u.a,a5),Math.max(u.b,a6))}else a1.push(new A.y(a5,a6))}}return a1},
$S:2053}
C.do0.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.do1.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
C.do2.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.do3.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b
if(m.length!==0){for(w=J.a0(n),v=o.c,u=-1/0,t=0;t<w.gI(n);++t){s=v.h(0,e+t)
if(s==null)continue
u=Math.max(u,s+88-w.h(n,t).a)}if(u===-1/0)u=new A.bb(v,A.a3(v).k("bb<2>")).cI(0,0,B.oF)+88-w.gH(n).a}else u=0
for(w=J.a0(n),v=o.c,t=0;t<w.gI(n);++t){r=w.h(n,t)
q=e+t
p=v.h(0,q)
if(p==null)p=-1/0
v.n(0,q,Math.max(p,u+r.b))}m.push(d)
o.d.n(0,d,u)},
$S:516}
C.do4.prototype={
$1(d){return 16+d*156},
$S:162}
C.dnO.prototype={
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
t.n(0,d,new C.Hf(r,new A.m(e-53,v)))
s=s.h(0,u)
s.toString
t.n(0,u,new C.Hf(s,new A.m(e+53,v)))}else{s=s.h(0,d)
s.toString
t.n(0,d,new C.Hf(s,new A.m(e,v)))}t=o.r.h(0,d)
t=J.aL(t==null?B.M:t)
s=o.w
while(t.A()){r=t.gO(t)
q=s.h(0,r)
o.$2(r,e+(q==null?0:q))}p=o.x.h(0,d)
if(p!=null){t=p.a
w=w.$1(n+1)
s=p.b
o.y.push(new C.LE(d,new A.m(e+t,w),s,s.length))}},
$S:200}
C.dnS.prototype={
$2(d,e){var w=this.b,v=w.h(0,d).b
w=w.h(0,e).b
this.a.push(new C.aNq(new A.m(v.a,v.b+28),new A.m(w.a,w.b+28),!0,null))},
$S:119}
C.dnT.prototype={
$1(d){return d.a===this.a},
$S:z+47}
C.dnU.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:780}
C.do6.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:780}
C.do7.prototype={
$1(d){return Math.abs(d.a-this.a.a)<0.5},
$S:488}
C.do8.prototype={
$1(d){return Math.abs(d.a-this.a.a)},
$S:170}
C.do9.prototype={
$1(d){return d>=0.5},
$S:125}
C.fzS.prototype={
$3(d,e,f){var w=null,v=A.o(10)
return A.fJ(A.aN(!1,v,!0,new A.a4(38,38,A.V(d,this.a.c?B.c:B.cu,w,w,w,20),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),w,e,w,w,w)},
$S:2055}
C.f9n.prototype={
$1(d){var w=null,v=A.o(8),u=B.bW.j(0.12),t=A.o(8)
return new A.C(B.kP,A.aN(!1,v,!0,A.q(w,A.c("#"+d.Q+" "+d.b,w,4,w,w,w,w,D.fTD,B.K,w,w),B.f,w,w,new A.p(u,w,w,t,w,w,B.m),w,w,w,w,B.Q1,w,w,1/0),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.f9m(this.a,d),w,w,w,w,w,w,w),w)},
$S:z+48}
C.f9m.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.dEV.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dEU.prototype={
$1(d){var w=null,v=A.o(18),u=this.a
u=A.c("Delete "+(u.length===0?"this member":u)+"?",w,w,w,w,w,w,B.mX,B.K,w,w)
return A.en(A.a([A.bG(!1,B.dy,w,w,!0,w,w,w,new C.dES(d),w,w),A.bG(!1,A.c("Delete",w,w,w,w,w,w,A.l(w,w,B.ng,w,w,w,w,w,w,w,w,w,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,!0,w,w,w,new C.dET(d),w,w)],x.p),B.ba,B.Dk,w,u,D.bLb,w,D.bN6,new A.ba(v,B.a1),w,w)},
$S:18}
C.dES.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dET.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dF3.prototype={
$1(d){var w=this.a.a.d
w=w==null?null:w.a
return d.a!==w},
$S:z+1}
C.dF4.prototype={
$1(d){var w=this.a
return w.l(new C.dF2(w,d))},
$S:z+49}
C.dF2.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dF5.prototype={
$1(d){var w=null
return A.r9(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dF8.prototype={
$1(d){var w=this.a
return w.l(new C.dF1(w,d))},
$S:36}
C.dF1.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.dF7.prototype={
$1(d){var w=null
return A.r9(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dF9.prototype={
$1(d){var w=this.a
return w.l(new C.dF0(w,d))},
$S:36}
C.dF0.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dFa.prototype={
$0(){var w=this.a
return w.l(new C.dF_(w))},
$S:0}
C.dF_.prototype={
$0(){var w=this.a
return w.at=Math.max(1,w.at-1)},
$S:0}
C.dFb.prototype={
$0(){var w=this.a
return w.l(new C.dEZ(w))},
$S:0}
C.dEZ.prototype={
$0(){return++this.a.at},
$S:0}
C.dFc.prototype={
$0(){var w=this.a
return w.l(new C.dEY(w))},
$S:0}
C.dEY.prototype={
$0(){return--this.a.ax},
$S:0}
C.dFd.prototype={
$0(){var w=this.a
return w.l(new C.dEX(w))},
$S:0}
C.dEX.prototype={
$0(){return++this.a.ax},
$S:0}
C.dFe.prototype={
$1(d){var w=this.a
return w.l(new C.dEW(w,d))},
$S:8}
C.dEW.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dF6.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dFf.prototype={
$3(d,e,f){var w,v,u,t,s,r=null,q=this.a,p=q.d===d,o=A.o(12)
if(p)w=B.bW.j(0.18)
else w=q.c.a?B.ep:B.c
v=A.o(12)
if(p)u=B.bW
else u=(q.c.a?B.ew:B.bP).j(0.85)
u=A.K(u,B.r,p?1.5:1)
if(p)t=B.bW
else t=q.c.a?B.bu:B.bl
t=A.V(f,t,r,r,r,18)
if(p)s=B.bW
else s=q.c.a?B.bu:B.bl
return A.E(A.aE(!1,B.a3,!0,r,A.aN(!1,o,!0,A.cY(r,A.w(A.a([t,B.at,A.c(e,r,r,r,r,r,r,A.l(r,r,s,r,r,r,r,r,r,r,r,11,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.l,r,B.e,B.i,0,B.p),r,r,B.b0,new A.p(w,r,u,v,r,r,B.m),B.eM,r,r,r,r,B.jE,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.dFg(q,d),r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai),1)},
$S:z+51}
C.dFg.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.dFp.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.cjL.prototype={
$2(d,e){return new A.bw(B.a.i(J.k(d).toLowerCase()),J.k(e),x.fK)},
$S:96}
C.cjS.prototype={
$1(d){return d.ak()},
$S:z+5}
C.cjT.prototype={
$2(d,e){var w=J.b8(e,new C.cjR(),x.a)
w=A.B(w,w.$ti.k("aj.E"))
return new A.bw(d,w,x.d2)},
$S:z+53}
C.cjR.prototype={
$1(d){return d.ak()},
$S:z+12}
C.cjN.prototype={
$1(d){return C.ao9(A.a1(d,x.N,x.z))},
$S:z+9}
C.cjO.prototype={
$1(d){return d.a.length!==0},
$S:z+3}
C.cjP.prototype={
$1(d){return C.hDa(A.a1(d,x.N,x.z))},
$S:z+11}
C.cjQ.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.cjX.prototype={
$1(d){return new A.aKq(d.f.length,d.a,d.b)},
$S:z+55}
C.cjY.prototype={
$2(d,e){return B.a.aQ(d.c,e.c)},
$S:692}
C.cjU.prototype={
$1(d){return d.a===B.a.i(this.a)},
$S:z+3}
C.cjV.prototype={
$1(d){return d.cUU(C.HX(d,this.a))},
$S:z+85}
C.ebl.prototype={
$1(d){return C.uR(d,this.a.a.c)},
$S:z+3}
C.ebm.prototype={
$0(){var w=this.a
w.d=this.b
w.e=this.c},
$S:0}
C.ebq.prototype={
$0(){var w=this.a
w.r=!0
w.f=this.b},
$S:0}
C.ebr.prototype={
$0(){var w=this.a
w.r=!1
w.f=null},
$S:0}
C.ebi.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b4p(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zX("No family trees to export yet.")
w=1
break}r=s.a
w=4
return A.b(M.q1(r.c,r.e),$async$$0)
case 4:s.zX(p)
w=5
return A.b(s.LA(),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.ebj.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b4p(r.d,q,r.e,t.b),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zX("Could not export this tree.")
w=1
break}r=s.a
w=4
return A.b(M.q1(r.c,r.e),$async$$0)
case 4:s.zX(p)
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.ebk.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
n=o.a
m=n.c
w=7
return A.b(C.Xu(n.d,m,n.e,r.b),$async$$0)
case 7:q=e
if(o.c==null){w=1
break}if(q==null){o.zX("No family trees found in that backup.")
w=1
break}o.a.w.$0()
if(q.c)o.zX("Restored "+q.a+" members on this phone (view only). Creator cloud data was not duplicated.")
else{n=q.a
m=q.b
l=q.b===1?"":"s"
o.zX("Restored "+n+" members across "+m+" tree"+l+".")}w=8
return A.b(o.LA(),$async$$0)
case 8:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.ad(j)
o=r.a
if(o.c==null){w=1
break}o.zX(B.a.ev(J.k(p),"StateError: ",""))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
C.ebp.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b4o(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
r=s.c
if(r==null){w=1
break}if(p==null){s.zX("No family trees to share yet, or cloud is unavailable.")
w=1
break}w=4
return A.b(A.a6(r,!1).c7(A.e2(new C.ebo(s,p),!0,null,x.H)),$async$$0)
case 4:s=s.a
w=5
return A.b(M.q1(s.c,s.e),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.ebo.prototype={
$1(d){var w=this.b
return new C.a1W(this.a.a.c,w.b,w.a,w.c,null)},
$S:z+57}
C.ebn.prototype={
$1(d){return D.i_q},
$S:z+58}
C.ebt.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.ebu.prototype={
$1(d){var w=this.a
w=w.r?null:new C.ebs(w,d)
return new A.C(B.d2,new C.bk9(this.b,d.c,d.a,w,null),null)},
$S:2056}
C.ebs.prototype={
$0(){return this.a.a_a(this.b.b)},
$S:0}
C.ebd.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.ebe.prototype={
$0(){return this.a.d=!0},
$S:0}
C.ebf.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ebg.prototype={
$0(){return this.a.d=!1},
$S:0}
C.ebh.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.ebv.prototype={
$1(d){var w,v,u,t,s,r=this.a
if(r.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u].z
s=t==null?null:B.a.i(t)
if(s==null||s.length===0)continue
if(!B.a.X(s,"NGMYFTSYNC2"))t=!A.cU(s,"ngmyFamilyTreeSync",0)
else t=!1
if(t)continue
r.e=!0
A.a6(this.b,!1).N(s)
return}},
$S:221}
C.dXn.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+59}
C.dXo.prototype={
$0(){return B.d.gH(D.a8C)},
$S:z+60}
C.dXp.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c,t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
v=v.e
v===$&&A.d()
v=v.x
v===$&&A.d()
return A.b5(A.at(A.V(this.b.d,B.c.j(0.95),w,w,D.di6,44),w,w,w),w,w,new C.bp5(u,t,v,w),B.az)},
$S:52}
C.hdJ.prototype={
$1(d){return A.op(new C.hdI(this.a,d),!1,0.72,0.92,0.45,!1,null)},
$S:134}
C.hdI.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a,q=r?B.ep:B.c,p=A.a([new A.ac(0,B.G,B.v.j(r?0.35:0.08),B.uo,24)],x.V),o=r?B.ew:B.bP
o=A.q(t,t,B.f,t,t,new A.p(o,t,t,A.o(99),t,t,B.m),t,4,t,t,t,t,t,40)
w=A.a([B.aZ.j(0.25),B.bW.j(0.18)],x.O)
w=A.q(t,D.c2C,B.f,t,t,new A.p(t,t,t,A.o(12),t,new A.a7(B.a5,B.a9,B.w,w,t,t),B.m),t,40,t,t,t,t,t,40)
v=A.c("Choose a theme",t,t,t,t,t,t,A.l(t,t,r?B.aT:B.ay,t,t,t,t,t,t,t,t,17,t,t,B.u,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
return A.q(t,A.w(A.a([B.T,o,new A.C(E.apO,A.A(A.a([w,B.bd,A.E(A.w(A.a([v,A.c("Animated thumbnails for construction, grocery, and more.",t,t,t,t,t,t,A.l(t,t,r?B.bu:B.bl,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.i,0,B.p),1)],u),B.l,t,B.e,B.i,0,t,t),t),A.E(A.ir(!0,t,e,B.y,D.fFS,new C.hdH(this.b,s),20,B.api,t,B.ah,!1),1)],u),B.l,t,B.e,B.i,0,B.p),B.f,t,t,new A.p(q,t,t,B.lw,p,t,B.m),t,t,t,t,t,t,t,t)},
$S:115}
C.hdH.prototype={
$2(d,e){var w=null,v=D.a8C[e],u=A.o(16),t=A.o(16),s=this.b.a,r=A.K(s?B.ew:B.bP,B.r,1),q=A.a([new A.ac(0,B.G,B.v.j(s?0.35:0.08),B.eJ,8)],x.V),p=A.o(15),o=A.E(new C.a8X(v.a,!0,w),1),n=s?B.kh:B.iO,m=A.c(v.b,w,1,B.a2,w,w,w,A.l(w,w,s?B.aT:B.ay,w,w,w,w,w,w,w,w,13,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),l=x.p
return A.aE(!1,B.a3,!0,w,A.aN(!1,u,!0,A.eL(A.bv(p,A.w(A.a([o,A.q(w,A.w(A.a([m,A.c(v.c,w,1,B.a2,w,w,w,A.l(w,w,s?B.bu:B.bl,w,w,w,w,w,w,w,w,10,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],l),B.B,w,B.e,B.i,0,B.p),B.f,n,w,w,w,w,w,w,B.iT,w,w,w)],l),B.al,w,B.e,B.i,0,B.p),B.ap),w,new A.p(w,w,r,t,q,w,B.m),w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.hdG(this.a,v),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.ai)},
$S:78}
C.hdG.prototype={
$0(){A.a6(this.a,!1).N("ngmy:thumb:"+this.b.a)
return null},
$S:0}
C.ctN.prototype={
$0(){return this.a.ajX(this.b)},
$S:0}
C.hd5.prototype={
$1(d){return D.hUT},
$S:z+61}
C.hl4.prototype={
$1(d){var w=this
return new C.a3N(w.a,w.b,w.c,w.d,null)},
$S:z+62}
C.hd9.prototype={
$1(d){return new C.a0w(this.a,null)},
$S:z+63}
C.hd8.prototype={
$1(d){return D.hVV},
$S:z+64}
C.dfe.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dff.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.dfd(w,d))},
$S:36}
C.dfd.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dfg.prototype={
$1(d){return this.a.Mf()},
$S:2}
C.dfh.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dfa.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dfb.prototype={
$1(d){return this.a.Mf()},
$S:2}
C.dfc.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.cM7.prototype={
$0(){},
$S:0}
C.cMd.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.cMe.prototype={
$0(){return this.a.aTV(-1)},
$S:0}
C.cMf.prototype={
$1(d){return this.a.l(new C.cMc())},
$S:2}
C.cMc.prototype={
$0(){},
$S:0}
C.cMg.prototype={
$0(){return this.a.aTV(1)},
$S:0}
C.cMh.prototype={
$1(d){return this.a.l(new C.cMb())},
$S:2}
C.cMb.prototype={
$0(){},
$S:0}
C.cMi.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.w===d,r=d==="other"?"Other":d
r=A.c(r,u,u,u,u,u,u,A.l(u,u,u,u,u,u,u,u,u,u,u,11,u,u,B.O,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=B.aZ.j(0.2)
if(s)v=B.aZ
else v=this.b.a?B.ew:B.bP
return A.vj(u,u,B.b8,r,u,new C.cMa(t,d),B.xl,s,w,u,new A.ax(v,1,B.r,-1),B.cp)},
$S:2057}
C.cMa.prototype={
$1(d){var w=this.a
return w.l(new C.cM8(w,this.b))},
$S:8}
C.cM8.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cMj.prototype={
$1(d){return this.a.l(new C.cM9())},
$S:2}
C.cM9.prototype={
$0(){},
$S:0}
C.cMk.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.fzn.prototype={
$1(d){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length!==0)A.a6(this.b,!1).N(w)},
$S:2}
C.fzo.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.fzp.prototype={
$0(){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0)return
A.a6(this.b,!1).N(w)},
$S:0}
C.fzl.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=q.a
v=w.d
u=w.f
t=q.gbH8()
w=w.e
s=A.o(B.n.D(v-1,0,v))
return A.b5(new A.C(D.bN5,new A.dU(A.q(r,q.a.c,B.f,r,r,new A.p(r,r,r,s,r,r,B.m),r,r,r,r,w,r,r,r),r),r),new C.bC1(p,v,this.b.a,u,t,r),r,r,B.az)},
$S:52}
C.fzm.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=B.dS.aC(0,p)
p=A.o(12)
q=q.a.c
v=A.o(12)
u=A.o(12)
t=w*2.4
s=A.ap(B.aZ,B.bW,w)
s.toString
s=A.a([B.b8,s,B.aZ],x.O)
return A.aE(!1,B.a3,!0,p,A.aN(!1,v,!0,A.eL(D.eM7,r,new A.p(r,r,A.K(B.c.j(0.4),B.r,1.5),u,r,new A.a7(new A.dp(-1.2+t,-0.5),new A.dp(1.2-t,0.8),B.w,s,r,r),B.m),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai)},
$S:144}
C.hbl.prototype={
$1(d){return A.v(d.h(0,1))+","},
$S:58}
C.f6x.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.f6o.prototype={
$0(){return this.a.e=!0},
$S:0}
C.f6p.prototype={
$0(){return this.a.e=!1},
$S:0}
C.f6v.prototype={
$1(d){var w={},v=this.a.d
v===$&&A.d()
w.a=v.c
return new A.ec(new C.f6u(w,this.b),null)},
$S:20}
C.f6u.prototype={
$2(d,e){var w=null,v=this.b.a,u=v?B.ep:B.c,t=A.o(20),s=A.c("Project thumbnail",w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,17,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),r=this.a,q=x.p
return A.eG(w,u,new A.C(B.apH,A.w(A.a([s,B.aj,A.c("Tap circle for themes \xb7 tap frame for gallery",w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.af,C.hJp(new C.f6r(r,e),r.a),B.aA,A.A(A.a([A.E(A.dW(B.dy,new C.f6s(d),w),1),B.ar,A.E(A.bI(B.XZ,w,new C.f6t(r,d),A.bp(B.aZ,w,w,w,w,w,w,w,w,w,w,w)),1)],q),B.l,w,B.e,B.i,0,w,w)],q),B.al,w,B.e,B.P,0,B.p),w),w,w,w,w,w,B.db,w,new A.ba(t,B.a1),w)},
$S:105}
C.f6r.prototype={
$1(d){return this.b.$1(new C.f6q(this.a,d))},
$S:36}
C.f6q.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.f6s.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.f6t.prototype={
$0(){var w=this.a.a
A.a6(this.b,!1).N(w)
return null},
$S:0}
C.f6w.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.Vc(this.b)},
$S:0}
C.f6j.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.B(u.d,x.Q)
w.push(this.b)
v.d=u.biX(w)},
$S:0}
C.f6n.prototype={
$1(d){return this.bsp(d)},
bsp(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.MZ(s.a.c,d),$async$$1)
case 3:s=s.c
if(s.e==null){w=1
break}A.j8(s,d)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.f6m.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.d
v=A.T(w).k("X<1>")
w=A.B(new A.X(w,new C.f6l(this.b),v),v.k("L.E"))
u.d=t.biX(w)},
$S:0}
C.f6l.prototype={
$1(d){return d.a!==this.a.a},
$S:z+22}
C.f6y.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.j8(this.b,w)},
$S:0}
C.f6z.prototype={
$1(d){return this.a.bLo(d,this.b)},
$S:z+67}
C.f6k.prototype={
$0(){return this.a.adk(this.b)},
$S:0}
C.hkS.prototype={
$1(d){return new C.agl(this.a,this.b,this.c,null)},
$S:z+68}
C.f6B.prototype={
$0(){return this.a.a2k(this.b)},
$S:0}
C.f6C.prototype={
$0(){return this.a.Sq(this.b)},
$S:0}
C.f6D.prototype={
$0(){return this.a.G2(this.b)},
$S:0}
C.f6E.prototype={
$0(){return this.a.a2l(this.b)},
$S:0}
C.f6A.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.f6e.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.f6f.prototype={
$0(){return this.a.e="Could not create QR. Check your connection and try again."},
$S:0}
C.f6g.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.f6i.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.d.qS(),$async$$0)
case 2:if(t.c!=null)t.l(new C.f6h(t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f6h.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.f70.prototype={
$2(d,e){return d+e.gyv()},
$S:z+71}
C.f6X.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.f6Y.prototype={
$0(){return this.a.f=!1},
$S:0}
C.f6I.prototype={
$1(d){var w,v=null,u=this.a.a,t=u?B.ep:B.c,s=A.o(24),r=A.q(v,D.c35,B.f,v,v,new A.p(B.aC.j(u?0.18:0.08),v,A.K(B.aC.j(0.28),B.r,1),v,v,v,B.a6),v,64,v,v,v,v,v,64),q=A.c("Clear all projects?",v,v,v,v,v,v,A.l(v,v,u?B.aT:B.ay,v,v,v,v,v,v,v,v,18,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),p=A.c("This permanently removes every worksheet project on this device. This cannot be undone.",v,v,v,v,v,v,A.l(v,v,u?B.bu:B.bl,v,v,v,v,v,v,v,v,13,v,v,v,v,1.4,!0,v,v,v,v,v,v,v,v),B.K,v,v),o=u?B.aT:B.ay
u=u?B.ew:B.bP
w=x.p
return A.eG(v,t,new A.C(B.xk,A.w(A.a([r,B.aN,q,B.N,p,B.dg,A.A(A.a([A.E(A.dW(B.oA,new C.f6G(d),A.dm(v,v,v,v,v,v,v,v,v,o,v,v,B.fd,v,new A.ba(A.o(14),B.a1),new A.ax(u,1,B.r,-1),v,v,v,v)),1),B.ar,A.E(A.bI(D.hpI,v,new C.f6H(d),A.bp(B.aC,v,v,v,v,v,B.fd,v,new A.ba(A.o(14),B.a1),v,v,v)),1)],w),B.l,v,B.e,B.i,0,v,v)],w),B.l,v,B.e,B.P,0,B.p),v),v,v,v,v,v,B.db,v,new A.ba(s,B.a1),v)},
$S:45}
C.f6G.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.f6H.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.f6R.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=l.a,j=k?B.ep:B.c,i=A.o(28),h=A.a([new A.ac(0,B.G,B.v.j(k?0.35:0.08),B.fy,28)],x.V),g=k?D.dqk:Au.a7S,f=x.p
g=A.q(m,A.w(A.a([A.q(m,m,B.f,m,m,new A.p(B.c.j(0.45),m,m,A.o(99),m,m,B.m),m,4,m,m,m,m,m,40),B.aA,D.fyX,B.at,new A.bK(B.a5,m,m,A.c("Move worksheet projects between phones",m,m,m,m,m,m,A.l(m,m,B.c.j(0.82),m,m,m,m,m,m,m,m,12,m,m,B.cD,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m)],f),B.l,m,B.e,B.i,0,B.p),B.f,m,m,new A.p(m,m,m,m,m,new A.a7(B.ax,B.aD,B.w,g,m,m),B.m),m,m,m,m,E.apM,m,m,1/0)
w=A.c("IMPORT PROJECT",m,m,m,m,m,m,A.l(m,m,k?B.bu:B.bl,m,m,m,m,m,m,m,m,11,m,m,B.C,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
v=this.a
u=A.A(A.a([A.E(v.bbG(B.b4,B.jK,new C.f6O(v,d),l,"Camera import","Scan QR"),1),B.ar,A.E(v.bbG(B.cJ,Q.Au,new C.f6P(v,d),l,".json backup","Upload file"),1)],f),B.l,m,B.e,B.i,0,m,m)
t=A.c("DANGER ZONE",m,m,m,m,m,m,A.l(m,m,k?B.bu:B.bl,m,m,m,m,m,m,m,m,11,m,m,B.C,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
s=A.o(16)
r=B.aC.j(k?0.14:0.06)
q=A.o(16)
p=A.K(B.aC.j(0.28),B.r,1)
o=A.q(m,D.c2n,B.f,m,m,new A.p(B.aC.j(0.12),m,m,A.o(12),m,m,B.m),m,m,m,m,B.bS,m,m,m)
n=A.c("Clear all projects",m,m,m,m,m,m,A.l(m,m,k?B.aT:B.ay,m,m,m,m,m,m,m,m,m,m,m,B.C,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
n=A.E(A.w(A.a([n,A.c("Remove every project on this device",m,m,m,m,m,m,A.l(m,m,k?B.bu:B.bl,m,m,m,m,m,m,m,m,12,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],f),B.B,m,B.e,B.i,0,B.p),1)
return A.bl(!0,new A.C(B.xf,A.q(m,A.w(A.a([g,new A.C(B.apI,A.w(A.a([w,B.T,u,B.bx,t,B.T,A.aE(!1,B.a3,!0,m,A.aN(!1,s,!0,A.q(m,A.A(A.a([o,B.bd,n,A.V(B.eO,k?B.bu:B.bl,m,m,m,m)],f),B.l,m,B.e,B.i,0,m,m),B.f,m,m,new A.p(r,m,p,q,m,m,B.m),m,m,m,m,B.bD,m,m,1/0),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.f6Q(v,d,l),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.ai)],f),B.B,m,B.e,B.i,0,B.p),m)],f),B.l,m,B.e,B.P,0,B.p),B.ap,m,m,new A.p(j,m,m,i,h,m,B.m),m,m,m,m,m,m,m,m),m),!0,!1,B.ag,!0,!0)},
$S:27}
C.f6O.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a6(u.b,!1).N(null)
w=2
return A.b(u.a.wN("scan"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f6P.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a6(u.b,!1).N(null)
w=2
return A.b(u.a.wN("file"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f6Q.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a6(u.b,!1).N(null)
w=2
return A.b(u.a.PV(u.c),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f6M.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=this.b,o=p.a,n=o?B.ep:B.c,m=A.o(24),l=A.a([new A.ac(0,B.G,B.v.j(o?0.35:0.08),B.eS,24)],x.V),k=o?B.ew:B.bP
k=A.q(q,q,B.f,q,q,new A.p(k,q,q,A.o(99),q,q,B.m),q,4,q,q,q,q,q,40)
w=A.o(12)
v=this.c
u=o?B.bu:B.bl
u=A.bv(w,new A.a4(48,48,C.aVd(!0,A.o(12),48,P.QI,u,v.c,48),q),B.ap)
w=A.c(v.b,q,1,B.a2,q,q,q,A.l(q,q,o?B.aT:B.ay,q,q,q,q,q,q,q,q,16,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
t=v.d.length
v=A.BU(v.gyv())
s=x.p
r=this.a
return A.bl(!0,new A.C(B.xf,A.q(q,A.w(A.a([B.T,k,new A.C(D.apF,A.A(A.a([u,B.bd,A.E(A.w(A.a([w,A.c(""+t+" items \xb7 "+v,q,q,q,q,q,q,A.l(q,q,o?B.bu:B.bl,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],s),B.B,q,B.e,B.i,0,B.p),1)],s),B.l,q,B.e,B.i,0,q,q),q),B.D9,r.cwx(B.vN,B.aZ,new C.f6K(d),p,"QR code or backup file","Transfer project"),r.b8C(!0,B.es,B.aC,new C.f6L(d),p,"Remove from this device","Delete project"),B.T],s),B.l,q,B.e,B.P,0,B.p),B.f,q,q,new A.p(n,q,q,m,l,q,B.m),q,q,q,q,q,q,q,q),q),!0,!1,B.ag,!0,!0)},
$S:27}
C.f6K.prototype={
$0(){A.a6(this.a,!1).N("transfer")
return null},
$S:0}
C.f6L.prototype={
$0(){A.a6(this.a,!1).N("delete")
return null},
$S:0}
C.f6N.prototype={
$1(d){return this.bsq(d)},
bsq(d){var w=0,v=A.j(x.H),u=this,t
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.MZ(t.a.c,d),$async$$1)
case 2:w=3
return A.b(t.x4(),$async$$1)
case 3:return A.h(null,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.f73.prototype={
$0(){var w=this.a
w.a.bz()
w.l(new C.f72(w))},
$S:0}
C.f72.prototype={
$0(){return this.a.r++},
$S:0}
C.f74.prototype={
$0(){var w=this.a
return w.l(new C.f71(w))},
$S:0}
C.f71.prototype={
$0(){return this.a.r++},
$S:0}
C.f6F.prototype={
$0(){var w=this.a.c
w.toString
return A.j8(w,null)},
$S:0}
C.f6J.prototype={
$0(){return this.a.cpy(this.b)},
$S:0}
C.f7_.prototype={
$0(){var w=this.a
return w.l(new C.f6Z(w,this.b))},
$S:0}
C.f6Z.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.f6U.prototype={
$0(){return this.a.wN("scan")},
$S:0}
C.f6V.prototype={
$0(){return this.a.wN("file")},
$S:0}
C.f6W.prototype={
$1(d){return this.a.cwy(d,this.b)},
$S:z+72}
C.f6T.prototype={
$0(){return this.a.G6(this.b)},
$S:0}
C.f6S.prototype={
$0(){return this.a.a2T(this.b,this.c)},
$S:0}
C.cLt.prototype={
$2(d,e){return d+e.c*e.d},
$S:z+73}
C.cLs.prototype={
$1(d){return d.ak()},
$S:z+74}
C.cLq.prototype={
$1(d){return C.i4b(A.a1(d,x.N,x.z))},
$S:z+75}
C.cLr.prototype={
$1(d){return d.a.length!==0},
$S:z+22}
C.fUz.prototype={
$1(d){return d.y===D.lg},
$S:z+3}
C.hlE.prototype={
$1(d){return C.aTN(d,this.a)},
$S:z+3}
C.fRS.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.bWY.prototype={
$1(d){return!d.as},
$S:z+1}
C.bWX.prototype={
$1(d){return d.ak()},
$S:z+23}
C.bWU.prototype={
$1(d){return C.hDc(A.a1(d,x.N,x.z))},
$S:z+24}
C.bWV.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bWW.prototype={
$1(d){return J.k(d)},
$S:15}
C.fHE.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.fCX.prototype={
$1(d){return C.hso(A.a1(d,x.N,x.z))},
$S:z+79}
C.fCY.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+10}
C.fCZ.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.hcU.prototype={
$1(d){return J.k(d)},
$S:15}
C.hcV.prototype={
$1(d){return d.a},
$S:z+81}
C.hcW.prototype={
$1(d){return d.length!==0},
$S:3}
C.hcX.prototype={
$1(d){return B.d.q(this.a,d.a)},
$S:z+10}
C.hcY.prototype={
$1(d){return d.Vc(null).ak()},
$S:z+82}
C.hlC.prototype={
$1(d){return d.a===this.a.a},
$S:z+10}
C.fV2.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.fYE.prototype={
$1(d){return C.ao9(A.a1(d,x.N,x.z))},
$S:z+9}
C.fYF.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fYG.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fYH.prototype={
$1(d){return d.ak()},
$S:z+5}
C.fYI.prototype={
$1(d){return C.uR(d,this.a)},
$S:z+3}
C.hcG.prototype={
$1(d){return C.uR(d,this.a)},
$S:z+3}
C.hlx.prototype={
$1(d){return C.ao9(A.a1(d,x.N,x.z))},
$S:z+9}
C.hly.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.hlz.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fUK.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.fUL.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.hlI.prototype={
$1(d){return!d.as},
$S:z+1}
C.fUe.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.fUf.prototype={
$1(d){var w,v=this.a
if(d.d!==v)return!1
w=this.b
if(w!=null)if(w.e===d.a||d.e===v)return!1
return!0},
$S:z+1}
C.fUg.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.hl5.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.fZv.prototype={
$1(d){return d.Q},
$S:z+15}
C.hcz.prototype={
$1(d){var w=d.d
return w==null||w.length===0},
$S:z+1}
C.fYB.prototype={
$1(d){return C.ao9(A.a1(d,x.N,x.z))},
$S:z+9}
C.fYC.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fYD.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.hcu.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fDE.prototype={
$1(d){return d.length!==0},
$S:3}
C.fDF.prototype={
$1(d){return C.hDc(A.a1(d,x.N,x.z))},
$S:z+24}
C.fDG.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.fDH.prototype={
$1(d){return B.a.i(J.k(d).toLowerCase())},
$S:15}
C.fDI.prototype={
$1(d){return d.length!==0},
$S:3}
C.fDW.prototype={
$2(d,e){return d.eJ(new C.fDX(e))},
$S:2058}
C.fDX.prototype={
$1(d){$.an.$1("[family_trees] "+this.a+" fetch: "+A.v(d))
return B.co},
$S:2059}
C.fDT.prototype={
$1(d){return C.irA(d,this.a)},
$S:z+84}
C.fDU.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fDV.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fIp.prototype={
$1(d){return d.a},
$S:z+56}
C.fIq.prototype={
$1(d){return d.length!==0},
$S:3}
C.fIr.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fLq.prototype={
$1(d){return d.ak()},
$S:z+5}
C.fR2.prototype={
$1(d){return C.hPe(d,C.HX(d,this.a))},
$S:z+5}
C.fR3.prototype={
$1(d){return C.hPf(d,C.HX(d,this.a))},
$S:z+5};(function aliases(){var w=C.aDZ.prototype
w.bAi=w.t
w=C.aC3.prototype
w.bAd=w.t
w=C.aJB.prototype
w.bAH=w.t
w=C.aE_.prototype
w.bAj=w.t
w=C.aE1.prototype
w.bAk=w.t
w=C.aE2.prototype
w.bAl=w.t
w=C.aPT.prototype
w.bDc=w.t
w=C.aS_.prototype
w.bFw=w.t
w=C.aS0.prototype
w.bFx=w.t})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._instance_0i,t=a.installInstanceTearOff,s=a._static_1
w(C.aH3.prototype,"gctm","ctn",28)
var r
w(r=C.aDY.prototype,"gclU","clV",65)
v(r,"gaS5","Pr",0)
v(r,"gcBV","Cp",0)
v(r,"gbTs","Q8",0)
v(r,"gcQS","zY",0)
v(r,"gcvv","a3D",0)
v(r,"gbOI","PR",0)
v(r,"gbTS","ZB",0)
w(r,"gbZ0","bZ1",78)
v(r,"gbIP","Bi",0)
v(C.aE0.prototype,"gcQO","H0",0)
v(r=C.anZ.prototype,"gbwF","bwG",2)
v(r,"gbwx","bwy",2)
v(r,"gcRW","cRX",2)
u(r,"gqM","kT",0)
u(r=C.am6.prototype,"gf7","fW",2)
w(r,"gcmY","cmZ",27)
u(C.ax7.prototype,"gqM","kT",0)
v(r=C.aB5.prototype,"gd2F","d2G",2)
u(r,"gqM","kT",0)
u(C.aNw.prototype,"gbwD","bwE",2)
v(C.ao7.prototype,"gCY","cS8",2)
u(r=C.ao5.prototype,"gcSQ","cSR",2)
u(r,"gqM","kT",0)
v(r=C.ao1.prototype,"gbvv","bvw",2)
v(r,"gcY4","cY5",2)
u(r=C.ao3.prototype,"gf7","fW",2)
u(r,"giO","cRr",2)
v(r=C.ao_.prototype,"gcRg","cRh",2)
u(r,"gbun","jF",2)
v(r=C.aHD.prototype,"gajz","x6",0)
v(r,"gcoK","a2J",0)
v(r,"gaWo","JL",0)
v(r=C.aHA.prototype,"gcMC","a5P",0)
v(r,"gajz","x6",0)
v(r,"gczS","a4i",0)
v(r,"gcoC","b6O",2)
v(r,"gcpL","a2Z",0)
w(r,"gclO","clP",35)
v(r,"gbTK","JQ",0)
v(r,"gcNM","cNN",2)
v(r,"gcbd","a0r",0)
w(r,"gcki","ckj",36)
v(r,"gcoq","cor",2)
v(r=C.aG0.prototype,"gchl","RV",0)
v(r,"gchn","cho",2)
v(r,"gbQe","acV",0)
v(r=C.aHC.prototype,"gbXm","a_6",0)
v(r,"gc7_","a_N",0)
v(r,"gcGw","a5c",0)
v(r,"gcCw","a4M",0)
v(C.aHB.prototype,"gcCd","aln",0)
v(C.awl.prototype,"gckg","a2i",0)
v(C.aCG.prototype,"ga5x","Mf",2)
v(C.aCF.prototype,"ga5x","Mf",2)
v(C.aBh.prototype,"ga5x","Mf",2)
v(r=C.aJb.prototype,"gb8_","SW",0)
v(r,"gbHD","Yb",0)
v(r,"gcpz","cpA",2)
w(C.aJa.prototype,"gcl8","cl9",69)
t(C.aJc.prototype,"gaWj",0,0,null,["$1","$0"],["JK","bRz"],70,0,0)
s(C,"hXZ","iCd",23)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.aG,[C.arM,C.vg,C.nT,C.J5,C.ahA,C.Lw,C.vh,C.bXt,C.tD,C.bsE,C.aog,C.afD,C.lT,C.bW4,C.aww,C.A6,C.amO,C.Nz,C.bdP,C.abH,C.blf,C.ahH,C.aCj,C.ahv,C.aNw,C.LE,C.Hf,C.bk7,C.aNq,C.atc,C.doa,C.mr,C.aYb,C.aYa,C.aWe,C.uC,C.rS,C.m6,C.ig,C.ll,C.aLn])
u(A.hk,[C.h2K,C.h2J,C.h2L,C.hdC,C.fPB,C.fPC,C.fPH,C.h0d,C.h0c,C.h0b,C.ccA,C.he9,C.he1,C.hed,C.fUS,C.dY4,C.dY_,C.dY0,C.dXD,C.dXz,C.dYj,C.dYk,C.dYd,C.dYe,C.dYl,C.dYm,C.fVC,C.fYy,C.fYz,C.hcE,C.hlw,C.fUJ,C.hdf,C.dnn,C.dmK,C.dmT,C.dn9,C.dmP,C.dmV,C.dmM,C.dmZ,C.dn_,C.dmY,C.dne,C.dnd,C.dpa,C.dpb,C.dpc,C.dnB,C.dnG,C.dnF,C.cUP,C.cUR,C.ddS,C.deg,C.deh,C.dek,C.dem,C.den,C.deo,C.deq,C.der,C.bVP,C.bVJ,C.fI6,C.hlo,C.hlp,C.hlq,C.hll,C.hlr,C.hls,C.hlt,C.hlk,C.fWd,C.hby,C.fRT,C.fZu,C.bQR,C.hlO,C.hca,C.bOZ,C.bOU,C.bOW,C.bOV,C.cvs,C.cvn,C.cvo,C.cvm,C.cvk,C.cvp,C.cVT,C.cKs,C.cKv,C.cKt,C.cKw,C.cKx,C.fjH,C.fu5,C.bWB,C.bWv,C.bWz,C.bWc,C.e9U,C.e9R,C.e9S,C.e9Q,C.e9W,C.bWt,C.bWj,C.bW3,C.bW2,C.bVZ,C.bW_,C.bW0,C.bW1,C.ebz,C.eaZ,C.eaU,C.eal,C.eaB,C.eaE,C.eaA,C.eaz,C.eaQ,C.eaR,C.eaL,C.ea9,C.eb1,C.eaW,C.eab,C.eac,C.ead,C.eai,C.eag,C.eaf,C.eav,C.eaw,C.eaq,C.eb8,C.eb4,C.dnM,C.dnN,C.fVG,C.fVH,C.fVI,C.fVE,C.fVF,C.fVL,C.fVM,C.fVN,C.fVJ,C.fVK,C.do5,C.dnW,C.dnR,C.do0,C.do1,C.do4,C.dnT,C.do7,C.do8,C.do9,C.fzS,C.f9n,C.dEU,C.dF3,C.dF4,C.dF5,C.dF8,C.dF7,C.dF9,C.dFe,C.dFf,C.cjS,C.cjR,C.cjN,C.cjO,C.cjP,C.cjQ,C.cjX,C.cjU,C.cjV,C.ebl,C.ebo,C.ebn,C.ebu,C.ebv,C.dXn,C.hdJ,C.hd5,C.hl4,C.hd9,C.hd8,C.dff,C.dfg,C.dfb,C.cMf,C.cMh,C.cMi,C.cMa,C.cMj,C.fzn,C.hbl,C.f6v,C.f6r,C.f6n,C.f6l,C.f6z,C.hkS,C.f6I,C.f6R,C.f6M,C.f6N,C.f6W,C.cLs,C.cLq,C.cLr,C.fUz,C.hlE,C.fRS,C.bWY,C.bWX,C.bWU,C.bWV,C.bWW,C.fCX,C.fCY,C.hcU,C.hcV,C.hcW,C.hcX,C.hcY,C.hlC,C.fV2,C.fYE,C.fYF,C.fYH,C.fYI,C.hcG,C.hlx,C.hly,C.hlz,C.fUK,C.fUL,C.hlI,C.fUe,C.fUf,C.hl5,C.fZv,C.hcz,C.fYB,C.fYC,C.hcu,C.fDE,C.fDF,C.fDG,C.fDH,C.fDI,C.fDX,C.fDT,C.fDU,C.fIp,C.fIq,C.fLq,C.fR2,C.fR3])
u(A.av,[C.b2N,C.anX,C.aZs,C.a05,C.bfG,C.RJ,C.a8a,C.u2,C.J7,C.bk5,C.bnY,C.bCc,C.brm,C.ag_,C.bnX,C.afZ,C.bnW,C.aG1,C.aMs,C.ag0,C.Hb,C.bk6,C.afe,C.bk4,C.bk9,C.b2L,C.awl,C.agl])
u(A.mm,[C.bgj,C.bhy,C.bhp,C.aLh,C.bmY,C.bsD,C.aZx,C.bgl,C.aDX,C.bfP,C.bwN,C.bn5,C.bmv,C.bmC,C.bk8,C.bj8,C.bp5,C.bC1])
u(A.iQ,[C.he6,C.he7,C.he8,C.he_,C.he0,C.heb,C.hec,C.dYg,C.dY2,C.dY5,C.dXK,C.dXL,C.dXM,C.dXJ,C.dXR,C.dXI,C.dXS,C.dXT,C.dXH,C.dXU,C.dXG,C.dXV,C.dXF,C.dXW,C.dXx,C.dXy,C.dXE,C.dXX,C.dXC,C.dXY,C.dXB,C.dXN,C.dXA,C.dXO,C.dXw,C.dXP,C.dXQ,C.dYh,C.dYi,C.dY6,C.dY7,C.dY8,C.dY9,C.dYa,C.dYb,C.dYc,C.dYo,C.dYf,C.fVD,C.dmI,C.dmG,C.dmH,C.dmJ,C.dnm,C.dnb,C.dn8,C.dmL,C.dnc,C.dmR,C.dmS,C.dmU,C.dna,C.dmQ,C.dmW,C.dnj,C.dn5,C.dn4,C.dn6,C.dn7,C.dn0,C.dn2,C.dn3,C.dmX,C.dnf,C.dni,C.dmN,C.dmO,C.dp9,C.dp8,C.dp7,C.dp6,C.dpd,C.dp5,C.dpe,C.dnC,C.dnD,C.dnE,C.dnH,C.dnA,C.dnz,C.cUQ,C.ddR,C.de3,C.de2,C.dei,C.de1,C.dej,C.de0,C.de_,C.del,C.ddZ,C.deb,C.dea,C.des,C.bVI,C.bVS,C.bVK,C.bVL,C.bVO,C.bVN,C.bVQ,C.bVR,C.bVM,C.bVG,C.bVH,C.bXl,C.bXm,C.bXn,C.bXo,C.bXp,C.bXq,C.bXr,C.hln,C.hbz,C.bOY,C.bOT,C.bOR,C.bOS,C.bOQ,C.cvu,C.cvv,C.cvt,C.cvw,C.cvy,C.cvz,C.cvA,C.cvq,C.cKr,C.cKA,C.cKB,C.cKC,C.cKz,C.cKD,C.cKE,C.cKF,C.cKG,C.cKu,C.cKy,C.bWR,C.bWQ,C.bWO,C.bWM,C.bWN,C.bWJ,C.bWK,C.bWL,C.bWP,C.bWI,C.fjI,C.fjJ,C.fjK,C.fjL,C.fjM,C.bWF,C.bWG,C.bWH,C.bWA,C.bWC,C.bWD,C.bWE,C.bWw,C.bWg,C.bWf,C.bWe,C.bW8,C.bW9,C.bWd,C.bWa,C.bWb,C.bW7,C.e9T,C.e9V,C.e9O,C.e9P,C.e9N,C.e9X,C.e9Y,C.e9Z,C.ea1,C.ea2,C.ea3,C.ea4,C.ea5,C.ea6,C.ea7,C.ea8,C.ea_,C.ea0,C.bWs,C.bWr,C.bWi,C.bWh,C.bWo,C.bWp,C.bWl,C.bWm,C.bWn,C.bWk,C.bVT,C.bVU,C.bVY,C.bVX,C.bVW,C.bVV,C.eby,C.ebx,C.ebA,C.ebB,C.ebC,C.ebw,C.ebE,C.ebD,C.eaX,C.eaY,C.eb_,C.eam,C.eaD,C.eaC,C.eaF,C.eaT,C.eay,C.eaJ,C.eaK,C.eaI,C.eaG,C.eaH,C.eaM,C.eaN,C.eaO,C.eaS,C.eaa,C.eaV,C.eae,C.eah,C.eaj,C.eb0,C.eap,C.ean,C.ear,C.eas,C.eao,C.eat,C.eax,C.eb9,C.eba,C.eb2,C.eb5,C.eb6,C.eb7,C.ebc,C.eb3,C.eak,C.dnL,C.dnK,C.dnP,C.dnZ,C.dnQ,C.f9m,C.dEV,C.dES,C.dET,C.dF2,C.dF1,C.dF0,C.dFa,C.dF_,C.dFb,C.dEZ,C.dFc,C.dEY,C.dFd,C.dEX,C.dEW,C.dF6,C.dFg,C.dFp,C.ebm,C.ebq,C.ebr,C.ebi,C.ebj,C.ebk,C.ebp,C.ebt,C.ebs,C.ebd,C.ebe,C.ebf,C.ebg,C.ebh,C.dXo,C.hdG,C.ctN,C.dfe,C.dfd,C.dfh,C.dfa,C.dfc,C.cM7,C.cMd,C.cMe,C.cMc,C.cMg,C.cMb,C.cM8,C.cM9,C.cMk,C.fzo,C.fzp,C.f6x,C.f6o,C.f6p,C.f6q,C.f6s,C.f6t,C.f6w,C.f6j,C.f6m,C.f6y,C.f6k,C.f6B,C.f6C,C.f6D,C.f6E,C.f6A,C.f6e,C.f6f,C.f6g,C.f6i,C.f6h,C.f6X,C.f6Y,C.f6G,C.f6H,C.f6O,C.f6P,C.f6Q,C.f6K,C.f6L,C.f73,C.f72,C.f74,C.f71,C.f6F,C.f6J,C.f7_,C.f6Z,C.f6U,C.f6V,C.f6T,C.f6S])
u(A.af,[C.arZ,C.V4,C.a0U,C.a0Y,C.a0W,C.a0r,C.anY,C.am5,C.ax6,C.aB4,C.ao6,C.ao4,C.ao0,C.Xr,C.ao2,C.V5,C.atf,C.at9,C.a1C,C.atd,C.a1W,C.a1X,C.a8X,C.a0w,C.a0v,C.a_W,C.a3N,C.H0,C.aBa,C.awk,C.awe,C.awj,C.PZ])
u(A.ai,[C.aH3,C.bk_,C.aDY,C.bko,C.aE0,C.bhw,C.aDZ,C.aC3,C.aJB,C.aB5,C.aE2,C.aE1,C.aE_,C.bps,C.ao3,C.ao_,C.aHD,C.aHA,C.aG0,C.aHC,C.aHB,C.bpt,C.aPT,C.aCG,C.aCF,C.aBh,C.bC4,C.aS_,C.aS0,C.aJb,C.bqS,C.aJa,C.bDS])
u(A.j1,[C.dY1,C.dY3,C.dXZ,C.dYn,C.fYA,C.bVF,C.dnl,C.dnk,C.dn1,C.dng,C.dnh,C.dnI,C.bXs,C.bXk,C.bW5,C.bW6,C.hlm,C.hlN,C.bOX,C.cvx,C.cvr,C.cvl,C.fjN,C.bWu,C.bWx,C.bWy,C.dz9,C.bWq,C.eaP,C.eau,C.ebb,C.dnY,C.dnX,C.dnV,C.do_,C.do2,C.do3,C.dnO,C.dnS,C.dnU,C.do6,C.cjL,C.cjT,C.cjY,C.dXp,C.hdI,C.hdH,C.fzl,C.fzm,C.f6u,C.f70,C.cLt,C.fHE,C.fCZ,C.fYG,C.fUg,C.fYD,C.fDW,C.fDV,C.fIr])
u(A.lp,[C.a3h,C.ahJ,C.a3A,C.a1m,C.aef,C.aOd,C.J6,C.ao8,C.cLu,C.cLv])
t(C.anZ,C.aDZ)
t(C.am6,C.aC3)
t(C.ax7,C.aJB)
t(C.bk3,C.aE2)
t(C.ao7,C.bk3)
t(C.bk2,C.aE1)
t(C.ao5,C.bk2)
t(C.bk1,C.aE_)
t(C.ao1,C.bk1)
t(C.bp6,C.aPT)
t(C.bC2,C.aS_)
t(C.bC3,C.aS0)
t(C.aJc,C.bDS)
t(C.be2,A.bdQ)
t(C.bC5,A.a8B)
t(C.be1,C.bC5)
w(C.aDZ,A.cm)
w(C.aC3,A.cm)
w(C.aJB,A.f_)
w(C.aE_,A.cm)
v(C.bk1,C.ahv)
w(C.aE1,A.cm)
v(C.bk2,C.ahv)
w(C.aE2,A.cm)
v(C.bk3,C.ahv)
w(C.aPT,A.f_)
w(C.aS_,A.cm)
w(C.aS0,A.cm)
v(C.bDS,A.ez)
v(C.bC5,A.jB)})()
A.jb(b.typeUniverse,JSON.parse('{"b2N":{"av":[],"x":[]},"bgj":{"aC":[]},"arZ":{"af":[],"x":[]},"aH3":{"ai":["arZ"]},"V4":{"af":[],"x":[]},"anX":{"av":[],"x":[]},"aZs":{"av":[],"x":[]},"bk_":{"ai":["V4"]},"a0U":{"af":[],"x":[]},"a0Y":{"af":[],"x":[]},"a0W":{"af":[],"x":[]},"a0r":{"af":[],"x":[]},"aDY":{"ai":["a0U"]},"bko":{"ai":["a0Y"]},"aE0":{"ai":["a0W"]},"a05":{"av":[],"x":[]},"bhy":{"aC":[]},"bhp":{"aC":[]},"bhw":{"ai":["a0r"]},"aLh":{"aC":[]},"bmY":{"aC":[]},"bfG":{"av":[],"x":[]},"anY":{"af":[],"x":[]},"anZ":{"ai":["anY"]},"bsD":{"aC":[]},"aZx":{"aC":[]},"am5":{"af":[],"x":[]},"ax6":{"af":[],"x":[]},"aB4":{"af":[],"x":[]},"am6":{"ai":["am5"]},"bgl":{"aC":[]},"RJ":{"av":[],"x":[]},"aDX":{"aC":[]},"ax7":{"ai":["ax6"]},"bfP":{"aC":[]},"aB5":{"ai":["aB4"]},"ao6":{"af":[],"x":[]},"ao4":{"af":[],"x":[]},"ao0":{"af":[],"x":[]},"ao7":{"ai":["ao6"]},"bwN":{"aC":[]},"ao5":{"ai":["ao4"]},"bn5":{"aC":[]},"ao1":{"ai":["ao0"]},"bmv":{"aC":[]},"Xr":{"af":[],"x":[]},"ao2":{"af":[],"x":[]},"V5":{"af":[],"x":[]},"a8a":{"av":[],"x":[]},"bmC":{"aC":[]},"u2":{"av":[],"x":[]},"J7":{"av":[],"x":[]},"bps":{"ai":["Xr"]},"ao3":{"ai":["ao2"]},"ao_":{"ai":["V5"]},"atf":{"af":[],"x":[]},"at9":{"af":[],"x":[]},"a1C":{"af":[],"x":[]},"ag0":{"av":[],"x":[]},"aHD":{"ai":["atf"]},"aHA":{"ai":["at9"]},"bk5":{"av":[],"x":[]},"bk8":{"aC":[]},"bnY":{"av":[],"x":[]},"bj8":{"aC":[]},"bCc":{"av":[],"x":[]},"brm":{"av":[],"x":[]},"aG0":{"ai":["a1C"]},"ag_":{"av":[],"x":[]},"bnX":{"av":[],"x":[]},"afZ":{"av":[],"x":[]},"bnW":{"av":[],"x":[]},"aG1":{"av":[],"x":[]},"aMs":{"av":[],"x":[]},"Hb":{"av":[],"x":[]},"atd":{"af":[],"x":[]},"a1W":{"af":[],"x":[]},"a1X":{"af":[],"x":[]},"aHC":{"ai":["atd"]},"bk6":{"av":[],"x":[]},"afe":{"av":[],"x":[]},"bk4":{"av":[],"x":[]},"bk9":{"av":[],"x":[]},"aHB":{"ai":["a1W"]},"bpt":{"ai":["a1X"]},"b2L":{"av":[],"x":[]},"a8X":{"af":[],"x":[]},"bp6":{"ai":["a8X"]},"bp5":{"aC":[]},"awl":{"av":[],"x":[]},"a0w":{"af":[],"x":[]},"a0v":{"af":[],"x":[]},"a_W":{"af":[],"x":[]},"a3N":{"af":[],"x":[]},"aCG":{"ai":["a0w"]},"aCF":{"ai":["a0v"]},"aBh":{"ai":["a_W"]},"bC4":{"ai":["a3N"]},"H0":{"af":[],"x":[]},"aBa":{"af":[],"x":[]},"bC2":{"ai":["H0"]},"bC3":{"ai":["aBa"]},"bC1":{"aC":[]},"awk":{"af":[],"x":[]},"aJb":{"ai":["awk"]},"agl":{"av":[],"x":[]},"awe":{"af":[],"x":[]},"awj":{"af":[],"x":[]},"bqS":{"ai":["awe"]},"aJa":{"ai":["awj"]},"PZ":{"af":[],"x":[]},"aJc":{"ai":["PZ"],"ez":[]},"be1":{"jB":[],"fs":[]}}'))
A.Sh(b.typeUniverse,JSON.parse('{"ahv":1}'))
var y={q:'\nSWAHILI THAT REAL SWAHILI SPEAKERS USE (critical): translate the MEANING and write the way a Swahili speaker in Tanzania, Kenya or eastern Congo would say it. NEVER translate word for word. Many English phrases have no literal Swahili twin and sound strange or are not understood if copied. Examples:\n- "family tree" is NOT "mti wa familia": say "ukoo" (the family line), "nasaba", or "historia ya ukoo wetu". "family book" -> "kitabu cha familia" or "kitabu cha ukoo".\n- ancestors -> "mababu" / "wazee wa zamani"; grandparents -> "babu na bibi"; great-grandparent -> "babu/bibi mkubwa"; descendants -> "wazao" / "vizazi vyetu"; generation -> "kizazi"; heritage / legacy -> "urithi", "mila na desturi"; bloodline -> "ukoo", "damu moja"; roots -> "asili yetu".\n- relatives: cousin -> "binamu"; father\'s brother -> "baba mdogo" / "baba mkubwa"; mother\'s brother -> "mjomba"; father\'s sister -> "shangazi"; mother\'s sister -> "mama mdogo" / "mama mkubwa"; nephew or niece -> "mpwa"; in-laws -> "wakwe"; brother- or sister-in-law -> "shemeji"; spouse -> "mke" (wife) / "mume" (husband) / "mwenzi wake"; firstborn -> "mzaliwa wa kwanza" / "kifungua mimba"; last-born -> "kitinda mimba"; elders -> "wazee"; clan -> "ukoo" / "kabila".\n- life events: was born -> "alizaliwa"; passed away / died -> "alifariki" / "alifariki dunia"; he married -> "alimuoa", she married -> "aliolewa na"; raised -> "alilea"; moved -> "alihamia"; blessing -> "baraka"; memories -> "kumbukumbu"; story -> "hadithi" / "simulizi"; chapter -> "sura"; page -> "ukurasa"; "our family" -> "familia yetu".\n- Use everyday words, short clear sentences and natural word order. If an idea has no good Swahili word, explain it simply instead of inventing a word. Never use a rare or strange word you are not sure about.\n- WRITE AS A NATIVE AUTHOR, NOT AS A TRANSLATOR. Build every sentence the Swahili way (short, clear, with the right subject and tense markers) and join ideas with "na", "kisha", "baadaye", "hivyo", "ndipo". Never keep the shape of an English sentence.\n- KEEP IT PLAIN AND WARM. Drop flowery English phrases and pictures that do not work in Swahili ("the tree grew wider", "bloodlines shaped nations", "carried great destinies", "sacred story", "anchors the beginning") and say the plain fact instead. Never add big claims that the facts do not give.\n- Correct Swahili grammar: noun-class agreement (mtoto mmoja, watoto watatu, kijiji kimoja, vijiji vitatu), tenses (a-li- past, a-na- now, a-ta- future, a-me- done) and the right "wa / cha / la / ya / za / vya".\n- Write people\'s names with normal capitals (Ikungu Ele, Muteleka), never in ALL CAPITALS. Place names and dates stay as they are.\n- Example. English: "Through Ekama Pele the family grew, and he had three children: Muteleka, Bembesile and Nyakasi Ebulo." Good Swahili: "Familia iliendelea kukua kupitia Ekama Pele, aliyepata watoto watatu: Muteleka, Bembesile na Nyakasi Ebulo." Bad, word for word (never write like this): "Kupitia Ekama Pele, mti ulikua mpana zaidi, ukizaa watoto watatu wa msingi."\n',z:"AI is not available right now. Please try again later.",k:"No internet connection. Try again when you are online.",B:'PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".',A:"The AI could not do that just now. Nothing was changed.",y:"The AI could not translate the book. Nothing was changed."}
var x=(function rtii(){var w=A.as
return{e2:w("aWe"),cq:w("mL"),Q:w("rS"),r:w("bm<n,n>"),c5:w("aYa"),dY:w("aYb"),fH:w("Nz"),de:w("amO"),dN:w("NI<G>"),gc:w("F3<G>"),A:w("eT<n?>"),e:w("J5"),B:w("nT"),P:w("ig"),df:w("lT"),k:w("ll"),x:w("az<~>"),U:w("N<a5X>"),V:w("N<ac>"),C:w("N<rS>"),O:w("N<u>"),c:w("N<Nz>"),b:w("N<amO>"),ac:w("N<eT<n?>>"),I:w("N<nT>"),u:w("N<ig>"),J:w("N<lT>"),_:w("N<ll>"),cl:w("N<az<ah<a9<n,@>>>>"),R:w("N<mP>"),eU:w("N<ah<+(F,F)>>"),ez:w("N<a9<n,aG>>"),gE:w("N<a9<n,n>>"),Y:w("N<a9<n,@>>"),fD:w("N<ni>"),bp:w("N<pd>"),g:w("N<m>"),ar:w("N<aww>"),v:w("N<h7>"),gy:w("N<abH>"),L:w("N<+(n,n)>"),G:w("N<+(F,F)>"),E:w("N<+(F,~())>"),bd:w("N<+(n,G,P)>"),bF:w("N<+count,id,name(G,n,n)>"),F:w("N<d1>"),s:w("N<n>"),cF:w("N<au>"),aS:w("N<jr>"),dT:w("N<bdP>"),p:w("N<x>"),Z:w("N<fs>"),D:w("N<m6>"),h:w("N<aCj>"),cC:w("N<blf>"),fp:w("N<Lw>"),M:w("N<LE>"),gZ:w("N<aLn>"),gA:w("N<ahA>"),e4:w("N<ahH>"),dE:w("N<aNq>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),d4:w("N<n?>"),eF:w("cB<ai<af>>"),d:w("ah<nT>"),do:w("ah<ig>"),cg:w("ah<lT>"),ax:w("ah<ll>"),fO:w("ah<a9<n,@>>"),cz:w("ah<+(n,n)>"),bC:w("ah<+count,id,name(G,n,n)>"),dy:w("ah<n>"),er:w("ah<au>"),gk:w("ah<m6>"),j:w("ah<@>"),fK:w("bw<n,n>"),d2:w("bw<n,ah<a9<n,@>>>"),a:w("a9<n,@>"),f:w("a9<@,@>"),gv:w("O<n,J8>"),cM:w("O<G,n>"),w:w("iu"),g2:w("td"),bV:w("arM"),fL:w("cs"),K:w("aG"),dc:w("h7"),fo:w("Qk<G>"),fz:w("+(n,n)"),ei:w("+scope,text(n,n)"),bn:w("+games,limit(P,G)"),d9:w("+dx,hidden(F,ah<ig>)"),cs:w("+count,id,name(G,n,n)"),N:w("n"),fT:w("ic<ig>"),ec:w("ic<n>"),gW:w("rA<F>"),X:w("bq<F>"),bW:w("dG"),W:w("b9<n>"),b4:w("b9<G>"),cI:w("js<n>"),av:w("X<A6>"),cc:w("X<n>"),l:w("x"),gF:w("fs"),fA:w("m6"),dO:w("Hf"),bw:w("afZ<n?>"),cy:w("LG"),q:w("l8"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),eK:w("ah<ll>?"),m:w("atc?"),cT:w("m?"),h5:w("+(n,n)?"),eo:w("+code,qrPayload,usesRemaining(n,n,G)?"),he:w("+qrPayload,token,usesRemaining(n,n,G)?"),gG:w("+members,trees,viewOnly(G,G,P)?"),az:w("oF?"),T:w("n?"),aD:w("dG?"),o:w("m6?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b9n=new A.bc(B.h9,B.bJ,B.h9,B.bJ)
D.agF=new A.bc(B.h9,B.ib,B.h9,B.ib)
D.b9C=new A.bc(B.jM,B.bJ,B.bJ,B.bJ)
D.b9G=new A.ax(B.cZ,1.4,B.r,-1)
D.b9R=new A.ax(B.ab,1,B.r,-1)
D.ahd=new A.aZ(140,1/0,0,1/0)
D.bba=new A.aZ(0,1/0,64,1/0)
D.bbe=new A.aZ(0,84,0,1/0)
D.ahl=new A.aZ(130,1/0,0,1/0)
D.aGn=w([B.mv,B.tD,B.c],x.O)
D.ceO=new A.a7(B.ax,B.aD,B.w,D.aGn,null,null)
D.bc_=new A.p(null,null,null,null,null,D.ceO,B.m)
D.dpH=w([B.aZ,B.bW],x.O)
D.ch_=new A.a7(B.aY,B.b2,B.w,D.dpH,null,null)
D.bck=new A.p(null,null,null,null,null,D.ch_,B.m)
D.a_m=new A.u(1,0.0784313725490196,0.0784313725490196,0.16862745098039217,B.q)
D.fQ=new A.u(1,0.16470588235294117,0.08235294117647059,0.0392156862745098,B.q)
D.du5=w([B.dD,D.a_m,D.fQ],x.O)
D.ce_=new A.a7(B.aY,B.b2,B.w,D.du5,null,null)
D.bd4=new A.p(null,null,null,null,null,D.ce_,B.m)
D.fQN=new A.H(!0,B.bX,null,null,null,null,34,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hsg=new A.D("?",null,D.fQN,null,null,null,null,null,null,null,null,null)
D.bgX=new A.cq(B.z,null,null,D.hsg,null)
D.XN=new A.H(!0,null,null,null,null,null,70,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h9S=new A.D("\ud83c\udf33",null,D.XN,null,null,null,null,null,null,null,null,null)
D.ai6=new A.cq(B.z,null,null,D.h9S,null)
D.hcz=new A.D("\ud83c\udfc6",null,B.M6,null,null,null,null,null,null,null,null,null)
D.bh7=new A.cq(B.z,null,null,D.hcz,null)
D.biY=new A.fp(null,null,null,null,null,E.kJ,null,null,null,null)
D.ai7=new A.cq(B.z,null,null,D.biY,null)
D.l9=new A.u(1,0.984313725490196,0.9529411764705882,0.8784313725490196,B.q)
D.fRm=new A.H(!0,D.l9,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hby=new A.D("No books on the shelf yet.",null,D.fRm,null,null,null,null,null,null,null,null,null)
D.eM8=new A.C(B.oa,D.hby,null)
D.bho=new A.cq(B.z,null,null,D.eM8,null)
D.fYF=new A.H(!0,D.fQ,null,null,null,null,16,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hte=new A.D("\ud83d\ude8c  On the road\u2026",null,D.fYF,null,null,null,null,null,null,null,null,null)
D.eMK=new A.C(B.ct,D.hte,null)
D.bhR=new A.cq(B.z,null,null,D.eMK,null)
D.b_Z=new A.D("\ud83e\uddfa",null,D.XN,null,null,null,null,null,null,null,null,null)
D.bi6=new A.cq(B.z,null,null,D.b_Z,null)
D.hf3=new A.D("\ud83c\udfad",null,D.XN,null,null,null,null,null,null,null,null,null)
D.bij=new A.cq(B.z,null,null,D.hf3,null)
D.bik=new A.cq(B.z,null,null,A7.a_8,null)
D.air=new A.u(1,0.8980392156862745,0.39215686274509803,0.3568627450980392,B.q)
D.aiz=new A.u(1,0.08627450980392157,0.18823529411764706,0.12156862745098039,B.q)
D.bkB=new A.u(1,0.058823529411764705,0.1607843137254902,0.13333333333333333,B.q)
D.bkG=new A.u(1,0.16862745098039217,0.08627450980392157,0.03137254901960784,B.q)
D.bkS=new A.u(1,0.16862745098039217,0.14901960784313725,0.34509803921568627,B.q)
D.bkU=new A.u(1,0.7098039215686275,0.40784313725490196,0.22745098039215686,B.q)
D.bkW=new A.u(1,0.2901960784313726,0.22745098039215686,0.16470588235294117,B.q)
D.bl3=new A.u(1,0.47843137254901963,0.22745098039215686,0.09411764705882353,B.q)
D.lZ=new A.u(1,0.7058823529411765,0.3254901960784314,0.16470588235294117,B.q)
D.bl7=new A.u(0.6666666666666666,0,0,0.06274509803921569,B.q)
D.blc=new A.u(1,0.12156862745098039,0.23921568627450981,0.16862745098039217,B.q)
D.ble=new A.u(1,0.07058823529411765,0.03137254901960784,0.01568627450980392,B.q)
D.blf=new A.u(1,0.3568627450980392,0.4823529411764706,0.6509803921568628,B.q)
D.m_=new A.u(1,0.1803921568627451,0.6078431372549019,0.30980392156862746,B.q)
D.blT=new A.u(1,0.12156862745098039,0.2,0.12549019607843137,B.q)
D.Cy=new A.u(1,0.47843137254901963,0.2901960784313726,0.1411764705882353,B.q)
D.bm1=new A.u(1,0.8862745098039215,0.7529411764705882,0.4392156862745098,B.q)
D.bml=new A.u(1,1,0.9568627450980393,0.8235294117647058,B.q)
D.bmo=new A.u(1,1,0.7764705882352941,0.4196078431372549,B.q)
D.bmu=new A.u(1,0.16470588235294117,0.35294117647058826,0.22745098039215686,B.q)
D.bmD=new A.u(1,0.2901960784313726,0.20784313725490197,0.1568627450980392,B.q)
D.ajf=new A.u(1,0.2901960784313726,0.24705882352941178,0.2901960784313726,B.q)
D.bmK=new A.u(1,0.30980392156862746,0.6392156862745098,0.8901960784313725,B.q)
D.a_A=new A.u(1,0.5411764705882353,0.48627450980392156,0.4,B.q)
D.aji=new A.u(1,0.10196078431372549,0.0784313725490196,0.19607843137254902,B.q)
D.bmV=new A.u(1,0.12941176470588237,0.11764705882352941,0.2901960784313726,B.q)
D.a_C=new A.u(1,0.7490196078431373,0.9019607843137255,1,B.q)
D.bng=new A.u(1,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.aju=new A.u(1,0.12156862745098039,0.07450980392156863,0.043137254901960784,B.q)
D.bnG=new A.u(0.13333333333333333,0.7215686274509804,0.6901960784313725,1,B.q)
D.bnX=new A.u(1,0.043137254901960784,0.043137254901960784,0.12549019607843137,B.q)
D.bom=new A.u(1,1,0.47843137254901963,0.10196078431372549,B.q)
D.box=new A.u(1,0.48627450980392156,0.41568627450980394,0.27450980392156865,B.q)
D.H3=new A.u(1,0.8509803921568627,0.8235294117647058,0.7529411764705882,B.q)
D.boX=new A.u(1,0.8980392156862745,0.8627450980392157,0.7843137254901961,B.q)
D.bp_=new A.u(1,0.10196078431372549,0.16470588235294117,0.22745098039215686,B.q)
D.bp3=new A.u(1,0.23137254901960785,0.13725490196078433,0.0784313725490196,B.q)
D.ajZ=new A.u(1,0.47843137254901963,0.35294117647058826,0.1803921568627451,B.q)
D.bpl=new A.u(1,0.1411764705882353,0.10588235294117647,0.24705882352941178,B.q)
D.bpr=new A.u(1,0.5411764705882353,0.35294117647058826,0.16470588235294117,B.q)
D.bpy=new A.u(1,0.35294117647058826,0.26666666666666666,0.1411764705882353,B.q)
D.ak2=new A.u(1,0.788235294117647,0.5215686274509804,0.16862745098039217,B.q)
D.bpH=new A.u(1,0.2901960784313726,0.2627450980392157,0.3137254901960784,B.q)
D.bqb=new A.u(1,0.6039215686274509,0.47843137254901963,0.33725490196078434,B.q)
D.bqk=new A.u(1,0.16470588235294117,0.11372549019607843,0.10588235294117647,B.q)
D.bqn=new A.u(1,0.4196078431372549,0.30980392156862746,0.2,B.q)
D.bqt=new A.u(1,0.22745098039215686,0.16862745098039217,0.3607843137254902,B.q)
D.akj=new A.u(1,0.7215686274509804,0.7372549019607844,0.8470588235294118,B.q)
D.br9=new A.u(0.3333333333333333,1,0.9529411764705882,0.7686274509803922,B.q)
D.akH=new A.u(1,0.5411764705882353,0.41568627450980394,0.2823529411764706,B.q)
D.bsa=new A.u(1,0.22745098039215686,0.058823529411764705,0.06274509803921569,B.q)
D.akU=new A.u(1,0.9137254901960784,0.8470588235294118,0.7058823529411765,B.q)
D.bsy=new A.u(1,1,0.6039215686274509,0.12156862745098039,B.q)
D.Hh=new A.u(1,0.2901960784313726,0.17254901960784313,0.0784313725490196,B.q)
D.bsE=new A.u(1,0.7215686274509804,0.7372549019607844,0.7843137254901961,B.q)
D.bsO=new A.u(1,0.16470588235294117,0.17254901960784313,0.41568627450980394,B.q)
D.bsQ=new A.u(1,0.35294117647058826,0.12156862745098039,0.12156862745098039,B.q)
D.akY=new A.u(1,0.22745098039215686,0.35294117647058826,0.20392156862745098,B.q)
D.bt8=new A.u(1,0.08627450980392157,0.2196078431372549,0.12156862745098039,B.q)
D.bta=new A.u(1,0.09411764705882353,0.08627450980392157,0.2196078431372549,B.q)
D.btd=new A.u(1,0.9607843137254902,0.9411764705882353,0.8784313725490196,B.q)
D.al5=new A.u(1,0.10196078431372549,0.06274509803921569,0.09411764705882353,B.q)
D.a0k=new A.u(1,0.10196078431372549,0.058823529411764705,0.03137254901960784,B.q)
D.btC=new A.u(1,0.5411764705882353,0.41568627450980394,0.2196078431372549,B.q)
D.bu_=new A.u(1,1,0.7058823529411765,0.32941176470588235,B.q)
D.bu4=new A.u(1,0.9568627450980393,1,0.6901960784313725,B.q)
D.alh=new A.u(1,1,0.5411764705882353,0.11764705882352941,B.q)
D.bub=new A.u(1,0.4196078431372549,0.2901960784313726,0.22745098039215686,B.q)
D.a0p=new A.u(1,0.7058823529411765,0.47058823529411764,0.22745098039215686,B.q)
D.buy=new A.u(1,0.4196078431372549,0.35294117647058826,0.22745098039215686,B.q)
D.buz=new A.u(1,0.9098039215686274,0.9333333333333333,0.9607843137254902,B.q)
D.Hq=new A.u(1,0.47843137254901963,0.24313725490196078,0.11372549019607843,B.q)
D.bvm=new A.u(1,0.2901960784313726,0.22745098039215686,0.11764705882352941,B.q)
D.bvX=new A.u(1,0.1843137254901961,0.36470588235294116,0.22745098039215686,B.q)
D.bw2=new A.u(1,1,0.7686274509803922,0.4196078431372549,B.q)
D.bw6=new A.u(0,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.r4=new A.u(1,1,0.9529411764705882,0.8627450980392157,B.q)
D.bwi=new A.u(1,0.8980392156862745,0.25882352941176473,0.10588235294117647,B.q)
D.bwm=new A.u(1,0.08235294117647059,0.11372549019607843,0.16862745098039217,B.q)
D.bws=new A.u(0.4,1,0.9450980392156862,0.7215686274509804,B.q)
D.bwu=new A.u(1,0.4196078431372549,0.2901960784313726,0.16470588235294117,B.q)
D.am3=new A.u(1,0.7098039215686275,0.396078431372549,0.11372549019607843,B.q)
D.am7=new A.u(1,0.8509803921568627,0.6980392156862745,0.4196078431372549,B.q)
D.Hw=new A.u(1,0.5411764705882353,0.35294117647058826,0.2,B.q)
D.a0L=new A.u(0.13333333333333333,0.7215686274509804,0.6039215686274509,0.35294117647058826,B.q)
D.amg=new A.u(1,0.3568627450980392,0.22745098039215686,0.13333333333333333,B.q)
D.bxJ=new A.u(1,0.23137254901960785,0.16470588235294117,0.4196078431372549,B.q)
D.by_=new A.u(1,1,0.6039215686274509,0.1803921568627451,B.q)
D.byt=new A.u(1,1,0.9411764705882353,0.6274509803921569,B.q)
D.byC=new A.u(1,0.788235294117647,0.6274509803921569,0.30980392156862746,B.q)
D.amH=new A.u(1,0.8470588235294118,0.796078431372549,0.6901960784313725,B.q)
D.a0X=new A.u(1,0.4196078431372549,0.35294117647058826,0.34509803921568627,B.q)
D.byO=new A.u(1,0.4196078431372549,0.2901960784313726,0.2196078431372549,B.q)
D.bz3=new A.u(1,0.34509803921568627,0.3764705882352941,0.43137254901960786,B.q)
D.a12=new A.u(1,0.22745098039215686,0.16470588235294117,0.13333333333333333,B.q)
D.bzl=new A.u(1,0.8509803921568627,0.7843137254901961,0.6274509803921569,B.q)
D.bzC=new A.u(1,0.5450980392156862,0.17254901960784313,0.23137254901960785,B.q)
D.a16=new A.u(1,0.06666666666666667,0.058823529411764705,0.16470588235294117,B.q)
D.bzH=new A.u(1,0.8509803921568627,0.3843137254901961,0.3568627450980392,B.q)
D.an0=new A.u(1,1,0.9098039215686274,0.6901960784313725,B.q)
D.an2=new A.u(1,0.3568627450980392,0.22745098039215686,0.07058823529411765,B.q)
D.bA_=new A.u(1,0.8509803921568627,0.7607843137254902,0.611764705882353,B.q)
D.an9=new A.u(1,0.10196078431372549,0.1411764705882353,0.2,B.q)
D.bAv=new A.u(1,0.9019607843137255,0.8117647058823529,0.6274509803921569,B.q)
D.bAz=new A.u(1,0.5411764705882353,0.47843137254901963,0.4,B.q)
D.bAG=new A.u(1,0.8509803921568627,1,0.41568627450980394,B.q)
D.bAP=new A.u(1,0.10196078431372549,0.10196078431372549,0.12156862745098039,B.q)
D.bAY=new A.u(1,0.29411764705882354,0.4196078431372549,0.47843137254901963,B.q)
D.bBA=new A.u(1,0.8980392156862745,0.7529411764705882,0.47843137254901963,B.q)
D.bC6=new A.u(1,0.9607843137254902,0.8705882352941177,0.7019607843137254,B.q)
D.h5w=new A.D("None \u2014 root ancestor",null,null,null,null,null,null,null,null,null,null,null)
D.bFC=new A.eT(null,D.h5w,B.fn,null,x.A)
D.heV=new A.D("None",null,null,null,null,null,null,null,null,null,null,null)
D.bFE=new A.eT(null,D.heV,B.fn,null,x.A)
D.bGb=new A.bh(38e5)
D.bGU=new A.iR(0,10,0,10)
D.bHe=new A.iR(0,4,0,4)
D.bHh=new A.Q(0,4,5,0)
D.bHx=new A.Q(10,10,14,10)
D.bHI=new A.iR(10,4,10,4)
D.bHR=new A.iR(10,8,10,8)
D.bHS=new A.Q(10,8,8,8)
D.bIn=new A.Q(12,6,12,2)
D.bIG=new A.Q(14,0,14,6)
D.bIK=new A.Q(14,10,6,6)
D.bIL=new A.Q(14,12,14,0)
D.bIP=new A.Q(14,12,14,8)
D.bIS=new A.Q(14,12,8,14)
D.bIW=new A.iR(14,14,14,14)
D.bJe=new A.Q(14,6,14,40)
D.bJh=new A.Q(14,8,14,30)
D.bJF=new A.Q(16,2,16,10)
D.bJQ=new A.Q(16,6,16,30)
D.bJS=new A.Q(16,6,16,8)
D.bK7=new A.Q(18,10,18,4)
D.bK9=new A.Q(18,12,18,0)
D.bKg=new A.Q(18,14,12,4)
D.apF=new A.Q(18,16,18,8)
D.bKy=new A.Q(18,20,18,22)
D.bKD=new A.Q(18,30,18,30)
D.bKV=new A.Q(20,10,12,20)
D.bKY=new A.Q(20,11,20,11)
D.bL9=new A.Q(20,18,16,18)
D.bLb=new A.Q(20,18,20,6)
D.bM_=new A.Q(24,32,24,28)
D.bM0=new A.Q(24,36,24,32)
D.bM3=new A.Q(26,26,24,14)
D.bMh=new A.Q(2,4,2,8)
D.bMl=new A.Q(30,0,30,0)
D.bMw=new A.Q(38,22,22,22)
D.aq5=new A.Q(40,24,24,24)
D.bMy=new A.iR(40,40,40,40)
D.bMA=new A.Q(46,30,30,30)
D.bN2=new A.Q(56,40,40,40)
D.bN5=new A.Q(1.25,1.25,1.25,1.25)
D.bN6=new A.Q(60,0,60,0)
D.bNa=new A.Q(6,14,6,16)
D.bNd=new A.Q(6,4,12,0)
D.bNh=new A.Q(6,6,10,2)
D.bNp=new A.iR(7,3,7,3)
D.bNV=new A.Q(5,1.5,5,1.5)
D.bO5=new A.Q(6,2.5,6,2.5)
D.hnj=new A.D("Family Games",null,B.jt,null,null,null,null,null,null,null,null,null)
D.h45=new A.D("Quizzes, stories by the fire and tests made from the people in this tree. Win Family Stars.",null,B.XG,null,null,null,null,null,null,null,null,null)
D.cQC=w([D.hnj,D.h45],x.p)
D.bD5=new A.fv(B.ah,B.e,B.i,B.B,null,B.p,null,0,D.cQC,null)
D.bOw=new A.bu(1,B.b9,D.bD5,null)
D.hrO=new A.D("Signature",null,B.nH,null,null,null,null,null,null,null,null,null)
D.bOz=new A.bu(1,B.b9,D.hrO,null)
D.hjJ=new A.D("MADE BY THE ONE WHO PLANTED THE TREE",null,U.uF,null,null,null,null,null,null,null,null,null)
D.bP6=new A.bu(1,B.b9,D.hjJ,null)
D.hoP=new A.D("Tell the AI what to fix",null,B.dv,null,null,null,null,null,null,null,null,null)
D.bPo=new A.bu(1,B.b9,D.hoP,null)
D.hqS=new A.D("Worksheets",null,B.b_v,null,null,null,null,null,null,null,null,null)
D.fZC=new A.H(!0,E.aiY,null,null,null,null,13,B.cD,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hpG=new A.D("Track your project spending",null,D.fZC,null,null,null,null,null,null,null,null,null)
D.dfR=w([D.hqS,B.at,D.hpG],x.p)
D.bCJ=new A.fv(B.ah,B.e,B.i,B.B,null,B.p,null,0,D.dfR,null)
D.bPu=new A.bu(1,B.b9,D.bCJ,null)
D.fUg=new A.H(!0,E.kJ,null,null,null,null,18,B.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h4F=new A.D("FAMILY LIBRARY",null,D.fUg,null,null,null,null,null,null,null,null,null)
D.bPM=new A.bu(1,B.b9,D.h4F,null)
D.Qk=new C.J5("leather","","",0,"gold",25,"middle","double","leather","",!0,"classic")
D.xn=new C.J6(0,"male")
D.p5=new C.J6(1,"female")
D.zV=new C.J6(2,"unknown")
D.vt=new C.ao8(0,"owner")
D.Ql=new C.ao8(1,"editor")
D.lg=new C.ao8(2,"viewer")
D.as7=new A.a_(61199,"MaterialIcons",!1)
D.bVd=new A.a_(61504,"MaterialIcons",!1)
D.bVe=new A.a_(61505,"MaterialIcons",!1)
D.bVh=new A.a_(61587,"MaterialIcons",!1)
D.bWm=new A.a_(63034,"MaterialIcons",!0)
D.bWF=new A.a_(63153,"MaterialIcons",!1)
D.bXa=new A.a_(63429,"MaterialIcons",!1)
D.aui=new A.a_(984520,"MaterialIcons",!1)
D.bVT=new A.a_(62776,"MaterialIcons",!1)
D.bZG=new A.ae(D.bVT,26,B.b8,null,null,null)
D.bU6=new A.a_(57648,"MaterialIcons",!1)
D.c_1=new A.ae(D.bU6,14,B.c,null,null,null)
D.c_j=new A.ae(B.Iv,17,null,null,null,null)
D.c_q=new A.ae(B.QS,null,B.bW,null,null,null)
D.c_R=new A.ae(E.a4N,null,null,null,null,null)
D.c_U=new A.ae(B.jo,18,E.kJ,null,null,null)
D.a4x=new A.a_(62044,"MaterialIcons",!1)
D.c0_=new A.ae(D.a4x,null,B.aZ,null,null,null)
D.c06=new A.ae(B.A7,18,B.c,null,null,null)
D.c0O=new A.ae(B.ec,16,null,null,null,null)
D.c0W=new A.ae(D.a4x,32,B.aZ,null,null,null)
D.c1f=new A.ae(E.as8,18,B.cZ,null,null,null)
D.c2n=new A.ae(B.IG,22,B.aC,null,null,null)
D.c2C=new A.ae(B.ec,22,B.b8,null,null,null)
D.c2P=new A.ae(Y.a4C,22,B.c,null,null,null)
D.c2W=new A.ae(B.vC,52,B.c,null,null,null)
D.c35=new A.ae(B.IG,30,B.aC,null,null,null)
D.c3r=new A.ae(B.ID,null,B.c,null,null,null)
D.av2=new A.ae(B.vN,22,B.c,null,null,null)
D.c3A=new A.ae(B.ec,17,null,null,null,null)
D.c3Z=new A.ae(B.xz,26,B.cZ,null,null,null)
D.c4L=new A.ae(B.a5_,16,null,null,null,null)
D.c5x=new A.ae(B.vC,24,B.c,null,null,null)
D.c5D=new A.ae(B.QQ,20,B.uf,null,null,null)
D.c5J=new A.ae(B.Iu,null,B.bW,null,null,null)
D.c5S=new A.ae(B.jo,18,B.c,null,null,null)
D.c7s=new A.ae(B.es,16,B.ab,null,null,null)
D.c7E=new A.ae(D.a4x,20,B.aZ,null,null,null)
D.avu=new A.ae(B.h6,20,null,null,null,null)
D.c8d=new A.ae(B.cE,18,D.l9,null,null,null)
D.c8v=new A.ae(B.Ak,28,B.c,null,null,null)
D.c8H=new A.ae(B.QE,null,B.fs,null,null,null)
D.c90=new A.ae(B.Ak,24,B.c,null,null,null)
D.c9t=new A.ae(B.vC,null,B.aZ,null,null,null)
D.c9u=new A.ae(B.jH,20,B.cZ,null,null,null)
D.c9Q=new A.ae(B.Iv,16,null,null,null,null)
D.cbo=new A.ee(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B.jE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.f_,!0,null,null,null,null)
D.awf=new C.a8a(10,null)
D.cbV=new C.a8a(12,null)
D.cbW=new C.a8a(14,null)
D.dyF=w([B.bv,B.aZ,B.fC,B.b8],x.O)
D.cd5=new A.a7(B.ax,B.aD,B.w,D.dyF,null,null)
D.bv8=new A.u(1,0.5411764705882353,0.35294117647058826,0.16862745098039217,B.q)
D.bBH=new A.u(1,0.23137254901960785,0.13725490196078433,0.07058823529411765,B.q)
D.dbQ=w([D.bv8,D.bBH],x.O)
D.cdi=new A.a7(B.aY,B.b2,B.w,D.dbQ,null,null)
D.drR=w([B.fp,B.hd,B.fC],x.O)
D.cdo=new A.a7(B.ax,B.aD,B.w,D.drR,null,null)
D.alT=new A.u(1,0.16470588235294117,0.09019607843137255,0.047058823529411764,B.q)
D.blg=new A.u(1,0.08627450980392157,0.043137254901960784,0.0196078431372549,B.q)
D.dek=w([D.alT,D.blg],x.O)
D.ce0=new A.a7(B.aY,B.b2,B.w,D.dek,null,null)
D.bpc=new A.u(1,0.2901960784313726,0.16470588235294117,0.08235294117647059,B.q)
D.aFD=w([D.bpc,D.alT],x.O)
D.cej=new A.a7(B.ax,B.aD,B.w,D.aFD,null,null)
D.akz=new A.u(1,0.6039215686274509,0.3176470588235294,0.1568627450980392,B.q)
D.bs1=new A.u(1,0.35294117647058826,0.16470588235294117,0.07058823529411765,B.q)
D.dqT=w([D.akz,D.bs1],x.O)
D.ceZ=new A.a7(B.a5,B.a9,B.w,D.dqT,null,null)
D.dGC=w([B.bF,B.nY],x.O)
D.cf0=new A.a7(B.aY,B.b2,B.w,D.dGC,null,null)
D.bv3=new A.u(1,0.9137254901960784,0.8509803921568627,0.7019607843137254,B.q)
D.dHE=w([D.bv3,D.l9,D.l9,K.OO],x.O)
D.dKx=w([0,0.07,0.9,1],x.n)
D.cfv=new A.a7(B.a5,B.a9,B.w,D.dHE,D.dKx,null)
D.cfE=new A.a7(B.ax,B.aD,B.w,B.UN,null,null)
D.d9b=w([B.aB,D.lZ],x.O)
D.cfH=new A.a7(B.a5,B.a9,B.w,D.d9b,null,null)
D.dG8=w([B.b8,B.aZ,B.bW],x.O)
D.cgM=new A.a7(B.ax,B.aD,B.w,D.dG8,null,null)
D.clb=w([10,20,30],x.t)
D.cve=w([-1,-0.4,0.3,1],x.n)
D.cCO=w([B.bv,B.b8,B.fp],x.O)
D.cCW=w([B.bj,B.aB,B.kI],x.O)
D.cCZ=w(["\xd7","\xf7","100","0","\u221e","%"],x.s)
D.cDI=w([30,140,262,360],x.n)
D.btj=new A.u(1,0.07058823529411765,0.20784313725490197,0.1803921568627451,B.q)
D.cJk=w([D.btj,E.alr],x.O)
D.eGG=new A.m(1,2)
D.fC0=new A.d1(B.bc,D.eGG,3)
D.aCs=w([D.fC0],x.F)
D.cQV=w([B.hp,B.ci,B.fB],x.O)
D.cTM=w([B.bQ,B.bw,B.bt],x.O)
D.bQC=new C.vg("classic","Classic leather","Gold-edged brown leather",D.aFD,E.kJ,E.kJ,"\u2766",B.K,!0,!1,!1,!1)
D.bkl=new A.u(1,0.23137254901960785,0.12156862745098039,0.054901960784313725,B.q)
D.bAl=new A.u(1,0.10980392156862745,0.058823529411764705,0.027450980392156862,B.q)
D.dhN=w([D.bkl,D.bAl],x.O)
D.alu=new A.u(1,0.9490196078431372,0.8235294117647058,0.47843137254901963,B.q)
D.bQx=new C.vg("ornate","Ornate gold","Double gold border and flourishes",D.dhN,D.alu,D.alu,"\u2726",B.K,!0,!0,!0,!1)
D.boI=new A.u(1,0.9647058823529412,0.9137254901960784,0.7843137254901961,B.q)
D.bvR=new A.u(1,0.9019607843137255,0.8274509803921568,0.6392156862745098,B.q)
D.d7S=w([D.boI,D.bvR],x.O)
D.bQw=new C.vg("parchment","Parchment","Old paper with dark ink",D.d7S,D.Hq,L.jk,"\u2767",B.K,!0,!1,!1,!0)
D.aiB=new A.u(1,0.984313725490196,0.9686274509803922,0.9333333333333333,B.q)
D.byq=new A.u(1,0.9450980392156862,0.9176470588235294,0.8588235294117647,B.q)
D.dE_=w([D.aiB,D.byq],x.O)
D.bsL=new A.u(1,0.6039215686274509,0.5607843137254902,0.47058823529411764,B.q)
D.bxD=new A.u(1,0.16862745098039217,0.16862745098039217,0.16862745098039217,B.q)
D.bQz=new C.vg("minimal","Clean paper","Plain and elegant, like a printed book",D.dE_,D.bsL,D.bxD,"",B.K,!0,!0,!1,!0)
D.bQB=new C.vg("midnight","Midnight","Deep blue with silver stars",I.aFX,B.cG,B.cm,"\u2727",B.K,!0,!0,!1,!1)
D.bQv=new C.vg("emerald","Emerald library","Green cloth, title on the left",W.aCT,E.kJ,B.he,"\u25c6",B.aU,!0,!1,!1,!1)
D.byX=new A.u(1,0.24705882352941178,0.0392156862745098,0.0392156862745098,B.q)
D.dBR=w([B.eK,D.byX],x.O)
D.bua=new A.u(1,0.9411764705882353,0.6588235294117647,0.7215686274509804,B.q)
D.bvr=new A.u(1,0.9882352941176471,0.9058823529411765,0.9254901960784314,B.q)
D.bQA=new C.vg("rose","Rose vintage","Burgundy with rose-gold lettering",D.dBR,D.bua,D.bvr,"\u2740",B.K,!0,!1,!0,!1)
D.dHe=w([B.cu,F.nl],x.O)
D.bQy=new C.vg("modern","Modern","Dark, bold, left-aligned",D.dHe,B.aH,B.c,"",B.aU,!1,!0,!1,!1)
D.a6Z=w([D.bQC,D.bQx,D.bQw,D.bQz,D.bQB,D.bQv,D.bQA,D.bQy],A.as("N<vg>"))
D.cWQ=w(["Nairobi","Lagos","Accra","Kampala","Dar es Salaam","Kigali","Addis Ababa","Dakar"],x.s)
D.dH0=w(["I am because we are","Good morning","Big river","Come and eat"],x.s)
D.bQN=new C.lT('What does "Ubuntu" mean?',D.dH0,0,"Ubuntu means a person is a person through other people.","Listen, children. Ubuntu is an old word: I am because we are. Nobody grows alone.","culture",20)
D.d9Z=w(["Bibi","Babu","Dada","Kaka"],x.s)
D.bQQ=new C.lT("In Swahili, what do we call a grandmother?",D.d9Z,0,"Bibi is grandmother. Babu is grandfather.","Your grandmother is Bibi, and your grandfather is Babu. Say it with respect.","culture",20)
D.d9P=w(["Babu","Mama","Baba","Dada"],x.s)
D.bQL=new C.lT("In Swahili, what do we call a grandfather?",D.d9P,0,"Babu is grandfather.","Babu is the grandfather, the one who keeps the old stories.","culture",20)
D.dbl=w(["Dada","Kaka","Bibi","Mtoto"],x.s)
D.bQP=new C.lT("What is a sister called in Swahili?",D.dbl,0,"Dada is sister. Kaka is brother.","A sister is Dada and a brother is Kaka. Brothers and sisters carry each other.","culture",20)
D.dh9=w(["Kaka","Dada","Babu","Mzee"],x.s)
D.bQM=new C.lT("What is a brother called in Swahili?",D.dh9,0,"Kaka is brother.","A brother is Kaka. Look after your Kaka and your Dada.","culture",20)
D.d9O=w(["Baba","Mama","Bibi","Kaka"],x.s)
D.bQX=new C.lT("Which word means father in Swahili?",D.d9O,0,"Baba is father and Mama is mother.","Baba is father and Mama is mother. They are the roots of the home.","culture",20)
D.dIh=w(["Unity is strength","Rain is coming","The market is open","The night is long"],x.s)
D.bQW=new C.lT('"Umoja ni nguvu" means...',D.dIh,0,"Together we are strong.","Umoja ni nguvu: unity is strength. One stick breaks, but a bundle of sticks does not.","culture",20)
D.dEN=w(["Little by little fills the measure","Big rivers need bridges","Cows love green grass","Fire needs wood"],x.s)
D.bQY=new C.lT('"Haba na haba hujaza kibaba" teaches us...',D.dEN,0,"Small steps add up to great things.","Haba na haba hujaza kibaba: little by little fills the measure. Patience builds a family.","culture",20)
D.deu=w(["Everyone helps to raise the children","Villages must be big","Children build houses","Only parents teach"],x.s)
D.bQV=new C.lT('The African saying "It takes a village to raise a child" means...',D.deu,0,"Aunts, uncles, elders and neighbours all help.","It takes a whole village to raise a child. Aunties, uncles, elders and neighbours all teach.","culture",20)
D.dIA=w(["The elders","The market","The river","The drum"],x.s)
D.bQR=new C.lT("Who is the traditional keeper of the family stories?",D.dIA,0,"Elders hold the memory of the family.","The elders are a library that walks. When an elder is gone, a library burns, so we listen while we can.","culture",20)
D.d0a=w(["To share stories and wisdom","To race each other","To hide from the sun","To count cows"],x.s)
D.bQO=new C.lT("Why do families sit round the fire at night?",D.d0a,0,"The fire is where the old teach the young.","At night we sit round the fire. The flames are warm, and the stories are warmer.","culture",20)
D.dHg=w(["Let us all pull together","A kind of fish","A long road","A rain dance"],x.s)
D.bQT=new C.lT('What does "Harambee" mean?',D.dHg,0,"Harambee: everyone pulls together.","Harambee! It means let us all pull together, like many hands on one rope.","culture",20)
D.dkw=w(["An elder","A baby","A market","A cow"],x.s)
D.bQS=new C.lT('"Mzee" is a respectful word for...',D.dkw,0,"We honour our Mzee.","Mzee is how we greet an elder with honour. We bow our heads and listen.","culture",20)
D.dBG=w(["Respect for an elder","Hunger","Sleepiness","A race"],x.s)
D.bQU=new C.lT('What does "Shikamoo" show?',D.dBG,0,"Children greet elders with Shikamoo, and the elder answers Marahaba.","Shikamoo is how a child greets an elder, and the elder says Marahaba. Respect travels both ways.","culture",20)
D.aCO=w([D.bQN,D.bQQ,D.bQL,D.bQP,D.bQM,D.bQX,D.bQW,D.bQY,D.bQV,D.bQR,D.bQO,D.bQT,D.bQS,D.bQU],x.J)
D.d4F=w([90,360],x.n)
D.d7n=w([B.bW,B.bq],x.O)
D.buR=new A.u(1,0.9372549019607843,0.9647058823529412,0.9372549019607843,B.q)
D.d87=w([D.aiB,D.buR],x.O)
D.d8U=w([-1,-0.3,0.4,1],x.n)
D.d9V=w([0,0.45,0.72,0.92,1],x.n)
D.boE=new A.u(1,0.054901960784313725,0.10196078431372549,0.09019607843137255,B.q)
D.dai=w([D.boE,B.bA],x.O)
D.bmg=new A.u(1,0.4196078431372549,0.1803921568627451,0.37254901960784315,B.q)
D.anj=new A.u(1,0.8784313725490196,0.5411764705882353,0.27058823529411763,B.q)
D.daZ=w([B.dD,D.bmg,D.anj],x.O)
D.dca=w([B.be,B.fA,B.pS],x.O)
D.bpe=new A.u(1,0.23137254901960785,0.16862745098039217,0.20392156862745098,B.q)
D.bxv=new A.u(1,0.22745098039215686,0.1568627450980392,0.1411764705882353,B.q)
D.blX=new A.u(1,0.1411764705882353,0.09019607843137255,0.0784313725490196,B.q)
D.dcg=w([D.bpe,D.bxv,D.blX],x.O)
D.dcE=w(["Rewrite the whole book in natural, professional Swahili","Correct the spelling in the whole book",'Change the word "tree" to the right Swahili word',"Use simple words everyone understands","Make every page a little shorter"],x.s)
D.dcO=w(["Really, Babu?","Eh! I did not know that.","Tell us more!","Wow...","Mmm, I see.","Ooh, that is a good one."],x.s)
D.hXg=new C.afD(78,424,48,44,56)
D.hXe=new C.afD(214,396,34,34,42)
D.hXf=new C.afD(442,452,56,50,64)
D.aDM=w([D.hXg,D.hXe,D.hXf],A.as("N<afD>"))
D.ddo=w(["Farmer","Teacher","Nurse","Driver","Builder","Trader","Doctor","Tailor"],x.s)
D.bl9=new A.u(1,0.4196078431372549,0.19607843137254902,0.08627450980392157,B.q)
D.br8=new A.u(1,0.2901960784313726,0.13333333333333333,0.06274509803921569,B.q)
D.dKt=w([D.akz,D.bl9,D.br8],x.O)
D.bQD=new C.vh("leather","Leather",D.dKt,"vintage")
D.dlC=w([B.di,B.Hf,Ad.a_Q],x.O)
D.bQK=new C.vh("midnight","Midnight",D.dlC,"starry")
D.dcb=w([B.eu,B.em,B.lC],x.O)
D.bQJ=new C.vh("forest","Forest",D.dcb,"story")
D.dMN=w([B.ev,B.eK,B.kL],x.O)
D.bQG=new C.vh("burgundy","Burgundy",D.dMN,"royal")
D.cTh=w([B.aB,B.ne,B.nO],x.O)
D.bQH=new C.vh("royal","Royal",D.cTh,"royal")
D.df3=w([B.bw,B.cu,F.nl],x.O)
D.bQE=new C.vh("charcoal","Charcoal",D.df3,"geo")
D.dKC=w([B.cj,B.e2,B.wZ],x.O)
D.bQI=new C.vh("sunset","Sunset",D.dKC,"sunset")
D.dLp=w([B.fA,B.zc,B.a_U],x.O)
D.bQF=new C.vh("ocean","Ocean",D.dLp,"band")
D.AO=w([D.bQD,D.bQK,D.bQJ,D.bQG,D.bQH,D.bQE,D.bQI,D.bQF],A.as("N<vh>"))
D.dfD=w(["classic","ornate","parchment","minimal","midnight","emerald","rose","modern"],x.s)
D.dgm=w([B.ao,B.aM,B.a_],x.O)
D.dhU=w([B.eK,B.em,B.di,B.j2,B.ze,B.cZ,B.kj,B.cU,B.df],x.O)
D.dhV=w(["Make the cover dark blue with silver letters","Put the title at the top and make it bigger","Use a star sky and a heart picture","Add our family name under the title"],x.s)
D.fC1=new A.d1(B.dI,B.dQ,8)
D.di6=w([D.fC1],x.F)
D.djq=w([B.c9,B.e2,B.kf],x.O)
D.bn9=new A.u(1,0.0196078431372549,0.03137254901960784,0.12156862745098039,B.q)
D.brr=new A.u(1,0.22745098039215686,0.16470588235294117,0.3843137254901961,B.q)
D.bvM=new A.u(1,0.5411764705882353,0.2901960784313726,0.3686274509803922,B.q)
D.djI=w([D.bn9,G.am0,D.brr,D.bvM,D.anj],x.O)
D.dk1=w(["each","pcs","boxes","bags","hours","days","sq ft","gallons","lbs","ft","other"],x.s)
D.dki=w(["Yes! \ud83c\udf89","Hongera!","We did it!","Eeh, well done!"],x.s)
D.bkx=new A.u(1,0.8509803921568627,0.6431372549019608,0.2549019607843137,B.q)
D.bqK=new A.u(1,0.5411764705882353,0.35294117647058826,0.11764705882352941,B.q)
D.dkQ=w([D.bkx,D.ak2,D.bqK],x.O)
D.dlx=w([B.c9,B.hN],x.O)
D.dlD=w([G.nR,B.iv,G.aiN,B.d0],x.O)
D.dnl=w([B.d0,G.nR,B.iv,D.m_,B.d0],x.O)
D.do4=w([B.aQ,B.CQ,B.z2],x.O)
D.f3C=new A.y(-0.65,0.6)
D.fh9=new A.y(-0.2,0.95)
D.fis=new A.y(0.25,0.95)
D.f7c=new A.y(0.7,0.6)
D.fj3=new A.y(1,0.1)
D.doX=w([An.WA,D.f3C,D.fh9,D.fis,D.f7c,D.fj3],x.G)
D.btD=new A.u(1,0.5411764705882353,0.35294117647058826,0.2823529411764706,B.q)
D.bAc=new A.u(1,0.4196078431372549,0.25098039215686274,0.20392156862745098,B.q)
D.boc=new A.u(1,0.24705882352941178,0.1450980392156863,0.18823529411764706,B.q)
D.dp3=w([D.btD,D.bAc,D.boc],x.O)
D.dp9=w([B.bO,B.bZ,B.dJ,B.aQ],x.O)
D.dpI=w([B.i0,B.cj,B.v2],x.O)
D.dq7=w(["kahoot","fire","catch","plant","who","journey","lineup","school"],x.s)
D.dqk=w([B.fp,B.cZ],x.O)
D.bvc=new A.u(1,0.1411764705882353,0.2980392156862745,0.21176470588235294,B.q)
D.dqO=w([D.bvc,D.aiz],x.O)
D.dr_=w([B.cY,B.fR,B.h2],x.O)
D.drc=w([B.aH,B.bq,B.di],x.O)
D.drO=w([B.el,B.dq,B.em],x.O)
D.dsc=w([B.dW,B.di,B.Hf],x.O)
D.dsg=w([B.by,B.nb,B.df],x.O)
D.dsy=w(["\ud83e\udd47","\ud83e\udd48","\ud83e\udd49"],x.s)
D.bup=new A.u(1,0.6352941176470588,0.4745098039215686,0.24313725490196078,B.q)
D.bsu=new A.u(1,0.27450980392156865,0.20392156862745098,0.12156862745098039,B.q)
D.dsV=w([D.bup,D.ajZ,D.bsu],x.O)
D.dtO=w(["7","3","+","42","\u03c0","\u2211"],x.s)
D.duY=w([1,0,7,6,3,2],x.t)
D.a80=w(["leather","linen","plain","stars","rays"],x.s)
D.dv9=w([0.5,2,3.6],x.n)
D.dvL=w(["Pole, child. Listen again:","Do not worry. Even elders learn twice:","Eh, so close! Remember:"],x.s)
D.bYU=new A.a_(983781,"MaterialIcons",!1)
D.aFh=w([B.QS,B.hS,B.kT,B.ij,F.auq,B.IS,B.ru,D.bYU,I.au3,B.E8,B.rz,B.ma],A.as("N<a_>"))
D.a84=w(["double","single","corners","none"],x.s)
D.bQs=new C.A6("Little Seed","\ud83c\udf31",0)
D.bQu=new C.A6("Young Listener","\ud83d\udc42",40)
D.bQt=new C.A6("Storyteller","\ud83e\ude98",120)
D.bQr=new C.A6("Village Pride","\ud83c\udfe1",300)
D.bQp=new C.A6("Keeper of Roots","\ud83c\udf33",700)
D.bQq=new C.A6("Elder of the Fire","\ud83d\udd25",1500)
D.aFj=w([D.bQs,D.bQu,D.bQt,D.bQr,D.bQp,D.bQq],A.as("N<A6>"))
D.dx4=w([B.d1,B.bl,B.cU],x.O)
D.dxm=w([],x.C)
D.EJ=w([],x.u)
D.aPE=new A.m(225,528)
D.f5j=new A.y(D.aPE,1)
D.eHr=new A.m(350,548)
D.fc_=new A.y(D.eHr,0.95)
D.aPy=new A.m(158,656)
D.fbT=new A.y(D.aPy,1.12)
D.eIe=new A.m(92,544)
D.f0I=new A.y(D.eIe,0.93)
D.eHu=new A.m(398,614)
D.f7A=new A.y(D.eHu,1.04)
D.eHi=new A.m(318,662)
D.eWS=new A.y(D.eHi,1.1)
D.a8c=w([D.f5j,D.fc_,D.fbT,D.f0I,D.f7A,D.eWS],A.as("N<+(m,F)>"))
D.dzB=w(["Vizuri sana! That is very good.","Hongera! Congratulations, my child.","Safi! You listened well.","Asante, child. The fire is proud of you."],x.s)
D.dAb=w(["\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe","\ud83d\udc69\ud83c\udfff","\ud83d\udc69\ud83c\udffd","\ud83d\udc69\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb3","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb3","\ud83e\uddd5","\ud83d\udc69\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc69\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dBk=w([B.d0,G.nR,B.iv,D.m_,B.d0,B.iv],x.O)
D.dCP=w([B.as,B.fR,B.j2],x.O)
D.dDe=w([-17,17],x.n)
D.dDy=w([-70,58],x.n)
D.dDA=w([-70,-30,20],x.n)
D.dEK=w([B.by,B.nb,B.a0Y],x.O)
D.dF2=w(["\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe","\ud83d\udc68\ud83c\udfff","\ud83d\udc68\ud83c\udffd","\ud83e\uddd4\u200d\u2642\ufe0f","\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc68\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.e1_=new C.mr("construction","Construction","Jobsite & builds",B.ry)
D.e16=new C.mr("house","Home Build","Houses & rooms",B.vE)
D.e0X=new C.mr("grocery","Grocery","Store & pantry",B.a5u)
D.e0W=new C.mr("calculator","Calculations","Math & estimates",B.QZ)
D.e14=new C.mr("lumber","Materials","Lumber & supplies",B.IP)
D.e0T=new C.mr("kitchen","Kitchen","Remodel & meals",A3.Rl)
D.bYR=new A.a_(983756,"MaterialIcons",!1)
D.e0Y=new C.mr("landscape","Landscaping","Yard & garden",D.bYR)
D.e0S=new C.mr("plumbing","Plumbing","Pipes & water",B.qi)
D.e17=new C.mr("electrical","Electrical","Wiring & power",B.fU)
D.e0Q=new C.mr("store","Retail Shop","Daily business",B.kr)
D.e0R=new C.mr("paint_remodel","Paint & Remodel","Colors & walls",A3.Rg)
D.bYb=new A.a_(983311,"MaterialIcons",!1)
D.e13=new C.mr("roofing","Roofing","Roofs & exteriors",D.bYb)
D.bZ3=new A.a_(983986,"MaterialIcons",!1)
D.e0P=new C.mr("warehouse","Warehouse","Storage & stock",D.bZ3)
D.e11=new C.mr("vehicles","Vehicles","Fleet & transport",B.E4)
D.bVV=new A.a_(62785,"MaterialIcons",!1)
D.e0V=new C.mr("farm","Farm","Crops & livestock",D.bVV)
D.e0U=new C.mr("restaurant","Restaurant","Food & catering",B.vL)
D.e10=new C.mr("tools","Tools","Workshop gear",B.E0)
D.e15=new C.mr("wallet","Cash & Wallet","Quick spending",B.jH)
D.e12=new C.mr("concrete","Concrete","Foundation work",F.at7)
D.e0Z=new C.mr("blueprint","Blueprint","Plans & design",Ar.asF)
D.a8C=w([D.e1_,D.e16,D.e0X,D.e0W,D.e14,D.e0T,D.e0Y,D.e0S,D.e17,D.e0Q,D.e0R,D.e13,D.e0P,D.e11,D.e0V,D.e0U,D.e10,D.e15,D.e12,D.e0Z],A.as("N<mr>"))
D.dFK=w([B.bu,B.bl],x.O)
D.dGD=w([B.iK,B.oL,B.e9],x.O)
D.akN=new A.u(1,0.8862745098039215,0.10588235294117647,0.23529411764705882,B.q)
D.alN=new A.u(1,0.07450980392156863,0.40784313725490196,0.807843137254902,B.q)
D.bsP=new A.u(1,0.8470588235294118,0.6196078431372549,0,B.q)
D.bk1=new A.u(1,0.14901960784313725,0.5372549019607843,0.047058823529411764,B.q)
D.aGv=w([D.akN,D.alN,D.bsP,D.bk1],x.O)
D.dHV=w(["Oooh!","Pole!","Eh, so close!"],x.s)
D.a8M=w(["top","middle","bottom"],x.s)
D.dJy=w([B.cx,B.bq,B.di],x.O)
D.aGP=w(["\u25b2","\u25c6","\u25cf","\u25a0"],x.s)
D.bdy=new A.ac(0,B.G,B.bc,B.J,14)
D.aGT=w([D.bdy],x.V)
D.brH=new A.u(1,0.22745098039215686,0.18823529411764706,0.25098039215686274,B.q)
D.dKl=w([D.ajf,D.a0X,D.brH],x.O)
D.dKm=w([B.bf,B.dq,B.em],x.O)
D.eH1=new A.m(24,-8)
D.eHK=new A.m(48,0)
D.eGY=new A.m(24,6)
D.dMe=w([B.J,D.eH1,D.eHK,D.eGY],x.g)
D.dMG=w(["Rewrite this page in natural, professional Swahili","Correct the spelling","Rewrite this page in simpler words","Add a paragraph about the family farm","Make this page shorter"],x.s)
D.eDp={top:0,middle:1,bottom:2}
D.dQ5=new A.bm(D.eDp,["Top","Middle","Bottom"],x.r)
D.eCV={double:0,single:1,corners:2,none:3}
D.dQb=new A.bm(D.eCV,["Double line","One line","Corners","None"],x.r)
D.eEd={leather:0,linen:1,plain:2,stars:3,rays:4}
D.dRS=new A.bm(D.eEd,["Leather","Linen","Smooth","Stars","Light rays"],x.r)
D.dS3=new A.bm(B.il,[],A.as("bm<G,+(n,n)>"))
D.eDf={gold:0,silver:1,rose:2,white:3,copper:4,black:5}
D.EY=new A.bm(D.eDf,[4293444714,4293257195,4293961912,4294967295,4292905548,4279310375],A.as("bm<n,G>"))
D.dWo=new H.OH(32,null)
D.dWp=new H.OH(40,null)
D.dWq=new H.OH(46,null)
D.aP7=new C.awj(null)
D.eFT=new A.m(0,40)
D.eFU=new A.m(0,412)
D.eFX=new A.m(0,900)
D.eG5=new A.m(0,-34)
D.eG6=new A.m(0,-46)
D.eG8=new A.m(0,-74)
D.eGb=new A.m(100,300)
D.eGc=new A.m(10,14)
D.eGf=new A.m(10,-10)
D.eGk=new A.m(10,-46)
D.eGl=new A.m(10,-58)
D.eGm=new A.m(116,442)
D.eGo=new A.m(11,-1)
D.eGp=new A.m(11,-10)
D.eGq=new A.m(11,-21)
D.aPt=new A.m(11,-60)
D.eGx=new A.m(14,-2)
D.eGy=new A.m(150,520)
D.ab4=new A.m(150,592)
D.eGB=new A.m(15,-15)
D.eGC=new A.m(16,-1)
D.eGF=new A.m(190,444)
D.eGI=new A.m(1,5)
D.eGQ=new A.m(21,-78)
D.eGR=new A.m(222,615)
D.KU=new A.m(225,300)
D.ab6=new A.m(225,574)
D.eH0=new A.m(24,-52)
D.eH2=new A.m(250,210)
D.eHd=new A.m(2,-56)
D.aPI=new A.m(300,0)
D.eHe=new A.m(300,440)
D.eHh=new A.m(318,476)
D.eHk=new A.m(324,144)
D.ab9=new A.m(332,150)
D.eHm=new A.m(335,585)
D.eHn=new A.m(338,140)
D.eHo=new A.m(340,158)
D.eHq=new A.m(34,-60)
D.Fq=new A.m(36,-24)
D.eHs=new A.m(372,470)
D.eHt=new A.m(390,455)
D.eHC=new A.m(42,468)
D.eHD=new A.m(431,510)
D.eHE=new A.m(431,520)
D.eHF=new A.m(45,-92)
D.eHG=new A.m(46,20)
D.eHH=new A.m(46,-92)
D.eHI=new A.m(46,-94)
D.eHJ=new A.m(47,-4)
D.eHL=new A.m(48,-4)
D.eHT=new A.m(4,-26)
D.eI0=new A.m(60,455)
D.eI9=new A.m(8,14)
D.eId=new A.m(8,-76)
D.eIf=new A.m(95,575)
D.eIg=new A.m(98,-24)
D.eIi=new A.m(9,-2)
D.eIj=new A.m(9,-58)
D.aPR=new A.m(9,-79)
D.eIk=new A.m(9,-9)
D.eJ_=new A.m(16.5,8)
D.eJ1=new A.m(3.2,0)
D.eJ2=new A.m(-16.5,8)
D.eJ9=new A.m(16.5,2)
D.eJc=new A.m(-3.2,0)
D.eJk=new A.m(9.5,6)
D.eJn=new A.m(-10,14)
D.eJo=new A.m(-10,-12)
D.eJp=new A.m(-10,-58)
D.eJr=new A.m(-11,-10)
D.eJt=new A.m(-11,-60)
D.eJu=new A.m(-12,-14)
D.eJv=new A.m(-12,-16)
D.eJA=new A.m(-14,-2)
D.eJD=new A.m(-15,-15)
D.eJE=new A.m(-15,-3)
D.eJG=new A.m(-16,-1)
D.eJW=new A.m(-24,-52)
D.eK4=new A.m(-2,-34)
D.eK5=new A.m(-2,-38)
D.eK7=new A.m(-30,-100)
D.abc=new A.m(-36,-24)
D.eKi=new A.m(-4,-26)
D.eKk=new A.m(-4,-6)
D.eKt=new A.m(-8,-3)
D.eKu=new A.m(-8,-48)
D.eKx=new A.m(-9,-2)
D.eKz=new A.m(-9,-58)
D.eKA=new A.m(-9,-79)
D.eKB=new A.m(-9,-9)
D.eKE=new A.m(-9.5,6)
D.eKS=new A.m(-16.5,2)
D.hcf=new A.D("Write a new book",null,B.hn,null,B.K,null,null,null,null,null,null,null)
D.eLr=new A.C(B.le,D.hcf,null)
D.hrm=new A.D("Tap to go on",null,B.wp,null,null,null,null,null,null,null,null,null)
D.eLO=new A.C(B.kR,D.hrm,null)
D.auA=new A.ae(B.ii,18,B.c,null,null,null)
D.h52=new A.D("Add",null,B.l0,null,null,null,null,null,null,null,null,null)
D.dpo=w([D.auA,B.py,D.h52],x.p)
D.fz3=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.dpo,null)
D.eLR=new A.C(B.o8,D.fz3,null)
D.eLT=new A.C(E.aoq,A7.a_8,null)
D.fZm=new A.H(!0,B.c,null,null,null,null,13.5,B.C,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h8n=new A.D("New Project",null,D.fZm,null,null,null,null,null,null,null,null,null)
D.duf=w([D.auA,B.aa,D.h8n],x.p)
D.fz6=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.duf,null)
D.eM7=new A.C(B.hs,D.fz6,null)
D.haY=new A.D("Choose your header",null,B.uD,null,null,null,null,null,null,null,null,null)
D.eMu=new A.C(B.ih,D.haY,null)
D.bjd=new A.fp(2.2,null,null,null,null,B.cZ,null,null,null,null)
D.fET=new A.a4(22,22,D.bjd,null)
D.bhj=new A.cq(B.z,null,null,D.fET,null)
D.eMz=new A.C(B.a2j,D.bhj,null)
D.bJ5=new A.Q(14,2,14,6)
D.hpp=new A.D("The top of your book. Tap a design to see it.",null,V.t0,null,null,null,null,null,null,null,null,null)
D.eMA=new A.C(D.bJ5,D.hpp,null)
D.ha6=new A.D("\ud83c\udfc6 A new record!",null,B.ha,null,null,null,null,null,null,null,null,null)
D.eMC=new A.C(B.kR,D.ha6,null)
D.eOb=new A.jf(1,0.9098039215686274,0.9607843137254902,0.9137254901960784)
D.eOf=new A.jf(1,0.8784313725490196,0.8784313725490196,0.8784313725490196)
D.aQx=new A.jf(1,0.9607843137254902,0.48627450980392156,0)
D.L0=new A.jf(1,0.8274509803921568,0.1843137254901961,0.1843137254901961)
D.Bn=new A.jf(1,0.1803921568627451,0.49019607843137253,0.19607843137254902)
D.eOl=new A.jf(1,0.12941176470588237,0.12941176470588237,0.12941176470588237)
D.hZs=new C.bmY(null)
D.bDS=new A.n7(D.hZs,null,B.az,null,null)
D.aUa=new A.cS(0,0,0,0,null,null,D.bDS,null)
D.h54=new A.D("\ud83c\udfc5",null,B.adv,null,null,null,null,null,null,null,null,null)
D.eSM=new A.cS(null,0,-34,null,null,null,D.h54,null)
D.f0l=new A.y("E","Sit by the fire again")
D.f6a=new A.y("C","Good Learner")
D.f9P=new A.y("D","Still Growing")
D.feL=new A.y(-42,42)
D.fgb=new A.y("B","Faithful Listener")
D.fiu=new A.y("A","Keeper of the Family")
D.flP=new A.aW(-17,0.7,0)
D.fmp=new A.aW(-8,0.95,1.3)
D.fnx=new A.aW(18,0.65,5.2)
D.fnz=new A.aW(0,1.15,2.6)
D.fnU=new A.aW(9,0.9,3.9)
D.fpV=new A.b_([0,0,1,1])
D.aVL=new A.a5(0,0,520,160)
D.fvZ=new A.a5(10,612,440,618)
D.fw_=new A.a5(10,612,440,628)
D.fw2=new A.a5(14,-64,34,-12)
D.fw5=new A.a5(300,336,350,348)
D.ac6=new A.a5(30,96,420,346)
D.fw6=new A.a5(30,-9,46,1)
D.fw7=new A.a5(4,2,11,14)
D.fw9=new A.a5(-8,-12.5,8,-7)
D.fwa=new A.a5(-16.5,-21,16.5,1)
D.fwb=new A.a5(60,342,88,348)
D.WB=new A.a5(66,-66,94,-36)
D.fwc=new A.a5(6,8,10,14)
D.fwf=new A.a5(95,343,115,348)
D.fwg=new A.a5(-6.5,-74,6.5,-58)
D.fwo=new A.a5(-100,-74,100,-12)
D.fwp=new A.a5(-10,8,-6,14)
D.fwq=new A.a5(-11,2,-4,14)
D.fwr=new A.a5(-11,-70,11,-56)
D.fwy=new A.a5(-13,-24,13,-4)
D.fwF=new A.a5(-15,-21,15,0)
D.fwI=new A.a5(-16,-21,16,1)
D.fwJ=new A.a5(-16,-21,16,2)
D.fwM=new A.a5(-16,-26,16,-6)
D.fwU=new A.a5(-230,-26,230,26)
D.fxi=new A.a5(-38,-26,12,-6)
D.fxm=new A.a5(-3,-70,3,-63)
D.fxn=new A.a5(-44,-22,44,0)
D.fxp=new A.a5(-46,-9,-30,1)
D.aVP=new A.a5(-80,-190,80,20)
D.fxw=new A.a5(-8,-26,40,-6)
D.fxx=new A.a5(-98,-80,92,-75)
D.fxy=new A.a5(-9,-15,9,-9)
D.hoW=new A.D("Let the AI write it from your tree",null,B.iZ,null,B.K,null,null,null,null,null,null,null)
D.bRx=new A.cZ(1,B.c6,D.hoW,null)
D.dlw=w([E.RO,B.aa,D.bRx],x.p)
D.fyG=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.dlw,null)
D.h4G=new A.D("Save member",null,B.cg,null,null,null,null,null,null,null,null,null)
D.dDh=w([D.avu,B.aa,D.h4G],x.p)
D.fyS=new A.c_(B.aJ,B.ba,B.i,B.l,null,B.p,null,0,D.dDh,null)
D.c2I=new A.ae(B.iy,14,B.b8,null,null,null)
D.fSM=new A.H(!0,B.b8,null,null,null,null,12,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h8O=new A.D("Cashier",null,D.fSM,null,null,null,null,null,null,null,null,null)
D.duN=w([D.c2I,B.b5,D.h8O],x.p)
D.fyW=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.duN,null)
D.h4H=new A.D("Transfer & settings",null,B.dv,null,null,null,null,null,null,null,null,null)
D.bPd=new A.bu(1,B.b9,D.h4H,null)
D.dbv=w([D.av2,B.ar,D.bPd],x.p)
D.fyX=new A.c_(B.aJ,B.e,B.i,B.l,null,B.p,null,0,D.dbv,null)
D.fDy=new A.aw(16,40)
D.fDD=new A.aw(22,64)
D.fDK=new A.aw(280,88)
D.fEx=new A.a4(30,null,null,null)
D.h3M=new A.D("The teacher is writing\u2026",null,B.ye,null,null,null,null,null,null,null,null,null)
D.biq=new A.cq(B.z,null,null,D.h3M,null)
D.hT9=new A.b9("w",x.W)
D.fEY=new A.a4(null,56,D.biq,D.hT9)
D.fFK=new A.hI(5,8,8,1,null)
D.fFS=new A.hI(2,12,12,1.05,null)
D.h8t=new A.D("Please enter a family tree name.",null,null,null,null,null,null,null,null,null,null,null)
D.fGD=new A.b4(D.h8t,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h8J=new A.D("Your shelf is full: six books is the most. Remove one to write another.",null,null,null,null,null,null,null,null,null,null,null)
D.aYb=new A.b4(D.h8J,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hhl=new A.D("Could not save project on this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fH6=new A.b4(D.hhl,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hsp=new A.D("All projects cleared",null,null,null,null,null,null,null,null,null,null,null)
D.fHb=new A.b4(D.hsp,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.haW=new A.D("Syncing family trees with the database\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.fHi=new A.b4(D.haW,null,null,null,null,null,null,null,null,null,null,null,null,B.fT,!1,null,null,null,B.t,null)
D.hpC=new A.D("Your new book is on the shelf.",null,null,null,null,null,null,null,null,null,null,null)
D.aYg=new A.b4(D.hpC,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.haU=new A.D("Give the game a name and write at least 2 complete questions (a question, two or more answers, and the right one chosen).",null,null,null,null,null,null,null,null,null,null,null)
D.fHI=new A.b4(D.haU,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5l=new A.D("Choose male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fHK=new A.b4(D.h5l,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.heJ=new A.D("You can make two games at most. Delete one to make another.",null,null,null,null,null,null,null,null,null,null,null)
D.fHQ=new A.b4(D.heJ,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.htb=new A.D("Saved to QR Code Generator \u2192 Saved (NGMY Family Tree).",null,null,null,null,null,null,null,null,null,null,null)
D.fIw=new A.b4(D.htb,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hnO=new A.D("Project saved, but the photo could not be stored. Try choosing the photo again.",null,null,null,null,null,null,null,null,null,null,null)
D.fIW=new A.b4(D.hnO,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hst=new A.D("Choose whether this person is male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fIZ=new A.b4(D.hst,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hj_=new A.D("Could not save imported project to this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fJ0=new A.b4(D.hj_,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hcS=new A.D("Please enter a project name.",null,null,null,null,null,null,null,null,null,null,null)
D.fJ1=new A.b4(D.hcS,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hcT=new A.D("Could not read that project QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fK2=new A.b4(D.hcT,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h8v=new A.D("Enter a name and an amount greater than 0.",null,null,null,null,null,null,null,null,null,null,null)
D.fKk=new A.b4(D.h8v,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.haz=new A.D("Could not open that file.",null,null,null,null,null,null,null,null,null,null,null)
D.fKE=new A.b4(D.haz,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.his=new A.D("Enter a name.",null,null,null,null,null,null,null,null,null,null,null)
D.fKV=new A.b4(D.his,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hdJ=new A.D("Enter an amount greater than zero.",null,null,null,null,null,null,null,null,null,null,null)
D.fKW=new A.b4(D.hdJ,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fY2=new A.H(!0,B.bI,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMu=new A.eI("\u2665",null,null,B.cW,null,null,null,null,null,null,D.fY2)
D.fV6=new A.H(!0,B.aT,null,null,null,null,28,B.O,B.cN,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMK=new A.eI("Today: how well do you know the family?",null,null,B.cW,null,null,null,null,null,null,D.fV6)
D.fN0=new A.H(!0,B.qS,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOd=new A.H(!0,D.l9,null,null,null,null,13,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOB=new A.H(!0,D.l9,null,null,null,null,12,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOF=new A.H(!0,B.d0,null,null,null,null,17,B.u,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOO=new A.H(!0,D.fQ,null,null,null,null,15,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOZ=new A.H(!0,D.fQ,null,null,null,null,13,B.C,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPj=new A.tu(!0,B.uq,null,null,null,null,B.dK,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPz=new A.H(!0,B.d0,null,null,null,null,10.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPD=new A.H(!0,D.l9,null,null,null,null,18,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPE=new A.H(!0,B.d0,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPJ=new A.H(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPM=new A.H(!0,B.d0,null,null,null,null,15,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQj=new A.H(!0,B.b8,null,null,null,null,26,B.u,null,-0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQk=new A.H(!0,B.ab,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQm=new A.H(!0,B.aT,null,null,null,null,15.5,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQP=new A.H(!0,B.c,null,null,null,null,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZx=new A.H(!0,B.aR,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZy=new A.H(!0,D.lZ,null,null,null,null,12.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRf=new A.H(!0,B.d0,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.adA=new A.tu(!0,B.W7,null,null,null,null,B.dK,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.Xu=new A.H(!0,B.d0,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRp=new A.H(!0,B.a_,null,null,null,null,12.5,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRu=new A.H(!0,D.fQ,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRW=new A.H(!0,B.c,null,null,null,null,20,B.u,null,0.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fT5=new A.H(!0,D.fQ,null,null,null,null,13,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZI=new A.H(!0,D.fQ,null,null,null,null,14.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTp=new A.H(!0,B.ab,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTB=new A.H(!0,D.fQ,null,null,null,null,null,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTD=new A.H(!0,null,null,null,null,null,8,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTK=new A.H(!0,L.jk,null,null,null,null,16.5,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZM=new A.H(!0,D.fQ,null,null,null,null,14.5,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUH=new A.H(!0,D.fQ,null,null,null,null,13,B.u,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fV_=new A.H(!0,D.fQ,null,null,null,null,22,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fV1=new A.H(!0,B.a_,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fV3=new A.H(!0,B.d0,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVs=new A.H(!0,B.c,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,A6.JN,null,null,null)
D.b_0=new A.H(!0,D.fQ,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVT=new A.H(!0,B.a_,null,null,null,null,17,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWe=new A.H(!0,B.fs,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWC=new A.H(!0,B.bW,null,null,null,null,8,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWH=new A.H(!0,B.bF,null,null,null,null,11,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWU=new A.H(!0,B.c,null,null,null,null,13.5,B.C,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWX=new A.H(!0,D.fQ,null,null,null,null,17,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fX4=new A.H(!0,D.Hq,null,null,null,null,40,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXg=new A.H(!0,B.b8,null,null,null,null,13,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXF=new A.H(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXN=new A.H(!0,B.ab,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.Ez,null,null,null)
D.fYd=new A.H(!0,B.d0,null,null,null,null,130,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYl=new A.H(!0,B.cZ,null,null,null,null,13,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYy=new A.H(!0,D.m_,null,null,null,null,13,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_p=new A.H(!0,D.fQ,null,null,null,null,null,B.C,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Mf=new A.H(!0,B.d0,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_r=new A.H(!0,B.d0,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.Ez,null,null,null)
D.fYT=new A.H(!0,B.bW,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYX=new A.H(!0,G.nR,null,null,null,null,84,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZk=new A.H(!0,B.b8,null,null,null,null,13,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZB=new A.H(!0,D.fQ,null,null,null,null,15,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h__=new A.H(!0,B.c,null,null,null,null,null,B.C,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_p=new A.H(!0,D.fQ,null,null,null,null,22,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_X=new A.H(!0,D.fQ,null,null,null,null,18,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h01=new A.H(!0,B.ao,null,null,null,null,11.5,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0b=new A.H(!0,B.c,null,null,null,null,28,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ae8=new A.H(!0,B.ao,null,null,null,null,12,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aec=new A.H(!0,D.lZ,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1Z=new A.H(!0,B.c,null,null,null,null,8.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2j=new A.H(!0,B.aT,null,null,null,null,27,B.O,B.cN,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2q=new A.H(!0,L.jk,null,null,null,null,23,B.u,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2y=new A.H(!0,L.jk,null,null,null,null,21,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h31=new A.D("Time:",null,B.hK,null,null,null,null,null,null,null,null,null)
D.h3n=new A.D("\ud83c\udfae",null,I.adZ,null,null,null,null,null,null,null,null,null)
D.h3o=new A.D("Themes",null,B.pB,null,null,null,null,null,null,null,null,null)
D.h3U=new A.D("\ud83c\udfb2",null,B.yo,null,null,null,null,null,null,null,null,null)
D.h3Y=new A.D("Delete this game?",null,B.iZ,null,null,null,null,null,null,null,null,null)
D.h44=new A.D("Add Item",null,B.cg,null,null,null,null,null,null,null,null,null)
D.fTj=new A.H(!0,B.a_,null,null,null,null,22,B.C,null,-0.3,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h4v=new A.D("Debt receipt",null,D.fTj,null,B.K,null,null,null,null,null,null,null)
D.b_E=new A.H(!0,B.ao,null,null,null,null,11,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h4O=new A.D("Person who owes",null,D.b_E,null,null,null,null,null,null,null,null,null)
D.h5P=new A.D("Notes",null,B.adM,null,null,null,null,null,null,null,null,null)
D.h6j=new A.D("New Tree",null,null,null,null,null,null,null,null,null,null,null)
D.fSe=new A.H(!0,B.c,null,null,null,null,11,B.C,null,0.25,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h6l=new A.D("Share",null,D.fSe,null,null,null,null,null,null,null,null,null)
D.h7m=new A.D("Move your family trees",null,K.ae6,null,null,null,null,null,null,null,null,null)
D.h81=new A.D("Save invites",null,null,null,null,null,null,null,null,null,null,null)
D.h8I=new A.D("The cover design",null,null,null,null,null,null,null,null,null,null,null)
D.h97=new A.D("SAVE",null,D.Mf,null,null,null,null,null,null,null,null,null)
D.h9L=new A.D("The round button is the right answer.",null,V.yj,null,null,null,null,null,null,null,null,null)
D.ha5=new A.D("Remove this book?",null,B.ha,null,null,null,null,null,null,null,null,null)
D.fZh=new A.H(!0,B.d0,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.Ez,null,null,null)
D.haE=new A.D("Fireside Stories",null,D.fZh,null,null,null,null,null,null,null,null,null)
D.b07=new A.D("Download",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hbk=new A.D("What should the AI do?",null,B.dv,null,null,null,null,null,null,null,null,null)
D.fRP=new A.H(!0,D.lZ,null,null,null,null,13,B.u,null,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hbz=new A.D("REPORT CARD",null,D.fRP,null,null,null,null,null,null,null,null,null)
D.hcm=new A.D("Calabash Catch",null,B.XO,null,null,null,null,null,null,null,null,null)
D.hcO=new A.D("Take photo",null,null,null,null,null,null,null,null,null,null,null)
D.hdg=new A.D("\ud83c\udfe1",null,B.FV,null,null,null,null,null,null,null,null,null)
D.hdY=new A.D("Ribbon bookmark",null,B.jP,null,null,null,null,null,null,null,null,null)
D.h_W=new A.H(!0,B.b8,null,null,null,null,15,B.u,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hes=new A.D("NGMY.ORG",null,D.h_W,null,B.K,null,null,null,null,null,null,null)
D.hfM=new A.D("Scan family tree QR",null,B.cL,null,null,null,null,null,null,null,null,null)
D.fWY=new A.H(!0,B.c,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hgz=new A.D("Hold steady \u2014 worksheet QR scans instantly when in frame.",null,D.fWY,null,B.K,null,null,null,null,null,null,null)
D.hhP=new A.D("Delete",null,B.Xo,null,null,null,null,null,null,null,null,null)
D.hhQ=new A.D("Scan project QR",null,null,null,null,null,null,null,null,null,null,null)
D.hhY=new A.D("Thumbnail",null,B.pB,null,null,null,null,null,null,null,null,null)
D.hix=new A.D("Save the cover",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hiC=new A.D("A question appears, and gourds with the answers fall from the baobab. Slide the basket and catch the RIGHT one. Three lives.",null,B.BO,null,B.K,null,null,null,null,null,null,null)
D.hj0=new A.D("Your photos",null,B.pB,null,null,null,null,null,null,null,null,null)
D.hjh=new A.D("Create Project",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hjE=new A.D("\u2b50 stars",null,B.FW,null,null,null,null,null,null,null,null,null)
D.hjS=new A.D("Design your cover",null,B.uD,null,null,null,null,null,null,null,null,null)
D.hjY=new A.D("Gallery",null,null,null,null,null,null,null,null,null,null,null)
D.hk0=new A.D("PICTURE",null,N.wt,null,null,null,null,null,null,null,null,null)
D.hk2=new A.D("\ud83c\udfaf",null,D.XN,null,null,null,null,null,null,null,null,null)
D.hkp=new A.D("Paid",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hkr=new A.D("You can undo it right after.",null,V.yj,null,null,null,null,null,null,null,null,null)
D.hl0=new A.D("Print",null,B.wr,null,null,null,null,null,null,null,null,null)
D.hlr=new A.D("Amount owed",null,D.b_E,null,null,null,null,null,null,null,null,null)
D.hlH=new A.D("Got it",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hmj=new A.D("The whole book",null,null,null,null,null,null,null,null,null,null,null)
D.hmm=new A.D("Add to budget",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hmM=new A.D("Debtor signature",null,B.adM,null,null,null,null,null,null,null,null,null)
D.hmZ=new A.D("Change icon",null,B.adL,null,null,null,null,null,null,null,null,null)
D.hnP=new A.D("MADE BY THE SYSTEM, FROM YOUR TREE",null,U.uF,null,null,null,null,null,null,null,null,null)
D.hoi=new A.D("Family tree QR",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hoo=new A.D("Write a Kahoot-style game for your family. Everyone who opens this tree can play it. You can make 2 games at most.",null,B.XM,null,null,null,null,null,null,null,null,null)
D.hoM=new A.D("Download",null,B.wr,null,null,null,null,null,null,null,null,null)
D.hoN=new A.D("The person who planted this tree has not made a game yet.",null,Ag.yn,null,null,null,null,null,null,null,null,null)
D.hoR=new A.D("Change",null,B.pB,null,null,null,null,null,null,null,null,null)
D.hpI=new A.D("Clear all",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hpL=new A.D("WHAT SHOULD IT CHANGE?",null,N.wt,null,null,null,null,null,null,null,null,null)
D.hqj=new A.D("COLOUR",null,N.wt,null,null,null,null,null,null,null,null,null)
D.hqy=new A.D("Do it",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hqC=new A.D("Create Tree",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hqN=new A.D("Give me another clue",null,D.Mf,null,null,null,null,null,null,null,null,null)
D.hrI=new A.D("Create Family Tree",null,B.fl,null,null,null,null,null,null,null,null,null)
D.hrS=new A.D("THE TEACHER EXPLAINS THESE",null,U.uF,null,null,null,null,null,null,null,null,null)
D.fN_=new A.H(!0,E.kJ,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hrY=new A.D("Write the first page myself",null,D.fN_,null,null,null,null,null,null,null,null,null)
D.hsw=new A.D("Use this header",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hsD=new A.D("Create Project",null,E.b_j,null,null,null,null,null,null,null,null,null)
D.hUF=new C.aef(1,"header")
D.afc=new C.aef(2,"projects")
D.hUG=new C.aef(3,"cashier")
D.afd=new C.aef(4,"familyTree")
D.i9e=new C.cLu(0,"start")
D.i9f=new C.cLv(0,"start")
D.hUT=new C.a_W(null)
D.hVV=new C.a0v(null)
D.dS0=new A.bm(B.il,[],A.as("bm<n,Hf>"))
D.dxd=w([],x.dE)
D.dxe=w([],x.M)
D.hWz=new C.bk7(D.dS0,D.dxd,D.dxe,0,0,null,null)
D.b4F=new C.a1m(0,"intro")
D.b4G=new C.a1m(1,"countdown")
D.afp=new C.a1m(2,"ask")
D.YM=new C.a1m(3,"reveal")
D.b4H=new C.a1m(4,"end")
D.hZu=new C.tD(F.Hz,D.m_,B.d0,F.ms,5,!1,!1,!1,0,null)
D.hZw=new C.tD(F.Hz,B.ev,B.d0,B.bP,2,!0,!0,!1,2,B.d0)
D.hZy=new C.tD(B.r5,B.cZ,B.d0,F.ms,2,!0,!1,!1,2,B.as)
D.hZz=new C.tD(F.Hz,B.dW,B.d0,F.ms,5,!1,!1,!1,1,null)
D.hZC=new C.tD(F.a1d,D.alN,B.d0,F.ms,4,!0,!1,!0,0,null)
D.b4K=new C.tD(F.a1d,B.e2,B.d0,F.ms,3,!0,!1,!0,2,null)
D.b4L=new C.tD(F.tF,D.m_,B.c,F.ms,0,!1,!1,!0,0,null)
D.b4M=new C.tD(B.r5,B.aB,B.d0,B.bP,2,!0,!0,!1,2,B.e2)
D.b4N=new C.tD(B.r5,G.nR,B.iv,F.ms,5,!1,!1,!0,3,null)
D.hZG=new C.tD(B.r5,B.e2,B.d0,F.ms,0,!0,!1,!1,0,B.aB)
D.b4O=new C.tD(F.Hz,B.ev,B.d0,B.bP,1,!1,!0,!1,1,null)
D.b4P=new C.tD(F.H5,B.as,B.aB,F.ms,4,!0,!1,!0,2,null)
D.hZI=new C.tD(F.tF,B.as,B.ev,F.ms,3,!0,!1,!1,0,null)
D.hZK=new C.tD(B.r5,B.dW,B.d0,B.bP,1,!1,!0,!1,1,null)
D.hZL=new C.tD(F.H5,D.akN,B.c,F.ms,5,!1,!1,!0,0,null)
D.i_q=new C.a1X(null)
D.i9n=new C.ahJ(0,"still")
D.Z8=new C.ahJ(1,"walk")
D.b5B=new C.ahJ(2,"pound")
D.b5C=new C.ahJ(3,"drum")
D.i4O=new C.a3h(0,"greet")
D.b5D=new C.a3h(1,"teach")
D.afJ=new C.a3h(2,"ask")
D.i4P=new C.a3h(3,"feedback")
D.b5E=new C.a3h(4,"end")
D.Zg=new C.a3A(0,"intro")
D.Zh=new C.a3A(1,"asking")
D.C6=new C.a3A(2,"reacting")
D.afT=new C.a3A(3,"driving")
D.afU=new C.a3A(4,"arrived")
D.ag1=new C.aOd(0,"projects")
D.b63=new C.aOd(1,"cashier")
D.i6U=new C.aOd(2,"familyTree")})()};
(a=>{a["F+4F9yc427gj96O1tgMkOCbQJms="]=a.current})($__dart_deferred_initializers__);