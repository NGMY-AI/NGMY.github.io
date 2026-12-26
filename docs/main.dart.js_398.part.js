((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,L,M,B={ctP:function ctP(){},
i3N(d){var x=null,w=new B.b6Y(d,D.eOv,new A.q5(x,x,y.c6),new A.q5(x,x,y.B))
w.bCO(d)
return w},
b6Y:function b6Y(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
ctK:function ctK(d){this.a=d},
ctL:function ctL(d){this.a=d},
ctM:function ctM(d){this.a=d},
ctJ:function ctJ(d){this.a=d},
ctN:function ctN(d){this.a=d},
i3O(d,e){var x=y.N
x=new B.b6Z(d,e,A.S(x,y.e),A.S(x,y.z))
x.bCP(d,e)
return x},
b6Z:function b6Z(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
ctQ:function ctQ(d){this.a=d},
ctR:function ctR(d){this.a=d},
ctS:function ctS(d){this.a=d},
ctT:function ctT(d){this.a=d},
ctU:function ctU(d){this.a=d},
ctV:function ctV(d){this.a=d},
ctW:function ctW(d){this.a=d},
ctX:function ctX(d){this.a=d},
hhC(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.V(A.bd("IndexedDB not available"))
return C.xn.Hx(x,"ngmy_doc_share_v1",new B.fyl(),1)},
iax(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.c7(d))
if(y.J.b(d))return new Uint8Array(A.c7(J.ev(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.c7(A.vT(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.c7(d))
if(typeof d=="string")try{x=C.cN.aN(d)
return x}catch(w){return v}return v},
SJ(d,e){return B.iqX(d,e)},
iqX(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$SJ=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aQj
x=7
return A.b(o==null?$.aQj=B.hhC():o,$async$SJ)
case 7:s=g
r=new Uint8Array(A.c7(e))
q=J.mA(s,"blobs","readwrite")
C.iF.ms(J.mz(q,"blobs"),r,d)
x=8
return A.b(J.oP(q),$async$SJ)
case 8:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
$.am.$1("[doc share idb put] "+A.v(p))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$SJ,w)},
SI(d){return B.iqW(d)},
iqW(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$SI=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aQj
x=7
return A.b(o==null?$.aQj=B.hhC():o,$async$SI)
case 7:s=f
r=J.mA(s,"blobs","readonly")
x=8
return A.b(C.iF.yn(J.mz(r,"blobs"),d),$async$SI)
case 8:q=f
x=9
return A.b(J.oP(r),$async$SI)
case 9:o=B.iax(q)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
$.am.$1("[doc share idb get] "+A.v(p))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$SI,w)},
aiS(d){return B.iqV(d)},
iqV(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$aiS=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aQj
x=7
return A.b(p==null?$.aQj=B.hhC():p,$async$aiS)
case 7:s=f
r=J.mA(s,"blobs","readwrite")
C.iF.H1(J.mz(r,"blobs"),d)
x=8
return A.b(J.oP(r),$async$aiS)
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
$.am.$1("[doc share idb delete] "+A.v(q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aiS,w)},
fyl:function fyl(){},
idf(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.brR(w,v))}return u},
hJS(d,e){var x,w={},v=A.aZ8("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.fZF(w,v,e)
C.xp.pd(v,"change",new B.fZH(w,v,!1))
C.xp.pd(v,"cancel",new B.fZG(w))
$.eJ.mV()
v.click()
A.bO(C.an0,new B.fZE(w),y.H)},
fZF:function fZF(d,e,f){this.a=d
this.b=e
this.c=f},
fZH:function fZH(d,e,f){this.a=d
this.b=e
this.c=f},
fZG:function fZG(d){this.a=d},
fZE:function fZE(d){this.a=d},
E8(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$E8=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd4()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gV7()?3:4
break
case 3:x=5
return A.b(B.hEm(e,d,s,!0,!1,f,g,h,!1,i),$async$E8)
case 5:x=1
break
case 4:x=6
return A.b(B.Sk(d,s,f,g,h,i),$async$E8)
case 6:u=a1
if(e.e==null){x=1
break}case 7:switch(u.a){case 0:x=9
break
case 1:x=10
break
case 2:x=11
break
default:x=8
break}break
case 9:r=B
q=e
p=d
o=s
n=!1
x=13
return A.b(B.JE(s,d),$async$E8)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.ftD(s,d),$async$E8)
case 14:x=12
return A.b(r.hEm(q,p,o,n,m,l,k,j,a1,i),$async$E8)
case 12:x=8
break
case 10:x=15
return A.b(A.a8(e,!1).cg(A.ek(new B.fZU(s,i,d,f,g,h),!1,null,y.H)),$async$E8)
case 15:x=8
break
case 11:x=16
return A.b(A.a8(e,!1).cg(A.ek(new B.fZV(s,i,d,f,g,h),!1,null,y.H)),$async$E8)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$E8,w)},
Sk(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$Sk=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1Y(e),$async$Sk)
case 3:u=k
x=4
return A.b(B.arz(d,e,!1),$async$Sk)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.JE(e,d),$async$Sk)
case 7:if(k){v=D.aeg
x=1
break}x=8
return A.b(B.WG(e),$async$Sk)
case 8:v=t?D.XY:D.aeh
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b1W(d,e)){v=D.aeg
x=1
break}x=11
return A.b(B.WG(e),$async$Sk)
case 11:v=t?D.XY:D.aeh
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hcn(d,e)){v=D.aeg
x=1
break}x=14
return A.b(B.WG(e),$async$Sk)
case 14:v=D.XY
x=1
break
case 13:v=t?D.XY:D.aeh
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Sk,w)},
ftD(d,e){var x=0,w=A.j(y.y),v
var $async$ftD=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b1W(e,d)){v=!1
x=1
break}x=3
return A.b(B.b1Y(d),$async$ftD)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ftD,w)},
hEm(d,e,f,g,h,i,j,k,l,m){return A.a8(d,!1).cg(A.ek(new B.fAV(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hyA(d,e,f,g,h,i,j){return new B.a02(e,j,d,g,h,i,f,null)},
fD1(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fD1=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fD4(A.Q(d).ax.a===C.H,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fD1)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fD1,w)},
fDw(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fDw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
r=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fDy(A.Q(d).ax.a===C.H,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fDw)
case 3:q=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
r.W$=u
r.V$=0
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fDw,w)},
hhO(d,e,f,g){var x=null,w=A.W(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aQ
return A.bC(x,new A.b8(4,A.p(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
fRm(d,e){var x=0,w=A.j(y.H),v
var $async$fRm=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.WG(e),$async$fRm)
case 3:if(d.e==null){x=1
break}A.a8(d,!1).ea()
case 1:return A.h(v,w)}})
return A.i($async$fRm,w)},
fZU:function fZU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZV:function fZV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ae8:function ae8(d,e){this.a=d
this.b=e},
fAV:function fAV(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a02:function a02(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aBS:function aBS(){this.c=this.a=this.d=null},
dfh:function dfh(d,e){this.a=d
this.b=e},
dfe:function dfe(d){this.a=d},
dfg:function dfg(d){this.a=d},
dff:function dff(d){this.a=d},
dfj:function dfj(){},
dfi:function dfi(d){this.a=d},
aeC:function aeC(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEq:function aEq(d,e){this.a=d
this.b=e},
aHx:function aHx(d,e,f){this.a=d
this.b=e
this.c=f},
fD4:function fD4(d,e,f){this.a=d
this.b=e
this.c=f},
fD2:function fD2(d){this.a=d},
fD3:function fD3(d,e,f){this.a=d
this.b=e
this.c=f},
fDy:function fDy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fDx:function fDx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cfL(d,e,f,g,h){return B.hZU(d,e,f,g,h)},
hZU(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$cfL=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a2(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.h3(r.dW(d,new B.cfM(s,e,h,g,f,q),y.g),y.l),$async$cfL)
case 3:r=p.aJ(j)
case 4:if(!r.A()){x=5
break}t=r.gN(r)
if(t!=null)u.push(t)
x=4
break
case 5:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfL,w)},
b1T(d,e,f,g,h){return B.hZV(d,e,f,g,h)},
hZV(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1T=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.awU("GET",d)
o=A.bHx()
if(o==null)o=new A.Ig(A.a([],y.W))
x=7
return A.b(o.fl(0,s).d5(0,C.Ho),$async$b1T)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DK(),$async$b1T)
case 8:q=j
if(J.aa(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.CD(q,h,o,e,f,"Received via QR")
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
$.am.$1("[doc share pull url web] "+f+": "+A.v(p))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b1T,w)},
b1S(d){return B.hZS(d)},
hZS(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b1S=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uE(d,null).d5(0,C.qN),$async$b1S)
case 7:s=f
if(s.b!==200){v=null
x=1
break}p=s
r=C.R.aM(0,A.m2(A.m_(p.e)).cF(0,p.w),null)
p=y.P.b(r)?r:null
v=p
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
$.am.$1("[doc share lan manifest web] "+A.v(q))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b1S,w)},
cfK(d){return B.hZT(d)},
hZT(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$cfK=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uE(d,null).d5(0,C.qQ),$async$cfK)
case 7:s=f
if(s.b!==200){v=null
x=1
break}q=s
q=A.m2(A.m_(q.e)).cF(0,q.w)
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
r=A.ac(o)
$.am.$1("[doc share lan text web] "+A.v(r))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cfK,w)},
cfM:function cfM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
jP:function jP(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
JC(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=A.af("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
i__(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.Z(t,u))return B.JC(C.a.aX(t,u.length))}return null},
i_0(d){var x=B.JC(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
hZW(){var x,w=$.ob(),v=J.eI(5,y.S)
for(x=0;x<5;++x)v[x]=w.aL(10)
return C.d.i5(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(24)]},
a8O(d){return B.hZX(d)},
hZX(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a8O=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fr(d,null,!1,C.bP),$async$a8O)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ac(p)
$.am.$1("[doc share my code] load "+d+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a8O,w)},
a8P(d,e){return B.hZY(d,e)},
hZY(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a8P=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.iR(d,e,!1,!1,C.d4,null),$async$a8P)
case 7:r=g
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ac(p)
$.am.$1("[doc share my code] save "+d+": "+A.v(s))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a8P,w)},
CC(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$CC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$CC)
case 3:u=f
t=C.a.i(i)
s=A.aZ(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.JC(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a8Q(r),$async$CC)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a8O("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$CC)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.JC(J.m(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aF("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$CC)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.hZW()
x=14
return A.b(B.a8Q(m),$async$CC)
case 14:if(f!=null){x=12
break}l=new A.Y(Date.now(),0,!1).ac().al()
x=15
return A.b(B.a8P("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CC)
case 15:k=f
x=16
return A.b(B.a8P("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CC)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aF("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$CC)
case 19:v=m
x=1
break
case 18:case 12:++n
x=11
break
case 13:v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$CC,w)},
a8Q(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a8Q=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.JC(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a8O("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a8Q)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.m(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8Q,w)},
a8R(d,e,f,g){return B.i_1(d,e,f,g)},
i_1(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a8R=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a2(d)
if(g.gar(d)){v=!1
x=1
break}r=B.JC(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a8Q(r),$async$a8R)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cL(d,0,new B.cfS())>1048576||g.aS(d,new B.cfT())){v=B.FJ(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a91("myCode",d,a0),$async$a8R)
case 4:u=a3
try{t=C.R.aM(0,u,null)
if(y.f.b(t)){s=J.t(t,"files")
if(!y.j.b(s)||J.ca(s)||J.aa(s)!==g.gI(d)){e.$1("Could not read file data. For large files use NGMY Transfer or try again.")
v=!1
x=1
break}}}catch(a1){e.$1("Could not prepare files for sending.")
v=!1
x=1
break}if(J.aa(u)>25165824){e.$1("Large file \u2014 switching to cloud storage\u2026")
v=B.FJ(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b20(u,g.gI(d),a0),$async$a8R)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.ob().aL(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dW(d,new B.cfU(),i)
h=A.A(h,h.$ti.k("ak.E"))
x=6
return A.b(B.b1U(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],i,y.z),q),$async$a8R)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8R,w)},
FJ(d,e,f,g,h){return B.hZZ(d,e,f,g,h)},
hZZ(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FJ=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$FJ)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cL(a6)
k=l.cL(a6,0,new B.cfO())
if(k>524288e3){a7.$1("Too large to send by code ("+C.h.R(k/1048576)+" MB). The limit is 500 MB \u2014 send fewer or smaller files, or use a direct/nearby transfer.")
v=!1
x=1
break}j=Date.now()
i=$.ob().aL(9999)
h=Date.now()
g=""+1000*h+"_"+C.d6.aL(99999)
f=A.a([],y.t)
r=A.a([],y.s)
h=l.gad(a6),e=y.N,d=y.z
case 4:if(!h.A()){x=5
break}q=h.gN(h)
a7.$1("Uploading "+q.b+"\u2026")
a0=C.a.i(a8)
a1=q.b
a2=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
a3=C.a.i(A.aE(a1,a2,"_"))
a1=a3.length===0?"file":a3
p="my-code-inbox/"+a0+"/"+g+"/"+a1
o=0
a1=B.JG(a9,q)
a0=new A.Lt(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$FJ)
case 11:if(!b1){x=10
break}n=a0.gN(0)
if(J.aa(n)===0){x=9
break}m=A.v(p)+".part"+C.a.b3(J.m(o),5,"0")
a1=$.f4().b
a1===$&&A.d()
a1=a1.at
a1===$&&A.d()
a2=a1.c
a2===$&&A.d()
a4=A.nP(null,null,e,e)
a4.u(0,a1.b)
x=12
return A.b(new A.ack(a1.a,a4,"media",a1.d,a2).AM(m,n,new A.F_(!0,q.c)),$async$FJ)
case 12:J.bR(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a5(0),$async$FJ)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aT4(r),$async$FJ)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dW(a6,new B.cfP(),e)
a1=A.A(a1,a1.$ti.k("ak.E"))
x=19
return A.b(B.b1U(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],e,d),a8),$async$FJ)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aT4(r),$async$FJ)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FJ,w)},
b1U(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b1U=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a8O(t),$async$b1U)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b9(r,new B.cfN(),y.P)
r=A.A(r,r.$ti.k("ak.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a8P(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1U,w)},
ON(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ON=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a8O("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$ON)
case 3:t=a3
if(t==null){v=0
x=1
break}s=J.t(t,"deliveries")
if(!y.j.b(s)||J.ca(s)){v=0
x=1
break}r=A.a([],y.t)
q=J.aJ(s),p=y.N,o=y.z,n=y.f,m=0
case 4:if(!q.A()){x=5
break}l=q.gN(q)
if(!n.b(l)){x=4
break}k=A.a4(l,p,o)
j=k.h(0,"status")
if(J.m(j==null?"":j)==="done"){r.push(k)
x=4
break}j=k.h(0,"type")
x=J.m(j==null?"stash":j)==="storage"?6:7
break
case 6:x=8
return A.b(B.b1V(k,a0),$async$ON)
case 8:i=a3
if(i>0){m+=i
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 7:j=k.h(0,"stashToken")
h=C.a.i(J.m(j==null?"":j))
if(h.length===0){r.push(k)
x=4
break}x=9
return A.b(B.b2_(h),$async$ON)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.WN(g,a0),$async$ON)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.aa(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("L.E")
e=A.A(new A.X(r,new B.cfQ(),q),n)
d=A.A(new A.X(r,new B.cfR(),q),n)
q=A.A(e,y.P)
C.d.u(q,A.cF(d,0,A.ds(50,"count",y.S),A.U(d).c))
x=11
return A.b(B.a8P("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$ON)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ON,w)},
b1V(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b1V=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:h=d.h(0,"files")
if(!y.j.b(h)||J.ca(h)){v=0
x=1
break}u=d.h(0,"senderEmail")
t=J.m(u==null?"":u)
s=A.a([],y.s)
u=J.aJ(h),r=y.f,q=0
case 3:if(!u.A()){x=4
break}p=u.gN(u)
if(!r.b(p)){x=3
break}o=J.a2(p)
n=o.h(p,"name")
m=J.m(n==null?"file":n)
n=o.h(p,"mime")
l=J.m(n==null?"application/octet-stream":n)
n=o.h(p,"storageBase")
k=J.m(n==null?"":n)
o=A.aU(o.h(p,"partCount"))
j=o==null?null:C.h.M(o)
if(j==null)j=0
if(k.length===0||j<=0){x=3
break}i=B.ivc(k,j)
C.d.u(s,i)
x=5
return A.b(B.E6(l,m,"Received via My Code",t,e,i),$async$b1V)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aT4(s),$async$b1V)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1V,w)},
cfS:function cfS(){},
cfT:function cfT(){},
cfU:function cfU(){},
cfO:function cfO(){},
cfP:function cfP(){},
cfN:function cfN(){},
cfQ:function cfQ(){},
cfR:function cfR(){},
fZR(d,e){var x=0,w=A.j(y.H)
var $async$fZR=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a8(d,!1).cg(A.ek(new B.fZS(e),!1,null,y.H)),$async$fZR)
case 2:return A.h(null,w)}})
return A.i($async$fZR,w)},
bH3(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bH3=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ca(e)){v=!1
x=1
break}x=3
return A.b(A.a8(d,!1).cg(A.ek(new B.fZT(g,e,f),!1,null,y.y)),$async$bH3)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bH3,w)},
fZS:function fZS(d){this.a=d},
fZT:function fZT(d,e,f){this.a=d
this.b=e
this.c=f},
WD:function WD(d,e){this.c=d
this.a=e},
aFL:function aFL(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
dZ2:function dZ2(d,e){this.a=d
this.b=e},
WH:function WH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFO:function aFO(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
e_b:function e_b(d){this.a=d},
e_c:function e_c(d){this.a=d},
e_d:function e_d(d){this.a=d},
e_a:function e_a(d,e){this.a=d
this.b=e},
e_e:function e_e(d){this.a=d},
e_f:function e_f(d){this.a=d},
e_g:function e_g(d,e){this.a=d
this.b=e},
e_h:function e_h(d,e){this.a=d
this.b=e},
e_i:function e_i(d,e){this.a=d
this.b=e},
e_j:function e_j(d){this.a=d},
e_m:function e_m(){},
e_k:function e_k(d){this.a=d},
e_l:function e_l(d,e){this.a=d
this.b=e},
bm1:function bm1(){},
WE:function WE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFM:function aFM(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
dZ3:function dZ3(d){this.a=d},
dZ4:function dZ4(d){this.a=d},
hco(d){var x=d.ij
if(x>=0)return C.n.M(x)
return 10},
i_3(d){var x=d.la
if(x>=0)return x
return 4.99},
i_2(d){var x=d.lV,w=y.N
w=x.j6(x,new B.cfW(),w,w)
return w},
htF(d){var x=d.kK,w=y.N
w=x.j6(x,new B.cfX(),w,w)
return w},
b1Y(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b1Y=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b1Y)
case 7:s=f
r=A.v(p)
r=A.aZ(J.t(s.a,"ngmy_doc_share_path_"+r))
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b1Y,w)},
a8T(d,e){var x=0,w=A.j(y.H),v,u
var $async$a8T=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a8T)
case 4:x=3
return A.b(g.aF("String","ngmy_doc_share_path_"+u,e),$async$a8T)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a8T,w)},
WG(d){var x=0,w=A.j(y.H),v,u
var $async$WG=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$WG)
case 4:x=3
return A.b(f.U(0,"ngmy_doc_share_path_"+u),$async$WG)
case 3:case 1:return A.h(v,w)}})
return A.i($async$WG,w)},
hcn(d,e){var x,w,v
if(B.i_3(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.i_2(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bm(w)
return v!=null&&v.ca(new A.Y(Date.now(),0,!1))},
b1W(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.htF(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bm(x)
return w!=null&&w.ca(new A.Y(Date.now(),0,!1))},
htG(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a4(B.htF(d),x,x)
x=w.h(0,t)
v=A.bm(x==null?"":x)
u=v!=null&&v.ca(new A.Y(Date.now(),0,!1))?v:new A.Y(Date.now(),0,!1)
w.n(0,t,u.bO(A.dF(f,0,0,0,0,0).a).ac().al())
d.kK=w},
arA(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$arA=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$arA)
case 7:s=f
r=A.v(p)
r=A.eu(J.t(s.a,"ngmy_doc_share_usage_"+r))
if(r==null)r=0
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
x=6
break
case 3:x=2
break
case 6:v=0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arA,w)},
arB(d){var x=0,w=A.j(y.H),v,u,t
var $async$arB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.arA(d),$async$arB)
case 3:u=f
x=5
return A.b(A.aB(),$async$arB)
case 5:x=4
return A.b(f.aF("Int","ngmy_doc_share_usage_"+t,u+1),$async$arB)
case 4:case 1:return A.h(v,w)}})
return A.i($async$arB,w)},
arz(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$arz=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hco(d)
if(u<=0){v=!1
x=1
break}if(B.hcn(d,e)){v=!1
x=1
break}x=3
return A.b(B.arA(e),$async$arz)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arz,w)},
b1X(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b1X=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.JE(e,d),$async$b1X)
case 3:if(g){v=-1
x=1
break}u=B.hco(d)
if(u<=0){v=-1
x=1
break}if(B.hcn(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.arA(e),$async$b1X)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1X,w)},
cfZ(d,e,f){var x=0,w=A.j(y.y),v
var $async$cfZ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.JE(e,d),$async$cfZ)
case 3:if(h){v=!1
x=1
break}v=B.arz(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfZ,w)},
cfY(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cfY=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
x=3
return A.b(B.cfZ(d,u,i.gV7()),$async$cfY)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfY,w)},
a8S(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a8S=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
if(i.gV7()){v=!0
x=1
break}if(B.b1W(d,u)){v=!0
x=1
break}x=5
return A.b(A.lU(u,C.Vi),$async$a8S)
case 5:x=k?3:4
break
case 3:B.htG(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a8S)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lu(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.Vi,"Doc Share for Organizations"),$async$a8S)
case 7:if(!k){v=!1
x=1
break}B.htG(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a8S)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8S,w)},
cfW:function cfW(){},
cfX:function cfX(){},
h_Q(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$h_Q=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$h_Q)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fpD.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i1([r],e.c))
s.toString
$.fpD.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$h_Q,w)},
ixF(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fpD.bq($.fpD,new B.h_S(d))},
h_S:function h_S(d){this.a=d},
frm(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$frm=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
r=A.aE(e,s,"_")
s=(self.URL||self.webkitURL).createObjectURL(A.i1([d],f))
s.toString
u=A.ni(s)
u.download=r
t=u.style
t.display="none"
t=document.body
if(t!=null)t.appendChild(u).toString
u.click()
x=3
return A.b(A.bO(C.jX,null,y.H),$async$frm)
case 3:C.BF.fv(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eJ.mV()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$frm,w)},
ahN(d,e,f){var x=0,w=A.j(y.H),v
var $async$ahN=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fql.n(0,d,new B.adQ(A.bA(e,!0,v)))
x=3
return A.b(A.aB(),$async$ahN)
case 3:x=2
return A.b(h.aF("String",d+"_manifest",C.R.au(A.J(["parts",e,"size",f],v,y.C),null)),$async$ahN)
case 2:return A.h(null,w)}})
return A.i($async$ahN,w)},
ahI(d){return B.ifi(d)},
ifi(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ahI=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fql.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$ahI)
case 3:u=j.aZ(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.R.aM(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ca(s)){v=null
x=1
break}o=J.b9(s,new B.fvj(),y.N)
n=A.A(o,o.$ti.k("ak.E"))
r=n
o=A.aU(J.t(t,"size"))
m=o==null?null:C.h.M(o)
q=m==null?0:m
p=new B.adQ(r)
$.fql.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$ahI,w)},
Sb(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$Sb=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.c7(e))
$.Ho.n(0,d,u)
x=3
return A.b(B.SJ(d,u),$async$Sb)
case 3:t=g
if(!t)$.am.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Sb,w)},
aQG(d){return B.ifg(d)},
ifg(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQG=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.Ho.h(0,d)
if(n!=null&&!C.aG.gar(n)){v=n
x=1
break}x=3
return A.b(B.SI(d),$async$aQG)
case 3:p=f
if(p!=null&&!C.aG.gar(p)){$.Ho.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aQG)
case 4:s=f
r=A.aZ(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cN.aN(r)
x=!J.ca(q)?9:10
break
case 9:B.Sb(d,q)
x=11
return A.b(J.fI(s,d),$async$aQG)
case 11:case 10:v=q
x=1
break
u=2
x=8
break
case 6:u=5
m=t.pop()
v=null
x=1
break
x=8
break
case 5:x=2
break
case 8:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aQG,w)},
ib1(d){if(d==null)return A.fz(null,y.K)
if(y.J.b(d))return A.fz(new Uint8Array(A.c7(J.ev(d,0,null))),y.K)
if(y.D.b(d))return A.fz(new Uint8Array(A.c7(d)),y.K)
if(y.Q.b(d))return A.fz(new Uint8Array(A.c7(A.vT(d,0,null))),y.K)
if(y.I.b(d))return A.fz(new Uint8Array(A.c7(d)),y.K)
return A.fz(null,y.K)},
a3A(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a3A=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bn($.bF,y.cf)
t=new A.c5(u,y.aW)
s=y.aK
A.fH(r,"loadend",new B.fB8(r,t),!1,s)
A.fH(r,"error",new B.fB9(t),!1,s)
r.readAsArrayBuffer(d)
v=u.hW(0,C.Pd,new B.fBa())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a3A,w)},
aQZ(d,e,f){return B.ihD(d,e,f)},
ihD(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aQZ=A.e(function(g,a0){if(g===1){t.push(a0)
x=u}for(;;)switch(x){case 0:k="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
j=A.a([],y.s)
i=f.size
i.toString
s=C.n.R(i)
if(s<=0){x=1
break}u=4
r=0
case 7:if(!(r<s)){x=9
break}q=r+1048576<s?r+1048576:s
i=f.slice(r,q)
i.toString
x=10
return A.b(B.a3A(i),$async$aQZ)
case 10:p=a0
if(p==null||p.length===0){$.am.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.aa(j)
x=11
return A.b(B.SJ(o,p),$async$aQZ)
case 11:n=a0
if(!n){$.am.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bR(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.aa(j)===0){x=1
break}x=12
return A.b(B.ahN(k,j,s),$async$aQZ)
case 12:u=2
x=6
break
case 4:u=3
h=t.pop()
m=A.ac(h)
$.am.$1("[doc share web persist chunked] "+A.v(m))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aQZ,w)},
aQY(d,e,f){return B.ihC(d,e,f)},
ihC(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQY=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aQZ(d,e,f),$async$aQY)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a3A(f),$async$aQY)
case 10:r=h
if(r==null||r.length===0){$.am.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.Ho.n(0,s,r)
$.St.n(0,s,r)
x=11
return A.b(B.Sb(s,r),$async$aQY)
case 11:q=h
if(!q)$.am.$1("[doc share web persist] durable write failed for "+e+" \u2014 kept memory + live file")
u=2
x=9
break
case 7:u=6
m=t.pop()
p=A.ac(m)
$.am.$1("[doc share web persist] "+A.v(p))
x=9
break
case 6:x=2
break
case 9:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aQY,w)},
CD(d,e,f,g,h,i){return B.i_c(d,e,f,g,h,i)},
i_c(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$CD=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.d6.aL(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jP(p,q,o,n,new A.Y(Date.now(),0,!1).ac().al(),a0,f,B.b23(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.Sb(s,d),$async$CD)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$CD)
case 10:r=a2
x=11
return A.b(r.aF("String",s,C.cP.gcm().aN(d)),$async$CD)
case 11:u=2
x=9
break
case 7:u=6
i=t.pop()
x=9
break
case 6:x=2
break
case 9:case 5:if(!l&&n>524288)$.am.$1("[doc share addBytes] durable storage failed for "+h+" \u2014 kept in memory only")
x=12
return A.b(B.Bt(e),$async$CD)
case 12:j=a2
J.bR(j,m)
x=13
return A.b(B.Hy(e,j),$async$CD)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$CD,w)},
WI(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$WI=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.Bt(d),$async$WI)
case 3:t=a1
s=e.length,r=J.cL(t),q=0
case 4:if(!(q<e.length)){x=6
break}p=e[q]
o=p.a
n=o.size
n.toString
if(n<=0){x=5
break}n=Date.now()
m=""+1000*n+"_"+C.d6.aL(99999)
n=p.b
l=o.type
l.toString
k=B.htI(n,null,l)
l=o.size
l.toString
j=new A.Y(Date.now(),0,!1).ac().al()
i=new B.jP(m,n,k,l,j,"From folder",null,B.b23(),null)
$.aib.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a3A(o),$async$WI)
case 7:g=a1
x=g!=null&&!C.aG.gar(g)?8:10
break
case 8:$.Ho.n(0,h,g)
$.St.n(0,h,g)
B.Sb(h,g)
x=9
break
case 10:x=11
return A.b(B.aQY(d,m,o),$async$WI)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.H)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.Hy(d,t),$async$WI)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WI,w)},
hcs(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hcs=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.htI(r,C.d.gak(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.JF(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aG.gar(s)){v=B.CD(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hcs,w)},
JF(d,e,f,g,h,i){return B.i_b(d,e,f,g,h,i)},
i_b(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$JF=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.d6.aL(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.Lt(A.ds(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$JF)
case 8:if(!a6){x=7
break}m=j.gN(0)
if(J.ca(m)){x=6
break}J.fs(n,m)
o+=J.aa(m)
case 9:if(!(J.aa(n)>=1048576)){x=10
break}l=new Uint8Array(A.c7(J.Tl(n,0,1048576)))
h=n
h.$flags&1&&A.aj(h,18)
A.ku(0,1048576,J.aa(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.SJ(k,l),$async$JF)
case 11:J.bR(q,k);++p
x=9
break
case 10:x=6
break
case 7:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
x=12
return A.b(j.a5(0),$async$JF)
case 12:x=s.pop()
break
case 5:x=J.aa(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.SJ(k,new Uint8Array(A.c7(n))),$async$JF)
case 15:J.bR(q,k)
case 14:if(J.aa(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.ahN(r,q,g),$async$JF)
case 16:f=new B.jP(i,a1,a0,g,new A.Y(Date.now(),0,!1).ac().al(),a2,null,B.b23(),null)
x=17
return A.b(B.Bt(d),$async$JF)
case 17:e=a6
J.bR(e,f)
x=18
return A.b(B.Hy(d,e),$async$JF)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$JF,w)},
WK(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$WK=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.aib.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a3A(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.ahI(s),$async$WK)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.SI(u[o]),$async$WK)
case 9:n=a0
if(n==null||n.length===0){x=7
break}m=n.length
l=p+m
if(l<=f){p=l
x=7
break}k=f>p?f-p:0
if(k>=m){p=l
x=7
break}j=g-p
v=A.vT(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.H)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.St.h(0,s)
if(i==null)i=$.Ho.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.tb(d,e),$async$WK)
case 12:i=a0
if(i!=null&&!C.aG.gar(i))$.St.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.vT(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WK,w)},
htI(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
if(u.length!==0&&u!==v)return u
x=d.split(".")
if(e==null)w=x.length>1?C.d.gak(x):""
else w=e
switch(w.toLowerCase()){case"jpg":case"jpeg":case"jfif":return"image/jpeg"
case"png":return"image/png"
case"gif":return"image/gif"
case"webp":return"image/webp"
case"bmp":return"image/bmp"
case"tif":case"tiff":return"image/tiff"
case"mp4":case"m4v":return"video/mp4"
case"mov":return"video/quicktime"
case"webm":return"video/webm"
case"mkv":return"video/x-matroska"
case"avi":return"video/x-msvideo"
case"pdf":return"application/pdf"
case"txt":return"text/plain"
case"csv":return"text/csv"
case"json":return"application/json"
case"doc":return"application/msword"
case"docx":return"application/vnd.openxmlformats-officedocument.wordprocessingml.document"
case"xls":return"application/vnd.ms-excel"
case"xlsx":return"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
case"ppt":return"application/vnd.ms-powerpoint"
case"pptx":return"application/vnd.openxmlformats-officedocument.presentationml.presentation"
case"zip":return"application/zip"
case"rar":return"application/vnd.rar"
case"7z":return"application/x-7z-compressed"
case"mp3":return"audio/mpeg"
case"wav":return"audio/wav"
case"aac":return"audio/aac"
case"heic":case"heif":return"image/heic"
default:return v}},
tb(d,e){return B.i_d(d,e)},
i_d(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$tb=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.St.h(0,f)
if(e==null)e=$.Ho.h(0,f)
if(e!=null&&!C.aG.gar(e)){v=e
x=1
break}s=$.aib.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a3A(s),$async$tb)
case 9:r=a3
if(r!=null&&!C.aG.gar(r)){$.Ho.n(0,f,r)
$.St.n(0,f,r)
B.Sb(f,r)
v=r
x=1
break}u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.ac(d)
$.am.$1("[doc share readBytes webFile] "+a1.b+": "+A.v(q))
x=8
break
case 5:x=2
break
case 8:case 4:x=10
return A.b(B.ahI(f),$async$tb)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.adM(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.SI(g[l]),$async$tb)
case 16:k=a3
if(k!=null&&!C.aG.gar(k))n.K(0,k)
case 14:g.length===m||(0,A.H)(g),++l
x=13
break
case 15:r=n.a8a()
if(!C.aG.gar(r)){$.Ho.n(0,f,r)
$.St.n(0,f,r)
v=r
x=1
break}$.am.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aQG(f),$async$tb)
case 17:j=a3
if(j!=null&&!C.aG.gar(j)){$.St.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.WK(a0,a1,0,g),$async$tb)
case 20:i=a3
if(i!=null&&!C.aG.gar(i)){h=new Uint8Array(A.c7(i))
$.Ho.n(0,f,h)
$.St.n(0,f,h)
B.Sb(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$tb,w)},
i_g(d){var x,w,v=$.aib.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
i_h(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i1([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
i_e(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
arH(d,e,f,g,h){return B.i_f(d,e,f,g,h)},
i_f(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$arH=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.aib.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a3A(s),$async$arH)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.tb(g,e),$async$arH)
case 11:p=j
if(p==null||p.length===0){v=!1
x=1
break}r=p
case 8:f.$2(J.aa(r)/2|0,J.aa(r))
n=$.f4().b
n===$&&A.d()
n=n.at
n===$&&A.d()
x=12
return A.b(n.jj(d).AM(h,r,new A.F_(!0,e.c)),$async$arH)
case 12:f.$2(J.aa(r),J.aa(r))
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ac(l)
$.am.$1("[doc share upload web] "+e.b+": "+A.v(o))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arH,w)},
htK(d,e,f,g,h){var x,w,v,u,t=$.htJ
$.htJ=t+1
x=Date.now()
w=""+1000*x+"_"+C.d6.aL(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.cg9.n(0,t,new B.byT(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.adM(u)))
return t},
hct(d){var x=0,w=A.j(y.H)
var $async$hct=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hct,w)},
JG(d,e){var $async$JG=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.aib.h(0,h)
f=0
x=g!=null?3:4
break
case 3:r=g.size
r.toString
q=C.n.R(r)
p=0
case 5:if(!(p<q)){x=7
break}o=p+1048576
x=8
return A.qL(B.WK(d,e,p,o<q?o:q),$async$JG,w)
case 8:n=a1
x=n!=null&&!C.aG.gar(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qL(A.GY(n),$async$JG,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qL(B.ahI("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$JG,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qL(B.SI(h[l]),$async$JG,w)
case 18:k=a1
x=k!=null&&!C.aG.gar(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qL(A.GY(k),$async$JG,w)
case 21:case 20:case 16:h.length===r||(0,A.H)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qL(B.tb(d,e),$async$JG,w)
case 22:j=a1
x=j!=null&&!C.aG.gar(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qL(A.GY(A.vT(j,p,o<i?o:i)),$async$JG,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qL(null,0,w)
case 2:return A.qL(t.at(-1),1,w)}})
var x=0,w=A.hD_($async$JG,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hFb(w)},
b25(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b25=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.cg9.h(0,d)
if(t==null||J.ca(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a6r(),$async$b25)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b25,w)},
WJ(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$WJ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cg9.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a6r(),$async$WJ)
case 3:u=r.w
if(u.length===0||r.z<=0){$.am.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.ahN(r.c,u,r.z),$async$WJ)
case 4:t=new B.jP(r.b,r.d,r.e,r.z,new A.Y(Date.now(),0,!1).ac().al(),r.f,r.r,B.b23(),null)
u=r.a
x=5
return A.b(B.Bt(u),$async$WJ)
case 5:s=f
J.bR(s,t)
x=6
return A.b(B.Hy(u,s),$async$WJ)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WJ,w)},
a8Z(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a8Z=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cg9.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.aiS(u[s]),$async$a8Z)
case 6:case 4:u.length===t||(0,A.H)(u),++s
x=3
break
case 5:r.x.a6(0)
case 1:return A.h(v,w)}})
return A.i($async$a8Z,w)},
cgb(d,e,f){var x=0,w=A.j(y.H)
var $async$cgb=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDZ(d,e,f),$async$cgb)
case 2:return A.h(null,w)}})
return A.i($async$cgb,w)},
cgc(d,e,f){var x=0,w=A.j(y.H)
var $async$cgc=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bE_(d,e,f),$async$cgc)
case 2:return A.h(null,w)}})
return A.i($async$cgc,w)},
FK(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FK=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Bt(d),$async$FK)
case 2:p=g
J.mS(p,new B.cga(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.Ho.U(0,v)
$.aib.U(0,e)
x=3
return A.b(B.ahI(v),$async$FK)
case 3:u=g
$.fql.U(0,v)
x=4
return A.b(A.aB(),$async$FK)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FK)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FK)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.aiS(s[q]),$async$FK)
case 12:case 10:s.length===r||(0,A.H)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.aiS(v),$async$FK)
case 13:x=14
return A.b(B.Hy(d,p),$async$FK)
case 14:return A.h(null,w)}})
return A.i($async$FK,w)},
b24(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b24=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.tb(d,e),$async$b24)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.frm(t,A.aE(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b24,w)},
Bt(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$Bt=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$Bt)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.aZ(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.R.aM(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b9(u,new B.fBb(),y.U)
r=A.A(r,r.$ti.k("ak.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$Bt,w)},
Hy(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$Hy=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$Hy)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b9(e,new B.fFD(),y.P)
t=A.A(t,t.$ti.k("ak.E"))
x=3
return A.b(v.aF("String","ngmy_doc_share_index_v1_"+u,C.R.au(t,null)),$async$Hy)
case 3:return A.h(null,w)}})
return A.i($async$Hy,w)},
bDZ(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDZ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bt(d),$async$bDZ)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fzn(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aGK(f))
x=4
return A.b(B.Hy(d,u),$async$bDZ)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDZ,w)},
bE_(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bE_=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bt(d),$async$bE_)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fzo(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cPp(f))
x=4
return A.b(B.Hy(d,u),$async$bE_)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bE_,w)},
adQ:function adQ(d){this.a=d},
fvj:function fvj(){},
fB8:function fB8(d,e){this.a=d
this.b=e},
fB9:function fB9(d){this.a=d},
fBa:function fBa(){},
cga:function cga(d){this.a=d},
byT:function byT(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=_.y=0},
fBb:function fBb(){},
fFD:function fFD(){},
fzn:function fzn(d){this.a=d},
fzo:function fzo(d){this.a=d},
a9_(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a9_=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aS(d,new B.cgf())?3:4
break
case 3:x=5
return A.b(B.b26(d,e),$async$a9_)
case 5:u=g
if(u!=null){t=u.c
B.OP(d,u.b,e,t)}v=u
x=1
break
case 4:x=d.length===1?6:7
break
case 6:t=C.d.gH(d).x
s=C.a.i(t==null?"":t)
o=s.length!==0
if(o){x=8
break}else g=o
x=9
break
case 8:x=10
return A.b(B.b21(s),$async$a9_)
case 10:case 9:if(g){v=new A.Rw(1,D.UY,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.WL(d,e),$async$a9_)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.WQ(!0,!0,d,e),$async$a9_)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.OP(d,D.AL,e,t)
v=new A.Rw(p,D.AL,t)
x=1
break}v=B.cge(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9_,w)},
WL(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$WL=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a91(null,d,e),$async$WL)
case 3:p=g
try{u=C.R.aM(0,p,null)
t=y.f.b(u)?J.t(u,"files"):null
if(!y.j.b(t)||J.ca(t)){v=null
x=1
break}}catch(o){v=null
x=1
break}if(J.aa(p)>25165824){v=null
x=1
break}x=4
return A.b(B.b20(p,d.length,e),$async$WL)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cgc(e,C.d.gH(d).a,r.b),$async$WL)
case 7:case 6:q=r.a
x=8
return A.b(B.OP(d,D.UY,e,q),$async$WL)
case 8:v=new A.Rw(d.length,D.UY,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WL,w)},
WM(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$WM=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.Z(d.c,"video/")||d.n1(D.n6)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a90(d,e),$async$WM)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.cg7(s,d,e,t),$async$WM)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b21(t),$async$WM)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.tb(e,d),$async$WM)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.WL(A.a([d],y.r),e),$async$WM)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WM,w)},
WO(){var x=0,w=A.j(y.H)
var $async$WO=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.hcm(),$async$WO)
case 2:x=3
return A.b(B.aTq(),$async$WO)
case 3:return A.h(null,w)}})
return A.i($async$WO,w)},
a90(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a90=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b23()
x=3
return A.b(B.cgb(e,d.a,u),$async$a90)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a90,w)},
OP(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$OP=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.UY&&C.a.Z(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aX(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a90(p,f),$async$OP)
case 6:o=i
case 7:switch(s){case 0:x=9
break
case 1:x=10
break
case 2:x=11
break
case 3:x=12
break
case 4:x=13
break
default:x=8
break}break
case 9:x=14
return A.b(B.cg6(o,p,u,f),$async$OP)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.cg7(o,p,f,t),$async$OP)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.cg5(o,u,p,f),$async$OP)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.H)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$OP,w)},
b26(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b26=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cgd(e,d),$async$b26)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.WQ(!1,!0,d,e),$async$b26)
case 4:u=g
if(u!=null){t=u.b
v=new A.Rw(u.a,D.AL,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b26,w)},
cgd(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cgd=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.WK(d,s,0,1),$async$cgd)
case 6:r=g
if(r==null||r.length===0){v=!1
x=1
break}case 4:e.length===u||(0,A.H)(e),++t
x=3
break
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cgd,w)},
cge(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$cge=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a91(null,d,e),$async$cge)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.htH(u)
if(t.length>800){v=null
x=1
break}v=new A.Rw(d.length,D.e3E,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cge,w)},
arI(d,e,f){return B.i_k(d,e,f)},
i_k(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$arI=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.dx(g,"\ufeff"))g=J.oc(g,1)
x=B.hcr(g)?3:4
break
case 3:x=5
return A.b(B.cg8(g),$async$arI)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.dx(g,"NGMYDOCSYNC4|")){s=C.a.i(J.oc(g,13))
try{k=B.FL(d,a0,s)
v=k
x=1
break}catch(a1){r=A.ac(a1)
$.am.$1("[doc share video cloud import] "+A.v(r))
v=null
x=1
break}}x=J.dx(g,"NGMYDOCSYNC1|")?6:7
break
case 6:q=C.a.i(J.oc(g,13))
u=9
x=12
return A.b(B.b2_(q),$async$arI)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WN(p,a0)
v=k
x=1
break
u=2
x=11
break
case 9:u=8
f=t.pop()
o=A.ac(f)
$.am.$1("[doc share cloud qr] "+A.v(o))
v=null
x=1
break
x=11
break
case 8:x=2
break
case 11:case 7:if(J.dx(g,"NGMYDOCSYNC0|"))try{n=B.hcq(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WN(n,a0)
v=k
x=1
break}catch(a1){m=A.ac(a1)
$.am.$1("[doc share inline qr] "+A.v(m))
v=null
x=1
break}if(J.dx(g,"N2|")){v=B.JH(C.a.i(J.oc(g,3)),d,a0)
x=1
break}if(J.dx(g,"NGMYDOCSYNC2|")){v=B.JH(C.a.i(J.oc(g,13)),d,a0)
x=1
break}i=A.af("https?://\\S+",!0,!1,!1,!1).cE(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c9(k,"/"))h=C.a.az(k,0,k.length-1)
else h=k
v=B.JH(h,d,a0)
x=1
break}if(J.er(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.WN(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arI,w)},
JH(d,e,f){return B.i_i(d,e,f)},
i_i(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$JH=A.e(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:g=C.a.i(a0)
f=A.af("/+$",!0,!1,!1,!1)
e=A.aE(g,f,"")
if(C.a.Z(e,"N2|"))e=C.a.i(C.a.aX(e,3))
if(C.a.Z(e,"NGMYDOCSYNC2|"))e=C.a.i(C.a.aX(e,13))
if(!C.a.Z(e,"http://")&&!C.a.Z(e,"https://"))e="http://"+e
if(C.a.c9(e,"manifest.json")){g=C.a.az(e,0,e.length-13)
f=A.af("/+$",!0,!1,!1,!1)
j=A.aE(g,f,"")}else j=e
s=j
r=A.cI(A.v(s)+"/manifest.json",0,null)
q=A.cI(A.v(s)+"/bundle.json",0,null)
u=4
x=7
return A.b(B.b1S(r),$async$JH)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b1S(A.cI(s,0,null)),$async$JH)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ca(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.m(g==null?"":g)
x=11
return A.b(B.cfL(o,r,a1,n,a2),$async$JH)
case 11:m=a4
x=J.ca(m)?12:13
break
case 12:x=14
return A.b(B.cfK(q),$async$JH)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.WN(l,a2),$async$JH)
case 17:i=a4
m=i==null?A.a([],y.r):i
case 16:case 13:g=J.ca(m)?null:m
v=g
x=1
break
u=2
x=6
break
case 4:u=3
d=t.pop()
k=A.ac(d)
$.am.$1("[doc share lan import] "+A.v(k))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$JH,w)},
a91(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a91=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aJ(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gN(u)
x=5
return A.b(B.tb(f,r),$async$a91)
case 5:q=h
if(q==null||q.length===0){x=3
break}p.push(A.J(["name",r.b,"mime",r.c,"sizeBytes",r.d,"data",C.cP.gcm().aN(q)],t,s))
x=3
break
case 4:u=A.S(t,y.C)
u.n(0,"marker","ngmyDocShareBundle")
u.n(0,"version",1)
u.n(0,"ownerEmail",C.a.i(f.toLowerCase()))
u.n(0,"exportedAt",new A.Y(Date.now(),0,!1).ac().al())
if(d!=null&&d.length!==0)u.n(0,"deliveryVia",d)
u.n(0,"files",p)
v=C.R.au(u,null)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a91,w)},
WN(d,e){return B.i_j(d,e)},
i_j(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$WN=A.e(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:u=4
s=C.R.aM(0,a2,null)
f=y.f
if(!f.b(s)){v=null
x=1
break}e=J.t(s,"marker")
if(J.m(e==null?"":e)!=="ngmyDocShareBundle"){v=null
x=1
break}r=J.t(s,"files")
if(!y.j.b(r)){v=null
x=1
break}e=J.t(s,"ownerEmail")
q=J.m(e==null?"":e)
e=J.t(s,"deliveryVia")
p=J.m(e==null?"":e)
o=J.z(p,"myCode")?"Received via My Code":"Received via QR"
n=A.a([],y.r)
e=J.aJ(r)
case 7:if(!e.A()){x=8
break}m=e.gN(e)
if(!f.b(m)){x=7
break}d=J.t(m,"name")
l=J.m(d==null?"file":d)
d=J.t(m,"mime")
k=J.m(d==null?"application/octet-stream":d)
d=J.t(m,"data")
j=J.m(d==null?"":d)
if(J.aa(j)===0){x=7
break}i=C.cN.aN(j)
d=J.aa(q)!==0?q:null
x=9
return A.b(B.CD(i,a3,d,k,l,o),$async$WN)
case 9:h=a5
if(h!=null)J.bR(n,h)
x=7
break
case 8:f=J.aa(n)===0?null:n
v=f
x=1
break
u=2
x=6
break
case 4:u=3
a1=t.pop()
g=A.ac(a1)
$.am.$1("[doc share bundle] "+A.v(g))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$WN,w)},
OO:function OO(d,e){this.a=d
this.b=e},
cgf:function cgf(){},
a3a(d){var x=A.Q(d).ax.a===C.H,w=x?D.ak4:D.ahv,v=x?D.alY:C.c,u=x?C.aQ:C.a_,t=x?C.bQ:C.ao,s=x?D.aj1:C.bo
return new A.aIO([w,s,v,u,t,x?C.fs:C.bW])},
hKH(d,e){var x=e?C.w.j(0.72):C.ba
return A.cp(null,x,!0,null,new B.h4d(e),d,null,!0,!0,y.N)},
cfV(d,e,f,g,h,i,j,k,l){return new B.WF(e,l,d,f,k,j,g,h,i,null)},
a04(d,e,f,g,h,i,j){return new B.bgy(g,h,j,e,i,d,f,null)},
h4d:function h4d(d){this.a=d},
a01:function a01(d,e){this.c=d
this.a=e},
aBR:function aBR(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
dfd:function dfd(d){this.a=d},
dfb:function dfb(d){this.a=d},
dfc:function dfc(d){this.a=d},
byu:function byu(){},
WF:function WF(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
aFN:function aFN(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
e_9:function e_9(d){this.a=d},
dZx:function dZx(d,e){this.a=d
this.b=e},
dZy:function dZy(d,e){this.a=d
this.b=e},
dZ6:function dZ6(d,e,f){this.a=d
this.b=e
this.c=f},
dZ5:function dZ5(d){this.a=d},
dZ7:function dZ7(d,e){this.a=d
this.b=e},
dZc:function dZc(d,e,f){this.a=d
this.b=e
this.c=f},
dZb:function dZb(d){this.a=d},
dZY:function dZY(d,e){this.a=d
this.b=e},
dZZ:function dZZ(d){this.a=d},
dZu:function dZu(d,e,f){this.a=d
this.b=e
this.c=f},
dZr:function dZr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dZa:function dZa(d){this.a=d},
dZC:function dZC(d){this.a=d},
dZB:function dZB(){},
dZg:function dZg(d){this.a=d},
dZV:function dZV(d,e){this.a=d
this.b=e},
dZW:function dZW(d,e){this.a=d
this.b=e},
dZX:function dZX(d,e){this.a=d
this.b=e},
dZs:function dZs(d,e){this.a=d
this.b=e},
dZt:function dZt(d,e){this.a=d
this.b=e},
dZO:function dZO(d,e){this.a=d
this.b=e},
dZK:function dZK(d){this.a=d},
dZJ:function dZJ(d){this.a=d},
dZL:function dZL(){},
dZM:function dZM(){},
dZN:function dZN(d,e){this.a=d
this.b=e},
dZP:function dZP(){},
dZQ:function dZQ(d){this.a=d},
dZI:function dZI(d,e){this.a=d
this.b=e},
dZD:function dZD(d){this.a=d},
dZE:function dZE(d){this.a=d},
dZF:function dZF(d){this.a=d},
dZG:function dZG(d){this.a=d},
dZH:function dZH(d){this.a=d},
dZd:function dZd(){},
dZe:function dZe(d){this.a=d},
dZf:function dZf(d,e){this.a=d
this.b=e},
dZ9:function dZ9(d,e){this.a=d
this.b=e},
dZ8:function dZ8(d,e,f){this.a=d
this.b=e
this.c=f},
dZv:function dZv(d){this.a=d},
dZw:function dZw(d,e,f){this.a=d
this.b=e
this.c=f},
dZp:function dZp(d,e){this.a=d
this.b=e},
dZl:function dZl(d){this.a=d},
dZi:function dZi(d,e,f){this.a=d
this.b=e
this.c=f},
dZm:function dZm(d){this.a=d},
dZn:function dZn(d){this.a=d},
dZo:function dZo(){},
dZq:function dZq(d,e){this.a=d
this.b=e},
dZj:function dZj(d){this.a=d},
dZh:function dZh(d,e,f){this.a=d
this.b=e
this.c=f},
dZk:function dZk(){},
dZA:function dZA(d){this.a=d},
dZz:function dZz(d,e){this.a=d
this.b=e},
dZU:function dZU(d,e){this.a=d
this.b=e},
dZR:function dZR(d){this.a=d},
dZS:function dZS(d,e){this.a=d
this.b=e},
dZT:function dZT(d){this.a=d},
e_6:function e_6(d){this.a=d},
e_4:function e_4(d){this.a=d},
e_5:function e_5(d){this.a=d},
e_7:function e_7(){},
e_8:function e_8(d,e){this.a=d
this.b=e},
e_0:function e_0(d,e){this.a=d
this.b=e},
e_1:function e_1(d,e,f){this.a=d
this.b=e
this.c=f},
e__:function e__(d,e,f){this.a=d
this.b=e
this.c=f},
e_2:function e_2(d,e){this.a=d
this.b=e},
e_3:function e_3(d,e){this.a=d
this.b=e},
aBO:function aBO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgx:function bgx(d,e,f){this.c=d
this.d=e
this.a=f},
df9:function df9(){},
dfa:function dfa(){},
ae9:function ae9(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.a=n},
dfx:function dfx(){},
dfw:function dfw(d){this.a=d},
a03:function a03(d,e,f){this.c=d
this.d=e
this.a=f},
aBT:function aBT(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
dft:function dft(d){this.a=d},
dfu:function dfu(d,e,f){this.a=d
this.b=e
this.c=f},
dfv:function dfv(d,e){this.a=d
this.b=e},
dfr:function dfr(d,e){this.a=d
this.b=e},
dfp:function dfp(d){this.a=d},
dfn:function dfn(d){this.a=d},
dfk:function dfk(d){this.a=d},
dfq:function dfq(d){this.a=d},
dfm:function dfm(d){this.a=d},
dfs:function dfs(d){this.a=d},
dfo:function dfo(d){this.a=d},
dfl:function dfl(d){this.a=d},
a00:function a00(d,e,f){this.c=d
this.d=e
this.a=f},
aBQ:function aBQ(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
df6:function df6(d){this.a=d},
df5:function df5(d,e){this.a=d
this.b=e},
df7:function df7(d){this.a=d},
df4:function df4(d,e){this.a=d
this.b=e},
df8:function df8(d){this.a=d},
df3:function df3(d,e){this.a=d
this.b=e},
df_:function df_(d){this.a=d},
df0:function df0(d){this.a=d},
df1:function df1(d,e){this.a=d
this.b=e},
df2:function df2(d){this.a=d},
R4:function R4(d,e,f){this.c=d
this.d=e
this.a=f},
aBW:function aBW(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
dfK:function dfK(d){this.a=d},
dfL:function dfL(d){this.a=d},
dfM:function dfM(d){this.a=d},
dfN:function dfN(d){this.a=d},
dfO:function dfO(d,e){this.a=d
this.b=e},
dfP:function dfP(d){this.a=d},
dfR:function dfR(d){this.a=d},
dfQ:function dfQ(d){this.a=d},
a05:function a05(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aBU:function aBU(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
dfG:function dfG(d,e){this.a=d
this.b=e},
dfH:function dfH(d,e){this.a=d
this.b=e},
dfy:function dfy(d,e,f){this.a=d
this.b=e
this.c=f},
dfz:function dfz(d){this.a=d},
dfA:function dfA(){},
dfF:function dfF(){},
dfB:function dfB(d,e){this.a=d
this.b=e},
dfC:function dfC(d,e){this.a=d
this.b=e},
dfD:function dfD(d,e){this.a=d
this.b=e},
dfE:function dfE(d,e){this.a=d
this.b=e},
ae7:function ae7(d,e){this.c=d
this.a=e},
deZ:function deZ(d){this.a=d},
a0_:function a0_(d){this.a=d},
aBP:function aBP(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a06:function a06(d,e){this.c=d
this.a=e},
aBV:function aBV(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
dfJ:function dfJ(d){this.a=d},
dfI:function dfI(d){this.a=d},
bgy:function bgy(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
i_l(){var x,w=$.ob(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"VT"+C.d.i5(v)},
OQ(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$OQ=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$OQ)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_video_relay_v1",null,!1,C.bP),$async$OQ)
case 8:s=e
if(s==null){v=A.S(y.N,y.z)
x=1
break}r=J.t(s,"relays")
if(y.f.b(r)){p=A.a4(r,y.N,y.z)
v=p
x=1
break}u=2
x=7
break
case 5:u=4
n=t.pop()
q=A.ac(n)
$.am.$1("[doc share video cloud] load: "+A.v(q))
x=7
break
case 4:x=2
break
case 7:v=A.S(y.N,y.z)
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$OQ,w)},
a92(d){return B.i_m(d)},
i_m(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a92=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a92)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iR("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d4,null),$async$a92)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
s=A.ac(q)
$.am.$1("[doc share video cloud] save: "+A.v(s))
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a92,w)},
WP(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$WP=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OQ(),$async$WP)
case 3:s=g
r=J.a2(s)
q=r.h(s,d)
if(!y.f.b(q)){x=1
break}u=y.N
t=y.z
t=A.dC(A.a4(q,u,t),u,t)
t.u(0,e)
t.n(0,"updatedAt",new A.Y(Date.now(),0,!1).ac().al())
r.n(s,d,t)
x=4
return A.b(B.a92(s),$async$WP)
case 4:case 1:return A.h(v,w)}})
return A.i($async$WP,w)},
WQ(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$WQ=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.cg(),$async$WQ)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bA(f,!0,y.U)
else{t=A.U(f).k("X<1>")
u=A.A(new A.X(f,new B.cgh(),t),t.k("L.E"))}if(u.length===0){v=null
x=1
break}s=B.i_l()
t=A.U(u).k("O<1,a7<n,aF>>")
r=A.A(new A.O(u,new B.cgi(s),t),t.k("ak.E"))
x=6
return A.b(B.OQ(),$async$WQ)
case 6:q=i
J.aN(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=7
return A.b(B.a92(q),$async$WQ)
case 7:x=8
return A.b(B.a93(r,u,g,s),$async$WQ)
case 8:v=new A.bsm(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WQ,w)},
arJ(d){var x=0,w=A.j(y.y),v,u,t
var $async$arJ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.OQ(),$async$arJ)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arJ,w)},
cgj(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$cgj=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.OQ(),$async$cgj)
case 3:s=r.t(f,C.a.i(d))
if(!y.f.b(s)){v=null
x=1
break}u=J.a2(s)
t=u.h(s,"uploadProgress")
if(typeof t=="number"){v=t
x=1
break}v=J.z(u.h(s,"ready"),!0)?1:0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cgj,w)},
a93(d,e,f,g){return B.i_n(d,e,f,g)},
i_n(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a93=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.m(n==null?"":n)
if(J.aa(q)===0){x=8
break}x=10
return A.b(B.arH("media",r,new B.cgg(s,e,g),f,q),$async$a93)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.WP(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a93)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.WP(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$a93)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ac(l)
$.am.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.WP(g,A.J(["ready",!1,"uploading",!1,"error",J.m(o)],y.N,y.z)),$async$a93)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a93,w)},
FL(d,e,f){return B.i_o(d,e,f)},
i_o(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FL=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.Z(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$FL)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.arJ(b3),$async$FL)
case 7:if(c0){x=6
break}x=8
return A.b(A.bO(C.jg,null,g),$async$FL)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.arJ(b3),$async$FL)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.OQ(),$async$FL)
case 10:e=c0
g=J.a2(e)
d=g.h(e,b3)
a0=y.f
if(!a0.b(d)){v=null
x=1
break}a1=J.a2(d)
a2=A.aU(a1.h(d,"usesRemaining"))
a3=a2==null?null:C.h.M(a2)
if(a3==null)a3=0
if(a3<=0){v=null
x=1
break}a4=a1.h(d,"files")
if(!y.j.b(a4)||J.ca(a4)){v=null
x=1
break}a1=a1.h(d,"ownerEmail")
s=J.m(a1==null?"":a1)
a1=J.a2(a4)
r=a1.gI(a4)
q=0
p=A.a([],y.r)
a2=a1.gad(a4),a5=y.N,a6=b6==null
case 11:if(!a2.A()){x=12
break}a7=a2.gN(a2)
if(!a0.b(a7)){x=11
break}a8=J.a2(a7)
a9=a8.h(a7,"name")
o=J.m(a9==null?"video.mp4":a9)
a9=a8.h(a7,"mime")
n=J.m(a9==null?"video/mp4":a9)
a8=a8.h(a7,"storagePath")
m=J.m(a8==null?"":a8)
if(J.aa(m)===0){x=11
break}u=14
a8=$.f4().b
a8===$&&A.d()
a8=a8.at
a8===$&&A.d()
a9=a8.c
a9===$&&A.d()
b0=A.nP(null,null,a5,a5)
b0.u(0,a8.b)
l=new A.ack(a8.a,b0,"media",a8.d,a9).O5(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b1T(k,n,o,s,b7),$async$FL)
case 17:j=c0
if(j!=null){J.bR(p,j);++q
if(!a6)b6.$2(q,r)}u=2
x=16
break
case 14:u=13
b4=t.pop()
i=A.ac(b4)
$.am.$1("[doc share video cloud] download "+A.v(o)+": "+A.v(i))
x=16
break
case 13:x=2
break
case 16:x=11
break
case 12:if(J.aa(p)===0){v=null
x=1
break}b2=a3-1
x=b2<=0?18:20
break
case 18:g.U(e,b3)
g=a1.gad(a4),a1=y.s
case 21:if(!g.A()){x=22
break}a7=g.gN(g)
x=a0.b(a7)?23:24
break
case 23:a2=J.t(a7,"storagePath")
h=J.m(a2==null?"":a2)
x=J.aa(h)!==0?25:26
break
case 25:u=28
a2=$.f4().b
a2===$&&A.d()
a2=a2.at
a2===$&&A.d()
a6=a2.c
a6===$&&A.d()
a8=A.nP(null,null,a5,a5)
a8.u(0,a2.b)
x=31
return A.b(new A.ack(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FL)
case 31:u=2
x=30
break
case 28:u=27
b5=t.pop()
x=30
break
case 27:x=2
break
case 30:case 26:case 24:x=21
break
case 22:x=19
break
case 20:a0=y.z
a0=A.dC(A.a4(d,a5,a0),a5,a0)
a0.n(0,"usesRemaining",b2)
a0.n(0,"lastUsedAt",new A.Y(Date.now(),0,!1).ac().al())
g.n(e,b3,a0)
case 19:x=32
return A.b(B.a92(e),$async$FL)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FL,w)},
cgh:function cgh(){},
cgi:function cgi(d){this.a=d},
cgg:function cgg(d,e,f){this.a=d
this.b=e
this.c=f},
aTq(){var x=0,w=A.j(y.H),v,u
var $async$aTq=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.iah=null
v=y.H
u=A.ep(null,v)
x=2
return A.b(u,$async$aTq)
case 2:u=A.ep(null,v)
x=3
return A.b(u,$async$aTq)
case 3:u=$.hi_
u=u==null?null:u.bG(0)
x=4
return A.b(y.x.b(u)?u:A.ep(u,v),$async$aTq)
case 4:$.hi_=$.ijA=$.ijB=null
return A.h(null,w)}})
return A.i($async$aTq,w)},
fFb(d){var x=0,w=A.j(y.H),v,u
var $async$fFb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.aaN){x=1
break}u=new A.bn($.bF,y.d4)
d.c=new B.fFc(new A.c5(u,y.aY))
x=3
return A.b(u.hW(0,C.h3,new B.fFd()),$async$fFb)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fFb,w)},
ijv(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.i_5(x):x},
hi5(d){var x=0,w=A.j(y.T),v,u,t
var $async$hi5=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,13))
if(C.a.Z(u,"WR")){v=B.arL(u)
x=1
break}v=B.hcq(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hi5,w)},
hi4(d){var x=0,w=A.j(y.T),v,u,t
var $async$hi4=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,14))
if(C.a.Z(u,"WR")){v=B.arM(u)
x=1
break}v=B.hcq(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hi4,w)},
h_z(d){var x=0,w=A.j(y.T),v
var $async$h_z=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arM(d),$async$h_z)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$h_z,w)},
bEX(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bEX=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hi4(d),$async$bEX)
case 3:q=f
if(q==null){x=1
break}t=C.R.aM(0,q,null)
if(!y.f.b(t)){x=1
break}s=J.a2(t)
r=s.h(t,"s")
s=r==null?s.h(t,"sdp"):r
u=J.m(s==null?"":s)
J.aa(u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bEX,w)},
fsk(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$fsk=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.WJ(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.CD(d.a8a(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fsk,w)},
Hz(d,e,f){return B.im2(d,e,f)},
im2(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Hz=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.hi5(a1),$async$Hz)
case 3:e=a4
if(e==null){v=null
x=1
break}u=C.R.aM(0,e,null)
if(!y.f.b(u)){v=null
x=1
break}t=J.a2(u)
s=t.h(u,"s")
if(s==null)s=t.h(u,"sdp")
r=J.m(s==null?"":s)
q=t.h(u,"f")
if(q==null)q=t.h(u,"manifest")
if(r.length===0||!y.j.b(q)){v=null
x=1
break}p=J.aa(q)
o=C.a.i(a1)
if(C.a.Z(o,"NGMYDOCSYNC3|")){n=C.a.i(C.a.aX(o,13))
m=C.a.Z(n,"WR")?n:null}else m=null
d=$
x=4
return A.b($.hMG().aH3(D.dMB,null),$async$Hz)
case 4:l=d.hi_=a4
f.a="file"
f.b="application/octet-stream"
k=new A.adM(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bn($.bF,y.b1)
l.y=new B.fG5(f,k,new B.fG6(f,a2,k,j,a0,p),a2,j,a0,p,new A.c5(t,y.ch))
x=5
return A.b(l.a9y(0,new B.Z_(r,"offer")),$async$Hz)
case 5:d=l
x=7
return A.b(l.an1(0),$async$Hz)
case 7:x=6
return A.b(d.a9q(0,a4),$async$Hz)
case 6:x=8
return A.b(B.fFb(l),$async$Hz)
case 8:x=9
return A.b(l.ars(),$async$Hz)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.ijv(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.R.au(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.arN(m,h),$async$Hz)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.htH(h)
case 11:v=new A.brB(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Hz,w)},
fFc:function fFc(d){this.a=d},
fFd:function fFd(){},
fG6:function fG6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fG5:function fG5(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fG4:function fG4(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
io6(d){switch(d){case"new":return D.eOw
case"checking":return D.eOx
case"connected":return D.eOz
case"completed":return D.eOy
case"failed":return D.eOB
case"disconnected":return D.eOC
case"closed":return D.aTN
case"count":return D.eOA}return D.aTN},
io7(d){switch(d){case"new":return D.aTO
case"gathering":return D.eOD
case"complete":return D.aaN}return D.aTO},
ize(d){switch(d){case"stable":return D.eOE
case"have-local-offer":return D.eOF
case"have-local-pranswer":return D.eOH
case"have-remote-offer":return D.eOG
case"have-remote-pranswer":return D.eOI
case"closed":return D.aTU}return D.aTU},
ixo(d){switch(d){case"new":return D.aTR
case"connecting":return D.aTS
case"connected":return D.aTT
case"closed":return D.aaO
case"disconnected":return D.aTQ
case"failed":return D.aTP}return D.aaO},
abi:function abi(d,e){this.a=d
this.b=e},
PO:function PO(d,e){this.a=d
this.b=e},
YZ:function YZ(d,e){this.a=d
this.b=e},
PN:function PN(d,e){this.a=d
this.b=e},
Gc:function Gc(d,e){this.a=d
this.b=e},
ctO:function ctO(){},
hea(d){var x=new B.Gb()
x.a=d
x.b=!0
return x},
Gb:function Gb(){this.b=this.a=$},
abh:function abh(){},
aw4:function aw4(){},
Z_:function Z_(d,e){this.a=d
this.b=e},
hcm(){var x=0,w=A.j(y.H)
var $async$hcm=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hcm,w)},
hcp(d,e,f){var x=0,w=A.j(y.T),v
var $async$hcp=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.Z(e.c,"video/")||e.n1(D.n6))){v=null
x=1
break}v=B.h_Q(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hcp,w)},
htH(d){var x,w=F.agV.a6a(C.dY.aN(d),null)
if(w.length===0){x=C.dY.aN(d)
return C.cP.gcm().aN(x)}return C.cP.gcm().aN(w)},
i_4(d){var x,w,v=C.cN.aN(d)
try{x=C.cg.cF(0,F.agU.bgE(v,!1))
return x}catch(w){x=C.cg.cF(0,v)
return x}},
hcq(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.Z(t,s))return B.i_4(C.a.aX(t,s.length))
w=e+"|"
if(C.a.Z(t,w)){x=C.a.aX(t,w.length)
try{v=C.cg.cF(0,C.cN.aN(x))
return v}catch(u){return x}}return null},
i_5(d){var x,w,v,u,t,s=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0,u=0;u<w;++u){t=C.a.i(x[u])
if(t.length===0)continue
if(C.a.Z(t,"a=extmap"))continue
if(C.a.Z(t,"a=ssrc"))continue
if(C.a.Z(t,"a=msid"))continue
if(C.a.Z(t,"a=rtcp"))continue
if(C.a.Z(t,"a=rtpmap"))continue
if(C.a.Z(t,"a=fmtp"))continue
if(C.a.Z(t,"a=rtcp-fb"))continue
if(C.a.Z(t,"a=mid:"))continue
if(C.a.Z(t,"a=group:"))continue
if(C.a.Z(t,"a=setup:"))continue
if(C.a.Z(t,"a=ice-options:"))continue
if(C.a.Z(t,"a=candidate")){if(v>=2)continue;++v}s.push(t)}return C.d.aJ(s,"\n")},
i_6(){var x,w=$.ob(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"DS"+C.d.i5(v)},
b1Z(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b1Z=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bP),$async$b1Z)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ac(o)
$.am.$1("[doc share qr stash] load "+A.v(p)+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b1Z,w)},
cg_(d,e){return B.i_7(d,e)},
i_7(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$cg_=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.iR("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d4,null),$async$cg_)
case 7:r=g
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ac(o)
$.am.$1("[doc share qr stash] save "+A.v(p)+": "+A.v(s))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cg_,w)},
b21(d){var x=0,w=A.j(y.y),v,u,t
var $async$b21=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1Z(d),$async$b21)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.m(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b21,w)},
b20(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b20=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.i_6()
r=C.a.i(f)
t=C.dY.aN(s)
x=3
return A.b(B.cg_(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cP.gcm().aN(t),"usesRemaining",999999,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$b20)
case 3:if(!h){v=null
x=1
break}v=new A.a27("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b20,w)},
b2_(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b2_=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.aa(o)===0){v=null
x=1
break}x=3
return A.b(B.b1Z(o),$async$b2_)
case 3:r=f
if(r==null){v=null
x=1
break}q=J.t(r,"payload")
u=J.m(q==null?"":q)
if(J.aa(u)===0){v=null
x=1
break}try{t=C.cg.cF(0,C.cN.aN(u))
if(J.iT(t).length===0){v=null
x=1
break}v=t
x=1
break}catch(n){s=A.ac(n)
$.am.$1("[doc share qr stash] decode "+A.v(o)+": "+A.v(s))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$b2_,w)},
cg0(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$cg0=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.aa(q)===0){x=1
break}u=4
x=7
return A.b(O.bFV("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d4),$async$cg0)
case 7:u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ac(p)
$.am.$1("[doc share qr stash] delete "+A.v(q)+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cg0,w)},
b22(d){var x=0,w=A.j(y.h),v,u,t
var $async$b22=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.JD(),$async$b22)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a4(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b22,w)},
arE(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$arE=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arE)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.aZ(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b22(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arE,w)},
arC(d,e){var x=0,w=A.j(y.H)
var $async$arC=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arC)
case 3:x=2
return A.b(g.aF("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$arC)
case 2:return A.h(null,w)}})
return A.i($async$arC,w)},
a8V(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a8V=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8V)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.JD(),$async$a8V)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dm(s)
if(q.an(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=5
return A.b(A.a8U(s),$async$a8V)
case 5:x=6
return A.b(B.arC(f,u),$async$a8V)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8V,w)},
a8W(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8W=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8W)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.JD(),$async$a8W)
case 4:u=j
t=C.a.i(d.toLowerCase())
s=J.a2(u)
r=s.h(u,t)
if(!y.f.b(r)){v=!1
x=1
break}q=J.t(r,"ownerEmail")
if(C.a.i(J.m(q==null?"":q).toLowerCase())!==C.a.i(g.toLowerCase())){v=!1
x=1
break}p=A.a4(r,y.N,y.z)
q=C.a.i(f)
if(q.length!==0){p.n(0,"schoolName",q)
p.n(0,"organizationName",q)}if(h!=null&&C.a.i(h).length>=4)p.n(0,"password",C.a.i(h))
x=e!=null&&C.a.i(e).length!==0?5:7
break
case 5:o=C.a.i(e.toLowerCase())
if(o!==t&&s.an(u,o)){v=!1
x=1
break}q=C.a.i(e)
p.n(0,"loginCode",q)
s.U(u,t)
s.n(u,o,p)
x=8
return A.b(B.arC(g,q),$async$a8W)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a8U(u),$async$a8W)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8W,w)},
a8X(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8X=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8X)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.JD(),$async$a8X)
case 4:u=o.t(i,C.a.i(e.toLowerCase()))
if(!y.f.b(u)){v=!1
x=1
break}t=J.a2(u)
if(!J.z(t.h(u,"active"),!0)){v=!1
x=1
break}s=t.h(u,"password")
if(J.m(s==null?"":s)!==C.a.i(g)){v=!1
x=1
break}s=t.h(u,"ownerEmail")
s=B.b1W(d,J.m(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a8X)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.aF("String","ngmy_doc_share_school_session_"+s,C.R.au(A.J(["loginCode",q,"schoolName",J.m(t==null?"Organization":t),"loginAt",new A.Y(Date.now(),0,!1).ac().al()],p,p),null)),$async$a8X)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8X,w)},
cg1(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cg1=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.aa(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$cg1)
case 7:s=f
p=A.v(n)
r=A.aZ(J.t(s.a,"ngmy_doc_share_school_session_"+p))
if(r==null||r.length===0){v=null
x=1
break}q=C.R.aM(0,r,null)
if(!y.f.b(q)){v=null
x=1
break}p=A.a4(q,y.N,y.z)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cg1,w)},
JE(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$JE=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cg1(d),$async$JE)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.m(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b22(t),$async$JE)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.arD(d),$async$JE)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b1W(e,J.m(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.arD(d),$async$JE)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JE,w)},
arD(d){var x=0,w=A.j(y.H)
var $async$arD=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arD)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$arD)
case 2:return A.h(null,w)}})
return A.i($async$arD,w)},
b23(){var x,w=$.ob(),v=J.eI(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(32)]
return C.d.i5(v)},
a8Y(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hcr(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.af("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.af("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
cg4(d){return B.i_9(d)},
i_9(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$cg4=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a8Y(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bP),$async$cg4)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ac(o)
$.am.$1("[doc share short code] load "+d+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cg4,w)},
arG(d,e){return B.i_a(d,e)},
i_a(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$arG=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a8Y(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.iR("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d4,null),$async$arG)
case 7:r=g
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ac(o)
$.am.$1("[doc share short code] save "+d+": "+A.v(s))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arG,w)},
cg6(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cg6=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8Y(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.arG(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cg6)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cg6,w)},
cg5(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cg5=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8Y(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.arG(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cg5)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cg5,w)},
cg7(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$cg7=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8Y(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.arG(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cg7,w)},
cg8(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$cg8=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hcr(d)){v=null
x=1
break}x=3
return A.b(B.cg4(d),$async$cg8)
case 3:u=f
if(u==null){v=null
x=1
break}t=J.a2(u)
s=t.h(u,"lanPayload")
r=C.a.i(J.m(s==null?"":s))
if(r.length!==0){v=r
x=1
break}s=t.h(u,"inlinePayload")
q=C.a.i(J.m(s==null?"":s))
if(q.length!==0){v=q
x=1
break}t=t.h(u,"stashToken")
p=C.a.i(J.m(t==null?"":t))
if(p.length===0){v=null
x=1
break}v="NGMYDOCSYNC1|"+p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cg8,w)},
a94(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a94=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a94)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bP),$async$a94)
case 8:s=e
if(s==null){v=A.S(y.N,y.z)
x=1
break}r=J.t(s,"signals")
if(y.f.b(r)){p=A.a4(r,y.N,y.z)
v=p
x=1
break}u=2
x=7
break
case 5:u=4
n=t.pop()
q=A.ac(n)
$.am.$1("[doc share webrtc stash] load: "+A.v(q))
x=7
break
case 4:x=2
break
case 7:v=A.S(y.N,y.z)
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a94,w)},
arK(d){return B.i_p(d)},
i_p(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$arK=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$arK)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iR("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d4,null),$async$arK)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
s=A.ac(q)
$.am.$1("[doc share webrtc stash] save: "+A.v(s))
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arK,w)},
arL(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$arL=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.aa(j)===0||!J.dx(j,"WR")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arL)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a94(),$async$arL)
case 4:s=f
r=J.t(s,j)
if(!y.f.b(r)){v=null
x=1
break}m=J.t(r,"offer")
q=J.m(m==null?"":m)
if(J.aa(q)===0){v=null
x=1
break}u=6
p=C.cg.cF(0,C.cN.aN(q))
if(J.iT(p).length===0){v=null
x=1
break}m=y.N
l=y.z
o=A.dC(A.a4(r,m,l),m,l)
J.aN(o,"offerConsumedAt",new A.Y(Date.now(),0,!1).ac().al())
J.aN(s,j,o)
x=9
return A.b(B.arK(s),$async$arL)
case 9:v=p
x=1
break
u=2
x=8
break
case 6:u=5
i=t.pop()
n=A.ac(i)
$.am.$1("[doc share webrtc stash] offer decode: "+A.v(n))
v=null
x=1
break
x=8
break
case 5:x=2
break
case 8:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arL,w)},
arN(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$arN=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.cg(),$async$arN)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a94(),$async$arN)
case 4:u=g
t=J.a2(u)
s=t.h(u,p)
if(!y.f.b(s)){v=!1
x=1
break}r=y.N
q=y.z
q=A.dC(A.a4(s,r,q),r,q)
r=C.dY.aN(C.a.i(e))
q.n(0,"answer",C.cP.gcm().aN(r))
q.n(0,"answerAt",new A.Y(Date.now(),0,!1).ac().al())
t.n(u,p,q)
x=5
return A.b(B.arK(u),$async$arN)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arN,w)},
arM(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$arM=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arM)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a94(),$async$arM)
case 4:s=o.t(f,p)
if(!y.f.b(s)){v=null
x=1
break}r=J.t(s,"answer")
u=J.m(r==null?"":r)
if(J.aa(u)===0){v=null
x=1
break}try{r=C.cg.cF(0,C.cN.aN(u))
v=r
x=1
break}catch(n){t=A.ac(n)
$.am.$1("[doc share webrtc stash] answer decode: "+A.v(t))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$arM,w)},
aqB(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$aqB=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aV.aE$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbg()
if(!(p instanceof A.oz)){v=null
x=1
break}x=3
return A.b(p.lG(e),$async$aqB)
case 3:r=g
u=4
x=7
return A.b(r.hv(C.h7),$async$aqB)
case 7:q=g
o=q
o=o==null?null:J.eP(J.tE(o))
v=o
s=[1]
x=5
break
s.push(6)
x=5
break
case 4:s=[2]
case 5:u=2
r.t()
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aqB,w)},
ivc(d,e){var x,w,v=J.eI(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b3(C.n.v(w),5,"0")
return v},
fYK(d){return B.ive(d)},
ive(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$fYK=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").Uh(d,3600),$async$fYK)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ac(p)
$.am.$1("[supabase signed url] "+d+": "+A.v(s))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$fYK,w)},
E6(d,e,f,g,h,i){var x=null
return B.ivb(d,e,f,g,h,i)},
ivb(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$E6=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.htK(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hct(r),$async$E6)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.fYK(o),$async$E6)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a8Z(r),$async$E6)
case 14:v=null
x=1
break
case 13:e=$.bF.h(0,C.aXz)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.Ig(A.a([],g))
x=15
return A.b(d.fl(0,A.awU("GET",A.cI(n,0,null))).d5(0,C.Ho),$async$E6)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a8Z(r),$async$E6)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.Lt(d)
u=19
case 22:x=24
return A.b(d.A(),$async$E6)
case 24:if(!b2){x=23
break}k=d.gN(0)
q+=J.aa(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b25(r,k),$async$E6)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a5(0),$async$E6)
case 26:x=s.pop()
break
case 21:case 9:b0.length===i||(0,A.H)(b0),++f
x=8
break
case 10:i=B.WJ(r)
v=i
x=1
break
u=2
x=7
break
case 5:u=4
a4=t.pop()
j=A.ac(a4)
$.am.$1("[supabase multipart download] "+a6+": "+A.v(j))
x=27
return A.b(B.a8Z(r),$async$E6)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$E6,w)},
aT4(d){return B.ivd(d)},
ivd(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aT4=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").U(0,d),$async$aT4)
case 7:u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ac(p)
$.am.$1("[supabase remove paths]: "+A.v(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aT4,w)}},D,N,W,X,Y,Z
J=c[1]
A=c[0]
C=c[2]
O=c[68]
I=c[105]
P=c[317]
Q=c[53]
F=c[309]
K=c[198]
G=c[70]
R=c[275]
S=c[276]
E=c[266]
H=c[108]
T=c[73]
U=c[199]
V=c[273]
L=c[253]
M=c[318]
B=a.updateHolder(c[26],B)
D=c[316]
N=c[247]
W=c[80]
X=c[292]
Y=c[300]
Z=c[89]
B.ctP.prototype={
aH3(d,e){return this.cQY(d,e)},
cQY(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aH3=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dC(r,s,t)
t.u(0,d)
u=new q(A.ky(A.cy(t)))
t=J.m(u)
v=B.i3O(C.cP.gcm().aN(new A.cY(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aH3,w)}}
B.b6Y.prototype={
bCO(d){var x=this,w=x.w
w.onclose=A.hI(new B.ctK(x))
w.onopen=A.hI(new B.ctL(x))
w.onmessage=A.hI(new B.ctM(x))
w.onbufferedamountlow=A.hI(new B.ctN(x))},
gd3(d){return this.x},
ajj(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$ajj=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.Gb()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hea(J.eP(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.ee(d.arrayBuffer(),y.af),$async$ajj)
case 8:v=t.hea(s.apP(f,0,null))
x=1
break
case 7:case 4:v=B.hea(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ajj,w)}}
B.b6Z.prototype={
bCP(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hI(new B.ctQ(x)))
w.addEventListener("icecandidate",A.hI(new B.ctR(x)))
w.addEventListener("iceconnectionstatechange",A.hI(new B.ctS(x)))
w.onicegatheringstatechange=A.hI(new B.ctT(x))
w.addEventListener("signalingstatechange",A.hI(new B.ctU(x)))
if(!$.hmb())w.addEventListener("connectionstatechange",A.hI(new B.ctV(x)))
w.addEventListener("negotiationneeded",A.hI(new B.ctW(x)))
w.addEventListener("track",A.hI(new B.ctX(x)))},
an1(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$an1=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.ee(s.createAnswer(A.ky(A.cy(A.S(y.N,y.z)))),y.aQ),$async$an1)
case 3:t=f
v=new B.Z_(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$an1,w)},
a9q(d,e){return this.brV(0,e)},
brV(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9q=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setLocalDescription({type:u,sdp:t}),y.R),$async$a9q)
case 2:return A.h(null,w)}})
return A.i($async$a9q,w)},
a9y(d,e){return this.bsh(0,e)},
bsh(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9y=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$a9y)
case 2:return A.h(null,w)}})
return A.i($async$a9y,w)},
ars(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$ars=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.Z_(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ars,w)},
bG(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$bG=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.fz(null,y.H)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bG,w)}}
B.ae8.prototype={
a8(){return"_DocShareEntry."+this.b}}
B.a02.prototype={
S(){return new B.aBS()},
gd4(){return this.c}}
B.aBS.prototype={
a1(){this.a3()
this.afQ()},
afQ(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afQ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1X(u.e,u.c),$async$afQ)
case 2:t=e
if(v.c!=null)v.l(new B.dfh(v,t))
return A.h(null,w)}})
return A.i($async$afQ,w)},
RN(){var x=0,w=A.j(y.H),v,u=this,t
var $async$RN=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.arz(t.e,t.c,!1),$async$RN)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fEX)
x=1
break}x=4
return A.b(B.a8T(u.a.c,"individual"),$async$RN)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a8(t,!1).a7L(A.ek(new B.dfe(u),!1,null,y.H)),$async$RN)
case 5:case 1:return A.h(v,w)}})
return A.i($async$RN,w)},
Kx(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Kx=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fD1(o),$async$Kx)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a8X(o.e,r,s,q),$async$Kx)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fBY)
x=1
break}x=5
return A.b(B.a8T(u.a.c,"member"),$async$Kx)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a8(o,!1).a7L(A.ek(new B.dfg(u),!1,null,y.H)),$async$Kx)
case 6:case 1:return A.h(v,w)}})
return A.i($async$Kx,w)},
zg(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$zg=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a8S(t.e,o,t.f,t.r,t.w,s),$async$zg)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a8T(u.a.c,"org_owner"),$async$zg)
case 4:x=5
return A.b(B.arE(u.a.c),$async$zg)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fDw(o),$async$zg)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a8V(s,t,o,q.c),$async$zg)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fBU)
x=1
break}x=10
return A.b(B.arE(u.a.c),$async$zg)
case 10:o=u.c
if(o==null){x=1
break}o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a8(o,!1).a7L(A.ek(new B.dff(u),!1,null,y.H)),$async$zg)
case 11:case 1:return A.h(v,w)}})
return A.i($async$zg,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H,q=r?C.wG:C.uz,p=B.hco(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.e9,y.m).w
w=A.p(28)
v=A.a([new A.ad(0,C.I,C.ax.j(0.35),C.fQ,24)],y.V)
u=y.p
v=A.r(s,A.x(A.a([A.r(s,D.fYz,C.f,s,s,new A.q(C.c.j(0.2),s,s,A.p(20),s,s,C.o),s,s,s,s,C.hw,s,s,s),C.ay,D.hgZ,C.Y,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.o(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),C.f,s,s,new A.q(s,s,s,w,v,D.cdE,C.o),s,s,s,s,C.eC,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lQ(s,new B.dfj(),s),C.P,v,C.ee,A.c(w,s,s,s,s,s,s,A.o(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.ak,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.o(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ad)
if(!t.a.x)C.d.u(w,A.a([new B.aeC(C.f9,C.aG3,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcjN(),s),C.ad],u))
w.push(new B.aeC(C.pL,C.a66,"Team Member","Sign in with your organization access code + password",t.gckF(),s))
w.push(C.ad)
w.push(new B.aeC(C.arZ,C.a7P,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcka(),s))
return A.cd(s,q,A.bo(!0,A.cf(A.x(w,C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.af,!0,!1),s,!1,!1,s,s)}}
B.aeC.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.p(22)
q=A.p(22)
x=t.d
w=A.M(C.d.gH(x).j(0.35),C.r,1)
v=A.p(16)
u=y.p
return A.aI(!1,C.a4,!0,s,A.aM(!1,r,!0,A.eM(A.B(A.a([A.r(s,A.W(t.c,C.c,s,s,s,30),C.f,s,s,new A.q(s,s,s,v,s,new A.ab(C.a5,C.a9,C.x,x,s,s),C.o),s,56,s,s,s,s,s,56),C.eO,A.E(A.x(A.a([A.c(t.e,s,s,s,s,s,s,C.nf,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.o(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),1),A.W(C.zE,C.d.gH(x).j(0.7),s,s,s,16)],u),C.m,s,C.e,C.j,0,s,s),s,new A.q(p,s,w,q,s,s,C.o),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.aj)}}
B.aEq.prototype={}
B.aHx.prototype={}
B.jP.prototype={
n1(d){var x=this.b,w=C.a.ow(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aX(x,w+1).toLowerCase())},
gas8(){var x=this.d
if(x<1024)return""+x+" B"
if(x<1048576)return C.h.a7(x/1024,1)+" KB"
if(x<1073741824)return C.h.a7(x/1048576,1)+" MB"
return C.h.a7(x/1073741824,2)+" GB"},
aj(){var x,w=this,v=A.S(y.N,y.z)
v.n(0,"id",w.a)
v.n(0,"name",w.b)
v.n(0,"mime",w.c)
v.n(0,"sizeBytes",w.d)
v.n(0,"createdAt",w.e)
x=w.f
if(x!=null&&C.a.i(x).length!==0)v.n(0,"note",x)
x=w.r
if(x!=null&&C.a.i(x).length!==0)v.n(0,"fromSender",x)
x=w.w
if(x!=null&&C.a.i(x).length!==0)v.n(0,"shortCode",x)
x=w.x
if(x!=null&&C.a.i(x).length!==0)v.n(0,"stashToken",x)
return v},
bg6(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jP(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cPp(d){return this.bg6(null,d)},
aGK(d){return this.bg6(d,null)}}
B.WD.prototype={
S(){return new B.aFL(new A.cA(null,y.A))},
gd4(){return this.c}}
B.aFL.prototype={
a1(){this.a3()
this.afR()},
afR(){var x=0,w=A.j(y.H),v,u=this,t
var $async$afR=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.CC(u.a.c),$async$afR)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dZ2(u,t))
case 1:return A.h(v,w)}})
return A.i($async$afR,w)},
afS(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$afS=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.h0(new A.fS(s)),$async$afS)
case 3:t=u.c
if(t!=null)t.L(y.q).f.T(D.fFR)
case 1:return A.h(v,w)}})
return A.i($async$afS,w)},
a0e(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a0e=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.aqB(s.d,4),$async$a0e)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rD(r,"ngmy_my_code_"+m+".png"),$async$a0e)
case 8:q=e
o=s.c
if(o!=null)o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(q,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.ac(l)
o=s.c
if(o!=null)o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c("Could not save QR: "+A.v(p),null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a0e,w)},
ajH(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ajH=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.abU("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$ajH)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajH,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.H,n=o?C.wG:C.uz,m=o?C.c:C.a_,l=A.ff(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.o(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.kJ
else if(q.e==null)x=A.at(new A.C(C.eC,A.c("Could not create your code. Check internet and try again.",p,p,p,p,p,p,A.o(p,p,m.j(0.7),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),C.K,p,p),p),p,p,p)
else{x=A.c("Share this code or QR so anyone can send documents directly to your Doc Share.",p,p,p,p,p,p,A.o(p,p,m.j(0.65),p,p,p,p,p,p,p,p,14,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),C.K,p,p)
w=C.ax.j(o?0.35:0.12)
w=A.a([w,C.bk.j(o?0.2:0.08)],y.O)
v=A.p(20)
u=A.M(C.ax.j(0.4),C.r,1)
t=A.c("MY CODE",p,p,p,p,p,p,A.o(p,p,m.j(0.55),p,p,p,p,p,p,p,p,11,p,p,C.F,p,p,!0,p,1.2,p,p,p,p,p,p),p,p,p)
s=q.e
s.toString
r=y.p
w=A.r(p,A.x(A.a([t,C.P,A.c(s,p,p,p,p,p,p,A.o(p,p,m,p,p,p,p,p,p,p,L.Ai,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.ak,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.o(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.m,p,C.e,C.j,0,C.p),C.f,p,p,new A.q(p,p,u,v,p,new A.ab(C.a5,C.a9,C.x,w,p,p),C.o),p,p,p,p,P.aol,p,p,1/0)
v=A.p(20)
u=A.a([new A.ad(0,C.I,C.ax.j(0.2),C.e_,24)],y.V)
s=q.e
s.toString
r=A.cf(A.x(A.a([x,C.o5,w,C.lT,new A.dS(A.r(p,A.r2(p,p,!1,B.i_0(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.q(C.c,p,p,v,u,p,C.o),p,p,p,p,C.bR,p,p,p),q.d),C.ad,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.o(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lT,A.B(A.a([A.E(A.eh(I.DM,p,C.Xm,q.gcc_(),p),1),C.ar,A.E(A.dp(C.A6,p,C.adc,q.gcc0(),A.br(C.ax,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.m,p,C.e,C.j,0,p,p),C.Y,new A.a6(1/0,p,A.eh(N.a4X,p,D.hcE,q.gczB(),p),p)],r),C.m,p,C.e,C.j,0,C.p),C.t,p,C.y,p,p,W.aoX,p,p,C.ah)
x=r}return A.cd(l,n,x,p,!1,!1,p,p)}}
B.WH.prototype={
S(){return new B.aFO(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aFO.prototype={
a1(){var x,w
this.a3()
x=this.a.e
w=B.JC(x==null?"":x)
if(w!=null)this.d.sb7(0,w)},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
a0f(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a0f=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.JC(u.d.a.a)
if(t==null){u.l(new B.e_b(u))
x=1
break}u.l(new B.e_c(u))
s=u.a
r=s.c
x=3
return A.b(B.a8R(s.d,new B.e_d(u),t,r),$async$a0f)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.e_e(u))
if(q){s=u.c
s.toString
A.a8(s,!1).P(!0)}case 1:return A.h(v,w)}})
return A.i($async$a0f,w)},
a3K(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a3K=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ca(r.a.d)){x=1
break}r.l(new B.e_f(r))
u=4
q=J.eD(r.a.d)
x=7
return A.b(B.tb(r.a.c,q),$async$a3K)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.e_g(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.aa(r.a.d)>1?"NGMY Doc Share ("+J.aa(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.ajC(p,m,l,j,k),$async$a3K)
case 8:o=e
if(r.c!=null)r.l(new B.e_h(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ac(h)
if(r.c!=null)r.l(new B.e_i(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.e_j(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a3K,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===C.H,i=j?D.ak4:D.ahv,h=j?D.alY:C.c,g=j?C.aQ:C.a_,f=j?C.bQ:C.ao,e=j?D.aj1:C.bo
i=[i,e,h,g,f,j?C.fs:C.bW]
x=A.Q(d).ax.a===C.H
w=J.aa(l.a.d)
h=i[0]
g=i[3]
g=A.ff(k,k,k,!0,!0,h,k,1,k,k,0,!1,k,!1,g,k,k,k,!0,k,k,k,C.L,k,A.c("Send to their Code",k,k,k,k,k,k,A.o(k,k,g,k,k,k,k,k,k,k,k,k,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,k,k,1,k,!0)
f=i[5]
e=y.O
f=A.ao(k,new A.du(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([f.j(x?0.18:0.12),i[5].j(0)],e),k,k),C.a6),k,200,k,k,k,k,k,200),k),k,k,k,-50,-70,k)
v=A.ao(80,new A.du(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([C.ax.j(x?0.12:0.08),C.ax.j(0)],e),k,k),C.a6),k,170,k,k,k,k,k,170),k),k,k,-60,k,k,k)
u=i[2]
t=A.p(22)
s=A.M(i[1],C.r,1)
r=y.p
t=A.r(k,A.B(A.a([A.r(k,D.c1l,C.f,k,k,new A.q(k,k,k,A.p(16),k,new A.ab(C.aC,C.aH,C.x,A.a([i[5].j(0.85),C.ax],e),k,k),C.o),k,52,k,k,k,k,k,52),C.eO,A.E(A.x(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.o(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.j,0,C.p),1)],r),C.m,k,C.e,C.j,0,k,k),C.f,k,k,new A.q(u,k,s,t,k,k,C.o),k,k,k,k,C.f8,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.o(k,k,i[3],k,k,k,k,k,k,k,L.Ai,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.zQ(A.af("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.bm1()],y.E)
p=A.o(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aQ(k,C.M,u==null,k,!0,C.t,k,A.aR(),l.d,k,k,k,k,k,2,A.bC(k,k,k,C.Pu,k,k,"",k,!0,new A.b8(4,A.p(18),new A.az(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b8(4,A.p(18),new A.az(C.ax,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.e_k(l),k,!1,k,k,!1,k,!0,k,C.ag,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.nc,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.p(18)
n=A.M(i[1],C.r,1)
m=J.I2(l.a.d,4)
m=A.A(new A.O(m,new B.e_l(x,new A.aIO(i)),m.$ti.k("O<ak.E,w>")),y.c7)
if(J.aa(l.a.d)>4)m.push(new A.C(C.kS,A.c("+ "+(J.aa(l.a.d)-4)+" more",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.bI,s,C.P,e,C.P,q,C.ds,p,C.P,A.r(k,A.x(m,C.m,k,C.e,C.j,0,C.p),C.f,k,k,new A.q(o,k,n,u,k,k,C.o),k,k,k,k,C.ek,k,k,k)],r)
if(l.r!=null){u=C.ax.j(x?0.16:0.1)
t=A.p(14)
s=A.M(C.ax.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fAr)
else q.push(A.W(C.ll,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.o(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aO,A.db(k,A.B(q,C.m,k,C.e,C.j,0,k,k),k,k,C.b4,new A.q(u,k,s,t,k,k,C.o),C.iL,k,k,k,k,C.fp,k,k,k)],r))}e=A.E(A.cf(A.x(e,C.al,k,C.e,C.j,0,C.p),C.t,k,C.y,k,k,D.bJM,k,k,C.ah),1)
u=l.f?k:l.gczC()
t=i[3]
s=i[1]
q=A.p(16)
s=A.eh(N.a4X,k,D.hdJ,u,A.dq(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cB,k,new A.bc(q,C.a1),new A.az(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcc1()
t=A.br(C.ax,k,k,0,C.c,k,C.oA,k,new A.bc(A.p(16),C.a1),k,k,k)
return A.cd(g,h,new A.an(C.a0,k,C.ac,C.t,A.a([f,v,A.bo(!0,A.lB(new B.e_m(),A.x(A.a([e,new A.C(D.bJg,A.x(A.a([s,C.P,i,C.ad,A.bS(l.f?C.vU:D.hc_,k,u,t)],r),C.al,k,C.e,C.j,0,C.p),k)],r),C.m,k,C.e,C.j,0,C.p),C.co,C.an8,k,k,new A.bp(0,1,y.X),y.i),!0,!1,C.af,!0,!0)],r),k),k,!1,!1,k,k)}}
B.bm1.prototype={
tQ(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.f5(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.af("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.af("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bi(v,A.hy(C.bz,v.length),C.aN)}}
B.WE.prototype={
S(){return new B.aFM()}}
B.aFM.prototype={
a1(){var x,w,v,u=this
u.a3()
x=u.a
w=x.e
v=$.aA()
u.d!==$&&A.aW()
u.d=new A.aw(new A.bi(w,C.b8,C.aN),v)
x=x.d
u.e!==$&&A.aW()
u.e=new A.aw(new A.bi(x,C.b8,C.aN),v)
u.f!==$&&A.aW()
u.f=new A.aw(C.az,v)},
t(){var x,w=this,v=w.d
v===$&&A.d()
x=v.W$=$.aA()
v.V$=0
v=w.e
v===$&&A.d()
v.W$=x
v.V$=0
v=w.f
v===$&&A.d()
v.W$=x
v.V$=0
w.a4()},
afT(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$afT=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.dZ3(r))
u=3
p=r.a
o=p.c
p=p.d
n=r.d
n===$&&A.d()
n=n.a.a
m=r.e
m===$&&A.d()
m=m.a.a
m=C.a.i(m)!==C.a.i(p)?m:null
l=r.f
l===$&&A.d()
l=l.a.a
x=6
return A.b(B.a8W(p,m,n,o,C.a.i(l).length===0?null:l),$async$afT)
case 6:q=e
p=r.c
if(p==null){s=[1]
x=4
break}if(!q){p.L(y.q).f.T(D.fFt)
s=[1]
x=4
break}p.L(y.q).f.T(D.fE5)
p=r.c
p.toString
A.a8(p,!1).P(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.dZ4(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$afT,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H?C.wG:C.uz,q=A.ff(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h4N,s,s,s,1,s,!0),p=A.r(s,D.bBq,C.f,s,s,new A.q(s,s,s,A.p(22),s,E.IW,C.o),s,s,s,s,C.ag,s,s,s),o=t.d
o===$&&A.d()
o=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),o,s,s,s,s,s,2,D.c8o,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),x,s,s,s,s,s,2,D.c8k,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),w,s,s,s,s,s,2,D.c8x,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
v=t.r?s:t.gcc2()
u=A.br(C.ax,s,s,s,s,C.iV,s,s,s,s,s,s)
return A.cd(q,r,A.cf(A.x(A.a([p,C.ds,o,C.ad,x,C.ad,w,C.o5,A.bS(t.r?C.vU:C.b_l,s,v,u)],y.p),C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,C.ag,s,s,C.ah),s,!1,!1,s,s)}}
B.adQ.prototype={}
B.byT.prototype={
a6r(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a6r=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.c7(r.a8a()))
x=3
return A.b(B.SJ(t,s),$async$a6r)
case 3:if(!e){$.am.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a6r,w)},
gd4(){return this.a}}
B.OO.prototype={
a8(){return"NgmyDocShareQrMode."+this.b}}
B.a01.prototype={
S(){return new B.aBR(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aBR.prototype={
a1(){this.a3()
$.aV.ry$.push(new B.dfd(this))},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
cc8(){var x,w=this.c
w.toString
x=C.a.i(this.d.a.a)
A.a8(w,!1).P(x)
return null},
C(d){var x=this,w=null,v=B.a3a(d),u=x.a.c,t=u?C.C9:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.wG:v.a[0],p=A.p(24),o=A.M(C.ax.j(0.35),C.r,1),n=y.V,m=A.a([new A.ad(0,C.I,C.ax.j(u?0.25:0.12),C.fQ,32)],n),l=A.r(w,D.c65,C.f,w,w,new A.q(w,w,w,A.p(18),A.a([new A.ad(0,C.I,C.ax.j(0.4),C.cH,16)],n),C.avx,C.o),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.o(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.o(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.o(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.F,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.zQ(A.af("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.byu()],y.E),g=A.o(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.Q,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aQ(!1,C.M,!1,w,!0,C.t,w,A.aR(),x.d,w,w,w,w,w,2,A.bC(w,w,w,C.HF,w,w,"",w,!0,new A.b8(4,A.p(16),new A.az(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b8(4,A.p(16),D.b99),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.dfb(x),w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.nc,w,w,w,w)
f=f[1]
h=y.p
return A.eX(w,C.L,new A.cV(E.Z7,new A.bQ(new A.q(t,w,o,p,m,w,C.o),C.bl,new A.C(C.HO,A.x(A.a([l,C.aO,k,C.P,j,C.ee,i,C.ee,A.B(A.a([A.E(A.ec(C.qd,new B.dfc(d),A.dq(w,w,w,w,w,w,w,w,w,s,w,w,C.cB,w,new A.bc(A.p(14),C.a1),new A.az(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bQ(new A.q(w,w,w,A.p(14),A.a([new A.ad(0,C.I,C.ax.j(0.35),C.cZ,12)],n),M.Rz,C.o),C.bl,A.aI(!1,C.a4,!0,w,A.aM(!1,A.p(14),!0,D.eHR,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcc7(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.aj),w),2)],h),C.m,w,C.e,C.j,0,w,w)],h),C.m,w,C.e,C.O,0,C.p),w),w),w),w,w,w,C.a2g,w,C.dh,w,w,w)}}
B.byu.prototype={
tQ(d,e){return e.aGM(e.a.toUpperCase())}}
B.WF.prototype={
S(){return new B.aFN(A.a([],y.r),A.aT(y.N))},
gd4(){return this.c}}
B.aFN.prototype={
a1(){var x=this
x.a3()
x.uM()
x.w=A.dD(C.lh,new B.e_9(x))},
t(){var x=this.w
if(x!=null)x.a5(0)
B.WO()
this.a4()},
a2v(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a2v=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ON(u.a.c),$async$a2v)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.Bt(u.a.c),$async$a2v)
case 4:u.l(new s.dZx(u,e))
u.iC("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a2v,w)},
uM(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uM=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ON(u.a.c),$async$uM)
case 3:t=e
x=4
return A.b(B.Bt(u.a.c),$async$uM)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.dZy(u,s))
if(t>0)u.iC("Received "+A.v(t)+" file(s) via My Code.")
u.OR(u.d)
B.CC(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uM,w)},
OR(d){return this.bGL(d)},
bGL(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$OR=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.length,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.w
x=C.a.i(q==null?"":q).length===0?6:7
break
case 6:x=8
return A.b(B.a90(r,u.a.c),$async$OR)
case 8:p=f
if(u.c==null){x=1
break}new B.dZ6(u,r,p).$0()
u.c.eU()
case 7:if(!(C.a.Z(r.c,"video/")||r.n1(D.n6))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.WM(r,u.a.c),$async$OR)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.H)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.Bt(u.a.c),$async$OR)
case 12:u.l(new o.dZ7(u,f))
case 1:return A.h(v,w)}})
return A.i($async$OR,w)},
Ph(d){return this.bN5(d)},
bN5(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Ph=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=d.w
r=C.a.i(s==null?"":s)
x=r.length===0?3:4
break
case 3:x=5
return A.b(B.a90(d,u.a.c),$async$Ph)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.dZc(u,d,t))
x=6
return A.b(A.h0(new A.fS(t)),$async$Ph)
case 6:u.iC("Code "+t+" copied")
x=1
break
case 4:x=7
return A.b(A.h0(new A.fS(r.toUpperCase())),$async$Ph)
case 7:u.iC("Code "+r.toUpperCase()+" copied")
case 1:return A.h(v,w)}})
return A.i($async$Ph,w)},
iC(d){var x=null,w=this.c
if(w==null)return
w.L(y.q).f.T(A.b6(x,x,x,x,x,C.t,x,A.c(d,x,x,x,x,x,x,x,x,x,x),x,C.Z,x,x,x,x,x,x,x,x,x,x))},
uN(d,e){return this.cKH(d,e)},
cKH(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uN=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.dZY(r,e))
u=3
x=6
return A.b(d.$0(),$async$uN)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.dZZ(r))
$.eJ.mV()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uN,w)},
gaYx(){var x=this.a
return x.f||x.r||x.w},
Jm(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$Jm=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gaYx()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.cfY(s,n,r,q,o,t),$async$Jm)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iC("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.fRm(o,u.a.c),$async$Jm)
case 6:o=u.c
if(o==null){v=!1
x=1
break}n=u.a
t=n.d
s=n.e
r=n.x
q=n.y
n=n.z
x=7
return A.b(B.E8(s,o,r,q,n,t),$async$Jm)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Jm,w)},
a1x(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a1x=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arE(u.a.c),$async$a1x)
case 3:p=e
if(u.c==null){x=1
break}if(p==null){u.iC("No organization portal found.")
x=1
break}t=J.a2(p)
s=t.h(p,"loginCode")
r=J.m(s==null?"":s)
s=t.h(p,"schoolName")
t=s==null?t.h(p,"organizationName"):s
q=J.m(t==null?"Organization":t)
t=u.c
t.toString
x=4
return A.b(A.a8(t,!1).cg(A.ek(new B.dZu(u,r,q),!1,null,y.H)),$async$a1x)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a1x,w)},
a2G(d){return this.ct9(d)},
ct8(){return this.a2G(1)},
ct9(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a2G=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gaYx()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.arB(u.a.c),$async$a2G)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a2G,w)},
adJ(d,e,f){return this.c2X(d,e,f)},
c2X(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$adJ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC(e)
x=1
break}x=3
return A.b(u.uN(new B.dZr(u,d,null,e,f),"Uploading\u2026"),$async$adJ)
case 3:case 1:return A.h(v,w)}})
return A.i($async$adJ,w)},
bGU(){B.hJS(!1,new B.dZa(this))
return},
cyb(){this.l(new B.dZC(this))},
aBf(){var x=0,w=A.j(y.H),v=this
var $async$aBf=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bGU()
return A.h(null,w)}})
return A.i($async$aBf,w)},
adF(){var x=0,w=A.j(y.H),v=this
var $async$adF=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dZg(v),"Importing\u2026"),$async$adF)
case 2:return A.h(null,w)}})
return A.i($async$adF,w)},
TC(d){return this.cJY(d)},
cJY(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$TC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.Z(t,"video/")||d.n1(D.n6)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.dZV(u,d),!1,null,y.H)),$async$TC)
case 5:x=1
break
case 4:x=C.a.Z(t,"image/")||d.n1(D.TG)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a8(t,!1).cg(A.ek(new B.dZW(u,d),!1,null,y.H)),$async$TC)
case 8:x=1
break
case 7:x=u.c3D(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a8(t,!1).cg(A.ek(new B.dZX(u,d),!1,null,y.H)),$async$TC)
case 11:x=1
break
case 10:u.iC("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$TC,w)},
c3D(d){var x,w
if(C.a.Z(d.c,"audio/"))return!0
x=d.b
w=C.a.ow(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.cXs,C.a.aX(x,w+1).toLowerCase())},
ahr(d){return this.cjR(d)},
cjR(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahr=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.Z(d.c,"video/")||d.n1(D.n6)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.dZs(u,d),!1,null,y.H)),$async$ahr)
case 5:x=1
break
case 4:u.l(new B.dZt(u,d))
case 1:return A.h(v,w)}})
return A.i($async$ahr,w)},
SZ(d){return this.cB4(d)},
cB4(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$SZ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC("Nothing selected to share.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.ra(t,s.c,s.f),$async$SZ)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dZO(u,d),"Preparing QR\u2026"),$async$SZ)
case 4:case 1:return A.h(v,w)}})
return A.i($async$SZ,w)},
ak6(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$ak6=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZP(),A.U(t).k("O<1,n>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZQ(q),s),s.k("L.E"))
if(r.length===0){u.iC("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.SZ(r),$async$ak6)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ak6,w)},
ak_(d){return this.cAD(d)},
cAD(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ak_=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3a(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZI(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$ak_)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.TC(d)
break
case"qr":u.SZ(A.a([d],y.r))
break
case"send_my_code":u.cku(A.a([d],y.r))
break
case"save":u.ajq(d)
break
case"delete":u.Kd(d)
break}case 1:return A.h(v,w)}})
return A.i($async$ak_,w)},
Z1(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$Z1=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZd(),A.U(t).k("O<1,n>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZe(q),s),s.k("L.E"))
if(r.length===0){u.iC("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.ra(t,s.c,s.f),$async$Z1)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dZf(u,r),"Preparing file\u2026"),$async$Z1)
case 4:case 1:return A.h(v,w)}})
return A.i($async$Z1,w)},
aiA(d){return this.crq(d)},
crq(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$aiA=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hKH(d,!1),$async$aiA)
case 3:s=f
r=s==null
q=B.a8Y(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iC("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aiA,w)},
ahx(){var x=0,w=A.j(y.H),v=this,u
var $async$ahx=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.fZR(u,v.a.c),$async$ahx)
case 2:return A.h(null,w)}})
return A.i($async$ahx,w)},
bGT(){B.hJS(!1,new B.dZ9(this,null))
return},
Kw(d,e){return this.ckv(d,e)},
b48(d){return this.Kw(null,d)},
cku(d){return this.Kw(d,null)},
ckv(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Kw=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.U(p).k("X<1>")
k=A.A(new A.X(p,new B.dZv(s),o),o.k("L.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.zP.cp().apK(!0,C.a39,!1),$async$Kw)
case 10:r=g
if(r==null||J.ca(r.a)){x=1
break}x=11
return A.b(s.uN(new B.dZw(l,s,r),"Preparing\u2026"),$async$Kw)
case 11:u=2
x=9
break
case 7:u=6
j=t.pop()
q=A.ac(j)
$.am.$1("[doc share send my code pick] "+A.v(q))
s.iC("Could not open file picker. Try again.")
x=1
break
x=9
break
case 6:x=2
break
case 9:l=l.a
if(l.length===0){s.iC("No files selected.")
x=1
break}x=4
break
case 5:l=p
case 4:p=s.c
p.toString
x=12
return A.b(B.bH3(p,l,e,s.a.c),$async$Kw)
case 12:m=g
if(s.c==null){x=1
break}if(m)s.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Kw,w)},
JD(d){return this.c2K(d)},
c2K(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$JD=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=C.a.i(d)
q=r.toUpperCase()
x=C.a.Z(q,"NGMYDOCRCV|")||C.a.Z(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.i__(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b48(t),$async$JD)
case 8:x=6
break
case 7:u.iC("Invalid My Code QR.")
case 6:x=1
break
case 4:s=A.af("^\\d{6}$",!0,!1,!1,!1)
if(s.b.test(r)){u.iC("NGMY Transfer is no longer available. Use My Code or Share via QR.")
x=1
break}x=C.a.Z(d,"NGMYDOCSYNC3|")||C.a.Z(d,"NGMYDOCSYNC3|z|")?9:10
break
case 9:x=11
return A.b(u.uN(new B.dZp(u,d),"Receiving video\u2026"),$async$JD)
case 11:x=1
break
case 10:x=12
return A.b(u.uN(new B.dZq(u,d),"Receiving\u2026"),$async$JD)
case 12:case 1:return A.h(v,w)}})
return A.i($async$JD,w)},
Fx(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Fx=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.HG()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.aiA(t),$async$Fx)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.JD(s),$async$Fx)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZA(u),!1,null,y.N)),$async$Fx)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uM(),$async$Fx)
case 10:x=1
break
case 9:x=11
return A.b(u.JD(C.a.i(r)),$async$Fx)
case 11:case 1:return A.h(v,w)}})
return A.i($async$Fx,w)},
ajq(d){return this.cwH(d)},
cwH(d){var x=0,w=A.j(y.H),v=this
var $async$ajq=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dZz(v,d),"Saving\u2026"),$async$ajq)
case 2:return A.h(null,w)}})
return A.i($async$ajq,w)},
Kd(d){return this.bPu(d)},
bPu(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$Kd=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.m4(s,"Cancel","Delete",d.b+"\n\nRemoves it from this device and clears any shared cloud copy.","Delete this file?"),$async$Kd)
case 3:if(!f){x=1
break}s=d.x
t=C.a.i(s==null?"":s)
x=t.length!==0?4:5
break
case 4:x=6
return A.b(B.cg0(t),$async$Kd)
case 6:case 5:s=d.a
x=7
return A.b(B.FK(u.a.c,s),$async$Kd)
case 7:u.r.U(0,s)
x=8
return A.b(u.uM(),$async$Kd)
case 8:case 1:return A.h(v,w)}})
return A.i($async$Kd,w)},
akc(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$akc=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3a(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZU(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$akc)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ahx()
break
case"import":u.adF()
break}case 1:return A.h(v,w)}})
return A.i($async$akc,w)},
cc5(d){var x=d.c
if(C.a.Z(x,"video/")||d.n1(D.n6))return C.rb
if(C.a.Z(x,"image/")||d.n1(D.TG))return C.xd
if(C.a.q(x,"pdf"))return S.IC
return D.aso},
C(d){var x,w,v=this,u=null,t=B.a3a(d),s=t.a,r=s[0],q=s[3],p=A.aK(u,u,u,u,C.a52,u,u,u,new B.e_4(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aK(u,u,u,u,D.c1X,u,u,u,v.e?u:v.gckb(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcya()
n.push(A.aK(u,u,u,u,A.W(v.r.a===x?D.bX6:E.asS,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aK(u,u,u,u,C.a4U,u,u,u,v.e?u:v.gcc6(),u,u,u,u,"Scan QR",u))
n.push(A.aK(u,u,u,u,C.oJ,u,u,u,v.e?u:v.gb59(),u,u,u,u,"Upload files",u))
n.push(A.aK(u,u,u,u,D.c3G,u,u,u,v.e?u:new B.e_5(v),u,u,u,u,"More options",u))
q=A.ff(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lQ(u,new B.e_6(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([p.j(A.Q(d).ax.a===C.H?0.18:0.12),s[5].j(0)],n),u,u),C.a6),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([C.ax.j(A.Q(d).ax.a===C.H?0.12:0.08),C.ax.j(0)],n),u,u),C.a6),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.km(s[1].j(0.5),u,C.ax,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aBO(C.jE,s,!0,t,w?u:v.gcB5(),u),1)
x.push(new A.C(C.aoi,A.lB(new B.e_7(),A.B(A.a([s,C.ar,A.E(new B.aBO(C.tq,"Export",!1,t,w?u:v.gbTk(),u),1)],o),C.m,u,C.e,C.j,0,u,u),C.co,C.iz,u,u,new A.bp(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.bgx(t,v.e?u:v.gb59(),u)
else s=A.kn(!0,u,u,new B.e_8(v,t),s,u,D.bHS,u,u,!1,!1)
x.push(A.E(s,1))
return A.cd(q,r,new A.an(C.a0,u,C.ac,C.t,A.a([p,n,A.x(x,C.m,u,C.e,C.j,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aBO.prototype={
C(d){var x,w,v,u=this,t=null,s=A.p(16)
if(u.e){x=A.br(C.ax,t,t,0,C.c,t,C.ti,t,new A.bc(s,C.a1),t,t,t)
return A.dp(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cm,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dq(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.ti,t,new A.bc(s,C.a1),new A.az(v,1,C.r,-1),t,t,t,t)
return A.eh(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fd,t,t,t),u.r,v)}}
B.bgx.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.ax.j(0.16)],y.O),t=A.M(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.lB(new B.df9(),new A.C(E.a2h,A.x(A.a([A.lB(new B.dfa(),A.r(x,A.W(C.zK,v[5],x,x,x,36),C.f,x,x,new A.q(x,x,t,x,x,new A.ab(C.aC,C.aH,C.x,u,x,x),C.a6),x,88,x,x,x,x,x,88),C.ej,C.hN,x,x,new A.bp(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.o(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.Y,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.o(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dp(C.oJ,x,D.hhg,this.d,A.br(C.ax,x,x,x,C.c,x,Y.a2d,x,new A.bc(A.p(16),C.a1),x,x,x))],y.p),C.m,x,C.e,C.O,0,C.p),x),C.co,C.Hr,x,x,new A.bp(0,1,w),s),x,x,x)}}
B.ae9.prototype={
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d,h=i.w,g=C.a.i(h==null?"":h).toUpperCase()
h=A.dF(0,0,0,380+C.n.D(k.c*45,0,360),0,0)
x=k.f.a
w=x[2]
v=A.p(18)
u=k.e
t=u?C.ax.j(0.85):x[1]
s=u?1.5:1
r=A.p(18)
q=A.p(14)
p=i.c
o=!C.a.Z(p,"video/")
if(!o||i.n1(D.n6))p=D.dAF
else{p=C.a.Z(p,"image/")||i.n1(D.TG)
n=y.O
p=p?A.a([C.cW,C.ax],n):A.a([C.bk.j(0.85),C.ax.j(0.7)],n)}p=A.r(j,A.W(k.w,C.c,j,j,j,22),C.f,j,j,new A.q(j,j,j,q,j,new A.ab(C.aC,C.aH,C.x,p,j,j),C.o),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.o(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.gas8()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n1(D.n6))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bc,A.E(A.x(A.a([q,C.at,A.c(C.d.aJ(n," \xb7 "),j,2,C.a2,j,j,j,A.o(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.j,0,C.p),1)],l)
if(m)l.push(A.aK(j,j,j,j,A.W(C.h6,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cy))
if(!(!o||i.n1(D.n6)))l.push(A.had(C.ax,!1,j,j,j,!1,j,j,new B.dfw(k),j,j,new A.bc(A.p(5),C.a1),j,j,!1,u))
x=A.W(C.pM,x[4],j,j,j,j)
l.push(A.aK(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cy))
return A.lB(new B.dfx(),new A.C(C.ed,A.aI(!1,C.a4,!0,j,A.aM(!1,r,!0,new A.C(C.anK,A.B(l,C.m,j,C.e,C.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.bc(v,new A.az(t,s,C.r,-1)),j,j,C.aj),j),C.co,h,new A.b7("docshare_row_"+i.a,y.aw),j,new A.bp(0,1,y.X),y.i)}}
B.a03.prototype={
S(){return new B.aBT()},
gd4(){return this.c}}
B.aBT.prototype={
a1(){this.a3()
this.z6()},
t(){B.i_e(this.e)
this.a4()},
z6(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$z6=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p={}
o=s.a
x=7
return A.b(B.tb(o.c,o.d),$async$z6)
case 7:r=e
if(s.c==null){x=1
break}p.a=null
if(r!=null&&!C.aG.gar(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.i_h(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.i_g(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.dft(s))
x=1
break}s.l(new B.dfu(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ac(l)
if(s.c==null){x=1
break}s.l(new B.dfv(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z6,w)},
a3J(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a3J=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.d
x=q==null?3:4
break
case 3:t=u.a
x=5
return A.b(B.tb(t.c,t.d),$async$a3J)
case 5:q=e
case 4:if(q==null||q.length===0){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fCu)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.ajC(q,s,t.length===0?"image/jpeg":t,null,s),$async$a3J)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a3J,w)},
c2D(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.kG(u,C.A,v,new B.dfr(w,t),C.h5,C.dP,!0,v,v,v,v)
else if(t!=null&&!C.aG.gar(t))x=A.hb(t,C.A,v,new B.dfs(w),C.h5,C.dP,!0,v,!1,v,v)
else return C.bL
return A.wu(C.af,x,!0,4,0.5,v)},
C(d){var x,w,v=this,u=null,t=B.a3a(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.o(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aK(u,u,u,u,C.DO,u,u,u,v.gb8Q(),u,u,u,u,"Share / save",u))
r=A.ff(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.G8
else{q=v.r
if(q!=null)t=new A.C(C.eC,A.c(q,u,u,u,u,u,u,A.o(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c9(w,".heic")||C.a.c9(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eC,A.x(A.a([A.c(q,u,u,u,u,u,u,A.o(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aO,A.dp(C.DO,u,D.h_X,v.gb8Q(),A.br(C.ax,u,u,u,u,u,u,u,u,u,u,u))],p),C.m,u,C.e,C.O,0,C.p),u)
t=p}else t=v.c2D()}return A.cd(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a00.prototype={
S(){return new B.aBQ(A.a5b(),C.bC,C.bC)},
gd4(){return this.c}}
B.aBQ.prototype={
a1(){var x,w,v=this
v.a3()
x=v.d
w=x.CW
new A.fw(w,A.a1(w).k("fw<1>")).iP(new B.df6(v))
x.gcYz().iP(new B.df7(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fw(x,A.a1(x).k("fw<1>"))}if(x==null)x=C.bfk
x.iP(new B.df8(v))
v.z6()},
z6(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$z6=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.tb(p.c,p.d),$async$z6)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.df_(s))
x=1
break}x=8
return A.b(s.d.u2(0,new A.a5r(r,s.a.d.c)),$async$z6)
case 8:if(s.c==null){x=1
break}s.l(new B.df0(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
if(s.c==null){x=1
break}s.l(new B.df1(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z6,w)},
a0g(){var x=0,w=A.j(y.H),v=this,u
var $async$a0g=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.hu(0),$async$a0g)
case 5:x=3
break
case 4:x=6
return A.b(u.iT(0),$async$a0g)
case 6:case 3:return A.h(null,w)}})
return A.i($async$a0g,w)},
aWn(d){var x=d.a
return C.a.b3(C.n.v(C.n.aq(x,6e7)%60),2,"0")+":"+C.a.b3(C.n.v(C.n.aq(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a4()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a3a(d),m=C.n.aq(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.ff(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.o(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.G8
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.o(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.r(o,D.bY8,C.f,o,o,new A.q(o,o,o,A.p(24),o,M.Rz,C.o),o,88,o,o,o,o,o,88)
t=A.lA(C.ax,o,o,o,m,0,o,new B.df2(p),C.n.D(C.n.aq(p.w.a,1000),0,m))
x=A.c(p.aWn(p.w)+" / "+p.aWn(p.x),o,o,o,o,o,o,A.o(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.br(C.ax,o,o,o,o,D.fyW,o,o,o,o,o,o)
r=p.f
q=A.W(r?K.va:C.fP,o,o,o,o,o)
x=A.x(A.a([u,C.lT,t,x,C.ds,A.dp(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcc9(),s)],y.p),C.m,o,C.e,C.O,0,C.p)}}return A.cd(v,w,A.at(new A.C(C.pz,x,o),o,o,o),o,!1,!1,o,o)}}
B.R4.prototype={
S(){return new B.aBW()},
gd4(){return this.c}}
B.aBW.prototype={
a1(){this.a3()
this.R1()},
R1(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$R1=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hcp(o.c,o.d,new B.dfK(s)),$async$R1)
case 7:r=e
if(r==null||r.length===0){s.l(new B.dfL(s))
x=1
break}s.e=r
q=Q.imX(r)
if(q==null){s.l(new B.dfM(s))
x=1
break}s.d=q
q.aV(0,s.gb3V())
x=8
return A.b(q.j5(0).d5(0,C.nG),$async$R1)
case 8:if(s.c==null){x=1
break}s.l(new B.dfN(s))
x=9
return A.b(q.qJ(0),$async$R1)
case 9:q.um(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
if(s.c==null){x=1
break}s.l(new B.dfO(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$R1,w)},
cit(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.dfP(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Ei(0,x.gb3V())
w=x.d
if(w!=null)w.t()
B.ixF(x.e)
x.a4()},
afW(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afW=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b24(u.c,u.d),$async$afW)
case 2:t=e
u=v.c
if(u!=null)u.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$afW,w)},
C(d){var x,w,v,u=this,t=null,s=B.a3a(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.o(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.ff(A.a([A.aK(t,t,t,t,C.nW,t,t,t,u.gcc3(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ik(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.G8
else{q=u.r
if(q!=null)s=new A.C(C.eC,A.c(q,t,t,t,t,t,t,A.o(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.ajZ(q)
q=q.f
w=q?0:0.85
v=A.p(50)
s=new A.h7(x,new A.an(C.A,t,C.ac,C.t,A.a([new A.AX(s,t),A.ax(t,A.xE(A.r(t,A.W(q?K.va:C.fP,C.c,t,t,t,48),C.f,t,t,new A.q(C.ba,t,t,v,t,t,C.o),t,t,t,t,C.bR,t,t,t),C.b4,C.a4,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.dfR(u),t,t,t,t,t,t,!1,C.a3)],o),t),t)}else s=C.bL}}return A.cd(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a05.prototype={
S(){return new B.aBU(new A.cA(null,y.A))}}
B.aBU.prototype={
gcKn(){var x,w,v=this.a
if(v.e!==D.UZ)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"WR"))return w
return null},
gcJW(){var x,w,v=this.a
if(v.e!==D.AL)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"VT"))return w
return null},
a1(){var x,w,v=this
v.a3()
x=v.gcKn()
if(x!=null){v.S9(x)
v.e=A.dD(U.CK,new B.dfG(v,x))}w=v.gcJW()
if(w!=null){v.S8(w)
v.f=A.dD(C.fN,new B.dfH(v,w))}},
t(){var x=this.e
if(x!=null)x.a5(0)
x=this.f
if(x!=null)x.a5(0)
this.a4()},
S8(d){return this.cpD(d)},
cpD(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$S8=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.arJ(d),$async$S8)
case 3:t=f
x=4
return A.b(B.cgj(d),$async$S8)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.dfy(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$S8,w)},
S9(d){return this.cpE(d)},
cpE(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$S9=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.h_z(d),$async$S9)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bEX(t),$async$S9)
case 4:if(u.c==null){x=1
break}u.l(new B.dfz(u))
u.c.L(y.q).f.T(D.aX8)
case 1:return A.h(v,w)}})
return A.i($async$S9,w)},
gc80(){switch(this.a.e.a){case 1:return"Share QR"
case 2:return"Instant restore"
case 0:return"Direct transfer"
case 3:return"Direct link"
case 4:return"Video share"}},
gcc4(){switch(this.a.e.a){case 1:return"Receiver scans once \u2014 files restore to their Doc Share library."
case 2:return"Receiver scans once \u2014 files restore instantly."
case 0:return"Keep this screen open until the other phone finishes. They scan with Doc Share \u2192 Scan QR."
case 3:return"Receiver scans this QR. Connection completes automatically when they accept."
case 4:return this.w?"Video is ready. Receiver scans with Doc Share \u2192 Scan QR.":"Uploading video to cloud\u2026 keep this screen open until ready."}},
a3s(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a3s=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(!A.HG()){t=u.c
if(t!=null)t.L(y.q).f.T(D.fFC)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a8(t,!1).cg(A.ek(new B.dfA(),!1,null,y.N)),$async$a3s)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bEX(s),$async$a3s)
case 4:t=u.c
if(t!=null)t.L(y.q).f.T(D.aX8)
case 1:return A.h(v,w)}})
return A.i($async$a3s,w)},
abA(d){return this.bN6(d)},
bN6(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abA=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.h0(new A.fS(C.d.aJ(t,", "))),$async$abA)
case 3:if(d.e!=null){t=d.L(y.q).f
t.T(A.b6(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$abA,w)},
afU(d){return this.bMQ(d)},
bMQ(d){var x=0,w=A.j(y.H),v=this
var $async$afU=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.h0(new A.fS(v.a.c)),$async$afU)
case 2:if(d.e!=null)d.L(y.q).f.T(D.fCZ)
return A.h(null,w)}})
return A.i($async$afU,w)},
a3m(d){return this.cwI(d)},
cwI(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a3m=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.aqB(s.d,4),$async$a3m)
case 7:r=f
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rD(r,"ngmy_doc_share_qr.png"),$async$a3m)
case 8:q=f
if(d.e!=null)d.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(q,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
n=t.pop()
p=A.ac(n)
if(d.e!=null)d.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c("Could not save QR: "+A.v(p),null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a3m,w)},
gaZM(){var x,w=this.a
if(w.e!==D.K5)return null
x=C.a.i(w.c)
if(C.a.Z(x,"N2|"))return C.a.i(C.a.aX(x,3))
if(C.a.Z(x,"http://")||C.a.Z(x,"https://"))return x
if(C.a.Z(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aX(x,13))
return null},
abx(d){return this.bN_(d)},
bN_(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abx=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gaZM()
if(t==null){x=1
break}x=3
return A.b(A.h0(new A.fS(C.a.Z(t,"http")?t:"N2|"+t)),$async$abx)
case 3:if(d.e!=null)d.L(y.q).f.T(D.fED)
case 1:return A.h(v,w)}})
return A.i($async$abx,w)},
afV(){var x=0,w=A.j(y.H),v=this,u
var $async$afV=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.WO(),$async$afV)
case 2:u=v.c
if(u!=null)A.a8(u,!1).P(null)
return A.h(null,w)}})
return A.i($async$afV,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a3a(d),i=m.a,h=i.c
if(h.length>48)h=C.a.az(h,0,44)+"\u2026"
i=i.e
i=i!==D.K5&&i!==D.UZ&&i!==D.AL
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.o(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.ff(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.K5||t===D.UZ||t===D.AL?l:A.aK(l,l,l,l,C.lL,l,l,l,m.gb1V(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.p(24)
r=A.M(C.ax.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.P,A.r2(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.bI,A.c(""+q.d+" file(s) \xb7 "+m.gc80(),l,l,l,l,l,l,A.o(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.K5){t=C.ax.j(0.12)
o=A.p(20)
C.d.u(q,A.a([C.P,A.r(l,A.c(k,l,l,l,l,l,l,A.o(l,l,C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(t,l,l,o,l,l,C.o),l,l,l,l,C.mh,l,l,l)],p))}q.push(C.aO)
q.push(A.c(m.gcc4(),l,l,l,l,l,l,A.o(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aJ(t,", ")
C.d.u(q,A.a([C.Y,A.c(t,l,l,l,l,l,l,A.o(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.Q,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iB(D.c7s,D.h9l,new B.dfB(m,d),l)],p))}if(m.a.e===D.K5&&m.gaZM()!=null)C.d.u(q,A.a([C.Y,A.c("Code: "+h,l,l,l,l,l,l,A.o(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a7,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iB(D.c40,D.h69,new B.dfC(m,d),l)],p))
if(m.a.e===D.AL){x=(m.w?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a7(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.P,A.r(l,A.c(o,l,l,l,l,l,l,A.o(l,l,m.w?C.Ge:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mh,l,l,l)],p))}if(m.a.e===D.UZ){x=(m.r?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.P,A.r(l,A.c(n,l,l,l,l,l,l,A.o(l,l,o?C.Ge:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mh,l,l,l),C.ad,A.dp(D.c_C,l,D.hcj,m.gcx5(),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pU(i,A.cd(v,w,new A.C(C.ag,A.x(A.a([A.E(A.r(l,A.x(q,C.m,l,C.bb,C.j,0,C.p),C.f,l,l,new A.q(u,l,r,s,l,l,C.o),l,l,l,l,C.ag,l,l,1/0),1),C.ad,A.B(A.a([A.E(A.eh(I.DM,l,C.Xm,new B.dfD(m,d),l),1),C.ar,A.E(A.dp(C.A6,l,C.adc,new B.dfE(m,d),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.m,l,C.e,C.j,0,l,l),C.P,new A.a6(1/0,l,A.bS(T.Fq,l,m.gb1V(),A.br(C.bk,l,l,l,l,C.iV,l,l,l,l,l,l)),l)],p),C.m,l,C.e,C.j,0,C.p),l),l,!1,!1,l,l),new B.dfF(),y.C)}}
B.ae7.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.o(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.p(16),u=y.p
v=A.cf(A.x(A.a([w,C.aO,A.r(x,A.r2(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.q(C.c,x,x,v,x,x,C.o),x,x,x,x,C.bH,x,x,x)],u),C.m,x,C.e,C.O,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.es(A.a([A.bS(C.Bn,x,new B.deZ(d),x)],u),x,x,C.nq,v,x,x,x,x,D.fZW,x)}}
B.a0_.prototype={
S(){return new B.aBP(A.Cp(C.CD,C.pf,C.xz))}}
B.aBP.prototype={
t(){this.d.t()
this.a4()},
azL(d){var x,w,v,u,t
if(this.e)return
for(x=d.a,w=x.length,v=0;v<w;++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(C.a.Z(t,"NGMYDOCSYNC3A|")){this.e=!0
x=this.c
x.toString
A.a8(x,!1).P(t)
return}}},
C(d){var x=null
return A.cd(A.ff(x,x,x,!0,!0,C.w,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.h6F,x,x,x,1,x,!0),C.w,A.Co(this.d,C.c1,this.gazK()),x,!1,!1,x,x)}}
B.a06.prototype={
S(){return new B.aBV(A.Cp(C.CD,C.pf,C.xz))},
gd4(){return this.c}}
B.aBV.prototype={
c3F(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.Z(x,"NGMYDOCSYNC")||C.a.Z(x,"N2|")||C.a.Z(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ahY(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ahY=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.N8("text/plain"),$async$ahY)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.L(y.q).f.T(D.fFx)
x=1
break}s=u.c
if(s!=null)A.a8(s,!1).P(t)
case 1:return A.h(v,w)}})
return A.i($async$ahY,w)},
acn(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$acn=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hKH(p,!0),$async$acn)
case 3:t=e
p=t==null
s=B.a8Y(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.L(y.q).f.T(D.fC4)
x=1
break}p=u.c
if(p!=null)A.a8(p,!1).P(s)
case 1:return A.h(v,w)}})
return A.i($async$acn,w)},
t(){this.d.t()
this.a4()},
azL(d){var x,w,v,u,t,s=this
if(s.e)return
for(x=d.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(!s.c3F(t))continue
s.e=!0
x=s.c
x.toString
A.a8(x,!1).P(t)
return}},
C(d){var x,w=this,v=null,u=A.aK(v,v,v,v,F.atQ,v,v,v,w.gbSO(),v,v,v,v,"Enter QR share code",v),t=A.aK(v,v,v,v,F.a5_,v,v,v,w.gcn6(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.ff(A.a([u,t,A.aK(v,v,v,v,A.W(w.f?C.r4:R.QG,v,v,v,v,v),v,v,v,new B.dfJ(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.w,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.hde,v,v,v,1,v,!0)
u=A.Co(w.d,C.c1,w.gazK())
x=A.p(20)
return A.cd(t,C.w,new A.an(C.a0,v,C.ac,C.t,A.a([u,A.at(A.r(v,v,C.f,v,v,new A.q(v,v,A.M(C.bk,C.r,4),x,v,v,C.o),v,300,v,v,v,v,v,300),v,v,v),D.eOb],s),v),v,!1,!1,v,v)}}
B.bgy.prototype={
C(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q)x=C.ps
else x=s.w?C.ax:s.f.a[3].j(0.85)
w=A.p(14)
v=s.w?C.ax.j(0.12):s.f.a[0]
u=A.p(12)
u=A.r(r,A.W(s.c,x,r,r,r,22),C.f,r,r,new A.q(v,r,r,u,r,r,C.o),r,40,r,r,r,r,r,40)
v=y.p
t=A.a([A.c(s.d,r,r,r,r,r,r,A.o(r,r,q?C.ps:s.f.a[3],r,r,r,r,r,r,r,r,14,r,r,C.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v)
q=s.e
if(q!=null)t.push(A.c(q,r,r,r,r,r,r,A.o(r,r,s.f.a[4],r,r,r,r,r,r,r,r,11,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r))
return A.aI(!1,C.a4,!0,r,A.aM(!1,w,!0,new A.C(C.a2n,A.B(A.a([u,C.bc,A.E(A.x(t,C.B,r,C.e,C.j,0,C.p),1),A.W(C.eT,s.f.a[4],r,r,r,22)],v),C.m,r,C.e,C.j,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.aj)}}
B.abi.prototype={
a8(){return"RTCDataChannelState."+this.b}}
B.PO.prototype={
a8(){return"RTCSignalingState."+this.b}}
B.YZ.prototype={
a8(){return"RTCIceGatheringState."+this.b}}
B.PN.prototype={
a8(){return"RTCPeerConnectionState."+this.b}}
B.Gc.prototype={
a8(){return"RTCIceConnectionState."+this.b}}
B.ctO.prototype={}
B.Gb.prototype={}
B.abh.prototype={}
B.aw4.prototype={}
B.Z_.prototype={}
var z=a.updateTypes(["ay<~>()","P(jP)","n(jP)","WF(a_)","~()","a02(a_)","G(G,jP)","R4(a_)","~(lJ)","cu(Gb)","ay<jP?>(@)","WD(a_)","WH(a_)","C(jP)","jP(@)","a7<n,@>(jP)","a01(a_)","WE(a_)","a03(a_)","a00(a_)","a05(a_)","ae7(a_)","ag<jP>()","a06(a_)","ae9(a_,G)","a0_(a_)","a7<n,aF>(jP)","cu(YZ)","cu(abh)","ay<cu>(Gb)"])
B.ctK.prototype={
$1(d){var x=this.a
x.x=D.aTM
x.y.K(0,D.aTM)},
$S:74}
B.ctL.prototype={
$1(d){var x=this.a
x.x=D.aTL
x.y.K(0,D.aTL)},
$S:74}
B.ctM.prototype={
$1(d){var x=this.a
x.ajj(A.a3U(d.data)).bD(new B.ctJ(x),y.b)},
$S:74}
B.ctJ.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.ctN.prototype={
$1(d){},
$S:74}
B.ctQ.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.i3N(d.channel))},
$S:16}
B.ctR.prototype={
$1(d){},
$S:16}
B.ctS.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.io6(w.iceConnectionState)
x.cx=w
if($.hmb())switch(w.a){case 0:x.cy=D.aTR
break
case 1:x.cy=D.aTS
break
case 3:x.cy=D.aTT
break
case 5:x.cy=D.aTP
break
case 6:x.cy=D.aTQ
break
case 7:x.cy=D.aaO
break
default:break}},
$S:109}
B.ctT.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.io7(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:109}
B.ctU.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.ize(w.signalingState)},
$S:109}
B.ctV.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.ixo(w.connectionState)},
$S:109}
B.ctW.prototype={
$1(d){},
$S:109}
B.ctX.prototype={
$1(d){},
$S:16}
B.fyl.prototype={
$1(d){var x=y.F.a(new A.qJ([],[]).ol(d.target.result,!1)),w=C.wP.q(x.objectStoreNames,"blobs")
if(!w)C.wM.GW(x,"blobs")},
$S:175}
B.fZF.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xp.fv(this.b)
$.eJ.mV()
this.c.$1(d)},
$S:442}
B.fZH.prototype={
$1(d){return this.a.$1(B.idf(this.b,this.c))},
$S:26}
B.fZG.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:26}
B.fZE.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.fZU.prototype={
$1(d){var x=this
return B.hyA(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fZV.prototype={
$1(d){var x=this
return B.hyA(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fAV.prototype={
$1(d){var x=this
return B.cfV(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.dfh.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dfe.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfV(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.dfg.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfV(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.dff.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfV(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.dfj.prototype={
$4(d,e,f,g){var x=null
return A.k8(A.B(A.a([A.aK(x,x,x,x,D.bZe,x,x,x,new B.dfi(d),x,x,x,x,x,x),A.E(A.G_(D.Tn,!0,x,!1,C.a4b,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.m,x,C.e,C.j,0,x,x),D.Tn,x,g,C.api,0,e,f)},
$C:"$4",
$R:4,
$S:425}
B.dfi.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fD4.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.f2,y.m).w,t=this.a,s=t?C.C9:C.c,r=A.p(28),q=A.r(v,D.bBJ,C.f,v,v,D.baF,v,v,v,v,D.ap0,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aQ
o=A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),p,v,v,v,v,v,2,A.bC(v,new A.b8(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c2x,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aQ
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.r(v,A.x(A.a([q,new A.C(C.CZ,A.x(A.a([o,C.ad,A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),x,v,v,v,v,v,2,A.bC(v,new A.b8(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.au4,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v),C.bI,A.B(A.a([A.E(A.ec(C.dF,new B.fD2(d),v),1),C.ar,A.E(A.bS(D.h5a,v,new B.fD3(p,x,d),A.br(C.b5,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.m,v,C.e,C.j,0,v,v)],w),C.m,v,C.e,C.j,0,C.p),v)],w),C.m,v,C.e,C.O,0,C.p),C.f,v,v,new A.q(s,v,v,r,v,v,C.o),v,v,v,C.Hy,v,v,v,v),v)},
$S:65}
B.fD2.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fD3.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.L(y.q).f.T(D.fDf)
return}x=w.b.a.a
A.a8(w.c,!1).P(new B.aEq(v,x))},
$S:0}
B.fDy.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.f2,y.m).w,u=x.a,t=u?C.C9:C.c,s=A.p(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.r(w,A.x(A.a([A.r(w,D.bBA,C.f,w,w,D.bc6,w,w,w,w,D.ap0,w,w,1/0),new A.C(C.CZ,A.x(A.a([A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),r,w,w,w,w,w,2,B.hhO(u,"Organization name",C.I9,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),q,w,w,w,w,w,2,B.hhO(u,"Access code",C.mk,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),p,w,w,w,w,w,2,B.hhO(u,"Member password",C.DL,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.bI,A.bS(D.hdl,w,new B.fDx(r,q,p,d),A.br(C.ax,w,w,w,w,C.iV,w,w,w,w,w,w))],o),C.m,w,C.e,C.j,0,C.p),w)],o),C.m,w,C.e,C.O,0,C.p),C.f,w,w,new A.q(t,w,w,s,w,w,C.o),w,w,w,C.Hy,w,w,w,w),w)},
$S:65}
B.fDx.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.L(y.q).f.T(D.fDk)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a8(v.d,!1).P(new B.aHx(u,x,w))},
$S:0}
B.cfM.prototype={
$1(d){var x=0,w=A.j(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$$1=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!y.f.b(d)){v=null
x=1
break}l=J.a2(d)
k=l.h(d,"name")
r=J.m(k==null?"file":k)
k=l.h(d,"mime")
q=J.m(k==null?"application/octet-stream":k)
l=l.h(d,"url")
j=J.m(l==null?"":l)
p=C.a.Z(j,"http")?A.cI(j,0,null):s.b.aW(j)
u=4
x=7
return A.b(A.uE(p,null).d5(0,C.a1q),$async$$1)
case 7:o=f
if(o.b!==200||o.w.length===0){v=null
x=1
break}l=new Uint8Array(A.c7(o.w))
k=s.d
k=k.length!==0?k:null
x=8
return A.b(B.CD(l,s.c,k,q,r,"Received via QR"),$async$$1)
case 8:n=f
if(n!=null){l=++s.a.a
k=s.e
if(k!=null)k.$2(l,s.f)}v=n
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
m=A.ac(h)
$.am.$1("[doc share lan web] "+A.v(r)+": "+A.v(m))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$1,w)},
$S:z+10}
B.cfS.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfT.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.cfU.prototype={
$1(d){return d.b},
$S:z+2}
B.cfO.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfP.prototype={
$1(d){return d.b},
$S:z+2}
B.cfN.prototype={
$1(d){return A.a4(y.f.a(d),y.N,y.z)},
$S:15}
B.cfQ.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.cfR.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.fZS.prototype={
$1(d){return new B.WD(this.a,null)},
$S:z+11}
B.fZT.prototype={
$1(d){return new B.WH(this.a,this.b,this.c,null)},
$S:z+12}
B.dZ2.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.e_b.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.e_c.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.e_d.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.e_a(x,d))},
$S:2}
B.e_a.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e_e.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e_f.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.e_g.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.e_h.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e_i.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.e_j.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e_m.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:88}
B.e_k.prototype={
$1(d){var x=this.a
return x.f?null:x.a0f()},
$S:2}
B.e_l.prototype={
$1(d){var x,w,v=null,u=A.p(11),t=C.ax.j(this.a?0.22:0.12),s=d.c
if(C.a.Z(s,"image/")||d.n1(D.TG))s=C.xd
else s=C.a.Z(s,"video/")||d.n1(D.n6)?C.rb:D.aso
x=this.b.a
w=y.p
return new A.C(C.jZ,A.B(A.a([A.r(v,A.W(s,C.ax,v,v,v,18),C.f,v,v,new A.q(t,v,v,u,v,v,C.o),v,36,v,v,v,v,v,36),C.ar,A.E(A.x(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.o(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.gas8(),v,v,v,v,v,v,A.o(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.j,0,C.p),1)],w),C.m,v,C.e,C.j,0,v,v),v)},
$S:z+13}
B.dZ3.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dZ4.prototype={
$0(){return this.a.r=!1},
$S:0}
B.cfW.prototype={
$2(d,e){return new A.bt(J.m(d),J.m(e),y.M)},
$S:94}
B.cfX.prototype={
$2(d,e){return new A.bt(J.m(d),J.m(e),y.M)},
$S:94}
B.h_S.prototype={
$2(d,e){return e===this.a},
$S:260}
B.fvj.prototype={
$1(d){return J.m(d)},
$S:14}
B.fB8.prototype={
$1(d){var x=this.b
B.ib1(C.I_.ga84(this.a)).bD(x.gCO(x),y.H)},
$S:130}
B.fB9.prototype={
$1(d){return this.a.dc(0,null)},
$S:130}
B.fBa.prototype={
$0(){return null},
$S:11}
B.cga.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fBb.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a4(y.f.a(d),y.N,y.z),o=p.h(0,"id")
o=J.m(o==null?"":o)
x=p.h(0,"name")
x=J.m(x==null?"file":x)
w=p.h(0,"mime")
w=J.m(w==null?"application/octet-stream":w)
v=A.aU(p.h(0,"sizeBytes"))
v=v==null?q:C.h.M(v)
if(v==null)v=0
u=p.h(0,"createdAt")
u=J.m(u==null?new A.Y(Date.now(),0,!1).ac().al():u)
t=p.h(0,"note")
t=t==null?q:J.m(t)
s=p.h(0,"fromSender")
s=s==null?q:J.m(s)
r=p.h(0,"shortCode")
r=r==null?q:J.m(r)
p=p.h(0,"stashToken")
return new B.jP(o,x,w,v,u,t,s,r,p==null?q:J.m(p))},
$S:z+14}
B.fFD.prototype={
$1(d){return d.aj()},
$S:z+15}
B.fzn.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fzo.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.cgf.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n1(D.n6)},
$S:z+1}
B.h4d.prototype={
$1(d){return new B.a01(this.a,null)},
$S:z+16}
B.dfd.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fW()},
$S:7}
B.dfb.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a8(w,!1).P(x)
return null},
$S:2}
B.dfc.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.e_9.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a2v()},
$S:12}
B.dZx.prototype={
$0(){var x=J.bI6(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZy.prototype={
$0(){var x=J.bI6(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZ6.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dZ5(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGK(this.c)}},
$S:0}
B.dZ5.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZ7.prototype={
$0(){var x=J.bI6(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZc.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dZb(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGK(this.c)}},
$S:0}
B.dZb.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZY.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.dZZ.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.dZu.prototype={
$1(d){return new B.WE(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.dZr.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.Jm(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.WI(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uM(),$async$$0)
case 5:s=J.a2(t)
x=s.gcl(t)?6:7
break
case 6:x=8
return A.b(r.a2G(s.gI(t)),$async$$0)
case 8:case 7:r.iC(s.gar(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZa.prototype={
$1(d){this.a.adJ(d,"No files selected.","Added")},
$S:442}
B.dZC.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a6(0)
else w.u(0,new A.O(x,new B.dZB(),A.U(x).k("O<1,n>")))},
$S:0}
B.dZB.prototype={
$1(d){return d.a},
$S:z+2}
B.dZg.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.zP.cp().d_y(C.a39,!0),$async$$0)
case 7:r=e
o=r
q=o==null?null:J.eD(o.a)
o=q
if((o==null?null:o.c)!=null){o=q.c
o.toString
o=!C.aG.gar(o)}else o=!1
if(o){o=q.c
o.toString
k=A.jT(o,0,null)}u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.ac(j)
$.am.$1("[doc share import] "+A.v(p))
x=6
break
case 3:x=2
break
case 6:if(k==null||C.a.i(k).length===0){s.a.iC("Could not read file.")
x=1
break}m=C.a.i(k)
if(!C.a.q(m,"ngmyDocShareBundle")&&!C.a.Z(m,"NGMYDOCSYNC")&&!C.a.Z(m,"{")){s.a.iC("That is a regular file. Tap + Add to upload photos, videos, or documents.")
x=1
break}o=s.a
x=8
return A.b(B.arI(null,m,o.a.c),$async$$0)
case 8:l=e
if(l==null||J.ca(l)){o.iC("Could not import \u2014 use a Doc Share file or scan a QR code.")
x=1
break}x=9
return A.b(o.uM(),$async$$0)
case 9:o.iC("Imported "+J.aa(l)+" file(s).")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$0,w)},
$S:1}
B.dZV.prototype={
$1(d){return new B.R4(this.a.a.c,this.b,null)},
$S:z+7}
B.dZW.prototype={
$1(d){return new B.a03(this.a.a.c,this.b,null)},
$S:z+18}
B.dZX.prototype={
$1(d){return new B.a00(this.a.a.c,this.b,null)},
$S:z+19}
B.dZs.prototype={
$1(d){return new B.R4(this.a.a.c,this.b,null)},
$S:z+7}
B.dZt.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZO.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.Jm(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a9_(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iC("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.ct8(),$async$$0)
case 5:x=6
return A.b(p.uM(),$async$$0)
case 6:r=A.U(t).k("O<1,n>")
r=new A.O(new A.O(t,new B.dZK(p),r),new B.dZL(),r.k("O<ak.E,n>")).c_(0,new B.dZM())
q=A.A(r,r.$ti.k("L.E"))
t=p.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZN(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.r9(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.WO(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZK.prototype={
$1(d){var x=this.a,w=C.d.bp(x.d,new B.dZJ(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.dZJ.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZL.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.dZM.prototype={
$1(d){return d.length!==0},
$S:3}
B.dZN.prototype={
$1(d){var x=this.a
return new B.a05(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.dZP.prototype={
$1(d){return d.a},
$S:z+2}
B.dZQ.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZI.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.ax.j(0.35),q=A.at(A.r(v,v,C.f,v,v,new A.q(t[4].j(0.35),v,v,A.p(99),v,v,C.o),v,4,v,C.lH,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.o(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.gas8(),v,v,v,v,v,v,A.o(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.Z(p.c,"video/")
w=!x||p.n1(D.n6)?C.ts:C.nU
p=!x||p.n1(D.n6)?"Play video":"View"
return new A.bQ(new A.q(s,v,new A.bD(new A.az(r,1,C.r,-1),C.a1,C.a1,C.a1),C.ly,v,v,C.o),C.bl,A.bo(!0,new A.C(C.CW,A.x(A.a([q,o,t,C.ay,B.a04(!1,u,!1,w,p,new B.dZD(d),v),B.a04(!1,u,!1,C.jE,"Share via QR",new B.dZE(d),"Letters/numbers QR code"),B.a04(!1,u,!1,D.a4g,"Send to their Code",new B.dZF(d),"Enter someone else's personal code"),B.a04(!1,u,!1,C.hz,"Download / save",new B.dZG(d),v),C.ak,B.a04(!1,u,!0,C.ey,"Delete",new B.dZH(d),v)],y.p),C.al,v,C.e,C.O,0,C.p),v),!0,!1,C.af,!0,!0),v)},
$S:717}
B.dZD.prototype={
$0(){A.a8(this.a,!1).P("view")
return null},
$S:0}
B.dZE.prototype={
$0(){A.a8(this.a,!1).P("qr")
return null},
$S:0}
B.dZF.prototype={
$0(){A.a8(this.a,!1).P("send_my_code")
return null},
$S:0}
B.dZG.prototype={
$0(){A.a8(this.a,!1).P("save")
return null},
$S:0}
B.dZH.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
B.dZd.prototype={
$1(d){return d.a},
$S:z+2}
B.dZe.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZf.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a91(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.M6(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.r9(s.c,s.f),$async$$0)
case 4:u.iC(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZ9.prototype={
$1(d){var x=this.a
x.uN(new B.dZ8(x,d,this.b),"Preparing\u2026")},
$S:442}
B.dZ8.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iC("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.WI(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ca(s)){t.iC("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bH3(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZv.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.dZw.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aJ(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gN(s)
x=4
return A.b(B.hcs(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZp.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.Hz(new B.dZl(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iC("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cp(null,null,!1,null,new B.dZm(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.dZn(s))
case 5:x=8
return A.b(r.b.hW(0,C.Ho,new B.dZo()),$async$$0)
case 8:t=e
if(s.c==null){x=1
break}q=J.a2(t)
if(q.gar(t)){s.iC("Video transfer incomplete. Sender must keep their QR screen open.")
x=1
break}x=9
return A.b(s.uM(),$async$$0)
case 9:s.iC("Received "+q.gI(t)+" video(s) to this phone.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZl.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dZi(x,d,e))},
$S:240}
B.dZi.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dZm.prototype={
$1(d){return new B.ae7(this.a.a,null)},
$S:z+21}
B.dZn.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.dZo.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.dZq.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.JC(o)!=null?3:4
break
case 3:x=5
return A.b(B.a8Q(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b48(B.JC(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.arI(new B.dZj(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ca(r)){if(B.hcr(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.Z(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iC(q)
x=1
break}x=10
return A.b(s.uM(),$async$$0)
case 10:o=J.cL(r)
p=o.f5(r,new B.dZk()).gI(0)
s.iC(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZj.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dZh(x,d,e))},
$S:240}
B.dZh.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dZk.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n1(D.n6)},
$S:z+1}
B.dZA.prototype={
$1(d){return new B.a06(this.a.a.c,null)},
$S:z+23}
B.dZz.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b24(u.a.c,v.b),$async$$0)
case 2:t.iC(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZU.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bQ(new A.q(v[2],x,new A.bD(new A.az(C.ax.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.ly,x,x,C.o),C.bl,A.bo(!0,new A.C(C.CW,A.x(A.a([A.at(A.r(x,x,C.f,x,x,new A.q(v[4].j(0.35),x,x,A.p(99),x,x,C.o),x,4,x,C.lH,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.o(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.ay,B.a04(!0,w,!1,C.mk,"My Code",new B.dZR(d),"Your personal code & QR \u2014 others send docs to you"),B.a04(!1,w,!1,D.a4g,"Send to their Code",new B.dZS(this.a,d),"Enter someone else's 5-digit code + letter"),B.a04(!1,w,!1,V.A_,"Import backup",new B.dZT(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.O,0,C.p),x),!0,!1,C.af,!0,!0),x)},
$S:717}
B.dZR.prototype={
$0(){A.a8(this.a,!1).P("my_code")
return null},
$S:0}
B.dZS.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.bGT()},
$S:0}
B.dZT.prototype={
$0(){A.a8(this.a,!1).P("import")
return null},
$S:0}
B.e_6.prototype={
$4(d,e,f,g){var x=null
return A.B(A.a([A.JM(D.Tn,x,C.a4b,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.o(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d0(C.d.gH(D.Tn).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.m,x,C.e,C.j,0,x,x)},
$C:"$4",
$R:4,
$S:681}
B.e_4.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.e_5.prototype={
$0(){this.a.akc()
return null},
$S:0}
B.e_7.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*10)),e)},
$S:88}
B.e_8.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.ae9(e,w,v,this.b,x.e,x.cc5(w),new B.e_0(x,w),new B.e_1(x,v,w),new B.e_2(x,w),new B.e_3(x,w),null)},
$S:z+24}
B.e_0.prototype={
$0(){this.a.ahr(this.b)
return null},
$S:0}
B.e_1.prototype={
$0(){var x=this.a
return x.l(new B.e__(x,this.b,this.c))},
$S:0}
B.e__.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.e_2.prototype={
$0(){this.a.Ph(this.b)
return null},
$S:0}
B.e_3.prototype={
$0(){this.a.ak_(this.b)
return null},
$S:0}
B.df9.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*18)),e)},
$S:88}
B.dfa.prototype={
$3(d,e,f){return A.e0(C.A,f,e,null,null)},
$S:110}
B.dfx.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:88}
B.dfw.prototype={
$1(d){return this.a.y.$0()},
$S:86}
B.dft.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.dfu.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.dfv.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.dfr.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aG.gar(w))return A.hb(w,C.A,x,new B.dfp(this.a),C.h5,C.dP,!0,x,!1,x,x)
$.aV.ry$.push(new B.dfq(this.a))
return C.bL},
$S:147}
B.dfp.prototype={
$3(d,e,f){$.aV.ry$.push(new B.dfn(this.a))
return C.bL},
$S:187}
B.dfn.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dfk(x))},
$S:7}
B.dfk.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dfq.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dfm(x))},
$S:7}
B.dfm.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dfs.prototype={
$3(d,e,f){$.aV.ry$.push(new B.dfo(this.a))
return C.bL},
$S:187}
B.dfo.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dfl(x))},
$S:7}
B.dfl.prototype={
$0(){return this.a.w=!0},
$S:0}
B.df6.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.df5(x,d))},
$S:1847}
B.df5.prototype={
$0(){return this.a.f=this.b===C.KN},
$S:0}
B.df7.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.df4(x,d))},
$S:7}
B.df4.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.df8.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.df3(x,d))},
$S:7}
B.df3.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.df_.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.df0.prototype={
$0(){return this.a.e=!1},
$S:0}
B.df1.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.df2.prototype={
$1(d){return this.a.d.Ob(0,A.dF(0,0,0,C.h.R(d),0,0))},
$S:6}
B.dfK.prototype={
$0(){var x=this.a.a
return B.tb(x.c,x.d)},
$S:1848}
B.dfL.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.dfM.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.dfN.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dfO.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.dfP.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.dfR.prototype={
$0(){var x=this.a
x.l(new B.dfQ(x))},
$S:0}
B.dfQ.prototype={
$0(){var x=this.a.d
if(x.a.f)x.hu(0)
else x.qJ(0)},
$S:0}
B.dfG.prototype={
$1(d){return this.a.S9(this.b)},
$S:12}
B.dfH.prototype={
$1(d){return this.a.S8(this.b)},
$S:12}
B.dfy.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.dfz.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dfA.prototype={
$1(d){return D.hPw},
$S:z+25}
B.dfF.prototype={
$2(d,e){if(d)B.WO()},
$S:145}
B.dfB.prototype={
$0(){return this.a.abA(this.b)},
$S:0}
B.dfC.prototype={
$0(){return this.a.abx(this.b)},
$S:0}
B.dfD.prototype={
$0(){return this.a.afU(this.b)},
$S:0}
B.dfE.prototype={
$0(){return this.a.a3m(this.b)},
$S:0}
B.deZ.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dfJ.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qM(),$async$$0)
case 2:u.l(new B.dfI(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dfI.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cgh.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n1(D.n6)},
$S:z+1}
B.cgi.prototype={
$1(d){var x=d.b,w=A.af("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aE(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.cgg.prototype={
$2(d,e){return this.bnI(d,e)},
bnI(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.WP(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1849}
B.fFc.prototype={
$1(d){if(d===D.aaN&&(this.a.a.a&30)===0)this.a.hc(0)},
$S:z+27}
B.fFd.prototype={
$0(){},
$S:11}
B.fG6.prototype={
bph(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.fsk(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a6(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.htK(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bph(d,e)},
$S:1850}
B.fG5.prototype={
$1(d){var x=this
d.b=new B.fG4(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fG4.prototype={
$1(d){return this.bpg(d)},
bpg(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$1=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=d.b
n===$&&A.d()
x=n?7:8
break
case 7:n=s.a.c
m=d.a
x=n!=null?9:11
break
case 9:m===$&&A.d()
x=12
return A.b(B.b25(n,m),$async$$1)
case 12:x=10
break
case 11:m===$&&A.d()
s.b.K(0,m)
case 10:x=1
break
case 8:n=d.a
n===$&&A.d()
r=C.R.aM(0,n,null)
if(!y.f.b(r)){x=1
break}n=J.t(r,"type")
q=J.m(n==null?"":n)
x=J.z(q,"meta")?13:15
break
case 13:n=J.t(r,"name")
n=J.m(n==null?"file":n)
m=J.t(r,"mime")
x=16
return A.b(s.c.$2(n,J.m(m==null?"application/octet-stream":m)),$async$$1)
case 16:x=14
break
case 15:x=J.z(q,"done")?17:18
break
case 17:n=s.a
m=n.a
l=s.b
x=19
return A.b(B.fsk(l,n.b,m,n.c,s.d),$async$$1)
case 19:p=f
n.c=null
l.a6(0)
if(p!=null){s.e.push(p)
s.f.$2(++n.d,s.r)}n=s.w
if((n.a.a&30)===0)n.dc(0,s.e)
case 18:case 14:u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.ac(j)
$.am.$1("[doc share webrtc recv] "+A.v(o))
n=s.a
m=n.c
x=m!=null?20:21
break
case 20:x=22
return A.b(B.a8Z(m),$async$$1)
case 22:n.c=null
case 21:n=s.w
if((n.a.a&30)===0)n.dc(0,s.e)
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$1,w)},
$S:z+29};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aBS.prototype,"gcjN","RN",0)
x(v,"gckF","Kx",0)
x(v,"gcka","zg",0)
x(v=B.aFL.prototype,"gcc_","afS",0)
x(v,"gcc0","a0e",0)
x(v,"gczB","ajH",0)
x(v=B.aFO.prototype,"gcc1","a0f",0)
x(v,"gczC","a3K",0)
x(B.aFM.prototype,"gcc2","afT",0)
x(B.aBR.prototype,"gcc7","cc8",4)
x(v=B.aFN.prototype,"gckb","a1x",0)
x(v,"gcya","cyb",4)
x(v,"gb59","aBf",0)
x(v,"gcB5","ak6",0)
x(v,"gbTk","Z1",0)
x(v,"gcc6","Fx",0)
x(B.aBT.prototype,"gb8Q","a3J",0)
x(B.aBQ.prototype,"gcc9","a0g",0)
x(v=B.aBW.prototype,"gb3V","cit",4)
x(v,"gcc3","afW",0)
x(v=B.aBU.prototype,"gcx5","a3s",0)
x(v,"gb1V","afV",0)
w(B.aBP.prototype,"gazK","azL",8)
x(v=B.aBV.prototype,"gcn6","ahY",0)
x(v,"gbSO","acn",0)
w(v,"gazK","azL",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aF,[B.ctO,B.abh,B.aw4,B.aEq,B.aHx,B.jP,B.adQ,B.byT,B.Gb,B.Z_])
w(B.ctP,B.ctO)
w(B.b6Y,B.abh)
x(A.hi,[B.ctK,B.ctL,B.ctM,B.ctJ,B.ctN,B.ctQ,B.ctR,B.ctS,B.ctT,B.ctU,B.ctV,B.ctW,B.ctX,B.fyl,B.fZF,B.fZH,B.fZG,B.fZU,B.fZV,B.fAV,B.dfe,B.dfg,B.dff,B.dfj,B.fD4,B.fDy,B.cfM,B.cfT,B.cfU,B.cfP,B.cfN,B.cfQ,B.cfR,B.fZS,B.fZT,B.e_d,B.e_m,B.e_k,B.e_l,B.fvj,B.fB8,B.fB9,B.cga,B.fBb,B.fFD,B.fzn,B.fzo,B.cgf,B.h4d,B.dfd,B.dfb,B.e_9,B.dZ5,B.dZb,B.dZu,B.dZa,B.dZB,B.dZV,B.dZW,B.dZX,B.dZs,B.dZK,B.dZJ,B.dZL,B.dZM,B.dZN,B.dZP,B.dZQ,B.dZI,B.dZd,B.dZe,B.dZ9,B.dZv,B.dZm,B.dZk,B.dZA,B.dZU,B.e_6,B.e_7,B.df9,B.dfa,B.dfx,B.dfw,B.dfr,B.dfp,B.dfn,B.dfq,B.dfs,B.dfo,B.df6,B.df7,B.df8,B.df2,B.dfG,B.dfH,B.dfA,B.cgh,B.cgi,B.fFc,B.fG5,B.fG4])
w(B.b6Z,B.aw4)
x(A.iJ,[B.fZE,B.dfh,B.dfi,B.fD2,B.fD3,B.fDx,B.dZ2,B.e_b,B.e_c,B.e_a,B.e_e,B.e_f,B.e_g,B.e_h,B.e_i,B.e_j,B.dZ3,B.dZ4,B.fBa,B.dfc,B.dZx,B.dZy,B.dZ6,B.dZ7,B.dZc,B.dZY,B.dZZ,B.dZr,B.dZC,B.dZg,B.dZt,B.dZO,B.dZD,B.dZE,B.dZF,B.dZG,B.dZH,B.dZf,B.dZ8,B.dZw,B.dZp,B.dZi,B.dZn,B.dZo,B.dZq,B.dZh,B.dZz,B.dZR,B.dZS,B.dZT,B.e_4,B.e_5,B.e_0,B.e_1,B.e__,B.e_2,B.e_3,B.dft,B.dfu,B.dfv,B.dfk,B.dfm,B.dfl,B.df5,B.df4,B.df3,B.df_,B.df0,B.df1,B.dfK,B.dfL,B.dfM,B.dfN,B.dfO,B.dfP,B.dfR,B.dfQ,B.dfy,B.dfz,B.dfB,B.dfC,B.dfD,B.dfE,B.deZ,B.dfJ,B.dfI,B.fFd])
x(A.lY,[B.ae8,B.OO,B.abi,B.PO,B.YZ,B.PN,B.Gc])
x(A.ah,[B.a02,B.WD,B.WH,B.WE,B.a01,B.WF,B.a03,B.a00,B.R4,B.a05,B.a0_,B.a06])
x(A.ai,[B.aBS,B.aFL,B.aFO,B.aFM,B.aBR,B.aFN,B.aBT,B.aBQ,B.aBW,B.aBU,B.aBP,B.aBV])
x(A.av,[B.aeC,B.aBO,B.bgx,B.ae9,B.ae7,B.bgy])
x(A.jf,[B.cfS,B.cfO,B.cfW,B.cfX,B.h_S,B.dZl,B.dZj,B.e_8,B.dfF,B.cgg,B.fG6])
x(A.kv,[B.bm1,B.byu])})()
A.j9(b.typeUniverse,JSON.parse('{"b6Y":{"abh":[]},"b6Z":{"aw4":[]},"a02":{"ah":[],"w":[]},"aBS":{"ai":["a02"]},"aeC":{"av":[],"w":[]},"WD":{"ah":[],"w":[]},"WH":{"ah":[],"w":[]},"aFL":{"ai":["WD"]},"aFO":{"ai":["WH"]},"bm1":{"kv":[]},"WE":{"ah":[],"w":[]},"aFM":{"ai":["WE"]},"a01":{"ah":[],"w":[]},"WF":{"ah":[],"w":[]},"ae9":{"av":[],"w":[]},"a03":{"ah":[],"w":[]},"a00":{"ah":[],"w":[]},"R4":{"ah":[],"w":[]},"a05":{"ah":[],"w":[]},"ae7":{"av":[],"w":[]},"a0_":{"ah":[],"w":[]},"a06":{"ah":[],"w":[]},"aBR":{"ai":["a01"]},"byu":{"kv":[]},"aFN":{"ai":["WF"]},"aBO":{"av":[],"w":[]},"bgx":{"av":[],"w":[]},"aBT":{"ai":["a03"]},"aBQ":{"ai":["a00"]},"aBW":{"ai":["R4"]},"aBU":{"ai":["a05"]},"aBP":{"ai":["a0_"]},"aBV":{"ai":["a06"]},"bgy":{"av":[],"w":[]}}'))
var y=(function rtii(){var x=A.ar
return{J:x("mU"),k:x("N6()"),o:x("bl<n,n>"),F:x("rL"),g:x("ay<jP?>"),x:x("ay<~>"),V:x("N<ad>"),O:x("N<u>"),W:x("N<bj>"),Y:x("N<a7<n,P>>"),t:x("N<a7<n,@>>"),r:x("N<jP>"),w:x("N<+file,name(md,n)>"),u:x("N<d0>"),s:x("N<n>"),E:x("N<kv>"),a:x("N<dE>"),p:x("N<w>"),Z:x("N<G>"),G:x("bj"),A:x("cA<ai<ah>>"),n:x("ag<jP>"),j:x("ag<@>"),I:x("ag<G>"),M:x("bt<n,n>"),P:x("a7<n,@>"),f:x("a7<@,@>"),m:x("iL"),e:x("iDi"),af:x("Fr"),U:x("jP"),b:x("cu"),C:x("aF"),aK:x("wR"),ab:x("Gb"),br:x("aw4"),v:x("Z_"),N:x("n"),X:x("bp<F>"),Q:x("mq"),D:x("dE"),aw:x("b7<n>"),cd:x("X<a7<n,@>>"),c7:x("w"),ch:x("c5<ag<jP>>"),aW:x("c5<dE?>"),aY:x("c5<~>"),cx:x("ae8"),b1:x("bn<ag<jP>>"),cf:x("bn<dE?>"),d4:x("bn<~>"),c4:x("aEq"),bG:x("aHx"),q:x("lj"),B:x("q5<Gb>"),c6:x("q5<abi>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bj?"),_:x("ag<jP>?"),aL:x("ag<@>?"),h:x("a7<n,@>?"),l:x("jP?"),R:x("aF?"),c:x("Z_?"),d:x("+answerQr,transfer(n,ay<ag<jP>>)?"),cw:x("+qrPayload,token,usesRemaining(n,n,G)?"),L:x("+fileCount,mode,qrPayload(G,OO,n)?"),aX:x("+fileCount,qrPayload,token(G,n,n)?"),T:x("n?"),K:x("dE?"),cm:x("adQ?"),bk:x("aEq?"),ag:x("aHx?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.b99=new A.az(C.ax,2,C.r,-1)
D.cbT=new A.ab(C.a5,C.a9,C.x,C.a66,null,null)
D.baF=new A.q(null,null,null,C.of,null,D.cbT,C.o)
D.bc6=new A.q(null,null,null,C.of,null,E.IW,C.o)
D.ahv=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.aj1=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.ak4=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.alY=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.h_P=new A.D("Your team portal",null,C.dj,null,null,null,null,null,null,null,null,null)
D.heg=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.Fk,null,null,null,null,null,null,null,null,null)
D.dqO=x([D.h_P,C.ak,D.heg],y.p)
D.bBq=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dqO,null)
D.hiB=new A.D("Create your organization",null,C.fS,null,null,null,null,null,null,null,null,null)
D.h4l=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.Fk,null,null,null,null,null,null,null,null,null)
D.dJD=x([D.hiB,C.ak,D.h4l],y.p)
D.bBA=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dJD,null)
D.heS=new A.D("Team Member sign-in",null,C.fS,null,null,null,null,null,null,null,null,null)
D.h89=new A.D("Enter the access code and password from your organization.",null,H.Fk,null,null,null,null,null,null,null,null,null)
D.dH8=x([D.heS,C.ak,D.h89],y.p)
D.bBJ=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dH8,null)
D.bHS=new A.R(16,10,16,28)
D.bJg=new A.R(20,0,20,16)
D.bJM=new A.R(20,8,20,16)
D.ap0=new A.R(24,22,24,20)
D.a4g=new A.Z(63394,"MaterialIcons",!1)
D.aso=new A.Z(63515,"MaterialIcons",!1)
D.bX6=new A.Z(983813,"MaterialIcons",!1)
D.bUj=new A.Z(62867,"MaterialIcons",!1)
D.bY8=new A.ae(D.bUj,44,C.c,null,null,null)
D.bZe=new A.ae(C.jB,null,C.ae,null,null,null)
D.c_C=new A.ae(C.jF,18,null,null,null,null)
D.c1l=new A.ae(D.a4g,26,C.c,null,null,null)
D.c1X=new A.ae(C.DC,null,null,null,null,null)
D.c2x=new A.ae(C.DH,null,null,null,null,null)
D.c3G=new A.ae(Z.a4r,null,null,null,null,null)
D.c40=new A.ae(C.hQ,16,null,null,null,null)
D.c65=new A.ae(C.vb,28,C.c,null,null,null)
D.c7s=new A.ae(C.vb,16,null,null,null,null)
D.bYq=new A.ae(C.mk,null,null,null,null,null)
D.c8k=new A.ej(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bYq,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c33=new A.ae(C.I9,null,null,null,null,null)
D.c8o=new A.ej(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c33,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bYM=new A.ae(C.DL,null,null,null,null,null)
D.c8x=new A.ej(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bYM,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.cY5=x([C.fs,C.b5,C.ax],y.O)
D.cdE=new A.ab(C.aC,C.aH,C.x,D.cY5,null,null)
D.cXs=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.Tn=x([C.fs,C.ax],y.O)
D.TG=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.n6=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dAF=x([C.mR,C.ax],y.O)
D.eAe={iceServers:0}
D.aOa={urls:0}
D.dNy=new A.bl(D.aOa,["stun:stun.l.google.com:19302"],y.o)
D.dNx=new A.bl(D.aOa,["stun:stun1.l.google.com:19302"],y.o)
D.dfb=x([D.dNy,D.dNx],A.ar("N<a7<n,n>>"))
D.dMB=new A.bl(D.eAe,[D.dfb],A.ar("bl<n,@>"))
D.K5=new B.OO(0,"lanDirect")
D.UY=new B.OO(1,"cloudStash")
D.e3E=new B.OO(2,"inlineInstant")
D.UZ=new B.OO(3,"webrtcLink")
D.AL=new B.OO(4,"videoCloud")
D.hef=new A.D("Receive file",null,C.ob,null,null,null,null,null,null,null,null,null)
D.cMY=x([E.aud,C.aa,D.hef],y.p)
D.ftP=new A.c1(C.aK,C.bb,C.j,C.m,null,C.p,null,0,D.cMY,null)
D.eHR=new A.C(C.cB,D.ftP,null)
D.fRB=new A.I(!0,C.c,null,null,null,null,null,C.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.Jq,null,null,null)
D.h0r=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fRB,null,C.K,null,null,null,null,null,null,null)
D.eGW=new A.C(C.zi,D.h0r,null)
D.bgD=new A.cw(C.A,null,null,D.eGW,null)
D.eOb=new A.cS(0,null,0,28,null,null,D.bgD,null)
D.eOv=new B.abi(0,"RTCDataChannelConnecting")
D.aTL=new B.abi(1,"RTCDataChannelOpen")
D.aTM=new B.abi(3,"RTCDataChannelClosed")
D.eOw=new B.Gc(0,"RTCIceConnectionStateNew")
D.eOx=new B.Gc(1,"RTCIceConnectionStateChecking")
D.eOy=new B.Gc(2,"RTCIceConnectionStateCompleted")
D.eOz=new B.Gc(3,"RTCIceConnectionStateConnected")
D.eOA=new B.Gc(4,"RTCIceConnectionStateCount")
D.eOB=new B.Gc(5,"RTCIceConnectionStateFailed")
D.eOC=new B.Gc(6,"RTCIceConnectionStateDisconnected")
D.aTN=new B.Gc(7,"RTCIceConnectionStateClosed")
D.aTO=new B.YZ(0,"RTCIceGatheringStateNew")
D.eOD=new B.YZ(1,"RTCIceGatheringStateGathering")
D.aaN=new B.YZ(2,"RTCIceGatheringStateComplete")
D.aaO=new B.PN(0,"RTCPeerConnectionStateClosed")
D.aTP=new B.PN(1,"RTCPeerConnectionStateFailed")
D.aTQ=new B.PN(2,"RTCPeerConnectionStateDisconnected")
D.aTR=new B.PN(3,"RTCPeerConnectionStateNew")
D.aTS=new B.PN(4,"RTCPeerConnectionStateConnecting")
D.aTT=new B.PN(5,"RTCPeerConnectionStateConnected")
D.eOE=new B.PO(0,"RTCSignalingStateStable")
D.eOF=new B.PO(1,"RTCSignalingStateHaveLocalOffer")
D.eOG=new B.PO(2,"RTCSignalingStateHaveRemoteOffer")
D.eOH=new B.PO(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eOI=new B.PO(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aTU=new B.PO(5,"RTCSignalingStateClosed")
D.fyW=new A.au(160,48)
D.bhS=new A.fn(2,null,null,null,null,C.ax,null,null,null,null)
D.fAr=new A.a6(16,16,D.bhS,null)
D.h3H=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fBU=new A.b3(D.h3H,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hb_=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fBY=new A.b3(D.hb_,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hjC=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fC4=new A.b3(D.hjC,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h3g=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fCu=new A.b3(D.h3g,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hf3=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aX8=new A.b3(D.hf3,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hgv=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fCZ=new A.b3(D.hgv,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hl6=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fDf=new A.b3(D.hl6,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hj3=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fDk=new A.b3(D.hj3,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hkh=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fE5=new A.b3(D.hkh,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h1Q=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fED=new A.b3(D.h1Q,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hcS=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fEX=new A.b3(D.hcS,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h5Z=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fFt=new A.b3(D.h5Z,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hlb=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fFx=new A.b3(D.hlb,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h24=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fFC=new A.b3(D.h24,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h0O=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fFR=new A.b3(D.h0O,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fYz=new A.D("NGMY DOC SHARE",null,C.aYy,null,null,null,null,null,null,null,null,null)
D.fZW=new A.D("Show this to sender",null,C.ke,null,null,null,null,null,null,null,null,null)
D.h_X=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.h4N=new A.D("Organization settings",null,C.d2,null,null,null,null,null,null,null,null,null)
D.h5a=new A.D("Sign in",null,C.cm,null,null,null,null,null,null,null,null,null)
D.h69=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.h6F=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.h9l=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.hc_=new A.D("Send to their Doc Share",null,C.nd,null,null,null,null,null,null,null,null,null)
D.hcj=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.hcE=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.hde=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.hdl=new A.D("Create portal",null,C.cm,null,null,null,null,null,null,null,null,null)
D.hdJ=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fd,null,null,null,null,null,null,null,null,null)
D.hgZ=new A.D("Share files & videos\nwith a scan.",null,C.aYB,null,null,null,null,null,null,null,null,null)
D.hhg=new A.D("Add files",null,C.cm,null,null,null,null,null,null,null,null,null)
D.hPw=new B.a0_(null)
D.aeg=new B.ae8(0,"docShare")
D.aeh=new B.ae8(1,"gate")
D.XY=new B.ae8(2,"gateNoIndividual")})();(function staticFields(){$.aQj=null
$.fpD=function(){var x=y.N
return A.S(x,x)}()
$.Ho=A.S(y.N,y.D)
$.aib=A.S(y.N,A.ar("md"))
$.St=A.S(y.N,y.D)
$.fql=A.S(y.N,A.ar("adQ"))
$.cg9=A.S(y.S,A.ar("byT"))
$.htJ=1
$.ijB=null
$.ijA=null
$.iah=null
$.hi_=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iDP","hMG",()=>new B.ctP())
x($,"iBI","hmb",()=>C.a.q(A.bu(A.bu(A.bu(A.HV(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["xE2epAbe2ot8oL+nlIQEI5RQIxo="]=a.current})($__dart_deferred_initializers__);