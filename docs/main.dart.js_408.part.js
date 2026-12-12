((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,W,L,X,M,B={cxg:function cxg(){},
iiC(d){var x=null,w=new B.b9o(d,D.eT2,new A.qg(x,x,y.c6),new A.qg(x,x,y.B))
w.bGm(d)
return w},
b9o:function b9o(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
cxb:function cxb(d){this.a=d},
cxc:function cxc(d){this.a=d},
cxd:function cxd(d){this.a=d},
cxa:function cxa(d){this.a=d},
cxe:function cxe(d){this.a=d},
iiD(d,e){var x=y.N
x=new B.b9p(d,e,A.S(x,y.e),A.S(x,y.z))
x.bGn(d,e)
return x},
b9p:function b9p(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
cxh:function cxh(d){this.a=d},
cxi:function cxi(d){this.a=d},
cxj:function cxj(d){this.a=d},
cxk:function cxk(d){this.a=d},
cxl:function cxl(d){this.a=d},
cxm:function cxm(d){this.a=d},
cxn:function cxn(d){this.a=d},
cxo:function cxo(d){this.a=d},
hv1(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.Y(A.be("IndexedDB not available"))
return C.xJ.I1(x,"ngmy_doc_share_v1",new B.fKl(),1)},
ipv(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.cd(d))
if(y.J.b(d))return new Uint8Array(A.cd(J.eE(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.cd(A.wa(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.cd(d))
if(typeof d=="string")try{x=C.cM.aN(d)
return x}catch(w){return v}return v},
Te(d,e){return B.iGi(d,e)},
iGi(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Te=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aSj
x=7
return A.b(o==null?$.aSj=B.hv1():o,$async$Te)
case 7:s=g
r=new Uint8Array(A.cd(e))
q=J.mK(s,"blobs","readwrite")
C.iY.mv(J.mI(q,"blobs"),r,d)
x=8
return A.b(J.oZ(q),$async$Te)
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
return A.i($async$Te,w)},
Td(d){return B.iGh(d)},
iGh(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Td=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aSj
x=7
return A.b(o==null?$.aSj=B.hv1():o,$async$Td)
case 7:s=f
r=J.mK(s,"blobs","readonly")
x=8
return A.b(C.iY.yz(J.mI(r,"blobs"),d),$async$Td)
case 8:q=f
x=9
return A.b(J.oZ(r),$async$Td)
case 9:o=B.ipv(q)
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
return A.i($async$Td,w)},
ajR(d){return B.iGg(d)},
iGg(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$ajR=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aSj
x=7
return A.b(p==null?$.aSj=B.hv1():p,$async$ajR)
case 7:s=f
r=J.mK(s,"blobs","readwrite")
C.iY.Hw(J.mI(r,"blobs"),d)
x=8
return A.b(J.oZ(r),$async$ajR)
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
return A.i($async$ajR,w)},
fKl:function fKl(){},
isg(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.buy(w,v))}return u},
hY0(d,e){var x,w={},v=A.b0c("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.hbr(w,v,e)
C.xL.pg(v,"change",new B.hbt(w,v,!1))
C.xL.pg(v,"cancel",new B.hbs(w))
$.eP.mZ()
v.click()
A.bN(C.ao_,new B.hbq(w),y.H)},
hbr:function hbr(d,e,f){this.a=d
this.b=e
this.c=f},
hbt:function hbt(d,e,f){this.a=d
this.b=e
this.c=f},
hbs:function hbs(d){this.a=d},
hbq:function hbq(d){this.a=d},
Ek(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Ek=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd6()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gW8()?3:4
break
case 3:x=5
return A.b(B.hSe(e,d,s,!0,!1,f,g,h,!1,i),$async$Ek)
case 5:x=1
break
case 4:x=6
return A.b(B.SR(d,s,f,g,h,i),$async$Ek)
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
return A.b(B.K0(s,d),$async$Ek)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.fFC(s,d),$async$Ek)
case 14:x=12
return A.b(r.hSe(q,p,o,n,m,l,k,j,a1,i),$async$Ek)
case 12:x=8
break
case 10:x=15
return A.b(A.a6(e,!1).c7(A.e2(new B.hbG(s,i,d,f,g,h),!1,null,y.H)),$async$Ek)
case 15:x=8
break
case 11:x=16
return A.b(A.a6(e,!1).c7(A.e2(new B.hbH(s,i,d,f,g,h),!1,null,y.H)),$async$Ek)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$Ek,w)},
SR(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$SR=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b44(e),$async$SR)
case 3:u=k
x=4
return A.b(B.asO(d,e,!1),$async$SR)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.K0(e,d),$async$SR)
case 7:if(k){v=D.afi
x=1
break}x=8
return A.b(B.Xb(e),$async$SR)
case 8:v=t?D.Yy:D.afj
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b42(d,e)){v=D.afi
x=1
break}x=11
return A.b(B.Xb(e),$async$SR)
case 11:v=t?D.Yy:D.afj
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hpE(d,e)){v=D.afi
x=1
break}x=14
return A.b(B.Xb(e),$async$SR)
case 14:v=D.Yy
x=1
break
case 13:v=t?D.Yy:D.afj
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$SR,w)},
fFC(d,e){var x=0,w=A.j(y.y),v
var $async$fFC=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b42(e,d)){v=!1
x=1
break}x=3
return A.b(B.b44(d),$async$fFC)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fFC,w)},
hSe(d,e,f,g,h,i,j,k,l,m){return A.a6(d,!1).c7(A.e2(new B.fN_(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hMr(d,e,f,g,h,i,j){return new B.a0E(e,j,d,g,h,i,f,null)},
fP6(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fP6=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.ay()
t=new A.au(C.aw,u)
s=new A.au(C.aw,u)
x=3
return A.b(A.bW(C.L,null,new B.fP9(A.R(d).ax.a===C.I,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fP6)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fP6,w)},
fPB(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fPB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.ay()
t=new A.au(C.aw,u)
s=new A.au(C.aw,u)
r=new A.au(C.aw,u)
x=3
return A.b(A.bW(C.L,null,new B.fPD(A.R(d).ax.a===C.I,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fPB)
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
return A.i($async$fPB,w)},
hve(d,e,f,g){var x=null,w=A.V(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aT
return A.bB(x,new A.b6(4,A.o(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
h2I(d,e){var x=0,w=A.j(y.H),v
var $async$h2I=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Xb(e),$async$h2I)
case 3:if(d.e==null){x=1
break}A.a6(d,!1).e3()
case 1:return A.h(v,w)}})
return A.i($async$h2I,w)},
hbG:function hbG(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hbH:function hbH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
af0:function af0(d,e){this.a=d
this.b=e},
fN_:function fN_(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a0E:function a0E(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aDl:function aDl(){this.c=this.a=this.d=null},
dj7:function dj7(d,e){this.a=d
this.b=e},
dj4:function dj4(d){this.a=d},
dj6:function dj6(d){this.a=d},
dj5:function dj5(d){this.a=d},
dj9:function dj9(){},
dj8:function dj8(d){this.a=d},
afu:function afu(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aG3:function aG3(d,e){this.a=d
this.b=e},
aJk:function aJk(d,e,f){this.a=d
this.b=e
this.c=f},
fP9:function fP9(d,e,f){this.a=d
this.b=e
this.c=f},
fP7:function fP7(d){this.a=d},
fP8:function fP8(d,e,f){this.a=d
this.b=e
this.c=f},
fPD:function fPD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fPC:function fPC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ciz(d,e,f,g,h){return B.idh(d,e,f,g,h)},
idh(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$ciz=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a0(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.he(r.dS(d,new B.ciA(s,e,h,g,f,q),y.g),y.l),$async$ciz)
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
return A.i($async$ciz,w)},
b4_(d,e,f,g,h){return B.idi(d,e,f,g,h)},
idi(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b4_=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.ayn("GET",d)
o=A.bKC()
if(o==null)o=new A.IC(A.a([],y.W))
x=7
return A.b(o.fm(0,s).d3(0,C.HU),$async$b4_)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.E1(),$async$b4_)
case 8:q=j
if(J.ab(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.CP(q,h,o,e,f,"Received via QR")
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
return A.i($async$b4_,w)},
b3Z(d){return B.idf(d)},
idf(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b3Z=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uU(d,null).d3(0,C.p1),$async$b3Z)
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
return A.i($async$b3Z,w)},
ciy(d){return B.idg(d)},
idg(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$ciy=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uU(d,null).d3(0,C.ri),$async$ciy)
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
return A.i($async$ciy,w)},
ciA:function ciA(d,e,f,g,h,i){var _=this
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
JZ(d){var x=C.a.i(d),w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aD(x.toUpperCase(),w,"")
x=A.ag("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
idn(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.X(t,u))return B.JZ(C.a.aW(t,u.length))}return null},
ido(d){var x=B.JZ(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
idj(){var x,w=$.oj(),v=J.e6(5,y.S)
for(x=0;x<5;++x)v[x]=w.aw(10)
return C.d.hs(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aw(24)]},
a9z(d){return B.idk(d)},
idk(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a9z=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.f9(d,null,!1,C.bN),$async$a9z)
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
return A.i($async$a9z,w)},
a9A(d,e){return B.idl(d,e)},
idl(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a9A=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.i5(d,e,!1,!1,C.d_,null),$async$a9A)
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
return A.i($async$a9A,w)},
CO(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$CO=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$CO)
case 3:u=f
t=C.a.i(i)
s=A.aX(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.JZ(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a9B(r),$async$CO)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a9z("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$CO)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.JZ(J.k(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aA("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$CO)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.idj()
x=14
return A.b(B.a9B(m),$async$CO)
case 14:if(f!=null){x=12
break}l=new A.W(Date.now(),0,!1).aa().af()
x=15
return A.b(B.a9A("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CO)
case 15:k=f
x=16
return A.b(B.a9A("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CO)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aA("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$CO)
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
return A.i($async$CO,w)},
a9B(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a9B=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.JZ(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a9z("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a9B)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.k(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9B,w)},
a9C(d,e,f,g){return B.idp(d,e,f,g)},
idp(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a9C=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a0(d)
if(g.gau(d)){v=!1
x=1
break}r=B.JZ(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a9B(r),$async$a9C)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cI(d,0,new B.ciG())>1048576||g.aR(d,new B.ciH())){v=B.FX(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a9N("myCode",d,a0),$async$a9C)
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
v=B.FX(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b47(u,g.gI(d),a0),$async$a9C)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.oj().aw(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dS(d,new B.ciI(),i)
h=A.B(h,h.$ti.k("aj.E"))
x=6
return A.b(B.b40(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.W(Date.now(),0,!1).aa().af(),"status","pending"],i,y.z),q),$async$a9C)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9C,w)},
FX(d,e,f,g,h){return B.idm(d,e,f,g,h)},
idm(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FX=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$FX)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cK(a6)
k=l.cI(a6,0,new B.ciC())
if(k>524288e3){a7.$1("Too large to send by code ("+C.h.S(k/1048576)+" MB). The limit is 500 MB \u2014 send fewer or smaller files, or use a direct/nearby transfer.")
v=!1
x=1
break}j=Date.now()
i=$.oj().aw(9999)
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
a1=B.K2(a9,q)
a0=new A.LU(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$FX)
case 11:if(!b1){x=10
break}n=a0.gO(0)
if(J.ab(n)===0){x=9
break}m=A.v(p)+".part"+C.a.b0(J.k(o),5,"0")
a1=$.eZ().b
a1===$&&A.d()
a1=a1.at
a1===$&&A.d()
a2=a1.c
a2===$&&A.d()
a4=A.nY(null,null,e,e)
a4.u(0,a1.b)
x=12
return A.b(new A.add(a1.a,a4,"media",a1.d,a2).yw(m,n,new A.Fd(!0,q.c)),$async$FX)
case 12:J.bU(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a3(0),$async$FX)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aVa(r),$async$FX)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dS(a6,new B.ciD(),e)
a1=A.B(a1,a1.$ti.k("aj.E"))
x=19
return A.b(B.b40(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.W(Date.now(),0,!1).aa().af(),"status","pending"],e,d),a8),$async$FX)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aVa(r),$async$FX)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FX,w)},
b40(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b40=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a9z(t),$async$b40)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b8(r,new B.ciB(),y.P)
r=A.B(r,r.$ti.k("aj.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a9A(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b40,w)},
P6(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$P6=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a9z("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$P6)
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
return A.b(B.b41(k,a0),$async$P6)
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
return A.b(B.b46(h),$async$P6)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.Xi(g,a0),$async$P6)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.ab(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.W(Date.now(),0,!1).aa().af())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("L.E")
e=A.B(new A.X(r,new B.ciE(),q),n)
d=A.B(new A.X(r,new B.ciF(),q),n)
q=A.B(e,y.P)
C.d.u(q,A.cD(d,0,A.dw(50,"count",y.S),A.T(d).c))
x=11
return A.b(B.a9A("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$P6)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$P6,w)},
b41(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b41=A.e(function(f,g){if(f===1)return A.f(g,w)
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
break}i=B.iKI(k,j)
C.d.u(s,i)
x=5
return A.b(B.Ei(l,m,"Received via My Code",t,e,i),$async$b41)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aVa(s),$async$b41)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b41,w)},
ciG:function ciG(){},
ciH:function ciH(){},
ciI:function ciI(){},
ciC:function ciC(){},
ciD:function ciD(){},
ciB:function ciB(){},
ciE:function ciE(){},
ciF:function ciF(){},
hbD(d,e){var x=0,w=A.j(y.H)
var $async$hbD=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a6(d,!1).c7(A.e2(new B.hbE(e),!1,null,y.H)),$async$hbD)
case 2:return A.h(null,w)}})
return A.i($async$hbD,w)},
bK5(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bK5=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ch(e)){v=!1
x=1
break}x=3
return A.b(A.a6(d,!1).c7(A.e2(new B.hbF(g,e,f),!1,null,y.y)),$async$bK5)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bK5,w)},
hbE:function hbE(d){this.a=d},
hbF:function hbF(d,e,f){this.a=d
this.b=e
this.c=f},
X8:function X8(d,e){this.c=d
this.a=e},
aHs:function aHs(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
e6f:function e6f(d,e){this.a=d
this.b=e},
Xc:function Xc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHv:function aHv(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
e7o:function e7o(d){this.a=d},
e7p:function e7p(d){this.a=d},
e7q:function e7q(d){this.a=d},
e7n:function e7n(d,e){this.a=d
this.b=e},
e7r:function e7r(d){this.a=d},
e7s:function e7s(d){this.a=d},
e7t:function e7t(d,e){this.a=d
this.b=e},
e7u:function e7u(d,e){this.a=d
this.b=e},
e7v:function e7v(d,e){this.a=d
this.b=e},
e7w:function e7w(d){this.a=d},
e7z:function e7z(){},
e7x:function e7x(d){this.a=d},
e7y:function e7y(d,e){this.a=d
this.b=e},
boz:function boz(){},
X9:function X9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHt:function aHt(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
e6g:function e6g(d){this.a=d},
e6h:function e6h(d){this.a=d},
hpF(d){var x=d.ij
if(x>=0)return C.n.L(x)
return 10},
idr(d){var x=d.lc
if(x>=0)return x
return 4.99},
idq(d){var x=d.lY,w=y.N
w=x.j9(x,new B.ciK(),w,w)
return w},
hHk(d){var x=d.kO,w=y.N
w=x.j9(x,new B.ciL(),w,w)
return w},
b44(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b44=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.ab(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b44)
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
return A.i($async$b44,w)},
a9E(d,e){var x=0,w=A.j(y.H),v,u
var $async$a9E=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a9E)
case 4:x=3
return A.b(g.aA("String","ngmy_doc_share_path_"+u,e),$async$a9E)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a9E,w)},
Xb(d){var x=0,w=A.j(y.H),v,u
var $async$Xb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$Xb)
case 4:x=3
return A.b(f.U(0,"ngmy_doc_share_path_"+u),$async$Xb)
case 3:case 1:return A.h(v,w)}})
return A.i($async$Xb,w)},
hpE(d,e){var x,w,v
if(B.idr(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.idq(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bf(w)
return v!=null&&v.c9(new A.W(Date.now(),0,!1))},
b42(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.hHk(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bf(x)
return w!=null&&w.c9(new A.W(Date.now(),0,!1))},
hHl(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a1(B.hHk(d),x,x)
x=w.h(0,t)
v=A.bf(x==null?"":x)
u=v!=null&&v.c9(new A.W(Date.now(),0,!1))?v:new A.W(Date.now(),0,!1)
w.n(0,t,u.bN(A.dy(f,0,0,0,0,0).a).aa().af())
d.kO=w},
asP(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$asP=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.ab(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$asP)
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
return A.i($async$asP,w)},
asQ(d){var x=0,w=A.j(y.H),v,u,t
var $async$asQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.asP(d),$async$asQ)
case 3:u=f
x=5
return A.b(A.aB(),$async$asQ)
case 5:x=4
return A.b(f.aA("Int","ngmy_doc_share_usage_"+t,u+1),$async$asQ)
case 4:case 1:return A.h(v,w)}})
return A.i($async$asQ,w)},
asO(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$asO=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hpF(d)
if(u<=0){v=!1
x=1
break}if(B.hpE(d,e)){v=!1
x=1
break}x=3
return A.b(B.asP(e),$async$asO)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asO,w)},
b43(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b43=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.K0(e,d),$async$b43)
case 3:if(g){v=-1
x=1
break}u=B.hpF(d)
if(u<=0){v=-1
x=1
break}if(B.hpE(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.asP(e),$async$b43)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b43,w)},
ciN(d,e,f){var x=0,w=A.j(y.y),v
var $async$ciN=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.K0(e,d),$async$ciN)
case 3:if(h){v=!1
x=1
break}v=B.asO(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ciN,w)},
ciM(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$ciM=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd6()
x=3
return A.b(B.ciN(d,u,i.gW8()),$async$ciM)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ciM,w)},
a9D(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a9D=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd6()
if(i.gW8()){v=!0
x=1
break}if(B.b42(d,u)){v=!0
x=1
break}x=5
return A.b(A.m1(u,C.VS),$async$a9D)
case 5:x=k?3:4
break
case 3:B.hHl(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a9D)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lB(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.VS,"Doc Share for Organizations"),$async$a9D)
case 7:if(!k){v=!1
x=1
break}B.hHl(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a9D)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9D,w)},
ciK:function ciK(){},
ciL:function ciL(){},
hcD(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$hcD=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$hcD)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fBw.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i6([r],e.c))
s.toString
$.fBw.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hcD,w)},
iN2(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fBw.bt($.fBw,new B.hcF(d))},
hcF:function hcF(d){this.a=d},
fDk(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$fDk=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
r=A.aD(e,s,"_")
s=(self.URL||self.webkitURL).createObjectURL(A.i6([d],f))
s.toString
u=A.nr(s)
u.download=r
t=u.style
t.display="none"
t=document.body
if(t!=null)t.appendChild(u).toString
u.click()
x=3
return A.b(A.bN(C.jC,null,y.H),$async$fDk)
case 3:C.Cb.fz(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eP.mZ()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fDk,w)},
aiM(d,e,f){var x=0,w=A.j(y.H),v
var $async$aiM=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fCh.n(0,d,new B.aeI(A.bt(e,!0,v)))
x=3
return A.b(A.aB(),$async$aiM)
case 3:x=2
return A.b(h.aA("String",d+"_manifest",C.R.ar(A.J(["parts",e,"size",f],v,y.C),null)),$async$aiM)
case 2:return A.h(null,w)}})
return A.i($async$aiM,w)},
aiG(d){return B.iul(d)},
iul(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$aiG=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fCh.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$aiG)
case 3:u=j.aX(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.R.aM(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ch(s)){v=null
x=1
break}o=J.b8(s,new B.fHi(),y.N)
n=A.B(o,o.$ti.k("aj.E"))
r=n
o=A.aJ(J.t(t,"size"))
m=o==null?null:C.h.L(o)
q=m==null?0:m
p=new B.aeI(r)
$.fCh.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$aiG,w)},
SH(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$SH=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.cd(e))
$.HI.n(0,d,u)
x=3
return A.b(B.Te(d,u),$async$SH)
case 3:t=g
if(!t)$.an.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$SH,w)},
aSF(d){return B.iuj(d)},
iuj(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aSF=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.HI.h(0,d)
if(n!=null&&!C.aI.gau(n)){v=n
x=1
break}x=3
return A.b(B.Td(d),$async$aSF)
case 3:p=f
if(p!=null&&!C.aI.gau(p)){$.HI.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aSF)
case 4:s=f
r=A.aX(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cM.aN(r)
x=!J.ch(q)?9:10
break
case 9:B.SH(d,q)
x=11
return A.b(J.fO(s,d),$async$aSF)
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
return A.i($async$aSF,w)},
iq_(d){if(d==null)return A.fc(null,y.K)
if(y.J.b(d))return A.fc(new Uint8Array(A.cd(J.eE(d,0,null))),y.K)
if(y.D.b(d))return A.fc(new Uint8Array(A.cd(d)),y.K)
if(y.Q.b(d))return A.fc(new Uint8Array(A.cd(A.wa(d,0,null))),y.K)
if(y.I.b(d))return A.fc(new Uint8Array(A.cd(d)),y.K)
return A.fc(null,y.K)},
a4i(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a4i=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bo($.bH,y.cf)
t=new A.cc(u,y.aW)
s=y.aK
A.fM(r,"loadend",new B.fNd(r,t),!1,s)
A.fM(r,"error",new B.fNe(t),!1,s)
r.readAsArrayBuffer(d)
v=u.i7(0,C.Px,new B.fNf())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a4i,w)},
aT_(d,e,f){return B.iwM(d,e,f)},
iwM(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aT_=A.e(function(g,a0){if(g===1){t.push(a0)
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
return A.b(B.a4i(i),$async$aT_)
case 10:p=a0
if(p==null||p.length===0){$.an.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.ab(j)
x=11
return A.b(B.Te(o,p),$async$aT_)
case 11:n=a0
if(!n){$.an.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bU(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.ab(j)===0){x=1
break}x=12
return A.b(B.aiM(k,j,s),$async$aT_)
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
return A.i($async$aT_,w)},
aSZ(d,e,f){return B.iwL(d,e,f)},
iwL(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aSZ=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aT_(d,e,f),$async$aSZ)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a4i(f),$async$aSZ)
case 10:r=h
if(r==null||r.length===0){$.an.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.HI.n(0,s,r)
$.T0.n(0,s,r)
x=11
return A.b(B.SH(s,r),$async$aSZ)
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
return A.i($async$aSZ,w)},
CP(d,e,f,g,h,i){return B.idA(d,e,f,g,h,i)},
idA(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$CP=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.cX.aw(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jY(p,q,o,n,new A.W(Date.now(),0,!1).aa().af(),a0,f,B.b4a(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.SH(s,d),$async$CP)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$CP)
case 10:r=a2
x=11
return A.b(r.aA("String",s,C.cS.gcp().aN(d)),$async$CP)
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
return A.b(B.BK(e),$async$CP)
case 12:j=a2
J.bU(j,m)
x=13
return A.b(B.HS(e,j),$async$CP)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$CP,w)},
Xd(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Xd=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.BK(d),$async$Xd)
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
k=B.hHn(n,null,l)
l=o.size
l.toString
j=new A.W(Date.now(),0,!1).aa().af()
i=new B.jY(m,n,k,l,j,"From folder",null,B.b4a(),null)
$.aja.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a4i(o),$async$Xd)
case 7:g=a1
x=g!=null&&!C.aI.gau(g)?8:10
break
case 8:$.HI.n(0,h,g)
$.T0.n(0,h,g)
B.SH(h,g)
x=9
break
case 10:x=11
return A.b(B.aSZ(d,m,o),$async$Xd)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.I)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.HS(d,t),$async$Xd)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xd,w)},
hpJ(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hpJ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.hHn(r,C.d.gal(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.K1(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aI.gau(s)){v=B.CP(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hpJ,w)},
K1(d,e,f,g,h,i){return B.idz(d,e,f,g,h,i)},
idz(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$K1=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.cX.aw(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.LU(A.dw(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$K1)
case 8:if(!a6){x=7
break}m=j.gO(0)
if(J.ch(m)){x=6
break}J.fw(n,m)
o+=J.ab(m)
case 9:if(!(J.ab(n)>=1048576)){x=10
break}l=new Uint8Array(A.cd(J.TP(n,0,1048576)))
h=n
h.$flags&1&&A.ak(h,18)
A.kB(0,1048576,J.ab(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.Te(k,l),$async$K1)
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
return A.b(j.a3(0),$async$K1)
case 12:x=s.pop()
break
case 5:x=J.ab(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.Te(k,new Uint8Array(A.cd(n))),$async$K1)
case 15:J.bU(q,k)
case 14:if(J.ab(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.aiM(r,q,g),$async$K1)
case 16:f=new B.jY(i,a1,a0,g,new A.W(Date.now(),0,!1).aa().af(),a2,null,B.b4a(),null)
x=17
return A.b(B.BK(d),$async$K1)
case 17:e=a6
J.bU(e,f)
x=18
return A.b(B.HS(d,e),$async$K1)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$K1,w)},
Xf(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Xf=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.aja.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a4i(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.aiG(s),$async$Xf)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.Td(u[o]),$async$Xf)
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
v=A.wa(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.I)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.T0.h(0,s)
if(i==null)i=$.HI.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.tj(d,e),$async$Xf)
case 12:i=a0
if(i!=null&&!C.aI.gau(i))$.T0.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.wa(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xf,w)},
hHn(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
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
tj(d,e){return B.idB(d,e)},
idB(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$tj=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.T0.h(0,f)
if(e==null)e=$.HI.h(0,f)
if(e!=null&&!C.aI.gau(e)){v=e
x=1
break}s=$.aja.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a4i(s),$async$tj)
case 9:r=a3
if(r!=null&&!C.aI.gau(r)){$.HI.n(0,f,r)
$.T0.n(0,f,r)
B.SH(f,r)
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
return A.b(B.aiG(f),$async$tj)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.aeE(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.Td(g[l]),$async$tj)
case 16:k=a3
if(k!=null&&!C.aI.gau(k))n.K(0,k)
case 14:g.length===m||(0,A.I)(g),++l
x=13
break
case 15:r=n.a9x()
if(!C.aI.gau(r)){$.HI.n(0,f,r)
$.T0.n(0,f,r)
v=r
x=1
break}$.an.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aSF(f),$async$tj)
case 17:j=a3
if(j!=null&&!C.aI.gau(j)){$.T0.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.Xf(a0,a1,0,g),$async$tj)
case 20:i=a3
if(i!=null&&!C.aI.gau(i)){h=new Uint8Array(A.cd(i))
$.HI.n(0,f,h)
$.T0.n(0,f,h)
B.SH(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$tj,w)},
idE(d){var x,w,v=$.aja.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
idF(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i6([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
idC(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
asW(d,e,f,g,h){return B.idD(d,e,f,g,h)},
idD(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$asW=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.aja.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a4i(s),$async$asW)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.tj(g,e),$async$asW)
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
return A.b(n.im(d).yw(h,r,new A.Fd(!0,e.c)),$async$asW)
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
return A.i($async$asW,w)},
hHp(d,e,f,g,h){var x,w,v,u,t=$.hHo
$.hHo=t+1
x=Date.now()
w=""+1000*x+"_"+C.cX.aw(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.ciY.n(0,t,new B.bBF(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.aeE(u)))
return t},
hpK(d){var x=0,w=A.j(y.H)
var $async$hpK=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hpK,w)},
K2(d,e){var $async$K2=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.aja.h(0,h)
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
return A.qW(B.Xf(d,e,p,o<q?o:q),$async$K2,w)
case 8:n=a1
x=n!=null&&!C.aI.gau(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qW(A.He(n),$async$K2,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qW(B.aiG("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$K2,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qW(B.Td(h[l]),$async$K2,w)
case 18:k=a1
x=k!=null&&!C.aI.gau(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qW(A.He(k),$async$K2,w)
case 21:case 20:case 16:h.length===r||(0,A.I)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qW(B.tj(d,e),$async$K2,w)
case 22:j=a1
x=j!=null&&!C.aI.gau(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qW(A.He(A.wa(j,p,o<i?o:i)),$async$K2,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qW(null,0,w)
case 2:return A.qW(t.at(-1),1,w)}})
var x=0,w=A.hQR($async$K2,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hT5(w)},
b4c(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b4c=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.ciY.h(0,d)
if(t==null||J.ch(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a7O(),$async$b4c)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b4c,w)},
Xe(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$Xe=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.ciY.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a7O(),$async$Xe)
case 3:u=r.w
if(u.length===0||r.z<=0){$.an.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.aiM(r.c,u,r.z),$async$Xe)
case 4:t=new B.jY(r.b,r.d,r.e,r.z,new A.W(Date.now(),0,!1).aa().af(),r.f,r.r,B.b4a(),null)
u=r.a
x=5
return A.b(B.BK(u),$async$Xe)
case 5:s=f
J.bU(s,t)
x=6
return A.b(B.HS(u,s),$async$Xe)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xe,w)},
a9K(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a9K=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.ciY.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.ajR(u[s]),$async$a9K)
case 6:case 4:u.length===t||(0,A.I)(u),++s
x=3
break
case 5:r.x.a7(0)
case 1:return A.h(v,w)}})
return A.i($async$a9K,w)},
cj_(d,e,f){var x=0,w=A.j(y.H)
var $async$cj_=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bGT(d,e,f),$async$cj_)
case 2:return A.h(null,w)}})
return A.i($async$cj_,w)},
cj0(d,e,f){var x=0,w=A.j(y.H)
var $async$cj0=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bGU(d,e,f),$async$cj0)
case 2:return A.h(null,w)}})
return A.i($async$cj0,w)},
FY(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FY=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.BK(d),$async$FY)
case 2:p=g
J.mJ(p,new B.ciZ(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.HI.U(0,v)
$.aja.U(0,e)
x=3
return A.b(B.aiG(v),$async$FY)
case 3:u=g
$.fCh.U(0,v)
x=4
return A.b(A.aB(),$async$FY)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FY)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FY)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.ajR(s[q]),$async$FY)
case 12:case 10:s.length===r||(0,A.I)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.ajR(v),$async$FY)
case 13:x=14
return A.b(B.HS(d,p),$async$FY)
case 14:return A.h(null,w)}})
return A.i($async$FY,w)},
b4b(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b4b=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.tj(d,e),$async$b4b)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.fDk(t,A.aD(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b4b,w)},
BK(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$BK=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$BK)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.aX(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.R.aM(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b8(u,new B.fNg(),y.U)
r=A.B(r,r.$ti.k("aj.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$BK,w)},
HS(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$HS=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$HS)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b8(e,new B.fRP(),y.P)
t=A.B(t,t.$ti.k("aj.E"))
x=3
return A.b(v.aA("String","ngmy_doc_share_index_v1_"+u,C.R.ar(t,null)),$async$HS)
case 3:return A.h(null,w)}})
return A.i($async$HS,w)},
bGT(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bGT=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.BK(d),$async$bGT)
case 3:u=h
t=J.cK(u)
s=t.bn(u,new B.fLn(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aJ3(f))
x=4
return A.b(B.HS(d,u),$async$bGT)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bGT,w)},
bGU(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bGU=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.BK(d),$async$bGU)
case 3:u=h
t=J.cK(u)
s=t.bn(u,new B.fLo(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cV2(f))
x=4
return A.b(B.HS(d,u),$async$bGU)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bGU,w)},
aeI:function aeI(d){this.a=d},
fHi:function fHi(){},
fNd:function fNd(d,e){this.a=d
this.b=e},
fNe:function fNe(d){this.a=d},
fNf:function fNf(){},
ciZ:function ciZ(d){this.a=d},
bBF:function bBF(d,e,f,g,h,i,j,k,l){var _=this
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
fNg:function fNg(){},
fRP:function fRP(){},
fLn:function fLn(d){this.a=d},
fLo:function fLo(d){this.a=d},
a9L(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a9L=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aR(d,new B.cj3())?3:4
break
case 3:x=5
return A.b(B.b4d(d,e),$async$a9L)
case 5:u=g
if(u!=null){t=u.c
B.P8(d,u.b,e,t)}v=u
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
return A.b(B.b48(s),$async$a9L)
case 10:case 9:if(g){v=new A.S1(1,D.Vv,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.Xg(d,e),$async$a9L)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.Xl(!0,!0,d,e),$async$a9L)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.P8(d,D.Be,e,t)
v=new A.S1(p,D.Be,t)
x=1
break}v=B.cj2(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9L,w)},
Xg(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$Xg=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a9N(null,d,e),$async$Xg)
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
return A.b(B.b47(p,d.length,e),$async$Xg)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cj0(e,C.d.gH(d).a,r.b),$async$Xg)
case 7:case 6:q=r.a
x=8
return A.b(B.P8(d,D.Vv,e,q),$async$Xg)
case 8:v=new A.S1(d.length,D.Vv,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xg,w)},
Xh(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$Xh=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.X(d.c,"video/")||d.n5(D.nw)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a9M(d,e),$async$Xh)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.ciW(s,d,e,t),$async$Xh)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b48(t),$async$Xh)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.tj(e,d),$async$Xh)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.Xg(A.a([d],y.r),e),$async$Xh)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xh,w)},
Xj(){var x=0,w=A.j(y.H)
var $async$Xj=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.hpD(),$async$Xj)
case 2:x=3
return A.b(B.aVw(),$async$Xj)
case 3:return A.h(null,w)}})
return A.i($async$Xj,w)},
a9M(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a9M=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b4a()
x=3
return A.b(B.cj_(e,d.a,u),$async$a9M)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9M,w)},
P8(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$P8=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.Vv&&C.a.X(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aW(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a9M(p,f),$async$P8)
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
return A.b(B.ciV(o,p,u,f),$async$P8)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.ciW(o,p,f,t),$async$P8)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.ciU(o,u,p,f),$async$P8)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.I)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$P8,w)},
b4d(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b4d=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cj1(e,d),$async$b4d)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.Xl(!1,!0,d,e),$async$b4d)
case 4:u=g
if(u!=null){t=u.b
v=new A.S1(u.a,D.Be,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b4d,w)},
cj1(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cj1=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.Xf(d,s,0,1),$async$cj1)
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
return A.i($async$cj1,w)},
cj2(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$cj2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a9N(null,d,e),$async$cj2)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.hHm(u)
if(t.length>800){v=null
x=1
break}v=new A.S1(d.length,D.e7O,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cj2,w)},
asX(d,e,f){return B.idI(d,e,f)},
idI(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$asX=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.dh(g,"\ufeff"))g=J.n2(g,1)
x=B.hpI(g)?3:4
break
case 3:x=5
return A.b(B.ciX(g),$async$asX)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.dh(g,"NGMYDOCSYNC4|")){s=C.a.i(J.n2(g,13))
try{k=B.FZ(d,a0,s)
v=k
x=1
break}catch(a1){r=A.ad(a1)
$.an.$1("[doc share video cloud import] "+A.v(r))
v=null
x=1
break}}x=J.dh(g,"NGMYDOCSYNC1|")?6:7
break
case 6:q=C.a.i(J.n2(g,13))
u=9
x=12
return A.b(B.b46(q),$async$asX)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.Xi(p,a0)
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
case 11:case 7:if(J.dh(g,"NGMYDOCSYNC0|"))try{n=B.hpH(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.Xi(n,a0)
v=k
x=1
break}catch(a1){m=A.ad(a1)
$.an.$1("[doc share inline qr] "+A.v(m))
v=null
x=1
break}if(J.dh(g,"N2|")){v=B.K3(C.a.i(J.n2(g,3)),d,a0)
x=1
break}if(J.dh(g,"NGMYDOCSYNC2|")){v=B.K3(C.a.i(J.n2(g,13)),d,a0)
x=1
break}i=A.ag("https?://\\S+",!0,!1,!1,!1).cH(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c2(k,"/"))h=C.a.av(k,0,k.length-1)
else h=k
v=B.K3(h,d,a0)
x=1
break}if(J.ex(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.Xi(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$asX,w)},
K3(d,e,f){return B.idG(d,e,f)},
idG(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$K3=A.e(function(a3,a4){if(a3===1){t.push(a4)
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
return A.b(B.b3Z(r),$async$K3)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b3Z(A.cI(s,0,null)),$async$K3)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ch(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.k(g==null?"":g)
x=11
return A.b(B.ciz(o,r,a1,n,a2),$async$K3)
case 11:m=a4
x=J.ch(m)?12:13
break
case 12:x=14
return A.b(B.ciy(q),$async$K3)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.Xi(l,a2),$async$K3)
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
return A.i($async$K3,w)},
a9N(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a9N=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aL(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gO(u)
x=5
return A.b(B.tj(f,r),$async$a9N)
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
return A.i($async$a9N,w)},
Xi(d,e){return B.idH(d,e)},
idH(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Xi=A.e(function(a4,a5){if(a4===1){t.push(a5)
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
return A.b(B.CP(i,a3,d,k,l,o),$async$Xi)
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
return A.i($async$Xi,w)},
P7:function P7(d,e){this.a=d
this.b=e},
cj3:function cj3(){},
a3S(d){var x=A.R(d).ax.a===C.I,w=x?D.al9:D.aiA,v=x?D.an_:C.c,u=x?C.aT:C.a_,t=x?C.bQ:C.ao,s=x?D.ak7:C.bo
return new A.aKD([w,s,v,u,t,x?C.fC:C.bW])},
hZ4(d,e){var x=e?C.v.j(0.72):C.bc
return A.cf(null,x,!0,null,new B.hh1(e),d,null,!0,!0,y.N)},
ciJ(d,e,f,g,h,i,j,k,l){return new B.Xa(e,l,d,f,k,j,g,h,i,null)},
a0G(d,e,f,g,h,i,j){return new B.bj2(g,h,j,e,i,d,f,null)},
hh1:function hh1(d){this.a=d},
a0D:function a0D(d,e){this.c=d
this.a=e},
aDk:function aDk(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
dj3:function dj3(d){this.a=d},
dj1:function dj1(d){this.a=d},
dj2:function dj2(d){this.a=d},
bBg:function bBg(){},
Xa:function Xa(d,e,f,g,h,i,j,k,l,m){var _=this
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
aHu:function aHu(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
e7m:function e7m(d){this.a=d},
e6K:function e6K(d,e){this.a=d
this.b=e},
e6L:function e6L(d,e){this.a=d
this.b=e},
e6j:function e6j(d,e,f){this.a=d
this.b=e
this.c=f},
e6i:function e6i(d){this.a=d},
e6k:function e6k(d,e){this.a=d
this.b=e},
e6p:function e6p(d,e,f){this.a=d
this.b=e
this.c=f},
e6o:function e6o(d){this.a=d},
e7a:function e7a(d,e){this.a=d
this.b=e},
e7b:function e7b(d){this.a=d},
e6H:function e6H(d,e,f){this.a=d
this.b=e
this.c=f},
e6E:function e6E(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e6n:function e6n(d){this.a=d},
e6P:function e6P(d){this.a=d},
e6O:function e6O(){},
e6t:function e6t(d){this.a=d},
e77:function e77(d,e){this.a=d
this.b=e},
e78:function e78(d,e){this.a=d
this.b=e},
e79:function e79(d,e){this.a=d
this.b=e},
e6F:function e6F(d,e){this.a=d
this.b=e},
e6G:function e6G(d,e){this.a=d
this.b=e},
e70:function e70(d,e){this.a=d
this.b=e},
e6X:function e6X(d){this.a=d},
e6W:function e6W(d){this.a=d},
e6Y:function e6Y(){},
e6Z:function e6Z(){},
e7_:function e7_(d,e){this.a=d
this.b=e},
e71:function e71(){},
e72:function e72(d){this.a=d},
e6V:function e6V(d,e){this.a=d
this.b=e},
e6Q:function e6Q(d){this.a=d},
e6R:function e6R(d){this.a=d},
e6S:function e6S(d){this.a=d},
e6T:function e6T(d){this.a=d},
e6U:function e6U(d){this.a=d},
e6q:function e6q(){},
e6r:function e6r(d){this.a=d},
e6s:function e6s(d,e){this.a=d
this.b=e},
e6m:function e6m(d,e){this.a=d
this.b=e},
e6l:function e6l(d,e,f){this.a=d
this.b=e
this.c=f},
e6I:function e6I(d){this.a=d},
e6J:function e6J(d,e,f){this.a=d
this.b=e
this.c=f},
e6C:function e6C(d,e){this.a=d
this.b=e},
e6y:function e6y(d){this.a=d},
e6v:function e6v(d,e,f){this.a=d
this.b=e
this.c=f},
e6z:function e6z(d){this.a=d},
e6A:function e6A(d){this.a=d},
e6B:function e6B(){},
e6D:function e6D(d,e){this.a=d
this.b=e},
e6w:function e6w(d){this.a=d},
e6u:function e6u(d,e,f){this.a=d
this.b=e
this.c=f},
e6x:function e6x(){},
e6N:function e6N(d){this.a=d},
e6M:function e6M(d,e){this.a=d
this.b=e},
e76:function e76(d,e){this.a=d
this.b=e},
e73:function e73(d){this.a=d},
e74:function e74(d,e){this.a=d
this.b=e},
e75:function e75(d){this.a=d},
e7j:function e7j(d){this.a=d},
e7h:function e7h(d){this.a=d},
e7i:function e7i(d){this.a=d},
e7k:function e7k(){},
e7l:function e7l(d,e){this.a=d
this.b=e},
e7d:function e7d(d,e){this.a=d
this.b=e},
e7e:function e7e(d,e,f){this.a=d
this.b=e
this.c=f},
e7c:function e7c(d,e,f){this.a=d
this.b=e
this.c=f},
e7f:function e7f(d,e){this.a=d
this.b=e},
e7g:function e7g(d,e){this.a=d
this.b=e},
aDh:function aDh(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bj1:function bj1(d,e,f){this.c=d
this.d=e
this.a=f},
dj_:function dj_(){},
dj0:function dj0(){},
af1:function af1(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
djn:function djn(){},
djm:function djm(d){this.a=d},
a0F:function a0F(d,e,f){this.c=d
this.d=e
this.a=f},
aDm:function aDm(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
djj:function djj(d){this.a=d},
djk:function djk(d,e,f){this.a=d
this.b=e
this.c=f},
djl:function djl(d,e){this.a=d
this.b=e},
djh:function djh(d,e){this.a=d
this.b=e},
djf:function djf(d){this.a=d},
djd:function djd(d){this.a=d},
dja:function dja(d){this.a=d},
djg:function djg(d){this.a=d},
djc:function djc(d){this.a=d},
dji:function dji(d){this.a=d},
dje:function dje(d){this.a=d},
djb:function djb(d){this.a=d},
a0C:function a0C(d,e,f){this.c=d
this.d=e
this.a=f},
aDj:function aDj(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
diX:function diX(d){this.a=d},
diW:function diW(d,e){this.a=d
this.b=e},
diY:function diY(d){this.a=d},
diV:function diV(d,e){this.a=d
this.b=e},
diZ:function diZ(d){this.a=d},
diU:function diU(d,e){this.a=d
this.b=e},
diQ:function diQ(d){this.a=d},
diR:function diR(d){this.a=d},
diS:function diS(d,e){this.a=d
this.b=e},
diT:function diT(d){this.a=d},
RA:function RA(d,e,f){this.c=d
this.d=e
this.a=f},
aDp:function aDp(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
djA:function djA(d){this.a=d},
djB:function djB(d){this.a=d},
djC:function djC(d){this.a=d},
djD:function djD(d){this.a=d},
djE:function djE(d,e){this.a=d
this.b=e},
djF:function djF(d){this.a=d},
djH:function djH(d){this.a=d},
djG:function djG(d){this.a=d},
a0H:function a0H(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aDn:function aDn(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
djw:function djw(d,e){this.a=d
this.b=e},
djx:function djx(d,e){this.a=d
this.b=e},
djo:function djo(d,e,f){this.a=d
this.b=e
this.c=f},
djp:function djp(d){this.a=d},
djq:function djq(){},
djv:function djv(){},
djr:function djr(d,e){this.a=d
this.b=e},
djs:function djs(d,e){this.a=d
this.b=e},
djt:function djt(d,e){this.a=d
this.b=e},
dju:function dju(d,e){this.a=d
this.b=e},
af_:function af_(d,e){this.c=d
this.a=e},
diP:function diP(d){this.a=d},
a0B:function a0B(d){this.a=d},
aDi:function aDi(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a0I:function a0I(d,e){this.c=d
this.a=e},
aDo:function aDo(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
djz:function djz(d){this.a=d},
djy:function djy(d){this.a=d},
bj2:function bj2(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
idJ(){var x,w=$.oj(),v=J.e6(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aw(32)]
return"VT"+C.d.hs(v)},
P9(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$P9=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$P9)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.f9("ngmy_doc_share_video_relay_v1",null,!1,C.bN),$async$P9)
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
return A.i($async$P9,w)},
a9O(d){return B.idK(d)},
idK(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a9O=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9O)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.i5("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z),!1,!1,C.d_,null),$async$a9O)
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
return A.i($async$a9O,w)},
Xk(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$Xk=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P9(),$async$Xk)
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
return A.b(B.a9O(s),$async$Xk)
case 4:case 1:return A.h(v,w)}})
return A.i($async$Xk,w)},
Xl(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$Xl=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.ce(),$async$Xl)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bt(f,!0,y.U)
else{t=A.T(f).k("X<1>")
u=A.B(new A.X(f,new B.cj5(),t),t.k("L.E"))}if(u.length===0){v=null
x=1
break}s=B.idJ()
t=A.T(u).k("O<1,a9<n,aG>>")
r=A.B(new A.O(u,new B.cj6(s),t),t.k("aj.E"))
x=6
return A.b(B.P9(),$async$Xl)
case 6:q=i
J.aM(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.C))
x=7
return A.b(B.a9O(q),$async$Xl)
case 7:x=8
return A.b(B.a9P(r,u,g,s),$async$Xl)
case 8:v=new A.bv4(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Xl,w)},
asY(d){var x=0,w=A.j(y.y),v,u,t
var $async$asY=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.P9(),$async$asY)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asY,w)},
cj7(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$cj7=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.P9(),$async$cj7)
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
return A.i($async$cj7,w)},
a9P(d,e,f,g){return B.idL(d,e,f,g)},
idL(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a9P=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.k(n==null?"":n)
if(J.ab(q)===0){x=8
break}x=10
return A.b(B.asW("media",r,new B.cj4(s,e,g),f,q),$async$a9P)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.Xk(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a9P)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.Xk(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$a9P)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ad(l)
$.an.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.Xk(g,A.J(["ready",!1,"uploading",!1,"error",J.k(o)],y.N,y.z)),$async$a9P)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9P,w)},
FZ(d,e,f){return B.idM(d,e,f)},
idM(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FZ=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.X(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.ce(),$async$FZ)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.asY(b3),$async$FZ)
case 7:if(c0){x=6
break}x=8
return A.b(A.bN(C.j6,null,g),$async$FZ)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.asY(b3),$async$FZ)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.P9(),$async$FZ)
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
b0=A.nY(null,null,a5,a5)
b0.u(0,a8.b)
l=new A.add(a8.a,b0,"media",a8.d,a9).Em(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b4_(k,n,o,s,b7),$async$FZ)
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
a8=A.nY(null,null,a5,a5)
a8.u(0,a2.b)
x=31
return A.b(new A.add(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FZ)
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
return A.b(B.a9O(e),$async$FZ)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FZ,w)},
cj5:function cj5(){},
cj6:function cj6(d){this.a=d},
cj4:function cj4(d,e,f){this.a=d
this.b=e
this.c=f},
aVw(){var x=0,w=A.j(y.H),v,u
var $async$aVw=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.ipf=null
v=y.H
u=A.dS(null,v)
x=2
return A.b(u,$async$aVw)
case 2:u=A.dS(null,v)
x=3
return A.b(u,$async$aVw)
case 3:u=$.hvr
u=u==null?null:u.bH(0)
x=4
return A.b(y.x.b(u)?u:A.dS(u,v),$async$aVw)
case 4:$.hvr=$.iyL=$.iyM=null
return A.h(null,w)}})
return A.i($async$aVw,w)},
fRn(d){var x=0,w=A.j(y.H),v,u
var $async$fRn=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.abQ){x=1
break}u=new A.bo($.bH,y.d4)
d.c=new B.fRo(new A.cc(u,y.aY))
x=3
return A.b(u.i7(0,C.hi,new B.fRp()),$async$fRn)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fRn,w)},
iyG(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.idt(x):x},
hvx(d){var x=0,w=A.j(y.T),v,u,t
var $async$hvx=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.X(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aW(t,13))
if(C.a.X(u,"WR")){v=B.at_(u)
x=1
break}v=B.hpH(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hvx,w)},
hvw(d){var x=0,w=A.j(y.T),v,u,t
var $async$hvw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.X(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aW(t,14))
if(C.a.X(u,"WR")){v=B.at0(u)
x=1
break}v=B.hpH(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hvw,w)},
hcm(d){var x=0,w=A.j(y.T),v
var $async$hcm=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.at0(d),$async$hcm)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hcm,w)},
bHR(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bHR=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hvw(d),$async$bHR)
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
return A.i($async$bHR,w)},
fEh(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$fEh=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.Xe(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.CP(d.a9x(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fEh,w)},
HT(d,e,f){return B.iBh(d,e,f)},
iBh(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$HT=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.hvx(a1),$async$HT)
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
return A.b($.i06().aJm(D.dQJ,null),$async$HT)
case 4:l=d.hvr=a4
f.a="file"
f.b="application/octet-stream"
k=new A.aeE(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bo($.bH,y.b1)
l.y=new B.fSa(f,k,new B.fSb(f,a2,k,j,a0,p),a2,j,a0,p,new A.cc(t,y.ch))
x=5
return A.b(l.aaU(0,new B.ZB(r,"offer")),$async$HT)
case 5:d=l
x=7
return A.b(l.aoU(0),$async$HT)
case 7:x=6
return A.b(d.aaM(0,a4),$async$HT)
case 6:x=8
return A.b(B.fRn(l),$async$HT)
case 8:x=9
return A.b(l.atj(),$async$HT)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.iyG(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.R.ar(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.at1(m,h),$async$HT)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.hHm(h)
case 11:v=new A.bui(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$HT,w)},
fRo:function fRo(d){this.a=d},
fRp:function fRp(){},
fSb:function fSb(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fSa:function fSa(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fS9:function fS9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
iDm(d){switch(d){case"new":return D.eT3
case"checking":return D.eT4
case"connected":return D.eT6
case"completed":return D.eT5
case"failed":return D.eT8
case"disconnected":return D.eT9
case"closed":return D.aUQ
case"count":return D.eT7}return D.aUQ},
iDn(d){switch(d){case"new":return D.aUR
case"gathering":return D.eTa
case"complete":return D.abQ}return D.aUR},
iOI(d){switch(d){case"stable":return D.eTb
case"have-local-offer":return D.eTc
case"have-local-pranswer":return D.eTe
case"have-remote-offer":return D.eTd
case"have-remote-pranswer":return D.eTf
case"closed":return D.aUX}return D.aUX},
iMJ(d){switch(d){case"new":return D.aUU
case"connecting":return D.aUV
case"connected":return D.aUW
case"closed":return D.abR
case"disconnected":return D.aUT
case"failed":return D.aUS}return D.abR},
aca:function aca(d,e){this.a=d
this.b=e},
Qj:function Qj(d,e){this.a=d
this.b=e},
ZA:function ZA(d,e){this.a=d
this.b=e},
Qi:function Qi(d,e){this.a=d
this.b=e},
Gt:function Gt(d,e){this.a=d
this.b=e},
cxf:function cxf(){},
hrA(d){var x=new B.Gs()
x.a=d
x.b=!0
return x},
Gs:function Gs(){this.b=this.a=$},
ac9:function ac9(){},
axy:function axy(){},
ZB:function ZB(d,e){this.a=d
this.b=e},
hpD(){var x=0,w=A.j(y.H)
var $async$hpD=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hpD,w)},
hpG(d,e,f){var x=0,w=A.j(y.T),v
var $async$hpG=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.X(e.c,"video/")||e.n5(D.nw))){v=null
x=1
break}v=B.hcD(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hpG,w)},
hHm(d){var x,w=F.ai_.a7x(C.e7.aN(d),null)
if(w.length===0){x=C.e7.aN(d)
return C.cS.gcp().aN(x)}return C.cS.gcp().aN(w)},
ids(d){var x,w,v=C.cM.aN(d)
try{x=C.ce.cG(0,F.ahZ.bjS(v,!1))
return x}catch(w){x=C.ce.cG(0,v)
return x}},
hpH(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.X(t,s))return B.ids(C.a.aW(t,s.length))
w=e+"|"
if(C.a.X(t,w)){x=C.a.aW(t,w.length)
try{v=C.ce.cG(0,C.cM.aN(x))
return v}catch(u){return x}}return null},
idt(d){var x,w,v,u,t,s=A.a([],y.s)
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
if(C.a.X(t,"a=candidate")){if(v>=2)continue;++v}s.push(t)}return C.d.aL(s,"\n")},
idu(){var x,w=$.oj(),v=J.e6(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aw(32)]
return"DS"+C.d.hs(v)},
b45(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b45=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.ab(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.f9("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bN),$async$b45)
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
return A.i($async$b45,w)},
ciO(d,e){return B.idv(d,e)},
idv(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$ciO=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.ab(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.i5("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d_,null),$async$ciO)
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
return A.i($async$ciO,w)},
b48(d){var x=0,w=A.j(y.y),v,u,t
var $async$b48=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b45(d),$async$b48)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.k(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b48,w)},
b47(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b47=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.idu()
r=C.a.i(f)
t=C.e7.aN(s)
x=3
return A.b(B.ciO(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cS.gcp().aN(t),"usesRemaining",999999,"createdAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$b47)
case 3:if(!h){v=null
x=1
break}v=new A.a2O("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b47,w)},
b46(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b46=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.ab(o)===0){v=null
x=1
break}x=3
return A.b(B.b45(o),$async$b46)
case 3:r=f
if(r==null){v=null
x=1
break}q=J.t(r,"payload")
u=J.k(q==null?"":q)
if(J.ab(u)===0){v=null
x=1
break}try{t=C.ce.cG(0,C.cM.aN(u))
if(J.j2(t).length===0){v=null
x=1
break}v=t
x=1
break}catch(n){s=A.ad(n)
$.an.$1("[doc share qr stash] decode "+A.v(o)+": "+A.v(s))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$b46,w)},
ciP(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$ciP=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.ab(q)===0){x=1
break}u=4
x=7
return A.b(O.bIQ("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d_),$async$ciP)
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
return A.i($async$ciP,w)},
b49(d){var x=0,w=A.j(y.h),v,u,t
var $async$b49=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.K_(),$async$b49)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a1(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b49,w)},
asT(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$asT=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asT)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.aX(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b49(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$asT,w)},
asR(d,e){var x=0,w=A.j(y.H)
var $async$asR=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asR)
case 3:x=2
return A.b(g.aA("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$asR)
case 2:return A.h(null,w)}})
return A.i($async$asR,w)},
a9G(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a9G=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9G)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.K_(),$async$a9G)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dx(s)
if(q.am(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.C))
x=5
return A.b(A.a9F(s),$async$a9G)
case 5:x=6
return A.b(B.asR(f,u),$async$a9G)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9G,w)},
a9H(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a9H=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9H)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.K_(),$async$a9H)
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
return A.b(B.asR(g,q),$async$a9H)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a9F(u),$async$a9H)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9H,w)},
a9I(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a9I=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9I)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.K_(),$async$a9I)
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
s=B.b42(d,J.k(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a9I)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.aA("String","ngmy_doc_share_school_session_"+s,C.R.ar(A.J(["loginCode",q,"schoolName",J.k(t==null?"Organization":t),"loginAt",new A.W(Date.now(),0,!1).aa().af()],p,p),null)),$async$a9I)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9I,w)},
ciQ(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$ciQ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.ab(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$ciQ)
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
return A.i($async$ciQ,w)},
K0(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$K0=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ciQ(d),$async$K0)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.k(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b49(t),$async$K0)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.asS(d),$async$K0)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b42(e,J.k(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.asS(d),$async$K0)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$K0,w)},
asS(d){var x=0,w=A.j(y.H)
var $async$asS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$asS)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$asS)
case 2:return A.h(null,w)}})
return A.i($async$asS,w)},
b4a(){var x,w=$.oj(),v=J.e6(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aw(32)]
return C.d.hs(v)},
a9J(d){var x=C.a.i(d),w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aD(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hpI(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.ag("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.ag("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
ciT(d){return B.idx(d)},
idx(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$ciT=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a9J(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.f9("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bN),$async$ciT)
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
return A.i($async$ciT,w)},
asV(d,e){return B.idy(d,e)},
idy(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$asV=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a9J(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.i5("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d_,null),$async$asV)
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
return A.i($async$asV,w)},
ciV(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$ciV=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9J(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.asV(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$ciV)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ciV,w)},
ciU(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$ciU=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9J(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.asV(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z)),$async$ciU)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ciU,w)},
ciW(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$ciW=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a9J(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.asV(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ciW,w)},
ciX(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$ciX=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hpI(d)){v=null
x=1
break}x=3
return A.b(B.ciT(d),$async$ciX)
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
return A.i($async$ciX,w)},
a9Q(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a9Q=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$a9Q)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.f9("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bN),$async$a9Q)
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
return A.i($async$a9Q,w)},
asZ(d){return B.idN(d)},
idN(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$asZ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.ce(),$async$asZ)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.i5("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.W(Date.now(),0,!1).aa().af()],y.N,y.z),!1,!1,C.d_,null),$async$asZ)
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
return A.i($async$asZ,w)},
at_(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$at_=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.ab(j)===0||!J.dh(j,"WR")){v=null
x=1
break}x=3
return A.b(A.ce(),$async$at_)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a9Q(),$async$at_)
case 4:s=f
r=J.t(s,j)
if(!y.f.b(r)){v=null
x=1
break}m=J.t(r,"offer")
q=J.k(m==null?"":m)
if(J.ab(q)===0){v=null
x=1
break}u=6
p=C.ce.cG(0,C.cM.aN(q))
if(J.j2(p).length===0){v=null
x=1
break}m=y.N
l=y.z
o=A.dD(A.a1(r,m,l),m,l)
J.aM(o,"offerConsumedAt",new A.W(Date.now(),0,!1).aa().af())
J.aM(s,j,o)
x=9
return A.b(B.asZ(s),$async$at_)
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
return A.i($async$at_,w)},
at1(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$at1=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.ce(),$async$at1)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a9Q(),$async$at1)
case 4:u=g
t=J.a0(u)
s=t.h(u,p)
if(!y.f.b(s)){v=!1
x=1
break}r=y.N
q=y.z
q=A.dD(A.a1(s,r,q),r,q)
r=C.e7.aN(C.a.i(e))
q.n(0,"answer",C.cS.gcp().aN(r))
q.n(0,"answerAt",new A.W(Date.now(),0,!1).aa().af())
t.n(u,p,q)
x=5
return A.b(B.asZ(u),$async$at1)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$at1,w)},
at0(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$at0=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.ce(),$async$at0)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a9Q(),$async$at0)
case 4:s=o.t(f,p)
if(!y.f.b(s)){v=null
x=1
break}r=J.t(s,"answer")
u=J.k(r==null?"":r)
if(J.ab(u)===0){v=null
x=1
break}try{r=C.ce.cG(0,C.cM.aN(u))
v=r
x=1
break}catch(n){t=A.ad(n)
$.an.$1("[doc share webrtc stash] answer decode: "+A.v(t))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$at0,w)},
arP(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$arP=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aS.az$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbi()
if(!(p instanceof A.oF)){v=null
x=1
break}x=3
return A.b(p.lJ(e),$async$arP)
case 3:r=g
u=4
x=7
return A.b(r.hw(C.ht),$async$arP)
case 7:q=g
o=q
o=o==null?null:J.eW(J.tP(o))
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
return A.i($async$arP,w)},
iKI(d,e){var x,w,v=J.e6(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b0(C.n.v(w),5,"0")
return v},
hav(d){return B.iKK(d)},
iKK(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$hav=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.eZ().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.im("media").MU(d,3600),$async$hav)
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
return A.i($async$hav,w)},
Ei(d,e,f,g,h,i){var x=null
return B.iKH(d,e,f,g,h,i)},
iKH(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Ei=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.hHp(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hpK(r),$async$Ei)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.hav(o),$async$Ei)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a9K(r),$async$Ei)
case 14:v=null
x=1
break
case 13:e=$.bH.h(0,C.aYF)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.IC(A.a([],g))
x=15
return A.b(d.fm(0,A.ayn("GET",A.cI(n,0,null))).d3(0,C.HU),$async$Ei)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a9K(r),$async$Ei)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.LU(d)
u=19
case 22:x=24
return A.b(d.A(),$async$Ei)
case 24:if(!b2){x=23
break}k=d.gO(0)
q+=J.ab(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b4c(r,k),$async$Ei)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a3(0),$async$Ei)
case 26:x=s.pop()
break
case 21:case 9:b0.length===i||(0,A.I)(b0),++f
x=8
break
case 10:i=B.Xe(r)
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
return A.b(B.a9K(r),$async$Ei)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Ei,w)},
aVa(d){return B.iKJ(d)},
iKJ(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aVa=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.eZ().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.im("media").U(0,d),$async$aVa)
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
return A.i($async$aVa,w)}},D,Y,N,Z,A_
J=c[1]
A=c[0]
C=c[2]
O=c[68]
I=c[102]
P=c[319]
Q=c[54]
F=c[312]
K=c[193]
G=c[70]
R=c[277]
S=c[278]
E=c[269]
H=c[104]
T=c[243]
U=c[73]
V=c[194]
W=c[275]
L=c[257]
X=c[304]
M=c[320]
B=a.updateHolder(c[28],B)
D=c[318]
Y=c[242]
N=c[251]
Z=c[79]
A_=c[88]
B.cxg.prototype={
aJm(d,e){return this.cWB(d,e)},
cWB(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aJm=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dD(r,s,t)
t.u(0,d)
u=new q(A.kE(A.cz(t)))
t=J.k(u)
v=B.iiD(C.cS.gcp().aN(new A.d2(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aJm,w)}}
B.b9o.prototype={
bGm(d){var x=this,w=x.w
w.onclose=A.hL(new B.cxb(x))
w.onopen=A.hL(new B.cxc(x))
w.onmessage=A.hL(new B.cxd(x))
w.onbufferedamountlow=A.hL(new B.cxe(x))},
gd5(d){return this.x},
al7(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$al7=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.Gs()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hrA(J.eW(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.em(d.arrayBuffer(),y.af),$async$al7)
case 8:v=t.hrA(s.aqY(f,0,null))
x=1
break
case 7:case 4:v=B.hrA(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$al7,w)}}
B.b9p.prototype={
bGn(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hL(new B.cxh(x)))
w.addEventListener("icecandidate",A.hL(new B.cxi(x)))
w.addEventListener("iceconnectionstatechange",A.hL(new B.cxj(x)))
w.onicegatheringstatechange=A.hL(new B.cxk(x))
w.addEventListener("signalingstatechange",A.hL(new B.cxl(x)))
if(!$.hzU())w.addEventListener("connectionstatechange",A.hL(new B.cxm(x)))
w.addEventListener("negotiationneeded",A.hL(new B.cxn(x)))
w.addEventListener("track",A.hL(new B.cxo(x)))},
aoU(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$aoU=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.em(s.createAnswer(A.kE(A.cz(A.S(y.N,y.z)))),y.aQ),$async$aoU)
case 3:t=f
v=new B.ZB(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aoU,w)},
aaM(d,e){return this.bvg(0,e)},
bvg(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$aaM=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.em(s.setLocalDescription({type:u,sdp:t}),y.R),$async$aaM)
case 2:return A.h(null,w)}})
return A.i($async$aaM,w)},
aaU(d,e){return this.bvB(0,e)},
bvB(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$aaU=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.em(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$aaU)
case 2:return A.h(null,w)}})
return A.i($async$aaU,w)},
atj(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$atj=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.ZB(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$atj,w)},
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
B.af0.prototype={
a9(){return"_DocShareEntry."+this.b}}
B.a0E.prototype={
R(){return new B.aDl()},
gd6(){return this.c}}
B.aDl.prototype={
Y(){this.a5()
this.ahw()},
ahw(){var x=0,w=A.j(y.H),v=this,u,t
var $async$ahw=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b43(u.e,u.c),$async$ahw)
case 2:t=e
if(v.c!=null)v.l(new B.dj7(v,t))
return A.h(null,w)}})
return A.i($async$ahw,w)},
SB(){var x=0,w=A.j(y.H),v,u=this,t
var $async$SB=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.asO(t.e,t.c,!1),$async$SB)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.M(y.q).f.T(D.fJB)
x=1
break}x=4
return A.b(B.a9E(u.a.c,"individual"),$async$SB)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a6(t,!1).a97(A.e2(new B.dj4(u),!1,null,y.H)),$async$SB)
case 5:case 1:return A.h(v,w)}})
return A.i($async$SB,w)},
L9(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$L9=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fP6(o),$async$L9)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a9I(o.e,r,s,q),$async$L9)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.M(y.q).f.T(D.fGA)
x=1
break}x=5
return A.b(B.a9E(u.a.c,"member"),$async$L9)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a6(o,!1).a97(A.e2(new B.dj6(u),!1,null,y.H)),$async$L9)
case 6:case 1:return A.h(v,w)}})
return A.i($async$L9,w)},
zu(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$zu=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a9D(t.e,o,t.f,t.r,t.w,s),$async$zu)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a9E(u.a.c,"org_owner"),$async$zu)
case 4:x=5
return A.b(B.asT(u.a.c),$async$zu)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fPB(o),$async$zu)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a9G(s,t,o,q.c),$async$zu)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.M(y.q).f.T(D.fGw)
x=1
break}x=10
return A.b(B.asT(u.a.c),$async$zu)
case 10:o=u.c
if(o==null){x=1
break}o.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a6(o,!1).a97(A.e2(new B.dj5(u),!1,null,y.H)),$async$zu)
case 11:case 1:return A.h(v,w)}})
return A.i($async$zu,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.R(d).ax.a===C.I,q=r?C.o_:C.nk,p=B.hpF(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.dM,y.m).w
w=A.o(28)
v=A.a([new A.ac(0,C.G,C.aB.j(0.35),C.fy,24)],y.V)
u=y.p
v=A.q(s,A.w(A.a([A.q(s,D.h39,C.f,s,s,new A.p(C.c.j(0.2),s,s,A.o(20),s,s,C.m),s,s,s,s,C.hj,s,s,s),C.aA,D.hnH,C.T,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.l(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.i,0,C.p),C.f,s,s,new A.p(s,s,s,w,v,D.cgA,C.m),s,s,s,s,C.eA,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lY(new B.dj9(),s),C.N,v,C.ee,A.c(w,s,s,s,s,s,s,A.l(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.aj,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.l(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.af)
if(!t.a.x)C.d.u(w,A.a([new B.afu(C.fa,C.aH8,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcoG(),s),C.af],u))
w.push(new B.afu(C.qf,C.a74,"Team Member","Sign in with your organization access code + password",t.gcpB(),s))
w.push(C.af)
w.push(new B.afu(C.asQ,C.a8O,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcp5(),s))
return A.c5(s,q,A.bl(!0,A.cb(A.w(w,C.al,s,C.e,C.i,0,C.p),C.t,s,C.y,s,s,new A.Q(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.ag,!0,!1),s,!1,!1,s,s)}}
B.afu.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.R(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.o(22)
q=A.o(22)
x=t.d
w=A.K(C.d.gH(x).j(0.35),C.r,1)
v=A.o(16)
u=y.p
return A.aE(!1,C.a3,!0,s,A.aN(!1,r,!0,A.eL(A.A(A.a([A.q(s,A.V(t.c,C.c,s,s,s,30),C.f,s,s,new A.p(s,s,s,v,s,new A.a7(C.a5,C.a9,C.w,x,s,s),C.m),s,56,s,s,s,s,s,56),C.eD,A.E(A.w(A.a([A.c(t.e,s,s,s,s,s,s,C.lT,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.l(s,s,A.R(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.i,0,C.p),1),A.V(C.A7,C.d.gH(x).j(0.7),s,s,s,16)],u),C.l,s,C.e,C.i,0,s,s),s,new A.p(p,s,w,q,s,s,C.m),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.ai)}}
B.aG3.prototype={}
B.aJk.prototype={}
B.jY.prototype={
n5(d){var x=this.b,w=C.a.oy(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aW(x,w+1).toLowerCase())},
gau_(){var x=this.d
if(x<1024)return""+x+" B"
if(x<1048576)return C.h.a2(x/1024,1)+" KB"
if(x<1073741824)return C.h.a2(x/1048576,1)+" MB"
return C.h.a2(x/1073741824,2)+" GB"},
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
bjj(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jY(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cV2(d){return this.bjj(null,d)},
aJ3(d){return this.bjj(d,null)}}
B.X8.prototype={
R(){return new B.aHs(new A.cB(null,y.A))},
gd6(){return this.c}}
B.aHs.prototype={
Y(){this.a5()
this.ahx()},
ahx(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahx=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.CO(u.a.c),$async$ahx)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.e6f(u,t))
case 1:return A.h(v,w)}})
return A.i($async$ahx,w)},
ahy(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$ahy=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.fT(new A.fG(s)),$async$ahy)
case 3:t=u.c
if(t!=null)t.M(y.q).f.T(D.fKw)
case 1:return A.h(v,w)}})
return A.i($async$ahy,w)},
a1t(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a1t=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.arP(s.d,4),$async$a1t)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rL(r,"ngmy_my_code_"+m+".png"),$async$a1t)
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
return A.i($async$a1t,w)},
alA(){var x=0,w=A.j(y.H),v,u=this,t
var $async$alA=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.acN("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$alA)
case 3:case 1:return A.h(v,w)}})
return A.i($async$alA,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.R(d).ax.a===C.I,n=o?C.o_:C.nk,m=o?C.c:C.a_,l=A.eS(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.l(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.l7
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
w=A.q(p,A.w(A.a([t,C.N,A.c(s,p,p,p,p,p,p,A.l(p,p,m,p,p,p,p,p,p,p,L.AN,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.aj,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.l(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.l,p,C.e,C.i,0,C.p),C.f,p,p,new A.p(p,p,u,v,p,new A.a7(C.a5,C.a9,C.w,w,p,p),C.m),p,p,p,p,P.apg,p,p,1/0)
v=A.o(20)
u=A.a([new A.ac(0,C.G,C.aB.j(0.2),C.dw,24)],y.V)
s=q.e
s.toString
r=A.cb(A.w(A.a([x,C.nC,w,C.lr,new A.dU(A.q(p,A.qB(p,p,!1,B.ido(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.p(C.c,p,p,v,u,p,C.m),p,p,p,p,C.bR,p,p,p),q.d),C.af,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.l(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lr,A.A(A.a([A.E(A.eo(I.Ei,p,C.XV,q.gcgz(),p),1),C.ar,A.E(A.di(C.AC,p,C.aeg,q.gcgA(),A.bp(C.aB,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.l,p,C.e,C.i,0,p,p),C.T,new A.a4(1/0,p,A.eo(N.a5S,p,D.hj5,q.gcEX(),p),p)],r),C.l,p,C.e,C.i,0,C.p),C.t,p,C.y,p,p,Z.apS,p,p,C.ah)
x=r}return A.c5(l,n,x,p,!1,!1,p,p)}}
B.Xc.prototype={
R(){return new B.aHv(new A.au(C.aw,$.ay()),A.jK(!0,null,!0,!0,null,null,!1))}}
B.aHv.prototype={
Y(){var x,w
this.a5()
x=this.a.e
w=B.JZ(x==null?"":x)
if(w!=null)this.d.sb1(0,w)},
t(){var x=this.d
x.W$=$.ay()
x.V$=0
this.e.t()
this.a4()},
a1u(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a1u=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.JZ(u.d.a.a)
if(t==null){u.l(new B.e7o(u))
x=1
break}u.l(new B.e7p(u))
s=u.a
r=s.c
x=3
return A.b(B.a9C(s.d,new B.e7q(u),t,r),$async$a1u)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.e7r(u))
if(q){s=u.c
s.toString
A.a6(s,!1).N(!0)}case 1:return A.h(v,w)}})
return A.i($async$a1u,w)},
a51(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a51=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ch(r.a.d)){x=1
break}r.l(new B.e7s(r))
u=4
q=J.eF(r.a.d)
x=7
return A.b(B.tj(r.a.c,q),$async$a51)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.e7t(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.ab(r.a.d)>1?"NGMY Doc Share ("+J.ab(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.akF(p,m,l,j,k),$async$a51)
case 8:o=e
if(r.c!=null)r.l(new B.e7u(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ad(h)
if(r.c!=null)r.l(new B.e7v(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.e7w(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a51,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.R(d).ax.a===C.I,i=j?D.al9:D.aiA,h=j?D.an_:C.c,g=j?C.aT:C.a_,f=j?C.bQ:C.ao,e=j?D.ak7:C.bo
i=[i,e,h,g,f,j?C.fC:C.bW]
x=A.R(d).ax.a===C.I
w=J.ab(l.a.d)
h=i[0]
g=i[3]
g=A.eS(k,k,k,!0,!0,h,k,1,k,k,0,!1,k,!1,g,k,k,k,!0,k,k,k,C.L,k,A.c("Send to their Code",k,k,k,k,k,k,A.l(k,k,g,k,k,k,k,k,k,k,k,k,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,k,k,1,k,!0)
f=i[5]
e=y.O
f=A.ao(k,new A.dj(!0,A.q(k,k,C.f,k,k,new A.p(k,k,k,k,k,new A.bX(C.z,0.5,C.w,k,0,A.a([f.j(x?0.18:0.12),i[5].j(0)],e),k,k),C.a6),k,200,k,k,k,k,k,200),k),k,k,k,-50,-70,k)
v=A.ao(80,new A.dj(!0,A.q(k,k,C.f,k,k,new A.p(k,k,k,k,k,new A.bX(C.z,0.5,C.w,k,0,A.a([C.aB.j(x?0.12:0.08),C.aB.j(0)],e),k,k),C.a6),k,170,k,k,k,k,k,170),k),k,k,-60,k,k,k)
u=i[2]
t=A.o(22)
s=A.K(i[1],C.r,1)
r=y.p
t=A.q(k,A.A(A.a([A.q(k,D.c3o,C.f,k,k,new A.p(k,k,k,A.o(16),k,new A.a7(C.ax,C.aD,C.w,A.a([i[5].j(0.85),C.aB],e),k,k),C.m),k,52,k,k,k,k,k,52),C.eD,A.E(A.w(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.l(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.i,0,C.p),1)],r),C.l,k,C.e,C.i,0,k,k),C.f,k,k,new A.p(u,k,s,t,k,k,C.m),k,k,k,k,C.f8,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.C,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.l(k,k,i[3],k,k,k,k,k,k,k,L.AN,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.vl(A.ag("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.boz()],y.E)
p=A.l(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aP(k,C.M,u==null,k,!0,C.t,k,A.aQ(),l.d,k,k,k,k,k,2,A.bB(k,k,k,C.PS,k,k,"",k,!0,new A.b6(4,A.o(18),new A.ax(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b6(4,A.o(18),new A.ax(C.aB,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.e7x(l),k,!1,k,k,!1,k,!0,k,C.ad,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.mV,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.C,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.o(18)
n=A.K(i[1],C.r,1)
m=J.Er(l.a.d,4)
m=A.B(new A.O(m,new B.e7y(x,new A.aKD(i)),m.$ti.k("O<aj.E,x>")),y.c7)
if(J.ab(l.a.d)>4)m.push(new A.C(C.kR,A.c("+ "+(J.ab(l.a.d)-4)+" more",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.bx,s,C.N,e,C.N,q,C.dg,p,C.N,A.q(k,A.w(m,C.l,k,C.e,C.i,0,C.p),C.f,k,k,new A.p(o,k,n,u,k,k,C.m),k,k,k,k,C.en,k,k,k)],r)
if(l.r!=null){u=C.aB.j(x?0.16:0.1)
t=A.o(14)
s=A.K(C.aB.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fF2)
else q.push(A.V(C.kU,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.l(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aN,A.cY(k,A.A(q,C.l,k,C.e,C.i,0,k,k),k,k,C.b0,new A.p(u,k,s,t,k,k,C.m),C.iw,k,k,k,k,C.f3,k,k,k)],r))}e=A.E(A.cb(A.w(e,C.al,k,C.e,C.i,0,C.p),C.t,k,C.y,k,k,D.bLm,k,k,C.ah),1)
u=l.f?k:l.gcEY()
t=i[3]
s=i[1]
q=A.o(16)
s=A.eo(N.a5S,k,D.hkc,u,A.dm(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cq,k,new A.ba(q,C.a1),new A.ax(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.l(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcgB()
t=A.bp(C.aB,k,k,0,C.c,k,C.o8,k,new A.ba(A.o(16),C.a1),k,k,k)
return A.c5(g,h,new A.am(C.a0,k,C.ac,C.t,A.a([f,v,A.bl(!0,A.l7(new B.e7z(),A.w(A.a([e,new A.C(D.bKQ,A.w(A.a([s,C.N,i,C.af,A.bI(l.f?C.uC:D.hiq,k,u,t)],r),C.al,k,C.e,C.i,0,C.p),k)],r),C.l,k,C.e,C.i,0,C.p),C.cn,C.a25,k,k,new A.bq(0,1,y.X),y.i),!0,!1,C.ag,!0,!0)],r),k),k,!1,!1,k,k)}}
B.boz.prototype={
py(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.fa(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.ag("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.ag("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bd(v,A.hq(C.bC,v.length),C.aP)}}
B.X9.prototype={
R(){return new B.aHt()}}
B.aHt.prototype={
Y(){var x,w,v,u=this
u.a5()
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
w.a4()},
ahz(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$ahz=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.e6g(r))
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
return A.b(B.a9H(p,m,n,o,C.a.i(l).length===0?null:l),$async$ahz)
case 6:q=e
p=r.c
if(p==null){s=[1]
x=4
break}if(!q){p.M(y.q).f.T(D.fK7)
s=[1]
x=4
break}p.M(y.q).f.T(D.fIJ)
p=r.c
p.toString
A.a6(p,!1).N(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.e6h(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ahz,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.R(d).ax.a===C.I?C.o_:C.nk,q=A.eS(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.haG,s,s,s,1,s,!0),p=A.q(s,D.bCN,C.f,s,s,new A.p(s,s,s,A.o(22),s,E.Jg,C.m),s,s,s,s,C.ad,s,s,s),o=t.d
o===$&&A.d()
o=A.aP(s,C.M,!1,s,!0,C.t,s,A.aQ(),o,s,s,s,s,s,2,D.caU,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aP(s,C.M,!1,s,!0,C.t,s,A.aQ(),x,s,s,s,s,s,2,D.caP,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aP(s,C.M,!1,s,!0,C.t,s,A.aQ(),w,s,s,s,s,s,2,D.cb4,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ad,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.an,s,s,s,s)
v=t.r?s:t.gcgC()
u=A.bp(C.aB,s,s,s,s,C.hw,s,s,s,s,s,s)
return A.c5(q,r,A.cb(A.w(A.a([p,C.dg,o,C.af,x,C.af,w,C.nC,A.bI(t.r?C.uC:C.b0A,s,v,u)],y.p),C.al,s,C.e,C.i,0,C.p),C.t,s,C.y,s,s,C.ad,s,s,C.ah),s,!1,!1,s,s)}}
B.aeI.prototype={}
B.bBF.prototype={
a7O(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a7O=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.cd(r.a9x()))
x=3
return A.b(B.Te(t,s),$async$a7O)
case 3:if(!e){$.an.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a7O,w)},
gd6(){return this.a}}
B.P7.prototype={
a9(){return"NgmyDocShareQrMode."+this.b}}
B.a0D.prototype={
R(){return new B.aDk(new A.au(C.aw,$.ay()),A.jK(!0,null,!0,!0,null,null,!1))}}
B.aDk.prototype={
Y(){this.a5()
$.aS.ry$.push(new B.dj3(this))},
t(){var x=this.d
x.W$=$.ay()
x.V$=0
this.e.t()
this.a4()},
cgI(){var x,w=this.c
w.toString
x=C.a.i(this.d.a.a)
A.a6(w,!1).N(x)
return null},
C(d){var x=this,w=null,v=B.a3S(d),u=x.a.c,t=u?C.j1:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.o_:v.a[0],p=A.o(24),o=A.K(C.aB.j(0.35),C.r,1),n=y.V,m=A.a([new A.ac(0,C.G,C.aB.j(u?0.25:0.12),C.fy,32)],n),l=A.q(w,Y.avE,C.f,w,w,new A.p(w,w,w,A.o(18),A.a([new A.ac(0,C.G,C.aB.j(0.4),C.cC,16)],n),C.aww,C.m),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.l(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.l(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.l(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.C,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.vl(A.ag("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.bBg()],y.E),g=A.l(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.O,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aP(!1,C.M,!1,w,!0,C.t,w,A.aQ(),x.d,w,w,w,w,w,2,A.bB(w,w,w,C.Dt,w,w,"",w,!0,new A.b6(4,A.o(16),new A.ax(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b6(4,A.o(16),D.bac),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.dj1(x),w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.mV,w,w,w,w)
f=f[1]
h=y.p
return A.eG(w,C.L,new A.cO(T.Nq,new A.bQ(new A.p(t,w,o,p,m,w,C.m),C.bn,new A.C(C.xk,A.w(A.a([l,C.aN,k,C.N,j,C.ee,i,C.ee,A.A(A.a([A.E(A.dW(C.oC,new B.dj2(d),A.dm(w,w,w,w,w,w,w,w,w,s,w,w,C.cq,w,new A.ba(A.o(14),C.a1),new A.ax(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bQ(new A.p(w,w,w,A.o(14),A.a([new A.ac(0,C.G,C.aB.j(0.35),C.cO,12)],n),M.S4,C.m),C.bn,A.aE(!1,C.a3,!0,w,A.aN(!1,A.o(14),!0,D.eMo,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcgH(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.ai),w),2)],h),C.l,w,C.e,C.i,0,w,w)],h),C.l,w,C.e,C.P,0,C.p),w),w),w),w,w,w,C.Q_,w,C.db,w,w,w)}}
B.bBg.prototype={
py(d,e){return e.aoO(e.a.toUpperCase())}}
B.Xa.prototype={
R(){return new B.aHu(A.a([],y.r),A.aT(y.N))},
gd6(){return this.c}}
B.aHu.prototype={
Y(){var x=this
x.a5()
x.uX()
x.w=A.d5(C.jZ,new B.e7m(x))},
t(){var x=this.w
if(x!=null)x.a3(0)
B.Xj()
this.a4()},
a3Q(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a3Q=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P6(u.a.c),$async$a3Q)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.BK(u.a.c),$async$a3Q)
case 4:u.l(new s.e6K(u,e))
u.iE("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a3Q,w)},
uX(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uX=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.P6(u.a.c),$async$uX)
case 3:t=e
x=4
return A.b(B.BK(u.a.c),$async$uX)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.e6L(u,s))
if(t>0)u.iE("Received "+A.v(t)+" file(s) via My Code.")
u.PC(u.d)
B.CO(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uX,w)},
PC(d){return this.bKu(d)},
bKu(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$PC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.length,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.w
x=C.a.i(q==null?"":q).length===0?6:7
break
case 6:x=8
return A.b(B.a9M(r,u.a.c),$async$PC)
case 8:p=f
if(u.c==null){x=1
break}new B.e6j(u,r,p).$0()
u.c.eA()
case 7:if(!(C.a.X(r.c,"video/")||r.n5(D.nw))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.Xh(r,u.a.c),$async$PC)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.I)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.BK(u.a.c),$async$PC)
case 12:u.l(new o.e6k(u,f))
case 1:return A.h(v,w)}})
return A.i($async$PC,w)},
Q1(d){return this.bR1(d)},
bR1(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Q1=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=d.w
r=C.a.i(s==null?"":s)
x=r.length===0?3:4
break
case 3:x=5
return A.b(B.a9M(d,u.a.c),$async$Q1)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.e6p(u,d,t))
x=6
return A.b(A.fT(new A.fG(t)),$async$Q1)
case 6:u.iE("Code "+t+" copied")
x=1
break
case 4:x=7
return A.b(A.fT(new A.fG(r.toUpperCase())),$async$Q1)
case 7:u.iE("Code "+r.toUpperCase()+" copied")
case 1:return A.h(v,w)}})
return A.i($async$Q1,w)},
iE(d){var x=null,w=this.c
if(w==null)return
w.M(y.q).f.T(A.b3(x,x,x,x,x,C.t,x,A.c(d,x,x,x,x,x,x,x,x,x,x),x,C.Z,x,x,x,x,x,x,x,x,x,x))},
uY(d,e){return this.cQe(d,e)},
cQe(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uY=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.e7a(r,e))
u=3
x=6
return A.b(d.$0(),$async$uY)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.e7b(r))
$.eP.mZ()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uY,w)},
gb02(){var x=this.a
return x.f||x.r||x.w},
JU(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$JU=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gb02()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.ciM(s,n,r,q,o,t),$async$JU)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iE("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.h2I(o,u.a.c),$async$JU)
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
return A.b(B.Ek(s,o,r,q,n,t),$async$JU)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JU,w)},
a2Q(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a2Q=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.asT(u.a.c),$async$a2Q)
case 3:p=e
if(u.c==null){x=1
break}if(p==null){u.iE("No organization portal found.")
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
return A.b(A.a6(t,!1).c7(A.e2(new B.e6H(u,r,q),!1,null,y.H)),$async$a2Q)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a2Q,w)},
a40(d){return this.cyh(d)},
cyg(){return this.a40(1)},
cyh(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a40=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gb02()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.asQ(u.a.c),$async$a40)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a40,w)},
afh(d,e,f){return this.c7a(d,e,f)},
c7a(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$afh=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iE(e)
x=1
break}x=3
return A.b(u.uY(new B.e6E(u,d,null,e,f),"Uploading\u2026"),$async$afh)
case 3:case 1:return A.h(v,w)}})
return A.i($async$afh,w)},
bKD(){B.hY0(!1,new B.e6n(this))
return},
cDs(){this.l(new B.e6P(this))},
aDp(){var x=0,w=A.j(y.H),v=this
var $async$aDp=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bKD()
return A.h(null,w)}})
return A.i($async$aDp,w)},
afd(){var x=0,w=A.j(y.H),v=this
var $async$afd=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uY(new B.e6t(v),"Importing\u2026"),$async$afd)
case 2:return A.h(null,w)}})
return A.i($async$afd,w)},
UE(d){return this.cPv(d)},
cPv(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$UE=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.X(t,"video/")||d.n5(D.nw)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a6(t,!1).c7(A.e2(new B.e77(u,d),!1,null,y.H)),$async$UE)
case 5:x=1
break
case 4:x=C.a.X(t,"image/")||d.n5(D.U9)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a6(t,!1).c7(A.e2(new B.e78(u,d),!1,null,y.H)),$async$UE)
case 8:x=1
break
case 7:x=u.c7T(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a6(t,!1).c7(A.e2(new B.e79(u,d),!1,null,y.H)),$async$UE)
case 11:x=1
break
case 10:u.iE("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$UE,w)},
c7T(d){var x,w
if(C.a.X(d.c,"audio/"))return!0
x=d.b
w=C.a.oy(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.d_G,C.a.aW(x,w+1).toLowerCase())},
aje(d){return this.coK(d)},
coK(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$aje=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.X(d.c,"video/")||d.n5(D.nw)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a6(t,!1).c7(A.e2(new B.e6F(u,d),!1,null,y.H)),$async$aje)
case 5:x=1
break
case 4:u.l(new B.e6G(u,d))
case 1:return A.h(v,w)}})
return A.i($async$aje,w)},
TY(d){return this.cGs(d)},
cGs(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$TY=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.length===0){u.iE("Nothing selected to share.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.q2(t,s.c,s.f),$async$TY)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.uY(new B.e70(u,d),"Preparing QR\u2026"),$async$TY)
case 4:case 1:return A.h(v,w)}})
return A.i($async$TY,w)},
am_(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$am_=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.e71(),A.T(t).k("O<1,n>")).fL(0)}t=u.d
s=A.T(t).k("X<1>")
r=A.B(new A.X(t,new B.e72(q),s),s.k("L.E"))
if(r.length===0){u.iE("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.TY(r),$async$am_)
case 3:case 1:return A.h(v,w)}})
return A.i($async$am_,w)},
alT(d){return this.cG_(d)},
cG_(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$alT=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3S(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.e6V(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$alT)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.UE(d)
break
case"qr":u.TY(A.a([d],y.r))
break
case"send_my_code":u.cpq(A.a([d],y.r))
break
case"save":u.alf(d)
break
case"delete":u.KP(d)
break}case 1:return A.h(v,w)}})
return A.i($async$alT,w)},
a_8(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a_8=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.e6q(),A.T(t).k("O<1,n>")).fL(0)}t=u.d
s=A.T(t).k("X<1>")
r=A.B(new A.X(t,new B.e6r(q),s),s.k("L.E"))
if(r.length===0){u.iE("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.q2(t,s.c,s.f),$async$a_8)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uY(new B.e6s(u,r),"Preparing file\u2026"),$async$a_8)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a_8,w)},
akn(d){return this.cwy(d)},
cwy(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$akn=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hZ4(d,!1),$async$akn)
case 3:s=f
r=s==null
q=B.a9J(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iE("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$akn,w)},
ajk(){var x=0,w=A.j(y.H),v=this,u
var $async$ajk=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.hbD(u,v.a.c),$async$ajk)
case 2:return A.h(null,w)}})
return A.i($async$ajk,w)},
bKC(){B.hY0(!1,new B.e6m(this,null))
return},
L8(d,e){return this.cpr(d,e)},
b6T(d){return this.L8(null,d)},
cpq(d){return this.L8(d,null)},
cpr(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$L8=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.T(p).k("X<1>")
k=A.B(new A.X(p,new B.e6I(s),o),o.k("L.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.yb.cq().arE(!0,C.a3X,!1),$async$L8)
case 10:r=g
if(r==null||J.ch(r.a)){x=1
break}x=11
return A.b(s.uY(new B.e6J(l,s,r),"Preparing\u2026"),$async$L8)
case 11:u=2
x=9
break
case 7:u=6
j=t.pop()
q=A.ad(j)
$.an.$1("[doc share send my code pick] "+A.v(q))
s.iE("Could not open file picker. Try again.")
x=1
break
x=9
break
case 6:x=2
break
case 9:l=l.a
if(l.length===0){s.iE("No files selected.")
x=1
break}x=4
break
case 5:l=p
case 4:p=s.c
p.toString
x=12
return A.b(B.bK5(p,l,e,s.a.c),$async$L8)
case 12:m=g
if(s.c==null){x=1
break}if(m)s.iE("Document sent to their Doc Share.")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$L8,w)},
Ka(d){return this.c6Y(d)},
c6Y(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$Ka=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=C.a.i(d)
q=r.toUpperCase()
x=C.a.X(q,"NGMYDOCRCV|")||C.a.X(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.idn(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b6T(t),$async$Ka)
case 8:x=6
break
case 7:u.iE("Invalid My Code QR.")
case 6:x=1
break
case 4:s=A.ag("^\\d{6}$",!0,!1,!1,!1)
if(s.b.test(r)){u.iE("NGMY Transfer is no longer available. Use My Code or Share via QR.")
x=1
break}x=C.a.X(d,"NGMYDOCSYNC3|")||C.a.X(d,"NGMYDOCSYNC3|z|")?9:10
break
case 9:x=11
return A.b(u.uY(new B.e6C(u,d),"Receiving video\u2026"),$async$Ka)
case 11:x=1
break
case 10:x=12
return A.b(u.uY(new B.e6D(u,d),"Receiving\u2026"),$async$Ka)
case 12:case 1:return A.h(v,w)}})
return A.i($async$Ka,w)},
FR(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$FR=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.Ee()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.akn(t),$async$FR)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.Ka(s),$async$FR)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a6(t,!1).c7(A.e2(new B.e6N(u),!1,null,y.N)),$async$FR)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uX(),$async$FR)
case 10:x=1
break
case 9:x=11
return A.b(u.Ka(C.a.i(r)),$async$FR)
case 11:case 1:return A.h(v,w)}})
return A.i($async$FR,w)},
alf(d){return this.cBW(d)},
cBW(d){var x=0,w=A.j(y.H),v=this
var $async$alf=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uY(new B.e6M(v,d),"Saving\u2026"),$async$alf)
case 2:return A.h(null,w)}})
return A.i($async$alf,w)},
KP(d){return this.bTr(d)},
bTr(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$KP=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.lJ(s,"Cancel","Delete",d.b+"\n\nRemoves it from this device and clears any shared cloud copy.","Delete this file?"),$async$KP)
case 3:if(!f){x=1
break}s=d.x
t=C.a.i(s==null?"":s)
x=t.length!==0?4:5
break
case 4:x=6
return A.b(B.ciP(t),$async$KP)
case 6:case 5:s=d.a
x=7
return A.b(B.FY(u.a.c,s),$async$KP)
case 7:u.r.U(0,s)
x=8
return A.b(u.uX(),$async$KP)
case 8:case 1:return A.h(v,w)}})
return A.i($async$KP,w)},
am5(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$am5=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3S(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.e76(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$am5)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ajk()
break
case"import":u.afd()
break}case 1:return A.h(v,w)}})
return A.i($async$am5,w)},
cgF(d){var x=d.c
if(C.a.X(x,"video/")||d.n5(D.nw))return C.rG
if(C.a.X(x,"image/")||d.n5(D.U9))return C.vF
if(C.a.q(x,"pdf"))return S.IW
return D.ate},
C(d){var x,w,v=this,u=null,t=B.a3S(d),s=t.a,r=s[0],q=s[3],p=A.aI(u,u,u,u,C.J8,u,u,u,new B.e7h(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aI(u,u,u,u,D.c40,u,u,u,v.e?u:v.gcp6(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcDr()
n.push(A.aI(u,u,u,u,A.V(v.r.a===x?D.bYW:E.atE,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aI(u,u,u,u,C.a5P,u,u,u,v.e?u:v.gcgG(),u,u,u,u,"Scan QR",u))
n.push(A.aI(u,u,u,u,C.pe,u,u,u,v.e?u:v.gb7Z(),u,u,u,u,"Upload files",u))
n.push(A.aI(u,u,u,u,D.c5Q,u,u,u,v.e?u:new B.e7i(v),u,u,u,u,"More options",u))
q=A.eS(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lY(new B.e7j(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.dj(!0,A.q(u,u,C.f,u,u,new A.p(u,u,u,u,u,new A.bX(C.z,0.5,C.w,u,0,A.a([p.j(A.R(d).ax.a===C.I?0.18:0.12),s[5].j(0)],n),u,u),C.a6),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.dj(!0,A.q(u,u,C.f,u,u,new A.p(u,u,u,u,u,new A.bX(C.z,0.5,C.w,u,0,A.a([C.aB.j(A.R(d).ax.a===C.I?0.12:0.08),C.aB.j(0)],n),u,u),C.a6),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.jM(s[1].j(0.5),u,C.aB,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aDh(C.jJ,s,!0,t,w?u:v.gcGt(),u),1)
x.push(new A.C(C.ape,A.l7(new B.e7k(),A.A(A.a([s,C.ar,A.E(new B.aDh(C.u_,"Export",!1,t,w?u:v.gbXk(),u),1)],o),C.l,u,C.e,C.i,0,u,u),C.cn,C.iS,u,u,new A.bq(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.bj1(t,v.e?u:v.gb7Z(),u)
else s=A.kv(!0,u,u,new B.e7l(v,t),s,u,D.bJo,u,u,!1,!1)
x.push(A.E(s,1))
return A.c5(q,r,new A.am(C.a0,u,C.ac,C.t,A.a([p,n,A.w(x,C.l,u,C.e,C.i,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aDh.prototype={
C(d){var x,w,v,u=this,t=null,s=A.o(16)
if(u.e){x=A.bp(C.aB,t,t,0,C.c,t,C.tS,t,new A.ba(s,C.a1),t,t,t)
return A.di(A.V(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cg,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dm(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.tS,t,new A.ba(s,C.a1),new A.ax(v,1,C.r,-1),t,t,t,t)
return A.eo(A.V(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fl,t,t,t),u.r,v)}}
B.bj1.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.aB.j(0.16)],y.O),t=A.K(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.l7(new B.dj_(),new A.C(E.a33,A.w(A.a([A.l7(new B.dj0(),A.q(x,A.V(C.Ad,v[5],x,x,x,36),C.f,x,x,new A.p(x,x,t,x,x,new A.a7(C.ax,C.aD,C.w,u,x,x),C.a6),x,88,x,x,x,x,x,88),C.ej,C.hC,x,x,new A.bq(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.l(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.T,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.l(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.di(C.pe,x,D.ho0,this.d,A.bp(C.aB,x,x,x,C.c,x,C.PY,x,new A.ba(A.o(16),C.a1),x,x,x))],y.p),C.l,x,C.e,C.P,0,C.p),x),C.cn,C.Dd,x,x,new A.bq(0,1,w),s),x,x,x)}}
B.af1.prototype={
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d,h=i.w,g=C.a.i(h==null?"":h).toUpperCase()
h=A.dy(0,0,0,380+C.n.D(k.c*45,0,360),0,0)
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
if(!o||i.n5(D.nw))p=D.dEB
else{p=C.a.X(p,"image/")||i.n5(D.U9)
n=y.O
p=p?A.a([C.cZ,C.aB],n):A.a([C.aO.j(0.85),C.aB.j(0.7)],n)}p=A.q(j,A.V(k.w,C.c,j,j,j,22),C.f,j,j,new A.p(j,j,j,q,j,new A.a7(C.ax,C.aD,C.w,p,j,j),C.m),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.l(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.gau_()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n5(D.nw))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bd,A.E(A.w(A.a([q,C.at,A.c(C.d.aL(n," \xb7 "),j,2,C.a2,j,j,j,A.l(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.i,0,C.p),1)],l)
if(m)l.push(A.aI(j,j,j,j,A.V(C.h7,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cp))
if(!(!o||i.n5(D.nw)))l.push(A.hns(C.aB,!1,j,j,j,!1,j,j,new B.djm(k),j,j,new A.ba(A.o(5),C.a1),j,j,!1,u))
x=A.V(C.pa,x[4],j,j,j,j)
l.push(A.aI(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cp))
return A.l7(new B.djn(),new A.C(C.dZ,A.aE(!1,C.a3,!0,j,A.aN(!1,r,!0,new A.C(C.a2v,A.A(l,C.l,j,C.e,C.i,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.ba(v,new A.ax(t,s,C.r,-1)),j,j,C.ai),j),C.cn,h,new A.b9("docshare_row_"+i.a,y.aw),j,new A.bq(0,1,y.X),y.i)}}
B.a0F.prototype={
R(){return new B.aDm()},
gd6(){return this.c}}
B.aDm.prototype={
Y(){this.a5()
this.zj()},
t(){B.idC(this.e)
this.a4()},
zj(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$zj=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p={}
o=s.a
x=7
return A.b(B.tj(o.c,o.d),$async$zj)
case 7:r=e
if(s.c==null){x=1
break}p.a=null
if(r!=null&&!C.aI.gau(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.idF(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.idE(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.djj(s))
x=1
break}s.l(new B.djk(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ad(l)
if(s.c==null){x=1
break}s.l(new B.djl(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$zj,w)},
a50(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a50=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.d
x=q==null?3:4
break
case 3:t=u.a
x=5
return A.b(B.tj(t.c,t.d),$async$a50)
case 5:q=e
case 4:if(q==null||q.length===0){t=u.c
if(t==null){x=1
break}t.M(y.q).f.T(D.fH6)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.akF(q,s,t.length===0?"image/jpeg":t,null,s),$async$a50)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a50,w)},
c6R(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.ku(u,C.z,v,new B.djh(w,t),C.hE,C.dE,!0,v,v,v,v)
else if(t!=null&&!C.aI.gau(t))x=A.hb(t,C.z,v,new B.dji(w),C.hE,C.dE,!0,v,!1,v,v)
else return C.bL
return A.u9(C.ag,x,!0,4,0.5,!0,!0,v)},
C(d){var x,w,v=this,u=null,t=B.a3S(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.l(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aI(u,u,u,u,C.Ek,u,u,u,v.gbbP(),u,u,u,u,"Share / save",u))
r=A.eS(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.GJ
else{q=v.r
if(q!=null)t=new A.C(C.eA,A.c(q,u,u,u,u,u,u,A.l(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c2(w,".heic")||C.a.c2(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eA,A.w(A.a([A.c(q,u,u,u,u,u,u,A.l(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aN,A.di(C.Ek,u,D.h5F,v.gbbP(),A.bp(C.aB,u,u,u,u,u,u,u,u,u,u,u))],p),C.l,u,C.e,C.P,0,C.p),u)
t=p}else t=v.c6R()}return A.c5(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a0C.prototype={
R(){return new B.aDj(A.a5T(),C.bG,C.bG)},
gd6(){return this.c}}
B.aDj.prototype={
Y(){var x,w,v=this
v.a5()
x=v.d
w=x.CW
new A.fL(w,A.a3(w).k("fL<1>")).iQ(new B.diX(v))
x.gd3j().iQ(new B.diY(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fL(x,A.a3(x).k("fL<1>"))}if(x==null)x=C.bgz
x.iQ(new B.diZ(v))
v.zj()},
zj(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$zj=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.tj(p.c,p.d),$async$zj)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.diQ(s))
x=1
break}x=8
return A.b(s.d.uf(0,new A.a68(r,s.a.d.c)),$async$zj)
case 8:if(s.c==null){x=1
break}s.l(new B.diR(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ad(n)
if(s.c==null){x=1
break}s.l(new B.diS(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$zj,w)},
a1v(){var x=0,w=A.j(y.H),v=this,u
var $async$a1v=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.hv(0),$async$a1v)
case 5:x=3
break
case 4:x=6
return A.b(u.iU(0),$async$a1v)
case 6:case 3:return A.h(null,w)}})
return A.i($async$a1v,w)},
aYT(d){var x=d.a
return C.a.b0(C.n.v(C.n.ao(x,6e7)%60),2,"0")+":"+C.a.b0(C.n.v(C.n.ao(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a4()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a3S(d),m=C.n.ao(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.eS(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.l(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.GJ
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.l(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.q(o,D.bZZ,C.f,o,o,new A.p(o,o,o,A.o(24),o,M.S4,C.m),o,88,o,o,o,o,o,88)
t=A.kU(C.aB,o,o,o,m,0,o,new B.diT(p),C.n.D(C.n.ao(p.w.a,1000),0,m))
x=A.c(p.aYT(p.w)+" / "+p.aYT(p.x),o,o,o,o,o,o,A.l(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.bp(C.aB,o,o,o,o,D.fDu,o,o,o,o,o,o)
r=p.f
q=A.V(r?K.vI:C.fV,o,o,o,o,o)
x=A.w(A.a([u,C.lr,t,x,C.dg,A.di(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcgJ(),s)],y.p),C.l,o,C.e,C.P,0,C.p)}}return A.c5(v,w,A.at(new A.C(C.q5,x,o),o,o,o),o,!1,!1,o,o)}}
B.RA.prototype={
R(){return new B.aDp()},
gd6(){return this.c}}
B.aDp.prototype={
Y(){this.a5()
this.RR()},
RR(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$RR=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hpG(o.c,o.d,new B.djA(s)),$async$RR)
case 7:r=e
if(r==null||r.length===0){s.l(new B.djB(s))
x=1
break}s.e=r
q=Q.iCc(r)
if(q==null){s.l(new B.djC(s))
x=1
break}s.d=q
q.aV(0,s.gb6G())
x=8
return A.b(q.j8(0).d3(0,C.o6),$async$RR)
case 8:if(s.c==null){x=1
break}s.l(new B.djD(s))
x=9
return A.b(q.qP(0),$async$RR)
case 9:q.uz(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ad(m)
if(s.c==null){x=1
break}s.l(new B.djE(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$RR,w)},
cnf(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.djF(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.EB(0,x.gb6G())
w=x.d
if(w!=null)w.t()
B.iN2(x.e)
x.a4()},
ahC(){var x=0,w=A.j(y.H),v=this,u,t
var $async$ahC=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b4b(u.c,u.d),$async$ahC)
case 2:t=e
u=v.c
if(u!=null)u.M(y.q).f.T(A.b3(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$ahC,w)},
C(d){var x,w,v,u=this,t=null,s=B.a3S(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.l(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.eS(A.a([A.aI(t,t,t,t,C.on,t,t,t,u.gcgD(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.is(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.GJ
else{q=u.r
if(q!=null)s=new A.C(C.eA,A.c(q,t,t,t,t,t,t,A.l(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.al2(q)
q=q.f
w=q?0:0.85
v=A.o(50)
s=new A.fD(x,new A.am(C.z,t,C.ac,C.t,A.a([new A.Bd(s,t),A.aA(t,A.xV(A.q(t,A.V(q?K.vI:C.fV,C.c,t,t,t,48),C.f,t,t,new A.p(C.bc,t,t,v,t,t,C.m),t,t,t,t,C.bR,t,t,t),C.b0,C.a3,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.djH(u),t,t,t,t,t,t,!1,C.a4)],o),t),t)}else s=C.bL}}return A.c5(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a0H.prototype={
R(){return new B.aDn(new A.cB(null,y.A))}}
B.aDn.prototype={
gcPU(){var x,w,v=this.a
if(v.e!==D.Vw)return null
x=C.a.i(v.c)
if(!C.a.X(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aW(x,13))
if(C.a.X(w,"WR"))return w
return null},
gcPt(){var x,w,v=this.a
if(v.e!==D.Be)return null
x=C.a.i(v.c)
if(!C.a.X(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aW(x,13))
if(C.a.X(w,"VT"))return w
return null},
Y(){var x,w,v=this
v.a5()
x=v.gcPU()
if(x!=null){v.T0(x)
v.e=A.d5(V.Df,new B.djw(v,x))}w=v.gcPt()
if(w!=null){v.T_(w)
v.f=A.d5(C.fg,new B.djx(v,w))}},
t(){var x=this.e
if(x!=null)x.a3(0)
x=this.f
if(x!=null)x.a3(0)
this.a4()},
T_(d){return this.cuK(d)},
cuK(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$T_=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.asY(d),$async$T_)
case 3:t=f
x=4
return A.b(B.cj7(d),$async$T_)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.djo(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$T_,w)},
T0(d){return this.cuL(d)},
cuL(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$T0=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.hcm(d),$async$T0)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bHR(t),$async$T0)
case 4:if(u.c==null){x=1
break}u.l(new B.djp(u))
u.c.M(y.q).f.T(D.aYe)
case 1:return A.h(v,w)}})
return A.i($async$T0,w)},
gccq(){switch(this.a.e.a){case 1:return"Share QR"
case 2:return"Instant restore"
case 0:return"Direct transfer"
case 3:return"Direct link"
case 4:return"Video share"}},
gcgE(){switch(this.a.e.a){case 1:return"Receiver scans once \u2014 files restore to their Doc Share library."
case 2:return"Receiver scans once \u2014 files restore instantly."
case 0:return"Keep this screen open until the other phone finishes. They scan with Doc Share \u2192 Scan QR."
case 3:return"Receiver scans this QR. Connection completes automatically when they accept."
case 4:return this.w?"Video is ready. Receiver scans with Doc Share \u2192 Scan QR.":"Uploading video to cloud\u2026 keep this screen open until ready."}},
a4K(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a4K=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(!A.Ee()){t=u.c
if(t!=null)t.M(y.q).f.T(D.fKh)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a6(t,!1).c7(A.e2(new B.djq(),!1,null,y.N)),$async$a4K)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bHR(s),$async$a4K)
case 4:t=u.c
if(t!=null)t.M(y.q).f.T(D.aYe)
case 1:return A.h(v,w)}})
return A.i($async$a4K,w)},
ad2(d){return this.bR2(d)},
bR2(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ad2=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.fT(new A.fG(C.d.aL(t,", "))),$async$ad2)
case 3:if(d.e!=null){t=d.M(y.q).f
t.T(A.b3(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$ad2,w)},
ahA(d){return this.bQL(d)},
bQL(d){var x=0,w=A.j(y.H),v=this
var $async$ahA=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.fT(new A.fG(v.a.c)),$async$ahA)
case 2:if(d.e!=null)d.M(y.q).f.T(D.fHA)
return A.h(null,w)}})
return A.i($async$ahA,w)},
a4E(d){return this.cBY(d)},
cBY(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a4E=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.arP(s.d,4),$async$a4E)
case 7:r=f
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rL(r,"ngmy_doc_share_qr.png"),$async$a4E)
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
return A.i($async$a4E,w)},
gb1j(){var x,w=this.a
if(w.e!==D.Ks)return null
x=C.a.i(w.c)
if(C.a.X(x,"N2|"))return C.a.i(C.a.aW(x,3))
if(C.a.X(x,"http://")||C.a.X(x,"https://"))return x
if(C.a.X(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aW(x,13))
return null},
ad_(d){return this.bQW(d)},
bQW(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ad_=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gb1j()
if(t==null){x=1
break}x=3
return A.b(A.fT(new A.fG(C.a.X(t,"http")?t:"N2|"+t)),$async$ad_)
case 3:if(d.e!=null)d.M(y.q).f.T(D.fJg)
case 1:return A.h(v,w)}})
return A.i($async$ad_,w)},
ahB(){var x=0,w=A.j(y.H),v=this,u
var $async$ahB=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Xj(),$async$ahB)
case 2:u=v.c
if(u!=null)A.a6(u,!1).N(null)
return A.h(null,w)}})
return A.i($async$ahB,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a3S(d),i=m.a,h=i.c
if(h.length>48)h=C.a.av(h,0,44)+"\u2026"
i=i.e
i=i!==D.Ks&&i!==D.Vw&&i!==D.Be
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.l(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.eS(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.Ks||t===D.Vw||t===D.Be?l:A.aI(l,l,l,l,C.lK,l,l,l,m.gb4u(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.o(24)
r=A.K(C.aB.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.N,A.qB(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.bx,A.c(""+q.d+" file(s) \xb7 "+m.gccq(),l,l,l,l,l,l,A.l(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.Ks){t=C.aB.j(0.12)
o=A.o(20)
C.d.u(q,A.a([C.N,A.q(l,A.c(k,l,l,l,l,l,l,A.l(l,l,C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(t,l,l,o,l,l,C.m),l,l,l,l,C.lF,l,l,l)],p))}q.push(C.aN)
q.push(A.c(m.gcgE(),l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aL(t,", ")
C.d.u(q,A.a([C.T,A.c(t,l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.O,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.hC(D.c9X,D.hfy,new B.djr(m,d),l)],p))}if(m.a.e===D.Ks&&m.gb1j()!=null)C.d.u(q,A.a([C.T,A.c("Code: "+h,l,l,l,l,l,l,A.l(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a7,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.hC(D.c6c,D.hc5,new B.djs(m,d),l)],p))
if(m.a.e===D.Be){x=(m.w?C.dT:C.aB).j(0.12)
t=A.o(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a2(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.N,A.q(l,A.c(o,l,l,l,l,l,l,A.l(l,l,m.w?C.GN:C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(x,l,l,t,l,l,C.m),l,l,l,l,C.lF,l,l,l)],p))}if(m.a.e===D.Vw){x=(m.r?C.dT:C.aB).j(0.12)
t=A.o(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.N,A.q(l,A.c(n,l,l,l,l,l,l,A.l(l,l,o?C.GN:C.aB,l,l,l,l,l,l,l,l,12,l,l,C.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.p(x,l,l,t,l,l,C.m),l,l,l,l,C.lF,l,l,l),C.af,A.di(D.c1v,l,D.hiK,m.gcCl(),A.bp(C.aB,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pk(i,A.c5(v,w,new A.C(C.ad,A.w(A.a([A.E(A.q(l,A.w(q,C.l,l,C.ba,C.i,0,C.p),C.f,l,l,new A.p(u,l,r,s,l,l,C.m),l,l,l,l,C.ad,l,l,1/0),1),C.af,A.A(A.a([A.E(A.eo(I.Ei,l,C.XV,new B.djt(m,d),l),1),C.ar,A.E(A.di(C.AC,l,C.aeg,new B.dju(m,d),A.bp(C.aB,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.l,l,C.e,C.i,0,l,l),C.N,new A.a4(1/0,l,A.bI(U.BR,l,m.gb4u(),A.bp(C.aO,l,l,l,l,C.hw,l,l,l,l,l,l)),l)],p),C.l,l,C.e,C.i,0,C.p),l),l,!1,!1,l,l),new B.djv(),y.C)}}
B.af_.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.l(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.o(16),u=y.p
v=A.cb(A.w(A.a([w,C.aN,A.q(x,A.qB(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.p(C.c,x,x,v,x,x,C.m),x,x,x,x,C.bD,x,x,x)],u),C.l,x,C.e,C.P,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.en(A.a([A.bI(C.BS,x,new B.diP(d),x)],u),x,x,C.nQ,v,x,x,x,x,D.h4B,x)}}
B.a0B.prototype={
R(){return new B.aDi(A.An(C.zs,C.oJ,C.vU))}}
B.aDi.prototype={
t(){this.d.t()
this.a4()},
aBL(d){var x,w,v,u,t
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
return A.c5(A.eS(x,x,x,!0,!0,C.v,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.hcD,x,x,x,1,x,!0),C.v,A.Am(this.d,C.c2,this.gaBK()),x,!1,!1,x,x)}}
B.a0I.prototype={
R(){return new B.aDo(A.An(C.zs,C.oJ,C.vU))},
gd6(){return this.c}}
B.aDo.prototype={
c7V(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.X(x,"NGMYDOCSYNC")||C.a.X(x,"N2|")||C.a.X(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ajL(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ajL=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.Nu("text/plain"),$async$ajL)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.M(y.q).f.T(D.fKb)
x=1
break}s=u.c
if(s!=null)A.a6(s,!1).N(t)
case 1:return A.h(v,w)}})
return A.i($async$ajL,w)},
adT(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$adT=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hZ4(p,!0),$async$adT)
case 3:t=e
p=t==null
s=B.a9J(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.M(y.q).f.T(D.fGH)
x=1
break}p=u.c
if(p!=null)A.a6(p,!1).N(s)
case 1:return A.h(v,w)}})
return A.i($async$adT,w)},
t(){this.d.t()
this.a4()},
aBL(d){var x,w,v,u,t,s=this
if(s.e)return
for(x=d.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(!s.c7V(t))continue
s.e=!0
x=s.c
x.toString
A.a6(x,!1).N(t)
return}},
C(d){var x,w=this,v=null,u=A.aI(v,v,v,v,F.auG,v,v,v,w.gbWO(),v,v,v,v,"Enter QR share code",v),t=A.aI(v,v,v,v,F.a5W,v,v,v,w.gcrZ(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.eS(A.a([u,t,A.aI(v,v,v,v,A.V(w.f?C.rz:R.Ra,v,v,v,v,v),v,v,v,new B.djz(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.v,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.hjH,v,v,v,1,v,!0)
u=A.Am(w.d,C.c2,w.gaBK())
x=A.o(20)
return A.c5(t,C.v,new A.am(C.a0,v,C.ac,C.t,A.a([u,A.at(A.q(v,v,C.f,v,v,new A.p(v,v,A.K(C.aO,C.r,4),x,v,v,C.m),v,300,v,v,v,v,v,300),v,v,v),D.eSJ],s),v),v,!1,!1,v,v)}}
B.bj2.prototype={
C(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q)x=C.pY
else x=s.w?C.aB:s.f.a[3].j(0.85)
w=A.o(14)
v=s.w?C.aB.j(0.12):s.f.a[0]
u=A.o(12)
u=A.q(r,A.V(s.c,x,r,r,r,22),C.f,r,r,new A.p(v,r,r,u,r,r,C.m),r,40,r,r,r,r,r,40)
v=y.p
t=A.a([A.c(s.d,r,r,r,r,r,r,A.l(r,r,q?C.pY:s.f.a[3],r,r,r,r,r,r,r,r,14,r,r,C.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v)
q=s.e
if(q!=null)t.push(A.c(q,r,r,r,r,r,r,A.l(r,r,s.f.a[4],r,r,r,r,r,r,r,r,11,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r))
return A.aE(!1,C.a3,!0,r,A.aN(!1,w,!0,new A.C(C.a39,A.A(A.a([u,C.bd,A.E(A.w(t,C.B,r,C.e,C.i,0,C.p),1),A.V(C.eO,s.f.a[4],r,r,r,22)],v),C.l,r,C.e,C.i,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.ai)}}
B.aca.prototype={
a9(){return"RTCDataChannelState."+this.b}}
B.Qj.prototype={
a9(){return"RTCSignalingState."+this.b}}
B.ZA.prototype={
a9(){return"RTCIceGatheringState."+this.b}}
B.Qi.prototype={
a9(){return"RTCPeerConnectionState."+this.b}}
B.Gt.prototype={
a9(){return"RTCIceConnectionState."+this.b}}
B.cxf.prototype={}
B.Gs.prototype={}
B.ac9.prototype={}
B.axy.prototype={}
B.ZB.prototype={}
var z=a.updateTypes(["az<~>()","P(jY)","n(jY)","Xa(Z)","~()","a0E(Z)","G(G,jY)","RA(Z)","~(lP)","cs(Gs)","az<jY?>(@)","X8(Z)","Xc(Z)","C(jY)","jY(@)","a9<n,@>(jY)","a0D(Z)","X9(Z)","a0F(Z)","a0C(Z)","a0H(Z)","af_(Z)","ah<jY>()","a0I(Z)","af1(Z,G)","a0B(Z)","a9<n,aG>(jY)","cs(ZA)","cs(ac9)","az<cs>(Gs)"])
B.cxb.prototype={
$1(d){var x=this.a
x.x=D.aUP
x.y.K(0,D.aUP)},
$S:75}
B.cxc.prototype={
$1(d){var x=this.a
x.x=D.aUO
x.y.K(0,D.aUO)},
$S:75}
B.cxd.prototype={
$1(d){var x=this.a
x.al7(A.a4B(d.data)).bC(new B.cxa(x),y.b)},
$S:75}
B.cxa.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.cxe.prototype={
$1(d){},
$S:75}
B.cxh.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.iiC(d.channel))},
$S:17}
B.cxi.prototype={
$1(d){},
$S:17}
B.cxj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.iDm(w.iceConnectionState)
x.cx=w
if($.hzU())switch(w.a){case 0:x.cy=D.aUU
break
case 1:x.cy=D.aUV
break
case 3:x.cy=D.aUW
break
case 5:x.cy=D.aUS
break
case 6:x.cy=D.aUT
break
case 7:x.cy=D.abR
break
default:break}},
$S:111}
B.cxk.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.iDn(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:111}
B.cxl.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.iOI(w.signalingState)},
$S:111}
B.cxm.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.iMJ(w.connectionState)},
$S:111}
B.cxn.prototype={
$1(d){},
$S:111}
B.cxo.prototype={
$1(d){},
$S:17}
B.fKl.prototype={
$1(d){var x=y.F.a(new A.qU([],[]).oo(d.target.result,!1)),w=C.xb.q(x.objectStoreNames,"blobs")
if(!w)C.x8.Hq(x,"blobs")},
$S:170}
B.hbr.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xL.fz(this.b)
$.eP.mZ()
this.c.$1(d)},
$S:475}
B.hbt.prototype={
$1(d){return this.a.$1(B.isg(this.b,this.c))},
$S:27}
B.hbs.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:27}
B.hbq.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.hbG.prototype={
$1(d){var x=this
return B.hMr(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.hbH.prototype={
$1(d){var x=this
return B.hMr(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fN_.prototype={
$1(d){var x=this
return B.ciJ(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.dj7.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dj4.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.ciJ(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.dj6.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.ciJ(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.dj5.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.ciJ(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.dj9.prototype={
$4(d,e,f,g){var x=null
return A.kk(A.A(A.a([A.aI(x,x,x,x,D.c05,x,x,x,new B.dj8(d),x,x,x,x,x,x),A.E(A.Ge(D.TR,!0,x,!1,C.a51,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.l,x,C.e,C.i,0,x,x),D.TR,x,g,C.aqc,0,e,f)},
$C:"$4",
$R:4,
$S:450}
B.dj8.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.fP9.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.eZ,y.m).w,t=this.a,s=t?C.j1:C.c,r=A.o(28),q=A.q(v,D.bD6,C.f,v,v,D.bbO,v,v,v,v,D.apY,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aT
o=A.aP(v,C.M,!1,v,!0,C.t,v,A.aQ(),p,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.o(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c4C,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.an,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aT
w=y.p
return new A.C(new A.Q(0,0,0,u.f.d),A.q(v,A.w(A.a([q,new A.C(C.Dw,A.w(A.a([o,C.af,A.aP(v,C.M,!1,v,!0,C.t,v,A.aQ(),x,v,v,v,v,v,2,A.bB(v,new A.b6(4,A.o(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.auW,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ad,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.an,v,v,v,v),C.bx,A.A(A.a([A.E(A.dW(C.dy,new B.fP7(d),v),1),C.ar,A.E(A.bI(D.hb3,v,new B.fP8(p,x,d),A.bp(C.b8,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.l,v,C.e,C.i,0,v,v)],w),C.l,v,C.e,C.i,0,C.p),v)],w),C.l,v,C.e,C.P,0,C.p),C.f,v,v,new A.p(s,v,v,r,v,v,C.m),v,v,v,C.I_,v,v,v,v),v)},
$S:65}
B.fP7.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.fP8.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.M(y.q).f.T(D.fHR)
return}x=w.b.a.a
A.a6(w.c,!1).N(new B.aG3(v,x))},
$S:0}
B.fPD.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.eZ,y.m).w,u=x.a,t=u?C.j1:C.c,s=A.o(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.Q(0,0,0,v.f.d),A.q(w,A.w(A.a([A.q(w,D.bCX,C.f,w,w,D.bdi,w,w,w,w,D.apY,w,w,1/0),new A.C(C.Dw,A.w(A.a([A.aP(w,C.M,!1,w,!0,C.t,w,A.aQ(),r,w,w,w,w,w,2,B.hve(u,"Organization name",C.Iw,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.T,A.aP(w,C.M,!1,w,!0,C.t,w,A.aQ(),q,w,w,w,w,w,2,B.hve(u,"Access code",C.mG,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.T,A.aP(w,C.M,!1,w,!0,C.t,w,A.aQ(),p,w,w,w,w,w,2,B.hve(u,"Member password",C.Eh,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ad,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.an,w,w,w,w),C.bx,A.bI(D.hjO,w,new B.fPC(r,q,p,d),A.bp(C.aB,w,w,w,w,C.hw,w,w,w,w,w,w))],o),C.l,w,C.e,C.i,0,C.p),w)],o),C.l,w,C.e,C.P,0,C.p),C.f,w,w,new A.p(t,w,w,s,w,w,C.m),w,w,w,C.I_,w,w,w,w),w)},
$S:65}
B.fPC.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.M(y.q).f.T(D.fHW)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a6(v.d,!1).N(new B.aJk(u,x,w))},
$S:0}
B.ciA.prototype={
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
return A.b(A.uU(p,null).d3(0,C.a24),$async$$1)
case 7:o=f
if(o.b!==200||o.w.length===0){v=null
x=1
break}l=new Uint8Array(A.cd(o.w))
k=s.d
k=k.length!==0?k:null
x=8
return A.b(B.CP(l,s.c,k,q,r,"Received via QR"),$async$$1)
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
B.ciG.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.ciH.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.ciI.prototype={
$1(d){return d.b},
$S:z+2}
B.ciC.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.ciD.prototype={
$1(d){return d.b},
$S:z+2}
B.ciB.prototype={
$1(d){return A.a1(y.f.a(d),y.N,y.z)},
$S:14}
B.ciE.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.ciF.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.hbE.prototype={
$1(d){return new B.X8(this.a,null)},
$S:z+11}
B.hbF.prototype={
$1(d){return new B.Xc(this.a,this.b,this.c,null)},
$S:z+12}
B.e6f.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.e7o.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.e7p.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.e7q.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.e7n(x,d))},
$S:2}
B.e7n.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e7r.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e7s.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.e7t.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.e7u.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e7v.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.e7w.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e7z.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*14)),e)},
$S:93}
B.e7x.prototype={
$1(d){var x=this.a
return x.f?null:x.a1u()},
$S:2}
B.e7y.prototype={
$1(d){var x,w,v=null,u=A.o(11),t=C.aB.j(this.a?0.22:0.12),s=d.c
if(C.a.X(s,"image/")||d.n5(D.U9))s=C.vF
else s=C.a.X(s,"video/")||d.n5(D.nw)?C.rG:D.ate
x=this.b.a
w=y.p
return new A.C(C.k_,A.A(A.a([A.q(v,A.V(s,C.aB,v,v,v,18),C.f,v,v,new A.p(t,v,v,u,v,v,C.m),v,36,v,v,v,v,v,36),C.ar,A.E(A.w(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.l(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.O,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.gau_(),v,v,v,v,v,v,A.l(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.i,0,C.p),1)],w),C.l,v,C.e,C.i,0,v,v),v)},
$S:z+13}
B.e6g.prototype={
$0(){return this.a.r=!0},
$S:0}
B.e6h.prototype={
$0(){return this.a.r=!1},
$S:0}
B.ciK.prototype={
$2(d,e){return new A.bw(J.k(d),J.k(e),y.M)},
$S:97}
B.ciL.prototype={
$2(d,e){return new A.bw(J.k(d),J.k(e),y.M)},
$S:97}
B.hcF.prototype={
$2(d,e){return e===this.a},
$S:262}
B.fHi.prototype={
$1(d){return J.k(d)},
$S:15}
B.fNd.prototype={
$1(d){var x=this.b
B.iq_(C.Il.ga9r(this.a)).bC(x.gD7(x),y.H)},
$S:131}
B.fNe.prototype={
$1(d){return this.a.di(0,null)},
$S:131}
B.fNf.prototype={
$0(){return null},
$S:12}
B.ciZ.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fNg.prototype={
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
B.fRP.prototype={
$1(d){return d.ak()},
$S:z+15}
B.fLn.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fLo.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.cj3.prototype={
$1(d){return C.a.X(d.c,"video/")||d.n5(D.nw)},
$S:z+1}
B.hh1.prototype={
$1(d){return new B.a0D(this.a,null)},
$S:z+16}
B.dj3.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fQ()},
$S:7}
B.dj1.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a6(w,!1).N(x)
return null},
$S:2}
B.dj2.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.e7m.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a3Q()},
$S:10}
B.e6K.prototype={
$0(){var x=J.bLc(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e6L.prototype={
$0(){var x=J.bLc(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e6j.prototype={
$0(){var x=this.a,w=C.d.bn(x.d,new B.e6i(this.b))
if(w>=0){x=x.d
x[w]=x[w].aJ3(this.c)}},
$S:0}
B.e6i.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e6k.prototype={
$0(){var x=J.bLc(this.b)
x=A.B(x,x.$ti.k("aj.E"))
return this.a.d=x},
$S:0}
B.e6p.prototype={
$0(){var x=this.a,w=C.d.bn(x.d,new B.e6o(this.b))
if(w>=0){x=x.d
x[w]=x[w].aJ3(this.c)}},
$S:0}
B.e6o.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e7a.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.e7b.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.e6H.prototype={
$1(d){return new B.X9(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.e6E.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.JU(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.Xd(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uX(),$async$$0)
case 5:s=J.a0(t)
x=s.gco(t)?6:7
break
case 6:x=8
return A.b(r.a40(s.gI(t)),$async$$0)
case 8:case 7:r.iE(s.gau(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6n.prototype={
$1(d){this.a.afh(d,"No files selected.","Added")},
$S:475}
B.e6P.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a7(0)
else w.u(0,new A.O(x,new B.e6O(),A.T(x).k("O<1,n>")))},
$S:0}
B.e6O.prototype={
$1(d){return d.a},
$S:z+2}
B.e6t.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.yb.cq().d5m(C.a3X,!0),$async$$0)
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
case 6:if(k==null||C.a.i(k).length===0){s.a.iE("Could not read file.")
x=1
break}m=C.a.i(k)
if(!C.a.q(m,"ngmyDocShareBundle")&&!C.a.X(m,"NGMYDOCSYNC")&&!C.a.X(m,"{")){s.a.iE("That is a regular file. Tap + Add to upload photos, videos, or documents.")
x=1
break}o=s.a
x=8
return A.b(B.asX(null,m,o.a.c),$async$$0)
case 8:l=e
if(l==null||J.ch(l)){o.iE("Could not import \u2014 use a Doc Share file or scan a QR code.")
x=1
break}x=9
return A.b(o.uX(),$async$$0)
case 9:o.iE("Imported "+J.ab(l)+" file(s).")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$0,w)},
$S:1}
B.e77.prototype={
$1(d){return new B.RA(this.a.a.c,this.b,null)},
$S:z+7}
B.e78.prototype={
$1(d){return new B.a0F(this.a.a.c,this.b,null)},
$S:z+18}
B.e79.prototype={
$1(d){return new B.a0C(this.a.a.c,this.b,null)},
$S:z+19}
B.e6F.prototype={
$1(d){return new B.RA(this.a.a.c,this.b,null)},
$S:z+7}
B.e6G.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.e70.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.JU(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a9L(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iE("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.cyg(),$async$$0)
case 5:x=6
return A.b(p.uX(),$async$$0)
case 6:r=A.T(t).k("O<1,n>")
r=new A.O(new A.O(t,new B.e6X(p),r),new B.e6Y(),r.k("O<aj.E,n>")).c0(0,new B.e6Z())
q=A.B(r,r.$ti.k("L.E"))
t=p.c
t.toString
x=7
return A.b(A.a6(t,!1).c7(A.e2(new B.e7_(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.q1(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.Xj(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6X.prototype={
$1(d){var x=this.a,w=C.d.bn(x.d,new B.e6W(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.e6W.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e6Y.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.e6Z.prototype={
$1(d){return d.length!==0},
$S:3}
B.e7_.prototype={
$1(d){var x=this.a
return new B.a0H(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.e71.prototype={
$1(d){return d.a},
$S:z+2}
B.e72.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.e6V.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.aB.j(0.35),q=A.at(A.q(v,v,C.f,v,v,new A.p(t[4].j(0.35),v,v,A.o(99),v,v,C.m),v,4,v,C.kO,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.l(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.gau_(),v,v,v,v,v,v,A.l(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.X(p.c,"video/")
w=!x||p.n5(D.nw)?C.u3:C.ok
p=!x||p.n5(D.nw)?"Play video":"View"
return new A.bQ(new A.p(s,v,new A.bE(new A.ax(r,1,C.r,-1),C.a1,C.a1,C.a1),C.lw,v,v,C.m),C.bn,A.bl(!0,new A.C(C.Dr,A.w(A.a([q,o,t,C.aA,B.a0G(!1,u,!1,w,p,new B.e6Q(d),v),B.a0G(!1,u,!1,C.jJ,"Share via QR",new B.e6R(d),"Letters/numbers QR code"),B.a0G(!1,u,!1,D.a56,"Send to their Code",new B.e6S(d),"Enter someone else's personal code"),B.a0G(!1,u,!1,C.hR,"Download / save",new B.e6T(d),v),C.aj,B.a0G(!1,u,!0,C.es,"Delete",new B.e6U(d),v)],y.p),C.al,v,C.e,C.P,0,C.p),v),!0,!1,C.ag,!0,!0),v)},
$S:722}
B.e6Q.prototype={
$0(){A.a6(this.a,!1).N("view")
return null},
$S:0}
B.e6R.prototype={
$0(){A.a6(this.a,!1).N("qr")
return null},
$S:0}
B.e6S.prototype={
$0(){A.a6(this.a,!1).N("send_my_code")
return null},
$S:0}
B.e6T.prototype={
$0(){A.a6(this.a,!1).N("save")
return null},
$S:0}
B.e6U.prototype={
$0(){A.a6(this.a,!1).N("delete")
return null},
$S:0}
B.e6q.prototype={
$1(d){return d.a},
$S:z+2}
B.e6r.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.e6s.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a9N(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.HV(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.q1(s.c,s.f),$async$$0)
case 4:u.iE(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6m.prototype={
$1(d){var x=this.a
x.uY(new B.e6l(x,d,this.b),"Preparing\u2026")},
$S:475}
B.e6l.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iE("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.Xd(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ch(s)){t.iE("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bK5(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iE("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6I.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.e6J.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aL(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gO(s)
x=4
return A.b(B.hpJ(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6C.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.HT(new B.e6y(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iE("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cf(null,null,!1,null,new B.e6z(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.e6A(s))
case 5:x=8
return A.b(r.b.i7(0,C.HU,new B.e6B()),$async$$0)
case 8:t=e
if(s.c==null){x=1
break}q=J.a0(t)
if(q.gau(t)){s.iE("Video transfer incomplete. Sender must keep their QR screen open.")
x=1
break}x=9
return A.b(s.uX(),$async$$0)
case 9:s.iE("Received "+q.gI(t)+" video(s) to this phone.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6y.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.e6v(x,d,e))},
$S:200}
B.e6v.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.e6z.prototype={
$1(d){return new B.af_(this.a.a,null)},
$S:z+21}
B.e6A.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.e6B.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.e6D.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.JZ(o)!=null?3:4
break
case 3:x=5
return A.b(B.a9B(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b6T(B.JZ(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.asX(new B.e6w(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ch(r)){if(B.hpI(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.X(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iE(q)
x=1
break}x=10
return A.b(s.uX(),$async$$0)
case 10:o=J.cK(r)
p=o.f2(r,new B.e6x()).gI(0)
s.iE(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.e6w.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.e6u(x,d,e))},
$S:200}
B.e6u.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.e6x.prototype={
$1(d){return C.a.X(d.c,"video/")||d.n5(D.nw)},
$S:z+1}
B.e6N.prototype={
$1(d){return new B.a0I(this.a.a.c,null)},
$S:z+23}
B.e6M.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b4b(u.a.c,v.b),$async$$0)
case 2:t.iE(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e76.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bQ(new A.p(v[2],x,new A.bE(new A.ax(C.aB.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.lw,x,x,C.m),C.bn,A.bl(!0,new A.C(C.Dr,A.w(A.a([A.at(A.q(x,x,C.f,x,x,new A.p(v[4].j(0.35),x,x,A.o(99),x,x,C.m),x,4,x,C.kO,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.l(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.aA,B.a0G(!0,w,!1,C.mG,"My Code",new B.e73(d),"Your personal code & QR \u2014 others send docs to you"),B.a0G(!1,w,!1,D.a56,"Send to their Code",new B.e74(this.a,d),"Enter someone else's 5-digit code + letter"),B.a0G(!1,w,!1,W.Au,"Import backup",new B.e75(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.P,0,C.p),x),!0,!1,C.ag,!0,!0),x)},
$S:722}
B.e73.prototype={
$0(){A.a6(this.a,!1).N("my_code")
return null},
$S:0}
B.e74.prototype={
$0(){A.a6(this.b,!1).N(null)
this.a.bKC()},
$S:0}
B.e75.prototype={
$0(){A.a6(this.a,!1).N("import")
return null},
$S:0}
B.e7j.prototype={
$4(d,e,f,g){var x=null
return A.A(A.a([A.K8(D.TR,x,C.a51,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.l(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d1(C.d.gH(D.TR).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.l,x,C.e,C.i,0,x,x)},
$C:"$4",
$R:4,
$S:684}
B.e7h.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.e7i.prototype={
$0(){this.a.am5()
return null},
$S:0}
B.e7k.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*10)),e)},
$S:93}
B.e7l.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.af1(e,w,v,this.b,x.e,x.cgF(w),new B.e7d(x,w),new B.e7e(x,v,w),new B.e7f(x,w),new B.e7g(x,w),null)},
$S:z+24}
B.e7d.prototype={
$0(){this.a.aje(this.b)
return null},
$S:0}
B.e7e.prototype={
$0(){var x=this.a
return x.l(new B.e7c(x,this.b,this.c))},
$S:0}
B.e7c.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.e7f.prototype={
$0(){this.a.Q1(this.b)
return null},
$S:0}
B.e7g.prototype={
$0(){this.a.alT(this.b)
return null},
$S:0}
B.dj_.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*18)),e)},
$S:93}
B.dj0.prototype={
$3(d,e,f){return A.dY(C.z,f,e,null,null)},
$S:110}
B.djn.prototype={
$3(d,e,f){return A.d4(A.dR(f,new A.m(0,(1-e)*14)),e)},
$S:93}
B.djm.prototype={
$1(d){return this.a.y.$0()},
$S:87}
B.djj.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.djk.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.djl.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.djh.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aI.gau(w))return A.hb(w,C.z,x,new B.djf(this.a),C.hE,C.dE,!0,x,!1,x,x)
$.aS.ry$.push(new B.djg(this.a))
return C.bL},
$S:147}
B.djf.prototype={
$3(d,e,f){$.aS.ry$.push(new B.djd(this.a))
return C.bL},
$S:201}
B.djd.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dja(x))},
$S:7}
B.dja.prototype={
$0(){return this.a.w=!0},
$S:0}
B.djg.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.djc(x))},
$S:7}
B.djc.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dji.prototype={
$3(d,e,f){$.aS.ry$.push(new B.dje(this.a))
return C.bL},
$S:201}
B.dje.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.djb(x))},
$S:7}
B.djb.prototype={
$0(){return this.a.w=!0},
$S:0}
B.diX.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.diW(x,d))},
$S:1836}
B.diW.prototype={
$0(){return this.a.f=this.b===C.wh},
$S:0}
B.diY.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.diV(x,d))},
$S:7}
B.diV.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.diZ.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.diU(x,d))},
$S:7}
B.diU.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.diQ.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.diR.prototype={
$0(){return this.a.e=!1},
$S:0}
B.diS.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.diT.prototype={
$1(d){return this.a.d.OW(0,A.dy(0,0,0,C.h.S(d),0,0))},
$S:6}
B.djA.prototype={
$0(){var x=this.a.a
return B.tj(x.c,x.d)},
$S:1837}
B.djB.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.djC.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.djD.prototype={
$0(){return this.a.f=!1},
$S:0}
B.djE.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.djF.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.djH.prototype={
$0(){var x=this.a
x.l(new B.djG(x))},
$S:0}
B.djG.prototype={
$0(){var x=this.a.d
if(x.a.f)x.hv(0)
else x.qP(0)},
$S:0}
B.djw.prototype={
$1(d){return this.a.T0(this.b)},
$S:10}
B.djx.prototype={
$1(d){return this.a.T_(this.b)},
$S:10}
B.djo.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.djp.prototype={
$0(){return this.a.r=!0},
$S:0}
B.djq.prototype={
$1(d){return D.hWe},
$S:z+25}
B.djv.prototype={
$2(d,e){if(d)B.Xj()},
$S:130}
B.djr.prototype={
$0(){return this.a.ad2(this.b)},
$S:0}
B.djs.prototype={
$0(){return this.a.ad_(this.b)},
$S:0}
B.djt.prototype={
$0(){return this.a.ahA(this.b)},
$S:0}
B.dju.prototype={
$0(){return this.a.a4E(this.b)},
$S:0}
B.diP.prototype={
$0(){A.a6(this.a,!1).N(null)
return null},
$S:0}
B.djz.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qS(),$async$$0)
case 2:u.l(new B.djy(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.djy.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cj5.prototype={
$1(d){return C.a.X(d.c,"video/")||d.n5(D.nw)},
$S:z+1}
B.cj6.prototype={
$1(d){var x=d.b,w=A.ag("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aD(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.cj4.prototype={
$2(d,e){return this.bqY(d,e)},
bqY(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.Xk(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1838}
B.fRo.prototype={
$1(d){if(d===D.abQ&&(this.a.a.a&30)===0)this.a.hd(0)},
$S:z+27}
B.fRp.prototype={
$0(){},
$S:12}
B.fSb.prototype={
bsC(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.fEh(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a7(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.hHp(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bsC(d,e)},
$S:541}
B.fSa.prototype={
$1(d){var x=this
d.b=new B.fS9(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fS9.prototype={
$1(d){return this.bsB(d)},
bsB(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
return A.b(B.b4c(n,m),$async$$1)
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
return A.b(B.fEh(l,n.b,m,n.c,s.d),$async$$1)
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
return A.b(B.a9K(m),$async$$1)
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
x(v=B.aDl.prototype,"gcoG","SB",0)
x(v,"gcpB","L9",0)
x(v,"gcp5","zu",0)
x(v=B.aHs.prototype,"gcgz","ahy",0)
x(v,"gcgA","a1t",0)
x(v,"gcEX","alA",0)
x(v=B.aHv.prototype,"gcgB","a1u",0)
x(v,"gcEY","a51",0)
x(B.aHt.prototype,"gcgC","ahz",0)
x(B.aDk.prototype,"gcgH","cgI",4)
x(v=B.aHu.prototype,"gcp6","a2Q",0)
x(v,"gcDr","cDs",4)
x(v,"gb7Z","aDp",0)
x(v,"gcGt","am_",0)
x(v,"gbXk","a_8",0)
x(v,"gcgG","FR",0)
x(B.aDm.prototype,"gbbP","a50",0)
x(B.aDj.prototype,"gcgJ","a1v",0)
x(v=B.aDp.prototype,"gb6G","cnf",4)
x(v,"gcgD","ahC",0)
x(v=B.aDn.prototype,"gcCl","a4K",0)
x(v,"gb4u","ahB",0)
w(B.aDi.prototype,"gaBK","aBL",8)
x(v=B.aDo.prototype,"gcrZ","ajL",0)
x(v,"gbWO","adT",0)
w(v,"gaBK","aBL",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aG,[B.cxf,B.ac9,B.axy,B.aG3,B.aJk,B.jY,B.aeI,B.bBF,B.Gs,B.ZB])
w(B.cxg,B.cxf)
w(B.b9o,B.ac9)
x(A.hk,[B.cxb,B.cxc,B.cxd,B.cxa,B.cxe,B.cxh,B.cxi,B.cxj,B.cxk,B.cxl,B.cxm,B.cxn,B.cxo,B.fKl,B.hbr,B.hbt,B.hbs,B.hbG,B.hbH,B.fN_,B.dj4,B.dj6,B.dj5,B.dj9,B.fP9,B.fPD,B.ciA,B.ciH,B.ciI,B.ciD,B.ciB,B.ciE,B.ciF,B.hbE,B.hbF,B.e7q,B.e7z,B.e7x,B.e7y,B.fHi,B.fNd,B.fNe,B.ciZ,B.fNg,B.fRP,B.fLn,B.fLo,B.cj3,B.hh1,B.dj3,B.dj1,B.e7m,B.e6i,B.e6o,B.e6H,B.e6n,B.e6O,B.e77,B.e78,B.e79,B.e6F,B.e6X,B.e6W,B.e6Y,B.e6Z,B.e7_,B.e71,B.e72,B.e6V,B.e6q,B.e6r,B.e6m,B.e6I,B.e6z,B.e6x,B.e6N,B.e76,B.e7j,B.e7k,B.dj_,B.dj0,B.djn,B.djm,B.djh,B.djf,B.djd,B.djg,B.dji,B.dje,B.diX,B.diY,B.diZ,B.diT,B.djw,B.djx,B.djq,B.cj5,B.cj6,B.fRo,B.fSa,B.fS9])
w(B.b9p,B.axy)
x(A.iR,[B.hbq,B.dj7,B.dj8,B.fP7,B.fP8,B.fPC,B.e6f,B.e7o,B.e7p,B.e7n,B.e7r,B.e7s,B.e7t,B.e7u,B.e7v,B.e7w,B.e6g,B.e6h,B.fNf,B.dj2,B.e6K,B.e6L,B.e6j,B.e6k,B.e6p,B.e7a,B.e7b,B.e6E,B.e6P,B.e6t,B.e6G,B.e70,B.e6Q,B.e6R,B.e6S,B.e6T,B.e6U,B.e6s,B.e6l,B.e6J,B.e6C,B.e6v,B.e6A,B.e6B,B.e6D,B.e6u,B.e6M,B.e73,B.e74,B.e75,B.e7h,B.e7i,B.e7d,B.e7e,B.e7c,B.e7f,B.e7g,B.djj,B.djk,B.djl,B.dja,B.djc,B.djb,B.diW,B.diV,B.diU,B.diQ,B.diR,B.diS,B.djA,B.djB,B.djC,B.djD,B.djE,B.djF,B.djH,B.djG,B.djo,B.djp,B.djr,B.djs,B.djt,B.dju,B.diP,B.djz,B.djy,B.fRp])
x(A.lp,[B.af0,B.P7,B.aca,B.Qj,B.ZA,B.Qi,B.Gt])
x(A.af,[B.a0E,B.X8,B.Xc,B.X9,B.a0D,B.Xa,B.a0F,B.a0C,B.RA,B.a0H,B.a0B,B.a0I])
x(A.ai,[B.aDl,B.aHs,B.aHv,B.aHt,B.aDk,B.aHu,B.aDm,B.aDj,B.aDp,B.aDn,B.aDi,B.aDo])
x(A.av,[B.afu,B.aDh,B.bj1,B.af1,B.af_,B.bj2])
x(A.j3,[B.ciG,B.ciC,B.ciK,B.ciL,B.hcF,B.e6y,B.e6w,B.e7l,B.djv,B.cj4,B.fSb])
x(A.js,[B.boz,B.bBg])})()
A.jd(b.typeUniverse,JSON.parse('{"b9o":{"ac9":[]},"b9p":{"axy":[]},"a0E":{"af":[],"x":[]},"aDl":{"ai":["a0E"]},"afu":{"av":[],"x":[]},"X8":{"af":[],"x":[]},"Xc":{"af":[],"x":[]},"aHs":{"ai":["X8"]},"aHv":{"ai":["Xc"]},"boz":{"js":[]},"X9":{"af":[],"x":[]},"aHt":{"ai":["X9"]},"a0D":{"af":[],"x":[]},"Xa":{"af":[],"x":[]},"af1":{"av":[],"x":[]},"a0F":{"af":[],"x":[]},"a0C":{"af":[],"x":[]},"RA":{"af":[],"x":[]},"a0H":{"af":[],"x":[]},"af_":{"av":[],"x":[]},"a0B":{"af":[],"x":[]},"a0I":{"af":[],"x":[]},"aDk":{"ai":["a0D"]},"bBg":{"js":[]},"aHu":{"ai":["Xa"]},"aDh":{"av":[],"x":[]},"bj1":{"av":[],"x":[]},"aDm":{"ai":["a0F"]},"aDj":{"ai":["a0C"]},"aDp":{"ai":["RA"]},"aDn":{"ai":["a0H"]},"aDi":{"ai":["a0B"]},"aDo":{"ai":["a0I"]},"bj2":{"av":[],"x":[]}}'))
var y=(function rtii(){var x=A.as
return{J:x("n3"),k:x("Ns()"),o:x("bm<n,n>"),F:x("rV"),g:x("az<jY?>"),x:x("az<~>"),V:x("N<ac>"),O:x("N<u>"),W:x("N<bn>"),Y:x("N<a9<n,P>>"),t:x("N<a9<n,@>>"),r:x("N<jY>"),w:x("N<+file,name(mn,n)>"),u:x("N<d1>"),s:x("N<n>"),E:x("N<js>"),a:x("N<dG>"),p:x("N<x>"),Z:x("N<G>"),G:x("bn"),A:x("cB<ai<af>>"),n:x("ah<jY>"),j:x("ah<@>"),I:x("ah<G>"),M:x("bw<n,n>"),P:x("a9<n,@>"),f:x("a9<@,@>"),m:x("iu"),e:x("iSM"),af:x("FF"),U:x("jY"),b:x("cs"),C:x("aG"),aK:x("x6"),ab:x("Gs"),br:x("axy"),v:x("ZB"),N:x("n"),X:x("bq<F>"),Q:x("mz"),D:x("dG"),aw:x("b9<n>"),cd:x("X<a9<n,@>>"),c7:x("x"),ch:x("cc<ah<jY>>"),aW:x("cc<dG?>"),aY:x("cc<~>"),cx:x("af0"),b1:x("bo<ah<jY>>"),cf:x("bo<dG?>"),d4:x("bo<~>"),c4:x("aG3"),bG:x("aJk"),q:x("l8"),B:x("qg<Gs>"),c6:x("qg<aca>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bn?"),_:x("ah<jY>?"),aL:x("ah<@>?"),h:x("a9<n,@>?"),l:x("jY?"),R:x("aG?"),c:x("ZB?"),d:x("+answerQr,transfer(n,az<ah<jY>>)?"),cw:x("+qrPayload,token,usesRemaining(n,n,G)?"),L:x("+fileCount,mode,qrPayload(G,P7,n)?"),aX:x("+fileCount,qrPayload,token(G,n,n)?"),T:x("n?"),K:x("dG?"),cm:x("aeI?"),bk:x("aG3?"),ag:x("aJk?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bac=new A.ax(C.aB,2,C.r,-1)
D.ceC=new A.a7(C.a5,C.a9,C.w,C.a74,null,null)
D.bbO=new A.p(null,null,null,C.n3,null,D.ceC,C.m)
D.bdi=new A.p(null,null,null,C.n3,null,E.Jg,C.m)
D.aiA=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.ak7=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.al9=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.an_=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.h5x=new A.D("Your team portal",null,C.dv,null,null,null,null,null,null,null,null,null)
D.hkN=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.duA=x([D.h5x,C.aj,D.hkN],y.p)
D.bCN=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.duA,null)
D.hps=new A.D("Create your organization",null,C.fX,null,null,null,null,null,null,null,null,null)
D.hae=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.dNJ=x([D.hps,C.aj,D.hae],y.p)
D.bCX=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.dNJ,null)
D.hls=new A.D("Team Member sign-in",null,C.fX,null,null,null,null,null,null,null,null,null)
D.heg=new A.D("Enter the access code and password from your organization.",null,H.FX,null,null,null,null,null,null,null,null,null)
D.dL9=x([D.hls,C.aj,D.heg],y.p)
D.bD6=new A.fv(C.ah,C.e,C.i,C.B,null,C.p,null,0,D.dL9,null)
D.bJo=new A.Q(16,10,16,28)
D.bKQ=new A.Q(20,0,20,16)
D.bLm=new A.Q(20,8,20,16)
D.apY=new A.Q(24,22,24,20)
D.a56=new A.a_(63394,"MaterialIcons",!1)
D.ate=new A.a_(63515,"MaterialIcons",!1)
D.bYW=new A.a_(983813,"MaterialIcons",!1)
D.bW2=new A.a_(62867,"MaterialIcons",!1)
D.bZZ=new A.ae(D.bW2,44,C.c,null,null,null)
D.c05=new A.ae(C.k1,null,C.ab,null,null,null)
D.c1v=new A.ae(C.jK,18,null,null,null,null)
D.c3o=new A.ae(D.a56,26,C.c,null,null,null)
D.c40=new A.ae(C.E8,null,null,null,null,null)
D.c4C=new A.ae(C.Ee,null,null,null,null,null)
D.c5Q=new A.ae(A_.a5h,null,null,null,null,null)
D.c6c=new A.ae(C.i7,16,null,null,null,null)
D.c9X=new A.ae(C.u2,16,null,null,null,null)
D.c_g=new A.ae(C.mG,null,null,null,null,null)
D.caP=new A.ee(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c_g,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c5a=new A.ae(C.Iw,null,null,null,null,null)
D.caU=new A.ee(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c5a,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c_D=new A.ae(C.Eh,null,null,null,null,null)
D.cb4=new A.ee(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c_D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.d0l=x([C.fC,C.b8,C.aB],y.O)
D.cgA=new A.a7(C.ax,C.aD,C.w,D.d0l,null,null)
D.d_G=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.TR=x([C.fC,C.aB],y.O)
D.U9=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.nw=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dEB=x([C.ne,C.aB],y.O)
D.eEK={iceServers:0}
D.aPg={urls:0}
D.dRF=new A.bm(D.aPg,["stun:stun.l.google.com:19302"],y.o)
D.dRE=new A.bm(D.aPg,["stun:stun1.l.google.com:19302"],y.o)
D.diM=x([D.dRF,D.dRE],A.as("N<a9<n,n>>"))
D.dQJ=new A.bm(D.eEK,[D.diM],A.as("bm<n,@>"))
D.Ks=new B.P7(0,"lanDirect")
D.Vv=new B.P7(1,"cloudStash")
D.e7O=new B.P7(2,"inlineInstant")
D.Vw=new B.P7(3,"webrtcLink")
D.Be=new B.P7(4,"videoCloud")
D.hkM=new A.D("Receive file",null,C.nH,null,null,null,null,null,null,null,null,null)
D.cQ9=x([E.av4,C.aa,D.hkM],y.p)
D.fyi=new A.c_(C.aJ,C.ba,C.i,C.l,null,C.p,null,0,D.cQ9,null)
D.eMo=new A.C(C.cq,D.fyi,null)
D.fWH=new A.H(!0,C.c,null,null,null,null,null,C.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.JM,null,null,null)
D.h6a=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fWH,null,C.K,null,null,null,null,null,null,null)
D.eLu=new A.C(C.zL,D.h6a,null)
D.bhV=new A.cq(C.z,null,null,D.eLu,null)
D.eSJ=new A.cS(0,null,0,28,null,null,D.bhV,null)
D.eT2=new B.aca(0,"RTCDataChannelConnecting")
D.aUO=new B.aca(1,"RTCDataChannelOpen")
D.aUP=new B.aca(3,"RTCDataChannelClosed")
D.eT3=new B.Gt(0,"RTCIceConnectionStateNew")
D.eT4=new B.Gt(1,"RTCIceConnectionStateChecking")
D.eT5=new B.Gt(2,"RTCIceConnectionStateCompleted")
D.eT6=new B.Gt(3,"RTCIceConnectionStateConnected")
D.eT7=new B.Gt(4,"RTCIceConnectionStateCount")
D.eT8=new B.Gt(5,"RTCIceConnectionStateFailed")
D.eT9=new B.Gt(6,"RTCIceConnectionStateDisconnected")
D.aUQ=new B.Gt(7,"RTCIceConnectionStateClosed")
D.aUR=new B.ZA(0,"RTCIceGatheringStateNew")
D.eTa=new B.ZA(1,"RTCIceGatheringStateGathering")
D.abQ=new B.ZA(2,"RTCIceGatheringStateComplete")
D.abR=new B.Qi(0,"RTCPeerConnectionStateClosed")
D.aUS=new B.Qi(1,"RTCPeerConnectionStateFailed")
D.aUT=new B.Qi(2,"RTCPeerConnectionStateDisconnected")
D.aUU=new B.Qi(3,"RTCPeerConnectionStateNew")
D.aUV=new B.Qi(4,"RTCPeerConnectionStateConnecting")
D.aUW=new B.Qi(5,"RTCPeerConnectionStateConnected")
D.eTb=new B.Qj(0,"RTCSignalingStateStable")
D.eTc=new B.Qj(1,"RTCSignalingStateHaveLocalOffer")
D.eTd=new B.Qj(2,"RTCSignalingStateHaveRemoteOffer")
D.eTe=new B.Qj(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eTf=new B.Qj(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aUX=new B.Qj(5,"RTCSignalingStateClosed")
D.fDu=new A.aw(160,48)
D.bja=new A.fp(2,null,null,null,null,C.aB,null,null,null,null)
D.fF2=new A.a4(16,16,D.bja,null)
D.h9z=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fGw=new A.b4(D.h9z,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhn=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fGA=new A.b4(D.hhn,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hqw=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fGH=new A.b4(D.hqw,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h98=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fH6=new A.b4(D.h98,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hlE=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aYe=new A.b4(D.hlE,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hna=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fHA=new A.b4(D.hna,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hs2=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fHR=new A.b4(D.hs2,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hpW=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fHW=new A.b4(D.hpW,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hrc=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fIJ=new A.b4(D.hrc,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h7E=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fJg=new A.b4(D.h7E,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hjj=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fJB=new A.b4(D.hjj,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hbV=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fK7=new A.b4(D.hbV,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hs7=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fKb=new A.b4(D.hs7,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h7U=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fKh=new A.b4(D.h7U,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h6x=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fKw=new A.b4(D.h6x,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h39=new A.D("NGMY DOC SHARE",null,C.aZH,null,null,null,null,null,null,null,null,null)
D.h4B=new A.D("Show this to sender",null,C.j_,null,null,null,null,null,null,null,null,null)
D.h5F=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.haG=new A.D("Organization settings",null,C.cL,null,null,null,null,null,null,null,null,null)
D.hb3=new A.D("Sign in",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hc5=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.hcD=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.hfy=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.hiq=new A.D("Send to their Doc Share",null,C.mX,null,null,null,null,null,null,null,null,null)
D.hiK=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.hj5=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.hjH=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.hjO=new A.D("Create portal",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hkc=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fl,null,null,null,null,null,null,null,null,null)
D.hnH=new A.D("Share files & videos\nwith a scan.",null,C.aZK,null,null,null,null,null,null,null,null,null)
D.ho0=new A.D("Add files",null,C.cg,null,null,null,null,null,null,null,null,null)
D.hWe=new B.a0B(null)
D.afi=new B.af0(0,"docShare")
D.afj=new B.af0(1,"gate")
D.Yy=new B.af0(2,"gateNoIndividual")})();(function staticFields(){$.aSj=null
$.fBw=function(){var x=y.N
return A.S(x,x)}()
$.HI=A.S(y.N,y.D)
$.aja=A.S(y.N,A.as("mn"))
$.T0=A.S(y.N,y.D)
$.fCh=A.S(y.N,A.as("aeI"))
$.ciY=A.S(y.S,A.as("bBF"))
$.hHo=1
$.iyM=null
$.iyL=null
$.ipf=null
$.hvr=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iTh","i06",()=>new B.cxg())
x($,"iRb","hzU",()=>C.a.q(A.by(A.by(A.by(A.If(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["R+cc6aR7Pfk0IGbAdp3Ysj1Ot6k="]=a.current})($__dart_deferred_initializers__);