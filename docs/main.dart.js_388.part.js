((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,L,M,B={csR:function csR(){},
i2b(d){var x=null,w=new B.b6E(d,D.eMi,new A.q4(x,x,y.c6),new A.q4(x,x,y.B))
w.bCt(d)
return w},
b6E:function b6E(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
csM:function csM(d){this.a=d},
csN:function csN(d){this.a=d},
csO:function csO(d){this.a=d},
csL:function csL(d){this.a=d},
csP:function csP(d){this.a=d},
i2c(d,e){var x=y.N
x=new B.b6F(d,e,A.S(x,y.e),A.S(x,y.z))
x.bCu(d,e)
return x},
b6F:function b6F(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
csS:function csS(d){this.a=d},
csT:function csT(d){this.a=d},
csU:function csU(d){this.a=d},
csV:function csV(d){this.a=d},
csW:function csW(d){this.a=d},
csX:function csX(d){this.a=d},
csY:function csY(d){this.a=d},
csZ:function csZ(d){this.a=d},
hga(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.V(A.bd("IndexedDB not available"))
return C.xd.Hv(x,"ngmy_doc_share_v1",new B.fxc(),1)},
i8W(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.c8(d))
if(y.J.b(d))return new Uint8Array(A.c8(J.eA(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.c8(A.vP(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.c8(d))
if(typeof d=="string")try{x=C.cN.aM(d)
return x}catch(w){return v}return v},
Sv(d,e){return B.ipb(d,e)},
ipb(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Sv=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aQ2
x=7
return A.b(o==null?$.aQ2=B.hga():o,$async$Sv)
case 7:s=g
r=new Uint8Array(A.c8(e))
q=J.mz(s,"blobs","readwrite")
C.iE.mr(J.my(q,"blobs"),r,d)
x=8
return A.b(J.oO(q),$async$Sv)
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
return A.i($async$Sv,w)},
Su(d){return B.ipa(d)},
ipa(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Su=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aQ2
x=7
return A.b(o==null?$.aQ2=B.hga():o,$async$Su)
case 7:s=f
r=J.mz(s,"blobs","readonly")
x=8
return A.b(C.iE.yl(J.my(r,"blobs"),d),$async$Su)
case 8:q=f
x=9
return A.b(J.oO(r),$async$Su)
case 9:o=B.i8W(q)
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
return A.i($async$Su,w)},
aiA(d){return B.ip9(d)},
ip9(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$aiA=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aQ2
x=7
return A.b(p==null?$.aQ2=B.hga():p,$async$aiA)
case 7:s=f
r=J.mz(s,"blobs","readwrite")
C.iE.GZ(J.my(r,"blobs"),d)
x=8
return A.b(J.oO(r),$async$aiA)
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
return A.i($async$aiA,w)},
fxc:function fxc(){},
ibD(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.brw(w,v))}return u},
hIi(d,e){var x,w={},v=A.aYR("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.fYg(w,v,e)
C.xf.pa(v,"change",new B.fYi(w,v,!1))
C.xf.pa(v,"cancel",new B.fYh(w))
$.eJ.mT()
v.click()
A.bP(C.ame,new B.fYf(w),y.H)},
fYg:function fYg(d,e,f){this.a=d
this.b=e
this.c=f},
fYi:function fYi(d,e,f){this.a=d
this.b=e
this.c=f},
fYh:function fYh(d){this.a=d},
fYf:function fYf(d){this.a=d},
E0(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$E0=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd3()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gV4()?3:4
break
case 3:x=5
return A.b(B.hCP(e,d,s,!0,!1,f,g,h,!1,i),$async$E0)
case 5:x=1
break
case 4:x=6
return A.b(B.S8(d,s,f,g,h,i),$async$E0)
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
return A.b(B.Js(s,d),$async$E0)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.fsu(s,d),$async$E0)
case 14:x=12
return A.b(r.hCP(q,p,o,n,m,l,k,j,a1,i),$async$E0)
case 12:x=8
break
case 10:x=15
return A.b(A.a8(e,!1).cf(A.ek(new B.fYv(s,i,d,f,g,h),!1,null,y.H)),$async$E0)
case 15:x=8
break
case 11:x=16
return A.b(A.a8(e,!1).cf(A.ek(new B.fYw(s,i,d,f,g,h),!1,null,y.H)),$async$E0)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$E0,w)},
S8(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$S8=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1G(e),$async$S8)
case 3:u=k
x=4
return A.b(B.arj(d,e,!1),$async$S8)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.Js(e,d),$async$S8)
case 7:if(k){v=D.adK
x=1
break}x=8
return A.b(B.Wt(e),$async$S8)
case 8:v=t?D.Xw:D.adL
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b1E(d,e)){v=D.adK
x=1
break}x=11
return A.b(B.Wt(e),$async$S8)
case 11:v=t?D.Xw:D.adL
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.haX(d,e)){v=D.adK
x=1
break}x=14
return A.b(B.Wt(e),$async$S8)
case 14:v=D.Xw
x=1
break
case 13:v=t?D.Xw:D.adL
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$S8,w)},
fsu(d,e){var x=0,w=A.j(y.y),v
var $async$fsu=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b1E(e,d)){v=!1
x=1
break}x=3
return A.b(B.b1G(d),$async$fsu)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fsu,w)},
hCP(d,e,f,g,h,i,j,k,l,m){return A.a8(d,!1).cf(A.ek(new B.fzM(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hx2(d,e,f,g,h,i,j){return new B.a_P(e,j,d,g,h,i,f,null)},
fBR(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fBR=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fBU(A.Q(d).ax.a===C.H,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fBR)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fBR,w)},
fCl(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fCl=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
r=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fCn(A.Q(d).ax.a===C.H,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fCl)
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
return A.i($async$fCl,w)},
hgm(d,e,f,g){var x=null,w=A.W(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aQ
return A.bC(x,new A.b7(4,A.p(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
fQ0(d,e){var x=0,w=A.j(y.H),v
var $async$fQ0=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Wt(e),$async$fQ0)
case 3:if(d.e==null){x=1
break}A.a8(d,!1).e9()
case 1:return A.h(v,w)}})
return A.i($async$fQ0,w)},
fYv:function fYv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fYw:function fYw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
adR:function adR(d,e){this.a=d
this.b=e},
fzM:function fzM(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_P:function a_P(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aBD:function aBD(){this.c=this.a=this.d=null},
deg:function deg(d,e){this.a=d
this.b=e},
ded:function ded(d){this.a=d},
def:function def(d){this.a=d},
dee:function dee(d){this.a=d},
dei:function dei(){},
deh:function deh(d){this.a=d},
aek:function aek(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEb:function aEb(d,e){this.a=d
this.b=e},
aHh:function aHh(d,e,f){this.a=d
this.b=e
this.c=f},
fBU:function fBU(d,e,f){this.a=d
this.b=e
this.c=f},
fBS:function fBS(d){this.a=d},
fBT:function fBT(d,e,f){this.a=d
this.b=e
this.c=f},
fCn:function fCn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fCm:function fCm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ceQ(d,e,f,g,h){return B.hYj(d,e,f,g,h)},
hYj(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$ceQ=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a2(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.ha(r.dV(d,new B.ceR(s,e,h,g,f,q),y.g),y.l),$async$ceQ)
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
return A.i($async$ceQ,w)},
b1B(d,e,f,g,h){return B.hYk(d,e,f,g,h)},
hYk(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1B=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.awE("GET",d)
o=A.bHc()
if(o==null)o=new A.I5(A.a([],y.W))
x=7
return A.b(o.fl(0,s).d4(0,C.H0),$async$b1B)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DI(),$async$b1B)
case 8:q=j
if(J.aa(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.Cw(q,h,o,e,f,"Received via QR")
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
return A.i($async$b1B,w)},
b1A(d){return B.hYh(d)},
hYh(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b1A=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uz(d,null).d4(0,C.qL),$async$b1A)
case 7:s=f
if(s.b!==200){v=null
x=1
break}p=s
r=C.S.aN(0,A.m1(A.lZ(p.e)).cF(0,p.w),null)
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
return A.i($async$b1A,w)},
ceP(d){return B.hYi(d)},
hYi(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$ceP=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uz(d,null).d4(0,C.qO),$async$ceP)
case 7:s=f
if(s.b!==200){v=null
x=1
break}q=s
q=A.m1(A.lZ(q.e)).cF(0,q.w)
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
return A.i($async$ceP,w)},
ceR:function ceR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
jN:function jN(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Jq(d){var x=C.a.i(d),w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aF(x.toUpperCase(),w,"")
x=A.ag("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
hYp(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.Y(t,u))return B.Jq(C.a.aZ(t,u.length))}return null},
hYq(d){var x=B.Jq(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
hYl(){var x,w=$.o8(),v=J.eI(5,y.S)
for(x=0;x<5;++x)v[x]=w.aL(10)
return C.d.i4(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(24)]},
a8w(d){return B.hYm(d)},
hYm(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a8w=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fr(d,null,!1,C.bP),$async$a8w)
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
return A.i($async$a8w,w)},
a8x(d,e){return B.hYn(d,e)},
hYn(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a8x=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.iP(d,e,!1,!1,C.d3,null),$async$a8x)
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
return A.i($async$a8x,w)},
Cv(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Cv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$Cv)
case 3:u=f
t=C.a.i(i)
s=A.aZ(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.Jq(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a8y(r),$async$Cv)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a8w("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$Cv)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.Jq(J.l(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aC("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$Cv)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.hYl()
x=14
return A.b(B.a8y(m),$async$Cv)
case 14:if(f!=null){x=12
break}l=new A.Y(Date.now(),0,!1).ac().al()
x=15
return A.b(B.a8x("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cv)
case 15:k=f
x=16
return A.b(B.a8x("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cv)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aC("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$Cv)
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
return A.i($async$Cv,w)},
a8y(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a8y=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.Jq(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a8w("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a8y)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.l(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8y,w)},
a8z(d,e,f,g){return B.hYr(d,e,f,g)},
hYr(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a8z=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a2(d)
if(g.gar(d)){v=!1
x=1
break}r=B.Jq(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a8y(r),$async$a8z)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cL(d,0,new B.ceX())>1048576||g.aS(d,new B.ceY())){v=B.Fz(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a8K("myCode",d,a0),$async$a8z)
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
v=B.Fz(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b1J(u,g.gI(d),a0),$async$a8z)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.o8().aL(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dV(d,new B.ceZ(),i)
h=A.A(h,h.$ti.k("ak.E"))
x=6
return A.b(B.b1C(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],i,y.z),q),$async$a8z)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8z,w)},
Fz(d,e,f,g,h){return B.hYo(d,e,f,g,h)},
hYo(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Fz=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$Fz)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cL(a6)
k=l.cL(a6,0,new B.ceT())
if(k>524288e3){a7.$1("Too large to send by code ("+C.h.R(k/1048576)+" MB). The limit is 500 MB \u2014 send fewer or smaller files, or use a direct/nearby transfer.")
v=!1
x=1
break}j=Date.now()
i=$.o8().aL(9999)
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
a2=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
a3=C.a.i(A.aF(a1,a2,"_"))
a1=a3.length===0?"file":a3
p="my-code-inbox/"+a0+"/"+g+"/"+a1
o=0
a1=B.Ju(a9,q)
a0=new A.Lj(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$Fz)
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
a4=A.nO(null,null,e,e)
a4.u(0,a1.b)
x=12
return A.b(new A.ac3(a1.a,a4,"media",a1.d,a2).AK(m,n,new A.ER(!0,q.c)),$async$Fz)
case 12:J.bT(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a5(0),$async$Fz)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aSO(r),$async$Fz)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dV(a6,new B.ceU(),e)
a1=A.A(a1,a1.$ti.k("ak.E"))
x=19
return A.b(B.b1C(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],e,d),a8),$async$Fz)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aSO(r),$async$Fz)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Fz,w)},
b1C(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b1C=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a8w(t),$async$b1C)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b8(r,new B.ceS(),y.P)
r=A.A(r,r.$ti.k("ak.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a8x(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1C,w)},
OA(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$OA=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a8w("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$OA)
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
return A.b(B.b1D(k,a0),$async$OA)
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
return A.b(B.b1I(h),$async$OA)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.WA(g,a0),$async$OA)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.aa(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("K.E")
e=A.A(new A.X(r,new B.ceV(),q),n)
d=A.A(new A.X(r,new B.ceW(),q),n)
q=A.A(e,y.P)
C.d.u(q,A.cF(d,0,A.dv(50,"count",y.S),A.U(d).c))
x=11
return A.b(B.a8x("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$OA)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$OA,w)},
b1D(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b1D=A.e(function(f,g){if(f===1)return A.f(g,w)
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
break}i=B.itr(k,j)
C.d.u(s,i)
x=5
return A.b(B.DZ(l,m,"Received via My Code",t,e,i),$async$b1D)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aSO(s),$async$b1D)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1D,w)},
ceX:function ceX(){},
ceY:function ceY(){},
ceZ:function ceZ(){},
ceT:function ceT(){},
ceU:function ceU(){},
ceS:function ceS(){},
ceV:function ceV(){},
ceW:function ceW(){},
fYs(d,e){var x=0,w=A.j(y.H)
var $async$fYs=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a8(d,!1).cf(A.ek(new B.fYt(e),!1,null,y.H)),$async$fYs)
case 2:return A.h(null,w)}})
return A.i($async$fYs,w)},
bGI(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bGI=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ca(e)){v=!1
x=1
break}x=3
return A.b(A.a8(d,!1).cf(A.ek(new B.fYu(g,e,f),!1,null,y.y)),$async$bGI)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bGI,w)},
fYt:function fYt(d){this.a=d},
fYu:function fYu(d,e,f){this.a=d
this.b=e
this.c=f},
Wq:function Wq(d,e){this.c=d
this.a=e},
aFw:function aFw(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
dXX:function dXX(d,e){this.a=d
this.b=e},
Wu:function Wu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFz:function aFz(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
dZ5:function dZ5(d){this.a=d},
dZ6:function dZ6(d){this.a=d},
dZ7:function dZ7(d){this.a=d},
dZ4:function dZ4(d,e){this.a=d
this.b=e},
dZ8:function dZ8(d){this.a=d},
dZ9:function dZ9(d){this.a=d},
dZa:function dZa(d,e){this.a=d
this.b=e},
dZb:function dZb(d,e){this.a=d
this.b=e},
dZc:function dZc(d,e){this.a=d
this.b=e},
dZd:function dZd(d){this.a=d},
dZg:function dZg(){},
dZe:function dZe(d){this.a=d},
dZf:function dZf(d,e){this.a=d
this.b=e},
blH:function blH(){},
Wr:function Wr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFx:function aFx(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
dXY:function dXY(d){this.a=d},
dXZ:function dXZ(d){this.a=d},
haY(d){var x=d.ii
if(x>=0)return C.n.M(x)
return 10},
hYt(d){var x=d.l9
if(x>=0)return x
return 4.99},
hYs(d){var x=d.lU,w=y.N
w=x.j5(x,new B.cf0(),w,w)
return w},
hs7(d){var x=d.kJ,w=y.N
w=x.j5(x,new B.cf1(),w,w)
return w},
b1G(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b1G=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b1G)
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
return A.i($async$b1G,w)},
a8B(d,e){var x=0,w=A.j(y.H),v,u
var $async$a8B=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a8B)
case 4:x=3
return A.b(g.aC("String","ngmy_doc_share_path_"+u,e),$async$a8B)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a8B,w)},
Wt(d){var x=0,w=A.j(y.H),v,u
var $async$Wt=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$Wt)
case 4:x=3
return A.b(f.U(0,"ngmy_doc_share_path_"+u),$async$Wt)
case 3:case 1:return A.h(v,w)}})
return A.i($async$Wt,w)},
haX(d,e){var x,w,v
if(B.hYt(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.hYs(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bm(w)
return v!=null&&v.ca(new A.Y(Date.now(),0,!1))},
b1E(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.hs7(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bm(x)
return w!=null&&w.ca(new A.Y(Date.now(),0,!1))},
hs8(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a4(B.hs7(d),x,x)
x=w.h(0,t)
v=A.bm(x==null?"":x)
u=v!=null&&v.ca(new A.Y(Date.now(),0,!1))?v:new A.Y(Date.now(),0,!1)
w.n(0,t,u.bO(A.dE(f,0,0,0,0,0).a).ac().al())
d.kJ=w},
ark(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$ark=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$ark)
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
return A.i($async$ark,w)},
arl(d){var x=0,w=A.j(y.H),v,u,t
var $async$arl=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.ark(d),$async$arl)
case 3:u=f
x=5
return A.b(A.aB(),$async$arl)
case 5:x=4
return A.b(f.aC("Int","ngmy_doc_share_usage_"+t,u+1),$async$arl)
case 4:case 1:return A.h(v,w)}})
return A.i($async$arl,w)},
arj(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$arj=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.haY(d)
if(u<=0){v=!1
x=1
break}if(B.haX(d,e)){v=!1
x=1
break}x=3
return A.b(B.ark(e),$async$arj)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arj,w)},
b1F(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b1F=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Js(e,d),$async$b1F)
case 3:if(g){v=-1
x=1
break}u=B.haY(d)
if(u<=0){v=-1
x=1
break}if(B.haX(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.ark(e),$async$b1F)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1F,w)},
cf3(d,e,f){var x=0,w=A.j(y.y),v
var $async$cf3=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.Js(e,d),$async$cf3)
case 3:if(h){v=!1
x=1
break}v=B.arj(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cf3,w)},
cf2(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cf2=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd3()
x=3
return A.b(B.cf3(d,u,i.gV4()),$async$cf2)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cf2,w)},
a8A(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a8A=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd3()
if(i.gV4()){v=!0
x=1
break}if(B.b1E(d,u)){v=!0
x=1
break}x=5
return A.b(A.lT(u,C.UR),$async$a8A)
case 5:x=k?3:4
break
case 3:B.hs8(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a8A)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lt(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.UR,"Doc Share for Organizations"),$async$a8A)
case 7:if(!k){v=!1
x=1
break}B.hs8(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a8A)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8A,w)},
cf0:function cf0(){},
cf1:function cf1(){},
fZr(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$fZr=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$fZr)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fov.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i_([r],e.c))
s.toString
$.fov.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fZr,w)},
ivU(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fov.bq($.fov,new B.fZt(d))},
fZt:function fZt(d){this.a=d},
fqe(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$fqe=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
r=A.aF(e,s,"_")
s=(self.URL||self.webkitURL).createObjectURL(A.i_([d],f))
s.toString
u=A.nh(s)
u.download=r
t=u.style
t.display="none"
t=document.body
if(t!=null)t.appendChild(u).toString
u.click()
x=3
return A.b(A.bP(C.jW,null,y.H),$async$fqe)
case 3:C.Bu.fv(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eJ.mT()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fqe,w)},
ahv(d,e,f){var x=0,w=A.j(y.H),v
var $async$ahv=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fpd.n(0,d,new B.ady(A.bA(e,!0,v)))
x=3
return A.b(A.aB(),$async$ahv)
case 3:x=2
return A.b(h.aC("String",d+"_manifest",C.S.au(A.J(["parts",e,"size",f],v,y.C),null)),$async$ahv)
case 2:return A.h(null,w)}})
return A.i($async$ahv,w)},
ahq(d){return B.idG(d)},
idG(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ahq=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fpd.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$ahq)
case 3:u=j.aZ(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.S.aN(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ca(s)){v=null
x=1
break}o=J.b8(s,new B.fua(),y.N)
n=A.A(o,o.$ti.k("ak.E"))
r=n
o=A.aT(J.t(t,"size"))
m=o==null?null:C.h.M(o)
q=m==null?0:m
p=new B.ady(r)
$.fpd.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$ahq,w)},
S_(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$S_=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.c8(e))
$.Hd.n(0,d,u)
x=3
return A.b(B.Sv(d,u),$async$S_)
case 3:t=g
if(!t)$.am.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$S_,w)},
aQp(d){return B.idE(d)},
idE(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQp=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.Hd.h(0,d)
if(n!=null&&!C.aH.gar(n)){v=n
x=1
break}x=3
return A.b(B.Su(d),$async$aQp)
case 3:p=f
if(p!=null&&!C.aH.gar(p)){$.Hd.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aQp)
case 4:s=f
r=A.aZ(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cN.aM(r)
x=!J.ca(q)?9:10
break
case 9:B.S_(d,q)
x=11
return A.b(J.fH(s,d),$async$aQp)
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
return A.i($async$aQp,w)},
i9p(d){if(d==null)return A.fy(null,y.K)
if(y.J.b(d))return A.fy(new Uint8Array(A.c8(J.eA(d,0,null))),y.K)
if(y.D.b(d))return A.fy(new Uint8Array(A.c8(d)),y.K)
if(y.Q.b(d))return A.fy(new Uint8Array(A.c8(A.vP(d,0,null))),y.K)
if(y.I.b(d))return A.fy(new Uint8Array(A.c8(d)),y.K)
return A.fy(null,y.K)},
a3l(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a3l=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bn($.bF,y.cf)
t=new A.c5(u,y.aW)
s=y.aK
A.fF(r,"loadend",new B.fA_(r,t),!1,s)
A.fF(r,"error",new B.fA0(t),!1,s)
r.readAsArrayBuffer(d)
v=u.i6(0,C.ON,new B.fA1())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a3l,w)},
aQI(d,e,f){return B.ig_(d,e,f)},
ig_(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aQI=A.e(function(g,a0){if(g===1){t.push(a0)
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
return A.b(B.a3l(i),$async$aQI)
case 10:p=a0
if(p==null||p.length===0){$.am.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.aa(j)
x=11
return A.b(B.Sv(o,p),$async$aQI)
case 11:n=a0
if(!n){$.am.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bT(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.aa(j)===0){x=1
break}x=12
return A.b(B.ahv(k,j,s),$async$aQI)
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
return A.i($async$aQI,w)},
aQH(d,e,f){return B.ifZ(d,e,f)},
ifZ(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQH=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aQI(d,e,f),$async$aQH)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a3l(f),$async$aQH)
case 10:r=h
if(r==null||r.length===0){$.am.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.Hd.n(0,s,r)
$.Sh.n(0,s,r)
x=11
return A.b(B.S_(s,r),$async$aQH)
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
return A.i($async$aQH,w)},
Cw(d,e,f,g,h,i){return B.hYC(d,e,f,g,h,i)},
hYC(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Cw=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.d6.aL(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jN(p,q,o,n,new A.Y(Date.now(),0,!1).ac().al(),a0,f,B.b1M(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.S_(s,d),$async$Cw)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$Cw)
case 10:r=a2
x=11
return A.b(r.aC("String",s,C.cO.gcl().aM(d)),$async$Cw)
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
return A.b(B.Bm(e),$async$Cw)
case 12:j=a2
J.bT(j,m)
x=13
return A.b(B.Hn(e,j),$async$Cw)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Cw,w)},
Wv(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Wv=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.Bm(d),$async$Wv)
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
k=B.hsa(n,null,l)
l=o.size
l.toString
j=new A.Y(Date.now(),0,!1).ac().al()
i=new B.jN(m,n,k,l,j,"From folder",null,B.b1M(),null)
$.ahU.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a3l(o),$async$Wv)
case 7:g=a1
x=g!=null&&!C.aH.gar(g)?8:10
break
case 8:$.Hd.n(0,h,g)
$.Sh.n(0,h,g)
B.S_(h,g)
x=9
break
case 10:x=11
return A.b(B.aQH(d,m,o),$async$Wv)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.H)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.Hn(d,t),$async$Wv)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wv,w)},
hb1(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hb1=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.hsa(r,C.d.gak(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.Jt(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aH.gar(s)){v=B.Cw(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hb1,w)},
Jt(d,e,f,g,h,i){return B.hYB(d,e,f,g,h,i)},
hYB(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Jt=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.d6.aL(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.Lj(A.dv(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$Jt)
case 8:if(!a6){x=7
break}m=j.gN(0)
if(J.ca(m)){x=6
break}J.fs(n,m)
o+=J.aa(m)
case 9:if(!(J.aa(n)>=1048576)){x=10
break}l=new Uint8Array(A.c8(J.T6(n,0,1048576)))
h=n
h.$flags&1&&A.aj(h,18)
A.ks(0,1048576,J.aa(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.Sv(k,l),$async$Jt)
case 11:J.bT(q,k);++p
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
return A.b(j.a5(0),$async$Jt)
case 12:x=s.pop()
break
case 5:x=J.aa(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.Sv(k,new Uint8Array(A.c8(n))),$async$Jt)
case 15:J.bT(q,k)
case 14:if(J.aa(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.ahv(r,q,g),$async$Jt)
case 16:f=new B.jN(i,a1,a0,g,new A.Y(Date.now(),0,!1).ac().al(),a2,null,B.b1M(),null)
x=17
return A.b(B.Bm(d),$async$Jt)
case 17:e=a6
J.bT(e,f)
x=18
return A.b(B.Hn(d,e),$async$Jt)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Jt,w)},
Wx(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Wx=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.ahU.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a3l(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.ahq(s),$async$Wx)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.Su(u[o]),$async$Wx)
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
v=A.vP(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.H)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.Sh.h(0,s)
if(i==null)i=$.Hd.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.t7(d,e),$async$Wx)
case 12:i=a0
if(i!=null&&!C.aH.gar(i))$.Sh.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.vP(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wx,w)},
hsa(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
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
t7(d,e){return B.hYD(d,e)},
hYD(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$t7=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.Sh.h(0,f)
if(e==null)e=$.Hd.h(0,f)
if(e!=null&&!C.aH.gar(e)){v=e
x=1
break}s=$.ahU.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a3l(s),$async$t7)
case 9:r=a3
if(r!=null&&!C.aH.gar(r)){$.Hd.n(0,f,r)
$.Sh.n(0,f,r)
B.S_(f,r)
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
return A.b(B.ahq(f),$async$t7)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.adu(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.Su(g[l]),$async$t7)
case 16:k=a3
if(k!=null&&!C.aH.gar(k))n.K(0,k)
case 14:g.length===m||(0,A.H)(g),++l
x=13
break
case 15:r=n.a84()
if(!C.aH.gar(r)){$.Hd.n(0,f,r)
$.Sh.n(0,f,r)
v=r
x=1
break}$.am.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aQp(f),$async$t7)
case 17:j=a3
if(j!=null&&!C.aH.gar(j)){$.Sh.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.Wx(a0,a1,0,g),$async$t7)
case 20:i=a3
if(i!=null&&!C.aH.gar(i)){h=new Uint8Array(A.c8(i))
$.Hd.n(0,f,h)
$.Sh.n(0,f,h)
B.S_(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$t7,w)},
hYG(d){var x,w,v=$.ahU.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
hYH(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i_([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
hYE(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
arr(d,e,f,g,h){return B.hYF(d,e,f,g,h)},
hYF(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$arr=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.ahU.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a3l(s),$async$arr)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.t7(g,e),$async$arr)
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
return A.b(n.jj(d).AK(h,r,new A.ER(!0,e.c)),$async$arr)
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
return A.i($async$arr,w)},
hsc(d,e,f,g,h){var x,w,v,u,t=$.hsb
$.hsb=t+1
x=Date.now()
w=""+1000*x+"_"+C.d6.aL(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.cfe.n(0,t,new B.byy(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.adu(u)))
return t},
hb2(d){var x=0,w=A.j(y.H)
var $async$hb2=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hb2,w)},
Ju(d,e){var $async$Ju=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.ahU.h(0,h)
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
return A.qJ(B.Wx(d,e,p,o<q?o:q),$async$Ju,w)
case 8:n=a1
x=n!=null&&!C.aH.gar(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qJ(A.GN(n),$async$Ju,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qJ(B.ahq("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$Ju,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qJ(B.Su(h[l]),$async$Ju,w)
case 18:k=a1
x=k!=null&&!C.aH.gar(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qJ(A.GN(k),$async$Ju,w)
case 21:case 20:case 16:h.length===r||(0,A.H)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qJ(B.t7(d,e),$async$Ju,w)
case 22:j=a1
x=j!=null&&!C.aH.gar(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qJ(A.GN(A.vP(j,p,o<i?o:i)),$async$Ju,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qJ(null,0,w)
case 2:return A.qJ(t.at(-1),1,w)}})
var x=0,w=A.hBs($async$Ju,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hDE(w)},
b1O(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b1O=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.cfe.h(0,d)
if(t==null||J.ca(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a6m(),$async$b1O)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1O,w)},
Ww(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$Ww=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfe.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a6m(),$async$Ww)
case 3:u=r.w
if(u.length===0||r.z<=0){$.am.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.ahv(r.c,u,r.z),$async$Ww)
case 4:t=new B.jN(r.b,r.d,r.e,r.z,new A.Y(Date.now(),0,!1).ac().al(),r.f,r.r,B.b1M(),null)
u=r.a
x=5
return A.b(B.Bm(u),$async$Ww)
case 5:s=f
J.bT(s,t)
x=6
return A.b(B.Hn(u,s),$async$Ww)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Ww,w)},
a8H(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a8H=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfe.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.aiA(u[s]),$async$a8H)
case 6:case 4:u.length===t||(0,A.H)(u),++s
x=3
break
case 5:r.x.a6(0)
case 1:return A.h(v,w)}})
return A.i($async$a8H,w)},
cfg(d,e,f){var x=0,w=A.j(y.H)
var $async$cfg=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDD(d,e,f),$async$cfg)
case 2:return A.h(null,w)}})
return A.i($async$cfg,w)},
cfh(d,e,f){var x=0,w=A.j(y.H)
var $async$cfh=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDE(d,e,f),$async$cfh)
case 2:return A.h(null,w)}})
return A.i($async$cfh,w)},
FA(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FA=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Bm(d),$async$FA)
case 2:p=g
J.mS(p,new B.cff(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.Hd.U(0,v)
$.ahU.U(0,e)
x=3
return A.b(B.ahq(v),$async$FA)
case 3:u=g
$.fpd.U(0,v)
x=4
return A.b(A.aB(),$async$FA)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FA)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FA)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.aiA(s[q]),$async$FA)
case 12:case 10:s.length===r||(0,A.H)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.aiA(v),$async$FA)
case 13:x=14
return A.b(B.Hn(d,p),$async$FA)
case 14:return A.h(null,w)}})
return A.i($async$FA,w)},
b1N(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b1N=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.t7(d,e),$async$b1N)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.ag("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.fqe(t,A.aF(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1N,w)},
Bm(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$Bm=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$Bm)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.aZ(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.S.aN(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b8(u,new B.fA2(),y.U)
r=A.A(r,r.$ti.k("ak.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$Bm,w)},
Hn(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$Hn=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$Hn)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b8(e,new B.fEq(),y.P)
t=A.A(t,t.$ti.k("ak.E"))
x=3
return A.b(v.aC("String","ngmy_doc_share_index_v1_"+u,C.S.au(t,null)),$async$Hn)
case 3:return A.h(null,w)}})
return A.i($async$Hn,w)},
bDD(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDD=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bm(d),$async$bDD)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fye(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aGy(f))
x=4
return A.b(B.Hn(d,u),$async$bDD)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDD,w)},
bDE(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDE=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bm(d),$async$bDE)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fyf(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cON(f))
x=4
return A.b(B.Hn(d,u),$async$bDE)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDE,w)},
ady:function ady(d){this.a=d},
fua:function fua(){},
fA_:function fA_(d,e){this.a=d
this.b=e},
fA0:function fA0(d){this.a=d},
fA1:function fA1(){},
cff:function cff(d){this.a=d},
byy:function byy(d,e,f,g,h,i,j,k,l){var _=this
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
fA2:function fA2(){},
fEq:function fEq(){},
fye:function fye(d){this.a=d},
fyf:function fyf(d){this.a=d},
a8I(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a8I=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aS(d,new B.cfk())?3:4
break
case 3:x=5
return A.b(B.b1P(d,e),$async$a8I)
case 5:u=g
if(u!=null){t=u.c
B.OC(d,u.b,e,t)}v=u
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
return A.b(B.b1K(s),$async$a8I)
case 10:case 9:if(g){v=new A.Rk(1,D.Uw,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.Wy(d,e),$async$a8I)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.WD(!0,!0,d,e),$async$a8I)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.OC(d,D.Ay,e,t)
v=new A.Rk(p,D.Ay,t)
x=1
break}v=B.cfj(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8I,w)},
Wy(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$Wy=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a8K(null,d,e),$async$Wy)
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
return A.b(B.b1J(p,d.length,e),$async$Wy)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cfh(e,C.d.gH(d).a,r.b),$async$Wy)
case 7:case 6:q=r.a
x=8
return A.b(B.OC(d,D.Uw,e,q),$async$Wy)
case 8:v=new A.Rk(d.length,D.Uw,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wy,w)},
Wz(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$Wz=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.Y(d.c,"video/")||d.n_(D.n1)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a8J(d,e),$async$Wz)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.cfc(s,d,e,t),$async$Wz)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b1K(t),$async$Wz)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.t7(e,d),$async$Wz)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.Wy(A.a([d],y.r),e),$async$Wz)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wz,w)},
WB(){var x=0,w=A.j(y.H)
var $async$WB=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.haW(),$async$WB)
case 2:x=3
return A.b(B.aT9(),$async$WB)
case 3:return A.h(null,w)}})
return A.i($async$WB,w)},
a8J(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a8J=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b1M()
x=3
return A.b(B.cfg(e,d.a,u),$async$a8J)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8J,w)},
OC(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$OC=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.Uw&&C.a.Y(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aZ(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a8J(p,f),$async$OC)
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
return A.b(B.cfb(o,p,u,f),$async$OC)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.cfc(o,p,f,t),$async$OC)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.cfa(o,u,p,f),$async$OC)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.H)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$OC,w)},
b1P(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b1P=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cfi(e,d),$async$b1P)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.WD(!1,!0,d,e),$async$b1P)
case 4:u=g
if(u!=null){t=u.b
v=new A.Rk(u.a,D.Ay,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1P,w)},
cfi(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cfi=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.Wx(d,s,0,1),$async$cfi)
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
return A.i($async$cfi,w)},
cfj(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$cfj=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a8K(null,d,e),$async$cfj)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.hs9(u)
if(t.length>800){v=null
x=1
break}v=new A.Rk(d.length,D.e1u,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfj,w)},
ars(d,e,f){return B.hYK(d,e,f)},
hYK(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$ars=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.dw(g,"\ufeff"))g=J.oa(g,1)
x=B.hb0(g)?3:4
break
case 3:x=5
return A.b(B.cfd(g),$async$ars)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.dw(g,"NGMYDOCSYNC4|")){s=C.a.i(J.oa(g,13))
try{k=B.FB(d,a0,s)
v=k
x=1
break}catch(a1){r=A.ac(a1)
$.am.$1("[doc share video cloud import] "+A.v(r))
v=null
x=1
break}}x=J.dw(g,"NGMYDOCSYNC1|")?6:7
break
case 6:q=C.a.i(J.oa(g,13))
u=9
x=12
return A.b(B.b1I(q),$async$ars)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WA(p,a0)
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
case 11:case 7:if(J.dw(g,"NGMYDOCSYNC0|"))try{n=B.hb_(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WA(n,a0)
v=k
x=1
break}catch(a1){m=A.ac(a1)
$.am.$1("[doc share inline qr] "+A.v(m))
v=null
x=1
break}if(J.dw(g,"N2|")){v=B.Jv(C.a.i(J.oa(g,3)),d,a0)
x=1
break}if(J.dw(g,"NGMYDOCSYNC2|")){v=B.Jv(C.a.i(J.oa(g,13)),d,a0)
x=1
break}i=A.ag("https?://\\S+",!0,!1,!1,!1).cE(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c9(k,"/"))h=C.a.av(k,0,k.length-1)
else h=k
v=B.Jv(h,d,a0)
x=1
break}if(J.er(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.WA(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ars,w)},
Jv(d,e,f){return B.hYI(d,e,f)},
hYI(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Jv=A.e(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:g=C.a.i(a0)
f=A.ag("/+$",!0,!1,!1,!1)
e=A.aF(g,f,"")
if(C.a.Y(e,"N2|"))e=C.a.i(C.a.aZ(e,3))
if(C.a.Y(e,"NGMYDOCSYNC2|"))e=C.a.i(C.a.aZ(e,13))
if(!C.a.Y(e,"http://")&&!C.a.Y(e,"https://"))e="http://"+e
if(C.a.c9(e,"manifest.json")){g=C.a.av(e,0,e.length-13)
f=A.ag("/+$",!0,!1,!1,!1)
j=A.aF(g,f,"")}else j=e
s=j
r=A.cI(A.v(s)+"/manifest.json",0,null)
q=A.cI(A.v(s)+"/bundle.json",0,null)
u=4
x=7
return A.b(B.b1A(r),$async$Jv)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b1A(A.cI(s,0,null)),$async$Jv)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ca(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.l(g==null?"":g)
x=11
return A.b(B.ceQ(o,r,a1,n,a2),$async$Jv)
case 11:m=a4
x=J.ca(m)?12:13
break
case 12:x=14
return A.b(B.ceP(q),$async$Jv)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.WA(l,a2),$async$Jv)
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
return A.i($async$Jv,w)},
a8K(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a8K=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aJ(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gN(u)
x=5
return A.b(B.t7(f,r),$async$a8K)
case 5:q=h
if(q==null||q.length===0){x=3
break}p.push(A.J(["name",r.b,"mime",r.c,"sizeBytes",r.d,"data",C.cO.gcl().aM(q)],t,s))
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
return A.i($async$a8K,w)},
WA(d,e){return B.hYJ(d,e)},
hYJ(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$WA=A.e(function(a4,a5){if(a4===1){t.push(a5)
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
return A.b(B.Cw(i,a3,d,k,l,o),$async$WA)
case 9:h=a5
if(h!=null)J.bT(n,h)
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
return A.i($async$WA,w)},
OB:function OB(d,e){this.a=d
this.b=e},
cfk:function cfk(){},
a2W(d){var x=A.Q(d).ax.a===C.H,w=x?D.ajs:D.agZ,v=x?D.ald:C.c,u=x?C.aQ:C.a_,t=x?C.bQ:C.ao,s=x?D.air:C.bo
return new A.aIy([w,s,v,u,t,x?C.fp:C.bV])},
hJ8(d,e){var x=e?C.w.j(0.72):C.b9
return A.cp(null,x,!0,null,new B.h2P(e),d,null,!0,!0,y.N)},
cf_(d,e,f,g,h,i,j,k,l){return new B.Ws(e,l,d,f,k,j,g,h,i,null)},
a_R(d,e,f,g,h,i,j){return new B.bgd(g,h,j,e,i,d,f,null)},
h2P:function h2P(d){this.a=d},
a_O:function a_O(d,e){this.c=d
this.a=e},
aBC:function aBC(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
dec:function dec(d){this.a=d},
dea:function dea(d){this.a=d},
deb:function deb(d){this.a=d},
by9:function by9(){},
Ws:function Ws(d,e,f,g,h,i,j,k,l,m){var _=this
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
aFy:function aFy(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
dZ3:function dZ3(d){this.a=d},
dYr:function dYr(d,e){this.a=d
this.b=e},
dYs:function dYs(d,e){this.a=d
this.b=e},
dY0:function dY0(d,e,f){this.a=d
this.b=e
this.c=f},
dY_:function dY_(d){this.a=d},
dY1:function dY1(d,e){this.a=d
this.b=e},
dY6:function dY6(d,e,f){this.a=d
this.b=e
this.c=f},
dY5:function dY5(d){this.a=d},
dYS:function dYS(d,e){this.a=d
this.b=e},
dYT:function dYT(d){this.a=d},
dYo:function dYo(d,e,f){this.a=d
this.b=e
this.c=f},
dYl:function dYl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dY4:function dY4(d){this.a=d},
dYw:function dYw(d){this.a=d},
dYv:function dYv(){},
dYa:function dYa(d){this.a=d},
dYP:function dYP(d,e){this.a=d
this.b=e},
dYQ:function dYQ(d,e){this.a=d
this.b=e},
dYR:function dYR(d,e){this.a=d
this.b=e},
dYm:function dYm(d,e){this.a=d
this.b=e},
dYn:function dYn(d,e){this.a=d
this.b=e},
dYI:function dYI(d,e){this.a=d
this.b=e},
dYE:function dYE(d){this.a=d},
dYD:function dYD(d){this.a=d},
dYF:function dYF(){},
dYG:function dYG(){},
dYH:function dYH(d,e){this.a=d
this.b=e},
dYJ:function dYJ(){},
dYK:function dYK(d){this.a=d},
dYC:function dYC(d,e){this.a=d
this.b=e},
dYx:function dYx(d){this.a=d},
dYy:function dYy(d){this.a=d},
dYz:function dYz(d){this.a=d},
dYA:function dYA(d){this.a=d},
dYB:function dYB(d){this.a=d},
dY7:function dY7(){},
dY8:function dY8(d){this.a=d},
dY9:function dY9(d,e){this.a=d
this.b=e},
dY3:function dY3(d,e){this.a=d
this.b=e},
dY2:function dY2(d,e,f){this.a=d
this.b=e
this.c=f},
dYp:function dYp(d){this.a=d},
dYq:function dYq(d,e,f){this.a=d
this.b=e
this.c=f},
dYj:function dYj(d,e){this.a=d
this.b=e},
dYf:function dYf(d){this.a=d},
dYc:function dYc(d,e,f){this.a=d
this.b=e
this.c=f},
dYg:function dYg(d){this.a=d},
dYh:function dYh(d){this.a=d},
dYi:function dYi(){},
dYk:function dYk(d,e){this.a=d
this.b=e},
dYd:function dYd(d){this.a=d},
dYb:function dYb(d,e,f){this.a=d
this.b=e
this.c=f},
dYe:function dYe(){},
dYu:function dYu(d){this.a=d},
dYt:function dYt(d,e){this.a=d
this.b=e},
dYO:function dYO(d,e){this.a=d
this.b=e},
dYL:function dYL(d){this.a=d},
dYM:function dYM(d,e){this.a=d
this.b=e},
dYN:function dYN(d){this.a=d},
dZ0:function dZ0(d){this.a=d},
dYZ:function dYZ(d){this.a=d},
dZ_:function dZ_(d){this.a=d},
dZ1:function dZ1(){},
dZ2:function dZ2(d,e){this.a=d
this.b=e},
dYV:function dYV(d,e){this.a=d
this.b=e},
dYW:function dYW(d,e,f){this.a=d
this.b=e
this.c=f},
dYU:function dYU(d,e,f){this.a=d
this.b=e
this.c=f},
dYX:function dYX(d,e){this.a=d
this.b=e},
dYY:function dYY(d,e){this.a=d
this.b=e},
aBz:function aBz(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgc:function bgc(d,e,f){this.c=d
this.d=e
this.a=f},
de8:function de8(){},
de9:function de9(){},
adS:function adS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dew:function dew(){},
dev:function dev(d){this.a=d},
a_Q:function a_Q(d,e,f){this.c=d
this.d=e
this.a=f},
aBE:function aBE(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
des:function des(d){this.a=d},
det:function det(d,e,f){this.a=d
this.b=e
this.c=f},
deu:function deu(d,e){this.a=d
this.b=e},
deq:function deq(d,e){this.a=d
this.b=e},
deo:function deo(d){this.a=d},
dem:function dem(d){this.a=d},
dej:function dej(d){this.a=d},
dep:function dep(d){this.a=d},
del:function del(d){this.a=d},
der:function der(d){this.a=d},
den:function den(d){this.a=d},
dek:function dek(d){this.a=d},
a_N:function a_N(d,e,f){this.c=d
this.d=e
this.a=f},
aBB:function aBB(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
de5:function de5(d){this.a=d},
de4:function de4(d,e){this.a=d
this.b=e},
de6:function de6(d){this.a=d},
de3:function de3(d,e){this.a=d
this.b=e},
de7:function de7(d){this.a=d},
de2:function de2(d,e){this.a=d
this.b=e},
ddZ:function ddZ(d){this.a=d},
de_:function de_(d){this.a=d},
de0:function de0(d,e){this.a=d
this.b=e},
de1:function de1(d){this.a=d},
QT:function QT(d,e,f){this.c=d
this.d=e
this.a=f},
aBH:function aBH(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
deJ:function deJ(d){this.a=d},
deK:function deK(d){this.a=d},
deL:function deL(d){this.a=d},
deM:function deM(d){this.a=d},
deN:function deN(d,e){this.a=d
this.b=e},
deO:function deO(d){this.a=d},
deQ:function deQ(d){this.a=d},
deP:function deP(d){this.a=d},
a_S:function a_S(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aBF:function aBF(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
deF:function deF(d,e){this.a=d
this.b=e},
deG:function deG(d,e){this.a=d
this.b=e},
dex:function dex(d,e,f){this.a=d
this.b=e
this.c=f},
dey:function dey(d){this.a=d},
dez:function dez(){},
deE:function deE(){},
deA:function deA(d,e){this.a=d
this.b=e},
deB:function deB(d,e){this.a=d
this.b=e},
deC:function deC(d,e){this.a=d
this.b=e},
deD:function deD(d,e){this.a=d
this.b=e},
adQ:function adQ(d,e){this.c=d
this.a=e},
ddY:function ddY(d){this.a=d},
a_M:function a_M(d){this.a=d},
aBA:function aBA(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a_T:function a_T(d,e){this.c=d
this.a=e},
aBG:function aBG(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
deI:function deI(d){this.a=d},
deH:function deH(d){this.a=d},
bgd:function bgd(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
hYL(){var x,w=$.o8(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"VT"+C.d.i4(v)},
OD(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$OD=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$OD)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_video_relay_v1",null,!1,C.bP),$async$OD)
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
return A.i($async$OD,w)},
a8L(d){return B.hYM(d)},
hYM(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a8L=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8L)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iP("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d3,null),$async$a8L)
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
return A.i($async$a8L,w)},
WC(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$WC=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OD(),$async$WC)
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
return A.b(B.a8L(s),$async$WC)
case 4:case 1:return A.h(v,w)}})
return A.i($async$WC,w)},
WD(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$WD=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.cg(),$async$WD)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bA(f,!0,y.U)
else{t=A.U(f).k("X<1>")
u=A.A(new A.X(f,new B.cfm(),t),t.k("K.E"))}if(u.length===0){v=null
x=1
break}s=B.hYL()
t=A.U(u).k("O<1,a7<m,aE>>")
r=A.A(new A.O(u,new B.cfn(s),t),t.k("ak.E"))
x=6
return A.b(B.OD(),$async$WD)
case 6:q=i
J.aN(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=7
return A.b(B.a8L(q),$async$WD)
case 7:x=8
return A.b(B.a8M(r,u,g,s),$async$WD)
case 8:v=new A.bs1(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WD,w)},
art(d){var x=0,w=A.j(y.y),v,u,t
var $async$art=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.OD(),$async$art)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$art,w)},
cfo(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$cfo=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.OD(),$async$cfo)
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
return A.i($async$cfo,w)},
a8M(d,e,f,g){return B.hYN(d,e,f,g)},
hYN(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a8M=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.l(n==null?"":n)
if(J.aa(q)===0){x=8
break}x=10
return A.b(B.arr("media",r,new B.cfl(s,e,g),f,q),$async$a8M)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.WC(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a8M)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.WC(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$a8M)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ac(l)
$.am.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.WC(g,A.J(["ready",!1,"uploading",!1,"error",J.l(o)],y.N,y.z)),$async$a8M)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a8M,w)},
FB(d,e,f){return B.hYO(d,e,f)},
hYO(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FB=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.Y(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$FB)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.art(b3),$async$FB)
case 7:if(c0){x=6
break}x=8
return A.b(A.bP(C.jg,null,g),$async$FB)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.art(b3),$async$FB)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.OD(),$async$FB)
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
b0=A.nO(null,null,a5,a5)
b0.u(0,a8.b)
l=new A.ac3(a8.a,b0,"media",a8.d,a9).O4(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b1B(k,n,o,s,b7),$async$FB)
case 17:j=c0
if(j!=null){J.bT(p,j);++q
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
a8=A.nO(null,null,a5,a5)
a8.u(0,a2.b)
x=31
return A.b(new A.ac3(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FB)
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
return A.b(B.a8L(e),$async$FB)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FB,w)},
cfm:function cfm(){},
cfn:function cfn(d){this.a=d},
cfl:function cfl(d,e,f){this.a=d
this.b=e
this.c=f},
aT9(){var x=0,w=A.j(y.H),v,u
var $async$aT9=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.i8G=null
v=y.H
u=A.ep(null,v)
x=2
return A.b(u,$async$aT9)
case 2:u=A.ep(null,v)
x=3
return A.b(u,$async$aT9)
case 3:u=$.hgy
u=u==null?null:u.bG(0)
x=4
return A.b(y.x.b(u)?u:A.ep(u,v),$async$aT9)
case 4:$.hgy=$.ihW=$.ihX=null
return A.h(null,w)}})
return A.i($async$aT9,w)},
fDZ(d){var x=0,w=A.j(y.H),v,u
var $async$fDZ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.aak){x=1
break}u=new A.bn($.bF,y.d4)
d.c=new B.fE_(new A.c5(u,y.aY))
x=3
return A.b(u.i6(0,C.h3,new B.fE0()),$async$fDZ)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fDZ,w)},
ihR(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.hYv(x):x},
hgE(d){var x=0,w=A.j(y.T),v,u,t
var $async$hgE=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Y(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aZ(t,13))
if(C.a.Y(u,"WR")){v=B.arv(u)
x=1
break}v=B.hb_(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hgE,w)},
hgD(d){var x=0,w=A.j(y.T),v,u,t
var $async$hgD=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Y(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aZ(t,14))
if(C.a.Y(u,"WR")){v=B.arw(u)
x=1
break}v=B.hb_(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hgD,w)},
fZa(d){var x=0,w=A.j(y.T),v
var $async$fZa=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arw(d),$async$fZa)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fZa,w)},
bEC(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bEC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hgD(d),$async$bEC)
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
return A.i($async$bEC,w)},
frb(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$frb=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.Ww(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.Cw(d.a84(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$frb,w)},
Ho(d,e,f){return B.iki(d,e,f)},
iki(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Ho=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.hgE(a1),$async$Ho)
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
if(C.a.Y(o,"NGMYDOCSYNC3|")){n=C.a.i(C.a.aZ(o,13))
m=C.a.Y(n,"WR")?n:null}else m=null
d=$
x=4
return A.b($.hLa().aGS(D.dKr,null),$async$Ho)
case 4:l=d.hgy=a4
f.a="file"
f.b="application/octet-stream"
k=new A.adu(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bn($.bF,y.b1)
l.y=new B.fEK(f,k,new B.fEL(f,a2,k,j,a0,p),a2,j,a0,p,new A.c5(t,y.ch))
x=5
return A.b(l.a9s(0,new B.YM(r,"offer")),$async$Ho)
case 5:d=l
x=7
return A.b(l.amS(0),$async$Ho)
case 7:x=6
return A.b(d.a9k(0,a4),$async$Ho)
case 6:x=8
return A.b(B.fDZ(l),$async$Ho)
case 8:x=9
return A.b(l.ari(),$async$Ho)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.ihR(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.S.au(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.arx(m,h),$async$Ho)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.hs9(h)
case 11:v=new A.brg(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Ho,w)},
fE_:function fE_(d){this.a=d},
fE0:function fE0(){},
fEL:function fEL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fEK:function fEK(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fEJ:function fEJ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
iml(d){switch(d){case"new":return D.eMj
case"checking":return D.eMk
case"connected":return D.eMm
case"completed":return D.eMl
case"failed":return D.eMo
case"disconnected":return D.eMp
case"closed":return D.aT0
case"count":return D.eMn}return D.aT0},
imm(d){switch(d){case"new":return D.aT1
case"gathering":return D.eMq
case"complete":return D.aak}return D.aT1},
ixt(d){switch(d){case"stable":return D.eMr
case"have-local-offer":return D.eMs
case"have-local-pranswer":return D.eMu
case"have-remote-offer":return D.eMt
case"have-remote-pranswer":return D.eMv
case"closed":return D.aT7}return D.aT7},
ivD(d){switch(d){case"new":return D.aT4
case"connecting":return D.aT5
case"connected":return D.aT6
case"closed":return D.aal
case"disconnected":return D.aT3
case"failed":return D.aT2}return D.aal},
ab1:function ab1(d,e){this.a=d
this.b=e},
PC:function PC(d,e){this.a=d
this.b=e},
YL:function YL(d,e){this.a=d
this.b=e},
PB:function PB(d,e){this.a=d
this.b=e},
G3:function G3(d,e){this.a=d
this.b=e},
csQ:function csQ(){},
hcJ(d){var x=new B.G2()
x.a=d
x.b=!0
return x},
G2:function G2(){this.b=this.a=$},
ab0:function ab0(){},
avP:function avP(){},
YM:function YM(d,e){this.a=d
this.b=e},
haW(){var x=0,w=A.j(y.H)
var $async$haW=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$haW,w)},
haZ(d,e,f){var x=0,w=A.j(y.T),v
var $async$haZ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.Y(e.c,"video/")||e.n_(D.n1))){v=null
x=1
break}v=B.fZr(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$haZ,w)},
hs9(d){var x,w=F.ago.a65(C.dX.aM(d),null)
if(w.length===0){x=C.dX.aM(d)
return C.cO.gcl().aM(x)}return C.cO.gcl().aM(w)},
hYu(d){var x,w,v=C.cN.aM(d)
try{x=C.ce.cF(0,F.agn.bgm(v,!1))
return x}catch(w){x=C.ce.cF(0,v)
return x}},
hb_(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.Y(t,s))return B.hYu(C.a.aZ(t,s.length))
w=e+"|"
if(C.a.Y(t,w)){x=C.a.aZ(t,w.length)
try{v=C.ce.cF(0,C.cN.aM(x))
return v}catch(u){return x}}return null},
hYv(d){var x,w,v,u,t,s=A.a([],y.s)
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
if(C.a.Y(t,"a=candidate")){if(v>=2)continue;++v}s.push(t)}return C.d.aK(s,"\n")},
hYw(){var x,w=$.o8(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"DS"+C.d.i4(v)},
b1H(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b1H=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bP),$async$b1H)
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
return A.i($async$b1H,w)},
cf4(d,e){return B.hYx(d,e)},
hYx(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$cf4=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.iP("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d3,null),$async$cf4)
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
return A.i($async$cf4,w)},
b1K(d){var x=0,w=A.j(y.y),v,u,t
var $async$b1K=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1H(d),$async$b1K)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.l(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1K,w)},
b1J(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b1J=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.hYw()
r=C.a.i(f)
t=C.dX.aM(s)
x=3
return A.b(B.cf4(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cO.gcl().aM(t),"usesRemaining",999999,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$b1J)
case 3:if(!h){v=null
x=1
break}v=new A.a1T("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1J,w)},
b1I(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b1I=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.aa(o)===0){v=null
x=1
break}x=3
return A.b(B.b1H(o),$async$b1I)
case 3:r=f
if(r==null){v=null
x=1
break}q=J.t(r,"payload")
u=J.l(q==null?"":q)
if(J.aa(u)===0){v=null
x=1
break}try{t=C.ce.cF(0,C.cN.aM(u))
if(J.iR(t).length===0){v=null
x=1
break}v=t
x=1
break}catch(n){s=A.ac(n)
$.am.$1("[doc share qr stash] decode "+A.v(o)+": "+A.v(s))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$b1I,w)},
cf5(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$cf5=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.aa(q)===0){x=1
break}u=4
x=7
return A.b(O.bFz("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d3),$async$cf5)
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
return A.i($async$cf5,w)},
b1L(d){var x=0,w=A.j(y.h),v,u,t
var $async$b1L=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.Jr(),$async$b1L)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a4(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1L,w)},
aro(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$aro=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$aro)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.aZ(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b1L(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aro,w)},
arm(d,e){var x=0,w=A.j(y.H)
var $async$arm=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arm)
case 3:x=2
return A.b(g.aC("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$arm)
case 2:return A.h(null,w)}})
return A.i($async$arm,w)},
a8D(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a8D=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8D)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.Jr(),$async$a8D)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dm(s)
if(q.am(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=5
return A.b(A.a8C(s),$async$a8D)
case 5:x=6
return A.b(B.arm(f,u),$async$a8D)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8D,w)},
a8E(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8E=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8E)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.Jr(),$async$a8E)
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
return A.b(B.arm(g,q),$async$a8E)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a8C(u),$async$a8E)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8E,w)},
a8F(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8F=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8F)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.Jr(),$async$a8F)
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
s=B.b1E(d,J.l(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a8F)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.aC("String","ngmy_doc_share_school_session_"+s,C.S.au(A.J(["loginCode",q,"schoolName",J.l(t==null?"Organization":t),"loginAt",new A.Y(Date.now(),0,!1).ac().al()],p,p),null)),$async$a8F)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8F,w)},
cf6(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cf6=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.aa(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$cf6)
case 7:s=f
p=A.v(n)
r=A.aZ(J.t(s.a,"ngmy_doc_share_school_session_"+p))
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
return A.i($async$cf6,w)},
Js(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$Js=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cf6(d),$async$Js)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.l(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b1L(t),$async$Js)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.arn(d),$async$Js)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b1E(e,J.l(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.arn(d),$async$Js)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Js,w)},
arn(d){var x=0,w=A.j(y.H)
var $async$arn=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arn)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$arn)
case 2:return A.h(null,w)}})
return A.i($async$arn,w)},
b1M(){var x,w=$.o8(),v=J.eI(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(32)]
return C.d.i4(v)},
a8G(d){var x=C.a.i(d),w=A.ag("[^A-Z0-9]",!0,!1,!1,!1),v=A.aF(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hb0(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.ag("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.ag("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
cf9(d){return B.hYz(d)},
hYz(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$cf9=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a8G(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bP),$async$cf9)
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
return A.i($async$cf9,w)},
arq(d,e){return B.hYA(d,e)},
hYA(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$arq=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a8G(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.iP("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d3,null),$async$arq)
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
return A.i($async$arq,w)},
cfb(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfb=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8G(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.arq(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfb)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfb,w)},
cfa(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfa=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8G(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.arq(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfa)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfa,w)},
cfc(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$cfc=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8G(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.arq(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfc,w)},
cfd(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$cfd=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hb0(d)){v=null
x=1
break}x=3
return A.b(B.cf9(d),$async$cfd)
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
return A.i($async$cfd,w)},
a8N(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a8N=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8N)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bP),$async$a8N)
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
return A.i($async$a8N,w)},
aru(d){return B.hYP(d)},
hYP(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$aru=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$aru)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iP("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d3,null),$async$aru)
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
return A.i($async$aru,w)},
arv(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$arv=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.aa(j)===0||!J.dw(j,"WR")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arv)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a8N(),$async$arv)
case 4:s=f
r=J.t(s,j)
if(!y.f.b(r)){v=null
x=1
break}m=J.t(r,"offer")
q=J.l(m==null?"":m)
if(J.aa(q)===0){v=null
x=1
break}u=6
p=C.ce.cF(0,C.cN.aM(q))
if(J.iR(p).length===0){v=null
x=1
break}m=y.N
l=y.z
o=A.dC(A.a4(r,m,l),m,l)
J.aN(o,"offerConsumedAt",new A.Y(Date.now(),0,!1).ac().al())
J.aN(s,j,o)
x=9
return A.b(B.aru(s),$async$arv)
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
return A.i($async$arv,w)},
arx(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$arx=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.cg(),$async$arx)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a8N(),$async$arx)
case 4:u=g
t=J.a2(u)
s=t.h(u,p)
if(!y.f.b(s)){v=!1
x=1
break}r=y.N
q=y.z
q=A.dC(A.a4(s,r,q),r,q)
r=C.dX.aM(C.a.i(e))
q.n(0,"answer",C.cO.gcl().aM(r))
q.n(0,"answerAt",new A.Y(Date.now(),0,!1).ac().al())
t.n(u,p,q)
x=5
return A.b(B.aru(u),$async$arx)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arx,w)},
arw(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$arw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arw)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a8N(),$async$arw)
case 4:s=o.t(f,p)
if(!y.f.b(s)){v=null
x=1
break}r=J.t(s,"answer")
u=J.l(r==null?"":r)
if(J.aa(u)===0){v=null
x=1
break}try{r=C.ce.cF(0,C.cN.aM(u))
v=r
x=1
break}catch(n){t=A.ac(n)
$.am.$1("[doc share webrtc stash] answer decode: "+A.v(t))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$arw,w)},
aql(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$aql=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aU.aA$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbg()
if(!(p instanceof A.ox)){v=null
x=1
break}x=3
return A.b(p.lF(e),$async$aql)
case 3:r=g
u=4
x=7
return A.b(r.hu(C.h5),$async$aql)
case 7:q=g
o=q
o=o==null?null:J.eO(J.tA(o))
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
return A.i($async$aql,w)},
itr(d,e){var x,w,v=J.eI(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b3(C.n.v(w),5,"0")
return v},
fXl(d){return B.itt(d)},
itt(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$fXl=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").Ue(d,3600),$async$fXl)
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
return A.i($async$fXl,w)},
DZ(d,e,f,g,h,i){var x=null
return B.itq(d,e,f,g,h,i)},
itq(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$DZ=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.hsc(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hb2(r),$async$DZ)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.fXl(o),$async$DZ)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a8H(r),$async$DZ)
case 14:v=null
x=1
break
case 13:e=$.bF.h(0,C.aWN)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.I5(A.a([],g))
x=15
return A.b(d.fl(0,A.awE("GET",A.cI(n,0,null))).d4(0,C.H0),$async$DZ)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a8H(r),$async$DZ)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.Lj(d)
u=19
case 22:x=24
return A.b(d.A(),$async$DZ)
case 24:if(!b2){x=23
break}k=d.gN(0)
q+=J.aa(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b1O(r,k),$async$DZ)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a5(0),$async$DZ)
case 26:x=s.pop()
break
case 21:case 9:b0.length===i||(0,A.H)(b0),++f
x=8
break
case 10:i=B.Ww(r)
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
return A.b(B.a8H(r),$async$DZ)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$DZ,w)},
aSO(d){return B.its(d)},
its(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aSO=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").U(0,d),$async$aSO)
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
return A.i($async$aSO,w)}},D,N,W,X,Y,Z
J=c[1]
A=c[0]
C=c[2]
O=c[66]
I=c[103]
P=c[313]
Q=c[53]
F=c[305]
K=c[193]
G=c[68]
R=c[271]
S=c[272]
E=c[262]
H=c[106]
T=c[71]
U=c[194]
V=c[269]
L=c[249]
M=c[314]
B=a.updateHolder(c[26],B)
D=c[312]
N=c[243]
W=c[78]
X=c[288]
Y=c[296]
Z=c[87]
B.csR.prototype={
aGS(d,e){return this.cQl(d,e)},
cQl(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aGS=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dC(r,s,t)
t.u(0,d)
u=new q(A.kx(A.cy(t)))
t=J.l(u)
v=B.i2c(C.cO.gcl().aM(new A.cX(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aGS,w)}}
B.b6E.prototype={
bCt(d){var x=this,w=x.w
w.onclose=A.hH(new B.csM(x))
w.onopen=A.hH(new B.csN(x))
w.onmessage=A.hH(new B.csO(x))
w.onbufferedamountlow=A.hH(new B.csP(x))},
gd2(d){return this.x},
ajb(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$ajb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.G2()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hcJ(J.eO(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.ee(d.arrayBuffer(),y.af),$async$ajb)
case 8:v=t.hcJ(s.apz(f,0,null))
x=1
break
case 7:case 4:v=B.hcJ(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ajb,w)}}
B.b6F.prototype={
bCu(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hH(new B.csS(x)))
w.addEventListener("icecandidate",A.hH(new B.csT(x)))
w.addEventListener("iceconnectionstatechange",A.hH(new B.csU(x)))
w.onicegatheringstatechange=A.hH(new B.csV(x))
w.addEventListener("signalingstatechange",A.hH(new B.csW(x)))
if(!$.hkJ())w.addEventListener("connectionstatechange",A.hH(new B.csX(x)))
w.addEventListener("negotiationneeded",A.hH(new B.csY(x)))
w.addEventListener("track",A.hH(new B.csZ(x)))},
amS(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$amS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.ee(s.createAnswer(A.kx(A.cy(A.S(y.N,y.z)))),y.aQ),$async$amS)
case 3:t=f
v=new B.YM(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$amS,w)},
a9k(d,e){return this.brD(0,e)},
brD(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9k=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setLocalDescription({type:u,sdp:t}),y.R),$async$a9k)
case 2:return A.h(null,w)}})
return A.i($async$a9k,w)},
a9s(d,e){return this.brY(0,e)},
brY(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9s=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$a9s)
case 2:return A.h(null,w)}})
return A.i($async$a9s,w)},
ari(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$ari=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.YM(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ari,w)},
bG(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$bG=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.fy(null,y.H)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bG,w)}}
B.adR.prototype={
a8(){return"_DocShareEntry."+this.b}}
B.a_P.prototype={
S(){return new B.aBD()},
gd3(){return this.c}}
B.aBD.prototype={
a1(){this.a3()
this.afJ()},
afJ(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afJ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1F(u.e,u.c),$async$afJ)
case 2:t=e
if(v.c!=null)v.l(new B.deg(v,t))
return A.h(null,w)}})
return A.i($async$afJ,w)},
RJ(){var x=0,w=A.j(y.H),v,u=this,t
var $async$RJ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.arj(t.e,t.c,!1),$async$RJ)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fCp)
x=1
break}x=4
return A.b(B.a8B(u.a.c,"individual"),$async$RJ)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a8(t,!1).a7G(A.ek(new B.ded(u),!1,null,y.H)),$async$RJ)
case 5:case 1:return A.h(v,w)}})
return A.i($async$RJ,w)},
Kv(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Kv=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fBR(o),$async$Kv)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a8F(o.e,r,s,q),$async$Kv)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fzr)
x=1
break}x=5
return A.b(B.a8B(u.a.c,"member"),$async$Kv)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a8(o,!1).a7G(A.ek(new B.def(u),!1,null,y.H)),$async$Kv)
case 6:case 1:return A.h(v,w)}})
return A.i($async$Kv,w)},
ze(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$ze=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a8A(t.e,o,t.f,t.r,t.w,s),$async$ze)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a8B(u.a.c,"org_owner"),$async$ze)
case 4:x=5
return A.b(B.aro(u.a.c),$async$ze)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fCl(o),$async$ze)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a8D(s,t,o,q.c),$async$ze)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fzn)
x=1
break}x=10
return A.b(B.aro(u.a.c),$async$ze)
case 10:o=u.c
if(o==null){x=1
break}o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a8(o,!1).a7G(A.ek(new B.dee(u),!1,null,y.H)),$async$ze)
case 11:case 1:return A.h(v,w)}})
return A.i($async$ze,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H,q=r?C.wx:C.uu,p=B.haY(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.e9,y.m).w
w=A.p(28)
v=A.a([new A.ad(0,C.I,C.ax.j(0.35),C.fP,24)],y.V)
u=y.p
v=A.r(s,A.x(A.a([A.r(s,D.fVZ,C.f,s,s,new A.q(C.c.j(0.2),s,s,A.p(20),s,s,C.o),s,s,s,s,C.hw,s,s,s),C.ay,D.hel,C.Y,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.n(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),C.f,s,s,new A.q(s,s,s,w,v,D.cbK,C.o),s,s,s,s,C.eA,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lP(s,new B.dei(),s),C.Q,v,C.ee,A.c(w,s,s,s,s,s,s,A.n(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.ak,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.n(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ad)
if(!t.a.x)C.d.u(w,A.a([new B.aek(C.f8,C.aFi,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcjm(),s),C.ad],u))
w.push(new B.aek(C.pL,C.a5F,"Team Member","Sign in with your organization access code + password",t.gcke(),s))
w.push(C.ad)
w.push(new B.aek(C.are,C.a7n,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcjK(),s))
return A.cc(s,q,A.bo(!0,A.cf(A.x(w,C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.ae,!0,!1),s,!1,!1,s,s)}}
B.aek.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.p(22)
q=A.p(22)
x=t.d
w=A.M(C.d.gH(x).j(0.35),C.r,1)
v=A.p(16)
u=y.p
return A.aI(!1,C.a4,!0,s,A.aM(!1,r,!0,A.eM(A.B(A.a([A.r(s,A.W(t.c,C.c,s,s,s,30),C.f,s,s,new A.q(s,s,s,v,s,new A.ab(C.a5,C.a9,C.x,x,s,s),C.o),s,56,s,s,s,s,s,56),C.eN,A.E(A.x(A.a([A.c(t.e,s,s,s,s,s,s,C.na,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.n(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),1),A.W(C.zs,C.d.gH(x).j(0.7),s,s,s,16)],u),C.m,s,C.e,C.j,0,s,s),s,new A.q(p,s,w,q,s,s,C.o),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.aj)}}
B.aEb.prototype={}
B.aHh.prototype={}
B.jN.prototype={
n_(d){var x=this.b,w=C.a.os(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aZ(x,w+1).toLowerCase())},
garZ(){var x=this.d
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
bfP(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jN(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cON(d){return this.bfP(null,d)},
aGy(d){return this.bfP(d,null)}}
B.Wq.prototype={
S(){return new B.aFw(new A.cA(null,y.A))},
gd3(){return this.c}}
B.aFw.prototype={
a1(){this.a3()
this.afK()},
afK(){var x=0,w=A.j(y.H),v,u=this,t
var $async$afK=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Cv(u.a.c),$async$afK)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dXX(u,t))
case 1:return A.h(v,w)}})
return A.i($async$afK,w)},
afL(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$afL=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.h0(new A.fS(s)),$async$afL)
case 3:t=u.c
if(t!=null)t.L(y.q).f.T(D.fDj)
case 1:return A.h(v,w)}})
return A.i($async$afL,w)},
a0a(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a0a=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.aql(s.d,4),$async$a0a)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rB(r,"ngmy_my_code_"+m+".png"),$async$a0a)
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
return A.i($async$a0a,w)},
ajz(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ajz=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.abD("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$ajz)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajz,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.H,n=o?C.wx:C.uu,m=o?C.c:C.a_,l=A.fe(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.kH
else if(q.e==null)x=A.at(new A.C(C.eA,A.c("Could not create your code. Check internet and try again.",p,p,p,p,p,p,A.n(p,p,m.j(0.7),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),C.K,p,p),p),p,p,p)
else{x=A.c("Share this code or QR so anyone can send documents directly to your Doc Share.",p,p,p,p,p,p,A.n(p,p,m.j(0.65),p,p,p,p,p,p,p,p,14,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),C.K,p,p)
w=C.ax.j(o?0.35:0.12)
w=A.a([w,C.bk.j(o?0.2:0.08)],y.O)
v=A.p(20)
u=A.M(C.ax.j(0.4),C.r,1)
t=A.c("MY CODE",p,p,p,p,p,p,A.n(p,p,m.j(0.55),p,p,p,p,p,p,p,p,11,p,p,C.F,p,p,!0,p,1.2,p,p,p,p,p,p),p,p,p)
s=q.e
s.toString
r=y.p
w=A.r(p,A.x(A.a([t,C.Q,A.c(s,p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,L.A5,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.ak,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.n(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.m,p,C.e,C.j,0,C.p),C.f,p,p,new A.q(p,p,u,v,p,new A.ab(C.a5,C.a9,C.x,w,p,p),C.o),p,p,p,p,P.anA,p,p,1/0)
v=A.p(20)
u=A.a([new A.ad(0,C.I,C.ax.j(0.2),C.e_,24)],y.V)
s=q.e
s.toString
r=A.cf(A.x(A.a([x,C.o2,w,C.lR,new A.dS(A.r(p,A.r0(p,p,!1,B.hYq(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.q(C.c,p,p,v,u,p,C.o),p,p,p,p,C.bR,p,p,p),q.d),C.ad,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.n(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lR,A.B(A.a([A.E(A.eh(I.Dx,p,C.WU,q.gcbC(),p),1),C.ar,A.E(A.dp(C.zV,p,C.acI,q.gcbD(),A.br(C.ax,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.m,p,C.e,C.j,0,p,p),C.Y,new A.a6(1/0,p,A.eh(N.a4u,p,D.ha0,q.gcz4(),p),p)],r),C.m,p,C.e,C.j,0,C.p),C.t,p,C.y,p,p,W.aob,p,p,C.ah)
x=r}return A.cc(l,n,x,p,!1,!1,p,p)}}
B.Wu.prototype={
S(){return new B.aFz(new A.aw(C.az,$.aA()),A.jH(!0,null,!0,!0,null,null,!1))}}
B.aFz.prototype={
a1(){var x,w
this.a3()
x=this.a.e
w=B.Jq(x==null?"":x)
if(w!=null)this.d.sb7(0,w)},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
a0b(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a0b=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.Jq(u.d.a.a)
if(t==null){u.l(new B.dZ5(u))
x=1
break}u.l(new B.dZ6(u))
s=u.a
r=s.c
x=3
return A.b(B.a8z(s.d,new B.dZ7(u),t,r),$async$a0b)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.dZ8(u))
if(q){s=u.c
s.toString
A.a8(s,!1).P(!0)}case 1:return A.h(v,w)}})
return A.i($async$a0b,w)},
a3F(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a3F=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ca(r.a.d)){x=1
break}r.l(new B.dZ9(r))
u=4
q=J.eD(r.a.d)
x=7
return A.b(B.t7(r.a.c,q),$async$a3F)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.dZa(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.aa(r.a.d)>1?"NGMY Doc Share ("+J.aa(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.ajk(p,m,l,j,k),$async$a3F)
case 8:o=e
if(r.c!=null)r.l(new B.dZb(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ac(h)
if(r.c!=null)r.l(new B.dZc(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dZd(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a3F,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===C.H,i=j?D.ajs:D.agZ,h=j?D.ald:C.c,g=j?C.aQ:C.a_,f=j?C.bQ:C.ao,e=j?D.air:C.bo
i=[i,e,h,g,f,j?C.fp:C.bV]
x=A.Q(d).ax.a===C.H
w=J.aa(l.a.d)
h=i[0]
g=i[3]
g=A.fe(k,k,k,!0,!0,h,k,1,k,k,0,!1,k,!1,g,k,k,k,!0,k,k,k,C.L,k,A.c("Send to their Code",k,k,k,k,k,k,A.n(k,k,g,k,k,k,k,k,k,k,k,k,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,k,k,1,k,!0)
f=i[5]
e=y.O
f=A.ao(k,new A.dt(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([f.j(x?0.18:0.12),i[5].j(0)],e),k,k),C.a7),k,200,k,k,k,k,k,200),k),k,k,k,-50,-70,k)
v=A.ao(80,new A.dt(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([C.ax.j(x?0.12:0.08),C.ax.j(0)],e),k,k),C.a7),k,170,k,k,k,k,k,170),k),k,k,-60,k,k,k)
u=i[2]
t=A.p(22)
s=A.M(i[1],C.r,1)
r=y.p
t=A.r(k,A.B(A.a([A.r(k,D.c_u,C.f,k,k,new A.q(k,k,k,A.p(16),k,new A.ab(C.aC,C.aG,C.x,A.a([i[5].j(0.85),C.ax],e),k,k),C.o),k,52,k,k,k,k,k,52),C.eN,A.E(A.x(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.n(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.j,0,C.p),1)],r),C.m,k,C.e,C.j,0,k,k),C.f,k,k,new A.q(u,k,s,t,k,k,C.o),k,k,k,k,C.f7,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.n(k,k,i[3],k,k,k,k,k,k,k,L.A5,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.zL(A.ag("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.blH()],y.E)
p=A.n(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aQ(k,C.M,u==null,k,!0,C.t,k,A.aR(),l.d,k,k,k,k,k,2,A.bC(k,k,k,C.P4,k,k,"",k,!0,new A.b7(4,A.p(18),new A.az(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b7(4,A.p(18),new A.az(C.ax,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.dZe(l),k,!1,k,k,!1,k,!0,k,C.ag,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.n7,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.p(18)
n=A.M(i[1],C.r,1)
m=J.HS(l.a.d,4)
m=A.A(new A.O(m,new B.dZf(x,new A.aIy(i)),m.$ti.k("O<ak.E,w>")),y.c7)
if(J.aa(l.a.d)>4)m.push(new A.C(C.kQ,A.c("+ "+(J.aa(l.a.d)-4)+" more",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a6,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.bI,s,C.Q,e,C.Q,q,C.dr,p,C.Q,A.r(k,A.x(m,C.m,k,C.e,C.j,0,C.p),C.f,k,k,new A.q(o,k,n,u,k,k,C.o),k,k,k,k,C.ek,k,k,k)],r)
if(l.r!=null){u=C.ax.j(x?0.16:0.1)
t=A.p(14)
s=A.M(C.ax.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fxV)
else q.push(A.W(C.lj,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.n(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aO,A.db(k,A.B(q,C.m,k,C.e,C.j,0,k,k),k,k,C.b4,new A.q(u,k,s,t,k,k,C.o),C.iL,k,k,k,k,C.fm,k,k,k)],r))}e=A.E(A.cf(A.x(e,C.al,k,C.e,C.j,0,C.p),C.t,k,C.y,k,k,D.bHY,k,k,C.ah),1)
u=l.f?k:l.gcz5()
t=i[3]
s=i[1]
q=A.p(16)
s=A.eh(N.a4u,k,D.hb5,u,A.dq(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cB,k,new A.bc(q,C.a1),new A.az(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcbE()
t=A.br(C.ax,k,k,0,C.c,k,C.oz,k,new A.bc(A.p(16),C.a1),k,k,k)
return A.cc(g,h,new A.an(C.a0,k,C.ac,C.t,A.a([f,v,A.bo(!0,A.lA(new B.dZg(),A.x(A.a([e,new A.C(D.bHs,A.x(A.a([s,C.Q,i,C.ad,A.bR(l.f?C.vQ:D.h9m,k,u,t)],r),C.al,k,C.e,C.j,0,C.p),k)],r),C.m,k,C.e,C.j,0,C.p),C.cn,C.amm,k,k,new A.bp(0,1,y.X),y.i),!0,!1,C.ae,!0,!0)],r),k),k,!1,!1,k,k)}}
B.blH.prototype={
tQ(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.f5(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.ag("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.ag("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bh(v,A.hx(C.bz,v.length),C.aN)}}
B.Wr.prototype={
S(){return new B.aFx()}}
B.aFx.prototype={
a1(){var x,w,v,u=this
u.a3()
x=u.a
w=x.e
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(new A.bh(w,C.b6,C.aN),v)
x=x.d
u.e!==$&&A.aV()
u.e=new A.aw(new A.bh(x,C.b6,C.aN),v)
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
afM(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$afM=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.dXY(r))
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
return A.b(B.a8E(p,m,n,o,C.a.i(l).length===0?null:l),$async$afM)
case 6:q=e
p=r.c
if(p==null){s=[1]
x=4
break}if(!q){p.L(y.q).f.T(D.fCW)
s=[1]
x=4
break}p.L(y.q).f.T(D.fBy)
p=r.c
p.toString
A.a8(p,!1).P(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.dXZ(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$afM,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H?C.wx:C.uu,q=A.fe(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h29,s,s,s,1,s,!0),p=A.r(s,D.bzE,C.f,s,s,new A.q(s,s,s,A.p(22),s,E.Ix,C.o),s,s,s,s,C.ag,s,s,s),o=t.d
o===$&&A.d()
o=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),o,s,s,s,s,s,2,D.c6x,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),x,s,s,s,s,s,2,D.c6t,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),w,s,s,s,s,s,2,D.c6G,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
v=t.r?s:t.gcbF()
u=A.br(C.ax,s,s,s,s,C.iV,s,s,s,s,s,s)
return A.cc(q,r,A.cf(A.x(A.a([p,C.dr,o,C.ad,x,C.ad,w,C.o2,A.bR(t.r?C.vQ:C.aZw,s,v,u)],y.p),C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,C.ag,s,s,C.ah),s,!1,!1,s,s)}}
B.ady.prototype={}
B.byy.prototype={
a6m(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a6m=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.c8(r.a84()))
x=3
return A.b(B.Sv(t,s),$async$a6m)
case 3:if(!e){$.am.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a6m,w)},
gd3(){return this.a}}
B.OB.prototype={
a8(){return"NgmyDocShareQrMode."+this.b}}
B.a_O.prototype={
S(){return new B.aBC(new A.aw(C.az,$.aA()),A.jH(!0,null,!0,!0,null,null,!1))}}
B.aBC.prototype={
a1(){this.a3()
$.aU.ry$.push(new B.dec(this))},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
cbL(){var x,w=this.c
w.toString
x=C.a.i(this.d.a.a)
A.a8(w,!1).P(x)
return null},
C(d){var x=this,w=null,v=B.a2W(d),u=x.a.c,t=u?C.BX:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.wx:v.a[0],p=A.p(24),o=A.M(C.ax.j(0.35),C.r,1),n=y.V,m=A.a([new A.ad(0,C.I,C.ax.j(u?0.25:0.12),C.fP,32)],n),l=A.r(w,D.c4e,C.f,w,w,new A.q(w,w,w,A.p(18),A.a([new A.ad(0,C.I,C.ax.j(0.4),C.cH,16)],n),C.auN,C.o),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.n(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.n(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.n(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.F,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.zL(A.ag("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.by9()],y.E),g=A.n(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.P,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aQ(!1,C.M,!1,w,!0,C.t,w,A.aR(),x.d,w,w,w,w,w,2,A.bC(w,w,w,C.Hg,w,w,"",w,!0,new A.b7(4,A.p(16),new A.az(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b7(4,A.p(16),D.b7Z),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.dea(x),w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.n7,w,w,w,w)
f=f[1]
h=y.p
return A.eW(w,C.L,new A.cV(E.YE,new A.bQ(new A.q(t,w,o,p,m,w,C.o),C.bl,new A.C(C.Hp,A.x(A.a([l,C.aO,k,C.Q,j,C.ee,i,C.ee,A.B(A.a([A.E(A.ec(C.qd,new B.deb(d),A.dq(w,w,w,w,w,w,w,w,w,s,w,w,C.cB,w,new A.bc(A.p(14),C.a1),new A.az(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bQ(new A.q(w,w,w,A.p(14),A.a([new A.ad(0,C.I,C.ax.j(0.35),C.cZ,12)],n),M.Rb,C.o),C.bl,A.aI(!1,C.a4,!0,w,A.aM(!1,A.p(14),!0,D.eFF,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcbK(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.aj),w),2)],h),C.m,w,C.e,C.j,0,w,w)],h),C.m,w,C.e,C.O,0,C.p),w),w),w),w,w,w,C.a1P,w,C.dg,w,w,w)}}
B.by9.prototype={
tQ(d,e){return e.aGA(e.a.toUpperCase())}}
B.Ws.prototype={
S(){return new B.aFy(A.a([],y.r),A.aS(y.N))},
gd3(){return this.c}}
B.aFy.prototype={
a1(){var x=this
x.a3()
x.uM()
x.w=A.dD(C.lf,new B.dZ3(x))},
t(){var x=this.w
if(x!=null)x.a5(0)
B.WB()
this.a4()},
a2q(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a2q=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OA(u.a.c),$async$a2q)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.Bm(u.a.c),$async$a2q)
case 4:u.l(new s.dYr(u,e))
u.iC("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a2q,w)},
uM(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uM=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OA(u.a.c),$async$uM)
case 3:t=e
x=4
return A.b(B.Bm(u.a.c),$async$uM)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.dYs(u,s))
if(t>0)u.iC("Received "+A.v(t)+" file(s) via My Code.")
u.OQ(u.d)
B.Cv(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uM,w)},
OQ(d){return this.bGq(d)},
bGq(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$OQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.length,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.w
x=C.a.i(q==null?"":q).length===0?6:7
break
case 6:x=8
return A.b(B.a8J(r,u.a.c),$async$OQ)
case 8:p=f
if(u.c==null){x=1
break}new B.dY0(u,r,p).$0()
u.c.eT()
case 7:if(!(C.a.Y(r.c,"video/")||r.n_(D.n1))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.Wz(r,u.a.c),$async$OQ)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.H)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.Bm(u.a.c),$async$OQ)
case 12:u.l(new o.dY1(u,f))
case 1:return A.h(v,w)}})
return A.i($async$OQ,w)},
Pf(d){return this.bMK(d)},
bMK(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Pf=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=d.w
r=C.a.i(s==null?"":s)
x=r.length===0?3:4
break
case 3:x=5
return A.b(B.a8J(d,u.a.c),$async$Pf)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.dY6(u,d,t))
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
uN(d,e){return this.cK4(d,e)},
cK4(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uN=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.dYS(r,e))
u=3
x=6
return A.b(d.$0(),$async$uN)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.dYT(r))
$.eJ.mT()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uN,w)},
gaYf(){var x=this.a
return x.f||x.r||x.w},
Jk(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$Jk=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gaYf()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.cf2(s,n,r,q,o,t),$async$Jk)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iC("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.fQ0(o,u.a.c),$async$Jk)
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
return A.b(B.E0(s,o,r,q,n,t),$async$Jk)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Jk,w)},
a1s(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a1s=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.aro(u.a.c),$async$a1s)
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
return A.b(A.a8(t,!1).cf(A.ek(new B.dYo(u,r,q),!1,null,y.H)),$async$a1s)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a1s,w)},
a2B(d){return this.csD(d)},
csC(){return this.a2B(1)},
csD(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a2B=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gaYf()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.arl(u.a.c),$async$a2B)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a2B,w)},
adD(d,e,f){return this.c2A(d,e,f)},
c2A(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$adD=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC(e)
x=1
break}x=3
return A.b(u.uN(new B.dYl(u,d,null,e,f),"Uploading\u2026"),$async$adD)
case 3:case 1:return A.h(v,w)}})
return A.i($async$adD,w)},
bGz(){B.hIi(!1,new B.dY4(this))
return},
cxF(){this.l(new B.dYw(this))},
aB2(){var x=0,w=A.j(y.H),v=this
var $async$aB2=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bGz()
return A.h(null,w)}})
return A.i($async$aB2,w)},
adz(){var x=0,w=A.j(y.H),v=this
var $async$adz=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dYa(v),"Importing\u2026"),$async$adz)
case 2:return A.h(null,w)}})
return A.i($async$adz,w)},
Tz(d){return this.cJm(d)},
cJm(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$Tz=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.Y(t,"video/")||d.n_(D.n1)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cf(A.ek(new B.dYP(u,d),!1,null,y.H)),$async$Tz)
case 5:x=1
break
case 4:x=C.a.Y(t,"image/")||d.n_(D.Tg)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a8(t,!1).cf(A.ek(new B.dYQ(u,d),!1,null,y.H)),$async$Tz)
case 8:x=1
break
case 7:x=u.c3g(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a8(t,!1).cf(A.ek(new B.dYR(u,d),!1,null,y.H)),$async$Tz)
case 11:x=1
break
case 10:u.iC("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$Tz,w)},
c3g(d){var x,w
if(C.a.Y(d.c,"audio/"))return!0
x=d.b
w=C.a.os(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.cVx,C.a.aZ(x,w+1).toLowerCase())},
ahj(d){return this.cjq(d)},
cjq(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahj=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.Y(d.c,"video/")||d.n_(D.n1)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cf(A.ek(new B.dYm(u,d),!1,null,y.H)),$async$ahj)
case 5:x=1
break
case 4:u.l(new B.dYn(u,d))
case 1:return A.h(v,w)}})
return A.i($async$ahj,w)},
SV(d){return this.cAy(d)},
cAy(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$SV=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC("Nothing selected to share.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.r8(t,s.c,s.f),$async$SV)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dYI(u,d),"Preparing QR\u2026"),$async$SV)
case 4:case 1:return A.h(v,w)}})
return A.i($async$SV,w)},
ajZ(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$ajZ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dYJ(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dYK(q),s),s.k("K.E"))
if(r.length===0){u.iC("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.SV(r),$async$ajZ)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajZ,w)},
ajS(d){return this.cA6(d)},
cA6(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ajS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a2W(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dYC(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$ajS)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.Tz(d)
break
case"qr":u.SV(A.a([d],y.r))
break
case"send_my_code":u.ck3(A.a([d],y.r))
break
case"save":u.aji(d)
break
case"delete":u.Kb(d)
break}case 1:return A.h(v,w)}})
return A.i($async$ajS,w)},
YY(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$YY=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dY7(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dY8(q),s),s.k("K.E"))
if(r.length===0){u.iC("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.r8(t,s.c,s.f),$async$YY)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dY9(u,r),"Preparing file\u2026"),$async$YY)
case 4:case 1:return A.h(v,w)}})
return A.i($async$YY,w)},
ais(d){return this.cqV(d)},
cqV(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$ais=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hJ8(d,!1),$async$ais)
case 3:s=f
r=s==null
q=B.a8G(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iC("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ais,w)},
ahp(){var x=0,w=A.j(y.H),v=this,u
var $async$ahp=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.fYs(u,v.a.c),$async$ahp)
case 2:return A.h(null,w)}})
return A.i($async$ahp,w)},
bGy(){B.hIi(!1,new B.dY3(this,null))
return},
Ku(d,e){return this.ck4(d,e)},
b3R(d){return this.Ku(null,d)},
ck3(d){return this.Ku(d,null)},
ck4(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Ku=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.U(p).k("X<1>")
k=A.A(new A.X(p,new B.dYp(s),o),o.k("K.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.zK.co().apB(!0,C.a2I,!1),$async$Ku)
case 10:r=g
if(r==null||J.ca(r.a)){x=1
break}x=11
return A.b(s.uN(new B.dYq(l,s,r),"Preparing\u2026"),$async$Ku)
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
return A.b(B.bGI(p,l,e,s.a.c),$async$Ku)
case 12:m=g
if(s.c==null){x=1
break}if(m)s.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Ku,w)},
JB(d){return this.c2n(d)},
c2n(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$JB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=C.a.i(d)
q=r.toUpperCase()
x=C.a.Y(q,"NGMYDOCRCV|")||C.a.Y(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.hYp(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b3R(t),$async$JB)
case 8:x=6
break
case 7:u.iC("Invalid My Code QR.")
case 6:x=1
break
case 4:s=A.ag("^\\d{6}$",!0,!1,!1,!1)
if(s.b.test(r)){u.iC("NGMY Transfer is no longer available. Use My Code or Share via QR.")
x=1
break}x=C.a.Y(d,"NGMYDOCSYNC3|")||C.a.Y(d,"NGMYDOCSYNC3|z|")?9:10
break
case 9:x=11
return A.b(u.uN(new B.dYj(u,d),"Receiving video\u2026"),$async$JB)
case 11:x=1
break
case 10:x=12
return A.b(u.uN(new B.dYk(u,d),"Receiving\u2026"),$async$JB)
case 12:case 1:return A.h(v,w)}})
return A.i($async$JB,w)},
Fu(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Fu=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.Hv()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.ais(t),$async$Fu)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.JB(s),$async$Fu)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a8(t,!1).cf(A.ek(new B.dYu(u),!1,null,y.N)),$async$Fu)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uM(),$async$Fu)
case 10:x=1
break
case 9:x=11
return A.b(u.JB(C.a.i(r)),$async$Fu)
case 11:case 1:return A.h(v,w)}})
return A.i($async$Fu,w)},
aji(d){return this.cwa(d)},
cwa(d){var x=0,w=A.j(y.H),v=this
var $async$aji=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dYt(v,d),"Saving\u2026"),$async$aji)
case 2:return A.h(null,w)}})
return A.i($async$aji,w)},
Kb(d){return this.bP8(d)},
bP8(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$Kb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.m3(s,"Cancel","Delete",d.b+"\n\nRemoves it from this device and clears any shared cloud copy.","Delete this file?"),$async$Kb)
case 3:if(!f){x=1
break}s=d.x
t=C.a.i(s==null?"":s)
x=t.length!==0?4:5
break
case 4:x=6
return A.b(B.cf5(t),$async$Kb)
case 6:case 5:s=d.a
x=7
return A.b(B.FA(u.a.c,s),$async$Kb)
case 7:u.r.U(0,s)
x=8
return A.b(u.uM(),$async$Kb)
case 8:case 1:return A.h(v,w)}})
return A.i($async$Kb,w)},
ak4(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ak4=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a2W(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dYO(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$ak4)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ahp()
break
case"import":u.adz()
break}case 1:return A.h(v,w)}})
return A.i($async$ak4,w)},
cbI(d){var x=d.c
if(C.a.Y(x,"video/")||d.n_(D.n1))return C.r9
if(C.a.Y(x,"image/")||d.n_(D.Tg))return C.x3
if(C.a.q(x,"pdf"))return S.Id
return D.arE},
C(d){var x,w,v=this,u=null,t=B.a2W(d),s=t.a,r=s[0],q=s[3],p=A.aK(u,u,u,u,C.a4A,u,u,u,new B.dYZ(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aK(u,u,u,u,D.c05,u,u,u,v.e?u:v.gcjL(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcxE()
n.push(A.aK(u,u,u,u,A.W(v.r.a===x?D.bVh:E.as7,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aK(u,u,u,u,C.a4r,u,u,u,v.e?u:v.gcbJ(),u,u,u,u,"Scan QR",u))
n.push(A.aK(u,u,u,u,C.oI,u,u,u,v.e?u:v.gb4S(),u,u,u,u,"Upload files",u))
n.push(A.aK(u,u,u,u,D.c1P,u,u,u,v.e?u:new B.dZ_(v),u,u,u,u,"More options",u))
q=A.fe(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lP(u,new B.dZ0(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.dt(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([p.j(A.Q(d).ax.a===C.H?0.18:0.12),s[5].j(0)],n),u,u),C.a7),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.dt(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([C.ax.j(A.Q(d).ax.a===C.H?0.12:0.08),C.ax.j(0)],n),u,u),C.a7),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.kk(s[1].j(0.5),u,C.ax,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aBz(C.jA,s,!0,t,w?u:v.gcAz(),u),1)
x.push(new A.C(C.anx,A.lA(new B.dZ1(),A.B(A.a([s,C.ar,A.E(new B.aBz(C.tl,"Export",!1,t,w?u:v.gbSZ(),u),1)],o),C.m,u,C.e,C.j,0,u,u),C.cn,C.iy,u,u,new A.bp(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.bgc(t,v.e?u:v.gb4S(),u)
else s=A.kl(!0,u,u,new B.dZ2(v,t),s,u,D.bG3,u,u,!1,!1)
x.push(A.E(s,1))
return A.cc(q,r,new A.an(C.a0,u,C.ac,C.t,A.a([p,n,A.x(x,C.m,u,C.e,C.j,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aBz.prototype={
C(d){var x,w,v,u=this,t=null,s=A.p(16)
if(u.e){x=A.br(C.ax,t,t,0,C.c,t,C.td,t,new A.bc(s,C.a1),t,t,t)
return A.dp(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cl,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dq(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.td,t,new A.bc(s,C.a1),new A.az(v,1,C.r,-1),t,t,t,t)
return A.eh(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fc,t,t,t),u.r,v)}}
B.bgc.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.ax.j(0.16)],y.O),t=A.M(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.lA(new B.de8(),new A.C(E.a1Q,A.x(A.a([A.lA(new B.de9(),A.r(x,A.W(C.zy,v[5],x,x,x,36),C.f,x,x,new A.q(x,x,t,x,x,new A.ab(C.aC,C.aG,C.x,u,x,x),C.a7),x,88,x,x,x,x,x,88),C.ej,C.hN,x,x,new A.bp(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.Y,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.n(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dp(C.oI,x,D.heD,this.d,A.br(C.ax,x,x,x,C.c,x,Y.a1M,x,new A.bc(A.p(16),C.a1),x,x,x))],y.p),C.m,x,C.e,C.O,0,C.p),x),C.cn,C.H3,x,x,new A.bp(0,1,w),s),x,x,x)}}
B.adS.prototype={
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.d,h=i.w,g=C.a.i(h==null?"":h).toUpperCase()
h=A.dE(0,0,0,380+C.n.D(k.c*45,0,360),0,0)
x=k.f.a
w=x[2]
v=A.p(18)
u=k.e
t=u?C.ax.j(0.85):x[1]
s=u?1.5:1
r=A.p(18)
q=A.p(14)
p=i.c
o=!C.a.Y(p,"video/")
if(!o||i.n_(D.n1))p=D.dyy
else{p=C.a.Y(p,"image/")||i.n_(D.Tg)
n=y.O
p=p?A.a([C.cW,C.ax],n):A.a([C.bk.j(0.85),C.ax.j(0.7)],n)}p=A.r(j,A.W(k.w,C.c,j,j,j,22),C.f,j,j,new A.q(j,j,j,q,j,new A.ab(C.aC,C.aG,C.x,p,j,j),C.o),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.n(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.garZ()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n_(D.n1))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bb,A.E(A.x(A.a([q,C.at,A.c(C.d.aK(n," \xb7 "),j,2,C.a2,j,j,j,A.n(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.j,0,C.p),1)],l)
if(m)l.push(A.aK(j,j,j,j,A.W(C.h4,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cu))
if(!(!o||i.n_(D.n1)))l.push(A.h8O(C.ax,!1,j,j,j,!1,j,j,new B.dev(k),j,j,new A.bc(A.p(5),C.a1),j,j,!1,u))
x=A.W(C.pM,x[4],j,j,j,j)
l.push(A.aK(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cu))
return A.lA(new B.dew(),new A.C(C.ed,A.aI(!1,C.a4,!0,j,A.aM(!1,r,!0,new A.C(C.amY,A.B(l,C.m,j,C.e,C.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.bc(v,new A.az(t,s,C.r,-1)),j,j,C.aj),j),C.cn,h,new A.b9("docshare_row_"+i.a,y.aw),j,new A.bp(0,1,y.X),y.i)}}
B.a_Q.prototype={
S(){return new B.aBE()},
gd3(){return this.c}}
B.aBE.prototype={
a1(){this.a3()
this.z4()},
t(){B.hYE(this.e)
this.a4()},
z4(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$z4=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p={}
o=s.a
x=7
return A.b(B.t7(o.c,o.d),$async$z4)
case 7:r=e
if(s.c==null){x=1
break}p.a=null
if(r!=null&&!C.aH.gar(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.hYH(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.hYG(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.des(s))
x=1
break}s.l(new B.det(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ac(l)
if(s.c==null){x=1
break}s.l(new B.deu(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z4,w)},
a3E(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a3E=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.d
x=q==null?3:4
break
case 3:t=u.a
x=5
return A.b(B.t7(t.c,t.d),$async$a3E)
case 5:q=e
case 4:if(q==null||q.length===0){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fzY)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.ajk(q,s,t.length===0?"image/jpeg":t,null,s),$async$a3E)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a3E,w)},
c2g(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.kF(u,C.A,v,new B.deq(w,t),C.hl,C.dP,!0,v,v,v,v)
else if(t!=null&&!C.aH.gar(t))x=A.hb(t,C.A,v,new B.der(w),C.hl,C.dP,!0,v,!1,v,v)
else return C.bL
return A.wp(C.ae,x,!0,4,0.5,v)},
C(d){var x,w,v=this,u=null,t=B.a2W(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.n(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aK(u,u,u,u,C.Dz,u,u,u,v.gb8x(),u,u,u,u,"Share / save",u))
r=A.fe(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.FR
else{q=v.r
if(q!=null)t=new A.C(C.eA,A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c9(w,".heic")||C.a.c9(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eA,A.x(A.a([A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aO,A.dp(C.Dz,u,D.fYl,v.gb8x(),A.br(C.ax,u,u,u,u,u,u,u,u,u,u,u))],p),C.m,u,C.e,C.O,0,C.p),u)
t=p}else t=v.c2g()}return A.cc(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a_N.prototype={
S(){return new B.aBB(A.a4W(),C.bA,C.bA)},
gd3(){return this.c}}
B.aBB.prototype={
a1(){var x,w,v=this
v.a3()
x=v.d
w=x.CW
new A.fE(w,A.a0(w).k("fE<1>")).iO(new B.de5(v))
x.gcXX().iO(new B.de6(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fE(x,A.a0(x).k("fE<1>"))}if(x==null)x=C.be8
x.iO(new B.de7(v))
v.z4()},
z4(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$z4=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.t7(p.c,p.d),$async$z4)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.ddZ(s))
x=1
break}x=8
return A.b(s.d.u2(0,new A.a5b(r,s.a.d.c)),$async$z4)
case 8:if(s.c==null){x=1
break}s.l(new B.de_(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
if(s.c==null){x=1
break}s.l(new B.de0(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z4,w)},
a0c(){var x=0,w=A.j(y.H),v=this,u
var $async$a0c=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.ht(0),$async$a0c)
case 5:x=3
break
case 4:x=6
return A.b(u.iS(0),$async$a0c)
case 6:case 3:return A.h(null,w)}})
return A.i($async$a0c,w)},
aW5(d){var x=d.a
return C.a.b3(C.n.v(C.n.aq(x,6e7)%60),2,"0")+":"+C.a.b3(C.n.v(C.n.aq(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a4()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a2W(d),m=C.n.aq(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.fe(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.n(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.FR
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.r(o,D.bWi,C.f,o,o,new A.q(o,o,o,A.p(24),o,M.Rb,C.o),o,88,o,o,o,o,o,88)
t=A.lz(C.ax,o,o,o,m,0,o,new B.de1(p),C.n.D(C.n.aq(p.w.a,1000),0,m))
x=A.c(p.aW5(p.w)+" / "+p.aW5(p.x),o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a6,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.br(C.ax,o,o,o,o,D.fwp,o,o,o,o,o,o)
r=p.f
q=A.W(r?K.v4:C.fO,o,o,o,o,o)
x=A.x(A.a([u,C.lR,t,x,C.dr,A.dp(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcbM(),s)],y.p),C.m,o,C.e,C.O,0,C.p)}}return A.cc(v,w,A.at(new A.C(C.pz,x,o),o,o,o),o,!1,!1,o,o)}}
B.QT.prototype={
S(){return new B.aBH()},
gd3(){return this.c}}
B.aBH.prototype={
a1(){this.a3()
this.QY()},
QY(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$QY=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.haZ(o.c,o.d,new B.deJ(s)),$async$QY)
case 7:r=e
if(r==null||r.length===0){s.l(new B.deK(s))
x=1
break}s.e=r
q=Q.ilb(r)
if(q==null){s.l(new B.deL(s))
x=1
break}s.d=q
q.aV(0,s.gb3E())
x=8
return A.b(q.j4(0).d4(0,C.nB),$async$QY)
case 8:if(s.c==null){x=1
break}s.l(new B.deM(s))
x=9
return A.b(q.qF(0),$async$QY)
case 9:q.um(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
if(s.c==null){x=1
break}s.l(new B.deN(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$QY,w)},
ci3(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.deO(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Ef(0,x.gb3E())
w=x.d
if(w!=null)w.t()
B.ivU(x.e)
x.a4()},
afP(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afP=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1N(u.c,u.d),$async$afP)
case 2:t=e
u=v.c
if(u!=null)u.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$afP,w)},
C(d){var x,w,v,u=this,t=null,s=B.a2W(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.n(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.fe(A.a([A.aK(t,t,t,t,C.nT,t,t,t,u.gcbG(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ii(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.FR
else{q=u.r
if(q!=null)s=new A.C(C.eA,A.c(q,t,t,t,t,t,t,A.n(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.ajI(q)
q=q.f
w=q?0:0.85
v=A.p(50)
s=new A.h5(x,new A.an(C.A,t,C.ac,C.t,A.a([new A.AQ(s,t),A.ay(t,A.xA(A.r(t,A.W(q?K.v4:C.fO,C.c,t,t,t,48),C.f,t,t,new A.q(C.b9,t,t,v,t,t,C.o),t,t,t,t,C.bR,t,t,t),C.b4,C.a4,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.deQ(u),t,t,t,t,t,t,!1,C.a3)],o),t),t)}else s=C.bL}}return A.cc(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a_S.prototype={
S(){return new B.aBF(new A.cA(null,y.A))}}
B.aBF.prototype={
gcJL(){var x,w,v=this.a
if(v.e!==D.Ux)return null
x=C.a.i(v.c)
if(!C.a.Y(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aZ(x,13))
if(C.a.Y(w,"WR"))return w
return null},
gcJk(){var x,w,v=this.a
if(v.e!==D.Ay)return null
x=C.a.i(v.c)
if(!C.a.Y(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aZ(x,13))
if(C.a.Y(w,"VT"))return w
return null},
a1(){var x,w,v=this
v.a3()
x=v.gcJL()
if(x!=null){v.S5(x)
v.e=A.dD(U.Cx,new B.deF(v,x))}w=v.gcJk()
if(w!=null){v.S4(w)
v.f=A.dD(C.fM,new B.deG(v,w))}},
t(){var x=this.e
if(x!=null)x.a5(0)
x=this.f
if(x!=null)x.a5(0)
this.a4()},
S4(d){return this.cp7(d)},
cp7(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$S4=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.art(d),$async$S4)
case 3:t=f
x=4
return A.b(B.cfo(d),$async$S4)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.dex(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$S4,w)},
S5(d){return this.cp8(d)},
cp8(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$S5=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.fZa(d),$async$S5)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bEC(t),$async$S5)
case 4:if(u.c==null){x=1
break}u.l(new B.dey(u))
u.c.L(y.q).f.T(D.aWm)
case 1:return A.h(v,w)}})
return A.i($async$S5,w)},
gc7E(){switch(this.a.e.a){case 1:return"Share QR"
case 2:return"Instant restore"
case 0:return"Direct transfer"
case 3:return"Direct link"
case 4:return"Video share"}},
gcbH(){switch(this.a.e.a){case 1:return"Receiver scans once \u2014 files restore to their Doc Share library."
case 2:return"Receiver scans once \u2014 files restore instantly."
case 0:return"Keep this screen open until the other phone finishes. They scan with Doc Share \u2192 Scan QR."
case 3:return"Receiver scans this QR. Connection completes automatically when they accept."
case 4:return this.w?"Video is ready. Receiver scans with Doc Share \u2192 Scan QR.":"Uploading video to cloud\u2026 keep this screen open until ready."}},
a3n(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a3n=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(!A.Hv()){t=u.c
if(t!=null)t.L(y.q).f.T(D.fD4)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a8(t,!1).cf(A.ek(new B.dez(),!1,null,y.N)),$async$a3n)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bEC(s),$async$a3n)
case 4:t=u.c
if(t!=null)t.L(y.q).f.T(D.aWm)
case 1:return A.h(v,w)}})
return A.i($async$a3n,w)},
abu(d){return this.bML(d)},
bML(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abu=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.h0(new A.fS(C.d.aK(t,", "))),$async$abu)
case 3:if(d.e!=null){t=d.L(y.q).f
t.T(A.b6(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$abu,w)},
afN(d){return this.bMu(d)},
bMu(d){var x=0,w=A.j(y.H),v=this
var $async$afN=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.h0(new A.fS(v.a.c)),$async$afN)
case 2:if(d.e!=null)d.L(y.q).f.T(D.fAr)
return A.h(null,w)}})
return A.i($async$afN,w)},
a3h(d){return this.cwb(d)},
cwb(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a3h=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.aql(s.d,4),$async$a3h)
case 7:r=f
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rB(r,"ngmy_doc_share_qr.png"),$async$a3h)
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
return A.i($async$a3h,w)},
gaZu(){var x,w=this.a
if(w.e!==D.JI)return null
x=C.a.i(w.c)
if(C.a.Y(x,"N2|"))return C.a.i(C.a.aZ(x,3))
if(C.a.Y(x,"http://")||C.a.Y(x,"https://"))return x
if(C.a.Y(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aZ(x,13))
return null},
abr(d){return this.bME(d)},
bME(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abr=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gaZu()
if(t==null){x=1
break}x=3
return A.b(A.h0(new A.fS(C.a.Y(t,"http")?t:"N2|"+t)),$async$abr)
case 3:if(d.e!=null)d.L(y.q).f.T(D.fC5)
case 1:return A.h(v,w)}})
return A.i($async$abr,w)},
afO(){var x=0,w=A.j(y.H),v=this,u
var $async$afO=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.WB(),$async$afO)
case 2:u=v.c
if(u!=null)A.a8(u,!1).P(null)
return A.h(null,w)}})
return A.i($async$afO,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a2W(d),i=m.a,h=i.c
if(h.length>48)h=C.a.av(h,0,44)+"\u2026"
i=i.e
i=i!==D.JI&&i!==D.Ux&&i!==D.Ay
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.n(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.fe(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.JI||t===D.Ux||t===D.Ay?l:A.aK(l,l,l,l,C.lJ,l,l,l,m.gb1E(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.p(24)
r=A.M(C.ax.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.Q,A.r0(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.bI,A.c(""+q.d+" file(s) \xb7 "+m.gc7E(),l,l,l,l,l,l,A.n(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.JI){t=C.ax.j(0.12)
o=A.p(20)
C.d.u(q,A.a([C.Q,A.r(l,A.c(k,l,l,l,l,l,l,A.n(l,l,C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(t,l,l,o,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}q.push(C.aO)
q.push(A.c(m.gcbH(),l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aK(t,", ")
C.d.u(q,A.a([C.Y,A.c(t,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.P,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c5B,D.h6I,new B.deA(m,d),l)],p))}if(m.a.e===D.JI&&m.gaZu()!=null)C.d.u(q,A.a([C.Y,A.c("Code: "+h,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a6,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c29,D.h3w,new B.deB(m,d),l)],p))
if(m.a.e===D.Ay){x=(m.w?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a7(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.Q,A.r(l,A.c(o,l,l,l,l,l,l,A.n(l,l,m.w?C.FV:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}if(m.a.e===D.Ux){x=(m.r?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.Q,A.r(l,A.c(n,l,l,l,l,l,l,A.n(l,l,o?C.FV:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l),C.ad,A.dp(D.bYM,l,D.h9G,m.gcwz(),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pT(i,A.cc(v,w,new A.C(C.ag,A.x(A.a([A.E(A.r(l,A.x(q,C.m,l,C.bd,C.j,0,C.p),C.f,l,l,new A.q(u,l,r,s,l,l,C.o),l,l,l,l,C.ag,l,l,1/0),1),C.ad,A.B(A.a([A.E(A.eh(I.Dx,l,C.WU,new B.deC(m,d),l),1),C.ar,A.E(A.dp(C.zV,l,C.acI,new B.deD(m,d),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.m,l,C.e,C.j,0,l,l),C.Q,new A.a6(1/0,l,A.bR(T.Fb,l,m.gb1E(),A.br(C.bk,l,l,l,l,C.iV,l,l,l,l,l,l)),l)],p),C.m,l,C.e,C.j,0,C.p),l),l,!1,!1,l,l),new B.deE(),y.C)}}
B.adQ.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.n(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.p(16),u=y.p
v=A.cf(A.x(A.a([w,C.aO,A.r(x,A.r0(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.q(C.c,x,x,v,x,x,C.o),x,x,x,x,C.bH,x,x,x)],u),C.m,x,C.e,C.O,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.es(A.a([A.bR(C.Bb,x,new B.ddY(d),x)],u),x,x,C.nl,v,x,x,x,x,D.fXl,x)}}
B.a_M.prototype={
S(){return new B.aBA(A.Ci(C.Cq,C.pf,C.xo))}}
B.aBA.prototype={
t(){this.d.t()
this.a4()},
azy(d){var x,w,v,u,t
if(this.e)return
for(x=d.a,w=x.length,v=0;v<w;++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(C.a.Y(t,"NGMYDOCSYNC3A|")){this.e=!0
x=this.c
x.toString
A.a8(x,!1).P(t)
return}}},
C(d){var x=null
return A.cc(A.fe(x,x,x,!0,!0,C.w,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.h41,x,x,x,1,x,!0),C.w,A.Ch(this.d,C.c0,this.gazx()),x,!1,!1,x,x)}}
B.a_T.prototype={
S(){return new B.aBG(A.Ci(C.Cq,C.pf,C.xo))},
gd3(){return this.c}}
B.aBG.prototype={
c3i(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.Y(x,"NGMYDOCSYNC")||C.a.Y(x,"N2|")||C.a.Y(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ahQ(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ahQ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.MX("text/plain"),$async$ahQ)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.L(y.q).f.T(D.fD_)
x=1
break}s=u.c
if(s!=null)A.a8(s,!1).P(t)
case 1:return A.h(v,w)}})
return A.i($async$ahQ,w)},
ach(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$ach=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hJ8(p,!0),$async$ach)
case 3:t=e
p=t==null
s=B.a8G(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.L(y.q).f.T(D.fzy)
x=1
break}p=u.c
if(p!=null)A.a8(p,!1).P(s)
case 1:return A.h(v,w)}})
return A.i($async$ach,w)},
t(){this.d.t()
this.a4()},
azy(d){var x,w,v,u,t,s=this
if(s.e)return
for(x=d.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(!s.c3i(t))continue
s.e=!0
x=s.c
x.toString
A.a8(x,!1).P(t)
return}},
C(d){var x,w=this,v=null,u=A.aK(v,v,v,v,F.at5,v,v,v,w.gbSs(),v,v,v,v,"Enter QR share code",v),t=A.aK(v,v,v,v,F.a4x,v,v,v,w.gcmD(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.fe(A.a([u,t,A.aK(v,v,v,v,A.W(w.f?C.r3:R.Qi,v,v,v,v,v),v,v,v,new B.deI(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.w,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.haB,v,v,v,1,v,!0)
u=A.Ch(w.d,C.c0,w.gazx())
x=A.p(20)
return A.cc(t,C.w,new A.an(C.a0,v,C.ac,C.t,A.a([u,A.at(A.r(v,v,C.f,v,v,new A.q(v,v,A.M(C.bk,C.r,4),x,v,v,C.o),v,300,v,v,v,v,v,300),v,v,v),D.eLZ],s),v),v,!1,!1,v,v)}}
B.bgd.prototype={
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
return A.aI(!1,C.a4,!0,r,A.aM(!1,w,!0,new A.C(C.a1W,A.B(A.a([u,C.bb,A.E(A.x(t,C.B,r,C.e,C.j,0,C.p),1),A.W(C.eS,s.f.a[4],r,r,r,22)],v),C.m,r,C.e,C.j,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.aj)}}
B.ab1.prototype={
a8(){return"RTCDataChannelState."+this.b}}
B.PC.prototype={
a8(){return"RTCSignalingState."+this.b}}
B.YL.prototype={
a8(){return"RTCIceGatheringState."+this.b}}
B.PB.prototype={
a8(){return"RTCPeerConnectionState."+this.b}}
B.G3.prototype={
a8(){return"RTCIceConnectionState."+this.b}}
B.csQ.prototype={}
B.G2.prototype={}
B.ab0.prototype={}
B.avP.prototype={}
B.YM.prototype={}
var z=a.updateTypes(["ax<~>()","P(jN)","m(jN)","Ws(a_)","~()","a_P(a_)","G(G,jN)","QT(a_)","~(lI)","cw(G2)","ax<jN?>(@)","Wq(a_)","Wu(a_)","C(jN)","jN(@)","a7<m,@>(jN)","a_O(a_)","Wr(a_)","a_Q(a_)","a_N(a_)","a_S(a_)","adQ(a_)","af<jN>()","a_T(a_)","adS(a_,G)","a_M(a_)","a7<m,aE>(jN)","cw(YL)","cw(ab0)","ax<cw>(G2)"])
B.csM.prototype={
$1(d){var x=this.a
x.x=D.aT_
x.y.K(0,D.aT_)},
$S:73}
B.csN.prototype={
$1(d){var x=this.a
x.x=D.aSZ
x.y.K(0,D.aSZ)},
$S:73}
B.csO.prototype={
$1(d){var x=this.a
x.ajb(A.a3G(d.data)).bF(new B.csL(x),y.b)},
$S:73}
B.csL.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.csP.prototype={
$1(d){},
$S:73}
B.csS.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.i2b(d.channel))},
$S:16}
B.csT.prototype={
$1(d){},
$S:16}
B.csU.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.iml(w.iceConnectionState)
x.cx=w
if($.hkJ())switch(w.a){case 0:x.cy=D.aT4
break
case 1:x.cy=D.aT5
break
case 3:x.cy=D.aT6
break
case 5:x.cy=D.aT2
break
case 6:x.cy=D.aT3
break
case 7:x.cy=D.aal
break
default:break}},
$S:108}
B.csV.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.imm(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:108}
B.csW.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.ixt(w.signalingState)},
$S:108}
B.csX.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.ivD(w.connectionState)},
$S:108}
B.csY.prototype={
$1(d){},
$S:108}
B.csZ.prototype={
$1(d){},
$S:16}
B.fxc.prototype={
$1(d){var x=y.F.a(new A.qH([],[]).og(d.target.result,!1)),w=C.wF.q(x.objectStoreNames,"blobs")
if(!w)C.wC.GT(x,"blobs")},
$S:164}
B.fYg.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xf.fv(this.b)
$.eJ.mT()
this.c.$1(d)},
$S:448}
B.fYi.prototype={
$1(d){return this.a.$1(B.ibD(this.b,this.c))},
$S:27}
B.fYh.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:27}
B.fYf.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.fYv.prototype={
$1(d){var x=this
return B.hx2(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fYw.prototype={
$1(d){var x=this
return B.hx2(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fzM.prototype={
$1(d){var x=this
return B.cf_(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.deg.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.ded.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cf_(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.def.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cf_(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.dee.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cf_(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.dei.prototype={
$4(d,e,f,g){var x=null
return A.k5(A.B(A.a([A.aK(x,x,x,x,D.bXo,x,x,x,new B.deh(d),x,x,x,x,x,x),A.E(A.FQ(D.SZ,!0,x,!1,C.a3J,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.m,x,C.e,C.j,0,x,x),D.SZ,x,g,C.aox,0,e,f)},
$C:"$4",
$R:4,
$S:413}
B.deh.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fBU.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.f1,y.m).w,t=this.a,s=t?C.BX:C.c,r=A.p(28),q=A.r(v,D.bzX,C.f,v,v,D.b9u,v,v,v,v,D.aof,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aQ
o=A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),p,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c0G,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aQ
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.r(v,A.x(A.a([q,new A.C(C.CM,A.x(A.a([o,C.ad,A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),x,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.atk,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v),C.bI,A.B(A.a([A.E(A.ec(C.dF,new B.fBS(d),v),1),C.ar,A.E(A.bR(D.h2x,v,new B.fBT(p,x,d),A.br(C.b5,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.m,v,C.e,C.j,0,v,v)],w),C.m,v,C.e,C.j,0,C.p),v)],w),C.m,v,C.e,C.O,0,C.p),C.f,v,v,new A.q(s,v,v,r,v,v,C.o),v,v,v,C.H9,v,v,v,v),v)},
$S:68}
B.fBS.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fBT.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.L(y.q).f.T(D.fAI)
return}x=w.b.a.a
A.a8(w.c,!1).P(new B.aEb(v,x))},
$S:0}
B.fCn.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.f1,y.m).w,u=x.a,t=u?C.BX:C.c,s=A.p(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.r(w,A.x(A.a([A.r(w,D.bzO,C.f,w,w,D.baW,w,w,w,w,D.aof,w,w,1/0),new A.C(C.CM,A.x(A.a([A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),r,w,w,w,w,w,2,B.hgm(u,"Organization name",C.HL,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),q,w,w,w,w,w,2,B.hgm(u,"Access code",C.mi,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),p,w,w,w,w,w,2,B.hgm(u,"Member password",C.Dw,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.bI,A.bR(D.haI,w,new B.fCm(r,q,p,d),A.br(C.ax,w,w,w,w,C.iV,w,w,w,w,w,w))],o),C.m,w,C.e,C.j,0,C.p),w)],o),C.m,w,C.e,C.O,0,C.p),C.f,w,w,new A.q(t,w,w,s,w,w,C.o),w,w,w,C.H9,w,w,w,w),w)},
$S:68}
B.fCm.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.L(y.q).f.T(D.fAN)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a8(v.d,!1).P(new B.aHh(u,x,w))},
$S:0}
B.ceR.prototype={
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
p=C.a.Y(j,"http")?A.cI(j,0,null):s.b.aW(j)
u=4
x=7
return A.b(A.uz(p,null).d4(0,C.a1_),$async$$1)
case 7:o=f
if(o.b!==200||o.w.length===0){v=null
x=1
break}l=new Uint8Array(A.c8(o.w))
k=s.d
k=k.length!==0?k:null
x=8
return A.b(B.Cw(l,s.c,k,q,r,"Received via QR"),$async$$1)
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
B.ceX.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.ceY.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.ceZ.prototype={
$1(d){return d.b},
$S:z+2}
B.ceT.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.ceU.prototype={
$1(d){return d.b},
$S:z+2}
B.ceS.prototype={
$1(d){return A.a4(y.f.a(d),y.N,y.z)},
$S:15}
B.ceV.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.ceW.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.fYt.prototype={
$1(d){return new B.Wq(this.a,null)},
$S:z+11}
B.fYu.prototype={
$1(d){return new B.Wu(this.a,this.b,this.c,null)},
$S:z+12}
B.dXX.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.dZ5.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.dZ6.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.dZ7.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dZ4(x,d))},
$S:2}
B.dZ4.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dZ8.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dZ9.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.dZa.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.dZb.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dZc.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.dZd.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dZg.prototype={
$3(d,e,f){return A.d0(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:90}
B.dZe.prototype={
$1(d){var x=this.a
return x.f?null:x.a0b()},
$S:2}
B.dZf.prototype={
$1(d){var x,w,v=null,u=A.p(11),t=C.ax.j(this.a?0.22:0.12),s=d.c
if(C.a.Y(s,"image/")||d.n_(D.Tg))s=C.x3
else s=C.a.Y(s,"video/")||d.n_(D.n1)?C.r9:D.arE
x=this.b.a
w=y.p
return new A.C(C.jY,A.B(A.a([A.r(v,A.W(s,C.ax,v,v,v,18),C.f,v,v,new A.q(t,v,v,u,v,v,C.o),v,36,v,v,v,v,v,36),C.ar,A.E(A.x(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.n(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.garZ(),v,v,v,v,v,v,A.n(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.j,0,C.p),1)],w),C.m,v,C.e,C.j,0,v,v),v)},
$S:z+13}
B.dXY.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dXZ.prototype={
$0(){return this.a.r=!1},
$S:0}
B.cf0.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:94}
B.cf1.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:94}
B.fZt.prototype={
$2(d,e){return e===this.a},
$S:262}
B.fua.prototype={
$1(d){return J.l(d)},
$S:14}
B.fA_.prototype={
$1(d){var x=this.b
B.i9p(C.HA.ga7Z(this.a)).bF(x.gCN(x),y.H)},
$S:128}
B.fA0.prototype={
$1(d){return this.a.dg(0,null)},
$S:128}
B.fA1.prototype={
$0(){return null},
$S:11}
B.cff.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fA2.prototype={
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
return new B.jN(o,x,w,v,u,t,s,r,p==null?q:J.l(p))},
$S:z+14}
B.fEq.prototype={
$1(d){return d.aj()},
$S:z+15}
B.fye.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fyf.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.cfk.prototype={
$1(d){return C.a.Y(d.c,"video/")||d.n_(D.n1)},
$S:z+1}
B.h2P.prototype={
$1(d){return new B.a_O(this.a,null)},
$S:z+16}
B.dec.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fV()},
$S:7}
B.dea.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a8(w,!1).P(x)
return null},
$S:2}
B.deb.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZ3.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a2q()},
$S:12}
B.dYr.prototype={
$0(){var x=J.bHN(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYs.prototype={
$0(){var x=J.bHN(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dY0.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dY_(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGy(this.c)}},
$S:0}
B.dY_.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dY1.prototype={
$0(){var x=J.bHN(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dY6.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dY5(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGy(this.c)}},
$S:0}
B.dY5.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dYS.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.dYT.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.dYo.prototype={
$1(d){return new B.Wr(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.dYl.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.Jk(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.Wv(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uM(),$async$$0)
case 5:s=J.a2(t)
x=s.gck(t)?6:7
break
case 6:x=8
return A.b(r.a2B(s.gI(t)),$async$$0)
case 8:case 7:r.iC(s.gar(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dY4.prototype={
$1(d){this.a.adD(d,"No files selected.","Added")},
$S:448}
B.dYw.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a6(0)
else w.u(0,new A.O(x,new B.dYv(),A.U(x).k("O<1,m>")))},
$S:0}
B.dYv.prototype={
$1(d){return d.a},
$S:z+2}
B.dYa.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.zK.co().cZW(C.a2I,!0),$async$$0)
case 7:r=e
o=r
q=o==null?null:J.eD(o.a)
o=q
if((o==null?null:o.c)!=null){o=q.c
o.toString
o=!C.aH.gar(o)}else o=!1
if(o){o=q.c
o.toString
k=A.k9(o,0,null)}u=2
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
if(!C.a.q(m,"ngmyDocShareBundle")&&!C.a.Y(m,"NGMYDOCSYNC")&&!C.a.Y(m,"{")){s.a.iC("That is a regular file. Tap + Add to upload photos, videos, or documents.")
x=1
break}o=s.a
x=8
return A.b(B.ars(null,m,o.a.c),$async$$0)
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
B.dYP.prototype={
$1(d){return new B.QT(this.a.a.c,this.b,null)},
$S:z+7}
B.dYQ.prototype={
$1(d){return new B.a_Q(this.a.a.c,this.b,null)},
$S:z+18}
B.dYR.prototype={
$1(d){return new B.a_N(this.a.a.c,this.b,null)},
$S:z+19}
B.dYm.prototype={
$1(d){return new B.QT(this.a.a.c,this.b,null)},
$S:z+7}
B.dYn.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.dYI.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.Jk(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a8I(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iC("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.csC(),$async$$0)
case 5:x=6
return A.b(p.uM(),$async$$0)
case 6:r=A.U(t).k("O<1,m>")
r=new A.O(new A.O(t,new B.dYE(p),r),new B.dYF(),r.k("O<ak.E,m>")).c_(0,new B.dYG())
q=A.A(r,r.$ti.k("K.E"))
t=p.c
t.toString
x=7
return A.b(A.a8(t,!1).cf(A.ek(new B.dYH(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.r7(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.WB(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYE.prototype={
$1(d){var x=this.a,w=C.d.bp(x.d,new B.dYD(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.dYD.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dYF.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.dYG.prototype={
$1(d){return d.length!==0},
$S:3}
B.dYH.prototype={
$1(d){var x=this.a
return new B.a_S(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.dYJ.prototype={
$1(d){return d.a},
$S:z+2}
B.dYK.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dYC.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.ax.j(0.35),q=A.at(A.r(v,v,C.f,v,v,new A.q(t[4].j(0.35),v,v,A.p(99),v,v,C.o),v,4,v,C.lF,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.n(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.garZ(),v,v,v,v,v,v,A.n(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.Y(p.c,"video/")
w=!x||p.n_(D.n1)?C.tn:C.nQ
p=!x||p.n_(D.n1)?"Play video":"View"
return new A.bQ(new A.q(s,v,new A.bE(new A.az(r,1,C.r,-1),C.a1,C.a1,C.a1),C.lx,v,v,C.o),C.bl,A.bo(!0,new A.C(C.CJ,A.x(A.a([q,o,t,C.ay,B.a_R(!1,u,!1,w,p,new B.dYx(d),v),B.a_R(!1,u,!1,C.jA,"Share via QR",new B.dYy(d),"Letters/numbers QR code"),B.a_R(!1,u,!1,D.a3O,"Send to their Code",new B.dYz(d),"Enter someone else's personal code"),B.a_R(!1,u,!1,C.hz,"Download / save",new B.dYA(d),v),C.ak,B.a_R(!1,u,!0,C.ex,"Delete",new B.dYB(d),v)],y.p),C.al,v,C.e,C.O,0,C.p),v),!0,!1,C.ae,!0,!0),v)},
$S:725}
B.dYx.prototype={
$0(){A.a8(this.a,!1).P("view")
return null},
$S:0}
B.dYy.prototype={
$0(){A.a8(this.a,!1).P("qr")
return null},
$S:0}
B.dYz.prototype={
$0(){A.a8(this.a,!1).P("send_my_code")
return null},
$S:0}
B.dYA.prototype={
$0(){A.a8(this.a,!1).P("save")
return null},
$S:0}
B.dYB.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
B.dY7.prototype={
$1(d){return d.a},
$S:z+2}
B.dY8.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dY9.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a8K(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.LW(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.r7(s.c,s.f),$async$$0)
case 4:u.iC(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dY3.prototype={
$1(d){var x=this.a
x.uN(new B.dY2(x,d,this.b),"Preparing\u2026")},
$S:448}
B.dY2.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iC("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.Wv(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ca(s)){t.iC("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bGI(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYp.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.dYq.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aJ(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gN(s)
x=4
return A.b(B.hb1(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYj.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.Ho(new B.dYf(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iC("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cp(null,null,!1,null,new B.dYg(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.dYh(s))
case 5:x=8
return A.b(r.b.i6(0,C.H0,new B.dYi()),$async$$0)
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
B.dYf.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dYc(x,d,e))},
$S:207}
B.dYc.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dYg.prototype={
$1(d){return new B.adQ(this.a.a,null)},
$S:z+21}
B.dYh.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.dYi.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.dYk.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.Jq(o)!=null?3:4
break
case 3:x=5
return A.b(B.a8y(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b3R(B.Jq(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.ars(new B.dYd(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ca(r)){if(B.hb0(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.Y(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iC(q)
x=1
break}x=10
return A.b(s.uM(),$async$$0)
case 10:o=J.cL(r)
p=o.f5(r,new B.dYe()).gI(0)
s.iC(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYd.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dYb(x,d,e))},
$S:207}
B.dYb.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dYe.prototype={
$1(d){return C.a.Y(d.c,"video/")||d.n_(D.n1)},
$S:z+1}
B.dYu.prototype={
$1(d){return new B.a_T(this.a.a.c,null)},
$S:z+23}
B.dYt.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b1N(u.a.c,v.b),$async$$0)
case 2:t.iC(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYO.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bQ(new A.q(v[2],x,new A.bE(new A.az(C.ax.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.lx,x,x,C.o),C.bl,A.bo(!0,new A.C(C.CJ,A.x(A.a([A.at(A.r(x,x,C.f,x,x,new A.q(v[4].j(0.35),x,x,A.p(99),x,x,C.o),x,4,x,C.lF,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.ay,B.a_R(!0,w,!1,C.mi,"My Code",new B.dYL(d),"Your personal code & QR \u2014 others send docs to you"),B.a_R(!1,w,!1,D.a3O,"Send to their Code",new B.dYM(this.a,d),"Enter someone else's 5-digit code + letter"),B.a_R(!1,w,!1,V.zO,"Import backup",new B.dYN(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.O,0,C.p),x),!0,!1,C.ae,!0,!0),x)},
$S:725}
B.dYL.prototype={
$0(){A.a8(this.a,!1).P("my_code")
return null},
$S:0}
B.dYM.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.bGy()},
$S:0}
B.dYN.prototype={
$0(){A.a8(this.a,!1).P("import")
return null},
$S:0}
B.dZ0.prototype={
$4(d,e,f,g){var x=null
return A.B(A.a([A.JA(D.SZ,x,C.a3J,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.n(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d_(C.d.gH(D.SZ).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.m,x,C.e,C.j,0,x,x)},
$C:"$4",
$R:4,
$S:702}
B.dYZ.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZ_.prototype={
$0(){this.a.ak4()
return null},
$S:0}
B.dZ1.prototype={
$3(d,e,f){return A.d0(A.dT(f,new A.k(0,(1-e)*10)),e)},
$S:90}
B.dZ2.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.adS(e,w,v,this.b,x.e,x.cbI(w),new B.dYV(x,w),new B.dYW(x,v,w),new B.dYX(x,w),new B.dYY(x,w),null)},
$S:z+24}
B.dYV.prototype={
$0(){this.a.ahj(this.b)
return null},
$S:0}
B.dYW.prototype={
$0(){var x=this.a
return x.l(new B.dYU(x,this.b,this.c))},
$S:0}
B.dYU.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.dYX.prototype={
$0(){this.a.Pf(this.b)
return null},
$S:0}
B.dYY.prototype={
$0(){this.a.ajS(this.b)
return null},
$S:0}
B.de8.prototype={
$3(d,e,f){return A.d0(A.dT(f,new A.k(0,(1-e)*18)),e)},
$S:90}
B.de9.prototype={
$3(d,e,f){return A.e0(C.A,f,e,null,null)},
$S:107}
B.dew.prototype={
$3(d,e,f){return A.d0(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:90}
B.dev.prototype={
$1(d){return this.a.y.$0()},
$S:84}
B.des.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.det.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.deu.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.deq.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aH.gar(w))return A.hb(w,C.A,x,new B.deo(this.a),C.hl,C.dP,!0,x,!1,x,x)
$.aU.ry$.push(new B.dep(this.a))
return C.bL},
$S:139}
B.deo.prototype={
$3(d,e,f){$.aU.ry$.push(new B.dem(this.a))
return C.bL},
$S:183}
B.dem.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dej(x))},
$S:7}
B.dej.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dep.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.del(x))},
$S:7}
B.del.prototype={
$0(){return this.a.w=!0},
$S:0}
B.der.prototype={
$3(d,e,f){$.aU.ry$.push(new B.den(this.a))
return C.bL},
$S:183}
B.den.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.dek(x))},
$S:7}
B.dek.prototype={
$0(){return this.a.w=!0},
$S:0}
B.de5.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.de4(x,d))},
$S:1762}
B.de4.prototype={
$0(){return this.a.f=this.b===C.vG},
$S:0}
B.de6.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.de3(x,d))},
$S:7}
B.de3.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.de7.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.de2(x,d))},
$S:7}
B.de2.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ddZ.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.de_.prototype={
$0(){return this.a.e=!1},
$S:0}
B.de0.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.de1.prototype={
$1(d){return this.a.d.Oa(0,A.dE(0,0,0,C.h.R(d),0,0))},
$S:6}
B.deJ.prototype={
$0(){var x=this.a.a
return B.t7(x.c,x.d)},
$S:1763}
B.deK.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.deL.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.deM.prototype={
$0(){return this.a.f=!1},
$S:0}
B.deN.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.deO.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.deQ.prototype={
$0(){var x=this.a
x.l(new B.deP(x))},
$S:0}
B.deP.prototype={
$0(){var x=this.a.d
if(x.a.f)x.ht(0)
else x.qF(0)},
$S:0}
B.deF.prototype={
$1(d){return this.a.S5(this.b)},
$S:12}
B.deG.prototype={
$1(d){return this.a.S4(this.b)},
$S:12}
B.dex.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.dey.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dez.prototype={
$1(d){return D.hMt},
$S:z+25}
B.deE.prototype={
$2(d,e){if(d)B.WB()},
$S:143}
B.deA.prototype={
$0(){return this.a.abu(this.b)},
$S:0}
B.deB.prototype={
$0(){return this.a.abr(this.b)},
$S:0}
B.deC.prototype={
$0(){return this.a.afN(this.b)},
$S:0}
B.deD.prototype={
$0(){return this.a.a3h(this.b)},
$S:0}
B.ddY.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.deI.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qI(),$async$$0)
case 2:u.l(new B.deH(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.deH.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cfm.prototype={
$1(d){return C.a.Y(d.c,"video/")||d.n_(D.n1)},
$S:z+1}
B.cfn.prototype={
$1(d){var x=d.b,w=A.ag("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aF(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.cfl.prototype={
$2(d,e){return this.bnp(d,e)},
bnp(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.WC(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1764}
B.fE_.prototype={
$1(d){if(d===D.aak&&(this.a.a.a&30)===0)this.a.hc(0)},
$S:z+27}
B.fE0.prototype={
$0(){},
$S:11}
B.fEL.prototype={
boZ(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.frb(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a6(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.hsc(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.boZ(d,e)},
$S:1765}
B.fEK.prototype={
$1(d){var x=this
d.b=new B.fEJ(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fEJ.prototype={
$1(d){return this.boY(d)},
boY(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
return A.b(B.b1O(n,m),$async$$1)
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
return A.b(B.frb(l,n.b,m,n.c,s.d),$async$$1)
case 19:p=f
n.c=null
l.a6(0)
if(p!=null){s.e.push(p)
s.f.$2(++n.d,s.r)}n=s.w
if((n.a.a&30)===0)n.dg(0,s.e)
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
return A.b(B.a8H(m),$async$$1)
case 22:n.c=null
case 21:n=s.w
if((n.a.a&30)===0)n.dg(0,s.e)
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$1,w)},
$S:z+29};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aBD.prototype,"gcjm","RJ",0)
x(v,"gcke","Kv",0)
x(v,"gcjK","ze",0)
x(v=B.aFw.prototype,"gcbC","afL",0)
x(v,"gcbD","a0a",0)
x(v,"gcz4","ajz",0)
x(v=B.aFz.prototype,"gcbE","a0b",0)
x(v,"gcz5","a3F",0)
x(B.aFx.prototype,"gcbF","afM",0)
x(B.aBC.prototype,"gcbK","cbL",4)
x(v=B.aFy.prototype,"gcjL","a1s",0)
x(v,"gcxE","cxF",4)
x(v,"gb4S","aB2",0)
x(v,"gcAz","ajZ",0)
x(v,"gbSZ","YY",0)
x(v,"gcbJ","Fu",0)
x(B.aBE.prototype,"gb8x","a3E",0)
x(B.aBB.prototype,"gcbM","a0c",0)
x(v=B.aBH.prototype,"gb3E","ci3",4)
x(v,"gcbG","afP",0)
x(v=B.aBF.prototype,"gcwz","a3n",0)
x(v,"gb1E","afO",0)
w(B.aBA.prototype,"gazx","azy",8)
x(v=B.aBG.prototype,"gcmD","ahQ",0)
x(v,"gbSs","ach",0)
w(v,"gazx","azy",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aE,[B.csQ,B.ab0,B.avP,B.aEb,B.aHh,B.jN,B.ady,B.byy,B.G2,B.YM])
w(B.csR,B.csQ)
w(B.b6E,B.ab0)
x(A.hv,[B.csM,B.csN,B.csO,B.csL,B.csP,B.csS,B.csT,B.csU,B.csV,B.csW,B.csX,B.csY,B.csZ,B.fxc,B.fYg,B.fYi,B.fYh,B.fYv,B.fYw,B.fzM,B.ded,B.def,B.dee,B.dei,B.fBU,B.fCn,B.ceR,B.ceY,B.ceZ,B.ceU,B.ceS,B.ceV,B.ceW,B.fYt,B.fYu,B.dZ7,B.dZg,B.dZe,B.dZf,B.fua,B.fA_,B.fA0,B.cff,B.fA2,B.fEq,B.fye,B.fyf,B.cfk,B.h2P,B.dec,B.dea,B.dZ3,B.dY_,B.dY5,B.dYo,B.dY4,B.dYv,B.dYP,B.dYQ,B.dYR,B.dYm,B.dYE,B.dYD,B.dYF,B.dYG,B.dYH,B.dYJ,B.dYK,B.dYC,B.dY7,B.dY8,B.dY3,B.dYp,B.dYg,B.dYe,B.dYu,B.dYO,B.dZ0,B.dZ1,B.de8,B.de9,B.dew,B.dev,B.deq,B.deo,B.dem,B.dep,B.der,B.den,B.de5,B.de6,B.de7,B.de1,B.deF,B.deG,B.dez,B.cfm,B.cfn,B.fE_,B.fEK,B.fEJ])
w(B.b6F,B.avP)
x(A.j1,[B.fYf,B.deg,B.deh,B.fBS,B.fBT,B.fCm,B.dXX,B.dZ5,B.dZ6,B.dZ4,B.dZ8,B.dZ9,B.dZa,B.dZb,B.dZc,B.dZd,B.dXY,B.dXZ,B.fA1,B.deb,B.dYr,B.dYs,B.dY0,B.dY1,B.dY6,B.dYS,B.dYT,B.dYl,B.dYw,B.dYa,B.dYn,B.dYI,B.dYx,B.dYy,B.dYz,B.dYA,B.dYB,B.dY9,B.dY2,B.dYq,B.dYj,B.dYc,B.dYh,B.dYi,B.dYk,B.dYb,B.dYt,B.dYL,B.dYM,B.dYN,B.dYZ,B.dZ_,B.dYV,B.dYW,B.dYU,B.dYX,B.dYY,B.des,B.det,B.deu,B.dej,B.del,B.dek,B.de4,B.de3,B.de2,B.ddZ,B.de_,B.de0,B.deJ,B.deK,B.deL,B.deM,B.deN,B.deO,B.deQ,B.deP,B.dex,B.dey,B.deA,B.deB,B.deC,B.deD,B.ddY,B.deI,B.deH,B.fE0])
x(A.lX,[B.adR,B.OB,B.ab1,B.PC,B.YL,B.PB,B.G3])
x(A.ah,[B.a_P,B.Wq,B.Wu,B.Wr,B.a_O,B.Ws,B.a_Q,B.a_N,B.QT,B.a_S,B.a_M,B.a_T])
x(A.ai,[B.aBD,B.aFw,B.aFz,B.aFx,B.aBC,B.aFy,B.aBE,B.aBB,B.aBH,B.aBF,B.aBA,B.aBG])
x(A.av,[B.aek,B.aBz,B.bgc,B.adS,B.adQ,B.bgd])
x(A.je,[B.ceX,B.ceT,B.cf0,B.cf1,B.fZt,B.dYf,B.dYd,B.dZ2,B.deE,B.cfl,B.fEL])
x(A.kt,[B.blH,B.by9])})()
A.jj(b.typeUniverse,JSON.parse('{"b6E":{"ab0":[]},"b6F":{"avP":[]},"a_P":{"ah":[],"w":[]},"aBD":{"ai":["a_P"]},"aek":{"av":[],"w":[]},"Wq":{"ah":[],"w":[]},"Wu":{"ah":[],"w":[]},"aFw":{"ai":["Wq"]},"aFz":{"ai":["Wu"]},"blH":{"kt":[]},"Wr":{"ah":[],"w":[]},"aFx":{"ai":["Wr"]},"a_O":{"ah":[],"w":[]},"Ws":{"ah":[],"w":[]},"adS":{"av":[],"w":[]},"a_Q":{"ah":[],"w":[]},"a_N":{"ah":[],"w":[]},"QT":{"ah":[],"w":[]},"a_S":{"ah":[],"w":[]},"adQ":{"av":[],"w":[]},"a_M":{"ah":[],"w":[]},"a_T":{"ah":[],"w":[]},"aBC":{"ai":["a_O"]},"by9":{"kt":[]},"aFy":{"ai":["Ws"]},"aBz":{"av":[],"w":[]},"bgc":{"av":[],"w":[]},"aBE":{"ai":["a_Q"]},"aBB":{"ai":["a_N"]},"aBH":{"ai":["QT"]},"aBF":{"ai":["a_S"]},"aBA":{"ai":["a_M"]},"aBG":{"ai":["a_T"]},"bgd":{"av":[],"w":[]}}'))
var y=(function rtii(){var x=A.as
return{J:x("mU"),k:x("MV()"),o:x("bk<m,m>"),F:x("rJ"),g:x("ax<jN?>"),x:x("ax<~>"),V:x("N<ad>"),O:x("N<u>"),W:x("N<bi>"),Y:x("N<a7<m,P>>"),t:x("N<a7<m,@>>"),r:x("N<jN>"),w:x("N<+file,name(mc,m)>"),u:x("N<d_>"),s:x("N<m>"),E:x("N<kt>"),a:x("N<dF>"),p:x("N<w>"),Z:x("N<G>"),G:x("bi"),A:x("cA<ai<ah>>"),n:x("af<jN>"),j:x("af<@>"),I:x("af<G>"),M:x("bt<m,m>"),P:x("a7<m,@>"),f:x("a7<@,@>"),m:x("iJ"),e:x("iBx"),af:x("Fh"),U:x("jN"),b:x("cw"),C:x("aE"),aK:x("wL"),ab:x("G2"),br:x("avP"),v:x("YM"),N:x("m"),X:x("bp<F>"),Q:x("mp"),D:x("dF"),aw:x("b9<m>"),cd:x("X<a7<m,@>>"),c7:x("w"),ch:x("c5<af<jN>>"),aW:x("c5<dF?>"),aY:x("c5<~>"),cx:x("adR"),b1:x("bn<af<jN>>"),cf:x("bn<dF?>"),d4:x("bn<~>"),c4:x("aEb"),bG:x("aHh"),q:x("li"),B:x("q4<G2>"),c6:x("q4<ab1>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bi?"),_:x("af<jN>?"),aL:x("af<@>?"),h:x("a7<m,@>?"),l:x("jN?"),R:x("aE?"),c:x("YM?"),d:x("+answerQr,transfer(m,ax<af<jN>>)?"),cw:x("+qrPayload,token,usesRemaining(m,m,G)?"),L:x("+fileCount,mode,qrPayload(G,OB,m)?"),aX:x("+fileCount,qrPayload,token(G,m,m)?"),T:x("m?"),K:x("dF?"),cm:x("ady?"),bk:x("aEb?"),ag:x("aHh?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.b7Z=new A.az(C.ax,2,C.r,-1)
D.ca_=new A.ab(C.a5,C.a9,C.x,C.a5F,null,null)
D.b9u=new A.q(null,null,null,C.od,null,D.ca_,C.o)
D.baW=new A.q(null,null,null,C.od,null,E.Ix,C.o)
D.agZ=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.air=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.ajs=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.ald=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.fYd=new A.D("Your team portal",null,C.dl,null,null,null,null,null,null,null,null,null)
D.hbD=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.F5,null,null,null,null,null,null,null,null,null)
D.doN=x([D.fYd,C.ak,D.hbD],y.p)
D.bzE=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.doN,null)
D.hfX=new A.D("Create your organization",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h1I=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.F5,null,null,null,null,null,null,null,null,null)
D.dHt=x([D.hfX,C.ak,D.h1I],y.p)
D.bzO=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dHt,null)
D.hce=new A.D("Team Member sign-in",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h5w=new A.D("Enter the access code and password from your organization.",null,H.F5,null,null,null,null,null,null,null,null,null)
D.dF_=x([D.hce,C.ak,D.h5w],y.p)
D.bzX=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dF_,null)
D.bG3=new A.R(16,10,16,28)
D.bHs=new A.R(20,0,20,16)
D.bHY=new A.R(20,8,20,16)
D.aof=new A.R(24,22,24,20)
D.a3O=new A.Z(63394,"MaterialIcons",!1)
D.arE=new A.Z(63515,"MaterialIcons",!1)
D.bVh=new A.Z(983813,"MaterialIcons",!1)
D.bSu=new A.Z(62867,"MaterialIcons",!1)
D.bWi=new A.ae(D.bSu,44,C.c,null,null,null)
D.bXo=new A.ae(C.jx,null,C.af,null,null,null)
D.bYM=new A.ae(C.jB,18,null,null,null,null)
D.c_u=new A.ae(D.a3O,26,C.c,null,null,null)
D.c05=new A.ae(C.Dn,null,null,null,null,null)
D.c0G=new A.ae(C.Ds,null,null,null,null,null)
D.c1P=new A.ae(Z.a3Z,null,null,null,null,null)
D.c29=new A.ae(C.hQ,16,null,null,null,null)
D.c4e=new A.ae(C.v5,28,C.c,null,null,null)
D.c5B=new A.ae(C.v5,16,null,null,null,null)
D.bWA=new A.ae(C.mi,null,null,null,null,null)
D.c6t=new A.ej(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bWA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c1c=new A.ae(C.HL,null,null,null,null,null)
D.c6x=new A.ej(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c1c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bWW=new A.ae(C.Dw,null,null,null,null,null)
D.c6G=new A.ej(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bWW,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.cWa=x([C.fp,C.b5,C.ax],y.O)
D.cbK=new A.ab(C.aC,C.aG,C.x,D.cWa,null,null)
D.cVx=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.SZ=x([C.fp,C.ax],y.O)
D.Tg=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.n1=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dyy=x([C.mN,C.ax],y.O)
D.ey4={iceServers:0}
D.aNp={urls:0}
D.dLn=new A.bk(D.aNp,["stun:stun.l.google.com:19302"],y.o)
D.dLm=new A.bk(D.aNp,["stun:stun1.l.google.com:19302"],y.o)
D.dde=x([D.dLn,D.dLm],A.as("N<a7<m,m>>"))
D.dKr=new A.bk(D.ey4,[D.dde],A.as("bk<m,@>"))
D.JI=new B.OB(0,"lanDirect")
D.Uw=new B.OB(1,"cloudStash")
D.e1u=new B.OB(2,"inlineInstant")
D.Ux=new B.OB(3,"webrtcLink")
D.Ay=new B.OB(4,"videoCloud")
D.hbC=new A.D("Receive file",null,C.o8,null,null,null,null,null,null,null,null,null)
D.cL3=x([E.att,C.aa,D.hbC],y.p)
D.frl=new A.c2(C.aK,C.bd,C.j,C.m,null,C.p,null,0,D.cL3,null)
D.eFF=new A.C(C.cB,D.frl,null)
D.fP0=new A.I(!0,C.c,null,null,null,null,null,C.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.J2,null,null,null)
D.fYQ=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fP0,null,C.K,null,null,null,null,null,null,null)
D.eEM=new A.C(C.z6,D.fYQ,null)
D.bfr=new A.cv(C.A,null,null,D.eEM,null)
D.eLZ=new A.cS(0,null,0,28,null,null,D.bfr,null)
D.eMi=new B.ab1(0,"RTCDataChannelConnecting")
D.aSZ=new B.ab1(1,"RTCDataChannelOpen")
D.aT_=new B.ab1(3,"RTCDataChannelClosed")
D.eMj=new B.G3(0,"RTCIceConnectionStateNew")
D.eMk=new B.G3(1,"RTCIceConnectionStateChecking")
D.eMl=new B.G3(2,"RTCIceConnectionStateCompleted")
D.eMm=new B.G3(3,"RTCIceConnectionStateConnected")
D.eMn=new B.G3(4,"RTCIceConnectionStateCount")
D.eMo=new B.G3(5,"RTCIceConnectionStateFailed")
D.eMp=new B.G3(6,"RTCIceConnectionStateDisconnected")
D.aT0=new B.G3(7,"RTCIceConnectionStateClosed")
D.aT1=new B.YL(0,"RTCIceGatheringStateNew")
D.eMq=new B.YL(1,"RTCIceGatheringStateGathering")
D.aak=new B.YL(2,"RTCIceGatheringStateComplete")
D.aal=new B.PB(0,"RTCPeerConnectionStateClosed")
D.aT2=new B.PB(1,"RTCPeerConnectionStateFailed")
D.aT3=new B.PB(2,"RTCPeerConnectionStateDisconnected")
D.aT4=new B.PB(3,"RTCPeerConnectionStateNew")
D.aT5=new B.PB(4,"RTCPeerConnectionStateConnecting")
D.aT6=new B.PB(5,"RTCPeerConnectionStateConnected")
D.eMr=new B.PC(0,"RTCSignalingStateStable")
D.eMs=new B.PC(1,"RTCSignalingStateHaveLocalOffer")
D.eMt=new B.PC(2,"RTCSignalingStateHaveRemoteOffer")
D.eMu=new B.PC(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eMv=new B.PC(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aT7=new B.PC(5,"RTCSignalingStateClosed")
D.fwp=new A.au(160,48)
D.bgG=new A.fm(2,null,null,null,null,C.ax,null,null,null,null)
D.fxV=new A.a6(16,16,D.bgG,null)
D.h14=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fzn=new A.b3(D.h14,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h8m=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fzr=new A.b3(D.h8m,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hgW=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fzy=new A.b3(D.hgW,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h0E=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fzY=new A.b3(D.h0E,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hcq=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aWm=new A.b3(D.hcq,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hdS=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fAr=new A.b3(D.hdS,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hip=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fAI=new A.b3(D.hip,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hgo=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fAN=new A.b3(D.hgo,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhA=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fBy=new A.b3(D.hhA,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h_e=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fC5=new A.b3(D.h_e,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hae=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fCp=new A.b3(D.hae,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h3l=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fCW=new A.b3(D.h3l,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hiu=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fD_=new A.b3(D.hiu,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h_s=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fD4=new A.b3(D.h_s,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fZc=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fDj=new A.b3(D.fZc,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fVZ=new A.D("NGMY DOC SHARE",null,C.aXL,null,null,null,null,null,null,null,null,null)
D.fXl=new A.D("Show this to sender",null,C.kd,null,null,null,null,null,null,null,null,null)
D.fYl=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.h29=new A.D("Organization settings",null,C.d2,null,null,null,null,null,null,null,null,null)
D.h2x=new A.D("Sign in",null,C.cl,null,null,null,null,null,null,null,null,null)
D.h3w=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.h41=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.h6I=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.h9m=new A.D("Send to their Doc Share",null,C.n8,null,null,null,null,null,null,null,null,null)
D.h9G=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.ha0=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.haB=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.haI=new A.D("Create portal",null,C.cl,null,null,null,null,null,null,null,null,null)
D.hb5=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fc,null,null,null,null,null,null,null,null,null)
D.hel=new A.D("Share files & videos\nwith a scan.",null,C.aXO,null,null,null,null,null,null,null,null,null)
D.heD=new A.D("Add files",null,C.cl,null,null,null,null,null,null,null,null,null)
D.hMt=new B.a_M(null)
D.adK=new B.adR(0,"docShare")
D.adL=new B.adR(1,"gate")
D.Xw=new B.adR(2,"gateNoIndividual")})();(function staticFields(){$.aQ2=null
$.fov=function(){var x=y.N
return A.S(x,x)}()
$.Hd=A.S(y.N,y.D)
$.ahU=A.S(y.N,A.as("mc"))
$.Sh=A.S(y.N,y.D)
$.fpd=A.S(y.N,A.as("ady"))
$.cfe=A.S(y.S,A.as("byy"))
$.hsb=1
$.ihX=null
$.ihW=null
$.i8G=null
$.hgy=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iC2","hLa",()=>new B.csR())
x($,"izX","hkJ",()=>C.a.q(A.bu(A.bu(A.bu(A.HK(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["1ucN9IhGOSOT2TXH5ExSwqbGph0="]=a.current})($__dart_deferred_initializers__);