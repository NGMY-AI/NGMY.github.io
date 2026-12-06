((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,W,L,X,M,B={cwI:function cwI(){},
ihx(d){var x=null,w=new B.b9d(d,D.eSr,new A.qe(x,x,y.c6),new A.qe(x,x,y.B))
w.bGc(d)
return w},
b9d:function b9d(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
cwD:function cwD(d){this.a=d},
cwE:function cwE(d){this.a=d},
cwF:function cwF(d){this.a=d},
cwC:function cwC(d){this.a=d},
cwG:function cwG(d){this.a=d},
ihy(d,e){var x=y.N
x=new B.b9e(d,e,A.S(x,y.e),A.S(x,y.z))
x.bGd(d,e)
return x},
b9e:function b9e(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
cwJ:function cwJ(d){this.a=d},
cwK:function cwK(d){this.a=d},
cwL:function cwL(d){this.a=d},
cwM:function cwM(d){this.a=d},
cwN:function cwN(d){this.a=d},
cwO:function cwO(d){this.a=d},
cwP:function cwP(d){this.a=d},
cwQ:function cwQ(d){this.a=d},
hu0(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.Y(A.be("IndexedDB not available"))
return C.xJ.HW(x,"ngmy_doc_share_v1",new B.fJF(),1)},
iop(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.cd(d))
if(y.J.b(d))return new Uint8Array(A.cd(J.eE(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.cd(A.w9(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.cd(d))
if(typeof d=="string")try{x=C.cM.aN(d)
return x}catch(w){return v}return v},
Ta(d,e){return B.iF5(d,e)},
iF5(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Ta=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aS8
x=7
return A.b(o==null?$.aS8=B.hu0():o,$async$Ta)
case 7:s=g
r=new Uint8Array(A.cd(e))
q=J.mK(s,"blobs","readwrite")
C.iY.mx(J.mI(q,"blobs"),r,d)
x=8
return A.b(J.oY(q),$async$Ta)
case 8:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ad(m)
$.an.$1("[doc share idb put] "+A.v(p))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Ta,w)},
T9(d){return B.iF4(d)},
iF4(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$T9=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aS8
x=7
return A.b(o==null?$.aS8=B.hu0():o,$async$T9)
case 7:s=f
r=J.mK(s,"blobs","readonly")
x=8
return A.b(C.iY.yx(J.mI(r,"blobs"),d),$async$T9)
case 8:q=f
x=9
return A.b(J.oY(r),$async$T9)
case 9:o=B.iop(q)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ad(m)
$.an.$1("[doc share idb get] "+A.v(p))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$T9,w)},
ajM(d){return B.iF3(d)},
iF3(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$ajM=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aS8
x=7
return A.b(p==null?$.aS8=B.hu0():p,$async$ajM)
case 7:s=f
r=J.mK(s,"blobs","readwrite")
C.iY.Hq(J.mI(r,"blobs"),d)
x=8
return A.b(J.oY(r),$async$ajM)
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ad(n)
$.an.$1("[doc share idb delete] "+A.v(q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ajM,w)},
fJF:function fJF(){},
ir8(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.bul(w,v))}return u},
hWX(d,e){var x,w={},v=A.b01("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.haq(w,v,e)
C.xL.xu(v,"change",new B.has(w,v,!1))
C.xL.xu(v,"cancel",new B.har(w))
$.eX.mY()
v.click()
A.bN(C.anR,new B.hap(w),y.H)},
haq:function haq(d,e,f){this.a=d
this.b=e
this.c=f},
has:function has(d,e,f){this.a=d
this.b=e
this.c=f},
har:function har(d){this.a=d},
hap:function hap(d){this.a=d},
Eg(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Eg=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd8()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gW0()?3:4
break
case 3:x=5
return A.b(B.hRd(e,d,s,!0,!1,f,g,h,!1,i),$async$Eg)
case 5:x=1
break
case 4:x=6
return A.b(B.SN(d,s,f,g,h,i),$async$Eg)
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
return A.b(B.JX(s,d),$async$Eg)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.fEW(s,d),$async$Eg)
case 14:x=12
return A.b(r.hRd(q,p,o,n,m,l,k,j,a1,i),$async$Eg)
case 12:x=8
break
case 10:x=15
return A.b(A.a6(e,!1).ca(A.e5(new B.haF(s,i,d,f,g,h),!1,null,y.H)),$async$Eg)
case 15:x=8
break
case 11:x=16
return A.b(A.a6(e,!1).ca(A.e5(new B.haG(s,i,d,f,g,h),!1,null,y.H)),$async$Eg)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$Eg,w)},
SN(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$SN=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b3U(e),$async$SN)
case 3:u=k
x=4
return A.b(B.asG(d,e,!1),$async$SN)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.JX(e,d),$async$SN)
case 7:if(k){v=D.afe
x=1
break}x=8
return A.b(B.X6(e),$async$SN)
case 8:v=t?D.Yu:D.aff
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b3S(d,e)){v=D.afe
x=1
break}x=11
return A.b(B.X6(e),$async$SN)
case 11:v=t?D.Yu:D.aff
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hoD(d,e)){v=D.afe
x=1
break}x=14
return A.b(B.X6(e),$async$SN)
case 14:v=D.Yu
x=1
break
case 13:v=t?D.Yu:D.aff
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$SN,w)},
fEW(d,e){var x=0,w=A.j(y.y),v
var $async$fEW=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b3S(e,d)){v=!1
x=1
break}x=3
return A.b(B.b3U(d),$async$fEW)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fEW,w)},
hRd(d,e,f,g,h,i,j,k,l,m){return A.a6(d,!1).ca(A.e5(new B.fMj(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hLr(d,e,f,g,h,i,j){return new B.a0z(e,j,d,g,h,i,f,null)},
fOo(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fOo=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.ay()
t=new A.au(C.aw,u)
s=new A.au(C.aw,u)
x=3
return A.b(A.bX(C.L,null,new B.fOr(A.Q(d).ax.a===C.I,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fOo)
case 3:r=f
t.V$=u
t.W$=0
s.V$=u
s.W$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fOo,w)},
fOT(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fOT=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.ay()
t=new A.au(C.aw,u)
s=new A.au(C.aw,u)
r=new A.au(C.aw,u)
x=3
return A.b(A.bX(C.L,null,new B.fOV(A.Q(d).ax.a===C.I,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fOT)
case 3:q=f
t.V$=u
t.W$=0
s.V$=u
s.W$=0
r.V$=u
r.W$=0
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fOT,w)},
hud(d,e,f,g){var x=null,w=A.V(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aT
return A.bB(x,new A.b6(4,A.n(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
h1N(d,e){var x=0,w=A.j(y.H),v
var $async$h1N=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.X6(e),$async$h1N)
case 3:if(d.e==null){x=1
break}A.a6(d,!1).e3()
case 1:return A.h(v,w)}})
return A.i($async$h1N,w)},
haF:function haF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
haG:function haG(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aeW:function aeW(d,e){this.a=d
this.b=e},
fMj:function fMj(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a0z:function a0z(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aDc:function aDc(){this.c=this.a=this.d=null},
diy:function diy(d,e){this.a=d
this.b=e},
div:function div(d){this.a=d},
dix:function dix(d){this.a=d},
diw:function diw(d){this.a=d},
diA:function diA(){},
diz:function diz(d){this.a=d},
afp:function afp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aFV:function aFV(d,e){this.a=d
this.b=e},
aJa:function aJa(d,e,f){this.a=d
this.b=e
this.c=f},
fOr:function fOr(d,e,f){this.a=d
this.b=e
this.c=f},
fOp:function fOp(d){this.a=d},
fOq:function fOq(d,e,f){this.a=d
this.b=e
this.c=f},
fOV:function fOV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fOU:function fOU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ci0(d,e,f,g,h){return B.icc(d,e,f,g,h)},
icc(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$ci0=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a0(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.he(r.dT(d,new B.ci1(s,e,h,g,f,q),y.g),y.l),$async$ci0)
case 3:r=p.aL(j)
case 4:if(!r.A()){x=5
break}t=r.gO(r)
if(t!=null)u.push(t)
x=4
break
case 5:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ci0,w)},
b3P(d,e,f,g,h){return B.icd(d,e,f,g,h)},
icd(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b3P=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.ayf("GET",d)
o=A.bKo()
if(o==null)o=new A.Ix(A.a([],y.W))
x=7
return A.b(o.fk(0,s).d5(0,C.HS),$async$b3P)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DW(),$async$b3P)
case 8:q=j
if(J.ab(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.CL(q,h,o,e,f,"Received via QR")
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ad(m)
$.an.$1("[doc share pull url web] "+f+": "+A.v(p))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b3P,w)},
b3O(d){return B.ica(d)},
ica(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b3O=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uT(d,null).d5(0,C.p0),$async$b3O)
case 7:s=f
if(s.b!==200){v=null
x=1
break}p=s
r=C.R.aM(0,A.mb(A.m8(p.e)).cH(0,p.w),null)
p=y.P.b(r)?r:null
v=p
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ad(n)
$.an.$1("[doc share lan manifest web] "+A.v(q))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b3O,w)},
ci_(d){return B.icb(d)},
icb(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$ci_=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uT(d,null).d5(0,C.rj),$async$ci_)
case 7:s=f
if(s.b!==200){v=null
x=1
break}q=s
q=A.mb(A.m8(q.e)).cH(0,q.w)
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
r=A.ad(o)
$.an.$1("[doc share lan text web] "+A.v(r))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ci_,w)},
ci1:function ci1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
jX:function jX(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
JV(d){var x=C.a.i(d),w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aD(x.toUpperCase(),w,"")
x=A.ag("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
ici(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.Y(t,u))return B.JV(C.a.aV(t,u.length))}return null},
icj(d){var x=B.JV(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
ice(){var x,w=$.oh(),v=J.e4(5,y.S)
for(x=0;x<5;++x)v[x]=w.aw(10)
return C.d.hq(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aw(24)]},
a9u(d){return B.icf(d)},
icf(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a9u=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.f9(d,null,!1,C.bN),$async$a9u)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ad(p)
$.an.$1("[doc share my code] load "+d+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9u,w)},
a9v(d,e){return B.icg(d,e)},
icg(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a9v=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.i5(d,e,!1,!1,C.d_,null),$async$a9v)
case 7:r=g
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ad(p)
$.an.$1("[doc share my code] save "+d+": "+A.v(s))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9v,w)},
CK(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$CK=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$CK)
case 3:u=f
t=C.a.i(i)
s=A.aX(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.JV(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a9w(r),$async$CK)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a9u("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$CK)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.JV(J.k(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.az("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$CK)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.ice()
x=14
return A.b(B.a9w(m),$async$CK)
case 14:if(f!=null){x=12
break}l=new A.W(Date.now(),0,!1).aa().ag()
x=15
return A.b(B.a9v("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CK)
case 15:k=f
x=16
return A.b(B.a9v("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CK)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.az("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$CK)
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
return A.i($async$CK,w)},
a9w(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a9w=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.JV(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a9u("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a9w)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.k(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9w,w)},
a9x(d,e,f,g){return B.ick(d,e,f,g)},
ick(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a9x=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a0(d)
if(g.gau(d)){v=!1
x=1
break}r=B.JV(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a9w(r),$async$a9x)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cJ(d,0,new B.ci7())>1048576||g.aR(d,new B.ci8())){v=B.FS(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a9I("myCode",d,a0),$async$a9x)
case 4:u=a3
try{t=C.R.aM(0,u,null)
if(y.f.b(t)){s=J.t(t,"files")
if(!y.j.b(s)||J.ch(s)||J.ab(s)!==g.gI(d)){e.$1("Could not read file data. For large files use NGMY Transfer or try again.")
v=!1
x=1
break}}}catch(a1){e.$1("Could not prepare files for sending.")
v=!1
x=1
break}if(J.ab(u)>25165824){e.$1("Large file \u2014 switching to cloud storage\u2026")
v=B.FS(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b3X(u,g.gI(d),a0),$async$a9x)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.oh().aw(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dT(d,new B.ci9(),i)
h=A.B(h,h.$ti.k("aj.E"))
x=6
return A.b(B.b3Q(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.W(Date.now(),0,!1).aa().ag(),"status","pending"],i,y.z),q),$async$a9x)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9x,w)},
FS(d,e,f,g,h){return B.ich(d,e,f,g,h)},
ich(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FS=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$FS)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cK(a6)
k=l.cJ(a6,0,new B.ci3())
if(k>524288e3){a7.$1("Too large to send by code ("+C.h.S(k/1048576)+" MB). The limit is 500 MB \u2014 send fewer or smaller files, or use a direct/nearby transfer.")
v=!1
x=1
break}j=Date.now()
i=$.oh().aw(9999)
h=Date.now()
g=""+1000*h+"_"+C.cX.aw(99999)
f=A.a([],y.t)
r=A.a([],y.s)
h=l.gae(a6),e=y.N,d=y.z
case 4:if(!h.A()){x=5
break}q=h.gO(h)
a7.$1("Uploading "+q.b+"\u2026")
a0=C.a.i(a8)
a1=q.b
a2=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
a3=C.a.i(A.aD(a1,a2,"_"))
a1=a3.length===0?"file":a3
p="my-code-inbox/"+a0+"/"+g+"/"+a1
o=0
a1=B.JZ(a9,q)
a0=new A.LQ(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$FS)
case 11:if(!b1){x=10
break}n=a0.gO(0)
if(J.ab(n)===0){x=9
break}m=A.v(p)+".part"+C.a.b1(J.k(o),5,"0")
a1=$.eZ().b
a1===$&&A.d()
a1=a1.at
a1===$&&A.d()
a2=a1.c
a2===$&&A.d()
a4=A.nX(null,null,e,e)
a4.u(0,a1.b)
x=12
return A.b(new A.ad8(a1.a,a4,"media",a1.d,a2).yu(m,n,new A.F8(!0,q.c)),$async$FS)
case 12:J.bU(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a2(0),$async$FS)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aUZ(r),$async$FS)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dT(a6,new B.ci4(),e)
a1=A.B(a1,a1.$ti.k("aj.E"))
x=19
return A.b(B.b3Q(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.W(Date.now(),0,!1).aa().ag(),"status","pending"],e,d),a8),$async$FS)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aUZ(r),$async$FS)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FS,w)},
b3Q(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b3Q=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a9u(t),$async$b3Q)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b8(r,new B.ci2(),y.P)
r=A.B(r,r.$ti.k("aj.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a9v(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3Q,w)},
P2(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$P2=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a9u("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$P2)
case 3:t=a3
if(t==null){v=0
x=1
break}s=J.t(t,"deliveries")
if(!y.j.b(s)||J.ch(s)){v=0
x=1
break}r=A.a([],y.t)
q=J.aL(s),p=y.N,o=y.z,n=y.f,m=0
case 4:if(!q.A()){x=5
break}l=q.gO(q)
if(!n.b(l)){x=4
break}k=A.a1(l,p,o)
j=k.h(0,"status")
if(J.k(j==null?"":j)==="done"){r.push(k)
x=4
break}j=k.h(0,"type")
x=J.k(j==null?"stash":j)==="storage"?6:7
break
case 6:x=8
return A.b(B.b3R(k,a0),$async$P2)
case 8:i=a3
if(i>0){m+=i
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.W(Date.now(),0,!1).aa().ag())}r.push(k)
x=4
break
case 7:j=k.h(0,"stashToken")
h=C.a.i(J.k(j==null?"":j))
if(h.length===0){r.push(k)
x=4
break}x=9
return A.b(B.b3W(h),$async$P2)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.Xd(g,a0),$async$P2)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.ab(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.W(Date.now(),0,!1).aa().ag())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("L.E")
e=A.B(new A.X(r,new B.ci5(),q),n)
d=A.B(new A.X(r,new B.ci6(),q),n)
q=A.B(e,y.P)
C.d.u(q,A.cD(d,0,A.dv(50,"count",y.S),A.T(d).c))
x=11
return A.b(B.a9v("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$P2)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$P2,w)},
b3R(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b3R=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:h=d.h(0,"files")
if(!y.j.b(h)||J.ch(h)){v=0
x=1
break}u=d.h(0,"senderEmail")
t=J.k(u==null?"":u)
s=A.a([],y.s)
u=J.aL(h),r=y.f,q=0
case 3:if(!u.A()){x=4
break}p=u.gO(u)
if(!r.b(p)){x=3
break}o=J.a0(p)
n=o.h(p,"name")
m=J.k(n==null?"file":n)
n=o.h(p,"mime")
l=J.k(n==null?"application/octet-stream":n)
n=o.h(p,"storageBase")
k=J.k(n==null?"":n)
o=A.aJ(o.h(p,"partCount"))
j=o==null?null:C.h.L(o)
if(j==null)j=0
if(k.length===0||j<=0){x=3
break}i=B.iJu(k,j)
C.d.u(s,i)
x=5
return A.b(B.Ee(l,m,"Received via My Code",t,e,i),$async$b3R)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aUZ(s),$async$b3R)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3R,w)},
ci7:function ci7(){},
ci8:function ci8(){},
ci9:function ci9(){},
ci3:function ci3(){},
ci4:function ci4(){},
ci2:function ci2(){},
ci5:function ci5(){},
ci6:function ci6(){},
haC(d,e){var x=0,w=A.j(y.H)
var $async$haC=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a6(d,!1).ca(A.e5(new B.haD(e),!1,null,y.H)),$async$haC)
case 2:return A.h(null,w)}})
return A.i($async$haC,w)},
bJS(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bJS=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ch(e)){v=!1
x=1
break}x=3
return A.b(A.a6(d,!1).ca(A.e5(new B.haE(g,e,f),!1,null,y.y)),$async$bJS)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bJS,w)},
haD:function haD(d){this.a=d},
haE:function haE(d,e,f){this.a=d
this.b=e
this.c=f},
X3:function X3(d,e){this.c=d
this.a=e},
aHi:function aHi(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
e5G:function e5G(d,e){this.a=d
this.b=e},
X7:function X7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHl:function aHl(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
e6P:function e6P(d){this.a=d},
e6Q:function e6Q(d){this.a=d},
e6R:function e6R(d){this.a=d},
e6O:function e6O(d,e){this.a=d
this.b=e},
e6S:function e6S(d){this.a=d},
e6T:function e6T(d){this.a=d},
e6U:function e6U(d,e){this.a=d
this.b=e},
e6V:function e6V(d,e){this.a=d
this.b=e},
e6W:function e6W(d,e){this.a=d
this.b=e},
e6X:function e6X(d){this.a=d},
e7_:function e7_(){},
e6Y:function e6Y(d){this.a=d},
e6Z:function e6Z(d,e){this.a=d
this.b=e},
bom:function bom(){},
X4:function X4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHj:function aHj(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
e5H:function e5H(d){this.a=d},
e5I:function e5I(d){this.a=d},
hoE(d){var x=d.ii
if(x>=0)return C.n.L(x)
return 10},
icm(d){var x=d.lc
if(x>=0)return x
return 4.99},
icl(d){var x=d.m_,w=y.N
w=x.j9(x,new B.cib(),w,w)
return w},
hGk(d){var x=d.kN,w=y.N
w=x.j9(x,new B.cic(),w,w)
return w},
b3U(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b3U=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.ab(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b3U)
case 7:s=f
r=A.v(p)
r=A.aX(J.t(s.a,"ngmy_doc_share_path_"+r))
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
return A.i($async$b3U,w)},
a9z(d,e){var x=0,w=A.j(y.H),v,u
var $async$a9z=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a9z)
case 4:x=3
return A.b(g.az("String","ngmy_doc_share_path_"+u,e),$async$a9z)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a9z,w)},
X6(d){var x=0,w=A.j(y.H),v,u
var $async$X6=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$X6)
case 4:x=3
return A.b(f.X(0,"ngmy_doc_share_path_"+u),$async$X6)
case 3:case 1:return A.h(v,w)}})
return A.i($async$X6,w)},
hoD(d,e){var x,w,v
if(B.icm(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.icl(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bf(w)
return v!=null&&v.cb(new A.W(Date.now(),0,!1))},
b3S(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.hGk(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bf(x)
return w!=null&&w.cb(new A.W(Date.now(),0,!1))},
hGl(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a1(B.hGk(d),x,x)
x=w.h(0,t)
v=A.bf(x==null?"":x)
u=v!=null&&v.cb(new A.W(Date.now(),0,!1))?v:new A.W(Date.now(),0,!1)
w.n(0,t,u.bO(A.dx(f,0,0,0,0,0).a).aa().ag())
d.kN=w},
asH(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$asH=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.ab(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$asH)
case 7:s=f
r=A.v(p)
r=A.ew(J.t(s.a,"ngmy_doc_share_usage_"+r))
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
return A.i($async$asH,w)},
asI(d){var x=0,w=A.j(y.H),v,u,t
var $async$asI=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.asH(d),$async$asI)
case 3:u=f
x=5
return A.b(A.aB(),$async$asI)
case 5:x=4
return A.b(f.az("Int","ngmy_doc_share_usage_"+t,u+1),$async$asI)
case 4:case 1:return A.h(v,w)}})
return A.i($async$asI,w)},
asG(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$asG=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hoE(d)
if(u<=0){v=!1
x=1
break}if(B.hoD(d,e)){v=!1
x=1
break}x=3
return A.b(B.asH(e),$async$asG)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asG,w)},
b3T(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b3T=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.JX(e,d),$async$b3T)
case 3:if(g){v=-1
x=1
break}u=B.hoE(d)
if(u<=0){v=-1
x=1
break}if(B.hoD(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.asH(e),$async$b3T)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3T,w)},
cie(d,e,f){var x=0,w=A.j(y.y),v
var $async$cie=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.JX(e,d),$async$cie)
case 3:if(h){v=!1
x=1
break}v=B.asG(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cie,w)},
cid(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cid=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd8()
x=3
return A.b(B.cie(d,u,i.gW0()),$async$cid)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cid,w)},
a9y(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a9y=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd8()
if(i.gW0()){v=!0
x=1
break}if(B.b3S(d,u)){v=!0
x=1
break}x=5
return A.b(A.m1(u,C.VM),$async$a9y)
case 5:x=k?3:4
break
case 3:B.hGl(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a9y)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lB(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.VM,"Doc Share for Organizations"),$async$a9y)
case 7:if(!k){v=!1
x=1
break}B.hGl(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a9y)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9y,w)},
cib:function cib(){},
cic:function cic(){},
hbC(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$hbC=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$hbC)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fAT.X(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i6([r],e.c))
s.toString
$.fAT.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hbC,w)},
iLO(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fAT.bs($.fAT,new B.hbE(d))},
hbE:function hbE(d){this.a=d},
fCF(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$fCF=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
r=A.aD(e,s,"_")
s=(self.URL||self.webkitURL).createObjectURL(A.i6([d],f))
s.toString
u=A.nq(s)
u.download=r
t=u.style
t.display="none"
t=document.body
if(t!=null)t.appendChild(u).toString
u.click()
x=3
return A.b(A.bN(C.jC,null,y.H),$async$fCF)
case 3:C.Ca.fv(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eX.mY()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fCF,w)},
aiH(d,e,f){var x=0,w=A.j(y.H),v
var $async$aiH=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fBD.n(0,d,new B.aeD(A.bt(e,!0,v)))
x=3
return A.b(A.aB(),$async$aiH)
case 3:x=2
return A.b(h.az("String",d+"_manifest",C.R.ar(A.J(["parts",e,"size",f],v,y.C),null)),$async$aiH)
case 2:return A.h(null,w)}})
return A.i($async$aiH,w)},
aiB(d){return B.itc(d)},
itc(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$aiB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fBD.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$aiB)
case 3:u=j.aX(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.R.aM(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ch(s)){v=null
x=1
break}o=J.b8(s,new B.fGC(),y.N)
n=A.B(o,o.$ti.k("aj.E"))
r=n
o=A.aJ(J.t(t,"size"))
m=o==null?null:C.h.L(o)
q=m==null?0:m
p=new B.aeD(r)
$.fBD.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$aiB,w)},
SD(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$SD=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.cd(e))
$.HD.n(0,d,u)
x=3
return A.b(B.Ta(d,u),$async$SD)
case 3:t=g
if(!t)$.an.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$SD,w)},
aSu(d){return B.ita(d)},
ita(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aSu=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.HD.h(0,d)
if(n!=null&&!C.aI.gau(n)){v=n
x=1
break}x=3
return A.b(B.T9(d),$async$aSu)
case 3:p=f
if(p!=null&&!C.aI.gau(p)){$.HD.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aSu)
case 4:s=f
r=A.aX(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cM.aN(r)
x=!J.ch(q)?9:10
break
case 9:B.SD(d,q)
x=11
return A.b(J.fO(s,d),$async$aSu)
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
return A.i($async$aSu,w)},
ioT(d){if(d==null)return A.fc(null,y.K)
if(y.J.b(d))return A.fc(new Uint8Array(A.cd(J.eE(d,0,null))),y.K)
if(y.D.b(d))return A.fc(new Uint8Array(A.cd(d)),y.K)
if(y.Q.b(d))return A.fc(new Uint8Array(A.cd(A.w9(d,0,null))),y.K)
if(y.I.b(d))return A.fc(new Uint8Array(A.cd(d)),y.K)
return A.fc(null,y.K)},
a4d(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a4d=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bo($.bH,y.cf)
t=new A.cc(u,y.aW)
s=y.aK
A.fM(r,"loadend",new B.fMx(r,t),!1,s)
A.fM(r,"error",new B.fMy(t),!1,s)
r.readAsArrayBuffer(d)
v=u.i6(0,C.Pq,new B.fMz())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a4d,w)},
aSP(d,e,f){return B.ivD(d,e,f)},
ivD(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aSP=A.e(function(g,a0){if(g===1){t.push(a0)
x=u}for(;;)switch(x){case 0:k="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
j=A.a([],y.s)
i=f.size
i.toString
s=C.n.S(i)
if(s<=0){x=1
break}u=4
r=0
case 7:if(!(r<s)){x=9
break}q=r+1048576<s?r+1048576:s
i=f.slice(r,q)
i.toString
x=10
return A.b(B.a4d(i),$async$aSP)
case 10:p=a0
if(p==null||p.length===0){$.an.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.ab(j)
x=11
return A.b(B.Ta(o,p),$async$aSP)
case 11:n=a0
if(!n){$.an.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bU(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.ab(j)===0){x=1
break}x=12
return A.b(B.aiH(k,j,s),$async$aSP)
case 12:u=2
x=6
break
case 4:u=3
h=t.pop()
m=A.ad(h)
$.an.$1("[doc share web persist chunked] "+A.v(m))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aSP,w)},
aSO(d,e,f){return B.ivC(d,e,f)},
ivC(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aSO=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aSP(d,e,f),$async$aSO)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a4d(f),$async$aSO)
case 10:r=h
if(r==null||r.length===0){$.an.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.HD.n(0,s,r)
$.SX.n(0,s,r)
x=11
return A.b(B.SD(s,r),$async$aSO)
case 11:q=h
if(!q)$.an.$1("[doc share web persist] durable write failed for "+e+" \u2014 kept memory + live file")
u=2
x=9
break
case 7:u=6
m=t.pop()
p=A.ad(m)
$.an.$1("[doc share web persist] "+A.v(p))
x=9
break
case 6:x=2
break
case 9:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aSO,w)},
CL(d,e,f,g,h,i){return B.icv(d,e,f,g,h,i)},
icv(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$CL=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.cX.aw(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jX(p,q,o,n,new A.W(Date.now(),0,!1).aa().ag(),a0,f,B.b4_(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.SD(s,d),$async$CL)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$CL)
case 10:r=a2
x=11
return A.b(r.az("String",s,C.cS.gcq().aN(d)),$async$CL)
case 11:u=2
x=9
break
case 7:u=6
i=t.pop()
x=9
break
case 6:x=2
break
case 9:case 5:if(!l&&n>524288)$.an.$1("[doc share addBytes] durable storage failed for "+h+" \u2014 kept in memory only")
x=12
return A.b(B.BG(e),$async$CL)
case 12:j=a2
J.bU(j,m)
x=13
return A.b(B.HN(e,j),$async$CL)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$CL,w)},
X8(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$X8=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.BG(d),$async$X8)
case 3:t=a1
s=e.length,r=J.cK(t),q=0
case 4:if(!(q<e.length)){x=6
break}p=e[q]
o=p.a
n=o.size
n.toString
if(n<=0){x=5
break}n=Date.now()
m=""+1000*n+"_"+C.cX.aw(99999)
n=p.b
l=o.type
l.toString
k=B.hGn(n,null,l)
l=o.size
l.toString
j=new A.W(Date.now(),0,!1).aa().ag()
i=new B.jX(m,n,k,l,j,"From folder",null,B.b4_(),null)
$.aj5.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a4d(o),$async$X8)
case 7:g=a1
x=g!=null&&!C.aI.gau(g)?8:10
break
case 8:$.HD.n(0,h,g)
$.SX.n(0,h,g)
B.SD(h,g)
x=9
break
case 10:x=11
return A.b(B.aSO(d,m,o),$async$X8)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.I)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.HN(d,t),$async$X8)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$X8,w)},
hoI(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hoI=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.hGn(r,C.d.gal(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.JY(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aI.gau(s)){v=B.CL(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hoI,w)},
JY(d,e,f,g,h,i){return B.icu(d,e,f,g,h,i)},
icu(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$JY=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.cX.aw(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.LQ(A.dv(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$JY)
case 8:if(!a6){x=7
break}m=j.gO(0)
if(J.ch(m)){x=6
break}J.fw(n,m)
o+=J.ab(m)
case 9:if(!(J.ab(n)>=1048576)){x=10
break}l=new Uint8Array(A.cd(J.TL(n,0,1048576)))
h=n
h.$flags&1&&A.ak(h,18)
A.kB(0,1048576,J.ab(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.Ta(k,l),$async$JY)
case 11:J.bU(q,k);++p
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
return A.b(j.a2(0),$async$JY)
case 12:x=s.pop()
break
case 5:x=J.ab(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.Ta(k,new Uint8Array(A.cd(n))),$async$JY)
case 15:J.bU(q,k)
case 14:if(J.ab(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.aiH(r,q,g),$async$JY)
case 16:f=new B.jX(i,a1,a0,g,new A.W(Date.now(),0,!1).aa().ag(),a2,null,B.b4_(),null)
x=17
return A.b(B.BG(d),$async$JY)
case 17:e=a6
J.bU(e,f)
x=18
return A.b(B.HN(d,e),$async$JY)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$JY,w)},
Xa(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Xa=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.aj5.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a4d(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.aiB(s),$async$Xa)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.T9(u[o]),$async$Xa)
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
v=A.w9(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.I)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.SX.h(0,s)
if(i==null)i=$.HD.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.ti(d,e),$async$Xa)
case 12:i=a0
if(i!=null&&!C.aI.gau(i))$.SX.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.w9(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xa,w)},
hGn(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
if(u.length!==0&&u!==v)return u
x=d.split(".")
if(e==null)w=x.length>1?C.d.gal(x):""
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
ti(d,e){return B.icw(d,e)},
icw(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$ti=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.SX.h(0,f)
if(e==null)e=$.HD.h(0,f)
if(e!=null&&!C.aI.gau(e)){v=e
x=1
break}s=$.aj5.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a4d(s),$async$ti)
case 9:r=a3
if(r!=null&&!C.aI.gau(r)){$.HD.n(0,f,r)
$.SX.n(0,f,r)
B.SD(f,r)
v=r
x=1
break}u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.ad(d)
$.an.$1("[doc share readBytes webFile] "+a1.b+": "+A.v(q))
x=8
break
case 5:x=2
break
case 8:case 4:x=10
return A.b(B.aiB(f),$async$ti)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.aez(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.T9(g[l]),$async$ti)
case 16:k=a3
if(k!=null&&!C.aI.gau(k))n.K(0,k)
case 14:g.length===m||(0,A.I)(g),++l
x=13
break
case 15:r=n.a9s()
if(!C.aI.gau(r)){$.HD.n(0,f,r)
$.SX.n(0,f,r)
v=r
x=1
break}$.an.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aSu(f),$async$ti)
case 17:j=a3
if(j!=null&&!C.aI.gau(j)){$.SX.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.Xa(a0,a1,0,g),$async$ti)
case 20:i=a3
if(i!=null&&!C.aI.gau(i)){h=new Uint8Array(A.cd(i))
$.HD.n(0,f,h)
$.SX.n(0,f,h)
B.SD(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ti,w)},
icz(d){var x,w,v=$.aj5.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
icA(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i6([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
icx(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
asO(d,e,f,g,h){return B.icy(d,e,f,g,h)},
icy(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$asO=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.aj5.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a4d(s),$async$asO)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.ti(g,e),$async$asO)
case 11:p=j
if(p==null||p.length===0){v=!1
x=1
break}r=p
case 8:f.$2(J.ab(r)/2|0,J.ab(r))
n=$.eZ().b
n===$&&A.d()
n=n.at
n===$&&A.d()
x=12
return A.b(n.ik(d).yu(h,r,new A.F8(!0,e.c)),$async$asO)
case 12:f.$2(J.ab(r),J.ab(r))
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ad(l)
$.an.$1("[doc share upload web] "+e.b+": "+A.v(o))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$asO,w)},
hGp(d,e,f,g,h){var x,w,v,u,t=$.hGo
$.hGo=t+1
x=Date.now()
w=""+1000*x+"_"+C.cX.aw(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.cip.n(0,t,new B.bBs(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.aez(u)))
return t},
hoJ(d){var x=0,w=A.j(y.H)
var $async$hoJ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hoJ,w)},
JZ(d,e){var $async$JZ=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.aj5.h(0,h)
f=0
x=g!=null?3:4
break
case 3:r=g.size
r.toString
q=C.n.S(r)
p=0
case 5:if(!(p<q)){x=7
break}o=p+1048576
x=8
return A.qV(B.Xa(d,e,p,o<q?o:q),$async$JZ,w)
case 8:n=a1
x=n!=null&&!C.aI.gau(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qV(A.H9(n),$async$JZ,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qV(B.aiB("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$JZ,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qV(B.T9(h[l]),$async$JZ,w)
case 18:k=a1
x=k!=null&&!C.aI.gau(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qV(A.H9(k),$async$JZ,w)
case 21:case 20:case 16:h.length===r||(0,A.I)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qV(B.ti(d,e),$async$JZ,w)
case 22:j=a1
x=j!=null&&!C.aI.gau(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qV(A.H9(A.w9(j,p,o<i?o:i)),$async$JZ,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qV(null,0,w)
case 2:return A.qV(t.at(-1),1,w)}})
var x=0,w=A.hPQ($async$JZ,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hS2(w)},
b41(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b41=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.cip.h(0,d)
if(t==null||J.ch(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a7J(),$async$b41)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b41,w)},
X9(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$X9=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cip.X(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a7J(),$async$X9)
case 3:u=r.w
if(u.length===0||r.z<=0){$.an.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.aiH(r.c,u,r.z),$async$X9)
case 4:t=new B.jX(r.b,r.d,r.e,r.z,new A.W(Date.now(),0,!1).aa().ag(),r.f,r.r,B.b4_(),null)
u=r.a
x=5
return A.b(B.BG(u),$async$X9)
case 5:s=f
J.bU(s,t)
x=6
return A.b(B.HN(u,s),$async$X9)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$X9,w)},
a9F(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a9F=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cip.X(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.ajM(u[s]),$async$a9F)
case 6:case 4:u.length===t||(0,A.I)(u),++s
x=3
break
case 5:r.x.a7(0)
case 1:return A.h(v,w)}})
return A.i($async$a9F,w)},
cir(d,e,f){var x=0,w=A.j(y.H)
var $async$cir=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bGF(d,e,f),$async$cir)
case 2:return A.h(null,w)}})
return A.i($async$cir,w)},
cis(d,e,f){var x=0,w=A.j(y.H)
var $async$cis=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bGG(d,e,f),$async$cis)
case 2:return A.h(null,w)}})
return A.i($async$cis,w)},
FT(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FT=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.BG(d),$async$FT)
case 2:p=g
J.mJ(p,new B.ciq(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.HD.X(0,v)
$.aj5.X(0,e)
x=3
return A.b(B.aiB(v),$async$FT)
case 3:u=g
$.fBD.X(0,v)
x=4
return A.b(A.aB(),$async$FT)
case 4:t=g
x=5
return A.b(t.X(0,v),$async$FT)
case 5:x=6
return A.b(t.X(0,v+"_manifest"),$async$FT)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.ajM(s[q]),$async$FT)
case 12:case 10:s.length===r||(0,A.I)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.ajM(v),$async$FT)
case 13:x=14
return A.b(B.HN(d,p),$async$FT)
case 14:return A.h(null,w)}})
return A.i($async$FT,w)},
b40(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b40=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ti(d,e),$async$b40)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.fCF(t,A.aD(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b40,w)},
BG(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$BG=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$BG)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.aX(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.R.aM(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b8(u,new B.fMA(),y.U)
r=A.B(r,r.$ti.k("aj.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$BG,w)},
HN(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$HN=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$HN)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b8(e,new B.fR6(),y.P)
t=A.B(t,t.$ti.k("aj.E"))
x=3
return A.b(v.az("String","ngmy_doc_share_index_v1_"+u,C.R.ar(t,null)),$async$HN)
case 3:return A.h(null,w)}})
return A.i($async$HN,w)},
bGF(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bGF=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.BG(d),$async$bGF)
case 3:u=h
t=J.cK(u)
s=t.bl(u,new B.fKH(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aIX(f))
x=4
return A.b(B.HN(d,u),$async$bGF)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bGF,w)},
bGG(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bGG=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.BG(d),$async$bGG)
case 3:u=h
t=J.cK(u)
s=t.bl(u,new B.fKI(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cUM(f))
x=4
return A.b(B.HN(d,u),$async$bGG)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bGG,w)},
aeD:function aeD(d){this.a=d},
fGC:function fGC(){},
fMx:function fMx(d,e){this.a=d
this.b=e},
fMy:function fMy(d){this.a=d},
fMz:function fMz(){},
ciq:function ciq(d){this.a=d},
bBs:function bBs(d,e,f,g,h,i,j,k,l){var _=this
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
fMA:function fMA(){},
fR6:function fR6(){},
fKH:function fKH(d){this.a=d},
fKI:function fKI(d){this.a=d},
a9G(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a9G=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aR(d,new B.civ())?3:4
break
case 3:x=5
return A.b(B.b42(d,e),$async$a9G)
case 5:u=g
if(u!=null){t=u.c
B.P4(d,u.b,e,t)}v=u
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
return A.b(B.b3Y(s),$async$a9G)
case 10:case 9:if(g){v=new A.RY(1,D.Vp,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.Xb(d,e),$async$a9G)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.Xg(!0,!0,d,e),$async$a9G)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.P4(d,D.Bd,e,t)
v=new A.RY(p,D.Bd,t)
x=1
break}v=B.ciu(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9G,w)},
Xb(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$Xb=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a9I(null,d,e),$async$Xb)
case 3:p=g
try{u=C.R.aM(0,p,null)
t=y.f.b(u)?J.t(u,"files"):null
if(!y.j.b(t)||J.ch(t)){v=null
x=1
break}}catch(o){v=null
x=1
break}if(J.ab(p)>25165824){v=null
x=1
break}x=4
return A.b(B.b3X(p,d.length,e),$async$Xb)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cis(e,C.d.gH(d).a,r.b),$async$Xb)
case 7:case 6:q=r.a
x=8
return A.b(B.P4(d,D.Vp,e,q),$async$Xb)
case 8:v=new A.RY(d.length,D.Vp,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xb,w)},
Xc(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$Xc=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.Y(d.c,"video/")||d.n4(D.nw)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a9H(d,e),$async$Xc)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.cin(s,d,e,t),$async$Xc)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b3Y(t),$async$Xc)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.ti(e,d),$async$Xc)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.Xb(A.a([d],y.r),e),$async$Xc)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xc,w)},
Xe(){var x=0,w=A.j(y.H)
var $async$Xe=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.hoC(),$async$Xe)
case 2:x=3
return A.b(B.aVk(),$async$Xe)
case 3:return A.h(null,w)}})
return A.i($async$Xe,w)},
a9H(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a9H=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b4_()
x=3
return A.b(B.cir(e,d.a,u),$async$a9H)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9H,w)},
P4(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$P4=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.Vp&&C.a.Y(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aV(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a9H(p,f),$async$P4)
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
return A.b(B.cim(o,p,u,f),$async$P4)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.cin(o,p,f,t),$async$P4)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.cil(o,u,p,f),$async$P4)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.I)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$P4,w)},
b42(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b42=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cit(e,d),$async$b42)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.Xg(!1,!0,d,e),$async$b42)
case 4:u=g
if(u!=null){t=u.b
v=new A.RY(u.a,D.Bd,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b42,w)},
cit(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cit=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.Xa(d,s,0,1),$async$cit)
case 6:r=g
if(r==null||r.length===0){v=!1
x=1
break}case 4:e.length===u||(0,A.I)(e),++t
x=3
break
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cit,w)},
ciu(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$ciu=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a9I(null,d,e),$async$ciu)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.hGm(u)
if(t.length>800){v=null
x=1
break}v=new A.RY(d.length,D.e7e,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ciu,w)},
asP(d,e,f){return B.icD(d,e,f)},
icD(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$asP=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.de(g,"\ufeff"))g=J.n1(g,1)
x=B.hoH(g)?3:4
break
case 3:x=5
return A.b(B.cio(g),$async$asP)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.de(g,"NGMYDOCSYNC4|")){s=C.a.i(J.n1(g,13))
try{k=B.FU(d,a0,s)
v=k
x=1
break}catch(a1){r=A.ad(a1)
$.an.$1("[doc share video cloud import] "+A.v(r))
v=null
x=1
break}}x=J.de(g,"NGMYDOCSYNC1|")?6:7
break
case 6:q=C.a.i(J.n1(g,13))
u=9
x=12
return A.b(B.b3W(q),$async$asP)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.Xd(p,a0)
v=k
x=1
break
u=2
x=11
break
case 9:u=8
f=t.pop()
o=A.ad(f)
$.an.$1("[doc share cloud qr] "+A.v(o))
v=null
x=1
break
x=11
break
case 8:x=2
break
case 11:case 7:if(J.de(g,"NGMYDOCSYNC0|"))try{n=B.hoG(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.Xd(n,a0)
v=k
x=1
break}catch(a1){m=A.ad(a1)
$.an.$1("[doc share inline qr] "+A.v(m))
v=null
x=1
break}if(J.de(g,"N2|")){v=B.K_(C.a.i(J.n1(g,3)),d,a0)
x=1
break}if(J.de(g,"NGMYDOCSYNC2|")){v=B.K_(C.a.i(J.n1(g,13)),d,a0)
x=1
break}i=A.ag("https?://\\S+",!0,!1,!1,!1).cI(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c3(k,"/"))h=C.a.av(k,0,k.length-1)
else h=k
v=B.K_(h,d,a0)
x=1
break}if(J.ex(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.Xd(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$asP,w)},
K_(d,e,f){return B.icB(d,e,f)},
icB(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$K_=A.e(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:g=C.a.i(a0)
f=A.ag("/+$",!0,!1,!1,!1)
e=A.aD(g,f,"")
if(C.a.Y(e,"N2|"))e=C.a.i(C.a.aV(e,3))
if(C.a.Y(e,"NGMYDOCSYNC2|"))e=C.a.i(C.a.aV(e,13))
if(!C.a.Y(e,"http://")&&!C.a.Y(e,"https://"))e="http://"+e
if(C.a.c3(e,"manifest.json")){g=C.a.av(e,0,e.length-13)
f=A.ag("/+$",!0,!1,!1,!1)
j=A.aD(g,f,"")}else j=e
s=j
r=A.cI(A.v(s)+"/manifest.json",0,null)
q=A.cI(A.v(s)+"/bundle.json",0,null)
u=4
x=7
return A.b(B.b3O(r),$async$K_)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b3O(A.cI(s,0,null)),$async$K_)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ch(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.k(g==null?"":g)
x=11
return A.b(B.ci0(o,r,a1,n,a2),$async$K_)
case 11:m=a4
x=J.ch(m)?12:13
break
case 12:x=14
return A.b(B.ci_(q),$async$K_)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.Xd(l,a2),$async$K_)
case 17:i=a4
m=i==null?A.a([],y.r):i
case 16:case 13:g=J.ch(m)?null:m
v=g
x=1
break
u=2
x=6
break
case 4:u=3
d=t.pop()
k=A.ad(d)
$.an.$1("[doc share lan import] "+A.v(k))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$K_,w)},
a9I(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a9I=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aL(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gO(u)
x=5
return A.b(B.ti(f,r),$async$a9I)
case 5:q=h
if(q==null||q.length===0){x=3
break}p.push(A.J(["name",r.b,"mime",r.c,"sizeBytes",r.d,"data",C.cS.gcq().aN(q)],t,s))
x=3
break
case 4:u=A.S(t,y.C)
u.n(0,"marker","ngmyDocShareBundle")
u.n(0,"version",1)
u.n(0,"ownerEmail",C.a.i(f.toLowerCase()))
u.n(0,"exportedAt",new A.W(Date.now(),0,!1).aa().ag())
if(d!=null&&d.length!==0)u.n(0,"deliveryVia",d)
u.n(0,"files",p)
v=C.R.ar(u,null)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9I,w)},
Xd(d,e){return B.icC(d,e)},
icC(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Xd=A.e(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:u=4
s=C.R.aM(0,a2,null)
f=y.f
if(!f.b(s)){v=null
x=1
break}e=J.t(s,"marker")
if(J.k(e==null?"":e)!=="ngmyDocShareBundle"){v=null
x=1
break}r=J.t(s,"files")
if(!y.j.b(r)){v=null
x=1
break}e=J.t(s,"ownerEmail")
q=J.k(e==null?"":e)
e=J.t(s,"deliveryVia")
p=J.k(e==null?"":e)
o=J.z(p,"myCode")?"Received via My Code":"Received via QR"
n=A.a([],y.r)
e=J.aL(r)
case 7:if(!e.A()){x=8
break}m=e.gO(e)
if(!f.b(m)){x=7
break}d=J.t(m,"name")
l=J.k(d==null?"file":d)
d=J.t(m,"mime")
k=J.k(d==null?"application/octet-stream":d)
d=J.t(m,"data")
j=J.k(d==null?"":d)
if(J.ab(j)===0){x=7
break}i=C.cM.aN(j)
d=J.ab(q)!==0?q:null
x=9
return A.b(B.CL(i,a3,d,k,l,o),$async$Xd)
case 9:h=a5
if(h!=null)J.bU(n,h)
x=7
break
case 8:f=J.ab(n)===0?null:n
v=f
x=1
break
u=2
x=6
break
case 4:u=3
a1=t.pop()
g=A.ad(a1)
$.an.$1("[doc share bundle] "+A.v(g))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Xd,w)},
P3:function P3(d,e){this.a=d
this.b=e},
civ:function civ(){},
a3N(d){var x=A.Q(d).ax.a===C.I,w=x?D.al0:D.ait,v=x?D.amR:C.c,u=x?C.aT:C.a_,t=x?C.bQ:C.ao,s=x?D.ajZ:C.bo
return new A.aKt([w,s,v,u,t,x?C.fC:C.bW])},
hY0(d,e){var x=e?C.v.j(0.72):C.bc
return A.cf(null,x,!0,null,new B.hg0(e),d,null,!0,!0,y.N)},
cia(d,e,f,g,h,i,j,k,l){return new B.X5(e,l,d,f,k,j,g,h,i,null)},
a0B(d,e,f,g,h,i,j){return new B.biQ(g,h,j,e,i,d,f,null)},
hg0:function hg0(d){this.a=d},
a0y:function a0y(d,e){this.c=d
this.a=e},
aDb:function aDb(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
diu:function diu(d){this.a=d},
dis:function dis(d){this.a=d},
dit:function dit(d){this.a=d},
bB3:function bB3(){},
X5:function X5(d,e,f,g,h,i,j,k,l,m){var _=this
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
aHk:function aHk(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
e6N:function e6N(d){this.a=d},
e6a:function e6a(d,e){this.a=d
this.b=e},
e6b:function e6b(d,e){this.a=d
this.b=e},
e5K:function e5K(d,e,f){this.a=d
this.b=e
this.c=f},
e5J:function e5J(d){this.a=d},
e5L:function e5L(d,e){this.a=d
this.b=e},
e5Q:function e5Q(d,e,f){this.a=d
this.b=e
this.c=f},
e5P:function e5P(d){this.a=d},
e6B:function e6B(d,e){this.a=d
this.b=e},
e6C:function e6C(d){this.a=d},
e67:function e67(d,e,f){this.a=d
this.b=e
this.c=f},
e64:function e64(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e5O:function e5O(d){this.a=d},
e6f:function e6f(d){this.a=d},
e6e:function e6e(){},
e5U:function e5U(d){this.a=d},
e6y:function e6y(d,e){this.a=d
this.b=e},
e6z:function e6z(d,e){this.a=d
this.b=e},
e6A:function e6A(d,e){this.a=d
this.b=e},
e65:function e65(d,e){this.a=d
this.b=e},
e66:function e66(d,e){this.a=d
this.b=e},
e6r:function e6r(d,e){this.a=d
this.b=e},
e6n:function e6n(d){this.a=d},
e6m:function e6m(d){this.a=d},
e6o:function e6o(){},
e6p:function e6p(){},
e6q:function e6q(d,e){this.a=d
this.b=e},
e6s:function e6s(){},
e6t:function e6t(d){this.a=d},
e6l:function e6l(d,e){this.a=d
this.b=e},
e6g:function e6g(d){this.a=d},
e6h:function e6h(d){this.a=d},
e6i:function e6i(d){this.a=d},
e6j:function e6j(d){this.a=d},
e6k:function e6k(d){this.a=d},
e5R:function e5R(){},
e5S:function e5S(d){this.a=d},
e5T:function e5T(d,e){this.a=d
this.b=e},
e5N:function e5N(d,e){this.a=d
this.b=e},
e5M:function e5M(d,e,f){this.a=d
this.b=e
this.c=f},
e68:function e68(d){this.a=d},
e69:function e69(d,e,f){this.a=d
this.b=e
this.c=f},
e62:function e62(d,e){this.a=d
this.b=e},
e5Z:function e5Z(d){this.a=d},
e5W:function e5W(d,e,f){this.a=d
this.b=e
this.c=f},
e6_:function e6_(d){this.a=d},
e60:function e60(d){this.a=d},
e61:function e61(){},
e63:function e63(d,e){this.a=d
this.b=e},
e5X:function e5X(d){this.a=d},
e5V:function e5V(d,e,f){this.a=d
this.b=e
this.c=f},
e5Y:function e5Y(){},
e6d:function e6d(d){this.a=d},
e6c:function e6c(d,e){this.a=d
this.b=e},
e6x:function e6x(d,e){this.a=d
this.b=e},
e6u:function e6u(d){this.a=d},
e6v:function e6v(d,e){this.a=d
this.b=e},
e6w:function e6w(d){this.a=d},
e6K:function e6K(d){this.a=d},
e6I:function e6I(d){this.a=d},
e6J:function e6J(d){this.a=d},
e6L:function e6L(){},
e6M:function e6M(d,e){this.a=d
this.b=e},
e6E:function e6E(d,e){this.a=d
this.b=e},
e6F:function e6F(d,e,f){this.a=d
this.b=e
this.c=f},
e6D:function e6D(d,e,f){this.a=d
this.b=e
this.c=f},
e6G:function e6G(d,e){this.a=d
this.b=e},
e6H:function e6H(d,e){this.a=d
this.b=e},
aD8:function aD8(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
biP:function biP(d,e,f){this.c=d
this.d=e
this.a=f},
diq:function diq(){},
dir:function dir(){},
aeX:function aeX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
diO:function diO(){},
diN:function diN(d){this.a=d},
a0A:function a0A(d,e,f){this.c=d
this.d=e
this.a=f},
aDd:function aDd(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
diK:function diK(d){this.a=d},
diL:function diL(d,e,f){this.a=d
this.b=e
this.c=f},
diM:function diM(d,e){this.a=d
this.b=e},
diI:function diI(d,e){this.a=d
this.b=e},
diG:function diG(d){this.a=d},
diE:function diE(d){this.a=d},
diB:function diB(d){this.a=d},
diH:function diH(d){this.a=d},
diD:function diD(d){this.a=d},
diJ:function diJ(d){this.a=d},
diF:function diF(d){this.a=d},
diC:function diC(d){this.a=d},
a0x:function a0x(d,e,f){this.c=d
this.d=e
this.a=f},
aDa:function aDa(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
din:function din(d){this.a=d},
dim:function dim(d,e){this.a=d
this.b=e},
dio:function dio(d){this.a=d},
dil:function dil(d,e){this.a=d
this.b=e},
dip:function dip(d){this.a=d},
dik:function dik(d,e){this.a=d
this.b=e},
dig:function dig(d){this.a=d},
dih:function dih(d){this.a=d},
dii:function dii(d,e){this.a=d
this.b=e},
dij:function dij(d){this.a=d},
Rw:function Rw(d,e,f){this.c=d
this.d=e
this.a=f},
aDg:function aDg(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
dj0:function dj0(d){this.a=d},
dj1:function dj1(d){this.a=d},
dj2:function dj2(d){this.a=d},
dj3:function dj3(d){this.a=d},
dj4:function dj4(d,e){this.a=d
this.b=e},
dj5:function dj5(d){this.a=d},
dj7:function dj7(d){this.a=d},
dj6:function dj6(d){this.a=d},
a0C:function a0C(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aDe:function aDe(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
diX:function diX(d,e){this.a=d
this.b=e},
diY:function diY(d,e){this.a=d
this.b=e},
diP:function diP(d,e,f){this.a=d
this.b=e
this.c=f},
diQ:function diQ(d){this.a=d},
diR:function diR(){},
diW:function diW(){},
diS:function diS(d,e){this.a=d
this.b=e},
diT:function diT(d,e){this.a=d
this.b=e},
diU:function diU(d,e){this.a=d
this.b=e},
diV:function diV(d,e){this.a=d
this.b=e},
aeV:function aeV(d,e){this.c=d
this.a=e},
dif:function dif(d){this.a=d},
a0w:function a0w(d){this.a=d},
aD9:function aD9(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a0D:function a0D(d,e){this.c=d
this.a=e},
aDf:function aDf(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
dj_:function dj_(d){this.a=d},
diZ:function diZ(d){this.a=d},
biQ:function biQ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
icE(){var x,w=$.oh(),v=J.e4(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aw(32)]
return"VT"+C.d.hq(v)},
P5(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$P5=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$P5)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.f9("ngmy_doc_share_video_relay_v1",null,!1,C.bN),$async$P5)
case 8:s=e
if(s==null){v=A.S(y.N,y.z)
x=1
break}r=J.t(s,"relays")
if(y.f.b(r)){p=A.a1(r,y.N,y.z)
v=p
x=1
break}u=2
x=7
break
case 5:u=4
n=t.pop()
q=A.ad(n)
$.an.$1("[doc share video cloud] load: "+A.v(q))
x=7
break
case 4:x=2
break
case 7:v=A.S(y.N,y.z)
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$P5,w)},
a9J(d){return B.icF(d)},
icF(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a9J=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9J)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.i5("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.z),!1,!1,C.d_,null),$async$a9J)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
s=A.ad(q)
$.an.$1("[doc share video cloud] save: "+A.v(s))
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9J,w)},
Xf(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$Xf=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P5(),$async$Xf)
case 3:s=g
r=J.a0(s)
q=r.h(s,d)
if(!y.f.b(q)){x=1
break}u=y.N
t=y.z
t=A.dD(A.a1(q,u,t),u,t)
t.u(0,e)
t.n(0,"updatedAt",new A.W(Date.now(),0,!1).aa().ag())
r.n(s,d,t)
x=4
return A.b(B.a9J(s),$async$Xf)
case 4:case 1:return A.h(v,w)}})
return A.i($async$Xf,w)},
Xg(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$Xg=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.ce(),$async$Xg)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bt(f,!0,y.U)
else{t=A.T(f).k("X<1>")
u=A.B(new A.X(f,new B.cix(),t),t.k("L.E"))}if(u.length===0){v=null
x=1
break}s=B.icE()
t=A.T(u).k("O<1,a9<o,aG>>")
r=A.B(new A.O(u,new B.ciy(s),t),t.k("aj.E"))
x=6
return A.b(B.P5(),$async$Xg)
case 6:q=i
J.aM(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.C))
x=7
return A.b(B.a9J(q),$async$Xg)
case 7:x=8
return A.b(B.a9K(r,u,g,s),$async$Xg)
case 8:v=new A.buS(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xg,w)},
asQ(d){var x=0,w=A.j(y.y),v,u,t
var $async$asQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.P5(),$async$asQ)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asQ,w)},
ciz(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$ciz=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.P5(),$async$ciz)
case 3:s=r.t(f,C.a.i(d))
if(!y.f.b(s)){v=null
x=1
break}u=J.a0(s)
t=u.h(s,"uploadProgress")
if(typeof t=="number"){v=t
x=1
break}v=J.z(u.h(s,"ready"),!0)?1:0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ciz,w)},
a9K(d,e,f,g){return B.icG(d,e,f,g)},
icG(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a9K=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.k(n==null?"":n)
if(J.ab(q)===0){x=8
break}x=10
return A.b(B.asO("media",r,new B.ciw(s,e,g),f,q),$async$a9K)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.Xf(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a9K)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.Xf(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.z)),$async$a9K)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ad(l)
$.an.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.Xf(g,A.J(["ready",!1,"uploading",!1,"error",J.k(o)],y.N,y.z)),$async$a9K)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9K,w)},
FU(d,e,f){return B.icH(d,e,f)},
icH(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FU=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.Y(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.ce(),$async$FU)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.asQ(b3),$async$FU)
case 7:if(c0){x=6
break}x=8
return A.b(A.bN(C.j6,null,g),$async$FU)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.asQ(b3),$async$FU)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.P5(),$async$FU)
case 10:e=c0
g=J.a0(e)
d=g.h(e,b3)
a0=y.f
if(!a0.b(d)){v=null
x=1
break}a1=J.a0(d)
a2=A.aJ(a1.h(d,"usesRemaining"))
a3=a2==null?null:C.h.L(a2)
if(a3==null)a3=0
if(a3<=0){v=null
x=1
break}a4=a1.h(d,"files")
if(!y.j.b(a4)||J.ch(a4)){v=null
x=1
break}a1=a1.h(d,"ownerEmail")
s=J.k(a1==null?"":a1)
a1=J.a0(a4)
r=a1.gI(a4)
q=0
p=A.a([],y.r)
a2=a1.gae(a4),a5=y.N,a6=b6==null
case 11:if(!a2.A()){x=12
break}a7=a2.gO(a2)
if(!a0.b(a7)){x=11
break}a8=J.a0(a7)
a9=a8.h(a7,"name")
o=J.k(a9==null?"video.mp4":a9)
a9=a8.h(a7,"mime")
n=J.k(a9==null?"video/mp4":a9)
a8=a8.h(a7,"storagePath")
m=J.k(a8==null?"":a8)
if(J.ab(m)===0){x=11
break}u=14
a8=$.eZ().b
a8===$&&A.d()
a8=a8.at
a8===$&&A.d()
a9=a8.c
a9===$&&A.d()
b0=A.nX(null,null,a5,a5)
b0.u(0,a8.b)
l=new A.ad8(a8.a,b0,"media",a8.d,a9).Eg(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b3P(k,n,o,s,b7),$async$FU)
case 17:j=c0
if(j!=null){J.bU(p,j);++q
if(!a6)b6.$2(q,r)}u=2
x=16
break
case 14:u=13
b4=t.pop()
i=A.ad(b4)
$.an.$1("[doc share video cloud] download "+A.v(o)+": "+A.v(i))
x=16
break
case 13:x=2
break
case 16:x=11
break
case 12:if(J.ab(p)===0){v=null
x=1
break}b2=a3-1
x=b2<=0?18:20
break
case 18:g.X(e,b3)
g=a1.gae(a4),a1=y.s
case 21:if(!g.A()){x=22
break}a7=g.gO(g)
x=a0.b(a7)?23:24
break
case 23:a2=J.t(a7,"storagePath")
h=J.k(a2==null?"":a2)
x=J.ab(h)!==0?25:26
break
case 25:u=28
a2=$.eZ().b
a2===$&&A.d()
a2=a2.at
a2===$&&A.d()
a6=a2.c
a6===$&&A.d()
a8=A.nX(null,null,a5,a5)
a8.u(0,a2.b)
x=31
return A.b(new A.ad8(a2.a,a8,"media",a2.d,a6).X(0,A.a([h],a1)),$async$FU)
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
a0=A.dD(A.a1(d,a5,a0),a5,a0)
a0.n(0,"usesRemaining",b2)
a0.n(0,"lastUsedAt",new A.W(Date.now(),0,!1).aa().ag())
g.n(e,b3,a0)
case 19:x=32
return A.b(B.a9J(e),$async$FU)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FU,w)},
cix:function cix(){},
ciy:function ciy(d){this.a=d},
ciw:function ciw(d,e,f){this.a=d
this.b=e
this.c=f},
aVk(){var x=0,w=A.j(y.H),v,u
var $async$aVk=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.io9=null
v=y.H
u=A.dR(null,v)
x=2
return A.b(u,$async$aVk)
case 2:u=A.dR(null,v)
x=3
return A.b(u,$async$aVk)
case 3:u=$.huq
u=u==null?null:u.bI(0)
x=4
return A.b(y.x.b(u)?u:A.dR(u,v),$async$aVk)
case 4:$.huq=$.ixB=$.ixC=null
return A.h(null,w)}})
return A.i($async$aVk,w)},
fQF(d){var x=0,w=A.j(y.H),v,u
var $async$fQF=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.abN){x=1
break}u=new A.bo($.bH,y.d4)
d.c=new B.fQG(new A.cc(u,y.aY))
x=3
return A.b(u.i6(0,C.hh,new B.fQH()),$async$fQF)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fQF,w)},
ixx(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.ico(x):x},
huw(d){var x=0,w=A.j(y.T),v,u,t
var $async$huw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Y(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aV(t,13))
if(C.a.Y(u,"WR")){v=B.asS(u)
x=1
break}v=B.hoG(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$huw,w)},
huv(d){var x=0,w=A.j(y.T),v,u,t
var $async$huv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Y(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aV(t,14))
if(C.a.Y(u,"WR")){v=B.asT(u)
x=1
break}v=B.hoG(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$huv,w)},
hbl(d){var x=0,w=A.j(y.T),v
var $async$hbl=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.asT(d),$async$hbl)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hbl,w)},
bHD(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bHD=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.huv(d),$async$bHD)
case 3:q=f
if(q==null){x=1
break}t=C.R.aM(0,q,null)
if(!y.f.b(t)){x=1
break}s=J.a0(t)
r=s.h(t,"s")
s=r==null?s.h(t,"sdp"):r
u=J.k(s==null?"":s)
J.ab(u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bHD,w)},
fDC(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$fDC=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.X9(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.CL(d.a9s(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fDC,w)},
HO(d,e,f){return B.iA5(d,e,f)},
iA5(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$HO=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.huw(a1),$async$HO)
case 3:e=a4
if(e==null){v=null
x=1
break}u=C.R.aM(0,e,null)
if(!y.f.b(u)){v=null
x=1
break}t=J.a0(u)
s=t.h(u,"s")
if(s==null)s=t.h(u,"sdp")
r=J.k(s==null?"":s)
q=t.h(u,"f")
if(q==null)q=t.h(u,"manifest")
if(r.length===0||!y.j.b(q)){v=null
x=1
break}p=J.ab(q)
o=C.a.i(a1)
if(C.a.Y(o,"NGMYDOCSYNC3|")){n=C.a.i(C.a.aV(o,13))
m=C.a.Y(n,"WR")?n:null}else m=null
d=$
x=4
return A.b($.i_2().aJf(D.dQ9,null),$async$HO)
case 4:l=d.huq=a4
f.a="file"
f.b="application/octet-stream"
k=new A.aez(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bo($.bH,y.b1)
l.y=new B.fRj(f,k,new B.fRk(f,a2,k,j,a0,p),a2,j,a0,p,new A.cc(t,y.ch))
x=5
return A.b(l.aaP(0,new B.Zw(r,"offer")),$async$HO)
case 5:d=l
x=7
return A.b(l.aoL(0),$async$HO)
case 7:x=6
return A.b(d.aaH(0,a4),$async$HO)
case 6:x=8
return A.b(B.fQF(l),$async$HO)
case 8:x=9
return A.b(l.ata(),$async$HO)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.ixx(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.R.ar(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.asU(m,h),$async$HO)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.hGm(h)
case 11:v=new A.bu5(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$HO,w)},
fQG:function fQG(d){this.a=d},
fQH:function fQH(){},
fRk:function fRk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fRj:function fRj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fRi:function fRi(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
iCa(d){switch(d){case"new":return D.eSs
case"checking":return D.eSt
case"connected":return D.eSv
case"completed":return D.eSu
case"failed":return D.eSx
case"disconnected":return D.eSy
case"closed":return D.aUE
case"count":return D.eSw}return D.aUE},
iCb(d){switch(d){case"new":return D.aUF
case"gathering":return D.eSz
case"complete":return D.abN}return D.aUF},
iNt(d){switch(d){case"stable":return D.eSA
case"have-local-offer":return D.eSB
case"have-local-pranswer":return D.eSD
case"have-remote-offer":return D.eSC
case"have-remote-pranswer":return D.eSE
case"closed":return D.aUL}return D.aUL},
iLu(d){switch(d){case"new":return D.aUI
case"connecting":return D.aUJ
case"connected":return D.aUK
case"closed":return D.abO
case"disconnected":return D.aUH
case"failed":return D.aUG}return D.abO},
ac5:function ac5(d,e){this.a=d
this.b=e},
Qf:function Qf(d,e){this.a=d
this.b=e},
Zv:function Zv(d,e){this.a=d
this.b=e},
Qe:function Qe(d,e){this.a=d
this.b=e},
Go:function Go(d,e){this.a=d
this.b=e},
cwH:function cwH(){},
hqz(d){var x=new B.Gn()
x.a=d
x.b=!0
return x},
Gn:function Gn(){this.b=this.a=$},
ac4:function ac4(){},
axq:function axq(){},
Zw:function Zw(d,e){this.a=d
this.b=e},
hoC(){var x=0,w=A.j(y.H)
var $async$hoC=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hoC,w)},
hoF(d,e,f){var x=0,w=A.j(y.T),v
var $async$hoF=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.Y(e.c,"video/")||e.n4(D.nw))){v=null
x=1
break}v=B.hbC(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hoF,w)},
hGm(d){var x,w=F.ahU.a7s(C.e5.aN(d),null)
if(w.length===0){x=C.e5.aN(d)
return C.cS.gcq().aN(x)}return C.cS.gcq().aN(w)},
icn(d){var x,w,v=C.cM.aN(d)
try{x=C.cd.cH(0,F.ahT.bjG(v,!1))
return x}catch(w){x=C.cd.cH(0,v)
return x}},
hoG(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.Y(t,s))return B.icn(C.a.aV(t,s.length))
w=e+"|"
if(C.a.Y(t,w)){x=C.a.aV(t,w.length)
try{v=C.cd.cH(0,C.cM.aN(x))
return v}catch(u){return x}}return null},
ico(d){var x,w,v,u,t,s=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0,u=0;u<w;++u){t=C.a.i(x[u])
if(t.length===0)continue
if(C.a.Y(t,"a=extmap"))continue
if(C.a.Y(t,"a=ssrc"))continue
if(C.a.Y(t,"a=msid"))continue
if(C.a.Y(t,"a=rtcp"))continue
if(C.a.Y(t,"a=rtpmap"))continue
if(C.a.Y(t,"a=fmtp"))continue
if(C.a.Y(t,"a=rtcp-fb"))continue
if(C.a.Y(t,"a=mid:"))continue
if(C.a.Y(t,"a=group:"))continue
if(C.a.Y(t,"a=setup:"))continue
if(C.a.Y(t,"a=ice-options:"))continue
if(C.a.Y(t,"a=candidate")){if(v>=2)continue;++v}s.push(t)}return C.d.aJ(s,"\n")},
icp(){var x,w=$.oh(),v=J.e4(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aw(32)]
return"DS"+C.d.hq(v)},
b3V(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b3V=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.ab(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.f9("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bN),$async$b3V)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ad(o)
$.an.$1("[doc share qr stash] load "+A.v(p)+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b3V,w)},
cif(d,e){return B.icq(d,e)},
icq(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$cif=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.ab(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.i5("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d_,null),$async$cif)
case 7:r=g
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ad(o)
$.an.$1("[doc share qr stash] save "+A.v(p)+": "+A.v(s))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cif,w)},
b3Y(d){var x=0,w=A.j(y.y),v,u,t
var $async$b3Y=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b3V(d),$async$b3Y)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.k(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3Y,w)},
b3X(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b3X=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.icp()
r=C.a.i(f)
t=C.e5.aN(s)
x=3
return A.b(B.cif(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cS.gcq().aN(t),"usesRemaining",999999,"createdAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.z)),$async$b3X)
case 3:if(!h){v=null
x=1
break}v=new A.a2J("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3X,w)},
b3W(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b3W=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.ab(o)===0){v=null
x=1
break}x=3
return A.b(B.b3V(o),$async$b3W)
case 3:r=f
if(r==null){v=null
x=1
break}q=J.t(r,"payload")
u=J.k(q==null?"":q)
if(J.ab(u)===0){v=null
x=1
break}try{t=C.cd.cH(0,C.cM.aN(u))
if(J.j0(t).length===0){v=null
x=1
break}v=t
x=1
break}catch(n){s=A.ad(n)
$.an.$1("[doc share qr stash] decode "+A.v(o)+": "+A.v(s))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$b3W,w)},
cig(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$cig=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.ab(q)===0){x=1
break}u=4
x=7
return A.b(O.bIC("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d_),$async$cig)
case 7:u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ad(p)
$.an.$1("[doc share qr stash] delete "+A.v(q)+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cig,w)},
b3Z(d){var x=0,w=A.j(y.h),v,u,t
var $async$b3Z=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.JW(),$async$b3Z)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a1(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3Z,w)},
asL(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$asL=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asL)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.aX(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b3Z(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asL,w)},
asJ(d,e){var x=0,w=A.j(y.H)
var $async$asJ=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asJ)
case 3:x=2
return A.b(g.az("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$asJ)
case 2:return A.h(null,w)}})
return A.i($async$asJ,w)},
a9B(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a9B=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9B)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.JW(),$async$a9B)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dw(s)
if(q.am(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.C))
x=5
return A.b(A.a9A(s),$async$a9B)
case 5:x=6
return A.b(B.asJ(f,u),$async$a9B)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9B,w)},
a9C(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a9C=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9C)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.JW(),$async$a9C)
case 4:u=j
t=C.a.i(d.toLowerCase())
s=J.a0(u)
r=s.h(u,t)
if(!y.f.b(r)){v=!1
x=1
break}q=J.t(r,"ownerEmail")
if(C.a.i(J.k(q==null?"":q).toLowerCase())!==C.a.i(g.toLowerCase())){v=!1
x=1
break}p=A.a1(r,y.N,y.z)
q=C.a.i(f)
if(q.length!==0){p.n(0,"schoolName",q)
p.n(0,"organizationName",q)}if(h!=null&&C.a.i(h).length>=4)p.n(0,"password",C.a.i(h))
x=e!=null&&C.a.i(e).length!==0?5:7
break
case 5:o=C.a.i(e.toLowerCase())
if(o!==t&&s.am(u,o)){v=!1
x=1
break}q=C.a.i(e)
p.n(0,"loginCode",q)
s.X(u,t)
s.n(u,o,p)
x=8
return A.b(B.asJ(g,q),$async$a9C)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a9A(u),$async$a9C)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9C,w)},
a9D(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a9D=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9D)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.JW(),$async$a9D)
case 4:u=o.t(i,C.a.i(e.toLowerCase()))
if(!y.f.b(u)){v=!1
x=1
break}t=J.a0(u)
if(!J.z(t.h(u,"active"),!0)){v=!1
x=1
break}s=t.h(u,"password")
if(J.k(s==null?"":s)!==C.a.i(g)){v=!1
x=1
break}s=t.h(u,"ownerEmail")
s=B.b3S(d,J.k(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a9D)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.az("String","ngmy_doc_share_school_session_"+s,C.R.ar(A.J(["loginCode",q,"schoolName",J.k(t==null?"Organization":t),"loginAt",new A.W(Date.now(),0,!1).aa().ag()],p,p),null)),$async$a9D)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9D,w)},
cih(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cih=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.ab(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$cih)
case 7:s=f
p=A.v(n)
r=A.aX(J.t(s.a,"ngmy_doc_share_school_session_"+p))
if(r==null||r.length===0){v=null
x=1
break}q=C.R.aM(0,r,null)
if(!y.f.b(q)){v=null
x=1
break}p=A.a1(q,y.N,y.z)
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
return A.i($async$cih,w)},
JX(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$JX=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cih(d),$async$JX)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.k(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b3Z(t),$async$JX)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.asK(d),$async$JX)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b3S(e,J.k(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.asK(d),$async$JX)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JX,w)},
asK(d){var x=0,w=A.j(y.H)
var $async$asK=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asK)
case 3:x=2
return A.b(f.X(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$asK)
case 2:return A.h(null,w)}})
return A.i($async$asK,w)},
b4_(){var x,w=$.oh(),v=J.e4(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aw(32)]
return C.d.hq(v)},
a9E(d){var x=C.a.i(d),w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aD(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hoH(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.ag("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.ag("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
cik(d){return B.ics(d)},
ics(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$cik=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a9E(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.f9("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bN),$async$cik)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ad(o)
$.an.$1("[doc share short code] load "+d+": "+A.v(s))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cik,w)},
asN(d,e){return B.ict(d,e)},
ict(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$asN=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a9E(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.i5("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d_,null),$async$asN)
case 7:r=g
v=r
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.ad(o)
$.an.$1("[doc share short code] save "+d+": "+A.v(s))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$asN,w)},
cim(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cim=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9E(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.asN(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.z)),$async$cim)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cim,w)},
cil(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cil=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9E(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.asN(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.z)),$async$cil)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cil,w)},
cin(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$cin=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9E(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.asN(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cin,w)},
cio(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$cio=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hoH(d)){v=null
x=1
break}x=3
return A.b(B.cik(d),$async$cio)
case 3:u=f
if(u==null){v=null
x=1
break}t=J.a0(u)
s=t.h(u,"lanPayload")
r=C.a.i(J.k(s==null?"":s))
if(r.length!==0){v=r
x=1
break}s=t.h(u,"inlinePayload")
q=C.a.i(J.k(s==null?"":s))
if(q.length!==0){v=q
x=1
break}t=t.h(u,"stashToken")
p=C.a.i(J.k(t==null?"":t))
if(p.length===0){v=null
x=1
break}v="NGMYDOCSYNC1|"+p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cio,w)},
a9L(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a9L=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9L)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.f9("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bN),$async$a9L)
case 8:s=e
if(s==null){v=A.S(y.N,y.z)
x=1
break}r=J.t(s,"signals")
if(y.f.b(r)){p=A.a1(r,y.N,y.z)
v=p
x=1
break}u=2
x=7
break
case 5:u=4
n=t.pop()
q=A.ad(n)
$.an.$1("[doc share webrtc stash] load: "+A.v(q))
x=7
break
case 4:x=2
break
case 7:v=A.S(y.N,y.z)
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9L,w)},
asR(d){return B.icI(d)},
icI(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$asR=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$asR)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.i5("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.W(Date.now(),0,!1).aa().ag()],y.N,y.z),!1,!1,C.d_,null),$async$asR)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
s=A.ad(q)
$.an.$1("[doc share webrtc stash] save: "+A.v(s))
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$asR,w)},
asS(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$asS=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.ab(j)===0||!J.de(j,"WR")){v=null
x=1
break}x=3
return A.b(A.ce(),$async$asS)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a9L(),$async$asS)
case 4:s=f
r=J.t(s,j)
if(!y.f.b(r)){v=null
x=1
break}m=J.t(r,"offer")
q=J.k(m==null?"":m)
if(J.ab(q)===0){v=null
x=1
break}u=6
p=C.cd.cH(0,C.cM.aN(q))
if(J.j0(p).length===0){v=null
x=1
break}m=y.N
l=y.z
o=A.dD(A.a1(r,m,l),m,l)
J.aM(o,"offerConsumedAt",new A.W(Date.now(),0,!1).aa().ag())
J.aM(s,j,o)
x=9
return A.b(B.asR(s),$async$asS)
case 9:v=p
x=1
break
u=2
x=8
break
case 6:u=5
i=t.pop()
n=A.ad(i)
$.an.$1("[doc share webrtc stash] offer decode: "+A.v(n))
v=null
x=1
break
x=8
break
case 5:x=2
break
case 8:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$asS,w)},
asU(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$asU=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.ce(),$async$asU)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a9L(),$async$asU)
case 4:u=g
t=J.a0(u)
s=t.h(u,p)
if(!y.f.b(s)){v=!1
x=1
break}r=y.N
q=y.z
q=A.dD(A.a1(s,r,q),r,q)
r=C.e5.aN(C.a.i(e))
q.n(0,"answer",C.cS.gcq().aN(r))
q.n(0,"answerAt",new A.W(Date.now(),0,!1).aa().ag())
t.n(u,p,q)
x=5
return A.b(B.asR(u),$async$asU)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asU,w)},
asT(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$asT=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.ce(),$async$asT)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a9L(),$async$asT)
case 4:s=o.t(f,p)
if(!y.f.b(s)){v=null
x=1
break}r=J.t(s,"answer")
u=J.k(r==null?"":r)
if(J.ab(u)===0){v=null
x=1
break}try{r=C.cd.cH(0,C.cM.aN(u))
v=r
x=1
break}catch(n){t=A.ad(n)
$.an.$1("[doc share webrtc stash] answer decode: "+A.v(t))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$asT,w)},
arH(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$arH=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aS.bp$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbh()
if(!(p instanceof A.oE)){v=null
x=1
break}x=3
return A.b(p.lL(e),$async$arH)
case 3:r=g
u=4
x=7
return A.b(r.hu(C.hs),$async$arH)
case 7:q=g
o=q
o=o==null?null:J.eV(J.tO(o))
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
return A.i($async$arH,w)},
iJu(d,e){var x,w,v=J.e4(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b1(C.n.v(w),5,"0")
return v},
h9u(d){return B.iJw(d)},
iJw(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$h9u=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.eZ().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.ik("media").MN(d,3600),$async$h9u)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ad(p)
$.an.$1("[supabase signed url] "+d+": "+A.v(s))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$h9u,w)},
Ee(d,e,f,g,h,i){var x=null
return B.iJt(d,e,f,g,h,i)},
iJt(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Ee=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.hGp(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hoJ(r),$async$Ee)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.h9u(o),$async$Ee)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a9F(r),$async$Ee)
case 14:v=null
x=1
break
case 13:e=$.bH.h(0,C.aYs)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.Ix(A.a([],g))
x=15
return A.b(d.fk(0,A.ayf("GET",A.cI(n,0,null))).d5(0,C.HS),$async$Ee)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a9F(r),$async$Ee)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.LQ(d)
u=19
case 22:x=24
return A.b(d.A(),$async$Ee)
case 24:if(!b2){x=23
break}k=d.gO(0)
q+=J.ab(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b41(r,k),$async$Ee)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a2(0),$async$Ee)
case 26:x=s.pop()
break
case 21:case 9:b0.length===i||(0,A.I)(b0),++f
x=8
break
case 10:i=B.X9(r)
v=i
x=1
break
u=2
x=7
break
case 5:u=4
a4=t.pop()
j=A.ad(a4)
$.an.$1("[supabase multipart download] "+a6+": "+A.v(j))
x=27
return A.b(B.a9F(r),$async$Ee)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Ee,w)},
aUZ(d){return B.iJv(d)},
iJv(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aUZ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.eZ().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.ik("media").X(0,d),$async$aUZ)
case 7:u=2
x=6
break
case 4:u=3
p=t.pop()
s=A.ad(p)
$.an.$1("[supabase remove paths]: "+A.v(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aUZ,w)}},D,Y,N,Z,A_
J=c[1]
A=c[0]
C=c[2]
O=c[67]
I=c[100]
P=c[314]
Q=c[53]
F=c[307]
K=c[187]
G=c[69]
R=c[272]
S=c[273]
E=c[264]
H=c[102]
T=c[238]
U=c[72]
V=c[188]
W=c[270]
L=c[252]
X=c[299]
M=c[315]
B=a.updateHolder(c[27],B)
D=c[313]
Y=c[237]
N=c[246]
Z=c[78]
A_=c[87]
B.cwI.prototype={
aJf(d,e){return this.cWk(d,e)},
cWk(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aJf=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dD(r,s,t)
t.u(0,d)
u=new q(A.kE(A.cz(t)))
t=J.k(u)
v=B.ihy(C.cS.gcq().aN(new A.d1(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aJf,w)}}
B.b9d.prototype={
bGc(d){var x=this,w=x.w
w.onclose=A.hL(new B.cwD(x))
w.onopen=A.hL(new B.cwE(x))
w.onmessage=A.hL(new B.cwF(x))
w.onbufferedamountlow=A.hL(new B.cwG(x))},
gd7(d){return this.x},
al_(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$al_=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.Gn()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hqz(J.eV(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.el(d.arrayBuffer(),y.af),$async$al_)
case 8:v=t.hqz(s.aqQ(f,0,null))
x=1
break
case 7:case 4:v=B.hqz(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$al_,w)}}
B.b9e.prototype={
bGd(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hL(new B.cwJ(x)))
w.addEventListener("icecandidate",A.hL(new B.cwK(x)))
w.addEventListener("iceconnectionstatechange",A.hL(new B.cwL(x)))
w.onicegatheringstatechange=A.hL(new B.cwM(x))
w.addEventListener("signalingstatechange",A.hL(new B.cwN(x)))
if(!$.hyS())w.addEventListener("connectionstatechange",A.hL(new B.cwO(x)))
w.addEventListener("negotiationneeded",A.hL(new B.cwP(x)))
w.addEventListener("track",A.hL(new B.cwQ(x)))},
aoL(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$aoL=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.el(s.createAnswer(A.kE(A.cz(A.S(y.N,y.z)))),y.aQ),$async$aoL)
case 3:t=f
v=new B.Zw(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aoL,w)},
aaH(d,e){return this.bv5(0,e)},
bv5(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$aaH=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.el(s.setLocalDescription({type:u,sdp:t}),y.R),$async$aaH)
case 2:return A.h(null,w)}})
return A.i($async$aaH,w)},
aaP(d,e){return this.bvq(0,e)},
bvq(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$aaP=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.el(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$aaP)
case 2:return A.h(null,w)}})
return A.i($async$aaP,w)},
ata(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$ata=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.Zw(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ata,w)},
bI(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$bI=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.fc(null,y.H)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bI,w)}}
B.aeW.prototype={
a9(){return"_DocShareEntry."+this.b}}
B.a0z.prototype={
R(){return new B.aDc()},
gd8(){return this.c}}
B.aDc.prototype={
Z(){this.a4()
this.aho()},
aho(){var x=0,w=A.j(y.H),v=this,u,t
var $async$aho=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b3T(u.e,u.c),$async$aho)
case 2:t=e
if(v.c!=null)v.l(new B.diy(v,t))
return A.h(null,w)}})
return A.i($async$aho,w)},
Ss(){var x=0,w=A.j(y.H),v,u=this,t
var $async$Ss=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.asG(t.e,t.c,!1),$async$Ss)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.M(y.q).f.U(D.fIF)
x=1
break}x=4
return A.b(B.a9z(u.a.c,"individual"),$async$Ss)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a6(t,!1).a92(A.e5(new B.div(u),!1,null,y.H)),$async$Ss)
case 5:case 1:return A.h(v,w)}})
return A.i($async$Ss,w)},
L3(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$L3=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fOo(o),$async$L3)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a9D(o.e,r,s,q),$async$L3)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.M(y.q).f.U(D.fFE)
x=1
break}x=5
return A.b(B.a9z(u.a.c,"member"),$async$L3)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a6(o,!1).a92(A.e5(new B.dix(u),!1,null,y.H)),$async$L3)
case 6:case 1:return A.h(v,w)}})
return A.i($async$L3,w)},
zt(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$zt=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a9y(t.e,o,t.f,t.r,t.w,s),$async$zt)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a9z(u.a.c,"org_owner"),$async$zt)
case 4:x=5
return A.b(B.asL(u.a.c),$async$zt)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fOT(o),$async$zt)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a9B(s,t,o,q.c),$async$zt)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.M(y.q).f.U(D.fFA)
x=1
break}x=10
return A.b(B.asL(u.a.c),$async$zt)
case 10:o=u.c
if(o==null){x=1
break}o.M(y.q).f.U(A.b2(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a6(o,!1).a92(A.e5(new B.diw(u),!1,null,y.H)),$async$zt)
case 11:case 1:return A.h(v,w)}})
return A.i($async$zt,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.I,q=r?C.o_:C.nj,p=B.hoE(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.dM,y.m).w
w=A.n(28)
v=A.a([new A.ac(0,C.G,C.aB.j(0.35),C.fy,24)],y.V)
u=y.p
v=A.q(s,A.w(A.a([A.q(s,D.h29,C.f,s,s,new A.p(C.c.j(0.2),s,s,A.n(20),s,s,C.m),s,s,s,s,C.hq,s,s,s),C.az,D.hmC,C.T,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.l(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.i,0,C.p),C.f,s,s,new A.p(s,s,s,w,v,D.cg5,C.m),s,s,s,s,C.eA,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lY(new B.diA(),s),C.N,v,C.ee,A.c(w,s,s,s,s,s,s,A.l(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.aj,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.l(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ae)
if(!t.a.x)C.d.u(w,A.a([new B.afp(C.f9,C.aGX,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcoq(),s),C.ae],u))
w.push(new B.afp(C.qd,C.a72,"Team Member","Sign in with your organization access code + password",t.gcpl(),s))
w.push(C.ae)
w.push(new B.afp(C.asE,C.a8L,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcoQ(),s))
return A.c6(s,q,A.bm(!0,A.cb(A.w(w,C.al,s,C.e,C.i,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.ag,!0,!1),s,!1,!1,s,s)}}
B.afp.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.n(22)
q=A.n(22)
x=t.d
w=A.K(C.d.gH(x).j(0.35),C.r,1)
v=A.n(16)
u=y.p
return A.aE(!1,C.a3,!0,s,A.aN(!1,r,!0,A.eK(A.A(A.a([A.q(s,A.V(t.c,C.c,s,s,s,30),C.f,s,s,new A.p(s,s,s,v,s,new A.a7(C.a5,C.a9,C.w,x,s,s),C.m),s,56,s,s,s,s,s,56),C.eD,A.E(A.w(A.a([A.c(t.e,s,s,s,s,s,s,C.lS,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.l(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.i,0,C.p),1),A.V(C.A6,C.d.gH(x).j(0.7),s,s,s,16)],u),C.l,s,C.e,C.i,0,s,s),s,new A.p(p,s,w,q,s,s,C.m),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.ai)}}
B.aFV.prototype={}
B.aJa.prototype={}
B.jX.prototype={
n4(d){var x=this.b,w=C.a.oy(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aV(x,w+1).toLowerCase())},
gatR(){var x=this.d
if(x<1024)return""+x+" B"
if(x<1048576)return C.h.a1(x/1024,1)+" KB"
if(x<1073741824)return C.h.a1(x/1048576,1)+" MB"
return C.h.a1(x/1073741824,2)+" GB"},
ak(){var x,w=this,v=A.S(y.N,y.z)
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
bj8(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jX(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cUM(d){return this.bj8(null,d)},
aIX(d){return this.bj8(d,null)}}
B.X3.prototype={
R(){return new B.aHi(new A.cB(null,y.A))},
gd8(){return this.c}}
B.aHi.prototype={
Z(){this.a4()
this.ahp()},
ahp(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahp=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.CK(u.a.c),$async$ahp)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.e5G(u,t))
case 1:return A.h(v,w)}})
return A.i($async$ahp,w)},
ahq(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$ahq=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.fT(new A.fG(s)),$async$ahq)
case 3:t=u.c
if(t!=null)t.M(y.q).f.U(D.fJA)
case 1:return A.h(v,w)}})
return A.i($async$ahq,w)},
a1m(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a1m=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.arH(s.d,4),$async$a1m)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rK(r,"ngmy_my_code_"+m+".png"),$async$a1m)
case 8:q=e
o=s.c
if(o!=null)o.M(y.q).f.U(A.b2(null,null,null,null,null,C.t,null,A.c(q,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.ad(l)
o=s.c
if(o!=null)o.M(y.q).f.U(A.b2(null,null,null,null,null,C.t,null,A.c("Could not save QR: "+A.v(p),null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a1m,w)},
alr(){var x=0,w=A.j(y.H),v,u=this,t
var $async$alr=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.acI("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$alr)
case 3:case 1:return A.h(v,w)}})
return A.i($async$alr,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.I,n=o?C.o_:C.nj,m=o?C.c:C.a_,l=A.eR(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.l(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.l5
else if(q.e==null)x=A.at(new A.C(C.eA,A.c("Could not create your code. Check internet and try again.",p,p,p,p,p,p,A.l(p,p,m.j(0.7),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),C.K,p,p),p),p,p,p)
else{x=A.c("Share this code or QR so anyone can send documents directly to your Doc Share.",p,p,p,p,p,p,A.l(p,p,m.j(0.65),p,p,p,p,p,p,p,p,14,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),C.K,p,p)
w=C.aB.j(o?0.35:0.12)
w=A.a([w,C.aO.j(o?0.2:0.08)],y.O)
v=A.n(20)
u=A.K(C.aB.j(0.4),C.r,1)
t=A.c("MY CODE",p,p,p,p,p,p,A.l(p,p,m.j(0.55),p,p,p,p,p,p,p,p,11,p,p,C.C,p,p,!0,p,1.2,p,p,p,p,p,p),p,p,p)
s=q.e
s.toString
r=y.p
w=A.q(p,A.w(A.a([t,C.N,A.c(s,p,p,p,p,p,p,A.l(p,p,m,p,p,p,p,p,p,p,L.AM,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.aj,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.l(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.l,p,C.e,C.i,0,C.p),C.f,p,p,new A.p(p,p,u,v,p,new A.a7(C.a5,C.a9,C.w,w,p,p),C.m),p,p,p,p,P.ap6,p,p,1/0)
v=A.n(20)
u=A.a([new A.ac(0,C.G,C.aB.j(0.2),C.dv,24)],y.V)
s=q.e
s.toString
r=A.cb(A.w(A.a([x,C.nC,w,C.lq,new A.dW(A.q(p,A.qA(p,p,!1,B.icj(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.p(C.c,p,p,v,u,p,C.m),p,p,p,p,C.bR,p,p,p),q.d),C.ae,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.l(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lq,A.A(A.a([A.E(A.eo(I.Ei,p,C.XR,q.gcgj(),p),1),C.ar,A.E(A.dg(C.AB,p,C.aec,q.gcgk(),A.bp(C.aB,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.l,p,C.e,C.i,0,p,p),C.T,new A.a4(1/0,p,A.eo(N.a5Q,p,D.hi0,q.gcEH(),p),p)],r),C.l,p,C.e,C.i,0,C.p),C.t,p,C.y,p,p,Z.apI,p,p,C.ah)
x=r}return A.c6(l,n,x,p,!1,!1,p,p)}}
B.X7.prototype={
R(){return new B.aHl(new A.au(C.aw,$.ay()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aHl.prototype={
Z(){var x,w
this.a4()
x=this.a.e
w=B.JV(x==null?"":x)
if(w!=null)this.d.sb_(0,w)},
t(){var x=this.d
x.V$=$.ay()
x.W$=0
this.e.t()
this.a3()},
a1n(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a1n=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.JV(u.d.a.a)
if(t==null){u.l(new B.e6P(u))
x=1
break}u.l(new B.e6Q(u))
s=u.a
r=s.c
x=3
return A.b(B.a9x(s.d,new B.e6R(u),t,r),$async$a1n)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.e6S(u))
if(q){s=u.c
s.toString
A.a6(s,!1).N(!0)}case 1:return A.h(v,w)}})
return A.i($async$a1n,w)},
a4V(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a4V=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ch(r.a.d)){x=1
break}r.l(new B.e6T(r))
u=4
q=J.eF(r.a.d)
x=7
return A.b(B.ti(r.a.c,q),$async$a4V)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.e6U(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.ab(r.a.d)>1?"NGMY Doc Share ("+J.ab(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.akA(p,m,l,j,k),$async$a4V)
case 8:o=e
if(r.c!=null)r.l(new B.e6V(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ad(h)
if(r.c!=null)r.l(new B.e6W(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.e6X(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a4V,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===C.I,i=j?D.al0:D.ait,h=j?D.amR:C.c,g=j?C.aT:C.a_,f=j?C.bQ:C.ao,e=j?D.ajZ:C.bo
i=[i,e,h,g,f,j?C.fC:C.bW]
x=A.Q(d).ax.a===C.I
w=J.ab(l.a.d)
h=i[0]
g=i[3]
g=A.eR(k,k,k,!0,!0,h,k,1,k,k,0,!1,k,!1,g,k,k,k,!0,k,k,k,C.L,k,A.c("Send to their Code",k,k,k,k,k,k,A.l(k,k,g,k,k,k,k,k,k,k,k,k,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,k,k,1,k,!0)
f=i[5]
e=y.O
f=A.ao(k,new A.dp(!0,A.q(k,k,C.f,k,k,new A.p(k,k,k,k,k,new A.bW(C.z,0.5,C.w,k,0,A.a([f.j(x?0.18:0.12),i[5].j(0)],e),k,k),C.a6),k,200,k,k,k,k,k,200),k),k,k,k,-50,-70,k)
v=A.ao(80,new A.dp(!0,A.q(k,k,C.f,k,k,new A.p(k,k,k,k,k,new A.bW(C.z,0.5,C.w,k,0,A.a([C.aB.j(x?0.12:0.08),C.aB.j(0)],e),k,k),C.a6),k,170,k,k,k,k,k,170),k),k,k,-60,k,k,k)
u=i[2]
t=A.n(22)
s=A.K(i[1],C.r,1)
r=y.p
t=A.q(k,A.A(A.a([A.q(k,D.c2V,C.f,k,k,new A.p(k,k,k,A.n(16),k,new A.a7(C.ax,C.aC,C.w,A.a([i[5].j(0.85),C.aB],e),k,k),C.m),k,52,k,k,k,k,k,52),C.eD,A.E(A.w(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.l(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.i,0,C.p),1)],r),C.l,k,C.e,C.i,0,k,k),C.f,k,k,new A.p(u,k,s,t,k,k,C.m),k,k,k,k,C.f7,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.C,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.l(k,k,i[3],k,k,k,k,k,k,k,L.AM,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.vk(A.ag("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.bom()],y.E)
p=A.l(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aO(k,C.M,u==null,k,!0,C.t,k,A.aQ(),l.d,k,k,k,k,k,2,A.bB(k,k,k,C.PL,k,k,"",k,!0,new A.b6(4,A.n(18),new A.ax(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b6(4,A.n(18),new A.ax(C.aB,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.e6Y(l),k,!1,k,k,!1,k,!0,k,C.ad,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.mT,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.C,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.n(18)
n=A.K(i[1],C.r,1)
m=J.En(l.a.d,4)
m=A.B(new A.O(m,new B.e6Z(x,new A.aKt(i)),m.$ti.k("O<aj.E,x>")),y.c7)
if(J.ab(l.a.d)>4)m.push(new A.C(C.kQ,A.c("+ "+(J.ab(l.a.d)-4)+" more",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.by,s,C.N,e,C.N,q,C.dg,p,C.N,A.q(k,A.w(m,C.l,k,C.e,C.i,0,C.p),C.f,k,k,new A.p(o,k,n,u,k,k,C.m),k,k,k,k,C.eq,k,k,k)],r)
if(l.r!=null){u=C.aB.j(x?0.16:0.1)
t=A.n(14)
s=A.K(C.aB.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fE6)
else q.push(A.V(C.kT,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.l(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aN,A.cY(k,A.A(q,C.l,k,C.e,C.i,0,k,k),k,k,C.b0,new A.p(u,k,s,t,k,k,C.m),C.iw,k,k,k,k,C.f3,k,k,k)],r))}e=A.E(A.cb(A.w(e,C.al,k,C.e,C.i,0,C.p),C.t,k,C.y,k,k,D.bKT,k,k,C.ah),1)
u=l.f?k:l.gcEI()
t=i[3]
s=i[1]
q=A.n(16)
s=A.eo(N.a5Q,k,D.hj7,u,A.dj(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cq,k,new A.ba(q,C.a1),new A.ax(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcgl()
t=A.bp(C.aB,k,k,0,C.c,k,C.o8,k,new A.ba(A.n(16),C.a1),k,k,k)
return A.c6(g,h,new A.am(C.a0,k,C.ac,C.t,A.a([f,v,A.bm(!0,A.l6(new B.e7_(),A.w(A.a([e,new A.C(D.bKm,A.w(A.a([s,C.N,i,C.ae,A.bI(l.f?C.uB:D.hhl,k,u,t)],r),C.al,k,C.e,C.i,0,C.p),k)],r),C.l,k,C.e,C.i,0,C.p),C.cn,C.a22,k,k,new A.bq(0,1,y.X),y.i),!0,!1,C.ag,!0,!0)],r),k),k,!1,!1,k,k)}}
B.bom.prototype={
pv(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.fa(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.ag("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.ag("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bd(v,A.ho(C.bC,v.length),C.aP)}}
B.X4.prototype={
R(){return new B.aHj()}}
B.aHj.prototype={
Z(){var x,w,v,u=this
u.a4()
x=u.a
w=x.e
v=$.ay()
u.d!==$&&A.aV()
u.d=new A.au(new A.bd(w,C.bb,C.aP),v)
x=x.d
u.e!==$&&A.aV()
u.e=new A.au(new A.bd(x,C.bb,C.aP),v)
u.f!==$&&A.aV()
u.f=new A.au(C.aw,v)},
t(){var x,w=this,v=w.d
v===$&&A.d()
x=v.V$=$.ay()
v.W$=0
v=w.e
v===$&&A.d()
v.V$=x
v.W$=0
v=w.f
v===$&&A.d()
v.V$=x
v.W$=0
w.a3()},
ahr(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$ahr=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.e5H(r))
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
return A.b(B.a9C(p,m,n,o,C.a.i(l).length===0?null:l),$async$ahr)
case 6:q=e
p=r.c
if(p==null){s=[1]
x=4
break}if(!q){p.M(y.q).f.U(D.fJb)
s=[1]
x=4
break}p.M(y.q).f.U(D.fHN)
p=r.c
p.toString
A.a6(p,!1).N(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.e5I(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ahr,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.I?C.o_:C.nj,q=A.eR(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h9E,s,s,s,1,s,!0),p=A.q(s,D.bCj,C.f,s,s,new A.p(s,s,s,A.n(22),s,E.Je,C.m),s,s,s,s,C.ad,s,s,s),o=t.d
o===$&&A.d()
o=A.aO(s,C.M,!1,s,!0,C.t,s,A.aQ(),o,s,s,s,s,s,2,D.cap,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aO(s,C.M,!1,s,!0,C.t,s,A.aQ(),x,s,s,s,s,s,2,D.cak,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aO(s,C.M,!1,s,!0,C.t,s,A.aQ(),w,s,s,s,s,s,2,D.caA,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
v=t.r?s:t.gcgm()
u=A.bp(C.aB,s,s,s,s,C.hw,s,s,s,s,s,s)
return A.c6(q,r,A.cb(A.w(A.a([p,C.dg,o,C.ae,x,C.ae,w,C.nC,A.bI(t.r?C.uB:C.b0o,s,v,u)],y.p),C.al,s,C.e,C.i,0,C.p),C.t,s,C.y,s,s,C.ad,s,s,C.ah),s,!1,!1,s,s)}}
B.aeD.prototype={}
B.bBs.prototype={
a7J(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a7J=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.cd(r.a9s()))
x=3
return A.b(B.Ta(t,s),$async$a7J)
case 3:if(!e){$.an.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a7J,w)},
gd8(){return this.a}}
B.P3.prototype={
a9(){return"NgmyDocShareQrMode."+this.b}}
B.a0y.prototype={
R(){return new B.aDb(new A.au(C.aw,$.ay()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aDb.prototype={
Z(){this.a4()
$.aS.T$.push(new B.diu(this))},
t(){var x=this.d
x.V$=$.ay()
x.W$=0
this.e.t()
this.a3()},
cgs(){var x,w=this.c
w.toString
x=C.a.i(this.d.a.a)
A.a6(w,!1).N(x)
return null},
C(d){var x=this,w=null,v=B.a3N(d),u=x.a.c,t=u?C.j1:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.o_:v.a[0],p=A.n(24),o=A.K(C.aB.j(0.35),C.r,1),n=y.V,m=A.a([new A.ac(0,C.G,C.aB.j(u?0.25:0.12),C.fy,32)],n),l=A.q(w,Y.avs,C.f,w,w,new A.p(w,w,w,A.n(18),A.a([new A.ac(0,C.G,C.aB.j(0.4),C.cC,16)],n),C.awk,C.m),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.l(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.l(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.l(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.C,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.vk(A.ag("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.bB3()],y.E),g=A.l(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.O,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aO(!1,C.M,!1,w,!0,C.t,w,A.aQ(),x.d,w,w,w,w,w,2,A.bB(w,w,w,C.Dt,w,w,"",w,!0,new A.b6(4,A.n(16),new A.ax(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b6(4,A.n(16),D.ba0),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.dis(x),w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.mT,w,w,w,w)
f=f[1]
h=y.p
return A.eG(w,C.L,new A.cO(T.Nl,new A.bP(new A.p(t,w,o,p,m,w,C.m),C.bn,new A.C(C.xk,A.w(A.a([l,C.aN,k,C.N,j,C.ee,i,C.ee,A.A(A.a([A.E(A.dV(C.oC,new B.dit(d),A.dj(w,w,w,w,w,w,w,w,w,s,w,w,C.cq,w,new A.ba(A.n(14),C.a1),new A.ax(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bP(new A.p(w,w,w,A.n(14),A.a([new A.ac(0,C.G,C.aB.j(0.35),C.cO,12)],n),M.RX,C.m),C.bn,A.aE(!1,C.a3,!0,w,A.aN(!1,A.n(14),!0,D.eLN,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcgr(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.ai),w),2)],h),C.l,w,C.e,C.i,0,w,w)],h),C.l,w,C.e,C.P,0,C.p),w),w),w),w,w,w,C.PT,w,C.db,w,w,w)}}
B.bB3.prototype={
pv(d,e){return e.aoF(e.a.toUpperCase())}}
B.X5.prototype={
R(){return new B.aHk(A.a([],y.r),A.aT(y.N))},
gd8(){return this.c}}
B.aHk.prototype={
Z(){var x=this
x.a4()
x.uU()
x.w=A.d5(C.jZ,new B.e6N(x))},
t(){var x=this.w
if(x!=null)x.a2(0)
B.Xe()
this.a3()},
a3J(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a3J=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P2(u.a.c),$async$a3J)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.BG(u.a.c),$async$a3J)
case 4:u.l(new s.e6a(u,e))
u.iB("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a3J,w)},
uU(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uU=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P2(u.a.c),$async$uU)
case 3:t=e
x=4
return A.b(B.BG(u.a.c),$async$uU)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.e6b(u,s))
if(t>0)u.iB("Received "+A.v(t)+" file(s) via My Code.")
u.Pt(u.d)
B.CK(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uU,w)},
Pt(d){return this.bKk(d)},
bKk(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Pt=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.length,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.w
x=C.a.i(q==null?"":q).length===0?6:7
break
case 6:x=8
return A.b(B.a9H(r,u.a.c),$async$Pt)
case 8:p=f
if(u.c==null){x=1
break}new B.e5K(u,r,p).$0()
u.c.ez()
case 7:if(!(C.a.Y(r.c,"video/")||r.n4(D.nw))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.Xc(r,u.a.c),$async$Pt)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.I)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.BG(u.a.c),$async$Pt)
case 12:u.l(new o.e5L(u,f))
case 1:return A.h(v,w)}})
return A.i($async$Pt,w)},
PT(d){return this.bQO(d)},
bQO(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$PT=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=d.w
r=C.a.i(s==null?"":s)
x=r.length===0?3:4
break
case 3:x=5
return A.b(B.a9H(d,u.a.c),$async$PT)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.e5Q(u,d,t))
x=6
return A.b(A.fT(new A.fG(t)),$async$PT)
case 6:u.iB("Code "+t+" copied")
x=1
break
case 4:x=7
return A.b(A.fT(new A.fG(r.toUpperCase())),$async$PT)
case 7:u.iB("Code "+r.toUpperCase()+" copied")
case 1:return A.h(v,w)}})
return A.i($async$PT,w)},
iB(d){var x=null,w=this.c
if(w==null)return
w.M(y.q).f.U(A.b2(x,x,x,x,x,C.t,x,A.c(d,x,x,x,x,x,x,x,x,x,x),x,C.Z,x,x,x,x,x,x,x,x,x,x))},
uV(d,e){return this.cPY(d,e)},
cPY(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uV=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.e6B(r,e))
u=3
x=6
return A.b(d.$0(),$async$uV)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.e6C(r))
$.eX.mY()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uV,w)},
gb_S(){var x=this.a
return x.f||x.r||x.w},
JO(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$JO=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gb_S()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.cid(s,n,r,q,o,t),$async$JO)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iB("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.h1N(o,u.a.c),$async$JO)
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
return A.b(B.Eg(s,o,r,q,n,t),$async$JO)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JO,w)},
a2J(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a2J=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.asL(u.a.c),$async$a2J)
case 3:p=e
if(u.c==null){x=1
break}if(p==null){u.iB("No organization portal found.")
x=1
break}t=J.a0(p)
s=t.h(p,"loginCode")
r=J.k(s==null?"":s)
s=t.h(p,"schoolName")
t=s==null?t.h(p,"organizationName"):s
q=J.k(t==null?"Organization":t)
t=u.c
t.toString
x=4
return A.b(A.a6(t,!1).ca(A.e5(new B.e67(u,r,q),!1,null,y.H)),$async$a2J)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a2J,w)},
a3U(d){return this.cy1(d)},
cy0(){return this.a3U(1)},
cy1(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a3U=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gb_S()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.asI(u.a.c),$async$a3U)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a3U,w)},
afc(d,e,f){return this.c6X(d,e,f)},
c6X(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$afc=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iB(e)
x=1
break}x=3
return A.b(u.uV(new B.e64(u,d,null,e,f),"Uploading\u2026"),$async$afc)
case 3:case 1:return A.h(v,w)}})
return A.i($async$afc,w)},
bKt(){B.hWX(!1,new B.e5O(this))
return},
cDc(){this.l(new B.e6f(this))},
aDi(){var x=0,w=A.j(y.H),v=this
var $async$aDi=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bKt()
return A.h(null,w)}})
return A.i($async$aDi,w)},
af8(){var x=0,w=A.j(y.H),v=this
var $async$af8=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uV(new B.e5U(v),"Importing\u2026"),$async$af8)
case 2:return A.h(null,w)}})
return A.i($async$af8,w)},
Uv(d){return this.cPe(d)},
cPe(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$Uv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.Y(t,"video/")||d.n4(D.nw)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a6(t,!1).ca(A.e5(new B.e6y(u,d),!1,null,y.H)),$async$Uv)
case 5:x=1
break
case 4:x=C.a.Y(t,"image/")||d.n4(D.U1)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a6(t,!1).ca(A.e5(new B.e6z(u,d),!1,null,y.H)),$async$Uv)
case 8:x=1
break
case 7:x=u.c7F(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a6(t,!1).ca(A.e5(new B.e6A(u,d),!1,null,y.H)),$async$Uv)
case 11:x=1
break
case 10:u.iB("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$Uv,w)},
c7F(d){var x,w
if(C.a.Y(d.c,"audio/"))return!0
x=d.b
w=C.a.oy(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.d_b,C.a.aV(x,w+1).toLowerCase())},
aj6(d){return this.cou(d)},
cou(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$aj6=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.Y(d.c,"video/")||d.n4(D.nw)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a6(t,!1).ca(A.e5(new B.e65(u,d),!1,null,y.H)),$async$aj6)
case 5:x=1
break
case 4:u.l(new B.e66(u,d))
case 1:return A.h(v,w)}})
return A.i($async$aj6,w)},
TP(d){return this.cGb(d)},
cGb(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$TP=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.length===0){u.iB("Nothing selected to share.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.q0(t,s.c,s.f),$async$TP)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.uV(new B.e6r(u,d),"Preparing QR\u2026"),$async$TP)
case 4:case 1:return A.h(v,w)}})
return A.i($async$TP,w)},
alS(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$alS=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.e6s(),A.T(t).k("O<1,o>")).fJ(0)}t=u.d
s=A.T(t).k("X<1>")
r=A.B(new A.X(t,new B.e6t(q),s),s.k("L.E"))
if(r.length===0){u.iB("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.TP(r),$async$alS)
case 3:case 1:return A.h(v,w)}})
return A.i($async$alS,w)},
alL(d){return this.cFJ(d)},
cFJ(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$alL=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3N(r)
r=u.c
r.toString
x=3
return A.b(A.bX(C.L,null,new B.e6l(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$alL)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.Uv(d)
break
case"qr":u.TP(A.a([d],y.r))
break
case"send_my_code":u.cpa(A.a([d],y.r))
break
case"save":u.al7(d)
break
case"delete":u.KJ(d)
break}case 1:return A.h(v,w)}})
return A.i($async$alL,w)},
a_1(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a_1=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.e5R(),A.T(t).k("O<1,o>")).fJ(0)}t=u.d
s=A.T(t).k("X<1>")
r=A.B(new A.X(t,new B.e5S(q),s),s.k("L.E"))
if(r.length===0){u.iB("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.q0(t,s.c,s.f),$async$a_1)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uV(new B.e5T(u,r),"Preparing file\u2026"),$async$a_1)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a_1,w)},
akf(d){return this.cwi(d)},
cwi(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$akf=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hY0(d,!1),$async$akf)
case 3:s=f
r=s==null
q=B.a9E(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iB("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$akf,w)},
ajc(){var x=0,w=A.j(y.H),v=this,u
var $async$ajc=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.haC(u,v.a.c),$async$ajc)
case 2:return A.h(null,w)}})
return A.i($async$ajc,w)},
bKs(){B.hWX(!1,new B.e5N(this,null))
return},
L2(d,e){return this.cpb(d,e)},
b6I(d){return this.L2(null,d)},
cpa(d){return this.L2(d,null)},
cpb(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$L2=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.T(p).k("X<1>")
k=A.B(new A.X(p,new B.e68(s),o),o.k("L.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.ya.cr().aru(!0,C.a3U,!1),$async$L2)
case 10:r=g
if(r==null||J.ch(r.a)){x=1
break}x=11
return A.b(s.uV(new B.e69(l,s,r),"Preparing\u2026"),$async$L2)
case 11:u=2
x=9
break
case 7:u=6
j=t.pop()
q=A.ad(j)
$.an.$1("[doc share send my code pick] "+A.v(q))
s.iB("Could not open file picker. Try again.")
x=1
break
x=9
break
case 6:x=2
break
case 9:l=l.a
if(l.length===0){s.iB("No files selected.")
x=1
break}x=4
break
case 5:l=p
case 4:p=s.c
p.toString
x=12
return A.b(B.bJS(p,l,e,s.a.c),$async$L2)
case 12:m=g
if(s.c==null){x=1
break}if(m)s.iB("Document sent to their Doc Share.")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$L2,w)},
K4(d){return this.c6K(d)},
c6K(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$K4=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=C.a.i(d)
q=r.toUpperCase()
x=C.a.Y(q,"NGMYDOCRCV|")||C.a.Y(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.ici(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b6I(t),$async$K4)
case 8:x=6
break
case 7:u.iB("Invalid My Code QR.")
case 6:x=1
break
case 4:s=A.ag("^\\d{6}$",!0,!1,!1,!1)
if(s.b.test(r)){u.iB("NGMY Transfer is no longer available. Use My Code or Share via QR.")
x=1
break}x=C.a.Y(d,"NGMYDOCSYNC3|")||C.a.Y(d,"NGMYDOCSYNC3|z|")?9:10
break
case 9:x=11
return A.b(u.uV(new B.e62(u,d),"Receiving video\u2026"),$async$K4)
case 11:x=1
break
case 10:x=12
return A.b(u.uV(new B.e63(u,d),"Receiving\u2026"),$async$K4)
case 12:case 1:return A.h(v,w)}})
return A.i($async$K4,w)},
FL(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$FL=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.Ea()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.akf(t),$async$FL)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.K4(s),$async$FL)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a6(t,!1).ca(A.e5(new B.e6d(u),!1,null,y.N)),$async$FL)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uU(),$async$FL)
case 10:x=1
break
case 9:x=11
return A.b(u.K4(C.a.i(r)),$async$FL)
case 11:case 1:return A.h(v,w)}})
return A.i($async$FL,w)},
al7(d){return this.cBG(d)},
cBG(d){var x=0,w=A.j(y.H),v=this
var $async$al7=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uV(new B.e6c(v,d),"Saving\u2026"),$async$al7)
case 2:return A.h(null,w)}})
return A.i($async$al7,w)},
KJ(d){return this.bTd(d)},
bTd(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$KJ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.lJ(s,"Cancel","Delete",d.b+"\n\nRemoves it from this device and clears any shared cloud copy.","Delete this file?"),$async$KJ)
case 3:if(!f){x=1
break}s=d.x
t=C.a.i(s==null?"":s)
x=t.length!==0?4:5
break
case 4:x=6
return A.b(B.cig(t),$async$KJ)
case 6:case 5:s=d.a
x=7
return A.b(B.FT(u.a.c,s),$async$KJ)
case 7:u.r.X(0,s)
x=8
return A.b(u.uU(),$async$KJ)
case 8:case 1:return A.h(v,w)}})
return A.i($async$KJ,w)},
alY(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$alY=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3N(r)
r=u.c
r.toString
x=3
return A.b(A.bX(C.L,null,new B.e6x(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$alY)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ajc()
break
case"import":u.af8()
break}case 1:return A.h(v,w)}})
return A.i($async$alY,w)},
cgp(d){var x=d.c
if(C.a.Y(x,"video/")||d.n4(D.nw))return C.rG
if(C.a.Y(x,"image/")||d.n4(D.U1))return C.vF
if(C.a.q(x,"pdf"))return S.IU
return D.at2},
C(d){var x,w,v=this,u=null,t=B.a3N(d),s=t.a,r=s[0],q=s[3],p=A.aI(u,u,u,u,C.J6,u,u,u,new B.e6I(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aI(u,u,u,u,D.c3x,u,u,u,v.e?u:v.gcoR(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcDb()
n.push(A.aI(u,u,u,u,A.V(v.r.a===x?D.bYs:E.ats,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aI(u,u,u,u,C.a5M,u,u,u,v.e?u:v.gcgq(),u,u,u,u,"Scan QR",u))
n.push(A.aI(u,u,u,u,C.pd,u,u,u,v.e?u:v.gb7O(),u,u,u,u,"Upload files",u))
n.push(A.aI(u,u,u,u,D.c5m,u,u,u,v.e?u:new B.e6J(v),u,u,u,u,"More options",u))
q=A.eR(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lY(new B.e6K(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.dp(!0,A.q(u,u,C.f,u,u,new A.p(u,u,u,u,u,new A.bW(C.z,0.5,C.w,u,0,A.a([p.j(A.Q(d).ax.a===C.I?0.18:0.12),s[5].j(0)],n),u,u),C.a6),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.dp(!0,A.q(u,u,C.f,u,u,new A.p(u,u,u,u,u,new A.bW(C.z,0.5,C.w,u,0,A.a([C.aB.j(A.Q(d).ax.a===C.I?0.12:0.08),C.aB.j(0)],n),u,u),C.a6),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.jL(s[1].j(0.5),u,C.aB,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aD8(C.jJ,s,!0,t,w?u:v.gcGc(),u),1)
x.push(new A.C(C.ap4,A.l6(new B.e6L(),A.A(A.a([s,C.ar,A.E(new B.aD8(C.tZ,"Export",!1,t,w?u:v.gbX6(),u),1)],o),C.l,u,C.e,C.i,0,u,u),C.cn,C.iS,u,u,new A.bq(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.biP(t,v.e?u:v.gb7O(),u)
else s=A.kv(!0,u,u,new B.e6M(v,t),s,u,D.bIV,u,u,!1,!1)
x.push(A.E(s,1))
return A.c6(q,r,new A.am(C.a0,u,C.ac,C.t,A.a([p,n,A.w(x,C.l,u,C.e,C.i,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aD8.prototype={
C(d){var x,w,v,u=this,t=null,s=A.n(16)
if(u.e){x=A.bp(C.aB,t,t,0,C.c,t,C.tQ,t,new A.ba(s,C.a1),t,t,t)
return A.dg(A.V(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cg,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dj(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.tQ,t,new A.ba(s,C.a1),new A.ax(v,1,C.r,-1),t,t,t,t)
return A.eo(A.V(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fk,t,t,t),u.r,v)}}
B.biP.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.aB.j(0.16)],y.O),t=A.K(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.l6(new B.diq(),new A.C(E.a30,A.w(A.a([A.l6(new B.dir(),A.q(x,A.V(C.Ac,v[5],x,x,x,36),C.f,x,x,new A.p(x,x,t,x,x,new A.a7(C.ax,C.aC,C.w,u,x,x),C.a6),x,88,x,x,x,x,x,88),C.em,C.hB,x,x,new A.bq(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.l(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.T,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.l(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dg(C.pd,x,D.hmW,this.d,A.bp(C.aB,x,x,x,C.c,x,C.PR,x,new A.ba(A.n(16),C.a1),x,x,x))],y.p),C.l,x,C.e,C.P,0,C.p),x),C.cn,C.Dd,x,x,new A.bq(0,1,w),s),x,x,x)}}
B.aeX.prototype={
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d,h=i.w,g=C.a.i(h==null?"":h).toUpperCase()
h=A.dx(0,0,0,380+C.n.D(k.c*45,0,360),0,0)
x=k.f.a
w=x[2]
v=A.n(18)
u=k.e
t=u?C.aB.j(0.85):x[1]
s=u?1.5:1
r=A.n(18)
q=A.n(14)
p=i.c
o=!C.a.Y(p,"video/")
if(!o||i.n4(D.nw))p=D.dE3
else{p=C.a.Y(p,"image/")||i.n4(D.U1)
n=y.O
p=p?A.a([C.cZ,C.aB],n):A.a([C.aO.j(0.85),C.aB.j(0.7)],n)}p=A.q(j,A.V(k.w,C.c,j,j,j,22),C.f,j,j,new A.p(j,j,j,q,j,new A.a7(C.ax,C.aC,C.w,p,j,j),C.m),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.l(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.gatR()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n4(D.nw))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bd,A.E(A.w(A.a([q,C.at,A.c(C.d.aJ(n," \xb7 "),j,2,C.a2,j,j,j,A.l(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.i,0,C.p),1)],l)
if(m)l.push(A.aI(j,j,j,j,A.V(C.h4,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cp))
if(!(!o||i.n4(D.nw)))l.push(A.hmr(C.aB,!1,j,j,j,!1,j,j,new B.diN(k),j,j,new A.ba(A.n(5),C.a1),j,j,!1,u))
x=A.V(C.p9,x[4],j,j,j,j)
l.push(A.aI(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cp))
return A.l6(new B.diO(),new A.C(C.dX,A.aE(!1,C.a3,!0,j,A.aN(!1,r,!0,new A.C(C.a2s,A.A(l,C.l,j,C.e,C.i,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.ba(v,new A.ax(t,s,C.r,-1)),j,j,C.ai),j),C.cn,h,new A.b9("docshare_row_"+i.a,y.aw),j,new A.bq(0,1,y.X),y.i)}}
B.a0A.prototype={
R(){return new B.aDd()},
gd8(){return this.c}}
B.aDd.prototype={
Z(){this.a4()
this.zh()},
t(){B.icx(this.e)
this.a3()},
zh(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$zh=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p={}
o=s.a
x=7
return A.b(B.ti(o.c,o.d),$async$zh)
case 7:r=e
if(s.c==null){x=1
break}p.a=null
if(r!=null&&!C.aI.gau(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.icA(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.icz(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.diK(s))
x=1
break}s.l(new B.diL(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ad(l)
if(s.c==null){x=1
break}s.l(new B.diM(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$zh,w)},
a4U(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a4U=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.d
x=q==null?3:4
break
case 3:t=u.a
x=5
return A.b(B.ti(t.c,t.d),$async$a4U)
case 5:q=e
case 4:if(q==null||q.length===0){t=u.c
if(t==null){x=1
break}t.M(y.q).f.U(D.fGa)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.akA(q,s,t.length===0?"image/jpeg":t,null,s),$async$a4U)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.M(y.q).f.U(A.b2(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a4U,w)},
c6D(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.ku(u,C.z,v,new B.diI(w,t),C.hD,C.dE,!0,v,v,v,v)
else if(t!=null&&!C.aI.gau(t))x=A.hb(t,C.z,v,new B.diJ(w),C.hD,C.dE,!0,v,!1,v,v)
else return C.bL
return A.u8(C.ag,x,!0,4,0.5,!0,!0,v)},
C(d){var x,w,v=this,u=null,t=B.a3N(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.l(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aI(u,u,u,u,C.Ek,u,u,u,v.gbbE(),u,u,u,u,"Share / save",u))
r=A.eR(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.GJ
else{q=v.r
if(q!=null)t=new A.C(C.eA,A.c(q,u,u,u,u,u,u,A.l(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c3(w,".heic")||C.a.c3(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eA,A.w(A.a([A.c(q,u,u,u,u,u,u,A.l(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aN,A.dg(C.Ek,u,D.h4F,v.gbbE(),A.bp(C.aB,u,u,u,u,u,u,u,u,u,u,u))],p),C.l,u,C.e,C.P,0,C.p),u)
t=p}else t=v.c6D()}return A.c6(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a0x.prototype={
R(){return new B.aDa(A.a5O(),C.bG,C.bG)},
gd8(){return this.c}}
B.aDa.prototype={
Z(){var x,w,v=this
v.a4()
x=v.d
w=x.CW
new A.fL(w,A.a3(w).k("fL<1>")).iQ(new B.din(v))
x.gd33().iQ(new B.dio(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fL(x,A.a3(x).k("fL<1>"))}if(x==null)x=C.bgm
x.iQ(new B.dip(v))
v.zh()},
zh(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$zh=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.ti(p.c,p.d),$async$zh)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.dig(s))
x=1
break}x=8
return A.b(s.d.uc(0,new A.a63(r,s.a.d.c)),$async$zh)
case 8:if(s.c==null){x=1
break}s.l(new B.dih(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ad(n)
if(s.c==null){x=1
break}s.l(new B.dii(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$zh,w)},
a1o(){var x=0,w=A.j(y.H),v=this,u
var $async$a1o=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.ht(0),$async$a1o)
case 5:x=3
break
case 4:x=6
return A.b(u.iU(0),$async$a1o)
case 6:case 3:return A.h(null,w)}})
return A.i($async$a1o,w)},
aYI(d){var x=d.a
return C.a.b1(C.n.v(C.n.ao(x,6e7)%60),2,"0")+":"+C.a.b1(C.n.v(C.n.ao(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a3()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a3N(d),m=C.n.ao(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.eR(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.l(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.GJ
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.l(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.q(o,D.bZv,C.f,o,o,new A.p(o,o,o,A.n(24),o,M.RX,C.m),o,88,o,o,o,o,o,88)
t=A.kU(C.aB,o,o,o,m,0,o,new B.dij(p),C.n.D(C.n.ao(p.w.a,1000),0,m))
x=A.c(p.aYI(p.w)+" / "+p.aYI(p.x),o,o,o,o,o,o,A.l(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.bp(C.aB,o,o,o,o,D.fCy,o,o,o,o,o,o)
r=p.f
q=A.V(r?K.vI:C.fU,o,o,o,o,o)
x=A.w(A.a([u,C.lq,t,x,C.dg,A.dg(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcgt(),s)],y.p),C.l,o,C.e,C.P,0,C.p)}}return A.c6(v,w,A.at(new A.C(C.q3,x,o),o,o,o),o,!1,!1,o,o)}}
B.Rw.prototype={
R(){return new B.aDg()},
gd8(){return this.c}}
B.aDg.prototype={
Z(){this.a4()
this.RI()},
RI(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$RI=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hoF(o.c,o.d,new B.dj0(s)),$async$RI)
case 7:r=e
if(r==null||r.length===0){s.l(new B.dj1(s))
x=1
break}s.e=r
q=Q.iB0(r)
if(q==null){s.l(new B.dj2(s))
x=1
break}s.d=q
q.aU(0,s.gb6v())
x=8
return A.b(q.j8(0).d5(0,C.o6),$async$RI)
case 8:if(s.c==null){x=1
break}s.l(new B.dj3(s))
x=9
return A.b(q.qN(0),$async$RI)
case 9:q.uw(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ad(m)
if(s.c==null){x=1
break}s.l(new B.dj4(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$RI,w)},
cn_(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.dj5(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Ev(0,x.gb6v())
w=x.d
if(w!=null)w.t()
B.iLO(x.e)
x.a3()},
ahu(){var x=0,w=A.j(y.H),v=this,u,t
var $async$ahu=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b40(u.c,u.d),$async$ahu)
case 2:t=e
u=v.c
if(u!=null)u.M(y.q).f.U(A.b2(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$ahu,w)},
C(d){var x,w,v,u=this,t=null,s=B.a3N(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.l(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.eR(A.a([A.aI(t,t,t,t,C.on,t,t,t,u.gcgn(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ir(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.GJ
else{q=u.r
if(q!=null)s=new A.C(C.eA,A.c(q,t,t,t,t,t,t,A.l(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.akY(q)
q=q.f
w=q?0:0.85
v=A.n(50)
s=new A.fD(x,new A.am(C.z,t,C.ac,C.t,A.a([new A.Bb(s,t),A.aA(t,A.xU(A.q(t,A.V(q?K.vI:C.fU,C.c,t,t,t,48),C.f,t,t,new A.p(C.bc,t,t,v,t,t,C.m),t,t,t,t,C.bR,t,t,t),C.b0,C.a3,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.dj7(u),t,t,t,t,t,t,!1,C.a4)],o),t),t)}else s=C.bL}}return A.c6(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a0C.prototype={
R(){return new B.aDe(new A.cB(null,y.A))}}
B.aDe.prototype={
gcPD(){var x,w,v=this.a
if(v.e!==D.Vq)return null
x=C.a.i(v.c)
if(!C.a.Y(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aV(x,13))
if(C.a.Y(w,"WR"))return w
return null},
gcPc(){var x,w,v=this.a
if(v.e!==D.Bd)return null
x=C.a.i(v.c)
if(!C.a.Y(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aV(x,13))
if(C.a.Y(w,"VT"))return w
return null},
Z(){var x,w,v=this
v.a4()
x=v.gcPD()
if(x!=null){v.SS(x)
v.e=A.d5(V.Df,new B.diX(v,x))}w=v.gcPc()
if(w!=null){v.SR(w)
v.f=A.d5(C.fr,new B.diY(v,w))}},
t(){var x=this.e
if(x!=null)x.a2(0)
x=this.f
if(x!=null)x.a2(0)
this.a3()},
SR(d){return this.cuu(d)},
cuu(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$SR=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.asQ(d),$async$SR)
case 3:t=f
x=4
return A.b(B.ciz(d),$async$SR)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.diP(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$SR,w)},
SS(d){return this.cuv(d)},
cuv(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$SS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.hbl(d),$async$SS)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bHD(t),$async$SS)
case 4:if(u.c==null){x=1
break}u.l(new B.diQ(u))
u.c.M(y.q).f.U(D.aY1)
case 1:return A.h(v,w)}})
return A.i($async$SS,w)},
gcca(){switch(this.a.e.a){case 1:return"Share QR"
case 2:return"Instant restore"
case 0:return"Direct transfer"
case 3:return"Direct link"
case 4:return"Video share"}},
gcgo(){switch(this.a.e.a){case 1:return"Receiver scans once \u2014 files restore to their Doc Share library."
case 2:return"Receiver scans once \u2014 files restore instantly."
case 0:return"Keep this screen open until the other phone finishes. They scan with Doc Share \u2192 Scan QR."
case 3:return"Receiver scans this QR. Connection completes automatically when they accept."
case 4:return this.w?"Video is ready. Receiver scans with Doc Share \u2192 Scan QR.":"Uploading video to cloud\u2026 keep this screen open until ready."}},
a4D(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a4D=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(!A.Ea()){t=u.c
if(t!=null)t.M(y.q).f.U(D.fJl)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a6(t,!1).ca(A.e5(new B.diR(),!1,null,y.N)),$async$a4D)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bHD(s),$async$a4D)
case 4:t=u.c
if(t!=null)t.M(y.q).f.U(D.aY1)
case 1:return A.h(v,w)}})
return A.i($async$a4D,w)},
acY(d){return this.bQP(d)},
bQP(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$acY=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.fT(new A.fG(C.d.aJ(t,", "))),$async$acY)
case 3:if(d.e!=null){t=d.M(y.q).f
t.U(A.b2(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$acY,w)},
ahs(d){return this.bQx(d)},
bQx(d){var x=0,w=A.j(y.H),v=this
var $async$ahs=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.fT(new A.fG(v.a.c)),$async$ahs)
case 2:if(d.e!=null)d.M(y.q).f.U(D.fGE)
return A.h(null,w)}})
return A.i($async$ahs,w)},
a4x(d){return this.cBI(d)},
cBI(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a4x=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.arH(s.d,4),$async$a4x)
case 7:r=f
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rK(r,"ngmy_doc_share_qr.png"),$async$a4x)
case 8:q=f
if(d.e!=null)d.M(y.q).f.U(A.b2(null,null,null,null,null,C.t,null,A.c(q,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
n=t.pop()
p=A.ad(n)
if(d.e!=null)d.M(y.q).f.U(A.b2(null,null,null,null,null,C.t,null,A.c("Could not save QR: "+A.v(p),null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a4x,w)},
gb18(){var x,w=this.a
if(w.e!==D.Kp)return null
x=C.a.i(w.c)
if(C.a.Y(x,"N2|"))return C.a.i(C.a.aV(x,3))
if(C.a.Y(x,"http://")||C.a.Y(x,"https://"))return x
if(C.a.Y(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aV(x,13))
return null},
acV(d){return this.bQI(d)},
bQI(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$acV=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gb18()
if(t==null){x=1
break}x=3
return A.b(A.fT(new A.fG(C.a.Y(t,"http")?t:"N2|"+t)),$async$acV)
case 3:if(d.e!=null)d.M(y.q).f.U(D.fIk)
case 1:return A.h(v,w)}})
return A.i($async$acV,w)},
aht(){var x=0,w=A.j(y.H),v=this,u
var $async$aht=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Xe(),$async$aht)
case 2:u=v.c
if(u!=null)A.a6(u,!1).N(null)
return A.h(null,w)}})
return A.i($async$aht,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a3N(d),i=m.a,h=i.c
if(h.length>48)h=C.a.av(h,0,44)+"\u2026"
i=i.e
i=i!==D.Kp&&i!==D.Vq&&i!==D.Bd
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.l(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.eR(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.Kp||t===D.Vq||t===D.Bd?l:A.aI(l,l,l,l,C.lJ,l,l,l,m.gb4j(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.n(24)
r=A.K(C.aB.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.N,A.qA(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.by,A.c(""+q.d+" file(s) \xb7 "+m.gcca(),l,l,l,l,l,l,A.l(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.Kp){t=C.aB.j(0.12)
o=A.n(20)
C.d.u(q,A.a([C.N,A.q(l,A.c(k,l,l,l,l,l,l,A.l(l,l,C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(t,l,l,o,l,l,C.m),l,l,l,l,C.lE,l,l,l)],p))}q.push(C.aN)
q.push(A.c(m.gcgo(),l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aJ(t,", ")
C.d.u(q,A.a([C.T,A.c(t,l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.O,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.hC(D.c9s,D.heu,new B.diS(m,d),l)],p))}if(m.a.e===D.Kp&&m.gb18()!=null)C.d.u(q,A.a([C.T,A.c("Code: "+h,l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a7,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.hC(D.c5J,D.hb3,new B.diT(m,d),l)],p))
if(m.a.e===D.Bd){x=(m.w?C.dT:C.aB).j(0.12)
t=A.n(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a1(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.N,A.q(l,A.c(o,l,l,l,l,l,l,A.l(l,l,m.w?C.GN:C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(x,l,l,t,l,l,C.m),l,l,l,l,C.lE,l,l,l)],p))}if(m.a.e===D.Vq){x=(m.r?C.dT:C.aB).j(0.12)
t=A.n(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.N,A.q(l,A.c(n,l,l,l,l,l,l,A.l(l,l,o?C.GN:C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(x,l,l,t,l,l,C.m),l,l,l,l,C.lE,l,l,l),C.ae,A.dg(D.c11,l,D.hhF,m.gcC5(),A.bp(C.aB,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pj(i,A.c6(v,w,new A.C(C.ad,A.w(A.a([A.E(A.q(l,A.w(q,C.l,l,C.ba,C.i,0,C.p),C.f,l,l,new A.p(u,l,r,s,l,l,C.m),l,l,l,l,C.ad,l,l,1/0),1),C.ae,A.A(A.a([A.E(A.eo(I.Ei,l,C.XR,new B.diU(m,d),l),1),C.ar,A.E(A.dg(C.AB,l,C.aec,new B.diV(m,d),A.bp(C.aB,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.l,l,C.e,C.i,0,l,l),C.N,new A.a4(1/0,l,A.bI(U.BQ,l,m.gb4j(),A.bp(C.aO,l,l,l,l,C.hw,l,l,l,l,l,l)),l)],p),C.l,l,C.e,C.i,0,C.p),l),l,!1,!1,l,l),new B.diW(),y.C)}}
B.aeV.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.l(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.n(16),u=y.p
v=A.cb(A.w(A.a([w,C.aN,A.q(x,A.qA(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.p(C.c,x,x,v,x,x,C.m),x,x,x,x,C.bE,x,x,x)],u),C.l,x,C.e,C.P,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.em(A.a([A.bI(C.BR,x,new B.dif(d),x)],u),x,x,C.nQ,v,x,x,x,x,D.h3B,x)}}
B.a0w.prototype={
R(){return new B.aD9(A.Al(C.zr,C.oJ,C.vU))}}
B.aD9.prototype={
t(){this.d.t()
this.a3()},
aBE(d){var x,w,v,u,t
if(this.e)return
for(x=d.a,w=x.length,v=0;v<w;++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(C.a.Y(t,"NGMYDOCSYNC3A|")){this.e=!0
x=this.c
x.toString
A.a6(x,!1).N(t)
return}}},
C(d){var x=null
return A.c6(A.eR(x,x,x,!0,!0,C.v,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.hbB,x,x,x,1,x,!0),C.v,A.Ak(this.d,C.c1,this.gaBD()),x,!1,!1,x,x)}}
B.a0D.prototype={
R(){return new B.aDf(A.Al(C.zr,C.oJ,C.vU))},
gd8(){return this.c}}
B.aDf.prototype={
c7H(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.Y(x,"NGMYDOCSYNC")||C.a.Y(x,"N2|")||C.a.Y(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ajD(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ajD=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.Nq("text/plain"),$async$ajD)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.M(y.q).f.U(D.fJf)
x=1
break}s=u.c
if(s!=null)A.a6(s,!1).N(t)
case 1:return A.h(v,w)}})
return A.i($async$ajD,w)},
adO(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$adO=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hY0(p,!0),$async$adO)
case 3:t=e
p=t==null
s=B.a9E(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.M(y.q).f.U(D.fFL)
x=1
break}p=u.c
if(p!=null)A.a6(p,!1).N(s)
case 1:return A.h(v,w)}})
return A.i($async$adO,w)},
t(){this.d.t()
this.a3()},
aBE(d){var x,w,v,u,t,s=this
if(s.e)return
for(x=d.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(!s.c7H(t))continue
s.e=!0
x=s.c
x.toString
A.a6(x,!1).N(t)
return}},
C(d){var x,w=this,v=null,u=A.aI(v,v,v,v,F.auu,v,v,v,w.gbWA(),v,v,v,v,"Enter QR share code",v),t=A.aI(v,v,v,v,F.a5U,v,v,v,w.gcrJ(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.eR(A.a([u,t,A.aI(v,v,v,v,A.V(w.f?C.rz:R.R3,v,v,v,v,v),v,v,v,new B.dj_(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.v,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.hiC,v,v,v,1,v,!0)
u=A.Ak(w.d,C.c1,w.gaBD())
x=A.n(20)
return A.c6(t,C.v,new A.am(C.a0,v,C.ac,C.t,A.a([u,A.at(A.q(v,v,C.f,v,v,new A.p(v,v,A.K(C.aO,C.r,4),x,v,v,C.m),v,300,v,v,v,v,v,300),v,v,v),D.eS7],s),v),v,!1,!1,v,v)}}
B.biQ.prototype={
C(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q)x=C.pW
else x=s.w?C.aB:s.f.a[3].j(0.85)
w=A.n(14)
v=s.w?C.aB.j(0.12):s.f.a[0]
u=A.n(12)
u=A.q(r,A.V(s.c,x,r,r,r,22),C.f,r,r,new A.p(v,r,r,u,r,r,C.m),r,40,r,r,r,r,r,40)
v=y.p
t=A.a([A.c(s.d,r,r,r,r,r,r,A.l(r,r,q?C.pW:s.f.a[3],r,r,r,r,r,r,r,r,14,r,r,C.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v)
q=s.e
if(q!=null)t.push(A.c(q,r,r,r,r,r,r,A.l(r,r,s.f.a[4],r,r,r,r,r,r,r,r,11,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r))
return A.aE(!1,C.a3,!0,r,A.aN(!1,w,!0,new A.C(C.a36,A.A(A.a([u,C.bd,A.E(A.w(t,C.B,r,C.e,C.i,0,C.p),1),A.V(C.eO,s.f.a[4],r,r,r,22)],v),C.l,r,C.e,C.i,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.ai)}}
B.ac5.prototype={
a9(){return"RTCDataChannelState."+this.b}}
B.Qf.prototype={
a9(){return"RTCSignalingState."+this.b}}
B.Zv.prototype={
a9(){return"RTCIceGatheringState."+this.b}}
B.Qe.prototype={
a9(){return"RTCPeerConnectionState."+this.b}}
B.Go.prototype={
a9(){return"RTCIceConnectionState."+this.b}}
B.cwH.prototype={}
B.Gn.prototype={}
B.ac4.prototype={}
B.axq.prototype={}
B.Zw.prototype={}
var z=a.updateTypes(["az<~>()","P(jX)","o(jX)","X5(Z)","~()","a0z(Z)","G(G,jX)","Rw(Z)","~(lP)","cs(Gn)","az<jX?>(@)","X3(Z)","X7(Z)","C(jX)","jX(@)","a9<o,@>(jX)","a0y(Z)","X4(Z)","a0A(Z)","a0x(Z)","a0C(Z)","aeV(Z)","ah<jX>()","a0D(Z)","aeX(Z,G)","a0w(Z)","a9<o,aG>(jX)","cs(Zv)","cs(ac4)","az<cs>(Gn)"])
B.cwD.prototype={
$1(d){var x=this.a
x.x=D.aUD
x.y.K(0,D.aUD)},
$S:74}
B.cwE.prototype={
$1(d){var x=this.a
x.x=D.aUC
x.y.K(0,D.aUC)},
$S:74}
B.cwF.prototype={
$1(d){var x=this.a
x.al_(A.a4w(d.data)).bB(new B.cwC(x),y.b)},
$S:74}
B.cwC.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.cwG.prototype={
$1(d){},
$S:74}
B.cwJ.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.ihx(d.channel))},
$S:17}
B.cwK.prototype={
$1(d){},
$S:17}
B.cwL.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.iCa(w.iceConnectionState)
x.cx=w
if($.hyS())switch(w.a){case 0:x.cy=D.aUI
break
case 1:x.cy=D.aUJ
break
case 3:x.cy=D.aUK
break
case 5:x.cy=D.aUG
break
case 6:x.cy=D.aUH
break
case 7:x.cy=D.abO
break
default:break}},
$S:112}
B.cwM.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.iCb(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:112}
B.cwN.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.iNt(w.signalingState)},
$S:112}
B.cwO.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.iLu(w.connectionState)},
$S:112}
B.cwP.prototype={
$1(d){},
$S:112}
B.cwQ.prototype={
$1(d){},
$S:17}
B.fJF.prototype={
$1(d){var x=y.F.a(new A.qT([],[]).oo(d.target.result,!1)),w=C.xb.q(x.objectStoreNames,"blobs")
if(!w)C.x8.Hk(x,"blobs")},
$S:178}
B.haq.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xL.fv(this.b)
$.eX.mY()
this.c.$1(d)},
$S:456}
B.has.prototype={
$1(d){return this.a.$1(B.ir8(this.b,this.c))},
$S:33}
B.har.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:33}
B.hap.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.haF.prototype={
$1(d){var x=this
return B.hLr(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.haG.prototype={
$1(d){var x=this
return B.hLr(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fMj.prototype={
$1(d){var x=this
return B.cia(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.diy.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.div.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cia(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.dix.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cia(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.diw.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cia(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.diA.prototype={
$4(d,e,f,g){var x=null
return A.kj(A.A(A.a([A.aI(x,x,x,x,D.c_C,x,x,x,new B.diz(d),x,x,x,x,x,x),A.E(A.G9(D.TJ,!0,x,!1,C.a4Z,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.l,x,C.e,C.i,0,x,x),D.TJ,x,g,C.aq2,0,e,f)},
$C:"$4",
$R:4,
$S:423}
B.diz.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.fOr.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.eZ,y.m).w,t=this.a,s=t?C.j1:C.c,r=A.n(28),q=A.q(v,D.bCD,C.f,v,v,D.bbC,v,v,v,v,D.apO,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aT
o=A.aO(v,C.M,!1,v,!0,C.t,v,A.aQ(),p,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.n(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c48,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.an,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aT
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.q(v,A.w(A.a([q,new A.C(C.Dw,A.w(A.a([o,C.ae,A.aO(v,C.M,!1,v,!0,C.t,v,A.aQ(),x,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.n(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.auK,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.an,v,v,v,v),C.by,A.A(A.a([A.E(A.dV(C.dy,new B.fOp(d),v),1),C.ar,A.E(A.bI(D.ha1,v,new B.fOq(p,x,d),A.bp(C.b8,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.l,v,C.e,C.i,0,v,v)],w),C.l,v,C.e,C.i,0,C.p),v)],w),C.l,v,C.e,C.P,0,C.p),C.f,v,v,new A.p(s,v,v,r,v,v,C.m),v,v,v,C.HY,v,v,v,v),v)},
$S:65}
B.fOp.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.fOq.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.M(y.q).f.U(D.fGV)
return}x=w.b.a.a
A.a6(w.c,!1).N(new B.aFV(v,x))},
$S:0}
B.fOV.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.eZ,y.m).w,u=x.a,t=u?C.j1:C.c,s=A.n(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.q(w,A.w(A.a([A.q(w,D.bCt,C.f,w,w,D.bd6,w,w,w,w,D.apO,w,w,1/0),new A.C(C.Dw,A.w(A.a([A.aO(w,C.M,!1,w,!0,C.t,w,A.aQ(),r,w,w,w,w,w,2,B.hud(u,"Organization name",C.Iu,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.T,A.aO(w,C.M,!1,w,!0,C.t,w,A.aQ(),q,w,w,w,w,w,2,B.hud(u,"Access code",C.mE,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.T,A.aO(w,C.M,!1,w,!0,C.t,w,A.aQ(),p,w,w,w,w,w,2,B.hud(u,"Member password",C.Eh,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.by,A.bI(D.hiJ,w,new B.fOU(r,q,p,d),A.bp(C.aB,w,w,w,w,C.hw,w,w,w,w,w,w))],o),C.l,w,C.e,C.i,0,C.p),w)],o),C.l,w,C.e,C.P,0,C.p),C.f,w,w,new A.p(t,w,w,s,w,w,C.m),w,w,w,C.HY,w,w,w,w),w)},
$S:65}
B.fOU.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.M(y.q).f.U(D.fH_)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a6(v.d,!1).N(new B.aJa(u,x,w))},
$S:0}
B.ci1.prototype={
$1(d){var x=0,w=A.j(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$$1=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!y.f.b(d)){v=null
x=1
break}l=J.a0(d)
k=l.h(d,"name")
r=J.k(k==null?"file":k)
k=l.h(d,"mime")
q=J.k(k==null?"application/octet-stream":k)
l=l.h(d,"url")
j=J.k(l==null?"":l)
p=C.a.Y(j,"http")?A.cI(j,0,null):s.b.aY(j)
u=4
x=7
return A.b(A.uT(p,null).d5(0,C.a21),$async$$1)
case 7:o=f
if(o.b!==200||o.w.length===0){v=null
x=1
break}l=new Uint8Array(A.cd(o.w))
k=s.d
k=k.length!==0?k:null
x=8
return A.b(B.CL(l,s.c,k,q,r,"Received via QR"),$async$$1)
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
m=A.ad(h)
$.an.$1("[doc share lan web] "+A.v(r)+": "+A.v(m))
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
B.ci7.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.ci8.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.ci9.prototype={
$1(d){return d.b},
$S:z+2}
B.ci3.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.ci4.prototype={
$1(d){return d.b},
$S:z+2}
B.ci2.prototype={
$1(d){return A.a1(y.f.a(d),y.N,y.z)},
$S:14}
B.ci5.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.ci6.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.haD.prototype={
$1(d){return new B.X3(this.a,null)},
$S:z+11}
B.haE.prototype={
$1(d){return new B.X7(this.a,this.b,this.c,null)},
$S:z+12}
B.e5G.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.e6P.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.e6Q.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.e6R.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.e6O(x,d))},
$S:2}
B.e6O.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e6S.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e6T.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.e6U.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.e6V.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e6W.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.e6X.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e7_.prototype={
$3(d,e,f){return A.d3(A.dQ(f,new A.m(0,(1-e)*14)),e)},
$S:91}
B.e6Y.prototype={
$1(d){var x=this.a
return x.f?null:x.a1n()},
$S:2}
B.e6Z.prototype={
$1(d){var x,w,v=null,u=A.n(11),t=C.aB.j(this.a?0.22:0.12),s=d.c
if(C.a.Y(s,"image/")||d.n4(D.U1))s=C.vF
else s=C.a.Y(s,"video/")||d.n4(D.nw)?C.rG:D.at2
x=this.b.a
w=y.p
return new A.C(C.k_,A.A(A.a([A.q(v,A.V(s,C.aB,v,v,v,18),C.f,v,v,new A.p(t,v,v,u,v,v,C.m),v,36,v,v,v,v,v,36),C.ar,A.E(A.w(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.l(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.O,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.gatR(),v,v,v,v,v,v,A.l(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.i,0,C.p),1)],w),C.l,v,C.e,C.i,0,v,v),v)},
$S:z+13}
B.e5H.prototype={
$0(){return this.a.r=!0},
$S:0}
B.e5I.prototype={
$0(){return this.a.r=!1},
$S:0}
B.cib.prototype={
$2(d,e){return new A.bw(J.k(d),J.k(e),y.M)},
$S:101}
B.cic.prototype={
$2(d,e){return new A.bw(J.k(d),J.k(e),y.M)},
$S:101}
B.hbE.prototype={
$2(d,e){return e===this.a},
$S:252}
B.fGC.prototype={
$1(d){return J.k(d)},
$S:15}
B.fMx.prototype={
$1(d){var x=this.b
B.ioT(C.Ij.ga9m(this.a)).bB(x.gD6(x),y.H)},
$S:133}
B.fMy.prototype={
$1(d){return this.a.dh(0,null)},
$S:133}
B.fMz.prototype={
$0(){return null},
$S:12}
B.ciq.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fMA.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a1(y.f.a(d),y.N,y.z),o=p.h(0,"id")
o=J.k(o==null?"":o)
x=p.h(0,"name")
x=J.k(x==null?"file":x)
w=p.h(0,"mime")
w=J.k(w==null?"application/octet-stream":w)
v=A.aJ(p.h(0,"sizeBytes"))
v=v==null?q:C.h.L(v)
if(v==null)v=0
u=p.h(0,"createdAt")
u=J.k(u==null?new A.W(Date.now(),0,!1).aa().ag():u)
t=p.h(0,"note")
t=t==null?q:J.k(t)
s=p.h(0,"fromSender")
s=s==null?q:J.k(s)
r=p.h(0,"shortCode")
r=r==null?q:J.k(r)
p=p.h(0,"stashToken")
return new B.jX(o,x,w,v,u,t,s,r,p==null?q:J.k(p))},
$S:z+14}
B.fR6.prototype={
$1(d){return d.ak()},
$S:z+15}
B.fKH.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fKI.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.civ.prototype={
$1(d){return C.a.Y(d.c,"video/")||d.n4(D.nw)},
$S:z+1}
B.hg0.prototype={
$1(d){return new B.a0y(this.a,null)},
$S:z+16}
B.diu.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fO()},
$S:7}
B.dis.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a6(w,!1).N(x)
return null},
$S:2}
B.dit.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.e6N.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a3J()},
$S:11}
B.e6a.prototype={
$0(){var x=J.bKY(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e6b.prototype={
$0(){var x=J.bKY(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e5K.prototype={
$0(){var x=this.a,w=C.d.bl(x.d,new B.e5J(this.b))
if(w>=0){x=x.d
x[w]=x[w].aIX(this.c)}},
$S:0}
B.e5J.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e5L.prototype={
$0(){var x=J.bKY(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e5Q.prototype={
$0(){var x=this.a,w=C.d.bl(x.d,new B.e5P(this.b))
if(w>=0){x=x.d
x[w]=x[w].aIX(this.c)}},
$S:0}
B.e5P.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e6B.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.e6C.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.e67.prototype={
$1(d){return new B.X4(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.e64.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.JO(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.X8(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uU(),$async$$0)
case 5:s=J.a0(t)
x=s.gcp(t)?6:7
break
case 6:x=8
return A.b(r.a3U(s.gI(t)),$async$$0)
case 8:case 7:r.iB(s.gau(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e5O.prototype={
$1(d){this.a.afc(d,"No files selected.","Added")},
$S:456}
B.e6f.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a7(0)
else w.u(0,new A.O(x,new B.e6e(),A.T(x).k("O<1,o>")))},
$S:0}
B.e6e.prototype={
$1(d){return d.a},
$S:z+2}
B.e5U.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.ya.cr().d56(C.a3U,!0),$async$$0)
case 7:r=e
o=r
q=o==null?null:J.eF(o.a)
o=q
if((o==null?null:o.c)!=null){o=q.c
o.toString
o=!C.aI.gau(o)}else o=!1
if(o){o=q.c
o.toString
k=A.k1(o,0,null)}u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.ad(j)
$.an.$1("[doc share import] "+A.v(p))
x=6
break
case 3:x=2
break
case 6:if(k==null||C.a.i(k).length===0){s.a.iB("Could not read file.")
x=1
break}m=C.a.i(k)
if(!C.a.q(m,"ngmyDocShareBundle")&&!C.a.Y(m,"NGMYDOCSYNC")&&!C.a.Y(m,"{")){s.a.iB("That is a regular file. Tap + Add to upload photos, videos, or documents.")
x=1
break}o=s.a
x=8
return A.b(B.asP(null,m,o.a.c),$async$$0)
case 8:l=e
if(l==null||J.ch(l)){o.iB("Could not import \u2014 use a Doc Share file or scan a QR code.")
x=1
break}x=9
return A.b(o.uU(),$async$$0)
case 9:o.iB("Imported "+J.ab(l)+" file(s).")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$0,w)},
$S:1}
B.e6y.prototype={
$1(d){return new B.Rw(this.a.a.c,this.b,null)},
$S:z+7}
B.e6z.prototype={
$1(d){return new B.a0A(this.a.a.c,this.b,null)},
$S:z+18}
B.e6A.prototype={
$1(d){return new B.a0x(this.a.a.c,this.b,null)},
$S:z+19}
B.e65.prototype={
$1(d){return new B.Rw(this.a.a.c,this.b,null)},
$S:z+7}
B.e66.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.X(0,w)
else x.K(0,w)},
$S:0}
B.e6r.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.JO(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a9G(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iB("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.cy0(),$async$$0)
case 5:x=6
return A.b(p.uU(),$async$$0)
case 6:r=A.T(t).k("O<1,o>")
r=new A.O(new A.O(t,new B.e6n(p),r),new B.e6o(),r.k("O<aj.E,o>")).c1(0,new B.e6p())
q=A.B(r,r.$ti.k("L.E"))
t=p.c
t.toString
x=7
return A.b(A.a6(t,!1).ca(A.e5(new B.e6q(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.q_(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.Xe(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6n.prototype={
$1(d){var x=this.a,w=C.d.bl(x.d,new B.e6m(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.e6m.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e6o.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.e6p.prototype={
$1(d){return d.length!==0},
$S:3}
B.e6q.prototype={
$1(d){var x=this.a
return new B.a0C(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.e6s.prototype={
$1(d){return d.a},
$S:z+2}
B.e6t.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.e6l.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.aB.j(0.35),q=A.at(A.q(v,v,C.f,v,v,new A.p(t[4].j(0.35),v,v,A.n(99),v,v,C.m),v,4,v,C.kN,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.l(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.gatR(),v,v,v,v,v,v,A.l(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.Y(p.c,"video/")
w=!x||p.n4(D.nw)?C.u2:C.ok
p=!x||p.n4(D.nw)?"Play video":"View"
return new A.bP(new A.p(s,v,new A.bE(new A.ax(r,1,C.r,-1),C.a1,C.a1,C.a1),C.lv,v,v,C.m),C.bn,A.bm(!0,new A.C(C.Dr,A.w(A.a([q,o,t,C.az,B.a0B(!1,u,!1,w,p,new B.e6g(d),v),B.a0B(!1,u,!1,C.jJ,"Share via QR",new B.e6h(d),"Letters/numbers QR code"),B.a0B(!1,u,!1,D.a53,"Send to their Code",new B.e6i(d),"Enter someone else's personal code"),B.a0B(!1,u,!1,C.hR,"Download / save",new B.e6j(d),v),C.aj,B.a0B(!1,u,!0,C.es,"Delete",new B.e6k(d),v)],y.p),C.al,v,C.e,C.P,0,C.p),v),!0,!1,C.ag,!0,!0),v)},
$S:570}
B.e6g.prototype={
$0(){A.a6(this.a,!1).N("view")
return null},
$S:0}
B.e6h.prototype={
$0(){A.a6(this.a,!1).N("qr")
return null},
$S:0}
B.e6i.prototype={
$0(){A.a6(this.a,!1).N("send_my_code")
return null},
$S:0}
B.e6j.prototype={
$0(){A.a6(this.a,!1).N("save")
return null},
$S:0}
B.e6k.prototype={
$0(){A.a6(this.a,!1).N("delete")
return null},
$S:0}
B.e5R.prototype={
$1(d){return d.a},
$S:z+2}
B.e5S.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.e5T.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a9I(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.HQ(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.q_(s.c,s.f),$async$$0)
case 4:u.iB(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e5N.prototype={
$1(d){var x=this.a
x.uV(new B.e5M(x,d,this.b),"Preparing\u2026")},
$S:456}
B.e5M.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iB("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.X8(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ch(s)){t.iB("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bJS(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iB("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e68.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.e69.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aL(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gO(s)
x=4
return A.b(B.hoI(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e62.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.HO(new B.e5Z(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iB("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cf(null,null,!1,null,new B.e6_(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.e60(s))
case 5:x=8
return A.b(r.b.i6(0,C.HS,new B.e61()),$async$$0)
case 8:t=e
if(s.c==null){x=1
break}q=J.a0(t)
if(q.gau(t)){s.iB("Video transfer incomplete. Sender must keep their QR screen open.")
x=1
break}x=9
return A.b(s.uU(),$async$$0)
case 9:s.iB("Received "+q.gI(t)+" video(s) to this phone.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e5Z.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.e5W(x,d,e))},
$S:199}
B.e5W.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.e6_.prototype={
$1(d){return new B.aeV(this.a.a,null)},
$S:z+21}
B.e60.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.e61.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.e63.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.JV(o)!=null?3:4
break
case 3:x=5
return A.b(B.a9w(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b6I(B.JV(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.asP(new B.e5X(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ch(r)){if(B.hoH(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.Y(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iB(q)
x=1
break}x=10
return A.b(s.uU(),$async$$0)
case 10:o=J.cK(r)
p=o.f_(r,new B.e5Y()).gI(0)
s.iB(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e5X.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.e5V(x,d,e))},
$S:199}
B.e5V.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.e5Y.prototype={
$1(d){return C.a.Y(d.c,"video/")||d.n4(D.nw)},
$S:z+1}
B.e6d.prototype={
$1(d){return new B.a0D(this.a.a.c,null)},
$S:z+23}
B.e6c.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b40(u.a.c,v.b),$async$$0)
case 2:t.iB(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6x.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bP(new A.p(v[2],x,new A.bE(new A.ax(C.aB.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.lv,x,x,C.m),C.bn,A.bm(!0,new A.C(C.Dr,A.w(A.a([A.at(A.q(x,x,C.f,x,x,new A.p(v[4].j(0.35),x,x,A.n(99),x,x,C.m),x,4,x,C.kN,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.l(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.az,B.a0B(!0,w,!1,C.mE,"My Code",new B.e6u(d),"Your personal code & QR \u2014 others send docs to you"),B.a0B(!1,w,!1,D.a53,"Send to their Code",new B.e6v(this.a,d),"Enter someone else's 5-digit code + letter"),B.a0B(!1,w,!1,W.At,"Import backup",new B.e6w(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.P,0,C.p),x),!0,!1,C.ag,!0,!0),x)},
$S:570}
B.e6u.prototype={
$0(){A.a6(this.a,!1).N("my_code")
return null},
$S:0}
B.e6v.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.bKs()},
$S:0}
B.e6w.prototype={
$0(){A.a6(this.a,!1).N("import")
return null},
$S:0}
B.e6K.prototype={
$4(d,e,f,g){var x=null
return A.A(A.a([A.K4(D.TJ,x,C.a4Z,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.l(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d4(C.d.gH(D.TJ).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.l,x,C.e,C.i,0,x,x)},
$C:"$4",
$R:4,
$S:597}
B.e6I.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.e6J.prototype={
$0(){this.a.alY()
return null},
$S:0}
B.e6L.prototype={
$3(d,e,f){return A.d3(A.dQ(f,new A.m(0,(1-e)*10)),e)},
$S:91}
B.e6M.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.aeX(e,w,v,this.b,x.e,x.cgp(w),new B.e6E(x,w),new B.e6F(x,v,w),new B.e6G(x,w),new B.e6H(x,w),null)},
$S:z+24}
B.e6E.prototype={
$0(){this.a.aj6(this.b)
return null},
$S:0}
B.e6F.prototype={
$0(){var x=this.a
return x.l(new B.e6D(x,this.b,this.c))},
$S:0}
B.e6D.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.X(0,w)
else x.K(0,w)},
$S:0}
B.e6G.prototype={
$0(){this.a.PT(this.b)
return null},
$S:0}
B.e6H.prototype={
$0(){this.a.alL(this.b)
return null},
$S:0}
B.diq.prototype={
$3(d,e,f){return A.d3(A.dQ(f,new A.m(0,(1-e)*18)),e)},
$S:91}
B.dir.prototype={
$3(d,e,f){return A.e1(C.z,f,e,null,null)},
$S:111}
B.diO.prototype={
$3(d,e,f){return A.d3(A.dQ(f,new A.m(0,(1-e)*14)),e)},
$S:91}
B.diN.prototype={
$1(d){return this.a.y.$0()},
$S:87}
B.diK.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.diL.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.diM.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.diI.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aI.gau(w))return A.hb(w,C.z,x,new B.diG(this.a),C.hD,C.dE,!0,x,!1,x,x)
$.aS.T$.push(new B.diH(this.a))
return C.bL},
$S:148}
B.diG.prototype={
$3(d,e,f){$.aS.T$.push(new B.diE(this.a))
return C.bL},
$S:206}
B.diE.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.diB(x))},
$S:7}
B.diB.prototype={
$0(){return this.a.w=!0},
$S:0}
B.diH.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.diD(x))},
$S:7}
B.diD.prototype={
$0(){return this.a.w=!0},
$S:0}
B.diJ.prototype={
$3(d,e,f){$.aS.T$.push(new B.diF(this.a))
return C.bL},
$S:206}
B.diF.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.diC(x))},
$S:7}
B.diC.prototype={
$0(){return this.a.w=!0},
$S:0}
B.din.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.dim(x,d))},
$S:1835}
B.dim.prototype={
$0(){return this.a.f=this.b===C.wh},
$S:0}
B.dio.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.dil(x,d))},
$S:7}
B.dil.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.dip.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.dik(x,d))},
$S:7}
B.dik.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dig.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.dih.prototype={
$0(){return this.a.e=!1},
$S:0}
B.dii.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.dij.prototype={
$1(d){return this.a.d.ON(0,A.dx(0,0,0,C.h.S(d),0,0))},
$S:6}
B.dj0.prototype={
$0(){var x=this.a.a
return B.ti(x.c,x.d)},
$S:1836}
B.dj1.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.dj2.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.dj3.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dj4.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.dj5.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.dj7.prototype={
$0(){var x=this.a
x.l(new B.dj6(x))},
$S:0}
B.dj6.prototype={
$0(){var x=this.a.d
if(x.a.f)x.ht(0)
else x.qN(0)},
$S:0}
B.diX.prototype={
$1(d){return this.a.SS(this.b)},
$S:11}
B.diY.prototype={
$1(d){return this.a.SR(this.b)},
$S:11}
B.diP.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.diQ.prototype={
$0(){return this.a.r=!0},
$S:0}
B.diR.prototype={
$1(d){return D.hV2},
$S:z+25}
B.diW.prototype={
$2(d,e){if(d)B.Xe()},
$S:134}
B.diS.prototype={
$0(){return this.a.acY(this.b)},
$S:0}
B.diT.prototype={
$0(){return this.a.acV(this.b)},
$S:0}
B.diU.prototype={
$0(){return this.a.ahs(this.b)},
$S:0}
B.diV.prototype={
$0(){return this.a.a4x(this.b)},
$S:0}
B.dif.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.dj_.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qQ(),$async$$0)
case 2:u.l(new B.diZ(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.diZ.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cix.prototype={
$1(d){return C.a.Y(d.c,"video/")||d.n4(D.nw)},
$S:z+1}
B.ciy.prototype={
$1(d){var x=d.b,w=A.ag("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aD(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.ciw.prototype={
$2(d,e){return this.bqO(d,e)},
bqO(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.Xf(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1837}
B.fQG.prototype={
$1(d){if(d===D.abN&&(this.a.a.a&30)===0)this.a.hb(0)},
$S:z+27}
B.fQH.prototype={
$0(){},
$S:12}
B.fRk.prototype={
bss(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.fDC(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a7(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.hGp(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bss(d,e)},
$S:794}
B.fRj.prototype={
$1(d){var x=this
d.b=new B.fRi(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fRi.prototype={
$1(d){return this.bsr(d)},
bsr(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
return A.b(B.b41(n,m),$async$$1)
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
q=J.k(n==null?"":n)
x=J.z(q,"meta")?13:15
break
case 13:n=J.t(r,"name")
n=J.k(n==null?"file":n)
m=J.t(r,"mime")
x=16
return A.b(s.c.$2(n,J.k(m==null?"application/octet-stream":m)),$async$$1)
case 16:x=14
break
case 15:x=J.z(q,"done")?17:18
break
case 17:n=s.a
m=n.a
l=s.b
x=19
return A.b(B.fDC(l,n.b,m,n.c,s.d),$async$$1)
case 19:p=f
n.c=null
l.a7(0)
if(p!=null){s.e.push(p)
s.f.$2(++n.d,s.r)}n=s.w
if((n.a.a&30)===0)n.dh(0,s.e)
case 18:case 14:u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.ad(j)
$.an.$1("[doc share webrtc recv] "+A.v(o))
n=s.a
m=n.c
x=m!=null?20:21
break
case 20:x=22
return A.b(B.a9F(m),$async$$1)
case 22:n.c=null
case 21:n=s.w
if((n.a.a&30)===0)n.dh(0,s.e)
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$1,w)},
$S:z+29};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aDc.prototype,"gcoq","Ss",0)
x(v,"gcpl","L3",0)
x(v,"gcoQ","zt",0)
x(v=B.aHi.prototype,"gcgj","ahq",0)
x(v,"gcgk","a1m",0)
x(v,"gcEH","alr",0)
x(v=B.aHl.prototype,"gcgl","a1n",0)
x(v,"gcEI","a4V",0)
x(B.aHj.prototype,"gcgm","ahr",0)
x(B.aDb.prototype,"gcgr","cgs",4)
x(v=B.aHk.prototype,"gcoR","a2J",0)
x(v,"gcDb","cDc",4)
x(v,"gb7O","aDi",0)
x(v,"gcGc","alS",0)
x(v,"gbX6","a_1",0)
x(v,"gcgq","FL",0)
x(B.aDd.prototype,"gbbE","a4U",0)
x(B.aDa.prototype,"gcgt","a1o",0)
x(v=B.aDg.prototype,"gb6v","cn_",4)
x(v,"gcgn","ahu",0)
x(v=B.aDe.prototype,"gcC5","a4D",0)
x(v,"gb4j","aht",0)
w(B.aD9.prototype,"gaBD","aBE",8)
x(v=B.aDf.prototype,"gcrJ","ajD",0)
x(v,"gbWA","adO",0)
w(v,"gaBD","aBE",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aG,[B.cwH,B.ac4,B.axq,B.aFV,B.aJa,B.jX,B.aeD,B.bBs,B.Gn,B.Zw])
w(B.cwI,B.cwH)
w(B.b9d,B.ac4)
x(A.ht,[B.cwD,B.cwE,B.cwF,B.cwC,B.cwG,B.cwJ,B.cwK,B.cwL,B.cwM,B.cwN,B.cwO,B.cwP,B.cwQ,B.fJF,B.haq,B.has,B.har,B.haF,B.haG,B.fMj,B.div,B.dix,B.diw,B.diA,B.fOr,B.fOV,B.ci1,B.ci8,B.ci9,B.ci4,B.ci2,B.ci5,B.ci6,B.haD,B.haE,B.e6R,B.e7_,B.e6Y,B.e6Z,B.fGC,B.fMx,B.fMy,B.ciq,B.fMA,B.fR6,B.fKH,B.fKI,B.civ,B.hg0,B.diu,B.dis,B.e6N,B.e5J,B.e5P,B.e67,B.e5O,B.e6e,B.e6y,B.e6z,B.e6A,B.e65,B.e6n,B.e6m,B.e6o,B.e6p,B.e6q,B.e6s,B.e6t,B.e6l,B.e5R,B.e5S,B.e5N,B.e68,B.e6_,B.e5Y,B.e6d,B.e6x,B.e6K,B.e6L,B.diq,B.dir,B.diO,B.diN,B.diI,B.diG,B.diE,B.diH,B.diJ,B.diF,B.din,B.dio,B.dip,B.dij,B.diX,B.diY,B.diR,B.cix,B.ciy,B.fQG,B.fRj,B.fRi])
w(B.b9e,B.axq)
x(A.j1,[B.hap,B.diy,B.diz,B.fOp,B.fOq,B.fOU,B.e5G,B.e6P,B.e6Q,B.e6O,B.e6S,B.e6T,B.e6U,B.e6V,B.e6W,B.e6X,B.e5H,B.e5I,B.fMz,B.dit,B.e6a,B.e6b,B.e5K,B.e5L,B.e5Q,B.e6B,B.e6C,B.e64,B.e6f,B.e5U,B.e66,B.e6r,B.e6g,B.e6h,B.e6i,B.e6j,B.e6k,B.e5T,B.e5M,B.e69,B.e62,B.e5W,B.e60,B.e61,B.e63,B.e5V,B.e6c,B.e6u,B.e6v,B.e6w,B.e6I,B.e6J,B.e6E,B.e6F,B.e6D,B.e6G,B.e6H,B.diK,B.diL,B.diM,B.diB,B.diD,B.diC,B.dim,B.dil,B.dik,B.dig,B.dih,B.dii,B.dj0,B.dj1,B.dj2,B.dj3,B.dj4,B.dj5,B.dj7,B.dj6,B.diP,B.diQ,B.diS,B.diT,B.diU,B.diV,B.dif,B.dj_,B.diZ,B.fQH])
x(A.lp,[B.aeW,B.P3,B.ac5,B.Qf,B.Zv,B.Qe,B.Go])
x(A.af,[B.a0z,B.X3,B.X7,B.X4,B.a0y,B.X5,B.a0A,B.a0x,B.Rw,B.a0C,B.a0w,B.a0D])
x(A.ai,[B.aDc,B.aHi,B.aHl,B.aHj,B.aDb,B.aHk,B.aDd,B.aDa,B.aDg,B.aDe,B.aD9,B.aDf])
x(A.aw,[B.afp,B.aD8,B.biP,B.aeX,B.aeV,B.biQ])
x(A.j2,[B.ci7,B.ci3,B.cib,B.cic,B.hbE,B.e5Z,B.e5X,B.e6M,B.diW,B.ciw,B.fRk])
x(A.js,[B.bom,B.bB3])})()
A.jk(b.typeUniverse,JSON.parse('{"b9d":{"ac4":[]},"b9e":{"axq":[]},"a0z":{"af":[],"x":[]},"aDc":{"ai":["a0z"]},"afp":{"aw":[],"x":[]},"X3":{"af":[],"x":[]},"X7":{"af":[],"x":[]},"aHi":{"ai":["X3"]},"aHl":{"ai":["X7"]},"bom":{"js":[]},"X4":{"af":[],"x":[]},"aHj":{"ai":["X4"]},"a0y":{"af":[],"x":[]},"X5":{"af":[],"x":[]},"aeX":{"aw":[],"x":[]},"a0A":{"af":[],"x":[]},"a0x":{"af":[],"x":[]},"Rw":{"af":[],"x":[]},"a0C":{"af":[],"x":[]},"aeV":{"aw":[],"x":[]},"a0w":{"af":[],"x":[]},"a0D":{"af":[],"x":[]},"aDb":{"ai":["a0y"]},"bB3":{"js":[]},"aHk":{"ai":["X5"]},"aD8":{"aw":[],"x":[]},"biP":{"aw":[],"x":[]},"aDd":{"ai":["a0A"]},"aDa":{"ai":["a0x"]},"aDg":{"ai":["Rw"]},"aDe":{"ai":["a0C"]},"aD9":{"ai":["a0w"]},"aDf":{"ai":["a0D"]},"biQ":{"aw":[],"x":[]}}'))
var y=(function rtii(){var x=A.as
return{J:x("n2"),k:x("No()"),o:x("bl<o,o>"),F:x("rU"),g:x("az<jX?>"),x:x("az<~>"),V:x("N<ac>"),O:x("N<u>"),W:x("N<bn>"),Y:x("N<a9<o,P>>"),t:x("N<a9<o,@>>"),r:x("N<jX>"),w:x("N<+file,name(mn,o)>"),u:x("N<d4>"),s:x("N<o>"),E:x("N<js>"),a:x("N<dG>"),p:x("N<x>"),Z:x("N<G>"),G:x("bn"),A:x("cB<ai<af>>"),n:x("ah<jX>"),j:x("ah<@>"),I:x("ah<G>"),M:x("bw<o,o>"),P:x("a9<o,@>"),f:x("a9<@,@>"),m:x("it"),e:x("iRy"),af:x("FA"),U:x("jX"),b:x("cs"),C:x("aG"),aK:x("x4"),ab:x("Gn"),br:x("axq"),v:x("Zw"),N:x("o"),X:x("bq<F>"),Q:x("mz"),D:x("dG"),aw:x("b9<o>"),cd:x("X<a9<o,@>>"),c7:x("x"),ch:x("cc<ah<jX>>"),aW:x("cc<dG?>"),aY:x("cc<~>"),cx:x("aeW"),b1:x("bo<ah<jX>>"),cf:x("bo<dG?>"),d4:x("bo<~>"),c4:x("aFV"),bG:x("aJa"),q:x("l7"),B:x("qe<Gn>"),c6:x("qe<ac5>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bn?"),_:x("ah<jX>?"),aL:x("ah<@>?"),h:x("a9<o,@>?"),l:x("jX?"),R:x("aG?"),c:x("Zw?"),d:x("+answerQr,transfer(o,az<ah<jX>>)?"),cw:x("+qrPayload,token,usesRemaining(o,o,G)?"),L:x("+fileCount,mode,qrPayload(G,P3,o)?"),aX:x("+fileCount,qrPayload,token(G,o,o)?"),T:x("o?"),K:x("dG?"),cm:x("aeD?"),bk:x("aFV?"),ag:x("aJa?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ba0=new A.ax(C.aB,2,C.r,-1)
D.ce7=new A.a7(C.a5,C.a9,C.w,C.a72,null,null)
D.bbC=new A.p(null,null,null,C.n2,null,D.ce7,C.m)
D.bd6=new A.p(null,null,null,C.n2,null,E.Je,C.m)
D.ait=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.ajZ=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.al0=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.amR=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.h4x=new A.D("Your team portal",null,C.dw,null,null,null,null,null,null,null,null,null)
D.hjI=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.du4=x([D.h4x,C.aj,D.hjI],y.p)
D.bCj=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.du4,null)
D.hon=new A.D("Create your organization",null,C.fV,null,null,null,null,null,null,null,null,null)
D.h9c=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.dN9=x([D.hon,C.aj,D.h9c],y.p)
D.bCt=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.dN9,null)
D.hkn=new A.D("Team Member sign-in",null,C.fV,null,null,null,null,null,null,null,null,null)
D.hdd=new A.D("Enter the access code and password from your organization.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.dKA=x([D.hkn,C.aj,D.hdd],y.p)
D.bCD=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.dKA,null)
D.bIV=new A.R(16,10,16,28)
D.bKm=new A.R(20,0,20,16)
D.bKT=new A.R(20,8,20,16)
D.apO=new A.R(24,22,24,20)
D.a53=new A.a_(63394,"MaterialIcons",!1)
D.at2=new A.a_(63515,"MaterialIcons",!1)
D.bYs=new A.a_(983813,"MaterialIcons",!1)
D.bVz=new A.a_(62867,"MaterialIcons",!1)
D.bZv=new A.ae(D.bVz,44,C.c,null,null,null)
D.c_C=new A.ae(C.k1,null,C.ab,null,null,null)
D.c11=new A.ae(C.jK,18,null,null,null,null)
D.c2V=new A.ae(D.a53,26,C.c,null,null,null)
D.c3x=new A.ae(C.E8,null,null,null,null,null)
D.c48=new A.ae(C.Ee,null,null,null,null,null)
D.c5m=new A.ae(A_.a5e,null,null,null,null,null)
D.c5J=new A.ae(C.i7,16,null,null,null,null)
D.c9s=new A.ae(C.u1,16,null,null,null,null)
D.bZN=new A.ae(C.mE,null,null,null,null,null)
D.cak=new A.ee(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bZN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c4H=new A.ae(C.Iu,null,null,null,null,null)
D.cap=new A.ee(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c4H,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c_9=new A.ae(C.Eh,null,null,null,null,null)
D.caA=new A.ee(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c_9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.d_R=x([C.fC,C.b8,C.aB],y.O)
D.cg5=new A.a7(C.ax,C.aC,C.w,D.d_R,null,null)
D.d_b=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.TJ=x([C.fC,C.aB],y.O)
D.U1=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.nw=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dE3=x([C.nd,C.aB],y.O)
D.eE9={iceServers:0}
D.aP4={urls:0}
D.dR5=new A.bl(D.aP4,["stun:stun.l.google.com:19302"],y.o)
D.dR4=new A.bl(D.aP4,["stun:stun1.l.google.com:19302"],y.o)
D.dig=x([D.dR5,D.dR4],A.as("N<a9<o,o>>"))
D.dQ9=new A.bl(D.eE9,[D.dig],A.as("bl<o,@>"))
D.Kp=new B.P3(0,"lanDirect")
D.Vp=new B.P3(1,"cloudStash")
D.e7e=new B.P3(2,"inlineInstant")
D.Vq=new B.P3(3,"webrtcLink")
D.Bd=new B.P3(4,"videoCloud")
D.hjH=new A.D("Receive file",null,C.nH,null,null,null,null,null,null,null,null,null)
D.cPF=x([E.auT,C.aa,D.hjH],y.p)
D.fxn=new A.bZ(C.aJ,C.ba,C.i,C.l,null,C.p,null,0,D.cPF,null)
D.eLN=new A.C(C.cq,D.fxn,null)
D.fVK=new A.H(!0,C.c,null,null,null,null,null,C.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.JJ,null,null,null)
D.h5a=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fVK,null,C.K,null,null,null,null,null,null,null)
D.eKU=new A.C(C.zK,D.h5a,null)
D.bhI=new A.cq(C.z,null,null,D.eKU,null)
D.eS7=new A.cS(0,null,0,28,null,null,D.bhI,null)
D.eSr=new B.ac5(0,"RTCDataChannelConnecting")
D.aUC=new B.ac5(1,"RTCDataChannelOpen")
D.aUD=new B.ac5(3,"RTCDataChannelClosed")
D.eSs=new B.Go(0,"RTCIceConnectionStateNew")
D.eSt=new B.Go(1,"RTCIceConnectionStateChecking")
D.eSu=new B.Go(2,"RTCIceConnectionStateCompleted")
D.eSv=new B.Go(3,"RTCIceConnectionStateConnected")
D.eSw=new B.Go(4,"RTCIceConnectionStateCount")
D.eSx=new B.Go(5,"RTCIceConnectionStateFailed")
D.eSy=new B.Go(6,"RTCIceConnectionStateDisconnected")
D.aUE=new B.Go(7,"RTCIceConnectionStateClosed")
D.aUF=new B.Zv(0,"RTCIceGatheringStateNew")
D.eSz=new B.Zv(1,"RTCIceGatheringStateGathering")
D.abN=new B.Zv(2,"RTCIceGatheringStateComplete")
D.abO=new B.Qe(0,"RTCPeerConnectionStateClosed")
D.aUG=new B.Qe(1,"RTCPeerConnectionStateFailed")
D.aUH=new B.Qe(2,"RTCPeerConnectionStateDisconnected")
D.aUI=new B.Qe(3,"RTCPeerConnectionStateNew")
D.aUJ=new B.Qe(4,"RTCPeerConnectionStateConnecting")
D.aUK=new B.Qe(5,"RTCPeerConnectionStateConnected")
D.eSA=new B.Qf(0,"RTCSignalingStateStable")
D.eSB=new B.Qf(1,"RTCSignalingStateHaveLocalOffer")
D.eSC=new B.Qf(2,"RTCSignalingStateHaveRemoteOffer")
D.eSD=new B.Qf(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eSE=new B.Qf(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aUL=new B.Qf(5,"RTCSignalingStateClosed")
D.fCy=new A.av(160,48)
D.biY=new A.fp(2,null,null,null,null,C.aB,null,null,null,null)
D.fE6=new A.a4(16,16,D.biY,null)
D.h8x=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fFA=new A.b4(D.h8x,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hgi=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fFE=new A.b4(D.hgi,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hpr=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fFL=new A.b4(D.hpr,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h86=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fGa=new A.b4(D.h86,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hkz=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aY1=new A.b4(D.hkz,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hm5=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fGE=new A.b4(D.hm5,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hqY=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fGV=new A.b4(D.hqY,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hoR=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fH_=new A.b4(D.hoR,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hq7=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fHN=new A.b4(D.hq7,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h6E=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fIk=new A.b4(D.h6E,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hie=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fIF=new A.b4(D.hie,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.haT=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fJb=new A.b4(D.haT,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hr2=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fJf=new A.b4(D.hr2,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h6U=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fJl=new A.b4(D.h6U,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h5x=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fJA=new A.b4(D.h5x,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h29=new A.D("NGMY DOC SHARE",null,C.aZu,null,null,null,null,null,null,null,null,null)
D.h3B=new A.D("Show this to sender",null,C.j_,null,null,null,null,null,null,null,null,null)
D.h4F=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.h9E=new A.D("Organization settings",null,C.cL,null,null,null,null,null,null,null,null,null)
D.ha1=new A.D("Sign in",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hb3=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.hbB=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.heu=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.hhl=new A.D("Send to their Doc Share",null,C.mW,null,null,null,null,null,null,null,null,null)
D.hhF=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.hi0=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.hiC=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.hiJ=new A.D("Create portal",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hj7=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fk,null,null,null,null,null,null,null,null,null)
D.hmC=new A.D("Share files & videos\nwith a scan.",null,C.aZx,null,null,null,null,null,null,null,null,null)
D.hmW=new A.D("Add files",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hV2=new B.a0w(null)
D.afe=new B.aeW(0,"docShare")
D.aff=new B.aeW(1,"gate")
D.Yu=new B.aeW(2,"gateNoIndividual")})();(function staticFields(){$.aS8=null
$.fAT=function(){var x=y.N
return A.S(x,x)}()
$.HD=A.S(y.N,y.D)
$.aj5=A.S(y.N,A.as("mn"))
$.SX=A.S(y.N,y.D)
$.fBD=A.S(y.N,A.as("aeD"))
$.cip=A.S(y.S,A.as("bBs"))
$.hGo=1
$.ixC=null
$.ixB=null
$.io9=null
$.huq=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iS3","i_2",()=>new B.cwI())
x($,"iPX","hyS",()=>C.a.q(A.by(A.by(A.by(A.Ia(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["y7PHpALcAoZuwE2Bt++wyIqp/DA="]=a.current})($__dart_deferred_initializers__);