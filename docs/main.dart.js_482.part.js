((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A9,S,Z,Aa,P,A_,T,Ab,M,Ac,L,A0,U,H,E,Ad,V,Ae,A1,Af,Ag,Ah,Ai,Aj,Q,Ak,Al,N,A2,Am,A3,A4,A5,W,A6,An,Ao,Ap,G,Aq,Ar,As,A7,At,Au,Av,Aw,X,O,F,Ax,I,A8,K,Ay,Y,R,C={
bJH(b2,b3,b4){var w=0,v=A.j(x.cz),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$bJH=A.e(function(b5,b6){if(b5===1)return A.f(b6,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uZ(null,""),$async$bJH)
case 3:b1=b6
if(B.a.i(b1).length===0)throw A.Y(y.z)
t=A.nn(b1)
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
return A.b(A.r2(t,a1,B.i9,"book",E.HR),$async$bJH)
case 10:a4=b6
l=a4.a
a5=a4.b
if(a5==null){w=9
break}a6=H.Su(a5)
if(a6!=null&&o.b(a6.h(0,"pages"))&&J.ab(o.a(a6.h(0,"pages")))>=h.length)a2=o.a(a6.h(0,"pages"))
case 9:++a3
w=7
break
case 8:if(a2==null)throw A.Y(l!=null&&A.I0(l)?y.k:y.y)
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
r.push(q==null?b3[a7]:q)}if(B.a.q(b4,"Swahili")){u=H.a5d(r,b2)
w=1
break}b2.$2("Done",1)
u=r
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJH,v)},
ajP(b7,b8,b9,c0,c1,c2,c3){var w=0,v=A.j(x.bV),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$ajP=A.e(function(c4,c5){if(c4===1)return A.f(c5,v)
for(;;)switch(w){case 0:w=3
return A.b(A.uZ(null,""),$async$ajP)
case 3:b6=c5
if(B.a.i(b6).length===0)throw A.Y(y.z)
t=A.nn(b6)
s=x.S
r=A.cD(c1,0,A.dv(4,"count",s),A.T(c1).c)
q=H.a4W(new A.O(r,new C.h2d(),r.$ti.k("O<aj.E,n>")).aK(0," "))
r=q==="sw"
if(!r){p=A.ag("swahili|kiswahili",!1,!1,!1,!1)
o=p.b.test(b8)}else o=!0
if(r)r="The book is written in Swahili: keep it in Swahili unless they ask for another language."
else r=q==="en"?"The book is written in English: keep it in English unless they ask for another language.":"Keep the language the book is already written in unless they ask for another."
n=r+(o?y.q:"")
m=new C.h2c(t)
w=c2==="cover"?4:5
break
case 4:b9.$2("Designing the cover\u2026",0.3)
w=6
return A.b(m.$1('You design the cover of a family book. The person asked: """'+b8+'"""\nCurrent cover settings: '+B.R.ar(b7,null)+"\nAllowed values: style one of "+B.d.aK(c3,", ")+"; emblem a number 0 to 11 (0 family tree, 1 heart, 2 home, 3 star, 4 people, 5 flower, 6 open book, 7 castle, 8 church, 9 paw, 10 leaf, 11 trophy); titleSize 18 to 36; position top, middle or bottom; frame double, single, corners or none; texture leather, linen, plain, stars or rays; foil gold, silver, rose, white, copper or black; ribbon true or false.\nAlso allowed: title and subtitle (the words on the cover) and author (a name line). Change ONLY what they asked for; leave the other settings out.\n"+n+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","cover":{...only the settings you change...}}\n'),$async$ajP)
case 6:l=c5
k=H.Su(l==null?"":l)
if(k==null)throw A.Y("The AI could not design the cover just now. Nothing was changed.")
s=k.h(0,"message")
s=A.v(s==null?"I updated the cover.":s)
r=x.f
u=new C.arH(s,D.dRw,r.b(k.h(0,"cover"))?A.a1(r.a(k.h(0,"cover")),x.N,x.z):null)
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
return A.b(m.$1(f+B.R.ar(a2,null)+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","pages":[{"index":0,"title":"...","body":"..."}]}\nInclude ONLY the pages you changed, each with its full new text. If nothing needs changing in these pages, use "pages":[].\n'),$async$ajP)
case 10:l=c5
k=l==null?null:H.Su(l)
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
p=A.cv(new A.bb(h,s),new C.h2e(),s.k("L.E"),p)
p=H.a4W(A.oI(p,3,A.a3(p).k("L.E")).aK(0," "))==="sw"
s=p}else s=!1
w=s?11:12
break
case 11:s=h.$ti.k("cx<1>")
b4=A.B(new A.cx(h,s),s.k("L.E"))
s=A.a([],x.L)
for(r=b4.length,a6=0;a6<b4.length;b4.length===r||(0,A.I)(b4),++a6){p=h.h(0,b4[a6])
p.toString
s.push(p)}w=13
return A.b(H.a5d(s,b9),$async$ajP)
case 13:b5=c5
for(s=J.a0(b5),i=0;i<b4.length;++i)h.n(0,b4[i],s.h(b5,i))
case 12:b9.$2("Done",1)
if(a0.length===0){s=h.a
if(s===0)s="I looked, and nothing needed changing."
else{r=s===1?"page":"pages"
r="Done. I updated "+s+" "+r+"."
s=r}}else s=a0
u=new C.arH(s,h,null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ajP,v)},
hYg(d,e,f){return A.cf(null,B.v.j(0.65),!1,null,new C.hd8(e,f),d,null,!0,!0,x.g2)},
arH:function arH(d,e,f){this.a=d
this.b=e
this.c=f},
h2d:function h2d(){},
h2c:function h2c(d){this.a=d},
h2e:function h2e(){},
hd8:function hd8(d,e){this.a=d
this.b=e},
bHn(b1){var w=0,v=A.j(x.aD),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$bHn=A.e(function(b2,b3){if(b2===1)return A.f(b3,v)
for(;;)switch(w){case 0:if(!B.d.aR(b1,new C.fPg())){u=null
w=1
break}t=B.d.cE(b1,new C.fPh())
s=$.U()
r=new A.pI(new A.pi())
q=A.wv(r,D.aVC)
p=A.M()
p.r=B.c.gp(0)
q.aF(D.aVC,p)
o=A.M()
o.r=B.a_.gp(0)
o.c=3.6
o.b=B.af
o.d=B.bI
o.e=B.dR
n=new C.fPm(t)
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
if(!a4){a7=new A.b_(a5,a6)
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
if(!a4){a7=new A.b_(a7,a8)
p.push(a7)
a8=a3.f
if(a8!=null)a7.aj(a8)
a3.ac()
a4=!0}else{a7=new A.aq(a7,a8)
p.push(a7)
a8=a3.f
if(a8!=null)a7.aj(a8)
a3.ac()}}q.ae(a3,o)}w=4
return A.b(r.nI().wb(520,160),$async$bHn)
case 4:w=3
return A.b(b3.hw(B.hs),$async$bHn)
case 3:b0=b3
u=b0==null?null:J.eW(B.dN.gaT(b0))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bHn,v)},
h_F(d){return C.iEw(d)},
iEw(d){var w=0,v=A.j(x.bW),u,t,s,r,q,p,o,n
var $async$h_F=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=d.bnm()
n=d.x!=null&&d.AB(null).length===0
if(d.x!=null)t=n?D.Bm:D.KY
else t=d.gW8()?D.KY:D.aQo
w=3
return A.b(C.bHn(d.ax),$async$h_F)
case 3:s=f
p.a=null
if(s!=null)p.a=A.aqk(s)
r=A.a7_(null,"NGMY Cashier","Payment receipt \u2014 "+d.b)
p.b=p.c=null
q=d.x
if(q==null){p.c="Not paid yet"
p.b=D.aQo}else{p.c=C.xJ(q,!0)
p.b=n?D.Bm:D.KY}r.a6b(A.ho6(new C.h_H(p,d,new C.h_I(),t,n,o),null,D.bM7,B.wf))
u=r.jE(0)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h_F,v)},
h7q(d){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$h7q=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(C.h_F(d),$async$h7q)
case 3:t=f
s=B.a.i(d.b)
r=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
q=A.aD(s,r,"_")
if(q.length>40)q=B.a.av(q,0,40)
u=Aj.I_(t,"ngmy_cashier_receipt_"+(q.length===0?d.a:q)+".pdf",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h7q,v)},
fPg:function fPg(){},
fPh:function fPh(){},
fPm:function fPm(d){this.a=d},
h_I:function h_I(){},
h_H:function h_H(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
h_G:function h_G(){},
hdC(d,e){var w=0,v=A.j(x.H)
var $async$hdC=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cf(null,B.v.j(0.55),!0,null,new C.hdG(new A.cB(null,x.eF),e),d,null,!0,!0,x.H),$async$hdC)
case 2:return A.h(null,v)}})
return A.i($async$hdC,v)},
bK9(d,e,f,g){return C.iMS(d,e,f,g)},
iMS(d,e,f,g){var w=0,v=A.j(x.H),u,t,s,r
var $async$bK9=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:r=null
try{t=B.a.q(e,",")?B.d.gal(e.split(",")):e
r=B.cM.aN(t)}catch(q){r=null}if(r==null||r.length===0){d.M(x.q).f.T(D.fJS)
w=1
break}w=3
return A.b(A.cf(null,null,!0,null,new C.hdy(g,r,f),d,null,!0,!0,x.H),$async$bK9)
case 3:case 1:return A.h(u,v)}})
return A.i($async$bK9,v)},
hdH(d,e){var w=0,v=A.j(x.H)
var $async$hdH=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cf(null,null,!0,null,new C.hdK(new A.cB(null,x.eF),e),d,null,!0,!0,x.H),$async$hdH)
case 2:return A.h(null,v)}})
return A.i($async$hdH,v)},
b2H:function b2H(d,e){this.c=d
this.a=e},
cck:function cck(){},
bgb:function bgb(d,e){this.b=d
this.a=e},
hdG:function hdG(d,e){this.a=d
this.b=e},
hdD:function hdD(d){this.a=d},
hdE:function hdE(d,e,f){this.a=d
this.b=e
this.c=f},
hdF:function hdF(d,e){this.a=d
this.b=e},
hdy:function hdy(d,e,f){this.a=d
this.b=e
this.c=f},
hdw:function hdw(d){this.a=d},
hdx:function hdx(d,e,f){this.a=d
this.b=e
this.c=f},
hdK:function hdK(d,e){this.a=d
this.b=e},
hdI:function hdI(d){this.a=d},
hdJ:function hdJ(d,e,f){this.a=d
this.b=e
this.c=f},
fUl(d,e){var w=0,v=A.j(x.y),u,t
var $async$fUl=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a4G(d),$async$fUl)
case 3:t=g
J.mJ(t,new C.fUm(e))
u=A.akx(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fUl,v)},
fUm:function fUm(d){this.a=d},
arU:function arU(d,e,f){this.c=d
this.d=e
this.a=f},
aGX:function aGX(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dY1:function dY1(d,e){this.a=d
this.b=e},
dXN:function dXN(d,e){this.a=d
this.b=e},
dXQ:function dXQ(d,e,f){this.a=d
this.b=e
this.c=f},
dXP:function dXP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dXO:function dXO(d,e){this.a=d
this.b=e},
dXR:function dXR(d,e){this.a=d
this.b=e},
dXL:function dXL(){},
dXM:function dXM(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dXK:function dXK(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dXv:function dXv(d){this.a=d},
dXw:function dXw(d,e,f){this.a=d
this.b=e
this.c=f},
dXx:function dXx(d,e){this.a=d
this.b=e},
dXu:function dXu(d){this.a=d},
dXC:function dXC(d,e){this.a=d
this.b=e},
dXt:function dXt(d){this.a=d},
dXD:function dXD(d,e,f){this.a=d
this.b=e
this.c=f},
dXE:function dXE(d,e,f){this.a=d
this.b=e
this.c=f},
dXs:function dXs(d,e){this.a=d
this.b=e},
dXF:function dXF(d,e,f){this.a=d
this.b=e
this.c=f},
dXr:function dXr(d,e){this.a=d
this.b=e},
dXG:function dXG(d,e){this.a=d
this.b=e},
dXq:function dXq(d){this.a=d},
dXH:function dXH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dXo:function dXo(){},
dXi:function dXi(d){this.a=d},
dXj:function dXj(d){this.a=d},
dXp:function dXp(d,e){this.a=d
this.b=e},
dXI:function dXI(d,e){this.a=d
this.b=e},
dXn:function dXn(d){this.a=d},
dXJ:function dXJ(d){this.a=d},
dXm:function dXm(){},
dXy:function dXy(d,e){this.a=d
this.b=e},
dXl:function dXl(d){this.a=d},
dXz:function dXz(d,e,f){this.a=d
this.b=e
this.c=f},
dXk:function dXk(d,e){this.a=d
this.b=e},
dXh:function dXh(d,e){this.a=d
this.b=e},
dXA:function dXA(d){this.a=d},
dXB:function dXB(d,e,f){this.a=d
this.b=e
this.c=f},
dY4:function dY4(){},
dY5:function dY5(d,e){this.a=d
this.b=e},
dY2:function dY2(d){this.a=d},
dY3:function dY3(d){this.a=d},
dXZ:function dXZ(d,e){this.a=d
this.b=e},
dY_:function dY_(d){this.a=d},
dXS:function dXS(d,e,f){this.a=d
this.b=e
this.c=f},
dXT:function dXT(d,e,f){this.a=d
this.b=e
this.c=f},
dXU:function dXU(d,e,f){this.a=d
this.b=e
this.c=f},
dXV:function dXV(d,e,f){this.a=d
this.b=e
this.c=f},
dXW:function dXW(d,e,f){this.a=d
this.b=e
this.c=f},
dXX:function dXX(d,e,f){this.a=d
this.b=e
this.c=f},
dXY:function dXY(d,e,f){this.a=d
this.b=e
this.c=f},
dY6:function dY6(){},
dY7:function dY7(){},
dY8:function dY8(){},
dY9:function dY9(d){this.a=d},
dY0:function dY0(d,e){this.a=d
this.b=e},
hTx(d){return B.d.du(D.a6Y,new C.fV6(d),new C.fV7())},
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
fV6:function fV6(d){this.a=d},
fV7:function fV7(){},
anT:function anT(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aZl:function aZl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V0:function V0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bjS:function bjS(){this.d=$
this.c=this.a=null},
dmq:function dmq(d,e){this.a=d
this.b=e},
dmo:function dmo(d,e){this.a=d
this.b=e},
dmp:function dmp(){},
dmr:function dmr(d,e){this.a=d
this.b=e},
hCK(d){var w,v,u,t=d.h(0,"id")
t=J.k(t==null?"":t)
w=d.h(0,"title")
w=J.k(w==null?"":w)
v=d.h(0,"body")
v=J.k(v==null?"":v)
u=d.h(0,"updatedAt")
u=A.bf(J.k(u==null?"":u))
return new C.nS(t,w,v,u==null?new A.W(Date.now(),0,!1):u)},
Mr(d,e){return C.iD7(d,e)},
iD7(d,e){var w=0,v=A.j(x.d),u,t=2,s=[],r,q,p,o,n,m,l
var $async$Mr=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.I)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$Mr)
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
o=A.cv(o,new C.fY2(),o.$ti.k("L.E"),x.B)
n=A.a3(o).k("X<L.E>")
o=A.B(new A.X(o,new C.fY3(),n),n.k("L.E"))
B.d.aZ(o,new C.fY4())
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
return A.i($async$Mr,v)},
BX(d,e,f){var w=0,v=A.j(x.H),u,t,s,r
var $async$BX=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}w=3
return A.b(A.aB(),$async$BX)
case 3:t=h
s=B.a.i(d.toLowerCase())
r=J.b8(f,new C.hca(),x.a)
r=A.B(r,r.$ti.k("aj.E"))
w=4
return A.b(t.aA("String","ngmy_family_book_v1_"+s+"_"+e,B.R.ar(r,null)),$async$BX)
case 4:case 1:return A.h(u,v)}})
return A.i($async$BX,v)},
aVs(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$aVs=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Mr(d,e),$async$aVs)
case 2:u=h
t=J.cK(u)
s=t.bn(u,new C.hl2(f))
if(s===-1)t.ck(u,0,f)
else t.n(u,s,f)
w=3
return A.b(C.BX(d,e,u),$async$aVs)
case 3:return A.h(null,v)}})
return A.i($async$aVs,v)},
bHR(d,e,f){var w=0,v=A.j(x.H),u
var $async$bHR=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Mr(d,e),$async$bHR)
case 2:u=h
J.mJ(u,new C.fUd(f))
w=3
return A.b(C.BX(d,e,u),$async$bHR)
case 3:return A.h(null,v)}})
return A.i($async$bHR,v)},
bI7(d,e){return C.iD6(d,e)},
iD6(a2,a3){var w=0,v=A.j(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$bI7=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bI7)
case 7:r=a5
o=B.a.i(a2.toLowerCase())
q=A.aX(J.t(r.a,"ngmy_family_book_cover_v1_"+o+"_"+a3))
if(q==null||q.length===0){u=D.Qe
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
if(D.EX.am(0,o.h(0,"foil")))j=A.cW(o.h(0,"foil"))
else j=J.z(o.h(0,"silver"),!0)?"silver":"gold"
i=A.aJ(o.h(0,"titleSize"))
if(i==null)i=null
i=B.h.D(i==null?25:i,18,36)
h=B.d.q(D.a8K,o.h(0,"position"))?A.cW(o.h(0,"position")):"middle"
g=B.d.q(D.a83,o.h(0,"frame"))?A.cW(o.h(0,"frame")):"double"
f=B.d.q(D.a8_,o.h(0,"texture"))?A.cW(o.h(0,"texture")):"leather"
e=o.h(0,"author")
e=J.k(e==null?"":e)
d=J.z(o.h(0,"ribbon"),!1)
o=B.d.q(D.df9,o.h(0,"header"))?A.cW(o.h(0,"header")):"classic"
o=new C.J1(n,m,l,k,j,i,h,g,f,e,!d,o)}else o=D.Qe
u=o
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
u=D.Qe
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$bI7,v)},
TE(d,e,f){return C.iMm(d,e,f)},
iMm(d,e,f){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$TE=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}t=4
w=7
return A.b(A.aB(),$async$TE)
case 7:r=h
w=8
return A.b(r.aA("String","ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+e,B.R.ar(f.ak(),null)),$async$TE)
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
return A.i($async$TE,v)},
T4(d,e){return C.iD8(d,e)},
iD8(d,e){var w=0,v=A.j(x.dy),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$T4=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.s)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$T4)
case 7:r=g
q=r.nX("ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e)
if(q!=null){n=A.B(q,x.N)
u=n
w=1
break}j=J
w=8
return A.b(C.Mr(d,e),$async$T4)
case 8:if(!j.cM(g)){n=B.a.i(d.toLowerCase())
m=J.lM(r.a,"ngmy_family_book_cover_v1_"+n+"_"+e)}else m=!0
p=m
n=x.s
o=p?A.a(["main"],n):A.a([],n)
w=9
return A.b(r.aA("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,o),$async$T4)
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
return A.i($async$T4,v)},
aj8(d,e){var w=0,v=A.j(x.T),u,t,s,r
var $async$aj8=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.T4(d,e),$async$aj8)
case 3:s=g
r=J.a0(s)
if(r.gI(s)>=6){u=null
w=1
break}t=r.q(s,"main")?""+1000*Date.now()+"_"+r.gI(s):"main"
r.K(s,t)
w=5
return A.b(A.aB(),$async$aj8)
case 5:w=4
return A.b(g.aA("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$aj8)
case 4:u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$aj8,v)},
a5p(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$a5p=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.T4(d,e),$async$a5p)
case 2:s=h
J.fO(s,f)
w=3
return A.b(A.aB(),$async$a5p)
case 3:u=h
w=4
return A.b(u.aA("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$a5p)
case 4:t=f==="main"?e:e+"~"+f
w=5
return A.b(u.U(0,"ngmy_family_book_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a5p)
case 5:w=6
return A.b(u.U(0,"ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a5p)
case 6:return A.h(null,v)}})
return A.i($async$a5p,v)},
nS:function nS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fY2:function fY2(){},
fY3:function fY3(){},
fY4:function fY4(){},
hca:function hca(){},
hl2:function hl2(d){this.a=d},
fUd:function fUd(d){this.a=d},
J1:function J1(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bVw:function bVw(d){this.a=d},
iMG(d,e,f,g,h,i,j){return A.a6(d,!1).c8(A.e5(new C.hcM(j,i,f,e,h,g),!0,null,x.H))},
T1(d,e,f,g,h){var w=0,v=A.j(x.y),u,t,s,r,q,p,o,n,m,l,k
var $async$T1=A.e(function(i,j){if(i===1)return A.f(j,v)
for(;;)switch(w){case 0:w=3
return A.b(C.T4(h,g),$async$T1)
case 3:k=j
if(d.e==null){u=!1
w=1
break}if(J.ab(k)>=6){d.M(x.q).f.T(D.aY1)
u=!1
w=1
break}w=4
return A.b(C.hYg(d,f,e),$async$T1)
case 4:t=j
if(t==null||d.e==null){u=!1
w=1
break}w=5
return A.b(C.aj8(h,g),$async$T1)
case 5:s=j
if(s==null){u=!1
w=1
break}r=s==="main"?g:g+"~"+s
q=1000*Date.now()
p=A.a([],x.I)
for(o=t.d,n=0;n<o.length;++n){m=o[n]
l=B.a.i(m.a)
if(l.length===0)l="Page "+(n+1)
p.push(new C.nS(""+(q+n),l,B.a.i(m.b),new A.W(Date.now(),0,!1)))}w=6
return A.b(C.BX(h,r,p),$async$T1)
case 6:p=B.a.i(t.a)
w=p.length!==0?7:8
break
case 7:w=9
return A.b(C.TE(h,r,new C.J1("leather",p,"",0,"gold",25,"middle","double","leather","",!0,"classic")),$async$T1)
case 9:case 8:u=!0
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$T1,v)},
hcM:function hcM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a0Q:function a0Q(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aDS:function aDS(d,e){var _=this
_.d=d
_.e=!0
_.f=$
_.r=-1
_.x=_.w=!1
_.y=e
_.Q=_.z=$
_.c=_.a=null},
dn5:function dn5(d){this.a=d},
dn4:function dn4(d,e){this.a=d
this.b=e},
dmU:function dmU(d,e){this.a=d
this.b=e},
dmR:function dmR(d,e){this.a=d
this.b=e},
dms:function dms(d){this.a=d},
dmt:function dmt(d,e){this.a=d
this.b=e},
dmV:function dmV(d){this.a=d},
dmB:function dmB(d){this.a=d},
dmz:function dmz(d){this.a=d},
dmA:function dmA(d){this.a=d},
dmC:function dmC(d){this.a=d},
dmS:function dmS(d){this.a=d},
dmT:function dmT(){},
dmx:function dmx(d){this.a=d},
dmy:function dmy(d,e){this.a=d
this.b=e},
dmD:function dmD(d){this.a=d},
dmE:function dmE(d,e){this.a=d
this.b=e},
dn3:function dn3(d){this.a=d},
dn2:function dn2(d,e){this.a=d
this.b=e},
dn1:function dn1(d){this.a=d},
dmO:function dmO(d){this.a=d},
dmN:function dmN(d){this.a=d},
dmP:function dmP(d){this.a=d},
dmu:function dmu(d,e){this.a=d
this.b=e},
dmQ:function dmQ(d,e){this.a=d
this.b=e},
dmH:function dmH(d){this.a=d},
dmI:function dmI(d){this.a=d},
dmG:function dmG(){},
dmJ:function dmJ(d){this.a=d},
dmK:function dmK(d){this.a=d},
dmL:function dmL(d,e){this.a=d
this.b=e},
dmM:function dmM(d,e,f){this.a=d
this.b=e
this.c=f},
dmF:function dmF(d,e){this.a=d
this.b=e},
dmX:function dmX(d){this.a=d},
dmW:function dmW(){},
dmY:function dmY(d){this.a=d},
dmZ:function dmZ(d){this.a=d},
dn_:function dn_(d){this.a=d},
dn0:function dn0(d,e){this.a=d
this.b=e},
dmv:function dmv(d){this.a=d},
dmw:function dmw(d){this.a=d},
a0U:function a0U(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bkg:function bkg(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
doS:function doS(d){this.a=d},
doT:function doT(d){this.a=d},
doR:function doR(d){this.a=d},
doU:function doU(d){this.a=d},
doQ:function doQ(d){this.a=d},
doV:function doV(d){this.a=d},
doP:function doP(d){this.a=d},
doW:function doW(d,e){this.a=d
this.b=e},
doO:function doO(d,e){this.a=d
this.b=e},
doX:function doX(d,e){this.a=d
this.b=e},
a0S:function a0S(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahy:function ahy(d,e,f){this.a=d
this.b=e
this.c=f},
aDV:function aDV(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dnk:function dnk(d,e){this.a=d
this.b=e},
dnj:function dnj(d,e){this.a=d
this.b=e},
dno:function dno(d){this.a=d},
dnn:function dnn(d,e){this.a=d
this.b=e},
dnl:function dnl(d){this.a=d},
dnm:function dnm(d){this.a=d},
dnp:function dnp(d){this.a=d},
dnq:function dnq(d){this.a=d},
dni:function dni(d,e){this.a=d
this.b=e},
dnh:function dnh(d,e){this.a=d
this.b=e},
Lr:function Lr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a01:function a01(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cUx:function cUx(d){this.a=d},
cUy:function cUy(){},
cUz:function cUz(d){this.a=d},
bhq:function bhq(d,e,f){this.b=d
this.c=e
this.a=f},
bhh:function bhh(d,e){this.b=d
this.a=e},
vh:function vh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a0n:function a0n(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bho:function bho(){var _=this
_.r=_.f=_.e=_.d=$
_.c=_.a=null},
ddA:function ddA(d,e,f){this.a=d
this.b=e
this.c=f},
ddz:function ddz(d,e){this.a=d
this.b=e},
ddZ:function ddZ(d){this.a=d},
ddM:function ddM(){},
de_:function de_(d){this.a=d},
ddL:function ddL(){},
de0:function de0(d,e){this.a=d
this.b=e},
ddK:function ddK(d,e){this.a=d
this.b=e},
de1:function de1(d,e){this.a=d
this.b=e},
ddJ:function ddJ(d,e){this.a=d
this.b=e},
de2:function de2(d){this.a=d},
ddI:function ddI(){},
de3:function de3(d,e){this.a=d
this.b=e},
ddH:function ddH(d,e){this.a=d
this.b=e},
de4:function de4(d){this.a=d},
ddU:function ddU(d,e){this.a=d
this.b=e},
de5:function de5(d){this.a=d},
de6:function de6(d){this.a=d},
de8:function de8(d){this.a=d},
de9:function de9(d){this.a=d},
ddT:function ddT(d,e){this.a=d
this.b=e},
dea:function dea(d,e){this.a=d
this.b=e},
aLa:function aLa(d){this.a=d},
bmQ:function bmQ(d){this.a=d},
bfy:function bfy(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.a=l},
anU:function anU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a3d:function a3d(d,e){this.a=d
this.b=e},
anV:function anV(d,e,f,g,h,i){var _=this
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
_.bz$=h
_.ab$=i
_.c=_.a=null},
bVG:function bVG(d){this.a=d},
bVA:function bVA(d){this.a=d},
bVz:function bVz(d,e){this.a=d
this.b=e},
bVJ:function bVJ(d){this.a=d},
bVB:function bVB(d){this.a=d},
bVC:function bVC(d){this.a=d},
bVF:function bVF(d){this.a=d},
bVE:function bVE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bVH:function bVH(d,e){this.a=d
this.b=e},
bVI:function bVI(){},
bVD:function bVD(d){this.a=d},
bVx:function bVx(d,e){this.a=d
this.b=e},
bVy:function bVy(d){this.a=d},
bsv:function bsv(d,e){this.b=d
this.a=e},
aDT:function aDT(){},
iX(d,e){var w
$.U()
w=A.M()
w.b=B.af
w.c=e
w.r=d.gp(0)
w.d=B.bI
w.e=B.dR
return w},
bHp(d,e,f,g,h,i,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.c
J.bs(j.save())
j.translate(e.a,e.b)
d.o_(0,a0?-f:f,f)
w=A.c1(B.hu,8,36)
v=B.v.j(0.3)
u=$.U()
t=A.M()
t.r=v.gp(0)
d.c5(w,t)
w=a1===D.Z4
s=w?Math.sin(g*5*a2):0
r=w?Math.abs(Math.sin(g*10*a2))*1.6:0
q=h.a
w=h.b
v=A.ap(w,B.v,0.3)
v.toString
if(!a3){v=s*7
d.ag(D.eJK,new A.m(-4+v,-2),C.iX(q,5))
d.ag(D.eHk,new A.m(4-v,-2),C.iX(q,5))}else{t=A.c1(B.KQ,14,40)
p=A.M()
p.r=v.gp(0)
d.c5(t,p)}v=u.r
u=x.v
o=new A.aK(v,B.ak,k,k,A.a([],u))
t=-64-r
o.E(new A.b_(-11,t))
o.E(new A.co(-15,-40,-14,a3?-12:-18))
o.E(new A.aq(14,a3?-12:-18))
o.E(new A.co(15,-40,11,t))
o.E(new A.bA())
t=A.M()
t.r=w.gp(0)
d.ae(o,t)
u=new A.aK(v,B.ak,k,k,A.a([],u))
u.E(new A.b_(-12,-50-r))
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
break}if(a1===D.b5t){n=-52+w*14
d.ag(new A.m(10,n-22),new A.m(10,n+44),C.iX(F.H2,3.4))
d.ag(D.eK0,new A.m(9,n),C.iX(q,4))
d.ag(D.eHL,new A.m(10,n),C.iX(q,4))}else if(a1===D.b5u){d.ag(D.eIR,new A.m(-8,-26-Math.max(0,w)*6),C.iX(q,4))
d.ag(D.eFN,new A.m(8,-26-Math.max(0,-w)*6),C.iX(q,4))}else{w=s*3
v=-38-r
d.ag(D.eIV,new A.m(-12-w,v),C.iX(q,4))
d.ag(D.aPk,new A.m(12+w,v),C.iX(q,4))}w=A.M()
w.r=q.gp(0)
d.aF(D.fwB,w)
m=new A.m(0,-77-r)
w=A.c1(m,22,19)
v=A.M()
v.r=q.gp(0)
d.c5(w,v)
w=h.y
if(w!=null){v=A.c1(m.a6(0,K.we),15,24)
u=A.M()
u.r=w.gp(0)
d.c5(v,u)
u=m.a6(0,D.eFH)
v=A.M()
v.r=w.gp(0)
d.P(u,4,v)}else{w=A.c1(m.a6(0,B.rS),23,20)
v=h.d
u=A.M()
u.r=v.gp(0)
d.cT(w,3.2986722862692828,2.827433388230814,!0,u)
w=h.e
if(w===3){d.ag(m.a6(0,D.eJZ),m.a6(0,D.eIP),C.iX(v,2.2))
d.ag(m.a6(0,D.eHK),m.a6(0,D.eFE),C.iX(v,2.2))}if(w===4){w=m.a6(0,D.eK2)
u=A.M()
u.r=v.gp(0)
d.P(w,6,u)
u=m.a6(0,D.eHM)
w=A.M()
w.r=v.gp(0)
d.P(u,6,w)}}w=m.a6(0,D.eIE)
v=A.M()
v.r=B.iv.gp(0)
d.P(w,0.9,v)
v=m.a6(0,D.eIt)
w=A.M()
w.r=B.iv.gp(0)
d.P(v,0.9,w)
if(i){l=m.a6(0,K.ab_)
w=A.c1(l,21,22)
v=A.M()
v.r=D.lZ.gp(0)
d.c5(w,v)
v=A.c1(l.a6(0,K.aPh),5,12)
w=A.M()
w.r=D.bkV.gp(0)
d.c5(v,w)
d.ag(l.a6(0,D.eJV),l.a6(0,K.aPF),C.iX(B.d0,1.4))
d.ag(D.aPk,new A.m(15,-88-r),C.iX(q,3.6))}j.restore()},
hS4(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=d.c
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
d.lM(D.aVG,A.M())
C.iqW(d,g,h,i,j)
s=(k==null?D.ab4:k).a-w>=0?1:-1
w=A.M()
w.a=B.Nf
w.san(A.jV(new A.m(s*70,-60),new A.m(-s*70,-60),A.a([D.al9.j(0.5),D.al9.j(0.12),D.bsw.j(0.22)],x.O),A.a([0,0.55,1],x.n),B.w,null))
d.aF(D.aVG,w)
r.restore()
r.restore()},
iqW(a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,a0=A.ap(d,B.v,0.28)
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
s=A.bx(D.fwC,B.ut)
p=$.U()
o=A.M()
o.r=u.gp(0)
a1.aq(s,o)
o=A.bx(D.fwx,B.hV)
s=A.ap(v,B.v,0.18)
s.toString
n=A.M()
n.r=s.gp(0)
a1.aq(o,n)
n=A.bx(D.fwL,B.hV)
o=A.ap(v,B.v,0.1)
o.toString
s=A.M()
s.r=o.gp(0)
a1.aq(n,s)
s=A.M()
s.r=d.gp(0)
a1.c5(D.fwE,s)
s=A.M()
s.r=d.gp(0)
a1.c5(D.fvl,s)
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
l.E(new A.b_(k,-58))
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
a1.nc(0,l)
switch(a2.x){case 1:for(j=0;j<5;++j){u=j*5
k=D.dmS[j]
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.b=B.af
i.c=5
i.r=k.gp(0)
i.d=B.bI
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
i.b=B.af
i.c=1.6
i.r=k.gp(0)
i.d=B.bI
i.e=B.dR
a1.ag(new A.m(g,-64),new A.m(g,-14),i)}for(h=-60;h<-14;h+=8){k=u.j(0.7)
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.b=B.af
i.c=1.6
i.r=k.gp(0)
i.d=B.bI
i.e=B.dR
a1.ag(new A.m(-30,h),new A.m(30,h),i)}break
default:a1.ag(D.eJn,D.eGs,C.iX(a2.c.j(0.9),3))}a1.ag(D.eJW,D.eIX,C.iX(B.v.j(0.18),1.6))
a1.ag(D.eFM,K.aPm,C.iX(B.v.j(0.18),1.6))
u=B.v.j(0.12)
k=$.U()
i=A.M()
i.r=u.gp(0)
a1.aF(D.fvh,i)
s.restore()
i=A.M()
i.r=a0.gp(0)
a1.aF(D.fvv,i)
n=new A.aK(k.r,B.ak,e,e,A.a([],n))
n.E(new A.b_(-9,-66))
n.E(new A.co(0,-57,9,-66))
n.E(new A.co(0,-60,-9,-66))
k=A.M()
k.r=d.gp(0)
a1.ae(n,k)
if(a2.e!==1)u=a2.r&&!o
else u=!0
if(u)a1.cT(D.fvG,0.1,2.941592653589793,!1,C.iX(a2.c,2.2))
s.restore()
u=-56*q
o=a3.Q
if(o==null)o=D.aba
n=25*q
k=23*q
i=9*q
C.hNv(a1,new A.m(p*q+2,u),o,n,k,-1,v,d,i)
o=a3.as
p=o==null?D.Fp:o
C.hNv(a1,new A.m(m*q-2,u),p,n,k,1,v,d,i)
if(a3.at){a1.ag(D.eHc,D.eH8,C.iX(D.am8,4))
a1.ag(D.eHa,D.eH6,C.iX(D.Ht.j(0.7),1.4))
u=A.M()
u.r=B.d0.gp(0)
a1.P(D.eH9,5,u)}s.restore()
u=a3.w
p=a3.e
o=a3.r
J.bs(s.save())
s.translate(u*1.2+p*4,-88+o-t*0.4)
a1.jB(0,a3.f)
a1.bU(0,r)
C.iqT(a1,a2,a3,a4,a5,d,a0,w)
s.restore()},
hNv(d,e,f,g,h,i,j,k,l){var w,v,u,t,s=f.aI(0,e),r=s.gcD(),q=r===0?B.hu:s.eC(0,r),p=B.h.D(r,Math.abs(g-h)+0.5,g+h-0.5),o=g*g,n=(o-h*h+p*p)/(2*p),m=Math.sqrt(Math.max(0,o-n*n))
o=-q.b
w=q.a
v=new A.m(o,w)
if(o*i<0)v=new A.m(-o,-w)
u=e.a6(0,q.aL(0,n)).a6(0,v.aL(0,m))
t=e.a6(0,q.aL(0,p))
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
w=t.a6(0,new A.m(i*w*0.45,w*0.1))
o=A.M()
o.r=k.gp(0)
d.P(w,l*0.28,o)},
iqT(c2,c3,c4,c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=c3.d,c1=c3.e
if(c1===3||c1===4){w=A.c1(B.wd,40,38)
$.U()
v=A.M()
v.r=c0.gp(0)
c2.c5(w,v)}if(c1===4){$.U()
w=A.M()
w.r=c0.gp(0)
c2.P(D.eJ4,9.5,w)
w=A.M()
w.r=c0.gp(0)
c2.P(D.eG2,9.5,w)}w=A.c1(D.eKj,10,6)
v=$.U()
u=A.M()
u.r=c8.gp(0)
c2.c5(w,u)
u=A.c1(D.eIB,10,6)
w=A.M()
w.r=c8.gp(0)
c2.c5(u,w)
v=v.r
w=x.v
t=new A.aK(v,B.ak,b9,b9,A.a([],w))
t.E(new A.b_(0,-20))
t.E(new A.i8(13,-20,17,-9,16,2))
t.E(new A.i8(15,13,8,20,0,20))
t.E(new A.i8(-8,20,-15,13,-16,2))
t.E(new A.i8(-17,-9,-13,-20,0,-20))
t.E(new A.bA())
u=A.M()
u.san(A.wF(D.eJM,28,A.a([c9,c7,c8],x.O),A.a([0,0.55,1],x.n),B.w,b9,b9,0))
c2.ae(t,u)
u=c3.r
if(u){s=C.iX(c8.j(0.5),0.8)
c2.cT(D.fwN,3.455751918948773,2.5132741228718345,!1,s)
c2.cT(D.fvo,3.455751918948773,2.5132741228718345,!1,s)
c2.ag(D.eJ1,K.aPQ,s)
c2.ag(D.eFZ,D.eFQ,s)
c2.cT(D.fvF,2.2,1.4,!1,s)
c2.cT(D.fvm,-0.4,1.4,!1,s)}switch(c1){case 0:for(r=0;r<16;++r){q=3.141592653589793*(1.02+0.96*r/15)
p=Math.cos(q)
o=Math.sin(q)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.r=c0.gp(0)
c2.P(new A.m(p*14.5,-3+o*17.5),4.3,n)}p=A.M()
p.r=c0.gp(0)
c2.cT(D.fvU,3.141592653589793,3.141592653589793,!0,p)
break
case 1:p=new A.aK(v,B.ak,b9,b9,A.a([],w))
p.E(new A.b_(-15,-11))
p.E(new A.co(0,-30,15,-11))
p.E(new A.aq(13,-6))
p.E(new A.co(0,-12,-13,-6))
p.E(new A.bA())
o=A.M()
o.r=c3.c.gp(0)
c2.ae(p,o)
c2.ag(D.eIT,D.eFR,C.iX(G.nR,1.4))
o=A.M()
o.r=c0.gp(0)
c2.P(D.eJ7,3,o)
o=A.M()
o.r=c0.gp(0)
c2.P(D.eG3,3,o)
o=new A.aK(v,B.ak,b9,b9,A.a([],w))
o.E(new A.b_(-13,6))
o.E(new A.co(-12,22,0,26))
o.E(new A.co(12,22,13,6))
o.E(new A.co(8,13,0,12))
o.E(new A.co(-8,13,-13,6))
o.E(new A.bA())
p=A.M()
p.r=B.hZ.gp(0)
c2.ae(o,p)
p=new A.aK(v,B.ak,b9,b9,A.a([],w))
p.E(new A.b_(-7,8))
p.E(new A.co(0,6,7,8))
p.E(new A.co(0,10.5,-7,8))
o=A.M()
o.r=B.bP.gp(0)
c2.ae(p,o)
break
case 2:m=c3.y
if(m==null)m=c3.b
p=new A.aK(v,B.ak,b9,b9,A.a([],w))
p.E(new A.b_(-17,-4))
p.E(new A.co(-20,-27,0,-29))
p.E(new A.co(20,-27,17,-4))
p.E(new A.co(0,-14,-17,-4))
p.E(new A.bA())
o=A.M()
o.r=m.gp(0)
c2.ae(p,o)
o=A.ap(m,B.v,0.3)
o.toString
c2.cT(D.fw0,3.4,2.5,!1,C.iX(o,1.4))
o=A.ap(m,B.c,0.3)
o.toString
c2.cT(D.fvN,3.6,2.2,!1,C.iX(o,1.2))
o=new A.aK(v,B.ak,b9,b9,A.a([],w))
o.E(new A.b_(11,-22))
o.E(new A.co(27,-34,25,-19))
o.E(new A.co(18,-18,11,-22))
p=A.ap(m,B.c,0.1)
p.toString
n=A.M()
n.r=p.gp(0)
c2.ae(o,n)
n=new A.aK(v,B.ak,b9,b9,A.a([],w))
n.E(new A.b_(11,-22))
n.E(new A.co(24,-12,27,-26))
n.E(new A.co(18,-22,11,-22))
o=A.ap(m,B.v,0.2)
o.toString
p=A.M()
p.r=o.gp(0)
c2.ae(n,p)
p=A.M()
p.r=c3.c.gp(0)
c2.P(D.eFS,3,p)
break
case 3:p=A.M()
p.r=c0.gp(0)
c2.cT(D.fvY,3.204424506661589,3.015928947446201,!0,p)
for(r=-3;r<=3;++r){p=A.ap(c0,B.c,0.18)
p.toString
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.af
o.c=0.9
o.r=p.gp(0)
o.d=B.bI
o.e=B.dR
c2.ag(new A.m(r*3.6,-19+Math.abs(r)*0.8),new A.m(r*4.6,-4),o)}for(p=c3.c,l=0;l<2;++l){k=I.aFT[l]
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.af
o.c=4.5
o.r=c0.gp(0)
o.d=B.bI
o.e=B.dR
c2.ag(new A.m(k,0),new A.m(k*1.12,22),o)
for(j=0;j<3;++j){o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.r=p.gp(0)
c2.P(new A.m(k*(1+j*0.04),7+j*6.5),1.8,o)}}break
case 4:p=A.M()
p.r=c0.gp(0)
c2.cT(D.fvX,3.204424506661589,3.015928947446201,!0,p)
p=A.ap(c0,B.c,0.25)
p.toString
c2.ag(K.ab_,K.aaZ,C.iX(p,1))
break
default:p=A.M()
p.r=c0.gp(0)
c2.cT(D.fvp,3.267256359733385,2.8902652413026098,!0,p)}i=B.h.D(c4.b,0,1)*0.4+0.1
p=A.c1(D.eK5,5,8)
o=D.aim.j(i)
n=A.M()
n.r=o.gp(0)
c2.c5(p,n)
n=A.c1(D.eIM,5,8)
p=D.aim.j(i)
o=A.M()
o.r=p.gp(0)
c2.c5(n,o)
h=c4.e*2.4
o=new A.aK(v,B.ak,b9,b9,A.a([],w))
o.E(new A.b_(h-0.6,-2))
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
for(p=f<0.15,o=c3.f,n=f>0.12,e=2.5*f,d=c2.c,a0=e*2,a1=e*2.2,l=0;l<2;++l){a2=F.ht[l]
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
a6.push(new A.jQ(A.c1(new A.m(a5,-3),a3,7)))
a4.ac()
a3=a4.e
if(a3==null)a3=a4.e=new A.EJ(a4.glo().a.snapshot())
d.clipPath(a3.a,$.n0(),!0)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=D.boR.gp(0)
c2.P(new A.m(a7,a8),2.1,a3)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=B.v.gp(0)
c2.P(new A.m(a7,a8),1.05,a3)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=B.c.gp(0)
c2.P(new A.m(a7-0.7,a8-0.7),0.55,a3)
d.restore()}a3=o?D.a0h:c8.j(0.9)
a4=o?1.5:1.1
a9=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a9.b=B.af
a9.c=a4
a9.r=a3.gp(0)
a9.d=B.bI
a9.e=B.dR
a3=p?0.8:0
c2.cT(A.c1(new A.m(a5,-3+a3),Math.max(1.2,a1),7.3500000000000005),3.2986722862692828,2.827433388230814,!1,a9)
a3=c4.c
b0=-9.2-a3*2.2
a4=a2*3.6
a6=a3<0?-a3*1.6:0
a3=a3>0?a3*0.6:0
if(u)b1=B.dW
else{b1=A.ap(c0,B.v,0.2)
b1.toString}b2=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b2.b=B.af
b2.c=1.7
b2.r=b1.gp(0)
b2.d=B.bI
b2.e=B.dR
c2.ag(new A.m(a5-a4,b0-a6+0.4),new A.m(a5+a4,b0-0.6-a3),b2)}b3=B.h.D(c4.a,0,1)
if(o)b4=D.bzh
else{u=A.ap(c8,D.bsy,0.6)
u.toString
b4=u}b5=c4.b
if(b3>0.06){b6=5+B.h.D(b5,0,1)*2.2
b7=1.2+b3*6.5
b8=new A.aK(v,B.ak,b9,b9,A.a([],w))
w=-b6
b8.E(new A.b_(w,11.5))
b8.E(new A.co(0,11.5+b7*0.2-c4.b*1.5,b6,11.5))
b8.E(new A.co(0,11.5+b7*1.5+c4.b*1.5,w,11.5))
b8.E(new A.bA())
v=A.M()
v.r=D.brV.gp(0)
c2.ae(b8,v)
J.bs(d.save())
c2.nc(0,b8)
v=B.c.j(0.95)
u=A.M()
u.r=v.gp(0)
c2.aF(new A.a5(w,11,w+b6*2,13.2),u)
u=A.c1(new A.m(0,11.5+b7*1.1),b7*0.9,b6*1.4)
w=A.M()
w.r=D.bzm.gp(0)
c2.c5(u,w)
d.restore()
c2.ae(b8,C.iX(b4,1.1))}else{u=new A.aK(v,B.ak,b9,b9,A.a([],w))
p=11.5-b5*0.8
u.E(new A.b_(-5.2,p))
u.E(new A.co(0,13.1+b5*2.8,5.2,p))
c2.ae(u,C.iX(b4,1.5))
if(b5>0.6){w=new A.aK(v,B.ak,b9,b9,A.a([],w))
w.E(new A.b_(-4.6,11.8))
w.E(new A.co(0,15.1+b5*1.4,4.6,11.8))
w.E(new A.co(0,13.5,-4.6,11.8))
v=B.c.j(0.9)
u=A.M()
u.r=v.gp(0)
c2.ae(w,u)}}if(c4.b>0.2){c2.cT(D.fvE,-1.2,2.2,!1,C.iX(c8.j(0.5),0.8))
c2.cT(D.fvr,2.141592653589793,2.2,!1,C.iX(c8.j(0.5),0.8))}if(o&&c1!==2){c1=c3.c
w=A.M()
w.r=c1.gp(0)
c2.P(D.eIu,1.7,w)
w=A.M()
w.r=c1.gp(0)
c2.P(D.eIr,1.7,w)}},
iwP(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.U(),f=new A.pI(new A.pi()),e=A.wv(f,h),d=a3.a,a0=a3.b,a1=Math.min(d/450,a0/900),a2=A.M()
a2.san(A.jV(B.J,new A.m(0,a0*0.46),D.dje,D.d9s,B.w,h))
e.aF(new A.a5(0,0,0+d,0+a0),a2)
a2=e.c
J.bs(a2.save())
a2.translate((d-450*a1)/2,(a0-900*a1)/2)
e.bU(0,a1)
w=new A.e8()
w.cW(8)
for(v=0;v<120;++v){d=w.ai()
a0=w.ai()
u=w.ai()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=B.c.j(0.2+w.ai()*0.5).gp(0)
e.P(new A.m(d*450*1.4-90,a0*330-40),0.5+u*0.9,t)}J.bs(a2.save())
a2.translate(200,120)
e.jB(0,-0.5)
d=A.M()
a0=x.O
d.san(A.wF(B.J,230,A.a([D.bnt,B.L],a0),h,B.w,h,h,0))
e.c5(D.fw8,d)
a2.restore()
d=A.M()
d.san(A.wF(D.ab7,58,A.a([D.bqV,B.L],a0),h,B.w,h,h,0))
e.P(D.ab7,58,d)
d=A.M()
d.r=D.bmb.gp(0)
e.P(D.ab7,24,d)
d=A.M()
d.r=D.a0I.gp(0)
e.P(D.eGM,5,d)
d=A.M()
d.r=D.a0I.gp(0)
e.P(D.eGQ,3.4,d)
d=A.M()
d.r=D.a0I.gp(0)
e.P(D.eGP,2.4,d)
for(d=x.v,s=0;s<3;++s,g=u){u=A.a([],d)
r=new A.aK(g.r,B.ak,h,h,u)
u.push(new A.b_(-60,420))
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
g=[D.bkJ,D.bmK,D.bsS][s]
u=$.U()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=g.gp(0)
e.ae(r,t)}for(l=0;l<4;++l){o=D.cDg[l]
k=384+B.n.F(o,11)
g=o-2
d=k-24
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.b=B.af
u.c=2.4
u.r=D.a13.gp(0)
u.d=B.bI
u.e=B.dR
e.ag(new A.m(o,k),new A.m(g,d),u)
g=A.c1(new A.m(g,k-27),11,46)
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=D.a13.gp(0)
e.c5(g,u)
d=A.c1(new A.m(o-12,d),8,24)
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=D.a13.gp(0)
e.c5(d,u)}for(v=0;v<9;++v){g=B.n.F(v,3)
d=B.n.F(v,4)
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=D.bme.j(0.8).gp(0)
e.P(new A.m(20+v*52+g*7,400+d*5),1.2,u)}g=A.M()
g.san(A.jV(D.eFl,D.eFo,D.dbN,B.xT,B.w,h))
e.aF(new A.a5(-200,412,650,1300),g)
j=new A.e8()
j.cW(21)
for(v=0;v<260;++v){g=j.ai()
k=420+j.ai()*480
d=j.ai()
u=k/900+0.4
u=A.c1(new A.m(g*450,k),1+j.ai()*2*u,1.5+d*4*u)
g=j.hg()?B.c:B.v
d=new A.ar(B.V,B.S,B.X,B.Y,B.W)
d.r=g.j(0.06+j.ai()*0.06).gp(0)
e.c5(u,d)}J.bs(a2.save())
a2.translate(225,590)
e.o_(0,1,0.34)
g=A.M()
g.san(A.wF(B.J,250,A.a([D.btS,D.bn4,D.bvN],a0),A.a([0,0.8,1],x.n),B.w,h,h,0))
e.P(B.J,250,g)
a2.restore()
for(v=0;v<40;++v){o=j.ai()*450
k=640+j.ai()*260
g=j.ai()
d=A.ap(D.akQ,D.blJ,j.ai())
d.toString
for(g=k-(6+g*10),i=-1;i<=1;++i){$.U()
a0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a0.b=B.af
a0.c=1.3
a0.r=d.gp(0)
a0.d=B.bI
a0.e=B.dR
e.ag(new A.m(o+i*2,k),new A.m(o+i*5,g+Math.abs(i)*3),a0)}}C.ioZ(e)
for(l=0;l<3;++l)C.isx(e,D.aDD[l])
C.isl(e,D.eGG)
for(o=118;o<190;o+=11){g=B.n.F(o,3)
d=B.n.F(o,4)
$.U()
a0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a0.b=B.af
a0.c=2.4
a0.r=D.a1_.gp(0)
a0.d=B.bI
a0.e=B.dR
e.ag(new A.m(o,452+g),new A.m(o+1,436+d),a0)}e.ag(D.eFO,D.eG6,C.iX(D.bms,1.6))
a2.restore()
return f.nI()},
ioZ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=$.U().r,g=x.v,f=new A.aK(h,B.ak,i,i,A.a([],g))
f.E(new A.b_(358,462))
f.E(new A.i8(354,422,370,382,374,332))
f.E(new A.aq(410,332))
f.E(new A.i8(416,382,432,422,428,462))
f.E(new A.bA())
w=A.M()
w.san(A.jV(new A.m(354,0),new A.m(430,0),D.dJO,B.me,B.w,i))
d.ae(f,w)
v=new A.e8()
v.cW(4)
for(u=0;u<30;++u){t=364+v.ai()*56
s=462-v.ai()*126
w=v.ai()
r=v.ai()
q=B.v.j(0.18)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.b=B.af
p.c=1.1
p.r=q.gp(0)
p.d=B.bI
p.e=B.dR
d.ag(new A.m(t,s),new A.m(t+w*3-1.5,s+8+r*12),p)}for(o=0;o<6;++o){n=D.dot[o]
w=n.a
r=392+w*12
q=-n.b
p=r+w*52
m=336+(q*46-8)
w=p+w*42
q=m+(q*34+4)
l=A.a([],g)
k=new A.aK(h,B.ak,i,i,l)
l.push(new A.b_(r,336))
k.ac()
r=new A.co(p,m,w,q)
l.push(r)
p=k.f
if(p!=null)r.aj(p)
k.ac()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.b=B.af
r.c=8
r.r=D.aj8.gp(0)
r.d=B.bI
r.e=B.dR
d.ae(k,r)
for(j=0;j<6;++j){r=v.ai()
p=v.ai()
m=v.ai()
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=A.ap(D.bmk,D.bsQ,v.ai()).j(0.92).gp(0)
d.P(new A.m(w+(r*36-18),q+(p*18-14)),8+m*7,l)}w+=0
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.b=B.af
r.c=1.2
r.r=D.a1_.gp(0)
r.d=B.bI
r.e=B.dR
d.ag(new A.m(w,q+8),new A.m(w,q+22),r)
q=A.c1(new A.m(w,q+28),13,7)
w=new A.ar(B.V,B.S,B.X,B.Y,B.W)
w.r=D.bue.gp(0)
d.c5(q,w)}},
isx(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=b5.a,a6=b5.b,a7=b5.c,a8=b5.d,a9=a7*0.5,b0=A.c1(new A.m(a5,a6+2),a9,a7*2.8),b1=B.v.j(0.3),b2=$.U(),b3=A.M()
b3.r=b1.gp(0)
b4.c5(b0,b3)
b2=b2.r
b3=x.v
w=new A.aK(b2,B.ak,a4,a4,A.a([],b3))
b0=a5-a7
b1=a6-a8
w.E(new A.b_(b0,b1))
w.E(new A.aq(b0,a6))
v=a5+a7
w.E(new A.co(a5,a6+a7*0.22,v,a6))
w.E(new A.aq(v,b1))
w.E(new A.bA())
u=A.M()
u.san(A.jV(new A.m(b0,0),new A.m(v,0),D.doA,B.me,B.w,a4))
b4.ae(w,u)
t=new A.e8()
t.cW(B.n.S(a5*7))
v=b4.c
J.bs(v.save())
b4.nc(0,w)
for(s=0;s<40;++s){r=b0+t.ai()*a7*2
q=b1+t.ai()*a8
u=t.ai()
p=t.ai()
o=B.v.j(0.14)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.b=B.af
n.c=1
n.r=o.gp(0)
n.d=B.bI
n.e=B.dR
b4.ag(new A.m(r,q),new A.m(r+4+u*5,q+p*2-1),n)}u=b1+5
p=a7*2
o=D.akM.j(0.75)
n=A.M()
n.r=o.gp(0)
b4.aF(new A.a5(b0,u,b0+p,u+7),n)
for(u=a7/5,o=b1+12,n=b1+20,m=b0+2,l=0;l<B.h.bb(u);++l){k=m+l*10
j=A.a([],b3)
i=new A.aK(b2,B.ak,a4,a4,j)
j.push(new A.b_(k,o))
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
f.E(new A.b_(b0,b2))
for(p/=6,l=0;l<=B.h.bb(p);++l){o=(l&1)===0?0:-5
o=new A.aq(b0+l*6,b2+o)
u.push(o)
n=f.f
if(n!=null)o.aj(n)
f.ac()}b4.ae(f,C.iX(D.akM.j(0.7),1.6))
v.restore()
b0=$.U().r
b2=new A.aK(b0,B.ak,a4,a4,A.a([],b3))
u=a7*0.1
p=a5+u
o=a7*0.28
n=p-o
m=a6+1
b2.E(new A.b_(n,m))
j=a6-a8*0.55
b2.E(new A.aq(n,j))
o=p+o
b2.E(new A.co(p,a6-a8*0.82,o,j))
b2.E(new A.aq(o,m))
b2.E(new A.bA())
m=A.M()
m.r=D.akY.gp(0)
b4.ae(b2,m)
m=A.M()
m.r=D.akY.gp(0)
b4.P(new A.m(a5-a7*0.62,a6-a8*0.5),u,m)
m=b5.e
u=b1-m
b2=a7*1.38
o=a5-b2
j=b1+4
p=a5+b2
e=new A.aK(b0,B.ak,a4,a4,A.a([],b3))
e.E(new A.b_(o,j))
n=b1-m*0.55
e.E(new A.co(a5-a9,n,a5,u))
e.E(new A.co(a5+a9,n,p,j))
e.E(new A.co(a5,b1+a7*0.34,o,j))
e.E(new A.bA())
b1=A.M()
n=a7*1.4
b1.san(A.jV(new A.m(a5-n,0),new A.m(a5+n,0),D.dsr,B.me,B.w,a4))
b4.ae(e,b1)
J.bs(v.save())
b4.nc(0,e)
for(a9=p-o,s=0;s<70;++s){d=s/69
b1=Math.sin(d*3.141592653589793)
p=t.ai()
n=(t.hg()?B.v:D.blS).j(0.16)
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.b=B.af
i.c=0.9
i.r=n.gp(0)
i.d=B.bI
i.e=B.dR
b4.ag(new A.m(a5+(p-0.5)*3,u),new A.m(o+a9*d,j+b1*a7*0.3),i)}for(l=1;l<5;++l){a0=u+m*l/4.6
a1=b2*l/4.6
b1=A.a([],b3)
p=new A.aK(b0,B.ak,a4,a4,b1)
n=a0+2
b1.push(new A.b_(a5-a1,n))
p.ac()
n=new A.co(a5,a0+7+l*1.5,a5+a1,n)
b1.push(n)
b1=p.f
if(b1!=null)n.aj(b1)
p.ac()
b1=B.v.j(0.22)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.b=B.af
n.c=1.2
n.r=b1.gp(0)
n.d=B.bI
n.e=B.dR
b4.ae(p,n)}v.restore()
for(s=0;s<46;++s){d=s/45
a2=o+a9*d
a3=j+Math.sin(d*3.141592653589793)*a7*0.3
b1=t.ai()
b2=t.ai()
v=new A.ar(B.V,B.S,B.X,B.Y,B.W)
v.b=B.af
v.c=1.1
v.r=D.btj.gp(0)
v.d=B.bI
v.e=B.dR
b4.ag(new A.m(a2,a3),new A.m(a2+(b1-0.5)*2,a3+3+b2*4),v)}a9=new A.aK(b0,B.ak,a4,a4,A.a([],b3))
b0=u+4
a9.E(new A.b_(a5-2.5,b0))
a9.E(new A.aq(a5,u-7))
a9.E(new A.aq(a5+2.5,b0))
a9.E(new A.bA())
b0=A.M()
b0.r=D.bpl.gp(0)
b4.ae(a9,b0)},
isl(d,e){var w,v,u,t,s,r,q
for(w=e.a,v=e.b,u=v+0,t=v+-16,s=0;s<2;++s){r=w+I.aFQ[s]
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.b=B.af
q.c=3
q.r=D.a1_.gp(0)
q.d=B.bI
q.e=B.dR
d.ag(new A.m(r,u),new A.m(r,t),q)}u=A.c1(e.a6(0,K.aPg),24,36)
t=$.U()
r=A.M()
r.r=D.byt.gp(0)
d.c5(u,r)
t=new A.aK(t.r,B.ak,null,null,A.a([],x.v))
r=w-24
u=v-30
t.E(new A.b_(r,u))
t.E(new A.aq(w,v-54))
t.E(new A.aq(w+24,u))
t.E(new A.co(w,v-24,r,u))
t.E(new A.bA())
u=A.M()
u.r=D.ajR.gp(0)
d.ae(t,u)},
irF(d){switch(B.n.F(d,8)){case 0:return D.b4G
case 1:return D.b4E
case 2:return D.b4D
case 3:return D.b4C
case 4:return D.b4F
case 5:return D.b4H
case 6:return D.hYz
default:return D.hYy}},
TC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var w=new C.bsw()
w.a=n
w.b=q
w.c=g
w.d=r
w.y=h
w.z=i
w.e=t
w.r=o
w.x=f
w.Q=j==null?D.aba:j
w.as=k==null?D.Fp:k
C.hS4(d,e,p,C.irF(m),w,s,m,l)},
hTD(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
bXk:function bXk(){var _=this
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
tC:function tC(d,e,f,g,h,i,j,k,l,m){var _=this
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
bsw:function bsw(){var _=this
_.a=0
_.b=0.25
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0
_.as=_.Q=null
_.at=!1},
aoc:function aoc(){this.b=this.a=null},
aZq:function aZq(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bXc:function bXc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXd:function bXd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXe:function bXe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXf:function bXf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXg:function bXg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXh:function bXh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXi:function bXi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXj:function bXj(){},
bXb:function bXb(d){this.a=d},
ahH:function ahH(d,e){this.a=d
this.b=e},
afB:function afB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
NN(d){var w,v,u,t,s=A.a([],x.u)
for(w=d.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(!t.as&&B.a.i(t.b).length!==0)s.push(t)}s=new C.bVW(s)
s.bFG(d)
return s},
HD(d,e,f,g,h,i,j){var w,v=A.T(g).k("X<1>")
v=A.d9(new A.X(g,new C.fHO(f),v),v.k("L.E"))
w=A.B(v,A.a3(v).k("cl.E"))
B.d.e_(w,d)
if(w.length===0)return null
v=A.a([f],x.s)
B.d.u(v,A.cD(w,0,A.dv(3,"count",x.S),A.T(w).c))
B.d.e_(v,d)
return new C.lT(e,v,B.d.c6(v,f),h,i,"tree",j)},
iOq(c5,c6,c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4="tf",b5="child",b6="children",b7="grandfather",b8="grandmother",b9="grandparent",c0=x.N,c1=A.S(c0,x.cg),c2=new C.hkT(c1),c3=x.s,c4=A.a([],c3)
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
f=A.B(new A.X(t,new C.hkV(l),v),s)
e=h+" is the "+g+" of "+l
c2.$2("parent",C.HD(c6,"Who is the "+g+" of "+l+"?",h,f,e+".",e+". A family is a chain, and each person is a link.",20))
if(c7){d=A.B(new A.X(w,new C.hkW(i,m),p),o)
B.d.e_(d,c6)
c2.$2(b4,new C.lT("True or false: "+h+" is the "+g+" of "+l+".",A5.TW,0,"Yes, "+h+" is the "+g+" of "+l+".","",b4,15))
if(d.length!==0)c2.$2(b4,new C.lT("True or false: "+B.a.i(B.d.gH(d).b)+" is the "+g+" of "+l+".",A5.TW,1,"No, the "+g+" of "+l+" is "+h+".","",b4,15))}}a0=c5.Hb(m)
h=a0.length
if(h!==0){a1=a0[c6.aw(h)]
h=B.a.i(a1.b)
f=A.B(new A.X(t,new C.hkX(l,a0,c5),v),s)
e=a1.c
if(e===D.xn)e="son"
else e=e===D.p5?"daughter":b5
a2=l+" has "
a3=a0.length
a4=a3===1?b5:b6
c2.$2(b5,C.HD(c6,"Which of these people is a child of "+l+"?",h,f,h+" is the "+e+" of "+l+".",a2+a3+" "+a4+", and "+h+" is one of them.",20))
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
c2.$2("count",C.HD(c6,"How many children does "+l+" have?",""+h,a4,a2+e+" "+a3+".","Count them with me: "+l+" has "+e+" "+f+".",15))
if(a0.length>=2&&a0[0].Q!==a0[1].Q){h=B.a.i(B.d.gH(a0).b)
f=A.a([],c3)
for(e=A.T(a0),a2=e.k("ic<1>"),a3=new A.ic(a0,1,b3,a2),a3.mA(a0,1,b3,e.c),a3=new A.bQ(a3,a3.gI(0),a2.k("bQ<aj.E>")),a2=a2.k("aj.E");a3.A();){e=a3.d
f.push(B.a.i((e==null?a2.a(e):e).b))}c2.$2("oldest",C.HD(c6,"Who is the oldest child of "+l+"?",h,f,B.a.i(B.d.gH(a0).b)+" was born first.","The first born of "+l+" is "+B.a.i(B.d.gH(a0).b)+". The eldest child often helps to guide the younger ones.",20))}}a6=c5.atW(m)
if(a6!=null){h=B.a.i(a6.b)
f=A.B(new A.X(t,new C.hkY(l),v),s)
e=l+" is married to "+h
c2.$2("spouse",C.HD(c6,"Who is "+l+" married to?",h,f,e+".",e+". When two people marry, two families become one.",20))}if(j)i=b3
else{j=c5.c
j===$&&A.d()
i=j.h(0,k)}a7=b3
if(!(i==null)){k=i.d
if(!(k==null)){j=c5.c
j===$&&A.d()
k=j.h(0,k)
a7=k}}if(a7!=null){k=B.a.i(a7.b)
j=A.B(new A.X(t,new C.hkZ(l),v),s)
h=k+" is the "
f=a7.c
e=f===D.xn
if(e)a2=b7
else a2=f===D.p5?b8:b9
if(e)f=b7
else f=f===D.p5?b8:b9
c2.$2("grand",C.HD(c6,"Who is the grandparent of "+l+"?",k,j,h+a2+" of "+l+".",h+f+" of "+l+", two steps up the tree.",20))}a8=c5.aQ4(m)
k=a8.length
if(k!==0){k=B.a.i(a8[c6.aw(k)].b)
j=A.B(new A.X(t,new C.hl_(l,a8,c5),v),s)
h=k+" and "+l
c2.$2("sibling",C.HD(c6,"Who is a brother or sister of "+l+"?",k,j,h+" share the same parent.",h+" are brother and sister: the same roots, two branches.",20))}k=B.a.i(m.x)
if(k.length!==0){j=A.B(r,c0)
B.d.u(j,D.cWn)
h=l+" was born in "+k
c2.$2("place",C.HD(c6,"Where was "+l+" born?",k,j,h+".",h+". Every one of us comes from a place.",20))}k=B.a.i(m.z)
if(k.length!==0){j=A.B(q,c0)
B.d.u(j,D.dcV)
h=l+" works as "+k
f=h+"."
c2.$2("job",C.HD(c6,"What work does "+l+" do?",k,j,f,h+". Work is how we serve the family and the village.",20))
h=A.a([],c3)
for(j=w.length,a9=0;a9<w.length;w.length===j||(0,A.I)(w),++a9){b0=w[a9]
if(B.a.i(b0.z).toLowerCase()!==k.toLowerCase())h.push(B.a.i(b0.b))}c2.$2("who",C.HD(c6,"Who works as "+k+"?",l,h,f,"Remember: "+l+" works as "+k+".",20))}k=A.ag("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cH(m.w)
b1=k==null?b3:k.b[1]
if(b1!=null){b2=A.jd(b1,b3,b3)
c2.$2("year",C.HD(c6,"In which year was "+l+" born?",b1,A.a([""+(b2+2),""+(b2-3),""+(b2+5),""+(b2-1)],c3),l+" was born in "+b1+".",l+" was born in the year "+b1+".",25))}}return c1},
bI3(d,e,f,g){var w,v,u,t,s,r,q,p,o,n={},m=C.NN(d),l=new A.e8()
l.cW(f)
w=C.iOq(m,l,g)
for(v=new A.dy(w,w.r,w.e);v.A();)J.hAN(v.d,l)
v=A.a3(w).k("cx<1>")
u=A.B(new A.cx(w,v),v.k("L.E"))
B.d.e_(u,l)
t=A.a([],x.J)
s=A.aT(x.N)
n.a=0
for(;;){if(!(t.length<e&&B.d.aR(u,new C.fVI(n,w))))break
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
if(v<e){v=A.B(D.aCF,x.df)
B.d.e_(v,l)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.I)(v),++r){o=v[r]
if(t.length>=e)break
t.push(C.hSb(o,l))}}else if(!g&&v>3){o=C.hSb(D.aCF[l.aw(14)],l)
t[t.length-1-l.aw(3)]=o}return t},
hSb(d,e){var w=d.b,v=w[d.c]
w=A.B(w,x.N)
B.d.e_(w,e)
return new C.lT(d.a,w,B.d.c6(w,v),d.d,d.e,d.f,d.r)},
hXQ(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=C.NN(a2),a1=new A.e8()
a1.cW(a3)
w=A.a([],x.ar)
v=x.u
u=A.a([],v)
for(t=a0.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
if(a0.Hb(q).length>=2)u.push(q)}B.d.e_(u,a1)
for(s=u.length,p=x.t,o=x.s,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){n=u[r]
m=a0.Hb(n)
l=A.T(m)
k=new A.ic(m,0,5,l.k("ic<1>"))
k.mA(m,0,5,l.c)
j=k.d7(0)
if(new A.O(j,new C.hb4(),A.T(j).k("O<1,G>")).fL(0).a<j.length)continue
m=B.a.i(n.b)
l=A.a([],o)
for(k=j.length,i=0;i<j.length;j.length===k||(0,A.I)(j),++i)l.push(B.a.i(j[i].b))
k=A.a([],p)
for(h=0;h<j.length;++h)k.push(h)
g=A.a([],p)
for(f=j.length,i=0;i<j.length;j.length===f||(0,A.I)(j),++i)g.push(C.aVc(a0,j[i]))
w.push(new C.awq("The children of "+m,"Tap two people to swap them. Put them in a line from the oldest to the youngest.",g,l,k))
if(w.length>=4)return w}u=x.S
e=A.S(u,x.do)
for(s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
J.bU(e.bY(0,a0.ap3(q),new C.hb5()),q)}if(e.a>=2&&w.length<4){t=e.$ti.k("cx<1>")
d=A.B(new A.cx(e,t),t.k("L.E"))
B.d.fn(d)
v=A.a([],v)
for(u=A.cD(d,0,A.dv(5,"count",u),A.T(d).c),t=u.$ti,u=new A.bQ(u,u.gI(0),t.k("bQ<aj.E>")),t=t.k("aj.E");u.A();){s=u.d
s=e.h(0,s==null?t.a(s):s)
s.toString
m=J.cK(s)
m.e_(s,a1)
v.push(m.gH(s))}u=A.a([],o)
for(t=v.length,r=0;r<v.length;v.length===t||(0,A.I)(v),++r)u.push(B.a.i(v[r].b))
t=A.a([],p)
for(h=0;h<v.length;++h)t.push(h)
s=A.a([],p)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.I)(v),++r)s.push(C.aVc(a0,v[r]))
w.push(new C.awq("Which generation comes first?","Tap two people to swap them. Put the eldest generation first and the youngest last.",s,u,t))}return w},
aTA(d){return B.d.aqw(D.aFa,new C.fRy(d))},
iDC(d){return A.nV(new A.X(D.aFa,new C.fYZ(d),x.av))},
bWK(d){return C.i6I(d)},
i6I(d){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bWK=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bWK)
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
return A.i($async$bWK,v)},
Cf(d,e){return C.i6F(d,e)},
i6F(d,e){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o,n,m
var $async$Cf=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Cf)
case 7:r=g
p=B.a.i(d)
o=A.ew(J.t(r.a,"ngmy_family_stars_v1_"+p.toLowerCase()))
if(o==null)o=0
q=o+(e<0?0:e)
w=8
return A.b(r.aA("Int","ngmy_family_stars_v1_"+p.toLowerCase(),q),$async$Cf)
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
return A.i($async$Cf,v)},
bWJ(d,e,f){return C.i6G(d,e,f)},
i6G(d,e,f){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
var $async$bWJ=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$bWJ)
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
return A.i($async$bWJ,v)},
Cg(d,e,f,g){return C.i6H(d,e,f,g)},
i6H(d,e,f,g){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$Cg=A.e(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Cg)
case 7:r=i
p=B.a.i(d)
o=A.ew(J.t(r.a,"ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f))
q=o==null?0:o
w=g>q?8:9
break
case 8:w=10
return A.b(r.aA("Int","ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f,g),$async$Cg)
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
return A.i($async$Cg,v)},
bKn(d,e,f){var w
if(f<=0)return 0
w=d===f?20:0
return d*5+w+Math.min(e,8)},
hn_(d,e,f,g){return new C.amK(g,d==null?A.a(["","","",""],x.s):d,e,f)},
i4J(d){var w,v,u,t=d.h(0,"q")
t=J.k(t==null?"":t)
w=A.a([],x.s)
v=x.j
u=J.aL(v.b(d.h(0,"a"))?v.a(d.h(0,"a")):B.bK)
while(u.A())w.push(J.k(u.gO(u)))
u=x.N
w=A.cD(w,0,A.dv(4,"count",x.S),u).d7(0)
B.d.u(w,A.c4(Math.max(0,4-(v.b(d.h(0,"a"))?J.ab(v.a(d.h(0,"a"))):0)),"",!1,u))
v=A.aJ(d.h(0,"c"))
v=v==null?null:B.h.L(v)
v=B.n.D(v==null?0:v,0,3)
u=A.aJ(d.h(0,"s"))
u=u==null?null:B.h.L(u)
return C.hn_(w,v,B.n.D(u==null?20:u,5,60),t)},
hBY(d){var w,v,u,t,s,r,q=J.a0(d),p=q.h(d,"id")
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
if(u.b(r))v.push(C.i4J(A.a1(r,t,s)))}return new C.Nv(p,w,v)},
hvQ(d){var w,v=A.a([],x.c)
for(w=J.aL(d.z);w.A();)v.push(C.hBY(w.gO(w)))
return v},
aVc(d,e){var w=e.c===D.p5
if(d.ap3(e)===0&&d.Hb(e).length!==0)return w?0:1
if(d.Hb(e).length!==0||d.atW(e)!=null)return w?2:3
return w?4:5},
hYW(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.NN(a4),a3=new A.e8()
a3.cW(a5)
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
j=i.h(0,k)}h=a2.Hb(m)
g=a2.atW(m)
f=a2.aQ4(m)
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
B.d.aZ(l,new C.hlj())
d=B.a.i(m.b)
a0=A.B(new A.X(s,new C.hlk(d),o),n)
B.d.e_(a0,a3)
k=A.a([d],t)
i=A.T(a0)
a1=new A.ic(a0,0,3,i.k("ic<1>"))
a1.mA(a0,0,3,i.c)
B.d.u(k,a1)
B.d.e_(k,a3)
a1=C.aVc(a2,m)
i=new A.ic(l,0,4,p)
i.mA(l,0,4,r)
w.push(new C.bdJ(d,a1,i.d7(0),k))
if(w.length>=5)break}return w},
hPe(d){return B.a.q(d,"married to")||B.a.q(d," of ")||B.a.X(d,"My ")?1:0},
hY0(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.NN(a4),a3=new A.e8()
a3.cW(a5)
w=A.a([],x.gy)
v=x.u
u=A.a([],v)
for(t=a2.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
if(a2.Hb(q).length>=2)u.push(q)}B.d.e_(u,a3)
for(s=u.length,p=x.t,o=x.s,n=x.P,m=x.fT,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){l=u[r]
k=a2.Hb(l)
j=A.T(k)
i=new A.ic(k,0,4,j.k("ic<1>"))
i.mA(k,0,4,j.c)
h=i.d7(0)
i=A.a([],v)
for(k=t.length,j=l.a,g=0;g<t.length;t.length===k||(0,A.I)(t),++g){q=t[g]
if(q.a!==j&&!B.d.aR(h,new C.hbH(q))&&q.d!==j)i.push(q)}B.d.e_(i,a3)
k=i.length
if(k===0)continue
k=Math.min(2,k)
j=new A.ic(i,0,k,m)
j.mA(i,0,k,n)
f=j.d7(0)
j=B.a.i(l.b)
k=C.aVc(a2,l)
i=A.a([],o)
for(e=h.length,g=0;g<h.length;h.length===e||(0,A.I)(h),++g)i.push(B.a.i(h[g].b))
e=A.a([],p)
for(d=h.length,g=0;g<h.length;h.length===d||(0,A.I)(h),++g)e.push(C.aVc(a2,h[g]))
d=A.a([],o)
for(a0=f.length,g=0;g<f.length;f.length===a0||(0,A.I)(f),++g)d.push(B.a.i(f[g].b))
a0=A.a([],p)
for(a1=f.length,g=0;g<f.length;f.length===a1||(0,A.I)(f),++g)a0.push(C.aVc(a2,f[g]))
w.push(new C.abF(j,k,i,e,d,a0))
if(w.length>=3)break}return w},
lT:function lT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bVW:function bVW(d){this.b=d
this.c=$},
bVX:function bVX(){},
bVY:function bVY(d){this.a=d},
fHO:function fHO(d){this.a=d},
hkT:function hkT(d){this.a=d},
hkU:function hkU(){},
hkV:function hkV(d){this.a=d},
hkW:function hkW(d,e){this.a=d
this.b=e},
hkX:function hkX(d,e,f){this.a=d
this.b=e
this.c=f},
hkS:function hkS(d,e){this.a=d
this.b=e},
hkY:function hkY(d){this.a=d},
hkZ:function hkZ(d){this.a=d},
hl_:function hl_(d,e,f){this.a=d
this.b=e
this.c=f},
hkR:function hkR(d,e){this.a=d
this.b=e},
fVI:function fVI(d,e){this.a=d
this.b=e},
awq:function awq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
hb4:function hb4(){},
hb5:function hb5(){},
A4:function A4(d,e,f){this.a=d
this.b=e
this.c=f},
fRy:function fRy(d){this.a=d},
fYZ:function fYZ(d){this.a=d},
amK:function amK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQI:function bQI(){},
Nv:function Nv(d,e,f){this.a=d
this.b=e
this.c=f},
bdJ:function bdJ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
hlj:function hlj(){},
hlk:function hlk(d){this.a=d},
abF:function abF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hbH:function hbH(d){this.a=d},
bl7:function bl7(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=-0.05
_.f=_.e=!1
_.r=0},
ahF:function ahF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=1},
am1:function am1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am2:function am2(d,e,f,g,h){var _=this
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
_.bz$=g
_.ab$=h
_.c=_.a=null},
bOQ:function bOQ(d){this.a=d},
bOL:function bOL(){},
bOR:function bOR(){},
bOJ:function bOJ(){},
bOK:function bOK(){},
bOP:function bOP(d){this.a=d},
bOM:function bOM(d,e){this.a=d
this.b=e},
bOO:function bOO(d,e){this.a=d
this.b=e},
bON:function bON(d,e){this.a=d
this.b=e},
bOI:function bOI(d){this.a=d},
bgd:function bgd(d,e){this.b=d
this.a=e},
RF:function RF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aDR:function aDR(d,e,f){this.b=d
this.c=e
this.a=f},
aCd:function aCd(d,e,f){this.a=d
this.b=e
this.c=f},
ax0:function ax0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ax1:function ax1(d,e,f){var _=this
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
cvd:function cvd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cve:function cve(d){this.a=d},
cvc:function cvc(d){this.a=d},
cvf:function cvf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cvg:function cvg(){},
cvh:function cvh(d,e){this.a=d
this.b=e},
cvi:function cvi(){},
cvj:function cvj(d){this.a=d},
cv9:function cv9(d){this.a=d},
cva:function cva(d,e){this.a=d
this.b=e},
cvb:function cvb(d,e,f){this.a=d
this.b=e
this.c=f},
cv4:function cv4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cv6:function cv6(d,e){this.a=d
this.b=e},
cv7:function cv7(d,e){this.a=d
this.b=e},
cv5:function cv5(d,e){this.a=d
this.b=e},
cv3:function cv3(){},
cv8:function cv8(){},
bfH:function bfH(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cVB:function cVB(){},
aAZ:function aAZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aB_:function aB_(d){var _=this
_.d=$
_.e=0
_.f=1
_.y=_.x=_.w=_.r=0
_.z=d
_.Q=-1
_.ax=_.at=_.as=!1
_.ay=0
_.c=_.a=_.ch=null},
cKb:function cKb(d){this.a=d},
cKa:function cKa(d){this.a=d},
cKj:function cKj(d,e){this.a=d
this.b=e},
cKk:function cKk(d,e){this.a=d
this.b=e},
cKl:function cKl(d){this.a=d},
cKi:function cKi(d){this.a=d},
cKm:function cKm(d){this.a=d},
cKn:function cKn(d,e){this.a=d
this.b=e},
cKo:function cKo(){},
cKp:function cKp(d){this.a=d},
cKd:function cKd(d){this.a=d},
cKe:function cKe(d,e){this.a=d
this.b=e},
cKc:function cKc(d,e){this.a=d
this.b=e},
cKf:function cKf(){},
cKg:function cKg(){},
cKh:function cKh(d,e){this.a=d
this.b=e},
aBY:function aBY(){},
aJu:function aJu(){},
htm(d){var w=d.a,v=d.b,u=Math.min(w/450,v/900)
return new A.buV((w-450*u)/2,(v-900*u)/2,u)},
aht:function aht(){},
fjr:function fjr(d){this.a=d},
aNp:function aNp(d){var _=this
_.a=d
_.b=null
_.c=""
_.d=0},
ftQ:function ftQ(d){this.a=d},
ao2:function ao2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao3:function ao3(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=$
_.w=e
_.z=_.y=_.x=0
_.at=_.as=_.Q=!1
_.ay=_.ax=-9
_.qz$=f
_.Nk$=g
_.apB$=h
_.bz$=i
_.ab$=j
_.c=_.a=null},
bWI:function bWI(d){this.a=d},
bWH:function bWH(){},
bWF:function bWF(d){this.a=d},
bWD:function bWD(){},
bWE:function bWE(d){this.a=d},
bWA:function bWA(d,e){this.a=d
this.b=e},
bWB:function bWB(){},
bWC:function bWC(d){this.a=d},
bWG:function bWG(d,e){this.a=d
this.b=e},
bWz:function bWz(d){this.a=d},
bwF:function bwF(d,e){this.b=d
this.a=e},
fjs:function fjs(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fjt:function fjt(d,e,f){this.a=d
this.b=e
this.c=f},
fju:function fju(d,e,f){this.a=d
this.b=e
this.c=f},
fjv:function fjv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fjw:function fjw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fjx:function fjx(){},
ao0:function ao0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ao1:function ao1(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.x=_.w=_.r=_.f=0
_.y=-1
_.Q=_.z=$
_.as=e
_.ch=_.ay=_.ax=_.at=!1
_.cx=_.CW=-9
_.qz$=f
_.Nk$=g
_.apB$=h
_.bz$=i
_.ab$=j
_.c=_.a=null},
bWl:function bWl(){},
bWw:function bWw(d,e){this.a=d
this.b=e},
bWx:function bWx(d){this.a=d},
bWy:function bWy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bWs:function bWs(){},
bWr:function bWr(d,e){this.a=d
this.b=e},
bWt:function bWt(d,e){this.a=d
this.b=e},
bWu:function bWu(){},
bWv:function bWv(d){this.a=d},
bWn:function bWn(d){this.a=d},
bWo:function bWo(d){this.a=d},
bWp:function bWp(d){this.a=d},
bWm:function bWm(d,e){this.a=d
this.b=e},
bWq:function bWq(d){this.a=d},
bmY:function bmY(d,e){this.b=d
this.a=e},
dyU:function dyU(){},
a3w:function a3w(d,e){this.a=d
this.b=e},
anX:function anX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
anY:function anY(d,e,f,g,h,i){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=-1
_.at=_.as=_.z=_.y=_.x=0
_.ch=_.ay=_.ax=!1
_.cy=_.cx=_.CW=0
_.db=2.6
_.qz$=e
_.Nk$=f
_.apB$=g
_.bz$=h
_.ab$=i
_.c=_.a=null},
bW7:function bW7(d){this.a=d},
bW6:function bW6(){},
bW5:function bW5(){},
bW_:function bW_(){},
bW0:function bW0(){},
bW4:function bW4(d,e,f){this.a=d
this.b=e
this.c=f},
bW3:function bW3(d){this.a=d},
bW1:function bW1(d,e){this.a=d
this.b=e},
bW2:function bW2(d){this.a=d},
bmn:function bmn(d,e){this.b=d
this.a=e},
aDU:function aDU(){},
bjU:function bjU(){},
aDW:function aDW(){},
bjV:function bjV(){},
aDX:function aDX(){},
bjW:function bjW(){},
uQ(d,e,f,g,h){var w,v,u=null,t=A.o(18),s=A.a([],x.V)
s.push(new A.ac(0,B.G,f.j(0.4),B.hH,14))
w=x.p
v=A.a([],w)
if(g!=null)B.d.u(v,A.a([A.V(g,h,u,u,u,20),B.aa],w))
v.push(A.c(d,u,u,u,u,u,u,A.l(u,u,h,u,u,u,u,u,u,u,u,15,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u))
return A.aA(u,A.q(u,A.A(v,B.l,u,B.e,B.P,0,u,u),B.f,u,u,new A.p(f,u,u,t,s,u,B.m),u,u,u,u,B.PT,u,u,u),B.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,u,!1,B.a4)},
hCL(d,e,f,g,h,i,j){return new C.anZ(i,h,d,j,e,f,g,null)},
a87:function a87(d,e){this.c=d
this.a=e},
bmu:function bmu(d){this.a=d},
u1:function u1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bVZ:function bVZ(d){this.a=d},
J3:function J3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Xm:function Xm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bpk:function bpk(d,e){var _=this
_.d=$
_.e=0
_.f=d
_.r=e
_.c=_.a=null},
e9E:function e9E(d,e){this.a=d
this.b=e},
e9F:function e9F(d){this.a=d},
e9G:function e9G(d,e){this.a=d
this.b=e},
e9C:function e9C(d){this.a=d},
e9D:function e9D(d){this.a=d},
e9B:function e9B(d){this.a=d},
e9z:function e9z(d){this.a=d},
e9A:function e9A(d){this.a=d},
e9y:function e9y(d,e){this.a=d
this.b=e},
e9H:function e9H(d){this.a=d},
e9I:function e9I(d,e){this.a=d
this.b=e},
e9J:function e9J(d,e){this.a=d
this.b=e},
e9K:function e9K(d,e){this.a=d
this.b=e},
e9N:function e9N(d,e){this.a=d
this.b=e},
e9O:function e9O(d,e){this.a=d
this.b=e},
e9P:function e9P(d,e){this.a=d
this.b=e},
e9Q:function e9Q(d,e){this.a=d
this.b=e},
e9R:function e9R(d,e){this.a=d
this.b=e},
e9S:function e9S(d,e,f){this.a=d
this.b=e
this.c=f},
e9T:function e9T(d,e){this.a=d
this.b=e},
e9U:function e9U(d,e){this.a=d
this.b=e},
e9L:function e9L(d){this.a=d},
e9M:function e9M(d){this.a=d},
a1i:function a1i(d,e){this.a=d
this.b=e},
anZ:function anZ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
ao_:function ao_(d){var _=this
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
bWj:function bWj(d){this.a=d},
bWk:function bWk(d){this.a=d},
bWi:function bWi(d){this.a=d},
bW9:function bW9(d){this.a=d},
bWa:function bWa(d){this.a=d},
bW8:function bW8(d){this.a=d},
bWf:function bWf(d,e,f){this.a=d
this.b=e
this.c=f},
bWg:function bWg(d){this.a=d},
bWc:function bWc(d,e){this.a=d
this.b=e},
bWd:function bWd(d,e,f){this.a=d
this.b=e
this.c=f},
bWh:function bWh(){},
bWe:function bWe(d,e){this.a=d
this.b=e},
bWb:function bWb(d){this.a=d},
V1:function V1(d,e){this.c=d
this.a=e},
anW:function anW(d){var _=this
_.e=_.d=$
_.f=d
_.c=_.a=null},
bVK:function bVK(d){this.a=d},
bVL:function bVL(d){this.a=d},
bVV:function bVV(){},
bVU:function bVU(d,e,f){this.a=d
this.b=e
this.c=f},
bVP:function bVP(d,e){this.a=d
this.b=e},
bVO:function bVO(d,e){this.a=d
this.b=e},
bVQ:function bVQ(d){this.a=d},
bVR:function bVR(d,e){this.a=d
this.b=e},
bVS:function bVS(d,e){this.a=d
this.b=e},
bVN:function bVN(d,e){this.a=d
this.b=e},
bVT:function bVT(d,e,f){this.a=d
this.b=e
this.c=f},
bVM:function bVM(d,e){this.a=d
this.b=e},
iC4(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="(1[5-9]\\d\\d|20\\d\\d)",a4=C.akN(a6),a5=a4.length
if(a5===0)return""
w=A.S(x.N,x.P)
for(v=0;v<a4.length;a4.length===a5||(0,A.I)(a4),++v){u=a4[v]
w.n(0,u.a,u)}t=A.bD(new A.W(Date.now(),0,!1))
s=new C.fVa(w,a4)
a5=a4.length
r='Family tree "'+a6.b+'" ('+a5+" people):\n"
for(q=A.T(a4),p=q.k("X<1>"),q=q.k("cQ<1,n>"),o=q.k("L.E"),n=x.s,v=0;v<a4.length;a4.length===a5||(0,A.I)(a4),++v){u=a4[v]
m=A.a([],n)
l=u.c
if(l!==D.zU)m.push(l===D.xn?"male":"female")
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
if(l&&h==null)m.push("about "+(t-A.jd(j,a2,a2))+" years old")
if(l&&h!=null)m.push("lived about "+(A.jd(h,a2,a2)-A.jd(j,a2,a2))+" years")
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
m.push("child of "+l+k)}a0=A.B(new A.cQ(new A.X(a4,new C.fV8(u,f),p),new C.fV9(),q),o)
if(a0.length!==0)m.push("children: "+B.d.aK(a0,", "))
l=m.length===0?"":" \u2014 "+B.d.aK(m,"; ")
l=r+("- "+u.b+l)
a1=B.a.i(u.r)
r=a1.length
if(r!==0){l+=". Notes: "+(r>600?B.a.av(a1,0,600)+"\u2026":a1)
r=l}else r=l
r+="\n"}return B.a.i(r.charCodeAt(0)==0?r:r)},
iC5(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=C.akN(a0),d=e.length
if(d===0)return""
w=x.N
v=A.S(w,x.P)
for(u=0;t=e.length,u<t;e.length===d||(0,A.I)(e),++u){s=e[u]
v.n(0,s.a,s)}r=new C.fVf(v,e)
q=new C.fVd(v)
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
d=A.d9(new A.bb(p,d),d.k("L.E"))
n=A.B(d,A.a3(d).k("cl.E"))
B.d.fn(n)
for(d=n.length,w=x.s,u=0,t="";u<n.length;n.length===d||(0,A.I)(n),++u){m=n[u]
t+="Generation "+(m+1)+"\n"
for(l=B.d.gad(e),k=new A.eu(l,new C.fVe(p,m));k.A();t=f){j=l.gO(0)
i=A.a([],w)
h=r.$1(j)
if(h!=null)i.push("married to "+v.h(0,h).b)
g=j.d
if(g!=null&&v.am(0,g)&&h!==g)i.push("child of "+v.h(0,g).b)
j=j.b
f=i.length===0?"":" \u2014 "+B.d.aK(i,", ")
f=t+("\u2022 "+j+f+"\n")}t+="\n"}return B.a.i(t.charCodeAt(0)==0?t:t)},
imf(d,e,f,g){var w,v,u=C.iC6(d,e)
if(u<=0||f.length<=u)return new A.ah7(!1,D.EI,f)
if(g.q(0,e.a))return new A.ah7(!1,D.EI,f)
w=A.T(f).c
v=A.cD(f,0,A.dv(u,"count",x.S),w).d7(0)
return new A.ah7(!0,A.cD(f,u,null,w).d7(0),v)},
img(d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=d5?d3.f:C.akN(d3),d2=d1.length
if(d2===0)return D.hVz
w=x.N
v=A.S(w,x.P)
for(u=0;u<d1.length;d1.length===d2||(0,A.I)(d1),++u){t=d1[u]
v.bY(0,t.a,new C.dnx(t))}s=new C.dnO(v)
d2=x.dy
r=A.S(w,d2)
q=new C.dnG(r)
for(p=new A.dy(v,v.r,v.e);p.A();){o=p.d
n=o.e
if(!s.$1(n)||n===o.a)continue
o=o.a
n.toString
q.$2(o,n)
q.$2(n,o)}m=new C.dnF(r)
l=A.S(w,x.do)
for(p=new A.dy(v,v.r,v.e);p.A();){o=p.d
k=o.d
j=!0
if(s.$1(k)){i=o.a
if(k!==i){k.toString
j=m.$2(k,i)}}if(j)continue
J.bU(l.bY(0,k,new C.dny()),o)}h=new C.dnE(s)
g=new C.dnD(l,r)
p=v.$ti.k("bb<2>")
o=p.k("X<L.E>")
f=A.B(new A.X(new A.bb(v,p),new C.dnz(h),o),o.k("L.E"))
e=f.length===0?new A.bb(v,p).gH(0):B.d.gH(f)
p=f.length
if(p>1)for(d=-1,u=0;u<f.length;f.length===p||(0,A.I)(f),++u){t=f[u]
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
a9=new C.dnM(new C.dnI(a1,a2,v,r,a3,l,d3,d4,a4,a5,a6),a8,A.S(p,d2),a7)
p=e.a
a9.$2(p,0)
for(o=new A.dy(v,v.r,v.e),j=a2.gaoy(a2);o.A();){b0=o.d
i=b0.a
if(a1.q(0,i))continue
b1=A.eC([i],w)
for(;h.$1(b0);b0=k){k=v.h(0,b0.d)
i=k.a
if(a1.q(0,i)||!b1.K(0,i))break}if(h.$1(b0)&&a2.am(0,b0.d)){i=a2.h(0,b0.d)
i.toString
b2=i+1}else{i=r.h(0,b0.a)
b3=A.nV(J.dM(i==null?B.M:i,j))
if(b3!=null){i=a2.h(0,b3)
i.toString
b2=i}else b2=0}a9.$2(b0.a,b2)}b4=A.S(w,x.dO)
b5=A.a([],x.M)
b6=A.S(w,d2)
b7=new C.dnw(a2,new C.dnN(),b6,a3,b4,v,a4,a5,a6,b5)
for(d2=a8.length,u=0;u<a8.length;a8.length===d2||(0,A.I)(a8),++u){b8=a8[u]
w=a7.h(0,b8)
w.toString
b7.$2(b8,w)}for(d2=new A.dy(b4,b4.r,b4.e),b9=1/0,c0=0,c1=16;d2.A();){w=d2.d.b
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
b4.n(0,b8,new C.Hb(o,new A.m(j.a+c2,j.b)))}for(d2=b5.length,c4=0;c4<d2;++c4){c5=b5[c4]
w=c5.b
b5[c4]=new C.Lz(c5.a,new A.m(w.a+c2,w.b),c5.c,c5.d)}d2=b6.$ti.k("cx<1>")
d2=A.B(new A.cx(b6,d2),d2.k("L.E"))
w=d2.length
u=0
for(;u<d2.length;d2.length===w||(0,A.I)(d2),++u){b8=d2[u]
o=b6.h(0,b8)
o.toString
b6.n(0,b8,o+c2)}c6=A.a([],x.dE)
a3.bP(0,new C.dnA(c6,b4))
for(d2=new A.ck(a4,a4.$ti.k("ck<1,2>")).gad(0),w=x.g;d2.A();){c7=d2.d
c8=c7.a
c9=b6.h(0,c8)
if(c9==null)continue
o=A.a([],w)
for(j=J.aL(c7.b);j.A();){i=j.gO(j)
if(b6.am(0,i)){d0=b6.h(0,i)
d0.toString
o.push(new A.m(d0,b4.h(0,i).b.b))}}for(j=B.d.gad(b5),i=new A.eu(j,new C.dnB(c8));i.A();)o.push(j.gO(0).b)
if(o.length===0)continue
B.d.aZ(o,new C.dnC())
c6.push(new C.aNj(new A.m(c9,b4.h(0,c8).b.b+112),B.J,!1,o))}return new C.bk_(b4,c6,b5,c0+c2+24,c1+24,p,b6.h(0,p))},
hT_(d){var w=A.ag("(1[5-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cH(d)
return w==null?null:w.b[1]},
hM8(d,e,f,g,h,i,j,k,l,m,n){return new C.a1y(k,f,j,e,l,n,m,d,g,h,i,null)},
aFX(d,e,f,g,h,i,j){return new C.bnP(i,d,e,f,j,h,g,null)},
ata:function ata(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHw:function aHw(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
ebj:function ebj(d){this.a=d},
ebi:function ebi(d){this.a=d},
ebl:function ebl(d,e){this.a=d
this.b=e},
ebm:function ebm(d,e){this.a=d
this.b=e},
ebn:function ebn(d){this.a=d},
ebh:function ebh(d,e){this.a=d
this.b=e},
ebk:function ebk(d){this.a=d},
ebp:function ebp(d){this.a=d},
ebo:function ebo(d,e){this.a=d
this.b=e},
at4:function at4(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHt:function aHt(d,e,f){var _=this
_.d=$
_.e=d
_.f=!1
_.r=e
_.w=f
_.x=!1
_.c=_.a=_.y=null},
eaK:function eaK(d){this.a=d},
eaI:function eaI(d){this.a=d},
eaJ:function eaJ(d){this.a=d},
eaL:function eaL(d,e){this.a=d
this.b=e},
eaF:function eaF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ea6:function ea6(d){this.a=d},
ea7:function ea7(d,e){this.a=d
this.b=e},
eao:function eao(d){this.a=d},
eam:function eam(d){this.a=d},
ean:function ean(d,e){this.a=d
this.b=e},
eap:function eap(d){this.a=d},
eaq:function eaq(d,e){this.a=d
this.b=e},
eaE:function eaE(d,e){this.a=d
this.b=e},
eal:function eal(d){this.a=d},
eak:function eak(d){this.a=d},
eaj:function eaj(d,e){this.a=d
this.b=e},
eaB:function eaB(){},
eaC:function eaC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eaA:function eaA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eau:function eau(d){this.a=d},
eav:function eav(d,e,f){this.a=d
this.b=e
this.c=f},
eat:function eat(d,e){this.a=d
this.b=e},
eaw:function eaw(d,e){this.a=d
this.b=e},
ear:function ear(d,e){this.a=d
this.b=e},
eas:function eas(){},
eax:function eax(d,e){this.a=d
this.b=e},
eay:function eay(d){this.a=d},
eaz:function eaz(d,e){this.a=d
this.b=e},
eaD:function eaD(d,e){this.a=d
this.b=e},
e9V:function e9V(d,e){this.a=d
this.b=e},
e9W:function e9W(d,e){this.a=d
this.b=e},
eaN:function eaN(d,e,f){this.a=d
this.b=e
this.c=f},
eaH:function eaH(d,e,f){this.a=d
this.b=e
this.c=f},
eaG:function eaG(d){this.a=d},
e9X:function e9X(d){this.a=d},
e9Y:function e9Y(d){this.a=d},
e9Z:function e9Z(){},
ea_:function ea_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ea3:function ea3(d,e){this.a=d
this.b=e},
ea2:function ea2(d,e){this.a=d
this.b=e},
ea1:function ea1(d){this.a=d},
ea4:function ea4(d,e){this.a=d
this.b=e},
ea0:function ea0(d){this.a=d},
eaM:function eaM(d){this.a=d},
eag:function eag(){},
eah:function eah(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eaf:function eaf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eab:function eab(d,e,f){this.a=d
this.b=e
this.c=f},
eaa:function eaa(d,e,f){this.a=d
this.b=e
this.c=f},
ea8:function ea8(d,e){this.a=d
this.b=e},
eac:function eac(d){this.a=d},
ead:function ead(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ea9:function ea9(d,e){this.a=d
this.b=e},
eae:function eae(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eai:function eai(d,e){this.a=d
this.b=e},
eaU:function eaU(){},
eaV:function eaV(d,e){this.a=d
this.b=e},
eaW:function eaW(d){this.a=d},
eaX:function eaX(d,e){this.a=d
this.b=e},
eaQ:function eaQ(d){this.a=d},
eaO:function eaO(d,e){this.a=d
this.b=e},
eaR:function eaR(d,e){this.a=d
this.b=e},
eaS:function eaS(d,e){this.a=d
this.b=e},
eaT:function eaT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eaY:function eaY(d){this.a=d},
eaP:function eaP(d){this.a=d},
ea5:function ea5(d){this.a=d},
bjY:function bjY(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
dnu:function dnu(d){this.a=d},
dnt:function dnt(d,e){this.a=d
this.b=e},
dnv:function dnv(d){this.a=d},
dns:function dns(d,e){this.a=d
this.b=e},
fVa:function fVa(d,e){this.a=d
this.b=e},
fVb:function fVb(d){this.a=d},
fVc:function fVc(){},
fV8:function fV8(d,e){this.a=d
this.b=e},
fV9:function fV9(){},
fVf:function fVf(d,e){this.a=d
this.b=e},
fVg:function fVg(d){this.a=d},
fVh:function fVh(){},
fVd:function fVd(d){this.a=d},
fVe:function fVe(d,e){this.a=d
this.b=e},
Lz:function Lz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Hb:function Hb(d,e){this.a=d
this.b=e},
bk_:function bk_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dnx:function dnx(d){this.a=d},
dnO:function dnO(d){this.a=d},
dnG:function dnG(d){this.a=d},
dnH:function dnH(){},
dnF:function dnF(d){this.a=d},
dny:function dny(){},
dnE:function dnE(d){this.a=d},
dnD:function dnD(d,e){this.a=d
this.b=e},
dnz:function dnz(d){this.a=d},
dnI:function dnI(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dnJ:function dnJ(d){this.a=d},
dnK:function dnK(d){this.a=d},
dnL:function dnL(){},
dnM:function dnM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dnN:function dnN(){},
dnw:function dnw(d,e,f,g,h,i,j,k,l,m){var _=this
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
dnA:function dnA(d,e){this.a=d
this.b=e},
dnB:function dnB(d){this.a=d},
dnC:function dnC(){},
aNj:function aNj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bk0:function bk0(d,e){this.b=d
this.a=e},
dnP:function dnP(){},
dnQ:function dnQ(d){this.a=d},
dnR:function dnR(d){this.a=d},
dnS:function dnS(){},
bnQ:function bnQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bj0:function bj0(d,e){this.b=d
this.a=e},
bC4:function bC4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
fzC:function fzC(d){this.a=d},
bre:function bre(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
f98:function f98(d){this.a=d},
f97:function f97(d,e){this.a=d
this.b=e},
a1y:function a1y(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aFV:function aFV(){var _=this
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.as=_.Q=_.z=null
_.at=1
_.ax=0
_.ay=!1
_.c=_.a=null},
dEG:function dEG(d,e){this.a=d
this.b=e},
dEF:function dEF(d){this.a=d},
dED:function dED(d){this.a=d},
dEE:function dEE(d){this.a=d},
dEP:function dEP(d){this.a=d},
dEQ:function dEQ(d){this.a=d},
dEO:function dEO(d,e){this.a=d
this.b=e},
dER:function dER(){},
dEU:function dEU(d){this.a=d},
dEN:function dEN(d,e){this.a=d
this.b=e},
dET:function dET(){},
dEV:function dEV(d){this.a=d},
dEM:function dEM(d,e){this.a=d
this.b=e},
dEW:function dEW(d){this.a=d},
dEL:function dEL(d){this.a=d},
dEX:function dEX(d){this.a=d},
dEK:function dEK(d){this.a=d},
dEY:function dEY(d){this.a=d},
dEJ:function dEJ(d){this.a=d},
dEZ:function dEZ(d){this.a=d},
dEI:function dEI(d){this.a=d},
dF_:function dF_(d){this.a=d},
dEH:function dEH(d,e){this.a=d
this.b=e},
dES:function dES(d){this.a=d},
afY:function afY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bnP:function bnP(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
afX:function afX(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i
_.$ti=j},
bnO:function bnO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dF0:function dF0(d){this.a=d},
dF1:function dF1(d,e){this.a=d
this.b=e},
aFW:function aFW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aMl:function aMl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afZ:function afZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dFa:function dFa(d){this.a=d},
H7:function H7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
hGQ(d){var w=d.de,v=x.N
return w.j9(w,new C.cju(),v,v)},
idp(d){var w=d.bx
if(w>=0)return w
return 5},
hGS(d,e){var w,v=B.a.i(e.toLowerCase())
if(v.length===0)return null
w=C.hGQ(d).h(0,v)
if(w==null||w.length===0)return null
return A.bf(w)},
hGR(d,e){var w=C.hGS(d,e)
if(w!=null&&w.c9(new A.W(Date.now(),0,!1)))return!0
return!1},
idq(d,e){var w,v,u,t,s=B.a.i(e.toLowerCase())
if(s.length===0)return
w=x.N
v=A.a1(C.hGQ(d),w,w)
u=C.hGS(d,e)
t=u!=null&&u.c9(new A.W(Date.now(),0,!1))?u:new A.W(Date.now(),0,!1)
v.n(0,s,t.bN(A.dx(30,0,0,0,0,0).a).aa().af())
d.de=v},
b4g(d,e,f,g,h,i,j){var w=0,v=A.j(x.y),u,t
var $async$b4g=A.e(function(k,l){if(k===1)return A.f(l,v)
for(;;)switch(w){case 0:if(j.w){u=!0
w=1
break}t=j.a
w=3
return A.b(A.m1(t,B.KJ),$async$b4g)
case 3:if(l){u=!0
w=1
break}u=A.lB(!1,f,t,!1,g.length!==0?g:"Subscribe for Family Tree access \u2014 create trees and upload photos (30 days).",B.KJ,i)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b4g,v)},
cju:function cju(){},
idn(){var w,v=$.oh(),u=J.e4(8,x.N)
for(w=0;w<8;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aw(32)]
return"FT"+B.d.hs(u)},
K0(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$K0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$K0)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.f9("ngmy_family_tree_backup_codes_v1",null,!1,B.bN),$async$K0)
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
return A.i($async$K0,v)},
a9R(d){return C.ido(d)},
ido(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$a9R=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$a9R)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.i5("ngmy_family_tree_backup_codes_v1",A.J(["codes",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.z),!1,!1,B.d_,null),$async$a9R)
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
return A.i($async$a9R,v)},
cjt(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m
var $async$cjt=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:n=B.a.i(d.toLowerCase())
if(n.length===0){u=null
w=1
break}m=J
w=3
return A.b(C.K0(),$async$cjt)
case 3:t=m.io(f),t=t.gad(t),s=x.f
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
return A.i($async$cjt,v)},
P8(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n
var $async$P8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=null
w=1
break}w=3
return A.b(C.cjt(d),$async$P8)
case 3:t=f
w=t!=null?4:5
break
case 4:w=6
return A.b(C.K0(),$async$P8)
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
return A.b(C.a9R(s),$async$P8)
case 9:case 8:u=t
w=1
break
case 5:n=C.idn()
w=10
return A.b(C.K0(),$async$P8)
case 10:s=f
J.aM(s,n,A.J(["email",B.a.i(d.toLowerCase()),"active",!0,"createdAt",new A.W(Date.now(),0,!1).aa().af(),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.K))
w=11
return A.b(C.a9R(s),$async$P8)
case 11:u=n
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$P8,v)},
b4f(d){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b4f=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d.toLowerCase())
if(j.length===0){w=1
break}w=3
return A.b(C.K0(),$async$b4f)
case 3:t=f
for(s=J.dw(t),r=s.gdV(t),r=r.d7(r),q=r.length,p=x.f,o=!1,n=0;n<r.length;r.length===q||(0,A.I)(r),++n){m=r[n]
l=m.b
if(p.b(l)){k=J.t(l,"email")
k=B.a.i(J.k(k==null?"":k).toLowerCase())===j}else k=!1
if(k){s.U(t,m.a)
o=!0}}w=o?4:5
break
case 4:w=6
return A.b(C.a9R(t),$async$b4f)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$b4f,v)},
a9S(d,e,f){var w=0,v=A.j(x.H),u
var $async$a9S=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(f||B.a.i(d).length===0){w=1
break}w=6
return A.b(C.at9(d,e),$async$a9S)
case 6:w=h?3:5
break
case 3:w=7
return A.b(C.P8(d),$async$a9S)
case 7:w=4
break
case 5:w=8
return A.b(C.b4f(d),$async$a9S)
case 8:case 4:case 1:return A.h(u,v)}})
return A.i($async$a9S,v)},
at3(d,e,f,g,h,i){var w=0,v=A.j(x.y),u,t,s,r,q,p,o
var $async$at3=A.e(function(j,k){if(j===1)return A.f(k,v)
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
return A.b(C.at9(f,e),$async$at3)
case 5:k=!k
case 4:if(k){u=!1
w=1
break}w=6
return A.b(A.ce(),$async$at3)
case 6:if(!k){u=!1
w=1
break}o=J
w=7
return A.b(C.K0(),$async$at3)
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
return A.i($async$at3,v)},
b4e(d,e){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$b4e=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=B.a.i(d).toUpperCase()
if(r.length===0||r==="ADMIN-LOCAL"){u=!0
w=1
break}w=3
return A.b(A.ce(),$async$b4e)
case 3:if(!g){u=!1
w=1
break}q=J
w=4
return A.b(C.K0(),$async$b4e)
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
return A.i($async$b4e,v)},
idr(){var w,v=$.oh(),u=J.e4(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aw(32)]
return"FT"+B.d.hs(u)},
at6(d,e){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$at6=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$at6)
case 3:if(!g){u=null
w=1
break}t=C.idr()
w=4
return A.b(A.Xn(),$async$at6)
case 4:s=g
r=B.e5.aN(B.R.ar(d.fe(),null))
r=B.cS.gcp().aN(r)
q=e?999:2
J.aM(s,t,A.J(["ownerEmail",d.b,"code",d.a,"payload",r,"usesRemaining",q,"createdAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.K))
w=5
return A.b(A.a9T(s),$async$at6)
case 5:p=e?999:2
u=new A.a2K("NGMYFTSYNC2|"+t,t,p)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$at6,v)},
at5(d){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$at5=A.e(function(e,a0){if(e===1)return A.f(a0,v)
for(;;)switch(w){case 0:g=B.a.i(d)
if(g.length===0){u=null
w=1
break}w=3
return A.b(A.Xn(),$async$at5)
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
return A.b(C.b4e(J.k(l==null?"":l),j),$async$at5)
case 4:if(!a0)$.an.$1("[family tree qr stash] owner code inactive; allowing stash restore")
m=m.h(n,"payload")
t=J.k(m==null?"":m)
if(J.ab(t)===0){u=null
w=1
break}s=null
try{r=B.cd.cG(0,B.cM.aN(t))
s=C.hGT(r)}catch(f){q=A.ad(f)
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
return A.b(A.a9T(p),$async$at5)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$at5,v)},
hGT(d){var w,v,u,t,s=null
try{w=B.R.aM(0,d,s)
if(!x.f.b(w))return s
u=J.t(w,"marker")
if(J.k(u==null?"":u)!=="ngmyFamilyTreeSync")return s
u=C.idt(A.a1(w,x.N,x.z))
return u}catch(t){v=A.ad(t)
$.an.$1("[family tree sync] parse: "+A.v(v))
return s}},
hp7(d){var w=0,v=A.j(x.m),u,t,s
var $async$hp7=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(B.a.X(s,"NGMYFTSYNC2|")){t=s.split("|")
if(t.length>=2){u=C.at5(t[1])
w=1
break}u=null
w=1
break}u=C.hGT(s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hp7,v)},
idt(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.h(0,"code"),h=J.k(i==null?"":i)
i=d.h(0,"ownerEmail")
w=J.k(i==null?"":i)
if(h.length===0||w.length===0)return null
v=d.h(0,"trees")
i=x.j
if(i.b(v)){u=J.cL(v,x.f)
u=A.cv(u,new C.cjw(),u.$ti.k("L.E"),x.k)
t=A.a3(u).k("X<L.E>")
s=A.B(new A.X(u,new C.cjx(),t),t.k("L.E"))}else s=A.a([],x._)
u=d.h(0,"exportedAt")
r=A.bf(J.k(u==null?"":u))
if(r==null)r=new A.W(Date.now(),0,!1)
q=A.S(x.N,x.d)
p=d.h(0,"familyBooks")
u=x.f
if(u.b(p))for(t=J.io(p),t=t.gad(t),o=x.B;t.A();){n=t.gO(t)
m=J.k(n.a)
l=n.b
if(!i.b(l))continue
n=J.cL(l,u)
n=A.cv(n,new C.cjy(),n.$ti.k("L.E"),o)
k=A.a3(n).k("X<L.E>")
j=A.B(new A.X(n,new C.cjz(),k),k.k("L.E"))
if(j.length!==0)q.n(0,m,j)}return new C.at7(h,w,s,r,q)},
at9(d,e){var w=0,v=A.j(x.y),u,t
var $async$at9=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=!1
w=1
break}if(R.OZ(e,d)){u=!0
w=1
break}t=J
w=3
return A.b(C.BN(d),$async$at9)
case 3:u=t.cM(g)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$at9,v)},
cjF(d){var w=0,v=A.j(x.bC),u,t,s
var $async$cjF=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=J
w=3
return A.b(C.BN(d),$async$cjF)
case 3:t=s.b8(f,new C.cjG(),x.cs)
t=A.B(t,t.$ti.k("aj.E"))
B.d.aZ(t,new C.cjH())
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cjF,v)},
Xo(d,e,f,g){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m
var $async$Xo=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:if(B.a.i(e).length===0){u=null
w=1
break}t=!f
m=t
if(m){w=3
break}else i=m
w=4
break
case 3:w=5
return A.b(C.at9(e,d),$async$Xo)
case 5:i=!i
case 4:if(i){u=null
w=1
break}w=t?6:8
break
case 6:w=9
return A.b(C.P8(e),$async$Xo)
case 9:s=i
if(s==null){u=null
w=1
break}w=7
break
case 8:s="ADMIN-LOCAL"
case 7:w=10
return A.b(C.BN(e),$async$Xo)
case 10:r=i
if(g!=null&&B.a.i(g).length!==0){t=J.dM(r,new C.cjD(g))
r=A.B(t,t.$ti.k("L.E"))}t=J.a0(r)
if(t.gau(r)){u=null
w=1
break}t=t.dS(r,new C.cjE(e),x.k)
r=A.B(t,t.$ti.k("aj.E"))
q=A.S(x.N,x.d)
t=r.length,p=0
case 11:if(!(p<r.length)){w=13
break}o=r[p].a
w=14
return A.b(C.Mr(e,o),$async$Xo)
case 14:n=i
if(J.cM(n))q.n(0,o,n)
case 12:r.length===t||(0,A.I)(r),++p
w=11
break
case 13:u=new C.at7(s,B.a.i(e.toLowerCase()),r,new A.W(Date.now(),0,!1),q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Xo,v)},
b4j(d,e,f,g){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$b4j=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Xo(d,e,f,g),$async$b4j)
case 3:q=i
if(q==null){u=null
w=1
break}t=g!=null&&q.c.length!==0?B.d.gH(q.c).b:"all-family-trees"
s=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
s=A.aD(t,s,"_")
r=q.a
u=A.HR(A.Lu(q.fe(),null,"  "),"ngmy-family-trees-"+s.toLowerCase()+"-"+r+".ngmy.json",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b4j,v)},
b4i(d,e,f,g){var w=0,v=A.j(x.eo),u,t,s,r
var $async$b4i=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Xo(d,e,f,g),$async$b4i)
case 3:r=i
if(r==null){u=null
w=1
break}w=4
return A.b(C.at6(r,f),$async$b4i)
case 4:t=i
if(t==null){u=null
w=1
break}s=t.a
u=new A.aKh(r.a,s,t.c)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b4i,v)},
Xp(d,e,f,a0){var w=0,v=A.j(x.gG),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Xp=A.e(function(a1,a2){if(a1===1)return A.f(a2,v)
for(;;)switch(w){case 0:w=3
return A.b(C.hp7(a0),$async$Xp)
case 3:g=a2
if(g==null){u=null
w=1
break}t=B.a.X(B.a.i(a0),"NGMYFTSYNC2|")
s=g.b
r=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
w=!t?4:5
break
case 4:w=6
return A.b(C.at3(g.a,d,e,f,s,r),$async$Xp)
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
return A.b(C.bHI(e,j),$async$Xp)
case 12:case 11:w=13
return A.b(C.akv(e,j,s),$async$Xp)
case 13:h=n.h(0,i)
w=h!=null&&J.cM(h)?14:15
break
case 14:w=16
return A.b(C.BX(e,i,h),$async$Xp)
case 16:case 15:++m
l+=j.f.length
case 8:p.length===o||(0,A.I)(p),++k
w=7
break
case 9:if(m===0){u=null
w=1
break}u=new A.bv0(l,m,q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Xp,v)},
at7:function at7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cjB:function cjB(){},
cjC:function cjC(){},
cjA:function cjA(){},
cjw:function cjw(){},
cjx:function cjx(){},
cjy:function cjy(){},
cjz:function cjz(){},
cjG:function cjG(){},
cjH:function cjH(){},
cjD:function cjD(d){this.a=d},
cjE:function cjE(d){this.a=d},
hyR(d,e,f,g,h,i,j){var w=j.a
if(w.length===0)return A.fc(null,x.H)
return A.hg(d,new C.at8(w,e,g,i,f,h,null),!0,null,x.H)},
dnr(d,e,f,g,h,i,j,k){return new C.bjX(i,e,k,j,g,f,h,d,null)},
at8:function at8(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHv:function aHv(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
eb6:function eb6(d){this.a=d},
eb7:function eb7(d,e,f){this.a=d
this.b=e
this.c=f},
ebb:function ebb(d,e){this.a=d
this.b=e},
ebc:function ebc(d){this.a=d},
eb3:function eb3(d){this.a=d},
eb4:function eb4(d,e){this.a=d
this.b=e},
eb5:function eb5(d,e){this.a=d
this.b=e},
eba:function eba(d){this.a=d},
eb9:function eb9(d,e){this.a=d
this.b=e},
eb8:function eb8(){},
ebe:function ebe(d){this.a=d},
ebf:function ebf(d,e){this.a=d
this.b=e},
ebd:function ebd(d,e){this.a=d
this.b=e},
dnT:function dnT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bjZ:function bjZ(d,e,f){this.d=d
this.e=e
this.a=f},
afc:function afc(d,e,f){this.c=d
this.d=e
this.a=f},
bjX:function bjX(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
bk1:function bk1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a1S:function a1S(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aHu:function aHu(){var _=this
_.d=!1
_.c=_.a=_.e=null},
eaZ:function eaZ(d,e){this.a=d
this.b=e},
eb_:function eb_(d){this.a=d},
eb0:function eb0(d){this.a=d},
eb1:function eb1(d){this.a=d},
eb2:function eb2(d){this.a=d},
a1T:function a1T(d){this.a=d},
bpl:function bpl(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
ebg:function ebg(d,e){this.a=d
this.b=e},
b2G(d,e){return new C.b2F(d,e,null)},
b2F:function b2F(d,e,f){this.c=d
this.d=e
this.a=f},
iEC(d){if(!(d!=null&&B.a.X(d,"ngmy:thumb:")))return null
return B.a.aW(d,11)},
iMR(d){return A.bW(B.L,null,new C.hdf(new C.uC(A.Q(d).ax.a===B.I)),d,!0,!0,!0,null,!1,!1,x.N)},
hIY(d,e){return new C.awf(e,d,null)},
aV6(d,e,f,g,h,i,j){var w=C.iEC(i)
if(w!=null)return A.bv(e,new A.a4(j,f,new C.a8U(w,!0,null),null),B.ap)
return A.aUr(e,B.c1,f,g,h,i,j)},
mr:function mr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a8U:function a8U(d,e,f){this.c=d
this.d=e
this.a=f},
boZ:function boZ(d,e){var _=this
_.e=_.d=$
_.dz$=d
_.bf$=e
_.c=_.a=null},
dX8:function dX8(d){this.a=d},
dX9:function dX9(){},
dXa:function dXa(d,e){this.a=d
this.b=e},
boY:function boY(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
hdf:function hdf(d){this.a=d},
hde:function hde(d,e){this.a=d
this.b=e},
hdd:function hdd(d,e){this.a=d
this.b=e},
hdc:function hdc(d,e){this.a=d
this.b=e},
awf:function awf(d,e,f){this.c=d
this.d=e
this.a=f},
ctw:function ctw(d,e){this.a=d
this.b=e},
aPM:function aPM(){},
iMB(d){var w=null
return A.cf(w,w,!0,w,new C.hcC(),d,w,!0,!0,x.e2)},
iNW(d,e,f,g,h){var w=null
return A.cf(w,w,!0,w,new C.hkB(h,g,f,e),d,w,!0,!0,x.N)},
iMD(d,e){var w=null
return A.cf(w,w,!0,w,new C.hcG(e),d,w,!0,!0,x.dY)},
iMC(d){var w=null
return A.cf(w,w,!0,w,new C.hcF(),d,w,!0,!0,x.c5)},
aY4:function aY4(d,e){this.a=d
this.b=e},
aY3:function aY3(d){this.a=d},
aW7:function aW7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hcC:function hcC(){},
hkB:function hkB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hcG:function hcG(d){this.a=d},
hcF:function hcF(){},
a0s:function a0s(d,e){this.c=d
this.a=e},
aCA:function aCA(){var _=this
_.d=$
_.c=_.a=_.e=null},
deX:function deX(d){this.a=d},
deY:function deY(d){this.a=d},
deW:function deW(d,e){this.a=d
this.b=e},
deZ:function deZ(d){this.a=d},
df_:function df_(d){this.a=d},
a0r:function a0r(d){this.a=d},
aCz:function aCz(){this.d=$
this.c=this.a=null},
deT:function deT(d){this.a=d},
deU:function deU(d){this.a=d},
deV:function deV(d){this.a=d},
a_S:function a_S(d){this.a=d},
aBb:function aBb(){var _=this
_.r=_.f=_.e=_.d=$
_.w="each"
_.c=_.a=null},
cLR:function cLR(){},
cLX:function cLX(d){this.a=d},
cLY:function cLY(d){this.a=d},
cLZ:function cLZ(d){this.a=d},
cLW:function cLW(){},
cM_:function cM_(d){this.a=d},
cM0:function cM0(d){this.a=d},
cLV:function cLV(){},
cM1:function cM1(d,e){this.a=d
this.b=e},
cLU:function cLU(d,e){this.a=d
this.b=e},
cLS:function cLS(d,e){this.a=d
this.b=e},
cM2:function cM2(d){this.a=d},
cLT:function cLT(){},
cM3:function cM3(d){this.a=d},
a3J:function a3J(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bBX:function bBX(){this.d=$
this.c=this.a=null},
fz7:function fz7(d,e){this.a=d
this.b=e},
fz8:function fz8(d){this.a=d},
fz9:function fz9(d,e){this.a=d
this.b=e},
aed:function aed(d,e){this.a=d
this.b=e},
GX:function GX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bBV:function bBV(d,e){var _=this
_.d=$
_.bz$=d
_.ab$=e
_.c=_.a=null},
fz5:function fz5(d,e){this.a=d
this.b=e},
aB4:function aB4(d,e){this.c=d
this.a=e},
bBW:function bBW(d,e){var _=this
_.d=$
_.bz$=d
_.ab$=e
_.c=_.a=null},
fz6:function fz6(d){this.a=d},
bBU:function bBU(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aRT:function aRT(){},
aRU:function aRU(){},
bJO(d,e,f,g){var w,v=null,u=Math.abs(d),t=B.h.bb(u),s=B.n.D(B.h.S((u-t)*100),0,99),r=d<0?"-":"",q=A.of(B.n.v(t),A.ag("(\\d{1,3})(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new C.haS(),v),p=f?34:16,o=f?18:12,n=A.a([],x.R)
if(r.length!==0)n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e,v,v,v,v,v,v,v,v,p*0.7,v,v,g,v,v,!0,v,v,v,v,v,v,v,v),r))
n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e.j(0.82),v,v,v,v,v,v,v,v,o,v,v,B.O,v,v,!0,v,v,v,v,v,v,v,v),"$"))
n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e,v,v,v,v,v,v,v,v,p,v,v,g,v,1.05,!0,v,-0.6,v,v,v,v,v,v),q))
w=B.a.b1(B.n.v(s),2,"0")
n.push(A.cX(v,v,v,v,v,v,v,v,v,A.l(v,v,e.j(0.88),v,v,v,v,v,v,v,v,o,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),"."+w))
return A.GO(A.cX(n,v,v,v,v,v,v,v,v,v,v),v,v,v,v)},
aUK(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aUK=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(new A.ih().lh(85,1280,B.f5),$async$aUK)
case 3:m=e
if(m==null){u=null
w=1
break}t=5
w=8
return A.b(m.fH(),$async$aUK)
case 8:r=e
if(J.ab(r)===0){u=null
w=1
break}q=C.hIX()
w=9
return A.b(C.ctv(q,r),$async$aUK)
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
return A.i($async$aUK,v)},
aV4(d,e){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aV4=A.e(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d==null?null:B.a.i(d)
if(g==null||g.length===0){u=null
w=1
break}i=B.a.X(g,"ngmy:ws-thumb:")
if(i){u=C.cts(g)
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
return A.b(A.HS(p,!0,null,o).d3(0,B.fS),$async$aV4)
case 9:n=a1
w=10
return A.b(n.ll(),$async$aV4)
case 10:m=a1
w=11
return A.b(m.b.hw(B.hs),$async$aV4)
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
return A.i($async$aV4,v)},
haS:function haS(){},
uC:function uC(d){this.a=d},
awe:function awe(d,e,f){this.c=d
this.d=e
this.a=f},
aJ4:function aJ4(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
f6i:function f6i(d,e){this.a=d
this.b=e},
f69:function f69(d){this.a=d},
f6a:function f6a(d){this.a=d},
f6g:function f6g(d,e){this.a=d
this.b=e},
f6f:function f6f(d,e){this.a=d
this.b=e},
f6c:function f6c(d,e){this.a=d
this.b=e},
f6b:function f6b(d,e){this.a=d
this.b=e},
f6d:function f6d(d){this.a=d},
f6e:function f6e(d,e){this.a=d
this.b=e},
f6h:function f6h(d,e){this.a=d
this.b=e},
f64:function f64(d,e){this.a=d
this.b=e},
f68:function f68(d){this.a=d},
f67:function f67(d,e){this.a=d
this.b=e},
f66:function f66(d){this.a=d},
f6j:function f6j(d,e){this.a=d
this.b=e},
f6k:function f6k(d,e){this.a=d
this.b=e},
f65:function f65(d,e){this.a=d
this.b=e},
hXq(d,e,f){var w="thumbnailPath",v=e.ak()
if(f!=null&&f.length!==0)v.n(0,w,f)
else v.U(0,w)
return A.J(["type","ngmy_worksheet_project_v1","ownerEmail",B.a.i(d),"exportedAt",new A.W(Date.now(),0,!1).aa().af(),"project",v],x.N,x.z)},
haT(d,e,f){var w=0,v=A.j(x.N),u
var $async$haT=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:u=B.R.ar(C.hXq(e,f,f.c),null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$haT,v)},
bJQ(d,e){var w=0,v=A.j(x.N),u,t,s,r
var $async$bJQ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=C
w=4
return A.b(C.haT(!0,d,e),$async$bJQ)
case 4:w=3
return A.b(r.awc(g,d,e.a),$async$bJQ)
case 3:s=g
if(s!=null){u=s.a
w=1
break}t=B.e5.aN(B.R.ar(C.hXq(d,e,null),null))
u="NGMY_WS:"+B.l4.gcp().aN(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJQ,v)},
hNB(d){var w,v=d.z,u=v==null?null:B.a.i(v)
if(u!=null&&u.length!==0)return u
v=d.d
w=v==null?null:B.a.i(v)
if(w!=null&&w.length!==0)return w
return null},
hys(d){var w,v,u,t="ngmy_worksheet_project_v1",s=B.a.i(d)
if(J.ab(s)===0)return!1
if(J.de(s,"NGMYWSSYNC2|"))return!0
if(J.de(s,"NGMY_WS:"))return!0
if(J.ex(s,t))return!0
if(J.de(s,"{"))try{w=B.R.aM(0,s,null)
if(x.f.b(w)){v=J.t(w,"type")
v=J.k(v==null?"":v)===t}else v=!1
if(v)return!0}catch(u){}return!1},
iKu(d){var w,v,u,t=C.hNB(d)
if(t==null)return null
if(C.hys(t))return t
w=B.a.c6(t,"NGMYWSSYNC2|")
if(w>=0){v=B.a.i(B.a.aW(t,w))
if(C.hys(v))return v}u=B.a.c6(t,"NGMY_WS:")
if(u>=0){v=B.a.i(B.a.aW(t,u))
if(C.hys(v))return v}return null},
hyr(d){var w,v,u,t,s,r=null,q=B.a.i(d)
if(J.ab(q)===0)return r
if(J.de(q,"NGMYWSSYNC2|"))return r
try{w=null
t=x.a
if(J.de(q,"NGMY_WS:")){v=B.cd.cG(0,B.cM.aN(J.n1(q,8)))
w=t.a(B.R.aM(0,v,r))}else w=t.a(B.R.aM(0,q,r))
t=J.t(w,"type")
if(J.k(t==null?"":t)!=="ngmy_worksheet_project_v1")return r
u=J.t(w,"project")
if(!x.f.b(u))return r
t=C.hrT(A.a1(u,x.N,x.z))
return t}catch(s){return r}},
bJP(d){var w=0,v=A.j(x.o),u,t,s,r
var $async$bJP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.a.i(d)
w=B.a.X(r,"NGMYWSSYNC2|")?3:4
break
case 3:t=r.split("|")
w=t.length>=2?5:6
break
case 5:w=7
return A.b(C.awb(t[1]),$async$bJP)
case 7:s=f
if(s!=null&&B.a.i(s).length!==0){u=C.hyr(s)
w=1
break}case 6:u=null
w=1
break
case 4:u=C.hyr(r)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJP,v)},
hyq(d){var w=B.n.v(1000*Date.now()),v=d.b
if(B.a.i(v).length===0)v="Shared project"
return new C.m6(w,v,d.c,d.d,new A.W(Date.now(),0,!1))},
bJi(){var w=0,v=A.j(x.o),u,t
var $async$bJi=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.I1(),$async$bJi)
case 3:t=e
if(t==null||B.a.i(t).length===0){u=null
w=1
break}u=C.hyr(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bJi,v)},
hYF(d,e,f,g){return A.bW(B.L,null,new C.hko(f,g,e),d,!0,!0,!0,null,!1,!1,x.H)},
hko:function hko(d,e,f){this.a=d
this.b=e
this.c=f},
agj:function agj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
f6m:function f6m(d,e){this.a=d
this.b=e},
f6n:function f6n(d,e){this.a=d
this.b=e},
f6o:function f6o(d,e){this.a=d
this.b=e},
f6p:function f6p(d,e){this.a=d
this.b=e},
f6l:function f6l(d){this.a=d},
aw8:function aw8(d,e,f){this.c=d
this.d=e
this.a=f},
bqK:function bqK(){var _=this
_.c=_.a=_.e=_.d=null},
f6_:function f6_(d,e){this.a=d
this.b=e},
f60:function f60(d){this.a=d},
f61:function f61(d){this.a=d},
awd:function awd(d){this.a=d},
aJ3:function aJ3(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
f63:function f63(d){this.a=d},
f62:function f62(d){this.a=d},
igU(d,e,f,g,h){return new C.PV(h,g,d,e,f,null)},
aO6:function aO6(d,e){this.a=d
this.b=e},
PV:function PV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJ5:function aJ5(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=0
_.c=_.a=null},
f6M:function f6M(){},
f6I:function f6I(d,e){this.a=d
this.b=e},
f6J:function f6J(d){this.a=d},
f6t:function f6t(d){this.a=d},
f6r:function f6r(d){this.a=d},
f6s:function f6s(d){this.a=d},
f6C:function f6C(d,e){this.a=d
this.b=e},
f6z:function f6z(d,e){this.a=d
this.b=e},
f6A:function f6A(d,e){this.a=d
this.b=e},
f6B:function f6B(d,e,f){this.a=d
this.b=e
this.c=f},
f6x:function f6x(d,e,f){this.a=d
this.b=e
this.c=f},
f6v:function f6v(d){this.a=d},
f6w:function f6w(d){this.a=d},
f6y:function f6y(d){this.a=d},
f6P:function f6P(d){this.a=d},
f6O:function f6O(d){this.a=d},
f6Q:function f6Q(d){this.a=d},
f6N:function f6N(d){this.a=d},
f6q:function f6q(d){this.a=d},
f6u:function f6u(d,e){this.a=d
this.b=e},
f6L:function f6L(d,e){this.a=d
this.b=e},
f6K:function f6K(d,e){this.a=d
this.b=e},
f6F:function f6F(d){this.a=d},
f6G:function f6G(d){this.a=d},
f6H:function f6H(d,e){this.a=d
this.b=e},
f6E:function f6E(d,e){this.a=d
this.b=e},
f6D:function f6D(d,e,f){this.a=d
this.b=e
this.c=f},
bDK:function bDK(){},
BB(d){var w,v=B.a.i(d.toLowerCase())
if(v.length===0)return""
w=A.ag("[^a-z0-9@._+-]",!0,!1,!1,!1)
return A.aD(v,w,"_")},
aiX(d,e,f){return C.ixM(d,e,f)},
ixM(d,e,f){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o
var $async$aiX=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(d.aA("String",e,f),$async$aiX)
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
return A.i($async$aiX,v)},
aiW(d,e){return C.ixL(d,e)},
ixL(d,e){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$aiW=A.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.U(0,e),$async$aiW)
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
return A.i($async$aiW,v)},
iwz(d,e){var w,v,u=e==null?null:B.a.i(e)
if(u!=null&&u.length!==0)return d.V7(u)
w=d.c
v=w==null?null:B.a.i(w)
if(v!=null&&v.length!==0)return d
return d},
bGB(d){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$bGB=A.e(function(e,f){if(e===1)return A.f(f,v)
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
return A.b(C.b7B(q),$async$bGB)
case 5:s=f
if(s!=null){u=s
w=1
break}w=6
return A.b(C.aV4(q,!1),$async$bGB)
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
return A.i($async$bGB,v)},
i4_(d){var w,v,u,t,s,r="unitLabel",q="each",p=A.aJ(d.h(0,"price")),o=p==null?null:p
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
s=J.k(s==null?q:s)}return new C.rR(p,u,t,v,s)}p=d.h(0,"id")
p=J.k(p==null?"":p)
u=d.h(0,"name")
return new C.rR(p,J.k(u==null?"":u),1,o,q)},
hrT(d){var w,v,u,t,s=d.h(0,"items"),r=A.a([],x.C)
if(x.j.b(s)){w=J.cL(s,x.f)
w=A.cv(w,new C.cL9(),w.$ti.k("L.E"),x.Q)
v=A.a3(w).k("X<L.E>")
r=A.B(new A.X(w,new C.cLa(),v),v.k("L.E"))}w=d.h(0,"id")
w=J.k(w==null?"":w)
v=d.h(0,"name")
v=J.k(v==null?"":v)
u=d.h(0,"thumbnailPath")
u=u==null?null:J.k(u)
t=d.h(0,"createdAt")
t=A.bf(J.k(t==null?"":t))
return new C.m6(w,v,u,r,t==null?new A.W(Date.now(),0,!1):t)},
iC0(d){var w=d==null?"":d
switch(w.toLowerCase()){case"male":case"m":return D.xn
case"female":case"f":return D.p5
default:return D.zU}},
hTy(d){switch(d.a){case 0:return"male"
case 1:return"female"
case 2:return"unknown"}},
hCM(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"id")
i=J.k(i==null?"":i)
w=d.h(0,"name")
w=J.k(w==null?"":w)
v=d.h(0,"gender")
v=C.iC0(v==null?j:J.k(v))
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
iC2(d){var w=d==null?"":d
switch(w.toLowerCase()){case"editor":return D.Qf
case"viewer":return D.lg
default:return D.vt}},
iC3(d){switch(d.a){case 1:return"editor"
case 2:return"viewer"
case 0:return"owner"}},
HT(d,e){var w=B.a.i(d.x)
if(w.length!==0)return B.a.i(w.toLowerCase())
return B.a.i(e.toLowerCase())},
aTG(d,e){return B.a.i(e.toLowerCase())===C.HT(d,e)&&d.y!==D.lg},
uR(d,e){var w,v=d.y
if(v===D.lg)return!1
w=B.a.i(e.toLowerCase())
if(w===C.HT(d,e))return!0
if(v===D.Qf)return!0
v=d.e
return new A.O(v,A.hyy(),A.T(v).k("O<1,n>")).q(0,w)},
iBn(d){return J.dM(d,new C.fU3()).gI(0)},
hl9(d){var w=0,v=A.j(x.y),u,t
var $async$hl9=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=J
w=3
return A.b(C.BN(d),$async$hl9)
case 3:u=t.rM(f,new C.hla(d))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hl9,v)},
bHI(d,e){var w=0,v=A.j(x.H),u,t
var $async$bHI=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.BN(d),$async$bHI)
case 3:t=g
if(J.rM(t,new C.fRx(e))){w=1
break}if(C.iBn(t)>=2)throw A.Y(A.be("You can only keep 2 shared family trees. Remove one before importing another."))
case 1:return A.h(u,v)}})
return A.i($async$bHI,v)},
ao5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.h(0,"members"),g=A.a([],x.u),f=x.j
if(f.b(h)){w=J.cL(h,x.f)
w=A.cv(w,new C.bWL(),w.$ti.k("L.E"),x.P)
v=A.a3(w).k("X<L.E>")
g=A.B(new A.X(w,new C.bWM(),v),v.k("L.E"))}u=d.h(0,"collaboratorEmails")
if(f.b(u)){w=J.b8(u,new C.bWN(),x.N)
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
n=C.iC2(n==null?null:J.k(n))
m=A.a([],x.Y)
f=J.aL(f.b(d.h(0,"games"))?f.a(d.h(0,"games")):B.bK)
l=x.f
k=x.N
j=x.z
while(f.A()){i=f.gO(f)
if(l.b(i))m.push(A.a1(i,k,j))}return new C.lk(w,v,s,!r,t,g,q,p,o,n,m)},
hTN(d){var w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aD(d.toUpperCase(),w,"")
w=v.length
if(w===0)return"TREE"
return w<=8?v:B.a.av(v,0,8)},
E9(d){var w=0,v=A.j(x.gk),u,t,s,r,q,p,o,n,m,l
var $async$E9=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.TB(d),$async$E9)
case 3:l=f
if(l.length===0){u=A.a([],x.D)
w=1
break}w=4
return A.b(A.aB(),$async$E9)
case 4:t=f
w=5
return A.b(t.a9i(0),$async$E9)
case 5:w=6
return A.b(C.fHk(t,l),$async$E9)
case 6:s=f
if(J.cM(s)){u=s
w=1
break}r=B.a.gZ(B.a.i(l.toLowerCase()))
q=t.a
p=J.a0(q)
o=A.aX(p.h(q,"ngmy_worksheets_projects_v2_"+Math.abs(r)))
w=o!=null&&o.length!==0?7:8
break
case 7:n=C.hOi(o)
w=n.length!==0?9:10
break
case 9:w=11
return A.b(C.pB(l,n),$async$E9)
case 11:u=n
w=1
break
case 10:case 8:m=A.aX(p.h(q,"ngmy_worksheets_projects_v1_"+Math.abs(B.a.gZ(l))))
w=m!=null&&m.length!==0?12:13
break
case 12:n=C.hOi(m)
w=n.length!==0?14:15
break
case 14:w=16
return A.b(C.pB(l,n),$async$E9)
case 16:u=n
w=1
break
case 15:case 13:u=A.a([],x.D)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$E9,v)},
fHk(d,e){return C.itK(d,e)},
itK(a8,a9){var w=0,v=A.j(x.gk),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$fHk=A.e(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a8.a
a4=J.a0(a3)
a5=A.aX(a4.h(a3,"ngmy_worksheets_index_v3_"+C.BB(a9)))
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
break}m=A.aX(a4.h(a3,"ngmy_worksheet_item_v3_"+C.BB(a9)+"_"+n))
if(m==null||m.length===0){w=7
break}t=10
l=B.R.aM(0,m,null)
if(!a0.b(l)){w=7
break}k=C.hrT(A.a1(l,e,d))
w=k.a.length!==0&&k.b.length!==0?13:14
break
case 13:j=A.aX(a4.h(a3,"ngmy_worksheet_thumb_v3_"+C.BB(a9)+"_"+n))
i=C.iwz(k,j)
a1=i.c
h=a1==null?null:B.a.i(a1)
w=h!=null&&B.a.X(h,"data:image")?15:16
break
case 15:w=17
return A.b(C.b7B(h),$async$fHk)
case 17:g=b1
if(g!=null){i=i.V7(g)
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
case 8:J.TL(q,new C.fHl())
if(p&&J.ab(q)!==0)C.pB(a9,q)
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
return A.i($async$fHk,v)},
bIb(d,e){var w=0,v=A.j(x.o),u,t,s,r,q,p
var $async$bIb=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.TB(d),$async$bIb)
case 3:r=g
q=B.a.i(e)
if(r.length===0||q.length===0){u=null
w=1
break}p=J
w=4
return A.b(C.E9(r),$async$bIb)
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
return A.i($async$bIb,v)},
hOi(d){var w,v,u,t
try{w=B.R.aM(0,d,null)
if(!x.j.b(w)){v=A.a([],x.D)
return v}v=J.cL(w,x.f)
v=A.cv(v,new C.fCH(),v.$ti.k("L.E"),x.fA)
u=A.a3(v).k("X<L.E>")
v=A.B(new A.X(v,new C.fCI(),u),u.k("L.E"))
B.d.aZ(v,new C.fCJ())
return v}catch(t){v=A.a([],x.D)
return v}},
pB(d,e){return C.iMq(d,e)},
iMq(b2,b3){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$pB=A.e(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.TB(b2),$async$pB)
case 3:a8=b5
if(J.ab(a8)===0){u=!1
w=1
break}w=4
return A.b(A.aB(),$async$pB)
case 4:r=b5
q=A.a([],x.s)
t=6
a2=C.BB(a8)
p=A.aX(J.t(r.a,"ngmy_worksheets_index_v3_"+a2))
w=p!=null&&p.length!==0?9:10
break
case 9:t=12
a2=x.N
o=J.b8(x.j.a(B.R.aM(0,p,null)),new C.hcq(),a2).fL(0)
a2=J.b8(b3,new C.hcr(),a2).c0(0,new C.hcs())
n=A.d9(a2,a2.$ti.k("L.E"))
a2=o,a2=A.ea(a2,a2.r,A.a3(a2).c),a3=a2.$ti.c,a4=x.f
case 15:if(!a2.A()){w=16
break}a5=a2.d
m=a5==null?a3.a(a5):a5
w=!J.ex(n,m)?17:18
break
case 17:a5=C.BB(a8)
l=A.aX(J.t(r.a,"ngmy_worksheet_thumb_v3_"+a5+"_"+m))
w=19
return A.b(C.abb(l),$async$pB)
case 19:t=21
a5=C.BB(a8)
k=A.aX(J.t(r.a,"ngmy_worksheet_item_v3_"+a5+"_"+m))
w=k!=null&&k.length!==0?24:25
break
case 24:j=B.R.aM(0,k,null)
w=a4.b(j)?26:27
break
case 26:a5=J.t(j,"thumbnailPath")
w=28
return A.b(C.abb(a5==null?null:J.k(a5)),$async$pB)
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
return A.b(C.aiW(r,"ngmy_worksheet_item_v3_"+C.BB(a8)+"_"+m),$async$pB)
case 29:w=30
return A.b(C.aiW(r,"ngmy_worksheet_thumb_v3_"+C.BB(a8)+"_"+m),$async$pB)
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
return A.b(C.bGB(h),$async$pB)
case 36:f=b5
w=f!=null&&f.length!==0?37:39
break
case 37:a4=i.a
w=40
return A.b(C.aiX(r,"ngmy_worksheet_thumb_v3_"+C.BB(a8)+"_"+a4,f),$async$pB)
case 40:g=i.V7(f)
w=38
break
case 39:$.an.$1("[worksheets] photo not saved for "+i.a+" \u2014 saving project without thumbnail")
a4=i.a
w=41
return A.b(C.aiW(r,"ngmy_worksheet_thumb_v3_"+C.BB(a8)+"_"+a4),$async$pB)
case 41:g=i.V7(null)
case 38:w=34
break
case 35:a4=i.a
w=42
return A.b(C.aiW(r,"ngmy_worksheet_thumb_v3_"+C.BB(a8)+"_"+a4),$async$pB)
case 42:case 34:a4=i.a
w=43
return A.b(C.aiX(r,"ngmy_worksheet_item_v3_"+C.BB(a8)+"_"+a4,B.R.ar(g.ak(),null)),$async$pB)
case 43:e=b5
if(!e){$.an.$1("[worksheets] failed to save project "+i.a+" for "+A.v(a8))
w=31
break}J.bU(q,i.a)
w=31
break
case 32:w=44
return A.b(C.aiX(r,"ngmy_worksheets_index_v3_"+C.BB(a8),B.R.ar(q,null)),$async$pB)
case 44:d=b5
if(!d){$.an.$1("[worksheets] failed to save project index for "+A.v(a8))
u=!1
w=1
break}a3=a2.f2(b3,new C.hct(q))
a4=a3.$ti.k("cQ<1,a9<n,@>>")
a7=A.B(new A.cQ(a3,new C.hcu(),a4),a4.k("L.E"))
a0=a7
w=45
return A.b(C.aiX(r,"ngmy_worksheets_projects_v2_"+Math.abs(B.a.gZ(B.a.i(a8.toLowerCase()))),B.R.ar(a0,null)),$async$pB)
case 45:w=46
return A.b(J.i35(r),$async$pB)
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
return A.i($async$pB,v)},
MV(d,e){var w=0,v=A.j(x.y),u,t,s,r
var $async$MV=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.E9(d),$async$MV)
case 3:t=g
s=J.cK(t)
r=s.bn(t,new C.hl8(e))
if(r===-1)s.ck(t,0,e)
else s.n(t,r,e)
u=C.pB(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$MV,v)},
bHX(d,e){var w=0,v=A.j(x.H),u
var $async$bHX=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.E9(d),$async$bHX)
case 2:u=g
J.mJ(u,new C.fUx(e))
w=3
return A.b(C.pB(d,u),$async$bHX)
case 3:return A.h(null,v)}})
return A.i($async$bHX,v)},
HV(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$HV=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$HV)
case 3:l=f
k=A.a([],x._)
j=B.a.gZ(B.a.i(d.toLowerCase()))
i=A.aX(J.t(l.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(j)))
if(i!=null&&i.length!==0)try{t=B.R.aM(0,i,null)
if(x.j.b(t)){j=J.cL(t,x.f)
j=A.cv(j,new C.fY8(),j.$ti.k("L.E"),x.k)
s=A.a3(j).k("X<L.E>")
r=A.B(new A.X(j,new C.fY9(),s),s.k("L.E"))
B.d.aZ(r,new C.fYa())
k=r}}catch(h){}w=4
return A.b(C.fDA(d),$async$HV)
case 4:p=f
if(p==null){u=k
w=1
break}o=C.iu9(k,p,d)
j=A.T(o)
s=j.k("O<1,a9<n,@>>")
s=A.B(new A.O(o,new C.fYb(),s),s.k("aj.E"))
n=B.R.ar(s,null)
s=i
w=n!==(s==null?"":s)?5:6
break
case 5:w=7
return A.b(C.SI(d,o),$async$HV)
case 7:case 6:j=j.k("X<1>")
m=A.B(new A.X(o,new C.fYc(d),j),j.k("L.E"))
if(m.length!==0)C.aTr(d,m)
u=o
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$HV,v)},
hcb(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$hcb=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.SI(d,e),$async$hcb)
case 3:t=J.dM(e,new C.hcc(d))
s=A.B(t,t.$ti.k("L.E"))
if(s.length===0){u=!0
w=1
break}u=C.aTr(d,s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hcb,v)},
a5t(d,e){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a5t=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=A.a([],x._)
w=2
return A.b(A.aB(),$async$a5t)
case 2:n=g
m=B.a.gZ(B.a.i(d.toLowerCase()))
l=A.aX(J.t(n.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(m)))
if(l!=null&&l.length!==0)try{u=B.R.aM(0,l,null)
if(x.j.b(u)){m=J.cL(u,x.f)
m=A.cv(m,new C.hl3(),m.$ti.k("L.E"),x.k)
t=A.a3(m).k("X<L.E>")
s=A.B(new A.X(m,new C.hl4(),t),t.k("L.E"))
o=s}}catch(k){}q=J.nN(o,new C.hl5(e))
if(B.a.i(e.x).length===0&&C.uR(e,d)){m=B.a.i(d.toLowerCase())
p=e.aJ7(e.y===D.lg?D.lg:D.vt,m)}else p=e
if(q===-1)J.lu(o,0,p)
else J.aM(o,q,p)
w=3
return A.b(C.SI(d,o),$async$a5t)
case 3:w=C.uR(p,d)?4:5
break
case 4:w=6
return A.b(C.aTq(C.HT(p,d),p),$async$a5t)
case 6:if(!g)$.an.$1("[family_trees] cloud save failed for "+p.a+" \u2014 run supabase/family_trees_table.sql if table is missing")
case 5:return A.h(null,v)}})
return A.i($async$a5t,v)},
aTE(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$aTE=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.HV(d),$async$aTE)
case 2:u=g
t=J.cK(u)
s=A.nV(t.f2(u,new C.fUe(e)))
t.bt(u,new C.fUf(e))
w=3
return A.b(C.SI(d,u),$async$aTE)
case 3:w=s!=null&&C.aTG(s,d)?4:5
break
case 4:w=6
return A.b(C.fCL(e),$async$aTE)
case 6:case 5:return A.h(null,v)}})
return A.i($async$aTE,v)},
akN(d){var w=d.f,v=A.T(w).k("X<1>")
w=A.B(new A.X(w,new C.hle(),v),v.k("L.E"))
return w},
hvE(d,e){var w,v=d.f,u=A.nV(new A.X(v,new C.fTJ(e),A.T(v).k("X<1>")))
v=C.akN(d)
w=A.T(v).k("X<1>")
v=A.B(new A.X(v,new C.fTK(e,u),w),w.k("L.E"))
B.d.aZ(v,new C.fTL())
return v},
iC6(d,e){var w=e.at
if(w>0)return w
w=d.w
if(w>0)return w
return 0},
hYJ(d,e){var w,v,u=e.d
if(u==null||u.length===0)return 0
w=B.d.bn(C.hvE(d,u),new C.hkC(e))
if(w>=0)return w+1
v=e.Q
return v>0?v:0},
iDD(d,e){var w
if(e==null||e.length===0)return 1
w=C.hvE(d,e)
if(w.length===0)return 1
return new A.O(w,new C.fZ_(),A.T(w).k("O<1,G>")).eL(0,B.wO)+1},
iMj(d){var w,v=C.akN(d)
if(v.length===0)return null
w=new A.X(v,new C.hc5(),A.T(v).k("X<1>"))
if(!w.gau(0))return w.gH(0)
return B.d.gH(v)},
iC1(d){return A.J(["id",d.a,"name",d.b,"gender",C.hTy(d.c),"birthDate",d.w,"birthPlace",d.x,"deathDate",d.y,"occupation",d.z,"notes",d.r,"parentId",d.d,"spouseId",d.e,"birthOrder",d.Q,"hidden",d.as,"visibleChildrenCap",d.at],x.N,x.z)},
iDy(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=x.N,a1=A.S(a0,x.P)
for(w=a3.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
a1.n(0,t.a,t)}s=A.a([],x.u)
r=A.aT(a0)
for(a0=a2.f,v=a0.length,u=0;u<a0.length;a0.length===v||(0,A.I)(a0),++u){q=a0[u]
p=q.a
r.K(0,p)
o=a1.h(0,p)
if(o==null)p=q
else{p=o.b
p=p.length!==0?p:q.b
n=o.c
n=n!==D.zU?n:q.c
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
d=q.aJ2(m,f,l,k,n,e,p,i,j,h,q.f,g,d)
p=d}s.push(p)}for(a0=w.length,u=0;u<w.length;w.length===a0||(0,A.I)(w),++u){o=w[u]
if(!r.q(0,o.a))s.push(o)}a0=a3.b
a0=a0.length!==0?a0:a2.b
a1=a3.c
a1=a1.length!==0?a1:a2.c
w=a3.e
w=w.length!==0?w:a2.e
v=a2.x
v=v.length!==0?v:a3.x
return a2.cWa(a1,w,a3.d,a2.y,s,a0,v)},
BN(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o
var $async$BN=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$BN)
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
p=A.cv(p,new C.fY5(),p.$ti.k("L.E"),x.k)
s=A.a3(p).k("X<L.E>")
p=A.B(new A.X(p,new C.fY6(),s),s.k("L.E"))
B.d.aZ(p,new C.fY7())
u=p
w=1
break}catch(n){p=A.a([],x._)
u=p
w=1
break}case 1:return A.h(u,v)}})
return A.i($async$BN,v)},
akv(b1,b2,b3){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$akv=A.e(function(b4,b5){if(b4===1)return A.f(b5,v)
for(;;)switch(w){case 0:a5=B.a.i(b3.toLowerCase())===B.a.i(b1.toLowerCase())
a6=a5?D.vt:D.lg
a7=C.HT(b2,b3)
w=2
return A.b(C.BN(b1),$async$akv)
case 2:a8=b5
a9=J.cK(a8)
b0=a9.bn(a8,new C.hc0(b2))
w=!a5&&b0===-1?3:4
break
case 3:w=5
return A.b(C.bHI(b1,b2),$async$akv)
case 5:case 4:if(b0===-1){u=b2.aJ7(a6,a7)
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
i=i!==D.zU?i:l.c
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
s.n(0,m,l.aJ2(d,a3,a0,a1,i,n.as,k,e,a2,h,f,g,a4))}}r=b2.b
r=r.length!==0?r:t.b
q=b2.c
q=q.length!==0?q:t.c
m=b2.e
m=m.length!==0?m:t.e
k=s.$ti.k("bb<2>")
s=A.B(new A.bb(s,k),k.k("L.E"))
k=a5?D.vt:D.lg
u=t.cWc(q,m,b2.d,k,s,r,a7,b2.w)
a9.n(a8,b0,u)}w=6
return A.b(C.SI(b1,a8),$async$akv)
case 6:w=a5?7:8
break
case 7:w=9
return A.b(C.aTq(B.a.i(b3.toLowerCase()),u),$async$akv)
case 9:case 8:return A.h(null,v)}})
return A.i($async$akv,v)},
hON(d,e){var w,v,u,t,s,r,q="collaboratorEmails",p="visibleChildrenPerParent",o=new A.W(Date.now(),0,!1).aa().af(),n=B.a.i(e.toLowerCase()),m=d.f,l=A.T(m).k("O<1,a9<n,@>>"),k=A.B(new A.O(m,C.hXN(),l),l.k("aj.E"))
m=d.a
l=d.b
w=d.c
v=d.d
u=d.e
t=d.w
s=d.r
r=x.N
return A.J(["id",m,"userEmail",n,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"payload",A.J(["id",m,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"ownerEmail",n,"createdAt",s.aa().af(),"updatedAt",o],r,x.K),"createdAt",s.aa().af(),"updatedAt",o],r,x.z)},
hOO(d,e){var w=new A.W(Date.now(),0,!1).aa().af(),v=B.a.i(e.toLowerCase()),u=d.f,t=A.T(u).k("O<1,a9<n,@>>")
u=A.B(new A.O(u,C.hXN(),t),t.k("aj.E"))
return A.J(["id",d.a,"userEmail",v,"name",d.b,"code",d.c,"isPrivate",d.d,"collaboratorEmails",d.e,"members",u,"createdAt",d.r.aa().af(),"updatedAt",w],x.N,x.z)},
irr(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="userEmail",j=J.a0(d),i=j.h(d,"payload"),h=x.f
if(h.b(i)){w=C.ao5(A.a1(i,x.N,x.z))
if(w.a.length!==0&&w.f.length!==0){j=j.h(d,k)
v=B.a.i(J.k(j==null?w.x:j).toLowerCase())
u=B.a.i(e.toLowerCase())
j=w.e
j=new A.O(j,A.hyy(),A.T(j).k("O<1,n>")).c0(0,new C.fDm())
t=A.B(j,j.$ti.k("L.E"))
if(u===v)s=D.vt
else s=B.d.q(t,u)?D.Qf:D.lg
return w.aJ7(s,v)}}r=x.j
if(!r.b(j.h(d,"members"))&&h.b(j.h(d,"data")))return C.ao5(A.a1(h.a(j.h(d,"data")),x.N,x.z))
q=j.h(d,"members")
if(r.b(q)){h=J.cL(q,h)
h=A.cv(h,new C.fDn(),h.$ti.k("L.E"),x.P)
p=A.a3(h).k("X<L.E>")
o=A.B(new A.X(h,new C.fDo(),p),p.k("L.E"))}else o=A.a([],x.u)
n=j.h(d,"collaboratorEmails")
if(r.b(n)){h=J.b8(n,new C.fDp(),x.N).c0(0,new C.fDq())
t=A.B(h,h.$ti.k("L.E"))}else t=A.a([],x.s)
h=j.h(d,k)
v=B.a.i(J.k(h==null?"":h).toLowerCase())
u=B.a.i(e.toLowerCase())
if(u===v)s=D.vt
else s=B.d.q(t,u)?D.Qf:D.lg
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
return new C.lk(h,r,p,!m,t,o,l,j,v,s,B.co)},
fDA(a2){var w=0,v=A.j(x.eK),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$fDA=A.e(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:a0=B.a.i(a2.toLowerCase())
if(J.ab(a0)===0){u=null
w=1
break}t=4
r=new C.fDE()
h=x.N
g=x.z
w=7
return A.b(A.he(A.a([A.mc("family_trees","*",null,A.J(["userEmail",a0],h,g),null,null,null,!0,null,null,!1,B.bN),r.$2(A.mc("family_trees","*",A.J(["collaboratorEmails",A.a([a0],x.s)],h,g),null,null,null,null,!0,null,null,!1,B.bN),"collaborator"),r.$2(A.mc("family_trees","*",null,A.J(["isPrivate",!1],h,g),null,null,null,!0,null,null,!1,B.bN),"public")],x.cl),x.fO),$async$fDA)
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
h=A.cv(new A.bb(l,h),new C.fDB(a0),h.k("L.E"),x.k)
l=A.a3(h).k("X<L.E>")
l=A.B(new A.X(h,new C.fDC(),l),l.k("L.E"))
B.d.aZ(l,new C.fDD())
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
return A.i($async$fDA,v)},
iu9(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.a0(e)
if(j.gau(e))return d
w=B.a.i(f.toLowerCase())
v=x.N
u=j.dS(e,new C.fI6(),v).c0(0,new C.fI7())
t=A.d9(u,u.$ti.k("L.E"))
s=A.S(v,x.k)
for(v=d.length,u=w.length!==0,r=0;r<d.length;d.length===v||(0,A.I)(d),++r){q=d[r]
p=q.a
if(p.length===0)continue
o=C.HT(q,w)
n=!1
if(u)if(o!==w){if(q.y===D.lg){m=q.e
m=!new A.O(m,A.hyy(),A.T(m).k("O<1,n>")).q(0,w)}else m=n
n=m}if(n&&!t.q(0,p))continue
s.n(0,p,q)}for(j=j.gad(e);j.A();){v=j.gO(j)
u=v.a
if(u.length===0)continue
l=s.h(0,u)
if(l==null){s.n(0,u,v)
continue}k=C.iDy(l,v)
o=C.HT(k,w)
p=v.d
s.n(0,u,o===w?k.bj0(p,D.vt):k.bj0(p,v.y))}j=s.$ti.k("bb<2>")
j=A.B(new A.bb(s,j),j.k("L.E"))
B.d.aZ(j,new C.fI8())
return j},
SI(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$SI=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.aB(),$async$SI)
case 2:u=g
t=B.a.gZ(B.a.i(d.toLowerCase()))
s=J.b8(e,new C.fL6(),x.a)
s=A.B(s,s.$ti.k("aj.E"))
w=3
return A.b(u.aA("String","ngmy_worksheets_family_trees_v1_"+Math.abs(t),B.R.ar(s,null)),$async$SI)
case 3:return A.h(null,v)}})
return A.i($async$SI,v)},
aTq(d,e){return C.izI(d,e)},
izI(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n
var $async$aTq=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=x.Y
w=7
return A.b(A.mG("family_trees",A.a([C.hON(e,d)],p),null,B.d_),$async$aTq)
case 7:r=g
if(r){u=!0
w=1
break}w=8
return A.b(A.mG("family_trees",A.a([C.hOO(e,d)],p),null,B.d_),$async$aTq)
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
return A.i($async$aTq,v)},
aTr(d,e){return C.izJ(d,e)},
izJ(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aTr=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(e.length===0){u=!1
w=1
break}t=4
n=A.T(e).k("O<1,a9<n,@>>")
m=n.k("aj.E")
l=A.B(new A.O(e,new C.fQI(d),n),m)
r=l
w=7
return A.b(A.mG("family_trees",r,null,B.d_),$async$aTr)
case 7:q=g
if(q){u=!0
w=1
break}k=A.B(new A.O(e,new C.fQJ(d),n),m)
p=k
w=8
return A.b(A.mG("family_trees",p,null,B.d_),$async$aTr)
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
return A.i($async$aTr,v)},
fCL(d){return C.iqA(d)},
iqA(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$fCL=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){w=1
break}t=4
w=7
return A.b(A.T8("family_trees",A.J(["id",d],x.N,x.z),null,B.d_),$async$fCL)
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
return A.i($async$fCL,v)},
rR:function rR(d,e,f,g,h){var _=this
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
cLc:function cLc(){},
cLb:function cLb(){},
cL9:function cL9(){},
cLa:function cLa(){},
J2:function J2(d,e){this.a=d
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
ao4:function ao4(d,e){this.a=d
this.b=e},
fU3:function fU3(){},
hla:function hla(d){this.a=d},
fRx:function fRx(d){this.a=d},
lk:function lk(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bWP:function bWP(){},
bWO:function bWO(){},
bWL:function bWL(){},
bWM:function bWM(){},
bWN:function bWN(){},
fHl:function fHl(){},
fCH:function fCH(){},
fCI:function fCI(){},
fCJ:function fCJ(){},
hcq:function hcq(){},
hcr:function hcr(){},
hcs:function hcs(){},
hct:function hct(d){this.a=d},
hcu:function hcu(){},
hl8:function hl8(d){this.a=d},
fUx:function fUx(d){this.a=d},
fY8:function fY8(){},
fY9:function fY9(){},
fYa:function fYa(){},
fYb:function fYb(){},
fYc:function fYc(d){this.a=d},
hcc:function hcc(d){this.a=d},
hl3:function hl3(){},
hl4:function hl4(){},
hl5:function hl5(d){this.a=d},
fUe:function fUe(d){this.a=d},
fUf:function fUf(d){this.a=d},
hle:function hle(){},
fTJ:function fTJ(d){this.a=d},
fTK:function fTK(d,e){this.a=d
this.b=e},
fTL:function fTL(){},
hkC:function hkC(d){this.a=d},
fZ_:function fZ_(){},
hc5:function hc5(){},
fY5:function fY5(){},
fY6:function fY6(){},
fY7:function fY7(){},
hc0:function hc0(d){this.a=d},
fDm:function fDm(){},
fDn:function fDn(){},
fDo:function fDo(){},
fDp:function fDp(){},
fDq:function fDq(){},
fDE:function fDE(){},
fDF:function fDF(d){this.a=d},
fDB:function fDB(d){this.a=d},
fDC:function fDC(){},
fDD:function fDD(){},
fI6:function fI6(){},
fI7:function fI7(){},
fI8:function fI8(){},
fL6:function fL6(){},
fQI:function fQI(d){this.a=d},
fQJ:function fQJ(d){this.a=d},
cLd:function cLd(d,e){this.a=d
this.b=e},
cLe:function cLe(d,e){this.a=d
this.b=e},
aLg:function aLg(d,e,f){this.a=d
this.b=e
this.c=f},
bdX:function bdX(){this.b=this.a=0},
bdW:function bdW(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
bBY:function bBY(){},
xJ(d,e){var w,v
if(d==null)return""
w=d.bS()
v=""+w.gcg()+"/"+w.gcC()+"/"+w.gcl()
if(!e)return v
return v+" "+B.a.b1(B.n.v(w.gnN()),2,"0")+":"+B.a.b1(B.n.v(w.gHT()),2,"0")},
iAU(a5,a6,a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a5.c
J.bs(a4.save())
a4.translate(a6.a,a6.b-b0)
w=A.c1(new A.m(0,b0+a7*0.005),a7*0.06,a7*0.45)
v=B.v.j(0.22)
$.U()
u=A.M()
u.r=v.gp(0)
a5.c5(w,u)
for(w=a7*0.05,v=-a7,u=v*0.24,t=a7*0.1,s=u+a7*0.2,r=a7*0.04,q=a7*0.065,p=v*0.05,o=a7*0.14,n=p+w,m=a7*0.025,l=0;l<2;++l){k=F.ht[l]*a7*0.075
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
a5.ag(g,g.a6(0,new A.m(s,a7*0.17)),O.aiV(F.tE,t))
s=g.a6(0,new A.m(s,a7*0.18))
q=A.M()
q.r=F.tE.gp(0)
a5.P(s,r,q)
e=-2.5+b3*0.5
d=f.a6(0,new A.m(Math.sin(e)*a7*0.2,Math.cos(e)*a7*0.2))
a5.ag(f,d,O.aiV(F.tE,t))
w=A.M()
w.r=F.tE.gp(0)
a5.P(d,r,w)
v*=0.7
a0=new A.m(0,v)
a1=a7*0.22
if(b1===1){w=a0.a6(0,new A.m(0,-a1*0.12))
u=A.M()
u.r=F.mq.gp(0)
a5.P(w,a1*1.18,u)}w=A.M()
w.r=F.tE.gp(0)
a5.P(a0,a1,w)
if(b1===0){w=A.c0(a0,a1)
u=A.M()
u.r=F.mq.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)}else if(b1===2){w=A.c0(a0,a1)
u=A.M()
u.r=F.mq.gp(0)
a5.cT(w,3.141592653589793,3.141592653589793,!0,u)
for(w=v+a1*0.3,u=a1*0.2,l=0;l<2;++l){a2=F.ht[l]
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=F.mq.gp(0)
a5.P(new A.m(0+a2*a1*1.05,w),u,t)}}a3=B.h.F(a8*0.8,3)>2.85
for(w=v+a1*0.42,u=a1*0.12,t=a1*0.25,s=a8*0.7,r=a1*0.13,v+=a1*0.05,q=-a1*0.15,p=v+0,o=a1*0.15,l=0;l<2;++l){n=F.ht[l]*a1
m=0+n*0.4
if(a3){k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.b=B.af
k.c=1.6
k.r=B.br.gp(0)
k.d=B.bI
a5.ag(new A.m(m+q,p),new A.m(m+o,p),k)}else{k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=B.c.gp(0)
a5.P(new A.m(m,v),t,k)
k=Math.sin(s)
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=B.v.gp(0)
a5.P(new A.m(m+k*a1*0.06,p),r,j)}m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=B.i0.j(0.5).gp(0)
a5.P(new A.m(0+n*0.62,w),u,m)}a5.cT(A.c1(a0.a6(0,new A.m(0,a1*0.5)).aI(0,new A.m(0,a1*0.1)),a1*0.4,a1*0.65),0.2,2.741592653589793,!1,O.aiV(B.br,1.8))
a4.restore()},
igR(){var w,v=$.oh(),u=J.e4(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aw(32)]
return"WS"+B.d.hs(u)},
aw9(){var w=0,v=A.j(x.a),u,t=2,s=[],r,q,p,o,n,m
var $async$aw9=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$aw9)
case 3:if(!e){u=A.S(x.N,x.z)
w=1
break}t=5
w=8
return A.b(A.f9("ngmy_worksheet_project_qr_stashes_v1",null,!1,B.bN),$async$aw9)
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
return A.i($async$aw9,v)},
awa(d){return C.igS(d)},
igS(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$awa=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$awa)
case 3:if(!f){w=1
break}t=5
w=8
return A.b(A.i5("ngmy_worksheet_project_qr_stashes_v1",A.J(["stashes",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.z),!1,!1,B.d_,null),$async$awa)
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
return A.i($async$awa,v)},
awc(d,e,f){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$awc=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.ce(),$async$awc)
case 3:if(!h){u=null
w=1
break}t=B.a.i(d)
if(t.length===0){u=null
w=1
break}s=C.igR()
w=4
return A.b(C.aw9(),$async$awc)
case 4:r=h
q=B.a.i(e)
p=B.e5.aN(t)
J.aM(r,s,A.J(["ownerEmail",q,"projectId",f,"payload",B.cS.gcp().aN(p),"usesRemaining",25,"createdAt",new A.W(Date.now(),0,!1).aa().af()],x.N,x.K))
w=5
return A.b(C.awa(r),$async$awc)
case 5:u=new A.a2K("NGMYWSSYNC2|"+s,s,25)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$awc,v)},
awb(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$awb=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:i=B.a.i(d)
if(i.length===0){u=null
w=1
break}w=3
return A.b(A.ce(),$async$awb)
case 3:if(!f){u=null
w=1
break}w=4
return A.b(C.aw9(),$async$awb)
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
try{s=B.cd.cG(0,B.cM.aN(t))}catch(h){r=A.ad(h)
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
return A.b(C.awa(q),$async$awb)
case 5:u=s
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$awb,v)},
hIX(){var w=new A.W(Date.now(),0,!1).aa()
return"wst_"+(1000*w.a+w.b)+"_"+B.cX.aw(999999)},
igT(d){var w,v,u,t,s,r,q
try{w=A.zz(d)
if(w==null)return d
v=w
if(J.N0(v)>960||J.N_(v)>960){s=v
r=J.N0(v)>=J.N_(v)?960:null
v=A.Mo(s,J.N_(v)>J.N0(v)?960:null,B.J9,r)}s=v
u=A.Jp(82).Ag(s,B.rH)
if(J.ab(u)===0)return d
s=new Uint8Array(A.cd(u))
return s}catch(q){t=A.ad(q)
$.an.$1("[worksheet-thumb] compress failed: "+A.v(t))
return d}},
ctv(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$ctv=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0||e.length===0){u=!1
w=1
break}t=C.igT(e)
$.ctr.n(0,s,t)
u=C.bJS(s,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ctv,v)},
b7B(d){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b7B=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(!J.de(l,"data:image")){u=null
w=1
break}t=4
r=J.ex(l,",")?B.d.gal(J.mg(l,",")):l
q=B.cM.aN(r)
if(J.ab(q)===0){u=null
w=1
break}p=C.hIX()
w=7
return A.b(C.ctv(p,q),$async$b7B)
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
return A.i($async$b7B,v)},
cts(d){var w=0,v=A.j(x.T),u,t,s
var $async$cts=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0){u=null
w=1
break}if(B.a.X(s,"data:image")){u=s
w=1
break}w=3
return A.b(A.ctu(s),$async$cts)
case 3:t=f
if(t==null||t.length===0){u=null
w=1
break}u="data:image/jpeg;base64,"+B.cS.gcp().aN(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cts,v)},
abb(d){var w=0,v=A.j(x.H),u,t
var $async$abb=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=A.hXr(d)
if(t==null){w=1
break}$.ctr.U(0,t)
w=3
return A.b(C.bJR(t),$async$abb)
case 3:case 1:return A.h(u,v)}})
return A.i($async$abb,v)},
bJS(d,e){return C.iKx(d,e)},
iKx(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$bJS=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(l.length===0||e.length===0){u=!1
w=1
break}t=4
n=$.aSa
w=7
return A.b(n==null?$.aSa=A.hun():n,$async$bJS)
case 7:r=g
q=new Uint8Array(A.cd(e))
p=J.mK(r,"thumbs","readwrite")
B.iY.mv(J.mI(p,"thumbs"),q,l)
w=8
return A.b(J.oY(p),$async$bJS)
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
return A.i($async$bJS,v)},
bJR(d){return C.iKv(d)},
iKv(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bJR=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=B.a.i(d)
if(m.length===0){w=1
break}t=4
o=$.aSa
w=7
return A.b(o==null?$.aSa=A.hun():o,$async$bJR)
case 7:r=f
q=J.mK(r,"thumbs","readwrite")
B.iY.Hr(J.mI(q,"thumbs"),m)
w=8
return A.b(J.oY(q),$async$bJR)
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
return A.i($async$bJR,v)}},D
J=c[1]
A=c[0]
B=c[2]
A9=c[86]
S=c[296]
Z=c[113]
Aa=c[295]
P=c[300]
A_=c[207]
T=c[66]
Ab=c[118]
M=c[69]
Ac=c[272]
L=c[244]
A0=c[121]
U=c[157]
H=c[41]
E=c[260]
Ad=c[275]
V=c[140]
Ae=c[171]
A1=c[116]
Af=c[106]
Ag=c[108]
Ah=c[72]
Ai=c[271]
Aj=c[50]
Q=c[270]
Ak=c[294]
Al=c[240]
N=c[98]
A2=c[94]
Am=c[214]
A3=c[167]
A4=c[218]
A5=c[256]
W=c[301]
A6=c[299]
An=c[163]
Ao=c[297]
Ap=c[87]
G=c[298]
Aq=c[170]
Ar=c[156]
As=c[302]
A7=c[248]
At=c[40]
Au=c[200]
Av=c[115]
Aw=c[236]
X=c[287]
O=c[49]
F=c[132]
Ax=c[39]
I=c[139]
A8=c[120]
K=c[176]
Ay=c[122]
Y=c[83]
R=c[38]
C=a.updateHolder(c[7],C)
D=c[293]
C.arH.prototype={}
C.b2H.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c,g=h.bnm(),f=h.x!=null&&h.AB(i).length===0
if(h.x!=null)w=f?B.b8:B.bD
else w=h.gW8()?B.bD:B.ef
v=B.a.i(h.b)
if(v.length===0)v="\u2014"
u=A.o(22)
t=A.K(D.buf,B.r,1)
s=x.p
r=A.q(i,A.w(A.a([A.q(i,D.fya,B.f,i,i,new A.p(B.b8.j(0.12),i,i,A.o(999),i,i,B.m),i,i,i,i,B.hq,i,i,i),B.T,D.h3F,B.at,A.c(C.xJ(new A.W(Date.now(),0,!1),!0),i,i,i,i,i,i,D.h_b,i,i,i)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,D.bbS,i,i,i,i,B.PQ,i,i,i)
q=A.o(16)
p=A.K(B.bo,B.r,1)
o=A.K(B.b8.j(0.28),B.r,1)
n=A.hwP(h.d)
o=A.q(B.z,C.b2G(A.h0y(h.e,n),30),B.f,i,i,new A.p(B.mt,i,o,i,i,i,B.a6),i,56,i,i,i,i,i,56)
n=A.c(v,i,i,i,i,i,i,D.fV4,B.K,i,i)
m=A.o(14)
l=A.K(B.bo,B.r,1)
q=A.q(i,A.w(A.a([o,B.N,n,B.bs,D.h3Y,B.ae,A.q(i,A.w(A.a([D.hkx,B.bs,A.c(A.BQ(h.c),i,i,i,i,i,i,D.fPv,i,i,i)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.c,i,l,m,i,i,B.m),i,i,i,i,B.fd,i,i,1/0)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.aT,i,p,q,i,i,B.m),i,i,i,i,B.a2z,i,i,i)
p=A.o(16)
m=A.K(B.bo,B.r,1)
l=j.aWi("Original due",C.xJ(h.r,!1))
n=j.aWi("Current due",C.xJ(h.f,!1))
o=w.j(0.1)
k=A.o(12)
p=A.a([q,B.T,A.q(i,A.w(A.a([l,B.N,n,B.T,A.q(i,A.c(h.gaQf(),i,i,i,i,i,i,A.l(i,i,w,i,i,i,i,i,i,i,i,12.5,i,i,B.u,i,i,!0,i,0.4,i,i,i,i,i,i),B.K,i,i),B.f,i,i,new A.p(o,i,i,k,i,i,B.m),i,i,i,i,B.xe,i,i,1/0),B.T,j.cq4(),B.N,j.cc8(g,f)],s),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.c,i,m,p,i,i,B.m),i,i,i,i,B.bg,i,i,i)],s)
q=B.a.i(h.y)
if(q.length!==0){o=A.o(14)
n=A.K(B.bo,B.r,1)
B.d.u(p,A.a([B.T,A.q(i,A.w(A.a([D.h4Z,B.at,A.c(q,i,i,i,i,i,i,D.fUd,i,i,i)],s),B.B,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.aT,i,n,o,i,i,B.m),i,i,i,i,B.bg,i,i,1/0)],s))}if(h.gaKJ()){q=A.o(14)
o=A.K(B.cG,B.r,1.6)
B.d.u(p,A.a([B.T,A.q(i,A.w(A.a([D.hlS,B.N,A.bv(A.o(12),A.ej(new A.a4(1/0,88,A.b5(i,i,i,new A.Yg(h.ax,B.a_,D.fCY,!0,3.5,i),B.aA),i),B.c,!0),B.ap)],s),B.B,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.c,i,o,q,i,i,B.m),i,i,i,i,B.Dk,i,i,i)],s))}p.push(B.az)
p.push(D.hdA)
return A.q(i,A.w(A.a([r,new A.C(B.a2B,A.w(p,B.al,i,B.e,B.i,0,B.p),i)],s),B.al,i,B.e,B.P,0,B.p),B.ap,i,i,new A.p(B.c,i,t,u,i,i,B.m),i,i,i,i,i,i,i,1/0)},
aWi(d,e){var w=null
return A.A(A.a([A.E(A.c(d,w,w,w,w,w,w,D.ae6,w,w,w),1),A.c(e,w,w,w,w,w,w,D.fQB,w,w,w)],x.p),B.l,w,B.e,B.i,0,w,w)},
cq4(){var w,v,u="Date paid",t=this.c
if(t.x==null)return this.acC(B.ef,u,"Not paid yet")
w=t.AB(null).length
v=w===0?B.b8:B.bD
return this.acC(v,u,C.xJ(t.x,!0))},
cc8(d,e){var w,v,u=null,t="Missed days"
if(this.c.x!=null&&e)return this.acC(B.b8,t,"None \u2014 paid on time")
w=d.length
if(w===0)return this.acC(B.b8,t,"None yet")
w=A.c("Missed days ("+w+")",u,u,u,u,u,u,D.ae6,u,u,u)
v=A.T(d).k("O<1,hA>")
v=A.B(new A.O(d,new C.cck(),v),v.k("aj.E"))
return A.w(A.a([w,B.aj,A.bV(B.bF,v,B.bp,u,6,6)],x.p),B.B,u,B.e,B.i,0,B.p)},
acC(d,e,f){var w=null
return A.A(A.a([A.E(A.c(e,w,w,w,w,w,w,D.ae6,w,w,w),1),new A.cZ(1,B.c6,A.c(f,w,w,w,w,w,w,A.l(w,w,d,w,w,w,w,w,w,w,w,12.5,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.dL,w,w),w)],x.p),B.B,w,B.e,B.i,0,w,w)}}
C.bgb.prototype={
a5(d,e){new A.Yg(this.b,B.a_,e,!0,3.5,null).a5(d,e)},
aE(d){return d.b!==this.b}}
C.arU.prototype={
R(){return new C.aGX(A.a([],x.bp))},
ge8(){return this.c}}
C.aGX.prototype={
Y(){this.a4()
this.Kw()},
Kw(){var w=0,v=A.j(x.H),u,t=this,s
var $async$Kw=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a4G(t.a.c),$async$Kw)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dY1(t,s))
case 1:return A.h(u,v)}})
return A.i($async$Kw,v)},
aYk(d,e){var w,v=null,u=this.a.d.a,t=u?B.a_:B.aT,s=A.l(v,v,u?B.bu:B.bl,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),r=A.o(10)
u=(this.a.d.a?B.bu:B.bl).j(0.22)
w=A.o(10)
return A.bB(v,new A.b6(4,r,new A.ax(u,1,B.r,-1)),v,B.bg,v,v,v,v,!0,new A.b6(4,w,new A.ax((this.a.d.a?B.bu:B.bl).j(0.22),1,B.r,-1)),v,v,v,v,v,t,!0,v,v,v,v,new A.b6(4,A.o(10),D.b9y),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,s,d,!0,!0,!1,v,v,v,v,v,e,v,v,v,v,v,v,v,v)},
aYj(d){return this.aYk(d,null)},
Rz(d){return this.ctT(d)},
ctT(d){var w=0,v=A.j(x.T),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Rz=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
n=d?B.J8:B.f5
w=7
return A.b(new A.ih().DM(72,900,900,n),$async$Rz)
case 7:q=f
if(q==null){u=null
w=1
break}w=8
return A.b(q.fH(),$async$Rz)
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
return A.i($async$Rz,v)},
b6N(d,e,f,g,h,i){var w,v,u,t,s=this,r=null,q=s.a.d.a,p=q?B.a_:B.aT,o=A.o(10),n=A.K((q?B.bu:B.bl).j(0.18),B.r,1)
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
return A.q(r,A.A(q,B.l,r,B.e,B.i,0,r,r),B.f,r,r,new A.p(p,r,n,o,r,r,B.m),r,r,r,B.jF,D.bHs,r,r,r)},
EH(d){return this.bHQ(d)},
bHP(){return this.EH(null)},
bHQ(a5){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$EH=A.e(function(a6,a7){if(a6===1)return A.f(a7,v)
for(;;)switch(w){case 0:a2={}
a3=a5==null
a4=a3?null:a5.b
if(a4==null)a4=""
s=$.ay()
r=new A.au(new A.bd(a4,B.bc,B.aP),s)
if(a3)a4=""
else{a4=a5.c
q=B.h.b9(a4)
p=a5.c
a4=a4===q?B.n.v(B.h.L(p)):B.h.a1(p,2)}o=new A.au(new A.bd(a4,B.bc,B.aP),s)
a4=a3?null:a5.y
if(a4==null)a4=""
n=new A.au(new A.bd(a4,B.bc,B.aP),s)
if(a3){a4=new A.W(Date.now(),0,!1).bN(6048e8)
m=A.c3(a4.gcl(),a4.gcg(),a4.gcC(),0,0,0,0,0)}else{a4=a5.f
m=A.c3(a4.gcl(),a4.gcg(),a4.gcC(),0,0,0,0,0)}a2.a=m
l=a3?null:a5.as
a2.b=l==null?"":l
k=a3?null:a5.at
a2.c=k==null?"":k
a4=a3?null:a5.ax
if(a4==null)a4=[]
j=A.bt(a4,!0,x.cT)
i=a3?null:A.hwP(a5.d)
a2.d=i
h=a3?null:B.a.i(a5.e)
if(h==null)h=""
a2.e=h
if(h.length===0&&i!=null)a2.e=i===B.xZ?"\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1":"\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"
a4=t.c
a4.toString
w=3
return A.b(A.hV(B.v.j(0.55),!0,"Dismiss",a4,new C.dXL(),new C.dXM(a2,t,a5,r,new C.dXN(a2,t),o,n,j),B.eM,!0,x.y),$async$EH)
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
break}if(f.length===0||e<=0){t.c.M(x.q).f.T(D.fJy)
w=1
break}a0=a2.d
if(a0==null){t.c.M(x.q).f.T(D.fIc)
w=1
break}a1=A.h0y(a2.e,a0)
w=a3?4:6
break
case 4:a3=t.a.c
a4=Date.now()
s=a2.a
q=a2.b
a2=a2.c
p=a0===B.xZ?"male":"female"
w=7
return A.b(A.akM(a3,A.hFt(0,e,a1,null,"",s,p,"iou_"+1000*a4,q,d,null,null,f,a2,j)),$async$EH)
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
a3=A.c3(a3.gcl(),a3.gcg(),a3.gcC(),0,0,0,0,0)
a4=a5.f
if(!a3.B(0,A.c3(a4.gcl(),a4.gcg(),a4.gcC(),0,0,0,0,0)))a5.cYy(a2.a)
w=8
return A.b(A.akM(t.a.c,a5),$async$EH)
case 8:case 5:w=9
return A.b(t.Kw(),$async$EH)
case 9:case 1:return A.h(u,v)}})
return A.i($async$EH,v)},
aZ_(d,e,f,g){var w,v,u,t,s,r,q,p=null
if(g)w=B.cZ.j(0.14)
else w=this.a.d.a?B.a_:B.aT
v=A.o(12)
u=A.o(12)
t=A.o(12)
if(g)s=B.cZ
else s=(this.a.d.a?B.bu:B.bl).j(0.2)
s=A.K(s,B.r,g?1.5:1)
r=C.b2G(d,18)
if(g)q=B.cZ
else q=this.a.d.a?B.aT:B.ay
return A.aE(!1,B.a3,!0,v,A.aN(!1,u,!0,A.q(p,A.A(A.a([r,B.b6,A.c(e,p,p,p,p,p,p,A.l(p,p,q,p,p,p,p,p,p,p,p,13,p,p,B.C,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.l,p,B.ba,B.i,0,p,p),B.f,p,p,new A.p(p,p,s,t,p,p,B.m),p,p,p,p,B.bS,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,f,p,p,p,p,p,p,p),B.f,w,0,p,p,p,p,p,B.ai)},
Un(d){return this.cMg(d)},
cMg(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Un=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d.x!=null?3:5
break
case 3:d.x=null
w=4
break
case 5:s=t.c
s.toString
w=6
return A.b(A.hV(B.v.j(0.55),!0,"Dismiss",s,new C.dY4(),new C.dY5(t,d),B.hg,!0,x.y),$async$Un)
case 6:if(f!==!0){w=1
break}s=Date.now()
d.x=new A.W(s,0,!1)
case 4:w=7
return A.b(A.akM(t.a.c,d),$async$Un)
case 7:w=8
return A.b(t.Kw(),$async$Un)
case 8:case 1:return A.h(u,v)}})
return A.i($async$Un,v)},
Ry(d,e){return this.bT4(0,e)},
bT4(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$Ry=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.lJ(s,"Cancel","Delete",e.b+" \xb7 "+A.BQ(e.c)+" will be removed from this device.","Delete this debt?"),$async$Ry)
case 3:if(!g){w=1
break}w=4
return A.b(C.fUl(t.a.c,e.a),$async$Ry)
case 4:w=5
return A.b(t.Kw(),$async$Ry)
case 5:case 1:return A.h(u,v)}})
return A.i($async$Ry,v)},
aiJ(d){return this.cnl(d)},
cnl(d){var w=0,v=A.j(x.H),u=this,t
var $async$aiJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.bW(B.L,null,new C.dXZ(u,d),t,!0,!0,!1,null,!1,!1,x.H),$async$aiJ)
case 2:return A.h(null,v)}})
return A.i($async$aiJ,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.eM_
w=J.dM(m.d,new C.dY6())
v=A.B(w,w.$ti.k("L.E"))
w=J.dM(m.d,new C.dY7())
u=A.B(w,w.$ti.k("L.E"))
t=B.d.cI(v,0,new C.dY8())
w=A.o(18)
s=m.a.d.a
r=s?D.cIT:D.aGe
q=A.K(s?B.cZ.j(0.35):B.cZ.j(0.18),B.r,1)
s=A.q(l,D.c92,B.f,l,l,new A.p(B.cZ.j(m.a.d.a?0.28:0.14),l,l,A.o(12),l,l,B.m),l,38,l,l,l,l,l,38)
p=x.p
s=A.A(A.a([s,B.ar,A.E(A.c("Cashier",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.aT:B.ay,l,l,l,l,l,l,l,l,18,l,l,B.u,l,l,!0,l,-0.2,l,l,l,l,l,l),l,l,l),1),A.aE(!1,B.a3,!0,A.o(12),A.aN(!1,A.o(12),!0,D.eLi,l,!0,l,l,l,l,l,l,l,l,l,l,l,new C.dY9(m),l,l,l,l,l,l,l),B.f,B.cZ,0,l,l,l,l,l,B.ai)],p),B.l,l,B.e,B.i,0,l,l)
o=A.E(m.cId("Open",""+v.length),1)
n=v.length===0?"$0.00":A.BQ(t)
r=A.a([A.q(l,A.w(A.a([s,B.ae,A.A(A.a([o,B.aa,A.E(m.bd2(v.length!==0,"Owed",n),1)],p),B.l,l,B.e,B.i,0,l,l)],p),B.B,l,B.e,B.i,0,B.p),B.f,l,l,new A.p(l,l,q,w,l,new A.a7(B.ax,B.aC,B.w,r,l,l),B.m),l,l,l,l,B.aoI,l,l,l),B.az],p)
if(J.ch(m.d)){w=m.a.d.a
s=w?B.ep:B.c
q=A.o(18)
o=A.K((w?B.bu:B.bl).j(0.12),B.r,1)
n=A.q(l,D.c3y,B.f,l,l,new A.p(B.cZ.j(0.12),l,l,A.o(16),l,l,B.m),l,52,l,l,l,l,l,52)
w=A.c("Nobody owes you yet",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.aT:B.ay,l,l,l,l,l,l,l,l,15,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)
r.push(A.q(l,A.w(A.a([n,B.ae,w,B.at,A.c("Add a name, amount, and pay-by date.",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.bu:B.bl,l,l,l,l,l,l,l,l,12.5,l,l,l,l,1.35,!0,l,l,l,l,l,l,l,l),B.K,l,l)],p),B.l,l,B.e,B.i,0,B.p),B.f,l,l,new A.p(s,l,o,q,l,l,B.m),l,l,l,l,D.bKc,l,l,1/0))}else{w=m.gct5()
s=A.B(new A.O(v,w,A.T(v).k("O<1,x>")),x.l)
if(u.length!==0){q=A.a([B.aj,new A.C(D.bLR,A.c("Paid",l,l,l,l,l,l,A.l(l,l,m.a.d.a?B.bu:B.bl,l,l,l,l,l,l,l,l,12,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l)],p)
B.d.u(q,new A.O(u,w,A.T(u).k("O<1,x>")))
B.d.u(s,q)}B.d.u(r,s)}return A.w(r,B.al,l,B.e,B.i,0,B.p)},
bd2(d,e,f){var w,v=this,u=null,t=v.a.d.a?B.v.j(0.22):B.c.j(0.85),s=A.o(14),r=A.K((v.a.d.a?B.bu:B.bl).j(0.12),B.r,1),q=A.c(e,u,u,u,u,u,u,A.l(u,u,v.a.d.a?B.bu:B.bl,u,u,u,u,u,u,u,u,11,u,u,B.O,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
if(d)w=B.cZ
else w=v.a.d.a?B.aT:B.ay
return A.q(u,A.w(A.a([q,B.bs,A.c(f,u,1,B.a2,u,u,u,A.l(u,u,w,u,u,u,u,u,u,u,u,16,u,u,B.u,u,u,!0,u,-0.2,u,u,u,u,u,u),u,u,u)],x.p),B.B,u,B.e,B.i,0,B.p),B.f,u,u,new A.p(t,u,r,s,u,u,B.m),u,u,u,u,B.en,u,u,u)},
cId(d,e){return this.bd2(!1,d,e)},
ct6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.AB(j).length,h=d.bmD()
if(d.x!=null){w=d.AB(j).length
v=w===0?B.cZ:B.bD}else if(d.gW8())v=B.bD
else{if(h)w=B.cZ
else w=k.a.d.a?B.bu:B.bl
v=w}if(d.x!=null){w=d.AB(j).length
u=d.x
if(w===0){u.toString
t="Paid on time \xb7 "+C.xJ(u,!1)}else{u.toString
t="Paid "+C.xJ(u,!1)+" \xb7 "+i+" missed"}}else if(h)t="Pays tomorrow"
else{w=d.f
t=i>0?"Due "+C.xJ(w,!1)+" \xb7 "+i+" missed":"Due "+C.xJ(w,!1)}w=k.a.d.a?B.ep:B.c
u=A.o(18)
if(d.gW8()&&d.x==null)s=B.bD.j(0.35)
else s=(k.a.d.a?B.bu:B.bl).j(0.12)
s=A.K(s,B.r,1)
r=k.a.d.a?j:A.a([new A.ac(0,B.G,B.v.j(0.04),B.cO,12)],x.V)
q=A.o(18)
p=k.a.d.a?B.bt:B.mt
o=A.K(d.gW8()&&d.x==null?B.bD.j(0.45):B.cZ.j(0.28),B.r,1.4)
n=d.x!=null?0.55:1
m=A.hwP(d.d)
o=A.q(B.z,A.d4(C.b2G(A.h0y(d.e,m),24),n),B.f,j,j,new A.p(p,j,o,j,j,j,B.a6),j,46,j,j,j,j,j,46)
p=d.b
n=k.a.d.a?B.aT:B.ay
m=x.p
n=A.a([new A.cZ(1,B.c6,A.c(p,j,1,B.a2,j,j,j,A.l(j,j,n.j(d.x!=null?0.6:1),j,j,j,j,j,j,j,j,14.5,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j)],m)
if(B.a.i(d.as).length!==0||B.a.i(d.at).length!==0||d.gaKJ())B.d.u(n,A.a([B.dU,A.V(B.QI,B.cZ.j(0.8),j,j,j,14)],m))
p=A.E(A.w(A.a([A.A(n,B.l,j,B.e,B.i,0,j,j),B.cR,A.c(t,j,1,B.a2,j,j,j,A.l(j,j,v,j,j,j,j,j,j,j,j,11.5,j,j,B.O,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],m),B.B,j,B.e,B.i,0,B.p),1)
n=A.BQ(d.c)
l=k.a.d.a?B.aT:B.ay
n=A.c(n,j,j,j,j,j,j,A.l(j,j,l.j(d.x!=null?0.55:1),j,j,j,j,j,j,j,j,14,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
return A.q(j,A.aE(!1,B.a3,!0,j,A.aN(!1,q,!0,new A.C(Ak.aou,A.A(A.a([o,B.bb,p,B.aa,A.w(A.a([n,B.bs,A.V(B.eO,(k.a.d.a?B.bu:B.bl).j(0.5),j,j,j,18)],m),B.ds,j,B.e,B.i,0,B.p)],m),B.l,j,B.e,B.i,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dY0(k,d),j,j,j,j,j,j,j),B.f,B.L,0,j,j,j,j,j,B.ai),B.f,j,j,new A.p(w,j,s,u,r,j,B.m),j,j,j,B.d2,j,j,j,j)}}
C.vg.prototype={}
C.anT.prototype={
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
l.push(A.c(a3,a0,1,a0,a0,!1,a0,A.l(a0,a0,i,a0,a0,a0,a0,a0,g,a0,a0,f,a0,a0,B.u,a0,a0,!0,a0,a2,a0,a0,a0,t?a0:D.aCj,a0,a0),a0,a0,a0))
if(j&&!v)l.push(new A.C(B.Dz,A.c(k,a0,a0,a0,a0,a0,a0,A.l(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
a2=A.a([new A.d8(B.dn,m,B.f,A.A(l,B.l,a0,B.e,B.P,0,a0,a0),a0)],o)
v=d.e
m=B.a.i(v)
if(m.length!==0){m=i.j(0.65)
a2.push(new A.C(B.aoe,A.c(v,a0,1,B.a2,a0,a0,a0,A.l(a0,a0,m,a0,a0,a0,a0,a0,a0,a0,a0,10,h?B.cN:B.bm,a0,a0,a0,a0,!0,a0,0.8,a0,a0,a0,a0,a0,a0),w,a0,a0),a0))}n.push(A.E(new A.C(B.fF,A.w(a2,u,a0,B.e,B.P,0,B.p),a0),1))
n.push(D.fDL)
a2=A.a([A.A(n,B.l,a0,B.e,B.i,0,a0,a0)],o)
w=d.r
if(w!=null)B.d.u(a2,A.a([new A.C(B.vk,A.q(a0,a0,B.f,a0,a0,new A.p(a0,a0,a0,a0,a0,new A.a7(B.a5,B.a9,B.w,A.a([B.L,r.j(0.75),B.L],x.O),a0,a0),B.m),a0,1,a0,a0,a0,a0,a0,a0),a0),w],o))
e=new A.C(B.lG,A.w(a2,B.l,a0,B.e,B.P,0,B.p),a0)
if(a1.z){a2=A.o(t?9:19)
e=A.q(a0,e,B.f,a0,a0,new A.p(a0,a0,A.K(r.j(0.45),B.r,1),a2,a0,a0,B.m),a0,a0,a0,B.hP,a0,a0,a0,a0)}return A.q(a0,e,B.f,a0,a0,new A.p(a0,a0,q,s,p,new A.a7(B.ax,B.aC,B.w,a1.d,a0,a0),B.m),a0,a0,a0,D.bHX,a0,a0,a0,a0)}}
C.aZl.prototype={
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
C.V0.prototype={
R(){return new C.bjS()}}
C.bjS.prototype={
gc6E(){var w=this.d
return w===$?this.d=this.a.c:w},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.aH(d,n,x.w).w,l=x.p,k=A.a([D.eLV,D.eM0],l)
for(w=0;w<8;++w){v=D.a6Y[w]
u=o.d
if(u===$){u=o.d=o.a.c
t=u}else t=u
s=v.a
r=u===s?B.IX:B.An
q=t===s
r=A.V(r,q?B.eQ:B.bX,n,n,n,17)
q=q?B.c:B.ab
r=A.a([r,B.b6,A.c(v.b,n,n,n,n,n,n,new A.H(!0,q,n,n,n,n,13.5,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.aa,new A.bu(1,B.b9,A.c(v.c,n,1,B.a2,n,n,n,B.wq,n,n,n),n)],l)
u=o.d
if((u===$?o.d=o.a.c:u)===s){s=new A.aO(24,24)
p=new A.ax(B.eQ,2,B.r,-1)
s=new A.p(n,n,new A.bE(p,p,p,p),new A.bc(s,s,s,s),n,n,B.m)}else s=n
q=o.a
k.push(A.aA(n,new A.C(B.f4,A.w(A.a([new A.C(B.mC,new A.c_(B.aJ,B.e,B.i,B.l,n,B.p,n,0,r,n),n),A.q(n,new A.dn(!0,new C.anT(v,q.d,q.e,new C.dmp(),n,n),n),B.f,n,n,s,n,n,n,n,n,n,n,n)],l),B.B,n,B.e,B.i,0,B.p),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dmq(o,v),n,n,n,n,n,n,!1,B.a4))}k.push(new A.C(D.bIk,A.bI(D.hrC,n,new C.dmr(o,d),A.bp(B.b4,n,n,n,n,B.pv,n,n,new A.ba(A.o(16),B.a1),n,n,n)),n))
return A.bn(!0,new A.cO(new A.aZ(0,1/0,0,m.a.b*0.9),A.ci(k,n,n,D.bMK,n,n,B.ah,!0),n),!0,!1,B.ag,!0,!0)}}
C.nS.prototype={
ak(){var w=this
return A.J(["id",w.a,"title",w.b,"body",w.c,"updatedAt",w.d.aa().af()],x.N,x.z)},
bjc(d,e,f){return new C.nS(this.a,e,d,f)}}
C.J1.prototype={
xG(d,e,f,g,h,i,j,k,a0,a1,a2,a3){var w=this,v=k==null?w.a:k,u=a2==null?w.b:a2,t=a0==null?w.c:a0,s=e==null?w.d:e,r=f==null?w.e:f,q=a3==null?w.f:a3,p=i==null?w.r:i,o=g==null?w.w:g,n=a1==null?w.x:a1,m=d==null?w.y:d,l=j==null?w.z:j
return new C.J1(v,u,t,s,r,q,p,o,n,m,l,h==null?w.Q:h)},
aIU(d){var w=null
return this.xG(w,w,w,w,w,d,w,w,w,w,w,w)},
cU5(d){var w=null
return this.xG(w,w,w,w,d,w,w,w,w,w,w,w)},
bja(d,e,f){var w=null
return this.xG(d,w,w,w,w,w,w,w,e,w,f,w)},
cUK(d){var w=null
return this.xG(w,w,w,w,w,w,d,w,w,w,w,w)},
cUT(d){var w=null
return this.xG(w,w,w,w,w,w,w,w,w,d,w,w)},
cU3(d){var w=null
return this.xG(w,w,w,d,w,w,w,w,w,w,w,w)},
cUV(d){var w=null
return this.xG(w,w,w,w,w,w,w,w,w,w,w,d)},
cU0(d){var w=null
return this.xG(w,w,d,w,w,w,w,w,w,w,w,w)},
cTW(d){var w=null
return this.xG(w,d,w,w,w,w,w,w,w,w,w,w)},
Hg(d){var w=null
return this.xG(w,w,w,w,w,w,w,d,w,w,w,w)},
cV3(d,e,f,g,h,i,j,k,l,m,n){return this.xG(d,e,f,g,null,h,i,j,k,l,m,n)},
ak(){var w=this
return A.J(["style",w.a,"title",w.b,"subtitle",w.c,"emblem",w.d,"foil",w.e,"titleSize",w.f,"position",w.r,"frame",w.w,"texture",w.x,"author",w.y,"ribbon",w.z,"header",w.Q],x.N,x.z)},
cRy(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="title",m="subtitle",l=new C.bVw(d),k=A.aJ(d.h(0,"emblem")),j=k==null?o:B.h.L(k),i=A.aJ(d.h(0,"titleSize"))
if(i==null)i=o
k=l.$2("style",f)
w=typeof d.h(0,n)=="string"&&B.a.i(A.cW(d.h(0,n))).length!==0?B.a.i(A.cW(d.h(0,n))):o
v=typeof d.h(0,m)=="string"?B.a.i(A.cW(d.h(0,m))):o
u=j!=null&&j>=0&&j<e?j:o
t=l.$2("foil",D.EX.geH(D.EX))
s=i==null?o:B.h.D(i,18,36)
r=l.$2("position",D.a8K)
q=l.$2("frame",D.a83)
l=l.$2("texture",D.a8_)
p=typeof d.h(0,"author")=="string"?B.a.i(A.cW(d.h(0,"author"))):o
return this.cV3(p,u,t,q,r,A.qX(d.h(0,"ribbon"))?A.DS(d.h(0,"ribbon")):o,k,v,l,w,s)}}
C.a0Q.prototype={
R(){return new C.aDS(A.a([],x.I),D.Qe)},
ge8(){return this.c}}
C.aDS.prototype={
Y(){var w,v=this
v.a4()
v.f=A.AJ(0,1)
w=$.ay()
v.z=new A.au(B.aw,w)
v.Q=new A.au(B.aw,w)
v.lr()
w=v.a
C.bI7(w.c,w.d).bC(new C.dn5(v),x.fL)},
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
v.a3()},
lr(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$lr=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.Mr(s.c,s.d),$async$lr)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.dmU(t,r))
t.aAd()
case 1:return A.h(u,v)}})
return A.i($async$lr,v)},
gawL(){var w,v=this
if(!J.ch(v.d)){w=v.r
w=w<0||w>=J.ab(v.d)}else w=!0
return w?null:J.t(v.d,v.r)},
aAd(){var w,v,u=this.gawL(),t=this.z
t===$&&A.d()
w=u==null
v=w?null:u.b
t.sb_(0,v==null?"":v)
t=this.Q
t===$&&A.d()
w=w?null:u.c
t.sb_(0,w==null?"":w)},
clE(d){this.l(new C.dmR(this,d))
this.aAd()},
Pl(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Pl=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=new C.nS(B.n.v(1000*Date.now()),"Untitled page","",new A.W(Date.now(),0,!1))
r=t.a
w=3
return A.b(C.aVs(r.c,r.d,s),$async$Pl)
case 3:w=4
return A.b(t.lr(),$async$Pl)
case 4:if(t.c==null||J.ch(t.d)){w=1
break}q=J.nN(t.d,new C.dms(s))
p=q>=0?q:J.ab(t.d)-1
t.l(new C.dmt(t,p))
t.aAd()
r=t.f
r===$&&A.d()
w=r.f.length!==0?5:6
break
case 5:w=7
return A.b(r.CO(p+1,B.cn,B.ld),$async$Pl)
case 7:case 6:case 1:return A.h(u,v)}})
return A.i($async$Pl,v)},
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
break}s=t.gawL()
s=s==null?null:s.a
if(s==null)s=B.n.v(1000*Date.now())
p=Date.now()
o=t.a
w=3
return A.b(C.aVs(o.c,o.d,new C.nS(s,r,q,new A.W(p,0,!1))),$async$Cp)
case 3:w=4
return A.b(t.lr(),$async$Cp)
case 4:if(t.c==null){w=1
break}t.l(new C.dmV(t))
case 1:return A.h(u,v)}})
return A.i($async$Cp,v)},
Q3(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Q3=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.gawL()
if(!t.a.f||r==null){w=1
break}s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dmB(r),s,null,!0,!0,x.y),$async$Q3)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.a
w=4
return A.b(C.bHR(s.c,s.d,r.a),$async$Q3)
case 4:t.l(new C.dmC(t))
w=5
return A.b(t.lr(),$async$Q3)
case 5:if(t.c!=null){s=t.f
s===$&&A.d()
s=s.f.length!==0}else s=!1
if(s){s=t.f
s===$&&A.d()
s.Wb(B.n.D(t.r+1,0,J.ab(t.d)))}case 1:return A.h(u,v)}})
return A.i($async$Q3,v)},
zW(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$zW=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$zW)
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
return A.b(C.T1(s,r.r,o,p,q),$async$zW)
case 8:if(e&&t.c!=null){s=t.c
s.toString
A.a6(s,!1).N(!0)}w=1
break
case 7:s=t.c
s.toString
r=t.a
w=9
return A.b(C.hYg(s,r.x,r.r),$async$zW)
case 9:n=e
if(n==null||t.c==null){w=1
break}m=1000*Date.now()
s=t.a
w=10
return A.b(C.Mr(s.c,s.d),$async$zW)
case 10:l=e
for(s=n.d,r=J.cK(l),k=0;k<s.length;++k){j=s[k]
q=B.a.i(j.a)
if(q.length===0)q="Page "+(k+1)
r.K(l,new C.nS(""+(m+k),q,B.a.i(j.b),new A.W(Date.now(),0,!1)))}r=t.a
w=11
return A.b(C.BX(r.c,r.d,l),$async$zW)
case 11:w=12
return A.b(t.lr(),$async$zW)
case 12:r=t.c
if(r==null){w=1
break}r.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c("The AI wrote your book: "+s.length+" pages.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$zW,v)},
a3y(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a3y=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$a3y)
case 5:case 4:if(t.c==null){w=1
break}s=t.gzU(0)
r=B.a.i(t.y.c)
if(r.length===0)r="Family Book"
q=B.d.du(D.AN,new C.dmS(t),new C.dmT())
p=A.a([],x.fD)
o=t.a.w
if(B.a.i(o).length!==0)p.push(new H.ng("Our Family",o,"",""))
for(o=J.aL(t.d);o.A();){n=o.gO(o)
p.push(new H.ng(n.b,n.c,"",""))}o=t.c
o.toString
w=6
return A.b(H.hyO(o,new H.tc(s,r,"",p,new H.vy(q.d,null,null,null,null,"","","")),null),$async$a3y)
case 6:case 1:return A.h(u,v)}})
return A.i($async$a3y,v)},
PL(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$PL=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$PL)
case 5:case 4:s=t.c
if(s==null){w=1
break}w=6
return A.b(A.bW(D.ajn,null,new C.dmx(t),s,!0,!0,!0,I.acb,!1,!1,x.N),$async$PL)
case 6:r=e
if(r==null||t.c==null){w=1
break}q=t.y.cU5(r)
t.l(new C.dmy(t,q))
s=t.a
w=7
return A.b(C.TE(s.c,s.d,q),$async$PL)
case 7:case 1:return A.h(u,v)}})
return A.i($async$PL,v)},
Zw(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Zw=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(D.ajn,null,new C.dmD(t),r,!0,!0,!0,I.acb,!1,!1,x.e),$async$Zw)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.dmE(t,s))
r=t.a
w=4
return A.b(C.TE(r.c,r.d,s),$async$Zw)
case 4:r=t.f
r===$&&A.d()
if(r.f.length!==0)r.CO(0,B.ed,B.my)
case 1:return A.h(u,v)}})
return A.i($async$Zw,v)},
bYO(d){var w=d.bS(),v=B.a.b1(B.n.v(w.gcg()),2,"0"),u=B.a.b1(B.n.v(w.gcC()),2,"0")
return""+w.gcl()+"-"+v+"-"+u},
gzU(d){var w=B.a.i(this.y.b)
if(!(w.length!==0)){w=B.a.i(this.a.r)
if(w.length===0)w="Our Family Book"}return w},
C(d){var w,v,u,t,s,r=this,q=null,p=r.c5S()
if(r.e)w=D.ai2
else if(J.ch(r.d)){w=r.y
v=r.gzU(0)
u=r.a.f
t=A.c(u?"Your book is waiting for its first page":"No pages yet",q,q,q,q,q,q,D.fOQ,q,q,q)
u=u?"Add pages and turn them like a real book: stories, memories and notes about your family.":"The tree owner has not written any pages on this device."
s=x.p
u=A.a([new A.a4(q,330,new A.C(X.apX,new C.a01(w,v,0,q),q),q),B.by,t,B.aj,A.c(u,q,q,q,q,q,q,A.l(q,q,D.l9.j(0.8),q,q,q,q,q,q,q,q,q,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s)
if(r.a.f){w=A.a([B.by],s)
if(B.a.i(r.a.x).length!==0)w.push(A.aA(q,A.q(q,D.fxV,B.f,q,q,new A.p(q,q,q,A.o(18),A.a([new A.ac(0,B.G,B.e1.j(0.45),B.J,18)],x.V),E.xO,B.m),q,q,q,q,B.PT,q,q,q),B.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,r.gcQA(),q,q,q,q,q,q,!1,B.a4))
w.push(B.T)
w.push(A.hC(D.c_u,D.hr3,r.gaRW(),q))
B.d.u(u,w)}w=A.at(A.cb(A.w(u,B.l,q,B.e,B.P,0,B.p),B.t,q,B.y,q,q,B.eA,q,q,B.ah),q,q,q)}else{w=r.r
w=w<0?"Tap the cover to open the book":"Page "+(w+1)+" of "+J.ab(r.d)
w=A.c(w,q,q,q,q,q,q,A.l(q,q,D.l9.j(0.8),q,q,q,q,q,q,q,q,12,q,q,B.O,q,q,!0,q,0.4,q,q,q,q,q,q),q,q,q)
v=r.f
v===$&&A.d()
u=r.w?B.e9:B.yS
u=A.w(A.a([new A.C(D.bJr,w,q),A.E(A.Kr(v,new C.dn3(r),J.ab(r.d)+1,q,r.gclD(),u,B.aJ),1),r.bKP()],x.p),B.l,q,B.e,B.i,0,B.p)
w=u}v=x.p
return A.c6(q,D.a0h,new A.am(B.a0,q,B.b7,B.t,A.a([D.aU1,A.bn(!0,A.w(A.a([p,A.E(w,1)],v),B.l,q,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0)],v),q),q,!1,!1,q,q)},
c5S(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.f)w=B.a.i(f.x).length!==0||J.cM(h.d)
else w=!1
f=A.a([],x.fp)
if(w)f.push(new C.Lr(B.eb,"AI",h.gbIC(),!0))
if(h.a.f)f.push(new C.Lr(B.mb,"Cover",h.gbTE(),!1))
if(h.a.f)f.push(new C.Lr(B.xF,"Header",h.gbOu(),!1))
if(J.cM(h.d)||B.a.i(h.a.w).length!==0)f.push(new C.Lr(B.vJ,"Print",h.gcve(),!1))
if(h.a.f&&J.cM(h.d)&&h.r>=0){v=h.w
u=v?B.h3:B.jn
t=v?"Save":"Edit"
f.push(new C.Lr(u,t,v?h.gcBE():new C.dmO(h),!1))}if(h.a.f)f.push(new C.Lr(B.ii,"Add page",h.gaRW(),!1))
v=C.hTx(h.y.Q)
u=h.gzU(0)
t=B.a.i(h.y.c)
if(t.length===0)t="Family Book"
s=J.ab(h.d)
r=J.ab(h.d)===1?"page":"pages"
q=x.p
p=A.a([],q)
for(o=f.length,n=x.O,m=0;m<f.length;f.length===o||(0,A.I)(f),++m){l=f[m]
if(l.d)k=D.dVR
else{k=new A.aO(10,10)
j=A.a([B.c.j(0.14),B.c.j(0.05)],n)
i=new A.ax(E.kI.j(0.5),1,B.r,-1)
j=A.q(g,A.V(l.a,D.l9,g,g,g,17),B.f,g,g,new A.p(g,g,new A.bE(i,i,i,i),new A.bc(k,k,k,k),g,new A.a7(B.a5,B.a9,B.w,j,g,g),B.m),g,32,g,g,g,g,g,32)
k=j}j=D.l9.j(0.85)
p.push(new A.bu(1,B.b9,A.aA(B.c_,A.w(A.a([k,B.bs,A.c(l.b,g,1,g,g,g,g,new A.H(!0,j,g,g,g,g,9.5,B.C,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)],q),B.l,g,B.e,B.P,0,B.p),B.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l.c,g,g,g,g,g,g,!1,B.a4),g))}return new C.anT(v,u,t+" \xb7 "+s+" "+r,new C.dmP(h),A.A(p,B.l,g,B.e,B.i,0,g,g),g)},
Bh(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Bh=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.Cp(),$async$Bh)
case 5:case 4:if(t.c==null){w=1
break}s=A.a([],x.s)
for(r=J.aL(t.d);r.A();){q=r.gO(r)
s.push(q.b+" "+q.c)}p=H.a4W(B.d.aK(s," "))
s=t.c
s.toString
w=6
return A.b(A.cf(null,null,!0,null,new C.dmu(t,p),s,null,!0,!0,x.N),$async$Bh)
case 6:o=e
if(o==null||t.c==null){w=1
break}w=o==="write"?7:9
break
case 7:w=10
return A.b(t.zW(),$async$Bh)
case 10:w=8
break
case 9:w=o==="fix"?11:13
break
case 11:w=14
return A.b(t.Fg(),$async$Bh)
case 14:w=12
break
case 13:w=o==="polish"?15:17
break
case 15:w=18
return A.b(t.GU("Swahili (Kiswahili)",!0),$async$Bh)
case 18:w=16
break
case 17:w=19
return A.b(t.cMW(o==="sw"?"Swahili (Kiswahili)":"English"),$async$Bh)
case 19:case 16:case 12:case 8:case 1:return A.h(u,v)}})
return A.i($async$Bh,v)},
a0z(d,e,f,g,h){var w=null,v=A.o(16),u=B.c.j(0.07),t=A.o(16),s=A.K(E.kI.j(0.3),B.r,1),r=x.p
return new A.C(B.cz,A.aN(!1,v,!0,A.q(w,A.A(A.a([A.q(w,A.V(e,B.c,w,w,w,21),B.f,w,w,new A.p(w,w,w,w,w,E.xO,B.a6),w,42,w,w,w,w,w,42),B.bb,A.E(A.w(A.a([A.c(f,w,w,w,w,w,w,A2.M4,w,w,w),A.c(g,w,w,w,w,w,w,B.BJ,w,w,w)],r),B.B,w,B.e,B.i,0,B.p),1)],r),B.l,w,B.e,B.i,0,w,w),B.f,w,w,new A.p(u,w,s,t,w,w,B.m),w,w,w,w,B.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dmQ(d,h),w,w,w,w,w,w,w),w)},
Fg(){return this.bYg()},
bYg(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$Fg=A.e(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6={}
a7=r.c
a7.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dmH(r),a7,null,!0,!0,x.ei),$async$Fg)
case 3:q=b0
if(q==null||r.c==null){w=1
break}g=A.B(r.d,x.B)
p=g
f=r.y
o=new A.eN("Working on it\u2026",$.ay())
a6.a=!0
a7=r.c
a7.toString
A.cf(null,null,!1,null,new C.dmI(o),a7,null,!0,!0,x.H).fJ(new C.dmJ(a6))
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
for(a1=0;a1<8;++a1){i=D.AN[a1]
J.bU(j,i.a)}w=8
return A.b(C.ajP(a0,a7,new C.dmK(o),d,l,e,j),$async$Fg)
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
l.six($.ay())
J.aVY(l,0)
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
a7=j.bjc(m.b.h(0,a4).b,a7,new A.W(Date.now(),0,!1))
j=a7}else j=J.t(p,a4)
l.push(j)}j=r.a
w=11
return A.b(C.BX(j.c,j.d,l),$async$Fg)
case 11:w=12
return A.b(r.lr(),$async$Fg)
case 12:case 10:w=m.c!=null&&m.c.a!==0?13:14
break
case 13:l=r.y
j=m.c
j.toString
a7=A.a([],x.s)
for(a1=0;a1<8;++a1)a7.push(D.AN[a1].a)
a5=l.cRy(j,12,a7)
l=r.a
w=15
return A.b(C.TE(l.c,l.d,a5),$async$Fg)
case 15:if(r.c!=null)r.l(new C.dmL(r,a5))
l=r.f
l===$&&A.d()
if(l.f.length!==0&&q.a==="cover")l.CO(0,B.ed,B.my)
a3=!0
case 14:l=r.c
if(l==null){w=1
break}l=l.M(x.q).f
j=A.c(m.a,null,null,null,null,null,null,null,null,null,null)
l.T(A.b3(a3?A.cF2("Undo",new C.dmM(r,p,f),null):null,null,null,null,null,B.t,null,j,null,B.eq,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Fg,v)},
GU(d,e){return this.cMX(d,e)},
cMW(d){return this.GU(d,!1)},
cMX(a2,a3){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$GU=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:f={}
e=A.B(r.d,x.B)
d=e
a0=new A.eN("Starting\u2026",$.ay())
f.a=!0
k=r.c
k.toString
A.cf(null,null,!1,null,new C.dmX(a0),k,null,!0,!0,x.H).fJ(new C.dmY(f))
q=null
p=null
t=4
o=A.a([],x.L)
for(k=d,j=k.length,i=0;i<k.length;k.length===j||(0,A.I)(k),++i){n=k[i]
J.bU(o,new A.y(n.b,n.c))}m=o
w=a3?7:9
break
case 7:w=10
return A.b(H.a5d(m,new C.dmZ(a0)),$async$GU)
case 10:w=8
break
case 9:w=11
return A.b(C.bJH(new C.dn_(a0),m,a2),$async$GU)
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
o.six($.ay())
J.aVY(o,0)
o=r.c
if(o==null){w=1
break}if(p==null){o=o.M(x.q).f
k=q
o.T(A.b3(null,null,null,null,null,B.t,null,A.c(k==null?y.y:k,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
w=1
break}o=A.a([],x.I)
for(g=0;g<J.ab(d);++g){k=J.t(d,g)
j=J.t(p,g)
o.push(k.bjc(J.t(p,g).b,j.a,new A.W(Date.now(),0,!1)))}k=r.a
w=12
return A.b(C.BX(k.c,k.d,o),$async$GU)
case 12:w=13
return A.b(r.lr(),$async$GU)
case 13:o=r.c
if(o==null){w=1
break}o=o.M(x.q).f
if(a3)k="I rewrote your Swahili so it reads naturally."
else k="Your book is now in "+(B.a.X(a2,"Swahili")?"Swahili":"English")+"."
k=A.c(k,null,null,null,null,null,null,null,null,null,null)
o.T(A.b3(A.cF2("Undo",new C.dn0(r,d),null),null,null,null,null,B.t,null,k,null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$GU,v)},
bKP(){var w,v=this,u=null,t=v.r+1,s=t>0,r=s?new C.dmv(v):u
r=A.aI(u,u,u,u,A.V(D.bVX,s?D.l9:B.aS,u,u,u,30),u,u,u,r,u,u,u,u,"Previous page",u)
if(v.a.f&&J.cM(v.d)&&!v.w&&v.r>=0)s=A.hC(A.V(B.xr,B.HD,u,u,u,16),A.c("Delete page",u,u,u,u,u,u,A.l(u,u,B.HD,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),v.gbTe(),u)
else{s=v.w?"Writing\u2026 swiping is off while you edit":"Swipe to turn the page"
s=A.c(s,u,u,u,u,u,u,A.l(u,u,D.l9.j(0.65),u,u,u,u,u,u,u,u,11.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)}s=A.E(A.at(s,u,u,u),1)
w=t<J.ab(v.d)?new C.dmw(v):u
return A.bn(!0,new A.C(D.bJe,A.A(A.a([r,s,A.aI(u,u,u,u,A.V(B.eO,t<J.ab(v.d)?D.l9:B.aS,u,u,u,30),u,u,u,w,u,u,u,u,"Next page",u)],x.p),B.l,u,B.e,B.i,0,u,u),u),!0,!1,B.ag,!0,!1)}}
C.a0U.prototype={
R(){return new C.bkg(new A.au(B.aw,$.ay()))}}
C.bkg.prototype={
ga4I(){var w,v=this.e
if(v===$){w=this.a
if(w.c)v="page"
else v=w.d?"book":"cover"
v=this.e=v}return v},
t(){var w=this.d
w.W$=$.ay()
w.V$=0
this.a3()},
gbWQ(){switch(this.ga4I()){case"cover":var w=D.dhr
break
case"book":w=D.dca
break
default:w=D.dM8
break}return w},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.o(26),n=E.kI.j(0.5),m=x.p,l=A.A(A.a([D.dVS,B.ar,D.bP_,A.aI(p,p,p,p,B.lL,p,p,p,new C.doS(d),p,p,p,p,p,p)],m),B.l,p,B.e,B.i,0,p,p),k=A.a([],m),j=q.a
if(j.c)k.push(A.iB(p,p,p,p,A.c("This page ("+j.e+")",p,p,p,p,p,p,p,p,p,p),p,new C.doT(q),q.ga4I()==="page",p,p,p,p))
if(q.a.d)k.push(A.iB(p,p,p,p,D.hlp,p,new C.doU(q),q.ga4I()==="book",p,p,p,p))
k.push(A.iB(p,p,p,p,D.h7S,p,new C.doV(q),q.ga4I()==="cover",p,p,p,p))
k=A.bV(B.bF,k,B.bp,p,6,8)
j=B.c.j(0.07)
j=A.aP(p,B.M,!1,p,!0,B.t,p,A.aQ(),q.d,p,p,p,p,p,2,A.bB(p,new A.b6(4,A.o(16),B.a1),p,p,p,p,p,p,!0,p,p,p,p,p,p,j,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,B.jQ,"Say it in your own words\u2026",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,6,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ad,p,p,p,p,p,p,p,p,p,p,p,B.dr,!0,B.a8,p,B.an,p,p,p,p)
w=A.a([],m)
for(v=q.gbWQ(),u=v.length,t=0;t<u;++t){s=v[t]
r=A.c(s,p,p,p,p,p,p,Af.M1,p,p,p)
w.push(A.lN(p,B.c.j(0.08),p,r,B.hJ,new C.doW(q,s),p,p,p,p))}return A.eG(p,E.CU,A.cb(A.w(A.a([l,B.T,D.hoR,B.aj,k,B.ae,j,B.N,A.bV(B.bF,w,B.bp,p,6,6),B.az,A.dg(D.c_r,p,D.hpE,new C.doX(q,d),A.bp(B.b4,p,p,p,p,B.pv,p,p,new A.ba(A.o(16),B.a1),p,p,p)),B.at,D.hjx],m),B.B,p,B.e,B.P,0,B.p),B.t,p,B.y,p,p,B.f7,p,p,B.ah),p,p,p,B.PR,p,B.db,p,new A.ba(o,new A.ax(n,1.4,B.r,-1)),p)}}
C.a0S.prototype={
R(){return new C.aDV(A.a([],x.gA))},
ge8(){return this.c}}
C.ahy.prototype={}
C.aDV.prototype={
Y(){this.a4()
this.lr()},
lr(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$lr=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
w=3
return A.b(C.T4(p.c,p.d),$async$lr)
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
return A.b(C.bI7(r.c,q),$async$lr)
case 6:j=e
i=J
w=7
return A.b(C.Mr(t.a.c,q),$async$lr)
case 7:m.push(new l.ahy(k,j,i.ab(e)))
w=4
break
case 5:if(t.c==null){w=1
break}t.l(new C.dnk(t,n))
case 1:return A.h(u,v)}})
return A.i($async$lr,v)},
bem(d){var w=B.a.i(d.b.b)
if(!(w.length!==0)){w=B.a.i(this.a.f)
if(w.length===0)w="Our Family Book"}return w},
Sp(d,e){return this.cni(0,e)},
cni(d,e){var w=0,v=A.j(x.H),u=this,t,s
var $async$Sp=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.a6(s,!1).c8(A.e5(new C.dnj(u,e),!0,null,x.y)),$async$Sp)
case 2:t=g
w=3
return A.b(u.lr(),$async$Sp)
case 3:if(t===!0&&u.c!=null)u.c.M(x.q).f.T(D.aY6)
return A.h(null,v)}})
return A.i($async$Sp,v)},
GW(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$GW=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.d.length>=6){t.c.M(x.q).f.T(D.aY1)
w=1
break}s=t.a
r=s.w
w=B.a.i(r).length===0?3:4
break
case 3:w=5
return A.b(C.aj8(s.c,s.d),$async$GW)
case 5:q=e
w=6
return A.b(t.lr(),$async$GW)
case 6:w=q!=null&&t.c!=null?7:8
break
case 7:w=9
return A.b(t.Sp(0,B.d.fb(t.d,new C.dno(q))),$async$GW)
case 9:case 8:w=1
break
case 4:p=t.c
p.toString
o=s.c
n=s.d
w=10
return A.b(C.T1(p,s.f,r,n,o),$async$GW)
case 10:m=e
w=11
return A.b(t.lr(),$async$GW)
case 11:if(m&&t.c!=null)t.c.M(x.q).f.T(D.aY6)
case 1:return A.h(u,v)}})
return A.i($async$GW,v)},
RO(d,e){return this.czi(0,e)},
czi(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$RO=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dnn(t,e),s,null,!0,!0,x.y),$async$RO)
case 3:if(g!==!0){w=1
break}s=t.a
w=4
return A.b(C.a5p(s.c,s.d,e.a),$async$RO)
case 4:w=5
return A.b(t.lr(),$async$RO)
case 5:case 1:return A.h(u,v)}})
return A.i($async$RO,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.e&&o.d.length<6,l=x.p,k=A.a([],l)
for(w=o.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)k.push(o.bKS(w[u]))
if(m){t=6-o.d.length
w=A.o(18)
v=B.c.j(0.05)
s=A.K(E.kI.j(0.6),B.r,1.6)
r=t===1?"space":"spaces"
k.push(A.aA(n,new A.fD(0.7142857142857143,A.q(n,A.w(A.a([D.dVT,B.ae,D.eKT,B.at,A.c(""+t+" "+r+" left",n,n,n,n,n,n,A.l(n,n,D.l9.j(0.65),n,n,n,n,n,n,n,n,11.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],l),B.l,n,B.ba,B.i,0,B.p),B.f,n,n,new A.p(v,n,s,w,n,n,B.m),n,n,n,n,n,n,n,n),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,o.gcQw(),n,n,n,n,n,n,!1,B.a4))}w=A.o(22)
v=A.K(E.kI.j(0.85),B.r,1.6)
s=A.aA(n,A.q(n,D.c7N,B.f,n,n,new A.p(B.v.j(0.3),n,A.K(E.kI.j(0.6),B.r,1),n,n,n,B.a6),n,32,n,n,n,n,n,32),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dnp(d),n,n,n,n,n,n,!1,B.a4)
r=A.o(14)
q=B.v.j(0.3)
p=A.K(E.kI.j(0.5),B.r,1)
w=A.q(n,A.A(A.a([s,B.bb,D.bPn,A.q(n,A.c(""+o.d.length+" of 6",n,n,n,n,n,n,D.fNO,n,n,n),B.f,n,n,new A.p(q,n,p,r,n,n,B.m),n,n,n,n,B.hq,n,n,n)],l),B.l,n,B.e,B.i,0,n,n),B.f,n,n,new A.p(n,n,v,w,n,D.cdS,B.m),n,n,n,Aa.PE,D.bH7,n,n,n)
if(o.e)k=D.ai2
else k=k.length===0?D.bhf:A.cg(new C.dnq(k))
return A.c6(n,D.a0h,new A.am(B.a0,n,B.b7,B.t,A.a([D.aU1,A.bn(!0,A.w(A.a([w,A.E(k,1)],l),B.l,n,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0)],l),n),n,!1,!1,n,n)},
bKS(d){var w,v,u=this,t=null,s=u.bem(d),r=d.c,q=x.p,p=A.a([A.bS(0,new A.d8(B.dE,B.z,B.f,new A.a4(300,420,new C.a01(d.b,s,r,t),t),t),0,0,0)],q)
if(u.a.e)p.push(A.ao(t,A.aA(t,A.q(t,D.c71,B.f,t,t,new A.p(B.v.j(0.55),t,A.K(B.aS,B.r,1),t,t,t,B.a6),t,28,t,t,t,t,t,28),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dnh(u,d),t,t,t,t,t,t,!1,B.a4),t,t,t,6,6,t))
w=A.c(s,t,1,B.a2,t,t,t,D.fNq,t,t,t)
v=r===1?"page":"pages"
return A.aA(t,A.w(A.a([new A.fD(0.7142857142857143,new A.am(B.a0,t,B.ac,B.t,p,t),t),B.N,w,A.c(""+r+" "+v,t,t,t,t,t,t,A.l(t,t,D.l9.j(0.6),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],q),B.l,t,B.e,B.i,0,B.p),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dni(u,d),t,t,t,t,t,t,!1,B.a4)}}
C.Lr.prototype={}
C.a01.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.d.du(D.AN,new C.cUx(m),new C.cUy()),j=m.c,i=D.EX.h(0,j.e),h=A.b1(i==null?4293444714:i)
i=j.r
if(i==="top")w=B.e
else w=i==="bottom"?B.mO:B.ba
v=new C.cUz(h)
i=A.a([new A.ac(0,B.G,B.v.j(0.6),D.eHB,28)],x.V)
u=x.p
t=A.a([A.bS(0,A.b5(l,l,l,new C.bhq(j.x,h,l),B.aA),0,0,0),A.ao(0,A.q(l,l,B.f,l,l,new A.p(l,l,l,l,l,new A.a7(B.a5,B.a9,B.w,A.a([B.v.j(0.45),B.L],x.O),l,l),B.m),l,l,l,l,l,l,l,l),l,l,0,l,0,26)],u)
for(s=0;s<6;++s){r=new A.aO(3,3)
t.push(new A.cS(8,40+s*46,l,l,l,l,A.q(l,l,B.f,l,l,new A.p(h.j(0.7),l,l,new A.bc(r,r,r,r),l,l,B.m),l,22,l,l,l,l,l,6),l))}r=j.w
if(r==="double")B.d.u(t,A.a([v.$4(D.apY,8,0.85,2.2),v.$4(D.bM9,5,0.45,1)],u))
else if(r==="single")t.push(v.$4(D.apY,8,0.85,2.4))
else if(r==="corners")t.push(A.bS(0,new A.C(D.bM5,A.b5(l,l,l,new C.bhh(h,l),B.aA),l),0,0,0))
r=A.V(D.aF8[B.n.D(j.d,0,11)],h.j(0.95),l,l,l,44)
q=A.c(m.d,l,4,B.a2,l,l,l,A.l(l,l,h,l,l,l,l,l,l,l,l,j.f,l,l,B.u,l,1.2,!0,l,0.5,l,l,l,D.aCj,l,l),B.K,l,l)
p=A.q(l,l,B.f,h.j(0.7),l,l,l,2,l,l,l,l,l,90)
o=B.a.i(j.c)
if(!(o.length!==0)){o=m.e
if(o===0)o="A family story"
else{n=o===1?"page":"pages"
n=""+o+" "+n+" of our story"
o=n}}o=A.a([r,B.az,q,B.ae,p,B.ae,A.c(o,l,l,l,l,l,l,A.l(l,l,h.j(0.85),l,l,l,l,l,l,l,l,14,B.cN,l,l,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)],u)
r=B.a.i(j.y)
if(r.length!==0)B.d.u(o,A.a([B.aN,A.c(r,l,2,B.a2,l,l,l,A.l(l,l,h.j(0.9),l,l,l,l,l,l,l,l,13,l,l,B.C,l,l,!0,l,1.2,l,l,l,l,l,l),B.K,l,l)],u))
t.push(A.bS(0,new A.C(D.bMC,A.w(o,B.l,l,w,B.i,0,B.p),l),0,0,0))
if(j.z)t.push(A.ao(l,A.b5(l,l,l,new C.aLa(l),D.fCR),l,l,l,46,0,l))
return A.q(l,A.bv(D.agA,new A.am(B.a0,l,B.ac,B.t,t,l),B.ap),B.f,l,l,new A.p(l,l,l,D.agA,i,new A.a7(B.ax,B.aC,B.w,k.c,l,l),B.m),l,l,l,l,l,l,l,l)}}
C.bhq.prototype={
a5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=new A.e8()
g.cW(11)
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
case"stars":for(v=e.a,u=e.b,q=this.c,p=0;p<70;++p){o=g.ai()
n=g.ai()
m=g.ai()
$.U()
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=q.j(0.25+g.ai()*0.5).gp(0)
d.P(new A.m(o*v,n*u),0.6+m*1.6,l)}break
case"rays":v=e.a*0.55
u=e.b
q=u*0.1
for(o=this.c,n=x.v,p=0;p<14;++p){k=0.47123889803846897+p*0.1691626813471427
m=$.U()
l=A.a([],n)
j=new A.aK(m.r,B.ak,null,null,l)
l.push(new A.b_(v,q))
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
for(v=e.a,u=e.b,p=0;p<260;++p)d.P(new A.m(g.ai()*v,g.ai()*u),0.8+g.ai()*1.8,w)
$.U()
h=A.M()
h.r=B.c.j(0.035).gp(0)
for(p=0;p<120;++p)d.P(new A.m(g.ai()*v,g.ai()*u),0.6+g.ai()*1.2,h)}},
aE(d){return d.b!==this.b||!d.c.B(0,this.c)}}
C.bhh.prototype={
a5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.U(),j=A.M(),i=this.b
j.r=i.j(0.9).gp(0)
j.b=B.af
j.c=2.4
j.d=B.bI
for(w=e.a,v=e.b,v=[D.fpl,new A.b0([w,0,-1,1]),new A.b0([0,v,1,-1]),new A.b0([w,v,-1,-1])],w=v.length,u=x.v,k=k.r,t=0;t<w;++t){s=v[t].a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
s=A.a([],u)
n=new A.aK(k,B.ak,null,null,s)
s.push(new A.b_(r+p*34,q))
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
C.a0n.prototype={
R(){return new C.bho()}}
C.bho.prototype={
goU(){var w=this.d
return w===$?this.d=this.a.c:w},
gzU(d){var w,v=this.e
if(v===$){w=this.a.c
v=this.e=new A.au(new A.bd(w.b,B.bc,B.aP),$.ay())}return v},
gaFZ(){var w,v=this.f
if(v===$){w=this.a.c
v=this.f=new A.au(new A.bd(w.c,B.bc,B.aP),$.ay())}return v},
gavk(){var w,v=this.r
if(v===$){w=this.a.c
v=this.r=new A.au(new A.bd(w.y,B.bc,B.aP),$.ay())}return v},
t(){var w=this,v=w.gzU(0),u=v.W$=$.ay()
v.V$=0
v=w.gaFZ()
v.W$=u
v.V$=0
v=w.gavk()
v.W$=u
v.V$=0
w.a3()},
avX(d,e,f,g){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=d.length,v=0;v<w;++v){u=d[v]
t=g.h(0,u)
r.push(A.iB(s,s,s,s,A.c(t==null?u:t,s,s,s,s,s,s,s,s,s,s),s,new C.ddA(this,f,u),e===u,s,s,s,s))}return A.bV(B.bF,r,B.bp,s,6,8)},
aBJ(d){var w=null,v=B.c.j(0.07)
return A.bB(w,new A.b6(4,A.o(14),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,v,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.mj,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
C(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.goU(),a0=f.gzU(0),a1=a0.a.a,a2=f.gaFZ(),a3=a2.a.a,a4=f.gavk(),a5=d.bja(a4.a.a,a3,a1)
a1=x.w
a3=A.aH(a6,e,a1).w
a1=A.aH(a6,e,a1).w
d=B.a.i(a5.b)
if(d.length===0)d=f.a.d
d=A.at(new A.a4(190,260,new A.d8(B.dE,B.z,B.f,new A.a4(270,370,new C.a01(a5,d,f.a.e,e),e),e),e),e,e,e)
a0=A.aP(e,B.M,!1,e,!0,B.t,e,A.aQ(),a0,e,e,e,e,e,2,f.aBJ("Title on the cover"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.ddZ(f),e,e,e,!1,e,e,!1,e,!0,e,B.ad,e,e,e,e,e,e,e,e,e,e,e,B.dr,!0,B.a8,e,B.an,e,e,e,e)
a2=A.aP(e,B.M,!1,e,!0,B.t,e,A.aQ(),a2,e,e,e,e,e,2,f.aBJ("Small line under it (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.de_(f),e,e,e,!1,e,e,!1,e,!0,e,B.ad,e,e,e,e,e,e,e,e,e,e,e,B.dr,!0,B.a8,e,B.an,e,e,e,e)
w=x.p
v=A.a([],w)
for(u=0;u<8;++u){t=D.AN[u]
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
q=t.a
p=s.a===q?B.c:B.aS
q=r.a===q
o=new A.ax(p,q?3:1,B.r,-1)
p=A.q(e,e,B.f,e,e,new A.p(e,e,new A.bE(o,o,o,o),e,e,new A.a7(B.ax,B.aC,B.w,t.c,e,e),B.a6),e,46,e,e,e,e,e,46)
q=q?B.c:B.aE
v.push(A.aA(e,A.w(A.a([p,B.cR,A.c(t.b,e,e,e,e,e,e,new A.H(!0,q,e,e,e,e,10.5,B.O,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.l,e,B.e,B.P,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.de0(f,t),e,e,e,e,e,e,!1,B.a4))}v=A.bV(B.bF,v,B.bp,e,10,10)
q=A.a([],w)
for(n=0;n<12;++n){s=f.d
p=(s===$?f.d=f.a.c:s).d===n?B.b4.j(0.35):B.c.j(0.07)
m=new A.aO(14,14)
s=f.d
o=new A.ax((s===$?f.d=f.a.c:s).d===n?B.eQ:B.L,2,B.r,-1)
q.push(A.aA(e,A.q(e,A.V(D.aF8[n],B.c,e,e,e,24),B.f,e,e,new A.p(p,e,new A.bE(o,o,o,o),new A.bc(m,m,m,m),e,e,B.m),e,46,e,e,e,e,e,46),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.de1(f,n),e,e,e,e,e,e,!1,B.a4))}q=A.bV(B.bF,q,B.bp,e,8,8)
a4=A.aP(e,B.M,!1,e,!0,B.t,e,A.aQ(),a4,e,e,e,e,e,2,f.aBJ("Author or family name line (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.de2(f),e,e,e,!1,e,e,!1,e,!0,e,B.ad,e,e,e,e,e,e,e,e,e,e,e,B.dr,!0,B.a8,e,B.an,e,e,e,e)
p=A.c("LETTERING COLOUR",e,e,e,e,e,e,N.wt,e,e,e)
m=A.a([],w)
for(l=D.EX.gdV(D.EX),l=l.gad(l);l.A();){k=l.gO(l)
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
m.push(A.aA(e,A.w(A.a([j,B.bs,A.c(i,e,e,e,e,e,e,new A.H(!0,h,e,e,e,e,10,B.O,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.l,e,B.e,B.P,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.de3(f,k),e,e,e,e,e,e,!1,B.a4))}m=A.bV(B.bF,m,B.bp,e,8,10)
l=A.c("TITLE SIZE",e,e,e,e,e,e,N.wt,e,e,e)
k=f.goU()
return new A.C(new A.R(0,0,0,a3.f.d),A.bn(!0,new A.cO(new A.aZ(0,1/0,0,a1.a.b*0.92),A.ci(A.a([D.hiY,B.ae,d,B.aN,a0,B.T,a2,B.az,D.hpp,B.N,v,B.az,D.hj6,B.N,q,B.az,a4,B.az,p,B.N,m,B.az,l,A.kU(e,9,e,""+B.h.S(f.goU().f),36,18,e,new C.de4(f),k.f),A.c("WHERE THE WORDS SIT",e,e,e,e,e,e,N.wt,e,e,e),B.aj,f.avX(D.a8K,f.goU().r,new C.de5(f),D.dPy),B.ae,A.c("BORDER",e,e,e,e,e,e,N.wt,e,e,e),B.aj,f.avX(D.a83,f.goU().w,new C.de6(f),D.dPE),B.ae,A.c("COVER MATERIAL",e,e,e,e,e,e,N.wt,e,e,e),B.aj,f.avX(D.a8_,f.goU().x,new C.de8(f),D.dRk),B.aj,A.jj(e,B.b4,e,B.ag,e,new C.de9(f),e,e,e,D.hd5,f.goU().z),B.by,A.bI(D.hhD,e,new C.dea(f,a6),A.bp(B.b4,e,e,e,e,B.pv,e,e,new A.ba(A.o(16),B.a1),e,e,e))],w),e,e,S.app,e,e,B.ah,!0),e),!0,!1,B.ag,!0,!0),e)}}
C.aLa.prototype={
a5(d,e){var w,v,u,t=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
t.E(new A.b_(0,0))
w=e.a
t.E(new A.aq(w,0))
v=e.b
t.E(new A.aq(w,v))
t.E(new A.aq(w/2,v-12))
t.E(new A.aq(0,v))
t.E(new A.bA())
u=A.M()
u.san(D.cez.aB(0,new A.a5(0,0,0+w,0+v)))
d.ae(t,u)},
aE(d){return!1}}
C.bmQ.prototype={
a5(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a5.a,a1=a5.b,a2=0+a0,a3=0+a1
$.U()
w=A.M()
w.san(D.cdz.aB(0,new A.a5(0,0,a2,a3)))
a4.aF(new A.a5(0,0,a2,a3),w)
v=B.h.cB(a1/112)
u=new A.e8()
u.cW(4)
for(w=x.O,t=a4.c,s=0;s<v;){++s
r=s*112
for(q=r-14,p=q+2,o=-r,n=6;n<a0;){m=14+u.ai()*20
l=56+u.ai()*40
k=D.dhq[u.aw(9)]
j=u.aw(14)
J.bs(t.save())
if(j===0){j=n+m
t.translate(j,r)
t.rotate(-10.313240312354818,0,0)
t.translate(-j,o)}j=r-l
i=new A.a5(n,j,n+m,j+l)
h=A.bx(i,B.hI)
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
e.r=E.kI.j(0.55).gp(0)
a4.aF(new A.a5(g,j,h,j+2),e)
e=new A.ar(B.V,B.S,B.X,B.Y,B.W)
e.r=E.kI.j(0.4).gp(0)
a4.aF(new A.a5(g,q,h,p),e)
t.restore()
j=u.aw(9)===0?18:0
n+=m+1+j}q=r+10
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.san(D.ccR.aB(0,new A.a5(0,r,a2,q)))
a4.aF(new A.a5(0,r,a2,q),p)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.v.j(0.5).gp(0)
p.y=B.lf
a4.aF(new A.a5(0,q,a2,q+14),p)}t=A.M()
t.r=D.bl5.j(0.72).gp(0)
a4.aF(new A.a5(0,0,a2,a3),t)
t=a0*0.5
a1*=0.36
a0*=0.95
a3=A.M()
a3.san(new A.bX(B.z,0.5,B.w,d,0,A.a([D.btG.j(0.22),B.L],w),d,d).aB(0,A.c0(new A.m(t,a1),a0)))
a4.P(new A.m(t,a1),a0,a3)},
aE(d){return!1}}
C.bfy.prototype={
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.c,m=B.a.i(n.c),l=A.ag("[ \t]{2,}",!0,!1,!1,!1),k=A.aD(m,l," ")
m=x.p
l=A.a([],m)
for(w=3;w>=1;--w){v=-w
l.push(new A.cS(14,w*2,v*2.2,v*2,o,o,new A.bP(new A.p(A.ap(D.l9,D.bz0,w/4),o,new A.bE(B.a1,new A.ax(B.v.j(0.12),1,B.r,-1),B.a1,B.a1),B.Nh,o,o,B.m),B.bn,o,o),o))}v=x.V
u=A.a([new A.ac(0,B.G,B.v.j(0.35),B.aPx,8)],v)
t=A.a([],m)
for(w=0;w<5;++w){s=new A.aO(2,2)
t.push(A.q(o,o,B.f,o,o,new A.p(E.kI.j(0.6),o,o,new A.bc(s,s,s,s),o,o,B.m),o,14,o,o,o,o,o,3))}u=A.q(o,A.w(t,B.l,o,B.rL,B.i,0,B.p),B.f,o,o,new A.p(o,o,o,D.b9f,u,D.cex,B.m),o,o,o,o,o,o,o,14)
v=A.a([new A.ac(0,B.G,B.v.j(0.4),B.dw,18)],v)
t=A.ao(o,A.b5(o,o,o,new C.aLa(o),D.fCM),o,o,o,26,-2,o)
s=A.a([],m)
r=p.z
q=B.a.i(r)
if(q.length!==0)s.push(new C.aZl(p.y,r,L.jj,o))
r=n.d
q=p.x
if(p.f)n=A.w(A.a([A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),p.r,o,o,o,o,o,2,A.bB(o,B.f_,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.l(o,o,L.jj.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Page title",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,D.h1H,!0,B.a8,o,B.an,o,o,o,o),A.c(q.$1(r),o,o,o,o,o,o,A.l(o,o,L.jj.j(0.45),o,o,o,o,o,o,o,o,11,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.T,A.E(A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),p.w,o,o,o,o,o,2,A.bB(o,B.f_,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.l(o,o,L.jj.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Write your family story here\u2026",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!0,o,B.am,o,o,o,o,o,o,o,o,o,o,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,D.fSW,!0,B.a8,B.BF,B.an,o,o,o,o),1)],m),B.al,o,B.e,B.i,0,B.p)
else{n=A.a([A.c(n.b,o,o,o,o,o,o,D.h1z,o,o,o),B.at,A.c(q.$1(r),o,o,o,o,o,o,A.l(o,o,L.jj.j(0.5),o,o,o,o,o,o,o,o,11,B.cN,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.N,A.A(A.a([A.E(A.q(o,o,B.f,D.Hn.j(0.35),o,o,o,1,o,o,o,o,o,o),1),new A.C(B.fF,A.c("\u2766",o,o,o,o,o,o,A.l(o,o,D.Hn.j(0.7),o,o,o,o,o,o,o,o,16,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),A.E(A.q(o,o,B.f,D.Hn.j(0.35),o,o,o,1,o,o,o,o,o,o),1)],m),B.l,o,B.e,B.i,0,o,o),B.az],m)
if(k.length===0)n.push(A.c("This page is blank. Tap the pencil to write.",o,o,o,o,o,o,A.l(o,o,L.jj.j(0.4),o,o,o,o,o,o,o,o,16,o,o,o,o,1.7,!0,o,o,o,o,o,o,o,o),o,o,o))
else n.push(A.GO(A.cX(A.a([A.cX(o,o,o,o,o,o,o,o,o,D.fWf,B.a.av(k,0,1)),A.cX(o,o,o,o,o,o,o,o,o,o,B.a.aW(k,1))],x.R),o,o,o,o,o,o,o,o,o,o),o,o,A.l(o,o,L.jj.j(0.93),o,o,o,o,o,o,o,o,16.5,o,o,o,o,1.72,!0,o,o,o,o,o,o,o,o),o))
n=A.cb(A.w(n,B.B,o,B.e,B.i,0,B.p),B.t,o,B.y,o,o,o,o,o,B.ah)}s.push(A.E(n,1))
s.push(new A.C(B.hp,A.c("\u2014 "+p.d+" \u2014",o,o,o,o,o,o,A.l(o,o,L.jj.j(0.5),o,o,o,o,o,o,o,o,12,o,o,o,o,o,!0,o,1,o,o,o,o,o,o),B.K,o,o),o))
l.push(A.A(A.a([u,A.E(A.q(o,A.bv(B.Nh,new A.am(B.a0,o,B.ac,B.t,A.a([t,new A.C(D.bLD,A.w(s,B.al,o,B.e,B.i,0,B.p),o),A.ao(0,new A.bP(new A.p(o,o,o,o,o,new A.a7(B.a5,B.a9,B.w,A.a([B.v.j(0.16),B.L],x.O),o,o),B.m),B.bn,o,o),o,o,0,o,0,22)],m),o),B.ap),B.f,o,o,new A.p(o,o,o,B.Nh,v,D.cf3,B.m),o,o,o,o,o,o,o,o),1)],m),B.al,o,B.e,B.i,0,o,o))
return new A.am(B.a0,o,B.ac,B.t,l,o)}}
C.anU.prototype={
R(){return new C.anV(new A.eN(0,$.ay()),new C.bXk(),new C.aoc(),D.i3O,null,null)},
gd6(){return this.d}}
C.a3d.prototype={
a9(){return"_Step."+this.b}}
C.anV.prototype={
gDz(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bI3(w.c,6,w.e,!1)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.NN(v.a.c)
v.e!==$&&A.bF()
v.e=w
u=w}return u},
gVs(){var w=this.ghp(0)
return w.gAe()==null?"Babu":B.a.i(w.gAe().b)},
Y(){var w,v=this
v.a4()
w=v.ghp(0).gAe()
w=w==null?null:w.c
v.r.b=w===D.p5
w=v.qr(new C.bVG(v))
w.h_(0)
v.x!==$&&A.aW()
v.x=w
v.a4E("Come closer, my children. I am "+v.gVs()+", elder of the "+v.a.c.b+" family. Tonight, by this fire, we remember who we are.")},
t(){var w=this,v=w.x
v===$&&A.d()
v.t()
v=w.y
if(v!=null)v.a2(0)
v=w.z
if(v!=null)v.a2(0)
w.w.t()
v=w.f
v.W$=$.ay()
v.V$=0
w.bA6()},
a4E(d){var w=this,v=w.y
if(v!=null)v.a2(0)
w.db=d
w.dx=0
w.r.c=!0
w.y=A.d3(E.a20,new C.bVA(w))},
bws(){var w,v=this
if(v.dx>=v.db.length)return
w=v.y
if(w!=null)w.a2(0)
v.l(new C.bVJ(v))},
aga(d){var w=this.r
w.a=d
w.e=this.f.a
w.w=this.cy},
bwk(){return this.bdU()},
bdU(){var w=this,v=w.gDz()[w.as],u=v.e
u=u.length!==0?u:v.d
w.l(new C.bVB(w))
w.a4E(u)
v=w.z
if(v!=null)v.a2(0)
w.z=A.cE(B.o4,new C.bVC(w))},
cRF(){var w=this
w.l(new C.bVF(w))
w.a4E(w.gDz()[w.as].a)},
Mv(d){var w,v,u,t,s,r,q,p=this
if(p.Q!==D.afG)return
w=p.gDz()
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
t.r=s.a+1.5}q=new A.e8()
q.cW(v*7+d)
p.l(new C.bVE(p,d,u,q))
p.a4E(u?D.dz6[q.aw(4)]+" "+w[p.as].d:D.dvh[q.aw(3)]+" "+w[p.as].d)},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.as
q=t.gDz()
p=q.length
w=r+1>=p?3:4
break
case 3:s=C.bKn(t.at,t.ay,p)
t.l(new C.bVH(t,s))
t.a4E(t.at>=q.length-1?"You carry the family now. Never let the fire go out.":"You listened well tonight. Come again, and the fire will burn higher.")
w=5
return A.b(C.Cf(t.a.d,s),$async$kT)
case 5:t.cx=f
r=t.a
w=6
return A.b(C.Cg(r.d,r.c.a,"fire",t.at*10),$async$kT)
case 6:t.dy=f
if(t.c!=null)t.l(new C.bVI())
w=1
break
case 4:++t.as
t.bdU()
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(d){var w=this,v=null,u=w.f,t=x.p
return A.c6(v,D.a_i,new A.am(B.a0,v,B.ac,B.t,A.a([A.bS(0,new A.dW(A.b5(v,v,v,new C.aZq(u,w.r,w.w,u),B.aA),v),0,0,0),A.bn(!0,A.w(A.a([w.cgZ(0),B.aX,w.bW0()],t),B.l,v,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0)],t),v),v,!1,!1,v,v)},
cgZ(d){var w,v,u,t=this,s=null,r=A.aI(s,s,s,s,B.RN,s,s,s,new C.bVD(t),s,s,s,s,s,s),q=x.p,p=A.a([],q)
for(w=0;w<t.gDz().length;++w){v=t.as
if(w<v||t.Q===D.b5w)v=B.d0
else v=w===v?B.c:B.aS
u=new A.aO(4,4)
p.push(A.q(s,s,B.f,s,s,new A.p(v,s,s,new A.bc(u,u,u,u),s,s,B.m),s,7,s,D.bGS,s,s,s,22))}p=A.E(A.w(A.a([D.h9N,A.A(p,B.l,s,B.e,B.i,0,s,s)],q),B.B,s,B.e,B.i,0,B.p),1)
v=A.o(14)
u=A.K(B.fQ,B.r,1)
return new A.C(D.bMO,A.A(A.a([r,p,A.q(s,A.c("\ud83d\udd25 "+B.h.S(t.cy*100)+"%",s,s,s,s,s,s,B.j_,s,s,s),B.f,s,s,new A.p(B.bd,s,u,v,s,s,B.m),s,s,s,s,B.hq,s,s,s)],q),B.l,s,B.e,B.i,0,s,s),s)},
bW0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.ghp(0).gAe()
if(h==null)w=1
else w=h.c===D.p5?0:1
v=j.dx
u=j.db
t=D.r6.j(0.96)
s=A.o(22)
r=A.K(B.d0,B.r,3)
q=A.b5(i,i,i,new C.bsv(w,i),B.aA)
p=A.c(j.Q===D.afG?j.gVs()+" asks":"Elder "+j.gVs(),i,i,i,i,i,i,D.aZp,i,i,i)
o=j.db
o=B.a.av(o,0,Math.min(j.dx,o.length))
n=x.p
o=A.aA(B.c_,A.A(A.a([new A.a4(62,62,q,i),B.ar,A.E(A.w(A.a([p,B.bs,A.c(o+(v<u.length?"\u258d":""),i,i,i,i,i,i,D.aZD,i,i,i)],n),B.B,i,B.e,B.i,0,B.p),1)],n),B.B,i,B.e,B.i,0,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,j.gbwr(),i,i,i,i,i,i,!1,B.a4)
switch(j.Q.a){case 0:v=A.at(j.aca("Sit down by the fire",j.gbwj()),i,i,i)
break
case 1:v=A.at(j.aca("Ask me, Elder",j.gcRE()),i,i,i)
break
case 2:v=A.a([],n)
for(m=0;u=j.gDz()[j.as].b,m<u.length;++m){q=new A.aO(14,14)
l=new A.ax(D.lZ,2.5,B.r,-1)
v.push(A.aA(i,A.q(i,A.c(u[m],i,i,i,i,i,i,D.aZz,B.K,i,i),B.f,i,D.ahg,new A.p(D.amT,i,new A.bE(l,l,l,l),new A.bc(q,q,q,q),i,i,B.m),i,i,i,i,B.xg,i,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new C.bVx(j,m),i,i,i,i,i,i,!1,B.a4))}v=A.bV(B.bF,v,B.bp,i,8,8)
break
case 3:v=j.fr
u=v?B.kp:Ao.at3
u=A.V(u,v?B.eu:D.lZ,i,i,i,i)
q=v?"The fire grows!":"Listen and learn."
q=A.E(A.c(q,i,i,i,i,i,i,A.l(i,i,v?B.eu:D.lZ,i,i,i,i,i,i,i,i,i,i,i,B.u,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),1)
v=j.as+1>=j.gDz().length?"Finish":"Next story"
v=A.A(A.a([u,B.aa,q,j.aca(v,j.gqL(j))],n),B.l,i,B.e,B.i,0,i,i)
break
case 4:v=A.a([A.c(""+j.at+" of "+j.gDz().length+" right  \xb7  +"+j.CW+" \u2b50",i,i,i,i,i,i,D.aZS,i,i,i)],n)
u=j.cx
if(u>0){u=C.aTA(u)
q=C.aTA(j.cx)
p=j.cx
k=j.dy?" \xb7 \ud83c\udfc6 new record!":""
v.push(A.c(u.b+" "+q.a+" \xb7 "+p+" stars"+k,i,i,i,i,i,i,D.ae9,i,i,i))}v.push(B.N)
v.push(j.aca("Back to the games",new C.bVy(j)))
v=A.w(v,B.l,i,B.e,B.i,0,B.p)
break
default:v=i}return A.q(i,A.w(A.a([o,B.T,v],n),B.B,i,B.e,B.P,0,B.p),B.f,i,i,new A.p(t,i,r,s,D.aGK,i,B.m),i,i,i,B.zy,B.bg,i,i,i)},
aca(d,e){var w=null,v=A.o(16),u=A.K(B.d0,B.r,2)
return A.aA(w,A.q(w,A.c(d,w,w,w,w,w,w,A2.M4,w,w,w),B.f,w,w,new A.p(D.lZ,w,u,v,w,w,B.m),w,w,w,w,D.bKx,w,w,w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,!1,B.a4)}}
C.bsv.prototype={
a5(d,e){O.hyz(d,e.eu(B.J),e.gdn()*0.45,this.b,0,0.4)},
aE(d){return d.b!==this.b}}
C.aDT.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
C.bXk.prototype={}
C.tC.prototype={}
C.bsw.prototype={}
C.aoc.prototype={
NU(d){var w,v=this
if(v.a==null||!J.z(v.b,d)){w=v.a
if(w!=null)w.t()
v.a=C.iwP(d)
v.b=d}w=v.a
w.toString
return w},
t(){var w=this.a
return w==null?null:w.t()}}
C.aZq.prototype={
a5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b.a,i=l.c
d.xR(l.d.NU(e))
w=e.a
v=e.b
u=Math.min(w/450,v/900)
t=d.c
J.bs(t.save())
t.translate((w-450*u)/2,(v-900*u)/2)
d.bU(0,u)
l.cGQ(d,j)
l.bUz(d,j)
l.cPm(d,j,i)
s=0.8+0.2*Math.sin(j*8)*Math.sin(j*3.7)+i.w*0.4
J.bs(t.save())
t.translate(225,580)
d.o_(0,1,0.42)
r=240*(0.6+0.5*i.w)
$.U()
q=A.M()
p=x.O
o=x.n
q.san(A.wF(B.J,r,A.a([D.bxG.j(0.55*s),F.OU.j(0.2*s),B.L],p),A.a([0,0.5,1],o),B.w,k,k,0))
d.P(B.J,r,q)
t.restore()
n=A.a([new A.y(528,new C.bXc(l,d,j,i)),new A.y(540,new C.bXd(l,d,j,i)),new A.y(546,new C.bXe(l,d,j,i)),new A.y(574,new C.bXf(l,d,j,i)),new A.y(612,new C.bXg(l,d,j,i)),new A.y(650,new C.bXh(l,d,j,i)),new A.y(656,new C.bXi(l,d,j,i))],x.E)
B.d.aZ(n,new C.bXj())
for(m=0;m<7;++m)n[m].b.$0()
l.bLa(d,j,i)
l.bYe(d,j)
t.restore()
$.U()
t=A.M()
t.san(A.wF(new A.m(w/2,v*0.6),e.gaqG()*0.75,A.a([B.L,D.bkZ],p),A.a([0.55,1],o),B.w,k,k,0))
d.aF(new A.a5(0,0,0+w,0+v),t)},
aE(d){return d.c!==this.c||d.d!==this.d},
cGQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.e8()
h.cW(3)
for(w=0;w<36;++w){v=h.ai()
u=h.ai()
t=Math.sin(e*(1.5+h.ai()*2)+w)
s=h.ai()
t=B.c.j(0.25+0.7*(0.5+0.5*t))
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=t.gp(0)
d.P(new A.m(v*450,20+u*300),0.8+s*1.1,r)}q=B.h.F(e,17)/1.2
if(q<1){p=new A.m(60+q*220,70+q*90)
d.ag(p,p.aI(0,D.eH7),C.iX(B.c.j((1-q)*0.9),1.6))}for(v=e*0.035,u=e*9,t=x.v,o=0;o<3;++o){n=B.h.F(v+o*0.05,1)
s=-20+n*500
r=120+Math.sin(n*9+o)*14+o*12
m=Math.sin(u+o*2)
l=$.U()
k=A.a([],t)
l=new A.aK(l.r,B.ak,null,null,k)
m=r+m*4
k.push(new A.b_(s-6,m))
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
s.b=B.af
s.c=1.6
s.r=D.bnK.gp(0)
s.d=B.bI
s.e=B.dR
d.ae(l,s)}},
bUz(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=0.75+0.25*Math.sin(e*9)*Math.sin(e*5.3)
for(w=e*0.12,v=0.78*g,u=0.7*g,t=0;t<3;++t){s=D.aDD[t]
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
o.r=D.akb.j(0.16*(1-h)).gp(0)
d.P(new A.m(r+p*6+h*18,n-h*70),4+h*12,o)}}},
cPm(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
C.bHp(d,D.eH3,0.9,e,D.hYG,!1,!1,D.b5t,1,!1)
w=$.U().r
v=x.v
u=new A.aK(w,B.ak,g,g,A.a([],v))
u.E(new A.b_(52,470))
u.E(new A.aq(50,486))
u.E(new A.aq(66,486))
u.E(new A.aq(64,470))
u.E(new A.bA())
t=A.M()
t.r=D.am8.gp(0)
d.ae(u,t)
C.bHp(d,D.eH5,0.95,e,D.hYu,!1,!1,D.b5u,1,!0)
t=new A.aK(w,B.ak,g,g,A.a([],v))
t.E(new A.b_(417,510))
t.E(new A.co(431,532,445,510))
t.E(new A.aq(441,548))
t.E(new A.co(431,553,421,548))
t.E(new A.bA())
u=A.M()
u.r=F.H2.gp(0)
d.ae(t,u)
u=A.c1(D.eH4,8,28)
t=A.M()
t.r=D.bA6.gp(0)
d.c5(u,t)
C.bHp(d,new A.m(-30+B.h.F(e/26,1)*510,492),0.82,e,D.hYI,!0,!1,D.Z4,1,!1)
t=B.h.F(e/11,1)*3.141592653589793*2
s=150+Math.sin(t)*110
r=507+Math.cos(t)*7
q=Math.cos(t)>=0?1:-1
d.c5(A.c1(new A.m(s+q*16,r-6),16,11),C.iX(D.am_,1.8))
u=q<0
C.bHp(d,new A.m(s-q*6,r),0.62,e,D.hYL,!1,u,D.Z4,2.2,!1)
C.bHp(d,new A.m(s-q*32,r+4),0.58,e+1,D.hYC,!1,u,D.Z4,2.2,!1)
this.c0_(d,D.eGJ,e)
for(u=e*0.5,t=e*4,p=0;p<3;++p){o=88+p*17+Math.sin(u+p)*6
n=520+B.n.F(p,2)*6
m=Math.max(0,Math.sin(t+p*2))*4
l=A.c1(new A.m(o,n),8,11)
k=p===1
j=k?D.alW:D.amz
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.r=j.gp(0)
d.c5(l,i)
l=k?D.alW:D.amz
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=l.gp(0)
d.P(new A.m(o+5,n+(-3+m)),2.6,k)
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.b=B.af
k.c=1
k.r=B.as.gp(0)
k.d=B.bI
k.e=B.dR
d.ag(new A.m(o+7.5,n+(-2+m)),new A.m(o+10,n+(-1.5+m)),k)
o+=-1
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.b=B.af
k.c=1
k.r=B.as.gp(0)
k.d=B.bI
k.e=B.dR
d.ag(new A.m(o,n+4),new A.m(o,n+8),k)}h=e<f.f
u=A.c1(D.ab2,15+Math.sin(e*2)*0.8,40)
t=A.M()
t.r=D.akz.gp(0)
d.c5(u,t)
u=A.c1(D.ab2.a6(0,new A.m(-14,h?-9:-2)),12,15)
t=A.M()
t.r=D.bpY.gp(0)
d.c5(u,t)
t=new A.aK(w,B.ak,g,g,A.a([],v))
t.E(new A.b_(130,592-(h?16:6)))
t.E(new A.aq(134,592-(h?22:9)))
t.E(new A.aq(138,592-(h?16:6)))
t.E(new A.bA())
u=A.M()
u.r=D.bq9.gp(0)
d.ae(t,u)
u=D.ab2.a6(0,new A.m(-17,h?-9:-2))
t=A.M()
t.r=B.iv.gp(0)
d.P(u,1.1,t)
v=new A.aK(w,B.ak,g,g,A.a([],v))
v.E(new A.b_(168,590))
w=Math.sin(e*8)
v.E(new A.co(180,588+w*(h?6:0),178,595))
d.ae(v,C.iX(D.akz,3.5))},
c0_(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=Math.max(0,Math.sin(f*0.6))*9,k=e.a6(0,new A.m(Math.sin(f*0.25)*10,0))
for(w=[-9,-4,6,11],v=w.length,u=k.a,t=k.b,s=t+3,r=f*2,q=t+16,p=0;p<v;++p){o=w[p]
n=Math.sin(r+o)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.b=B.af
m.c=2
m.r=D.a_w.gp(0)
m.d=B.bI
m.e=B.dR
d.ag(new A.m(u+o,s),new A.m(u+(o+n*1.5),q),m)}w=A.c1(k,17,32)
v=$.U()
r=A.M()
r.r=D.H0.gp(0)
d.c5(w,r)
r=A.c1(k.a6(0,D.eG9),7,26)
w=A.ap(D.H0,B.v,0.12)
w.toString
q=A.M()
q.r=w.gp(0)
d.c5(r,q)
v=new A.aK(v.r,B.ak,null,null,A.a([],x.v))
v.E(new A.b_(u+13,t-3))
v.E(new A.aq(u+22,t-8+l))
v.E(new A.aq(u+20,t+l-0.5))
v.E(new A.aq(u+12,s))
v.E(new A.bA())
s=A.M()
s.r=D.H0.gp(0)
d.ae(v,s)
s=A.c1(k.a6(0,new A.m(24,-7+l)),9,12)
v=A.M()
v.r=D.H0.gp(0)
d.c5(s,v)
v=-11+l
d.ag(k.a6(0,new A.m(22,v)),k.a6(0,new A.m(21,-17+l)),C.iX(D.a_w,1.6))
d.ag(k.a6(0,new A.m(26,v)),k.a6(0,new A.m(28,-16+l)),C.iX(D.a_w,1.6))
v=k.a6(0,new A.m(26,-8+l))
s=A.M()
s.r=B.v.gp(0)
d.P(v,0.9,s)
d.ag(k.a6(0,new A.m(26,-3+l)),k.a6(0,new A.m(26,1+l)),C.iX(D.bsV,1.4))
d.ag(k.a6(0,D.eJ5),k.a6(0,new A.m(-19,-7+Math.sin(f*7)*2)),C.iX(D.H0,2.4))},
bYc(a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
for(w=0;w<14;++w){v=w*3.141592653589793*2/14
u=Math.cos(v)
t=Math.sin(v)
if(Math.sin(v)<0){u=A.c1(new A.m(225+u*36,574+(t*13+6)),8,11)
$.U()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.byJ.gp(0)
a6.c5(u,t)}}u=A.c1(D.ab4.a6(0,B.cC),17,52)
$.U()
t=A.M()
t.r=D.bkx.gp(0)
a6.c5(u,t)
t=A.c1(D.ab4.a6(0,B.cC),12,44)
u=D.boa.j(0.6+0.3*Math.sin(a7*6))
s=A.M()
s.r=u.gp(0)
a6.c5(t,s)
for(r=0;r<3;++r){v=D.duG[r]
u=225+Math.cos(v)*3
t=Math.cos(v)
s=Math.sin(v)
q=Math.cos(v)
p=Math.sin(v)
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.af
o.c=7
o.r=D.He.gp(0)
o.d=B.bI
o.e=B.dR
a6.ag(new A.m(u+t*24,579+s*4),new A.m(u-q*24,579-p*4),o)
o=Math.cos(v)
p=Math.sin(v)
q=Math.cos(v)
s=Math.sin(v)
t=D.Cx.j(0.6)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.b=B.af
n.c=2
n.r=t.gp(0)
n.d=B.bI
n.e=B.dR
a6.ag(new A.m(u+o*24,579+(p*4-2)),new A.m(u-q*24,579-(s*4+2)),n)}m=46+80*a8.w
l=[D.flf,D.flQ,D.fn_,D.fnk,D.fmY]
for(u=a7*8,t=a7*15,s=a7*3.3,q=x.v,k=0;k<3;++k){j=[1,0.72,0.42][k]
i=[D.bvZ,D.bsh,D.by8][k]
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
f.push(new A.b_(a0-a1,578))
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
p=G.amx.j((1-a5)*0.9)
$.U()
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.r=p.gp(0)
a6.P(new A.m(225+t*(10+a5*26),564-a5*(110+80*s)),1.2+q*0.6,o)}for(u=a7*0.1,t=574-m,w=0;w<6;++w){a5=B.h.F(u+w/6,1)
s=Math.sin(a5*5+w)
q=D.akb.j(0.1*(1-a5))
$.U()
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=q.gp(0)
a6.P(new A.m(225+s*16+a5*12,t-a5*120),7+a5*20,p)}},
bYe(d,e){var w,v,u,t,s,r,q,p,o,n
for(w=e*0.3,v=e*3,u=e*0.7,t=e*1.4,s=0;s<16;++s){r=B.h.F(s*83+Math.sin(w+s)*40+v,450)
q=420+B.n.F(s*37,300)+Math.sin(u+s*2)*26
p=Math.max(0,Math.sin(t+s*1.7))
o=D.bAh.j(0.18*p)
$.U()
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.r=o.gp(0)
d.P(new A.m(r,q),5,n)
n=new A.ar(B.V,B.S,B.X,B.Y,B.W)
n.r=D.btL.j(0.9*p).gp(0)
d.P(new A.m(r,q),1.4,n)}},
cae(d,e){switch(d){case 0:return e.b?D.hYw:D.b4G
case 1:return e.b?D.hYK:D.b4E
case 2:return D.b4D
case 3:return D.b4C
case 4:return D.b4F
default:return D.b4H}},
aGd(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
SI(d,e,f,g){var w,v=this,u=D.a8b[e],t=v.cae(e,g),s=new C.bsw(),r=f-g.e,q=f<g.f,p=g.r,o=g.c,n=(Math.sin(f*1.3+e*7.1)+Math.sin(f*2.1+e*3.7)*0.6+Math.sin(f*0.7+e*11.3)*0.4)/2,m=D.a8b[e],l=e===0
m=B.h.D(((l?D.aPp:D.aPv).a-m.a.a)/160,-1,1)*0.8+n*0.25
s.y=m
s.z=l?0.35:-0.3+n*0.2
m=s.e=m*0.55
s.Q=D.aba
s.as=D.Fp
if(l){s.a=o?v.aGd(f,0):0
p=g.a
l=p===3&&g.d?0.7:0
w=p===4?0.8:0
s.b=0.3+l+w
s.c=p===2?0.5:0.1
s.f=n*0.05
if(o){s.r=Math.sin(f*4.2)*1.4
p=new A.m(46+Math.sin(f*3.1)*10,-64+Math.sin(f*4.3)*13)
s.as=p
s.Q=new A.m(-40+Math.sin(f*2.2+1)*4,-40+Math.sin(f*3.4)*6)}else p=D.Fp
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
s.x=Math.max(0,Math.sin(p))*3}else if(g.a===3&&!g.d){s.as=D.eGh
s.e=m+Math.sin(r*5)*0.2*Math.max(0,1-r/2)
s.b=-0.2}}else{s.b=0.3+0.1*Math.sin(f*0.5+e)
s.w=2+(o?Math.sin(f*1.6+e)*1.6:0)
if(o)s.r=Math.max(0,Math.sin(f*1.9+e*2))*2.2
if(g.a===2){s.c=0.6
s.w=4
if(e===2)s.as=D.eHF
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
s.Q=D.eK1
s.as=D.aPI}if(e===2&&g.x!=null&&f<g.y){s.a=v.aGd(f,5)
s.b=0.4
s.as=new A.m(34+Math.sin(f*3)*6,-70+Math.sin(f*4)*8)}if(e===g.Q&&g.z!=null&&f<g.as){s.a=v.aGd(f,e*3)
s.b=0.5
s.c=0.4}}C.hS4(d,u.a,u.b*1.2,t,s,f,e,null)},
bLa(d,e,f){var w=new C.bXb(d),v=f.z
if(v!=null&&e<f.as)w.$2(f.Q,v)
v=f.x
if(v!=null&&e<f.y)w.$2(2,v)},
gd5(d){return this.c}}
C.ahH.prototype={
a9(){return"_Stand."+this.b}}
C.afB.prototype={}
C.lT.prototype={}
C.bVW.prototype={
bFG(d){var w,v,u,t,s=A.S(x.N,x.P)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s.n(0,t.a,t)}this.c!==$&&A.aW()
this.c=s},
Hb(d){var w,v,u,t,s,r=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
if(s.d===u)r.push(s)}B.d.aZ(r,new C.bVX())
return r},
atW(d){var w,v,u,t,s,r=d.e
if(r==null)w=null
else{v=this.c
v===$&&A.d()
w=v.h(0,r)}if(w!=null)return w
for(r=this.b,v=r.length,u=d.a,t=0;t<v;++t){s=r[t]
if(s.e===u)return s}return null},
aQ4(d){var w,v,u,t,s,r,q,p=A.a([],x.u)
for(w=this.b,v=w.length,u=d.a,t=d.d,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
if(r.a!==u){q=r.d
q=q!=null&&q===t}else q=!1
if(q)p.push(r)}return p},
ap3(d){var w,v,u=A.aT(x.N),t=d,s=0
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
gAe(){var w=this.b
if(w.length===0)return null
w=A.B(w,x.P)
B.d.aZ(w,new C.bVY(this))
return B.d.gH(w)}}
C.awq.prototype={}
C.A4.prototype={}
C.amK.prototype={
gD7(d){var w
if(B.a.i(this.a).length!==0){w=this.b
w=new A.X(w,new C.bQI(),A.T(w).k("X<1>")).gI(0)>=2&&B.a.i(w[this.c]).length!==0}else w=!1
return w},
ak(){var w=this
return A.J(["q",w.a,"a",w.b,"c",w.c,"s",w.d],x.N,x.z)}}
C.Nv.prototype={
gas_(d){var w,v,u,t,s=A.a([],x.b)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(t.gD7(0))s.push(t)}return s},
ak(){var w,v,u,t,s,r,q=this.b,p=A.a([],x.Y)
for(w=this.c,v=w.length,u=x.N,t=x.z,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
p.push(A.J(["q",r.a,"a",r.b,"c",r.c,"s",r.d],u,t))}return A.J(["id",this.a,"title",q,"qs",p],u,t)},
d8n(){var w,v,u,t,s,r,q,p,o,n,m,l=A.a([],x.J)
for(w=this.gas_(0),v=w.length,u=x.s,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
r=s.b
q=B.a.i(r[s.c])
p=A.a([],u)
for(o=r.length,n=0;n<r.length;r.length===o||(0,A.I)(r),++n){m=B.a.i(r[n])
if(m.length!==0)p.push(m)}l.push(new C.lT(B.a.i(s.a),p,B.d.c6(p,q),"The right answer is "+q+".","","creator",s.d))}return l}}
C.bdJ.prototype={}
C.abF.prototype={}
C.bl7.prototype={}
C.ahF.prototype={}
C.am1.prototype={
R(){return new C.am2(B.bG,A.a([],x.cC),A.a([],x.e4),null,null)},
gd6(){return this.d}}
C.am2.prototype={
gOa(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bI3(w.c,8,w.e,!1)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
gbef(){var w,v=this,u=v.e
if(u===$){w=v.qr(v.gcmH())
v.e!==$&&A.bF()
v.e=w
u=w}return u},
Y(){this.a4()
this.gbef().h_(0)},
t(){this.gbef().t()
this.bA1()},
h_(d){this.l(new C.bOQ(this))},
cmI(d){var w=this,v=Math.min(0.05,(d.a-w.f.a)/1e6)
w.f=d
w.fU(0,v)
if(w.c!=null)w.l(new C.bOL())},
bcy(){var w,v,u,t=this,s=t.r
B.d.a7(s)
w=t.gOa()
v=w[t.x].b.length
for(u=0;u<v;++u)s.push(new C.bl7(u,(u+0.5)/v,w[t.x].b[u]))},
fU(d,e){var w,v,u,t,s,r,q,p,o,n,m=this
m.dx+=e
if(!m.ch||m.CW)return
w=m.cy
m.cy=w+(m.db-w)*Math.min(1,e*9)
for(w=m.w,v=w.length,u=e*1.4,t=0;t<v;++t){s=w[t]
s.a=s.a+s.c*e
s.b=s.b+s.d*e
s.f-=u}B.d.bt(w,new C.bOR())
w=m.fx
if(w>0){m.fx=w-e
for(w=m.r,v=w.length,t=0;t<v;++t)w[t].r+=e
if(m.fx<=0)m.cd6()
return}for(w=m.r,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
if(r.e||r.f)continue
r.d=r.d+e/(9.5-Math.min(m.x,6)*0.6)
r.r+=e
u=r.a
q=r.b+Math.sin(m.dx*1.7+u)*0.012
p=r.d
if(p>=0.74&&p<=0.86&&Math.abs(q-m.cy)<0.12){r.e=!0
w=m.gOa()
if(u===w[m.x].c){v=++m.as
m.at=Math.max(m.at,v);++m.Q
o=100+B.h.S((1-r.d)*100)+20*Math.min(v-1,4)
m.z+=o
m.fy=o
m.go=m.dx
v=m.cy
m.id=v
m.avw(v,0.8,B.d0)
m.dy="Yes! "+w[m.x].d
m.fr=m.dx+2
m.fx=1.8}else{m.avw(m.cy,0.8,G.nR)
m.b1K("That was not it. "+w[m.x].d)}return}if(p>0.9){r.f=!0
m.avw(q,0.88,D.lZ)
p=m.gOa()[m.x]
n=p.c
if(u===n){m.b1K("The right gourd fell! It was "+p.b[n]+".")
return}}}},
avw(d,e,f){var w,v,u,t=new A.e8()
t.cW(B.h.S(this.dx*1000))
for(w=this.w,v=0;v<14;++v){u=t.ai()*3.141592653589793*2
w.push(new C.ahF(d,e,Math.cos(u)*0.25,-0.1-Math.abs(Math.sin(u))*0.35,f))}},
b1K(d){var w,v=this
v.as=0
w=--v.y
v.dy=d
v.fr=v.dx+2.4
v.fx=2.2
if(w<=0){v.fx=0
v.RP()}},
cd6(){var w=this
if(w.x+1>=w.gOa().length){w.RP()
return}++w.x
w.bcy()},
RP(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$RP=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.CW=!0
t=u.Q
s=u.gOa().length
r=C.bKn(t,u.at,s)
u.ax=r
if(u.c!=null)u.l(new C.bOJ())
w=2
return A.b(C.Cf(u.a.d,r),$async$RP)
case 2:u.ay=e
t=u.a
w=3
return A.b(C.Cg(t.d,t.c.a,"catch",u.z),$async$RP)
case 3:u.cx=e
if(u.c!=null)u.l(new C.bOK())
return A.h(null,v)}})
return A.i($async$RP,v)},
C(d){var w,v=this,u=null
if(v.CW)w=v.ch_()
else w=v.ch?v.ch0():A.at(new A.C(B.eA,A.w(A.a([D.b_R,B.N,D.hbv,B.T,D.hhI,B.ee,C.uQ("Play",v.gf8(v),B.d0,B.fU,D.fP)],x.p),B.l,u,B.e,B.P,0,B.p),u),u,u,u)
return new C.u1("Calabash Catch",w,B.fi,u)},
ch0(){var w,v,u,t,s=this,r=null,q=x.p,p=A.a([],q)
for(w=0;w<3;++w){v=w<s.y
u=v?B.hS:B.IG
p.push(A.V(u,v?B.aD:B.bX,r,r,r,22))}p.push(B.aX)
v=s.x
u=s.gOa()
p.push(A.c(""+(v+1)+"/"+u.length,r,r,r,r,r,r,D.aZo,r,r,r))
p.push(B.bb)
v=A.o(14)
p.push(A.q(r,A.c(""+s.z,r,r,r,r,r,r,B.j_,r,r,r),B.f,r,r,new A.p(B.bz,r,r,v,r,r,B.m),r,r,r,r,A0.Dl,r,r,r))
p=A.A(p,B.l,r,B.e,B.i,0,r,r)
v=A.o(18)
t=A.K(B.d0,B.r,3)
return A.w(A.a([new A.C(D.bIf,p,r),A.q(r,A.c(u[s.x].a,r,r,r,r,r,r,D.fW7,B.K,r,r),B.f,r,r,new A.p(D.r6,r,t,v,r,r,B.m),r,r,r,B.ez,B.bg,r,r,1/0),B.aj,A.E(A.cg(new C.bOP(s)),1)],q),B.l,r,B.e,B.i,0,B.p)},
ch_(){var w=this,v=null,u=A.at(A.c(w.y<=0?"The gourds are all gone":"The basket is full!",v,v,v,v,v,v,B.qI,v,v,v),v,v,v),t=A.at(A.c(""+w.Q+" of "+w.gOa().length+" caught \xb7 "+w.z+" points",v,v,v,v,v,v,D.Xq,v,v,v),v,v,v),s=w.ax,r=w.ay
if(r===0)r=s
return A.ci(A.a([D.bhY,u,t,B.aN,new C.J3(s,r,w.cx,v),B.aN,A.at(C.uQ("Back to the games",new C.bOI(w),B.d0,B.k1,D.fP),v,v,v)],x.p),v,v,B.ad,v,v,B.ah,!1)}}
C.bgd.prototype={
a5(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a5.a,a0=a5.b,a1=0+d,a2=$.U(),a3=A.M()
a3.san(A.jV(B.J,new A.m(0,a0),D.daw,G.aDU,B.w,e))
a4.aF(new A.a5(0,0,a1,0+a0),a3)
a3=A.M()
a3.r=G.OY.gp(0)
a4.P(new A.m(d*0.82,a0*0.16),22,a3)
a3=x.v
w=A.a([],a3)
v=new A.aK(a2.r,B.ak,e,e,w)
a2=a0*0.7
v.E(new A.b_(0,a2))
for(u=0;u<=d;u+=6){t=new A.aq(u,a2+Math.sin(u/55)*10)
w.push(t)
s=v.f
if(s!=null)t.aj(s)
v.ac()}v.E(new A.aq(d,a0))
v.E(new A.aq(0,a0))
a2=$.U()
w=A.M()
w.r=D.bp8.gp(0)
a4.ae(v,w)
r=d*0.12
a2=new A.aK(a2.r,B.ak,e,e,A.a([],a3))
w=a0*0.86
a2.E(new A.b_(r-26,w))
t=a0*0.5
s=a0*0.34
a2.E(new A.co(r-14,t,r-10,s))
a2.E(new A.aq(r+10,s))
a2.E(new A.co(r+14,t,r+26,w))
a2.E(new A.bA())
w=A.M()
w.r=D.ajb.gp(0)
a4.ae(a2,w)
for(a2=a0*0.36,w=a0*0.24,t=a0*0.22,q=0;q<4;++q){p=D.cuN[q]
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.ajb.gp(0)
s.c=7
s.d=B.bI
a4.ag(new A.m(r,a2),new A.m(r+p*46,w),s)
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.ait.gp(0)
a4.P(new A.m(r+p*50,t),18,s)}a2=a0*0.88
w=A.M()
w.r=D.bq6.gp(0)
a4.aF(new A.a5(0,a2,a1,a2+a0*0.12),w)
for(a1=a0*0.9,a2=a1-8,o=0;o<18;++o){w=d*o/17
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.akQ.gp(0)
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
m.r=D.ajV.gp(0)
a4.P(D.eFx,14,m)
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=D.bv2.gp(0)
m.c=4
m.d=B.bI
a4.ag(D.eFy,D.eGF,m)
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.san(new A.anF(D.eIQ,46,D.dkm,B.vT,B.w,e,e,0))
a4.P(B.J,34,m)
m=A.c1(D.eIW,8,12)
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=B.c.j(0.35).gp(0)
a4.c5(m,l)
k=new A.iV(new A.eI(n.c,e,e,B.cW,e,e,e,e,e,e,D.fTT),B.K,B.ca,new A.k4(1),e,e,3,e,B.cb,e,B.cK)
k.nO(62)
m=k.b
l=Math.max(40,m.c+10)
m=m.a.c
j=A.bx(A.c1(B.cO,m.gb5(m)+8,l),B.h6)
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=D.r6.gp(0)
a4.aq(j,l)
l=new A.ar(B.V,B.S,B.X,B.Y,B.W)
l.r=D.lZ.gp(0)
l.b=B.af
l.c=1.5
a4.aq(j,l)
l=k.b
m=l.c
l=l.a.c
k.a5(a4,new A.m(-m/2,4-l.gb5(l)/2))
t.restore()}i=a1.cy*d
a2=a1.dx
w=Math.sin(a2*4)
C.iAU(a4,new A.m(i,a0*0.93),a0*0.3,a2,!0,Math.abs(a1.db-a1.cy)*40*Math.abs(Math.sin(a1.dx*18)),2,B.e1,(w+1)/2)
h=A.c1(new A.m(i,a0*0.8),a0*0.07,d*0.24)
a3=new A.aK($.U().r,B.ak,e,e,A.a([],a3))
w=h.a
a2=h.b
a3.E(new A.b_(w,a2))
t=h.c
a3.E(new A.aq(t,a2))
s=h.d
a3.E(new A.aq(t-8,s))
a3.E(new A.co(h.gbE().a,s+8,w+8,s))
a3.E(new A.bA())
m=A.M()
m.r=D.a0m.gp(0)
a4.ae(a3,m)
for(a3=t-w,o=1;o<6;++o){t=w+a3*o/6
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=D.Cx.gp(0)
m.c=1.4
a4.ag(new A.m(t,a2),new A.m(t+(o-3)*2,s),m)}t=a2+(s-a2)*0.35
s=A.M()
s.r=G.nR.gp(0)
a4.aF(new A.a5(w,t,w+a3,t+5),s)
w-=2
a2-=4
s=A.M()
s.r=D.bpe.gp(0)
a4.c5(new A.a5(w,a2,w+(a3+4),a2+8),s)
for(a2=a1.w,a3=a2.length,q=0;q<a2.length;a2.length===a3||(0,A.I)(a2),++q){g=a2[q]
w=g.a
t=g.b
s=g.f
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=g.e.j(B.h.D(s,0,1)).gp(0)
a4.P(new A.m(w*d,t*a0),3*s+1,m)}f=a1.dx-a1.go
if(f>=0&&f<1.2){a2=a1.fy
k=A.h2(e,B.cK,e,e,e,A.cX(e,e,e,e,e,e,e,e,e,A.l(e,e,B.d0.j(1-f/1.2),e,e,e,e,e,e,e,e,26,e,e,B.u,e,e,!0,e,e,e,e,e,I.Ey,e,e),"+"+a2),B.a8,B.ca,e,B.e6,B.cb)
k.eO()
k.a5(a4,new A.m(a1.id*d-k.b.c/2,a0*0.72-f*60))}},
aE(d){return!0}}
C.RF.prototype={
C(d){var w=this,v=null,u=w.e,t=A.b5(v,v,v,new C.aDR(w.c,w.f,v),B.aA),s=A.o(10),r=A.K(B.bH,B.r,1.4)
return new A.a4(u+22,v,A.w(A.a([new A.a4(u,u,t,v),B.cR,A.q(v,A.c(w.d,v,1,B.a2,v,v,v,D.fMe,v,v,v),B.f,v,v,new A.p(B.c,v,r,s,v,v,B.m),v,v,v,v,B.np,v,v,v)],x.p),B.l,v,B.e,B.P,0,B.p),v)},
ga_(d){return this.e}}
C.aDR.prototype={
a5(d,e){var w=e.eu(B.J),v=e.gdn(),u=this.c?0.8:0
return O.hyz(d,w,v*0.44,this.b,0,u)},
aE(d){return d.b!==this.b||d.c!==this.c}}
C.aCd.prototype={}
C.ax0.prototype={
R(){return new C.ax1(A.S(x.S,x.cq),null,null)},
gd6(){return this.d}}
C.ax1.prototype={
gkY(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hY0(w.c,w.e)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
gaIk(){var w=this.z
return w===$?this.z=this.Z_(0):w},
gjc(){var w,v=this.Q
if(v===$){w=this.gkY()
w=w.length===0?0:w[0].c.length
v=this.Q=A.c4(w,-1,!1,x.S)}return v},
Z_(d){var w,v,u,t,s=this.gkY()
if(d>=s.length)return A.a([],x.h)
w=s[d]
s=A.a([],x.h)
for(v=w.c,u=w.d,t=0;t<v.length;++t)s.push(new C.aCd(v[t],u[t],t))
for(v=w.e,u=w.f,t=0;t<v.length;++t)s.push(new C.aCd(v[t],u[t],-1))
v=new A.e8()
v.cW(this.a.e*31+d)
B.d.e_(s,v)
return s},
t(){var w,v,u
for(w=this.as,w=new A.dy(w,w.r,w.e);w.A();){v=w.d
v.r.t()
v.r=null
u=v.f0$
u.b=!1
B.d.a7(u.a)
u=u.gp0()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}v.e1$.a.a7(0)
v.r0()}this.bAu()},
cXQ(d,e){var w,v,u,t,s,r=this
if(d>=r.gjc().length||r.gjc()[d]!==-1||B.d.q(r.gjc(),e))return
w=r.gaIk()[e]
v=r.gkY()[r.e].a
if(w.c<0){++r.f;++r.y
r.l(new C.cvd(r,e,w,v))
A.cE(B.m6,new C.cve(r))
return}++r.r
u=A.br(null,B.hB,null,1,null,r)
t=r.as
s=t.h(0,d)
if(s!=null)s.t()
t.n(0,d,u)
r.l(new C.cvf(r,d,e,w,v))
u.cv(0)},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.e
n=t.gkY()
w=o+1>=n.length?3:4
break
case 3:s=B.d.cI(n,0,new C.cvg())
o=t.r
n=t.f
o=Math.max(0,o*4-n)
r=o+(n===0?12:0)
t.l(new C.cvh(t,r))
w=5
return A.b(C.Cf(t.a.d,r),$async$kT)
case 5:t.x=f
o=t.a
w=6
return A.b(C.Cg(o.d,o.c.a,"plant",Math.max(1,s*10-t.f*5)),$async$kT)
case 6:t.ch=f
if(t.c!=null)t.l(new C.cvi())
w=1
break
case 4:for(o=t.as,n=new A.dy(o,o.r,o.e);n.A();){q=n.d
q.r.t()
q.r=null
p=q.f0$
p.b=!1
B.d.a7(p.a)
p=p.gp0()
if(p.a>0){p.b=p.c=p.d=p.e=null
p.a=0}q.e1$.a.a7(0)
q.r0()}o.a7(0)
t.l(new C.cvj(t))
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(d){var w,v,u,t,s,r=this,q="Plant the Tree",p=null
if(r.ay){w=A.at(A.c(""+r.r+" branches grown",p,p,p,p,p,p,B.qI,p,p,p),p,p,p)
v=r.f
v=A.at(A.c(v===0?"Not one mistake!":""+v+" mistakes",p,p,p,p,p,p,D.Xq,p,p,p),p,p,p)
u=r.w
t=r.x
if(t===0)t=u
return new C.u1(q,A.ci(A.a([D.ai1,w,v,B.aN,new C.J3(u,t,r.ch,p),B.aN,A.at(C.uQ("Back to the games",new C.cv9(d),B.d0,B.k1,D.fP),p,p,p)],x.p),p,p,B.ad,p,p,B.ah,!1),B.fi,p)}w=r.gkY()
v=r.e
s=w[v]
return new C.u1(q,new A.C(B.tQ,A.w(A.a([A.c("Round "+(v+1)+" of "+w.length+" \xb7 drag the children of "+s.a+" onto the branches",p,p,p,p,p,p,E.aZj,B.K,p,p),A.E(A.cg(new C.cva(r,s)),1)],x.p),B.l,p,B.e,B.i,0,B.p),p),B.fi,p)}}
C.bfH.prototype={
a5(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.B,b2=a9.d,b3=new A.X(b2,new C.cVB(),A.T(b2).k("X<1>")).gI(0),b4=a9.b,b5=b4.a6(0,B.KO)
$.U()
w=A.M()
w.r=D.m_.j(0.18+0.1*b3).gp(0)
b6.P(b5,70+b3*10,w)
w=b7.a
b5=b7.b
v=b4.a6(0,D.eFk)
u=A.M()
u.r=B.r7.j(0.5).gp(0)
u.c=10
u.d=B.bI
b6.ag(new A.m(w/2,b5*0.98),v,u)
for(v=a9.c,u=b4.a,b4=b4.b,t=b4+90,s=x.v,b4+=46,r=x.dc,q=x.U,p=0;p<v.length;++p){o=v[p]
n=o.a+0
m=B.ed.aC(0,B.h.D(b2[p],0,1))
l=$.U().r
k=A.a([],s)
j=new A.aK(l,B.ak,b0,b0,k)
k.push(new A.b_(u,b4))
j.ac()
o=new A.co((u+n)/2,t,n,o.b+-46)
k.push(o)
n=j.f
if(n!=null)o.aj(n)
j.ac()
if(m<1)for(o=new A.aK(l,j.b,j.c,b0,A.bt(k,!0,r)),n=A.a([],q),i=new A.vf(o,!1,n);i.A();){h=i.c
if(h===0||i.f)A.bj(A.k0(b1));--h
g=new A.Cd(i,h)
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
a1.b=B.af
a1.c=3
b6.ae(new A.aK(l,d,b0,new A.b0([g,f,e,!0]),a0),a1)
f+=14}}if(m>0)for(o=new A.aK(l,j.b,j.c,b0,A.bt(k,!0,r)),n=A.a([],q),k=new A.vf(o,!1,n),i=m>0.4,h=9-3*m,e=11*m,d=6*m;k.A();){a0=k.c
if(a0===0||k.f)A.bj(A.k0(b1));--a0
k.k_()
a1=n[a0].b
a1===$&&A.d()
a1=a1.a.length()
a2=o.b
a3=A.a([],s)
$.U()
a4=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a4.r=D.Ht.gp(0)
a4.b=B.af
a4.c=h
a4.d=B.bI
b6.ae(new A.aK(l,a2,b0,new A.b0([new A.Cd(k,a0),0,a1*m,!0]),a3),a4)
k.k_()
a4=n[a0].b
a4===$&&A.d()
a4=a4.a.length()
k.k_()
a5=n[a0].Xq(a4*m)
if(i)for(a0=a5.a,a1=a0.a,a0=a0.b,a6=0;a6<4;++a6){a7=a6*1.6+p
a2=A.c1(new A.m(a1+Math.cos(a7)*14,a0+Math.sin(a7)*10),d,e)
a3=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3.r=B.bf.gp(0)
b6.c5(a2,a3)}}}if(a9.e)for(b2=b5*0.3,p=0;p<6;++p){a8=new A.iV(D.fLI,B.a8,B.ca,new A.k4(1),b0,b0,b0,b0,B.cb,b0,B.cK)
a8.eO()
a8.a5(b6,new A.m(w*(0.15+p*0.14),b2-B.n.F(p,3)*14))}},
aE(d){return!0}}
C.aAZ.prototype={
R(){return new C.aB_(A.aT(x.S))},
gd6(){return this.d}}
C.aB_.prototype={
gkY(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hYW(w.c,w.e)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
Y(){this.a4()
this.bcH()},
t(){var w=this.ch
if(w!=null)w.a2(0)
this.a3()},
bcH(){var w=this.ch
if(w!=null)w.a2(0)
this.ch=A.d3(B.tL,new C.cKb(this))},
bu2(d){var w,v=this
if(v.as||v.z.q(0,d))return
w=v.gkY()[v.e]
if(w.e[d]===w.b)v.l(new C.cKj(v,Math.max(10,100-25*(v.f-1)-15*v.z.a)))
else{v.l(new C.cKk(v,d))
A.cE(B.j7,new C.cKl(v))}},
d2p(){var w=this
if(!w.as&&w.f<w.gkY()[w.e].d.length)w.l(new C.cKm(w))},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.e
q=t.gkY()
w=r+1>=q.length?3:4
break
case 3:r=t.ch
if(r!=null)r.a2(0)
r=t.w
q=r===q.length?15:0
s=r*6+q
t.l(new C.cKn(t,s))
w=5
return A.b(C.Cf(t.a.d,s),$async$kT)
case 5:t.y=f
q=t.a
w=6
return A.b(C.Cg(q.d,q.c.a,"who",t.r),$async$kT)
case 6:t.ax=f
if(t.c!=null)t.l(new C.cKo())
w=1
break
case 4:t.l(new C.cKp(t))
t.bcH()
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="Who Am I?",a2=null
if(a0.at){w=A.at(A.c(""+a0.w+" of "+a0.gkY().length+" guessed",a2,a2,a2,a2,a2,a2,B.qI,a2,a2,a2),a2,a2,a2)
v=A.at(A.c(""+a0.r+" points",a2,a2,a2,a2,a2,a2,D.Xq,a2,a2,a2),a2,a2,a2)
u=a0.x
t=a0.y
if(t===0)t=u
return new C.u1(a1,A.ci(A.a([D.bia,w,v,B.aN,new C.J3(u,t,a0.ax,a2),B.aN,A.at(C.uQ("Back to the games",new C.cKd(a3),B.d0,B.k1,D.fP),a2,a2,a2)],x.p),a2,a2,B.ad,a2,a2,B.ah,!1),B.fi,a2)}w=a0.as
s=w?0:Math.max(1,13-3.5*(a0.f-1))
r=w?0:Math.max(0.1,0.92-0.25*(a0.f-1))
w=a0.e
v=a0.gkY()
u=x.X
t=x.p
w=A.a([A.c("Person "+(w+1)+" of "+v.length,a2,a2,a2,a2,a2,a2,D.Mb,B.K,a2,a2),B.T,A.at(A.l6(new C.cKe(a0,r),a2,B.b0,B.hB,a2,a2,new A.bq(a2,s,u),x.i),a2,a2,a2),B.az],t)
for(q=x.W,p=x.gW,o=0;n=a0.f,o<n;o=k){n=a0.e
m=new A.aO(16,16)
l=new A.ax(B.d0,2,B.r,-1)
k=o+1
w.push(new A.rz(new A.bq(0,1,u),new C.cKf(),A.q(a2,new A.c_(B.aJ,B.e,B.i,B.l,a2,B.p,a2,0,A.a([new A.r5(A.c(""+k,a2,a2,a2,a2,a2,a2,B.oB,a2,a2,a2),D.lZ,a2,12,a2),B.ar,new A.bu(1,B.b9,A.c(v[n].d[o],a2,a2,a2,a2,a2,a2,D.fYL,a2,a2,a2),a2)],t),a2),B.f,a2,a2,new A.p(D.r6,a2,new A.bE(l,l,l,l),new A.bc(m,m,m,m),a2,a2,B.m),a2,a2,a2,B.cz,B.bg,a2,a2,a2),B.b0,B.j7,a2,new A.b9("clue-"+n+"-"+o,q),p))}if(!a0.as&&n<v[a0.e].d.length)w.push(A.at(A.bG(!1,D.hpT,a2,a2,!0,a2,a2,a2,a0.gd2o(),a2,a2),a2,a2,a2))
w.push(B.N)
if(a0.as){u=D.m_.j(0.2)
q=A.o(16)
p=A.K(D.m_,B.r,1)
n=a0.e
m=A.c("It is "+v[n].b+"!  +"+a0.ay,a2,a2,a2,a2,a2,a2,B.fV,a2,a2,a2)
v=n+1>=v.length?"See my result":"Next person"
w.push(A.q(a2,A.w(A.a([m,B.T,C.uQ(v,a0.gqL(a0),B.d0,B.jI,D.fP)],t),B.l,a2,B.e,B.i,0,B.p),B.f,a2,a2,new A.p(u,a2,p,q,a2,a2,B.m),a2,a2,a2,a2,B.bE,a2,a2,a2))}else{t=A.a([],t)
for(n=a0.z,o=0;m=a0.e,o<v[m].e.length;++o){j=a0.Q===o
i=j?1:0
h=n.q(0,o)?B.dA:B.d0.j(0.2)
g=new A.aO(16,16)
l=new A.ax(n.q(0,o)?B.fs:B.d0,2,B.r,-1)
f=v[a0.e].e[o]
e=n.q(0,o)?B.bX:B.c
d=n.q(0,o)?B.yc:a2
t.push(new A.rz(new A.bq(0,i,u),new C.cKg(),A.aA(a2,A.q(a2,A.c(f,a2,a2,a2,a2,a2,a2,new A.H(!0,e,a2,a2,a2,a2,16,B.u,a2,a2,a2,a2,a2,a2,a2,a2,a2,d,a2,a2,a2,a2,a2,a2,a2,a2),B.K,a2,a2),B.f,a2,D.ah8,new A.p(h,a2,new A.bE(l,l,l,l),new A.bc(g,g,g,g),a2,a2,B.m),a2,a2,a2,a2,B.jG,a2,a2,a2),B.y,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cKh(a0,o),a2,a2,a2,a2,a2,a2,!1,B.a4),B.b0,B.mz,a2,new A.b9("opt-"+m+"-"+o+"-"+j,q),p))}w.push(A.bV(B.fM,t,B.bp,a2,10,10))}return new C.u1(a1,A.ci(w,a2,a2,B.aoV,a2,a2,B.ah,!1),B.fi,a2)}}
C.aBY.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
C.aJu.prototype={
b0(){this.ba()
this.b8()
this.dU()},
t(){var w=this,v=w.bf$
if(v!=null)v.a8(0,w.gdP())
w.bf$=null
w.a3()}}
C.aht.prototype={
atu(d){},
au0(){var w=this,v=w.qr(new C.fjr(w))
v.h_(0)
w.Nk$!==$&&A.aW()
w.Nk$=v}}
C.aNp.prototype={
gbql(d){var w=this.c
return B.a.av(w,0,Math.min(this.d,w.length))},
Xy(d){var w=this,v=w.b
if(v!=null)v.a2(0)
w.c=d
w.d=0
w.b=A.d3(E.a20,new C.ftQ(w))},
bwq(d){var w=this,v=w.b
if(v!=null)v.a2(0)
w.d=w.c.length
w.a.$0()},
t(){var w=this.b
return w==null?null:w.a2(0)}}
C.ao2.prototype={
R(){return new C.ao3(new C.aoc(),A.a([],x.t),new A.eN(0,$.ay()),$,0,null,null)},
gd6(){return this.d}}
C.ao3.prototype={
gO8(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bI3(w.c,10,w.e,!0)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.NN(v.a.c)
v.e!==$&&A.bF()
v.e=w
u=w}return u},
gqS(){var w=this.r
return w===$?this.r=new C.aNp(new C.bWI(this)):w},
gasl(d){var w,v,u=A.a([],x.t)
for(w=this.w,v=0;v<w.length;++v)if(w[v]===this.gO8()[v].c)u.push(1)
return u.length},
gbpA(){var w=this.ghp(0)
return w.gAe()==null?"Elder":B.a.i(w.gAe().b)},
Y(){this.a4()
this.au0()},
t(){var w,v=this
v.gqS().t()
v.f.t()
w=v.Nk$
w===$&&A.d()
w.t()
w=v.qz$
w.W$=$.ay()
w.V$=0
v.bA9()},
cRR(){var w=this
w.l(new C.bWF(w))
w.gqS().Xy(w.gO8()[w.x].a)},
Mv(d){var w,v=this,u=!0
if(v.Q)if(!v.as){u=v.gqS()
w=u.d
u=u.c
u=w<u.length||v.w.length>v.x}if(u)return
v.w.push(d)
u=v.qz$.a
v.ax=u
v.ay=u+1
v.l(new C.bWD())
A.cE(B.hB,new C.bWE(v))},
btZ(){var w=this.gasl(0)/this.gO8().length*100
if(w>=90)return D.fhV
if(w>=75)return D.ffC
if(w>=60)return D.f5B
if(w>=45)return D.f9f
return D.f_M},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.as)return n.czM()
w=A.bS(0,new A.dW(A.b5(m,m,m,new C.bwF(n,n.qz$),B.aA),m),0,0,0)
if(!n.Q){v=D.r6.j(0.96)
u=A.o(20)
t=A.K(B.d0,B.r,3)
u=A.q(m,A.w(A.a([A.c("Elder "+n.gbpA()+" is your teacher. Ten questions about the family are written on the board. Answer each one; the marks come at the end.",m,m,m,m,m,m,D.b_g,B.K,m,m),B.T,C.uQ("Start the test",n.gCY(),B.d0,B.jn,D.fP)],x.p),B.l,m,B.e,B.P,0,B.p),B.f,m,m,new A.p(v,m,t,u,m,m,B.m),m,m,m,m,B.bE,m,m,m)
v=u}else{v=n.x
u=n.gO8()
v=A.c("Question "+(v+1)+" of "+u.length,m,m,m,m,m,m,D.b_i,m,m,m)
if(n.Q){t=n.gqS()
t=t.d<t.c.length}else t=!1
if(t)u=D.fEb
else{t=n.x
s=A.a([],x.p)
for(r=0;q=u[n.x].b,r<q.length;++r){p=new A.aO(10,10)
o=new A.ax(D.Cx,4,B.r,-1)
s.push(A.aA(m,A.q(m,A.c(q[r],m,m,m,m,m,m,D.fPy,B.K,m,m),B.f,m,D.ah8,new A.p(D.bl3,m,new A.bE(o,o,o,o),new A.bc(p,p,p,p),m,m,B.m),m,m,m,m,B.PK,m,m,m),B.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.bWG(n,r),m,m,m,m,m,m,!1,B.a4))}u=A.bV(B.fM,s,B.bp,new A.b9("o"+t,x.W),8,8)}u=A.w(A.a([v,B.aj,A.p0(u,B.nm,A.qj(),B.b0,B.b0,A.Mn())],x.p),B.l,m,B.e,B.P,0,B.p)
v=u}return new C.u1("Village School",new A.am(B.a0,m,B.ac,B.t,A.a([w,A.ao(10,v,m,m,10,10,m,m)],x.p),m),B.fi,m)},
czM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.btZ(),g=A.a([],x.t)
for(w=j.w,v=0;v<w.length;++v)if(w[v]!==j.gO8()[v].c)g.push(v)
u=A.o(22)
t=A.K(B.d0,B.r,4)
s=A.c(j.a.c.b,i,i,i,i,i,i,D.fUb,B.K,i,i)
r=A.c("Signed by Elder "+j.gbpA(),i,i,i,i,i,i,D.fSN,i,i,i)
q=x.p
p=A.a([A.c(h.a,i,i,i,i,i,i,D.fY6,i,i,i),D.eSc],q)
o=A.c(h.b,i,i,i,i,i,i,D.h_6,i,i,i)
n=j.gasl(0)
m=j.gO8()
u=A.q(i,A.w(A.a([D.haI,B.at,s,r,B.T,new A.am(B.z,i,B.ac,B.t,p,i),o,B.aj,A.c(""+n+" of "+m.length+" right",i,i,i,i,i,i,D.ae9,i,i,i),B.N,D.aw6],q),B.l,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(D.r6,i,t,u,i,i,B.m),i,i,i,i,B.f7,i,i,i)
t=j.y
s=j.z
if(s===0)s=t
s=A.a([u,B.az,new C.J3(t,s,j.at,i)],q)
if(g.length!==0){u=A.a([B.aN,D.hqY,B.N],q)
for(t=g.length,l=0;l<g.length;g.length===t||(0,A.I)(g),++l){v=g[l]
r=new A.aO(14,14)
k=new A.ax(B.bz,1,B.r,-1)
p=m[v]
u.push(A.q(i,A.w(A.a([A.c(p.a,i,i,i,i,i,i,B.h8,i,i,i),B.at,A.c("You said: "+p.b[w[v]],i,i,i,i,i,i,D.fVq,i,i,i),A.c(p.d,i,i,i,i,i,i,D.fXI,i,i,i)],q),B.B,i,B.e,B.i,0,B.p),B.f,i,i,new A.p(B.dA,i,new A.bE(k,k,k,k),new A.bc(r,r,r,r),i,i,B.m),i,i,i,B.cz,B.bg,i,i,i))}B.d.u(s,u)}s.push(B.az)
s.push(A.at(C.uQ("Back to the games",new C.bWz(j),B.d0,B.k1,D.fP),i,i,i))
return new C.u1("Village School",A.ci(s,i,i,B.bR,i,i,B.ah,!1),B.fi,i)}}
C.bwF.prototype={
a5(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.b,d=e.qz$.a
a0.xR(e.f.NU(a1))
w=C.htm(a1)
v=a0.c
J.bs(v.save())
v.translate(w.a,w.b)
a0.bU(0,w.c)
if(e.Q){u=e.gqS()
t=u.d<u.c.length}else t=!1
for(s=0;s<2;++s){u=D.d4c[s]-6
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=D.He.gp(0)
a0.aF(new A.a5(u,340,u+12,450),r)}u=A.bx(D.ac4.ct(10),B.im)
$.U()
r=A.M()
r.r=D.Cx.gp(0)
a0.aq(u,r)
r=A.bx(D.ac4,B.iF)
u=A.M()
u.san(A.jV(new A.m(30,96),new A.m(420,346),D.dqk,f,B.w,f))
a0.aq(r,u)
q=new A.e8()
q.cW(2)
for(p=0;p<18;++p){u=q.ai()
r=q.ai()
o=q.ai()
o=A.c1(new A.m(30+u*390,96+r*250),8+q.ai()*14,30+o*60)
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=B.c.j(0.025).gp(0)
a0.c5(o,r)}u=A.M()
u.r=I.alG.gp(0)
a0.aF(new A.a5(30,354,420,362),u)
u=A.M()
u.r=B.aT.gp(0)
a0.aF(D.fvq,u)
u=A.M()
u.r=B.bO.gp(0)
a0.aF(D.fvu,u)
u=A.bx(D.fvk,B.hv)
r=A.M()
r.r=D.a0m.gp(0)
a0.aq(u,r)
n=B.h.D((d-e.ax)/0.7,0,1)
if(e.Q){u=e.gqS().gbql(0)
m=A.h2(f,B.cK,f,7,f,A.cX(f,f,f,f,f,f,f,f,f,D.h1s,u+(t?"|":"")),B.a8,B.ca,f,B.e6,B.cb)
m.nO(346)
J.bs(v.save())
u=A.hF(D.ac4)
r=$.le()
v.clipRect(u,r[1],!0)
u=n<1
if(u&&e.w.length>e.x)v.clipRect(A.hF(new A.a5(30+390*n,96,420,346)),r[1],!0)
m.a5(a0,new A.m(52,118))
v.restore()
if(n>0&&u){u=30+390*n-20
r=126+40*Math.sin(n*9)
r=A.bx(new A.a5(u,r,u+40,r+90),B.h6)
u=A.M()
u.r=D.bBb.gp(0)
a0.aq(r,u)}}else{m=A.h2(f,B.cK,f,f,f,D.fLY,B.K,B.ca,f,B.e6,B.cb)
m.nO(340)
m.a5(a0,new A.m(55,176))}if(t)for(u=d*1.2,r=d*3,p=0;p<8;++p){l=B.h.F(u+p/8,1)
o=B.n.F(e.gqS().d*9,310)
k=Math.sin(p+r)
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=B.c.j(0.7*(1-l)).gp(0)
a0.P(new A.m(70+o+k*6,166+l*70),1.6,j)}u=e.ghp(0).gAe()
i=(u==null?f:u.c)===D.p5?1:0
h=d<e.ay
g=A.a([new A.y(470,new C.fjs(d,a0,i,t,h,D.eGu)),new A.y(520,new C.fjt(a0,d,t)),new A.y(575,new C.fju(a0,d,t)),new A.y(585,new C.fjv(this,a0,d,t)),new A.y(615,new C.fjw(this,t,a0,d,h))],x.E)
B.d.aZ(g,new C.fjx())
for(s=0;s<5;++s)g[s].b.$0()
v.restore()},
ch1(d,e){var w,v,u,t,s,r,q,p=$.U(),o=A.a([],x.v),n=new A.aK(p.r,B.ak,null,null,o)
for(p=d.a,w=d.b,v=e*0.45,u=0;u<10;++u){t=-1.5707963267948966+u*3.141592653589793/5
s=(u&1)===0?e:v
r=p+Math.cos(t)*s
q=w+Math.sin(t)*s
if(u===0){r=new A.b_(r,q)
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
C.ao0.prototype={
R(){return new C.ao1(new C.aoc(),A.S(x.S,x.i),new A.eN(0,$.ay()),$,0,null,null)},
gd6(){return this.d}}
C.ao1.prototype={
gkY(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hXQ(w.c,w.e)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
gjc(){var w=this.z
return w===$?this.z=this.GK(0):w},
gaOE(){var w,v,u,t,s=this,r=s.Q
if(r===$){w=A.a([],x.n)
v=0
for(;;){r=s.z
if(r===$){r=s.z=s.GK(0)
u=r}else u=r
if(!(v<r.length))break
t=B.d.c6(u,v)
r=s.z
w.push(450*(t+0.5)/(r===$?s.z=s.GK(0):r).length);++v}s.Q=w
r=w}return r},
GK(d){var w,v,u,t,s=this.gkY()
if(d>=s.length)return A.a([],x.t)
w=s[d].d.length
s=J.e4(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=new A.e8()
u.cW(this.a.e+d*7)
B.d.e_(s,u)
if(w>1){u=A.a([],x.t)
for(v=0;v<w;++v)u.push(s[v]===v?1:0)
u=B.d.eL(u,new C.bWl())===w}else u=!1
if(u){t=s[0]
s[0]=s[1]
s[1]=t}return s},
Y(){this.a4()
this.au0()},
t(){var w,v=this
v.e.t()
w=v.Nk$
w===$&&A.d()
w.t()
w=v.qz$
w.W$=$.ay()
w.V$=0
v.bA8()},
atu(d){var w,v,u,t,s,r=this,q=r.gjc().length
for(w=d*9,v=0;v<q;++v){u=r.z
t=B.d.c6(u===$?r.z=r.GK(0):u,v)
s=r.gaOE()
s[v]=s[v]+(450*(t+0.5)/q-r.gaOE()[v])*Math.min(1,w)}},
d7U(d){var w,v=this
if(v.at||v.ay||d<0||d>=v.gjc().length)return
w=v.y
if(w===-1){v.l(new C.bWw(v,d))
return}if(w===d){v.l(new C.bWx(v))
return}v.l(new C.bWy(v,B.d.c6(v.gjc(),v.y),d,B.d.c6(v.gjc(),d)))},
cSz(d){var w,v,u,t,s=this
if(s.at||s.ay)return
w=A.a([],x.f7)
v=0
for(;;){u=s.z
if(!(v<(u===$?s.z=s.GK(0):u).length))break
t=s.gkY()[s.f]
u=s.z
w.push(t.e[(u===$?s.z=s.GK(0):u)[v]]===v);++v}s.l(new C.bWr(s,B.d.cE(w,new C.bWs())))},
kT(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$kT=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.f
q=t.gkY().length
w=r+1>=q?3:4
break
case 3:r=t.r
q=r===q?15:0
s=r*10+q
t.l(new C.bWt(t,s))
w=5
return A.b(C.Cf(t.a.d,s),$async$kT)
case 5:t.x=f
q=t.a
w=6
return A.b(C.Cg(q.d,q.c.a,"lineup",t.r*10),$async$kT)
case 6:t.ch=f
if(t.c!=null)t.l(new C.bWu())
w=1
break
case 4:t.l(new C.bWv(t))
case 1:return A.h(u,v)}})
return A.i($async$kT,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.ay){w=A.at(A.c(""+l.r+" of "+l.gkY().length+" lines right",k,k,k,k,k,k,B.qI,k,k,k),k,k,k)
v=l.w
u=l.x
if(u===0)u=v
return new C.u1("Line Up",A.ci(A.a([D.ai1,w,B.aN,new C.J3(v,u,l.ch,k),B.aN,A.at(C.uQ("Back to the games",new C.bWn(d),B.d0,B.k1,D.fP),k,k,k)],x.p),k,k,B.ad,k,k,B.ah,!1),B.fi,k)}w=A.a([],x.t)
for(t=0;v=l.gkY(),t<v[l.f].d.length;++t)w.push(t)
B.d.aZ(w,new C.bWo(l))
u=A.bS(0,A.cg(new C.bWp(l)),0,0,0)
s=l.f
r=A.c("Round "+(s+1)+" of "+v.length,k,k,k,k,k,k,D.b_i,k,k,k)
s=v[s]
q=x.p
s=A.ao(k,A.w(A.a([r,A.c(s.a,k,k,k,k,k,k,D.fUE,B.K,k,k),A.c(s.b,k,k,k,k,k,k,D.fWX,B.K,k,k)],q),B.l,k,B.e,B.i,0,B.p),k,k,12,12,4,k)
r=A.a([],q)
if(l.at){p=B.v.j(0.7)
o=A.o(16)
n=l.ax
m=A.K(n?D.m_:G.nR,B.r,2)
r.push(A.q(k,A.c(n?"Yes! That is the right line. The whole village cheers.":"Not quite. The right line is: "+new A.O(w,new C.bWq(l),x.cM).aK(0,", then ")+".",k,k,k,k,k,k,D.fZ9,k,k,k),B.f,k,k,new A.p(p,k,m,o,k,k,B.m),k,k,k,B.d2,B.bg,k,k,1/0))}if(!l.at)r.push(C.uQ("That is my line!",l.gcSy(l),B.d0,B.h3,D.fP))
else{w=l.f+1>=v.length?"See my result":"Next family"
r.push(C.uQ(w,l.gqL(l),B.d0,B.jI,D.fP))}return new C.u1("Line Up",new A.am(B.a0,k,B.ac,B.t,A.a([u,s,A.ao(12,A.w(r,B.l,k,B.e,B.P,0,B.p),k,k,12,12,k,k)],q),k),B.fi,k)}}
C.bmY.prototype={
a5(c7,c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=this.b,c6=c5.qz$.a
c7.xR(c5.e.NU(c8))
w=C.htm(c8)
v=c7.c
J.bs(v.save())
v.translate(w.a,w.b)
c7.bU(0,w.c)
u=c5.gjc().length
t=$.U().r
s=x.v
r=new A.aK(t,B.ak,c4,c4,A.a([],s))
r.E(new A.b_(10,470))
r.E(new A.co(225,500,440,470))
q=A.M()
q.r=D.a0m.gp(0)
q.b=B.af
q.c=4
c7.ae(r,q)
for(q=c6*3,p=0;p<12;++p){o=30+p*36
n=470+30*Math.sin(3.141592653589793*(o-10)/430)*0.95
m=Math.sin(q+p)
l=A.a([],s)
k=new A.aK(t,B.ak,c4,c4,l)
l.push(new A.b_(o,n))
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
c7.ae(k,m)}this.b4y(c7,"OLDEST",D.eHs,B.d0)
this.b4y(c7,"YOUNGEST",D.eGV,B.bf)
t=A.bx(D.fve,B.h6)
s=A.M()
s.r=D.He.gp(0)
c7.aq(t,s)
s=A.bx(D.fvd,B.iF)
t=A.M()
t.r=D.Cx.gp(0)
c7.aq(s,t)
i=c6<c5.CW
h=c6<c5.cx
g=u>=5?0.92:1.12
t=A.a([],x.t)
for(f=0;f<u;++f)t.push(f)
B.d.aZ(t,new C.dyU())
for(s=t.length,q=440/u-8,m=c6*10,l=!i,k=c5.as,j=c6*9,e=c6*8,d=c6*12,a0=0;a0<t.length;t.length===s||(0,A.I)(t),++a0){f=t[a0]
a1=c5.z
a2=B.d.c6(a1===$?c5.z=c5.GK(0):a1,f)
o=c5.gaOE()[f]
a3=c5.y===f
a4=a3?Math.abs(Math.sin(j))*10:0
a5=k.h(0,f)
if(a5!=null&&c6<a5)a4+=Math.sin((1-(a5-c6)/0.5)*3.141592653589793)*14
a6=c5.at&&c5.gkY()[c5.f].e[f]===a2
a7=c5.at&&!c5.ax&&!a6
a8=c5.gkY()
a9=a8[c5.f].c
b0=a9.length>f?a9[f]:f
if(l)b1=c5.at&&a6
else b1=!0
b2=Math.max(0,Math.sin(m+f))
if(a3){$.U()
a9=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a9.r=B.d0.j(0.22+0.1*Math.sin(e)).gp(0)
c7.P(new A.m(o,520),54,a9)}a9=D.duu[B.n.F(b0,6)]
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
else b9=a3?D.eJz:c4
if(b1)c0=new A.m(3+b2*8,-56)
else if(h&&a7)c0=D.aPI
else c0=a3?new A.m(30,-104+Math.sin(e)*5):c4
C.TC(c7,new A.m(o,612),b8,b5,(225-o)/225*0.5,-0.3,b9,c0,D.KR,a9,b4,0,g,b3,b6,c6,b7)
a8=a8[c5.f].d[f]
c1=new A.iV(new A.eI(a8,c4,c4,B.cW,c4,c4,c4,c4,c4,c4,D.fSh),B.a8,B.ca,new A.k4(1),"\u2026",c4,1,c4,B.cb,c4,B.cK)
c1.nO(q)
c2=A.bx(A.c1(new A.m(o,650),24,c1.b.c+16),B.h6)
$.U()
a8=new A.ar(B.V,B.S,B.X,B.Y,B.W)
if(a6)a9=B.iQ
else a9=a7?B.tD:D.r6
a8.r=a9.gp(0)
c7.aq(c2,a8)
a8=new A.ar(B.V,B.S,B.X,B.Y,B.W)
if(a6)a9=D.m_
else a9=a7?G.nR:D.lZ
a8.r=a9.gp(0)
a8.b=B.af
a8.c=2
c7.aq(c2,a8)
a8=c1.b
a9=a8.c
a8=a8.a.c
c1.a5(c7,new A.m(o-a9/2,650-a8.gb5(a8)/2))
c3=new A.iV(new A.eI(""+(a2+1),c4,c4,B.cW,c4,c4,c4,c4,c4,c4,D.fSB),B.a8,B.ca,new A.k4(1),c4,c4,c4,c4,B.cb,c4,B.cK)
c3.eO()
c3.a5(c7,new A.m(o-c3.b.c/2,668))}if(i)for(c5=c6*2,t=c6*120,s=c6*4,p=0;p<26;++p){o=B.h.F(p*53+Math.sin(c5+p)*20,450)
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
b4y(d,e,f,g){var w,v,u=null,t=A.h2(u,B.cK,u,u,u,A.cX(u,u,u,u,u,u,u,u,u,A.l(u,u,g,u,u,u,u,u,u,u,u,13,u,u,B.u,u,u,!0,u,2,u,u,u,I.Ey,u,u),e),B.a8,B.ca,u,B.e6,B.cb)
t.eO()
w=t.b
v=w.c
w=w.a.c
t.a5(d,f.aI(0,new A.m(v/2,w.gb5(w)/2)))},
aE(d){return!1}}
C.a3w.prototype={
a9(){return"_Trip."+this.b}}
C.anX.prototype={
R(){return new C.anY(D.Zb,new A.eN(0,$.ay()),$,0,null,null)},
gd6(){return this.d}}
C.anY.prototype={
gEu(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bI3(w.c,8,w.e,!1)
u.d!==$&&A.bF()
u.d=v
t=v}return t},
ghp(d){var w,v=this,u=v.e
if(u===$){w=C.NN(v.a.c)
v.e!==$&&A.bF()
v.e=w
u=w}return u},
gqS(){var w=this.f
return w===$?this.f=new C.aNp(new C.bW7(this)):w},
gVs(){var w=this.ghp(0)
return w.gAe()==null?"Grandma":B.a.i(w.gAe().b)},
Y(){this.a4()
this.au0()},
t(){var w,v=this
v.gqS().t()
w=v.Nk$
w===$&&A.d()
w.t()
w=v.qz$
w.W$=$.ay()
w.V$=0
v.bA7()},
atu(d){var w,v,u,t=this
if(t.r!==D.afR)return
w=B.dS.aC(0,B.h.D((t.cy+=d)/t.db,0,1))
v=t.cx
t.CW=v+520*w
if(t.cy>=t.db){t.CW=v+520
v=t.w
u=t.gEu()
if(v+1>=u.length){t.r=D.afS
t.Yv()}else{++t.w
t.ay=!1
t.r=D.Zc
t.gqS().Xy(u[t.w].a)}if(t.c!=null)t.l(new C.bW5())}},
Yv(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$Yv=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.gqS().Xy("Karibu! Welcome home, my child. You answered every stop, and the whole family is proud of you. Come, sit, the food is ready.")
t=u.x
s=u.gEu().length
r=C.bKn(t,u.z,s)
u.as=r
w=2
return A.b(C.Cf(u.a.d,r),$async$Yv)
case 2:u.at=e
s=u.a
w=3
return A.b(C.Cg(s.d,s.c.a,"journey",u.x*10),$async$Yv)
case 3:u.ch=e
if(u.c!=null)u.l(new C.bW_())
return A.h(null,v)}})
return A.i($async$Yv,v)},
bvi(){this.aXu()},
aXu(){var w=this
w.cx=w.CW
w.cy=0
w.db=w.ay?3.4:2.6
w.r=D.afR
if(w.c!=null)w.l(new C.bW0())},
Mv(d){var w,v,u,t,s=this
if(s.r!==D.Zc)return
w=s.gEu()
v=d===w[s.w].c
if(v){++s.x
u=++s.y
s.z=Math.max(s.z,u)}else{s.y=0
s.ay=!0}s.l(new C.bW4(s,d,v))
u=s.gqS()
t=s.w
u.Xy(v?"Hongera! "+w[t].d+" Beep beep, off you go!":"Pole, the tyre is flat! Listen: "+w[t].d+" We will limp on slowly.")},
cXP(){if(this.r!==D.C5)return
this.aXu()},
C(d){var w,v,u,t=this,s=null,r=A.bS(0,new A.dW(A.b5(s,s,s,new C.bmn(t,t.qz$),B.aA),s),0,0,0),q=x.p,p=A.a([],q)
for(w=0;w<=t.gEu().length;++w){v=t.w
if(w<v||t.r===D.afS)v=B.d0
else v=w===v?B.c:B.aS
u=new A.aO(4,4)
p.push(new A.bu(1,B.b9,A.q(s,s,B.f,s,s,new A.p(v,s,s,new A.bc(u,u,u,u),s,s,B.m),s,7,s,B.xl,s,s,s,s),s))}p.push(B.b6)
p.push(D.hco)
return new C.u1("Safari Journey",new A.am(B.a0,s,B.ac,B.t,A.a([r,A.ao(s,A.A(p,B.l,s,B.e,B.i,0,s,s),s,s,12,12,2,s),A.ao(10,t.cre(),s,s,10,10,s,s)],q),s),B.fi,s)},
cre(){var w,v,u,t,s,r,q,p,o=this,n=null,m=new C.bW3(o),l=D.r6.j(0.96),k=A.o(22),j=A.K(B.d0,B.r,3)
switch(o.r.a){case 0:w=A.w(A.a([A.c("A long drive to the village of Elder "+o.gVs()+". At every stop a villager asks you something about the family. Answer well and the bus flies. Get it wrong and a tyre goes flat!",n,n,n,n,n,n,D.b_g,B.K,n,n),B.T,C.uQ("Start the journey",o.gbvh(),B.d0,D.bWf,D.fP)],x.p),B.l,n,B.e,B.P,0,B.p)
break
case 3:w=D.bhI
break
case 1:w=o.w
v=o.gEu()
w=m.$1("Stop "+(w+1)+" of "+v.length+" \xb7 a villager asks")
u=x.p
t=A.a([],u)
for(s=0;r=v[o.w].b,s<r.length;++s){q=new A.aO(14,14)
p=new A.ax(D.lZ,2.5,B.r,-1)
t.push(A.aA(n,A.q(n,A.c(r[s],n,n,n,n,n,n,D.aZz,B.K,n,n),B.f,n,D.ahg,new A.p(D.amT,n,new A.bE(p,p,p,p),new A.bc(q,q,q,q),n,n,B.m),n,n,n,n,B.xg,n,n,n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.bW1(o,s),n,n,n,n,n,n,!1,B.a4))}w=A.w(A.a([w,B.N,A.bV(B.bF,t,B.bp,n,8,8)],u),B.B,n,B.e,B.P,0,B.p)
break
case 2:w=m.$1(o.ax?"The villager cheers":"A flat tyre!")
v=o.w+1>=o.gEu().length?"Drive home":"Drive on"
v=A.w(A.a([w,B.N,new A.bK(B.a9,n,n,C.uQ(v,o.gcXO(),B.d0,B.jI,D.fP),n)],x.p),B.B,n,B.e,B.P,0,B.p)
w=v
break
case 4:w=A.a([m.$1("Elder "+o.gVs()),B.N,A.c(""+o.x+" of "+o.gEu().length+" right  \xb7  +"+o.as+" \u2b50",n,n,n,n,n,n,D.aZS,n,n,n)],x.p)
v=o.at
if(v>0){v=C.aTA(v)
u=C.aTA(o.at)
t=o.at
r=o.ch?" \xb7 \ud83c\udfc6 new record!":""
w.push(A.c(v.b+" "+u.a+" \xb7 "+t+" stars"+r,n,n,n,n,n,n,D.ae9,n,n,n))}w.push(B.N)
w.push(A.at(C.uQ("Back to the games",new C.bW2(o),B.d0,B.k1,D.fP),n,n,n))
w=A.w(w,B.B,n,B.e,B.P,0,B.p)
break
default:w=n}return A.q(n,w,B.f,n,n,new A.p(l,n,j,k,D.aGK,n,B.m),n,n,n,n,B.bg,n,n,n)}}
C.bmn.prototype={
a5(d3,d4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=this.b,c5=c4.qz$.a,c6=d4.a,c7=d4.b,c8=c4.CW,c9=c4.gEu(),d0=B.h.D(c8/(520*(c9.length+1)),0,1),d1=c4.r===D.afR,d2=c7*0.5
c8=A.ap(D.bmz,D.bxp,d0)
c8.toString
w=A.ap(D.a_y,G.akq,d0)
w.toString
v=A.ap(B.v0,D.bvJ,d0)
v.toString
$.U()
u=A.M()
t=x.O
u.san(A.jV(B.J,new A.m(0,d2),A.a([c8,w,v],t),G.a6A,B.w,c3))
d3.aF(new A.a5(0,0,0+c6,0+c7),u)
s=new A.m(c6*(0.15+0.7*d0),d2*(0.28+0.45*d0*d0))
u=A.M()
u.san(A.wF(s,60,A.a([D.bw8,B.L],t),c3,B.w,c3,c3,0))
d3.P(s,60,u)
u=A.M()
u.r=B.a_L.gp(0)
d3.P(s,22,u)
for(c8=c5*4,w=c6+240,v=c7*0.06,r=0;r<5;++r){q=B.h.F(r*190-c4.CW*0.06-c8,w)-120
p=v+B.n.F(r,3)*22
for(o=0;o<4;++o){n=D.dLH[o]
$.U()
u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=B.c.j(0.75).gp(0)
d3.P(new A.m(q+n.a,p+n.b),18,u)}}for(w=d0*0.7,v=d2+4,u=d2-16,m=x.v,l=0;l<2;++l){k=$.U()
j=A.a([],m)
i=new A.aK(k.r,B.ak,c3,c3,j)
j.push(new A.b_(0,v))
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
k.r=A.ap(l===0?D.bl6:D.bAz,D.bqf,w).gp(0)
d3.ae(i,k)}for(w=d2+2,r=0;r<8;++r)this.ch2(d3,new A.m(B.h.F(B.h.F(r*300-c4.CW*0.5,2400)+2400,2400)-150,w),(r&1)===0,d0)
$.U()
w=A.M()
v=A.ap(D.am_,D.Ht,d0)
v.toString
w.san(A.jV(new A.m(0,d2),new A.m(0,c7),A.a([v,D.bwa],t),c3,B.w,c3))
d3.aF(new A.a5(0,d2,c6,c7),w)
a0=c7*0.56
a1=c7*0.66
w=A.M()
w.r=D.bpu.gp(0)
d3.aF(new A.a5(0,a0,c6,a1),w)
w=A.M()
w.r=D.bAa.gp(0)
d3.aF(new A.a5(0,a0-3,c6,a0),w)
for(q=-B.h.F(c4.CW,70),w=(a0+a1)/2-2,v=w+4;q<c6;q+=70){u=new A.ar(B.V,B.S,B.X,B.Y,B.W)
u.r=I.Oa.gp(0)
d3.aF(new A.a5(q,w,q+36,v),u)}for(w=a0-6,v=w-36,u=v+36,t=w-34,k=c6*0.62,j=c6+160,h=c5*3,g=c5*6,f=w+40,e=w-20,d=e+20,a2=w-56,a3=a2+56,a4=w-66,a5=a4+20,a6=w-72,r=0;a7=c9.length,r<=a7;r=a8){a8=r+1
q=k+a8*520-c4.CW
if(q<-160||q>j)continue
a7=r===a7
a9=q+40
b0=a9-26
b1=$.U()
b2=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b2.r=D.bkL.gp(0)
d3.aF(new A.a5(b0,v,b0+52,u),b2)
b2=A.a([],m)
b1=new A.aK(b1.r,B.ak,c3,c3,b2)
b2.push(new A.b_(a9-36,t))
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
b0.r=D.byh.gp(0)
d3.ae(b1,b0)
b0=a9-6
b1=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b1.r=D.fP.gp(0)
d3.aF(new A.a5(b0,e,b0+12,d),b1)
b4=q-36
b1=b4-2
b0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b0.r=D.He.gp(0)
d3.aF(new A.a5(b1,a2,b1+4,a3),b0)
b0=b4-30
b5=A.bx(new A.a5(b0,a4,b0+60,a5),B.jM)
b0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b0.r=D.bBH.gp(0)
d3.aq(b5,b0)
b0=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b0.r=D.Cx.gp(0)
b0.b=B.af
b0.c=2
d3.aq(b5,b0)
b6=a7?"HOME":"STOP "+a8
b7=new A.iV(new A.eI(b6,c3,c3,B.cW,c3,c3,c3,c3,c3,c3,D.fQG),B.a8,B.ca,new A.k4(1),c3,c3,c3,c3,B.cb,c3,B.cK)
b7.eO()
b0=b7.b
b1=b0.c
b0=b0.a.c
b7.a5(d3,new A.m(b4-b1/2,a2-b0.gb5(b0)/2))
if(a7)b8=c4.r===D.afS
else if(r===c4.w){b0=c4.r
b0=b0===D.Zc||b0===D.C5
b8=b0}else b8=!1
if(a7){b0=c4.ghp(0).gAe()
b9=(b0==null?c3:b0.c)===D.p5?1:0}else b9=[0,3,6,7,2,1,4,5][B.n.F(r,8)]
b0=c4.gqS()
c0=b0.d<b0.c.length&&b8
c1=b8&&c4.r===D.C5
b0=c0?C.hTD(c5,r):0
if(c1)b1=c4.ax?1:-0.3
else b1=a7&&b8?1:0.4
b2=b8&&c4.r===D.Zc?0.4:0
b3=c1&&c4.ax?0.5:0
if(a7&&b8)a7=new A.m(40,-110+Math.sin(g)*10)
else a7=c0?new A.m(44+Math.sin(h)*8,-66+Math.sin(c8)*10):c3
C.TC(d3,new A.m(q+4,f),0,b2,-0.8,-0.2,c3,a7,new A.m(q-200,w),b9,b0,0,0.85,b1,b3,c5+r,-0.3)}c9=c6*0.28
this.bMy(d3,new A.m(c9,a1-6),c5,d1,d4)
if(d1)for(w=c5*1.6,v=c9-90,u=a1-10,r=0;r<7;++r){c2=B.h.F(w+r/7,1)
$.U()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.bzF.j(0.5*(1-c2)).gp(0)
d3.P(new A.m(v-c2*70,u-c2*18),6+c2*16,t)}if(c4.ay&&c4.r!==D.Zb)for(w=c5*1.2,v=c9+62,u=a1-40,r=0;r<5;++r){c2=B.h.F(w+r/5,1)
t=Math.sin(r+c8)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=B.c.j(0.5*(1-c2)).gp(0)
d3.P(new A.m(v+t*5,u-c2*50),4+c2*10,m)}if(c4.r===D.C5&&c4.ax){b7=A.h2(c3,B.cK,c3,c3,c3,A.cX(c3,c3,c3,c3,c3,c3,c3,c3,c3,A.l(c3,c3,B.d0,c3,c3,c3,c3,c3,c3,c3,c3,24,c3,c3,B.u,c3,c3,!0,c3,c3,c3,c3,c3,A6.JJ,c3,c3),"BEEP BEEP!"),B.a8,B.ca,c3,B.e6,B.cb)
b7.eO()
b7.a5(d3,new A.m(c9-b7.b.c/2+40,a0-96-Math.abs(Math.sin(c5*9))*6))}},
ch2(d,e,f,g){var w,v,u,t,s,r,q,p,o=A.ap(D.bvD,D.boN,g)
o.toString
if(f){w=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
v=e.a
u=e.b
w.E(new A.b_(v-16,u))
t=u-36
s=u-56
w.E(new A.co(v-9,t,v-7,s))
w.E(new A.aq(v+7,s))
w.E(new A.co(v+9,t,v+16,u))
w.E(new A.bA())
t=A.M()
t.r=D.a0U.gp(0)
d.ae(w,t)
for(w=v+0,t=u+-54,s=u+-72,u+=-76,r=0;r<4;++r){q=D.d8r[r]
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=D.a0U.gp(0)
p.c=4
p.d=B.bI
d.ag(new A.m(w,t),new A.m(v+q*24,s),p)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=o.gp(0)
d.P(new A.m(v+q*26,u),10,p)}}else{w=e.a6(0,D.eJw)
$.U()
v=A.M()
v.r=D.bkN.gp(0)
v.c=4
d.ag(e,w,v)
v=A.c1(e.a6(0,D.eJx),16,60)
w=A.M()
w.r=o.gp(0)
d.c5(v,w)}},
bMy(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5?Math.sin(a4*22)*1.6:Math.sin(a4*2)*0.4,d=this.b,a0=d.ay&&d.r!==D.Zb?0.045:0,a1=a2.c
J.bs(a1.save())
a1.translate(a3.a,a3.b+e)
a2.jB(0,a0)
for(w=0;w<2;++w){v=D.dD2[w]
u=d.ay&&d.r!==D.Zb&&v>0
J.bs(a1.save())
a1.translate(v,-4+(u?4:0))
t=u?15:18
$.U()
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.bAq.gp(0)
a2.P(B.J,t,s)
a1.rotate(d.CW/18*180/3.141592653589793,0,0)
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.bsn.gp(0)
a2.P(B.J,9,s)
for(r=0;r<4;++r){t=r*3.141592653589793/2
s=Math.cos(t)
t=Math.sin(t)
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=B.bl.gp(0)
q.c=2
a2.ag(B.J,new A.m(s*9,t*9),q)}a1.restore()}p=A.ro(D.fvD,B.h6,B.h6,B.ib,B.hV)
$.U()
t=A.M()
t.san(A.jV(D.eFA,B.aaY,D.drN,G.a6A,B.w,f))
a2.aq(p,t)
for(o=0;o<20;++o){t=-100+o*10
s=new A.ar(B.V,B.S,B.X,B.Y,B.W)
s.r=D.dl9[B.n.F(o,4)].gp(0)
a2.aF(new A.a5(t,-26,t+10,-19),s)}n=d.r===D.C5&&d.ax
m=[2,3,4,5]
for(t=a4*10,o=0;o<4;++o){s=-88+o*38
q=s+32
l=new A.a5(s,-66,q,-36)
J.bs(a1.save())
a1.clipRRect(A.np(A.bx(l,B.ps)),$.n0(),!0)
k=new A.ar(B.V,B.S,B.X,B.Y,B.W)
k.r=D.a_y.gp(0)
a2.aF(l,k)
k=m[o]
j=n?1:0.35
i=n?0.5:0
h=d.ay&&d.r===D.C5?1:0
g=n?Math.max(0,Math.sin(t+o))*6:0
C.TC(a2,new A.m(s+(q-s)/2,-10),g,h,0.5,-0.2,f,f,D.aPz,k,i,0,0.4,j,0,a4,0)
a1.restore()
j=A.bx(l,B.ps)
i=new A.ar(B.V,B.S,B.X,B.Y,B.W)
i.r=D.amV.gp(0)
i.b=B.af
i.c=2
a2.aq(j,i)}d=A.bx(D.Ww,B.ps)
t=A.M()
t.r=D.a_y.gp(0)
a2.aq(d,t)
J.bs(a1.save())
a1.clipRRect(A.np(A.bx(D.Ww,B.ps)),$.n0(),!0)
C.TC(a2,new A.m(D.Ww.gbE().a,-10),0,0,0.7,-0.1,f,f,D.aPz,6,0,0,0.4,0.5,0,a4,0)
a1.restore()
t=A.bx(D.Ww,B.ps)
d=A.M()
d.r=D.amV.gp(0)
d.b=B.af
d.c=2
a2.aq(t,d)
d=A.M()
d.r=Aq.CY.gp(0)
a2.P(D.eHI,4,d)
d=A.M()
d.r=D.He.gp(0)
a2.aF(D.fwM,d)
for(w=0;w<3;++w){v=D.dD4[w]
d=A.bx(new A.a5(v,-96,v+28,-79),B.jM)
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
t.r=D.Ht.gp(0)
a2.aq(d,t)}a1.restore()},
aE(d){return!1}}
C.aDU.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
C.bjU.prototype={}
C.aDW.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
C.bjV.prototype={}
C.aDX.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
C.bjW.prototype={}
C.a87.prototype={
C(d){var w=null
return new A.a4(1/0,this.c,A.b5(w,w,w,new C.bmu(w),B.aA),w)}}
C.bmu.prototype={
a5(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a0.b,e=f*1.1
for(w=a0.a,v=e+0.5,u=0+f,t=e*0.15,s=f/2,r=e/2,q=f*0.8,p=e*0.85,o=x.v,f*=0.2,n=0,m=0;m<w;m+=e){l=D.dAQ[B.n.F(n,6)]
k=$.U()
j=new A.ar(B.V,B.S,B.X,B.Y,B.W)
j.r=l.gp(0)
d.aF(new A.a5(m,0,m+v,u),j)
if(B.n.F(n,3)===0){j=A.a([],o)
i=new A.aK(k.r,B.ak,null,null,j)
k=m+r
j.push(new A.b_(k,f))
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
C.u1.prototype={
C(d){var w=null,v=x.p,u=A.a([A.aI(w,w,w,w,B.RN,w,w,w,new C.bVZ(d),w,w,w,w,w,w),A.E(A.c(this.c,w,1,B.a2,w,w,w,D.fNS,w,w,w),1)],v)
B.d.u(u,this.e)
return A.c6(w,D.a_i,A.q(w,A.bn(!0,A.w(A.a([D.cbu,new A.C(D.bMS,A.A(u,B.l,w,B.e,B.i,0,w,w),w),A.E(this.d,1)],v),B.l,w,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),B.f,w,w,D.bcX,w,w,w,w,w,w,w,w),w,!1,!1,w,w)}}
C.J3.prototype={
C(d){var w=null,v=this.d,u=C.aTA(v),t=C.iDC(v),s=B.c.j(0.08),r=A.o(18),q=A.K(B.d0.j(0.6),B.r,1.5),p=A.a([A.c("+"+this.c+" \u2b50 Family Stars",w,w,w,w,w,w,D.fQr,w,w,w)],x.p)
if(this.e)p.push(D.eM2)
p.push(B.aj)
p.push(A.c(u.b+" "+u.a+"  \xb7  "+v+" stars",w,w,w,w,w,w,B.h8,w,w,w))
if(t!=null)p.push(new A.C(B.rn,A.c(""+(t.c-v)+" more stars for "+t.b+" "+t.a,w,w,w,w,w,w,B.BJ,w,w,w),w))
return A.q(w,A.w(p,B.l,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(s,w,q,r,w,w,B.m),w,w,w,w,B.bE,w,w,w)}}
C.Xm.prototype={
R(){return new C.bpk(A.S(x.N,x.S),B.n.F(Date.now(),1e5))},
d3Q(d){return this.f.$1(d)},
ge8(){return this.d}}
C.bpk.prototype={
gUq(){var w=this.d
return w===$?this.d=this.a.c:w},
Y(){this.a4()
this.QV()},
QV(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$QV=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.bWK(u.a.d),$async$QV)
case 2:n=e
t=u.f,s=0
case 3:if(!(s<8)){w=5
break}r=D.dpE[s]
q=u.a
p=q.d
o=u.d
m=t
l=r
w=6
return A.b(C.bWJ(p,(o===$?u.d=q.c:o).a,r),$async$QV)
case 6:m.n(0,l,e)
case 4:++s
w=3
break
case 5:if(u.c!=null)u.l(new C.e9E(u,n))
return A.h(null,v)}})
return A.i($async$QV,v)},
v5(d){return this.cuo(d)},
cuo(d){var w=0,v=A.j(x.H),u=this,t
var $async$v5=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.a6(t,!1).c8(A.e5(new C.e9F(d),!1,null,x.H)),$async$v5)
case 2:u.r=B.n.F(Date.now(),1e5)
if(u.c!=null)u.QV()
return A.h(null,v)}})
return A.i($async$v5,v)},
gba1(){var w,v,u,t=C.NN(this.gUq()),s=A.a([],x.s)
for(w=t.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)s.push(B.a.i(w[u].b))
return s},
a4x(d){return this.cBJ(d)},
cBJ(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a4x=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=A.a([],x.Y)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s)r.push(d[s].ak())
w=2
return A.b(u.a.d3Q(r),$async$a4x)
case 2:if(u.c!=null)u.l(new C.e9G(u,r))
return A.h(null,v)}})
return A.i($async$a4x,v)},
Qd(d){return this.bVx(d)},
bVx(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Qd=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=C.hvQ(t.gUq())
if(d==null){s=Date.now()
r=A.a([],x.b)
q=new C.Nv("g"+s,"",r)}else q=d
s=t.c
s.toString
r=x.fH
w=3
return A.b(A.a6(s,!1).c8(A.e5(new C.e9C(q),!1,null,r)),$async$Qd)
case 3:p=f
if(p==null){w=1
break}s=A.a([],x.c)
for(o=j.length,n=p.a,m=0;m<j.length;j.length===o||(0,A.I)(j),++m){l=j[m]
if(l.a!==n)s.push(l)}k=B.d.bn(j,new C.e9D(p))
o=s.length
B.d.ck(s,k<0?o:Math.min(k,o),p)
w=4
return A.b(t.a4x(A.cD(s,0,A.dv(2,"count",x.S),r).d7(0)),$async$Qd)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Qd,v)},
Zr(d,e){return this.bT5(0,e)},
bT5(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o
var $async$Zr=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=u.c
o.toString
w=4
return A.b(A.cf(null,null,!0,null,new C.e9B(e),o,null,!0,!0,x.y),$async$Zr)
case 4:w=g===!0?2:3
break
case 2:o=A.a([],x.c)
for(t=C.hvQ(u.gUq()),s=t.length,r=e.a,q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
if(p.a!==r)o.push(p)}w=5
return A.b(u.a4x(o),$async$Zr)
case 5:case 3:return A.h(null,v)}})
return A.i($async$Zr,v)},
aci(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=h==null,n=o?new C.e9y(this,j):h
o=o?0.55:1
w=A.ap(g,B.v,0.45)
w.toString
w=A.a([g,w],x.O)
v=A.o(20)
u=A.K(B.aS,B.r,1)
t=A.a([new A.ac(0,B.G,g.j(0.35),B.cC,12)],x.V)
s=x.p
r=A.a([A.c(d,p,p,p,p,p,p,B.Xl,p,p,p),B.aX],s)
q=A.o(10)
r.push(A.q(p,A.c(i,p,p,p,p,p,p,D.fOM,p,p,p),B.f,p,p,new A.p(B.i2,p,p,q,p,p,B.m),p,p,p,p,B.zN,p,p,p))
return A.aA(p,A.d4(A.q(p,A.w(A.a([A.A(r,B.l,p,B.e,B.i,0,p,p),B.aX,A.c(e,p,2,p,p,p,p,D.fWQ,p,p,p),B.cR,A.c(f,p,3,B.a2,p,p,p,D.fPw,p,p,p)],s),B.B,p,B.e,B.i,0,B.p),B.f,p,p,new A.p(p,p,u,v,t,new A.a7(B.ax,B.aC,B.w,w,p,p),B.m),p,p,p,p,B.zD,p,p,p),o),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,!1,B.a4)},
YV(d,e,f,g,h,i){return this.aci(d,e,f,g,h,i,null)},
C(a2){var w,v,u,t,s=this,r=null,q=C.NN(s.gUq()),p=s.gUq(),o=C.aTA(s.e),n=C.hvQ(p),m=s.a.e&&J.ab(p.z)<2,l=new C.e9H(s),k=C.hXQ(p,1).length,j=C.hY0(p,1).length,i=C.hYW(p,1).length,h=B.c.j(0.07),g=A.o(20),f=A.K(B.d0.j(0.5),B.r,1),e=A.c(o.b,r,r,r,r,r,r,K.adX,r,r,r),d=A.c(o.a,r,r,r,r,r,r,D.fUf,r,r,r),a0=q.b.length,a1=x.p
g=A.q(r,A.A(A.a([e,B.bb,A.E(A.w(A.a([d,A.c(a0>=3?"The games are made from the "+a0+" people in this tree.":"Add at least 3 people to the tree for games about your own family. Until then the elders teach culture.",r,r,r,r,r,r,B.XC,r,r,r)],a1),B.B,r,B.e,B.i,0,B.p),1),A.w(A.a([A.c(""+s.e,r,r,r,r,r,r,B.qI,r,r,r),D.hiK],a1),B.l,r,B.e,B.i,0,B.p)],a1),B.l,r,B.e,B.i,0,r,r),B.f,r,r,new A.p(h,r,f,g,r,r,B.m),r,r,r,r,B.bE,r,r,r)
f=s.YV("\ud83c\udfaf","Family Kahoot","Race the clock. Answer fast, keep a streak, climb the podium against your family.",B.aB,new C.e9I(s,p),l.$1("kahoot"))
h=s.YV("\ud83d\udd25","Fireside Stories","Sit by the fire in the village. The elder teaches, the children answer.",D.lZ,new C.e9J(s,p),l.$1("fire"))
a0=s.YV("\ud83e\uddfa","Calabash Catch","Gourds with the answers fall from the baobab. Slide the basket under the right one!",B.vd,new C.e9K(s,p),l.$1("catch"))
j=j!==0?new C.e9N(s,p):r
j=s.aci("\ud83c\udf31","Plant the Tree","Drag the children onto the branches under their parent and watch the tree grow.",B.i_,j,l.$1("plant"),"Add a parent with two children, and one more person.")
i=i!==0?new C.e9O(s,p):r
i=s.aci("\ud83c\udfad","Who Am I?","A shadow turns into a face as the clues come. Who is hiding in it?",B.lY,i,l.$1("who"),"Add at least 3 people with some facts about them (parents, jobs, birthplaces).")
e=s.YV("\ud83d\ude8c","Safari Journey","Ride a bus across the savanna to the elder village. A villager asks a question at every stop. A wrong answer is a flat tyre!",B.ex,new C.e9P(s,p),l.$1("journey"))
k=k!==0?new C.e9Q(s,p):r
k=A.a([g,B.aN,D.hmV,B.N,A.ll(0.98,A.a([f,h,a0,j,i,e,s.aci("\ud83c\udf33","Line Up","The family stands under the baobab. Swap them into a line, oldest to youngest.",B.eu,k,l.$1("lineup"),"Add a parent with two children, or a family with more than one generation."),s.YV("\ud83c\udfeb","Village School","Sit with the children while the elder writes the questions on the chalkboard. A real test with a report card.",B.df,new C.e9R(s,p),l.$1("school"))],a1),2,12,12,r,B.e9,!0),B.dg,A.A(A.a([D.bOI,A.c(""+n.length+" of 2",r,r,r,r,r,r,D.fOR,r,r,r)],a1),B.l,r,B.e,B.i,0,r,r),B.N],a1)
for(j=n.length,w=0;i=n.length,w<i;n.length===j||(0,A.I)(n),++w){v=n[w]
i=B.c.j(0.07)
h=new A.aO(18,18)
u=new A.ax(B.aS,1,B.r,-1)
g=B.a.i(v.b)
g=A.a([D.h33,B.bb,new A.bu(1,B.b9,A.w(A.a([A.c(g.length===0?"Untitled game":g,r,1,B.a2,r,r,r,B.hl,r,r,r),A.c(""+v.gas_(0).length+" questions \xb7 Kahoot style",r,r,r,r,r,r,B.BJ,r,r,r)],a1),B.B,r,B.e,B.i,0,B.p),r)],a1)
if(v.gas_(0).length>=2){f=D.m_.j(0.2)
t=new A.ax(D.m_,1,B.r,-1)
g.push(A.aA(r,A.q(r,A.V(B.fU,D.m_,r,r,r,20),B.f,r,r,new A.p(f,r,new A.bE(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e9S(s,v,p),r,r,r,r,r,r,!1,B.a4))}if(s.a.e){f=B.d0.j(0.2)
t=new A.ax(B.d0,1,B.r,-1)
f=A.aA(r,A.q(r,A.V(B.jn,B.d0,r,r,r,20),B.f,r,r,new A.p(f,r,new A.bE(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e9T(s,v),r,r,r,r,r,r,!1,B.a4)
e=B.fs.j(0.2)
t=new A.ax(B.fs,1,B.r,-1)
B.d.u(g,A.a([B.b6,f,B.b6,A.aA(r,A.q(r,A.V(B.es,B.fs,r,r,r,20),B.f,r,r,new A.p(e,r,new A.bE(t,t,t,t),r,r,r,B.a6),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e9U(s,v),r,r,r,r,r,r,!1,B.a4)],a1))}k.push(A.q(r,new A.c_(B.aJ,B.e,B.i,B.l,r,B.p,r,0,g,r),B.f,r,r,new A.p(i,r,new A.bE(u,u,u,u),new A.bc(h,h,h,h),r,r,B.m),r,r,r,B.d2,B.bg,r,r,r))}if(s.a.e){j=m?new C.e9L(s):new C.e9M(a2)
i=A.o(18)
h=A.K(m?B.d0:B.aS,B.r,2)
g=m?B.d0.j(0.12):B.dA
f=m?"\uff0b Make your own game  ("+(2-n.length)+" left)":"Both games are made"
k.push(A.aA(r,A.q(r,A.at(A.c(f,r,r,r,r,r,r,A.l(r,r,m?B.d0:B.aE,r,r,r,r,r,r,r,r,15,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),r,r,r),B.f,r,r,new A.p(g,r,h,i,r,r,B.m),r,r,r,r,B.Pz,r,r,r),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,j,r,r,r,r,r,r,!1,B.a4))}else if(i===0)k.push(D.hnT)
k.push(B.az)
k.push(D.aw6)
return new C.u1("Family Games \xb7 "+p.b,A.ci(k,r,r,D.bIR,r,r,B.ah,!1),B.fi,r)}}
C.a1i.prototype={
a9(){return"_KPhase."+this.b}}
C.anZ.prototype={
R(){return new C.ao_(D.b4x)},
gd6(){return this.e}}
C.ao_.prototype={
t(){var w=this.at
if(w!=null)w.a2(0)
w=this.ax
if(w!=null)w.a2(0)
this.a3()},
h_(d){var w,v=this
v.l(new C.bWj(v))
w=v.at
if(w!=null)w.a2(0)
v.at=A.d3(B.fg,new C.bWk(v))},
aSS(){var w=this,v=w.ax
if(v!=null)v.a2(0)
w.l(new C.bW9(w))
v=w.at
if(v!=null)v.a2(0)
w.at=A.d3(B.fr,new C.bWa(w))},
Mv(d){var w
if(this.d!==D.afm)return
w=this.at
if(w!=null)w.a2(0)
this.b9Y(d)},
b9Y(d){var w,v=this,u={},t=v.a.w[v.e]
u.a=0
if(d===t.c){w=++v.r
v.w=Math.max(v.w,w);++v.x
w=B.h.S(500+500*B.h.D(v.as/t.r,0,1))+100*Math.min(w-1,5)
u.a=w
v.f+=w}else v.r=0
v.l(new C.bWf(u,v,d))
u=v.ax
if(u!=null)u.a2(0)
v.ax=A.cE(B.tL,v.giN(v))},
cR9(d){var w=this
if(w.d!==D.YI)return
if(w.e+1>=w.a.w.length)w.a_e()
else{w.l(new C.bWg(w))
w.aSS()}},
a_e(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$a_e=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=u.ax
if(p!=null)p.a2(0)
p=u.x
t=u.a.w.length
s=C.bKn(p,u.w,t)
u.l(new C.bWc(u,s))
w=2
return A.b(C.Cf(u.a.e,s),$async$a_e)
case 2:r=e
t=u.a
w=3
return A.b(C.Cg(t.e,t.f,t.r,u.f),$async$a_e)
case 3:q=e
if(u.c!=null)u.l(new C.bWd(u,r,q))
return A.h(null,v)}})
return A.i($async$a_e,v)},
cS_(){var w,v,u,t,s=this,r=s.a,q=new A.e8()
q.cW(r.w.length*31+B.a.gZ(r.f))
w=s.a.w.length*900
v=A.a([new A.aV("You",s.f,!0)],x.bd)
r=A.B(s.a.x,x.N)
B.d.e_(r,q)
for(r=A.cD(r,0,A.dv(4,"count",x.S),A.T(r).c),u=r.$ti,r=new A.bQ(r,r.gI(0),u.k("bQ<aj.E>")),u=u.k("aj.E");r.A();){t=r.d
if(t==null)t=u.a(t)
v.push(new A.aV(t,B.h.S(w*(0.35+q.ai()*0.5)),!1))}B.d.aZ(v,new C.bWh())
return v},
C(d){var w,v,u=this,t=null,s=u.a.c,r=u.d
A:{if(D.b4x===r){w=A.a([D.hj8,B.T,A.c(s,t,t,t,t,t,t,B.XK,B.K,t,t)],x.p)
v=u.a.d
if(v.length!==0)w.push(A.c(v,t,t,t,t,t,t,D.fOZ,t,t,t))
w.push(B.az)
w.push(A.c(""+u.a.w.length+" questions. The faster you answer, the more points you win. Keep a streak for a bonus.",t,t,t,t,t,t,B.BN,B.K,t,t))
w.push(B.ee)
w.push(C.uQ("Play",u.gf8(u),B.d0,B.fU,D.fP))
w=A.at(new A.C(B.eA,A.w(w,B.l,t,B.e,B.P,0,B.p),t),t,t,t)
break A}if(D.b4y===r){w=A.at(A.c(""+u.z,t,t,t,t,t,t,D.fXn,t,t,t),t,t,t)
break A}if(D.afm===r||D.YI===r){w=u.cx1()
break A}if(D.b4z===r){w=u.ch3()
break A}w=t}return new C.u1(s,w,B.fi,t)},
cx1(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d===D.YI,h=k.y,g=k.a.w,f=k.e,e=h===g[f].c
h=x.p
g=A.a([A.c(""+(f+1)+"/"+g.length,j,j,j,j,j,j,D.aZo,j,j,j),B.aX],h)
f=k.r
if(f>=2)g.push(A.c("\ud83d\udd25 "+f+" in a row",j,j,j,j,j,j,D.Mb,j,j,j))
g.push(B.ar)
f=A.o(14)
g.push(A.q(j,A.c(""+k.f,j,j,j,j,j,j,B.j_,j,j,j),B.f,j,j,new A.p(B.bz,j,j,f,j,j,B.m),j,j,j,j,A0.Dl,j,j,j))
g=A.A(g,B.l,j,B.e,B.i,0,j,j)
f=A.o(6)
w=i?0:B.h.D(k.as/k.a.w[k.e].r,0,1)
f=A.bv(f,A.jL(B.bz,j,k.as<5?B.fs:B.d0,9,j,w,j),B.ap)
w=A.o(22)
v=A.K(B.d0,B.r,3)
if(i){if(k.y<0)u="Time's up!"
else u=e?"Correct! +"+k.Q:"Not this time"
u=A.w(A.a([A.c(u,j,j,j,j,j,j,A.l(j,j,e?D.m_:G.nR,j,j,j,j,j,j,j,j,24,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.N,A.c(k.a.w[k.e].d,j,j,j,j,j,j,D.fO0,B.K,j,j)],h),B.l,j,B.e,B.P,0,B.p)}else u=A.c(k.a.w[k.e].a,j,j,j,j,j,j,D.fZz,B.K,j,j)
w=A.E(A.q(j,A.at(u,j,j,j),B.f,j,j,new A.p(D.r6,j,v,w,j,j,B.m),j,j,j,j,B.f7,j,j,1/0),3)
v=A.a([],h)
for(u=k.giN(k),t=0;s=k.a.w[k.e],r=s.b,t<r.length;++t){q=i?u:new C.bWe(k,t)
p=i&&t!==s.c&&t!==k.y?0.3:1
o=B.n.F(t,4)
n=D.aGm[o]
m=new A.aO(16,16)
l=new A.ax(i&&t===s.c?B.c:B.L,4,B.r,-1)
r=A.a([A.c(D.aGG[o],j,j,j,j,j,j,D.fQ0,j,j,j),B.ar,new A.bu(1,B.b9,A.c(r[t],j,3,B.a2,j,j,j,D.fOW,j,j,j),j)],h)
if(i&&t===k.a.w[k.e].c)r.push(P.auv)
if(i&&t===k.y&&t!==k.a.w[k.e].c)r.push(D.c30)
v.push(A.aA(j,new A.TT(A.q(j,new A.c_(B.aJ,B.e,B.i,B.l,j,B.p,j,0,r,j),B.f,j,j,new A.p(n,j,new A.bE(l,l,l,l),new A.bc(m,m,m,m),W.aEI,j,B.m),j,j,j,j,B.ez,j,j,j),p,B.b0,B.a3,j,j),B.y,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,q,j,j,j,j,j,j,!1,B.a4))}h=A.a([g,B.aj,f,B.ae,w,B.ae,A.E(A.ll(1.45,v,2,10,10,j,B.e9,!1),4)],h)
if(i)h.push(D.eLf)
return new A.C(B.a2B,A.w(h,B.l,j,B.e,B.i,0,B.p),j)},
ch3(){var w,v,u,t,s,r,q,p=this,o=null,n=p.cS_(),m=x.p,l=A.a([D.bgZ,A.at(A.c(""+p.x+" of "+p.a.w.length+" right",o,o,o,o,o,o,B.qI,o,o,o),o,o,o),A.at(A.c(""+p.f+" points \xb7 best streak "+p.w,o,o,o,o,o,o,D.Xq,o,o,o),o,o,o),B.aN],m)
for(w=0;w<n.length;++w){v=n[w].c?B.d0.j(0.25):B.dA
u=new A.aO(14,14)
t=n[w]
s=t.c
r=new A.ax(s?B.d0:B.bz,1,B.r,-1)
q=A.c(w<3?D.ds4[w]:""+(w+1),o,o,o,o,o,o,B.mi,o,o,o)
s=s?B.u:B.O
l.push(A.q(o,new A.c_(B.aJ,B.e,B.i,B.l,o,B.p,o,0,A.a([new A.a4(34,o,q,o),new A.bu(1,B.b9,A.c(t.a,o,o,o,o,o,o,new A.H(!0,B.c,o,o,o,o,16,s,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o),A.c(""+t.b,o,o,o,o,o,o,B.j_,o,o,o)],m),o),B.f,o,o,new A.p(v,o,new A.bE(r,r,r,r),new A.bc(u,u,u,u),o,o,B.m),o,o,o,B.cz,B.f3,o,o,o))}l.push(B.T)
m=p.ay
v=p.ch
if(v===0)v=m
l.push(new C.J3(m,v,p.CW,o))
l.push(B.aN)
l.push(A.at(C.uQ("Back to the games",new C.bWb(p),B.d0,B.k1,D.fP),o,o,o))
return A.ci(l,o,o,B.f7,o,o,B.ah,!1)}}
C.V1.prototype={
R(){return new C.anW(A.S(x.de,x.er))}}
C.anW.prototype={
gE9(){var w,v=this,u=v.d
if(u===$){w=C.hBY(v.a.c.ak())
v.d!==$&&A.bF()
v.d=w
u=w}return u},
gm8(d){var w,v,u=this,t=u.e
if(t===$){w=u.gE9().b
v=$.ay()
u.e!==$&&A.bF()
t=u.e=new A.au(new A.bd(w,B.bc,B.aP),v)}return t},
ckl(d){return this.f.bY(0,d,new C.bVK(d))},
Y(){this.a4()
var w=this.gE9().c
if(w.length===0)w.push(C.hn_(null,0,20,""))},
t(){var w,v,u=this.gm8(0)
u.W$=$.ay()
u.V$=0
for(u=this.f,u=new A.dy(u,u.r,u.e);u.A();)for(w=J.aL(u.d);w.A();){v=w.gO(w)
v.W$=$.ay()
v.V$=0}this.a3()},
cR_(){if(this.gE9().c.length>=12)return
this.l(new C.bVL(this))},
jE(d){var w,v,u=this,t=u.gE9()
t.b=B.a.i(u.gm8(0).a.a)
w=t.gas_(0)
if(t.b.length===0||w.length<2){u.c.M(x.q).f.T(D.fGW)
return}v=t.c
B.d.a7(v)
B.d.u(v,w)
v=u.c
v.toString
A.a6(v,!1).N(t)},
C(d){var w,v,u=this,t=null,s=new C.bVV(),r=x.p,q=A.a([A.bG(!1,D.h8g,t,t,!0,t,t,t,u.gbu9(u),t,t)],r),p=A.a([D.hnu,B.ae,A.aP(t,B.M,!1,t,!0,B.t,t,A.aQ(),u.gm8(0),t,t,t,t,t,2,s.$1("Name of the game"),B.y,!0,t,!0,t,!1,t,B.am,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.ad,t,t,t,t,t,t,t,t,t,t,t,B.h8,!0,B.a8,t,B.an,t,t,t,t),B.az],r)
for(w=0;v=u.gE9().c.length,w<v;++w)B.d.u(p,A.a([new A.fo(new C.bVU(u,w,s),t)],r))
if(v<12)p.push(A.at(C.uQ("\uff0b Add a question",u.gcQZ(),B.aS,t,B.c),t,t,t))
return new C.u1("Make your game",A.ci(p,t,t,D.bIO,t,t,B.ah,!1),q,t)}}
C.ata.prototype={
R(){return new C.aHw(A.a([],x._))},
by(){return this.r.$0()},
qM(){return this.w.$0()},
ge8(){return this.c}}
C.aHw.prototype={
Y(){var w,v
this.a4()
this.xb()
w=this.a
v=w.c
if(v.length!==0)C.a9S(v,w.e,w.d.w)},
x_(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$x_=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hyR(r,t.e,!1,s.w,new C.ebj(u),null,s),$async$x_)
case 2:w=3
return A.b(u.xb(),$async$x_)
case 3:return A.h(null,v)}})
return A.i($async$x_,v)},
a2E(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a2E=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=u.c
r.toString
t=u.a
s=t.d
w=2
return A.b(C.hyR(r,t.e,!0,s.w,new C.ebi(u),null,s),$async$a2E)
case 2:w=3
return A.b(u.xb(),$async$a2E)
case 3:return A.h(null,v)}})
return A.i($async$a2E,v)},
xb(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$xb=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.BN(q.a.c),$async$xb)
case 7:p=e
if(q.c!=null)n=q.e||J.cM(p)
else n=!1
if(n)q.l(new C.ebl(q,p))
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
return A.b(C.HV(q.a.c).d3(0,B.rh),$async$xb)
case 12:o=e
if(q.c==null){r=[1]
w=10
break}q.l(new C.ebm(q,o))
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
if(q.c!=null&&q.e)q.l(new C.ebn(q))
w=r.pop()
break
case 11:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$xb,v)},
Qz(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Qz=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.c
if(o==null){w=1
break}s=x.q
o.M(s).f.T(D.fGw)
w=3
return A.b(C.HV(t.a.c),$async$Qz)
case 3:r=e
w=4
return A.b(C.hcb(t.a.c,r),$async$Qz)
case 4:q=e
w=5
return A.b(C.HV(t.a.c),$async$Qz)
case 5:p=e
if(t.c==null){w=1
break}t.l(new C.ebh(t,p))
o=t.c.M(s).f
s=A.c(q?"Family trees synced \u2014 "+J.ab(t.d)+" tree(s) on this phone and in the database.":"Could not sync to database. Run supabase/family_trees_table.sql in Supabase, then try again.",null,null,null,null,null,null,null,null,null,null)
o.T(A.b3(null,null,null,q?B.dT:B.d9,null,B.t,null,s,null,B.lE,null,null,null,null,null,null,null,null,null,null))
t.a.qM()
case 1:return A.h(u,v)}})
return A.i($async$Qz,v)},
JF(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$JF=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iMC(l),$async$JF)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s.a)
if(r.length===0){w=1
break}q=C.idp(t.a.e)
l=t.c
l.toString
p=t.a
o=p.d
w=4
return A.b(C.b4g(q,p.e,l,"Each family tree costs $"+B.h.a1(q,2)+" (one-time per tree).",t.a.f,"Create Family Tree",o),$async$JF)
case 4:if(!e||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
p=C.hTN(r)
o=Date.now()
n=t.a.c
m=new C.lk(l,r.toUpperCase(),p,!0,B.M,D.EI,new A.W(o,0,!1),0,n,D.vt,B.co)
w=5
return A.b(C.a5t(n,m),$async$JF)
case 5:w=6
return A.b(t.xb(),$async$JF)
case 6:t.a.by()
t.a.qM()
if(t.c==null){w=1
break}t.G3(m)
case 1:return A.h(u,v)}})
return A.i($async$JF,v)},
G3(d){return this.cpt(d)},
cpt(d){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$G3=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=A
k=J
w=2
return A.b(C.BN(u.a.c),$async$G3)
case 2:n=l.nV(k.dM(f,new C.ebk(d)))
m=u.c
m.toString
t=u.a
s=t.c
r=t.d
q=t.e
p=t.f
t=t.r
w=3
return A.b(A.hg(m,new C.at4(s,r,q,p,t,n==null?d:n,null),!1,"NgmyFamilyTreeDetailScreen",x.k),$async$G3)
case 3:o=f
w=o!=null?4:5
break
case 4:w=6
return A.b(C.a5t(u.a.c,o),$async$G3)
case 6:case 5:w=7
return A.b(u.xb(),$async$G3)
case 7:u.a.qM()
return A.h(null,v)}})
return A.i($async$G3,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.I,o=new C.uC(p)
if(r.e)return A.at(A.nr(q,p?B.bu:B.bl,q,q,q,q,q,q,q,q),q,q,q)
if(J.ch(r.d)){w=p?B.ep:B.c
v=A.o(15)
u=A.aE(!1,B.a3,!0,q,A.aN(!1,q,!0,A.q(q,D.c0w,B.f,q,q,new A.p(B.aZ.j(0.12),q,A.K(B.aZ,B.r,2),q,q,q,B.a6),q,52,q,q,q,q,q,52),B.cA,!0,q,q,q,q,q,q,q,q,q,q,q,r.gcot(),q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.ai)
t=A.c("No Family Trees Yet",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,18,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
return new C.GX(A.q(q,A.w(A.a([u,B.aN,t,B.N,A.c("Create a family tree with names, photos, notes, and generations.",q,q,q,q,q,q,A.l(q,q,p?B.bu:B.bl,q,q,q,q,q,q,q,q,14,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q),B.ee,A.bI(D.hqO,q,r.gaWd(),A.bp(B.bW,q,q,q,q,q,B.a3_,q,new A.ba(A.o(12),B.a1),q,q,q))],x.p),B.l,q,B.e,B.i,0,B.p),B.f,q,q,new A.p(w,q,q,v,q,q,B.m),q,q,q,q,D.bLA,q,q,1/0),15,B.ag,1.05,D.afa,q)}w=J.ab(r.d)
v=x.p
w=A.a([A.c("Family Trees ("+w+")",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,16,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.aX],v)
if(J.cM(r.d))w.push(A.aI(q,q,q,q,A.V(B.Aw,B.aZ,q,q,q,q),q,q,q,new C.ebp(r),q,q,q,q,"Sync family trees with database",q))
if(J.cM(r.d))w.push(A.aI(q,q,q,q,A.V(B.As,B.aZ,q,q,q,q),q,q,q,r.gajr(),q,q,q,q,"Transfer / backup file",q))
w.push(A.dg(E.avu,q,D.h5t,r.gaWd(),A.bp(B.bW,q,q,q,q,q,q,q,q,q,q,q)))
p=A.A(w,B.l,q,B.e,B.i,0,q,q)
w=A.a([],v)
for(s=0;s<J.ab(r.d);++s){u=A.a([],v)
if(s>0)u.push(B.ae)
u.push(new C.GX(r.cN2(J.t(r.d,s),o),14,B.ag,1,D.afa,q))
B.d.u(w,u)}return A.w(A.a([p,B.az,A.w(w,B.l,q,B.e,B.i,0,B.p)],v),B.B,q,B.e,B.i,0,B.p)},
cN2(d,e){var w=null,v=e.a,u=v?B.ep:B.c,t=A.o(14),s=A.K((v?B.ew:B.bP).j(0.55),B.r,1),r=A.a([new A.ac(0,B.G,B.v.j(v?0.35:0.08),B.eJ,10)],x.V),q=A.o(14),p=A.q(w,D.c_A,B.f,w,w,new A.p(B.aZ.j(0.15),w,w,A.o(12),w,w,B.m),w,48,w,w,w,w,w,48),o=A.c(d.b,w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),n=d.gasZ(),m=d.d?"":" \xb7 Public",l=d.y===D.lg?" \xb7 View only":"",k=x.p
l=A.E(A.w(A.a([o,B.bs,A.c(""+n+" members \xb7 Code: "+d.c+m+l,w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],k),B.B,w,B.e,B.i,0,B.p),1)
return A.q(w,A.aE(!1,B.a3,!0,w,A.aN(!1,q,!0,new A.C(B.bE,A.A(A.a([p,B.bb,l,A.V(B.Qr,v?B.bu:B.bl,w,w,w,w)],k),B.l,w,B.e,B.i,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.ebo(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.ai),B.f,w,w,new A.p(u,w,s,t,r,w,B.m),w,w,w,w,w,w,w,1/0)}}
C.at4.prototype={
R(){return new C.aHt(A.a([],x._),A.aT(x.N),A.bd6())},
by(){return this.r.$0()},
ge8(){return this.c}}
C.aHt.prototype={
Y(){var w,v,u=this
u.a4()
u.d=u.a.w
u.afQ()
w=u.a
v=w.c
if(v.length!==0)C.a9S(v,w.e,w.d.w)},
t(){var w=this.w
w.W$=$.ay()
w.V$=0
this.a3()},
a5K(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a5K=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.d.w){t.zi("Only an admin can make a family tree public or private.")
w=1
break}s=t.d
s===$&&A.d()
r=!s.d
s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.eaK(r),s,null,!0,!0,x.y),$async$a5K)
case 3:if(e!==!0||t.c==null){w=1
break}t.Ln()
t.l(new C.eaL(t,r))
w=4
return A.b(t.v1(),$async$a5K)
case 4:t.a.by()
t.zi(r?"Family tree is now private.":"Family tree is now public for all users.")
case 1:return A.h(u,v)}})
return A.i($async$a5K,v)},
cCl(d,e,f){var w=this,v=w.y,u=w.d
u===$&&A.d()
u=u.a
if(v===u&&w.x)return
w.x=!0
w.y=u
$.aS.ry$.push(new C.eaF(w,f,d,e))},
aYA(d,e,f){var w,v,u=d.a,t=e.a,s=d.b,r=e.b,q=Math.min(1,Math.max(0.45,Math.min(u/t,s/r)))
t*=q
w=t<=u?(u-t)/2:u/2-f*q
u=r*q
v=u<=s?(s-u)/2:8
u=A.dA()
u.en(w,v,0,1)
u.kh(q,q,1,1)
this.w.sp(0,u)},
bgJ(d,e){var w,v,u,t,s=this.w,r=s.a,q=new A.eV(new Float64Array(16))
q.eh(r)
w=q.Ee()
v=B.h.D(w*d,0.2,3)/w
r=e.a/2
u=e.b/2
t=A.dA()
t.en(r,u,0,1)
t.kh(v,v,1,1)
t.en(-r,-u,0,1)
t.iR(0,q)
s.sp(0,t)},
afQ(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$afQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=A
r=J
w=2
return A.b(C.BN(u.a.c),$async$afQ)
case 2:t=s.nV(r.dM(e,new C.ea6(u)))
if(t!=null&&u.c!=null)u.l(new C.ea7(u,t))
return A.h(null,v)}})
return A.i($async$afQ,v)},
zi(d){var w=null,v=this.c
if(v==null)return
v.M(x.q).f.T(A.b3(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
x_(){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m
var $async$x_=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=u.c
o.toString
t=u.a
s=t.d
t=t.e
r=s.w
q=u.d
q===$&&A.d()
w=2
return A.b(C.hyR(o,t,!1,r,new C.eao(u),q.a,s),$async$x_)
case 2:n=A
m=J
w=3
return A.b(C.HV(u.a.c),$async$x_)
case 3:p=n.nV(m.dM(e,new C.eap(u)))
if(p!=null&&u.c!=null)u.l(new C.eaq(u,p))
return A.h(null,v)}})
return A.i($async$x_,v)},
Ln(){var w=this.e,v=this.d
v===$&&A.d()
w.push(v)
if(w.length>25)B.d.cO(w,0)},
v1(){var w=0,v=A.j(x.H),u=this,t,s
var $async$v1=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.a5t(t,s),$async$v1)
case 2:return A.h(null,v)}})
return A.i($async$v1,v)},
a4d(){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a4d=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:q=t.d
q===$&&A.d()
if(!C.uR(q,t.a.c)){t.zi("View only \u2014 you cannot rename this shared tree.")
w=1
break}q=t.c
q.toString
w=3
return A.b(C.iNW(q,"Save",t.d.b,"Family tree name","Edit family tree name"),$async$a4d)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s).toUpperCase()
if(r.length===0){w=1
break}t.Ln()
t.l(new C.eaE(t,r))
w=4
return A.b(t.v1(),$async$a4d)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a4d,v)},
b6C(){var w=this.c
w.toString
A.a6(w,!1).c8(A.e5(new C.eal(this),!1,null,x.H))},
a2U(){return this.cpv()},
cpv(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a2U=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n={}
m=t.d
m===$&&A.d()
if(!C.uR(m,t.a.c)){t.zi("View only \u2014 display settings are locked.")
w=1
break}m=t.c
m.toString
m=A.Q(m)
s=t.d
r=s.w
n.a=r
s=s.f
q=new A.X(s,new C.eaB(),A.T(s).k("X<1>")).gI(0)
s=A.eC([0,2,3,4,5,6,8,r],x.S)
p=A.B(s,s.$ti.k("cl.E"))
B.d.fn(p)
s=t.c
s.toString
w=3
return A.b(A.bW(B.L,null,new C.eaC(n,t,new C.uC(m.ax.a===B.I),p,q),s,!0,!0,!0,null,!1,!1,x.bn),$async$a2U)
case 3:o=e
if(o==null||t.c==null){w=1
break}w=o.b!==t.d.w?4:5
break
case 4:t.Ln()
t.l(new C.eaD(t,o))
w=6
return A.b(t.v1(),$async$a2U)
case 6:case 5:if(o.a&&t.c!=null)t.b6C()
case 1:return A.h(u,v)}})
return A.i($async$a2U,v)},
Yd(d){return this.bHN(d)},
bHN(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Yd=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
if(!C.uR(r,t.a.c)){t.zi("View only \u2014 you cannot add members to this shared tree.")
w=1
break}r=t.c
r.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.e9V(t,d),r,null,!0,!0,x.P),$async$Yd)
case 3:s=f
if(s==null){w=1
break}t.Ln()
t.l(new C.e9W(t,s))
w=4
return A.b(t.v1(),$async$Yd)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Yd,v)},
a63(d){return this.cPk(d)},
cPk(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$a63=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.Q(s)
t=u.c
t.toString
w=2
return A.b(A.cf(null,null,!0,null,new C.eaN(u,d,new C.uC(s.ax.a===B.I)),t,null,!0,!0,x.H),$async$a63)
case 2:return A.h(null,v)}})
return A.i($async$a63,v)},
cly(d){var w=this,v=w.d
v===$&&A.d()
if(C.uR(v,w.a.c))w.Qe(d)
else w.a63(d)},
alX(d,e){return this.cGq(d,e)},
cGq(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$alX=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
r=A.Q(r)
s=t.c
if(s==null){w=1
break}w=3
return A.b(A.cf(null,null,!0,null,new C.eaH(new C.uC(r.ax.a===B.I),d,e),s,null,!0,!0,x.H),$async$alX)
case 3:case 1:return A.h(u,v)}})
return A.i($async$alX,v)},
JK(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$JK=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.d
o===$&&A.d()
w=o.y===D.lg?3:5
break
case 3:w=6
return A.b(C.hl9(t.a.c),$async$JK)
case 6:s=e
o=t.a
r=C.hGR(o.e,o.c)
w=!s||!r?7:8
break
case 7:w=9
return A.b(t.alX(!s,!r),$async$JK)
case 9:w=1
break
case 8:w=4
break
case 5:if(!C.aTG(o,t.a.c)){t.zi("Only the tree creator can delete this family tree.")
w=1
break}case 4:o=t.c
if(o==null){w=1
break}q=t.d
p=q.b
w=10
return A.b(A.lJ(o,"Cancel","Remove",q.y===D.lg?'This removes "'+p+"\" from this phone only. The creator's copy is not affected.":'Delete "'+p+'" permanently? This cannot be undone.',"Remove family tree?"),$async$JK)
case 10:if(!e||t.c==null){w=1
break}w=11
return A.b(C.aTE(t.a.c,t.d.a),$async$JK)
case 11:t.a.by()
o=t.c
if(o==null){w=1
break}A.j9(o,null)
case 1:return A.h(u,v)}})
return A.i($async$JK,v)},
adg(d){return this.bTm(d)},
bTm(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$adg=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=t.d
o===$&&A.d()
if(!C.uR(o,t.a.c)){w=1
break}s=t.d.f
r=d.e
p.a=r
if(r==null||!B.d.aR(s,new C.e9X(p))){o=A.T(s)
p.a=A.nV(new A.cQ(new A.X(s,new C.e9Y(d),o.k("X<1>")),new C.e9Z(),o.k("cQ<1,n>")))}q=p.a
if(q==null)q=d.d
t.Ln()
t.l(new C.ea_(t,s,d,q))
w=3
return A.b(t.v1(),$async$adg)
case 3:t.zi(d.b+" was removed. Tap Undo to bring them back.")
case 1:return A.h(u,v)}})
return A.i($async$adg,v)},
Qe(d){return this.bVB(d)},
bVB(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Qe=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
w=!C.uR(r,t.a.c)?3:4
break
case 3:w=5
return A.b(t.a63(d),$async$Qe)
case 5:w=1
break
case 4:r=t.c
r.toString
w=6
return A.b(A.cf(null,null,!0,null,new C.ea3(t,d),r,null,!0,!0,x.P),$async$Qe)
case 6:s=f
if(s==null){w=1
break}t.Ln()
t.l(new C.ea4(t,s))
w=7
return A.b(t.v1(),$async$Qe)
case 7:case 1:return A.h(u,v)}})
return A.i($async$Qe,v)},
cNv(){var w=this,v=w.d
v===$&&A.d()
if(!C.uR(v,w.a.c))return
if(w.e.length===0)return
w.l(new C.eaM(w))
w.v1()},
a0m(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a0m=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=t.d
n===$&&A.d()
if(!C.aTG(n,t.a.c)){t.zi("Only the tree creator can invite collaborators.")
w=1
break}n=t.c
n.toString
n=A.Q(n)
s=$.ay()
r=new A.au(B.aw,s)
q=t.d.e
p=A.bt(new A.O(q,t.gck1(),A.T(q).k("O<1,n>")).c0(0,new C.eag()),!0,x.N)
q=t.c
q.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.eah(t,new C.uC(n.ax.a===B.I),p,r),q,null,!0,!0,x.y),$async$a0m)
case 3:o=e
r.W$=s
r.V$=0
if(o!==!0||t.c==null){w=1
break}t.Ln()
t.l(new C.eai(t,p))
w=4
return A.b(t.v1(),$async$a0m)
case 4:t.zi("Collaborators updated.")
case 1:return A.h(u,v)}})
return A.i($async$a0m,v)},
ck2(d){return B.a.i(d.toLowerCase())},
coa(){var w,v,u,t,s,r=this,q=r.c
q.toString
w=r.a.c
v=r.d
v===$&&A.d()
u=C.uR(v,w)
t=r.d
s=C.iC5(t)
C.iMG(q,t.b,u,C.iC4(r.d),s,v.a,w)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.I,m=new C.uC(n),l=p.d
l===$&&A.d()
l=l.f
w=new A.X(l,new C.eaU(),A.T(l).k("X<1>")).gI(0)
l=n?B.c7:B.hZ
v=A.V(B.a49,n?B.bu:B.bl,o,o,o,18)
u=x.p
v=A.a([new A.C(Z.Dm,A.aN(!1,o,!0,new A.C(B.hC,A.A(A.a([v,B.b6,A.c("Back to Family Trees",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),B.l,o,B.e,B.P,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.eaV(p,d),o,o,o,o,o,o,o),o),new A.C(B.ob,p.c5T(m),o)],u)
if(p.d.y===D.lg){t=B.ug.j(0.15)
s=A.o(12)
r=A.K(B.ug.j(0.45),B.r,1)
q=C.HT(p.d,p.a.c)
v.push(new A.C(B.zG,A.q(o,A.A(A.a([D.c5c,B.ar,A.E(A.c("View only \u2014 shared by "+q+". You can keep up to 2 shared trees. Tap a member to view details.",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,1.35,!0,o,o,o,o,o,o,o,o),o,o,o),1)],u),B.l,o,B.e,B.i,0,o,o),B.f,o,o,new A.p(t,o,r,s,o,o,B.m),o,o,o,o,B.hr,o,o,1/0),o))}u=A.a([A.c("Family Tree",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,15,o,o,B.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.aX],u)
if(C.uR(p.d,p.a.c)&&p.e.length!==0)u.push(new C.H7("Undo",B.qf,p.gcNu(),m,o,o))
u.push(new C.H7("Family Book",E.as8,p.gco9(),m,B.v2,o))
u.push(new C.H7("Family games",B.oj,p.gcol(),m,B.aB,o))
if(C.uR(p.d,p.a.c))u.push(new C.H7("Display settings",B.Ed,p.gcpu(),m,B.b8,o))
u.push(new C.H7("Sync",B.As,p.gajr(),m,o,o))
t=p.d
if(t.y===D.lg||C.aTG(t,p.a.c)){t=p.d.y===D.lg?"Remove shared tree":"Delete tree"
u.push(new C.H7(t,B.es,p.gbTw(),m,B.fs,o))}if(C.uR(p.d,p.a.c))u.push(new C.H7("Add member",B.xz,new C.eaW(p),m,B.bW,o))
v.push(new A.C(S.aoX,A.A(u,B.l,o,B.e,B.i,0,o,o),o))
if(p.d.gasZ()===0){u=A.at(A.c("Add your first member to build the tree.",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o)
n=u}else n=A.cg(new C.eaX(p,m))
v.push(A.E(n,1))
if(w>0){n=p.f
u=A.V(n?B.a4d:B.Qs,o,o,o,o,o)
v.push(A.at(A.hC(u,A.c(n?"Hide hidden members":""+w+" hidden",o,o,o,o,o,o,o,o,o,o),new C.eaY(p),o),o,o,o))}return A.c6(o,l,A.bn(!0,A.w(v,B.B,o,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),o,!1,!1,o,o)},
c5T(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
n.d===$&&A.d()
w=A.o(22)
v=A.a([new A.ac(0,B.G,B.hb.j(0.35),B.dw,18)],x.V)
u=A.o(22)
t=A.ao(-26,A.V(B.Aj,B.c.j(0.08),m,m,m,130),m,m,m,-18,m,m)
s=A.aE(!1,B.a3,!0,m,A.aN(!1,m,!0,A.q(m,D.c8z,B.f,m,m,new A.p(B.c.j(0.16),m,A.K(B.c.j(0.45),B.r,1.5),m,m,m,B.a6),m,46,m,m,m,m,m,46),B.cA,!0,m,m,m,m,m,m,m,m,m,m,m,n.gajr(),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.ai)
r=n.d
q=A.c(r.b,m,1,B.a2,m,m,m,D.fR7,m,m,m)
r=r.gasZ()
p=n.d.gasZ()===1?"member":"members"
o=x.p
p=A.a([s,B.bb,A.E(A.w(A.a([q,B.bs,A.c(""+r+" "+p,m,m,m,m,m,m,A.l(m,m,B.c.j(0.8),m,m,m,m,m,m,m,m,12.5,m,m,B.a7,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.B,m,B.e,B.i,0,B.p),1)],o)
if(C.uR(n.d,n.a.c))p.push(A.aI(m,m,m,m,D.c5r,m,m,m,n.gczB(),m,m,m,m,"Rename",m))
s=A.A(p,B.l,m,B.e,B.i,0,m,m)
r=n.d.d
q=r?B.ja:B.ns
r=r?"Private":"Public"
r=A.E(n.azy(q,"Privacy",r,n.a.d.w?n.gcMk():m),1)
q=A.E(n.azy(B.xE,"Tree code",n.d.c,new C.ea5(n)),1)
p=n.d.e.length
p=p===0?"Invite":""+p+" \xb7 Manage"
p=A.a([s,B.ae,A.A(A.a([r,B.aa,q,B.aa,A.E(n.azy(D.bWL,"Collaborators",p,n.gcaX()),1)],o),B.l,m,B.e,B.i,0,m,m)],o)
if(n.d.y===D.lg){s=B.c.j(0.15)
B.d.u(p,A.a([B.N,A.aE(!1,B.a3,!0,A.o(999),A.aN(!1,A.o(999),!0,new A.C(B.h0,A.A(A.a([A.V(B.ok,B.c,m,m,m,14),B.dU,A.c("View only",m,m,m,m,m,m,B.adB,m,m,m)],o),B.l,m,B.e,B.P,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.f,s,0,m,m,m,m,m,B.ai)],o))}return A.q(m,A.bv(u,new A.am(B.a0,m,B.ac,B.t,A.a([t,new A.C(B.I0,A.w(p,B.B,m,B.e,B.i,0,B.p),m)],o),m),B.ap),B.f,m,m,new A.p(m,m,m,w,v,D.ccX,B.m),m,m,m,m,m,m,m,1/0)},
azy(d,e,f,g){var w=null,v=B.c.j(0.14)
return A.aE(!1,B.a3,!0,A.o(14),A.aN(!1,A.o(14),!0,new A.C(K.aqk,A.w(A.a([A.V(d,B.c,w,w,w,18),B.at,A.c(e,w,1,B.a2,w,w,w,A.l(w,w,B.c.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,B.O,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.rY,A.c(f,w,1,B.a2,w,w,w,Ar.yf,w,w,w)],x.p),B.l,w,B.e,B.i,0,B.p),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.ai)}}
C.bjY.prototype={
C(d){var w,v,u,t=null,s=this.d,r=s.a
if(r.gau(r)&&s.c.length===0)return B.bL
w=s.d
v=s.e
u=A.a([A.b5(t,t,t,new C.bk0(s,t),new A.av(w,v))],x.p)
r=r.gdV(r)
B.d.u(u,r.dS(r,new C.dnu(this),x.l))
r=s.c
B.d.u(u,new A.O(r,new C.dnv(this),A.T(r).k("O<1,x>")))
return new A.C(B.vo,new A.a4(w,v,new A.am(B.a0,t,B.ac,B.f,u,t),t),t)}}
C.Lz.prototype={}
C.Hb.prototype={}
C.bk_.prototype={
gbpm(){var w,v=this,u=v.r
if(u!=null)return u+16
u=v.f
if(u==null)return v.d/2
w=v.a.h(0,u)
if(w==null)return v.d/2
return w.b.a+16}}
C.aNj.prototype={}
C.bk0.prototype={
bVc(d,e,f,g){var w,v,u,t,s,r,q=f.a<=g.a,p=q?f:g,o=q?g:f,n=p.a+28+3,m=o.a-28-3
if(m<=n+2)return
w=(p.b+o.b)/2
q=$.U()
v=A.M()
v.r=B.bH.j(0.75).gp(0)
v.c=2
v.d=B.bI
d.ag(new A.m(n,w),new A.m(m,w),v)
u=(n+m)/2
t=new A.aK(q.r,B.ak,null,null,A.a([],x.v))
q=w+5.5
t.E(new A.b_(u,q))
s=w-1.1
r=w-8.8
t.E(new A.i8(u-9.9,s,u-4.95,r,u,w-3.0250000000000004))
t.E(new A.i8(u+4.95,r,u+9.9,s,u,q))
t.E(new A.bA())
q=A.M()
q.r=B.c.gp(0)
d.P(new A.m(u,w),9,q)
q=A.M()
q.r=B.bH.gp(0)
d.ae(t,q)},
bV9(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(a0.length===0)return
B.d.aZ(a0,new C.dnP())
w=f.b
v=w+(B.d.gH(a0).b-w)/2
u=B.d.aR(a0,new C.dnQ(f))
t=new A.O(a0,new C.dnR(f),A.T(a0).k("O<1,F>")).c0(0,new C.dnS()).cI(0,1/0,B.pK)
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
j.push(new A.b_(w,v-k))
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
a5(d,e){var w,v,u,t,s,r
$.U()
w=A.M()
w.r=B.bW.j(0.75).gp(0)
w.c=2.2
w.b=B.af
w.d=B.bI
w.e=B.dR
for(v=this.b.b,u=v.length,t=0;s=v.length,t<s;v.length===u||(0,A.I)(v),++t){r=v[t]
s=r.d
if(s!=null&&s.length!==0)this.bV9(d,w,r.a,s)
else{if(!r.c){s=r.b
s=!(0===s.a&&0===s.b)}else s=!1
if(s)d.ag(r.a,r.b,w)}}for(t=0;t<v.length;v.length===s||(0,A.I)(v),++t){r=v[t]
if(r.c)this.bVc(d,w,r.a,r.b)}},
aE(d){return d.b!==this.b}}
C.bnQ.prototype={
gch5(){var w=this.c
if(B.a.i(w.y).length!==0)return B.aGZ
switch(w.c.a){case 0:return D.d6V
case 1:return D.dl3
case 2:return D.dFe}},
gch8(){var w=this.c,v=C.hT_(w.w),u=C.hT_(w.y)
w=v!=null
if(w&&u!=null)return v+" \u2013 "+u
if(w)return"b. "+v
if(u!=null)return"\u2020 "+u
return""},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.I,q=t.gch5(),p=t.c,o=A.bIX(p.f),n=t.gch8(),m=x.V,l=A.a([new A.ac(0,B.G,B.d.gal(q).j(0.35),B.cO,10)],m),k=r?B.ay:B.c,j=A.K(r?B.ay:B.c,B.r,2)
if(o!=null)w=A.u5(B.z,s,B.cr,B.c1,!1,s,o,!1,s,s)
else{w=A.a([B.d.gH(q).j(0.18),B.d.gal(q).j(0.28)],x.O)
v=B.a.i(p.b)
v=v.length===0?"?":v[0].toUpperCase()
w=A.q(B.z,A.c(v,s,s,s,s,s,s,A.l(s,s,B.d.gal(q),s,s,s,s,s,s,s,s,20,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.p(s,s,s,s,s,new A.a7(B.a5,B.a9,B.w,w,s,s),B.m),s,s,s,s,s,s,s,s)}v=x.p
l=A.a([A.q(s,A.q(s,A.ie(w,B.ap),B.f,s,s,new A.p(k,s,j,s,s,s,B.a6),s,s,s,s,s,s,s,s),B.f,s,s,new A.p(s,s,s,s,l,new A.a7(B.ax,B.aC,B.w,q,s,s),B.a6),s,56,s,s,B.DD,s,s,56)],v)
k=t.d
if(k>0){j=A.o(10)
w=A.K(r?B.ay:B.c,B.r,1.5)
l.push(A.ao(s,A.q(s,A.c(""+k,s,s,s,s,s,s,D.h17,s,s,s),B.f,s,s,new A.p(B.ci,s,w,j,s,s,B.m),s,s,s,s,D.bNw,s,s,s),s,s,s,-6,-4,s))}k=r?B.cu:B.c
j=A.o(8)
w=A.K(B.d.gH(q).j(0.35),B.r,1)
m=A.a([new A.ac(0,B.G,B.v.j(r?0.3:0.06),B.dQ,6)],m)
p=B.a.i(p.b)
u=p.length
if(u<=24)u=9.5
else u=u<=32?8.2:7.2
p=A.a([A.c(p,s,4,s,s,s,s,A.l(s,s,r?B.c:B.cu,s,s,s,s,s,s,s,s,u,s,s,B.C,s,1.15,!0,s,s,s,s,s,s,s,s),B.K,s,s)],v)
if(n.length!==0)p.push(A.c(n,s,1,s,s,s,s,A.l(s,s,r?B.aR:B.bl,s,s,s,s,s,s,s,s,7.5,s,s,B.a7,s,1.1,!0,s,s,s,s,s,s,s,s),s,s,s))
return A.aA(s,new A.a4(84,112,A.w(A.a([new A.am(B.a0,s,B.ac,B.f,l,s),B.at,A.q(s,A.w(p,B.l,s,B.e,B.P,0,B.p),B.f,s,D.bb6,new A.p(k,s,w,j,m,s,B.m),s,s,s,s,D.bNH,s,s,s)],v),B.l,s,B.e,B.i,0,B.p),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,!1,B.a4)}}
C.bj0.prototype={
a5(d,e){var w,v,u,t,s
$.U()
w=A.M()
v=this.b
u=v?B.c:D.bol
w.r=u.j(v?0.05:0.09).gp(0)
for(v=e.b,u=e.a,t=10;t<v;t+=20)for(s=10;s<u;s+=20)d.P(new A.m(s,t),1,w)},
aE(d){return d.b!==this.b}}
C.bC4.prototype={
C(d){var w=this,v=null,u=new C.fzC(w),t=w.c,s=t?B.cu:B.c,r=A.o(12),q=u.$3(B.ii,"Zoom in",w.d),p=A.q(v,v,B.f,t?B.bz:B.fw,v,v,v,1,v,v,v,v,v,22),o=u.$3(B.xB,"Zoom out",w.e)
return A.aE(!1,B.a3,!0,r,A.w(A.a([q,p,o,A.q(v,v,B.f,t?B.bz:B.fw,v,v,v,1,v,v,v,v,v,22),u.$3(B.asQ,"Fit the whole tree",w.f)],x.p),B.l,v,B.e,B.P,0,B.p),B.f,s,4,v,B.dJ,v,v,v,B.ai)}}
C.bre.prototype={
C(d){var w=this,v=null,u=B.bW.j(0.15),t=A.K(B.bW,B.r,2),s=w.e,r=x.p
t=A.aA(v,A.q(v,A.w(A.a([A.V(s?B.a4d:B.Qs,B.bW,v,v,v,22),A.c("+"+w.c,v,v,v,v,v,v,D.fY2,v,v,v)],r),B.l,v,B.ba,B.i,0,B.p),B.f,v,v,new A.p(u,v,t,v,v,v,B.a6),v,56,v,v,v,v,v,56),B.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,!1,B.a4)
u=A.a([t,B.aj,A.c(s?"SHOW LESS":"MORE KIDS",v,v,v,v,v,v,D.fVO,B.K,v,v)],r)
if(s){t=A.a([B.aj],r)
s=w.d
B.d.u(t,new A.O(s,new C.f98(w),A.T(s).k("O<1,x>")))
B.d.u(u,t)}return new A.a4(84,v,A.w(u,B.l,v,B.e,B.i,0,B.p),v)}}
C.a1y.prototype={
R(){return new C.aFV()},
by(){return this.Q.$0()},
ge8(){return this.w}}
C.aFV.prototype={
Y(){var w,v,u,t,s,r=this,q=null
r.a4()
w=r.a
v=w.d
u=v==null
t=u?q:v.b
if(t==null)t=""
s=$.ay()
r.d!==$&&A.aW()
r.d=new A.au(new A.bd(t,B.bc,B.aP),s)
t=u?q:v.r
if(t==null)t=""
r.e!==$&&A.aW()
r.e=new A.au(new A.bd(t,B.bc,B.aP),s)
t=u?q:v.w
if(t==null)t=""
r.f!==$&&A.aW()
r.f=new A.au(new A.bd(t,B.bc,B.aP),s)
t=u?q:v.x
if(t==null)t=""
r.r!==$&&A.aW()
r.r=new A.au(new A.bd(t,B.bc,B.aP),s)
t=u?q:v.y
if(t==null)t=""
r.w!==$&&A.aW()
r.w=new A.au(new A.bd(t,B.bc,B.aP),s)
t=u?q:v.z
if(t==null)t=""
r.x!==$&&A.aW()
r.x=new A.au(new A.bd(t,B.bc,B.aP),s)
t=u?q:v.c
r.y=t==null?D.zU:t
t=u?q:v.d
r.z=t==null?w.f:t
r.Q=u?q:v.e
r.as=u?q:v.f
t=u?q:v.Q
if(t==null)w=C.iDD(w.r,w.f)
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
v.a3()},
RQ(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$RQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
o=C.hGR(p.y,p.w)
w=3
return A.b(A.m1(t.a.w,B.KJ),$async$RQ)
case 3:n=e
w=!o&&!n&&!t.a.x.w?4:5
break
case 4:p=t.c
p.toString
s=t.a
r=s.x
w=6
return A.b(C.b4g(0,s.y,p,"Subscribe to upload family photos (30 days).",s.z,"Family Tree Photos",r),$async$RQ)
case 6:if(!e||t.c==null){w=1
break}p=t.a
C.idq(p.y,p.w)
t.a.by()
case 5:w=7
return A.b(A.Ec(78,800),$async$RQ)
case 7:q=e
if(q!=null&&t.c!=null)t.l(new C.dEG(t,q))
case 1:return A.h(u,v)}})
return A.i($async$RQ,v)},
ch7(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.d
k===$&&A.d()
w=B.a.i(k.a.a).toUpperCase()
if(w.length===0)return
k=l.c
k.toString
v=l.a.d
if(v==null)v=new C.ig(B.n.v(1000*Date.now()),w,D.zU,null,null,null,"","","","","",1,!1,0)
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
s=v.aJ2(p,l.at,o,n,u,l.ay,w,q,m,t,r,s,l.ax)
A.a6(k,!1).N(s)},
acQ(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$acQ=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a.d
r=s==null?null:B.a.i(s.b)
if(r==null)r=""
s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.dEF(r),s,null,!0,!0,x.y),$async$acQ)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.c
s.toString
A.a6(s,!1).N(null)
s=t.a.as
if(s!=null)s.$0()
case 1:return A.h(u,v)}})
return A.i($async$acQ,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.I,i=new C.uC(j),h=l.a.e,g=A.T(h).k("X<1>"),f=A.B(new A.X(h,new C.dEP(l),g),g.k("L.E"))
h=j?B.ep:B.c
g=A.o(22)
w=l.a.c
v=x.p
w=A.a([new A.C(D.bLV,A.c(w,k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,17,k,k,B.u,k,k,!0,k,0.3,k,k,k,k,k,k),B.K,k,k),k)],v)
u=l.a
if(u.as!=null&&u.d!=null)w.push(A.ao(k,A.fJ(A.aN(!1,k,!0,new A.C(B.m8,A.V(B.es,B.pW,k,k,k,17),k),B.cA,!0,k,k,k,k,k,k,k,k,k,k,k,l.gbQ0(),k,k,k,k,k,k,k),k,"Delete member",k,k,k),k,k,k,0,k,k))
u=j?B.kh:B.iO
t=A.bIX(l.as)
if(l.as==null)s=A.V(B.q6,j?B.bu:B.bl,k,k,k,40)
else s=k
s=A.at(A.aA(k,new A.am(B.a0,k,B.ac,B.t,A.a([A.hs(u,t,s,k,42),A.ao(0,A.hs(B.bW,k,D.bZC,k,14),k,k,k,0,k,k)],v),k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,l.gch4(),k,k,k,k,k,k,!1,B.a4),k,k,k)
t=l.d
t===$&&A.d()
t=C.aFX(t,"Full name",B.mE,1,1,i,B.mU)
u=l.y
u===$&&A.d()
u=A.w(A.a([t,B.T,new C.bnO(i,u,new C.dEQ(l),k)],v),B.l,k,B.e,B.i,0,B.p)
t=A.c("1. Parent",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.C,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
r=l.z
q=x.ac
p=A.a([D.bFc],q)
o=l.a.e
B.d.u(p,new A.O(o,new C.dER(),A.T(o).k("O<1,eT<n?>>")))
o=x.bw
n=A.c("2. Spouse",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.C,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
m=l.Q
q=A.a([D.bFe],q)
B.d.u(q,new A.O(f,new C.dET(),A.T(f).k("O<1,eT<n?>>")))
o=A.w(A.a([t,B.aj,new C.afX(i,r,"Who is their parent?",p,new C.dEU(l),k,o),B.az,n,B.aj,new C.afX(i,m,"Who is their spouse / partner?",q,new C.dEV(l),k,o)],v),B.al,k,B.e,B.i,0,B.p)
q=l.f
q===$&&A.d()
q=C.aFX(q,"Birth date",D.arY,1,1,i,k)
m=l.r
m===$&&A.d()
m=C.aFX(m,"Birth place",B.a4w,1,1,i,k)
n=l.w
n===$&&A.d()
n=C.aFX(n,"Date of death (if deceased)",D.au8,1,1,i,k)
p=l.x
p===$&&A.d()
p=C.aFX(p,"Occupation",A8.RA,1,1,i,k)
r=l.e
r===$&&A.d()
r=A.a([new A.am(B.z,k,B.ac,B.t,w,k),B.az,s,B.by,new C.afY(i,"Identity",u,k),B.ae,new C.afY(i,"Family links",o,k),B.ae,new C.afY(i,"Life details",A.w(A.a([q,B.T,m,B.T,n,B.T,p,B.T,C.aFX(r,"Notes",B.li,5,3,i,k)],v),B.l,k,B.e,B.i,0,B.p),k),B.ae,new C.aFW(i,"Child order",l.cpL(l.at),new C.dEW(l),new C.dEX(l),k)],v)
w=l.a
u=w.d
if(u!=null)w=C.hvE(w.r,u.a).length!==0
else w=!1
if(w){w=l.ax
u=w===0?"Uses tree default":"Show "+w+", rest in menu"
w=w>0?new C.dEY(l):k
B.d.u(r,A.a([B.T,new C.aFW(i,"Visible in tree",u,w,new C.dEZ(l),k)],v))}r.push(B.T)
w=j?B.kh:B.iO
u=A.o(14)
t=A.K(j?B.ew:B.bP,B.r,1)
s=A.c("Hidden member",k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r.push(A.q(k,A.jj(k,B.bW,k,B.ag,k,new C.dF_(l),k,A.c("Hide from the tree canvas",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,s,l.ay),B.f,k,k,new A.p(w,k,t,u,k,k,B.m),k,k,k,k,B.aoz,k,k,k))
r.push(B.by)
w=j?B.aT:B.ay
j=j?B.ew:B.bP
r.push(A.A(A.a([A.E(A.dV(B.oC,new C.dES(d),A.dj(k,k,k,k,k,k,k,k,k,w,k,k,B.cq,k,new A.ba(A.o(14),B.a1),new A.ax(j,1,B.r,-1),k,k,k,k)),1),B.bb,A.E(A.bI(D.fy6,k,l.gch6(),A.bp(B.aZ,k,k,0,B.c,k,B.cq,k,new A.ba(A.o(14),B.a1),k,k,k)),2)],v),B.l,k,B.e,B.i,0,k,k))
r.push(B.at)
return A.en(B.fi,k,B.ag,h,new A.a4(420,k,A.cb(A.w(r,B.al,k,B.e,B.P,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),k),D.apx,k,B.aoM,new A.ba(g,B.a1),k,k)},
cpL(d){var w=B.n.F(d,100)
if(w>=11&&w<=13)return""+d+"th child"
w=""+d
switch(B.n.F(d,10)){case 1:return w+"st child"
case 2:return w+"nd child"
case 3:return w+"rd child"
default:return w+"th child"}}}
C.afY.prototype={
C(d){var w=null,v=this.c.a,u=A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,10,w,w,B.C,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.kh:B.iO,s=A.o(16)
return A.w(A.a([new A.C(B.a33,u,w),A.q(w,this.e,B.f,w,w,new A.p(t,w,A.K(v?B.ew:B.bP,B.r,1),s,w,w,B.m),w,w,w,w,B.bg,w,w,1/0)],x.p),B.B,w,B.e,B.i,0,B.p)}}
C.bnP.prototype={
C(d){var w,v=this,u=null,t=v.c.a,s=t?B.ep:B.c,r=A.o(12),q=A.K((t?B.ew:B.bP).j(0.85),B.r,1),p=v.r
if(p==null)p=B.an
w=A.l(u,u,t?B.aT:B.ay,u,u,u,u,u,u,u,u,14,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u)
return A.q(u,A.aP(u,B.M,!1,u,!0,B.t,u,A.aQ(),v.d,u,u,u,u,u,2,A.bB(u,B.f_,u,B.tR,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.l(u,u,t?B.bu:B.bl,u,u,u,u,u,u,u,u,u,u,u,B.cD,u,u,!0,u,u,u,u,u,u,u,u),v.e,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,A.V(v.f,B.bW,u,u,u,20),u,u,u,u,u,u,u,u,u,u,u,u),B.y,!0,u,!0,u,!1,u,B.am,u,u,u,u,u,u,u,u,u,v.x,v.w,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ad,u,u,u,u,u,u,u,u,u,u,u,w,!0,B.a8,u,p,u,u,u,u),B.f,u,u,new A.p(s,u,q,r,u,u,B.m),u,u,u,u,u,u,u,u)}}
C.afX.prototype={
C(d){var w=this,v=null,u=w.c.a,t=u?B.ep:B.c,s=A.o(12),r=A.K((u?B.ew:B.bP).j(0.85),B.r,1),q=A.V(B.tZ,u?B.bu:B.bl,v,v,v,v),p=A.l(v,v,u?B.aT:B.ay,v,v,v,v,v,v,v,v,14,v,v,B.a7,v,v,!0,v,v,v,v,v,v,v,v),o=u?B.ep:B.c
return A.q(v,new A.F0(A.a71(v,o,A.c(w.f,v,v,v,v,v,v,A.l(v,v,u?B.bu:B.bl,v,v,v,v,v,v,v,v,v,v,v,B.cD,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q,!1,!0,w.r,w.w,p,v,w.d,w.$ti.c),v),B.f,v,v,new A.p(t,v,r,s,v,v,B.m),v,v,v,v,B.le,v,v,v)}}
C.bnO.prototype={
C(d){var w=new C.dF0(this)
return A.A(A.a([w.$3(D.xn,"Male",B.Ri),B.aa,w.$3(D.p5,"Female",B.R3),B.aa,w.$3(D.zU,"Other",B.oh)],x.p),B.l,null,B.e,B.i,0,null,null)}}
C.aFW.prototype={
C(d){var w=this,v=null,u=w.c,t=u.a,s=t?B.kh:B.iO,r=A.o(14),q=A.K(t?B.ew:B.bP,B.r,1),p=A.c(w.d,v,v,v,v,v,v,A.l(v,v,t?B.aT:B.ay,v,v,v,v,v,v,v,v,13,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),o=x.p
return A.q(v,A.A(A.a([A.E(A.w(A.a([p,A.c(w.e,v,v,v,v,v,v,A.l(v,v,t?B.bu:B.bl,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.B,v,B.e,B.i,0,B.p),1),new C.aMl(u,B.xB,w.f,v),B.b6,new C.aMl(u,B.ii,w.r,v)],o),B.l,v,B.e,B.i,0,v,v),B.f,v,v,new A.p(s,v,q,r,v,v,B.m),v,v,v,v,B.en,v,v,v)}}
C.aMl.prototype={
C(d){var w,v,u,t,s=this,r=null,q=s.e,p=q!=null
if(p)w=B.bW.j(0.12)
else w=s.c.a?B.ep:B.c
v=A.o(10)
u=A.o(10)
if(p)t=B.bW
else t=(s.c.a?B.bu:B.bl).j(0.4)
return A.aE(!1,B.a3,!0,v,A.aN(!1,u,!0,new A.a4(36,36,A.V(s.d,t,r,r,r,20),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,w,0,r,r,r,r,r,B.ai)}}
C.afZ.prototype={
bZq(d){switch(d.a){case 0:return B.bW
case 1:return B.bH
case 2:return B.cH}},
bZr(d){switch(d.a){case 0:return"Male"
case 1:return"Female"
case 2:return"Not specified"}},
b28(d){var w,v,u,t
if(d==null||d.length===0)return"\u2014"
for(w=this.d.f,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===d)return t.b}return"\u2014"},
BF(d,e,f){var w,v,u,t,s,r,q,p=null,o=B.a.i(e)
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
return A.q(p,A.A(r,B.B,p,B.e,B.i,0,p,p),B.f,p,p,new A.p(v,p,t,u,p,p,B.m),p,p,p,B.cz,B.zC,p,p,1/0)},
ahF(d,e){var w=null,v=this.e.a,u=A.c(d.toUpperCase(),w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,10,w,w,B.C,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.kh:B.iO,s=A.o(16),r=A.K(v?B.ew:B.bP,B.r,1)
return A.w(A.a([new A.C(B.a33,u,w),A.q(w,A.w(e,B.l,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(t,w,r,s,w,w,B.m),w,w,w,w,B.bS,w,w,1/0)],x.p),B.B,w,B.e,B.i,0,B.p)},
C(d){var w,v,u,t=this,s=null,r=t.d,q=t.c,p=C.hYJ(r,q),o=q.c,n=t.bZq(o),m=A.bIX(q.f),l=t.e.a,k=l?B.ep:B.c,j=A.o(22),i=q.b,h=A.c(i,s,s,s,s,s,s,A.l(s,s,l?B.aT:B.ay,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
r=r.y===D.lg?"Shared family tree \xb7 view only":"Member profile"
r=A.c(r,s,s,s,s,s,s,A.l(s,s,l?B.bu:B.bl,s,s,s,s,s,s,s,s,12,s,s,B.a7,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
w=A.K(n,B.r,3)
v=A.a([new A.ac(0,B.G,n.j(0.25),B.J,12)],x.V)
u=n.j(0.12)
l=A.at(A.q(s,A.hs(u,m,m==null?A.V(B.q6,n,s,s,s,48):s,s,52),B.f,s,s,new A.p(s,s,w,s,v,s,B.a6),s,s,s,s,B.eH,s,s,s),s,s,s)
w=n.j(0.14)
v=A.o(20)
u=A.K(n.j(0.45),B.r,1)
v=A.at(A.q(s,A.c(t.bZr(o),s,s,s,s,s,s,A.l(s,s,n,s,s,s,s,s,s,s,s,12,s,s,B.C,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.p(w,s,u,v,s,s,B.m),s,s,s,s,B.lF,s,s,s),s,s,s)
u=x.p
i=A.a([t.BF("Full name",i,B.mE)],u)
if(p>0)i.push(t.BF("Child order","#"+p,B.R9))
r=A.a([h,B.at,r,B.aN,l,B.T,v,B.by,t.ahF("Identity",i),B.ae,t.ahF("Life details",A.a([t.BF("Birth date",q.w,D.arY),t.BF("Birth place",q.x,B.a4w),t.BF("Date of death",q.y,D.au8),t.BF("Occupation",q.z,A8.RA)],u)),B.ae,t.ahF("Family links",A.a([t.BF("1. Parent",t.b28(q.d),B.Ir),t.BF("2. Spouse",t.b28(q.e),B.IG)],u))],u)
q=q.r
if(B.a.i(q).length!==0)B.d.u(r,A.a([B.ae,t.ahF("Notes",A.a([t.BF("Notes",q,B.li)],u))],u))
r.push(B.by)
r.push(A.bI(B.Ml,s,new C.dFa(d),A.bp(B.aZ,s,s,s,s,s,B.cq,s,new A.ba(A.o(14),B.a1),s,s,s)))
return A.eG(s,k,new A.cO(B.mo,A.cb(A.w(r,B.al,s,B.e,B.P,0,B.p),B.t,s,B.y,s,s,B.xi,s,s,B.ah),s),s,s,s,B.I3,s,B.db,s,new A.ba(j,B.a1),s)}}
C.H7.prototype={
C(d){var w,v=this,u=null,t=v.r
if(t==null)t=v.f.a?B.bu:B.bl
w=t.j(v.f.a?0.14:0.08)
return new A.C(B.tU,A.fJ(A.aE(!1,B.a3,!0,A.o(8),A.aN(!1,A.o(8),!0,new A.a4(30,30,A.V(v.d,t,u,u,u,16),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,v.e,u,u,u,u,u,u,u),B.f,w,0,u,u,u,u,u,B.ai),u,v.c,u,u,u),u)}}
C.at7.prototype={
fe(){var w,v,u=this,t=x.N,s=A.S(t,x.z)
s.n(0,"marker","ngmyFamilyTreeSync")
s.n(0,"version",1)
s.n(0,"code",u.a)
s.n(0,"ownerEmail",u.b)
s.n(0,"exportedAt",u.d.aa().af())
w=u.c
v=A.T(w).k("O<1,a9<n,@>>")
w=A.B(new A.O(w,new C.cjB(),v),v.k("aj.E"))
s.n(0,"trees",w)
w=u.e
if(w.a!==0)s.n(0,"familyBooks",w.j9(w,new C.cjC(),t,x.fO))
return s}}
C.at8.prototype={
R(){return new C.aHv(A.a([],x.bF))},
gd6(){return this.c}}
C.aHv.prototype={
Y(){this.a4()
this.Lu()},
Lu(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Lu=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.cjF(t.a.c),$async$Lu)
case 3:r=e
w=4
return A.b(C.BN(t.a.c),$async$Lu)
case 4:q=e
p=t.a
if(!p.r)s=p.e||J.rM(q,new C.eb6(t))
else s=!1
if(t.c==null){w=1
break}t.l(new C.eb7(t,r,s))
case 1:return A.h(u,v)}})
return A.i($async$Lu,v)},
zV(d){var w=null,v=this.c
if(v==null)return
v.M(x.q).f.T(A.b3(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
Mm(d,e){return this.cQ3(d,e)},
cQ3(d,e){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this
var $async$Mm=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.r){w=1
break}q.l(new C.ebb(q,e))
t=3
w=6
return A.b(d.$0(),$async$Mm)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null){q.l(new C.ebc(q))
$.eP.mX()}w=r.pop()
break
case 5:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Mm,v)},
a_1(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a_1=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.q0(r,s.c,s.e),$async$a_1)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.Mm(new C.eb3(t),"Preparing download\u2026"),$async$a_1)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a_1,v)},
a_5(d){return this.bXf(d)},
bXf(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a_5=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.q0(r,s.c,s.e),$async$a_5)
case 3:if(!f||t.c==null){w=1
break}w=4
return A.b(t.Mm(new C.eb4(t,d),"Preparing file\u2026"),$async$a_5)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a_5,v)},
ajO(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m
var $async$ajO=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.ya.cq().O3(B.Ut,B.vu,!0),$async$ajO)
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
o=A.k2(o,0,null)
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
case 6:u=A.I1()
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ajO,v)},
a_J(d){return this.c6O(d)},
c6O(d){var w=0,v=A.j(x.H),u=this
var $async$a_J=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Mm(new C.eb5(u,d),"Restoring family trees\u2026"),$async$a_J)
case 2:return A.h(null,v)}})
return A.i($async$a_J,v)},
a_I(){var w=0,v=A.j(x.H),u,t=this,s
var $async$a_I=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.ajO(),$async$a_I)
case 3:s=e
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(t.a_J(s),$async$a_I)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a_I,v)},
a57(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a57=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.q0(r,s.c,s.e),$async$a57)
case 3:if(!e||t.c==null){w=1
break}w=4
return A.b(t.Mm(new C.eba(t),"Creating QR code\u2026"),$async$a57)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a57,v)},
a4H(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a4H=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!A.Ea()){t.zV("Use a phone camera to scan, or upload the backup file on desktop.")
w=1
break}s=t.c
s.toString
w=3
return A.b(A.a6(s,!1).c8(A.e5(new C.eb8(),!0,null,x.N)),$async$a4H)
case 3:r=e
w=r!=null&&B.a.i(r).length!==0?4:5
break
case 4:w=6
return A.b(t.a_J(r),$async$a4H)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$a4H,v)},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===B.I,n=o?B.CJ:B.hZ,m=o?D.an1:B.aT,l=o?B.aM:B.bP,k=o?B.aT:B.ay,j=new C.dnT(n,m,l,k,o?B.bQ:B.bl)
l=A.aI(p,p,p,p,A.V(B.eI,k,p,p,p,20),p,p,p,new C.ebe(d),p,p,p,p,p,p)
w=q.a.r?"Restore family tree":"Family tree sync"
w=A.eS(p,p,p,!0,!0,n,p,1,!0,p,0,!1,p,!1,p,p,l,p,!0,0,p,p,p,p,A.c(w,p,p,p,p,p,p,A.l(p,p,k,p,p,p,p,p,p,p,p,17,p,p,B.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
l=q.a
v=l.r
l=l.e
u=x.p
t=A.a([],u)
if(q.e){s=q.a.e?"Scannable backup":"2 scans max"
B.d.u(t,A.a([A.E(C.dnr(!0,B.jJ,B.aH,B.aH,q.r?p:q.gcGe(),j,s,"Show restore QR"),1),B.ar],u))}s=q.e
r=q.r?p:q.gcCf()
t.push(A.E(C.dnr(!s,B.jK,B.b4,B.bj,r,j,"From another phone","Scan QR to restore"),1))
t=A.A(t,B.l,p,B.e,B.i,0,p,p)
r=A.a([],u)
if(q.e)B.d.u(r,A.a([A.E(C.dnr(!1,B.hR,B.aZ,B.bW,q.r?p:q.gbX8(),j,"Photos & books included","Download all trees"),1),B.ar],u))
s=q.a.r?"Restore shared file":"From saved file"
r.push(A.E(C.dnr(!1,Q.At,B.as,B.aQ,q.r?p:q.gc6L(),j,s,"Upload backup file"),1))
l=A.a([new C.bjZ(v,l,p),B.lr,new C.afc(j,"QR restore",p),B.T,t,B.dg,new C.afc(j,"Backup files",p),B.T,A.A(r,B.l,p,B.e,B.i,0,p,p)],u)
if(q.e&&J.ab(q.d)>1&&q.a.f==null){v=A.a([B.lr,new C.afc(j,"One tree",p),B.T],u)
B.d.u(v,J.b8(q.d,new C.ebf(q,j),x.l))
B.d.u(l,v)}l=A.a([A.ci(l,p,p,Av.a2W,p,p,B.ah,!1)],u)
if(q.r){v=A.o(18)
t=A.K(B.aZ.j(0.35),B.r,1)
s=A.a([new A.ac(0,B.G,B.v.j(o?0.3:0.1),B.dw,20)],x.V)
r=q.f
if(r==null)r="Working\u2026"
l.push(A.ao(24,A.bn(!0,A.q(p,A.A(A.a([Aw.aXI,B.bb,A.E(A.c(r,p,p,p,p,p,p,A.l(p,p,k,p,p,p,p,p,p,p,p,13,p,p,B.O,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),1)],u),B.l,p,B.e,B.i,0,p,p),B.f,p,p,new A.p(m,p,t,v,s,p,B.m),p,p,p,p,A1.Du,p,p,p),!0,!1,B.ag,!0,!1),p,p,20,20,p,p))}return A.c6(w,n,new A.am(B.a0,p,B.ac,B.t,l,p),p,!1,!1,p,p)}}
C.dnT.prototype={}
C.bjZ.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w="Upload a file or scan a QR from someone who shared their tree. View only until you create your own tree."
else w=this.e?"Photos and family books stay on this device. Admin skips cloud codes.":"Full trees stay local. QR works 2 times \u2014 names & dates sync to cloud only."
v=A.o(24)
u=A.a([new A.ac(0,B.G,B.aZ.j(0.32),B.ky,28)],x.V)
t=A.ao(p,A.V(B.vN,B.c.j(0.07),p,p,p,110),p,p,p,-20,-10,p)
s=B.c.j(0.16)
r=A.o(18)
q=x.p
return A.q(p,new A.am(B.a0,p,B.ac,B.t,A.a([t,new A.C(B.ad,A.A(A.a([A.q(p,D.c83,B.f,p,p,new A.p(s,p,A.K(B.c.j(0.35),B.r,1.5),r,p,p,B.m),p,56,p,p,p,p,p,56),B.pw,A.E(A.w(A.a([D.h6w,B.N,A.c(w,p,p,p,p,p,p,A.l(p,p,B.c.j(0.9),p,p,p,p,p,p,p,p,13,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],q),B.B,p,B.e,B.i,0,B.p),1)],q),B.B,p,B.e,B.i,0,p,p),p)],q),p),B.f,p,p,new A.p(p,p,p,v,u,D.cgk,B.m),p,p,p,p,p,p,p,p)}}
C.afc.prototype={
C(d){var w=null
return A.A(A.a([A.q(w,w,B.f,w,w,new A.p(B.aZ,w,w,A.o(2),w,w,B.m),w,14,w,w,w,w,w,3),B.aa,A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.l(w,w,this.c.e,w,w,w,w,w,w,w,w,11,w,w,B.C,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.i,0,w,w)}}
C.bjX.prototype={
C(d){var w,v,u,t,s,r=this,q=null,p=r.x,o=A.o(18),n=A.o(18),m=r.c,l=r.y,k=l?B.aH.j(0.4):m.c
k=A.K(k,B.r,l?1.5:1)
l=l?A.a([new A.ac(0,B.G,B.aH.j(0.1),B.cO,12)],x.V):q
w=p==null?0.45:1
v=r.w.j(0.14)
u=A.o(12)
t=r.r
s=A.K(t.j(0.35),B.r,1)
return A.aE(!1,B.a3,!0,q,A.aN(!1,o,!0,A.eK(A.d4(new A.C(E.a2y,A.w(A.a([A.q(q,A.V(r.d,t,q,q,q,22),B.f,q,q,new A.p(v,q,s,u,q,q,B.m),q,q,q,q,B.vr,q,q,q),B.ae,A.c(r.e,q,q,q,q,q,q,A.l(q,q,m.d,q,q,q,q,q,q,q,q,13,q,q,B.u,q,1.2,!0,q,q,q,q,q,q,q,q),q,q,q),B.bs,A.c(r.f,q,q,q,q,q,q,A.l(q,q,m.e,q,q,q,q,q,q,q,q,11,q,q,B.cD,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],x.p),B.B,q,B.e,B.i,0,B.p),q),w),q,new A.p(m.b,q,k,n,l,q,B.m),q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,p,q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.ai)}}
C.bk1.prototype={
C(d){var w=this,v=null,u=A.o(18),t=A.o(18),s=w.c,r=A.K(s.c,B.r,1),q=B.aZ.j(0.14),p=A.o(12),o=s.e,n=x.p
return A.aE(!1,B.a3,!0,v,A.aN(!1,u,!0,A.eK(new A.C(B.f3,A.A(A.a([A.q(v,D.c7d,B.f,v,v,new A.p(q,v,A.K(B.aZ.j(0.35),B.r,1),p,v,v,B.m),v,v,v,v,B.vr,v,v,v),B.bb,A.E(A.w(A.a([A.c(w.d,v,v,v,v,v,v,A.l(v,v,s.d,v,v,v,v,v,v,v,v,v,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(""+w.e+" members",v,v,v,v,v,v,A.l(v,v,o,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],n),B.B,v,B.e,B.i,0,B.p),1),A.V(B.hR,o,v,v,v,20)],n),B.l,v,B.e,B.i,0,v,v),v),v,new A.p(s.b,v,r,t,v,v,B.m),v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v),B.f,B.L,0,v,v,v,v,v,B.ai)}}
C.a1S.prototype={
R(){return new C.aHu()},
gd6(){return this.c}}
C.aHu.prototype={
Y(){this.a4()
this.acn()},
acn(){var w=0,v=A.j(x.H),u=this,t
var $async$acn=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(R.b6X(u.a.c,B.Fm),$async$acn)
case 2:t=e
if(u.c!=null)u.l(new C.eaZ(u,t))
return A.h(null,v)}})
return A.i($async$acn,v)},
ale(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$ale=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}q.l(new C.eb_(q))
t=4
p=R.hIH(q.a.d,B.Fm)
if(p==null){n=A.be("Could not read this QR code.")
throw A.Y(n)}n=q.a
m=n.c
l=n.d
w=7
return A.b(R.avu(n.e,m,l,B.Fm,p,n.f),$async$ale)
case 7:if(q.c==null){r=[1]
w=5
break}q.l(new C.eb0(q))
q.c.M(x.q).f.T(D.fHK)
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
if(q.c!=null)q.l(new C.eb1(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ale,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.I,o=p?B.o_:B.nk,n=p?B.j2:B.c,m=r.a.f,l=m>=999?"Unlimited (admin)":""+m+" scans left"
m=A.eS(q,q,q,!0,!0,o,q,1,!0,q,0,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,D.hno,q,q,q,1,q,!0)
w=A.o(24)
v=A.K(B.aZ.j(0.35),B.r,1)
u=A.qA(q,q,!1,r.a.d,q,!0,!0,q,!1,B.c)
t=A.c(l,q,q,q,q,q,q,A.l(q,q,B.aZ,q,q,q,q,q,q,q,q,q,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=x.p
w=A.E(A.q(q,A.w(A.a([B.N,u,B.by,t,B.N,A.c("Scan on another phone to restore photos, family book, and all tree details. Works only 2 times total.",q,q,q,q,q,q,A.l(q,q,p?B.aR:B.ao,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s),B.l,q,B.ba,B.i,0,B.p),B.f,q,q,new A.p(n,q,v,w,q,q,B.m),q,q,q,q,B.ad,q,q,1/0),1)
v=r.a.e
v=A.c("Code: "+v,q,q,q,q,q,q,A.l(q,q,p?B.ab:B.bx,q,q,q,q,q,q,q,q,q,q,q,B.O,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
u=r.d
t=u||r.e===!0?q:r.gcBX()
if(u)u=B.LJ
else u=A.V(r.e===!0?B.h3:Ab.a4p,q,q,q,q,q)
w=A.a([w,B.ae,v,B.ae,new A.a4(1/0,q,A.eo(u,q,A.c(r.e===!0?"Saved in QR Generator":"Save to QR Generator",q,q,q,q,q,q,B.cg,q,q,q),t,A.dj(q,q,q,q,q,q,q,q,q,B.aZ,q,B.hw,q,q,q,new A.ax(B.aZ.j(0.55),1,B.r,-1),q,q,q,q)),q)],s)
if(r.e===!0)w.push(new A.C(B.hp,A.c("Labeled \u201cNGMY Family Tree\u201d in Hub \u2192 QR Code Generator \u2192 Saved. Delete it there to save a new one.",q,q,q,q,q,q,A.l(q,q,p?B.aE:B.ao,q,q,q,q,q,q,q,q,11,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),B.K,q,q),q))
w.push(B.T)
w.push(new A.a4(1/0,q,A.bI(Ah.BQ,q,new C.eb2(d),A.bp(B.aZ,q,q,q,q,B.hw,q,q,q,q,q,q)),q))
return A.c6(m,o,new A.C(B.ad,A.w(w,B.l,q,B.e,B.i,0,B.p),q),q,!1,!1,q,q)}}
C.a1T.prototype={
R(){return new C.bpl(A.Al(B.zr,B.oJ,B.vU))}}
C.bpl.prototype={
t(){this.d.t()
this.a3()},
C(d){var w=null
return A.c6(A.eS(w,w,w,!0,!0,B.v,w,1,!0,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.heT,w,w,w,1,w,!0),B.v,A.Ak(this.d,B.c1,new C.ebg(this,d)),w,!1,!1,w,w)}}
C.b2F.prototype={
C(d){var w=null
return A.c(this.c,w,w,w,w,w,w,A.l(w,w,w,w,w,w,w,w,"Noto Color Emoji",B.TV,w,this.d,w,w,w,w,1,!0,w,w,w,w,w,w,w,w),w,w,w)}}
C.mr.prototype={}
C.a8U.prototype={
R(){return new C.boZ(null,null)}}
C.boZ.prototype={
Y(){var w=this,v=null
w.a4()
w.d=A.br(v,B.tL,v,1,v,w)
w.e=A.br(v,B.o3,v,1,v,w)
w.a.toString
w.d.cU(0)
w.e.cU(0)},
bB(d){var w,v,u=this
u.bJ(d)
u.a.toString
w=u.d
w===$&&A.d()
v=w.r
if(!(v!=null&&v.a!=null))w.cU(0)
w=u.e
w===$&&A.d()
v=w.r
if(!(v!=null&&v.a!=null))w.cU(0)},
t(){var w=this.d
w===$&&A.d()
w.t()
w=this.e
w===$&&A.d()
w.t()
this.bD_()},
C(d){var w,v,u=this,t=B.d.du(D.a8A,new C.dX8(u),new C.dX9())
u.a.toString
w=u.d
w===$&&A.d()
v=u.e
v===$&&A.d()
return A.cHN(A.ca(new A.hy(A.a([w,v],x.dS)),new C.dXa(u,t),null),!0)}}
C.boY.prototype={
a5(d,e){var w,v,u,t,s,r,q,p=this
switch(p.b){case"construction":p.b72(d,e)
break
case"house":p.mC(d,e,D.dqJ)
w=p.c
v=0.5+0.5*Math.sin(w*3.141592653589793*2)
u=e.gdn()
$.U()
t=A.M()
t.r=B.c.j(0.18+v*0.12).gp(0)
d.P(new A.m(e.a*0.5,e.b*0.38),u*(0.22+v*0.06),t)
p.mI(d,e,B.c.j(0.4),-w*3.141592653589793*2,20)
p.Cw(d,e,12)
p.zu(d,e,B.lB,5,14)
break
case"grocery":p.cqw(d,e)
break
case"calculator":p.cqd(d,e)
break
case"lumber":p.cqE(d,e)
break
case"kitchen":p.cqz(d,e)
break
case"landscape":p.mC(d,e,D.drk)
s=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
w=e.b
u=w*0.72
s.E(new A.b_(0,u))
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
p.zu(d,e,B.iQ,4,18)
break
case"plumbing":p.cqO(d,e)
break
case"electrical":p.mC(d,e,D.dEe)
w=p.c
q=(Math.sin(w*3.141592653589793*4)+1)/2
$.U()
u=A.M()
u.r=B.c.j(q*0.12).gp(0)
d.aF(new A.a5(0,0,0+e.a,0+e.b),u)
p.mI(d,e,B.c.j(0.5+q*0.3),-w*3.141592653589793*3,10)
p.mI(d,e,B.oY.j(0.35+q*0.2),p.d*3.141592653589793*4,18)
p.Cw(d,e,10)
break
case"store":p.cqY(d,e)
break
case"paint_remodel":p.cqJ(d,e)
break
case"roofing":p.cqQ(d,e)
break
case"warehouse":p.cr4(d,e)
break
case"vehicles":p.cr2(d,e)
break
case"farm":p.cqq(d,e)
break
case"restaurant":p.cqP(d,e)
break
case"tools":p.cr0(d,e)
break
case"wallet":p.cr3(d,e)
break
case"concrete":p.cqj(d,e)
break
case"blueprint":p.cqb(d,e)
break
default:p.b72(d,e)}},
mC(d,e,f){var w,v=new A.a5(0,0,0+e.a,0+e.b)
$.U()
w=A.M()
w.san(new A.a7(B.ax,B.aC,B.w,f,null,null).aB(0,v))
d.aF(v,w)},
mI(d,e,f,g,h){var w,v,u,t=new A.m(e.a/2,e.b/2),s=e.gdn()/2-h
$.U()
w=A.M()
w.b=B.af
w.c=2.4
w.r=f.gp(0)
for(v=0;v<24;++v){u=v/24*3.141592653589793*2+g
d.cT(A.c0(t,s),u,u+0.1439896632895322-u,!1,w)}},
zu(d,e,f,g,h){var w,v,u,t,s,r,q=e.a/2,p=e.b/2,o=e.gdn()/2-h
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
b72(d,e){var w,v=this
v.mC(d,e,D.dCk)
w=v.c
v.mI(d,e,B.c.j(0.55),w*3.141592653589793*2,12)
v.mI(d,e,B.bO.j(0.45),-w*3.141592653589793*1.4,22)
v.bV5(d,e,B.i1,w)
v.zu(d,e,B.c.j(0.7),6,8)},
bV5(d,e,f,g){var w,v,u,t,s,r
$.U()
w=A.M()
w.r=f.j(0.35).gp(0)
for(v=e.b,u=g*3.141592653589793*2,t=16+(e.a-32),s=0;s<3;++s){r=v*(0.25+s*0.22)+Math.sin(u+s)*4
d.aF(new A.a5(16,r,t,r+3),w)}},
cqw(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mC(d,e,D.cCm)
for(w=l.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<6;++t){s=w+t*1.1
r=B.n.F(t,3)
q=Math.sin(s)
p=B.n.ao(t,3)
o=Math.cos(s*0.8)
n=B.n.F(t,2)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=D.doG[B.n.F(t,4)].j(0.85).gp(0)
d.P(new A.m(v*(0.15+r*0.28)+q*8,u*(0.18+p*0.55)+o*10),7+n*2,m)}l.mI(d,e,B.c.j(0.35),w,16)
l.zu(d,e,B.iQ,5,12)},
cqd(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
i.mC(d,e,D.cCu)
w=i.c*3.141592653589793
v=w*2
u=0.5+0.5*Math.sin(v)
t=e.a
s=e.b
r=e.gdn()
$.U()
q=A.M()
q.r=B.c.j(0.1+u*0.12).gp(0)
d.P(new A.m(t/2,s/2),r*(0.18+u*0.08),q)
p=A.h2(h,B.cK,h,h,h,h,B.a8,B.ca,h,B.e6,B.cb)
for(o=0;o<6;++o){n=v+o*0.9
r=D.dtk[o]
q=B.c.j(0.35+0.25*Math.sin(n))
m=B.n.F(o,2)
p.sb_(0,new A.eI(r,h,h,B.cW,h,h,h,h,h,h,new A.H(!0,q,h,h,h,h,14+m*4,B.C,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.eO()
p.a5(d,new A.m(t*(0.08+B.n.F(o,3)*0.3)+Math.sin(n)*6,s*(0.12+B.n.ao(o,3)*0.62)+Math.cos(n)*5))}for(v=i.d,r=v*3.141592653589793,q=r*2,o=0;o<6;++o){n=q+o*0.85
m=D.cCx[o]
l=B.l7.j(0.28+0.3*Math.sin(n))
k=B.n.F(o,2)
p.sb_(0,new A.eI(m,h,h,B.cW,h,h,h,h,h,h,new A.H(!0,l,h,h,h,h,12+k*3,B.C,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.eO()
p.a5(d,new A.m(t*(0.55+B.n.F(o,3)*0.12)+Math.cos(n)*7,s*(0.08+B.n.ao(o,3)*0.38)+Math.sin(n)*6))}i.mI(d,e,B.c.j(0.35),w*1.5,14)
i.mI(d,e,B.eQ.j(0.55),-v*3.141592653589793*2,8)
i.mI(d,e,B.oS.j(0.4),r*2.8,22)
i.zu(d,e,B.pS,8,10)
i.Cw(d,e,14)
for(w=v*0.35,t-=12,o=0;o<4;++o){j=s*B.h.F(w+o*0.22,0.9)
$.U()
v=new A.ar(B.V,B.S,B.X,B.Y,B.W)
v.r=B.c.j(0.08+0.06*Math.sin(q+o)).gp(0)
v.c=1.2
d.ag(new A.m(12,j),new A.m(t,j),v)}},
cqE(d,e){var w,v,u,t,s,r,q,p,o=this
o.mC(d,e,W.aE_)
for(w=o.c*3.141592653589793*2,v=e.b*0.14,u=20+(e.a-40),t=0;t<5;++t){s=Math.sin(w+t*0.7)
r=v+t*v
q=A.bx(new A.a5(20,r,u,r+10),B.hv)
$.U()
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=A.ap(B.hd,B.nP,(s+1)/2).gp(0)
d.aq(q,p)}o.mI(d,e,B.hd.j(0.35),w,15)
o.Cw(d,e,8)},
cqz(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mC(d,e,D.dpe)
for(w=l.c,v=w*3.141592653589793*2,u=e.a,t=e.b,s=0;s<8;++s){r=v+s*0.75
q=(Math.sin(r)+1)/2
p=B.h.F(s*0.11,0.85)
o=Math.sin(r*1.3)
n=B.h.F(s*0.13,0.7)
$.U()
m=new A.ar(B.V,B.S,B.X,B.Y,B.W)
m.r=B.c.j(0.25+q*0.55).gp(0)
d.P(new A.m(u*(0.1+p)+o*12,t*(0.15+n)),2+q*3,m)}l.mI(d,e,B.bO.j(0.4),-w*3.141592653589793*2.2,11)
l.zu(d,e,B.qV,4,14)},
cqO(d,e){var w,v,u,t,s,r,q,p,o,n=this
n.mC(d,e,D.dbH)
for(w=e.a,v=Math.abs(w),u=e.b,t=Math.abs(u),s=n.c*0.08,w/=2,u*=0.55,r=0;r<3;++r){q=Math.min(v,t)
p=B.h.F(s,0.12)
$.U()
o=new A.ar(B.V,B.S,B.X,B.Y,B.W)
o.b=B.af
o.c=2
o.r=B.c.j(0.45-r*0.12).gp(0)
d.P(new A.m(w,u),q*(0.12+r*0.14+p),o)}n.zu(d,e,B.pV,6,12)
n.mI(d,e,B.c.j(0.3),-n.d*3.141592653589793*2,18)},
cqY(d,e){var w,v,u,t,s,r,q,p=this
p.mC(d,e,D.cQs)
for(w=p.c*3.141592653589793*2,v=e.a-28,u=v/4-4,t=0;t<4;++t){s=Math.sin(w+t*1.5)
r=14+t*v/4
r=A.bx(new A.a5(r,14,r+u,22),B.jM)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=A.ap(B.fB,B.bO,(s+1)/2).gp(0)
d.aq(r,q)}p.mI(d,e,B.c.j(0.3),w,16)
p.Cw(d,e,8)
p.zu(d,e,B.wY,5,13)},
cqJ(d,e){var w,v,u,t,s,r,q
this.mC(d,e,D.diX)
for(w=this.c,v=e.a,u=e.b,t=0;t<4;++t){s=B.h.F(w+t*0.2,1)
r=v*(0.18+t*0.18)
q=u*(0.15+s*0.55)
q=A.bx(new A.a5(r,q,r+8,q+(18+s*22)),B.iF)
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=[B.iL,B.dH,B.bO,B.ek][t].j(0.85).gp(0)
d.aq(q,r)}this.mI(d,e,B.c.j(0.45),w*3.141592653589793*2.5,13)},
cqQ(d,e){var w,v,u,t,s,r,q
this.mC(d,e,D.dfT)
for(w=e.b,v=this.c*0.35,u=e.a,t=0;t<8;++t){s=w*(0.12+B.h.F(v+t*0.12,0.75))
r=B.n.F(t,4)*0.22
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=B.c.j(0.25).gp(0)
q.c=1.5
d.ag(new A.m(u*(0.1+r),s),new A.m(u*(0.18+r),s+10),q)}this.zu(d,e,B.cG,7,11)},
cr4(d,e){var w,v,u,t,s,r,q,p
this.mC(d,e,D.cTj)
for(w=this.c,v=w*3.141592653589793*2,u=e.b*0.55,t=e.a-44,s=0;s<4;++s){r=v+s
q=22+s*16
p=u-s*14+Math.sin(r)*4
p=A.bx(new A.a5(q,p,q+(t-s*8),p+16),B.hv)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=A.ap(B.cG,B.aT,(Math.sin(r)+1)/2).gp(0)
d.aq(p,q)}this.mI(d,e,B.c.j(0.35),-w*3.141592653589793*1.8,15)},
cr2(d,e){var w,v,u,t,s,r,q
this.mC(d,e,D.dJ1)
for(w=e.a,v=this.c*0.45,u=e.b,t=0;t<5;++t){s=w*(B.h.F(v+t*0.18,1.1)-0.05)
r=u*(0.62+B.n.F(t,2)*0.08)
r=A.bx(new A.a5(s,r,s+28,r+8),B.hv)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=B.c.j(0.35+t*0.08).gp(0)
d.aq(r,q)}this.Cw(d,e,6)},
cqq(d,e){var w,v,u,t,s,r,q,p
this.mC(d,e,D.dnB)
w=this.c*3.141592653589793*2
v=Math.sin(w)
u=e.a
t=e.b
$.U()
s=A.M()
s.r=B.oY.j(0.75).gp(0)
d.P(new A.m(u*0.82,t*0.18),14+(0.5+0.5*v)*4,s)
for(v=t*0.72,t*=0.52,r=0;r<6;++r){s=Math.sin(w+r)
q=u*(0.12+r*0.14)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.i_.j(0.85).gp(0)
p.c=3
d.ag(new A.m(q,v),new A.m(q+s*6,t),p)}this.mI(d,e,B.oY.j(0.35),w,14)},
cqP(d,e){var w,v,u,t,s,r,q=this
q.mC(d,e,D.dqw)
for(w=q.c*3.141592653589793*2,v=e.a,u=e.b*0.42,t=0;t<4;++t){s=A.c1(new A.m(v*(0.28+t*0.16),u+Math.sin(w+t*0.9)*8),18,10)
$.U()
r=new A.ar(B.V,B.S,B.X,B.Y,B.W)
r.r=B.c.j(0.22).gp(0)
d.c5(s,r)}q.zu(d,e,B.qV,5,16)
q.Cw(d,e,7)},
cr0(d,e){var w,v,u,t,s,r,q,p,o=this
o.mC(d,e,D.dG7)
w=o.c
v=w*3.141592653589793
o.mI(d,e,B.nP.j(0.55),v*3,10)
o.mI(d,e,B.c.j(0.25),-w*3.141592653589793*2,24)
for(w=v*2,v=e.a/2,u=e.b/2,t=0;t<3;++t){s=w+t*2.1
r=Math.cos(s)
q=Math.sin(s)
$.U()
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.nP.j(0.8).gp(0)
d.P(new A.m(v+r*34,u+q*22),4,p)}},
cr3(d,e){var w,v,u,t,s,r,q,p,o=this
o.mC(d,e,D.dJP)
for(w=o.c*3.141592653589793,v=w*2,u=e.a,t=e.b,s=0;s<5;++s){r=(Math.sin(v+s*1.2)+1)/2
q=u*(0.2+s*0.03)
p=t*(0.28+r*0.08)
p=A.bx(new A.a5(q,p,q+36,p+22),B.jM)
$.U()
q=new A.ar(B.V,B.S,B.X,B.Y,B.W)
q.r=A.ap(B.iQ,B.oY,r).gp(0)
d.aq(p,q)}o.Cw(d,e,9)
o.mI(d,e,B.c.j(0.4),w*2.2,12)},
cqj(d,e){var w,v,u,t,s,r,q,p
this.mC(d,e,D.dwB)
w=this.c*3.141592653589793*2
v=e.a/2
u=e.b*0.55
t=A.c0(new A.m(v,u),34)
$.U()
s=A.M()
s.b=B.af
s.c=5
s.r=B.c.j(0.45).gp(0)
d.cT(t,w,3.7699111843077517,!1,s)
for(r=0;r<6;++r){q=w+r*1.05
t=Math.cos(q)
s=Math.sin(q)
p=new A.ar(B.V,B.S,B.X,B.Y,B.W)
p.r=B.bP.j(0.85).gp(0)
d.P(new A.m(v+t*34,u+s*34),3,p)}},
cqb(d,e){var w,v,u,t,s,r,q
this.mC(d,e,D.drJ)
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
u.r=B.dH.j(0.45).gp(0)
d.aF(new A.a5(0,q,0+v,q+6),u)
this.mI(d,e,B.lB.j(0.45),-r*3.141592653589793*2,11)},
aE(d){return d.c!==this.c||d.d!==this.d||d.b!==this.b}}
C.awf.prototype={
a2d(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a2d=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.aUK(),$async$a2d)
case 3:r=e
if(r==null){w=1
break}s=t.c
w=s!=null&&s!==r?4:5
break
case 4:w=6
return A.b(C.abb(s),$async$a2d)
case 6:case 5:t.d.$1(r)
case 1:return A.h(u,v)}})
return A.i($async$a2d,v)},
ajP(d){return this.ctt(d)},
ctt(d){var w=0,v=A.j(x.H),u=this,t
var $async$ajP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.iMR(d),$async$ajP)
case 2:t=f
if(t!=null)u.d.$1(t)
return A.h(null,v)}})
return A.i($async$ajP,v)},
C(d){var w,v,u=null,t=A.Q(d),s=this.c,r=s!=null&&B.a.i(s).length!==0
s=r?s:"ngmy:thumb:construction"
t=t.ax.a===B.I?B.kh:B.iO
w=x.p
v=A.a([C.aV6(!0,B.ta,1/0,B.q9,u,s,1/0)],w)
if(!r)v.push(new A.bP(new A.p(u,u,u,u,u,new A.a7(B.aY,B.b2,B.w,A.a([B.L,B.v.j(0.35)],x.O),u,u),B.m),B.bn,new A.bK(B.aY,u,u,new A.C(B.tN,A.c("Pick a theme or your own photo",u,u,u,u,u,u,A.l(u,u,B.c.j(0.92),u,u,u,u,u,u,u,u,11,u,u,B.O,u,u,!0,u,u,u,u,u,B.aEZ,u,u),u,u,u),u),u),u))
v.push(A.ao(8,A.A(A.a([A.E(A.dg(D.c0o,u,D.h2x,new C.ctw(this,d),A.bp(B.aZ,u,u,u,B.c,u,B.jE,u,u,u,u,B.cp)),1),B.aa,A.E(A.eo(D.c9o,u,D.hi6,this.gck_(),A.dj(u,u,B.v.j(0.35),u,u,u,u,u,u,B.c,u,u,B.jE,u,u,D.b9J,u,u,u,B.cp)),1)],w),B.l,u,B.e,B.i,0,u,u),u,u,8,8,u,u))
return new A.fD(1.7777777777777777,A.aE(!1,B.a3,!0,B.ta,new A.am(B.a0,u,B.b7,B.t,v,u),B.ap,t,0,u,u,u,u,u,B.ai),u)}}
C.aPM.prototype={
b0(){this.ba()
this.b8()
this.dU()},
t(){var w=this,v=w.bf$
if(v!=null)v.a8(0,w.gdP())
w.bf$=null
w.a3()}}
C.aY4.prototype={}
C.aY3.prototype={}
C.aW7.prototype={}
C.a0s.prototype={
R(){return new C.aCA()}}
C.aCA.prototype={
Y(){var w,v,u=this
u.a4()
u.a.toString
w=new A.bd("",B.bc,B.aP)
v=$.ay()
u.d!==$&&A.aW()
u.d=new A.au(w,v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.ay()
w.V$=0
this.a3()},
M9(){var w,v,u=this,t=u.d
t===$&&A.d()
w=B.a.i(t.a.a)
if(w.length===0){u.c.M(x.q).f.T(D.fIf)
return}t=u.c
t.toString
v=u.e
A.a6(t,!1).N(new C.aY4(w,v))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.Q(d).ax.a===B.I,l=m?B.ep:B.c,k=A.o(20),j=A.q(n,D.c91,B.f,n,n,new A.p(B.aZ.j(0.15),n,n,A.o(12),n,n,B.m),n,44,n,n,n,n,n,44),i=A.c("Create Project",n,n,n,n,n,n,A.l(n,n,m?B.aT:B.ay,n,n,n,n,n,n,n,n,18,n,n,B.u,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.E(A.w(A.a([i,B.bs,A.c("Add a thumbnail and budget items after creating.",n,n,n,n,n,n,A.l(n,n,m?B.bu:B.bl,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.B,n,B.e,B.i,0,B.p),1)
j=A.A(A.a([j,B.bb,i,A.aI(n,n,n,n,A.V(B.cE,m?B.bu:B.bl,n,n,n,n),n,n,n,new C.deX(d),n,n,n,n,n,n)],h),B.l,n,B.e,B.i,0,n,n)
i=A.c("Project thumbnail (16:9)",n,n,n,n,n,n,A.l(n,n,m?B.bu:B.bl,n,n,n,n,n,n,n,n,12,n,n,B.O,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
w=A.c("Full animated preview \u2014 use Themes or Your photos below",n,n,n,n,n,n,A.l(n,n,m?B.bu:B.bl,n,n,n,n,n,n,n,n,11,n,n,B.cD,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
v=C.hIY(new C.deY(o),o.e)
u=o.d
u===$&&A.d()
t=A.l(n,n,m?B.aT:B.ay,n,n,n,n,n,n,n,n,n,n,n,B.a7,n,n,!0,n,n,n,n,n,n,n,n)
s=m?B.kh:B.iO
r=A.o(12)
q=A.o(12)
p=m?B.ew:B.bP
t=A.aP(n,B.M,!0,n,!0,B.t,n,A.aQ(),u,n,n,n,n,n,2,A.bB(n,new A.b6(4,r,B.dz),n,n,n,n,n,n,!0,new A.b6(4,q,new A.ax(p,1,B.r,-1)),n,n,n,n,n,s,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Kitchen remodel, Wedding, etc.",n,n,n,n,n,n,n,n,"Project name",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.y,!0,n,!0,n,!1,n,B.am,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new C.deZ(o),n,!1,n,n,!1,n,!0,n,B.ad,n,n,n,n,n,n,n,n,n,n,n,t,!0,B.a8,n,A_.LS,n,n,n,n)
u=m?B.aT:B.ay
m=m?B.ew:B.bP
return A.eG(n,l,new A.cO(B.mo,A.cb(A.w(A.a([j,B.aN,i,B.at,w,B.N,v,B.aN,t,B.by,A.A(A.a([A.E(A.dV(B.dy,new C.df_(d),A.dj(n,n,n,n,n,n,n,n,n,u,n,n,B.cq,n,new A.ba(A.o(12),B.a1),new A.ax(m,1,B.r,-1),n,n,n,n)),1),B.ar,A.E(A.bI(D.hin,n,o.ga5s(),A.bp(B.aZ,n,n,n,B.c,n,B.cq,n,new A.ba(A.o(12),B.a1),n,n,n)),1)],h),B.l,n,B.e,B.i,0,n,n)],h),B.B,n,B.e,B.P,0,B.p),B.t,n,B.y,n,n,B.Dx,n,n,B.ah),n),n,n,n,B.Dy,n,B.db,n,new A.ba(k,B.a1),n)}}
C.a0r.prototype={
R(){return new C.aCz()}}
C.aCz.prototype={
Y(){this.a4()
var w=$.ay()
this.d!==$&&A.aW()
this.d=new A.au(B.aw,w)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.ay()
w.V$=0
this.a3()},
M9(){var w,v=this.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0){this.c.M(x.q).f.T(D.fFR)
return}v=this.c
v.toString
A.a6(v,!1).N(new C.aY3(w))},
C(d){var w,v,u,t,s,r,q=null,p=A.Q(d).ax.a===B.I,o=p?B.ep:B.c,n=A.o(20),m=A.q(q,D.c5i,B.f,q,q,new A.p(B.bW.j(0.15),q,q,A.o(12),q,q,B.m),q,44,q,q,q,q,q,44),l=A.c("Create Family Tree",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,18,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),k=x.p
l=A.E(A.w(A.a([l,B.bs,A.c("Build generations with photos, notes, and profiles.",q,q,q,q,q,q,A.l(q,q,p?B.bu:B.bl,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],k),B.B,q,B.e,B.i,0,B.p),1)
m=A.A(A.a([m,B.bb,l,A.aI(q,q,q,q,A.V(B.cE,p?B.bu:B.bl,q,q,q,q),q,q,q,new C.deT(d),q,q,q,q,q,q)],k),B.l,q,B.e,B.i,0,q,q)
l=B.aZ.j(p?0.12:0.08)
w=A.o(12)
v=A.K(B.aZ.j(0.25),B.r,1)
u=A.V(B.arJ,B.aZ.j(0.9),q,q,q,18)
l=A.q(q,A.A(A.a([u,B.ar,A.E(A.c("Example: Historia ya M'Bembe",q,q,q,q,q,q,A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),1)],k),B.l,q,B.e,B.i,0,q,q),B.f,q,q,new A.p(l,q,v,w,q,q,B.m),q,q,q,q,B.bE,q,q,1/0)
w=this.d
w===$&&A.d()
v=A.l(q,q,p?B.aT:B.ay,q,q,q,q,q,q,q,q,q,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q)
u=p?B.kh:B.iO
t=A.o(12)
s=A.o(12)
r=p?B.ew:B.bP
v=A.aP(q,B.M,!0,q,!0,B.t,q,A.aQ(),w,q,q,q,q,q,2,A.bB(q,new A.b6(4,t,B.dz),q,q,q,q,q,q,!0,new A.b6(4,s,new A.ax(r,1,B.r,-1)),q,q,q,q,q,u,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"Enter your family name or title",q,q,q,q,q,q,q,q,"Family tree name",!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.y,!0,q,!0,q,!1,q,B.am,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,q,q,new C.deU(this),q,!1,q,q,!1,q,!0,q,B.ad,q,q,q,q,q,q,q,q,q,q,q,v,!0,B.a8,q,B.ls,q,q,q,q)
w=p?B.aT:B.ay
p=p?B.ew:B.bP
return A.eG(q,o,new A.cO(B.mo,A.cb(A.w(A.a([m,B.aN,l,B.az,v,B.by,A.A(A.a([A.E(A.dV(B.dy,new C.deV(d),A.dj(q,q,q,q,q,q,q,q,q,w,q,q,B.cq,q,new A.ba(A.o(12),B.a1),new A.ax(p,1,B.r,-1),q,q,q,q)),1),B.ar,A.E(A.bI(D.hpI,q,this.ga5s(),A.bp(B.bW,q,q,q,B.c,q,B.cq,q,new A.ba(A.o(12),B.a1),q,q,q)),1)],k),B.l,q,B.e,B.i,0,q,q)],k),B.B,q,B.e,B.P,0,B.p),B.t,q,B.y,q,q,B.Dx,q,q,B.ah),q),q,q,q,B.Dy,q,B.db,q,new A.ba(n,B.a1),q)}}
C.a_S.prototype={
R(){return new C.aBb()}}
C.aBb.prototype={
Y(){var w,v=this
v.a4()
w=$.ay()
v.d!==$&&A.aW()
v.d=new A.au(B.aw,w)
v.e!==$&&A.aW()
v.e=new A.au(new A.bd("1",B.bc,B.aP),w)
v.f!==$&&A.aW()
v.f=new A.au(B.aw,w)
v.r!==$&&A.aW()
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
v.a3()},
gLp(){var w,v=this.e
v===$&&A.d()
w=A.cA(B.a.i(v.a.a))
if(w==null||w<=0)return 1
return w},
gamZ(){var w=this.f
w===$&&A.d()
w=A.cA(B.a.i(w.a.a))
return w==null?0:w},
gb9T(){var w,v=this.w
if(v==="other"){v=this.r
v===$&&A.d()
w=B.a.i(v.a.a)
return w.length===0?"units":w}return v},
aTL(d){var w,v=B.h.D(this.gLp()+d,0.25,999999),u=B.h.b9(v),t=this.e
t===$&&A.d()
if(v===u)u=B.n.v(B.h.L(v))
else{u=B.h.a1(v,2)
w=A.ag("\\.?0+$",!0,!1,!1,!1)
u=A.aD(u,w,"")}t.sb_(0,u)
this.l(new C.cLR())},
aCy(d,e,f,g){var w=null,v=g!=null?A.V(g,B.aZ,w,w,w,20):w,u=d.a,t=u?B.kh:B.iO,s=A.o(14),r=A.o(14)
u=u?B.ew:B.bP
return A.bB(w,new A.b6(4,s,B.dz),w,B.bE,w,w,w,w,!0,new A.b6(4,r,new A.ax(u,1,B.r,-1)),w,w,w,w,w,t,!0,w,w,w,w,new A.b6(4,A.o(14),B.agG),w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,e,!0,!0,!1,w,v,w,w,w,w,w,w,w,w,w,w,w,w)},
ck0(d,e,f){return this.aCy(d,e,f,null)},
M9(){var w,v,u,t,s=this,r=s.d
r===$&&A.d()
w=B.a.i(r.a.a)
if(s.gamZ()<=0){s.c.M(x.q).f.T(D.fK9)
return}r=s.c
r.toString
v=s.gLp()
u=s.gamZ()
t=s.gb9T()
A.a6(r,!1).N(new C.aW7(w,v,u,t))},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.I,m=new C.uC(n),l=n?B.ep:B.c,k=A.o(24),j=x.O,i=A.a([B.aZ.j(0.22),B.bW.j(0.14)],j),h=A.o(14)
i=A.q(o,D.bZg,B.f,o,o,new A.p(o,o,A.K(B.aZ.j(0.35),B.r,1),h,o,new A.a7(B.a5,B.a9,B.w,i,o,o),B.m),o,48,o,o,o,o,o,48)
h=A.c("Add Budget Item",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,19,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
w=x.p
h=A.E(A.w(A.a([h,B.bs,A.c("Amount required \xb7 name optional",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,12,o,o,B.cD,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.i,0,B.p),1)
i=A.A(A.a([i,B.bb,h,A.aI(o,o,o,o,A.V(B.cE,n?B.bu:B.bl,o,o,o,o),o,o,o,new C.cLX(d),o,o,o,o,o,o)],w),B.l,o,B.e,B.i,0,o,o)
h=p.d
h===$&&A.d()
v=A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,o,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o)
v=A.aP(o,B.M,!0,o,!0,B.t,o,A.aQ(),h,o,o,o,o,o,2,p.aCy(m,"Item name (optional)","Lumber, paint, labor\u2026",B.Rg),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,A_.LS,o,o,o,o)
h=A.c("Units",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,12,o,o,B.C,o,o,!0,o,0.3,o,o,o,o,o,o),o,o,o)
u=n?B.kh:B.iO
t=A.o(14)
s=A.K(n?B.ew:B.bP,B.r,1)
r=A.aI(o,o,o,o,A.V(B.xB,n?B.aT:B.ay,o,o,o,20),o,o,o,new C.cLY(p),o,o,o,o,o,B.cp)
q=p.e
q===$&&A.d()
q=A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),q,o,o,o,o,o,2,D.caX,B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.ej,o,o,o,1,o,o,!1,"\u2022",o,new C.cLZ(p),o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,16,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),!0,B.K,o,B.an,o,o,o,o)
u=A.q(o,A.A(A.a([r,new A.a4(52,o,q,o),A.aI(o,o,o,o,A.V(B.ii,n?B.aT:B.ay,o,o,o,20),o,o,o,new C.cM_(p),o,o,o,o,o,B.cp)],w),B.l,o,B.e,B.P,0,o,o),B.f,o,o,new A.p(u,o,s,t,o,o,B.m),o,o,o,o,o,o,o,o)
t=p.f
t===$&&A.d()
s=A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,16,o,o,B.O,o,o,!0,o,o,o,o,o,o,o,o)
s=A.A(A.a([u,B.ar,A.E(A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),t,o,o,o,o,o,2,p.aCy(m,"Amount","0.00",B.hE),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.ej,o,o,o,1,o,o,!1,"\u2022",o,new C.cM0(p),o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,s,!0,B.a8,o,B.an,o,o,o,o),1)],w),B.B,o,B.e,B.i,0,o,o)
t=x.gv
u=A.B(new A.O(D.djy,new C.cM1(p,m),t),t.k("aj.E"))
i=A.a([i,B.by,v,B.az,h,B.N,s,B.ae,A.bV(B.bF,u,B.bp,o,6,6)],w)
if(p.w==="other"){h=p.r
h===$&&A.d()
v=A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
B.d.u(i,A.a([B.T,A.aP(o,B.M,!1,o,!0,B.t,o,A.aQ(),h,o,o,o,o,o,2,p.ck0(m,"Custom unit","rolls, sheets, trips\u2026"),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cM2(p),o,o,o,!1,o,o,!1,o,!0,o,B.ad,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,B.ls,o,o,o,o)],w))}i.push(B.aN)
h=B.aZ.j(n?0.18:0.1)
j=A.a([h,B.bW.j(n?0.12:0.06)],j)
h=A.o(16)
v=A.K(B.aZ.j(0.35),B.r,1)
u=A.c("Line total",o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,11,o,o,B.O,o,o,!0,o,0.4,o,o,o,o,o,o),o,o,o)
t=p.gLp()===B.h.b9(p.gLp())?B.h.L(p.gLp()):p.gLp()
s=p.gb9T()
r=A.BQ(p.gamZ())
i.push(A.q(o,A.A(A.a([A.E(A.w(A.a([u,B.at,A.c(A.v(t)+" "+s+" \xd7 "+r,o,o,o,o,o,o,A.l(o,o,n?B.bu:B.bl,o,o,o,o,o,o,o,o,12,o,o,B.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.i,0,B.p),1),C.bJO(p.gLp()*p.gamZ(),B.b8,!1,B.u)],w),B.l,o,B.e,B.i,0,o,o),B.f,o,o,new A.p(o,o,v,h,o,new A.a7(B.a5,B.a9,B.w,j,o,o),B.m),o,o,o,o,B.jG,o,o,o))
i.push(B.by)
j=A.o(14)
h=n?B.ew:B.bP
h=A.dj(o,o,o,o,o,o,o,o,o,o,o,o,B.cq,o,new A.ba(j,B.a1),new A.ax(h,1,B.r,-1),o,o,o,o)
i.push(A.A(A.a([A.E(A.dV(A.c("Cancel",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,o,o,o,B.O,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),new C.cM3(d),h),1),B.ar,A.E(A.dg(D.avl,o,D.hls,p.ga5s(),A.bp(B.aZ,o,o,0,B.c,o,B.cq,o,new A.ba(A.o(14),B.a1),o,o,o)),2)],w),B.l,o,B.e,B.i,0,o,o))
return A.eG(o,l,new A.cO(B.Nl,A.cb(A.w(i,B.al,o,B.e,B.P,0,B.p),B.t,o,B.y,o,o,Al.tS,o,o,B.ah),o),o,o,o,B.PN,o,B.db,o,new A.ba(k,B.a1),o)}}
C.a3J.prototype={
R(){return new C.bBX()}}
C.bBX.prototype={
Y(){var w,v,u=this
u.a4()
w=u.a.e
v=$.ay()
u.d!==$&&A.aW()
u.d=new A.au(new A.bd(w,B.bc,B.aP),v)},
t(){var w=this.d
w===$&&A.d()
w.W$=$.ay()
w.V$=0
this.a3()},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.I,q=r?B.ep:B.c,p=A.o(20),o=t.a.c
o=A.c(o,s,s,s,s,s,s,A.l(s,s,r?B.aT:B.ay,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
w=t.d
w===$&&A.d()
v=A.l(s,s,r?B.aT:B.ay,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s)
u=t.a.d
r=r?B.kh:B.iO
v=A.aP(s,B.M,!0,s,!0,B.t,s,A.aQ(),w,s,s,s,s,s,2,A.bB(s,new A.b6(4,A.o(12),B.dz),s,s,s,s,s,s,!0,s,s,s,s,s,s,r,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,u,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.y,!0,s,!0,s,!1,s,B.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,new C.fz7(t,d),s,!1,s,s,!1,s,!0,s,B.ad,s,s,s,s,s,s,s,s,s,s,s,v,!0,B.a8,s,B.an,s,s,s,s)
u=A.E(A.dV(B.dy,new C.fz8(d),s),1)
r=A.bp(B.bW,s,s,s,s,s,s,s,s,s,s,s)
w=x.p
return A.eG(s,q,new A.C(B.Dx,A.w(A.a([o,B.az,v,B.aN,A.A(A.a([u,B.ar,A.E(A.bI(A.c(t.a.f,s,s,s,s,s,s,s,s,s,s),s,new C.fz9(t,d),r),1)],w),B.l,s,B.e,B.i,0,s,s)],w),B.l,s,B.e,B.P,0,B.p),s),s,s,s,s,s,B.db,s,new A.ba(p,B.a1),s)}}
C.aed.prototype={
a9(){return"WorksheetFrameStyle."+this.b}}
C.GX.prototype={
R(){return new C.bBV(null,null)}}
C.bBV.prototype={
Y(){var w,v=this
v.a4()
w=A.br(null,D.bFM,null,1,null,v)
w.cU(0)
v.d!==$&&A.aW()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bFj()},
gbGW(){switch(this.a.r.a){case 1:return A.a([B.aZ,B.bW,B.b8],x.O)
case 2:return A.a([B.bv,B.aZ,B.b8],x.O)
case 3:return A.a([B.aH,B.ci,B.jV],x.O)
case 4:return A.a([B.fO,B.bW,B.fC],x.O)
case 0:return A.a([B.aZ,B.bW,B.b8],x.O)}},
C(d){var w=A.Q(d),v=this.d
v===$&&A.d()
return new A.dW(A.ca(v,new C.fz5(this,new C.uC(w.ax.a===B.I)),null),null)}}
C.aB4.prototype={
R(){return new C.bBW(null,null)}}
C.bBW.prototype={
Y(){var w,v=this
v.a4()
w=A.br(null,B.o5,null,1,null,v)
w.cU(0)
v.d!==$&&A.aW()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bFk()},
C(d){var w=this.d
w===$&&A.d()
return A.ca(w,new C.fz6(this),null)}}
C.bBU.prototype={
a5(d,e){var w,v,u,t,s,r,q,p=this,o=e.a
if(o<8||e.b<8)return
w=p.c
v=A.bx(new A.a5(1.5,1.5,1.5+(o-3),1.5+(e.b-3)),new A.aO(w,w))
u=new A.aK($.U().r,B.ak,null,null,A.a([],x.v))
u.E(new A.jv(v))
w=A.M()
w.b=B.af
w.c=5
o=p.f
t=p.e
w.r=o[1].j(0.14*t).gp(0)
d.aq(v,w)
w=A.M()
w.b=B.af
w.c=2.8
o=p.d?o[0]:o[2]
w.r=o.j(0.55*t).gp(0)
d.ae(u,w)
w=A.A1(u)
t=A.a([],x.U)
w=new A.vf(w,!1,t)
for(o=p.b,s=-o*0.85;w.A();){r=w.c
if(r===0||w.f)A.bj(A.k0(y.B));--r
q=new A.Cd(w,r)
w.k_()
r=t[r].b
r===$&&A.d()
r=r.a.length()
p.aXr(d,q,r,o,0,0.2,4.2,0.92)
p.aXr(d,q,r,s,0.52,0.11,3.2,0.58)}},
aXr(d,e,f,g,h,i,j,k){var w,v,u,t=B.h.F(g+h,1)*f,s=A.i6j(e.a.a,e,t,t+f*i,!0),r=A.ajn(s.glo().a.getBounds())
$.U()
w=A.M()
w.b=B.af
w.c=j
w.d=B.bI
w.f=!0
v=this.f
u=k*this.e
w.san(new A.a7(B.a5,B.a9,B.w,A.a([v[0].j(0),v[0].j(u),v[1].j(u),v[0].j(0)],x.O),B.JC,null).aB(0,r))
d.ae(s,w)},
aE(d){return d.b!==this.b||d.d!==this.d}}
C.aRT.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
C.aRU.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
C.uC.prototype={}
C.awe.prototype={
R(){return new C.aJ4()},
ge8(){return this.c}}
C.aJ4.prototype={
Y(){var w=this
w.a4()
w.d=w.a.d
w.akF()},
t(){var w=this.a.c,v=this.d
v===$&&A.d()
C.MV(w,v)
this.a3()},
akF(){var w=0,v=A.j(x.H),u=this,t,s
var $async$akF=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.bIb(t.c,t.d.a),$async$akF)
case 2:s=e
if(s!=null&&u.c!=null)u.l(new C.f6i(u,s))
return A.h(null,v)}})
return A.i($async$akF,v)},
Sk(){var w=0,v=A.j(x.H),u=this,t,s
var $async$Sk=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.l(new C.f69(u))
t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.MV(t,s),$async$Sk)
case 2:if(u.c!=null)u.l(new C.f6a(u))
return A.h(null,v)}})
return A.i($async$Sk,v)},
SR(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$SR=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
p=A.Q(p)
s=t.c
s.toString
w=3
return A.b(A.cf(null,null,!0,null,new C.f6g(t,new C.uC(p.ax.a===B.I)),s,null,!0,!0,x.T),$async$SR)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.d
p===$&&A.d()
q=p.c
w=q!=null&&q!==r?4:5
break
case 4:w=6
return A.b(C.abb(q),$async$SR)
case 6:case 5:t.l(new C.f6h(t,r))
w=7
return A.b(t.Sk(),$async$SR)
case 7:case 1:return A.h(u,v)}})
return A.i($async$SR,v)},
Y7(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Y7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(C.iMB(r),$async$Y7)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.f64(t,new C.rR(B.n.v(1000*Date.now()),s.a,s.b,s.c,s.d)))
w=4
return A.b(t.Sk(),$async$Y7)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Y7,v)},
cpj(){var w,v,u=this,t=u.c
t.toString
w=u.a.c
v=u.d
v===$&&A.d()
C.hYF(t,new C.f68(u),w,v)},
aee(d){var w=null,v=B.c.j(d?0.85:0.55)
return A.q(w,w,B.f,w,w,new A.p(w,w,new A.bE(new A.ax(v,2.5,B.r,-1),B.a1,B.a1,new A.ax(B.c.j(d?0.85:0.55),2.5,B.r,-1)),D.b9u,w,w,B.m),w,22,w,w,w,w,w,22)},
adf(d){return this.bTj(d)},
bTj(d){var w=0,v=A.j(x.H),u=this
var $async$adf=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:u.l(new C.f67(u,d))
w=2
return A.b(u.Sk(),$async$adf)
case 2:return A.h(null,v)}})
return A.i($async$adf,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.Q(a2).ax.a===B.I,e=f?B.c7:B.hZ,d=A.o(8),a0=A.V(Y.a4a,f?B.bu:B.bl,g,g,g,16),a1=x.p
a0=A.aN(!1,d,!0,new A.C(B.Ia,A.A(A.a([a0,B.b6,A.c("Back to Projects",g,g,g,g,g,g,A.l(g,g,f?B.bu:B.bl,g,g,g,g,g,g,g,g,g,g,g,B.a7,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1),B.l,g,B.e,B.P,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.f6j(h,a2),g,g,g,g,g,g,g)
d=h.d
d===$&&A.d()
d=d.c
if(d!=null&&B.a.X(d,"ngmy:thumb:"))d=new A.am(B.a0,g,B.b7,B.t,A.a([A.bv(A.o(22),C.aV6(!0,A.o(22),1/0,B.q9,g,d,1/0),B.ap),A.ao(10,A.dg(D.c39,g,D.hnX,h.gb7O(),A.bp(B.v.j(0.45),g,g,g,B.c,g,B.h1,g,new A.ba(A.o(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g)
else{d=A.o(22)
w=x.V
v=A.a([new A.ac(0,B.G,B.aZ.j(f?0.5:0.38),B.eS,22),new A.ac(-4,B.G,B.bW.j(0.2),B.J,32)],w)
u=A.o(17)
t=A.K(B.c.j(0.45),B.r,1.2)
w=A.a([new A.ac(-2,B.G,B.c.j(0.18),B.J,10)],w)
s=A.o(16)
r=h.d
v=A.q(g,A.q(g,A.bv(s,new A.am(B.a0,g,B.b7,B.t,A.a([C.aV6(!0,A.o(16),1/0,B.QE,g,r.c,1/0),new A.bP(new A.p(g,g,g,g,g,new A.a7(B.aY,B.b2,B.w,A.a([B.c.j(0.06),B.L,B.v.j(0.22)],x.O),g,g),B.m),B.bn,g,g),A.ao(g,h.aee(!0),g,g,8,g,8,g),A.ao(g,A.cIw(h.aee(!0),!0,!1),g,g,g,8,8,g),A.ao(8,A.cIw(h.aee(!1),!1,!0),g,g,8,g,g,g),A.ao(8,A.cIw(h.aee(!1),!0,!0),g,g,g,8,g,g),A.ao(10,A.dg(D.bZU,g,D.hh3,h.gb7O(),A.bp(B.v.j(0.45),g,g,g,B.c,g,B.h1,g,new A.ba(A.o(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g),B.ap),B.f,g,g,new A.p(g,g,t,u,w,g,B.m),g,g,g,g,g,g,g,g),B.f,g,g,new A.p(g,g,g,d,v,D.ccE,B.m),g,g,g,g,B.m8,g,g,g)
d=v}w=h.d
w=A.c(w.b,g,g,g,g,g,g,A.l(g,g,f?B.aT:B.ay,g,g,g,g,g,g,g,g,22,g,g,B.u,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
q=h.d.d.length
v=A.o(22)
u=x.O
u=f?A.a([D.bks,B.oQ,B.hA],u):A.a([B.b8,B.aZ,B.bW],u)
t=x.V
s=A.a([new A.ac(0,B.G,B.aZ.j(f?0.45:0.35),B.eS,24)],t)
r=A.o(22)
p=A.ao(g,A.V(B.jH,B.c.j(0.08),g,g,g,120),g,g,g,-24,-24,g)
o=B.c.j(0.16)
n=A.o(20)
m=A.K(B.c.j(0.22),B.r,1)
l=q===1?"item":"items"
n=A.a([A.A(A.a([A.q(g,A.c(""+q+" "+l,g,g,g,g,g,g,A.l(g,g,B.c.j(0.92),g,g,g,g,g,g,g,g,11,g,g,B.C,g,g,!0,g,0.3,g,g,g,g,g,g),g,g,g),B.f,g,g,new A.p(o,g,m,n,g,g,B.m),g,g,g,g,B.hq,g,g,g)],a1),B.l,g,B.e,B.i,0,g,g),B.az,A.c("PROJECT TOTAL",g,g,g,g,g,g,A.l(g,g,B.c.j(0.75),g,g,g,g,g,g,g,g,11,g,g,B.C,g,g,!0,g,1.4,g,g,g,g,g,g),g,g,g),B.aj,C.bJO(h.d.gys(),B.c,!0,B.u)],a1)
if(q>0)B.d.u(n,A.a([B.N,A.c("Sum of all budget line items",g,g,g,g,g,g,A.l(g,g,B.c.j(0.65),g,g,g,g,g,g,g,g,11,g,g,B.cD,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1))
o=A.E(A.w(n,B.B,g,B.e,B.i,0,B.p),1)
n=A.o(14)
m=A.o(14)
l=B.c.j(0.12)
k=A.K(B.ho.j(0.75),B.r,1.6)
t=A.a([new A.ac(0,B.G,B.aH.j(0.28),B.cO,14)],t)
j=B.aH.j(0.22)
i=A.o(10)
u=A.q(g,A.bv(r,new A.am(B.a0,g,B.ac,B.t,A.a([p,new A.C(D.bKJ,A.A(A.a([o,B.ar,A.aE(!1,B.a3,!0,g,A.aN(!1,n,!0,A.eK(new A.C(B.xg,A.w(A.a([A.q(g,D.auU,B.f,g,g,new A.p(j,g,A.K(B.aH.j(0.5),B.r,1),i,g,g,B.m),g,g,g,g,B.ct,g,g,g),B.h7,D.h5v],a1),B.l,g,B.e,B.P,0,B.p),g),g,new A.p(l,g,k,m,t,g,B.m),g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,h.gcpi(),g,g,g,g,g,g,g),B.f,B.L,0,g,g,g,g,g,B.ai)],a1),B.l,g,B.e,B.i,0,g,g),g)],a1),g),B.ap),B.f,g,g,new A.p(g,g,g,v,s,new A.a7(B.ax,B.aC,B.w,u,g,g),B.m),g,g,g,g,g,g,g,g)
s=h.d.d.length
d=A.a([new A.fD(1.7777777777777777,d,g),B.aN,w,B.N,u,B.by,A.A(A.a([A.c("Budget Items ("+s+")",g,g,g,g,g,g,A.l(g,g,f?B.aT:B.ay,g,g,g,g,g,g,g,g,16,g,g,B.C,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.aX,A.dg(A9.a5Y,g,D.h3e,h.gbHq(),A.bp(B.aZ,g,g,g,B.c,g,B.hr,g,new A.ba(A.o(12),B.a1),g,g,g))],a1),B.l,g,B.e,B.i,0,g,g),B.ae],a1)
w=h.d.d
if(w.length===0){w=f?B.ep:B.c
v=A.o(14)
u=A.K(f?B.ew:B.bP,B.r,1)
t=A.V(B.a4z,f?B.bu:B.bl,g,g,g,48)
s=A.c("No budget items yet",g,g,g,g,g,g,A.l(g,g,f?B.aT:B.ay,g,g,g,g,g,g,g,g,g,g,g,B.O,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
d.push(A.q(g,A.w(A.a([t,B.T,s,B.aj,A.c("Add item names, units, and prices to track spending.",g,g,g,g,g,g,A.l(g,g,f?B.bu:B.bl,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),B.K,g,g)],a1),B.l,g,B.e,B.i,0,B.p),B.f,g,g,new A.p(w,g,u,v,g,g,B.m),g,g,g,g,B.q3,g,g,1/0))}else B.d.u(d,new A.O(w,new C.f6k(h,new C.uC(f)),A.T(w).k("O<1,x>")))
if(h.e)d.push(new A.C(B.zw,A.at(A.nr(g,f?B.bu:B.bl,g,g,g,g,g,g,g,g),g,g,g),g))
return A.c6(g,e,A.bn(!0,A.w(A.a([new A.C(Z.Dm,a0,g),A.E(A.cb(A.w(d,B.B,g,B.e,B.i,0,B.p),B.t,g,B.y,g,g,E.zJ,g,g,B.ah),1)],a1),B.B,g,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),g,!1,!1,g,g)},
bLb(d,e){var w,v,u=null,t=d.b,s=B.a.i(t).length===0,r=e.a,q=r?B.ep:B.c,p=A.o(16),o=A.a([new A.ac(0,B.G,B.v.j(r?0.35:0.08),B.cO,12)],x.V),n=A.o(16),m=A.q(u,u,B.f,u,u,D.bcc,u,u,u,u,u,u,u,5),l=B.aZ.j(r?0.22:0.12),k=A.o(12)
l=A.q(u,A.V(s?B.iy:B.h5,B.b8,u,u,u,20),B.f,u,u,new A.p(l,u,u,k,u,u,B.m),u,40,u,u,u,u,u,40)
if(s)t=B.bL
else{k=x.p
t=A.a([A.c(t,u,2,B.a2,u,u,u,A.l(u,u,r?B.aT:B.ay,u,u,u,u,u,u,u,u,15,u,u,B.C,u,1.25,!0,u,u,u,u,u,u,u,u),u,u,u)],k)
if(d.c!==1||d.e!=="each"){w=d.gd61()
v=A.BQ(d.d)
B.d.u(t,A.a([B.at,A.c(w+" "+v,u,u,u,u,u,u,A.l(u,u,r?B.bu:B.bl,u,u,u,u,u,u,u,u,12,u,u,B.a7,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],k))}t=A.w(t,B.B,u,B.ba,B.P,0,B.p)}t=A.E(t,1)
k=A.a([B.aZ.j(0.14),B.bW.j(0.1)],x.O)
w=A.o(12)
k=A.q(u,C.bJO(d.c*d.d,B.b8,!1,B.u),B.f,u,u,new A.p(u,u,u,w,u,new A.a7(B.a5,B.a9,B.w,k,u,u),B.m),u,u,u,u,B.h1,u,u,u)
w=x.p
return A.q(u,A.bv(n,new A.Fo(A.A(A.a([m,A.E(new A.C(B.aor,A.A(A.a([l,B.bb,t,B.aa,k,A.aI(u,u,u,u,A.V(B.cE,(r?B.bu:B.bl).j(0.75),u,u,u,20),u,u,u,new C.f65(this,d),u,u,u,u,u,B.cp)],w),B.l,u,B.e,B.i,0,u,u),u),1)],w),B.al,u,B.e,B.i,0,u,u),u),B.ap),B.f,u,D.bb2,new A.p(q,u,u,p,o,u,B.m),u,u,u,B.d2,u,u,u,u)}}
C.agj.prototype={
FY(d){return this.bUI(d)},
bUI(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$FY=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.c
w=3
return A.b(M.q0(d,o,!1),$async$FY)
case 3:if(!f||d.e==null){w=1
break}A.a6(d,!1).N(null)
w=4
return A.b(A.bN(B.De,null,x.H),$async$FY)
case 4:s=t.d
w=5
return A.b(C.haT(!0,o,s),$async$FY)
case 5:r=f
q=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
w=6
return A.b(A.HR(r,"ngmy_project_"+A.aD(s.b,q,"_"),!1),$async$FY)
case 6:p=f
w=7
return A.b(M.q_(o,!1),$async$FY)
case 7:if(d.e==null){w=1
break}d.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(p,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$FY,v)},
a2f(d){return this.cGf(d)},
cGf(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$a2f=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
w=3
return A.b(M.q0(d,s,!1),$async$a2f)
case 3:if(!f||d.e==null){w=1
break}A.a6(d,!1).N(null)
A.hg(d,new C.aw8(s,t.d,null),!1,"NgmyWorksheetProjectQr",x.H)
w=4
return A.b(M.q_(s,!1),$async$a2f)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a2f,v)},
Sl(d){return this.cC9(d)},
cC9(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Sl=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a6(d,!1).N(null)
w=3
return A.b(A.hg(d,D.aOZ,!0,"NgmyWorksheetProjectScan",x.N),$async$Sl)
case 3:s=f
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(C.bJP(s),$async$Sl)
case 4:r=f
if(r==null){if(d.e==null){w=1
break}d.M(x.q).f.T(D.fJg)
w=1
break}q=C.hyq(r)
p=t.e.$1(q)
w=5
return A.b(x.x.b(p)?p:A.dS(p,x.H),$async$Sl)
case 5:if(d.e==null){w=1
break}d.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Imported "'+q.b+'" from QR',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Sl,v)},
a2g(d){return this.cOR(d)},
cOR(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a2g=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a6(d,!1).N(null)
w=3
return A.b(C.bJi(),$async$a2g)
case 3:s=f
if(s==null){w=1
break}r=C.hyq(s)
q=t.e.$1(r)
w=4
return A.b(x.x.b(q)?q:A.dS(q,x.H),$async$a2g)
case 4:if(d.e==null){w=1
break}d.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Imported "'+r.b+'" from file',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$a2g,v)},
C(d){var w=this,v=null,u=A.Q(d).ax.a===B.I,t=new C.uC(u),s=w.d.d.length,r=u?B.ep:B.c,q=A.o(28),p=A.a([new A.ac(0,B.G,B.v.j(u?0.35:0.08),B.ky,36)],x.V),o=x.p
return A.bn(!0,new A.C(B.xf,A.q(v,A.w(A.a([w.cEP(d,t,s),new A.C(D.bK7,A.w(A.a([w.b5M(t,"QR restore"),B.T,A.A(A.a([w.b5L(t,!0,B.jJ,B.aH,B.aH,new C.f6m(w,d),"Show to scan","QR code"),B.ar,w.aCz(t,B.jK,B.b4,B.bj,new C.f6n(w,d),"From camera","Scan QR")],o),B.l,v,B.e,B.i,0,v,v),B.dg,w.b5M(t,"Backup files"),B.T,A.A(A.a([w.aCz(t,B.hR,B.aZ,B.bW,new C.f6o(w,d),"Full copy","Backup file"),B.ar,w.aCz(t,Q.At,B.as,B.aQ,new C.f6p(w,d),".json backup","Upload file")],o),B.l,v,B.e,B.i,0,v,v)],o),B.B,v,B.e,B.i,0,B.p),v)],o),B.l,v,B.e,B.P,0,B.p),B.ap,v,v,new A.p(r,v,v,q,p,v,B.m),v,v,v,v,v,v,v,v),v),!0,!1,B.ag,!0,!0)},
cEP(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=x.O
k=e.a?A.a([B.fp,B.cZ,B.hb],k):A.a([B.b8,B.aZ,B.bW],k)
w=A.ao(l,A.V(B.vN,B.c.j(0.07),l,l,l,110),l,l,l,-20,-10,l)
v=A.at(A.q(l,l,B.f,l,l,new A.p(B.c.j(0.35),l,l,A.o(4),l,l,B.m),l,4,l,B.kN,l,l,l,36),l,l,l)
u=A.o(14)
t=A.K(B.c.j(0.45),B.r,1.5)
s=A.a([new A.ac(0,B.G,B.v.j(0.2),B.cO,12)],x.V)
r=this.d
s=A.q(l,C.aV6(!0,A.o(13),64,D.bUS,l,r.c,64),B.ap,l,l,new A.p(l,l,t,u,s,l,B.m),l,64,l,l,l,l,l,64)
u=A.c("Share project",l,l,l,l,l,l,A.l(l,l,B.c.j(0.78),l,l,l,l,l,l,l,l,11,l,l,B.C,l,l,!0,l,1.1,l,l,l,l,l,l),l,l,l)
t=A.c(r.b,l,2,B.a2,l,l,l,I.ae4,l,l,l)
r=C.bJO(r.gys(),B.c,!1,B.u)
q=B.c.j(0.16)
p=A.o(20)
o=A.K(B.c.j(0.22),B.r,1)
n=f===1?"item":"items"
m=x.p
return A.q(l,new A.am(B.a0,l,B.ac,B.t,A.a([w,new A.C(D.bKu,A.w(A.a([v,A.A(A.a([s,B.eD,A.E(A.w(A.a([u,B.at,t,B.N,A.A(A.a([r,B.aa,A.q(l,A.c(""+f+" "+n,l,l,l,l,l,l,A.l(l,l,B.c.j(0.9),l,l,l,l,l,l,l,l,10,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),B.f,l,l,new A.p(q,l,o,p,l,l,B.m),l,l,l,l,B.f8,l,l,l)],m),B.l,l,B.e,B.i,0,l,l)],m),B.B,l,B.e,B.i,0,B.p),1),A.aI(l,l,l,l,A.V(B.cE,B.c.j(0.85),l,l,l,l),l,l,l,new C.f6l(d),l,l,l,A.nv(l,B.c.j(0.12),l,l,l,l,l,l,l,l,l,l,E.aXx,l,l,l,l),l,l)],m),B.B,l,B.e,B.i,0,l,l)],m),B.l,l,B.e,B.i,0,B.p),l)],m),l),B.f,l,l,new A.p(l,l,l,l,l,new A.a7(B.ax,B.aC,B.w,k,l,l),B.m),l,l,l,l,l,l,l,1/0)},
b5M(d,e){var w=null,v=A.q(w,w,B.f,w,w,new A.p(B.aZ,w,w,A.o(2),w,w,B.m),w,14,w,w,w,w,w,3)
return A.A(A.a([v,B.aa,A.c(e.toUpperCase(),w,w,w,w,w,w,A.l(w,w,d.a?B.bu:B.bl,w,w,w,w,w,w,w,w,11,w,w,B.C,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.i,0,w,w)},
b5L(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=null,q=A.o(18),p=A.o(18),o=d.a,n=o?D.an1:B.aT
if(e)w=B.aH.j(o?0.45:0.35)
else{w=o?B.ew:B.bP
w=w.j(o?0.8:1)}w=A.K(w,B.r,e?1.5:1)
v=e?A.a([new A.ac(0,B.G,B.aH.j(0.12),B.cO,14)],x.V):r
u=g.j(o?0.22:0.14)
t=A.o(12)
s=A.K(h.j(0.35),B.r,1)
t=A.q(r,A.V(f,h,r,r,r,22),B.f,r,r,new A.p(u,r,s,t,r,r,B.m),r,r,r,r,B.vr,r,r,r)
u=A.c(k,r,r,r,r,r,r,A.l(r,r,o?B.aT:B.ay,r,r,r,r,r,r,r,r,14,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.E(A.aE(!1,B.a3,!0,r,A.aN(!1,q,!0,A.eK(new A.C(E.a2y,A.w(A.a([t,B.ae,u,B.bs,A.c(j,r,r,r,r,r,r,A.l(r,r,o?B.bu:B.bl,r,r,r,r,r,r,r,r,11,r,r,B.cD,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.i,0,B.p),r),r,new A.p(n,r,w,p,v,r,B.m),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,i,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai),1)},
aCz(d,e,f,g,h,i,j){return this.b5L(d,!1,e,f,g,h,i,j)}}
C.aw8.prototype={
R(){return new C.bqK()}}
C.bqK.prototype={
Y(){this.a4()
this.aiw()},
aiw(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$aiw=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.a
w=7
return A.b(C.bJQ(p.c,p.d),$async$aiw)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.f6_(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.f60(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aiw,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(d).ax.a===B.I,f=g?B.CJ:B.hZ,e=i.d
e=e==null?h:B.a.X(e,"NGMYWSSYNC2|")
w=e===!0
v=i.a.d.d.length
e=A.aI(h,h,h,h,A.V(B.eI,g?B.ab:B.ao,h,h,h,18),h,h,h,new C.f61(d),h,h,h,h,h,h)
u=x.p
e=A.A(A.a([e,A.E(A.c("Project QR",h,h,h,h,h,h,A.l(h,h,g?B.c:B.a_,h,h,h,h,h,h,h,h,17,h,h,B.u,h,h,!0,h,h,h,h,h,h,h,h),B.K,h,h),1),B.uB],u),B.l,h,B.e,B.i,0,h,h)
t=A.o(24)
s=x.O
s=g?A.a([B.fp,B.cZ,B.hb],s):A.a([B.b8,B.aZ,B.bW],s)
r=x.V
q=A.a([new A.ac(0,B.G,B.aZ.j(g?0.4:0.3),B.eS,24)],r)
p=i.a.d
o=A.c(p.b,h,h,h,h,h,h,B.dv,B.K,h,h)
p=C.bJO(p.gys(),B.c,!1,B.u)
n=B.c.j(0.16)
m=A.o(20)
l=v===1?"item":"items"
s=A.q(h,A.w(A.a([o,B.aj,A.A(A.a([p,B.aa,A.q(h,A.c(""+v+" "+l,h,h,h,h,h,h,A.l(h,h,B.c.j(0.9),h,h,h,h,h,h,h,h,10,h,h,B.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),B.f,h,h,new A.p(n,h,h,m,h,h,B.m),h,h,h,h,B.f8,h,h,h)],u),B.l,h,B.ba,B.i,0,h,h)],u),B.l,h,B.e,B.i,0,B.p),B.f,h,h,new A.p(h,h,h,t,q,new A.a7(B.ax,B.aC,B.w,s,h,h),B.m),h,h,h,h,E.a2V,h,h,1/0)
t=g?D.bw2:B.c
q=A.o(24)
p=A.K(w?B.aH.j(0.4):B.aZ.j(0.3),B.r,1)
r=A.a([new A.ac(0,B.G,B.v.j(g?0.25:0.06),B.dw,20)],r)
o=A.a([],u)
n=i.e
if(n!=null)o.push(A.c(n,h,h,h,h,h,h,B.Xk,B.K,h,h))
else{n=i.d
if(n==null)o.push(D.eLk)
else{m=A.o(20)
l=A.K(B.bo,B.r,1)
o.push(A.q(h,A.qA(h,h,!1,n,h,!0,!0,h,!1,B.c),B.f,h,h,new A.p(B.c,h,l,m,h,h,B.m),h,h,h,h,B.bR,h,h,h))}}o.push(B.aN)
n=w?B.aH:B.aZ
n=n.j(g?0.15:0.1)
m=A.o(12)
l=A.K((w?B.aH:B.aZ).j(0.35),B.r,1)
k=w?B.QX:B.Rz
k=A.V(k,w?B.aH:B.aZ,h,h,h,18)
j=w?"Cloud QR \u2014 includes thumbnail and all budget items.":"Offline QR \u2014 use backup file for the full project copy."
o.push(A.q(h,A.A(A.a([k,B.ar,A.E(A.c(j,h,h,h,h,h,h,A.l(h,h,g?B.ab:B.ao,h,h,h,h,h,h,h,h,12,h,h,B.a7,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),1)],u),B.l,h,B.e,B.i,0,h,h),B.f,h,h,new A.p(n,h,l,m,h,h,B.m),h,h,h,h,B.hr,h,h,h))
return A.c6(h,f,A.bn(!0,A.w(A.a([new A.C(Ai.Q_,e,h),A.E(A.cb(A.w(A.a([s,B.aN,A.q(h,A.w(o,B.l,h,B.e,B.i,0,B.p),B.f,h,h,new A.p(t,h,p,q,r,h,B.m),h,h,h,h,B.vq,h,h,1/0)],u),B.l,h,B.e,B.i,0,B.p),B.t,h,B.y,h,h,E.apJ,h,h,B.ah),1)],u),B.l,h,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),h,!1,!1,h,h)}}
C.awd.prototype={
R(){return new C.aJ3(A.Al(B.Pg,B.oJ,B.vU))}}
C.aJ3.prototype={
t(){this.d.t()
this.a3()},
aRH(d){var w,v=this
if(v.e||v.c==null)return
v.e=!0
w=v.c
w.toString
A.j9(w,d)},
ckT(d){var w,v,u,t,s,r,q,p="NGMYWSSYNC2|"
if(this.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=C.iKu(t)
if(s!=null){this.aRH(s)
return}r=C.hNB(t)
if(r!=null)q=A.cU(r,p,0)
else q=!1
if(q){this.aRH(B.a.i(B.a.aW(r,B.a.c6(r,p))))
return}}},
C(d){var w,v,u=this,t=null,s=x.p,r=A.eS(A.a([A.aI(t,t,t,t,A.V(u.f?B.rz:Ac.R5,t,t,t,t,t),t,t,t,new C.f63(u),t,t,t,t,t,t)],s),t,t,!0,!0,B.CJ,t,1,t,t,t,!1,t,!1,B.c,t,t,t,!0,t,t,t,t,t,D.hgW,t,t,t,1,t,!0),q=A.Ak(u.d,B.c1,u.gckS()),p=A.o(28)
p=A.at(A.q(t,t,B.f,t,t,new A.p(t,t,A.K(B.aZ,B.r,3),p,A.a([new A.ac(2,B.G,B.aZ.j(0.35),B.J,24)],x.V),t,B.m),t,260,t,t,t,t,t,260),t,t,t)
w=B.v.j(0.72)
v=A.o(16)
return A.c6(r,B.v,new A.am(B.a0,t,B.b7,B.t,A.a([q,p,A.ao(32,A.q(t,D.hfG,B.f,t,t,new A.p(w,t,A.K(B.aZ.j(0.45),B.r,1),v,t,t,B.m),t,t,t,t,B.jG,t,t,t),t,t,20,20,t,t)],s),t),t,!1,!1,t,t)}}
C.aO6.prototype={
a9(){return"_WorksheetTab."+this.b}}
C.PV.prototype={
R(){return new C.aJ5(D.ag_,A.a([],x.D))},
by(){return this.r.$0()},
ge8(){return this.c}}
C.aJ5.prototype={
gcMy(){return J.bKY(this.e,0,new C.f6M())},
Y(){this.a4()
$.aS.bl$.push(this)
this.wZ()},
t(){$.aS.hR(this)
this.a3()},
j5(d){if(d===B.fN)this.wZ()},
wZ(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$wZ=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.E9(q.a.c).d3(0,B.jD),$async$wZ)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.f6I(q,p))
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
if(q.c!=null&&q.f)q.l(new C.f6J(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$wZ,v)},
JE(d){return this.bRm(d)},
bRl(){return this.JE(null)},
bRm(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$JE=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iMD(l,d),$async$JE)
case 3:s=f
if(s==null||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
r=s.a
q=s.b
p=new C.m6(l,r,q,D.dwT,new A.W(Date.now(),0,!1))
w=4
return A.b(C.MV(t.a.c,p),$async$JE)
case 4:o=f
w=5
return A.b(t.wZ(),$async$JE)
case 5:n=t.c
if(n==null){w=1
break}if(!o){n.M(x.q).f.T(D.fGk)
w=1
break}n=J.aL(t.e)
for(;;){if(!n.A()){m=p
break}m=n.gO(n)
if(m.a===l)break}l=!1
if(q!=null)if(B.a.i(q).length!==0){l=m.c
l=l==null||B.a.i(l).length===0}q=x.q
n=t.c
if(l)n.M(q).f.T(D.fI9)
else n.M(q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Project "'+r+'" saved on this device.',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.G1(m)
case 1:return A.h(u,v)}})
return A.i($async$JE,v)},
G1(d){return this.cp3(d)},
cp3(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$G1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.hg(s,new C.awe(u.a.c,d,null),!1,"NgmyWorksheetProjectScreen",x.fA),$async$G1)
case 2:t=f
w=t!=null?3:4
break
case 3:w=5
return A.b(C.MV(u.a.c,t),$async$G1)
case 5:case 4:w=6
return A.b(u.wZ(),$async$G1)
case 6:return A.h(null,v)}})
return A.i($async$G1,v)},
wJ(d){return this.c6Q(d)},
c6Q(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$wJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d==="file"?3:5
break
case 3:w=6
return A.b(C.bJi(),$async$wJ)
case 6:s=f
w=4
break
case 5:w=d==="scan"?7:9
break
case 7:r=t.c
r.toString
w=10
return A.b(A.hg(r,D.aOZ,!0,"NgmyWorksheetProjectScan",x.N),$async$wJ)
case 10:q=f
w=q!=null&&B.a.i(q).length!==0?11:13
break
case 11:w=14
return A.b(C.bJP(q),$async$wJ)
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
break}p=C.hyq(s)
w=15
return A.b(C.MV(t.a.c,p),$async$wJ)
case 15:o=f
w=16
return A.b(t.wZ(),$async$wJ)
case 16:r=t.c
if(r==null){w=1
break}if(!o){r.M(x.q).f.T(D.fIe)
w=1
break}r.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c('Imported "'+p.b+'"',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.G1(p)
case 1:return A.h(u,v)}})
return A.i($async$wJ,v)},
PP(d){return this.bPY(d)},
bPY(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$PP=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=5
return A.b(A.cf(null,null,!0,null,new C.f6t(d),s,null,!0,!0,x.y),$async$PP)
case 5:w=f===!0?3:4
break
case 3:w=6
return A.b(C.pB(t.a.c,A.a([],x.D)),$async$PP)
case 6:w=7
return A.b(t.wZ(),$async$PP)
case 7:s=t.c
if(s==null){w=1
break}s.M(x.q).f.T(D.fGp)
case 4:case 1:return A.h(u,v)}})
return A.i($async$PP,v)},
cph(d){var w=this.c
w.toString
A.bW(B.L,null,new C.f6C(this,d),w,!0,!0,!0,null,!1,!1,x.z)},
bbt(d,e,f,g,h,i){var w,v,u,t,s,r=null,q=A.o(16),p=g.a
if(p)w=B.kh
else w=B.c
v=A.o(16)
u=A.K(p?B.ew:B.bP,B.r,1)
t=d.j(0.14)
s=A.o(12)
s=A.q(r,A.V(e,d,r,r,r,22),B.f,r,r,new A.p(t,r,r,s,r,r,B.m),r,r,r,r,B.bS,r,r,r)
t=A.c(i,r,r,r,r,r,r,A.l(r,r,p?B.aT:B.ay,r,r,r,r,r,r,r,r,14,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.aE(!1,B.a3,!0,r,A.aN(!1,q,!0,A.q(r,A.w(A.a([s,B.ae,t,B.bs,A.c(h,r,r,r,r,r,r,A.l(r,r,p?B.bu:B.bl,r,r,r,r,r,r,r,r,11,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.i,0,B.p),B.f,r,r,new A.p(w,r,u,v,r,r,B.m),r,r,r,r,B.tR,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,f,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai)},
a2O(d,e){return this.cp4(d,e)},
cp4(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a2O=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(B.L,null,new C.f6x(t,e,d),r,!0,!0,!1,null,!1,!1,x.N),$async$a2O)
case 3:s=g
r=t.c
if(r==null||s==null){w=1
break}w=s==="transfer"?4:6
break
case 4:C.hYF(r,new C.f6y(t),t.a.c,d)
w=5
break
case 6:w=s==="delete"?7:8
break
case 7:w=9
return A.b(t.PR(d,e),$async$a2O)
case 9:case 8:case 5:case 1:return A.h(u,v)}})
return A.i($async$a2O,v)},
b8q(d,e,f,g,h,i,j){var w,v,u=null,t=f.j(0.12),s=A.o(12)
s=A.q(u,A.V(e,f,u,u,u,22),B.f,u,u,new A.p(t,u,u,s,u,u,B.m),u,u,u,u,B.bS,u,u,u)
if(d)t=B.aD
else t=h.a?B.aT:B.ay
t=A.c(j,u,u,u,u,u,u,A.l(u,u,t,u,u,u,u,u,u,u,u,u,u,u,B.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=h.a
v=x.p
t=A.E(A.w(A.a([t,A.c(i,u,u,u,u,u,u,A.l(u,u,w?B.bu:B.bl,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],v),B.B,u,B.e,B.i,0,B.p),1)
return A.aE(!1,B.a3,!0,u,A.aN(!1,u,!0,new A.C(A1.Du,A.A(A.a([s,B.bb,t,A.V(B.eO,w?B.bu:B.bl,u,u,u,u)],v),B.l,u,B.e,B.i,0,u,u),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,g,u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.ai)},
cwg(d,e,f,g,h,i){return this.b8q(!1,d,e,f,g,h,i)},
PR(d,e){return this.bQ7(d,e)},
bQ7(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$PR=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=d.b
w=5
return A.b(A.lJ(r,"Cancel","Delete","Remove \u201c"+s+"\u201d and all of its budget items from this device?","Delete project?"),$async$PR)
case 5:w=g?3:4
break
case 3:w=6
return A.b(C.bHX(t.a.c,d.a),$async$PR)
case 6:w=7
return A.b(t.wZ(),$async$PR)
case 7:r=t.c
if(r==null){w=1
break}r.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c("Deleted \u201c"+s+"\u201d",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 4:case 1:return A.h(u,v)}})
return A.i($async$PR,v)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.I,m=new C.uC(n),l=n?B.c7:B.hZ
if(p.f)n=D.bib
else{w=A.aH(d,B.dM,x.w).w
v=p.bKh(m)
u=p.c5U(m)
t=p.gbHi()
if(n)s=B.kh
else s=B.c
r=A.o(13)
q=x.p
t=A.a([v,B.ae,u,B.aN,new C.GX(A.q(o,A.A(A.a([p.aGb(P.QC,"Projects",m,D.ag_),p.aGb(B.vy,"Cashier",m,D.b5W),p.aGb(B.Ir,"Family Tree",m,D.i5U)],q),B.l,o,B.e,B.i,0,o,o),B.f,o,o,new A.p(s,o,o,r,o,o,B.m),o,o,o,o,o,o,o,o),14,B.eH,0.95,t,o),B.by],q)
v=p.d
if(v===D.ag_){v=J.ab(p.e)
B.d.u(t,A.a([A.A(A.a([A.c("Projects ("+v+")",o,o,o,o,o,o,A.l(o,o,n?B.aT:B.ay,o,o,o,o,o,o,o,o,16,o,o,B.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.aX,new C.aB4(p.gaW8(),o)],q),B.l,o,B.e,B.i,0,o,o),B.az,p.cwi(m)],q))}else{n=p.a
if(v===D.b5W)t.push(new C.arU(n.c,m,o))
else{v=p.r
t.push(new C.ata(n.c,n.d,n.e,n.f,new C.f6P(p),new C.f6Q(p),new A.b9(v,x.b4)))}}n=A.cb(A.w(t,B.B,o,B.e,B.i,0,B.p),B.t,o,B.y,o,o,new A.R(20,w.r.b+8,20,32),o,o,B.ah)}return A.c6(o,l,A.bn(!0,n,!0,!1,B.ag,!0,!1),o,!1,!1,o,o)},
bKh(d){var w=null,v=A.o(8),u=d.a,t=A.V(Y.a4a,u?B.bu:B.bl,w,w,w,16)
return A.aN(!1,v,!0,new A.C(B.k_,A.A(A.a([t,B.b6,A.c("Back to Profile",w,w,w,w,w,w,A.l(w,w,u?B.bu:B.bl,w,w,w,w,w,w,w,w,14,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.P,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.f6q(this),w,w,w,w,w,w,w)},
gbHi(){switch(this.d.a){case 0:return D.af9
case 1:return D.hTG
case 2:return D.afa}},
c5U(d){var w=null,v=A.o(15),u=A.a([new A.ac(0,B.G,B.aZ.j(0.35),B.cC,16)],x.V),t=x.p,s=A.A(A.a([A.q(w,D.c56,B.f,w,w,new A.p(B.c.j(0.22),w,w,A.o(12),w,w,B.m),w,44,w,w,w,w,w,44),B.bb,D.bP5,A.aE(!1,B.a3,!0,w,A.aN(!1,A.o(12),!0,A.q(w,D.c2o,B.f,w,w,new A.p(B.c.j(0.22),w,w,A.o(12),w,w,B.m),w,40,w,w,w,w,w,40),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.f6u(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.ai)],t),B.B,w,B.e,B.i,0,w,w),r=B.b8.j(0.55),q=A.o(12)
return new C.GX(A.q(w,A.w(A.a([new A.C(B.I2,s,w),A.q(w,A.w(A.a([A.c("Total All Projects",w,w,w,w,w,w,A.l(w,w,B.c.j(0.85),w,w,w,w,w,w,w,w,12,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.at,A.c(A.BQ(this.gcMy()),w,w,w,w,w,w,D.h_l,w,w,w)],t),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(r,w,w,q,w,w,B.m),w,w,w,B.tQ,B.jG,w,w,1/0)],t),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(B.aZ,w,w,v,u,w,B.m),w,w,w,w,w,w,w,1/0),16,B.ag,1,D.hTF,w)},
aGb(d,e,f,g){var w,v,u=null,t=this.d===g,s=A.o(12),r=t?B.aZ:B.L,q=A.o(12),p=t?A.K(B.c.j(0.55),B.r,2):A.K(B.L,B.r,2),o=t?A.a([new A.ac(0.5,B.G,B.aZ.j(0.42),B.cO,14)],x.V):u
if(t)w=B.c
else w=f.a?B.bu:B.bl
w=A.V(d,w,u,u,u,16)
if(t)v=B.c
else v=f.a?B.bu:B.bl
return A.E(A.aE(!1,B.a3,!0,u,A.aN(!1,s,!0,A.cY(u,A.A(A.a([w,B.dU,new A.cZ(1,B.c6,A.c(e,u,1,B.a2,u,u,u,A.l(u,u,v,u,u,u,u,u,u,u,u,12,u,u,B.O,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u)],x.p),B.l,u,B.ba,B.i,0,u,u),u,u,B.cn,new A.p(r,u,p,q,o,u,B.m),B.iw,u,u,u,u,B.Ib,u,u,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.f6L(this,g),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.ai),1)},
cwi(d){var w,v,u,t,s,r,q=this,p=null
if(J.ch(q.e)){w=d.a
v=w?B.ep:B.c
u=A.o(15)
t=A.q(p,D.c2v,B.f,p,p,new A.p(p,p,p,p,A.a([new A.ac(2,B.G,B.aZ.j(0.5),B.eS,28)],x.V),D.cfc,B.a6),p,108,p,p,p,p,p,108)
s=A.c("No Projects Yet",p,p,p,p,p,p,A.l(p,p,w?B.aT:B.ay,p,p,p,p,p,p,p,p,18,p,p,B.C,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=x.p
return new C.GX(A.q(p,A.w(A.a([t,B.dg,s,B.N,A.c("Create a new project, or import one someone shared with you.",p,p,p,p,p,p,A.l(p,p,w?B.bu:B.bl,p,p,p,p,p,p,p,p,14,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),B.K,p,p),B.ee,A.A(A.a([A.E(q.aXN(B.jK,"Scan QR",new C.f6F(q),d),1),B.ar,A.E(q.aXN(Q.At,"Upload file",new C.f6G(q),d),1)],r),B.l,p,B.e,B.i,0,p,p),B.az,A.bI(D.hrJ,p,q.gaW8(),A.bp(B.aZ,p,p,p,B.c,B.hw,p,p,new A.ba(A.o(12),B.a1),p,p,p))],r),B.l,p,B.e,B.i,0,B.p),B.f,p,p,new A.p(v,p,p,u,p,p,B.m),p,p,p,p,p,p,p,1/0),16,D.bLz,1.05,D.af9,p)}w=J.b8(q.e,new C.f6H(q,d),x.l)
w=A.B(w,w.$ti.k("aj.E"))
return new C.GX(A.w(w,B.l,p,B.e,B.i,0,B.p),16,B.bS,1,D.af9,p)},
aXN(d,e,f,g){var w=null,v=B.aZ.j(g.a?0.18:0.1),u=A.o(12),t=A.o(12),s=A.o(12),r=A.K(B.aZ.j(0.45),B.r,1)
return A.aE(!1,B.a3,!0,u,A.aN(!1,t,!0,A.q(w,A.w(A.a([A.V(d,B.b8,w,w,w,26),B.N,A.c(e,w,w,w,w,w,w,D.fYu,B.K,w,w)],x.p),B.l,w,B.e,B.P,0,B.p),B.f,w,w,new A.p(w,w,r,s,w,w,B.m),w,w,w,w,Ay.a2k,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.ai)},
cwh(d,e){var w,v,u=null,t=e.a,s=t?B.ep:B.c,r=A.o(14),q=A.K(t?B.ew:B.bP,B.r,1),p=A.a([new A.ac(0,B.G,B.v.j(t?0.35:0.08),B.eJ,10)],x.V),o=A.o(14),n=t?B.bu:B.bl
n=A.bv(B.Zv,new A.fD(1.7777777777777777,C.aV6(!0,B.ft,1/0,P.QC,n,d.c,1/0),u),B.ap)
w=x.p
v=A.E(A.w(A.a([A.c(d.b,u,u,u,u,u,u,A.l(u,u,t?B.aT:B.ay,u,u,u,u,u,u,u,u,15,u,u,B.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.at,A.c(""+d.d.length+" budget items \xb7 "+A.BQ(d.gys()),u,u,u,u,u,u,D.fWr,u,u,u)],w),B.B,u,B.e,B.i,0,B.p),1)
return A.q(u,A.aE(!1,B.a3,!0,u,A.aN(!1,o,!0,A.w(A.a([n,new A.C(B.bE,A.A(A.a([v,A.aI(u,u,u,u,A.V(Ap.a5f,t?B.bu:B.bl,u,u,u,u),u,u,u,new C.f6D(this,d,e),u,u,u,u,"Project options",u)],w),B.l,u,B.e,B.i,0,u,u),u)],w),B.B,u,B.e,B.i,0,B.p),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.f6E(this,d),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.ai),B.f,u,u,new A.p(s,u,q,r,p,u,B.m),u,u,u,B.dX,u,u,u,1/0)}}
C.bDK.prototype={}
C.rR.prototype={
ak(){var w=this,v=w.c,u=w.d
return A.J(["id",w.a,"name",w.b,"quantity",v,"unitPrice",u,"unitLabel",w.e,"price",v*u],x.N,x.z)},
gd61(){var w,v,u,t,s=this.c
if(s===B.h.b9(s))w=B.n.v(B.h.L(s))
else{v=B.h.a1(s,2)
u=A.ag("\\.?0+$",!0,!1,!1,!1)
w=A.aD(v,u,"")}t=B.a.i(this.e)
if(t.length===0)t="each"
if(t==="each"||t==="pcs")return w+" \xd7"
return w+" "+t+" \xd7"}}
C.m6.prototype={
gys(){return B.d.cI(this.d,0,new C.cLc())},
ak(){var w=this,v=w.d,u=A.T(v).k("O<1,a9<n,@>>")
v=A.B(new A.O(v,new C.cLb(),u),u.k("aj.E"))
return A.J(["id",w.a,"name",w.b,"thumbnailPath",w.c,"items",v,"createdAt",w.e.af()],x.N,x.z)},
bj1(d,e){var w=this,v=e==null?w.c:e,u=d==null?w.d:d
return new C.m6(w.a,w.b,v,u,w.e)},
biJ(d){return this.bj1(d,null)},
V7(d){return this.bj1(null,d)}}
C.J2.prototype={
a9(){return"FamilyGender."+this.b}}
C.ig.prototype={
ak(){var w=this
return A.J(["id",w.a,"name",w.b,"gender",C.hTy(w.c),"parentId",w.d,"spouseId",w.e,"photoPath",w.f,"notes",w.r,"birthDate",w.w,"birthPlace",w.x,"deathDate",w.y,"occupation",w.z,"birthOrder",w.Q,"hidden",w.as,"visibleChildrenCap",w.at],x.N,x.z)},
aJ2(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=this,v=m==null?w.d:m,u=o==null?w.e:o,t=n==null?w.f:n
return new C.ig(w.a,j,h,v,u,t,k,d,f,g,l,e,i,p)}}
C.ao4.prototype={
a9(){return"FamilyTreeAccessRole."+this.b}}
C.lk.prototype={
gasZ(){var w=this.f
return new A.X(w,new C.bWP(),A.T(w).k("X<1>")).gI(0)},
ak(){var w=this,v=w.f,u=A.T(v).k("O<1,a9<n,@>>")
v=A.B(new A.O(v,new C.bWO(),u),u.k("aj.E"))
return A.J(["id",w.a,"name",w.b,"code",w.c,"isPrivate",w.d,"collaboratorEmails",w.e,"members",v,"createdAt",w.r.af(),"visibleChildrenPerParent",w.w,"ownerEmail",w.x,"localRole",C.iC3(w.y),"games",w.z],x.N,x.z)},
xI(d,e,f,g,h,i,j,k,l){var w=this,v=j==null?w.b:j,u=d==null?w.c:d,t=g==null?w.d:g,s=e==null?w.e:e,r=i==null?w.f:i,q=l==null?w.w:l,p=k==null?w.x:k,o=h==null?w.y:h,n=f==null?w.z:f
return new C.lk(w.a,v,u,t,s,r,w.r,q,p,o,n)},
bj0(d,e){var w=null
return this.xI(w,w,w,d,e,w,w,w,w)},
cWa(d,e,f,g,h,i,j){return this.xI(d,e,null,f,g,h,i,j,null)},
aJ7(d,e){var w=null
return this.xI(w,w,w,w,d,w,w,e,w)},
cWc(d,e,f,g,h,i,j,k){return this.xI(d,e,null,f,g,h,i,j,k)},
cUC(d){var w=null
return this.xI(w,w,w,w,w,w,w,d,w)},
cV0(d){var w=null
return this.xI(w,w,w,w,w,w,w,w,d)},
biD(d){var w=null
return this.xI(w,w,d,w,w,w,w,w,w)},
aIQ(d){var w=null
return this.xI(w,w,w,w,w,d,w,w,w)},
cVH(d,e,f){var w=null
return this.xI(w,d,w,w,e,w,w,f,w)},
cUp(d){var w=null
return this.xI(w,w,w,d,w,w,w,w,w)},
cVc(d,e){var w=null
return this.xI(d,w,w,w,w,w,e,w,w)}}
C.cLd.prototype={
a9(){return"WrapAlignment."+this.b}}
C.cLe.prototype={
a9(){return"WrapCrossAlignment."+this.b}}
C.aLg.prototype={}
C.bdX.prototype={
aj(d){this.a=d.a
this.b=d.b},
d2(d){var w=new C.bdX()
w.a=this.a
w.b=this.b
return w},
v(d){return A.b7(this).v(0)+" first:"+this.a+" last:"+this.b}}
C.bdW.prototype={
gxz(){return!0},
gHE(){return this.z.b<this.b.length},
aZt(d){switch(0){case 0:return d.a.c}},
aZ9(d){switch(0){case 0:return d.a.d}},
c_k(d,e){switch(0){case 0:return new A.i2(d,e)}},
bZI(d,e,f){var w=e-f
switch(0){case 0:return d?w:0}},
ht(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.b,b3=b2.length
if(b3===0||b1.z.a>=b3){b1.a=new A.jh(0,0,B.n.D(0,b5.a,b5.b),B.n.D(0,b5.c,b5.d))
return}w=A.IN(b4)
switch(0){case 0:v=b5.b
u=new A.lh(0,v,0,1/0)
t=w===B.Xb
break}s=A.a([],x.gZ)
r=A.S(x.gF,x.S)
for(b3=b1.z,q=B.d.fC(b2,b3.a),p=q.length,o=b1.f,n=b1.w,m=0,l=0,k=0,j=0,i=0,h=0;h<q.length;q.length===p||(0,A.I)(q),++h){g=q[h]
g.ht(b4,u,!0)
f=b1.aZt(g)
f.toString
e=b1.aZ9(g)
e.toString
if(i>0&&k+o+f>v){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aLg(k,j,i))
k=0
j=0
i=0}k+=f
if(i>0)k+=o
j=Math.max(j,e);++i
r.n(0,g,s.length)}if(i>0){m=Math.max(m,k)
l+=j
if(s.length!==0)l+=n
s.push(new C.aLg(k,j,i))}d=s.length
switch(0){case 0:q=b5.cs(new A.i2(m,l))
a0=q.a
a1=q.b
b1.a=new A.jh(0,0,a0,a1)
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
for(q=B.d.fC(b2,a2),f=q.length,h=0;h<q.length;q.length===f||(0,A.I)(q),++h){g=q[h]
if(r.h(0,g)!==a4)break;++a2
a8=b1.aZt(g)
e=b1.aZ9(g)
e.toString
a9=b1.bZI(!0,j,e)
if(t){a8.toString
a6-=a8}e=b1.c_k(a6,a3+a9)
b0=g.a
g.a=new A.jh(e.a,e.b,b0.c,b0.d)
if(t)a6-=o
else{a8.toString
a6+=a8+o}}a3-=n
a3=a3
b3.b=a2}},
h8(d){var w,v,u,t,s,r=this
r.lO(d)
w=d.b
w.iJ()
v=A.dA()
u=r.a
v.en(u.a,u.b,0,1)
w.pO(0,v)
for(u=r.z,u=B.d.dq(r.b,u.a,u.b),t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)u[s].h8(d)
w.nT(0)},
Ic(d,e){var w=this.z
w.a=e.a
w.b=e.b
w.a=e.b},
iJ(){return this.z}}
C.bBY.prototype={}
var z=a.updateTypes(["az<~>()","P(ig)","~()","P(lk)","P(nS)","a9<n,@>(lk)","G(lk,lk)","G(ig,ig)","n(ig)","lk(a9<@,@>)","P(m6)","nS(a9<@,@>)","a9<n,@>(nS)","P(vh)","vh()","G(ig)","ah<ig>()","P(A4)","a1y(Z)","n?(ig)","eT<n?>(ig)","az<~>(m6)","P(rR)","a9<n,@>(ig)","ig(a9<@,@>)","G(m6,m6)","P(ahF)","~(bh)","x(pc)","G(G,abF)","P(r7<G>)","~(r7<G>)","V1(Z)","P(Nv)","P(vg)","~(ig)","n(n)","Xm(Z)","V0(Z)","afZ(Z)","a0n(Z)","ig(ig)","cS(bw<n,Hb>)","cS(Lz)","a0U(Z)","G?(ig)","ig()","P(Lz)","C(ig)","~(J2)","a0Q(Z)","x(J2,n,a_)","P(ahy)","bw<n,ah<a9<n,@>>>(n,ah<nS>)","a0S(Z)","+count,id,name(G,n,n)(lk)","n(lk)","a1S(Z)","a1T(Z)","P(mr)","mr()","a_S(Z)","a3J(Z)","a0s(Z)","a0r(Z)","~(G)","~(n,lT?)","x(rR)","agj(Z)","~(lP)","az<~>([n?])","F(F,m6)","x(m6)","F(F,rR)","a9<n,@>(rR)","rR(a9<@,@>)","ah<lT>()","vg()","n(W)","m6(a9<@,@>)","cs(J1)","n(m6)","a9<n,@>(m6)","G(nS,nS)","lk(a9<n,@>)","lk(lk)"])
C.h2d.prototype={
$1(d){return d.a+" "+d.b},
$S:124}
C.h2c.prototype={
bsv(d){var w=0,v=A.j(x.T),u,t=this,s,r,q,p,o
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a,r=null,q=0
case 3:if(!(q<2)){w=5
break}w=6
return A.b(A.r2(s,d,B.i9,"book",E.HR),$async$$1)
case 6:p=f
o=p.b
if(o!=null&&B.a.i(o).length!==0){u=o
w=1
break}r=p.a
case 4:++q
w=3
break
case 5:throw A.Y(r!=null&&A.I0(r)?y.k:y.A)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$1(d){return this.bsv(d)},
$S:259}
C.h2e.prototype={
$1(d){return d.b},
$S:124}
C.hd8.prototype={
$1(d){var w=null
return A.eG(w,B.L,new H.Rl(this.a,this.b,w),w,w,0,B.a2A,w,B.db,w,w,w)},
$S:45}
C.fPg.prototype={
$1(d){return d!=null},
$S:210}
C.fPh.prototype={
$1(d){var w
if(d!=null)w=Math.abs(d.a)<=1.5&&Math.abs(d.b)<=1.5
else w=!0
return w},
$S:210}
C.fPm.prototype={
$1(d){if(this.a)return new A.m(d.a*520,d.b*160)
return d},
$S:139}
C.h_I.prototype={
$4$bold$valueColor(d,e,f,g){var w=null,v=A.ff(d,w,w,w,A.hp(w,B.ur,w,w,w,w,w,w,w,B.dK,w,w,10.5,w,B.eN,w,!0,w,w,w,w),w),u=f?B.eN:B.vv
return new A.oB(D.bGP,A.acs(A.a([new A.h8(130,w,v),new A.A2(1,B.Il,A.ff(e,w,w,w,A.hp(w,g==null?D.eNM:g,w,w,w,w,w,w,w,B.dK,w,w,11,w,u,w,!0,w,w,w,w),w))],x.Z),B.zo,B.mg))},
$2(d,e){return this.$4$bold$valueColor(d,e,!1,null)},
$3$bold(d,e,f){return this.$4$bold$valueColor(d,e,f,null)},
$S:2030}
C.h_H.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Missed days",f=A.wt(999)
f=A.y2(A.mk(h,A.ff("Cashier",h,h,h,A.hp(h,D.Bm,h,h,h,h,h,h,h,B.dK,h,h,10,h,B.eN,h,!0,h,h,h,h),h),h,new A.li(D.eNC,h,f,B.ip,h),h,h,D.bHi,h))
w=A.y2(A.ff("Debt receipt",h,h,h,A.hp(h,h,h,h,h,h,h,h,h,B.dK,h,h,22,h,B.eN,h,!0,h,h,h,h),h))
v=A.y2(A.ff(C.xJ(new A.W(Date.now(),0,!1),!0),h,h,h,D.ady,h))
u=A.wt(12)
t=i.b
s=B.a.i(t.b)
if(s.length===0)s="\u2014"
s=A.ff(s,h,h,h,A.hp(h,h,h,h,h,h,h,h,h,B.dK,h,h,14,h,B.eN,h,!0,h,h,h,h),h)
r=A.ff("Person who owes",h,h,h,D.ady,h)
q=A.wt(10)
p=x.Z
u=A.mk(h,A.zV(A.a([s,new A.h8(h,2,h),r,new A.h8(h,10,h),A.mk(h,A.zV(A.a([A.ff("Amount owed",h,h,h,D.ady,h),new A.h8(h,2,h),A.ff(A.BQ(t.c),h,h,h,A.hp(h,D.Bm,h,h,h,h,h,h,h,B.dK,h,h,20,h,B.eN,h,!0,h,h,h,h),h)],p),B.tG,B.mg),h,new A.li(B.qv,h,q,B.ip,h),h,h,D.bGu,1/0)],p),B.tG,B.mg),h,new A.li(E.aQp,h,u,B.ip,h),h,h,D.bIv,1/0)
q=new A.ok(D.eNG,0.9,B.lx)
r=A.wt(12)
s=i.c
o=s.$2("Original due",C.xJ(t.r,!1))
n=s.$2("Current due",C.xJ(t.f,!1))
m=i.d
l=new A.ok(m,1.1,B.lx)
k=A.wt(8)
j=i.a
k=A.a([o,n,new A.h8(h,6,h),A.mk(h,A.y2(A.ff(t.gaQf(),h,h,h,A.hp(h,m,h,h,h,h,h,h,h,B.dK,h,h,11,h,B.eN,h,!0,0.5,h,h,h),h)),h,new A.li(h,new A.qr(l,l,l,l),k,B.ip,h),h,h,D.bHr,1/0),new A.h8(h,10,h),s.$4$bold$valueColor("Date paid",j.c,!0,j.b)],p)
if(t.x!=null&&i.e)k.push(s.$4$bold$valueColor(g,"None \u2014 paid on time",!0,D.Bm))
else{o=i.f
n=o.length
if(n===0)k.push(s.$4$bold$valueColor(g,"None yet",!0,D.Bm))
else{n=A.ff("Missed days ("+n+")",h,h,h,A.hp(h,B.ur,h,h,h,h,h,h,h,B.dK,h,h,10.5,h,B.eN,h,!0,h,h,h,h),h)
m=A.T(o).k("O<1,UB>")
o=A.B(new A.O(o,new C.h_G(),m),m.k("aj.E"))
B.d.u(k,A.a([new A.h8(h,4,h),n,new A.h8(h,6,h),new C.bdW(5,5,new C.bdX(),o)],p))}}o=B.a.i(t.y)
if(o.length!==0)B.d.u(k,A.a([new A.h8(h,8,h),s.$2("Notes",o)],p))
f=A.a([f,new A.h8(h,8,h),w,new A.h8(h,3,h),v,new A.h8(h,16,h),u,new A.h8(h,10,h),A.mk(h,A.zV(k,B.zo,B.mg),h,new A.li(h,new A.qr(q,q,q,q),r,B.ip,h),h,h,B.aov,1/0)],p)
w=j.a
if(w!=null){v=new A.ok(B.KX,1,B.lx)
B.d.u(f,A.a([new A.h8(h,16,h),A.ff("Debtor signature",h,h,h,A.hp(h,B.ur,h,h,h,h,h,h,h,B.dK,h,h,10,h,B.eN,h,!0,h,h,h,h),h),new A.h8(h,6,h),A.mk(h,new A.Jk(w,B.ZH,h,h),h,new A.li(h,new A.qr(v,v,v,v),A.wt(6),B.ip,h),82,h,B.PX,1/0)],p))}f.push(new A.h8(h,18,h))
if(t.x!=null)w=i.e?"Payment was received on time.":"Payment was received after one or more missed days (shown in red)."
else w="This debt is still unpaid. Missed days appear in red when the due date has passed."
f.push(A.ff(w,h,h,h,D.fOw,h))
f.push(new A.h8(h,18,h))
f.push(A.y2(A.ff("NGMY.ORG",h,h,h,A.hp(h,D.Bm,h,h,h,h,h,h,h,B.dK,h,h,14,h,B.eN,h,!0,1.8,h,h,h),h)))
return f},
$S:399}
C.h_G.prototype={
$1(d){var w=null,v=new A.ok(D.KY,0.7,B.lx),u=A.wt(999)
return A.mk(w,A.ff(C.xJ(d,!1),w,w,w,A.hp(w,D.KY,w,w,w,w,w,w,w,B.dK,w,w,9.5,w,B.eN,w,!0,w,w,w,w),w),w,new A.li(w,new A.qr(v,v,v,v),u,B.ip,w),w,w,D.bN_,w)},
$S:2031}
C.cck.prototype={
$1(d){var w=null,v=B.bD.j(0.08),u=A.o(999),t=A.K(B.bD.j(0.28),B.r,1)
return A.q(w,A.c(C.xJ(d,!1),w,w,w,w,w,w,D.fVT,w,w,w),B.f,w,w,new A.p(v,w,t,u,w,w,B.m),w,w,w,w,B.f4,w,w,w)},
$S:2032}
C.hdG.prototype={
$1(d){var w=null,v=A.aH(d,B.c0,x.w).w,u=A.o(26),t=A.aI(w,w,w,w,E.avc,w,w,w,new C.hdD(d),w,w,w,w,w,B.cp),s=this.a,r=this.b,q=B.c.j(0.28),p=x.p
return A.eG(w,B.L,new A.cO(new A.aZ(0,380,0,v.a.b*0.9),A.aE(!1,B.a3,!0,u,new A.C(B.a2l,A.w(A.a([new A.bK(B.a9,w,w,t,w),new A.cZ(1,B.c6,A.cb(A.w(A.a([new A.dW(new C.b2H(r,w),s),B.T,A.A(A.a([A.E(A.eo(B.AB,w,D.hnS,new C.hdE(s,r,d),A.dj(w,w,w,w,w,w,w,w,w,B.c,w,w,B.fd,w,new A.ba(A.o(14),B.a1),new A.ax(q,1,B.r,-1),w,w,w,w)),1),B.aa,A.E(A.dg(B.a5P,w,D.hk6,new C.hdF(r,d),A.bp(B.b8,w,w,w,B.c,w,B.fd,w,new A.ba(A.o(14),B.a1),w,w,w)),1)],p),B.l,w,B.e,B.i,0,w,w)],p),B.l,w,B.e,B.P,0,B.p),B.t,w,B.y,w,w,w,w,w,B.ah),w)],p),B.l,w,B.e,B.P,0,B.p),w),B.f,B.ay,0,w,w,w,w,w,B.ai),w),w,w,0,B.a2O,w,B.db,w,w,w)},
$S:45}
C.hdD.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.hdE.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:m=$.aS.az$.x.h(0,t.a)
m=m==null?null:m.gbi()
x.az.a(m)
if(m==null){w=1
break}w=4
return A.b(m.lJ(2.5),$async$$0)
case 4:w=3
return A.b(e.hw(B.hs),$async$$0)
case 3:s=e
if(s==null){w=1
break}r=J.eW(B.dN.gaT(s))
m=t.b
q=B.a.i(m.b)
p=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
o=A.aD(q,p,"_")
if(o.length>32)o=B.a.av(o,0,32)
w=5
return A.b(A.rK(r,"ngmy_cashier_receipt_"+(o.length===0?m.a:o)+".png"),$async$$0)
case 5:n=e
m=t.c
if(m.e!=null)m.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(n,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.hdF.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.h7q(u.a),$async$$0)
case 2:t=e
s=u.b
if(s.e!=null){s=s.M(x.q).f
s.T(A.b3(null,null,null,null,null,B.t,null,A.c(t?"Print dialog opened.":"Could not print receipt.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))}return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.hdy.prototype={
$1(d){var w=null,v=A.o(20),u=x.p,t=this.b
return A.eG(w,B.ay,A.w(A.a([new A.C(D.bIj,A.A(A.a([A.E(A.c(this.a,w,w,w,w,w,w,B.nH,w,w,w),1),A.aI(w,w,w,w,B.lL,w,w,w,new C.hdw(d),w,w,w,w,w,w)],u),B.l,w,B.e,B.i,0,w,w),w),new A.cZ(1,B.c6,new A.C(B.ez,A.bv(A.o(14),A.hb(t,B.z,w,w,B.cr,B.dE,!1,w,!1,w,w),B.ap),w),w),new A.C(B.PC,new A.a4(1/0,w,A.dg(B.on,w,D.b0_,new C.hdx(t,this.c,d),A.bp(B.b8,w,w,w,B.c,w,w,w,new A.ba(A.o(14),B.a1),w,w,w)),w),w)],u),B.l,w,B.e,B.P,0,B.p),w,w,w,B.PO,w,B.db,w,new A.ba(v,B.a1),w)},
$S:45}
C.hdw.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.hdx.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(A.rK(u.a,u.b),$async$$0)
case 2:t=e
s=u.c
if(s.e!=null)s.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.hdK.prototype={
$1(d){var w=null,v=A.o(20),u=x.p,t=this.a,s=this.b
return A.eG(w,B.ay,new A.C(D.bIr,A.w(A.a([A.A(A.a([D.bOa,A.aI(w,w,w,w,B.lL,w,w,w,new C.hdI(d),w,w,w,w,w,w)],u),B.l,w,B.e,B.i,0,w,w),B.N,new A.dW(A.bv(A.o(14),A.q(w,A.b5(w,w,w,new C.bgb(s.ax,w),B.aA),B.f,B.c,w,w,w,200,w,w,w,w,w,1/0),B.ap),t),B.ae,new A.a4(1/0,w,A.dg(B.on,w,D.b0_,new C.hdJ(t,s,d),A.bp(B.b8,w,w,w,B.c,w,w,w,new A.ba(A.o(14),B.a1),w,w,w)),w)],u),B.l,w,B.e,B.P,0,B.p),w),w,w,w,w,w,B.db,w,new A.ba(v,B.a1),w)},
$S:45}
C.hdI.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.hdJ.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=$.aS.az$.x.h(0,t.a)
n=n==null?null:n.gbi()
x.az.a(n)
if(n==null){w=1
break}w=4
return A.b(n.lJ(2.5),$async$$0)
case 4:w=3
return A.b(e.hw(B.hs),$async$$0)
case 3:s=e
if(s==null){w=1
break}n=t.b
r=B.a.i(n.b)
q=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
p=A.aD(r,q,"_")
if(p.length>32)p=B.a.av(p,0,32)
r=J.eW(B.dN.gaT(s))
w=5
return A.b(A.rK(r,"ngmy_cashier_signature_"+(p.length===0?n.a:p)+".png"),$async$$0)
case 5:o=e
n=t.c
if(n.e!=null)n.M(x.q).f.T(A.b3(null,null,null,null,null,B.t,null,A.c(o,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.fUm.prototype={
$1(d){return d.a===this.a},
$S:257}
C.dY1.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dXN.prototype={
brH(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:q=u.b
p=q.c
p.toString
t=q.a.d.a?B.ep:B.c
s=u.a
w=2
return A.b(A.bW(t,null,new C.dXQ(s,q,e),p,!0,!0,!1,B.Lh,!1,!1,x.N),$async$$2)
case 2:r=g
if(r!=null)d.$1(new C.dXR(s,r))
return A.h(null,v)}})
return A.i($async$$2,v)},
$2(d,e){return this.brH(d,e)},
$S:2033}
C.dXQ.prototype={
$1(d){var w,v=null,u=this.c===B.xZ,t=u?D.dEx:D.dzH
u=u?"Male":"Female"
w=this.b
u=A.c("Choose "+u.toLowerCase()+" icon",v,v,v,v,v,v,A.l(v,v,w.a.d.a?B.aT:B.ay,v,v,v,v,v,v,v,v,15,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return A.bn(!0,new A.C(B.ap5,A.w(A.a([u,B.at,A.c("Default is already set \u2014 pick another if you want.",v,v,v,v,v,v,A.l(v,v,w.a.d.a?B.bu:B.bl,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.ae,A.iq(!0,v,v,B.y,D.fEY,new C.dXP(this.a,w,t,d),t.length,v,B.e9,B.ah,!0)],x.p),B.al,v,B.e,B.P,0,B.p),v),!0,!1,B.ag,!0,!0)},
$S:29}
C.dXP.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.c[e],q=r===t.a.e,p=A.o(14)
if(q)w=B.cZ.j(0.14)
else w=t.b.a.d.a?B.a_:B.aT
v=A.o(14)
if(q)u=B.cZ
else u=(t.b.a.d.a?B.bu:B.bl).j(0.16)
u=A.K(u,B.r,q?1.6:1)
return A.aN(!1,p,!0,A.q(B.z,C.b2G(r,26),B.f,s,s,new A.p(w,s,u,v,s,s,B.m),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,new C.dXO(t.d,r),s,s,s,s,s,s,s)},
$S:167}
C.dXO.prototype={
$0(){A.a6(this.a,!1).N(this.b)
return null},
$S:0}
C.dXR.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dXL.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:88}
C.dXM.prototype={
$4(d,e,f,g){var w=this,v=null,u=x.X,t=A.cN(B.cn,e,v)
return new A.dc(e,!1,A.iz(B.z,A.at(A.aE(!1,B.a3,!0,v,new A.ec(new C.dXK(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w),v),B.f,B.L,0,v,v,v,v,v,B.ai),v,v,v),v,new A.bi(t,new A.bq(0.96,1,u),u.k("bi<bT.T>"))),v)},
$S:34}
C.dXK.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aH(d,B.c0,x.w).w,i=l.b,h=i.a.d.a,g=h?B.ep:B.c,f=A.o(14),e=A.K((h?B.bu:B.bl).j(0.16),B.r,1)
h=l.c==null
w=h?"Add person":"Edit"
w=A.E(A.c(w,k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,16,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1)
v=A.o(8)
u=x.p
v=A.A(A.a([w,A.aN(!1,v,!0,new A.C(B.eH,A.V(B.cE,i.a.d.a?B.bu:B.bl,k,k,k,20),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dXv(d),k,k,k,k,k,k,k)],u),B.l,k,B.e,B.i,0,k,k)
w=l.d
t=A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=i.aYj("Name")
r=l.a
q=r.d==null?k:new C.dXw(r,l.e,a0)
p=A.o(20)
o=i.a.d.a?B.bt:B.mt
n=A.K(B.cZ.j(0.35),B.r,1)
m=r.d
t=A.aP(k,B.M,h,k,!0,B.t,k,A.aQ(),w,k,k,k,k,k,2,s.aIZ(new A.C(B.eW,A.aN(!1,p,!0,A.q(B.z,C.b2G(m==null?"\ud83d\udc64":A.h0y(r.e,m),18),B.f,k,k,new A.p(o,k,n,k,k,k,B.a6),k,34,k,B.ct,k,k,k,34),k,!0,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k),k)),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ad,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.ls,k,B.adn,k,k)
v=A.a([v,B.ae,t,B.N,A.c("Gender (required)",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11.5,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.aj,A.A(A.a([A.E(i.aZ_("\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","Male",new C.dXx(r,a0),r.d===B.xZ),1),B.aa,A.E(i.aZ_("\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","Female",new C.dXC(r,a0),r.d===B.a9N),1)],u),B.l,k,B.e,B.i,0,k,k)],u)
if(r.d!=null)B.d.u(v,A.a([B.N,new A.bK(B.a5,k,k,A.hC(D.c4k,D.hm4,new C.dXD(r,l.e,a0),A.fu(k,k,k,k,k,k,k,k,k,k,k,B.cZ,k,k,k,k,k,k,k,k,k,k,k,k,k,B.cp)),k)],u))
v.push(B.T)
t=A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k)
s=A.a([new A.vk(A.ag("[0-9.]",!0,!1,!1,!1),!0,"")],x.aS)
v.push(A.aP(k,B.M,!1,k,!0,B.t,k,A.aQ(),l.f,k,k,k,k,k,2,i.aYk("Amount","$ "),B.y,!0,k,!0,k,!1,k,B.am,k,k,s,k,k,B.ej,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ad,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.an,k,k,k,k))
v.push(B.T)
t=i.a.d.a
s=t?B.a_:B.aT
q=A.o(10)
p=A.o(10)
o=A.o(10)
n=A.K((t?B.bu:B.bl).j(0.22),B.r,1)
t=A.c("Pay by",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
m=C.xJ(r.a,!1)
v.push(A.aE(!1,B.a3,!0,q,A.aN(!1,p,!0,A.q(k,A.A(A.a([A.E(A.w(A.a([t,B.bs,A.c(m,k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,14,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],u),B.B,k,B.e,B.i,0,B.p),1),D.c0Q],u),B.l,k,B.e,B.i,0,k,k),B.f,k,k,new A.p(k,k,n,o,k,k,B.m),k,k,k,k,B.bg,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dXE(r,d,a0),k,k,k,k,k,k,k),B.f,s,0,k,k,k,k,k,B.ai))
if(!h)B.d.u(v,A.a([B.N,A.c("Extending keeps missed days already counted.",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k)],u))
v.push(B.T)
t=A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v.push(A.aP(k,B.M,!1,k,!0,B.t,k,A.aQ(),l.r,k,k,k,k,k,2,i.aYj("Note (optional)"),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,2,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ad,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.an,k,k,k,k))
v.push(B.ae)
v.push(A.c("Optional verification",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.aT:B.ay,k,k,k,k,k,k,k,k,12.5,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(A.c("ID photo, selfie, and signature from the person who owes you \u2014 all optional.",k,k,k,k,k,k,A.l(k,k,i.a.d.a?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(i.b6N(r.b.length!==0,B.mE,new C.dXF(r,i,a0),new C.dXG(r,a0),"Upload from gallery","ID photo"))
v.push(i.b6N(r.c.length!==0,D.bUP,new C.dXH(r,i,d,a0),new C.dXI(r,a0),"Camera or gallery","Selfie"))
v.push(B.N)
t=l.w
v.push(new At.aaj("Signature (optional)",t,new C.dXJ(a0),new C.dXy(a0,t),new C.dXz(d,t,a0),k))
v.push(B.az)
i=i.a.d.a
t=i?B.bu:B.bl
s=(i?B.bu:B.bl).j(0.28)
s=A.E(A.dV(E.b_T,new C.dXA(d),A.dj(k,k,k,k,k,k,k,k,k,t,k,k,B.rl,k,new A.ba(A.o(10),B.a1),new A.ax(s,1,B.r,-1),k,k,k,k)),1)
t=A.bp(B.cZ,k,k,k,B.c,k,B.rl,k,new A.ba(A.o(10),B.a1),k,k,k)
v.push(A.A(A.a([s,B.aa,A.E(A.bI(A.c(h?"Save":"Update",k,k,k,k,k,k,B.wr,k,k,k),k,new C.dXB(r,w,d),t),1)],u),B.l,k,B.e,B.i,0,k,k))
return A.q(k,A.cb(A.w(v,B.al,k,B.e,B.P,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.f,k,new A.aZ(0,1/0,0,j.a.b*0.88),new A.p(g,k,e,f,k,k,B.m),k,k,k,B.rp,B.jG,k,k,360)},
$S:170}
C.dXv.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dXw.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dXx.prototype={
$0(){return this.b.$1(new C.dXu(this.a))},
$S:0}
C.dXu.prototype={
$0(){var w=this.a
w.d=B.xZ
w.e="\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dXC.prototype={
$0(){return this.b.$1(new C.dXt(this.a))},
$S:0}
C.dXt.prototype={
$0(){var w=this.a
w.d=B.a9N
w.e="\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dXD.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dXE.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(A.wo(null,u.b,A.c3(2020,1,1,0,0,0,0,0),null,s,A.c3(2100,1,1,0,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)u.c.$1(new C.dXs(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXs.prototype={
$0(){var w=this.b
return this.a.a=A.c3(w.gcl(),w.gcg(),w.gcC(),0,0,0,0,0)},
$S:0}
C.dXF.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.Rz(!1),$async$$0)
case 2:t=e
if(t!=null)u.c.$1(new C.dXr(u.a,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXr.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dXG.prototype={
$0(){return this.b.$1(new C.dXq(this.a))},
$S:0}
C.dXq.prototype={
$0(){return this.a.b=""},
$S:0}
C.dXH.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.b
q=r.a.d.a?B.ep:B.c
w=3
return A.b(A.bW(q,null,new C.dXo(),t.c,!0,!0,!1,null,!1,!1,x.N),$async$$0)
case 3:p=e
if(p==null){w=1
break}w=4
return A.b(r.Rz(p==="camera"),$async$$0)
case 4:s=e
if(s!=null)t.d.$1(new C.dXp(t.a,s))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXo.prototype={
$1(d){var w=null
return A.bn(!0,A.w(A.a([A.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,B.auJ,w,w,w,w,new C.dXi(d),!1,w,w,w,w,w,w,w,D.hbX,w,w,w),A.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,B.auH,w,w,w,w,new C.dXj(d),!1,w,w,w,w,w,w,w,D.hj3,w,w,w)],x.p),B.l,w,B.e,B.P,0,B.p),!0,!1,B.ag,!0,!0)},
$S:29}
C.dXi.prototype={
$0(){A.a6(this.a,!1).N("camera")
return null},
$S:0}
C.dXj.prototype={
$0(){A.a6(this.a,!1).N("gallery")
return null},
$S:0}
C.dXp.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dXI.prototype={
$0(){return this.b.$1(new C.dXn(this.a))},
$S:0}
C.dXn.prototype={
$0(){return this.a.c=""},
$S:0}
C.dXJ.prototype={
$0(){return this.a.$1(new C.dXm())},
$S:0}
C.dXm.prototype={
$0(){},
$S:0}
C.dXy.prototype={
$0(){return this.a.$1(new C.dXl(this.b))},
$S:0}
C.dXl.prototype={
$0(){return B.d.a7(this.a)},
$S:0}
C.dXz.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(A.akC(u.a,null,null,new C.dXk(u.c,t),t,"Debtor signature"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dXk.prototype={
$4(d,e,f,g){this.a.$1(new C.dXh(this.b,d))},
$S:466}
C.dXh.prototype={
$0(){var w=this.a
B.d.a7(w)
B.d.u(w,this.b)},
$S:0}
C.dXA.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dXB.prototype={
$0(){var w=this
if(B.a.i(w.b.a.a).length===0){w.c.M(x.q).f.T(D.fK8)
return}if(w.a.d==null){w.c.M(x.q).f.T(D.fGY)
return}A.a6(w.c,!1).N(!0)},
$S:0}
C.dY4.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:88}
C.dY5.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=null,q=this.a,p=q.a.d.a,o=p?B.ep:B.c,n=A.o(14),m=A.K((p?B.bu:B.bl).j(0.16),B.r,1)
p=A.c("Mark paid?",r,r,r,r,r,r,A.l(r,r,q.a.d.a?B.aT:B.ay,r,r,r,r,r,r,r,r,16,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=this.b
v=w.b
u=A.BQ(w.c)
v=A.c(v+" \xb7 "+u,r,r,r,r,r,r,A.l(r,r,q.a.d.a?B.bu:B.bl,r,r,r,r,r,r,r,r,13,r,r,B.a7,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
u=w.AB(r).length
u=A.c("Missed days: "+u,r,r,r,r,r,r,A.l(r,r,w.AB(r).length>0?B.bD:B.cZ,r,r,r,r,r,r,r,r,12,r,r,B.O,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
q=q.a.d.a
w=q?B.bu:B.bl
t=(q?B.bu:B.bl).j(0.28)
s=x.p
return new A.dc(e,!1,A.at(A.aE(!1,B.a3,!0,r,A.q(r,A.w(A.a([p,B.N,v,u,B.az,A.A(A.a([A.E(A.dV(B.oC,new C.dY2(d),A.dj(r,r,r,r,r,r,r,r,r,w,r,r,B.jE,r,new A.ba(A.o(10),B.a1),new A.ax(t,1,B.r,-1),r,r,r,r)),1),B.aa,A.E(A.bI(D.hjv,r,new C.dY3(d),A.bp(B.cZ,r,r,r,B.c,r,B.jE,r,new A.ba(A.o(10),B.a1),r,r,r)),1)],s),B.l,r,B.e,B.i,0,r,r)],s),B.al,r,B.e,B.P,0,B.p),B.f,r,r,new A.p(o,r,m,n,r,r,B.m),r,r,r,B.zK,B.I2,r,r,300),B.f,B.L,0,r,r,r,r,r,B.ai),r,r,r),r)},
$S:34}
C.dY2.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dY3.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dXZ.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=new C.dY_(r),p=r.a.d.a,o=p?B.ep:B.c,n=A.o(14),m=A.K((p?B.bu:B.bl).j(0.14),B.r,1),l=this.b,k=l.b
p=x.p
k=A.A(A.a([A.E(A.c(k,s,1,B.a2,s,s,s,A.l(s,s,r.a.d.a?B.aT:B.ay,s,s,s,s,s,s,s,s,14,s,s,B.C,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1),A.c(A.BQ(l.c),s,s,s,s,s,s,D.fXv,s,s,s)],p),B.l,s,B.e,B.i,0,s,s)
w=A.je((r.a.d.a?B.bu:B.bl).j(0.12),s,1,s,s,s)
v=q.$3$icon$label$onTap(B.a4z,"View receipt",new C.dXS(r,d,l))
u=l.x!=null
t=u?B.qf:B.rw
u=u?"Mark unpaid":"Mark paid"
p=A.a([new A.C(D.bIo,k,s),w,v,q.$3$icon$label$onTap(t,u,new C.dXT(r,d,l)),q.$3$icon$label$onTap(B.DO,"Edit",new C.dXU(r,d,l))],p)
if(B.a.i(l.as).length!==0)p.push(q.$3$icon$label$onTap(B.mE,"View / download ID",new C.dXV(r,d,l)))
if(B.a.i(l.at).length!==0)p.push(q.$3$icon$label$onTap(D.bUO,"View / download selfie",new C.dXW(r,d,l)))
if(l.gaKJ())p.push(q.$3$icon$label$onTap(B.a5F,"View / download signature",new C.dXX(r,d,l)))
p.push(q.$4$color$icon$label$onTap(B.bD,B.es,"Delete",new C.dXY(r,d,l)))
p.push(B.at)
return A.bn(!0,new A.C(B.tQ,A.q(s,A.w(p,B.l,s,B.e,B.P,0,B.p),B.f,s,s,new A.p(o,s,m,n,s,s,B.m),s,s,s,s,s,s,s,s),s),!0,!1,B.ag,!0,!0)},
$S:29}
C.dY_.prototype={
$4$color$icon$label$onTap(d,e,f,g){var w,v=null
if(d==null)w=this.a.a.d.a?B.aT:B.ay
else w=d
return A.aN(!1,v,!0,new A.C(B.f3,A.A(A.a([A.V(e,w,v,v,v,20),B.bb,A.c(f,v,v,v,v,v,v,A.l(v,v,w,v,v,v,v,v,v,v,v,14,v,v,B.O,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],x.p),B.l,v,B.e,B.i,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,g,v,v,v,v,v,v,v)},
$3$icon$label$onTap(d,e,f){return this.$4$color$icon$label$onTap(null,d,e,f)},
$S:2034}
C.dXS.prototype={
$0(){A.a6(this.b,!1).N(null)
var w=this.a.c
w.toString
C.hdC(w,this.c)},
$S:0}
C.dXT.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.Un(this.c)},
$S:0}
C.dXU.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.EH(this.c)},
$S:0}
C.dXV.prototype={
$0(){var w,v,u
A.a6(this.b,!1).N(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bK9(w,v.as,"ngmy_cashier_id_"+v.a+".jpg","ID photo \xb7 "+u)},
$S:0}
C.dXW.prototype={
$0(){var w,v,u
A.a6(this.b,!1).N(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bK9(w,v.at,"ngmy_cashier_selfie_"+v.a+".jpg","Selfie \xb7 "+u)},
$S:0}
C.dXX.prototype={
$0(){A.a6(this.b,!1).N(null)
var w=this.a.c
w.toString
C.hdH(w,this.c)},
$S:0}
C.dXY.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.Ry(0,this.c)},
$S:0}
C.dY6.prototype={
$1(d){return d.x==null},
$S:257}
C.dY7.prototype={
$1(d){return d.x!=null},
$S:257}
C.dY8.prototype={
$2(d,e){return d+e.c},
$S:2035}
C.dY9.prototype={
$0(){return this.a.bHP()},
$S:0}
C.dY0.prototype={
$0(){return this.a.aiJ(this.b)},
$S:0}
C.fV6.prototype={
$1(d){return d.a===this.a},
$S:z+34}
C.fV7.prototype={
$0(){return B.d.gH(D.a6Y)},
$S:z+77}
C.dmq.prototype={
$0(){var w=this.a
return w.l(new C.dmo(w,this.b))},
$S:0}
C.dmo.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.dmp.prototype={
$0(){},
$S:0}
C.dmr.prototype={
$0(){var w=this.a.gc6E()
A.a6(this.b,!1).N(w)
return null},
$S:0}
C.fY2.prototype={
$1(d){return C.hCK(A.a1(d,x.N,x.z))},
$S:z+11}
C.fY3.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.fY4.prototype={
$2(d,e){var w=A.c9(d.a,null),v=A.c9(e.a,null)
if(w!=null&&v!=null)return B.n.aQ(w,v)
return d.d.aQ(0,e.d)},
$S:z+83}
C.hca.prototype={
$1(d){return d.ak()},
$S:z+12}
C.hl2.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.fUd.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.bVw.prototype={
$2(d,e){var w=this.a.h(0,d),v=w==null?null:B.a.i(J.k(w)).toLowerCase()
return v!=null&&J.ex(e,v)?v:null},
$S:2036}
C.hcM.prototype={
$1(d){var w=this
return new C.a0S(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+54}
C.dn5.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.dn4(w,d))},
$S:z+80}
C.dn4.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dmU.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=v.e=!1
if(J.cM(u)?v.r>=J.ab(v.d):w)v.r=J.ab(v.d)-1},
$S:0}
C.dmR.prototype={
$0(){var w=this.a
w.r=this.b-1
w.w=w.x
w.x=!1},
$S:0}
C.dms.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.dmt.prototype={
$0(){var w=this.a
w.r=this.b
w.x=w.w=!0},
$S:0}
C.dmV.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dmB.prototype={
$1(d){var w=null,v=A.Q(d).ax.a===B.I,u=v?B.ep:B.c,t=A.c("Remove this page?",w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),s=A.c("\u201c"+this.a.b+"\u201d will be deleted from this device.",w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.en(A.a([A.bG(!1,B.dy,w,w,!0,w,w,w,new C.dmz(d),w,w),A.bI(B.yr,w,new C.dmA(d),A.bp(B.nS,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,w,u,s,w,w,w,w,t,w)},
$S:17}
C.dmz.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dmA.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dmC.prototype={
$0(){var w=this.a
w.w=!1
w.r=B.n.D(w.r-1,-1,999)},
$S:0}
C.dmS.prototype={
$1(d){return d.a===this.a.y.a},
$S:z+13}
C.dmT.prototype={
$0(){return B.d.gH(D.AN)},
$S:z+14}
C.dmx.prototype={
$1(d){var w=this.a,v=w.y,u=w.gzU(0),t=J.ab(w.d)
w=J.ab(w.d)===1?"page":"pages"
return new C.V0(v.Q,u,"Family Book \xb7 "+t+" "+w,null)},
$S:z+38}
C.dmy.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dmD.prototype={
$1(d){var w=this.a,v=w.y,u=B.a.i(w.a.r)
if(u.length===0)u="Our Family Book"
return new C.a0n(v,u,J.ab(w.d),null)},
$S:z+40}
C.dmE.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dn3.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f
q===$&&A.d()
if(e===0)w=A.aA(s,new C.a01(r.y,r.gzU(0),J.ab(r.d),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dn1(r),s,s,s,s,s,s,!1,B.a4)
else{w=e-1
v=J.t(r.d,w)
J.ab(r.d)
w=w===r.r&&r.w&&r.a.f
u=r.z
u===$&&A.d()
t=r.Q
t===$&&A.d()
t=new C.bfy(v,e,w,u,t,r.gbYN(),C.hTx(r.y.Q),r.gzU(0),s)
w=t}return A.ca(q,new C.dn2(r,e),new A.C(B.a2F,w,s))},
$S:2037}
C.dn2.prototype={
$2(d,e){var w,v,u=this.a,t=u.f
t===$&&A.d()
t=t.f
if(t.length!==0&&B.d.gd1(t).ay){t=this.b
u=x.cy.a(B.d.gd1(u.f.f)).gvY(0)
w=t-(u==null?t:u)}else w=0
v=B.h.D(w,-1,0)
u=A.dA()
t=u.a
t.$flags&2&&A.ak(t)
t[11]=0.0013
u.fR(v*3.141592653589793*0.5)
return A.fK(B.a5,A.d4(e,B.h.D(1+v*0.5,0,1)),null,u,!0)},
$S:49}
C.dn1.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aLW(B.rg,B.iS)},
$S:0}
C.dmO.prototype={
$0(){var w=this.a
return w.l(new C.dmN(w))},
$S:0}
C.dmN.prototype={
$0(){return this.a.w=!0},
$S:0}
C.dmP.prototype={
$0(){var w=this.a.c
w.toString
A.a6(w,!1).N(null)
return null},
$S:0}
C.dmu.prototype={
$1(d){var w,v,u=null,t=A.o(26),s=E.kI.j(0.5),r=x.p,q=A.a([D.hat,B.ae],r),p=this.a
if(B.a.i(p.a.x).length!==0){w=J.ch(p.d)?"Write this book":"Write a new book"
q.push(p.a0z(d,B.eb,w,J.ch(p.d)?"Choose English or Swahili, then describe the book":"A brand new book for your shelf. Choose English or Swahili, then describe it","write"))}if(p.a.f)q.push(p.a0z(d,K.asA,"Fix or change something","Correct a word, rewrite a page, add to it, or redesign the cover","fix"))
if(J.cM(p.d)){r=A.a([],r)
w=this.b
v=w==="en"
if(v)r.push(new A.C(B.cz,A.c("Your book is in English.",u,u,u,u,u,u,A.l(u,u,D.l9.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
w=w==="sw"
if(w)r.push(new A.C(B.cz,A.c("Your book is in Swahili.",u,u,u,u,u,u,A.l(u,u,D.l9.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
if(w)r.push(p.a0z(d,X.atB,"Make my Swahili sound natural","A native-speaker editor rewrites every page so it reads like real Swahili","polish"))
if(!w)r.push(p.a0z(d,B.pc,"Translate my book to Swahili","Every page, from English into Kiswahili","sw"))
if(!v)r.push(p.a0z(d,B.pc,"Translate my book to English","Every page, from Swahili into English","en"))
B.d.u(q,r)}return A.eG(u,E.CU,A.bn(!0,new A.C(B.xh,A.w(q,B.B,u,B.e,B.P,0,B.p),u),!0,!1,B.ag,!0,!0),u,u,u,B.PR,u,B.db,u,new A.ba(t,new A.ax(s,1.4,B.r,-1)),u)},
$S:45}
C.dmQ.prototype={
$0(){A.a6(this.a,!1).N(this.b)
return null},
$S:0}
C.dmH.prototype={
$1(d){var w=this.a,v=w.r>=0&&J.cM(w.d)
return new C.a0U(v,J.cM(w.d),w.r+1,null)},
$S:z+44}
C.dmI.prototype={
$1(d){var w=null
return A.pj(!1,A.en(w,w,w,E.CU,new A.jO(this.a,new C.dmG(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:328}
C.dmG.prototype={
$3(d,e,f){var w=null
return A.A(A.a([E.ad1,B.pw,A.E(A.c(e,w,w,w,w,w,w,B.jP,w,w,w),1)],x.p),B.l,w,B.e,B.i,0,w,w)},
$S:776}
C.dmJ.prototype={
$0(){return this.a.a=!1},
$S:54}
C.dmK.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:184}
C.dmL.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dmM.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.a
w=2
return A.b(C.BX(r.c,r.d,u.b),$async$$0)
case 2:r=s.a
t=u.c
w=3
return A.b(C.TE(r.c,r.d,t),$async$$0)
case 3:if(s.c!=null)s.l(new C.dmF(s,t))
w=4
return A.b(s.lr(),$async$$0)
case 4:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dmF.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dmX.prototype={
$1(d){var w=null
return A.pj(!1,A.en(w,w,w,E.CU,new A.jO(this.a,new C.dmW(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:328}
C.dmW.prototype={
$3(d,e,f){var w=null
return A.A(A.a([E.ad1,B.pw,A.E(A.c(e,w,w,w,w,w,w,B.jP,w,w,w),1)],x.p),B.l,w,B.e,B.i,0,w,w)},
$S:776}
C.dmY.prototype={
$0(){return this.a.a=!1},
$S:54}
C.dmZ.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:184}
C.dn_.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:184}
C.dn0.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(C.BX(s.c,s.d,u.b),$async$$0)
case 2:w=3
return A.b(t.lr(),$async$$0)
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dmv.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.bov(B.rg,A4.Pq)},
$S:0}
C.dmw.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aLW(B.rg,A4.Pq)},
$S:0}
C.doS.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.doT.prototype={
$1(d){var w=this.a
return w.l(new C.doR(w))},
$S:8}
C.doR.prototype={
$0(){return this.a.e="page"},
$S:0}
C.doU.prototype={
$1(d){var w=this.a
return w.l(new C.doQ(w))},
$S:8}
C.doQ.prototype={
$0(){return this.a.e="book"},
$S:0}
C.doV.prototype={
$1(d){var w=this.a
return w.l(new C.doP(w))},
$S:8}
C.doP.prototype={
$0(){return this.a.e="cover"},
$S:0}
C.doW.prototype={
$0(){var w=this.a
return w.l(new C.doO(w,this.b))},
$S:0}
C.doO.prototype={
$0(){var w=this.b
this.a.d.sb_(0,w)
return w},
$S:0}
C.doX.prototype={
$0(){var w=this.a,v=B.a.i(w.d.a.a)
if(v.length===0)return
w=w.ga4I()
A.a6(this.b,!1).N(new A.buF(w,v))},
$S:0}
C.dnk.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dnj.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d,t=this.b.a
t=t==="main"?u:u+"~"+t
return new C.a0Q(v,t,u,w.e,w.f,w.r,w.w,null)},
$S:z+50}
C.dno.prototype={
$1(d){return d.a===this.a},
$S:z+52}
C.dnn.prototype={
$1(d){var w,v=null,u=this.b,t=this.a.bem(u)
u=u.c
w=u===1?"page":"pages"
w=A.c("\u201c"+t+"\u201d and its "+u+" "+w+" will be deleted from this device.",v,v,v,v,v,v,B.hJ,v,v,v)
return A.en(A.a([A.bG(!1,B.dy,v,v,!0,v,v,v,new C.dnl(d),v,v),A.bI(B.yr,v,new C.dnm(d),A.bp(B.nS,v,v,v,v,v,v,v,v,v,v,v))],x.p),v,v,E.CU,w,v,v,v,v,D.h9e,v)},
$S:17}
C.dnl.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dnm.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dnp.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dnq.prototype={
$2(d,e){var w,v,u,t=null,s=(e.b-32-14)/2,r=A.a([],x.p)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)r.push(new A.a4(s,t,w[u],t))
return A.cb(A.bV(B.bF,r,B.bp,t,18,14),B.t,t,B.y,t,t,D.bJp,t,t,B.ah)},
$S:318}
C.dni.prototype={
$0(){return this.a.Sp(0,this.b)},
$S:0}
C.dnh.prototype={
$0(){return this.a.RO(0,this.b)},
$S:0}
C.cUx.prototype={
$1(d){return d.a===this.a.c.a},
$S:z+13}
C.cUy.prototype={
$0(){return B.d.gH(D.AN)},
$S:z+14}
C.cUz.prototype={
$4(d,e,f,g){var w=null,v=A.o(e)
return A.bS(0,new A.C(d,new A.bP(new A.p(w,w,A.K(this.a.j(f),B.r,g),v,w,w,B.m),B.bn,w,w),w),0,0,0)},
$S:2039}
C.ddA.prototype={
$1(d){return this.a.l(new C.ddz(this.b,this.c))},
$S:8}
C.ddz.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.ddZ.prototype={
$1(d){return this.a.l(new C.ddM())},
$S:2}
C.ddM.prototype={
$0(){},
$S:0}
C.de_.prototype={
$1(d){return this.a.l(new C.ddL())},
$S:2}
C.ddL.prototype={
$0(){},
$S:0}
C.de0.prototype={
$0(){var w=this.a
return w.l(new C.ddK(w,this.b))},
$S:0}
C.ddK.prototype={
$0(){var w=this.a
return w.d=w.goU().Hg(this.b.a)},
$S:0}
C.de1.prototype={
$0(){var w=this.a
return w.l(new C.ddJ(w,this.b))},
$S:0}
C.ddJ.prototype={
$0(){var w=this.a
return w.d=w.goU().cTW(this.b)},
$S:0}
C.de2.prototype={
$1(d){return this.a.l(new C.ddI())},
$S:2}
C.ddI.prototype={
$0(){},
$S:0}
C.de3.prototype={
$0(){var w=this.a
return w.l(new C.ddH(w,this.b))},
$S:0}
C.ddH.prototype={
$0(){var w=this.a
return w.d=w.goU().cU0(this.b.a)},
$S:0}
C.de4.prototype={
$1(d){var w=this.a
return w.l(new C.ddU(w,d))},
$S:6}
C.ddU.prototype={
$0(){var w=this.a
return w.d=w.goU().cUV(this.b)},
$S:0}
C.de5.prototype={
$1(d){var w=this.a
return w.d=w.goU().aIU(d)},
$S:2}
C.de6.prototype={
$1(d){var w=this.a
return w.d=w.goU().cU3(d)},
$S:2}
C.de8.prototype={
$1(d){var w=this.a
return w.d=w.goU().cUT(d)},
$S:2}
C.de9.prototype={
$1(d){var w=this.a
return w.l(new C.ddT(w,d))},
$S:8}
C.ddT.prototype={
$0(){var w=this.a
return w.d=w.goU().cUK(this.b)},
$S:0}
C.dea.prototype={
$0(){var w=this.a,v=w.goU(),u=B.a.i(w.gzU(0).a.a),t=B.a.i(w.gaFZ().a.a)
u=v.bja(B.a.i(w.gavk().a.a),t,u)
A.a6(this.b,!1).N(u)
return null},
$S:0}
C.bVG.prototype={
$1(d){this.a.f.sp(0,d.a/1e6)},
$S:7}
C.bVA.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bVz(w,d))},
$S:10}
C.bVz.prototype={
$0(){var w=this.a,v=w.db.length,u=Math.min(v,w.dx+2)
w.dx=u
if(u>=v){w.r.c=!1
this.b.a2(0)}},
$S:0}
C.bVJ.prototype={
$0(){var w=this.a
w.dx=w.db.length
w.r.c=!1},
$S:0}
C.bVB.prototype={
$0(){var w=this.a
w.Q=D.b5v
w.aga(1)
w.r.x=null},
$S:0}
C.bVC.prototype={
$0(){var w,v,u=this.a
if(u.c==null||u.Q!==D.b5v)return
w=new A.e8()
w.cW(u.as*13+u.a.e)
v=u.r
v.Q=3+w.aw(3)
v.z=D.dck[w.aw(6)]
v.as=u.f.a+2.6},
$S:0}
C.bVF.prototype={
$0(){var w=this.a
w.Q=D.afG
w.aga(2)
w.r.z=null},
$S:0}
C.bVE.prototype={
$0(){var w,v,u=this,t=u.a,s=t.fr=u.c
t.Q=D.i3P
t.aga(3)
w=t.r
w.d=s
w.x="I say: "+t.gDz()[t.as].b[u.b]
t=t.f
w.y=t.a+2.2
v=u.d
w.Q=3+v.aw(3)
w.z=s?D.djP[v.aw(4)]:D.dHp[v.aw(3)]
w.as=t.a+2.8},
$S:0}
C.bVH.prototype={
$0(){var w=this.a
w.Q=D.b5w
w.CW=this.b
w.cy=1
w.aga(4)
w.r.f=w.f.a+5},
$S:0}
C.bVI.prototype={
$0(){},
$S:0}
C.bVD.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hU()},
$S:0}
C.bVx.prototype={
$0(){return this.a.Mv(this.b)},
$S:0}
C.bVy.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hU()},
$S:0}
C.bXc.prototype={
$0(){var w=this
return w.a.SI(w.b,0,w.c,w.d)},
$S:0}
C.bXd.prototype={
$0(){var w=this
return w.a.SI(w.b,3,w.c,w.d)},
$S:0}
C.bXe.prototype={
$0(){var w=this
return w.a.SI(w.b,1,w.c,w.d)},
$S:0}
C.bXf.prototype={
$0(){var w=this
return w.a.bYc(w.b,w.c,w.d)},
$S:0}
C.bXg.prototype={
$0(){var w=this
return w.a.SI(w.b,4,w.c,w.d)},
$S:0}
C.bXh.prototype={
$0(){var w=this
return w.a.SI(w.b,2,w.c,w.d)},
$S:0}
C.bXi.prototype={
$0(){var w=this
return w.a.SI(w.b,5,w.c,w.d)},
$S:0}
C.bXj.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:777}
C.bXb.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=D.a8b[d],p=q.a.a6(0,new A.m(0,-q.b*1.2*124)),o=A.h2(r,B.cK,r,3,r,A.cX(r,r,r,r,r,r,r,r,r,D.fOb,e),B.a8,B.ca,r,B.e6,B.cb)
o.nO(130)
w=o.b.a.c
w=p.aI(0,new A.m(0,w.gb5(w)/2+8))
v=o.b
u=v.c
v=v.a.c
t=A.bx(A.c1(w,v.gb5(v)+12,u+18),B.im)
u=this.a
v=t.eQ(B.dQ)
w=$.U()
s=A.M()
s.r=B.dJ.gp(0)
u.aq(v,s)
s=A.M()
s.r=D.r6.gp(0)
u.aq(t,s)
w=new A.aK(w.r,B.ak,r,r,A.a([],x.v))
s=p.a
v=t.d-1
w.E(new A.b_(s-5,v))
w.E(new A.aq(s+1,p.b+1))
w.E(new A.aq(s+6,v))
w.E(new A.bA())
v=A.M()
v.r=D.r6.gp(0)
u.ae(w,v)
o.a5(u,new A.m(t.a+9,t.b+6))},
$S:778}
C.bVX.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.bVY.prototype={
$2(d,e){var w=this.a,v=B.n.aQ(w.ap3(d),w.ap3(e))
if(v!==0)return v
return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.fHO.prototype={
$1(d){return d!==this.a&&B.a.i(d).length!==0},
$S:3}
C.hkT.prototype={
$2(d,e){if(e!=null)J.bU(this.a.bY(0,d,new C.hkU()),e)},
$S:z+66}
C.hkU.prototype={
$0(){return A.a([],x.J)},
$S:z+76}
C.hkV.prototype={
$1(d){return d!==this.a},
$S:3}
C.hkW.prototype={
$1(d){var w=d.a,v=this.a
return w!==v.a&&w!==this.b.a&&d.c===v.c},
$S:z+1}
C.hkX.prototype={
$1(d){return d!==this.a&&!B.d.aR(this.b,new C.hkS(this.c,d))},
$S:3}
C.hkS.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.hkY.prototype={
$1(d){return d!==this.a},
$S:3}
C.hkZ.prototype={
$1(d){return d!==this.a},
$S:3}
C.hl_.prototype={
$1(d){return d!==this.a&&!B.d.aR(this.b,new C.hkR(this.c,d))},
$S:3}
C.hkR.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.fVI.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return J.ab(w)>this.a.a},
$S:3}
C.hb4.prototype={
$1(d){return d.Q},
$S:z+15}
C.hb5.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.fRy.prototype={
$1(d){return this.a>=d.c},
$S:z+17}
C.fYZ.prototype={
$1(d){return d.c>this.a},
$S:z+17}
C.bQI.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.hlj.prototype={
$2(d,e){return B.n.aQ(C.hPe(d),C.hPe(e))},
$S:232}
C.hlk.prototype={
$1(d){return d!==this.a},
$S:3}
C.hbH.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.bOQ.prototype={
$0(){var w=this.a
w.ch=!0
w.bcy()},
$S:0}
C.bOL.prototype={
$0(){},
$S:0}
C.bOR.prototype={
$1(d){return d.f<=0},
$S:z+26}
C.bOJ.prototype={
$0(){},
$S:0}
C.bOK.prototype={
$0(){},
$S:0}
C.bOP.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([A.bS(0,A.b5(u,u,u,new C.bgd(t,u),B.aA),0,0,0)],x.p)
if(t.dy.length!==0&&t.dx<t.fr){w=B.v.j(0.7)
v=A.o(14)
s.push(A.ao(u,A.q(u,A.c(t.dy,u,u,u,u,u,u,D.fW4,B.K,u,u),B.f,u,u,new A.p(w,u,u,v,u,u,B.m),u,u,u,u,B.bS,u,u,u),u,u,14,14,6,u))}return A.aA(B.c_,new A.am(B.a0,u,B.ac,B.t,s,u),B.y,!1,u,u,u,u,u,u,u,new C.bOM(t,e),u,u,u,u,u,u,u,new C.bON(t,e),u,u,u,u,u,u,u,u,u,new C.bOO(t,e),u,u,u,u,!1,B.a4)},
$S:36}
C.bOM.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:19}
C.bOO.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:24}
C.bON.prototype={
$1(d){return this.a.db=B.h.D(d.b.a/this.b.b,0.08,0.92)},
$S:19}
C.bOI.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hU()},
$S:0}
C.cvd.prototype={
$0(){var w=this,v=w.a
v.ax=w.b
v.at=w.c.a+" is not a child of "+w.d+". Try someone else."},
$S:0}
C.cve.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cvc(w))},
$S:0}
C.cvc.prototype={
$0(){return this.a.ax=-1},
$S:0}
C.cvf.prototype={
$0(){var w=this,v=w.a
v.gjc()[w.b]=w.c
v.at=w.d.a+" is a child of "+w.e+". The branch grows!"},
$S:0}
C.cvg.prototype={
$2(d,e){return d+e.c.length},
$S:z+29}
C.cvh.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.cvi.prototype={
$0(){},
$S:0}
C.cvj.prototype={
$0(){var w=this.a
w.z=w.Z_(++w.e)
w.Q=A.c4(w.gkY()[w.e].c.length,-1,!1,x.S)
w.y=0
w.at=""},
$S:0}
C.cv9.prototype={
$0(){return A.a6(this.a,!1).hU()},
$S:0}
C.cva.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=a3.b,h=a3.d,g=this.a,f=g.gjc().length,e=i/2,d=new C.cvb(i,f,h),a0=g.as,a1=A.a3(a0).k("bb<2>")
a0=A.B(new A.bb(a0,a1),a1.k("L.E"))
a0=A.bS(0,A.ca(new A.hy(a0),new C.cv4(g,new A.m(e,56),f,d),j),0,0,0)
a1=this.b
w=g.gjc().length!==0&&!B.d.q(g.gjc(),-1)
v=x.p
e=A.a([a0,A.ao(j,new C.RF(a1.b,a1.a,76,w,j),j,j,e-50,j,4,j)],v)
for(a0=x.W,a1=x.dN,u=0;u<f;++u)e.push(new A.cS(d.$1(u).a-44,d.$1(u).b-48,j,j,j,j,new T.NE(new C.cv5(g,u),new C.cv6(g,u),new C.cv7(g,u),j,j,new A.b9("slot-"+u,a0),a1),j))
a1=g.at
if(a1.length!==0)e.push(A.ao(j,A.c(a1,j,j,j,j,j,j,A.l(j,j,B.a.q(a1,"not a child")?B.fs:B.bf,j,j,j,j,j,j,j,j,13,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),B.K,j,j),j,j,0,0,h*0.76-6,j))
if(g.gjc().length!==0&&!B.d.q(g.gjc(),-1)){a0=g.e+1>=g.gkY().length?"See my result":"Next family"
g=A.at(C.uQ(a0,g.gqL(g),B.d0,B.jI,D.fP),j,j,j)}else{a1=A.a([],v)
w=x.gc
v=x.gW
t=x.X
u=0
for(;;){s=g.z
if(!(u<(s===$?g.z=g.Z_(0):s).length))break
if(!B.d.q(g.gjc(),u)){r=""+u
q=g.e
p=g.ax===u?1:0
s=g.z
if(s===$){s=g.z=g.Z_(0)
o=s}else o=s
n=s[u]
n=A.e1(B.z,new C.RF(n.b,o[u].a,62,!0,j),1.15,j,j)
s=g.z
if(s===$){s=g.z=g.Z_(0)
o=s}else o=s
m=s[u]
l=o[u]
k=l.a
a1.push(new A.rz(new A.bq(0,p,t),new C.cv8(),new T.F_(u,j,new C.RF(l.b,k,62,!1,j),new A.kO(0.25,new C.RF(m.b,k,62,!1,j),j),new A.kg(n,B.ai,!1,0,B.L,j,j,j,j,!0,B.f,B.a3,j,j),B.J,T.hTp(),!0,!0,j,j,j,j,j,j,!1,B.j8,j,new A.b9("chip-"+r,a0),w),B.b0,B.j7,j,new A.b9("t"+r+"-"+q,a0),v))}++u}g=A.bV(B.fM,a1,B.bp,j,6,8)}e.push(A.ao(0,g,j,j,0,0,j,j))
return new A.am(B.a0,j,B.ac,B.t,e,j)},
$S:65}
C.cvb.prototype={
$1(d){return new A.m(this.a*(d+0.5)/this.b,this.c*0.62)},
$S:764}
C.cv4.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.a([],x.g)
for(w=q.c,v=q.d,u=0;u<w;++u)o.push(v.$1(u))
v=A.a([],x.n)
for(t=q.a,s=t.as,u=0;u<w;++u){r=s.h(0,u)
if(r==null)r=p
else{r=r.x
r===$&&A.d()}v.push(r==null?0:r)}w=t.gjc().length!==0&&!B.d.q(t.gjc(),-1)
return A.b5(p,p,p,new C.bfH(q.b,o,v,w,p),B.aA)},
$S:52}
C.cv6.prototype={
$1(d){return this.a.gjc()[this.b]===-1},
$S:z+30}
C.cv7.prototype={
$1(d){return this.a.cXQ(this.b,d.a)},
$S:z+31}
C.cv5.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=this.b,s=u.gjc()[t]!==-1,r=A.o(18),q=e.length!==0?B.d0.j(0.3):B.L
if(s)w=v
else w=A.K(e.length!==0?B.d0:B.jY,B.r,2)
u=s?A.l6(new C.cv3(),A.at(new C.RF(u.gaIk()[u.gjc()[t]].b,u.gaIk()[u.gjc()[t]].a,62,!1,v),v,v,v),B.n4,B.j7,v,v,new A.bq(0.3,1,x.X),x.i):D.bgO
return A.cY(v,u,v,v,B.b0,new A.p(q,v,w,r,v,v,B.m),B.a3,v,100,v,v,v,v,v,88)},
$S:2042}
C.cv3.prototype={
$3(d,e,f){return A.e1(B.z,f,e,null,null)},
$S:112}
C.cv8.prototype={
$3(d,e,f){return A.dR(f,new A.m(Math.sin(e*24)*8*(1-e),0))},
$S:112}
C.cVB.prototype={
$1(d){return d>=1},
$S:122}
C.cKb.prototype={
$1(d){var w=this.a
if(w.c==null||w.as)return
if(w.f<w.gkY()[w.e].d.length)w.l(new C.cKa(w))},
$S:10}
C.cKa.prototype={
$0(){return this.a.f++},
$S:0}
C.cKj.prototype={
$0(){var w,v=this.a
v.as=!0
w=this.b
v.ay=w
v.r+=w;++v.w},
$S:0}
C.cKk.prototype={
$0(){var w=this.a,v=this.b
w.z.K(0,v)
w.Q=v},
$S:0}
C.cKl.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cKi(w))},
$S:0}
C.cKi.prototype={
$0(){return this.a.Q=-1},
$S:0}
C.cKm.prototype={
$0(){return this.a.f++},
$S:0}
C.cKn.prototype={
$0(){var w=this.a
w.at=!0
w.x=this.b},
$S:0}
C.cKo.prototype={
$0(){},
$S:0}
C.cKp.prototype={
$0(){var w=this.a;++w.e
w.f=1
w.z.a7(0)
w.as=!1
w.ay=0},
$S:0}
C.cKd.prototype={
$0(){return A.a6(this.a,!1).hU()},
$S:0}
C.cKe.prototype={
$3(d,e,f){var w=null
return A.l6(new C.cKc(this.a,e),w,B.b0,B.hB,w,w,new A.bq(w,this.b,x.X),x.i)},
$S:2043}
C.cKc.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=B.d0.j(u.as?0.6:0.15)
t=A.a([new A.ac(0,B.G,t,B.J,u.as?40:18)],x.V)
w=this.b
return A.q(v,A.ie(new A.C5(new A.ve(B.v.j(e),B.Nf,v,B.a_9),H.c0t(A.b5(v,v,v,new C.aDR(u.gkY()[u.e].c,u.as,v),B.aA),new A.F4(w,w,B.Y0)),v),B.ap),B.f,v,v,new A.p(v,v,v,v,t,v,B.a6),v,190,v,v,v,v,v,190)},
$S:2044}
C.cKf.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,14*(1-e))),e)},
$S:91}
C.cKg.prototype={
$3(d,e,f){return A.dR(f,new A.m(Math.sin(e*22)*8*(1-e),0))},
$S:112}
C.cKh.prototype={
$0(){return this.a.bu2(this.b)},
$S:0}
C.fjr.prototype={
$1(d){var w=d.a/1e6,v=this.a,u=Math.min(0.05,w-v.apB$)
v.apB$=w
v.qz$.sp(0,w)
v.atu(u)},
$S:7}
C.ftQ.prototype={
$1(d){var w=this.a,v=w.c.length,u=Math.min(v,w.d+2)
w.d=u
if(u>=v)d.a2(0)
w.a.$0()},
$S:10}
C.bWI.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bWH())},
$S:0}
C.bWH.prototype={
$0(){},
$S:0}
C.bWF.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.bWD.prototype={
$0(){},
$S:0}
C.bWE.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
if(p.c==null){w=1
break}s=p.x
r=p.gO8()
w=s+1>=r.length?3:5
break
case 3:q=C.bKn(p.gasl(0),0,r.length)
p.l(new C.bWA(p,q))
o=p
w=6
return A.b(C.Cf(p.a.d,q),$async$$0)
case 6:o.z=e
s=p.a
o=p
w=7
return A.b(C.Cg(s.d,s.c.a,"school",p.gasl(0)*10),$async$$0)
case 7:o.at=e
if(p.c!=null)p.l(new C.bWB())
w=4
break
case 5:p.l(new C.bWC(p))
p.gqS().Xy(r[p.x].a)
case 4:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.bWA.prototype={
$0(){var w=this.a
w.as=!0
w.y=this.b},
$S:0}
C.bWB.prototype={
$0(){},
$S:0}
C.bWC.prototype={
$0(){return this.a.x++},
$S:0}
C.bWG.prototype={
$0(){return this.a.Mv(this.b)},
$S:0}
C.bWz.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hU()},
$S:0}
C.fjs.prototype={
$0(){var w,v=this,u=v.a,t=46+Math.sin(u*3.1)*8,s=-90+Math.sin(u*4.3)*10,r=new A.m(t,s),q=v.b,p=v.d,o=p?C.hTD(u,1):0,n=v.e,m=n?0.9:0.3
if(n)n=Math.sin(u*9)*2
else n=p?Math.sin(u*4):0
w=p?r:D.Fp
C.TC(q,D.eGU,0,0.2,-0.6,-0.2,null,w,D.eFD,v.c,o,n,1.2,m,0,u,-0.3)
if(p){u=v.f.a6(0,new A.m(Math.sin(u*3)*14,Math.sin(u*2)*6))
$.U()
p=A.M()
p.r=D.Ht.gp(0)
p.c=3
p.d=B.bI
q.ag(new A.m(372+1.2*t,470+1.2*s),u,p)}},
$S:0}
C.fjt.prototype={
$0(){var w=this.b,v=this.c,u=v?0.3:0
v=v?Math.max(0,Math.sin(w*1.7))*2:0
return C.TC(this.a,D.eG_,0,u,0.7,-0.5,null,null,D.KR,5,0,v,1.05,0.3,0,w,0.3)},
$S:0}
C.fju.prototype={
$0(){var w=this.b,v=this.c?Math.max(0,Math.sin(w*1.9+1))*2.4:0
return C.TC(this.a,D.eHH,0,0,0.8,-0.5,null,null,D.KR,2,0,v,1.2,0.3,0,w,0.35)},
$S:0}
C.fjv.prototype={
$0(){var w=this,v=w.a.b.Q&&!w.d?0.5:0.1
return C.TC(w.b,D.eGO,0,v,-0.8,-0.5,null,null,D.KR,4,0,0,1.2,0.25,0,w.c,-0.35)},
$S:0}
C.fjw.prototype={
$0(){var w,v,u,t,s,r=this,q=r.a,p=q.b,o=p.Q&&!r.b&&p.w.length<=p.x
p=r.c
w=r.d
v=r.e
u=v?0.9:0.3
t=o?0.5:0
s=v?Math.sin(w*9)*2.4:0
if(o)v=new A.m(34,-122+Math.sin(w*5)*5)
else v=v?D.eGS:D.Fp
C.TC(p,D.eGi,0,t,0,-0.6,null,v,D.KR,3,0,s,1.3,u,0,w,0)
q=q.ch1(new A.m(222,455),9)
$.U()
w=A.M()
w.r=B.d0.gp(0)
p.ae(q,w)},
$S:0}
C.fjx.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:777}
C.bWl.prototype={
$2(d,e){return d+e},
$S:64}
C.bWw.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bWx.prototype={
$0(){return this.a.y=-1},
$S:0}
C.bWy.prototype={
$0(){var w,v,u=this,t=u.a,s=u.c
t.gjc()[u.b]=s
t.gjc()[u.d]=t.y
w=t.as
v=t.qz$
w.n(0,s,v.a+0.5)
w.n(0,t.y,v.a+0.5)
t.y=-1},
$S:0}
C.bWs.prototype={
$1(d){return d},
$S:102}
C.bWr.prototype={
$0(){var w,v,u=this.a
u.at=!0
w=this.b
u.ax=w
u.y=-1
v=u.qz$
if(w){++u.r
u.CW=v.a+3}else u.cx=v.a+1.6},
$S:0}
C.bWt.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.bWu.prototype={
$0(){},
$S:0}
C.bWv.prototype={
$0(){var w,v,u,t,s=this.a
s.z=s.GK(++s.f)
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
C.bWn.prototype={
$0(){return A.a6(this.a,!1).hU()},
$S:0}
C.bWo.prototype={
$2(d,e){var w=this.a
w=w.gkY()[w.f].e
return B.n.aQ(w[d],w[e])},
$S:64}
C.bWp.prototype={
$2(d,e){var w=null,v=C.htm(new A.av(A.aR(1/0,e.a,e.b),A.aR(1/0,e.c,e.d))),u=this.a
return A.aA(B.c_,new A.dW(A.b5(w,w,w,new C.bmY(u,u.qz$),B.aA),w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bWm(u,v),w,w,w,w,!1,B.a4)},
$S:36}
C.bWm.prototype={
$1(d){var w,v,u,t=d.b,s=this.b,r=s.c,q=(t.b-s.b)/r
if(q>380&&q<760){w=this.a
v=w.gjc().length
u=B.n.D(B.h.bb((t.a-s.a)/r/450*v),0,v-1)
w.d7U(w.gjc()[u])}},
$S:24}
C.bWq.prototype={
$1(d){var w=this.a
return w.gkY()[w.f].d[d]},
$S:78}
C.dyU.prototype={
$2(d,e){return 0},
$S:64}
C.bW7.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bW6())},
$S:0}
C.bW6.prototype={
$0(){},
$S:0}
C.bW5.prototype={
$0(){},
$S:0}
C.bW_.prototype={
$0(){},
$S:0}
C.bW0.prototype={
$0(){},
$S:0}
C.bW4.prototype={
$0(){var w=this.a
w.ax=this.c
w.r=D.C5},
$S:0}
C.bW3.prototype={
$1(d){var w=null,v=this.a.gqS(),u=A.c(d,w,w,w,w,w,w,D.aZp,w,w,w),t=v.gbql(0)
return A.aA(B.c_,A.w(A.a([u,B.bs,A.c(t+(v.d<v.c.length?"\u258d":""),w,w,w,w,w,w,D.aZD,w,w,w)],x.p),B.B,w,B.e,B.i,0,B.p),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v.gbwp(v),w,w,w,w,w,w,!1,B.a4)},
$S:126}
C.bW1.prototype={
$0(){return this.a.Mv(this.b)},
$S:0}
C.bW2.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hU()},
$S:0}
C.bVZ.prototype={
$0(){return A.a6(this.a,!1).hU()},
$S:0}
C.e9E.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e9F.prototype={
$1(d){return this.a},
$S:43}
C.e9G.prototype={
$0(){var w=this.a
return w.d=w.gUq().biD(this.b)},
$S:0}
C.e9C.prototype={
$1(d){return new C.V1(this.a,null)},
$S:z+32}
C.e9D.prototype={
$1(d){return d.a===this.a.a},
$S:z+33}
C.e9B.prototype={
$1(d){var w=null,v=this.a.b
v=A.c('"'+(v.length===0?"Untitled":v)+'" will be removed for everyone in the family.',w,w,w,w,w,w,B.hJ,w,w,w)
return A.en(A.a([A.bG(!1,E.b02,w,w,!0,w,w,w,new C.e9z(d),w,w),A.bG(!1,D.hgV,w,w,!0,w,w,w,new C.e9A(d),w,w)],x.p),w,w,D.fP,v,w,w,w,w,D.h37,w)},
$S:17}
C.e9z.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.e9A.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.e9y.prototype={
$0(){var w=null,v=this.a.c.M(x.q).f,u=this.b
return v.T(A.b3(w,w,w,w,w,B.t,w,A.c(u==null?"Not ready yet.":u,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
$S:0}
C.e9H.prototype={
$1(d){var w=this.a.f,v=w.h(0,d)
return(v==null?0:v)>0?"Best "+A.v(w.h(0,d)):"NEW"},
$S:13}
C.e9I.prototype={
$0(){var w=this.a,v=this.b,u=C.bI3(v,10,w.r,!1)
return w.v5(C.hCL(w.a.d,"kahoot",u,w.gba1(),v.b,"Family Kahoot",v.a))},
$S:0}
C.e9J.prototype={
$0(){var w=this.a
return w.v5(new C.anU(this.b,w.a.d,w.r,null))},
$S:0}
C.e9K.prototype={
$0(){var w=this.a
return w.v5(new C.am1(this.b,w.a.d,w.r,null))},
$S:0}
C.e9N.prototype={
$0(){var w=this.a
return w.v5(new C.ax0(this.b,w.a.d,w.r,null))},
$S:0}
C.e9O.prototype={
$0(){var w=this.a
return w.v5(new C.aAZ(this.b,w.a.d,w.r,null))},
$S:0}
C.e9P.prototype={
$0(){var w=this.a
return w.v5(new C.anX(this.b,w.a.d,w.r,null))},
$S:0}
C.e9Q.prototype={
$0(){var w=this.a
return w.v5(new C.ao0(this.b,w.a.d,w.r,null))},
$S:0}
C.e9R.prototype={
$0(){var w=this.a
return w.v5(new C.ao2(this.b,w.a.d,w.r,null))},
$S:0}
C.e9S.prototype={
$0(){var w,v=this.a,u=this.b,t=B.a.i(u.b)
if(t.length===0)t="Family game"
w=u.d8n()
return v.v5(C.hCL(v.a.d,"creator_"+u.a,w,v.gba1(),"A game by the family",t,this.c.a))},
$S:0}
C.e9T.prototype={
$0(){return this.a.Qd(this.b)},
$S:0}
C.e9U.prototype={
$0(){return this.a.Zr(0,this.b)},
$S:0}
C.e9L.prototype={
$0(){return this.a.Qd(null)},
$S:0}
C.e9M.prototype={
$0(){return this.a.M(x.q).f.T(D.fH3)},
$S:0}
C.bWj.prototype={
$0(){var w=this.a
w.d=D.b4y
w.z=3},
$S:0}
C.bWk.prototype={
$1(d){var w=this.a
if(w.z<=1){d.a2(0)
w.aSS()}else w.l(new C.bWi(w))},
$S:10}
C.bWi.prototype={
$0(){return this.a.z--},
$S:0}
C.bW9.prototype={
$0(){var w=this.a
w.d=D.afm
w.y=-1
w.as=w.a.w[w.e].r},
$S:0}
C.bWa.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bW8(w))
if(w.as<=0){d.a2(0)
w.b9Y(-1)}},
$S:10}
C.bW8.prototype={
$0(){var w=this.a
return w.as=Math.max(0,w.as-0.1)},
$S:0}
C.bWf.prototype={
$0(){var w=this.b
w.y=this.c
w.Q=this.a.a
w.d=D.YI},
$S:0}
C.bWg.prototype={
$0(){return this.a.e++},
$S:0}
C.bWc.prototype={
$0(){var w=this.a
w.d=D.b4z
w.ay=this.b},
$S:0}
C.bWd.prototype={
$0(){var w=this.a
w.ch=this.b
w.CW=this.c},
$S:0}
C.bWh.prototype={
$2(d,e){return B.n.aQ(e.b,d.b)},
$S:2045}
C.bWe.prototype={
$0(){return this.a.Mv(this.b)},
$S:0}
C.bWb.prototype={
$0(){var w=this.a.c
w.toString
return A.a6(w,!1).hU()},
$S:0}
C.bVK.prototype={
$0(){var w,v,u,t=this.a,s=t.a,r=$.ay()
s=A.a([new A.au(new A.bd(s,B.bc,B.aP),r)],x.cF)
for(t=t.b,w=t.length,v=0;v<t.length;t.length===w||(0,A.I)(t),++v){u=t[v]
s.push(new A.au(new A.bd(u,B.bc,B.aP),r))}return s},
$S:2046}
C.bVL.prototype={
$0(){return this.a.gE9().c.push(C.hn_(null,0,20,""))},
$S:0}
C.bVV.prototype={
$1(d){var w=null
return A.bB(w,new A.b6(4,A.o(12),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,B.dA,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.FW,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
$S:287}
C.bVU.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.gE9().c,m=this.b,l=n[m],k=o.ckl(l),j=B.c.j(0.06),i=A.o(18),h=A.K(B.aS,B.r,1),g=x.p,f=A.a([A.c("Question "+(m+1),p,p,p,p,p,p,D.Mb,p,p,p),B.aX],g)
if(n.length>1)f.push(A.aI(p,p,p,p,B.auu,p,p,p,new C.bVP(o,m),p,p,p,p,p,p))
n=J.a0(k)
m=this.c
f=A.a([A.A(f,B.l,p,B.e,B.i,0,p,p),A.aP(p,B.M,!1,p,!0,B.t,p,A.aQ(),n.h(k,0),p,p,p,p,p,2,m.$1("The question"),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bVQ(l),p,p,p,!1,p,p,!1,p,!0,p,B.ad,p,p,p,p,p,p,p,p,p,p,p,B.dr,!0,B.a8,p,B.an,p,p,p,p),B.N],g)
for(w=x.fo,v=0;v<4;v=s){u=D.aGG[v]
t=D.aGm[v]
s=v+1
f.push(new A.C(B.ey,new A.c_(B.aJ,B.e,B.i,B.l,p,B.p,p,0,A.a([A.c(u,p,p,p,p,p,p,new A.H(!0,t,p,p,p,p,22,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa,new A.bu(1,B.b9,A.aP(p,B.M,!1,p,!0,B.t,p,A.aQ(),n.h(k,s),p,p,p,p,p,2,m.$1("Answer "+s),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bVR(l,v),p,p,p,!1,p,p,!1,p,!0,p,B.ad,p,p,p,p,p,p,p,p,p,p,p,B.dr,!0,B.a8,p,B.an,p,p,p,p),p),new Ax.Qg(v,l.c,new C.bVS(o,l),p,!1,D.m_,p,p,p,p,p,!1,!1,p,I.b5j,p,p,p,p,p,w)],g),p),p))}f.push(D.h8U)
f.push(B.aj)
n=A.a([D.h2a,B.aa],g)
for(r=0;r<3;++r){q=D.ckK[r]
n.push(new A.C(B.eW,A.iB(p,p,p,p,A.c(""+q+"s",p,p,p,p,p,p,p,p,p,p),p,new C.bVT(o,l,q),l.d===q,p,p,p,p),p))}f.push(A.A(n,B.l,p,B.e,B.i,0,p,p))
return A.q(p,A.w(f,B.B,p,B.e,B.i,0,B.p),B.f,p,p,new A.p(j,p,h,i,p,p,B.m),p,p,p,B.kN,B.bg,p,p,p)},
$S:158}
C.bVP.prototype={
$0(){var w=this.a
return w.l(new C.bVO(w,this.b))},
$S:0}
C.bVO.prototype={
$0(){return B.d.cO(this.a.gE9().c,this.b)},
$S:0}
C.bVQ.prototype={
$1(d){return this.a.a=d},
$S:2}
C.bVR.prototype={
$1(d){this.a.b[this.b]=d
return d},
$S:2}
C.bVS.prototype={
$1(d){return this.a.l(new C.bVN(this.b,d))},
$S:160}
C.bVN.prototype={
$0(){var w=this.b
if(w==null)w=0
return this.a.c=w},
$S:0}
C.bVT.prototype={
$1(d){return this.a.l(new C.bVM(this.b,this.c))},
$S:8}
C.bVM.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ebj.prototype={
$0(){var w=this.a
w.xb()
w.a.by()
w.a.qM()},
$S:0}
C.ebi.prototype={
$0(){var w=this.a
w.xb()
w.a.by()
w.a.qM()},
$S:0}
C.ebl.prototype={
$0(){var w=this,v=w.b
if(J.cM(v)||J.ch(w.a.d))w.a.d=v
w.a.e=!1},
$S:0}
C.ebm.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ebn.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ebh.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.ebk.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.ebp.prototype={
$0(){this.a.Qz()
return null},
$S:0}
C.ebo.prototype={
$0(){return this.a.G3(this.b)},
$S:0}
C.eaK.prototype={
$1(d){var w=null,v=this.a,u=A.c(v?"Make private?":"Make public?",w,w,w,w,w,w,w,w,w,w),t=A.c(v?"Private trees are only visible to the owner and invited collaborators.":"Public trees appear in Family Trees for every NGMY user (view only for others).",w,w,w,w,w,w,w,w,w,w),s=A.bG(!1,B.dy,w,w,!0,w,w,w,new C.eaI(d),w,w),r=A.bp(B.bW,w,w,w,w,w,w,w,w,w,w,w)
return A.en(A.a([s,A.bI(A.c(v?"Make private":"Make public",w,w,w,w,w,w,w,w,w,w),w,new C.eaJ(d),r)],x.p),w,w,w,t,w,w,w,w,u,w)},
$S:17}
C.eaI.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.eaJ.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.eaL.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.cUp(this.b)},
$S:0}
C.eaF.prototype={
$1(d){var w=this,v=w.a
if(v.c!=null)v.aYA(w.b,w.c,w.d)},
$S:7}
C.ea6.prototype={
$1(d){return d.a===this.a.a.w.a},
$S:z+3}
C.ea7.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eao.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
r=A
q=J
w=2
return A.b(C.HV(t.a.c),$async$$0)
case 2:s=r.nV(q.dM(e,new C.eam(t)))
if(s!=null&&t.c!=null)t.l(new C.ean(t,s))
t.a.by()
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eam.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.ean.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eap.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.eaq.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eaE.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=this.b
v.d=u.cVc(C.hTN(w),w)},
$S:0}
C.eal.prototype={
$1(d){var w,v=this.a,u=v.d
u===$&&A.d()
w=v.a.c
return new C.Xm(u,w,C.aTG(u,w),new C.eak(v),null)},
$S:z+37}
C.eak.prototype={
$1(d){return this.brO(d)},
brO(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
if(s.c==null){w=1
break}s.l(new C.eaj(s,d))
w=3
return A.b(s.v1(),$async$$1)
case 3:case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:713}
C.eaj.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.biD(this.b)},
$S:0}
C.eaB.prototype={
$1(d){return d.as},
$S:z+1}
C.eaC.prototype={
$1(d){var w=this
return new A.ec(new C.eaA(w.a,w.b,w.c,w.d,w.e),null)},
$S:21}
C.eaA.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c.a,i=j?B.ep:B.c,h=A.o(26),g=A.K(B.bW.j(0.5),B.r,1.5),f=A.q(k,D.c_0,B.f,k,k,new A.p(B.bW.j(0.18),k,k,k,k,k,B.a6),k,42,k,k,k,k,k,42),e=A.c("Tree display settings",k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,18,k,k,B.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),d=l.b,a0=d.d
a0===$&&A.d()
w=x.p
a0=A.E(A.w(A.a([e,A.c(a0.b,k,1,B.a2,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,12.5,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],w),B.B,k,B.e,B.i,0,B.p),1)
f=A.A(A.a([f,B.bb,a0,A.aI(k,k,k,k,A.V(B.cE,j?B.bu:B.bl,k,k,k,k),k,k,k,new C.eau(a1),k,k,k,k,k,k)],w),B.l,k,B.e,B.i,0,k,k)
e=A.c("CHILDREN SHOWN UNDER EACH PARENT",k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,11,k,k,B.u,k,k,!0,k,1,k,k,k,k,k,k),k,k,k)
a0=A.a([],w)
for(v=l.d,u=v.length,t=l.a,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){r=v[s]
q=t.a===r?B.bW:B.bW.j(0.1)
p=new A.aO(20,20)
o=t.a===r
n=new A.ax(B.bW,o?2:1,B.r,-1)
m=r===0?"Show all":""+r
o=o?B.c:B.bW
a0.push(A.aA(k,A.cY(k,A.c(m,k,k,k,k,k,k,new A.H(!0,o,k,k,k,k,14,B.u,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k,k,B.b0,new A.p(q,k,new A.bE(n,n,n,n),new A.bc(p,p,p,p),k,k,B.m),B.hg,k,k,k,k,B.Dq,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.eav(t,a2,r),k,k,k,k,k,k,!1,B.a4))}a0=A.bV(B.bF,a0,B.bp,k,8,8)
v=t.a
v=v===0?"Every child shows in the tree.":"Only "+v+' children show under a parent. The rest wait in a "+ more" dropdown.'
f=A.a([D.cbt,new A.C(D.bJQ,f,k),new A.C(D.bJH,e,k),new A.C(B.rp,a0,k),new A.C(X.apC,A.c(v,k,k,k,k,k,k,A.l(k,k,j?B.bu:B.bl,k,k,k,k,k,k,k,k,12.5,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),k)],w)
e=l.e
if(e>0){a0=A.V(Am.asm,j?B.bu:B.bl,k,k,k,20)
v=e===1?"person":"people"
f.push(new A.C(D.bJJ,A.A(A.a([a0,B.ar,A.E(A.c(""+e+" hidden "+v,k,k,k,k,k,k,A.l(k,k,j?B.aT:B.ay,k,k,k,k,k,k,k,k,k,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1),A.azI(k,B.bW,k,k,!1,B.y,k,k,k,k,k,k,new C.eaw(d,a2),k,k,k,k,k,k,k,k,d.f)],w),B.l,k,B.e,B.i,0,k,k),k))}f.push(B.az)
j=A.o(20)
e=A.a([new A.ac(0,B.G,B.aB.j(0.35),B.hH,12)],x.V)
f.push(A.aA(k,A.q(k,A.A(A.a([D.h2w,B.bb,D.bO7,D.c_H],w),B.l,k,B.e,B.i,0,k,k),B.f,k,k,new A.p(k,k,k,j,e,D.cff,B.m),k,k,k,B.ih,B.bE,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.eax(t,a1),k,k,k,k,k,k,!1,B.a4))
f.push(new A.C(B.xi,A.A(A.a([A.E(A.dV(B.dy,new C.eay(a1),k),1),B.ar,A.E(A.bI(N.b0u,k,new C.eaz(t,a1),A.bp(B.bW,k,k,k,k,k,B.cq,k,k,k,k,k)),1)],w),B.l,k,B.e,B.i,0,k,k),k))
return A.bn(!0,A.q(k,A.cb(A.w(f,B.B,k,B.e,B.P,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.ap,k,k,new A.p(i,k,g,h,k,k,B.m),k,k,k,B.zy,k,k,k,k),!0,!1,B.ag,!0,!0)},
$S:87}
C.eau.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.eav.prototype={
$0(){return this.b.$1(new C.eat(this.a,this.c))},
$S:0}
C.eat.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eaw.prototype={
$1(d){var w=this.a
w.l(new C.ear(w,d))
this.b.$1(new C.eas())},
$S:8}
C.ear.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.eas.prototype={
$0(){},
$S:0}
C.eax.prototype={
$0(){var w=this.a.a
A.a6(this.b,!1).N(new A.aK6(!0,w))
return null},
$S:0}
C.eay.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.eaz.prototype={
$0(){var w=this.a.a
A.a6(this.b,!1).N(new A.aK6(!1,w))
return null},
$S:0}
C.eaD.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cV0(this.b.b)
w.r.a7(0)},
$S:0}
C.e9V.prototype={
$1(d){var w,v,u,t=this.a,s=t.d
s===$&&A.d()
s=C.akN(s)
w=t.d
t=t.a
v=t.c
u=t.d
return C.hM8(t.e,this.b,null,t.f,t.r,null,s,"Add Member",w,u,v)},
$S:z+18}
C.e9W.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.B(u.f,x.P)
w.push(this.b)
v.d=u.aIQ(w)},
$S:0}
C.eaN.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return new C.afZ(this.b,w,this.c,null)},
$S:z+39}
C.eaH.prototype={
$1(d){var w=null,v=this.a.a,u=v?B.ep:B.c,t=A.o(20),s=A.V(B.kT,B.aZ,w,w,w,36),r=A.c("Almost there",w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.K,w,w),q=this.b,p=q?"To remove a shared family tree from this phone, first create your own family tree in NGMY.":"To remove a shared family tree, you also need an active Family Tree photo pass.",o=x.p
p=A.a([A.c(p,w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,14,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o)
if(this.c&&!q)B.d.u(p,A.a([B.ae,A.c("Photo access lets you upload member photos on trees you create. You can get it from any member profile when adding a photo.",w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,12,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o))
v=A.w(p,B.l,w,B.e,B.P,0,B.p)
return A.en(A.a([A.bI(D.hkN,w,new C.eaG(d),A.bp(B.aZ,w,w,w,w,w,w,w,w,w,w,w))],o),B.ba,w,u,v,w,s,w,new A.ba(t,B.a1),r,w)},
$S:17}
C.eaG.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.e9X.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.e9Y.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.e9Z.prototype={
$1(d){return d.a},
$S:z+8}
C.ea_.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=l.d
k===$&&A.d()
w=A.a([],x.u)
for(v=m.b,u=v.length,t=m.c.a,s=m.d,r=0;r<v.length;v.length===u||(0,A.I)(v),++r){q=v[r]
p=q.a
if(p!==t){o=q.d
if(o===t)o=s
n=q.e
if(n===t)n=null
w.push(new C.ig(p,q.b,q.c,o,n,q.f,q.r,q.w,q.x,q.y,q.z,q.Q,q.as,q.at))}}l.d=k.aIQ(w)},
$S:0}
C.ea3.prototype={
$1(d){var w,v,u,t,s=this.a,r=this.b,q=s.d
q===$&&A.d()
q=C.akN(q)
w=A.T(q).k("X<1>")
q=A.B(new A.X(q,new C.ea1(r),w),w.k("L.E"))
w=s.d
v=s.a
u=v.c
t=v.d
return C.hM8(v.e,null,r,v.f,v.r,new C.ea2(s,r),q,"Member Profile",w,t,u)},
$S:z+18}
C.ea2.prototype={
$0(){return this.a.adg(this.b)},
$S:0}
C.ea1.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
C.ea4.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.f
v=A.T(w).k("O<1,ig>")
w=A.B(new A.O(w,new C.ea0(this.b),v),v.k("aj.E"))
u.d=t.aIQ(w)},
$S:0}
C.ea0.prototype={
$1(d){var w=this.a
return d.a===w.a?w:d},
$S:z+41}
C.eaM.prototype={
$0(){var w=this.a
return w.d=w.e.pop()},
$S:0}
C.eag.prototype={
$1(d){return d.length!==0},
$S:3}
C.eah.prototype={
$1(d){var w=this
return new A.ec(new C.eaf(w.a,w.b,w.c,w.d),null)},
$S:21}
C.eaf.prototype={
$2(d,e){var w=this,v=null,u=w.b,t=u.a,s=t?B.ep:B.c,r=A.c("Collaborators",v,v,v,v,v,v,A.l(v,v,t?B.aT:B.ay,v,v,v,v,v,v,v,v,v,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q=x.p,p=A.a([A.c("Invited users can edit this tree and add members. QR/file recipients stay view-only.",v,v,v,v,v,v,A.l(v,v,t?B.bu:B.bl,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),B.ae],q),o=w.c
if(o.length===0)p.push(A.c("No collaborators yet.",v,v,v,v,v,v,A.l(v,v,t?B.bu:B.bl,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
else B.d.u(p,new A.O(o,new C.eab(u,e,o),A.T(o).k("O<1,x>")))
p.push(B.N)
u=w.d
p.push(A.aP(v,B.M,!1,v,!0,B.t,v,A.aQ(),u,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.o(12),B.dz),v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"friend@email.com",v,v,v,v,v,v,v,v,"Invite by email",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),B.y,!0,v,!0,v,!1,v,B.am,v,v,v,v,v,B.mV,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,B.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,B.a8,v,B.an,v,v,v,v))
p=A.w(p,B.al,v,B.e,B.P,0,B.p)
t=w.a
return A.en(A.a([A.bG(!1,B.dy,v,v,!0,v,v,v,new C.eac(d),v,v),A.bI(B.Mn,v,new C.ead(t,u,o,e),A.bp(B.bW,v,v,v,v,v,v,v,v,v,v,v)),A.bI(D.h7b,v,new C.eae(t,u,o,d),A.bp(B.aZ,v,v,v,v,v,v,v,v,v,v,v))],q),v,v,s,new A.a4(360,v,p,v),v,v,v,v,r,v)},
$S:215}
C.eab.prototype={
$1(d){var w=null
return A.dQ(!1,B.ag,w,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,!1,w,w,w,w,w,w,w,A.c(d,w,w,w,w,w,w,A.l(w,w,this.a.a?B.aT:B.ay,w,w,w,w,w,w,w,w,w,w,w,B.O,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,A.aI(w,w,w,w,D.c8f,w,w,w,new C.eaa(this.b,this.c,d),w,w,w,w,w,w),w)},
$S:2047}
C.eaa.prototype={
$0(){return this.a.$1(new C.ea8(this.b,this.c))},
$S:0}
C.ea8.prototype={
$0(){return B.d.U(this.a,this.b)},
$S:0}
C.eac.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.ead.prototype={
$0(){var w=this,v=w.b,u=B.a.i(v.a.a.toLowerCase())
if(u.length!==0&&!B.d.q(w.c,u)&&u!==B.a.i(w.a.a.c.toLowerCase())){w.d.$1(new C.ea9(w.c,u))
v.bM(0,B.ck)}},
$S:0}
C.ea9.prototype={
$0(){return this.a.push(this.b)},
$S:0}
C.eae.prototype={
$0(){var w=this,v=B.a.i(w.b.a.a.toLowerCase())
if(v.length!==0&&!B.d.q(w.c,v)&&v!==B.a.i(w.a.a.c.toLowerCase()))w.c.push(v)
A.a6(w.d,!1).N(!0)},
$S:0}
C.eai.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cVH(this.b,D.vt,C.HT(v,w.a.c))},
$S:0}
C.eaU.prototype={
$1(d){return d.as},
$S:z+1}
C.eaV.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.j9(this.b,w)},
$S:0}
C.eaW.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
v=C.iMj(v)
return w.Yd(v==null?null:v.a)},
$S:0}
C.eaX.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.d
k===$&&A.d()
w=l.r
v=C.img(k,w,l.f)
u=v.d+32
t=v.e+32
k=v.a
if(k.gco(k)){k=A.aR(1/0,e.a,e.b)
s=A.aR(1/0,e.c,e.d)
l.cCl(new A.av(u,t),v.gbpm(),new A.av(k,s))}k=A.o(22)
s=this.b.a
r=s?D.d9P:D.d7F
q=A.K(s?B.dA:D.boK,B.r,1)
p=A.o(22)
o=A.bS(0,A.b5(m,m,m,new C.bj0(s,m),B.aA),0,0,0)
n=Math.max(e.b,e.d)
return A.q(m,A.bv(p,new A.am(B.a0,m,B.ac,B.t,A.a([o,A.bS(0,A.u8(new A.R(n,n,n,n),new A.a4(u,t,new C.bjY(l.d,v,l.f,w,new C.eaQ(l),l.gclx(),m),m),!1,3,0.2,!0,!0,l.w),0,0,0),A.ao(10,new C.bC4(s,new C.eaR(l,e),new C.eaS(l,e),new C.eaT(l,e,u,t,v),m),m,m,m,10,m,m)],x.p),m),B.ap),B.f,m,m,new A.p(m,m,q,k,m,new A.a7(B.aY,B.b2,B.w,r,m,m),B.m),m,m,m,S.aoA,m,m,m,m)},
$S:179}
C.eaQ.prototype={
$1(d){var w=this.a
w.l(new C.eaO(w,d))},
$S:2}
C.eaO.prototype={
$0(){var w=this.a.r,v=this.b
if(w.q(0,v))w.U(0,v)
else w.K(0,v)},
$S:0}
C.eaR.prototype={
$0(){var w=this.b
return this.a.bgJ(1.25,new A.av(A.aR(1/0,w.a,w.b),A.aR(1/0,w.c,w.d)))},
$S:0}
C.eaS.prototype={
$0(){var w=this.b
return this.a.bgJ(0.8,new A.av(A.aR(1/0,w.a,w.b),A.aR(1/0,w.c,w.d)))},
$S:0}
C.eaT.prototype={
$0(){var w=this,v=w.b
return w.a.aYA(new A.av(A.aR(1/0,v.a,v.b),A.aR(1/0,v.c,v.d)),new A.av(w.c,w.d),w.e.gbpm())},
$S:0}
C.eaY.prototype={
$0(){var w=this.a
return w.l(new C.eaP(w))},
$S:0}
C.eaP.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.ea5.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.d
s===$&&A.d()
w=2
return A.b(A.fT(new A.fG(s.c)),$async$$0)
case 2:t.zi("Tree code copied.")
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dnu.prototype={
$1(d){var w=null,v=d.b,u=v.a,t=v.b
v=this.a
return A.ao(w,new C.bnQ(u,C.hYJ(v.c,u),new C.dnt(v,u),w),w,w,t.a-42,w,t.b,w)},
$S:z+42}
C.dnt.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
C.dnv.prototype={
$1(d){var w=null,v=d.b,u=this.a
return A.ao(w,new C.bre(d.d,d.c,u.f.q(0,d.a),new C.dns(u,d),u.w,w),w,w,v.a-42,w,v.b,w)},
$S:z+43}
C.dns.prototype={
$0(){return this.a.r.$1(this.b.a)},
$S:0}
C.fVa.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.T(v)
return A.nV(new A.cQ(new A.X(v,new C.fVb(d),w.k("X<1>")),new C.fVc(),w.k("cQ<1,n>")))},
$S:z+19}
C.fVb.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fVc.prototype={
$1(d){return d.a},
$S:z+8}
C.fV8.prototype={
$1(d){return d.d===this.a.a&&d.a!==this.b},
$S:z+1}
C.fV9.prototype={
$1(d){return d.b},
$S:z+8}
C.fVf.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.T(v)
return A.nV(new A.cQ(new A.X(v,new C.fVg(d),w.k("X<1>")),new C.fVh(),w.k("cQ<1,n>")))},
$S:z+19}
C.fVg.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fVh.prototype={
$1(d){return d.a},
$S:z+8}
C.fVd.prototype={
$1(d){var w,v=A.eC([d.a],x.N),u=this.a,t=d,s=0
for(;;){w=t.d
if(!(w!=null&&u.am(0,w)&&v.K(0,w)))break
w=u.h(0,w)
w.toString;++s
t=w}return s},
$S:z+45}
C.fVe.prototype={
$1(d){return this.a.h(0,d.a)===this.b},
$S:z+1}
C.dnx.prototype={
$0(){return this.a},
$S:z+46}
C.dnO.prototype={
$1(d){return d!=null&&d.length!==0&&this.a.am(0,d)},
$S:285}
C.dnG.prototype={
$2(d,e){var w=this.a.bY(0,d,new C.dnH()),v=J.a0(w)
if(!v.q(w,e))v.K(w,e)},
$S:119}
C.dnH.prototype={
$0(){return A.a([],x.s)},
$S:779}
C.dnF.prototype={
$2(d,e){var w=this.a.h(0,d)
w=w==null?null:J.ex(w,e)
return w===!0},
$S:277}
C.dny.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.dnE.prototype={
$1(d){var w=d.d
return this.a.$1(w)&&w!==d.a},
$S:z+1}
C.dnD.prototype={
$2(d,e){var w,v,u,t,s=this
if(!e.K(0,d))return 0
w=s.a
v=w.h(0,d)
v=J.aL(v==null?D.EI:v)
u=1
while(v.A())u+=s.$2(v.gO(v).a,e)
v=s.b.h(0,d)
v=J.aL(v==null?B.M:v)
while(v.A()){t=v.gO(v)
if(e.q(0,t))continue
e.K(0,t)
t=w.h(0,t)
t=J.aL(t==null?D.EI:t)
while(t.A())u+=s.$2(t.gO(t).a,e)}return u},
$S:2049}
C.dnz.prototype={
$1(d){return!this.a.$1(d)},
$S:z+1}
C.dnI.prototype={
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
t=J.aL(t==null?D.EI:t)
while(t.A()){r=t.gO(t)
if(r.a!==a9&&!B.d.aR(w,new C.dnJ(r)))w.push(r)}}B.d.bt(w,new C.dnK(a8))
B.d.aZ(w,new C.dnL())
q=C.imf(a7.r,v,w,a7.w)
p=u?95:42
o=A.a([],x.d4)
n=A.a([],x.eU)
for(w=q.c,v=w.length,u=b0+1,m=0;m<w.length;w.length===v||(0,A.I)(w),++m){t=w[m].a
if(a8.q(0,t))continue
o.push(t)
n.push(a7.$2(t,u))}if(q.a){o.push(null)
n.push(A.a([D.feb],x.G))}a8=A.a([],x.s)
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
else a8.n(0,a9,new A.bun(a3,w))
i=n[a2]
for(f=0;f<i.length;){u=i[f]
a5=a3+u.a
a6=a3+u.b;++f
if(f<a1.length){u=a1[f]
a1[f]=new A.y(Math.min(u.a,a5),Math.max(u.b,a6))}else a1.push(new A.y(a5,a6))}}return a1},
$S:2050}
C.dnJ.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.dnK.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
C.dnL.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.dnM.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b
if(m.length!==0){for(w=J.a0(n),v=o.c,u=-1/0,t=0;t<w.gI(n);++t){s=v.h(0,e+t)
if(s==null)continue
u=Math.max(u,s+88-w.h(n,t).a)}if(u===-1/0)u=new A.bb(v,A.a3(v).k("bb<2>")).cI(0,0,B.oH)+88-w.gH(n).a}else u=0
for(w=J.a0(n),v=o.c,t=0;t<w.gI(n);++t){r=w.h(n,t)
q=e+t
p=v.h(0,q)
if(p==null)p=-1/0
v.n(0,q,Math.max(p,u+r.b))}m.push(d)
o.d.n(0,d,u)},
$S:808}
C.dnN.prototype={
$1(d){return 16+d*156},
$S:162}
C.dnw.prototype={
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
t.n(0,d,new C.Hb(r,new A.m(e-53,v)))
s=s.h(0,u)
s.toString
t.n(0,u,new C.Hb(s,new A.m(e+53,v)))}else{s=s.h(0,d)
s.toString
t.n(0,d,new C.Hb(s,new A.m(e,v)))}t=o.r.h(0,d)
t=J.aL(t==null?B.M:t)
s=o.w
while(t.A()){r=t.gO(t)
q=s.h(0,r)
o.$2(r,e+(q==null?0:q))}p=o.x.h(0,d)
if(p!=null){t=p.a
w=w.$1(n+1)
s=p.b
o.y.push(new C.Lz(d,new A.m(e+t,w),s,s.length))}},
$S:184}
C.dnA.prototype={
$2(d,e){var w=this.b,v=w.h(0,d).b
w=w.h(0,e).b
this.a.push(new C.aNj(new A.m(v.a,v.b+28),new A.m(w.a,w.b+28),!0,null))},
$S:119}
C.dnB.prototype={
$1(d){return d.a===this.a},
$S:z+47}
C.dnC.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:780}
C.dnP.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:780}
C.dnQ.prototype={
$1(d){return Math.abs(d.a-this.a.a)<0.5},
$S:481}
C.dnR.prototype={
$1(d){return Math.abs(d.a-this.a.a)},
$S:169}
C.dnS.prototype={
$1(d){return d>=0.5},
$S:122}
C.fzC.prototype={
$3(d,e,f){var w=null,v=A.o(10)
return A.fJ(A.aN(!1,v,!0,new A.a4(38,38,A.V(d,this.a.c?B.c:B.cu,w,w,w,20),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),w,e,w,w,w)},
$S:2052}
C.f98.prototype={
$1(d){var w=null,v=A.o(8),u=B.bW.j(0.12),t=A.o(8)
return new A.C(B.kO,A.aN(!1,v,!0,A.q(w,A.c("#"+d.Q+" "+d.b,w,4,w,w,w,w,D.fSP,B.K,w,w),B.f,w,w,new A.p(u,w,w,t,w,w,B.m),w,w,w,w,B.PW,w,w,1/0),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.f97(this.a,d),w,w,w,w,w,w,w),w)},
$S:z+48}
C.f97.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.dEG.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dEF.prototype={
$1(d){var w=null,v=A.o(18),u=this.a
u=A.c("Delete "+(u.length===0?"this member":u)+"?",w,w,w,w,w,w,B.mX,B.K,w,w)
return A.en(A.a([A.bG(!1,B.dy,w,w,!0,w,w,w,new C.dED(d),w,w),A.bG(!1,A.c("Delete",w,w,w,w,w,w,A.l(w,w,B.ng,w,w,w,w,w,w,w,w,w,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,!0,w,w,w,new C.dEE(d),w,w)],x.p),B.ba,B.Dj,w,u,D.bKL,w,D.bMG,new A.ba(v,B.a1),w,w)},
$S:17}
C.dED.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.dEE.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.dEP.prototype={
$1(d){var w=this.a.a.d
w=w==null?null:w.a
return d.a!==w},
$S:z+1}
C.dEQ.prototype={
$1(d){var w=this.a
return w.l(new C.dEO(w,d))},
$S:z+49}
C.dEO.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dER.prototype={
$1(d){var w=null
return A.r8(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dEU.prototype={
$1(d){var w=this.a
return w.l(new C.dEN(w,d))},
$S:35}
C.dEN.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.dET.prototype={
$1(d){var w=null
return A.r8(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dEV.prototype={
$1(d){var w=this.a
return w.l(new C.dEM(w,d))},
$S:35}
C.dEM.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dEW.prototype={
$0(){var w=this.a
return w.l(new C.dEL(w))},
$S:0}
C.dEL.prototype={
$0(){var w=this.a
return w.at=Math.max(1,w.at-1)},
$S:0}
C.dEX.prototype={
$0(){var w=this.a
return w.l(new C.dEK(w))},
$S:0}
C.dEK.prototype={
$0(){return++this.a.at},
$S:0}
C.dEY.prototype={
$0(){var w=this.a
return w.l(new C.dEJ(w))},
$S:0}
C.dEJ.prototype={
$0(){return--this.a.ax},
$S:0}
C.dEZ.prototype={
$0(){var w=this.a
return w.l(new C.dEI(w))},
$S:0}
C.dEI.prototype={
$0(){return++this.a.ax},
$S:0}
C.dF_.prototype={
$1(d){var w=this.a
return w.l(new C.dEH(w,d))},
$S:8}
C.dEH.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dES.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.dF0.prototype={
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
return A.E(A.aE(!1,B.a3,!0,r,A.aN(!1,o,!0,A.cY(r,A.w(A.a([t,B.at,A.c(e,r,r,r,r,r,r,A.l(r,r,s,r,r,r,r,r,r,r,r,11,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.l,r,B.e,B.i,0,B.p),r,r,B.b0,new A.p(w,r,u,v,r,r,B.m),B.eM,r,r,r,r,B.jE,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.dF1(q,d),r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai),1)},
$S:z+51}
C.dF1.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.dFa.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.cju.prototype={
$2(d,e){return new A.bw(B.a.i(J.k(d).toLowerCase()),J.k(e),x.fK)},
$S:100}
C.cjB.prototype={
$1(d){return d.ak()},
$S:z+5}
C.cjC.prototype={
$2(d,e){var w=J.b8(e,new C.cjA(),x.a)
w=A.B(w,w.$ti.k("aj.E"))
return new A.bw(d,w,x.d2)},
$S:z+53}
C.cjA.prototype={
$1(d){return d.ak()},
$S:z+12}
C.cjw.prototype={
$1(d){return C.ao5(A.a1(d,x.N,x.z))},
$S:z+9}
C.cjx.prototype={
$1(d){return d.a.length!==0},
$S:z+3}
C.cjy.prototype={
$1(d){return C.hCK(A.a1(d,x.N,x.z))},
$S:z+11}
C.cjz.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.cjG.prototype={
$1(d){return new A.aKj(d.f.length,d.a,d.b)},
$S:z+55}
C.cjH.prototype={
$2(d,e){return B.a.aQ(d.c,e.c)},
$S:692}
C.cjD.prototype={
$1(d){return d.a===B.a.i(this.a)},
$S:z+3}
C.cjE.prototype={
$1(d){return d.cUC(C.HT(d,this.a))},
$S:z+85}
C.eb6.prototype={
$1(d){return C.uR(d,this.a.a.c)},
$S:z+3}
C.eb7.prototype={
$0(){var w=this.a
w.d=this.b
w.e=this.c},
$S:0}
C.ebb.prototype={
$0(){var w=this.a
w.r=!0
w.f=this.b},
$S:0}
C.ebc.prototype={
$0(){var w=this.a
w.r=!1
w.f=null},
$S:0}
C.eb3.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b4j(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zV("No family trees to export yet.")
w=1
break}r=s.a
w=4
return A.b(M.q_(r.c,r.e),$async$$0)
case 4:s.zV(p)
w=5
return A.b(s.Lu(),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.eb4.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b4j(r.d,q,r.e,t.b),$async$$0)
case 3:p=e
if(s.c==null){w=1
break}if(p==null){s.zV("Could not export this tree.")
w=1
break}r=s.a
w=4
return A.b(M.q_(r.c,r.e),$async$$0)
case 4:s.zV(p)
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.eb5.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
n=o.a
m=n.c
w=7
return A.b(C.Xp(n.d,m,n.e,r.b),$async$$0)
case 7:q=e
if(o.c==null){w=1
break}if(q==null){o.zV("No family trees found in that backup.")
w=1
break}o.a.w.$0()
if(q.c)o.zV("Restored "+q.a+" members on this phone (view only). Creator cloud data was not duplicated.")
else{n=q.a
m=q.b
l=q.b===1?"":"s"
o.zV("Restored "+n+" members across "+m+" tree"+l+".")}w=8
return A.b(o.Lu(),$async$$0)
case 8:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.ad(j)
o=r.a
if(o.c==null){w=1
break}o.zV(B.a.ev(J.k(p),"StateError: ",""))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
C.eba.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.a
q=r.c
w=3
return A.b(C.b4i(r.d,q,r.e,r.f),$async$$0)
case 3:p=e
r=s.c
if(r==null){w=1
break}if(p==null){s.zV("No family trees to share yet, or cloud is unavailable.")
w=1
break}w=4
return A.b(A.a6(r,!1).c8(A.e5(new C.eb9(s,p),!0,null,x.H)),$async$$0)
case 4:s=s.a
w=5
return A.b(M.q_(s.c,s.e),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.eb9.prototype={
$1(d){var w=this.b
return new C.a1S(this.a.a.c,w.b,w.a,w.c,null)},
$S:z+57}
C.eb8.prototype={
$1(d){return D.hZq},
$S:z+58}
C.ebe.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.ebf.prototype={
$1(d){var w=this.a
w=w.r?null:new C.ebd(w,d)
return new A.C(B.d2,new C.bk1(this.b,d.c,d.a,w,null),null)},
$S:2053}
C.ebd.prototype={
$0(){return this.a.a_5(this.b.b)},
$S:0}
C.eaZ.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eb_.prototype={
$0(){return this.a.d=!0},
$S:0}
C.eb0.prototype={
$0(){return this.a.e=!0},
$S:0}
C.eb1.prototype={
$0(){return this.a.d=!1},
$S:0}
C.eb2.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.ebg.prototype={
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
$S:218}
C.dX8.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+59}
C.dX9.prototype={
$0(){return B.d.gH(D.a8A)},
$S:z+60}
C.dXa.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c,t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
v=v.e
v===$&&A.d()
v=v.x
v===$&&A.d()
return A.b5(A.at(A.V(this.b.d,B.c.j(0.95),w,w,D.dhD,44),w,w,w),w,w,new C.boY(u,t,v,w),B.aA)},
$S:52}
C.hdf.prototype={
$1(d){return A.on(new C.hde(this.a,d),!1,0.72,0.92,0.45,!1,null)},
$S:132}
C.hde.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a,q=r?B.ep:B.c,p=A.a([new A.ac(0,B.G,B.v.j(r?0.35:0.08),B.up,24)],x.V),o=r?B.ew:B.bP
o=A.q(t,t,B.f,t,t,new A.p(o,t,t,A.o(99),t,t,B.m),t,4,t,t,t,t,t,40)
w=A.a([B.aZ.j(0.25),B.bW.j(0.18)],x.O)
w=A.q(t,D.c2c,B.f,t,t,new A.p(t,t,t,A.o(12),t,new A.a7(B.a5,B.a9,B.w,w,t,t),B.m),t,40,t,t,t,t,t,40)
v=A.c("Choose a theme",t,t,t,t,t,t,A.l(t,t,r?B.aT:B.ay,t,t,t,t,t,t,t,t,17,t,t,B.u,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
return A.q(t,A.w(A.a([B.T,o,new A.C(E.apG,A.A(A.a([w,B.bb,A.E(A.w(A.a([v,A.c("Animated thumbnails for construction, grocery, and more.",t,t,t,t,t,t,A.l(t,t,r?B.bu:B.bl,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.i,0,B.p),1)],u),B.l,t,B.e,B.i,0,t,t),t),A.E(A.iq(!0,t,e,B.y,D.fF5,new C.hdd(this.b,s),20,B.apa,t,B.ah,!1),1)],u),B.l,t,B.e,B.i,0,B.p),B.f,t,t,new A.p(q,t,t,B.lw,p,t,B.m),t,t,t,t,t,t,t,t)},
$S:118}
C.hdd.prototype={
$2(d,e){var w=null,v=D.a8A[e],u=A.o(16),t=A.o(16),s=this.b.a,r=A.K(s?B.ew:B.bP,B.r,1),q=A.a([new A.ac(0,B.G,B.v.j(s?0.35:0.08),B.eJ,8)],x.V),p=A.o(15),o=A.E(new C.a8U(v.a,!0,w),1),n=s?B.kh:B.iO,m=A.c(v.b,w,1,B.a2,w,w,w,A.l(w,w,s?B.aT:B.ay,w,w,w,w,w,w,w,w,13,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),l=x.p
return A.aE(!1,B.a3,!0,w,A.aN(!1,u,!0,A.eK(A.bv(p,A.w(A.a([o,A.q(w,A.w(A.a([m,A.c(v.c,w,1,B.a2,w,w,w,A.l(w,w,s?B.bu:B.bl,w,w,w,w,w,w,w,w,10,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],l),B.B,w,B.e,B.i,0,B.p),B.f,n,w,w,w,w,w,w,B.iT,w,w,w)],l),B.al,w,B.e,B.i,0,B.p),B.ap),w,new A.p(w,w,r,t,q,w,B.m),w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.hdc(this.a,v),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.ai)},
$S:76}
C.hdc.prototype={
$0(){A.a6(this.a,!1).N("ngmy:thumb:"+this.b.a)
return null},
$S:0}
C.ctw.prototype={
$0(){return this.a.ajP(this.b)},
$S:0}
C.hcC.prototype={
$1(d){return D.hTT},
$S:z+61}
C.hkB.prototype={
$1(d){var w=this
return new C.a3J(w.a,w.b,w.c,w.d,null)},
$S:z+62}
C.hcG.prototype={
$1(d){return new C.a0s(this.a,null)},
$S:z+63}
C.hcF.prototype={
$1(d){return D.hUV},
$S:z+64}
C.deX.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.deY.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.deW(w,d))},
$S:35}
C.deW.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.deZ.prototype={
$1(d){return this.a.M9()},
$S:2}
C.df_.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.deT.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.deU.prototype={
$1(d){return this.a.M9()},
$S:2}
C.deV.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.cLR.prototype={
$0(){},
$S:0}
C.cLX.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.cLY.prototype={
$0(){return this.a.aTL(-1)},
$S:0}
C.cLZ.prototype={
$1(d){return this.a.l(new C.cLW())},
$S:2}
C.cLW.prototype={
$0(){},
$S:0}
C.cM_.prototype={
$0(){return this.a.aTL(1)},
$S:0}
C.cM0.prototype={
$1(d){return this.a.l(new C.cLV())},
$S:2}
C.cLV.prototype={
$0(){},
$S:0}
C.cM1.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.w===d,r=d==="other"?"Other":d
r=A.c(r,u,u,u,u,u,u,A.l(u,u,u,u,u,u,u,u,u,u,u,11,u,u,B.O,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=B.aZ.j(0.2)
if(s)v=B.aZ
else v=this.b.a?B.ew:B.bP
return A.vj(u,u,B.b8,r,u,new C.cLU(t,d),B.xl,s,w,u,new A.ax(v,1,B.r,-1),B.cp)},
$S:2054}
C.cLU.prototype={
$1(d){var w=this.a
return w.l(new C.cLS(w,this.b))},
$S:8}
C.cLS.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cM2.prototype={
$1(d){return this.a.l(new C.cLT())},
$S:2}
C.cLT.prototype={
$0(){},
$S:0}
C.cM3.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.fz7.prototype={
$1(d){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length!==0)A.a6(this.b,!1).N(w)},
$S:2}
C.fz8.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.fz9.prototype={
$0(){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0)return
A.a6(this.b,!1).N(w)},
$S:0}
C.fz5.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=q.a
v=w.d
u=w.f
t=q.gbGW()
w=w.e
s=A.o(B.n.D(v-1,0,v))
return A.b5(new A.C(D.bMF,new A.dW(A.q(r,q.a.c,B.f,r,r,new A.p(r,r,r,s,r,r,B.m),r,r,r,r,w,r,r,r),r),r),new C.bBU(p,v,this.b.a,u,t,r),r,r,B.aA)},
$S:52}
C.fz6.prototype={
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
return A.aE(!1,B.a3,!0,p,A.aN(!1,v,!0,A.eK(D.eLz,r,new A.p(r,r,A.K(B.c.j(0.4),B.r,1.5),u,r,new A.a7(new A.dl(-1.2+t,-0.5),new A.dl(1.2-t,0.8),B.w,s,r,r),B.m),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.ai)},
$S:153}
C.haS.prototype={
$1(d){return A.v(d.h(0,1))+","},
$S:58}
C.f6i.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.f69.prototype={
$0(){return this.a.e=!0},
$S:0}
C.f6a.prototype={
$0(){return this.a.e=!1},
$S:0}
C.f6g.prototype={
$1(d){var w={},v=this.a.d
v===$&&A.d()
w.a=v.c
return new A.ec(new C.f6f(w,this.b),null)},
$S:21}
C.f6f.prototype={
$2(d,e){var w=null,v=this.b.a,u=v?B.ep:B.c,t=A.o(20),s=A.c("Project thumbnail",w,w,w,w,w,w,A.l(w,w,v?B.aT:B.ay,w,w,w,w,w,w,w,w,17,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),r=this.a,q=x.p
return A.eG(w,u,new A.C(B.apz,A.w(A.a([s,B.aj,A.c("Tap circle for themes \xb7 tap frame for gallery",w,w,w,w,w,w,A.l(w,w,v?B.bu:B.bl,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ae,C.hIY(new C.f6c(r,e),r.a),B.az,A.A(A.a([A.E(A.dV(B.dy,new C.f6d(d),w),1),B.ar,A.E(A.bI(B.XV,w,new C.f6e(r,d),A.bp(B.aZ,w,w,w,w,w,w,w,w,w,w,w)),1)],q),B.l,w,B.e,B.i,0,w,w)],q),B.al,w,B.e,B.P,0,B.p),w),w,w,w,w,w,B.db,w,new A.ba(t,B.a1),w)},
$S:106}
C.f6c.prototype={
$1(d){return this.b.$1(new C.f6b(this.a,d))},
$S:35}
C.f6b.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.f6d.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.f6e.prototype={
$0(){var w=this.a.a
A.a6(this.b,!1).N(w)
return null},
$S:0}
C.f6h.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.V7(this.b)},
$S:0}
C.f64.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.B(u.d,x.Q)
w.push(this.b)
v.d=u.biJ(w)},
$S:0}
C.f68.prototype={
$1(d){return this.bsb(d)},
bsb(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.MV(s.a.c,d),$async$$1)
case 3:s=s.c
if(s.e==null){w=1
break}A.j9(s,d)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.f67.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.d
v=A.T(w).k("X<1>")
w=A.B(new A.X(w,new C.f66(this.b),v),v.k("L.E"))
u.d=t.biJ(w)},
$S:0}
C.f66.prototype={
$1(d){return d.a!==this.a.a},
$S:z+22}
C.f6j.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.j9(this.b,w)},
$S:0}
C.f6k.prototype={
$1(d){return this.a.bLb(d,this.b)},
$S:z+67}
C.f65.prototype={
$0(){return this.a.adf(this.b)},
$S:0}
C.hko.prototype={
$1(d){return new C.agj(this.a,this.b,this.c,null)},
$S:z+68}
C.f6m.prototype={
$0(){return this.a.a2f(this.b)},
$S:0}
C.f6n.prototype={
$0(){return this.a.Sl(this.b)},
$S:0}
C.f6o.prototype={
$0(){return this.a.FY(this.b)},
$S:0}
C.f6p.prototype={
$0(){return this.a.a2g(this.b)},
$S:0}
C.f6l.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.f6_.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.f60.prototype={
$0(){return this.a.e="Could not create QR. Check your connection and try again."},
$S:0}
C.f61.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
C.f63.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.d.qR(),$async$$0)
case 2:if(t.c!=null)t.l(new C.f62(t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f62.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.f6M.prototype={
$2(d,e){return d+e.gys()},
$S:z+71}
C.f6I.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.f6J.prototype={
$0(){return this.a.f=!1},
$S:0}
C.f6t.prototype={
$1(d){var w,v=null,u=this.a.a,t=u?B.ep:B.c,s=A.o(24),r=A.q(v,D.c2F,B.f,v,v,new A.p(B.aD.j(u?0.18:0.08),v,A.K(B.aD.j(0.28),B.r,1),v,v,v,B.a6),v,64,v,v,v,v,v,64),q=A.c("Clear all projects?",v,v,v,v,v,v,A.l(v,v,u?B.aT:B.ay,v,v,v,v,v,v,v,v,18,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),p=A.c("This permanently removes every worksheet project on this device. This cannot be undone.",v,v,v,v,v,v,A.l(v,v,u?B.bu:B.bl,v,v,v,v,v,v,v,v,13,v,v,v,v,1.4,!0,v,v,v,v,v,v,v,v),B.K,v,v),o=u?B.aT:B.ay
u=u?B.ew:B.bP
w=x.p
return A.eG(v,t,new A.C(B.xk,A.w(A.a([r,B.aN,q,B.N,p,B.dg,A.A(A.a([A.E(A.dV(B.oC,new C.f6r(d),A.dj(v,v,v,v,v,v,v,v,v,o,v,v,B.fd,v,new A.ba(A.o(14),B.a1),new A.ax(u,1,B.r,-1),v,v,v,v)),1),B.ar,A.E(A.bI(D.hoO,v,new C.f6s(d),A.bp(B.aD,v,v,v,v,v,B.fd,v,new A.ba(A.o(14),B.a1),v,v,v)),1)],w),B.l,v,B.e,B.i,0,v,v)],w),B.l,v,B.e,B.P,0,B.p),v),v,v,v,v,v,B.db,v,new A.ba(s,B.a1),v)},
$S:45}
C.f6r.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
C.f6s.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
C.f6C.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=l.a,j=k?B.ep:B.c,i=A.o(28),h=A.a([new A.ac(0,B.G,B.v.j(k?0.35:0.08),B.fy,28)],x.V),g=k?D.dpR:Au.a7R,f=x.p
g=A.q(m,A.w(A.a([A.q(m,m,B.f,m,m,new A.p(B.c.j(0.45),m,m,A.o(99),m,m,B.m),m,4,m,m,m,m,m,40),B.az,D.fyb,B.at,new A.bK(B.a5,m,m,A.c("Move worksheet projects between phones",m,m,m,m,m,m,A.l(m,m,B.c.j(0.82),m,m,m,m,m,m,m,m,12,m,m,B.cD,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m)],f),B.l,m,B.e,B.i,0,B.p),B.f,m,m,new A.p(m,m,m,m,m,new A.a7(B.ax,B.aC,B.w,g,m,m),B.m),m,m,m,m,E.apE,m,m,1/0)
w=A.c("IMPORT PROJECT",m,m,m,m,m,m,A.l(m,m,k?B.bu:B.bl,m,m,m,m,m,m,m,m,11,m,m,B.C,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
v=this.a
u=A.A(A.a([A.E(v.bbt(B.b4,B.jK,new C.f6z(v,d),l,"Camera import","Scan QR"),1),B.ar,A.E(v.bbt(B.cJ,Q.At,new C.f6A(v,d),l,".json backup","Upload file"),1)],f),B.l,m,B.e,B.i,0,m,m)
t=A.c("DANGER ZONE",m,m,m,m,m,m,A.l(m,m,k?B.bu:B.bl,m,m,m,m,m,m,m,m,11,m,m,B.C,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
s=A.o(16)
r=B.aD.j(k?0.14:0.06)
q=A.o(16)
p=A.K(B.aD.j(0.28),B.r,1)
o=A.q(m,D.c1Y,B.f,m,m,new A.p(B.aD.j(0.12),m,m,A.o(12),m,m,B.m),m,m,m,m,B.bS,m,m,m)
n=A.c("Clear all projects",m,m,m,m,m,m,A.l(m,m,k?B.aT:B.ay,m,m,m,m,m,m,m,m,m,m,m,B.C,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
n=A.E(A.w(A.a([n,A.c("Remove every project on this device",m,m,m,m,m,m,A.l(m,m,k?B.bu:B.bl,m,m,m,m,m,m,m,m,12,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],f),B.B,m,B.e,B.i,0,B.p),1)
return A.bn(!0,new A.C(B.xf,A.q(m,A.w(A.a([g,new A.C(B.apA,A.w(A.a([w,B.T,u,B.by,t,B.T,A.aE(!1,B.a3,!0,m,A.aN(!1,s,!0,A.q(m,A.A(A.a([o,B.bb,n,A.V(B.eO,k?B.bu:B.bl,m,m,m,m)],f),B.l,m,B.e,B.i,0,m,m),B.f,m,m,new A.p(r,m,p,q,m,m,B.m),m,m,m,m,B.bE,m,m,1/0),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.f6B(v,d,l),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.ai)],f),B.B,m,B.e,B.i,0,B.p),m)],f),B.l,m,B.e,B.P,0,B.p),B.ap,m,m,new A.p(j,m,m,i,h,m,B.m),m,m,m,m,m,m,m,m),m),!0,!1,B.ag,!0,!0)},
$S:29}
C.f6z.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a6(u.b,!1).N(null)
w=2
return A.b(u.a.wJ("scan"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f6A.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a6(u.b,!1).N(null)
w=2
return A.b(u.a.wJ("file"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f6B.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a6(u.b,!1).N(null)
w=2
return A.b(u.a.PP(u.c),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.f6x.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=this.b,o=p.a,n=o?B.ep:B.c,m=A.o(24),l=A.a([new A.ac(0,B.G,B.v.j(o?0.35:0.08),B.eS,24)],x.V),k=o?B.ew:B.bP
k=A.q(q,q,B.f,q,q,new A.p(k,q,q,A.o(99),q,q,B.m),q,4,q,q,q,q,q,40)
w=A.o(12)
v=this.c
u=o?B.bu:B.bl
u=A.bv(w,new A.a4(48,48,C.aV6(!0,A.o(12),48,P.QC,u,v.c,48),q),B.ap)
w=A.c(v.b,q,1,B.a2,q,q,q,A.l(q,q,o?B.aT:B.ay,q,q,q,q,q,q,q,q,16,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
t=v.d.length
v=A.BQ(v.gys())
s=x.p
r=this.a
return A.bn(!0,new A.C(B.xf,A.q(q,A.w(A.a([B.T,k,new A.C(D.apx,A.A(A.a([u,B.bb,A.E(A.w(A.a([w,A.c(""+t+" items \xb7 "+v,q,q,q,q,q,q,A.l(q,q,o?B.bu:B.bl,q,q,q,q,q,q,q,q,12,q,q,B.a7,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],s),B.B,q,B.e,B.i,0,B.p),1)],s),B.l,q,B.e,B.i,0,q,q),q),B.D9,r.cwg(B.vN,B.aZ,new C.f6v(d),p,"QR code or backup file","Transfer project"),r.b8q(!0,B.es,B.aD,new C.f6w(d),p,"Remove from this device","Delete project"),B.T],s),B.l,q,B.e,B.P,0,B.p),B.f,q,q,new A.p(n,q,q,m,l,q,B.m),q,q,q,q,q,q,q,q),q),!0,!1,B.ag,!0,!0)},
$S:29}
C.f6v.prototype={
$0(){A.a6(this.a,!1).N("transfer")
return null},
$S:0}
C.f6w.prototype={
$0(){A.a6(this.a,!1).N("delete")
return null},
$S:0}
C.f6y.prototype={
$1(d){return this.bsc(d)},
bsc(d){var w=0,v=A.j(x.H),u=this,t
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.MV(t.a.c,d),$async$$1)
case 2:w=3
return A.b(t.wZ(),$async$$1)
case 3:return A.h(null,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.f6P.prototype={
$0(){var w=this.a
w.a.by()
w.l(new C.f6O(w))},
$S:0}
C.f6O.prototype={
$0(){return this.a.r++},
$S:0}
C.f6Q.prototype={
$0(){var w=this.a
return w.l(new C.f6N(w))},
$S:0}
C.f6N.prototype={
$0(){return this.a.r++},
$S:0}
C.f6q.prototype={
$0(){var w=this.a.c
w.toString
return A.j9(w,null)},
$S:0}
C.f6u.prototype={
$0(){return this.a.cph(this.b)},
$S:0}
C.f6L.prototype={
$0(){var w=this.a
return w.l(new C.f6K(w,this.b))},
$S:0}
C.f6K.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.f6F.prototype={
$0(){return this.a.wJ("scan")},
$S:0}
C.f6G.prototype={
$0(){return this.a.wJ("file")},
$S:0}
C.f6H.prototype={
$1(d){return this.a.cwh(d,this.b)},
$S:z+72}
C.f6E.prototype={
$0(){return this.a.G1(this.b)},
$S:0}
C.f6D.prototype={
$0(){return this.a.a2O(this.b,this.c)},
$S:0}
C.cLc.prototype={
$2(d,e){return d+e.c*e.d},
$S:z+73}
C.cLb.prototype={
$1(d){return d.ak()},
$S:z+74}
C.cL9.prototype={
$1(d){return C.i4_(A.a1(d,x.N,x.z))},
$S:z+75}
C.cLa.prototype={
$1(d){return d.a.length!==0},
$S:z+22}
C.fU3.prototype={
$1(d){return d.y===D.lg},
$S:z+3}
C.hla.prototype={
$1(d){return C.aTG(d,this.a)},
$S:z+3}
C.fRx.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.bWP.prototype={
$1(d){return!d.as},
$S:z+1}
C.bWO.prototype={
$1(d){return d.ak()},
$S:z+23}
C.bWL.prototype={
$1(d){return C.hCM(A.a1(d,x.N,x.z))},
$S:z+24}
C.bWM.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bWN.prototype={
$1(d){return J.k(d)},
$S:15}
C.fHl.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.fCH.prototype={
$1(d){return C.hrT(A.a1(d,x.N,x.z))},
$S:z+79}
C.fCI.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+10}
C.fCJ.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.hcq.prototype={
$1(d){return J.k(d)},
$S:15}
C.hcr.prototype={
$1(d){return d.a},
$S:z+81}
C.hcs.prototype={
$1(d){return d.length!==0},
$S:3}
C.hct.prototype={
$1(d){return B.d.q(this.a,d.a)},
$S:z+10}
C.hcu.prototype={
$1(d){return d.V7(null).ak()},
$S:z+82}
C.hl8.prototype={
$1(d){return d.a===this.a.a},
$S:z+10}
C.fUx.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.fY8.prototype={
$1(d){return C.ao5(A.a1(d,x.N,x.z))},
$S:z+9}
C.fY9.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fYa.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fYb.prototype={
$1(d){return d.ak()},
$S:z+5}
C.fYc.prototype={
$1(d){return C.uR(d,this.a)},
$S:z+3}
C.hcc.prototype={
$1(d){return C.uR(d,this.a)},
$S:z+3}
C.hl3.prototype={
$1(d){return C.ao5(A.a1(d,x.N,x.z))},
$S:z+9}
C.hl4.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.hl5.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fUe.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.fUf.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.hle.prototype={
$1(d){return!d.as},
$S:z+1}
C.fTJ.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.fTK.prototype={
$1(d){var w,v=this.a
if(d.d!==v)return!1
w=this.b
if(w!=null)if(w.e===d.a||d.e===v)return!1
return!0},
$S:z+1}
C.fTL.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.hkC.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.fZ_.prototype={
$1(d){return d.Q},
$S:z+15}
C.hc5.prototype={
$1(d){var w=d.d
return w==null||w.length===0},
$S:z+1}
C.fY5.prototype={
$1(d){return C.ao5(A.a1(d,x.N,x.z))},
$S:z+9}
C.fY6.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fY7.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.hc0.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fDm.prototype={
$1(d){return d.length!==0},
$S:3}
C.fDn.prototype={
$1(d){return C.hCM(A.a1(d,x.N,x.z))},
$S:z+24}
C.fDo.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.fDp.prototype={
$1(d){return B.a.i(J.k(d).toLowerCase())},
$S:15}
C.fDq.prototype={
$1(d){return d.length!==0},
$S:3}
C.fDE.prototype={
$2(d,e){return d.eF(new C.fDF(e))},
$S:2055}
C.fDF.prototype={
$1(d){$.an.$1("[family_trees] "+this.a+" fetch: "+A.v(d))
return B.co},
$S:2056}
C.fDB.prototype={
$1(d){return C.irr(d,this.a)},
$S:z+84}
C.fDC.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fDD.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fI6.prototype={
$1(d){return d.a},
$S:z+56}
C.fI7.prototype={
$1(d){return d.length!==0},
$S:3}
C.fI8.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fL6.prototype={
$1(d){return d.ak()},
$S:z+5}
C.fQI.prototype={
$1(d){return C.hON(d,C.HT(d,this.a))},
$S:z+5}
C.fQJ.prototype={
$1(d){return C.hOO(d,C.HT(d,this.a))},
$S:z+5};(function aliases(){var w=C.aDT.prototype
w.bA6=w.t
w=C.aBY.prototype
w.bA1=w.t
w=C.aJu.prototype
w.bAu=w.t
w=C.aDU.prototype
w.bA7=w.t
w=C.aDW.prototype
w.bA8=w.t
w=C.aDX.prototype
w.bA9=w.t
w=C.aPM.prototype
w.bD_=w.t
w=C.aRT.prototype
w.bFj=w.t
w=C.aRU.prototype
w.bFk=w.t})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._instance_0i,t=a.installInstanceTearOff,s=a._static_1
w(C.aGX.prototype,"gct5","ct6",28)
var r
w(r=C.aDS.prototype,"gclD","clE",65)
v(r,"gaRW","Pl",0)
v(r,"gcBE","Cp",0)
v(r,"gbTe","Q3",0)
v(r,"gcQA","zW",0)
v(r,"gcve","a3y",0)
v(r,"gbOu","PL",0)
v(r,"gbTE","Zw",0)
w(r,"gbYN","bYO",78)
v(r,"gbIC","Bh",0)
v(C.aDV.prototype,"gcQw","GW",0)
v(r=C.anV.prototype,"gbwr","bws",2)
v(r,"gbwj","bwk",2)
v(r,"gcRE","cRF",2)
u(r,"gqL","kT",0)
u(r=C.am2.prototype,"gf8","h_",2)
w(r,"gcmH","cmI",27)
u(C.ax1.prototype,"gqL","kT",0)
v(r=C.aB_.prototype,"gd2o","d2p",2)
u(r,"gqL","kT",0)
u(C.aNp.prototype,"gbwp","bwq",2)
v(C.ao3.prototype,"gCY","cRR",2)
u(r=C.ao1.prototype,"gcSy","cSz",2)
u(r,"gqL","kT",0)
v(r=C.anY.prototype,"gbvh","bvi",2)
v(r,"gcXO","cXP",2)
u(r=C.ao_.prototype,"gf8","h_",2)
u(r,"giN","cR9",2)
v(r=C.anW.prototype,"gcQZ","cR_",2)
u(r,"gbu9","jE",2)
v(r=C.aHw.prototype,"gajr","x_",0)
v(r,"gcot","a2E",0)
v(r,"gaWd","JF",0)
v(r=C.aHt.prototype,"gcMk","a5K",0)
v(r,"gajr","x_",0)
v(r,"gczB","a4d",0)
v(r,"gcol","b6C",2)
v(r,"gcpu","a2U",0)
w(r,"gclx","cly",35)
v(r,"gbTw","JK",0)
v(r,"gcNu","cNv",2)
v(r,"gcaX","a0m",0)
w(r,"gck1","ck2",36)
v(r,"gco9","coa",2)
v(r=C.aFV.prototype,"gch4","RQ",0)
v(r,"gch6","ch7",2)
v(r,"gbQ0","acQ",0)
v(r=C.aHv.prototype,"gbX8","a_1",0)
v(r,"gc6L","a_I",0)
v(r,"gcGe","a57",0)
v(r,"gcCf","a4H",0)
v(C.aHu.prototype,"gcBX","ale",0)
v(C.awf.prototype,"gck_","a2d",0)
v(C.aCA.prototype,"ga5s","M9",2)
v(C.aCz.prototype,"ga5s","M9",2)
v(C.aBb.prototype,"ga5s","M9",2)
v(r=C.aJ4.prototype,"gb7O","SR",0)
v(r,"gbHq","Y7",0)
v(r,"gcpi","cpj",2)
w(C.aJ3.prototype,"gckS","ckT",69)
t(C.aJ5.prototype,"gaW8",0,0,null,["$1","$0"],["JE","bRl"],70,0,0)
s(C,"hXN","iC1",23)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.aG,[C.arH,C.vg,C.nS,C.J1,C.ahy,C.Lr,C.vh,C.bXk,C.tC,C.bsw,C.aoc,C.afB,C.lT,C.bVW,C.awq,C.A4,C.amK,C.Nv,C.bdJ,C.abF,C.bl7,C.ahF,C.aCd,C.aht,C.aNp,C.Lz,C.Hb,C.bk_,C.aNj,C.at7,C.dnT,C.mr,C.aY4,C.aY3,C.aW7,C.uC,C.rR,C.m6,C.ig,C.lk,C.aLg])
u(A.ht,[C.h2d,C.h2c,C.h2e,C.hd8,C.fPg,C.fPh,C.fPm,C.h_I,C.h_H,C.h_G,C.cck,C.hdG,C.hdy,C.hdK,C.fUm,C.dXQ,C.dXL,C.dXM,C.dXo,C.dXk,C.dY4,C.dY5,C.dXZ,C.dY_,C.dY6,C.dY7,C.fV6,C.fY2,C.fY3,C.hca,C.hl2,C.fUd,C.hcM,C.dn5,C.dms,C.dmB,C.dmS,C.dmx,C.dmD,C.dmu,C.dmH,C.dmI,C.dmG,C.dmX,C.dmW,C.doT,C.doU,C.doV,C.dnj,C.dno,C.dnn,C.cUx,C.cUz,C.ddA,C.ddZ,C.de_,C.de2,C.de4,C.de5,C.de6,C.de8,C.de9,C.bVG,C.bVA,C.fHO,C.hkV,C.hkW,C.hkX,C.hkS,C.hkY,C.hkZ,C.hl_,C.hkR,C.fVI,C.hb4,C.fRy,C.fYZ,C.bQI,C.hlk,C.hbH,C.bOR,C.bOM,C.bOO,C.bON,C.cvb,C.cv6,C.cv7,C.cv5,C.cv3,C.cv8,C.cVB,C.cKb,C.cKe,C.cKc,C.cKf,C.cKg,C.fjr,C.ftQ,C.bWs,C.bWm,C.bWq,C.bW3,C.e9F,C.e9C,C.e9D,C.e9B,C.e9H,C.bWk,C.bWa,C.bVV,C.bVU,C.bVQ,C.bVR,C.bVS,C.bVT,C.ebk,C.eaK,C.eaF,C.ea6,C.eam,C.eap,C.eal,C.eak,C.eaB,C.eaC,C.eaw,C.e9V,C.eaN,C.eaH,C.e9X,C.e9Y,C.e9Z,C.ea3,C.ea1,C.ea0,C.eag,C.eah,C.eab,C.eaU,C.eaQ,C.dnu,C.dnv,C.fVa,C.fVb,C.fVc,C.fV8,C.fV9,C.fVf,C.fVg,C.fVh,C.fVd,C.fVe,C.dnO,C.dnE,C.dnz,C.dnJ,C.dnK,C.dnN,C.dnB,C.dnQ,C.dnR,C.dnS,C.fzC,C.f98,C.dEF,C.dEP,C.dEQ,C.dER,C.dEU,C.dET,C.dEV,C.dF_,C.dF0,C.cjB,C.cjA,C.cjw,C.cjx,C.cjy,C.cjz,C.cjG,C.cjD,C.cjE,C.eb6,C.eb9,C.eb8,C.ebf,C.ebg,C.dX8,C.hdf,C.hcC,C.hkB,C.hcG,C.hcF,C.deY,C.deZ,C.deU,C.cLZ,C.cM0,C.cM1,C.cLU,C.cM2,C.fz7,C.haS,C.f6g,C.f6c,C.f68,C.f66,C.f6k,C.hko,C.f6t,C.f6C,C.f6x,C.f6y,C.f6H,C.cLb,C.cL9,C.cLa,C.fU3,C.hla,C.fRx,C.bWP,C.bWO,C.bWL,C.bWM,C.bWN,C.fCH,C.fCI,C.hcq,C.hcr,C.hcs,C.hct,C.hcu,C.hl8,C.fUx,C.fY8,C.fY9,C.fYb,C.fYc,C.hcc,C.hl3,C.hl4,C.hl5,C.fUe,C.fUf,C.hle,C.fTJ,C.fTK,C.hkC,C.fZ_,C.hc5,C.fY5,C.fY6,C.hc0,C.fDm,C.fDn,C.fDo,C.fDp,C.fDq,C.fDF,C.fDB,C.fDC,C.fI6,C.fI7,C.fL6,C.fQI,C.fQJ])
u(A.aw,[C.b2H,C.anT,C.aZl,C.a01,C.bfy,C.RF,C.a87,C.u1,C.J3,C.bjY,C.bnQ,C.bC4,C.bre,C.afY,C.bnP,C.afX,C.bnO,C.aFW,C.aMl,C.afZ,C.H7,C.bjZ,C.afc,C.bjX,C.bk1,C.b2F,C.awf,C.agj])
u(A.mm,[C.bgb,C.bhq,C.bhh,C.aLa,C.bmQ,C.bsv,C.aZq,C.bgd,C.aDR,C.bfH,C.bwF,C.bmY,C.bmn,C.bmu,C.bk0,C.bj0,C.boY,C.bBU])
u(A.j1,[C.hdD,C.hdE,C.hdF,C.hdw,C.hdx,C.hdI,C.hdJ,C.dY1,C.dXO,C.dXR,C.dXv,C.dXw,C.dXx,C.dXu,C.dXC,C.dXt,C.dXD,C.dXE,C.dXs,C.dXF,C.dXr,C.dXG,C.dXq,C.dXH,C.dXi,C.dXj,C.dXp,C.dXI,C.dXn,C.dXJ,C.dXm,C.dXy,C.dXl,C.dXz,C.dXh,C.dXA,C.dXB,C.dY2,C.dY3,C.dXS,C.dXT,C.dXU,C.dXV,C.dXW,C.dXX,C.dXY,C.dY9,C.dY0,C.fV7,C.dmq,C.dmo,C.dmp,C.dmr,C.dn4,C.dmU,C.dmR,C.dmt,C.dmV,C.dmz,C.dmA,C.dmC,C.dmT,C.dmy,C.dmE,C.dn1,C.dmO,C.dmN,C.dmP,C.dmQ,C.dmJ,C.dmL,C.dmM,C.dmF,C.dmY,C.dn0,C.dmv,C.dmw,C.doS,C.doR,C.doQ,C.doP,C.doW,C.doO,C.doX,C.dnk,C.dnl,C.dnm,C.dnp,C.dni,C.dnh,C.cUy,C.ddz,C.ddM,C.ddL,C.de0,C.ddK,C.de1,C.ddJ,C.ddI,C.de3,C.ddH,C.ddU,C.ddT,C.dea,C.bVz,C.bVJ,C.bVB,C.bVC,C.bVF,C.bVE,C.bVH,C.bVI,C.bVD,C.bVx,C.bVy,C.bXc,C.bXd,C.bXe,C.bXf,C.bXg,C.bXh,C.bXi,C.hkU,C.hb5,C.bOQ,C.bOL,C.bOJ,C.bOK,C.bOI,C.cvd,C.cve,C.cvc,C.cvf,C.cvh,C.cvi,C.cvj,C.cv9,C.cKa,C.cKj,C.cKk,C.cKl,C.cKi,C.cKm,C.cKn,C.cKo,C.cKp,C.cKd,C.cKh,C.bWI,C.bWH,C.bWF,C.bWD,C.bWE,C.bWA,C.bWB,C.bWC,C.bWG,C.bWz,C.fjs,C.fjt,C.fju,C.fjv,C.fjw,C.bWw,C.bWx,C.bWy,C.bWr,C.bWt,C.bWu,C.bWv,C.bWn,C.bW7,C.bW6,C.bW5,C.bW_,C.bW0,C.bW4,C.bW1,C.bW2,C.bVZ,C.e9E,C.e9G,C.e9z,C.e9A,C.e9y,C.e9I,C.e9J,C.e9K,C.e9N,C.e9O,C.e9P,C.e9Q,C.e9R,C.e9S,C.e9T,C.e9U,C.e9L,C.e9M,C.bWj,C.bWi,C.bW9,C.bW8,C.bWf,C.bWg,C.bWc,C.bWd,C.bWe,C.bWb,C.bVK,C.bVL,C.bVP,C.bVO,C.bVN,C.bVM,C.ebj,C.ebi,C.ebl,C.ebm,C.ebn,C.ebh,C.ebp,C.ebo,C.eaI,C.eaJ,C.eaL,C.ea7,C.eao,C.ean,C.eaq,C.eaE,C.eaj,C.eau,C.eav,C.eat,C.ear,C.eas,C.eax,C.eay,C.eaz,C.eaD,C.e9W,C.eaG,C.ea_,C.ea2,C.ea4,C.eaM,C.eaa,C.ea8,C.eac,C.ead,C.ea9,C.eae,C.eai,C.eaV,C.eaW,C.eaO,C.eaR,C.eaS,C.eaT,C.eaY,C.eaP,C.ea5,C.dnt,C.dns,C.dnx,C.dnH,C.dny,C.f97,C.dEG,C.dED,C.dEE,C.dEO,C.dEN,C.dEM,C.dEW,C.dEL,C.dEX,C.dEK,C.dEY,C.dEJ,C.dEZ,C.dEI,C.dEH,C.dES,C.dF1,C.dFa,C.eb7,C.ebb,C.ebc,C.eb3,C.eb4,C.eb5,C.eba,C.ebe,C.ebd,C.eaZ,C.eb_,C.eb0,C.eb1,C.eb2,C.dX9,C.hdc,C.ctw,C.deX,C.deW,C.df_,C.deT,C.deV,C.cLR,C.cLX,C.cLY,C.cLW,C.cM_,C.cLV,C.cLS,C.cLT,C.cM3,C.fz8,C.fz9,C.f6i,C.f69,C.f6a,C.f6b,C.f6d,C.f6e,C.f6h,C.f64,C.f67,C.f6j,C.f65,C.f6m,C.f6n,C.f6o,C.f6p,C.f6l,C.f6_,C.f60,C.f61,C.f63,C.f62,C.f6I,C.f6J,C.f6r,C.f6s,C.f6z,C.f6A,C.f6B,C.f6v,C.f6w,C.f6P,C.f6O,C.f6Q,C.f6N,C.f6q,C.f6u,C.f6L,C.f6K,C.f6F,C.f6G,C.f6E,C.f6D])
u(A.af,[C.arU,C.V0,C.a0Q,C.a0U,C.a0S,C.a0n,C.anU,C.am1,C.ax0,C.aAZ,C.ao2,C.ao0,C.anX,C.Xm,C.anZ,C.V1,C.ata,C.at4,C.a1y,C.at8,C.a1S,C.a1T,C.a8U,C.a0s,C.a0r,C.a_S,C.a3J,C.GX,C.aB4,C.awe,C.aw8,C.awd,C.PV])
u(A.ai,[C.aGX,C.bjS,C.aDS,C.bkg,C.aDV,C.bho,C.aDT,C.aBY,C.aJu,C.aB_,C.aDX,C.aDW,C.aDU,C.bpk,C.ao_,C.anW,C.aHw,C.aHt,C.aFV,C.aHv,C.aHu,C.bpl,C.aPM,C.aCA,C.aCz,C.aBb,C.bBX,C.aRT,C.aRU,C.aJ4,C.bqK,C.aJ3,C.bDK])
u(A.j2,[C.dXN,C.dXP,C.dXK,C.dY8,C.fY4,C.bVw,C.dn3,C.dn2,C.dmK,C.dmZ,C.dn_,C.dnq,C.bXj,C.bXb,C.bVX,C.bVY,C.hkT,C.hlj,C.bOP,C.cvg,C.cva,C.cv4,C.fjx,C.bWl,C.bWo,C.bWp,C.dyU,C.bWh,C.eaA,C.eaf,C.eaX,C.dnG,C.dnF,C.dnD,C.dnI,C.dnL,C.dnM,C.dnw,C.dnA,C.dnC,C.dnP,C.cju,C.cjC,C.cjH,C.dXa,C.hde,C.hdd,C.fz5,C.fz6,C.f6f,C.f6M,C.cLc,C.fHl,C.fCJ,C.fYa,C.fTL,C.fY7,C.fDE,C.fDD,C.fI8])
u(A.lp,[C.a3d,C.ahH,C.a3w,C.a1i,C.aed,C.aO6,C.J2,C.ao4,C.cLd,C.cLe])
t(C.anV,C.aDT)
t(C.am2,C.aBY)
t(C.ax1,C.aJu)
t(C.bjW,C.aDX)
t(C.ao3,C.bjW)
t(C.bjV,C.aDW)
t(C.ao1,C.bjV)
t(C.bjU,C.aDU)
t(C.anY,C.bjU)
t(C.boZ,C.aPM)
t(C.bBV,C.aRT)
t(C.bBW,C.aRU)
t(C.aJ5,C.bDK)
t(C.bdX,A.bdK)
t(C.bBY,A.a8y)
t(C.bdW,C.bBY)
w(C.aDT,A.cm)
w(C.aBY,A.cm)
w(C.aJu,A.f_)
w(C.aDU,A.cm)
v(C.bjU,C.aht)
w(C.aDW,A.cm)
v(C.bjV,C.aht)
w(C.aDX,A.cm)
v(C.bjW,C.aht)
w(C.aPM,A.f_)
w(C.aRT,A.cm)
w(C.aRU,A.cm)
v(C.bDK,A.ez)
v(C.bBY,A.jB)})()
A.jk(b.typeUniverse,JSON.parse('{"b2H":{"aw":[],"x":[]},"bgb":{"aC":[]},"arU":{"af":[],"x":[]},"aGX":{"ai":["arU"]},"V0":{"af":[],"x":[]},"anT":{"aw":[],"x":[]},"aZl":{"aw":[],"x":[]},"bjS":{"ai":["V0"]},"a0Q":{"af":[],"x":[]},"a0U":{"af":[],"x":[]},"a0S":{"af":[],"x":[]},"a0n":{"af":[],"x":[]},"aDS":{"ai":["a0Q"]},"bkg":{"ai":["a0U"]},"aDV":{"ai":["a0S"]},"a01":{"aw":[],"x":[]},"bhq":{"aC":[]},"bhh":{"aC":[]},"bho":{"ai":["a0n"]},"aLa":{"aC":[]},"bmQ":{"aC":[]},"bfy":{"aw":[],"x":[]},"anU":{"af":[],"x":[]},"anV":{"ai":["anU"]},"bsv":{"aC":[]},"aZq":{"aC":[]},"am1":{"af":[],"x":[]},"ax0":{"af":[],"x":[]},"aAZ":{"af":[],"x":[]},"am2":{"ai":["am1"]},"bgd":{"aC":[]},"RF":{"aw":[],"x":[]},"aDR":{"aC":[]},"ax1":{"ai":["ax0"]},"bfH":{"aC":[]},"aB_":{"ai":["aAZ"]},"ao2":{"af":[],"x":[]},"ao0":{"af":[],"x":[]},"anX":{"af":[],"x":[]},"ao3":{"ai":["ao2"]},"bwF":{"aC":[]},"ao1":{"ai":["ao0"]},"bmY":{"aC":[]},"anY":{"ai":["anX"]},"bmn":{"aC":[]},"Xm":{"af":[],"x":[]},"anZ":{"af":[],"x":[]},"V1":{"af":[],"x":[]},"a87":{"aw":[],"x":[]},"bmu":{"aC":[]},"u1":{"aw":[],"x":[]},"J3":{"aw":[],"x":[]},"bpk":{"ai":["Xm"]},"ao_":{"ai":["anZ"]},"anW":{"ai":["V1"]},"ata":{"af":[],"x":[]},"at4":{"af":[],"x":[]},"a1y":{"af":[],"x":[]},"afZ":{"aw":[],"x":[]},"aHw":{"ai":["ata"]},"aHt":{"ai":["at4"]},"bjY":{"aw":[],"x":[]},"bk0":{"aC":[]},"bnQ":{"aw":[],"x":[]},"bj0":{"aC":[]},"bC4":{"aw":[],"x":[]},"bre":{"aw":[],"x":[]},"aFV":{"ai":["a1y"]},"afY":{"aw":[],"x":[]},"bnP":{"aw":[],"x":[]},"afX":{"aw":[],"x":[]},"bnO":{"aw":[],"x":[]},"aFW":{"aw":[],"x":[]},"aMl":{"aw":[],"x":[]},"H7":{"aw":[],"x":[]},"at8":{"af":[],"x":[]},"a1S":{"af":[],"x":[]},"a1T":{"af":[],"x":[]},"aHv":{"ai":["at8"]},"bjZ":{"aw":[],"x":[]},"afc":{"aw":[],"x":[]},"bjX":{"aw":[],"x":[]},"bk1":{"aw":[],"x":[]},"aHu":{"ai":["a1S"]},"bpl":{"ai":["a1T"]},"b2F":{"aw":[],"x":[]},"a8U":{"af":[],"x":[]},"boZ":{"ai":["a8U"]},"boY":{"aC":[]},"awf":{"aw":[],"x":[]},"a0s":{"af":[],"x":[]},"a0r":{"af":[],"x":[]},"a_S":{"af":[],"x":[]},"a3J":{"af":[],"x":[]},"aCA":{"ai":["a0s"]},"aCz":{"ai":["a0r"]},"aBb":{"ai":["a_S"]},"bBX":{"ai":["a3J"]},"GX":{"af":[],"x":[]},"aB4":{"af":[],"x":[]},"bBV":{"ai":["GX"]},"bBW":{"ai":["aB4"]},"bBU":{"aC":[]},"awe":{"af":[],"x":[]},"aJ4":{"ai":["awe"]},"agj":{"aw":[],"x":[]},"aw8":{"af":[],"x":[]},"awd":{"af":[],"x":[]},"bqK":{"ai":["aw8"]},"aJ3":{"ai":["awd"]},"PV":{"af":[],"x":[]},"aJ5":{"ai":["PV"],"ez":[]},"bdW":{"jB":[],"fs":[]}}'))
A.Sd(b.typeUniverse,JSON.parse('{"aht":1}'))
var y={q:'\nSWAHILI THAT REAL SWAHILI SPEAKERS USE (critical): translate the MEANING and write the way a Swahili speaker in Tanzania, Kenya or eastern Congo would say it. NEVER translate word for word. Many English phrases have no literal Swahili twin and sound strange or are not understood if copied. Examples:\n- "family tree" is NOT "mti wa familia": say "ukoo" (the family line), "nasaba", or "historia ya ukoo wetu". "family book" -> "kitabu cha familia" or "kitabu cha ukoo".\n- ancestors -> "mababu" / "wazee wa zamani"; grandparents -> "babu na bibi"; great-grandparent -> "babu/bibi mkubwa"; descendants -> "wazao" / "vizazi vyetu"; generation -> "kizazi"; heritage / legacy -> "urithi", "mila na desturi"; bloodline -> "ukoo", "damu moja"; roots -> "asili yetu".\n- relatives: cousin -> "binamu"; father\'s brother -> "baba mdogo" / "baba mkubwa"; mother\'s brother -> "mjomba"; father\'s sister -> "shangazi"; mother\'s sister -> "mama mdogo" / "mama mkubwa"; nephew or niece -> "mpwa"; in-laws -> "wakwe"; brother- or sister-in-law -> "shemeji"; spouse -> "mke" (wife) / "mume" (husband) / "mwenzi wake"; firstborn -> "mzaliwa wa kwanza" / "kifungua mimba"; last-born -> "kitinda mimba"; elders -> "wazee"; clan -> "ukoo" / "kabila".\n- life events: was born -> "alizaliwa"; passed away / died -> "alifariki" / "alifariki dunia"; he married -> "alimuoa", she married -> "aliolewa na"; raised -> "alilea"; moved -> "alihamia"; blessing -> "baraka"; memories -> "kumbukumbu"; story -> "hadithi" / "simulizi"; chapter -> "sura"; page -> "ukurasa"; "our family" -> "familia yetu".\n- Use everyday words, short clear sentences and natural word order. If an idea has no good Swahili word, explain it simply instead of inventing a word. Never use a rare or strange word you are not sure about.\n- WRITE AS A NATIVE AUTHOR, NOT AS A TRANSLATOR. Build every sentence the Swahili way (short, clear, with the right subject and tense markers) and join ideas with "na", "kisha", "baadaye", "hivyo", "ndipo". Never keep the shape of an English sentence.\n- KEEP IT PLAIN AND WARM. Drop flowery English phrases and pictures that do not work in Swahili ("the tree grew wider", "bloodlines shaped nations", "carried great destinies", "sacred story", "anchors the beginning") and say the plain fact instead. Never add big claims that the facts do not give.\n- Correct Swahili grammar: noun-class agreement (mtoto mmoja, watoto watatu, kijiji kimoja, vijiji vitatu), tenses (a-li- past, a-na- now, a-ta- future, a-me- done) and the right "wa / cha / la / ya / za / vya".\n- Write people\'s names with normal capitals (Ikungu Ele, Muteleka), never in ALL CAPITALS. Place names and dates stay as they are.\n- Example. English: "Through Ekama Pele the family grew, and he had three children: Muteleka, Bembesile and Nyakasi Ebulo." Good Swahili: "Familia iliendelea kukua kupitia Ekama Pele, aliyepata watoto watatu: Muteleka, Bembesile na Nyakasi Ebulo." Bad, word for word (never write like this): "Kupitia Ekama Pele, mti ulikua mpana zaidi, ukizaa watoto watatu wa msingi."\n',z:"AI is not available right now. Please try again later.",k:"No internet connection. Try again when you are online.",B:'PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".',A:"The AI could not do that just now. Nothing was changed.",y:"The AI could not translate the book. Nothing was changed."}
var x=(function rtii(){var w=A.as
return{e2:w("aW7"),cq:w("mL"),Q:w("rR"),r:w("bl<n,n>"),c5:w("aY3"),dY:w("aY4"),fH:w("Nv"),de:w("amK"),dN:w("NE<G>"),gc:w("F_<G>"),A:w("eT<n?>"),e:w("J1"),B:w("nS"),P:w("ig"),df:w("lT"),k:w("lk"),x:w("az<~>"),U:w("N<a5U>"),V:w("N<ac>"),C:w("N<rR>"),O:w("N<u>"),c:w("N<Nv>"),b:w("N<amK>"),ac:w("N<eT<n?>>"),I:w("N<nS>"),u:w("N<ig>"),J:w("N<lT>"),_:w("N<lk>"),cl:w("N<az<ah<a9<n,@>>>>"),R:w("N<mO>"),eU:w("N<ah<+(F,F)>>"),ez:w("N<a9<n,aG>>"),gE:w("N<a9<n,n>>"),Y:w("N<a9<n,@>>"),fD:w("N<ng>"),bp:w("N<pc>"),g:w("N<m>"),ar:w("N<awq>"),v:w("N<h7>"),gy:w("N<abF>"),L:w("N<+(n,n)>"),G:w("N<+(F,F)>"),E:w("N<+(F,~())>"),bd:w("N<+(n,G,P)>"),bF:w("N<+count,id,name(G,n,n)>"),F:w("N<d5>"),s:w("N<n>"),cF:w("N<au>"),aS:w("N<js>"),dT:w("N<bdJ>"),p:w("N<x>"),Z:w("N<fs>"),D:w("N<m6>"),h:w("N<aCd>"),cC:w("N<bl7>"),fp:w("N<Lr>"),M:w("N<Lz>"),gZ:w("N<aLg>"),gA:w("N<ahy>"),e4:w("N<ahF>"),dE:w("N<aNj>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),d4:w("N<n?>"),eF:w("cB<ai<af>>"),d:w("ah<nS>"),do:w("ah<ig>"),cg:w("ah<lT>"),ax:w("ah<lk>"),fO:w("ah<a9<n,@>>"),cz:w("ah<+(n,n)>"),bC:w("ah<+count,id,name(G,n,n)>"),dy:w("ah<n>"),er:w("ah<au>"),gk:w("ah<m6>"),j:w("ah<@>"),fK:w("bw<n,n>"),d2:w("bw<n,ah<a9<n,@>>>"),a:w("a9<n,@>"),f:w("a9<@,@>"),gv:w("O<n,J4>"),cM:w("O<G,n>"),w:w("it"),g2:w("tc"),bV:w("arH"),fL:w("cs"),K:w("aG"),dc:w("h7"),fo:w("Qg<G>"),fz:w("+(n,n)"),ei:w("+scope,text(n,n)"),bn:w("+games,limit(P,G)"),d9:w("+dx,hidden(F,ah<ig>)"),cs:w("+count,id,name(G,n,n)"),N:w("n"),fT:w("ic<ig>"),ec:w("ic<n>"),gW:w("rz<F>"),X:w("bq<F>"),bW:w("dG"),W:w("b9<n>"),b4:w("b9<G>"),cI:w("jO<n>"),av:w("X<A4>"),cc:w("X<n>"),l:w("x"),gF:w("fs"),fA:w("m6"),dO:w("Hb"),bw:w("afX<n?>"),cy:w("LB"),q:w("l7"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),eK:w("ah<lk>?"),m:w("at7?"),cT:w("m?"),h5:w("+(n,n)?"),eo:w("+code,qrPayload,usesRemaining(n,n,G)?"),he:w("+qrPayload,token,usesRemaining(n,n,G)?"),gG:w("+members,trees,viewOnly(G,G,P)?"),az:w("oE?"),T:w("n?"),aD:w("dG?"),o:w("m6?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b9f=new A.bc(B.h6,B.bJ,B.h6,B.bJ)
D.agA=new A.bc(B.h6,B.ib,B.h6,B.ib)
D.b9u=new A.bc(B.jM,B.bJ,B.bJ,B.bJ)
D.b9y=new A.ax(B.cZ,1.4,B.r,-1)
D.b9J=new A.ax(B.ab,1,B.r,-1)
D.ah8=new A.aZ(140,1/0,0,1/0)
D.bb2=new A.aZ(0,1/0,64,1/0)
D.bb6=new A.aZ(0,84,0,1/0)
D.ahg=new A.aZ(130,1/0,0,1/0)
D.aGe=w([B.mt,B.tC,B.c],x.O)
D.cem=new A.a7(B.ax,B.aC,B.w,D.aGe,null,null)
D.bbS=new A.p(null,null,null,null,null,D.cem,B.m)
D.dpd=w([B.aZ,B.bW],x.O)
D.cgy=new A.a7(B.aY,B.b2,B.w,D.dpd,null,null)
D.bcc=new A.p(null,null,null,null,null,D.cgy,B.m)
D.a_i=new A.u(1,0.0784313725490196,0.0784313725490196,0.16862745098039217,B.q)
D.fP=new A.u(1,0.16470588235294117,0.08235294117647059,0.0392156862745098,B.q)
D.dtC=w([B.dD,D.a_i,D.fP],x.O)
D.cdy=new A.a7(B.aY,B.b2,B.w,D.dtC,null,null)
D.bcX=new A.p(null,null,null,null,null,D.cdy,B.m)
D.fPZ=new A.H(!0,B.bX,null,null,null,null,34,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hrm=new A.D("?",null,D.fPZ,null,null,null,null,null,null,null,null,null)
D.bgO=new A.cq(B.z,null,null,D.hrm,null)
D.XJ=new A.H(!0,null,null,null,null,null,70,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h90=new A.D("\ud83c\udf33",null,D.XJ,null,null,null,null,null,null,null,null,null)
D.ai1=new A.cq(B.z,null,null,D.h90,null)
D.hbI=new A.D("\ud83c\udfc6",null,B.M2,null,null,null,null,null,null,null,null,null)
D.bgZ=new A.cq(B.z,null,null,D.hbI,null)
D.biP=new A.fp(null,null,null,null,null,E.kI,null,null,null,null)
D.ai2=new A.cq(B.z,null,null,D.biP,null)
D.l9=new A.u(1,0.984313725490196,0.9529411764705882,0.8784313725490196,B.q)
D.fQy=new A.H(!0,D.l9,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.haH=new A.D("No books on the shelf yet.",null,D.fQy,null,null,null,null,null,null,null,null,null)
D.eLA=new A.C(B.oc,D.haH,null)
D.bhf=new A.cq(B.z,null,null,D.eLA,null)
D.fXP=new A.H(!0,D.fP,null,null,null,null,16,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hsk=new A.D("\ud83d\ude8c  On the road\u2026",null,D.fXP,null,null,null,null,null,null,null,null,null)
D.eMa=new A.C(B.ct,D.hsk,null)
D.bhI=new A.cq(B.z,null,null,D.eMa,null)
D.b_R=new A.D("\ud83e\uddfa",null,D.XJ,null,null,null,null,null,null,null,null,null)
D.bhY=new A.cq(B.z,null,null,D.b_R,null)
D.heb=new A.D("\ud83c\udfad",null,D.XJ,null,null,null,null,null,null,null,null,null)
D.bia=new A.cq(B.z,null,null,D.heb,null)
D.bib=new A.cq(B.z,null,null,A7.a_3,null)
D.aim=new A.u(1,0.8980392156862745,0.39215686274509803,0.3568627450980392,B.q)
D.ait=new A.u(1,0.08627450980392157,0.18823529411764706,0.12156862745098039,B.q)
D.bks=new A.u(1,0.058823529411764705,0.1607843137254902,0.13333333333333333,B.q)
D.bkx=new A.u(1,0.16862745098039217,0.08627450980392157,0.03137254901960784,B.q)
D.bkJ=new A.u(1,0.16862745098039217,0.14901960784313725,0.34509803921568627,B.q)
D.bkL=new A.u(1,0.7098039215686275,0.40784313725490196,0.22745098039215686,B.q)
D.bkN=new A.u(1,0.2901960784313726,0.22745098039215686,0.16470588235294117,B.q)
D.bkV=new A.u(1,0.47843137254901963,0.22745098039215686,0.09411764705882353,B.q)
D.lZ=new A.u(1,0.7058823529411765,0.3254901960784314,0.16470588235294117,B.q)
D.bkZ=new A.u(0.6666666666666666,0,0,0.06274509803921569,B.q)
D.bl3=new A.u(1,0.12156862745098039,0.23921568627450981,0.16862745098039217,B.q)
D.bl5=new A.u(1,0.07058823529411765,0.03137254901960784,0.01568627450980392,B.q)
D.bl6=new A.u(1,0.3568627450980392,0.4823529411764706,0.6509803921568628,B.q)
D.m_=new A.u(1,0.1803921568627451,0.6078431372549019,0.30980392156862746,B.q)
D.blJ=new A.u(1,0.12156862745098039,0.2,0.12549019607843137,B.q)
D.Cx=new A.u(1,0.47843137254901963,0.2901960784313726,0.1411764705882353,B.q)
D.blS=new A.u(1,0.8862745098039215,0.7529411764705882,0.4392156862745098,B.q)
D.bmb=new A.u(1,1,0.9568627450980393,0.8235294117647058,B.q)
D.bme=new A.u(1,1,0.7764705882352941,0.4196078431372549,B.q)
D.bmk=new A.u(1,0.16470588235294117,0.35294117647058826,0.22745098039215686,B.q)
D.bms=new A.u(1,0.2901960784313726,0.20784313725490197,0.1568627450980392,B.q)
D.aj8=new A.u(1,0.2901960784313726,0.24705882352941178,0.2901960784313726,B.q)
D.bmz=new A.u(1,0.30980392156862746,0.6392156862745098,0.8901960784313725,B.q)
D.a_w=new A.u(1,0.5411764705882353,0.48627450980392156,0.4,B.q)
D.ajb=new A.u(1,0.10196078431372549,0.0784313725490196,0.19607843137254902,B.q)
D.bmK=new A.u(1,0.12941176470588237,0.11764705882352941,0.2901960784313726,B.q)
D.a_y=new A.u(1,0.7490196078431373,0.9019607843137255,1,B.q)
D.bn4=new A.u(1,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.ajn=new A.u(1,0.12156862745098039,0.07450980392156863,0.043137254901960784,B.q)
D.bnt=new A.u(0.13333333333333333,0.7215686274509804,0.6901960784313725,1,B.q)
D.bnK=new A.u(1,0.043137254901960784,0.043137254901960784,0.12549019607843137,B.q)
D.boa=new A.u(1,1,0.47843137254901963,0.10196078431372549,B.q)
D.bol=new A.u(1,0.48627450980392156,0.41568627450980394,0.27450980392156865,B.q)
D.H0=new A.u(1,0.8509803921568627,0.8235294117647058,0.7529411764705882,B.q)
D.boK=new A.u(1,0.8980392156862745,0.8627450980392157,0.7843137254901961,B.q)
D.boN=new A.u(1,0.10196078431372549,0.16470588235294117,0.22745098039215686,B.q)
D.boR=new A.u(1,0.23137254901960785,0.13725490196078433,0.0784313725490196,B.q)
D.ajR=new A.u(1,0.47843137254901963,0.35294117647058826,0.1803921568627451,B.q)
D.bp8=new A.u(1,0.1411764705882353,0.10588235294117647,0.24705882352941178,B.q)
D.bpe=new A.u(1,0.5411764705882353,0.35294117647058826,0.16470588235294117,B.q)
D.bpl=new A.u(1,0.35294117647058826,0.26666666666666666,0.1411764705882353,B.q)
D.ajV=new A.u(1,0.788235294117647,0.5215686274509804,0.16862745098039217,B.q)
D.bpu=new A.u(1,0.2901960784313726,0.2627450980392157,0.3137254901960784,B.q)
D.bpY=new A.u(1,0.6039215686274509,0.47843137254901963,0.33725490196078434,B.q)
D.bq6=new A.u(1,0.16470588235294117,0.11372549019607843,0.10588235294117647,B.q)
D.bq9=new A.u(1,0.4196078431372549,0.30980392156862746,0.2,B.q)
D.bqf=new A.u(1,0.22745098039215686,0.16862745098039217,0.3607843137254902,B.q)
D.akb=new A.u(1,0.7215686274509804,0.7372549019607844,0.8470588235294118,B.q)
D.bqV=new A.u(0.3333333333333333,1,0.9529411764705882,0.7686274509803922,B.q)
D.akz=new A.u(1,0.5411764705882353,0.41568627450980394,0.2823529411764706,B.q)
D.brV=new A.u(1,0.22745098039215686,0.058823529411764705,0.06274509803921569,B.q)
D.akM=new A.u(1,0.9137254901960784,0.8470588235294118,0.7058823529411765,B.q)
D.bsh=new A.u(1,1,0.6039215686274509,0.12156862745098039,B.q)
D.He=new A.u(1,0.2901960784313726,0.17254901960784313,0.0784313725490196,B.q)
D.bsn=new A.u(1,0.7215686274509804,0.7372549019607844,0.7843137254901961,B.q)
D.bsw=new A.u(1,0.16470588235294117,0.17254901960784313,0.41568627450980394,B.q)
D.bsy=new A.u(1,0.35294117647058826,0.12156862745098039,0.12156862745098039,B.q)
D.akQ=new A.u(1,0.22745098039215686,0.35294117647058826,0.20392156862745098,B.q)
D.bsQ=new A.u(1,0.08627450980392157,0.2196078431372549,0.12156862745098039,B.q)
D.bsS=new A.u(1,0.09411764705882353,0.08627450980392157,0.2196078431372549,B.q)
D.bsV=new A.u(1,0.9607843137254902,0.9411764705882353,0.8784313725490196,B.q)
D.akY=new A.u(1,0.10196078431372549,0.06274509803921569,0.09411764705882353,B.q)
D.a0h=new A.u(1,0.10196078431372549,0.058823529411764705,0.03137254901960784,B.q)
D.btj=new A.u(1,0.5411764705882353,0.41568627450980394,0.2196078431372549,B.q)
D.btG=new A.u(1,1,0.7058823529411765,0.32941176470588235,B.q)
D.btL=new A.u(1,0.9568627450980393,1,0.6901960784313725,B.q)
D.al9=new A.u(1,1,0.5411764705882353,0.11764705882352941,B.q)
D.btS=new A.u(1,0.4196078431372549,0.2901960784313726,0.22745098039215686,B.q)
D.a0m=new A.u(1,0.7058823529411765,0.47058823529411764,0.22745098039215686,B.q)
D.bue=new A.u(1,0.4196078431372549,0.35294117647058826,0.22745098039215686,B.q)
D.buf=new A.u(1,0.9098039215686274,0.9333333333333333,0.9607843137254902,B.q)
D.Hn=new A.u(1,0.47843137254901963,0.24313725490196078,0.11372549019607843,B.q)
D.bv2=new A.u(1,0.2901960784313726,0.22745098039215686,0.11764705882352941,B.q)
D.bvD=new A.u(1,0.1843137254901961,0.36470588235294116,0.22745098039215686,B.q)
D.bvJ=new A.u(1,1,0.7686274509803922,0.4196078431372549,B.q)
D.bvN=new A.u(0,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.r6=new A.u(1,1,0.9529411764705882,0.8627450980392157,B.q)
D.bvZ=new A.u(1,0.8980392156862745,0.25882352941176473,0.10588235294117647,B.q)
D.bw2=new A.u(1,0.08235294117647059,0.11372549019607843,0.16862745098039217,B.q)
D.bw8=new A.u(0.4,1,0.9450980392156862,0.7215686274509804,B.q)
D.bwa=new A.u(1,0.4196078431372549,0.2901960784313726,0.16470588235294117,B.q)
D.alW=new A.u(1,0.7098039215686275,0.396078431372549,0.11372549019607843,B.q)
D.am_=new A.u(1,0.8509803921568627,0.6980392156862745,0.4196078431372549,B.q)
D.Ht=new A.u(1,0.5411764705882353,0.35294117647058826,0.2,B.q)
D.a0I=new A.u(0.13333333333333333,0.7215686274509804,0.6039215686274509,0.35294117647058826,B.q)
D.am8=new A.u(1,0.3568627450980392,0.22745098039215686,0.13333333333333333,B.q)
D.bxp=new A.u(1,0.23137254901960785,0.16470588235294117,0.4196078431372549,B.q)
D.bxG=new A.u(1,1,0.6039215686274509,0.1803921568627451,B.q)
D.by8=new A.u(1,1,0.9411764705882353,0.6274509803921569,B.q)
D.byh=new A.u(1,0.788235294117647,0.6274509803921569,0.30980392156862746,B.q)
D.amz=new A.u(1,0.8470588235294118,0.796078431372549,0.6901960784313725,B.q)
D.a0U=new A.u(1,0.4196078431372549,0.35294117647058826,0.34509803921568627,B.q)
D.byt=new A.u(1,0.4196078431372549,0.2901960784313726,0.2196078431372549,B.q)
D.byJ=new A.u(1,0.34509803921568627,0.3764705882352941,0.43137254901960786,B.q)
D.a1_=new A.u(1,0.22745098039215686,0.16470588235294117,0.13333333333333333,B.q)
D.bz0=new A.u(1,0.8509803921568627,0.7843137254901961,0.6274509803921569,B.q)
D.bzh=new A.u(1,0.5450980392156862,0.17254901960784313,0.23137254901960785,B.q)
D.a13=new A.u(1,0.06666666666666667,0.058823529411764705,0.16470588235294117,B.q)
D.bzm=new A.u(1,0.8509803921568627,0.3843137254901961,0.3568627450980392,B.q)
D.amT=new A.u(1,1,0.9098039215686274,0.6901960784313725,B.q)
D.amV=new A.u(1,0.3568627450980392,0.22745098039215686,0.07058823529411765,B.q)
D.bzF=new A.u(1,0.8509803921568627,0.7607843137254902,0.611764705882353,B.q)
D.an1=new A.u(1,0.10196078431372549,0.1411764705882353,0.2,B.q)
D.bA6=new A.u(1,0.9019607843137255,0.8117647058823529,0.6274509803921569,B.q)
D.bAa=new A.u(1,0.5411764705882353,0.47843137254901963,0.4,B.q)
D.bAh=new A.u(1,0.8509803921568627,1,0.41568627450980394,B.q)
D.bAq=new A.u(1,0.10196078431372549,0.10196078431372549,0.12156862745098039,B.q)
D.bAz=new A.u(1,0.29411764705882354,0.4196078431372549,0.47843137254901963,B.q)
D.bBb=new A.u(1,0.8980392156862745,0.7529411764705882,0.47843137254901963,B.q)
D.bBH=new A.u(1,0.9607843137254902,0.8705882352941177,0.7019607843137254,B.q)
D.h4G=new A.D("None \u2014 root ancestor",null,null,null,null,null,null,null,null,null,null,null)
D.bFc=new A.eT(null,D.h4G,B.fn,null,x.A)
D.he2=new A.D("None",null,null,null,null,null,null,null,null,null,null,null)
D.bFe=new A.eT(null,D.he2,B.fn,null,x.A)
D.bFM=new A.bh(38e5)
D.bGu=new A.iQ(0,10,0,10)
D.bGP=new A.iQ(0,4,0,4)
D.bGS=new A.R(0,4,5,0)
D.bH7=new A.R(10,10,14,10)
D.bHi=new A.iQ(10,4,10,4)
D.bHr=new A.iQ(10,8,10,8)
D.bHs=new A.R(10,8,8,8)
D.bHX=new A.R(12,6,12,2)
D.bIf=new A.R(14,0,14,6)
D.bIj=new A.R(14,10,6,6)
D.bIk=new A.R(14,12,14,0)
D.bIo=new A.R(14,12,14,8)
D.bIr=new A.R(14,12,8,14)
D.bIv=new A.iQ(14,14,14,14)
D.bIO=new A.R(14,6,14,40)
D.bIR=new A.R(14,8,14,30)
D.bJe=new A.R(16,2,16,10)
D.bJp=new A.R(16,6,16,30)
D.bJr=new A.R(16,6,16,8)
D.bJH=new A.R(18,10,18,4)
D.bJJ=new A.R(18,12,18,0)
D.bJQ=new A.R(18,14,12,4)
D.apx=new A.R(18,16,18,8)
D.bK7=new A.R(18,20,18,22)
D.bKc=new A.R(18,30,18,30)
D.bKu=new A.R(20,10,12,20)
D.bKx=new A.R(20,11,20,11)
D.bKJ=new A.R(20,18,16,18)
D.bKL=new A.R(20,18,20,6)
D.bLz=new A.R(24,32,24,28)
D.bLA=new A.R(24,36,24,32)
D.bLD=new A.R(26,26,24,14)
D.bLR=new A.R(2,4,2,8)
D.bLV=new A.R(30,0,30,0)
D.bM5=new A.R(38,22,22,22)
D.apY=new A.R(40,24,24,24)
D.bM7=new A.iQ(40,40,40,40)
D.bM9=new A.R(46,30,30,30)
D.bMC=new A.R(56,40,40,40)
D.bMF=new A.R(1.25,1.25,1.25,1.25)
D.bMG=new A.R(60,0,60,0)
D.bMK=new A.R(6,14,6,16)
D.bMO=new A.R(6,4,12,0)
D.bMS=new A.R(6,6,10,2)
D.bN_=new A.iQ(7,3,7,3)
D.bNw=new A.R(5,1.5,5,1.5)
D.bNH=new A.R(6,2.5,6,2.5)
D.hmp=new A.D("Family Games",null,B.js,null,null,null,null,null,null,null,null,null)
D.h3f=new A.D("Quizzes, stories by the fire and tests made from the people in this tree. Win Family Stars.",null,B.XC,null,null,null,null,null,null,null,null,null)
D.cQa=w([D.hmp,D.h3f],x.p)
D.bCG=new A.fv(B.ah,B.e,B.i,B.B,null,B.p,null,0,D.cQa,null)
D.bO7=new A.bu(1,B.b9,D.bCG,null)
D.hqU=new A.D("Signature",null,B.nH,null,null,null,null,null,null,null,null,null)
D.bOa=new A.bu(1,B.b9,D.hqU,null)
D.hiP=new A.D("MADE BY THE ONE WHO PLANTED THE TREE",null,U.uG,null,null,null,null,null,null,null,null,null)
D.bOI=new A.bu(1,B.b9,D.hiP,null)
D.hnV=new A.D("Tell the AI what to fix",null,B.dv,null,null,null,null,null,null,null,null,null)
D.bP_=new A.bu(1,B.b9,D.hnV,null)
D.hpY=new A.D("Worksheets",null,B.b_m,null,null,null,null,null,null,null,null,null)
D.fYM=new A.H(!0,E.aiS,null,null,null,null,13,B.cD,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hoM=new A.D("Track your project spending",null,D.fYM,null,null,null,null,null,null,null,null,null)
D.dfn=w([D.hpY,B.at,D.hoM],x.p)
D.bCj=new A.fv(B.ah,B.e,B.i,B.B,null,B.p,null,0,D.dfn,null)
D.bP5=new A.bu(1,B.b9,D.bCj,null)
D.fTs=new A.H(!0,E.kI,null,null,null,null,18,B.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3P=new A.D("FAMILY LIBRARY",null,D.fTs,null,null,null,null,null,null,null,null,null)
D.bPn=new A.bu(1,B.b9,D.h3P,null)
D.Qe=new C.J1("leather","","",0,"gold",25,"middle","double","leather","",!0,"classic")
D.xn=new C.J2(0,"male")
D.p5=new C.J2(1,"female")
D.zU=new C.J2(2,"unknown")
D.vt=new C.ao4(0,"owner")
D.Qf=new C.ao4(1,"editor")
D.lg=new C.ao4(2,"viewer")
D.arY=new A.a_(61199,"MaterialIcons",!1)
D.bUO=new A.a_(61504,"MaterialIcons",!1)
D.bUP=new A.a_(61505,"MaterialIcons",!1)
D.bUS=new A.a_(61587,"MaterialIcons",!1)
D.bVX=new A.a_(63034,"MaterialIcons",!0)
D.bWf=new A.a_(63153,"MaterialIcons",!1)
D.bWL=new A.a_(63429,"MaterialIcons",!1)
D.au8=new A.a_(984520,"MaterialIcons",!1)
D.bVt=new A.a_(62776,"MaterialIcons",!1)
D.bZg=new A.ae(D.bVt,26,B.b8,null,null,null)
D.bTH=new A.a_(57648,"MaterialIcons",!1)
D.bZC=new A.ae(D.bTH,14,B.c,null,null,null)
D.bZU=new A.ae(B.Is,17,null,null,null,null)
D.c_0=new A.ae(B.QM,null,B.bW,null,null,null)
D.c_r=new A.ae(E.a4L,null,null,null,null,null)
D.c_u=new A.ae(B.jn,18,E.kI,null,null,null)
D.a4v=new A.a_(62044,"MaterialIcons",!1)
D.c_A=new A.ae(D.a4v,null,B.aZ,null,null,null)
D.c_H=new A.ae(B.A6,18,B.c,null,null,null)
D.c0o=new A.ae(B.eb,16,null,null,null,null)
D.c0w=new A.ae(D.a4v,32,B.aZ,null,null,null)
D.c0Q=new A.ae(E.arZ,18,B.cZ,null,null,null)
D.c1Y=new A.ae(B.ID,22,B.aD,null,null,null)
D.c2c=new A.ae(B.eb,22,B.b8,null,null,null)
D.c2o=new A.ae(Y.a4A,22,B.c,null,null,null)
D.c2v=new A.ae(B.vC,52,B.c,null,null,null)
D.c2F=new A.ae(B.ID,30,B.aD,null,null,null)
D.c30=new A.ae(B.IA,null,B.c,null,null,null)
D.auU=new A.ae(B.vN,22,B.c,null,null,null)
D.c39=new A.ae(B.eb,17,null,null,null,null)
D.c3y=new A.ae(B.xz,26,B.cZ,null,null,null)
D.c4k=new A.ae(B.a4Y,16,null,null,null,null)
D.c56=new A.ae(B.vC,24,B.c,null,null,null)
D.c5c=new A.ae(B.QK,20,B.ug,null,null,null)
D.c5i=new A.ae(B.Ir,null,B.bW,null,null,null)
D.c5r=new A.ae(B.jn,18,B.c,null,null,null)
D.c71=new A.ae(B.es,16,B.ab,null,null,null)
D.c7d=new A.ae(D.a4v,20,B.aZ,null,null,null)
D.avl=new A.ae(B.h3,20,null,null,null,null)
D.c7N=new A.ae(B.cE,18,D.l9,null,null,null)
D.c83=new A.ae(B.Aj,28,B.c,null,null,null)
D.c8f=new A.ae(B.Qy,null,B.fs,null,null,null)
D.c8z=new A.ae(B.Aj,24,B.c,null,null,null)
D.c91=new A.ae(B.vC,null,B.aZ,null,null,null)
D.c92=new A.ae(B.jH,20,B.cZ,null,null,null)
D.c9o=new A.ae(B.Is,16,null,null,null,null)
D.caX=new A.ee(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B.jE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.f_,!0,null,null,null,null)
D.aw6=new C.a87(10,null)
D.cbt=new C.a87(12,null)
D.cbu=new C.a87(14,null)
D.dya=w([B.bv,B.aZ,B.fC,B.b8],x.O)
D.ccE=new A.a7(B.ax,B.aC,B.w,D.dya,null,null)
D.buP=new A.u(1,0.5411764705882353,0.35294117647058826,0.16862745098039217,B.q)
D.bBi=new A.u(1,0.23137254901960785,0.13725490196078433,0.07058823529411765,B.q)
D.dbn=w([D.buP,D.bBi],x.O)
D.ccR=new A.a7(B.aY,B.b2,B.w,D.dbn,null,null)
D.drn=w([B.fp,B.hb,B.fC],x.O)
D.ccX=new A.a7(B.ax,B.aC,B.w,D.drn,null,null)
D.alL=new A.u(1,0.16470588235294117,0.09019607843137255,0.047058823529411764,B.q)
D.bl7=new A.u(1,0.08627450980392157,0.043137254901960784,0.0196078431372549,B.q)
D.ddR=w([D.alL,D.bl7],x.O)
D.cdz=new A.a7(B.aY,B.b2,B.w,D.ddR,null,null)
D.bp_=new A.u(1,0.2901960784313726,0.16470588235294117,0.08235294117647059,B.q)
D.aFu=w([D.bp_,D.alL],x.O)
D.cdS=new A.a7(B.ax,B.aC,B.w,D.aFu,null,null)
D.akr=new A.u(1,0.6039215686274509,0.3176470588235294,0.1568627450980392,B.q)
D.brM=new A.u(1,0.35294117647058826,0.16470588235294117,0.07058823529411765,B.q)
D.dqp=w([D.akr,D.brM],x.O)
D.cex=new A.a7(B.a5,B.a9,B.w,D.dqp,null,null)
D.dG6=w([B.bD,B.nY],x.O)
D.cez=new A.a7(B.aY,B.b2,B.w,D.dG6,null,null)
D.buK=new A.u(1,0.9137254901960784,0.8509803921568627,0.7019607843137254,B.q)
D.dH7=w([D.buK,D.l9,D.l9,I.OI],x.O)
D.dK_=w([0,0.07,0.9,1],x.n)
D.cf3=new A.a7(B.a5,B.a9,B.w,D.dH7,D.dK_,null)
D.cfc=new A.a7(B.ax,B.aC,B.w,B.UI,null,null)
D.d8J=w([B.aB,D.lZ],x.O)
D.cff=new A.a7(B.a5,B.a9,B.w,D.d8J,null,null)
D.dFD=w([B.b8,B.aZ,B.bW],x.O)
D.cgk=new A.a7(B.ax,B.aC,B.w,D.dFD,null,null)
D.ckK=w([10,20,30],x.t)
D.cuN=w([-1,-0.4,0.3,1],x.n)
D.cCm=w([B.bv,B.b8,B.fp],x.O)
D.cCu=w([B.bj,B.aB,B.kH],x.O)
D.cCx=w(["\xd7","\xf7","100","0","\u221e","%"],x.s)
D.cDg=w([30,140,262,360],x.n)
D.bt0=new A.u(1,0.07058823529411765,0.20784313725490197,0.1803921568627451,B.q)
D.cIT=w([D.bt0,E.alj],x.O)
D.eG7=new A.m(1,2)
D.fBe=new A.d5(B.bd,D.eG7,3)
D.aCj=w([D.fBe],x.F)
D.cQs=w([B.hn,B.ci,B.fB],x.O)
D.cTj=w([B.bQ,B.bx,B.bt],x.O)
D.bQd=new C.vg("classic","Classic leather","Gold-edged brown leather",D.aFu,E.kI,E.kI,"\u2766",B.K,!0,!1,!1,!1)
D.bkc=new A.u(1,0.23137254901960785,0.12156862745098039,0.054901960784313725,B.q)
D.bzY=new A.u(1,0.10980392156862745,0.058823529411764705,0.027450980392156862,B.q)
D.dhj=w([D.bkc,D.bzY],x.O)
D.alm=new A.u(1,0.9490196078431372,0.8235294117647058,0.47843137254901963,B.q)
D.bQ8=new C.vg("ornate","Ornate gold","Double gold border and flourishes",D.dhj,D.alm,D.alm,"\u2726",B.K,!0,!0,!0,!1)
D.bow=new A.u(1,0.9647058823529412,0.9137254901960784,0.7843137254901961,B.q)
D.bvx=new A.u(1,0.9019607843137255,0.8274509803921568,0.6392156862745098,B.q)
D.d7p=w([D.bow,D.bvx],x.O)
D.bQ7=new C.vg("parchment","Parchment","Old paper with dark ink",D.d7p,D.Hn,L.jj,"\u2767",B.K,!0,!1,!1,!0)
D.aiv=new A.u(1,0.984313725490196,0.9686274509803922,0.9333333333333333,B.q)
D.by5=new A.u(1,0.9450980392156862,0.9176470588235294,0.8588235294117647,B.q)
D.dDu=w([D.aiv,D.by5],x.O)
D.bst=new A.u(1,0.6039215686274509,0.5607843137254902,0.47058823529411764,B.q)
D.bxj=new A.u(1,0.16862745098039217,0.16862745098039217,0.16862745098039217,B.q)
D.bQa=new C.vg("minimal","Clean paper","Plain and elegant, like a printed book",D.dDu,D.bst,D.bxj,"",B.K,!0,!0,!1,!0)
D.bQc=new C.vg("midnight","Midnight","Deep blue with silver stars",K.aFO,B.cG,B.cm,"\u2727",B.K,!0,!0,!1,!1)
D.bQ6=new C.vg("emerald","Emerald library","Green cloth, title on the left",W.aCK,E.kI,B.hd,"\u25c6",B.aU,!0,!1,!1,!1)
D.byC=new A.u(1,0.24705882352941178,0.0392156862745098,0.0392156862745098,B.q)
D.dBm=w([B.eF,D.byC],x.O)
D.btR=new A.u(1,0.9411764705882353,0.6588235294117647,0.7215686274509804,B.q)
D.bv7=new A.u(1,0.9882352941176471,0.9058823529411765,0.9254901960784314,B.q)
D.bQb=new C.vg("rose","Rose vintage","Burgundy with rose-gold lettering",D.dBm,D.btR,D.bv7,"\u2740",B.K,!0,!1,!0,!1)
D.dGJ=w([B.cu,F.nl],x.O)
D.bQ9=new C.vg("modern","Modern","Dark, bold, left-aligned",D.dGJ,B.aH,B.c,"",B.aU,!1,!0,!1,!1)
D.a6Y=w([D.bQd,D.bQ8,D.bQ7,D.bQa,D.bQc,D.bQ6,D.bQb,D.bQ9],A.as("N<vg>"))
D.cWn=w(["Nairobi","Lagos","Accra","Kampala","Dar es Salaam","Kigali","Addis Ababa","Dakar"],x.s)
D.dGv=w(["I am because we are","Good morning","Big river","Come and eat"],x.s)
D.bQo=new C.lT('What does "Ubuntu" mean?',D.dGv,0,"Ubuntu means a person is a person through other people.","Listen, children. Ubuntu is an old word: I am because we are. Nobody grows alone.","culture",20)
D.d9w=w(["Bibi","Babu","Dada","Kaka"],x.s)
D.bQr=new C.lT("In Swahili, what do we call a grandmother?",D.d9w,0,"Bibi is grandmother. Babu is grandfather.","Your grandmother is Bibi, and your grandfather is Babu. Say it with respect.","culture",20)
D.d9m=w(["Babu","Mama","Baba","Dada"],x.s)
D.bQm=new C.lT("In Swahili, what do we call a grandfather?",D.d9m,0,"Babu is grandfather.","Babu is the grandfather, the one who keeps the old stories.","culture",20)
D.daT=w(["Dada","Kaka","Bibi","Mtoto"],x.s)
D.bQq=new C.lT("What is a sister called in Swahili?",D.daT,0,"Dada is sister. Kaka is brother.","A sister is Dada and a brother is Kaka. Brothers and sisters carry each other.","culture",20)
D.dgG=w(["Kaka","Dada","Babu","Mzee"],x.s)
D.bQn=new C.lT("What is a brother called in Swahili?",D.dgG,0,"Kaka is brother.","A brother is Kaka. Look after your Kaka and your Dada.","culture",20)
D.d9l=w(["Baba","Mama","Bibi","Kaka"],x.s)
D.bQy=new C.lT("Which word means father in Swahili?",D.d9l,0,"Baba is father and Mama is mother.","Baba is father and Mama is mother. They are the roots of the home.","culture",20)
D.dHM=w(["Unity is strength","Rain is coming","The market is open","The night is long"],x.s)
D.bQx=new C.lT('"Umoja ni nguvu" means...',D.dHM,0,"Together we are strong.","Umoja ni nguvu: unity is strength. One stick breaks, but a bundle of sticks does not.","culture",20)
D.dEh=w(["Little by little fills the measure","Big rivers need bridges","Cows love green grass","Fire needs wood"],x.s)
D.bQz=new C.lT('"Haba na haba hujaza kibaba" teaches us...',D.dEh,0,"Small steps add up to great things.","Haba na haba hujaza kibaba: little by little fills the measure. Patience builds a family.","culture",20)
D.de0=w(["Everyone helps to raise the children","Villages must be big","Children build houses","Only parents teach"],x.s)
D.bQw=new C.lT('The African saying "It takes a village to raise a child" means...',D.de0,0,"Aunts, uncles, elders and neighbours all help.","It takes a whole village to raise a child. Aunties, uncles, elders and neighbours all teach.","culture",20)
D.dI4=w(["The elders","The market","The river","The drum"],x.s)
D.bQs=new C.lT("Who is the traditional keeper of the family stories?",D.dI4,0,"Elders hold the memory of the family.","The elders are a library that walks. When an elder is gone, a library burns, so we listen while we can.","culture",20)
D.d_I=w(["To share stories and wisdom","To race each other","To hide from the sun","To count cows"],x.s)
D.bQp=new C.lT("Why do families sit round the fire at night?",D.d_I,0,"The fire is where the old teach the young.","At night we sit round the fire. The flames are warm, and the stories are warmer.","culture",20)
D.dGL=w(["Let us all pull together","A kind of fish","A long road","A rain dance"],x.s)
D.bQu=new C.lT('What does "Harambee" mean?',D.dGL,0,"Harambee: everyone pulls together.","Harambee! It means let us all pull together, like many hands on one rope.","culture",20)
D.dk2=w(["An elder","A baby","A market","A cow"],x.s)
D.bQt=new C.lT('"Mzee" is a respectful word for...',D.dk2,0,"We honour our Mzee.","Mzee is how we greet an elder with honour. We bow our heads and listen.","culture",20)
D.dBb=w(["Respect for an elder","Hunger","Sleepiness","A race"],x.s)
D.bQv=new C.lT('What does "Shikamoo" show?',D.dBb,0,"Children greet elders with Shikamoo, and the elder answers Marahaba.","Shikamoo is how a child greets an elder, and the elder says Marahaba. Respect travels both ways.","culture",20)
D.aCF=w([D.bQo,D.bQr,D.bQm,D.bQq,D.bQn,D.bQy,D.bQx,D.bQz,D.bQw,D.bQs,D.bQp,D.bQu,D.bQt,D.bQv],x.J)
D.d4c=w([90,360],x.n)
D.d6V=w([B.bW,B.bq],x.O)
D.bux=new A.u(1,0.9372549019607843,0.9647058823529412,0.9372549019607843,B.q)
D.d7F=w([D.aiv,D.bux],x.O)
D.d8r=w([-1,-0.3,0.4,1],x.n)
D.d9s=w([0,0.45,0.72,0.92,1],x.n)
D.bos=new A.u(1,0.054901960784313725,0.10196078431372549,0.09019607843137255,B.q)
D.d9P=w([D.bos,B.bA],x.O)
D.bm6=new A.u(1,0.4196078431372549,0.1803921568627451,0.37254901960784315,B.q)
D.anb=new A.u(1,0.8784313725490196,0.5411764705882353,0.27058823529411763,B.q)
D.daw=w([B.dD,D.bm6,D.anb],x.O)
D.dbH=w([B.be,B.fA,B.pQ],x.O)
D.bp1=new A.u(1,0.23137254901960785,0.16862745098039217,0.20392156862745098,B.q)
D.bxb=new A.u(1,0.22745098039215686,0.1568627450980392,0.1411764705882353,B.q)
D.blN=new A.u(1,0.1411764705882353,0.09019607843137255,0.0784313725490196,B.q)
D.dbN=w([D.bp1,D.bxb,D.blN],x.O)
D.dca=w(["Rewrite the whole book in natural, professional Swahili","Correct the spelling in the whole book",'Change the word "tree" to the right Swahili word',"Use simple words everyone understands","Make every page a little shorter"],x.s)
D.dck=w(["Really, Babu?","Eh! I did not know that.","Tell us more!","Wow...","Mmm, I see.","Ooh, that is a good one."],x.s)
D.hWg=new C.afB(78,424,48,44,56)
D.hWe=new C.afB(214,396,34,34,42)
D.hWf=new C.afB(442,452,56,50,64)
D.aDD=w([D.hWg,D.hWe,D.hWf],A.as("N<afB>"))
D.dcV=w(["Farmer","Teacher","Nurse","Driver","Builder","Trader","Doctor","Tailor"],x.s)
D.bl0=new A.u(1,0.4196078431372549,0.19607843137254902,0.08627450980392157,B.q)
D.bqU=new A.u(1,0.2901960784313726,0.13333333333333333,0.06274509803921569,B.q)
D.dJW=w([D.akr,D.bl0,D.bqU],x.O)
D.bQe=new C.vh("leather","Leather",D.dJW,"vintage")
D.dl8=w([B.di,B.Hc,Ad.a_N],x.O)
D.bQl=new C.vh("midnight","Midnight",D.dl8,"starry")
D.dbI=w([B.eu,B.el,B.lC],x.O)
D.bQk=new C.vh("forest","Forest",D.dbI,"story")
D.dMf=w([B.ev,B.eF,B.kK],x.O)
D.bQh=new C.vh("burgundy","Burgundy",D.dMf,"royal")
D.cSP=w([B.aB,B.ne,B.nO],x.O)
D.bQi=new C.vh("royal","Royal",D.cSP,"royal")
D.deA=w([B.bx,B.cu,F.nl],x.O)
D.bQf=new C.vh("charcoal","Charcoal",D.deA,"geo")
D.dK4=w([B.cj,B.e1,B.wZ],x.O)
D.bQj=new C.vh("sunset","Sunset",D.dK4,"sunset")
D.dKS=w([B.fA,B.zc,B.a_R],x.O)
D.bQg=new C.vh("ocean","Ocean",D.dKS,"band")
D.AN=w([D.bQe,D.bQl,D.bQk,D.bQh,D.bQi,D.bQf,D.bQj,D.bQg],A.as("N<vh>"))
D.df9=w(["classic","ornate","parchment","minimal","midnight","emerald","rose","modern"],x.s)
D.dfT=w([B.ao,B.aM,B.a_],x.O)
D.dhq=w([B.eF,B.el,B.di,B.j4,B.ze,B.cZ,B.kj,B.cU,B.df],x.O)
D.dhr=w(["Make the cover dark blue with silver letters","Put the title at the top and make it bigger","Use a star sky and a heart picture","Add our family name under the title"],x.s)
D.fBf=new A.d5(B.dJ,B.dQ,8)
D.dhD=w([D.fBf],x.F)
D.diX=w([B.c8,B.e1,B.kf],x.O)
D.bmY=new A.u(1,0.0196078431372549,0.03137254901960784,0.12156862745098039,B.q)
D.brc=new A.u(1,0.22745098039215686,0.16470588235294117,0.3843137254901961,B.q)
D.bvs=new A.u(1,0.5411764705882353,0.2901960784313726,0.3686274509803922,B.q)
D.dje=w([D.bmY,G.alT,D.brc,D.bvs,D.anb],x.O)
D.djy=w(["each","pcs","boxes","bags","hours","days","sq ft","gallons","lbs","ft","other"],x.s)
D.djP=w(["Yes! \ud83c\udf89","Hongera!","We did it!","Eeh, well done!"],x.s)
D.bko=new A.u(1,0.8509803921568627,0.6431372549019608,0.2549019607843137,B.q)
D.bqw=new A.u(1,0.5411764705882353,0.35294117647058826,0.11764705882352941,B.q)
D.dkm=w([D.bko,D.ajV,D.bqw],x.O)
D.dl3=w([B.c8,B.hM],x.O)
D.dl9=w([G.nR,B.iv,G.aiH,B.d0],x.O)
D.dmS=w([B.d0,G.nR,B.iv,D.m_,B.d0],x.O)
D.dnB=w([B.aQ,B.CP,B.z2],x.O)
D.f32=new A.y(-0.65,0.6)
D.fgA=new A.y(-0.2,0.95)
D.fhT=new A.y(0.25,0.95)
D.f6D=new A.y(0.7,0.6)
D.fiu=new A.y(1,0.1)
D.dot=w([An.Wv,D.f32,D.fgA,D.fhT,D.f6D,D.fiu],x.G)
D.btk=new A.u(1,0.5411764705882353,0.35294117647058826,0.2823529411764706,B.q)
D.bzQ=new A.u(1,0.4196078431372549,0.25098039215686274,0.20392156862745098,B.q)
D.bo_=new A.u(1,0.24705882352941178,0.1450980392156863,0.18823529411764706,B.q)
D.doA=w([D.btk,D.bzQ,D.bo_],x.O)
D.doG=w([B.bO,B.c3,B.dH,B.aQ],x.O)
D.dpe=w([B.i0,B.cj,B.v3],x.O)
D.dpE=w(["kahoot","fire","catch","plant","who","journey","lineup","school"],x.s)
D.dpR=w([B.fp,B.cZ],x.O)
D.buT=new A.u(1,0.1411764705882353,0.2980392156862745,0.21176470588235294,B.q)
D.dqk=w([D.buT,D.ait],x.O)
D.dqw=w([B.cY,B.fQ,B.h_],x.O)
D.dqJ=w([B.aH,B.bq,B.di],x.O)
D.drk=w([B.ek,B.dq,B.el],x.O)
D.drJ=w([B.dV,B.di,B.Hc],x.O)
D.drN=w([B.bw,B.nb,B.df],x.O)
D.ds4=w(["\ud83e\udd47","\ud83e\udd48","\ud83e\udd49"],x.s)
D.bu5=new A.u(1,0.6352941176470588,0.4745098039215686,0.24313725490196078,B.q)
D.bsd=new A.u(1,0.27450980392156865,0.20392156862745098,0.12156862745098039,B.q)
D.dsr=w([D.bu5,D.ajR,D.bsd],x.O)
D.dtk=w(["7","3","+","42","\u03c0","\u2211"],x.s)
D.duu=w([1,0,7,6,3,2],x.t)
D.a8_=w(["leather","linen","plain","stars","rays"],x.s)
D.duG=w([0.5,2,3.6],x.n)
D.dvh=w(["Pole, child. Listen again:","Do not worry. Even elders learn twice:","Eh, so close! Remember:"],x.s)
D.bYu=new A.a_(983781,"MaterialIcons",!1)
D.aF8=w([B.QM,B.hS,B.kS,B.ij,F.aug,B.IP,B.rt,D.bYu,K.atU,B.E7,B.ry,B.m9],A.as("N<a_>"))
D.a83=w(["double","single","corners","none"],x.s)
D.bQ3=new C.A4("Little Seed","\ud83c\udf31",0)
D.bQ5=new C.A4("Young Listener","\ud83d\udc42",40)
D.bQ4=new C.A4("Storyteller","\ud83e\ude98",120)
D.bQ2=new C.A4("Village Pride","\ud83c\udfe1",300)
D.bQ0=new C.A4("Keeper of Roots","\ud83c\udf33",700)
D.bQ1=new C.A4("Elder of the Fire","\ud83d\udd25",1500)
D.aFa=w([D.bQ3,D.bQ5,D.bQ4,D.bQ2,D.bQ0,D.bQ1],A.as("N<A4>"))
D.dwB=w([B.d1,B.bl,B.cU],x.O)
D.dwT=w([],x.C)
D.EI=w([],x.u)
D.aPv=new A.m(225,528)
D.f4K=new A.y(D.aPv,1)
D.eGT=new A.m(350,548)
D.fbq=new A.y(D.eGT,0.95)
D.aPp=new A.m(158,656)
D.fbj=new A.y(D.aPp,1.12)
D.eHG=new A.m(92,544)
D.f08=new A.y(D.eHG,0.93)
D.eGW=new A.m(398,614)
D.f70=new A.y(D.eGW,1.04)
D.eGK=new A.m(318,662)
D.eWi=new A.y(D.eGK,1.1)
D.a8b=w([D.f4K,D.fbq,D.fbj,D.f08,D.f70,D.eWi],A.as("N<+(m,F)>"))
D.dz6=w(["Vizuri sana! That is very good.","Hongera! Congratulations, my child.","Safi! You listened well.","Asante, child. The fire is proud of you."],x.s)
D.dzH=w(["\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe","\ud83d\udc69\ud83c\udfff","\ud83d\udc69\ud83c\udffd","\ud83d\udc69\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb3","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb3","\ud83e\uddd5","\ud83d\udc69\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc69\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dAQ=w([B.d0,G.nR,B.iv,D.m_,B.d0,B.iv],x.O)
D.dCk=w([B.as,B.fQ,B.j4],x.O)
D.dD2=w([-70,58],x.n)
D.dD4=w([-70,-30,20],x.n)
D.dEe=w([B.bw,B.nb,B.a0V],x.O)
D.dEx=w(["\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe","\ud83d\udc68\ud83c\udfff","\ud83d\udc68\ud83c\udffd","\ud83e\uddd4\u200d\u2642\ufe0f","\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc68\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.e0s=new C.mr("construction","Construction","Jobsite & builds",B.rx)
D.e0z=new C.mr("house","Home Build","Houses & rooms",B.vE)
D.e0p=new C.mr("grocery","Grocery","Store & pantry",B.a5s)
D.e0o=new C.mr("calculator","Calculations","Math & estimates",B.QT)
D.e0x=new C.mr("lumber","Materials","Lumber & supplies",B.IM)
D.e0l=new C.mr("kitchen","Kitchen","Remodel & meals",A3.Rf)
D.bYr=new A.a_(983756,"MaterialIcons",!1)
D.e0q=new C.mr("landscape","Landscaping","Yard & garden",D.bYr)
D.e0k=new C.mr("plumbing","Plumbing","Pipes & water",B.qi)
D.e0A=new C.mr("electrical","Electrical","Wiring & power",B.fT)
D.e0i=new C.mr("store","Retail Shop","Daily business",B.kr)
D.e0j=new C.mr("paint_remodel","Paint & Remodel","Colors & walls",A3.Ra)
D.bXM=new A.a_(983311,"MaterialIcons",!1)
D.e0w=new C.mr("roofing","Roofing","Roofs & exteriors",D.bXM)
D.bYE=new A.a_(983986,"MaterialIcons",!1)
D.e0h=new C.mr("warehouse","Warehouse","Storage & stock",D.bYE)
D.e0u=new C.mr("vehicles","Vehicles","Fleet & transport",B.E3)
D.bVv=new A.a_(62785,"MaterialIcons",!1)
D.e0n=new C.mr("farm","Farm","Crops & livestock",D.bVv)
D.e0m=new C.mr("restaurant","Restaurant","Food & catering",B.vL)
D.e0t=new C.mr("tools","Tools","Workshop gear",B.E_)
D.e0y=new C.mr("wallet","Cash & Wallet","Quick spending",B.jH)
D.e0v=new C.mr("concrete","Concrete","Foundation work",F.asY)
D.e0r=new C.mr("blueprint","Blueprint","Plans & design",As.asv)
D.a8A=w([D.e0s,D.e0z,D.e0p,D.e0o,D.e0x,D.e0l,D.e0q,D.e0k,D.e0A,D.e0i,D.e0j,D.e0w,D.e0h,D.e0u,D.e0n,D.e0m,D.e0t,D.e0y,D.e0v,D.e0r],A.as("N<mr>"))
D.dFe=w([B.bu,B.bl],x.O)
D.dG7=w([B.iK,B.oN,B.e7],x.O)
D.akF=new A.u(1,0.8862745098039215,0.10588235294117647,0.23529411764705882,B.q)
D.alF=new A.u(1,0.07450980392156863,0.40784313725490196,0.807843137254902,B.q)
D.bsx=new A.u(1,0.8470588235294118,0.6196078431372549,0,B.q)
D.bjT=new A.u(1,0.14901960784313725,0.5372549019607843,0.047058823529411764,B.q)
D.aGm=w([D.akF,D.alF,D.bsx,D.bjT],x.O)
D.dHp=w(["Oooh!","Pole!","Eh, so close!"],x.s)
D.a8K=w(["top","middle","bottom"],x.s)
D.dJ1=w([B.cx,B.bq,B.di],x.O)
D.aGG=w(["\u25b2","\u25c6","\u25cf","\u25a0"],x.s)
D.bdq=new A.ac(0,B.G,B.bd,B.J,14)
D.aGK=w([D.bdq],x.V)
D.brr=new A.u(1,0.22745098039215686,0.18823529411764706,0.25098039215686274,B.q)
D.dJO=w([D.aj8,D.a0U,D.brr],x.O)
D.dJP=w([B.bf,B.dq,B.el],x.O)
D.eGt=new A.m(24,-8)
D.eHb=new A.m(48,0)
D.eGp=new A.m(24,6)
D.dLH=w([B.J,D.eGt,D.eHb,D.eGp],x.g)
D.dM8=w(["Rewrite this page in natural, professional Swahili","Correct the spelling","Rewrite this page in simpler words","Add a paragraph about the family farm","Make this page shorter"],x.s)
D.eCR={top:0,middle:1,bottom:2}
D.dPy=new A.bl(D.eCR,["Top","Middle","Bottom"],x.r)
D.eCm={double:0,single:1,corners:2,none:3}
D.dPE=new A.bl(D.eCm,["Double line","One line","Corners","None"],x.r)
D.eDF={leather:0,linen:1,plain:2,stars:3,rays:4}
D.dRk=new A.bl(D.eDF,["Leather","Linen","Smooth","Stars","Light rays"],x.r)
D.dRw=new A.bl(B.il,[],A.as("bl<G,+(n,n)>"))
D.eCH={gold:0,silver:1,rose:2,white:3,copper:4,black:5}
D.EX=new A.bl(D.eCH,[4293444714,4293257195,4293961912,4294967295,4292905548,4279310375],A.as("bl<n,G>"))
D.dVR=new H.OD(32,null)
D.dVS=new H.OD(40,null)
D.dVT=new H.OD(46,null)
D.aOZ=new C.awd(null)
D.eFk=new A.m(0,40)
D.eFl=new A.m(0,412)
D.eFo=new A.m(0,900)
D.eFx=new A.m(0,-34)
D.eFy=new A.m(0,-46)
D.eFA=new A.m(0,-74)
D.eFD=new A.m(100,300)
D.eFE=new A.m(10,14)
D.eFH=new A.m(10,-10)
D.eFM=new A.m(10,-46)
D.eFN=new A.m(10,-58)
D.eFO=new A.m(116,442)
D.eFQ=new A.m(11,-1)
D.eFR=new A.m(11,-10)
D.eFS=new A.m(11,-21)
D.aPk=new A.m(11,-60)
D.eFZ=new A.m(14,-2)
D.eG_=new A.m(150,520)
D.ab2=new A.m(150,592)
D.eG2=new A.m(15,-15)
D.eG3=new A.m(16,-1)
D.eG6=new A.m(190,444)
D.eG9=new A.m(1,5)
D.eGh=new A.m(21,-78)
D.eGi=new A.m(222,615)
D.KR=new A.m(225,300)
D.ab4=new A.m(225,574)
D.eGs=new A.m(24,-52)
D.eGu=new A.m(250,210)
D.eGF=new A.m(2,-56)
D.aPz=new A.m(300,0)
D.eGG=new A.m(300,440)
D.eGJ=new A.m(318,476)
D.eGM=new A.m(324,144)
D.ab7=new A.m(332,150)
D.eGO=new A.m(335,585)
D.eGP=new A.m(338,140)
D.eGQ=new A.m(340,158)
D.eGS=new A.m(34,-60)
D.Fp=new A.m(36,-24)
D.eGU=new A.m(372,470)
D.eGV=new A.m(390,455)
D.eH3=new A.m(42,468)
D.eH4=new A.m(431,510)
D.eH5=new A.m(431,520)
D.eH6=new A.m(45,-92)
D.eH7=new A.m(46,20)
D.eH8=new A.m(46,-92)
D.eH9=new A.m(46,-94)
D.eHa=new A.m(47,-4)
D.eHc=new A.m(48,-4)
D.eHk=new A.m(4,-26)
D.eHs=new A.m(60,455)
D.eHB=new A.m(8,14)
D.eHF=new A.m(8,-76)
D.eHH=new A.m(95,575)
D.eHI=new A.m(98,-24)
D.eHK=new A.m(9,-2)
D.eHL=new A.m(9,-58)
D.aPI=new A.m(9,-79)
D.eHM=new A.m(9,-9)
D.eIr=new A.m(16.5,8)
D.eIt=new A.m(3.2,0)
D.eIu=new A.m(-16.5,8)
D.eIB=new A.m(16.5,2)
D.eIE=new A.m(-3.2,0)
D.eIM=new A.m(9.5,6)
D.eIP=new A.m(-10,14)
D.eIQ=new A.m(-10,-12)
D.eIR=new A.m(-10,-58)
D.eIT=new A.m(-11,-10)
D.eIV=new A.m(-11,-60)
D.eIW=new A.m(-12,-14)
D.eIX=new A.m(-12,-16)
D.eJ1=new A.m(-14,-2)
D.eJ4=new A.m(-15,-15)
D.eJ5=new A.m(-15,-3)
D.eJ7=new A.m(-16,-1)
D.eJn=new A.m(-24,-52)
D.eJw=new A.m(-2,-34)
D.eJx=new A.m(-2,-38)
D.eJz=new A.m(-30,-100)
D.aba=new A.m(-36,-24)
D.eJK=new A.m(-4,-26)
D.eJM=new A.m(-4,-6)
D.eJV=new A.m(-8,-3)
D.eJW=new A.m(-8,-48)
D.eJZ=new A.m(-9,-2)
D.eK0=new A.m(-9,-58)
D.eK1=new A.m(-9,-79)
D.eK2=new A.m(-9,-9)
D.eK5=new A.m(-9.5,6)
D.eKj=new A.m(-16.5,2)
D.hbo=new A.D("Write a new book",null,B.hl,null,B.K,null,null,null,null,null,null,null)
D.eKT=new A.C(B.le,D.hbo,null)
D.hqs=new A.D("Tap to go on",null,B.wp,null,null,null,null,null,null,null,null,null)
D.eLf=new A.C(B.kQ,D.hqs,null)
D.auq=new A.ae(B.ii,18,B.c,null,null,null)
D.h4c=new A.D("Add",null,B.l_,null,null,null,null,null,null,null,null,null)
D.doV=w([D.auq,B.px,D.h4c],x.p)
D.fyi=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.doV,null)
D.eLi=new A.C(B.oa,D.fyi,null)
D.eLk=new A.C(E.aoi,A7.a_3,null)
D.fYw=new A.H(!0,B.c,null,null,null,null,13.5,B.C,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7x=new A.D("New Project",null,D.fYw,null,null,null,null,null,null,null,null,null)
D.dtM=w([D.auq,B.aa,D.h7x],x.p)
D.fyl=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.dtM,null)
D.eLz=new A.C(B.hr,D.fyl,null)
D.ha6=new A.D("Choose your header",null,B.uE,null,null,null,null,null,null,null,null,null)
D.eLV=new A.C(B.ih,D.ha6,null)
D.bj4=new A.fp(2.2,null,null,null,null,B.cZ,null,null,null,null)
D.fE6=new A.a4(22,22,D.bj4,null)
D.bha=new A.cq(B.z,null,null,D.fE6,null)
D.eM_=new A.C(B.a2h,D.bha,null)
D.bIF=new A.R(14,2,14,6)
D.hov=new A.D("The top of your book. Tap a design to see it.",null,V.t_,null,null,null,null,null,null,null,null,null)
D.eM0=new A.C(D.bIF,D.hov,null)
D.h9f=new A.D("\ud83c\udfc6 A new record!",null,B.h8,null,null,null,null,null,null,null,null,null)
D.eM2=new A.C(B.kQ,D.h9f,null)
D.eNC=new A.jg(1,0.9098039215686274,0.9607843137254902,0.9137254901960784)
D.eNG=new A.jg(1,0.8784313725490196,0.8784313725490196,0.8784313725490196)
D.aQo=new A.jg(1,0.9607843137254902,0.48627450980392156,0)
D.KY=new A.jg(1,0.8274509803921568,0.1843137254901961,0.1843137254901961)
D.Bm=new A.jg(1,0.1803921568627451,0.49019607843137253,0.19607843137254902)
D.eNM=new A.jg(1,0.12941176470588237,0.12941176470588237,0.12941176470588237)
D.hYs=new C.bmQ(null)
D.bDs=new A.n5(D.hYs,null,B.aA,null,null)
D.aU1=new A.cS(0,0,0,0,null,null,D.bDs,null)
D.h4e=new A.D("\ud83c\udfc5",null,B.adt,null,null,null,null,null,null,null,null,null)
D.eSc=new A.cS(null,0,-34,null,null,null,D.h4e,null)
D.f_M=new A.y("E","Sit by the fire again")
D.f5B=new A.y("C","Good Learner")
D.f9f=new A.y("D","Still Growing")
D.feb=new A.y(-42,42)
D.ffC=new A.y("B","Faithful Listener")
D.fhV=new A.y("A","Keeper of the Family")
D.flf=new A.aV(-17,0.7,0)
D.flQ=new A.aV(-8,0.95,1.3)
D.fmY=new A.aV(18,0.65,5.2)
D.fn_=new A.aV(0,1.15,2.6)
D.fnk=new A.aV(9,0.9,3.9)
D.fpl=new A.b0([0,0,1,1])
D.aVC=new A.a5(0,0,520,160)
D.fvd=new A.a5(10,612,440,618)
D.fve=new A.a5(10,612,440,628)
D.fvh=new A.a5(14,-64,34,-12)
D.fvk=new A.a5(300,336,350,348)
D.ac4=new A.a5(30,96,420,346)
D.fvl=new A.a5(30,-9,46,1)
D.fvm=new A.a5(4,2,11,14)
D.fvo=new A.a5(-8,-12.5,8,-7)
D.fvp=new A.a5(-16.5,-21,16.5,1)
D.fvq=new A.a5(60,342,88,348)
D.Ww=new A.a5(66,-66,94,-36)
D.fvr=new A.a5(6,8,10,14)
D.fvu=new A.a5(95,343,115,348)
D.fvv=new A.a5(-6.5,-74,6.5,-58)
D.fvD=new A.a5(-100,-74,100,-12)
D.fvE=new A.a5(-10,8,-6,14)
D.fvF=new A.a5(-11,2,-4,14)
D.fvG=new A.a5(-11,-70,11,-56)
D.fvN=new A.a5(-13,-24,13,-4)
D.fvU=new A.a5(-15,-21,15,0)
D.fvX=new A.a5(-16,-21,16,1)
D.fvY=new A.a5(-16,-21,16,2)
D.fw0=new A.a5(-16,-26,16,-6)
D.fw8=new A.a5(-230,-26,230,26)
D.fwx=new A.a5(-38,-26,12,-6)
D.fwB=new A.a5(-3,-70,3,-63)
D.fwC=new A.a5(-44,-22,44,0)
D.fwE=new A.a5(-46,-9,-30,1)
D.aVG=new A.a5(-80,-190,80,20)
D.fwL=new A.a5(-8,-26,40,-6)
D.fwM=new A.a5(-98,-80,92,-75)
D.fwN=new A.a5(-9,-15,9,-9)
D.ho1=new A.D("Let the AI write it from your tree",null,B.j_,null,B.K,null,null,null,null,null,null,null)
D.bR8=new A.cZ(1,B.c6,D.ho1,null)
D.dl2=w([E.RH,B.aa,D.bR8],x.p)
D.fxV=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.dl2,null)
D.h3Q=new A.D("Save member",null,B.cg,null,null,null,null,null,null,null,null,null)
D.dCM=w([D.avl,B.aa,D.h3Q],x.p)
D.fy6=new A.c_(B.aJ,B.ba,B.i,B.l,null,B.p,null,0,D.dCM,null)
D.c2i=new A.ae(B.iy,14,B.b8,null,null,null)
D.fRY=new A.H(!0,B.b8,null,null,null,null,12,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7Y=new A.D("Cashier",null,D.fRY,null,null,null,null,null,null,null,null,null)
D.duj=w([D.c2i,B.b6,D.h7Y],x.p)
D.fya=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,D.duj,null)
D.h3R=new A.D("Transfer & settings",null,B.dv,null,null,null,null,null,null,null,null,null)
D.bOP=new A.bu(1,B.b9,D.h3R,null)
D.db2=w([D.auU,B.ar,D.bOP],x.p)
D.fyb=new A.c_(B.aJ,B.e,B.i,B.l,null,B.p,null,0,D.db2,null)
D.fCM=new A.av(16,40)
D.fCR=new A.av(22,64)
D.fCY=new A.av(280,88)
D.fDL=new A.a4(30,null,null,null)
D.h2W=new A.D("The teacher is writing\u2026",null,B.ye,null,null,null,null,null,null,null,null,null)
D.bih=new A.cq(B.z,null,null,D.h2W,null)
D.hS9=new A.b9("w",x.W)
D.fEb=new A.a4(null,56,D.bih,D.hS9)
D.fEY=new A.hI(5,8,8,1,null)
D.fF5=new A.hI(2,12,12,1.05,null)
D.h7D=new A.D("Please enter a family tree name.",null,null,null,null,null,null,null,null,null,null,null)
D.fFR=new A.b4(D.h7D,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h7T=new A.D("Your shelf is full: six books is the most. Remove one to write another.",null,null,null,null,null,null,null,null,null,null,null)
D.aY1=new A.b4(D.h7T,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hgr=new A.D("Could not save project on this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fGk=new A.b4(D.hgr,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hrv=new A.D("All projects cleared",null,null,null,null,null,null,null,null,null,null,null)
D.fGp=new A.b4(D.hrv,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.ha4=new A.D("Syncing family trees with the database\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.fGw=new A.b4(D.ha4,null,null,null,null,null,null,null,null,null,null,null,null,B.fS,!1,null,null,null,B.t,null)
D.hoI=new A.D("Your new book is on the shelf.",null,null,null,null,null,null,null,null,null,null,null)
D.aY6=new A.b4(D.hoI,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.ha2=new A.D("Give the game a name and write at least 2 complete questions (a question, two or more answers, and the right one chosen).",null,null,null,null,null,null,null,null,null,null,null)
D.fGW=new A.b4(D.ha2,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4v=new A.D("Choose male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fGY=new A.b4(D.h4v,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hdR=new A.D("You can make two games at most. Delete one to make another.",null,null,null,null,null,null,null,null,null,null,null)
D.fH3=new A.b4(D.hdR,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hsh=new A.D("Saved to QR Code Generator \u2192 Saved (NGMY Family Tree).",null,null,null,null,null,null,null,null,null,null,null)
D.fHK=new A.b4(D.hsh,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hmU=new A.D("Project saved, but the photo could not be stored. Try choosing the photo again.",null,null,null,null,null,null,null,null,null,null,null)
D.fI9=new A.b4(D.hmU,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hrz=new A.D("Choose whether this person is male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fIc=new A.b4(D.hrz,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hi5=new A.D("Could not save imported project to this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fIe=new A.b4(D.hi5,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hc0=new A.D("Please enter a project name.",null,null,null,null,null,null,null,null,null,null,null)
D.fIf=new A.b4(D.hc0,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hc1=new A.D("Could not read that project QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fJg=new A.b4(D.hc1,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h7F=new A.D("Enter a name and an amount greater than 0.",null,null,null,null,null,null,null,null,null,null,null)
D.fJy=new A.b4(D.h7F,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h9I=new A.D("Could not open that file.",null,null,null,null,null,null,null,null,null,null,null)
D.fJS=new A.b4(D.h9I,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hhy=new A.D("Enter a name.",null,null,null,null,null,null,null,null,null,null,null)
D.fK8=new A.b4(D.hhy,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hcR=new A.D("Enter an amount greater than zero.",null,null,null,null,null,null,null,null,null,null,null)
D.fK9=new A.b4(D.hcR,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fXc=new A.H(!0,B.bH,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLI=new A.eI("\u2665",null,null,B.cW,null,null,null,null,null,null,D.fXc)
D.fUi=new A.H(!0,B.aT,null,null,null,null,28,B.O,B.cN,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLY=new A.eI("Today: how well do you know the family?",null,null,B.cW,null,null,null,null,null,null,D.fUi)
D.fMe=new A.H(!0,B.qU,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNq=new A.H(!0,D.l9,null,null,null,null,13,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNO=new A.H(!0,D.l9,null,null,null,null,12,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNS=new A.H(!0,B.d0,null,null,null,null,17,B.u,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fO0=new A.H(!0,D.fP,null,null,null,null,15,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOb=new A.H(!0,D.fP,null,null,null,null,13,B.C,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOw=new A.tt(!0,B.ur,null,null,null,null,B.dK,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOM=new A.H(!0,B.d0,null,null,null,null,10.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOQ=new A.H(!0,D.l9,null,null,null,null,18,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOR=new A.H(!0,B.d0,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOW=new A.H(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOZ=new A.H(!0,B.d0,null,null,null,null,15,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPv=new A.H(!0,B.b8,null,null,null,null,26,B.u,null,-0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPw=new A.H(!0,B.ab,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPy=new A.H(!0,B.aT,null,null,null,null,15.5,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQ0=new A.H(!0,B.c,null,null,null,null,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZo=new A.H(!0,B.aR,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZp=new A.H(!0,D.lZ,null,null,null,null,12.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQr=new A.H(!0,B.d0,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ady=new A.tt(!0,B.W2,null,null,null,null,B.dK,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.Xq=new A.H(!0,B.d0,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQB=new A.H(!0,B.a_,null,null,null,null,12.5,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQG=new A.H(!0,D.fP,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fR7=new A.H(!0,B.c,null,null,null,null,20,B.u,null,0.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSh=new A.H(!0,D.fP,null,null,null,null,13,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZz=new A.H(!0,D.fP,null,null,null,null,14.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSB=new A.H(!0,B.ab,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSN=new A.H(!0,D.fP,null,null,null,null,null,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSP=new A.H(!0,null,null,null,null,null,8,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSW=new A.H(!0,L.jj,null,null,null,null,16.5,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZD=new A.H(!0,D.fP,null,null,null,null,14.5,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTT=new A.H(!0,D.fP,null,null,null,null,13,B.u,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUb=new A.H(!0,D.fP,null,null,null,null,22,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUd=new A.H(!0,B.a_,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUf=new A.H(!0,B.d0,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUE=new A.H(!0,B.c,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,A6.JJ,null,null,null)
D.aZS=new A.H(!0,D.fP,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fV4=new A.H(!0,B.a_,null,null,null,null,17,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVq=new A.H(!0,B.fs,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVO=new A.H(!0,B.bW,null,null,null,null,8,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVT=new A.H(!0,B.bD,null,null,null,null,11,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fW4=new A.H(!0,B.c,null,null,null,null,13.5,B.C,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fW7=new A.H(!0,D.fP,null,null,null,null,17,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWf=new A.H(!0,D.Hn,null,null,null,null,40,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWr=new A.H(!0,B.b8,null,null,null,null,13,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWQ=new A.H(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWX=new A.H(!0,B.ab,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.Ey,null,null,null)
D.fXn=new A.H(!0,B.d0,null,null,null,null,130,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXv=new A.H(!0,B.cZ,null,null,null,null,13,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXI=new A.H(!0,D.m_,null,null,null,null,13,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_g=new A.H(!0,D.fP,null,null,null,null,null,B.C,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Mb=new A.H(!0,B.d0,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_i=new A.H(!0,B.d0,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.Ey,null,null,null)
D.fY2=new A.H(!0,B.bW,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fY6=new A.H(!0,G.nR,null,null,null,null,84,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYu=new A.H(!0,B.b8,null,null,null,null,13,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYL=new A.H(!0,D.fP,null,null,null,null,15,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZ9=new A.H(!0,B.c,null,null,null,null,null,B.C,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZz=new A.H(!0,D.fP,null,null,null,null,22,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_6=new A.H(!0,D.fP,null,null,null,null,18,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_b=new A.H(!0,B.ao,null,null,null,null,11.5,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_l=new A.H(!0,B.c,null,null,null,null,28,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ae6=new A.H(!0,B.ao,null,null,null,null,12,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ae9=new A.H(!0,D.lZ,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h17=new A.H(!0,B.c,null,null,null,null,8.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1s=new A.H(!0,B.aT,null,null,null,null,27,B.O,B.cN,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1z=new A.H(!0,L.jj,null,null,null,null,23,B.u,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1H=new A.H(!0,L.jj,null,null,null,null,21,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2a=new A.D("Time:",null,B.hJ,null,null,null,null,null,null,null,null,null)
D.h2w=new A.D("\ud83c\udfae",null,K.adX,null,null,null,null,null,null,null,null,null)
D.h2x=new A.D("Themes",null,B.pA,null,null,null,null,null,null,null,null,null)
D.h33=new A.D("\ud83c\udfb2",null,B.yo,null,null,null,null,null,null,null,null,null)
D.h37=new A.D("Delete this game?",null,B.j_,null,null,null,null,null,null,null,null,null)
D.h3e=new A.D("Add Item",null,B.cg,null,null,null,null,null,null,null,null,null)
D.fSv=new A.H(!0,B.a_,null,null,null,null,22,B.C,null,-0.3,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3F=new A.D("Debt receipt",null,D.fSv,null,B.K,null,null,null,null,null,null,null)
D.b_v=new A.H(!0,B.ao,null,null,null,null,11,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3Y=new A.D("Person who owes",null,D.b_v,null,null,null,null,null,null,null,null,null)
D.h4Z=new A.D("Notes",null,B.adK,null,null,null,null,null,null,null,null,null)
D.h5t=new A.D("New Tree",null,null,null,null,null,null,null,null,null,null,null)
D.fRq=new A.H(!0,B.c,null,null,null,null,11,B.C,null,0.25,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5v=new A.D("Share",null,D.fRq,null,null,null,null,null,null,null,null,null)
D.h6w=new A.D("Move your family trees",null,I.ae4,null,null,null,null,null,null,null,null,null)
D.h7b=new A.D("Save invites",null,null,null,null,null,null,null,null,null,null,null)
D.h7S=new A.D("The cover design",null,null,null,null,null,null,null,null,null,null,null)
D.h8g=new A.D("SAVE",null,D.Mb,null,null,null,null,null,null,null,null,null)
D.h8U=new A.D("The round button is the right answer.",null,V.yj,null,null,null,null,null,null,null,null,null)
D.h9e=new A.D("Remove this book?",null,B.h8,null,null,null,null,null,null,null,null,null)
D.fYr=new A.H(!0,B.d0,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.Ey,null,null,null)
D.h9N=new A.D("Fireside Stories",null,D.fYr,null,null,null,null,null,null,null,null,null)
D.b0_=new A.D("Download",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hat=new A.D("What should the AI do?",null,B.dv,null,null,null,null,null,null,null,null,null)
D.fR0=new A.H(!0,D.lZ,null,null,null,null,13,B.u,null,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.haI=new A.D("REPORT CARD",null,D.fR0,null,null,null,null,null,null,null,null,null)
D.hbv=new A.D("Calabash Catch",null,B.XK,null,null,null,null,null,null,null,null,null)
D.hbX=new A.D("Take photo",null,null,null,null,null,null,null,null,null,null,null)
D.hco=new A.D("\ud83c\udfe1",null,B.FU,null,null,null,null,null,null,null,null,null)
D.hd5=new A.D("Ribbon bookmark",null,B.jP,null,null,null,null,null,null,null,null,null)
D.h_5=new A.H(!0,B.b8,null,null,null,null,15,B.u,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hdA=new A.D("NGMY.ORG",null,D.h_5,null,B.K,null,null,null,null,null,null,null)
D.heT=new A.D("Scan family tree QR",null,B.cL,null,null,null,null,null,null,null,null,null)
D.fW8=new A.H(!0,B.c,null,null,null,null,13,B.a7,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hfG=new A.D("Hold steady \u2014 worksheet QR scans instantly when in frame.",null,D.fW8,null,B.K,null,null,null,null,null,null,null)
D.hgV=new A.D("Delete",null,B.Xk,null,null,null,null,null,null,null,null,null)
D.hgW=new A.D("Scan project QR",null,null,null,null,null,null,null,null,null,null,null)
D.hh3=new A.D("Thumbnail",null,B.pA,null,null,null,null,null,null,null,null,null)
D.hhD=new A.D("Save the cover",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hhI=new A.D("A question appears, and gourds with the answers fall from the baobab. Slide the basket and catch the RIGHT one. Three lives.",null,B.BN,null,B.K,null,null,null,null,null,null,null)
D.hi6=new A.D("Your photos",null,B.pA,null,null,null,null,null,null,null,null,null)
D.hin=new A.D("Create Project",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hiK=new A.D("\u2b50 stars",null,B.FV,null,null,null,null,null,null,null,null,null)
D.hiY=new A.D("Design your cover",null,B.uE,null,null,null,null,null,null,null,null,null)
D.hj3=new A.D("Gallery",null,null,null,null,null,null,null,null,null,null,null)
D.hj6=new A.D("PICTURE",null,N.wt,null,null,null,null,null,null,null,null,null)
D.hj8=new A.D("\ud83c\udfaf",null,D.XJ,null,null,null,null,null,null,null,null,null)
D.hjv=new A.D("Paid",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hjx=new A.D("You can undo it right after.",null,V.yj,null,null,null,null,null,null,null,null,null)
D.hk6=new A.D("Print",null,B.wr,null,null,null,null,null,null,null,null,null)
D.hkx=new A.D("Amount owed",null,D.b_v,null,null,null,null,null,null,null,null,null)
D.hkN=new A.D("Got it",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hlp=new A.D("The whole book",null,null,null,null,null,null,null,null,null,null,null)
D.hls=new A.D("Add to budget",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hlS=new A.D("Debtor signature",null,B.adK,null,null,null,null,null,null,null,null,null)
D.hm4=new A.D("Change icon",null,B.adJ,null,null,null,null,null,null,null,null,null)
D.hmV=new A.D("MADE BY THE SYSTEM, FROM YOUR TREE",null,U.uG,null,null,null,null,null,null,null,null,null)
D.hno=new A.D("Family tree QR",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hnu=new A.D("Write a Kahoot-style game for your family. Everyone who opens this tree can play it. You can make 2 games at most.",null,B.XI,null,null,null,null,null,null,null,null,null)
D.hnS=new A.D("Download",null,B.wr,null,null,null,null,null,null,null,null,null)
D.hnT=new A.D("The person who planted this tree has not made a game yet.",null,Ag.yn,null,null,null,null,null,null,null,null,null)
D.hnX=new A.D("Change",null,B.pA,null,null,null,null,null,null,null,null,null)
D.hoO=new A.D("Clear all",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hoR=new A.D("WHAT SHOULD IT CHANGE?",null,N.wt,null,null,null,null,null,null,null,null,null)
D.hpp=new A.D("COLOUR",null,N.wt,null,null,null,null,null,null,null,null,null)
D.hpE=new A.D("Do it",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hpI=new A.D("Create Tree",null,B.cg,null,null,null,null,null,null,null,null,null)
D.hpT=new A.D("Give me another clue",null,D.Mb,null,null,null,null,null,null,null,null,null)
D.hqO=new A.D("Create Family Tree",null,B.fl,null,null,null,null,null,null,null,null,null)
D.hqY=new A.D("THE TEACHER EXPLAINS THESE",null,U.uG,null,null,null,null,null,null,null,null,null)
D.fMd=new A.H(!0,E.kI,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hr3=new A.D("Write the first page myself",null,D.fMd,null,null,null,null,null,null,null,null,null)
D.hrC=new A.D("Use this header",null,B.cL,null,null,null,null,null,null,null,null,null)
D.hrJ=new A.D("Create Project",null,E.b_a,null,null,null,null,null,null,null,null,null)
D.hTF=new C.aed(1,"header")
D.af9=new C.aed(2,"projects")
D.hTG=new C.aed(3,"cashier")
D.afa=new C.aed(4,"familyTree")
D.i8e=new C.cLd(0,"start")
D.i8f=new C.cLe(0,"start")
D.hTT=new C.a_S(null)
D.hUV=new C.a0r(null)
D.dRt=new A.bl(B.il,[],A.as("bl<n,Hb>"))
D.dwK=w([],x.dE)
D.dwL=w([],x.M)
D.hVz=new C.bk_(D.dRt,D.dwK,D.dwL,0,0,null,null)
D.b4x=new C.a1i(0,"intro")
D.b4y=new C.a1i(1,"countdown")
D.afm=new C.a1i(2,"ask")
D.YI=new C.a1i(3,"reveal")
D.b4z=new C.a1i(4,"end")
D.hYu=new C.tC(F.Hw,D.m_,B.d0,F.mq,5,!1,!1,!1,0,null)
D.hYw=new C.tC(F.Hw,B.ev,B.d0,B.bP,2,!0,!0,!1,2,B.d0)
D.hYy=new C.tC(B.r7,B.cZ,B.d0,F.mq,2,!0,!1,!1,2,B.as)
D.hYz=new C.tC(F.Hw,B.dV,B.d0,F.mq,5,!1,!1,!1,1,null)
D.hYC=new C.tC(F.a1a,D.alF,B.d0,F.mq,4,!0,!1,!0,0,null)
D.b4C=new C.tC(F.a1a,B.e1,B.d0,F.mq,3,!0,!1,!0,2,null)
D.b4D=new C.tC(F.tE,D.m_,B.c,F.mq,0,!1,!1,!0,0,null)
D.b4E=new C.tC(B.r7,B.aB,B.d0,B.bP,2,!0,!0,!1,2,B.e1)
D.b4F=new C.tC(B.r7,G.nR,B.iv,F.mq,5,!1,!1,!0,3,null)
D.hYG=new C.tC(B.r7,B.e1,B.d0,F.mq,0,!0,!1,!1,0,B.aB)
D.b4G=new C.tC(F.Hw,B.ev,B.d0,B.bP,1,!1,!0,!1,1,null)
D.b4H=new C.tC(F.H2,B.as,B.aB,F.mq,4,!0,!1,!0,2,null)
D.hYI=new C.tC(F.tE,B.as,B.ev,F.mq,3,!0,!1,!1,0,null)
D.hYK=new C.tC(B.r7,B.dV,B.d0,B.bP,1,!1,!0,!1,1,null)
D.hYL=new C.tC(F.H2,D.akF,B.c,F.mq,5,!1,!1,!0,0,null)
D.hZq=new C.a1T(null)
D.i8n=new C.ahH(0,"still")
D.Z4=new C.ahH(1,"walk")
D.b5t=new C.ahH(2,"pound")
D.b5u=new C.ahH(3,"drum")
D.i3O=new C.a3d(0,"greet")
D.b5v=new C.a3d(1,"teach")
D.afG=new C.a3d(2,"ask")
D.i3P=new C.a3d(3,"feedback")
D.b5w=new C.a3d(4,"end")
D.Zb=new C.a3w(0,"intro")
D.Zc=new C.a3w(1,"asking")
D.C5=new C.a3w(2,"reacting")
D.afR=new C.a3w(3,"driving")
D.afS=new C.a3w(4,"arrived")
D.ag_=new C.aO6(0,"projects")
D.b5W=new C.aO6(1,"cashier")
D.i5U=new C.aO6(2,"familyTree")})()};
(a=>{a["Vncem7mYSqJ7+wnHUh2MSujIr1Y="]=a.current})($__dart_deferred_initializers__);