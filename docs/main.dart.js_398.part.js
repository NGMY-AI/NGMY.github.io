((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,L,M,B={ctU:function ctU(){},
i43(d){var x=null,w=new B.b73(d,D.eOv,new A.q5(x,x,y.c6),new A.q5(x,x,y.B))
w.bCO(d)
return w},
b73:function b73(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
ctP:function ctP(d){this.a=d},
ctQ:function ctQ(d){this.a=d},
ctR:function ctR(d){this.a=d},
ctO:function ctO(d){this.a=d},
ctS:function ctS(d){this.a=d},
i44(d,e){var x=y.N
x=new B.b74(d,e,A.S(x,y.e),A.S(x,y.z))
x.bCP(d,e)
return x},
b74:function b74(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
ctV:function ctV(d){this.a=d},
ctW:function ctW(d){this.a=d},
ctX:function ctX(d){this.a=d},
ctY:function ctY(d){this.a=d},
ctZ:function ctZ(d){this.a=d},
cu_:function cu_(d){this.a=d},
cu0:function cu0(d){this.a=d},
cu1:function cu1(d){this.a=d},
hhK(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.V(A.bd("IndexedDB not available"))
return C.xo.Hx(x,"ngmy_doc_share_v1",new B.fyu(),1)},
iaN(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.c6(d))
if(y.J.b(d))return new Uint8Array(A.c6(J.ev(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.c6(A.vU(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.c6(d))
if(typeof d=="string")try{x=C.cN.aN(d)
return x}catch(w){return v}return v},
SL(d,e){return B.ird(d,e)},
ird(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$SL=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aQn
x=7
return A.b(o==null?$.aQn=B.hhK():o,$async$SL)
case 7:s=g
r=new Uint8Array(A.c6(e))
q=J.mA(s,"blobs","readwrite")
C.iF.ms(J.mz(q,"blobs"),r,d)
x=8
return A.b(J.oP(q),$async$SL)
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
return A.i($async$SL,w)},
SK(d){return B.irc(d)},
irc(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$SK=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aQn
x=7
return A.b(o==null?$.aQn=B.hhK():o,$async$SK)
case 7:s=f
r=J.mA(s,"blobs","readonly")
x=8
return A.b(C.iF.yp(J.mz(r,"blobs"),d),$async$SK)
case 8:q=f
x=9
return A.b(J.oP(r),$async$SK)
case 9:o=B.iaN(q)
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
return A.i($async$SK,w)},
aiW(d){return B.irb(d)},
irb(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$aiW=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aQn
x=7
return A.b(p==null?$.aQn=B.hhK():p,$async$aiW)
case 7:s=f
r=J.mA(s,"blobs","readwrite")
C.iF.H1(J.mz(r,"blobs"),d)
x=8
return A.b(J.oP(r),$async$aiW)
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
return A.i($async$aiW,w)},
fyu:function fyu(){},
idv(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.brW(w,v))}return u},
hK1(d,e){var x,w={},v=A.aZe("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.fZO(w,v,e)
C.xq.pe(v,"change",new B.fZQ(w,v,!1))
C.xq.pe(v,"cancel",new B.fZP(w))
$.eJ.mV()
v.click()
A.bO(C.an0,new B.fZN(w),y.H)},
fZO:function fZO(d,e,f){this.a=d
this.b=e
this.c=f},
fZQ:function fZQ(d,e,f){this.a=d
this.b=e
this.c=f},
fZP:function fZP(d){this.a=d},
fZN:function fZN(d){this.a=d},
Ea(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Ea=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd4()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gV7()?3:4
break
case 3:x=5
return A.b(B.hEw(e,d,s,!0,!1,f,g,h,!1,i),$async$Ea)
case 5:x=1
break
case 4:x=6
return A.b(B.Sn(d,s,f,g,h,i),$async$Ea)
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
return A.b(B.JF(s,d),$async$Ea)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.ftM(s,d),$async$Ea)
case 14:x=12
return A.b(r.hEw(q,p,o,n,m,l,k,j,a1,i),$async$Ea)
case 12:x=8
break
case 10:x=15
return A.b(A.a8(e,!1).cg(A.ek(new B.h_2(s,i,d,f,g,h),!1,null,y.H)),$async$Ea)
case 15:x=8
break
case 11:x=16
return A.b(A.a8(e,!1).cg(A.ek(new B.h_3(s,i,d,f,g,h),!1,null,y.H)),$async$Ea)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$Ea,w)},
Sn(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$Sn=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b22(e),$async$Sn)
case 3:u=k
x=4
return A.b(B.arD(d,e,!1),$async$Sn)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.JF(e,d),$async$Sn)
case 7:if(k){v=D.aeg
x=1
break}x=8
return A.b(B.WK(e),$async$Sn)
case 8:v=t?D.Y_:D.aeh
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b20(d,e)){v=D.aeg
x=1
break}x=11
return A.b(B.WK(e),$async$Sn)
case 11:v=t?D.Y_:D.aeh
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hcw(d,e)){v=D.aeg
x=1
break}x=14
return A.b(B.WK(e),$async$Sn)
case 14:v=D.Y_
x=1
break
case 13:v=t?D.Y_:D.aeh
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Sn,w)},
ftM(d,e){var x=0,w=A.j(y.y),v
var $async$ftM=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b20(e,d)){v=!1
x=1
break}x=3
return A.b(B.b22(d),$async$ftM)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ftM,w)},
hEw(d,e,f,g,h,i,j,k,l,m){return A.a8(d,!1).cg(A.ek(new B.fB3(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hyK(d,e,f,g,h,i,j){return new B.a06(e,j,d,g,h,i,f,null)},
fDa(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fDa=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fDd(A.Q(d).ax.a===C.H,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fDa)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fDa,w)},
fDF(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fDF=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
r=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fDH(A.Q(d).ax.a===C.H,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fDF)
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
return A.i($async$fDF,w)},
hhW(d,e,f,g){var x=null,w=A.W(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aQ
return A.bC(x,new A.b8(4,A.p(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
fRv(d,e){var x=0,w=A.j(y.H),v
var $async$fRv=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.WK(e),$async$fRv)
case 3:if(d.e==null){x=1
break}A.a8(d,!1).eb()
case 1:return A.h(v,w)}})
return A.i($async$fRv,w)},
h_2:function h_2(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
h_3:function h_3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aec:function aec(d,e){this.a=d
this.b=e},
fB3:function fB3(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a06:function a06(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aBW:function aBW(){this.c=this.a=this.d=null},
dfq:function dfq(d,e){this.a=d
this.b=e},
dfn:function dfn(d){this.a=d},
dfp:function dfp(d){this.a=d},
dfo:function dfo(d){this.a=d},
dfs:function dfs(){},
dfr:function dfr(d){this.a=d},
aeG:function aeG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEu:function aEu(d,e){this.a=d
this.b=e},
aHB:function aHB(d,e,f){this.a=d
this.b=e
this.c=f},
fDd:function fDd(d,e,f){this.a=d
this.b=e
this.c=f},
fDb:function fDb(d){this.a=d},
fDc:function fDc(d,e,f){this.a=d
this.b=e
this.c=f},
fDH:function fDH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fDG:function fDG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cfQ(d,e,f,g,h){return B.i_a(d,e,f,g,h)},
i_a(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$cfQ=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a2(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.h3(r.dW(d,new B.cfR(s,e,h,g,f,q),y.g),y.l),$async$cfQ)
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
return A.i($async$cfQ,w)},
b1Y(d,e,f,g,h){return B.i_b(d,e,f,g,h)},
i_b(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1Y=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.awY("GET",d)
o=A.bHE()
if(o==null)o=new A.Ii(A.a([],y.W))
x=7
return A.b(o.fl(0,s).d5(0,C.Ho),$async$b1Y)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DL(),$async$b1Y)
case 8:q=j
if(J.aa(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.CF(q,h,o,e,f,"Received via QR")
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
return A.i($async$b1Y,w)},
b1X(d){return B.i_8(d)},
i_8(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b1X=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uE(d,null).d5(0,C.qO),$async$b1X)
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
return A.i($async$b1X,w)},
cfP(d){return B.i_9(d)},
i_9(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$cfP=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uE(d,null).d5(0,C.qR),$async$cfP)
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
return A.i($async$cfP,w)},
cfR:function cfR(d,e,f,g,h,i){var _=this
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
JD(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=A.af("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
i_g(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.Z(t,u))return B.JD(C.a.aX(t,u.length))}return null},
i_h(d){var x=B.JD(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
i_c(){var x,w=$.ob(),v=J.eF(5,y.S)
for(x=0;x<5;++x)v[x]=w.aL(10)
return C.d.i5(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(24)]},
a8S(d){return B.i_d(d)},
i_d(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a8S=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fr(d,null,!1,C.bP),$async$a8S)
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
return A.i($async$a8S,w)},
a8T(d,e){return B.i_e(d,e)},
i_e(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a8T=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.iR(d,e,!1,!1,C.d4,null),$async$a8T)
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
return A.i($async$a8T,w)},
CE(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$CE=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$CE)
case 3:u=f
t=C.a.i(i)
s=A.aZ(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.JD(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a8U(r),$async$CE)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a8S("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$CE)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.JD(J.m(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aF("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$CE)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.i_c()
x=14
return A.b(B.a8U(m),$async$CE)
case 14:if(f!=null){x=12
break}l=new A.Y(Date.now(),0,!1).ac().al()
x=15
return A.b(B.a8T("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CE)
case 15:k=f
x=16
return A.b(B.a8T("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$CE)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aF("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$CE)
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
return A.i($async$CE,w)},
a8U(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a8U=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.JD(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a8S("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a8U)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.m(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8U,w)},
a8V(d,e,f,g){return B.i_i(d,e,f,g)},
i_i(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a8V=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a2(d)
if(g.gar(d)){v=!1
x=1
break}r=B.JD(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a8U(r),$async$a8V)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cL(d,0,new B.cfX())>1048576||g.aS(d,new B.cfY())){v=B.FL(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a95("myCode",d,a0),$async$a8V)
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
v=B.FL(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b25(u,g.gI(d),a0),$async$a8V)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.ob().aL(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dW(d,new B.cfZ(),i)
h=A.A(h,h.$ti.k("ak.E"))
x=6
return A.b(B.b1Z(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],i,y.z),q),$async$a8V)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8V,w)},
FL(d,e,f,g,h){return B.i_f(d,e,f,g,h)},
i_f(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FL=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$FL)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cL(a6)
k=l.cL(a6,0,new B.cfT())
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
a1=B.JH(a9,q)
a0=new A.Lu(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$FL)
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
return A.b(new A.aco(a1.a,a4,"media",a1.d,a2).AO(m,n,new A.F1(!0,q.c)),$async$FL)
case 12:J.bR(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a5(0),$async$FL)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aT8(r),$async$FL)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dW(a6,new B.cfU(),e)
a1=A.A(a1,a1.$ti.k("ak.E"))
x=19
return A.b(B.b1Z(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],e,d),a8),$async$FL)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aT8(r),$async$FL)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FL,w)},
b1Z(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b1Z=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a8S(t),$async$b1Z)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b9(r,new B.cfS(),y.P)
r=A.A(r,r.$ti.k("ak.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a8T(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1Z,w)},
OQ(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$OQ=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a8S("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$OQ)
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
return A.b(B.b2_(k,a0),$async$OQ)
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
return A.b(B.b24(h),$async$OQ)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.WR(g,a0),$async$OQ)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.aa(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("L.E")
e=A.A(new A.X(r,new B.cfV(),q),n)
d=A.A(new A.X(r,new B.cfW(),q),n)
q=A.A(e,y.P)
C.d.u(q,A.cF(d,0,A.ds(50,"count",y.S),A.U(d).c))
x=11
return A.b(B.a8T("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$OQ)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$OQ,w)},
b2_(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b2_=A.e(function(f,g){if(f===1)return A.f(g,w)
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
break}i=B.ivt(k,j)
C.d.u(s,i)
x=5
return A.b(B.E8(l,m,"Received via My Code",t,e,i),$async$b2_)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aT8(s),$async$b2_)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b2_,w)},
cfX:function cfX(){},
cfY:function cfY(){},
cfZ:function cfZ(){},
cfT:function cfT(){},
cfU:function cfU(){},
cfS:function cfS(){},
cfV:function cfV(){},
cfW:function cfW(){},
h__(d,e){var x=0,w=A.j(y.H)
var $async$h__=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a8(d,!1).cg(A.ek(new B.h_0(e),!1,null,y.H)),$async$h__)
case 2:return A.h(null,w)}})
return A.i($async$h__,w)},
bHa(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bHa=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ca(e)){v=!1
x=1
break}x=3
return A.b(A.a8(d,!1).cg(A.ek(new B.h_1(g,e,f),!1,null,y.y)),$async$bHa)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bHa,w)},
h_0:function h_0(d){this.a=d},
h_1:function h_1(d,e,f){this.a=d
this.b=e
this.c=f},
WH:function WH(d,e){this.c=d
this.a=e},
aFP:function aFP(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
dZb:function dZb(d,e){this.a=d
this.b=e},
WL:function WL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFS:function aFS(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
e_k:function e_k(d){this.a=d},
e_l:function e_l(d){this.a=d},
e_m:function e_m(d){this.a=d},
e_j:function e_j(d,e){this.a=d
this.b=e},
e_n:function e_n(d){this.a=d},
e_o:function e_o(d){this.a=d},
e_p:function e_p(d,e){this.a=d
this.b=e},
e_q:function e_q(d,e){this.a=d
this.b=e},
e_r:function e_r(d,e){this.a=d
this.b=e},
e_s:function e_s(d){this.a=d},
e_v:function e_v(){},
e_t:function e_t(d){this.a=d},
e_u:function e_u(d,e){this.a=d
this.b=e},
bm6:function bm6(){},
WI:function WI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFQ:function aFQ(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
dZc:function dZc(d){this.a=d},
dZd:function dZd(d){this.a=d},
hcx(d){var x=d.ij
if(x>=0)return C.n.M(x)
return 10},
i_k(d){var x=d.la
if(x>=0)return x
return 4.99},
i_j(d){var x=d.lV,w=y.N
w=x.j6(x,new B.cg0(),w,w)
return w},
htN(d){var x=d.kK,w=y.N
w=x.j6(x,new B.cg1(),w,w)
return w},
b22(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b22=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b22)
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
return A.i($async$b22,w)},
a8X(d,e){var x=0,w=A.j(y.H),v,u
var $async$a8X=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a8X)
case 4:x=3
return A.b(g.aF("String","ngmy_doc_share_path_"+u,e),$async$a8X)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a8X,w)},
WK(d){var x=0,w=A.j(y.H),v,u
var $async$WK=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$WK)
case 4:x=3
return A.b(f.U(0,"ngmy_doc_share_path_"+u),$async$WK)
case 3:case 1:return A.h(v,w)}})
return A.i($async$WK,w)},
hcw(d,e){var x,w,v
if(B.i_k(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.i_j(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bm(w)
return v!=null&&v.ca(new A.Y(Date.now(),0,!1))},
b20(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.htN(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bm(x)
return w!=null&&w.ca(new A.Y(Date.now(),0,!1))},
htO(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a4(B.htN(d),x,x)
x=w.h(0,t)
v=A.bm(x==null?"":x)
u=v!=null&&v.ca(new A.Y(Date.now(),0,!1))?v:new A.Y(Date.now(),0,!1)
w.n(0,t,u.bO(A.dG(f,0,0,0,0,0).a).ac().al())
d.kK=w},
arE(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$arE=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$arE)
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
return A.i($async$arE,w)},
arF(d){var x=0,w=A.j(y.H),v,u,t
var $async$arF=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.arE(d),$async$arF)
case 3:u=f
x=5
return A.b(A.aB(),$async$arF)
case 5:x=4
return A.b(f.aF("Int","ngmy_doc_share_usage_"+t,u+1),$async$arF)
case 4:case 1:return A.h(v,w)}})
return A.i($async$arF,w)},
arD(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$arD=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hcx(d)
if(u<=0){v=!1
x=1
break}if(B.hcw(d,e)){v=!1
x=1
break}x=3
return A.b(B.arE(e),$async$arD)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arD,w)},
b21(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b21=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.JF(e,d),$async$b21)
case 3:if(g){v=-1
x=1
break}u=B.hcx(d)
if(u<=0){v=-1
x=1
break}if(B.hcw(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.arE(e),$async$b21)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b21,w)},
cg3(d,e,f){var x=0,w=A.j(y.y),v
var $async$cg3=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.JF(e,d),$async$cg3)
case 3:if(h){v=!1
x=1
break}v=B.arD(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cg3,w)},
cg2(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cg2=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
x=3
return A.b(B.cg3(d,u,i.gV7()),$async$cg2)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cg2,w)},
a8W(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a8W=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
if(i.gV7()){v=!0
x=1
break}if(B.b20(d,u)){v=!0
x=1
break}x=5
return A.b(A.lU(u,C.Vk),$async$a8W)
case 5:x=k?3:4
break
case 3:B.htO(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a8W)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lu(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.Vk,"Doc Share for Organizations"),$async$a8W)
case 7:if(!k){v=!1
x=1
break}B.htO(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a8W)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8W,w)},
cg0:function cg0(){},
cg1:function cg1(){},
h_Z(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$h_Z=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$h_Z)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fpM.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i1([r],e.c))
s.toString
$.fpM.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$h_Z,w)},
ixW(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fpM.bq($.fpM,new B.h00(d))},
h00:function h00(d){this.a=d},
frv(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$frv=A.e(function(g,h){if(g===1)return A.f(h,w)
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
return A.b(A.bO(C.jX,null,y.H),$async$frv)
case 3:C.BF.fv(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eJ.mV()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$frv,w)},
ahR(d,e,f){var x=0,w=A.j(y.H),v
var $async$ahR=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fqu.n(0,d,new B.adU(A.bA(e,!0,v)))
x=3
return A.b(A.aB(),$async$ahR)
case 3:x=2
return A.b(h.aF("String",d+"_manifest",C.R.au(A.J(["parts",e,"size",f],v,y.C),null)),$async$ahR)
case 2:return A.h(null,w)}})
return A.i($async$ahR,w)},
ahM(d){return B.ify(d)},
ify(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ahM=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fqu.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$ahM)
case 3:u=j.aZ(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.R.aM(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ca(s)){v=null
x=1
break}o=J.b9(s,new B.fvs(),y.N)
n=A.A(o,o.$ti.k("ak.E"))
r=n
o=A.aU(J.t(t,"size"))
m=o==null?null:C.h.M(o)
q=m==null?0:m
p=new B.adU(r)
$.fqu.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$ahM,w)},
Se(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$Se=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.c6(e))
$.Hq.n(0,d,u)
x=3
return A.b(B.SL(d,u),$async$Se)
case 3:t=g
if(!t)$.am.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Se,w)},
aQK(d){return B.ifw(d)},
ifw(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQK=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.Hq.h(0,d)
if(n!=null&&!C.aG.gar(n)){v=n
x=1
break}x=3
return A.b(B.SK(d),$async$aQK)
case 3:p=f
if(p!=null&&!C.aG.gar(p)){$.Hq.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aQK)
case 4:s=f
r=A.aZ(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cN.aN(r)
x=!J.ca(q)?9:10
break
case 9:B.Se(d,q)
x=11
return A.b(J.fI(s,d),$async$aQK)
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
return A.i($async$aQK,w)},
ibh(d){if(d==null)return A.fz(null,y.K)
if(y.J.b(d))return A.fz(new Uint8Array(A.c6(J.ev(d,0,null))),y.K)
if(y.D.b(d))return A.fz(new Uint8Array(A.c6(d)),y.K)
if(y.Q.b(d))return A.fz(new Uint8Array(A.c6(A.vU(d,0,null))),y.K)
if(y.I.b(d))return A.fz(new Uint8Array(A.c6(d)),y.K)
return A.fz(null,y.K)},
a3E(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a3E=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bn($.bF,y.cf)
t=new A.c5(u,y.aW)
s=y.aK
A.fH(r,"loadend",new B.fBh(r,t),!1,s)
A.fH(r,"error",new B.fBi(t),!1,s)
r.readAsArrayBuffer(d)
v=u.hW(0,C.Pf,new B.fBj())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a3E,w)},
aR2(d,e,f){return B.ihT(d,e,f)},
ihT(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aR2=A.e(function(g,a0){if(g===1){t.push(a0)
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
return A.b(B.a3E(i),$async$aR2)
case 10:p=a0
if(p==null||p.length===0){$.am.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.aa(j)
x=11
return A.b(B.SL(o,p),$async$aR2)
case 11:n=a0
if(!n){$.am.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bR(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.aa(j)===0){x=1
break}x=12
return A.b(B.ahR(k,j,s),$async$aR2)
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
return A.i($async$aR2,w)},
aR1(d,e,f){return B.ihS(d,e,f)},
ihS(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aR1=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aR2(d,e,f),$async$aR1)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a3E(f),$async$aR1)
case 10:r=h
if(r==null||r.length===0){$.am.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.Hq.n(0,s,r)
$.Sw.n(0,s,r)
x=11
return A.b(B.Se(s,r),$async$aR1)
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
return A.i($async$aR1,w)},
CF(d,e,f,g,h,i){return B.i_t(d,e,f,g,h,i)},
i_t(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$CF=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.d6.aL(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jP(p,q,o,n,new A.Y(Date.now(),0,!1).ac().al(),a0,f,B.b28(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.Se(s,d),$async$CF)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$CF)
case 10:r=a2
x=11
return A.b(r.aF("String",s,C.cP.gcm().aN(d)),$async$CF)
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
return A.b(B.Bv(e),$async$CF)
case 12:j=a2
J.bR(j,m)
x=13
return A.b(B.HA(e,j),$async$CF)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$CF,w)},
WM(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$WM=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.Bv(d),$async$WM)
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
k=B.htQ(n,null,l)
l=o.size
l.toString
j=new A.Y(Date.now(),0,!1).ac().al()
i=new B.jP(m,n,k,l,j,"From folder",null,B.b28(),null)
$.aif.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a3E(o),$async$WM)
case 7:g=a1
x=g!=null&&!C.aG.gar(g)?8:10
break
case 8:$.Hq.n(0,h,g)
$.Sw.n(0,h,g)
B.Se(h,g)
x=9
break
case 10:x=11
return A.b(B.aR1(d,m,o),$async$WM)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.H)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.HA(d,t),$async$WM)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WM,w)},
hcB(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hcB=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.htQ(r,C.d.gak(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.JG(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aG.gar(s)){v=B.CF(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hcB,w)},
JG(d,e,f,g,h,i){return B.i_s(d,e,f,g,h,i)},
i_s(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$JG=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.d6.aL(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.Lu(A.ds(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$JG)
case 8:if(!a6){x=7
break}m=j.gN(0)
if(J.ca(m)){x=6
break}J.fs(n,m)
o+=J.aa(m)
case 9:if(!(J.aa(n)>=1048576)){x=10
break}l=new Uint8Array(A.c6(J.Tn(n,0,1048576)))
h=n
h.$flags&1&&A.aj(h,18)
A.ka(0,1048576,J.aa(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.SL(k,l),$async$JG)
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
return A.b(j.a5(0),$async$JG)
case 12:x=s.pop()
break
case 5:x=J.aa(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.SL(k,new Uint8Array(A.c6(n))),$async$JG)
case 15:J.bR(q,k)
case 14:if(J.aa(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.ahR(r,q,g),$async$JG)
case 16:f=new B.jP(i,a1,a0,g,new A.Y(Date.now(),0,!1).ac().al(),a2,null,B.b28(),null)
x=17
return A.b(B.Bv(d),$async$JG)
case 17:e=a6
J.bR(e,f)
x=18
return A.b(B.HA(d,e),$async$JG)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$JG,w)},
WO(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$WO=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.aif.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a3E(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.ahM(s),$async$WO)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.SK(u[o]),$async$WO)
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
v=A.vU(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.H)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.Sw.h(0,s)
if(i==null)i=$.Hq.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.tb(d,e),$async$WO)
case 12:i=a0
if(i!=null&&!C.aG.gar(i))$.Sw.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.vU(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WO,w)},
htQ(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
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
tb(d,e){return B.i_u(d,e)},
i_u(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$tb=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.Sw.h(0,f)
if(e==null)e=$.Hq.h(0,f)
if(e!=null&&!C.aG.gar(e)){v=e
x=1
break}s=$.aif.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a3E(s),$async$tb)
case 9:r=a3
if(r!=null&&!C.aG.gar(r)){$.Hq.n(0,f,r)
$.Sw.n(0,f,r)
B.Se(f,r)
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
return A.b(B.ahM(f),$async$tb)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.adQ(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.SK(g[l]),$async$tb)
case 16:k=a3
if(k!=null&&!C.aG.gar(k))n.K(0,k)
case 14:g.length===m||(0,A.H)(g),++l
x=13
break
case 15:r=n.a8b()
if(!C.aG.gar(r)){$.Hq.n(0,f,r)
$.Sw.n(0,f,r)
v=r
x=1
break}$.am.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aQK(f),$async$tb)
case 17:j=a3
if(j!=null&&!C.aG.gar(j)){$.Sw.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.WO(a0,a1,0,g),$async$tb)
case 20:i=a3
if(i!=null&&!C.aG.gar(i)){h=new Uint8Array(A.c6(i))
$.Hq.n(0,f,h)
$.Sw.n(0,f,h)
B.Se(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$tb,w)},
i_x(d){var x,w,v=$.aif.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
i_y(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i1([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
i_v(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
arL(d,e,f,g,h){return B.i_w(d,e,f,g,h)},
i_w(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$arL=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.aif.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a3E(s),$async$arL)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.tb(g,e),$async$arL)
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
return A.b(n.jj(d).AO(h,r,new A.F1(!0,e.c)),$async$arL)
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
return A.i($async$arL,w)},
htS(d,e,f,g,h){var x,w,v,u,t=$.htR
$.htR=t+1
x=Date.now()
w=""+1000*x+"_"+C.d6.aL(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.cge.n(0,t,new B.byY(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.adQ(u)))
return t},
hcC(d){var x=0,w=A.j(y.H)
var $async$hcC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hcC,w)},
JH(d,e){var $async$JH=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.aif.h(0,h)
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
return A.qL(B.WO(d,e,p,o<q?o:q),$async$JH,w)
case 8:n=a1
x=n!=null&&!C.aG.gar(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qL(A.H_(n),$async$JH,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qL(B.ahM("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$JH,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qL(B.SK(h[l]),$async$JH,w)
case 18:k=a1
x=k!=null&&!C.aG.gar(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qL(A.H_(k),$async$JH,w)
case 21:case 20:case 16:h.length===r||(0,A.H)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qL(B.tb(d,e),$async$JH,w)
case 22:j=a1
x=j!=null&&!C.aG.gar(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qL(A.H_(A.vU(j,p,o<i?o:i)),$async$JH,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qL(null,0,w)
case 2:return A.qL(t.at(-1),1,w)}})
var x=0,w=A.hD9($async$JH,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hFl(w)},
b2a(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b2a=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.cge.h(0,d)
if(t==null||J.ca(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a6s(),$async$b2a)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b2a,w)},
WN(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$WN=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cge.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a6s(),$async$WN)
case 3:u=r.w
if(u.length===0||r.z<=0){$.am.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.ahR(r.c,u,r.z),$async$WN)
case 4:t=new B.jP(r.b,r.d,r.e,r.z,new A.Y(Date.now(),0,!1).ac().al(),r.f,r.r,B.b28(),null)
u=r.a
x=5
return A.b(B.Bv(u),$async$WN)
case 5:s=f
J.bR(s,t)
x=6
return A.b(B.HA(u,s),$async$WN)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WN,w)},
a92(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a92=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cge.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.aiW(u[s]),$async$a92)
case 6:case 4:u.length===t||(0,A.H)(u),++s
x=3
break
case 5:r.x.a6(0)
case 1:return A.h(v,w)}})
return A.i($async$a92,w)},
cgg(d,e,f){var x=0,w=A.j(y.H)
var $async$cgg=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bE3(d,e,f),$async$cgg)
case 2:return A.h(null,w)}})
return A.i($async$cgg,w)},
cgh(d,e,f){var x=0,w=A.j(y.H)
var $async$cgh=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bE4(d,e,f),$async$cgh)
case 2:return A.h(null,w)}})
return A.i($async$cgh,w)},
FM(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FM=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Bv(d),$async$FM)
case 2:p=g
J.mS(p,new B.cgf(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.Hq.U(0,v)
$.aif.U(0,e)
x=3
return A.b(B.ahM(v),$async$FM)
case 3:u=g
$.fqu.U(0,v)
x=4
return A.b(A.aB(),$async$FM)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FM)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FM)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.aiW(s[q]),$async$FM)
case 12:case 10:s.length===r||(0,A.H)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.aiW(v),$async$FM)
case 13:x=14
return A.b(B.HA(d,p),$async$FM)
case 14:return A.h(null,w)}})
return A.i($async$FM,w)},
b29(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b29=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.tb(d,e),$async$b29)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.frv(t,A.aE(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b29,w)},
Bv(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$Bv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$Bv)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.aZ(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.R.aM(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b9(u,new B.fBk(),y.U)
r=A.A(r,r.$ti.k("ak.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$Bv,w)},
HA(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$HA=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$HA)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b9(e,new B.fFM(),y.P)
t=A.A(t,t.$ti.k("ak.E"))
x=3
return A.b(v.aF("String","ngmy_doc_share_index_v1_"+u,C.R.au(t,null)),$async$HA)
case 3:return A.h(null,w)}})
return A.i($async$HA,w)},
bE3(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bE3=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bv(d),$async$bE3)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fzw(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aGL(f))
x=4
return A.b(B.HA(d,u),$async$bE3)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bE3,w)},
bE4(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bE4=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bv(d),$async$bE4)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fzx(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cPq(f))
x=4
return A.b(B.HA(d,u),$async$bE4)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bE4,w)},
adU:function adU(d){this.a=d},
fvs:function fvs(){},
fBh:function fBh(d,e){this.a=d
this.b=e},
fBi:function fBi(d){this.a=d},
fBj:function fBj(){},
cgf:function cgf(d){this.a=d},
byY:function byY(d,e,f,g,h,i,j,k,l){var _=this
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
fBk:function fBk(){},
fFM:function fFM(){},
fzw:function fzw(d){this.a=d},
fzx:function fzx(d){this.a=d},
a93(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a93=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aS(d,new B.cgk())?3:4
break
case 3:x=5
return A.b(B.b2b(d,e),$async$a93)
case 5:u=g
if(u!=null){t=u.c
B.OS(d,u.b,e,t)}v=u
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
return A.b(B.b26(s),$async$a93)
case 10:case 9:if(g){v=new A.Rz(1,D.V_,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.WP(d,e),$async$a93)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.WU(!0,!0,d,e),$async$a93)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.OS(d,D.AL,e,t)
v=new A.Rz(p,D.AL,t)
x=1
break}v=B.cgj(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a93,w)},
WP(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$WP=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a95(null,d,e),$async$WP)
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
return A.b(B.b25(p,d.length,e),$async$WP)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cgh(e,C.d.gH(d).a,r.b),$async$WP)
case 7:case 6:q=r.a
x=8
return A.b(B.OS(d,D.V_,e,q),$async$WP)
case 8:v=new A.Rz(d.length,D.V_,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WP,w)},
WQ(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$WQ=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.Z(d.c,"video/")||d.n1(D.n6)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a94(d,e),$async$WQ)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.cgc(s,d,e,t),$async$WQ)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b26(t),$async$WQ)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.tb(e,d),$async$WQ)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.WP(A.a([d],y.r),e),$async$WQ)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WQ,w)},
WS(){var x=0,w=A.j(y.H)
var $async$WS=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.hcv(),$async$WS)
case 2:x=3
return A.b(B.aTu(),$async$WS)
case 3:return A.h(null,w)}})
return A.i($async$WS,w)},
a94(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a94=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b28()
x=3
return A.b(B.cgg(e,d.a,u),$async$a94)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a94,w)},
OS(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$OS=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.V_&&C.a.Z(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aX(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a94(p,f),$async$OS)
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
return A.b(B.cgb(o,p,u,f),$async$OS)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.cgc(o,p,f,t),$async$OS)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.cga(o,u,p,f),$async$OS)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.H)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$OS,w)},
b2b(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b2b=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cgi(e,d),$async$b2b)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.WU(!1,!0,d,e),$async$b2b)
case 4:u=g
if(u!=null){t=u.b
v=new A.Rz(u.a,D.AL,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b2b,w)},
cgi(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cgi=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.WO(d,s,0,1),$async$cgi)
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
return A.i($async$cgi,w)},
cgj(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$cgj=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a95(null,d,e),$async$cgj)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.htP(u)
if(t.length>800){v=null
x=1
break}v=new A.Rz(d.length,D.e3E,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cgj,w)},
arM(d,e,f){return B.i_B(d,e,f)},
i_B(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$arM=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.dx(g,"\ufeff"))g=J.oc(g,1)
x=B.hcA(g)?3:4
break
case 3:x=5
return A.b(B.cgd(g),$async$arM)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.dx(g,"NGMYDOCSYNC4|")){s=C.a.i(J.oc(g,13))
try{k=B.FN(d,a0,s)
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
return A.b(B.b24(q),$async$arM)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WR(p,a0)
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
case 11:case 7:if(J.dx(g,"NGMYDOCSYNC0|"))try{n=B.hcz(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WR(n,a0)
v=k
x=1
break}catch(a1){m=A.ac(a1)
$.am.$1("[doc share inline qr] "+A.v(m))
v=null
x=1
break}if(J.dx(g,"N2|")){v=B.JI(C.a.i(J.oc(g,3)),d,a0)
x=1
break}if(J.dx(g,"NGMYDOCSYNC2|")){v=B.JI(C.a.i(J.oc(g,13)),d,a0)
x=1
break}i=A.af("https?://\\S+",!0,!1,!1,!1).cE(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c9(k,"/"))h=C.a.az(k,0,k.length-1)
else h=k
v=B.JI(h,d,a0)
x=1
break}if(J.er(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.WR(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arM,w)},
JI(d,e,f){return B.i_z(d,e,f)},
i_z(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$JI=A.e(function(a3,a4){if(a3===1){t.push(a4)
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
return A.b(B.b1X(r),$async$JI)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b1X(A.cI(s,0,null)),$async$JI)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ca(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.m(g==null?"":g)
x=11
return A.b(B.cfQ(o,r,a1,n,a2),$async$JI)
case 11:m=a4
x=J.ca(m)?12:13
break
case 12:x=14
return A.b(B.cfP(q),$async$JI)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.WR(l,a2),$async$JI)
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
return A.i($async$JI,w)},
a95(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a95=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aJ(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gN(u)
x=5
return A.b(B.tb(f,r),$async$a95)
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
return A.i($async$a95,w)},
WR(d,e){return B.i_A(d,e)},
i_A(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$WR=A.e(function(a4,a5){if(a4===1){t.push(a5)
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
return A.b(B.CF(i,a3,d,k,l,o),$async$WR)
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
return A.i($async$WR,w)},
OR:function OR(d,e){this.a=d
this.b=e},
cgk:function cgk(){},
a3e(d){var x=A.Q(d).ax.a===C.H,w=x?D.ak4:D.ahv,v=x?D.alY:C.c,u=x?C.aQ:C.a_,t=x?C.bQ:C.ao,s=x?D.aj1:C.bo
return new A.aIS([w,s,v,u,t,x?C.fs:C.bW])},
hKR(d,e){var x=e?C.w.j(0.72):C.ba
return A.cp(null,x,!0,null,new B.h4m(e),d,null,!0,!0,y.N)},
cg_(d,e,f,g,h,i,j,k,l){return new B.WJ(e,l,d,f,k,j,g,h,i,null)},
a08(d,e,f,g,h,i,j){return new B.bgD(g,h,j,e,i,d,f,null)},
h4m:function h4m(d){this.a=d},
a05:function a05(d,e){this.c=d
this.a=e},
aBV:function aBV(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
dfm:function dfm(d){this.a=d},
dfk:function dfk(d){this.a=d},
dfl:function dfl(d){this.a=d},
byz:function byz(){},
WJ:function WJ(d,e,f,g,h,i,j,k,l,m){var _=this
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
aFR:function aFR(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
e_i:function e_i(d){this.a=d},
dZG:function dZG(d,e){this.a=d
this.b=e},
dZH:function dZH(d,e){this.a=d
this.b=e},
dZf:function dZf(d,e,f){this.a=d
this.b=e
this.c=f},
dZe:function dZe(d){this.a=d},
dZg:function dZg(d,e){this.a=d
this.b=e},
dZl:function dZl(d,e,f){this.a=d
this.b=e
this.c=f},
dZk:function dZk(d){this.a=d},
e_6:function e_6(d,e){this.a=d
this.b=e},
e_7:function e_7(d){this.a=d},
dZD:function dZD(d,e,f){this.a=d
this.b=e
this.c=f},
dZA:function dZA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dZj:function dZj(d){this.a=d},
dZL:function dZL(d){this.a=d},
dZK:function dZK(){},
dZp:function dZp(d){this.a=d},
e_3:function e_3(d,e){this.a=d
this.b=e},
e_4:function e_4(d,e){this.a=d
this.b=e},
e_5:function e_5(d,e){this.a=d
this.b=e},
dZB:function dZB(d,e){this.a=d
this.b=e},
dZC:function dZC(d,e){this.a=d
this.b=e},
dZX:function dZX(d,e){this.a=d
this.b=e},
dZT:function dZT(d){this.a=d},
dZS:function dZS(d){this.a=d},
dZU:function dZU(){},
dZV:function dZV(){},
dZW:function dZW(d,e){this.a=d
this.b=e},
dZY:function dZY(){},
dZZ:function dZZ(d){this.a=d},
dZR:function dZR(d,e){this.a=d
this.b=e},
dZM:function dZM(d){this.a=d},
dZN:function dZN(d){this.a=d},
dZO:function dZO(d){this.a=d},
dZP:function dZP(d){this.a=d},
dZQ:function dZQ(d){this.a=d},
dZm:function dZm(){},
dZn:function dZn(d){this.a=d},
dZo:function dZo(d,e){this.a=d
this.b=e},
dZi:function dZi(d,e){this.a=d
this.b=e},
dZh:function dZh(d,e,f){this.a=d
this.b=e
this.c=f},
dZE:function dZE(d){this.a=d},
dZF:function dZF(d,e,f){this.a=d
this.b=e
this.c=f},
dZy:function dZy(d,e){this.a=d
this.b=e},
dZu:function dZu(d){this.a=d},
dZr:function dZr(d,e,f){this.a=d
this.b=e
this.c=f},
dZv:function dZv(d){this.a=d},
dZw:function dZw(d){this.a=d},
dZx:function dZx(){},
dZz:function dZz(d,e){this.a=d
this.b=e},
dZs:function dZs(d){this.a=d},
dZq:function dZq(d,e,f){this.a=d
this.b=e
this.c=f},
dZt:function dZt(){},
dZJ:function dZJ(d){this.a=d},
dZI:function dZI(d,e){this.a=d
this.b=e},
e_2:function e_2(d,e){this.a=d
this.b=e},
e__:function e__(d){this.a=d},
e_0:function e_0(d,e){this.a=d
this.b=e},
e_1:function e_1(d){this.a=d},
e_f:function e_f(d){this.a=d},
e_d:function e_d(d){this.a=d},
e_e:function e_e(d){this.a=d},
e_g:function e_g(){},
e_h:function e_h(d,e){this.a=d
this.b=e},
e_9:function e_9(d,e){this.a=d
this.b=e},
e_a:function e_a(d,e,f){this.a=d
this.b=e
this.c=f},
e_8:function e_8(d,e,f){this.a=d
this.b=e
this.c=f},
e_b:function e_b(d,e){this.a=d
this.b=e},
e_c:function e_c(d,e){this.a=d
this.b=e},
aBS:function aBS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgC:function bgC(d,e,f){this.c=d
this.d=e
this.a=f},
dfi:function dfi(){},
dfj:function dfj(){},
aed:function aed(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dfG:function dfG(){},
dfF:function dfF(d){this.a=d},
a07:function a07(d,e,f){this.c=d
this.d=e
this.a=f},
aBX:function aBX(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
dfC:function dfC(d){this.a=d},
dfD:function dfD(d,e,f){this.a=d
this.b=e
this.c=f},
dfE:function dfE(d,e){this.a=d
this.b=e},
dfA:function dfA(d,e){this.a=d
this.b=e},
dfy:function dfy(d){this.a=d},
dfw:function dfw(d){this.a=d},
dft:function dft(d){this.a=d},
dfz:function dfz(d){this.a=d},
dfv:function dfv(d){this.a=d},
dfB:function dfB(d){this.a=d},
dfx:function dfx(d){this.a=d},
dfu:function dfu(d){this.a=d},
a04:function a04(d,e,f){this.c=d
this.d=e
this.a=f},
aBU:function aBU(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
dff:function dff(d){this.a=d},
dfe:function dfe(d,e){this.a=d
this.b=e},
dfg:function dfg(d){this.a=d},
dfd:function dfd(d,e){this.a=d
this.b=e},
dfh:function dfh(d){this.a=d},
dfc:function dfc(d,e){this.a=d
this.b=e},
df8:function df8(d){this.a=d},
df9:function df9(d){this.a=d},
dfa:function dfa(d,e){this.a=d
this.b=e},
dfb:function dfb(d){this.a=d},
R7:function R7(d,e,f){this.c=d
this.d=e
this.a=f},
aC_:function aC_(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
dfT:function dfT(d){this.a=d},
dfU:function dfU(d){this.a=d},
dfV:function dfV(d){this.a=d},
dfW:function dfW(d){this.a=d},
dfX:function dfX(d,e){this.a=d
this.b=e},
dfY:function dfY(d){this.a=d},
dg_:function dg_(d){this.a=d},
dfZ:function dfZ(d){this.a=d},
a09:function a09(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aBY:function aBY(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
dfP:function dfP(d,e){this.a=d
this.b=e},
dfQ:function dfQ(d,e){this.a=d
this.b=e},
dfH:function dfH(d,e,f){this.a=d
this.b=e
this.c=f},
dfI:function dfI(d){this.a=d},
dfJ:function dfJ(){},
dfO:function dfO(){},
dfK:function dfK(d,e){this.a=d
this.b=e},
dfL:function dfL(d,e){this.a=d
this.b=e},
dfM:function dfM(d,e){this.a=d
this.b=e},
dfN:function dfN(d,e){this.a=d
this.b=e},
aeb:function aeb(d,e){this.c=d
this.a=e},
df7:function df7(d){this.a=d},
a03:function a03(d){this.a=d},
aBT:function aBT(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a0a:function a0a(d,e){this.c=d
this.a=e},
aBZ:function aBZ(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
dfS:function dfS(d){this.a=d},
dfR:function dfR(d){this.a=d},
bgD:function bgD(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
i_C(){var x,w=$.ob(),v=J.eF(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"VT"+C.d.i5(v)},
OT(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$OT=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$OT)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_video_relay_v1",null,!1,C.bP),$async$OT)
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
return A.i($async$OT,w)},
a96(d){return B.i_D(d)},
i_D(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a96=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a96)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iR("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d4,null),$async$a96)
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
return A.i($async$a96,w)},
WT(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$WT=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OT(),$async$WT)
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
return A.b(B.a96(s),$async$WT)
case 4:case 1:return A.h(v,w)}})
return A.i($async$WT,w)},
WU(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$WU=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.cg(),$async$WU)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bA(f,!0,y.U)
else{t=A.U(f).k("X<1>")
u=A.A(new A.X(f,new B.cgm(),t),t.k("L.E"))}if(u.length===0){v=null
x=1
break}s=B.i_C()
t=A.U(u).k("O<1,a7<n,aF>>")
r=A.A(new A.O(u,new B.cgn(s),t),t.k("ak.E"))
x=6
return A.b(B.OT(),$async$WU)
case 6:q=i
J.aN(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=7
return A.b(B.a96(q),$async$WU)
case 7:x=8
return A.b(B.a97(r,u,g,s),$async$WU)
case 8:v=new A.bsr(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WU,w)},
arN(d){var x=0,w=A.j(y.y),v,u,t
var $async$arN=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.OT(),$async$arN)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arN,w)},
cgo(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$cgo=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.OT(),$async$cgo)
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
return A.i($async$cgo,w)},
a97(d,e,f,g){return B.i_E(d,e,f,g)},
i_E(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a97=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.m(n==null?"":n)
if(J.aa(q)===0){x=8
break}x=10
return A.b(B.arL("media",r,new B.cgl(s,e,g),f,q),$async$a97)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.WT(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a97)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.WT(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$a97)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ac(l)
$.am.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.WT(g,A.J(["ready",!1,"uploading",!1,"error",J.m(o)],y.N,y.z)),$async$a97)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a97,w)},
FN(d,e,f){return B.i_F(d,e,f)},
i_F(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FN=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.Z(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$FN)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.arN(b3),$async$FN)
case 7:if(c0){x=6
break}x=8
return A.b(A.bO(C.jh,null,g),$async$FN)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.arN(b3),$async$FN)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.OT(),$async$FN)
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
l=new A.aco(a8.a,b0,"media",a8.d,a9).O5(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b1Y(k,n,o,s,b7),$async$FN)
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
return A.b(new A.aco(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FN)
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
return A.b(B.a96(e),$async$FN)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FN,w)},
cgm:function cgm(){},
cgn:function cgn(d){this.a=d},
cgl:function cgl(d,e,f){this.a=d
this.b=e
this.c=f},
aTu(){var x=0,w=A.j(y.H),v,u
var $async$aTu=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.iax=null
v=y.H
u=A.ep(null,v)
x=2
return A.b(u,$async$aTu)
case 2:u=A.ep(null,v)
x=3
return A.b(u,$async$aTu)
case 3:u=$.hi7
u=u==null?null:u.bG(0)
x=4
return A.b(y.x.b(u)?u:A.ep(u,v),$async$aTu)
case 4:$.hi7=$.ijQ=$.ijR=null
return A.h(null,w)}})
return A.i($async$aTu,w)},
fFk(d){var x=0,w=A.j(y.H),v,u
var $async$fFk=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.aaO){x=1
break}u=new A.bn($.bF,y.d4)
d.c=new B.fFl(new A.c5(u,y.aY))
x=3
return A.b(u.hW(0,C.h3,new B.fFm()),$async$fFk)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fFk,w)},
ijL(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.i_m(x):x},
hid(d){var x=0,w=A.j(y.T),v,u,t
var $async$hid=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,13))
if(C.a.Z(u,"WR")){v=B.arP(u)
x=1
break}v=B.hcz(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hid,w)},
hic(d){var x=0,w=A.j(y.T),v,u,t
var $async$hic=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,14))
if(C.a.Z(u,"WR")){v=B.arQ(u)
x=1
break}v=B.hcz(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hic,w)},
h_I(d){var x=0,w=A.j(y.T),v
var $async$h_I=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arQ(d),$async$h_I)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$h_I,w)},
bF1(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bF1=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hic(d),$async$bF1)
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
return A.i($async$bF1,w)},
fst(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$fst=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.WN(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.CF(d.a8b(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fst,w)},
HB(d,e,f){return B.imj(d,e,f)},
imj(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$HB=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.hid(a1),$async$HB)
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
return A.b($.hMQ().aH4(D.dMB,null),$async$HB)
case 4:l=d.hi7=a4
f.a="file"
f.b="application/octet-stream"
k=new A.adQ(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bn($.bF,y.b1)
l.y=new B.fGf(f,k,new B.fGg(f,a2,k,j,a0,p),a2,j,a0,p,new A.c5(t,y.ch))
x=5
return A.b(l.a9z(0,new B.Z3(r,"offer")),$async$HB)
case 5:d=l
x=7
return A.b(l.an2(0),$async$HB)
case 7:x=6
return A.b(d.a9r(0,a4),$async$HB)
case 6:x=8
return A.b(B.fFk(l),$async$HB)
case 8:x=9
return A.b(l.art(),$async$HB)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.ijL(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.R.au(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.arR(m,h),$async$HB)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.htP(h)
case 11:v=new A.brG(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$HB,w)},
fFl:function fFl(d){this.a=d},
fFm:function fFm(){},
fGg:function fGg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fGf:function fGf(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fGe:function fGe(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ion(d){switch(d){case"new":return D.eOw
case"checking":return D.eOx
case"connected":return D.eOz
case"completed":return D.eOy
case"failed":return D.eOB
case"disconnected":return D.eOC
case"closed":return D.aTN
case"count":return D.eOA}return D.aTN},
ioo(d){switch(d){case"new":return D.aTO
case"gathering":return D.eOD
case"complete":return D.aaO}return D.aTO},
izv(d){switch(d){case"stable":return D.eOE
case"have-local-offer":return D.eOF
case"have-local-pranswer":return D.eOH
case"have-remote-offer":return D.eOG
case"have-remote-pranswer":return D.eOI
case"closed":return D.aTU}return D.aTU},
ixF(d){switch(d){case"new":return D.aTR
case"connecting":return D.aTS
case"connected":return D.aTT
case"closed":return D.aaP
case"disconnected":return D.aTQ
case"failed":return D.aTP}return D.aaP},
abm:function abm(d,e){this.a=d
this.b=e},
PR:function PR(d,e){this.a=d
this.b=e},
Z2:function Z2(d,e){this.a=d
this.b=e},
PQ:function PQ(d,e){this.a=d
this.b=e},
Ge:function Ge(d,e){this.a=d
this.b=e},
ctT:function ctT(){},
hei(d){var x=new B.Gd()
x.a=d
x.b=!0
return x},
Gd:function Gd(){this.b=this.a=$},
abl:function abl(){},
aw8:function aw8(){},
Z3:function Z3(d,e){this.a=d
this.b=e},
hcv(){var x=0,w=A.j(y.H)
var $async$hcv=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hcv,w)},
hcy(d,e,f){var x=0,w=A.j(y.T),v
var $async$hcy=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.Z(e.c,"video/")||e.n1(D.n6))){v=null
x=1
break}v=B.h_Z(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hcy,w)},
htP(d){var x,w=F.agV.a6b(C.dY.aN(d),null)
if(w.length===0){x=C.dY.aN(d)
return C.cP.gcm().aN(x)}return C.cP.gcm().aN(w)},
i_l(d){var x,w,v=C.cN.aN(d)
try{x=C.cg.cF(0,F.agU.bgE(v,!1))
return x}catch(w){x=C.cg.cF(0,v)
return x}},
hcz(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.Z(t,s))return B.i_l(C.a.aX(t,s.length))
w=e+"|"
if(C.a.Z(t,w)){x=C.a.aX(t,w.length)
try{v=C.cg.cF(0,C.cN.aN(x))
return v}catch(u){return x}}return null},
i_m(d){var x,w,v,u,t,s=A.a([],y.s)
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
i_n(){var x,w=$.ob(),v=J.eF(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"DS"+C.d.i5(v)},
b23(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b23=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bP),$async$b23)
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
return A.i($async$b23,w)},
cg4(d,e){return B.i_o(d,e)},
i_o(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$cg4=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.iR("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d4,null),$async$cg4)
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
return A.i($async$cg4,w)},
b26(d){var x=0,w=A.j(y.y),v,u,t
var $async$b26=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b23(d),$async$b26)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.m(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b26,w)},
b25(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b25=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.i_n()
r=C.a.i(f)
t=C.dY.aN(s)
x=3
return A.b(B.cg4(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cP.gcm().aN(t),"usesRemaining",999999,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$b25)
case 3:if(!h){v=null
x=1
break}v=new A.a2b("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b25,w)},
b24(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b24=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.aa(o)===0){v=null
x=1
break}x=3
return A.b(B.b23(o),$async$b24)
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
return A.i($async$b24,w)},
cg5(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$cg5=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.aa(q)===0){x=1
break}u=4
x=7
return A.b(O.bG1("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d4),$async$cg5)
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
return A.i($async$cg5,w)},
b27(d){var x=0,w=A.j(y.h),v,u,t
var $async$b27=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.JE(),$async$b27)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a4(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b27,w)},
arI(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$arI=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arI)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.aZ(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b27(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arI,w)},
arG(d,e){var x=0,w=A.j(y.H)
var $async$arG=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arG)
case 3:x=2
return A.b(g.aF("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$arG)
case 2:return A.h(null,w)}})
return A.i($async$arG,w)},
a8Z(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a8Z=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8Z)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.JE(),$async$a8Z)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dm(s)
if(q.an(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=5
return A.b(A.a8Y(s),$async$a8Z)
case 5:x=6
return A.b(B.arG(f,u),$async$a8Z)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8Z,w)},
a9_(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a9_=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a9_)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.JE(),$async$a9_)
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
return A.b(B.arG(g,q),$async$a9_)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a8Y(u),$async$a9_)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9_,w)},
a90(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a90=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a90)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.JE(),$async$a90)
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
s=B.b20(d,J.m(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a90)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.aF("String","ngmy_doc_share_school_session_"+s,C.R.au(A.J(["loginCode",q,"schoolName",J.m(t==null?"Organization":t),"loginAt",new A.Y(Date.now(),0,!1).ac().al()],p,p),null)),$async$a90)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a90,w)},
cg6(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cg6=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.aa(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$cg6)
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
return A.i($async$cg6,w)},
JF(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$JF=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cg6(d),$async$JF)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.m(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b27(t),$async$JF)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.arH(d),$async$JF)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b20(e,J.m(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.arH(d),$async$JF)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JF,w)},
arH(d){var x=0,w=A.j(y.H)
var $async$arH=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arH)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$arH)
case 2:return A.h(null,w)}})
return A.i($async$arH,w)},
b28(){var x,w=$.ob(),v=J.eF(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(32)]
return C.d.i5(v)},
a91(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hcA(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.af("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.af("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
cg9(d){return B.i_q(d)},
i_q(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$cg9=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a91(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bP),$async$cg9)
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
return A.i($async$cg9,w)},
arK(d,e){return B.i_r(d,e)},
i_r(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$arK=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a91(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.iR("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d4,null),$async$arK)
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
return A.i($async$arK,w)},
cgb(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cgb=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a91(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.arK(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cgb)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cgb,w)},
cga(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cga=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a91(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.arK(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cga)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cga,w)},
cgc(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$cgc=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a91(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.arK(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cgc,w)},
cgd(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$cgd=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hcA(d)){v=null
x=1
break}x=3
return A.b(B.cg9(d),$async$cgd)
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
return A.i($async$cgd,w)},
a98(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a98=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a98)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bP),$async$a98)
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
return A.i($async$a98,w)},
arO(d){return B.i_G(d)},
i_G(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$arO=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$arO)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iR("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d4,null),$async$arO)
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
return A.i($async$arO,w)},
arP(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$arP=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.aa(j)===0||!J.dx(j,"WR")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arP)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a98(),$async$arP)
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
return A.b(B.arO(s),$async$arP)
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
return A.i($async$arP,w)},
arR(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$arR=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.cg(),$async$arR)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a98(),$async$arR)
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
return A.b(B.arO(u),$async$arR)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arR,w)},
arQ(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$arQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arQ)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a98(),$async$arQ)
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
return A.i($async$arQ,w)},
aqF(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$aqF=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aV.aE$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbg()
if(!(p instanceof A.oz)){v=null
x=1
break}x=3
return A.b(p.lG(e),$async$aqF)
case 3:r=g
u=4
x=7
return A.b(r.hg(C.h7),$async$aqF)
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
return A.i($async$aqF,w)},
ivt(d,e){var x,w,v=J.eF(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b3(C.n.v(w),5,"0")
return v},
fYT(d){return B.ivv(d)},
ivv(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$fYT=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").Uh(d,3600),$async$fYT)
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
return A.i($async$fYT,w)},
E8(d,e,f,g,h,i){var x=null
return B.ivs(d,e,f,g,h,i)},
ivs(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$E8=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.htS(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hcC(r),$async$E8)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.fYT(o),$async$E8)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a92(r),$async$E8)
case 14:v=null
x=1
break
case 13:e=$.bF.h(0,C.aXz)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.Ii(A.a([],g))
x=15
return A.b(d.fl(0,A.awY("GET",A.cI(n,0,null))).d5(0,C.Ho),$async$E8)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a92(r),$async$E8)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.Lu(d)
u=19
case 22:x=24
return A.b(d.A(),$async$E8)
case 24:if(!b2){x=23
break}k=d.gN(0)
q+=J.aa(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b2a(r,k),$async$E8)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a5(0),$async$E8)
case 26:x=s.pop()
break
case 21:case 9:b0.length===i||(0,A.H)(b0),++f
x=8
break
case 10:i=B.WN(r)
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
return A.b(B.a92(r),$async$E8)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$E8,w)},
aT8(d){return B.ivu(d)},
ivu(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aT8=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").U(0,d),$async$aT8)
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
return A.i($async$aT8,w)}},D,N,W,X,Y,Z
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
B.ctU.prototype={
aH4(d,e){return this.cQZ(d,e)},
cQZ(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aH4=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dC(r,s,t)
t.u(0,d)
u=new q(A.ky(A.cy(t)))
t=J.m(u)
v=B.i44(C.cP.gcm().aN(new A.cY(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aH4,w)}}
B.b73.prototype={
bCO(d){var x=this,w=x.w
w.onclose=A.hI(new B.ctP(x))
w.onopen=A.hI(new B.ctQ(x))
w.onmessage=A.hI(new B.ctR(x))
w.onbufferedamountlow=A.hI(new B.ctS(x))},
gd3(d){return this.x},
ajk(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$ajk=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.Gd()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hei(J.eP(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.ee(d.arrayBuffer(),y.af),$async$ajk)
case 8:v=t.hei(s.apT(f,0,null))
x=1
break
case 7:case 4:v=B.hei(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ajk,w)}}
B.b74.prototype={
bCP(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hI(new B.ctV(x)))
w.addEventListener("icecandidate",A.hI(new B.ctW(x)))
w.addEventListener("iceconnectionstatechange",A.hI(new B.ctX(x)))
w.onicegatheringstatechange=A.hI(new B.ctY(x))
w.addEventListener("signalingstatechange",A.hI(new B.ctZ(x)))
if(!$.hmj())w.addEventListener("connectionstatechange",A.hI(new B.cu_(x)))
w.addEventListener("negotiationneeded",A.hI(new B.cu0(x)))
w.addEventListener("track",A.hI(new B.cu1(x)))},
an2(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$an2=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.ee(s.createAnswer(A.ky(A.cy(A.S(y.N,y.z)))),y.aQ),$async$an2)
case 3:t=f
v=new B.Z3(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$an2,w)},
a9r(d,e){return this.brV(0,e)},
brV(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9r=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setLocalDescription({type:u,sdp:t}),y.R),$async$a9r)
case 2:return A.h(null,w)}})
return A.i($async$a9r,w)},
a9z(d,e){return this.bsh(0,e)},
bsh(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9z=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$a9z)
case 2:return A.h(null,w)}})
return A.i($async$a9z,w)},
art(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$art=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.Z3(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$art,w)},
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
B.aec.prototype={
a8(){return"_DocShareEntry."+this.b}}
B.a06.prototype={
S(){return new B.aBW()},
gd4(){return this.c}}
B.aBW.prototype={
a1(){this.a3()
this.afR()},
afR(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afR=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b21(u.e,u.c),$async$afR)
case 2:t=e
if(v.c!=null)v.l(new B.dfq(v,t))
return A.h(null,w)}})
return A.i($async$afR,w)},
RN(){var x=0,w=A.j(y.H),v,u=this,t
var $async$RN=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.arD(t.e,t.c,!1),$async$RN)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fEX)
x=1
break}x=4
return A.b(B.a8X(u.a.c,"individual"),$async$RN)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a8(t,!1).a7M(A.ek(new B.dfn(u),!1,null,y.H)),$async$RN)
case 5:case 1:return A.h(v,w)}})
return A.i($async$RN,w)},
Kx(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Kx=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fDa(o),$async$Kx)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a90(o.e,r,s,q),$async$Kx)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fBY)
x=1
break}x=5
return A.b(B.a8X(u.a.c,"member"),$async$Kx)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a8(o,!1).a7M(A.ek(new B.dfp(u),!1,null,y.H)),$async$Kx)
case 6:case 1:return A.h(v,w)}})
return A.i($async$Kx,w)},
zi(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$zi=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a8W(t.e,o,t.f,t.r,t.w,s),$async$zi)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a8X(u.a.c,"org_owner"),$async$zi)
case 4:x=5
return A.b(B.arI(u.a.c),$async$zi)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fDF(o),$async$zi)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a8Z(s,t,o,q.c),$async$zi)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fBU)
x=1
break}x=10
return A.b(B.arI(u.a.c),$async$zi)
case 10:o=u.c
if(o==null){x=1
break}o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a8(o,!1).a7M(A.ek(new B.dfo(u),!1,null,y.H)),$async$zi)
case 11:case 1:return A.h(v,w)}})
return A.i($async$zi,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H,q=r?C.wH:C.uA,p=B.hcx(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.e9,y.m).w
w=A.p(28)
v=A.a([new A.ad(0,C.I,C.ax.j(0.35),C.fQ,24)],y.V)
u=y.p
v=A.r(s,A.x(A.a([A.r(s,D.fYz,C.f,s,s,new A.q(C.c.j(0.2),s,s,A.p(20),s,s,C.o),s,s,s,s,C.hw,s,s,s),C.ay,D.hgZ,C.Y,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.o(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),C.f,s,s,new A.q(s,s,s,w,v,D.cdE,C.o),s,s,s,s,C.eC,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lQ(s,new B.dfs(),s),C.P,v,C.ee,A.c(w,s,s,s,s,s,s,A.o(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.ak,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.o(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ad)
if(!t.a.x)C.d.u(w,A.a([new B.aeG(C.f9,C.aG3,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcjN(),s),C.ad],u))
w.push(new B.aeG(C.pM,C.a67,"Team Member","Sign in with your organization access code + password",t.gckF(),s))
w.push(C.ad)
w.push(new B.aeG(C.arZ,C.a7Q,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcka(),s))
return A.cd(s,q,A.bo(!0,A.cf(A.x(w,C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.af,!0,!1),s,!1,!1,s,s)}}
B.aeG.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.p(22)
q=A.p(22)
x=t.d
w=A.M(C.d.gH(x).j(0.35),C.r,1)
v=A.p(16)
u=y.p
return A.aI(!1,C.a4,!0,s,A.aM(!1,r,!0,A.eM(A.B(A.a([A.r(s,A.W(t.c,C.c,s,s,s,30),C.f,s,s,new A.q(s,s,s,v,s,new A.ab(C.a5,C.a9,C.x,x,s,s),C.o),s,56,s,s,s,s,s,56),C.eO,A.E(A.x(A.a([A.c(t.e,s,s,s,s,s,s,C.nf,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.o(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),1),A.W(C.zE,C.d.gH(x).j(0.7),s,s,s,16)],u),C.m,s,C.e,C.j,0,s,s),s,new A.q(p,s,w,q,s,s,C.o),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.aj)}}
B.aEu.prototype={}
B.aHB.prototype={}
B.jP.prototype={
n1(d){var x=this.b,w=C.a.ow(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aX(x,w+1).toLowerCase())},
gas9(){var x=this.d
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
cPq(d){return this.bg6(null,d)},
aGL(d){return this.bg6(d,null)}}
B.WH.prototype={
S(){return new B.aFP(new A.cA(null,y.A))},
gd4(){return this.c}}
B.aFP.prototype={
a1(){this.a3()
this.afS()},
afS(){var x=0,w=A.j(y.H),v,u=this,t
var $async$afS=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.CE(u.a.c),$async$afS)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dZb(u,t))
case 1:return A.h(v,w)}})
return A.i($async$afS,w)},
afT(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$afT=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.h0(new A.fS(s)),$async$afT)
case 3:t=u.c
if(t!=null)t.L(y.q).f.T(D.fFR)
case 1:return A.h(v,w)}})
return A.i($async$afT,w)},
a0e(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a0e=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.aqF(s.d,4),$async$a0e)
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
ajI(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ajI=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.abY("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$ajI)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajI,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.H,n=o?C.wH:C.uA,m=o?C.c:C.a_,l=A.ff(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.o(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.kK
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
r=A.cf(A.x(A.a([x,C.o5,w,C.lT,new A.dS(A.r(p,A.r2(p,p,!1,B.i_h(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.q(C.c,p,p,v,u,p,C.o),p,p,p,p,C.bR,p,p,p),q.d),C.ad,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.o(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lT,A.B(A.a([A.E(A.eh(I.DM,p,C.Xo,q.gcc_(),p),1),C.ar,A.E(A.dp(C.A6,p,C.add,q.gcc0(),A.br(C.ax,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.m,p,C.e,C.j,0,p,p),C.Y,new A.a6(1/0,p,A.eh(N.a4Z,p,D.hcE,q.gczC(),p),p)],r),C.m,p,C.e,C.j,0,C.p),C.t,p,C.y,p,p,W.aoX,p,p,C.ah)
x=r}return A.cd(l,n,x,p,!1,!1,p,p)}}
B.WL.prototype={
S(){return new B.aFS(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aFS.prototype={
a1(){var x,w
this.a3()
x=this.a.e
w=B.JD(x==null?"":x)
if(w!=null)this.d.sb7(0,w)},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
a0f(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a0f=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.JD(u.d.a.a)
if(t==null){u.l(new B.e_k(u))
x=1
break}u.l(new B.e_l(u))
s=u.a
r=s.c
x=3
return A.b(B.a8V(s.d,new B.e_m(u),t,r),$async$a0f)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.e_n(u))
if(q){s=u.c
s.toString
A.a8(s,!1).P(!0)}case 1:return A.h(v,w)}})
return A.i($async$a0f,w)},
a3K(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a3K=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ca(r.a.d)){x=1
break}r.l(new B.e_o(r))
u=4
q=J.eD(r.a.d)
x=7
return A.b(B.tb(r.a.c,q),$async$a3K)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.e_p(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.aa(r.a.d)>1?"NGMY Doc Share ("+J.aa(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.ajG(p,m,l,j,k),$async$a3K)
case 8:o=e
if(r.c!=null)r.l(new B.e_q(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ac(h)
if(r.c!=null)r.l(new B.e_r(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.e_s(r))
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
q=A.a([new A.zS(A.af("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.bm6()],y.E)
p=A.o(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aQ(k,C.M,u==null,k,!0,C.t,k,A.aS(),l.d,k,k,k,k,k,2,A.bC(k,k,k,C.Pw,k,k,"",k,!0,new A.b8(4,A.p(18),new A.az(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b8(4,A.p(18),new A.az(C.ax,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.e_t(l),k,!1,k,k,!1,k,!0,k,C.ag,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.nc,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.p(18)
n=A.M(i[1],C.r,1)
m=J.I4(l.a.d,4)
m=A.A(new A.O(m,new B.e_u(x,new A.aIS(i)),m.$ti.k("O<ak.E,w>")),y.c7)
if(J.aa(l.a.d)>4)m.push(new A.C(C.kT,A.c("+ "+(J.aa(l.a.d)-4)+" more",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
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
u=l.f?k:l.gczD()
t=i[3]
s=i[1]
q=A.p(16)
s=A.eh(N.a4Z,k,D.hdJ,u,A.dq(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cB,k,new A.bc(q,C.a1),new A.az(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.o(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcc1()
t=A.br(C.ax,k,k,0,C.c,k,C.oC,k,new A.bc(A.p(16),C.a1),k,k,k)
return A.cd(g,h,new A.an(C.a0,k,C.ac,C.t,A.a([f,v,A.bo(!0,A.lB(new B.e_v(),A.x(A.a([e,new A.C(D.bJg,A.x(A.a([s,C.P,i,C.ad,A.bS(l.f?C.vV:D.hc_,k,u,t)],r),C.al,k,C.e,C.j,0,C.p),k)],r),C.m,k,C.e,C.j,0,C.p),C.co,C.an8,k,k,new A.bp(0,1,y.X),y.i),!0,!1,C.af,!0,!0)],r),k),k,!1,!1,k,k)}}
B.bm6.prototype={
tR(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.f5(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.af("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.af("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bi(v,A.hy(C.bz,v.length),C.aN)}}
B.WI.prototype={
S(){return new B.aFQ()}}
B.aFQ.prototype={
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
afU(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$afU=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.dZc(r))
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
return A.b(B.a9_(p,m,n,o,C.a.i(l).length===0?null:l),$async$afU)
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
if(r.c!=null)r.l(new B.dZd(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$afU,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H?C.wH:C.uA,q=A.ff(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h4N,s,s,s,1,s,!0),p=A.r(s,D.bBq,C.f,s,s,new A.q(s,s,s,A.p(22),s,E.IX,C.o),s,s,s,s,C.ag,s,s,s),o=t.d
o===$&&A.d()
o=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aS(),o,s,s,s,s,s,2,D.c8o,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aS(),x,s,s,s,s,s,2,D.c8k,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aS(),w,s,s,s,s,s,2,D.c8x,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
v=t.r?s:t.gcc2()
u=A.br(C.ax,s,s,s,s,C.iV,s,s,s,s,s,s)
return A.cd(q,r,A.cf(A.x(A.a([p,C.ds,o,C.ad,x,C.ad,w,C.o5,A.bS(t.r?C.vV:C.b_l,s,v,u)],y.p),C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,C.ag,s,s,C.ah),s,!1,!1,s,s)}}
B.adU.prototype={}
B.byY.prototype={
a6s(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a6s=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.c6(r.a8b()))
x=3
return A.b(B.SL(t,s),$async$a6s)
case 3:if(!e){$.am.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a6s,w)},
gd4(){return this.a}}
B.OR.prototype={
a8(){return"NgmyDocShareQrMode."+this.b}}
B.a05.prototype={
S(){return new B.aBV(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aBV.prototype={
a1(){this.a3()
$.aV.ry$.push(new B.dfm(this))},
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
C(d){var x=this,w=null,v=B.a3e(d),u=x.a.c,t=u?C.C9:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.wH:v.a[0],p=A.p(24),o=A.M(C.ax.j(0.35),C.r,1),n=y.V,m=A.a([new A.ad(0,C.I,C.ax.j(u?0.25:0.12),C.fQ,32)],n),l=A.r(w,D.c65,C.f,w,w,new A.q(w,w,w,A.p(18),A.a([new A.ad(0,C.I,C.ax.j(0.4),C.cH,16)],n),C.avx,C.o),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.o(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.o(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.o(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.F,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.zS(A.af("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.byz()],y.E),g=A.o(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.Q,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aQ(!1,C.M,!1,w,!0,C.t,w,A.aS(),x.d,w,w,w,w,w,2,A.bC(w,w,w,C.HF,w,w,"",w,!0,new A.b8(4,A.p(16),new A.az(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b8(4,A.p(16),D.b99),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.dfk(x),w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.nc,w,w,w,w)
f=f[1]
h=y.p
return A.eX(w,C.L,new A.cV(E.Z9,new A.bQ(new A.q(t,w,o,p,m,w,C.o),C.bl,new A.C(C.HO,A.x(A.a([l,C.aO,k,C.P,j,C.ee,i,C.ee,A.B(A.a([A.E(A.ec(C.qe,new B.dfl(d),A.dq(w,w,w,w,w,w,w,w,w,s,w,w,C.cB,w,new A.bc(A.p(14),C.a1),new A.az(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bQ(new A.q(w,w,w,A.p(14),A.a([new A.ad(0,C.I,C.ax.j(0.35),C.cZ,12)],n),M.RB,C.o),C.bl,A.aI(!1,C.a4,!0,w,A.aM(!1,A.p(14),!0,D.eHR,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcc7(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.aj),w),2)],h),C.m,w,C.e,C.j,0,w,w)],h),C.m,w,C.e,C.O,0,C.p),w),w),w),w,w,w,C.a2i,w,C.dh,w,w,w)}}
B.byz.prototype={
tR(d,e){return e.aGN(e.a.toUpperCase())}}
B.WJ.prototype={
S(){return new B.aFR(A.a([],y.r),A.aT(y.N))},
gd4(){return this.c}}
B.aFR.prototype={
a1(){var x=this
x.a3()
x.uO()
x.w=A.dD(C.lh,new B.e_i(x))},
t(){var x=this.w
if(x!=null)x.a5(0)
B.WS()
this.a4()},
a2v(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a2v=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OQ(u.a.c),$async$a2v)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.Bv(u.a.c),$async$a2v)
case 4:u.l(new s.dZG(u,e))
u.iC("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a2v,w)},
uO(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uO=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OQ(u.a.c),$async$uO)
case 3:t=e
x=4
return A.b(B.Bv(u.a.c),$async$uO)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.dZH(u,s))
if(t>0)u.iC("Received "+A.v(t)+" file(s) via My Code.")
u.OR(u.d)
B.CE(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uO,w)},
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
return A.b(B.a94(r,u.a.c),$async$OR)
case 8:p=f
if(u.c==null){x=1
break}new B.dZf(u,r,p).$0()
u.c.eU()
case 7:if(!(C.a.Z(r.c,"video/")||r.n1(D.n6))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.WQ(r,u.a.c),$async$OR)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.H)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.Bv(u.a.c),$async$OR)
case 12:u.l(new o.dZg(u,f))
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
return A.b(B.a94(d,u.a.c),$async$Ph)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.dZl(u,d,t))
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
uP(d,e){return this.cKI(d,e)},
cKI(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uP=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.e_6(r,e))
u=3
x=6
return A.b(d.$0(),$async$uP)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.e_7(r))
$.eJ.mV()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uP,w)},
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
return A.b(B.cg2(s,n,r,q,o,t),$async$Jm)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iC("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.fRv(o,u.a.c),$async$Jm)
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
return A.b(B.Ea(s,o,r,q,n,t),$async$Jm)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Jm,w)},
a1x(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a1x=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arI(u.a.c),$async$a1x)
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
return A.b(A.a8(t,!1).cg(A.ek(new B.dZD(u,r,q),!1,null,y.H)),$async$a1x)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a1x,w)},
a2G(d){return this.cta(d)},
ct9(){return this.a2G(1)},
cta(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a2G=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gaYx()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.arF(u.a.c),$async$a2G)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a2G,w)},
adK(d,e,f){return this.c2X(d,e,f)},
c2X(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$adK=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC(e)
x=1
break}x=3
return A.b(u.uP(new B.dZA(u,d,null,e,f),"Uploading\u2026"),$async$adK)
case 3:case 1:return A.h(v,w)}})
return A.i($async$adK,w)},
bGU(){B.hK1(!1,new B.dZj(this))
return},
cyc(){this.l(new B.dZL(this))},
aBg(){var x=0,w=A.j(y.H),v=this
var $async$aBg=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bGU()
return A.h(null,w)}})
return A.i($async$aBg,w)},
adG(){var x=0,w=A.j(y.H),v=this
var $async$adG=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uP(new B.dZp(v),"Importing\u2026"),$async$adG)
case 2:return A.h(null,w)}})
return A.i($async$adG,w)},
TC(d){return this.cJZ(d)},
cJZ(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$TC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.Z(t,"video/")||d.n1(D.n6)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.e_3(u,d),!1,null,y.H)),$async$TC)
case 5:x=1
break
case 4:x=C.a.Z(t,"image/")||d.n1(D.TI)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a8(t,!1).cg(A.ek(new B.e_4(u,d),!1,null,y.H)),$async$TC)
case 8:x=1
break
case 7:x=u.c3D(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a8(t,!1).cg(A.ek(new B.e_5(u,d),!1,null,y.H)),$async$TC)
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
ahs(d){return this.cjR(d)},
cjR(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahs=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.Z(d.c,"video/")||d.n1(D.n6)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.dZB(u,d),!1,null,y.H)),$async$ahs)
case 5:x=1
break
case 4:u.l(new B.dZC(u,d))
case 1:return A.h(v,w)}})
return A.i($async$ahs,w)},
SZ(d){return this.cB5(d)},
cB5(d){var x=0,w=A.j(y.H),v,u=this,t,s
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
return A.b(u.uP(new B.dZX(u,d),"Preparing QR\u2026"),$async$SZ)
case 4:case 1:return A.h(v,w)}})
return A.i($async$SZ,w)},
ak7(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$ak7=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZY(),A.U(t).k("O<1,n>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZZ(q),s),s.k("L.E"))
if(r.length===0){u.iC("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.SZ(r),$async$ak7)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ak7,w)},
ak0(d){return this.cAE(d)},
cAE(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ak0=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3e(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZR(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$ak0)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.TC(d)
break
case"qr":u.SZ(A.a([d],y.r))
break
case"send_my_code":u.cku(A.a([d],y.r))
break
case"save":u.ajr(d)
break
case"delete":u.Kd(d)
break}case 1:return A.h(v,w)}})
return A.i($async$ak0,w)},
Z1(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$Z1=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZm(),A.U(t).k("O<1,n>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZn(q),s),s.k("L.E"))
if(r.length===0){u.iC("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.ra(t,s.c,s.f),$async$Z1)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uP(new B.dZo(u,r),"Preparing file\u2026"),$async$Z1)
case 4:case 1:return A.h(v,w)}})
return A.i($async$Z1,w)},
aiB(d){return this.crr(d)},
crr(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$aiB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hKR(d,!1),$async$aiB)
case 3:s=f
r=s==null
q=B.a91(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iC("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aiB,w)},
ahy(){var x=0,w=A.j(y.H),v=this,u
var $async$ahy=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.h__(u,v.a.c),$async$ahy)
case 2:return A.h(null,w)}})
return A.i($async$ahy,w)},
bGT(){B.hK1(!1,new B.dZi(this,null))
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
k=A.A(new A.X(p,new B.dZE(s),o),o.k("L.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.zR.cp().apL(!0,C.a3b,!1),$async$Kw)
case 10:r=g
if(r==null||J.ca(r.a)){x=1
break}x=11
return A.b(s.uP(new B.dZF(l,s,r),"Preparing\u2026"),$async$Kw)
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
return A.b(B.bHa(p,l,e,s.a.c),$async$Kw)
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
case 3:t=B.i_g(d)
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
return A.b(u.uP(new B.dZy(u,d),"Receiving video\u2026"),$async$JD)
case 11:x=1
break
case 10:x=12
return A.b(u.uP(new B.dZz(u,d),"Receiving\u2026"),$async$JD)
case 12:case 1:return A.h(v,w)}})
return A.i($async$JD,w)},
Fx(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Fx=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.HI()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.aiB(t),$async$Fx)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.JD(s),$async$Fx)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZJ(u),!1,null,y.N)),$async$Fx)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uO(),$async$Fx)
case 10:x=1
break
case 9:x=11
return A.b(u.JD(C.a.i(r)),$async$Fx)
case 11:case 1:return A.h(v,w)}})
return A.i($async$Fx,w)},
ajr(d){return this.cwI(d)},
cwI(d){var x=0,w=A.j(y.H),v=this
var $async$ajr=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uP(new B.dZI(v,d),"Saving\u2026"),$async$ajr)
case 2:return A.h(null,w)}})
return A.i($async$ajr,w)},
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
return A.b(B.cg5(t),$async$Kd)
case 6:case 5:s=d.a
x=7
return A.b(B.FM(u.a.c,s),$async$Kd)
case 7:u.r.U(0,s)
x=8
return A.b(u.uO(),$async$Kd)
case 8:case 1:return A.h(v,w)}})
return A.i($async$Kd,w)},
akd(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$akd=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a3e(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.e_2(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$akd)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ahy()
break
case"import":u.adG()
break}case 1:return A.h(v,w)}})
return A.i($async$akd,w)},
cc5(d){var x=d.c
if(C.a.Z(x,"video/")||d.n1(D.n6))return C.rc
if(C.a.Z(x,"image/")||d.n1(D.TI))return C.xe
if(C.a.q(x,"pdf"))return S.IC
return D.aso},
C(d){var x,w,v=this,u=null,t=B.a3e(d),s=t.a,r=s[0],q=s[3],p=A.aK(u,u,u,u,C.a54,u,u,u,new B.e_d(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aK(u,u,u,u,D.c1X,u,u,u,v.e?u:v.gckb(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcyb()
n.push(A.aK(u,u,u,u,A.W(v.r.a===x?D.bX6:E.asS,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aK(u,u,u,u,C.a4W,u,u,u,v.e?u:v.gcc6(),u,u,u,u,"Scan QR",u))
n.push(A.aK(u,u,u,u,C.oL,u,u,u,v.e?u:v.gb59(),u,u,u,u,"Upload files",u))
n.push(A.aK(u,u,u,u,D.c3G,u,u,u,v.e?u:new B.e_e(v),u,u,u,u,"More options",u))
q=A.ff(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lQ(u,new B.e_f(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([p.j(A.Q(d).ax.a===C.H?0.18:0.12),s[5].j(0)],n),u,u),C.a6),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([C.ax.j(A.Q(d).ax.a===C.H?0.12:0.08),C.ax.j(0)],n),u,u),C.a6),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.kn(s[1].j(0.5),u,C.ax,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aBS(C.jE,s,!0,t,w?u:v.gcB6(),u),1)
x.push(new A.C(C.aoi,A.lB(new B.e_g(),A.B(A.a([s,C.ar,A.E(new B.aBS(C.tr,"Export",!1,t,w?u:v.gbTk(),u),1)],o),C.m,u,C.e,C.j,0,u,u),C.co,C.iz,u,u,new A.bp(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.bgC(t,v.e?u:v.gb59(),u)
else s=A.ko(!0,u,u,new B.e_h(v,t),s,u,D.bHS,u,u,!1,!1)
x.push(A.E(s,1))
return A.cd(q,r,new A.an(C.a0,u,C.ac,C.t,A.a([p,n,A.x(x,C.m,u,C.e,C.j,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aBS.prototype={
C(d){var x,w,v,u=this,t=null,s=A.p(16)
if(u.e){x=A.br(C.ax,t,t,0,C.c,t,C.tj,t,new A.bc(s,C.a1),t,t,t)
return A.dp(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cm,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dq(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.tj,t,new A.bc(s,C.a1),new A.az(v,1,C.r,-1),t,t,t,t)
return A.eh(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fd,t,t,t),u.r,v)}}
B.bgC.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.ax.j(0.16)],y.O),t=A.M(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.lB(new B.dfi(),new A.C(E.a2j,A.x(A.a([A.lB(new B.dfj(),A.r(x,A.W(C.zK,v[5],x,x,x,36),C.f,x,x,new A.q(x,x,t,x,x,new A.ab(C.aC,C.aH,C.x,u,x,x),C.a6),x,88,x,x,x,x,x,88),C.ej,C.hN,x,x,new A.bp(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.o(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.Y,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.o(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dp(C.oL,x,D.hhg,this.d,A.br(C.ax,x,x,x,C.c,x,Y.a2f,x,new A.bc(A.p(16),C.a1),x,x,x))],y.p),C.m,x,C.e,C.O,0,C.p),x),C.co,C.Hr,x,x,new A.bp(0,1,w),s),x,x,x)}}
B.aed.prototype={
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d,h=i.w,g=C.a.i(h==null?"":h).toUpperCase()
h=A.dG(0,0,0,380+C.n.D(k.c*45,0,360),0,0)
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
else{p=C.a.Z(p,"image/")||i.n1(D.TI)
n=y.O
p=p?A.a([C.cW,C.ax],n):A.a([C.bk.j(0.85),C.ax.j(0.7)],n)}p=A.r(j,A.W(k.w,C.c,j,j,j,22),C.f,j,j,new A.q(j,j,j,q,j,new A.ab(C.aC,C.aH,C.x,p,j,j),C.o),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.o(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.gas9()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n1(D.n6))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bc,A.E(A.x(A.a([q,C.at,A.c(C.d.aJ(n," \xb7 "),j,2,C.a2,j,j,j,A.o(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.j,0,C.p),1)],l)
if(m)l.push(A.aK(j,j,j,j,A.W(C.h6,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cy))
if(!(!o||i.n1(D.n6)))l.push(A.hal(C.ax,!1,j,j,j,!1,j,j,new B.dfF(k),j,j,new A.bc(A.p(5),C.a1),j,j,!1,u))
x=A.W(C.pN,x[4],j,j,j,j)
l.push(A.aK(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cy))
return A.lB(new B.dfG(),new A.C(C.ed,A.aI(!1,C.a4,!0,j,A.aM(!1,r,!0,new A.C(C.anK,A.B(l,C.m,j,C.e,C.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.bc(v,new A.az(t,s,C.r,-1)),j,j,C.aj),j),C.co,h,new A.b7("docshare_row_"+i.a,y.aw),j,new A.bp(0,1,y.X),y.i)}}
B.a07.prototype={
S(){return new B.aBX()},
gd4(){return this.c}}
B.aBX.prototype={
a1(){this.a3()
this.z8()},
t(){B.i_v(this.e)
this.a4()},
z8(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$z8=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p={}
o=s.a
x=7
return A.b(B.tb(o.c,o.d),$async$z8)
case 7:r=e
if(s.c==null){x=1
break}p.a=null
if(r!=null&&!C.aG.gar(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.i_y(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.i_x(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.dfC(s))
x=1
break}s.l(new B.dfD(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ac(l)
if(s.c==null){x=1
break}s.l(new B.dfE(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z8,w)},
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
return A.b(A.ajG(q,s,t.length===0?"image/jpeg":t,null,s),$async$a3J)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a3J,w)},
c2D(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.kG(u,C.A,v,new B.dfA(w,t),C.h5,C.dP,!0,v,v,v,v)
else if(t!=null&&!C.aG.gar(t))x=A.hb(t,C.A,v,new B.dfB(w),C.h5,C.dP,!0,v,!1,v,v)
else return C.bL
return A.wv(C.af,x,!0,4,0.5,v)},
C(d){var x,w,v=this,u=null,t=B.a3e(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.o(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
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
B.a04.prototype={
S(){return new B.aBU(A.a5f(),C.bC,C.bC)},
gd4(){return this.c}}
B.aBU.prototype={
a1(){var x,w,v=this
v.a3()
x=v.d
w=x.CW
new A.fw(w,A.a1(w).k("fw<1>")).iP(new B.dff(v))
x.gcYA().iP(new B.dfg(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fw(x,A.a1(x).k("fw<1>"))}if(x==null)x=C.bfk
x.iP(new B.dfh(v))
v.z8()},
z8(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$z8=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.tb(p.c,p.d),$async$z8)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.df8(s))
x=1
break}x=8
return A.b(s.d.u3(0,new A.a5v(r,s.a.d.c)),$async$z8)
case 8:if(s.c==null){x=1
break}s.l(new B.df9(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
if(s.c==null){x=1
break}s.l(new B.dfa(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z8,w)},
a0g(){var x=0,w=A.j(y.H),v=this,u
var $async$a0g=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.hv(0),$async$a0g)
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
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a3e(d),m=C.n.aq(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.ff(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.o(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.G8
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.o(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.r(o,D.bY8,C.f,o,o,new A.q(o,o,o,A.p(24),o,M.RB,C.o),o,88,o,o,o,o,o,88)
t=A.lA(C.ax,o,o,o,m,0,o,new B.dfb(p),C.n.D(C.n.aq(p.w.a,1000),0,m))
x=A.c(p.aWn(p.w)+" / "+p.aWn(p.x),o,o,o,o,o,o,A.o(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.br(C.ax,o,o,o,o,D.fyW,o,o,o,o,o,o)
r=p.f
q=A.W(r?K.vb:C.fP,o,o,o,o,o)
x=A.x(A.a([u,C.lT,t,x,C.ds,A.dp(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcc9(),s)],y.p),C.m,o,C.e,C.O,0,C.p)}}return A.cd(v,w,A.at(new A.C(C.pA,x,o),o,o,o),o,!1,!1,o,o)}}
B.R7.prototype={
S(){return new B.aC_()},
gd4(){return this.c}}
B.aC_.prototype={
a1(){this.a3()
this.R1()},
R1(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$R1=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hcy(o.c,o.d,new B.dfT(s)),$async$R1)
case 7:r=e
if(r==null||r.length===0){s.l(new B.dfU(s))
x=1
break}s.e=r
q=Q.ind(r)
if(q==null){s.l(new B.dfV(s))
x=1
break}s.d=q
q.aV(0,s.gb3V())
x=8
return A.b(q.j5(0).d5(0,C.nG),$async$R1)
case 8:if(s.c==null){x=1
break}s.l(new B.dfW(s))
x=9
return A.b(q.qK(0),$async$R1)
case 9:q.uo(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
if(s.c==null){x=1
break}s.l(new B.dfX(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$R1,w)},
cit(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.dfY(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Ej(0,x.gb3V())
w=x.d
if(w!=null)w.t()
B.ixW(x.e)
x.a4()},
afX(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afX=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b29(u.c,u.d),$async$afX)
case 2:t=e
u=v.c
if(u!=null)u.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$afX,w)},
C(d){var x,w,v,u=this,t=null,s=B.a3e(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.o(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.ff(A.a([A.aK(t,t,t,t,C.nW,t,t,t,u.gcc3(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ik(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.G8
else{q=u.r
if(q!=null)s=new A.C(C.eC,A.c(q,t,t,t,t,t,t,A.o(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.ak2(q)
q=q.f
w=q?0:0.85
v=A.p(50)
s=new A.h7(x,new A.an(C.A,t,C.ac,C.t,A.a([new A.AZ(s,t),A.ax(t,A.xF(A.r(t,A.W(q?K.vb:C.fP,C.c,t,t,t,48),C.f,t,t,new A.q(C.ba,t,t,v,t,t,C.o),t,t,t,t,C.bR,t,t,t),C.b4,C.a4,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.dg_(u),t,t,t,t,t,t,!1,C.a3)],o),t),t)}else s=C.bL}}return A.cd(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a09.prototype={
S(){return new B.aBY(new A.cA(null,y.A))}}
B.aBY.prototype={
gcKo(){var x,w,v=this.a
if(v.e!==D.V0)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"WR"))return w
return null},
gcJX(){var x,w,v=this.a
if(v.e!==D.AL)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"VT"))return w
return null},
a1(){var x,w,v=this
v.a3()
x=v.gcKo()
if(x!=null){v.S9(x)
v.e=A.dD(U.CK,new B.dfP(v,x))}w=v.gcJX()
if(w!=null){v.S8(w)
v.f=A.dD(C.fN,new B.dfQ(v,w))}},
t(){var x=this.e
if(x!=null)x.a5(0)
x=this.f
if(x!=null)x.a5(0)
this.a4()},
S8(d){return this.cpE(d)},
cpE(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$S8=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.arN(d),$async$S8)
case 3:t=f
x=4
return A.b(B.cgo(d),$async$S8)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.dfH(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$S8,w)},
S9(d){return this.cpF(d)},
cpF(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$S9=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.h_I(d),$async$S9)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bF1(t),$async$S9)
case 4:if(u.c==null){x=1
break}u.l(new B.dfI(u))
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
for(;;)switch(x){case 0:if(!A.HI()){t=u.c
if(t!=null)t.L(y.q).f.T(D.fFC)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a8(t,!1).cg(A.ek(new B.dfJ(),!1,null,y.N)),$async$a3s)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bF1(s),$async$a3s)
case 4:t=u.c
if(t!=null)t.L(y.q).f.T(D.aX8)
case 1:return A.h(v,w)}})
return A.i($async$a3s,w)},
abB(d){return this.bN6(d)},
bN6(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.h0(new A.fS(C.d.aJ(t,", "))),$async$abB)
case 3:if(d.e!=null){t=d.L(y.q).f
t.T(A.b6(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$abB,w)},
afV(d){return this.bMQ(d)},
bMQ(d){var x=0,w=A.j(y.H),v=this
var $async$afV=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.h0(new A.fS(v.a.c)),$async$afV)
case 2:if(d.e!=null)d.L(y.q).f.T(D.fCZ)
return A.h(null,w)}})
return A.i($async$afV,w)},
a3m(d){return this.cwJ(d)},
cwJ(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a3m=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.aqF(s.d,4),$async$a3m)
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
if(w.e!==D.K6)return null
x=C.a.i(w.c)
if(C.a.Z(x,"N2|"))return C.a.i(C.a.aX(x,3))
if(C.a.Z(x,"http://")||C.a.Z(x,"https://"))return x
if(C.a.Z(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aX(x,13))
return null},
aby(d){return this.bN_(d)},
bN_(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$aby=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gaZM()
if(t==null){x=1
break}x=3
return A.b(A.h0(new A.fS(C.a.Z(t,"http")?t:"N2|"+t)),$async$aby)
case 3:if(d.e!=null)d.L(y.q).f.T(D.fED)
case 1:return A.h(v,w)}})
return A.i($async$aby,w)},
afW(){var x=0,w=A.j(y.H),v=this,u
var $async$afW=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.WS(),$async$afW)
case 2:u=v.c
if(u!=null)A.a8(u,!1).P(null)
return A.h(null,w)}})
return A.i($async$afW,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a3e(d),i=m.a,h=i.c
if(h.length>48)h=C.a.az(h,0,44)+"\u2026"
i=i.e
i=i!==D.K6&&i!==D.V0&&i!==D.AL
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.o(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.ff(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.K6||t===D.V0||t===D.AL?l:A.aK(l,l,l,l,C.lL,l,l,l,m.gb1V(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.p(24)
r=A.M(C.ax.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.P,A.r2(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.bI,A.c(""+q.d+" file(s) \xb7 "+m.gc80(),l,l,l,l,l,l,A.o(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.K6){t=C.ax.j(0.12)
o=A.p(20)
C.d.u(q,A.a([C.P,A.r(l,A.c(k,l,l,l,l,l,l,A.o(l,l,C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(t,l,l,o,l,l,C.o),l,l,l,l,C.mh,l,l,l)],p))}q.push(C.aO)
q.push(A.c(m.gcc4(),l,l,l,l,l,l,A.o(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aJ(t,", ")
C.d.u(q,A.a([C.Y,A.c(t,l,l,l,l,l,l,A.o(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.Q,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iB(D.c7s,D.h9l,new B.dfK(m,d),l)],p))}if(m.a.e===D.K6&&m.gaZM()!=null)C.d.u(q,A.a([C.Y,A.c("Code: "+h,l,l,l,l,l,l,A.o(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a7,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iB(D.c40,D.h69,new B.dfL(m,d),l)],p))
if(m.a.e===D.AL){x=(m.w?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a7(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.P,A.r(l,A.c(o,l,l,l,l,l,l,A.o(l,l,m.w?C.Ge:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mh,l,l,l)],p))}if(m.a.e===D.V0){x=(m.r?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.P,A.r(l,A.c(n,l,l,l,l,l,l,A.o(l,l,o?C.Ge:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mh,l,l,l),C.ad,A.dp(D.c_C,l,D.hcj,m.gcx6(),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pU(i,A.cd(v,w,new A.C(C.ag,A.x(A.a([A.E(A.r(l,A.x(q,C.m,l,C.bb,C.j,0,C.p),C.f,l,l,new A.q(u,l,r,s,l,l,C.o),l,l,l,l,C.ag,l,l,1/0),1),C.ad,A.B(A.a([A.E(A.eh(I.DM,l,C.Xo,new B.dfM(m,d),l),1),C.ar,A.E(A.dp(C.A6,l,C.add,new B.dfN(m,d),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.m,l,C.e,C.j,0,l,l),C.P,new A.a6(1/0,l,A.bS(T.Fq,l,m.gb1V(),A.br(C.bk,l,l,l,l,C.iV,l,l,l,l,l,l)),l)],p),C.m,l,C.e,C.j,0,C.p),l),l,!1,!1,l,l),new B.dfO(),y.C)}}
B.aeb.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.o(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.p(16),u=y.p
v=A.cf(A.x(A.a([w,C.aO,A.r(x,A.r2(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.q(C.c,x,x,v,x,x,C.o),x,x,x,x,C.bH,x,x,x)],u),C.m,x,C.e,C.O,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.es(A.a([A.bS(C.Bn,x,new B.df7(d),x)],u),x,x,C.nq,v,x,x,x,x,D.fZW,x)}}
B.a03.prototype={
S(){return new B.aBT(A.Cq(C.CD,C.pg,C.xA))}}
B.aBT.prototype={
t(){this.d.t()
this.a4()},
azM(d){var x,w,v,u,t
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
return A.cd(A.ff(x,x,x,!0,!0,C.w,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.h6F,x,x,x,1,x,!0),C.w,A.Cp(this.d,C.c1,this.gazL()),x,!1,!1,x,x)}}
B.a0a.prototype={
S(){return new B.aBZ(A.Cq(C.CD,C.pg,C.xA))},
gd4(){return this.c}}
B.aBZ.prototype={
c3F(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.Z(x,"NGMYDOCSYNC")||C.a.Z(x,"N2|")||C.a.Z(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ahZ(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ahZ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.Na("text/plain"),$async$ahZ)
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
return A.i($async$ahZ,w)},
aco(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$aco=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hKR(p,!0),$async$aco)
case 3:t=e
p=t==null
s=B.a91(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.L(y.q).f.T(D.fC4)
x=1
break}p=u.c
if(p!=null)A.a8(p,!1).P(s)
case 1:return A.h(v,w)}})
return A.i($async$aco,w)},
t(){this.d.t()
this.a4()},
azM(d){var x,w,v,u,t,s=this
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
C(d){var x,w=this,v=null,u=A.aK(v,v,v,v,F.atQ,v,v,v,w.gbSO(),v,v,v,v,"Enter QR share code",v),t=A.aK(v,v,v,v,F.a51,v,v,v,w.gcn7(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.ff(A.a([u,t,A.aK(v,v,v,v,A.W(w.f?C.r5:R.QI,v,v,v,v,v),v,v,v,new B.dfS(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.w,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.hde,v,v,v,1,v,!0)
u=A.Cp(w.d,C.c1,w.gazL())
x=A.p(20)
return A.cd(t,C.w,new A.an(C.a0,v,C.ac,C.t,A.a([u,A.at(A.r(v,v,C.f,v,v,new A.q(v,v,A.M(C.bk,C.r,4),x,v,v,C.o),v,300,v,v,v,v,v,300),v,v,v),D.eOb],s),v),v,!1,!1,v,v)}}
B.bgD.prototype={
C(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q)x=C.pt
else x=s.w?C.ax:s.f.a[3].j(0.85)
w=A.p(14)
v=s.w?C.ax.j(0.12):s.f.a[0]
u=A.p(12)
u=A.r(r,A.W(s.c,x,r,r,r,22),C.f,r,r,new A.q(v,r,r,u,r,r,C.o),r,40,r,r,r,r,r,40)
v=y.p
t=A.a([A.c(s.d,r,r,r,r,r,r,A.o(r,r,q?C.pt:s.f.a[3],r,r,r,r,r,r,r,r,14,r,r,C.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v)
q=s.e
if(q!=null)t.push(A.c(q,r,r,r,r,r,r,A.o(r,r,s.f.a[4],r,r,r,r,r,r,r,r,11,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r))
return A.aI(!1,C.a4,!0,r,A.aM(!1,w,!0,new A.C(C.a2p,A.B(A.a([u,C.bc,A.E(A.x(t,C.B,r,C.e,C.j,0,C.p),1),A.W(C.eT,s.f.a[4],r,r,r,22)],v),C.m,r,C.e,C.j,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.aj)}}
B.abm.prototype={
a8(){return"RTCDataChannelState."+this.b}}
B.PR.prototype={
a8(){return"RTCSignalingState."+this.b}}
B.Z2.prototype={
a8(){return"RTCIceGatheringState."+this.b}}
B.PQ.prototype={
a8(){return"RTCPeerConnectionState."+this.b}}
B.Ge.prototype={
a8(){return"RTCIceConnectionState."+this.b}}
B.ctT.prototype={}
B.Gd.prototype={}
B.abl.prototype={}
B.aw8.prototype={}
B.Z3.prototype={}
var z=a.updateTypes(["ay<~>()","P(jP)","n(jP)","WJ(a_)","~()","a06(a_)","G(G,jP)","R7(a_)","~(lJ)","cu(Gd)","ay<jP?>(@)","WH(a_)","WL(a_)","C(jP)","jP(@)","a7<n,@>(jP)","a05(a_)","WI(a_)","a07(a_)","a04(a_)","a09(a_)","aeb(a_)","ag<jP>()","a0a(a_)","aed(a_,G)","a03(a_)","a7<n,aF>(jP)","cu(Z2)","cu(abl)","ay<cu>(Gd)"])
B.ctP.prototype={
$1(d){var x=this.a
x.x=D.aTM
x.y.K(0,D.aTM)},
$S:73}
B.ctQ.prototype={
$1(d){var x=this.a
x.x=D.aTL
x.y.K(0,D.aTL)},
$S:73}
B.ctR.prototype={
$1(d){var x=this.a
x.ajk(A.a3Y(d.data)).bD(new B.ctO(x),y.b)},
$S:73}
B.ctO.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.ctS.prototype={
$1(d){},
$S:73}
B.ctV.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.i43(d.channel))},
$S:16}
B.ctW.prototype={
$1(d){},
$S:16}
B.ctX.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.ion(w.iceConnectionState)
x.cx=w
if($.hmj())switch(w.a){case 0:x.cy=D.aTR
break
case 1:x.cy=D.aTS
break
case 3:x.cy=D.aTT
break
case 5:x.cy=D.aTP
break
case 6:x.cy=D.aTQ
break
case 7:x.cy=D.aaP
break
default:break}},
$S:105}
B.ctY.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.ioo(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:105}
B.ctZ.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.izv(w.signalingState)},
$S:105}
B.cu_.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.ixF(w.connectionState)},
$S:105}
B.cu0.prototype={
$1(d){},
$S:105}
B.cu1.prototype={
$1(d){},
$S:16}
B.fyu.prototype={
$1(d){var x=y.F.a(new A.qJ([],[]).ol(d.target.result,!1)),w=C.wQ.q(x.objectStoreNames,"blobs")
if(!w)C.wN.GW(x,"blobs")},
$S:163}
B.fZO.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xq.fv(this.b)
$.eJ.mV()
this.c.$1(d)},
$S:411}
B.fZQ.prototype={
$1(d){return this.a.$1(B.idv(this.b,this.c))},
$S:26}
B.fZP.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:26}
B.fZN.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.h_2.prototype={
$1(d){var x=this
return B.hyK(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.h_3.prototype={
$1(d){var x=this
return B.hyK(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fB3.prototype={
$1(d){var x=this
return B.cg_(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.dfq.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dfn.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cg_(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.dfp.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cg_(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.dfo.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cg_(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.dfs.prototype={
$4(d,e,f,g){var x=null
return A.k8(A.B(A.a([A.aK(x,x,x,x,D.bZe,x,x,x,new B.dfr(d),x,x,x,x,x,x),A.E(A.G1(D.Tp,!0,x,!1,C.a4d,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.m,x,C.e,C.j,0,x,x),D.Tp,x,g,C.api,0,e,f)},
$C:"$4",
$R:4,
$S:372}
B.dfr.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fDd.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.f2,y.m).w,t=this.a,s=t?C.C9:C.c,r=A.p(28),q=A.r(v,D.bBJ,C.f,v,v,D.baF,v,v,v,v,D.ap0,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aQ
o=A.aQ(v,C.M,!1,v,!0,C.t,v,A.aS(),p,v,v,v,v,v,2,A.bC(v,new A.b8(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c2x,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aQ
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.r(v,A.x(A.a([q,new A.C(C.CZ,A.x(A.a([o,C.ad,A.aQ(v,C.M,!1,v,!0,C.t,v,A.aS(),x,v,v,v,v,v,2,A.bC(v,new A.b8(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.au4,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v),C.bI,A.B(A.a([A.E(A.ec(C.dF,new B.fDb(d),v),1),C.ar,A.E(A.bS(D.h5a,v,new B.fDc(p,x,d),A.br(C.b5,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.m,v,C.e,C.j,0,v,v)],w),C.m,v,C.e,C.j,0,C.p),v)],w),C.m,v,C.e,C.O,0,C.p),C.f,v,v,new A.q(s,v,v,r,v,v,C.o),v,v,v,C.Hy,v,v,v,v),v)},
$S:67}
B.fDb.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fDc.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.L(y.q).f.T(D.fDf)
return}x=w.b.a.a
A.a8(w.c,!1).P(new B.aEu(v,x))},
$S:0}
B.fDH.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.f2,y.m).w,u=x.a,t=u?C.C9:C.c,s=A.p(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.r(w,A.x(A.a([A.r(w,D.bBA,C.f,w,w,D.bc6,w,w,w,w,D.ap0,w,w,1/0),new A.C(C.CZ,A.x(A.a([A.aQ(w,C.M,!1,w,!0,C.t,w,A.aS(),r,w,w,w,w,w,2,B.hhW(u,"Organization name",C.I9,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aS(),q,w,w,w,w,w,2,B.hhW(u,"Access code",C.mk,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aS(),p,w,w,w,w,w,2,B.hhW(u,"Member password",C.DL,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.bI,A.bS(D.hdl,w,new B.fDG(r,q,p,d),A.br(C.ax,w,w,w,w,C.iV,w,w,w,w,w,w))],o),C.m,w,C.e,C.j,0,C.p),w)],o),C.m,w,C.e,C.O,0,C.p),C.f,w,w,new A.q(t,w,w,s,w,w,C.o),w,w,w,C.Hy,w,w,w,w),w)},
$S:67}
B.fDG.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.L(y.q).f.T(D.fDk)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a8(v.d,!1).P(new B.aHB(u,x,w))},
$S:0}
B.cfR.prototype={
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
return A.b(A.uE(p,null).d5(0,C.a1s),$async$$1)
case 7:o=f
if(o.b!==200||o.w.length===0){v=null
x=1
break}l=new Uint8Array(A.c6(o.w))
k=s.d
k=k.length!==0?k:null
x=8
return A.b(B.CF(l,s.c,k,q,r,"Received via QR"),$async$$1)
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
B.cfX.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfY.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.cfZ.prototype={
$1(d){return d.b},
$S:z+2}
B.cfT.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfU.prototype={
$1(d){return d.b},
$S:z+2}
B.cfS.prototype={
$1(d){return A.a4(y.f.a(d),y.N,y.z)},
$S:15}
B.cfV.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.cfW.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.h_0.prototype={
$1(d){return new B.WH(this.a,null)},
$S:z+11}
B.h_1.prototype={
$1(d){return new B.WL(this.a,this.b,this.c,null)},
$S:z+12}
B.dZb.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.e_k.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.e_l.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.e_m.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.e_j(x,d))},
$S:2}
B.e_j.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e_n.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e_o.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.e_p.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.e_q.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e_r.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.e_s.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e_v.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:88}
B.e_t.prototype={
$1(d){var x=this.a
return x.f?null:x.a0f()},
$S:2}
B.e_u.prototype={
$1(d){var x,w,v=null,u=A.p(11),t=C.ax.j(this.a?0.22:0.12),s=d.c
if(C.a.Z(s,"image/")||d.n1(D.TI))s=C.xe
else s=C.a.Z(s,"video/")||d.n1(D.n6)?C.rc:D.aso
x=this.b.a
w=y.p
return new A.C(C.jZ,A.B(A.a([A.r(v,A.W(s,C.ax,v,v,v,18),C.f,v,v,new A.q(t,v,v,u,v,v,C.o),v,36,v,v,v,v,v,36),C.ar,A.E(A.x(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.o(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.gas9(),v,v,v,v,v,v,A.o(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.j,0,C.p),1)],w),C.m,v,C.e,C.j,0,v,v),v)},
$S:z+13}
B.dZc.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dZd.prototype={
$0(){return this.a.r=!1},
$S:0}
B.cg0.prototype={
$2(d,e){return new A.bt(J.m(d),J.m(e),y.M)},
$S:99}
B.cg1.prototype={
$2(d,e){return new A.bt(J.m(d),J.m(e),y.M)},
$S:99}
B.h00.prototype={
$2(d,e){return e===this.a},
$S:272}
B.fvs.prototype={
$1(d){return J.m(d)},
$S:14}
B.fBh.prototype={
$1(d){var x=this.b
B.ibh(C.I_.ga85(this.a)).bD(x.gCQ(x),y.H)},
$S:129}
B.fBi.prototype={
$1(d){return this.a.dc(0,null)},
$S:129}
B.fBj.prototype={
$0(){return null},
$S:11}
B.cgf.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fBk.prototype={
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
B.fFM.prototype={
$1(d){return d.aj()},
$S:z+15}
B.fzw.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fzx.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.cgk.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n1(D.n6)},
$S:z+1}
B.h4m.prototype={
$1(d){return new B.a05(this.a,null)},
$S:z+16}
B.dfm.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fW()},
$S:7}
B.dfk.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a8(w,!1).P(x)
return null},
$S:2}
B.dfl.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.e_i.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a2v()},
$S:12}
B.dZG.prototype={
$0(){var x=J.bIe(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZH.prototype={
$0(){var x=J.bIe(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZf.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dZe(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGL(this.c)}},
$S:0}
B.dZe.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZg.prototype={
$0(){var x=J.bIe(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZl.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dZk(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGL(this.c)}},
$S:0}
B.dZk.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.e_6.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.e_7.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.dZD.prototype={
$1(d){return new B.WI(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.dZA.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.Jm(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.WM(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uO(),$async$$0)
case 5:s=J.a2(t)
x=s.gcl(t)?6:7
break
case 6:x=8
return A.b(r.a2G(s.gI(t)),$async$$0)
case 8:case 7:r.iC(s.gar(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZj.prototype={
$1(d){this.a.adK(d,"No files selected.","Added")},
$S:411}
B.dZL.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a6(0)
else w.u(0,new A.O(x,new B.dZK(),A.U(x).k("O<1,n>")))},
$S:0}
B.dZK.prototype={
$1(d){return d.a},
$S:z+2}
B.dZp.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.zR.cp().d_z(C.a3b,!0),$async$$0)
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
return A.b(B.arM(null,m,o.a.c),$async$$0)
case 8:l=e
if(l==null||J.ca(l)){o.iC("Could not import \u2014 use a Doc Share file or scan a QR code.")
x=1
break}x=9
return A.b(o.uO(),$async$$0)
case 9:o.iC("Imported "+J.aa(l)+" file(s).")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$0,w)},
$S:1}
B.e_3.prototype={
$1(d){return new B.R7(this.a.a.c,this.b,null)},
$S:z+7}
B.e_4.prototype={
$1(d){return new B.a07(this.a.a.c,this.b,null)},
$S:z+18}
B.e_5.prototype={
$1(d){return new B.a04(this.a.a.c,this.b,null)},
$S:z+19}
B.dZB.prototype={
$1(d){return new B.R7(this.a.a.c,this.b,null)},
$S:z+7}
B.dZC.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZX.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.Jm(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a93(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iC("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.ct9(),$async$$0)
case 5:x=6
return A.b(p.uO(),$async$$0)
case 6:r=A.U(t).k("O<1,n>")
r=new A.O(new A.O(t,new B.dZT(p),r),new B.dZU(),r.k("O<ak.E,n>")).c_(0,new B.dZV())
q=A.A(r,r.$ti.k("L.E"))
t=p.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZW(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.r9(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.WS(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZT.prototype={
$1(d){var x=this.a,w=C.d.bp(x.d,new B.dZS(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.dZS.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZU.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.dZV.prototype={
$1(d){return d.length!==0},
$S:3}
B.dZW.prototype={
$1(d){var x=this.a
return new B.a09(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.dZY.prototype={
$1(d){return d.a},
$S:z+2}
B.dZZ.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZR.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.ax.j(0.35),q=A.at(A.r(v,v,C.f,v,v,new A.q(t[4].j(0.35),v,v,A.p(99),v,v,C.o),v,4,v,C.lH,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.o(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.gas9(),v,v,v,v,v,v,A.o(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.Z(p.c,"video/")
w=!x||p.n1(D.n6)?C.tt:C.nU
p=!x||p.n1(D.n6)?"Play video":"View"
return new A.bQ(new A.q(s,v,new A.bD(new A.az(r,1,C.r,-1),C.a1,C.a1,C.a1),C.ly,v,v,C.o),C.bl,A.bo(!0,new A.C(C.CW,A.x(A.a([q,o,t,C.ay,B.a08(!1,u,!1,w,p,new B.dZM(d),v),B.a08(!1,u,!1,C.jE,"Share via QR",new B.dZN(d),"Letters/numbers QR code"),B.a08(!1,u,!1,D.a4i,"Send to their Code",new B.dZO(d),"Enter someone else's personal code"),B.a08(!1,u,!1,C.hz,"Download / save",new B.dZP(d),v),C.ak,B.a08(!1,u,!0,C.ey,"Delete",new B.dZQ(d),v)],y.p),C.al,v,C.e,C.O,0,C.p),v),!0,!1,C.af,!0,!0),v)},
$S:498}
B.dZM.prototype={
$0(){A.a8(this.a,!1).P("view")
return null},
$S:0}
B.dZN.prototype={
$0(){A.a8(this.a,!1).P("qr")
return null},
$S:0}
B.dZO.prototype={
$0(){A.a8(this.a,!1).P("send_my_code")
return null},
$S:0}
B.dZP.prototype={
$0(){A.a8(this.a,!1).P("save")
return null},
$S:0}
B.dZQ.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
B.dZm.prototype={
$1(d){return d.a},
$S:z+2}
B.dZn.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZo.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a95(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.M8(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.r9(s.c,s.f),$async$$0)
case 4:u.iC(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZi.prototype={
$1(d){var x=this.a
x.uP(new B.dZh(x,d,this.b),"Preparing\u2026")},
$S:411}
B.dZh.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iC("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.WM(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ca(s)){t.iC("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bHa(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZE.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.dZF.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aJ(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gN(s)
x=4
return A.b(B.hcB(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZy.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.HB(new B.dZu(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iC("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cp(null,null,!1,null,new B.dZv(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.dZw(s))
case 5:x=8
return A.b(r.b.hW(0,C.Ho,new B.dZx()),$async$$0)
case 8:t=e
if(s.c==null){x=1
break}q=J.a2(t)
if(q.gar(t)){s.iC("Video transfer incomplete. Sender must keep their QR screen open.")
x=1
break}x=9
return A.b(s.uO(),$async$$0)
case 9:s.iC("Received "+q.gI(t)+" video(s) to this phone.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZu.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dZr(x,d,e))},
$S:222}
B.dZr.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dZv.prototype={
$1(d){return new B.aeb(this.a.a,null)},
$S:z+21}
B.dZw.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.dZx.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.dZz.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.JD(o)!=null?3:4
break
case 3:x=5
return A.b(B.a8U(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b48(B.JD(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.arM(new B.dZs(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ca(r)){if(B.hcA(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.Z(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iC(q)
x=1
break}x=10
return A.b(s.uO(),$async$$0)
case 10:o=J.cL(r)
p=o.f5(r,new B.dZt()).gI(0)
s.iC(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZs.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dZq(x,d,e))},
$S:222}
B.dZq.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dZt.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n1(D.n6)},
$S:z+1}
B.dZJ.prototype={
$1(d){return new B.a0a(this.a.a.c,null)},
$S:z+23}
B.dZI.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b29(u.a.c,v.b),$async$$0)
case 2:t.iC(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.e_2.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bQ(new A.q(v[2],x,new A.bD(new A.az(C.ax.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.ly,x,x,C.o),C.bl,A.bo(!0,new A.C(C.CW,A.x(A.a([A.at(A.r(x,x,C.f,x,x,new A.q(v[4].j(0.35),x,x,A.p(99),x,x,C.o),x,4,x,C.lH,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.o(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.ay,B.a08(!0,w,!1,C.mk,"My Code",new B.e__(d),"Your personal code & QR \u2014 others send docs to you"),B.a08(!1,w,!1,D.a4i,"Send to their Code",new B.e_0(this.a,d),"Enter someone else's 5-digit code + letter"),B.a08(!1,w,!1,V.A_,"Import backup",new B.e_1(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.O,0,C.p),x),!0,!1,C.af,!0,!0),x)},
$S:498}
B.e__.prototype={
$0(){A.a8(this.a,!1).P("my_code")
return null},
$S:0}
B.e_0.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.bGT()},
$S:0}
B.e_1.prototype={
$0(){A.a8(this.a,!1).P("import")
return null},
$S:0}
B.e_f.prototype={
$4(d,e,f,g){var x=null
return A.B(A.a([A.JN(D.Tp,x,C.a4d,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.o(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d0(C.d.gH(D.Tp).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.m,x,C.e,C.j,0,x,x)},
$C:"$4",
$R:4,
$S:611}
B.e_d.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.e_e.prototype={
$0(){this.a.akd()
return null},
$S:0}
B.e_g.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*10)),e)},
$S:88}
B.e_h.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.aed(e,w,v,this.b,x.e,x.cc5(w),new B.e_9(x,w),new B.e_a(x,v,w),new B.e_b(x,w),new B.e_c(x,w),null)},
$S:z+24}
B.e_9.prototype={
$0(){this.a.ahs(this.b)
return null},
$S:0}
B.e_a.prototype={
$0(){var x=this.a
return x.l(new B.e_8(x,this.b,this.c))},
$S:0}
B.e_8.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.e_b.prototype={
$0(){this.a.Ph(this.b)
return null},
$S:0}
B.e_c.prototype={
$0(){this.a.ak0(this.b)
return null},
$S:0}
B.dfi.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*18)),e)},
$S:88}
B.dfj.prototype={
$3(d,e,f){return A.e0(C.A,f,e,null,null)},
$S:108}
B.dfG.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:88}
B.dfF.prototype={
$1(d){return this.a.y.$0()},
$S:84}
B.dfC.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.dfD.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.dfE.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.dfA.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aG.gar(w))return A.hb(w,C.A,x,new B.dfy(this.a),C.h5,C.dP,!0,x,!1,x,x)
$.aV.ry$.push(new B.dfz(this.a))
return C.bL},
$S:138}
B.dfy.prototype={
$3(d,e,f){$.aV.ry$.push(new B.dfw(this.a))
return C.bL},
$S:192}
B.dfw.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dft(x))},
$S:7}
B.dft.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dfz.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dfv(x))},
$S:7}
B.dfv.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dfB.prototype={
$3(d,e,f){$.aV.ry$.push(new B.dfx(this.a))
return C.bL},
$S:192}
B.dfx.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dfu(x))},
$S:7}
B.dfu.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dff.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.dfe(x,d))},
$S:1849}
B.dfe.prototype={
$0(){return this.a.f=this.b===C.KO},
$S:0}
B.dfg.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.dfd(x,d))},
$S:7}
B.dfd.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.dfh.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.dfc(x,d))},
$S:7}
B.dfc.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.df8.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.df9.prototype={
$0(){return this.a.e=!1},
$S:0}
B.dfa.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.dfb.prototype={
$1(d){return this.a.d.Ob(0,A.dG(0,0,0,C.h.R(d),0,0))},
$S:6}
B.dfT.prototype={
$0(){var x=this.a.a
return B.tb(x.c,x.d)},
$S:1850}
B.dfU.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.dfV.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.dfW.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dfX.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.dfY.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.dg_.prototype={
$0(){var x=this.a
x.l(new B.dfZ(x))},
$S:0}
B.dfZ.prototype={
$0(){var x=this.a.d
if(x.a.f)x.hv(0)
else x.qK(0)},
$S:0}
B.dfP.prototype={
$1(d){return this.a.S9(this.b)},
$S:12}
B.dfQ.prototype={
$1(d){return this.a.S8(this.b)},
$S:12}
B.dfH.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.dfI.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dfJ.prototype={
$1(d){return D.hPw},
$S:z+25}
B.dfO.prototype={
$2(d,e){if(d)B.WS()},
$S:148}
B.dfK.prototype={
$0(){return this.a.abB(this.b)},
$S:0}
B.dfL.prototype={
$0(){return this.a.aby(this.b)},
$S:0}
B.dfM.prototype={
$0(){return this.a.afV(this.b)},
$S:0}
B.dfN.prototype={
$0(){return this.a.a3m(this.b)},
$S:0}
B.df7.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dfS.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qN(),$async$$0)
case 2:u.l(new B.dfR(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dfR.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cgm.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n1(D.n6)},
$S:z+1}
B.cgn.prototype={
$1(d){var x=d.b,w=A.af("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aE(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.cgl.prototype={
$2(d,e){return this.bnI(d,e)},
bnI(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.WT(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1851}
B.fFl.prototype={
$1(d){if(d===D.aaO&&(this.a.a.a&30)===0)this.a.hc(0)},
$S:z+27}
B.fFm.prototype={
$0(){},
$S:11}
B.fGg.prototype={
bph(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.fst(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a6(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.htS(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bph(d,e)},
$S:1852}
B.fGf.prototype={
$1(d){var x=this
d.b=new B.fGe(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fGe.prototype={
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
return A.b(B.b2a(n,m),$async$$1)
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
return A.b(B.fst(l,n.b,m,n.c,s.d),$async$$1)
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
return A.b(B.a92(m),$async$$1)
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
x(v=B.aBW.prototype,"gcjN","RN",0)
x(v,"gckF","Kx",0)
x(v,"gcka","zi",0)
x(v=B.aFP.prototype,"gcc_","afT",0)
x(v,"gcc0","a0e",0)
x(v,"gczC","ajI",0)
x(v=B.aFS.prototype,"gcc1","a0f",0)
x(v,"gczD","a3K",0)
x(B.aFQ.prototype,"gcc2","afU",0)
x(B.aBV.prototype,"gcc7","cc8",4)
x(v=B.aFR.prototype,"gckb","a1x",0)
x(v,"gcyb","cyc",4)
x(v,"gb59","aBg",0)
x(v,"gcB6","ak7",0)
x(v,"gbTk","Z1",0)
x(v,"gcc6","Fx",0)
x(B.aBX.prototype,"gb8Q","a3J",0)
x(B.aBU.prototype,"gcc9","a0g",0)
x(v=B.aC_.prototype,"gb3V","cit",4)
x(v,"gcc3","afX",0)
x(v=B.aBY.prototype,"gcx6","a3s",0)
x(v,"gb1V","afW",0)
w(B.aBT.prototype,"gazL","azM",8)
x(v=B.aBZ.prototype,"gcn7","ahZ",0)
x(v,"gbSO","aco",0)
w(v,"gazL","azM",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aF,[B.ctT,B.abl,B.aw8,B.aEu,B.aHB,B.jP,B.adU,B.byY,B.Gd,B.Z3])
w(B.ctU,B.ctT)
w(B.b73,B.abl)
x(A.hi,[B.ctP,B.ctQ,B.ctR,B.ctO,B.ctS,B.ctV,B.ctW,B.ctX,B.ctY,B.ctZ,B.cu_,B.cu0,B.cu1,B.fyu,B.fZO,B.fZQ,B.fZP,B.h_2,B.h_3,B.fB3,B.dfn,B.dfp,B.dfo,B.dfs,B.fDd,B.fDH,B.cfR,B.cfY,B.cfZ,B.cfU,B.cfS,B.cfV,B.cfW,B.h_0,B.h_1,B.e_m,B.e_v,B.e_t,B.e_u,B.fvs,B.fBh,B.fBi,B.cgf,B.fBk,B.fFM,B.fzw,B.fzx,B.cgk,B.h4m,B.dfm,B.dfk,B.e_i,B.dZe,B.dZk,B.dZD,B.dZj,B.dZK,B.e_3,B.e_4,B.e_5,B.dZB,B.dZT,B.dZS,B.dZU,B.dZV,B.dZW,B.dZY,B.dZZ,B.dZR,B.dZm,B.dZn,B.dZi,B.dZE,B.dZv,B.dZt,B.dZJ,B.e_2,B.e_f,B.e_g,B.dfi,B.dfj,B.dfG,B.dfF,B.dfA,B.dfy,B.dfw,B.dfz,B.dfB,B.dfx,B.dff,B.dfg,B.dfh,B.dfb,B.dfP,B.dfQ,B.dfJ,B.cgm,B.cgn,B.fFl,B.fGf,B.fGe])
w(B.b74,B.aw8)
x(A.iJ,[B.fZN,B.dfq,B.dfr,B.fDb,B.fDc,B.fDG,B.dZb,B.e_k,B.e_l,B.e_j,B.e_n,B.e_o,B.e_p,B.e_q,B.e_r,B.e_s,B.dZc,B.dZd,B.fBj,B.dfl,B.dZG,B.dZH,B.dZf,B.dZg,B.dZl,B.e_6,B.e_7,B.dZA,B.dZL,B.dZp,B.dZC,B.dZX,B.dZM,B.dZN,B.dZO,B.dZP,B.dZQ,B.dZo,B.dZh,B.dZF,B.dZy,B.dZr,B.dZw,B.dZx,B.dZz,B.dZq,B.dZI,B.e__,B.e_0,B.e_1,B.e_d,B.e_e,B.e_9,B.e_a,B.e_8,B.e_b,B.e_c,B.dfC,B.dfD,B.dfE,B.dft,B.dfv,B.dfu,B.dfe,B.dfd,B.dfc,B.df8,B.df9,B.dfa,B.dfT,B.dfU,B.dfV,B.dfW,B.dfX,B.dfY,B.dg_,B.dfZ,B.dfH,B.dfI,B.dfK,B.dfL,B.dfM,B.dfN,B.df7,B.dfS,B.dfR,B.fFm])
x(A.lY,[B.aec,B.OR,B.abm,B.PR,B.Z2,B.PQ,B.Ge])
x(A.ah,[B.a06,B.WH,B.WL,B.WI,B.a05,B.WJ,B.a07,B.a04,B.R7,B.a09,B.a03,B.a0a])
x(A.ai,[B.aBW,B.aFP,B.aFS,B.aFQ,B.aBV,B.aFR,B.aBX,B.aBU,B.aC_,B.aBY,B.aBT,B.aBZ])
x(A.av,[B.aeG,B.aBS,B.bgC,B.aed,B.aeb,B.bgD])
x(A.jf,[B.cfX,B.cfT,B.cg0,B.cg1,B.h00,B.dZu,B.dZs,B.e_h,B.dfO,B.cgl,B.fGg])
x(A.kv,[B.bm6,B.byz])})()
A.j9(b.typeUniverse,JSON.parse('{"b73":{"abl":[]},"b74":{"aw8":[]},"a06":{"ah":[],"w":[]},"aBW":{"ai":["a06"]},"aeG":{"av":[],"w":[]},"WH":{"ah":[],"w":[]},"WL":{"ah":[],"w":[]},"aFP":{"ai":["WH"]},"aFS":{"ai":["WL"]},"bm6":{"kv":[]},"WI":{"ah":[],"w":[]},"aFQ":{"ai":["WI"]},"a05":{"ah":[],"w":[]},"WJ":{"ah":[],"w":[]},"aed":{"av":[],"w":[]},"a07":{"ah":[],"w":[]},"a04":{"ah":[],"w":[]},"R7":{"ah":[],"w":[]},"a09":{"ah":[],"w":[]},"aeb":{"av":[],"w":[]},"a03":{"ah":[],"w":[]},"a0a":{"ah":[],"w":[]},"aBV":{"ai":["a05"]},"byz":{"kv":[]},"aFR":{"ai":["WJ"]},"aBS":{"av":[],"w":[]},"bgC":{"av":[],"w":[]},"aBX":{"ai":["a07"]},"aBU":{"ai":["a04"]},"aC_":{"ai":["R7"]},"aBY":{"ai":["a09"]},"aBT":{"ai":["a03"]},"aBZ":{"ai":["a0a"]},"bgD":{"av":[],"w":[]}}'))
var y=(function rtii(){var x=A.ar
return{J:x("mU"),k:x("N8()"),o:x("bl<n,n>"),F:x("rL"),g:x("ay<jP?>"),x:x("ay<~>"),V:x("N<ad>"),O:x("N<u>"),W:x("N<bj>"),Y:x("N<a7<n,P>>"),t:x("N<a7<n,@>>"),r:x("N<jP>"),w:x("N<+file,name(md,n)>"),u:x("N<d0>"),s:x("N<n>"),E:x("N<kv>"),a:x("N<dE>"),p:x("N<w>"),Z:x("N<G>"),G:x("bj"),A:x("cA<ai<ah>>"),n:x("ag<jP>"),j:x("ag<@>"),I:x("ag<G>"),M:x("bt<n,n>"),P:x("a7<n,@>"),f:x("a7<@,@>"),m:x("iL"),e:x("iDz"),af:x("Ft"),U:x("jP"),b:x("cu"),C:x("aF"),aK:x("wS"),ab:x("Gd"),br:x("aw8"),v:x("Z3"),N:x("n"),X:x("bp<F>"),Q:x("mq"),D:x("dE"),aw:x("b7<n>"),cd:x("X<a7<n,@>>"),c7:x("w"),ch:x("c5<ag<jP>>"),aW:x("c5<dE?>"),aY:x("c5<~>"),cx:x("aec"),b1:x("bn<ag<jP>>"),cf:x("bn<dE?>"),d4:x("bn<~>"),c4:x("aEu"),bG:x("aHB"),q:x("lj"),B:x("q5<Gd>"),c6:x("q5<abm>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bj?"),_:x("ag<jP>?"),aL:x("ag<@>?"),h:x("a7<n,@>?"),l:x("jP?"),R:x("aF?"),c:x("Z3?"),d:x("+answerQr,transfer(n,ay<ag<jP>>)?"),cw:x("+qrPayload,token,usesRemaining(n,n,G)?"),L:x("+fileCount,mode,qrPayload(G,OR,n)?"),aX:x("+fileCount,qrPayload,token(G,n,n)?"),T:x("n?"),K:x("dE?"),cm:x("adU?"),bk:x("aEu?"),ag:x("aHB?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.b99=new A.az(C.ax,2,C.r,-1)
D.cbT=new A.ab(C.a5,C.a9,C.x,C.a67,null,null)
D.baF=new A.q(null,null,null,C.oh,null,D.cbT,C.o)
D.bc6=new A.q(null,null,null,C.oh,null,E.IX,C.o)
D.ahv=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.aj1=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.ak4=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.alY=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.h_P=new A.D("Your team portal",null,C.dj,null,null,null,null,null,null,null,null,null)
D.heg=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.Fk,null,null,null,null,null,null,null,null,null)
D.dqP=x([D.h_P,C.ak,D.heg],y.p)
D.bBq=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dqP,null)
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
D.a4i=new A.Z(63394,"MaterialIcons",!1)
D.aso=new A.Z(63515,"MaterialIcons",!1)
D.bX6=new A.Z(983813,"MaterialIcons",!1)
D.bUj=new A.Z(62867,"MaterialIcons",!1)
D.bY8=new A.ae(D.bUj,44,C.c,null,null,null)
D.bZe=new A.ae(C.jB,null,C.ae,null,null,null)
D.c_C=new A.ae(C.jF,18,null,null,null,null)
D.c1l=new A.ae(D.a4i,26,C.c,null,null,null)
D.c1X=new A.ae(C.DC,null,null,null,null,null)
D.c2x=new A.ae(C.DH,null,null,null,null,null)
D.c3G=new A.ae(Z.a4t,null,null,null,null,null)
D.c40=new A.ae(C.hQ,16,null,null,null,null)
D.c65=new A.ae(C.vc,28,C.c,null,null,null)
D.c7s=new A.ae(C.vc,16,null,null,null,null)
D.bYq=new A.ae(C.mk,null,null,null,null,null)
D.c8k=new A.ej(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bYq,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c33=new A.ae(C.I9,null,null,null,null,null)
D.c8o=new A.ej(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c33,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bYM=new A.ae(C.DL,null,null,null,null,null)
D.c8x=new A.ej(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bYM,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.cY5=x([C.fs,C.b5,C.ax],y.O)
D.cdE=new A.ab(C.aC,C.aH,C.x,D.cY5,null,null)
D.cXs=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.Tp=x([C.fs,C.ax],y.O)
D.TI=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.n6=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dAF=x([C.mR,C.ax],y.O)
D.eAe={iceServers:0}
D.aOa={urls:0}
D.dNy=new A.bl(D.aOa,["stun:stun.l.google.com:19302"],y.o)
D.dNx=new A.bl(D.aOa,["stun:stun1.l.google.com:19302"],y.o)
D.dfc=x([D.dNy,D.dNx],A.ar("N<a7<n,n>>"))
D.dMB=new A.bl(D.eAe,[D.dfc],A.ar("bl<n,@>"))
D.K6=new B.OR(0,"lanDirect")
D.V_=new B.OR(1,"cloudStash")
D.e3E=new B.OR(2,"inlineInstant")
D.V0=new B.OR(3,"webrtcLink")
D.AL=new B.OR(4,"videoCloud")
D.hef=new A.D("Receive file",null,C.ob,null,null,null,null,null,null,null,null,null)
D.cMY=x([E.aud,C.aa,D.hef],y.p)
D.ftP=new A.c1(C.aK,C.bb,C.j,C.m,null,C.p,null,0,D.cMY,null)
D.eHR=new A.C(C.cB,D.ftP,null)
D.fRB=new A.I(!0,C.c,null,null,null,null,null,C.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.Jr,null,null,null)
D.h0r=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fRB,null,C.K,null,null,null,null,null,null,null)
D.eGW=new A.C(C.zi,D.h0r,null)
D.bgD=new A.cw(C.A,null,null,D.eGW,null)
D.eOb=new A.cS(0,null,0,28,null,null,D.bgD,null)
D.eOv=new B.abm(0,"RTCDataChannelConnecting")
D.aTL=new B.abm(1,"RTCDataChannelOpen")
D.aTM=new B.abm(3,"RTCDataChannelClosed")
D.eOw=new B.Ge(0,"RTCIceConnectionStateNew")
D.eOx=new B.Ge(1,"RTCIceConnectionStateChecking")
D.eOy=new B.Ge(2,"RTCIceConnectionStateCompleted")
D.eOz=new B.Ge(3,"RTCIceConnectionStateConnected")
D.eOA=new B.Ge(4,"RTCIceConnectionStateCount")
D.eOB=new B.Ge(5,"RTCIceConnectionStateFailed")
D.eOC=new B.Ge(6,"RTCIceConnectionStateDisconnected")
D.aTN=new B.Ge(7,"RTCIceConnectionStateClosed")
D.aTO=new B.Z2(0,"RTCIceGatheringStateNew")
D.eOD=new B.Z2(1,"RTCIceGatheringStateGathering")
D.aaO=new B.Z2(2,"RTCIceGatheringStateComplete")
D.aaP=new B.PQ(0,"RTCPeerConnectionStateClosed")
D.aTP=new B.PQ(1,"RTCPeerConnectionStateFailed")
D.aTQ=new B.PQ(2,"RTCPeerConnectionStateDisconnected")
D.aTR=new B.PQ(3,"RTCPeerConnectionStateNew")
D.aTS=new B.PQ(4,"RTCPeerConnectionStateConnecting")
D.aTT=new B.PQ(5,"RTCPeerConnectionStateConnected")
D.eOE=new B.PR(0,"RTCSignalingStateStable")
D.eOF=new B.PR(1,"RTCSignalingStateHaveLocalOffer")
D.eOG=new B.PR(2,"RTCSignalingStateHaveRemoteOffer")
D.eOH=new B.PR(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eOI=new B.PR(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aTU=new B.PR(5,"RTCSignalingStateClosed")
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
D.hPw=new B.a03(null)
D.aeg=new B.aec(0,"docShare")
D.aeh=new B.aec(1,"gate")
D.Y_=new B.aec(2,"gateNoIndividual")})();(function staticFields(){$.aQn=null
$.fpM=function(){var x=y.N
return A.S(x,x)}()
$.Hq=A.S(y.N,y.D)
$.aif=A.S(y.N,A.ar("md"))
$.Sw=A.S(y.N,y.D)
$.fqu=A.S(y.N,A.ar("adU"))
$.cge=A.S(y.S,A.ar("byY"))
$.htR=1
$.ijR=null
$.ijQ=null
$.iax=null
$.hi7=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iE5","hMQ",()=>new B.ctU())
x($,"iBZ","hmj",()=>C.a.q(A.bu(A.bu(A.bu(A.HX(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["NbuOYfuxEnIUqrLOp9i9CSk1gg8="]=a.current})($__dart_deferred_initializers__);