((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,L,M,B={ctA:function ctA(){},
i3z(d){var x=null,w=new B.b6T(d,D.eN2,new A.q4(x,x,y.c6),new A.q4(x,x,y.B))
w.bCG(d)
return w},
b6T:function b6T(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
ctv:function ctv(d){this.a=d},
ctw:function ctw(d){this.a=d},
ctx:function ctx(d){this.a=d},
ctu:function ctu(d){this.a=d},
cty:function cty(d){this.a=d},
i3A(d,e){var x=y.N
x=new B.b6U(d,e,A.S(x,y.e),A.S(x,y.z))
x.bCH(d,e)
return x},
b6U:function b6U(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
ctB:function ctB(d){this.a=d},
ctC:function ctC(d){this.a=d},
ctD:function ctD(d){this.a=d},
ctE:function ctE(d){this.a=d},
ctF:function ctF(d){this.a=d},
ctG:function ctG(d){this.a=d},
ctH:function ctH(d){this.a=d},
ctI:function ctI(d){this.a=d},
hhk(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.V(A.bd("IndexedDB not available"))
return C.xj.Hw(x,"ngmy_doc_share_v1",new B.fy9(),1)},
iai(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.c7(d))
if(y.J.b(d))return new Uint8Array(A.c7(J.ev(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.c7(A.vS(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.c7(d))
if(typeof d=="string")try{x=C.cN.aM(d)
return x}catch(w){return v}return v},
SE(d,e){return B.iqy(d,e)},
iqy(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$SE=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aQd
x=7
return A.b(o==null?$.aQd=B.hhk():o,$async$SE)
case 7:s=g
r=new Uint8Array(A.c7(e))
q=J.mA(s,"blobs","readwrite")
C.iF.ms(J.mz(q,"blobs"),r,d)
x=8
return A.b(J.oP(q),$async$SE)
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
return A.i($async$SE,w)},
SD(d){return B.iqx(d)},
iqx(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$SD=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aQd
x=7
return A.b(o==null?$.aQd=B.hhk():o,$async$SD)
case 7:s=f
r=J.mA(s,"blobs","readonly")
x=8
return A.b(C.iF.yn(J.mz(r,"blobs"),d),$async$SD)
case 8:q=f
x=9
return A.b(J.oP(r),$async$SD)
case 9:o=B.iai(q)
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
return A.i($async$SD,w)},
aiM(d){return B.iqw(d)},
iqw(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$aiM=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aQd
x=7
return A.b(p==null?$.aQd=B.hhk():p,$async$aiM)
case 7:s=f
r=J.mA(s,"blobs","readwrite")
C.iF.H0(J.mz(r,"blobs"),d)
x=8
return A.b(J.oP(r),$async$aiM)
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
return A.i($async$aiM,w)},
fy9:function fy9(){},
id_(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.brL(w,v))}return u},
hJy(d,e){var x,w={},v=A.aZ3("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.fZo(w,v,e)
C.xl.pb(v,"change",new B.fZq(w,v,!1))
C.xl.pb(v,"cancel",new B.fZp(w))
$.eJ.mU()
v.click()
A.bO(C.amq,new B.fZn(w),y.H)},
fZo:function fZo(d,e,f){this.a=d
this.b=e
this.c=f},
fZq:function fZq(d,e,f){this.a=d
this.b=e
this.c=f},
fZp:function fZp(d){this.a=d},
fZn:function fZn(d){this.a=d},
E5(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$E5=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd4()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gV4()?3:4
break
case 3:x=5
return A.b(B.hE3(e,d,s,!0,!1,f,g,h,!1,i),$async$E5)
case 5:x=1
break
case 4:x=6
return A.b(B.Sg(d,s,f,g,h,i),$async$E5)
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
return A.b(B.JA(s,d),$async$E5)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.ftr(s,d),$async$E5)
case 14:x=12
return A.b(r.hE3(q,p,o,n,m,l,k,j,a1,i),$async$E5)
case 12:x=8
break
case 10:x=15
return A.b(A.a8(e,!1).cg(A.ek(new B.fZD(s,i,d,f,g,h),!1,null,y.H)),$async$E5)
case 15:x=8
break
case 11:x=16
return A.b(A.a8(e,!1).cg(A.ek(new B.fZE(s,i,d,f,g,h),!1,null,y.H)),$async$E5)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$E5,w)},
Sg(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$Sg=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1S(e),$async$Sg)
case 3:u=k
x=4
return A.b(B.aru(d,e,!1),$async$Sg)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.JA(e,d),$async$Sg)
case 7:if(k){v=D.adT
x=1
break}x=8
return A.b(B.WC(e),$async$Sg)
case 8:v=t?D.XD:D.adU
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b1Q(d,e)){v=D.adT
x=1
break}x=11
return A.b(B.WC(e),$async$Sg)
case 11:v=t?D.XD:D.adU
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hc5(d,e)){v=D.adT
x=1
break}x=14
return A.b(B.WC(e),$async$Sg)
case 14:v=D.XD
x=1
break
case 13:v=t?D.XD:D.adU
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Sg,w)},
ftr(d,e){var x=0,w=A.j(y.y),v
var $async$ftr=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b1Q(e,d)){v=!1
x=1
break}x=3
return A.b(B.b1S(d),$async$ftr)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ftr,w)},
hE3(d,e,f,g,h,i,j,k,l,m){return A.a8(d,!1).cg(A.ek(new B.fAJ(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hyh(d,e,f,g,h,i,j){return new B.a_Z(e,j,d,g,h,i,f,null)},
fCQ(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fCQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fCT(A.Q(d).ax.a===C.H,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fCQ)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fCQ,w)},
fDk(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fDk=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
r=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fDm(A.Q(d).ax.a===C.H,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fDk)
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
return A.i($async$fDk,w)},
hhw(d,e,f,g){var x=null,w=A.W(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aR
return A.bC(x,new A.b7(4,A.p(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
fR5(d,e){var x=0,w=A.j(y.H),v
var $async$fR5=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.WC(e),$async$fR5)
case 3:if(d.e==null){x=1
break}A.a8(d,!1).ea()
case 1:return A.h(v,w)}})
return A.i($async$fR5,w)},
fZD:function fZD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZE:function fZE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ae2:function ae2(d,e){this.a=d
this.b=e},
fAJ:function fAJ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_Z:function a_Z(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aBN:function aBN(){this.c=this.a=this.d=null},
df5:function df5(d,e){this.a=d
this.b=e},
df2:function df2(d){this.a=d},
df4:function df4(d){this.a=d},
df3:function df3(d){this.a=d},
df7:function df7(){},
df6:function df6(d){this.a=d},
aew:function aew(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEl:function aEl(d,e){this.a=d
this.b=e},
aHs:function aHs(d,e,f){this.a=d
this.b=e
this.c=f},
fCT:function fCT(d,e,f){this.a=d
this.b=e
this.c=f},
fCR:function fCR(d){this.a=d},
fCS:function fCS(d,e,f){this.a=d
this.b=e
this.c=f},
fDm:function fDm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fDl:function fDl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cfw(d,e,f,g,h){return B.hZG(d,e,f,g,h)},
hZG(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$cfw=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a2(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.h7(r.dW(d,new B.cfx(s,e,h,g,f,q),y.g),y.l),$async$cfw)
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
return A.i($async$cfw,w)},
b1N(d,e,f,g,h){return B.hZH(d,e,f,g,h)},
hZH(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1N=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.awP("GET",d)
o=A.bHr()
if(o==null)o=new A.Ic(A.a([],y.W))
x=7
return A.b(o.fl(0,s).d5(0,C.H8),$async$b1N)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DK(),$async$b1N)
case 8:q=j
if(J.aa(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.CA(q,h,o,e,f,"Received via QR")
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
return A.i($async$b1N,w)},
b1M(d){return B.hZE(d)},
hZE(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b1M=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uC(d,null).d5(0,C.qN),$async$b1M)
case 7:s=f
if(s.b!==200){v=null
x=1
break}p=s
r=C.S.aN(0,A.m2(A.m_(p.e)).cF(0,p.w),null)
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
return A.i($async$b1M,w)},
cfv(d){return B.hZF(d)},
hZF(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$cfv=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uC(d,null).d5(0,C.qQ),$async$cfv)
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
return A.i($async$cfv,w)},
cfx:function cfx(d,e,f,g,h,i){var _=this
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
Jy(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=A.af("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
hZM(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.Z(t,u))return B.Jy(C.a.aX(t,u.length))}return null},
hZN(d){var x=B.Jy(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
hZI(){var x,w=$.ob(),v=J.eI(5,y.S)
for(x=0;x<5;++x)v[x]=w.aL(10)
return C.d.i5(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(24)]},
a8I(d){return B.hZJ(d)},
hZJ(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a8I=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fr(d,null,!1,C.bP),$async$a8I)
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
return A.i($async$a8I,w)},
a8J(d,e){return B.hZK(d,e)},
hZK(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a8J=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.iQ(d,e,!1,!1,C.d3,null),$async$a8J)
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
return A.i($async$a8J,w)},
Cz(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Cz=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$Cz)
case 3:u=f
t=C.a.i(i)
s=A.b_(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.Jy(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a8K(r),$async$Cz)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a8I("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$Cz)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.Jy(J.l(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aE("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$Cz)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.hZI()
x=14
return A.b(B.a8K(m),$async$Cz)
case 14:if(f!=null){x=12
break}l=new A.Y(Date.now(),0,!1).ac().al()
x=15
return A.b(B.a8J("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cz)
case 15:k=f
x=16
return A.b(B.a8J("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cz)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aE("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$Cz)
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
return A.i($async$Cz,w)},
a8K(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a8K=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.Jy(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a8I("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a8K)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.l(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8K,w)},
a8L(d,e,f,g){return B.hZO(d,e,f,g)},
hZO(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a8L=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a2(d)
if(g.gar(d)){v=!1
x=1
break}r=B.Jy(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a8K(r),$async$a8L)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cL(d,0,new B.cfD())>1048576||g.aS(d,new B.cfE())){v=B.FF(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a8W("myCode",d,a0),$async$a8L)
case 4:u=a3
try{t=C.S.aN(0,u,null)
if(y.f.b(t)){s=J.t(t,"files")
if(!y.j.b(s)||J.ca(s)||J.aa(s)!==g.gI(d)){e.$1("Could not read file data. For large files use NGMY Transfer or try again.")
v=!1
x=1
break}}}catch(a1){e.$1("Could not prepare files for sending.")
v=!1
x=1
break}if(J.aa(u)>25165824){e.$1("Large file \u2014 switching to cloud storage\u2026")
v=B.FF(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b1V(u,g.gI(d),a0),$async$a8L)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.ob().aL(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dW(d,new B.cfF(),i)
h=A.A(h,h.$ti.k("ak.E"))
x=6
return A.b(B.b1O(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],i,y.z),q),$async$a8L)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8L,w)},
FF(d,e,f,g,h){return B.hZL(d,e,f,g,h)},
hZL(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FF=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$FF)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cL(a6)
k=l.cL(a6,0,new B.cfz())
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
a1=B.JC(a9,q)
a0=new A.Lp(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$FF)
case 11:if(!b1){x=10
break}n=a0.gN(0)
if(J.aa(n)===0){x=9
break}m=A.v(p)+".part"+C.a.b3(J.l(o),5,"0")
a1=$.f4().b
a1===$&&A.d()
a1=a1.at
a1===$&&A.d()
a2=a1.c
a2===$&&A.d()
a4=A.nP(null,null,e,e)
a4.u(0,a1.b)
x=12
return A.b(new A.ace(a1.a,a4,"media",a1.d,a2).AL(m,n,new A.EW(!0,q.c)),$async$FF)
case 12:J.bR(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a5(0),$async$FF)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aSZ(r),$async$FF)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dW(a6,new B.cfA(),e)
a1=A.A(a1,a1.$ti.k("ak.E"))
x=19
return A.b(B.b1O(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],e,d),a8),$async$FF)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aSZ(r),$async$FF)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FF,w)},
b1O(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b1O=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a8I(t),$async$b1O)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b9(r,new B.cfy(),y.P)
r=A.A(r,r.$ti.k("ak.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a8J(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1O,w)},
OJ(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$OJ=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a8I("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$OJ)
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
if(J.l(j==null?"":j)==="done"){r.push(k)
x=4
break}j=k.h(0,"type")
x=J.l(j==null?"stash":j)==="storage"?6:7
break
case 6:x=8
return A.b(B.b1P(k,a0),$async$OJ)
case 8:i=a3
if(i>0){m+=i
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 7:j=k.h(0,"stashToken")
h=C.a.i(J.l(j==null?"":j))
if(h.length===0){r.push(k)
x=4
break}x=9
return A.b(B.b1U(h),$async$OJ)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.WJ(g,a0),$async$OJ)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.aa(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("K.E")
e=A.A(new A.X(r,new B.cfB(),q),n)
d=A.A(new A.X(r,new B.cfC(),q),n)
q=A.A(e,y.P)
C.d.u(q,A.cF(d,0,A.ds(50,"count",y.S),A.U(d).c))
x=11
return A.b(B.a8J("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$OJ)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$OJ,w)},
b1P(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b1P=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:h=d.h(0,"files")
if(!y.j.b(h)||J.ca(h)){v=0
x=1
break}u=d.h(0,"senderEmail")
t=J.l(u==null?"":u)
s=A.a([],y.s)
u=J.aJ(h),r=y.f,q=0
case 3:if(!u.A()){x=4
break}p=u.gN(u)
if(!r.b(p)){x=3
break}o=J.a2(p)
n=o.h(p,"name")
m=J.l(n==null?"file":n)
n=o.h(p,"mime")
l=J.l(n==null?"application/octet-stream":n)
n=o.h(p,"storageBase")
k=J.l(n==null?"":n)
o=A.aT(o.h(p,"partCount"))
j=o==null?null:C.h.M(o)
if(j==null)j=0
if(k.length===0||j<=0){x=3
break}i=B.iuO(k,j)
C.d.u(s,i)
x=5
return A.b(B.E3(l,m,"Received via My Code",t,e,i),$async$b1P)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aSZ(s),$async$b1P)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1P,w)},
cfD:function cfD(){},
cfE:function cfE(){},
cfF:function cfF(){},
cfz:function cfz(){},
cfA:function cfA(){},
cfy:function cfy(){},
cfB:function cfB(){},
cfC:function cfC(){},
fZA(d,e){var x=0,w=A.j(y.H)
var $async$fZA=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a8(d,!1).cg(A.ek(new B.fZB(e),!1,null,y.H)),$async$fZA)
case 2:return A.h(null,w)}})
return A.i($async$fZA,w)},
bGY(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bGY=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ca(e)){v=!1
x=1
break}x=3
return A.b(A.a8(d,!1).cg(A.ek(new B.fZC(g,e,f),!1,null,y.y)),$async$bGY)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bGY,w)},
fZB:function fZB(d){this.a=d},
fZC:function fZC(d,e,f){this.a=d
this.b=e
this.c=f},
Wz:function Wz(d,e){this.c=d
this.a=e},
aFG:function aFG(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
dYR:function dYR(d,e){this.a=d
this.b=e},
WD:function WD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFJ:function aFJ(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
e__:function e__(d){this.a=d},
e_0:function e_0(d){this.a=d},
e_1:function e_1(d){this.a=d},
dZZ:function dZZ(d,e){this.a=d
this.b=e},
e_2:function e_2(d){this.a=d},
e_3:function e_3(d){this.a=d},
e_4:function e_4(d,e){this.a=d
this.b=e},
e_5:function e_5(d,e){this.a=d
this.b=e},
e_6:function e_6(d,e){this.a=d
this.b=e},
e_7:function e_7(d){this.a=d},
e_a:function e_a(){},
e_8:function e_8(d){this.a=d},
e_9:function e_9(d,e){this.a=d
this.b=e},
blW:function blW(){},
WA:function WA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFH:function aFH(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
dYS:function dYS(d){this.a=d},
dYT:function dYT(d){this.a=d},
hc6(d){var x=d.ij
if(x>=0)return C.n.M(x)
return 10},
hZQ(d){var x=d.la
if(x>=0)return x
return 4.99},
hZP(d){var x=d.lV,w=y.N
w=x.j5(x,new B.cfH(),w,w)
return w},
htk(d){var x=d.kJ,w=y.N
w=x.j5(x,new B.cfI(),w,w)
return w},
b1S(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b1S=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b1S)
case 7:s=f
r=A.v(p)
r=A.b_(J.t(s.a,"ngmy_doc_share_path_"+r))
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
return A.i($async$b1S,w)},
a8N(d,e){var x=0,w=A.j(y.H),v,u
var $async$a8N=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a8N)
case 4:x=3
return A.b(g.aE("String","ngmy_doc_share_path_"+u,e),$async$a8N)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a8N,w)},
WC(d){var x=0,w=A.j(y.H),v,u
var $async$WC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$WC)
case 4:x=3
return A.b(f.U(0,"ngmy_doc_share_path_"+u),$async$WC)
case 3:case 1:return A.h(v,w)}})
return A.i($async$WC,w)},
hc5(d,e){var x,w,v
if(B.hZQ(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.hZP(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bm(w)
return v!=null&&v.ca(new A.Y(Date.now(),0,!1))},
b1Q(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.htk(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bm(x)
return w!=null&&w.ca(new A.Y(Date.now(),0,!1))},
htl(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a4(B.htk(d),x,x)
x=w.h(0,t)
v=A.bm(x==null?"":x)
u=v!=null&&v.ca(new A.Y(Date.now(),0,!1))?v:new A.Y(Date.now(),0,!1)
w.n(0,t,u.bO(A.dG(f,0,0,0,0,0).a).ac().al())
d.kJ=w},
arv(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$arv=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$arv)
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
return A.i($async$arv,w)},
arw(d){var x=0,w=A.j(y.H),v,u,t
var $async$arw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.arv(d),$async$arw)
case 3:u=f
x=5
return A.b(A.aB(),$async$arw)
case 5:x=4
return A.b(f.aE("Int","ngmy_doc_share_usage_"+t,u+1),$async$arw)
case 4:case 1:return A.h(v,w)}})
return A.i($async$arw,w)},
aru(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$aru=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hc6(d)
if(u<=0){v=!1
x=1
break}if(B.hc5(d,e)){v=!1
x=1
break}x=3
return A.b(B.arv(e),$async$aru)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aru,w)},
b1R(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b1R=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.JA(e,d),$async$b1R)
case 3:if(g){v=-1
x=1
break}u=B.hc6(d)
if(u<=0){v=-1
x=1
break}if(B.hc5(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.arv(e),$async$b1R)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1R,w)},
cfK(d,e,f){var x=0,w=A.j(y.y),v
var $async$cfK=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.JA(e,d),$async$cfK)
case 3:if(h){v=!1
x=1
break}v=B.aru(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfK,w)},
cfJ(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cfJ=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
x=3
return A.b(B.cfK(d,u,i.gV4()),$async$cfJ)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfJ,w)},
a8M(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a8M=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
if(i.gV4()){v=!0
x=1
break}if(B.b1Q(d,u)){v=!0
x=1
break}x=5
return A.b(A.lU(u,C.UX),$async$a8M)
case 5:x=k?3:4
break
case 3:B.htl(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a8M)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lu(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.UX,"Doc Share for Organizations"),$async$a8M)
case 7:if(!k){v=!1
x=1
break}B.htl(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a8M)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8M,w)},
cfH:function cfH(){},
cfI:function cfI(){},
h_z(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$h_z=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$h_z)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fpr.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i_([r],e.c))
s.toString
$.fpr.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$h_z,w)},
ixg(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fpr.bq($.fpr,new B.h_B(d))},
h_B:function h_B(d){this.a=d},
fra(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$fra=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
r=A.aE(e,s,"_")
s=(self.URL||self.webkitURL).createObjectURL(A.i_([d],f))
s.toString
u=A.ni(s)
u.download=r
t=u.style
t.display="none"
t=document.body
if(t!=null)t.appendChild(u).toString
u.click()
x=3
return A.b(A.bO(C.jX,null,y.H),$async$fra)
case 3:C.BA.fv(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eJ.mU()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fra,w)},
ahH(d,e,f){var x=0,w=A.j(y.H),v
var $async$ahH=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fq9.n(0,d,new B.adK(A.bA(e,!0,v)))
x=3
return A.b(A.aB(),$async$ahH)
case 3:x=2
return A.b(h.aE("String",d+"_manifest",C.S.au(A.J(["parts",e,"size",f],v,y.C),null)),$async$ahH)
case 2:return A.h(null,w)}})
return A.i($async$ahH,w)},
ahC(d){return B.if2(d)},
if2(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ahC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fq9.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$ahC)
case 3:u=j.b_(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.S.aN(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ca(s)){v=null
x=1
break}o=J.b9(s,new B.fv7(),y.N)
n=A.A(o,o.$ti.k("ak.E"))
r=n
o=A.aT(J.t(t,"size"))
m=o==null?null:C.h.M(o)
q=m==null?0:m
p=new B.adK(r)
$.fq9.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$ahC,w)},
S7(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$S7=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.c7(e))
$.Hk.n(0,d,u)
x=3
return A.b(B.SE(d,u),$async$S7)
case 3:t=g
if(!t)$.am.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$S7,w)},
aQA(d){return B.if0(d)},
if0(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQA=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.Hk.h(0,d)
if(n!=null&&!C.aG.gar(n)){v=n
x=1
break}x=3
return A.b(B.SD(d),$async$aQA)
case 3:p=f
if(p!=null&&!C.aG.gar(p)){$.Hk.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aQA)
case 4:s=f
r=A.b_(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cN.aM(r)
x=!J.ca(q)?9:10
break
case 9:B.S7(d,q)
x=11
return A.b(J.fI(s,d),$async$aQA)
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
return A.i($async$aQA,w)},
iaM(d){if(d==null)return A.fz(null,y.K)
if(y.J.b(d))return A.fz(new Uint8Array(A.c7(J.ev(d,0,null))),y.K)
if(y.D.b(d))return A.fz(new Uint8Array(A.c7(d)),y.K)
if(y.Q.b(d))return A.fz(new Uint8Array(A.c7(A.vS(d,0,null))),y.K)
if(y.I.b(d))return A.fz(new Uint8Array(A.c7(d)),y.K)
return A.fz(null,y.K)},
a3w(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a3w=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bn($.bF,y.cf)
t=new A.c5(u,y.aW)
s=y.aK
A.fH(r,"loadend",new B.fAX(r,t),!1,s)
A.fH(r,"error",new B.fAY(t),!1,s)
r.readAsArrayBuffer(d)
v=u.hW(0,C.OW,new B.fAZ())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a3w,w)},
aQT(d,e,f){return B.ihm(d,e,f)},
ihm(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aQT=A.e(function(g,a0){if(g===1){t.push(a0)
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
return A.b(B.a3w(i),$async$aQT)
case 10:p=a0
if(p==null||p.length===0){$.am.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.aa(j)
x=11
return A.b(B.SE(o,p),$async$aQT)
case 11:n=a0
if(!n){$.am.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bR(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.aa(j)===0){x=1
break}x=12
return A.b(B.ahH(k,j,s),$async$aQT)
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
return A.i($async$aQT,w)},
aQS(d,e,f){return B.ihl(d,e,f)},
ihl(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQS=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aQT(d,e,f),$async$aQS)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a3w(f),$async$aQS)
case 10:r=h
if(r==null||r.length===0){$.am.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.Hk.n(0,s,r)
$.Sp.n(0,s,r)
x=11
return A.b(B.S7(s,r),$async$aQS)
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
return A.i($async$aQS,w)},
CA(d,e,f,g,h,i){return B.hZZ(d,e,f,g,h,i)},
hZZ(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$CA=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.d6.aL(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jP(p,q,o,n,new A.Y(Date.now(),0,!1).ac().al(),a0,f,B.b1Y(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.S7(s,d),$async$CA)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$CA)
case 10:r=a2
x=11
return A.b(r.aE("String",s,C.cP.gcl().aM(d)),$async$CA)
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
return A.b(B.Bq(e),$async$CA)
case 12:j=a2
J.bR(j,m)
x=13
return A.b(B.Hu(e,j),$async$CA)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$CA,w)},
WE(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$WE=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.Bq(d),$async$WE)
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
k=B.htn(n,null,l)
l=o.size
l.toString
j=new A.Y(Date.now(),0,!1).ac().al()
i=new B.jP(m,n,k,l,j,"From folder",null,B.b1Y(),null)
$.ai5.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a3w(o),$async$WE)
case 7:g=a1
x=g!=null&&!C.aG.gar(g)?8:10
break
case 8:$.Hk.n(0,h,g)
$.Sp.n(0,h,g)
B.S7(h,g)
x=9
break
case 10:x=11
return A.b(B.aQS(d,m,o),$async$WE)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.H)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.Hu(d,t),$async$WE)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WE,w)},
hca(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hca=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.htn(r,C.d.gak(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.JB(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aG.gar(s)){v=B.CA(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hca,w)},
JB(d,e,f,g,h,i){return B.hZY(d,e,f,g,h,i)},
hZY(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$JB=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.d6.aL(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.Lp(A.ds(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$JB)
case 8:if(!a6){x=7
break}m=j.gN(0)
if(J.ca(m)){x=6
break}J.fs(n,m)
o+=J.aa(m)
case 9:if(!(J.aa(n)>=1048576)){x=10
break}l=new Uint8Array(A.c7(J.Tg(n,0,1048576)))
h=n
h.$flags&1&&A.aj(h,18)
A.ka(0,1048576,J.aa(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.SE(k,l),$async$JB)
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
return A.b(j.a5(0),$async$JB)
case 12:x=s.pop()
break
case 5:x=J.aa(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.SE(k,new Uint8Array(A.c7(n))),$async$JB)
case 15:J.bR(q,k)
case 14:if(J.aa(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.ahH(r,q,g),$async$JB)
case 16:f=new B.jP(i,a1,a0,g,new A.Y(Date.now(),0,!1).ac().al(),a2,null,B.b1Y(),null)
x=17
return A.b(B.Bq(d),$async$JB)
case 17:e=a6
J.bR(e,f)
x=18
return A.b(B.Hu(d,e),$async$JB)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$JB,w)},
WG(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$WG=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.ai5.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a3w(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.ahC(s),$async$WG)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.SD(u[o]),$async$WG)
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
v=A.vS(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.H)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.Sp.h(0,s)
if(i==null)i=$.Hk.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.t9(d,e),$async$WG)
case 12:i=a0
if(i!=null&&!C.aG.gar(i))$.Sp.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.vS(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WG,w)},
htn(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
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
t9(d,e){return B.i__(d,e)},
i__(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$t9=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.Sp.h(0,f)
if(e==null)e=$.Hk.h(0,f)
if(e!=null&&!C.aG.gar(e)){v=e
x=1
break}s=$.ai5.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a3w(s),$async$t9)
case 9:r=a3
if(r!=null&&!C.aG.gar(r)){$.Hk.n(0,f,r)
$.Sp.n(0,f,r)
B.S7(f,r)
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
return A.b(B.ahC(f),$async$t9)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.adG(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.SD(g[l]),$async$t9)
case 16:k=a3
if(k!=null&&!C.aG.gar(k))n.K(0,k)
case 14:g.length===m||(0,A.H)(g),++l
x=13
break
case 15:r=n.a88()
if(!C.aG.gar(r)){$.Hk.n(0,f,r)
$.Sp.n(0,f,r)
v=r
x=1
break}$.am.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aQA(f),$async$t9)
case 17:j=a3
if(j!=null&&!C.aG.gar(j)){$.Sp.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.WG(a0,a1,0,g),$async$t9)
case 20:i=a3
if(i!=null&&!C.aG.gar(i)){h=new Uint8Array(A.c7(i))
$.Hk.n(0,f,h)
$.Sp.n(0,f,h)
B.S7(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$t9,w)},
i_2(d){var x,w,v=$.ai5.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
i_3(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i_([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
i_0(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
arC(d,e,f,g,h){return B.i_1(d,e,f,g,h)},
i_1(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$arC=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.ai5.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a3w(s),$async$arC)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.t9(g,e),$async$arC)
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
return A.b(n.jj(d).AL(h,r,new A.EW(!0,e.c)),$async$arC)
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
return A.i($async$arC,w)},
htp(d,e,f,g,h){var x,w,v,u,t=$.hto
$.hto=t+1
x=Date.now()
w=""+1000*x+"_"+C.d6.aL(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.cfV.n(0,t,new B.byN(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.adG(u)))
return t},
hcb(d){var x=0,w=A.j(y.H)
var $async$hcb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hcb,w)},
JC(d,e){var $async$JC=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.ai5.h(0,h)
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
return A.qL(B.WG(d,e,p,o<q?o:q),$async$JC,w)
case 8:n=a1
x=n!=null&&!C.aG.gar(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qL(A.GU(n),$async$JC,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qL(B.ahC("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$JC,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qL(B.SD(h[l]),$async$JC,w)
case 18:k=a1
x=k!=null&&!C.aG.gar(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qL(A.GU(k),$async$JC,w)
case 21:case 20:case 16:h.length===r||(0,A.H)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qL(B.t9(d,e),$async$JC,w)
case 22:j=a1
x=j!=null&&!C.aG.gar(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qL(A.GU(A.vS(j,p,o<i?o:i)),$async$JC,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qL(null,0,w)
case 2:return A.qL(t.at(-1),1,w)}})
var x=0,w=A.hCH($async$JC,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hET(w)},
b2_(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b2_=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.cfV.h(0,d)
if(t==null||J.ca(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a6q(),$async$b2_)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b2_,w)},
WF(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$WF=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfV.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a6q(),$async$WF)
case 3:u=r.w
if(u.length===0||r.z<=0){$.am.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.ahH(r.c,u,r.z),$async$WF)
case 4:t=new B.jP(r.b,r.d,r.e,r.z,new A.Y(Date.now(),0,!1).ac().al(),r.f,r.r,B.b1Y(),null)
u=r.a
x=5
return A.b(B.Bq(u),$async$WF)
case 5:s=f
J.bR(s,t)
x=6
return A.b(B.Hu(u,s),$async$WF)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WF,w)},
a8T(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a8T=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfV.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.aiM(u[s]),$async$a8T)
case 6:case 4:u.length===t||(0,A.H)(u),++s
x=3
break
case 5:r.x.a6(0)
case 1:return A.h(v,w)}})
return A.i($async$a8T,w)},
cfX(d,e,f){var x=0,w=A.j(y.H)
var $async$cfX=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDT(d,e,f),$async$cfX)
case 2:return A.h(null,w)}})
return A.i($async$cfX,w)},
cfY(d,e,f){var x=0,w=A.j(y.H)
var $async$cfY=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDU(d,e,f),$async$cfY)
case 2:return A.h(null,w)}})
return A.i($async$cfY,w)},
FG(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FG=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Bq(d),$async$FG)
case 2:p=g
J.mS(p,new B.cfW(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.Hk.U(0,v)
$.ai5.U(0,e)
x=3
return A.b(B.ahC(v),$async$FG)
case 3:u=g
$.fq9.U(0,v)
x=4
return A.b(A.aB(),$async$FG)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FG)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FG)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.aiM(s[q]),$async$FG)
case 12:case 10:s.length===r||(0,A.H)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.aiM(v),$async$FG)
case 13:x=14
return A.b(B.Hu(d,p),$async$FG)
case 14:return A.h(null,w)}})
return A.i($async$FG,w)},
b1Z(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b1Z=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.t9(d,e),$async$b1Z)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.fra(t,A.aE(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1Z,w)},
Bq(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$Bq=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$Bq)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.b_(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.S.aN(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b9(u,new B.fB_(),y.U)
r=A.A(r,r.$ti.k("ak.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$Bq,w)},
Hu(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$Hu=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$Hu)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b9(e,new B.fFr(),y.P)
t=A.A(t,t.$ti.k("ak.E"))
x=3
return A.b(v.aE("String","ngmy_doc_share_index_v1_"+u,C.S.au(t,null)),$async$Hu)
case 3:return A.h(null,w)}})
return A.i($async$Hu,w)},
bDT(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDT=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bq(d),$async$bDT)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fzb(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aGG(f))
x=4
return A.b(B.Hu(d,u),$async$bDT)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDT,w)},
bDU(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDU=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bq(d),$async$bDU)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fzc(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cPc(f))
x=4
return A.b(B.Hu(d,u),$async$bDU)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDU,w)},
adK:function adK(d){this.a=d},
fv7:function fv7(){},
fAX:function fAX(d,e){this.a=d
this.b=e},
fAY:function fAY(d){this.a=d},
fAZ:function fAZ(){},
cfW:function cfW(d){this.a=d},
byN:function byN(d,e,f,g,h,i,j,k,l){var _=this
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
fB_:function fB_(){},
fFr:function fFr(){},
fzb:function fzb(d){this.a=d},
fzc:function fzc(d){this.a=d},
a8U(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a8U=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aS(d,new B.cg0())?3:4
break
case 3:x=5
return A.b(B.b20(d,e),$async$a8U)
case 5:u=g
if(u!=null){t=u.c
B.OL(d,u.b,e,t)}v=u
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
return A.b(B.b1W(s),$async$a8U)
case 10:case 9:if(g){v=new A.Rs(1,D.UC,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.WH(d,e),$async$a8U)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.WM(!0,!0,d,e),$async$a8U)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.OL(d,D.AD,e,t)
v=new A.Rs(p,D.AD,t)
x=1
break}v=B.cg_(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8U,w)},
WH(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$WH=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a8W(null,d,e),$async$WH)
case 3:p=g
try{u=C.S.aN(0,p,null)
t=y.f.b(u)?J.t(u,"files"):null
if(!y.j.b(t)||J.ca(t)){v=null
x=1
break}}catch(o){v=null
x=1
break}if(J.aa(p)>25165824){v=null
x=1
break}x=4
return A.b(B.b1V(p,d.length,e),$async$WH)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cfY(e,C.d.gH(d).a,r.b),$async$WH)
case 7:case 6:q=r.a
x=8
return A.b(B.OL(d,D.UC,e,q),$async$WH)
case 8:v=new A.Rs(d.length,D.UC,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WH,w)},
WI(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$WI=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.Z(d.c,"video/")||d.n0(D.n4)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a8V(d,e),$async$WI)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.cfT(s,d,e,t),$async$WI)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b1W(t),$async$WI)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.t9(e,d),$async$WI)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.WH(A.a([d],y.r),e),$async$WI)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WI,w)},
WK(){var x=0,w=A.j(y.H)
var $async$WK=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.hc4(),$async$WK)
case 2:x=3
return A.b(B.aTk(),$async$WK)
case 3:return A.h(null,w)}})
return A.i($async$WK,w)},
a8V(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a8V=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b1Y()
x=3
return A.b(B.cfX(e,d.a,u),$async$a8V)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8V,w)},
OL(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$OL=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.UC&&C.a.Z(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aX(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a8V(p,f),$async$OL)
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
return A.b(B.cfS(o,p,u,f),$async$OL)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.cfT(o,p,f,t),$async$OL)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.cfR(o,u,p,f),$async$OL)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.H)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$OL,w)},
b20(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b20=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cfZ(e,d),$async$b20)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.WM(!1,!0,d,e),$async$b20)
case 4:u=g
if(u!=null){t=u.b
v=new A.Rs(u.a,D.AD,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b20,w)},
cfZ(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cfZ=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.WG(d,s,0,1),$async$cfZ)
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
return A.i($async$cfZ,w)},
cg_(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$cg_=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a8W(null,d,e),$async$cg_)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.htm(u)
if(t.length>800){v=null
x=1
break}v=new A.Rs(d.length,D.e2c,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cg_,w)},
arD(d,e,f){return B.i_6(d,e,f)},
i_6(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$arD=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.dx(g,"\ufeff"))g=J.oc(g,1)
x=B.hc9(g)?3:4
break
case 3:x=5
return A.b(B.cfU(g),$async$arD)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.dx(g,"NGMYDOCSYNC4|")){s=C.a.i(J.oc(g,13))
try{k=B.FH(d,a0,s)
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
return A.b(B.b1U(q),$async$arD)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WJ(p,a0)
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
case 11:case 7:if(J.dx(g,"NGMYDOCSYNC0|"))try{n=B.hc8(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WJ(n,a0)
v=k
x=1
break}catch(a1){m=A.ac(a1)
$.am.$1("[doc share inline qr] "+A.v(m))
v=null
x=1
break}if(J.dx(g,"N2|")){v=B.JD(C.a.i(J.oc(g,3)),d,a0)
x=1
break}if(J.dx(g,"NGMYDOCSYNC2|")){v=B.JD(C.a.i(J.oc(g,13)),d,a0)
x=1
break}i=A.af("https?://\\S+",!0,!1,!1,!1).cE(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c9(k,"/"))h=C.a.aw(k,0,k.length-1)
else h=k
v=B.JD(h,d,a0)
x=1
break}if(J.er(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.WJ(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arD,w)},
JD(d,e,f){return B.i_4(d,e,f)},
i_4(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$JD=A.e(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:g=C.a.i(a0)
f=A.af("/+$",!0,!1,!1,!1)
e=A.aE(g,f,"")
if(C.a.Z(e,"N2|"))e=C.a.i(C.a.aX(e,3))
if(C.a.Z(e,"NGMYDOCSYNC2|"))e=C.a.i(C.a.aX(e,13))
if(!C.a.Z(e,"http://")&&!C.a.Z(e,"https://"))e="http://"+e
if(C.a.c9(e,"manifest.json")){g=C.a.aw(e,0,e.length-13)
f=A.af("/+$",!0,!1,!1,!1)
j=A.aE(g,f,"")}else j=e
s=j
r=A.cI(A.v(s)+"/manifest.json",0,null)
q=A.cI(A.v(s)+"/bundle.json",0,null)
u=4
x=7
return A.b(B.b1M(r),$async$JD)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b1M(A.cI(s,0,null)),$async$JD)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ca(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.l(g==null?"":g)
x=11
return A.b(B.cfw(o,r,a1,n,a2),$async$JD)
case 11:m=a4
x=J.ca(m)?12:13
break
case 12:x=14
return A.b(B.cfv(q),$async$JD)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.WJ(l,a2),$async$JD)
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
return A.i($async$JD,w)},
a8W(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a8W=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aJ(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gN(u)
x=5
return A.b(B.t9(f,r),$async$a8W)
case 5:q=h
if(q==null||q.length===0){x=3
break}p.push(A.J(["name",r.b,"mime",r.c,"sizeBytes",r.d,"data",C.cP.gcl().aM(q)],t,s))
x=3
break
case 4:u=A.S(t,y.C)
u.n(0,"marker","ngmyDocShareBundle")
u.n(0,"version",1)
u.n(0,"ownerEmail",C.a.i(f.toLowerCase()))
u.n(0,"exportedAt",new A.Y(Date.now(),0,!1).ac().al())
if(d!=null&&d.length!==0)u.n(0,"deliveryVia",d)
u.n(0,"files",p)
v=C.S.au(u,null)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8W,w)},
WJ(d,e){return B.i_5(d,e)},
i_5(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$WJ=A.e(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:u=4
s=C.S.aN(0,a2,null)
f=y.f
if(!f.b(s)){v=null
x=1
break}e=J.t(s,"marker")
if(J.l(e==null?"":e)!=="ngmyDocShareBundle"){v=null
x=1
break}r=J.t(s,"files")
if(!y.j.b(r)){v=null
x=1
break}e=J.t(s,"ownerEmail")
q=J.l(e==null?"":e)
e=J.t(s,"deliveryVia")
p=J.l(e==null?"":e)
o=J.z(p,"myCode")?"Received via My Code":"Received via QR"
n=A.a([],y.r)
e=J.aJ(r)
case 7:if(!e.A()){x=8
break}m=e.gN(e)
if(!f.b(m)){x=7
break}d=J.t(m,"name")
l=J.l(d==null?"file":d)
d=J.t(m,"mime")
k=J.l(d==null?"application/octet-stream":d)
d=J.t(m,"data")
j=J.l(d==null?"":d)
if(J.aa(j)===0){x=7
break}i=C.cN.aM(j)
d=J.aa(q)!==0?q:null
x=9
return A.b(B.CA(i,a3,d,k,l,o),$async$WJ)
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
return A.i($async$WJ,w)},
OK:function OK(d,e){this.a=d
this.b=e},
cg0:function cg0(){},
a36(d){var x=A.Q(d).ax.a===C.H,w=x?D.ajC:D.ah8,v=x?D.alo:C.c,u=x?C.aR:C.a_,t=x?C.bQ:C.ao,s=x?D.aiB:C.bo
return new A.aIJ([w,s,v,u,t,x?C.fq:C.bW])},
hKo(d,e){var x=e?C.w.j(0.72):C.ba
return A.cp(null,x,!0,null,new B.h3X(e),d,null,!0,!0,y.N)},
cfG(d,e,f,g,h,i,j,k,l){return new B.WB(e,l,d,f,k,j,g,h,i,null)},
a00(d,e,f,g,h,i,j){return new B.bgs(g,h,j,e,i,d,f,null)},
h3X:function h3X(d){this.a=d},
a_Y:function a_Y(d,e){this.c=d
this.a=e},
aBM:function aBM(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
df1:function df1(d){this.a=d},
df_:function df_(d){this.a=d},
df0:function df0(d){this.a=d},
byo:function byo(){},
WB:function WB(d,e,f,g,h,i,j,k,l,m){var _=this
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
aFI:function aFI(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
dZY:function dZY(d){this.a=d},
dZl:function dZl(d,e){this.a=d
this.b=e},
dZm:function dZm(d,e){this.a=d
this.b=e},
dYV:function dYV(d,e,f){this.a=d
this.b=e
this.c=f},
dYU:function dYU(d){this.a=d},
dYW:function dYW(d,e){this.a=d
this.b=e},
dZ0:function dZ0(d,e,f){this.a=d
this.b=e
this.c=f},
dZ_:function dZ_(d){this.a=d},
dZM:function dZM(d,e){this.a=d
this.b=e},
dZN:function dZN(d){this.a=d},
dZi:function dZi(d,e,f){this.a=d
this.b=e
this.c=f},
dZf:function dZf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dYZ:function dYZ(d){this.a=d},
dZq:function dZq(d){this.a=d},
dZp:function dZp(){},
dZ4:function dZ4(d){this.a=d},
dZJ:function dZJ(d,e){this.a=d
this.b=e},
dZK:function dZK(d,e){this.a=d
this.b=e},
dZL:function dZL(d,e){this.a=d
this.b=e},
dZg:function dZg(d,e){this.a=d
this.b=e},
dZh:function dZh(d,e){this.a=d
this.b=e},
dZC:function dZC(d,e){this.a=d
this.b=e},
dZy:function dZy(d){this.a=d},
dZx:function dZx(d){this.a=d},
dZz:function dZz(){},
dZA:function dZA(){},
dZB:function dZB(d,e){this.a=d
this.b=e},
dZD:function dZD(){},
dZE:function dZE(d){this.a=d},
dZw:function dZw(d,e){this.a=d
this.b=e},
dZr:function dZr(d){this.a=d},
dZs:function dZs(d){this.a=d},
dZt:function dZt(d){this.a=d},
dZu:function dZu(d){this.a=d},
dZv:function dZv(d){this.a=d},
dZ1:function dZ1(){},
dZ2:function dZ2(d){this.a=d},
dZ3:function dZ3(d,e){this.a=d
this.b=e},
dYY:function dYY(d,e){this.a=d
this.b=e},
dYX:function dYX(d,e,f){this.a=d
this.b=e
this.c=f},
dZj:function dZj(d){this.a=d},
dZk:function dZk(d,e,f){this.a=d
this.b=e
this.c=f},
dZd:function dZd(d,e){this.a=d
this.b=e},
dZ9:function dZ9(d){this.a=d},
dZ6:function dZ6(d,e,f){this.a=d
this.b=e
this.c=f},
dZa:function dZa(d){this.a=d},
dZb:function dZb(d){this.a=d},
dZc:function dZc(){},
dZe:function dZe(d,e){this.a=d
this.b=e},
dZ7:function dZ7(d){this.a=d},
dZ5:function dZ5(d,e,f){this.a=d
this.b=e
this.c=f},
dZ8:function dZ8(){},
dZo:function dZo(d){this.a=d},
dZn:function dZn(d,e){this.a=d
this.b=e},
dZI:function dZI(d,e){this.a=d
this.b=e},
dZF:function dZF(d){this.a=d},
dZG:function dZG(d,e){this.a=d
this.b=e},
dZH:function dZH(d){this.a=d},
dZV:function dZV(d){this.a=d},
dZT:function dZT(d){this.a=d},
dZU:function dZU(d){this.a=d},
dZW:function dZW(){},
dZX:function dZX(d,e){this.a=d
this.b=e},
dZP:function dZP(d,e){this.a=d
this.b=e},
dZQ:function dZQ(d,e,f){this.a=d
this.b=e
this.c=f},
dZO:function dZO(d,e,f){this.a=d
this.b=e
this.c=f},
dZR:function dZR(d,e){this.a=d
this.b=e},
dZS:function dZS(d,e){this.a=d
this.b=e},
aBJ:function aBJ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgr:function bgr(d,e,f){this.c=d
this.d=e
this.a=f},
deY:function deY(){},
deZ:function deZ(){},
ae3:function ae3(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dfl:function dfl(){},
dfk:function dfk(d){this.a=d},
a0_:function a0_(d,e,f){this.c=d
this.d=e
this.a=f},
aBO:function aBO(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
dfh:function dfh(d){this.a=d},
dfi:function dfi(d,e,f){this.a=d
this.b=e
this.c=f},
dfj:function dfj(d,e){this.a=d
this.b=e},
dff:function dff(d,e){this.a=d
this.b=e},
dfd:function dfd(d){this.a=d},
dfb:function dfb(d){this.a=d},
df8:function df8(d){this.a=d},
dfe:function dfe(d){this.a=d},
dfa:function dfa(d){this.a=d},
dfg:function dfg(d){this.a=d},
dfc:function dfc(d){this.a=d},
df9:function df9(d){this.a=d},
a_X:function a_X(d,e,f){this.c=d
this.d=e
this.a=f},
aBL:function aBL(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
deV:function deV(d){this.a=d},
deU:function deU(d,e){this.a=d
this.b=e},
deW:function deW(d){this.a=d},
deT:function deT(d,e){this.a=d
this.b=e},
deX:function deX(d){this.a=d},
deS:function deS(d,e){this.a=d
this.b=e},
deO:function deO(d){this.a=d},
deP:function deP(d){this.a=d},
deQ:function deQ(d,e){this.a=d
this.b=e},
deR:function deR(d){this.a=d},
R0:function R0(d,e,f){this.c=d
this.d=e
this.a=f},
aBR:function aBR(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
dfy:function dfy(d){this.a=d},
dfz:function dfz(d){this.a=d},
dfA:function dfA(d){this.a=d},
dfB:function dfB(d){this.a=d},
dfC:function dfC(d,e){this.a=d
this.b=e},
dfD:function dfD(d){this.a=d},
dfF:function dfF(d){this.a=d},
dfE:function dfE(d){this.a=d},
a01:function a01(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aBP:function aBP(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
dfu:function dfu(d,e){this.a=d
this.b=e},
dfv:function dfv(d,e){this.a=d
this.b=e},
dfm:function dfm(d,e,f){this.a=d
this.b=e
this.c=f},
dfn:function dfn(d){this.a=d},
dfo:function dfo(){},
dft:function dft(){},
dfp:function dfp(d,e){this.a=d
this.b=e},
dfq:function dfq(d,e){this.a=d
this.b=e},
dfr:function dfr(d,e){this.a=d
this.b=e},
dfs:function dfs(d,e){this.a=d
this.b=e},
ae1:function ae1(d,e){this.c=d
this.a=e},
deN:function deN(d){this.a=d},
a_W:function a_W(d){this.a=d},
aBK:function aBK(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a02:function a02(d,e){this.c=d
this.a=e},
aBQ:function aBQ(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
dfx:function dfx(d){this.a=d},
dfw:function dfw(d){this.a=d},
bgs:function bgs(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
i_7(){var x,w=$.ob(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"VT"+C.d.i5(v)},
OM(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$OM=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$OM)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_video_relay_v1",null,!1,C.bP),$async$OM)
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
return A.i($async$OM,w)},
a8X(d){return B.i_8(d)},
i_8(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a8X=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8X)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iQ("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d3,null),$async$a8X)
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
return A.i($async$a8X,w)},
WL(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$WL=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OM(),$async$WL)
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
return A.b(B.a8X(s),$async$WL)
case 4:case 1:return A.h(v,w)}})
return A.i($async$WL,w)},
WM(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$WM=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.cg(),$async$WM)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bA(f,!0,y.U)
else{t=A.U(f).k("X<1>")
u=A.A(new A.X(f,new B.cg2(),t),t.k("K.E"))}if(u.length===0){v=null
x=1
break}s=B.i_7()
t=A.U(u).k("O<1,a7<m,aF>>")
r=A.A(new A.O(u,new B.cg3(s),t),t.k("ak.E"))
x=6
return A.b(B.OM(),$async$WM)
case 6:q=i
J.aN(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=7
return A.b(B.a8X(q),$async$WM)
case 7:x=8
return A.b(B.a8Y(r,u,g,s),$async$WM)
case 8:v=new A.bsg(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WM,w)},
arE(d){var x=0,w=A.j(y.y),v,u,t
var $async$arE=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.OM(),$async$arE)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arE,w)},
cg4(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$cg4=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.OM(),$async$cg4)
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
return A.i($async$cg4,w)},
a8Y(d,e,f,g){return B.i_9(d,e,f,g)},
i_9(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a8Y=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.l(n==null?"":n)
if(J.aa(q)===0){x=8
break}x=10
return A.b(B.arC("media",r,new B.cg1(s,e,g),f,q),$async$a8Y)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.WL(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a8Y)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.WL(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$a8Y)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ac(l)
$.am.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.WL(g,A.J(["ready",!1,"uploading",!1,"error",J.l(o)],y.N,y.z)),$async$a8Y)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a8Y,w)},
FH(d,e,f){return B.i_a(d,e,f)},
i_a(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FH=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.Z(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$FH)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.arE(b3),$async$FH)
case 7:if(c0){x=6
break}x=8
return A.b(A.bO(C.jg,null,g),$async$FH)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.arE(b3),$async$FH)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.OM(),$async$FH)
case 10:e=c0
g=J.a2(e)
d=g.h(e,b3)
a0=y.f
if(!a0.b(d)){v=null
x=1
break}a1=J.a2(d)
a2=A.aT(a1.h(d,"usesRemaining"))
a3=a2==null?null:C.h.M(a2)
if(a3==null)a3=0
if(a3<=0){v=null
x=1
break}a4=a1.h(d,"files")
if(!y.j.b(a4)||J.ca(a4)){v=null
x=1
break}a1=a1.h(d,"ownerEmail")
s=J.l(a1==null?"":a1)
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
o=J.l(a9==null?"video.mp4":a9)
a9=a8.h(a7,"mime")
n=J.l(a9==null?"video/mp4":a9)
a8=a8.h(a7,"storagePath")
m=J.l(a8==null?"":a8)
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
l=new A.ace(a8.a,b0,"media",a8.d,a9).O4(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b1N(k,n,o,s,b7),$async$FH)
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
h=J.l(a2==null?"":a2)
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
return A.b(new A.ace(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FH)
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
return A.b(B.a8X(e),$async$FH)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FH,w)},
cg2:function cg2(){},
cg3:function cg3(d){this.a=d},
cg1:function cg1(d,e,f){this.a=d
this.b=e
this.c=f},
aTk(){var x=0,w=A.j(y.H),v,u
var $async$aTk=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.ia2=null
v=y.H
u=A.ep(null,v)
x=2
return A.b(u,$async$aTk)
case 2:u=A.ep(null,v)
x=3
return A.b(u,$async$aTk)
case 3:u=$.hhI
u=u==null?null:u.bG(0)
x=4
return A.b(y.x.b(u)?u:A.ep(u,v),$async$aTk)
case 4:$.hhI=$.iji=$.ijj=null
return A.h(null,w)}})
return A.i($async$aTk,w)},
fF_(d){var x=0,w=A.j(y.H),v,u
var $async$fF_=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.aat){x=1
break}u=new A.bn($.bF,y.d4)
d.c=new B.fF0(new A.c5(u,y.aY))
x=3
return A.b(u.hW(0,C.h3,new B.fF1()),$async$fF_)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fF_,w)},
ijd(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.hZS(x):x},
hhO(d){var x=0,w=A.j(y.T),v,u,t
var $async$hhO=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,13))
if(C.a.Z(u,"WR")){v=B.arG(u)
x=1
break}v=B.hc8(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hhO,w)},
hhN(d){var x=0,w=A.j(y.T),v,u,t
var $async$hhN=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,14))
if(C.a.Z(u,"WR")){v=B.arH(u)
x=1
break}v=B.hc8(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hhN,w)},
h_i(d){var x=0,w=A.j(y.T),v
var $async$h_i=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arH(d),$async$h_i)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$h_i,w)},
bER(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bER=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hhN(d),$async$bER)
case 3:q=f
if(q==null){x=1
break}t=C.S.aN(0,q,null)
if(!y.f.b(t)){x=1
break}s=J.a2(t)
r=s.h(t,"s")
s=r==null?s.h(t,"sdp"):r
u=J.l(s==null?"":s)
J.aa(u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bER,w)},
fs8(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$fs8=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.WF(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.CA(d.a88(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fs8,w)},
Hv(d,e,f){return B.ilF(d,e,f)},
ilF(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Hv=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.hhO(a1),$async$Hv)
case 3:e=a4
if(e==null){v=null
x=1
break}u=C.S.aN(0,e,null)
if(!y.f.b(u)){v=null
x=1
break}t=J.a2(u)
s=t.h(u,"s")
if(s==null)s=t.h(u,"sdp")
r=J.l(s==null?"":s)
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
return A.b($.hMn().aH_(D.dL9,null),$async$Hv)
case 4:l=d.hhI=a4
f.a="file"
f.b="application/octet-stream"
k=new A.adG(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bn($.bF,y.b1)
l.y=new B.fFN(f,k,new B.fFO(f,a2,k,j,a0,p),a2,j,a0,p,new A.c5(t,y.ch))
x=5
return A.b(l.a9w(0,new B.YW(r,"offer")),$async$Hv)
case 5:d=l
x=7
return A.b(l.amY(0),$async$Hv)
case 7:x=6
return A.b(d.a9o(0,a4),$async$Hv)
case 6:x=8
return A.b(B.fF_(l),$async$Hv)
case 8:x=9
return A.b(l.arp(),$async$Hv)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.ijd(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.S.au(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.arI(m,h),$async$Hv)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.htm(h)
case 11:v=new A.brv(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Hv,w)},
fF0:function fF0(d){this.a=d},
fF1:function fF1(){},
fFO:function fFO(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fFN:function fFN(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fFM:function fFM(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
inI(d){switch(d){case"new":return D.eN3
case"checking":return D.eN4
case"connected":return D.eN6
case"completed":return D.eN5
case"failed":return D.eN8
case"disconnected":return D.eN9
case"closed":return D.aTa
case"count":return D.eN7}return D.aTa},
inJ(d){switch(d){case"new":return D.aTb
case"gathering":return D.eNa
case"complete":return D.aat}return D.aTb},
iyQ(d){switch(d){case"stable":return D.eNb
case"have-local-offer":return D.eNc
case"have-local-pranswer":return D.eNe
case"have-remote-offer":return D.eNd
case"have-remote-pranswer":return D.eNf
case"closed":return D.aTh}return D.aTh},
ix_(d){switch(d){case"new":return D.aTe
case"connecting":return D.aTf
case"connected":return D.aTg
case"closed":return D.aau
case"disconnected":return D.aTd
case"failed":return D.aTc}return D.aau},
abc:function abc(d,e){this.a=d
this.b=e},
PK:function PK(d,e){this.a=d
this.b=e},
YV:function YV(d,e){this.a=d
this.b=e},
PJ:function PJ(d,e){this.a=d
this.b=e},
G8:function G8(d,e){this.a=d
this.b=e},
ctz:function ctz(){},
hdS(d){var x=new B.G7()
x.a=d
x.b=!0
return x},
G7:function G7(){this.b=this.a=$},
abb:function abb(){},
aw_:function aw_(){},
YW:function YW(d,e){this.a=d
this.b=e},
hc4(){var x=0,w=A.j(y.H)
var $async$hc4=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hc4,w)},
hc7(d,e,f){var x=0,w=A.j(y.T),v
var $async$hc7=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.Z(e.c,"video/")||e.n0(D.n4))){v=null
x=1
break}v=B.h_z(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hc7,w)},
htm(d){var x,w=F.agy.a69(C.dX.aM(d),null)
if(w.length===0){x=C.dX.aM(d)
return C.cP.gcl().aM(x)}return C.cP.gcl().aM(w)},
hZR(d){var x,w,v=C.cN.aM(d)
try{x=C.cf.cF(0,F.agx.bgx(v,!1))
return x}catch(w){x=C.cf.cF(0,v)
return x}},
hc8(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.Z(t,s))return B.hZR(C.a.aX(t,s.length))
w=e+"|"
if(C.a.Z(t,w)){x=C.a.aX(t,w.length)
try{v=C.cf.cF(0,C.cN.aM(x))
return v}catch(u){return x}}return null},
hZS(d){var x,w,v,u,t,s=A.a([],y.s)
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
hZT(){var x,w=$.ob(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"DS"+C.d.i5(v)},
b1T(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b1T=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bP),$async$b1T)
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
return A.i($async$b1T,w)},
cfL(d,e){return B.hZU(d,e)},
hZU(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$cfL=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.iQ("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d3,null),$async$cfL)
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
return A.i($async$cfL,w)},
b1W(d){var x=0,w=A.j(y.y),v,u,t
var $async$b1W=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1T(d),$async$b1W)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.l(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1W,w)},
b1V(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b1V=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.hZT()
r=C.a.i(f)
t=C.dX.aM(s)
x=3
return A.b(B.cfL(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cP.gcl().aM(t),"usesRemaining",999999,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$b1V)
case 3:if(!h){v=null
x=1
break}v=new A.a23("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1V,w)},
b1U(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b1U=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.aa(o)===0){v=null
x=1
break}x=3
return A.b(B.b1T(o),$async$b1U)
case 3:r=f
if(r==null){v=null
x=1
break}q=J.t(r,"payload")
u=J.l(q==null?"":q)
if(J.aa(u)===0){v=null
x=1
break}try{t=C.cf.cF(0,C.cN.aM(u))
if(J.iS(t).length===0){v=null
x=1
break}v=t
x=1
break}catch(n){s=A.ac(n)
$.am.$1("[doc share qr stash] decode "+A.v(o)+": "+A.v(s))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$b1U,w)},
cfM(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$cfM=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.aa(q)===0){x=1
break}u=4
x=7
return A.b(O.bFP("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d3),$async$cfM)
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
return A.i($async$cfM,w)},
b1X(d){var x=0,w=A.j(y.h),v,u,t
var $async$b1X=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.Jz(),$async$b1X)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a4(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1X,w)},
arz(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$arz=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arz)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.b_(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b1X(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arz,w)},
arx(d,e){var x=0,w=A.j(y.H)
var $async$arx=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arx)
case 3:x=2
return A.b(g.aE("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$arx)
case 2:return A.h(null,w)}})
return A.i($async$arx,w)},
a8P(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a8P=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8P)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.Jz(),$async$a8P)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dm(s)
if(q.am(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=5
return A.b(A.a8O(s),$async$a8P)
case 5:x=6
return A.b(B.arx(f,u),$async$a8P)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8P,w)},
a8Q(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8Q=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8Q)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.Jz(),$async$a8Q)
case 4:u=j
t=C.a.i(d.toLowerCase())
s=J.a2(u)
r=s.h(u,t)
if(!y.f.b(r)){v=!1
x=1
break}q=J.t(r,"ownerEmail")
if(C.a.i(J.l(q==null?"":q).toLowerCase())!==C.a.i(g.toLowerCase())){v=!1
x=1
break}p=A.a4(r,y.N,y.z)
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
return A.b(B.arx(g,q),$async$a8Q)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a8O(u),$async$a8Q)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8Q,w)},
a8R(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8R=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8R)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.Jz(),$async$a8R)
case 4:u=o.t(i,C.a.i(e.toLowerCase()))
if(!y.f.b(u)){v=!1
x=1
break}t=J.a2(u)
if(!J.z(t.h(u,"active"),!0)){v=!1
x=1
break}s=t.h(u,"password")
if(J.l(s==null?"":s)!==C.a.i(g)){v=!1
x=1
break}s=t.h(u,"ownerEmail")
s=B.b1Q(d,J.l(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a8R)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.aE("String","ngmy_doc_share_school_session_"+s,C.S.au(A.J(["loginCode",q,"schoolName",J.l(t==null?"Organization":t),"loginAt",new A.Y(Date.now(),0,!1).ac().al()],p,p),null)),$async$a8R)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8R,w)},
cfN(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cfN=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.aa(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$cfN)
case 7:s=f
p=A.v(n)
r=A.b_(J.t(s.a,"ngmy_doc_share_school_session_"+p))
if(r==null||r.length===0){v=null
x=1
break}q=C.S.aN(0,r,null)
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
return A.i($async$cfN,w)},
JA(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$JA=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cfN(d),$async$JA)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.l(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b1X(t),$async$JA)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.ary(d),$async$JA)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b1Q(e,J.l(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.ary(d),$async$JA)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$JA,w)},
ary(d){var x=0,w=A.j(y.H)
var $async$ary=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$ary)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$ary)
case 2:return A.h(null,w)}})
return A.i($async$ary,w)},
b1Y(){var x,w=$.ob(),v=J.eI(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(32)]
return C.d.i5(v)},
a8S(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hc9(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.af("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.af("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
cfQ(d){return B.hZW(d)},
hZW(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$cfQ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a8S(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bP),$async$cfQ)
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
return A.i($async$cfQ,w)},
arB(d,e){return B.hZX(d,e)},
hZX(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$arB=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a8S(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.iQ("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d3,null),$async$arB)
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
return A.i($async$arB,w)},
cfS(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfS=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8S(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.arB(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfS)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfS,w)},
cfR(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfR=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8S(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.arB(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfR)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfR,w)},
cfT(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$cfT=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8S(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.arB(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfT,w)},
cfU(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$cfU=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hc9(d)){v=null
x=1
break}x=3
return A.b(B.cfQ(d),$async$cfU)
case 3:u=f
if(u==null){v=null
x=1
break}t=J.a2(u)
s=t.h(u,"lanPayload")
r=C.a.i(J.l(s==null?"":s))
if(r.length!==0){v=r
x=1
break}s=t.h(u,"inlinePayload")
q=C.a.i(J.l(s==null?"":s))
if(q.length!==0){v=q
x=1
break}t=t.h(u,"stashToken")
p=C.a.i(J.l(t==null?"":t))
if(p.length===0){v=null
x=1
break}v="NGMYDOCSYNC1|"+p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfU,w)},
a8Z(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a8Z=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8Z)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bP),$async$a8Z)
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
return A.i($async$a8Z,w)},
arF(d){return B.i_b(d)},
i_b(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$arF=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$arF)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iQ("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d3,null),$async$arF)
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
return A.i($async$arF,w)},
arG(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$arG=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.aa(j)===0||!J.dx(j,"WR")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arG)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a8Z(),$async$arG)
case 4:s=f
r=J.t(s,j)
if(!y.f.b(r)){v=null
x=1
break}m=J.t(r,"offer")
q=J.l(m==null?"":m)
if(J.aa(q)===0){v=null
x=1
break}u=6
p=C.cf.cF(0,C.cN.aM(q))
if(J.iS(p).length===0){v=null
x=1
break}m=y.N
l=y.z
o=A.dC(A.a4(r,m,l),m,l)
J.aN(o,"offerConsumedAt",new A.Y(Date.now(),0,!1).ac().al())
J.aN(s,j,o)
x=9
return A.b(B.arF(s),$async$arG)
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
return A.i($async$arG,w)},
arI(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$arI=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.cg(),$async$arI)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a8Z(),$async$arI)
case 4:u=g
t=J.a2(u)
s=t.h(u,p)
if(!y.f.b(s)){v=!1
x=1
break}r=y.N
q=y.z
q=A.dC(A.a4(s,r,q),r,q)
r=C.dX.aM(C.a.i(e))
q.n(0,"answer",C.cP.gcl().aM(r))
q.n(0,"answerAt",new A.Y(Date.now(),0,!1).ac().al())
t.n(u,p,q)
x=5
return A.b(B.arF(u),$async$arI)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arI,w)},
arH(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$arH=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arH)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a8Z(),$async$arH)
case 4:s=o.t(f,p)
if(!y.f.b(s)){v=null
x=1
break}r=J.t(s,"answer")
u=J.l(r==null?"":r)
if(J.aa(u)===0){v=null
x=1
break}try{r=C.cf.cF(0,C.cN.aM(u))
v=r
x=1
break}catch(n){t=A.ac(n)
$.am.$1("[doc share webrtc stash] answer decode: "+A.v(t))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$arH,w)},
aqw(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$aqw=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aU.aB$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbg()
if(!(p instanceof A.oz)){v=null
x=1
break}x=3
return A.b(p.lG(e),$async$aqw)
case 3:r=g
u=4
x=7
return A.b(r.hu(C.h7),$async$aqw)
case 7:q=g
o=q
o=o==null?null:J.eO(J.tC(o))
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
return A.i($async$aqw,w)},
iuO(d,e){var x,w,v=J.eI(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b3(C.n.v(w),5,"0")
return v},
fYt(d){return B.iuQ(d)},
iuQ(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$fYt=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").Ue(d,3600),$async$fYt)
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
return A.i($async$fYt,w)},
E3(d,e,f,g,h,i){var x=null
return B.iuN(d,e,f,g,h,i)},
iuN(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$E3=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.htp(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hcb(r),$async$E3)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.fYt(o),$async$E3)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a8T(r),$async$E3)
case 14:v=null
x=1
break
case 13:e=$.bF.h(0,C.aWX)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.Ic(A.a([],g))
x=15
return A.b(d.fl(0,A.awP("GET",A.cI(n,0,null))).d5(0,C.H8),$async$E3)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a8T(r),$async$E3)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.Lp(d)
u=19
case 22:x=24
return A.b(d.A(),$async$E3)
case 24:if(!b2){x=23
break}k=d.gN(0)
q+=J.aa(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b2_(r,k),$async$E3)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a5(0),$async$E3)
case 26:x=s.pop()
break
case 21:case 9:b0.length===i||(0,A.H)(b0),++f
x=8
break
case 10:i=B.WF(r)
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
return A.b(B.a8T(r),$async$E3)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$E3,w)},
aSZ(d){return B.iuP(d)},
iuP(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aSZ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").U(0,d),$async$aSZ)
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
return A.i($async$aSZ,w)}},D,N,W,X,Y,Z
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
B.ctA.prototype={
aH_(d,e){return this.cQL(d,e)},
cQL(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aH_=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dC(r,s,t)
t.u(0,d)
u=new q(A.ky(A.cy(t)))
t=J.l(u)
v=B.i3A(C.cP.gcl().aM(new A.cX(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aH_,w)}}
B.b6T.prototype={
bCG(d){var x=this,w=x.w
w.onclose=A.hH(new B.ctv(x))
w.onopen=A.hH(new B.ctw(x))
w.onmessage=A.hH(new B.ctx(x))
w.onbufferedamountlow=A.hH(new B.cty(x))},
gd3(d){return this.x},
ajf(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$ajf=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.G7()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hdS(J.eO(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.ee(d.arrayBuffer(),y.af),$async$ajf)
case 8:v=t.hdS(s.apK(f,0,null))
x=1
break
case 7:case 4:v=B.hdS(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ajf,w)}}
B.b6U.prototype={
bCH(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hH(new B.ctB(x)))
w.addEventListener("icecandidate",A.hH(new B.ctC(x)))
w.addEventListener("iceconnectionstatechange",A.hH(new B.ctD(x)))
w.onicegatheringstatechange=A.hH(new B.ctE(x))
w.addEventListener("signalingstatechange",A.hH(new B.ctF(x)))
if(!$.hlU())w.addEventListener("connectionstatechange",A.hH(new B.ctG(x)))
w.addEventListener("negotiationneeded",A.hH(new B.ctH(x)))
w.addEventListener("track",A.hH(new B.ctI(x)))},
amY(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$amY=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.ee(s.createAnswer(A.ky(A.cy(A.S(y.N,y.z)))),y.aQ),$async$amY)
case 3:t=f
v=new B.YW(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$amY,w)},
a9o(d,e){return this.brO(0,e)},
brO(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9o=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setLocalDescription({type:u,sdp:t}),y.R),$async$a9o)
case 2:return A.h(null,w)}})
return A.i($async$a9o,w)},
a9w(d,e){return this.bsa(0,e)},
bsa(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9w=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$a9w)
case 2:return A.h(null,w)}})
return A.i($async$a9w,w)},
arp(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$arp=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.YW(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arp,w)},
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
B.ae2.prototype={
a8(){return"_DocShareEntry."+this.b}}
B.a_Z.prototype={
S(){return new B.aBN()},
gd4(){return this.c}}
B.aBN.prototype={
a1(){this.a3()
this.afN()},
afN(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afN=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1R(u.e,u.c),$async$afN)
case 2:t=e
if(v.c!=null)v.l(new B.df5(v,t))
return A.h(null,w)}})
return A.i($async$afN,w)},
RK(){var x=0,w=A.j(y.H),v,u=this,t
var $async$RK=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.aru(t.e,t.c,!1),$async$RK)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fDe)
x=1
break}x=4
return A.b(B.a8N(u.a.c,"individual"),$async$RK)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a8(t,!1).a7K(A.ek(new B.df2(u),!1,null,y.H)),$async$RK)
case 5:case 1:return A.h(v,w)}})
return A.i($async$RK,w)},
Kw(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Kw=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fCQ(o),$async$Kw)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a8R(o.e,r,s,q),$async$Kw)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fAf)
x=1
break}x=5
return A.b(B.a8N(u.a.c,"member"),$async$Kw)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a8(o,!1).a7K(A.ek(new B.df4(u),!1,null,y.H)),$async$Kw)
case 6:case 1:return A.h(v,w)}})
return A.i($async$Kw,w)},
zg(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$zg=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a8M(t.e,o,t.f,t.r,t.w,s),$async$zg)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a8N(u.a.c,"org_owner"),$async$zg)
case 4:x=5
return A.b(B.arz(u.a.c),$async$zg)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fDk(o),$async$zg)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a8P(s,t,o,q.c),$async$zg)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fAb)
x=1
break}x=10
return A.b(B.arz(u.a.c),$async$zg)
case 10:o=u.c
if(o==null){x=1
break}o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a8(o,!1).a7K(A.ek(new B.df3(u),!1,null,y.H)),$async$zg)
case 11:case 1:return A.h(v,w)}})
return A.i($async$zg,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H,q=r?C.wC:C.ux,p=B.hc6(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aG(d,C.e9,y.m).w
w=A.p(28)
v=A.a([new A.ad(0,C.I,C.ax.j(0.35),C.fP,24)],y.V)
u=y.p
v=A.r(s,A.x(A.a([A.r(s,D.fWR,C.f,s,s,new A.q(C.c.j(0.2),s,s,A.p(20),s,s,C.o),s,s,s,s,C.hx,s,s,s),C.ay,D.hff,C.Y,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.n(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),C.f,s,s,new A.q(s,s,s,w,v,D.ccn,C.o),s,s,s,s,C.eC,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lQ(s,new B.df7(),s),C.Q,v,C.ee,A.c(w,s,s,s,s,s,s,A.n(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.ak,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.n(s,s,r?C.aQ:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ad)
if(!t.a.x)C.d.u(w,A.a([new B.aew(C.f8,C.aFr,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcjD(),s),C.ad],u))
w.push(new B.aew(C.pL,C.a5O,"Team Member","Sign in with your organization access code + password",t.gckv(),s))
w.push(C.ad)
w.push(new B.aew(C.arn,C.a7w,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gck0(),s))
return A.cc(s,q,A.bo(!0,A.cf(A.x(w,C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.ae,!0,!1),s,!1,!1,s,s)}}
B.aew.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.p(22)
q=A.p(22)
x=t.d
w=A.M(C.d.gH(x).j(0.35),C.r,1)
v=A.p(16)
u=y.p
return A.aI(!1,C.a4,!0,s,A.aM(!1,r,!0,A.eM(A.B(A.a([A.r(s,A.W(t.c,C.c,s,s,s,30),C.f,s,s,new A.q(s,s,s,v,s,new A.ab(C.a5,C.a9,C.x,x,s,s),C.o),s,56,s,s,s,s,s,56),C.eO,A.E(A.x(A.a([A.c(t.e,s,s,s,s,s,s,C.nd,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.n(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),1),A.W(C.zv,C.d.gH(x).j(0.7),s,s,s,16)],u),C.m,s,C.e,C.j,0,s,s),s,new A.q(p,s,w,q,s,s,C.o),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.aj)}}
B.aEl.prototype={}
B.aHs.prototype={}
B.jP.prototype={
n0(d){var x=this.b,w=C.a.ov(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aX(x,w+1).toLowerCase())},
gas5(){var x=this.d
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
bg_(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jP(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cPc(d){return this.bg_(null,d)},
aGG(d){return this.bg_(d,null)}}
B.Wz.prototype={
S(){return new B.aFG(new A.cA(null,y.A))},
gd4(){return this.c}}
B.aFG.prototype={
a1(){this.a3()
this.afO()},
afO(){var x=0,w=A.j(y.H),v,u=this,t
var $async$afO=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Cz(u.a.c),$async$afO)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dYR(u,t))
case 1:return A.h(v,w)}})
return A.i($async$afO,w)},
afP(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$afP=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.h0(new A.fS(s)),$async$afP)
case 3:t=u.c
if(t!=null)t.L(y.q).f.T(D.fE8)
case 1:return A.h(v,w)}})
return A.i($async$afP,w)},
a0c(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a0c=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.aqw(s.d,4),$async$a0c)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rD(r,"ngmy_my_code_"+m+".png"),$async$a0c)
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
return A.i($async$a0c,w)},
ajD(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ajD=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.abO("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$ajD)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajD,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.H,n=o?C.wC:C.ux,m=o?C.c:C.a_,l=A.fe(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.kJ
else if(q.e==null)x=A.at(new A.C(C.eC,A.c("Could not create your code. Check internet and try again.",p,p,p,p,p,p,A.n(p,p,m.j(0.7),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),C.K,p,p),p),p,p,p)
else{x=A.c("Share this code or QR so anyone can send documents directly to your Doc Share.",p,p,p,p,p,p,A.n(p,p,m.j(0.65),p,p,p,p,p,p,p,p,14,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),C.K,p,p)
w=C.ax.j(o?0.35:0.12)
w=A.a([w,C.bk.j(o?0.2:0.08)],y.O)
v=A.p(20)
u=A.M(C.ax.j(0.4),C.r,1)
t=A.c("MY CODE",p,p,p,p,p,p,A.n(p,p,m.j(0.55),p,p,p,p,p,p,p,p,11,p,p,C.F,p,p,!0,p,1.2,p,p,p,p,p,p),p,p,p)
s=q.e
s.toString
r=y.p
w=A.r(p,A.x(A.a([t,C.Q,A.c(s,p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,L.A9,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.ak,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.n(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.m,p,C.e,C.j,0,C.p),C.f,p,p,new A.q(p,p,u,v,p,new A.ab(C.a5,C.a9,C.x,w,p,p),C.o),p,p,p,p,P.anL,p,p,1/0)
v=A.p(20)
u=A.a([new A.ad(0,C.I,C.ax.j(0.2),C.e_,24)],y.V)
s=q.e
s.toString
r=A.cf(A.x(A.a([x,C.o3,w,C.lS,new A.dS(A.r(p,A.r2(p,p,!1,B.hZN(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.q(C.c,p,p,v,u,p,C.o),p,p,p,p,C.bR,p,p,p),q.d),C.ad,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.n(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lS,A.B(A.a([A.E(A.eh(I.DF,p,C.X0,q.gcbQ(),p),1),C.ar,A.E(A.dp(C.zY,p,C.acR,q.gcbR(),A.br(C.ax,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.m,p,C.e,C.j,0,p,p),C.Y,new A.a6(1/0,p,A.eh(N.a4D,p,D.haV,q.gczq(),p),p)],r),C.m,p,C.e,C.j,0,C.p),C.t,p,C.y,p,p,W.aom,p,p,C.ah)
x=r}return A.cc(l,n,x,p,!1,!1,p,p)}}
B.WD.prototype={
S(){return new B.aFJ(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aFJ.prototype={
a1(){var x,w
this.a3()
x=this.a.e
w=B.Jy(x==null?"":x)
if(w!=null)this.d.sb7(0,w)},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
a0d(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a0d=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.Jy(u.d.a.a)
if(t==null){u.l(new B.e__(u))
x=1
break}u.l(new B.e_0(u))
s=u.a
r=s.c
x=3
return A.b(B.a8L(s.d,new B.e_1(u),t,r),$async$a0d)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.e_2(u))
if(q){s=u.c
s.toString
A.a8(s,!1).P(!0)}case 1:return A.h(v,w)}})
return A.i($async$a0d,w)},
a3I(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a3I=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ca(r.a.d)){x=1
break}r.l(new B.e_3(r))
u=4
q=J.eD(r.a.d)
x=7
return A.b(B.t9(r.a.c,q),$async$a3I)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.e_4(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.aa(r.a.d)>1?"NGMY Doc Share ("+J.aa(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.ajw(p,m,l,j,k),$async$a3I)
case 8:o=e
if(r.c!=null)r.l(new B.e_5(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ac(h)
if(r.c!=null)r.l(new B.e_6(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.e_7(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a3I,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===C.H,i=j?D.ajC:D.ah8,h=j?D.alo:C.c,g=j?C.aR:C.a_,f=j?C.bQ:C.ao,e=j?D.aiB:C.bo
i=[i,e,h,g,f,j?C.fq:C.bW]
x=A.Q(d).ax.a===C.H
w=J.aa(l.a.d)
h=i[0]
g=i[3]
g=A.fe(k,k,k,!0,!0,h,k,1,k,k,0,!1,k,!1,g,k,k,k,!0,k,k,k,C.L,k,A.c("Send to their Code",k,k,k,k,k,k,A.n(k,k,g,k,k,k,k,k,k,k,k,k,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,k,k,1,k,!0)
f=i[5]
e=y.O
f=A.ao(k,new A.du(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([f.j(x?0.18:0.12),i[5].j(0)],e),k,k),C.a6),k,200,k,k,k,k,k,200),k),k,k,k,-50,-70,k)
v=A.ao(80,new A.du(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([C.ax.j(x?0.12:0.08),C.ax.j(0)],e),k,k),C.a6),k,170,k,k,k,k,k,170),k),k,k,-60,k,k,k)
u=i[2]
t=A.p(22)
s=A.M(i[1],C.r,1)
r=y.p
t=A.r(k,A.B(A.a([A.r(k,D.c05,C.f,k,k,new A.q(k,k,k,A.p(16),k,new A.ab(C.aC,C.aH,C.x,A.a([i[5].j(0.85),C.ax],e),k,k),C.o),k,52,k,k,k,k,k,52),C.eO,A.E(A.x(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.n(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.j,0,C.p),1)],r),C.m,k,C.e,C.j,0,k,k),C.f,k,k,new A.q(u,k,s,t,k,k,C.o),k,k,k,k,C.f7,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.n(k,k,i[3],k,k,k,k,k,k,k,L.A9,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.zN(A.af("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.blW()],y.E)
p=A.n(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aQ(k,C.M,u==null,k,!0,C.t,k,A.aR(),l.d,k,k,k,k,k,2,A.bC(k,k,k,C.Pc,k,k,"",k,!0,new A.b7(4,A.p(18),new A.az(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b7(4,A.p(18),new A.az(C.ax,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.e_8(l),k,!1,k,k,!1,k,!0,k,C.ag,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.na,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.p(18)
n=A.M(i[1],C.r,1)
m=J.HZ(l.a.d,4)
m=A.A(new A.O(m,new B.e_9(x,new A.aIJ(i)),m.$ti.k("O<ak.E,w>")),y.c7)
if(J.aa(l.a.d)>4)m.push(new A.C(C.kS,A.c("+ "+(J.aa(l.a.d)-4)+" more",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.bI,s,C.Q,e,C.Q,q,C.dr,p,C.Q,A.r(k,A.x(m,C.m,k,C.e,C.j,0,C.p),C.f,k,k,new A.q(o,k,n,u,k,k,C.o),k,k,k,k,C.ek,k,k,k)],r)
if(l.r!=null){u=C.ax.j(x?0.16:0.1)
t=A.p(14)
s=A.M(C.ax.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fyJ)
else q.push(A.W(C.lk,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.n(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aO,A.db(k,A.B(q,C.m,k,C.e,C.j,0,k,k),k,k,C.b4,new A.q(u,k,s,t,k,k,C.o),C.iL,k,k,k,k,C.fn,k,k,k)],r))}e=A.E(A.cf(A.x(e,C.al,k,C.e,C.j,0,C.p),C.t,k,C.y,k,k,D.bIv,k,k,C.ah),1)
u=l.f?k:l.gczr()
t=i[3]
s=i[1]
q=A.p(16)
s=A.eh(N.a4D,k,D.hc_,u,A.dq(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cB,k,new A.bc(q,C.a1),new A.az(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcbS()
t=A.br(C.ax,k,k,0,C.c,k,C.oA,k,new A.bc(A.p(16),C.a1),k,k,k)
return A.cc(g,h,new A.an(C.a0,k,C.ac,C.t,A.a([f,v,A.bo(!0,A.lB(new B.e_a(),A.x(A.a([e,new A.C(D.bI_,A.x(A.a([s,C.Q,i,C.ad,A.bS(l.f?C.vT:D.hag,k,u,t)],r),C.al,k,C.e,C.j,0,C.p),k)],r),C.m,k,C.e,C.j,0,C.p),C.co,C.amy,k,k,new A.bp(0,1,y.X),y.i),!0,!1,C.ae,!0,!0)],r),k),k,!1,!1,k,k)}}
B.blW.prototype={
tQ(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.f5(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.af("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.af("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bi(v,A.hx(C.bz,v.length),C.aN)}}
B.WA.prototype={
S(){return new B.aFH()}}
B.aFH.prototype={
a1(){var x,w,v,u=this
u.a3()
x=u.a
w=x.e
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(new A.bi(w,C.b8,C.aN),v)
x=x.d
u.e!==$&&A.aV()
u.e=new A.aw(new A.bi(x,C.b8,C.aN),v)
u.f!==$&&A.aV()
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
afQ(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$afQ=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.dYS(r))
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
return A.b(B.a8Q(p,m,n,o,C.a.i(l).length===0?null:l),$async$afQ)
case 6:q=e
p=r.c
if(p==null){s=[1]
x=4
break}if(!q){p.L(y.q).f.T(D.fDL)
s=[1]
x=4
break}p.L(y.q).f.T(D.fCn)
p=r.c
p.toString
A.a8(p,!1).P(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.dYT(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$afQ,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H?C.wC:C.ux,q=A.fe(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h34,s,s,s,1,s,!0),p=A.r(s,D.bA9,C.f,s,s,new A.q(s,s,s,A.p(22),s,E.IG,C.o),s,s,s,s,C.ag,s,s,s),o=t.d
o===$&&A.d()
o=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),o,s,s,s,s,s,2,D.c78,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),x,s,s,s,s,s,2,D.c74,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),w,s,s,s,s,s,2,D.c7h,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
v=t.r?s:t.gcbT()
u=A.br(C.ax,s,s,s,s,C.iV,s,s,s,s,s,s)
return A.cc(q,r,A.cf(A.x(A.a([p,C.dr,o,C.ad,x,C.ad,w,C.o3,A.bS(t.r?C.vT:C.aZI,s,v,u)],y.p),C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,C.ag,s,s,C.ah),s,!1,!1,s,s)}}
B.adK.prototype={}
B.byN.prototype={
a6q(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a6q=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.c7(r.a88()))
x=3
return A.b(B.SE(t,s),$async$a6q)
case 3:if(!e){$.am.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a6q,w)},
gd4(){return this.a}}
B.OK.prototype={
a8(){return"NgmyDocShareQrMode."+this.b}}
B.a_Y.prototype={
S(){return new B.aBM(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aBM.prototype={
a1(){this.a3()
$.aU.ry$.push(new B.df1(this))},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
cbZ(){var x,w=this.c
w.toString
x=C.a.i(this.d.a.a)
A.a8(w,!1).P(x)
return null},
C(d){var x=this,w=null,v=B.a36(d),u=x.a.c,t=u?C.C2:v.a[2],s=u?C.c:v.a[3],r=u?C.aQ:v.a[4],q=u?C.wC:v.a[0],p=A.p(24),o=A.M(C.ax.j(0.35),C.r,1),n=y.V,m=A.a([new A.ad(0,C.I,C.ax.j(u?0.25:0.12),C.fP,32)],n),l=A.r(w,D.c4Q,C.f,w,w,new A.q(w,w,w,A.p(18),A.a([new A.ad(0,C.I,C.ax.j(0.4),C.cH,16)],n),C.auW,C.o),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.n(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.n(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.n(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.F,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.zN(A.af("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.byo()],y.E),g=A.n(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.P,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aQ(!1,C.M,!1,w,!0,C.t,w,A.aR(),x.d,w,w,w,w,w,2,A.bC(w,w,w,C.Hp,w,w,"",w,!0,new A.b7(4,A.p(16),new A.az(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b7(4,A.p(16),D.b8j),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.df_(x),w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.na,w,w,w,w)
f=f[1]
h=y.p
return A.eW(w,C.L,new A.cU(E.YL,new A.bQ(new A.q(t,w,o,p,m,w,C.o),C.bl,new A.C(C.Hy,A.x(A.a([l,C.aO,k,C.Q,j,C.ee,i,C.ee,A.B(A.a([A.E(A.ec(C.qe,new B.df0(d),A.dq(w,w,w,w,w,w,w,w,w,s,w,w,C.cB,w,new A.bc(A.p(14),C.a1),new A.az(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bQ(new A.q(w,w,w,A.p(14),A.a([new A.ad(0,C.I,C.ax.j(0.35),C.cZ,12)],n),M.Rh,C.o),C.bl,A.aI(!1,C.a4,!0,w,A.aM(!1,A.p(14),!0,D.eGp,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcbY(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.aj),w),2)],h),C.m,w,C.e,C.j,0,w,w)],h),C.m,w,C.e,C.O,0,C.p),w),w),w),w,w,w,C.a1X,w,C.dh,w,w,w)}}
B.byo.prototype={
tQ(d,e){return e.aGI(e.a.toUpperCase())}}
B.WB.prototype={
S(){return new B.aFI(A.a([],y.r),A.aS(y.N))},
gd4(){return this.c}}
B.aFI.prototype={
a1(){var x=this
x.a3()
x.uM()
x.w=A.dD(C.lg,new B.dZY(x))},
t(){var x=this.w
if(x!=null)x.a5(0)
B.WK()
this.a4()},
a2t(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a2t=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OJ(u.a.c),$async$a2t)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.Bq(u.a.c),$async$a2t)
case 4:u.l(new s.dZl(u,e))
u.iC("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a2t,w)},
uM(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uM=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OJ(u.a.c),$async$uM)
case 3:t=e
x=4
return A.b(B.Bq(u.a.c),$async$uM)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.dZm(u,s))
if(t>0)u.iC("Received "+A.v(t)+" file(s) via My Code.")
u.OQ(u.d)
B.Cz(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uM,w)},
OQ(d){return this.bGD(d)},
bGD(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$OQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.length,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.w
x=C.a.i(q==null?"":q).length===0?6:7
break
case 6:x=8
return A.b(B.a8V(r,u.a.c),$async$OQ)
case 8:p=f
if(u.c==null){x=1
break}new B.dYV(u,r,p).$0()
u.c.eU()
case 7:if(!(C.a.Z(r.c,"video/")||r.n0(D.n4))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.WI(r,u.a.c),$async$OQ)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.H)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.Bq(u.a.c),$async$OQ)
case 12:u.l(new o.dYW(u,f))
case 1:return A.h(v,w)}})
return A.i($async$OQ,w)},
Pf(d){return this.bMX(d)},
bMX(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Pf=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=d.w
r=C.a.i(s==null?"":s)
x=r.length===0?3:4
break
case 3:x=5
return A.b(B.a8V(d,u.a.c),$async$Pf)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.dZ0(u,d,t))
x=6
return A.b(A.h0(new A.fS(t)),$async$Pf)
case 6:u.iC("Code "+t+" copied")
x=1
break
case 4:x=7
return A.b(A.h0(new A.fS(r.toUpperCase())),$async$Pf)
case 7:u.iC("Code "+r.toUpperCase()+" copied")
case 1:return A.h(v,w)}})
return A.i($async$Pf,w)},
iC(d){var x=null,w=this.c
if(w==null)return
w.L(y.q).f.T(A.b6(x,x,x,x,x,C.t,x,A.c(d,x,x,x,x,x,x,x,x,x,x),x,C.Z,x,x,x,x,x,x,x,x,x,x))},
uN(d,e){return this.cKu(d,e)},
cKu(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uN=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.dZM(r,e))
u=3
x=6
return A.b(d.$0(),$async$uN)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.dZN(r))
$.eJ.mU()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uN,w)},
gaYq(){var x=this.a
return x.f||x.r||x.w},
Jl(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$Jl=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gaYq()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.cfJ(s,n,r,q,o,t),$async$Jl)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iC("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.fR5(o,u.a.c),$async$Jl)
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
return A.b(B.E5(s,o,r,q,n,t),$async$Jl)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Jl,w)},
a1v(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a1v=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arz(u.a.c),$async$a1v)
case 3:p=e
if(u.c==null){x=1
break}if(p==null){u.iC("No organization portal found.")
x=1
break}t=J.a2(p)
s=t.h(p,"loginCode")
r=J.l(s==null?"":s)
s=t.h(p,"schoolName")
t=s==null?t.h(p,"organizationName"):s
q=J.l(t==null?"Organization":t)
t=u.c
t.toString
x=4
return A.b(A.a8(t,!1).cg(A.ek(new B.dZi(u,r,q),!1,null,y.H)),$async$a1v)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a1v,w)},
a2E(d){return this.csZ(d)},
csY(){return this.a2E(1)},
csZ(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a2E=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gaYq()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.arw(u.a.c),$async$a2E)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a2E,w)},
adH(d,e,f){return this.c2O(d,e,f)},
c2O(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$adH=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC(e)
x=1
break}x=3
return A.b(u.uN(new B.dZf(u,d,null,e,f),"Uploading\u2026"),$async$adH)
case 3:case 1:return A.h(v,w)}})
return A.i($async$adH,w)},
bGM(){B.hJy(!1,new B.dYZ(this))
return},
cy0(){this.l(new B.dZq(this))},
aBb(){var x=0,w=A.j(y.H),v=this
var $async$aBb=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bGM()
return A.h(null,w)}})
return A.i($async$aBb,w)},
adD(){var x=0,w=A.j(y.H),v=this
var $async$adD=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dZ4(v),"Importing\u2026"),$async$adD)
case 2:return A.h(null,w)}})
return A.i($async$adD,w)},
Tz(d){return this.cJM(d)},
cJM(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$Tz=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.Z(t,"video/")||d.n0(D.n4)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.dZJ(u,d),!1,null,y.H)),$async$Tz)
case 5:x=1
break
case 4:x=C.a.Z(t,"image/")||d.n0(D.Tm)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a8(t,!1).cg(A.ek(new B.dZK(u,d),!1,null,y.H)),$async$Tz)
case 8:x=1
break
case 7:x=u.c3u(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a8(t,!1).cg(A.ek(new B.dZL(u,d),!1,null,y.H)),$async$Tz)
case 11:x=1
break
case 10:u.iC("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$Tz,w)},
c3u(d){var x,w
if(C.a.Z(d.c,"audio/"))return!0
x=d.b
w=C.a.ov(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.cWb,C.a.aX(x,w+1).toLowerCase())},
ahn(d){return this.cjH(d)},
cjH(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahn=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.Z(d.c,"video/")||d.n0(D.n4)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.dZg(u,d),!1,null,y.H)),$async$ahn)
case 5:x=1
break
case 4:u.l(new B.dZh(u,d))
case 1:return A.h(v,w)}})
return A.i($async$ahn,w)},
SW(d){return this.cAU(d)},
cAU(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$SW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC("Nothing selected to share.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.ra(t,s.c,s.f),$async$SW)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dZC(u,d),"Preparing QR\u2026"),$async$SW)
case 4:case 1:return A.h(v,w)}})
return A.i($async$SW,w)},
ak2(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$ak2=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZD(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZE(q),s),s.k("K.E"))
if(r.length===0){u.iC("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.SW(r),$async$ak2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ak2,w)},
ajW(d){return this.cAs(d)},
cAs(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ajW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a36(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZw(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$ajW)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.Tz(d)
break
case"qr":u.SW(A.a([d],y.r))
break
case"send_my_code":u.ckk(A.a([d],y.r))
break
case"save":u.ajm(d)
break
case"delete":u.Kc(d)
break}case 1:return A.h(v,w)}})
return A.i($async$ajW,w)},
YZ(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$YZ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZ1(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZ2(q),s),s.k("K.E"))
if(r.length===0){u.iC("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.ra(t,s.c,s.f),$async$YZ)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dZ3(u,r),"Preparing file\u2026"),$async$YZ)
case 4:case 1:return A.h(v,w)}})
return A.i($async$YZ,w)},
aiw(d){return this.crf(d)},
crf(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$aiw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hKo(d,!1),$async$aiw)
case 3:s=f
r=s==null
q=B.a8S(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iC("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aiw,w)},
aht(){var x=0,w=A.j(y.H),v=this,u
var $async$aht=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.fZA(u,v.a.c),$async$aht)
case 2:return A.h(null,w)}})
return A.i($async$aht,w)},
bGL(){B.hJy(!1,new B.dYY(this,null))
return},
Kv(d,e){return this.ckl(d,e)},
b41(d){return this.Kv(null,d)},
ckk(d){return this.Kv(d,null)},
ckl(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Kv=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.U(p).k("X<1>")
k=A.A(new A.X(p,new B.dZj(s),o),o.k("K.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.zM.co().apG(!0,C.a2Q,!1),$async$Kv)
case 10:r=g
if(r==null||J.ca(r.a)){x=1
break}x=11
return A.b(s.uN(new B.dZk(l,s,r),"Preparing\u2026"),$async$Kv)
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
return A.b(B.bGY(p,l,e,s.a.c),$async$Kv)
case 12:m=g
if(s.c==null){x=1
break}if(m)s.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Kv,w)},
JC(d){return this.c2B(d)},
c2B(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$JC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=C.a.i(d)
q=r.toUpperCase()
x=C.a.Z(q,"NGMYDOCRCV|")||C.a.Z(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.hZM(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b41(t),$async$JC)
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
return A.b(u.uN(new B.dZd(u,d),"Receiving video\u2026"),$async$JC)
case 11:x=1
break
case 10:x=12
return A.b(u.uN(new B.dZe(u,d),"Receiving\u2026"),$async$JC)
case 12:case 1:return A.h(v,w)}})
return A.i($async$JC,w)},
Fw(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Fw=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.HC()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.aiw(t),$async$Fw)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.JC(s),$async$Fw)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZo(u),!1,null,y.N)),$async$Fw)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uM(),$async$Fw)
case 10:x=1
break
case 9:x=11
return A.b(u.JC(C.a.i(r)),$async$Fw)
case 11:case 1:return A.h(v,w)}})
return A.i($async$Fw,w)},
ajm(d){return this.cww(d)},
cww(d){var x=0,w=A.j(y.H),v=this
var $async$ajm=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dZn(v,d),"Saving\u2026"),$async$ajm)
case 2:return A.h(null,w)}})
return A.i($async$ajm,w)},
Kc(d){return this.bPl(d)},
bPl(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$Kc=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.m4(s,"Cancel","Delete",d.b+"\n\nRemoves it from this device and clears any shared cloud copy.","Delete this file?"),$async$Kc)
case 3:if(!f){x=1
break}s=d.x
t=C.a.i(s==null?"":s)
x=t.length!==0?4:5
break
case 4:x=6
return A.b(B.cfM(t),$async$Kc)
case 6:case 5:s=d.a
x=7
return A.b(B.FG(u.a.c,s),$async$Kc)
case 7:u.r.U(0,s)
x=8
return A.b(u.uM(),$async$Kc)
case 8:case 1:return A.h(v,w)}})
return A.i($async$Kc,w)},
ak8(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ak8=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a36(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZI(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$ak8)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.aht()
break
case"import":u.adD()
break}case 1:return A.h(v,w)}})
return A.i($async$ak8,w)},
cbW(d){var x=d.c
if(C.a.Z(x,"video/")||d.n0(D.n4))return C.rb
if(C.a.Z(x,"image/")||d.n0(D.Tm))return C.x9
if(C.a.q(x,"pdf"))return S.Im
return D.arN},
C(d){var x,w,v=this,u=null,t=B.a36(d),s=t.a,r=s[0],q=s[3],p=A.aK(u,u,u,u,C.a4J,u,u,u,new B.dZT(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aK(u,u,u,u,D.c0H,u,u,u,v.e?u:v.gck1(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcy_()
n.push(A.aK(u,u,u,u,A.W(v.r.a===x?D.bVR:E.asg,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aK(u,u,u,u,C.a4A,u,u,u,v.e?u:v.gcbX(),u,u,u,u,"Scan QR",u))
n.push(A.aK(u,u,u,u,C.oJ,u,u,u,v.e?u:v.gb52(),u,u,u,u,"Upload files",u))
n.push(A.aK(u,u,u,u,D.c2q,u,u,u,v.e?u:new B.dZU(v),u,u,u,u,"More options",u))
q=A.fe(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lQ(u,new B.dZV(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([p.j(A.Q(d).ax.a===C.H?0.18:0.12),s[5].j(0)],n),u,u),C.a6),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([C.ax.j(A.Q(d).ax.a===C.H?0.12:0.08),C.ax.j(0)],n),u,u),C.a6),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.kn(s[1].j(0.5),u,C.ax,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aBJ(C.jE,s,!0,t,w?u:v.gcAV(),u),1)
x.push(new A.C(C.anI,A.lB(new B.dZW(),A.B(A.a([s,C.ar,A.E(new B.aBJ(C.tp,"Export",!1,t,w?u:v.gbTb(),u),1)],o),C.m,u,C.e,C.j,0,u,u),C.co,C.iz,u,u,new A.bp(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.bgr(t,v.e?u:v.gb52(),u)
else s=A.ko(!0,u,u,new B.dZX(v,t),s,u,D.bGB,u,u,!1,!1)
x.push(A.E(s,1))
return A.cc(q,r,new A.an(C.a0,u,C.ac,C.t,A.a([p,n,A.x(x,C.m,u,C.e,C.j,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aBJ.prototype={
C(d){var x,w,v,u=this,t=null,s=A.p(16)
if(u.e){x=A.br(C.ax,t,t,0,C.c,t,C.th,t,new A.bc(s,C.a1),t,t,t)
return A.dp(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cm,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dq(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.th,t,new A.bc(s,C.a1),new A.az(v,1,C.r,-1),t,t,t,t)
return A.eh(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fc,t,t,t),u.r,v)}}
B.bgr.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.ax.j(0.16)],y.O),t=A.M(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.lB(new B.deY(),new A.C(E.a1Y,A.x(A.a([A.lB(new B.deZ(),A.r(x,A.W(C.zB,v[5],x,x,x,36),C.f,x,x,new A.q(x,x,t,x,x,new A.ab(C.aC,C.aH,C.x,u,x,x),C.a6),x,88,x,x,x,x,x,88),C.ej,C.hN,x,x,new A.bp(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.Y,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.n(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dp(C.oJ,x,D.hfx,this.d,A.br(C.ax,x,x,x,C.c,x,Y.a1U,x,new A.bc(A.p(16),C.a1),x,x,x))],y.p),C.m,x,C.e,C.O,0,C.p),x),C.co,C.Hb,x,x,new A.bp(0,1,w),s),x,x,x)}}
B.ae3.prototype={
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
if(!o||i.n0(D.n4))p=D.dzf
else{p=C.a.Z(p,"image/")||i.n0(D.Tm)
n=y.O
p=p?A.a([C.cW,C.ax],n):A.a([C.bk.j(0.85),C.ax.j(0.7)],n)}p=A.r(j,A.W(k.w,C.c,j,j,j,22),C.f,j,j,new A.q(j,j,j,q,j,new A.ab(C.aC,C.aH,C.x,p,j,j),C.o),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.n(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.gas5()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n0(D.n4))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bc,A.E(A.x(A.a([q,C.at,A.c(C.d.aJ(n," \xb7 "),j,2,C.a2,j,j,j,A.n(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.j,0,C.p),1)],l)
if(m)l.push(A.aK(j,j,j,j,A.W(C.h6,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cy))
if(!(!o||i.n0(D.n4)))l.push(A.h9W(C.ax,!1,j,j,j,!1,j,j,new B.dfk(k),j,j,new A.bc(A.p(5),C.a1),j,j,!1,u))
x=A.W(C.pM,x[4],j,j,j,j)
l.push(A.aK(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cy))
return A.lB(new B.dfl(),new A.C(C.ed,A.aI(!1,C.a4,!0,j,A.aM(!1,r,!0,new A.C(C.an9,A.B(l,C.m,j,C.e,C.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.bc(v,new A.az(t,s,C.r,-1)),j,j,C.aj),j),C.co,h,new A.b8("docshare_row_"+i.a,y.aw),j,new A.bp(0,1,y.X),y.i)}}
B.a0_.prototype={
S(){return new B.aBO()},
gd4(){return this.c}}
B.aBO.prototype={
a1(){this.a3()
this.z6()},
t(){B.i_0(this.e)
this.a4()},
z6(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$z6=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p={}
o=s.a
x=7
return A.b(B.t9(o.c,o.d),$async$z6)
case 7:r=e
if(s.c==null){x=1
break}p.a=null
if(r!=null&&!C.aG.gar(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.i_3(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.i_2(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.dfh(s))
x=1
break}s.l(new B.dfi(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ac(l)
if(s.c==null){x=1
break}s.l(new B.dfj(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z6,w)},
a3H(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a3H=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.d
x=q==null?3:4
break
case 3:t=u.a
x=5
return A.b(B.t9(t.c,t.d),$async$a3H)
case 5:q=e
case 4:if(q==null||q.length===0){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fAM)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.ajw(q,s,t.length===0?"image/jpeg":t,null,s),$async$a3H)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a3H,w)},
c2u(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.kG(u,C.A,v,new B.dff(w,t),C.h5,C.dP,!0,v,v,v,v)
else if(t!=null&&!C.aG.gar(t))x=A.hb(t,C.A,v,new B.dfg(w),C.h5,C.dP,!0,v,!1,v,v)
else return C.bL
return A.wt(C.ae,x,!0,4,0.5,v)},
C(d){var x,w,v=this,u=null,t=B.a36(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.n(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aK(u,u,u,u,C.DH,u,u,u,v.gb8J(),u,u,u,u,"Share / save",u))
r=A.fe(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.FZ
else{q=v.r
if(q!=null)t=new A.C(C.eC,A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c9(w,".heic")||C.a.c9(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eC,A.x(A.a([A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aO,A.dp(C.DH,u,D.fZd,v.gb8J(),A.br(C.ax,u,u,u,u,u,u,u,u,u,u,u))],p),C.m,u,C.e,C.O,0,C.p),u)
t=p}else t=v.c2u()}return A.cc(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a_X.prototype={
S(){return new B.aBL(A.a57(),C.bC,C.bC)},
gd4(){return this.c}}
B.aBL.prototype={
a1(){var x,w,v=this
v.a3()
x=v.d
w=x.CW
new A.fw(w,A.a0(w).k("fw<1>")).iO(new B.deV(v))
x.gcYk().iO(new B.deW(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fw(x,A.a0(x).k("fw<1>"))}if(x==null)x=C.beu
x.iO(new B.deX(v))
v.z6()},
z6(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$z6=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.t9(p.c,p.d),$async$z6)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.deO(s))
x=1
break}x=8
return A.b(s.d.u2(0,new A.a5m(r,s.a.d.c)),$async$z6)
case 8:if(s.c==null){x=1
break}s.l(new B.deP(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
if(s.c==null){x=1
break}s.l(new B.deQ(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z6,w)},
a0e(){var x=0,w=A.j(y.H),v=this,u
var $async$a0e=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.ht(0),$async$a0e)
case 5:x=3
break
case 4:x=6
return A.b(u.iS(0),$async$a0e)
case 6:case 3:return A.h(null,w)}})
return A.i($async$a0e,w)},
aWg(d){var x=d.a
return C.a.b3(C.n.v(C.n.aq(x,6e7)%60),2,"0")+":"+C.a.b3(C.n.v(C.n.aq(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a4()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a36(d),m=C.n.aq(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.fe(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.n(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.FZ
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.r(o,D.bWT,C.f,o,o,new A.q(o,o,o,A.p(24),o,M.Rh,C.o),o,88,o,o,o,o,o,88)
t=A.lA(C.ax,o,o,o,m,0,o,new B.deR(p),C.n.D(C.n.aq(p.w.a,1000),0,m))
x=A.c(p.aWg(p.w)+" / "+p.aWg(p.x),o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.br(C.ax,o,o,o,o,D.fxd,o,o,o,o,o,o)
r=p.f
q=A.W(r?K.v8:C.fO,o,o,o,o,o)
x=A.x(A.a([u,C.lS,t,x,C.dr,A.dp(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcc_(),s)],y.p),C.m,o,C.e,C.O,0,C.p)}}return A.cc(v,w,A.at(new A.C(C.pz,x,o),o,o,o),o,!1,!1,o,o)}}
B.R0.prototype={
S(){return new B.aBR()},
gd4(){return this.c}}
B.aBR.prototype={
a1(){this.a3()
this.QZ()},
QZ(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$QZ=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hc7(o.c,o.d,new B.dfy(s)),$async$QZ)
case 7:r=e
if(r==null||r.length===0){s.l(new B.dfz(s))
x=1
break}s.e=r
q=Q.imy(r)
if(q==null){s.l(new B.dfA(s))
x=1
break}s.d=q
q.aV(0,s.gb3O())
x=8
return A.b(q.j4(0).d5(0,C.nE),$async$QZ)
case 8:if(s.c==null){x=1
break}s.l(new B.dfB(s))
x=9
return A.b(q.qI(0),$async$QZ)
case 9:q.um(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
if(s.c==null){x=1
break}s.l(new B.dfC(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$QZ,w)},
cij(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.dfD(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Eh(0,x.gb3O())
w=x.d
if(w!=null)w.t()
B.ixg(x.e)
x.a4()},
afT(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afT=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1Z(u.c,u.d),$async$afT)
case 2:t=e
u=v.c
if(u!=null)u.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$afT,w)},
C(d){var x,w,v,u=this,t=null,s=B.a36(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.n(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.fe(A.a([A.aK(t,t,t,t,C.nU,t,t,t,u.gcbU(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ii(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.FZ
else{q=u.r
if(q!=null)s=new A.C(C.eC,A.c(q,t,t,t,t,t,t,A.n(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.ajT(q)
q=q.f
w=q?0:0.85
v=A.p(50)
s=new A.h5(x,new A.an(C.A,t,C.ac,C.t,A.a([new A.AU(s,t),A.ay(t,A.xC(A.r(t,A.W(q?K.v8:C.fO,C.c,t,t,t,48),C.f,t,t,new A.q(C.ba,t,t,v,t,t,C.o),t,t,t,t,C.bR,t,t,t),C.b4,C.a4,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.dfF(u),t,t,t,t,t,t,!1,C.a3)],o),t),t)}else s=C.bL}}return A.cc(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a01.prototype={
S(){return new B.aBP(new A.cA(null,y.A))}}
B.aBP.prototype={
gcKa(){var x,w,v=this.a
if(v.e!==D.UD)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"WR"))return w
return null},
gcJK(){var x,w,v=this.a
if(v.e!==D.AD)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"VT"))return w
return null},
a1(){var x,w,v=this
v.a3()
x=v.gcKa()
if(x!=null){v.S6(x)
v.e=A.dD(U.CD,new B.dfu(v,x))}w=v.gcJK()
if(w!=null){v.S5(w)
v.f=A.dD(C.fM,new B.dfv(v,w))}},
t(){var x=this.e
if(x!=null)x.a5(0)
x=this.f
if(x!=null)x.a5(0)
this.a4()},
S5(d){return this.cps(d)},
cps(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$S5=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.arE(d),$async$S5)
case 3:t=f
x=4
return A.b(B.cg4(d),$async$S5)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.dfm(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$S5,w)},
S6(d){return this.cpt(d)},
cpt(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$S6=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.h_i(d),$async$S6)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bER(t),$async$S6)
case 4:if(u.c==null){x=1
break}u.l(new B.dfn(u))
u.c.L(y.q).f.T(D.aWw)
case 1:return A.h(v,w)}})
return A.i($async$S6,w)},
gc7S(){switch(this.a.e.a){case 1:return"Share QR"
case 2:return"Instant restore"
case 0:return"Direct transfer"
case 3:return"Direct link"
case 4:return"Video share"}},
gcbV(){switch(this.a.e.a){case 1:return"Receiver scans once \u2014 files restore to their Doc Share library."
case 2:return"Receiver scans once \u2014 files restore instantly."
case 0:return"Keep this screen open until the other phone finishes. They scan with Doc Share \u2192 Scan QR."
case 3:return"Receiver scans this QR. Connection completes automatically when they accept."
case 4:return this.w?"Video is ready. Receiver scans with Doc Share \u2192 Scan QR.":"Uploading video to cloud\u2026 keep this screen open until ready."}},
a3q(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a3q=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(!A.HC()){t=u.c
if(t!=null)t.L(y.q).f.T(D.fDU)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a8(t,!1).cg(A.ek(new B.dfo(),!1,null,y.N)),$async$a3q)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bER(s),$async$a3q)
case 4:t=u.c
if(t!=null)t.L(y.q).f.T(D.aWw)
case 1:return A.h(v,w)}})
return A.i($async$a3q,w)},
aby(d){return this.bMY(d)},
bMY(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$aby=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.h0(new A.fS(C.d.aJ(t,", "))),$async$aby)
case 3:if(d.e!=null){t=d.L(y.q).f
t.T(A.b6(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$aby,w)},
afR(d){return this.bMH(d)},
bMH(d){var x=0,w=A.j(y.H),v=this
var $async$afR=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.h0(new A.fS(v.a.c)),$async$afR)
case 2:if(d.e!=null)d.L(y.q).f.T(D.fBg)
return A.h(null,w)}})
return A.i($async$afR,w)},
a3k(d){return this.cwx(d)},
cwx(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a3k=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.aqw(s.d,4),$async$a3k)
case 7:r=f
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rD(r,"ngmy_doc_share_qr.png"),$async$a3k)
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
return A.i($async$a3k,w)},
gaZF(){var x,w=this.a
if(w.e!==D.JR)return null
x=C.a.i(w.c)
if(C.a.Z(x,"N2|"))return C.a.i(C.a.aX(x,3))
if(C.a.Z(x,"http://")||C.a.Z(x,"https://"))return x
if(C.a.Z(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aX(x,13))
return null},
abv(d){return this.bMR(d)},
bMR(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gaZF()
if(t==null){x=1
break}x=3
return A.b(A.h0(new A.fS(C.a.Z(t,"http")?t:"N2|"+t)),$async$abv)
case 3:if(d.e!=null)d.L(y.q).f.T(D.fCV)
case 1:return A.h(v,w)}})
return A.i($async$abv,w)},
afS(){var x=0,w=A.j(y.H),v=this,u
var $async$afS=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.WK(),$async$afS)
case 2:u=v.c
if(u!=null)A.a8(u,!1).P(null)
return A.h(null,w)}})
return A.i($async$afS,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a36(d),i=m.a,h=i.c
if(h.length>48)h=C.a.aw(h,0,44)+"\u2026"
i=i.e
i=i!==D.JR&&i!==D.UD&&i!==D.AD
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.n(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.fe(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.JR||t===D.UD||t===D.AD?l:A.aK(l,l,l,l,C.lK,l,l,l,m.gb1O(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.p(24)
r=A.M(C.ax.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.Q,A.r2(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.bI,A.c(""+q.d+" file(s) \xb7 "+m.gc7S(),l,l,l,l,l,l,A.n(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.JR){t=C.ax.j(0.12)
o=A.p(20)
C.d.u(q,A.a([C.Q,A.r(l,A.c(k,l,l,l,l,l,l,A.n(l,l,C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(t,l,l,o,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}q.push(C.aO)
q.push(A.c(m.gcbV(),l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aJ(t,", ")
C.d.u(q,A.a([C.Y,A.c(t,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.P,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c6c,D.h7D,new B.dfp(m,d),l)],p))}if(m.a.e===D.JR&&m.gaZF()!=null)C.d.u(q,A.a([C.Y,A.c("Code: "+h,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a7,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c2L,D.h4r,new B.dfq(m,d),l)],p))
if(m.a.e===D.AD){x=(m.w?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a7(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.Q,A.r(l,A.c(o,l,l,l,l,l,l,A.n(l,l,m.w?C.G2:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}if(m.a.e===D.UD){x=(m.r?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.Q,A.r(l,A.c(n,l,l,l,l,l,l,A.n(l,l,o?C.G2:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l),C.ad,A.dp(D.bZm,l,D.haA,m.gcwV(),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pT(i,A.cc(v,w,new A.C(C.ag,A.x(A.a([A.E(A.r(l,A.x(q,C.m,l,C.bb,C.j,0,C.p),C.f,l,l,new A.q(u,l,r,s,l,l,C.o),l,l,l,l,C.ag,l,l,1/0),1),C.ad,A.B(A.a([A.E(A.eh(I.DF,l,C.X0,new B.dfr(m,d),l),1),C.ar,A.E(A.dp(C.zY,l,C.acR,new B.dfs(m,d),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.m,l,C.e,C.j,0,l,l),C.Q,new A.a6(1/0,l,A.bS(T.Fj,l,m.gb1O(),A.br(C.bk,l,l,l,l,C.iV,l,l,l,l,l,l)),l)],p),C.m,l,C.e,C.j,0,C.p),l),l,!1,!1,l,l),new B.dft(),y.C)}}
B.ae1.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.n(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.p(16),u=y.p
v=A.cf(A.x(A.a([w,C.aO,A.r(x,A.r2(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.q(C.c,x,x,v,x,x,C.o),x,x,x,x,C.bH,x,x,x)],u),C.m,x,C.e,C.O,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.es(A.a([A.bS(C.Bg,x,new B.deN(d),x)],u),x,x,C.no,v,x,x,x,x,D.fYd,x)}}
B.a_W.prototype={
S(){return new B.aBK(A.Cm(C.Cw,C.pf,C.xu))}}
B.aBK.prototype={
t(){this.d.t()
this.a4()},
azH(d){var x,w,v,u,t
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
return A.cc(A.fe(x,x,x,!0,!0,C.w,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.h4X,x,x,x,1,x,!0),C.w,A.Cl(this.d,C.c1,this.gazG()),x,!1,!1,x,x)}}
B.a02.prototype={
S(){return new B.aBQ(A.Cm(C.Cw,C.pf,C.xu))},
gd4(){return this.c}}
B.aBQ.prototype={
c3w(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.Z(x,"NGMYDOCSYNC")||C.a.Z(x,"N2|")||C.a.Z(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ahU(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ahU=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.N4("text/plain"),$async$ahU)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.L(y.q).f.T(D.fDP)
x=1
break}s=u.c
if(s!=null)A.a8(s,!1).P(t)
case 1:return A.h(v,w)}})
return A.i($async$ahU,w)},
acl(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$acl=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hKo(p,!0),$async$acl)
case 3:t=e
p=t==null
s=B.a8S(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.L(y.q).f.T(D.fAm)
x=1
break}p=u.c
if(p!=null)A.a8(p,!1).P(s)
case 1:return A.h(v,w)}})
return A.i($async$acl,w)},
t(){this.d.t()
this.a4()},
azH(d){var x,w,v,u,t,s=this
if(s.e)return
for(x=d.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(!s.c3w(t))continue
s.e=!0
x=s.c
x.toString
A.a8(x,!1).P(t)
return}},
C(d){var x,w=this,v=null,u=A.aK(v,v,v,v,F.ate,v,v,v,w.gbSF(),v,v,v,v,"Enter QR share code",v),t=A.aK(v,v,v,v,F.a4G,v,v,v,w.gcmW(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.fe(A.a([u,t,A.aK(v,v,v,v,A.W(w.f?C.r4:R.Qo,v,v,v,v,v),v,v,v,new B.dfx(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.w,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.hbv,v,v,v,1,v,!0)
u=A.Cl(w.d,C.c1,w.gazG())
x=A.p(20)
return A.cc(t,C.w,new A.an(C.a0,v,C.ac,C.t,A.a([u,A.at(A.r(v,v,C.f,v,v,new A.q(v,v,A.M(C.bk,C.r,4),x,v,v,C.o),v,300,v,v,v,v,v,300),v,v,v),D.eMJ],s),v),v,!1,!1,v,v)}}
B.bgs.prototype={
C(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q)x=C.ps
else x=s.w?C.ax:s.f.a[3].j(0.85)
w=A.p(14)
v=s.w?C.ax.j(0.12):s.f.a[0]
u=A.p(12)
u=A.r(r,A.W(s.c,x,r,r,r,22),C.f,r,r,new A.q(v,r,r,u,r,r,C.o),r,40,r,r,r,r,r,40)
v=y.p
t=A.a([A.c(s.d,r,r,r,r,r,r,A.n(r,r,q?C.ps:s.f.a[3],r,r,r,r,r,r,r,r,14,r,r,C.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v)
q=s.e
if(q!=null)t.push(A.c(q,r,r,r,r,r,r,A.n(r,r,s.f.a[4],r,r,r,r,r,r,r,r,11,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r))
return A.aI(!1,C.a4,!0,r,A.aM(!1,w,!0,new A.C(C.a23,A.B(A.a([u,C.bc,A.E(A.x(t,C.B,r,C.e,C.j,0,C.p),1),A.W(C.eT,s.f.a[4],r,r,r,22)],v),C.m,r,C.e,C.j,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.aj)}}
B.abc.prototype={
a8(){return"RTCDataChannelState."+this.b}}
B.PK.prototype={
a8(){return"RTCSignalingState."+this.b}}
B.YV.prototype={
a8(){return"RTCIceGatheringState."+this.b}}
B.PJ.prototype={
a8(){return"RTCPeerConnectionState."+this.b}}
B.G8.prototype={
a8(){return"RTCIceConnectionState."+this.b}}
B.ctz.prototype={}
B.G7.prototype={}
B.abb.prototype={}
B.aw_.prototype={}
B.YW.prototype={}
var z=a.updateTypes(["ax<~>()","P(jP)","m(jP)","WB(a_)","~()","a_Z(a_)","G(G,jP)","R0(a_)","~(lJ)","cu(G7)","ax<jP?>(@)","Wz(a_)","WD(a_)","C(jP)","jP(@)","a7<m,@>(jP)","a_Y(a_)","WA(a_)","a0_(a_)","a_X(a_)","a01(a_)","ae1(a_)","ag<jP>()","a02(a_)","ae3(a_,G)","a_W(a_)","a7<m,aF>(jP)","cu(YV)","cu(abb)","ax<cu>(G7)"])
B.ctv.prototype={
$1(d){var x=this.a
x.x=D.aT9
x.y.K(0,D.aT9)},
$S:73}
B.ctw.prototype={
$1(d){var x=this.a
x.x=D.aT8
x.y.K(0,D.aT8)},
$S:73}
B.ctx.prototype={
$1(d){var x=this.a
x.ajf(A.a3Q(d.data)).bD(new B.ctu(x),y.b)},
$S:73}
B.ctu.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.cty.prototype={
$1(d){},
$S:73}
B.ctB.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.i3z(d.channel))},
$S:16}
B.ctC.prototype={
$1(d){},
$S:16}
B.ctD.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.inI(w.iceConnectionState)
x.cx=w
if($.hlU())switch(w.a){case 0:x.cy=D.aTe
break
case 1:x.cy=D.aTf
break
case 3:x.cy=D.aTg
break
case 5:x.cy=D.aTc
break
case 6:x.cy=D.aTd
break
case 7:x.cy=D.aau
break
default:break}},
$S:105}
B.ctE.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.inJ(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:105}
B.ctF.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.iyQ(w.signalingState)},
$S:105}
B.ctG.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.ix_(w.connectionState)},
$S:105}
B.ctH.prototype={
$1(d){},
$S:105}
B.ctI.prototype={
$1(d){},
$S:16}
B.fy9.prototype={
$1(d){var x=y.F.a(new A.qJ([],[]).oj(d.target.result,!1)),w=C.wL.q(x.objectStoreNames,"blobs")
if(!w)C.wI.GV(x,"blobs")},
$S:173}
B.fZo.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xl.fv(this.b)
$.eJ.mU()
this.c.$1(d)},
$S:411}
B.fZq.prototype={
$1(d){return this.a.$1(B.id_(this.b,this.c))},
$S:26}
B.fZp.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:26}
B.fZn.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.fZD.prototype={
$1(d){var x=this
return B.hyh(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fZE.prototype={
$1(d){var x=this
return B.hyh(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fAJ.prototype={
$1(d){var x=this
return B.cfG(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.df5.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.df2.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfG(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.df4.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfG(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.df3.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfG(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.df7.prototype={
$4(d,e,f,g){var x=null
return A.k8(A.B(A.a([A.aK(x,x,x,x,D.bXZ,x,x,x,new B.df6(d),x,x,x,x,x,x),A.E(A.FW(D.T4,!0,x,!1,C.a3S,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.m,x,C.e,C.j,0,x,x),D.T4,x,g,C.aoI,0,e,f)},
$C:"$4",
$R:4,
$S:372}
B.df6.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fCT.prototype={
$1(d){var x,w,v=null,u=A.aG(d,C.f2,y.m).w,t=this.a,s=t?C.C2:C.c,r=A.p(28),q=A.r(v,D.bAs,C.f,v,v,D.b9P,v,v,v,v,D.aoq,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aR
o=A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),p,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c1h,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aR
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.r(v,A.x(A.a([q,new A.C(C.CS,A.x(A.a([o,C.ad,A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),x,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.att,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v),C.bI,A.B(A.a([A.E(A.ec(C.dF,new B.fCR(d),v),1),C.ar,A.E(A.bS(D.h3s,v,new B.fCS(p,x,d),A.br(C.b5,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.m,v,C.e,C.j,0,v,v)],w),C.m,v,C.e,C.j,0,C.p),v)],w),C.m,v,C.e,C.O,0,C.p),C.f,v,v,new A.q(s,v,v,r,v,v,C.o),v,v,v,C.Hi,v,v,v,v),v)},
$S:67}
B.fCR.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fCS.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.L(y.q).f.T(D.fBx)
return}x=w.b.a.a
A.a8(w.c,!1).P(new B.aEl(v,x))},
$S:0}
B.fDm.prototype={
$1(d){var x=this,w=null,v=A.aG(d,C.f2,y.m).w,u=x.a,t=u?C.C2:C.c,s=A.p(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.r(w,A.x(A.a([A.r(w,D.bAj,C.f,w,w,D.bbg,w,w,w,w,D.aoq,w,w,1/0),new A.C(C.CS,A.x(A.a([A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),r,w,w,w,w,w,2,B.hhw(u,"Organization name",C.HU,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),q,w,w,w,w,w,2,B.hhw(u,"Access code",C.mi,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),p,w,w,w,w,w,2,B.hhw(u,"Member password",C.DE,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.bI,A.bS(D.hbC,w,new B.fDl(r,q,p,d),A.br(C.ax,w,w,w,w,C.iV,w,w,w,w,w,w))],o),C.m,w,C.e,C.j,0,C.p),w)],o),C.m,w,C.e,C.O,0,C.p),C.f,w,w,new A.q(t,w,w,s,w,w,C.o),w,w,w,C.Hi,w,w,w,w),w)},
$S:67}
B.fDl.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.L(y.q).f.T(D.fBC)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a8(v.d,!1).P(new B.aHs(u,x,w))},
$S:0}
B.cfx.prototype={
$1(d){var x=0,w=A.j(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$$1=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!y.f.b(d)){v=null
x=1
break}l=J.a2(d)
k=l.h(d,"name")
r=J.l(k==null?"file":k)
k=l.h(d,"mime")
q=J.l(k==null?"application/octet-stream":k)
l=l.h(d,"url")
j=J.l(l==null?"":l)
p=C.a.Z(j,"http")?A.cI(j,0,null):s.b.aW(j)
u=4
x=7
return A.b(A.uC(p,null).d5(0,C.a16),$async$$1)
case 7:o=f
if(o.b!==200||o.w.length===0){v=null
x=1
break}l=new Uint8Array(A.c7(o.w))
k=s.d
k=k.length!==0?k:null
x=8
return A.b(B.CA(l,s.c,k,q,r,"Received via QR"),$async$$1)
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
B.cfD.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfE.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.cfF.prototype={
$1(d){return d.b},
$S:z+2}
B.cfz.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfA.prototype={
$1(d){return d.b},
$S:z+2}
B.cfy.prototype={
$1(d){return A.a4(y.f.a(d),y.N,y.z)},
$S:15}
B.cfB.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.cfC.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.fZB.prototype={
$1(d){return new B.Wz(this.a,null)},
$S:z+11}
B.fZC.prototype={
$1(d){return new B.WD(this.a,this.b,this.c,null)},
$S:z+12}
B.dYR.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.e__.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.e_0.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.e_1.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dZZ(x,d))},
$S:2}
B.dZZ.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e_2.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e_3.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.e_4.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.e_5.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.e_6.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.e_7.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e_a.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:88}
B.e_8.prototype={
$1(d){var x=this.a
return x.f?null:x.a0d()},
$S:2}
B.e_9.prototype={
$1(d){var x,w,v=null,u=A.p(11),t=C.ax.j(this.a?0.22:0.12),s=d.c
if(C.a.Z(s,"image/")||d.n0(D.Tm))s=C.x9
else s=C.a.Z(s,"video/")||d.n0(D.n4)?C.rb:D.arN
x=this.b.a
w=y.p
return new A.C(C.jZ,A.B(A.a([A.r(v,A.W(s,C.ax,v,v,v,18),C.f,v,v,new A.q(t,v,v,u,v,v,C.o),v,36,v,v,v,v,v,36),C.ar,A.E(A.x(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.n(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.gas5(),v,v,v,v,v,v,A.n(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.j,0,C.p),1)],w),C.m,v,C.e,C.j,0,v,v),v)},
$S:z+13}
B.dYS.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dYT.prototype={
$0(){return this.a.r=!1},
$S:0}
B.cfH.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:99}
B.cfI.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:99}
B.h_B.prototype={
$2(d,e){return e===this.a},
$S:272}
B.fv7.prototype={
$1(d){return J.l(d)},
$S:14}
B.fAX.prototype={
$1(d){var x=this.b
B.iaM(C.HK.ga82(this.a)).bD(x.gCN(x),y.H)},
$S:129}
B.fAY.prototype={
$1(d){return this.a.dc(0,null)},
$S:129}
B.fAZ.prototype={
$0(){return null},
$S:11}
B.cfW.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fB_.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a4(y.f.a(d),y.N,y.z),o=p.h(0,"id")
o=J.l(o==null?"":o)
x=p.h(0,"name")
x=J.l(x==null?"file":x)
w=p.h(0,"mime")
w=J.l(w==null?"application/octet-stream":w)
v=A.aT(p.h(0,"sizeBytes"))
v=v==null?q:C.h.M(v)
if(v==null)v=0
u=p.h(0,"createdAt")
u=J.l(u==null?new A.Y(Date.now(),0,!1).ac().al():u)
t=p.h(0,"note")
t=t==null?q:J.l(t)
s=p.h(0,"fromSender")
s=s==null?q:J.l(s)
r=p.h(0,"shortCode")
r=r==null?q:J.l(r)
p=p.h(0,"stashToken")
return new B.jP(o,x,w,v,u,t,s,r,p==null?q:J.l(p))},
$S:z+14}
B.fFr.prototype={
$1(d){return d.aj()},
$S:z+15}
B.fzb.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fzc.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.cg0.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n4)},
$S:z+1}
B.h3X.prototype={
$1(d){return new B.a_Y(this.a,null)},
$S:z+16}
B.df1.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fW()},
$S:7}
B.df_.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a8(w,!1).P(x)
return null},
$S:2}
B.df0.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZY.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a2t()},
$S:12}
B.dZl.prototype={
$0(){var x=J.bI1(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZm.prototype={
$0(){var x=J.bI1(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYV.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dYU(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGG(this.c)}},
$S:0}
B.dYU.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dYW.prototype={
$0(){var x=J.bI1(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dZ0.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dZ_(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGG(this.c)}},
$S:0}
B.dZ_.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZM.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.dZN.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.dZi.prototype={
$1(d){return new B.WA(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.dZf.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.Jl(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.WE(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uM(),$async$$0)
case 5:s=J.a2(t)
x=s.gck(t)?6:7
break
case 6:x=8
return A.b(r.a2E(s.gI(t)),$async$$0)
case 8:case 7:r.iC(s.gar(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYZ.prototype={
$1(d){this.a.adH(d,"No files selected.","Added")},
$S:411}
B.dZq.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a6(0)
else w.u(0,new A.O(x,new B.dZp(),A.U(x).k("O<1,m>")))},
$S:0}
B.dZp.prototype={
$1(d){return d.a},
$S:z+2}
B.dZ4.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.zM.co().d_j(C.a2Q,!0),$async$$0)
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
return A.b(B.arD(null,m,o.a.c),$async$$0)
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
B.dZJ.prototype={
$1(d){return new B.R0(this.a.a.c,this.b,null)},
$S:z+7}
B.dZK.prototype={
$1(d){return new B.a0_(this.a.a.c,this.b,null)},
$S:z+18}
B.dZL.prototype={
$1(d){return new B.a_X(this.a.a.c,this.b,null)},
$S:z+19}
B.dZg.prototype={
$1(d){return new B.R0(this.a.a.c,this.b,null)},
$S:z+7}
B.dZh.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZC.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.Jl(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a8U(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iC("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.csY(),$async$$0)
case 5:x=6
return A.b(p.uM(),$async$$0)
case 6:r=A.U(t).k("O<1,m>")
r=new A.O(new A.O(t,new B.dZy(p),r),new B.dZz(),r.k("O<ak.E,m>")).c_(0,new B.dZA())
q=A.A(r,r.$ti.k("K.E"))
t=p.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZB(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.r9(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.WK(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZy.prototype={
$1(d){var x=this.a,w=C.d.bp(x.d,new B.dZx(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.dZx.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZz.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.dZA.prototype={
$1(d){return d.length!==0},
$S:3}
B.dZB.prototype={
$1(d){var x=this.a
return new B.a01(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.dZD.prototype={
$1(d){return d.a},
$S:z+2}
B.dZE.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZw.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.ax.j(0.35),q=A.at(A.r(v,v,C.f,v,v,new A.q(t[4].j(0.35),v,v,A.p(99),v,v,C.o),v,4,v,C.lG,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.n(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.gas5(),v,v,v,v,v,v,A.n(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.Z(p.c,"video/")
w=!x||p.n0(D.n4)?C.tr:C.nS
p=!x||p.n0(D.n4)?"Play video":"View"
return new A.bQ(new A.q(s,v,new A.bD(new A.az(r,1,C.r,-1),C.a1,C.a1,C.a1),C.lx,v,v,C.o),C.bl,A.bo(!0,new A.C(C.CP,A.x(A.a([q,o,t,C.ay,B.a00(!1,u,!1,w,p,new B.dZr(d),v),B.a00(!1,u,!1,C.jE,"Share via QR",new B.dZs(d),"Letters/numbers QR code"),B.a00(!1,u,!1,D.a3X,"Send to their Code",new B.dZt(d),"Enter someone else's personal code"),B.a00(!1,u,!1,C.hz,"Download / save",new B.dZu(d),v),C.ak,B.a00(!1,u,!0,C.ey,"Delete",new B.dZv(d),v)],y.p),C.al,v,C.e,C.O,0,C.p),v),!0,!1,C.ae,!0,!0),v)},
$S:498}
B.dZr.prototype={
$0(){A.a8(this.a,!1).P("view")
return null},
$S:0}
B.dZs.prototype={
$0(){A.a8(this.a,!1).P("qr")
return null},
$S:0}
B.dZt.prototype={
$0(){A.a8(this.a,!1).P("send_my_code")
return null},
$S:0}
B.dZu.prototype={
$0(){A.a8(this.a,!1).P("save")
return null},
$S:0}
B.dZv.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
B.dZ1.prototype={
$1(d){return d.a},
$S:z+2}
B.dZ2.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZ3.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a8W(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.M2(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.r9(s.c,s.f),$async$$0)
case 4:u.iC(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYY.prototype={
$1(d){var x=this.a
x.uN(new B.dYX(x,d,this.b),"Preparing\u2026")},
$S:411}
B.dYX.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iC("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.WE(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ca(s)){t.iC("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bGY(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZj.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.dZk.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aJ(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gN(s)
x=4
return A.b(B.hca(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZd.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.Hv(new B.dZ9(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iC("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cp(null,null,!1,null,new B.dZa(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.dZb(s))
case 5:x=8
return A.b(r.b.hW(0,C.H8,new B.dZc()),$async$$0)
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
B.dZ9.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dZ6(x,d,e))},
$S:222}
B.dZ6.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dZa.prototype={
$1(d){return new B.ae1(this.a.a,null)},
$S:z+21}
B.dZb.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.dZc.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.dZe.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.Jy(o)!=null?3:4
break
case 3:x=5
return A.b(B.a8K(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b41(B.Jy(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.arD(new B.dZ7(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ca(r)){if(B.hc9(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.Z(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iC(q)
x=1
break}x=10
return A.b(s.uM(),$async$$0)
case 10:o=J.cL(r)
p=o.f5(r,new B.dZ8()).gI(0)
s.iC(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZ7.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dZ5(x,d,e))},
$S:222}
B.dZ5.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dZ8.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n4)},
$S:z+1}
B.dZo.prototype={
$1(d){return new B.a02(this.a.a.c,null)},
$S:z+23}
B.dZn.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b1Z(u.a.c,v.b),$async$$0)
case 2:t.iC(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZI.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bQ(new A.q(v[2],x,new A.bD(new A.az(C.ax.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.lx,x,x,C.o),C.bl,A.bo(!0,new A.C(C.CP,A.x(A.a([A.at(A.r(x,x,C.f,x,x,new A.q(v[4].j(0.35),x,x,A.p(99),x,x,C.o),x,4,x,C.lG,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.ay,B.a00(!0,w,!1,C.mi,"My Code",new B.dZF(d),"Your personal code & QR \u2014 others send docs to you"),B.a00(!1,w,!1,D.a3X,"Send to their Code",new B.dZG(this.a,d),"Enter someone else's 5-digit code + letter"),B.a00(!1,w,!1,V.zR,"Import backup",new B.dZH(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.O,0,C.p),x),!0,!1,C.ae,!0,!0),x)},
$S:498}
B.dZF.prototype={
$0(){A.a8(this.a,!1).P("my_code")
return null},
$S:0}
B.dZG.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.bGL()},
$S:0}
B.dZH.prototype={
$0(){A.a8(this.a,!1).P("import")
return null},
$S:0}
B.dZV.prototype={
$4(d,e,f,g){var x=null
return A.B(A.a([A.JI(D.T4,x,C.a3S,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.n(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d0(C.d.gH(D.T4).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.m,x,C.e,C.j,0,x,x)},
$C:"$4",
$R:4,
$S:611}
B.dZT.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZU.prototype={
$0(){this.a.ak8()
return null},
$S:0}
B.dZW.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*10)),e)},
$S:88}
B.dZX.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.ae3(e,w,v,this.b,x.e,x.cbW(w),new B.dZP(x,w),new B.dZQ(x,v,w),new B.dZR(x,w),new B.dZS(x,w),null)},
$S:z+24}
B.dZP.prototype={
$0(){this.a.ahn(this.b)
return null},
$S:0}
B.dZQ.prototype={
$0(){var x=this.a
return x.l(new B.dZO(x,this.b,this.c))},
$S:0}
B.dZO.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZR.prototype={
$0(){this.a.Pf(this.b)
return null},
$S:0}
B.dZS.prototype={
$0(){this.a.ajW(this.b)
return null},
$S:0}
B.deY.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*18)),e)},
$S:88}
B.deZ.prototype={
$3(d,e,f){return A.e0(C.A,f,e,null,null)},
$S:108}
B.dfl.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:88}
B.dfk.prototype={
$1(d){return this.a.y.$0()},
$S:84}
B.dfh.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.dfi.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.dfj.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.dff.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aG.gar(w))return A.hb(w,C.A,x,new B.dfd(this.a),C.h5,C.dP,!0,x,!1,x,x)
$.aU.ry$.push(new B.dfe(this.a))
return C.bL},
$S:138}
B.dfd.prototype={
$3(d,e,f){$.aU.ry$.push(new B.dfb(this.a))
return C.bL},
$S:192}
B.dfb.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.df8(x))},
$S:7}
B.df8.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dfe.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dfa(x))},
$S:7}
B.dfa.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dfg.prototype={
$3(d,e,f){$.aU.ry$.push(new B.dfc(this.a))
return C.bL},
$S:192}
B.dfc.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.df9(x))},
$S:7}
B.df9.prototype={
$0(){return this.a.w=!0},
$S:0}
B.deV.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.deU(x,d))},
$S:1849}
B.deU.prototype={
$0(){return this.a.f=this.b===C.Ky},
$S:0}
B.deW.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.deT(x,d))},
$S:7}
B.deT.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.deX.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.deS(x,d))},
$S:7}
B.deS.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.deO.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.deP.prototype={
$0(){return this.a.e=!1},
$S:0}
B.deQ.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.deR.prototype={
$1(d){return this.a.d.Oa(0,A.dG(0,0,0,C.h.R(d),0,0))},
$S:6}
B.dfy.prototype={
$0(){var x=this.a.a
return B.t9(x.c,x.d)},
$S:1850}
B.dfz.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.dfA.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.dfB.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dfC.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.dfD.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.dfF.prototype={
$0(){var x=this.a
x.l(new B.dfE(x))},
$S:0}
B.dfE.prototype={
$0(){var x=this.a.d
if(x.a.f)x.ht(0)
else x.qI(0)},
$S:0}
B.dfu.prototype={
$1(d){return this.a.S6(this.b)},
$S:12}
B.dfv.prototype={
$1(d){return this.a.S5(this.b)},
$S:12}
B.dfm.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.dfn.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dfo.prototype={
$1(d){return D.hNx},
$S:z+25}
B.dft.prototype={
$2(d,e){if(d)B.WK()},
$S:147}
B.dfp.prototype={
$0(){return this.a.aby(this.b)},
$S:0}
B.dfq.prototype={
$0(){return this.a.abv(this.b)},
$S:0}
B.dfr.prototype={
$0(){return this.a.afR(this.b)},
$S:0}
B.dfs.prototype={
$0(){return this.a.a3k(this.b)},
$S:0}
B.deN.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dfx.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qL(),$async$$0)
case 2:u.l(new B.dfw(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dfw.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cg2.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n4)},
$S:z+1}
B.cg3.prototype={
$1(d){var x=d.b,w=A.af("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aE(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.cg1.prototype={
$2(d,e){return this.bnA(d,e)},
bnA(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.WL(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1851}
B.fF0.prototype={
$1(d){if(d===D.aat&&(this.a.a.a&30)===0)this.a.hc(0)},
$S:z+27}
B.fF1.prototype={
$0(){},
$S:11}
B.fFO.prototype={
bp9(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.fs8(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a6(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.htp(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bp9(d,e)},
$S:1852}
B.fFN.prototype={
$1(d){var x=this
d.b=new B.fFM(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fFM.prototype={
$1(d){return this.bp8(d)},
bp8(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
return A.b(B.b2_(n,m),$async$$1)
case 12:x=10
break
case 11:m===$&&A.d()
s.b.K(0,m)
case 10:x=1
break
case 8:n=d.a
n===$&&A.d()
r=C.S.aN(0,n,null)
if(!y.f.b(r)){x=1
break}n=J.t(r,"type")
q=J.l(n==null?"":n)
x=J.z(q,"meta")?13:15
break
case 13:n=J.t(r,"name")
n=J.l(n==null?"file":n)
m=J.t(r,"mime")
x=16
return A.b(s.c.$2(n,J.l(m==null?"application/octet-stream":m)),$async$$1)
case 16:x=14
break
case 15:x=J.z(q,"done")?17:18
break
case 17:n=s.a
m=n.a
l=s.b
x=19
return A.b(B.fs8(l,n.b,m,n.c,s.d),$async$$1)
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
return A.b(B.a8T(m),$async$$1)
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
x(v=B.aBN.prototype,"gcjD","RK",0)
x(v,"gckv","Kw",0)
x(v,"gck0","zg",0)
x(v=B.aFG.prototype,"gcbQ","afP",0)
x(v,"gcbR","a0c",0)
x(v,"gczq","ajD",0)
x(v=B.aFJ.prototype,"gcbS","a0d",0)
x(v,"gczr","a3I",0)
x(B.aFH.prototype,"gcbT","afQ",0)
x(B.aBM.prototype,"gcbY","cbZ",4)
x(v=B.aFI.prototype,"gck1","a1v",0)
x(v,"gcy_","cy0",4)
x(v,"gb52","aBb",0)
x(v,"gcAV","ak2",0)
x(v,"gbTb","YZ",0)
x(v,"gcbX","Fw",0)
x(B.aBO.prototype,"gb8J","a3H",0)
x(B.aBL.prototype,"gcc_","a0e",0)
x(v=B.aBR.prototype,"gb3O","cij",4)
x(v,"gcbU","afT",0)
x(v=B.aBP.prototype,"gcwV","a3q",0)
x(v,"gb1O","afS",0)
w(B.aBK.prototype,"gazG","azH",8)
x(v=B.aBQ.prototype,"gcmW","ahU",0)
x(v,"gbSF","acl",0)
w(v,"gazG","azH",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aF,[B.ctz,B.abb,B.aw_,B.aEl,B.aHs,B.jP,B.adK,B.byN,B.G7,B.YW])
w(B.ctA,B.ctz)
w(B.b6T,B.abb)
x(A.hi,[B.ctv,B.ctw,B.ctx,B.ctu,B.cty,B.ctB,B.ctC,B.ctD,B.ctE,B.ctF,B.ctG,B.ctH,B.ctI,B.fy9,B.fZo,B.fZq,B.fZp,B.fZD,B.fZE,B.fAJ,B.df2,B.df4,B.df3,B.df7,B.fCT,B.fDm,B.cfx,B.cfE,B.cfF,B.cfA,B.cfy,B.cfB,B.cfC,B.fZB,B.fZC,B.e_1,B.e_a,B.e_8,B.e_9,B.fv7,B.fAX,B.fAY,B.cfW,B.fB_,B.fFr,B.fzb,B.fzc,B.cg0,B.h3X,B.df1,B.df_,B.dZY,B.dYU,B.dZ_,B.dZi,B.dYZ,B.dZp,B.dZJ,B.dZK,B.dZL,B.dZg,B.dZy,B.dZx,B.dZz,B.dZA,B.dZB,B.dZD,B.dZE,B.dZw,B.dZ1,B.dZ2,B.dYY,B.dZj,B.dZa,B.dZ8,B.dZo,B.dZI,B.dZV,B.dZW,B.deY,B.deZ,B.dfl,B.dfk,B.dff,B.dfd,B.dfb,B.dfe,B.dfg,B.dfc,B.deV,B.deW,B.deX,B.deR,B.dfu,B.dfv,B.dfo,B.cg2,B.cg3,B.fF0,B.fFN,B.fFM])
w(B.b6U,B.aw_)
x(A.iI,[B.fZn,B.df5,B.df6,B.fCR,B.fCS,B.fDl,B.dYR,B.e__,B.e_0,B.dZZ,B.e_2,B.e_3,B.e_4,B.e_5,B.e_6,B.e_7,B.dYS,B.dYT,B.fAZ,B.df0,B.dZl,B.dZm,B.dYV,B.dYW,B.dZ0,B.dZM,B.dZN,B.dZf,B.dZq,B.dZ4,B.dZh,B.dZC,B.dZr,B.dZs,B.dZt,B.dZu,B.dZv,B.dZ3,B.dYX,B.dZk,B.dZd,B.dZ6,B.dZb,B.dZc,B.dZe,B.dZ5,B.dZn,B.dZF,B.dZG,B.dZH,B.dZT,B.dZU,B.dZP,B.dZQ,B.dZO,B.dZR,B.dZS,B.dfh,B.dfi,B.dfj,B.df8,B.dfa,B.df9,B.deU,B.deT,B.deS,B.deO,B.deP,B.deQ,B.dfy,B.dfz,B.dfA,B.dfB,B.dfC,B.dfD,B.dfF,B.dfE,B.dfm,B.dfn,B.dfp,B.dfq,B.dfr,B.dfs,B.deN,B.dfx,B.dfw,B.fF1])
x(A.lY,[B.ae2,B.OK,B.abc,B.PK,B.YV,B.PJ,B.G8])
x(A.ah,[B.a_Z,B.Wz,B.WD,B.WA,B.a_Y,B.WB,B.a0_,B.a_X,B.R0,B.a01,B.a_W,B.a02])
x(A.ai,[B.aBN,B.aFG,B.aFJ,B.aFH,B.aBM,B.aFI,B.aBO,B.aBL,B.aBR,B.aBP,B.aBK,B.aBQ])
x(A.av,[B.aew,B.aBJ,B.bgr,B.ae3,B.ae1,B.bgs])
x(A.jf,[B.cfD,B.cfz,B.cfH,B.cfI,B.h_B,B.dZ9,B.dZ7,B.dZX,B.dft,B.cg1,B.fFO])
x(A.kv,[B.blW,B.byo])})()
A.j9(b.typeUniverse,JSON.parse('{"b6T":{"abb":[]},"b6U":{"aw_":[]},"a_Z":{"ah":[],"w":[]},"aBN":{"ai":["a_Z"]},"aew":{"av":[],"w":[]},"Wz":{"ah":[],"w":[]},"WD":{"ah":[],"w":[]},"aFG":{"ai":["Wz"]},"aFJ":{"ai":["WD"]},"blW":{"kv":[]},"WA":{"ah":[],"w":[]},"aFH":{"ai":["WA"]},"a_Y":{"ah":[],"w":[]},"WB":{"ah":[],"w":[]},"ae3":{"av":[],"w":[]},"a0_":{"ah":[],"w":[]},"a_X":{"ah":[],"w":[]},"R0":{"ah":[],"w":[]},"a01":{"ah":[],"w":[]},"ae1":{"av":[],"w":[]},"a_W":{"ah":[],"w":[]},"a02":{"ah":[],"w":[]},"aBM":{"ai":["a_Y"]},"byo":{"kv":[]},"aFI":{"ai":["WB"]},"aBJ":{"av":[],"w":[]},"bgr":{"av":[],"w":[]},"aBO":{"ai":["a0_"]},"aBL":{"ai":["a_X"]},"aBR":{"ai":["R0"]},"aBP":{"ai":["a01"]},"aBK":{"ai":["a_W"]},"aBQ":{"ai":["a02"]},"bgs":{"av":[],"w":[]}}'))
var y=(function rtii(){var x=A.as
return{J:x("mU"),k:x("N2()"),o:x("bl<m,m>"),F:x("rL"),g:x("ax<jP?>"),x:x("ax<~>"),V:x("N<ad>"),O:x("N<u>"),W:x("N<bj>"),Y:x("N<a7<m,P>>"),t:x("N<a7<m,@>>"),r:x("N<jP>"),w:x("N<+file,name(md,m)>"),u:x("N<d0>"),s:x("N<m>"),E:x("N<kv>"),a:x("N<dE>"),p:x("N<w>"),Z:x("N<G>"),G:x("bj"),A:x("cA<ai<ah>>"),n:x("ag<jP>"),j:x("ag<@>"),I:x("ag<G>"),M:x("bt<m,m>"),P:x("a7<m,@>"),f:x("a7<@,@>"),m:x("iK"),e:x("iCU"),af:x("Fn"),U:x("jP"),b:x("cu"),C:x("aF"),aK:x("wP"),ab:x("G7"),br:x("aw_"),v:x("YW"),N:x("m"),X:x("bp<F>"),Q:x("mq"),D:x("dE"),aw:x("b8<m>"),cd:x("X<a7<m,@>>"),c7:x("w"),ch:x("c5<ag<jP>>"),aW:x("c5<dE?>"),aY:x("c5<~>"),cx:x("ae2"),b1:x("bn<ag<jP>>"),cf:x("bn<dE?>"),d4:x("bn<~>"),c4:x("aEl"),bG:x("aHs"),q:x("lj"),B:x("q4<G7>"),c6:x("q4<abc>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bj?"),_:x("ag<jP>?"),aL:x("ag<@>?"),h:x("a7<m,@>?"),l:x("jP?"),R:x("aF?"),c:x("YW?"),d:x("+answerQr,transfer(m,ax<ag<jP>>)?"),cw:x("+qrPayload,token,usesRemaining(m,m,G)?"),L:x("+fileCount,mode,qrPayload(G,OK,m)?"),aX:x("+fileCount,qrPayload,token(G,m,m)?"),T:x("m?"),K:x("dE?"),cm:x("adK?"),bk:x("aEl?"),ag:x("aHs?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.b8j=new A.az(C.ax,2,C.r,-1)
D.caC=new A.ab(C.a5,C.a9,C.x,C.a5O,null,null)
D.b9P=new A.q(null,null,null,C.oe,null,D.caC,C.o)
D.bbg=new A.q(null,null,null,C.oe,null,E.IG,C.o)
D.ah8=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.aiB=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.ajC=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.alo=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.fZ5=new A.D("Your team portal",null,C.dl,null,null,null,null,null,null,null,null,null)
D.hcx=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.Fd,null,null,null,null,null,null,null,null,null)
D.dpt=x([D.fZ5,C.ak,D.hcx],y.p)
D.bA9=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dpt,null)
D.hgS=new A.D("Create your organization",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h2D=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.Fd,null,null,null,null,null,null,null,null,null)
D.dIb=x([D.hgS,C.ak,D.h2D],y.p)
D.bAj=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dIb,null)
D.hd8=new A.D("Team Member sign-in",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h6r=new A.D("Enter the access code and password from your organization.",null,H.Fd,null,null,null,null,null,null,null,null,null)
D.dFI=x([D.hd8,C.ak,D.h6r],y.p)
D.bAs=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dFI,null)
D.bGB=new A.R(16,10,16,28)
D.bI_=new A.R(20,0,20,16)
D.bIv=new A.R(20,8,20,16)
D.aoq=new A.R(24,22,24,20)
D.a3X=new A.Z(63394,"MaterialIcons",!1)
D.arN=new A.Z(63515,"MaterialIcons",!1)
D.bVR=new A.Z(983813,"MaterialIcons",!1)
D.bT3=new A.Z(62867,"MaterialIcons",!1)
D.bWT=new A.ae(D.bT3,44,C.c,null,null,null)
D.bXZ=new A.ae(C.jB,null,C.af,null,null,null)
D.bZm=new A.ae(C.jF,18,null,null,null,null)
D.c05=new A.ae(D.a3X,26,C.c,null,null,null)
D.c0H=new A.ae(C.Dv,null,null,null,null,null)
D.c1h=new A.ae(C.DA,null,null,null,null,null)
D.c2q=new A.ae(Z.a47,null,null,null,null,null)
D.c2L=new A.ae(C.hQ,16,null,null,null,null)
D.c4Q=new A.ae(C.v9,28,C.c,null,null,null)
D.c6c=new A.ae(C.v9,16,null,null,null,null)
D.bXa=new A.ae(C.mi,null,null,null,null,null)
D.c74=new A.ej(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bXa,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c1O=new A.ae(C.HU,null,null,null,null,null)
D.c78=new A.ej(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c1O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bXw=new A.ae(C.DE,null,null,null,null,null)
D.c7h=new A.ej(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bXw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.cWP=x([C.fq,C.b5,C.ax],y.O)
D.ccn=new A.ab(C.aC,C.aH,C.x,D.cWP,null,null)
D.cWb=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.T4=x([C.fq,C.ax],y.O)
D.Tm=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.n4=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dzf=x([C.mP,C.ax],y.O)
D.eyN={iceServers:0}
D.aNy={urls:0}
D.dM6=new A.bl(D.aNy,["stun:stun.l.google.com:19302"],y.o)
D.dM5=new A.bl(D.aNy,["stun:stun1.l.google.com:19302"],y.o)
D.ddS=x([D.dM6,D.dM5],A.as("N<a7<m,m>>"))
D.dL9=new A.bl(D.eyN,[D.ddS],A.as("bl<m,@>"))
D.JR=new B.OK(0,"lanDirect")
D.UC=new B.OK(1,"cloudStash")
D.e2c=new B.OK(2,"inlineInstant")
D.UD=new B.OK(3,"webrtcLink")
D.AD=new B.OK(4,"videoCloud")
D.hcw=new A.D("Receive file",null,C.o9,null,null,null,null,null,null,null,null,null)
D.cLH=x([E.atC,C.aa,D.hcw],y.p)
D.fs9=new A.c1(C.aK,C.bb,C.j,C.m,null,C.p,null,0,D.cLH,null)
D.eGp=new A.C(C.cB,D.fs9,null)
D.fPS=new A.I(!0,C.c,null,null,null,null,null,C.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.Jb,null,null,null)
D.fZI=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fPS,null,C.K,null,null,null,null,null,null,null)
D.eFu=new A.C(C.z9,D.fZI,null)
D.bfN=new A.cw(C.A,null,null,D.eFu,null)
D.eMJ=new A.cS(0,null,0,28,null,null,D.bfN,null)
D.eN2=new B.abc(0,"RTCDataChannelConnecting")
D.aT8=new B.abc(1,"RTCDataChannelOpen")
D.aT9=new B.abc(3,"RTCDataChannelClosed")
D.eN3=new B.G8(0,"RTCIceConnectionStateNew")
D.eN4=new B.G8(1,"RTCIceConnectionStateChecking")
D.eN5=new B.G8(2,"RTCIceConnectionStateCompleted")
D.eN6=new B.G8(3,"RTCIceConnectionStateConnected")
D.eN7=new B.G8(4,"RTCIceConnectionStateCount")
D.eN8=new B.G8(5,"RTCIceConnectionStateFailed")
D.eN9=new B.G8(6,"RTCIceConnectionStateDisconnected")
D.aTa=new B.G8(7,"RTCIceConnectionStateClosed")
D.aTb=new B.YV(0,"RTCIceGatheringStateNew")
D.eNa=new B.YV(1,"RTCIceGatheringStateGathering")
D.aat=new B.YV(2,"RTCIceGatheringStateComplete")
D.aau=new B.PJ(0,"RTCPeerConnectionStateClosed")
D.aTc=new B.PJ(1,"RTCPeerConnectionStateFailed")
D.aTd=new B.PJ(2,"RTCPeerConnectionStateDisconnected")
D.aTe=new B.PJ(3,"RTCPeerConnectionStateNew")
D.aTf=new B.PJ(4,"RTCPeerConnectionStateConnecting")
D.aTg=new B.PJ(5,"RTCPeerConnectionStateConnected")
D.eNb=new B.PK(0,"RTCSignalingStateStable")
D.eNc=new B.PK(1,"RTCSignalingStateHaveLocalOffer")
D.eNd=new B.PK(2,"RTCSignalingStateHaveRemoteOffer")
D.eNe=new B.PK(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eNf=new B.PK(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aTh=new B.PK(5,"RTCSignalingStateClosed")
D.fxd=new A.au(160,48)
D.bh1=new A.fm(2,null,null,null,null,C.ax,null,null,null,null)
D.fyJ=new A.a6(16,16,D.bh1,null)
D.h1Z=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fAb=new A.b3(D.h1Z,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h9g=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fAf=new A.b3(D.h9g,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhT=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fAm=new A.b3(D.hhT,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h1x=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fAM=new A.b3(D.h1x,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hdk=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aWw=new A.b3(D.hdk,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.heM=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fBg=new A.b3(D.heM,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hjn=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fBx=new A.b3(D.hjn,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhk=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fBC=new A.b3(D.hhk,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hiy=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fCn=new A.b3(D.hiy,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h06=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fCV=new A.b3(D.h06,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hb8=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fDe=new A.b3(D.hb8,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h4g=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fDL=new A.b3(D.h4g,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hjs=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fDP=new A.b3(D.hjs,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h0l=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fDU=new A.b3(D.h0l,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h_4=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fE8=new A.b3(D.h_4,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fWR=new A.D("NGMY DOC SHARE",null,C.aXW,null,null,null,null,null,null,null,null,null)
D.fYd=new A.D("Show this to sender",null,C.ke,null,null,null,null,null,null,null,null,null)
D.fZd=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.h34=new A.D("Organization settings",null,C.d2,null,null,null,null,null,null,null,null,null)
D.h3s=new A.D("Sign in",null,C.cm,null,null,null,null,null,null,null,null,null)
D.h4r=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.h4X=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.h7D=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.hag=new A.D("Send to their Doc Share",null,C.nb,null,null,null,null,null,null,null,null,null)
D.haA=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.haV=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.hbv=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.hbC=new A.D("Create portal",null,C.cm,null,null,null,null,null,null,null,null,null)
D.hc_=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fc,null,null,null,null,null,null,null,null,null)
D.hff=new A.D("Share files & videos\nwith a scan.",null,C.aXZ,null,null,null,null,null,null,null,null,null)
D.hfx=new A.D("Add files",null,C.cm,null,null,null,null,null,null,null,null,null)
D.hNx=new B.a_W(null)
D.adT=new B.ae2(0,"docShare")
D.adU=new B.ae2(1,"gate")
D.XD=new B.ae2(2,"gateNoIndividual")})();(function staticFields(){$.aQd=null
$.fpr=function(){var x=y.N
return A.S(x,x)}()
$.Hk=A.S(y.N,y.D)
$.ai5=A.S(y.N,A.as("md"))
$.Sp=A.S(y.N,y.D)
$.fq9=A.S(y.N,A.as("adK"))
$.cfV=A.S(y.S,A.as("byN"))
$.hto=1
$.ijj=null
$.iji=null
$.ia2=null
$.hhI=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iDq","hMn",()=>new B.ctA())
x($,"iBj","hlU",()=>C.a.q(A.bu(A.bu(A.bu(A.HR(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["+4yEDk3EuNZTaHYJODRyOBNHFGY="]=a.current})($__dart_deferred_initializers__);