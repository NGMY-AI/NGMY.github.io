((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,L,M,B={cte:function cte(){},
i2E(d){var x=null,w=new B.b6H(d,D.eMr,new A.q4(x,x,y.c6),new A.q4(x,x,y.B))
w.bCt(d)
return w},
b6H:function b6H(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.b=null},
ct9:function ct9(d){this.a=d},
cta:function cta(d){this.a=d},
ctb:function ctb(d){this.a=d},
ct8:function ct8(d){this.a=d},
ctc:function ctc(d){this.a=d},
i2F(d,e){var x=y.N
x=new B.b6I(d,e,A.S(x,y.e),A.S(x,y.z))
x.bCu(d,e)
return x},
b6I:function b6I(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.y=_.c=_.cy=_.cx=_.CW=_.ch=null},
ctf:function ctf(d){this.a=d},
ctg:function ctg(d){this.a=d},
cth:function cth(d){this.a=d},
cti:function cti(d){this.a=d},
ctj:function ctj(d){this.a=d},
ctk:function ctk(d){this.a=d},
ctl:function ctl(d){this.a=d},
ctm:function ctm(d){this.a=d},
hgA(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.V(A.bd("IndexedDB not available"))
return C.xg.Hv(x,"ngmy_doc_share_v1",new B.fxy(),1)},
i9o(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.c8(d))
if(y.J.b(d))return new Uint8Array(A.c8(J.eA(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.c8(A.vQ(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.c8(d))
if(typeof d=="string")try{x=C.cN.aM(d)
return x}catch(w){return v}return v},
Sw(d,e){return B.ipE(d,e)},
ipE(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Sw=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aQ4
x=7
return A.b(o==null?$.aQ4=B.hgA():o,$async$Sw)
case 7:s=g
r=new Uint8Array(A.c8(e))
q=J.mA(s,"blobs","readwrite")
C.iE.ms(J.mz(q,"blobs"),r,d)
x=8
return A.b(J.oO(q),$async$Sw)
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
return A.i($async$Sw,w)},
Sv(d){return B.ipD(d)},
ipD(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Sv=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aQ4
x=7
return A.b(o==null?$.aQ4=B.hgA():o,$async$Sv)
case 7:s=f
r=J.mA(s,"blobs","readonly")
x=8
return A.b(C.iE.yl(J.mz(r,"blobs"),d),$async$Sv)
case 8:q=f
x=9
return A.b(J.oO(r),$async$Sv)
case 9:o=B.i9o(q)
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
return A.i($async$Sv,w)},
aiC(d){return B.ipC(d)},
ipC(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$aiC=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aQ4
x=7
return A.b(p==null?$.aQ4=B.hgA():p,$async$aiC)
case 7:s=f
r=J.mA(s,"blobs","readwrite")
C.iE.H_(J.mz(r,"blobs"),d)
x=8
return A.b(J.oO(r),$async$aiC)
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
return A.i($async$aiC,w)},
fxy:function fxy(){},
ic5(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.brz(w,v))}return u},
hIK(d,e){var x,w={},v=A.aYT("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.fYG(w,v,e)
C.xi.pb(v,"change",new B.fYI(w,v,!1))
C.xi.pb(v,"cancel",new B.fYH(w))
$.eJ.mU()
v.click()
A.bP(C.amg,new B.fYF(w),y.H)},
fYG:function fYG(d,e,f){this.a=d
this.b=e
this.c=f},
fYI:function fYI(d,e,f){this.a=d
this.b=e
this.c=f},
fYH:function fYH(d){this.a=d},
fYF:function fYF(d){this.a=d},
E1(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$E1=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd4()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gV3()?3:4
break
case 3:x=5
return A.b(B.hDg(e,d,s,!0,!1,f,g,h,!1,i),$async$E1)
case 5:x=1
break
case 4:x=6
return A.b(B.S9(d,s,f,g,h,i),$async$E1)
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
return A.b(B.Ju(s,d),$async$E1)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.fsQ(s,d),$async$E1)
case 14:x=12
return A.b(r.hDg(q,p,o,n,m,l,k,j,a1,i),$async$E1)
case 12:x=8
break
case 10:x=15
return A.b(A.a8(e,!1).cf(A.ek(new B.fYV(s,i,d,f,g,h),!1,null,y.H)),$async$E1)
case 15:x=8
break
case 11:x=16
return A.b(A.a8(e,!1).cf(A.ek(new B.fYW(s,i,d,f,g,h),!1,null,y.H)),$async$E1)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$E1,w)},
S9(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$S9=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1I(e),$async$S9)
case 3:u=k
x=4
return A.b(B.ark(d,e,!1),$async$S9)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.Ju(e,d),$async$S9)
case 7:if(k){v=D.adM
x=1
break}x=8
return A.b(B.Wt(e),$async$S9)
case 8:v=t?D.Xy:D.adN
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b1G(d,e)){v=D.adM
x=1
break}x=11
return A.b(B.Wt(e),$async$S9)
case 11:v=t?D.Xy:D.adN
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hbm(d,e)){v=D.adM
x=1
break}x=14
return A.b(B.Wt(e),$async$S9)
case 14:v=D.Xy
x=1
break
case 13:v=t?D.Xy:D.adN
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$S9,w)},
fsQ(d,e){var x=0,w=A.j(y.y),v
var $async$fsQ=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b1G(e,d)){v=!1
x=1
break}x=3
return A.b(B.b1I(d),$async$fsQ)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fsQ,w)},
hDg(d,e,f,g,h,i,j,k,l,m){return A.a8(d,!1).cf(A.ek(new B.fA7(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hxu(d,e,f,g,h,i,j){return new B.a_Q(e,j,d,g,h,i,f,null)},
fCe(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fCe=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fCh(A.Q(d).ax.a===C.H,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fCe)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fCe,w)},
fCJ(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fCJ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
r=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fCL(A.Q(d).ax.a===C.H,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fCJ)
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
return A.i($async$fCJ,w)},
hgM(d,e,f,g){var x=null,w=A.W(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aQ
return A.bC(x,new A.b7(4,A.p(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
fQq(d,e){var x=0,w=A.j(y.H),v
var $async$fQq=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Wt(e),$async$fQq)
case 3:if(d.e==null){x=1
break}A.a8(d,!1).e9()
case 1:return A.h(v,w)}})
return A.i($async$fQq,w)},
fYV:function fYV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fYW:function fYW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
adS:function adS(d,e){this.a=d
this.b=e},
fA7:function fA7(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_Q:function a_Q(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aBE:function aBE(){this.c=this.a=this.d=null},
deE:function deE(d,e){this.a=d
this.b=e},
deB:function deB(d){this.a=d},
deD:function deD(d){this.a=d},
deC:function deC(d){this.a=d},
deG:function deG(){},
deF:function deF(d){this.a=d},
ael:function ael(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEc:function aEc(d,e){this.a=d
this.b=e},
aHj:function aHj(d,e,f){this.a=d
this.b=e
this.c=f},
fCh:function fCh(d,e,f){this.a=d
this.b=e
this.c=f},
fCf:function fCf(d){this.a=d},
fCg:function fCg(d,e,f){this.a=d
this.b=e
this.c=f},
fCL:function fCL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fCK:function fCK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cf9(d,e,f,g,h){return B.hYL(d,e,f,g,h)},
hYL(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$cf9=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a2(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.ha(r.dW(d,new B.cfa(s,e,h,g,f,q),y.g),y.l),$async$cf9)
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
return A.i($async$cf9,w)},
b1D(d,e,f,g,h){return B.hYM(d,e,f,g,h)},
hYM(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1D=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.awG("GET",d)
o=A.bHf()
if(o==null)o=new A.I6(A.a([],y.W))
x=7
return A.b(o.fl(0,s).d5(0,C.H2),$async$b1D)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DJ(),$async$b1D)
case 8:q=j
if(J.aa(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.Cx(q,h,o,e,f,"Received via QR")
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
return A.i($async$b1D,w)},
b1C(d){return B.hYJ(d)},
hYJ(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b1C=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uA(d,null).d5(0,C.qM),$async$b1C)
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
return A.i($async$b1C,w)},
cf8(d){return B.hYK(d)},
hYK(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$cf8=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uA(d,null).d5(0,C.qP),$async$cf8)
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
return A.i($async$cf8,w)},
cfa:function cfa(d,e,f,g,h,i){var _=this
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
Js(d){var x=C.a.i(d),w=A.ah("[^A-Z0-9]",!0,!1,!1,!1),v=A.aF(x.toUpperCase(),w,"")
x=A.ah("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
hYR(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.Z(t,u))return B.Js(C.a.aX(t,u.length))}return null},
hYS(d){var x=B.Js(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
hYN(){var x,w=$.o8(),v=J.eI(5,y.S)
for(x=0;x<5;++x)v[x]=w.aL(10)
return C.d.i4(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(24)]},
a8w(d){return B.hYO(d)},
hYO(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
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
a8x(d,e){return B.hYP(d,e)},
hYP(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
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
Cw(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Cw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$Cw)
case 3:u=f
t=C.a.i(i)
s=A.b_(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.Js(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a8y(r),$async$Cw)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a8w("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$Cw)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.Js(J.l(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aE("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$Cw)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.hYN()
x=14
return A.b(B.a8y(m),$async$Cw)
case 14:if(f!=null){x=12
break}l=new A.Y(Date.now(),0,!1).ac().al()
x=15
return A.b(B.a8x("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cw)
case 15:k=f
x=16
return A.b(B.a8x("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cw)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aE("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$Cw)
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
return A.i($async$Cw,w)},
a8y(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a8y=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.Js(d)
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
a8z(d,e,f,g){return B.hYT(d,e,f,g)},
hYT(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a8z=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a2(d)
if(g.gar(d)){v=!1
x=1
break}r=B.Js(f)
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
break}if(g.cL(d,0,new B.cfg())>1048576||g.aS(d,new B.cfh())){v=B.FA(r,d,e,q,a0)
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
v=B.FA(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b1L(u,g.gI(d),a0),$async$a8z)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.o8().aL(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dW(d,new B.cfi(),i)
h=A.A(h,h.$ti.k("ak.E"))
x=6
return A.b(B.b1E(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],i,y.z),q),$async$a8z)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8z,w)},
FA(d,e,f,g,h){return B.hYQ(d,e,f,g,h)},
hYQ(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FA=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$FA)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cL(a6)
k=l.cL(a6,0,new B.cfc())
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
a2=A.ah("[^\\w\\-.]+",!0,!1,!1,!1)
a3=C.a.i(A.aF(a1,a2,"_"))
a1=a3.length===0?"file":a3
p="my-code-inbox/"+a0+"/"+g+"/"+a1
o=0
a1=B.Jw(a9,q)
a0=new A.Lk(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$FA)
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
return A.b(new A.ac3(a1.a,a4,"media",a1.d,a2).AK(m,n,new A.ES(!0,q.c)),$async$FA)
case 12:J.bR(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a5(0),$async$FA)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aSQ(r),$async$FA)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dW(a6,new B.cfd(),e)
a1=A.A(a1,a1.$ti.k("ak.E"))
x=19
return A.b(B.b1E(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],e,d),a8),$async$FA)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aSQ(r),$async$FA)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FA,w)},
b1E(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b1E=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a8w(t),$async$b1E)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b9(r,new B.cfb(),y.P)
r=A.A(r,r.$ti.k("ak.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a8x(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1E,w)},
OC(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$OC=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a8w("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$OC)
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
return A.b(B.b1F(k,a0),$async$OC)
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
return A.b(B.b1K(h),$async$OC)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.WA(g,a0),$async$OC)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.aa(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("K.E")
e=A.A(new A.X(r,new B.cfe(),q),n)
d=A.A(new A.X(r,new B.cff(),q),n)
q=A.A(e,y.P)
C.d.u(q,A.cF(d,0,A.ds(50,"count",y.S),A.U(d).c))
x=11
return A.b(B.a8x("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$OC)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$OC,w)},
b1F(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b1F=A.e(function(f,g){if(f===1)return A.f(g,w)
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
break}i=B.itU(k,j)
C.d.u(s,i)
x=5
return A.b(B.E_(l,m,"Received via My Code",t,e,i),$async$b1F)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aSQ(s),$async$b1F)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1F,w)},
cfg:function cfg(){},
cfh:function cfh(){},
cfi:function cfi(){},
cfc:function cfc(){},
cfd:function cfd(){},
cfb:function cfb(){},
cfe:function cfe(){},
cff:function cff(){},
fYS(d,e){var x=0,w=A.j(y.H)
var $async$fYS=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a8(d,!1).cf(A.ek(new B.fYT(e),!1,null,y.H)),$async$fYS)
case 2:return A.h(null,w)}})
return A.i($async$fYS,w)},
bGL(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bGL=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ca(e)){v=!1
x=1
break}x=3
return A.b(A.a8(d,!1).cf(A.ek(new B.fYU(g,e,f),!1,null,y.y)),$async$bGL)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bGL,w)},
fYT:function fYT(d){this.a=d},
fYU:function fYU(d,e,f){this.a=d
this.b=e
this.c=f},
Wq:function Wq(d,e){this.c=d
this.a=e},
aFx:function aFx(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
dYk:function dYk(d,e){this.a=d
this.b=e},
Wu:function Wu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFA:function aFA(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
dZt:function dZt(d){this.a=d},
dZu:function dZu(d){this.a=d},
dZv:function dZv(d){this.a=d},
dZs:function dZs(d,e){this.a=d
this.b=e},
dZw:function dZw(d){this.a=d},
dZx:function dZx(d){this.a=d},
dZy:function dZy(d,e){this.a=d
this.b=e},
dZz:function dZz(d,e){this.a=d
this.b=e},
dZA:function dZA(d,e){this.a=d
this.b=e},
dZB:function dZB(d){this.a=d},
dZE:function dZE(){},
dZC:function dZC(d){this.a=d},
dZD:function dZD(d,e){this.a=d
this.b=e},
blK:function blK(){},
Wr:function Wr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFy:function aFy(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
dYl:function dYl(d){this.a=d},
dYm:function dYm(d){this.a=d},
hbn(d){var x=d.ii
if(x>=0)return C.n.M(x)
return 10},
hYV(d){var x=d.l9
if(x>=0)return x
return 4.99},
hYU(d){var x=d.lV,w=y.N
w=x.j5(x,new B.cfk(),w,w)
return w},
hsy(d){var x=d.kJ,w=y.N
w=x.j5(x,new B.cfl(),w,w)
return w},
b1I(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b1I=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b1I)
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
return A.i($async$b1I,w)},
a8B(d,e){var x=0,w=A.j(y.H),v,u
var $async$a8B=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a8B)
case 4:x=3
return A.b(g.aE("String","ngmy_doc_share_path_"+u,e),$async$a8B)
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
hbm(d,e){var x,w,v
if(B.hYV(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.hYU(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bm(w)
return v!=null&&v.ca(new A.Y(Date.now(),0,!1))},
b1G(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.hsy(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bm(x)
return w!=null&&w.ca(new A.Y(Date.now(),0,!1))},
hsz(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a4(B.hsy(d),x,x)
x=w.h(0,t)
v=A.bm(x==null?"":x)
u=v!=null&&v.ca(new A.Y(Date.now(),0,!1))?v:new A.Y(Date.now(),0,!1)
w.n(0,t,u.bO(A.dF(f,0,0,0,0,0).a).ac().al())
d.kJ=w},
arl(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$arl=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$arl)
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
return A.i($async$arl,w)},
arm(d){var x=0,w=A.j(y.H),v,u,t
var $async$arm=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.arl(d),$async$arm)
case 3:u=f
x=5
return A.b(A.aB(),$async$arm)
case 5:x=4
return A.b(f.aE("Int","ngmy_doc_share_usage_"+t,u+1),$async$arm)
case 4:case 1:return A.h(v,w)}})
return A.i($async$arm,w)},
ark(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$ark=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hbn(d)
if(u<=0){v=!1
x=1
break}if(B.hbm(d,e)){v=!1
x=1
break}x=3
return A.b(B.arl(e),$async$ark)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ark,w)},
b1H(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b1H=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Ju(e,d),$async$b1H)
case 3:if(g){v=-1
x=1
break}u=B.hbn(d)
if(u<=0){v=-1
x=1
break}if(B.hbm(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.arl(e),$async$b1H)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1H,w)},
cfn(d,e,f){var x=0,w=A.j(y.y),v
var $async$cfn=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.Ju(e,d),$async$cfn)
case 3:if(h){v=!1
x=1
break}v=B.ark(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfn,w)},
cfm(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cfm=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
x=3
return A.b(B.cfn(d,u,i.gV3()),$async$cfm)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfm,w)},
a8A(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a8A=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
if(i.gV3()){v=!0
x=1
break}if(B.b1G(d,u)){v=!0
x=1
break}x=5
return A.b(A.lU(u,C.US),$async$a8A)
case 5:x=k?3:4
break
case 3:B.hsz(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a8A)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lu(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.US,"Doc Share for Organizations"),$async$a8A)
case 7:if(!k){v=!1
x=1
break}B.hsz(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a8A)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8A,w)},
cfk:function cfk(){},
cfl:function cfl(){},
fZR(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$fZR=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$fZR)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.foQ.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i_([r],e.c))
s.toString
$.foQ.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fZR,w)},
iwm(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.foQ.bq($.foQ,new B.fZT(d))},
fZT:function fZT(d){this.a=d},
fqz(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$fqz=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=A.ah("[^\\w\\-.]+",!0,!1,!1,!1)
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
return A.b(A.bP(C.jW,null,y.H),$async$fqz)
case 3:C.Bu.fv(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eJ.mU()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fqz,w)},
ahx(d,e,f){var x=0,w=A.j(y.H),v
var $async$ahx=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fpy.n(0,d,new B.adz(A.bA(e,!0,v)))
x=3
return A.b(A.aB(),$async$ahx)
case 3:x=2
return A.b(h.aE("String",d+"_manifest",C.S.au(A.J(["parts",e,"size",f],v,y.C),null)),$async$ahx)
case 2:return A.h(null,w)}})
return A.i($async$ahx,w)},
ahs(d){return B.ie8(d)},
ie8(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ahs=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fpy.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$ahs)
case 3:u=j.b_(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.S.aN(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ca(s)){v=null
x=1
break}o=J.b9(s,new B.fuw(),y.N)
n=A.A(o,o.$ti.k("ak.E"))
r=n
o=A.aT(J.t(t,"size"))
m=o==null?null:C.h.M(o)
q=m==null?0:m
p=new B.adz(r)
$.fpy.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$ahs,w)},
S0(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$S0=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.c8(e))
$.He.n(0,d,u)
x=3
return A.b(B.Sw(d,u),$async$S0)
case 3:t=g
if(!t)$.am.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$S0,w)},
aQr(d){return B.ie6(d)},
ie6(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQr=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.He.h(0,d)
if(n!=null&&!C.aG.gar(n)){v=n
x=1
break}x=3
return A.b(B.Sv(d),$async$aQr)
case 3:p=f
if(p!=null&&!C.aG.gar(p)){$.He.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aQr)
case 4:s=f
r=A.b_(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cN.aM(r)
x=!J.ca(q)?9:10
break
case 9:B.S0(d,q)
x=11
return A.b(J.fI(s,d),$async$aQr)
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
return A.i($async$aQr,w)},
i9S(d){if(d==null)return A.fz(null,y.K)
if(y.J.b(d))return A.fz(new Uint8Array(A.c8(J.eA(d,0,null))),y.K)
if(y.D.b(d))return A.fz(new Uint8Array(A.c8(d)),y.K)
if(y.Q.b(d))return A.fz(new Uint8Array(A.c8(A.vQ(d,0,null))),y.K)
if(y.I.b(d))return A.fz(new Uint8Array(A.c8(d)),y.K)
return A.fz(null,y.K)},
a3m(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a3m=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bn($.bF,y.cf)
t=new A.c5(u,y.aW)
s=y.aK
A.fH(r,"loadend",new B.fAl(r,t),!1,s)
A.fH(r,"error",new B.fAm(t),!1,s)
r.readAsArrayBuffer(d)
v=u.i6(0,C.OO,new B.fAn())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a3m,w)},
aQK(d,e,f){return B.igs(d,e,f)},
igs(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aQK=A.e(function(g,a0){if(g===1){t.push(a0)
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
return A.b(B.a3m(i),$async$aQK)
case 10:p=a0
if(p==null||p.length===0){$.am.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.aa(j)
x=11
return A.b(B.Sw(o,p),$async$aQK)
case 11:n=a0
if(!n){$.am.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bR(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.aa(j)===0){x=1
break}x=12
return A.b(B.ahx(k,j,s),$async$aQK)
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
return A.i($async$aQK,w)},
aQJ(d,e,f){return B.igr(d,e,f)},
igr(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQJ=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aQK(d,e,f),$async$aQJ)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a3m(f),$async$aQJ)
case 10:r=h
if(r==null||r.length===0){$.am.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.He.n(0,s,r)
$.Si.n(0,s,r)
x=11
return A.b(B.S0(s,r),$async$aQJ)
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
return A.i($async$aQJ,w)},
Cx(d,e,f,g,h,i){return B.hZ3(d,e,f,g,h,i)},
hZ3(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Cx=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.d6.aL(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jP(p,q,o,n,new A.Y(Date.now(),0,!1).ac().al(),a0,f,B.b1O(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.S0(s,d),$async$Cx)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$Cx)
case 10:r=a2
x=11
return A.b(r.aE("String",s,C.cO.gcl().aM(d)),$async$Cx)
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
return A.b(B.Bn(e),$async$Cx)
case 12:j=a2
J.bR(j,m)
x=13
return A.b(B.Ho(e,j),$async$Cx)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Cx,w)},
Wv(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Wv=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.Bn(d),$async$Wv)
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
k=B.hsB(n,null,l)
l=o.size
l.toString
j=new A.Y(Date.now(),0,!1).ac().al()
i=new B.jP(m,n,k,l,j,"From folder",null,B.b1O(),null)
$.ahW.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a3m(o),$async$Wv)
case 7:g=a1
x=g!=null&&!C.aG.gar(g)?8:10
break
case 8:$.He.n(0,h,g)
$.Si.n(0,h,g)
B.S0(h,g)
x=9
break
case 10:x=11
return A.b(B.aQJ(d,m,o),$async$Wv)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.H)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.Ho(d,t),$async$Wv)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wv,w)},
hbr(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hbr=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.hsB(r,C.d.gak(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.Jv(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aG.gar(s)){v=B.Cx(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hbr,w)},
Jv(d,e,f,g,h,i){return B.hZ2(d,e,f,g,h,i)},
hZ2(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Jv=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.d6.aL(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.Lk(A.ds(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$Jv)
case 8:if(!a6){x=7
break}m=j.gN(0)
if(J.ca(m)){x=6
break}J.fs(n,m)
o+=J.aa(m)
case 9:if(!(J.aa(n)>=1048576)){x=10
break}l=new Uint8Array(A.c8(J.T7(n,0,1048576)))
h=n
h.$flags&1&&A.aj(h,18)
A.ku(0,1048576,J.aa(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.Sw(k,l),$async$Jv)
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
return A.b(j.a5(0),$async$Jv)
case 12:x=s.pop()
break
case 5:x=J.aa(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.Sw(k,new Uint8Array(A.c8(n))),$async$Jv)
case 15:J.bR(q,k)
case 14:if(J.aa(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.ahx(r,q,g),$async$Jv)
case 16:f=new B.jP(i,a1,a0,g,new A.Y(Date.now(),0,!1).ac().al(),a2,null,B.b1O(),null)
x=17
return A.b(B.Bn(d),$async$Jv)
case 17:e=a6
J.bR(e,f)
x=18
return A.b(B.Ho(d,e),$async$Jv)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Jv,w)},
Wx(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Wx=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.ahW.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a3m(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.ahs(s),$async$Wx)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.Sv(u[o]),$async$Wx)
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
v=A.vQ(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.H)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.Si.h(0,s)
if(i==null)i=$.He.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.t7(d,e),$async$Wx)
case 12:i=a0
if(i!=null&&!C.aG.gar(i))$.Si.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.vQ(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wx,w)},
hsB(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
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
t7(d,e){return B.hZ4(d,e)},
hZ4(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$t7=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.Si.h(0,f)
if(e==null)e=$.He.h(0,f)
if(e!=null&&!C.aG.gar(e)){v=e
x=1
break}s=$.ahW.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a3m(s),$async$t7)
case 9:r=a3
if(r!=null&&!C.aG.gar(r)){$.He.n(0,f,r)
$.Si.n(0,f,r)
B.S0(f,r)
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
return A.b(B.ahs(f),$async$t7)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.adv(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.Sv(g[l]),$async$t7)
case 16:k=a3
if(k!=null&&!C.aG.gar(k))n.K(0,k)
case 14:g.length===m||(0,A.H)(g),++l
x=13
break
case 15:r=n.a84()
if(!C.aG.gar(r)){$.He.n(0,f,r)
$.Si.n(0,f,r)
v=r
x=1
break}$.am.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aQr(f),$async$t7)
case 17:j=a3
if(j!=null&&!C.aG.gar(j)){$.Si.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.Wx(a0,a1,0,g),$async$t7)
case 20:i=a3
if(i!=null&&!C.aG.gar(i)){h=new Uint8Array(A.c8(i))
$.He.n(0,f,h)
$.Si.n(0,f,h)
B.S0(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$t7,w)},
hZ7(d){var x,w,v=$.ahW.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
hZ8(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i_([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
hZ5(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
ars(d,e,f,g,h){return B.hZ6(d,e,f,g,h)},
hZ6(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$ars=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.ahW.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a3m(s),$async$ars)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.t7(g,e),$async$ars)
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
return A.b(n.jj(d).AK(h,r,new A.ES(!0,e.c)),$async$ars)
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
return A.i($async$ars,w)},
hsD(d,e,f,g,h){var x,w,v,u,t=$.hsC
$.hsC=t+1
x=Date.now()
w=""+1000*x+"_"+C.d6.aL(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.cfy.n(0,t,new B.byB(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.adv(u)))
return t},
hbs(d){var x=0,w=A.j(y.H)
var $async$hbs=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hbs,w)},
Jw(d,e){var $async$Jw=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.ahW.h(0,h)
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
return A.qJ(B.Wx(d,e,p,o<q?o:q),$async$Jw,w)
case 8:n=a1
x=n!=null&&!C.aG.gar(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qJ(A.GO(n),$async$Jw,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qJ(B.ahs("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$Jw,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qJ(B.Sv(h[l]),$async$Jw,w)
case 18:k=a1
x=k!=null&&!C.aG.gar(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qJ(A.GO(k),$async$Jw,w)
case 21:case 20:case 16:h.length===r||(0,A.H)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qJ(B.t7(d,e),$async$Jw,w)
case 22:j=a1
x=j!=null&&!C.aG.gar(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qJ(A.GO(A.vQ(j,p,o<i?o:i)),$async$Jw,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qJ(null,0,w)
case 2:return A.qJ(t.at(-1),1,w)}})
var x=0,w=A.hBU($async$Jw,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hE5(w)},
b1Q(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b1Q=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.cfy.h(0,d)
if(t==null||J.ca(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a6m(),$async$b1Q)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1Q,w)},
Ww(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$Ww=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfy.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a6m(),$async$Ww)
case 3:u=r.w
if(u.length===0||r.z<=0){$.am.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.ahx(r.c,u,r.z),$async$Ww)
case 4:t=new B.jP(r.b,r.d,r.e,r.z,new A.Y(Date.now(),0,!1).ac().al(),r.f,r.r,B.b1O(),null)
u=r.a
x=5
return A.b(B.Bn(u),$async$Ww)
case 5:s=f
J.bR(s,t)
x=6
return A.b(B.Ho(u,s),$async$Ww)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Ww,w)},
a8H(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a8H=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfy.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.aiC(u[s]),$async$a8H)
case 6:case 4:u.length===t||(0,A.H)(u),++s
x=3
break
case 5:r.x.a6(0)
case 1:return A.h(v,w)}})
return A.i($async$a8H,w)},
cfA(d,e,f){var x=0,w=A.j(y.H)
var $async$cfA=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDH(d,e,f),$async$cfA)
case 2:return A.h(null,w)}})
return A.i($async$cfA,w)},
cfB(d,e,f){var x=0,w=A.j(y.H)
var $async$cfB=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDI(d,e,f),$async$cfB)
case 2:return A.h(null,w)}})
return A.i($async$cfB,w)},
FB(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FB=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Bn(d),$async$FB)
case 2:p=g
J.mS(p,new B.cfz(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.He.U(0,v)
$.ahW.U(0,e)
x=3
return A.b(B.ahs(v),$async$FB)
case 3:u=g
$.fpy.U(0,v)
x=4
return A.b(A.aB(),$async$FB)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FB)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FB)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.aiC(s[q]),$async$FB)
case 12:case 10:s.length===r||(0,A.H)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.aiC(v),$async$FB)
case 13:x=14
return A.b(B.Ho(d,p),$async$FB)
case 14:return A.h(null,w)}})
return A.i($async$FB,w)},
b1P(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b1P=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.t7(d,e),$async$b1P)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.ah("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.fqz(t,A.aF(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1P,w)},
Bn(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$Bn=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$Bn)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.b_(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.S.aN(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b9(u,new B.fAo(),y.U)
r=A.A(r,r.$ti.k("ak.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$Bn,w)},
Ho(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$Ho=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$Ho)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b9(e,new B.fEQ(),y.P)
t=A.A(t,t.$ti.k("ak.E"))
x=3
return A.b(v.aE("String","ngmy_doc_share_index_v1_"+u,C.S.au(t,null)),$async$Ho)
case 3:return A.h(null,w)}})
return A.i($async$Ho,w)},
bDH(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDH=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bn(d),$async$bDH)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fyA(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aGy(f))
x=4
return A.b(B.Ho(d,u),$async$bDH)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDH,w)},
bDI(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDI=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bn(d),$async$bDI)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fyB(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cOO(f))
x=4
return A.b(B.Ho(d,u),$async$bDI)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDI,w)},
adz:function adz(d){this.a=d},
fuw:function fuw(){},
fAl:function fAl(d,e){this.a=d
this.b=e},
fAm:function fAm(d){this.a=d},
fAn:function fAn(){},
cfz:function cfz(d){this.a=d},
byB:function byB(d,e,f,g,h,i,j,k,l){var _=this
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
fAo:function fAo(){},
fEQ:function fEQ(){},
fyA:function fyA(d){this.a=d},
fyB:function fyB(d){this.a=d},
a8I(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a8I=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aS(d,new B.cfE())?3:4
break
case 3:x=5
return A.b(B.b1R(d,e),$async$a8I)
case 5:u=g
if(u!=null){t=u.c
B.OE(d,u.b,e,t)}v=u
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
return A.b(B.b1M(s),$async$a8I)
case 10:case 9:if(g){v=new A.Rl(1,D.Ux,"NGMYDOCSYNC1|"+s)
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
B.OE(d,D.Ay,e,t)
v=new A.Rl(p,D.Ay,t)
x=1
break}v=B.cfD(d,e)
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
return A.b(B.b1L(p,d.length,e),$async$Wy)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cfB(e,C.d.gH(d).a,r.b),$async$Wy)
case 7:case 6:q=r.a
x=8
return A.b(B.OE(d,D.Ux,e,q),$async$Wy)
case 8:v=new A.Rl(d.length,D.Ux,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wy,w)},
Wz(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$Wz=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.Z(d.c,"video/")||d.n0(D.n2)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a8J(d,e),$async$Wz)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.cfw(s,d,e,t),$async$Wz)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b1M(t),$async$Wz)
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
return A.b(B.hbl(),$async$WB)
case 2:x=3
return A.b(B.aTb(),$async$WB)
case 3:return A.h(null,w)}})
return A.i($async$WB,w)},
a8J(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a8J=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b1O()
x=3
return A.b(B.cfA(e,d.a,u),$async$a8J)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8J,w)},
OE(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$OE=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.Ux&&C.a.Z(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aX(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a8J(p,f),$async$OE)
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
return A.b(B.cfv(o,p,u,f),$async$OE)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.cfw(o,p,f,t),$async$OE)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.cfu(o,u,p,f),$async$OE)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.H)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$OE,w)},
b1R(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b1R=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cfC(e,d),$async$b1R)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.WD(!1,!0,d,e),$async$b1R)
case 4:u=g
if(u!=null){t=u.b
v=new A.Rl(u.a,D.Ay,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1R,w)},
cfC(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cfC=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.Wx(d,s,0,1),$async$cfC)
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
return A.i($async$cfC,w)},
cfD(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$cfD=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a8K(null,d,e),$async$cfD)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.hsA(u)
if(t.length>800){v=null
x=1
break}v=new A.Rl(d.length,D.e1C,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfD,w)},
art(d,e,f){return B.hZb(d,e,f)},
hZb(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$art=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.dx(g,"\ufeff"))g=J.oa(g,1)
x=B.hbq(g)?3:4
break
case 3:x=5
return A.b(B.cfx(g),$async$art)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.dx(g,"NGMYDOCSYNC4|")){s=C.a.i(J.oa(g,13))
try{k=B.FC(d,a0,s)
v=k
x=1
break}catch(a1){r=A.ac(a1)
$.am.$1("[doc share video cloud import] "+A.v(r))
v=null
x=1
break}}x=J.dx(g,"NGMYDOCSYNC1|")?6:7
break
case 6:q=C.a.i(J.oa(g,13))
u=9
x=12
return A.b(B.b1K(q),$async$art)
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
case 11:case 7:if(J.dx(g,"NGMYDOCSYNC0|"))try{n=B.hbp(g,"NGMYDOCSYNC0")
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
break}if(J.dx(g,"N2|")){v=B.Jx(C.a.i(J.oa(g,3)),d,a0)
x=1
break}if(J.dx(g,"NGMYDOCSYNC2|")){v=B.Jx(C.a.i(J.oa(g,13)),d,a0)
x=1
break}i=A.ah("https?://\\S+",!0,!1,!1,!1).cE(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c9(k,"/"))h=C.a.aw(k,0,k.length-1)
else h=k
v=B.Jx(h,d,a0)
x=1
break}if(J.er(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.WA(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$art,w)},
Jx(d,e,f){return B.hZ9(d,e,f)},
hZ9(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Jx=A.e(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:g=C.a.i(a0)
f=A.ah("/+$",!0,!1,!1,!1)
e=A.aF(g,f,"")
if(C.a.Z(e,"N2|"))e=C.a.i(C.a.aX(e,3))
if(C.a.Z(e,"NGMYDOCSYNC2|"))e=C.a.i(C.a.aX(e,13))
if(!C.a.Z(e,"http://")&&!C.a.Z(e,"https://"))e="http://"+e
if(C.a.c9(e,"manifest.json")){g=C.a.aw(e,0,e.length-13)
f=A.ah("/+$",!0,!1,!1,!1)
j=A.aF(g,f,"")}else j=e
s=j
r=A.cI(A.v(s)+"/manifest.json",0,null)
q=A.cI(A.v(s)+"/bundle.json",0,null)
u=4
x=7
return A.b(B.b1C(r),$async$Jx)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b1C(A.cI(s,0,null)),$async$Jx)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ca(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.l(g==null?"":g)
x=11
return A.b(B.cf9(o,r,a1,n,a2),$async$Jx)
case 11:m=a4
x=J.ca(m)?12:13
break
case 12:x=14
return A.b(B.cf8(q),$async$Jx)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.WA(l,a2),$async$Jx)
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
return A.i($async$Jx,w)},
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
WA(d,e){return B.hZa(d,e)},
hZa(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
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
return A.b(B.Cx(i,a3,d,k,l,o),$async$WA)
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
return A.i($async$WA,w)},
OD:function OD(d,e){this.a=d
this.b=e},
cfE:function cfE(){},
a2X(d){var x=A.Q(d).ax.a===C.H,w=x?D.aju:D.ah0,v=x?D.alf:C.c,u=x?C.aQ:C.a_,t=x?C.bQ:C.ao,s=x?D.ait:C.bo
return new A.aIA([w,s,v,u,t,x?C.fp:C.bW])},
hJA(d,e){var x=e?C.w.j(0.72):C.ba
return A.cp(null,x,!0,null,new B.h3e(e),d,null,!0,!0,y.N)},
cfj(d,e,f,g,h,i,j,k,l){return new B.Ws(e,l,d,f,k,j,g,h,i,null)},
a_S(d,e,f,g,h,i,j){return new B.bgg(g,h,j,e,i,d,f,null)},
h3e:function h3e(d){this.a=d},
a_P:function a_P(d,e){this.c=d
this.a=e},
aBD:function aBD(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
deA:function deA(d){this.a=d},
dey:function dey(d){this.a=d},
dez:function dez(d){this.a=d},
byc:function byc(){},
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
aFz:function aFz(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
dZr:function dZr(d){this.a=d},
dYP:function dYP(d,e){this.a=d
this.b=e},
dYQ:function dYQ(d,e){this.a=d
this.b=e},
dYo:function dYo(d,e,f){this.a=d
this.b=e
this.c=f},
dYn:function dYn(d){this.a=d},
dYp:function dYp(d,e){this.a=d
this.b=e},
dYu:function dYu(d,e,f){this.a=d
this.b=e
this.c=f},
dYt:function dYt(d){this.a=d},
dZf:function dZf(d,e){this.a=d
this.b=e},
dZg:function dZg(d){this.a=d},
dYM:function dYM(d,e,f){this.a=d
this.b=e
this.c=f},
dYJ:function dYJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dYs:function dYs(d){this.a=d},
dYU:function dYU(d){this.a=d},
dYT:function dYT(){},
dYy:function dYy(d){this.a=d},
dZc:function dZc(d,e){this.a=d
this.b=e},
dZd:function dZd(d,e){this.a=d
this.b=e},
dZe:function dZe(d,e){this.a=d
this.b=e},
dYK:function dYK(d,e){this.a=d
this.b=e},
dYL:function dYL(d,e){this.a=d
this.b=e},
dZ5:function dZ5(d,e){this.a=d
this.b=e},
dZ1:function dZ1(d){this.a=d},
dZ0:function dZ0(d){this.a=d},
dZ2:function dZ2(){},
dZ3:function dZ3(){},
dZ4:function dZ4(d,e){this.a=d
this.b=e},
dZ6:function dZ6(){},
dZ7:function dZ7(d){this.a=d},
dZ_:function dZ_(d,e){this.a=d
this.b=e},
dYV:function dYV(d){this.a=d},
dYW:function dYW(d){this.a=d},
dYX:function dYX(d){this.a=d},
dYY:function dYY(d){this.a=d},
dYZ:function dYZ(d){this.a=d},
dYv:function dYv(){},
dYw:function dYw(d){this.a=d},
dYx:function dYx(d,e){this.a=d
this.b=e},
dYr:function dYr(d,e){this.a=d
this.b=e},
dYq:function dYq(d,e,f){this.a=d
this.b=e
this.c=f},
dYN:function dYN(d){this.a=d},
dYO:function dYO(d,e,f){this.a=d
this.b=e
this.c=f},
dYH:function dYH(d,e){this.a=d
this.b=e},
dYD:function dYD(d){this.a=d},
dYA:function dYA(d,e,f){this.a=d
this.b=e
this.c=f},
dYE:function dYE(d){this.a=d},
dYF:function dYF(d){this.a=d},
dYG:function dYG(){},
dYI:function dYI(d,e){this.a=d
this.b=e},
dYB:function dYB(d){this.a=d},
dYz:function dYz(d,e,f){this.a=d
this.b=e
this.c=f},
dYC:function dYC(){},
dYS:function dYS(d){this.a=d},
dYR:function dYR(d,e){this.a=d
this.b=e},
dZb:function dZb(d,e){this.a=d
this.b=e},
dZ8:function dZ8(d){this.a=d},
dZ9:function dZ9(d,e){this.a=d
this.b=e},
dZa:function dZa(d){this.a=d},
dZo:function dZo(d){this.a=d},
dZm:function dZm(d){this.a=d},
dZn:function dZn(d){this.a=d},
dZp:function dZp(){},
dZq:function dZq(d,e){this.a=d
this.b=e},
dZi:function dZi(d,e){this.a=d
this.b=e},
dZj:function dZj(d,e,f){this.a=d
this.b=e
this.c=f},
dZh:function dZh(d,e,f){this.a=d
this.b=e
this.c=f},
dZk:function dZk(d,e){this.a=d
this.b=e},
dZl:function dZl(d,e){this.a=d
this.b=e},
aBA:function aBA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgf:function bgf(d,e,f){this.c=d
this.d=e
this.a=f},
dew:function dew(){},
dex:function dex(){},
adT:function adT(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
deU:function deU(){},
deT:function deT(d){this.a=d},
a_R:function a_R(d,e,f){this.c=d
this.d=e
this.a=f},
aBF:function aBF(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
deQ:function deQ(d){this.a=d},
deR:function deR(d,e,f){this.a=d
this.b=e
this.c=f},
deS:function deS(d,e){this.a=d
this.b=e},
deO:function deO(d,e){this.a=d
this.b=e},
deM:function deM(d){this.a=d},
deK:function deK(d){this.a=d},
deH:function deH(d){this.a=d},
deN:function deN(d){this.a=d},
deJ:function deJ(d){this.a=d},
deP:function deP(d){this.a=d},
deL:function deL(d){this.a=d},
deI:function deI(d){this.a=d},
a_O:function a_O(d,e,f){this.c=d
this.d=e
this.a=f},
aBC:function aBC(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
det:function det(d){this.a=d},
des:function des(d,e){this.a=d
this.b=e},
deu:function deu(d){this.a=d},
der:function der(d,e){this.a=d
this.b=e},
dev:function dev(d){this.a=d},
deq:function deq(d,e){this.a=d
this.b=e},
dem:function dem(d){this.a=d},
den:function den(d){this.a=d},
deo:function deo(d,e){this.a=d
this.b=e},
dep:function dep(d){this.a=d},
QU:function QU(d,e,f){this.c=d
this.d=e
this.a=f},
aBI:function aBI(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
df6:function df6(d){this.a=d},
df7:function df7(d){this.a=d},
df8:function df8(d){this.a=d},
df9:function df9(d){this.a=d},
dfa:function dfa(d,e){this.a=d
this.b=e},
dfb:function dfb(d){this.a=d},
dfd:function dfd(d){this.a=d},
dfc:function dfc(d){this.a=d},
a_T:function a_T(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aBG:function aBG(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
df2:function df2(d,e){this.a=d
this.b=e},
df3:function df3(d,e){this.a=d
this.b=e},
deV:function deV(d,e,f){this.a=d
this.b=e
this.c=f},
deW:function deW(d){this.a=d},
deX:function deX(){},
df1:function df1(){},
deY:function deY(d,e){this.a=d
this.b=e},
deZ:function deZ(d,e){this.a=d
this.b=e},
df_:function df_(d,e){this.a=d
this.b=e},
df0:function df0(d,e){this.a=d
this.b=e},
adR:function adR(d,e){this.c=d
this.a=e},
del:function del(d){this.a=d},
a_N:function a_N(d){this.a=d},
aBB:function aBB(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a_U:function a_U(d,e){this.c=d
this.a=e},
aBH:function aBH(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
df5:function df5(d){this.a=d},
df4:function df4(d){this.a=d},
bgg:function bgg(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
hZc(){var x,w=$.o8(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"VT"+C.d.i4(v)},
OF(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$OF=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$OF)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_video_relay_v1",null,!1,C.bP),$async$OF)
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
return A.i($async$OF,w)},
a8L(d){return B.hZd(d)},
hZd(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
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
return A.b(B.OF(),$async$WC)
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
u=A.A(new A.X(f,new B.cfG(),t),t.k("K.E"))}if(u.length===0){v=null
x=1
break}s=B.hZc()
t=A.U(u).k("O<1,a7<m,aE>>")
r=A.A(new A.O(u,new B.cfH(s),t),t.k("ak.E"))
x=6
return A.b(B.OF(),$async$WD)
case 6:q=i
J.aN(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=7
return A.b(B.a8L(q),$async$WD)
case 7:x=8
return A.b(B.a8M(r,u,g,s),$async$WD)
case 8:v=new A.bs4(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WD,w)},
aru(d){var x=0,w=A.j(y.y),v,u,t
var $async$aru=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.OF(),$async$aru)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aru,w)},
cfI(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$cfI=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.OF(),$async$cfI)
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
return A.i($async$cfI,w)},
a8M(d,e,f,g){return B.hZe(d,e,f,g)},
hZe(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a8M=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.l(n==null?"":n)
if(J.aa(q)===0){x=8
break}x=10
return A.b(B.ars("media",r,new B.cfF(s,e,g),f,q),$async$a8M)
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
FC(d,e,f){return B.hZf(d,e,f)},
hZf(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FC=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.Z(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$FC)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.aru(b3),$async$FC)
case 7:if(c0){x=6
break}x=8
return A.b(A.bP(C.jg,null,g),$async$FC)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.aru(b3),$async$FC)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.OF(),$async$FC)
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
return A.b(B.b1D(k,n,o,s,b7),$async$FC)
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
a8=A.nO(null,null,a5,a5)
a8.u(0,a2.b)
x=31
return A.b(new A.ac3(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FC)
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
return A.b(B.a8L(e),$async$FC)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FC,w)},
cfG:function cfG(){},
cfH:function cfH(d){this.a=d},
cfF:function cfF(d,e,f){this.a=d
this.b=e
this.c=f},
aTb(){var x=0,w=A.j(y.H),v,u
var $async$aTb=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.i98=null
v=y.H
u=A.ep(null,v)
x=2
return A.b(u,$async$aTb)
case 2:u=A.ep(null,v)
x=3
return A.b(u,$async$aTb)
case 3:u=$.hgY
u=u==null?null:u.bG(0)
x=4
return A.b(y.x.b(u)?u:A.ep(u,v),$async$aTb)
case 4:$.hgY=$.iio=$.iip=null
return A.h(null,w)}})
return A.i($async$aTb,w)},
fEo(d){var x=0,w=A.j(y.H),v,u
var $async$fEo=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.aam){x=1
break}u=new A.bn($.bF,y.d4)
d.c=new B.fEp(new A.c5(u,y.aY))
x=3
return A.b(u.i6(0,C.h3,new B.fEq()),$async$fEo)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fEo,w)},
iij(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.hYX(x):x},
hh3(d){var x=0,w=A.j(y.T),v,u,t
var $async$hh3=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,13))
if(C.a.Z(u,"WR")){v=B.arw(u)
x=1
break}v=B.hbp(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hh3,w)},
hh2(d){var x=0,w=A.j(y.T),v,u,t
var $async$hh2=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,14))
if(C.a.Z(u,"WR")){v=B.arx(u)
x=1
break}v=B.hbp(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hh2,w)},
fZA(d){var x=0,w=A.j(y.T),v
var $async$fZA=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arx(d),$async$fZA)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fZA,w)},
bEF(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bEF=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hh2(d),$async$bEF)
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
return A.i($async$bEF,w)},
frx(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$frx=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.Ww(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.Cx(d.a84(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$frx,w)},
Hp(d,e,f){return B.ikL(d,e,f)},
ikL(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Hp=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.hh3(a1),$async$Hp)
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
return A.b($.hLC().aGS(D.dKz,null),$async$Hp)
case 4:l=d.hgY=a4
f.a="file"
f.b="application/octet-stream"
k=new A.adv(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bn($.bF,y.b1)
l.y=new B.fF9(f,k,new B.fFa(f,a2,k,j,a0,p),a2,j,a0,p,new A.c5(t,y.ch))
x=5
return A.b(l.a9s(0,new B.YN(r,"offer")),$async$Hp)
case 5:d=l
x=7
return A.b(l.amS(0),$async$Hp)
case 7:x=6
return A.b(d.a9k(0,a4),$async$Hp)
case 6:x=8
return A.b(B.fEo(l),$async$Hp)
case 8:x=9
return A.b(l.arh(),$async$Hp)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.iij(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.S.au(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.ary(m,h),$async$Hp)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.hsA(h)
case 11:v=new A.brj(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Hp,w)},
fEp:function fEp(d){this.a=d},
fEq:function fEq(){},
fFa:function fFa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fF9:function fF9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fF8:function fF8(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
imO(d){switch(d){case"new":return D.eMs
case"checking":return D.eMt
case"connected":return D.eMv
case"completed":return D.eMu
case"failed":return D.eMx
case"disconnected":return D.eMy
case"closed":return D.aT3
case"count":return D.eMw}return D.aT3},
imP(d){switch(d){case"new":return D.aT4
case"gathering":return D.eMz
case"complete":return D.aam}return D.aT4},
ixW(d){switch(d){case"stable":return D.eMA
case"have-local-offer":return D.eMB
case"have-local-pranswer":return D.eMD
case"have-remote-offer":return D.eMC
case"have-remote-pranswer":return D.eME
case"closed":return D.aTa}return D.aTa},
iw5(d){switch(d){case"new":return D.aT7
case"connecting":return D.aT8
case"connected":return D.aT9
case"closed":return D.aan
case"disconnected":return D.aT6
case"failed":return D.aT5}return D.aan},
ab1:function ab1(d,e){this.a=d
this.b=e},
PD:function PD(d,e){this.a=d
this.b=e},
YM:function YM(d,e){this.a=d
this.b=e},
PC:function PC(d,e){this.a=d
this.b=e},
G3:function G3(d,e){this.a=d
this.b=e},
ctd:function ctd(){},
hd8(d){var x=new B.G2()
x.a=d
x.b=!0
return x},
G2:function G2(){this.b=this.a=$},
ab0:function ab0(){},
avR:function avR(){},
YN:function YN(d,e){this.a=d
this.b=e},
hbl(){var x=0,w=A.j(y.H)
var $async$hbl=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hbl,w)},
hbo(d,e,f){var x=0,w=A.j(y.T),v
var $async$hbo=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.Z(e.c,"video/")||e.n0(D.n2))){v=null
x=1
break}v=B.fZR(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hbo,w)},
hsA(d){var x,w=F.agq.a65(C.dX.aM(d),null)
if(w.length===0){x=C.dX.aM(d)
return C.cO.gcl().aM(x)}return C.cO.gcl().aM(w)},
hYW(d){var x,w,v=C.cN.aM(d)
try{x=C.cf.cF(0,F.agp.bgn(v,!1))
return x}catch(w){x=C.cf.cF(0,v)
return x}},
hbp(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.Z(t,s))return B.hYW(C.a.aX(t,s.length))
w=e+"|"
if(C.a.Z(t,w)){x=C.a.aX(t,w.length)
try{v=C.cf.cF(0,C.cN.aM(x))
return v}catch(u){return x}}return null},
hYX(d){var x,w,v,u,t,s=A.a([],y.s)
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
if(C.a.Z(t,"a=candidate")){if(v>=2)continue;++v}s.push(t)}return C.d.aK(s,"\n")},
hYY(){var x,w=$.o8(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"DS"+C.d.i4(v)},
b1J(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b1J=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bP),$async$b1J)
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
return A.i($async$b1J,w)},
cfo(d,e){return B.hYZ(d,e)},
hYZ(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$cfo=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.iP("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d3,null),$async$cfo)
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
return A.i($async$cfo,w)},
b1M(d){var x=0,w=A.j(y.y),v,u,t
var $async$b1M=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1J(d),$async$b1M)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.l(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1M,w)},
b1L(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b1L=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.hYY()
r=C.a.i(f)
t=C.dX.aM(s)
x=3
return A.b(B.cfo(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cO.gcl().aM(t),"usesRemaining",999999,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$b1L)
case 3:if(!h){v=null
x=1
break}v=new A.a1U("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1L,w)},
b1K(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b1K=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.aa(o)===0){v=null
x=1
break}x=3
return A.b(B.b1J(o),$async$b1K)
case 3:r=f
if(r==null){v=null
x=1
break}q=J.t(r,"payload")
u=J.l(q==null?"":q)
if(J.aa(u)===0){v=null
x=1
break}try{t=C.cf.cF(0,C.cN.aM(u))
if(J.iR(t).length===0){v=null
x=1
break}v=t
x=1
break}catch(n){s=A.ac(n)
$.am.$1("[doc share qr stash] decode "+A.v(o)+": "+A.v(s))
v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$b1K,w)},
cfp(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$cfp=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.aa(q)===0){x=1
break}u=4
x=7
return A.b(O.bFC("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d3),$async$cfp)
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
return A.i($async$cfp,w)},
b1N(d){var x=0,w=A.j(y.h),v,u,t
var $async$b1N=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.Jt(),$async$b1N)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a4(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1N,w)},
arp(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$arp=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arp)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.b_(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b1N(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arp,w)},
arn(d,e){var x=0,w=A.j(y.H)
var $async$arn=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arn)
case 3:x=2
return A.b(g.aE("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$arn)
case 2:return A.h(null,w)}})
return A.i($async$arn,w)},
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
return A.b(A.Jt(),$async$a8D)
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
return A.b(B.arn(f,u),$async$a8D)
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
return A.b(A.Jt(),$async$a8E)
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
return A.b(B.arn(g,q),$async$a8E)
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
return A.b(A.Jt(),$async$a8F)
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
s=B.b1G(d,J.l(s==null?"":s))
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
return A.b(r.aE("String","ngmy_doc_share_school_session_"+s,C.S.au(A.J(["loginCode",q,"schoolName",J.l(t==null?"Organization":t),"loginAt",new A.Y(Date.now(),0,!1).ac().al()],p,p),null)),$async$a8F)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8F,w)},
cfq(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cfq=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.aa(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$cfq)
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
return A.i($async$cfq,w)},
Ju(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$Ju=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cfq(d),$async$Ju)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.l(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b1N(t),$async$Ju)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.aro(d),$async$Ju)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b1G(e,J.l(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.aro(d),$async$Ju)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Ju,w)},
aro(d){var x=0,w=A.j(y.H)
var $async$aro=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$aro)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$aro)
case 2:return A.h(null,w)}})
return A.i($async$aro,w)},
b1O(){var x,w=$.o8(),v=J.eI(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(32)]
return C.d.i4(v)},
a8G(d){var x=C.a.i(d),w=A.ah("[^A-Z0-9]",!0,!1,!1,!1),v=A.aF(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hbq(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.ah("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.ah("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
cft(d){return B.hZ0(d)},
hZ0(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$cft=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a8G(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bP),$async$cft)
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
return A.i($async$cft,w)},
arr(d,e){return B.hZ1(d,e)},
hZ1(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$arr=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a8G(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.iP("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d3,null),$async$arr)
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
return A.i($async$arr,w)},
cfv(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfv=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8G(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.arr(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfv)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfv,w)},
cfu(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfu=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8G(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.arr(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfu)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfu,w)},
cfw(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$cfw=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8G(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.arr(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfw,w)},
cfx(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$cfx=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hbq(d)){v=null
x=1
break}x=3
return A.b(B.cft(d),$async$cfx)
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
return A.i($async$cfx,w)},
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
arv(d){return B.hZg(d)},
hZg(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$arv=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$arv)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iP("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d3,null),$async$arv)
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
return A.i($async$arv,w)},
arw(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$arw=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.aa(j)===0||!J.dx(j,"WR")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arw)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a8N(),$async$arw)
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
if(J.iR(p).length===0){v=null
x=1
break}m=y.N
l=y.z
o=A.dC(A.a4(r,m,l),m,l)
J.aN(o,"offerConsumedAt",new A.Y(Date.now(),0,!1).ac().al())
J.aN(s,j,o)
x=9
return A.b(B.arv(s),$async$arw)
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
return A.i($async$arw,w)},
ary(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$ary=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.cg(),$async$ary)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a8N(),$async$ary)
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
return A.b(B.arv(u),$async$ary)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ary,w)},
arx(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$arx=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arx)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a8N(),$async$arx)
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
return A.i($async$arx,w)},
aqm(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$aqm=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aU.aB$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbg()
if(!(p instanceof A.ox)){v=null
x=1
break}x=3
return A.b(p.lG(e),$async$aqm)
case 3:r=g
u=4
x=7
return A.b(r.hu(C.h6),$async$aqm)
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
return A.i($async$aqm,w)},
itU(d,e){var x,w,v=J.eI(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b3(C.n.v(w),5,"0")
return v},
fXL(d){return B.itW(d)},
itW(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$fXL=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").Ud(d,3600),$async$fXL)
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
return A.i($async$fXL,w)},
E_(d,e,f,g,h,i){var x=null
return B.itT(d,e,f,g,h,i)},
itT(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$E_=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.hsD(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hbs(r),$async$E_)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.fXL(o),$async$E_)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a8H(r),$async$E_)
case 14:v=null
x=1
break
case 13:e=$.bF.h(0,C.aWQ)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.I6(A.a([],g))
x=15
return A.b(d.fl(0,A.awG("GET",A.cI(n,0,null))).d5(0,C.H2),$async$E_)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a8H(r),$async$E_)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.Lk(d)
u=19
case 22:x=24
return A.b(d.A(),$async$E_)
case 24:if(!b2){x=23
break}k=d.gN(0)
q+=J.aa(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b1Q(r,k),$async$E_)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a5(0),$async$E_)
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
return A.b(B.a8H(r),$async$E_)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$E_,w)},
aSQ(d){return B.itV(d)},
itV(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aSQ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").U(0,d),$async$aSQ)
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
return A.i($async$aSQ,w)}},D,N,W,X,Y,Z
J=c[1]
A=c[0]
C=c[2]
O=c[66]
I=c[103]
P=c[314]
Q=c[53]
F=c[306]
K=c[195]
G=c[68]
R=c[272]
S=c[273]
E=c[263]
H=c[106]
T=c[71]
U=c[196]
V=c[270]
L=c[250]
M=c[315]
B=a.updateHolder(c[26],B)
D=c[313]
N=c[244]
W=c[78]
X=c[289]
Y=c[297]
Z=c[87]
B.cte.prototype={
aGS(d,e){return this.cQm(d,e)},
cQm(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aGS=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dC(r,s,t)
t.u(0,d)
u=new q(A.ky(A.cy(t)))
t=J.l(u)
v=B.i2F(C.cO.gcl().aM(new A.cX(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aGS,w)}}
B.b6H.prototype={
bCt(d){var x=this,w=x.w
w.onclose=A.hH(new B.ct9(x))
w.onopen=A.hH(new B.cta(x))
w.onmessage=A.hH(new B.ctb(x))
w.onbufferedamountlow=A.hH(new B.ctc(x))},
gd3(d){return this.x},
ajb(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$ajb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.G2()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hd8(J.eO(d))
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
case 8:v=t.hd8(s.apA(f,0,null))
x=1
break
case 7:case 4:v=B.hd8(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ajb,w)}}
B.b6I.prototype={
bCu(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hH(new B.ctf(x)))
w.addEventListener("icecandidate",A.hH(new B.ctg(x)))
w.addEventListener("iceconnectionstatechange",A.hH(new B.cth(x)))
w.onicegatheringstatechange=A.hH(new B.cti(x))
w.addEventListener("signalingstatechange",A.hH(new B.ctj(x)))
if(!$.hl8())w.addEventListener("connectionstatechange",A.hH(new B.ctk(x)))
w.addEventListener("negotiationneeded",A.hH(new B.ctl(x)))
w.addEventListener("track",A.hH(new B.ctm(x)))},
amS(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$amS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.ee(s.createAnswer(A.ky(A.cy(A.S(y.N,y.z)))),y.aQ),$async$amS)
case 3:t=f
v=new B.YN(t.sdp,t.type)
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
arh(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$arh=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.YN(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arh,w)},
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
B.adS.prototype={
a8(){return"_DocShareEntry."+this.b}}
B.a_Q.prototype={
S(){return new B.aBE()},
gd4(){return this.c}}
B.aBE.prototype={
a1(){this.a3()
this.afJ()},
afJ(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afJ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1H(u.e,u.c),$async$afJ)
case 2:t=e
if(v.c!=null)v.l(new B.deE(v,t))
return A.h(null,w)}})
return A.i($async$afJ,w)},
RJ(){var x=0,w=A.j(y.H),v,u=this,t
var $async$RJ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.ark(t.e,t.c,!1),$async$RJ)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fCC)
x=1
break}x=4
return A.b(B.a8B(u.a.c,"individual"),$async$RJ)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a8(t,!1).a7G(A.ek(new B.deB(u),!1,null,y.H)),$async$RJ)
case 5:case 1:return A.h(v,w)}})
return A.i($async$RJ,w)},
Kv(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Kv=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fCe(o),$async$Kv)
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
break}if(!p){o.L(y.q).f.T(D.fzE)
x=1
break}x=5
return A.b(B.a8B(u.a.c,"member"),$async$Kv)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a8(o,!1).a7G(A.ek(new B.deD(u),!1,null,y.H)),$async$Kv)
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
return A.b(B.arp(u.a.c),$async$ze)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fCJ(o),$async$ze)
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
break}if(!p){o.L(y.q).f.T(D.fzA)
x=1
break}x=10
return A.b(B.arp(u.a.c),$async$ze)
case 10:o=u.c
if(o==null){x=1
break}o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a8(o,!1).a7G(A.ek(new B.deC(u),!1,null,y.H)),$async$ze)
case 11:case 1:return A.h(v,w)}})
return A.i($async$ze,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H,q=r?C.wz:C.uv,p=B.hbn(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.e9,y.m).w
w=A.p(28)
v=A.a([new A.ad(0,C.I,C.ax.j(0.35),C.fP,24)],y.V)
u=y.p
v=A.r(s,A.x(A.a([A.r(s,D.fWc,C.f,s,s,new A.q(C.c.j(0.2),s,s,A.p(20),s,s,C.o),s,s,s,s,C.hx,s,s,s),C.ay,D.hez,C.Y,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.n(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),C.f,s,s,new A.q(s,s,s,w,v,D.cbR,C.o),s,s,s,s,C.eB,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lQ(s,new B.deG(),s),C.Q,v,C.ee,A.c(w,s,s,s,s,s,s,A.n(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.ak,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.n(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ad)
if(!t.a.x)C.d.u(w,A.a([new B.ael(C.f8,C.aFk,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcjn(),s),C.ad],u))
w.push(new B.ael(C.pL,C.a5H,"Team Member","Sign in with your organization access code + password",t.gckf(),s))
w.push(C.ad)
w.push(new B.ael(C.arg,C.a7p,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcjL(),s))
return A.cc(s,q,A.bo(!0,A.cf(A.x(w,C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.af,!0,!1),s,!1,!1,s,s)}}
B.ael.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.p(22)
q=A.p(22)
x=t.d
w=A.M(C.d.gH(x).j(0.35),C.r,1)
v=A.p(16)
u=y.p
return A.aI(!1,C.a4,!0,s,A.aM(!1,r,!0,A.eM(A.B(A.a([A.r(s,A.W(t.c,C.c,s,s,s,30),C.f,s,s,new A.q(s,s,s,v,s,new A.ab(C.a5,C.a8,C.x,x,s,s),C.o),s,56,s,s,s,s,s,56),C.eO,A.E(A.x(A.a([A.c(t.e,s,s,s,s,s,s,C.nb,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.n(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),1),A.W(C.zs,C.d.gH(x).j(0.7),s,s,s,16)],u),C.m,s,C.e,C.j,0,s,s),s,new A.q(p,s,w,q,s,s,C.o),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.aj)}}
B.aEc.prototype={}
B.aHj.prototype={}
B.jP.prototype={
n0(d){var x=this.b,w=C.a.ov(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aX(x,w+1).toLowerCase())},
garY(){var x=this.d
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
bfQ(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jP(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cOO(d){return this.bfQ(null,d)},
aGy(d){return this.bfQ(d,null)}}
B.Wq.prototype={
S(){return new B.aFx(new A.cA(null,y.A))},
gd4(){return this.c}}
B.aFx.prototype={
a1(){this.a3()
this.afK()},
afK(){var x=0,w=A.j(y.H),v,u=this,t
var $async$afK=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Cw(u.a.c),$async$afK)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dYk(u,t))
case 1:return A.h(v,w)}})
return A.i($async$afK,w)},
afL(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$afL=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.h0(new A.fS(s)),$async$afL)
case 3:t=u.c
if(t!=null)t.L(y.q).f.T(D.fDw)
case 1:return A.h(v,w)}})
return A.i($async$afL,w)},
a09(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a09=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.aqm(s.d,4),$async$a09)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rB(r,"ngmy_my_code_"+m+".png"),$async$a09)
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
return A.i($async$a09,w)},
ajz(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ajz=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.abD("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$ajz)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajz,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.H,n=o?C.wz:C.uv,m=o?C.c:C.a_,l=A.fe(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.kI
else if(q.e==null)x=A.at(new A.C(C.eB,A.c("Could not create your code. Check internet and try again.",p,p,p,p,p,p,A.n(p,p,m.j(0.7),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),C.K,p,p),p),p,p,p)
else{x=A.c("Share this code or QR so anyone can send documents directly to your Doc Share.",p,p,p,p,p,p,A.n(p,p,m.j(0.65),p,p,p,p,p,p,p,p,14,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),C.K,p,p)
w=C.ax.j(o?0.35:0.12)
w=A.a([w,C.bk.j(o?0.2:0.08)],y.O)
v=A.p(20)
u=A.M(C.ax.j(0.4),C.r,1)
t=A.c("MY CODE",p,p,p,p,p,p,A.n(p,p,m.j(0.55),p,p,p,p,p,p,p,p,11,p,p,C.F,p,p,!0,p,1.2,p,p,p,p,p,p),p,p,p)
s=q.e
s.toString
r=y.p
w=A.r(p,A.x(A.a([t,C.Q,A.c(s,p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,L.A5,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.ak,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.n(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.m,p,C.e,C.j,0,C.p),C.f,p,p,new A.q(p,p,u,v,p,new A.ab(C.a5,C.a8,C.x,w,p,p),C.o),p,p,p,p,P.anD,p,p,1/0)
v=A.p(20)
u=A.a([new A.ad(0,C.I,C.ax.j(0.2),C.e_,24)],y.V)
s=q.e
s.toString
r=A.cf(A.x(A.a([x,C.o3,w,C.lR,new A.dS(A.r(p,A.r0(p,p,!1,B.hYS(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.q(C.c,p,p,v,u,p,C.o),p,p,p,p,C.bR,p,p,p),q.d),C.ad,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.n(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lR,A.B(A.a([A.E(A.eh(I.Dy,p,C.WW,q.gcbC(),p),1),C.ar,A.E(A.dp(C.zV,p,C.acK,q.gcbD(),A.br(C.ax,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.m,p,C.e,C.j,0,p,p),C.Y,new A.a6(1/0,p,A.eh(N.a4w,p,D.hae,q.gcz6(),p),p)],r),C.m,p,C.e,C.j,0,C.p),C.t,p,C.y,p,p,W.aoe,p,p,C.ah)
x=r}return A.cc(l,n,x,p,!1,!1,p,p)}}
B.Wu.prototype={
S(){return new B.aFA(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aFA.prototype={
a1(){var x,w
this.a3()
x=this.a.e
w=B.Js(x==null?"":x)
if(w!=null)this.d.sb7(0,w)},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
a0a(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a0a=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.Js(u.d.a.a)
if(t==null){u.l(new B.dZt(u))
x=1
break}u.l(new B.dZu(u))
s=u.a
r=s.c
x=3
return A.b(B.a8z(s.d,new B.dZv(u),t,r),$async$a0a)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.dZw(u))
if(q){s=u.c
s.toString
A.a8(s,!1).P(!0)}case 1:return A.h(v,w)}})
return A.i($async$a0a,w)},
a3F(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a3F=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ca(r.a.d)){x=1
break}r.l(new B.dZx(r))
u=4
q=J.eD(r.a.d)
x=7
return A.b(B.t7(r.a.c,q),$async$a3F)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.dZy(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.aa(r.a.d)>1?"NGMY Doc Share ("+J.aa(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.ajm(p,m,l,j,k),$async$a3F)
case 8:o=e
if(r.c!=null)r.l(new B.dZz(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ac(h)
if(r.c!=null)r.l(new B.dZA(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dZB(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a3F,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===C.H,i=j?D.aju:D.ah0,h=j?D.alf:C.c,g=j?C.aQ:C.a_,f=j?C.bQ:C.ao,e=j?D.ait:C.bo
i=[i,e,h,g,f,j?C.fp:C.bW]
x=A.Q(d).ax.a===C.H
w=J.aa(l.a.d)
h=i[0]
g=i[3]
g=A.fe(k,k,k,!0,!0,h,k,1,k,k,0,!1,k,!1,g,k,k,k,!0,k,k,k,C.L,k,A.c("Send to their Code",k,k,k,k,k,k,A.n(k,k,g,k,k,k,k,k,k,k,k,k,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k,k,k,1,k,!0)
f=i[5]
e=y.O
f=A.ao(k,new A.du(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([f.j(x?0.18:0.12),i[5].j(0)],e),k,k),C.a7),k,200,k,k,k,k,k,200),k),k,k,k,-50,-70,k)
v=A.ao(80,new A.du(!0,A.r(k,k,C.f,k,k,new A.q(k,k,k,k,k,new A.c_(C.A,0.5,C.x,k,0,A.a([C.ax.j(x?0.12:0.08),C.ax.j(0)],e),k,k),C.a7),k,170,k,k,k,k,k,170),k),k,k,-60,k,k,k)
u=i[2]
t=A.p(22)
s=A.M(i[1],C.r,1)
r=y.p
t=A.r(k,A.B(A.a([A.r(k,D.c_A,C.f,k,k,new A.q(k,k,k,A.p(16),k,new A.ab(C.aC,C.aH,C.x,A.a([i[5].j(0.85),C.ax],e),k,k),C.o),k,52,k,k,k,k,k,52),C.eO,A.E(A.x(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.n(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.j,0,C.p),1)],r),C.m,k,C.e,C.j,0,k,k),C.f,k,k,new A.q(u,k,s,t,k,k,C.o),k,k,k,k,C.f7,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.n(k,k,i[3],k,k,k,k,k,k,k,L.A5,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.zL(A.ah("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.blK()],y.E)
p=A.n(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aQ(k,C.M,u==null,k,!0,C.t,k,A.aR(),l.d,k,k,k,k,k,2,A.bC(k,k,k,C.P5,k,k,"",k,!0,new A.b7(4,A.p(18),new A.ay(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b7(4,A.p(18),new A.ay(C.ax,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.dZC(l),k,!1,k,k,!1,k,!0,k,C.ag,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.n8,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.p(18)
n=A.M(i[1],C.r,1)
m=J.HT(l.a.d,4)
m=A.A(new A.O(m,new B.dZD(x,new A.aIA(i)),m.$ti.k("O<ak.E,w>")),y.c7)
if(J.aa(l.a.d)>4)m.push(new A.C(C.kR,A.c("+ "+(J.aa(l.a.d)-4)+" more",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a6,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.bI,s,C.Q,e,C.Q,q,C.dr,p,C.Q,A.r(k,A.x(m,C.m,k,C.e,C.j,0,C.p),C.f,k,k,new A.q(o,k,n,u,k,k,C.o),k,k,k,k,C.ek,k,k,k)],r)
if(l.r!=null){u=C.ax.j(x?0.16:0.1)
t=A.p(14)
s=A.M(C.ax.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fy7)
else q.push(A.W(C.lj,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.n(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aO,A.db(k,A.B(q,C.m,k,C.e,C.j,0,k,k),k,k,C.b4,new A.q(u,k,s,t,k,k,C.o),C.iL,k,k,k,k,C.fm,k,k,k)],r))}e=A.E(A.cf(A.x(e,C.al,k,C.e,C.j,0,C.p),C.t,k,C.y,k,k,D.bI1,k,k,C.ah),1)
u=l.f?k:l.gcz7()
t=i[3]
s=i[1]
q=A.p(16)
s=A.eh(N.a4w,k,D.hbj,u,A.dq(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cB,k,new A.bc(q,C.a1),new A.ay(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcbE()
t=A.br(C.ax,k,k,0,C.c,k,C.oz,k,new A.bc(A.p(16),C.a1),k,k,k)
return A.cc(g,h,new A.an(C.a0,k,C.ac,C.t,A.a([f,v,A.bo(!0,A.lB(new B.dZE(),A.x(A.a([e,new A.C(D.bHw,A.x(A.a([s,C.Q,i,C.ad,A.bS(l.f?C.vQ:D.h9A,k,u,t)],r),C.al,k,C.e,C.j,0,C.p),k)],r),C.m,k,C.e,C.j,0,C.p),C.cn,C.amo,k,k,new A.bp(0,1,y.X),y.i),!0,!1,C.af,!0,!0)],r),k),k,!1,!1,k,k)}}
B.blK.prototype={
tQ(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.f5(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.ah("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.ah("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bh(v,A.hx(C.bz,v.length),C.aN)}}
B.Wr.prototype={
S(){return new B.aFy()}}
B.aFy.prototype={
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
break}r.l(new B.dYl(r))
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
break}if(!q){p.L(y.q).f.T(D.fD8)
s=[1]
x=4
break}p.L(y.q).f.T(D.fBL)
p=r.c
p.toString
A.a8(p,!1).P(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.dYm(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$afM,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H?C.wz:C.uv,q=A.fe(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h2o,s,s,s,1,s,!0),p=A.r(s,D.bzJ,C.f,s,s,new A.q(s,s,s,A.p(22),s,E.Iz,C.o),s,s,s,s,C.ag,s,s,s),o=t.d
o===$&&A.d()
o=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),o,s,s,s,s,s,2,D.c6D,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a9,s,C.as,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),x,s,s,s,s,s,2,D.c6z,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a9,s,C.as,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),w,s,s,s,s,s,2,D.c6M,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a9,s,C.as,s,s,s,s)
v=t.r?s:t.gcbF()
u=A.br(C.ax,s,s,s,s,C.iV,s,s,s,s,s,s)
return A.cc(q,r,A.cf(A.x(A.a([p,C.dr,o,C.ad,x,C.ad,w,C.o3,A.bS(t.r?C.vQ:C.aZB,s,v,u)],y.p),C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,C.ag,s,s,C.ah),s,!1,!1,s,s)}}
B.adz.prototype={}
B.byB.prototype={
a6m(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a6m=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.c8(r.a84()))
x=3
return A.b(B.Sw(t,s),$async$a6m)
case 3:if(!e){$.am.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a6m,w)},
gd4(){return this.a}}
B.OD.prototype={
a8(){return"NgmyDocShareQrMode."+this.b}}
B.a_P.prototype={
S(){return new B.aBD(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aBD.prototype={
a1(){this.a3()
$.aU.ry$.push(new B.deA(this))},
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
C(d){var x=this,w=null,v=B.a2X(d),u=x.a.c,t=u?C.BX:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.wz:v.a[0],p=A.p(24),o=A.M(C.ax.j(0.35),C.r,1),n=y.V,m=A.a([new A.ad(0,C.I,C.ax.j(u?0.25:0.12),C.fP,32)],n),l=A.r(w,D.c4k,C.f,w,w,new A.q(w,w,w,A.p(18),A.a([new A.ad(0,C.I,C.ax.j(0.4),C.cH,16)],n),C.auP,C.o),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.n(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.n(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.n(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.F,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.zL(A.ah("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.byc()],y.E),g=A.n(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.P,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aQ(!1,C.M,!1,w,!0,C.t,w,A.aR(),x.d,w,w,w,w,w,2,A.bC(w,w,w,C.Hi,w,w,"",w,!0,new A.b7(4,A.p(16),new A.ay(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b7(4,A.p(16),D.b83),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.dey(x),w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.n8,w,w,w,w)
f=f[1]
h=y.p
return A.eW(w,C.L,new A.cV(E.YG,new A.bQ(new A.q(t,w,o,p,m,w,C.o),C.bl,new A.C(C.Hr,A.x(A.a([l,C.aO,k,C.Q,j,C.ee,i,C.ee,A.B(A.a([A.E(A.ec(C.qd,new B.dez(d),A.dq(w,w,w,w,w,w,w,w,w,s,w,w,C.cB,w,new A.bc(A.p(14),C.a1),new A.ay(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bQ(new A.q(w,w,w,A.p(14),A.a([new A.ad(0,C.I,C.ax.j(0.35),C.cZ,12)],n),M.Rc,C.o),C.bl,A.aI(!1,C.a4,!0,w,A.aM(!1,A.p(14),!0,D.eFP,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcbK(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.aj),w),2)],h),C.m,w,C.e,C.j,0,w,w)],h),C.m,w,C.e,C.O,0,C.p),w),w),w),w,w,w,C.a1R,w,C.dh,w,w,w)}}
B.byc.prototype={
tQ(d,e){return e.aGA(e.a.toUpperCase())}}
B.Ws.prototype={
S(){return new B.aFz(A.a([],y.r),A.aS(y.N))},
gd4(){return this.c}}
B.aFz.prototype={
a1(){var x=this
x.a3()
x.uM()
x.w=A.dD(C.lf,new B.dZr(x))},
t(){var x=this.w
if(x!=null)x.a5(0)
B.WB()
this.a4()},
a2q(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a2q=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OC(u.a.c),$async$a2q)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.Bn(u.a.c),$async$a2q)
case 4:u.l(new s.dYP(u,e))
u.iC("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a2q,w)},
uM(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uM=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OC(u.a.c),$async$uM)
case 3:t=e
x=4
return A.b(B.Bn(u.a.c),$async$uM)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.dYQ(u,s))
if(t>0)u.iC("Received "+A.v(t)+" file(s) via My Code.")
u.OQ(u.d)
B.Cw(u.a.c)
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
break}new B.dYo(u,r,p).$0()
u.c.eU()
case 7:if(!(C.a.Z(r.c,"video/")||r.n0(D.n2))){q=r.x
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
return A.b(B.Bn(u.a.c),$async$OQ)
case 12:u.l(new o.dYp(u,f))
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
break}u.l(new B.dYu(u,d,t))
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
uN(d,e){return this.cK5(d,e)},
cK5(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uN=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.dZf(r,e))
u=3
x=6
return A.b(d.$0(),$async$uN)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.dZg(r))
$.eJ.mU()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uN,w)},
gaYh(){var x=this.a
return x.f||x.r||x.w},
Jk(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$Jk=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gaYh()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.cfm(s,n,r,q,o,t),$async$Jk)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iC("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.fQq(o,u.a.c),$async$Jk)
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
return A.b(B.E1(s,o,r,q,n,t),$async$Jk)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Jk,w)},
a1s(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a1s=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arp(u.a.c),$async$a1s)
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
return A.b(A.a8(t,!1).cf(A.ek(new B.dYM(u,r,q),!1,null,y.H)),$async$a1s)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a1s,w)},
a2B(d){return this.csF(d)},
csE(){return this.a2B(1)},
csF(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a2B=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gaYh()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.arm(u.a.c),$async$a2B)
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
return A.b(u.uN(new B.dYJ(u,d,null,e,f),"Uploading\u2026"),$async$adD)
case 3:case 1:return A.h(v,w)}})
return A.i($async$adD,w)},
bGz(){B.hIK(!1,new B.dYs(this))
return},
cxH(){this.l(new B.dYU(this))},
aB2(){var x=0,w=A.j(y.H),v=this
var $async$aB2=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bGz()
return A.h(null,w)}})
return A.i($async$aB2,w)},
adz(){var x=0,w=A.j(y.H),v=this
var $async$adz=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dYy(v),"Importing\u2026"),$async$adz)
case 2:return A.h(null,w)}})
return A.i($async$adz,w)},
Ty(d){return this.cJn(d)},
cJn(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$Ty=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.Z(t,"video/")||d.n0(D.n2)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cf(A.ek(new B.dZc(u,d),!1,null,y.H)),$async$Ty)
case 5:x=1
break
case 4:x=C.a.Z(t,"image/")||d.n0(D.Th)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a8(t,!1).cf(A.ek(new B.dZd(u,d),!1,null,y.H)),$async$Ty)
case 8:x=1
break
case 7:x=u.c3g(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a8(t,!1).cf(A.ek(new B.dZe(u,d),!1,null,y.H)),$async$Ty)
case 11:x=1
break
case 10:u.iC("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$Ty,w)},
c3g(d){var x,w
if(C.a.Z(d.c,"audio/"))return!0
x=d.b
w=C.a.ov(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.cVE,C.a.aX(x,w+1).toLowerCase())},
ahj(d){return this.cjr(d)},
cjr(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahj=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.Z(d.c,"video/")||d.n0(D.n2)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cf(A.ek(new B.dYK(u,d),!1,null,y.H)),$async$ahj)
case 5:x=1
break
case 4:u.l(new B.dYL(u,d))
case 1:return A.h(v,w)}})
return A.i($async$ahj,w)},
SV(d){return this.cAA(d)},
cAA(d){var x=0,w=A.j(y.H),v,u=this,t,s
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
return A.b(u.uN(new B.dZ5(u,d),"Preparing QR\u2026"),$async$SV)
case 4:case 1:return A.h(v,w)}})
return A.i($async$SV,w)},
ajZ(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$ajZ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZ6(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZ7(q),s),s.k("K.E"))
if(r.length===0){u.iC("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.SV(r),$async$ajZ)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajZ,w)},
ajS(d){return this.cA8(d)},
cA8(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ajS=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a2X(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZ_(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$ajS)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.Ty(d)
break
case"qr":u.SV(A.a([d],y.r))
break
case"send_my_code":u.ck4(A.a([d],y.r))
break
case"save":u.aji(d)
break
case"delete":u.Kb(d)
break}case 1:return A.h(v,w)}})
return A.i($async$ajS,w)},
YX(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$YX=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dYv(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dYw(q),s),s.k("K.E"))
if(r.length===0){u.iC("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.r8(t,s.c,s.f),$async$YX)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dYx(u,r),"Preparing file\u2026"),$async$YX)
case 4:case 1:return A.h(v,w)}})
return A.i($async$YX,w)},
ais(d){return this.cqW(d)},
cqW(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$ais=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hJA(d,!1),$async$ais)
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
return A.b(B.fYS(u,v.a.c),$async$ahp)
case 2:return A.h(null,w)}})
return A.i($async$ahp,w)},
bGy(){B.hIK(!1,new B.dYr(this,null))
return},
Ku(d,e){return this.ck5(d,e)},
b3T(d){return this.Ku(null,d)},
ck4(d){return this.Ku(d,null)},
ck5(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Ku=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.U(p).k("X<1>")
k=A.A(new A.X(p,new B.dYN(s),o),o.k("K.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.zK.co().apA(!0,C.a2K,!1),$async$Ku)
case 10:r=g
if(r==null||J.ca(r.a)){x=1
break}x=11
return A.b(s.uN(new B.dYO(l,s,r),"Preparing\u2026"),$async$Ku)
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
return A.b(B.bGL(p,l,e,s.a.c),$async$Ku)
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
x=C.a.Z(q,"NGMYDOCRCV|")||C.a.Z(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.hYR(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b3T(t),$async$JB)
case 8:x=6
break
case 7:u.iC("Invalid My Code QR.")
case 6:x=1
break
case 4:s=A.ah("^\\d{6}$",!0,!1,!1,!1)
if(s.b.test(r)){u.iC("NGMY Transfer is no longer available. Use My Code or Share via QR.")
x=1
break}x=C.a.Z(d,"NGMYDOCSYNC3|")||C.a.Z(d,"NGMYDOCSYNC3|z|")?9:10
break
case 9:x=11
return A.b(u.uN(new B.dYH(u,d),"Receiving video\u2026"),$async$JB)
case 11:x=1
break
case 10:x=12
return A.b(u.uN(new B.dYI(u,d),"Receiving\u2026"),$async$JB)
case 12:case 1:return A.h(v,w)}})
return A.i($async$JB,w)},
Fv(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Fv=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.Hw()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.ais(t),$async$Fv)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.JB(s),$async$Fv)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a8(t,!1).cf(A.ek(new B.dYS(u),!1,null,y.N)),$async$Fv)
case 7:r=e
if(r==null||r.length===0){x=1
break}x=r==="transfer:done"?8:9
break
case 8:x=10
return A.b(u.uM(),$async$Fv)
case 10:x=1
break
case 9:x=11
return A.b(u.JB(C.a.i(r)),$async$Fv)
case 11:case 1:return A.h(v,w)}})
return A.i($async$Fv,w)},
aji(d){return this.cwc(d)},
cwc(d){var x=0,w=A.j(y.H),v=this
var $async$aji=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dYR(v,d),"Saving\u2026"),$async$aji)
case 2:return A.h(null,w)}})
return A.i($async$aji,w)},
Kb(d){return this.bP8(d)},
bP8(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$Kb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.m4(s,"Cancel","Delete",d.b+"\n\nRemoves it from this device and clears any shared cloud copy.","Delete this file?"),$async$Kb)
case 3:if(!f){x=1
break}s=d.x
t=C.a.i(s==null?"":s)
x=t.length!==0?4:5
break
case 4:x=6
return A.b(B.cfp(t),$async$Kb)
case 6:case 5:s=d.a
x=7
return A.b(B.FB(u.a.c,s),$async$Kb)
case 7:u.r.U(0,s)
x=8
return A.b(u.uM(),$async$Kb)
case 8:case 1:return A.h(v,w)}})
return A.i($async$Kb,w)},
ak4(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ak4=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a2X(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZb(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$ak4)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ahp()
break
case"import":u.adz()
break}case 1:return A.h(v,w)}})
return A.i($async$ak4,w)},
cbI(d){var x=d.c
if(C.a.Z(x,"video/")||d.n0(D.n2))return C.ra
if(C.a.Z(x,"image/")||d.n0(D.Th))return C.x6
if(C.a.q(x,"pdf"))return S.If
return D.arG},
C(d){var x,w,v=this,u=null,t=B.a2X(d),s=t.a,r=s[0],q=s[3],p=A.aK(u,u,u,u,C.a4C,u,u,u,new B.dZm(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aK(u,u,u,u,D.c0b,u,u,u,v.e?u:v.gcjM(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcxG()
n.push(A.aK(u,u,u,u,A.W(v.r.a===x?D.bVm:E.as9,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aK(u,u,u,u,C.a4t,u,u,u,v.e?u:v.gcbJ(),u,u,u,u,"Scan QR",u))
n.push(A.aK(u,u,u,u,C.oI,u,u,u,v.e?u:v.gb4U(),u,u,u,u,"Upload files",u))
n.push(A.aK(u,u,u,u,D.c1V,u,u,u,v.e?u:new B.dZn(v),u,u,u,u,"More options",u))
q=A.fe(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lQ(u,new B.dZo(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([p.j(A.Q(d).ax.a===C.H?0.18:0.12),s[5].j(0)],n),u,u),C.a7),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([C.ax.j(A.Q(d).ax.a===C.H?0.12:0.08),C.ax.j(0)],n),u,u),C.a7),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.km(s[1].j(0.5),u,C.ax,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aBA(C.jA,s,!0,t,w?u:v.gcAB(),u),1)
x.push(new A.C(C.anA,A.lB(new B.dZp(),A.B(A.a([s,C.ar,A.E(new B.aBA(C.tm,"Export",!1,t,w?u:v.gbSZ(),u),1)],o),C.m,u,C.e,C.j,0,u,u),C.cn,C.iy,u,u,new A.bp(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.bgf(t,v.e?u:v.gb4U(),u)
else s=A.kn(!0,u,u,new B.dZq(v,t),s,u,D.bG7,u,u,!1,!1)
x.push(A.E(s,1))
return A.cc(q,r,new A.an(C.a0,u,C.ac,C.t,A.a([p,n,A.x(x,C.m,u,C.e,C.j,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aBA.prototype={
C(d){var x,w,v,u=this,t=null,s=A.p(16)
if(u.e){x=A.br(C.ax,t,t,0,C.c,t,C.te,t,new A.bc(s,C.a1),t,t,t)
return A.dp(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cl,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dq(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.te,t,new A.bc(s,C.a1),new A.ay(v,1,C.r,-1),t,t,t,t)
return A.eh(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fc,t,t,t),u.r,v)}}
B.bgf.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.ax.j(0.16)],y.O),t=A.M(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.lB(new B.dew(),new A.C(E.a1S,A.x(A.a([A.lB(new B.dex(),A.r(x,A.W(C.zy,v[5],x,x,x,36),C.f,x,x,new A.q(x,x,t,x,x,new A.ab(C.aC,C.aH,C.x,u,x,x),C.a7),x,88,x,x,x,x,x,88),C.ej,C.hN,x,x,new A.bp(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.Y,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.n(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dp(C.oI,x,D.heR,this.d,A.br(C.ax,x,x,x,C.c,x,Y.a1O,x,new A.bc(A.p(16),C.a1),x,x,x))],y.p),C.m,x,C.e,C.O,0,C.p),x),C.cn,C.H5,x,x,new A.bp(0,1,w),s),x,x,x)}}
B.adT.prototype={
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
if(!o||i.n0(D.n2))p=D.dyG
else{p=C.a.Z(p,"image/")||i.n0(D.Th)
n=y.O
p=p?A.a([C.cW,C.ax],n):A.a([C.bk.j(0.85),C.ax.j(0.7)],n)}p=A.r(j,A.W(k.w,C.c,j,j,j,22),C.f,j,j,new A.q(j,j,j,q,j,new A.ab(C.aC,C.aH,C.x,p,j,j),C.o),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.n(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.garY()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n0(D.n2))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bc,A.E(A.x(A.a([q,C.at,A.c(C.d.aK(n," \xb7 "),j,2,C.a2,j,j,j,A.n(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.j,0,C.p),1)],l)
if(m)l.push(A.aK(j,j,j,j,A.W(C.h5,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cy))
if(!(!o||i.n0(D.n2)))l.push(A.h9d(C.ax,!1,j,j,j,!1,j,j,new B.deT(k),j,j,new A.bc(A.p(5),C.a1),j,j,!1,u))
x=A.W(C.pM,x[4],j,j,j,j)
l.push(A.aK(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cy))
return A.lB(new B.deU(),new A.C(C.ed,A.aI(!1,C.a4,!0,j,A.aM(!1,r,!0,new A.C(C.an0,A.B(l,C.m,j,C.e,C.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.bc(v,new A.ay(t,s,C.r,-1)),j,j,C.aj),j),C.cn,h,new A.b8("docshare_row_"+i.a,y.aw),j,new A.bp(0,1,y.X),y.i)}}
B.a_R.prototype={
S(){return new B.aBF()},
gd4(){return this.c}}
B.aBF.prototype={
a1(){this.a3()
this.z4()},
t(){B.hZ5(this.e)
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
if(r!=null&&!C.aG.gar(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.hZ8(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.hZ7(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.deQ(s))
x=1
break}s.l(new B.deR(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ac(l)
if(s.c==null){x=1
break}s.l(new B.deS(s,q))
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
break}t.L(y.q).f.T(D.fAa)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.ajm(q,s,t.length===0?"image/jpeg":t,null,s),$async$a3E)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a3E,w)},
c2g(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.kG(u,C.A,v,new B.deO(w,t),C.hm,C.dP,!0,v,v,v,v)
else if(t!=null&&!C.aG.gar(t))x=A.hb(t,C.A,v,new B.deP(w),C.hm,C.dP,!0,v,!1,v,v)
else return C.bL
return A.wq(C.af,x,!0,4,0.5,v)},
C(d){var x,w,v=this,u=null,t=B.a2X(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.n(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aK(u,u,u,u,C.DA,u,u,u,v.gb8z(),u,u,u,u,"Share / save",u))
r=A.fe(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.FT
else{q=v.r
if(q!=null)t=new A.C(C.eB,A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c9(w,".heic")||C.a.c9(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eB,A.x(A.a([A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aO,A.dp(C.DA,u,D.fYz,v.gb8z(),A.br(C.ax,u,u,u,u,u,u,u,u,u,u,u))],p),C.m,u,C.e,C.O,0,C.p),u)
t=p}else t=v.c2g()}return A.cc(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a_O.prototype={
S(){return new B.aBC(A.a4W(),C.bA,C.bA)},
gd4(){return this.c}}
B.aBC.prototype={
a1(){var x,w,v=this
v.a3()
x=v.d
w=x.CW
new A.fw(w,A.a0(w).k("fw<1>")).iO(new B.det(v))
x.gcXY().iO(new B.deu(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fw(x,A.a0(x).k("fw<1>"))}if(x==null)x=C.bed
x.iO(new B.dev(v))
v.z4()},
z4(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$z4=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.t7(p.c,p.d),$async$z4)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.dem(s))
x=1
break}x=8
return A.b(s.d.u2(0,new A.a5b(r,s.a.d.c)),$async$z4)
case 8:if(s.c==null){x=1
break}s.l(new B.den(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
if(s.c==null){x=1
break}s.l(new B.deo(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z4,w)},
a0b(){var x=0,w=A.j(y.H),v=this,u
var $async$a0b=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.d
x=v.f?2:4
break
case 2:x=5
return A.b(u.ht(0),$async$a0b)
case 5:x=3
break
case 4:x=6
return A.b(u.iS(0),$async$a0b)
case 6:case 3:return A.h(null,w)}})
return A.i($async$a0b,w)},
aW7(d){var x=d.a
return C.a.b3(C.n.v(C.n.aq(x,6e7)%60),2,"0")+":"+C.a.b3(C.n.v(C.n.aq(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a4()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a2X(d),m=C.n.aq(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.fe(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.n(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.FT
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.r(o,D.bWn,C.f,o,o,new A.q(o,o,o,A.p(24),o,M.Rc,C.o),o,88,o,o,o,o,o,88)
t=A.lA(C.ax,o,o,o,m,0,o,new B.dep(p),C.n.D(C.n.aq(p.w.a,1000),0,m))
x=A.c(p.aW7(p.w)+" / "+p.aW7(p.x),o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a6,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.br(C.ax,o,o,o,o,D.fwC,o,o,o,o,o,o)
r=p.f
q=A.W(r?K.v5:C.fO,o,o,o,o,o)
x=A.x(A.a([u,C.lR,t,x,C.dr,A.dp(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcbM(),s)],y.p),C.m,o,C.e,C.O,0,C.p)}}return A.cc(v,w,A.at(new A.C(C.pz,x,o),o,o,o),o,!1,!1,o,o)}}
B.QU.prototype={
S(){return new B.aBI()},
gd4(){return this.c}}
B.aBI.prototype={
a1(){this.a3()
this.QY()},
QY(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$QY=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hbo(o.c,o.d,new B.df6(s)),$async$QY)
case 7:r=e
if(r==null||r.length===0){s.l(new B.df7(s))
x=1
break}s.e=r
q=Q.ilE(r)
if(q==null){s.l(new B.df8(s))
x=1
break}s.d=q
q.aV(0,s.gb3G())
x=8
return A.b(q.j4(0).d5(0,C.nC),$async$QY)
case 8:if(s.c==null){x=1
break}s.l(new B.df9(s))
x=9
return A.b(q.qG(0),$async$QY)
case 9:q.um(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
if(s.c==null){x=1
break}s.l(new B.dfa(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$QY,w)},
ci4(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.dfb(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Eg(0,x.gb3G())
w=x.d
if(w!=null)w.t()
B.iwm(x.e)
x.a4()},
afP(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afP=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1P(u.c,u.d),$async$afP)
case 2:t=e
u=v.c
if(u!=null)u.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$afP,w)},
C(d){var x,w,v,u=this,t=null,s=B.a2X(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.n(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.fe(A.a([A.aK(t,t,t,t,C.nU,t,t,t,u.gcbG(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ii(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.FT
else{q=u.r
if(q!=null)s=new A.C(C.eB,A.c(q,t,t,t,t,t,t,A.n(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.ajJ(q)
q=q.f
w=q?0:0.85
v=A.p(50)
s=new A.h5(x,new A.an(C.A,t,C.ac,C.t,A.a([new A.AR(s,t),A.ax(t,A.xA(A.r(t,A.W(q?K.v5:C.fO,C.c,t,t,t,48),C.f,t,t,new A.q(C.ba,t,t,v,t,t,C.o),t,t,t,t,C.bR,t,t,t),C.b4,C.a4,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.dfd(u),t,t,t,t,t,t,!1,C.a3)],o),t),t)}else s=C.bL}}return A.cc(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a_T.prototype={
S(){return new B.aBG(new A.cA(null,y.A))}}
B.aBG.prototype={
gcJM(){var x,w,v=this.a
if(v.e!==D.Uy)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"WR"))return w
return null},
gcJl(){var x,w,v=this.a
if(v.e!==D.Ay)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"VT"))return w
return null},
a1(){var x,w,v=this
v.a3()
x=v.gcJM()
if(x!=null){v.S5(x)
v.e=A.dD(U.Cx,new B.df2(v,x))}w=v.gcJl()
if(w!=null){v.S4(w)
v.f=A.dD(C.fM,new B.df3(v,w))}},
t(){var x=this.e
if(x!=null)x.a5(0)
x=this.f
if(x!=null)x.a5(0)
this.a4()},
S4(d){return this.cp8(d)},
cp8(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$S4=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.aru(d),$async$S4)
case 3:t=f
x=4
return A.b(B.cfI(d),$async$S4)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.deV(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$S4,w)},
S5(d){return this.cp9(d)},
cp9(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$S5=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.fZA(d),$async$S5)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bEF(t),$async$S5)
case 4:if(u.c==null){x=1
break}u.l(new B.deW(u))
u.c.L(y.q).f.T(D.aWp)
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
for(;;)switch(x){case 0:if(!A.Hw()){t=u.c
if(t!=null)t.L(y.q).f.T(D.fDh)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a8(t,!1).cf(A.ek(new B.deX(),!1,null,y.N)),$async$a3n)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bEF(s),$async$a3n)
case 4:t=u.c
if(t!=null)t.L(y.q).f.T(D.aWp)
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
case 2:if(d.e!=null)d.L(y.q).f.T(D.fAE)
return A.h(null,w)}})
return A.i($async$afN,w)},
a3h(d){return this.cwd(d)},
cwd(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a3h=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.aqm(s.d,4),$async$a3h)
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
gaZw(){var x,w=this.a
if(w.e!==D.JJ)return null
x=C.a.i(w.c)
if(C.a.Z(x,"N2|"))return C.a.i(C.a.aX(x,3))
if(C.a.Z(x,"http://")||C.a.Z(x,"https://"))return x
if(C.a.Z(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aX(x,13))
return null},
abr(d){return this.bME(d)},
bME(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abr=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gaZw()
if(t==null){x=1
break}x=3
return A.b(A.h0(new A.fS(C.a.Z(t,"http")?t:"N2|"+t)),$async$abr)
case 3:if(d.e!=null)d.L(y.q).f.T(D.fCi)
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
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a2X(d),i=m.a,h=i.c
if(h.length>48)h=C.a.aw(h,0,44)+"\u2026"
i=i.e
i=i!==D.JJ&&i!==D.Uy&&i!==D.Ay
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.n(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.fe(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.JJ||t===D.Uy||t===D.Ay?l:A.aK(l,l,l,l,C.lJ,l,l,l,m.gb1G(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.p(24)
r=A.M(C.ax.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.Q,A.r0(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.bI,A.c(""+q.d+" file(s) \xb7 "+m.gc7E(),l,l,l,l,l,l,A.n(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.JJ){t=C.ax.j(0.12)
o=A.p(20)
C.d.u(q,A.a([C.Q,A.r(l,A.c(k,l,l,l,l,l,l,A.n(l,l,C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(t,l,l,o,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}q.push(C.aO)
q.push(A.c(m.gcbH(),l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aK(t,", ")
C.d.u(q,A.a([C.Y,A.c(t,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.P,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c5H,D.h6X,new B.deY(m,d),l)],p))}if(m.a.e===D.JJ&&m.gaZw()!=null)C.d.u(q,A.a([C.Y,A.c("Code: "+h,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a6,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c2f,D.h3L,new B.deZ(m,d),l)],p))
if(m.a.e===D.Ay){x=(m.w?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a7(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.Q,A.r(l,A.c(o,l,l,l,l,l,l,A.n(l,l,m.w?C.FX:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}if(m.a.e===D.Uy){x=(m.r?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.Q,A.r(l,A.c(n,l,l,l,l,l,l,A.n(l,l,o?C.FX:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l),C.ad,A.dp(D.bYR,l,D.h9U,m.gcwB(),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pT(i,A.cc(v,w,new A.C(C.ag,A.x(A.a([A.E(A.r(l,A.x(q,C.m,l,C.bb,C.j,0,C.p),C.f,l,l,new A.q(u,l,r,s,l,l,C.o),l,l,l,l,C.ag,l,l,1/0),1),C.ad,A.B(A.a([A.E(A.eh(I.Dy,l,C.WW,new B.df_(m,d),l),1),C.ar,A.E(A.dp(C.zV,l,C.acK,new B.df0(m,d),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.m,l,C.e,C.j,0,l,l),C.Q,new A.a6(1/0,l,A.bS(T.Fd,l,m.gb1G(),A.br(C.bk,l,l,l,l,C.iV,l,l,l,l,l,l)),l)],p),C.m,l,C.e,C.j,0,C.p),l),l,!1,!1,l,l),new B.df1(),y.C)}}
B.adR.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.n(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.p(16),u=y.p
v=A.cf(A.x(A.a([w,C.aO,A.r(x,A.r0(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.q(C.c,x,x,v,x,x,C.o),x,x,x,x,C.bH,x,x,x)],u),C.m,x,C.e,C.O,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.es(A.a([A.bS(C.Bb,x,new B.del(d),x)],u),x,x,C.nm,v,x,x,x,x,D.fXz,x)}}
B.a_N.prototype={
S(){return new B.aBB(A.Cj(C.Cq,C.pe,C.xr))}}
B.aBB.prototype={
t(){this.d.t()
this.a4()},
azy(d){var x,w,v,u,t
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
return A.cc(A.fe(x,x,x,!0,!0,C.w,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.h4g,x,x,x,1,x,!0),C.w,A.Ci(this.d,C.c1,this.gazx()),x,!1,!1,x,x)}}
B.a_U.prototype={
S(){return new B.aBH(A.Cj(C.Cq,C.pe,C.xr))},
gd4(){return this.c}}
B.aBH.prototype={
c3i(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.Z(x,"NGMYDOCSYNC")||C.a.Z(x,"N2|")||C.a.Z(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ahQ(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ahQ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.MZ("text/plain"),$async$ahQ)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.L(y.q).f.T(D.fDc)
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
return A.b(B.hJA(p,!0),$async$ach)
case 3:t=e
p=t==null
s=B.a8G(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.L(y.q).f.T(D.fzL)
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
C(d){var x,w=this,v=null,u=A.aK(v,v,v,v,F.at7,v,v,v,w.gbSs(),v,v,v,v,"Enter QR share code",v),t=A.aK(v,v,v,v,F.a4z,v,v,v,w.gcmE(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.fe(A.a([u,t,A.aK(v,v,v,v,A.W(w.f?C.r3:R.Qj,v,v,v,v,v),v,v,v,new B.df5(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.w,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.haP,v,v,v,1,v,!0)
u=A.Ci(w.d,C.c1,w.gazx())
x=A.p(20)
return A.cc(t,C.w,new A.an(C.a0,v,C.ac,C.t,A.a([u,A.at(A.r(v,v,C.f,v,v,new A.q(v,v,A.M(C.bk,C.r,4),x,v,v,C.o),v,300,v,v,v,v,v,300),v,v,v),D.eM7],s),v),v,!1,!1,v,v)}}
B.bgg.prototype={
C(d){var x,w,v,u,t,s=this,r=null,q=s.x
if(q)x=C.pr
else x=s.w?C.ax:s.f.a[3].j(0.85)
w=A.p(14)
v=s.w?C.ax.j(0.12):s.f.a[0]
u=A.p(12)
u=A.r(r,A.W(s.c,x,r,r,r,22),C.f,r,r,new A.q(v,r,r,u,r,r,C.o),r,40,r,r,r,r,r,40)
v=y.p
t=A.a([A.c(s.d,r,r,r,r,r,r,A.n(r,r,q?C.pr:s.f.a[3],r,r,r,r,r,r,r,r,14,r,r,C.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v)
q=s.e
if(q!=null)t.push(A.c(q,r,r,r,r,r,r,A.n(r,r,s.f.a[4],r,r,r,r,r,r,r,r,11,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r))
return A.aI(!1,C.a4,!0,r,A.aM(!1,w,!0,new A.C(C.a1Y,A.B(A.a([u,C.bc,A.E(A.x(t,C.B,r,C.e,C.j,0,C.p),1),A.W(C.eT,s.f.a[4],r,r,r,22)],v),C.m,r,C.e,C.j,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.aj)}}
B.ab1.prototype={
a8(){return"RTCDataChannelState."+this.b}}
B.PD.prototype={
a8(){return"RTCSignalingState."+this.b}}
B.YM.prototype={
a8(){return"RTCIceGatheringState."+this.b}}
B.PC.prototype={
a8(){return"RTCPeerConnectionState."+this.b}}
B.G3.prototype={
a8(){return"RTCIceConnectionState."+this.b}}
B.ctd.prototype={}
B.G2.prototype={}
B.ab0.prototype={}
B.avR.prototype={}
B.YN.prototype={}
var z=a.updateTypes(["az<~>()","P(jP)","m(jP)","Ws(a_)","~()","a_Q(a_)","G(G,jP)","QU(a_)","~(lJ)","cw(G2)","az<jP?>(@)","Wq(a_)","Wu(a_)","C(jP)","jP(@)","a7<m,@>(jP)","a_P(a_)","Wr(a_)","a_R(a_)","a_O(a_)","a_T(a_)","adR(a_)","af<jP>()","a_U(a_)","adT(a_,G)","a_N(a_)","a7<m,aE>(jP)","cw(YM)","cw(ab0)","az<cw>(G2)"])
B.ct9.prototype={
$1(d){var x=this.a
x.x=D.aT2
x.y.K(0,D.aT2)},
$S:74}
B.cta.prototype={
$1(d){var x=this.a
x.x=D.aT1
x.y.K(0,D.aT1)},
$S:74}
B.ctb.prototype={
$1(d){var x=this.a
x.ajb(A.a3G(d.data)).bF(new B.ct8(x),y.b)},
$S:74}
B.ct8.prototype={
$1(d){var x=this.a
x.z.K(0,d)
x=x.b
if(x!=null)x.$1(d)},
$S:z+9}
B.ctc.prototype={
$1(d){},
$S:74}
B.ctf.prototype={
$1(d){var x=this.a.y
if(x!=null)x.$1(B.i2E(d.channel))},
$S:16}
B.ctg.prototype={
$1(d){},
$S:16}
B.cth.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.imO(w.iceConnectionState)
x.cx=w
if($.hl8())switch(w.a){case 0:x.cy=D.aT7
break
case 1:x.cy=D.aT8
break
case 3:x.cy=D.aT9
break
case 5:x.cy=D.aT5
break
case 6:x.cy=D.aT6
break
case 7:x.cy=D.aan
break
default:break}},
$S:110}
B.cti.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.imP(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:110}
B.ctj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.ixW(w.signalingState)},
$S:110}
B.ctk.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.iw5(w.connectionState)},
$S:110}
B.ctl.prototype={
$1(d){},
$S:110}
B.ctm.prototype={
$1(d){},
$S:16}
B.fxy.prototype={
$1(d){var x=y.F.a(new A.qH([],[]).oj(d.target.result,!1)),w=C.wI.q(x.objectStoreNames,"blobs")
if(!w)C.wF.GU(x,"blobs")},
$S:173}
B.fYG.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xi.fv(this.b)
$.eJ.mU()
this.c.$1(d)},
$S:430}
B.fYI.prototype={
$1(d){return this.a.$1(B.ic5(this.b,this.c))},
$S:26}
B.fYH.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:26}
B.fYF.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.fYV.prototype={
$1(d){var x=this
return B.hxu(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fYW.prototype={
$1(d){var x=this
return B.hxu(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fA7.prototype={
$1(d){var x=this
return B.cfj(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.deE.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.deB.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfj(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.deD.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfj(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.deC.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfj(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.deG.prototype={
$4(d,e,f,g){var x=null
return A.k8(A.B(A.a([A.aK(x,x,x,x,D.bXt,x,x,x,new B.deF(d),x,x,x,x,x,x),A.E(A.FR(D.T_,!0,x,!1,C.a3L,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.m,x,C.e,C.j,0,x,x),D.T_,x,g,C.aoA,0,e,f)},
$C:"$4",
$R:4,
$S:370}
B.deF.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fCh.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.f2,y.m).w,t=this.a,s=t?C.BX:C.c,r=A.p(28),q=A.r(v,D.bA1,C.f,v,v,D.b9z,v,v,v,v,D.aoi,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aQ
o=A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),p,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c0M,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a9,v,C.as,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aQ
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.r(v,A.x(A.a([q,new A.C(C.CM,A.x(A.a([o,C.ad,A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),x,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.atm,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a9,v,C.as,v,v,v,v),C.bI,A.B(A.a([A.E(A.ec(C.dF,new B.fCf(d),v),1),C.ar,A.E(A.bS(D.h2M,v,new B.fCg(p,x,d),A.br(C.b5,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.m,v,C.e,C.j,0,v,v)],w),C.m,v,C.e,C.j,0,C.p),v)],w),C.m,v,C.e,C.O,0,C.p),C.f,v,v,new A.q(s,v,v,r,v,v,C.o),v,v,v,C.Hb,v,v,v,v),v)},
$S:67}
B.fCf.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fCg.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.L(y.q).f.T(D.fAV)
return}x=w.b.a.a
A.a8(w.c,!1).P(new B.aEc(v,x))},
$S:0}
B.fCL.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.f2,y.m).w,u=x.a,t=u?C.BX:C.c,s=A.p(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.r(w,A.x(A.a([A.r(w,D.bzT,C.f,w,w,D.bb0,w,w,w,w,D.aoi,w,w,1/0),new A.C(C.CM,A.x(A.a([A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),r,w,w,w,w,w,2,B.hgM(u,"Organization name",C.HN,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a9,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),q,w,w,w,w,w,2,B.hgM(u,"Access code",C.mi,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a9,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),p,w,w,w,w,w,2,B.hgM(u,"Member password",C.Dx,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a9,w,C.as,w,w,w,w),C.bI,A.bS(D.haW,w,new B.fCK(r,q,p,d),A.br(C.ax,w,w,w,w,C.iV,w,w,w,w,w,w))],o),C.m,w,C.e,C.j,0,C.p),w)],o),C.m,w,C.e,C.O,0,C.p),C.f,w,w,new A.q(t,w,w,s,w,w,C.o),w,w,w,C.Hb,w,w,w,w),w)},
$S:67}
B.fCK.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.L(y.q).f.T(D.fB_)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a8(v.d,!1).P(new B.aHj(u,x,w))},
$S:0}
B.cfa.prototype={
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
return A.b(A.uA(p,null).d5(0,C.a11),$async$$1)
case 7:o=f
if(o.b!==200||o.w.length===0){v=null
x=1
break}l=new Uint8Array(A.c8(o.w))
k=s.d
k=k.length!==0?k:null
x=8
return A.b(B.Cx(l,s.c,k,q,r,"Received via QR"),$async$$1)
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
B.cfg.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfh.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.cfi.prototype={
$1(d){return d.b},
$S:z+2}
B.cfc.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfd.prototype={
$1(d){return d.b},
$S:z+2}
B.cfb.prototype={
$1(d){return A.a4(y.f.a(d),y.N,y.z)},
$S:15}
B.cfe.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.cff.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.fYT.prototype={
$1(d){return new B.Wq(this.a,null)},
$S:z+11}
B.fYU.prototype={
$1(d){return new B.Wu(this.a,this.b,this.c,null)},
$S:z+12}
B.dYk.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.dZt.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.dZu.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.dZv.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dZs(x,d))},
$S:2}
B.dZs.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dZw.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dZx.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.dZy.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.dZz.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dZA.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.dZB.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dZE.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:91}
B.dZC.prototype={
$1(d){var x=this.a
return x.f?null:x.a0a()},
$S:2}
B.dZD.prototype={
$1(d){var x,w,v=null,u=A.p(11),t=C.ax.j(this.a?0.22:0.12),s=d.c
if(C.a.Z(s,"image/")||d.n0(D.Th))s=C.x6
else s=C.a.Z(s,"video/")||d.n0(D.n2)?C.ra:D.arG
x=this.b.a
w=y.p
return new A.C(C.jY,A.B(A.a([A.r(v,A.W(s,C.ax,v,v,v,18),C.f,v,v,new A.q(t,v,v,u,v,v,C.o),v,36,v,v,v,v,v,36),C.ar,A.E(A.x(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.n(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.garY(),v,v,v,v,v,v,A.n(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.j,0,C.p),1)],w),C.m,v,C.e,C.j,0,v,v),v)},
$S:z+13}
B.dYl.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dYm.prototype={
$0(){return this.a.r=!1},
$S:0}
B.cfk.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:92}
B.cfl.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:92}
B.fZT.prototype={
$2(d,e){return e===this.a},
$S:272}
B.fuw.prototype={
$1(d){return J.l(d)},
$S:14}
B.fAl.prototype={
$1(d){var x=this.b
B.i9S(C.HD.ga7Z(this.a)).bF(x.gCN(x),y.H)},
$S:133}
B.fAm.prototype={
$1(d){return this.a.dc(0,null)},
$S:133}
B.fAn.prototype={
$0(){return null},
$S:11}
B.cfz.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fAo.prototype={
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
B.fEQ.prototype={
$1(d){return d.aj()},
$S:z+15}
B.fyA.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fyB.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.cfE.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n2)},
$S:z+1}
B.h3e.prototype={
$1(d){return new B.a_P(this.a,null)},
$S:z+16}
B.deA.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fW()},
$S:7}
B.dey.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a8(w,!1).P(x)
return null},
$S:2}
B.dez.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZr.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a2q()},
$S:12}
B.dYP.prototype={
$0(){var x=J.bHR(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYQ.prototype={
$0(){var x=J.bHR(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYo.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dYn(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGy(this.c)}},
$S:0}
B.dYn.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dYp.prototype={
$0(){var x=J.bHR(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYu.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dYt(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGy(this.c)}},
$S:0}
B.dYt.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZf.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.dZg.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.dYM.prototype={
$1(d){return new B.Wr(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.dYJ.prototype={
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
B.dYs.prototype={
$1(d){this.a.adD(d,"No files selected.","Added")},
$S:430}
B.dYU.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a6(0)
else w.u(0,new A.O(x,new B.dYT(),A.U(x).k("O<1,m>")))},
$S:0}
B.dYT.prototype={
$1(d){return d.a},
$S:z+2}
B.dYy.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.zK.co().cZX(C.a2K,!0),$async$$0)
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
return A.b(B.art(null,m,o.a.c),$async$$0)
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
B.dZc.prototype={
$1(d){return new B.QU(this.a.a.c,this.b,null)},
$S:z+7}
B.dZd.prototype={
$1(d){return new B.a_R(this.a.a.c,this.b,null)},
$S:z+18}
B.dZe.prototype={
$1(d){return new B.a_O(this.a.a.c,this.b,null)},
$S:z+19}
B.dYK.prototype={
$1(d){return new B.QU(this.a.a.c,this.b,null)},
$S:z+7}
B.dYL.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZ5.prototype={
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
return A.b(p.csE(),$async$$0)
case 5:x=6
return A.b(p.uM(),$async$$0)
case 6:r=A.U(t).k("O<1,m>")
r=new A.O(new A.O(t,new B.dZ1(p),r),new B.dZ2(),r.k("O<ak.E,m>")).c_(0,new B.dZ3())
q=A.A(r,r.$ti.k("K.E"))
t=p.c
t.toString
x=7
return A.b(A.a8(t,!1).cf(A.ek(new B.dZ4(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.r7(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.WB(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZ1.prototype={
$1(d){var x=this.a,w=C.d.bp(x.d,new B.dZ0(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.dZ0.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZ2.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.dZ3.prototype={
$1(d){return d.length!==0},
$S:3}
B.dZ4.prototype={
$1(d){var x=this.a
return new B.a_T(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.dZ6.prototype={
$1(d){return d.a},
$S:z+2}
B.dZ7.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZ_.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.ax.j(0.35),q=A.at(A.r(v,v,C.f,v,v,new A.q(t[4].j(0.35),v,v,A.p(99),v,v,C.o),v,4,v,C.lF,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.n(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.garY(),v,v,v,v,v,v,A.n(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.Z(p.c,"video/")
w=!x||p.n0(D.n2)?C.to:C.nR
p=!x||p.n0(D.n2)?"Play video":"View"
return new A.bQ(new A.q(s,v,new A.bD(new A.ay(r,1,C.r,-1),C.a1,C.a1,C.a1),C.lx,v,v,C.o),C.bl,A.bo(!0,new A.C(C.CJ,A.x(A.a([q,o,t,C.ay,B.a_S(!1,u,!1,w,p,new B.dYV(d),v),B.a_S(!1,u,!1,C.jA,"Share via QR",new B.dYW(d),"Letters/numbers QR code"),B.a_S(!1,u,!1,D.a3Q,"Send to their Code",new B.dYX(d),"Enter someone else's personal code"),B.a_S(!1,u,!1,C.hz,"Download / save",new B.dYY(d),v),C.ak,B.a_S(!1,u,!0,C.ex,"Delete",new B.dYZ(d),v)],y.p),C.al,v,C.e,C.O,0,C.p),v),!0,!1,C.af,!0,!0),v)},
$S:561}
B.dYV.prototype={
$0(){A.a8(this.a,!1).P("view")
return null},
$S:0}
B.dYW.prototype={
$0(){A.a8(this.a,!1).P("qr")
return null},
$S:0}
B.dYX.prototype={
$0(){A.a8(this.a,!1).P("send_my_code")
return null},
$S:0}
B.dYY.prototype={
$0(){A.a8(this.a,!1).P("save")
return null},
$S:0}
B.dYZ.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
B.dYv.prototype={
$1(d){return d.a},
$S:z+2}
B.dYw.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dYx.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a8K(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.LY(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.r7(s.c,s.f),$async$$0)
case 4:u.iC(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYr.prototype={
$1(d){var x=this.a
x.uN(new B.dYq(x,d,this.b),"Preparing\u2026")},
$S:430}
B.dYq.prototype={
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
return A.b(B.bGL(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYN.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.dYO.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aJ(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gN(s)
x=4
return A.b(B.hbr(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYH.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.Hp(new B.dYD(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iC("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cp(null,null,!1,null,new B.dYE(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.dYF(s))
case 5:x=8
return A.b(r.b.i6(0,C.H2,new B.dYG()),$async$$0)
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
B.dYD.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dYA(x,d,e))},
$S:219}
B.dYA.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dYE.prototype={
$1(d){return new B.adR(this.a.a,null)},
$S:z+21}
B.dYF.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.dYG.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.dYI.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.Js(o)!=null?3:4
break
case 3:x=5
return A.b(B.a8y(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b3T(B.Js(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.art(new B.dYB(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ca(r)){if(B.hbq(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.Z(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iC(q)
x=1
break}x=10
return A.b(s.uM(),$async$$0)
case 10:o=J.cL(r)
p=o.f5(r,new B.dYC()).gI(0)
s.iC(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYB.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dYz(x,d,e))},
$S:219}
B.dYz.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dYC.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n2)},
$S:z+1}
B.dYS.prototype={
$1(d){return new B.a_U(this.a.a.c,null)},
$S:z+23}
B.dYR.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b1P(u.a.c,v.b),$async$$0)
case 2:t.iC(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZb.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bQ(new A.q(v[2],x,new A.bD(new A.ay(C.ax.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.lx,x,x,C.o),C.bl,A.bo(!0,new A.C(C.CJ,A.x(A.a([A.at(A.r(x,x,C.f,x,x,new A.q(v[4].j(0.35),x,x,A.p(99),x,x,C.o),x,4,x,C.lF,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.ay,B.a_S(!0,w,!1,C.mi,"My Code",new B.dZ8(d),"Your personal code & QR \u2014 others send docs to you"),B.a_S(!1,w,!1,D.a3Q,"Send to their Code",new B.dZ9(this.a,d),"Enter someone else's 5-digit code + letter"),B.a_S(!1,w,!1,V.zO,"Import backup",new B.dZa(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.O,0,C.p),x),!0,!1,C.af,!0,!0),x)},
$S:561}
B.dZ8.prototype={
$0(){A.a8(this.a,!1).P("my_code")
return null},
$S:0}
B.dZ9.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.bGy()},
$S:0}
B.dZa.prototype={
$0(){A.a8(this.a,!1).P("import")
return null},
$S:0}
B.dZo.prototype={
$4(d,e,f,g){var x=null
return A.B(A.a([A.JC(D.T_,x,C.a3L,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.n(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d0(C.d.gH(D.T_).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.m,x,C.e,C.j,0,x,x)},
$C:"$4",
$R:4,
$S:678}
B.dZm.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZn.prototype={
$0(){this.a.ak4()
return null},
$S:0}
B.dZp.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*10)),e)},
$S:91}
B.dZq.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.adT(e,w,v,this.b,x.e,x.cbI(w),new B.dZi(x,w),new B.dZj(x,v,w),new B.dZk(x,w),new B.dZl(x,w),null)},
$S:z+24}
B.dZi.prototype={
$0(){this.a.ahj(this.b)
return null},
$S:0}
B.dZj.prototype={
$0(){var x=this.a
return x.l(new B.dZh(x,this.b,this.c))},
$S:0}
B.dZh.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZk.prototype={
$0(){this.a.Pf(this.b)
return null},
$S:0}
B.dZl.prototype={
$0(){this.a.ajS(this.b)
return null},
$S:0}
B.dew.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*18)),e)},
$S:91}
B.dex.prototype={
$3(d,e,f){return A.e0(C.A,f,e,null,null)},
$S:108}
B.deU.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:91}
B.deT.prototype={
$1(d){return this.a.y.$0()},
$S:84}
B.deQ.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.deR.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.deS.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.deO.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aG.gar(w))return A.hb(w,C.A,x,new B.deM(this.a),C.hm,C.dP,!0,x,!1,x,x)
$.aU.ry$.push(new B.deN(this.a))
return C.bL},
$S:147}
B.deM.prototype={
$3(d,e,f){$.aU.ry$.push(new B.deK(this.a))
return C.bL},
$S:197}
B.deK.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.deH(x))},
$S:7}
B.deH.prototype={
$0(){return this.a.w=!0},
$S:0}
B.deN.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.deJ(x))},
$S:7}
B.deJ.prototype={
$0(){return this.a.w=!0},
$S:0}
B.deP.prototype={
$3(d,e,f){$.aU.ry$.push(new B.deL(this.a))
return C.bL},
$S:197}
B.deL.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.deI(x))},
$S:7}
B.deI.prototype={
$0(){return this.a.w=!0},
$S:0}
B.det.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.des(x,d))},
$S:1762}
B.des.prototype={
$0(){return this.a.f=this.b===C.Kq},
$S:0}
B.deu.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.der(x,d))},
$S:7}
B.der.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.dev.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.deq(x,d))},
$S:7}
B.deq.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dem.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.den.prototype={
$0(){return this.a.e=!1},
$S:0}
B.deo.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.dep.prototype={
$1(d){return this.a.d.Oa(0,A.dF(0,0,0,C.h.R(d),0,0))},
$S:6}
B.df6.prototype={
$0(){var x=this.a.a
return B.t7(x.c,x.d)},
$S:1763}
B.df7.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.df8.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.df9.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dfa.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.dfb.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.dfd.prototype={
$0(){var x=this.a
x.l(new B.dfc(x))},
$S:0}
B.dfc.prototype={
$0(){var x=this.a.d
if(x.a.f)x.ht(0)
else x.qG(0)},
$S:0}
B.df2.prototype={
$1(d){return this.a.S5(this.b)},
$S:12}
B.df3.prototype={
$1(d){return this.a.S4(this.b)},
$S:12}
B.deV.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.deW.prototype={
$0(){return this.a.r=!0},
$S:0}
B.deX.prototype={
$1(d){return D.hMN},
$S:z+25}
B.df1.prototype={
$2(d,e){if(d)B.WB()},
$S:136}
B.deY.prototype={
$0(){return this.a.abu(this.b)},
$S:0}
B.deZ.prototype={
$0(){return this.a.abr(this.b)},
$S:0}
B.df_.prototype={
$0(){return this.a.afN(this.b)},
$S:0}
B.df0.prototype={
$0(){return this.a.a3h(this.b)},
$S:0}
B.del.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.df5.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qJ(),$async$$0)
case 2:u.l(new B.df4(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.df4.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cfG.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n2)},
$S:z+1}
B.cfH.prototype={
$1(d){var x=d.b,w=A.ah("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aF(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.cfF.prototype={
$2(d,e){return this.bnq(d,e)},
bnq(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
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
B.fEp.prototype={
$1(d){if(d===D.aam&&(this.a.a.a&30)===0)this.a.hc(0)},
$S:z+27}
B.fEq.prototype={
$0(){},
$S:11}
B.fFa.prototype={
bp_(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.frx(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a6(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.hsD(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bp_(d,e)},
$S:1765}
B.fF9.prototype={
$1(d){var x=this
d.b=new B.fF8(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fF8.prototype={
$1(d){return this.boZ(d)},
boZ(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
return A.b(B.b1Q(n,m),$async$$1)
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
return A.b(B.frx(l,n.b,m,n.c,s.d),$async$$1)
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
return A.b(B.a8H(m),$async$$1)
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
x(v=B.aBE.prototype,"gcjn","RJ",0)
x(v,"gckf","Kv",0)
x(v,"gcjL","ze",0)
x(v=B.aFx.prototype,"gcbC","afL",0)
x(v,"gcbD","a09",0)
x(v,"gcz6","ajz",0)
x(v=B.aFA.prototype,"gcbE","a0a",0)
x(v,"gcz7","a3F",0)
x(B.aFy.prototype,"gcbF","afM",0)
x(B.aBD.prototype,"gcbK","cbL",4)
x(v=B.aFz.prototype,"gcjM","a1s",0)
x(v,"gcxG","cxH",4)
x(v,"gb4U","aB2",0)
x(v,"gcAB","ajZ",0)
x(v,"gbSZ","YX",0)
x(v,"gcbJ","Fv",0)
x(B.aBF.prototype,"gb8z","a3E",0)
x(B.aBC.prototype,"gcbM","a0b",0)
x(v=B.aBI.prototype,"gb3G","ci4",4)
x(v,"gcbG","afP",0)
x(v=B.aBG.prototype,"gcwB","a3n",0)
x(v,"gb1G","afO",0)
w(B.aBB.prototype,"gazx","azy",8)
x(v=B.aBH.prototype,"gcmE","ahQ",0)
x(v,"gbSs","ach",0)
w(v,"gazx","azy",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aE,[B.ctd,B.ab0,B.avR,B.aEc,B.aHj,B.jP,B.adz,B.byB,B.G2,B.YN])
w(B.cte,B.ctd)
w(B.b6H,B.ab0)
x(A.hv,[B.ct9,B.cta,B.ctb,B.ct8,B.ctc,B.ctf,B.ctg,B.cth,B.cti,B.ctj,B.ctk,B.ctl,B.ctm,B.fxy,B.fYG,B.fYI,B.fYH,B.fYV,B.fYW,B.fA7,B.deB,B.deD,B.deC,B.deG,B.fCh,B.fCL,B.cfa,B.cfh,B.cfi,B.cfd,B.cfb,B.cfe,B.cff,B.fYT,B.fYU,B.dZv,B.dZE,B.dZC,B.dZD,B.fuw,B.fAl,B.fAm,B.cfz,B.fAo,B.fEQ,B.fyA,B.fyB,B.cfE,B.h3e,B.deA,B.dey,B.dZr,B.dYn,B.dYt,B.dYM,B.dYs,B.dYT,B.dZc,B.dZd,B.dZe,B.dYK,B.dZ1,B.dZ0,B.dZ2,B.dZ3,B.dZ4,B.dZ6,B.dZ7,B.dZ_,B.dYv,B.dYw,B.dYr,B.dYN,B.dYE,B.dYC,B.dYS,B.dZb,B.dZo,B.dZp,B.dew,B.dex,B.deU,B.deT,B.deO,B.deM,B.deK,B.deN,B.deP,B.deL,B.det,B.deu,B.dev,B.dep,B.df2,B.df3,B.deX,B.cfG,B.cfH,B.fEp,B.fF9,B.fF8])
w(B.b6I,B.avR)
x(A.j1,[B.fYF,B.deE,B.deF,B.fCf,B.fCg,B.fCK,B.dYk,B.dZt,B.dZu,B.dZs,B.dZw,B.dZx,B.dZy,B.dZz,B.dZA,B.dZB,B.dYl,B.dYm,B.fAn,B.dez,B.dYP,B.dYQ,B.dYo,B.dYp,B.dYu,B.dZf,B.dZg,B.dYJ,B.dYU,B.dYy,B.dYL,B.dZ5,B.dYV,B.dYW,B.dYX,B.dYY,B.dYZ,B.dYx,B.dYq,B.dYO,B.dYH,B.dYA,B.dYF,B.dYG,B.dYI,B.dYz,B.dYR,B.dZ8,B.dZ9,B.dZa,B.dZm,B.dZn,B.dZi,B.dZj,B.dZh,B.dZk,B.dZl,B.deQ,B.deR,B.deS,B.deH,B.deJ,B.deI,B.des,B.der,B.deq,B.dem,B.den,B.deo,B.df6,B.df7,B.df8,B.df9,B.dfa,B.dfb,B.dfd,B.dfc,B.deV,B.deW,B.deY,B.deZ,B.df_,B.df0,B.del,B.df5,B.df4,B.fEq])
x(A.lY,[B.adS,B.OD,B.ab1,B.PD,B.YM,B.PC,B.G3])
x(A.ag,[B.a_Q,B.Wq,B.Wu,B.Wr,B.a_P,B.Ws,B.a_R,B.a_O,B.QU,B.a_T,B.a_N,B.a_U])
x(A.ai,[B.aBE,B.aFx,B.aFA,B.aFy,B.aBD,B.aFz,B.aBF,B.aBC,B.aBI,B.aBG,B.aBB,B.aBH])
x(A.av,[B.ael,B.aBA,B.bgf,B.adT,B.adR,B.bgg])
x(A.je,[B.cfg,B.cfc,B.cfk,B.cfl,B.fZT,B.dYD,B.dYB,B.dZq,B.df1,B.cfF,B.fFa])
x(A.kv,[B.blK,B.byc])})()
A.jj(b.typeUniverse,JSON.parse('{"b6H":{"ab0":[]},"b6I":{"avR":[]},"a_Q":{"ag":[],"w":[]},"aBE":{"ai":["a_Q"]},"ael":{"av":[],"w":[]},"Wq":{"ag":[],"w":[]},"Wu":{"ag":[],"w":[]},"aFx":{"ai":["Wq"]},"aFA":{"ai":["Wu"]},"blK":{"kv":[]},"Wr":{"ag":[],"w":[]},"aFy":{"ai":["Wr"]},"a_P":{"ag":[],"w":[]},"Ws":{"ag":[],"w":[]},"adT":{"av":[],"w":[]},"a_R":{"ag":[],"w":[]},"a_O":{"ag":[],"w":[]},"QU":{"ag":[],"w":[]},"a_T":{"ag":[],"w":[]},"adR":{"av":[],"w":[]},"a_N":{"ag":[],"w":[]},"a_U":{"ag":[],"w":[]},"aBD":{"ai":["a_P"]},"byc":{"kv":[]},"aFz":{"ai":["Ws"]},"aBA":{"av":[],"w":[]},"bgf":{"av":[],"w":[]},"aBF":{"ai":["a_R"]},"aBC":{"ai":["a_O"]},"aBI":{"ai":["QU"]},"aBG":{"ai":["a_T"]},"aBB":{"ai":["a_N"]},"aBH":{"ai":["a_U"]},"bgg":{"av":[],"w":[]}}'))
var y=(function rtii(){var x=A.as
return{J:x("mU"),k:x("MX()"),o:x("bk<m,m>"),F:x("rJ"),g:x("az<jP?>"),x:x("az<~>"),V:x("N<ad>"),O:x("N<u>"),W:x("N<bi>"),Y:x("N<a7<m,P>>"),t:x("N<a7<m,@>>"),r:x("N<jP>"),w:x("N<+file,name(md,m)>"),u:x("N<d0>"),s:x("N<m>"),E:x("N<kv>"),a:x("N<dE>"),p:x("N<w>"),Z:x("N<G>"),G:x("bi"),A:x("cA<ai<ag>>"),n:x("af<jP>"),j:x("af<@>"),I:x("af<G>"),M:x("bt<m,m>"),P:x("a7<m,@>"),f:x("a7<@,@>"),m:x("iJ"),e:x("iC_"),af:x("Fi"),U:x("jP"),b:x("cw"),C:x("aE"),aK:x("wM"),ab:x("G2"),br:x("avR"),v:x("YN"),N:x("m"),X:x("bp<F>"),Q:x("mq"),D:x("dE"),aw:x("b8<m>"),cd:x("X<a7<m,@>>"),c7:x("w"),ch:x("c5<af<jP>>"),aW:x("c5<dE?>"),aY:x("c5<~>"),cx:x("adS"),b1:x("bn<af<jP>>"),cf:x("bn<dE?>"),d4:x("bn<~>"),c4:x("aEc"),bG:x("aHj"),q:x("lj"),B:x("q4<G2>"),c6:x("q4<ab1>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bi?"),_:x("af<jP>?"),aL:x("af<@>?"),h:x("a7<m,@>?"),l:x("jP?"),R:x("aE?"),c:x("YN?"),d:x("+answerQr,transfer(m,az<af<jP>>)?"),cw:x("+qrPayload,token,usesRemaining(m,m,G)?"),L:x("+fileCount,mode,qrPayload(G,OD,m)?"),aX:x("+fileCount,qrPayload,token(G,m,m)?"),T:x("m?"),K:x("dE?"),cm:x("adz?"),bk:x("aEc?"),ag:x("aHj?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.b83=new A.ay(C.ax,2,C.r,-1)
D.ca6=new A.ab(C.a5,C.a8,C.x,C.a5H,null,null)
D.b9z=new A.q(null,null,null,C.oe,null,D.ca6,C.o)
D.bb0=new A.q(null,null,null,C.oe,null,E.Iz,C.o)
D.ah0=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.ait=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.aju=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.alf=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.fYr=new A.D("Your team portal",null,C.dl,null,null,null,null,null,null,null,null,null)
D.hbR=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.F7,null,null,null,null,null,null,null,null,null)
D.doV=x([D.fYr,C.ak,D.hbR],y.p)
D.bzJ=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.doV,null)
D.hgb=new A.D("Create your organization",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h1X=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.F7,null,null,null,null,null,null,null,null,null)
D.dHB=x([D.hgb,C.ak,D.h1X],y.p)
D.bzT=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dHB,null)
D.hcs=new A.D("Team Member sign-in",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h5L=new A.D("Enter the access code and password from your organization.",null,H.F7,null,null,null,null,null,null,null,null,null)
D.dF7=x([D.hcs,C.ak,D.h5L],y.p)
D.bA1=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dF7,null)
D.bG7=new A.R(16,10,16,28)
D.bHw=new A.R(20,0,20,16)
D.bI1=new A.R(20,8,20,16)
D.aoi=new A.R(24,22,24,20)
D.a3Q=new A.Z(63394,"MaterialIcons",!1)
D.arG=new A.Z(63515,"MaterialIcons",!1)
D.bVm=new A.Z(983813,"MaterialIcons",!1)
D.bSz=new A.Z(62867,"MaterialIcons",!1)
D.bWn=new A.ae(D.bSz,44,C.c,null,null,null)
D.bXt=new A.ae(C.jx,null,C.ae,null,null,null)
D.bYR=new A.ae(C.jB,18,null,null,null,null)
D.c_A=new A.ae(D.a3Q,26,C.c,null,null,null)
D.c0b=new A.ae(C.Do,null,null,null,null,null)
D.c0M=new A.ae(C.Dt,null,null,null,null,null)
D.c1V=new A.ae(Z.a40,null,null,null,null,null)
D.c2f=new A.ae(C.hQ,16,null,null,null,null)
D.c4k=new A.ae(C.v6,28,C.c,null,null,null)
D.c5H=new A.ae(C.v6,16,null,null,null,null)
D.bWF=new A.ae(C.mi,null,null,null,null,null)
D.c6z=new A.ej(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bWF,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c1i=new A.ae(C.HN,null,null,null,null,null)
D.c6D=new A.ej(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c1i,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bX0=new A.ae(C.Dx,null,null,null,null,null)
D.c6M=new A.ej(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bX0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.cWh=x([C.fp,C.b5,C.ax],y.O)
D.cbR=new A.ab(C.aC,C.aH,C.x,D.cWh,null,null)
D.cVE=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.T_=x([C.fp,C.ax],y.O)
D.Th=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.n2=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dyG=x([C.mO,C.ax],y.O)
D.eyc={iceServers:0}
D.aNr={urls:0}
D.dLw=new A.bk(D.aNr,["stun:stun.l.google.com:19302"],y.o)
D.dLv=new A.bk(D.aNr,["stun:stun1.l.google.com:19302"],y.o)
D.ddk=x([D.dLw,D.dLv],A.as("N<a7<m,m>>"))
D.dKz=new A.bk(D.eyc,[D.ddk],A.as("bk<m,@>"))
D.JJ=new B.OD(0,"lanDirect")
D.Ux=new B.OD(1,"cloudStash")
D.e1C=new B.OD(2,"inlineInstant")
D.Uy=new B.OD(3,"webrtcLink")
D.Ay=new B.OD(4,"videoCloud")
D.hbQ=new A.D("Receive file",null,C.o9,null,null,null,null,null,null,null,null,null)
D.cLa=x([E.atv,C.aa,D.hbQ],y.p)
D.fry=new A.c1(C.aK,C.bb,C.j,C.m,null,C.p,null,0,D.cLa,null)
D.eFP=new A.C(C.cB,D.fry,null)
D.fPe=new A.I(!0,C.c,null,null,null,null,null,C.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.J3,null,null,null)
D.fZ3=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fPe,null,C.K,null,null,null,null,null,null,null)
D.eEU=new A.C(C.z6,D.fZ3,null)
D.bfw=new A.cv(C.A,null,null,D.eEU,null)
D.eM7=new A.cS(0,null,0,28,null,null,D.bfw,null)
D.eMr=new B.ab1(0,"RTCDataChannelConnecting")
D.aT1=new B.ab1(1,"RTCDataChannelOpen")
D.aT2=new B.ab1(3,"RTCDataChannelClosed")
D.eMs=new B.G3(0,"RTCIceConnectionStateNew")
D.eMt=new B.G3(1,"RTCIceConnectionStateChecking")
D.eMu=new B.G3(2,"RTCIceConnectionStateCompleted")
D.eMv=new B.G3(3,"RTCIceConnectionStateConnected")
D.eMw=new B.G3(4,"RTCIceConnectionStateCount")
D.eMx=new B.G3(5,"RTCIceConnectionStateFailed")
D.eMy=new B.G3(6,"RTCIceConnectionStateDisconnected")
D.aT3=new B.G3(7,"RTCIceConnectionStateClosed")
D.aT4=new B.YM(0,"RTCIceGatheringStateNew")
D.eMz=new B.YM(1,"RTCIceGatheringStateGathering")
D.aam=new B.YM(2,"RTCIceGatheringStateComplete")
D.aan=new B.PC(0,"RTCPeerConnectionStateClosed")
D.aT5=new B.PC(1,"RTCPeerConnectionStateFailed")
D.aT6=new B.PC(2,"RTCPeerConnectionStateDisconnected")
D.aT7=new B.PC(3,"RTCPeerConnectionStateNew")
D.aT8=new B.PC(4,"RTCPeerConnectionStateConnecting")
D.aT9=new B.PC(5,"RTCPeerConnectionStateConnected")
D.eMA=new B.PD(0,"RTCSignalingStateStable")
D.eMB=new B.PD(1,"RTCSignalingStateHaveLocalOffer")
D.eMC=new B.PD(2,"RTCSignalingStateHaveRemoteOffer")
D.eMD=new B.PD(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eME=new B.PD(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aTa=new B.PD(5,"RTCSignalingStateClosed")
D.fwC=new A.au(160,48)
D.bgL=new A.fm(2,null,null,null,null,C.ax,null,null,null,null)
D.fy7=new A.a6(16,16,D.bgL,null)
D.h1i=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fzA=new A.b3(D.h1i,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h8A=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fzE=new A.b3(D.h8A,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhc=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fzL=new A.b3(D.hhc,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h0S=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fAa=new A.b3(D.h0S,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hcE=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aWp=new A.b3(D.hcE,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.he5=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fAE=new A.b3(D.he5,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hiG=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fAV=new A.b3(D.hiG,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hgE=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fB_=new A.b3(D.hgE,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhR=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fBL=new A.b3(D.hhR,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h_s=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fCi=new A.b3(D.h_s,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.has=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fCC=new A.b3(D.has,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h3A=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fD8=new A.b3(D.h3A,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hiL=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fDc=new A.b3(D.hiL,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h_G=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fDh=new A.b3(D.h_G,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fZq=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fDw=new A.b3(D.fZq,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fWc=new A.D("NGMY DOC SHARE",null,C.aXP,null,null,null,null,null,null,null,null,null)
D.fXz=new A.D("Show this to sender",null,C.kd,null,null,null,null,null,null,null,null,null)
D.fYz=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.h2o=new A.D("Organization settings",null,C.d2,null,null,null,null,null,null,null,null,null)
D.h2M=new A.D("Sign in",null,C.cl,null,null,null,null,null,null,null,null,null)
D.h3L=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.h4g=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.h6X=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.h9A=new A.D("Send to their Doc Share",null,C.n9,null,null,null,null,null,null,null,null,null)
D.h9U=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.hae=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.haP=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.haW=new A.D("Create portal",null,C.cl,null,null,null,null,null,null,null,null,null)
D.hbj=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fc,null,null,null,null,null,null,null,null,null)
D.hez=new A.D("Share files & videos\nwith a scan.",null,C.aXS,null,null,null,null,null,null,null,null,null)
D.heR=new A.D("Add files",null,C.cl,null,null,null,null,null,null,null,null,null)
D.hMN=new B.a_N(null)
D.adM=new B.adS(0,"docShare")
D.adN=new B.adS(1,"gate")
D.Xy=new B.adS(2,"gateNoIndividual")})();(function staticFields(){$.aQ4=null
$.foQ=function(){var x=y.N
return A.S(x,x)}()
$.He=A.S(y.N,y.D)
$.ahW=A.S(y.N,A.as("md"))
$.Si=A.S(y.N,y.D)
$.fpy=A.S(y.N,A.as("adz"))
$.cfy=A.S(y.S,A.as("byB"))
$.hsC=1
$.iip=null
$.iio=null
$.i98=null
$.hgY=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iCw","hLC",()=>new B.cte())
x($,"iAp","hl8",()=>C.a.q(A.bu(A.bu(A.bu(A.HL(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["7wwYvo7u7NsBv9P1RZLZCXlNQG0="]=a.current})($__dart_deferred_initializers__);