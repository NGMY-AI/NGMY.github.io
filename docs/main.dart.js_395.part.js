((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,I,P,Q,F,K,G,R,S,E,H,T,U,V,L,M,B={cte:function cte(){},
i2U(d){var x=null,w=new B.b6J(d,D.eMt,new A.q4(x,x,y.c6),new A.q4(x,x,y.B))
w.bCx(d)
return w},
b6J:function b6J(d,e,f,g){var _=this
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
i2V(d,e){var x=y.N
x=new B.b6K(d,e,A.S(x,y.e),A.S(x,y.z))
x.bCy(d,e)
return x},
b6K:function b6K(d,e,f,g){var _=this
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
hgQ(){var x,w=window
w.toString
x=w.indexedDB||w.webkitIndexedDB||w.mozIndexedDB
if(x==null)throw A.V(A.bd("IndexedDB not available"))
return C.xh.Hw(x,"ngmy_doc_share_v1",new B.fxL(),1)},
i9E(d){var x,w,v=null
if(d==null)return v
if(y.D.b(d))return new Uint8Array(A.c8(d))
if(y.J.b(d))return new Uint8Array(A.c8(J.eA(d,0,null)))
if(y.Q.b(d))return new Uint8Array(A.c8(A.vR(d,0,v)))
if(y.I.b(d))return new Uint8Array(A.c8(d))
if(typeof d=="string")try{x=C.cN.aM(d)
return x}catch(w){return v}return v},
SA(d,e){return B.ipU(d,e)},
ipU(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m
var $async$SA=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=!1
x=1
break}u=4
o=$.aQ6
x=7
return A.b(o==null?$.aQ6=B.hgQ():o,$async$SA)
case 7:s=g
r=new Uint8Array(A.c8(e))
q=J.mA(s,"blobs","readwrite")
C.iF.ms(J.mz(q,"blobs"),r,d)
x=8
return A.b(J.oP(q),$async$SA)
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
return A.i($async$SA,w)},
Sz(d){return B.ipT(d)},
ipT(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$Sz=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=4
o=$.aQ6
x=7
return A.b(o==null?$.aQ6=B.hgQ():o,$async$Sz)
case 7:s=f
r=J.mA(s,"blobs","readonly")
x=8
return A.b(C.iF.ym(J.mz(r,"blobs"),d),$async$Sz)
case 8:q=f
x=9
return A.b(J.oP(r),$async$Sz)
case 9:o=B.i9E(q)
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
return A.i($async$Sz,w)},
aiF(d){return B.ipS(d)},
ipS(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$aiF=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){x=1
break}u=4
p=$.aQ6
x=7
return A.b(p==null?$.aQ6=B.hgQ():p,$async$aiF)
case 7:s=f
r=J.mA(s,"blobs","readwrite")
C.iF.H0(J.mz(r,"blobs"),d)
x=8
return A.b(J.oP(r),$async$aiF)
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
return A.i($async$aiF,w)},
fxL:function fxL(){},
icl(d,e){var x,w,v,u=A.a([],y.w),t=d.files
if(t==null)return u
for(x=0;x<t.length;++x){w=t[x]
v=w.name
v.toString
if(C.a.i(v).length===0)continue
u.push(new A.brB(w,v))}return u},
hJ_(d,e){var x,w={},v=A.aYV("file")
v.multiple=!0
v.accept="*/*"
x=v.style
x.display="none"
x=document.body
if(x!=null)x.appendChild(v).toString
w.a=!1
w=new B.fYW(w,v,e)
C.xj.pb(v,"change",new B.fYY(w,v,!1))
C.xj.pb(v,"cancel",new B.fYX(w))
$.eJ.mU()
v.click()
A.bO(C.amh,new B.fYV(w),y.H)},
fYW:function fYW(d,e,f){this.a=d
this.b=e
this.c=f},
fYY:function fYY(d,e,f){this.a=d
this.b=e
this.c=f},
fYX:function fYX(d){this.a=d},
fYV:function fYV(d){this.a=d},
E4(d,e,f,g,h,i){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j
var $async$E4=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:t=i.gd4()
s=C.a.i(t)
if(s.length===0){x=1
break}x=i.gV4()?3:4
break
case 3:x=5
return A.b(B.hDw(e,d,s,!0,!1,f,g,h,!1,i),$async$E4)
case 5:x=1
break
case 4:x=6
return A.b(B.Sc(d,s,f,g,h,i),$async$E4)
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
return A.b(B.Jy(s,d),$async$E4)
case 13:m=a1
l=f
k=g
j=h
x=14
return A.b(B.ft2(s,d),$async$E4)
case 14:x=12
return A.b(r.hDw(q,p,o,n,m,l,k,j,a1,i),$async$E4)
case 12:x=8
break
case 10:x=15
return A.b(A.a8(e,!1).cg(A.ek(new B.fZa(s,i,d,f,g,h),!1,null,y.H)),$async$E4)
case 15:x=8
break
case 11:x=16
return A.b(A.a8(e,!1).cg(A.ek(new B.fZb(s,i,d,f,g,h),!1,null,y.H)),$async$E4)
case 16:x=8
break
case 8:case 1:return A.h(v,w)}})
return A.i($async$E4,w)},
Sc(d,e,f,g,h,i){var x=0,w=A.j(y.cx),v,u,t
var $async$Sc=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1K(e),$async$Sc)
case 3:u=k
x=4
return A.b(B.arn(d,e,!1),$async$Sc)
case 4:t=k
x=u==="member"?5:6
break
case 5:x=7
return A.b(B.Jy(e,d),$async$Sc)
case 7:if(k){v=D.adN
x=1
break}x=8
return A.b(B.Wx(e),$async$Sc)
case 8:v=t?D.Xy:D.adO
x=1
break
case 6:x=u==="org_owner"?9:10
break
case 9:if(B.b1I(d,e)){v=D.adN
x=1
break}x=11
return A.b(B.Wx(e),$async$Sc)
case 11:v=t?D.Xy:D.adO
x=1
break
case 10:x=u==="individual"?12:13
break
case 12:if(!t||B.hbC(d,e)){v=D.adN
x=1
break}x=14
return A.b(B.Wx(e),$async$Sc)
case 14:v=D.Xy
x=1
break
case 13:v=t?D.Xy:D.adO
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Sc,w)},
ft2(d,e){var x=0,w=A.j(y.y),v
var $async$ft2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(!B.b1I(e,d)){v=!1
x=1
break}x=3
return A.b(B.b1K(d),$async$ft2)
case 3:v=g==="org_owner"
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ft2,w)},
hDw(d,e,f,g,h,i,j,k,l,m){return A.a8(d,!1).cg(A.ek(new B.fAk(f,m,e,g,h,l,i,j,k),!1,null,y.H))},
hxK(d,e,f,g,h,i,j){return new B.a_U(e,j,d,g,h,i,f,null)},
fCr(d){var x=0,w=A.j(y.bk),v,u,t,s,r
var $async$fCr=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fCu(A.Q(d).ax.a===C.H,t,s),d,!0,!0,!0,null,!1,!1,y.c4),$async$fCr)
case 3:r=f
t.W$=u
t.V$=0
s.W$=u
s.V$=0
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fCr,w)},
fCW(d){var x=0,w=A.j(y.ag),v,u,t,s,r,q
var $async$fCW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=$.aA()
t=new A.aw(C.az,u)
s=new A.aw(C.az,u)
r=new A.aw(C.az,u)
x=3
return A.b(A.bW(C.L,null,new B.fCY(A.Q(d).ax.a===C.H,t,s,r),d,!1,!1,!0,null,!1,!1,y.bG),$async$fCW)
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
return A.i($async$fCW,w)},
hh1(d,e,f,g){var x=null,w=A.W(f,x,x,x,x,x),v=d?C.c.j(0.06):C.aQ
return A.bC(x,new A.b7(4,A.p(16),C.a1),x,x,x,x,x,x,!0,x,x,x,x,x,x,v,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,e,!0,!0,!1,x,w,x,x,x,x,x,x,x,x,x,x,x,x)},
fQD(d,e){var x=0,w=A.j(y.H),v
var $async$fQD=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Wx(e),$async$fQD)
case 3:if(d.e==null){x=1
break}A.a8(d,!1).e9()
case 1:return A.h(v,w)}})
return A.i($async$fQD,w)},
fZa:function fZa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZb:function fZb(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
adW:function adW(d,e){this.a=d
this.b=e},
fAk:function fAk(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_U:function a_U(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aBG:function aBG(){this.c=this.a=this.d=null},
deH:function deH(d,e){this.a=d
this.b=e},
deE:function deE(d){this.a=d},
deG:function deG(d){this.a=d},
deF:function deF(d){this.a=d},
deJ:function deJ(){},
deI:function deI(d){this.a=d},
aep:function aep(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEe:function aEe(d,e){this.a=d
this.b=e},
aHl:function aHl(d,e,f){this.a=d
this.b=e
this.c=f},
fCu:function fCu(d,e,f){this.a=d
this.b=e
this.c=f},
fCs:function fCs(d){this.a=d},
fCt:function fCt(d,e,f){this.a=d
this.b=e
this.c=f},
fCY:function fCY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fCX:function fCX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cfa(d,e,f,g,h){return B.hZ0(d,e,f,g,h)},
hZ0(d,e,f,g,h){var x=0,w=A.j(y.n),v,u,t,s,r,q,p
var $async$cfa=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:s={}
r=J.a2(d)
q=r.gI(d)
s.a=0
u=A.a([],y.r)
p=J
x=3
return A.b(A.ha(r.dW(d,new B.cfb(s,e,h,g,f,q),y.g),y.l),$async$cfa)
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
return A.i($async$cfa,w)},
b1F(d,e,f,g,h){return B.hZ1(d,e,f,g,h)},
hZ1(d,e,f,g,h){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b1F=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=A.awI("GET",d)
o=A.bHh()
if(o==null)o=new A.Ib(A.a([],y.W))
x=7
return A.b(o.fl(0,s).d5(0,C.H4),$async$b1F)
case 7:r=j
if(r.b!==200){v=null
x=1
break}x=8
return A.b(r.w.DK(),$async$b1F)
case 8:q=j
if(J.aa(q)===0){v=null
x=1
break}o=g.length!==0?g:null
o=B.Cz(q,h,o,e,f,"Received via QR")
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
return A.i($async$b1F,w)},
b1E(d){return B.hYZ(d)},
hYZ(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n
var $async$b1E=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uA(d,null).d5(0,C.qM),$async$b1E)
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
return A.i($async$b1E,w)},
cf9(d){return B.hZ_(d)},
hZ_(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$cf9=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.uA(d,null).d5(0,C.qP),$async$cf9)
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
return A.i($async$cf9,w)},
cfb:function cfb(d,e,f,g,h,i){var _=this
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
Jw(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=A.af("^\\d{5}[A-Z]$",!0,!1,!1,!1)
if(!x.b.test(v))return null
return v},
hZ6(d){var x,w,v,u,t=C.a.i(d).toUpperCase()
for(x=["|",":"],w=x.length,v=0;v<w;++v){u="NGMYDOCRCV"+x[v]
if(C.a.Z(t,u))return B.Jw(C.a.aX(t,u.length))}return null},
hZ7(d){var x=B.Jw(d)
if(x==null)return""
return"NGMYDOCRCV|"+x},
hZ2(){var x,w=$.oa(),v=J.eI(5,y.S)
for(x=0;x<5;++x)v[x]=w.aL(10)
return C.d.i5(v)+"ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(24)]},
a8B(d){return B.hZ3(d)},
hZ3(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p
var $async$a8B=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fr(d,null,!1,C.bP),$async$a8B)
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
return A.i($async$a8B,w)},
a8C(d,e){return B.hZ4(d,e)},
hZ4(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$a8C=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.iQ(d,e,!1,!1,C.d3,null),$async$a8C)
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
return A.i($async$a8C,w)},
Cy(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Cy=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:i=C.a.i(d).toLowerCase()
if(i.length===0){v=null
x=1
break}x=3
return A.b(A.aB(),$async$Cy)
case 3:u=f
t=C.a.i(i)
s=A.b_(J.t(u.a,"ngmy_doc_share_my_code_local_v1_"+t.toLowerCase()))
r=B.Jw(s==null?"":s)
x=r!=null?4:5
break
case 4:x=6
return A.b(B.a8D(r),$async$Cy)
case 6:if(f===i){v=r
x=1
break}case 5:x=7
return A.b(B.a8B("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase()),$async$Cy)
case 7:q=f
s=q==null?null:J.t(q,"code")
p=B.Jw(J.l(s==null?"":s))
x=p!=null?8:9
break
case 8:x=10
return A.b(u.aE("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),p),$async$Cy)
case 10:v=p
x=1
break
case 9:s=y.N,o=y.z,n=0
case 11:if(!(n<12)){x=13
break}m=B.hZ2()
x=14
return A.b(B.a8D(m),$async$Cy)
case 14:if(f!=null){x=12
break}l=new A.Y(Date.now(),0,!1).ac().al()
x=15
return A.b(B.a8C("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(m).toUpperCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cy)
case 15:k=f
x=16
return A.b(B.a8C("ngmy_doc_share_my_code_user_v1_"+t.toLowerCase(),A.J(["code",m,"ownerEmail",i,"createdAt",l],s,o)),$async$Cy)
case 16:j=f
x=k&&j?17:18
break
case 17:x=19
return A.b(u.aE("String","ngmy_doc_share_my_code_local_v1_"+t.toLowerCase(),m),$async$Cy)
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
return A.i($async$Cy,w)},
a8D(d){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$a8D=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=B.Jw(d)
if(r==null){v=null
x=1
break}x=3
return A.b(B.a8B("ngmy_doc_share_my_code_lookup_v1_"+C.a.i(r).toUpperCase()),$async$a8D)
case 3:u=f
t=u==null?null:J.t(u,"ownerEmail")
s=C.a.i(J.l(t==null?"":t)).toLowerCase()
v=s.length===0?null:s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8D,w)},
a8E(d,e,f,g){return B.hZ8(d,e,f,g)},
hZ8(d,e,f,a0){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$a8E=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:g=J.a2(d)
if(g.gar(d)){v=!1
x=1
break}r=B.Jw(f)
if(r==null){v=!1
x=1
break}x=3
return A.b(B.a8D(r),$async$a8E)
case 3:q=a3
if(q==null){e.$1("Code not found. Check the 5 numbers and letter.")
v=!1
x=1
break}p=C.a.i(a0)
if(q===p.toLowerCase()){e.$1("That is your own code. Share it with others so they can send to you.")
v=!1
x=1
break}if(g.cL(d,0,new B.cfh())>1048576||g.aS(d,new B.cfi())){v=B.FE(r,d,e,q,a0)
x=1
break}e.$1("Uploading to "+C.d.gH(q.split("@"))+"\u2026")
x=4
return A.b(B.a8P("myCode",d,a0),$async$a8E)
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
v=B.FE(r,d,e,q,a0)
x=1
break}x=5
return A.b(B.b1N(u,g.gI(d),a0),$async$a8E)
case 5:n=a3
if(n==null){e.$1("Could not upload. Check connection and try again.")
v=!1
x=1
break}m=Date.now()
l=$.oa().aL(9999)
k=n.b
j=g.gI(d)
i=y.N
h=g.dW(d,new B.cfj(),i)
h=A.A(h,h.$ti.k("ak.E"))
x=6
return A.b(B.b1G(A.J(["id","mc_"+m+"_"+l,"type","stash","stashToken",k,"senderEmail",p.toLowerCase(),"fileCount",j,"fileNames",h,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],i,y.z),q),$async$a8E)
case 6:if(!a3){e.$1("Delivery failed. Try again.")
v=!1
x=1
break}e.$1("Sent "+g.gI(d)+" file(s) to code "+r+".")
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8E,w)},
FE(d,e,f,g,h){return B.hZ5(d,e,f,g,h)},
hZ5(a5,a6,a7,a8,a9){var x=0,w=A.j(y.y),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$FE=A.e(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$FE)
case 3:if(!b1){a7.$1("No internet. Large files need a connection to send via My Code.")
v=!1
x=1
break}l=J.cL(a6)
k=l.cL(a6,0,new B.cfd())
if(k>524288e3){a7.$1("Too large to send by code ("+C.h.R(k/1048576)+" MB). The limit is 500 MB \u2014 send fewer or smaller files, or use a direct/nearby transfer.")
v=!1
x=1
break}j=Date.now()
i=$.oa().aL(9999)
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
a1=B.JA(a9,q)
a0=new A.Ln(a1)
u=6
case 9:x=11
return A.b(a0.A(),$async$FE)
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
return A.b(new A.ac7(a1.a,a4,"media",a1.d,a2).AL(m,n,new A.EV(!0,q.c)),$async$FE)
case 12:J.bR(r,m);++o
x=9
break
case 10:s.push(8)
x=7
break
case 6:s=[2]
case 7:u=2
x=13
return A.b(a0.a5(0),$async$FE)
case 13:x=s.pop()
break
case 8:x=o<=0?14:15
break
case 14:a7.$1("Could not read "+q.b+". Re-upload the file and try again.")
x=16
return A.b(B.aSS(r),$async$FE)
case 16:v=!1
x=1
break
case 15:f.push(A.J(["name",q.b,"mime",q.c,"sizeBytes",q.d,"storageBase",p,"partCount",o],e,d))
x=4
break
case 5:h=C.a.i(a9)
a0=l.gI(a6)
a1=l.dW(a6,new B.cfe(),e)
a1=A.A(a1,a1.$ti.k("ak.E"))
x=19
return A.b(B.b1G(A.J(["id","mc_"+j+"_"+i,"type","storage","senderEmail",h.toLowerCase(),"fileCount",a0,"fileNames",a1,"files",f,"createdAt",new A.Y(Date.now(),0,!1).ac().al(),"status","pending"],e,d),a8),$async$FE)
case 19:x=!b1?17:18
break
case 17:a7.$1("Delivery failed. Try again.")
x=20
return A.b(B.aSS(r),$async$FE)
case 20:v=!1
x=1
break
case 18:a7.$1("Sent "+l.gI(a6)+" large file(s) to code "+a5+".")
v=!0
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FE,w)},
b1G(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$b1G=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t="ngmy_doc_share_inbox_v1_"+C.a.i(e).toLowerCase()
x=3
return A.b(B.a8B(t),$async$b1G)
case 3:s=g
r=y.aL.a(J.t(s==null?A.J(["deliveries",[]],y.N,y.z):s,"deliveries"))
if(r==null)u=null
else{r=J.b9(r,new B.cfc(),y.P)
r=A.A(r,r.$ti.k("ak.E"))
u=r}if(u==null)u=A.a([],y.t)
u.push(d)
v=B.a8C(t,A.J(["deliveries",u],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1G,w)},
OF(a1){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$OF=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:a0=C.a.i(a1).toLowerCase()
if(a0.length===0){v=0
x=1
break}u=C.a.i(a0)
x=3
return A.b(B.a8B("ngmy_doc_share_inbox_v1_"+u.toLowerCase()),$async$OF)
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
return A.b(B.b1H(k,a0),$async$OF)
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
return A.b(B.b1M(h),$async$OF)
case 9:g=a3
if(g==null||g.length===0){r.push(k)
x=4
break}x=10
return A.b(B.WE(g,a0),$async$OF)
case 10:f=a3
if(f!=null&&J.cM(f)){m+=J.aa(f)
k.n(0,"status","done")
k.n(0,"deliveredAt",new A.Y(Date.now(),0,!1).ac().al())}r.push(k)
x=4
break
case 5:q=y.cd
n=q.k("K.E")
e=A.A(new A.X(r,new B.cff(),q),n)
d=A.A(new A.X(r,new B.cfg(),q),n)
q=A.A(e,y.P)
C.d.u(q,A.cF(d,0,A.ds(50,"count",y.S),A.U(d).c))
x=11
return A.b(B.a8C("ngmy_doc_share_inbox_v1_"+u.toLowerCase(),A.J(["deliveries",q],p,o)),$async$OF)
case 11:v=m
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$OF,w)},
b1H(d,e){var x=0,w=A.j(y.S),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$b1H=A.e(function(f,g){if(f===1)return A.f(g,w)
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
break}i=B.iu9(k,j)
C.d.u(s,i)
x=5
return A.b(B.E2(l,m,"Received via My Code",t,e,i),$async$b1H)
case 5:if(g!=null)++q
x=3
break
case 4:x=q>0?6:7
break
case 6:x=8
return A.b(B.aSS(s),$async$b1H)
case 8:case 7:v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1H,w)},
cfh:function cfh(){},
cfi:function cfi(){},
cfj:function cfj(){},
cfd:function cfd(){},
cfe:function cfe(){},
cfc:function cfc(){},
cff:function cff(){},
cfg:function cfg(){},
fZ7(d,e){var x=0,w=A.j(y.H)
var $async$fZ7=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.a8(d,!1).cg(A.ek(new B.fZ8(e),!1,null,y.H)),$async$fZ7)
case 2:return A.h(null,w)}})
return A.i($async$fZ7,w)},
bGN(d,e,f,g){var x=0,w=A.j(y.y),v
var $async$bGN=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(J.ca(e)){v=!1
x=1
break}x=3
return A.b(A.a8(d,!1).cg(A.ek(new B.fZ9(g,e,f),!1,null,y.y)),$async$bGN)
case 3:v=i===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$bGN,w)},
fZ8:function fZ8(d){this.a=d},
fZ9:function fZ9(d,e,f){this.a=d
this.b=e
this.c=f},
Wu:function Wu(d,e){this.c=d
this.a=e},
aFz:function aFz(d){var _=this
_.d=d
_.e=null
_.f=!0
_.c=_.a=null},
dYs:function dYs(d,e){this.a=d
this.b=e},
Wy:function Wy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFC:function aFC(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=_.r=null},
dZB:function dZB(d){this.a=d},
dZC:function dZC(d){this.a=d},
dZD:function dZD(d){this.a=d},
dZA:function dZA(d,e){this.a=d
this.b=e},
dZE:function dZE(d){this.a=d},
dZF:function dZF(d){this.a=d},
dZG:function dZG(d,e){this.a=d
this.b=e},
dZH:function dZH(d,e){this.a=d
this.b=e},
dZI:function dZI(d,e){this.a=d
this.b=e},
dZJ:function dZJ(d){this.a=d},
dZM:function dZM(){},
dZK:function dZK(d){this.a=d},
dZL:function dZL(d,e){this.a=d
this.b=e},
blM:function blM(){},
Wv:function Wv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFA:function aFA(){var _=this
_.f=_.e=_.d=$
_.r=!1
_.c=_.a=null},
dYt:function dYt(d){this.a=d},
dYu:function dYu(d){this.a=d},
hbD(d){var x=d.ii
if(x>=0)return C.n.M(x)
return 10},
hZa(d){var x=d.l9
if(x>=0)return x
return 4.99},
hZ9(d){var x=d.lV,w=y.N
w=x.j5(x,new B.cfl(),w,w)
return w},
hsO(d){var x=d.kJ,w=y.N
w=x.j5(x,new B.cfm(),w,w)
return w},
b1K(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o
var $async$b1K=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$b1K)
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
return A.i($async$b1K,w)},
a8G(d,e){var x=0,w=A.j(y.H),v,u
var $async$a8G=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$a8G)
case 4:x=3
return A.b(g.aE("String","ngmy_doc_share_path_"+u,e),$async$a8G)
case 3:case 1:return A.h(v,w)}})
return A.i($async$a8G,w)},
Wx(d){var x=0,w=A.j(y.H),v,u
var $async$Wx=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=C.a.i(d.toLowerCase())
if(u.length===0){x=1
break}x=4
return A.b(A.aB(),$async$Wx)
case 4:x=3
return A.b(f.U(0,"ngmy_doc_share_path_"+u),$async$Wx)
case 3:case 1:return A.h(v,w)}})
return A.i($async$Wx,w)},
hbC(d,e){var x,w,v
if(B.hZa(d)<=0)return!0
x=C.a.i(e.toLowerCase())
if(x.length===0)return!1
w=B.hZ9(d).h(0,x)
if(w==null||w.length===0)return!1
v=A.bm(w)
return v!=null&&v.ca(new A.Y(Date.now(),0,!1))},
b1I(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.hsO(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bm(x)
return w!=null&&w.ca(new A.Y(Date.now(),0,!1))},
hsP(d,e,f){var x,w,v,u,t=C.a.i(e.toLowerCase())
if(t.length===0)return
x=y.N
w=A.a4(B.hsO(d),x,x)
x=w.h(0,t)
v=A.bm(x==null?"":x)
u=v!=null&&v.ca(new A.Y(Date.now(),0,!1))?v:new A.Y(Date.now(),0,!1)
w.n(0,t,u.bO(A.dF(f,0,0,0,0,0).a).ac().al())
d.kJ=w},
aro(d){var x=0,w=A.j(y.S),v,u=2,t=[],s,r,q,p,o
var $async$aro=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d.toLowerCase())
if(J.aa(p)===0){v=0
x=1
break}u=4
x=7
return A.b(A.aB(),$async$aro)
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
return A.i($async$aro,w)},
arp(d){var x=0,w=A.j(y.H),v,u,t
var $async$arp=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d.toLowerCase())
if(t.length===0){x=1
break}x=3
return A.b(B.aro(d),$async$arp)
case 3:u=f
x=5
return A.b(A.aB(),$async$arp)
case 5:x=4
return A.b(f.aE("Int","ngmy_doc_share_usage_"+t,u+1),$async$arp)
case 4:case 1:return A.h(v,w)}})
return A.i($async$arp,w)},
arn(d,e,f){var x=0,w=A.j(y.y),v,u
var $async$arn=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}u=B.hbD(d)
if(u<=0){v=!1
x=1
break}if(B.hbC(d,e)){v=!1
x=1
break}x=3
return A.b(B.aro(e),$async$arn)
case 3:v=h>=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arn,w)},
b1J(d,e){var x=0,w=A.j(y.S),v,u,t,s
var $async$b1J=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Jy(e,d),$async$b1J)
case 3:if(g){v=-1
x=1
break}u=B.hbD(d)
if(u<=0){v=-1
x=1
break}if(B.hbC(d,e)){v=-1
x=1
break}t=C.n
s=u
x=4
return A.b(B.aro(e),$async$b1J)
case 4:v=t.D(s-g,0,u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1J,w)},
cfo(d,e,f){var x=0,w=A.j(y.y),v
var $async$cfo=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(f){v=!1
x=1
break}x=3
return A.b(B.Jy(e,d),$async$cfo)
case 3:if(h){v=!1
x=1
break}v=B.arn(d,e,!1)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfo,w)},
cfn(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$cfn=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
x=3
return A.b(B.cfo(d,u,i.gV4()),$async$cfn)
case 3:if(!k){v=!0
x=1
break}v=!1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfn,w)},
a8F(d,e,f,g,h,i){var x=0,w=A.j(y.y),v,u
var $async$a8F=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:u=i.gd4()
if(i.gV4()){v=!0
x=1
break}if(B.b1I(d,u)){v=!0
x=1
break}x=5
return A.b(A.lU(u,C.US),$async$a8F)
case 5:x=k?3:4
break
case 3:B.hsP(d,u,30)
g.$0()
x=6
return A.b(h.$0(),$async$a8F)
case 6:v=!0
x=1
break
case 4:x=7
return A.b(A.lu(!1,e,u,!1,"Subscribe for your organization license \u2014 create team access codes (30 days).",C.US,"Doc Share for Organizations"),$async$a8F)
case 7:if(!k){v=!1
x=1
break}B.hsP(d,u,30)
g.$0()
x=8
return A.b(h.$0(),$async$a8F)
case 8:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8F,w)},
cfl:function cfl(){},
cfm:function cfm(){},
h_6(d,e,f){var x=0,w=A.j(y.T),v,u,t,s,r
var $async$h_6=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(f.$0(),$async$h_6)
case 3:r=h
if(r==null||r.length===0){v=null
x=1
break}u=C.a.i(d.toLowerCase())+"_"+e.a
t=$.fp2.U(0,u)
if(t!=null)(self.URL||self.webkitURL).revokeObjectURL(t)
s=(self.URL||self.webkitURL).createObjectURL(A.i_([r],e.c))
s.toString
$.fp2.n(0,u,s)
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$h_6,w)},
iwC(d){if(d==null||d.length===0)return;(self.URL||self.webkitURL).revokeObjectURL(d)
$.fp2.bq($.fp2,new B.h_8(d))},
h_8:function h_8(d){this.a=d},
fqM(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r
var $async$fqM=A.e(function(g,h){if(g===1)return A.f(h,w)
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
return A.b(A.bO(C.jW,null,y.H),$async$fqM)
case 3:C.Bv.fv(u);(self.URL||self.webkitURL).revokeObjectURL(s)
$.eJ.mU()
v="Downloaded "+r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fqM,w)},
ahA(d,e,f){var x=0,w=A.j(y.H),v
var $async$ahA=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:v=y.N
$.fpL.n(0,d,new B.adD(A.bA(e,!0,v)))
x=3
return A.b(A.aB(),$async$ahA)
case 3:x=2
return A.b(h.aE("String",d+"_manifest",C.S.au(A.J(["parts",e,"size",f],v,y.C),null)),$async$ahA)
case 2:return A.h(null,w)}})
return A.i($async$ahA,w)},
ahv(d){return B.ieo(d)},
ieo(d){var x=0,w=A.j(y.cm),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ahv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:k=$.fpL.h(0,d)
if(k!=null){v=k
x=1
break}j=A
i=J
x=3
return A.b(A.aB(),$async$ahv)
case 3:u=j.b_(i.t(f.a,d+"_manifest"))
if(u==null||u.length===0){v=null
x=1
break}try{t=C.S.aN(0,u,null)
if(!y.f.b(t)){v=null
x=1
break}s=J.t(t,"parts")
if(!y.j.b(s)||J.ca(s)){v=null
x=1
break}o=J.b9(s,new B.fuJ(),y.N)
n=A.A(o,o.$ti.k("ak.E"))
r=n
o=A.aT(J.t(t,"size"))
m=o==null?null:C.h.M(o)
q=m==null?0:m
p=new B.adD(r)
$.fpL.n(0,d,p)
v=p
x=1
break}catch(h){v=null
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$ahv,w)},
S3(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$S3=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e.length===0){v=!1
x=1
break}u=new Uint8Array(A.c8(e))
$.Hj.n(0,d,u)
x=3
return A.b(B.SA(d,u),$async$S3)
case 3:t=g
if(!t)$.am.$1("[doc share persist] IndexedDB write failed for "+d+" ("+u.length+" bytes)")
v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$S3,w)},
aQt(d){return B.iem(d)},
iem(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQt=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.Hj.h(0,d)
if(n!=null&&!C.aG.gar(n)){v=n
x=1
break}x=3
return A.b(B.Sz(d),$async$aQt)
case 3:p=f
if(p!=null&&!C.aG.gar(p)){$.Hj.n(0,d,p)
v=p
x=1
break}x=4
return A.b(A.aB(),$async$aQt)
case 4:s=f
r=A.b_(J.t(s.a,d))
if(r==null||r.length===0){v=null
x=1
break}u=6
q=C.cN.aM(r)
x=!J.ca(q)?9:10
break
case 9:B.S3(d,q)
x=11
return A.b(J.fI(s,d),$async$aQt)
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
return A.i($async$aQt,w)},
ia7(d){if(d==null)return A.fz(null,y.K)
if(y.J.b(d))return A.fz(new Uint8Array(A.c8(J.eA(d,0,null))),y.K)
if(y.D.b(d))return A.fz(new Uint8Array(A.c8(d)),y.K)
if(y.Q.b(d))return A.fz(new Uint8Array(A.c8(A.vR(d,0,null))),y.K)
if(y.I.b(d))return A.fz(new Uint8Array(A.c8(d)),y.K)
return A.fz(null,y.K)},
a3r(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$a3r=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=new FileReader()
r.toString
u=new A.bn($.bF,y.cf)
t=new A.c5(u,y.aW)
s=y.aK
A.fH(r,"loadend",new B.fAy(r,t),!1,s)
A.fH(r,"error",new B.fAz(t),!1,s)
r.readAsArrayBuffer(d)
v=u.hW(0,C.OR,new B.fAA())
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a3r,w)},
aQM(d,e,f){return B.igI(d,e,f)},
igI(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aQM=A.e(function(g,a0){if(g===1){t.push(a0)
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
return A.b(B.a3r(i),$async$aQM)
case 10:p=a0
if(p==null||p.length===0){$.am.$1("[doc share web persist chunked] empty slice "+A.v(r)+"-"+A.v(q)+" for "+e)
x=8
break}o=A.v(k)+"_part_"+J.aa(j)
x=11
return A.b(B.SA(o,p),$async$aQM)
case 11:n=a0
if(!n){$.am.$1("[doc share web persist chunked] part write failed "+A.v(o))
x=8
break}J.bR(j,o)
case 8:r+=1048576
x=7
break
case 9:if(J.aa(j)===0){x=1
break}x=12
return A.b(B.ahA(k,j,s),$async$aQM)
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
return A.i($async$aQM,w)},
aQL(d,e,f){return B.igH(d,e,f)},
igH(d,e,f){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aQL=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:n=f.size
n.toString
x=n>33554432?3:4
break
case 3:x=5
return A.b(B.aQM(d,e,f),$async$aQL)
case 5:x=1
break
case 4:s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
u=7
x=10
return A.b(B.a3r(f),$async$aQL)
case 10:r=h
if(r==null||r.length===0){$.am.$1("[doc share web persist] empty read for "+e+" \u2014 keeping live file ref")
x=1
break}$.Hj.n(0,s,r)
$.Sl.n(0,s,r)
x=11
return A.b(B.S3(s,r),$async$aQL)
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
return A.i($async$aQL,w)},
Cz(d,e,f,g,h,i){return B.hZj(d,e,f,g,h,i)},
hZj(d,e,f,g,h,a0){var x=0,w=A.j(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Cz=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(C.a.i(e).length===0||d.length===0){v=null
x=1
break}q=Date.now()
p=""+1000*q+"_"+C.d6.aL(99999)
q=C.a.i(h)
if(q.length===0)q="file"
o=C.a.i(g)
if(o.length===0)o="application/octet-stream"
n=d.length
m=new B.jP(p,q,o,n,new A.Y(Date.now(),0,!1).ac().al(),a0,f,B.b1Q(),null)
s="ngmy_doc_share_blob_"+C.a.i(e.toLowerCase())+"_"+p
x=3
return A.b(B.S3(s,d),$async$Cz)
case 3:l=a2
x=n<=524288?4:5
break
case 4:u=7
x=10
return A.b(A.aB(),$async$Cz)
case 10:r=a2
x=11
return A.b(r.aE("String",s,C.cP.gcl().aM(d)),$async$Cz)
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
return A.b(B.Bp(e),$async$Cz)
case 12:j=a2
J.bR(j,m)
x=13
return A.b(B.Ht(e,j),$async$Cz)
case 13:v=m
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Cz,w)},
Wz(d,e,f){var x=0,w=A.j(y.n),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Wz=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0||e.length===0){v=A.a([],y.r)
x=1
break}u=A.a([],y.r)
x=3
return A.b(B.Bp(d),$async$Wz)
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
k=B.hsR(n,null,l)
l=o.size
l.toString
j=new A.Y(Date.now(),0,!1).ac().al()
i=new B.jP(m,n,k,l,j,"From folder",null,B.b1Q(),null)
$.ahZ.n(0,m,o)
h="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+m
x=7
return A.b(B.a3r(o),$async$Wz)
case 7:g=a1
x=g!=null&&!C.aG.gar(g)?8:10
break
case 8:$.Hj.n(0,h,g)
$.Sl.n(0,h,g)
B.S3(h,g)
x=9
break
case 10:x=11
return A.b(B.aQL(d,m,o),$async$Wz)
case 11:case 9:r.K(t,i)
u.push(i)
case 5:e.length===s||(0,A.H)(e),++q
x=4
break
case 6:x=u.length!==0?12:13
break
case 12:x=14
return A.b(B.Ht(d,t),$async$Wz)
case 14:case 13:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Wz,w)},
hbH(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p
var $async$hbH=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:r=e.b
q=B.hsR(r,C.d.gak(r.split(".")),null)
p=C.a.i(r)
if(p.length===0)p="file"
u=e.e
if(u<=0){v=null
x=1
break}t=e.d
if(t!=null){v=B.Jz(d,q,p,f,u,t)
x=1
break}s=e.c
if(s!=null&&!C.aG.gar(s)){v=B.Cz(s,d,null,q,p,f)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hbH,w)},
Jz(d,e,f,g,h,i){return B.hZi(d,e,f,g,h,i)},
hZi(d,a0,a1,a2,a3,a4){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Jz=A.e(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}j=Date.now()
i=""+1000*j+"_"+C.d6.aL(99999)
r="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+i
q=A.a([],y.s)
p=0
o=0
n=A.a([],y.Z)
j=new A.Ln(A.ds(a4,"stream",y.C))
u=3
case 6:x=8
return A.b(j.A(),$async$Jz)
case 8:if(!a6){x=7
break}m=j.gN(0)
if(J.ca(m)){x=6
break}J.fs(n,m)
o+=J.aa(m)
case 9:if(!(J.aa(n)>=1048576)){x=10
break}l=new Uint8Array(A.c8(J.Tb(n,0,1048576)))
h=n
h.$flags&1&&A.aj(h,18)
A.ku(0,1048576,J.aa(h),null,null)
h.splice(0,1048576)
k=A.v(r)+"_part_"+A.v(p)
x=11
return A.b(B.SA(k,l),$async$Jz)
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
return A.b(j.a5(0),$async$Jz)
case 12:x=s.pop()
break
case 5:x=J.aa(n)!==0?13:14
break
case 13:k=A.v(r)+"_part_"+A.v(p)
x=15
return A.b(B.SA(k,new Uint8Array(A.c8(n))),$async$Jz)
case 15:J.bR(q,k)
case 14:if(J.aa(q)===0){v=null
x=1
break}g=o>0?o:a3
x=16
return A.b(B.ahA(r,q,g),$async$Jz)
case 16:f=new B.jP(i,a1,a0,g,new A.Y(Date.now(),0,!1).ac().al(),a2,null,B.b1Q(),null)
x=17
return A.b(B.Bp(d),$async$Jz)
case 17:e=a6
J.bR(e,f)
x=18
return A.b(B.Ht(d,e),$async$Jz)
case 18:v=f
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Jz,w)},
WB(d,e,f,g){var x=0,w=A.j(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$WB=A.e(function(h,a0){if(h===1)return A.f(a0,w)
for(;;)switch(x){case 0:if(g<=f){v=new Uint8Array(0)
x=1
break}u=e.a
t=$.ahZ.h(0,u)
if(t!=null){u=t.slice(f,g)
u.toString
v=B.a3r(u)
x=1
break}s="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+u
x=3
return A.b(B.ahv(s),$async$WB)
case 3:r=a0
x=r!=null?4:5
break
case 4:u=r.a,q=u.length,p=0,o=0
case 6:if(!(o<u.length)){x=8
break}x=9
return A.b(B.Sz(u[o]),$async$WB)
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
v=A.vR(n,k,j>m?m:j)
x=1
break
case 7:u.length===q||(0,A.H)(u),++o
x=6
break
case 8:v=null
x=1
break
case 5:i=$.Sl.h(0,s)
if(i==null)i=$.Hj.h(0,s)
x=i==null?10:11
break
case 10:x=12
return A.b(B.t7(d,e),$async$WB)
case 12:i=a0
if(i!=null&&!C.aG.gar(i))$.Sl.n(0,s,i)
case 11:if(i==null||f>=i.length){v=null
x=1
break}m=i.length
v=A.vR(i,f,g>m?m:g)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WB,w)},
hsR(d,e,f){var x,w,v="application/octet-stream",u=C.a.i(f==null?"":f).toLowerCase()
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
t7(d,e){return B.hZk(d,e)},
hZk(a0,a1){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$t7=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=a1.a
f="ngmy_doc_share_blob_"+C.a.i(a0.toLowerCase())+"_"+g
e=$.Sl.h(0,f)
if(e==null)e=$.Hj.h(0,f)
if(e!=null&&!C.aG.gar(e)){v=e
x=1
break}s=$.ahZ.h(0,g)
x=s!=null?3:4
break
case 3:u=6
x=9
return A.b(B.a3r(s),$async$t7)
case 9:r=a3
if(r!=null&&!C.aG.gar(r)){$.Hj.n(0,f,r)
$.Sl.n(0,f,r)
B.S3(f,r)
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
return A.b(B.ahv(f),$async$t7)
case 10:o=a3
x=o!=null&&o.a.length!==0?11:12
break
case 11:n=new A.adz(A.a([],y.a))
g=o.a,m=g.length,l=0
case 13:if(!(l<g.length)){x=15
break}x=16
return A.b(B.Sz(g[l]),$async$t7)
case 16:k=a3
if(k!=null&&!C.aG.gar(k))n.K(0,k)
case 14:g.length===m||(0,A.H)(g),++l
x=13
break
case 15:r=n.a85()
if(!C.aG.gar(r)){$.Hj.n(0,f,r)
$.Sl.n(0,f,r)
v=r
x=1
break}$.am.$1("[doc share readBytes] incomplete chunks for "+a1.b)
case 12:x=17
return A.b(B.aQt(f),$async$t7)
case 17:j=a3
if(j!=null&&!C.aG.gar(j)){$.Sl.n(0,f,j)
v=j
x=1
break}x=s!=null?18:19
break
case 18:g=s.size
g.toString
x=20
return A.b(B.WB(a0,a1,0,g),$async$t7)
case 20:i=a3
if(i!=null&&!C.aG.gar(i)){h=new Uint8Array(A.c8(i))
$.Hj.n(0,f,h)
$.Sl.n(0,f,h)
B.S3(f,h)
v=h
x=1
break}case 19:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$t7,w)},
hZn(d){var x,w,v=$.ahZ.h(0,d)
if(v==null)return null
try{x=(self.URL||self.webkitURL).createObjectURL(v)
x.toString
return x}catch(w){return null}},
hZo(d,e){var x,w,v
if(d.length===0)return null
try{w=e.length===0?"application/octet-stream":e
x=A.i_([d],w)
w=(self.URL||self.webkitURL).createObjectURL(x)
w.toString
return w}catch(v){return null}},
hZl(d){var x
if(d==null||d.length===0)return
try{(self.URL||self.webkitURL).revokeObjectURL(d)}catch(x){}},
arv(d,e,f,g,h){return B.hZm(d,e,f,g,h)},
hZm(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$arv=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
s=$.ahZ.h(0,e.a)
r=null
x=s!=null?7:9
break
case 7:n=s.size
n.toString
f.$2(0,n)
x=10
return A.b(B.a3r(s),$async$arv)
case 10:q=j
if(q==null||q.length===0){v=!1
x=1
break}r=q
x=8
break
case 9:x=11
return A.b(B.t7(g,e),$async$arv)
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
return A.b(n.jj(d).AL(h,r,new A.EV(!0,e.c)),$async$arv)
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
return A.i($async$arv,w)},
hsT(d,e,f,g,h){var x,w,v,u,t=$.hsS
$.hsS=t+1
x=Date.now()
w=""+1000*x+"_"+C.d6.aL(99999)
x=C.a.i(d.toLowerCase())
v=A.a([],y.s)
u=A.a([],y.a)
$.cfz.n(0,t,new B.byD(d,w,"ngmy_doc_share_blob_"+x+"_"+w,g,f,h,e,v,new A.adz(u)))
return t},
hbI(d){var x=0,w=A.j(y.H)
var $async$hbI=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hbI,w)},
JA(d,e){var $async$JA=A.e(function(a0,a1){switch(a0){case 2:s=v
x=s.pop()
break
case 1:t.push(a1)
x=u}for(;;)switch(x){case 0:h=e.a
g=$.ahZ.h(0,h)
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
return A.qJ(B.WB(d,e,p,o<q?o:q),$async$JA,w)
case 8:n=a1
x=n!=null&&!C.aG.gar(n)?9:10
break
case 9:f+=n.length
x=11
v=[1]
return A.qJ(A.GT(n),$async$JA,w)
case 11:case 10:case 6:p=o
x=5
break
case 7:if(f>0){x=1
break}case 4:x=12
return A.qJ(B.ahv("ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+h),$async$JA,w)
case 12:m=a1
x=m!=null?13:14
break
case 13:h=m.a,r=h.length,l=0
case 15:if(!(l<h.length)){x=17
break}x=18
return A.qJ(B.Sz(h[l]),$async$JA,w)
case 18:k=a1
x=k!=null&&!C.aG.gar(k)?19:20
break
case 19:f+=k.length
x=21
v=[1]
return A.qJ(A.GT(k),$async$JA,w)
case 21:case 20:case 16:h.length===r||(0,A.H)(h),++l
x=15
break
case 17:if(f>0){x=1
break}case 14:x=22
return A.qJ(B.t7(d,e),$async$JA,w)
case 22:j=a1
x=j!=null&&!C.aG.gar(j)?23:24
break
case 23:i=j.length,p=0
case 25:if(!(p<i)){x=27
break}o=p+1048576
x=28
v=[1]
return A.qJ(A.GT(A.vR(j,p,o<i?o:i)),$async$JA,w)
case 28:case 26:p=o
x=25
break
case 27:case 24:case 1:return A.qJ(null,0,w)
case 2:return A.qJ(t.at(-1),1,w)}})
var x=0,w=A.hC9($async$JA,y.D),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return A.hEl(w)},
b1S(d,e){var x=0,w=A.j(y.y),v,u,t
var $async$b1S=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=$.cfz.h(0,d)
if(t==null||J.ca(e)){v=!1
x=1
break}u=t.x
u.K(0,e)
case 3:if(!(u.gI(u)>=1048576)){x=4
break}x=5
return A.b(t.a6n(),$async$b1S)
case 5:x=3
break
case 4:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1S,w)},
WA(d){var x=0,w=A.j(y.l),v,u,t,s,r
var $async$WA=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfz.U(0,d)
if(r==null){v=null
x=1
break}x=3
return A.b(r.a6n(),$async$WA)
case 3:u=r.w
if(u.length===0||r.z<=0){$.am.$1("[doc share web recv] empty receive id="+d)
v=null
x=1
break}x=4
return A.b(B.ahA(r.c,u,r.z),$async$WA)
case 4:t=new B.jP(r.b,r.d,r.e,r.z,new A.Y(Date.now(),0,!1).ac().al(),r.f,r.r,B.b1Q(),null)
u=r.a
x=5
return A.b(B.Bp(u),$async$WA)
case 5:s=f
J.bR(s,t)
x=6
return A.b(B.Ht(u,s),$async$WA)
case 6:v=t
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WA,w)},
a8M(d){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$a8M=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=$.cfz.U(0,d)
if(r==null){x=1
break}u=r.w,t=u.length,s=0
case 3:if(!(s<u.length)){x=5
break}x=6
return A.b(B.aiF(u[s]),$async$a8M)
case 6:case 4:u.length===t||(0,A.H)(u),++s
x=3
break
case 5:r.x.a6(0)
case 1:return A.h(v,w)}})
return A.i($async$a8M,w)},
cfB(d,e,f){var x=0,w=A.j(y.H)
var $async$cfB=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDJ(d,e,f),$async$cfB)
case 2:return A.h(null,w)}})
return A.i($async$cfB,w)},
cfC(d,e,f){var x=0,w=A.j(y.H)
var $async$cfC=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bDK(d,e,f),$async$cfC)
case 2:return A.h(null,w)}})
return A.i($async$cfC,w)},
FF(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$FF=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(B.Bp(d),$async$FF)
case 2:p=g
J.mS(p,new B.cfA(e))
v="ngmy_doc_share_blob_"+C.a.i(d.toLowerCase())+"_"+e
$.Hj.U(0,v)
$.ahZ.U(0,e)
x=3
return A.b(B.ahv(v),$async$FF)
case 3:u=g
$.fpL.U(0,v)
x=4
return A.b(A.aB(),$async$FF)
case 4:t=g
x=5
return A.b(t.U(0,v),$async$FF)
case 5:x=6
return A.b(t.U(0,v+"_manifest"),$async$FF)
case 6:x=u!=null?7:8
break
case 7:s=u.a,r=s.length,q=0
case 9:if(!(q<s.length)){x=11
break}x=12
return A.b(B.aiF(s[q]),$async$FF)
case 12:case 10:s.length===r||(0,A.H)(s),++q
x=9
break
case 11:case 8:x=13
return A.b(B.aiF(v),$async$FF)
case 13:x=14
return A.b(B.Ht(d,p),$async$FF)
case 14:return A.h(null,w)}})
return A.i($async$FF,w)},
b1R(d,e){var x=0,w=A.j(y.N),v,u,t
var $async$b1R=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.t7(d,e),$async$b1R)
case 3:t=g
if(t==null||t.length===0){v="File not found on this device."
x=1
break}u=A.af("[^\\w\\-.]+",!0,!1,!1,!1)
v=B.fqM(t,A.aE(e.b,u,"_"),e.c)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1R,w)},
Bp(d){var x=0,w=A.j(y.n),v,u,t,s,r,q
var $async$Bp=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$Bp)
case 3:s=f
r=C.a.i(d.toLowerCase())
q=A.b_(J.t(s.a,"ngmy_doc_share_index_v1_"+r))
if(q==null||q.length===0){v=A.a([],y.r)
x=1
break}try{u=C.S.aN(0,q,null)
if(!y.j.b(u)){r=A.a([],y.r)
v=r
x=1
break}r=J.b9(u,new B.fAB(),y.U)
r=A.A(r,r.$ti.k("ak.E"))
v=r
x=1
break}catch(p){r=A.a([],y.r)
v=r
x=1
break}case 1:return A.h(v,w)}})
return A.i($async$Bp,w)},
Ht(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$Ht=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aB(),$async$Ht)
case 2:v=g
u=C.a.i(d.toLowerCase())
t=J.b9(e,new B.fF2(),y.P)
t=A.A(t,t.$ti.k("ak.E"))
x=3
return A.b(v.aE("String","ngmy_doc_share_index_v1_"+u,C.S.au(t,null)),$async$Ht)
case 3:return A.h(null,w)}})
return A.i($async$Ht,w)},
bDJ(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDJ=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bp(d),$async$bDJ)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fyN(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).aGB(f))
x=4
return A.b(B.Ht(d,u),$async$bDJ)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDJ,w)},
bDK(d,e,f){var x=0,w=A.j(y.H),v,u,t,s
var $async$bDK=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Bp(d),$async$bDK)
case 3:u=h
t=J.cL(u)
s=t.bp(u,new B.fyO(e))
if(s<0){x=1
break}t.n(u,s,t.h(u,s).cP_(f))
x=4
return A.b(B.Ht(d,u),$async$bDK)
case 4:case 1:return A.h(v,w)}})
return A.i($async$bDK,w)},
adD:function adD(d){this.a=d},
fuJ:function fuJ(){},
fAy:function fAy(d,e){this.a=d
this.b=e},
fAz:function fAz(d){this.a=d},
fAA:function fAA(){},
cfA:function cfA(d){this.a=d},
byD:function byD(d,e,f,g,h,i,j,k,l){var _=this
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
fAB:function fAB(){},
fF2:function fF2(){},
fyN:function fyN(d){this.a=d},
fyO:function fyO(d){this.a=d},
a8N(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p,o
var $async$a8N=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=null
x=1
break}x=C.d.aS(d,new B.cfF())?3:4
break
case 3:x=5
return A.b(B.b1T(d,e),$async$a8N)
case 5:u=g
if(u!=null){t=u.c
B.OH(d,u.b,e,t)}v=u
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
return A.b(B.b1O(s),$async$a8N)
case 10:case 9:if(g){v=new A.Ro(1,D.Ux,"NGMYDOCSYNC1|"+s)
x=1
break}case 7:x=11
return A.b(B.WC(d,e),$async$a8N)
case 11:r=g
if(r!=null){v=r
x=1
break}x=12
return A.b(B.WH(!0,!0,d,e),$async$a8N)
case 12:q=g
if(q!=null){t=q.b
p=q.a
B.OH(d,D.Az,e,t)
v=new A.Ro(p,D.Az,t)
x=1
break}v=B.cfE(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8N,w)},
WC(d,e){var x=0,w=A.j(y.L),v,u,t,s,r,q,p
var $async$WC=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.a8P(null,d,e),$async$WC)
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
return A.b(B.b1N(p,d.length,e),$async$WC)
case 4:r=g
if(r==null){v=null
x=1
break}x=d.length===1?5:6
break
case 5:x=7
return A.b(B.cfC(e,C.d.gH(d).a,r.b),$async$WC)
case 7:case 6:q=r.a
x=8
return A.b(B.OH(d,D.Ux,e,q),$async$WC)
case 8:v=new A.Ro(d.length,D.Ux,q)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WC,w)},
WD(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q
var $async$WD=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.Z(d.c,"video/")||d.n0(D.n4)){v=!1
x=1
break}u=d.x
t=C.a.i(u==null?"":u)
x=3
return A.b(B.a8O(d,e),$async$WD)
case 3:s=g
x=t.length!==0?4:5
break
case 4:x=8
return A.b(B.cfx(s,d,e,t),$async$WD)
case 8:q=g
if(q){x=6
break}else g=q
x=7
break
case 6:x=9
return A.b(B.b1O(t),$async$WD)
case 9:case 7:v=g
x=1
break
case 5:x=10
return A.b(B.t7(e,d),$async$WD)
case 10:r=g
if(r==null||r.length===0){v=!1
x=1
break}x=11
return A.b(B.WC(A.a([d],y.r),e),$async$WD)
case 11:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WD,w)},
WF(){var x=0,w=A.j(y.H)
var $async$WF=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.hbB(),$async$WF)
case 2:x=3
return A.b(B.aTd(),$async$WF)
case 3:return A.h(null,w)}})
return A.i($async$WF,w)},
a8O(d,e){var x=0,w=A.j(y.N),v,u,t,s
var $async$a8O=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=d.w
s=C.a.i(t==null?"":t)
if(s.length!==0){v=s.toUpperCase()
x=1
break}u=B.b1Q()
x=3
return A.b(B.cfB(e,d.a,u),$async$a8O)
case 3:v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8O,w)},
OH(d,e,f,g){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n
var $async$OH=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:n=d.length
if(n===0||C.a.i(g).length===0){x=1
break}u=C.a.i(g)
t=e===D.Ux&&C.a.Z(u,"NGMYDOCSYNC1|")?C.a.i(C.a.aX(u,13)):null
s=e.a,r=t!=null,q=0
case 3:if(!(q<d.length)){x=5
break}p=d[q]
x=6
return A.b(B.a8O(p,f),$async$OH)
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
return A.b(B.cfw(o,p,u,f),$async$OH)
case 14:x=8
break
case 10:x=r&&t.length!==0?15:16
break
case 15:x=17
return A.b(B.cfx(o,p,f,t),$async$OH)
case 17:case 16:x=8
break
case 11:x=18
return A.b(B.cfv(o,u,p,f),$async$OH)
case 18:x=8
break
case 12:case 13:x=8
break
case 8:case 4:d.length===n||(0,A.H)(d),++q
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$OH,w)},
b1T(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$b1T=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cfD(e,d),$async$b1T)
case 3:if(!g){v=null
x=1
break}x=4
return A.b(B.WH(!1,!0,d,e),$async$b1T)
case 4:u=g
if(u!=null){t=u.b
v=new A.Ro(u.a,D.Az,t)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1T,w)},
cfD(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$cfD=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}s=e[t]
if(s.d<=0){v=!1
x=1
break}x=6
return A.b(B.WB(d,s,0,1),$async$cfD)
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
return A.i($async$cfD,w)},
cfE(d,e){var x=0,w=A.j(y.L),v,u,t
var $async$cfE=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length!==1){v=null
x=1
break}if(C.d.gH(d).d>2048){v=null
x=1
break}x=3
return A.b(B.a8P(null,d,e),$async$cfE)
case 3:u=g
t="NGMYDOCSYNC0|z|"+B.hsQ(u)
if(t.length>800){v=null
x=1
break}v=new A.Ro(d.length,D.e1E,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfE,w)},
arw(d,e,f){return B.hZr(d,e,f)},
hZr(d,e,a0){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$arw=A.e(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:g=C.a.i(e)
if(J.dx(g,"\ufeff"))g=J.oc(g,1)
x=B.hbG(g)?3:4
break
case 3:x=5
return A.b(B.cfy(g),$async$arw)
case 5:l=a3
if(l!=null&&l.length!==0)g=l
else{v=null
x=1
break}case 4:if(J.dx(g,"NGMYDOCSYNC4|")){s=C.a.i(J.oc(g,13))
try{k=B.FG(d,a0,s)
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
return A.b(B.b1M(q),$async$arw)
case 12:p=a3
if(p==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WE(p,a0)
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
case 11:case 7:if(J.dx(g,"NGMYDOCSYNC0|"))try{n=B.hbF(g,"NGMYDOCSYNC0")
if(n==null){v=null
x=1
break}if(d!=null)d.$2(1,1)
k=B.WE(n,a0)
v=k
x=1
break}catch(a1){m=A.ac(a1)
$.am.$1("[doc share inline qr] "+A.v(m))
v=null
x=1
break}if(J.dx(g,"N2|")){v=B.JB(C.a.i(J.oc(g,3)),d,a0)
x=1
break}if(J.dx(g,"NGMYDOCSYNC2|")){v=B.JB(C.a.i(J.oc(g,13)),d,a0)
x=1
break}i=A.af("https?://\\S+",!0,!1,!1,!1).cE(g)
if(i!=null){k=i.b[0]
k.toString
if(C.a.c9(k,"/"))h=C.a.aw(k,0,k.length-1)
else h=k
v=B.JB(h,d,a0)
x=1
break}if(J.er(g,"ngmyDocShareBundle")){if(d!=null)d.$2(1,1)
v=B.WE(g,a0)
x=1
break}v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arw,w)},
JB(d,e,f){return B.hZp(d,e,f)},
hZp(a0,a1,a2){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$JB=A.e(function(a3,a4){if(a3===1){t.push(a4)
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
return A.b(B.b1E(r),$async$JB)
case 7:p=a4
x=p==null?8:9
break
case 8:x=10
return A.b(B.b1E(A.cI(s,0,null)),$async$JB)
case 10:p=a4
case 9:if(p==null){v=null
x=1
break}o=J.t(p,"files")
if(!y.j.b(o)||J.ca(o)){v=null
x=1
break}g=J.t(p,"ownerEmail")
n=J.l(g==null?"":g)
x=11
return A.b(B.cfa(o,r,a1,n,a2),$async$JB)
case 11:m=a4
x=J.ca(m)?12:13
break
case 12:x=14
return A.b(B.cf9(q),$async$JB)
case 14:l=a4
x=l!=null&&C.a.q(l,"ngmyDocShareBundle")?15:16
break
case 15:if(a1!=null)a1.$2(1,1)
x=17
return A.b(B.WE(l,a2),$async$JB)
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
return A.i($async$JB,w)},
a8P(d,e,f){var x=0,w=A.j(y.N),v,u,t,s,r,q,p
var $async$a8P=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:p=A.a([],y.t)
u=J.aJ(e),t=y.N,s=y.z
case 3:if(!u.A()){x=4
break}r=u.gN(u)
x=5
return A.b(B.t7(f,r),$async$a8P)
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
return A.i($async$a8P,w)},
WE(d,e){return B.hZq(d,e)},
hZq(a2,a3){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$WE=A.e(function(a4,a5){if(a4===1){t.push(a5)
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
return A.b(B.Cz(i,a3,d,k,l,o),$async$WE)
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
return A.i($async$WE,w)},
OG:function OG(d,e){this.a=d
this.b=e},
cfF:function cfF(){},
a31(d){var x=A.Q(d).ax.a===C.H,w=x?D.ajv:D.ah1,v=x?D.alg:C.c,u=x?C.aQ:C.a_,t=x?C.bQ:C.ao,s=x?D.aiu:C.bo
return new A.aIC([w,s,v,u,t,x?C.fp:C.bW])},
hJQ(d,e){var x=e?C.w.j(0.72):C.ba
return A.cp(null,x,!0,null,new B.h3u(e),d,null,!0,!0,y.N)},
cfk(d,e,f,g,h,i,j,k,l){return new B.Ww(e,l,d,f,k,j,g,h,i,null)},
a_W(d,e,f,g,h,i,j){return new B.bgi(g,h,j,e,i,d,f,null)},
h3u:function h3u(d){this.a=d},
a_T:function a_T(d,e){this.c=d
this.a=e},
aBF:function aBF(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
deD:function deD(d){this.a=d},
deB:function deB(d){this.a=d},
deC:function deC(d){this.a=d},
bye:function bye(){},
Ww:function Ww(d,e,f,g,h,i,j,k,l,m){var _=this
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
aFB:function aFB(d,e){var _=this
_.d=d
_.e=!1
_.f=null
_.r=e
_.c=_.a=_.w=null},
dZz:function dZz(d){this.a=d},
dYX:function dYX(d,e){this.a=d
this.b=e},
dYY:function dYY(d,e){this.a=d
this.b=e},
dYw:function dYw(d,e,f){this.a=d
this.b=e
this.c=f},
dYv:function dYv(d){this.a=d},
dYx:function dYx(d,e){this.a=d
this.b=e},
dYC:function dYC(d,e,f){this.a=d
this.b=e
this.c=f},
dYB:function dYB(d){this.a=d},
dZn:function dZn(d,e){this.a=d
this.b=e},
dZo:function dZo(d){this.a=d},
dYU:function dYU(d,e,f){this.a=d
this.b=e
this.c=f},
dYR:function dYR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dYA:function dYA(d){this.a=d},
dZ1:function dZ1(d){this.a=d},
dZ0:function dZ0(){},
dYG:function dYG(d){this.a=d},
dZk:function dZk(d,e){this.a=d
this.b=e},
dZl:function dZl(d,e){this.a=d
this.b=e},
dZm:function dZm(d,e){this.a=d
this.b=e},
dYS:function dYS(d,e){this.a=d
this.b=e},
dYT:function dYT(d,e){this.a=d
this.b=e},
dZd:function dZd(d,e){this.a=d
this.b=e},
dZ9:function dZ9(d){this.a=d},
dZ8:function dZ8(d){this.a=d},
dZa:function dZa(){},
dZb:function dZb(){},
dZc:function dZc(d,e){this.a=d
this.b=e},
dZe:function dZe(){},
dZf:function dZf(d){this.a=d},
dZ7:function dZ7(d,e){this.a=d
this.b=e},
dZ2:function dZ2(d){this.a=d},
dZ3:function dZ3(d){this.a=d},
dZ4:function dZ4(d){this.a=d},
dZ5:function dZ5(d){this.a=d},
dZ6:function dZ6(d){this.a=d},
dYD:function dYD(){},
dYE:function dYE(d){this.a=d},
dYF:function dYF(d,e){this.a=d
this.b=e},
dYz:function dYz(d,e){this.a=d
this.b=e},
dYy:function dYy(d,e,f){this.a=d
this.b=e
this.c=f},
dYV:function dYV(d){this.a=d},
dYW:function dYW(d,e,f){this.a=d
this.b=e
this.c=f},
dYP:function dYP(d,e){this.a=d
this.b=e},
dYL:function dYL(d){this.a=d},
dYI:function dYI(d,e,f){this.a=d
this.b=e
this.c=f},
dYM:function dYM(d){this.a=d},
dYN:function dYN(d){this.a=d},
dYO:function dYO(){},
dYQ:function dYQ(d,e){this.a=d
this.b=e},
dYJ:function dYJ(d){this.a=d},
dYH:function dYH(d,e,f){this.a=d
this.b=e
this.c=f},
dYK:function dYK(){},
dZ_:function dZ_(d){this.a=d},
dYZ:function dYZ(d,e){this.a=d
this.b=e},
dZj:function dZj(d,e){this.a=d
this.b=e},
dZg:function dZg(d){this.a=d},
dZh:function dZh(d,e){this.a=d
this.b=e},
dZi:function dZi(d){this.a=d},
dZw:function dZw(d){this.a=d},
dZu:function dZu(d){this.a=d},
dZv:function dZv(d){this.a=d},
dZx:function dZx(){},
dZy:function dZy(d,e){this.a=d
this.b=e},
dZq:function dZq(d,e){this.a=d
this.b=e},
dZr:function dZr(d,e,f){this.a=d
this.b=e
this.c=f},
dZp:function dZp(d,e,f){this.a=d
this.b=e
this.c=f},
dZs:function dZs(d,e){this.a=d
this.b=e},
dZt:function dZt(d,e){this.a=d
this.b=e},
aBC:function aBC(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgh:function bgh(d,e,f){this.c=d
this.d=e
this.a=f},
dez:function dez(){},
deA:function deA(){},
adX:function adX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
deX:function deX(){},
deW:function deW(d){this.a=d},
a_V:function a_V(d,e,f){this.c=d
this.d=e
this.a=f},
aBH:function aBH(){var _=this
_.e=_.d=null
_.f=!0
_.r=null
_.w=!1
_.c=_.a=null},
deT:function deT(d){this.a=d},
deU:function deU(d,e,f){this.a=d
this.b=e
this.c=f},
deV:function deV(d,e){this.a=d
this.b=e},
deR:function deR(d,e){this.a=d
this.b=e},
deP:function deP(d){this.a=d},
deN:function deN(d){this.a=d},
deK:function deK(d){this.a=d},
deQ:function deQ(d){this.a=d},
deM:function deM(d){this.a=d},
deS:function deS(d){this.a=d},
deO:function deO(d){this.a=d},
deL:function deL(d){this.a=d},
a_S:function a_S(d,e,f){this.c=d
this.d=e
this.a=f},
aBE:function aBE(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=null
_.w=e
_.x=f
_.c=_.a=null},
dew:function dew(d){this.a=d},
dev:function dev(d,e){this.a=d
this.b=e},
dex:function dex(d){this.a=d},
deu:function deu(d,e){this.a=d
this.b=e},
dey:function dey(d){this.a=d},
det:function det(d,e){this.a=d
this.b=e},
dep:function dep(d){this.a=d},
deq:function deq(d){this.a=d},
der:function der(d,e){this.a=d
this.b=e},
des:function des(d){this.a=d},
QX:function QX(d,e,f){this.c=d
this.d=e
this.a=f},
aBK:function aBK(){var _=this
_.e=_.d=null
_.f=!0
_.c=_.a=_.r=null},
df9:function df9(d){this.a=d},
dfa:function dfa(d){this.a=d},
dfb:function dfb(d){this.a=d},
dfc:function dfc(d){this.a=d},
dfd:function dfd(d,e){this.a=d
this.b=e},
dfe:function dfe(d){this.a=d},
dfg:function dfg(d){this.a=d},
dff:function dff(d){this.a=d},
a_X:function a_X(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aBI:function aBI(d){var _=this
_.d=d
_.f=_.e=null
_.w=_.r=!1
_.x=0
_.c=_.a=null},
df5:function df5(d,e){this.a=d
this.b=e},
df6:function df6(d,e){this.a=d
this.b=e},
deY:function deY(d,e,f){this.a=d
this.b=e
this.c=f},
deZ:function deZ(d){this.a=d},
df_:function df_(){},
df4:function df4(){},
df0:function df0(d,e){this.a=d
this.b=e},
df1:function df1(d,e){this.a=d
this.b=e},
df2:function df2(d,e){this.a=d
this.b=e},
df3:function df3(d,e){this.a=d
this.b=e},
adV:function adV(d,e){this.c=d
this.a=e},
deo:function deo(d){this.a=d},
a_R:function a_R(d){this.a=d},
aBD:function aBD(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
a_Y:function a_Y(d,e){this.c=d
this.a=e},
aBJ:function aBJ(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
df8:function df8(d){this.a=d},
df7:function df7(d){this.a=d},
bgi:function bgi(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
hZs(){var x,w=$.oa(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"VT"+C.d.i5(v)},
OI(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$OI=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$OI)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_video_relay_v1",null,!1,C.bP),$async$OI)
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
return A.i($async$OI,w)},
a8Q(d){return B.hZt(d)},
hZt(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$a8Q=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8Q)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iQ("ngmy_doc_share_video_relay_v1",A.J(["relays",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d3,null),$async$a8Q)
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
return A.i($async$a8Q,w)},
WG(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$WG=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OI(),$async$WG)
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
return A.b(B.a8Q(s),$async$WG)
case 4:case 1:return A.h(v,w)}})
return A.i($async$WG,w)},
WH(d,e,f,g){var x=0,w=A.j(y.aX),v,u,t,s,r,q,p
var $async$WH=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:p=f.length===0
if(p)i=p
else{x=3
break}x=4
break
case 3:x=5
return A.b(A.cg(),$async$WH)
case 5:i=!i
case 4:if(i){v=null
x=1
break}if(d)u=A.bA(f,!0,y.U)
else{t=A.U(f).k("X<1>")
u=A.A(new A.X(f,new B.cfH(),t),t.k("K.E"))}if(u.length===0){v=null
x=1
break}s=B.hZs()
t=A.U(u).k("O<1,a7<m,aF>>")
r=A.A(new A.O(u,new B.cfI(s),t),t.k("ak.E"))
x=6
return A.b(B.OI(),$async$WH)
case 6:q=i
J.aN(q,s,A.J(["ownerEmail",C.a.i(g).toLowerCase(),"ready",!1,"uploading",!0,"files",r,"usesRemaining",8,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=7
return A.b(B.a8Q(q),$async$WH)
case 7:x=8
return A.b(B.a8R(r,u,g,s),$async$WH)
case 8:v=new A.bs6(u.length,"NGMYDOCSYNC4|"+s,s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WH,w)},
arx(d){var x=0,w=A.j(y.y),v,u,t
var $async$arx=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(B.OI(),$async$arx)
case 3:u=t.t(f,C.a.i(d))
if(!y.f.b(u)){v=!1
x=1
break}v=J.z(J.t(u,"ready"),!0)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arx,w)},
cfJ(d){var x=0,w=A.j(y.dd),v,u,t,s,r
var $async$cfJ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=J
x=3
return A.b(B.OI(),$async$cfJ)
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
return A.i($async$cfJ,w)},
a8R(d,e,f,g){return B.hZu(d,e,f,g)},
hZu(d,e,f,g){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$a8R=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
s=0
case 7:if(!(s<e.length)){x=9
break}r=e[s]
n=J.t(d[s],"storagePath")
q=J.l(n==null?"":n)
if(J.aa(q)===0){x=8
break}x=10
return A.b(B.arv("media",r,new B.cfG(s,e,g),f,q),$async$a8R)
case 10:p=i
x=!p?11:12
break
case 11:x=13
return A.b(B.WG(g,A.J(["ready",!1,"uploading",!1,"error","Upload failed for "+r.b],y.N,y.z)),$async$a8R)
case 13:x=1
break
case 12:case 8:++s
x=7
break
case 9:x=14
return A.b(B.WG(g,A.J(["ready",!0,"uploading",!1,"uploadProgress",1,"readyAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$a8R)
case 14:u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.ac(l)
$.am.$1("[doc share video cloud] upload: "+A.v(o))
x=15
return A.b(B.WG(g,A.J(["ready",!1,"uploading",!1,"error",J.l(o)],y.N,y.z)),$async$a8R)
case 15:x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a8R,w)},
FG(d,e,f){return B.hZv(d,e,f)},
hZv(b6,b7,b8){var x=0,w=A.j(y._),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$FG=A.e(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b3=C.a.i(b8)
if(b3.length===0||!C.a.Z(b3,"VT")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$FG)
case 3:if(!c0){v=null
x=1
break}g=y.H,f=0
case 4:if(!(f<7200)){x=6
break}x=7
return A.b(B.arx(b3),$async$FG)
case 7:if(c0){x=6
break}x=8
return A.b(A.bO(C.jg,null,g),$async$FG)
case 8:case 5:++f
x=4
break
case 6:x=9
return A.b(B.arx(b3),$async$FG)
case 9:if(!c0){v=null
x=1
break}x=10
return A.b(B.OI(),$async$FG)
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
l=new A.ac7(a8.a,b0,"media",a8.d,a9).O4(m)
k=A.cI(l,0,null)
x=17
return A.b(B.b1F(k,n,o,s,b7),$async$FG)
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
return A.b(new A.ac7(a2.a,a8,"media",a2.d,a6).U(0,A.a([h],a1)),$async$FG)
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
return A.b(B.a8Q(e),$async$FG)
case 32:v=p
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FG,w)},
cfH:function cfH(){},
cfI:function cfI(d){this.a=d},
cfG:function cfG(d,e,f){this.a=d
this.b=e
this.c=f},
aTd(){var x=0,w=A.j(y.H),v,u
var $async$aTd=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.i9o=null
v=y.H
u=A.ep(null,v)
x=2
return A.b(u,$async$aTd)
case 2:u=A.ep(null,v)
x=3
return A.b(u,$async$aTd)
case 3:u=$.hhd
u=u==null?null:u.bG(0)
x=4
return A.b(y.x.b(u)?u:A.ep(u,v),$async$aTd)
case 4:$.hhd=$.iiE=$.iiF=null
return A.h(null,w)}})
return A.i($async$aTd,w)},
fEB(d){var x=0,w=A.j(y.H),v,u
var $async$fEB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.CW===D.aan){x=1
break}u=new A.bn($.bF,y.d4)
d.c=new B.fEC(new A.c5(u,y.aY))
x=3
return A.b(u.hW(0,C.h3,new B.fED()),$async$fEB)
case 3:case 1:return A.h(v,w)}})
return A.i($async$fEB,w)},
iiz(d,e){var x=C.a.i(d==null?"":d)
if(x.length===0)return""
return e?B.hZc(x):x},
hhj(d){var x=0,w=A.j(y.T),v,u,t
var $async$hhj=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,13))
if(C.a.Z(u,"WR")){v=B.arz(u)
x=1
break}v=B.hbF(t,"NGMYDOCSYNC3")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hhj,w)},
hhi(d){var x=0,w=A.j(y.T),v,u,t
var $async$hhi=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=C.a.i(d)
if(!C.a.Z(t,"NGMYDOCSYNC3A|")){v=null
x=1
break}u=C.a.i(C.a.aX(t,14))
if(C.a.Z(u,"WR")){v=B.arA(u)
x=1
break}v=B.hbF(t,"NGMYDOCSYNC3A")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hhi,w)},
fZQ(d){var x=0,w=A.j(y.T),v
var $async$fZQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.arA(d),$async$fZQ)
case 3:if(f==null){v=null
x=1
break}v="NGMYDOCSYNC3A|"+d
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fZQ,w)},
bEH(d){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$bEH=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hhi(d),$async$bEH)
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
return A.i($async$bEH,w)},
frK(d,e,f,g,h){var x=0,w=A.j(y.l),v
var $async$frK=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:if(g!=null){v=B.WA(g)
x=1
break}if(d.gI(d)<=0){v=null
x=1
break}v=B.Cz(d.a85(),h,null,e,f,"Received via QR")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$frK,w)},
Hu(d,e,f){return B.il0(d,e,f)},
il0(a0,a1,a2){var x=0,w=A.j(y.d),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Hu=A.e(function(a3,a4){if(a3===1)return A.f(a4,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(B.hhj(a1),$async$Hu)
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
return A.b($.hLS().aGV(D.dKB,null),$async$Hu)
case 4:l=d.hhd=a4
f.a="file"
f.b="application/octet-stream"
k=new A.adz(A.a([],y.a))
f.c=null
j=A.a([],y.r)
f.d=0
t=new A.bn($.bF,y.b1)
l.y=new B.fFm(f,k,new B.fFn(f,a2,k,j,a0,p),a2,j,a0,p,new A.c5(t,y.ch))
x=5
return A.b(l.a9t(0,new B.YR(r,"offer")),$async$Hu)
case 5:d=l
x=7
return A.b(l.amU(0),$async$Hu)
case 7:x=6
return A.b(d.a9l(0,a4),$async$Hu)
case 6:x=8
return A.b(B.fEB(l),$async$Hu)
case 8:x=9
return A.b(l.arj(),$async$Hu)
case 9:f=a4
f=f==null?null:f.a
s=m==null
i=B.iiz(f,s)
if(i.length===0){v=null
x=1
break}f=y.N
h=C.S.au(A.J(["s",i],f,f),null)
x=!s?10:12
break
case 10:x=13
return A.b(B.arB(m,h),$async$Hu)
case 13:g="NGMYDOCSYNC3A|"+m
x=11
break
case 12:g="NGMYDOCSYNC3A|z|"+B.hsQ(h)
case 11:v=new A.brl(g,t)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Hu,w)},
fEC:function fEC(d){this.a=d},
fED:function fED(){},
fFn:function fFn(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fFm:function fFm(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fFl:function fFl(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
in3(d){switch(d){case"new":return D.eMu
case"checking":return D.eMv
case"connected":return D.eMx
case"completed":return D.eMw
case"failed":return D.eMz
case"disconnected":return D.eMA
case"closed":return D.aT2
case"count":return D.eMy}return D.aT2},
in4(d){switch(d){case"new":return D.aT3
case"gathering":return D.eMB
case"complete":return D.aan}return D.aT3},
iyb(d){switch(d){case"stable":return D.eMC
case"have-local-offer":return D.eMD
case"have-local-pranswer":return D.eMF
case"have-remote-offer":return D.eME
case"have-remote-pranswer":return D.eMG
case"closed":return D.aT9}return D.aT9},
iwl(d){switch(d){case"new":return D.aT6
case"connecting":return D.aT7
case"connected":return D.aT8
case"closed":return D.aao
case"disconnected":return D.aT5
case"failed":return D.aT4}return D.aao},
ab5:function ab5(d,e){this.a=d
this.b=e},
PG:function PG(d,e){this.a=d
this.b=e},
YQ:function YQ(d,e){this.a=d
this.b=e},
PF:function PF(d,e){this.a=d
this.b=e},
G7:function G7(d,e){this.a=d
this.b=e},
ctd:function ctd(){},
hdo(d){var x=new B.G6()
x.a=d
x.b=!0
return x},
G6:function G6(){this.b=this.a=$},
ab4:function ab4(){},
avT:function avT(){},
YR:function YR(d,e){this.a=d
this.b=e},
hbB(){var x=0,w=A.j(y.H)
var $async$hbB=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:return A.h(null,w)}})
return A.i($async$hbB,w)},
hbE(d,e,f){var x=0,w=A.j(y.T),v
var $async$hbE=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(!(C.a.Z(e.c,"video/")||e.n0(D.n4))){v=null
x=1
break}v=B.h_6(d,e,f)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hbE,w)},
hsQ(d){var x,w=F.agr.a66(C.dX.aM(d),null)
if(w.length===0){x=C.dX.aM(d)
return C.cP.gcl().aM(x)}return C.cP.gcl().aM(w)},
hZb(d){var x,w,v=C.cN.aM(d)
try{x=C.cf.cF(0,F.agq.bgs(v,!1))
return x}catch(w){x=C.cf.cF(0,v)
return x}},
hbF(d,e){var x,w,v,u,t=C.a.i(d),s=e+"|z|"
if(C.a.Z(t,s))return B.hZb(C.a.aX(t,s.length))
w=e+"|"
if(C.a.Z(t,w)){x=C.a.aX(t,w.length)
try{v=C.cf.cF(0,C.cN.aM(x))
return v}catch(u){return x}}return null},
hZc(d){var x,w,v,u,t,s=A.a([],y.s)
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
hZd(){var x,w=$.oa(),v=J.eI(10,y.N)
for(x=0;x<10;++x)v[x]="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[w.aL(32)]
return"DS"+C.d.i5(v)},
b1L(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$b1L=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_stash_v2_"+C.a.i(p),null,!1,C.bP),$async$b1L)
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
return A.i($async$b1L,w)},
cfp(d,e){return B.hZe(d,e)},
hZe(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$cfp=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=C.a.i(d)
if(J.aa(p)===0){v=!1
x=1
break}u=4
x=7
return A.b(A.iQ("ngmy_doc_share_stash_v2_"+C.a.i(p),e,!1,!1,C.d3,null),$async$cfp)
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
return A.i($async$cfp,w)},
b1O(d){var x=0,w=A.j(y.y),v,u,t
var $async$b1O=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b1L(d),$async$b1O)
case 3:t=f
if(t!=null){u=J.t(t,"payload")
u=J.l(u==null?"":u).length!==0}else u=!1
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1O,w)},
b1N(d,e,f){var x=0,w=A.j(y.cw),v,u,t,s,r
var $async$b1N=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=C.a.i(d)
r=s.length
if(r===0||r>25165824){v=null
x=1
break}u=B.hZd()
r=C.a.i(f)
t=C.dX.aM(s)
x=3
return A.b(B.cfp(u,A.J(["ownerEmail",r.toLowerCase(),"fileCount",e,"payload",C.cP.gcl().aM(t),"usesRemaining",999999,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$b1N)
case 3:if(!h){v=null
x=1
break}v=new A.a1Z("NGMYDOCSYNC1|"+u,u,999999)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1N,w)},
b1M(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$b1M=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=C.a.i(d)
if(J.aa(o)===0){v=null
x=1
break}x=3
return A.b(B.b1L(o),$async$b1M)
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
return A.i($async$b1M,w)},
cfq(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$cfq=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:q=C.a.i(d)
if(J.aa(q)===0){x=1
break}u=4
x=7
return A.b(O.bFE("ngmy_doc_share_stash_v2_"+C.a.i(q),C.d3),$async$cfq)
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
return A.i($async$cfq,w)},
b1P(d){var x=0,w=A.j(y.h),v,u,t
var $async$b1P=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=J
x=3
return A.b(A.Jx(),$async$b1P)
case 3:u=t.t(f,C.a.i(d.toLowerCase()))
if(!y.f.b(u)){v=null
x=1
break}v=A.a4(u,y.N,y.z)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b1P,w)},
ars(d){var x=0,w=A.j(y.h),v,u,t,s
var $async$ars=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$ars)
case 3:u=f
t=C.a.i(d.toLowerCase())
s=A.b_(J.t(u.a,"ngmy_doc_share_org_owner_portal_"+t))
if(s==null||s.length===0){v=null
x=1
break}v=B.b1P(s)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ars,w)},
arq(d,e){var x=0,w=A.j(y.H)
var $async$arq=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arq)
case 3:x=2
return A.b(g.aE("String","ngmy_doc_share_org_owner_portal_"+C.a.i(d.toLowerCase()),C.a.i(e)),$async$arq)
case 2:return A.h(null,w)}})
return A.i($async$arq,w)},
a8I(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$a8I=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8I)
case 3:if(!i){v=!1
x=1
break}u=C.a.i(d)
t=C.a.i(g)
if(u.length<3||t.length<4){v=!1
x=1
break}x=4
return A.b(A.Jx(),$async$a8I)
case 4:s=i
r=C.a.i(u.toLowerCase())
q=J.dm(s)
if(q.am(s,r)){v=!1
x=1
break}p=C.a.i(e)
q.n(s,r,A.J(["schoolName",p,"organizationName",p,"loginCode",u,"password",t,"ownerEmail",C.a.i(f.toLowerCase()),"active",!0,"createdAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.C))
x=5
return A.b(A.a8H(s),$async$a8I)
case 5:x=6
return A.b(B.arq(f,u),$async$a8I)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8I,w)},
a8J(d,e,f,g,h){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8J=A.e(function(i,j){if(i===1)return A.f(j,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8J)
case 3:if(!j){v=!1
x=1
break}x=4
return A.b(A.Jx(),$async$a8J)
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
return A.b(B.arq(g,q),$async$a8J)
case 8:x=6
break
case 7:s.n(u,t,p)
case 6:x=9
return A.b(A.a8H(u),$async$a8J)
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8J,w)},
a8K(d,e,f,g){var x=0,w=A.j(y.y),v,u,t,s,r,q,p,o
var $async$a8K=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8K)
case 3:if(!i){v=!1
x=1
break}o=J
x=4
return A.b(A.Jx(),$async$a8K)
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
s=B.b1I(d,J.l(s==null?"":s))
if(!s){v=!1
x=1
break}x=5
return A.b(A.aB(),$async$a8K)
case 5:r=i
s=C.a.i(f.toLowerCase())
q=C.a.i(e)
p=t.h(u,"schoolName")
t=p==null?t.h(u,"organizationName"):p
p=y.N
x=6
return A.b(r.aE("String","ngmy_doc_share_school_session_"+s,C.S.au(A.J(["loginCode",q,"schoolName",J.l(t==null?"Organization":t),"loginAt",new A.Y(Date.now(),0,!1).ac().al()],p,p),null)),$async$a8K)
case 6:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a8K,w)},
cfr(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cfr=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=C.a.i(d.toLowerCase())
if(J.aa(n)===0){v=null
x=1
break}u=4
x=7
return A.b(A.aB(),$async$cfr)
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
return A.i($async$cfr,w)},
Jy(d,e){var x=0,w=A.j(y.y),v,u,t,s,r
var $async$Jy=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cfr(d),$async$Jy)
case 3:r=g
if(r==null){v=!1
x=1
break}u=J.t(r,"loginCode")
t=J.l(u==null?"":u)
if(t.length===0){v=!1
x=1
break}x=4
return A.b(B.b1P(t),$async$Jy)
case 4:s=g
x=s==null||!J.z(J.t(s,"active"),!0)?5:6
break
case 5:x=7
return A.b(B.arr(d),$async$Jy)
case 7:v=!1
x=1
break
case 6:u=J.t(s,"ownerEmail")
u=B.b1I(e,J.l(u==null?"":u))
x=!u?8:9
break
case 8:x=10
return A.b(B.arr(d),$async$Jy)
case 10:v=!1
x=1
break
case 9:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Jy,w)},
arr(d){var x=0,w=A.j(y.H)
var $async$arr=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.aB(),$async$arr)
case 3:x=2
return A.b(f.U(0,"ngmy_doc_share_school_session_"+C.a.i(d.toLowerCase())),$async$arr)
case 2:return A.h(null,w)}})
return A.i($async$arr,w)},
b1Q(){var x,w=$.oa(),v=J.eI(6,y.N)
for(x=0;x<6;++x)v[x]="23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[w.aL(32)]
return C.d.i5(v)},
a8L(d){var x=C.a.i(d),w=A.af("[^A-Z0-9]",!0,!1,!1,!1),v=A.aE(x.toUpperCase(),w,"")
x=v.length
if(x<5||x>6)return null
return v},
hbG(d){var x,w=C.a.i(d)
if(w.length===0)return!1
if(C.a.q(w,"|")||C.a.q(w,":")||C.a.q(w,"/")||C.a.q(w,".")||C.a.q(w," "))return!1
x=A.af("^(NGMY|N2|HTTP)",!1,!1,!1,!1)
if(x.b.test(w))return!1
x=A.af("^[A-Za-z0-9]{5,6}$",!0,!1,!1,!1)
return x.b.test(w)},
cfu(d){return B.hZg(d)},
hZg(d){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$cfu=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=B.a8L(d)
if(p==null){v=null
x=1
break}u=4
x=7
return A.b(A.fr("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),null,!1,C.bP),$async$cfu)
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
return A.i($async$cfu,w)},
aru(d,e){return B.hZh(d,e)},
hZh(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o
var $async$aru=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=B.a8L(d)
if(p==null){v=!1
x=1
break}u=4
x=7
return A.b(A.iQ("ngmy_doc_share_code_v2_"+C.a.i(p).toUpperCase(),e,!1,!1,C.d3,null),$async$aru)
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
return A.i($async$aru,w)},
cfw(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfw=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8L(d)
if(u==null||C.a.i(f).length===0){x=1
break}x=3
return A.b(B.aru(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",e.a,"itemName",e.b,"lanPayload",C.a.i(f),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfw)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfw,w)},
cfv(d,e,f,g){var x=0,w=A.j(y.H),v,u
var $async$cfv=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8L(d)
if(u==null||C.a.i(e).length===0){x=1
break}x=3
return A.b(B.aru(u,A.J(["ownerEmail",C.a.i(g.toLowerCase()),"itemId",f.a,"itemName",f.b,"inlinePayload",C.a.i(e),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z)),$async$cfv)
case 3:case 1:return A.h(v,w)}})
return A.i($async$cfv,w)},
cfx(d,e,f,g){var x=0,w=A.j(y.y),v,u
var $async$cfx=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:u=B.a8L(d)
if(u==null||C.a.i(g).length===0){v=!1
x=1
break}v=B.aru(u,A.J(["ownerEmail",C.a.i(f.toLowerCase()),"itemId",e.a,"itemName",e.b,"stashToken",C.a.i(g),"updatedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cfx,w)},
cfy(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p
var $async$cfy=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(!B.hbG(d)){v=null
x=1
break}x=3
return A.b(B.cfu(d),$async$cfy)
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
return A.i($async$cfy,w)},
a8S(){var x=0,w=A.j(y.P),v,u=2,t=[],s,r,q,p,o,n
var $async$a8S=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$a8S)
case 3:if(!e){v=A.S(y.N,y.z)
x=1
break}u=5
x=8
return A.b(A.fr("ngmy_doc_share_webrtc_signal_v1",null,!1,C.bP),$async$a8S)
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
return A.i($async$a8S,w)},
ary(d){return B.hZw(d)},
hZw(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q
var $async$ary=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.cg(),$async$ary)
case 3:if(!f){x=1
break}u=5
x=8
return A.b(A.iQ("ngmy_doc_share_webrtc_signal_v1",A.J(["signals",d,"savedAt",new A.Y(Date.now(),0,!1).ac().al()],y.N,y.z),!1,!1,C.d3,null),$async$ary)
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
return A.i($async$ary,w)},
arz(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$arz=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=C.a.i(d)
if(J.aa(j)===0||!J.dx(j,"WR")){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arz)
case 3:if(!f){v=null
x=1
break}x=4
return A.b(B.a8S(),$async$arz)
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
return A.b(B.ary(s),$async$arz)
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
return A.i($async$arz,w)},
arB(d,e){var x=0,w=A.j(y.y),v,u,t,s,r,q,p
var $async$arB=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=!1
x=1
break}x=3
return A.b(A.cg(),$async$arB)
case 3:if(!g){v=!1
x=1
break}x=4
return A.b(B.a8S(),$async$arB)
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
return A.b(B.ary(u),$async$arB)
case 5:v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arB,w)},
arA(d){var x=0,w=A.j(y.T),v,u,t,s,r,q,p,o
var $async$arA=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.a.i(d)
if(p.length===0){v=null
x=1
break}x=3
return A.b(A.cg(),$async$arA)
case 3:if(!f){v=null
x=1
break}o=J
x=4
return A.b(B.a8S(),$async$arA)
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
return A.i($async$arA,w)},
aqp(d,e){var x=0,w=A.j(y.K),v,u=2,t=[],s=[],r,q,p,o,n
var $async$aqp=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.aU.aB$.x.h(0,d)
if(n==null){v=null
x=1
break}p=n.gbg()
if(!(p instanceof A.oz)){v=null
x=1
break}x=3
return A.b(p.lG(e),$async$aqp)
case 3:r=g
u=4
x=7
return A.b(r.hu(C.h6),$async$aqp)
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
return A.i($async$aqp,w)},
iu9(d,e){var x,w,v=J.eI(e,y.N)
for(x=d+".part",w=0;w<e;++w)v[w]=x+C.a.b3(C.n.v(w),5,"0")
return v},
fY0(d){return B.iub(d)},
iub(d){var x=0,w=A.j(y.T),v,u=2,t=[],s,r,q,p
var $async$fY0=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").Ue(d,3600),$async$fY0)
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
return A.i($async$fY0,w)},
E2(d,e,f,g,h,i){var x=null
return B.iu8(d,e,f,g,h,i)},
iu8(a5,a6,a7,a8,a9,b0){var x=0,w=A.j(y.l),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$E2=A.e(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a3=null
if(b0.length===0){v=null
x=1
break}r=B.hsT(a9,a8.length!==0?a8:null,a5,a6,a7)
x=3
return A.b(B.hbI(r),$async$E2)
case 3:q=0
p=0
u=5
i=b0.length,h=y.k,g=y.W,f=0
case 8:if(!(f<b0.length)){x=10
break}o=b0[f]
x=11
return A.b(B.fY0(o),$async$E2)
case 11:n=b2
x=n==null||n.length===0?12:13
break
case 12:x=14
return A.b(B.a8M(r),$async$E2)
case 14:v=null
x=1
break
case 13:e=$.bF.h(0,C.aWP)
d=e==null?null:h.a(e).$0()
if(d==null)d=new A.Ib(A.a([],g))
x=15
return A.b(d.fl(0,A.awI("GET",A.cI(n,0,null))).d5(0,C.H4),$async$E2)
case 15:m=b2
x=m.b!==200?16:17
break
case 16:x=18
return A.b(B.a8M(r),$async$E2)
case 18:v=null
x=1
break
case 17:l=m.d
if(l!=null&&l>0)p+=l
d=m.w
d=new A.Ln(d)
u=19
case 22:x=24
return A.b(d.A(),$async$E2)
case 24:if(!b2){x=23
break}k=d.gN(0)
q+=J.aa(k)
a0=a3
if(a0!=null){a1=q
a0.$2(a1,p>0?p:null)}x=25
return A.b(B.b1S(r,k),$async$E2)
case 25:x=22
break
case 23:s.push(21)
x=20
break
case 19:s=[5]
case 20:u=5
x=26
return A.b(d.a5(0),$async$E2)
case 26:x=s.pop()
break
case 21:case 9:b0.length===i||(0,A.H)(b0),++f
x=8
break
case 10:i=B.WA(r)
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
return A.b(B.a8M(r),$async$E2)
case 27:v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$E2,w)},
aSS(d){return B.iua(d)},
iua(d){var x=0,w=A.j(y.H),v,u=2,t=[],s,r,q,p
var $async$aSS=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
r=$.f4().b
r===$&&A.d()
r=r.at
r===$&&A.d()
x=7
return A.b(r.jj("media").U(0,d),$async$aSS)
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
return A.i($async$aSS,w)}},D,N,W,X,Y,Z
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
B.cte.prototype={
aGV(d,e){return this.cQy(d,e)},
cQy(d,e){var x=0,w=A.j(y.br),v,u,t,s,r,q
var $async$aGV=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:t=y.z
s=y.N
r=A.J(["mandatory",A.S(t,t),"optional",A.a([A.J(["DtlsSrtpKeyAgreement",!0],s,y.y)],y.Y)],s,y.C)
q=b.G.RTCPeerConnection
t=A.dC(r,s,t)
t.u(0,d)
u=new q(A.ky(A.cy(t)))
t=J.l(u)
v=B.i2V(C.cP.gcl().aM(new A.cX(t)),u)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aGV,w)}}
B.b6J.prototype={
bCx(d){var x=this,w=x.w
w.onclose=A.hH(new B.ct9(x))
w.onopen=A.hH(new B.cta(x))
w.onmessage=A.hH(new B.ctb(x))
w.onbufferedamountlow=A.hH(new B.ctc(x))},
gd3(d){return this.x},
ajd(d){var x=0,w=A.j(y.ab),v,u,t,s
var $async$ajd=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(typeof d=="string"){u=new B.G6()
u.a=d
u.b=!1
v=u
x=1
break}x=y.J.b(d)?3:5
break
case 3:v=B.hdo(J.eO(d))
x=1
break
x=4
break
case 5:x=y.G.b(d)?6:7
break
case 6:t=B
s=A
x=8
return A.b(A.ee(d.arrayBuffer(),y.af),$async$ajd)
case 8:v=t.hdo(s.apD(f,0,null))
x=1
break
case 7:case 4:v=B.hdo(new Uint8Array(0))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$ajd,w)}}
B.b6K.prototype={
bCy(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.hH(new B.ctf(x)))
w.addEventListener("icecandidate",A.hH(new B.ctg(x)))
w.addEventListener("iceconnectionstatechange",A.hH(new B.cth(x)))
w.onicegatheringstatechange=A.hH(new B.cti(x))
w.addEventListener("signalingstatechange",A.hH(new B.ctj(x)))
if(!$.hlo())w.addEventListener("connectionstatechange",A.hH(new B.ctk(x)))
w.addEventListener("negotiationneeded",A.hH(new B.ctl(x)))
w.addEventListener("track",A.hH(new B.ctm(x)))},
amU(d){var x=0,w=A.j(y.v),v,u=this,t,s
var $async$amU=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.b(A.ee(s.createAnswer(A.ky(A.cy(A.S(y.N,y.z)))),y.aQ),$async$amU)
case 3:t=f
v=new B.YR(t.sdp,t.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$amU,w)},
a9l(d,e){return this.brH(0,e)},
brH(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9l=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setLocalDescription({type:u,sdp:t}),y.R),$async$a9l)
case 2:return A.h(null,w)}})
return A.i($async$a9l,w)},
a9t(d,e){return this.bs1(0,e)},
bs1(d,e){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$a9t=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=v.at
s===$&&A.d()
u=e.b
u.toString
t=e.a
t.toString
x=2
return A.b(A.ee(s.setRemoteDescription({type:u,sdp:t}),y.R),$async$a9t)
case 2:return A.h(null,w)}})
return A.i($async$a9t,w)},
arj(){var x=0,w=A.j(y.c),v,u=this,t,s,r
var $async$arj=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.at
r===$&&A.d()
if(r.localDescription==null){v=null
x=1
break}r=r.localDescription
t=r==null
s=t?null:r.sdp
v=new B.YR(s,t?null:r.type)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$arj,w)},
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
B.adW.prototype={
a8(){return"_DocShareEntry."+this.b}}
B.a_U.prototype={
S(){return new B.aBG()},
gd4(){return this.c}}
B.aBG.prototype={
a1(){this.a3()
this.afL()},
afL(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afL=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1J(u.e,u.c),$async$afL)
case 2:t=e
if(v.c!=null)v.l(new B.deH(v,t))
return A.h(null,w)}})
return A.i($async$afL,w)},
RK(){var x=0,w=A.j(y.H),v,u=this,t
var $async$RK=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.arn(t.e,t.c,!1),$async$RK)
case 3:if(e){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fCF)
x=1
break}x=4
return A.b(B.a8G(u.a.c,"individual"),$async$RK)
case 4:t=u.c
if(t==null){x=1
break}x=5
return A.b(A.a8(t,!1).a7H(A.ek(new B.deE(u),!1,null,y.H)),$async$RK)
case 5:case 1:return A.h(v,w)}})
return A.i($async$RK,w)},
Kw(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Kw=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
x=3
return A.b(B.fCr(o),$async$Kw)
case 3:t=e
if(t==null||u.c==null){x=1
break}o=u.a
s=o.c
r=t.a
q=t.b
x=4
return A.b(B.a8K(o.e,r,s,q),$async$Kw)
case 4:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fzG)
x=1
break}x=5
return A.b(B.a8G(u.a.c,"member"),$async$Kw)
case 5:o=u.c
if(o==null){x=1
break}x=6
return A.b(A.a8(o,!1).a7H(A.ek(new B.deG(u),!1,null,y.H)),$async$Kw)
case 6:case 1:return A.h(v,w)}})
return A.i($async$Kw,w)},
zf(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$zf=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
o.toString
t=u.a
s=t.d
x=3
return A.b(B.a8F(t.e,o,t.f,t.r,t.w,s),$async$zf)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(B.a8G(u.a.c,"org_owner"),$async$zf)
case 4:x=5
return A.b(B.ars(u.a.c),$async$zf)
case 5:r=e
x=r==null||!J.z(J.t(r,"active"),!0)?6:7
break
case 6:o=u.c
if(o==null){x=1
break}x=8
return A.b(B.fCW(o),$async$zf)
case 8:q=e
if(q==null||u.c==null){x=1
break}o=u.a.c
t=q.a
s=q.b
x=9
return A.b(B.a8I(s,t,o,q.c),$async$zf)
case 9:p=e
o=u.c
if(o==null){x=1
break}if(!p){o.L(y.q).f.T(D.fzC)
x=1
break}x=10
return A.b(B.ars(u.a.c),$async$zf)
case 10:o=u.c
if(o==null){x=1
break}o.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c('Portal ready. Share code "'+s+'" and your member password.',null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 7:o=u.c
if(o==null){x=1
break}x=11
return A.b(A.a8(o,!1).a7H(A.ek(new B.deF(u),!1,null,y.H)),$async$zf)
case 11:case 1:return A.h(v,w)}})
return A.i($async$zf,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H,q=r?C.wA:C.uv,p=B.hbD(t.a.e),o=t.d
if(o==null)x="\u2026"
else x=o===-1||o>=999999?"Unlimited":A.v(o)+" of "+p+" free"
o=A.aH(d,C.e9,y.m).w
w=A.p(28)
v=A.a([new A.ad(0,C.I,C.ax.j(0.35),C.fP,24)],y.V)
u=y.p
v=A.r(s,A.x(A.a([A.r(s,D.fWf,C.f,s,s,new A.q(C.c.j(0.2),s,s,A.p(20),s,s,C.o),s,s,s,s,C.hx,s,s,s),C.ay,D.heD,C.Y,A.c("Photos, documents, long videos \u2014 share with My Code or QR.",s,s,s,s,s,s,A.n(s,s,C.c.j(0.92),s,s,s,s,s,s,s,s,14,s,s,s,s,1.45,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),C.f,s,s,new A.q(s,s,s,w,v,D.cbS,C.o),s,s,s,s,C.eC,s,s,s)
w=t.a.x?"Choose how to continue":"Who are you?"
w=A.a([new A.lQ(s,new B.deJ(),s),C.Q,v,C.ee,A.c(w,s,s,s,s,s,s,A.n(s,s,r?C.c:C.a_,s,s,s,s,s,s,s,s,16,s,s,C.u,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u)
if(t.a.x)C.d.u(w,A.a([C.ak,A.c("Your free personal uploads are used up. Join a team or subscribe for your organization.",s,s,s,s,s,s,A.n(s,s,r?C.aR:C.ao,s,s,s,s,s,s,s,s,13,s,s,s,s,1.4,!0,s,s,s,s,s,s,s,s),s,s,s)],u))
w.push(C.ad)
if(!t.a.x)C.d.u(w,A.a([new B.aep(C.f8,C.aFj,"Individual","Personal use \xb7 "+x+" uploads/shares",t.gcju(),s),C.ad],u))
w.push(new B.aep(C.pL,C.a5I,"Team Member","Sign in with your organization access code + password",t.gckm(),s))
w.push(C.ad)
w.push(new B.aep(C.arf,C.a7q,"Organization Owner","Subscribe for your team \xb7 create member logins",t.gcjS(),s))
return A.cc(s,q,A.bo(!0,A.cf(A.x(w,C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,new A.R(20,o.r.b+12,20,28),s,s,C.ah),!0,!1,C.af,!0,!1),s,!1,!1,s,s)}}
B.aep.prototype={
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax,q=r.RG,p=(q==null?r.k2:q).j(0.55)
r=A.p(22)
q=A.p(22)
x=t.d
w=A.M(C.d.gH(x).j(0.35),C.r,1)
v=A.p(16)
u=y.p
return A.aI(!1,C.a4,!0,s,A.aM(!1,r,!0,A.eM(A.B(A.a([A.r(s,A.W(t.c,C.c,s,s,s,30),C.f,s,s,new A.q(s,s,s,v,s,new A.ab(C.a5,C.a9,C.x,x,s,s),C.o),s,56,s,s,s,s,s,56),C.eO,A.E(A.x(A.a([A.c(t.e,s,s,s,s,s,s,C.nd,s,s,s),C.at,A.c(t.f,s,s,s,s,s,s,A.n(s,s,A.Q(d).ax.k3.j(0.65),s,s,s,s,s,s,s,s,12,s,s,s,s,1.35,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.B,s,C.e,C.j,0,C.p),1),A.W(C.zt,C.d.gH(x).j(0.7),s,s,s,16)],u),C.m,s,C.e,C.j,0,s,s),s,new A.q(p,s,w,q,s,s,C.o),s,C.bR,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,t.r,s,s,s,s,s,s,s),C.f,C.L,0,s,s,s,s,s,C.aj)}}
B.aEe.prototype={}
B.aHl.prototype={}
B.jP.prototype={
n0(d){var x=this.b,w=C.a.ov(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(d,C.a.aX(x,w+1).toLowerCase())},
gas_(){var x=this.d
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
bfV(d,e){var x=this,w=d==null?x.w:d,v=e==null?x.x:e
return new B.jP(x.a,x.b,x.c,x.d,x.e,x.f,x.r,w,v)},
cP_(d){return this.bfV(null,d)},
aGB(d){return this.bfV(d,null)}}
B.Wu.prototype={
S(){return new B.aFz(new A.cA(null,y.A))},
gd4(){return this.c}}
B.aFz.prototype={
a1(){this.a3()
this.afM()},
afM(){var x=0,w=A.j(y.H),v,u=this,t
var $async$afM=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.Cy(u.a.c),$async$afM)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dYs(u,t))
case 1:return A.h(v,w)}})
return A.i($async$afM,w)},
afN(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$afN=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.e
if(s==null){x=1
break}x=3
return A.b(A.h0(new A.fS(s)),$async$afN)
case 3:t=u.c
if(t!=null)t.L(y.q).f.T(D.fDz)
case 1:return A.h(v,w)}})
return A.i($async$afN,w)},
a0a(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a0a=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.e
if(m==null){x=1
break}u=4
x=7
return A.b(B.aqp(s.d,4),$async$a0a)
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
ajB(){var x=0,w=A.j(y.H),v,u=this,t
var $async$ajB=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.e
if(t==null){x=1
break}x=3
return A.b(A.abH("Send me documents on NGMY Doc Share using My Code: "+t+"\nOr scan my QR in Doc Share \u2192 Scan QR.",null),$async$ajB)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ajB,w)},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.Q(d).ax.a===C.H,n=o?C.wA:C.uv,m=o?C.c:C.a_,l=A.fe(p,p,p,!0,!0,n,p,1,p,p,0,!1,p,!1,m,p,p,p,!0,p,p,p,p,p,A.c("My Code",p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,p,p,p,p,C.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p,1,p,!0)
if(q.f)x=C.kI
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
w=A.r(p,A.x(A.a([t,C.Q,A.c(s,p,p,p,p,p,p,A.n(p,p,m,p,p,p,p,p,p,p,L.A6,36,p,p,C.u,p,p,!0,p,6,p,p,p,p,p,p),p,p,p),C.ak,A.c("5 numbers + 1 letter",p,p,p,p,p,p,A.n(p,p,m.j(0.5),p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),C.m,p,C.e,C.j,0,C.p),C.f,p,p,new A.q(p,p,u,v,p,new A.ab(C.a5,C.a9,C.x,w,p,p),C.o),p,p,p,p,P.anD,p,p,1/0)
v=A.p(20)
u=A.a([new A.ad(0,C.I,C.ax.j(0.2),C.e_,24)],y.V)
s=q.e
s.toString
r=A.cf(A.x(A.a([x,C.o3,w,C.lS,new A.dS(A.r(p,A.r0(p,p,!1,B.hZ7(s),p,!0,!0,220,!1,C.c),C.f,p,p,new A.q(C.c,p,p,v,u,p,C.o),p,p,p,p,C.bR,p,p,p),q.d),C.ad,A.c("Others scan this in Doc Share \u2192 Scan QR to send you a file.",p,p,p,p,p,p,A.n(p,p,m.j(0.55),p,p,p,p,p,p,p,p,12,p,p,p,p,1.4,!0,p,p,p,p,p,p,p,p),C.K,p,p),C.lS,A.B(A.a([A.E(A.eh(I.DA,p,C.WW,q.gcbH(),p),1),C.ar,A.E(A.dp(C.zW,p,C.acL,q.gcbI(),A.br(C.ax,p,p,p,p,p,p,p,p,p,p,p)),1)],r),C.m,p,C.e,C.j,0,p,p),C.Y,new A.a6(1/0,p,A.eh(N.a4x,p,D.hai,q.gczd(),p),p)],r),C.m,p,C.e,C.j,0,C.p),C.t,p,C.y,p,p,W.aoe,p,p,C.ah)
x=r}return A.cc(l,n,x,p,!1,!1,p,p)}}
B.Wy.prototype={
S(){return new B.aFC(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aFC.prototype={
a1(){var x,w
this.a3()
x=this.a.e
w=B.Jw(x==null?"":x)
if(w!=null)this.d.sb7(0,w)},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
a0b(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a0b=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=B.Jw(u.d.a.a)
if(t==null){u.l(new B.dZB(u))
x=1
break}u.l(new B.dZC(u))
s=u.a
r=s.c
x=3
return A.b(B.a8E(s.d,new B.dZD(u),t,r),$async$a0b)
case 3:q=e
if(u.c==null){x=1
break}u.l(new B.dZE(u))
if(q){s=u.c
s.toString
A.a8(s,!1).P(!0)}case 1:return A.h(v,w)}})
return A.i($async$a0b,w)},
a3G(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$a3G=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.f||J.ca(r.a.d)){x=1
break}r.l(new B.dZF(r))
u=4
q=J.eD(r.a.d)
x=7
return A.b(B.t7(r.a.c,q),$async$a3G)
case 7:p=e
if(p==null||p.length===0){if(r.c!=null)r.l(new B.dZG(r,q))
s=[1]
x=5
break}m=q.b
l=q.c.length===0?"application/octet-stream":q.c
k=q.b
j=J.aa(r.a.d)>1?"NGMY Doc Share ("+J.aa(r.a.d)+" files \u2014 sharing first)":"Shared from NGMY Doc Share"
x=8
return A.b(A.ajp(p,m,l,j,k),$async$a3G)
case 8:o=e
if(r.c!=null)r.l(new B.dZH(r,o))
s.push(6)
x=5
break
case 4:u=3
h=t.pop()
n=A.ac(h)
if(r.c!=null)r.l(new B.dZI(r,n))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dZJ(r))
x=s.pop()
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a3G,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===C.H,i=j?D.ajv:D.ah1,h=j?D.alg:C.c,g=j?C.aQ:C.a_,f=j?C.bQ:C.ao,e=j?D.aiu:C.bo
i=[i,e,h,g,f,j?C.fp:C.bW]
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
t=A.r(k,A.B(A.a([A.r(k,D.c_B,C.f,k,k,new A.q(k,k,k,A.p(16),k,new A.ab(C.aC,C.aH,C.x,A.a([i[5].j(0.85),C.ax],e),k,k),C.o),k,52,k,k,k,k,k,52),C.eO,A.E(A.x(A.a([A.c("Send to someone else",k,k,k,k,k,k,A.n(k,k,i[3],k,k,k,k,k,k,k,k,16,k,k,C.u,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.at,A.c("Enter their personal Doc Share code \u2014 not your own My Code.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],r),C.B,k,C.e,C.j,0,C.p),1)],r),C.m,k,C.e,C.j,0,k,k),C.f,k,k,new A.q(u,k,s,t,k,k,C.o),k,k,k,k,C.f7,k,k,k)
s=A.c("THEIR CODE",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
u=l.a.e
e=A.n(k,k,i[3],k,k,k,k,k,k,k,L.A6,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
q=A.a([new A.zM(A.af("[0-9A-Za-z]",!0,!1,!1,!1),!0,""),new B.blM()],y.E)
p=A.n(k,k,i[4].j(0.45),k,k,k,k,k,k,k,k,28,k,k,C.u,k,k,!0,k,6,k,k,k,k,k,k)
o=i[2]
e=A.aQ(k,C.M,u==null,k,!0,C.t,k,A.aR(),l.d,k,k,k,k,k,2,A.bC(k,k,k,C.P7,k,k,"",k,!0,new A.b7(4,A.p(18),new A.az(i[1],1,C.r,-1)),k,k,k,k,k,o,!0,k,k,k,k,new A.b7(4,A.p(18),new A.az(C.ax,1.7,C.r,-1)),k,k,k,k,k,k,k,k,p,"12345A",k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.y,!0,k,!0,k,!1,l.e,C.am,k,k,q,k,k,k,k,6,k,1,k,k,!1,"\u2022",k,k,k,new B.dZK(l),k,!1,k,k,!1,k,!0,k,C.ag,k,k,k,k,k,k,k,k,k,k,k,e,!0,C.K,k,C.na,k,k,k,k)
q=A.c("5 numbers + 1 letter",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),C.K,k,k)
p=A.c("FILES ("+w+")",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,C.F,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k)
o=i[2]
u=A.p(18)
n=A.M(i[1],C.r,1)
m=J.HY(l.a.d,4)
m=A.A(new A.O(m,new B.dZL(x,new A.aIC(i)),m.$ti.k("O<ak.E,w>")),y.c7)
if(J.aa(l.a.d)>4)m.push(new A.C(C.kR,A.c("+ "+(J.aa(l.a.d)-4)+" more",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,12,k,k,C.a7,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k))
e=A.a([t,C.bI,s,C.Q,e,C.Q,q,C.dr,p,C.Q,A.r(k,A.x(m,C.m,k,C.e,C.j,0,C.p),C.f,k,k,new A.q(o,k,n,u,k,k,C.o),k,k,k,k,C.ek,k,k,k)],r)
if(l.r!=null){u=C.ax.j(x?0.16:0.1)
t=A.p(14)
s=A.M(C.ax.j(0.28),C.r,1)
q=A.a([],r)
if(l.f)q.push(D.fy9)
else q.push(A.W(C.lj,i[5],k,k,k,16))
q.push(C.ar)
p=l.r
p.toString
q.push(A.E(A.c(p,k,k,k,k,k,k,A.n(k,k,i[3].j(0.85),k,k,k,k,k,k,k,k,13,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k),1))
C.d.u(e,A.a([C.aO,A.db(k,A.B(q,C.m,k,C.e,C.j,0,k,k),k,k,C.b4,new A.q(u,k,s,t,k,k,C.o),C.iL,k,k,k,k,C.fm,k,k,k)],r))}e=A.E(A.cf(A.x(e,C.al,k,C.e,C.j,0,C.p),C.t,k,C.y,k,k,D.bI2,k,k,C.ah),1)
u=l.f?k:l.gcze()
t=i[3]
s=i[1]
q=A.p(16)
s=A.eh(N.a4x,k,D.hbn,u,A.dq(k,k,i[2].j(0.75),k,k,k,k,k,k,t,k,k,C.cB,k,new A.bc(q,C.a1),new A.az(s,1,C.r,-1),k,k,k,k))
i=A.c("Device share sheet when available. Or send in-app with their code below.",k,k,k,k,k,k,A.n(k,k,i[4],k,k,k,k,k,k,k,k,11,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),C.K,k,k)
u=l.f?k:l.gcbJ()
t=A.br(C.ax,k,k,0,C.c,k,C.oA,k,new A.bc(A.p(16),C.a1),k,k,k)
return A.cc(g,h,new A.an(C.a0,k,C.ac,C.t,A.a([f,v,A.bo(!0,A.lB(new B.dZM(),A.x(A.a([e,new A.C(D.bHx,A.x(A.a([s,C.Q,i,C.ad,A.bS(l.f?C.vR:D.h9E,k,u,t)],r),C.al,k,C.e,C.j,0,C.p),k)],r),C.m,k,C.e,C.j,0,C.p),C.cn,C.amp,k,k,new A.bp(0,1,y.X),y.i),!0,!1,C.af,!0,!0)],r),k),k,!1,!1,k,k)}}
B.blM.prototype={
tQ(d,e){var x,w,v,u=e.a.toUpperCase(),t=new A.f5(""),s=u.length,r=0
for(;;){if(!(r<s&&r<6))break
x=u[r]
if(r<5){w=A.af("\\d",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}else{w=A.af("[A-Z]",!0,!1,!1,!1)
if(w.b.test(x))t.a+=x}++r}s=t.a
v=s.charCodeAt(0)==0?s:s
return new A.bi(v,A.hx(C.bz,v.length),C.aN)}}
B.Wv.prototype={
S(){return new B.aFA()}}
B.aFA.prototype={
a1(){var x,w,v,u=this
u.a3()
x=u.a
w=x.e
v=$.aA()
u.d!==$&&A.aV()
u.d=new A.aw(new A.bi(w,C.b7,C.aN),v)
x=x.d
u.e!==$&&A.aV()
u.e=new A.aw(new A.bi(x,C.b7,C.aN),v)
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
afO(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$afO=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.l(new B.dYt(r))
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
return A.b(B.a8J(p,m,n,o,C.a.i(l).length===0?null:l),$async$afO)
case 6:q=e
p=r.c
if(p==null){s=[1]
x=4
break}if(!q){p.L(y.q).f.T(D.fDb)
s=[1]
x=4
break}p.L(y.q).f.T(D.fBO)
p=r.c
p.toString
A.a8(p,!1).P(!0)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.dYu(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$afO,w)},
C(d){var x,w,v,u,t=this,s=null,r=A.Q(d).ax.a===C.H?C.wA:C.uv,q=A.fe(s,s,s,!0,!0,r,s,1,s,s,0,!1,s,!1,s,s,s,s,!0,s,s,s,s,s,D.h2s,s,s,s,1,s,!0),p=A.r(s,D.bzI,C.f,s,s,new A.q(s,s,s,A.p(22),s,E.IC,C.o),s,s,s,s,C.ag,s,s,s),o=t.d
o===$&&A.d()
o=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),o,s,s,s,s,s,2,D.c6E,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
x=t.e
x===$&&A.d()
x=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),x,s,s,s,s,s,2,D.c6A,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
w=t.f
w===$&&A.d()
w=A.aQ(s,C.M,!1,s,!0,C.t,s,A.aR(),w,s,s,s,s,s,2,D.c6N,C.y,!0,s,!0,s,!1,s,C.am,s,s,s,s,s,s,s,s,s,1,s,s,!0,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.ag,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.a8,s,C.as,s,s,s,s)
v=t.r?s:t.gcbK()
u=A.br(C.ax,s,s,s,s,C.iV,s,s,s,s,s,s)
return A.cc(q,r,A.cf(A.x(A.a([p,C.dr,o,C.ad,x,C.ad,w,C.o3,A.bS(t.r?C.vR:C.aZA,s,v,u)],y.p),C.al,s,C.e,C.j,0,C.p),C.t,s,C.y,s,s,C.ag,s,s,C.ah),s,!1,!1,s,s)}}
B.adD.prototype={}
B.byD.prototype={
a6n(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a6n=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.x
if(r.gI(r)<=0){x=1
break}t=u.c+"_rx_"+u.y
s=new Uint8Array(A.c8(r.a85()))
x=3
return A.b(B.SA(t,s),$async$a6n)
case 3:if(!e){$.am.$1("[doc share web recv] part write failed "+t)
x=1
break}u.w.push(t)
u.z=u.z+s.length;++u.y
case 1:return A.h(v,w)}})
return A.i($async$a6n,w)},
gd4(){return this.a}}
B.OG.prototype={
a8(){return"NgmyDocShareQrMode."+this.b}}
B.a_T.prototype={
S(){return new B.aBF(new A.aw(C.az,$.aA()),A.jJ(!0,null,!0,!0,null,null,!1))}}
B.aBF.prototype={
a1(){this.a3()
$.aU.ry$.push(new B.deD(this))},
t(){var x=this.d
x.W$=$.aA()
x.V$=0
this.e.t()
this.a4()},
cbQ(){var x,w=this.c
w.toString
x=C.a.i(this.d.a.a)
A.a8(w,!1).P(x)
return null},
C(d){var x=this,w=null,v=B.a31(d),u=x.a.c,t=u?C.BY:v.a[2],s=u?C.c:v.a[3],r=u?C.aR:v.a[4],q=u?C.wA:v.a[0],p=A.p(24),o=A.M(C.ax.j(0.35),C.r,1),n=y.V,m=A.a([new A.ad(0,C.I,C.ax.j(u?0.25:0.12),C.fP,32)],n),l=A.r(w,D.c4l,C.f,w,w,new A.q(w,w,w,A.p(18),A.a([new A.ad(0,C.I,C.ax.j(0.4),C.cH,16)],n),C.auO,C.o),w,56,w,w,w,w,w,56),k=A.c("Enter share code",w,w,w,w,w,w,A.n(w,w,s,w,w,w,w,w,w,w,w,20,w,w,C.u,w,w,!0,w,-0.3,w,w,w,w,w,w),C.K,w,w),j=A.c("Type the 5\u20136 character code shown under the sender's file.",w,w,w,w,w,w,A.n(w,w,r,w,w,w,w,w,w,w,w,13,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),C.K,w,w),i=A.n(w,w,s,w,w,w,w,w,w,w,w,28,w,w,C.F,w,w,!0,w,8,w,w,w,w,w,w),h=A.a([new A.zM(A.af("[A-Za-z0-9]",!0,!1,!1,!1),!0,""),new B.bye()],y.E),g=A.n(w,w,r.j(0.45),w,w,w,w,w,w,w,w,28,w,w,C.P,w,w,!0,w,8,w,w,w,w,w,w),f=v.a
i=A.aQ(!1,C.M,!1,w,!0,C.t,w,A.aR(),x.d,w,w,w,w,w,2,A.bC(w,w,w,C.Hl,w,w,"",w,!0,new A.b7(4,A.p(16),new A.az(f[1],1,C.r,-1)),w,w,w,w,w,q,!0,w,w,w,w,new A.b7(4,A.p(16),D.b82),w,w,w,w,w,w,w,w,g,"A3K9P2",w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.y,!0,w,!1,w,!1,x.e,C.am,w,w,h,w,w,w,w,6,w,1,w,w,!1,"\u2022",w,w,w,new B.deB(x),w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,i,!0,C.K,w,C.na,w,w,w,w)
f=f[1]
h=y.p
return A.eW(w,C.L,new A.cV(E.YG,new A.bQ(new A.q(t,w,o,p,m,w,C.o),C.bl,new A.C(C.Hu,A.x(A.a([l,C.aO,k,C.Q,j,C.ee,i,C.ee,A.B(A.a([A.E(A.ec(C.qd,new B.deC(d),A.dq(w,w,w,w,w,w,w,w,w,s,w,w,C.cB,w,new A.bc(A.p(14),C.a1),new A.az(f,1,C.r,-1),w,w,w,w)),1),C.ar,A.E(new A.bQ(new A.q(w,w,w,A.p(14),A.a([new A.ad(0,C.I,C.ax.j(0.35),C.cZ,12)],n),M.Rc,C.o),C.bl,A.aI(!1,C.a4,!0,w,A.aM(!1,A.p(14),!0,D.eFR,w,!0,w,w,w,w,w,w,w,w,w,w,w,x.gcbP(),w,w,w,w,w,w,w),C.f,C.L,0,w,w,w,w,w,C.aj),w),2)],h),C.m,w,C.e,C.j,0,w,w)],h),C.m,w,C.e,C.O,0,C.p),w),w),w),w,w,w,C.a1R,w,C.dh,w,w,w)}}
B.bye.prototype={
tQ(d,e){return e.aGD(e.a.toUpperCase())}}
B.Ww.prototype={
S(){return new B.aFB(A.a([],y.r),A.aS(y.N))},
gd4(){return this.c}}
B.aFB.prototype={
a1(){var x=this
x.a3()
x.uM()
x.w=A.dD(C.lf,new B.dZz(x))},
t(){var x=this.w
if(x!=null)x.a5(0)
B.WF()
this.a4()},
a2r(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a2r=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OF(u.a.c),$async$a2r)
case 3:t=e
if(u.c==null||t<=0){x=1
break}s=B
x=4
return A.b(B.Bp(u.a.c),$async$a2r)
case 4:u.l(new s.dYX(u,e))
u.iC("Received "+A.v(t)+" file(s) via My Code.")
case 1:return A.h(v,w)}})
return A.i($async$a2r,w)},
uM(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$uM=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.OF(u.a.c),$async$uM)
case 3:t=e
x=4
return A.b(B.Bp(u.a.c),$async$uM)
case 4:s=e
if(u.c==null){x=1
break}u.l(new B.dYY(u,s))
if(t>0)u.iC("Received "+A.v(t)+" file(s) via My Code.")
u.OQ(u.d)
B.Cy(u.a.c)
case 1:return A.h(v,w)}})
return A.i($async$uM,w)},
OQ(d){return this.bGu(d)},
bGu(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$OQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.length,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.w
x=C.a.i(q==null?"":q).length===0?6:7
break
case 6:x=8
return A.b(B.a8O(r,u.a.c),$async$OQ)
case 8:p=f
if(u.c==null){x=1
break}new B.dYw(u,r,p).$0()
u.c.eU()
case 7:if(!(C.a.Z(r.c,"video/")||r.n0(D.n4))){q=r.x
q=C.a.i(q==null?"":q).length===0}else q=!1
x=q?9:10
break
case 9:x=11
return A.b(B.WD(r,u.a.c),$async$OQ)
case 11:if(u.c==null){x=1
break}case 10:case 4:d.length===t||(0,A.H)(d),++s
x=3
break
case 5:if(u.c==null){x=1
break}o=B
x=12
return A.b(B.Bp(u.a.c),$async$OQ)
case 12:u.l(new o.dYx(u,f))
case 1:return A.h(v,w)}})
return A.i($async$OQ,w)},
Pf(d){return this.bMO(d)},
bMO(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Pf=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=d.w
r=C.a.i(s==null?"":s)
x=r.length===0?3:4
break
case 3:x=5
return A.b(B.a8O(d,u.a.c),$async$Pf)
case 5:t=f
if(u.c==null){x=1
break}u.l(new B.dYC(u,d,t))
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
uN(d,e){return this.cKh(d,e)},
cKh(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this
var $async$uN=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}r.l(new B.dZn(r,e))
u=3
x=6
return A.b(d.$0(),$async$uN)
case 6:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null){r.l(new B.dZo(r))
$.eJ.mU()}x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$uN,w)},
gaYl(){var x=this.a
return x.f||x.r||x.w},
Jl(){var x=0,w=A.j(y.y),v,u=this,t,s,r,q,p,o,n
var $async$Jl=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.a
n=o.f
if(n){v=!0
x=1
break}if(u.gaYl()){v=!0
x=1
break}n=u.c
n.toString
t=o.d
s=o.e
r=o.x
q=o.y
o=o.z
x=3
return A.b(B.cfn(s,n,r,q,o,t),$async$Jl)
case 3:p=e
x=!p&&u.c!=null?4:5
break
case 4:u.iC("Free uploads used up. Choose Team Member or Organization Owner.")
o=u.c
o.toString
x=6
return A.b(B.fQD(o,u.a.c),$async$Jl)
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
return A.b(B.E4(s,o,r,q,n,t),$async$Jl)
case 7:case 5:v=p
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Jl,w)},
a1t(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a1t=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.ars(u.a.c),$async$a1t)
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
return A.b(A.a8(t,!1).cg(A.ek(new B.dYU(u,r,q),!1,null,y.H)),$async$a1t)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a1t,w)},
a2C(d){return this.csM(d)},
csL(){return this.a2C(1)},
csM(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$a2C=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.gaYl()){x=1
break}t=0
case 3:if(!(t<d)){x=5
break}x=6
return A.b(B.arp(u.a.c),$async$a2C)
case 6:case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$a2C,w)},
adE(d,e,f){return this.c2F(d,e,f)},
c2F(d,e,f){var x=0,w=A.j(y.H),v,u=this
var $async$adE=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC(e)
x=1
break}x=3
return A.b(u.uN(new B.dYR(u,d,null,e,f),"Uploading\u2026"),$async$adE)
case 3:case 1:return A.h(v,w)}})
return A.i($async$adE,w)},
bGD(){B.hJ_(!1,new B.dYA(this))
return},
cxO(){this.l(new B.dZ1(this))},
aB5(){var x=0,w=A.j(y.H),v=this
var $async$aB5=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:v.bGD()
return A.h(null,w)}})
return A.i($async$aB5,w)},
adA(){var x=0,w=A.j(y.H),v=this
var $async$adA=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dYG(v),"Importing\u2026"),$async$adA)
case 2:return A.h(null,w)}})
return A.i($async$adA,w)},
Tz(d){return this.cJz(d)},
cJz(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$Tz=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=d.c
x=C.a.Z(t,"video/")||d.n0(D.n4)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.dZk(u,d),!1,null,y.H)),$async$Tz)
case 5:x=1
break
case 4:x=C.a.Z(t,"image/")||d.n0(D.Th)?6:7
break
case 6:t=u.c
t.toString
x=8
return A.b(A.a8(t,!1).cg(A.ek(new B.dZl(u,d),!1,null,y.H)),$async$Tz)
case 8:x=1
break
case 7:x=u.c3l(d)?9:10
break
case 9:t=u.c
t.toString
x=11
return A.b(A.a8(t,!1).cg(A.ek(new B.dZm(u,d),!1,null,y.H)),$async$Tz)
case 11:x=1
break
case 10:u.iC("Preview not available for this file type. Try Download / save.")
case 1:return A.h(v,w)}})
return A.i($async$Tz,w)},
c3l(d){var x,w
if(C.a.Z(d.c,"audio/"))return!0
x=d.b
w=C.a.ov(x,".")
if(w<0||w>=x.length-1)return!1
return C.d.q(D.cVG,C.a.aX(x,w+1).toLowerCase())},
ahl(d){return this.cjy(d)},
cjy(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$ahl=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=C.a.Z(d.c,"video/")||d.n0(D.n4)?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(A.a8(t,!1).cg(A.ek(new B.dYS(u,d),!1,null,y.H)),$async$ahl)
case 5:x=1
break
case 4:u.l(new B.dYT(u,d))
case 1:return A.h(v,w)}})
return A.i($async$ahl,w)},
SW(d){return this.cAH(d)},
cAH(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$SW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(d.length===0){u.iC("Nothing selected to share.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.r8(t,s.c,s.f),$async$SW)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dZd(u,d),"Preparing QR\u2026"),$async$SW)
case 4:case 1:return A.h(v,w)}})
return A.i($async$SW,w)},
ak0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$ak0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dZe(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dZf(q),s),s.k("K.E"))
if(r.length===0){u.iC("Add files first, then share via QR.")
x=1
break}x=3
return A.b(u.SW(r),$async$ak0)
case 3:case 1:return A.h(v,w)}})
return A.i($async$ak0,w)},
ajU(d){return this.cAf(d)},
cAf(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ajU=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a31(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZ7(t,d),r,!0,!0,!1,null,!1,!1,y.N),$async$ajU)
case 3:s=f
if(u.c==null||s==null){x=1
break}switch(s){case"view":u.Tz(d)
break
case"qr":u.SW(A.a([d],y.r))
break
case"send_my_code":u.ckb(A.a([d],y.r))
break
case"save":u.ajk(d)
break
case"delete":u.Kc(d)
break}case 1:return A.h(v,w)}})
return A.i($async$ajU,w)},
YY(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$YY=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.r
if(q.a===0){t=u.d
q=new A.O(t,new B.dYD(),A.U(t).k("O<1,m>")).fI(0)}t=u.d
s=A.U(t).k("X<1>")
r=A.A(new A.X(t,new B.dYE(q),s),s.k("K.E"))
if(r.length===0){u.iC("Nothing to export.")
x=1
break}t=u.c
t.toString
s=u.a
x=3
return A.b(G.r8(t,s.c,s.f),$async$YY)
case 3:if(!e||u.c==null){x=1
break}x=4
return A.b(u.uN(new B.dYF(u,r),"Preparing file\u2026"),$async$YY)
case 4:case 1:return A.h(v,w)}})
return A.i($async$YY,w)},
aiu(d){return this.cr2(d)},
cr2(d){var x=0,w=A.j(y.T),v,u=this,t,s,r,q
var $async$aiu=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(B.hJQ(d,!1),$async$aiu)
case 3:s=f
r=s==null
q=B.a8L(r?"":s)
if(q==null){t=C.a.i(r?"":s).length!==0
r=t}else r=!1
if(r)u.iC("Enter a valid 5\u20136 character code.")
v=q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aiu,w)},
ahr(){var x=0,w=A.j(y.H),v=this,u
var $async$ahr=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(B.fZ7(u,v.a.c),$async$ahr)
case 2:return A.h(null,w)}})
return A.i($async$ahr,w)},
bGC(){B.hJ_(!1,new B.dYz(this,null))
return},
Kv(d,e){return this.ckc(d,e)},
b3X(d){return this.Kv(null,d)},
ckb(d){return this.Kv(d,null)},
ckc(d,e){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Kv=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l={}
k=d==null?A.a([],y.r):d
l.a=k
if(k.length===0&&s.r.a!==0){p=s.d
o=A.U(p).k("X<1>")
k=A.A(new A.X(p,new B.dYV(s),o),o.k("K.E"))
l.a=k
p=k}else p=k
x=p.length===0?3:5
break
case 3:u=7
x=10
return A.b($.zL.co().apC(!0,C.a2K,!1),$async$Kv)
case 10:r=g
if(r==null||J.ca(r.a)){x=1
break}x=11
return A.b(s.uN(new B.dYW(l,s,r),"Preparing\u2026"),$async$Kv)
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
return A.b(B.bGN(p,l,e,s.a.c),$async$Kv)
case 12:m=g
if(s.c==null){x=1
break}if(m)s.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Kv,w)},
JC(d){return this.c2s(d)},
c2s(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$JC=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=C.a.i(d)
q=r.toUpperCase()
x=C.a.Z(q,"NGMYDOCRCV|")||C.a.Z(q,"NGMYDOCRCV:")?3:4
break
case 3:t=B.hZ6(d)
x=t!=null?5:7
break
case 5:x=8
return A.b(u.b3X(t),$async$JC)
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
return A.b(u.uN(new B.dYP(u,d),"Receiving video\u2026"),$async$JC)
case 11:x=1
break
case 10:x=12
return A.b(u.uN(new B.dYQ(u,d),"Receiving\u2026"),$async$JC)
case 12:case 1:return A.h(v,w)}})
return A.i($async$JC,w)},
Fw(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Fw=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=!A.HB()?3:4
break
case 3:t=u.c
t.toString
x=5
return A.b(u.aiu(t),$async$Fw)
case 5:s=e
if(s==null||s.length===0){x=1
break}x=6
return A.b(u.JC(s),$async$Fw)
case 6:x=1
break
case 4:t=u.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZ_(u),!1,null,y.N)),$async$Fw)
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
ajk(d){return this.cwj(d)},
cwj(d){var x=0,w=A.j(y.H),v=this
var $async$ajk=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(v.uN(new B.dYZ(v,d),"Saving\u2026"),$async$ajk)
case 2:return A.h(null,w)}})
return A.i($async$ajk,w)},
Kc(d){return this.bPc(d)},
bPc(d){var x=0,w=A.j(y.H),v,u=this,t,s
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
return A.b(B.cfq(t),$async$Kc)
case 6:case 5:s=d.a
x=7
return A.b(B.FF(u.a.c,s),$async$Kc)
case 7:u.r.U(0,s)
x=8
return A.b(u.uM(),$async$Kc)
case 8:case 1:return A.h(v,w)}})
return A.i($async$Kc,w)},
ak6(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ak6=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.c
r.toString
t=B.a31(r)
r=u.c
r.toString
x=3
return A.b(A.bW(C.L,null,new B.dZj(u,t),r,!0,!0,!1,null,!1,!1,y.N),$async$ak6)
case 3:s=e
if(u.c==null||s==null){x=1
break}switch(s){case"my_code":u.ahr()
break
case"import":u.adA()
break}case 1:return A.h(v,w)}})
return A.i($async$ak6,w)},
cbN(d){var x=d.c
if(C.a.Z(x,"video/")||d.n0(D.n4))return C.ra
if(C.a.Z(x,"image/")||d.n0(D.Th))return C.x7
if(C.a.q(x,"pdf"))return S.Ii
return D.arF},
C(d){var x,w,v=this,u=null,t=B.a31(d),s=t.a,r=s[0],q=s[3],p=A.aK(u,u,u,u,C.a4D,u,u,u,new B.dZu(d),u,u,u,u,u,u),o=y.p,n=A.a([],o)
if(v.a.w)n.push(A.aK(u,u,u,u,D.c0c,u,u,u,v.e?u:v.gcjT(),u,u,u,u,"Organization settings",u))
x=v.d.length
if(x!==0){w=v.e?u:v.gcxN()
n.push(A.aK(u,u,u,u,A.W(v.r.a===x?D.bVn:E.as8,u,u,u,u,u),u,u,u,w,u,u,u,u,"Select all",u))}n.push(A.aK(u,u,u,u,C.a4u,u,u,u,v.e?u:v.gcbO(),u,u,u,u,"Scan QR",u))
n.push(A.aK(u,u,u,u,C.oJ,u,u,u,v.e?u:v.gb4Y(),u,u,u,u,"Upload files",u))
n.push(A.aK(u,u,u,u,D.c1W,u,u,u,v.e?u:new B.dZv(v),u,u,u,u,"More options",u))
q=A.fe(n,u,u,!0,!0,r,u,1,u,u,0,!1,u,!1,q,u,p,u,!0,u,u,u,C.L,u,new A.lQ(u,new B.dZw(t),u),u,u,u,1,u,!0)
p=s[5]
n=y.O
p=A.ao(u,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([p.j(A.Q(d).ax.a===C.H?0.18:0.12),s[5].j(0)],n),u,u),C.a6),u,220,u,u,u,u,u,220),u),u,u,u,-60,-80,u)
n=A.ao(40,new A.du(!0,A.r(u,u,C.f,u,u,new A.q(u,u,u,u,u,new A.c_(C.A,0.5,C.x,u,0,A.a([C.ax.j(A.Q(d).ax.a===C.H?0.12:0.08),C.ax.j(0)],n),u,u),C.a6),u,180,u,u,u,u,u,180),u),u,u,-70,u,u,u)
x=A.a([],o)
if(v.f!=null)x.push(A.km(s[1].j(0.5),u,C.ax,2.5,u,u,u))
if(v.d.length!==0){s=v.r.a
s=s===0?"Share QR":"QR ("+s+")"
w=v.e
s=A.E(new B.aBC(C.jC,s,!0,t,w?u:v.gcAI(),u),1)
x.push(new A.C(C.anA,A.lB(new B.dZx(),A.B(A.a([s,C.ar,A.E(new B.aBC(C.tn,"Export",!1,t,w?u:v.gbT2(),u),1)],o),C.m,u,C.e,C.j,0,u,u),C.cn,C.iz,u,u,new A.bp(0,1,y.X),y.i),u))}s=v.d.length
if(s===0)s=new B.bgh(t,v.e?u:v.gb4Y(),u)
else s=A.kn(!0,u,u,new B.dZy(v,t),s,u,D.bG8,u,u,!1,!1)
x.push(A.E(s,1))
return A.cc(q,r,new A.an(C.a0,u,C.ac,C.t,A.a([p,n,A.x(x,C.m,u,C.e,C.j,0,C.p)],o),u),u,!1,!1,u,u)}}
B.aBC.prototype={
C(d){var x,w,v,u=this,t=null,s=A.p(16)
if(u.e){x=A.br(C.ax,t,t,0,C.c,t,C.tf,t,new A.bc(s,C.a1),t,t,t)
return A.dp(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.cl,t,t,t),u.r,x)}x=u.f.a
w=x[3]
v=x[1]
v=A.dq(t,t,x[2].j(0.7),t,t,t,t,t,t,w,t,t,C.tf,t,new A.bc(s,C.a1),new A.az(v,1,C.r,-1),t,t,t,t)
return A.eh(A.W(u.c,t,t,t,t,18),t,A.c(u.d,t,t,t,t,t,t,C.fc,t,t,t),u.r,v)}}
B.bgh.prototype={
C(d){var x=null,w=y.X,v=this.c.a,u=A.a([v[5].j(0.22),C.ax.j(0.16)],y.O),t=A.M(v[5].j(0.35),C.r,1),s=y.i
return A.at(A.lB(new B.dez(),new A.C(E.a1S,A.x(A.a([A.lB(new B.deA(),A.r(x,A.W(C.zz,v[5],x,x,x,36),C.f,x,x,new A.q(x,x,t,x,x,new A.ab(C.aC,C.aH,C.x,u,x,x),C.a6),x,88,x,x,x,x,x,88),C.ej,C.hN,x,x,new A.bp(0.86,1,w),s),C.ee,A.c("Your Doc Share is empty",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,20,x,x,C.u,x,x,!0,x,-0.2,x,x,x,x,x,x),C.K,x,x),C.Y,A.c("Add photos, videos, or documents \u2014 then share with a QR or Send to their Code.",x,x,x,x,x,x,A.n(x,x,v[4],x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),C.K,x,x),C.ee,A.dp(C.oJ,x,D.heV,this.d,A.br(C.ax,x,x,x,C.c,x,Y.a1O,x,new A.bc(A.p(16),C.a1),x,x,x))],y.p),C.m,x,C.e,C.O,0,C.p),x),C.cn,C.H7,x,x,new A.bp(0,1,w),s),x,x,x)}}
B.adX.prototype={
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
if(!o||i.n0(D.n4))p=D.dyH
else{p=C.a.Z(p,"image/")||i.n0(D.Th)
n=y.O
p=p?A.a([C.cW,C.ax],n):A.a([C.bk.j(0.85),C.ax.j(0.7)],n)}p=A.r(j,A.W(k.w,C.c,j,j,j,22),C.f,j,j,new A.q(j,j,j,q,j,new A.ab(C.aC,C.aH,C.x,p,j,j),C.o),j,48,j,j,j,j,j,48)
q=A.c(i.b,j,2,C.a2,j,j,j,A.n(j,j,x[3],j,j,j,j,j,j,j,j,14,j,j,C.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
n=A.a([i.gas_()],y.s)
m=g.length!==0
if(m)n.push("Code "+g)
if(!o||i.n0(D.n4))n.push("Tap to play")
l=i.r
if(l!=null)n.push("from "+l)
l=y.p
l=A.a([p,C.bc,A.E(A.x(A.a([q,C.at,A.c(C.d.aJ(n," \xb7 "),j,2,C.a2,j,j,j,A.n(j,j,x[4],j,j,j,j,j,j,j,j,11.5,j,j,j,j,1.25,!0,j,j,j,j,j,j,j,j),j,j,j)],l),C.B,j,C.e,C.j,0,C.p),1)],l)
if(m)l.push(A.aK(j,j,j,j,A.W(C.h5,x[4],j,j,j,17),j,j,j,k.z,j,j,j,j,"Copy QR share code",C.cy))
if(!(!o||i.n0(D.n4)))l.push(A.h9t(C.ax,!1,j,j,j,!1,j,j,new B.deW(k),j,j,new A.bc(A.p(5),C.a1),j,j,!1,u))
x=A.W(C.pM,x[4],j,j,j,j)
l.push(A.aK(j,j,j,j,x,j,j,j,k.r?j:k.Q,j,j,j,j,"Options",C.cy))
return A.lB(new B.deX(),new A.C(C.ed,A.aI(!1,C.a4,!0,j,A.aM(!1,r,!0,new A.C(C.an0,A.B(l,C.m,j,C.e,C.j,0,j,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,k.y,k.x,j,j,j,j,j,j,j),C.f,w,0,j,j,new A.bc(v,new A.az(t,s,C.r,-1)),j,j,C.aj),j),C.cn,h,new A.b8("docshare_row_"+i.a,y.aw),j,new A.bp(0,1,y.X),y.i)}}
B.a_V.prototype={
S(){return new B.aBH()},
gd4(){return this.c}}
B.aBH.prototype={
a1(){this.a3()
this.z5()},
t(){B.hZl(this.e)
this.a4()},
z5(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$z5=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p={}
o=s.a
x=7
return A.b(B.t7(o.c,o.d),$async$z5)
case 7:r=e
if(s.c==null){x=1
break}p.a=null
if(r!=null&&!C.aG.gar(r)){o=s.a.d.c
if(o.length===0)o="image/jpeg"
n=B.hZo(r,o)
p.a=n
o=n}else o=null
if(o==null)o=p.a=B.hZn(s.a.d.a)
if(r==null||r.length===0)o=o==null||o.length===0
else o=!1
if(o){s.l(new B.deT(s))
x=1
break}s.l(new B.deU(p,s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.ac(l)
if(s.c==null){x=1
break}s.l(new B.deV(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z5,w)},
a3F(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a3F=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.d
x=q==null?3:4
break
case 3:t=u.a
x=5
return A.b(B.t7(t.c,t.d),$async$a3F)
case 5:q=e
case 4:if(q==null||q.length===0){t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(D.fAc)
x=1
break}t=u.a.d
s=t.b
t=t.c
x=6
return A.b(A.ajp(q,s,t.length===0?"image/jpeg":t,null,s),$async$a3F)
case 6:r=e
t=u.c
if(t==null){x=1
break}t.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(r,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a3F,w)},
c2l(){var x,w=this,v=null,u=w.e,t=w.d
if(u!=null&&u.length!==0)x=A.kG(u,C.A,v,new B.deR(w,t),C.hm,C.dP,!0,v,v,v,v)
else if(t!=null&&!C.aG.gar(t))x=A.hb(t,C.A,v,new B.deS(w),C.hm,C.dP,!0,v,!1,v,v)
else return C.bL
return A.ws(C.af,x,!0,4,0.5,v)},
C(d){var x,w,v=this,u=null,t=B.a31(d).a,s=t[0],r=t[3],q=A.c(v.a.d.b,u,u,u,u,u,u,A.n(u,u,r,u,u,u,u,u,u,u,u,15,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),p=y.p,o=A.a([],p)
if(v.d!=null||v.e!=null)o.push(A.aK(u,u,u,u,C.DC,u,u,u,v.gb8E(),u,u,u,u,"Share / save",u))
r=A.fe(o,u,u,!0,!0,s,u,1,u,u,0,!1,u,!1,r,u,u,u,!0,u,u,u,u,u,q,u,u,u,1,u,!0)
if(v.f)t=C.FV
else{q=v.r
if(q!=null)t=new A.C(C.eC,A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),C.K,u,u),u)
else if(v.w){q=v.a.d
x=q.c.toLowerCase()
w=q.b.toLowerCase()
q=C.a.q(x,"heic")||C.a.q(x,"heif")||C.a.c9(w,".heic")||C.a.c9(w,".heif")?"This HEIC/HEIF photo cannot be previewed here. Use Share to open it in Photos or AirDrop it.":"Could not display this image in-app. Use Share to open or save it on your device."
p=new A.C(C.eC,A.x(A.a([A.c(q,u,u,u,u,u,u,A.n(u,u,t[4],u,u,u,u,u,u,u,u,u,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.K,u,u),C.aO,A.dp(C.DC,u,D.fYC,v.gb8E(),A.br(C.ax,u,u,u,u,u,u,u,u,u,u,u))],p),C.m,u,C.e,C.O,0,C.p),u)
t=p}else t=v.c2l()}return A.cc(r,s,A.at(t,u,u,u),u,!1,!1,u,u)}}
B.a_S.prototype={
S(){return new B.aBE(A.a50(),C.bB,C.bB)},
gd4(){return this.c}}
B.aBE.prototype={
a1(){var x,w,v=this
v.a3()
x=v.d
w=x.CW
new A.fw(w,A.a0(w).k("fw<1>")).iO(new B.dew(v))
x.gcY9().iO(new B.dex(v))
x=x.Q
if(x==null)x=null
else{x=x.b
x=new A.fw(x,A.a0(x).k("fw<1>"))}if(x==null)x=C.bec
x.iO(new B.dey(v))
v.z5()},
z5(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$z5=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a
x=7
return A.b(B.t7(p.c,p.d),$async$z5)
case 7:r=e
if(s.c==null){x=1
break}if(r==null||r.length===0){s.l(new B.dep(s))
x=1
break}x=8
return A.b(s.d.u2(0,new A.a5g(r,s.a.d.c)),$async$z5)
case 8:if(s.c==null){x=1
break}s.l(new B.deq(s))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
if(s.c==null){x=1
break}s.l(new B.der(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$z5,w)},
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
aWb(d){var x=d.a
return C.a.b3(C.n.v(C.n.aq(x,6e7)%60),2,"0")+":"+C.a.b3(C.n.v(C.n.aq(x,1e6)%60),2,"0")},
t(){this.d.t()
this.a4()},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a31(d),m=C.n.aq(p.x.a,1000)
m=m>0?m:1
x=n.a
w=x[0]
v=x[3]
v=A.fe(o,o,o,!0,!0,w,o,1,o,o,0,!1,o,!1,v,o,o,o,!0,o,o,o,o,o,A.c(p.a.d.b,o,o,o,o,o,o,A.n(o,o,v,o,o,o,o,o,o,o,o,15,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o,o,o,1,o,!0)
if(p.e)x=C.FV
else{u=p.r
if(u!=null)x=A.c(u,o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),C.K,o,o)
else{u=A.r(o,D.bWo,C.f,o,o,new A.q(o,o,o,A.p(24),o,M.Rc,C.o),o,88,o,o,o,o,o,88)
t=A.lA(C.ax,o,o,o,m,0,o,new B.des(p),C.n.D(C.n.aq(p.w.a,1000),0,m))
x=A.c(p.aWb(p.w)+" / "+p.aWb(p.x),o,o,o,o,o,o,A.n(o,o,x[4],o,o,o,o,o,o,o,o,o,o,o,C.a7,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
s=A.br(C.ax,o,o,o,o,D.fwE,o,o,o,o,o,o)
r=p.f
q=A.W(r?K.v6:C.fO,o,o,o,o,o)
x=A.x(A.a([u,C.lS,t,x,C.dr,A.dp(q,o,A.c(r?"Pause":"Play",o,o,o,o,o,o,o,o,o,o),p.gcbR(),s)],y.p),C.m,o,C.e,C.O,0,C.p)}}return A.cc(v,w,A.at(new A.C(C.pz,x,o),o,o,o),o,!1,!1,o,o)}}
B.QX.prototype={
S(){return new B.aBK()},
gd4(){return this.c}}
B.aBK.prototype={
a1(){this.a3()
this.QZ()},
QZ(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$QZ=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(B.hbE(o.c,o.d,new B.df9(s)),$async$QZ)
case 7:r=e
if(r==null||r.length===0){s.l(new B.dfa(s))
x=1
break}s.e=r
q=Q.ilU(r)
if(q==null){s.l(new B.dfb(s))
x=1
break}s.d=q
q.aV(0,s.gb3J())
x=8
return A.b(q.j4(0).d5(0,C.nE),$async$QZ)
case 8:if(s.c==null){x=1
break}s.l(new B.dfc(s))
x=9
return A.b(q.qH(0),$async$QZ)
case 9:q.um(!0)
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
if(s.c==null){x=1
break}s.l(new B.dfd(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$QZ,w)},
cia(){var x=this
if(x.c==null||x.d==null)return
if(x.d.a.z!=null&&x.r==null)x.l(new B.dfe(x))},
t(){var x=this,w=x.d
if(w!=null)if(!w.cx)w.Eh(0,x.gb3J())
w=x.d
if(w!=null)w.t()
B.iwC(x.e)
x.a4()},
afR(){var x=0,w=A.j(y.H),v=this,u,t
var $async$afR=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.b1R(u.c,u.d),$async$afR)
case 2:t=e
u=v.c
if(u!=null)u.L(y.q).f.T(A.b6(null,null,null,null,null,C.t,null,A.c(t,null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))
return A.h(null,w)}})
return A.i($async$afR,w)},
C(d){var x,w,v,u=this,t=null,s=B.a31(d).a,r=s[0],q=s[3],p=A.c(u.a.d.b,t,t,t,t,t,t,A.n(t,t,q,t,t,t,t,t,t,t,t,15,t,t,C.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),o=y.p
p=A.fe(A.a([A.aK(t,t,t,t,C.nU,t,t,t,u.gcbL(),t,t,t,t,"Download",t)],o),t,t,!0,!0,r,t,1,t,t,0,!1,t,!1,q,new A.ii(t,t,t,t,t,q,t,t,t),t,t,!0,t,t,t,t,t,p,t,t,t,1,t,!0)
if(u.f)s=C.FV
else{q=u.r
if(q!=null)s=new A.C(C.eC,A.c(q,t,t,t,t,t,t,A.n(t,t,s[4],t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),C.K,t,t),t)
else{s=u.d
if(s!=null&&s.a.ax){q=s.a
x=J.ajM(q)
q=q.f
w=q?0:0.85
v=A.p(50)
s=new A.h5(x,new A.an(C.A,t,C.ac,C.t,A.a([new A.AT(s,t),A.ay(t,A.xB(A.r(t,A.W(q?K.v6:C.fO,C.c,t,t,t,48),C.f,t,t,new A.q(C.ba,t,t,v,t,t,C.o),t,t,t,t,C.bR,t,t,t),C.b4,C.a4,w),C.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.dfg(u),t,t,t,t,t,t,!1,C.a3)],o),t),t)}else s=C.bL}}return A.cc(p,r,A.at(s,t,t,t),t,!1,!1,t,t)}}
B.a_X.prototype={
S(){return new B.aBI(new A.cA(null,y.A))}}
B.aBI.prototype={
gcJY(){var x,w,v=this.a
if(v.e!==D.Uy)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC3|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"WR"))return w
return null},
gcJx(){var x,w,v=this.a
if(v.e!==D.Az)return null
x=C.a.i(v.c)
if(!C.a.Z(x,"NGMYDOCSYNC4|"))return null
w=C.a.i(C.a.aX(x,13))
if(C.a.Z(w,"VT"))return w
return null},
a1(){var x,w,v=this
v.a3()
x=v.gcJY()
if(x!=null){v.S6(x)
v.e=A.dD(U.Cy,new B.df5(v,x))}w=v.gcJx()
if(w!=null){v.S5(w)
v.f=A.dD(C.fM,new B.df6(v,w))}},
t(){var x=this.e
if(x!=null)x.a5(0)
x=this.f
if(x!=null)x.a5(0)
this.a4()},
S5(d){return this.cpf(d)},
cpf(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$S5=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}x=3
return A.b(B.arx(d),$async$S5)
case 3:t=f
x=4
return A.b(B.cfJ(d),$async$S5)
case 4:s=f
if(u.c==null){x=1
break}u.l(new B.deY(u,t,s))
case 1:return A.h(v,w)}})
return A.i($async$S5,w)},
S6(d){return this.cpg(d)},
cpg(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$S6=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(u.r||u.c==null){x=1
break}x=3
return A.b(B.fZQ(d),$async$S6)
case 3:t=f
if(t==null||u.c==null){x=1
break}x=4
return A.b(B.bEH(t),$async$S6)
case 4:if(u.c==null){x=1
break}u.l(new B.deZ(u))
u.c.L(y.q).f.T(D.aWo)
case 1:return A.h(v,w)}})
return A.i($async$S6,w)},
gc7J(){switch(this.a.e.a){case 1:return"Share QR"
case 2:return"Instant restore"
case 0:return"Direct transfer"
case 3:return"Direct link"
case 4:return"Video share"}},
gcbM(){switch(this.a.e.a){case 1:return"Receiver scans once \u2014 files restore to their Doc Share library."
case 2:return"Receiver scans once \u2014 files restore instantly."
case 0:return"Keep this screen open until the other phone finishes. They scan with Doc Share \u2192 Scan QR."
case 3:return"Receiver scans this QR. Connection completes automatically when they accept."
case 4:return this.w?"Video is ready. Receiver scans with Doc Share \u2192 Scan QR.":"Uploading video to cloud\u2026 keep this screen open until ready."}},
a3o(){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$a3o=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(!A.HB()){t=u.c
if(t!=null)t.L(y.q).f.T(D.fDk)
x=1
break}t=u.c
t.toString
x=3
return A.b(A.a8(t,!1).cg(A.ek(new B.df_(),!1,null,y.N)),$async$a3o)
case 3:s=e
if(s==null||s.length===0){x=1
break}x=4
return A.b(B.bEH(s),$async$a3o)
case 4:t=u.c
if(t!=null)t.L(y.q).f.T(D.aWo)
case 1:return A.h(v,w)}})
return A.i($async$a3o,w)},
abv(d){return this.bMP(d)},
bMP(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.length===0){x=1
break}x=3
return A.b(A.h0(new A.fS(C.d.aJ(t,", "))),$async$abv)
case 3:if(d.e!=null){t=d.L(y.q).f
t.T(A.b6(null,null,null,null,null,C.t,null,A.c("Type-in code"+(u.a.f.length>1?"s":"")+" copied",null,null,null,null,null,null,null,null,null,null),null,C.Z,null,null,null,null,null,null,null,null,null,null))}case 1:return A.h(v,w)}})
return A.i($async$abv,w)},
afP(d){return this.bMy(d)},
bMy(d){var x=0,w=A.j(y.H),v=this
var $async$afP=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(A.h0(new A.fS(v.a.c)),$async$afP)
case 2:if(d.e!=null)d.L(y.q).f.T(D.fAH)
return A.h(null,w)}})
return A.i($async$afP,w)},
a3i(d){return this.cwk(d)},
cwk(d){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a3i=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(B.aqp(s.d,4),$async$a3i)
case 7:r=f
if(r==null||r.length===0){x=1
break}x=8
return A.b(A.rB(r,"ngmy_doc_share_qr.png"),$async$a3i)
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
return A.i($async$a3i,w)},
gaZA(){var x,w=this.a
if(w.e!==D.JM)return null
x=C.a.i(w.c)
if(C.a.Z(x,"N2|"))return C.a.i(C.a.aX(x,3))
if(C.a.Z(x,"http://")||C.a.Z(x,"https://"))return x
if(C.a.Z(x,"NGMYDOCSYNC2|"))return C.a.i(C.a.aX(x,13))
return null},
abs(d){return this.bMI(d)},
bMI(d){var x=0,w=A.j(y.H),v,u=this,t
var $async$abs=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:t=u.gaZA()
if(t==null){x=1
break}x=3
return A.b(A.h0(new A.fS(C.a.Z(t,"http")?t:"N2|"+t)),$async$abs)
case 3:if(d.e!=null)d.L(y.q).f.T(D.fCl)
case 1:return A.h(v,w)}})
return A.i($async$abs,w)},
afQ(){var x=0,w=A.j(y.H),v=this,u
var $async$afQ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.WF(),$async$afQ)
case 2:u=v.c
if(u!=null)A.a8(u,!1).P(null)
return A.h(null,w)}})
return A.i($async$afQ,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Keep screen open",j=B.a31(d),i=m.a,h=i.c
if(h.length>48)h=C.a.aw(h,0,44)+"\u2026"
i=i.e
i=i!==D.JM&&i!==D.Uy&&i!==D.Az
x=j.a
w=x[0]
v=x[3]
u=A.c("Share via QR",l,l,l,l,l,l,A.n(l,l,v,l,l,l,l,l,l,l,l,l,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
t=m.a.e
v=A.fe(l,l,l,!0,!0,w,l,1,!0,l,0,!1,l,!1,v,l,t===D.JM||t===D.Uy||t===D.Az?l:A.aK(l,l,l,l,C.lK,l,l,l,m.gb1J(),l,l,l,l,l,l),l,!0,l,l,l,l,l,u,l,l,l,1,l,!0)
u=x[2]
s=A.p(24)
r=A.M(C.ax.j(0.35),C.r,1)
q=m.a
p=y.p
q=A.a([C.Q,A.r0(l,m.d,!1,q.c,l,!0,!0,l,!1,C.c),C.bI,A.c(""+q.d+" file(s) \xb7 "+m.gc7J(),l,l,l,l,l,l,A.n(l,l,x[3],l,l,l,l,l,l,l,l,14,l,l,C.u,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],p)
if(m.a.e===D.JM){t=C.ax.j(0.12)
o=A.p(20)
C.d.u(q,A.a([C.Q,A.r(l,A.c(k,l,l,l,l,l,l,A.n(l,l,C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(t,l,l,o,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}q.push(C.aO)
q.push(A.c(m.gcbM(),l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,12,l,l,l,l,1.45,!0,l,l,l,l,l,l,l,l),C.K,l,l))
t=m.a.f
o=t.length
if(o!==0){t=o===1?"Type-in code: "+C.d.gH(t):"Type-in codes: "+C.d.aJ(t,", ")
C.d.u(q,A.a([C.Y,A.c(t,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.P,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c5I,D.h70,new B.df0(m,d),l)],p))}if(m.a.e===D.JM&&m.gaZA()!=null)C.d.u(q,A.a([C.Y,A.c("Code: "+h,l,l,l,l,l,l,A.n(l,l,x[4],l,l,l,l,l,l,l,l,11,l,l,C.a7,l,l,!0,l,l,l,l,l,l,l,l),C.K,l,l),A.iA(D.c2g,D.h3P,new B.df1(m,d),l)],p))
if(m.a.e===D.Az){x=(m.w?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.w?"Ready to receive":"Uploading "+C.h.a7(C.h.D(m.x*100,0,99),0)+"%"
C.d.u(q,A.a([C.Q,A.r(l,A.c(o,l,l,l,l,l,l,A.n(l,l,m.w?C.FZ:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l)],p))}if(m.a.e===D.Uy){x=(m.r?C.dZ:C.ax).j(0.12)
t=A.p(20)
o=m.r
n=o?"Connected \u2014 sending\u2026":k
C.d.u(q,A.a([C.Q,A.r(l,A.c(n,l,l,l,l,l,l,A.n(l,l,o?C.FZ:C.ax,l,l,l,l,l,l,l,l,12,l,l,C.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.f,l,l,new A.q(x,l,l,t,l,l,C.o),l,l,l,l,C.mf,l,l,l),C.ad,A.dp(D.bYS,l,D.h9Y,m.gcwI(),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l))],p))}return A.pT(i,A.cc(v,w,new A.C(C.ag,A.x(A.a([A.E(A.r(l,A.x(q,C.m,l,C.bb,C.j,0,C.p),C.f,l,l,new A.q(u,l,r,s,l,l,C.o),l,l,l,l,C.ag,l,l,1/0),1),C.ad,A.B(A.a([A.E(A.eh(I.DA,l,C.WW,new B.df2(m,d),l),1),C.ar,A.E(A.dp(C.zW,l,C.acL,new B.df3(m,d),A.br(C.ax,l,l,l,l,l,l,l,l,l,l,l)),1)],p),C.m,l,C.e,C.j,0,l,l),C.Q,new A.a6(1/0,l,A.bS(T.Ff,l,m.gb1J(),A.br(C.bk,l,l,l,l,C.iV,l,l,l,l,l,l)),l)],p),C.m,l,C.e,C.j,0,C.p),l),l,!1,!1,l,l),new B.df4(),y.C)}}
B.adV.prototype={
C(d){var x=null,w=A.c('Sender taps "Scan receiver answer QR" and points at this code.',x,x,x,x,x,x,A.n(x,x,C.c.j(0.7),x,x,x,x,x,x,x,x,12,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),C.K,x,x),v=A.p(16),u=y.p
v=A.cf(A.x(A.a([w,C.aO,A.r(x,A.r0(x,x,!1,this.c,x,!0,!0,x,!1,C.c),C.f,x,x,new A.q(C.c,x,x,v,x,x,C.o),x,x,x,x,C.bH,x,x,x)],u),C.m,x,C.e,C.O,0,C.p),C.t,x,C.y,x,x,x,x,x,C.ah)
return A.es(A.a([A.bS(C.Bc,x,new B.deo(d),x)],u),x,x,C.no,v,x,x,x,x,D.fXC,x)}}
B.a_R.prototype={
S(){return new B.aBD(A.Cl(C.Cr,C.pf,C.xs))}}
B.aBD.prototype={
t(){this.d.t()
this.a4()},
azB(d){var x,w,v,u,t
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
return A.cc(A.fe(x,x,x,!0,!0,C.w,x,1,x,x,x,!1,x,!1,C.c,x,x,x,!0,x,x,x,x,x,D.h4k,x,x,x,1,x,!0),C.w,A.Ck(this.d,C.c1,this.gazA()),x,!1,!1,x,x)}}
B.a_Y.prototype={
S(){return new B.aBJ(A.Cl(C.Cr,C.pf,C.xs))},
gd4(){return this.c}}
B.aBJ.prototype={
c3n(d){var x=C.a.i(d)
if(x.length===0)return!1
return C.a.Z(x,"NGMYDOCSYNC")||C.a.Z(x,"N2|")||C.a.Z(x,"http://")||C.a.q(x,"ngmyDocShareBundle")},
ahS(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$ahS=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.N1("text/plain"),$async$ahS)
case 3:r=e
if(r==null)t=null
else{s=C.a.i(r.a)
t=s}if(t==null)t=""
if(t.length===0){s=u.c
if(s!=null)s.L(y.q).f.T(D.fDf)
x=1
break}s=u.c
if(s!=null)A.a8(s,!1).P(t)
case 1:return A.h(v,w)}})
return A.i($async$ahS,w)},
aci(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$aci=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.c
p.toString
x=3
return A.b(B.hJQ(p,!0),$async$aci)
case 3:t=e
p=t==null
s=B.a8L(p?"":t)
if(s==null){r=u.c
if(r!=null){q=C.a.i(p?"":t).length!==0
p=q}else p=!1
if(p)r.L(y.q).f.T(D.fzN)
x=1
break}p=u.c
if(p!=null)A.a8(p,!1).P(s)
case 1:return A.h(v,w)}})
return A.i($async$aci,w)},
t(){this.d.t()
this.a4()},
azB(d){var x,w,v,u,t,s=this
if(s.e)return
for(x=d.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.H)(x),++v){u=x[v].z
t=u==null?null:C.a.i(u)
if(t==null)t=""
if(!s.c3n(t))continue
s.e=!0
x=s.c
x.toString
A.a8(x,!1).P(t)
return}},
C(d){var x,w=this,v=null,u=A.aK(v,v,v,v,F.at6,v,v,v,w.gbSw(),v,v,v,v,"Enter QR share code",v),t=A.aK(v,v,v,v,F.a4A,v,v,v,w.gcmL(),v,v,v,v,"Paste Wi\u2011Fi link",v),s=y.p
t=A.fe(A.a([u,t,A.aK(v,v,v,v,A.W(w.f?C.r3:R.Qj,v,v,v,v,v),v,v,v,new B.df8(w),v,v,v,v,v,v)],s),v,v,!0,!0,C.w,v,1,v,v,v,!1,v,!1,C.c,v,v,v,!0,v,v,v,v,v,D.haT,v,v,v,1,v,!0)
u=A.Ck(w.d,C.c1,w.gazA())
x=A.p(20)
return A.cc(t,C.w,new A.an(C.a0,v,C.ac,C.t,A.a([u,A.at(A.r(v,v,C.f,v,v,new A.q(v,v,A.M(C.bk,C.r,4),x,v,v,C.o),v,300,v,v,v,v,v,300),v,v,v),D.eM9],s),v),v,!1,!1,v,v)}}
B.bgi.prototype={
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
return A.aI(!1,C.a4,!0,r,A.aM(!1,w,!0,new A.C(C.a1Y,A.B(A.a([u,C.bc,A.E(A.x(t,C.B,r,C.e,C.j,0,C.p),1),A.W(C.eT,s.f.a[4],r,r,r,22)],v),C.m,r,C.e,C.j,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s.r,r,r,r,r,r,r,r),C.f,C.L,0,r,r,r,r,r,C.aj)}}
B.ab5.prototype={
a8(){return"RTCDataChannelState."+this.b}}
B.PG.prototype={
a8(){return"RTCSignalingState."+this.b}}
B.YQ.prototype={
a8(){return"RTCIceGatheringState."+this.b}}
B.PF.prototype={
a8(){return"RTCPeerConnectionState."+this.b}}
B.G7.prototype={
a8(){return"RTCIceConnectionState."+this.b}}
B.ctd.prototype={}
B.G6.prototype={}
B.ab4.prototype={}
B.avT.prototype={}
B.YR.prototype={}
var z=a.updateTypes(["ax<~>()","P(jP)","m(jP)","Ww(a_)","~()","a_U(a_)","G(G,jP)","QX(a_)","~(lJ)","cu(G6)","ax<jP?>(@)","Wu(a_)","Wy(a_)","C(jP)","jP(@)","a7<m,@>(jP)","a_T(a_)","Wv(a_)","a_V(a_)","a_S(a_)","a_X(a_)","adV(a_)","ag<jP>()","a_Y(a_)","adX(a_,G)","a_R(a_)","a7<m,aF>(jP)","cu(YQ)","cu(ab4)","ax<cu>(G6)"])
B.ct9.prototype={
$1(d){var x=this.a
x.x=D.aT1
x.y.K(0,D.aT1)},
$S:74}
B.cta.prototype={
$1(d){var x=this.a
x.x=D.aT0
x.y.K(0,D.aT0)},
$S:74}
B.ctb.prototype={
$1(d){var x=this.a
x.ajd(A.a3L(d.data)).bD(new B.ct8(x),y.b)},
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
if(x!=null)x.$1(B.i2U(d.channel))},
$S:16}
B.ctg.prototype={
$1(d){},
$S:16}
B.cth.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.in3(w.iceConnectionState)
x.cx=w
if($.hlo())switch(w.a){case 0:x.cy=D.aT6
break
case 1:x.cy=D.aT7
break
case 3:x.cy=D.aT8
break
case 5:x.cy=D.aT4
break
case 6:x.cy=D.aT5
break
case 7:x.cy=D.aao
break
default:break}},
$S:109}
B.cti.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
w=B.in4(w.iceGatheringState)
x.CW=w
x=x.c
if(x!=null)x.$1(w)},
$S:109}
B.ctj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.iyb(w.signalingState)},
$S:109}
B.ctk.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.iwl(w.connectionState)},
$S:109}
B.ctl.prototype={
$1(d){},
$S:109}
B.ctm.prototype={
$1(d){},
$S:16}
B.fxL.prototype={
$1(d){var x=y.F.a(new A.qH([],[]).oj(d.target.result,!1)),w=C.wJ.q(x.objectStoreNames,"blobs")
if(!w)C.wG.GV(x,"blobs")},
$S:174}
B.fYW.prototype={
$1(d){var x=this.a
if(x.a)return
x.a=!0
C.xj.fv(this.b)
$.eJ.mU()
this.c.$1(d)},
$S:448}
B.fYY.prototype={
$1(d){return this.a.$1(B.icl(this.b,this.c))},
$S:26}
B.fYX.prototype={
$1(d){return this.a.$1(A.a([],y.w))},
$S:26}
B.fYV.prototype={
$0(){return this.a.$1(A.a([],y.w))},
$S:0}
B.fZa.prototype={
$1(d){var x=this
return B.hxK(x.c,x.a,!1,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fZb.prototype={
$1(d){var x=this
return B.hxK(x.c,x.a,!0,x.d,x.e,x.f,x.b)},
$S:z+5}
B.fAk.prototype={
$1(d){var x=this
return B.cfk(x.c,x.a,x.d,x.r,x.w,x.x,x.f,x.e,x.b)},
$S:z+3}
B.deH.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.deE.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfk(x.e,w,!1,x.f,x.r,x.w,!1,!1,v)},
$S:z+3}
B.deG.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfk(x.e,w,!1,x.f,x.r,x.w,!1,!0,v)},
$S:z+3}
B.deF.prototype={
$1(d){var x=this.a.a,w=x.c,v=x.d
return B.cfk(x.e,w,!1,x.f,x.r,x.w,!0,!1,v)},
$S:z+3}
B.deJ.prototype={
$4(d,e,f,g){var x=null
return A.k8(A.B(A.a([A.aK(x,x,x,x,D.bXu,x,x,x,new B.deI(d),x,x,x,x,x,x),A.E(A.FV(D.T_,!0,x,!1,C.a3M,x,x,g,e,"Upload \xb7 share \xb7 sync","Doc Share",x),1)],y.p),C.m,x,C.e,C.j,0,x,x),D.T_,x,g,C.aoA,0,e,f)},
$C:"$4",
$R:4,
$S:413}
B.deI.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fCu.prototype={
$1(d){var x,w,v=null,u=A.aH(d,C.f2,y.m).w,t=this.a,s=t?C.BY:C.c,r=A.p(28),q=A.r(v,D.bA0,C.f,v,v,D.b9y,v,v,v,v,D.aoi,v,v,1/0),p=this.b,o=t?C.c.j(0.06):C.aQ
o=A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),p,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,o,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"From your manager or admin",v,v,v,v,v,v,v,v,"Access code",!0,!0,!1,v,D.c0N,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v)
x=this.c
t=t?C.c.j(0.06):C.aQ
w=y.p
return new A.C(new A.R(0,0,0,u.f.d),A.r(v,A.x(A.a([q,new A.C(C.CN,A.x(A.a([o,C.ad,A.aQ(v,C.M,!1,v,!0,C.t,v,A.aR(),x,v,v,v,v,v,2,A.bC(v,new A.b7(4,A.p(16),C.a1),v,v,v,v,v,v,!0,v,v,v,v,v,v,t,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,"Password",!0,!0,!1,v,C.atl,v,v,v,v,v,v,v,v,v,v,v,v),C.y,!0,v,!0,v,!1,v,C.am,v,v,v,v,v,v,v,v,v,1,v,v,!0,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ag,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.a8,v,C.as,v,v,v,v),C.bI,A.B(A.a([A.E(A.ec(C.dF,new B.fCs(d),v),1),C.ar,A.E(A.bS(D.h2Q,v,new B.fCt(p,x,d),A.br(C.b5,v,v,v,v,v,v,v,v,v,v,v)),2)],w),C.m,v,C.e,C.j,0,v,v)],w),C.m,v,C.e,C.j,0,C.p),v)],w),C.m,v,C.e,C.O,0,C.p),C.f,v,v,new A.q(s,v,v,r,v,v,C.o),v,v,v,C.He,v,v,v,v),v)},
$S:68}
B.fCs.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.fCt.prototype={
$0(){var x,w=this,v=C.a.i(w.a.a.a)
if(v.length<3||C.a.i(w.b.a.a).length<4){w.c.L(y.q).f.T(D.fAY)
return}x=w.b.a.a
A.a8(w.c,!1).P(new B.aEe(v,x))},
$S:0}
B.fCY.prototype={
$1(d){var x=this,w=null,v=A.aH(d,C.f2,y.m).w,u=x.a,t=u?C.BY:C.c,s=A.p(28),r=x.b,q=x.c,p=x.d,o=y.p
return new A.C(new A.R(0,0,0,v.f.d),A.r(w,A.x(A.a([A.r(w,D.bzS,C.f,w,w,D.bb_,w,w,w,w,D.aoi,w,w,1/0),new A.C(C.CN,A.x(A.a([A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),r,w,w,w,w,w,2,B.hh1(u,"Organization name",C.HQ,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),q,w,w,w,w,w,2,B.hh1(u,"Access code",C.mi,"e.g. acme-team"),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.Y,A.aQ(w,C.M,!1,w,!0,C.t,w,A.aR(),p,w,w,w,w,w,2,B.hh1(u,"Member password",C.Dz,w),C.y,!0,w,!0,w,!1,w,C.am,w,w,w,w,w,w,w,w,w,1,w,w,!0,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ag,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.a8,w,C.as,w,w,w,w),C.bI,A.bS(D.hb_,w,new B.fCX(r,q,p,d),A.br(C.ax,w,w,w,w,C.iV,w,w,w,w,w,w))],o),C.m,w,C.e,C.j,0,C.p),w)],o),C.m,w,C.e,C.O,0,C.p),C.f,w,w,new A.q(t,w,w,s,w,w,C.o),w,w,w,C.He,w,w,w,w),w)},
$S:68}
B.fCX.prototype={
$0(){var x,w,v=this,u=C.a.i(v.a.a.a)
if(u.length===0||C.a.i(v.b.a.a).length<3||C.a.i(v.c.a.a).length<4){v.d.L(y.q).f.T(D.fB2)
return}x=C.a.i(v.b.a.a)
w=C.a.i(v.c.a.a)
A.a8(v.d,!1).P(new B.aHl(u,x,w))},
$S:0}
B.cfb.prototype={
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
return A.b(B.Cz(l,s.c,k,q,r,"Received via QR"),$async$$1)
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
B.cfh.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfi.prototype={
$1(d){return d.d>1048576},
$S:z+1}
B.cfj.prototype={
$1(d){return d.b},
$S:z+2}
B.cfd.prototype={
$2(d,e){return d+e.d},
$S:z+6}
B.cfe.prototype={
$1(d){return d.b},
$S:z+2}
B.cfc.prototype={
$1(d){return A.a4(y.f.a(d),y.N,y.z)},
$S:15}
B.cff.prototype={
$1(d){var x=J.t(d,"status")
return!J.z(x==null?"":x,"done")},
$S:4}
B.cfg.prototype={
$1(d){var x=J.t(d,"status")
return J.z(x==null?"":x,"done")},
$S:4}
B.fZ8.prototype={
$1(d){return new B.Wu(this.a,null)},
$S:z+11}
B.fZ9.prototype={
$1(d){return new B.Wy(this.a,this.b,this.c,null)},
$S:z+12}
B.dYs.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
B.dZB.prototype={
$0(){return this.a.r="Enter their code \u2014 5 numbers then 1 letter (example: 48291K)."},
$S:0}
B.dZC.prototype={
$0(){var x=this.a
x.f=!0
x.r="Sending\u2026"},
$S:0}
B.dZD.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dZA(x,d))},
$S:2}
B.dZA.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dZE.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dZF.prototype={
$0(){var x=this.a
x.f=!0
x.r="Opening device share\u2026"},
$S:0}
B.dZG.prototype={
$0(){return this.a.r="Could not read "+this.b.b+". Try re-uploading."},
$S:0}
B.dZH.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dZI.prototype={
$0(){return this.a.r="Could not open share sheet: "+A.v(this.b)},
$S:0}
B.dZJ.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dZM.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:91}
B.dZK.prototype={
$1(d){var x=this.a
return x.f?null:x.a0b()},
$S:2}
B.dZL.prototype={
$1(d){var x,w,v=null,u=A.p(11),t=C.ax.j(this.a?0.22:0.12),s=d.c
if(C.a.Z(s,"image/")||d.n0(D.Th))s=C.x7
else s=C.a.Z(s,"video/")||d.n0(D.n4)?C.ra:D.arF
x=this.b.a
w=y.p
return new A.C(C.jY,A.B(A.a([A.r(v,A.W(s,C.ax,v,v,v,18),C.f,v,v,new A.q(t,v,v,u,v,v,C.o),v,36,v,v,v,v,v,36),C.ar,A.E(A.x(A.a([A.c(d.b,v,v,C.a2,v,v,v,A.n(v,v,x[3],v,v,v,v,v,v,v,v,13,v,v,C.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.c(d.gas_(),v,v,v,v,v,v,A.n(v,v,x[4],v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),C.B,v,C.e,C.j,0,C.p),1)],w),C.m,v,C.e,C.j,0,v,v),v)},
$S:z+13}
B.dYt.prototype={
$0(){return this.a.r=!0},
$S:0}
B.dYu.prototype={
$0(){return this.a.r=!1},
$S:0}
B.cfl.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:94}
B.cfm.prototype={
$2(d,e){return new A.bt(J.l(d),J.l(e),y.M)},
$S:94}
B.h_8.prototype={
$2(d,e){return e===this.a},
$S:263}
B.fuJ.prototype={
$1(d){return J.l(d)},
$S:14}
B.fAy.prototype={
$1(d){var x=this.b
B.ia7(C.HG.ga8_(this.a)).bD(x.gCN(x),y.H)},
$S:131}
B.fAz.prototype={
$1(d){return this.a.dc(0,null)},
$S:131}
B.fAA.prototype={
$0(){return null},
$S:11}
B.cfA.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fAB.prototype={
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
B.fF2.prototype={
$1(d){return d.aj()},
$S:z+15}
B.fyN.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.fyO.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.cfF.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n4)},
$S:z+1}
B.h3u.prototype={
$1(d){return new B.a_T(this.a,null)},
$S:z+16}
B.deD.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.fW()},
$S:7}
B.deB.prototype={
$1(d){var x=this.a,w=x.c
w.toString
x=C.a.i(x.d.a.a)
A.a8(w,!1).P(x)
return null},
$S:2}
B.deC.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZz.prototype={
$1(d){var x=this.a
if(!x.e&&x.c!=null)x.a2r()},
$S:12}
B.dYX.prototype={
$0(){var x=J.bHS(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYY.prototype={
$0(){var x=J.bHS(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYw.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dYv(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGB(this.c)}},
$S:0}
B.dYv.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dYx.prototype={
$0(){var x=J.bHS(this.b)
x=A.A(x,x.$ti.k("ak.E"))
return this.a.d=x},
$S:0}
B.dYC.prototype={
$0(){var x=this.a,w=C.d.bp(x.d,new B.dYB(this.b))
if(w>=0){x=x.d
x[w]=x[w].aGB(this.c)}},
$S:0}
B.dYB.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZn.prototype={
$0(){var x=this.a
x.e=!0
x.f=this.b},
$S:0}
B.dZo.prototype={
$0(){var x=this.a
x.e=!1
x.f=null},
$S:0}
B.dYU.prototype={
$1(d){return new B.Wv(this.a.a.c,this.b,this.c,null)},
$S:z+17}
B.dYR.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.a
x=3
return A.b(r.Jl(),$async$$0)
case 3:if(!e){x=1
break}x=4
return A.b(B.Wz(r.a.c,u.b,u.c),$async$$0)
case 4:t=e
x=5
return A.b(r.uM(),$async$$0)
case 5:s=J.a2(t)
x=s.gck(t)?6:7
break
case 6:x=8
return A.b(r.a2C(s.gI(t)),$async$$0)
case 8:case 7:r.iC(s.gar(t)?u.d:u.e+" "+s.gI(t)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYA.prototype={
$1(d){this.a.adE(d,"No files selected.","Added")},
$S:448}
B.dZ1.prototype={
$0(){var x=this.a,w=x.r,v=w.a
x=x.d
if(v===x.length)w.a6(0)
else w.u(0,new A.O(x,new B.dZ0(),A.U(x).k("O<1,m>")))},
$S:0}
B.dZ0.prototype={
$1(d){return d.a},
$S:z+2}
B.dYG.prototype={
$0(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
u=4
x=7
return A.b($.zL.co().d_8(C.a2K,!0),$async$$0)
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
return A.b(B.arw(null,m,o.a.c),$async$$0)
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
B.dZk.prototype={
$1(d){return new B.QX(this.a.a.c,this.b,null)},
$S:z+7}
B.dZl.prototype={
$1(d){return new B.a_V(this.a.a.c,this.b,null)},
$S:z+18}
B.dZm.prototype={
$1(d){return new B.a_S(this.a.a.c,this.b,null)},
$S:z+19}
B.dYS.prototype={
$1(d){return new B.QX(this.a.a.c,this.b,null)},
$S:z+7}
B.dYT.prototype={
$0(){var x=this.a.r,w=this.b.a
if(x.q(0,w))x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZd.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.a
x=3
return A.b(p.Jl(),$async$$0)
case 3:if(!e){x=1
break}t=u.b
x=4
return A.b(B.a8N(t,p.a.c),$async$$0)
case 4:s=e
if(p.c==null){x=1
break}if(s==null){p.iC("Could not create share QR. Check your connection and try again.")
x=1
break}x=5
return A.b(p.csL(),$async$$0)
case 5:x=6
return A.b(p.uM(),$async$$0)
case 6:r=A.U(t).k("O<1,m>")
r=new A.O(new A.O(t,new B.dZ9(p),r),new B.dZa(),r.k("O<ak.E,m>")).c_(0,new B.dZb())
q=A.A(r,r.$ti.k("K.E"))
t=p.c
t.toString
x=7
return A.b(A.a8(t,!1).cg(A.ek(new B.dZc(s,q),!0,null,y.H)),$async$$0)
case 7:p=p.a
x=8
return A.b(G.r7(p.c,p.f),$async$$0)
case 8:x=9
return A.b(B.WF(),$async$$0)
case 9:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZ9.prototype={
$1(d){var x=this.a,w=C.d.bp(x.d,new B.dZ8(d))
x=w>=0?x.d[w].w:d.w
return x==null?"":x},
$S:z+2}
B.dZ8.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dZa.prototype={
$1(d){return C.a.i(d).toUpperCase()},
$S:13}
B.dZb.prototype={
$1(d){return d.length!==0},
$S:3}
B.dZc.prototype={
$1(d){var x=this.a
return new B.a_X(x.c,x.a,x.b,this.b,null)},
$S:z+20}
B.dZe.prototype={
$1(d){return d.a},
$S:z+2}
B.dZf.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dZ7.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a,s=t[2],r=C.ax.j(0.35),q=A.at(A.r(v,v,C.f,v,v,new A.q(t[4].j(0.35),v,v,A.p(99),v,v,C.o),v,4,v,C.lG,v,v,v,40),v,v,v),p=this.b,o=A.c(p.b,v,2,C.a2,v,v,v,A.n(v,v,t[3],v,v,v,v,v,v,v,v,15,v,v,C.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
t=A.c(p.gas_(),v,v,v,v,v,v,A.n(v,v,t[4],v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=!C.a.Z(p.c,"video/")
w=!x||p.n0(D.n4)?C.tp:C.nS
p=!x||p.n0(D.n4)?"Play video":"View"
return new A.bQ(new A.q(s,v,new A.bD(new A.az(r,1,C.r,-1),C.a1,C.a1,C.a1),C.lx,v,v,C.o),C.bl,A.bo(!0,new A.C(C.CK,A.x(A.a([q,o,t,C.ay,B.a_W(!1,u,!1,w,p,new B.dZ2(d),v),B.a_W(!1,u,!1,C.jC,"Share via QR",new B.dZ3(d),"Letters/numbers QR code"),B.a_W(!1,u,!1,D.a3R,"Send to their Code",new B.dZ4(d),"Enter someone else's personal code"),B.a_W(!1,u,!1,C.hz,"Download / save",new B.dZ5(d),v),C.ak,B.a_W(!1,u,!0,C.ey,"Delete",new B.dZ6(d),v)],y.p),C.al,v,C.e,C.O,0,C.p),v),!0,!1,C.af,!0,!0),v)},
$S:726}
B.dZ2.prototype={
$0(){A.a8(this.a,!1).P("view")
return null},
$S:0}
B.dZ3.prototype={
$0(){A.a8(this.a,!1).P("qr")
return null},
$S:0}
B.dZ4.prototype={
$0(){A.a8(this.a,!1).P("send_my_code")
return null},
$S:0}
B.dZ5.prototype={
$0(){A.a8(this.a,!1).P("save")
return null},
$S:0}
B.dZ6.prototype={
$0(){A.a8(this.a,!1).P("delete")
return null},
$S:0}
B.dYD.prototype={
$1(d){return d.a},
$S:z+2}
B.dYE.prototype={
$1(d){return this.a.q(0,d.a)},
$S:z+1}
B.dYF.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
r=A
x=3
return A.b(B.a8P(null,v.b,u.a.c),$async$$0)
case 3:x=2
return A.b(r.M0(e,"ngmy_doc_share_"+Date.now()+".ngmydoc",!1),$async$$0)
case 2:t=e
s=u.a
x=4
return A.b(G.r7(s.c,s.f),$async$$0)
case 4:u.iC(t)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYz.prototype={
$1(d){var x=this.a
x.uN(new B.dYy(x,d,this.b),"Preparing\u2026")},
$S:448}
B.dYy.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
if(q.length===0){u.a.iC("No files selected.")
x=1
break}t=u.a
x=3
return A.b(B.Wz(t.a.c,q,null),$async$$0)
case 3:s=e
if(J.ca(s)){t.iC("Could not read selected file(s). Try again.")
x=1
break}q=t.c
if(q==null){x=1
break}x=4
return A.b(B.bGN(q,s,u.c,t.a.c),$async$$0)
case 4:r=e
if(t.c==null){x=1
break}if(r)t.iC("Document sent to their Doc Share.")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYV.prototype={
$1(d){return this.a.r.q(0,d.a)},
$S:z+1}
B.dYW.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=J.aJ(v.c.a),r=v.b,q=v.a
case 2:if(!s.A()){x=3
break}u=s.gN(s)
x=4
return A.b(B.hbH(r.a.c,u,null),$async$$0)
case 4:t=e
if(t!=null)C.d.K(q.a,t)
x=2
break
case 3:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYP.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
x=3
return A.b(B.Hu(new B.dYL(s),u.b,s.a.c),$async$$0)
case 3:r=e
q=s.c
p=q!=null
if(!p||r==null){s.iC("Could not connect. Keep sender screen open and try again.")
x=1
break}x=!C.a.q(r.a,"|WR")?4:6
break
case 4:x=7
return A.b(A.cp(null,null,!1,null,new B.dYM(r),q,null,!0,!0,y.H),$async$$0)
case 7:x=5
break
case 6:if(p)s.l(new B.dYN(s))
case 5:x=8
return A.b(r.b.hW(0,C.H4,new B.dYO()),$async$$0)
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
B.dYL.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dYI(x,d,e))},
$S:207}
B.dYI.prototype={
$0(){return this.a.f="Receiving video "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dYM.prototype={
$1(d){return new B.adV(this.a.a,null)},
$S:z+21}
B.dYN.prototype={
$0(){return this.a.f="Receiving video\u2026 keep both screens open"},
$S:0}
B.dYO.prototype={
$0(){return A.a([],y.r)},
$S:z+22}
B.dYQ.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
x=B.Jw(o)!=null?3:4
break
case 3:x=5
return A.b(B.a8D(o),$async$$0)
case 5:t=e
x=t!=null&&t!==C.a.i(u.a.a.c).toLowerCase()?6:7
break
case 6:x=8
return A.b(u.a.b3X(B.Jw(o)),$async$$0)
case 8:x=1
break
case 7:case 4:s=u.a
x=9
return A.b(B.arw(new B.dYJ(s),o,s.a.c),$async$$0)
case 9:r=e
if(r==null||J.ca(r)){if(B.hbG(o))q="Invalid code or file no longer shared. Ask sender to re-upload the file."
else q=C.a.Z(o,"N2|")||C.a.q(o,"http://")?"File did not arrive. Same Wi\u2011Fi or hotspot, keep sender screen open, then try again.":"Could not restore files. Ask sender to upload again, then scan or paste the new QR code."
s.iC(q)
x=1
break}x=10
return A.b(s.uM(),$async$$0)
case 10:o=J.cL(r)
p=o.f5(r,new B.dYK()).gI(0)
s.iC(p>0?"Received "+p+" video(s).":"Restored "+o.gI(r)+" file(s).")
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.dYJ.prototype={
$2(d,e){var x=this.a
if(x.c!=null)x.l(new B.dYH(x,d,e))},
$S:207}
B.dYH.prototype={
$0(){return this.a.f="Receiving "+this.b+" of "+this.c+"\u2026"},
$S:0}
B.dYK.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n4)},
$S:z+1}
B.dZ_.prototype={
$1(d){return new B.a_Y(this.a.a.c,null)},
$S:z+23}
B.dYZ.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u
x=2
return A.b(B.b1R(u.a.c,v.b),$async$$0)
case 2:t.iC(e)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.dZj.prototype={
$1(d){var x=null,w=this.b,v=w.a
return new A.bQ(new A.q(v[2],x,new A.bD(new A.az(C.ax.j(0.35),1,C.r,-1),C.a1,C.a1,C.a1),C.lx,x,x,C.o),C.bl,A.bo(!0,new A.C(C.CK,A.x(A.a([A.at(A.r(x,x,C.f,x,x,new A.q(v[4].j(0.35),x,x,A.p(99),x,x,C.o),x,4,x,C.lG,x,x,x,40),x,x,x),A.c("Doc Share options",x,x,x,x,x,x,A.n(x,x,v[3],x,x,x,x,x,x,x,x,16,x,x,C.u,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.ay,B.a_W(!0,w,!1,C.mi,"My Code",new B.dZg(d),"Your personal code & QR \u2014 others send docs to you"),B.a_W(!1,w,!1,D.a3R,"Send to their Code",new B.dZh(this.a,d),"Enter someone else's 5-digit code + letter"),B.a_W(!1,w,!1,V.zP,"Import backup",new B.dZi(d),".ngmydoc file from another device")],y.p),C.al,x,C.e,C.O,0,C.p),x),!0,!1,C.af,!0,!0),x)},
$S:726}
B.dZg.prototype={
$0(){A.a8(this.a,!1).P("my_code")
return null},
$S:0}
B.dZh.prototype={
$0(){A.a8(this.b,!1).P(null)
this.a.bGC()},
$S:0}
B.dZi.prototype={
$0(){A.a8(this.a,!1).P("import")
return null},
$S:0}
B.dZw.prototype={
$4(d,e,f,g){var x=null
return A.B(A.a([A.JG(D.T_,x,C.a3M,g,e,32),C.ar,A.c("Doc Share",x,x,x,x,x,x,A.n(x,x,this.a.a[3],x,x,x,x,x,x,x,x,x,x,x,C.u,x,x,!0,x,x,x,x,x,A.a([new A.d0(C.d.gH(D.T_).j(0.4+e*0.2),C.J,10)],y.u),x,x),x,x,x)],y.p),C.m,x,C.e,C.j,0,x,x)},
$C:"$4",
$R:4,
$S:703}
B.dZu.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.dZv.prototype={
$0(){this.a.ak6()
return null},
$S:0}
B.dZx.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*10)),e)},
$S:91}
B.dZy.prototype={
$2(d,e){var x=this.a,w=x.d[e],v=x.r.q(0,w.a)
return new B.adX(e,w,v,this.b,x.e,x.cbN(w),new B.dZq(x,w),new B.dZr(x,v,w),new B.dZs(x,w),new B.dZt(x,w),null)},
$S:z+24}
B.dZq.prototype={
$0(){this.a.ahl(this.b)
return null},
$S:0}
B.dZr.prototype={
$0(){var x=this.a
return x.l(new B.dZp(x,this.b,this.c))},
$S:0}
B.dZp.prototype={
$0(){var x=this.a.r,w=this.c.a
if(this.b)x.U(0,w)
else x.K(0,w)},
$S:0}
B.dZs.prototype={
$0(){this.a.Pf(this.b)
return null},
$S:0}
B.dZt.prototype={
$0(){this.a.ajU(this.b)
return null},
$S:0}
B.dez.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*18)),e)},
$S:91}
B.deA.prototype={
$3(d,e,f){return A.e0(C.A,f,e,null,null)},
$S:108}
B.deX.prototype={
$3(d,e,f){return A.d1(A.dT(f,new A.k(0,(1-e)*14)),e)},
$S:91}
B.deW.prototype={
$1(d){return this.a.y.$0()},
$S:84}
B.deT.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image. Re-upload it with + and try again."},
$S:0}
B.deU.prototype={
$0(){var x=this.b
x.d=this.c
x.e=this.a.a
x.w=x.f=!1
x.r=null},
$S:0}
B.deV.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load image: "+A.v(this.b)},
$S:0}
B.deR.prototype={
$3(d,e,f){var x=null,w=this.b
if(w!=null&&!C.aG.gar(w))return A.hb(w,C.A,x,new B.deP(this.a),C.hm,C.dP,!0,x,!1,x,x)
$.aU.ry$.push(new B.deQ(this.a))
return C.bL},
$S:141}
B.deP.prototype={
$3(d,e,f){$.aU.ry$.push(new B.deN(this.a))
return C.bL},
$S:183}
B.deN.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.deK(x))},
$S:7}
B.deK.prototype={
$0(){return this.a.w=!0},
$S:0}
B.deQ.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.deM(x))},
$S:7}
B.deM.prototype={
$0(){return this.a.w=!0},
$S:0}
B.deS.prototype={
$3(d,e,f){$.aU.ry$.push(new B.deO(this.a))
return C.bL},
$S:183}
B.deO.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.l(new B.deL(x))},
$S:7}
B.deL.prototype={
$0(){return this.a.w=!0},
$S:0}
B.dew.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.dev(x,d))},
$S:1763}
B.dev.prototype={
$0(){return this.a.f=this.b===C.Kt},
$S:0}
B.dex.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.deu(x,d))},
$S:7}
B.deu.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.dey.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.det(x,d))},
$S:7}
B.det.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dep.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not load audio."},
$S:0}
B.deq.prototype={
$0(){return this.a.e=!1},
$S:0}
B.der.prototype={
$0(){var x=this.a
x.e=!1
x.r="Could not play audio: "+A.v(this.b)},
$S:0}
B.des.prototype={
$1(d){return this.a.d.Oa(0,A.dF(0,0,0,C.h.R(d),0,0))},
$S:6}
B.df9.prototype={
$0(){var x=this.a.a
return B.t7(x.c,x.d)},
$S:1764}
B.dfa.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not load video."},
$S:0}
B.dfb.prototype={
$0(){var x=this.a
x.f=!1
x.r="Video playback not supported on this device."},
$S:0}
B.dfc.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dfd.prototype={
$0(){var x=this.a
x.f=!1
x.r="Could not play video: "+A.v(this.b)},
$S:0}
B.dfe.prototype={
$0(){return this.a.r="Video playback error."},
$S:0}
B.dfg.prototype={
$0(){var x=this.a
x.l(new B.dff(x))},
$S:0}
B.dff.prototype={
$0(){var x=this.a.d
if(x.a.f)x.ht(0)
else x.qH(0)},
$S:0}
B.df5.prototype={
$1(d){return this.a.S6(this.b)},
$S:12}
B.df6.prototype={
$1(d){return this.a.S5(this.b)},
$S:12}
B.deY.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=this.c
if(x==null)v=v?1:w.x
else v=x
w.x=v},
$S:0}
B.deZ.prototype={
$0(){return this.a.r=!0},
$S:0}
B.df_.prototype={
$1(d){return D.hMU},
$S:z+25}
B.df4.prototype={
$2(d,e){if(d)B.WF()},
$S:136}
B.df0.prototype={
$0(){return this.a.abv(this.b)},
$S:0}
B.df1.prototype={
$0(){return this.a.abs(this.b)},
$S:0}
B.df2.prototype={
$0(){return this.a.afP(this.b)},
$S:0}
B.df3.prototype={
$0(){return this.a.a3i(this.b)},
$S:0}
B.deo.prototype={
$0(){A.a8(this.a,!1).P(null)
return null},
$S:0}
B.df8.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(u.d.qK(),$async$$0)
case 2:u.l(new B.df7(u))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.df7.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
B.cfH.prototype={
$1(d){return C.a.Z(d.c,"video/")||d.n0(D.n4)},
$S:z+1}
B.cfI.prototype={
$1(d){var x=d.b,w=A.af("[^\\w\\-.]+",!0,!1,!1,!1),v=C.a.i(A.aE(x,w,"_"))
w=v.length===0?"file.bin":v
return A.J(["id",d.a,"name",x,"mime",d.c,"sizeBytes",d.d,"storagePath","doc-share-relay/"+this.a+"/"+w],y.N,y.C)},
$S:z+26}
B.cfG.prototype={
$2(d,e){return this.bnu(d,e)},
bnu(d,e){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(e<=0){x=1
break}r=u.b.length
t=u.a/r
s=d/e/r
x=3
return A.b(B.WG(u.c,A.J(["uploadProgress",C.h.D(t+s,0,0.99)],y.N,y.z)),$async$$2)
case 3:case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:1765}
B.fEC.prototype={
$1(d){if(d===D.aan&&(this.a.a.a&30)===0)this.a.hc(0)},
$S:z+27}
B.fED.prototype={
$0(){},
$S:11}
B.fFn.prototype={
bp3(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:r=v.a
q=r.c
x=q!=null?2:3
break
case 2:u=r.a
t=v.c
x=4
return A.b(B.frK(t,r.b,u,q,v.b),$async$$2)
case 4:s=g
r.c=null
t.a6(0)
if(s!=null){v.d.push(s)
v.e.$2(++r.d,v.f)}case 3:r.a=d
r.b=e
r.c=B.hsT(v.b,null,e,d,"NGMY Transfer")
return A.h(null,w)}})
return A.i($async$$2,w)},
$2(d,e){return this.bp3(d,e)},
$S:1766}
B.fFm.prototype={
$1(d){var x=this
d.b=new B.fFl(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w)},
$S:z+28}
B.fFl.prototype={
$1(d){return this.bp2(d)},
bp2(d){var x=0,w=A.j(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
return A.b(B.b1S(n,m),$async$$1)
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
return A.b(B.frK(l,n.b,m,n.c,s.d),$async$$1)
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
return A.b(B.a8M(m),$async$$1)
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
x(v=B.aBG.prototype,"gcju","RK",0)
x(v,"gckm","Kw",0)
x(v,"gcjS","zf",0)
x(v=B.aFz.prototype,"gcbH","afN",0)
x(v,"gcbI","a0a",0)
x(v,"gczd","ajB",0)
x(v=B.aFC.prototype,"gcbJ","a0b",0)
x(v,"gcze","a3G",0)
x(B.aFA.prototype,"gcbK","afO",0)
x(B.aBF.prototype,"gcbP","cbQ",4)
x(v=B.aFB.prototype,"gcjT","a1t",0)
x(v,"gcxN","cxO",4)
x(v,"gb4Y","aB5",0)
x(v,"gcAI","ak0",0)
x(v,"gbT2","YY",0)
x(v,"gcbO","Fw",0)
x(B.aBH.prototype,"gb8E","a3F",0)
x(B.aBE.prototype,"gcbR","a0c",0)
x(v=B.aBK.prototype,"gb3J","cia",4)
x(v,"gcbL","afR",0)
x(v=B.aBI.prototype,"gcwI","a3o",0)
x(v,"gb1J","afQ",0)
w(B.aBD.prototype,"gazA","azB",8)
x(v=B.aBJ.prototype,"gcmL","ahS",0)
x(v,"gbSw","aci",0)
w(v,"gazA","azB",8)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aF,[B.ctd,B.ab4,B.avT,B.aEe,B.aHl,B.jP,B.adD,B.byD,B.G6,B.YR])
w(B.cte,B.ctd)
w(B.b6J,B.ab4)
x(A.hi,[B.ct9,B.cta,B.ctb,B.ct8,B.ctc,B.ctf,B.ctg,B.cth,B.cti,B.ctj,B.ctk,B.ctl,B.ctm,B.fxL,B.fYW,B.fYY,B.fYX,B.fZa,B.fZb,B.fAk,B.deE,B.deG,B.deF,B.deJ,B.fCu,B.fCY,B.cfb,B.cfi,B.cfj,B.cfe,B.cfc,B.cff,B.cfg,B.fZ8,B.fZ9,B.dZD,B.dZM,B.dZK,B.dZL,B.fuJ,B.fAy,B.fAz,B.cfA,B.fAB,B.fF2,B.fyN,B.fyO,B.cfF,B.h3u,B.deD,B.deB,B.dZz,B.dYv,B.dYB,B.dYU,B.dYA,B.dZ0,B.dZk,B.dZl,B.dZm,B.dYS,B.dZ9,B.dZ8,B.dZa,B.dZb,B.dZc,B.dZe,B.dZf,B.dZ7,B.dYD,B.dYE,B.dYz,B.dYV,B.dYM,B.dYK,B.dZ_,B.dZj,B.dZw,B.dZx,B.dez,B.deA,B.deX,B.deW,B.deR,B.deP,B.deN,B.deQ,B.deS,B.deO,B.dew,B.dex,B.dey,B.des,B.df5,B.df6,B.df_,B.cfH,B.cfI,B.fEC,B.fFm,B.fFl])
w(B.b6K,B.avT)
x(A.iI,[B.fYV,B.deH,B.deI,B.fCs,B.fCt,B.fCX,B.dYs,B.dZB,B.dZC,B.dZA,B.dZE,B.dZF,B.dZG,B.dZH,B.dZI,B.dZJ,B.dYt,B.dYu,B.fAA,B.deC,B.dYX,B.dYY,B.dYw,B.dYx,B.dYC,B.dZn,B.dZo,B.dYR,B.dZ1,B.dYG,B.dYT,B.dZd,B.dZ2,B.dZ3,B.dZ4,B.dZ5,B.dZ6,B.dYF,B.dYy,B.dYW,B.dYP,B.dYI,B.dYN,B.dYO,B.dYQ,B.dYH,B.dYZ,B.dZg,B.dZh,B.dZi,B.dZu,B.dZv,B.dZq,B.dZr,B.dZp,B.dZs,B.dZt,B.deT,B.deU,B.deV,B.deK,B.deM,B.deL,B.dev,B.deu,B.det,B.dep,B.deq,B.der,B.df9,B.dfa,B.dfb,B.dfc,B.dfd,B.dfe,B.dfg,B.dff,B.deY,B.deZ,B.df0,B.df1,B.df2,B.df3,B.deo,B.df8,B.df7,B.fED])
x(A.lY,[B.adW,B.OG,B.ab5,B.PG,B.YQ,B.PF,B.G7])
x(A.ah,[B.a_U,B.Wu,B.Wy,B.Wv,B.a_T,B.Ww,B.a_V,B.a_S,B.QX,B.a_X,B.a_R,B.a_Y])
x(A.ai,[B.aBG,B.aFz,B.aFC,B.aFA,B.aBF,B.aFB,B.aBH,B.aBE,B.aBK,B.aBI,B.aBD,B.aBJ])
x(A.av,[B.aep,B.aBC,B.bgh,B.adX,B.adV,B.bgi])
x(A.jf,[B.cfh,B.cfd,B.cfl,B.cfm,B.h_8,B.dYL,B.dYJ,B.dZy,B.df4,B.cfG,B.fFn])
x(A.kv,[B.blM,B.bye])})()
A.j9(b.typeUniverse,JSON.parse('{"b6J":{"ab4":[]},"b6K":{"avT":[]},"a_U":{"ah":[],"w":[]},"aBG":{"ai":["a_U"]},"aep":{"av":[],"w":[]},"Wu":{"ah":[],"w":[]},"Wy":{"ah":[],"w":[]},"aFz":{"ai":["Wu"]},"aFC":{"ai":["Wy"]},"blM":{"kv":[]},"Wv":{"ah":[],"w":[]},"aFA":{"ai":["Wv"]},"a_T":{"ah":[],"w":[]},"Ww":{"ah":[],"w":[]},"adX":{"av":[],"w":[]},"a_V":{"ah":[],"w":[]},"a_S":{"ah":[],"w":[]},"QX":{"ah":[],"w":[]},"a_X":{"ah":[],"w":[]},"adV":{"av":[],"w":[]},"a_R":{"ah":[],"w":[]},"a_Y":{"ah":[],"w":[]},"aBF":{"ai":["a_T"]},"bye":{"kv":[]},"aFB":{"ai":["Ww"]},"aBC":{"av":[],"w":[]},"bgh":{"av":[],"w":[]},"aBH":{"ai":["a_V"]},"aBE":{"ai":["a_S"]},"aBK":{"ai":["QX"]},"aBI":{"ai":["a_X"]},"aBD":{"ai":["a_R"]},"aBJ":{"ai":["a_Y"]},"bgi":{"av":[],"w":[]}}'))
var y=(function rtii(){var x=A.as
return{J:x("mU"),k:x("N_()"),o:x("bl<m,m>"),F:x("rJ"),g:x("ax<jP?>"),x:x("ax<~>"),V:x("N<ad>"),O:x("N<u>"),W:x("N<bj>"),Y:x("N<a7<m,P>>"),t:x("N<a7<m,@>>"),r:x("N<jP>"),w:x("N<+file,name(md,m)>"),u:x("N<d0>"),s:x("N<m>"),E:x("N<kv>"),a:x("N<dE>"),p:x("N<w>"),Z:x("N<G>"),G:x("bj"),A:x("cA<ai<ah>>"),n:x("ag<jP>"),j:x("ag<@>"),I:x("ag<G>"),M:x("bt<m,m>"),P:x("a7<m,@>"),f:x("a7<@,@>"),m:x("iK"),e:x("iCf"),af:x("Fm"),U:x("jP"),b:x("cu"),C:x("aF"),aK:x("wO"),ab:x("G6"),br:x("avT"),v:x("YR"),N:x("m"),X:x("bp<F>"),Q:x("mq"),D:x("dE"),aw:x("b8<m>"),cd:x("X<a7<m,@>>"),c7:x("w"),ch:x("c5<ag<jP>>"),aW:x("c5<dE?>"),aY:x("c5<~>"),cx:x("adW"),b1:x("bn<ag<jP>>"),cf:x("bn<dE?>"),d4:x("bn<~>"),c4:x("aEe"),bG:x("aHl"),q:x("lj"),B:x("q4<G6>"),c6:x("q4<ab5>"),y:x("P"),i:x("F"),z:x("@"),S:x("G"),aQ:x("bj?"),_:x("ag<jP>?"),aL:x("ag<@>?"),h:x("a7<m,@>?"),l:x("jP?"),R:x("aF?"),c:x("YR?"),d:x("+answerQr,transfer(m,ax<ag<jP>>)?"),cw:x("+qrPayload,token,usesRemaining(m,m,G)?"),L:x("+fileCount,mode,qrPayload(G,OG,m)?"),aX:x("+fileCount,qrPayload,token(G,m,m)?"),T:x("m?"),K:x("dE?"),cm:x("adD?"),bk:x("aEe?"),ag:x("aHl?"),dd:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.b82=new A.az(C.ax,2,C.r,-1)
D.ca7=new A.ab(C.a5,C.a9,C.x,C.a5I,null,null)
D.b9y=new A.q(null,null,null,C.oe,null,D.ca7,C.o)
D.bb_=new A.q(null,null,null,C.oe,null,E.IC,C.o)
D.ah1=new A.u(1,0.9529411764705882,0.9686274509803922,0.984313725490196,C.q)
D.aiu=new A.u(1,0.1411764705882353,0.18823529411764706,0.2549019607843137,C.q)
D.ajv=new A.u(1,0.03137254901960784,0.06274509803921569,0.09411764705882353,C.q)
D.alg=new A.u(1,0.07058823529411765,0.10196078431372549,0.14901960784313725,C.q)
D.fYu=new A.D("Your team portal",null,C.dm,null,null,null,null,null,null,null,null,null)
D.hbV=new A.D("Share the access code and member password with your team. They only sign in once.",null,H.F9,null,null,null,null,null,null,null,null,null)
D.doW=x([D.fYu,C.ak,D.hbV],y.p)
D.bzI=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.doW,null)
D.hgf=new A.D("Create your organization",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h20=new A.D("Set an access code and member password. Share them with your team \u2014 they sign in once.",null,H.F9,null,null,null,null,null,null,null,null,null)
D.dHD=x([D.hgf,C.ak,D.h20],y.p)
D.bzS=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dHD,null)
D.hcw=new A.D("Team Member sign-in",null,C.fR,null,null,null,null,null,null,null,null,null)
D.h5P=new A.D("Enter the access code and password from your organization.",null,H.F9,null,null,null,null,null,null,null,null,null)
D.dF9=x([D.hcw,C.ak,D.h5P],y.p)
D.bA0=new A.ft(C.ah,C.e,C.j,C.B,null,C.p,null,0,D.dF9,null)
D.bG8=new A.R(16,10,16,28)
D.bHx=new A.R(20,0,20,16)
D.bI2=new A.R(20,8,20,16)
D.aoi=new A.R(24,22,24,20)
D.a3R=new A.Z(63394,"MaterialIcons",!1)
D.arF=new A.Z(63515,"MaterialIcons",!1)
D.bVn=new A.Z(983813,"MaterialIcons",!1)
D.bSA=new A.Z(62867,"MaterialIcons",!1)
D.bWo=new A.ae(D.bSA,44,C.c,null,null,null)
D.bXu=new A.ae(C.jz,null,C.ae,null,null,null)
D.bYS=new A.ae(C.jD,18,null,null,null,null)
D.c_B=new A.ae(D.a3R,26,C.c,null,null,null)
D.c0c=new A.ae(C.Dq,null,null,null,null,null)
D.c0N=new A.ae(C.Dv,null,null,null,null,null)
D.c1W=new A.ae(Z.a41,null,null,null,null,null)
D.c2g=new A.ae(C.hQ,16,null,null,null,null)
D.c4l=new A.ae(C.v7,28,C.c,null,null,null)
D.c5I=new A.ae(C.v7,16,null,null,null,null)
D.bWG=new A.ae(C.mi,null,null,null,null,null)
D.c6A=new A.ej(null,null,null,"Access code",null,null,null,"Team members enter this code to sign in",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bWG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.c1j=new A.ae(C.HQ,null,null,null,null,null)
D.c6E=new A.ej(null,null,null,"Organization name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.c1j,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bX1=new A.ae(C.Dz,null,null,null,null,null)
D.c6N=new A.ej(null,null,null,"New member password (optional)",null,null,null,"Leave blank to keep current password",null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bX1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.cWj=x([C.fp,C.b5,C.ax],y.O)
D.cbS=new A.ab(C.aC,C.aH,C.x,D.cWj,null,null)
D.cVG=x(["mp3","wav","m4a","aac","ogg","flac","opus","wma","weba"],y.s)
D.T_=x([C.fp,C.ax],y.O)
D.Th=x(["jpg","jpeg","jfif","png","gif","webp","heic","heif","bmp","tif","tiff"],y.s)
D.n4=x(["mp4","mov","m4v","webm","avi","mkv","3gp"],y.s)
D.dyH=x([C.mP,C.ax],y.O)
D.eye={iceServers:0}
D.aNq={urls:0}
D.dLy=new A.bl(D.aNq,["stun:stun.l.google.com:19302"],y.o)
D.dLx=new A.bl(D.aNq,["stun:stun1.l.google.com:19302"],y.o)
D.ddm=x([D.dLy,D.dLx],A.as("N<a7<m,m>>"))
D.dKB=new A.bl(D.eye,[D.ddm],A.as("bl<m,@>"))
D.JM=new B.OG(0,"lanDirect")
D.Ux=new B.OG(1,"cloudStash")
D.e1E=new B.OG(2,"inlineInstant")
D.Uy=new B.OG(3,"webrtcLink")
D.Az=new B.OG(4,"videoCloud")
D.hbU=new A.D("Receive file",null,C.o9,null,null,null,null,null,null,null,null,null)
D.cLb=x([E.atu,C.aa,D.hbU],y.p)
D.frA=new A.c1(C.aK,C.bb,C.j,C.m,null,C.p,null,0,D.cLb,null)
D.eFR=new A.C(C.cB,D.frA,null)
D.fPh=new A.I(!0,C.c,null,null,null,null,null,C.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,X.J6,null,null,null)
D.fZ6=new A.D("Fill the frame \xb7 bright screen \xb7 Paste link or tap # to type code",null,D.fPh,null,C.K,null,null,null,null,null,null,null)
D.eEW=new A.C(C.z7,D.fZ6,null)
D.bfv=new A.cw(C.A,null,null,D.eEW,null)
D.eM9=new A.cS(0,null,0,28,null,null,D.bfv,null)
D.eMt=new B.ab5(0,"RTCDataChannelConnecting")
D.aT0=new B.ab5(1,"RTCDataChannelOpen")
D.aT1=new B.ab5(3,"RTCDataChannelClosed")
D.eMu=new B.G7(0,"RTCIceConnectionStateNew")
D.eMv=new B.G7(1,"RTCIceConnectionStateChecking")
D.eMw=new B.G7(2,"RTCIceConnectionStateCompleted")
D.eMx=new B.G7(3,"RTCIceConnectionStateConnected")
D.eMy=new B.G7(4,"RTCIceConnectionStateCount")
D.eMz=new B.G7(5,"RTCIceConnectionStateFailed")
D.eMA=new B.G7(6,"RTCIceConnectionStateDisconnected")
D.aT2=new B.G7(7,"RTCIceConnectionStateClosed")
D.aT3=new B.YQ(0,"RTCIceGatheringStateNew")
D.eMB=new B.YQ(1,"RTCIceGatheringStateGathering")
D.aan=new B.YQ(2,"RTCIceGatheringStateComplete")
D.aao=new B.PF(0,"RTCPeerConnectionStateClosed")
D.aT4=new B.PF(1,"RTCPeerConnectionStateFailed")
D.aT5=new B.PF(2,"RTCPeerConnectionStateDisconnected")
D.aT6=new B.PF(3,"RTCPeerConnectionStateNew")
D.aT7=new B.PF(4,"RTCPeerConnectionStateConnecting")
D.aT8=new B.PF(5,"RTCPeerConnectionStateConnected")
D.eMC=new B.PG(0,"RTCSignalingStateStable")
D.eMD=new B.PG(1,"RTCSignalingStateHaveLocalOffer")
D.eME=new B.PG(2,"RTCSignalingStateHaveRemoteOffer")
D.eMF=new B.PG(3,"RTCSignalingStateHaveLocalPrAnswer")
D.eMG=new B.PG(4,"RTCSignalingStateHaveRemotePrAnswer")
D.aT9=new B.PG(5,"RTCSignalingStateClosed")
D.fwE=new A.au(160,48)
D.bgK=new A.fm(2,null,null,null,null,C.ax,null,null,null,null)
D.fy9=new A.a6(16,16,D.bgK,null)
D.h1m=new A.D("Could not create portal. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fzC=new A.b3(D.h1m,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h8E=new A.D("Access code or password incorrect, or organization subscription expired.",null,null,null,null,null,null,null,null,null,null,null)
D.fzG=new A.b3(D.h8E,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhg=new A.D("Enter a valid 5\u20136 character code.",null,null,null,null,null,null,null,null,null,null,null)
D.fzN=new A.b3(D.hhg,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h0W=new A.D("Could not read this image to share.",null,null,null,null,null,null,null,null,null,null,null)
D.fAc=new A.b3(D.h0W,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hcI=new A.D("Connected \u2014 sending files now\u2026",null,null,null,null,null,null,null,null,null,null,null)
D.aWo=new A.b3(D.hcI,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.he9=new A.D("Share code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fAH=new A.b3(D.he9,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hiK=new A.D("Enter a valid access code and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fAY=new A.b3(D.hiK,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hgI=new A.D("Fill in organization name, access code, and password.",null,null,null,null,null,null,null,null,null,null,null)
D.fB2=new A.b3(D.hgI,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hhV=new A.D("Organization settings saved.",null,null,null,null,null,null,null,null,null,null,null)
D.fBO=new A.b3(D.hhV,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h_v=new A.D("Link copied",null,null,null,null,null,null,null,null,null,null,null)
D.fCl=new A.b3(D.h_v,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.haw=new A.D("Free uploads used up. Join an organization or subscribe as an owner.",null,null,null,null,null,null,null,null,null,null,null)
D.fCF=new A.b3(D.haw,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h3E=new A.D("Could not save. Access code may already be in use.",null,null,null,null,null,null,null,null,null,null,null)
D.fDb=new A.b3(D.h3E,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.hiP=new A.D("Copy the share code or Wi\u2011Fi link from sender first.",null,null,null,null,null,null,null,null,null,null,null)
D.fDf=new A.b3(D.hiP,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.h_K=new A.D("Use the phone app camera to scan the answer QR.",null,null,null,null,null,null,null,null,null,null,null)
D.fDk=new A.b3(D.h_K,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fZt=new A.D("My Code copied",null,null,null,null,null,null,null,null,null,null,null)
D.fDz=new A.b3(D.fZt,null,null,null,null,null,null,null,null,null,null,null,null,C.Z,!1,null,null,null,C.t,null)
D.fWf=new A.D("NGMY DOC SHARE",null,C.aXO,null,null,null,null,null,null,null,null,null)
D.fXC=new A.D("Show this to sender",null,C.kd,null,null,null,null,null,null,null,null,null)
D.fYC=new A.D("Share / save",null,null,null,null,null,null,null,null,null,null,null)
D.h2s=new A.D("Organization settings",null,C.d2,null,null,null,null,null,null,null,null,null)
D.h2Q=new A.D("Sign in",null,C.cl,null,null,null,null,null,null,null,null,null)
D.h3P=new A.D("Copy link for Paste",null,null,null,null,null,null,null,null,null,null,null)
D.h4k=new A.D("Scan answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.h70=new A.D("Copy 6-digit code",null,null,null,null,null,null,null,null,null,null,null)
D.h9E=new A.D("Send to their Doc Share",null,C.nb,null,null,null,null,null,null,null,null,null)
D.h9Y=new A.D("Scan receiver answer QR",null,null,null,null,null,null,null,null,null,null,null)
D.hai=new A.D("Share code & instructions",null,null,null,null,null,null,null,null,null,null,null)
D.haT=new A.D("Scan Doc Share QR",null,null,null,null,null,null,null,null,null,null,null)
D.hb_=new A.D("Create portal",null,C.cl,null,null,null,null,null,null,null,null,null)
D.hbn=new A.D("Share via AirDrop / Bluetooth / Nearby",null,C.fc,null,null,null,null,null,null,null,null,null)
D.heD=new A.D("Share files & videos\nwith a scan.",null,C.aXR,null,null,null,null,null,null,null,null,null)
D.heV=new A.D("Add files",null,C.cl,null,null,null,null,null,null,null,null,null)
D.hMU=new B.a_R(null)
D.adN=new B.adW(0,"docShare")
D.adO=new B.adW(1,"gate")
D.Xy=new B.adW(2,"gateNoIndividual")})();(function staticFields(){$.aQ6=null
$.fp2=function(){var x=y.N
return A.S(x,x)}()
$.Hj=A.S(y.N,y.D)
$.ahZ=A.S(y.N,A.as("md"))
$.Sl=A.S(y.N,y.D)
$.fpL=A.S(y.N,A.as("adD"))
$.cfz=A.S(y.S,A.as("byD"))
$.hsS=1
$.iiF=null
$.iiE=null
$.i9o=null
$.hhd=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iCM","hLS",()=>new B.cte())
x($,"iAF","hlo",()=>C.a.q(A.bu(A.bu(A.bu(A.HQ(),"window"),"navigator"),"userAgent"),"Firefox"))})()};
(a=>{a["XFeQfWvExoem8LeOZQa3L0P9ufA="]=a.current})($__dart_deferred_initializers__);