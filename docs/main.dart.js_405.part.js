((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,W,L,X,M,B={cwX:function cwX(){},
ihY(d){var x=null,w=new B.b9h(d,D.eSu,new A.qe(x,x,y.c6),new A.qe(x,x,y.B))
w.bGe(d)
return w},
b9h:function b9h(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
cwS:function cwS(d){this.a=d},
cwT:function cwT(d){this.a=d},
cwU:function cwU(d){this.a=d},
cwR:function cwR(d){this.a=d},
cwV:function cwV(d){this.a=d},
ihZ(d,e){var x=y.N
x=new B.b9i(d,e,A.S(x,y.e),A.S(x,y.z))
x.bGf(d,e)
return x},
b9i:function b9i(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
cwY:function cwY(d){this.a=d},
cwZ:function cwZ(d){this.a=d},
cx_:function cx_(d){this.a=d},
cx0:function cx0(d){this.a=d},
cx1:function cx1(d){this.a=d},
cx2:function cx2(d){this.a=d},
cx3:function cx3(d){this.a=d},
cx4:function cx4(d){this.a=d},
huo(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.Y(A.be("IndexedDB not available"))
return C.xJ.HX(x,"ngmy_doc_share_v1",new B.fJV(),1)},
ioQ(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.cd(d))
if(y.J.b(d))return new Uint8Array(A.cd(J.eE(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.cd(A.w9(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.cd(d))
if(typeof d=="string")try{x=C.cM.aN(d)
return x}catch(w){return v}return v},
Tb(d,e){return B.iFy(d,e)},
iFy(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Tb=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aSb
x=7
return A.b(o==null?$.aSb=B.huo():o,$async$Tb)
case 7:s=g
r=new Uint8Array(A.cd(e))
q=J.mK(s,"blobs","readwrite")
C.iY.mv(J.mI(q,"blobs"),r,d)
x=8
return A.b(J.oY(q),$async$Tb)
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
return A.i($async$Tb,w)},
Ta(d){return B.iFx(d)},
iFx(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Ta=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aSb
x=7
return A.b(o==null?$.aSb=B.huo():o,$async$Ta)
case 7:s=f
r=J.mK(s,"blobs","readonly")
x=8
return A.b(C.iY.yx(J.mI(r,"blobs"),d),$async$Ta)
case 8:q=f
x=9
return A.b(J.oY(r),$async$Ta)
case 9:o=B.ioQ(q)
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
return A.i($async$Ta,w)},
ajN(d){return B.iFw(d)},
iFw(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$ajN=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aSb
x=7
return A.b(p==null?$.aSb=B.huo():p,$async$ajN)
case 7:s=f
r=J.mK(s,"blobs","readwrite")
C.iY.Hr(J.mI(r,"blobs"),d)
x=8
return A.b(J.oY(r),$async$ajN)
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
return A.i($async$ajN,w)},
fJV:function fJV(){},
irA(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.bup(w,v))}return u},
hXn(d,e){var x,w={},v=A.b05("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.haO(w,v,e)
C.xL.pe(v,"change",new B.haQ(w,v,!1))
C.xL.pe(v,"cancel",new B.haP(w))
$.eP.mX()
v.click()
A.bN(C.anS,new B.haN(w),y.H)},
haO:function haO(d,e,f){this.a=d
this.b=e
this.c=f},
haQ:function haQ(d,e,f){this.a=d
this.b=e
this.c=f},
haP:function haP(d){this.a=d},
haN:function haN(d){this.a=d},
Eg(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Eg=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd6()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gW3()?3:4
break
case 3:x=5
return A.b(B.hRC(e,d,s,!0,!1,f,g,h,!1,i),$async$Eg)
case 5:x=1
break
case 4:x=6
return A.b(B.SO(d,s,f,g,h,i),$async$Eg)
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
return A.b(B.fFb(s,d),$async$Eg)
case 14:x=12
return A.b(r.hRC(q,p,o,n,m,l,k,j,a1,i),$async$Eg)
case 12:x=8
break
case 10:x=15
return A.b(A.a6(e,!1).c8(A.e5(new B.hb2(s,i,d,f,g,h),!1,null,y.H)),$async$Eg)
case 15:x=8
break
case 11:x=16
return A.b(A.a6(e,!1).c8(A.e5(new B.hb3(s,i,d,f,g,h),!1,null,y.H)),$async$Eg)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$Eg,w)},
SO(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$SO=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b3Y(e),$async$SO)
case 3:u=k
x=4
return A.b(B.asI(d,e,!1),$async$SO)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.JX(e,d),$async$SO)
case 7:if(k){v=D.aff
x=1
break}x=8
return A.b(B.X7(e),$async$SO)
case 8:v=t?D.Yv:D.afg
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b3W(d,e)){v=D.aff
x=1
break}x=11
return A.b(B.X7(e),$async$SO)
case 11:v=t?D.Yv:D.afg
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hp0(d,e)){v=D.aff
x=1
break}x=14
return A.b(B.X7(e),$async$SO)
case 14:v=D.Yv
x=1
break
case 13:v=t?D.Yv:D.afg
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$SO,w)},
fFb(d,e){var x=0,w=A.j(y.y),v
var $async$fFb=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b3W(e,d)){v=!1
x=1
break}x=3
return A.b(B.b3Y(d),$async$fFb)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fFb,w)},
hRC(d,e,f,g,h,i,j,k,l,m){return A.a6(d,!1).c8(A.e5(new B.fMz(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hLP(d,e,f,g,h,i,j){return new B.a0A(e,j,d,g,h,i,f,null)},
fOF(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fOF=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.ay()
t=new A.au(C.aw,u)
s=new A.au(C.aw,u)
x=3
return A.b(A.bW(C.L,null,new B.fOI(A.Q(d).ax.a===C.I,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fOF)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fOF,w)},
fP9(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fP9=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.ay()
t=new A.au(C.aw,u)
s=new A.au(C.aw,u)
r=new A.au(C.aw,u)
x=3
return A.b(A.bW(C.L,null,new B.fPb(A.Q(d).ax.a===C.I,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fP9)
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
return A.i($async$fP9,w)},
huB(d,e,f,g){var x=null,w=A.V(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aT
return A.bB(x,new A.b6(4,A.o(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
h24(d,e){var x=0,w=A.j(y.H),v
var $async$h24=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.X7(e),$async$h24)
case 3:if(d.e==null){x=1
break}A.a6(d,!1).e3()
case 1:return A.h(v,w)}})
return A.i($async$h24,w)},
hb2:function hb2(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hb3:function hb3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aeX:function aeX(d,e){this.a=d
this.b=e},
fMz:function fMz(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a0A:function a0A(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aDf:function aDf(){this.c=this.a=this.d=null},
diN:function diN(d,e){this.a=d
this.b=e},
diK:function diK(d){this.a=d},
diM:function diM(d){this.a=d},
diL:function diL(d){this.a=d},
diP:function diP(){},
diO:function diO(d){this.a=d},
afq:function afq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aFY:function aFY(d,e){this.a=d
this.b=e},
aJd:function aJd(d,e,f){this.a=d
this.b=e
this.c=f},
fOI:function fOI(d,e,f){this.a=d
this.b=e
this.c=f},
fOG:function fOG(d){this.a=d},
fOH:function fOH(d,e,f){this.a=d
this.b=e
this.c=f},
fPb:function fPb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fPa:function fPa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cif(d,e,f,g,h){return B.icD(d,e,f,g,h)},
icD(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$cif=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a0(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.he(r.dS(d,new B.cig(s,e,h,g,f,q),y.g),y.l),$async$cif)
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
return A.i($async$cif,w)},
b3T(d,e,f,g,h){return B.icE(d,e,f,g,h)},
icE(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b3T=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.ayh("GET",d)
o=A.bKs()
if(o==null)o=new A.Iy(A.a([],y.W))
x=7
return A.b(o.fm(0,s).d3(0,C.HS),$async$b3T)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DX(),$async$b3T)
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
return A.i($async$b3T,w)},
b3S(d){return B.icB(d)},
icB(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b3S=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uT(d,null).d3(0,C.p1),$async$b3S)
case 7:s=f
if(s.b!==200){v=null
x=1
break}p=s
r=C.R.aM(0,A.mb(A.m8(p.e)).cG(0,p.w),null)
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
return A.i($async$b3S,w)},
cie(d){return B.icC(d)},
icC(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$cie=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uT(d,null).d3(0,C.rj),$async$cie)
case 7:s=f
if(s.b!==200){v=null
x=1
break}q=s
q=A.mb(A.m8(q.e)).cG(0,q.w)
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
return A.i($async$cie,w)},
cig:function cig(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
jY:function jY(d,e,f,g,h,i,j,k,l){var _=this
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
icJ(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.X(t,u))return B.JV(C.a.aW(t,u.length))}return null},
icK(d){var x=B.JV(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
icF(){var x,w=$.oh(),v=J.e4(5,y.S)
for(x=0;x<5;++x)v[x]=w.aw(10)
return C.d.hs(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aw(24)]},
a9v(d){return B.icG(d)},
icG(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a9v=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.f9(d,null,!1,C.bN),$async$a9v)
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
return A.i($async$a9v,w)},
a9w(d,e){return B.icH(d,e)},
icH(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a9w=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.i5(d,e,!1,!1,C.d_,null),$async$a9w)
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
return A.i($async$a9w,w)},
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
return A.b(B.a9x(r),$async$CK)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a9v("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$CK)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.JV(J.k(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aA("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$CK)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.icF()
x=14
return A.b(B.a9x(m),$async$CK)
case 14:if(f!=null){x=12
break}l=new A.W(Date.now(),0,!1).aa().af()
x=15
return A.b(B.a9w("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CK)
case 15:k=f
x=16
return A.b(B.a9w("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CK)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aA("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$CK)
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
a9x(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a9x=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.JV(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a9v("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a9x)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.k(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9x,w)},
a9y(d,e,f,g){return B.icL(d,e,f,g)},
icL(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a9y=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a0(d)
if(g.gau(d)){v=!1
x=1
break}r=B.JV(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a9x(r),$async$a9y)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cI(d,0,new B.cim())>1048576||g.aR(d,new B.cin())){v=B.FT(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a9J("myCode",d,a0),$async$a9y)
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
v=B.FT(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b40(u,g.gI(d),a0),$async$a9y)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.oh().aw(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dS(d,new B.cio(),i)
h=A.B(h,h.$ti.k("aj.E"))
x=6
return A.b(B.b3U(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.W(Date.now(),0,!1).aa().af(),"status","pending"],i,y.z),q),$async$a9y)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9y,w)},
FT(d,e,f,g,h){return B.icI(d,e,f,g,h)},
icI(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FT=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$FT)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cK(a6)
k=l.cI(a6,0,new B.cii())
if(k>524288e3){a7.$1("Too large to send by code ("+C.h.S(k/1048576)+" MB). The limit is 500 MB \u2014 send fewer or smaller files, or use a direct/nearby transfer.")
v=!1
x=1
break}j=Date.now()
i=$.oh().aw(9999)
h=Date.now()
g=""+1000*h+"_"+C.cX.aw(99999)
f=A.a([],y.t)
r=A.a([],y.s)
h=l.gad(a6),e=y.N,d=y.z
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
return A.b(a0.A(),$async$FT)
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
return A.b(new A.ad9(a1.a,a4,"media",a1.d,a2).yu(m,n,new A.F9(!0,q.c)),$async$FT)
case 12:J.bU(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a2(0),$async$FT)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aV2(r),$async$FT)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dS(a6,new B.cij(),e)
a1=A.B(a1,a1.$ti.k("aj.E"))
x=19
return A.b(B.b3U(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.W(Date.now(),0,!1).aa().af(),"status","pending"],e,d),a8),$async$FT)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aV2(r),$async$FT)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FT,w)},
b3U(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b3U=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a9v(t),$async$b3U)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b8(r,new B.cih(),y.P)
r=A.B(r,r.$ti.k("aj.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a9w(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3U,w)},
P2(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$P2=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a9v("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$P2)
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
return A.b(B.b3V(k,a0),$async$P2)
case 8:i=a3
if(i>0){m+=i
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.W(Date.now(),0,!1).aa().af())}r.push(k)
x=4
break
case 7:j=k.h(0,"stashToken")
h=C.a.i(J.k(j==null?"":j))
if(h.length===0){r.push(k)
x=4
break}x=9
return A.b(B.b4_(h),$async$P2)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.Xe(g,a0),$async$P2)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.ab(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.W(Date.now(),0,!1).aa().af())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("L.E")
e=A.B(new A.X(r,new B.cik(),q),n)
d=A.B(new A.X(r,new B.cil(),q),n)
q=A.B(e,y.P)
C.d.u(q,A.cD(d,0,A.dv(50,"count",y.S),A.T(d).c))
x=11
return A.b(B.a9w("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$P2)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$P2,w)},
b3V(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b3V=A.e(function(f,g){if(f===1)return A.f(g,w)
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
break}i=B.iJY(k,j)
C.d.u(s,i)
x=5
return A.b(B.Ee(l,m,"Received via My Code",t,e,i),$async$b3V)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aV2(s),$async$b3V)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3V,w)},
cim:function cim(){},
cin:function cin(){},
cio:function cio(){},
cii:function cii(){},
cij:function cij(){},
cih:function cih(){},
cik:function cik(){},
cil:function cil(){},
hb_(d,e){var x=0,w=A.j(y.H)
var $async$hb_=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a6(d,!1).c8(A.e5(new B.hb0(e),!1,null,y.H)),$async$hb_)
case 2:return A.h(null,w)}})
return A.i($async$hb_,w)},
bJW(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bJW=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ch(e)){v=!1
x=1
break}x=3
return A.b(A.a6(d,!1).c8(A.e5(new B.hb1(g,e,f),!1,null,y.y)),$async$bJW)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bJW,w)},
hb0:function hb0(d){this.a=d},
hb1:function hb1(d,e,f){this.a=d
this.b=e
this.c=f},
X4:function X4(d,e){this.c=d
this.a=e},
aHl:function aHl(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
e5V:function e5V(d,e){this.a=d
this.b=e},
X8:function X8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHo:function aHo(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
e73:function e73(d){this.a=d},
e74:function e74(d){this.a=d},
e75:function e75(d){this.a=d},
e72:function e72(d,e){this.a=d
this.b=e},
e76:function e76(d){this.a=d},
e77:function e77(d){this.a=d},
e78:function e78(d,e){this.a=d
this.b=e},
e79:function e79(d,e){this.a=d
this.b=e},
e7a:function e7a(d,e){this.a=d
this.b=e},
e7b:function e7b(d){this.a=d},
e7e:function e7e(){},
e7c:function e7c(d){this.a=d},
e7d:function e7d(d,e){this.a=d
this.b=e},
boq:function boq(){},
X5:function X5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHm:function aHm(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
e5W:function e5W(d){this.a=d},
e5X:function e5X(d){this.a=d},
hp1(d){var x=d.ij
if(x>=0)return C.n.L(x)
return 10},
icN(d){var x=d.lb
if(x>=0)return x
return 4.99},
icM(d){var x=d.lY,w=y.N
w=x.j9(x,new B.ciq(),w,w)
return w},
hGI(d){var x=d.kO,w=y.N
w=x.j9(x,new B.cir(),w,w)
return w},
b3Y(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b3Y=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.ab(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b3Y)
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
return A.i($async$b3Y,w)},
a9A(d,e){var x=0,w=A.j(y.H),v,u
var $async$a9A=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a9A)
case 4:x=3
return A.b(g.aA("String","ngmy_doc_share_path_"+u,e),$async$a9A)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a9A,w)},
X7(d){var x=0,w=A.j(y.H),v,u
var $async$X7=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$X7)
case 4:x=3
return A.b(f.U(0,"ngmy_doc_share_path_"+u),$async$X7)
case 3:case 1:return A.h(v,w)}})
return A.i($async$X7,w)},
hp0(d,e){var x,w,v
if(B.icN(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.icM(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bf(w)
return v!=null&&v.c9(new A.W(Date.now(),0,!1))},
b3W(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.hGI(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bf(x)
return w!=null&&w.c9(new A.W(Date.now(),0,!1))},
hGJ(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a1(B.hGI(d),x,x)
x=w.h(0,t)
v=A.bf(x==null?"":x)
u=v!=null&&v.c9(new A.W(Date.now(),0,!1))?v:new A.W(Date.now(),0,!1)
w.n(0,t,u.bN(A.dx(f,0,0,0,0,0).a).aa().af())
d.kO=w},
asJ(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$asJ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.ab(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$asJ)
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
return A.i($async$asJ,w)},
asK(d){var x=0,w=A.j(y.H),v,u,t
var $async$asK=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.asJ(d),$async$asK)
case 3:u=f
x=5
return A.b(A.aB(),$async$asK)
case 5:x=4
return A.b(f.aA("Int","ngmy_doc_share_usage_"+t,u+1),$async$asK)
case 4:case 1:return A.h(v,w)}})
return A.i($async$asK,w)},
asI(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$asI=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hp1(d)
if(u<=0){v=!1
x=1
break}if(B.hp0(d,e)){v=!1
x=1
break}x=3
return A.b(B.asJ(e),$async$asI)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asI,w)},
b3X(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b3X=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.JX(e,d),$async$b3X)
case 3:if(g){v=-1
x=1
break}u=B.hp1(d)
if(u<=0){v=-1
x=1
break}if(B.hp0(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.asJ(e),$async$b3X)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b3X,w)},
cit(d,e,f){var x=0,w=A.j(y.y),v
var $async$cit=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.JX(e,d),$async$cit)
case 3:if(h){v=!1
x=1
break}v=B.asI(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cit,w)},
cis(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cis=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd6()
x=3
return A.b(B.cit(d,u,i.gW3()),$async$cis)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cis,w)},
a9z(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a9z=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd6()
if(i.gW3()){v=!0
x=1
break}if(B.b3W(d,u)){v=!0
x=1
break}x=5
return A.b(A.m1(u,C.VO),$async$a9z)
case 5:x=k?3:4
break
case 3:B.hGJ(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a9z)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lB(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.VO,"Doc Share for Organizations"),$async$a9z)
case 7:if(!k){v=!1
x=1
break}B.hGJ(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a9z)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9z,w)},
ciq:function ciq(){},
cir:function cir(){},
hc_(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$hc_=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$hc_)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fB7.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i6([r],e.c))
s.toString
$.fB7.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hc_,w)},
iMh(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fB7.bt($.fB7,new B.hc1(d))},
hc1:function hc1(d){this.a=d},
fCV(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$fCV=A.e(function(g,h){if(g===1)return A.f(h,w)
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
return A.b(A.bN(C.jC,null,y.H),$async$fCV)
case 3:C.Ca.fz(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eP.mX()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fCV,w)},
aiI(d,e,f){var x=0,w=A.j(y.H),v
var $async$aiI=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fBT.n(0,d,new B.aeE(A.bt(e,!0,v)))
x=3
return A.b(A.aB(),$async$aiI)
case 3:x=2
return A.b(h.aA("String",d+"_manifest",C.R.ar(A.J(["parts",e,"size",f],v,y.C),null)),$async$aiI)
case 2:return A.h(null,w)}})
return A.i($async$aiI,w)},
aiC(d){return B.itE(d)},
itE(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$aiC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fBT.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$aiC)
case 3:u=j.aX(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.R.aM(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ch(s)){v=null
x=1
break}o=J.b8(s,new B.fGS(),y.N)
n=A.B(o,o.$ti.k("aj.E"))
r=n
o=A.aJ(J.t(t,"size"))
m=o==null?null:C.h.L(o)
q=m==null?0:m
p=new B.aeE(r)
$.fBT.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$aiC,w)},
SE(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$SE=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.cd(e))
$.HE.n(0,d,u)
x=3
return A.b(B.Tb(d,u),$async$SE)
case 3:t=g
if(!t)$.an.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$SE,w)},
aSx(d){return B.itC(d)},
itC(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aSx=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.HE.h(0,d)
if(n!=null&&!C.aI.gau(n)){v=n
x=1
break}x=3
return A.b(B.Ta(d),$async$aSx)
case 3:p=f
if(p!=null&&!C.aI.gau(p)){$.HE.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aSx)
case 4:s=f
r=A.aX(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cM.aN(r)
x=!J.ch(q)?9:10
break
case 9:B.SE(d,q)
x=11
return A.b(J.fO(s,d),$async$aSx)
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
return A.i($async$aSx,w)},
ipk(d){if(d==null)return A.fc(null,y.K)
if(y.J.b(d))return A.fc(new Uint8Array(A.cd(J.eE(d,0,null))),y.K)
if(y.D.b(d))return A.fc(new Uint8Array(A.cd(d)),y.K)
if(y.Q.b(d))return A.fc(new Uint8Array(A.cd(A.w9(d,0,null))),y.K)
if(y.I.b(d))return A.fc(new Uint8Array(A.cd(d)),y.K)
return A.fc(null,y.K)},
a4e(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a4e=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bo($.bH,y.cf)
t=new A.cc(u,y.aW)
s=y.aK
A.fM(r,"loadend",new B.fMN(r,t),!1,s)
A.fM(r,"error",new B.fMO(t),!1,s)
r.readAsArrayBuffer(d)
v=u.i7(0,C.Ps,new B.fMP())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a4e,w)},
aSS(d,e,f){return B.iw4(d,e,f)},
iw4(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aSS=A.e(function(g,a0){if(g===1){t.push(a0)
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
return A.b(B.a4e(i),$async$aSS)
case 10:p=a0
if(p==null||p.length===0){$.an.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.ab(j)
x=11
return A.b(B.Tb(o,p),$async$aSS)
case 11:n=a0
if(!n){$.an.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bU(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.ab(j)===0){x=1
break}x=12
return A.b(B.aiI(k,j,s),$async$aSS)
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
return A.i($async$aSS,w)},
aSR(d,e,f){return B.iw3(d,e,f)},
iw3(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aSR=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aSS(d,e,f),$async$aSR)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a4e(f),$async$aSR)
case 10:r=h
if(r==null||r.length===0){$.an.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.HE.n(0,s,r)
$.SY.n(0,s,r)
x=11
return A.b(B.SE(s,r),$async$aSR)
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
return A.i($async$aSR,w)},
CL(d,e,f,g,h,i){return B.icW(d,e,f,g,h,i)},
icW(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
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
m=new B.jY(p,q,o,n,new A.W(Date.now(),0,!1).aa().af(),a0,f,B.b43(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.SE(s,d),$async$CL)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$CL)
case 10:r=a2
x=11
return A.b(r.aA("String",s,C.cS.gcp().aN(d)),$async$CL)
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
return A.b(B.HO(e,j),$async$CL)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$CL,w)},
X9(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$X9=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.BG(d),$async$X9)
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
k=B.hGL(n,null,l)
l=o.size
l.toString
j=new A.W(Date.now(),0,!1).aa().af()
i=new B.jY(m,n,k,l,j,"From folder",null,B.b43(),null)
$.aj6.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a4e(o),$async$X9)
case 7:g=a1
x=g!=null&&!C.aI.gau(g)?8:10
break
case 8:$.HE.n(0,h,g)
$.SY.n(0,h,g)
B.SE(h,g)
x=9
break
case 10:x=11
return A.b(B.aSR(d,m,o),$async$X9)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.I)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.HO(d,t),$async$X9)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$X9,w)},
hp5(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hp5=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.hGL(r,C.d.gal(r.split(".")),null)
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
return A.i($async$hp5,w)},
JY(d,e,f,g,h,i){return B.icV(d,e,f,g,h,i)},
icV(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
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
break}l=new Uint8Array(A.cd(J.TM(n,0,1048576)))
h=n
h.$flags&1&&A.ak(h,18)
A.kB(0,1048576,J.ab(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.Tb(k,l),$async$JY)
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
return A.b(B.Tb(k,new Uint8Array(A.cd(n))),$async$JY)
case 15:J.bU(q,k)
case 14:if(J.ab(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.aiI(r,q,g),$async$JY)
case 16:f=new B.jY(i,a1,a0,g,new A.W(Date.now(),0,!1).aa().af(),a2,null,B.b43(),null)
x=17
return A.b(B.BG(d),$async$JY)
case 17:e=a6
J.bU(e,f)
x=18
return A.b(B.HO(d,e),$async$JY)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$JY,w)},
Xb(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Xb=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.aj6.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a4e(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.aiC(s),$async$Xb)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.Ta(u[o]),$async$Xb)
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
case 5:i=$.SY.h(0,s)
if(i==null)i=$.HE.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.ti(d,e),$async$Xb)
case 12:i=a0
if(i!=null&&!C.aI.gau(i))$.SY.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.w9(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xb,w)},
hGL(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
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
ti(d,e){return B.icX(d,e)},
icX(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$ti=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.SY.h(0,f)
if(e==null)e=$.HE.h(0,f)
if(e!=null&&!C.aI.gau(e)){v=e
x=1
break}s=$.aj6.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a4e(s),$async$ti)
case 9:r=a3
if(r!=null&&!C.aI.gau(r)){$.HE.n(0,f,r)
$.SY.n(0,f,r)
B.SE(f,r)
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
return A.b(B.aiC(f),$async$ti)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.aeA(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.Ta(g[l]),$async$ti)
case 16:k=a3
if(k!=null&&!C.aI.gau(k))n.K(0,k)
case 14:g.length===m||(0,A.I)(g),++l
x=13
break
case 15:r=n.a9s()
if(!C.aI.gau(r)){$.HE.n(0,f,r)
$.SY.n(0,f,r)
v=r
x=1
break}$.an.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aSx(f),$async$ti)
case 17:j=a3
if(j!=null&&!C.aI.gau(j)){$.SY.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.Xb(a0,a1,0,g),$async$ti)
case 20:i=a3
if(i!=null&&!C.aI.gau(i)){h=new Uint8Array(A.cd(i))
$.HE.n(0,f,h)
$.SY.n(0,f,h)
B.SE(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ti,w)},
id_(d){var x,w,v=$.aj6.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
id0(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i6([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
icY(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
asQ(d,e,f,g,h){return B.icZ(d,e,f,g,h)},
icZ(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$asQ=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.aj6.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a4e(s),$async$asQ)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.ti(g,e),$async$asQ)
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
return A.b(n.il(d).yu(h,r,new A.F9(!0,e.c)),$async$asQ)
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
return A.i($async$asQ,w)},
hGN(d,e,f,g,h){var x,w,v,u,t=$.hGM
$.hGM=t+1
x=Date.now()
w=""+1000*x+"_"+C.cX.aw(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.ciE.n(0,t,new B.bBw(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.aeA(u)))
return t},
hp6(d){var x=0,w=A.j(y.H)
var $async$hp6=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hp6,w)},
JZ(d,e){var $async$JZ=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.aj6.h(0,h)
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
return A.qV(B.Xb(d,e,p,o<q?o:q),$async$JZ,w)
case 8:n=a1
x=n!=null&&!C.aI.gau(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qV(A.Ha(n),$async$JZ,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qV(B.aiC("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$JZ,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qV(B.Ta(h[l]),$async$JZ,w)
case 18:k=a1
x=k!=null&&!C.aI.gau(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qV(A.Ha(k),$async$JZ,w)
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
return A.qV(A.Ha(A.w9(j,p,o<i?o:i)),$async$JZ,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qV(null,0,w)
case 2:return A.qV(t.at(-1),1,w)}})
var x=0,w=A.hQe($async$JZ,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hSt(w)},
b45(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b45=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.ciE.h(0,d)
if(t==null||J.ch(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a7J(),$async$b45)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b45,w)},
Xa(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$Xa=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.ciE.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a7J(),$async$Xa)
case 3:u=r.w
if(u.length===0||r.z<=0){$.an.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.aiI(r.c,u,r.z),$async$Xa)
case 4:t=new B.jY(r.b,r.d,r.e,r.z,new A.W(Date.now(),0,!1).aa().af(),r.f,r.r,B.b43(),null)
u=r.a
x=5
return A.b(B.BG(u),$async$Xa)
case 5:s=f
J.bU(s,t)
x=6
return A.b(B.HO(u,s),$async$Xa)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xa,w)},
a9G(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a9G=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.ciE.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.ajN(u[s]),$async$a9G)
case 6:case 4:u.length===t||(0,A.I)(u),++s
x=3
break
case 5:r.x.a7(0)
case 1:return A.h(v,w)}})
return A.i($async$a9G,w)},
ciG(d,e,f){var x=0,w=A.j(y.H)
var $async$ciG=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bGJ(d,e,f),$async$ciG)
case 2:return A.h(null,w)}})
return A.i($async$ciG,w)},
ciH(d,e,f){var x=0,w=A.j(y.H)
var $async$ciH=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bGK(d,e,f),$async$ciH)
case 2:return A.h(null,w)}})
return A.i($async$ciH,w)},
FU(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FU=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.BG(d),$async$FU)
case 2:p=g
J.mJ(p,new B.ciF(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.HE.U(0,v)
$.aj6.U(0,e)
x=3
return A.b(B.aiC(v),$async$FU)
case 3:u=g
$.fBT.U(0,v)
x=4
return A.b(A.aB(),$async$FU)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FU)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FU)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.ajN(s[q]),$async$FU)
case 12:case 10:s.length===r||(0,A.I)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.ajN(v),$async$FU)
case 13:x=14
return A.b(B.HO(d,p),$async$FU)
case 14:return A.h(null,w)}})
return A.i($async$FU,w)},
b44(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b44=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ti(d,e),$async$b44)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.fCV(t,A.aD(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b44,w)},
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
break}r=J.b8(u,new B.fMQ(),y.U)
r=A.B(r,r.$ti.k("aj.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$BG,w)},
HO(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$HO=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$HO)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b8(e,new B.fRn(),y.P)
t=A.B(t,t.$ti.k("aj.E"))
x=3
return A.b(v.aA("String","ngmy_doc_share_index_v1_"+u,C.R.ar(t,null)),$async$HO)
case 3:return A.h(null,w)}})
return A.i($async$HO,w)},
bGJ(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bGJ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.BG(d),$async$bGJ)
case 3:u=h
t=J.cK(u)
s=t.bn(u,new B.fKX(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aIY(f))
x=4
return A.b(B.HO(d,u),$async$bGJ)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bGJ,w)},
bGK(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bGK=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.BG(d),$async$bGK)
case 3:u=h
t=J.cK(u)
s=t.bn(u,new B.fKY(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cUR(f))
x=4
return A.b(B.HO(d,u),$async$bGK)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bGK,w)},
aeE:function aeE(d){this.a=d},
fGS:function fGS(){},
fMN:function fMN(d,e){this.a=d
this.b=e},
fMO:function fMO(d){this.a=d},
fMP:function fMP(){},
ciF:function ciF(d){this.a=d},
bBw:function bBw(d,e,f,g,h,i,j,k,l){var _=this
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
fMQ:function fMQ(){},
fRn:function fRn(){},
fKX:function fKX(d){this.a=d},
fKY:function fKY(d){this.a=d},
a9H(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a9H=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aR(d,new B.ciK())?3:4
break
case 3:x=5
return A.b(B.b46(d,e),$async$a9H)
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
return A.b(B.b41(s),$async$a9H)
case 10:case 9:if(g){v=new A.RY(1,D.Vr,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.Xc(d,e),$async$a9H)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.Xh(!0,!0,d,e),$async$a9H)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.P4(d,D.Bd,e,t)
v=new A.RY(p,D.Bd,t)
x=1
break}v=B.ciJ(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9H,w)},
Xc(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$Xc=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a9J(null,d,e),$async$Xc)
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
return A.b(B.b40(p,d.length,e),$async$Xc)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.ciH(e,C.d.gH(d).a,r.b),$async$Xc)
case 7:case 6:q=r.a
x=8
return A.b(B.P4(d,D.Vr,e,q),$async$Xc)
case 8:v=new A.RY(d.length,D.Vr,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xc,w)},
Xd(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$Xd=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.X(d.c,"video/")||d.n3(D.nw)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a9I(d,e),$async$Xd)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.ciC(s,d,e,t),$async$Xd)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b41(t),$async$Xd)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.ti(e,d),$async$Xd)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.Xc(A.a([d],y.r),e),$async$Xd)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xd,w)},
Xf(){var x=0,w=A.j(y.H)
var $async$Xf=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.hp_(),$async$Xf)
case 2:x=3
return A.b(B.aVo(),$async$Xf)
case 3:return A.h(null,w)}})
return A.i($async$Xf,w)},
a9I(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a9I=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b43()
x=3
return A.b(B.ciG(e,d.a,u),$async$a9I)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9I,w)},
P4(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$P4=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.Vr&&C.a.X(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aW(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a9I(p,f),$async$P4)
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
return A.b(B.ciB(o,p,u,f),$async$P4)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.ciC(o,p,f,t),$async$P4)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.ciA(o,u,p,f),$async$P4)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.I)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$P4,w)},
b46(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b46=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ciI(e,d),$async$b46)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.Xh(!1,!0,d,e),$async$b46)
case 4:u=g
if(u!=null){t=u.b
v=new A.RY(u.a,D.Bd,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b46,w)},
ciI(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$ciI=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.Xb(d,s,0,1),$async$ciI)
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
return A.i($async$ciI,w)},
ciJ(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$ciJ=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a9J(null,d,e),$async$ciJ)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.hGK(u)
if(t.length>800){v=null
x=1
break}v=new A.RY(d.length,D.e7h,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ciJ,w)},
asR(d,e,f){return B.id3(d,e,f)},
id3(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$asR=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.de(g,"\ufeff"))g=J.n1(g,1)
x=B.hp4(g)?3:4
break
case 3:x=5
return A.b(B.ciD(g),$async$asR)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.de(g,"NGMYDOCSYNC4|")){s=C.a.i(J.n1(g,13))
try{k=B.FV(d,a0,s)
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
return A.b(B.b4_(q),$async$asR)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.Xe(p,a0)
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
case 11:case 7:if(J.de(g,"NGMYDOCSYNC0|"))try{n=B.hp3(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.Xe(n,a0)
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
break}i=A.ag("https?://\\S+",!0,!1,!1,!1).cH(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c2(k,"/"))h=C.a.av(k,0,k.length-1)
else h=k
v=B.K_(h,d,a0)
x=1
break}if(J.ex(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.Xe(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$asR,w)},
K_(d,e,f){return B.id1(d,e,f)},
id1(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$K_=A.e(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:g=C.a.i(a0)
f=A.ag("/+$",!0,!1,!1,!1)
e=A.aD(g,f,"")
if(C.a.X(e,"N2|"))e=C.a.i(C.a.aW(e,3))
if(C.a.X(e,"NGMYDOCSYNC2|"))e=C.a.i(C.a.aW(e,13))
if(!C.a.X(e,"http://")&&!C.a.X(e,"https://"))e="http://"+e
if(C.a.c2(e,"manifest.json")){g=C.a.av(e,0,e.length-13)
f=A.ag("/+$",!0,!1,!1,!1)
j=A.aD(g,f,"")}else j=e
s=j
r=A.cI(A.v(s)+"/manifest.json",0,null)
q=A.cI(A.v(s)+"/bundle.json",0,null)
u=4
x=7
return A.b(B.b3S(r),$async$K_)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b3S(A.cI(s,0,null)),$async$K_)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ch(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.k(g==null?"":g)
x=11
return A.b(B.cif(o,r,a1,n,a2),$async$K_)
case 11:m=a4
x=J.ch(m)?12:13
break
case 12:x=14
return A.b(B.cie(q),$async$K_)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.Xe(l,a2),$async$K_)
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
a9J(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a9J=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aL(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gO(u)
x=5
return A.b(B.ti(f,r),$async$a9J)
case 5:q=h
if(q==null||q.length===0){x=3
break}p.push(A.J(["name",r.b,"mime",r.c,"sizeBytes",r.d,"data",C.cS.gcp().aN(q)],t,s))
x=3
break
case 4:u=A.S(t,y.C)
u.n(0,"marker","ngmyDocShareBundle")
u.n(0,"version",1)
u.n(0,"ownerEmail",C.a.i(f.toLowerCase()))
u.n(0,"exportedAt",new A.W(Date.now(),0,!1).aa().af())
if(d!=null&&d.length!==0)u.n(0,"deliveryVia",d)
u.n(0,"files",p)
v=C.R.ar(u,null)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9J,w)},
Xe(d,e){return B.id2(d,e)},
id2(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Xe=A.e(function(a4,a5){if(a4===1){t.push(a5)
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
return A.b(B.CL(i,a3,d,k,l,o),$async$Xe)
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
return A.i($async$Xe,w)},
P3:function P3(d,e){this.a=d
this.b=e},
ciK:function ciK(){},
a3O(d){var x=A.Q(d).ax.a===C.I,w=x?D.al1:D.aiu,v=x?D.amS:C.c,u=x?C.aT:C.a_,t=x?C.bQ:C.ao,s=x?D.ak_:C.bo
return new A.aKw([w,s,v,u,t,x?C.fC:C.bW])},
hYr(d,e){var x=e?C.v.j(0.72):C.bd
return A.cf(null,x,!0,null,new B.hgo(e),d,null,!0,!0,y.N)},
cip(d,e,f,g,h,i,j,k,l){return new B.X6(e,l,d,f,k,j,g,h,i,null)},
a0C(d,e,f,g,h,i,j){return new B.biU(g,h,j,e,i,d,f,null)},
hgo:function hgo(d){this.a=d},
a0z:function a0z(d,e){this.c=d
this.a=e},
aDe:function aDe(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
diJ:function diJ(d){this.a=d},
diH:function diH(d){this.a=d},
diI:function diI(d){this.a=d},
bB7:function bB7(){},
X6:function X6(d,e,f,g,h,i,j,k,l,m){var _=this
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
aHn:function aHn(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
e71:function e71(d){this.a=d},
e6p:function e6p(d,e){this.a=d
this.b=e},
e6q:function e6q(d,e){this.a=d
this.b=e},
e5Z:function e5Z(d,e,f){this.a=d
this.b=e
this.c=f},
e5Y:function e5Y(d){this.a=d},
e6_:function e6_(d,e){this.a=d
this.b=e},
e64:function e64(d,e,f){this.a=d
this.b=e
this.c=f},
e63:function e63(d){this.a=d},
e6Q:function e6Q(d,e){this.a=d
this.b=e},
e6R:function e6R(d){this.a=d},
e6m:function e6m(d,e,f){this.a=d
this.b=e
this.c=f},
e6j:function e6j(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e62:function e62(d){this.a=d},
e6u:function e6u(d){this.a=d},
e6t:function e6t(){},
e68:function e68(d){this.a=d},
e6N:function e6N(d,e){this.a=d
this.b=e},
e6O:function e6O(d,e){this.a=d
this.b=e},
e6P:function e6P(d,e){this.a=d
this.b=e},
e6k:function e6k(d,e){this.a=d
this.b=e},
e6l:function e6l(d,e){this.a=d
this.b=e},
e6G:function e6G(d,e){this.a=d
this.b=e},
e6C:function e6C(d){this.a=d},
e6B:function e6B(d){this.a=d},
e6D:function e6D(){},
e6E:function e6E(){},
e6F:function e6F(d,e){this.a=d
this.b=e},
e6H:function e6H(){},
e6I:function e6I(d){this.a=d},
e6A:function e6A(d,e){this.a=d
this.b=e},
e6v:function e6v(d){this.a=d},
e6w:function e6w(d){this.a=d},
e6x:function e6x(d){this.a=d},
e6y:function e6y(d){this.a=d},
e6z:function e6z(d){this.a=d},
e65:function e65(){},
e66:function e66(d){this.a=d},
e67:function e67(d,e){this.a=d
this.b=e},
e61:function e61(d,e){this.a=d
this.b=e},
e60:function e60(d,e,f){this.a=d
this.b=e
this.c=f},
e6n:function e6n(d){this.a=d},
e6o:function e6o(d,e,f){this.a=d
this.b=e
this.c=f},
e6h:function e6h(d,e){this.a=d
this.b=e},
e6d:function e6d(d){this.a=d},
e6a:function e6a(d,e,f){this.a=d
this.b=e
this.c=f},
e6e:function e6e(d){this.a=d},
e6f:function e6f(d){this.a=d},
e6g:function e6g(){},
e6i:function e6i(d,e){this.a=d
this.b=e},
e6b:function e6b(d){this.a=d},
e69:function e69(d,e,f){this.a=d
this.b=e
this.c=f},
e6c:function e6c(){},
e6s:function e6s(d){this.a=d},
e6r:function e6r(d,e){this.a=d
this.b=e},
e6M:function e6M(d,e){this.a=d
this.b=e},
e6J:function e6J(d){this.a=d},
e6K:function e6K(d,e){this.a=d
this.b=e},
e6L:function e6L(d){this.a=d},
e6Z:function e6Z(d){this.a=d},
e6X:function e6X(d){this.a=d},
e6Y:function e6Y(d){this.a=d},
e7_:function e7_(){},
e70:function e70(d,e){this.a=d
this.b=e},
e6T:function e6T(d,e){this.a=d
this.b=e},
e6U:function e6U(d,e,f){this.a=d
this.b=e
this.c=f},
e6S:function e6S(d,e,f){this.a=d
this.b=e
this.c=f},
e6V:function e6V(d,e){this.a=d
this.b=e},
e6W:function e6W(d,e){this.a=d
this.b=e},
aDb:function aDb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
biT:function biT(d,e,f){this.c=d
this.d=e
this.a=f},
diF:function diF(){},
diG:function diG(){},
aeY:function aeY(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dj2:function dj2(){},
dj1:function dj1(d){this.a=d},
a0B:function a0B(d,e,f){this.c=d
this.d=e
this.a=f},
aDg:function aDg(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
diZ:function diZ(d){this.a=d},
dj_:function dj_(d,e,f){this.a=d
this.b=e
this.c=f},
dj0:function dj0(d,e){this.a=d
this.b=e},
diX:function diX(d,e){this.a=d
this.b=e},
diV:function diV(d){this.a=d},
diT:function diT(d){this.a=d},
diQ:function diQ(d){this.a=d},
diW:function diW(d){this.a=d},
diS:function diS(d){this.a=d},
diY:function diY(d){this.a=d},
diU:function diU(d){this.a=d},
diR:function diR(d){this.a=d},
a0y:function a0y(d,e,f){this.c=d
this.d=e
this.a=f},
aDd:function aDd(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
diC:function diC(d){this.a=d},
diB:function diB(d,e){this.a=d
this.b=e},
diD:function diD(d){this.a=d},
diA:function diA(d,e){this.a=d
this.b=e},
diE:function diE(d){this.a=d},
diz:function diz(d,e){this.a=d
this.b=e},
div:function div(d){this.a=d},
diw:function diw(d){this.a=d},
dix:function dix(d,e){this.a=d
this.b=e},
diy:function diy(d){this.a=d},
Rw:function Rw(d,e,f){this.c=d
this.d=e
this.a=f},
aDj:function aDj(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
djf:function djf(d){this.a=d},
djg:function djg(d){this.a=d},
djh:function djh(d){this.a=d},
dji:function dji(d){this.a=d},
djj:function djj(d,e){this.a=d
this.b=e},
djk:function djk(d){this.a=d},
djm:function djm(d){this.a=d},
djl:function djl(d){this.a=d},
a0D:function a0D(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aDh:function aDh(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
djb:function djb(d,e){this.a=d
this.b=e},
djc:function djc(d,e){this.a=d
this.b=e},
dj3:function dj3(d,e,f){this.a=d
this.b=e
this.c=f},
dj4:function dj4(d){this.a=d},
dj5:function dj5(){},
dja:function dja(){},
dj6:function dj6(d,e){this.a=d
this.b=e},
dj7:function dj7(d,e){this.a=d
this.b=e},
dj8:function dj8(d,e){this.a=d
this.b=e},
dj9:function dj9(d,e){this.a=d
this.b=e},
aeW:function aeW(d,e){this.c=d
this.a=e},
diu:function diu(d){this.a=d},
a0x:function a0x(d){this.a=d},
aDc:function aDc(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a0E:function a0E(d,e){this.c=d
this.a=e},
aDi:function aDi(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
dje:function dje(d){this.a=d},
djd:function djd(d){this.a=d},
biU:function biU(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
id4(){var x,w=$.oh(),v=J.e4(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aw(32)]
return"VT"+C.d.hs(v)},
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
a9K(d){return B.id5(d)},
id5(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a9K=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9K)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.i5("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z),!1,!1,C.d_,null),$async$a9K)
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
return A.i($async$a9K,w)},
Xg(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$Xg=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P5(),$async$Xg)
case 3:s=g
r=J.a0(s)
q=r.h(s,d)
if(!y.f.b(q)){x=1
break}u=y.N
t=y.z
t=A.dD(A.a1(q,u,t),u,t)
t.u(0,e)
t.n(0,"updatedAt",new A.W(Date.now(),0,!1).aa().af())
r.n(s,d,t)
x=4
return A.b(B.a9K(s),$async$Xg)
case 4:case 1:return A.h(v,w)}})
return A.i($async$Xg,w)},
Xh(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$Xh=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.ce(),$async$Xh)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bt(f,!0,y.U)
else{t=A.T(f).k("X<1>")
u=A.B(new A.X(f,new B.ciM(),t),t.k("L.E"))}if(u.length===0){v=null
x=1
break}s=B.id4()
t=A.T(u).k("O<1,a9<n,aG>>")
r=A.B(new A.O(u,new B.ciN(s),t),t.k("aj.E"))
x=6
return A.b(B.P5(),$async$Xh)
case 6:q=i
J.aM(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.C))
x=7
return A.b(B.a9K(q),$async$Xh)
case 7:x=8
return A.b(B.a9L(r,u,g,s),$async$Xh)
case 8:v=new A.buW(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xh,w)},
asS(d){var x=0,w=A.j(y.y),v,u,t
var $async$asS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.P5(),$async$asS)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asS,w)},
ciO(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$ciO=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.P5(),$async$ciO)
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
return A.i($async$ciO,w)},
a9L(d,e,f,g){return B.id6(d,e,f,g)},
id6(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a9L=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.k(n==null?"":n)
if(J.ab(q)===0){x=8
break}x=10
return A.b(B.asQ("media",r,new B.ciL(s,e,g),f,q),$async$a9L)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.Xg(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a9L)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.Xg(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$a9L)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ad(l)
$.an.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.Xg(g,A.J(["ready",!1,"uploading",!1,"error",J.k(o)],y.N,y.z)),$async$a9L)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9L,w)},
FV(d,e,f){return B.id7(d,e,f)},
id7(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FV=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.X(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.ce(),$async$FV)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.asS(b3),$async$FV)
case 7:if(c0){x=6
break}x=8
return A.b(A.bN(C.j7,null,g),$async$FV)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.asS(b3),$async$FV)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.P5(),$async$FV)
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
a2=a1.gad(a4),a5=y.N,a6=b6==null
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
l=new A.ad9(a8.a,b0,"media",a8.d,a9).Eh(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b3T(k,n,o,s,b7),$async$FV)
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
case 18:g.U(e,b3)
g=a1.gad(a4),a1=y.s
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
return A.b(new A.ad9(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FV)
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
a0.n(0,"lastUsedAt",new A.W(Date.now(),0,!1).aa().af())
g.n(e,b3,a0)
case 19:x=32
return A.b(B.a9K(e),$async$FV)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FV,w)},
ciM:function ciM(){},
ciN:function ciN(d){this.a=d},
ciL:function ciL(d,e,f){this.a=d
this.b=e
this.c=f},
aVo(){var x=0,w=A.j(y.H),v,u
var $async$aVo=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.ioA=null
v=y.H
u=A.dS(null,v)
x=2
return A.b(u,$async$aVo)
case 2:u=A.dS(null,v)
x=3
return A.b(u,$async$aVo)
case 3:u=$.huO
u=u==null?null:u.bH(0)
x=4
return A.b(y.x.b(u)?u:A.dS(u,v),$async$aVo)
case 4:$.huO=$.iy2=$.iy3=null
return A.h(null,w)}})
return A.i($async$aVo,w)},
fQW(d){var x=0,w=A.j(y.H),v,u
var $async$fQW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.abO){x=1
break}u=new A.bo($.bH,y.d4)
d.c=new B.fQX(new A.cc(u,y.aY))
x=3
return A.b(u.i7(0,C.hh,new B.fQY()),$async$fQW)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fQW,w)},
ixZ(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.icP(x):x},
huU(d){var x=0,w=A.j(y.T),v,u,t
var $async$huU=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.X(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aW(t,13))
if(C.a.X(u,"WR")){v=B.asU(u)
x=1
break}v=B.hp3(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$huU,w)},
huT(d){var x=0,w=A.j(y.T),v,u,t
var $async$huT=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.X(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aW(t,14))
if(C.a.X(u,"WR")){v=B.asV(u)
x=1
break}v=B.hp3(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$huT,w)},
hbJ(d){var x=0,w=A.j(y.T),v
var $async$hbJ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.asV(d),$async$hbJ)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hbJ,w)},
bHH(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bHH=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.huT(d),$async$bHH)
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
return A.i($async$bHH,w)},
fDS(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$fDS=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.Xa(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.CL(d.a9s(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fDS,w)},
HP(d,e,f){return B.iAx(d,e,f)},
iAx(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$HP=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.huU(a1),$async$HP)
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
if(C.a.X(o,"NGMYDOCSYNC3|")){n=C.a.i(C.a.aW(o,13))
m=C.a.X(n,"WR")?n:null}else m=null
d=$
x=4
return A.b($.i_t().aJg(D.dQc,null),$async$HP)
case 4:l=d.huO=a4
f.a="file"
f.b="application/octet-stream"
k=new A.aeA(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bo($.bH,y.b1)
l.y=new B.fRA(f,k,new B.fRB(f,a2,k,j,a0,p),a2,j,a0,p,new A.cc(t,y.ch))
x=5
return A.b(l.aaQ(0,new B.Zx(r,"offer")),$async$HP)
case 5:d=l
x=7
return A.b(l.aoO(0),$async$HP)
case 7:x=6
return A.b(d.aaI(0,a4),$async$HP)
case 6:x=8
return A.b(B.fQW(l),$async$HP)
case 8:x=9
return A.b(l.atc(),$async$HP)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.ixZ(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.R.ar(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.asW(m,h),$async$HP)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.hGK(h)
case 11:v=new A.bu9(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$HP,w)},
fQX:function fQX(d){this.a=d},
fQY:function fQY(){},
fRB:function fRB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fRA:function fRA(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fRz:function fRz(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
iCD(d){switch(d){case"new":return D.eSv
case"checking":return D.eSw
case"connected":return D.eSy
case"completed":return D.eSx
case"failed":return D.eSA
case"disconnected":return D.eSB
case"closed":return D.aUH
case"count":return D.eSz}return D.aUH},
iCE(d){switch(d){case"new":return D.aUI
case"gathering":return D.eSC
case"complete":return D.abO}return D.aUI},
iNX(d){switch(d){case"stable":return D.eSD
case"have-local-offer":return D.eSE
case"have-local-pranswer":return D.eSG
case"have-remote-offer":return D.eSF
case"have-remote-pranswer":return D.eSH
case"closed":return D.aUO}return D.aUO},
iLY(d){switch(d){case"new":return D.aUL
case"connecting":return D.aUM
case"connected":return D.aUN
case"closed":return D.abP
case"disconnected":return D.aUK
case"failed":return D.aUJ}return D.abP},
ac6:function ac6(d,e){this.a=d
this.b=e},
Qf:function Qf(d,e){this.a=d
this.b=e},
Zw:function Zw(d,e){this.a=d
this.b=e},
Qe:function Qe(d,e){this.a=d
this.b=e},
Gp:function Gp(d,e){this.a=d
this.b=e},
cwW:function cwW(){},
hqX(d){var x=new B.Go()
x.a=d
x.b=!0
return x},
Go:function Go(){this.b=this.a=$},
ac5:function ac5(){},
axs:function axs(){},
Zx:function Zx(d,e){this.a=d
this.b=e},
hp_(){var x=0,w=A.j(y.H)
var $async$hp_=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hp_,w)},
hp2(d,e,f){var x=0,w=A.j(y.T),v
var $async$hp2=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.X(e.c,"video/")||e.n3(D.nw))){v=null
x=1
break}v=B.hc_(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hp2,w)},
hGK(d){var x,w=F.ahV.a7s(C.e5.aN(d),null)
if(w.length===0){x=C.e5.aN(d)
return C.cS.gcp().aN(x)}return C.cS.gcp().aN(w)},
icO(d){var x,w,v=C.cM.aN(d)
try{x=C.cd.cG(0,F.ahU.bjH(v,!1))
return x}catch(w){x=C.cd.cG(0,v)
return x}},
hp3(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.X(t,s))return B.icO(C.a.aW(t,s.length))
w=e+"|"
if(C.a.X(t,w)){x=C.a.aW(t,w.length)
try{v=C.cd.cG(0,C.cM.aN(x))
return v}catch(u){return x}}return null},
icP(d){var x,w,v,u,t,s=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0,u=0;u<w;++u){t=C.a.i(x[u])
if(t.length===0)continue
if(C.a.X(t,"a=extmap"))continue
if(C.a.X(t,"a=ssrc"))continue
if(C.a.X(t,"a=msid"))continue
if(C.a.X(t,"a=rtcp"))continue
if(C.a.X(t,"a=rtpmap"))continue
if(C.a.X(t,"a=fmtp"))continue
if(C.a.X(t,"a=rtcp-fb"))continue
if(C.a.X(t,"a=mid:"))continue
if(C.a.X(t,"a=group:"))continue
if(C.a.X(t,"a=setup:"))continue
if(C.a.X(t,"a=ice-options:"))continue
if(C.a.X(t,"a=candidate")){if(v>=2)continue;++v}s.push(t)}return C.d.aK(s,"\n")},
icQ(){var x,w=$.oh(),v=J.e4(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aw(32)]
return"DS"+C.d.hs(v)},
b3Z(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b3Z=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.ab(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.f9("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bN),$async$b3Z)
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
return A.i($async$b3Z,w)},
ciu(d,e){return B.icR(d,e)},
icR(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$ciu=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.ab(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.i5("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d_,null),$async$ciu)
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
return A.i($async$ciu,w)},
b41(d){var x=0,w=A.j(y.y),v,u,t
var $async$b41=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b3Z(d),$async$b41)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.k(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b41,w)},
b40(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b40=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.icQ()
r=C.a.i(f)
t=C.e5.aN(s)
x=3
return A.b(B.ciu(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cS.gcp().aN(t),"usesRemaining",999999,"createdAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$b40)
case 3:if(!h){v=null
x=1
break}v=new A.a2K("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b40,w)},
b4_(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b4_=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.ab(o)===0){v=null
x=1
break}x=3
return A.b(B.b3Z(o),$async$b4_)
case 3:r=f
if(r==null){v=null
x=1
break}q=J.t(r,"payload")
u=J.k(q==null?"":q)
if(J.ab(u)===0){v=null
x=1
break}try{t=C.cd.cG(0,C.cM.aN(u))
if(J.j0(t).length===0){v=null
x=1
break}v=t
x=1
break}catch(n){s=A.ad(n)
$.an.$1("[doc share qr stash] decode "+A.v(o)+": "+A.v(s))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$b4_,w)},
civ(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$civ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.ab(q)===0){x=1
break}u=4
x=7
return A.b(O.bIG("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d_),$async$civ)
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
return A.i($async$civ,w)},
b42(d){var x=0,w=A.j(y.h),v,u,t
var $async$b42=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.JW(),$async$b42)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a1(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b42,w)},
asN(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$asN=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asN)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.aX(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b42(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asN,w)},
asL(d,e){var x=0,w=A.j(y.H)
var $async$asL=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asL)
case 3:x=2
return A.b(g.aA("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$asL)
case 2:return A.h(null,w)}})
return A.i($async$asL,w)},
a9C(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a9C=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9C)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.JW(),$async$a9C)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dw(s)
if(q.am(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.C))
x=5
return A.b(A.a9B(s),$async$a9C)
case 5:x=6
return A.b(B.asL(f,u),$async$a9C)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9C,w)},
a9D(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a9D=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9D)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.JW(),$async$a9D)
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
s.U(u,t)
s.n(u,o,p)
x=8
return A.b(B.asL(g,q),$async$a9D)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a9B(u),$async$a9D)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9D,w)},
a9E(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a9E=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9E)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.JW(),$async$a9E)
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
s=B.b3W(d,J.k(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a9E)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.aA("String","ngmy_doc_share_school_session_"+s,C.R.ar(A.J(["loginCode",q,"schoolName",J.k(t==null?"Organization":t),"loginAt",new A.W(Date.now(),0,!1).aa().af()],p,p),null)),$async$a9E)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9E,w)},
ciw(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$ciw=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.ab(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$ciw)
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
return A.i($async$ciw,w)},
JX(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$JX=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ciw(d),$async$JX)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.k(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b42(t),$async$JX)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.asM(d),$async$JX)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b3W(e,J.k(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.asM(d),$async$JX)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JX,w)},
asM(d){var x=0,w=A.j(y.H)
var $async$asM=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asM)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$asM)
case 2:return A.h(null,w)}})
return A.i($async$asM,w)},
b43(){var x,w=$.oh(),v=J.e4(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aw(32)]
return C.d.hs(v)},
a9F(d){var x=C.a.i(d),w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aD(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hp4(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.ag("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.ag("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
ciz(d){return B.icT(d)},
icT(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$ciz=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a9F(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.f9("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bN),$async$ciz)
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
return A.i($async$ciz,w)},
asP(d,e){return B.icU(d,e)},
icU(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$asP=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a9F(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.i5("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d_,null),$async$asP)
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
return A.i($async$asP,w)},
ciB(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$ciB=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9F(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.asP(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$ciB)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ciB,w)},
ciA(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$ciA=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9F(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.asP(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$ciA)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ciA,w)},
ciC(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$ciC=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9F(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.asP(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ciC,w)},
ciD(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$ciD=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hp4(d)){v=null
x=1
break}x=3
return A.b(B.ciz(d),$async$ciD)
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
return A.i($async$ciD,w)},
a9M(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a9M=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9M)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.f9("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bN),$async$a9M)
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
return A.i($async$a9M,w)},
asT(d){return B.id8(d)},
id8(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$asT=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$asT)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.i5("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z),!1,!1,C.d_,null),$async$asT)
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
return A.i($async$asT,w)},
asU(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$asU=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.ab(j)===0||!J.de(j,"WR")){v=null
x=1
break}x=3
return A.b(A.ce(),$async$asU)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a9M(),$async$asU)
case 4:s=f
r=J.t(s,j)
if(!y.f.b(r)){v=null
x=1
break}m=J.t(r,"offer")
q=J.k(m==null?"":m)
if(J.ab(q)===0){v=null
x=1
break}u=6
p=C.cd.cG(0,C.cM.aN(q))
if(J.j0(p).length===0){v=null
x=1
break}m=y.N
l=y.z
o=A.dD(A.a1(r,m,l),m,l)
J.aM(o,"offerConsumedAt",new A.W(Date.now(),0,!1).aa().af())
J.aM(s,j,o)
x=9
return A.b(B.asT(s),$async$asU)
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
return A.i($async$asU,w)},
asW(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$asW=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.ce(),$async$asW)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a9M(),$async$asW)
case 4:u=g
t=J.a0(u)
s=t.h(u,p)
if(!y.f.b(s)){v=!1
x=1
break}r=y.N
q=y.z
q=A.dD(A.a1(s,r,q),r,q)
r=C.e5.aN(C.a.i(e))
q.n(0,"answer",C.cS.gcp().aN(r))
q.n(0,"answerAt",new A.W(Date.now(),0,!1).aa().af())
t.n(u,p,q)
x=5
return A.b(B.asT(u),$async$asW)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asW,w)},
asV(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$asV=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.ce(),$async$asV)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a9M(),$async$asV)
case 4:s=o.t(f,p)
if(!y.f.b(s)){v=null
x=1
break}r=J.t(s,"answer")
u=J.k(r==null?"":r)
if(J.ab(u)===0){v=null
x=1
break}try{r=C.cd.cG(0,C.cM.aN(u))
v=r
x=1
break}catch(n){t=A.ad(n)
$.an.$1("[doc share webrtc stash] answer decode: "+A.v(t))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$asV,w)},
arJ(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$arJ=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aS.az$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbi()
if(!(p instanceof A.oE)){v=null
x=1
break}x=3
return A.b(p.lJ(e),$async$arJ)
case 3:r=g
u=4
x=7
return A.b(r.hw(C.hs),$async$arJ)
case 7:q=g
o=q
o=o==null?null:J.eW(J.tO(o))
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
return A.i($async$arJ,w)},
iJY(d,e){var x,w,v=J.e4(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b1(C.n.v(w),5,"0")
return v},
h9S(d){return B.iK_(d)},
iK_(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$h9S=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.eZ().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.il("media").MO(d,3600),$async$h9S)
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
return A.i($async$h9S,w)},
Ee(d,e,f,g,h,i){var x=null
return B.iJX(d,e,f,g,h,i)},
iJX(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Ee=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.hGN(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hp6(r),$async$Ee)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.h9S(o),$async$Ee)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a9G(r),$async$Ee)
case 14:v=null
x=1
break
case 13:e=$.bH.h(0,C.aYv)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.Iy(A.a([],g))
x=15
return A.b(d.fm(0,A.ayh("GET",A.cI(n,0,null))).d3(0,C.HS),$async$Ee)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a9G(r),$async$Ee)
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
return A.b(B.b45(r,k),$async$Ee)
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
case 10:i=B.Xa(r)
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
return A.b(B.a9G(r),$async$Ee)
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
aV2(d){return B.iJZ(d)},
iJZ(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aV2=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.eZ().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.il("media").U(0,d),$async$aV2)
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
return A.i($async$aV2,w)}},D,Y,N,Z,A_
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
B.cwX.prototype={
aJg(d,e){return this.cWp(d,e)},
cWp(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aJg=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dD(r,s,t)
t.u(0,d)
u=new q(A.kE(A.cz(t)))
t=J.k(u)
v=B.ihZ(C.cS.gcp().aN(new A.d1(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aJg,w)}}
B.b9h.prototype={
bGe(d){var x=this,w=x.w
w.onclose=A.hL(new B.cwS(x))
w.onopen=A.hL(new B.cwT(x))
w.onmessage=A.hL(new B.cwU(x))
w.onbufferedamountlow=A.hL(new B.cwV(x))},
gd5(d){return this.x},
al2(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$al2=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.Go()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hqX(J.eW(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.em(d.arrayBuffer(),y.af),$async$al2)
case 8:v=t.hqX(s.aqS(f,0,null))
x=1
break
case 7:case 4:v=B.hqX(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$al2,w)}}
B.b9i.prototype={
bGf(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hL(new B.cwY(x)))
w.addEventListener("icecandidate",A.hL(new B.cwZ(x)))
w.addEventListener("iceconnectionstatechange",A.hL(new B.cx_(x)))
w.onicegatheringstatechange=A.hL(new B.cx0(x))
w.addEventListener("signalingstatechange",A.hL(new B.cx1(x)))
if(!$.hzf())w.addEventListener("connectionstatechange",A.hL(new B.cx2(x)))
w.addEventListener("negotiationneeded",A.hL(new B.cx3(x)))
w.addEventListener("track",A.hL(new B.cx4(x)))},
aoO(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$aoO=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.em(s.createAnswer(A.kE(A.cz(A.S(y.N,y.z)))),y.aQ),$async$aoO)
case 3:t=f
v=new B.Zx(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aoO,w)},
aaI(d,e){return this.bv7(0,e)},
bv7(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$aaI=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.em(s.setLocalDescription({type:u,sdp:t}),y.R),$async$aaI)
case 2:return A.h(null,w)}})
return A.i($async$aaI,w)},
aaQ(d,e){return this.bvs(0,e)},
bvs(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$aaQ=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.em(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$aaQ)
case 2:return A.h(null,w)}})
return A.i($async$aaQ,w)},
atc(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$atc=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.Zx(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$atc,w)},
bH(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$bH=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.fc(null,y.H)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bH,w)}}
B.aeX.prototype={
a9(){return"_DocShareEntry."+this.b}}
B.a0A.prototype={
R(){return new B.aDf()},
gd6(){return this.c}}
B.aDf.prototype={
Y(){this.a4()
this.ahr()},
ahr(){var x=0,w=A.j(y.H),v=this,u,t
var $async$ahr=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b3X(u.e,u.c),$async$ahr)
case 2:t=e
if(v.c!=null)v.l(new B.diN(v,t))
return A.h(null,w)}})
return A.i($async$ahr,w)},
Sv(){var x=0,w=A.j(y.H),v,u=this,t
var $async$Sv=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.asI(t.e,t.c,!1),$async$Sv)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.M(y.q).f.T(D.fIQ)
x=1
break}x=4
return A.b(B.a9A(u.a.c,"individual"),$async$Sv)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a6(t,!1).a92(A.e5(new B.diK(u),!1,null,y.H)),$async$Sv)
case 5:case 1:return A.h(v,w)}})
return A.i($async$Sv,w)},
L4(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$L4=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fOF(o),$async$L4)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a9E(o.e,r,s,q),$async$L4)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.M(y.q).f.T(D.fFP)
x=1
break}x=5
return A.b(B.a9A(u.a.c,"member"),$async$L4)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a6(o,!1).a92(A.e5(new B.diM(u),!1,null,y.H)),$async$L4)
case 6:case 1:return A.h(v,w)}})
return A.i($async$L4,w)},
zt(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$zt=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a9z(t.e,o,t.f,t.r,t.w,s),$async$zt)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a9A(u.a.c,"org_owner"),$async$zt)
case 4:x=5
return A.b(B.asN(u.a.c),$async$zt)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fP9(o),$async$zt)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a9C(s,t,o,q.c),$async$zt)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.M(y.q).f.T(D.fFL)
x=1
break}x=10
return A.b(B.asN(u.a.c),$async$zt)
case 10:o=u.c
if(o==null){x=1
break}o.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a6(o,!1).a92(A.e5(new B.diL(u),!1,null,y.H)),$async$zt)
case 11:case 1:return A.h(v,w)}})
return A.i($async$zt,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.I,q=r?C.o_:C.nk,p=B.hp1(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.dM,y.m).w
w=A.o(28)
v=A.a([new A.ac(0,C.G,C.aB.j(0.35),C.fy,24)],y.V)
u=y.p
v=A.q(s,A.w(A.a([A.q(s,D.h2j,C.f,s,s,new A.p(C.c.j(0.2),s,s,A.o(20),s,s,C.m),s,s,s,s,C.hq,s,s,s),C.az,D.hmO,C.T,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.l(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.i,0,C.p),C.f,s,s,new A.p(s,s,s,w,v,D.cg8,C.m),s,s,s,s,C.eA,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lY(new B.diP(),s),C.N,v,C.ee,A.c(w,s,s,s,s,s,s,A.l(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.aj,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.l(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ae)
if(!t.a.x)C.d.u(w,A.a([new B.afq(C.f9,C.aH_,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcov(),s),C.ae],u))
w.push(new B.afq(C.qd,C.a73,"Team Member","Sign in with your organization access code + password",t.gcpq(),s))
w.push(C.ae)
w.push(new B.afq(C.asG,C.a8M,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcoV(),s))
return A.c6(s,q,A.bn(!0,A.cb(A.w(w,C.al,s,C.e,C.i,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.ag,!0,!1),s,!1,!1,s,s)}}
B.afq.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.o(22)
q=A.o(22)
x=t.d
w=A.K(C.d.gH(x).j(0.35),C.r,1)
v=A.o(16)
u=y.p
return A.aE(!1,C.a3,!0,s,A.aN(!1,r,!0,A.eK(A.A(A.a([A.q(s,A.V(t.c,C.c,s,s,s,30),C.f,s,s,new A.p(s,s,s,v,s,new A.a7(C.a5,C.a9,C.w,x,s,s),C.m),s,56,s,s,s,s,s,56),C.eD,A.E(A.w(A.a([A.c(t.e,s,s,s,s,s,s,C.lT,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.l(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.i,0,C.p),1),A.V(C.A6,C.d.gH(x).j(0.7),s,s,s,16)],u),C.l,s,C.e,C.i,0,s,s),s,new A.p(p,s,w,q,s,s,C.m),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.ai)}}
B.aFY.prototype={}
B.aJd.prototype={}
B.jY.prototype={
n3(d){var x=this.b,w=C.a.oy(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aW(x,w+1).toLowerCase())},
gatT(){var x=this.d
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
bj9(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jY(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cUR(d){return this.bj9(null,d)},
aIY(d){return this.bj9(d,null)}}
B.X4.prototype={
R(){return new B.aHl(new A.cB(null,y.A))},
gd6(){return this.c}}
B.aHl.prototype={
Y(){this.a4()
this.ahs()},
ahs(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahs=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.CK(u.a.c),$async$ahs)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.e5V(u,t))
case 1:return A.h(v,w)}})
return A.i($async$ahs,w)},
aht(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$aht=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.fT(new A.fG(s)),$async$aht)
case 3:t=u.c
if(t!=null)t.M(y.q).f.T(D.fJL)
case 1:return A.h(v,w)}})
return A.i($async$aht,w)},
a1o(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a1o=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.arJ(s.d,4),$async$a1o)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rK(r,"ngmy_my_code_"+m+".png"),$async$a1o)
case 8:q=e
o=s.c
if(o!=null)o.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c(q,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.ad(l)
o=s.c
if(o!=null)o.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c("Could not save QR: "+A.v(p),null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a1o,w)},
alv(){var x=0,w=A.j(y.H),v,u=this,t
var $async$alv=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.acJ("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$alv)
case 3:case 1:return A.h(v,w)}})
return A.i($async$alv,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.I,n=o?C.o_:C.nk,m=o?C.c:C.a_,l=A.eS(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.l(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.l6
else if(q.e==null)x=A.at(new A.C(C.eA,A.c("Could not create your code. Check internet and try again.",p,p,p,p,p,p,A.l(p,p,m.j(0.7),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),C.K,p,p),p),p,p,p)
else{x=A.c("Share this code or QR so anyone can send documents directly to your Doc Share.",p,p,p,p,p,p,A.l(p,p,m.j(0.65),p,p,p,p,p,p,p,p,14,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),C.K,p,p)
w=C.aB.j(o?0.35:0.12)
w=A.a([w,C.aO.j(o?0.2:0.08)],y.O)
v=A.o(20)
u=A.K(C.aB.j(0.4),C.r,1)
t=A.c("MY CODE",p,p,p,p,p,p,A.l(p,p,m.j(0.55),p,p,p,p,p,p,p,p,11,p,p,C.C,p,p,!0,p,1.2,p,p,p,p,p,p),p,p,p)
s=q.e
s.toString
r=y.p
w=A.q(p,A.w(A.a([t,C.N,A.c(s,p,p,p,p,p,p,A.l(p,p,m,p,p,p,p,p,p,p,L.AM,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.aj,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.l(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.l,p,C.e,C.i,0,C.p),C.f,p,p,new A.p(p,p,u,v,p,new A.a7(C.a5,C.a9,C.w,w,p,p),C.m),p,p,p,p,P.ap8,p,p,1/0)
v=A.o(20)
u=A.a([new A.ac(0,C.G,C.aB.j(0.2),C.dw,24)],y.V)
s=q.e
s.toString
r=A.cb(A.w(A.a([x,C.nC,w,C.lr,new A.dW(A.q(p,A.qA(p,p,!1,B.icK(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.p(C.c,p,p,v,u,p,C.m),p,p,p,p,C.bR,p,p,p),q.d),C.ae,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.l(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lr,A.A(A.a([A.E(A.eo(I.Ei,p,C.XS,q.gcgo(),p),1),C.ar,A.E(A.dg(C.AB,p,C.aed,q.gcgp(),A.bp(C.aB,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.l,p,C.e,C.i,0,p,p),C.T,new A.a4(1/0,p,A.eo(N.a5R,p,D.hic,q.gcEM(),p),p)],r),C.l,p,C.e,C.i,0,C.p),C.t,p,C.y,p,p,Z.apK,p,p,C.ah)
x=r}return A.c6(l,n,x,p,!1,!1,p,p)}}
B.X8.prototype={
R(){return new B.aHo(new A.au(C.aw,$.ay()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aHo.prototype={
Y(){var x,w
this.a4()
x=this.a.e
w=B.JV(x==null?"":x)
if(w!=null)this.d.sb_(0,w)},
t(){var x=this.d
x.W$=$.ay()
x.V$=0
this.e.t()
this.a3()},
a1p(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a1p=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.JV(u.d.a.a)
if(t==null){u.l(new B.e73(u))
x=1
break}u.l(new B.e74(u))
s=u.a
r=s.c
x=3
return A.b(B.a9y(s.d,new B.e75(u),t,r),$async$a1p)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.e76(u))
if(q){s=u.c
s.toString
A.a6(s,!1).N(!0)}case 1:return A.h(v,w)}})
return A.i($async$a1p,w)},
a4X(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a4X=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ch(r.a.d)){x=1
break}r.l(new B.e77(r))
u=4
q=J.eF(r.a.d)
x=7
return A.b(B.ti(r.a.c,q),$async$a4X)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.e78(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.ab(r.a.d)>1?"NGMY Doc Share ("+J.ab(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.akB(p,m,l,j,k),$async$a4X)
case 8:o=e
if(r.c!=null)r.l(new B.e79(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ad(h)
if(r.c!=null)r.l(new B.e7a(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.e7b(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a4X,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===C.I,i=j?D.al1:D.aiu,h=j?D.amS:C.c,g=j?C.aT:C.a_,f=j?C.bQ:C.ao,e=j?D.ak_:C.bo
i=[i,e,h,g,f,j?C.fC:C.bW]
x=A.Q(d).ax.a===C.I
w=J.ab(l.a.d)
h=i[0]
g=i[3]
g=A.eS(k,k,k,!0,!0,h,k,1,k,k,0,!1,k,!1,g,k,k,k,!0,k,k,k,C.L,k,A.c("Send to their Code",k,k,k,k,k,k,A.l(k,k,g,k,k,k,k,k,k,k,k,k,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,k,k,1,k,!0)
f=i[5]
e=y.O
f=A.ao(k,new A.dn(!0,A.q(k,k,C.f,k,k,new A.p(k,k,k,k,k,new A.bX(C.z,0.5,C.w,k,0,A.a([f.j(x?0.18:0.12),i[5].j(0)],e),k,k),C.a6),k,200,k,k,k,k,k,200),k),k,k,k,-50,-70,k)
v=A.ao(80,new A.dn(!0,A.q(k,k,C.f,k,k,new A.p(k,k,k,k,k,new A.bX(C.z,0.5,C.w,k,0,A.a([C.aB.j(x?0.12:0.08),C.aB.j(0)],e),k,k),C.a6),k,170,k,k,k,k,k,170),k),k,k,-60,k,k,k)
u=i[2]
t=A.o(22)
s=A.K(i[1],C.r,1)
r=y.p
t=A.q(k,A.A(A.a([A.q(k,D.c2Y,C.f,k,k,new A.p(k,k,k,A.o(16),k,new A.a7(C.ax,C.aC,C.w,A.a([i[5].j(0.85),C.aB],e),k,k),C.m),k,52,k,k,k,k,k,52),C.eD,A.E(A.w(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.l(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.i,0,C.p),1)],r),C.l,k,C.e,C.i,0,k,k),C.f,k,k,new A.p(u,k,s,t,k,k,C.m),k,k,k,k,C.f7,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.C,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.l(k,k,i[3],k,k,k,k,k,k,k,L.AM,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.vk(A.ag("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.boq()],y.E)
p=A.l(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aP(k,C.M,u==null,k,!0,C.t,k,A.aQ(),l.d,k,k,k,k,k,2,A.bB(k,k,k,C.PN,k,k,"",k,!0,new A.b6(4,A.o(18),new A.ax(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b6(4,A.o(18),new A.ax(C.aB,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.e7c(l),k,!1,k,k,!1,k,!0,k,C.ad,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.mU,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.C,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.o(18)
n=A.K(i[1],C.r,1)
m=J.En(l.a.d,4)
m=A.B(new A.O(m,new B.e7d(x,new A.aKw(i)),m.$ti.k("O<aj.E,x>")),y.c7)
if(J.ab(l.a.d)>4)m.push(new A.C(C.kQ,A.c("+ "+(J.ab(l.a.d)-4)+" more",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.by,s,C.N,e,C.N,q,C.dg,p,C.N,A.q(k,A.w(m,C.l,k,C.e,C.i,0,C.p),C.f,k,k,new A.p(o,k,n,u,k,k,C.m),k,k,k,k,C.en,k,k,k)],r)
if(l.r!=null){u=C.aB.j(x?0.16:0.1)
t=A.o(14)
s=A.K(C.aB.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fEh)
else q.push(A.V(C.kT,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.l(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aN,A.cY(k,A.A(q,C.l,k,C.e,C.i,0,k,k),k,k,C.b0,new A.p(u,k,s,t,k,k,C.m),C.iw,k,k,k,k,C.f3,k,k,k)],r))}e=A.E(A.cb(A.w(e,C.al,k,C.e,C.i,0,C.p),C.t,k,C.y,k,k,D.bKW,k,k,C.ah),1)
u=l.f?k:l.gcEN()
t=i[3]
s=i[1]
q=A.o(16)
s=A.eo(N.a5R,k,D.hjj,u,A.dj(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cq,k,new A.ba(q,C.a1),new A.ax(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcgq()
t=A.bp(C.aB,k,k,0,C.c,k,C.o8,k,new A.ba(A.o(16),C.a1),k,k,k)
return A.c6(g,h,new A.am(C.a0,k,C.ac,C.t,A.a([f,v,A.bn(!0,A.l6(new B.e7e(),A.w(A.a([e,new A.C(D.bKp,A.w(A.a([s,C.N,i,C.ae,A.bI(l.f?C.uC:D.hhx,k,u,t)],r),C.al,k,C.e,C.i,0,C.p),k)],r),C.l,k,C.e,C.i,0,C.p),C.cn,C.a23,k,k,new A.bq(0,1,y.X),y.i),!0,!1,C.ag,!0,!0)],r),k),k,!1,!1,k,k)}}
B.boq.prototype={
pw(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.fa(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.ag("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.ag("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bd(v,A.ho(C.bC,v.length),C.aP)}}
B.X5.prototype={
R(){return new B.aHm()}}
B.aHm.prototype={
Y(){var x,w,v,u=this
u.a4()
x=u.a
w=x.e
v=$.ay()
u.d!==$&&A.aW()
u.d=new A.au(new A.bd(w,C.bc,C.aP),v)
x=x.d
u.e!==$&&A.aW()
u.e=new A.au(new A.bd(x,C.bc,C.aP),v)
u.f!==$&&A.aW()
u.f=new A.au(C.aw,v)},
t(){var x,w=this,v=w.d
v===$&&A.d()
x=v.W$=$.ay()
v.V$=0
v=w.e
v===$&&A.d()
v.W$=x
v.V$=0
v=w.f
v===$&&A.d()
v.W$=x
v.V$=0
w.a3()},
ahu(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$ahu=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.e5W(r))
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
return A.b(B.a9D(p,m,n,o,C.a.i(l).length===0?null:l),$async$ahu)
case 6:q=e
p=r.c
if(p==null){s=[1]
x=4
break}if(!q){p.M(y.q).f.T(D.fJm)
s=[1]
x=4
break}p.M(y.q).f.T(D.fHY)
p=r.c
p.toString
A.a6(p,!1).N(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.e5X(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ahu,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.I?C.o_:C.nk,q=A.eS(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h9Q,s,s,s,1,s,!0),p=A.q(s,D.bCn,C.f,s,s,new A.p(s,s,s,A.o(22),s,E.Je,C.m),s,s,s,s,C.ad,s,s,s),o=t.d
o===$&&A.d()
o=A.aP(s,C.M,!1,s,!0,C.t,s,A.aQ(),o,s,s,s,s,s,2,D.cas,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aP(s,C.M,!1,s,!0,C.t,s,A.aQ(),x,s,s,s,s,s,2,D.can,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aP(s,C.M,!1,s,!0,C.t,s,A.aQ(),w,s,s,s,s,s,2,D.caD,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
v=t.r?s:t.gcgr()
u=A.bp(C.aB,s,s,s,s,C.hw,s,s,s,s,s,s)
return A.c6(q,r,A.cb(A.w(A.a([p,C.dg,o,C.ae,x,C.ae,w,C.nC,A.bI(t.r?C.uC:C.b0s,s,v,u)],y.p),C.al,s,C.e,C.i,0,C.p),C.t,s,C.y,s,s,C.ad,s,s,C.ah),s,!1,!1,s,s)}}
B.aeE.prototype={}
B.bBw.prototype={
a7J(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a7J=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.cd(r.a9s()))
x=3
return A.b(B.Tb(t,s),$async$a7J)
case 3:if(!e){$.an.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a7J,w)},
gd6(){return this.a}}
B.P3.prototype={
a9(){return"NgmyDocShareQrMode."+this.b}}
B.a0z.prototype={
R(){return new B.aDe(new A.au(C.aw,$.ay()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aDe.prototype={
Y(){this.a4()
$.aS.ry$.push(new B.diJ(this))},
t(){var x=this.d
x.W$=$.ay()
x.V$=0
this.e.t()
this.a3()},
cgx(){var x,w=this.c
w.toString
x=C.a.i(this.d.a.a)
A.a6(w,!1).N(x)
return null},
C(d){var x=this,w=null,v=B.a3O(d),u=x.a.c,t=u?C.j2:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.o_:v.a[0],p=A.o(24),o=A.K(C.aB.j(0.35),C.r,1),n=y.V,m=A.a([new A.ac(0,C.G,C.aB.j(u?0.25:0.12),C.fy,32)],n),l=A.q(w,Y.avv,C.f,w,w,new A.p(w,w,w,A.o(18),A.a([new A.ac(0,C.G,C.aB.j(0.4),C.cC,16)],n),C.awn,C.m),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.l(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.l(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.l(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.C,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.vk(A.ag("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.bB7()],y.E),g=A.l(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.O,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aP(!1,C.M,!1,w,!0,C.t,w,A.aQ(),x.d,w,w,w,w,w,2,A.bB(w,w,w,C.Dt,w,w,"",w,!0,new A.b6(4,A.o(16),new A.ax(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b6(4,A.o(16),D.ba4),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.diH(x),w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.mU,w,w,w,w)
f=f[1]
h=y.p
return A.eG(w,C.L,new A.cO(T.Nn,new A.bP(new A.p(t,w,o,p,m,w,C.m),C.bn,new A.C(C.xk,A.w(A.a([l,C.aN,k,C.N,j,C.ee,i,C.ee,A.A(A.a([A.E(A.dV(C.oC,new B.diI(d),A.dj(w,w,w,w,w,w,w,w,w,s,w,w,C.cq,w,new A.ba(A.o(14),C.a1),new A.ax(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bP(new A.p(w,w,w,A.o(14),A.a([new A.ac(0,C.G,C.aB.j(0.35),C.cO,12)],n),M.RZ,C.m),C.bn,A.aE(!1,C.a3,!0,w,A.aN(!1,A.o(14),!0,D.eLQ,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcgw(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.ai),w),2)],h),C.l,w,C.e,C.i,0,w,w)],h),C.l,w,C.e,C.P,0,C.p),w),w),w),w,w,w,C.PV,w,C.db,w,w,w)}}
B.bB7.prototype={
pw(d,e){return e.aoI(e.a.toUpperCase())}}
B.X6.prototype={
R(){return new B.aHn(A.a([],y.r),A.aT(y.N))},
gd6(){return this.c}}
B.aHn.prototype={
Y(){var x=this
x.a4()
x.uV()
x.w=A.d3(C.jZ,new B.e71(x))},
t(){var x=this.w
if(x!=null)x.a2(0)
B.Xf()
this.a3()},
a3L(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a3L=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P2(u.a.c),$async$a3L)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.BG(u.a.c),$async$a3L)
case 4:u.l(new s.e6p(u,e))
u.iC("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a3L,w)},
uV(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uV=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P2(u.a.c),$async$uV)
case 3:t=e
x=4
return A.b(B.BG(u.a.c),$async$uV)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.e6q(u,s))
if(t>0)u.iC("Received "+A.v(t)+" file(s) via My Code.")
u.Pw(u.d)
B.CK(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uV,w)},
Pw(d){return this.bKm(d)},
bKm(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Pw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.length,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.w
x=C.a.i(q==null?"":q).length===0?6:7
break
case 6:x=8
return A.b(B.a9I(r,u.a.c),$async$Pw)
case 8:p=f
if(u.c==null){x=1
break}new B.e5Z(u,r,p).$0()
u.c.eA()
case 7:if(!(C.a.X(r.c,"video/")||r.n3(D.nw))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.Xd(r,u.a.c),$async$Pw)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.I)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.BG(u.a.c),$async$Pw)
case 12:u.l(new o.e6_(u,f))
case 1:return A.h(v,w)}})
return A.i($async$Pw,w)},
PW(d){return this.bQT(d)},
bQT(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$PW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=d.w
r=C.a.i(s==null?"":s)
x=r.length===0?3:4
break
case 3:x=5
return A.b(B.a9I(d,u.a.c),$async$PW)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.e64(u,d,t))
x=6
return A.b(A.fT(new A.fG(t)),$async$PW)
case 6:u.iC("Code "+t+" copied")
x=1
break
case 4:x=7
return A.b(A.fT(new A.fG(r.toUpperCase())),$async$PW)
case 7:u.iC("Code "+r.toUpperCase()+" copied")
case 1:return A.h(v,w)}})
return A.i($async$PW,w)},
iC(d){var x=null,w=this.c
if(w==null)return
w.M(y.q).f.T(A.b3(x,x,x,x,x,C.t,x,A.c(d,x,x,x,x,x,x,x,x,x,x),x,C.Z,x,x,x,x,x,x,x,x,x,x))},
uW(d,e){return this.cQ2(d,e)},
cQ2(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uW=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.e6Q(r,e))
u=3
x=6
return A.b(d.$0(),$async$uW)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.e6R(r))
$.eP.mX()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uW,w)},
gb_T(){var x=this.a
return x.f||x.r||x.w},
JP(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$JP=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gb_T()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.cis(s,n,r,q,o,t),$async$JP)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iC("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.h24(o,u.a.c),$async$JP)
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
return A.b(B.Eg(s,o,r,q,n,t),$async$JP)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JP,w)},
a2L(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a2L=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.asN(u.a.c),$async$a2L)
case 3:p=e
if(u.c==null){x=1
break}if(p==null){u.iC("No organization portal found.")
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
return A.b(A.a6(t,!1).c8(A.e5(new B.e6m(u,r,q),!1,null,y.H)),$async$a2L)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a2L,w)},
a3W(d){return this.cy6(d)},
cy5(){return this.a3W(1)},
cy6(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a3W=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gb_T()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.asK(u.a.c),$async$a3W)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a3W,w)},
afd(d,e,f){return this.c71(d,e,f)},
c71(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$afd=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC(e)
x=1
break}x=3
return A.b(u.uW(new B.e6j(u,d,null,e,f),"Uploading\u2026"),$async$afd)
case 3:case 1:return A.h(v,w)}})
return A.i($async$afd,w)},
bKv(){B.hXn(!1,new B.e62(this))
return},
cDh(){this.l(new B.e6u(this))},
aDj(){var x=0,w=A.j(y.H),v=this
var $async$aDj=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bKv()
return A.h(null,w)}})
return A.i($async$aDj,w)},
af9(){var x=0,w=A.j(y.H),v=this
var $async$af9=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uW(new B.e68(v),"Importing\u2026"),$async$af9)
case 2:return A.h(null,w)}})
return A.i($async$af9,w)},
Uy(d){return this.cPj(d)},
cPj(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$Uy=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.X(t,"video/")||d.n3(D.nw)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a6(t,!1).c8(A.e5(new B.e6N(u,d),!1,null,y.H)),$async$Uy)
case 5:x=1
break
case 4:x=C.a.X(t,"image/")||d.n3(D.U3)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a6(t,!1).c8(A.e5(new B.e6O(u,d),!1,null,y.H)),$async$Uy)
case 8:x=1
break
case 7:x=u.c7K(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a6(t,!1).c8(A.e5(new B.e6P(u,d),!1,null,y.H)),$async$Uy)
case 11:x=1
break
case 10:u.iC("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$Uy,w)},
c7K(d){var x,w
if(C.a.X(d.c,"audio/"))return!0
x=d.b
w=C.a.oy(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.d_e,C.a.aW(x,w+1).toLowerCase())},
aj9(d){return this.coz(d)},
coz(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$aj9=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.X(d.c,"video/")||d.n3(D.nw)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a6(t,!1).c8(A.e5(new B.e6k(u,d),!1,null,y.H)),$async$aj9)
case 5:x=1
break
case 4:u.l(new B.e6l(u,d))
case 1:return A.h(v,w)}})
return A.i($async$aj9,w)},
TS(d){return this.cGg(d)},
cGg(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$TS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC("Nothing selected to share.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.q0(t,s.c,s.f),$async$TS)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.uW(new B.e6G(u,d),"Preparing QR\u2026"),$async$TS)
case 4:case 1:return A.h(v,w)}})
return A.i($async$TS,w)},
alV(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$alV=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.e6H(),A.T(t).k("O<1,n>")).fL(0)}t=u.d
s=A.T(t).k("X<1>")
r=A.B(new A.X(t,new B.e6I(q),s),s.k("L.E"))
if(r.length===0){u.iC("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.TS(r),$async$alV)
case 3:case 1:return A.h(v,w)}})
return A.i($async$alV,w)},
alO(d){return this.cFO(d)},
cFO(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$alO=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3O(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.e6A(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$alO)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.Uy(d)
break
case"qr":u.TS(A.a([d],y.r))
break
case"send_my_code":u.cpf(A.a([d],y.r))
break
case"save":u.ala(d)
break
case"delete":u.KK(d)
break}case 1:return A.h(v,w)}})
return A.i($async$alO,w)},
a_3(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a_3=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.e65(),A.T(t).k("O<1,n>")).fL(0)}t=u.d
s=A.T(t).k("X<1>")
r=A.B(new A.X(t,new B.e66(q),s),s.k("L.E"))
if(r.length===0){u.iC("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.q0(t,s.c,s.f),$async$a_3)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uW(new B.e67(u,r),"Preparing file\u2026"),$async$a_3)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a_3,w)},
aki(d){return this.cwn(d)},
cwn(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$aki=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hYr(d,!1),$async$aki)
case 3:s=f
r=s==null
q=B.a9F(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iC("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aki,w)},
ajf(){var x=0,w=A.j(y.H),v=this,u
var $async$ajf=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.hb_(u,v.a.c),$async$ajf)
case 2:return A.h(null,w)}})
return A.i($async$ajf,w)},
bKu(){B.hXn(!1,new B.e61(this,null))
return},
L3(d,e){return this.cpg(d,e)},
b6J(d){return this.L3(null,d)},
cpf(d){return this.L3(d,null)},
cpg(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$L3=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.T(p).k("X<1>")
k=A.B(new A.X(p,new B.e6n(s),o),o.k("L.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.ya.cq().arx(!0,C.a3V,!1),$async$L3)
case 10:r=g
if(r==null||J.ch(r.a)){x=1
break}x=11
return A.b(s.uW(new B.e6o(l,s,r),"Preparing\u2026"),$async$L3)
case 11:u=2
x=9
break
case 7:u=6
j=t.pop()
q=A.ad(j)
$.an.$1("[doc share send my code pick] "+A.v(q))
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
return A.b(B.bJW(p,l,e,s.a.c),$async$L3)
case 12:m=g
if(s.c==null){x=1
break}if(m)s.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$L3,w)},
K5(d){return this.c6P(d)},
c6P(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$K5=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=C.a.i(d)
q=r.toUpperCase()
x=C.a.X(q,"NGMYDOCRCV|")||C.a.X(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.icJ(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b6J(t),$async$K5)
case 8:x=6
break
case 7:u.iC("Invalid My Code QR.")
case 6:x=1
break
case 4:s=A.ag("^\\d{6}$",!0,!1,!1,!1)
if(s.b.test(r)){u.iC("NGMY Transfer is no longer available. Use My Code or Share via QR.")
x=1
break}x=C.a.X(d,"NGMYDOCSYNC3|")||C.a.X(d,"NGMYDOCSYNC3|z|")?9:10
break
case 9:x=11
return A.b(u.uW(new B.e6h(u,d),"Receiving video\u2026"),$async$K5)
case 11:x=1
break
case 10:x=12
return A.b(u.uW(new B.e6i(u,d),"Receiving\u2026"),$async$K5)
case 12:case 1:return A.h(v,w)}})
return A.i($async$K5,w)},
FM(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$FM=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.Ea()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.aki(t),$async$FM)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.K5(s),$async$FM)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a6(t,!1).c8(A.e5(new B.e6s(u),!1,null,y.N)),$async$FM)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uV(),$async$FM)
case 10:x=1
break
case 9:x=11
return A.b(u.K5(C.a.i(r)),$async$FM)
case 11:case 1:return A.h(v,w)}})
return A.i($async$FM,w)},
ala(d){return this.cBL(d)},
cBL(d){var x=0,w=A.j(y.H),v=this
var $async$ala=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uW(new B.e6r(v,d),"Saving\u2026"),$async$ala)
case 2:return A.h(null,w)}})
return A.i($async$ala,w)},
KK(d){return this.bTi(d)},
bTi(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$KK=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.lJ(s,"Cancel","Delete",d.b+"\n\nRemoves it from this device and clears any shared cloud copy.","Delete this file?"),$async$KK)
case 3:if(!f){x=1
break}s=d.x
t=C.a.i(s==null?"":s)
x=t.length!==0?4:5
break
case 4:x=6
return A.b(B.civ(t),$async$KK)
case 6:case 5:s=d.a
x=7
return A.b(B.FU(u.a.c,s),$async$KK)
case 7:u.r.U(0,s)
x=8
return A.b(u.uV(),$async$KK)
case 8:case 1:return A.h(v,w)}})
return A.i($async$KK,w)},
am0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$am0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3O(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.e6M(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$am0)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ajf()
break
case"import":u.af9()
break}case 1:return A.h(v,w)}})
return A.i($async$am0,w)},
cgu(d){var x=d.c
if(C.a.X(x,"video/")||d.n3(D.nw))return C.rG
if(C.a.X(x,"image/")||d.n3(D.U3))return C.vF
if(C.a.q(x,"pdf"))return S.IU
return D.at4},
C(d){var x,w,v=this,u=null,t=B.a3O(d),s=t.a,r=s[0],q=s[3],p=A.aI(u,u,u,u,C.J6,u,u,u,new B.e6X(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aI(u,u,u,u,D.c3A,u,u,u,v.e?u:v.gcoW(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcDg()
n.push(A.aI(u,u,u,u,A.V(v.r.a===x?D.bYw:E.atu,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aI(u,u,u,u,C.a5N,u,u,u,v.e?u:v.gcgv(),u,u,u,u,"Scan QR",u))
n.push(A.aI(u,u,u,u,C.pe,u,u,u,v.e?u:v.gb7P(),u,u,u,u,"Upload files",u))
n.push(A.aI(u,u,u,u,D.c5p,u,u,u,v.e?u:new B.e6Y(v),u,u,u,u,"More options",u))
q=A.eS(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lY(new B.e6Z(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.dn(!0,A.q(u,u,C.f,u,u,new A.p(u,u,u,u,u,new A.bX(C.z,0.5,C.w,u,0,A.a([p.j(A.Q(d).ax.a===C.I?0.18:0.12),s[5].j(0)],n),u,u),C.a6),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.dn(!0,A.q(u,u,C.f,u,u,new A.p(u,u,u,u,u,new A.bX(C.z,0.5,C.w,u,0,A.a([C.aB.j(A.Q(d).ax.a===C.I?0.12:0.08),C.aB.j(0)],n),u,u),C.a6),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.jL(s[1].j(0.5),u,C.aB,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aDb(C.jJ,s,!0,t,w?u:v.gcGh(),u),1)
x.push(new A.C(C.ap6,A.l6(new B.e7_(),A.A(A.a([s,C.ar,A.E(new B.aDb(C.u_,"Export",!1,t,w?u:v.gbXb(),u),1)],o),C.l,u,C.e,C.i,0,u,u),C.cn,C.iS,u,u,new A.bq(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.biT(t,v.e?u:v.gb7P(),u)
else s=A.kv(!0,u,u,new B.e70(v,t),s,u,D.bIY,u,u,!1,!1)
x.push(A.E(s,1))
return A.c6(q,r,new A.am(C.a0,u,C.ac,C.t,A.a([p,n,A.w(x,C.l,u,C.e,C.i,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aDb.prototype={
C(d){var x,w,v,u=this,t=null,s=A.o(16)
if(u.e){x=A.bp(C.aB,t,t,0,C.c,t,C.tR,t,new A.ba(s,C.a1),t,t,t)
return A.dg(A.V(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cg,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dj(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.tR,t,new A.ba(s,C.a1),new A.ax(v,1,C.r,-1),t,t,t,t)
return A.eo(A.V(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fl,t,t,t),u.r,v)}}
B.biT.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.aB.j(0.16)],y.O),t=A.K(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.l6(new B.diF(),new A.C(E.a31,A.w(A.a([A.l6(new B.diG(),A.q(x,A.V(C.Ac,v[5],x,x,x,36),C.f,x,x,new A.p(x,x,t,x,x,new A.a7(C.ax,C.aC,C.w,u,x,x),C.a6),x,88,x,x,x,x,x,88),C.em,C.hB,x,x,new A.bq(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.l(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.T,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.l(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dg(C.pe,x,D.hn7,this.d,A.bp(C.aB,x,x,x,C.c,x,C.PT,x,new A.ba(A.o(16),C.a1),x,x,x))],y.p),C.l,x,C.e,C.P,0,C.p),x),C.cn,C.Dd,x,x,new A.bq(0,1,w),s),x,x,x)}}
B.aeY.prototype={
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d,h=i.w,g=C.a.i(h==null?"":h).toUpperCase()
h=A.dx(0,0,0,380+C.n.D(k.c*45,0,360),0,0)
x=k.f.a
w=x[2]
v=A.o(18)
u=k.e
t=u?C.aB.j(0.85):x[1]
s=u?1.5:1
r=A.o(18)
q=A.o(14)
p=i.c
o=!C.a.X(p,"video/")
if(!o||i.n3(D.nw))p=D.dE6
else{p=C.a.X(p,"image/")||i.n3(D.U3)
n=y.O
p=p?A.a([C.cZ,C.aB],n):A.a([C.aO.j(0.85),C.aB.j(0.7)],n)}p=A.q(j,A.V(k.w,C.c,j,j,j,22),C.f,j,j,new A.p(j,j,j,q,j,new A.a7(C.ax,C.aC,C.w,p,j,j),C.m),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.l(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.gatT()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n3(D.nw))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bb,A.E(A.w(A.a([q,C.at,A.c(C.d.aK(n," \xb7 "),j,2,C.a2,j,j,j,A.l(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.i,0,C.p),1)],l)
if(m)l.push(A.aI(j,j,j,j,A.V(C.h4,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cp))
if(!(!o||i.n3(D.nw)))l.push(A.hmP(C.aB,!1,j,j,j,!1,j,j,new B.dj1(k),j,j,new A.ba(A.o(5),C.a1),j,j,!1,u))
x=A.V(C.pa,x[4],j,j,j,j)
l.push(A.aI(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cp))
return A.l6(new B.dj2(),new A.C(C.dX,A.aE(!1,C.a3,!0,j,A.aN(!1,r,!0,new A.C(C.a2t,A.A(l,C.l,j,C.e,C.i,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.ba(v,new A.ax(t,s,C.r,-1)),j,j,C.ai),j),C.cn,h,new A.b9("docshare_row_"+i.a,y.aw),j,new A.bq(0,1,y.X),y.i)}}
B.a0B.prototype={
R(){return new B.aDg()},
gd6(){return this.c}}
B.aDg.prototype={
Y(){this.a4()
this.zh()},
t(){B.icY(this.e)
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
n=B.id0(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.id_(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.diZ(s))
x=1
break}s.l(new B.dj_(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ad(l)
if(s.c==null){x=1
break}s.l(new B.dj0(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$zh,w)},
a4W(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a4W=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.d
x=q==null?3:4
break
case 3:t=u.a
x=5
return A.b(B.ti(t.c,t.d),$async$a4W)
case 5:q=e
case 4:if(q==null||q.length===0){t=u.c
if(t==null){x=1
break}t.M(y.q).f.T(D.fGl)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.akB(q,s,t.length===0?"image/jpeg":t,null,s),$async$a4W)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a4W,w)},
c6I(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.ku(u,C.z,v,new B.diX(w,t),C.hD,C.dE,!0,v,v,v,v)
else if(t!=null&&!C.aI.gau(t))x=A.hb(t,C.z,v,new B.diY(w),C.hD,C.dE,!0,v,!1,v,v)
else return C.bL
return A.u8(C.ag,x,!0,4,0.5,!0,!0,v)},
C(d){var x,w,v=this,u=null,t=B.a3O(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.l(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aI(u,u,u,u,C.Ek,u,u,u,v.gbbF(),u,u,u,u,"Share / save",u))
r=A.eS(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.GJ
else{q=v.r
if(q!=null)t=new A.C(C.eA,A.c(q,u,u,u,u,u,u,A.l(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c2(w,".heic")||C.a.c2(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eA,A.w(A.a([A.c(q,u,u,u,u,u,u,A.l(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aN,A.dg(C.Ek,u,D.h4Q,v.gbbF(),A.bp(C.aB,u,u,u,u,u,u,u,u,u,u,u))],p),C.l,u,C.e,C.P,0,C.p),u)
t=p}else t=v.c6I()}return A.c6(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a0y.prototype={
R(){return new B.aDd(A.a5P(),C.bG,C.bG)},
gd6(){return this.c}}
B.aDd.prototype={
Y(){var x,w,v=this
v.a4()
x=v.d
w=x.CW
new A.fL(w,A.a3(w).k("fL<1>")).iQ(new B.diC(v))
x.gd38().iQ(new B.diD(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fL(x,A.a3(x).k("fL<1>"))}if(x==null)x=C.bgq
x.iQ(new B.diE(v))
v.zh()},
zh(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$zh=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.ti(p.c,p.d),$async$zh)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.div(s))
x=1
break}x=8
return A.b(s.d.ud(0,new A.a64(r,s.a.d.c)),$async$zh)
case 8:if(s.c==null){x=1
break}s.l(new B.diw(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ad(n)
if(s.c==null){x=1
break}s.l(new B.dix(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$zh,w)},
a1q(){var x=0,w=A.j(y.H),v=this,u
var $async$a1q=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.hv(0),$async$a1q)
case 5:x=3
break
case 4:x=6
return A.b(u.iU(0),$async$a1q)
case 6:case 3:return A.h(null,w)}})
return A.i($async$a1q,w)},
aYJ(d){var x=d.a
return C.a.b1(C.n.v(C.n.ao(x,6e7)%60),2,"0")+":"+C.a.b1(C.n.v(C.n.ao(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a3()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a3O(d),m=C.n.ao(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.eS(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.l(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.GJ
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.l(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.q(o,D.bZz,C.f,o,o,new A.p(o,o,o,A.o(24),o,M.RZ,C.m),o,88,o,o,o,o,o,88)
t=A.kU(C.aB,o,o,o,m,0,o,new B.diy(p),C.n.D(C.n.ao(p.w.a,1000),0,m))
x=A.c(p.aYJ(p.w)+" / "+p.aYJ(p.x),o,o,o,o,o,o,A.l(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.bp(C.aB,o,o,o,o,D.fCJ,o,o,o,o,o,o)
r=p.f
q=A.V(r?K.vI:C.fU,o,o,o,o,o)
x=A.w(A.a([u,C.lr,t,x,C.dg,A.dg(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcgy(),s)],y.p),C.l,o,C.e,C.P,0,C.p)}}return A.c6(v,w,A.at(new A.C(C.q3,x,o),o,o,o),o,!1,!1,o,o)}}
B.Rw.prototype={
R(){return new B.aDj()},
gd6(){return this.c}}
B.aDj.prototype={
Y(){this.a4()
this.RL()},
RL(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$RL=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hp2(o.c,o.d,new B.djf(s)),$async$RL)
case 7:r=e
if(r==null||r.length===0){s.l(new B.djg(s))
x=1
break}s.e=r
q=Q.iBt(r)
if(q==null){s.l(new B.djh(s))
x=1
break}s.d=q
q.aV(0,s.gb6w())
x=8
return A.b(q.j8(0).d3(0,C.o6),$async$RL)
case 8:if(s.c==null){x=1
break}s.l(new B.dji(s))
x=9
return A.b(q.qO(0),$async$RL)
case 9:q.ux(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ad(m)
if(s.c==null){x=1
break}s.l(new B.djj(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$RL,w)},
cn4(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.djk(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Ew(0,x.gb6w())
w=x.d
if(w!=null)w.t()
B.iMh(x.e)
x.a3()},
ahx(){var x=0,w=A.j(y.H),v=this,u,t
var $async$ahx=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b44(u.c,u.d),$async$ahx)
case 2:t=e
u=v.c
if(u!=null)u.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$ahx,w)},
C(d){var x,w,v,u=this,t=null,s=B.a3O(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.l(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.eS(A.a([A.aI(t,t,t,t,C.on,t,t,t,u.gcgs(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ir(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.GJ
else{q=u.r
if(q!=null)s=new A.C(C.eA,A.c(q,t,t,t,t,t,t,A.l(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.akZ(q)
q=q.f
w=q?0:0.85
v=A.o(50)
s=new A.fD(x,new A.am(C.z,t,C.ac,C.t,A.a([new A.Bb(s,t),A.aA(t,A.xU(A.q(t,A.V(q?K.vI:C.fU,C.c,t,t,t,48),C.f,t,t,new A.p(C.bd,t,t,v,t,t,C.m),t,t,t,t,C.bR,t,t,t),C.b0,C.a3,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.djm(u),t,t,t,t,t,t,!1,C.a4)],o),t),t)}else s=C.bL}}return A.c6(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a0D.prototype={
R(){return new B.aDh(new A.cB(null,y.A))}}
B.aDh.prototype={
gcPI(){var x,w,v=this.a
if(v.e!==D.Vs)return null
x=C.a.i(v.c)
if(!C.a.X(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aW(x,13))
if(C.a.X(w,"WR"))return w
return null},
gcPh(){var x,w,v=this.a
if(v.e!==D.Bd)return null
x=C.a.i(v.c)
if(!C.a.X(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aW(x,13))
if(C.a.X(w,"VT"))return w
return null},
Y(){var x,w,v=this
v.a4()
x=v.gcPI()
if(x!=null){v.SV(x)
v.e=A.d3(V.Df,new B.djb(v,x))}w=v.gcPh()
if(w!=null){v.SU(w)
v.f=A.d3(C.fg,new B.djc(v,w))}},
t(){var x=this.e
if(x!=null)x.a2(0)
x=this.f
if(x!=null)x.a2(0)
this.a3()},
SU(d){return this.cuz(d)},
cuz(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$SU=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.asS(d),$async$SU)
case 3:t=f
x=4
return A.b(B.ciO(d),$async$SU)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.dj3(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$SU,w)},
SV(d){return this.cuA(d)},
cuA(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$SV=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.hbJ(d),$async$SV)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bHH(t),$async$SV)
case 4:if(u.c==null){x=1
break}u.l(new B.dj4(u))
u.c.M(y.q).f.T(D.aY4)
case 1:return A.h(v,w)}})
return A.i($async$SV,w)},
gccf(){switch(this.a.e.a){case 1:return"Share QR"
case 2:return"Instant restore"
case 0:return"Direct transfer"
case 3:return"Direct link"
case 4:return"Video share"}},
gcgt(){switch(this.a.e.a){case 1:return"Receiver scans once \u2014 files restore to their Doc Share library."
case 2:return"Receiver scans once \u2014 files restore instantly."
case 0:return"Keep this screen open until the other phone finishes. They scan with Doc Share \u2192 Scan QR."
case 3:return"Receiver scans this QR. Connection completes automatically when they accept."
case 4:return this.w?"Video is ready. Receiver scans with Doc Share \u2192 Scan QR.":"Uploading video to cloud\u2026 keep this screen open until ready."}},
a4F(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a4F=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(!A.Ea()){t=u.c
if(t!=null)t.M(y.q).f.T(D.fJw)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a6(t,!1).c8(A.e5(new B.dj5(),!1,null,y.N)),$async$a4F)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bHH(s),$async$a4F)
case 4:t=u.c
if(t!=null)t.M(y.q).f.T(D.aY4)
case 1:return A.h(v,w)}})
return A.i($async$a4F,w)},
acZ(d){return this.bQU(d)},
bQU(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$acZ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.fT(new A.fG(C.d.aK(t,", "))),$async$acZ)
case 3:if(d.e!=null){t=d.M(y.q).f
t.T(A.b3(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$acZ,w)},
ahv(d){return this.bQC(d)},
bQC(d){var x=0,w=A.j(y.H),v=this
var $async$ahv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.fT(new A.fG(v.a.c)),$async$ahv)
case 2:if(d.e!=null)d.M(y.q).f.T(D.fGP)
return A.h(null,w)}})
return A.i($async$ahv,w)},
a4z(d){return this.cBN(d)},
cBN(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a4z=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.arJ(s.d,4),$async$a4z)
case 7:r=f
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rK(r,"ngmy_doc_share_qr.png"),$async$a4z)
case 8:q=f
if(d.e!=null)d.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c(q,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
n=t.pop()
p=A.ad(n)
if(d.e!=null)d.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c("Could not save QR: "+A.v(p),null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a4z,w)},
gb19(){var x,w=this.a
if(w.e!==D.Kq)return null
x=C.a.i(w.c)
if(C.a.X(x,"N2|"))return C.a.i(C.a.aW(x,3))
if(C.a.X(x,"http://")||C.a.X(x,"https://"))return x
if(C.a.X(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aW(x,13))
return null},
acW(d){return this.bQN(d)},
bQN(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$acW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gb19()
if(t==null){x=1
break}x=3
return A.b(A.fT(new A.fG(C.a.X(t,"http")?t:"N2|"+t)),$async$acW)
case 3:if(d.e!=null)d.M(y.q).f.T(D.fIv)
case 1:return A.h(v,w)}})
return A.i($async$acW,w)},
ahw(){var x=0,w=A.j(y.H),v=this,u
var $async$ahw=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Xf(),$async$ahw)
case 2:u=v.c
if(u!=null)A.a6(u,!1).N(null)
return A.h(null,w)}})
return A.i($async$ahw,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a3O(d),i=m.a,h=i.c
if(h.length>48)h=C.a.av(h,0,44)+"\u2026"
i=i.e
i=i!==D.Kq&&i!==D.Vs&&i!==D.Bd
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.l(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.eS(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.Kq||t===D.Vs||t===D.Bd?l:A.aI(l,l,l,l,C.lK,l,l,l,m.gb4k(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.o(24)
r=A.K(C.aB.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.N,A.qA(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.by,A.c(""+q.d+" file(s) \xb7 "+m.gccf(),l,l,l,l,l,l,A.l(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.Kq){t=C.aB.j(0.12)
o=A.o(20)
C.d.u(q,A.a([C.N,A.q(l,A.c(k,l,l,l,l,l,l,A.l(l,l,C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(t,l,l,o,l,l,C.m),l,l,l,l,C.lF,l,l,l)],p))}q.push(C.aN)
q.push(A.c(m.gcgt(),l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aK(t,", ")
C.d.u(q,A.a([C.T,A.c(t,l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.O,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.hC(D.c9v,D.heG,new B.dj6(m,d),l)],p))}if(m.a.e===D.Kq&&m.gb19()!=null)C.d.u(q,A.a([C.T,A.c("Code: "+h,l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a7,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.hC(D.c5M,D.hbf,new B.dj7(m,d),l)],p))
if(m.a.e===D.Bd){x=(m.w?C.dT:C.aB).j(0.12)
t=A.o(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a1(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.N,A.q(l,A.c(o,l,l,l,l,l,l,A.l(l,l,m.w?C.GN:C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(x,l,l,t,l,l,C.m),l,l,l,l,C.lF,l,l,l)],p))}if(m.a.e===D.Vs){x=(m.r?C.dT:C.aB).j(0.12)
t=A.o(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.N,A.q(l,A.c(n,l,l,l,l,l,l,A.l(l,l,o?C.GN:C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(x,l,l,t,l,l,C.m),l,l,l,l,C.lF,l,l,l),C.ae,A.dg(D.c15,l,D.hhR,m.gcCa(),A.bp(C.aB,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pj(i,A.c6(v,w,new A.C(C.ad,A.w(A.a([A.E(A.q(l,A.w(q,C.l,l,C.ba,C.i,0,C.p),C.f,l,l,new A.p(u,l,r,s,l,l,C.m),l,l,l,l,C.ad,l,l,1/0),1),C.ae,A.A(A.a([A.E(A.eo(I.Ei,l,C.XS,new B.dj8(m,d),l),1),C.ar,A.E(A.dg(C.AB,l,C.aed,new B.dj9(m,d),A.bp(C.aB,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.l,l,C.e,C.i,0,l,l),C.N,new A.a4(1/0,l,A.bI(U.BQ,l,m.gb4k(),A.bp(C.aO,l,l,l,l,C.hw,l,l,l,l,l,l)),l)],p),C.l,l,C.e,C.i,0,C.p),l),l,!1,!1,l,l),new B.dja(),y.C)}}
B.aeW.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.l(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.o(16),u=y.p
v=A.cb(A.w(A.a([w,C.aN,A.q(x,A.qA(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.p(C.c,x,x,v,x,x,C.m),x,x,x,x,C.bE,x,x,x)],u),C.l,x,C.e,C.P,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.en(A.a([A.bI(C.BR,x,new B.diu(d),x)],u),x,x,C.nQ,v,x,x,x,x,D.h3M,x)}}
B.a0x.prototype={
R(){return new B.aDc(A.Al(C.zr,C.oJ,C.vU))}}
B.aDc.prototype={
t(){this.d.t()
this.a3()},
aBF(d){var x,w,v,u,t
if(this.e)return
for(x=d.a,w=x.length,v=0;v<w;++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(C.a.X(t,"NGMYDOCSYNC3A|")){this.e=!0
x=this.c
x.toString
A.a6(x,!1).N(t)
return}}},
C(d){var x=null
return A.c6(A.eS(x,x,x,!0,!0,C.v,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.hbN,x,x,x,1,x,!0),C.v,A.Ak(this.d,C.c1,this.gaBE()),x,!1,!1,x,x)}}
B.a0E.prototype={
R(){return new B.aDi(A.Al(C.zr,C.oJ,C.vU))},
gd6(){return this.c}}
B.aDi.prototype={
c7M(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.X(x,"NGMYDOCSYNC")||C.a.X(x,"N2|")||C.a.X(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ajG(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ajG=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.Nq("text/plain"),$async$ajG)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.M(y.q).f.T(D.fJq)
x=1
break}s=u.c
if(s!=null)A.a6(s,!1).N(t)
case 1:return A.h(v,w)}})
return A.i($async$ajG,w)},
adP(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$adP=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hYr(p,!0),$async$adP)
case 3:t=e
p=t==null
s=B.a9F(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.M(y.q).f.T(D.fFW)
x=1
break}p=u.c
if(p!=null)A.a6(p,!1).N(s)
case 1:return A.h(v,w)}})
return A.i($async$adP,w)},
t(){this.d.t()
this.a3()},
aBF(d){var x,w,v,u,t,s=this
if(s.e)return
for(x=d.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(!s.c7M(t))continue
s.e=!0
x=s.c
x.toString
A.a6(x,!1).N(t)
return}},
C(d){var x,w=this,v=null,u=A.aI(v,v,v,v,F.auw,v,v,v,w.gbWF(),v,v,v,v,"Enter QR share code",v),t=A.aI(v,v,v,v,F.a5V,v,v,v,w.gcrO(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.eS(A.a([u,t,A.aI(v,v,v,v,A.V(w.f?C.rz:R.R5,v,v,v,v,v),v,v,v,new B.dje(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.v,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.hiO,v,v,v,1,v,!0)
u=A.Ak(w.d,C.c1,w.gaBE())
x=A.o(20)
return A.c6(t,C.v,new A.am(C.a0,v,C.ac,C.t,A.a([u,A.at(A.q(v,v,C.f,v,v,new A.p(v,v,A.K(C.aO,C.r,4),x,v,v,C.m),v,300,v,v,v,v,v,300),v,v,v),D.eSa],s),v),v,!1,!1,v,v)}}
B.biU.prototype={
C(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q)x=C.pW
else x=s.w?C.aB:s.f.a[3].j(0.85)
w=A.o(14)
v=s.w?C.aB.j(0.12):s.f.a[0]
u=A.o(12)
u=A.q(r,A.V(s.c,x,r,r,r,22),C.f,r,r,new A.p(v,r,r,u,r,r,C.m),r,40,r,r,r,r,r,40)
v=y.p
t=A.a([A.c(s.d,r,r,r,r,r,r,A.l(r,r,q?C.pW:s.f.a[3],r,r,r,r,r,r,r,r,14,r,r,C.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v)
q=s.e
if(q!=null)t.push(A.c(q,r,r,r,r,r,r,A.l(r,r,s.f.a[4],r,r,r,r,r,r,r,r,11,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r))
return A.aE(!1,C.a3,!0,r,A.aN(!1,w,!0,new A.C(C.a37,A.A(A.a([u,C.bb,A.E(A.w(t,C.B,r,C.e,C.i,0,C.p),1),A.V(C.eO,s.f.a[4],r,r,r,22)],v),C.l,r,C.e,C.i,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.ai)}}
B.ac6.prototype={
a9(){return"RTCDataChannelState."+this.b}}
B.Qf.prototype={
a9(){return"RTCSignalingState."+this.b}}
B.Zw.prototype={
a9(){return"RTCIceGatheringState."+this.b}}
B.Qe.prototype={
a9(){return"RTCPeerConnectionState."+this.b}}
B.Gp.prototype={
a9(){return"RTCIceConnectionState."+this.b}}
B.cwW.prototype={}
B.Go.prototype={}
B.ac5.prototype={}
B.axs.prototype={}
B.Zx.prototype={}
var z=a.updateTypes(["az<~>()","P(jY)","n(jY)","X6(Z)","~()","a0A(Z)","G(G,jY)","Rw(Z)","~(lP)","cs(Go)","az<jY?>(@)","X4(Z)","X8(Z)","C(jY)","jY(@)","a9<n,@>(jY)","a0z(Z)","X5(Z)","a0B(Z)","a0y(Z)","a0D(Z)","aeW(Z)","ah<jY>()","a0E(Z)","aeY(Z,G)","a0x(Z)","a9<n,aG>(jY)","cs(Zw)","cs(ac5)","az<cs>(Go)"])
B.cwS.prototype={
$1(d){var x=this.a
x.x=D.aUG
x.y.K(0,D.aUG)},
$S:74}
B.cwT.prototype={
$1(d){var x=this.a
x.x=D.aUF
x.y.K(0,D.aUF)},
$S:74}
B.cwU.prototype={
$1(d){var x=this.a
x.al2(A.a4x(d.data)).bC(new B.cwR(x),y.b)},
$S:74}
B.cwR.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.cwV.prototype={
$1(d){},
$S:74}
B.cwY.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.ihY(d.channel))},
$S:18}
B.cwZ.prototype={
$1(d){},
$S:18}
B.cx_.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.iCD(w.iceConnectionState)
x.cx=w
if($.hzf())switch(w.a){case 0:x.cy=D.aUL
break
case 1:x.cy=D.aUM
break
case 3:x.cy=D.aUN
break
case 5:x.cy=D.aUJ
break
case 6:x.cy=D.aUK
break
case 7:x.cy=D.abP
break
default:break}},
$S:113}
B.cx0.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.iCE(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:113}
B.cx1.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.iNX(w.signalingState)},
$S:113}
B.cx2.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.iLY(w.connectionState)},
$S:113}
B.cx3.prototype={
$1(d){},
$S:113}
B.cx4.prototype={
$1(d){},
$S:18}
B.fJV.prototype={
$1(d){var x=y.F.a(new A.qT([],[]).oo(d.target.result,!1)),w=C.xb.q(x.objectStoreNames,"blobs")
if(!w)C.x8.Hl(x,"blobs")},
$S:176}
B.haO.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xL.fz(this.b)
$.eP.mX()
this.c.$1(d)},
$S:410}
B.haQ.prototype={
$1(d){return this.a.$1(B.irA(this.b,this.c))},
$S:28}
B.haP.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:28}
B.haN.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.hb2.prototype={
$1(d){var x=this
return B.hLP(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.hb3.prototype={
$1(d){var x=this
return B.hLP(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fMz.prototype={
$1(d){var x=this
return B.cip(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.diN.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.diK.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cip(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.diM.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cip(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.diL.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cip(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.diP.prototype={
$4(d,e,f,g){var x=null
return A.kk(A.A(A.a([A.aI(x,x,x,x,D.c_G,x,x,x,new B.diO(d),x,x,x,x,x,x),A.E(A.Ga(D.TL,!0,x,!1,C.a5_,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.l,x,C.e,C.i,0,x,x),D.TL,x,g,C.aq4,0,e,f)},
$C:"$4",
$R:4,
$S:441}
B.diO.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.fOI.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.eZ,y.m).w,t=this.a,s=t?C.j2:C.c,r=A.o(28),q=A.q(v,D.bCH,C.f,v,v,D.bbG,v,v,v,v,D.apQ,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aT
o=A.aP(v,C.M,!1,v,!0,C.t,v,A.aQ(),p,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.o(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c4b,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.an,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aT
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.q(v,A.w(A.a([q,new A.C(C.Dw,A.w(A.a([o,C.ae,A.aP(v,C.M,!1,v,!0,C.t,v,A.aQ(),x,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.o(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.auN,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.an,v,v,v,v),C.by,A.A(A.a([A.E(A.dV(C.dy,new B.fOG(d),v),1),C.ar,A.E(A.bI(D.had,v,new B.fOH(p,x,d),A.bp(C.b8,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.l,v,C.e,C.i,0,v,v)],w),C.l,v,C.e,C.i,0,C.p),v)],w),C.l,v,C.e,C.P,0,C.p),C.f,v,v,new A.p(s,v,v,r,v,v,C.m),v,v,v,C.HY,v,v,v,v),v)},
$S:62}
B.fOG.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.fOH.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.M(y.q).f.T(D.fH5)
return}x=w.b.a.a
A.a6(w.c,!1).N(new B.aFY(v,x))},
$S:0}
B.fPb.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.eZ,y.m).w,u=x.a,t=u?C.j2:C.c,s=A.o(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.q(w,A.w(A.a([A.q(w,D.bCx,C.f,w,w,D.bda,w,w,w,w,D.apQ,w,w,1/0),new A.C(C.Dw,A.w(A.a([A.aP(w,C.M,!1,w,!0,C.t,w,A.aQ(),r,w,w,w,w,w,2,B.huB(u,"Organization name",C.Iu,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.T,A.aP(w,C.M,!1,w,!0,C.t,w,A.aQ(),q,w,w,w,w,w,2,B.huB(u,"Access code",C.mF,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.T,A.aP(w,C.M,!1,w,!0,C.t,w,A.aQ(),p,w,w,w,w,w,2,B.huB(u,"Member password",C.Eh,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.by,A.bI(D.hiV,w,new B.fPa(r,q,p,d),A.bp(C.aB,w,w,w,w,C.hw,w,w,w,w,w,w))],o),C.l,w,C.e,C.i,0,C.p),w)],o),C.l,w,C.e,C.P,0,C.p),C.f,w,w,new A.p(t,w,w,s,w,w,C.m),w,w,w,C.HY,w,w,w,w),w)},
$S:62}
B.fPa.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.M(y.q).f.T(D.fHa)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a6(v.d,!1).N(new B.aJd(u,x,w))},
$S:0}
B.cig.prototype={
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
p=C.a.X(j,"http")?A.cI(j,0,null):s.b.aY(j)
u=4
x=7
return A.b(A.uT(p,null).d3(0,C.a22),$async$$1)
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
B.cim.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cin.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.cio.prototype={
$1(d){return d.b},
$S:z+2}
B.cii.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cij.prototype={
$1(d){return d.b},
$S:z+2}
B.cih.prototype={
$1(d){return A.a1(y.f.a(d),y.N,y.z)},
$S:14}
B.cik.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.cil.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.hb0.prototype={
$1(d){return new B.X4(this.a,null)},
$S:z+11}
B.hb1.prototype={
$1(d){return new B.X8(this.a,this.b,this.c,null)},
$S:z+12}
B.e5V.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.e73.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.e74.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.e75.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.e72(x,d))},
$S:2}
B.e72.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e76.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e77.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.e78.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.e79.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e7a.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.e7b.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e7e.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*14)),e)},
$S:91}
B.e7c.prototype={
$1(d){var x=this.a
return x.f?null:x.a1p()},
$S:2}
B.e7d.prototype={
$1(d){var x,w,v=null,u=A.o(11),t=C.aB.j(this.a?0.22:0.12),s=d.c
if(C.a.X(s,"image/")||d.n3(D.U3))s=C.vF
else s=C.a.X(s,"video/")||d.n3(D.nw)?C.rG:D.at4
x=this.b.a
w=y.p
return new A.C(C.k_,A.A(A.a([A.q(v,A.V(s,C.aB,v,v,v,18),C.f,v,v,new A.p(t,v,v,u,v,v,C.m),v,36,v,v,v,v,v,36),C.ar,A.E(A.w(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.l(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.O,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.gatT(),v,v,v,v,v,v,A.l(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.i,0,C.p),1)],w),C.l,v,C.e,C.i,0,v,v),v)},
$S:z+13}
B.e5W.prototype={
$0(){return this.a.r=!0},
$S:0}
B.e5X.prototype={
$0(){return this.a.r=!1},
$S:0}
B.ciq.prototype={
$2(d,e){return new A.bw(J.k(d),J.k(e),y.M)},
$S:100}
B.cir.prototype={
$2(d,e){return new A.bw(J.k(d),J.k(e),y.M)},
$S:100}
B.hc1.prototype={
$2(d,e){return e===this.a},
$S:277}
B.fGS.prototype={
$1(d){return J.k(d)},
$S:15}
B.fMN.prototype={
$1(d){var x=this.b
B.ipk(C.Ij.ga9m(this.a)).bC(x.gD7(x),y.H)},
$S:137}
B.fMO.prototype={
$1(d){return this.a.di(0,null)},
$S:137}
B.fMP.prototype={
$0(){return null},
$S:12}
B.ciF.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fMQ.prototype={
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
u=J.k(u==null?new A.W(Date.now(),0,!1).aa().af():u)
t=p.h(0,"note")
t=t==null?q:J.k(t)
s=p.h(0,"fromSender")
s=s==null?q:J.k(s)
r=p.h(0,"shortCode")
r=r==null?q:J.k(r)
p=p.h(0,"stashToken")
return new B.jY(o,x,w,v,u,t,s,r,p==null?q:J.k(p))},
$S:z+14}
B.fRn.prototype={
$1(d){return d.ak()},
$S:z+15}
B.fKX.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fKY.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.ciK.prototype={
$1(d){return C.a.X(d.c,"video/")||d.n3(D.nw)},
$S:z+1}
B.hgo.prototype={
$1(d){return new B.a0z(this.a,null)},
$S:z+16}
B.diJ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fQ()},
$S:7}
B.diH.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a6(w,!1).N(x)
return null},
$S:2}
B.diI.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.e71.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a3L()},
$S:10}
B.e6p.prototype={
$0(){var x=J.bL1(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e6q.prototype={
$0(){var x=J.bL1(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e5Z.prototype={
$0(){var x=this.a,w=C.d.bn(x.d,new B.e5Y(this.b))
if(w>=0){x=x.d
x[w]=x[w].aIY(this.c)}},
$S:0}
B.e5Y.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e6_.prototype={
$0(){var x=J.bL1(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e64.prototype={
$0(){var x=this.a,w=C.d.bn(x.d,new B.e63(this.b))
if(w>=0){x=x.d
x[w]=x[w].aIY(this.c)}},
$S:0}
B.e63.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e6Q.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.e6R.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.e6m.prototype={
$1(d){return new B.X5(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.e6j.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.JP(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.X9(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uV(),$async$$0)
case 5:s=J.a0(t)
x=s.gco(t)?6:7
break
case 6:x=8
return A.b(r.a3W(s.gI(t)),$async$$0)
case 8:case 7:r.iC(s.gau(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e62.prototype={
$1(d){this.a.afd(d,"No files selected.","Added")},
$S:410}
B.e6u.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a7(0)
else w.u(0,new A.O(x,new B.e6t(),A.T(x).k("O<1,n>")))},
$S:0}
B.e6t.prototype={
$1(d){return d.a},
$S:z+2}
B.e68.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.ya.cq().d5b(C.a3V,!0),$async$$0)
case 7:r=e
o=r
q=o==null?null:J.eF(o.a)
o=q
if((o==null?null:o.c)!=null){o=q.c
o.toString
o=!C.aI.gau(o)}else o=!1
if(o){o=q.c
o.toString
k=A.k2(o,0,null)}u=2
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
case 6:if(k==null||C.a.i(k).length===0){s.a.iC("Could not read file.")
x=1
break}m=C.a.i(k)
if(!C.a.q(m,"ngmyDocShareBundle")&&!C.a.X(m,"NGMYDOCSYNC")&&!C.a.X(m,"{")){s.a.iC("That is a regular file. Tap + Add to upload photos, videos, or documents.")
x=1
break}o=s.a
x=8
return A.b(B.asR(null,m,o.a.c),$async$$0)
case 8:l=e
if(l==null||J.ch(l)){o.iC("Could not import \u2014 use a Doc Share file or scan a QR code.")
x=1
break}x=9
return A.b(o.uV(),$async$$0)
case 9:o.iC("Imported "+J.ab(l)+" file(s).")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$0,w)},
$S:1}
B.e6N.prototype={
$1(d){return new B.Rw(this.a.a.c,this.b,null)},
$S:z+7}
B.e6O.prototype={
$1(d){return new B.a0B(this.a.a.c,this.b,null)},
$S:z+18}
B.e6P.prototype={
$1(d){return new B.a0y(this.a.a.c,this.b,null)},
$S:z+19}
B.e6k.prototype={
$1(d){return new B.Rw(this.a.a.c,this.b,null)},
$S:z+7}
B.e6l.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.e6G.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.JP(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a9H(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iC("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.cy5(),$async$$0)
case 5:x=6
return A.b(p.uV(),$async$$0)
case 6:r=A.T(t).k("O<1,n>")
r=new A.O(new A.O(t,new B.e6C(p),r),new B.e6D(),r.k("O<aj.E,n>")).c0(0,new B.e6E())
q=A.B(r,r.$ti.k("L.E"))
t=p.c
t.toString
x=7
return A.b(A.a6(t,!1).c8(A.e5(new B.e6F(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.q_(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.Xf(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6C.prototype={
$1(d){var x=this.a,w=C.d.bn(x.d,new B.e6B(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.e6B.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e6D.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.e6E.prototype={
$1(d){return d.length!==0},
$S:3}
B.e6F.prototype={
$1(d){var x=this.a
return new B.a0D(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.e6H.prototype={
$1(d){return d.a},
$S:z+2}
B.e6I.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.e6A.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.aB.j(0.35),q=A.at(A.q(v,v,C.f,v,v,new A.p(t[4].j(0.35),v,v,A.o(99),v,v,C.m),v,4,v,C.kN,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.l(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.gatT(),v,v,v,v,v,v,A.l(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.X(p.c,"video/")
w=!x||p.n3(D.nw)?C.u3:C.ok
p=!x||p.n3(D.nw)?"Play video":"View"
return new A.bP(new A.p(s,v,new A.bE(new A.ax(r,1,C.r,-1),C.a1,C.a1,C.a1),C.lw,v,v,C.m),C.bn,A.bn(!0,new A.C(C.Dr,A.w(A.a([q,o,t,C.az,B.a0C(!1,u,!1,w,p,new B.e6v(d),v),B.a0C(!1,u,!1,C.jJ,"Share via QR",new B.e6w(d),"Letters/numbers QR code"),B.a0C(!1,u,!1,D.a54,"Send to their Code",new B.e6x(d),"Enter someone else's personal code"),B.a0C(!1,u,!1,C.hR,"Download / save",new B.e6y(d),v),C.aj,B.a0C(!1,u,!0,C.es,"Delete",new B.e6z(d),v)],y.p),C.al,v,C.e,C.P,0,C.p),v),!0,!1,C.ag,!0,!0),v)},
$S:722}
B.e6v.prototype={
$0(){A.a6(this.a,!1).N("view")
return null},
$S:0}
B.e6w.prototype={
$0(){A.a6(this.a,!1).N("qr")
return null},
$S:0}
B.e6x.prototype={
$0(){A.a6(this.a,!1).N("send_my_code")
return null},
$S:0}
B.e6y.prototype={
$0(){A.a6(this.a,!1).N("save")
return null},
$S:0}
B.e6z.prototype={
$0(){A.a6(this.a,!1).N("delete")
return null},
$S:0}
B.e65.prototype={
$1(d){return d.a},
$S:z+2}
B.e66.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.e67.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a9J(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.HR(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.q_(s.c,s.f),$async$$0)
case 4:u.iC(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e61.prototype={
$1(d){var x=this.a
x.uW(new B.e60(x,d,this.b),"Preparing\u2026")},
$S:410}
B.e60.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iC("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.X9(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ch(s)){t.iC("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bJW(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6n.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.e6o.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aL(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gO(s)
x=4
return A.b(B.hp5(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6h.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.HP(new B.e6d(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iC("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cf(null,null,!1,null,new B.e6e(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.e6f(s))
case 5:x=8
return A.b(r.b.i7(0,C.HS,new B.e6g()),$async$$0)
case 8:t=e
if(s.c==null){x=1
break}q=J.a0(t)
if(q.gau(t)){s.iC("Video transfer incomplete. Sender must keep their QR screen open.")
x=1
break}x=9
return A.b(s.uV(),$async$$0)
case 9:s.iC("Received "+q.gI(t)+" video(s) to this phone.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6d.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.e6a(x,d,e))},
$S:196}
B.e6a.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.e6e.prototype={
$1(d){return new B.aeW(this.a.a,null)},
$S:z+21}
B.e6f.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.e6g.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.e6i.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.JV(o)!=null?3:4
break
case 3:x=5
return A.b(B.a9x(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b6J(B.JV(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.asR(new B.e6b(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ch(r)){if(B.hp4(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.X(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iC(q)
x=1
break}x=10
return A.b(s.uV(),$async$$0)
case 10:o=J.cK(r)
p=o.f2(r,new B.e6c()).gI(0)
s.iC(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6b.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.e69(x,d,e))},
$S:196}
B.e69.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.e6c.prototype={
$1(d){return C.a.X(d.c,"video/")||d.n3(D.nw)},
$S:z+1}
B.e6s.prototype={
$1(d){return new B.a0E(this.a.a.c,null)},
$S:z+23}
B.e6r.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b44(u.a.c,v.b),$async$$0)
case 2:t.iC(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6M.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bP(new A.p(v[2],x,new A.bE(new A.ax(C.aB.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.lw,x,x,C.m),C.bn,A.bn(!0,new A.C(C.Dr,A.w(A.a([A.at(A.q(x,x,C.f,x,x,new A.p(v[4].j(0.35),x,x,A.o(99),x,x,C.m),x,4,x,C.kN,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.l(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.az,B.a0C(!0,w,!1,C.mF,"My Code",new B.e6J(d),"Your personal code & QR \u2014 others send docs to you"),B.a0C(!1,w,!1,D.a54,"Send to their Code",new B.e6K(this.a,d),"Enter someone else's 5-digit code + letter"),B.a0C(!1,w,!1,W.At,"Import backup",new B.e6L(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.P,0,C.p),x),!0,!1,C.ag,!0,!0),x)},
$S:722}
B.e6J.prototype={
$0(){A.a6(this.a,!1).N("my_code")
return null},
$S:0}
B.e6K.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.bKu()},
$S:0}
B.e6L.prototype={
$0(){A.a6(this.a,!1).N("import")
return null},
$S:0}
B.e6Z.prototype={
$4(d,e,f,g){var x=null
return A.A(A.a([A.K4(D.TL,x,C.a5_,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.l(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d5(C.d.gH(D.TL).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.l,x,C.e,C.i,0,x,x)},
$C:"$4",
$R:4,
$S:684}
B.e6X.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.e6Y.prototype={
$0(){this.a.am0()
return null},
$S:0}
B.e7_.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*10)),e)},
$S:91}
B.e70.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.aeY(e,w,v,this.b,x.e,x.cgu(w),new B.e6T(x,w),new B.e6U(x,v,w),new B.e6V(x,w),new B.e6W(x,w),null)},
$S:z+24}
B.e6T.prototype={
$0(){this.a.aj9(this.b)
return null},
$S:0}
B.e6U.prototype={
$0(){var x=this.a
return x.l(new B.e6S(x,this.b,this.c))},
$S:0}
B.e6S.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.e6V.prototype={
$0(){this.a.PW(this.b)
return null},
$S:0}
B.e6W.prototype={
$0(){this.a.alO(this.b)
return null},
$S:0}
B.diF.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*18)),e)},
$S:91}
B.diG.prototype={
$3(d,e,f){return A.e1(C.z,f,e,null,null)},
$S:112}
B.dj2.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*14)),e)},
$S:91}
B.dj1.prototype={
$1(d){return this.a.y.$0()},
$S:86}
B.diZ.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.dj_.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.dj0.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.diX.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aI.gau(w))return A.hb(w,C.z,x,new B.diV(this.a),C.hD,C.dE,!0,x,!1,x,x)
$.aS.ry$.push(new B.diW(this.a))
return C.bL},
$S:147}
B.diV.prototype={
$3(d,e,f){$.aS.ry$.push(new B.diT(this.a))
return C.bL},
$S:198}
B.diT.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.diQ(x))},
$S:7}
B.diQ.prototype={
$0(){return this.a.w=!0},
$S:0}
B.diW.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.diS(x))},
$S:7}
B.diS.prototype={
$0(){return this.a.w=!0},
$S:0}
B.diY.prototype={
$3(d,e,f){$.aS.ry$.push(new B.diU(this.a))
return C.bL},
$S:198}
B.diU.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.diR(x))},
$S:7}
B.diR.prototype={
$0(){return this.a.w=!0},
$S:0}
B.diC.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.diB(x,d))},
$S:1835}
B.diB.prototype={
$0(){return this.a.f=this.b===C.wh},
$S:0}
B.diD.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.diA(x,d))},
$S:7}
B.diA.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.diE.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.diz(x,d))},
$S:7}
B.diz.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.div.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.diw.prototype={
$0(){return this.a.e=!1},
$S:0}
B.dix.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.diy.prototype={
$1(d){return this.a.d.OQ(0,A.dx(0,0,0,C.h.S(d),0,0))},
$S:6}
B.djf.prototype={
$0(){var x=this.a.a
return B.ti(x.c,x.d)},
$S:1836}
B.djg.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.djh.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.dji.prototype={
$0(){return this.a.f=!1},
$S:0}
B.djj.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.djk.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.djm.prototype={
$0(){var x=this.a
x.l(new B.djl(x))},
$S:0}
B.djl.prototype={
$0(){var x=this.a.d
if(x.a.f)x.hv(0)
else x.qO(0)},
$S:0}
B.djb.prototype={
$1(d){return this.a.SV(this.b)},
$S:10}
B.djc.prototype={
$1(d){return this.a.SU(this.b)},
$S:10}
B.dj3.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.dj4.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dj5.prototype={
$1(d){return D.hVf},
$S:z+25}
B.dja.prototype={
$2(d,e){if(d)B.Xf()},
$S:134}
B.dj6.prototype={
$0(){return this.a.acZ(this.b)},
$S:0}
B.dj7.prototype={
$0(){return this.a.acW(this.b)},
$S:0}
B.dj8.prototype={
$0(){return this.a.ahv(this.b)},
$S:0}
B.dj9.prototype={
$0(){return this.a.a4z(this.b)},
$S:0}
B.diu.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.dje.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qR(),$async$$0)
case 2:u.l(new B.djd(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.djd.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.ciM.prototype={
$1(d){return C.a.X(d.c,"video/")||d.n3(D.nw)},
$S:z+1}
B.ciN.prototype={
$1(d){var x=d.b,w=A.ag("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aD(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.ciL.prototype={
$2(d,e){return this.bqP(d,e)},
bqP(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.Xg(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1837}
B.fQX.prototype={
$1(d){if(d===D.abO&&(this.a.a.a&30)===0)this.a.hd(0)},
$S:z+27}
B.fQY.prototype={
$0(){},
$S:12}
B.fRB.prototype={
bst(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.fDS(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a7(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.hGN(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bst(d,e)},
$S:807}
B.fRA.prototype={
$1(d){var x=this
d.b=new B.fRz(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fRz.prototype={
$1(d){return this.bss(d)},
bss(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
return A.b(B.b45(n,m),$async$$1)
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
return A.b(B.fDS(l,n.b,m,n.c,s.d),$async$$1)
case 19:p=f
n.c=null
l.a7(0)
if(p!=null){s.e.push(p)
s.f.$2(++n.d,s.r)}n=s.w
if((n.a.a&30)===0)n.di(0,s.e)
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
return A.b(B.a9G(m),$async$$1)
case 22:n.c=null
case 21:n=s.w
if((n.a.a&30)===0)n.di(0,s.e)
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$1,w)},
$S:z+29};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aDf.prototype,"gcov","Sv",0)
x(v,"gcpq","L4",0)
x(v,"gcoV","zt",0)
x(v=B.aHl.prototype,"gcgo","aht",0)
x(v,"gcgp","a1o",0)
x(v,"gcEM","alv",0)
x(v=B.aHo.prototype,"gcgq","a1p",0)
x(v,"gcEN","a4X",0)
x(B.aHm.prototype,"gcgr","ahu",0)
x(B.aDe.prototype,"gcgw","cgx",4)
x(v=B.aHn.prototype,"gcoW","a2L",0)
x(v,"gcDg","cDh",4)
x(v,"gb7P","aDj",0)
x(v,"gcGh","alV",0)
x(v,"gbXb","a_3",0)
x(v,"gcgv","FM",0)
x(B.aDg.prototype,"gbbF","a4W",0)
x(B.aDd.prototype,"gcgy","a1q",0)
x(v=B.aDj.prototype,"gb6w","cn4",4)
x(v,"gcgs","ahx",0)
x(v=B.aDh.prototype,"gcCa","a4F",0)
x(v,"gb4k","ahw",0)
w(B.aDc.prototype,"gaBE","aBF",8)
x(v=B.aDi.prototype,"gcrO","ajG",0)
x(v,"gbWF","adP",0)
w(v,"gaBE","aBF",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aG,[B.cwW,B.ac5,B.axs,B.aFY,B.aJd,B.jY,B.aeE,B.bBw,B.Go,B.Zx])
w(B.cwX,B.cwW)
w(B.b9h,B.ac5)
x(A.ht,[B.cwS,B.cwT,B.cwU,B.cwR,B.cwV,B.cwY,B.cwZ,B.cx_,B.cx0,B.cx1,B.cx2,B.cx3,B.cx4,B.fJV,B.haO,B.haQ,B.haP,B.hb2,B.hb3,B.fMz,B.diK,B.diM,B.diL,B.diP,B.fOI,B.fPb,B.cig,B.cin,B.cio,B.cij,B.cih,B.cik,B.cil,B.hb0,B.hb1,B.e75,B.e7e,B.e7c,B.e7d,B.fGS,B.fMN,B.fMO,B.ciF,B.fMQ,B.fRn,B.fKX,B.fKY,B.ciK,B.hgo,B.diJ,B.diH,B.e71,B.e5Y,B.e63,B.e6m,B.e62,B.e6t,B.e6N,B.e6O,B.e6P,B.e6k,B.e6C,B.e6B,B.e6D,B.e6E,B.e6F,B.e6H,B.e6I,B.e6A,B.e65,B.e66,B.e61,B.e6n,B.e6e,B.e6c,B.e6s,B.e6M,B.e6Z,B.e7_,B.diF,B.diG,B.dj2,B.dj1,B.diX,B.diV,B.diT,B.diW,B.diY,B.diU,B.diC,B.diD,B.diE,B.diy,B.djb,B.djc,B.dj5,B.ciM,B.ciN,B.fQX,B.fRA,B.fRz])
w(B.b9i,B.axs)
x(A.j1,[B.haN,B.diN,B.diO,B.fOG,B.fOH,B.fPa,B.e5V,B.e73,B.e74,B.e72,B.e76,B.e77,B.e78,B.e79,B.e7a,B.e7b,B.e5W,B.e5X,B.fMP,B.diI,B.e6p,B.e6q,B.e5Z,B.e6_,B.e64,B.e6Q,B.e6R,B.e6j,B.e6u,B.e68,B.e6l,B.e6G,B.e6v,B.e6w,B.e6x,B.e6y,B.e6z,B.e67,B.e60,B.e6o,B.e6h,B.e6a,B.e6f,B.e6g,B.e6i,B.e69,B.e6r,B.e6J,B.e6K,B.e6L,B.e6X,B.e6Y,B.e6T,B.e6U,B.e6S,B.e6V,B.e6W,B.diZ,B.dj_,B.dj0,B.diQ,B.diS,B.diR,B.diB,B.diA,B.diz,B.div,B.diw,B.dix,B.djf,B.djg,B.djh,B.dji,B.djj,B.djk,B.djm,B.djl,B.dj3,B.dj4,B.dj6,B.dj7,B.dj8,B.dj9,B.diu,B.dje,B.djd,B.fQY])
x(A.lp,[B.aeX,B.P3,B.ac6,B.Qf,B.Zw,B.Qe,B.Gp])
x(A.af,[B.a0A,B.X4,B.X8,B.X5,B.a0z,B.X6,B.a0B,B.a0y,B.Rw,B.a0D,B.a0x,B.a0E])
x(A.ai,[B.aDf,B.aHl,B.aHo,B.aHm,B.aDe,B.aHn,B.aDg,B.aDd,B.aDj,B.aDh,B.aDc,B.aDi])
x(A.aw,[B.afq,B.aDb,B.biT,B.aeY,B.aeW,B.biU])
x(A.j2,[B.cim,B.cii,B.ciq,B.cir,B.hc1,B.e6d,B.e6b,B.e70,B.dja,B.ciL,B.fRB])
x(A.js,[B.boq,B.bB7])})()
A.jk(b.typeUniverse,JSON.parse('{"b9h":{"ac5":[]},"b9i":{"axs":[]},"a0A":{"af":[],"x":[]},"aDf":{"ai":["a0A"]},"afq":{"aw":[],"x":[]},"X4":{"af":[],"x":[]},"X8":{"af":[],"x":[]},"aHl":{"ai":["X4"]},"aHo":{"ai":["X8"]},"boq":{"js":[]},"X5":{"af":[],"x":[]},"aHm":{"ai":["X5"]},"a0z":{"af":[],"x":[]},"X6":{"af":[],"x":[]},"aeY":{"aw":[],"x":[]},"a0B":{"af":[],"x":[]},"a0y":{"af":[],"x":[]},"Rw":{"af":[],"x":[]},"a0D":{"af":[],"x":[]},"aeW":{"aw":[],"x":[]},"a0x":{"af":[],"x":[]},"a0E":{"af":[],"x":[]},"aDe":{"ai":["a0z"]},"bB7":{"js":[]},"aHn":{"ai":["X6"]},"aDb":{"aw":[],"x":[]},"biT":{"aw":[],"x":[]},"aDg":{"ai":["a0B"]},"aDd":{"ai":["a0y"]},"aDj":{"ai":["Rw"]},"aDh":{"ai":["a0D"]},"aDc":{"ai":["a0x"]},"aDi":{"ai":["a0E"]},"biU":{"aw":[],"x":[]}}'))
var y=(function rtii(){var x=A.as
return{J:x("n2"),k:x("No()"),o:x("bl<n,n>"),F:x("rU"),g:x("az<jY?>"),x:x("az<~>"),V:x("N<ac>"),O:x("N<u>"),W:x("N<bm>"),Y:x("N<a9<n,P>>"),t:x("N<a9<n,@>>"),r:x("N<jY>"),w:x("N<+file,name(mn,n)>"),u:x("N<d5>"),s:x("N<n>"),E:x("N<js>"),a:x("N<dG>"),p:x("N<x>"),Z:x("N<G>"),G:x("bm"),A:x("cB<ai<af>>"),n:x("ah<jY>"),j:x("ah<@>"),I:x("ah<G>"),M:x("bw<n,n>"),P:x("a9<n,@>"),f:x("a9<@,@>"),m:x("it"),e:x("iS0"),af:x("FB"),U:x("jY"),b:x("cs"),C:x("aG"),aK:x("x4"),ab:x("Go"),br:x("axs"),v:x("Zx"),N:x("n"),X:x("bq<F>"),Q:x("mz"),D:x("dG"),aw:x("b9<n>"),cd:x("X<a9<n,@>>"),c7:x("x"),ch:x("cc<ah<jY>>"),aW:x("cc<dG?>"),aY:x("cc<~>"),cx:x("aeX"),b1:x("bo<ah<jY>>"),cf:x("bo<dG?>"),d4:x("bo<~>"),c4:x("aFY"),bG:x("aJd"),q:x("l7"),B:x("qe<Go>"),c6:x("qe<ac6>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bm?"),_:x("ah<jY>?"),aL:x("ah<@>?"),h:x("a9<n,@>?"),l:x("jY?"),R:x("aG?"),c:x("Zx?"),d:x("+answerQr,transfer(n,az<ah<jY>>)?"),cw:x("+qrPayload,token,usesRemaining(n,n,G)?"),L:x("+fileCount,mode,qrPayload(G,P3,n)?"),aX:x("+fileCount,qrPayload,token(G,n,n)?"),T:x("n?"),K:x("dG?"),cm:x("aeE?"),bk:x("aFY?"),ag:x("aJd?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ba4=new A.ax(C.aB,2,C.r,-1)
D.cea=new A.a7(C.a5,C.a9,C.w,C.a73,null,null)
D.bbG=new A.p(null,null,null,C.n3,null,D.cea,C.m)
D.bda=new A.p(null,null,null,C.n3,null,E.Je,C.m)
D.aiu=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.ak_=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.al1=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.amS=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.h4I=new A.D("Your team portal",null,C.dv,null,null,null,null,null,null,null,null,null)
D.hjU=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.du7=x([D.h4I,C.aj,D.hjU],y.p)
D.bCn=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.du7,null)
D.hoz=new A.D("Create your organization",null,C.fV,null,null,null,null,null,null,null,null,null)
D.h9o=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.dNc=x([D.hoz,C.aj,D.h9o],y.p)
D.bCx=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.dNc,null)
D.hkz=new A.D("Team Member sign-in",null,C.fV,null,null,null,null,null,null,null,null,null)
D.hdp=new A.D("Enter the access code and password from your organization.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.dKD=x([D.hkz,C.aj,D.hdp],y.p)
D.bCH=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.dKD,null)
D.bIY=new A.R(16,10,16,28)
D.bKp=new A.R(20,0,20,16)
D.bKW=new A.R(20,8,20,16)
D.apQ=new A.R(24,22,24,20)
D.a54=new A.a_(63394,"MaterialIcons",!1)
D.at4=new A.a_(63515,"MaterialIcons",!1)
D.bYw=new A.a_(983813,"MaterialIcons",!1)
D.bVD=new A.a_(62867,"MaterialIcons",!1)
D.bZz=new A.ae(D.bVD,44,C.c,null,null,null)
D.c_G=new A.ae(C.k1,null,C.ab,null,null,null)
D.c15=new A.ae(C.jK,18,null,null,null,null)
D.c2Y=new A.ae(D.a54,26,C.c,null,null,null)
D.c3A=new A.ae(C.E8,null,null,null,null,null)
D.c4b=new A.ae(C.Ee,null,null,null,null,null)
D.c5p=new A.ae(A_.a5f,null,null,null,null,null)
D.c5M=new A.ae(C.i7,16,null,null,null,null)
D.c9v=new A.ae(C.u2,16,null,null,null,null)
D.bZR=new A.ae(C.mF,null,null,null,null,null)
D.can=new A.ee(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bZR,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c4K=new A.ae(C.Iu,null,null,null,null,null)
D.cas=new A.ee(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c4K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c_d=new A.ae(C.Eh,null,null,null,null,null)
D.caD=new A.ee(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c_d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.d_U=x([C.fC,C.b8,C.aB],y.O)
D.cg8=new A.a7(C.ax,C.aC,C.w,D.d_U,null,null)
D.d_e=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.TL=x([C.fC,C.aB],y.O)
D.U3=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.nw=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dE6=x([C.ne,C.aB],y.O)
D.eEc={iceServers:0}
D.aP7={urls:0}
D.dR8=new A.bl(D.aP7,["stun:stun.l.google.com:19302"],y.o)
D.dR7=new A.bl(D.aP7,["stun:stun1.l.google.com:19302"],y.o)
D.dij=x([D.dR8,D.dR7],A.as("N<a9<n,n>>"))
D.dQc=new A.bl(D.eEc,[D.dij],A.as("bl<n,@>"))
D.Kq=new B.P3(0,"lanDirect")
D.Vr=new B.P3(1,"cloudStash")
D.e7h=new B.P3(2,"inlineInstant")
D.Vs=new B.P3(3,"webrtcLink")
D.Bd=new B.P3(4,"videoCloud")
D.hjT=new A.D("Receive file",null,C.nH,null,null,null,null,null,null,null,null,null)
D.cPI=x([E.auW,C.aa,D.hjT],y.p)
D.fxy=new A.c_(C.aJ,C.ba,C.i,C.l,null,C.p,null,0,D.cPI,null)
D.eLQ=new A.C(C.cq,D.fxy,null)
D.fVU=new A.H(!0,C.c,null,null,null,null,null,C.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.JJ,null,null,null)
D.h5l=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fVU,null,C.K,null,null,null,null,null,null,null)
D.eKX=new A.C(C.zK,D.h5l,null)
D.bhM=new A.cq(C.z,null,null,D.eKX,null)
D.eSa=new A.cS(0,null,0,28,null,null,D.bhM,null)
D.eSu=new B.ac6(0,"RTCDataChannelConnecting")
D.aUF=new B.ac6(1,"RTCDataChannelOpen")
D.aUG=new B.ac6(3,"RTCDataChannelClosed")
D.eSv=new B.Gp(0,"RTCIceConnectionStateNew")
D.eSw=new B.Gp(1,"RTCIceConnectionStateChecking")
D.eSx=new B.Gp(2,"RTCIceConnectionStateCompleted")
D.eSy=new B.Gp(3,"RTCIceConnectionStateConnected")
D.eSz=new B.Gp(4,"RTCIceConnectionStateCount")
D.eSA=new B.Gp(5,"RTCIceConnectionStateFailed")
D.eSB=new B.Gp(6,"RTCIceConnectionStateDisconnected")
D.aUH=new B.Gp(7,"RTCIceConnectionStateClosed")
D.aUI=new B.Zw(0,"RTCIceGatheringStateNew")
D.eSC=new B.Zw(1,"RTCIceGatheringStateGathering")
D.abO=new B.Zw(2,"RTCIceGatheringStateComplete")
D.abP=new B.Qe(0,"RTCPeerConnectionStateClosed")
D.aUJ=new B.Qe(1,"RTCPeerConnectionStateFailed")
D.aUK=new B.Qe(2,"RTCPeerConnectionStateDisconnected")
D.aUL=new B.Qe(3,"RTCPeerConnectionStateNew")
D.aUM=new B.Qe(4,"RTCPeerConnectionStateConnecting")
D.aUN=new B.Qe(5,"RTCPeerConnectionStateConnected")
D.eSD=new B.Qf(0,"RTCSignalingStateStable")
D.eSE=new B.Qf(1,"RTCSignalingStateHaveLocalOffer")
D.eSF=new B.Qf(2,"RTCSignalingStateHaveRemoteOffer")
D.eSG=new B.Qf(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eSH=new B.Qf(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aUO=new B.Qf(5,"RTCSignalingStateClosed")
D.fCJ=new A.av(160,48)
D.bj1=new A.fp(2,null,null,null,null,C.aB,null,null,null,null)
D.fEh=new A.a4(16,16,D.bj1,null)
D.h8J=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fFL=new A.b4(D.h8J,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hgu=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fFP=new A.b4(D.hgu,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hpD=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fFW=new A.b4(D.hpD,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h8i=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fGl=new A.b4(D.h8i,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hkL=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aY4=new A.b4(D.hkL,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hmh=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fGP=new A.b4(D.hmh,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hr9=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fH5=new A.b4(D.hr9,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hp2=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fHa=new A.b4(D.hp2,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hqj=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fHY=new A.b4(D.hqj,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h6P=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fIv=new A.b4(D.h6P,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hiq=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fIQ=new A.b4(D.hiq,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hb4=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fJm=new A.b4(D.hb4,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hre=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fJq=new A.b4(D.hre,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h74=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fJw=new A.b4(D.h74,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h5I=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fJL=new A.b4(D.h5I,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h2j=new A.D("NGMY DOC SHARE",null,C.aZy,null,null,null,null,null,null,null,null,null)
D.h3M=new A.D("Show this to sender",null,C.j_,null,null,null,null,null,null,null,null,null)
D.h4Q=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.h9Q=new A.D("Organization settings",null,C.cL,null,null,null,null,null,null,null,null,null)
D.had=new A.D("Sign in",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hbf=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.hbN=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.heG=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.hhx=new A.D("Send to their Doc Share",null,C.mX,null,null,null,null,null,null,null,null,null)
D.hhR=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.hic=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.hiO=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.hiV=new A.D("Create portal",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hjj=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fl,null,null,null,null,null,null,null,null,null)
D.hmO=new A.D("Share files & videos\nwith a scan.",null,C.aZB,null,null,null,null,null,null,null,null,null)
D.hn7=new A.D("Add files",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hVf=new B.a0x(null)
D.aff=new B.aeX(0,"docShare")
D.afg=new B.aeX(1,"gate")
D.Yv=new B.aeX(2,"gateNoIndividual")})();(function staticFields(){$.aSb=null
$.fB7=function(){var x=y.N
return A.S(x,x)}()
$.HE=A.S(y.N,y.D)
$.aj6=A.S(y.N,A.as("mn"))
$.SY=A.S(y.N,y.D)
$.fBT=A.S(y.N,A.as("aeE"))
$.ciE=A.S(y.S,A.as("bBw"))
$.hGM=1
$.iy3=null
$.iy2=null
$.ioA=null
$.huO=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iSw","i_t",()=>new B.cwX())
x($,"iQq","hzf",()=>C.a.q(A.by(A.by(A.by(A.Ib(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["Paer+sWmsLBynzUgMBFhCL70AKE="]=a.current})($__dart_deferred_initializers__);