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
j=A.ds(b4,"Swahili",0)?y.q:""
g=h.length
f=A.a([],n)
for(e=h.length,d=0;d<h.length;h.length===e||(0,A.H)(h),++d){a0=h[d]
f.push(A.J(["title",a0.a,"body",a0.b],q,q))}a1=m+j+"\nReply with JSON only, with exactly "+g+' pages in the same order: {"pages":[{"title":"...","body":"..."}]}\nPages:\n'+B.S.au(f,null)+"\n"
a2=null
a3=0
case 7:if(!(a3<2&&a2==null)){w=8
break}w=10
return A.b(A.qR(t,a1,B.hR,"book",E.H_),$async$bGv)
case 10:a4=b6
l=a4.a
a5=a4.b
if(a5==null){w=9
break}a6=H.RQ(a5)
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
r.push(q==null?b3[a7]:q)}if(B.a.q(b4,"Swahili")){u=H.a4l(r,b2)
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
r=A.cF(c1,0,A.dv(4,"count",s),A.U(c1).c)
q=H.a43(new A.O(r,new C.fQ9(),r.$ti.k("O<ak.E,m>")).aK(0," "))
r=q==="sw"
if(!r){p=A.ag("swahili|kiswahili",!1,!1,!1,!1)
o=p.b.test(b8)}else o=!0
if(r)r="The book is written in Swahili: keep it in Swahili unless they ask for another language."
else r=q==="en"?"The book is written in English: keep it in English unless they ask for another language.":"Keep the language the book is already written in unless they ask for another."
n=r+(o?y.q:"")
m=new C.fQ8(t)
w=c2==="cover"?4:5
break
case 4:b9.$2("Designing the cover\u2026",0.3)
w=6
return A.b(m.$1('You design the cover of a family book. The person asked: """'+b8+'"""\nCurrent cover settings: '+B.S.au(b7,null)+"\nAllowed values: style one of "+B.d.aK(c3,", ")+"; emblem a number 0 to 11 (0 family tree, 1 heart, 2 home, 3 star, 4 people, 5 flower, 6 open book, 7 castle, 8 church, 9 paw, 10 leaf, 11 trophy); titleSize 18 to 36; position top, middle or bottom; frame double, single, corners or none; texture leather, linen, plain, stars or rays; foil gold, silver, rose, white, copper or black; ribbon true or false.\nAlso allowed: title and subtitle (the words on the cover) and author (a name line). Change ONLY what they asked for; leave the other settings out.\n"+n+'\nReply with JSON only: {"message":"one or two friendly sentences saying what you changed","cover":{...only the settings you change...}}\n'),$async$aiC)
case 6:l=c5
k=H.RQ(l==null?"":l)
if(k==null)throw A.V("The AI could not design the cover just now. Nothing was changed.")
s=k.h(0,"message")
s=A.v(s==null?"I updated the cover.":s)
r=x.f
u=new C.aqj(s,D.dLL,r.b(k.h(0,"cover"))?A.a4(r.a(k.h(0,"cover")),x.N,x.z):null)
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
k=l==null?null:H.RQ(l)
if(k==null)throw A.V(y.A)
if(a0.length===0){a2=k.h(0,"message")
a2=B.a.i(A.v(a2==null?"":a2)).length!==0}else a2=!1
if(a2)a0=B.a.i(A.v(k.h(0,"message")))
a8=k.h(0,"pages")
if(s.b(a8))for(a2=J.cJ(a8,d),a5=J.aJ(a2.a),a2=a2.$ti,a7=new A.js(a5,a2.k("js<1>")),a2=a2.c;a7.A();){a9=a2.a(a5.gN(a5))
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
p=A.ct(new A.ba(h,s),new C.fQa(),s.k("K.E"),p)
p=H.a43(A.pZ(p,3,A.a0(p).k("K.E")).aK(0," "))==="sw"
s=p}else s=!1
w=s?11:12
break
case 11:s=h.$ti.k("cx<1>")
b4=A.A(new A.cx(h,s),s.k("K.E"))
s=A.a([],x.L)
for(r=b4.length,a6=0;a6<b4.length;b4.length===r||(0,A.H)(b4),++a6){p=h.h(0,b4[a6])
p.toString
s.push(p)}w=13
return A.b(H.a4l(s,b9),$async$aiC)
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
hIY(d,e,f){return A.cp(null,B.w.j(0.65),!1,null,new C.h_z(e,f),d,null,!0,!0,x.g2)},
aqj:function aqj(d,e,f){this.a=d
this.b=e
this.c=f},
fQ9:function fQ9(){},
fQ8:function fQ8(d){this.a=d},
fQa:function fQa(){},
h_z:function h_z(d,e){this.a=d
this.b=e},
bEh(b1){var w=0,v=A.j(x.aD),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$bEh=A.e(function(b2,b3){if(b2===1)return A.f(b3,v)
for(;;)switch(w){case 0:if(!B.d.aS(b1,new C.fCr())){u=null
w=1
break}t=B.d.cD(b1,new C.fCs())
s=$.T()
r=new A.px(new A.p7())
q=A.wa(r,D.aTW)
p=A.L()
p.r=B.c.gp(0)
q.aE(D.aTW,p)
o=A.L()
o.r=B.a_.gp(0)
o.c=3.6
o.b=B.ab
o.d=B.bF
o.e=B.dL
n=new C.fCx(t)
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
return A.b(r.nC().w1(520,160),$async$bEh)
case 4:w=3
return A.b(b3.hu(B.h5),$async$bEh)
case 3:b0=b3
u=b0==null?null:J.eO(B.dH.gaT(b0))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bEh,v)},
fNE(d){return C.iob(d)},
iob(d){var w=0,v=A.j(x.bW),u,t,s,r,q,p,o,n
var $async$fNE=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=d.bk0()
n=d.x!=null&&d.An(null).length===0
if(d.x!=null)t=n?D.AH:D.Kf
else t=d.gV8()?D.Kf:D.aOH
w=3
return A.b(C.bEh(d.ax),$async$fNE)
case 3:s=f
p.a=null
if(s!=null)p.a=A.ap1(s)
r=A.a65(null,"NGMY Cashier","Payment receipt \u2014 "+d.b)
p.b=p.c=null
q=d.x
if(q==null){p.c="Not paid yet"
p.b=D.aOH}else{p.c=C.xp(q,!0)
p.b=n?D.AH:D.Kf}r.a4R(A.ha4(new C.fNG(p,d,new C.fNH(),t,n,o),null,D.bJ9,B.vE))
u=r.jA(0)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fNE,v)},
fV_(d){var w=0,v=A.j(x.y),u,t,s,r,q
var $async$fV_=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(C.fNE(d),$async$fV_)
case 3:t=f
s=B.a.i(d.b)
r=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
q=A.aF(s,r,"_")
if(q.length>40)q=B.a.av(q,0,40)
u=Aq.Hz(t,"ngmy_cashier_receipt_"+(q.length===0?d.a:q)+".pdf",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fV_,v)},
fCr:function fCr(){},
fCs:function fCs(){},
fCx:function fCx(d){this.a=d},
fNH:function fNH(){},
fNG:function fNG(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fNF:function fNF(){},
h02(d,e){var w=0,v=A.j(x.H)
var $async$h02=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,B.w.j(0.55),!0,null,new C.h06(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h02)
case 2:return A.h(null,v)}})
return A.i($async$h02,v)},
bGW(d,e,f,g){return C.iws(d,e,f,g)},
iws(d,e,f,g){var w=0,v=A.j(x.H),u,t,s,r
var $async$bGW=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:r=null
try{t=B.a.q(e,",")?B.d.gak(e.split(",")):e
r=B.cN.aM(t)}catch(q){r=null}if(r==null||r.length===0){d.L(x.q).f.T(D.fDq)
w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.h_Z(g,r,f),d,null,!0,!0,x.H),$async$bGW)
case 3:case 1:return A.h(u,v)}})
return A.i($async$bGW,v)},
h07(d,e){var w=0,v=A.j(x.H)
var $async$h07=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.cp(null,null,!0,null,new C.h0a(new A.cA(null,x.eF),e),d,null,!0,!0,x.H),$async$h07)
case 2:return A.h(null,v)}})
return A.i($async$h07,v)},
b0q:function b0q(d,e){this.c=d
this.a=e},
c91:function c91(){},
bdy:function bdy(d,e){this.b=d
this.a=e},
h06:function h06(d,e){this.a=d
this.b=e},
h03:function h03(d){this.a=d},
h04:function h04(d,e,f){this.a=d
this.b=e
this.c=f},
h05:function h05(d,e){this.a=d
this.b=e},
h_Z:function h_Z(d,e,f){this.a=d
this.b=e
this.c=f},
h_X:function h_X(d){this.a=d},
h_Y:function h_Y(d,e,f){this.a=d
this.b=e
this.c=f},
h0a:function h0a(d,e){this.a=d
this.b=e},
h08:function h08(d){this.a=d},
h09:function h09(d,e,f){this.a=d
this.b=e
this.c=f},
fHq(d,e){var w=0,v=A.j(x.y),u,t
var $async$fHq=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3O(d),$async$fHq)
case 3:t=g
J.mS(t,new C.fHr(e))
u=A.ajg(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fHq,v)},
fHr:function fHr(d){this.a=d},
aqw:function aqw(d,e,f){this.c=d
this.d=e
this.a=f},
aF9:function aF9(d){var _=this
_.d=d
_.e=!0
_.c=_.a=null},
dPn:function dPn(d,e){this.a=d
this.b=e},
dP8:function dP8(d,e){this.a=d
this.b=e},
dPb:function dPb(d,e,f){this.a=d
this.b=e
this.c=f},
dPa:function dPa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dP9:function dP9(d,e){this.a=d
this.b=e},
dPc:function dPc(d,e){this.a=d
this.b=e},
dP6:function dP6(){},
dP7:function dP7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dP5:function dP5(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dOR:function dOR(d){this.a=d},
dOS:function dOS(d,e,f){this.a=d
this.b=e
this.c=f},
dOT:function dOT(d,e){this.a=d
this.b=e},
dOQ:function dOQ(d){this.a=d},
dOY:function dOY(d,e){this.a=d
this.b=e},
dOP:function dOP(d){this.a=d},
dOZ:function dOZ(d,e,f){this.a=d
this.b=e
this.c=f},
dP_:function dP_(d,e,f){this.a=d
this.b=e
this.c=f},
dOO:function dOO(d,e){this.a=d
this.b=e},
dP0:function dP0(d,e,f){this.a=d
this.b=e
this.c=f},
dON:function dON(d,e){this.a=d
this.b=e},
dP1:function dP1(d,e){this.a=d
this.b=e},
dOM:function dOM(d){this.a=d},
dP2:function dP2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dOK:function dOK(){},
dOE:function dOE(d){this.a=d},
dOF:function dOF(d){this.a=d},
dOL:function dOL(d,e){this.a=d
this.b=e},
dP3:function dP3(d,e){this.a=d
this.b=e},
dOJ:function dOJ(d){this.a=d},
dP4:function dP4(d){this.a=d},
dOI:function dOI(){},
dOU:function dOU(d,e){this.a=d
this.b=e},
dOH:function dOH(d){this.a=d},
dOV:function dOV(d,e,f){this.a=d
this.b=e
this.c=f},
dOG:function dOG(d,e){this.a=d
this.b=e},
dOD:function dOD(d,e){this.a=d
this.b=e},
dOW:function dOW(d){this.a=d},
dOX:function dOX(d,e,f){this.a=d
this.b=e
this.c=f},
dPq:function dPq(){},
dPr:function dPr(d,e){this.a=d
this.b=e},
dPo:function dPo(d){this.a=d},
dPp:function dPp(d){this.a=d},
dPk:function dPk(d,e){this.a=d
this.b=e},
dPl:function dPl(d){this.a=d},
dPd:function dPd(d,e,f){this.a=d
this.b=e
this.c=f},
dPe:function dPe(d,e,f){this.a=d
this.b=e
this.c=f},
dPf:function dPf(d,e,f){this.a=d
this.b=e
this.c=f},
dPg:function dPg(d,e,f){this.a=d
this.b=e
this.c=f},
dPh:function dPh(d,e,f){this.a=d
this.b=e
this.c=f},
dPi:function dPi(d,e,f){this.a=d
this.b=e
this.c=f},
dPj:function dPj(d,e,f){this.a=d
this.b=e
this.c=f},
dPs:function dPs(){},
dPt:function dPt(){},
dPu:function dPu(){},
dPv:function dPv(d){this.a=d},
dPm:function dPm(d,e){this.a=d
this.b=e},
hEJ(d){return B.d.dz(D.a5z,new C.fIb(d),new C.fIc())},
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
fIb:function fIb(d){this.a=d},
fIc:function fIc(){},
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
Um:function Um(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhb:function bhb(){this.d=$
this.c=this.a=null},
dhQ:function dhQ(d,e){this.a=d
this.b=e},
dhO:function dhO(d,e){this.a=d
this.b=e},
dhP:function dhP(){},
dhR:function dhR(d,e){this.a=d
this.b=e},
hoa(d){var w,v,u,t=d.h(0,"id")
t=J.l(t==null?"":t)
w=d.h(0,"title")
w=J.l(w==null?"":w)
v=d.h(0,"body")
v=J.l(v==null?"":v)
u=d.h(0,"updatedAt")
u=A.bm(J.l(u==null?"":u))
return new C.nJ(t,w,v,u==null?new A.Y(Date.now(),0,!1):u)},
LX(d,e){return C.imO(d,e)},
imO(d,e){var w=0,v=A.j(x.d),u,t=2,s=[],r,q,p,o,n,m,l
var $async$LX=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.I)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$LX)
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
o=A.ct(o,new C.fL6(),o.$ti.k("K.E"),x.B)
n=A.a0(o).k("X<K.E>")
o=A.A(new A.X(o,new C.fL7(),n),n.k("K.E"))
B.d.b_(o,new C.fL8())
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
return A.i($async$LX,v)},
BC(d,e,f){var w=0,v=A.j(x.H),u,t,s,r
var $async$BC=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}w=3
return A.b(A.aB(),$async$BC)
case 3:t=h
s=B.a.i(d.toLowerCase())
r=J.b8(f,new C.fZC(),x.a)
r=A.A(r,r.$ti.k("ak.E"))
w=4
return A.b(t.aC("String","ngmy_family_book_v1_"+s+"_"+e,B.S.au(r,null)),$async$BC)
case 4:case 1:return A.h(u,v)}})
return A.i($async$BC,v)},
aTd(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$aTd=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.LX(d,e),$async$aTd)
case 2:u=h
t=J.cL(u)
s=t.bp(u,new C.h6Z(f))
if(s===-1)t.ci(u,0,f)
else t.n(u,s,f)
w=3
return A.b(C.BC(d,e,u),$async$aTd)
case 3:return A.h(null,v)}})
return A.i($async$aTd,v)},
bEM(d,e,f){var w=0,v=A.j(x.H),u
var $async$bEM=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.LX(d,e),$async$bEM)
case 2:u=h
J.mS(u,new C.fHi(f))
w=3
return A.b(C.BC(d,e,u),$async$bEM)
case 3:return A.h(null,v)}})
return A.i($async$bEM,v)},
bF1(d,e){return C.imN(d,e)},
imN(a2,a3){var w=0,v=A.j(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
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
if(D.E8.am(0,o.h(0,"foil")))j=A.cU(o.h(0,"foil"))
else j=J.z(o.h(0,"silver"),!0)?"silver":"gold"
i=A.aT(o.h(0,"titleSize"))
if(i==null)i=null
i=B.h.D(i==null?25:i,18,36)
h=B.d.q(D.a7l,o.h(0,"position"))?A.cU(o.h(0,"position")):"middle"
g=B.d.q(D.a6D,o.h(0,"frame"))?A.cU(o.h(0,"frame")):"double"
f=B.d.q(D.a6z,o.h(0,"texture"))?A.cU(o.h(0,"texture")):"leather"
e=o.h(0,"author")
e=J.l(e==null?"":e)
d=J.z(o.h(0,"ribbon"),!1)
o=B.d.q(D.dab,o.h(0,"header"))?A.cU(o.h(0,"header")):"classic"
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
SZ(d,e,f){return C.ivZ(d,e,f)},
ivZ(d,e,f){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$SZ=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){w=1
break}t=4
w=7
return A.b(A.aB(),$async$SZ)
case 7:r=h
w=8
return A.b(r.aC("String","ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+e,B.S.au(f.aj(),null)),$async$SZ)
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
return A.i($async$SZ,v)},
So(d,e){return C.imP(d,e)},
imP(d,e){var w=0,v=A.j(x.dy),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$So=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(B.a.i(d).length===0||e.length===0){u=A.a([],x.s)
w=1
break}t=4
w=7
return A.b(A.aB(),$async$So)
case 7:r=g
q=r.oH("ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e)
if(q!=null){n=A.A(q,x.N)
u=n
w=1
break}j=J
w=8
return A.b(C.LX(d,e),$async$So)
case 8:if(!j.cM(g)){n=B.a.i(d.toLowerCase())
m=J.m4(r.a,"ngmy_family_book_cover_v1_"+n+"_"+e)}else m=!0
p=m
n=x.s
o=p?A.a(["main"],n):A.a([],n)
w=9
return A.b(r.aC("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,o),$async$So)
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
return A.i($async$So,v)},
ahW(d,e){var w=0,v=A.j(x.T),u,t,s,r
var $async$ahW=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.So(d,e),$async$ahW)
case 3:s=g
r=J.a2(s)
if(r.gI(s)>=6){u=null
w=1
break}t=r.q(s,"main")?""+1000*Date.now()+"_"+r.gI(s):"main"
r.K(s,t)
w=5
return A.b(A.aB(),$async$ahW)
case 5:w=4
return A.b(g.aC("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$ahW)
case 4:u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$ahW,v)},
a4x(d,e,f){var w=0,v=A.j(x.H),u,t,s
var $async$a4x=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:w=2
return A.b(C.So(d,e),$async$a4x)
case 2:s=h
J.fH(s,f)
w=3
return A.b(A.aB(),$async$a4x)
case 3:u=h
w=4
return A.b(u.aC("StringList","ngmy_family_book_slots_v1_"+B.a.i(d.toLowerCase())+"_"+e,s),$async$a4x)
case 4:t=f==="main"?e:e+"~"+f
w=5
return A.b(u.U(0,"ngmy_family_book_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4x)
case 5:w=6
return A.b(u.U(0,"ngmy_family_book_cover_v1_"+B.a.i(d.toLowerCase())+"_"+t),$async$a4x)
case 6:return A.h(null,v)}})
return A.i($async$a4x,v)},
nJ:function nJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fL6:function fL6(){},
fL7:function fL7(){},
fL8:function fL8(){},
fZC:function fZC(){},
h6Z:function h6Z(d){this.a=d},
fHi:function fHi(d){this.a=d},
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
iwh(d,e,f,g,h,i,j){return A.a8(d,!1).cf(A.ek(new C.h_d(j,i,f,e,h,g),!0,null,x.H))},
Sl(d,e,f,g,h){var w=0,v=A.j(x.y),u,t,s,r,q,p,o,n,m,l,k
var $async$Sl=A.e(function(i,j){if(i===1)return A.f(j,v)
for(;;)switch(w){case 0:w=3
return A.b(C.So(h,g),$async$Sl)
case 3:k=j
if(d.e==null){u=!1
w=1
break}if(J.aa(k)>=6){d.L(x.q).f.T(D.aWj)
u=!1
w=1
break}w=4
return A.b(C.hIY(d,f,e),$async$Sl)
case 4:t=j
if(t==null||d.e==null){u=!1
w=1
break}w=5
return A.b(C.ahW(h,g),$async$Sl)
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
return A.b(C.BC(h,r,p),$async$Sl)
case 6:p=B.a.i(t.a)
w=p.length!==0?7:8
break
case 7:w=9
return A.b(C.SZ(h,r,new C.Iz("leather",p,"",0,"gold",25,"middle","double","leather","",!0,"classic")),$async$Sl)
case 9:case 8:u=!0
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Sl,v)},
h_d:function h_d(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a03:function a03(d,e,f,g,h,i,j,k){var _=this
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
div:function div(d){this.a=d},
diu:function diu(d,e){this.a=d
this.b=e},
dij:function dij(d,e){this.a=d
this.b=e},
dig:function dig(d,e){this.a=d
this.b=e},
dhS:function dhS(d){this.a=d},
dhT:function dhT(d,e){this.a=d
this.b=e},
dik:function dik(d){this.a=d},
di0:function di0(d){this.a=d},
dhZ:function dhZ(d){this.a=d},
di_:function di_(d){this.a=d},
di1:function di1(d){this.a=d},
dih:function dih(d){this.a=d},
dii:function dii(){},
dhX:function dhX(d){this.a=d},
dhY:function dhY(d,e){this.a=d
this.b=e},
di2:function di2(d){this.a=d},
di3:function di3(d,e){this.a=d
this.b=e},
dit:function dit(d){this.a=d},
dis:function dis(d,e){this.a=d
this.b=e},
dir:function dir(d){this.a=d},
did:function did(d){this.a=d},
dic:function dic(d){this.a=d},
die:function die(d){this.a=d},
dhU:function dhU(d,e){this.a=d
this.b=e},
dif:function dif(d,e){this.a=d
this.b=e},
di6:function di6(d){this.a=d},
di7:function di7(d){this.a=d},
di5:function di5(){},
di8:function di8(d){this.a=d},
di9:function di9(d){this.a=d},
dia:function dia(d,e){this.a=d
this.b=e},
dib:function dib(d,e,f){this.a=d
this.b=e
this.c=f},
di4:function di4(d,e){this.a=d
this.b=e},
dim:function dim(d){this.a=d},
dil:function dil(){},
din:function din(d){this.a=d},
dio:function dio(d){this.a=d},
dip:function dip(d){this.a=d},
diq:function diq(d,e){this.a=d
this.b=e},
dhV:function dhV(d){this.a=d},
dhW:function dhW(d){this.a=d},
a07:function a07(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bhA:function bhA(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dkh:function dkh(d){this.a=d},
dki:function dki(d){this.a=d},
dkg:function dkg(d){this.a=d},
dkj:function dkj(d){this.a=d},
dkf:function dkf(d){this.a=d},
dkk:function dkk(d){this.a=d},
dke:function dke(d){this.a=d},
dkl:function dkl(d,e){this.a=d
this.b=e},
dkd:function dkd(d,e){this.a=d
this.b=e},
dkm:function dkm(d,e){this.a=d
this.b=e},
a05:function a05(d,e,f,g,h,i,j){var _=this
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
diK:function diK(d,e){this.a=d
this.b=e},
diJ:function diJ(d,e){this.a=d
this.b=e},
diO:function diO(d){this.a=d},
diN:function diN(d,e){this.a=d
this.b=e},
diL:function diL(d){this.a=d},
diM:function diM(d){this.a=d},
diP:function diP(d){this.a=d},
diQ:function diQ(d){this.a=d},
diI:function diI(d,e){this.a=d
this.b=e},
diH:function diH(d,e){this.a=d
this.b=e},
KW:function KW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_g:function a_g(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cQ0:function cQ0(d){this.a=d},
cQ1:function cQ1(){},
cQ2:function cQ2(d){this.a=d},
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
a_C:function a_C(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
beI:function beI(){var _=this
_.r=_.f=_.e=_.d=$
_.c=_.a=null},
d93:function d93(d,e,f){this.a=d
this.b=e
this.c=f},
d92:function d92(d,e){this.a=d
this.b=e},
d9s:function d9s(d){this.a=d},
d9f:function d9f(){},
d9t:function d9t(d){this.a=d},
d9e:function d9e(){},
d9u:function d9u(d,e){this.a=d
this.b=e},
d9d:function d9d(d,e){this.a=d
this.b=e},
d9v:function d9v(d,e){this.a=d
this.b=e},
d9c:function d9c(d,e){this.a=d
this.b=e},
d9w:function d9w(d){this.a=d},
d9b:function d9b(){},
d9x:function d9x(d,e){this.a=d
this.b=e},
d9a:function d9a(d,e){this.a=d
this.b=e},
d9y:function d9y(d){this.a=d},
d9n:function d9n(d,e){this.a=d
this.b=e},
d9z:function d9z(d){this.a=d},
d9A:function d9A(d){this.a=d},
d9C:function d9C(d){this.a=d},
d9D:function d9D(d){this.a=d},
d9m:function d9m(d,e){this.a=d
this.b=e},
d9E:function d9E(d,e){this.a=d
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
a2l:function a2l(d,e){this.a=d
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
d.nT(0,a0?-f:f,f)
w=A.bX(B.h6,8,36)
v=B.w.j(0.3)
u=$.T()
t=A.L()
t.r=v.gp(0)
d.c3(w,t)
w=a1===D.Y5
s=w?Math.sin(g*5*a2):0
r=w?Math.abs(Math.sin(g*10*a2))*1.6:0
q=h.a
w=h.b
v=A.ap(w,B.w,0.3)
v.toString
if(!a3){v=s*7
d.ag(D.eDA,new A.k(-4+v,-2),C.iN(q,5))
d.ag(D.eBa,new A.k(4-v,-2),C.iN(q,5))}else{t=A.bX(B.K6,14,40)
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
break}if(a1===D.b3x){n=-52+w*14
d.ag(new A.k(10,n-22),new A.k(10,n+44),C.iN(F.Gd,3.4))
d.ag(D.eDR,new A.k(9,n),C.iN(q,4))
d.ag(D.eBB,new A.k(10,n),C.iN(q,4))}else if(a1===D.b3y){d.ag(D.eCH,new A.k(-8,-26-Math.max(0,w)*6),C.iN(q,4))
d.ag(D.ezE,new A.k(8,-26-Math.max(0,-w)*6),C.iN(q,4))}else{w=s*3
v=-38-r
d.ag(D.eCL,new A.k(-12-w,v),C.iN(q,4))
d.ag(D.aNC,new A.k(12+w,v),C.iN(q,4))}w=A.L()
w.r=q.gp(0)
d.aE(D.fqp,w)
m=new A.k(0,-77-r)
w=A.bX(m,22,19)
v=A.L()
v.r=q.gp(0)
d.c3(w,v)
w=h.y
if(w!=null){v=A.bX(m.Z(0,I.vC),15,24)
u=A.L()
u.r=w.gp(0)
d.c3(v,u)
u=m.Z(0,D.ezy)
v=A.L()
v.r=w.gp(0)
d.O(u,4,v)}else{w=A.bX(m.Z(0,B.rj),23,20)
v=h.d
u=A.L()
u.r=v.gp(0)
d.cT(w,3.2986722862692828,2.827433388230814,!0,u)
w=h.e
if(w===3){d.ag(m.Z(0,D.eDP),m.Z(0,D.eCF),C.iN(v,2.2))
d.ag(m.Z(0,D.eBA),m.Z(0,D.ezv),C.iN(v,2.2))}if(w===4){w=m.Z(0,D.eDT)
u=A.L()
u.r=v.gp(0)
d.O(w,6,u)
u=m.Z(0,D.eBC)
w=A.L()
w.r=v.gp(0)
d.O(u,6,w)}}w=m.Z(0,D.eCu)
v=A.L()
v.r=B.ie.gp(0)
d.O(w,0.9,v)
v=m.Z(0,D.eCj)
w=A.L()
w.r=B.ie.gp(0)
d.O(v,0.9,w)
if(i){l=m.Z(0,I.a9x)
w=A.bX(l,21,22)
v=A.L()
v.r=D.lz.gp(0)
d.c3(w,v)
v=A.bX(l.Z(0,I.aNz),5,12)
w=A.L()
w.r=D.biz.gp(0)
d.c3(v,w)
d.ag(l.Z(0,D.eDL),l.Z(0,I.aNX),C.iN(B.cU,1.4))
d.ag(D.aNC,new A.k(15,-88-r),C.iN(q,3.6))}j.restore()},
hDg(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=d.c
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
d.lI(D.aU_,A.L())
C.iaZ(d,g,h,i,j)
s=(k==null?D.a9C:k).a-w>=0?1:-1
w=A.L()
w.a=B.My
w.san(A.jJ(new A.k(s*70,-60),new A.k(-s*70,-60),A.a([D.ajA.j(0.5),D.ajA.j(0.12),D.bq_.j(0.22)],x.O),A.a([0,0.55,1],x.n),B.x,null))
d.aE(D.aU_,w)
r.restore()
r.restore()},
iaZ(a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,a0=A.ap(d,B.w,0.28)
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
s=A.bv(D.fqq,B.tM)
p=$.T()
o=A.L()
o.r=u.gp(0)
a1.ap(s,o)
o=A.bv(D.fqm,B.hD)
s=A.ap(v,B.w,0.18)
s.toString
n=A.L()
n.r=s.gp(0)
a1.ap(o,n)
n=A.bv(D.fqz,B.hD)
o=A.ap(v,B.w,0.1)
o.toString
s=A.L()
s.r=o.gp(0)
a1.ap(n,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.fqs,s)
s=A.L()
s.r=d.gp(0)
a1.c3(D.fpb,s)
s=a1.c
J.bq(s.save())
s.translate(a3.w,0)
J.bq(s.save())
a1.nT(0,q,q*(1+t*0.012))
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
a1.nz(0,l)
switch(a2.x){case 1:for(j=0;j<5;++j){u=j*5
k=D.dhE[j]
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
default:a1.ag(D.eDd,D.eAj,C.iN(a2.c.j(0.9),3))}a1.ag(D.eDM,D.eCN,C.iN(B.w.j(0.18),1.6))
a1.ag(D.ezD,I.aNE,C.iN(B.w.j(0.18),1.6))
u=B.w.j(0.12)
k=$.T()
i=A.L()
i.r=u.gp(0)
a1.aE(D.fp7,i)
s.restore()
i=A.L()
i.r=a0.gp(0)
a1.aE(D.fpl,i)
n=new A.aG(k.r,B.ai,e,e,A.a([],n))
n.E(new A.b0(-9,-66))
n.E(new A.cs(0,-57,9,-66))
n.E(new A.cs(0,-60,-9,-66))
k=A.L()
k.r=d.gp(0)
a1.ae(n,k)
if(a2.e!==1)u=a2.r&&!o
else u=!0
if(u)a1.cT(D.fpw,0.1,2.941592653589793,!1,C.iN(a2.c,2.2))
s.restore()
u=-56*q
o=a3.Q
if(o==null)o=D.a9I
n=25*q
k=23*q
i=9*q
C.hyJ(a1,new A.k(p*q+2,u),o,n,k,-1,v,d,i)
o=a3.as
p=o==null?D.EC:o
C.hyJ(a1,new A.k(m*q-2,u),p,n,k,1,v,d,i)
if(a3.at){a1.ag(D.eB3,D.eB_,C.iN(D.akv,4))
a1.ag(D.eB1,D.eAY,C.iN(D.GC.j(0.7),1.4))
u=A.L()
u.r=B.cU.gp(0)
a1.O(D.eB0,5,u)}s.restore()
u=a3.w
p=a3.e
o=a3.r
J.bq(s.save())
s.translate(u*1.2+p*4,-88+o-t*0.4)
a1.jL(0,a3.f)
a1.bS(0,r)
C.iaW(a1,a2,a3,a4,a5,d,a0,w)
s.restore()},
hyJ(d,e,f,g,h,i,j,k,l){var w,v,u,t,s=f.aG(0,e),r=s.gcC(),q=r===0?B.h6:s.eA(0,r),p=B.h.D(r,Math.abs(g-h)+0.5,g+h-0.5),o=g*g,n=(o-h*h+p*p)/(2*p),m=Math.sqrt(Math.max(0,o-n*n))
o=-q.b
w=q.a
v=new A.k(o,w)
if(o*i<0)v=new A.k(-o,-w)
u=e.Z(0,q.aH(0,n)).Z(0,v.aH(0,m))
t=e.Z(0,q.aH(0,p))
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
w=t.Z(0,new A.k(i*w*0.45,w*0.1))
o=A.L()
o.r=k.gp(0)
d.O(w,l*0.28,o)},
iaW(c2,c3,c4,c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0=c3.d,c1=c3.e
if(c1===3||c1===4){w=A.bX(B.vB,40,38)
$.T()
v=A.L()
v.r=c0.gp(0)
c2.c3(w,v)}if(c1===4){$.T()
w=A.L()
w.r=c0.gp(0)
c2.O(D.eCV,9.5,w)
w=A.L()
w.r=c0.gp(0)
c2.O(D.ezU,9.5,w)}w=A.bX(D.eE9,10,6)
v=$.T()
u=A.L()
u.r=c8.gp(0)
c2.c3(w,u)
u=A.bX(D.eCr,10,6)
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
u.san(A.wk(D.eDC,28,A.a([c9,c7,c8],x.O),A.a([0,0.55,1],x.n),B.x,b9,b9,0))
c2.ae(t,u)
u=c3.r
if(u){s=C.iN(c8.j(0.5),0.8)
c2.cT(D.fqB,3.455751918948773,2.5132741228718345,!1,s)
c2.cT(D.fpe,3.455751918948773,2.5132741228718345,!1,s)
c2.ag(D.eCS,I.aO7,s)
c2.ag(D.ezQ,D.ezH,s)
c2.cT(D.fpv,2.2,1.4,!1,s)
c2.cT(D.fpc,-0.4,1.4,!1,s)}switch(c1){case 0:for(r=0;r<16;++r){q=3.141592653589793*(1.02+0.96*r/15)
p=Math.cos(q)
o=Math.sin(q)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=c0.gp(0)
c2.O(new A.k(p*14.5,-3+o*17.5),4.3,n)}p=A.L()
p.r=c0.gp(0)
c2.cT(D.fpK,3.141592653589793,3.141592653589793,!0,p)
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
c2.ag(D.eCJ,D.ezI,C.iN(G.nm,1.4))
o=A.L()
o.r=c0.gp(0)
c2.O(D.eCY,3,o)
o=A.L()
o.r=c0.gp(0)
c2.O(D.ezV,3,o)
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
c2.cT(D.fpR,3.4,2.5,!1,C.iN(o,1.4))
o=A.ap(m,B.c,0.3)
o.toString
c2.cT(D.fpD,3.6,2.2,!1,C.iN(o,1.2))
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
c2.O(D.ezJ,3,p)
break
case 3:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fpO,3.204424506661589,3.015928947446201,!0,p)
for(r=-3;r<=3;++r){p=A.ap(c0,B.c,0.18)
p.toString
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=0.9
o.r=p.gp(0)
o.d=B.bF
o.e=B.dL
c2.ag(new A.k(r*3.6,-19+Math.abs(r)*0.8),new A.k(r*4.6,-4),o)}for(p=c3.c,l=0;l<2;++l){k=D.dxd[l]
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
c2.cT(D.fpN,3.204424506661589,3.015928947446201,!0,p)
p=A.ap(c0,B.c,0.25)
p.toString
c2.ag(I.a9x,I.a9w,C.iN(p,1))
break
default:p=A.L()
p.r=c0.gp(0)
c2.cT(D.fpf,3.267256359733385,2.8902652413026098,!0,p)}i=B.h.D(c4.b,0,1)*0.4+0.1
p=A.bX(D.eDW,5,8)
o=D.agQ.j(i)
n=A.L()
n.r=o.gp(0)
c2.c3(p,n)
n=A.bX(D.eCC,5,8)
p=D.agQ.j(i)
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
a6.push(new A.jZ(A.bX(new A.k(a5,-3),a3,7)))
a4.aa()
a3=a4.e
if(a3==null)a3=a4.e=new A.Er(a4.glk().a.snapshot())
d.clipPath(a3.a,$.mx(),!0)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=D.bmr.gp(0)
c2.O(new A.k(a7,a8),2.1,a3)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=B.w.gp(0)
c2.O(new A.k(a7,a8),1.05,a3)
a3=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3.r=B.c.gp(0)
c2.O(new A.k(a7-0.7,a8-0.7),0.55,a3)
d.restore()}a3=o?D.a_j:c8.j(0.9)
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
if(o)b4=D.bww
else{u=A.ap(c8,D.bq1,0.6)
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
v.r=D.bpn.gp(0)
c2.ae(b8,v)
J.bq(d.save())
c2.nz(0,b8)
v=B.c.j(0.95)
u=A.L()
u.r=v.gp(0)
c2.aE(new A.a1(w,11,w+b6*2,13.2),u)
u=A.bX(new A.k(0,11.5+b7*1.1),b7*0.9,b6*1.4)
w=A.L()
w.r=D.bwB.gp(0)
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
c2.ae(w,u)}}if(c4.b>0.2){c2.cT(D.fpu,-1.2,2.2,!1,C.iN(c8.j(0.5),0.8))
c2.cT(D.fph,2.141592653589793,2.2,!1,C.iN(c8.j(0.5),0.8))}if(o&&c1!==2){c1=c3.c
w=A.L()
w.r=c1.gp(0)
c2.O(D.eCk,1.7,w)
w=A.L()
w.r=c1.gp(0)
c2.O(D.eCh,1.7,w)}},
igH(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=$.T(),f=new A.px(new A.p7()),e=A.wa(f,h),d=a3.a,a0=a3.b,a1=Math.min(d/450,a0/900),a2=A.L()
a2.san(A.jJ(B.J,new A.k(0,a0*0.46),D.de4,D.d4D,B.x,h))
e.aE(new A.a1(0,0,0+d,0+a0),a2)
a2=e.c
J.bq(a2.save())
a2.translate((d-450*a1)/2,(a0-900*a1)/2)
e.bS(0,a1)
w=new A.e5()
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
d.san(A.wk(B.J,230,A.a([D.bl6,B.L],a0),h,B.x,h,h,0))
e.c3(D.fpY,d)
a2.restore()
d=A.L()
d.san(A.wk(D.a9F,58,A.a([D.boq,B.L],a0),h,B.x,h,h,0))
e.O(D.a9F,58,d)
d=A.L()
d.r=D.bjP.gp(0)
e.O(D.a9F,24,d)
d=A.L()
d.r=D.a_J.gp(0)
e.O(D.eAD,5,d)
d=A.L()
d.r=D.a_J.gp(0)
e.O(D.eAH,3.4,d)
d=A.L()
d.r=D.a_J.gp(0)
e.O(D.eAG,2.4,d)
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
g=[D.bin,D.bkl,D.bqm][s]
u=$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=g.gp(0)
e.ae(r,t)}for(l=0;l<4;++l){o=D.cyE[l]
k=384+B.n.F(o,11)
g=o-2
d=k-24
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.b=B.ab
u.c=2.4
u.r=D.a03.gp(0)
u.d=B.bF
u.e=B.dL
e.ag(new A.k(o,k),new A.k(g,d),u)
g=A.bX(new A.k(g,k-27),11,46)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a03.gp(0)
e.c3(g,u)
d=A.bX(new A.k(o-12,d),8,24)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.a03.gp(0)
e.c3(d,u)}for(v=0;v<9;++v){g=B.n.F(v,3)
d=B.n.F(v,4)
u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=D.bjS.j(0.8).gp(0)
e.O(new A.k(20+v*52+g*7,400+d*5),1.2,u)}g=A.L()
g.san(A.jJ(D.ezc,D.ezf,D.d6W,B.Ab,B.x,h))
e.aE(new A.a1(-200,412,650,1300),g)
j=new A.e5()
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
e.nT(0,1,0.34)
g=A.L()
g.san(A.wk(B.J,250,A.a([D.brj,D.bkH,D.btb],a0),A.a([0,0.8,1],x.n),B.x,h,h,0))
e.O(B.J,250,g)
a2.restore()
for(v=0;v<40;++v){o=j.ah()*450
k=640+j.ah()*260
g=j.ah()
d=A.ap(D.ajg,D.bjl,j.ah())
d.toString
for(g=k-(6+g*10),i=-1;i<=1;++i){$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=1.3
a0.r=d.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o+i*2,k),new A.k(o+i*5,g+Math.abs(i)*3),a0)}}C.i94(e)
for(l=0;l<3;++l)C.icA(e,D.aC_[l])
C.icp(e,D.eAx)
for(o=118;o<190;o+=11){g=B.n.F(o,3)
d=B.n.F(o,4)
$.T()
a0=new A.ar(B.U,B.T,B.W,B.X,B.V)
a0.b=B.ab
a0.c=2.4
a0.r=D.a0_.gp(0)
a0.d=B.bF
a0.e=B.dL
e.ag(new A.k(o,452+g),new A.k(o+1,436+d),a0)}e.ag(D.ezF,D.ezY,C.iN(D.bk5,1.6))
a2.restore()
return f.nC()},
i94(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=$.T().r,g=x.v,f=new A.aG(h,B.ai,i,i,A.a([],g))
f.E(new A.b0(358,462))
f.E(new A.i1(354,422,370,382,374,332))
f.E(new A.aq(410,332))
f.E(new A.i1(416,382,432,422,428,462))
f.E(new A.by())
w=A.L()
w.san(A.jJ(new A.k(354,0),new A.k(430,0),D.dE9,B.lM,B.x,i))
d.ae(f,w)
v=new A.e5()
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
d.ag(new A.k(t,s),new A.k(t+w*3-1.5,s+8+r*12),p)}for(o=0;o<6;++o){n=D.dje[o]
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
r.r=D.ahB.gp(0)
r.d=B.bF
r.e=B.dL
d.ae(k,r)
for(j=0;j<6;++j){r=v.ah()
p=v.ah()
m=v.ah()
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=A.ap(D.bjY,D.bqk,v.ah()).j(0.92).gp(0)
d.O(new A.k(w+(r*36-18),q+(p*18-14)),8+m*7,l)}w+=0
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.b=B.ab
r.c=1.2
r.r=D.a0_.gp(0)
r.d=B.bF
r.e=B.dL
d.ag(new A.k(w,q+8),new A.k(w,q+22),r)
q=A.bX(new A.k(w,q+28),13,7)
w=new A.ar(B.U,B.T,B.W,B.X,B.V)
w.r=D.brG.gp(0)
d.c3(q,w)}},
icA(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=null,a5=b5.a,a6=b5.b,a7=b5.c,a8=b5.d,a9=a7*0.5,b0=A.bX(new A.k(a5,a6+2),a9,a7*2.8),b1=B.w.j(0.3),b2=$.T(),b3=A.L()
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
u.san(A.jJ(new A.k(b0,0),new A.k(v,0),D.djl,B.lM,B.x,a4))
b4.ae(w,u)
t=new A.e5()
t.d_(B.n.R(a5*7))
v=b4.c
J.bq(v.save())
b4.nz(0,w)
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
o=D.ajd.j(0.75)
n=A.L()
n.r=o.gp(0)
b4.aE(new A.a1(b0,u,b0+p,u+7),n)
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
f.aa()}b4.ae(f,C.iN(D.ajd.j(0.7),1.6))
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
m.r=D.ajo.gp(0)
b4.ae(b2,m)
m=A.L()
m.r=D.ajo.gp(0)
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
b1.san(A.jJ(new A.k(a5-n,0),new A.k(a5+n,0),D.dna,B.lM,B.x,a4))
b4.ae(e,b1)
J.bq(v.save())
b4.nz(0,e)
for(a9=p-o,s=0;s<70;++s){d=s/69
b1=Math.sin(d*3.141592653589793)
p=t.ah()
n=(t.hC()?B.w:D.bjv).j(0.16)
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
v.r=D.bqN.gp(0)
v.d=B.bF
v.e=B.dL
b4.ag(new A.k(a2,a3),new A.k(a2+(b1-0.5)*2,a3+3+b2*4),v)}a9=new A.aG(b0,B.ai,a4,a4,A.a([],b3))
b0=u+4
a9.E(new A.b0(a5-2.5,b0))
a9.E(new A.aq(a5,u-7))
a9.E(new A.aq(a5+2.5,b0))
a9.E(new A.by())
b0=A.L()
b0.r=D.bmU.gp(0)
b4.ae(a9,b0)},
icp(d,e){var w,v,u,t,s,r,q
for(w=e.a,v=e.b,u=v+0,t=v+-16,s=0;s<2;++s){r=w+K.aEb[s]
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.b=B.ab
q.c=3
q.r=D.a0_.gp(0)
q.d=B.bF
q.e=B.dL
d.ag(new A.k(r,u),new A.k(r,t),q)}u=A.bX(e.Z(0,I.aNy),24,36)
t=$.T()
r=A.L()
r.r=D.bvL.gp(0)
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
u.r=D.aii.gp(0)
d.ae(t,u)},
ibI(d){switch(B.n.F(d,8)){case 0:return D.b2K
case 1:return D.b2I
case 2:return D.b2H
case 3:return D.b2G
case 4:return D.b2J
case 5:return D.b2L
case 6:return D.hPF
default:return D.hPE}},
SX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var w=new C.bpE()
w.a=n
w.b=q
w.c=g
w.d=r
w.y=h
w.z=i
w.e=t
w.r=o
w.x=f
w.Q=j==null?D.a9I:j
w.as=k==null?D.EC:k
C.hDg(d,e,p,C.ibI(m),w,s,m,l)},
hEP(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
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
Nj(d){var w,v,u,t,s=A.a([],x.u)
for(w=d.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(!t.as&&B.a.i(t.b).length!==0)s.push(t)}s=new C.bSH(s)
s.bBV(d)
return s},
Hc(d,e,f,g,h,i,j){var w,v=A.U(g).k("X<1>")
v=A.d8(new A.X(g,new C.fv6(f),v),v.k("K.E"))
w=A.A(v,A.a0(v).k("ck.E"))
B.d.eG(w,d)
if(w.length===0)return null
v=A.a([f],x.s)
B.d.u(v,A.cF(w,0,A.dv(3,"count",x.S),A.U(w).c))
B.d.eG(v,d)
return new C.lL(e,v,B.d.cd(v,f),h,i,"tree",j)},
ixX(c5,c6,c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4="tf",b5="child",b6="children",b7="grandfather",b8="grandmother",b9="grandparent",c0=x.N,c1=A.S(c0,x.cg),c2=new C.h6P(c1),c3=x.s,c4=A.a([],c3)
for(w=c5.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)c4.push(B.a.i(w[u].b))
c4=A.jA(c4,c0)
t=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].x)
if(s.length!==0)c4.push(s)}c4=A.jA(c4,c0)
r=A.A(c4,A.a0(c4).k("ck.E"))
c4=A.a([],c3)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){s=B.a.i(w[u].z)
if(s.length!==0)c4.push(s)}c4=A.jA(c4,c0)
q=A.A(c4,A.a0(c4).k("ck.E"))
for(c4=w.length,v=A.U(t).k("X<1>"),s=v.k("K.E"),p=A.U(w).k("X<1>"),o=p.k("K.E"),n=x.S,u=0;u<w.length;w.length===c4||(0,A.H)(w),++u){m=w[u]
l=B.a.i(m.b)
k=m.d
j=k==null
if(j)i=b3
else{h=c5.c
h===$&&A.d()
i=h.h(0,k)}if(i!=null){h=i.c
if(h===D.wR)g="father"
else g=h===D.oB?"mother":"parent"
h=B.a.i(i.b)
f=A.A(new A.X(t,new C.h6R(l),v),s)
e=h+" is the "+g+" of "+l
c2.$2("parent",C.Hc(c6,"Who is the "+g+" of "+l+"?",h,f,e+".",e+". A family is a chain, and each person is a link.",20))
if(c7){d=A.A(new A.X(w,new C.h6S(i,m),p),o)
B.d.eG(d,c6)
c2.$2(b4,new C.lL("True or false: "+h+" is the "+g+" of "+l+".",Y.T9,0,"Yes, "+h+" is the "+g+" of "+l+".","",b4,15))
if(d.length!==0)c2.$2(b4,new C.lL("True or false: "+B.a.i(B.d.gH(d).b)+" is the "+g+" of "+l+".",Y.T9,1,"No, the "+g+" of "+l+" is "+h+".","",b4,15))}}a0=c5.GJ(m)
h=a0.length
if(h!==0){a1=a0[c6.aL(h)]
h=B.a.i(a1.b)
f=A.A(new A.X(t,new C.h6T(l,a0,c5),v),s)
e=a1.c
if(e===D.wR)e="son"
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
for(f=a5.$ti,e=new A.lY(a5,a5.r,f.k("lY<1>")),e.c=a5.e,f=f.c;e.A();){a3=e.d
a4.push(A.v(a3==null?f.a(a3):a3))}f=a0.length
e=""+f
f=f===1
a3=f?b5:b6
f=f?b5:b6
c2.$2("count",C.Hc(c6,"How many children does "+l+" have?",""+h,a4,a2+e+" "+a3+".","Count them with me: "+l+" has "+e+" "+f+".",15))
if(a0.length>=2&&a0[0].Q!==a0[1].Q){h=B.a.i(B.d.gH(a0).b)
f=A.a([],c3)
for(e=A.U(a0),a2=e.k("i7<1>"),a3=new A.i7(a0,1,b3,a2),a3.mx(a0,1,b3,e.c),a3=new A.bN(a3,a3.gI(0),a2.k("bN<ak.E>")),a2=a2.k("ak.E");a3.A();){e=a3.d
f.push(B.a.i((e==null?a2.a(e):e).b))}c2.$2("oldest",C.Hc(c6,"Who is the oldest child of "+l+"?",h,f,B.a.i(B.d.gH(a0).b)+" was born first.","The first born of "+l+" is "+B.a.i(B.d.gH(a0).b)+". The eldest child often helps to guide the younger ones.",20))}}a6=c5.as1(m)
if(a6!=null){h=B.a.i(a6.b)
f=A.A(new A.X(t,new C.h6U(l),v),s)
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
j=A.A(new A.X(t,new C.h6V(l),v),s)
h=k+" is the "
f=a7.c
e=f===D.wR
if(e)a2=b7
else a2=f===D.oB?b8:b9
if(e)f=b7
else f=f===D.oB?b8:b9
c2.$2("grand",C.Hc(c6,"Who is the grandparent of "+l+"?",k,j,h+a2+" of "+l+".",h+f+" of "+l+", two steps up the tree.",20))}a8=c5.aNF(m)
k=a8.length
if(k!==0){k=B.a.i(a8[c6.aL(k)].b)
j=A.A(new A.X(t,new C.h6W(l,a8,c5),v),s)
h=k+" and "+l
c2.$2("sibling",C.Hc(c6,"Who is a brother or sister of "+l+"?",k,j,h+" share the same parent.",h+" are brother and sister: the same roots, two branches.",20))}k=B.a.i(m.x)
if(k.length!==0){j=A.A(r,c0)
B.d.u(j,D.cRG)
h=l+" was born in "+k
c2.$2("place",C.Hc(c6,"Where was "+l+" born?",k,j,h+".",h+". Every one of us comes from a place.",20))}k=B.a.i(m.z)
if(k.length!==0){j=A.A(q,c0)
B.d.u(j,D.d81)
h=l+" works as "+k
f=h+"."
c2.$2("job",C.Hc(c6,"What work does "+l+" do?",k,j,f,h+". Work is how we serve the family and the village.",20))
h=A.a([],c3)
for(j=w.length,a9=0;a9<w.length;w.length===j||(0,A.H)(w),++a9){b0=w[a9]
if(B.a.i(b0.z).toLowerCase()!==k.toLowerCase())h.push(B.a.i(b0.b))}c2.$2("who",C.Hc(c6,"Who works as "+k+"?",l,h,f,"Remember: "+l+" works as "+k+".",20))}k=A.ag("(1[6-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(m.w)
b1=k==null?b3:k.b[1]
if(b1!=null){b2=A.j0(b1,b3,b3)
c2.$2("year",C.Hc(c6,"In which year was "+l+" born?",b1,A.a([""+(b2+2),""+(b2-3),""+(b2+5),""+(b2-1)],c3),l+" was born in "+b1+".",l+" was born in the year "+b1+".",25))}}return c1},
bEZ(d,e,f,g){var w,v,u,t,s,r,q,p,o,n={},m=C.Nj(d),l=new A.e5()
l.d_(f)
w=C.ixX(m,l,g)
for(v=new A.du(w,w.r,w.e);v.A();)J.hme(v.d,l)
v=A.a0(w).k("cx<1>")
u=A.A(new A.cx(w,v),v.k("K.E"))
B.d.eG(u,l)
t=A.a([],x.J)
s=A.aS(x.N)
n.a=0
for(;;){if(!(t.length<e&&B.d.aS(u,new C.fIN(n,w))))break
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
if(v<e){v=A.A(D.aB0,x.df)
B.d.eG(v,l)
for(p=v.length,r=0;r<v.length;v.length===p||(0,A.H)(v),++r){o=v[r]
if(t.length>=e)break
t.push(C.hDn(o,l))}}else if(!g&&v>3){o=C.hDn(D.aB0[l.aL(14)],l)
t[t.length-1-l.aL(3)]=o}return t},
hDn(d,e){var w=d.b,v=w[d.c]
w=A.A(w,x.N)
B.d.eG(w,e)
return new C.lL(d.a,w,B.d.cd(w,v),d.d,d.e,d.f,d.r)},
hIy(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=C.Nj(a2),a1=new A.e5()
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
k.mx(m,0,5,l.c)
j=k.d5(0)
if(new A.O(j,new C.fYx(),A.U(j).k("O<1,G>")).fI(0).a<j.length)continue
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
J.bT(e.bX(0,a0.an7(q),new C.fYy()),q)}if(e.a>=2&&w.length<4){t=e.$ti.k("cx<1>")
d=A.A(new A.cx(e,t),t.k("K.E"))
B.d.fA(d)
v=A.a([],v)
for(u=A.cF(d,0,A.dv(5,"count",u),A.U(d).c),t=u.$ti,u=new A.bN(u,u.gI(0),t.k("bN<ak.E>")),t=t.k("ak.E");u.A();){s=u.d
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
aRs(d){return B.d.aoB(D.aDw,new C.fEz(d))},
inj(d){return A.nM(new A.X(D.aDw,new C.fM2(d),x.av))},
bTv(d){return C.hSq(d)},
hSq(d){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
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
BW(d,e){return C.hSn(d,e)},
hSn(d,e){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o,n,m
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
return A.b(r.aC("Int","ngmy_family_stars_v1_"+p.toLowerCase(),q),$async$BW)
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
bTu(d,e,f){return C.hSo(d,e,f)},
hSo(d,e,f){var w=0,v=A.j(x.S),u,t=2,s=[],r,q,p,o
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
BX(d,e,f,g){return C.hSp(d,e,f,g)},
hSp(d,e,f,g){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m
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
return A.b(r.aC("Int","ngmy_family_best_v1_"+p.toLowerCase()+"_"+e+"_"+f,g),$async$BX)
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
h8Z(d,e,f,g){return new C.alu(g,d==null?A.a(["","","",""],x.s):d,e,f)},
hQr(d){var w,v,u,t=d.h(0,"q")
t=J.l(t==null?"":t)
w=A.a([],x.s)
v=x.j
u=J.aJ(v.b(d.h(0,"a"))?v.a(d.h(0,"a")):B.bK)
while(u.A())w.push(J.l(u.gN(u)))
u=x.N
w=A.cF(w,0,A.dv(4,"count",x.S),u).d5(0)
B.d.u(w,A.c7(Math.max(0,4-(v.b(d.h(0,"a"))?J.aa(v.a(d.h(0,"a"))):0)),"",!1,u))
v=A.aT(d.h(0,"c"))
v=v==null?null:B.h.M(v)
v=B.n.D(v==null?0:v,0,3)
u=A.aT(d.h(0,"s"))
u=u==null?null:B.h.M(u)
return C.h8Z(w,v,B.n.D(u==null?20:u,5,60),t)},
hno(d){var w,v,u,t,s,r,q=J.a2(d),p=q.h(d,"id")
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
if(u.b(r))v.push(C.hQr(A.a4(r,t,s)))}return new C.N1(p,w,v)},
hhz(d){var w,v=A.a([],x.c)
for(w=J.aJ(d.z);w.A();)v.push(C.hno(w.gN(w)))
return v},
aSY(d,e){var w=e.c===D.oB
if(d.an7(e)===0&&d.GJ(e).length!==0)return w?0:1
if(d.GJ(e).length!==0||d.as1(e)!=null)return w?2:3
return w?4:5},
hJD(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nj(a4),a3=new A.e5()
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
f=a2.aNF(m)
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
if(k===D.wR)k="father"
else k=k===D.oB?"mother":"parent"
l.push("I am the "+k+" of "+B.a.i(B.d.gH(h).b)+".")}if(j!=null){k=j.c
if(k===D.wR)k="father"
else k=k===D.oB?"mother":"parent"
l.push("My "+k+" is "+B.a.i(j.b)+".")}if(l.length<3)continue
B.d.eG(l,a3)
B.d.b_(l,new C.h7f())
d=B.a.i(m.b)
a0=A.A(new A.X(s,new C.h7g(d),o),n)
B.d.eG(a0,a3)
k=A.a([d],t)
i=A.U(a0)
a1=new A.i7(a0,0,3,i.k("i7<1>"))
a1.mx(a0,0,3,i.c)
B.d.u(k,a1)
B.d.eG(k,a3)
a1=C.aSY(a2,m)
i=new A.i7(l,0,4,p)
i.mx(l,0,4,r)
w.push(new C.bb4(d,a1,i.d5(0),k))
if(w.length>=5)break}return w},
hAs(d){return B.a.q(d,"married to")||B.a.q(d," of ")||B.a.Y(d,"My ")?1:0},
hII(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=C.Nj(a4),a3=new A.e5()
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
i.mx(k,0,4,j.c)
h=i.d5(0)
i=A.a([],v)
for(k=t.length,j=l.a,g=0;g<t.length;t.length===k||(0,A.H)(t),++g){q=t[g]
if(q.a!==j&&!B.d.aS(h,new C.fZ8(q))&&q.d!==j)i.push(q)}B.d.eG(i,a3)
k=i.length
if(k===0)continue
k=Math.min(2,k)
j=new A.i7(i,0,k,m)
j.mx(i,0,k,n)
f=j.d5(0)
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
lL:function lL(d,e,f,g,h,i,j){var _=this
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
fv6:function fv6(d){this.a=d},
h6P:function h6P(d){this.a=d},
h6Q:function h6Q(){},
h6R:function h6R(d){this.a=d},
h6S:function h6S(d,e){this.a=d
this.b=e},
h6T:function h6T(d,e,f){this.a=d
this.b=e
this.c=f},
h6O:function h6O(d,e){this.a=d
this.b=e},
h6U:function h6U(d){this.a=d},
h6V:function h6V(d){this.a=d},
h6W:function h6W(d,e,f){this.a=d
this.b=e
this.c=f},
h6N:function h6N(d,e){this.a=d
this.b=e},
fIN:function fIN(d,e){this.a=d
this.b=e},
auN:function auN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fYx:function fYx(){},
fYy:function fYy(){},
zJ:function zJ(d,e,f){this.a=d
this.b=e
this.c=f},
fEz:function fEz(d){this.a=d},
fM2:function fM2(d){this.a=d},
alu:function alu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNs:function bNs(){},
N1:function N1(d,e,f){this.a=d
this.b=e
this.c=f},
bb4:function bb4(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
h7f:function h7f(){},
h7g:function h7g(d){this.a=d},
aaz:function aaz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZ8:function fZ8(d){this.a=d},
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
R1:function R1(d,e,f,g,h){var _=this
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
cr7:function cr7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cr8:function cr8(d){this.a=d},
cr6:function cr6(d){this.a=d},
cr9:function cr9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cra:function cra(){},
crb:function crb(d,e){this.a=d
this.b=e},
crc:function crc(){},
crd:function crd(d){this.a=d},
cr3:function cr3(d){this.a=d},
cr4:function cr4(d,e){this.a=d
this.b=e},
cr5:function cr5(d,e,f){this.a=d
this.b=e
this.c=f},
cqZ:function cqZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cr0:function cr0(d,e){this.a=d
this.b=e},
cr1:function cr1(d,e){this.a=d
this.b=e},
cr_:function cr_(d,e){this.a=d
this.b=e},
cqY:function cqY(){},
cr2:function cr2(){},
bd4:function bd4(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cR4:function cR4(){},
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
cG0:function cG0(d){this.a=d},
cG_:function cG_(d){this.a=d},
cG8:function cG8(d,e){this.a=d
this.b=e},
cG9:function cG9(d,e){this.a=d
this.b=e},
cGa:function cGa(d){this.a=d},
cG7:function cG7(d){this.a=d},
cGb:function cGb(d){this.a=d},
cGc:function cGc(d,e){this.a=d
this.b=e},
cGd:function cGd(){},
cGe:function cGe(d){this.a=d},
cG2:function cG2(d){this.a=d},
cG3:function cG3(d,e){this.a=d
this.b=e},
cG1:function cG1(d,e){this.a=d
this.b=e},
cG4:function cG4(){},
cG5:function cG5(){},
cG6:function cG6(d,e){this.a=d
this.b=e},
aAl:function aAl(){},
aHy:function aHy(){},
hf6(d){var w=d.a,v=d.b,u=Math.min(w/450,v/900)
return new A.bs0((w-450*u)/2,(v-900*u)/2,u)},
agh:function agh(){},
f6Y:function f6Y(d){this.a=d},
aLq:function aLq(d){var _=this
_.a=d
_.b=null
_.c=""
_.d=0},
fhf:function fhf(d){this.a=d},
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
f6Z:function f6Z(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f7_:function f7_(d,e,f){this.a=d
this.b=e
this.c=f},
f70:function f70(d,e,f){this.a=d
this.b=e
this.c=f},
f71:function f71(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f72:function f72(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f73:function f73(){},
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
dsb:function dsb(){},
a2E:function a2E(d,e){this.a=d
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
return A.ay(u,A.r(u,A.B(v,B.m,u,B.e,B.O,0,u,u),B.f,u,u,new A.q(f,u,u,t,s,u,B.o),u,u,u,u,Aa.a1M,u,u,u),B.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,u,!1,B.a3)},
hob(d,e,f,g,h,i,j){return new C.amJ(i,h,d,j,e,f,g,null)},
a7a:function a7a(d,e){this.c=d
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
WI:function WI(d,e,f,g,h){var _=this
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
e0G:function e0G(d,e){this.a=d
this.b=e},
e0H:function e0H(d){this.a=d},
e0I:function e0I(d,e){this.a=d
this.b=e},
e0E:function e0E(d){this.a=d},
e0F:function e0F(d){this.a=d},
e0D:function e0D(d){this.a=d},
e0B:function e0B(d){this.a=d},
e0C:function e0C(d){this.a=d},
e0A:function e0A(d,e){this.a=d
this.b=e},
e0J:function e0J(d){this.a=d},
e0K:function e0K(d,e){this.a=d
this.b=e},
e0L:function e0L(d,e){this.a=d
this.b=e},
e0M:function e0M(d,e){this.a=d
this.b=e},
e0P:function e0P(d,e){this.a=d
this.b=e},
e0Q:function e0Q(d,e){this.a=d
this.b=e},
e0R:function e0R(d,e){this.a=d
this.b=e},
e0S:function e0S(d,e){this.a=d
this.b=e},
e0T:function e0T(d,e){this.a=d
this.b=e},
e0U:function e0U(d,e,f){this.a=d
this.b=e
this.c=f},
e0V:function e0V(d,e){this.a=d
this.b=e},
e0W:function e0W(d,e){this.a=d
this.b=e},
e0N:function e0N(d){this.a=d},
e0O:function e0O(d){this.a=d},
a0w:function a0w(d,e){this.a=d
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
Un:function Un(d,e){this.c=d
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
ilN(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="(1[5-9]\\d\\d|20\\d\\d)",a4=C.ajw(a6),a5=a4.length
if(a5===0)return""
w=A.S(x.N,x.P)
for(v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
w.n(0,u.a,u)}t=A.bK(new A.Y(Date.now(),0,!1))
s=new C.fIf(w,a4)
a5=a4.length
r='Family tree "'+a6.b+'" ('+a5+" people):\n"
for(q=A.U(a4),p=q.k("X<1>"),q=q.k("cR<1,m>"),o=q.k("K.E"),n=x.s,v=0;v<a4.length;a4.length===a5||(0,A.H)(a4),++v){u=a4[v]
m=A.a([],n)
l=u.c
if(l!==D.ze)m.push(l===D.wR?"male":"female")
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
m.push("child of "+l+k)}a0=A.A(new A.cR(new A.X(a4,new C.fId(u,f),p),new C.fIe(),q),o)
if(a0.length!==0)m.push("children: "+B.d.aK(a0,", "))
l=m.length===0?"":" \u2014 "+B.d.aK(m,"; ")
l=r+("- "+u.b+l)
a1=B.a.i(u.r)
r=a1.length
if(r!==0){l+=". Notes: "+(r>600?B.a.av(a1,0,600)+"\u2026":a1)
r=l}else r=l
r+="\n"}return B.a.i(r.charCodeAt(0)==0?r:r)},
ilO(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=C.ajw(a0),d=e.length
if(d===0)return""
w=x.N
v=A.S(w,x.P)
for(u=0;t=e.length,u<t;e.length===d||(0,A.H)(e),++u){s=e[u]
v.n(0,s.a,s)}r=new C.fIk(v,e)
q=new C.fIi(v)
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
for(l=B.d.gad(e),k=new A.eo(l,new C.fIj(p,m));k.A();t=f){j=l.gN(0)
i=A.a([],w)
h=r.$1(j)
if(h!=null)i.push("married to "+v.h(0,h).b)
g=j.d
if(g!=null&&v.am(0,g)&&h!==g)i.push("child of "+v.h(0,g).b)
j=j.b
f=i.length===0?"":" \u2014 "+B.d.aK(i,", ")
f=t+("\u2022 "+j+f+"\n")}t+="\n"}return B.a.i(t.charCodeAt(0)==0?t:t)},
i6t(d,e,f,g){var w,v,u=C.ilP(d,e)
if(u<=0||f.length<=u)return new A.afX(!1,D.DV,f)
if(g.q(0,e.a))return new A.afX(!1,D.DV,f)
w=A.U(f).c
v=A.cF(f,0,A.dv(u,"count",x.S),w).d5(0)
return new A.afX(!0,A.cF(f,u,null,w).d5(0),v)},
i6u(d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=d5?d3.f:C.ajw(d3),d2=d1.length
if(d2===0)return D.hMM
w=x.N
v=A.S(w,x.P)
for(u=0;u<d1.length;d1.length===d2||(0,A.H)(d1),++u){t=d1[u]
v.bX(0,t.a,new C.diX(t))}s=new C.djd(v)
d2=x.dy
r=A.S(w,d2)
q=new C.dj5(r)
for(p=new A.du(v,v.r,v.e);p.A();){o=p.d
n=o.e
if(!s.$1(n)||n===o.a)continue
o=o.a
n.toString
q.$2(o,n)
q.$2(n,o)}m=new C.dj4(r)
l=A.S(w,x.do)
for(p=new A.du(v,v.r,v.e);p.A();){o=p.d
k=o.d
j=!0
if(s.$1(k)){i=o.a
if(k!==i){k.toString
j=m.$2(k,i)}}if(j)continue
J.bT(l.bX(0,k,new C.diY()),o)}h=new C.dj3(s)
g=new C.dj2(l,r)
p=v.$ti.k("ba<2>")
o=p.k("X<K.E>")
f=A.A(new A.X(new A.ba(v,p),new C.diZ(h),o),o.k("K.E"))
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
a9=new C.djb(new C.dj7(a1,a2,v,r,a3,l,d3,d4,a4,a5,a6),a8,A.S(p,d2),a7)
p=e.a
a9.$2(p,0)
for(o=new A.du(v,v.r,v.e),j=a2.gamD(a2);o.A();){b0=o.d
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
b7=new C.diW(a2,new C.djc(),b6,a3,b4,v,a4,a5,a6,b5)
for(d2=a8.length,u=0;u<a8.length;a8.length===d2||(0,A.H)(a8),++u){b8=a8[u]
w=a7.h(0,b8)
w.toString
b7.$2(b8,w)}for(d2=new A.du(b4,b4.r,b4.e),b9=1/0,c0=0,c1=16;d2.A();){w=d2.d.b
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
a3.bM(0,new C.dj_(c6,b4))
for(d2=new A.ce(a4,a4.$ti.k("ce<1,2>")).gad(0),w=x.g;d2.A();){c7=d2.d
c8=c7.a
c9=b6.h(0,c8)
if(c9==null)continue
o=A.a([],w)
for(j=J.aJ(c7.b);j.A();){i=j.gN(j)
if(b6.am(0,i)){d0=b6.h(0,i)
d0.toString
o.push(new A.k(d0,b4.h(0,i).b.b))}}for(j=B.d.gad(b5),i=new A.eo(j,new C.dj0(c8));i.A();)o.push(j.gN(0).b)
if(o.length===0)continue
B.d.b_(o,new C.dj1())
c6.push(new C.aLk(new A.k(c9,b4.h(0,c8).b.b+112),B.J,!1,o))}return new C.bhj(b4,c6,b5,c0+c2+24,c1+24,p,b6.h(0,p))},
hEa(d){var w=A.ag("(1[5-9]\\d\\d|20\\d\\d)",!0,!1,!1,!1).cE(d)
return w==null?null:w.b[1]},
hxl(d,e,f,g,h,i,j,k,l,m,n){return new C.a0M(k,f,j,e,l,n,m,d,g,h,i,null)},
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
e2l:function e2l(d){this.a=d},
e2k:function e2k(d){this.a=d},
e2n:function e2n(d,e){this.a=d
this.b=e},
e2o:function e2o(d,e){this.a=d
this.b=e},
e2p:function e2p(d){this.a=d},
e2j:function e2j(d,e){this.a=d
this.b=e},
e2m:function e2m(d){this.a=d},
e2r:function e2r(d){this.a=d},
e2q:function e2q(d,e){this.a=d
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
e1M:function e1M(d){this.a=d},
e1K:function e1K(d){this.a=d},
e1L:function e1L(d){this.a=d},
e1N:function e1N(d,e){this.a=d
this.b=e},
e1H:function e1H(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e18:function e18(d){this.a=d},
e19:function e19(d,e){this.a=d
this.b=e},
e1q:function e1q(d){this.a=d},
e1o:function e1o(d){this.a=d},
e1p:function e1p(d,e){this.a=d
this.b=e},
e1r:function e1r(d){this.a=d},
e1s:function e1s(d,e){this.a=d
this.b=e},
e1G:function e1G(d,e){this.a=d
this.b=e},
e1n:function e1n(d){this.a=d},
e1m:function e1m(d){this.a=d},
e1l:function e1l(d,e){this.a=d
this.b=e},
e1D:function e1D(){},
e1E:function e1E(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e1C:function e1C(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e1w:function e1w(d){this.a=d},
e1x:function e1x(d,e,f){this.a=d
this.b=e
this.c=f},
e1v:function e1v(d,e){this.a=d
this.b=e},
e1y:function e1y(d,e){this.a=d
this.b=e},
e1t:function e1t(d,e){this.a=d
this.b=e},
e1u:function e1u(){},
e1z:function e1z(d,e){this.a=d
this.b=e},
e1A:function e1A(d){this.a=d},
e1B:function e1B(d,e){this.a=d
this.b=e},
e1F:function e1F(d,e){this.a=d
this.b=e},
e0X:function e0X(d,e){this.a=d
this.b=e},
e0Y:function e0Y(d,e){this.a=d
this.b=e},
e1P:function e1P(d,e,f){this.a=d
this.b=e
this.c=f},
e1J:function e1J(d,e,f){this.a=d
this.b=e
this.c=f},
e1I:function e1I(d){this.a=d},
e0Z:function e0Z(d){this.a=d},
e1_:function e1_(d){this.a=d},
e10:function e10(){},
e11:function e11(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e15:function e15(d,e){this.a=d
this.b=e},
e14:function e14(d,e){this.a=d
this.b=e},
e13:function e13(d){this.a=d},
e16:function e16(d,e){this.a=d
this.b=e},
e12:function e12(d){this.a=d},
e1O:function e1O(d){this.a=d},
e1i:function e1i(){},
e1j:function e1j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1h:function e1h(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1d:function e1d(d,e,f){this.a=d
this.b=e
this.c=f},
e1c:function e1c(d,e,f){this.a=d
this.b=e
this.c=f},
e1a:function e1a(d,e){this.a=d
this.b=e},
e1e:function e1e(d){this.a=d},
e1f:function e1f(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1b:function e1b(d,e){this.a=d
this.b=e},
e1g:function e1g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1k:function e1k(d,e){this.a=d
this.b=e},
e1W:function e1W(){},
e1X:function e1X(d,e){this.a=d
this.b=e},
e1Y:function e1Y(d){this.a=d},
e1Z:function e1Z(d,e){this.a=d
this.b=e},
e1S:function e1S(d){this.a=d},
e1Q:function e1Q(d,e){this.a=d
this.b=e},
e1T:function e1T(d,e){this.a=d
this.b=e},
e1U:function e1U(d,e){this.a=d
this.b=e},
e1V:function e1V(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e2_:function e2_(d){this.a=d},
e1R:function e1R(d){this.a=d},
e17:function e17(d){this.a=d},
bhh:function bhh(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
diU:function diU(d){this.a=d},
diT:function diT(d,e){this.a=d
this.b=e},
diV:function diV(d){this.a=d},
diS:function diS(d,e){this.a=d
this.b=e},
fIf:function fIf(d,e){this.a=d
this.b=e},
fIg:function fIg(d){this.a=d},
fIh:function fIh(){},
fId:function fId(d,e){this.a=d
this.b=e},
fIe:function fIe(){},
fIk:function fIk(d,e){this.a=d
this.b=e},
fIl:function fIl(d){this.a=d},
fIm:function fIm(){},
fIi:function fIi(d){this.a=d},
fIj:function fIj(d,e){this.a=d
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
diX:function diX(d){this.a=d},
djd:function djd(d){this.a=d},
dj5:function dj5(d){this.a=d},
dj6:function dj6(){},
dj4:function dj4(d){this.a=d},
diY:function diY(){},
dj3:function dj3(d){this.a=d},
dj2:function dj2(d,e){this.a=d
this.b=e},
diZ:function diZ(d){this.a=d},
dj7:function dj7(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dj8:function dj8(d){this.a=d},
dj9:function dj9(d){this.a=d},
dja:function dja(){},
djb:function djb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
djc:function djc(){},
diW:function diW(d,e,f,g,h,i,j,k,l,m){var _=this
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
dj_:function dj_(d,e){this.a=d
this.b=e},
dj0:function dj0(d){this.a=d},
dj1:function dj1(){},
aLk:function aLk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhk:function bhk(d,e){this.b=d
this.a=e},
dje:function dje(){},
djf:function djf(d){this.a=d},
djg:function djg(d){this.a=d},
djh:function djh(){},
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
fn1:function fn1(d){this.a=d},
bom:function bom(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
eXG:function eXG(d){this.a=d},
eXF:function eXF(d,e){this.a=d
this.b=e},
a0M:function a0M(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dxj:function dxj(d,e){this.a=d
this.b=e},
dxi:function dxi(d){this.a=d},
dxg:function dxg(d){this.a=d},
dxh:function dxh(d){this.a=d},
dxs:function dxs(d){this.a=d},
dxt:function dxt(d){this.a=d},
dxr:function dxr(d,e){this.a=d
this.b=e},
dxu:function dxu(){},
dxx:function dxx(d){this.a=d},
dxq:function dxq(d,e){this.a=d
this.b=e},
dxw:function dxw(){},
dxy:function dxy(d){this.a=d},
dxp:function dxp(d,e){this.a=d
this.b=e},
dxz:function dxz(d){this.a=d},
dxo:function dxo(d){this.a=d},
dxA:function dxA(d){this.a=d},
dxn:function dxn(d){this.a=d},
dxB:function dxB(d){this.a=d},
dxm:function dxm(d){this.a=d},
dxC:function dxC(d){this.a=d},
dxl:function dxl(d){this.a=d},
dxD:function dxD(d){this.a=d},
dxk:function dxk(d,e){this.a=d
this.b=e},
dxv:function dxv(d){this.a=d},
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
dxE:function dxE(d){this.a=d},
dxF:function dxF(d,e){this.a=d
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
dxO:function dxO(d){this.a=d},
GK:function GK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
hsf(d){var w=d.dc,v=x.N
return w.j5(w,new C.cg2(),v,v)},
hZ5(d){var w=d.bw
if(w>=0)return w
return 5},
hsh(d,e){var w,v=B.a.i(e.toLowerCase())
if(v.length===0)return null
w=C.hsf(d).h(0,v)
if(w==null||w.length===0)return null
return A.bm(w)},
hsg(d,e){var w=C.hsh(d,e)
if(w!=null&&w.ca(new A.Y(Date.now(),0,!1)))return!0
return!1},
hZ6(d,e){var w,v,u,t,s=B.a.i(e.toLowerCase())
if(s.length===0)return
w=x.N
v=A.a4(C.hsf(d),w,w)
u=C.hsh(d,e)
t=u!=null&&u.ca(new A.Y(Date.now(),0,!1))?u:new A.Y(Date.now(),0,!1)
v.n(0,s,t.bO(A.dE(30,0,0,0,0,0).a).ac().al())
d.dc=v},
b1Z(d,e,f,g,h,i,j){var w=0,v=A.j(x.y),u,t
var $async$b1Z=A.e(function(k,l){if(k===1)return A.f(l,v)
for(;;)switch(w){case 0:if(j.w){u=!0
w=1
break}t=j.a
w=3
return A.b(A.lT(t,B.K_),$async$b1Z)
case 3:if(l){u=!0
w=1
break}u=A.lt(!1,f,t,!1,g.length!==0?g:"Subscribe for Family Tree access \u2014 create trees and upload photos (30 days).",B.K_,i)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b1Z,v)},
cg2:function cg2(){},
hZ3(){var w,v=$.o8(),u=J.eI(8,x.N)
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
a8S(d){return C.hZ4(d)},
hZ4(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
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
cg1(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n,m
var $async$cg1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:n=B.a.i(d.toLowerCase())
if(n.length===0){u=null
w=1
break}m=J
w=3
return A.b(C.Jw(),$async$cg1)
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
return A.i($async$cg1,v)},
OF(d){var w=0,v=A.j(x.T),u,t,s,r,q,p,o,n
var $async$OF=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=null
w=1
break}w=3
return A.b(C.cg1(d),$async$OF)
case 3:t=f
w=t!=null?4:5
break
case 4:w=6
return A.b(C.Jw(),$async$OF)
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
return A.b(C.a8S(s),$async$OF)
case 9:case 8:u=t
w=1
break
case 5:n=C.hZ3()
w=10
return A.b(C.Jw(),$async$OF)
case 10:s=f
J.aN(s,n,A.J(["email",B.a.i(d.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=11
return A.b(C.a8S(s),$async$OF)
case 11:u=n
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$OF,v)},
b1Y(d){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b1Y=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d.toLowerCase())
if(j.length===0){w=1
break}w=3
return A.b(C.Jw(),$async$b1Y)
case 3:t=f
for(s=J.dm(t),r=s.gdS(t),r=r.d5(r),q=r.length,p=x.f,o=!1,n=0;n<r.length;r.length===q||(0,A.H)(r),++n){m=r[n]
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
return A.b(C.OF(d),$async$a8T)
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
hZ7(){var w,v=$.o8(),u=J.eI(10,x.N)
for(w=0;w<10;++w)u[w]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[v.aL(32)]
return"FT"+B.d.i4(u)},
arJ(d,e){var w=0,v=A.j(x.he),u,t,s,r,q,p
var $async$arJ=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.cg(),$async$arJ)
case 3:if(!g){u=null
w=1
break}t=C.hZ7()
w=4
return A.b(A.WJ(),$async$arJ)
case 4:s=g
r=B.dX.aM(B.S.au(d.fz(),null))
r=B.cO.gcl().aM(r)
q=e?999:2
J.aN(s,t,A.J(["ownerEmail",d.b,"code",d.a,"payload",r,"usesRemaining",q,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(A.a8U(s),$async$arJ)
case 5:p=e?999:2
u=new A.a1T("NGMYFTSYNC2|"+t,t,p)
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
return A.b(A.WJ(),$async$arI)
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
try{r=B.ce.cF(0,B.cN.aM(t))
s=C.hsi(r)}catch(f){q=A.ac(f)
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
hsi(d){var w,v,u,t,s=null
try{w=B.S.aN(0,d,s)
if(!x.f.b(w))return s
u=J.t(w,"marker")
if(J.l(u==null?"":u)!=="ngmyFamilyTreeSync")return s
u=C.hZ9(A.a4(w,x.N,x.z))
return u}catch(t){v=A.ac(t)
$.am.$1("[family tree sync] parse: "+A.v(v))
return s}},
hb3(d){var w=0,v=A.j(x.m),u,t,s
var $async$hb3=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(B.a.Y(s,"NGMYFTSYNC2|")){t=s.split("|")
if(t.length>=2){u=C.arI(t[1])
w=1
break}u=null
w=1
break}u=C.hsi(s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$hb3,v)},
hZ9(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=d.h(0,"code"),h=J.l(i==null?"":i)
i=d.h(0,"ownerEmail")
w=J.l(i==null?"":i)
if(h.length===0||w.length===0)return null
v=d.h(0,"trees")
i=x.j
if(i.b(v)){u=J.cJ(v,x.f)
u=A.ct(u,new C.cg4(),u.$ti.k("K.E"),x.k)
t=A.a0(u).k("X<K.E>")
s=A.A(new A.X(u,new C.cg5(),t),t.k("K.E"))}else s=A.a([],x._)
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
n=A.ct(n,new C.cg6(),n.$ti.k("K.E"),o)
k=A.a0(n).k("X<K.E>")
j=A.A(new A.X(n,new C.cg7(),k),k.k("K.E"))
if(j.length!==0)q.n(0,m,j)}return new C.arK(h,w,s,r,q)},
arM(d,e){var w=0,v=A.j(x.y),u,t
var $async$arM=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:if(B.a.i(d).length===0){u=!1
w=1
break}if(T.Ow(e,d)){u=!0
w=1
break}t=J
w=3
return A.b(C.Bt(d),$async$arM)
case 3:u=t.cM(g)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$arM,v)},
cgd(d){var w=0,v=A.j(x.bC),u,t,s
var $async$cgd=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=J
w=3
return A.b(C.Bt(d),$async$cgd)
case 3:t=s.b8(f,new C.cge(),x.cs)
t=A.A(t,t.$ti.k("ak.E"))
B.d.b_(t,new C.cgf())
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cgd,v)},
WK(d,e,f,g){var w=0,v=A.j(x.m),u,t,s,r,q,p,o,n,m
var $async$WK=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:if(B.a.i(e).length===0){u=null
w=1
break}t=!f
m=t
if(m){w=3
break}else i=m
w=4
break
case 3:w=5
return A.b(C.arM(e,d),$async$WK)
case 5:i=!i
case 4:if(i){u=null
w=1
break}w=t?6:8
break
case 6:w=9
return A.b(C.OF(e),$async$WK)
case 9:s=i
if(s==null){u=null
w=1
break}w=7
break
case 8:s="ADMIN-LOCAL"
case 7:w=10
return A.b(C.Bt(e),$async$WK)
case 10:r=i
if(g!=null&&B.a.i(g).length!==0){t=J.dM(r,new C.cgb(g))
r=A.A(t,t.$ti.k("K.E"))}t=J.a2(r)
if(t.gar(r)){u=null
w=1
break}t=t.dV(r,new C.cgc(e),x.k)
r=A.A(t,t.$ti.k("ak.E"))
q=A.S(x.N,x.d)
t=r.length,p=0
case 11:if(!(p<r.length)){w=13
break}o=r[p].a
w=14
return A.b(C.LX(e,o),$async$WK)
case 14:n=i
if(J.cM(n))q.n(0,o,n)
case 12:r.length===t||(0,A.H)(r),++p
w=11
break
case 13:u=new C.arK(s,B.a.i(e.toLowerCase()),r,new A.Y(Date.now(),0,!1),q)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$WK,v)},
b21(d,e,f,g){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$b21=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WK(d,e,f,g),$async$b21)
case 3:q=i
if(q==null){u=null
w=1
break}t=g!=null&&q.c.length!==0?B.d.gH(q.c).b:"all-family-trees"
s=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
s=A.aF(t,s,"_")
r=q.a
u=A.LW(A.aeD(q.fz(),null,"  "),"ngmy-family-trees-"+s.toLowerCase()+"-"+r+".ngmy.json",!1)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$b21,v)},
b20(d,e,f,g){var w=0,v=A.j(x.eo),u,t,s,r
var $async$b20=A.e(function(h,i){if(h===1)return A.f(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.WK(d,e,f,g),$async$b20)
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
WL(d,e,f,a0){var w=0,v=A.j(x.gG),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$WL=A.e(function(a1,a2){if(a1===1)return A.f(a2,v)
for(;;)switch(w){case 0:w=3
return A.b(C.hb3(a0),$async$WL)
case 3:g=a2
if(g==null){u=null
w=1
break}t=B.a.Y(B.a.i(a0),"NGMYFTSYNC2|")
s=g.b
r=B.a.i(s.toLowerCase())!==B.a.i(e.toLowerCase())
w=!t?4:5
break
case 4:w=6
return A.b(C.arG(g.a,d,e,f,s,r),$async$WL)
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
return A.b(C.bED(e,j),$async$WL)
case 12:case 11:w=13
return A.b(C.aje(e,j,s),$async$WL)
case 13:h=n.h(0,i)
w=h!=null&&J.cM(h)?14:15
break
case 14:w=16
return A.b(C.BC(e,i,h),$async$WL)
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
return A.i($async$WL,v)},
arK:function arK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cg9:function cg9(){},
cga:function cga(){},
cg8:function cg8(){},
cg4:function cg4(){},
cg5:function cg5(){},
cg6:function cg6(){},
cg7:function cg7(){},
cge:function cge(){},
cgf:function cgf(){},
cgb:function cgb(d){this.a=d},
cgc:function cgc(d){this.a=d},
hkm(d,e,f,g,h,i,j){var w=j.a
if(w.length===0)return A.fy(null,x.H)
return A.iy(d,new C.arL(w,e,g,i,f,h,null),!0,null,x.H)},
diR(d,e,f,g,h,i,j,k){return new C.bhg(i,e,k,j,g,f,h,d,null)},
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
e28:function e28(d){this.a=d},
e29:function e29(d,e,f){this.a=d
this.b=e
this.c=f},
e2d:function e2d(d,e){this.a=d
this.b=e},
e2e:function e2e(d){this.a=d},
e25:function e25(d){this.a=d},
e26:function e26(d,e){this.a=d
this.b=e},
e27:function e27(d,e){this.a=d
this.b=e},
e2c:function e2c(d){this.a=d},
e2b:function e2b(d,e){this.a=d
this.b=e},
e2a:function e2a(){},
e2g:function e2g(d){this.a=d},
e2h:function e2h(d,e){this.a=d
this.b=e},
e2f:function e2f(d,e){this.a=d
this.b=e},
dji:function dji(d,e,f,g,h){var _=this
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
a13:function a13(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aFF:function aFF(){var _=this
_.d=!1
_.c=_.a=_.e=null},
e20:function e20(d,e){this.a=d
this.b=e},
e21:function e21(d){this.a=d},
e22:function e22(d){this.a=d},
e23:function e23(d){this.a=d},
e24:function e24(d){this.a=d},
a14:function a14(d){this.a=d},
bmx:function bmx(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
e2i:function e2i(d,e){this.a=d
this.b=e},
b0p(d,e){return new C.b0o(d,e,null)},
b0o:function b0o(d,e,f){this.c=d
this.d=e
this.a=f},
iog(d){if(!(d!=null&&B.a.Y(d,"ngmy:thumb:")))return null
return B.a.aZ(d,11)},
iwr(d){return A.bW(B.L,null,new C.h_G(new C.uk(A.Q(d).ax.a===B.H)),d,!0,!0,!0,null,!1,!1,x.N)},
huc(d,e){return new C.auC(e,d,null)},
aSS(d,e,f,g,h,i,j){var w=C.iog(i)
if(w!=null)return A.bB(e,new A.a6(j,f,new C.a7W(w,!0,null),null),B.ap)
return A.aSg(e,B.c0,f,g,h,i,j)},
mh:function mh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a7W:function a7W(d,e,f){this.c=d
this.d=e
this.a=f},
bmb:function bmb(d,e){var _=this
_.e=_.d=$
_.dG$=d
_.bh$=e
_.c=_.a=null},
dOu:function dOu(d){this.a=d},
dOv:function dOv(){},
dOw:function dOw(d,e){this.a=d
this.b=e},
bma:function bma(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
h_G:function h_G(d){this.a=d},
h_F:function h_F(d,e){this.a=d
this.b=e},
h_E:function h_E(d,e){this.a=d
this.b=e},
h_D:function h_D(d,e){this.a=d
this.b=e},
auC:function auC(d,e,f){this.c=d
this.d=e
this.a=f},
cpq:function cpq(d,e){this.a=d
this.b=e},
aNH:function aNH(){},
iwc(d){var w=null
return A.cp(w,w,!0,w,new C.h_3(),d,w,!0,!0,x.e2)},
ixs(d,e,f,g,h){var w=null
return A.cp(w,w,!0,w,new C.h6x(h,g,f,e),d,w,!0,!0,x.N)},
iwe(d,e){var w=null
return A.cp(w,w,!0,w,new C.h_7(e),d,w,!0,!0,x.dY)},
iwd(d){var w=null
return A.cp(w,w,!0,w,new C.h_6(),d,w,!0,!0,x.c5)},
aVP:function aVP(d,e){this.a=d
this.b=e},
aVO:function aVO(d){this.a=d},
aTS:function aTS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h_3:function h_3(){},
h6x:function h6x(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h_7:function h_7(d){this.a=d},
h_6:function h_6(){},
a_H:function a_H(d,e){this.c=d
this.a=e},
aAY:function aAY(){var _=this
_.d=$
_.c=_.a=_.e=null},
daq:function daq(d){this.a=d},
dar:function dar(d){this.a=d},
dap:function dap(d,e){this.a=d
this.b=e},
das:function das(d){this.a=d},
dat:function dat(d){this.a=d},
a_G:function a_G(d){this.a=d},
aAX:function aAX(){this.d=$
this.c=this.a=null},
dam:function dam(d){this.a=d},
dan:function dan(d){this.a=d},
dao:function dao(d){this.a=d},
a_6:function a_6(d){this.a=d},
azz:function azz(){var _=this
_.r=_.f=_.e=_.d=$
_.w="each"
_.c=_.a=null},
cHG:function cHG(){},
cHM:function cHM(d){this.a=d},
cHN:function cHN(d){this.a=d},
cHO:function cHO(d){this.a=d},
cHL:function cHL(){},
cHP:function cHP(d){this.a=d},
cHQ:function cHQ(d){this.a=d},
cHK:function cHK(){},
cHR:function cHR(d,e){this.a=d
this.b=e},
cHJ:function cHJ(d,e){this.a=d
this.b=e},
cHH:function cHH(d,e){this.a=d
this.b=e},
cHS:function cHS(d){this.a=d},
cHI:function cHI(){},
cHT:function cHT(d){this.a=d},
a2R:function a2R(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
byY:function byY(){this.d=$
this.c=this.a=null},
fmx:function fmx(d,e){this.a=d
this.b=e},
fmy:function fmy(d){this.a=d},
fmz:function fmz(d,e){this.a=d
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
fmv:function fmv(d,e){this.a=d
this.b=e},
azs:function azs(d,e){this.c=d
this.a=e},
byX:function byX(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
fmw:function fmw(d){this.a=d},
byV:function byV(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aPJ:function aPJ(){},
aPK:function aPK(){},
bGB(d,e,f,g){var w,v=null,u=Math.abs(d),t=B.h.bb(u),s=B.n.D(B.h.R((u-t)*100),0,99),r=d<0?"-":"",q=A.pp(B.n.v(t),A.ag("(\\d{1,3})(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new C.fYk(),v),p=f?34:16,o=f?18:12,n=A.a([],x.R)
if(r.length!==0)n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p*0.7,v,v,g,v,v,!0,v,v,v,v,v,v,v,v),r))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.82),v,v,v,v,v,v,v,v,o,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),"$"))
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e,v,v,v,v,v,v,v,v,p,v,v,g,v,1.05,!0,v,-0.6,v,v,v,v,v,v),q))
w=B.a.b3(B.n.v(s),2,"0")
n.push(A.cY(v,v,v,v,v,v,v,v,v,A.n(v,v,e.j(0.88),v,v,v,v,v,v,v,v,o,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),"."+w))
return A.KA(A.cY(n,v,v,v,v,v,v,v,v,v,v),v,v,v,v)},
aSz(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aSz=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(new A.iv().lA(85,1280,B.f4),$async$aSz)
case 3:m=e
if(m==null){u=null
w=1
break}t=5
w=8
return A.b(m.fO(),$async$aSz)
case 8:r=e
if(J.aa(r)===0){u=null
w=1
break}q=C.hub()
w=9
return A.b(C.cpp(q,r),$async$aSz)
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
break}i=B.a.Y(g,"ngmy:ws-thumb:")
if(i){u=C.cpm(g)
w=1
break}if(!B.a.Y(g,"data:image")){u=g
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
return A.b(A.Hq(p,!0,null,o).d4(0,B.fN),$async$aSQ)
case 9:n=a1
w=10
return A.b(n.lh(),$async$aSQ)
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
fYk:function fYk(){},
uk:function uk(d){this.a=d},
auB:function auB(d,e,f){this.c=d
this.d=e
this.a=f},
aH8:function aH8(){var _=this
_.d=$
_.e=!1
_.c=_.a=null},
eUQ:function eUQ(d,e){this.a=d
this.b=e},
eUH:function eUH(d){this.a=d},
eUI:function eUI(d){this.a=d},
eUO:function eUO(d,e){this.a=d
this.b=e},
eUN:function eUN(d,e){this.a=d
this.b=e},
eUK:function eUK(d,e){this.a=d
this.b=e},
eUJ:function eUJ(d,e){this.a=d
this.b=e},
eUL:function eUL(d){this.a=d},
eUM:function eUM(d,e){this.a=d
this.b=e},
eUP:function eUP(d,e){this.a=d
this.b=e},
eUC:function eUC(d,e){this.a=d
this.b=e},
eUG:function eUG(d){this.a=d},
eUF:function eUF(d,e){this.a=d
this.b=e},
eUE:function eUE(d){this.a=d},
eUR:function eUR(d,e){this.a=d
this.b=e},
eUS:function eUS(d,e){this.a=d
this.b=e},
eUD:function eUD(d,e){this.a=d
this.b=e},
hIl(d,e,f){var w="thumbnailPath",v=e.aj()
if(f!=null&&f.length!==0)v.n(0,w,f)
else v.U(0,w)
return A.J(["type","ngmy_worksheet_project_v1","ownerEmail",B.a.i(d),"exportedAt",new A.Y(Date.now(),0,!1).ac().al(),"project",v],x.N,x.z)},
fYl(d,e,f){var w=0,v=A.j(x.N),u
var $async$fYl=A.e(function(g,h){if(g===1)return A.f(h,v)
for(;;)switch(w){case 0:u=B.S.au(C.hIl(e,f,f.c),null)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fYl,v)},
bGD(d,e){var w=0,v=A.j(x.N),u,t,s,r
var $async$bGD=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=C
w=4
return A.b(C.fYl(!0,d,e),$async$bGD)
case 4:w=3
return A.b(r.auz(g,d,e.a),$async$bGD)
case 3:s=g
if(s!=null){u=s.a
w=1
break}t=B.dX.aM(B.S.au(C.hIl(d,e,null),null))
u="NGMY_WS:"+B.kF.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGD,v)},
hyP(d){var w,v=d.z,u=v==null?null:B.a.i(v)
if(u!=null&&u.length!==0)return u
v=d.d
w=v==null?null:B.a.i(v)
if(w!=null&&w.length!==0)return w
return null},
hk_(d){var w,v,u,t="ngmy_worksheet_project_v1",s=B.a.i(d)
if(J.aa(s)===0)return!1
if(J.dw(s,"NGMYWSSYNC2|"))return!0
if(J.dw(s,"NGMY_WS:"))return!0
if(J.er(s,t))return!0
if(J.dw(s,"{"))try{w=B.S.aN(0,s,null)
if(x.f.b(w)){v=J.t(w,"type")
v=J.l(v==null?"":v)===t}else v=!1
if(v)return!0}catch(u){}return!1},
itY(d){var w,v,u,t=C.hyP(d)
if(t==null)return null
if(C.hk_(t))return t
w=B.a.cd(t,"NGMYWSSYNC2|")
if(w>=0){v=B.a.i(B.a.aZ(t,w))
if(C.hk_(v))return v}u=B.a.cd(t,"NGMY_WS:")
if(u>=0){v=B.a.i(B.a.aZ(t,u))
if(C.hk_(v))return v}return null},
hjZ(d){var w,v,u,t,s,r=null,q=B.a.i(d)
if(J.aa(q)===0)return r
if(J.dw(q,"NGMYWSSYNC2|"))return r
try{w=null
t=x.a
if(J.dw(q,"NGMY_WS:")){v=B.ce.cF(0,B.cN.aM(J.oa(q,8)))
w=t.a(B.S.aN(0,v,r))}else w=t.a(B.S.aN(0,q,r))
t=J.t(w,"type")
if(J.l(t==null?"":t)!=="ngmy_worksheet_project_v1")return r
u=J.t(w,"project")
if(!x.f.b(u))return r
t=C.hdE(A.a4(u,x.N,x.z))
return t}catch(s){return r}},
bGC(d){var w=0,v=A.j(x.o),u,t,s,r
var $async$bGC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.a.i(d)
w=B.a.Y(r,"NGMYWSSYNC2|")?3:4
break
case 3:t=r.split("|")
w=t.length>=2?5:6
break
case 5:w=7
return A.b(C.auy(t[1]),$async$bGC)
case 7:s=f
if(s!=null&&B.a.i(s).length!==0){u=C.hjZ(s)
w=1
break}case 6:u=null
w=1
break
case 4:u=C.hjZ(r)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bGC,v)},
hjY(d){var w=B.n.v(1000*Date.now()),v=d.b
if(B.a.i(v).length===0)v="Shared project"
return new C.lW(w,v,d.c,d.d,new A.Y(Date.now(),0,!1))},
bG7(){var w=0,v=A.j(x.o),u,t
var $async$bG7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.Md(),$async$bG7)
case 3:t=e
if(t==null||B.a.i(t).length===0){u=null
w=1
break}u=C.hjZ(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bG7,v)},
hJm(d,e,f,g){return A.bW(B.L,null,new C.h6k(f,g,e),d,!0,!0,!0,null,!1,!1,x.H)},
h6k:function h6k(d,e,f){this.a=d
this.b=e
this.c=f},
afa:function afa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eUU:function eUU(d,e){this.a=d
this.b=e},
eUV:function eUV(d,e){this.a=d
this.b=e},
eUW:function eUW(d,e){this.a=d
this.b=e},
eUX:function eUX(d,e){this.a=d
this.b=e},
eUT:function eUT(d){this.a=d},
auv:function auv(d,e,f){this.c=d
this.d=e
this.a=f},
bnS:function bnS(){var _=this
_.c=_.a=_.e=_.d=null},
eUx:function eUx(d,e){this.a=d
this.b=e},
eUy:function eUy(d){this.a=d},
eUz:function eUz(d){this.a=d},
auA:function auA(d){this.a=d},
aH7:function aH7(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
eUB:function eUB(d){this.a=d},
eUA:function eUA(d){this.a=d},
i17(d,e,f,g,h){return new C.Pi(h,g,d,e,f,null)},
aM7:function aM7(d,e){this.a=d
this.b=e},
Pi:function Pi(d,e,f,g,h,i){var _=this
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
eVj:function eVj(){},
eVf:function eVf(d,e){this.a=d
this.b=e},
eVg:function eVg(d){this.a=d},
eV0:function eV0(d){this.a=d},
eUZ:function eUZ(d){this.a=d},
eV_:function eV_(d){this.a=d},
eV9:function eV9(d,e){this.a=d
this.b=e},
eV6:function eV6(d,e){this.a=d
this.b=e},
eV7:function eV7(d,e){this.a=d
this.b=e},
eV8:function eV8(d,e,f){this.a=d
this.b=e
this.c=f},
eV4:function eV4(d,e,f){this.a=d
this.b=e
this.c=f},
eV2:function eV2(d){this.a=d},
eV3:function eV3(d){this.a=d},
eV5:function eV5(d){this.a=d},
eVm:function eVm(d){this.a=d},
eVl:function eVl(d){this.a=d},
eVn:function eVn(d){this.a=d},
eVk:function eVk(d){this.a=d},
eUY:function eUY(d){this.a=d},
eV1:function eV1(d,e){this.a=d
this.b=e},
eVi:function eVi(d,e){this.a=d
this.b=e},
eVh:function eVh(d,e){this.a=d
this.b=e},
eVc:function eVc(d){this.a=d},
eVd:function eVd(d){this.a=d},
eVe:function eVe(d,e){this.a=d
this.b=e},
eVb:function eVb(d,e){this.a=d
this.b=e},
eVa:function eVa(d,e,f){this.a=d
this.b=e
this.c=f},
bAI:function bAI(){},
Bg(d){var w,v=B.a.i(d.toLowerCase())
if(v.length===0)return""
w=A.ag("[^a-z0-9@._+-]",!0,!1,!1,!1)
return A.aF(v,w,"_")},
ahK(d,e,f){return C.ihE(d,e,f)},
ihE(d,e,f){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o
var $async$ahK=A.e(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(d.aC("String",e,f),$async$ahK)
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
ahJ(d,e){return C.ihD(d,e)},
ihD(d,e){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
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
igr(d,e){var w,v,u=e==null?null:B.a.i(e)
if(u!=null&&u.length!==0)return d.U8(u)
w=d.c
v=w==null?null:B.a.i(w)
if(v!=null&&v.length!==0)return d
return d},
bDv(d){var w=0,v=A.j(x.T),u,t,s,r,q
var $async$bDv=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:q=B.a.i(d)
if(q.length===0){u=null
w=1
break}t=B.a.Y(q,"ngmy:thumb:")
if(!t)t=B.a.Y(q,"ngmy:ws-thumb:")
else t=!0
if(t){u=q
w=1
break}w=B.a.Y(q,"data:image")?3:4
break
case 3:w=5
return A.b(C.b4Y(q),$async$bDv)
case 5:s=f
if(s!=null){u=s
w=1
break}w=6
return A.b(C.aSQ(q,!1),$async$bDv)
case 6:r=f
if(r!=null&&B.a.Y(r,"data:image")&&r.length<=12e4){u=r
w=1
break}u=null
w=1
break
case 4:u=q
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$bDv,v)},
hPI(d){var w,v,u,t,s,r="unitLabel",q="each",p=A.aT(d.h(0,"price")),o=p==null?null:p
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
hdE(d){var w,v,u,t,s=d.h(0,"items"),r=A.a([],x.C)
if(x.j.b(s)){w=J.cJ(s,x.f)
w=A.ct(w,new C.cGZ(),w.$ti.k("K.E"),x.Q)
v=A.a0(w).k("X<K.E>")
r=A.A(new A.X(w,new C.cH_(),v),v.k("K.E"))}w=d.h(0,"id")
w=J.l(w==null?"":w)
v=d.h(0,"name")
v=J.l(v==null?"":v)
u=d.h(0,"thumbnailPath")
u=u==null?null:J.l(u)
t=d.h(0,"createdAt")
t=A.bm(J.l(t==null?"":t))
return new C.lW(w,v,u,r,t==null?new A.Y(Date.now(),0,!1):t)},
ilJ(d){var w=d==null?"":d
switch(w.toLowerCase()){case"male":case"m":return D.wR
case"female":case"f":return D.oB
default:return D.ze}},
hEK(d){switch(d.a){case 0:return"male"
case 1:return"female"
case 2:return"unknown"}},
hoc(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"id")
i=J.l(i==null?"":i)
w=d.h(0,"name")
w=J.l(w==null?"":w)
v=d.h(0,"gender")
v=C.ilJ(v==null?j:J.l(v))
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
ilL(d){var w=d==null?"":d
switch(w.toLowerCase()){case"editor":return D.Pu
case"viewer":return D.kT
default:return D.uS}},
ilM(d){switch(d.a){case 1:return"editor"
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
return new A.O(v,A.hk3(),A.U(v).k("O<1,m>")).q(0,w)},
il5(d){return J.dM(d,new C.fH8()).gI(0)},
h75(d){var w=0,v=A.j(x.y),u,t
var $async$h75=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=J
w=3
return A.b(C.Bt(d),$async$h75)
case 3:u=t.uN(f,new C.h76(d))
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$h75,v)},
bED(d,e){var w=0,v=A.j(x.H),u,t
var $async$bED=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.Bt(d),$async$bED)
case 3:t=g
if(J.uN(t,new C.fEy(e))){w=1
break}if(C.il5(t)>=2)throw A.V(A.bd("You can only keep 2 shared family trees. Remove one before importing another."))
case 1:return A.h(u,v)}})
return A.i($async$bED,v)},
amQ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=d.h(0,"members"),g=A.a([],x.u),f=x.j
if(f.b(h)){w=J.cJ(h,x.f)
w=A.ct(w,new C.bTw(),w.$ti.k("K.E"),x.P)
v=A.a0(w).k("X<K.E>")
g=A.A(new A.X(w,new C.bTx(),v),v.k("K.E"))}u=d.h(0,"collaboratorEmails")
if(f.b(u)){w=J.b8(u,new C.bTy(),x.N)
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
n=C.ilL(n==null?null:J.l(n))
m=A.a([],x.Y)
f=J.aJ(f.b(d.h(0,"games"))?f.a(d.h(0,"games")):B.bK)
l=x.f
k=x.N
j=x.z
while(f.A()){i=f.gN(f)
if(l.b(i))m.push(A.a4(i,k,j))}return new C.lc(w,v,s,!r,t,g,q,p,o,n,m)},
hEZ(d){var w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aF(d.toUpperCase(),w,"")
w=v.length
if(w===0)return"TREE"
return w<=8?v:B.a.av(v,0,8)},
DV(d){var w=0,v=A.j(x.gk),u,t,s,r,q,p,o,n,m,l
var $async$DV=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.SW(d),$async$DV)
case 3:l=f
if(l.length===0){u=A.a([],x.D)
w=1
break}w=4
return A.b(A.aB(),$async$DV)
case 4:t=f
w=5
return A.b(t.a7V(0),$async$DV)
case 5:w=6
return A.b(C.fuD(t,l),$async$DV)
case 6:s=f
if(J.cM(s)){u=s
w=1
break}r=B.a.gX(B.a.i(l.toLowerCase()))
q=t.a
p=J.a2(q)
o=A.aZ(p.h(q,"ngmy_worksheets_projects_v2_"+Math.abs(r)))
w=o!=null&&o.length!==0?7:8
break
case 7:n=C.hzw(o)
w=n.length!==0?9:10
break
case 9:w=11
return A.b(C.po(l,n),$async$DV)
case 11:u=n
w=1
break
case 10:case 8:m=A.aZ(p.h(q,"ngmy_worksheets_projects_v1_"+Math.abs(B.a.gX(l))))
w=m!=null&&m.length!==0?12:13
break
case 12:n=C.hzw(m)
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
fuD(d,e){return C.idM(d,e)},
idM(a8,a9){var w=0,v=A.j(x.gk),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$fuD=A.e(function(b0,b1){if(b0===1){s.push(b1)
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
break}k=C.hdE(A.a4(l,e,d))
w=k.a.length!==0&&k.b.length!==0?13:14
break
case 13:j=A.aZ(a4.h(a3,"ngmy_worksheet_thumb_v3_"+C.Bg(a9)+"_"+n))
i=C.igr(k,j)
a1=i.c
h=a1==null?null:B.a.i(a1)
w=h!=null&&B.a.Y(h,"data:image")?15:16
break
case 15:w=17
return A.b(C.b4Y(h),$async$fuD)
case 17:g=b1
if(g!=null){i=i.U8(g)
p=!0}case 16:J.bT(q,i)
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
case 8:J.T5(q,new C.fuE())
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
return A.i($async$fuD,v)},
bF5(d,e){var w=0,v=A.j(x.o),u,t,s,r,q,p
var $async$bF5=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(A.SW(d),$async$bF5)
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
hzw(d){var w,v,u,t
try{w=B.S.aN(0,d,null)
if(!x.j.b(w)){v=A.a([],x.D)
return v}v=J.cJ(w,x.f)
v=A.ct(v,new C.fpZ(),v.$ti.k("K.E"),x.fA)
u=A.a0(v).k("X<K.E>")
v=A.A(new A.X(v,new C.fq_(),u),u.k("K.E"))
B.d.b_(v,new C.fq0())
return v}catch(t){v=A.a([],x.D)
return v}},
po(d,e){return C.iw2(d,e)},
iw2(b2,b3){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$po=A.e(function(b4,b5){if(b4===1){s.push(b5)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.SW(b2),$async$po)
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
o=J.b8(x.j.a(B.S.aN(0,p,null)),new C.fZS(),a2).fI(0)
a2=J.b8(b3,new C.fZT(),a2).c_(0,new C.fZU())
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
return A.b(C.bDv(h),$async$po)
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
break}J.bT(q,i.a)
w=31
break
case 32:w=44
return A.b(C.ahK(r,"ngmy_worksheets_index_v3_"+C.Bg(a8),B.S.au(q,null)),$async$po)
case 44:d=b5
if(!d){$.am.$1("[worksheets] failed to save project index for "+A.v(a8))
u=!1
w=1
break}a3=a2.f5(b3,new C.fZV(q))
a4=a3.$ti.k("cR<1,a7<m,@>>")
a7=A.A(new A.cR(a3,new C.fZW(),a4),a4.k("K.E"))
a0=a7
w=45
return A.b(C.ahK(r,"ngmy_worksheets_projects_v2_"+Math.abs(B.a.gX(B.a.i(a8.toLowerCase()))),B.S.au(a0,null)),$async$po)
case 45:w=46
return A.b(J.hON(r),$async$po)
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
Mn(d,e){var w=0,v=A.j(x.y),u,t,s,r
var $async$Mn=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.DV(d),$async$Mn)
case 3:t=g
s=J.cL(t)
r=s.bp(t,new C.h74(e))
if(r===-1)s.ci(t,0,e)
else s.n(t,r,e)
u=C.po(d,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Mn,v)},
bES(d,e){var w=0,v=A.j(x.H),u
var $async$bES=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.DV(d),$async$bES)
case 2:u=g
J.mS(u,new C.fHC(e))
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
j=B.a.gX(B.a.i(d.toLowerCase()))
i=A.aZ(J.t(l.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(j)))
if(i!=null&&i.length!==0)try{t=B.S.aN(0,i,null)
if(x.j.b(t)){j=J.cJ(t,x.f)
j=A.ct(j,new C.fLc(),j.$ti.k("K.E"),x.k)
s=A.a0(j).k("X<K.E>")
r=A.A(new A.X(j,new C.fLd(),s),s.k("K.E"))
B.d.b_(r,new C.fLe())
k=r}}catch(h){}w=4
return A.b(C.fqU(d),$async$Ht)
case 4:p=f
if(p==null){u=k
w=1
break}o=C.ieb(k,p,d)
j=A.U(o)
s=j.k("O<1,a7<m,@>>")
s=A.A(new A.O(o,new C.fLf(),s),s.k("ak.E"))
n=B.S.au(s,null)
s=i
w=n!==(s==null?"":s)?5:6
break
case 5:w=7
return A.b(C.S3(d,o),$async$Ht)
case 7:case 6:j=j.k("X<1>")
m=A.A(new A.X(o,new C.fLg(d),j),j.k("K.E"))
if(m.length!==0)C.aRj(d,m)
u=o
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Ht,v)},
fZD(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$fZD=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=3
return A.b(C.S3(d,e),$async$fZD)
case 3:t=J.dM(e,new C.fZE(d))
s=A.A(t,t.$ti.k("K.E"))
if(s.length===0){u=!0
w=1
break}u=C.aRj(d,s)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$fZD,v)},
a4B(d,e){var w=0,v=A.j(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a4B=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=A.a([],x._)
w=2
return A.b(A.aB(),$async$a4B)
case 2:n=g
m=B.a.gX(B.a.i(d.toLowerCase()))
l=A.aZ(J.t(n.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(m)))
if(l!=null&&l.length!==0)try{u=B.S.aN(0,l,null)
if(x.j.b(u)){m=J.cJ(u,x.f)
m=A.ct(m,new C.h7_(),m.$ti.k("K.E"),x.k)
t=A.a0(m).k("X<K.E>")
s=A.A(new A.X(m,new C.h70(),t),t.k("K.E"))
o=s}}catch(k){}q=J.nF(o,new C.h71(e))
if(B.a.i(e.x).length===0&&C.uy(e,d)){m=B.a.i(d.toLowerCase())
p=e.aGJ(e.y===D.kT?D.kT:D.uS,m)}else p=e
if(q===-1)J.lF(o,0,p)
else J.aN(o,q,p)
w=3
return A.b(C.S3(d,o),$async$a4B)
case 3:w=C.uy(p,d)?4:5
break
case 4:w=6
return A.b(C.aRi(C.Hr(p,d),p),$async$a4B)
case 6:if(!g)$.am.$1("[family_trees] cloud save failed for "+p.a+" \u2014 run supabase/family_trees_table.sql if table is missing")
case 5:return A.h(null,v)}})
return A.i($async$a4B,v)},
aRw(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$aRw=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Ht(d),$async$aRw)
case 2:u=g
t=J.cL(u)
s=A.nM(t.f5(u,new C.fHj(e)))
t.bq(u,new C.fHk(e))
w=3
return A.b(C.S3(d,u),$async$aRw)
case 3:w=s!=null&&C.aRy(s,d)?4:5
break
case 4:w=6
return A.b(C.fq2(e),$async$aRw)
case 6:case 5:return A.h(null,v)}})
return A.i($async$aRw,v)},
ajw(d){var w=d.f,v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.h7a(),v),v.k("K.E"))
return w},
hhn(d,e){var w,v=d.f,u=A.nM(new A.X(v,new C.fGO(e),A.U(v).k("X<1>")))
v=C.ajw(d)
w=A.U(v).k("X<1>")
v=A.A(new A.X(v,new C.fGP(e,u),w),w.k("K.E"))
B.d.b_(v,new C.fGQ())
return v},
ilP(d,e){var w=e.at
if(w>0)return w
w=d.w
if(w>0)return w
return 0},
hJq(d,e){var w,v,u=e.d
if(u==null||u.length===0)return 0
w=B.d.bp(C.hhn(d,u),new C.h6y(e))
if(w>=0)return w+1
v=e.Q
return v>0?v:0},
ink(d,e){var w
if(e==null||e.length===0)return 1
w=C.hhn(d,e)
if(w.length===0)return 1
return new A.O(w,new C.fM3(),A.U(w).k("O<1,G>")).eJ(0,B.wg)+1},
ivW(d){var w,v=C.ajw(d)
if(v.length===0)return null
w=new A.X(v,new C.fZx(),A.U(v).k("X<1>"))
if(!w.gar(0))return w.gH(0)
return B.d.gH(v)},
ilK(d){return A.J(["id",d.a,"name",d.b,"gender",C.hEK(d.c),"birthDate",d.w,"birthPlace",d.x,"deathDate",d.y,"occupation",d.z,"notes",d.r,"parentId",d.d,"spouseId",d.e,"birthOrder",d.Q,"hidden",d.as,"visibleChildrenCap",d.at],x.N,x.z)},
inf(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=x.N,a1=A.S(a0,x.P)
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
n=n!==D.ze?n:q.c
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
d=q.aGE(m,f,l,k,n,e,p,i,j,h,q.f,g,d)
p=d}s.push(p)}for(a0=w.length,u=0;u<w.length;w.length===a0||(0,A.H)(w),++u){o=w[u]
if(!r.q(0,o.a))s.push(o)}a0=a3.b
a0=a0.length!==0?a0:a2.b
a1=a3.c
a1=a1.length!==0?a1:a2.c
w=a3.e
w=w.length!==0?w:a2.e
v=a2.x
v=v.length!==0?v:a3.x
return a2.cQ6(a1,w,a3.d,a2.y,s,a0,v)},
Bt(d){var w=0,v=A.j(x.ax),u,t,s,r,q,p,o
var $async$Bt=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.aB(),$async$Bt)
case 3:q=f
p=B.a.gX(B.a.i(d.toLowerCase()))
o=A.aZ(J.t(q.a,"ngmy_worksheets_family_trees_v1_"+Math.abs(p)))
if(o==null||o.length===0){u=A.a([],x._)
w=1
break}try{t=B.S.aN(0,o,null)
if(!x.j.b(t)){p=A.a([],x._)
u=p
w=1
break}p=J.cJ(t,x.f)
p=A.ct(p,new C.fL9(),p.$ti.k("K.E"),x.k)
s=A.a0(p).k("X<K.E>")
p=A.A(new A.X(p,new C.fLa(),s),s.k("K.E"))
B.d.b_(p,new C.fLb())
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
a6=a5?D.uS:D.kT
a7=C.Hr(b2,b3)
w=2
return A.b(C.Bt(b1),$async$aje)
case 2:a8=b5
a9=J.cL(a8)
b0=a9.bp(a8,new C.fZs(b2))
w=!a5&&b0===-1?3:4
break
case 3:w=5
return A.b(C.bED(b1,b2),$async$aje)
case 5:case 4:if(b0===-1){u=b2.aGJ(a6,a7)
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
i=i!==D.ze?i:l.c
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
s.n(0,m,l.aGE(d,a3,a0,a1,i,n.as,k,e,a2,h,f,g,a4))}}r=b2.b
r=r.length!==0?r:t.b
q=b2.c
q=q.length!==0?q:t.c
m=b2.e
m=m.length!==0?m:t.e
k=s.$ti.k("ba<2>")
s=A.A(new A.ba(s,k),k.k("K.E"))
k=a5?D.uS:D.kT
u=t.cQ8(q,m,b2.d,k,s,r,a7,b2.w)
a9.n(a8,b0,u)}w=6
return A.b(C.S3(b1,a8),$async$aje)
case 6:w=a5?7:8
break
case 7:w=9
return A.b(C.aRi(B.a.i(b3.toLowerCase()),u),$async$aje)
case 9:case 8:return A.h(null,v)}})
return A.i($async$aje,v)},
hA0(d,e){var w,v,u,t,s,r,q="collaboratorEmails",p="visibleChildrenPerParent",o=new A.Y(Date.now(),0,!1).ac().al(),n=B.a.i(e.toLowerCase()),m=d.f,l=A.U(m).k("O<1,a7<m,@>>"),k=A.A(new A.O(m,C.hIv(),l),l.k("ak.E"))
m=d.a
l=d.b
w=d.c
v=d.d
u=d.e
t=d.w
s=d.r
r=x.N
return A.J(["id",m,"userEmail",n,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"payload",A.J(["id",m,"name",l,"code",w,"isPrivate",v,q,u,"members",k,p,t,"ownerEmail",n,"createdAt",s.ac().al(),"updatedAt",o],r,x.K),"createdAt",s.ac().al(),"updatedAt",o],r,x.z)},
hA1(d,e){var w=new A.Y(Date.now(),0,!1).ac().al(),v=B.a.i(e.toLowerCase()),u=d.f,t=A.U(u).k("O<1,a7<m,@>>")
u=A.A(new A.O(u,C.hIv(),t),t.k("ak.E"))
return A.J(["id",d.a,"userEmail",v,"name",d.b,"code",d.c,"isPrivate",d.d,"collaboratorEmails",d.e,"members",u,"createdAt",d.r.ac().al(),"updatedAt",w],x.N,x.z)},
ibu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="userEmail",j=J.a2(d),i=j.h(d,"payload"),h=x.f
if(h.b(i)){w=C.amQ(A.a4(i,x.N,x.z))
if(w.a.length!==0&&w.f.length!==0){j=j.h(d,k)
v=B.a.i(J.l(j==null?w.x:j).toLowerCase())
u=B.a.i(e.toLowerCase())
j=w.e
j=new A.O(j,A.hk3(),A.U(j).k("O<1,m>")).c_(0,new C.fqG())
t=A.A(j,j.$ti.k("K.E"))
if(u===v)s=D.uS
else s=B.d.q(t,u)?D.Pu:D.kT
return w.aGJ(s,v)}}r=x.j
if(!r.b(j.h(d,"members"))&&h.b(j.h(d,"data")))return C.amQ(A.a4(h.a(j.h(d,"data")),x.N,x.z))
q=j.h(d,"members")
if(r.b(q)){h=J.cJ(q,h)
h=A.ct(h,new C.fqH(),h.$ti.k("K.E"),x.P)
p=A.a0(h).k("X<K.E>")
o=A.A(new A.X(h,new C.fqI(),p),p.k("K.E"))}else o=A.a([],x.u)
n=j.h(d,"collaboratorEmails")
if(r.b(n)){h=J.b8(n,new C.fqJ(),x.N).c_(0,new C.fqK())
t=A.A(h,h.$ti.k("K.E"))}else t=A.a([],x.s)
h=j.h(d,k)
v=B.a.i(J.l(h==null?"":h).toLowerCase())
u=B.a.i(e.toLowerCase())
if(u===v)s=D.uS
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
return new C.lc(h,r,p,!m,t,o,l,j,v,s,B.cb)},
fqU(a2){var w=0,v=A.j(x.eK),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$fqU=A.e(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:a0=B.a.i(a2.toLowerCase())
if(J.aa(a0)===0){u=null
w=1
break}t=4
r=new C.fqY()
h=x.N
g=x.z
w=7
return A.b(A.ha(A.a([A.mv("family_trees","*",null,A.J(["userEmail",a0],h,g),null,null,!0,null,null,!1,B.bP),r.$2(A.mv("family_trees","*",A.J(["collaboratorEmails",A.a([a0],x.s)],h,g),null,null,null,!0,null,null,!1,B.bP),"collaborator"),r.$2(A.mv("family_trees","*",null,A.J(["isPrivate",!1],h,g),null,null,!0,null,null,!1,B.bP),"public")],x.cl),x.fO),$async$fqU)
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
h=A.ct(new A.ba(l,h),new C.fqV(a0),h.k("K.E"),x.k)
l=A.a0(h).k("X<K.E>")
l=A.A(new A.X(h,new C.fqW(),l),l.k("K.E"))
B.d.b_(l,new C.fqX())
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
return A.i($async$fqU,v)},
ieb(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.a2(e)
if(j.gar(e))return d
w=B.a.i(f.toLowerCase())
v=x.N
u=j.dV(e,new C.fvp(),v).c_(0,new C.fvq())
t=A.d8(u,u.$ti.k("K.E"))
s=A.S(v,x.k)
for(v=d.length,u=w.length!==0,r=0;r<d.length;d.length===v||(0,A.H)(d),++r){q=d[r]
p=q.a
if(p.length===0)continue
o=C.Hr(q,w)
n=!1
if(u)if(o!==w){if(q.y===D.kT){m=q.e
m=!new A.O(m,A.hk3(),A.U(m).k("O<1,m>")).q(0,w)}else m=n
n=m}if(n&&!t.q(0,p))continue
s.n(0,p,q)}for(j=j.gad(e);j.A();){v=j.gN(j)
u=v.a
if(u.length===0)continue
l=s.h(0,u)
if(l==null){s.n(0,u,v)
continue}k=C.inf(l,v)
o=C.Hr(k,w)
p=v.d
s.n(0,u,o===w?k.bfG(p,D.uS):k.bfG(p,v.y))}j=s.$ti.k("ba<2>")
j=A.A(new A.ba(s,j),j.k("K.E"))
B.d.b_(j,new C.fvr())
return j},
S3(d,e){var w=0,v=A.j(x.H),u,t,s
var $async$S3=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.aB(),$async$S3)
case 2:u=g
t=B.a.gX(B.a.i(d.toLowerCase()))
s=J.b8(e,new C.fyo(),x.a)
s=A.A(s,s.$ti.k("ak.E"))
w=3
return A.b(u.aC("String","ngmy_worksheets_family_trees_v1_"+Math.abs(t),B.S.au(s,null)),$async$S3)
case 3:return A.h(null,v)}})
return A.i($async$S3,v)},
aRi(d,e){return C.iju(d,e)},
iju(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n
var $async$aRi=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=x.Y
w=7
return A.b(A.mw("family_trees",A.a([C.hA0(e,d)],p),null,B.d3),$async$aRi)
case 7:r=g
if(r){u=!0
w=1
break}w=8
return A.b(A.mw("family_trees",A.a([C.hA1(e,d)],p),null,B.d3),$async$aRi)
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
aRj(d,e){return C.ijv(d,e)},
ijv(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aRj=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(e.length===0){u=!1
w=1
break}t=4
n=A.U(e).k("O<1,a7<m,@>>")
m=n.k("ak.E")
l=A.A(new A.O(e,new C.fDL(d),n),m)
r=l
w=7
return A.b(A.mw("family_trees",r,null,B.d3),$async$aRj)
case 7:q=g
if(q){u=!0
w=1
break}k=A.A(new A.O(e,new C.fDM(d),n),m)
p=k
w=8
return A.b(A.mw("family_trees",p,null,B.d3),$async$aRj)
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
fq2(d){return C.iaC(d)},
iaC(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
var $async$fq2=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){w=1
break}t=4
w=7
return A.b(A.Ss("family_trees",A.J(["id",d],x.N,x.z),null,B.d3),$async$fq2)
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
return A.i($async$fq2,v)},
rG:function rG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
lW:function lW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cH1:function cH1(){},
cH0:function cH0(){},
cGZ:function cGZ(){},
cH_:function cH_(){},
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
fH8:function fH8(){},
h76:function h76(d){this.a=d},
fEy:function fEy(d){this.a=d},
lc:function lc(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
fuE:function fuE(){},
fpZ:function fpZ(){},
fq_:function fq_(){},
fq0:function fq0(){},
fZS:function fZS(){},
fZT:function fZT(){},
fZU:function fZU(){},
fZV:function fZV(d){this.a=d},
fZW:function fZW(){},
h74:function h74(d){this.a=d},
fHC:function fHC(d){this.a=d},
fLc:function fLc(){},
fLd:function fLd(){},
fLe:function fLe(){},
fLf:function fLf(){},
fLg:function fLg(d){this.a=d},
fZE:function fZE(d){this.a=d},
h7_:function h7_(){},
h70:function h70(){},
h71:function h71(d){this.a=d},
fHj:function fHj(d){this.a=d},
fHk:function fHk(d){this.a=d},
h7a:function h7a(){},
fGO:function fGO(d){this.a=d},
fGP:function fGP(d,e){this.a=d
this.b=e},
fGQ:function fGQ(){},
h6y:function h6y(d){this.a=d},
fM3:function fM3(){},
fZx:function fZx(){},
fL9:function fL9(){},
fLa:function fLa(){},
fLb:function fLb(){},
fZs:function fZs(d){this.a=d},
fqG:function fqG(){},
fqH:function fqH(){},
fqI:function fqI(){},
fqJ:function fqJ(){},
fqK:function fqK(){},
fqY:function fqY(){},
fqZ:function fqZ(d){this.a=d},
fqV:function fqV(d){this.a=d},
fqW:function fqW(){},
fqX:function fqX(){},
fvp:function fvp(){},
fvq:function fvq(){},
fvr:function fvr(){},
fyo:function fyo(){},
fDL:function fDL(d){this.a=d},
fDM:function fDM(d){this.a=d},
cH2:function cH2(d,e){this.a=d
this.b=e},
cH3:function cH3(d,e){this.a=d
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
return v+" "+B.a.b3(B.n.v(w.gnH()),2,"0")+":"+B.a.b3(B.n.v(w.gHq()),2,"0")},
ikC(a5,a6,a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a5.c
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
i.r=B.di.gp(0)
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
a5.ag(g,g.Z(0,new A.k(s,a7*0.17)),P.ahI(F.t0,t))
s=g.Z(0,new A.k(s,a7*0.18))
q=A.L()
q.r=F.t0.gp(0)
a5.O(s,r,q)
e=-2.5+b3*0.5
d=f.Z(0,new A.k(Math.sin(e)*a7*0.2,Math.cos(e)*a7*0.2))
a5.ag(f,d,P.ahI(F.t0,t))
w=A.L()
w.r=F.t0.gp(0)
a5.O(d,r,w)
v*=0.7
a0=new A.k(0,v)
a1=a7*0.22
if(b1===1){w=a0.Z(0,new A.k(0,-a1*0.12))
u=A.L()
u.r=F.m0.gp(0)
a5.O(w,a1*1.18,u)}w=A.L()
w.r=F.t0.gp(0)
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
a5.O(new A.k(0+n*0.62,w),u,m)}a5.cT(A.bX(a0.Z(0,new A.k(0,a1*0.5)).aG(0,new A.k(0,a1*0.1)),a1*0.4,a1*0.65),0.2,2.741592653589793,!1,P.ahI(B.bq,1.8))
a4.restore()},
i14(){var w,v=$.o8(),u=J.eI(10,x.N)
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
aux(d){return C.i15(d)},
i15(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p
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
break}s=C.i14()
w=4
return A.b(C.auw(),$async$auz)
case 4:r=h
q=B.a.i(e)
p=B.dX.aM(t)
J.aN(r,s,A.J(["ownerEmail",q,"projectId",f,"payload",B.cO.gcl().aM(p),"usesRemaining",25,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],x.N,x.K))
w=5
return A.b(C.aux(r),$async$auz)
case 5:u=new A.a1T("NGMYWSSYNC2|"+s,s,25)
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
try{s=B.ce.cF(0,B.cN.aM(t))}catch(h){r=A.ac(h)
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
hub(){var w=new A.Y(Date.now(),0,!1).ac()
return"wst_"+(1000*w.a+w.b)+"_"+B.d6.aL(999999)},
i16(d){var w,v,u,t,s,r,q
try{w=A.ze(d)
if(w==null)return d
v=w
if(J.Mu(v)>960||J.Mt(v)>960){s=v
r=J.Mu(v)>=J.Mt(v)?960:null
v=A.LS(s,J.Mt(v)>J.Mu(v)?960:null,B.Is,r)}s=v
u=A.IW(82).A2(s,B.rb)
if(J.aa(u)===0)return d
s=new Uint8Array(A.c8(u))
return s}catch(q){t=A.ac(q)
$.am.$1("[worksheet-thumb] compress failed: "+A.v(t))
return d}},
cpp(d,e){var w=0,v=A.j(x.y),u,t,s
var $async$cpp=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0||e.length===0){u=!1
w=1
break}t=C.i16(e)
$.cpl.n(0,s,t)
u=C.bGF(s,t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cpp,v)},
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
break}p=C.hub()
w=7
return A.b(C.cpp(p,q),$async$b4Y)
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
cpm(d){var w=0,v=A.j(x.T),u,t,s
var $async$cpm=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=B.a.i(d)
if(s.length===0){u=null
w=1
break}if(B.a.Y(s,"data:image")){u=s
w=1
break}w=3
return A.b(A.cpo(s),$async$cpm)
case 3:t=f
if(t==null||t.length===0){u=null
w=1
break}u="data:image/jpeg;base64,"+B.cO.gcl().aM(t)
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$cpm,v)},
aa4(d){var w=0,v=A.j(x.H),u,t
var $async$aa4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=A.hIm(d)
if(t==null){w=1
break}$.cpl.U(0,t)
w=3
return A.b(C.bGE(t),$async$aa4)
case 3:case 1:return A.h(u,v)}})
return A.i($async$aa4,v)},
bGF(d,e){return C.iu0(d,e)},
iu0(d,e){var w=0,v=A.j(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$bGF=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=B.a.i(d)
if(l.length===0||e.length===0){u=!1
w=1
break}t=4
n=$.aQ1
w=7
return A.b(n==null?$.aQ1=A.hg9():n,$async$bGF)
case 7:r=g
q=new Uint8Array(A.c8(e))
p=J.mz(r,"thumbs","readwrite")
B.iE.mr(J.my(p,"thumbs"),q,l)
w=8
return A.b(J.oO(p),$async$bGF)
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
bGE(d){return C.itZ(d)},
itZ(d){var w=0,v=A.j(x.H),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bGE=A.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=B.a.i(d)
if(m.length===0){w=1
break}t=4
o=$.aQ1
w=7
return A.b(o==null?$.aQ1=A.hg9():o,$async$bGE)
case 7:r=f
q=J.mz(r,"thumbs","readwrite")
B.iE.GZ(J.my(q,"thumbs"),m)
w=8
return A.b(J.oO(q),$async$bGE)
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
Q=c[298]
A0=c[119]
Ag=c[297]
R=c[301]
A1=c[213]
U=c[65]
Ah=c[188]
Ai=c[122]
Aj=c[268]
M=c[68]
Ak=c[271]
L=c[241]
A2=c[125]
V=c[165]
H=c[40]
E=c[258]
A3=c[163]
Al=c[274]
W=c[146]
Am=c[177]
X=c[111]
An=c[113]
Ao=c[71]
Ap=c[270]
Aq=c[50]
S=c[269]
A4=c[295]
Ar=c[302]
N=c[101]
A5=c[96]
A6=c[209]
A7=c[174]
A8=c[224]
Y=c[253]
Z=c[84]
As=c[114]
At=c[299]
A9=c[288]
Aa=c[296]
Au=c[87]
G=c[300]
Ab=c[164]
Ac=c[245]
Av=c[39]
Aw=c[205]
Ax=c[303]
O=c[281]
Ay=c[198]
Az=c[170]
P=c[49]
F=c[138]
AA=c[38]
K=c[145]
Ad=c[124]
I=c[182]
AB=c[126]
A_=c[82]
Ae=c[204]
T=c[37]
AC=c[121]
C=a.updateHolder(c[6],C)
D=c[294]
C.aqj.prototype={}
C.b0q.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c,g=h.bk0(),f=h.x!=null&&h.An(i).length===0
if(h.x!=null)w=f?B.b5:B.bB
else w=h.gV8()?B.bB:B.ec
v=B.a.i(h.b)
if(v.length===0)v="\u2014"
u=A.p(22)
t=A.M(D.brH,B.r,1)
s=x.p
r=A.r(i,A.x(A.a([A.r(i,D.frU,B.f,i,i,new A.q(B.b5.j(0.12),i,i,A.p(999),i,i,B.o),i,i,i,i,B.hw,i,i,i),B.Y,D.fXe,B.at,A.c(C.xp(new A.Y(Date.now(),0,!1),!0),i,i,i,i,i,i,D.fT3,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,D.b9G,i,i,i,i,B.P7,i,i,i)
q=A.p(16)
p=A.M(B.bo,B.r,1)
o=A.M(B.b5.j(0.28),B.r,1)
n=A.hir(h.d)
o=A.r(B.A,C.b0p(A.fOx(h.e,n),30),B.f,i,i,new A.q(B.nt,i,o,i,i,i,B.a7),i,56,i,i,i,i,i,56)
n=A.c(v,i,i,i,i,i,i,D.fOa,B.K,i,i)
m=A.p(14)
l=A.M(B.bo,B.r,1)
q=A.r(i,A.x(A.a([o,B.Q,n,B.bD,D.fXx,B.ad,A.r(i,A.x(A.a([D.hcc,B.bD,A.c(A.Bw(h.c),i,i,i,i,i,i,D.fIQ,i,i,i)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,l,m,i,i,B.o),i,i,i,i,B.fl,i,i,1/0)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,p,q,i,i,B.o),i,i,i,i,B.a1q,i,i,i)
p=A.p(16)
m=A.M(B.bo,B.r,1)
l=j.aTM("Original due",C.xp(h.r,!1))
n=j.aTM("Current due",C.xp(h.f,!1))
o=w.j(0.1)
k=A.p(12)
p=A.a([q,B.Y,A.r(i,A.x(A.a([l,B.Q,n,B.Y,A.r(i,A.c(h.gaNR(),i,i,i,i,i,i,A.n(i,i,w,i,i,i,i,i,i,i,i,12.5,i,i,B.u,i,i,!0,i,0.4,i,i,i,i,i,i),B.K,i,i),B.f,i,i,new A.q(o,i,i,k,i,i,B.o),i,i,i,i,B.wJ,i,i,1/0),B.Y,j.ckT(),B.Q,j.c7x(g,f)],s),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,m,p,i,i,B.o),i,i,i,i,B.bg,i,i,i)],s)
q=B.a.i(h.y)
if(q.length!==0){o=A.p(14)
n=A.M(B.bo,B.r,1)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.fYu,B.at,A.c(q,i,i,i,i,i,i,D.fNm,i,i,i)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.aQ,i,n,o,i,i,B.o),i,i,i,i,B.bg,i,i,1/0)],s))}if(h.gaIl()){q=A.p(14)
o=A.M(B.cI,B.r,1.6)
B.d.u(p,A.a([B.Y,A.r(i,A.x(A.a([D.hds,B.Q,A.bB(A.p(12),A.ex(new A.a6(1/0,88,A.b4(i,i,i,new A.Xy(h.ax,B.a_,D.fwD,!0,3.5,i),B.aw),i),B.c,!0),B.ap)],s),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.c,i,o,q,i,i,B.o),i,i,i,i,B.CC,i,i,i)],s))}p.push(B.ay)
p.push(D.h5H)
return A.r(i,A.x(A.a([r,new A.C(D.anf,A.x(p,B.al,i,B.e,B.j,0,B.p),i)],s),B.al,i,B.e,B.O,0,B.p),B.ap,i,i,new A.q(B.c,i,t,u,i,i,B.o),i,i,i,i,i,i,i,1/0)},
aTM(d,e){var w=null
return A.B(A.a([A.E(A.c(d,w,w,w,w,w,w,D.acy,w,w,w),1),A.c(e,w,w,w,w,w,w,D.fJT,w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
ckT(){var w,v,u="Date paid",t=this.c
if(t.x==null)return this.ab8(B.ec,u,"Not paid yet")
w=t.An(null).length
v=w===0?B.b5:B.bB
return this.ab8(v,u,C.xp(t.x,!0))},
c7x(d,e){var w,v,u=null,t="Missed days"
if(this.c.x!=null&&e)return this.ab8(B.b5,t,"None \u2014 paid on time")
w=d.length
if(w===0)return this.ab8(B.b5,t,"None yet")
w=A.c("Missed days ("+w+")",u,u,u,u,u,u,D.acy,u,u,u)
v=A.U(d).k("O<1,hq>")
v=A.A(new A.O(d,new C.c91(),v),v.k("ak.E"))
return A.x(A.a([w,B.ak,A.bY(B.bE,v,B.bp,u,6,6)],x.p),B.B,u,B.e,B.j,0,B.p)},
ab8(d,e,f){var w=null
return A.B(A.a([A.E(A.c(e,w,w,w,w,w,w,D.acy,w,w,w),1),new A.d2(1,B.cf,A.c(f,w,w,w,w,w,w,A.n(w,w,d,w,w,w,w,w,w,w,w,12.5,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.dI,w,w),w)],x.p),B.B,w,B.e,B.j,0,w,w)}}
C.bdy.prototype={
a2(d,e){new A.Xy(this.b,B.a_,e,!0,3.5,null).a2(d,e)},
aF(d){return d.b!==this.b}}
C.aqw.prototype={
S(){return new C.aF9(A.a([],x.bp))},
ge4(){return this.c}}
C.aF9.prototype={
a1(){this.a3()
this.JY()},
JY(){var w=0,v=A.j(x.H),u,t=this,s
var $async$JY=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.a3O(t.a.c),$async$JY)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dPn(t,s))
case 1:return A.h(u,v)}})
return A.i($async$JY,v)},
aVL(d,e){var w,v=null,u=this.a.d.a,t=u?B.a_:B.aQ,s=A.n(v,v,u?B.bs:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),r=A.p(10)
u=(this.a.d.a?B.bs:B.br).j(0.22)
w=A.p(10)
return A.bC(v,new A.b7(4,r,new A.az(u,1,B.r,-1)),v,B.bg,v,v,v,v,!0,new A.b7(4,w,new A.az((this.a.d.a?B.bs:B.br).j(0.22),1,B.r,-1)),v,v,v,v,v,t,!0,v,v,v,v,new A.b7(4,A.p(10),D.b7z),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,s,d,!0,!0,!1,v,v,v,v,v,e,v,v,v,v,v,v,v,v)},
aVK(d){return this.aVL(d,null)},
QN(d){return this.cox(d)},
cox(d){var w=0,v=A.j(x.T),u,t=2,s=[],r=this,q,p,o,n,m,l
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
b3V(d,e,f,g,h,i){var w,v,u,t,s=this,r=null,q=s.a.d.a,p=q?B.a_:B.aQ,o=A.p(10),n=A.M((q?B.bs:B.br).j(0.18),B.r,1)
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
return A.r(r,A.B(q,B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(p,r,n,o,r,r,B.o),r,r,r,B.jZ,D.bEy,r,r,r)},
Eq(d){return this.bE3(d)},
bE2(){return this.Eq(null)},
bE3(a5){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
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
i=a3?null:A.hir(a5.d)
a2.d=i
h=a3?null:B.a.i(a5.e)
if(h==null)h=""
a2.e=h
if(h.length===0&&i!=null)a2.e=i===B.xu?"\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1":"\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"
a4=t.c
a4.toString
w=3
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",a4,new C.dP6(),new C.dP7(a2,t,a5,r,new C.dP8(a2,t),o,n,j),B.eQ,!0,x.y),$async$Eq)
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
break}if(f.length===0||e<=0){t.c.L(x.q).f.T(D.fD6)
w=1
break}a0=a2.d
if(a0==null){t.c.L(x.q).f.T(D.fBN)
w=1
break}a1=A.fOx(a2.e,a0)
w=a3?4:6
break
case 4:a3=t.a.c
a4=Date.now()
s=a2.a
q=a2.b
a2=a2.c
p=a0===B.xu?"male":"female"
w=7
return A.b(A.ajv(a3,A.hqW(0,e,a1,null,"",s,p,"iou_"+1000*a4,q,d,null,null,f,a2,j)),$async$Eq)
case 7:w=5
break
case 6:a5.b=f
a5.c=e
a5.y=d
a5.as=a2.b
a5.at=a2.c
a5.d=a0===B.xu?"male":"female"
a5.e=a1
a3=a5.ax
B.d.a6(a3)
B.d.u(a3,j)
a3=a2.a
a3=A.cb(a3.gcu(),a3.gcs(),a3.gcN(),0,0,0,0,0)
a4=a5.f
if(!a3.B(0,A.cb(a4.gcu(),a4.gcs(),a4.gcN(),0,0,0,0,0)))a5.cSs(a2.a)
w=8
return A.b(A.ajv(t.a.c,a5),$async$Eq)
case 8:case 5:w=9
return A.b(t.JY(),$async$Eq)
case 9:case 1:return A.h(u,v)}})
return A.i($async$Eq,v)},
aWm(d,e,f,g){var w,v,u,t,s,r,q,p=null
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
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.r(p,A.B(A.a([r,B.b8,A.c(e,p,p,p,p,p,p,A.n(p,p,q,p,p,p,p,p,p,p,p,13,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.m,p,B.bd,B.j,0,p,p),B.f,p,p,new A.q(p,p,s,t,p,p,B.o),p,p,p,p,B.bX,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,f,p,p,p,p,p,p,p),B.f,w,0,p,p,p,p,p,B.aj)},
Tp(d){return this.cGl(d)},
cGl(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$Tp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=d.x!=null?3:5
break
case 3:d.x=null
w=4
break
case 5:s=t.c
s.toString
w=6
return A.b(A.hZ(B.w.j(0.55),!0,"Dismiss",s,new C.dPq(),new C.dPr(t,d),B.h2,!0,x.y),$async$Tp)
case 6:if(f!==!0){w=1
break}s=Date.now()
d.x=new A.Y(s,0,!1)
case 4:w=7
return A.b(A.ajv(t.a.c,d),$async$Tp)
case 7:w=8
return A.b(t.JY(),$async$Tp)
case 8:case 1:return A.h(u,v)}})
return A.i($async$Tp,v)},
QM(d,e){return this.bOV(0,e)},
bOV(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$QM=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.m3(s,"Cancel","Delete",e.b+" \xb7 "+A.Bw(e.c)+" will be removed from this device.","Delete this debt?"),$async$QM)
case 3:if(!g){w=1
break}w=4
return A.b(C.fHq(t.a.c,e.a),$async$QM)
case 4:w=5
return A.b(t.JY(),$async$QM)
case 5:case 1:return A.h(u,v)}})
return A.i($async$QM,v)},
agW(d){return this.cik(d)},
cik(d){var w=0,v=A.j(x.H),u=this,t
var $async$agW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.bW(B.L,null,new C.dPk(u,d),t,!0,!0,!1,null,!1,!1,x.H),$async$agW)
case 2:return A.h(null,v)}})
return A.i($async$agW,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.eFP
w=J.dM(m.d,new C.dPs())
v=A.A(w,w.$ti.k("K.E"))
w=J.dM(m.d,new C.dPt())
u=A.A(w,w.$ti.k("K.E"))
t=B.d.cL(v,0,new C.dPu())
w=A.p(18)
s=m.a.d.a
r=s?D.cEe:D.aEy
q=A.M(s?B.cW.j(0.35):B.cW.j(0.18),B.r,1)
s=A.r(l,D.c5d,B.f,l,l,new A.q(B.cW.j(m.a.d.a?0.28:0.14),l,l,A.p(12),l,l,B.o),l,38,l,l,l,l,l,38)
p=x.p
s=A.B(A.a([s,B.ar,A.E(A.c("Cashier",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,18,l,l,B.u,l,l,!0,l,-0.2,l,l,l,l,l,l),l,l,l),1),A.aI(!1,B.a4,!0,A.p(12),A.aM(!1,A.p(12),!0,D.eF7,l,!0,l,l,l,l,l,l,l,l,l,l,l,new C.dPv(m),l,l,l,l,l,l,l),B.f,B.cW,0,l,l,l,l,l,B.aj)],p),B.m,l,B.e,B.j,0,l,l)
o=A.E(m.cCr("Open",""+v.length),1)
n=v.length===0?"$0.00":A.Bw(t)
r=A.a([A.r(l,A.x(A.a([s,B.ad,A.B(A.a([o,B.aa,A.E(m.b9S(v.length!==0,"Owed",n),1)],p),B.m,l,B.e,B.j,0,l,l)],p),B.B,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(l,l,q,w,l,new A.ab(B.aC,B.aG,B.x,r,l,l),B.o),l,l,l,l,B.an9,l,l,l),B.ay],p)
if(J.ca(m.d)){w=m.a.d.a
s=w?B.ei:B.c
q=A.p(18)
o=A.M((w?B.bs:B.br).j(0.12),B.r,1)
n=A.r(l,D.c03,B.f,l,l,new A.q(B.cW.j(0.12),l,l,A.p(16),l,l,B.o),l,52,l,l,l,l,l,52)
w=A.c("Nobody owes you yet",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.aQ:B.aD,l,l,l,l,l,l,l,l,15,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)
r.push(A.r(l,A.x(A.a([n,B.ad,w,B.at,A.c("Add a name, amount, and pay-by date.",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bs:B.br,l,l,l,l,l,l,l,l,12.5,l,l,l,l,1.35,!0,l,l,l,l,l,l,l,l),B.K,l,l)],p),B.m,l,B.e,B.j,0,B.p),B.f,l,l,new A.q(s,l,o,q,l,l,B.o),l,l,l,l,D.bHg,l,l,1/0))}else{w=m.gcnN()
s=A.A(new A.O(v,w,A.U(v).k("O<1,w>")),x.l)
if(u.length!==0){q=A.a([B.ak,new A.C(D.bIT,A.c("Paid",l,l,l,l,l,l,A.n(l,l,m.a.d.a?B.bs:B.br,l,l,l,l,l,l,l,l,12,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l)],p)
B.d.u(q,new A.O(u,w,A.U(u).k("O<1,w>")))
B.d.u(s,q)}B.d.u(r,s)}return A.x(r,B.al,l,B.e,B.j,0,B.p)},
b9S(d,e,f){var w,v=this,u=null,t=v.a.d.a?B.w.j(0.22):B.c.j(0.85),s=A.p(14),r=A.M((v.a.d.a?B.bs:B.br).j(0.12),B.r,1),q=A.c(e,u,u,u,u,u,u,A.n(u,u,v.a.d.a?B.bs:B.br,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
if(d)w=B.cW
else w=v.a.d.a?B.aQ:B.aD
return A.r(u,A.x(A.a([q,B.bD,A.c(f,u,1,B.a2,u,u,u,A.n(u,u,w,u,u,u,u,u,u,u,u,16,u,u,B.u,u,u,!0,u,-0.2,u,u,u,u,u,u),u,u,u)],x.p),B.B,u,B.e,B.j,0,B.p),B.f,u,u,new A.q(t,u,r,s,u,u,B.o),u,u,u,u,B.ek,u,u,u)},
cCr(d,e){return this.b9S(!1,d,e)},
cnO(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.An(j).length,h=d.bjh()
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
p=k.a.d.a?B.bt:B.nt
o=A.M(d.gV8()&&d.x==null?B.bB.j(0.45):B.cW.j(0.28),B.r,1.4)
n=d.x!=null?0.55:1
m=A.hir(d.d)
o=A.r(B.A,A.d0(C.b0p(A.fOx(d.e,m),24),n),B.f,j,j,new A.q(p,j,o,j,j,j,B.a7),j,46,j,j,j,j,j,46)
p=d.b
n=k.a.d.a?B.aQ:B.aD
m=x.p
n=A.a([new A.d2(1,B.cf,A.c(p,j,1,B.a2,j,j,j,A.n(j,j,n.j(d.x!=null?0.6:1),j,j,j,j,j,j,j,j,14.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),j)],m)
if(B.a.i(d.as).length!==0||B.a.i(d.at).length!==0||d.gaIl())B.d.u(n,A.a([B.eh,A.W(B.a3r,B.cW.j(0.8),j,j,j,14)],m))
p=A.E(A.x(A.a([A.B(n,B.m,j,B.e,B.j,0,j,j),B.cT,A.c(t,j,1,B.a2,j,j,j,A.n(j,j,v,j,j,j,j,j,j,j,j,11.5,j,j,B.P,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],m),B.B,j,B.e,B.j,0,B.p),1)
n=A.Bw(d.c)
l=k.a.d.a?B.aQ:B.aD
n=A.c(n,j,j,j,j,j,j,A.n(j,j,l.j(d.x!=null?0.55:1),j,j,j,j,j,j,j,j,14,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
return A.r(j,A.aI(!1,B.a4,!0,j,A.aM(!1,q,!0,new A.C(A4.amV,A.B(A.a([o,B.bb,p,B.aa,A.x(A.a([n,B.bD,A.W(B.eS,(k.a.d.a?B.bs:B.br).j(0.5),j,j,j,18)],m),B.dz,j,B.e,B.j,0,B.p)],m),B.m,j,B.e,B.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dPm(k,d),j,j,j,j,j,j,j),B.f,B.L,0,j,j,j,j,j,B.aj),B.f,j,j,new A.q(w,j,s,u,r,j,B.o),j,j,j,B.d7,j,j,j,j)}}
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
n.push(A.ay(a0,A.r(a0,A.W(B.cF,t?a1.f:B.c,a0,a0,a0,17),B.f,a0,a0,new A.q(m,a0,l,a0,a0,a0,B.a7),a0,30,a0,a0,a0,a0,a0,30),B.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,d.f,a0,a0,a0,a0,a0,a0,!1,B.a3))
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
l.push(A.c(a3,a0,1,a0,a0,!1,a0,A.n(a0,a0,i,a0,a0,a0,a0,a0,g,a0,a0,f,a0,a0,B.u,a0,a0,!0,a0,a2,a0,a0,a0,t?a0:D.aAF,a0,a0),a0,a0,a0))
if(j&&!v)l.push(new A.C(Aj.Hs,A.c(k,a0,a0,a0,a0,a0,a0,A.n(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,15,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0))
a2=A.a([new A.dy(B.dt,m,B.f,A.B(l,B.m,a0,B.e,B.O,0,a0,a0),a0)],o)
v=d.e
m=B.a.i(v)
if(m.length!==0){m=i.j(0.65)
a2.push(new A.C(B.amD,A.c(v,a0,1,B.a2,a0,a0,a0,A.n(a0,a0,m,a0,a0,a0,a0,a0,a0,a0,a0,10,h?B.cJ:B.bi,a0,a0,a0,a0,!0,a0,0.8,a0,a0,a0,a0,a0,a0),w,a0,a0),a0))}n.push(A.E(new A.C(B.fF,A.x(a2,u,a0,B.e,B.O,0,B.p),a0),1))
n.push(D.fxp)
a2=A.a([A.B(n,B.m,a0,B.e,B.j,0,a0,a0)],o)
w=d.r
if(w!=null)B.d.u(a2,A.a([new A.C(B.uJ,A.r(a0,a0,B.f,a0,a0,new A.q(a0,a0,a0,a0,a0,new A.ab(B.a5,B.a9,B.x,A.a([B.L,r.j(0.75),B.L],x.O),a0,a0),B.o),a0,1,a0,a0,a0,a0,a0,a0),a0),w],o))
e=new A.C(B.li,A.x(a2,B.m,a0,B.e,B.O,0,B.p),a0)
if(a1.z){a2=A.p(t?9:19)
e=A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,A.M(r.j(0.45),B.r,1),a2,a0,a0,B.o),a0,a0,a0,B.hx,a0,a0,a0,a0)}return A.r(a0,e,B.f,a0,a0,new A.q(a0,a0,q,s,p,new A.ab(B.aC,B.aG,B.x,a1.d,a0,a0),B.o),a0,a0,a0,D.bF3,a0,a0,a0,a0)}}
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
if(p.z)o.push(new A.C(B.qQ,n,q))
return new A.C(B.d7,A.x(o,B.m,q,B.e,B.O,0,B.p),q)}}
C.Um.prototype={
S(){return new C.bhb()}}
C.bhb.prototype={
gc2c(){var w=this.d
return w===$?this.d=this.a.c:w},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.aH(d,n,x.w).w,l=x.p,k=A.a([D.eFK,D.eFQ],l)
for(w=0;w<8;++w){v=D.a5z[w]
u=o.d
if(u===$){u=o.d=o.a.c
t=u}else t=u
s=v.a
r=u===s?B.Ig:B.zJ
q=t===s
r=A.W(r,q?B.eW:B.bW,n,n,n,17)
q=q?B.c:B.af
r=A.a([r,B.b8,A.c(v.b,n,n,n,n,n,n,new A.I(!0,q,n,n,n,n,13.5,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.aa,new A.bz(1,B.ba,A.c(v.c,n,1,B.a2,n,n,n,B.vT,n,n,n),n)],l)
u=o.d
if((u===$?o.d=o.a.c:u)===s){s=new A.aL(24,24)
p=new A.az(B.eW,2,B.r,-1)
s=new A.q(n,n,new A.bE(p,p,p,p),new A.bb(s,s,s,s),n,n,B.o)}else s=n
q=o.a
k.push(A.ay(n,new A.C(B.fg,A.x(A.a([new A.C(B.mV,new A.c2(B.aK,B.e,B.j,B.m,n,B.p,n,0,r,n),n),A.r(n,new A.dt(!0,new C.amD(v,q.d,q.e,new C.dhP(),n,n),n),B.f,n,n,s,n,n,n,n,n,n,n,n)],l),B.B,n,B.e,B.j,0,B.p),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dhQ(o,v),n,n,n,n,n,n,!1,B.a3))}k.push(new A.C(D.bFq,A.bR(D.hiS,n,new C.dhR(o,d),A.br(B.b2,n,n,n,n,B.p0,n,n,new A.bc(A.p(16),B.a1),n,n,n)),n))
return A.bo(!0,new A.cV(new A.b_(0,1/0,0,m.a.b*0.9),A.cj(k,n,n,D.bJL,n,n,B.ah,!0),n),!0,!1,B.ae,!0,!0)}}
C.nJ.prototype={
aj(){var w=this
return A.J(["id",w.a,"title",w.b,"body",w.c,"updatedAt",w.d.ac().al()],x.N,x.z)},
bfS(d,e,f){return new C.nJ(this.a,e,d,f)}}
C.Iz.prototype={
xx(d,e,f,g,h,i,j,k,a0,a1,a2,a3){var w=this,v=k==null?w.a:k,u=a2==null?w.b:a2,t=a0==null?w.c:a0,s=e==null?w.d:e,r=f==null?w.e:f,q=a3==null?w.f:a3,p=i==null?w.r:i,o=g==null?w.w:g,n=a1==null?w.x:a1,m=d==null?w.y:d,l=j==null?w.z:j
return new C.Iz(v,u,t,s,r,q,p,o,n,m,l,h==null?w.Q:h)},
aGu(d){var w=null
return this.xx(w,w,w,w,w,d,w,w,w,w,w,w)},
cO1(d){var w=null
return this.xx(w,w,w,w,d,w,w,w,w,w,w,w)},
bfQ(d,e,f){var w=null
return this.xx(d,w,w,w,w,w,w,w,e,w,f,w)},
cOG(d){var w=null
return this.xx(w,w,w,w,w,w,d,w,w,w,w,w)},
cOP(d){var w=null
return this.xx(w,w,w,w,w,w,w,w,w,d,w,w)},
cO_(d){var w=null
return this.xx(w,w,w,d,w,w,w,w,w,w,w,w)},
cOR(d){var w=null
return this.xx(w,w,w,w,w,w,w,w,w,w,w,d)},
cNX(d){var w=null
return this.xx(w,w,d,w,w,w,w,w,w,w,w,w)},
cNS(d){var w=null
return this.xx(w,d,w,w,w,w,w,w,w,w,w,w)},
GO(d){var w=null
return this.xx(w,w,w,w,w,w,w,d,w,w,w,w)},
cP_(d,e,f,g,h,i,j,k,l,m,n){return this.xx(d,e,f,g,null,h,i,j,k,l,m,n)},
aj(){var w=this
return A.J(["style",w.a,"title",w.b,"subtitle",w.c,"emblem",w.d,"foil",w.e,"titleSize",w.f,"position",w.r,"frame",w.w,"texture",w.x,"author",w.y,"ribbon",w.z,"header",w.Q],x.N,x.z)},
cLx(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="title",m="subtitle",l=new C.bSh(d),k=A.aT(d.h(0,"emblem")),j=k==null?o:B.h.M(k),i=A.aT(d.h(0,"titleSize"))
if(i==null)i=o
k=l.$2("style",f)
w=typeof d.h(0,n)=="string"&&B.a.i(A.cU(d.h(0,n))).length!==0?B.a.i(A.cU(d.h(0,n))):o
v=typeof d.h(0,m)=="string"?B.a.i(A.cU(d.h(0,m))):o
u=j!=null&&j>=0&&j<e?j:o
t=l.$2("foil",D.E8.geE(D.E8))
s=i==null?o:B.h.D(i,18,36)
r=l.$2("position",D.a7l)
q=l.$2("frame",D.a6D)
l=l.$2("texture",D.a6z)
p=typeof d.h(0,"author")=="string"?B.a.i(A.cU(d.h(0,"author"))):o
return this.cP_(p,u,t,q,r,A.qL(d.h(0,"ribbon"))?A.DD(d.h(0,"ribbon")):o,k,v,l,w,s)}}
C.a03.prototype={
S(){return new C.aCe(A.a([],x.I),D.Pt)},
ge4(){return this.c}}
C.aCe.prototype={
a1(){var w,v=this
v.a3()
v.f=A.An(0,1)
w=$.aA()
v.z=new A.aw(B.az,w)
v.Q=new A.aw(B.az,w)
v.lm()
w=v.a
C.bF1(w.c,w.d).bF(new C.div(v),x.fL)},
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
lm(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$lm=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.LX(s.c,s.d),$async$lm)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.dij(t,r))
t.ay9()
case 1:return A.h(u,v)}})
return A.i($async$lm,v)},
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
cgF(d){this.l(new C.dig(this,d))
this.ay9()},
OG(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$OG=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!t.a.f){w=1
break}s=new C.nJ(B.n.v(1000*Date.now()),"Untitled page","",new A.Y(Date.now(),0,!1))
r=t.a
w=3
return A.b(C.aTd(r.c,r.d,s),$async$OG)
case 3:w=4
return A.b(t.lm(),$async$OG)
case 4:if(t.c==null||J.ca(t.d)){w=1
break}q=J.nF(t.d,new C.dhS(s))
p=q>=0?q:J.aa(t.d)-1
t.l(new C.dhT(t,p))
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
return A.b(t.lm(),$async$C5)
case 4:if(t.c==null){w=1
break}t.l(new C.dik(t))
case 1:return A.h(u,v)}})
return A.i($async$C5,v)},
Pm(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pm=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.gauK()
if(!t.a.f||r==null){w=1
break}s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.di0(r),s,null,!0,!0,x.y),$async$Pm)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.a
w=4
return A.b(C.bEM(s.c,s.d,r.a),$async$Pm)
case 4:t.l(new C.di1(t))
w=5
return A.b(t.lm(),$async$Pm)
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
return A.b(C.Sl(s,r.r,o,p,q),$async$zI)
case 8:if(e&&t.c!=null){s=t.c
s.toString
A.a8(s,!1).P(!0)}w=1
break
case 7:s=t.c
s.toString
r=t.a
w=9
return A.b(C.hIY(s,r.x,r.r),$async$zI)
case 9:n=e
if(n==null||t.c==null){w=1
break}m=1000*Date.now()
s=t.a
w=10
return A.b(C.LX(s.c,s.d),$async$zI)
case 10:l=e
for(s=n.d,r=J.cL(l),k=0;k<s.length;++k){j=s[k]
q=B.a.i(j.a)
if(q.length===0)q="Page "+(k+1)
r.K(l,new C.nJ(""+(m+k),q,B.a.i(j.b),new A.Y(Date.now(),0,!1)))}r=t.a
w=11
return A.b(C.BC(r.c,r.d,l),$async$zI)
case 11:w=12
return A.b(t.lm(),$async$zI)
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
q=B.d.dz(D.A6,new C.dih(t),new C.dii())
p=A.a([],x.fD)
o=t.a.w
if(B.a.i(o).length!==0)p.push(new H.n7("Our Family",o,"",""))
for(o=J.aJ(t.d);o.A();){n=o.gN(o)
p.push(new H.n7(n.b,n.c,"",""))}o=t.c
o.toString
w=6
return A.b(H.hkj(o,new H.t1(s,r,"",p,new H.vc(q.d,null,null,null,null,"","","")),null),$async$a2d)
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
return A.b(A.bW(D.ahO,null,new C.dhX(t),s,!0,!0,!0,K.aaI,!1,!1,x.N),$async$P4)
case 6:r=e
if(r==null||t.c==null){w=1
break}q=t.y.cO1(r)
t.l(new C.dhY(t,q))
s=t.a
w=7
return A.b(C.SZ(s.c,s.d,q),$async$P4)
case 7:case 1:return A.h(u,v)}})
return A.i($async$P4,v)},
Ys(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Ys=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(D.ahO,null,new C.di2(t),r,!0,!0,!0,K.aaI,!1,!1,x.e),$async$Ys)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.di3(t,s))
r=t.a
w=4
return A.b(C.SZ(r.c,r.d,s),$async$Ys)
case 4:r=t.f
r===$&&A.d()
if(r.f.length!==0)r.Cu(0,B.e6,B.nz)
case 1:return A.h(u,v)}})
return A.i($async$Ys,v)},
bUx(d){var w=d.c7(),v=B.a.b3(B.n.v(w.gcs()),2,"0"),u=B.a.b3(B.n.v(w.gcN()),2,"0")
return""+w.gcu()+"-"+v+"-"+u},
gzG(d){var w=B.a.i(this.y.b)
if(!(w.length!==0)){w=B.a.i(this.a.r)
if(w.length===0)w="Our Family Book"}return w},
C(d){var w,v,u,t,s,r=this,q=null,p=r.c1r()
if(r.e)w=D.agw
else if(J.ca(r.d)){w=r.y
v=r.gzG(0)
u=r.a.f
t=A.c(u?"Your book is waiting for its first page":"No pages yet",q,q,q,q,q,q,D.fI9,q,q,q)
u=u?"Add pages and turn them like a real book: stories, memories and notes about your family.":"The tree owner has not written any pages on this device."
s=x.p
u=A.a([new A.a6(q,330,new A.C(O.aoo,new C.a_g(w,v,0,q),q),q),B.bI,t,B.ak,A.c(u,q,q,q,q,q,q,A.n(q,q,D.kK.j(0.8),q,q,q,q,q,q,q,q,q,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s)
if(r.a.f){w=A.a([B.bI],s)
if(B.a.i(r.a.x).length!==0)w.push(A.ay(q,A.r(q,D.frF,B.f,q,q,new A.q(q,q,q,A.p(18),A.a([new A.ad(0,B.I,B.e2.j(0.45),B.J,18)],x.V),E.xi,B.o),q,q,q,q,Aa.a1M,q,q,q),B.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,r.gcKz(),q,q,q,q,q,q,!1,B.a3))
w.push(B.Y)
w.push(A.iA(D.bXc,D.hij,r.gaPx(),q))
B.d.u(u,w)}w=A.at(A.cf(A.x(u,B.m,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.eA,q,q,B.ah),q,q,q)}else{w=r.r
w=w<0?"Tap the cover to open the book":"Page "+(w+1)+" of "+J.aa(r.d)
w=A.c(w,q,q,q,q,q,q,A.n(q,q,D.kK.j(0.8),q,q,q,q,q,q,q,q,12,q,q,B.P,q,q,!0,q,0.4,q,q,q,q,q,q),q,q,q)
v=r.f
v===$&&A.d()
u=r.w?B.eg:B.yh
u=A.x(A.a([new A.C(D.bGw,w,q),A.E(A.JU(v,new C.dit(r),J.aa(r.d)+1,q,r.gcgE(),u,B.aK),1),r.bGT()],x.p),B.m,q,B.e,B.j,0,B.p)
w=u}v=x.p
return A.cc(q,D.a_j,new A.an(B.a0,q,B.b_,B.t,A.a([D.aSl,A.bo(!0,A.x(A.a([p,A.E(w,1)],v),B.m,q,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],v),q),q,!1,!1,q,q)},
c1r(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.f)w=B.a.i(f.x).length!==0||J.cM(h.d)
else w=!1
f=A.a([],x.fp)
if(w)f.push(new C.KW(B.e7,"AI",h.gbEK(),!0))
if(h.a.f)f.push(new C.KW(B.lI,"Cover",h.gbPs(),!1))
if(h.a.f)f.push(new C.KW(B.xa,"Header",h.gbKr(),!1))
if(J.cM(h.d)||B.a.i(h.a.w).length!==0)f.push(new C.KW(B.v6,"Print",h.gcpN(),!1))
if(h.a.f&&J.cM(h.d)&&h.r>=0){v=h.w
u=v?B.fW:B.j3
t=v?"Save":"Edit"
f.push(new C.KW(u,t,v?h.gcw4():new C.did(h),!1))}if(h.a.f)f.push(new C.KW(B.i2,"Add page",h.gaPx(),!1))
v=C.hEJ(h.y.Q)
u=h.gzG(0)
t=B.a.i(h.y.c)
if(t.length===0)t="Family Book"
s=J.aa(h.d)
r=J.aa(h.d)===1?"page":"pages"
q=x.p
p=A.a([],q)
for(o=f.length,n=x.O,m=0;m<f.length;f.length===o||(0,A.H)(f),++m){l=f[m]
if(l.d)k=D.dQ4
else{k=new A.aL(10,10)
j=A.a([B.c.j(0.14),B.c.j(0.05)],n)
i=new A.az(E.kk.j(0.5),1,B.r,-1)
j=A.r(g,A.W(l.a,D.kK,g,g,g,17),B.f,g,g,new A.q(g,g,new A.bE(i,i,i,i),new A.bb(k,k,k,k),g,new A.ab(B.a5,B.a9,B.x,j,g,g),B.o),g,32,g,g,g,g,g,32)
k=j}j=D.kK.j(0.85)
p.push(new A.bz(1,B.ba,A.ay(B.c2,A.x(A.a([k,B.bD,A.c(l.b,g,1,g,g,g,g,new A.I(!0,j,g,g,g,g,9.5,B.F,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)],q),B.m,g,B.e,B.O,0,B.p),B.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l.c,g,g,g,g,g,g,!1,B.a3),g))}return new C.amD(v,u,t+" \xb7 "+s+" "+r,new C.die(h),A.B(p,B.m,g,B.e,B.j,0,g,g),g)},
B3(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$B3=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:w=5
return A.b(t.C5(),$async$B3)
case 5:case 4:if(t.c==null){w=1
break}s=A.a([],x.s)
for(r=J.aJ(t.d);r.A();){q=r.gN(r)
s.push(q.b+" "+q.c)}p=H.a43(B.d.aK(s," "))
s=t.c
s.toString
w=6
return A.b(A.cp(null,null,!0,null,new C.dhU(t,p),s,null,!0,!0,x.N),$async$B3)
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
return A.b(t.cH_(o==="sw"?"Swahili (Kiswahili)":"English"),$async$B3)
case 19:case 16:case 12:case 8:case 1:return A.h(u,v)}})
return A.i($async$B3,v)},
a_o(d,e,f,g,h){var w=null,v=A.p(16),u=B.c.j(0.07),t=A.p(16),s=A.M(E.kk.j(0.3),B.r,1),r=x.p
return new A.C(B.cy,A.aM(!1,v,!0,A.r(w,A.B(A.a([A.r(w,A.W(e,B.c,w,w,w,21),B.f,w,w,new A.q(w,w,w,w,w,E.xi,B.a7),w,42,w,w,w,w,w,42),B.bb,A.E(A.x(A.a([A.c(f,w,w,w,w,w,w,A5.Wx,w,w,w),A.c(g,w,w,w,w,w,w,B.B3,w,w,w)],r),B.B,w,B.e,B.j,0,B.p),1)],r),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(u,w,s,t,w,w,B.o),w,w,w,w,B.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dif(d,h),w,w,w,w,w,w,w),w)},
F_(){return this.bU0()},
bU0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$F_=A.e(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6={}
a7=r.c
a7.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.di6(r),a7,null,!0,!0,x.ei),$async$F_)
case 3:q=b0
if(q==null||r.c==null){w=1
break}g=A.A(r.d,x.B)
p=g
f=r.y
o=new A.eC("Working on it\u2026",$.aA())
a6.a=!0
a7=r.c
a7.toString
A.cp(null,null,!1,null,new C.di7(o),a7,null,!0,!0,x.H).fK(new C.di8(a6))
n=null
m=null
t=5
a7=q.b
e=q.a
l=A.a([],x.L)
for(d=p,a0=d.length,a1=0;a1<d.length;d.length===a0||(0,A.H)(d),++a1){k=d[a1]
J.bT(l,new A.y(k.b,k.c))}d=r.r
a0=r.y.aj()
j=A.a([],x.s)
for(a1=0;a1<8;++a1){i=D.A6[a1]
J.bT(j,i.a)}w=8
return A.b(C.aiC(a0,a7,new C.di9(o),d,l,e,j),$async$F_)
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
a7=j.bfS(m.b.h(0,a4).b,a7,new A.Y(Date.now(),0,!1))
j=a7}else j=J.t(p,a4)
l.push(j)}j=r.a
w=11
return A.b(C.BC(j.c,j.d,l),$async$F_)
case 11:w=12
return A.b(r.lm(),$async$F_)
case 12:case 10:w=m.c!=null&&m.c.a!==0?13:14
break
case 13:l=r.y
j=m.c
j.toString
a7=A.a([],x.s)
for(a1=0;a1<8;++a1)a7.push(D.A6[a1].a)
a5=l.cLx(j,12,a7)
l=r.a
w=15
return A.b(C.SZ(l.c,l.d,a5),$async$F_)
case 15:if(r.c!=null)r.l(new C.dia(r,a5))
l=r.f
l===$&&A.d()
if(l.f.length!==0&&q.a==="cover")l.Cu(0,B.e6,B.nz)
a3=!0
case 14:l=r.c
if(l==null){w=1
break}l=l.L(x.q).f
j=A.c(m.a,null,null,null,null,null,null,null,null,null,null)
l.T(A.b6(a3?A.cAX("Undo",new C.dib(r,p,f),null):null,null,null,null,null,B.t,null,j,null,B.en,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$F_,v)},
Gr(d,e){return this.cH0(d,e)},
cH_(d){return this.Gr(d,!1)},
cH0(a2,a3){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Gr=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:f={}
e=A.A(r.d,x.B)
d=e
a0=new A.eC("Starting\u2026",$.aA())
f.a=!0
k=r.c
k.toString
A.cp(null,null,!1,null,new C.dim(a0),k,null,!0,!0,x.H).fK(new C.din(f))
q=null
p=null
t=4
o=A.a([],x.L)
for(k=d,j=k.length,i=0;i<k.length;k.length===j||(0,A.H)(k),++i){n=k[i]
J.bT(o,new A.y(n.b,n.c))}m=o
w=a3?7:9
break
case 7:w=10
return A.b(H.a4l(m,new C.dio(a0)),$async$Gr)
case 10:w=8
break
case 9:w=11
return A.b(C.bGv(new C.dip(a0),m,a2),$async$Gr)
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
o.push(k.bfS(J.t(p,g).b,j.a,new A.Y(Date.now(),0,!1)))}k=r.a
w=12
return A.b(C.BC(k.c,k.d,o),$async$Gr)
case 12:w=13
return A.b(r.lm(),$async$Gr)
case 13:o=r.c
if(o==null){w=1
break}o=o.L(x.q).f
if(a3)k="I rewrote your Swahili so it reads naturally."
else k="Your book is now in "+(B.a.Y(a2,"Swahili")?"Swahili":"English")+"."
k=A.c(k,null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(A.cAX("Undo",new C.diq(r,d),null),null,null,null,null,B.t,null,k,null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Gr,v)},
bGT(){var w,v=this,u=null,t=v.r+1,s=t>0,r=s?new C.dhV(v):u
r=A.aK(u,u,u,u,A.W(D.bSO,s?D.kK:B.aY,u,u,u,30),u,u,u,r,u,u,u,u,"Previous page",u)
if(v.a.f&&J.cM(v.d)&&!v.w&&v.r>=0)s=A.iA(A.W(B.wV,B.GO,u,u,u,16),A.c("Delete page",u,u,u,u,u,u,A.n(u,u,B.GO,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),v.gbP4(),u)
else{s=v.w?"Writing\u2026 swiping is off while you edit":"Swipe to turn the page"
s=A.c(s,u,u,u,u,u,u,A.n(u,u,D.kK.j(0.65),u,u,u,u,u,u,u,u,11.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)}s=A.E(A.at(s,u,u,u),1)
w=t<J.aa(v.d)?new C.dhW(v):u
return A.bo(!0,new A.C(D.bGj,A.B(A.a([r,s,A.aK(u,u,u,u,A.W(B.eS,t<J.aa(v.d)?D.kK:B.aY,u,u,u,30),u,u,u,w,u,u,u,u,"Next page",u)],x.p),B.m,u,B.e,B.j,0,u,u),u),!0,!1,B.ae,!0,!1)}}
C.a07.prototype={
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
gbSD(){switch(this.ga3q()){case"cover":var w=D.dco
break
case"book":w=D.d7i
break
default:w=D.dGq
break}return w},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.p(26),n=E.kk.j(0.5),m=x.p,l=A.B(A.a([D.dQ5,B.ar,D.bLV,A.aK(p,p,p,p,B.lK,p,p,p,new C.dkh(d),p,p,p,p,p,p)],m),B.m,p,B.e,B.j,0,p,p),k=A.a([],m),j=q.a
if(j.c)k.push(A.iS(p,p,p,p,A.c("This page ("+j.e+")",p,p,p,p,p,p,p,p,p,p),p,new C.dki(q),q.ga3q()==="page",p,p,p,p))
if(q.a.d)k.push(A.iS(p,p,p,p,D.hd0,p,new C.dkj(q),q.ga3q()==="book",p,p,p,p))
k.push(A.iS(p,p,p,p,D.h0d,p,new C.dkk(q),q.ga3q()==="cover",p,p,p,p))
k=A.bY(B.bE,k,B.bp,p,6,8)
j=B.c.j(0.07)
j=A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),q.d,p,p,p,p,p,2,A.bC(p,new A.b7(4,A.p(16),B.a1),p,p,p,p,p,p,!0,p,p,p,p,p,p,j,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,B.jl,"Say it in your own words\u2026",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,6,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p)
w=A.a([],m)
for(v=q.gbSD(),u=v.length,t=0;t<u;++t){s=v[t]
r=A.c(s,p,p,p,p,p,p,X.Ll,p,p,p)
w.push(A.mA(p,B.c.j(0.08),p,r,B.hV,new C.dkl(q,s),p,p,p,p))}return A.eW(p,E.Ce,A.cf(A.x(A.a([l,B.Y,D.hgc,B.ak,k,B.ad,j,B.Q,A.bY(B.bE,w,B.bp,p,6,6),B.ay,A.dp(D.bX9,p,D.hgX,new C.dkm(q,d),A.br(B.b2,p,p,p,p,B.p0,p,p,new A.bc(A.p(16),B.a1),p,p,p)),B.at,D.hbi],m),B.B,p,B.e,B.O,0,B.p),B.t,p,B.y,p,p,B.f7,p,p,B.ah),p,p,p,B.P8,p,B.dg,p,new A.bc(o,new A.az(n,1.4,B.r,-1)),p)}}
C.a05.prototype={
S(){return new C.aCh(A.a([],x.gA))},
ge4(){return this.c}}
C.agm.prototype={}
C.aCh.prototype={
a1(){this.a3()
this.lm()},
lm(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$lm=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:p=t.a
w=3
return A.b(C.So(p.c,p.d),$async$lm)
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
return A.b(C.bF1(r.c,q),$async$lm)
case 6:j=e
i=J
w=7
return A.b(C.LX(t.a.c,q),$async$lm)
case 7:m.push(new l.agm(k,j,i.aa(e)))
w=4
break
case 5:if(t.c==null){w=1
break}t.l(new C.diK(t,n))
case 1:return A.h(u,v)}})
return A.i($async$lm,v)},
bb8(d){var w=B.a.i(d.b.b)
if(!(w.length!==0)){w=B.a.i(this.a.f)
if(w.length===0)w="Our Family Book"}return w},
RC(d,e){return this.cih(0,e)},
cih(d,e){var w=0,v=A.j(x.H),u=this,t,s
var $async$RC=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.a8(s,!1).cf(A.ek(new C.diJ(u,e),!0,null,x.y)),$async$RC)
case 2:t=g
w=3
return A.b(u.lm(),$async$RC)
case 3:if(t===!0&&u.c!=null)u.c.L(x.q).f.T(D.aWo)
return A.h(null,v)}})
return A.i($async$RC,v)},
Gt(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gt=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(t.d.length>=6){t.c.L(x.q).f.T(D.aWj)
w=1
break}s=t.a
r=s.w
w=B.a.i(r).length===0?3:4
break
case 3:w=5
return A.b(C.ahW(s.c,s.d),$async$Gt)
case 5:q=e
w=6
return A.b(t.lm(),$async$Gt)
case 6:w=q!=null&&t.c!=null?7:8
break
case 7:w=9
return A.b(t.RC(0,B.d.fb(t.d,new C.diO(q))),$async$Gt)
case 9:case 8:w=1
break
case 4:p=t.c
p.toString
o=s.c
n=s.d
w=10
return A.b(C.Sl(p,s.f,r,n,o),$async$Gt)
case 10:m=e
w=11
return A.b(t.lm(),$async$Gt)
case 11:if(m&&t.c!=null)t.c.L(x.q).f.T(D.aWo)
case 1:return A.h(u,v)}})
return A.i($async$Gt,v)},
R0(d,e){return this.ctL(0,e)},
ctL(d,e){var w=0,v=A.j(x.H),u,t=this,s
var $async$R0=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.diN(t,e),s,null,!0,!0,x.y),$async$R0)
case 3:if(g!==!0){w=1
break}s=t.a
w=4
return A.b(C.a4x(s.c,s.d,e.a),$async$R0)
case 4:w=5
return A.b(t.lm(),$async$R0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$R0,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.e&&o.d.length<6,l=x.p,k=A.a([],l)
for(w=o.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)k.push(o.bGW(w[u]))
if(m){t=6-o.d.length
w=A.p(18)
v=B.c.j(0.05)
s=A.M(E.kk.j(0.6),B.r,1.6)
r=t===1?"space":"spaces"
k.push(A.ay(n,new A.h5(0.7142857142857143,A.r(n,A.x(A.a([D.dQ6,B.ad,D.eEI,B.at,A.c(""+t+" "+r+" left",n,n,n,n,n,n,A.n(n,n,D.kK.j(0.65),n,n,n,n,n,n,n,n,11.5,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],l),B.m,n,B.bd,B.j,0,B.p),B.f,n,n,new A.q(v,n,s,w,n,n,B.o),n,n,n,n,n,n,n,n),n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,o.gcKv(),n,n,n,n,n,n,!1,B.a3))}w=A.p(22)
v=A.M(E.kk.j(0.85),B.r,1.6)
s=A.ay(n,A.r(n,D.c42,B.f,n,n,new A.q(B.w.j(0.3),n,A.M(E.kk.j(0.6),B.r,1),n,n,n,B.a7),n,32,n,n,n,n,n,32),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.diP(d),n,n,n,n,n,n,!1,B.a3)
r=A.p(14)
q=B.w.j(0.3)
p=A.M(E.kk.j(0.5),B.r,1)
w=A.r(n,A.B(A.a([s,B.bb,D.bMg,A.r(n,A.c(""+o.d.length+" of 6",n,n,n,n,n,n,D.fHb,n,n,n),B.f,n,n,new A.q(q,n,p,r,n,n,B.o),n,n,n,n,B.hw,n,n,n)],l),B.m,n,B.e,B.j,0,n,n),B.f,n,n,new A.q(n,n,v,w,n,D.c9I,B.o),n,n,n,Ag.OX,D.bEe,n,n,n)
if(o.e)k=D.agw
else k=k.length===0?D.beW:A.ch(new C.diQ(k))
return A.cc(n,D.a_j,new A.an(B.a0,n,B.b_,B.t,A.a([D.aSl,A.bo(!0,A.x(A.a([w,A.E(k,1)],l),B.m,n,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],l),n),n,!1,!1,n,n)},
bGW(d){var w,v,u=this,t=null,s=u.bb8(d),r=d.c,q=x.p,p=A.a([A.bS(0,new A.dy(B.dP,B.A,B.f,new A.a6(300,420,new C.a_g(d.b,s,r,t),t),t),0,0,0)],q)
if(u.a.e)p.push(A.ao(t,A.ay(t,A.r(t,D.c3j,B.f,t,t,new A.q(B.w.j(0.55),t,A.M(B.aY,B.r,1),t,t,t,B.a7),t,28,t,t,t,t,t,28),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.diH(u,d),t,t,t,t,t,t,!1,B.a3),t,t,t,6,6,t))
w=A.c(s,t,1,B.a2,t,t,t,D.fGP,t,t,t)
v=r===1?"page":"pages"
return A.ay(t,A.x(A.a([new A.h5(0.7142857142857143,new A.an(B.a0,t,B.ac,B.t,p,t),t),B.Q,w,A.c(""+r+" "+v,t,t,t,t,t,t,A.n(t,t,D.kK.j(0.6),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],q),B.m,t,B.e,B.j,0,B.p),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.diI(u,d),t,t,t,t,t,t,!1,B.a3)}}
C.KW.prototype={}
C.a_g.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.d.dz(D.A6,new C.cQ0(m),new C.cQ1()),j=m.c,i=D.E8.h(0,j.e),h=A.b1(i==null?4293444714:i)
i=j.r
if(i==="top")w=B.e
else w=i==="bottom"?B.nZ:B.bd
v=new C.cQ2(h)
i=A.a([new A.ad(0,B.I,B.w.j(0.6),D.eBr,28)],x.V)
u=x.p
t=A.a([A.bS(0,A.b4(l,l,l,new C.beK(j.x,h,l),B.aw),0,0,0),A.ao(0,A.r(l,l,B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.45),B.L],x.O),l,l),B.o),l,l,l,l,l,l,l,l),l,l,0,l,0,26)],u)
for(s=0;s<6;++s){r=new A.aL(3,3)
t.push(new A.cS(8,40+s*46,l,l,l,l,A.r(l,l,B.f,l,l,new A.q(h.j(0.7),l,l,new A.bb(r,r,r,r),l,l,B.o),l,22,l,l,l,l,l,6),l))}r=j.w
if(r==="double")B.d.u(t,A.a([v.$4(D.aoq,8,0.85,2.2),v.$4(D.bJb,5,0.45,1)],u))
else if(r==="single")t.push(v.$4(D.aoq,8,0.85,2.4))
else if(r==="corners")t.push(A.bS(0,new A.C(D.bJ7,A.b4(l,l,l,new C.beB(h,l),B.aw),l),0,0,0))
r=A.W(D.aDu[B.n.D(j.d,0,11)],h.j(0.95),l,l,l,44)
q=A.c(m.d,l,4,B.a2,l,l,l,A.n(l,l,h,l,l,l,l,l,l,l,l,j.f,l,l,B.u,l,1.2,!0,l,0.5,l,l,l,D.aAF,l,l),B.K,l,l)
p=A.r(l,l,B.f,h.j(0.7),l,l,l,2,l,l,l,l,l,90)
o=B.a.i(j.c)
if(!(o.length!==0)){o=m.e
if(o===0)o="A family story"
else{n=o===1?"page":"pages"
n=""+o+" "+n+" of our story"
o=n}}o=A.a([r,B.ay,q,B.ad,p,B.ad,A.c(o,l,l,l,l,l,l,A.n(l,l,h.j(0.85),l,l,l,l,l,l,l,l,14,B.cJ,l,l,l,l,!0,l,l,l,l,l,l,l,l),B.K,l,l)],u)
r=B.a.i(j.y)
if(r.length!==0)B.d.u(o,A.a([B.aO,A.c(r,l,2,B.a2,l,l,l,A.n(l,l,h.j(0.9),l,l,l,l,l,l,l,l,13,l,l,B.F,l,l,!0,l,1.2,l,l,l,l,l,l),B.K,l,l)],u))
t.push(A.bS(0,new A.C(D.bJE,A.x(o,B.m,l,w,B.j,0,B.p),l),0,0,0))
if(j.z)t.push(A.ao(l,A.b4(l,l,l,new C.aJc(l),D.fwx),l,l,l,46,0,l))
return A.r(l,A.bB(D.af5,new A.an(B.a0,l,B.ac,B.t,t,l),B.ap),B.f,l,l,new A.q(l,l,l,D.af5,i,new A.ab(B.aC,B.aG,B.x,k.c,l,l),B.o),l,l,l,l,l,l,l,l)}}
C.beK.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=new A.e5()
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
aF(d){return d.b!==this.b||!d.c.B(0,this.c)}}
C.beB.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.T(),j=A.L(),i=this.b
j.r=i.j(0.9).gp(0)
j.b=B.ab
j.c=2.4
j.d=B.bF
for(w=e.a,v=e.b,v=[D.fiZ,new A.aY([w,0,-1,1]),new A.aY([0,v,1,-1]),new A.aY([w,v,-1,-1])],w=v.length,u=x.v,k=k.r,t=0;t<w;++t){s=v[t].a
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
aF(d){return!d.b.B(0,this.b)}}
C.uX.prototype={}
C.a_C.prototype={
S(){return new C.beI()}}
C.beI.prototype={
goQ(){var w=this.d
return w===$?this.d=this.a.c:w},
gzG(d){var w,v=this.e
if(v===$){w=this.a.c
v=this.e=new A.aw(new A.bh(w.b,B.b6,B.aN),$.aA())}return v},
gaDB(){var w,v=this.f
if(v===$){w=this.a.c
v=this.f=new A.aw(new A.bh(w.c,B.b6,B.aN),$.aA())}return v},
gatm(){var w,v=this.r
if(v===$){w=this.a.c
v=this.r=new A.aw(new A.bh(w.y,B.b6,B.aN),$.aA())}return v},
t(){var w=this,v=w.gzG(0),u=v.W$=$.aA()
v.V$=0
v=w.gaDB()
v.W$=u
v.V$=0
v=w.gatm()
v.W$=u
v.V$=0
w.a4()},
atY(d,e,f,g){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=d.length,v=0;v<w;++v){u=d[v]
t=g.h(0,u)
r.push(A.iS(s,s,s,s,A.c(t==null?u:t,s,s,s,s,s,s,s,s,s,s),s,new C.d93(this,f,u),e===u,s,s,s,s))}return A.bY(B.bE,r,B.bp,s,6,8)},
azC(d){var w=null,v=B.c.j(0.07)
return A.bC(w,new A.b7(4,A.p(14),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,v,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.n9,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
C(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.goQ(),a0=f.gzG(0),a1=a0.a.a,a2=f.gaDB(),a3=a2.a.a,a4=f.gatm(),a5=d.bfQ(a4.a.a,a3,a1)
a1=x.w
a3=A.aH(a6,e,a1).w
a1=A.aH(a6,e,a1).w
d=B.a.i(a5.b)
if(d.length===0)d=f.a.d
d=A.at(new A.a6(190,260,new A.dy(B.dP,B.A,B.f,new A.a6(270,370,new C.a_g(a5,d,f.a.e,e),e),e),e),e,e,e)
a0=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a0,e,e,e,e,e,2,f.azC("Title on the cover"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9s(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
a2=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a2,e,e,e,e,e,2,f.azC("Small line under it (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9t(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
w=x.p
v=A.a([],w)
for(u=0;u<8;++u){t=D.A6[u]
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
q=t.a
p=s.a===q?B.c:B.aY
q=r.a===q
o=new A.az(p,q?3:1,B.r,-1)
p=A.r(e,e,B.f,e,e,new A.q(e,e,new A.bE(o,o,o,o),e,e,new A.ab(B.aC,B.aG,B.x,t.c,e,e),B.a7),e,46,e,e,e,e,e,46)
q=q?B.c:B.aF
v.push(A.ay(e,A.x(A.a([p,B.cT,A.c(t.b,e,e,e,e,e,e,new A.I(!0,q,e,e,e,e,10.5,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9u(f,t),e,e,e,e,e,e,!1,B.a3))}v=A.bY(B.bE,v,B.bp,e,10,10)
q=A.a([],w)
for(n=0;n<12;++n){s=f.d
p=(s===$?f.d=f.a.c:s).d===n?B.b2.j(0.35):B.c.j(0.07)
m=new A.aL(14,14)
s=f.d
o=new A.az((s===$?f.d=f.a.c:s).d===n?B.eW:B.L,2,B.r,-1)
q.push(A.ay(e,A.r(e,A.W(D.aDu[n],B.c,e,e,e,24),B.f,e,e,new A.q(p,e,new A.bE(o,o,o,o),new A.bb(m,m,m,m),e,e,B.o),e,46,e,e,e,e,e,46),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9v(f,n),e,e,e,e,e,e,!1,B.a3))}q=A.bY(B.bE,q,B.bp,e,8,8)
a4=A.aQ(e,B.M,!1,e,!0,B.t,e,A.aR(),a4,e,e,e,e,e,2,f.azC("Author or family name line (optional)"),B.y,!0,e,!0,e,!1,e,B.am,e,e,e,e,e,e,e,e,e,1,e,e,!1,"\u2022",e,new C.d9w(f),e,e,e,!1,e,e,!1,e,!0,e,B.ag,e,e,e,e,e,e,e,e,e,e,e,B.dp,!0,B.a8,e,B.as,e,e,e,e)
p=A.c("LETTERING COLOUR",e,e,e,e,e,e,N.vW,e,e,e)
m=A.a([],w)
for(l=D.E8.gdS(D.E8),l=l.gad(l);l.A();){k=l.gN(l)
j=A.b1(k.b)
s=f.d
if(s===$){s=f.d=f.a.c
r=s}else r=s
i=k.a
h=s.e===i?B.eW:B.aY
g=r.e===i
o=new A.az(h,g?3:1,B.r,-1)
j=A.r(e,e,B.f,e,e,new A.q(j,e,new A.bE(o,o,o,o),e,e,e,B.a7),e,34,e,e,e,e,e,34)
h=g?B.c:B.aF
m.push(A.ay(e,A.x(A.a([j,B.bD,A.c(i,e,e,e,e,e,e,new A.I(!0,h,e,e,e,e,10,B.P,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e)],w),B.m,e,B.e,B.O,0,B.p),B.y,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.d9x(f,k),e,e,e,e,e,e,!1,B.a3))}m=A.bY(B.bE,m,B.bp,e,8,10)
l=A.c("TITLE SIZE",e,e,e,e,e,e,N.vW,e,e,e)
k=f.goQ()
return new A.C(new A.R(0,0,0,a3.f.d),A.bo(!0,new A.cV(new A.b_(0,1/0,0,a1.a.b*0.92),A.cj(A.a([D.haL,B.ad,d,B.aO,a0,B.Y,a2,B.ay,D.hgJ,B.Q,v,B.ay,D.haT,B.Q,q,B.ay,a4,B.ay,p,B.Q,m,B.ay,l,A.lz(e,9,e,""+B.h.R(f.goQ().f),36,18,e,new C.d9y(f),k.f),A.c("WHERE THE WORDS SIT",e,e,e,e,e,e,N.vW,e,e,e),B.ak,f.atY(D.a7l,f.goQ().r,new C.d9z(f),D.dJP),B.ad,A.c("BORDER",e,e,e,e,e,e,N.vW,e,e,e),B.ak,f.atY(D.a6D,f.goQ().w,new C.d9A(f),D.dJV),B.ad,A.c("COVER MATERIAL",e,e,e,e,e,e,N.vW,e,e,e),B.ak,f.atY(D.a6z,f.goQ().x,new C.d9C(f),D.dLz),B.ak,A.j7(e,B.b2,e,B.ae,e,new C.d9D(f),e,e,e,D.h5f,f.goQ().z),B.bI,A.bR(D.h9s,e,new C.d9E(f,a6),A.br(B.b2,e,e,e,e,B.p0,e,e,new A.bc(A.p(16),B.a1),e,e,e))],w),e,e,Q.anQ,e,e,B.ah,!0),e),!0,!1,B.ae,!0,!0),e)}}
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
u.san(D.cam.aB(0,new A.a1(0,0,0+w,0+v)))
d.ae(t,u)},
aF(d){return!1}}
C.bk7.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a5.a,a1=a5.b,a2=0+a0,a3=0+a1
$.T()
w=A.L()
w.san(D.c9u.aB(0,new A.a1(0,0,a2,a3)))
a4.aE(new A.a1(0,0,a2,a3),w)
v=B.h.cA(a1/112)
u=new A.e5()
u.d_(4)
for(w=x.O,t=a4.c,s=0;s<v;){++s
r=s*112
for(q=r-14,p=q+2,o=-r,n=6;n<a0;){m=14+u.ah()*20
l=56+u.ah()*40
k=D.dcn[u.aL(9)]
j=u.aL(14)
J.bq(t.save())
if(j===0){j=n+m
t.translate(j,r)
t.rotate(-10.313240312354818,0,0)
t.translate(-j,o)}j=r-l
i=new A.a1(n,j,n+m,j+l)
h=A.bv(i,B.hp)
g=new A.ar(B.U,B.T,B.W,B.X,B.V)
f=A.ap(k,B.c,0.12)
f.toString
e=A.ap(k,B.w,0.45)
e.toString
g.san(new A.ab(B.a5,B.a9,B.x,A.a([f,k,e],w),d,d).aB(0,i))
a4.ap(h,g)
g=n+2
j+=10
h=g+(m-4)
e=new A.ar(B.U,B.T,B.W,B.X,B.V)
e.r=E.kk.j(0.55).gp(0)
a4.aE(new A.a1(g,j,h,j+2),e)
e=new A.ar(B.U,B.T,B.W,B.X,B.V)
e.r=E.kk.j(0.4).gp(0)
a4.aE(new A.a1(g,q,h,p),e)
t.restore()
j=u.aL(9)===0?18:0
n+=m+1+j}q=r+10
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.san(D.c8P.aB(0,new A.a1(0,r,a2,q)))
a4.aE(new A.a1(0,r,a2,q),p)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.w.j(0.5).gp(0)
p.y=B.kS
a4.aE(new A.a1(0,q,a2,q+14),p)}t=A.L()
t.r=D.biK.j(0.72).gp(0)
a4.aE(new A.a1(0,0,a2,a3),t)
t=a0*0.5
a1*=0.36
a0*=0.95
a3=A.L()
a3.san(new A.c_(B.A,0.5,B.x,d,0,A.a([D.br7.j(0.22),B.L],w),d,d).aB(0,A.c0(new A.k(t,a1),a0)))
a4.O(new A.k(t,a1),a0,a3)},
aF(d){return!1}}
C.bcW.prototype={
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.c,m=B.a.i(n.c),l=A.ag("[ \t]{2,}",!0,!1,!1,!1),k=A.aF(m,l," ")
m=x.p
l=A.a([],m)
for(w=3;w>=1;--w){v=-w
l.push(new A.cS(14,w*2,v*2.2,v*2,o,o,new A.bQ(new A.q(A.ap(D.kK,D.bwh,w/4),o,new A.bE(B.a1,new A.az(B.w.j(0.12),1,B.r,-1),B.a1,B.a1),B.MA,o,o,B.o),B.bl,o,o),o))}v=x.V
u=A.a([new A.ad(0,B.I,B.w.j(0.35),B.aNP,8)],v)
t=A.a([],m)
for(w=0;w<5;++w){s=new A.aL(2,2)
t.push(A.r(o,o,B.f,o,o,new A.q(E.kk.j(0.6),o,o,new A.bb(s,s,s,s),o,o,B.o),o,14,o,o,o,o,o,3))}u=A.r(o,A.x(t,B.m,o,B.tz,B.j,0,B.p),B.f,o,o,new A.q(o,o,o,D.b7g,u,D.cak,B.o),o,o,o,o,o,o,o,14)
v=A.a([new A.ad(0,B.I,B.w.j(0.4),B.e_,18)],v)
t=A.ao(o,A.b4(o,o,o,new C.aJc(o),D.fws),o,o,o,26,-2,o)
s=A.a([],m)
r=p.z
q=B.a.i(r)
if(q.length!==0)s.push(new C.aX5(p.y,r,L.j0,o))
r=n.d
q=p.x
if(p.f)n=A.x(A.a([A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.r,o,o,o,o,o,2,A.bC(o,B.f2,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Page title",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fVo,!0,B.a8,o,B.as,o,o,o,o),A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.45),o,o,o,o,o,o,o,o,11,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Y,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),p.w,o,o,o,o,o,2,A.bC(o,B.f2,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,L.j0.j(0.35),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Write your family story here\u2026",o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.y,!0,o,!0,o,!0,o,B.am,o,o,o,o,o,o,o,o,o,o,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,D.fM6,!0,B.a8,B.B_,B.as,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,B.p)
else{n=A.a([A.c(n.b,o,o,o,o,o,o,D.fVi,o,o,o),B.at,A.c(q.$1(r),o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,11,B.cJ,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.Q,A.B(A.a([A.E(A.r(o,o,B.f,D.Gw.j(0.35),o,o,o,1,o,o,o,o,o,o),1),new A.C(B.fF,A.c("\u2766",o,o,o,o,o,o,A.n(o,o,D.Gw.j(0.7),o,o,o,o,o,o,o,o,16,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),A.E(A.r(o,o,B.f,D.Gw.j(0.35),o,o,o,1,o,o,o,o,o,o),1)],m),B.m,o,B.e,B.j,0,o,o),B.ay],m)
if(k.length===0)n.push(A.c("This page is blank. Tap the pencil to write.",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.4),o,o,o,o,o,o,o,o,16,o,o,o,o,1.7,!0,o,o,o,o,o,o,o,o),o,o,o))
else n.push(A.KA(A.cY(A.a([A.cY(o,o,o,o,o,o,o,o,o,D.fPm,B.a.av(k,0,1)),A.cY(o,o,o,o,o,o,o,o,o,o,B.a.aZ(k,1))],x.R),o,o,o,o,o,o,o,o,o,o),o,o,A.n(o,o,L.j0.j(0.93),o,o,o,o,o,o,o,o,16.5,o,o,o,o,1.72,!0,o,o,o,o,o,o,o,o),o))
n=A.cf(A.x(n,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,o,o,o,B.ah)}s.push(A.E(n,1))
s.push(new A.C(B.hg,A.c("\u2014 "+p.d+" \u2014",o,o,o,o,o,o,A.n(o,o,L.j0.j(0.5),o,o,o,o,o,o,o,o,12,o,o,o,o,o,!0,o,1,o,o,o,o,o,o),B.K,o,o),o))
l.push(A.B(A.a([u,A.E(A.r(o,A.bB(B.MA,new A.an(B.a0,o,B.ac,B.t,A.a([t,new A.C(D.bIG,A.x(s,B.al,o,B.e,B.j,0,B.p),o),A.ao(0,new A.bQ(new A.q(o,o,o,o,o,new A.ab(B.a5,B.a9,B.x,A.a([B.w.j(0.16),B.L],x.O),o,o),B.o),B.bl,o,o),o,o,0,o,0,22)],m),o),B.ap),B.f,o,o,new A.q(o,o,o,B.MA,v,D.caP,B.o),o,o,o,o,o,o,o,o),1)],m),B.al,o,B.e,B.j,0,o,o))
return new A.an(B.a0,o,B.ac,B.t,l,o)}}
C.amE.prototype={
S(){return new C.amF(new A.eC(0,$.aA()),new C.bU5(),new C.amX(),D.hVT,null,null)},
gd3(){return this.d}}
C.a2l.prototype={
a8(){return"_Step."+this.b}}
C.amF.prototype={
gDk(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,6,w.e,!1)
u.d!==$&&A.bD()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nj(v.a.c)
v.e!==$&&A.bD()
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
w.bwz()},
a3m(d){var w=this,v=w.y
if(v!=null)v.a5(0)
w.db=d
w.dx=0
w.r.c=!0
w.y=A.dD(E.a0Y,new C.bSl(w))},
bsX(){var w,v=this
if(v.dx>=v.db.length)return
w=v.y
if(w!=null)w.a5(0)
v.l(new C.bSu(v))},
aeu(d){var w=this.r
w.a=d
w.e=this.f.a
w.w=this.cy},
bsP(){return this.baG()},
baG(){var w=this,v=w.gDk()[w.as],u=v.e
u=u.length!==0?u:v.d
w.l(new C.bSm(w))
w.a3m(u)
v=w.z
if(v!=null)v.a5(0)
w.z=A.cG(B.pw,new C.bSn(w))},
cLE(){var w=this
w.l(new C.bSq(w))
w.a3m(w.gDk()[w.as].a)},
LR(d){var w,v,u,t,s,r,q,p=this
if(p.Q!==D.aea)return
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
t.r=s.a+1.5}q=new A.e5()
q.d_(v*7+d)
p.l(new C.bSp(p,d,u,q))
p.a3m(u?D.dtF[q.aL(4)]+" "+w[p.as].d:D.dpW[q.aL(3)]+" "+w[p.as].d)},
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
t.baG()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w=this,v=null,u=w.f,t=x.p
return A.cc(v,D.Zj,new A.an(B.a0,v,B.ac,B.t,A.a([A.bS(0,new A.dS(A.b4(v,v,v,new C.aXa(u,w.r,w.w,u),B.aw),v),0,0,0),A.bo(!0,A.x(A.a([w.ccc(0),B.b7,w.bRO()],t),B.m,v,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0)],t),v),v,!1,!1,v,v)},
ccc(d){var w,v,u,t=this,s=null,r=A.aK(s,s,s,s,Ae.a4D,s,s,s,new C.bSo(t),s,s,s,s,s,s),q=x.p,p=A.a([],q)
for(w=0;w<t.gDk().length;++w){v=t.as
if(w<v||t.Q===D.b3A)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,D.bE_,s,s,s,22))}p=A.E(A.x(A.a([D.h26,A.B(p,B.m,s,B.e,B.j,0,s,s)],q),B.B,s,B.e,B.j,0,B.p),1)
v=A.p(14)
u=A.M(B.fB,B.r,1)
return new A.C(D.bJP,A.B(A.a([r,p,A.r(s,A.c("\ud83d\udd25 "+B.h.R(t.cy*100)+"%",s,s,s,s,s,s,B.kd,s,s,s),B.f,s,s,new A.q(B.b9,s,u,v,s,s,B.o),s,s,s,s,B.hw,s,s,s)],q),B.m,s,B.e,B.j,0,s,s),s)},
bRO(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gho(0).gA0()
if(h==null)w=1
else w=h.c===D.oB?0:1
v=j.dx
u=j.db
t=D.qB.j(0.96)
s=A.p(22)
r=A.M(B.cU,B.r,3)
q=A.b4(i,i,i,new C.bpD(w,i),B.aw)
p=A.c(j.Q===D.aea?j.gUt()+" asks":"Elder "+j.gUt(),i,i,i,i,i,i,D.aXC,i,i,i)
o=j.db
o=B.a.av(o,0,Math.min(j.dx,o.length))
n=x.p
o=A.ay(B.c2,A.B(A.a([new A.a6(62,62,q,i),B.ar,A.E(A.x(A.a([p,B.bD,A.c(o+(v<u.length?"\u258d":""),i,i,i,i,i,i,D.aXQ,i,i,i)],n),B.B,i,B.e,B.j,0,B.p),1)],n),B.B,i,B.e,B.j,0,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,j.gbsW(),i,i,i,i,i,i,!1,B.a3)
switch(j.Q.a){case 0:v=A.at(j.aaL("Sit down by the fire",j.gbsO()),i,i,i)
break
case 1:v=A.at(j.aaL("Ask me, Elder",j.gcLD()),i,i,i)
break
case 2:v=A.a([],n)
for(m=0;u=j.gDk()[j.as].b,m<u.length;++m){q=new A.aL(14,14)
l=new A.az(D.lz,2.5,B.r,-1)
v.push(A.ay(i,A.r(i,A.c(u[m],i,i,i,i,i,i,D.aXM,B.K,i,i),B.f,i,D.afK,new A.q(D.ale,i,new A.bE(l,l,l,l),new A.bb(q,q,q,q),i,i,B.o),i,i,i,i,B.wL,i,i,i),B.y,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new C.bSi(j,m),i,i,i,i,i,i,!1,B.a3))}v=A.bY(B.bE,v,B.bp,i,8,8)
break
case 3:v=j.fr
u=v?B.ku:At.arD
u=A.W(u,v?B.eP:D.lz,i,i,i,i)
q=v?"The fire grows!":"Listen and learn."
q=A.E(A.c(q,i,i,i,i,i,i,A.n(i,i,v?B.eP:D.lz,i,i,i,i,i,i,i,i,i,i,i,B.u,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),1)
v=j.as+1>=j.gDk().length?"Finish":"Next story"
v=A.B(A.a([u,B.aa,q,j.aaL(v,j.gqC(j))],n),B.m,i,B.e,B.j,0,i,i)
break
case 4:v=A.a([A.c(""+j.at+" of "+j.gDk().length+" right  \xb7  +"+j.CW+" \u2b50",i,i,i,i,i,i,D.aY4,i,i,i)],n)
u=j.cx
if(u>0){u=C.aRs(u)
q=C.aRs(j.cx)
p=j.cx
k=j.dy?" \xb7 \ud83c\udfc6 new record!":""
v.push(A.c(u.b+" "+q.a+" \xb7 "+p+" stars"+k,i,i,i,i,i,i,D.acC,i,i,i))}v.push(B.Q)
v.push(j.aaL("Back to the games",new C.bSj(j)))
v=A.x(v,B.m,i,B.e,B.j,0,B.p)
break
default:v=i}return A.r(i,A.x(A.a([o,B.Y,v],n),B.B,i,B.e,B.O,0,B.p),B.f,i,i,new A.q(t,i,r,s,D.aF1,i,B.o),i,i,i,B.CA,B.bg,i,i,i)},
aaL(d,e){var w=null,v=A.p(16),u=A.M(B.cU,B.r,2)
return A.ay(w,A.r(w,A.c(d,w,w,w,w,w,w,A5.Wx,w,w,w),B.f,w,w,new A.q(D.lz,w,u,v,w,w,B.o),w,w,w,w,D.bHz,w,w,w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,!1,B.a3)}}
C.bpD.prototype={
a2(d,e){P.hk4(d,e.ek(B.J),e.gdi()*0.45,this.b,0,0.4)},
aF(d){return d.b!==this.b}}
C.aCf.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bU5.prototype={}
C.tq.prototype={}
C.bpE.prototype={}
C.amX.prototype={
Nd(d){var w,v=this
if(v.a==null||!J.z(v.b,d)){w=v.a
if(w!=null)w.t()
v.a=C.igH(d)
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
l.cB7(d,j)
l.bQn(d,j)
l.cJp(d,j,i)
s=0.8+0.2*Math.sin(j*8)*Math.sin(j*3.7)+i.w*0.4
J.bq(t.save())
t.translate(225,580)
d.nT(0,1,0.42)
r=240*(0.6+0.5*i.w)
$.T()
q=A.L()
p=x.O
o=x.n
q.san(A.wk(B.J,r,A.a([D.buZ.j(0.55*s),F.Oe.j(0.2*s),B.L],p),A.a([0,0.5,1],o),B.x,k,k,0))
d.O(B.J,r,q)
t.restore()
n=A.a([new A.y(528,new C.bTY(l,d,j,i)),new A.y(540,new C.bTZ(l,d,j,i)),new A.y(546,new C.bU_(l,d,j,i)),new A.y(574,new C.bU0(l,d,j,i)),new A.y(612,new C.bU1(l,d,j,i)),new A.y(650,new C.bU2(l,d,j,i)),new A.y(656,new C.bU3(l,d,j,i))],x.E)
B.d.b_(n,new C.bU4())
for(m=0;m<7;++m)n[m].b.$0()
l.bHe(d,j,i)
l.bTZ(d,j)
t.restore()
$.T()
t=A.L()
t.san(A.wk(new A.k(w/2,v*0.6),e.gaoL()*0.75,A.a([B.L,D.biD],p),A.a([0.55,1],o),B.x,k,k,0))
d.aE(new A.a1(0,0,0+w,0+v),t)},
aF(d){return d.c!==this.c||d.d!==this.d},
cB7(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=new A.e5()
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
d.ag(p,p.aG(0,D.eAZ),C.iN(B.c.j((1-q)*0.9),1.6))}for(v=e*0.035,u=e*9,t=x.v,o=0;o<3;++o){n=B.h.F(v+o*0.05,1)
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
s.r=D.bll.gp(0)
s.d=B.bF
s.e=B.dL
d.ae(l,s)}},
bQn(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=0.75+0.25*Math.sin(e*9)*Math.sin(e*5.3)
for(w=e*0.12,v=0.78*g,u=0.7*g,t=0;t<3;++t){s=D.aC_[t]
r=s.a
q=s.c
p=r+q*0.1
o=s.b
n=s.d
m=o-n*0.38
l=A.bX(new A.k(p,m),n*0.74,q*0.5)
k=Am.yN.j(v)
$.T()
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=k.gp(0)
d.c3(l,j)
q=A.bX(new A.k(p+0,m+n*0.1),n*0.4,q*0.28)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.wl.j(u).gp(0)
d.c3(q,m)
for(q=r*0.01,n=o-n-s.e*0.9,i=0;i<5;++i){h=B.h.F(w+i/5+q,1)
p=Math.sin(h*6+i)
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=D.aiD.j(0.16*(1-h)).gp(0)
d.O(new A.k(r+p*6+h*18,n-h*70),4+h*12,o)}}},
cJp(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
C.bEk(d,D.eAV,0.9,e,D.hPM,!1,!1,D.b3x,1,!1)
w=$.T().r
v=x.v
u=new A.aG(w,B.ai,g,g,A.a([],v))
u.E(new A.b0(52,470))
u.E(new A.aq(50,486))
u.E(new A.aq(66,486))
u.E(new A.aq(64,470))
u.E(new A.by())
t=A.L()
t.r=D.akv.gp(0)
d.ae(u,t)
C.bEk(d,D.eAX,0.95,e,D.hPA,!1,!1,D.b3y,1,!0)
t=new A.aG(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(417,510))
t.E(new A.cs(431,532,445,510))
t.E(new A.aq(441,548))
t.E(new A.cs(431,553,421,548))
t.E(new A.by())
u=A.L()
u.r=F.Gd.gp(0)
d.ae(t,u)
u=A.bX(D.eAW,8,28)
t=A.L()
t.r=D.bxo.gp(0)
d.c3(u,t)
C.bEk(d,new A.k(-30+B.h.F(e/26,1)*510,492),0.82,e,D.hPO,!0,!1,D.Y5,1,!1)
t=B.h.F(e/11,1)*3.141592653589793*2
s=150+Math.sin(t)*110
r=507+Math.cos(t)*7
q=Math.cos(t)>=0?1:-1
d.c3(A.bX(new A.k(s+q*16,r-6),16,11),C.iN(D.akm,1.8))
u=q<0
C.bEk(d,new A.k(s-q*6,r),0.62,e,D.hPR,!1,u,D.Y5,2.2,!1)
C.bEk(d,new A.k(s-q*32,r+4),0.58,e+1,D.hPI,!1,u,D.Y5,2.2,!1)
this.bWD(d,D.eAA,e)
for(u=e*0.5,t=e*4,p=0;p<3;++p){o=88+p*17+Math.sin(u+p)*6
n=520+B.n.F(p,2)*6
m=Math.max(0,Math.sin(t+p*2))*4
l=A.bX(new A.k(o,n),8,11)
k=p===1
j=k?D.aki:D.akV
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=j.gp(0)
d.c3(l,i)
l=k?D.aki:D.akV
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
u=A.bX(D.a9A,15+Math.sin(e*2)*0.8,40)
t=A.L()
t.r=D.aj0.gp(0)
d.c3(u,t)
u=A.bX(D.a9A.Z(0,new A.k(-14,h?-9:-2)),12,15)
t=A.L()
t.r=D.bnu.gp(0)
d.c3(u,t)
t=new A.aG(w,B.ai,g,g,A.a([],v))
t.E(new A.b0(130,592-(h?16:6)))
t.E(new A.aq(134,592-(h?22:9)))
t.E(new A.aq(138,592-(h?16:6)))
t.E(new A.by())
u=A.L()
u.r=D.bnF.gp(0)
d.ae(t,u)
u=D.a9A.Z(0,new A.k(-17,h?-9:-2))
t=A.L()
t.r=B.ie.gp(0)
d.O(u,1.1,t)
v=new A.aG(w,B.ai,g,g,A.a([],v))
v.E(new A.b0(168,590))
w=Math.sin(e*8)
v.E(new A.cs(180,588+w*(h?6:0),178,595))
d.ae(v,C.iN(D.aj0,3.5))},
bWD(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=Math.max(0,Math.sin(f*0.6))*9,k=e.Z(0,new A.k(Math.sin(f*0.25)*10,0))
for(w=[-9,-4,6,11],v=w.length,u=k.a,t=k.b,s=t+3,r=f*2,q=t+16,p=0;p<v;++p){o=w[p]
n=Math.sin(r+o)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.b=B.ab
m.c=2
m.r=D.Zw.gp(0)
m.d=B.bF
m.e=B.dL
d.ag(new A.k(u+o,s),new A.k(u+(o+n*1.5),q),m)}w=A.bX(k,17,32)
v=$.T()
r=A.L()
r.r=D.Gb.gp(0)
d.c3(w,r)
r=A.bX(k.Z(0,D.eA0),7,26)
w=A.ap(D.Gb,B.w,0.12)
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
s.r=D.Gb.gp(0)
d.ae(v,s)
s=A.bX(k.Z(0,new A.k(24,-7+l)),9,12)
v=A.L()
v.r=D.Gb.gp(0)
d.c3(s,v)
v=-11+l
d.ag(k.Z(0,new A.k(22,v)),k.Z(0,new A.k(21,-17+l)),C.iN(D.Zw,1.6))
d.ag(k.Z(0,new A.k(26,v)),k.Z(0,new A.k(28,-16+l)),C.iN(D.Zw,1.6))
v=k.Z(0,new A.k(26,-8+l))
s=A.L()
s.r=B.w.gp(0)
d.O(v,0.9,s)
d.ag(k.Z(0,new A.k(26,-3+l)),k.Z(0,new A.k(26,1+l)),C.iN(D.bqp,1.4))
d.ag(k.Z(0,D.eCW),k.Z(0,new A.k(-19,-7+Math.sin(f*7)*2)),C.iN(D.Gb,2.4))},
bTX(a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
for(w=0;w<14;++w){v=w*3.141592653589793*2/14
u=Math.cos(v)
t=Math.sin(v)
if(Math.sin(v)<0){u=A.bX(new A.k(225+u*36,574+(t*13+6)),8,11)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bw_.gp(0)
a6.c3(u,t)}}u=A.bX(D.a9C.Z(0,B.cH),17,52)
$.T()
t=A.L()
t.r=D.bib.gp(0)
a6.c3(u,t)
t=A.bX(D.a9C.Z(0,B.cH),12,44)
u=D.blK.j(0.6+0.3*Math.sin(a7*6))
s=A.L()
s.r=u.gp(0)
a6.c3(t,s)
for(r=0;r<3;++r){v=D.dpl[r]
u=225+Math.cos(v)*3
t=Math.cos(v)
s=Math.sin(v)
q=Math.cos(v)
p=Math.sin(v)
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=7
o.r=D.Go.gp(0)
o.d=B.bF
o.e=B.dL
a6.ag(new A.k(u+t*24,579+s*4),new A.k(u-q*24,579-p*4),o)
o=Math.cos(v)
p=Math.sin(v)
q=Math.cos(v)
s=Math.sin(v)
t=D.BS.j(0.6)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.b=B.ab
n.c=2
n.r=t.gp(0)
n.d=B.bF
n.e=B.dL
a6.ag(new A.k(u+o*24,579+(p*4-2)),new A.k(u-q*24,579-(s*4+2)),n)}m=46+80*a8.w
l=[D.feX,D.ffx,D.fgH,D.fh0,D.fgF]
for(u=a7*8,t=a7*15,s=a7*3.3,q=x.v,k=0;k<3;++k){j=[1,0.72,0.42][k]
i=[D.btl,D.bpK,D.bvp][k]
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
p=G.akU.j((1-a5)*0.9)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.r=p.gp(0)
a6.O(new A.k(225+t*(10+a5*26),564-a5*(110+80*s)),1.2+q*0.6,o)}for(u=a7*0.1,t=574-m,w=0;w<6;++w){a5=B.h.F(u+w/6,1)
s=Math.sin(a5*5+w)
q=D.aiD.j(0.1*(1-a5))
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=q.gp(0)
a6.O(new A.k(225+s*16+a5*12,t-a5*120),7+a5*20,p)}},
bTZ(d,e){var w,v,u,t,s,r,q,p,o,n
for(w=e*0.3,v=e*3,u=e*0.7,t=e*1.4,s=0;s<16;++s){r=B.h.F(s*83+Math.sin(w+s)*40+v,450)
q=420+B.n.F(s*37,300)+Math.sin(u+s*2)*26
p=Math.max(0,Math.sin(t+s*1.7))
o=D.bxz.j(0.18*p)
$.T()
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=o.gp(0)
d.O(new A.k(r,q),5,n)
n=new A.ar(B.U,B.T,B.W,B.X,B.V)
n.r=D.brc.j(0.9*p).gp(0)
d.O(new A.k(r,q),1.4,n)}},
c5I(d,e){switch(d){case 0:return e.b?D.hPC:D.b2K
case 1:return e.b?D.hPQ:D.b2I
case 2:return D.b2H
case 3:return D.b2G
case 4:return D.b2J
default:return D.b2L}},
aDP(d,e){return(0.2+0.8*Math.abs(Math.sin(d*10+e)))*(0.55+0.45*Math.sin(d*3.1+e*2))},
RU(d,e,f,g){var w,v=this,u=D.a6M[e],t=v.c5I(e,g),s=new C.bpE(),r=f-g.e,q=f<g.f,p=g.r,o=g.c,n=(Math.sin(f*1.3+e*7.1)+Math.sin(f*2.1+e*3.7)*0.6+Math.sin(f*0.7+e*11.3)*0.4)/2,m=D.a6M[e],l=e===0
m=B.h.D(((l?D.aNH:D.aNN).a-m.a.a)/160,-1,1)*0.8+n*0.25
s.y=m
s.z=l?0.35:-0.3+n*0.2
m=s.e=m*0.55
s.Q=D.a9I
s.as=D.EC
if(l){s.a=o?v.aDP(f,0):0
p=g.a
l=p===3&&g.d?0.7:0
w=p===4?0.8:0
s.b=0.3+l+w
s.c=p===2?0.5:0.1
s.f=n*0.05
if(o){s.r=Math.sin(f*4.2)*1.4
p=new A.k(46+Math.sin(f*3.1)*10,-64+Math.sin(f*4.3)*13)
s.as=p
s.Q=new A.k(-40+Math.sin(f*2.2+1)*4,-40+Math.sin(f*3.4)*6)}else p=D.EC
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
s.x=Math.max(0,Math.sin(p))*3}else if(g.a===3&&!g.d){s.as=D.eA8
s.e=m+Math.sin(r*5)*0.2*Math.max(0,1-r/2)
s.b=-0.2}}else{s.b=0.3+0.1*Math.sin(f*0.5+e)
s.w=2+(o?Math.sin(f*1.6+e)*1.6:0)
if(o)s.r=Math.max(0,Math.sin(f*1.9+e*2))*2.2
if(g.a===2){s.c=0.6
s.w=4
if(e===2)s.as=D.eBv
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
s.Q=D.eDS
s.as=D.aO_}if(e===2&&g.x!=null&&f<g.y){s.a=v.aDP(f,5)
s.b=0.4
s.as=new A.k(34+Math.sin(f*3)*6,-70+Math.sin(f*4)*8)}if(e===g.Q&&g.z!=null&&f<g.as){s.a=v.aDP(f,e*3)
s.b=0.5
s.c=0.4}}C.hDg(d,u.a,u.b*1.2,t,s,f,e,null)},
bHe(d,e,f){var w=new C.bTX(d),v=f.z
if(v!=null&&e<f.as)w.$2(f.Q,v)
v=f.x
if(v!=null&&e<f.y)w.$2(2,v)},
gd2(d){return this.c}}
C.agv.prototype={
a8(){return"_Stand."+this.b}}
C.aev.prototype={}
C.lL.prototype={}
C.bSH.prototype={
bBV(d){var w,v,u,t,s=A.S(x.N,x.P)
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
aNF(d){var w,v,u,t,s,r,q,p=A.a([],x.u)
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
C.N1.prototype={
gaq3(d){var w,v,u,t,s=A.a([],x.b)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
if(t.gCN(0))s.push(t)}return s},
aj(){var w,v,u,t,s,r,q=this.b,p=A.a([],x.Y)
for(w=this.c,v=w.length,u=x.N,t=x.z,s=0;s<w.length;w.length===v||(0,A.H)(w),++s){r=w[s]
p.push(A.J(["q",r.a,"a",r.b,"c",r.c,"s",r.d],u,t))}return A.J(["id",this.a,"title",q,"qs",p],u,t)},
d2a(){var w,v,u,t,s,r,q,p,o,n,m,l=A.a([],x.J)
for(w=this.gaq3(0),v=w.length,u=x.s,t=0;t<w.length;w.length===v||(0,A.H)(w),++t){s=w[t]
r=s.b
q=B.a.i(r[s.c])
p=A.a([],u)
for(o=r.length,n=0;n<r.length;r.length===o||(0,A.H)(r),++n){m=B.a.i(r[n])
if(m.length!==0)p.push(m)}l.push(new C.lL(B.a.i(s.a),p,B.d.cd(p,q),"The right answer is "+q+".","","creator",s.d))}return l}}
C.bb4.prototype={}
C.aaz.prototype={}
C.biq.prototype={}
C.agt.prototype={}
C.akL.prototype={
S(){return new C.akM(B.bA,A.a([],x.cC),A.a([],x.e4),null,null)},
gd3(){return this.d}}
C.akM.prototype={
gNt(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,8,w.e,!1)
u.d!==$&&A.bD()
u.d=v
t=v}return t},
gbb1(){var w,v=this,u=v.e
if(u===$){w=v.qi(v.gchG())
v.e!==$&&A.bD()
v.e=w
u=w}return u},
a1(){this.a3()
this.gbb1().fZ(0)},
t(){this.gbb1().t()
this.bwu()},
fZ(d){this.l(new C.bLz(this))},
chH(d){var w=this,v=Math.min(0.05,(d.a-w.f.a)/1e6)
w.f=d
w.fR(0,v)
if(w.c!=null)w.l(new C.bLu())},
b9o(){var w,v,u,t=this,s=t.r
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
if(m.fx<=0)m.c8r()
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
m.fx=1.8}else{m.aty(m.cy,0.8,G.nm)
m.b_4("That was not it. "+w[m.x].d)}return}if(p>0.9){r.f=!0
m.aty(q,0.88,D.lz)
p=m.gNt()[m.x]
n=p.c
if(u===n){m.b_4("The right gourd fell! It was "+p.b[n]+".")
return}}}},
aty(d,e,f){var w,v,u,t=new A.e5()
t.d_(B.h.R(this.dx*1000))
for(w=this.w,v=0;v<14;++v){u=t.ah()*3.141592653589793*2
w.push(new C.agt(d,e,Math.cos(u)*0.25,-0.1-Math.abs(Math.sin(u))*0.35,f))}},
b_4(d){var w,v=this
v.as=0
w=--v.y
v.dy=d
v.fr=v.dx+2.4
v.fx=2.2
if(w<=0){v.fx=0
v.R1()}},
c8r(){var w=this
if(w.x+1>=w.gNt().length){w.R1()
return}++w.x
w.b9o()},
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
if(v.CW)w=v.ccd()
else w=v.ch?v.cce():A.at(new A.C(B.eA,A.x(A.a([D.aYY,B.Q,D.h3M,B.Y,D.h9x,B.ee,C.ux("Play",v.gf7(v),B.cU,B.fO,D.fA)],x.p),B.m,u,B.e,B.O,0,B.p),u),u,u,u)
return new C.tO("Calabash Catch",w,B.f9,u)},
cce(){var w,v,u,t,s=this,r=null,q=x.p,p=A.a([],q)
for(w=0;w<3;++w){v=w<s.y
u=v?B.hA:B.HY
p.push(A.W(u,v?B.aA:B.bW,r,r,r,22))}p.push(B.b7)
v=s.x
u=s.gNt()
p.push(A.c(""+(v+1)+"/"+u.length,r,r,r,r,r,r,D.aXB,r,r,r))
p.push(B.bb)
v=A.p(14)
p.push(A.r(r,A.c(""+s.z,r,r,r,r,r,r,B.kd,r,r,r),B.f,r,r,new A.q(B.bC,r,r,v,r,r,B.o),r,r,r,r,A2.CE,r,r,r))
p=A.B(p,B.m,r,B.e,B.j,0,r,r)
v=A.p(18)
t=A.M(B.cU,B.r,3)
return A.x(A.a([new A.C(D.bFl,p,r),A.r(r,A.c(u[s.x].a,r,r,r,r,r,r,D.fPe,B.K,r,r),B.f,r,r,new A.q(D.qB,r,t,v,r,r,B.o),r,r,r,B.ew,B.bg,r,r,1/0),B.ak,A.E(A.ch(new C.bLy(s)),1)],q),B.m,r,B.e,B.j,0,B.p)},
ccd(){var w=this,v=null,u=A.at(A.c(w.y<=0?"The gourds are all gone":"The basket is full!",v,v,v,v,v,v,B.rt,v,v,v),v,v,v),t=A.at(A.c(""+w.Q+" of "+w.gNt().length+" caught \xb7 "+w.z+" points",v,v,v,v,v,v,D.Ws,v,v,v),v,v,v),s=w.ax,r=w.ay
if(r===0)r=s
return A.cj(A.a([D.bfD,u,t,B.aO,new C.IB(s,r,w.cx,v),B.aO,A.at(C.ux("Back to the games",new C.bLr(w),B.cU,B.jx,D.fA),v,v,v)],x.p),v,v,B.ag,v,v,B.ah,!1)}}
C.bdA.prototype={
a2(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a5.a,a0=a5.b,a1=0+d,a2=$.T(),a3=A.L()
a3.san(A.jJ(B.J,new A.k(0,a0),D.d5H,G.aCg,B.x,e))
a4.aE(new A.a1(0,0,a1,0+a0),a3)
a3=A.L()
a3.r=G.Oi.gp(0)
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
w.r=D.bmI.gp(0)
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
w.r=D.ahE.gp(0)
a4.ae(a2,w)
for(a2=a0*0.36,w=a0*0.24,t=a0*0.22,q=0;q<4;++q){p=D.cqd[q]
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.ahE.gp(0)
s.c=7
s.d=B.bF
a4.ag(new A.k(r,a2),new A.k(r+p*46,w),s)
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.agY.gp(0)
a4.O(new A.k(r+p*50,t),18,s)}a2=a0*0.88
w=A.L()
w.r=D.bnD.gp(0)
a4.aE(new A.a1(0,a2,a1,a2+a0*0.12),w)
for(a1=a0*0.9,a2=a1-8,o=0;o<18;++o){w=d*o/17
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.ajg.gp(0)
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
m.r=D.aim.gp(0)
a4.O(D.ezo,14,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.bst.gp(0)
m.c=4
m.d=B.bF
a4.ag(D.ezp,D.eAw,m)
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.san(new A.amp(D.eCG,46,D.dfd,B.vh,B.x,e,e,0))
a4.O(B.J,34,m)
m=A.bX(D.eCM,8,12)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=B.c.j(0.35).gp(0)
a4.c3(m,l)
k=new A.j_(new A.f_(n.c,e,e,B.d5,e,e,e,e,e,e,D.fN2),B.K,B.cg,new A.kb(1),e,e,3,e,B.ci,e,B.cM)
k.nI(62)
m=k.b
l=Math.max(40,m.c+10)
m=m.a.c
j=A.bv(A.bX(B.cZ,m.gb2(m)+8,l),B.fQ)
l=new A.ar(B.U,B.T,B.W,B.X,B.V)
l.r=D.qB.gp(0)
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
C.ikC(a4,new A.k(i,a0*0.93),a0*0.3,a2,!0,Math.abs(a1.db-a1.cy)*40*Math.abs(Math.sin(a1.dx*18)),2,B.e2,(w+1)/2)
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
m.r=D.a_n.gp(0)
a4.ae(a3,m)
for(a3=t-w,o=1;o<6;++o){t=w+a3*o/6
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.BS.gp(0)
m.c=1.4
a4.ag(new A.k(t,a2),new A.k(t+(o-3)*2,s),m)}t=a2+(s-a2)*0.35
s=A.L()
s.r=G.nm.gp(0)
a4.aE(new A.a1(w,t,w+a3,t+5),s)
w-=2
a2-=4
s=A.L()
s.r=D.bmO.gp(0)
a4.c3(new A.a1(w,a2,w+(a3+4),a2+8),s)
for(a2=a1.w,a3=a2.length,q=0;q<a2.length;a2.length===a3||(0,A.H)(a2),++q){g=a2[q]
w=g.a
t=g.b
s=g.f
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=g.e.j(B.h.D(s,0,1)).gp(0)
a4.O(new A.k(w*d,t*a0),3*s+1,m)}f=a1.dx-a1.go
if(f>=0&&f<1.2){a2=a1.fy
k=A.h9(e,B.cM,e,e,e,A.cY(e,e,e,e,e,e,e,e,e,A.n(e,e,B.cU.j(1-f/1.2),e,e,e,e,e,e,e,e,26,e,e,B.u,e,e,!0,e,e,e,e,e,K.DM,e,e),"+"+a2),B.a8,B.cg,e,B.e4,B.ci)
k.f3()
k.a2(a4,new A.k(a1.id*d-k.b.c/2,a0*0.72-f*60))}},
aF(d){return!0}}
C.R1.prototype={
C(d){var w=this,v=null,u=w.e,t=A.b4(v,v,v,new C.aCd(w.c,w.f,v),B.aw),s=A.p(10),r=A.M(B.bG,B.r,1.4)
return new A.a6(u+22,v,A.x(A.a([new A.a6(u,u,t,v),B.cT,A.r(v,A.c(w.d,v,1,B.a2,v,v,v,D.fFI,v,v,v),B.f,v,v,new A.q(B.c,v,r,s,v,v,B.o),v,v,v,v,B.nI,v,v,v)],x.p),B.m,v,B.e,B.O,0,B.p),v)},
ga_(d){return this.e}}
C.aCd.prototype={
a2(d,e){var w=e.ek(B.J),v=e.gdi(),u=this.c?0.8:0
return P.hk4(d,w,v*0.44,this.b,0,u)},
aF(d){return d.b!==this.b||d.c!==this.c}}
C.aAB.prototype={}
C.avn.prototype={
S(){return new C.avo(A.S(x.S,x.cq),null,null)},
gd3(){return this.d}}
C.avo.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hII(w.c,w.e)
u.d!==$&&A.bD()
u.d=v
t=v}return t},
gaFV(){var w=this.z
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
v=new A.e5()
v.d_(this.a.e*31+d)
B.d.eG(s,v)
return s},
t(){var w,v,u
for(w=this.as,w=new A.du(w,w.r,w.e);w.A();){v=w.d
v.r.t()
v.r=null
u=v.eQ$
u.b=!1
B.d.a6(u.a)
u=u.goX()
if(u.a>0){u.b=u.c=u.d=u.e=null
u.a=0}v.e7$.a.a6(0)
v.qT()}this.bwY()},
cRM(d,e){var w,v,u,t,s,r=this
if(d>=r.gj7().length||r.gj7()[d]!==-1||B.d.q(r.gj7(),e))return
w=r.gaFV()[e]
v=r.gkV()[r.e].a
if(w.c<0){++r.f;++r.y
r.l(new C.cr7(r,e,w,v))
A.cG(B.mc,new C.cr8(r))
return}++r.r
u=A.bs(null,B.hN,null,1,null,r)
t=r.as
s=t.h(0,d)
if(s!=null)s.t()
t.n(0,d,u)
r.l(new C.cr9(r,d,e,w,v))
u.cz(0)},
kO(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$kO=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.e
n=t.gkV()
w=o+1>=n.length?3:4
break
case 3:s=B.d.cL(n,0,new C.cra())
o=t.r
n=t.f
o=Math.max(0,o*4-n)
r=o+(n===0?12:0)
t.l(new C.crb(t,r))
w=5
return A.b(C.BW(t.a.d,r),$async$kO)
case 5:t.x=f
o=t.a
w=6
return A.b(C.BX(o.d,o.c.a,"plant",Math.max(1,s*10-t.f*5)),$async$kO)
case 6:t.ch=f
if(t.c!=null)t.l(new C.crc())
w=1
break
case 4:for(o=t.as,n=new A.du(o,o.r,o.e);n.A();){q=n.d
q.r.t()
q.r=null
p=q.eQ$
p.b=!1
B.d.a6(p.a)
p=p.goX()
if(p.a>0){p.b=p.c=p.d=p.e=null
p.a=0}q.e7$.a.a6(0)
q.qT()}o.a6(0)
t.l(new C.crd(t))
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(d){var w,v,u,t,s,r=this,q="Plant the Tree",p=null
if(r.ay){w=A.at(A.c(""+r.r+" branches grown",p,p,p,p,p,p,B.rt,p,p,p),p,p,p)
v=r.f
v=A.at(A.c(v===0?"Not one mistake!":""+v+" mistakes",p,p,p,p,p,p,D.Ws,p,p,p),p,p,p)
u=r.w
t=r.x
if(t===0)t=u
return new C.tO(q,A.cj(A.a([D.agv,w,v,B.aO,new C.IB(u,t,r.ch,p),B.aO,A.at(C.ux("Back to the games",new C.cr3(d),B.cU,B.jx,D.fA),p,p,p)],x.p),p,p,B.ag,p,p,B.ah,!1),B.f9,p)}w=r.gkV()
v=r.e
s=w[v]
return new C.tO(q,new A.C(B.tc,A.x(A.a([A.c("Round "+(v+1)+" of "+w.length+" \xb7 drag the children of "+s.a+" onto the branches",p,p,p,p,p,p,E.aXw,B.K,p,p),A.E(A.ch(new C.cr4(r,s)),1)],x.p),B.m,p,B.e,B.j,0,B.p),p),B.f9,p)}}
C.bd4.prototype={
a2(b6,b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.B,b2=a9.d,b3=new A.X(b2,new C.cR4(),A.U(b2).k("X<1>")).gI(0),b4=a9.b,b5=b4.Z(0,B.K4)
$.T()
w=A.L()
w.r=D.lA.j(0.18+0.1*b3).gp(0)
b6.O(b5,70+b3*10,w)
w=b7.a
b5=b7.b
v=b4.Z(0,D.ezb)
u=A.L()
u.r=B.qC.j(0.5).gp(0)
u.c=10
u.d=B.bF
b6.ag(new A.k(w/2,b5*0.98),v,u)
for(v=a9.c,u=b4.a,b4=b4.b,t=b4+90,s=x.v,b4+=46,r=x.dc,q=x.U,p=0;p<v.length;++p){o=v[p]
n=o.a+0
m=B.e6.aw(0,B.h.D(b2[p],0,1))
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
if(h===0||i.f)A.bf(A.jQ(b1));--h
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
b6.ae(new A.aG(l,d,b0,new A.aY([g,f,e,!0]),a0),a1)
f+=14}}if(m>0)for(o=new A.aG(l,j.b,j.c,b0,A.bA(k,!0,r)),n=A.a([],q),k=new A.uV(o,!1,n),i=m>0.4,h=9-3*m,e=11*m,d=6*m;k.A();){a0=k.c
if(a0===0||k.f)A.bf(A.jQ(b1));--a0
k.jX()
a1=n[a0].b
a1===$&&A.d()
a1=a1.a.length()
a2=o.b
a3=A.a([],s)
$.T()
a4=new A.ar(B.U,B.T,B.W,B.X,B.V)
a4.r=D.GC.gp(0)
a4.b=B.ab
a4.c=h
a4.d=B.bF
b6.ae(new A.aG(l,a2,b0,new A.aY([new A.BU(k,a0),0,a1*m,!0]),a3),a4)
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
b6.c3(a2,a3)}}}if(a9.e)for(b2=b5*0.3,p=0;p<6;++p){a8=new A.j_(D.fFg,B.a8,B.cg,new A.kb(1),b0,b0,b0,b0,B.ci,b0,B.cM)
a8.f3()
a8.a2(b6,new A.k(w*(0.15+p*0.14),b2-B.n.F(p,3)*14))}},
aF(d){return!0}}
C.azm.prototype={
S(){return new C.azn(A.aS(x.S))},
gd3(){return this.d}}
C.azn.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hJD(w.c,w.e)
u.d!==$&&A.bD()
u.d=v
t=v}return t},
a1(){this.a3()
this.b9x()},
t(){var w=this.ch
if(w!=null)w.a5(0)
this.a4()},
b9x(){var w=this.ch
if(w!=null)w.a5(0)
this.ch=A.dD(B.uH,new C.cG0(this))},
bqy(d){var w,v=this
if(v.as||v.z.q(0,d))return
w=v.gkV()[v.e]
if(w.e[d]===w.b)v.l(new C.cG8(v,Math.max(10,100-25*(v.f-1)-15*v.z.a)))
else{v.l(new C.cG9(v,d))
A.cG(B.jg,new C.cGa(v))}},
cXj(){var w=this
if(!w.as&&w.f<w.gkV()[w.e].d.length)w.l(new C.cGb(w))},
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
t.l(new C.cGc(t,s))
w=5
return A.b(C.BW(t.a.d,s),$async$kO)
case 5:t.y=f
q=t.a
w=6
return A.b(C.BX(q.d,q.c.a,"who",t.r),$async$kO)
case 6:t.ax=f
if(t.c!=null)t.l(new C.cGd())
w=1
break
case 4:t.l(new C.cGe(t))
t.b9x()
case 1:return A.h(u,v)}})
return A.i($async$kO,v)},
C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="Who Am I?",a2=null
if(a0.at){w=A.at(A.c(""+a0.w+" of "+a0.gkV().length+" guessed",a2,a2,a2,a2,a2,a2,B.rt,a2,a2,a2),a2,a2,a2)
v=A.at(A.c(""+a0.r+" points",a2,a2,a2,a2,a2,a2,D.Ws,a2,a2,a2),a2,a2,a2)
u=a0.x
t=a0.y
if(t===0)t=u
return new C.tO(a1,A.cj(A.a([D.bfQ,w,v,B.aO,new C.IB(u,t,a0.ax,a2),B.aO,A.at(C.ux("Back to the games",new C.cG2(a3),B.cU,B.jx,D.fA),a2,a2,a2)],x.p),a2,a2,B.ag,a2,a2,B.ah,!1),B.f9,a2)}w=a0.as
s=w?0:Math.max(1,13-3.5*(a0.f-1))
r=w?0:Math.max(0.1,0.92-0.25*(a0.f-1))
w=a0.e
v=a0.gkV()
u=x.X
t=x.p
w=A.a([A.c("Person "+(w+1)+" of "+v.length,a2,a2,a2,a2,a2,a2,D.Lw,B.K,a2,a2),B.Y,A.at(A.lA(new C.cG3(a0,r),a2,B.b4,B.hN,a2,a2,new A.bp(a2,s,u),x.i),a2,a2,a2),B.ay],t)
for(q=x.W,p=x.gW,o=0;n=a0.f,o<n;o=k){n=a0.e
m=new A.aL(16,16)
l=new A.az(B.cU,2,B.r,-1)
k=o+1
w.push(new A.rp(new A.bp(0,1,u),new C.cG4(),A.r(a2,new A.c2(B.aK,B.e,B.j,B.m,a2,B.p,a2,0,A.a([new A.qT(A.c(""+k,a2,a2,a2,a2,a2,a2,B.rs,a2,a2,a2),D.lz,a2,12,a2),B.ar,new A.bz(1,B.ba,A.c(v[n].d[o],a2,a2,a2,a2,a2,a2,D.fRI,a2,a2,a2),a2)],t),a2),B.f,a2,a2,new A.q(D.qB,a2,new A.bE(l,l,l,l),new A.bb(m,m,m,m),a2,a2,B.o),a2,a2,a2,B.cy,B.bg,a2,a2,a2),B.b4,B.jg,a2,new A.b9("clue-"+n+"-"+o,q),p))}if(!a0.as&&n<v[a0.e].d.length)w.push(A.at(A.bM(!1,D.hhb,a2,a2,!0,a2,a2,a2,a0.gcXi(),a2,a2),a2,a2,a2))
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
l=new A.az(n.q(0,o)?B.iD:B.cU,2,B.r,-1)
f=v[a0.e].e[o]
e=n.q(0,o)?B.bW:B.c
d=n.q(0,o)?B.xH:a2
t.push(new A.rp(new A.bp(0,i,u),new C.cG5(),A.ay(a2,A.r(a2,A.c(f,a2,a2,a2,a2,a2,a2,new A.I(!0,e,a2,a2,a2,a2,16,B.u,a2,a2,a2,a2,a2,a2,a2,a2,a2,d,a2,a2,a2,a2,a2,a2,a2,a2),B.K,a2,a2),B.f,a2,D.afC,new A.q(h,a2,new A.bE(l,l,l,l),new A.bb(g,g,g,g),a2,a2,B.o),a2,a2,a2,a2,B.jv,a2,a2,a2),B.y,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cG6(a0,o),a2,a2,a2,a2,a2,a2,!1,B.a3),B.b4,B.mb,a2,new A.b9("opt-"+m+"-"+o+"-"+j,q),p))}w.push(A.bY(B.ha,t,B.bp,a2,10,10))}return new C.tO(a1,A.cj(w,a2,a2,B.ann,a2,a2,B.ah,!1),B.f9,a2)}}
C.aAl.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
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
as6(){var w=this,v=w.qi(new C.f6Y(w))
v.fZ(0)
w.MF$!==$&&A.aV()
w.MF$=v}}
C.aLq.prototype={
gbmW(d){var w=this.c
return B.a.av(w,0,Math.min(this.d,w.length))},
Wz(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.c=d
w.d=0
w.b=A.dD(E.a0Y,new C.fhf(w))},
bsV(d){var w=this,v=w.b
if(v!=null)v.a5(0)
w.d=w.c.length
w.a.$0()},
t(){var w=this.b
return w==null?null:w.a5(0)}}
C.amN.prototype={
S(){return new C.amO(new C.amX(),A.a([],x.t),new A.eC(0,$.aA()),$,0,null,null)},
gd3(){return this.d}}
C.amO.prototype={
gNr(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,10,w.e,!0)
u.d!==$&&A.bD()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nj(v.a.c)
v.e!==$&&A.bD()
v.e=w
u=w}return u},
gqJ(){var w=this.r
return w===$?this.r=new C.aLq(new C.bTt(this)):w},
gaqr(d){var w,v,u=A.a([],x.t)
for(w=this.w,v=0;v<w.length;++v)if(w[v]===this.gNr()[v].c)u.push(1)
return u.length},
gbma(){var w=this.gho(0)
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
v.bwC()},
cLP(){var w=this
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
bqu(){var w=this.gaqr(0)/this.gNr().length*100
if(w>=90)return D.fbE
if(w>=75)return D.f9l
if(w>=60)return D.f_m
if(w>=45)return D.f3_
return D.eUy},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.as)return n.cue()
w=A.bS(0,new A.dS(A.b4(m,m,m,new C.btJ(n,n.qq$),B.aw),m),0,0,0)
if(!n.Q){v=D.qB.j(0.96)
u=A.p(20)
t=A.M(B.cU,B.r,3)
u=A.r(m,A.x(A.a([A.c("Elder "+n.gbma()+" is your teacher. Ten questions about the family are written on the board. Answer each one; the marks come at the end.",m,m,m,m,m,m,D.aYs,B.K,m,m),B.Y,C.ux("Start the test",n.gCD(),B.cU,B.j3,D.fA)],x.p),B.m,m,B.e,B.O,0,B.p),B.f,m,m,new A.q(v,m,t,u,m,m,B.o),m,m,m,m,B.bH,m,m,m)
v=u}else{v=n.x
u=n.gNr()
v=A.c("Question "+(v+1)+" of "+u.length,m,m,m,m,m,m,D.aYu,m,m,m)
if(n.Q){t=n.gqJ()
t=t.d<t.c.length}else t=!1
if(t)u=D.fxQ
else{t=n.x
s=A.a([],x.p)
for(r=0;q=u[n.x].b,r<q.length;++r){p=new A.aL(10,10)
o=new A.az(D.BS,4,B.r,-1)
s.push(A.ay(m,A.r(m,A.c(q[r],m,m,m,m,m,m,D.fIT,B.K,m,m),B.f,m,D.afC,new A.q(D.biI,m,new A.bE(o,o,o,o),new A.bb(p,p,p,p),m,m,B.o),m,m,m,m,B.P1,m,m,m),B.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.bTr(n,r),m,m,m,m,m,m,!1,B.a3))}u=A.bY(B.ha,s,B.bp,new A.b9("o"+t,x.W),8,8)}u=A.x(A.a([v,B.ak,A.qe(u,B.ny,A.rw(),B.b4,B.b4,A.a3A())],x.p),B.m,m,B.e,B.O,0,B.p)
v=u}return new C.tO("Village School",new A.an(B.a0,m,B.ac,B.t,A.a([w,A.ao(10,v,m,m,10,10,m,m)],x.p),m),B.f9,m)},
cue(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.bqu(),g=A.a([],x.t)
for(w=j.w,v=0;v<w.length;++v)if(w[v]!==j.gNr()[v].c)g.push(v)
u=A.p(22)
t=A.M(B.cU,B.r,4)
s=A.c(j.a.c.b,i,i,i,i,i,i,D.fNk,B.K,i,i)
r=A.c("Signed by Elder "+j.gbma(),i,i,i,i,i,i,D.fLZ,i,i,i)
q=x.p
p=A.a([A.c(h.a,i,i,i,i,i,i,D.fR4,i,i,i),D.eM0],q)
o=A.c(h.b,i,i,i,i,i,i,D.fSZ,i,i,i)
n=j.gaqr(0)
m=j.gNr()
u=A.r(i,A.x(A.a([D.h3_,B.at,s,r,B.Y,new A.an(B.A,i,B.ac,B.t,p,i),o,B.ak,A.c(""+n+" of "+m.length+" right",i,i,i,i,i,i,D.acC,i,i,i),B.Q,D.auz],q),B.m,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(D.qB,i,t,u,i,i,B.o),i,i,i,i,B.f7,i,i,i)
t=j.y
s=j.z
if(s===0)s=t
s=A.a([u,B.ay,new C.IB(t,s,j.at,i)],q)
if(g.length!==0){u=A.a([B.aO,D.hid,B.Q],q)
for(t=g.length,l=0;l<g.length;g.length===t||(0,A.H)(g),++l){v=g[l]
r=new A.aL(14,14)
k=new A.az(B.bC,1,B.r,-1)
p=m[v]
u.push(A.r(i,A.x(A.a([A.c(p.a,i,i,i,i,i,i,B.h8,i,i,i),B.at,A.c("You said: "+p.b[w[v]],i,i,i,i,i,i,D.fOw,i,i,i),A.c(p.d,i,i,i,i,i,i,D.fQI,i,i,i)],q),B.B,i,B.e,B.j,0,B.p),B.f,i,i,new A.q(B.dq,i,new A.bE(k,k,k,k),new A.bb(r,r,r,r),i,i,B.o),i,i,i,B.cy,B.bg,i,i,i))}B.d.u(s,u)}s.push(B.ay)
s.push(A.at(C.ux("Back to the games",new C.bTk(j),B.cU,B.jx,D.fA),i,i,i))
return new C.tO("Village School",A.cj(s,i,i,B.bR,i,i,B.ah,!1),B.f9,i)}}
C.btJ.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.b,d=e.qq$.a
a0.xG(e.f.Nd(a1))
w=C.hf6(a1)
v=a0.c
J.bq(v.save())
v.translate(w.a,w.b)
a0.bS(0,w.c)
if(e.Q){u=e.gqJ()
t=u.d<u.c.length}else t=!1
for(s=0;s<2;++s){u=D.d_q[s]-6
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=D.Go.gp(0)
a0.aE(new A.a1(u,340,u+12,450),r)}u=A.bv(D.aaB.cr(10),B.i5)
$.T()
r=A.L()
r.r=D.BS.gp(0)
a0.ap(u,r)
r=A.bv(D.aaB,B.ip)
u=A.L()
u.san(A.jJ(new A.k(30,96),new A.k(420,346),D.dl5,f,B.x,f))
a0.ap(r,u)
q=new A.e5()
q.d_(2)
for(p=0;p<18;++p){u=q.ah()
r=q.ah()
o=q.ah()
o=A.bX(new A.k(30+u*390,96+r*250),8+q.ah()*14,30+o*60)
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.025).gp(0)
a0.c3(o,r)}u=A.L()
u.r=K.ak5.gp(0)
a0.aE(new A.a1(30,354,420,362),u)
u=A.L()
u.r=B.aQ.gp(0)
a0.aE(D.fpg,u)
u=A.L()
u.r=B.bN.gp(0)
a0.aE(D.fpk,u)
u=A.bv(D.fpa,B.h7)
r=A.L()
r.r=D.a_n.gp(0)
a0.ap(u,r)
n=B.h.D((d-e.ax)/0.7,0,1)
if(e.Q){u=e.gqJ().gbmW(0)
m=A.h9(f,B.cM,f,7,f,A.cY(f,f,f,f,f,f,f,f,f,D.fVc,u+(t?"|":"")),B.a8,B.cg,f,B.e4,B.ci)
m.nI(346)
J.bq(v.save())
u=A.hA(D.aaB)
r=$.l7()
v.clipRect(u,r[1],!0)
u=n<1
if(u&&e.w.length>e.x)v.clipRect(A.hA(new A.a1(30+390*n,96,420,346)),r[1],!0)
m.a2(a0,new A.k(52,118))
v.restore()
if(n>0&&u){u=30+390*n-20
r=126+40*Math.sin(n*9)
r=A.bv(new A.a1(u,r,u+40,r+90),B.fQ)
u=A.L()
u.r=D.bys.gp(0)
a0.ap(r,u)}}else{m=A.h9(f,B.cM,f,f,f,D.fFt,B.K,B.cg,f,B.e4,B.ci)
m.nI(340)
m.a2(a0,new A.k(55,176))}if(t)for(u=d*1.2,r=d*3,p=0;p<8;++p){l=B.h.F(u+p/8,1)
o=B.n.F(e.gqJ().d*9,310)
k=Math.sin(p+r)
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=B.c.j(0.7*(1-l)).gp(0)
a0.O(new A.k(70+o+k*6,166+l*70),1.6,j)}u=e.gho(0).gA0()
i=(u==null?f:u.c)===D.oB?1:0
h=d<e.ay
g=A.a([new A.y(470,new C.f6Z(d,a0,i,t,h,D.eAl)),new A.y(520,new C.f7_(a0,d,t)),new A.y(575,new C.f70(a0,d,t)),new A.y(585,new C.f71(this,a0,d,t)),new A.y(615,new C.f72(this,t,a0,d,h))],x.E)
B.d.b_(g,new C.f73())
for(s=0;s<5;++s)g[s].b.$0()
v.restore()},
ccf(d,e){var w,v,u,t,s,r,q,p=$.T(),o=A.a([],x.v),n=new A.aG(p.r,B.ai,null,null,o)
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
aF(d){return!1}}
C.amL.prototype={
S(){return new C.amM(new C.amX(),A.S(x.S,x.i),new A.eC(0,$.aA()),$,0,null,null)},
gd3(){return this.d}}
C.amM.prototype={
gkV(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.hIy(w.c,w.e)
u.d!==$&&A.bD()
u.d=v
t=v}return t},
gj7(){var w=this.z
return w===$?this.z=this.Gh(0):w},
gaMe(){var w,v,u,t,s=this,r=s.Q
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
u=new A.e5()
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
v.bwB()},
arA(d){var w,v,u,t,s,r=this,q=r.gj7().length
for(w=d*9,v=0;v<q;++v){u=r.z
t=B.d.cd(u===$?r.z=r.Gh(0):u,v)
s=r.gaMe()
s[v]=s[v]+(450*(t+0.5)/q-r.gaMe()[v])*Math.min(1,w)}},
d1G(d){var w,v=this
if(v.at||v.ay||d<0||d>=v.gj7().length)return
w=v.y
if(w===-1){v.l(new C.bTh(v,d))
return}if(w===d){v.l(new C.bTi(v))
return}v.l(new C.bTj(v,B.d.cd(v.gj7(),v.y),d,B.d.cd(v.gj7(),d)))},
cMv(d){var w,v,u,t,s=this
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
if(l.ay){w=A.at(A.c(""+l.r+" of "+l.gkV().length+" lines right",k,k,k,k,k,k,B.rt,k,k,k),k,k,k)
v=l.w
u=l.x
if(u===0)u=v
return new C.tO("Line Up",A.cj(A.a([D.agv,w,B.aO,new C.IB(v,u,l.ch,k),B.aO,A.at(C.ux("Back to the games",new C.bT8(d),B.cU,B.jx,D.fA),k,k,k)],x.p),k,k,B.ag,k,k,B.ah,!1),B.f9,k)}w=A.a([],x.t)
for(t=0;v=l.gkV(),t<v[l.f].d.length;++t)w.push(t)
B.d.b_(w,new C.bT9(l))
u=A.bS(0,A.ch(new C.bTa(l)),0,0,0)
s=l.f
r=A.c("Round "+(s+1)+" of "+v.length,k,k,k,k,k,k,D.aYu,k,k,k)
s=v[s]
q=x.p
s=A.ao(k,A.x(A.a([r,A.c(s.a,k,k,k,k,k,k,D.fNM,B.K,k,k),A.c(s.b,k,k,k,k,k,k,D.fQ1,B.K,k,k)],q),B.m,k,B.e,B.j,0,B.p),k,k,12,12,4,k)
r=A.a([],q)
if(l.at){p=B.w.j(0.7)
o=A.p(16)
n=l.ax
m=A.M(n?D.lA:G.nm,B.r,2)
r.push(A.r(k,A.c(n?"Yes! That is the right line. The whole village cheers.":"Not quite. The right line is: "+new A.O(w,new C.bTb(l),x.cM).aK(0,", then ")+".",k,k,k,k,k,k,D.fS4,k,k,k),B.f,k,k,new A.q(p,k,m,o,k,k,B.o),k,k,k,B.d7,B.bg,k,k,1/0))}if(!l.at)r.push(C.ux("That is my line!",l.gcMu(l),B.cU,B.fW,D.fA))
else{w=l.f+1>=v.length?"See my result":"Next family"
r.push(C.ux(w,l.gqC(l),B.cU,B.jh,D.fA))}return new C.tO("Line Up",new A.an(B.a0,k,B.ac,B.t,A.a([u,s,A.ao(12,A.x(r,B.m,k,B.e,B.O,0,B.p),k,k,12,12,k,k)],q),k),B.f9,k)}}
C.bkf.prototype={
a2(c7,c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=this.b,c6=c5.qq$.a
c7.xG(c5.e.Nd(c8))
w=C.hf6(c8)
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
q.r=D.a_n.gp(0)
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
m.r=[B.cU,G.nm,D.lA,B.aI][B.n.F(p,4)].gp(0)
c7.ae(k,m)}this.b1S(c7,"OLDEST",D.eBi,B.cU)
this.b1S(c7,"YOUNGEST",D.eAM,B.be)
t=A.bv(D.fp4,B.fQ)
s=A.L()
s.r=D.Go.gp(0)
c7.ap(t,s)
s=A.bv(D.fp3,B.ip)
t=A.L()
t.r=D.BS.gp(0)
c7.ap(s,t)
i=c6<c5.CW
h=c6<c5.cx
g=u>=5?0.92:1.12
t=A.a([],x.t)
for(f=0;f<u;++f)t.push(f)
B.d.b_(t,new C.dsb())
for(s=t.length,q=440/u-8,m=c6*10,l=!i,k=c5.as,j=c6*9,e=c6*8,d=c6*12,a0=0;a0<t.length;t.length===s||(0,A.H)(t),++a0){f=t[a0]
a1=c5.z
a2=B.d.cd(a1===$?c5.z=c5.Gh(0):a1,f)
o=c5.gaMe()[f]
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
c7.O(new A.k(o,520),54,a9)}a9=D.dp9[B.n.F(b0,6)]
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
else b9=a3?D.eDp:c4
if(b1)c0=new A.k(3+b2*8,-56)
else if(h&&a7)c0=D.aO_
else c0=a3?new A.k(30,-104+Math.sin(e)*5):c4
C.SX(c7,new A.k(o,612),b8,b5,(225-o)/225*0.5,-0.3,b9,c0,D.K7,a9,b4,0,g,b3,b6,c6,b7)
a8=a8[c5.f].d[f]
c1=new A.j_(new A.f_(a8,c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fLu),B.a8,B.cg,new A.kb(1),"\u2026",c4,1,c4,B.ci,c4,B.cM)
c1.nI(q)
c2=A.bv(A.bX(new A.k(o,650),24,c1.b.c+16),B.fQ)
$.T()
a8=new A.ar(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=B.iw
else a9=a7?B.t_:D.qB
a8.r=a9.gp(0)
c7.ap(c2,a8)
a8=new A.ar(B.U,B.T,B.W,B.X,B.V)
if(a6)a9=D.lA
else a9=a7?G.nm:D.lz
a8.r=a9.gp(0)
a8.b=B.ab
a8.c=2
c7.ap(c2,a8)
a8=c1.b
a9=a8.c
a8=a8.a.c
c1.a2(c7,new A.k(o-a9/2,650-a8.gb2(a8)/2))
c3=new A.j_(new A.f_(""+(a2+1),c4,c4,B.d5,c4,c4,c4,c4,c4,c4,D.fLN),B.a8,B.cg,new A.kb(1),c4,c4,c4,c4,B.ci,c4,B.cM)
c3.f3()
c3.a2(c7,new A.k(o-c3.b.c/2,668))}if(i)for(c5=c6*2,t=c6*120,s=c6*4,p=0;p<26;++p){o=B.h.F(p*53+Math.sin(c5+p)*20,450)
q=B.h.F(t+p*37,420)
J.bq(v.save())
v.translate(o,140+q)
v.rotate((s+p)*180/3.141592653589793,0,0)
q=A.bX(B.J,4,8)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=[B.cU,G.nm,D.lA,B.aI,B.c][B.n.F(p,5)].gp(0)
c7.aE(q,m)
v.restore()}v.restore()},
b1S(d,e,f,g){var w,v,u=null,t=A.h9(u,B.cM,u,u,u,A.cY(u,u,u,u,u,u,u,u,u,A.n(u,u,g,u,u,u,u,u,u,u,u,13,u,u,B.u,u,u,!0,u,2,u,u,u,K.DM,u,u),e),B.a8,B.cg,u,B.e4,B.ci)
t.f3()
w=t.b
v=w.c
w=w.a.c
t.a2(d,f.aG(0,new A.k(v/2,w.gb2(w)/2)))},
aF(d){return!1}}
C.a2E.prototype={
a8(){return"_Trip."+this.b}}
C.amH.prototype={
S(){return new C.amI(D.Yd,new A.eC(0,$.aA()),$,0,null,null)},
gd3(){return this.d}}
C.amI.prototype={
gEd(){var w,v,u=this,t=u.d
if(t===$){w=u.a
v=C.bEZ(w.c,8,w.e,!1)
u.d!==$&&A.bD()
u.d=v
t=v}return t},
gho(d){var w,v=this,u=v.e
if(u===$){w=C.Nj(v.a.c)
v.e!==$&&A.bD()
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
v.bwA()},
arA(d){var w,v,u,t=this
if(t.r!==D.aek)return
w=B.dN.aw(0,B.h.D((t.cy+=d)/t.db,0,1))
v=t.cx
t.CW=v+520*w
if(t.cy>=t.db){t.CW=v+520
v=t.w
u=t.gEd()
if(v+1>=u.length){t.r=D.ael
t.Xs()}else{++t.w
t.ay=!1
t.r=D.Ye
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
brO(){this.aUY()},
aUY(){var w=this
w.cx=w.CW
w.cy=0
w.db=w.ay?3.4:2.6
w.r=D.aek
if(w.c!=null)w.l(new C.bSM())},
LR(d){var w,v,u,t,s=this
if(s.r!==D.Ye)return
w=s.gEd()
v=d===w[s.w].c
if(v){++s.x
u=++s.y
s.z=Math.max(s.z,u)}else{s.y=0
s.ay=!0}s.l(new C.bSQ(s,d,v))
u=s.gqJ()
t=s.w
u.Wz(v?"Hongera! "+w[t].d+" Beep beep, off you go!":"Pole, the tyre is flat! Listen: "+w[t].d+" We will limp on slowly.")},
cRL(){if(this.r!==D.Bq)return
this.aUY()},
C(d){var w,v,u,t=this,s=null,r=A.bS(0,new A.dS(A.b4(s,s,s,new C.bjF(t,t.qq$),B.aw),s),0,0,0),q=x.p,p=A.a([],q)
for(w=0;w<=t.gEd().length;++w){v=t.w
if(w<v||t.r===D.ael)v=B.cU
else v=w===v?B.c:B.aY
u=new A.aL(4,4)
p.push(new A.bz(1,B.ba,A.r(s,s,B.f,s,s,new A.q(v,s,s,new A.bb(u,u,u,u),s,s,B.o),s,7,s,B.wP,s,s,s,s),s))}p.push(B.b8)
p.push(D.h4B)
return new C.tO("Safari Journey",new A.an(B.a0,s,B.ac,B.t,A.a([r,A.ao(s,A.B(p,B.m,s,B.e,B.j,0,s,s),s,s,12,12,2,s),A.ao(10,t.cm2(),s,s,10,10,s,s)],q),s),B.f9,s)},
cm2(){var w,v,u,t,s,r,q,p,o=this,n=null,m=new C.bSP(o),l=D.qB.j(0.96),k=A.p(22),j=A.M(B.cU,B.r,3)
switch(o.r.a){case 0:w=A.x(A.a([A.c("A long drive to the village of Elder "+o.gUt()+". At every stop a villager asks you something about the family. Answer well and the bus flies. Get it wrong and a tyre goes flat!",n,n,n,n,n,n,D.aYs,B.K,n,n),B.Y,C.ux("Start the journey",o.gbrN(),B.cU,D.bT5,D.fA)],x.p),B.m,n,B.e,B.O,0,B.p)
break
case 3:w=D.bfn
break
case 1:w=o.w
v=o.gEd()
w=m.$1("Stop "+(w+1)+" of "+v.length+" \xb7 a villager asks")
u=x.p
t=A.a([],u)
for(s=0;r=v[o.w].b,s<r.length;++s){q=new A.aL(14,14)
p=new A.az(D.lz,2.5,B.r,-1)
t.push(A.ay(n,A.r(n,A.c(r[s],n,n,n,n,n,n,D.aXM,B.K,n,n),B.f,n,D.afK,new A.q(D.ale,n,new A.bE(p,p,p,p),new A.bb(q,q,q,q),n,n,B.o),n,n,n,n,B.wL,n,n,n),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.bSN(o,s),n,n,n,n,n,n,!1,B.a3))}w=A.x(A.a([w,B.Q,A.bY(B.bE,t,B.bp,n,8,8)],u),B.B,n,B.e,B.O,0,B.p)
break
case 2:w=m.$1(o.ax?"The villager cheers":"A flat tyre!")
v=o.w+1>=o.gEd().length?"Drive home":"Drive on"
v=A.x(A.a([w,B.Q,new A.bJ(B.a9,n,n,C.ux(v,o.gcRK(),B.cU,B.jh,D.fA),n)],x.p),B.B,n,B.e,B.O,0,B.p)
w=v
break
case 4:w=A.a([m.$1("Elder "+o.gUt()),B.Q,A.c(""+o.x+" of "+o.gEd().length+" right  \xb7  +"+o.as+" \u2b50",n,n,n,n,n,n,D.aY4,n,n,n)],x.p)
v=o.at
if(v>0){v=C.aRs(v)
u=C.aRs(o.at)
t=o.at
r=o.ch?" \xb7 \ud83c\udfc6 new record!":""
w.push(A.c(v.b+" "+u.a+" \xb7 "+t+" stars"+r,n,n,n,n,n,n,D.acC,n,n,n))}w.push(B.Q)
w.push(A.at(C.ux("Back to the games",new C.bSO(o),B.cU,B.jx,D.fA),n,n,n))
w=A.x(w,B.B,n,B.e,B.O,0,B.p)
break
default:w=n}return A.r(n,w,B.f,n,n,new A.q(l,n,j,k,D.aF1,n,B.o),n,n,n,n,B.bg,n,n,n)}}
C.bjF.prototype={
a2(d3,d4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=this.b,c5=c4.qq$.a,c6=d4.a,c7=d4.b,c8=c4.CW,c9=c4.gEd(),d0=B.h.D(c8/(520*(c9.length+1)),0,1),d1=c4.r===D.aek,d2=c7*0.5
c8=A.ap(D.bkb,D.buJ,d0)
c8.toString
w=A.ap(D.Zy,G.aiS,d0)
w.toString
v=A.ap(B.uo,D.bt7,d0)
v.toString
$.T()
u=A.L()
t=x.O
u.san(A.jJ(B.J,new A.k(0,d2),A.a([c8,w,v],t),G.a5d,B.x,c3))
d3.aE(new A.a1(0,0,0+c6,0+c7),u)
s=new A.k(c6*(0.15+0.7*d0),d2*(0.28+0.45*d0*d0))
u=A.L()
u.san(A.wk(s,60,A.a([D.btw,B.L],t),c3,B.x,c3,c3,0))
d3.O(s,60,u)
u=A.L()
u.r=B.Ga.gp(0)
d3.O(s,22,u)
for(c8=c5*4,w=c6+240,v=c7*0.06,r=0;r<5;++r){q=B.h.F(r*190-c4.CW*0.06-c8,w)-120
p=v+B.n.F(r,3)*22
for(o=0;o<4;++o){n=D.dG_[o]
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
k.r=A.ap(l===0?D.biL:D.bxQ,D.bnL,w).gp(0)
d3.ae(i,k)}for(w=d2+2,r=0;r<8;++r)this.ccg(d3,new A.k(B.h.F(B.h.F(r*300-c4.CW*0.5,2400)+2400,2400)-150,w),(r&1)===0,d0)
$.T()
w=A.L()
v=A.ap(D.akm,D.GC,d0)
v.toString
w.san(A.jJ(new A.k(0,d2),new A.k(0,c7),A.a([v,D.bty],t),c3,B.x,c3))
d3.aE(new A.a1(0,d2,c6,c7),w)
a0=c7*0.56
a1=c7*0.66
w=A.L()
w.r=D.bn2.gp(0)
d3.aE(new A.a1(0,a0,c6,a1),w)
w=A.L()
w.r=D.bxs.gp(0)
d3.aE(new A.a1(0,a0-3,c6,a0),w)
for(q=-B.h.F(c4.CW,70),w=(a0+a1)/2-2,v=w+4;q<c6;q+=70){u=new A.ar(B.U,B.T,B.W,B.X,B.V)
u.r=K.Nr.gp(0)
d3.aE(new A.a1(q,w,q+36,v),u)}for(w=a0-6,v=w-36,u=v+36,t=w-34,k=c6*0.62,j=c6+160,h=c5*3,g=c5*6,f=w+40,e=w-20,d=e+20,a2=w-56,a3=a2+56,a4=w-66,a5=a4+20,a6=w-72,r=0;a7=c9.length,r<=a7;r=a8){a8=r+1
q=k+a8*520-c4.CW
if(q<-160||q>j)continue
a7=r===a7
a9=q+40
b0=a9-26
b1=$.T()
b2=new A.ar(B.U,B.T,B.W,B.X,B.V)
b2.r=D.bip.gp(0)
d3.aE(new A.a1(b0,v,b0+52,u),b2)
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
b0.r=D.bvy.gp(0)
d3.ae(b1,b0)
b0=a9-6
b1=new A.ar(B.U,B.T,B.W,B.X,B.V)
b1.r=D.fA.gp(0)
d3.aE(new A.a1(b0,e,b0+12,d),b1)
b4=q-36
b1=b4-2
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.Go.gp(0)
d3.aE(new A.a1(b1,a2,b1+4,a3),b0)
b0=b4-30
b5=A.bv(new A.a1(b0,a4,b0+60,a5),B.ka)
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.byY.gp(0)
d3.ap(b5,b0)
b0=new A.ar(B.U,B.T,B.W,B.X,B.V)
b0.r=D.BS.gp(0)
b0.b=B.ab
b0.c=2
d3.ap(b5,b0)
b6=a7?"HOME":"STOP "+a8
b7=new A.j_(new A.f_(b6,c3,c3,B.d5,c3,c3,c3,c3,c3,c3,D.fJY),B.a8,B.cg,new A.kb(1),c3,c3,c3,c3,B.ci,c3,B.cM)
b7.f3()
b0=b7.b
b1=b0.c
b0=b0.a.c
b7.a2(d3,new A.k(b4-b1/2,a2-b0.gb2(b0)/2))
if(a7)b8=c4.r===D.ael
else if(r===c4.w){b0=c4.r
b0=b0===D.Ye||b0===D.Bq
b8=b0}else b8=!1
if(a7){b0=c4.gho(0).gA0()
b9=(b0==null?c3:b0.c)===D.oB?1:0}else b9=[0,3,6,7,2,1,4,5][B.n.F(r,8)]
b0=c4.gqJ()
c0=b0.d<b0.c.length&&b8
c1=b8&&c4.r===D.Bq
b0=c0?C.hEP(c5,r):0
if(c1)b1=c4.ax?1:-0.3
else b1=a7&&b8?1:0.4
b2=b8&&c4.r===D.Ye?0.4:0
b3=c1&&c4.ax?0.5:0
if(a7&&b8)a7=new A.k(40,-110+Math.sin(g)*10)
else a7=c0?new A.k(44+Math.sin(h)*8,-66+Math.sin(c8)*10):c3
C.SX(d3,new A.k(q+4,f),0,b2,-0.8,-0.2,c3,a7,new A.k(q-200,w),b9,b0,0,0.85,b1,b3,c5+r,-0.3)}c9=c6*0.28
this.bIA(d3,new A.k(c9,a1-6),c5,d1,d4)
if(d1)for(w=c5*1.6,v=c9-90,u=a1-10,r=0;r<7;++r){c2=B.h.F(w+r/7,1)
$.T()
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.bwU.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v-c2*70,u-c2*18),6+c2*16,t)}if(c4.ay&&c4.r!==D.Yd)for(w=c5*1.2,v=c9+62,u=a1-40,r=0;r<5;++r){c2=B.h.F(w+r/5,1)
t=Math.sin(r+c8)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.5*(1-c2)).gp(0)
d3.O(new A.k(v+t*5,u-c2*50),4+c2*10,m)}if(c4.r===D.Bq&&c4.ax){b7=A.h9(c3,B.cM,c3,c3,c3,A.cY(c3,c3,c3,c3,c3,c3,c3,c3,c3,A.n(c3,c3,B.cU,c3,c3,c3,c3,c3,c3,c3,c3,24,c3,c3,B.u,c3,c3,!0,c3,c3,c3,c3,c3,A9.J2,c3,c3),"BEEP BEEP!"),B.a8,B.cg,c3,B.e4,B.ci)
b7.f3()
b7.a2(d3,new A.k(c9-b7.b.c/2+40,a0-96-Math.abs(Math.sin(c5*9))*6))}},
ccg(d,e,f,g){var w,v,u,t,s,r,q,p,o=A.ap(D.bt1,D.bmn,g)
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
t.r=D.a_U.gp(0)
d.ae(w,t)
for(w=v+0,t=u+-54,s=u+-72,u+=-76,r=0;r<4;++r){q=D.d3D[r]
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=D.a_U.gp(0)
p.c=4
p.d=B.bF
d.ag(new A.k(w,t),new A.k(v+q*24,s),p)
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=o.gp(0)
d.O(new A.k(v+q*26,u),10,p)}}else{w=e.Z(0,D.eDm)
$.T()
v=A.L()
v.r=D.bir.gp(0)
v.c=4
d.ag(e,w,v)
v=A.bX(e.Z(0,D.eDn),16,60)
w=A.L()
w.r=o.gp(0)
d.c3(v,w)}},
bIA(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5?Math.sin(a4*22)*1.6:Math.sin(a4*2)*0.4,d=this.b,a0=d.ay&&d.r!==D.Yd?0.045:0,a1=a2.c
J.bq(a1.save())
a1.translate(a3.a,a3.b+e)
a2.jL(0,a0)
for(w=0;w<2;++w){v=D.dxx[w]
u=d.ay&&d.r!==D.Yd&&v>0
J.bq(a1.save())
a1.translate(v,-4+(u?4:0))
t=u?15:18
$.T()
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.bxI.gp(0)
a2.O(B.J,t,s)
a1.rotate(d.CW/18*180/3.141592653589793,0,0)
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.bpQ.gp(0)
a2.O(B.J,9,s)
for(r=0;r<4;++r){t=r*3.141592653589793/2
s=Math.cos(t)
t=Math.sin(t)
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.br.gp(0)
q.c=2
a2.ag(B.J,new A.k(s*9,t*9),q)}a1.restore()}p=A.rd(D.fpt,B.fQ,B.fQ,B.hU,B.hD)
$.T()
t=A.L()
t.san(A.jJ(D.ezr,B.a9v,D.dmw,G.a5d,B.x,f))
a2.ap(p,t)
for(o=0;o<20;++o){t=-100+o*10
s=new A.ar(B.U,B.T,B.W,B.X,B.V)
s.r=D.dg0[B.n.F(o,4)].gp(0)
a2.aE(new A.a1(t,-26,t+10,-19),s)}n=d.r===D.Bq&&d.ax
m=[2,3,4,5]
for(t=a4*10,o=0;o<4;++o){s=-88+o*38
q=s+32
l=new A.a1(s,-66,q,-36)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(l,B.oY)),$.mx(),!0)
k=new A.ar(B.U,B.T,B.W,B.X,B.V)
k.r=D.Zy.gp(0)
a2.aE(l,k)
k=m[o]
j=n?1:0.35
i=n?0.5:0
h=d.ay&&d.r===D.Bq?1:0
g=n?Math.max(0,Math.sin(t+o))*6:0
C.SX(a2,new A.k(s+(q-s)/2,-10),g,h,0.5,-0.2,f,f,D.aNR,k,i,0,0.4,j,0,a4,0)
a1.restore()
j=A.bv(l,B.oY)
i=new A.ar(B.U,B.T,B.W,B.X,B.V)
i.r=D.alg.gp(0)
i.b=B.ab
i.c=2
a2.ap(j,i)}d=A.bv(D.Vx,B.oY)
t=A.L()
t.r=D.Zy.gp(0)
a2.ap(d,t)
J.bq(a1.save())
a1.clipRRect(A.mR(A.bv(D.Vx,B.oY)),$.mx(),!0)
C.SX(a2,new A.k(D.Vx.gbA().a,-10),0,0,0.7,-0.1,f,f,D.aNR,6,0,0,0.4,0.5,0,a4,0)
a1.restore()
t=A.bv(D.Vx,B.oY)
d=A.L()
d.r=D.alg.gp(0)
d.b=B.ab
d.c=2
a2.ap(t,d)
d=A.L()
d.r=Ab.O3.gp(0)
a2.O(D.eBy,4,d)
d=A.L()
d.r=D.Go.gp(0)
a2.aE(D.fqA,d)
for(w=0;w<3;++w){v=D.dxz[w]
d=A.bv(new A.a1(v,-96,v+28,-79),B.ka)
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
t.r=D.GC.gp(0)
a2.ap(d,t)}a1.restore()},
aF(d){return!1}}
C.aCg.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bhd.prototype={}
C.aCi.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bhe.prototype={}
C.aCj.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bhf.prototype={}
C.a7a.prototype={
C(d){var w=null
return new A.a6(1/0,this.c,A.b4(w,w,w,new C.bjM(w),B.aw),w)}}
C.bjM.prototype={
a2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a0.b,e=f*1.1
for(w=a0.a,v=e+0.5,u=0+f,t=e*0.15,s=f/2,r=e/2,q=f*0.8,p=e*0.85,o=x.v,f*=0.2,n=0,m=0;m<w;m+=e){l=D.dvn[B.n.F(n,6)]
k=$.T()
j=new A.ar(B.U,B.T,B.W,B.X,B.V)
j.r=l.gp(0)
d.aE(new A.a1(m,0,m+v,u),j)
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
aF(d){return!1}}
C.tO.prototype={
C(d){var w=null,v=x.p,u=A.a([A.aK(w,w,w,w,Ae.a4D,w,w,w,new C.bSK(d),w,w,w,w,w,w),A.E(A.c(this.c,w,1,B.a2,w,w,w,D.fHf,w,w,w),1)],v)
B.d.u(u,this.e)
return A.cc(w,D.Zj,A.r(w,A.bo(!0,A.x(A.a([D.c7u,new A.C(D.bJT,A.B(u,B.m,w,B.e,B.j,0,w,w),w),A.E(this.d,1)],v),B.m,w,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),B.f,w,w,D.baI,w,w,w,w,w,w,w,w),w,!1,!1,w,w)}}
C.IB.prototype={
C(d){var w=null,v=this.d,u=C.aRs(v),t=C.inj(v),s=B.c.j(0.08),r=A.p(18),q=A.M(B.cU.j(0.6),B.r,1.5),p=A.a([A.c("+"+this.c+" \u2b50 Family Stars",w,w,w,w,w,w,D.fJK,w,w,w)],x.p)
if(this.e)p.push(D.eFS)
p.push(B.ak)
p.push(A.c(u.b+" "+u.a+"  \xb7  "+v+" stars",w,w,w,w,w,w,B.h8,w,w,w))
if(t!=null)p.push(new A.C(B.qR,A.c(""+(t.c-v)+" more stars for "+t.b+" "+t.a,w,w,w,w,w,w,B.B3,w,w,w),w))
return A.r(w,A.x(p,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(s,w,q,r,w,w,B.o),w,w,w,w,B.bH,w,w,w)}}
C.WI.prototype={
S(){return new C.bmw(A.S(x.N,x.S),B.n.F(Date.now(),1e5))},
cYC(d){return this.f.$1(d)},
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
break}r=D.dkp[s]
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
case 5:if(u.c!=null)u.l(new C.e0G(u,n))
return A.h(null,v)}})
return A.i($async$Qc,v)},
uW(d){return this.coZ(d)},
coZ(d){var w=0,v=A.j(x.H),u=this,t
var $async$uW=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.a8(t,!1).cf(A.ek(new C.e0H(d),!1,null,x.H)),$async$uW)
case 2:u.r=B.n.F(Date.now(),1e5)
if(u.c!=null)u.Qc()
return A.h(null,v)}})
return A.i($async$uW,v)},
gb70(){var w,v,u,t=C.Nj(this.gTs()),s=A.a([],x.s)
for(w=t.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)s.push(B.a.i(w[u].b))
return s},
a3f(d){return this.cw8(d)},
cw8(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$a3f=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=A.a([],x.Y)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.H)(d),++s)r.push(d[s].aj())
w=2
return A.b(u.a.cYC(r),$async$a3f)
case 2:if(u.c!=null)u.l(new C.e0I(u,r))
return A.h(null,v)}})
return A.i($async$a3f,v)},
Pw(d){return this.bRl(d)},
bRl(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Pw=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=C.hhz(t.gTs())
if(d==null){s=Date.now()
r=A.a([],x.b)
q=new C.N1("g"+s,"",r)}else q=d
s=t.c
s.toString
r=x.fH
w=3
return A.b(A.a8(s,!1).cf(A.ek(new C.e0E(q),!1,null,r)),$async$Pw)
case 3:p=f
if(p==null){w=1
break}s=A.a([],x.c)
for(o=j.length,n=p.a,m=0;m<j.length;j.length===o||(0,A.H)(j),++m){l=j[m]
if(l.a!==n)s.push(l)}k=B.d.bp(j,new C.e0F(p))
o=s.length
B.d.ci(s,k<0?o:Math.min(k,o),p)
w=4
return A.b(t.a3f(A.cF(s,0,A.dv(2,"count",x.S),r).d5(0)),$async$Pw)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Pw,v)},
Yn(d,e){return this.bOW(0,e)},
bOW(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o
var $async$Yn=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:o=u.c
o.toString
w=4
return A.b(A.cp(null,null,!0,null,new C.e0D(e),o,null,!0,!0,x.y),$async$Yn)
case 4:w=g===!0?2:3
break
case 2:o=A.a([],x.c)
for(t=C.hhz(u.gTs()),s=t.length,r=e.a,q=0;q<t.length;t.length===s||(0,A.H)(t),++q){p=t[q]
if(p.a!==r)o.push(p)}w=5
return A.b(u.a3f(o),$async$Yn)
case 5:case 3:return A.h(null,v)}})
return A.i($async$Yn,v)},
aaS(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=h==null,n=o?new C.e0A(this,j):h
o=o?0.55:1
w=A.ap(g,B.w,0.45)
w.toString
w=A.a([g,w],x.O)
v=A.p(20)
u=A.M(B.aY,B.r,1)
t=A.a([new A.ad(0,B.I,g.j(0.35),B.cH,12)],x.V)
s=x.p
r=A.a([A.c(d,p,p,p,p,p,p,B.Wn,p,p,p),B.b7],s)
q=A.p(10)
r.push(A.r(p,A.c(i,p,p,p,p,p,p,D.fI5,p,p,p),B.f,p,p,new A.q(B.hL,p,p,q,p,p,B.o),p,p,p,p,B.CQ,p,p,p))
return A.ay(p,A.d0(A.r(p,A.x(A.a([A.B(r,B.m,p,B.e,B.j,0,p,p),B.b7,A.c(e,p,2,p,p,p,p,D.fPU,p,p,p),B.cT,A.c(f,p,3,B.a2,p,p,p,D.fIR,p,p,p)],s),B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(p,p,u,v,t,new A.ab(B.aC,B.aG,B.x,w,p,p),B.o),p,p,p,p,B.Ha,p,p,p),o),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,!1,B.a3)},
XR(d,e,f,g,h,i){return this.aaS(d,e,f,g,h,i,null)},
C(a2){var w,v,u,t,s=this,r=null,q=C.Nj(s.gTs()),p=s.gTs(),o=C.aRs(s.e),n=C.hhz(p),m=s.a.e&&J.aa(p.z)<2,l=new C.e0J(s),k=C.hIy(p,1).length,j=C.hII(p,1).length,i=C.hJD(p,1).length,h=B.c.j(0.07),g=A.p(20),f=A.M(B.cU.j(0.5),B.r,1),e=A.c(o.b,r,r,r,r,r,r,I.acn,r,r,r),d=A.c(o.a,r,r,r,r,r,r,D.fNo,r,r,r),a0=q.b.length,a1=x.p
g=A.r(r,A.B(A.a([e,B.bb,A.E(A.x(A.a([d,A.c(a0>=3?"The games are made from the "+a0+" people in this tree.":"Add at least 3 people to the tree for games about your own family. Until then the elders teach culture.",r,r,r,r,r,r,B.WF,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),1),A.x(A.a([A.c(""+s.e,r,r,r,r,r,r,B.rt,r,r,r),D.hax],a1),B.m,r,B.e,B.j,0,B.p)],a1),B.m,r,B.e,B.j,0,r,r),B.f,r,r,new A.q(h,r,f,g,r,r,B.o),r,r,r,r,B.bH,r,r,r)
f=s.XR("\ud83c\udfaf","Family Kahoot","Race the clock. Answer fast, keep a streak, climb the podium against your family.",B.ax,new C.e0K(s,p),l.$1("kahoot"))
h=s.XR("\ud83d\udd25","Fireside Stories","Sit by the fire in the village. The elder teaches, the children answer.",D.lz,new C.e0L(s,p),l.$1("fire"))
a0=s.XR("\ud83e\uddfa","Calabash Catch","Gourds with the answers fall from the baobab. Slide the basket under the right one!",B.uA,new C.e0M(s,p),l.$1("catch"))
j=j!==0?new C.e0P(s,p):r
j=s.aaS("\ud83c\udf31","Plant the Tree","Drag the children onto the branches under their parent and watch the tree grow.",B.hZ,j,l.$1("plant"),"Add a parent with two children, and one more person.")
i=i!==0?new C.e0Q(s,p):r
i=s.aaS("\ud83c\udfad","Who Am I?","A shadow turns into a face as the clues come. Who is hiding in it?",B.m_,i,l.$1("who"),"Add at least 3 people with some facts about them (parents, jobs, birthplaces).")
e=s.XR("\ud83d\ude8c","Safari Journey","Ride a bus across the savanna to the elder village. A villager asks a question at every stop. A wrong answer is a flat tyre!",B.ez,new C.e0R(s,p),l.$1("journey"))
k=k!==0?new C.e0S(s,p):r
k=A.a([g,B.aO,D.hes,B.Q,A.ld(0.98,A.a([f,h,a0,j,i,e,s.aaS("\ud83c\udf33","Line Up","The family stands under the baobab. Swap them into a line, oldest to youngest.",B.eP,k,l.$1("lineup"),"Add a parent with two children, or a family with more than one generation."),s.XR("\ud83c\udfeb","Village School","Sit with the children while the elder writes the questions on the chalkboard. A real test with a report card.",B.de,new C.e0T(s,p),l.$1("school"))],a1),2,12,12,r,B.eg,!0),B.dr,A.B(A.a([D.bLE,A.c(""+n.length+" of 2",r,r,r,r,r,r,D.fIa,r,r,r)],a1),B.m,r,B.e,B.j,0,r,r),B.Q],a1)
for(j=n.length,w=0;i=n.length,w<i;n.length===j||(0,A.H)(n),++w){v=n[w]
i=B.c.j(0.07)
h=new A.aL(18,18)
u=new A.az(B.aY,1,B.r,-1)
g=B.a.i(v.b)
g=A.a([D.fWE,B.bb,new A.bz(1,B.ba,A.x(A.a([A.c(g.length===0?"Untitled game":g,r,1,B.a2,r,r,r,B.hr,r,r,r),A.c(""+v.gaq3(0).length+" questions \xb7 Kahoot style",r,r,r,r,r,r,B.B3,r,r,r)],a1),B.B,r,B.e,B.j,0,B.p),r)],a1)
if(v.gaq3(0).length>=2){f=D.lA.j(0.2)
t=new A.az(D.lA,1,B.r,-1)
g.push(A.ay(r,A.r(r,A.W(B.fO,D.lA,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bE(t,t,t,t),r,r,r,B.a7),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e0U(s,v,p),r,r,r,r,r,r,!1,B.a3))}if(s.a.e){f=B.cU.j(0.2)
t=new A.az(B.cU,1,B.r,-1)
f=A.ay(r,A.r(r,A.W(B.j3,B.cU,r,r,r,20),B.f,r,r,new A.q(f,r,new A.bE(t,t,t,t),r,r,r,B.a7),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e0V(s,v),r,r,r,r,r,r,!1,B.a3)
e=B.iD.j(0.2)
t=new A.az(B.iD,1,B.r,-1)
B.d.u(g,A.a([B.b8,f,B.b8,A.ay(r,A.r(r,A.W(B.ex,B.iD,r,r,r,20),B.f,r,r,new A.q(e,r,new A.bE(t,t,t,t),r,r,r,B.a7),r,38,r,r,r,r,r,38),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e0W(s,v),r,r,r,r,r,r,!1,B.a3)],a1))}k.push(A.r(r,new A.c2(B.aK,B.e,B.j,B.m,r,B.p,r,0,g,r),B.f,r,r,new A.q(i,r,new A.bE(u,u,u,u),new A.bb(h,h,h,h),r,r,B.o),r,r,r,B.d7,B.bg,r,r,r))}if(s.a.e){j=m?new C.e0N(s):new C.e0O(a2)
i=A.p(18)
h=A.M(m?B.cU:B.aY,B.r,2)
g=m?B.cU.j(0.12):B.dq
f=m?"\uff0b Make your own game  ("+(2-n.length)+" left)":"Both games are made"
k.push(A.ay(r,A.r(r,A.at(A.c(f,r,r,r,r,r,r,A.n(r,r,m?B.cU:B.aF,r,r,r,r,r,r,r,r,15,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),r,r,r),B.f,r,r,new A.q(g,r,h,i,r,r,B.o),r,r,r,r,B.a18,r,r,r),B.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,j,r,r,r,r,r,r,!1,B.a3))}else if(i===0)k.push(D.hfj)
k.push(B.ay)
k.push(D.auz)
return new C.tO("Family Games \xb7 "+p.b,A.cj(k,r,r,D.bFX,r,r,B.ah,!1),B.f9,r)}}
C.a0w.prototype={
a8(){return"_KPhase."+this.b}}
C.amJ.prototype={
S(){return new C.amK(D.b2B)},
gd3(){return this.e}}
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
aQr(){var w=this,v=w.ax
if(v!=null)v.a5(0)
w.l(new C.bSV(w))
v=w.at
if(v!=null)v.a5(0)
w.at=A.dD(B.ff,new C.bSW(w))},
LR(d){var w
if(this.d!==D.adR)return
w=this.at
if(w!=null)w.a5(0)
this.b6X(d)},
b6X(d){var w,v=this,u={},t=v.a.w[v.e]
u.a=0
if(d===t.c){w=++v.r
v.w=Math.max(v.w,w);++v.x
w=B.h.R(500+500*B.h.D(v.as/t.r,0,1))+100*Math.min(w-1,5)
u.a=w
v.f+=w}else v.r=0
v.l(new C.bT0(u,v,d))
u=v.ax
if(u!=null)u.a5(0)
v.ax=A.cG(B.uH,v.giN(v))},
cL8(d){var w=this
if(w.d!==D.XJ)return
if(w.e+1>=w.a.w.length)w.Z6()
else{w.l(new C.bT1(w))
w.aQr()}},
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
cLW(){var w,v,u,t,s=this,r=s.a,q=new A.e5()
q.d_(r.w.length*31+B.a.gX(r.f))
w=s.a.w.length*900
v=A.a([new A.aX("You",s.f,!0)],x.bd)
r=A.A(s.a.x,x.N)
B.d.eG(r,q)
for(r=A.cF(r,0,A.dv(4,"count",x.S),A.U(r).c),u=r.$ti,r=new A.bN(r,r.gI(0),u.k("bN<ak.E>")),u=u.k("ak.E");r.A();){t=r.d
if(t==null)t=u.a(t)
v.push(new A.aX(t,B.h.R(w*(0.35+q.ah()*0.5)),!1))}B.d.b_(v,new C.bT2())
return v},
C(d){var w,v,u=this,t=null,s=u.a.c,r=u.d
A:{if(D.b2B===r){w=A.a([D.haV,B.Y,A.c(s,t,t,t,t,t,t,B.acu,B.K,t,t)],x.p)
v=u.a.d
if(v.length!==0)w.push(A.c(v,t,t,t,t,t,t,D.fIi,t,t,t))
w.push(B.ay)
w.push(A.c(""+u.a.w.length+" questions. The faster you answer, the more points you win. Keep a streak for a bonus.",t,t,t,t,t,t,B.B9,B.K,t,t))
w.push(B.ee)
w.push(C.ux("Play",u.gf7(u),B.cU,B.fO,D.fA))
w=A.at(new A.C(B.eA,A.x(w,B.m,t,B.e,B.O,0,B.p),t),t,t,t)
break A}if(D.b2C===r){w=A.at(A.c(""+u.z,t,t,t,t,t,t,D.fQo,t,t,t),t,t,t)
break A}if(D.adR===r||D.XJ===r){w=u.crx()
break A}if(D.b2D===r){w=u.cch()
break A}w=t}return new C.tO(s,w,B.f9,t)},
crx(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d===D.XJ,h=k.y,g=k.a.w,f=k.e,e=h===g[f].c
h=x.p
g=A.a([A.c(""+(f+1)+"/"+g.length,j,j,j,j,j,j,D.aXB,j,j,j),B.b7],h)
f=k.r
if(f>=2)g.push(A.c("\ud83d\udd25 "+f+" in a row",j,j,j,j,j,j,D.Lw,j,j,j))
g.push(B.ar)
f=A.p(14)
g.push(A.r(j,A.c(""+k.f,j,j,j,j,j,j,B.kd,j,j,j),B.f,j,j,new A.q(B.bC,j,j,f,j,j,B.o),j,j,j,j,A2.CE,j,j,j))
g=A.B(g,B.m,j,B.e,B.j,0,j,j)
f=A.p(6)
w=i?0:B.h.D(k.as/k.a.w[k.e].r,0,1)
f=A.bB(f,A.kk(B.bC,j,k.as<5?B.iD:B.cU,9,j,w,j),B.ap)
w=A.p(22)
v=A.M(B.cU,B.r,3)
if(i){if(k.y<0)u="Time's up!"
else u=e?"Correct! +"+k.Q:"Not this time"
u=A.x(A.a([A.c(u,j,j,j,j,j,j,A.n(j,j,e?D.lA:G.nm,j,j,j,j,j,j,j,j,24,j,j,B.u,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.Q,A.c(k.a.w[k.e].d,j,j,j,j,j,j,D.fHn,B.K,j,j)],h),B.m,j,B.e,B.O,0,B.p)}else u=A.c(k.a.w[k.e].a,j,j,j,j,j,j,D.fSt,B.K,j,j)
w=A.E(A.r(j,A.at(u,j,j,j),B.f,j,j,new A.q(D.qB,j,v,w,j,j,B.o),j,j,j,j,B.f7,j,j,1/0),3)
v=A.a([],h)
for(u=k.giN(k),t=0;s=k.a.w[k.e],r=s.b,t<r.length;++t){q=i?u:new C.bT_(k,t)
p=i&&t!==s.c&&t!==k.y?0.3:1
o=B.n.F(t,4)
n=D.aEG[o]
m=new A.aL(16,16)
l=new A.az(i&&t===s.c?B.c:B.L,4,B.r,-1)
r=A.a([A.c(D.aEY[o],j,j,j,j,j,j,D.fJj,j,j,j),B.ar,new A.bz(1,B.ba,A.c(r[t],j,3,B.a2,j,j,j,D.fIf,j,j,j),j)],h)
if(i&&t===k.a.w[k.e].c)r.push(R.at4)
if(i&&t===k.y&&t!==k.a.w[k.e].c)r.push(D.c_x)
v.push(A.ay(j,new A.Te(A.r(j,new A.c2(B.aK,B.e,B.j,B.m,j,B.p,j,0,r,j),B.f,j,j,new A.q(n,j,new A.bE(l,l,l,l),new A.bb(m,m,m,m),O.aD3,j,B.o),j,j,j,j,B.ew,j,j,j),p,B.b4,B.a4,j,j),B.y,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,q,j,j,j,j,j,j,!1,B.a3))}h=A.a([g,B.ak,f,B.ad,w,B.ad,A.E(A.ld(1.45,v,2,10,10,j,B.eg,!1),4)],h)
if(i)h.push(D.eF4)
return new A.C(D.anf,A.x(h,B.m,j,B.e,B.j,0,B.p),j)},
cch(){var w,v,u,t,s,r,q,p=this,o=null,n=p.cLW(),m=x.p,l=A.a([D.beF,A.at(A.c(""+p.x+" of "+p.a.w.length+" right",o,o,o,o,o,o,B.rt,o,o,o),o,o,o),A.at(A.c(""+p.f+" points \xb7 best streak "+p.w,o,o,o,o,o,o,D.Ws,o,o,o),o,o,o),B.aO],m)
for(w=0;w<n.length;++w){v=n[w].c?B.cU.j(0.25):B.dq
u=new A.aL(14,14)
t=n[w]
s=t.c
r=new A.az(s?B.cU:B.bC,1,B.r,-1)
q=A.c(w<3?D.dmO[w]:""+(w+1),o,o,o,o,o,o,B.q8,o,o,o)
s=s?B.u:B.P
l.push(A.r(o,new A.c2(B.aK,B.e,B.j,B.m,o,B.p,o,0,A.a([new A.a6(34,o,q,o),new A.bz(1,B.ba,A.c(t.a,o,o,o,o,o,o,new A.I(!0,B.c,o,o,o,o,16,s,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o),A.c(""+t.b,o,o,o,o,o,o,B.kd,o,o,o)],m),o),B.f,o,o,new A.q(v,o,new A.bE(r,r,r,r),new A.bb(u,u,u,u),o,o,B.o),o,o,o,B.cy,B.fm,o,o,o))}l.push(B.Y)
m=p.ay
v=p.ch
if(v===0)v=m
l.push(new C.IB(m,v,p.CW,o))
l.push(B.aO)
l.push(A.at(C.ux("Back to the games",new C.bSX(p),B.cU,B.jx,D.fA),o,o,o))
return A.cj(l,o,o,B.f7,o,o,B.ah,!1)}}
C.Un.prototype={
S(){return new C.amG(A.S(x.de,x.er))}}
C.amG.prototype={
gDU(){var w,v=this,u=v.d
if(u===$){w=C.hno(v.a.c.aj())
v.d!==$&&A.bD()
v.d=w
u=w}return u},
gm4(d){var w,v,u=this,t=u.e
if(t===$){w=u.gDU().b
v=$.aA()
u.e!==$&&A.bD()
t=u.e=new A.aw(new A.bh(w,B.b6,B.aN),v)}return t},
cfp(d){return this.f.bX(0,d,new C.bSv(d))},
a1(){this.a3()
var w=this.gDU().c
if(w.length===0)w.push(C.h8Z(null,0,20,""))},
t(){var w,v,u=this.gm4(0)
u.W$=$.aA()
u.V$=0
for(u=this.f,u=new A.du(u,u.r,u.e);u.A();)for(w=J.aJ(u.d);w.A();){v=w.gN(w)
v.W$=$.aA()
v.V$=0}this.a4()},
cKZ(){if(this.gDU().c.length>=12)return
this.l(new C.bSw(this))},
jA(d){var w,v,u=this,t=u.gDU()
t.b=B.a.i(u.gm4(0).a.a)
w=t.gaq3(0)
if(t.b.length===0||w.length<2){u.c.L(x.q).f.T(D.fAy)
return}v=t.c
B.d.a6(v)
B.d.u(v,w)
v=u.c
v.toString
A.a8(v,!1).P(t)},
C(d){var w,v,u=this,t=null,s=new C.bSG(),r=x.p,q=A.a([A.bM(!1,D.h0C,t,t,!0,t,t,t,u.gbqF(u),t,t)],r),p=A.a([D.heY,B.ad,A.aQ(t,B.M,!1,t,!0,B.t,t,A.aR(),u.gm4(0),t,t,t,t,t,2,s.$1("Name of the game"),B.y,!0,t,!0,t,!1,t,B.am,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.ag,t,t,t,t,t,t,t,t,t,t,t,B.h8,!0,B.a8,t,B.as,t,t,t,t),B.ay],r)
for(w=0;v=u.gDU().c.length,w<v;++w)B.d.u(p,A.a([new A.fq(new C.bSF(u,w,s),t)],r))
if(v<12)p.push(A.at(C.ux("\uff0b Add a question",u.gcKY(),B.aY,t,B.c),t,t,t))
return new C.tO("Make your game",A.cj(p,t,t,D.bFU,t,t,B.ah,!1),q,t)}}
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
return A.b(C.hkm(r,t.e,!1,s.w,new C.e2l(u),null,s),$async$wQ)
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
return A.b(C.hkm(r,t.e,!0,s.w,new C.e2k(u),null,s),$async$a1n)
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
if(n)q.l(new C.e2n(q,p))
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
return A.b(C.Ht(q.a.c).d4(0,B.qN),$async$x0)
case 12:o=e
if(q.c==null){r=[1]
w=10
break}q.l(new C.e2o(q,o))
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
if(q.c!=null&&q.e)q.l(new C.e2p(q))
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
o.L(s).f.T(D.fA8)
w=3
return A.b(C.Ht(t.a.c),$async$PS)
case 3:r=e
w=4
return A.b(C.fZD(t.a.c,r),$async$PS)
case 4:q=e
w=5
return A.b(C.Ht(t.a.c),$async$PS)
case 5:p=e
if(t.c==null){w=1
break}t.l(new C.e2j(t,p))
o=t.c.L(s).f
s=A.c(q?"Family trees synced \u2014 "+J.aa(t.d)+" tree(s) on this phone and in the database.":"Could not sync to database. Run supabase/family_trees_table.sql in Supabase, then try again.",null,null,null,null,null,null,null,null,null,null)
o.T(A.b6(null,null,null,q?B.dZ:B.dD,null,B.t,null,s,null,B.lg,null,null,null,null,null,null,null,null,null,null))
t.a.qD()
case 1:return A.h(u,v)}})
return A.i($async$PS,v)},
Ja(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Ja=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iwd(l),$async$Ja)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s.a)
if(r.length===0){w=1
break}q=C.hZ5(t.a.e)
l=t.c
l.toString
p=t.a
o=p.d
w=4
return A.b(C.b1Z(q,p.e,l,"Each family tree costs $"+B.h.a7(q,2)+" (one-time per tree).",t.a.f,"Create Family Tree",o),$async$Ja)
case 4:if(!e||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
p=C.hEZ(r)
o=Date.now()
n=t.a.c
m=new C.lc(l,r.toUpperCase(),p,!0,B.M,D.DV,new A.Y(o,0,!1),0,n,D.uS,B.cb)
w=5
return A.b(C.a4B(n,m),$async$Ja)
case 5:w=6
return A.b(t.x0(),$async$Ja)
case 6:t.a.bU()
t.a.qD()
if(t.c==null){w=1
break}t.FI(m)
case 1:return A.h(u,v)}})
return A.i($async$Ja,v)},
FI(d){return this.ckh(d)},
ckh(d){var w=0,v=A.j(x.H),u=this,t,s,r,q,p,o,n,m,l,k
var $async$FI=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=A
k=J
w=2
return A.b(C.Bt(u.a.c),$async$FI)
case 2:n=l.nM(k.dM(f,new C.e2m(d)))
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
return A.b(C.a4B(u.a.c,o),$async$FI)
case 6:case 5:w=7
return A.b(u.x0(),$async$FI)
case 7:u.a.qD()
return A.h(null,v)}})
return A.i($async$FI,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=new C.uk(p)
if(r.e)return A.at(A.od(q,p?B.bs:B.br,q,q,q,q,q,q,q,q),q,q,q)
if(J.ca(r.d)){w=p?B.ei:B.c
v=A.p(15)
u=A.aI(!1,B.a4,!0,q,A.aM(!1,q,!0,A.r(q,D.bYd,B.f,q,q,new A.q(B.b3.j(0.12),q,A.M(B.b3,B.r,2),q,q,q,B.a7),q,52,q,q,q,q,q,52),B.cA,!0,q,q,q,q,q,q,q,q,q,q,q,r.gcjk(),q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)
t=A.c("No Family Trees Yet",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
return new C.Gy(A.r(q,A.x(A.a([u,B.aO,t,B.Q,A.c("Create a family tree with names, photos, notes, and generations.",q,q,q,q,q,q,A.n(q,q,p?B.bs:B.br,q,q,q,q,q,q,q,q,14,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q),B.ee,A.bR(D.hi3,q,r.gaTH(),A.br(B.bV,q,q,q,q,q,Q.aoj,q,new A.bc(A.p(12),B.a1),q,q,q))],x.p),B.m,q,B.e,B.j,0,B.p),B.f,q,q,new A.q(w,q,q,v,q,q,B.o),q,q,q,q,D.bID,q,q,1/0),15,B.ae,1.05,D.adF,q)}w=J.aa(r.d)
v=x.p
w=A.a([A.c("Family Trees ("+w+")",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,16,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.b7],v)
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.Du,B.b3,q,q,q,q),q,q,q,new C.e2r(r),q,q,q,q,"Sync family trees with database",q))
if(J.cM(r.d))w.push(A.aK(q,q,q,q,A.W(B.zM,B.b3,q,q,q,q),q,q,q,r.gahB(),q,q,q,q,"Transfer / backup file",q))
w.push(A.dp(E.atZ,q,D.fYY,r.gaTH(),A.br(B.bV,q,q,q,q,q,q,q,q,q,q,q)))
p=A.B(w,B.m,q,B.e,B.j,0,q,q)
w=A.a([],v)
for(s=0;s<J.aa(r.d);++s){u=A.a([],v)
if(s>0)u.push(B.ad)
u.push(new C.Gy(r.cH6(J.t(r.d,s),o),14,B.ae,1,D.adF,q))
B.d.u(w,u)}return A.x(A.a([p,B.ay,A.x(w,B.m,q,B.e,B.j,0,B.p)],v),B.B,q,B.e,B.j,0,B.p)},
cH6(d,e){var w=null,v=e.a,u=v?B.ei:B.c,t=A.p(14),s=A.M((v?B.eq:B.bO).j(0.55),B.r,1),r=A.a([new A.ad(0,B.I,B.w.j(v?0.35:0.08),B.eH,10)],x.V),q=A.p(14),p=A.r(w,D.bXi,B.f,w,w,new A.q(B.b3.j(0.15),w,w,A.p(12),w,w,B.o),w,48,w,w,w,w,w,48),o=A.c(d.b,w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),n=d.gar3(),m=d.d?"":" \xb7 Public",l=d.y===D.kT?" \xb7 View only":"",k=x.p
l=A.E(A.x(A.a([o,B.bD,A.c(""+n+" members \xb7 Code: "+d.c+m+l,w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],k),B.B,w,B.e,B.j,0,B.p),1)
return A.r(w,A.aI(!1,B.a4,!0,w,A.aM(!1,q,!0,new A.C(B.bH,A.B(A.a([p,B.bb,l,A.W(B.PG,v?B.bs:B.br,w,w,w,w)],k),B.m,w,B.e,B.j,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.e2q(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj),B.f,w,w,new A.q(u,w,s,t,r,w,B.o),w,w,w,w,w,w,w,1/0)}}
C.arH.prototype={
S(){return new C.aFE(A.a([],x._),A.aS(x.N),A.cEm())},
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
return A.b(A.cp(null,null,!0,null,new C.e1M(r),s,null,!0,!0,x.y),$async$a4q)
case 3:if(e!==!0||t.c==null){w=1
break}t.KM()
t.l(new C.e1N(t,r))
w=4
return A.b(t.uS(),$async$a4q)
case 4:t.a.bU()
t.z5(r?"Family tree is now private.":"Family tree is now public for all users.")
case 1:return A.h(u,v)}})
return A.i($async$a4q,v)},
cwJ(d,e,f){var w=this,v=w.y,u=w.d
u===$&&A.d()
u=u.a
if(v===u&&w.x)return
w.x=!0
w.y=u
$.aU.ry$.push(new C.e1H(w,f,d,e))},
aVX(d,e,f){var w,v,u=d.a,t=e.a,s=d.b,r=e.b,q=Math.min(1,Math.max(0.45,Math.min(u/t,s/r)))
t*=q
w=t<=u?(u-t)/2:u/2-f*q
u=r*q
v=u<=s?(s-u)/2:8
u=A.dA()
u.en(w,v,0,1)
u.kZ(q,q,1,1)
this.w.sp(0,u)},
bdr(d,e){var w,v,u,t,s=this.w,r=s.a,q=new A.eP(new Float64Array(16))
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
case 2:t=s.nM(r.dM(e,new C.e18(u)))
if(t!=null&&u.c!=null)u.l(new C.e19(u,t))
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
return A.b(C.hkm(o,t,!1,r,new C.e1q(u),q.a,s),$async$wQ)
case 2:n=A
m=J
w=3
return A.b(C.Ht(u.a.c),$async$wQ)
case 3:p=n.nM(m.dM(e,new C.e1r(u)))
if(p!=null&&u.c!=null)u.l(new C.e1s(u,p))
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
return A.b(C.a4B(t,s),$async$uS)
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
return A.b(C.ixs(q,"Save",t.d.b,"Family tree name","Edit family tree name"),$async$a2W)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=B.a.i(s).toUpperCase()
if(r.length===0){w=1
break}t.KM()
t.l(new C.e1G(t,r))
w=4
return A.b(t.uS(),$async$a2W)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a2W,v)},
b3K(){var w=this.c
w.toString
A.a8(w,!1).cf(A.ek(new C.e1n(this),!1,null,x.H))},
a1B(){return this.ckj()},
ckj(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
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
q=new A.X(s,new C.e1D(),A.U(s).k("X<1>")).gI(0)
s=A.ey([0,2,3,4,5,6,8,r],x.S)
p=A.A(s,s.$ti.k("ck.E"))
B.d.fA(p)
s=t.c
s.toString
w=3
return A.b(A.bW(B.L,null,new C.e1E(n,t,new C.uk(m.ax.a===B.H),p,q),s,!0,!0,!0,null,!1,!1,x.bn),$async$a1B)
case 3:o=e
if(o==null||t.c==null){w=1
break}w=o.b!==t.d.w?4:5
break
case 4:t.KM()
t.l(new C.e1F(t,o))
w=6
return A.b(t.uS(),$async$a1B)
case 6:case 5:if(o.a&&t.c!=null)t.b3K()
case 1:return A.h(u,v)}})
return A.i($async$a1B,v)},
Xd(d){return this.bE0(d)},
bE0(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Xd=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
r===$&&A.d()
if(!C.uy(r,t.a.c)){t.z5("View only \u2014 you cannot add members to this shared tree.")
w=1
break}r=t.c
r.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e0X(t,d),r,null,!0,!0,x.P),$async$Xd)
case 3:s=f
if(s==null){w=1
break}t.KM()
t.l(new C.e0Y(t,s))
w=4
return A.b(t.uS(),$async$Xd)
case 4:case 1:return A.h(u,v)}})
return A.i($async$Xd,v)},
a4J(d){return this.cJn(d)},
cJn(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$a4J=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.Q(s)
t=u.c
t.toString
w=2
return A.b(A.cp(null,null,!0,null,new C.e1P(u,d,new C.uk(s.ax.a===B.H)),t,null,!0,!0,x.H),$async$a4J)
case 2:return A.h(null,v)}})
return A.i($async$a4J,v)},
cgA(d){var w=this,v=w.d
v===$&&A.d()
if(C.uy(v,w.a.c))w.Px(d)
else w.a4J(d)},
ak0(d,e){return this.cAI(d,e)},
cAI(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$ak0=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
r=A.Q(r)
s=t.c
if(s==null){w=1
break}w=3
return A.b(A.cp(null,null,!0,null,new C.e1J(new C.uk(r.ax.a===B.H),d,e),s,null,!0,!0,x.H),$async$ak0)
case 3:case 1:return A.h(u,v)}})
return A.i($async$ak0,v)},
Jf(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$Jf=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:o=t.d
o===$&&A.d()
w=o.y===D.kT?3:5
break
case 3:w=6
return A.b(C.h75(t.a.c),$async$Jf)
case 6:s=e
o=t.a
r=C.hsg(o.e,o.c)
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
return A.b(A.m3(o,"Cancel","Remove",q.y===D.kT?'This removes "'+p+"\" from this phone only. The creator's copy is not affected.":'Delete "'+p+'" permanently? This cannot be undone.',"Remove family tree?"),$async$Jf)
case 10:if(!e||t.c==null){w=1
break}w=11
return A.b(C.aRw(t.a.c,t.d.a),$async$Jf)
case 11:t.a.bU()
o=t.c
if(o==null){w=1
break}A.kI(o,null)
case 1:return A.h(u,v)}})
return A.i($async$Jf,v)},
abJ(d){return this.bPc(d)},
bPc(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$abJ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p={}
o=t.d
o===$&&A.d()
if(!C.uy(o,t.a.c)){w=1
break}s=t.d.f
r=d.e
p.a=r
if(r==null||!B.d.aS(s,new C.e0Z(p))){o=A.U(s)
p.a=A.nM(new A.cR(new A.X(s,new C.e1_(d),o.k("X<1>")),new C.e10(),o.k("cR<1,m>")))}q=p.a
if(q==null)q=d.d
t.KM()
t.l(new C.e11(t,s,d,q))
w=3
return A.b(t.uS(),$async$abJ)
case 3:t.z5(d.b+" was removed. Tap Undo to bring them back.")
case 1:return A.h(u,v)}})
return A.i($async$abJ,v)},
Px(d){return this.bRp(d)},
bRp(d){var w=0,v=A.j(x.H),u,t=this,s,r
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
return A.b(A.cp(null,null,!0,null,new C.e15(t,d),r,null,!0,!0,x.P),$async$Px)
case 6:s=f
if(s==null){w=1
break}t.KM()
t.l(new C.e16(t,s))
w=7
return A.b(t.uS(),$async$Px)
case 7:case 1:return A.h(u,v)}})
return A.i($async$Px,v)},
cHy(){var w=this,v=w.d
v===$&&A.d()
if(!C.uy(v,w.a.c))return
if(w.e.length===0)return
w.l(new C.e1O(w))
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
p=A.bA(new A.O(q,t.gcf5(),A.U(q).k("O<1,m>")).c_(0,new C.e1i()),!0,x.N)
q=t.c
q.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.e1j(t,new C.uk(n.ax.a===B.H),p,r),q,null,!0,!0,x.y),$async$a_c)
case 3:o=e
r.W$=s
r.V$=0
if(o!==!0||t.c==null){w=1
break}t.KM()
t.l(new C.e1k(t,p))
w=4
return A.b(t.uS(),$async$a_c)
case 4:t.z5("Collaborators updated.")
case 1:return A.h(u,v)}})
return A.i($async$a_c,v)},
cf6(d){return B.a.i(d.toLowerCase())},
cj6(){var w,v,u,t,s,r=this,q=r.c
q.toString
w=r.a.c
v=r.d
v===$&&A.d()
u=C.uy(v,w)
t=r.d
s=C.ilO(t)
C.iwh(q,t.b,u,C.ilN(r.d),s,v.a,w)},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.uk(n),l=p.d
l===$&&A.d()
l=l.f
w=new A.X(l,new C.e1W(),A.U(l).k("X<1>")).gI(0)
l=n?B.c4:B.j_
v=A.W(B.a2X,n?B.bs:B.br,o,o,o,18)
u=x.p
v=A.a([new A.C(A0.CF,A.aM(!1,o,!0,new A.C(B.hv,A.B(A.a([v,B.b8,A.c("Back to Family Trees",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,o,o,o,B.a6,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),B.m,o,B.e,B.O,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.e1X(p,d),o,o,o,o,o,o,o),o),new A.C(B.nE,p.c1s(m),o)],u)
if(p.d.y===D.kT){t=B.E9.j(0.15)
s=A.p(12)
r=A.M(B.E9.j(0.45),B.r,1)
q=C.Hr(p.d,p.a.c)
v.push(new A.C(B.z2,A.r(o,A.B(A.a([D.c1E,B.ar,A.E(A.c("View only \u2014 shared by "+q+". You can keep up to 2 shared trees. Tap a member to view details.",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,12,o,o,B.a6,o,1.35,!0,o,o,o,o,o,o,o,o),o,o,o),1)],u),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(t,o,r,s,o,o,B.o),o,o,o,o,B.hj,o,o,1/0),o))}u=A.a([A.c("Family Tree",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,15,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b7],u)
if(C.uy(p.d,p.a.c)&&p.e.length!==0)u.push(new C.GK("Undo",B.pN,p.gcHx(),m,o,o))
u.push(new C.GK("Family Book",E.aqB,p.gcj5(),m,B.ws,o))
u.push(new C.GK("Family games",B.r8,p.gcjf(),m,B.ax,o))
if(C.uy(p.d,p.a.c))u.push(new C.GK("Display settings",Ah.Ik,p.gcki(),m,B.b5,o))
u.push(new C.GK("Sync",B.zM,p.gahB(),m,o,o))
t=p.d
if(t.y===D.kT||C.aRy(t,p.a.c)){t=p.d.y===D.kT?"Remove shared tree":"Delete tree"
u.push(new C.GK(t,B.ex,p.gbPm(),m,B.iD,o))}if(C.uy(p.d,p.a.c))u.push(new C.GK("Add member",B.zG,new C.e1Y(p),m,B.bV,o))
v.push(new A.C(Q.anp,A.B(u,B.m,o,B.e,B.j,0,o,o),o))
if(p.d.gar3()===0){u=A.at(A.c("Add your first member to build the tree.",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o)
n=u}else n=A.ch(new C.e1Z(p,m))
v.push(A.E(n,1))
if(w>0){n=p.f
u=A.W(n?B.a30:B.PH,o,o,o,o,o)
v.push(A.at(A.iA(u,A.c(n?"Hide hidden members":""+w+" hidden",o,o,o,o,o,o,o,o,o,o),new C.e2_(p),o),o,o,o))}return A.cc(o,l,A.bo(!0,A.x(v,B.B,o,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),o,!1,!1,o,o)},
c1s(d){var w,v,u,t,s,r,q,p,o,n=this,m=null
n.d===$&&A.d()
w=A.p(22)
v=A.a([new A.ad(0,B.I,B.hJ.j(0.35),B.e_,18)],x.V)
u=A.p(22)
t=A.ao(-26,A.W(B.zF,B.c.j(0.08),m,m,m,130),m,m,m,-18,m,m)
s=A.aI(!1,B.a4,!0,m,A.aM(!1,m,!0,A.r(m,D.c4O,B.f,m,m,new A.q(B.c.j(0.16),m,A.M(B.c.j(0.45),B.r,1.5),m,m,m,B.a7),m,46,m,m,m,m,m,46),B.cA,!0,m,m,m,m,m,m,m,m,m,m,m,n.gahB(),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)
r=n.d
q=A.c(r.b,m,1,B.a2,m,m,m,D.fKp,m,m,m)
r=r.gar3()
p=n.d.gar3()===1?"member":"members"
o=x.p
p=A.a([s,B.bb,A.E(A.x(A.a([q,B.bD,A.c(""+r+" "+p,m,m,m,m,m,m,A.n(m,m,B.c.j(0.8),m,m,m,m,m,m,m,m,12.5,m,m,B.a6,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.B,m,B.e,B.j,0,B.p),1)],o)
if(C.uy(n.d,n.a.c))p.push(A.aK(m,m,m,m,D.c1R,m,m,m,n.gcu3(),m,m,m,m,"Rename",m))
s=A.B(p,B.m,m,B.e,B.j,0,m,m)
r=n.d.d
q=r?B.iO:B.mY
r=r?"Private":"Public"
r=A.E(n.axv(q,"Privacy",r,n.a.d.w?n.gcGp():m),1)
q=A.E(n.axv(B.zN,"Tree code",n.d.c,new C.e17(n)),1)
p=n.d.e.length
p=p===0?"Invite":""+p+" \xb7 Manage"
p=A.a([s,B.ad,A.B(A.a([r,B.aa,q,B.aa,A.E(n.axv(D.bTz,"Collaborators",p,n.gc6n()),1)],o),B.m,m,B.e,B.j,0,m,m)],o)
if(n.d.y===D.kT){s=B.c.j(0.15)
B.d.u(p,A.a([B.Q,A.aI(!1,B.a4,!0,A.p(999),A.aM(!1,A.p(999),!0,new A.C(B.hh,A.B(A.a([A.W(B.nQ,B.c,m,m,m,14),B.eh,A.c("View only",m,m,m,m,m,m,Y.aXG,m,m,m)],o),B.m,m,B.e,B.O,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.f,s,0,m,m,m,m,m,B.aj)],o))}return A.r(m,A.bB(u,new A.an(B.a0,m,B.ac,B.t,A.a([t,new A.C(A6.P2,A.x(p,B.B,m,B.e,B.j,0,B.p),m)],o),m),B.ap),B.f,m,m,new A.q(m,m,m,w,v,D.c8V,B.o),m,m,m,m,m,m,m,1/0)},
axv(d,e,f,g){var w=null,v=B.c.j(0.14)
return A.aI(!1,B.a4,!0,A.p(14),A.aM(!1,A.p(14),!0,new A.C(I.aoN,A.x(A.a([A.W(d,B.c,w,w,w,18),B.at,A.c(e,w,1,B.a2,w,w,w,A.n(w,w,B.c.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.vO,A.c(f,w,1,B.a2,w,w,w,Ab.xJ,w,w,w)],x.p),B.m,w,B.e,B.j,0,B.p),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)}}
C.bhh.prototype={
C(d){var w,v,u,t=null,s=this.d,r=s.a
if(r.gar(r)&&s.c.length===0)return B.bL
w=s.d
v=s.e
u=A.a([A.b4(t,t,t,new C.bhk(s,t),new A.au(w,v))],x.p)
r=r.gdS(r)
B.d.u(u,r.dV(r,new C.diU(this),x.l))
r=s.c
B.d.u(u,new A.O(r,new C.diV(this),A.U(r).k("O<1,w>")))
return new A.C(B.uN,new A.a6(w,v,new A.an(B.a0,t,B.ac,B.f,u,t),t),t)}}
C.L2.prototype={}
C.GO.prototype={}
C.bhj.prototype={
gblX(){var w,v=this,u=v.r
if(u!=null)return u+16
u=v.f
if(u==null)return v.d/2
w=v.a.h(0,u)
if(w==null)return v.d/2
return w.b.a+16}}
C.aLk.prototype={}
C.bhk.prototype={
bR0(d,e,f,g){var w,v,u,t,s,r,q=f.a<=g.a,p=q?f:g,o=q?g:f,n=p.a+28+3,m=o.a-28-3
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
bQY(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(a0.length===0)return
B.d.b_(a0,new C.dje())
w=f.b
v=w+(B.d.gH(a0).b-w)/2
u=B.d.aS(a0,new C.djf(f))
t=new A.O(a0,new C.djg(f),A.U(a0).k("O<1,F>")).c_(0,new C.djh()).cL(0,1/0,B.pe)
w=f.a
d.ag(f,new A.k(w,u?v:v-Math.min(10,t/2)),e)
for(s=a0.length,r=x.v,q=0;q<a0.length;a0.length===s||(0,A.H)(a0),++q){p=a0[q]
o=p.a
n=o-w
m=Math.abs(n)
if(m<0.5){d.ag(new A.k(o,v),p,e)
continue}l=J.m5(n)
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
w.r=B.bV.j(0.75).gp(0)
w.c=2.2
w.b=B.ab
w.d=B.bF
w.e=B.dL
for(v=this.b.b,u=v.length,t=0;s=v.length,t<s;v.length===u||(0,A.H)(v),++t){r=v[t]
s=r.d
if(s!=null&&s.length!==0)this.bQY(d,w,r.a,s)
else{if(!r.c){s=r.b
s=!(0===s.a&&0===s.b)}else s=!1
if(s)d.ag(r.a,r.b,w)}}for(t=0;t<v.length;v.length===s||(0,A.H)(v),++t){r=v[t]
if(r.c)this.bR0(d,w,r.a,r.b)}},
aF(d){return d.b!==this.b}}
C.bl6.prototype={
gcvi(){var w=this.c
if(B.a.i(w.y).length!==0)return B.aFg
switch(w.c.a){case 0:return D.d28
case 1:return D.dfV
case 2:return D.dzC}},
gccl(){var w=this.c,v=C.hEa(w.w),u=C.hEa(w.y)
w=v!=null
if(w&&u!=null)return v+" \u2013 "+u
if(w)return"b. "+v
if(u!=null)return"\u2020 "+u
return""},
C(d){var w,v,u,t=this,s=null,r=A.Q(d).ax.a===B.H,q=t.gcvi(),p=t.c,o=A.bFP(p.f),n=t.gccl(),m=x.V,l=A.a([new A.ad(0,B.I,B.d.gak(q).j(0.35),B.cZ,10)],m),k=r?B.aD:B.c,j=A.M(r?B.aD:B.c,B.r,2)
if(o!=null)w=A.tT(B.A,s,B.cp,B.c0,!1,s,o,!1,s,s)
else{w=A.a([B.d.gH(q).j(0.18),B.d.gak(q).j(0.28)],x.O)
v=B.a.i(p.b)
v=v.length===0?"?":v[0].toUpperCase()
w=A.r(B.A,A.c(v,s,s,s,s,s,s,A.n(s,s,B.d.gak(q),s,s,s,s,s,s,s,s,20,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.q(s,s,s,s,s,new A.ab(B.a5,B.a9,B.x,w,s,s),B.o),s,s,s,s,s,s,s,s)}v=x.p
l=A.a([A.r(s,A.r(s,A.i9(w,B.ap),B.f,s,s,new A.q(k,s,j,s,s,s,B.a7),s,s,s,s,s,s,s,s),B.f,s,s,new A.q(s,s,s,s,l,new A.ab(B.aC,B.aG,B.x,q,s,s),B.a7),s,56,s,s,B.CU,s,s,56)],v)
k=t.d
if(k>0){j=A.p(10)
w=A.M(r?B.aD:B.c,B.r,1.5)
l.push(A.ao(s,A.r(s,A.c(""+k,s,s,s,s,s,s,D.fUU,s,s,s),B.f,s,s,new A.q(B.ck,s,w,j,s,s,B.o),s,s,s,s,D.bKt,s,s,s),s,s,s,-6,-4,s))}k=r?B.cq:B.c
j=A.p(8)
w=A.M(B.d.gH(q).j(0.35),B.r,1)
m=A.a([new A.ad(0,B.I,B.w.j(r?0.3:0.06),B.dU,6)],m)
p=B.a.i(p.b)
u=p.length
if(u<=24)u=9.5
else u=u<=32?8.2:7.2
p=A.a([A.c(p,s,4,s,s,s,s,A.n(s,s,r?B.c:B.cq,s,s,s,s,s,s,s,s,u,s,s,B.F,s,1.15,!0,s,s,s,s,s,s,s,s),B.K,s,s)],v)
if(n.length!==0)p.push(A.c(n,s,1,s,s,s,s,A.n(s,s,r?B.aR:B.br,s,s,s,s,s,s,s,s,7.5,s,s,B.a6,s,1.1,!0,s,s,s,s,s,s,s,s),s,s,s))
return A.ay(s,new A.a6(84,112,A.x(A.a([new A.an(B.a0,s,B.ac,B.f,l,s),B.at,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,D.b8Z,new A.q(k,s,w,j,m,s,B.o),s,s,s,s,D.bKE,s,s,s)],v),B.m,s,B.e,B.j,0,B.p),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.e,s,s,s,s,s,s,!1,B.a3)}}
C.bgk.prototype={
a2(d,e){var w,v,u,t,s
$.T()
w=A.L()
v=this.b
u=v?B.c:D.blV
w.r=u.j(v?0.05:0.09).gp(0)
for(v=e.b,u=e.a,t=10;t<v;t+=20)for(s=10;s<u;s+=20)d.O(new A.k(s,t),1,w)},
aF(d){return d.b!==this.b}}
C.bz5.prototype={
C(d){var w=this,v=null,u=new C.fn1(w),t=w.c,s=t?B.cq:B.c,r=A.p(12),q=u.$3(B.i2,"Zoom in",w.d),p=A.r(v,v,B.f,t?B.bC:B.fk,v,v,v,1,v,v,v,v,v,22),o=u.$3(B.x7,"Zoom out",w.e)
return A.aI(!1,B.a4,!0,r,A.x(A.a([q,p,o,A.r(v,v,B.f,t?B.bC:B.fk,v,v,v,1,v,v,v,v,v,22),u.$3(D.bTq,"Fit the whole tree",w.f)],x.p),B.m,v,B.e,B.O,0,B.p),B.f,s,4,v,B.dK,v,v,v,B.aj)}}
C.bom.prototype={
C(d){var w=this,v=null,u=B.bV.j(0.15),t=A.M(B.bV,B.r,2),s=w.e,r=x.p
t=A.ay(v,A.r(v,A.x(A.a([A.W(s?B.a30:B.PH,B.bV,v,v,v,22),A.c("+"+w.c,v,v,v,v,v,v,D.fR0,v,v,v)],r),B.m,v,B.bd,B.j,0,B.p),B.f,v,v,new A.q(u,v,t,v,v,v,B.a7),v,56,v,v,v,v,v,56),B.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,!1,B.a3)
u=A.a([t,B.ak,A.c(s?"SHOW LESS":"MORE KIDS",v,v,v,v,v,v,D.fOV,B.K,v,v)],r)
if(s){t=A.a([B.ak],r)
s=w.d
B.d.u(t,new A.O(s,new C.eXG(w),A.U(s).k("O<1,w>")))
B.d.u(u,t)}return new A.a6(84,v,A.x(u,B.m,v,B.e,B.j,0,B.p),v)}}
C.a0M.prototype={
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
r.y=t==null?D.ze:t
t=u?q:v.d
r.z=t==null?w.f:t
r.Q=u?q:v.e
r.as=u?q:v.f
t=u?q:v.Q
if(t==null)w=C.ink(w.r,w.f)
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
o=C.hsg(p.y,p.w)
w=3
return A.b(A.lT(t.a.w,B.K_),$async$R2)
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
C.hZ6(p.y,p.w)
t.a.bU()
case 5:w=7
return A.b(A.DX(78,800),$async$R2)
case 7:q=e
if(q!=null&&t.c!=null)t.l(new C.dxj(t,q))
case 1:return A.h(u,v)}})
return A.i($async$R2,v)},
cck(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.d
k===$&&A.d()
w=B.a.i(k.a.a).toUpperCase()
if(w.length===0)return
k=l.c
k.toString
v=l.a.d
if(v==null)v=new C.ia(B.n.v(1000*Date.now()),w,D.ze,null,null,null,"","","","","",1,!1,0)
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
s=v.aGE(p,l.at,o,n,u,l.ay,w,q,m,t,r,s,l.ax)
A.a8(k,!1).P(s)},
abl(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$abl=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=t.a.d
r=s==null?null:B.a.i(s.b)
if(r==null)r=""
s=t.c
s.toString
w=3
return A.b(A.cp(null,null,!0,null,new C.dxi(r),s,null,!0,!0,x.y),$async$abl)
case 3:if(e!==!0||t.c==null){w=1
break}s=t.c
s.toString
A.a8(s,!1).P(null)
s=t.a.as
if(s!=null)s.$0()
case 1:return A.h(u,v)}})
return A.i($async$abl,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.H,i=new C.uk(j),h=l.a.e,g=A.U(h).k("X<1>"),f=A.A(new A.X(h,new C.dxs(l),g),g.k("K.E"))
h=j?B.ei:B.c
g=A.p(22)
w=l.a.c
v=x.p
w=A.a([new A.C(D.bIX,A.c(w,k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,17,k,k,B.u,k,k,!0,k,0.3,k,k,k,k,k,k),B.K,k,k),k)],v)
u=l.a
if(u.as!=null&&u.d!=null)w.push(A.ao(k,A.fP(A.aM(!1,k,!0,new A.C(B.nH,A.W(B.ex,B.ps,k,k,k,17),k),B.cA,!0,k,k,k,k,k,k,k,k,k,k,k,l.gbLX(),k,k,k,k,k,k,k),k,"Delete member",k,k,k),k,k,k,0,k,k))
u=j?B.jQ:B.jS
t=A.bFP(l.as)
if(l.as==null)s=A.W(B.pD,j?B.bs:B.br,k,k,k,40)
else s=k
s=A.at(A.ay(k,new A.an(B.a0,k,B.ac,B.t,A.a([A.hC(u,t,s,k,42),A.ao(0,A.hC(B.bV,k,D.bWl,k,14),k,k,k,0,k,k)],v),k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,l.gcci(),k,k,k,k,k,k,!1,B.a3),k,k,k)
t=l.d
t===$&&A.d()
t=C.aEa(t,"Full name",B.nJ,1,1,i,B.n7)
u=l.y
u===$&&A.d()
u=A.x(A.a([t,B.Y,new C.bl4(i,u,new C.dxt(l),k)],v),B.m,k,B.e,B.j,0,B.p)
t=A.c("1. Parent",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
r=l.z
q=x.ac
p=A.a([D.bCr],q)
o=l.a.e
B.d.u(p,new A.O(o,new C.dxu(),A.U(o).k("O<1,f0<m?>>")))
o=x.bw
n=A.c("2. Spouse",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.F,k,k,!0,k,0.3,k,k,k,k,k,k),k,k,k)
m=l.Q
q=A.a([D.bCt],q)
B.d.u(q,new A.O(f,new C.dxw(),A.U(f).k("O<1,f0<m?>>")))
o=A.x(A.a([t,B.ak,new C.aeS(i,r,"Who is their parent?",p,new C.dxx(l),k,o),B.ay,n,B.ak,new C.aeS(i,m,"Who is their spouse / partner?",q,new C.dxy(l),k,o)],v),B.al,k,B.e,B.j,0,B.p)
q=l.f
q===$&&A.d()
q=C.aEa(q,"Birth date",D.aqq,1,1,i,k)
m=l.r
m===$&&A.d()
m=C.aEa(m,"Birth place",B.a3l,1,1,i,k)
n=l.w
n===$&&A.d()
n=C.aEa(n,"Date of death (if deceased)",D.asL,1,1,i,k)
p=l.x
p===$&&A.d()
p=C.aEa(p,"Occupation",Ad.QO,1,1,i,k)
r=l.e
r===$&&A.d()
r=A.a([new A.an(B.A,k,B.ac,B.t,w,k),B.ay,s,B.bI,new C.aeT(i,"Identity",u,k),B.ad,new C.aeT(i,"Family links",o,k),B.ad,new C.aeT(i,"Life details",A.x(A.a([q,B.Y,m,B.Y,n,B.Y,p,B.Y,C.aEa(r,"Notes",B.lm,5,3,i,k)],v),B.m,k,B.e,B.j,0,B.p),k),B.ad,new C.aE9(i,"Child order",l.ckz(l.at),new C.dxz(l),new C.dxA(l),k)],v)
w=l.a
u=w.d
if(u!=null)w=C.hhn(w.r,u.a).length!==0
else w=!1
if(w){w=l.ax
u=w===0?"Uses tree default":"Show "+w+", rest in menu"
w=w>0?new C.dxB(l):k
B.d.u(r,A.a([B.Y,new C.aE9(i,"Visible in tree",u,w,new C.dxC(l),k)],v))}r.push(B.Y)
w=j?B.jQ:B.jS
u=A.p(14)
t=A.M(j?B.eq:B.bO,B.r,1)
s=A.c("Hidden member",k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r.push(A.r(k,A.j7(k,B.bV,k,B.ae,k,new C.dxD(l),k,A.c("Hide from the tree canvas",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,s,l.ay),B.f,k,k,new A.q(w,k,t,u,k,k,B.o),k,k,k,k,B.an0,k,k,k))
r.push(B.bI)
w=j?B.aQ:B.aD
j=j?B.eq:B.bO
r.push(A.B(A.a([A.E(A.ec(B.qd,new C.dxv(d),A.dq(k,k,k,k,k,k,k,k,k,w,k,k,B.cB,k,new A.bc(A.p(14),B.a1),new A.az(j,1,B.r,-1),k,k,k,k)),1),B.bb,A.E(A.bR(D.frQ,k,l.gccj(),A.br(B.b3,k,k,0,B.c,k,B.cB,k,new A.bc(A.p(14),B.a1),k,k,k)),2)],v),B.m,k,B.e,B.j,0,k,k))
r.push(B.at)
return A.es(B.f9,k,B.ae,h,new A.a6(420,k,A.cf(A.x(r,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),k),D.anX,k,B.and,new A.bc(g,B.a1),k,k)},
ckz(d){var w=B.n.F(d,100)
if(w>=11&&w<=13)return""+d+"th child"
w=""+d
switch(B.n.F(d,10)){case 1:return w+"st child"
case 2:return w+"nd child"
case 3:return w+"rd child"
default:return w+"th child"}}}
C.aeT.prototype={
C(d){var w=null,v=this.c.a,u=A.c(this.d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.jQ:B.jS,s=A.p(16)
return A.x(A.a([new A.C(B.a1R,u,w),A.r(w,this.e,B.f,w,w,new A.q(t,w,A.M(v?B.eq:B.bO,B.r,1),s,w,w,B.o),w,w,w,w,B.bg,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)}}
C.bl5.prototype={
C(d){var w,v=this,u=null,t=v.c.a,s=t?B.ei:B.c,r=A.p(12),q=A.M((t?B.eq:B.bO).j(0.85),B.r,1),p=v.r
if(p==null)p=B.as
w=A.n(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,14,u,u,B.a6,u,u,!0,u,u,u,u,u,u,u,u)
return A.r(u,A.aQ(u,B.M,!1,u,!0,B.t,u,A.aR(),v.d,u,u,u,u,u,2,A.bC(u,B.f2,u,B.td,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.n(u,u,t?B.bs:B.br,u,u,u,u,u,u,u,u,u,u,u,B.cE,u,u,!0,u,u,u,u,u,u,u,u),v.e,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,A.W(v.f,B.bV,u,u,u,20),u,u,u,u,u,u,u,u,u,u,u,u),B.y,!0,u,!0,u,!1,u,B.am,u,u,u,u,u,u,u,u,u,v.x,v.w,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ag,u,u,u,u,u,u,u,u,u,u,u,w,!0,B.a8,u,p,u,u,u,u),B.f,u,u,new A.q(s,u,q,r,u,u,B.o),u,u,u,u,u,u,u,u)}}
C.aeS.prototype={
C(d){var w=this,v=null,u=w.c.a,t=u?B.ei:B.c,s=A.p(12),r=A.M((u?B.eq:B.bO).j(0.85),B.r,1),q=A.W(B.uZ,u?B.bs:B.br,v,v,v,v),p=A.n(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,14,v,v,B.a6,v,v,!0,v,v,v,v,v,v,v,v),o=u?B.ei:B.c
return A.r(v,new A.EI(A.a67(v,o,A.c(w.f,v,v,v,v,v,v,A.n(v,v,u?B.bs:B.br,v,v,v,v,v,v,v,v,v,v,v,B.cE,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q,!1,!0,w.r,w.w,p,v,w.d,w.$ti.c),v),B.f,v,v,new A.q(t,v,r,s,v,v,B.o),v,v,v,v,B.lh,v,v,v)}}
C.bl4.prototype={
C(d){var w=new C.dxE(this)
return A.B(A.a([w.$3(D.wR,"Male",B.Qv),B.aa,w.$3(D.oB,"Female",B.Qg),B.aa,w.$3(D.ze,"Other",B.nN)],x.p),B.m,null,B.e,B.j,0,null,null)}}
C.aE9.prototype={
C(d){var w=this,v=null,u=w.c,t=u.a,s=t?B.jQ:B.jS,r=A.p(14),q=A.M(t?B.eq:B.bO,B.r,1),p=A.c(w.d,v,v,v,v,v,v,A.n(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,13,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),o=x.p
return A.r(v,A.B(A.a([A.E(A.x(A.a([p,A.c(w.e,v,v,v,v,v,v,A.n(v,v,t?B.bs:B.br,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.B,v,B.e,B.j,0,B.p),1),new C.aKn(u,B.x7,w.f,v),B.b8,new C.aKn(u,B.i2,w.r,v)],o),B.m,v,B.e,B.j,0,v,v),B.f,v,v,new A.q(s,v,q,r,v,v,B.o),v,v,v,v,B.ek,v,v,v)}}
C.aKn.prototype={
C(d){var w,v,u,t,s=this,r=null,q=s.e,p=q!=null
if(p)w=B.bV.j(0.12)
else w=s.c.a?B.ei:B.c
v=A.p(10)
u=A.p(10)
if(p)t=B.bV
else t=(s.c.a?B.bs:B.br).j(0.4)
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,new A.a6(36,36,A.W(s.d,t,r,r,r,20),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,w,0,r,r,r,r,r,B.aj)}}
C.aeU.prototype={
bV4(d){switch(d.a){case 0:return B.bV
case 1:return B.bG
case 2:return B.cG}},
bV5(d){switch(d.a){case 0:return"Male"
case 1:return"Female"
case 2:return"Not specified"}},
b_t(d){var w,v,u,t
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
B.d.u(r,A.a([A.W(f,B.bV,p,p,p,18),B.ar],s))
q=A.c(d.toUpperCase(),p,p,p,p,p,p,A.n(p,p,w?B.bs:B.br,p,p,p,p,p,p,p,p,9,p,p,B.F,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
r.push(A.E(A.x(A.a([q,B.at,A.c(o,p,p,p,p,p,p,A.n(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,14,p,p,B.P,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.B,p,B.e,B.j,0,B.p),1))
return A.r(p,A.B(r,B.B,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(v,p,t,u,p,p,B.o),p,p,p,B.cy,B.CD,p,p,1/0)},
afX(d,e){var w=null,v=this.e.a,u=A.c(d.toUpperCase(),w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,10,w,w,B.F,w,w,!0,w,1.1,w,w,w,w,w,w),w,w,w),t=v?B.jQ:B.jS,s=A.p(16),r=A.M(v?B.eq:B.bO,B.r,1)
return A.x(A.a([new A.C(B.a1R,u,w),A.r(w,A.x(e,B.m,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(t,w,r,s,w,w,B.o),w,w,w,w,B.bX,w,w,1/0)],x.p),B.B,w,B.e,B.j,0,B.p)},
C(d){var w,v,u,t=this,s=null,r=t.d,q=t.c,p=C.hJq(r,q),o=q.c,n=t.bV4(o),m=A.bFP(q.f),l=t.e.a,k=l?B.ei:B.c,j=A.p(22),i=q.b,h=A.c(i,s,s,s,s,s,s,A.n(s,s,l?B.aQ:B.aD,s,s,s,s,s,s,s,s,18,s,s,B.u,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
r=r.y===D.kT?"Shared family tree \xb7 view only":"Member profile"
r=A.c(r,s,s,s,s,s,s,A.n(s,s,l?B.bs:B.br,s,s,s,s,s,s,s,s,12,s,s,B.a6,s,s,!0,s,s,s,s,s,s,s,s),B.K,s,s)
w=A.M(n,B.r,3)
v=A.a([new A.ad(0,B.I,n.j(0.25),B.J,12)],x.V)
u=n.j(0.12)
l=A.at(A.r(s,A.hC(u,m,m==null?A.W(B.pD,n,s,s,s,48):s,s,52),B.f,s,s,new A.q(s,s,w,s,v,s,B.a7),s,s,s,s,B.eB,s,s,s),s,s,s)
w=n.j(0.14)
v=A.p(20)
u=A.M(n.j(0.45),B.r,1)
v=A.at(A.r(s,A.c(t.bV5(o),s,s,s,s,s,s,A.n(s,s,n,s,s,s,s,s,s,s,s,12,s,s,B.F,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),B.f,s,s,new A.q(w,s,u,v,s,s,B.o),s,s,s,s,B.mf,s,s,s),s,s,s)
u=x.p
i=A.a([t.Bp("Full name",i,B.nJ)],u)
if(p>0)i.push(t.Bp("Child order","#"+p,B.Qm))
r=A.a([h,B.at,r,B.aO,l,B.Y,v,B.bI,t.afX("Identity",i),B.ad,t.afX("Life details",A.a([t.Bp("Birth date",q.w,D.aqq),t.Bp("Birth place",q.x,B.a3l),t.Bp("Date of death",q.y,D.asL),t.Bp("Occupation",q.z,Ad.QO)],u)),B.ad,t.afX("Family links",A.a([t.Bp("1. Parent",t.b_t(q.d),B.HH),t.Bp("2. Spouse",t.b_t(q.e),B.HY)],u))],u)
q=q.r
if(B.a.i(q).length!==0)B.d.u(r,A.a([B.ad,t.afX("Notes",A.a([t.Bp("Notes",q,B.lm)],u))],u))
r.push(B.bI)
r.push(A.bR(B.LF,s,new C.dxO(d),A.br(B.b3,s,s,s,s,s,B.cB,s,new A.bc(A.p(14),B.a1),s,s,s)))
return A.eW(s,k,new A.cV(B.lY,A.cf(A.x(r,B.al,s,B.e,B.O,0,B.p),B.t,s,B.y,s,s,B.z4,s,s,B.ah),s),s,s,s,B.Hh,s,B.dg,s,new A.bc(j,B.a1),s)}}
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
w=A.A(new A.O(w,new C.cg9(),v),v.k("ak.E"))
s.n(0,"trees",w)
w=u.e
if(w.a!==0)s.n(0,"familyBooks",w.j5(w,new C.cga(),t,x.fO))
return s}}
C.arL.prototype={
S(){return new C.aFG(A.a([],x.bF))},
gd3(){return this.c}}
C.aFG.prototype={
a1(){this.a3()
this.KT()},
KT(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$KT=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(C.cgd(t.a.c),$async$KT)
case 3:r=e
w=4
return A.b(C.Bt(t.a.c),$async$KT)
case 4:q=e
p=t.a
if(!p.r)s=p.e||J.uN(q,new C.e28(t))
else s=!1
if(t.c==null){w=1
break}t.l(new C.e29(t,r,s))
case 1:return A.h(u,v)}})
return A.i($async$KT,v)},
zH(d){var w=null,v=this.c
if(v==null)return
v.L(x.q).f.T(A.b6(w,w,w,w,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
LI(d,e){return this.cK5(d,e)},
cK5(d,e){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this
var $async$LI=A.e(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.r){w=1
break}q.l(new C.e2d(q,e))
t=3
w=6
return A.b(d.$0(),$async$LI)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null){q.l(new C.e2e(q))
$.eJ.mT()}w=r.pop()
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
return A.b(t.LI(new C.e25(t),"Preparing download\u2026"),$async$YW)
case 4:case 1:return A.h(u,v)}})
return A.i($async$YW,v)},
YZ(d){return this.bT1(d)},
bT1(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$YZ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=t.a
w=3
return A.b(M.r8(r,s.c,s.e),$async$YZ)
case 3:if(!f||t.c==null){w=1
break}w=4
return A.b(t.LI(new C.e26(t,d),"Preparing file\u2026"),$async$YZ)
case 4:case 1:return A.h(u,v)}})
return A.i($async$YZ,v)},
ahY(){var w=0,v=A.j(x.T),u,t=2,s=[],r,q,p,o,n,m
var $async$ahY=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.zK.co().Vy(B.a6V,B.wS,!0),$async$ahY)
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
o=A.k9(o,0,null)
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
case 6:u=A.Md()
w=1
break
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ahY,v)},
ZA(d){return this.c2m(d)},
c2m(d){var w=0,v=A.j(x.H),u=this
var $async$ZA=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.LI(new C.e27(u,d),"Restoring family trees\u2026"),$async$ZA)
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
return A.b(t.LI(new C.e2c(t),"Creating QR code\u2026"),$async$a3Q)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a3Q,v)},
a3p(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a3p=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:if(!A.Hv()){t.zH("Use a phone camera to scan, or upload the backup file on desktop.")
w=1
break}s=t.c
s.toString
w=3
return A.b(A.a8(s,!1).cf(A.ek(new C.e2a(),!0,null,x.N)),$async$a3p)
case 3:r=e
w=r!=null&&B.a.i(r).length!==0?4:5
break
case 4:w=6
return A.b(t.ZA(r),$async$a3p)
case 6:case 5:case 1:return A.h(u,v)}})
return A.i($async$a3p,v)},
C(d){var w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===B.H,n=o?B.C3:B.j_,m=o?D.aln:B.aQ,l=o?B.aM:B.bO,k=o?B.aQ:B.aD,j=new C.dji(n,m,l,k,o?B.bQ:B.br)
l=A.aK(p,p,p,p,A.W(B.eR,k,p,p,p,20),p,p,p,new C.e2g(d),p,p,p,p,p,p)
w=q.a.r?"Restore family tree":"Family tree sync"
w=A.fe(p,p,p,!0,!0,n,p,1,!0,p,0,!1,p,!1,p,p,l,p,!0,0,p,p,p,p,A.c(w,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,17,p,p,B.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
l=q.a
v=l.r
l=l.e
u=x.p
t=A.a([],u)
if(q.e){s=q.a.e?"Scannable backup":"2 scans max"
B.d.u(t,A.a([A.E(C.diR(!0,B.jA,B.aI,B.aI,q.r?p:q.gcAw(),j,s,"Show restore QR"),1),B.ar],u))}s=q.e
r=q.r?p:q.gcwE()
t.push(A.E(C.diR(!s,B.jB,B.b2,B.bj,r,j,"From another phone","Scan QR to restore"),1))
t=A.B(t,B.m,p,B.e,B.j,0,p,p)
r=A.a([],u)
if(q.e)B.d.u(r,A.a([A.E(C.diR(!1,B.hz,B.b3,B.bV,q.r?p:q.gbSW(),j,"Photos & books included","Download all trees"),1),B.ar],u))
s=q.a.r?"Restore shared file":"From saved file"
r.push(A.E(C.diR(!1,S.zO,B.av,B.aW,q.r?p:q.gc2j(),j,s,"Upload backup file"),1))
l=A.a([new C.bhi(v,l,p),B.lR,new C.ae6(j,"QR restore",p),B.Y,t,B.dr,new C.ae6(j,"Backup files",p),B.Y,A.B(r,B.m,p,B.e,B.j,0,p,p)],u)
if(q.e&&J.aa(q.d)>1&&q.a.f==null){v=A.a([B.lR,new C.ae6(j,"One tree",p),B.Y],u)
B.d.u(v,J.b8(q.d,new C.e2h(q,j),x.l))
B.d.u(l,v)}l=A.a([A.cj(l,p,p,AC.ao9,p,p,B.ah,!1)],u)
if(q.r){v=A.p(18)
t=A.M(B.b3.j(0.35),B.r,1)
s=A.a([new A.ad(0,B.I,B.w.j(o?0.3:0.1),B.e_,20)],x.V)
r=q.f
if(r==null)r="Working\u2026"
l.push(A.ao(24,A.bo(!0,A.r(p,A.B(A.a([D.fxN,B.bb,A.E(A.c(r,p,p,p,p,p,p,A.n(p,p,k,p,p,p,p,p,p,p,p,13,p,p,B.P,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),1)],u),B.m,p,B.e,B.j,0,p,p),B.f,p,p,new A.q(m,p,t,v,s,p,B.o),p,p,p,p,X.Hl,p,p,p),!0,!1,B.ae,!0,!1),p,p,20,20,p,p))}return A.cc(w,n,new A.an(B.a0,p,B.ac,B.t,l,p),p,!1,!1,p,p)}}
C.dji.prototype={}
C.bhi.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w="Upload a file or scan a QR from someone who shared their tree. View only until you create your own tree."
else w=this.e?"Photos and family books stay on this device. Admin skips cloud codes.":"Full trees stay local. QR works 2 times \u2014 names & dates sync to cloud only."
v=A.p(24)
u=A.a([new A.ad(0,B.I,B.b3.j(0.32),B.kA,28)],x.V)
t=A.ao(p,A.W(B.va,B.c.j(0.07),p,p,p,110),p,p,p,-20,-10,p)
s=B.c.j(0.16)
r=A.p(18)
q=x.p
return A.r(p,new A.an(B.a0,p,B.ac,B.t,A.a([t,new A.C(B.ag,A.B(A.a([A.r(p,D.c4j,B.f,p,p,new A.q(s,p,A.M(B.c.j(0.35),B.r,1.5),r,p,p,B.o),p,56,p,p,p,p,p,56),Z.vM,A.E(A.x(A.a([D.fZW,B.Q,A.c(w,p,p,p,p,p,p,A.n(p,p,B.c.j(0.9),p,p,p,p,p,p,p,p,13,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],q),B.B,p,B.e,B.j,0,B.p),1)],q),B.B,p,B.e,B.j,0,p,p),p)],q),p),B.f,p,p,new A.q(p,p,p,v,u,D.cbV,B.o),p,p,p,p,p,p,p,p)}}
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
return A.aI(!1,B.a4,!0,q,A.aM(!1,o,!0,A.eM(A.d0(new A.C(E.a1p,A.x(A.a([A.r(q,A.W(r.d,t,q,q,q,22),B.f,q,q,new A.q(v,q,s,u,q,q,B.o),q,q,q,q,B.uQ,q,q,q),B.ad,A.c(r.e,q,q,q,q,q,q,A.n(q,q,m.d,q,q,q,q,q,q,q,q,13,q,q,B.u,q,1.2,!0,q,q,q,q,q,q,q,q),q,q,q),B.bD,A.c(r.f,q,q,q,q,q,q,A.n(q,q,m.e,q,q,q,q,q,q,q,q,11,q,q,B.cE,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],x.p),B.B,q,B.e,B.j,0,B.p),q),w),q,new A.q(m.b,q,k,n,l,q,B.o),q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,p,q,q,q,q,q,q,q),B.f,B.L,0,q,q,q,q,q,B.aj)}}
C.bhl.prototype={
C(d){var w=this,v=null,u=A.p(18),t=A.p(18),s=w.c,r=A.M(s.c,B.r,1),q=B.b3.j(0.14),p=A.p(12),o=s.e,n=x.p
return A.aI(!1,B.a4,!0,v,A.aM(!1,u,!0,A.eM(new A.C(B.fm,A.B(A.a([A.r(v,D.c3u,B.f,v,v,new A.q(q,v,A.M(B.b3.j(0.35),B.r,1),p,v,v,B.o),v,v,v,v,B.uQ,v,v,v),B.bb,A.E(A.x(A.a([A.c(w.d,v,v,v,v,v,v,A.n(v,v,s.d,v,v,v,v,v,v,v,v,v,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(""+w.e+" members",v,v,v,v,v,v,A.n(v,v,o,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],n),B.B,v,B.e,B.j,0,B.p),1),A.W(B.hz,o,v,v,v,20)],n),B.m,v,B.e,B.j,0,v,v),v),v,new A.q(s.b,v,r,t,v,v,B.o),v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v),B.f,B.L,0,v,v,v,v,v,B.aj)}}
C.a13.prototype={
S(){return new C.aFF()},
gd3(){return this.c}}
C.aFF.prototype={
a1(){this.a3()
this.aaW()},
aaW(){var w=0,v=A.j(x.H),u=this,t
var $async$aaW=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(T.b4j(u.a.c,B.Ez),$async$aaW)
case 2:t=e
if(u.c!=null)u.l(new C.e20(u,t))
return A.h(null,v)}})
return A.i($async$aaW,v)},
ajl(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$ajl=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}q.l(new C.e21(q))
t=4
p=T.htW(q.a.d,B.Ez)
if(p==null){n=A.bd("Could not read this QR code.")
throw A.V(n)}n=q.a
m=n.c
l=n.d
w=7
return A.b(T.atS(n.e,m,l,B.Ez,p,n.f),$async$ajl)
case 7:if(q.c==null){r=[1]
w=5
break}q.l(new C.e22(q))
q.c.L(x.q).f.T(D.fBm)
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
if(q.c!=null)q.l(new C.e23(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ajl,v)},
C(d){var w,v,u,t,s,r=this,q=null,p=A.Q(d).ax.a===B.H,o=p?B.wx:B.uu,n=p?B.BX:B.c,m=r.a.f,l=m>=999?"Unlimited (admin)":""+m+" scans left"
m=A.fe(q,q,q,!0,!0,o,q,1,!0,q,0,!1,q,!1,q,q,q,q,!0,q,q,q,q,q,D.heS,q,q,q,1,q,!0)
w=A.p(24)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.r0(q,q,!1,r.a.d,q,!0,!0,q,!1,B.c)
t=A.c(l,q,q,q,q,q,q,A.n(q,q,B.b3,q,q,q,q,q,q,q,q,q,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=x.p
w=A.E(A.r(q,A.x(A.a([B.Q,u,B.bI,t,B.Q,A.c("Scan on another phone to restore photos, family book, and all tree details. Works only 2 times total.",q,q,q,q,q,q,A.n(q,q,p?B.aR:B.ao,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),B.K,q,q)],s),B.m,q,B.bd,B.j,0,B.p),B.f,q,q,new A.q(n,q,v,w,q,q,B.o),q,q,q,q,B.ag,q,q,1/0),1)
v=r.a.e
v=A.c("Code: "+v,q,q,q,q,q,q,A.n(q,q,p?B.af:B.bx,q,q,q,q,q,q,q,q,q,q,q,B.P,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
u=r.d
t=u||r.e===!0?q:r.gcwl()
if(u)u=B.W5
else u=A.W(r.e===!0?B.fW:Ai.a3d,q,q,q,q,q)
w=A.a([w,B.ad,v,B.ad,new A.a6(1/0,q,A.eh(u,q,A.c(r.e===!0?"Saved in QR Generator":"Save to QR Generator",q,q,q,q,q,q,B.cl,q,q,q),t,A.dq(q,q,q,q,q,q,q,q,q,B.b3,q,B.iV,q,q,q,new A.az(B.b3.j(0.55),1,B.r,-1),q,q,q,q)),q)],s)
if(r.e===!0)w.push(new A.C(B.hg,A.c("Labeled \u201cNGMY Family Tree\u201d in Hub \u2192 QR Code Generator \u2192 Saved. Delete it there to save a new one.",q,q,q,q,q,q,A.n(q,q,p?B.aF:B.ao,q,q,q,q,q,q,q,q,11,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),B.K,q,q),q))
w.push(B.Y)
w.push(new A.a6(1/0,q,A.bR(Ao.Fb,q,new C.e24(d),A.br(B.b3,q,q,q,q,B.iV,q,q,q,q,q,q)),q))
return A.cc(m,o,new A.C(B.ag,A.x(w,B.m,q,B.e,B.j,0,B.p),q),q,!1,!1,q,q)}}
C.a14.prototype={
S(){return new C.bmx(A.Ci(B.Cq,B.pf,B.xo))}}
C.bmx.prototype={
t(){this.d.t()
this.a4()},
C(d){var w=null
return A.cc(A.fe(w,w,w,!0,!0,B.w,w,1,!0,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,D.h6V,w,w,w,1,w,!0),B.w,A.Ch(this.d,B.c0,new C.e2i(this,d)),w,!1,!1,w,w)}}
C.b0o.prototype={
C(d){var w=null
return A.c(this.c,w,w,w,w,w,w,A.n(w,w,w,w,w,w,w,w,"Noto Color Emoji",B.T8,w,this.d,w,w,w,w,1,!0,w,w,w,w,w,w,w,w),w,w,w)}}
C.mh.prototype={}
C.a7W.prototype={
S(){return new C.bmb(null,null)}}
C.bmb.prototype={
a1(){var w=this,v=null
w.a3()
w.d=A.bs(v,B.uH,v,1,v,w)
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
this.bzk()},
C(d){var w,v,u=this,t=B.d.dz(D.a7c,new C.dOu(u),new C.dOv())
u.a.toString
w=u.d
w===$&&A.d()
v=u.e
v===$&&A.d()
return A.cDB(A.c9(new A.hQ(A.a([w,v],x.dS)),new C.dOw(u,t),null),!0)}}
C.bma.prototype={
a2(d,e){var w,v,u,t,s,r,q,p=this
switch(p.b){case"construction":p.b4a(d,e)
break
case"house":p.mz(d,e,D.dlt)
w=p.c
v=0.5+0.5*Math.sin(w*3.141592653589793*2)
u=e.gdi()
$.T()
t=A.L()
t.r=B.c.j(0.18+v*0.12).gp(0)
d.O(new A.k(e.a*0.5,e.b*0.38),u*(0.22+v*0.06),t)
p.mE(d,e,B.c.j(0.4),-w*3.141592653589793*2,20)
p.Cc(d,e,12)
p.zf(d,e,B.lb,5,14)
break
case"grocery":p.clk(d,e)
break
case"calculator":p.cl1(d,e)
break
case"lumber":p.cls(d,e)
break
case"kitchen":p.cln(d,e)
break
case"landscape":p.mz(d,e,D.dm4)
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
w.r=B.eP.j(0.85).gp(0)
d.ae(s,w)
p.Cc(d,e,8)
p.zf(d,e,B.iw,4,18)
break
case"plumbing":p.clC(d,e)
break
case"electrical":p.mz(d,e,D.dyE)
w=p.c
q=(Math.sin(w*3.141592653589793*4)+1)/2
$.T()
u=A.L()
u.r=B.c.j(q*0.12).gp(0)
d.aE(new A.a1(0,0,0+e.a,0+e.b),u)
p.mE(d,e,B.c.j(0.5+q*0.3),-w*3.141592653589793*3,10)
p.mE(d,e,B.os.j(0.35+q*0.2),p.d*3.141592653589793*4,18)
p.Cc(d,e,10)
break
case"store":p.clM(d,e)
break
case"paint_remodel":p.clx(d,e)
break
case"roofing":p.clE(d,e)
break
case"warehouse":p.clT(d,e)
break
case"vehicles":p.clR(d,e)
break
case"farm":p.cle(d,e)
break
case"restaurant":p.clD(d,e)
break
case"tools":p.clP(d,e)
break
case"wallet":p.clS(d,e)
break
case"concrete":p.cl7(d,e)
break
case"blueprint":p.cl_(d,e)
break
default:p.b4a(d,e)}},
mz(d,e,f){var w,v=new A.a1(0,0,0+e.a,0+e.b)
$.T()
w=A.L()
w.san(new A.ab(B.aC,B.aG,B.x,f,null,null).aB(0,v))
d.aE(v,w)},
mE(d,e,f,g,h){var w,v,u,t=new A.k(e.a/2,e.b/2),s=e.gdi()/2-h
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
b4a(d,e){var w,v=this
v.mz(d,e,D.dwP)
w=v.c
v.mE(d,e,B.c.j(0.55),w*3.141592653589793*2,12)
v.mE(d,e,B.bN.j(0.45),-w*3.141592653589793*1.4,22)
v.bQU(d,e,B.ia,w)
v.zf(d,e,B.c.j(0.7),6,8)},
bQU(d,e,f,g){var w,v,u,t,s,r
$.T()
w=A.L()
w.r=f.j(0.35).gp(0)
for(v=e.b,u=g*3.141592653589793*2,t=16+(e.a-32),s=0;s<3;++s){r=v*(0.25+s*0.22)+Math.sin(u+s)*4
d.aE(new A.a1(16,r,t,r+3),w)}},
clk(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mz(d,e,D.cxK)
for(w=l.c*3.141592653589793*2,v=e.a,u=e.b,t=0;t<6;++t){s=w+t*1.1
r=B.n.F(t,3)
q=Math.sin(s)
p=B.n.aq(t,3)
o=Math.cos(s*0.8)
n=B.n.F(t,2)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=D.djr[B.n.F(t,4)].j(0.85).gp(0)
d.O(new A.k(v*(0.15+r*0.28)+q*8,u*(0.18+p*0.55)+o*10),7+n*2,m)}l.mE(d,e,B.c.j(0.35),w,16)
l.zf(d,e,B.iw,5,12)},
cl1(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
i.mz(d,e,D.cxS)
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
r=D.do1[o]
q=B.c.j(0.35+0.25*Math.sin(n))
m=B.n.F(o,2)
p.sb7(0,new A.f_(r,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,q,h,h,h,h,14+m*4,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.08+B.n.F(o,3)*0.3)+Math.sin(n)*6,s*(0.12+B.n.aq(o,3)*0.62)+Math.cos(n)*5))}for(v=i.d,r=v*3.141592653589793,q=r*2,o=0;o<6;++o){n=q+o*0.85
m=D.cxV[o]
l=B.kI.j(0.28+0.3*Math.sin(n))
k=B.n.F(o,2)
p.sb7(0,new A.f_(m,h,h,B.d5,h,h,h,h,h,h,new A.I(!0,l,h,h,h,h,12+k*3,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)))
p.f3()
p.a2(d,new A.k(t*(0.55+B.n.F(o,3)*0.12)+Math.cos(n)*7,s*(0.08+B.n.aq(o,3)*0.38)+Math.sin(n)*6))}i.mE(d,e,B.c.j(0.35),w*1.5,14)
i.mE(d,e,B.eW.j(0.55),-v*3.141592653589793*2,8)
i.mE(d,e,B.ol.j(0.4),r*2.8,22)
i.zf(d,e,B.po,8,10)
i.Cc(d,e,14)
for(w=v*0.35,t-=12,o=0;o<4;++o){j=s*B.h.F(w+o*0.22,0.9)
$.T()
v=new A.ar(B.U,B.T,B.W,B.X,B.V)
v.r=B.c.j(0.08+0.06*Math.sin(q+o)).gp(0)
v.c=1.2
d.ag(new A.k(12,j),new A.k(t,j),v)}},
cls(d,e){var w,v,u,t,s,r,q,p,o=this
o.mz(d,e,O.aCl)
for(w=o.c*3.141592653589793*2,v=e.b*0.14,u=20+(e.a-40),t=0;t<5;++t){s=Math.sin(w+t*0.7)
r=v+t*v
q=A.bv(new A.a1(20,r,u,r+10),B.h7)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=A.ap(B.h0,B.nk,(s+1)/2).gp(0)
d.ap(q,p)}o.mE(d,e,B.h0.j(0.35),w,15)
o.Cc(d,e,8)},
cln(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.mz(d,e,D.dk_)
for(w=l.c,v=w*3.141592653589793*2,u=e.a,t=e.b,s=0;s<8;++s){r=v+s*0.75
q=(Math.sin(r)+1)/2
p=B.h.F(s*0.11,0.85)
o=Math.sin(r*1.3)
n=B.h.F(s*0.13,0.7)
$.T()
m=new A.ar(B.U,B.T,B.W,B.X,B.V)
m.r=B.c.j(0.25+q*0.55).gp(0)
d.O(new A.k(u*(0.1+p)+o*12,t*(0.15+n)),2+q*3,m)}l.mE(d,e,B.bN.j(0.4),-w*3.141592653589793*2.2,11)
l.zf(d,e,B.qq,4,14)},
clC(d,e){var w,v,u,t,s,r,q,p,o,n=this
n.mz(d,e,D.d6Q)
for(w=e.a,v=Math.abs(w),u=e.b,t=Math.abs(u),s=n.c*0.08,w/=2,u*=0.55,r=0;r<3;++r){q=Math.min(v,t)
p=B.h.F(s,0.12)
$.T()
o=new A.ar(B.U,B.T,B.W,B.X,B.V)
o.b=B.ab
o.c=2
o.r=B.c.j(0.45-r*0.12).gp(0)
d.O(new A.k(w,u),q*(0.12+r*0.14+p),o)}n.zf(d,e,B.ux,6,12)
n.mE(d,e,B.c.j(0.3),-n.d*3.141592653589793*2,18)},
clM(d,e){var w,v,u,t,s,r,q,p=this
p.mz(d,e,D.cLO)
for(w=p.c*3.141592653589793*2,v=e.a-28,u=v/4-4,t=0;t<4;++t){s=Math.sin(w+t*1.5)
r=14+t*v/4
r=A.bv(new A.a1(r,14,r+u,22),B.ka)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.fK,B.bN,(s+1)/2).gp(0)
d.ap(r,q)}p.mE(d,e,B.c.j(0.3),w,16)
p.Cc(d,e,8)
p.zf(d,e,B.yz,5,13)},
clx(d,e){var w,v,u,t,s,r,q
this.mz(d,e,D.ddP)
for(w=this.c,v=e.a,u=e.b,t=0;t<4;++t){s=B.h.F(w+t*0.2,1)
r=v*(0.18+t*0.18)
q=u*(0.15+s*0.55)
q=A.bv(new A.a1(r,q,r+8,q+(18+s*22)),B.ip)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=[B.iu,B.dM,B.bN,B.em][t].j(0.85).gp(0)
d.ap(q,r)}this.mE(d,e,B.c.j(0.45),w*3.141592653589793*2.5,13)},
clE(d,e){var w,v,u,t,s,r,q
this.mz(d,e,D.daR)
for(w=e.b,v=this.c*0.35,u=e.a,t=0;t<8;++t){s=w*(0.12+B.h.F(v+t*0.12,0.75))
r=B.n.F(t,4)*0.22
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.25).gp(0)
q.c=1.5
d.ag(new A.k(u*(0.1+r),s),new A.k(u*(0.18+r),s+10),q)}this.zf(d,e,B.cI,7,11)},
clT(d,e){var w,v,u,t,s,r,q,p
this.mz(d,e,D.cOF)
for(w=this.c,v=w*3.141592653589793*2,u=e.b*0.55,t=e.a-44,s=0;s<4;++s){r=v+s
q=22+s*16
p=u-s*14+Math.sin(r)*4
p=A.bv(new A.a1(q,p,q+(t-s*8),p+16),B.h7)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.cI,B.aQ,(Math.sin(r)+1)/2).gp(0)
d.ap(p,q)}this.mE(d,e,B.c.j(0.35),-w*3.141592653589793*1.8,15)},
clR(d,e){var w,v,u,t,s,r,q
this.mz(d,e,D.dDm)
for(w=e.a,v=this.c*0.45,u=e.b,t=0;t<5;++t){s=w*(B.h.F(v+t*0.18,1.1)-0.05)
r=u*(0.62+B.n.F(t,2)*0.08)
r=A.bv(new A.a1(s,r,s+28,r+8),B.h7)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=B.c.j(0.35+t*0.08).gp(0)
d.ap(r,q)}this.Cc(d,e,6)},
cle(d,e){var w,v,u,t,s,r,q,p
this.mz(d,e,D.din)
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
d.ag(new A.k(q,v),new A.k(q+s*6,t),p)}this.mE(d,e,B.os.j(0.35),w,14)},
clD(d,e){var w,v,u,t,s,r,q=this
q.mz(d,e,D.dlh)
for(w=q.c*3.141592653589793*2,v=e.a,u=e.b*0.42,t=0;t<4;++t){s=A.bX(new A.k(v*(0.28+t*0.16),u+Math.sin(w+t*0.9)*8),18,10)
$.T()
r=new A.ar(B.U,B.T,B.W,B.X,B.V)
r.r=B.c.j(0.22).gp(0)
d.c3(s,r)}q.zf(d,e,B.qq,5,16)
q.Cc(d,e,7)},
clP(d,e){var w,v,u,t,s,r,q,p,o=this
o.mz(d,e,D.dAu)
w=o.c
v=w*3.141592653589793
o.mE(d,e,B.nk.j(0.55),v*3,10)
o.mE(d,e,B.c.j(0.25),-w*3.141592653589793*2,24)
for(w=v*2,v=e.a/2,u=e.b/2,t=0;t<3;++t){s=w+t*2.1
r=Math.cos(s)
q=Math.sin(s)
$.T()
p=new A.ar(B.U,B.T,B.W,B.X,B.V)
p.r=B.nk.j(0.8).gp(0)
d.O(new A.k(v+r*34,u+q*22),4,p)}},
clS(d,e){var w,v,u,t,s,r,q,p,o=this
o.mz(d,e,D.dEa)
for(w=o.c*3.141592653589793,v=w*2,u=e.a,t=e.b,s=0;s<5;++s){r=(Math.sin(v+s*1.2)+1)/2
q=u*(0.2+s*0.03)
p=t*(0.28+r*0.08)
p=A.bv(new A.a1(q,p,q+36,p+22),B.ka)
$.T()
q=new A.ar(B.U,B.T,B.W,B.X,B.V)
q.r=A.ap(B.iw,B.os,r).gp(0)
d.ap(p,q)}o.Cc(d,e,9)
o.mE(d,e,B.c.j(0.4),w*2.2,12)},
cl7(d,e){var w,v,u,t,s,r,q,p
this.mz(d,e,D.drc)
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
cl_(d,e){var w,v,u,t,s,r,q
this.mz(d,e,D.dms)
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
d.aE(new A.a1(0,q,0+v,q+6),u)
this.mE(d,e,B.lb.j(0.45),-r*3.141592653589793*2,11)},
aF(d){return d.c!==this.c||d.d!==this.d||d.b!==this.b}}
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
ahZ(d){return this.co9(d)},
co9(d){var w=0,v=A.j(x.H),u=this,t
var $async$ahZ=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.iwr(d),$async$ahZ)
case 2:t=f
if(t!=null)u.d.$1(t)
return A.h(null,v)}})
return A.i($async$ahZ,v)},
C(d){var w,v,u=null,t=A.Q(d),s=this.c,r=s!=null&&B.a.i(s).length!==0
s=r?s:"ngmy:thumb:construction"
t=t.ax.a===B.H?B.jQ:B.jS
w=x.p
v=A.a([C.aSS(!0,B.ua,1/0,B.pG,u,s,1/0)],w)
if(!r)v.push(new A.bQ(new A.q(u,u,u,u,u,new A.ab(B.aZ,B.b1,B.x,A.a([B.L,B.w.j(0.35)],x.O),u,u),B.o),B.bl,new A.bJ(B.aZ,u,u,new A.C(B.t9,A.c("Pick a theme or your own photo",u,u,u,u,u,u,A.n(u,u,B.c.j(0.92),u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,B.aDk,u,u),u,u,u),u),u),u))
v.push(A.ao(8,A.B(A.a([A.E(A.dp(D.bY5,u,D.fWc,new C.cpq(this,d),A.br(B.b3,u,u,u,B.c,u,B.jt,u,u,u,u,B.cu)),1),B.aa,A.E(A.eh(D.c5w,u,D.h9V,this.gcf3(),A.dq(u,u,B.w.j(0.35),u,u,u,u,u,u,B.c,u,u,B.jt,u,u,D.b7G,u,u,u,B.cu)),1)],w),B.m,u,B.e,B.j,0,u,u),u,u,8,8,u,u))
return new A.h5(1.7777777777777777,A.aI(!1,B.a4,!0,B.ua,new A.an(B.a0,u,B.b_,B.t,v,u),B.ap,t,0,u,u,u,u,u,B.aj),u)}}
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
C.a_H.prototype={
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
if(w.length===0){u.c.L(x.q).f.T(D.fBQ)
return}t=u.c
t.toString
v=u.e
A.a8(t,!1).P(new C.aVP(w,v))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.Q(d).ax.a===B.H,l=m?B.ei:B.c,k=A.p(20),j=A.r(n,D.c5c,B.f,n,n,new A.q(B.b3.j(0.15),n,n,A.p(12),n,n,B.o),n,44,n,n,n,n,n,44),i=A.c("Create Project",n,n,n,n,n,n,A.n(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,18,n,n,B.u,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.E(A.x(A.a([i,B.bD,A.c("Add a thumbnail and budget items after creating.",n,n,n,n,n,n,A.n(n,n,m?B.bs:B.br,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.B,n,B.e,B.j,0,B.p),1)
j=A.B(A.a([j,B.bb,i,A.aK(n,n,n,n,A.W(B.cF,m?B.bs:B.br,n,n,n,n),n,n,n,new C.daq(d),n,n,n,n,n,n)],h),B.m,n,B.e,B.j,0,n,n)
i=A.c("Project thumbnail (16:9)",n,n,n,n,n,n,A.n(n,n,m?B.bs:B.br,n,n,n,n,n,n,n,n,12,n,n,B.P,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
w=A.c("Full animated preview \u2014 use Themes or Your photos below",n,n,n,n,n,n,A.n(n,n,m?B.bs:B.br,n,n,n,n,n,n,n,n,11,n,n,B.cE,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
v=C.huc(new C.dar(o),o.e)
u=o.d
u===$&&A.d()
t=A.n(n,n,m?B.aQ:B.aD,n,n,n,n,n,n,n,n,n,n,n,B.a6,n,n,!0,n,n,n,n,n,n,n,n)
s=m?B.jQ:B.jS
r=A.p(12)
q=A.p(12)
p=m?B.eq:B.bO
t=A.aQ(n,B.M,!0,n,!0,B.t,n,A.aR(),u,n,n,n,n,n,2,A.bC(n,new A.b7(4,r,B.dA),n,n,n,n,n,n,!0,new A.b7(4,q,new A.az(p,1,B.r,-1)),n,n,n,n,n,s,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Kitchen remodel, Wedding, etc.",n,n,n,n,n,n,n,n,"Project name",!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.y,!0,n,!0,n,!1,n,B.am,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new C.das(o),n,!1,n,n,!1,n,!0,n,B.ag,n,n,n,n,n,n,n,n,n,n,n,t,!0,B.a8,n,A1.L7,n,n,n,n)
u=m?B.aQ:B.aD
m=m?B.eq:B.bO
return A.eW(n,l,new A.cV(B.lY,A.cf(A.x(A.a([j,B.aO,i,B.at,w,B.Q,v,B.aO,t,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.dat(d),A.dq(n,n,n,n,n,n,n,n,n,u,n,n,B.cB,n,new A.bc(A.p(12),B.a1),new A.az(m,1,B.r,-1),n,n,n,n)),1),B.ar,A.E(A.bR(D.hab,n,o.ga49(),A.br(B.b3,n,n,n,B.c,n,B.cB,n,new A.bc(A.p(12),B.a1),n,n,n)),1)],h),B.m,n,B.e,B.j,0,n,n)],h),B.B,n,B.e,B.O,0,B.p),B.t,n,B.y,n,n,B.CN,n,n,B.ah),n),n,n,n,B.CO,n,B.dg,n,new A.bc(k,B.a1),n)}}
C.a_G.prototype={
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
if(w.length===0){this.c.L(x.q).f.T(D.fzt)
return}v=this.c
v.toString
A.a8(v,!1).P(new C.aVO(w))},
C(d){var w,v,u,t,s,r,q=null,p=A.Q(d).ax.a===B.H,o=p?B.ei:B.c,n=A.p(20),m=A.r(q,D.c1J,B.f,q,q,new A.q(B.bV.j(0.15),q,q,A.p(12),q,q,B.o),q,44,q,q,q,q,q,44),l=A.c("Create Family Tree",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,18,q,q,B.u,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),k=x.p
l=A.E(A.x(A.a([l,B.bD,A.c("Build generations with photos, notes, and profiles.",q,q,q,q,q,q,A.n(q,q,p?B.bs:B.br,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],k),B.B,q,B.e,B.j,0,B.p),1)
m=A.B(A.a([m,B.bb,l,A.aK(q,q,q,q,A.W(B.cF,p?B.bs:B.br,q,q,q,q),q,q,q,new C.dam(d),q,q,q,q,q,q)],k),B.m,q,B.e,B.j,0,q,q)
l=B.b3.j(p?0.12:0.08)
w=A.p(12)
v=A.M(B.b3.j(0.25),B.r,1)
u=A.W(B.aqb,B.b3.j(0.9),q,q,q,18)
l=A.r(q,A.B(A.a([u,B.ar,A.E(A.c("Example: Historia ya M'Bembe",q,q,q,q,q,q,A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,12,q,q,B.a6,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),1)],k),B.m,q,B.e,B.j,0,q,q),B.f,q,q,new A.q(l,q,v,w,q,q,B.o),q,q,q,q,B.bH,q,q,1/0)
w=this.d
w===$&&A.d()
v=A.n(q,q,p?B.aQ:B.aD,q,q,q,q,q,q,q,q,q,q,q,B.a6,q,q,!0,q,q,q,q,q,q,q,q)
u=p?B.jQ:B.jS
t=A.p(12)
s=A.p(12)
r=p?B.eq:B.bO
v=A.aQ(q,B.M,!0,q,!0,B.t,q,A.aR(),w,q,q,q,q,q,2,A.bC(q,new A.b7(4,t,B.dA),q,q,q,q,q,q,!0,new A.b7(4,s,new A.az(r,1,B.r,-1)),q,q,q,q,q,u,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,"Enter your family name or title",q,q,q,q,q,q,q,q,"Family tree name",!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.y,!0,q,!0,q,!1,q,B.am,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,q,q,new C.dan(this),q,!1,q,q,!1,q,!0,q,B.ag,q,q,q,q,q,q,q,q,q,q,q,v,!0,B.a8,q,B.l3,q,q,q,q)
w=p?B.aQ:B.aD
p=p?B.eq:B.bO
return A.eW(q,o,new A.cV(B.lY,A.cf(A.x(A.a([m,B.aO,l,B.ay,v,B.bI,A.B(A.a([A.E(A.ec(B.dF,new C.dao(d),A.dq(q,q,q,q,q,q,q,q,q,w,q,q,B.cB,q,new A.bc(A.p(12),B.a1),new A.az(p,1,B.r,-1),q,q,q,q)),1),B.ar,A.E(A.bR(D.hh0,q,this.ga49(),A.br(B.bV,q,q,q,B.c,q,B.cB,q,new A.bc(A.p(12),B.a1),q,q,q)),1)],k),B.m,q,B.e,B.j,0,q,q)],k),B.B,q,B.e,B.O,0,B.p),B.t,q,B.y,q,q,B.CN,q,q,B.ah),q),q,q,q,B.CO,q,B.dg,q,new A.bc(n,B.a1),q)}}
C.a_6.prototype={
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
gb6S(){var w,v=this.w
if(v==="other"){v=this.r
v===$&&A.d()
w=B.a.i(v.a.a)
return w.length===0?"units":w}return v},
aRh(d){var w,v=B.h.D(this.gKO()+d,0.25,999999),u=B.h.b8(v),t=this.e
t===$&&A.d()
if(v===u)u=B.n.v(B.h.M(v))
else{u=B.h.a7(v,2)
w=A.ag("\\.?0+$",!0,!1,!1,!1)
u=A.aF(u,w,"")}t.sb7(0,u)
this.l(new C.cHG())},
aAm(d,e,f,g){var w=null,v=g!=null?A.W(g,B.b3,w,w,w,20):w,u=d.a,t=u?B.jQ:B.jS,s=A.p(14),r=A.p(14)
u=u?B.eq:B.bO
return A.bC(w,new A.b7(4,s,B.dA),w,B.bH,w,w,w,w,!0,new A.b7(4,r,new A.az(u,1,B.r,-1)),w,w,w,w,w,t,!0,w,w,w,w,new A.b7(4,A.p(14),B.afb),w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,e,!0,!0,!1,w,v,w,w,w,w,w,w,w,w,w,w,w,w)},
cf4(d,e,f){return this.aAm(d,e,f,null)},
Lv(){var w,v,u,t,s=this,r=s.d
r===$&&A.d()
w=B.a.i(r.a.a)
if(s.gal_()<=0){s.c.L(x.q).f.T(D.fDI)
return}r=s.c
r.toString
v=s.gKO()
u=s.gal_()
t=s.gb6S()
A.a8(r,!1).P(new C.aTS(w,v,u,t))},
C(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.Q(d).ax.a===B.H,m=new C.uk(n),l=n?B.ei:B.c,k=A.p(24),j=x.O,i=A.a([B.b3.j(0.22),B.bV.j(0.14)],j),h=A.p(14)
i=A.r(o,D.bW0,B.f,o,o,new A.q(o,o,A.M(B.b3.j(0.35),B.r,1),h,o,new A.ab(B.a5,B.a9,B.x,i,o,o),B.o),o,48,o,o,o,o,o,48)
h=A.c("Add Budget Item",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,19,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
w=x.p
h=A.E(A.x(A.a([h,B.bD,A.c("Amount required \xb7 name optional",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,12,o,o,B.cE,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1)
i=A.B(A.a([i,B.bb,h,A.aK(o,o,o,o,A.W(B.cF,n?B.bs:B.br,o,o,o,o),o,o,o,new C.cHM(d),o,o,o,o,o,o)],w),B.m,o,B.e,B.j,0,o,o)
h=p.d
h===$&&A.d()
v=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.a6,o,o,!0,o,o,o,o,o,o,o,o)
v=A.aQ(o,B.M,!0,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.aAm(m,"Item name (optional)","Lumber, paint, labor\u2026",B.Qt),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,A1.L7,o,o,o,o)
h=A.c("Units",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,12,o,o,B.F,o,o,!0,o,0.3,o,o,o,o,o,o),o,o,o)
u=n?B.jQ:B.jS
t=A.p(14)
s=A.M(n?B.eq:B.bO,B.r,1)
r=A.aK(o,o,o,o,A.W(B.x7,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cHN(p),o,o,o,o,o,B.cu)
q=p.e
q===$&&A.d()
q=A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),q,o,o,o,o,o,2,D.c6Y,B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eJ,o,o,o,1,o,o,!1,"\u2022",o,new C.cHO(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.u,o,o,!0,o,o,o,o,o,o,o,o),!0,B.K,o,B.as,o,o,o,o)
u=A.r(o,A.B(A.a([r,new A.a6(52,o,q,o),A.aK(o,o,o,o,A.W(B.i2,n?B.aQ:B.aD,o,o,o,20),o,o,o,new C.cHP(p),o,o,o,o,o,B.cu)],w),B.m,o,B.e,B.O,0,o,o),B.f,o,o,new A.q(u,o,s,t,o,o,B.o),o,o,o,o,o,o,o,o)
t=p.f
t===$&&A.d()
s=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o)
s=A.B(A.a([u,B.ar,A.E(A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),t,o,o,o,o,o,2,p.aAm(m,"Amount","0.00",B.kt),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,B.eJ,o,o,o,1,o,o,!1,"\u2022",o,new C.cHQ(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,s,!0,B.a8,o,B.as,o,o,o,o),1)],w),B.B,o,B.e,B.j,0,o,o)
t=x.gv
u=A.A(new A.O(D.deo,new C.cHR(p,m),t),t.k("ak.E"))
i=A.a([i,B.bI,v,B.ay,h,B.Q,s,B.ad,A.bY(B.bE,u,B.bp,o,6,6)],w)
if(p.w==="other"){h=p.r
h===$&&A.d()
v=A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
B.d.u(i,A.a([B.Y,A.aQ(o,B.M,!1,o,!0,B.t,o,A.aR(),h,o,o,o,o,o,2,p.cf4(m,"Custom unit","rolls, sheets, trips\u2026"),B.y,!0,o,!0,o,!1,o,B.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cHS(p),o,o,o,!1,o,o,!1,o,!0,o,B.ag,o,o,o,o,o,o,o,o,o,o,o,v,!0,B.a8,o,B.l3,o,o,o,o)],w))}i.push(B.aO)
h=B.b3.j(n?0.18:0.1)
j=A.a([h,B.bV.j(n?0.12:0.06)],j)
h=A.p(16)
v=A.M(B.b3.j(0.35),B.r,1)
u=A.c("Line total",o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,11,o,o,B.P,o,o,!0,o,0.4,o,o,o,o,o,o),o,o,o)
t=p.gKO()===B.h.b8(p.gKO())?B.h.M(p.gKO()):p.gKO()
s=p.gb6S()
r=A.Bw(p.gal_())
i.push(A.r(o,A.B(A.a([A.E(A.x(A.a([u,B.at,A.c(A.v(t)+" "+s+" \xd7 "+r,o,o,o,o,o,o,A.n(o,o,n?B.bs:B.br,o,o,o,o,o,o,o,o,12,o,o,B.a6,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],w),B.B,o,B.e,B.j,0,B.p),1),C.bGB(p.gKO()*p.gal_(),B.b5,!1,B.u)],w),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(o,o,v,h,o,new A.ab(B.a5,B.a9,B.x,j,o,o),B.o),o,o,o,o,B.jv,o,o,o))
i.push(B.bI)
j=A.p(14)
h=n?B.eq:B.bO
h=A.dq(o,o,o,o,o,o,o,o,o,o,o,o,B.cB,o,new A.bc(j,B.a1),new A.az(h,1,B.r,-1),o,o,o,o)
i.push(A.B(A.a([A.E(A.ec(A.c("Cancel",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,o,o,o,B.P,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),new C.cHT(d),h),1),B.ar,A.E(A.dp(D.atQ,o,D.hd3,p.ga49(),A.br(B.b3,o,o,0,B.c,o,B.cB,o,new A.bc(A.p(14),B.a1),o,o,o)),2)],w),B.m,o,B.e,B.j,0,o,o))
return A.eW(o,l,new A.cV(B.MF,A.cf(A.x(i,B.al,o,B.e,B.O,0,B.p),B.t,o,B.y,o,o,A4.uP,o,o,B.ah),o),o,o,o,B.P4,o,B.dg,o,new A.bc(k,B.a1),o)}}
C.a2R.prototype={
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
v=A.aQ(s,B.M,!0,s,!0,B.t,s,A.aR(),w,s,s,s,s,s,2,A.bC(s,new A.b7(4,A.p(12),B.dA),s,s,s,s,s,s,!0,s,s,s,s,s,s,r,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,u,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.y,!0,s,!0,s,!1,s,B.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,new C.fmx(t,d),s,!1,s,s,!1,s,!0,s,B.ag,s,s,s,s,s,s,s,s,s,s,s,v,!0,B.a8,s,B.as,s,s,s,s)
u=A.E(A.ec(B.dF,new C.fmy(d),s),1)
r=A.br(B.bV,s,s,s,s,s,s,s,s,s,s,s)
w=x.p
return A.eW(s,q,new A.C(B.CN,A.x(A.a([o,B.ay,v,B.aO,A.B(A.a([u,B.ar,A.E(A.bR(A.c(t.a.f,s,s,s,s,s,s,s,s,s,s),s,new C.fmz(t,d),r),1)],w),B.m,s,B.e,B.j,0,s,s)],w),B.m,s,B.e,B.O,0,B.p),s),s,s,s,s,s,B.dg,s,new A.bc(p,B.a1),s)}}
C.ad7.prototype={
a8(){return"WorksheetFrameStyle."+this.b}}
C.Gy.prototype={
S(){return new C.byW(null,null)}}
C.byW.prototype={
a1(){var w,v=this
v.a3()
w=A.bs(null,D.bCW,null,1,null,v)
w.dB(0)
v.d!==$&&A.aV()
v.d=w},
t(){var w=this.d
w===$&&A.d()
w.t()
this.bBy()},
gbDa(){switch(this.a.r.a){case 1:return A.a([B.b3,B.bV,B.b5],x.O)
case 2:return A.a([B.bu,B.b3,B.b5],x.O)
case 3:return A.a([B.aI,B.ck,B.jR],x.O)
case 4:return A.a([B.fz,B.bV,B.fp],x.O)
case 0:return A.a([B.b3,B.bV,B.b5],x.O)}},
C(d){var w=A.Q(d),v=this.d
v===$&&A.d()
return new A.dS(A.c9(v,new C.fmv(this,new C.uk(w.ax.a===B.H)),null),null)}}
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
this.bBz()},
C(d){var w=this.d
w===$&&A.d()
return A.c9(w,new C.fmw(this),null)}}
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
if(r===0||w.f)A.bf(A.jQ(y.B));--r
q=new A.BU(w,r)
w.jX()
r=t[r].b
r===$&&A.d()
r=r.a.length()
p.aUV(d,q,r,o,0,0.2,4.2,0.92)
p.aUV(d,q,r,s,0.52,0.11,3.2,0.58)}},
aUV(d,e,f,g,h,i,j,k){var w,v,u,t=B.h.F(g+h,1)*f,s=A.hS1(e.a.a,e,t,t+f*i,!0),r=A.aia(s.glk().a.getBounds())
$.T()
w=A.L()
w.b=B.ab
w.c=j
w.d=B.bF
w.f=!0
v=this.f
u=k*this.e
w.san(new A.ab(B.a5,B.a9,B.x,A.a([v[0].j(0),v[0].j(u),v[1].j(u),v[0].j(0)],x.O),B.IW,null).aB(0,r))
d.ae(s,w)},
aF(d){return d.b!==this.b||d.d!==this.d}}
C.aPJ.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.aPK.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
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
C.Mn(w,v)
this.a4()},
aiO(){var w=0,v=A.j(x.H),u=this,t,s
var $async$aiO=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.bF5(t.c,t.d.a),$async$aiO)
case 2:s=e
if(s!=null&&u.c!=null)u.l(new C.eUQ(u,s))
return A.h(null,v)}})
return A.i($async$aiO,v)},
Rx(){var w=0,v=A.j(x.H),u=this,t,s
var $async$Rx=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:u.l(new C.eUH(u))
t=u.a.c
s=u.d
s===$&&A.d()
w=2
return A.b(C.Mn(t,s),$async$Rx)
case 2:if(u.c!=null)u.l(new C.eUI(u))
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
return A.b(A.cp(null,null,!0,null,new C.eUO(t,new C.uk(p.ax.a===B.H)),s,null,!0,!0,x.T),$async$S2)
case 3:r=e
if(r==null||t.c==null){w=1
break}p=t.d
p===$&&A.d()
q=p.c
w=q!=null&&q!==r?4:5
break
case 4:w=6
return A.b(C.aa4(q),$async$S2)
case 6:case 5:t.l(new C.eUP(t,r))
w=7
return A.b(t.Rx(),$async$S2)
case 7:case 1:return A.h(u,v)}})
return A.i($async$S2,v)},
X7(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$X7=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(C.iwc(r),$async$X7)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.l(new C.eUC(t,new C.rG(B.n.v(1000*Date.now()),s.a,s.b,s.c,s.d)))
w=4
return A.b(t.Rx(),$async$X7)
case 4:case 1:return A.h(u,v)}})
return A.i($async$X7,v)},
ck7(){var w,v,u=this,t=u.c
t.toString
w=u.a.c
v=u.d
v===$&&A.d()
C.hJm(t,new C.eUG(u),w,v)},
acG(d){var w=null,v=B.c.j(d?0.85:0.55)
return A.r(w,w,B.f,w,w,new A.q(w,w,new A.bE(new A.az(v,2.5,B.r,-1),B.a1,B.a1,new A.az(B.c.j(d?0.85:0.55),2.5,B.r,-1)),D.b7v,w,w,B.o),w,22,w,w,w,w,w,22)},
abI(d){return this.bP9(d)},
bP9(d){var w=0,v=A.j(x.H),u=this
var $async$abI=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:u.l(new C.eUF(u,d))
w=2
return A.b(u.Rx(),$async$abI)
case 2:return A.h(null,v)}})
return A.i($async$abI,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.Q(a2).ax.a===B.H,e=f?B.c4:B.j_,d=A.p(8),a0=A.W(A_.a2Y,f?B.bs:B.br,g,g,g,16),a1=x.p
a0=A.aM(!1,d,!0,new A.C(B.Hr,A.B(A.a([a0,B.b8,A.c("Back to Projects",g,g,g,g,g,g,A.n(g,g,f?B.bs:B.br,g,g,g,g,g,g,g,g,g,g,g,B.a6,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1),B.m,g,B.e,B.O,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,new C.eUR(h,a2),g,g,g,g,g,g,g)
d=h.d
d===$&&A.d()
d=d.c
if(d!=null&&B.a.Y(d,"ngmy:thumb:"))d=new A.an(B.a0,g,B.b_,B.t,A.a([A.bB(A.p(22),C.aSS(!0,A.p(22),1/0,B.pG,g,d,1/0),B.ap),A.ao(10,A.dp(D.c_G,g,D.hfn,h.gb4R(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hi,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g)
else{d=A.p(22)
w=x.V
v=A.a([new A.ad(0,B.I,B.b3.j(f?0.5:0.38),B.f5,22),new A.ad(-4,B.I,B.bV.j(0.2),B.J,32)],w)
u=A.p(17)
t=A.M(B.c.j(0.45),B.r,1.2)
w=A.a([new A.ad(-2,B.I,B.c.j(0.18),B.J,10)],w)
s=A.p(16)
r=h.d
v=A.r(g,A.r(g,A.bB(s,new A.an(B.a0,g,B.b_,B.t,A.a([C.aSS(!0,A.p(16),1/0,B.PT,g,r.c,1/0),new A.bQ(new A.q(g,g,g,g,g,new A.ab(B.aZ,B.b1,B.x,A.a([B.c.j(0.06),B.L,B.w.j(0.22)],x.O),g,g),B.o),B.bl,g,g),A.ao(g,h.acG(!0),g,g,8,g,8,g),A.ao(g,A.cEk(h.acG(!0),!0,!1),g,g,g,8,8,g),A.ao(8,A.cEk(h.acG(!1),!1,!0),g,g,8,g,g,g),A.ao(8,A.cEk(h.acG(!1),!0,!0),g,g,g,8,g,g),A.ao(10,A.dp(D.bWD,g,D.h8V,h.gb4R(),A.br(B.w.j(0.45),g,g,g,B.c,g,B.hi,g,new A.bc(A.p(12),B.a1),g,g,g)),g,g,g,10,g,g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,t,u,w,g,B.o),g,g,g,g,g,g,g,g),B.f,g,g,new A.q(g,g,g,d,v,D.c8C,B.o),g,g,g,g,B.nH,g,g,g)
d=v}w=h.d
w=A.c(w.b,g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,22,g,g,B.u,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
q=h.d.d.length
v=A.p(22)
u=x.O
u=f?A.a([D.bi4,B.oj,B.i0],u):A.a([B.b5,B.b3,B.bV],u)
t=x.V
s=A.a([new A.ad(0,B.I,B.b3.j(f?0.45:0.35),B.f5,24)],t)
r=A.p(22)
p=A.ao(g,A.W(B.lH,B.c.j(0.08),g,g,g,120),g,g,g,-24,-24,g)
o=B.c.j(0.16)
n=A.p(20)
m=A.M(B.c.j(0.22),B.r,1)
l=q===1?"item":"items"
n=A.a([A.B(A.a([A.r(g,A.c(""+q+" "+l,g,g,g,g,g,g,A.n(g,g,B.c.j(0.92),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,0.3,g,g,g,g,g,g),g,g,g),B.f,g,g,new A.q(o,g,m,n,g,g,B.o),g,g,g,g,B.hw,g,g,g)],a1),B.m,g,B.e,B.j,0,g,g),B.ay,A.c("PROJECT TOTAL",g,g,g,g,g,g,A.n(g,g,B.c.j(0.75),g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,1.4,g,g,g,g,g,g),g,g,g),B.ak,C.bGB(h.d.gyh(),B.c,!0,B.u)],a1)
if(q>0)B.d.u(n,A.a([B.Q,A.c("Sum of all budget line items",g,g,g,g,g,g,A.n(g,g,B.c.j(0.65),g,g,g,g,g,g,g,g,11,g,g,B.cE,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],a1))
o=A.E(A.x(n,B.B,g,B.e,B.j,0,B.p),1)
n=A.p(14)
m=A.p(14)
l=B.c.j(0.12)
k=A.M(B.hf.j(0.75),B.r,1.6)
t=A.a([new A.ad(0,B.I,B.aI.j(0.28),B.cZ,14)],t)
j=B.aI.j(0.22)
i=A.p(10)
u=A.r(g,A.bB(r,new A.an(B.a0,g,B.ac,B.t,A.a([p,new A.C(D.bHL,A.B(A.a([o,B.ar,A.aI(!1,B.a4,!0,g,A.aM(!1,n,!0,A.eM(new A.C(B.wL,A.x(A.a([A.r(g,D.atq,B.f,g,g,new A.q(j,g,A.M(B.aI.j(0.5),B.r,1),i,g,g,B.o),g,g,g,g,B.ct,g,g,g),B.hE,D.fZ_],a1),B.m,g,B.e,B.O,0,B.p),g),g,new A.q(l,g,k,m,t,g,B.o),g,g,g),g,!0,g,g,g,g,g,g,g,g,g,g,g,h.gck6(),g,g,g,g,g,g,g),B.f,B.L,0,g,g,g,g,g,B.aj)],a1),B.m,g,B.e,B.j,0,g,g),g)],a1),g),B.ap),B.f,g,g,new A.q(g,g,g,v,s,new A.ab(B.aC,B.aG,B.x,u,g,g),B.o),g,g,g,g,g,g,g,g)
s=h.d.d.length
d=A.a([new A.h5(1.7777777777777777,d,g),B.aO,w,B.Q,u,B.bI,A.B(A.a([A.c("Budget Items ("+s+")",g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,16,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.b7,A.dp(Af.a4B,g,D.fWP,h.gbDE(),A.br(B.b3,g,g,g,B.c,g,B.hj,g,new A.bc(A.p(12),B.a1),g,g,g))],a1),B.m,g,B.e,B.j,0,g,g),B.ad],a1)
w=h.d.d
if(w.length===0){w=f?B.ei:B.c
v=A.p(14)
u=A.M(f?B.eq:B.bO,B.r,1)
t=A.W(B.a3o,f?B.bs:B.br,g,g,g,48)
s=A.c("No budget items yet",g,g,g,g,g,g,A.n(g,g,f?B.aQ:B.aD,g,g,g,g,g,g,g,g,g,g,g,B.P,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
d.push(A.r(g,A.x(A.a([t,B.Y,s,B.ak,A.c("Add item names, units, and prices to track spending.",g,g,g,g,g,g,A.n(g,g,f?B.bs:B.br,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),B.K,g,g)],a1),B.m,g,B.e,B.j,0,B.p),B.f,g,g,new A.q(w,g,u,v,g,g,B.o),g,g,g,g,B.pz,g,g,1/0))}else B.d.u(d,new A.O(w,new C.eUS(h,new C.uk(f)),A.U(w).k("O<1,w>")))
if(h.e)d.push(new A.C(B.yY,A.at(A.od(g,f?B.bs:B.br,g,g,g,g,g,g,g,g),g,g,g),g))
return A.cc(g,e,A.bo(!0,A.x(A.a([new A.C(A0.CF,a0,g),A.E(A.cf(A.x(d,B.B,g,B.e,B.j,0,B.p),B.t,g,B.y,g,g,E.z5,g,g,B.ah),1)],a1),B.B,g,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),g,!1,!1,g,g)},
bHf(d,e){var w,v,u=null,t=d.b,s=B.a.i(t).length===0,r=e.a,q=r?B.ei:B.c,p=A.p(16),o=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.cZ,12)],x.V),n=A.p(16),m=A.r(u,u,B.f,u,u,D.b9Z,u,u,u,u,u,u,u,5),l=B.b3.j(r?0.22:0.12),k=A.p(12)
l=A.r(u,A.W(s?B.jz:B.hm,B.b5,u,u,u,20),B.f,u,u,new A.q(l,u,u,k,u,u,B.o),u,40,u,u,u,u,u,40)
if(s)t=B.bL
else{k=x.p
t=A.a([A.c(t,u,2,B.a2,u,u,u,A.n(u,u,r?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,1.25,!0,u,u,u,u,u,u,u,u),u,u,u)],k)
if(d.c!==1||d.e!=="each"){w=d.gd_P()
v=A.Bw(d.d)
B.d.u(t,A.a([B.at,A.c(w+" "+v,u,u,u,u,u,u,A.n(u,u,r?B.bs:B.br,u,u,u,u,u,u,u,u,12,u,u,B.a6,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],k))}t=A.x(t,B.B,u,B.bd,B.O,0,B.p)}t=A.E(t,1)
k=A.a([B.b3.j(0.14),B.bV.j(0.1)],x.O)
w=A.p(12)
k=A.r(u,C.bGB(d.c*d.d,B.b5,!1,B.u),B.f,u,u,new A.q(u,u,u,w,u,new A.ab(B.a5,B.a9,B.x,k,u,u),B.o),u,u,u,u,B.hi,u,u,u)
w=x.p
return A.r(u,A.bB(n,new A.NL(A.B(A.a([m,A.E(new A.C(B.amS,A.B(A.a([l,B.bb,t,B.aa,k,A.aK(u,u,u,u,A.W(B.cF,(r?B.bs:B.br).j(0.75),u,u,u,20),u,u,u,new C.eUD(this,d),u,u,u,u,u,B.cu)],w),B.m,u,B.e,B.j,0,u,u),u),1)],w),B.al,u,B.e,B.j,0,u,u),u),B.ap),B.f,u,D.b8V,new A.q(q,u,u,p,o,u,B.o),u,u,u,B.d7,u,u,u,u)}}
C.afa.prototype={
FD(d){return this.bQw(d)},
bQw(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$FD=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:o=t.c
w=3
return A.b(M.r8(d,o,!1),$async$FD)
case 3:if(!f||d.e==null){w=1
break}A.a8(d,!1).P(null)
w=4
return A.b(A.bP(Ar.OO,null,x.H),$async$FD)
case 4:s=t.d
w=5
return A.b(C.fYl(!0,o,s),$async$FD)
case 5:r=f
q=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
w=6
return A.b(A.LW(r,"ngmy_project_"+A.aF(s.b,q,"_"),!1),$async$FD)
case 6:p=f
w=7
return A.b(M.r7(o,!1),$async$FD)
case 7:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(p,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$FD,v)},
a10(d){return this.cAx(d)},
cAx(d){var w=0,v=A.j(x.H),u,t=this,s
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
Ry(d){return this.cwy(d)},
cwy(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$Ry=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(A.iy(d,D.aNg,!0,"NgmyWorksheetProjectScan",x.N),$async$Ry)
case 3:s=f
if(s==null||B.a.i(s).length===0){w=1
break}w=4
return A.b(C.bGC(s),$async$Ry)
case 4:r=f
if(r==null){if(d.e==null){w=1
break}d.L(x.q).f.T(D.fCQ)
w=1
break}q=C.hjY(r)
p=t.e.$1(q)
w=5
return A.b(x.x.b(p)?p:A.ep(p,x.H),$async$Ry)
case 5:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+q.b+'" from QR',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$Ry,v)},
a11(d){return this.cIU(d)},
cIU(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$a11=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:A.a8(d,!1).P(null)
w=3
return A.b(C.bG7(),$async$a11)
case 3:s=f
if(s==null){w=1
break}r=C.hjY(s)
q=t.e.$1(r)
w=4
return A.b(x.x.b(q)?q:A.ep(q,x.H),$async$a11)
case 4:if(d.e==null){w=1
break}d.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+r.b+'" from file',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$a11,v)},
C(d){var w=this,v=null,u=A.Q(d).ax.a===B.H,t=new C.uk(u),s=w.d.d.length,r=u?B.ei:B.c,q=A.p(28),p=A.a([new A.ad(0,B.I,B.w.j(u?0.35:0.08),B.kA,36)],x.V),o=x.p
return A.bo(!0,new A.C(B.wK,A.r(v,A.x(A.a([w.cz7(d,t,s),new A.C(D.bHb,A.x(A.a([w.b2X(t,"QR restore"),B.Y,A.B(A.a([w.b2W(t,!0,B.jA,B.aI,B.aI,new C.eUU(w,d),"Show to scan","QR code"),B.ar,w.aAn(t,B.jB,B.b2,B.bj,new C.eUV(w,d),"From camera","Scan QR")],o),B.m,v,B.e,B.j,0,v,v),B.dr,w.b2X(t,"Backup files"),B.Y,A.B(A.a([w.aAn(t,B.hz,B.b3,B.bV,new C.eUW(w,d),"Full copy","Backup file"),B.ar,w.aAn(t,S.zO,B.av,B.aW,new C.eUX(w,d),".json backup","Upload file")],o),B.m,v,B.e,B.j,0,v,v)],o),B.B,v,B.e,B.j,0,B.p),v)],o),B.m,v,B.e,B.O,0,B.p),B.ap,v,v,new A.q(r,v,v,q,p,v,B.o),v,v,v,v,v,v,v,v),v),!0,!1,B.ae,!0,!0)},
cz7(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=x.O
k=e.a?A.a([B.fC,B.cW,B.hJ],k):A.a([B.b5,B.b3,B.bV],k)
w=A.ao(l,A.W(B.va,B.c.j(0.07),l,l,l,110),l,l,l,-20,-10,l)
v=A.at(A.r(l,l,B.f,l,l,new A.q(B.c.j(0.35),l,l,A.p(4),l,l,B.o),l,4,l,B.lF,l,l,l,36),l,l,l)
u=A.p(14)
t=A.M(B.c.j(0.45),B.r,1.5)
s=A.a([new A.ad(0,B.I,B.w.j(0.2),B.cZ,12)],x.V)
r=this.d
s=A.r(l,C.aSS(!0,A.p(13),64,D.bRL,l,r.c,64),B.ap,l,l,new A.q(l,l,t,u,s,l,B.o),l,64,l,l,l,l,l,64)
u=A.c("Share project",l,l,l,l,l,l,A.n(l,l,B.c.j(0.78),l,l,l,l,l,l,l,l,11,l,l,B.F,l,l,!0,l,1.1,l,l,l,l,l,l),l,l,l)
t=A.c(r.b,l,2,B.a2,l,l,l,K.acv,l,l,l)
r=C.bGB(r.gyh(),B.c,!1,B.u)
q=B.c.j(0.16)
p=A.p(20)
o=A.M(B.c.j(0.22),B.r,1)
n=f===1?"item":"items"
m=x.p
return A.r(l,new A.an(B.a0,l,B.ac,B.t,A.a([w,new A.C(D.bHx,A.x(A.a([v,A.B(A.a([s,B.eN,A.E(A.x(A.a([u,B.at,t,B.Q,A.B(A.a([r,B.aa,A.r(l,A.c(""+f+" "+n,l,l,l,l,l,l,A.n(l,l,B.c.j(0.9),l,l,l,l,l,l,l,l,10,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),B.f,l,l,new A.q(q,l,o,p,l,l,B.o),l,l,l,l,B.eZ,l,l,l)],m),B.m,l,B.e,B.j,0,l,l)],m),B.B,l,B.e,B.j,0,B.p),1),A.aK(l,l,l,l,A.W(B.cF,B.c.j(0.85),l,l,l,l),l,l,l,new C.eUT(d),l,l,l,A.nm(l,B.c.j(0.12),l,l,l,l,l,l,l,l,l,l,E.aVS,l,l,l,l),l,l)],m),B.B,l,B.e,B.j,0,l,l)],m),B.m,l,B.e,B.j,0,B.p),l)],m),l),B.f,l,l,new A.q(l,l,l,l,l,new A.ab(B.aC,B.aG,B.x,k,l,l),B.o),l,l,l,l,l,l,l,1/0)},
b2X(d,e){var w=null,v=A.r(w,w,B.f,w,w,new A.q(B.b3,w,w,A.p(2),w,w,B.o),w,14,w,w,w,w,w,3)
return A.B(A.a([v,B.aa,A.c(e.toUpperCase(),w,w,w,w,w,w,A.n(w,w,d.a?B.bs:B.br,w,w,w,w,w,w,w,w,11,w,w,B.F,w,w,!0,w,0.9,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.j,0,w,w)},
b2W(d,e,f,g,h,i,j,k){var w,v,u,t,s,r=null,q=A.p(18),p=A.p(18),o=d.a,n=o?D.aln:B.aQ
if(e)w=B.aI.j(o?0.45:0.35)
else{w=o?B.eq:B.bO
w=w.j(o?0.8:1)}w=A.M(w,B.r,e?1.5:1)
v=e?A.a([new A.ad(0,B.I,B.aI.j(0.12),B.cZ,14)],x.V):r
u=g.j(o?0.22:0.14)
t=A.p(12)
s=A.M(h.j(0.35),B.r,1)
t=A.r(r,A.W(f,h,r,r,r,22),B.f,r,r,new A.q(u,r,s,t,r,r,B.o),r,r,r,r,B.uQ,r,r,r)
u=A.c(k,r,r,r,r,r,r,A.n(r,r,o?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.eM(new A.C(E.a1p,A.x(A.a([t,B.ad,u,B.bD,A.c(j,r,r,r,r,r,r,A.n(r,r,o?B.bs:B.br,r,r,r,r,r,r,r,r,11,r,r,B.cE,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),r),r,new A.q(n,r,w,p,v,r,B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,i,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
aAn(d,e,f,g,h,i,j){return this.b2W(d,!1,e,f,g,h,i,j)}}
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
break}r.l(new C.eUx(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.eUy(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$agK,v)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(d).ax.a===B.H,f=g?B.C3:B.j_,e=i.d
e=e==null?h:B.a.Y(e,"NGMYWSSYNC2|")
w=e===!0
v=i.a.d.d.length
e=A.aK(h,h,h,h,A.W(B.eR,g?B.af:B.ao,h,h,h,18),h,h,h,new C.eUz(d),h,h,h,h,h,h)
u=x.p
e=A.B(A.a([e,A.E(A.c("Project QR",h,h,h,h,h,h,A.n(h,h,g?B.c:B.a_,h,h,h,h,h,h,h,h,17,h,h,B.u,h,h,!0,h,h,h,h,h,h,h,h),B.K,h,h),1),B.tU],u),B.m,h,B.e,B.j,0,h,h)
t=A.p(24)
s=x.O
s=g?A.a([B.fC,B.cW,B.hJ],s):A.a([B.b5,B.b3,B.bV],s)
r=x.V
q=A.a([new A.ad(0,B.I,B.b3.j(g?0.4:0.3),B.f5,24)],r)
p=i.a.d
o=A.c(p.b,h,h,h,h,h,h,B.dl,B.K,h,h)
p=C.bGB(p.gyh(),B.c,!1,B.u)
n=B.c.j(0.16)
m=A.p(20)
l=v===1?"item":"items"
s=A.r(h,A.x(A.a([o,B.ak,A.B(A.a([p,B.aa,A.r(h,A.c(""+v+" "+l,h,h,h,h,h,h,A.n(h,h,B.c.j(0.9),h,h,h,h,h,h,h,h,10,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),B.f,h,h,new A.q(n,h,h,m,h,h,B.o),h,h,h,h,B.eZ,h,h,h)],u),B.m,h,B.bd,B.j,0,h,h)],u),B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(h,h,h,t,q,new A.ab(B.aC,B.aG,B.x,s,h,h),B.o),h,h,h,h,E.a1L,h,h,1/0)
t=g?D.btp:B.c
q=A.p(24)
p=A.M(w?B.aI.j(0.4):B.b3.j(0.3),B.r,1)
r=A.a([new A.ad(0,B.I,B.w.j(g?0.25:0.06),B.e_,20)],r)
o=A.a([],u)
n=i.e
if(n!=null)o.push(A.c(n,h,h,h,h,h,h,B.Wm,B.K,h,h))
else{n=i.d
if(n==null)o.push(D.eF9)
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
return A.cc(h,f,A.bo(!0,A.x(A.a([new A.C(Ap.Pf,e,h),A.E(A.cf(A.x(A.a([s,B.aO,A.r(h,A.x(o,B.m,h,B.e,B.j,0,B.p),B.f,h,h,new A.q(t,h,p,q,r,h,B.o),h,h,h,h,B.wO,h,h,1/0)],u),B.m,h,B.e,B.j,0,B.p),B.t,h,B.y,h,h,E.aoa,h,h,B.ah),1)],u),B.m,h,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),h,!1,!1,h,h)}}
C.auA.prototype={
S(){return new C.aH7(A.Ci(B.OB,B.pf,B.xo))}}
C.aH7.prototype={
t(){this.d.t()
this.a4()},
aPi(d){var w,v=this
if(v.e||v.c==null)return
v.e=!0
w=v.c
w.toString
A.kI(w,d)},
cfX(d){var w,v,u,t,s,r,q,p="NGMYWSSYNC2|"
if(this.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u]
s=C.itY(t)
if(s!=null){this.aPi(s)
return}r=C.hyP(t)
if(r!=null)q=A.ds(r,p,0)
else q=!1
if(q){this.aPi(B.a.i(B.a.aZ(r,B.a.cd(r,p))))
return}}},
C(d){var w,v,u=this,t=null,s=x.p,r=A.fe(A.a([A.aK(t,t,t,t,A.W(u.f?B.r3:Ak.Qi,t,t,t,t,t),t,t,t,new C.eUB(u),t,t,t,t,t,t)],s),t,t,!0,!0,B.C3,t,1,t,t,t,!1,t,!1,B.c,t,t,t,!0,t,t,t,t,t,D.h8N,t,t,t,1,t,!0),q=A.Ch(u.d,B.c0,u.gcfW()),p=A.p(28)
p=A.at(A.r(t,t,B.f,t,t,new A.q(t,t,A.M(B.b3,B.r,3),p,A.a([new A.ad(2,B.I,B.b3.j(0.35),B.J,24)],x.V),t,B.o),t,260,t,t,t,t,t,260),t,t,t)
w=B.w.j(0.72)
v=A.p(16)
return A.cc(r,B.w,new A.an(B.a0,t,B.b_,B.t,A.a([q,p,A.ao(32,A.r(t,D.h7D,B.f,t,t,new A.q(w,t,A.M(B.b3.j(0.45),B.r,1),v,t,t,B.o),t,t,t,t,B.jv,t,t,t),t,t,20,20,t,t)],s),t),t,!1,!1,t,t)}}
C.aM7.prototype={
a8(){return"_WorksheetTab."+this.b}}
C.Pi.prototype={
S(){return new C.aH9(D.aet,A.a([],x.D))},
bU(){return this.r.$0()},
ge4(){return this.c}}
C.aH9.prototype={
gcGD(){return J.bHJ(this.e,0,new C.eVj())},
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
return A.b(C.DV(q.a.c).d4(0,B.jX),$async$wO)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.eVf(q,p))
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
if(q.c!=null&&q.f)q.l(new C.eVg(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$wO,v)},
J9(d){return this.bNd(d)},
bNc(){return this.J9(null)},
bNd(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$J9=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:l=t.c
l.toString
w=3
return A.b(C.iwe(l,d),$async$J9)
case 3:s=f
if(s==null||t.c==null){w=1
break}l=B.n.v(1000*Date.now())
r=s.a
q=s.b
p=new C.lW(l,r,q,D.drt,new A.Y(Date.now(),0,!1))
w=4
return A.b(C.Mn(t.a.c,p),$async$J9)
case 4:o=f
w=5
return A.b(t.wO(),$async$J9)
case 5:n=t.c
if(n==null){w=1
break}if(!o){n.L(x.q).f.T(D.fzX)
w=1
break}n=J.aJ(t.e)
for(;;){if(!n.A()){m=p
break}m=n.gN(n)
if(m.a===l)break}l=!1
if(q!=null)if(B.a.i(q).length!==0){l=m.c
l=l==null||B.a.i(l).length===0}q=x.q
n=t.c
if(l)n.L(q).f.T(D.fBK)
else n.L(q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Project "'+r+'" saved on this device.',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FG(m)
case 1:return A.h(u,v)}})
return A.i($async$J9,v)},
FG(d){return this.cjS(d)},
cjS(d){var w=0,v=A.j(x.H),u=this,t,s
var $async$FG=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.b(A.iy(s,new C.auB(u.a.c,d,null),!1,"NgmyWorksheetProjectScreen",x.fA),$async$FG)
case 2:t=f
w=t!=null?3:4
break
case 3:w=5
return A.b(C.Mn(u.a.c,t),$async$FG)
case 5:case 4:w=6
return A.b(u.wO(),$async$FG)
case 6:return A.h(null,v)}})
return A.i($async$FG,v)},
wz(d){return this.c2o(d)},
c2o(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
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
return A.b(A.iy(r,D.aNg,!0,"NgmyWorksheetProjectScan",x.N),$async$wz)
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
break}p=C.hjY(s)
w=15
return A.b(C.Mn(t.a.c,p),$async$wz)
case 15:o=f
w=16
return A.b(t.wO(),$async$wz)
case 16:r=t.c
if(r==null){w=1
break}if(!o){r.L(x.q).f.T(D.fBP)
w=1
break}r.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c('Imported "'+p.b+'"',null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
t.FG(p)
case 1:return A.h(u,v)}})
return A.i($async$wz,v)},
P8(d){return this.bLU(d)},
bLU(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$P8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=5
return A.b(A.cp(null,null,!0,null,new C.eV0(d),s,null,!0,!0,x.y),$async$P8)
case 5:w=f===!0?3:4
break
case 3:w=6
return A.b(C.po(t.a.c,A.a([],x.D)),$async$P8)
case 6:w=7
return A.b(t.wO(),$async$P8)
case 7:s=t.c
if(s==null){w=1
break}s.L(x.q).f.T(D.fA1)
case 4:case 1:return A.h(u,v)}})
return A.i($async$P8,v)},
ck5(d){var w=this.c
w.toString
A.bW(B.L,null,new C.eV9(this,d),w,!0,!0,!0,null,!1,!1,x.z)},
b8s(d,e,f,g,h,i){var w,v,u,t,s,r=null,q=A.p(16),p=g.a
if(p)w=B.jQ
else w=B.c
v=A.p(16)
u=A.M(p?B.eq:B.bO,B.r,1)
t=d.j(0.14)
s=A.p(12)
s=A.r(r,A.W(e,d,r,r,r,22),B.f,r,r,new A.q(t,r,r,s,r,r,B.o),r,r,r,r,B.bX,r,r,r)
t=A.c(i,r,r,r,r,r,r,A.n(r,r,p?B.aQ:B.aD,r,r,r,r,r,r,r,r,14,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
return A.aI(!1,B.a4,!0,r,A.aM(!1,q,!0,A.r(r,A.x(A.a([s,B.ad,t,B.bD,A.c(h,r,r,r,r,r,r,A.n(r,r,p?B.bs:B.br,r,r,r,r,r,r,r,r,11,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.B,r,B.e,B.j,0,B.p),B.f,r,r,new A.q(w,r,u,v,r,r,B.o),r,r,r,r,B.td,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,f,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
a1v(d,e){return this.cjT(d,e)},
cjT(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a1v=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.bW(B.L,null,new C.eV4(t,e,d),r,!0,!0,!1,null,!1,!1,x.N),$async$a1v)
case 3:s=g
r=t.c
if(r==null||s==null){w=1
break}w=s==="transfer"?4:6
break
case 4:C.hJm(r,new C.eV5(t),t.a.c,d)
w=5
break
case 6:w=s==="delete"?7:8
break
case 7:w=9
return A.b(t.Pa(d,e),$async$a1v)
case 9:case 8:case 5:case 1:return A.h(u,v)}})
return A.i($async$a1v,v)},
b5s(d,e,f,g,h,i,j){var w,v,u=null,t=f.j(0.12),s=A.p(12)
s=A.r(u,A.W(e,f,u,u,u,22),B.f,u,u,new A.q(t,u,u,s,u,u,B.o),u,u,u,u,B.bX,u,u,u)
if(d)t=B.aA
else t=h.a?B.aQ:B.aD
t=A.c(j,u,u,u,u,u,u,A.n(u,u,t,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=h.a
v=x.p
t=A.E(A.x(A.a([t,A.c(i,u,u,u,u,u,u,A.n(u,u,w?B.bs:B.br,u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],v),B.B,u,B.e,B.j,0,B.p),1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,u,!0,new A.C(X.Hl,A.B(A.a([s,B.bb,t,A.W(B.eS,w?B.bs:B.br,u,u,u,u)],v),B.m,u,B.e,B.j,0,u,u),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,g,u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj)},
cqO(d,e,f,g,h,i){return this.b5s(!1,d,e,f,g,h,i)},
Pa(d,e){return this.bM1(d,e)},
bM1(d,e){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Pa=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=d.b
w=5
return A.b(A.m3(r,"Cancel","Delete","Remove \u201c"+s+"\u201d and all of its budget items from this device?","Delete project?"),$async$Pa)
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
if(p.f)n=D.bfR
else{w=A.aH(d,B.e9,x.w).w
v=p.bGl(m)
u=p.c1t(m)
t=p.gbDw()
if(n)s=B.jQ
else s=B.c
r=A.p(13)
q=x.p
t=A.a([v,B.ad,u,B.aO,new C.Gy(A.r(o,A.B(A.a([p.aDN(R.PR,"Projects",m,D.aet),p.aDN(B.wX,"Cashier",m,D.b4_),p.aDN(B.HH,"Family Tree",m,D.hXZ)],q),B.m,o,B.e,B.j,0,o,o),B.f,o,o,new A.q(s,o,o,r,o,o,B.o),o,o,o,o,o,o,o,o),14,B.eB,0.95,t,o),B.bI],q)
v=p.d
if(v===D.aet){v=J.aa(p.e)
B.d.u(t,A.a([A.B(A.a([A.c("Projects ("+v+")",o,o,o,o,o,o,A.n(o,o,n?B.aQ:B.aD,o,o,o,o,o,o,o,o,16,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.b7,new C.azs(p.gaTC(),o)],q),B.m,o,B.e,B.j,0,o,o),B.ay,p.cqQ(m)],q))}else{n=p.a
if(v===D.b4_)t.push(new C.aqw(n.c,m,o))
else{v=p.r
t.push(new C.arN(n.c,n.d,n.e,n.f,new C.eVm(p),new C.eVn(p),new A.b9(v,x.b4)))}}n=A.cf(A.x(t,B.B,o,B.e,B.j,0,B.p),B.t,o,B.y,o,o,new A.R(20,w.r.b+8,20,32),o,o,B.ah)}return A.cc(o,l,A.bo(!0,n,!0,!1,B.ae,!0,!1),o,!1,!1,o,o)},
bGl(d){var w=null,v=A.p(8),u=d.a,t=A.W(A_.a2Y,u?B.bs:B.br,w,w,w,16)
return A.aM(!1,v,!0,new A.C(B.jY,A.B(A.a([t,B.b8,A.c("Back to Profile",w,w,w,w,w,w,A.n(w,w,u?B.bs:B.br,w,w,w,w,w,w,w,w,14,w,w,B.a6,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eUY(this),w,w,w,w,w,w,w)},
gbDw(){switch(this.d.a){case 0:return D.adE
case 1:return D.hKU
case 2:return D.adF}},
c1t(d){var w=null,v=A.p(15),u=A.a([new A.ad(0,B.I,B.b3.j(0.35),B.cH,16)],x.V),t=x.p,s=A.B(A.a([A.r(w,D.c1y,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,44,w,w,w,w,w,44),B.bb,D.bM0,A.aI(!1,B.a4,!0,w,A.aM(!1,A.p(12),!0,A.r(w,D.c__,B.f,w,w,new A.q(B.c.j(0.22),w,w,A.p(12),w,w,B.o),w,40,w,w,w,w,w,40),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eV1(this,d),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)],t),B.B,w,B.e,B.j,0,w,w),r=B.b5.j(0.55),q=A.p(12)
return new C.Gy(A.r(w,A.x(A.a([new A.C(B.Hf,s,w),A.r(w,A.x(A.a([A.c("Total All Projects",w,w,w,w,w,w,A.n(w,w,B.c.j(0.85),w,w,w,w,w,w,w,w,12,w,w,B.a6,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.at,A.c(A.Bw(this.gcGD()),w,w,w,w,w,w,D.fTd,w,w,w)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(r,w,w,q,w,w,B.o),w,w,w,B.tc,B.jv,w,w,1/0)],t),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(B.b3,w,w,v,u,w,B.o),w,w,w,w,w,w,w,1/0),16,B.ae,1,D.hKT,w)},
aDN(d,e,f,g){var w,v,u=null,t=this.d===g,s=A.p(12),r=t?B.b3:B.L,q=A.p(12),p=t?A.M(B.c.j(0.55),B.r,2):A.M(B.L,B.r,2),o=t?A.a([new A.ad(0.5,B.I,B.b3.j(0.42),B.cZ,14)],x.V):u
if(t)w=B.c
else w=f.a?B.bs:B.br
w=A.W(d,w,u,u,u,16)
if(t)v=B.c
else v=f.a?B.bs:B.br
return A.E(A.aI(!1,B.a4,!0,u,A.aM(!1,s,!0,A.db(u,A.B(A.a([w,B.eh,new A.d2(1,B.cf,A.c(e,u,1,B.a2,u,u,u,A.n(u,u,v,u,u,u,u,u,u,u,u,12,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u)],x.p),B.m,u,B.bd,B.j,0,u,u),u,u,B.cn,new A.q(r,u,p,q,o,u,B.o),B.iL,u,u,u,u,B.Pb,u,u,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eVi(this,g),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),1)},
cqQ(d){var w,v,u,t,s,r,q=this,p=null
if(J.ca(q.e)){w=d.a
v=w?B.ei:B.c
u=A.p(15)
t=A.r(p,D.c_5,B.f,p,p,new A.q(p,p,p,p,A.a([new A.ad(2,B.I,B.b3.j(0.5),B.f5,28)],x.V),D.caW,B.a7),p,108,p,p,p,p,p,108)
s=A.c("No Projects Yet",p,p,p,p,p,p,A.n(p,p,w?B.aQ:B.aD,p,p,p,p,p,p,p,p,18,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=x.p
return new C.Gy(A.r(p,A.x(A.a([t,B.dr,s,B.Q,A.c("Create a new project, or import one someone shared with you.",p,p,p,p,p,p,A.n(p,p,w?B.bs:B.br,p,p,p,p,p,p,p,p,14,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),B.K,p,p),B.ee,A.B(A.a([A.E(q.aVg(B.jB,"Scan QR",new C.eVc(q),d),1),B.ar,A.E(q.aVg(S.zO,"Upload file",new C.eVd(q),d),1)],r),B.m,p,B.e,B.j,0,p,p),B.ay,A.bR(D.hiZ,p,q.gaTC(),A.br(B.b3,p,p,p,B.c,B.iV,p,p,new A.bc(A.p(12),B.a1),p,p,p))],r),B.m,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(v,p,p,u,p,p,B.o),p,p,p,p,p,p,p,1/0),16,D.bIC,1.05,D.adE,p)}w=J.b8(q.e,new C.eVe(q,d),x.l)
w=A.A(w,w.$ti.k("ak.E"))
return new C.Gy(A.x(w,B.m,p,B.e,B.j,0,B.p),16,B.bX,1,D.adE,p)},
aVg(d,e,f,g){var w=null,v=B.b3.j(g.a?0.18:0.1),u=A.p(12),t=A.p(12),s=A.p(12),r=A.M(B.b3.j(0.45),B.r,1)
return A.aI(!1,B.a4,!0,u,A.aM(!1,t,!0,A.r(w,A.x(A.a([A.W(d,B.b5,w,w,w,26),B.Q,A.c(e,w,w,w,w,w,w,D.fRr,B.K,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),B.f,w,w,new A.q(w,w,r,s,w,w,B.o),w,w,w,w,AB.a1d,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,v,0,w,w,w,w,w,B.aj)},
cqP(d,e){var w,v,u=null,t=e.a,s=t?B.ei:B.c,r=A.p(14),q=A.M(t?B.eq:B.bO,B.r,1),p=A.a([new A.ad(0,B.I,B.w.j(t?0.35:0.08),B.eH,10)],x.V),o=A.p(14),n=t?B.bs:B.br
n=A.bB(B.Yx,new A.h5(1.7777777777777777,C.aSS(!0,B.fh,1/0,R.PR,n,d.c,1/0),u),B.ap)
w=x.p
v=A.E(A.x(A.a([A.c(d.b,u,u,u,u,u,u,A.n(u,u,t?B.aQ:B.aD,u,u,u,u,u,u,u,u,15,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.at,A.c(""+d.d.length+" budget items \xb7 "+A.Bw(d.gyh()),u,u,u,u,u,u,D.fPx,u,u,u)],w),B.B,u,B.e,B.j,0,B.p),1)
return A.r(u,A.aI(!1,B.a4,!0,u,A.aM(!1,o,!0,A.x(A.a([n,new A.C(B.bH,A.B(A.a([v,A.aK(u,u,u,u,A.W(Au.a3Z,t?B.bs:B.br,u,u,u,u),u,u,u,new C.eVa(this,d,e),u,u,u,u,"Project options",u)],w),B.m,u,B.e,B.j,0,u,u),u)],w),B.B,u,B.e,B.j,0,B.p),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.eVb(this,d),u,u,u,u,u,u,u),B.f,B.L,0,u,u,u,u,u,B.aj),B.f,u,u,new A.q(s,u,q,r,p,u,B.o),u,u,u,B.ed,u,u,u,1/0)}}
C.bAI.prototype={}
C.rG.prototype={
aj(){var w=this,v=w.c,u=w.d
return A.J(["id",w.a,"name",w.b,"quantity",v,"unitPrice",u,"unitLabel",w.e,"price",v*u],x.N,x.z)},
gd_P(){var w,v,u,t,s=this.c
if(s===B.h.b8(s))w=B.n.v(B.h.M(s))
else{v=B.h.a7(s,2)
u=A.ag("\\.?0+$",!0,!1,!1,!1)
w=A.aF(v,u,"")}t=B.a.i(this.e)
if(t.length===0)t="each"
if(t==="each"||t==="pcs")return w+" \xd7"
return w+" "+t+" \xd7"}}
C.lW.prototype={
gyh(){return B.d.cL(this.d,0,new C.cH1())},
aj(){var w=this,v=w.d,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.cH0(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"thumbnailPath",w.c,"items",v,"createdAt",w.e.al()],x.N,x.z)},
bfH(d,e){var w=this,v=e==null?w.c:e,u=d==null?w.d:d
return new C.lW(w.a,w.b,v,u,w.e)},
bfo(d){return this.bfH(d,null)},
U8(d){return this.bfH(null,d)}}
C.IA.prototype={
a8(){return"FamilyGender."+this.b}}
C.ia.prototype={
aj(){var w=this
return A.J(["id",w.a,"name",w.b,"gender",C.hEK(w.c),"parentId",w.d,"spouseId",w.e,"photoPath",w.f,"notes",w.r,"birthDate",w.w,"birthPlace",w.x,"deathDate",w.y,"occupation",w.z,"birthOrder",w.Q,"hidden",w.as,"visibleChildrenCap",w.at],x.N,x.z)},
aGE(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=this,v=m==null?w.d:m,u=o==null?w.e:o,t=n==null?w.f:n
return new C.ia(w.a,j,h,v,u,t,k,d,f,g,l,e,i,p)}}
C.amP.prototype={
a8(){return"FamilyTreeAccessRole."+this.b}}
C.lc.prototype={
gar3(){var w=this.f
return new A.X(w,new C.bTA(),A.U(w).k("X<1>")).gI(0)},
aj(){var w=this,v=w.f,u=A.U(v).k("O<1,a7<m,@>>")
v=A.A(new A.O(v,new C.bTz(),u),u.k("ak.E"))
return A.J(["id",w.a,"name",w.b,"code",w.c,"isPrivate",w.d,"collaboratorEmails",w.e,"members",v,"createdAt",w.r.al(),"visibleChildrenPerParent",w.w,"ownerEmail",w.x,"localRole",C.ilM(w.y),"games",w.z],x.N,x.z)},
xz(d,e,f,g,h,i,j,k,l){var w=this,v=j==null?w.b:j,u=d==null?w.c:d,t=g==null?w.d:g,s=e==null?w.e:e,r=i==null?w.f:i,q=l==null?w.w:l,p=k==null?w.x:k,o=h==null?w.y:h,n=f==null?w.z:f
return new C.lc(w.a,v,u,t,s,r,w.r,q,p,o,n)},
bfG(d,e){var w=null
return this.xz(w,w,w,d,e,w,w,w,w)},
cQ6(d,e,f,g,h,i,j){return this.xz(d,e,null,f,g,h,i,j,null)},
aGJ(d,e){var w=null
return this.xz(w,w,w,w,d,w,w,e,w)},
cQ8(d,e,f,g,h,i,j,k){return this.xz(d,e,null,f,g,h,i,j,k)},
cOy(d){var w=null
return this.xz(w,w,w,w,w,w,w,d,w)},
cOX(d){var w=null
return this.xz(w,w,w,w,w,w,w,w,d)},
bfi(d){var w=null
return this.xz(w,w,d,w,w,w,w,w,w)},
aGq(d){var w=null
return this.xz(w,w,w,w,w,d,w,w,w)},
cPD(d,e,f){var w=null
return this.xz(w,d,w,w,e,w,w,f,w)},
cOl(d){var w=null
return this.xz(w,w,w,d,w,w,w,w,w)},
cP8(d,e){var w=null
return this.xz(d,w,w,w,w,w,e,w,w)}}
C.cH2.prototype={
a8(){return"WrapAlignment."+this.b}}
C.cH3.prototype={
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
aWQ(d){switch(0){case 0:return d.a.c}},
aWw(d){switch(0){case 0:return d.a.d}},
bVZ(d,e){switch(0){case 0:return new A.hW(d,e)}},
bVm(d,e,f){var w=e-f
switch(0){case 0:return d?w:0}},
hr(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=b1.b,b3=b2.length
if(b3===0||b1.z.a>=b3){b1.a=new A.j5(0,0,B.n.D(0,b5.a,b5.b),B.n.D(0,b5.c,b5.d))
return}w=A.Ik(b4)
switch(0){case 0:v=b5.b
u=new A.l9(0,v,0,1/0)
t=w===B.We
break}s=A.a([],x.gZ)
r=A.S(x.gF,x.S)
for(b3=b1.z,q=B.d.fB(b2,b3.a),p=q.length,o=b1.f,n=b1.w,m=0,l=0,k=0,j=0,i=0,h=0;h<q.length;q.length===p||(0,A.H)(q),++h){g=q[h]
g.hr(b4,u,!0)
f=b1.aWQ(g)
f.toString
e=b1.aWw(g)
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
a8=b1.aWQ(g)
e=b1.aWw(g)
e.toString
a9=b1.bVm(!0,j,e)
if(t){a8.toString
a6-=a8}e=b1.bVZ(a6,a3+a9)
b0=g.a
g.a=new A.j5(e.a,e.b,b0.c,b0.d)
if(t)a6-=o
else{a8.toString
a6+=a8+o}}a3-=n
a3=a3
b3.b=a2}},
h7(d){var w,v,u,t,s,r=this
r.lK(d)
w=d.b
w.iJ()
v=A.dA()
u=r.a
v.en(u.a,u.b,0,1)
w.pH(0,v)
for(u=r.z,u=B.d.dm(r.b,u.a,u.b),t=u.length,s=0;s<u.length;u.length===t||(0,A.H)(u),++s)u[s].h7(d)
w.nN(0)},
HL(d,e){var w=this.z
w.a=e.a
w.b=e.b
w.a=e.b},
iJ(){return this.z}}
C.byZ.prototype={}
var z=a.updateTypes(["ax<~>()","P(ia)","~()","P(lc)","P(nJ)","a7<m,@>(lc)","G(lc,lc)","G(ia,ia)","m(ia)","lc(a7<@,@>)","P(lW)","nJ(a7<@,@>)","a7<m,@>(nJ)","P(uX)","uX()","G(ia)","af<ia>()","P(zJ)","a0M(a_)","m?(ia)","f0<m?>(ia)","ax<~>(lW)","P(rG)","a7<m,@>(ia)","ia(a7<@,@>)","G(lW,lW)","P(agt)","~(bl)","w(p0)","G(G,aaz)","P(qV<G>)","~(qV<G>)","Un(a_)","P(N1)","P(uW)","~(ia)","m(m)","WI(a_)","Um(a_)","aeU(a_)","a_C(a_)","ia(ia)","cS(bt<m,GO>)","cS(L2)","a07(a_)","G?(ia)","ia()","P(L2)","C(ia)","~(IA)","a03(a_)","w(IA,m,Z)","P(agm)","bt<m,af<a7<m,@>>>(m,af<nJ>)","a05(a_)","+count,id,name(G,m,m)(lc)","m(lc)","a13(a_)","a14(a_)","P(mh)","mh()","a_6(a_)","a2R(a_)","a_H(a_)","a_G(a_)","~(G)","~(m,lL?)","w(rG)","afa(a_)","~(lI)","ax<~>([m?])","F(F,lW)","w(lW)","F(F,rG)","a7<m,@>(rG)","rG(a7<@,@>)","af<lL>()","uW()","m(Y)","lW(a7<@,@>)","cw(Iz)","m(lW)","a7<m,@>(lW)","G(nJ,nJ)","lc(a7<m,@>)","lc(lc)"])
C.fQ9.prototype={
$1(d){return d.a+" "+d.b},
$S:117}
C.fQ8.prototype={
bp0(d){var w=0,v=A.j(x.T),u,t=this,s,r,q,p,o
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a,r=null,q=0
case 3:if(!(q<2)){w=5
break}w=6
return A.b(A.qR(s,d,B.hR,"book",E.H_),$async$$1)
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
$1(d){return this.bp0(d)},
$S:242}
C.fQa.prototype={
$1(d){return d.b},
$S:117}
C.h_z.prototype={
$1(d){var w=null
return A.eW(w,B.L,new H.QI(this.a,this.b,w),w,w,0,B.a1r,w,B.dg,w,w,w)},
$S:46}
C.fCr.prototype={
$1(d){return d!=null},
$S:222}
C.fCs.prototype={
$1(d){var w
if(d!=null)w=Math.abs(d.a)<=1.5&&Math.abs(d.b)<=1.5
else w=!0
return w},
$S:222}
C.fCx.prototype={
$1(d){if(this.a)return new A.k(d.a*520,d.b*160)
return d},
$S:131}
C.fNH.prototype={
$4$bold$valueColor(d,e,f,g){var w=null,v=A.fb(d,w,w,w,A.hn(w,B.tK,w,w,w,w,w,w,w,B.dG,w,w,10.5,w,B.eC,w,!0,w,w,w,w),w),u=f?B.eC:B.uT
return new A.ou(D.bDX,A.abn(A.a([new A.h4(130,w,v),new A.zH(1,B.HC,A.fb(e,w,w,w,A.hn(w,g==null?D.eHC:g,w,w,w,w,w,w,w,B.dG,w,w,11,w,u,w,!0,w,w,w,w),w))],x.Z),B.yS,B.lO))},
$2(d,e){return this.$4$bold$valueColor(d,e,!1,null)},
$3$bold(d,e,f){return this.$4$bold$valueColor(d,e,f,null)},
$S:1968}
C.fNG.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Missed days",f=A.w7(999)
f=A.xK(A.ma(h,A.fb("Cashier",h,h,h,A.hn(h,D.AH,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eC,h,!0,h,h,h,h),h),h,new A.la(D.eHs,h,f,B.i7,h),h,h,D.bEo,h))
w=A.xK(A.fb("Debt receipt",h,h,h,A.hn(h,h,h,h,h,h,h,h,h,B.dG,h,h,22,h,B.eC,h,!0,h,h,h,h),h))
v=A.xK(A.fb(C.xp(new A.Y(Date.now(),0,!1),!0),h,h,h,D.ac3,h))
u=A.w7(12)
t=i.b
s=B.a.i(t.b)
if(s.length===0)s="\u2014"
s=A.fb(s,h,h,h,A.hn(h,h,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eC,h,!0,h,h,h,h),h)
r=A.fb("Person who owes",h,h,h,D.ac3,h)
q=A.w7(10)
p=x.Z
u=A.ma(h,A.zz(A.a([s,new A.h4(h,2,h),r,new A.h4(h,10,h),A.ma(h,A.zz(A.a([A.fb("Amount owed",h,h,h,D.ac3,h),new A.h4(h,2,h),A.fb(A.Bw(t.c),h,h,h,A.hn(h,D.AH,h,h,h,h,h,h,h,B.dG,h,h,20,h,B.eC,h,!0,h,h,h,h),h)],p),B.t3,B.lO),h,new A.la(B.q2,h,q,B.i7,h),h,h,D.bDD,1/0)],p),B.t3,B.lO),h,new A.la(E.aOI,h,u,B.i7,h),h,h,D.bFB,1/0)
q=new A.oc(D.eHw,0.9,B.l7)
r=A.w7(12)
s=i.c
o=s.$2("Original due",C.xp(t.r,!1))
n=s.$2("Current due",C.xp(t.f,!1))
m=i.d
l=new A.oc(m,1.1,B.l7)
k=A.w7(8)
j=i.a
k=A.a([o,n,new A.h4(h,6,h),A.ma(h,A.xK(A.fb(t.gaNR(),h,h,h,A.hn(h,m,h,h,h,h,h,h,h,B.dG,h,h,11,h,B.eC,h,!0,0.5,h,h,h),h)),h,new A.la(h,new A.qg(l,l,l,l),k,B.i7,h),h,h,D.bEx,1/0),new A.h4(h,10,h),s.$4$bold$valueColor("Date paid",j.c,!0,j.b)],p)
if(t.x!=null&&i.e)k.push(s.$4$bold$valueColor(g,"None \u2014 paid on time",!0,D.AH))
else{o=i.f
n=o.length
if(n===0)k.push(s.$4$bold$valueColor(g,"None yet",!0,D.AH))
else{n=A.fb("Missed days ("+n+")",h,h,h,A.hn(h,B.tK,h,h,h,h,h,h,h,B.dG,h,h,10.5,h,B.eC,h,!0,h,h,h,h),h)
m=A.U(o).k("O<1,TX>")
o=A.A(new A.O(o,new C.fNF(),m),m.k("ak.E"))
B.d.u(k,A.a([new A.h4(h,4,h),n,new A.h4(h,6,h),new C.bbh(5,5,new C.bbi(),o)],p))}}o=B.a.i(t.y)
if(o.length!==0)B.d.u(k,A.a([new A.h4(h,8,h),s.$2("Notes",o)],p))
f=A.a([f,new A.h4(h,8,h),w,new A.h4(h,3,h),v,new A.h4(h,16,h),u,new A.h4(h,10,h),A.ma(h,A.zz(k,B.yS,B.lO),h,new A.la(h,new A.qg(q,q,q,q),r,B.i7,h),h,h,B.amW,1/0)],p)
w=j.a
if(w!=null){v=new A.oc(B.Ke,1,B.l7)
B.d.u(f,A.a([new A.h4(h,16,h),A.fb("Debtor signature",h,h,h,A.hn(h,B.tK,h,h,h,h,h,h,h,B.dG,h,h,10,h,B.eC,h,!0,h,h,h,h),h),new A.h4(h,6,h),A.ma(h,new A.IR(w,B.YK,h,h),h,new A.la(h,new A.qg(v,v,v,v),A.w7(6),B.i7,h),82,h,B.Pc,1/0)],p))}f.push(new A.h4(h,18,h))
if(t.x!=null)w=i.e?"Payment was received on time.":"Payment was received after one or more missed days (shown in red)."
else w="This debt is still unpaid. Missed days appear in red when the due date has passed."
f.push(A.fb(w,h,h,h,D.fHS,h))
f.push(new A.h4(h,18,h))
f.push(A.xK(A.fb("NGMY.ORG",h,h,h,A.hn(h,D.AH,h,h,h,h,h,h,h,B.dG,h,h,14,h,B.eC,h,!0,1.8,h,h,h),h)))
return f},
$S:356}
C.fNF.prototype={
$1(d){var w=null,v=new A.oc(D.Kf,0.7,B.l7),u=A.w7(999)
return A.ma(w,A.fb(C.xp(d,!1),w,w,w,A.hn(w,D.Kf,w,w,w,w,w,w,w,B.dG,w,w,9.5,w,B.eC,w,!0,w,w,w,w),w),w,new A.la(w,new A.qg(v,v,v,v),u,B.i7,w),w,w,D.bJZ,w)},
$S:1969}
C.c91.prototype={
$1(d){var w=null,v=B.bB.j(0.08),u=A.p(999),t=A.M(B.bB.j(0.28),B.r,1)
return A.r(w,A.c(C.xp(d,!1),w,w,w,w,w,w,D.fP_,w,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,w,B.fg,w,w,w)},
$S:1970}
C.h06.prototype={
$1(d){var w=null,v=A.aH(d,B.c3,x.w).w,u=A.p(26),t=A.aK(w,w,w,w,E.atJ,w,w,w,new C.h03(d),w,w,w,w,w,B.cu),s=this.a,r=this.b,q=B.c.j(0.28),p=x.p
return A.eW(w,B.L,new A.cV(new A.b_(0,380,0,v.a.b*0.9),A.aI(!1,B.a4,!0,u,new A.C(B.a1e,A.x(A.a([new A.bJ(B.a9,w,w,t,w),new A.d2(1,B.cf,A.cf(A.x(A.a([new A.dS(new C.b0q(r,w),s),B.Y,A.B(A.a([A.E(A.eh(B.zV,w,D.hfi,new C.h04(s,r,d),A.dq(w,w,w,w,w,w,w,w,w,B.c,w,w,B.fl,w,new A.bc(A.p(14),B.a1),new A.az(q,1,B.r,-1),w,w,w,w)),1),B.aa,A.E(A.dp(B.a4t,w,D.hbP,new C.h05(r,d),A.br(B.b5,w,w,w,B.c,w,B.fl,w,new A.bc(A.p(14),B.a1),w,w,w)),1)],p),B.m,w,B.e,B.j,0,w,w)],p),B.m,w,B.e,B.O,0,B.p),B.t,w,B.y,w,w,w,w,w,B.ah),w)],p),B.m,w,B.e,B.O,0,B.p),w),B.f,B.aD,0,w,w,w,w,w,B.aj),w),w,w,0,B.ao0,w,B.dg,w,w,w)},
$S:46}
C.h03.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h04.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:m=$.aU.aA$.x.h(0,t.a)
m=m==null?null:m.gbg()
x.az.a(m)
if(m==null){w=1
break}w=4
return A.b(m.lF(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h5),$async$$0)
case 3:s=e
if(s==null){w=1
break}r=J.eO(B.dH.gaT(s))
m=t.b
q=B.a.i(m.b)
p=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
o=A.aF(q,p,"_")
if(o.length>32)o=B.a.av(o,0,32)
w=5
return A.b(A.rB(r,"ngmy_cashier_receipt_"+(o.length===0?m.a:o)+".png"),$async$$0)
case 5:n=e
m=t.c
if(m.e!=null)m.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(n,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.h05.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(C.fV_(u.a),$async$$0)
case 2:t=e
s=u.b
if(s.e!=null){s=s.L(x.q).f
s.T(A.b6(null,null,null,null,null,B.t,null,A.c(t?"Print dialog opened.":"Could not print receipt.",null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))}return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.h_Z.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.b
return A.eW(w,B.aD,A.x(A.a([new A.C(D.bFp,A.B(A.a([A.E(A.c(this.a,w,w,w,w,w,w,B.o8,w,w,w),1),A.aK(w,w,w,w,B.lK,w,w,w,new C.h_X(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),w),new A.d2(1,B.cf,new A.C(B.ew,A.bB(A.p(14),A.hb(t,B.A,w,w,B.cp,B.dP,!1,w,!1,w,w),B.ap),w),w),new A.C(B.OV,new A.a6(1/0,w,A.dp(B.nT,w,D.aZ5,new C.h_Y(t,this.c,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w),w)],u),B.m,w,B.e,B.O,0,B.p),w,w,w,B.P5,w,B.dg,w,new A.bc(v,B.a1),w)},
$S:46}
C.h_X.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h_Y.prototype={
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
C.h0a.prototype={
$1(d){var w=null,v=A.p(20),u=x.p,t=this.a,s=this.b
return A.eW(w,B.aD,new A.C(D.bFx,A.x(A.a([A.B(A.a([D.bL7,A.aK(w,w,w,w,B.lK,w,w,w,new C.h08(d),w,w,w,w,w,w)],u),B.m,w,B.e,B.j,0,w,w),B.Q,new A.dS(A.bB(A.p(14),A.r(w,A.b4(w,w,w,new C.bdy(s.ax,w),B.aw),B.f,B.c,w,w,w,200,w,w,w,w,w,1/0),B.ap),t),B.ad,new A.a6(1/0,w,A.dp(B.nT,w,D.aZ5,new C.h09(t,s,d),A.br(B.b5,w,w,w,B.c,w,w,w,new A.bc(A.p(14),B.a1),w,w,w)),w)],u),B.m,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dg,w,new A.bc(v,B.a1),w)},
$S:46}
C.h08.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.h09.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:n=$.aU.aA$.x.h(0,t.a)
n=n==null?null:n.gbg()
x.az.a(n)
if(n==null){w=1
break}w=4
return A.b(n.lF(2.5),$async$$0)
case 4:w=3
return A.b(e.hu(B.h5),$async$$0)
case 3:s=e
if(s==null){w=1
break}n=t.b
r=B.a.i(n.b)
q=A.ag("[^a-zA-Z0-9_-]+",!0,!1,!1,!1)
p=A.aF(r,q,"_")
if(p.length>32)p=B.a.av(p,0,32)
r=J.eO(B.dH.gaT(s))
w=5
return A.b(A.rB(r,"ngmy_cashier_signature_"+(p.length===0?n.a:p)+".png"),$async$$0)
case 5:o=e
n=t.c
if(n.e!=null)n.L(x.q).f.T(A.b6(null,null,null,null,null,B.t,null,A.c(o,null,null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.fHr.prototype={
$1(d){return d.a===this.a},
$S:257}
C.dPn.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dP8.prototype={
boc(d,e){var w=0,v=A.j(x.H),u=this,t,s,r,q,p
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,v)
for(;;)switch(w){case 0:q=u.b
p=q.c
p.toString
t=q.a.d.a?B.ei:B.c
s=u.a
w=2
return A.b(A.bW(t,null,new C.dPb(s,q,e),p,!0,!0,!1,B.KB,!1,!1,x.N),$async$$2)
case 2:r=g
if(r!=null)d.$1(new C.dPc(s,r))
return A.h(null,v)}})
return A.i($async$$2,v)},
$2(d,e){return this.boc(d,e)},
$S:1971}
C.dPb.prototype={
$1(d){var w,v=null,u=this.c===B.xu,t=u?D.dyW:D.dud
u=u?"Male":"Female"
w=this.b
u=A.c("Choose "+u.toLowerCase()+" icon",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.aQ:B.aD,v,v,v,v,v,v,v,v,15,v,v,B.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return A.bo(!0,new A.C(D.bGd,A.x(A.a([u,B.at,A.c("Default is already set \u2014 pick another if you want.",v,v,v,v,v,v,A.n(v,v,w.a.d.a?B.bs:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad,A.jg(!0,v,v,B.y,D.fyC,new C.dPa(this.a,w,t,d),t.length,v,B.eg,B.ah,!0)],x.p),B.al,v,B.e,B.O,0,B.p),v),!0,!1,B.ae,!0,!0)},
$S:26}
C.dPa.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.c[e],q=r===t.a.e,p=A.p(14)
if(q)w=B.cW.j(0.14)
else w=t.b.a.d.a?B.a_:B.aQ
v=A.p(14)
if(q)u=B.cW
else u=(t.b.a.d.a?B.bs:B.br).j(0.16)
u=A.M(u,B.r,q?1.6:1)
return A.aM(!1,p,!0,A.r(B.A,C.b0p(r,26),B.f,s,s,new A.q(w,s,u,v,s,s,B.o),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,new C.dP9(t.d,r),s,s,s,s,s,s,s)},
$S:199}
C.dP9.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.dPc.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dP6.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:91}
C.dP7.prototype={
$4(d,e,f,g){var w=this,v=null,u=x.X,t=A.cP(B.cn,e,v)
return new A.df(e,!1,A.iz(B.A,A.at(A.aI(!1,B.a4,!0,v,new A.e9(new C.dP5(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w),v),B.f,B.L,0,v,v,v,v,v,B.aj),v,v,v),v,new A.bj(t,new A.bp(0.96,1,u),u.k("bj<bO.T>"))),v)},
$S:34}
C.dP5.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aH(d,B.c3,x.w).w,i=l.b,h=i.a.d.a,g=h?B.ei:B.c,f=A.p(14),e=A.M((h?B.bs:B.br).j(0.16),B.r,1)
h=l.c==null
w=h?"Add person":"Edit"
w=A.E(A.c(w,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,16,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1)
v=A.p(8)
u=x.p
v=A.B(A.a([w,A.aM(!1,v,!0,new A.C(B.eB,A.W(B.cF,i.a.d.a?B.bs:B.br,k,k,k,20),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dOR(d),k,k,k,k,k,k,k)],u),B.m,k,B.e,B.j,0,k,k)
w=l.d
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a6,k,k,!0,k,k,k,k,k,k,k,k)
s=i.aVK("Name")
r=l.a
q=r.d==null?k:new C.dOS(r,l.e,a0)
p=A.p(20)
o=i.a.d.a?B.bt:B.nt
n=A.M(B.cW.j(0.35),B.r,1)
m=r.d
t=A.aQ(k,B.M,h,k,!0,B.t,k,A.aR(),w,k,k,k,k,k,2,s.aGz(new A.C(B.eM,A.aM(!1,p,!0,A.r(B.A,C.b0p(m==null?"\ud83d\udc64":A.fOx(r.e,m),18),B.f,k,k,new A.q(o,k,n,k,k,k,B.a7),k,34,k,B.ct,k,k,k,34),k,!0,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k),k)),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.l3,k,B.abU,k,k)
v=A.a([v,B.ad,t,B.Q,A.c("Gender (required)",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.ak,A.B(A.a([A.E(i.aWm("\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","Male",new C.dOT(r,a0),r.d===B.xu),1),B.aa,A.E(i.aWm("\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","Female",new C.dOY(r,a0),r.d===B.a8l),1)],u),B.m,k,B.e,B.j,0,k,k)],u)
if(r.d!=null)B.d.u(v,A.a([B.Q,new A.bJ(B.a5,k,k,A.iA(D.c0O,D.hdF,new C.dOZ(r,l.e,a0),A.fO(k,k,k,k,k,k,k,k,k,k,k,B.cW,k,k,k,k,k,k,k,k,k,k,k,k,k,B.cu)),k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.a6,k,k,!0,k,k,k,k,k,k,k,k)
s=A.a([new A.zL(A.ag("[0-9.]",!0,!1,!1,!1),!0,"")],x.aS)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.f,k,k,k,k,k,2,i.aVL("Amount","$ "),B.y,!0,k,!0,k,!1,k,B.am,k,k,s,k,k,B.eJ,k,k,k,1,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.Y)
t=i.a.d.a
s=t?B.a_:B.aQ
q=A.p(10)
p=A.p(10)
o=A.p(10)
n=A.M((t?B.bs:B.br).j(0.22),B.r,1)
t=A.c("Pay by",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.a6,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
m=C.xp(r.a,!1)
v.push(A.aI(!1,B.a4,!0,q,A.aM(!1,p,!0,A.r(k,A.B(A.a([A.E(A.x(A.a([t,B.bD,A.c(m,k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,14,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],u),B.B,k,B.e,B.j,0,B.p),1),D.bYw],u),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,n,o,k,k,B.o),k,k,k,k,B.bg,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.dP_(r,d,a0),k,k,k,k,k,k,k),B.f,s,0,k,k,k,k,k,B.aj))
if(!h)B.d.u(v,A.a([B.Q,A.c("Extending keeps missed days already counted.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k)],u))
v.push(B.Y)
t=A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v.push(A.aQ(k,B.M,!1,k,!0,B.t,k,A.aR(),l.r,k,k,k,k,k,2,i.aVK("Note (optional)"),B.y,!0,k,!0,k,!1,k,B.am,k,k,k,k,k,k,k,k,k,2,k,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,B.ag,k,k,k,k,k,k,k,k,k,k,k,t,!0,B.a8,k,B.as,k,k,k,k))
v.push(B.ad)
v.push(A.c("Optional verification",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.aQ:B.aD,k,k,k,k,k,k,k,k,12.5,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(A.c("ID photo, selfie, and signature from the person who owes you \u2014 all optional.",k,k,k,k,k,k,A.n(k,k,i.a.d.a?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,k,k,1.3,!0,k,k,k,k,k,k,k,k),k,k,k))
v.push(i.b3V(r.b.length!==0,B.nJ,new C.dP0(r,i,a0),new C.dP1(r,a0),"Upload from gallery","ID photo"))
v.push(i.b3V(r.c.length!==0,D.bRI,new C.dP2(r,i,d,a0),new C.dP3(r,a0),"Camera or gallery","Selfie"))
v.push(B.Q)
t=l.w
v.push(new Av.a9h("Signature (optional)",t,new C.dP4(a0),new C.dOU(a0,t),new C.dOV(d,t,a0),k))
v.push(B.ay)
i=i.a.d.a
t=i?B.bs:B.br
s=(i?B.bs:B.br).j(0.28)
s=A.E(A.ec(E.aZ_,new C.dOW(d),A.dq(k,k,k,k,k,k,k,k,k,t,k,k,B.ta,k,new A.bc(A.p(10),B.a1),new A.az(s,1,B.r,-1),k,k,k,k)),1)
t=A.br(B.cW,k,k,k,B.c,k,B.ta,k,new A.bc(A.p(10),B.a1),k,k,k)
v.push(A.B(A.a([s,B.aa,A.E(A.bR(A.c(h?"Save":"Update",k,k,k,k,k,k,B.vU,k,k,k),k,new C.dOX(r,w,d),t),1)],u),B.m,k,B.e,B.j,0,k,k))
return A.r(k,A.cf(A.x(v,B.al,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.f,k,new A.b_(0,1/0,0,j.a.b*0.88),new A.q(g,k,e,f,k,k,B.o),k,k,k,B.te,B.jv,k,k,360)},
$S:160}
C.dOR.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dOS.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dOT.prototype={
$0(){return this.b.$1(new C.dOQ(this.a))},
$S:0}
C.dOQ.prototype={
$0(){var w=this.a
w.d=B.xu
w.e="\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dOY.prototype={
$0(){return this.b.$1(new C.dOP(this.a))},
$S:0}
C.dOP.prototype={
$0(){var w=this.a
w.d=B.a8l
w.e="\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1"},
$S:0}
C.dOZ.prototype={
$0(){var w=this.a.d
w.toString
return this.b.$2(this.c,w)},
$S:0}
C.dP_.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(A.zn(null,u.b,A.cb(2020,1,1,0,0,0,0,0),null,s,A.cb(2100,1,1,0,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)u.c.$1(new C.dOO(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dOO.prototype={
$0(){var w=this.b
return this.a.a=A.cb(w.gcu(),w.gcs(),w.gcN(),0,0,0,0,0)},
$S:0}
C.dP0.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.QN(!1),$async$$0)
case 2:t=e
if(t!=null)u.c.$1(new C.dON(u.a,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dON.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dP1.prototype={
$0(){return this.b.$1(new C.dOM(this.a))},
$S:0}
C.dOM.prototype={
$0(){return this.a.b=""},
$S:0}
C.dP2.prototype={
$0(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:r=t.b
q=r.a.d.a?B.ei:B.c
w=3
return A.b(A.bW(q,null,new C.dOK(),t.c,!0,!0,!1,null,!1,!1,x.N),$async$$0)
case 3:p=e
if(p==null){w=1
break}w=4
return A.b(r.QN(p==="camera"),$async$$0)
case 4:s=e
if(s!=null)t.d.$1(new C.dOL(t.a,s))
case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.dOK.prototype={
$1(d){var w=null
return A.bo(!0,A.x(A.a([A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.ath,w,w,w,w,new C.dOE(d),!1,w,w,w,w,w,w,w,D.h4b,w,w,w),A.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.atf,w,w,w,w,new C.dOF(d),!1,w,w,w,w,w,w,w,D.haQ,w,w,w)],x.p),B.m,w,B.e,B.O,0,B.p),!0,!1,B.ae,!0,!0)},
$S:26}
C.dOE.prototype={
$0(){A.a8(this.a,!1).P("camera")
return null},
$S:0}
C.dOF.prototype={
$0(){A.a8(this.a,!1).P("gallery")
return null},
$S:0}
C.dOL.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dP3.prototype={
$0(){return this.b.$1(new C.dOJ(this.a))},
$S:0}
C.dOJ.prototype={
$0(){return this.a.c=""},
$S:0}
C.dP4.prototype={
$0(){return this.a.$1(new C.dOI())},
$S:0}
C.dOI.prototype={
$0(){},
$S:0}
C.dOU.prototype={
$0(){return this.a.$1(new C.dOH(this.b))},
$S:0}
C.dOH.prototype={
$0(){return B.d.a6(this.a)},
$S:0}
C.dOV.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(A.ajl(u.a,null,null,new C.dOG(u.c,t),t,"Debtor signature"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dOG.prototype={
$4(d,e,f,g){this.a.$1(new C.dOD(this.b,d))},
$S:444}
C.dOD.prototype={
$0(){var w=this.a
B.d.a6(w)
B.d.u(w,this.b)},
$S:0}
C.dOW.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dOX.prototype={
$0(){var w=this
if(B.a.i(w.b.a.a).length===0){w.c.L(x.q).f.T(D.fDH)
return}if(w.a.d==null){w.c.L(x.q).f.T(D.fAA)
return}A.a8(w.c,!1).P(!0)},
$S:0}
C.dPq.prototype={
$3(d,e,f){return B.bL},
$C:"$3",
$R:3,
$S:91}
C.dPr.prototype={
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
return new A.df(e,!1,A.at(A.aI(!1,B.a4,!0,r,A.r(r,A.x(A.a([p,B.Q,v,u,B.ay,A.B(A.a([A.E(A.ec(B.qd,new C.dPo(d),A.dq(r,r,r,r,r,r,r,r,r,w,r,r,B.jt,r,new A.bc(A.p(10),B.a1),new A.az(t,1,B.r,-1),r,r,r,r)),1),B.aa,A.E(A.bR(D.hbg,r,new C.dPp(d),A.br(B.cW,r,r,r,B.c,r,B.jt,r,new A.bc(A.p(10),B.a1),r,r,r)),1)],s),B.m,r,B.e,B.j,0,r,r)],s),B.al,r,B.e,B.O,0,B.p),B.f,r,r,new A.q(o,r,m,n,r,r,B.o),r,r,r,B.z6,B.Hf,r,r,300),B.f,B.L,0,r,r,r,r,r,B.aj),r,r,r),r)},
$S:34}
C.dPo.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dPp.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dPk.prototype={
$1(d){var w,v,u,t,s=null,r=this.a,q=new C.dPl(r),p=r.a.d.a,o=p?B.ei:B.c,n=A.p(14),m=A.M((p?B.bs:B.br).j(0.14),B.r,1),l=this.b,k=l.b
p=x.p
k=A.B(A.a([A.E(A.c(k,s,1,B.a2,s,s,s,A.n(s,s,r.a.d.a?B.aQ:B.aD,s,s,s,s,s,s,s,s,14,s,s,B.F,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1),A.c(A.Bw(l.c),s,s,s,s,s,s,D.fQw,s,s,s)],p),B.m,s,B.e,B.j,0,s,s)
w=A.kh((r.a.d.a?B.bs:B.br).j(0.12),s,1,s,s,s)
v=q.$3$icon$label$onTap(B.a3o,"View receipt",new C.dPd(r,d,l))
u=l.x!=null
t=u?B.pN:B.r0
u=u?"Mark unpaid":"Mark paid"
p=A.a([new A.C(D.bFu,k,s),w,v,q.$3$icon$label$onTap(t,u,new C.dPe(r,d,l)),q.$3$icon$label$onTap(B.D3,"Edit",new C.dPf(r,d,l))],p)
if(B.a.i(l.as).length!==0)p.push(q.$3$icon$label$onTap(B.nJ,"View / download ID",new C.dPg(r,d,l)))
if(B.a.i(l.at).length!==0)p.push(q.$3$icon$label$onTap(D.bRH,"View / download selfie",new C.dPh(r,d,l)))
if(l.gaIl())p.push(q.$3$icon$label$onTap(B.a4j,"View / download signature",new C.dPi(r,d,l)))
p.push(q.$4$color$icon$label$onTap(B.bB,B.ex,"Delete",new C.dPj(r,d,l)))
p.push(B.at)
return A.bo(!0,new A.C(B.tc,A.r(s,A.x(p,B.m,s,B.e,B.O,0,B.p),B.f,s,s,new A.q(o,s,m,n,s,s,B.o),s,s,s,s,s,s,s,s),s),!0,!1,B.ae,!0,!0)},
$S:26}
C.dPl.prototype={
$4$color$icon$label$onTap(d,e,f,g){var w,v=null
if(d==null)w=this.a.a.d.a?B.aQ:B.aD
else w=d
return A.aM(!1,v,!0,new A.C(B.fm,A.B(A.a([A.W(e,w,v,v,v,20),B.bb,A.c(f,v,v,v,v,v,v,A.n(v,v,w,v,v,v,v,v,v,v,v,14,v,v,B.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],x.p),B.m,v,B.e,B.j,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,g,v,v,v,v,v,v,v)},
$3$icon$label$onTap(d,e,f){return this.$4$color$icon$label$onTap(null,d,e,f)},
$S:1972}
C.dPd.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h02(w,this.c)},
$S:0}
C.dPe.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Tp(this.c)},
$S:0}
C.dPf.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.Eq(this.c)},
$S:0}
C.dPg.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bGW(w,v.as,"ngmy_cashier_id_"+v.a+".jpg","ID photo \xb7 "+u)},
$S:0}
C.dPh.prototype={
$0(){var w,v,u
A.a8(this.b,!1).P(null)
w=this.a.c
w.toString
v=this.c
u=v.b
C.bGW(w,v.at,"ngmy_cashier_selfie_"+v.a+".jpg","Selfie \xb7 "+u)},
$S:0}
C.dPi.prototype={
$0(){A.a8(this.b,!1).P(null)
var w=this.a.c
w.toString
C.h07(w,this.c)},
$S:0}
C.dPj.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.QM(0,this.c)},
$S:0}
C.dPs.prototype={
$1(d){return d.x==null},
$S:257}
C.dPt.prototype={
$1(d){return d.x!=null},
$S:257}
C.dPu.prototype={
$2(d,e){return d+e.c},
$S:1973}
C.dPv.prototype={
$0(){return this.a.bE2()},
$S:0}
C.dPm.prototype={
$0(){return this.a.agW(this.b)},
$S:0}
C.fIb.prototype={
$1(d){return d.a===this.a},
$S:z+34}
C.fIc.prototype={
$0(){return B.d.gH(D.a5z)},
$S:z+77}
C.dhQ.prototype={
$0(){var w=this.a
return w.l(new C.dhO(w,this.b))},
$S:0}
C.dhO.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.dhP.prototype={
$0(){},
$S:0}
C.dhR.prototype={
$0(){var w=this.a.gc2c()
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.fL6.prototype={
$1(d){return C.hoa(A.a4(d,x.N,x.z))},
$S:z+11}
C.fL7.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.fL8.prototype={
$2(d,e){var w=A.co(d.a,null),v=A.co(e.a,null)
if(w!=null&&v!=null)return B.n.aQ(w,v)
return d.d.aQ(0,e.d)},
$S:z+83}
C.fZC.prototype={
$1(d){return d.aj()},
$S:z+12}
C.h6Z.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.fHi.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.bSh.prototype={
$2(d,e){var w=this.a.h(0,d),v=w==null?null:B.a.i(J.l(w)).toLowerCase()
return v!=null&&J.er(e,v)?v:null},
$S:1974}
C.h_d.prototype={
$1(d){var w=this
return new C.a05(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+54}
C.div.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.diu(w,d))},
$S:z+80}
C.diu.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dij.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=v.e=!1
if(J.cM(u)?v.r>=J.aa(v.d):w)v.r=J.aa(v.d)-1},
$S:0}
C.dig.prototype={
$0(){var w=this.a
w.r=this.b-1
w.w=w.x
w.x=!1},
$S:0}
C.dhS.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.dhT.prototype={
$0(){var w=this.a
w.r=this.b
w.x=w.w=!0},
$S:0}
C.dik.prototype={
$0(){return this.a.w=!1},
$S:0}
C.di0.prototype={
$1(d){var w=null,v=A.Q(d).ax.a===B.H,u=v?B.ei:B.c,t=A.c("Remove this page?",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),s=A.c("\u201c"+this.a.b+"\u201d will be deleted from this device.",w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dhZ(d),w,w),A.bR(B.xS,w,new C.di_(d),A.br(B.nn,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,w,u,s,w,w,w,w,t,w)},
$S:18}
C.dhZ.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.di_.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.di1.prototype={
$0(){var w=this.a
w.w=!1
w.r=B.n.D(w.r-1,-1,999)},
$S:0}
C.dih.prototype={
$1(d){return d.a===this.a.y.a},
$S:z+13}
C.dii.prototype={
$0(){return B.d.gH(D.A6)},
$S:z+14}
C.dhX.prototype={
$1(d){var w=this.a,v=w.y,u=w.gzG(0),t=J.aa(w.d)
w=J.aa(w.d)===1?"page":"pages"
return new C.Um(v.Q,u,"Family Book \xb7 "+t+" "+w,null)},
$S:z+38}
C.dhY.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.di2.prototype={
$1(d){var w=this.a,v=w.y,u=B.a.i(w.a.r)
if(u.length===0)u="Our Family Book"
return new C.a_C(v,u,J.aa(w.d),null)},
$S:z+40}
C.di3.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dit.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.f
q===$&&A.d()
if(e===0)w=A.ay(s,new C.a_g(r.y,r.gzG(0),J.aa(r.d),s),B.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dir(r),s,s,s,s,s,s,!1,B.a3)
else{w=e-1
v=J.t(r.d,w)
J.aa(r.d)
w=w===r.r&&r.w&&r.a.f
u=r.z
u===$&&A.d()
t=r.Q
t===$&&A.d()
t=new C.bcW(v,e,w,u,t,r.gbUw(),C.hEJ(r.y.Q),r.gzG(0),s)
w=t}return A.c9(q,new C.dis(r,e),new A.C(B.a1x,w,s))},
$S:1975}
C.dis.prototype={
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
return A.fQ(B.a5,A.d0(e,B.h.D(1+v*0.5,0,1)),null,u,!0)},
$S:47}
C.dir.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJy(B.qJ,B.iy)},
$S:0}
C.did.prototype={
$0(){var w=this.a
return w.l(new C.dic(w))},
$S:0}
C.dic.prototype={
$0(){return this.a.w=!0},
$S:0}
C.die.prototype={
$0(){var w=this.a.c
w.toString
A.a8(w,!1).P(null)
return null},
$S:0}
C.dhU.prototype={
$1(d){var w,v,u=null,t=A.p(26),s=E.kk.j(0.5),r=x.p,q=A.a([D.h2L,B.ad],r),p=this.a
if(B.a.i(p.a.x).length!==0){w=J.ca(p.d)?"Write this book":"Write a new book"
q.push(p.a_o(d,B.e7,w,J.ca(p.d)?"Choose English or Swahili, then describe the book":"A brand new book for your shelf. Choose English or Swahili, then describe it","write"))}if(p.a.f)q.push(p.a_o(d,I.ar4,"Fix or change something","Correct a word, rewrite a page, add to it, or redesign the cover","fix"))
if(J.cM(p.d)){r=A.a([],r)
w=this.b
v=w==="en"
if(v)r.push(new A.C(B.cy,A.c("Your book is in English.",u,u,u,u,u,u,A.n(u,u,D.kK.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
w=w==="sw"
if(w)r.push(new A.C(B.cy,A.c("Your book is in Swahili.",u,u,u,u,u,u,A.n(u,u,D.kK.j(0.7),u,u,u,u,u,u,u,u,12,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))
if(w)r.push(p.a_o(d,O.ase,"Make my Swahili sound natural","A native-speaker editor rewrites every page so it reads like real Swahili","polish"))
if(!w)r.push(p.a_o(d,B.oH,"Translate my book to Swahili","Every page, from English into Kiswahili","sw"))
if(!v)r.push(p.a_o(d,B.oH,"Translate my book to English","Every page, from Swahili into English","en"))
B.d.u(q,r)}return A.eW(u,E.Ce,A.bo(!0,new A.C(B.wM,A.x(q,B.B,u,B.e,B.O,0,B.p),u),!0,!1,B.ae,!0,!0),u,u,u,B.P8,u,B.dg,u,new A.bc(t,new A.az(s,1.4,B.r,-1)),u)},
$S:46}
C.dif.prototype={
$0(){A.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.di6.prototype={
$1(d){var w=this.a,v=w.r>=0&&J.cM(w.d)
return new C.a07(v,J.cM(w.d),w.r+1,null)},
$S:z+44}
C.di7.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Ce,new A.ka(this.a,new C.di5(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:307}
C.di5.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.aby,Z.vM,A.E(A.c(e,w,w,w,w,w,w,B.jK,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:760}
C.di8.prototype={
$0(){return this.a.a=!1},
$S:51}
C.di9.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:197}
C.dia.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dib.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.a
w=2
return A.b(C.BC(r.c,r.d,u.b),$async$$0)
case 2:r=s.a
t=u.c
w=3
return A.b(C.SZ(r.c,r.d,t),$async$$0)
case 3:if(s.c!=null)s.l(new C.di4(s,t))
w=4
return A.b(s.lm(),$async$$0)
case 4:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.di4.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dim.prototype={
$1(d){var w=null
return A.pT(!1,A.es(w,w,w,E.Ce,new A.ka(this.a,new C.dil(),w,w,x.cI),w,w,w,w,w,w),w,x.z)},
$S:307}
C.dil.prototype={
$3(d,e,f){var w=null
return A.B(A.a([E.aby,Z.vM,A.E(A.c(e,w,w,w,w,w,w,B.jK,w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w)},
$S:760}
C.din.prototype={
$0(){return this.a.a=!1},
$S:51}
C.dio.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:197}
C.dip.prototype={
$2(d,e){this.a.sp(0,d)
return d},
$S:197}
C.diq.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.b(C.BC(s.c,s.d,u.b),$async$$0)
case 2:w=3
return A.b(t.lm(),$async$$0)
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.dhV.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.bl5(B.qJ,A8.OL)},
$S:0}
C.dhW.prototype={
$0(){var w=this.a.f
w===$&&A.d()
return w.aJy(B.qJ,A8.OL)},
$S:0}
C.dkh.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dki.prototype={
$1(d){var w=this.a
return w.l(new C.dkg(w))},
$S:8}
C.dkg.prototype={
$0(){return this.a.e="page"},
$S:0}
C.dkj.prototype={
$1(d){var w=this.a
return w.l(new C.dkf(w))},
$S:8}
C.dkf.prototype={
$0(){return this.a.e="book"},
$S:0}
C.dkk.prototype={
$1(d){var w=this.a
return w.l(new C.dke(w))},
$S:8}
C.dke.prototype={
$0(){return this.a.e="cover"},
$S:0}
C.dkl.prototype={
$0(){var w=this.a
return w.l(new C.dkd(w,this.b))},
$S:0}
C.dkd.prototype={
$0(){var w=this.b
this.a.d.sb7(0,w)
return w},
$S:0}
C.dkm.prototype={
$0(){var w=this.a,v=B.a.i(w.d.a.a)
if(v.length===0)return
w=w.ga3q()
A.a8(this.b,!1).P(new A.brL(w,v))},
$S:0}
C.diK.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.diJ.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d,t=this.b.a
t=t==="main"?u:u+"~"+t
return new C.a03(v,t,u,w.e,w.f,w.r,w.w,null)},
$S:z+50}
C.diO.prototype={
$1(d){return d.a===this.a},
$S:z+52}
C.diN.prototype={
$1(d){var w,v=null,u=this.b,t=this.a.bb8(u)
u=u.c
w=u===1?"page":"pages"
w=A.c("\u201c"+t+"\u201d and its "+u+" "+w+" will be deleted from this device.",v,v,v,v,v,v,B.hV,v,v,v)
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.diL(d),v,v),A.bR(B.xS,v,new C.diM(d),A.br(B.nn,v,v,v,v,v,v,v,v,v,v,v))],x.p),v,v,E.Ce,w,v,v,v,v,D.h1y,v)},
$S:18}
C.diL.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.diM.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.diP.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.diQ.prototype={
$2(d,e){var w,v,u,t=null,s=(e.b-32-14)/2,r=A.a([],x.p)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)r.push(new A.a6(s,t,w[u],t))
return A.cf(A.bY(B.bE,r,B.bp,t,18,14),B.t,t,B.y,t,t,D.bGu,t,t,B.ah)},
$S:327}
C.diI.prototype={
$0(){return this.a.RC(0,this.b)},
$S:0}
C.diH.prototype={
$0(){return this.a.R0(0,this.b)},
$S:0}
C.cQ0.prototype={
$1(d){return d.a===this.a.c.a},
$S:z+13}
C.cQ1.prototype={
$0(){return B.d.gH(D.A6)},
$S:z+14}
C.cQ2.prototype={
$4(d,e,f,g){var w=null,v=A.p(e)
return A.bS(0,new A.C(d,new A.bQ(new A.q(w,w,A.M(this.a.j(f),B.r,g),v,w,w,B.o),B.bl,w,w),w),0,0,0)},
$S:1977}
C.d93.prototype={
$1(d){return this.a.l(new C.d92(this.b,this.c))},
$S:8}
C.d92.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.d9s.prototype={
$1(d){return this.a.l(new C.d9f())},
$S:2}
C.d9f.prototype={
$0(){},
$S:0}
C.d9t.prototype={
$1(d){return this.a.l(new C.d9e())},
$S:2}
C.d9e.prototype={
$0(){},
$S:0}
C.d9u.prototype={
$0(){var w=this.a
return w.l(new C.d9d(w,this.b))},
$S:0}
C.d9d.prototype={
$0(){var w=this.a
return w.d=w.goQ().GO(this.b.a)},
$S:0}
C.d9v.prototype={
$0(){var w=this.a
return w.l(new C.d9c(w,this.b))},
$S:0}
C.d9c.prototype={
$0(){var w=this.a
return w.d=w.goQ().cNS(this.b)},
$S:0}
C.d9w.prototype={
$1(d){return this.a.l(new C.d9b())},
$S:2}
C.d9b.prototype={
$0(){},
$S:0}
C.d9x.prototype={
$0(){var w=this.a
return w.l(new C.d9a(w,this.b))},
$S:0}
C.d9a.prototype={
$0(){var w=this.a
return w.d=w.goQ().cNX(this.b.a)},
$S:0}
C.d9y.prototype={
$1(d){var w=this.a
return w.l(new C.d9n(w,d))},
$S:6}
C.d9n.prototype={
$0(){var w=this.a
return w.d=w.goQ().cOR(this.b)},
$S:0}
C.d9z.prototype={
$1(d){var w=this.a
return w.d=w.goQ().aGu(d)},
$S:2}
C.d9A.prototype={
$1(d){var w=this.a
return w.d=w.goQ().cO_(d)},
$S:2}
C.d9C.prototype={
$1(d){var w=this.a
return w.d=w.goQ().cOP(d)},
$S:2}
C.d9D.prototype={
$1(d){var w=this.a
return w.l(new C.d9m(w,d))},
$S:8}
C.d9m.prototype={
$0(){var w=this.a
return w.d=w.goQ().cOG(this.b)},
$S:0}
C.d9E.prototype={
$0(){var w=this.a,v=w.goQ(),u=B.a.i(w.gzG(0).a.a),t=B.a.i(w.gaDB().a.a)
u=v.bfQ(B.a.i(w.gatm().a.a),t,u)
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
w.Q=D.b3z
w.aeu(1)
w.r.x=null},
$S:0}
C.bSn.prototype={
$0(){var w,v,u=this.a
if(u.c==null||u.Q!==D.b3z)return
w=new A.e5()
w.d_(u.as*13+u.a.e)
v=u.r
v.Q=3+w.aL(3)
v.z=D.d7r[w.aL(6)]
v.as=u.f.a+2.6},
$S:0}
C.bSq.prototype={
$0(){var w=this.a
w.Q=D.aea
w.aeu(2)
w.r.z=null},
$S:0}
C.bSp.prototype={
$0(){var w,v,u=this,t=u.a,s=t.fr=u.c
t.Q=D.hVU
t.aeu(3)
w=t.r
w.d=s
w.x="I say: "+t.gDk()[t.as].b[u.b]
t=t.f
w.y=t.a+2.2
v=u.d
w.Q=3+v.aL(3)
w.z=s?D.deF[v.aL(4)]:D.dBI[v.aL(3)]
w.as=t.a+2.8},
$S:0}
C.bSs.prototype={
$0(){var w=this.a
w.Q=D.b3A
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
return w.a.bTX(w.b,w.c,w.d)},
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
$S:761}
C.bTX.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=D.a6M[d],p=q.a.Z(0,new A.k(0,-q.b*1.2*124)),o=A.h9(r,B.cM,r,3,r,A.cY(r,r,r,r,r,r,r,r,r,D.fHx,e),B.a8,B.cg,r,B.e4,B.ci)
o.nI(130)
w=o.b.a.c
w=p.aG(0,new A.k(0,w.gb2(w)/2+8))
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
s.r=D.qB.gp(0)
u.ap(t,s)
w=new A.aG(w.r,B.ai,r,r,A.a([],x.v))
s=p.a
v=t.d-1
w.E(new A.b0(s-5,v))
w.E(new A.aq(s+1,p.b+1))
w.E(new A.aq(s+6,v))
w.E(new A.by())
v=A.L()
v.r=D.qB.gp(0)
u.ae(w,v)
o.a2(u,new A.k(t.a+9,t.b+6))},
$S:762}
C.bSI.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.bSJ.prototype={
$2(d,e){var w=this.a,v=B.n.aQ(w.an7(d),w.an7(e))
if(v!==0)return v
return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.fv6.prototype={
$1(d){return d!==this.a&&B.a.i(d).length!==0},
$S:3}
C.h6P.prototype={
$2(d,e){if(e!=null)J.bT(this.a.bX(0,d,new C.h6Q()),e)},
$S:z+66}
C.h6Q.prototype={
$0(){return A.a([],x.J)},
$S:z+76}
C.h6R.prototype={
$1(d){return d!==this.a},
$S:3}
C.h6S.prototype={
$1(d){var w=d.a,v=this.a
return w!==v.a&&w!==this.b.a&&d.c===v.c},
$S:z+1}
C.h6T.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h6O(this.c,d))},
$S:3}
C.h6O.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.h6U.prototype={
$1(d){return d!==this.a},
$S:3}
C.h6V.prototype={
$1(d){return d!==this.a},
$S:3}
C.h6W.prototype={
$1(d){return d!==this.a&&!B.d.aS(this.b,new C.h6N(this.c,d))},
$S:3}
C.h6N.prototype={
$1(d){return B.a.i(d.b)===this.b},
$S:z+1}
C.fIN.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return J.aa(w)>this.a.a},
$S:3}
C.fYx.prototype={
$1(d){return d.Q},
$S:z+15}
C.fYy.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.fEz.prototype={
$1(d){return this.a>=d.c},
$S:z+17}
C.fM2.prototype={
$1(d){return d.c>this.a},
$S:z+17}
C.bNs.prototype={
$1(d){return B.a.i(d).length!==0},
$S:3}
C.h7f.prototype={
$2(d,e){return B.n.aQ(C.hAs(d),C.hAs(e))},
$S:211}
C.h7g.prototype={
$1(d){return d!==this.a},
$S:3}
C.fZ8.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.bLz.prototype={
$0(){var w=this.a
w.ch=!0
w.b9o()},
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
$2(d,e){var w,v,u=null,t=this.a,s=A.a([A.bS(0,A.b4(u,u,u,new C.bdA(t,u),B.aw),0,0,0)],x.p)
if(t.dy.length!==0&&t.dx<t.fr){w=B.w.j(0.7)
v=A.p(14)
s.push(A.ao(u,A.r(u,A.c(t.dy,u,u,u,u,u,u,D.fPb,B.K,u,u),B.f,u,u,new A.q(w,u,u,v,u,u,B.o),u,u,u,u,B.bX,u,u,u),u,u,14,14,6,u))}return A.ay(B.c2,new A.an(B.a0,u,B.ac,B.t,s,u),B.y,!1,u,u,u,u,u,u,u,new C.bLv(t,e),u,u,u,u,u,u,u,new C.bLw(t,e),u,u,u,u,u,u,u,u,u,new C.bLx(t,e),u,u,u,u,!1,B.a3)},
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
C.cr7.prototype={
$0(){var w=this,v=w.a
v.ax=w.b
v.at=w.c.a+" is not a child of "+w.d+". Try someone else."},
$S:0}
C.cr8.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cr6(w))},
$S:0}
C.cr6.prototype={
$0(){return this.a.ax=-1},
$S:0}
C.cr9.prototype={
$0(){var w=this,v=w.a
v.gj7()[w.b]=w.c
v.at=w.d.a+" is a child of "+w.e+". The branch grows!"},
$S:0}
C.cra.prototype={
$2(d,e){return d+e.c.length},
$S:z+29}
C.crb.prototype={
$0(){var w=this.a
w.ay=!0
w.w=this.b},
$S:0}
C.crc.prototype={
$0(){},
$S:0}
C.crd.prototype={
$0(){var w=this.a
w.z=w.XW(++w.e)
w.Q=A.c7(w.gkV()[w.e].c.length,-1,!1,x.S)
w.y=0
w.at=""},
$S:0}
C.cr3.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.cr4.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=a3.b,h=a3.d,g=this.a,f=g.gj7().length,e=i/2,d=new C.cr5(i,f,h),a0=g.as,a1=A.a0(a0).k("ba<2>")
a0=A.A(new A.ba(a0,a1),a1.k("K.E"))
a0=A.bS(0,A.c9(new A.hQ(a0),new C.cqZ(g,new A.k(e,56),f,d),j),0,0,0)
a1=this.b
w=g.gj7().length!==0&&!B.d.q(g.gj7(),-1)
v=x.p
e=A.a([a0,A.ao(j,new C.R1(a1.b,a1.a,76,w,j),j,j,e-50,j,4,j)],v)
for(a0=x.W,a1=x.dN,u=0;u<f;++u)e.push(new A.cS(d.$1(u).a-44,d.$1(u).b-48,j,j,j,j,new U.Na(new C.cr_(g,u),new C.cr0(g,u),new C.cr1(g,u),j,j,new A.b9("slot-"+u,a0),a1),j))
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
n=A.e0(B.A,new C.R1(n.b,o[u].a,62,!0,j),1.15,j,j)
s=g.z
if(s===$){s=g.z=g.XW(0)
o=s}else o=s
m=s[u]
l=o[u]
k=l.a
a1.push(new A.rp(new A.bp(0,p,t),new C.cr2(),new U.EH(u,j,new C.R1(l.b,k,62,!1,j),new A.kJ(0.25,new C.R1(m.b,k,62,!1,j),j),new A.mg(n,B.aj,!1,0,B.L,j,j,j,j,!0,B.f,B.a4,j,j),B.J,U.hEB(),!0,!0,j,j,j,j,j,j,!1,B.iM,j,new A.b9("chip-"+r,a0),w),B.b4,B.jg,j,new A.b9("t"+r+"-"+q,a0),v))}++u}g=A.bY(B.ha,a1,B.bp,j,6,8)}e.push(A.ao(0,g,j,j,0,0,j,j))
return new A.an(B.a0,j,B.ac,B.t,e,j)},
$S:64}
C.cr5.prototype={
$1(d){return new A.k(this.a*(d+0.5)/this.b,this.c*0.62)},
$S:753}
C.cqZ.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.a([],x.g)
for(w=q.c,v=q.d,u=0;u<w;++u)o.push(v.$1(u))
v=A.a([],x.n)
for(t=q.a,s=t.as,u=0;u<w;++u){r=s.h(0,u)
if(r==null)r=p
else{r=r.x
r===$&&A.d()}v.push(r==null?0:r)}w=t.gj7().length!==0&&!B.d.q(t.gj7(),-1)
return A.b4(p,p,p,new C.bd4(q.b,o,v,w,p),B.aw)},
$S:57}
C.cr0.prototype={
$1(d){return this.a.gj7()[this.b]===-1},
$S:z+30}
C.cr1.prototype={
$1(d){return this.a.cRM(this.b,d.a)},
$S:z+31}
C.cr_.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=this.b,s=u.gj7()[t]!==-1,r=A.p(18),q=e.length!==0?B.cU.j(0.3):B.L
if(s)w=v
else w=A.M(e.length!==0?B.cU:B.kn,B.r,2)
u=s?A.lA(new C.cqY(),A.at(new C.R1(u.gaFV()[u.gj7()[t]].b,u.gaFV()[u.gj7()[t]].a,62,!1,v),v,v,v),B.mD,B.jg,v,v,new A.bp(0.3,1,x.X),x.i):D.bev
return A.db(v,u,v,v,B.b4,new A.q(q,v,w,r,v,v,B.o),B.a4,v,100,v,v,v,v,v,88)},
$S:1980}
C.cqY.prototype={
$3(d,e,f){return A.e0(B.A,f,e,null,null)},
$S:107}
C.cr2.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*24)*8*(1-e),0))},
$S:107}
C.cR4.prototype={
$1(d){return d>=1},
$S:123}
C.cG0.prototype={
$1(d){var w=this.a
if(w.c==null||w.as)return
if(w.f<w.gkV()[w.e].d.length)w.l(new C.cG_(w))},
$S:12}
C.cG_.prototype={
$0(){return this.a.f++},
$S:0}
C.cG8.prototype={
$0(){var w,v=this.a
v.as=!0
w=this.b
v.ay=w
v.r+=w;++v.w},
$S:0}
C.cG9.prototype={
$0(){var w=this.a,v=this.b
w.z.K(0,v)
w.Q=v},
$S:0}
C.cGa.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cG7(w))},
$S:0}
C.cG7.prototype={
$0(){return this.a.Q=-1},
$S:0}
C.cGb.prototype={
$0(){return this.a.f++},
$S:0}
C.cGc.prototype={
$0(){var w=this.a
w.at=!0
w.x=this.b},
$S:0}
C.cGd.prototype={
$0(){},
$S:0}
C.cGe.prototype={
$0(){var w=this.a;++w.e
w.f=1
w.z.a6(0)
w.as=!1
w.ay=0},
$S:0}
C.cG2.prototype={
$0(){return A.a8(this.a,!1).hQ()},
$S:0}
C.cG3.prototype={
$3(d,e,f){var w=null
return A.lA(new C.cG1(this.a,e),w,B.b4,B.hN,w,w,new A.bp(w,this.b,x.X),x.i)},
$S:1981}
C.cG1.prototype={
$3(d,e,f){var w,v=null,u=this.a,t=B.cU.j(u.as?0.6:0.15)
t=A.a([new A.ad(0,B.I,t,B.J,u.as?40:18)],x.V)
w=this.b
return A.r(v,A.i9(new A.BM(new A.uU(B.w.j(e),B.My,v,B.Zb),H.bYd(A.b4(v,v,v,new C.aCd(u.gkV()[u.e].c,u.as,v),B.aw),new A.EM(w,w,B.X1)),v),B.ap),B.f,v,v,new A.q(v,v,v,v,t,v,B.a7),v,190,v,v,v,v,v,190)},
$S:1982}
C.cG4.prototype={
$3(d,e,f){return A.d0(A.dT(f,new A.k(0,14*(1-e))),e)},
$S:90}
C.cG5.prototype={
$3(d,e,f){return A.dT(f,new A.k(Math.sin(e*22)*8*(1-e),0))},
$S:107}
C.cG6.prototype={
$0(){return this.a.bqy(this.b)},
$S:0}
C.f6Y.prototype={
$1(d){var w=d.a/1e6,v=this.a,u=Math.min(0.05,w-v.anG$)
v.anG$=w
v.qq$.sp(0,w)
v.arA(u)},
$S:7}
C.fhf.prototype={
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
C.f6Z.prototype={
$0(){var w,v=this,u=v.a,t=46+Math.sin(u*3.1)*8,s=-90+Math.sin(u*4.3)*10,r=new A.k(t,s),q=v.b,p=v.d,o=p?C.hEP(u,1):0,n=v.e,m=n?0.9:0.3
if(n)n=Math.sin(u*9)*2
else n=p?Math.sin(u*4):0
w=p?r:D.EC
C.SX(q,D.eAL,0,0.2,-0.6,-0.2,null,w,D.ezu,v.c,o,n,1.2,m,0,u,-0.3)
if(p){u=v.f.Z(0,new A.k(Math.sin(u*3)*14,Math.sin(u*2)*6))
$.T()
p=A.L()
p.r=D.GC.gp(0)
p.c=3
p.d=B.bF
q.ag(new A.k(372+1.2*t,470+1.2*s),u,p)}},
$S:0}
C.f7_.prototype={
$0(){var w=this.b,v=this.c,u=v?0.3:0
v=v?Math.max(0,Math.sin(w*1.7))*2:0
return C.SX(this.a,D.ezR,0,u,0.7,-0.5,null,null,D.K7,5,0,v,1.05,0.3,0,w,0.3)},
$S:0}
C.f70.prototype={
$0(){var w=this.b,v=this.c?Math.max(0,Math.sin(w*1.9+1))*2.4:0
return C.SX(this.a,D.eBx,0,0,0.8,-0.5,null,null,D.K7,2,0,v,1.2,0.3,0,w,0.35)},
$S:0}
C.f71.prototype={
$0(){var w=this,v=w.a.b.Q&&!w.d?0.5:0.1
return C.SX(w.b,D.eAF,0,v,-0.8,-0.5,null,null,D.K7,4,0,0,1.2,0.25,0,w.c,-0.35)},
$S:0}
C.f72.prototype={
$0(){var w,v,u,t,s,r=this,q=r.a,p=q.b,o=p.Q&&!r.b&&p.w.length<=p.x
p=r.c
w=r.d
v=r.e
u=v?0.9:0.3
t=o?0.5:0
s=v?Math.sin(w*9)*2.4:0
if(o)v=new A.k(34,-122+Math.sin(w*5)*5)
else v=v?D.eAJ:D.EC
C.SX(p,D.eA9,0,t,0,-0.6,null,v,D.K7,3,0,s,1.3,u,0,w,0)
q=q.ccf(new A.k(222,455),9)
$.T()
w=A.L()
w.r=B.cU.gp(0)
p.ae(q,w)},
$S:0}
C.f73.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:761}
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
$S:95}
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
$2(d,e){var w=null,v=C.hf6(new A.au(A.aO(1/0,e.a,e.b),A.aO(1/0,e.c,e.d))),u=this.a
return A.ay(B.c2,new A.dS(A.b4(w,w,w,new C.bkf(u,u.qq$),B.aw),w),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bT7(u,v),w,w,w,w,!1,B.a3)},
$S:35}
C.bT7.prototype={
$1(d){var w,v,u,t=d.b,s=this.b,r=s.c,q=(t.b-s.b)/r
if(q>380&&q<760){w=this.a
v=w.gj7().length
u=B.n.D(B.h.bb((t.a-s.a)/r/450*v),0,v-1)
w.d1G(w.gj7()[u])}},
$S:23}
C.bTb.prototype={
$1(d){var w=this.a
return w.gkV()[w.f].d[d]},
$S:82}
C.dsb.prototype={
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
w.r=D.Bq},
$S:0}
C.bSP.prototype={
$1(d){var w=null,v=this.a.gqJ(),u=A.c(d,w,w,w,w,w,w,D.aXC,w,w,w),t=v.gbmW(0)
return A.ay(B.c2,A.x(A.a([u,B.bD,A.c(t+(v.d<v.c.length?"\u258d":""),w,w,w,w,w,w,D.aXQ,w,w,w)],x.p),B.B,w,B.e,B.j,0,B.p),B.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v.gbsU(v),w,w,w,w,w,w,!1,B.a3)},
$S:118}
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
C.e0G.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e0H.prototype={
$1(d){return this.a},
$S:41}
C.e0I.prototype={
$0(){var w=this.a
return w.d=w.gTs().bfi(this.b)},
$S:0}
C.e0E.prototype={
$1(d){return new C.Un(this.a,null)},
$S:z+32}
C.e0F.prototype={
$1(d){return d.a===this.a.a},
$S:z+33}
C.e0D.prototype={
$1(d){var w=null,v=this.a.b
v=A.c('"'+(v.length===0?"Untitled":v)+'" will be removed for everyone in the family.',w,w,w,w,w,w,B.hV,w,w,w)
return A.es(A.a([A.bM(!1,E.aZ6,w,w,!0,w,w,w,new C.e0B(d),w,w),A.bM(!1,D.h8M,w,w,!0,w,w,w,new C.e0C(d),w,w)],x.p),w,w,D.fA,v,w,w,w,w,D.fWI,w)},
$S:18}
C.e0B.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e0C.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e0A.prototype={
$0(){var w=null,v=this.a.c.L(x.q).f,u=this.b
return v.T(A.b6(w,w,w,w,w,B.t,w,A.c(u==null?"Not ready yet.":u,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
$S:0}
C.e0J.prototype={
$1(d){var w=this.a.f,v=w.h(0,d)
return(v==null?0:v)>0?"Best "+A.v(w.h(0,d)):"NEW"},
$S:13}
C.e0K.prototype={
$0(){var w=this.a,v=this.b,u=C.bEZ(v,10,w.r,!1)
return w.uW(C.hob(w.a.d,"kahoot",u,w.gb70(),v.b,"Family Kahoot",v.a))},
$S:0}
C.e0L.prototype={
$0(){var w=this.a
return w.uW(new C.amE(this.b,w.a.d,w.r,null))},
$S:0}
C.e0M.prototype={
$0(){var w=this.a
return w.uW(new C.akL(this.b,w.a.d,w.r,null))},
$S:0}
C.e0P.prototype={
$0(){var w=this.a
return w.uW(new C.avn(this.b,w.a.d,w.r,null))},
$S:0}
C.e0Q.prototype={
$0(){var w=this.a
return w.uW(new C.azm(this.b,w.a.d,w.r,null))},
$S:0}
C.e0R.prototype={
$0(){var w=this.a
return w.uW(new C.amH(this.b,w.a.d,w.r,null))},
$S:0}
C.e0S.prototype={
$0(){var w=this.a
return w.uW(new C.amL(this.b,w.a.d,w.r,null))},
$S:0}
C.e0T.prototype={
$0(){var w=this.a
return w.uW(new C.amN(this.b,w.a.d,w.r,null))},
$S:0}
C.e0U.prototype={
$0(){var w,v=this.a,u=this.b,t=B.a.i(u.b)
if(t.length===0)t="Family game"
w=u.d2a()
return v.uW(C.hob(v.a.d,"creator_"+u.a,w,v.gb70(),"A game by the family",t,this.c.a))},
$S:0}
C.e0V.prototype={
$0(){return this.a.Pw(this.b)},
$S:0}
C.e0W.prototype={
$0(){return this.a.Yn(0,this.b)},
$S:0}
C.e0N.prototype={
$0(){return this.a.Pw(null)},
$S:0}
C.e0O.prototype={
$0(){return this.a.L(x.q).f.T(D.fAG)},
$S:0}
C.bT4.prototype={
$0(){var w=this.a
w.d=D.b2C
w.z=3},
$S:0}
C.bT5.prototype={
$1(d){var w=this.a
if(w.z<=1){d.a5(0)
w.aQr()}else w.l(new C.bT3(w))},
$S:12}
C.bT3.prototype={
$0(){return this.a.z--},
$S:0}
C.bSV.prototype={
$0(){var w=this.a
w.d=D.adR
w.y=-1
w.as=w.a.w[w.e].r},
$S:0}
C.bSW.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.bSU(w))
if(w.as<=0){d.a5(0)
w.b6X(-1)}},
$S:12}
C.bSU.prototype={
$0(){var w=this.a
return w.as=Math.max(0,w.as-0.1)},
$S:0}
C.bT0.prototype={
$0(){var w=this.b
w.y=this.c
w.Q=this.a.a
w.d=D.XJ},
$S:0}
C.bT1.prototype={
$0(){return this.a.e++},
$S:0}
C.bSY.prototype={
$0(){var w=this.a
w.d=D.b2D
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
$0(){return this.a.gDU().c.push(C.h8Z(null,0,20,""))},
$S:0}
C.bSG.prototype={
$1(d){var w=null
return A.bC(w,new A.b7(4,A.p(12),B.a1),w,w,w,w,w,w,!0,w,w,w,w,w,w,B.dq,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,B.F4,d,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w)},
$S:248}
C.bSF.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.gDU().c,m=this.b,l=n[m],k=o.cfp(l),j=B.c.j(0.06),i=A.p(18),h=A.M(B.aY,B.r,1),g=x.p,f=A.a([A.c("Question "+(m+1),p,p,p,p,p,p,D.Lw,p,p,p),B.b7],g)
if(n.length>1)f.push(A.aK(p,p,p,p,B.at3,p,p,p,new C.bSA(o,m),p,p,p,p,p,p))
n=J.a2(k)
m=this.c
f=A.a([A.B(f,B.m,p,B.e,B.j,0,p,p),A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,0),p,p,p,p,p,2,m.$1("The question"),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSB(l),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),B.Q],g)
for(w=x.fo,v=0;v<4;v=s){u=D.aEY[v]
t=D.aEG[v]
s=v+1
f.push(new A.C(B.f6,new A.c2(B.aK,B.e,B.j,B.m,p,B.p,p,0,A.a([A.c(u,p,p,p,p,p,p,new A.I(!0,t,p,p,p,p,22,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.aa,new A.bz(1,B.ba,A.aQ(p,B.M,!1,p,!0,B.t,p,A.aR(),n.h(k,s),p,p,p,p,p,2,m.$1("Answer "+s),B.y,!0,p,!0,p,!1,p,B.am,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bSC(l,v),p,p,p,!1,p,p,!1,p,!0,p,B.ag,p,p,p,p,p,p,p,p,p,p,p,B.dp,!0,B.a8,p,B.as,p,p,p,p),p),new AA.PD(v,l.c,new C.bSD(o,l),p,!1,D.lA,p,p,p,p,p,!1,!1,p,K.b3n,p,p,p,p,p,w)],g),p),p))}f.push(D.h1e)
f.push(B.ak)
n=A.a([D.fVQ,B.aa],g)
for(r=0;r<3;++r){q=D.cge[r]
n.push(new A.C(B.eM,A.iS(p,p,p,p,A.c(""+q+"s",p,p,p,p,p,p,p,p,p,p),p,new C.bSE(o,l,q),l.d===q,p,p,p,p),p))}f.push(A.B(n,B.m,p,B.e,B.j,0,p,p))
return A.r(p,A.x(f,B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(j,p,h,i,p,p,B.o),p,p,p,B.lF,B.bg,p,p,p)},
$S:159}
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
C.e2l.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qD()},
$S:0}
C.e2k.prototype={
$0(){var w=this.a
w.x0()
w.a.bU()
w.a.qD()},
$S:0}
C.e2n.prototype={
$0(){var w=this,v=w.b
if(J.cM(v)||J.ca(w.a.d))w.a.d=v
w.a.e=!1},
$S:0}
C.e2o.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e2p.prototype={
$0(){return this.a.e=!1},
$S:0}
C.e2j.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.e2m.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.e2r.prototype={
$0(){this.a.PS()
return null},
$S:0}
C.e2q.prototype={
$0(){return this.a.FI(this.b)},
$S:0}
C.e1M.prototype={
$1(d){var w=null,v=this.a,u=A.c(v?"Make private?":"Make public?",w,w,w,w,w,w,w,w,w,w),t=A.c(v?"Private trees are only visible to the owner and invited collaborators.":"Public trees appear in Family Trees for every NGMY user (view only for others).",w,w,w,w,w,w,w,w,w,w),s=A.bM(!1,B.dF,w,w,!0,w,w,w,new C.e1K(d),w,w),r=A.br(B.bV,w,w,w,w,w,w,w,w,w,w,w)
return A.es(A.a([s,A.bR(A.c(v?"Make private":"Make public",w,w,w,w,w,w,w,w,w,w),w,new C.e1L(d),r)],x.p),w,w,w,t,w,w,w,w,u,w)},
$S:18}
C.e1K.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e1L.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.e1N.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.cOl(this.b)},
$S:0}
C.e1H.prototype={
$1(d){var w=this,v=w.a
if(v.c!=null)v.aVX(w.b,w.c,w.d)},
$S:7}
C.e18.prototype={
$1(d){return d.a===this.a.a.w.a},
$S:z+3}
C.e19.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1q.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
r=A
q=J
w=2
return A.b(C.Ht(t.a.c),$async$$0)
case 2:s=r.nM(q.dM(e,new C.e1o(t)))
if(s!=null&&t.c!=null)t.l(new C.e1p(t,s))
t.a.bU()
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.e1o.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e1p.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1r.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return d.a===w.a},
$S:z+3}
C.e1s.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e1G.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=this.b
v.d=u.cP8(C.hEZ(w),w)},
$S:0}
C.e1n.prototype={
$1(d){var w,v=this.a,u=v.d
u===$&&A.d()
w=v.a.c
return new C.WI(u,w,C.aRy(u,w),new C.e1m(v),null)},
$S:z+37}
C.e1m.prototype={
$1(d){return this.boj(d)},
boj(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
if(s.c==null){w=1
break}s.l(new C.e1l(s,d))
w=3
return A.b(s.uS(),$async$$1)
case 3:case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:552}
C.e1l.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.bfi(this.b)},
$S:0}
C.e1D.prototype={
$1(d){return d.as},
$S:z+1}
C.e1E.prototype={
$1(d){var w=this
return new A.e9(new C.e1C(w.a,w.b,w.c,w.d,w.e),null)},
$S:21}
C.e1C.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c.a,i=j?B.ei:B.c,h=A.p(26),g=A.M(B.bV.j(0.5),B.r,1.5),f=A.r(k,D.bWK,B.f,k,k,new A.q(B.bV.j(0.18),k,k,k,k,k,B.a7),k,42,k,k,k,k,k,42),e=A.c("Tree display settings",k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,18,k,k,B.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),d=l.b,a0=d.d
a0===$&&A.d()
w=x.p
a0=A.E(A.x(A.a([e,A.c(a0.b,k,1,B.a2,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,12.5,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],w),B.B,k,B.e,B.j,0,B.p),1)
f=A.B(A.a([f,B.bb,a0,A.aK(k,k,k,k,A.W(B.cF,j?B.bs:B.br,k,k,k,k),k,k,k,new C.e1w(a1),k,k,k,k,k,k)],w),B.m,k,B.e,B.j,0,k,k)
e=A.c("CHILDREN SHOWN UNDER EACH PARENT",k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,11,k,k,B.u,k,k,!0,k,1,k,k,k,k,k,k),k,k,k)
a0=A.a([],w)
for(v=l.d,u=v.length,t=l.a,s=0;s<v.length;v.length===u||(0,A.H)(v),++s){r=v[s]
q=t.a===r?B.bV:B.bV.j(0.1)
p=new A.aL(20,20)
o=t.a===r
n=new A.az(B.bV,o?2:1,B.r,-1)
m=r===0?"Show all":""+r
o=o?B.c:B.bV
a0.push(A.ay(k,A.db(k,A.c(m,k,k,k,k,k,k,new A.I(!0,o,k,k,k,k,14,B.u,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k,k,B.b4,new A.q(q,k,new A.bE(n,n,n,n),new A.bb(p,p,p,p),k,k,B.o),B.h2,k,k,k,k,B.Hd,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e1x(t,a2,r),k,k,k,k,k,k,!1,B.a3))}a0=A.bY(B.bE,a0,B.bp,k,8,8)
v=t.a
v=v===0?"Every child shows in the tree.":"Only "+v+' children show under a parent. The rest wait in a "+ more" dropdown.'
f=A.a([D.c7t,new A.C(D.bGT,f,k),new A.C(D.bGL,e,k),new A.C(B.te,a0,k),new A.C(O.ao2,A.c(v,k,k,k,k,k,k,A.n(k,k,j?B.bs:B.br,k,k,k,k,k,k,k,k,12.5,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),k)],w)
e=l.e
if(e>0){a0=A.W(A6.aqP,j?B.bs:B.br,k,k,k,20)
v=e===1?"person":"people"
f.push(new A.C(D.bGN,A.B(A.a([a0,B.ar,A.E(A.c(""+e+" hidden "+v,k,k,k,k,k,k,A.n(k,k,j?B.aQ:B.aD,k,k,k,k,k,k,k,k,k,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),1),A.ay5(k,B.bV,k,k,!1,B.y,k,k,k,k,k,k,new C.e1y(d,a2),k,k,k,k,k,k,k,k,d.f)],w),B.m,k,B.e,B.j,0,k,k),k))}f.push(B.ay)
j=A.p(20)
e=A.a([new A.ad(0,B.I,B.ax.j(0.35),B.hT,12)],x.V)
f.push(A.ay(k,A.r(k,A.B(A.a([D.fWb,B.bb,D.bL4,D.bXp],w),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,k,j,e,D.caX,B.o),k,k,k,B.ih,B.bH,k,k,k),B.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.e1z(t,a1),k,k,k,k,k,k,!1,B.a3))
f.push(new A.C(B.z4,A.B(A.a([A.E(A.ec(B.dF,new C.e1A(a1),k),1),B.ar,A.E(A.bR(N.aZy,k,new C.e1B(t,a1),A.br(B.bV,k,k,k,k,k,B.cB,k,k,k,k,k)),1)],w),B.m,k,B.e,B.j,0,k,k),k))
return A.bo(!0,A.r(k,A.cf(A.x(f,B.B,k,B.e,B.O,0,B.p),B.t,k,B.y,k,k,k,k,k,B.ah),B.ap,k,k,new A.q(i,k,g,h,k,k,B.o),k,k,k,B.CA,k,k,k,k),!0,!1,B.ae,!0,!0)},
$S:83}
C.e1w.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1x.prototype={
$0(){return this.b.$1(new C.e1v(this.a,this.c))},
$S:0}
C.e1v.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.e1y.prototype={
$1(d){var w=this.a
w.l(new C.e1t(w,d))
this.b.$1(new C.e1u())},
$S:8}
C.e1t.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e1u.prototype={
$0(){},
$S:0}
C.e1z.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIa(!0,w))
return null},
$S:0}
C.e1A.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e1B.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(new A.aIa(!1,w))
return null},
$S:0}
C.e1F.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cOX(this.b.b)
w.r.a6(0)},
$S:0}
C.e0X.prototype={
$1(d){var w,v,u,t=this.a,s=t.d
s===$&&A.d()
s=C.ajw(s)
w=t.d
t=t.a
v=t.c
u=t.d
return C.hxl(t.e,this.b,null,t.f,t.r,null,s,"Add Member",w,u,v)},
$S:z+18}
C.e0Y.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.f,x.P)
w.push(this.b)
v.d=u.aGq(w)},
$S:0}
C.e1P.prototype={
$1(d){var w=this.a.d
w===$&&A.d()
return new C.aeU(this.b,w,this.c,null)},
$S:z+39}
C.e1J.prototype={
$1(d){var w=null,v=this.a.a,u=v?B.ei:B.c,t=A.p(20),s=A.W(B.lj,B.b3,w,w,w,36),r=A.c("Almost there",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),B.K,w,w),q=this.b,p=q?"To remove a shared family tree from this phone, first create your own family tree in NGMY.":"To remove a shared family tree, you also need an active Family Tree photo pass.",o=x.p
p=A.a([A.c(p,w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,14,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o)
if(this.c&&!q)B.d.u(p,A.a([B.ad,A.c("Photo access lets you upload member photos on trees you create. You can get it from any member profile when adding a photo.",w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,12,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),B.K,w,w)],o))
v=A.x(p,B.m,w,B.e,B.O,0,B.p)
return A.es(A.a([A.bR(D.hcs,w,new C.e1I(d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w))],o),B.bd,w,u,v,w,s,w,new A.bc(t,B.a1),r,w)},
$S:18}
C.e1I.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e0Z.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.e1_.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.e10.prototype={
$1(d){return d.a},
$S:z+8}
C.e11.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=l.d
k===$&&A.d()
w=A.a([],x.u)
for(v=m.b,u=v.length,t=m.c.a,s=m.d,r=0;r<v.length;v.length===u||(0,A.H)(v),++r){q=v[r]
p=q.a
if(p!==t){o=q.d
if(o===t)o=s
n=q.e
if(n===t)n=null
w.push(new C.ia(p,q.b,q.c,o,n,q.f,q.r,q.w,q.x,q.y,q.z,q.Q,q.as,q.at))}}l.d=k.aGq(w)},
$S:0}
C.e15.prototype={
$1(d){var w,v,u,t,s=this.a,r=this.b,q=s.d
q===$&&A.d()
q=C.ajw(q)
w=A.U(q).k("X<1>")
q=A.A(new A.X(q,new C.e13(r),w),w.k("K.E"))
w=s.d
v=s.a
u=v.c
t=v.d
return C.hxl(v.e,null,r,v.f,v.r,new C.e14(s,r),q,"Member Profile",w,t,u)},
$S:z+18}
C.e14.prototype={
$0(){return this.a.abJ(this.b)},
$S:0}
C.e13.prototype={
$1(d){return d.a!==this.a.a},
$S:z+1}
C.e16.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.f
v=A.U(w).k("O<1,ia>")
w=A.A(new A.O(w,new C.e12(this.b),v),v.k("ak.E"))
u.d=t.aGq(w)},
$S:0}
C.e12.prototype={
$1(d){var w=this.a
return d.a===w.a?w:d},
$S:z+41}
C.e1O.prototype={
$0(){var w=this.a
return w.d=w.e.pop()},
$S:0}
C.e1i.prototype={
$1(d){return d.length!==0},
$S:3}
C.e1j.prototype={
$1(d){var w=this
return new A.e9(new C.e1h(w.a,w.b,w.c,w.d),null)},
$S:21}
C.e1h.prototype={
$2(d,e){var w=this,v=null,u=w.b,t=u.a,s=t?B.ei:B.c,r=A.c("Collaborators",v,v,v,v,v,v,A.n(v,v,t?B.aQ:B.aD,v,v,v,v,v,v,v,v,v,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),q=x.p,p=A.a([A.c("Invited users can edit this tree and add members. QR/file recipients stay view-only.",v,v,v,v,v,v,A.n(v,v,t?B.bs:B.br,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),B.ad],q),o=w.c
if(o.length===0)p.push(A.c("No collaborators yet.",v,v,v,v,v,v,A.n(v,v,t?B.bs:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v))
else B.d.u(p,new A.O(o,new C.e1d(u,e,o),A.U(o).k("O<1,w>")))
p.push(B.Q)
u=w.d
p.push(A.aQ(v,B.M,!1,v,!0,B.t,v,A.aR(),u,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(12),B.dA),v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"friend@email.com",v,v,v,v,v,v,v,v,"Invite by email",!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),B.y,!0,v,!0,v,!1,v,B.am,v,v,v,v,v,B.o5,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,B.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,B.a8,v,B.as,v,v,v,v))
p=A.x(p,B.al,v,B.e,B.O,0,B.p)
t=w.a
return A.es(A.a([A.bM(!1,B.dF,v,v,!0,v,v,v,new C.e1e(d),v,v),A.bR(B.LG,v,new C.e1f(t,u,o,e),A.br(B.bV,v,v,v,v,v,v,v,v,v,v,v)),A.bR(D.h_z,v,new C.e1g(t,u,o,d),A.br(B.b3,v,v,v,v,v,v,v,v,v,v,v))],q),v,v,s,new A.a6(360,v,p,v),v,v,v,v,r,v)},
$S:237}
C.e1d.prototype={
$1(d){var w=null
return A.dO(!1,B.ae,w,w,!0,w,w,w,!0,w,w,w,w,w,w,w,w,!1,w,w,w,w,w,w,w,A.c(d,w,w,w,w,w,w,A.n(w,w,this.a.a?B.aQ:B.aD,w,w,w,w,w,w,w,w,w,w,w,B.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,A.aK(w,w,w,w,D.c4u,w,w,w,new C.e1c(this.b,this.c,d),w,w,w,w,w,w),w)},
$S:1985}
C.e1c.prototype={
$0(){return this.a.$1(new C.e1a(this.b,this.c))},
$S:0}
C.e1a.prototype={
$0(){return B.d.U(this.a,this.b)},
$S:0}
C.e1e.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.e1f.prototype={
$0(){var w=this,v=w.b,u=B.a.i(v.a.a.toLowerCase())
if(u.length!==0&&!B.d.q(w.c,u)&&u!==B.a.i(w.a.a.c.toLowerCase())){w.d.$1(new C.e1b(w.c,u))
v.bQ(0,B.cx)}},
$S:0}
C.e1b.prototype={
$0(){return this.a.push(this.b)},
$S:0}
C.e1g.prototype={
$0(){var w=this,v=B.a.i(w.b.a.a.toLowerCase())
if(v.length!==0&&!B.d.q(w.c,v)&&v!==B.a.i(w.a.a.c.toLowerCase()))w.c.push(v)
A.a8(w.d,!1).P(!0)},
$S:0}
C.e1k.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
w.d=v.cPD(this.b,D.uS,C.Hr(v,w.a.c))},
$S:0}
C.e1W.prototype={
$1(d){return d.as},
$S:z+1}
C.e1X.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kI(this.b,w)},
$S:0}
C.e1Y.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
v=C.ivW(v)
return w.Xd(v==null?null:v.a)},
$S:0}
C.e1Z.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.d
k===$&&A.d()
w=l.r
v=C.i6u(k,w,l.f)
u=v.d+32
t=v.e+32
k=v.a
if(k.gck(k)){k=A.aO(1/0,e.a,e.b)
s=A.aO(1/0,e.c,e.d)
l.cwJ(new A.au(u,t),v.gblX(),new A.au(k,s))}k=A.p(22)
s=this.b.a
r=s?D.d51:D.d2R
q=A.M(s?B.dq:D.bmk,B.r,1)
p=A.p(22)
o=A.bS(0,A.b4(m,m,m,new C.bgk(s,m),B.aw),0,0,0)
n=Math.max(e.b,e.d)
return A.r(m,A.bB(p,new A.an(B.a0,m,B.ac,B.t,A.a([o,A.bS(0,A.wp(new A.R(n,n,n,n),new A.a6(u,t,new C.bhh(l.d,v,l.f,w,new C.e1S(l),l.gcgz(),m),m),!1,3,0.2,l.w),0,0,0),A.ao(10,new C.bz5(s,new C.e1T(l,e),new C.e1U(l,e),new C.e1V(l,e,u,t,v),m),m,m,m,10,m,m)],x.p),m),B.ap),B.f,m,m,new A.q(m,m,q,k,m,new A.ab(B.aZ,B.b1,B.x,r,m,m),B.o),m,m,m,Q.an1,m,m,m,m)},
$S:163}
C.e1S.prototype={
$1(d){var w=this.a
w.l(new C.e1Q(w,d))},
$S:2}
C.e1Q.prototype={
$0(){var w=this.a.r,v=this.b
if(w.q(0,v))w.U(0,v)
else w.K(0,v)},
$S:0}
C.e1T.prototype={
$0(){var w=this.b
return this.a.bdr(1.25,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e1U.prototype={
$0(){var w=this.b
return this.a.bdr(0.8,new A.au(A.aO(1/0,w.a,w.b),A.aO(1/0,w.c,w.d)))},
$S:0}
C.e1V.prototype={
$0(){var w=this,v=w.b
return w.a.aVX(new A.au(A.aO(1/0,v.a,v.b),A.aO(1/0,v.c,v.d)),new A.au(w.c,w.d),w.e.gblX())},
$S:0}
C.e2_.prototype={
$0(){var w=this.a
return w.l(new C.e1R(w))},
$S:0}
C.e1R.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.e17.prototype={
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
C.diU.prototype={
$1(d){var w=null,v=d.b,u=v.a,t=v.b
v=this.a
return A.ao(w,new C.bl6(u,C.hJq(v.c,u),new C.diT(v,u),w),w,w,t.a-42,w,t.b,w)},
$S:z+42}
C.diT.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
C.diV.prototype={
$1(d){var w=null,v=d.b,u=this.a
return A.ao(w,new C.bom(d.d,d.c,u.f.q(0,d.a),new C.diS(u,d),u.w,w),w,w,v.a-42,w,v.b,w)},
$S:z+43}
C.diS.prototype={
$0(){return this.a.r.$1(this.b.a)},
$S:0}
C.fIf.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nM(new A.cR(new A.X(v,new C.fIg(d),w.k("X<1>")),new C.fIh(),w.k("cR<1,m>")))},
$S:z+19}
C.fIg.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fIh.prototype={
$1(d){return d.a},
$S:z+8}
C.fId.prototype={
$1(d){return d.d===this.a.a&&d.a!==this.b},
$S:z+1}
C.fIe.prototype={
$1(d){return d.b},
$S:z+8}
C.fIk.prototype={
$1(d){var w,v=d.e
if(this.a.am(0,v))return v
v=this.b
w=A.U(v)
return A.nM(new A.cR(new A.X(v,new C.fIl(d),w.k("X<1>")),new C.fIm(),w.k("cR<1,m>")))},
$S:z+19}
C.fIl.prototype={
$1(d){return d.e===this.a.a},
$S:z+1}
C.fIm.prototype={
$1(d){return d.a},
$S:z+8}
C.fIi.prototype={
$1(d){var w,v=A.ey([d.a],x.N),u=this.a,t=d,s=0
for(;;){w=t.d
if(!(w!=null&&u.am(0,w)&&v.K(0,w)))break
w=u.h(0,w)
w.toString;++s
t=w}return s},
$S:z+45}
C.fIj.prototype={
$1(d){return this.a.h(0,d.a)===this.b},
$S:z+1}
C.diX.prototype={
$0(){return this.a},
$S:z+46}
C.djd.prototype={
$1(d){return d!=null&&d.length!==0&&this.a.am(0,d)},
$S:475}
C.dj5.prototype={
$2(d,e){var w=this.a.bX(0,d,new C.dj6()),v=J.a2(w)
if(!v.q(w,e))v.K(w,e)},
$S:111}
C.dj6.prototype={
$0(){return A.a([],x.s)},
$S:763}
C.dj4.prototype={
$2(d,e){var w=this.a.h(0,d)
w=w==null?null:J.er(w,e)
return w===!0},
$S:262}
C.diY.prototype={
$0(){return A.a([],x.u)},
$S:z+16}
C.dj3.prototype={
$1(d){var w=d.d
return this.a.$1(w)&&w!==d.a},
$S:z+1}
C.dj2.prototype={
$2(d,e){var w,v,u,t,s=this
if(!e.K(0,d))return 0
w=s.a
v=w.h(0,d)
v=J.aJ(v==null?D.DV:v)
u=1
while(v.A())u+=s.$2(v.gN(v).a,e)
v=s.b.h(0,d)
v=J.aJ(v==null?B.M:v)
while(v.A()){t=v.gN(v)
if(e.q(0,t))continue
e.K(0,t)
t=w.h(0,t)
t=J.aJ(t==null?D.DV:t)
while(t.A())u+=s.$2(t.gN(t).a,e)}return u},
$S:1988}
C.diZ.prototype={
$1(d){return!this.a.$1(d)},
$S:z+1}
C.dj7.prototype={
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
t=J.aJ(t==null?D.DV:t)
while(t.A()){r=t.gN(t)
if(r.a!==a9&&!B.d.aS(w,new C.dj8(r)))w.push(r)}}B.d.bq(w,new C.dj9(a8))
B.d.b_(w,new C.dja())
q=C.i6t(a7.r,v,w,a7.w)
p=u?95:42
o=A.a([],x.d4)
n=A.a([],x.eU)
for(w=q.c,v=w.length,u=b0+1,m=0;m<w.length;w.length===v||(0,A.H)(w),++m){t=w[m].a
if(a8.q(0,t))continue
o.push(t)
n.push(a7.$2(t,u))}if(q.a){o.push(null)
n.push(A.a([D.f7V],x.G))}a8=A.a([],x.s)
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
C.dj8.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.dj9.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
C.dja.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.djb.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b
if(m.length!==0){for(w=J.a2(n),v=o.c,u=-1/0,t=0;t<w.gI(n);++t){s=v.h(0,e+t)
if(s==null)continue
u=Math.max(u,s+88-w.h(n,t).a)}if(u===-1/0)u=new A.ba(v,A.a0(v).k("ba<2>")).cL(0,0,B.oe)+88-w.gH(n).a}else u=0
for(w=J.a2(n),v=o.c,t=0;t<w.gI(n);++t){r=w.h(n,t)
q=e+t
p=v.h(0,q)
if(p==null)p=-1/0
v.n(0,q,Math.max(p,u+r.b))}m.push(d)
o.d.n(0,d,u)},
$S:1990}
C.djc.prototype={
$1(d){return 16+d*156},
$S:152}
C.diW.prototype={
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
$S:197}
C.dj_.prototype={
$2(d,e){var w=this.b,v=w.h(0,d).b
w=w.h(0,e).b
this.a.push(new C.aLk(new A.k(v.a,v.b+28),new A.k(w.a,w.b+28),!0,null))},
$S:111}
C.dj0.prototype={
$1(d){return d.a===this.a},
$S:z+47}
C.dj1.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:764}
C.dje.prototype={
$2(d,e){return B.h.aQ(d.a,e.a)},
$S:764}
C.djf.prototype={
$1(d){return Math.abs(d.a-this.a.a)<0.5},
$S:469}
C.djg.prototype={
$1(d){return Math.abs(d.a-this.a.a)},
$S:162}
C.djh.prototype={
$1(d){return d>=0.5},
$S:123}
C.fn1.prototype={
$3(d,e,f){var w=null,v=A.p(10)
return A.fP(A.aM(!1,v,!0,new A.a6(38,38,A.W(d,this.a.c?B.c:B.cq,w,w,w,20),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),w,e,w,w,w)},
$S:1992}
C.eXG.prototype={
$1(d){var w=null,v=A.p(8),u=B.bV.j(0.12),t=A.p(8)
return new A.C(B.kr,A.aM(!1,v,!0,A.r(w,A.c("#"+d.Q+" "+d.b,w,4,w,w,w,w,D.fM0,B.K,w,w),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.a1V,w,w,1/0),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.eXF(this.a,d),w,w,w,w,w,w,w),w)},
$S:z+48}
C.eXF.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.dxj.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dxi.prototype={
$1(d){var w=null,v=A.p(18),u=this.a
u=A.c("Delete "+(u.length===0?"this member":u)+"?",w,w,w,w,w,w,B.n8,B.K,w,w)
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new C.dxg(d),w,w),A.bM(!1,A.c("Delete",w,w,w,w,w,w,A.n(w,w,B.mO,w,w,w,w,w,w,w,w,w,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,!0,w,w,w,new C.dxh(d),w,w)],x.p),B.bd,B.CB,w,u,D.bHM,w,D.bJH,new A.bc(v,B.a1),w,w)},
$S:18}
C.dxg.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.dxh.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.dxs.prototype={
$1(d){var w=this.a.a.d
w=w==null?null:w.a
return d.a!==w},
$S:z+1}
C.dxt.prototype={
$1(d){var w=this.a
return w.l(new C.dxr(w,d))},
$S:z+49}
C.dxr.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.dxu.prototype={
$1(d){var w=null
return A.qW(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dxx.prototype={
$1(d){var w=this.a
return w.l(new C.dxq(w,d))},
$S:36}
C.dxq.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.dxw.prototype={
$1(d){var w=null
return A.qW(A.c(d.b,w,w,w,w,w,w,w,w,w,w),d.a,x.T)},
$S:z+20}
C.dxy.prototype={
$1(d){var w=this.a
return w.l(new C.dxp(w,d))},
$S:36}
C.dxp.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dxz.prototype={
$0(){var w=this.a
return w.l(new C.dxo(w))},
$S:0}
C.dxo.prototype={
$0(){var w=this.a
return w.at=Math.max(1,w.at-1)},
$S:0}
C.dxA.prototype={
$0(){var w=this.a
return w.l(new C.dxn(w))},
$S:0}
C.dxn.prototype={
$0(){return++this.a.at},
$S:0}
C.dxB.prototype={
$0(){var w=this.a
return w.l(new C.dxm(w))},
$S:0}
C.dxm.prototype={
$0(){return--this.a.ax},
$S:0}
C.dxC.prototype={
$0(){var w=this.a
return w.l(new C.dxl(w))},
$S:0}
C.dxl.prototype={
$0(){return++this.a.ax},
$S:0}
C.dxD.prototype={
$1(d){var w=this.a
return w.l(new C.dxk(w,d))},
$S:8}
C.dxk.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dxv.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dxE.prototype={
$3(d,e,f){var w,v,u,t,s,r=null,q=this.a,p=q.d===d,o=A.p(12)
if(p)w=B.bV.j(0.18)
else w=q.c.a?B.ei:B.c
v=A.p(12)
if(p)u=B.bV
else u=(q.c.a?B.eq:B.bO).j(0.85)
u=A.M(u,B.r,p?1.5:1)
if(p)t=B.bV
else t=q.c.a?B.bs:B.br
t=A.W(f,t,r,r,r,18)
if(p)s=B.bV
else s=q.c.a?B.bs:B.br
return A.E(A.aI(!1,B.a4,!0,r,A.aM(!1,o,!0,A.db(r,A.x(A.a([t,B.at,A.c(e,r,r,r,r,r,r,A.n(r,r,s,r,r,r,r,r,r,r,r,11,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.m,r,B.e,B.j,0,B.p),r,r,B.b4,new A.q(w,r,u,v,r,r,B.o),B.eQ,r,r,r,r,B.jt,r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.dxF(q,d),r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj),1)},
$S:z+51}
C.dxF.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.dxO.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cg2.prototype={
$2(d,e){return new A.bt(B.a.i(J.l(d).toLowerCase()),J.l(e),x.fK)},
$S:94}
C.cg9.prototype={
$1(d){return d.aj()},
$S:z+5}
C.cga.prototype={
$2(d,e){var w=J.b8(e,new C.cg8(),x.a)
w=A.A(w,w.$ti.k("ak.E"))
return new A.bt(d,w,x.d2)},
$S:z+53}
C.cg8.prototype={
$1(d){return d.aj()},
$S:z+12}
C.cg4.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.cg5.prototype={
$1(d){return d.a.length!==0},
$S:z+3}
C.cg6.prototype={
$1(d){return C.hoa(A.a4(d,x.N,x.z))},
$S:z+11}
C.cg7.prototype={
$1(d){return d.a.length!==0},
$S:z+4}
C.cge.prototype={
$1(d){return new A.aIm(d.f.length,d.a,d.b)},
$S:z+55}
C.cgf.prototype={
$2(d,e){return B.a.aQ(d.c,e.c)},
$S:709}
C.cgb.prototype={
$1(d){return d.a===B.a.i(this.a)},
$S:z+3}
C.cgc.prototype={
$1(d){return d.cOy(C.Hr(d,this.a))},
$S:z+85}
C.e28.prototype={
$1(d){return C.uy(d,this.a.a.c)},
$S:z+3}
C.e29.prototype={
$0(){var w=this.a
w.d=this.b
w.e=this.c},
$S:0}
C.e2d.prototype={
$0(){var w=this.a
w.r=!0
w.f=this.b},
$S:0}
C.e2e.prototype={
$0(){var w=this.a
w.r=!1
w.f=null},
$S:0}
C.e25.prototype={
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
C.e26.prototype={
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
C.e27.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
n=o.a
m=n.c
w=7
return A.b(C.WL(n.d,m,n.e,r.b),$async$$0)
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
C.e2c.prototype={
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
return A.b(A.a8(r,!1).cf(A.ek(new C.e2b(s,p),!0,null,x.H)),$async$$0)
case 4:s=s.a
w=5
return A.b(M.r7(s.c,s.e),$async$$0)
case 5:case 1:return A.h(u,v)}})
return A.i($async$$0,v)},
$S:1}
C.e2b.prototype={
$1(d){var w=this.b
return new C.a13(this.a.a.c,w.b,w.a,w.c,null)},
$S:z+57}
C.e2a.prototype={
$1(d){return D.hQv},
$S:z+58}
C.e2g.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2h.prototype={
$1(d){var w=this.a
w=w.r?null:new C.e2f(w,d)
return new A.C(B.d7,new C.bhl(this.b,d.c,d.a,w,null),null)},
$S:1993}
C.e2f.prototype={
$0(){return this.a.YZ(this.b.b)},
$S:0}
C.e20.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.e21.prototype={
$0(){return this.a.d=!0},
$S:0}
C.e22.prototype={
$0(){return this.a.e=!0},
$S:0}
C.e23.prototype={
$0(){return this.a.d=!1},
$S:0}
C.e24.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.e2i.prototype={
$1(d){var w,v,u,t,s,r=this.a
if(r.e)return
for(w=d.a,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u){t=w[u].z
s=t==null?null:B.a.i(t)
if(s==null||s.length===0)continue
if(!B.a.Y(s,"NGMYFTSYNC2"))t=!A.ds(s,"ngmyFamilyTreeSync",0)
else t=!1
if(t)continue
r.e=!0
A.a8(this.b,!1).P(s)
return}},
$S:270}
C.dOu.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+59}
C.dOv.prototype={
$0(){return B.d.gH(D.a7c)},
$S:z+60}
C.dOw.prototype={
$2(d,e){var w=null,v=this.a,u=v.a.c,t=v.d
t===$&&A.d()
t=t.x
t===$&&A.d()
v=v.e
v===$&&A.d()
v=v.x
v===$&&A.d()
return A.b4(A.at(A.W(this.b.d,B.c.j(0.95),w,w,D.dcz,44),w,w,w),w,w,new C.bma(u,t,v,w),B.aw)},
$S:57}
C.h_G.prototype={
$1(d){return A.pA(new C.h_F(this.a,d),!1,0.72,0.92,0.45,!1,null)},
$S:146}
C.h_F.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a,q=r?B.ei:B.c,p=A.a([new A.ad(0,B.I,B.w.j(r?0.35:0.08),B.tI,24)],x.V),o=r?B.eq:B.bO
o=A.r(t,t,B.f,t,t,new A.q(o,t,t,A.p(99),t,t,B.o),t,4,t,t,t,t,t,40)
w=A.a([B.b3.j(0.25),B.bV.j(0.18)],x.O)
w=A.r(t,D.bZN,B.f,t,t,new A.q(t,t,t,A.p(12),t,new A.ab(B.a5,B.a9,B.x,w,t,t),B.o),t,40,t,t,t,t,t,40)
v=A.c("Choose a theme",t,t,t,t,t,t,A.n(t,t,r?B.aQ:B.aD,t,t,t,t,t,t,t,t,17,t,t,B.u,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
return A.r(t,A.x(A.a([B.Y,o,new A.C(E.ao7,A.B(A.a([w,B.bb,A.E(A.x(A.a([v,A.c("Animated thumbnails for construction, grocery, and more.",t,t,t,t,t,t,A.n(t,t,r?B.bs:B.br,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.j,0,B.p),1)],u),B.m,t,B.e,B.j,0,t,t),t),A.E(A.jg(!0,t,e,B.y,D.fyK,new C.h_E(this.b,s),20,B.anB,t,B.ah,!1),1)],u),B.m,t,B.e,B.j,0,B.p),B.f,t,t,new A.q(q,t,t,B.lx,p,t,B.o),t,t,t,t,t,t,t,t)},
$S:125}
C.h_E.prototype={
$2(d,e){var w=null,v=D.a7c[e],u=A.p(16),t=A.p(16),s=this.b.a,r=A.M(s?B.eq:B.bO,B.r,1),q=A.a([new A.ad(0,B.I,B.w.j(s?0.35:0.08),B.eH,8)],x.V),p=A.p(15),o=A.E(new C.a7W(v.a,!0,w),1),n=s?B.jQ:B.jS,m=A.c(v.b,w,1,B.a2,w,w,w,A.n(w,w,s?B.aQ:B.aD,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),l=x.p
return A.aI(!1,B.a4,!0,w,A.aM(!1,u,!0,A.eM(A.bB(p,A.x(A.a([o,A.r(w,A.x(A.a([m,A.c(v.c,w,1,B.a2,w,w,w,A.n(w,w,s?B.bs:B.br,w,w,w,w,w,w,w,w,10,w,w,B.a6,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],l),B.B,w,B.e,B.j,0,B.p),B.f,n,w,w,w,w,w,w,B.ju,w,w,w)],l),B.al,w,B.e,B.j,0,B.p),B.ap),w,new A.q(w,w,r,t,q,w,B.o),w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.h_D(this.a,v),w,w,w,w,w,w,w),B.f,B.L,0,w,w,w,w,w,B.aj)},
$S:87}
C.h_D.prototype={
$0(){A.a8(this.a,!1).P("ngmy:thumb:"+this.b.a)
return null},
$S:0}
C.cpq.prototype={
$0(){return this.a.ahZ(this.b)},
$S:0}
C.h_3.prototype={
$1(d){return D.hL6},
$S:z+61}
C.h6x.prototype={
$1(d){var w=this
return new C.a2R(w.a,w.b,w.c,w.d,null)},
$S:z+62}
C.h_7.prototype={
$1(d){return new C.a_H(this.a,null)},
$S:z+63}
C.h_6.prototype={
$1(d){return D.hM8},
$S:z+64}
C.daq.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dar.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.dap(w,d))},
$S:36}
C.dap.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.das.prototype={
$1(d){return this.a.Lv()},
$S:2}
C.dat.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dam.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.dan.prototype={
$1(d){return this.a.Lv()},
$S:2}
C.dao.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cHG.prototype={
$0(){},
$S:0}
C.cHM.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.cHN.prototype={
$0(){return this.a.aRh(-1)},
$S:0}
C.cHO.prototype={
$1(d){return this.a.l(new C.cHL())},
$S:2}
C.cHL.prototype={
$0(){},
$S:0}
C.cHP.prototype={
$0(){return this.a.aRh(1)},
$S:0}
C.cHQ.prototype={
$1(d){return this.a.l(new C.cHK())},
$S:2}
C.cHK.prototype={
$0(){},
$S:0}
C.cHR.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.w===d,r=d==="other"?"Other":d
r=A.c(r,u,u,u,u,u,u,A.n(u,u,u,u,u,u,u,u,u,u,u,11,u,u,B.P,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)
w=B.b3.j(0.2)
if(s)v=B.b3
else v=this.b.a?B.eq:B.bO
return A.uZ(u,u,B.b5,r,u,new C.cHJ(t,d),B.wP,s,w,u,new A.az(v,1,B.r,-1),B.cu)},
$S:1994}
C.cHJ.prototype={
$1(d){var w=this.a
return w.l(new C.cHH(w,this.b))},
$S:8}
C.cHH.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cHS.prototype={
$1(d){return this.a.l(new C.cHI())},
$S:2}
C.cHI.prototype={
$0(){},
$S:0}
C.cHT.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fmx.prototype={
$1(d){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length!==0)A.a8(this.b,!1).P(w)},
$S:2}
C.fmy.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.fmz.prototype={
$0(){var w,v=this.a.d
v===$&&A.d()
w=B.a.i(v.a.a)
if(w.length===0)return
A.a8(this.b,!1).P(w)},
$S:0}
C.fmv.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=q.a
v=w.d
u=w.f
t=q.gbDa()
w=w.e
s=A.p(B.n.D(v-1,0,v))
return A.b4(new A.C(D.bJG,new A.dS(A.r(r,q.a.c,B.f,r,r,new A.q(r,r,r,s,r,r,B.o),r,r,r,r,w,r,r,r),r),r),new C.byV(p,v,this.b.a,u,t,r),r,r,B.aw)},
$S:57}
C.fmw.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.d()
p=p.x
p===$&&A.d()
w=B.dN.aw(0,p)
p=A.p(12)
q=q.a.c
v=A.p(12)
u=A.p(12)
t=w*2.4
s=A.ap(B.b3,B.bV,w)
s.toString
s=A.a([B.b5,s,B.b3],x.O)
return A.aI(!1,B.a4,!0,p,A.aM(!1,v,!0,A.eM(D.eFo,r,new A.q(r,r,A.M(B.c.j(0.4),B.r,1.5),u,r,new A.ab(new A.dn(-1.2+t,-0.5),new A.dn(1.2-t,0.8),B.x,s,r,r),B.o),r,r,r),r,!0,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r),B.f,B.L,0,r,r,r,r,r,B.aj)},
$S:140}
C.fYk.prototype={
$1(d){return A.v(d.h(0,1))+","},
$S:61}
C.eUQ.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eUH.prototype={
$0(){return this.a.e=!0},
$S:0}
C.eUI.prototype={
$0(){return this.a.e=!1},
$S:0}
C.eUO.prototype={
$1(d){var w={},v=this.a.d
v===$&&A.d()
w.a=v.c
return new A.e9(new C.eUN(w,this.b),null)},
$S:21}
C.eUN.prototype={
$2(d,e){var w=null,v=this.b.a,u=v?B.ei:B.c,t=A.p(20),s=A.c("Project thumbnail",w,w,w,w,w,w,A.n(w,w,v?B.aQ:B.aD,w,w,w,w,w,w,w,w,17,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),r=this.a,q=x.p
return A.eW(w,u,new A.C(B.anZ,A.x(A.a([s,B.ak,A.c("Tap circle for themes \xb7 tap frame for gallery",w,w,w,w,w,w,A.n(w,w,v?B.bs:B.br,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ad,C.huc(new C.eUK(r,e),r.a),B.ay,A.B(A.a([A.E(A.ec(B.dF,new C.eUL(d),w),1),B.ar,A.E(A.bR(B.WW,w,new C.eUM(r,d),A.br(B.b3,w,w,w,w,w,w,w,w,w,w,w)),1)],q),B.m,w,B.e,B.j,0,w,w)],q),B.al,w,B.e,B.O,0,B.p),w),w,w,w,w,w,B.dg,w,new A.bc(t,B.a1),w)},
$S:103}
C.eUK.prototype={
$1(d){return this.b.$1(new C.eUJ(this.a,d))},
$S:36}
C.eUJ.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eUL.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eUM.prototype={
$0(){var w=this.a.a
A.a8(this.b,!1).P(w)
return null},
$S:0}
C.eUP.prototype={
$0(){var w=this.a,v=w.d
v===$&&A.d()
return w.d=v.U8(this.b)},
$S:0}
C.eUC.prototype={
$0(){var w,v=this.a,u=v.d
u===$&&A.d()
w=A.A(u.d,x.Q)
w.push(this.b)
v.d=u.bfo(w)},
$S:0}
C.eUG.prototype={
$1(d){return this.boH(d)},
boH(d){var w=0,v=A.j(x.H),u,t=this,s
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(C.Mn(s.a.c,d),$async$$1)
case 3:s=s.c
if(s.e==null){w=1
break}A.kI(s,d)
case 1:return A.h(u,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eUF.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&A.d()
w=t.d
v=A.U(w).k("X<1>")
w=A.A(new A.X(w,new C.eUE(this.b),v),v.k("K.E"))
u.d=t.bfo(w)},
$S:0}
C.eUE.prototype={
$1(d){return d.a!==this.a.a},
$S:z+22}
C.eUR.prototype={
$0(){var w=this.a.d
w===$&&A.d()
return A.kI(this.b,w)},
$S:0}
C.eUS.prototype={
$1(d){return this.a.bHf(d,this.b)},
$S:z+67}
C.eUD.prototype={
$0(){return this.a.abI(this.b)},
$S:0}
C.h6k.prototype={
$1(d){return new C.afa(this.a,this.b,this.c,null)},
$S:z+68}
C.eUU.prototype={
$0(){return this.a.a10(this.b)},
$S:0}
C.eUV.prototype={
$0(){return this.a.Ry(this.b)},
$S:0}
C.eUW.prototype={
$0(){return this.a.FD(this.b)},
$S:0}
C.eUX.prototype={
$0(){return this.a.a11(this.b)},
$S:0}
C.eUT.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eUx.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eUy.prototype={
$0(){return this.a.e="Could not create QR. Check your connection and try again."},
$S:0}
C.eUz.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
C.eUB.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.d.qI(),$async$$0)
case 2:if(t.c!=null)t.l(new C.eUA(t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eUA.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.eVj.prototype={
$2(d,e){return d+e.gyh()},
$S:z+71}
C.eVf.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eVg.prototype={
$0(){return this.a.f=!1},
$S:0}
C.eV0.prototype={
$1(d){var w,v=null,u=this.a.a,t=u?B.ei:B.c,s=A.p(24),r=A.r(v,D.c_e,B.f,v,v,new A.q(B.aA.j(u?0.18:0.08),v,A.M(B.aA.j(0.28),B.r,1),v,v,v,B.a7),v,64,v,v,v,v,v,64),q=A.c("Clear all projects?",v,v,v,v,v,v,A.n(v,v,u?B.aQ:B.aD,v,v,v,v,v,v,v,v,18,v,v,B.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),p=A.c("This permanently removes every worksheet project on this device. This cannot be undone.",v,v,v,v,v,v,A.n(v,v,u?B.bs:B.br,v,v,v,v,v,v,v,v,13,v,v,v,v,1.4,!0,v,v,v,v,v,v,v,v),B.K,v,v),o=u?B.aQ:B.aD
u=u?B.eq:B.bO
w=x.p
return A.eW(v,t,new A.C(B.Hp,A.x(A.a([r,B.aO,q,B.Q,p,B.dr,A.B(A.a([A.E(A.ec(B.qd,new C.eUZ(d),A.dq(v,v,v,v,v,v,v,v,v,o,v,v,B.fl,v,new A.bc(A.p(14),B.a1),new A.az(u,1,B.r,-1),v,v,v,v)),1),B.ar,A.E(A.bR(D.hg9,v,new C.eV_(d),A.br(B.aA,v,v,v,v,v,B.fl,v,new A.bc(A.p(14),B.a1),v,v,v)),1)],w),B.m,v,B.e,B.j,0,v,v)],w),B.m,v,B.e,B.O,0,B.p),v),v,v,v,v,v,B.dg,v,new A.bc(s,B.a1),v)},
$S:46}
C.eUZ.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
C.eV_.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
C.eV9.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=l.a,j=k?B.ei:B.c,i=A.p(28),h=A.a([new A.ad(0,B.I,B.w.j(k?0.35:0.08),B.fP,28)],x.V),g=k?D.dkC:Aw.a6q,f=x.p
g=A.r(m,A.x(A.a([A.r(m,m,B.f,m,m,new A.q(B.c.j(0.45),m,m,A.p(99),m,m,B.o),m,4,m,m,m,m,m,40),B.ay,D.frV,B.at,new A.bJ(B.a5,m,m,A.c("Move worksheet projects between phones",m,m,m,m,m,m,A.n(m,m,B.c.j(0.82),m,m,m,m,m,m,m,m,12,m,m,B.cE,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m)],f),B.m,m,B.e,B.j,0,B.p),B.f,m,m,new A.q(m,m,m,m,m,new A.ab(B.aC,B.aG,B.x,g,m,m),B.o),m,m,m,m,E.ao5,m,m,1/0)
w=A.c("IMPORT PROJECT",m,m,m,m,m,m,A.n(m,m,k?B.bs:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
v=this.a
u=A.B(A.a([A.E(v.b8s(B.b2,B.jB,new C.eV6(v,d),l,"Camera import","Scan QR"),1),B.ar,A.E(v.b8s(B.cD,S.zO,new C.eV7(v,d),l,".json backup","Upload file"),1)],f),B.m,m,B.e,B.j,0,m,m)
t=A.c("DANGER ZONE",m,m,m,m,m,m,A.n(m,m,k?B.bs:B.br,m,m,m,m,m,m,m,m,11,m,m,B.F,m,m,!0,m,1.1,m,m,m,m,m,m),m,m,m)
s=A.p(16)
r=B.aA.j(k?0.14:0.06)
q=A.p(16)
p=A.M(B.aA.j(0.28),B.r,1)
o=A.r(m,D.bZz,B.f,m,m,new A.q(B.aA.j(0.12),m,m,A.p(12),m,m,B.o),m,m,m,m,B.bX,m,m,m)
n=A.c("Clear all projects",m,m,m,m,m,m,A.n(m,m,k?B.aQ:B.aD,m,m,m,m,m,m,m,m,m,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
n=A.E(A.x(A.a([n,A.c("Remove every project on this device",m,m,m,m,m,m,A.n(m,m,k?B.bs:B.br,m,m,m,m,m,m,m,m,12,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],f),B.B,m,B.e,B.j,0,B.p),1)
return A.bo(!0,new A.C(B.wK,A.r(m,A.x(A.a([g,new A.C(B.ao_,A.x(A.a([w,B.Y,u,B.bI,t,B.Y,A.aI(!1,B.a4,!0,m,A.aM(!1,s,!0,A.r(m,A.B(A.a([o,B.bb,n,A.W(B.eS,k?B.bs:B.br,m,m,m,m)],f),B.m,m,B.e,B.j,0,m,m),B.f,m,m,new A.q(r,m,p,q,m,m,B.o),m,m,m,m,B.bH,m,m,1/0),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.eV8(v,d,l),m,m,m,m,m,m,m),B.f,B.L,0,m,m,m,m,m,B.aj)],f),B.B,m,B.e,B.j,0,B.p),m)],f),B.m,m,B.e,B.O,0,B.p),B.ap,m,m,new A.q(j,m,m,i,h,m,B.o),m,m,m,m,m,m,m,m),m),!0,!1,B.ae,!0,!0)},
$S:26}
C.eV6.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("scan"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eV7.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.wz("file"),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eV8.prototype={
$0(){var w=0,v=A.j(x.H),u=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(u.a.P8(u.c),$async$$0)
case 2:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eV4.prototype={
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
return A.bo(!0,new A.C(B.wK,A.r(q,A.x(A.a([B.Y,k,new A.C(D.anX,A.B(A.a([u,B.bb,A.E(A.x(A.a([w,A.c(""+t+" items \xb7 "+v,q,q,q,q,q,q,A.n(q,q,o?B.bs:B.br,q,q,q,q,q,q,q,q,12,q,q,B.a6,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],s),B.B,q,B.e,B.j,0,B.p),1)],s),B.m,q,B.e,B.j,0,q,q),q),B.Cs,r.cqO(B.va,B.b3,new C.eV2(d),p,"QR code or backup file","Transfer project"),r.b5s(!0,B.ex,B.aA,new C.eV3(d),p,"Remove from this device","Delete project"),B.Y],s),B.m,q,B.e,B.O,0,B.p),B.f,q,q,new A.q(n,q,q,m,l,q,B.o),q,q,q,q,q,q,q,q),q),!0,!1,B.ae,!0,!0)},
$S:26}
C.eV2.prototype={
$0(){A.a8(this.a,!1).P("transfer")
return null},
$S:0}
C.eV3.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
C.eV5.prototype={
$1(d){return this.boI(d)},
boI(d){var w=0,v=A.j(x.H),u=this,t
var $async$$1=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(C.Mn(t.a.c,d),$async$$1)
case 2:w=3
return A.b(t.wO(),$async$$1)
case 3:return A.h(null,v)}})
return A.i($async$$1,v)},
$S:z+21}
C.eVm.prototype={
$0(){var w=this.a
w.a.bU()
w.l(new C.eVl(w))},
$S:0}
C.eVl.prototype={
$0(){return this.a.r++},
$S:0}
C.eVn.prototype={
$0(){var w=this.a
return w.l(new C.eVk(w))},
$S:0}
C.eVk.prototype={
$0(){return this.a.r++},
$S:0}
C.eUY.prototype={
$0(){var w=this.a.c
w.toString
return A.kI(w,null)},
$S:0}
C.eV1.prototype={
$0(){return this.a.ck5(this.b)},
$S:0}
C.eVi.prototype={
$0(){var w=this.a
return w.l(new C.eVh(w,this.b))},
$S:0}
C.eVh.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.eVc.prototype={
$0(){return this.a.wz("scan")},
$S:0}
C.eVd.prototype={
$0(){return this.a.wz("file")},
$S:0}
C.eVe.prototype={
$1(d){return this.a.cqP(d,this.b)},
$S:z+72}
C.eVb.prototype={
$0(){return this.a.FG(this.b)},
$S:0}
C.eVa.prototype={
$0(){return this.a.a1v(this.b,this.c)},
$S:0}
C.cH1.prototype={
$2(d,e){return d+e.c*e.d},
$S:z+73}
C.cH0.prototype={
$1(d){return d.aj()},
$S:z+74}
C.cGZ.prototype={
$1(d){return C.hPI(A.a4(d,x.N,x.z))},
$S:z+75}
C.cH_.prototype={
$1(d){return d.a.length!==0},
$S:z+22}
C.fH8.prototype={
$1(d){return d.y===D.kT},
$S:z+3}
C.h76.prototype={
$1(d){return C.aRy(d,this.a)},
$S:z+3}
C.fEy.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.bTA.prototype={
$1(d){return!d.as},
$S:z+1}
C.bTz.prototype={
$1(d){return d.aj()},
$S:z+23}
C.bTw.prototype={
$1(d){return C.hoc(A.a4(d,x.N,x.z))},
$S:z+24}
C.bTx.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.bTy.prototype={
$1(d){return J.l(d)},
$S:14}
C.fuE.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.fpZ.prototype={
$1(d){return C.hdE(A.a4(d,x.N,x.z))},
$S:z+79}
C.fq_.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+10}
C.fq0.prototype={
$2(d,e){return e.e.aQ(0,d.e)},
$S:z+25}
C.fZS.prototype={
$1(d){return J.l(d)},
$S:14}
C.fZT.prototype={
$1(d){return d.a},
$S:z+81}
C.fZU.prototype={
$1(d){return d.length!==0},
$S:3}
C.fZV.prototype={
$1(d){return B.d.q(this.a,d.a)},
$S:z+10}
C.fZW.prototype={
$1(d){return d.U8(null).aj()},
$S:z+82}
C.h74.prototype={
$1(d){return d.a===this.a.a},
$S:z+10}
C.fHC.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.fLc.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.fLd.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fLe.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fLf.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fLg.prototype={
$1(d){return C.uy(d,this.a)},
$S:z+3}
C.fZE.prototype={
$1(d){return C.uy(d,this.a)},
$S:z+3}
C.h7_.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.h70.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.h71.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fHj.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.fHk.prototype={
$1(d){return d.a===this.a},
$S:z+3}
C.h7a.prototype={
$1(d){return!d.as},
$S:z+1}
C.fGO.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.fGP.prototype={
$1(d){var w,v=this.a
if(d.d!==v)return!1
w=this.b
if(w!=null)if(w.e===d.a||d.e===v)return!1
return!0},
$S:z+1}
C.fGQ.prototype={
$2(d,e){return B.n.aQ(d.Q,e.Q)},
$S:z+7}
C.h6y.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
C.fM3.prototype={
$1(d){return d.Q},
$S:z+15}
C.fZx.prototype={
$1(d){var w=d.d
return w==null||w.length===0},
$S:z+1}
C.fL9.prototype={
$1(d){return C.amQ(A.a4(d,x.N,x.z))},
$S:z+9}
C.fLa.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fLb.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fZs.prototype={
$1(d){return d.a===this.a.a},
$S:z+3}
C.fqG.prototype={
$1(d){return d.length!==0},
$S:3}
C.fqH.prototype={
$1(d){return C.hoc(A.a4(d,x.N,x.z))},
$S:z+24}
C.fqI.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.fqJ.prototype={
$1(d){return B.a.i(J.l(d).toLowerCase())},
$S:14}
C.fqK.prototype={
$1(d){return d.length!==0},
$S:3}
C.fqY.prototype={
$2(d,e){return d.f_(new C.fqZ(e))},
$S:1995}
C.fqZ.prototype={
$1(d){$.am.$1("[family_trees] "+this.a+" fetch: "+A.v(d))
return B.cb},
$S:1996}
C.fqV.prototype={
$1(d){return C.ibu(d,this.a)},
$S:z+84}
C.fqW.prototype={
$1(d){return d.a.length!==0&&d.b.length!==0},
$S:z+3}
C.fqX.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fvp.prototype={
$1(d){return d.a},
$S:z+56}
C.fvq.prototype={
$1(d){return d.length!==0},
$S:3}
C.fvr.prototype={
$2(d,e){return e.r.aQ(0,d.r)},
$S:z+6}
C.fyo.prototype={
$1(d){return d.aj()},
$S:z+5}
C.fDL.prototype={
$1(d){return C.hA0(d,C.Hr(d,this.a))},
$S:z+5}
C.fDM.prototype={
$1(d){return C.hA1(d,C.Hr(d,this.a))},
$S:z+5};(function aliases(){var w=C.aCf.prototype
w.bwz=w.t
w=C.aAl.prototype
w.bwu=w.t
w=C.aHy.prototype
w.bwY=w.t
w=C.aCg.prototype
w.bwA=w.t
w=C.aCi.prototype
w.bwB=w.t
w=C.aCj.prototype
w.bwC=w.t
w=C.aNH.prototype
w.bzk=w.t
w=C.aPJ.prototype
w.bBy=w.t
w=C.aPK.prototype
w.bBz=w.t})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._instance_0i,t=a.installInstanceTearOff,s=a._static_1
w(C.aF9.prototype,"gcnN","cnO",28)
var r
w(r=C.aCe.prototype,"gcgE","cgF",65)
v(r,"gaPx","OG",0)
v(r,"gcw4","C5",0)
v(r,"gbP4","Pm",0)
v(r,"gcKz","zI",0)
v(r,"gcpN","a2d",0)
v(r,"gbKr","P4",0)
v(r,"gbPs","Ys",0)
w(r,"gbUw","bUx",78)
v(r,"gbEK","B3",0)
v(C.aCh.prototype,"gcKv","Gt",0)
v(r=C.amF.prototype,"gbsW","bsX",2)
v(r,"gbsO","bsP",2)
v(r,"gcLD","cLE",2)
u(r,"gqC","kO",0)
u(r=C.akM.prototype,"gf7","fZ",2)
w(r,"gchG","chH",27)
u(C.avo.prototype,"gqC","kO",0)
v(r=C.azn.prototype,"gcXi","cXj",2)
u(r,"gqC","kO",0)
u(C.aLq.prototype,"gbsU","bsV",2)
v(C.amO.prototype,"gCD","cLP",2)
u(r=C.amM.prototype,"gcMu","cMv",2)
u(r,"gqC","kO",0)
v(r=C.amI.prototype,"gbrN","brO",2)
v(r,"gcRK","cRL",2)
u(r=C.amK.prototype,"gf7","fZ",2)
u(r,"giN","cL8",2)
v(r=C.amG.prototype,"gcKY","cKZ",2)
u(r,"gbqF","jA",2)
v(r=C.aFH.prototype,"gahB","wQ",0)
v(r,"gcjk","a1n",0)
v(r,"gaTH","Ja",0)
v(r=C.aFE.prototype,"gcGp","a4q",0)
v(r,"gahB","wQ",0)
v(r,"gcu3","a2W",0)
v(r,"gcjf","b3K",2)
v(r,"gcki","a1B",0)
w(r,"gcgz","cgA",35)
v(r,"gbPm","Jf",0)
v(r,"gcHx","cHy",2)
v(r,"gc6n","a_c",0)
w(r,"gcf5","cf6",36)
v(r,"gcj5","cj6",2)
v(r=C.aE8.prototype,"gcci","R2",0)
v(r,"gccj","cck",2)
v(r,"gbLX","abl",0)
v(r=C.aFG.prototype,"gbSW","YW",0)
v(r,"gc2j","Zz",0)
v(r,"gcAw","a3Q",0)
v(r,"gcwE","a3p",0)
v(C.aFF.prototype,"gcwl","ajl",0)
v(C.auC.prototype,"gcf3","a0Z",0)
v(C.aAY.prototype,"ga49","Lv",2)
v(C.aAX.prototype,"ga49","Lv",2)
v(C.azz.prototype,"ga49","Lv",2)
v(r=C.aH8.prototype,"gb4R","S2",0)
v(r,"gbDE","X7",0)
v(r,"gck6","ck7",2)
w(C.aH7.prototype,"gcfW","cfX",69)
t(C.aH9.prototype,"gaTC",0,0,null,["$1","$0"],["J9","bNc"],70,0,0)
s(C,"hIv","ilK",23)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.aE,[C.aqj,C.uW,C.nJ,C.Iz,C.agm,C.KW,C.uX,C.bU5,C.tq,C.bpE,C.amX,C.aev,C.lL,C.bSH,C.auN,C.zJ,C.alu,C.N1,C.bb4,C.aaz,C.biq,C.agt,C.aAB,C.agh,C.aLq,C.L2,C.GO,C.bhj,C.aLk,C.arK,C.dji,C.mh,C.aVP,C.aVO,C.aTS,C.uk,C.rG,C.lW,C.ia,C.lc,C.aJi])
u(A.hv,[C.fQ9,C.fQ8,C.fQa,C.h_z,C.fCr,C.fCs,C.fCx,C.fNH,C.fNG,C.fNF,C.c91,C.h06,C.h_Z,C.h0a,C.fHr,C.dPb,C.dP6,C.dP7,C.dOK,C.dOG,C.dPq,C.dPr,C.dPk,C.dPl,C.dPs,C.dPt,C.fIb,C.fL6,C.fL7,C.fZC,C.h6Z,C.fHi,C.h_d,C.div,C.dhS,C.di0,C.dih,C.dhX,C.di2,C.dhU,C.di6,C.di7,C.di5,C.dim,C.dil,C.dki,C.dkj,C.dkk,C.diJ,C.diO,C.diN,C.cQ0,C.cQ2,C.d93,C.d9s,C.d9t,C.d9w,C.d9y,C.d9z,C.d9A,C.d9C,C.d9D,C.bSr,C.bSl,C.fv6,C.h6R,C.h6S,C.h6T,C.h6O,C.h6U,C.h6V,C.h6W,C.h6N,C.fIN,C.fYx,C.fEz,C.fM2,C.bNs,C.h7g,C.fZ8,C.bLA,C.bLv,C.bLx,C.bLw,C.cr5,C.cr0,C.cr1,C.cr_,C.cqY,C.cr2,C.cR4,C.cG0,C.cG3,C.cG1,C.cG4,C.cG5,C.f6Y,C.fhf,C.bTd,C.bT7,C.bTb,C.bSP,C.e0H,C.e0E,C.e0F,C.e0D,C.e0J,C.bT5,C.bSW,C.bSG,C.bSF,C.bSB,C.bSC,C.bSD,C.bSE,C.e2m,C.e1M,C.e1H,C.e18,C.e1o,C.e1r,C.e1n,C.e1m,C.e1D,C.e1E,C.e1y,C.e0X,C.e1P,C.e1J,C.e0Z,C.e1_,C.e10,C.e15,C.e13,C.e12,C.e1i,C.e1j,C.e1d,C.e1W,C.e1S,C.diU,C.diV,C.fIf,C.fIg,C.fIh,C.fId,C.fIe,C.fIk,C.fIl,C.fIm,C.fIi,C.fIj,C.djd,C.dj3,C.diZ,C.dj8,C.dj9,C.djc,C.dj0,C.djf,C.djg,C.djh,C.fn1,C.eXG,C.dxi,C.dxs,C.dxt,C.dxu,C.dxx,C.dxw,C.dxy,C.dxD,C.dxE,C.cg9,C.cg8,C.cg4,C.cg5,C.cg6,C.cg7,C.cge,C.cgb,C.cgc,C.e28,C.e2b,C.e2a,C.e2h,C.e2i,C.dOu,C.h_G,C.h_3,C.h6x,C.h_7,C.h_6,C.dar,C.das,C.dan,C.cHO,C.cHQ,C.cHR,C.cHJ,C.cHS,C.fmx,C.fYk,C.eUO,C.eUK,C.eUG,C.eUE,C.eUS,C.h6k,C.eV0,C.eV9,C.eV4,C.eV5,C.eVe,C.cH0,C.cGZ,C.cH_,C.fH8,C.h76,C.fEy,C.bTA,C.bTz,C.bTw,C.bTx,C.bTy,C.fpZ,C.fq_,C.fZS,C.fZT,C.fZU,C.fZV,C.fZW,C.h74,C.fHC,C.fLc,C.fLd,C.fLf,C.fLg,C.fZE,C.h7_,C.h70,C.h71,C.fHj,C.fHk,C.h7a,C.fGO,C.fGP,C.h6y,C.fM3,C.fZx,C.fL9,C.fLa,C.fZs,C.fqG,C.fqH,C.fqI,C.fqJ,C.fqK,C.fqZ,C.fqV,C.fqW,C.fvp,C.fvq,C.fyo,C.fDL,C.fDM])
u(A.av,[C.b0q,C.amD,C.aX5,C.a_g,C.bcW,C.R1,C.a7a,C.tO,C.IB,C.bhh,C.bl6,C.bz5,C.bom,C.aeT,C.bl5,C.aeS,C.bl4,C.aE9,C.aKn,C.aeU,C.GK,C.bhi,C.ae6,C.bhg,C.bhl,C.b0o,C.auC,C.afa])
u(A.mY,[C.bdy,C.beK,C.beB,C.aJc,C.bk7,C.bpD,C.aXa,C.bdA,C.aCd,C.bd4,C.btJ,C.bkf,C.bjF,C.bjM,C.bhk,C.bgk,C.bma,C.byV])
u(A.j1,[C.h03,C.h04,C.h05,C.h_X,C.h_Y,C.h08,C.h09,C.dPn,C.dP9,C.dPc,C.dOR,C.dOS,C.dOT,C.dOQ,C.dOY,C.dOP,C.dOZ,C.dP_,C.dOO,C.dP0,C.dON,C.dP1,C.dOM,C.dP2,C.dOE,C.dOF,C.dOL,C.dP3,C.dOJ,C.dP4,C.dOI,C.dOU,C.dOH,C.dOV,C.dOD,C.dOW,C.dOX,C.dPo,C.dPp,C.dPd,C.dPe,C.dPf,C.dPg,C.dPh,C.dPi,C.dPj,C.dPv,C.dPm,C.fIc,C.dhQ,C.dhO,C.dhP,C.dhR,C.diu,C.dij,C.dig,C.dhT,C.dik,C.dhZ,C.di_,C.di1,C.dii,C.dhY,C.di3,C.dir,C.did,C.dic,C.die,C.dif,C.di8,C.dia,C.dib,C.di4,C.din,C.diq,C.dhV,C.dhW,C.dkh,C.dkg,C.dkf,C.dke,C.dkl,C.dkd,C.dkm,C.diK,C.diL,C.diM,C.diP,C.diI,C.diH,C.cQ1,C.d92,C.d9f,C.d9e,C.d9u,C.d9d,C.d9v,C.d9c,C.d9b,C.d9x,C.d9a,C.d9n,C.d9m,C.d9E,C.bSk,C.bSu,C.bSm,C.bSn,C.bSq,C.bSp,C.bSs,C.bSt,C.bSo,C.bSi,C.bSj,C.bTY,C.bTZ,C.bU_,C.bU0,C.bU1,C.bU2,C.bU3,C.h6Q,C.fYy,C.bLz,C.bLu,C.bLs,C.bLt,C.bLr,C.cr7,C.cr8,C.cr6,C.cr9,C.crb,C.crc,C.crd,C.cr3,C.cG_,C.cG8,C.cG9,C.cGa,C.cG7,C.cGb,C.cGc,C.cGd,C.cGe,C.cG2,C.cG6,C.bTt,C.bTs,C.bTq,C.bTo,C.bTp,C.bTl,C.bTm,C.bTn,C.bTr,C.bTk,C.f6Z,C.f7_,C.f70,C.f71,C.f72,C.bTh,C.bTi,C.bTj,C.bTc,C.bTe,C.bTf,C.bTg,C.bT8,C.bST,C.bSS,C.bSR,C.bSL,C.bSM,C.bSQ,C.bSN,C.bSO,C.bSK,C.e0G,C.e0I,C.e0B,C.e0C,C.e0A,C.e0K,C.e0L,C.e0M,C.e0P,C.e0Q,C.e0R,C.e0S,C.e0T,C.e0U,C.e0V,C.e0W,C.e0N,C.e0O,C.bT4,C.bT3,C.bSV,C.bSU,C.bT0,C.bT1,C.bSY,C.bSZ,C.bT_,C.bSX,C.bSv,C.bSw,C.bSA,C.bSz,C.bSy,C.bSx,C.e2l,C.e2k,C.e2n,C.e2o,C.e2p,C.e2j,C.e2r,C.e2q,C.e1K,C.e1L,C.e1N,C.e19,C.e1q,C.e1p,C.e1s,C.e1G,C.e1l,C.e1w,C.e1x,C.e1v,C.e1t,C.e1u,C.e1z,C.e1A,C.e1B,C.e1F,C.e0Y,C.e1I,C.e11,C.e14,C.e16,C.e1O,C.e1c,C.e1a,C.e1e,C.e1f,C.e1b,C.e1g,C.e1k,C.e1X,C.e1Y,C.e1Q,C.e1T,C.e1U,C.e1V,C.e2_,C.e1R,C.e17,C.diT,C.diS,C.diX,C.dj6,C.diY,C.eXF,C.dxj,C.dxg,C.dxh,C.dxr,C.dxq,C.dxp,C.dxz,C.dxo,C.dxA,C.dxn,C.dxB,C.dxm,C.dxC,C.dxl,C.dxk,C.dxv,C.dxF,C.dxO,C.e29,C.e2d,C.e2e,C.e25,C.e26,C.e27,C.e2c,C.e2g,C.e2f,C.e20,C.e21,C.e22,C.e23,C.e24,C.dOv,C.h_D,C.cpq,C.daq,C.dap,C.dat,C.dam,C.dao,C.cHG,C.cHM,C.cHN,C.cHL,C.cHP,C.cHK,C.cHH,C.cHI,C.cHT,C.fmy,C.fmz,C.eUQ,C.eUH,C.eUI,C.eUJ,C.eUL,C.eUM,C.eUP,C.eUC,C.eUF,C.eUR,C.eUD,C.eUU,C.eUV,C.eUW,C.eUX,C.eUT,C.eUx,C.eUy,C.eUz,C.eUB,C.eUA,C.eVf,C.eVg,C.eUZ,C.eV_,C.eV6,C.eV7,C.eV8,C.eV2,C.eV3,C.eVm,C.eVl,C.eVn,C.eVk,C.eUY,C.eV1,C.eVi,C.eVh,C.eVc,C.eVd,C.eVb,C.eVa])
u(A.ah,[C.aqw,C.Um,C.a03,C.a07,C.a05,C.a_C,C.amE,C.akL,C.avn,C.azm,C.amN,C.amL,C.amH,C.WI,C.amJ,C.Un,C.arN,C.arH,C.a0M,C.arL,C.a13,C.a14,C.a7W,C.a_H,C.a_G,C.a_6,C.a2R,C.Gy,C.azs,C.auB,C.auv,C.auA,C.Pi])
u(A.ai,[C.aF9,C.bhb,C.aCe,C.bhA,C.aCh,C.beI,C.aCf,C.aAl,C.aHy,C.azn,C.aCj,C.aCi,C.aCg,C.bmw,C.amK,C.amG,C.aFH,C.aFE,C.aE8,C.aFG,C.aFF,C.bmx,C.aNH,C.aAY,C.aAX,C.azz,C.byY,C.aPJ,C.aPK,C.aH8,C.bnS,C.aH7,C.bAI])
u(A.je,[C.dP8,C.dPa,C.dP5,C.dPu,C.fL8,C.bSh,C.dit,C.dis,C.di9,C.dio,C.dip,C.diQ,C.bU4,C.bTX,C.bSI,C.bSJ,C.h6P,C.h7f,C.bLy,C.cra,C.cr4,C.cqZ,C.f73,C.bT6,C.bT9,C.bTa,C.dsb,C.bT2,C.e1C,C.e1h,C.e1Z,C.dj5,C.dj4,C.dj2,C.dj7,C.dja,C.djb,C.diW,C.dj_,C.dj1,C.dje,C.cg2,C.cga,C.cgf,C.dOw,C.h_F,C.h_E,C.fmv,C.fmw,C.eUN,C.eVj,C.cH1,C.fuE,C.fq0,C.fLe,C.fGQ,C.fLb,C.fqY,C.fqX,C.fvr])
u(A.lX,[C.a2l,C.agv,C.a2E,C.a0w,C.ad7,C.aM7,C.IA,C.amP,C.cH2,C.cH3])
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
t(C.byZ,A.a7B)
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
v(C.byZ,A.jr)})()
A.jj(b.typeUniverse,JSON.parse('{"b0q":{"av":[],"w":[]},"bdy":{"aC":[]},"aqw":{"ah":[],"w":[]},"aF9":{"ai":["aqw"]},"Um":{"ah":[],"w":[]},"amD":{"av":[],"w":[]},"aX5":{"av":[],"w":[]},"bhb":{"ai":["Um"]},"a03":{"ah":[],"w":[]},"a07":{"ah":[],"w":[]},"a05":{"ah":[],"w":[]},"a_C":{"ah":[],"w":[]},"aCe":{"ai":["a03"]},"bhA":{"ai":["a07"]},"aCh":{"ai":["a05"]},"a_g":{"av":[],"w":[]},"beK":{"aC":[]},"beB":{"aC":[]},"beI":{"ai":["a_C"]},"aJc":{"aC":[]},"bk7":{"aC":[]},"bcW":{"av":[],"w":[]},"amE":{"ah":[],"w":[]},"amF":{"ai":["amE"]},"bpD":{"aC":[]},"aXa":{"aC":[]},"akL":{"ah":[],"w":[]},"avn":{"ah":[],"w":[]},"azm":{"ah":[],"w":[]},"akM":{"ai":["akL"]},"bdA":{"aC":[]},"R1":{"av":[],"w":[]},"aCd":{"aC":[]},"avo":{"ai":["avn"]},"bd4":{"aC":[]},"azn":{"ai":["azm"]},"amN":{"ah":[],"w":[]},"amL":{"ah":[],"w":[]},"amH":{"ah":[],"w":[]},"amO":{"ai":["amN"]},"btJ":{"aC":[]},"amM":{"ai":["amL"]},"bkf":{"aC":[]},"amI":{"ai":["amH"]},"bjF":{"aC":[]},"WI":{"ah":[],"w":[]},"amJ":{"ah":[],"w":[]},"Un":{"ah":[],"w":[]},"a7a":{"av":[],"w":[]},"bjM":{"aC":[]},"tO":{"av":[],"w":[]},"IB":{"av":[],"w":[]},"bmw":{"ai":["WI"]},"amK":{"ai":["amJ"]},"amG":{"ai":["Un"]},"arN":{"ah":[],"w":[]},"arH":{"ah":[],"w":[]},"a0M":{"ah":[],"w":[]},"aeU":{"av":[],"w":[]},"aFH":{"ai":["arN"]},"aFE":{"ai":["arH"]},"bhh":{"av":[],"w":[]},"bhk":{"aC":[]},"bl6":{"av":[],"w":[]},"bgk":{"aC":[]},"bz5":{"av":[],"w":[]},"bom":{"av":[],"w":[]},"aE8":{"ai":["a0M"]},"aeT":{"av":[],"w":[]},"bl5":{"av":[],"w":[]},"aeS":{"av":[],"w":[]},"bl4":{"av":[],"w":[]},"aE9":{"av":[],"w":[]},"aKn":{"av":[],"w":[]},"GK":{"av":[],"w":[]},"arL":{"ah":[],"w":[]},"a13":{"ah":[],"w":[]},"a14":{"ah":[],"w":[]},"aFG":{"ai":["arL"]},"bhi":{"av":[],"w":[]},"ae6":{"av":[],"w":[]},"bhg":{"av":[],"w":[]},"bhl":{"av":[],"w":[]},"aFF":{"ai":["a13"]},"bmx":{"ai":["a14"]},"b0o":{"av":[],"w":[]},"a7W":{"ah":[],"w":[]},"bmb":{"ai":["a7W"]},"bma":{"aC":[]},"auC":{"av":[],"w":[]},"a_H":{"ah":[],"w":[]},"a_G":{"ah":[],"w":[]},"a_6":{"ah":[],"w":[]},"a2R":{"ah":[],"w":[]},"aAY":{"ai":["a_H"]},"aAX":{"ai":["a_G"]},"azz":{"ai":["a_6"]},"byY":{"ai":["a2R"]},"Gy":{"ah":[],"w":[]},"azs":{"ah":[],"w":[]},"byW":{"ai":["Gy"]},"byX":{"ai":["azs"]},"byV":{"aC":[]},"auB":{"ah":[],"w":[]},"aH8":{"ai":["auB"]},"afa":{"av":[],"w":[]},"auv":{"ah":[],"w":[]},"auA":{"ah":[],"w":[]},"bnS":{"ai":["auv"]},"aH7":{"ai":["auA"]},"Pi":{"ah":[],"w":[]},"aH9":{"ai":["Pi"],"eS":[]},"bbh":{"jr":[],"fo":[]}}'))
A.RA(b.typeUniverse,JSON.parse('{"agh":1}'))
var y={q:'\nSWAHILI THAT REAL SWAHILI SPEAKERS USE (critical): translate the MEANING and write the way a Swahili speaker in Tanzania, Kenya or eastern Congo would say it. NEVER translate word for word. Many English phrases have no literal Swahili twin and sound strange or are not understood if copied. Examples:\n- "family tree" is NOT "mti wa familia": say "ukoo" (the family line), "nasaba", or "historia ya ukoo wetu". "family book" -> "kitabu cha familia" or "kitabu cha ukoo".\n- ancestors -> "mababu" / "wazee wa zamani"; grandparents -> "babu na bibi"; great-grandparent -> "babu/bibi mkubwa"; descendants -> "wazao" / "vizazi vyetu"; generation -> "kizazi"; heritage / legacy -> "urithi", "mila na desturi"; bloodline -> "ukoo", "damu moja"; roots -> "asili yetu".\n- relatives: cousin -> "binamu"; father\'s brother -> "baba mdogo" / "baba mkubwa"; mother\'s brother -> "mjomba"; father\'s sister -> "shangazi"; mother\'s sister -> "mama mdogo" / "mama mkubwa"; nephew or niece -> "mpwa"; in-laws -> "wakwe"; brother- or sister-in-law -> "shemeji"; spouse -> "mke" (wife) / "mume" (husband) / "mwenzi wake"; firstborn -> "mzaliwa wa kwanza" / "kifungua mimba"; last-born -> "kitinda mimba"; elders -> "wazee"; clan -> "ukoo" / "kabila".\n- life events: was born -> "alizaliwa"; passed away / died -> "alifariki" / "alifariki dunia"; he married -> "alimuoa", she married -> "aliolewa na"; raised -> "alilea"; moved -> "alihamia"; blessing -> "baraka"; memories -> "kumbukumbu"; story -> "hadithi" / "simulizi"; chapter -> "sura"; page -> "ukurasa"; "our family" -> "familia yetu".\n- Use everyday words, short clear sentences and natural word order. If an idea has no good Swahili word, explain it simply instead of inventing a word. Never use a rare or strange word you are not sure about.\n- WRITE AS A NATIVE AUTHOR, NOT AS A TRANSLATOR. Build every sentence the Swahili way (short, clear, with the right subject and tense markers) and join ideas with "na", "kisha", "baadaye", "hivyo", "ndipo". Never keep the shape of an English sentence.\n- KEEP IT PLAIN AND WARM. Drop flowery English phrases and pictures that do not work in Swahili ("the tree grew wider", "bloodlines shaped nations", "carried great destinies", "sacred story", "anchors the beginning") and say the plain fact instead. Never add big claims that the facts do not give.\n- Correct Swahili grammar: noun-class agreement (mtoto mmoja, watoto watatu, kijiji kimoja, vijiji vitatu), tenses (a-li- past, a-na- now, a-ta- future, a-me- done) and the right "wa / cha / la / ya / za / vya".\n- Write people\'s names with normal capitals (Ikungu Ele, Muteleka), never in ALL CAPITALS. Place names and dates stay as they are.\n- Example. English: "Through Ekama Pele the family grew, and he had three children: Muteleka, Bembesile and Nyakasi Ebulo." Good Swahili: "Familia iliendelea kukua kupitia Ekama Pele, aliyepata watoto watatu: Muteleka, Bembesile na Nyakasi Ebulo." Bad, word for word (never write like this): "Kupitia Ekama Pele, mti ulikua mpana zaidi, ukizaa watoto watatu wa msingi."\n',z:"AI is not available right now. Please try again later.",k:"No internet connection. Try again when you are online.",B:'PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".',A:"The AI could not do that just now. Nothing was changed.",y:"The AI could not translate the book. Nothing was changed."}
var x=(function rtii(){var w=A.as
return{e2:w("aTS"),cq:w("mB"),Q:w("rG"),r:w("bk<m,m>"),c5:w("aVO"),dY:w("aVP"),fH:w("N1"),de:w("alu"),dN:w("Na<G>"),gc:w("EH<G>"),A:w("f0<m?>"),e:w("Iz"),B:w("nJ"),P:w("ia"),df:w("lL"),k:w("lc"),x:w("ax<~>"),U:w("N<a50>"),V:w("N<ad>"),C:w("N<rG>"),O:w("N<u>"),c:w("N<N1>"),b:w("N<alu>"),ac:w("N<f0<m?>>"),I:w("N<nJ>"),u:w("N<ia>"),J:w("N<lL>"),_:w("N<lc>"),cl:w("N<ax<af<a7<m,@>>>>"),R:w("N<n2>"),eU:w("N<af<+(F,F)>>"),ez:w("N<a7<m,aE>>"),gE:w("N<a7<m,m>>"),Y:w("N<a7<m,@>>"),fD:w("N<n7>"),bp:w("N<p0>"),g:w("N<k>"),ar:w("N<auN>"),v:w("N<hd>"),gy:w("N<aaz>"),L:w("N<+(m,m)>"),G:w("N<+(F,F)>"),E:w("N<+(F,~())>"),bd:w("N<+(m,G,P)>"),bF:w("N<+count,id,name(G,m,m)>"),F:w("N<d_>"),s:w("N<m>"),cF:w("N<aw>"),aS:w("N<kt>"),dT:w("N<bb4>"),p:w("N<w>"),Z:w("N<fo>"),D:w("N<lW>"),h:w("N<aAB>"),cC:w("N<biq>"),fp:w("N<KW>"),M:w("N<L2>"),gZ:w("N<aJi>"),gA:w("N<agm>"),e4:w("N<agt>"),dE:w("N<aLk>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),d4:w("N<m?>"),eF:w("cA<ai<ah>>"),d:w("af<nJ>"),do:w("af<ia>"),cg:w("af<lL>"),ax:w("af<lc>"),fO:w("af<a7<m,@>>"),cz:w("af<+(m,m)>"),bC:w("af<+count,id,name(G,m,m)>"),dy:w("af<m>"),er:w("af<aw>"),gk:w("af<lW>"),j:w("af<@>"),fK:w("bt<m,m>"),d2:w("bt<m,af<a7<m,@>>>"),a:w("a7<m,@>"),f:w("a7<@,@>"),gv:w("O<m,IC>"),cM:w("O<G,m>"),w:w("iJ"),g2:w("t1"),bV:w("aqj"),fL:w("cw"),K:w("aE"),dc:w("hd"),fo:w("PD<G>"),fz:w("+(m,m)"),ei:w("+scope,text(m,m)"),bn:w("+games,limit(P,G)"),d9:w("+dx,hidden(F,af<ia>)"),cs:w("+count,id,name(G,m,m)"),N:w("m"),fT:w("i7<ia>"),ec:w("i7<m>"),gW:w("rp<F>"),X:w("bp<F>"),bW:w("dF"),W:w("b9<m>"),b4:w("b9<G>"),cI:w("ka<m>"),av:w("X<zJ>"),cc:w("X<m>"),l:w("w"),gF:w("fo"),fA:w("lW"),dO:w("GO"),bw:w("aeS<m?>"),cy:w("L4"),q:w("li"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),eK:w("af<lc>?"),m:w("arK?"),cT:w("k?"),h5:w("+(m,m)?"),eo:w("+code,qrPayload,usesRemaining(m,m,G)?"),he:w("+qrPayload,token,usesRemaining(m,m,G)?"),gG:w("+members,trees,viewOnly(G,G,P)?"),az:w("ox?"),T:w("m?"),aD:w("dF?"),o:w("lW?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b7g=new A.bb(B.fQ,B.bJ,B.fQ,B.bJ)
D.af5=new A.bb(B.fQ,B.hU,B.fQ,B.hU)
D.b7v=new A.bb(B.ka,B.bJ,B.bJ,B.bJ)
D.b7z=new A.az(B.cW,1.4,B.r,-1)
D.b7G=new A.az(B.af,1,B.r,-1)
D.afC=new A.b_(140,1/0,0,1/0)
D.b8V=new A.b_(0,1/0,64,1/0)
D.b8Z=new A.b_(0,84,0,1/0)
D.afK=new A.b_(130,1/0,0,1/0)
D.aEy=w([B.nt,B.rZ,B.c],x.O)
D.ca9=new A.ab(B.aC,B.aG,B.x,D.aEy,null,null)
D.b9G=new A.q(null,null,null,null,null,D.ca9,B.o)
D.djZ=w([B.b3,B.bV],x.O)
D.cc8=new A.ab(B.aZ,B.b1,B.x,D.djZ,null,null)
D.b9Z=new A.q(null,null,null,null,null,D.cc8,B.o)
D.Zj=new A.u(1,0.0784313725490196,0.0784313725490196,0.16862745098039217,B.q)
D.fA=new A.u(1,0.16470588235294117,0.08235294117647059,0.0392156862745098,B.q)
D.doi=w([B.dC,D.Zj,D.fA],x.O)
D.c9t=new A.ab(B.aZ,B.b1,B.x,D.doi,null,null)
D.baI=new A.q(null,null,null,null,null,D.c9t,B.o)
D.fJh=new A.I(!0,B.bW,null,null,null,null,34,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiC=new A.D("?",null,D.fJh,null,null,null,null,null,null,null,null,null)
D.bev=new A.cv(B.A,null,null,D.hiC,null)
D.WN=new A.I(!0,null,null,null,null,null,70,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1l=new A.D("\ud83c\udf33",null,D.WN,null,null,null,null,null,null,null,null,null)
D.agv=new A.cv(B.A,null,null,D.h1l,null)
D.h3X=new A.D("\ud83c\udfc6",null,Ay.Ww,null,null,null,null,null,null,null,null,null)
D.beF=new A.cv(B.A,null,null,D.h3X,null)
D.bgt=new A.fm(null,null,null,null,null,E.kk,null,null,null,null)
D.agw=new A.cv(B.A,null,null,D.bgt,null)
D.kK=new A.u(1,0.984313725490196,0.9529411764705882,0.8784313725490196,B.q)
D.fJQ=new A.I(!0,D.kK,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2Z=new A.D("No books on the shelf yet.",null,D.fJQ,null,null,null,null,null,null,null,null,null)
D.eFp=new A.C(B.nG,D.h2Z,null)
D.beW=new A.cv(B.A,null,null,D.eFp,null)
D.fQO=new A.I(!0,D.fA,null,null,null,null,16,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjw=new A.D("\ud83d\ude8c  On the road\u2026",null,D.fQO,null,null,null,null,null,null,null,null,null)
D.eG_=new A.C(B.ct,D.hjw,null)
D.bfn=new A.cv(B.A,null,null,D.eG_,null)
D.aYY=new A.D("\ud83e\uddfa",null,D.WN,null,null,null,null,null,null,null,null,null)
D.bfD=new A.cv(B.A,null,null,D.aYY,null)
D.h6f=new A.D("\ud83c\udfad",null,D.WN,null,null,null,null,null,null,null,null,null)
D.bfQ=new A.cv(B.A,null,null,D.h6f,null)
D.bfR=new A.cv(B.A,null,null,Ac.Z6,null)
D.agQ=new A.u(1,0.8980392156862745,0.39215686274509803,0.3568627450980392,B.q)
D.agY=new A.u(1,0.08627450980392157,0.18823529411764706,0.12156862745098039,B.q)
D.bi4=new A.u(1,0.058823529411764705,0.1607843137254902,0.13333333333333333,B.q)
D.bib=new A.u(1,0.16862745098039217,0.08627450980392157,0.03137254901960784,B.q)
D.bin=new A.u(1,0.16862745098039217,0.14901960784313725,0.34509803921568627,B.q)
D.bip=new A.u(1,0.7098039215686275,0.40784313725490196,0.22745098039215686,B.q)
D.bir=new A.u(1,0.2901960784313726,0.22745098039215686,0.16470588235294117,B.q)
D.biz=new A.u(1,0.47843137254901963,0.22745098039215686,0.09411764705882353,B.q)
D.lz=new A.u(1,0.7058823529411765,0.3254901960784314,0.16470588235294117,B.q)
D.biD=new A.u(0.6666666666666666,0,0,0.06274509803921569,B.q)
D.biI=new A.u(1,0.12156862745098039,0.23921568627450981,0.16862745098039217,B.q)
D.biK=new A.u(1,0.07058823529411765,0.03137254901960784,0.01568627450980392,B.q)
D.biL=new A.u(1,0.3568627450980392,0.4823529411764706,0.6509803921568628,B.q)
D.lA=new A.u(1,0.1803921568627451,0.6078431372549019,0.30980392156862746,B.q)
D.bjl=new A.u(1,0.12156862745098039,0.2,0.12549019607843137,B.q)
D.BS=new A.u(1,0.47843137254901963,0.2901960784313726,0.1411764705882353,B.q)
D.bjv=new A.u(1,0.8862745098039215,0.7529411764705882,0.4392156862745098,B.q)
D.bjP=new A.u(1,1,0.9568627450980393,0.8235294117647058,B.q)
D.bjS=new A.u(1,1,0.7764705882352941,0.4196078431372549,B.q)
D.bjY=new A.u(1,0.16470588235294117,0.35294117647058826,0.22745098039215686,B.q)
D.bk5=new A.u(1,0.2901960784313726,0.20784313725490197,0.1568627450980392,B.q)
D.ahB=new A.u(1,0.2901960784313726,0.24705882352941178,0.2901960784313726,B.q)
D.bkb=new A.u(1,0.30980392156862746,0.6392156862745098,0.8901960784313725,B.q)
D.Zw=new A.u(1,0.5411764705882353,0.48627450980392156,0.4,B.q)
D.ahE=new A.u(1,0.10196078431372549,0.0784313725490196,0.19607843137254902,B.q)
D.bkl=new A.u(1,0.12941176470588237,0.11764705882352941,0.2901960784313726,B.q)
D.Zy=new A.u(1,0.7490196078431373,0.9019607843137255,1,B.q)
D.bkH=new A.u(1,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.ahO=new A.u(1,0.12156862745098039,0.07450980392156863,0.043137254901960784,B.q)
D.bl6=new A.u(0.13333333333333333,0.7215686274509804,0.6901960784313725,1,B.q)
D.bll=new A.u(1,0.043137254901960784,0.043137254901960784,0.12549019607843137,B.q)
D.blK=new A.u(1,1,0.47843137254901963,0.10196078431372549,B.q)
D.blV=new A.u(1,0.48627450980392156,0.41568627450980394,0.27450980392156865,B.q)
D.Gb=new A.u(1,0.8509803921568627,0.8235294117647058,0.7529411764705882,B.q)
D.bmk=new A.u(1,0.8980392156862745,0.8627450980392157,0.7843137254901961,B.q)
D.bmn=new A.u(1,0.10196078431372549,0.16470588235294117,0.22745098039215686,B.q)
D.bmr=new A.u(1,0.23137254901960785,0.13725490196078433,0.0784313725490196,B.q)
D.aii=new A.u(1,0.47843137254901963,0.35294117647058826,0.1803921568627451,B.q)
D.bmI=new A.u(1,0.1411764705882353,0.10588235294117647,0.24705882352941178,B.q)
D.bmO=new A.u(1,0.5411764705882353,0.35294117647058826,0.16470588235294117,B.q)
D.bmU=new A.u(1,0.35294117647058826,0.26666666666666666,0.1411764705882353,B.q)
D.aim=new A.u(1,0.788235294117647,0.5215686274509804,0.16862745098039217,B.q)
D.bn2=new A.u(1,0.2901960784313726,0.2627450980392157,0.3137254901960784,B.q)
D.bnu=new A.u(1,0.6039215686274509,0.47843137254901963,0.33725490196078434,B.q)
D.bnD=new A.u(1,0.16470588235294117,0.11372549019607843,0.10588235294117647,B.q)
D.bnF=new A.u(1,0.4196078431372549,0.30980392156862746,0.2,B.q)
D.bnL=new A.u(1,0.22745098039215686,0.16862745098039217,0.3607843137254902,B.q)
D.aiD=new A.u(1,0.7215686274509804,0.7372549019607844,0.8470588235294118,B.q)
D.boq=new A.u(0.3333333333333333,1,0.9529411764705882,0.7686274509803922,B.q)
D.aj0=new A.u(1,0.5411764705882353,0.41568627450980394,0.2823529411764706,B.q)
D.bpn=new A.u(1,0.22745098039215686,0.058823529411764705,0.06274509803921569,B.q)
D.ajd=new A.u(1,0.9137254901960784,0.8470588235294118,0.7058823529411765,B.q)
D.bpK=new A.u(1,1,0.6039215686274509,0.12156862745098039,B.q)
D.Go=new A.u(1,0.2901960784313726,0.17254901960784313,0.0784313725490196,B.q)
D.bpQ=new A.u(1,0.7215686274509804,0.7372549019607844,0.7843137254901961,B.q)
D.bq_=new A.u(1,0.16470588235294117,0.17254901960784313,0.41568627450980394,B.q)
D.bq1=new A.u(1,0.35294117647058826,0.12156862745098039,0.12156862745098039,B.q)
D.ajg=new A.u(1,0.22745098039215686,0.35294117647058826,0.20392156862745098,B.q)
D.bqk=new A.u(1,0.08627450980392157,0.2196078431372549,0.12156862745098039,B.q)
D.bqm=new A.u(1,0.09411764705882353,0.08627450980392157,0.2196078431372549,B.q)
D.bqp=new A.u(1,0.9607843137254902,0.9411764705882353,0.8784313725490196,B.q)
D.ajo=new A.u(1,0.10196078431372549,0.06274509803921569,0.09411764705882353,B.q)
D.a_j=new A.u(1,0.10196078431372549,0.058823529411764705,0.03137254901960784,B.q)
D.bqN=new A.u(1,0.5411764705882353,0.41568627450980394,0.2196078431372549,B.q)
D.br7=new A.u(1,1,0.7058823529411765,0.32941176470588235,B.q)
D.brc=new A.u(1,0.9568627450980393,1,0.6901960784313725,B.q)
D.ajA=new A.u(1,1,0.5411764705882353,0.11764705882352941,B.q)
D.brj=new A.u(1,0.4196078431372549,0.2901960784313726,0.22745098039215686,B.q)
D.a_n=new A.u(1,0.7058823529411765,0.47058823529411764,0.22745098039215686,B.q)
D.brG=new A.u(1,0.4196078431372549,0.35294117647058826,0.22745098039215686,B.q)
D.brH=new A.u(1,0.9098039215686274,0.9333333333333333,0.9607843137254902,B.q)
D.Gw=new A.u(1,0.47843137254901963,0.24313725490196078,0.11372549019607843,B.q)
D.bst=new A.u(1,0.2901960784313726,0.22745098039215686,0.11764705882352941,B.q)
D.bt1=new A.u(1,0.1843137254901961,0.36470588235294116,0.22745098039215686,B.q)
D.bt7=new A.u(1,1,0.7686274509803922,0.4196078431372549,B.q)
D.btb=new A.u(0,0.3333333333333333,0.2196078431372549,0.1803921568627451,B.q)
D.qB=new A.u(1,1,0.9529411764705882,0.8627450980392157,B.q)
D.btl=new A.u(1,0.8980392156862745,0.25882352941176473,0.10588235294117647,B.q)
D.btp=new A.u(1,0.08235294117647059,0.11372549019607843,0.16862745098039217,B.q)
D.btw=new A.u(0.4,1,0.9450980392156862,0.7215686274509804,B.q)
D.bty=new A.u(1,0.4196078431372549,0.2901960784313726,0.16470588235294117,B.q)
D.aki=new A.u(1,0.7098039215686275,0.396078431372549,0.11372549019607843,B.q)
D.akm=new A.u(1,0.8509803921568627,0.6980392156862745,0.4196078431372549,B.q)
D.GC=new A.u(1,0.5411764705882353,0.35294117647058826,0.2,B.q)
D.a_J=new A.u(0.13333333333333333,0.7215686274509804,0.6039215686274509,0.35294117647058826,B.q)
D.akv=new A.u(1,0.3568627450980392,0.22745098039215686,0.13333333333333333,B.q)
D.buJ=new A.u(1,0.23137254901960785,0.16470588235294117,0.4196078431372549,B.q)
D.buZ=new A.u(1,1,0.6039215686274509,0.1803921568627451,B.q)
D.bvp=new A.u(1,1,0.9411764705882353,0.6274509803921569,B.q)
D.bvy=new A.u(1,0.788235294117647,0.6274509803921569,0.30980392156862746,B.q)
D.akV=new A.u(1,0.8470588235294118,0.796078431372549,0.6901960784313725,B.q)
D.a_U=new A.u(1,0.4196078431372549,0.35294117647058826,0.34509803921568627,B.q)
D.bvL=new A.u(1,0.4196078431372549,0.2901960784313726,0.2196078431372549,B.q)
D.bw_=new A.u(1,0.34509803921568627,0.3764705882352941,0.43137254901960786,B.q)
D.a0_=new A.u(1,0.22745098039215686,0.16470588235294117,0.13333333333333333,B.q)
D.bwh=new A.u(1,0.8509803921568627,0.7843137254901961,0.6274509803921569,B.q)
D.bww=new A.u(1,0.5450980392156862,0.17254901960784313,0.23137254901960785,B.q)
D.a03=new A.u(1,0.06666666666666667,0.058823529411764705,0.16470588235294117,B.q)
D.bwB=new A.u(1,0.8509803921568627,0.3843137254901961,0.3568627450980392,B.q)
D.ale=new A.u(1,1,0.9098039215686274,0.6901960784313725,B.q)
D.alg=new A.u(1,0.3568627450980392,0.22745098039215686,0.07058823529411765,B.q)
D.bwU=new A.u(1,0.8509803921568627,0.7607843137254902,0.611764705882353,B.q)
D.aln=new A.u(1,0.10196078431372549,0.1411764705882353,0.2,B.q)
D.bxo=new A.u(1,0.9019607843137255,0.8117647058823529,0.6274509803921569,B.q)
D.bxs=new A.u(1,0.5411764705882353,0.47843137254901963,0.4,B.q)
D.bxz=new A.u(1,0.8509803921568627,1,0.41568627450980394,B.q)
D.bxI=new A.u(1,0.10196078431372549,0.10196078431372549,0.12156862745098039,B.q)
D.bxQ=new A.u(1,0.29411764705882354,0.4196078431372549,0.47843137254901963,B.q)
D.bys=new A.u(1,0.8980392156862745,0.7529411764705882,0.47843137254901963,B.q)
D.byY=new A.u(1,0.9607843137254902,0.8705882352941177,0.7019607843137254,B.q)
D.fYb=new A.D("None \u2014 root ancestor",null,null,null,null,null,null,null,null,null,null,null)
D.bCr=new A.f0(null,D.fYb,B.fJ,null,x.A)
D.h66=new A.D("None",null,null,null,null,null,null,null,null,null,null,null)
D.bCt=new A.f0(null,D.h66,B.fJ,null,x.A)
D.bCW=new A.bl(38e5)
D.bDD=new A.iI(0,10,0,10)
D.bDX=new A.iI(0,4,0,4)
D.bE_=new A.R(0,4,5,0)
D.bEe=new A.R(10,10,14,10)
D.bEo=new A.iI(10,4,10,4)
D.bEx=new A.iI(10,8,10,8)
D.bEy=new A.R(10,8,8,8)
D.bF3=new A.R(12,6,12,2)
D.bFl=new A.R(14,0,14,6)
D.bFp=new A.R(14,10,6,6)
D.bFq=new A.R(14,12,14,0)
D.bFu=new A.R(14,12,14,8)
D.bFx=new A.R(14,12,8,14)
D.bFB=new A.iI(14,14,14,14)
D.anf=new A.R(14,4,14,14)
D.bFU=new A.R(14,6,14,40)
D.bFX=new A.R(14,8,14,30)
D.bGd=new A.R(16,14,16,18)
D.bGj=new A.R(16,2,16,10)
D.bGu=new A.R(16,6,16,30)
D.bGw=new A.R(16,6,16,8)
D.bGL=new A.R(18,10,18,4)
D.bGN=new A.R(18,12,18,0)
D.bGT=new A.R(18,14,12,4)
D.anX=new A.R(18,16,18,8)
D.bHb=new A.R(18,20,18,22)
D.bHg=new A.R(18,30,18,30)
D.bHx=new A.R(20,10,12,20)
D.bHz=new A.R(20,11,20,11)
D.bHL=new A.R(20,18,16,18)
D.bHM=new A.R(20,18,20,6)
D.bIC=new A.R(24,32,24,28)
D.bID=new A.R(24,36,24,32)
D.bIG=new A.R(26,26,24,14)
D.bIT=new A.R(2,4,2,8)
D.bIX=new A.R(30,0,30,0)
D.bJ7=new A.R(38,22,22,22)
D.aoq=new A.R(40,24,24,24)
D.bJ9=new A.iI(40,40,40,40)
D.bJb=new A.R(46,30,30,30)
D.bJE=new A.R(56,40,40,40)
D.bJG=new A.R(1.25,1.25,1.25,1.25)
D.bJH=new A.R(60,0,60,0)
D.bJL=new A.R(6,14,6,16)
D.bJP=new A.R(6,4,12,0)
D.bJT=new A.R(6,6,10,2)
D.bJZ=new A.iI(7,3,7,3)
D.bKt=new A.R(5,1.5,5,1.5)
D.bKE=new A.R(6,2.5,6,2.5)
D.he_=new A.D("Family Games",null,B.jJ,null,null,null,null,null,null,null,null,null)
D.fWQ=new A.D("Quizzes, stories by the fire and tests made from the people in this tree. Win Family Stars.",null,B.WF,null,null,null,null,null,null,null,null,null)
D.cLw=w([D.he_,D.fWQ],x.p)
D.bzW=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.cLw,null)
D.bL4=new A.bz(1,B.ba,D.bzW,null)
D.hi9=new A.D("Signature",null,B.o8,null,null,null,null,null,null,null,null,null)
D.bL7=new A.bz(1,B.ba,D.hi9,null)
D.haC=new A.D("MADE BY THE ONE WHO PLANTED THE TREE",null,V.tY,null,null,null,null,null,null,null,null,null)
D.bLE=new A.bz(1,B.ba,D.haC,null)
D.hfl=new A.D("Tell the AI what to fix",null,B.dl,null,null,null,null,null,null,null,null,null)
D.bLV=new A.bz(1,B.ba,D.hfl,null)
D.hhg=new A.D("Worksheets",null,B.aYy,null,null,null,null,null,null,null,null,null)
D.fRJ=new A.I(!0,E.ahk,null,null,null,null,13,B.cE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hg7=new A.D("Track your project spending",null,D.fRJ,null,null,null,null,null,null,null,null,null)
D.dao=w([D.hhg,B.at,D.hg7],x.p)
D.bzA=new A.ft(B.ah,B.e,B.j,B.B,null,B.p,null,0,D.dao,null)
D.bM0=new A.bz(1,B.ba,D.bzA,null)
D.fMC=new A.I(!0,E.kk,null,null,null,null,18,B.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXo=new A.D("FAMILY LIBRARY",null,D.fMC,null,null,null,null,null,null,null,null,null)
D.bMg=new A.bz(1,B.ba,D.fXo,null)
D.Pt=new C.Iz("leather","","",0,"gold",25,"middle","double","leather","",!0,"classic")
D.wR=new C.IA(0,"male")
D.oB=new C.IA(1,"female")
D.ze=new C.IA(2,"unknown")
D.uS=new C.amP(0,"owner")
D.Pu=new C.amP(1,"editor")
D.kT=new C.amP(2,"viewer")
D.aqq=new A.Z(61199,"MaterialIcons",!1)
D.bRH=new A.Z(61504,"MaterialIcons",!1)
D.bRI=new A.Z(61505,"MaterialIcons",!1)
D.bRL=new A.Z(61587,"MaterialIcons",!1)
D.bSO=new A.Z(63034,"MaterialIcons",!0)
D.bT5=new A.Z(63153,"MaterialIcons",!1)
D.bTq=new A.Z(63334,"MaterialIcons",!1)
D.bTz=new A.Z(63429,"MaterialIcons",!1)
D.asL=new A.Z(984520,"MaterialIcons",!1)
D.bSl=new A.Z(62776,"MaterialIcons",!1)
D.bW0=new A.ae(D.bSl,26,B.b5,null,null,null)
D.bQC=new A.Z(57648,"MaterialIcons",!1)
D.bWl=new A.ae(D.bQC,14,B.c,null,null,null)
D.bWD=new A.ae(B.a3k,17,null,null,null,null)
D.bWK=new A.ae(B.Q_,null,B.bV,null,null,null)
D.bX9=new A.ae(E.a3z,null,null,null,null,null)
D.bXc=new A.ae(B.j3,18,E.kk,null,null,null)
D.a3j=new A.Z(62044,"MaterialIcons",!1)
D.bXi=new A.ae(D.a3j,null,B.b3,null,null,null)
D.bXp=new A.ae(B.zs,18,B.c,null,null,null)
D.bY5=new A.ae(B.e7,16,null,null,null,null)
D.bYd=new A.ae(D.a3j,32,B.b3,null,null,null)
D.bYw=new A.ae(E.aqr,18,B.cW,null,null,null)
D.bZz=new A.ae(B.HU,22,B.aA,null,null,null)
D.bZN=new A.ae(B.e7,22,B.b5,null,null,null)
D.c__=new A.ae(A_.a3p,22,B.c,null,null,null)
D.c_5=new A.ae(B.v_,52,B.c,null,null,null)
D.c_e=new A.ae(B.HU,30,B.aA,null,null,null)
D.c_x=new A.ae(B.HQ,null,B.c,null,null,null)
D.atq=new A.ae(B.va,22,B.c,null,null,null)
D.c_G=new A.ae(B.e7,17,null,null,null,null)
D.c03=new A.ae(B.zG,26,B.cW,null,null,null)
D.c0O=new A.ae(B.a3H,16,null,null,null,null)
D.c1y=new A.ae(B.v_,24,B.c,null,null,null)
D.c1E=new A.ae(B.PY,20,B.E9,null,null,null)
D.c1J=new A.ae(B.HH,null,B.bV,null,null,null)
D.c1R=new A.ae(B.j3,18,B.c,null,null,null)
D.c3j=new A.ae(B.ex,16,B.af,null,null,null)
D.c3u=new A.ae(D.a3j,20,B.b3,null,null,null)
D.atQ=new A.ae(B.fW,20,null,null,null,null)
D.c42=new A.ae(B.cF,18,D.kK,null,null,null)
D.c4j=new A.ae(B.zF,28,B.c,null,null,null)
D.c4u=new A.ae(B.PN,null,B.iD,null,null,null)
D.c4O=new A.ae(B.zF,24,B.c,null,null,null)
D.c5c=new A.ae(B.v_,null,B.b3,null,null,null)
D.c5d=new A.ae(B.lH,20,B.cW,null,null,null)
D.c5w=new A.ae(B.a3k,16,null,null,null,null)
D.c6Y=new A.ej(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B.jt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.f2,!0,null,null,null,null)
D.auz=new C.a7a(10,null)
D.c7t=new C.a7a(12,null)
D.c7u=new C.a7a(14,null)
D.dsK=w([B.bu,B.b3,B.fp,B.b5],x.O)
D.c8C=new A.ab(B.aC,B.aG,B.x,D.dsK,null,null)
D.bsf=new A.u(1,0.5411764705882353,0.35294117647058826,0.16862745098039217,B.q)
D.byz=new A.u(1,0.23137254901960785,0.13725490196078433,0.07058823529411765,B.q)
D.d6v=w([D.bsf,D.byz],x.O)
D.c8P=new A.ab(B.aZ,B.b1,B.x,D.d6v,null,null)
D.dm7=w([B.fC,B.hJ,B.fp],x.O)
D.c8V=new A.ab(B.aC,B.aG,B.x,D.dm7,null,null)
D.aka=new A.u(1,0.16470588235294117,0.09019607843137255,0.047058823529411764,B.q)
D.biM=new A.u(1,0.08627450980392157,0.043137254901960784,0.0196078431372549,B.q)
D.d8Y=w([D.aka,D.biM],x.O)
D.c9u=new A.ab(B.aZ,B.b1,B.x,D.d8Y,null,null)
D.bmA=new A.u(1,0.2901960784313726,0.16470588235294117,0.08235294117647059,B.q)
D.aDQ=w([D.bmA,D.aka],x.O)
D.c9I=new A.ab(B.aC,B.aG,B.x,D.aDQ,null,null)
D.aiT=new A.u(1,0.6039215686274509,0.3176470588235294,0.1568627450980392,B.q)
D.bpf=new A.u(1,0.35294117647058826,0.16470588235294117,0.07058823529411765,B.q)
D.dla=w([D.aiT,D.bpf],x.O)
D.cak=new A.ab(B.a5,B.a9,B.x,D.dla,null,null)
D.dAt=w([B.bB,B.ns],x.O)
D.cam=new A.ab(B.aZ,B.b1,B.x,D.dAt,null,null)
D.bsa=new A.u(1,0.9137254901960784,0.8509803921568627,0.7019607843137254,B.q)
D.dBr=w([D.bsa,D.kK,D.kK,K.O1],x.O)
D.dEl=w([0,0.07,0.9,1],x.n)
D.caP=new A.ab(B.a5,B.a9,B.x,D.dBr,D.dEl,null)
D.caW=new A.ab(B.aC,B.aG,B.x,B.aFh,null,null)
D.d3V=w([B.ax,D.lz],x.O)
D.caX=new A.ab(B.a5,B.a9,B.x,D.d3V,null,null)
D.dA0=w([B.b5,B.b3,B.bV],x.O)
D.cbV=new A.ab(B.aC,B.aG,B.x,D.dA0,null,null)
D.cge=w([10,20,30],x.t)
D.cqd=w([-1,-0.4,0.3,1],x.n)
D.cxK=w([B.bu,B.b5,B.fC],x.O)
D.cxS=w([B.bj,B.ax,B.kL],x.O)
D.cxV=w(["\xd7","\xf7","100","0","\u221e","%"],x.s)
D.cyE=w([30,140,262,360],x.n)
D.bqv=new A.u(1,0.07058823529411765,0.20784313725490197,0.1803921568627451,B.q)
D.cEe=w([D.bqv,E.ajK],x.O)
D.ezZ=new A.k(1,2)
D.fuV=new A.d_(B.b9,D.ezZ,3)
D.aAF=w([D.fuV],x.F)
D.cLO=w([B.he,B.ck,B.fK],x.O)
D.cOF=w([B.bQ,B.bx,B.bt],x.O)
D.bN6=new C.uW("classic","Classic leather","Gold-edged brown leather",D.aDQ,E.kk,E.kk,"\u2766",B.K,!0,!1,!1,!1)
D.bhP=new A.u(1,0.23137254901960785,0.12156862745098039,0.054901960784313725,B.q)
D.bxe=new A.u(1,0.10980392156862745,0.058823529411764705,0.027450980392156862,B.q)
D.dcg=w([D.bhP,D.bxe],x.O)
D.ajM=new A.u(1,0.9490196078431372,0.8235294117647058,0.47843137254901963,B.q)
D.bN1=new C.uW("ornate","Ornate gold","Double gold border and flourishes",D.dcg,D.ajM,D.ajM,"\u2726",B.K,!0,!0,!0,!1)
D.bm6=new A.u(1,0.9647058823529412,0.9137254901960784,0.7843137254901961,B.q)
D.bsW=new A.u(1,0.9019607843137255,0.8274509803921568,0.6392156862745098,B.q)
D.d2B=w([D.bm6,D.bsW],x.O)
D.bN0=new C.uW("parchment","Parchment","Old paper with dark ink",D.d2B,D.Gw,L.j0,"\u2767",B.K,!0,!1,!1,!0)
D.ah_=new A.u(1,0.984313725490196,0.9686274509803922,0.9333333333333333,B.q)
D.bvm=new A.u(1,0.9450980392156862,0.9176470588235294,0.8588235294117647,B.q)
D.dxZ=w([D.ah_,D.bvm],x.O)
D.bpX=new A.u(1,0.6039215686274509,0.5607843137254902,0.47058823529411764,B.q)
D.buD=new A.u(1,0.16862745098039217,0.16862745098039217,0.16862745098039217,B.q)
D.bN3=new C.uW("minimal","Clean paper","Plain and elegant, like a printed book",D.dxZ,D.bpX,D.buD,"",B.K,!0,!0,!1,!0)
D.bN5=new C.uW("midnight","Midnight","Deep blue with silver stars",I.aE9,B.cI,B.cm,"\u2727",B.K,!0,!0,!1,!1)
D.bN_=new C.uW("emerald","Emerald library","Green cloth, title on the left",O.aB5,E.kk,B.h0,"\u25c6",B.aP,!0,!1,!1,!1)
D.bvU=new A.u(1,0.24705882352941178,0.0392156862745098,0.0392156862745098,B.q)
D.dvU=w([B.eE,D.bvU],x.O)
D.bri=new A.u(1,0.9411764705882353,0.6588235294117647,0.7215686274509804,B.q)
D.bsy=new A.u(1,0.9882352941176471,0.9058823529411765,0.9254901960784314,B.q)
D.bN4=new C.uW("rose","Rose vintage","Burgundy with rose-gold lettering",D.dvU,D.bri,D.bsy,"\u2740",B.K,!0,!1,!0,!1)
D.dB2=w([B.cq,F.mT],x.O)
D.bN2=new C.uW("modern","Modern","Dark, bold, left-aligned",D.dB2,B.aI,B.c,"",B.aP,!1,!0,!1,!1)
D.a5z=w([D.bN6,D.bN1,D.bN0,D.bN3,D.bN5,D.bN_,D.bN4,D.bN2],A.as("N<uW>"))
D.cRG=w(["Nairobi","Lagos","Accra","Kampala","Dar es Salaam","Kigali","Addis Ababa","Dakar"],x.s)
D.dAQ=w(["I am because we are","Good morning","Big river","Come and eat"],x.s)
D.bNh=new C.lL('What does "Ubuntu" mean?',D.dAQ,0,"Ubuntu means a person is a person through other people.","Listen, children. Ubuntu is an old word: I am because we are. Nobody grows alone.","culture",20)
D.d4H=w(["Bibi","Babu","Dada","Kaka"],x.s)
D.bNk=new C.lL("In Swahili, what do we call a grandmother?",D.d4H,0,"Bibi is grandmother. Babu is grandfather.","Your grandmother is Bibi, and your grandfather is Babu. Say it with respect.","culture",20)
D.d4y=w(["Babu","Mama","Baba","Dada"],x.s)
D.bNf=new C.lL("In Swahili, what do we call a grandfather?",D.d4y,0,"Babu is grandfather.","Babu is the grandfather, the one who keeps the old stories.","culture",20)
D.d62=w(["Dada","Kaka","Bibi","Mtoto"],x.s)
D.bNj=new C.lL("What is a sister called in Swahili?",D.d62,0,"Dada is sister. Kaka is brother.","A sister is Dada and a brother is Kaka. Brothers and sisters carry each other.","culture",20)
D.dbF=w(["Kaka","Dada","Babu","Mzee"],x.s)
D.bNg=new C.lL("What is a brother called in Swahili?",D.dbF,0,"Kaka is brother.","A brother is Kaka. Look after your Kaka and your Dada.","culture",20)
D.d4x=w(["Baba","Mama","Bibi","Kaka"],x.s)
D.bNr=new C.lL("Which word means father in Swahili?",D.d4x,0,"Baba is father and Mama is mother.","Baba is father and Mama is mother. They are the roots of the home.","culture",20)
D.dC4=w(["Unity is strength","Rain is coming","The market is open","The night is long"],x.s)
D.bNq=new C.lL('"Umoja ni nguvu" means...',D.dC4,0,"Together we are strong.","Umoja ni nguvu: unity is strength. One stick breaks, but a bundle of sticks does not.","culture",20)
D.dyH=w(["Little by little fills the measure","Big rivers need bridges","Cows love green grass","Fire needs wood"],x.s)
D.bNs=new C.lL('"Haba na haba hujaza kibaba" teaches us...',D.dyH,0,"Small steps add up to great things.","Haba na haba hujaza kibaba: little by little fills the measure. Patience builds a family.","culture",20)
D.d96=w(["Everyone helps to raise the children","Villages must be big","Children build houses","Only parents teach"],x.s)
D.bNp=new C.lL('The African saying "It takes a village to raise a child" means...',D.d96,0,"Aunts, uncles, elders and neighbours all help.","It takes a whole village to raise a child. Aunties, uncles, elders and neighbours all teach.","culture",20)
D.dCn=w(["The elders","The market","The river","The drum"],x.s)
D.bNl=new C.lL("Who is the traditional keeper of the family stories?",D.dCn,0,"Elders hold the memory of the family.","The elders are a library that walks. When an elder is gone, a library burns, so we listen while we can.","culture",20)
D.cW_=w(["To share stories and wisdom","To race each other","To hide from the sun","To count cows"],x.s)
D.bNi=new C.lL("Why do families sit round the fire at night?",D.cW_,0,"The fire is where the old teach the young.","At night we sit round the fire. The flames are warm, and the stories are warmer.","culture",20)
D.dB4=w(["Let us all pull together","A kind of fish","A long road","A rain dance"],x.s)
D.bNn=new C.lL('What does "Harambee" mean?',D.dB4,0,"Harambee: everyone pulls together.","Harambee! It means let us all pull together, like many hands on one rope.","culture",20)
D.deT=w(["An elder","A baby","A market","A cow"],x.s)
D.bNm=new C.lL('"Mzee" is a respectful word for...',D.deT,0,"We honour our Mzee.","Mzee is how we greet an elder with honour. We bow our heads and listen.","culture",20)
D.dvJ=w(["Respect for an elder","Hunger","Sleepiness","A race"],x.s)
D.bNo=new C.lL('What does "Shikamoo" show?',D.dvJ,0,"Children greet elders with Shikamoo, and the elder answers Marahaba.","Shikamoo is how a child greets an elder, and the elder says Marahaba. Respect travels both ways.","culture",20)
D.aB0=w([D.bNh,D.bNk,D.bNf,D.bNj,D.bNg,D.bNr,D.bNq,D.bNs,D.bNp,D.bNl,D.bNi,D.bNn,D.bNm,D.bNo],x.J)
D.d_q=w([90,360],x.n)
D.d28=w([B.bV,B.bm],x.O)
D.brZ=new A.u(1,0.9372549019607843,0.9647058823529412,0.9372549019607843,B.q)
D.d2R=w([D.ah_,D.brZ],x.O)
D.d3D=w([-1,-0.3,0.4,1],x.n)
D.d4D=w([0,0.45,0.72,0.92,1],x.n)
D.bm1=new A.u(1,0.054901960784313725,0.10196078431372549,0.09019607843137255,B.q)
D.d51=w([D.bm1,B.by],x.O)
D.bjK=new A.u(1,0.4196078431372549,0.1803921568627451,0.37254901960784315,B.q)
D.aly=new A.u(1,0.8784313725490196,0.5411764705882353,0.27058823529411763,B.q)
D.d5H=w([B.dC,D.bjK,D.aly],x.O)
D.d6Q=w([B.bc,B.fy,B.pm],x.O)
D.bmC=new A.u(1,0.23137254901960785,0.16862745098039217,0.20392156862745098,B.q)
D.buv=new A.u(1,0.22745098039215686,0.1568627450980392,0.1411764705882353,B.q)
D.bjp=new A.u(1,0.1411764705882353,0.09019607843137255,0.0784313725490196,B.q)
D.d6W=w([D.bmC,D.buv,D.bjp],x.O)
D.d7i=w(["Rewrite the whole book in natural, professional Swahili","Correct the spelling in the whole book",'Change the word "tree" to the right Swahili word',"Use simple words everyone understands","Make every page a little shorter"],x.s)
D.d7r=w(["Really, Babu?","Eh! I did not know that.","Tell us more!","Wow...","Mmm, I see.","Ooh, that is a good one."],x.s)
D.hNm=new C.aev(78,424,48,44,56)
D.hNk=new C.aev(214,396,34,34,42)
D.hNl=new C.aev(442,452,56,50,64)
D.aC_=w([D.hNm,D.hNk,D.hNl],A.as("N<aev>"))
D.d81=w(["Farmer","Teacher","Nurse","Driver","Builder","Trader","Doctor","Tailor"],x.s)
D.biF=new A.u(1,0.4196078431372549,0.19607843137254902,0.08627450980392157,B.q)
D.bop=new A.u(1,0.2901960784313726,0.13333333333333333,0.06274509803921569,B.q)
D.dEh=w([D.aiT,D.biF,D.bop],x.O)
D.bN7=new C.uX("leather","Leather",D.dEh,"vintage")
D.dg_=w([B.di,B.Gn,Al.ZO],x.O)
D.bNe=new C.uX("midnight","Midnight",D.dg_,"starry")
D.d6R=w([B.eP,B.ep,B.lB],x.O)
D.bNd=new C.uX("forest","Forest",D.d6R,"story")
D.dGx=w([B.eF,B.eE,B.kl],x.O)
D.bNa=new C.uX("burgundy","Burgundy",D.dGx,"royal")
D.cOa=w([B.ax,B.mN,B.nj],x.O)
D.bNb=new C.uX("royal","Royal",D.cOa,"royal")
D.d9F=w([B.bx,B.cq,F.mT],x.O)
D.bN8=new C.uX("charcoal","Charcoal",D.d9F,"geo")
D.dEr=w([B.ch,B.e2,B.yB],x.O)
D.bNc=new C.uX("sunset","Sunset",D.dEr,"sunset")
D.dFd=w([B.fy,B.yD,B.ZS],x.O)
D.bN9=new C.uX("ocean","Ocean",D.dFd,"band")
D.A6=w([D.bN7,D.bNe,D.bNd,D.bNa,D.bNb,D.bN8,D.bNc,D.bN9],A.as("N<uX>"))
D.dab=w(["classic","ornate","parchment","minimal","midnight","emerald","rose","modern"],x.s)
D.daR=w([B.ao,B.aM,B.a_],x.O)
D.dcn=w([B.eE,B.ep,B.di,B.jp,B.yF,B.cW,B.jU,B.cS,B.de],x.O)
D.dco=w(["Make the cover dark blue with silver letters","Put the title at the top and make it bigger","Use a star sky and a heart picture","Add our family name under the title"],x.s)
D.fuW=new A.d_(B.dK,B.dU,8)
D.dcz=w([D.fuW],x.F)
D.ddP=w([B.ca,B.e2,B.kj],x.O)
D.bkz=new A.u(1,0.0196078431372549,0.03137254901960784,0.12156862745098039,B.q)
D.boH=new A.u(1,0.22745098039215686,0.16470588235294117,0.3843137254901961,B.q)
D.bsR=new A.u(1,0.5411764705882353,0.2901960784313726,0.3686274509803922,B.q)
D.de4=w([D.bkz,G.akg,D.boH,D.bsR,D.aly],x.O)
D.deo=w(["each","pcs","boxes","bags","hours","days","sq ft","gallons","lbs","ft","other"],x.s)
D.deF=w(["Yes! \ud83c\udf89","Hongera!","We did it!","Eeh, well done!"],x.s)
D.bi0=new A.u(1,0.8509803921568627,0.6431372549019608,0.2549019607843137,B.q)
D.bo0=new A.u(1,0.5411764705882353,0.35294117647058826,0.11764705882352941,B.q)
D.dfd=w([D.bi0,D.aim,D.bo0],x.O)
D.dfV=w([B.ca,B.hK],x.O)
D.dg0=w([G.nm,B.ie,G.ah9,B.cU],x.O)
D.dhE=w([B.cU,G.nm,B.ie,D.lA,B.cU],x.O)
D.din=w([B.aW,B.C9,B.yt],x.O)
D.eXO=new A.y(-0.65,0.6)
D.faj=new A.y(-0.2,0.95)
D.fbC=new A.y(0.25,0.95)
D.f0o=new A.y(0.7,0.6)
D.fcd=new A.y(1,0.1)
D.dje=w([Az.Vw,D.eXO,D.faj,D.fbC,D.f0o,D.fcd],x.G)
D.bqO=new A.u(1,0.5411764705882353,0.35294117647058826,0.2823529411764706,B.q)
D.bx6=new A.u(1,0.4196078431372549,0.25098039215686274,0.20392156862745098,B.q)
D.blB=new A.u(1,0.24705882352941178,0.1450980392156863,0.18823529411764706,B.q)
D.djl=w([D.bqO,D.bx6,D.blB],x.O)
D.djr=w([B.bN,B.c7,B.dM,B.aW],x.O)
D.dk_=w([B.i_,B.ch,B.wt],x.O)
D.dkp=w(["kahoot","fire","catch","plant","who","journey","lineup","school"],x.s)
D.dkC=w([B.fC,B.cW],x.O)
D.bsj=new A.u(1,0.1411764705882353,0.2980392156862745,0.21176470588235294,B.q)
D.dl5=w([D.bsj,D.agY],x.O)
D.dlh=w([B.cR,B.fB,B.fL],x.O)
D.dlt=w([B.aI,B.bm,B.di],x.O)
D.dm4=w([B.em,B.dm,B.ep],x.O)
D.dms=w([B.dY,B.di,B.Gn],x.O)
D.dmw=w([B.bv,B.mK,B.de],x.O)
D.dmO=w(["\ud83e\udd47","\ud83e\udd48","\ud83e\udd49"],x.s)
D.brx=new A.u(1,0.6352941176470588,0.4745098039215686,0.24313725490196078,B.q)
D.bpG=new A.u(1,0.27450980392156865,0.20392156862745098,0.12156862745098039,B.q)
D.dna=w([D.brx,D.aii,D.bpG],x.O)
D.do1=w(["7","3","+","42","\u03c0","\u2211"],x.s)
D.dp9=w([1,0,7,6,3,2],x.t)
D.a6z=w(["leather","linen","plain","stars","rays"],x.s)
D.dpl=w([0.5,2,3.6],x.n)
D.dpW=w(["Pole, child. Listen again:","Do not worry. Even elders learn twice:","Eh, so close! Remember:"],x.s)
D.bVf=new A.Z(983781,"MaterialIcons",!1)
D.aDu=w([B.Q_,B.hA,B.kU,B.ij,F.asR,B.I5,B.qY,D.bVf,I.asw,B.Dl,B.r2,B.mX],A.as("N<Z>"))
D.a6D=w(["double","single","corners","none"],x.s)
D.bMX=new C.zJ("Little Seed","\ud83c\udf31",0)
D.bMZ=new C.zJ("Young Listener","\ud83d\udc42",40)
D.bMY=new C.zJ("Storyteller","\ud83e\ude98",120)
D.bMW=new C.zJ("Village Pride","\ud83c\udfe1",300)
D.bMU=new C.zJ("Keeper of Roots","\ud83c\udf33",700)
D.bMV=new C.zJ("Elder of the Fire","\ud83d\udd25",1500)
D.aDw=w([D.bMX,D.bMZ,D.bMY,D.bMW,D.bMU,D.bMV],A.as("N<zJ>"))
D.drc=w([B.cV,B.br,B.cS],x.O)
D.drt=w([],x.C)
D.DV=w([],x.u)
D.aNN=new A.k(225,528)
D.eZv=new A.y(D.aNN,1)
D.eAK=new A.k(350,548)
D.f5a=new A.y(D.eAK,0.95)
D.aNH=new A.k(158,656)
D.f53=new A.y(D.aNH,1.12)
D.eBw=new A.k(92,544)
D.eUV=new A.y(D.eBw,0.93)
D.eAN=new A.k(398,614)
D.f0M=new A.y(D.eAN,1.04)
D.eAB=new A.k(318,662)
D.eQ4=new A.y(D.eAB,1.1)
D.a6M=w([D.eZv,D.f5a,D.f53,D.eUV,D.f0M,D.eQ4],A.as("N<+(k,F)>"))
D.dtF=w(["Vizuri sana! That is very good.","Hongera! Congratulations, my child.","Safi! You listened well.","Asante, child. The fire is proud of you."],x.s)
D.dud=w(["\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe","\ud83d\udc69\ud83c\udfff","\ud83d\udc69\ud83c\udffd","\ud83d\udc69\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc69\ud83c\udffe\u200d\ud83e\uddb3","\ud83d\udc69\ud83c\udfff\u200d\ud83e\uddb3","\ud83e\uddd5","\ud83d\udc69\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc69\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc69\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dvn=w([B.cU,G.nm,B.ie,D.lA,B.cU,B.ie],x.O)
D.dwP=w([B.av,B.fB,B.jp],x.O)
D.dxd=w([-17,17],x.n)
D.dxx=w([-70,58],x.n)
D.dxz=w([-70,-30,20],x.n)
D.dyE=w([B.bv,B.mK,B.a_V],x.O)
D.dyW=w(["\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffd\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe","\ud83d\udc68\ud83c\udfff","\ud83d\udc68\ud83c\udffd","\ud83e\uddd4\u200d\u2642\ufe0f","\ud83d\udc68\ud83c\udffe\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udfff\u200d\ud83e\uddb2","\ud83d\udc68\ud83c\udffb\u200d\ud83e\uddb1","\ud83d\udc68\ud83c\udffe\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffd\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udfff\u200d\ud83d\udcbc","\ud83d\udc68\ud83c\udffe\u200d\ud83c\udf93","\ud83d\udc68\ud83c\udffd\u200d\ud83c\udf93"],x.s)
D.dVG=new C.mh("construction","Construction","Jobsite & builds",B.r1)
D.dVN=new C.mh("house","Home Build","Houses & rooms",B.x2)
D.dVD=new C.mh("grocery","Grocery","Store & pantry",B.a48)
D.dVC=new C.mh("calculator","Calculations","Math & estimates",O.ar5)
D.dVL=new C.mh("lumber","Materials","Lumber & supplies",B.I2)
D.dVz=new C.mh("kitchen","Kitchen","Remodel & meals",A7.Qs)
D.bVb=new A.Z(983756,"MaterialIcons",!1)
D.dVE=new C.mh("landscape","Landscaping","Yard & garden",D.bVb)
D.dVy=new C.mh("plumbing","Plumbing","Pipes & water",B.pR)
D.dVO=new C.mh("electrical","Electrical","Wiring & power",B.hy)
D.dVw=new C.mh("store","Retail Shop","Daily business",B.k1)
D.dVx=new C.mh("paint_remodel","Paint & Remodel","Colors & walls",A7.Qn)
D.bUw=new A.Z(983311,"MaterialIcons",!1)
D.dVK=new C.mh("roofing","Roofing","Roofs & exteriors",D.bUw)
D.bVp=new A.Z(983986,"MaterialIcons",!1)
D.dVv=new C.mh("warehouse","Warehouse","Storage & stock",D.bVp)
D.dVI=new C.mh("vehicles","Vehicles","Fleet & transport",B.Dh)
D.bSn=new A.Z(62785,"MaterialIcons",!1)
D.dVB=new C.mh("farm","Farm","Crops & livestock",D.bSn)
D.dVA=new C.mh("restaurant","Restaurant","Food & catering",B.v8)
D.dVH=new C.mh("tools","Tools","Workshop gear",B.Dd)
D.dVM=new C.mh("wallet","Cash & Wallet","Quick spending",B.lH)
D.dVJ=new C.mh("concrete","Concrete","Foundation work",F.arx)
D.dVF=new C.mh("blueprint","Blueprint","Plans & design",Ax.ar_)
D.a7c=w([D.dVG,D.dVN,D.dVD,D.dVC,D.dVL,D.dVz,D.dVE,D.dVy,D.dVO,D.dVw,D.dVx,D.dVK,D.dVv,D.dVI,D.dVB,D.dVA,D.dVH,D.dVM,D.dVJ,D.dVF],A.as("N<mh>"))
D.dzC=w([B.bs,B.br],x.O)
D.dAu=w([B.jc,B.pn,B.e0],x.O)
D.aj6=new A.u(1,0.8862745098039215,0.10588235294117647,0.23529411764705882,B.q)
D.ak4=new A.u(1,0.07450980392156863,0.40784313725490196,0.807843137254902,B.q)
D.bq0=new A.u(1,0.8470588235294118,0.6196078431372549,0,B.q)
D.bhv=new A.u(1,0.14901960784313725,0.5372549019607843,0.047058823529411764,B.q)
D.aEG=w([D.aj6,D.ak4,D.bq0,D.bhv],x.O)
D.dBI=w(["Oooh!","Pole!","Eh, so close!"],x.s)
D.a7l=w(["top","middle","bottom"],x.s)
D.dDm=w([B.cv,B.bm,B.di],x.O)
D.aEY=w(["\u25b2","\u25c6","\u25cf","\u25a0"],x.s)
D.bba=new A.ad(0,B.I,B.b9,B.J,14)
D.aF1=w([D.bba],x.V)
D.boX=new A.u(1,0.22745098039215686,0.18823529411764706,0.25098039215686274,B.q)
D.dE9=w([D.ahB,D.a_U,D.boX],x.O)
D.dEa=w([B.be,B.dm,B.ep],x.O)
D.eAk=new A.k(24,-8)
D.eB2=new A.k(48,0)
D.eAg=new A.k(24,6)
D.dG_=w([B.J,D.eAk,D.eB2,D.eAg],x.g)
D.dGq=w(["Rewrite this page in natural, professional Swahili","Correct the spelling","Rewrite this page in simpler words","Add a paragraph about the family farm","Make this page shorter"],x.s)
D.ewN={top:0,middle:1,bottom:2}
D.dJP=new A.bk(D.ewN,["Top","Middle","Bottom"],x.r)
D.ewi={double:0,single:1,corners:2,none:3}
D.dJV=new A.bk(D.ewi,["Double line","One line","Corners","None"],x.r)
D.exy={leather:0,linen:1,plain:2,stars:3,rays:4}
D.dLz=new A.bk(D.exy,["Leather","Linen","Smooth","Stars","Light rays"],x.r)
D.dLL=new A.bk(B.i4,[],A.as("bk<G,+(m,m)>"))
D.ewD={gold:0,silver:1,rose:2,white:3,copper:4,black:5}
D.E8=new A.bk(D.ewD,[4293444714,4293257195,4293961912,4294967295,4292905548,4279310375],A.as("bk<m,G>"))
D.dQ4=new H.Ob(32,null)
D.dQ5=new H.Ob(40,null)
D.dQ6=new H.Ob(46,null)
D.aNg=new C.auA(null)
D.ezb=new A.k(0,40)
D.ezc=new A.k(0,412)
D.ezf=new A.k(0,900)
D.ezo=new A.k(0,-34)
D.ezp=new A.k(0,-46)
D.ezr=new A.k(0,-74)
D.ezu=new A.k(100,300)
D.ezv=new A.k(10,14)
D.ezy=new A.k(10,-10)
D.ezD=new A.k(10,-46)
D.ezE=new A.k(10,-58)
D.ezF=new A.k(116,442)
D.ezH=new A.k(11,-1)
D.ezI=new A.k(11,-10)
D.ezJ=new A.k(11,-21)
D.aNC=new A.k(11,-60)
D.ezQ=new A.k(14,-2)
D.ezR=new A.k(150,520)
D.a9A=new A.k(150,592)
D.ezU=new A.k(15,-15)
D.ezV=new A.k(16,-1)
D.ezY=new A.k(190,444)
D.eA0=new A.k(1,5)
D.eA8=new A.k(21,-78)
D.eA9=new A.k(222,615)
D.K7=new A.k(225,300)
D.a9C=new A.k(225,574)
D.eAj=new A.k(24,-52)
D.eAl=new A.k(250,210)
D.eAw=new A.k(2,-56)
D.aNR=new A.k(300,0)
D.eAx=new A.k(300,440)
D.eAA=new A.k(318,476)
D.eAD=new A.k(324,144)
D.a9F=new A.k(332,150)
D.eAF=new A.k(335,585)
D.eAG=new A.k(338,140)
D.eAH=new A.k(340,158)
D.eAJ=new A.k(34,-60)
D.EC=new A.k(36,-24)
D.eAL=new A.k(372,470)
D.eAM=new A.k(390,455)
D.eAV=new A.k(42,468)
D.eAW=new A.k(431,510)
D.eAX=new A.k(431,520)
D.eAY=new A.k(45,-92)
D.eAZ=new A.k(46,20)
D.eB_=new A.k(46,-92)
D.eB0=new A.k(46,-94)
D.eB1=new A.k(47,-4)
D.eB3=new A.k(48,-4)
D.eBa=new A.k(4,-26)
D.eBi=new A.k(60,455)
D.eBr=new A.k(8,14)
D.eBv=new A.k(8,-76)
D.eBx=new A.k(95,575)
D.eBy=new A.k(98,-24)
D.eBA=new A.k(9,-2)
D.eBB=new A.k(9,-58)
D.aO_=new A.k(9,-79)
D.eBC=new A.k(9,-9)
D.eCh=new A.k(16.5,8)
D.eCj=new A.k(3.2,0)
D.eCk=new A.k(-16.5,8)
D.eCr=new A.k(16.5,2)
D.eCu=new A.k(-3.2,0)
D.eCC=new A.k(9.5,6)
D.eCF=new A.k(-10,14)
D.eCG=new A.k(-10,-12)
D.eCH=new A.k(-10,-58)
D.eCJ=new A.k(-11,-10)
D.eCL=new A.k(-11,-60)
D.eCM=new A.k(-12,-14)
D.eCN=new A.k(-12,-16)
D.eCS=new A.k(-14,-2)
D.eCV=new A.k(-15,-15)
D.eCW=new A.k(-15,-3)
D.eCY=new A.k(-16,-1)
D.eDd=new A.k(-24,-52)
D.eDm=new A.k(-2,-34)
D.eDn=new A.k(-2,-38)
D.eDp=new A.k(-30,-100)
D.a9I=new A.k(-36,-24)
D.eDA=new A.k(-4,-26)
D.eDC=new A.k(-4,-6)
D.eDL=new A.k(-8,-3)
D.eDM=new A.k(-8,-48)
D.eDP=new A.k(-9,-2)
D.eDR=new A.k(-9,-58)
D.eDS=new A.k(-9,-79)
D.eDT=new A.k(-9,-9)
D.eDW=new A.k(-9.5,6)
D.eE9=new A.k(-16.5,2)
D.h3F=new A.D("Write a new book",null,B.hr,null,B.K,null,null,null,null,null,null,null)
D.eEI=new A.C(B.lh,D.h3F,null)
D.hhJ=new A.D("Tap to go on",null,B.vS,null,null,null,null,null,null,null,null,null)
D.eF4=new A.C(B.kQ,D.hhJ,null)
D.at_=new A.ae(B.i2,18,B.c,null,null,null)
D.fXL=new A.D("Add",null,B.lS,null,null,null,null,null,null,null,null,null)
D.djG=w([D.at_,B.p1,D.fXL],x.p)
D.fs1=new A.c2(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.djG,null)
D.eF7=new A.C(B.nD,D.fs1,null)
D.eF9=new A.C(E.amJ,Ac.Z6,null)
D.fRt=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_T=new A.D("New Project",null,D.fRt,null,null,null,null,null,null,null,null,null)
D.dos=w([D.at_,B.aa,D.h_T],x.p)
D.fs3=new A.c2(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dos,null)
D.eFo=new A.C(B.hj,D.fs3,null)
D.h2q=new A.D("Choose your header",null,A3.vR,null,null,null,null,null,null,null,null,null)
D.eFK=new A.C(B.ih,D.h2q,null)
D.bgI=new A.fm(2.2,null,null,null,null,B.cW,null,null,null,null)
D.fxK=new A.a6(22,22,D.bgI,null)
D.beR=new A.cv(B.A,null,null,D.fxK,null)
D.eFP=new A.C(E.amH,D.beR,null)
D.bFL=new A.R(14,2,14,6)
D.hfT=new A.D("The top of your book. Tap a design to see it.",null,W.rr,null,null,null,null,null,null,null,null,null)
D.eFQ=new A.C(D.bFL,D.hfT,null)
D.h1z=new A.D("\ud83c\udfc6 A new record!",null,B.h8,null,null,null,null,null,null,null,null,null)
D.eFS=new A.C(B.kQ,D.h1z,null)
D.eHs=new A.j4(1,0.9098039215686274,0.9607843137254902,0.9137254901960784)
D.eHw=new A.j4(1,0.8784313725490196,0.8784313725490196,0.8784313725490196)
D.aOH=new A.j4(1,0.9607843137254902,0.48627450980392156,0)
D.Kf=new A.j4(1,0.8274509803921568,0.1843137254901961,0.1843137254901961)
D.AH=new A.j4(1,0.1803921568627451,0.49019607843137253,0.19607843137254902)
D.eHC=new A.j4(1,0.12941176470588237,0.12941176470588237,0.12941176470588237)
D.hPy=new C.bk7(null)
D.bAI=new A.mX(D.hPy,null,B.aw,null,null)
D.aSl=new A.cS(0,0,0,0,null,null,D.bAI,null)
D.fXM=new A.D("\ud83c\udfc5",null,B.ac_,null,null,null,null,null,null,null,null,null)
D.eM0=new A.cS(null,0,-34,null,null,null,D.fXM,null)
D.eUy=new A.y("E","Sit by the fire again")
D.f_m=new A.y("C","Good Learner")
D.f3_=new A.y("D","Still Growing")
D.f7V=new A.y(-42,42)
D.f9l=new A.y("B","Faithful Listener")
D.fbE=new A.y("A","Keeper of the Family")
D.feX=new A.aX(-17,0.7,0)
D.ffx=new A.aX(-8,0.95,1.3)
D.fgF=new A.aX(18,0.65,5.2)
D.fgH=new A.aX(0,1.15,2.6)
D.fh0=new A.aX(9,0.9,3.9)
D.fiZ=new A.aY([0,0,1,1])
D.aTW=new A.a1(0,0,520,160)
D.fp3=new A.a1(10,612,440,618)
D.fp4=new A.a1(10,612,440,628)
D.fp7=new A.a1(14,-64,34,-12)
D.fpa=new A.a1(300,336,350,348)
D.aaB=new A.a1(30,96,420,346)
D.fpb=new A.a1(30,-9,46,1)
D.fpc=new A.a1(4,2,11,14)
D.fpe=new A.a1(-8,-12.5,8,-7)
D.fpf=new A.a1(-16.5,-21,16.5,1)
D.fpg=new A.a1(60,342,88,348)
D.Vx=new A.a1(66,-66,94,-36)
D.fph=new A.a1(6,8,10,14)
D.fpk=new A.a1(95,343,115,348)
D.fpl=new A.a1(-6.5,-74,6.5,-58)
D.fpt=new A.a1(-100,-74,100,-12)
D.fpu=new A.a1(-10,8,-6,14)
D.fpv=new A.a1(-11,2,-4,14)
D.fpw=new A.a1(-11,-70,11,-56)
D.fpD=new A.a1(-13,-24,13,-4)
D.fpK=new A.a1(-15,-21,15,0)
D.fpN=new A.a1(-16,-21,16,1)
D.fpO=new A.a1(-16,-21,16,2)
D.fpR=new A.a1(-16,-26,16,-6)
D.fpY=new A.a1(-230,-26,230,26)
D.fqm=new A.a1(-38,-26,12,-6)
D.fqp=new A.a1(-3,-70,3,-63)
D.fqq=new A.a1(-44,-22,44,0)
D.fqs=new A.a1(-46,-9,-30,1)
D.aU_=new A.a1(-80,-190,80,20)
D.fqz=new A.a1(-8,-26,40,-6)
D.fqA=new A.a1(-98,-80,92,-75)
D.fqB=new A.a1(-9,-15,9,-9)
D.hfr=new A.D("Let the AI write it from your tree",null,B.kd,null,B.K,null,null,null,null,null,null,null)
D.bO2=new A.d2(1,B.cf,D.hfr,null)
D.dfU=w([E.QV,B.aa,D.bO2],x.p)
D.frF=new A.c2(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.dfU,null)
D.fXp=new A.D("Save member",null,B.cl,null,null,null,null,null,null,null,null,null)
D.dxg=w([D.atQ,B.aa,D.fXp],x.p)
D.frQ=new A.c2(B.aK,B.bd,B.j,B.m,null,B.p,null,0,D.dxg,null)
D.bZT=new A.ae(B.jz,14,B.b5,null,null,null)
D.fLb=new A.I(!0,B.b5,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0j=new A.D("Cashier",null,D.fLb,null,null,null,null,null,null,null,null,null)
D.doZ=w([D.bZT,B.b8,D.h0j],x.p)
D.frU=new A.c2(B.aK,B.e,B.O,B.m,null,B.p,null,0,D.doZ,null)
D.fXq=new A.D("Transfer & settings",null,B.dl,null,null,null,null,null,null,null,null,null)
D.bLL=new A.bz(1,B.ba,D.fXq,null)
D.d6c=w([D.atq,B.ar,D.bLL],x.p)
D.frV=new A.c2(B.aK,B.e,B.j,B.m,null,B.p,null,0,D.d6c,null)
D.fws=new A.au(16,40)
D.fwx=new A.au(22,64)
D.fwD=new A.au(280,88)
D.fxp=new A.a6(30,null,null,null)
D.bgx=new A.fm(2.5,null,null,null,null,B.b3,null,null,null,null)
D.fxN=new A.a6(22,22,D.bgx,null)
D.fWw=new A.D("The teacher is writing\u2026",null,B.B2,null,null,null,null,null,null,null,null,null)
D.bfX=new A.cv(B.A,null,null,D.fWw,null)
D.hJn=new A.b9("w",x.W)
D.fxQ=new A.a6(null,56,D.bfX,D.hJn)
D.fyC=new A.iq(5,8,8,1,null)
D.fyK=new A.iq(2,12,12,1.05,null)
D.h_Z=new A.D("Please enter a family tree name.",null,null,null,null,null,null,null,null,null,null,null)
D.fzt=new A.b3(D.h_Z,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h0e=new A.D("Your shelf is full: six books is the most. Remove one to write another.",null,null,null,null,null,null,null,null,null,null,null)
D.aWj=new A.b3(D.h0e,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h8j=new A.D("Could not save project on this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fzX=new A.b3(D.h8j,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hiL=new A.D("All projects cleared",null,null,null,null,null,null,null,null,null,null,null)
D.fA1=new A.b3(D.hiL,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2o=new A.D("Syncing family trees with the database\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.fA8=new A.b3(D.h2o,null,null,null,null,null,null,null,null,null,null,null,null,B.fN,!1,null,null,null,B.t,null)
D.hg3=new A.D("Your new book is on the shelf.",null,null,null,null,null,null,null,null,null,null,null)
D.aWo=new A.b3(D.hg3,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h2m=new A.D("Give the game a name and write at least 2 complete questions (a question, two or more answers, and the right one chosen).",null,null,null,null,null,null,null,null,null,null,null)
D.fAy=new A.b3(D.h2m,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fY0=new A.D("Choose male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fAA=new A.b3(D.fY0,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h5X=new A.D("You can make two games at most. Delete one to make another.",null,null,null,null,null,null,null,null,null,null,null)
D.fAG=new A.b3(D.h5X,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hjt=new A.D("Saved to QR Code Generator \u2192 Saved (NGMY Family Tree).",null,null,null,null,null,null,null,null,null,null,null)
D.fBm=new A.b3(D.hjt,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.her=new A.D("Project saved, but the photo could not be stored. Try choosing the photo again.",null,null,null,null,null,null,null,null,null,null,null)
D.fBK=new A.b3(D.her,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.hiP=new A.D("Choose whether this person is male or female.",null,null,null,null,null,null,null,null,null,null,null)
D.fBN=new A.b3(D.hiP,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h9U=new A.D("Could not save imported project to this device. Please try again.",null,null,null,null,null,null,null,null,null,null,null)
D.fBP=new A.b3(D.h9U,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4f=new A.D("Please enter a project name.",null,null,null,null,null,null,null,null,null,null,null)
D.fBQ=new A.b3(D.h4f,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h4g=new A.D("Could not read that project QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fCQ=new A.b3(D.h4g,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h00=new A.D("Enter a name and an amount greater than 0.",null,null,null,null,null,null,null,null,null,null,null)
D.fD6=new A.b3(D.h00,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h21=new A.D("Could not open that file.",null,null,null,null,null,null,null,null,null,null,null)
D.fDq=new A.b3(D.h21,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h9n=new A.D("Enter a name.",null,null,null,null,null,null,null,null,null,null,null)
D.fDH=new A.b3(D.h9n,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.h52=new A.D("Enter an amount greater than zero.",null,null,null,null,null,null,null,null,null,null,null)
D.fDI=new A.b3(D.h52,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,!1,null,null,null,B.t,null)
D.fQe=new A.I(!0,B.bG,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFg=new A.f_("\u2665",null,null,B.d5,null,null,null,null,null,null,D.fQe)
D.fNr=new A.I(!0,B.aQ,null,null,null,null,28,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFt=new A.f_("Today: how well do you know the family?",null,null,B.d5,null,null,null,null,null,null,D.fNr)
D.fFI=new A.I(!0,B.qp,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fGP=new A.I(!0,D.kK,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHb=new A.I(!0,D.kK,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHf=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHn=new A.I(!0,D.fA,null,null,null,null,15,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHx=new A.I(!0,D.fA,null,null,null,null,13,B.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHS=new A.th(!0,B.tK,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI5=new A.I(!0,B.cU,null,null,null,null,10.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI9=new A.I(!0,D.kK,null,null,null,null,18,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIa=new A.I(!0,B.cU,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIf=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIi=new A.I(!0,B.cU,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIQ=new A.I(!0,B.b5,null,null,null,null,26,B.u,null,-0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIR=new A.I(!0,B.af,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIT=new A.I(!0,B.aQ,null,null,null,null,15.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJj=new A.I(!0,B.c,null,null,null,null,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXB=new A.I(!0,B.aR,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXC=new A.I(!0,D.lz,null,null,null,null,12.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJK=new A.I(!0,B.cU,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ac3=new A.th(!0,B.V4,null,null,null,null,B.dG,9.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ws=new A.I(!0,B.cU,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJT=new A.I(!0,B.a_,null,null,null,null,12.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJY=new A.I(!0,D.fA,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKp=new A.I(!0,B.c,null,null,null,null,20,B.u,null,0.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLu=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXM=new A.I(!0,D.fA,null,null,null,null,14.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLN=new A.I(!0,B.af,null,null,null,null,12,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLZ=new A.I(!0,D.fA,null,null,null,null,null,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM0=new A.I(!0,null,null,null,null,null,8,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM6=new A.I(!0,L.j0,null,null,null,null,16.5,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXQ=new A.I(!0,D.fA,null,null,null,null,14.5,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fN2=new A.I(!0,D.fA,null,null,null,null,13,B.u,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNk=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNm=new A.I(!0,B.a_,null,null,null,null,13,B.a6,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNo=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNM=new A.I(!0,B.c,null,null,null,null,20,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,A9.J2,null,null,null)
D.aY4=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOa=new A.I(!0,B.a_,null,null,null,null,17,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOw=new A.I(!0,B.iD,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOV=new A.I(!0,B.bV,null,null,null,null,8,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fP_=new A.I(!0,B.bB,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPb=new A.I(!0,B.c,null,null,null,null,13.5,B.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPe=new A.I(!0,D.fA,null,null,null,null,17,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPm=new A.I(!0,D.Gw,null,null,null,null,40,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPx=new A.I(!0,B.b5,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPU=new A.I(!0,B.c,null,null,null,null,15.5,B.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQ1=new A.I(!0,B.af,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DM,null,null,null)
D.fQo=new A.I(!0,B.cU,null,null,null,null,130,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQw=new A.I(!0,B.cW,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQI=new A.I(!0,D.lA,null,null,null,null,13,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYs=new A.I(!0,D.fA,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Lw=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYu=new A.I(!0,B.cU,null,null,null,null,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DM,null,null,null)
D.fR0=new A.I(!0,B.bV,null,null,null,null,11,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fR4=new A.I(!0,G.nm,null,null,null,null,84,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRr=new A.I(!0,B.b5,null,null,null,null,13,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRI=new A.I(!0,D.fA,null,null,null,null,15,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fS4=new A.I(!0,B.c,null,null,null,null,null,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSt=new A.I(!0,D.fA,null,null,null,null,22,B.u,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSZ=new A.I(!0,D.fA,null,null,null,null,18,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fT3=new A.I(!0,B.ao,null,null,null,null,11.5,B.a6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTd=new A.I(!0,B.c,null,null,null,null,28,B.u,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acy=new A.I(!0,B.ao,null,null,null,null,12,B.a6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acC=new A.I(!0,D.lz,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUU=new A.I(!0,B.c,null,null,null,null,8.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVc=new A.I(!0,B.aQ,null,null,null,null,27,B.P,B.cJ,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVi=new A.I(!0,L.j0,null,null,null,null,23,B.u,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVo=new A.I(!0,L.j0,null,null,null,null,21,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVQ=new A.D("Time:",null,B.hV,null,null,null,null,null,null,null,null,null)
D.fWb=new A.D("\ud83c\udfae",null,I.acn,null,null,null,null,null,null,null,null,null)
D.fWc=new A.D("Themes",null,B.rq,null,null,null,null,null,null,null,null,null)
D.fWE=new A.D("\ud83c\udfb2",null,B.xR,null,null,null,null,null,null,null,null,null)
D.fWI=new A.D("Delete this game?",null,B.kd,null,null,null,null,null,null,null,null,null)
D.fWP=new A.D("Add Item",null,B.cl,null,null,null,null,null,null,null,null,null)
D.fLI=new A.I(!0,B.a_,null,null,null,null,22,B.F,null,-0.3,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXe=new A.D("Debt receipt",null,D.fLI,null,B.K,null,null,null,null,null,null,null)
D.aYH=new A.I(!0,B.ao,null,null,null,null,11,B.a6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXx=new A.D("Person who owes",null,D.aYH,null,null,null,null,null,null,null,null,null)
D.fYu=new A.D("Notes",null,B.acc,null,null,null,null,null,null,null,null,null)
D.fYY=new A.D("New Tree",null,null,null,null,null,null,null,null,null,null,null)
D.fKG=new A.I(!0,B.c,null,null,null,null,11,B.F,null,0.25,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZ_=new A.D("Share",null,D.fKG,null,null,null,null,null,null,null,null,null)
D.fZW=new A.D("Move your family trees",null,K.acv,null,null,null,null,null,null,null,null,null)
D.h_z=new A.D("Save invites",null,null,null,null,null,null,null,null,null,null,null)
D.h0d=new A.D("The cover design",null,null,null,null,null,null,null,null,null,null,null)
D.h0C=new A.D("SAVE",null,D.Lw,null,null,null,null,null,null,null,null,null)
D.h1e=new A.D("The round button is the right answer.",null,W.xN,null,null,null,null,null,null,null,null,null)
D.h1y=new A.D("Remove this book?",null,B.h8,null,null,null,null,null,null,null,null,null)
D.fRo=new A.I(!0,B.cU,null,null,null,null,17,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.DM,null,null,null)
D.h26=new A.D("Fireside Stories",null,D.fRo,null,null,null,null,null,null,null,null,null)
D.aZ5=new A.D("Download",null,B.cl,null,null,null,null,null,null,null,null,null)
D.h2L=new A.D("What should the AI do?",null,B.dl,null,null,null,null,null,null,null,null,null)
D.fKi=new A.I(!0,D.lz,null,null,null,null,13,B.u,null,4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h3_=new A.D("REPORT CARD",null,D.fKi,null,null,null,null,null,null,null,null,null)
D.h3M=new A.D("Calabash Catch",null,B.acu,null,null,null,null,null,null,null,null,null)
D.h4b=new A.D("Take photo",null,null,null,null,null,null,null,null,null,null,null)
D.h4B=new A.D("\ud83c\udfe1",null,B.F3,null,null,null,null,null,null,null,null,null)
D.h5f=new A.D("Ribbon bookmark",null,B.jK,null,null,null,null,null,null,null,null,null)
D.fSY=new A.I(!0,B.b5,null,null,null,null,15,B.u,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5H=new A.D("NGMY.ORG",null,D.fSY,null,B.K,null,null,null,null,null,null,null)
D.h6V=new A.D("Scan family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.fPf=new A.I(!0,B.c,null,null,null,null,13,B.a6,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7D=new A.D("Hold steady \u2014 worksheet QR scans instantly when in frame.",null,D.fPf,null,B.K,null,null,null,null,null,null,null)
D.h8M=new A.D("Delete",null,B.Wm,null,null,null,null,null,null,null,null,null)
D.h8N=new A.D("Scan project QR",null,null,null,null,null,null,null,null,null,null,null)
D.h8V=new A.D("Thumbnail",null,B.rq,null,null,null,null,null,null,null,null,null)
D.h9s=new A.D("Save the cover",null,B.d2,null,null,null,null,null,null,null,null,null)
D.h9x=new A.D("A question appears, and gourds with the answers fall from the baobab. Slide the basket and catch the RIGHT one. Three lives.",null,B.B9,null,B.K,null,null,null,null,null,null,null)
D.h9V=new A.D("Your photos",null,B.rq,null,null,null,null,null,null,null,null,null)
D.hab=new A.D("Create Project",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hax=new A.D("\u2b50 stars",null,As.Lp,null,null,null,null,null,null,null,null,null)
D.haL=new A.D("Design your cover",null,A3.vR,null,null,null,null,null,null,null,null,null)
D.haQ=new A.D("Gallery",null,null,null,null,null,null,null,null,null,null,null)
D.haT=new A.D("PICTURE",null,N.vW,null,null,null,null,null,null,null,null,null)
D.haV=new A.D("\ud83c\udfaf",null,D.WN,null,null,null,null,null,null,null,null,null)
D.hbg=new A.D("Paid",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hbi=new A.D("You can undo it right after.",null,W.xN,null,null,null,null,null,null,null,null,null)
D.hbP=new A.D("Print",null,B.vU,null,null,null,null,null,null,null,null,null)
D.hcc=new A.D("Amount owed",null,D.aYH,null,null,null,null,null,null,null,null,null)
D.hcs=new A.D("Got it",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hd0=new A.D("The whole book",null,null,null,null,null,null,null,null,null,null,null)
D.hd3=new A.D("Add to budget",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hds=new A.D("Debtor signature",null,B.acc,null,null,null,null,null,null,null,null,null)
D.hdF=new A.D("Change icon",null,B.acb,null,null,null,null,null,null,null,null,null)
D.hes=new A.D("MADE BY THE SYSTEM, FROM YOUR TREE",null,V.tY,null,null,null,null,null,null,null,null,null)
D.heS=new A.D("Family tree QR",null,B.d2,null,null,null,null,null,null,null,null,null)
D.heY=new A.D("Write a Kahoot-style game for your family. Everyone who opens this tree can play it. You can make 2 games at most.",null,B.WL,null,null,null,null,null,null,null,null,null)
D.hfi=new A.D("Download",null,B.vU,null,null,null,null,null,null,null,null,null)
D.hfj=new A.D("The person who planted this tree has not made a game yet.",null,An.xQ,null,null,null,null,null,null,null,null,null)
D.hfn=new A.D("Change",null,B.rq,null,null,null,null,null,null,null,null,null)
D.hg9=new A.D("Clear all",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hgc=new A.D("WHAT SHOULD IT CHANGE?",null,N.vW,null,null,null,null,null,null,null,null,null)
D.hgJ=new A.D("COLOUR",null,N.vW,null,null,null,null,null,null,null,null,null)
D.hgX=new A.D("Do it",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hh0=new A.D("Create Tree",null,B.cl,null,null,null,null,null,null,null,null,null)
D.hhb=new A.D("Give me another clue",null,D.Lw,null,null,null,null,null,null,null,null,null)
D.hi3=new A.D("Create Family Tree",null,B.fc,null,null,null,null,null,null,null,null,null)
D.hid=new A.D("THE TEACHER EXPLAINS THESE",null,V.tY,null,null,null,null,null,null,null,null,null)
D.fFH=new A.I(!0,E.kk,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hij=new A.D("Write the first page myself",null,D.fFH,null,null,null,null,null,null,null,null,null)
D.hiS=new A.D("Use this header",null,B.d2,null,null,null,null,null,null,null,null,null)
D.hiZ=new A.D("Create Project",null,E.aYm,null,null,null,null,null,null,null,null,null)
D.hKT=new C.ad7(1,"header")
D.adE=new C.ad7(2,"projects")
D.hKU=new C.ad7(3,"cashier")
D.adF=new C.ad7(4,"familyTree")
D.i_k=new C.cH2(0,"start")
D.i_l=new C.cH3(0,"start")
D.hL6=new C.a_6(null)
D.hM8=new C.a_G(null)
D.dLI=new A.bk(B.i4,[],A.as("bk<m,GO>"))
D.drk=w([],x.dE)
D.drl=w([],x.M)
D.hMM=new C.bhj(D.dLI,D.drk,D.drl,0,0,null,null)
D.b2B=new C.a0w(0,"intro")
D.b2C=new C.a0w(1,"countdown")
D.adR=new C.a0w(2,"ask")
D.XJ=new C.a0w(3,"reveal")
D.b2D=new C.a0w(4,"end")
D.hPA=new C.tq(F.GF,D.lA,B.cU,F.m0,5,!1,!1,!1,0,null)
D.hPC=new C.tq(F.GF,B.eF,B.cU,B.bO,2,!0,!0,!1,2,B.cU)
D.hPE=new C.tq(B.qC,B.cW,B.cU,F.m0,2,!0,!1,!1,2,B.av)
D.hPF=new C.tq(F.GF,B.dY,B.cU,F.m0,5,!1,!1,!1,1,null)
D.hPI=new C.tq(F.a09,D.ak4,B.cU,F.m0,4,!0,!1,!0,0,null)
D.b2G=new C.tq(F.a09,B.e2,B.cU,F.m0,3,!0,!1,!0,2,null)
D.b2H=new C.tq(F.t0,D.lA,B.c,F.m0,0,!1,!1,!0,0,null)
D.b2I=new C.tq(B.qC,B.ax,B.cU,B.bO,2,!0,!0,!1,2,B.e2)
D.b2J=new C.tq(B.qC,G.nm,B.ie,F.m0,5,!1,!1,!0,3,null)
D.hPM=new C.tq(B.qC,B.e2,B.cU,F.m0,0,!0,!1,!1,0,B.ax)
D.b2K=new C.tq(F.GF,B.eF,B.cU,B.bO,1,!1,!0,!1,1,null)
D.b2L=new C.tq(F.Gd,B.av,B.ax,F.m0,4,!0,!1,!0,2,null)
D.hPO=new C.tq(F.t0,B.av,B.eF,F.m0,3,!0,!1,!1,0,null)
D.hPQ=new C.tq(B.qC,B.dY,B.cU,B.bO,1,!1,!0,!1,1,null)
D.hPR=new C.tq(F.Gd,D.aj6,B.c,F.m0,5,!1,!1,!0,0,null)
D.hQv=new C.a14(null)
D.i_t=new C.agv(0,"still")
D.Y5=new C.agv(1,"walk")
D.b3x=new C.agv(2,"pound")
D.b3y=new C.agv(3,"drum")
D.hVT=new C.a2l(0,"greet")
D.b3z=new C.a2l(1,"teach")
D.aea=new C.a2l(2,"ask")
D.hVU=new C.a2l(3,"feedback")
D.b3A=new C.a2l(4,"end")
D.Yd=new C.a2E(0,"intro")
D.Ye=new C.a2E(1,"asking")
D.Bq=new C.a2E(2,"reacting")
D.aek=new C.a2E(3,"driving")
D.ael=new C.a2E(4,"arrived")
D.aet=new C.aM7(0,"projects")
D.b4_=new C.aM7(1,"cashier")
D.hXZ=new C.aM7(2,"familyTree")})()};
(a=>{a["BpmI0xusnHErFq3umB3oVcQHupw="]=a.current})($__dart_deferred_initializers__);