((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,A,U,V,W,X,M,Y,N,Z,O,P,G,Q,R,A_,A0,A1,A2,B={boT:function boT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},Ru:function Ru(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},XY:function XY(d){this.a=d},bo_:function bo_(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=$
_.x=h
_.y=0
_.z="glow"
_.Q=0
_.as=12
_.at=i
_.ax=null
_.ay=!1
_.ch=!0
_.CW=0
_.bv$=j
_.ab$=k
_.c=_.a=null},eKX:function eKX(d){this.a=d},eKV:function eKV(d){this.a=d},eKW:function eKW(){},eKy:function eKy(){},eKx:function eKx(){},eKH:function eKH(d,e){this.a=d
this.b=e},eKJ:function eKJ(d){this.a=d},eKN:function eKN(d){this.a=d},eKI:function eKI(d){this.a=d},eKO:function eKO(d){this.a=d},eKP:function eKP(d){this.a=d},eKQ:function eKQ(d,e){this.a=d
this.b=e},eKG:function eKG(d,e){this.a=d
this.b=e},eKR:function eKR(d){this.a=d},eKF:function eKF(d){this.a=d},eKS:function eKS(d,e){this.a=d
this.b=e},eKE:function eKE(d,e){this.a=d
this.b=e},eKT:function eKT(d){this.a=d},eKD:function eKD(d,e){this.a=d
this.b=e},eKU:function eKU(d){this.a=d},eKC:function eKC(d){this.a=d},eKK:function eKK(d){this.a=d},eKB:function eKB(d){this.a=d},eKL:function eKL(d){this.a=d},eKA:function eKA(d){this.a=d},eKM:function eKM(d,e){this.a=d
this.b=e},eKz:function eKz(d,e){this.a=d
this.b=e},bvF:function bvF(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},aP0:function aP0(){},
lW(d,e,f,g,h,i){return new B.b9V(h,d,f,g,i,e,null)},
hLf(d,e,f,g){var x=null
return C.cp(x,x,!0,x,new B.h85(g,e,f),d,x,!0,!0,y.H)},
j6(d,e,f,g,h,i,j){return new B.b9W(f,j,i,h,g,d,e,null)},
uO(d,e,f){return B.izQ(d,e,f)},
izQ(d,e,f){var x=0,w=C.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$uO=C.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
o=$.aV.aE$.x.h(0,e)
o=o==null?null:o.gbg()
s=y.W.a(o)
if(s==null){x=1
break}x=7
return C.b(s.lG(2),$async$uO)
case 7:r=h
x=8
return C.b(r.hg(A.h7),$async$uO)
case 8:q=h
if(q==null){x=1
break}p=J.eP(A.dH.gaT(q))
x=9
return C.b(C.axL(C.a([C.cIo(p,"image/png",f+".png")],y.u),null,"Made in NGMY Core Protocol"),$async$uO)
case 9:u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.L(y.J).f.T(D.aX8)
x=6
break
case 3:x=2
break
case 6:case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$uO,w)},
mJ(d,e,f,g){var x,w=$.aum
if(w==="music")return E.dI(261.63*Math.pow(2,e/12),d,f,0,g,"sine")
if(w==="space"){w=Math.pow(2,e/12)
x=d==="piano"||d==="bell"||d==="pluck"?"synth":d
return E.dI(261.63*w,x,f,0,g,"sine")}return B.hdH(w,e,f,g)},
hdH(d,e,f,g){var x="tri",w="sine",v="noise",u=261.63*Math.pow(2,A.n.D(e,-12,36)/12),t=Math.min(f,260)
switch(d){case"tech":return E.dI(u*2,"",Math.min(t,110),0,g*0.45,"square")
case"sparkle":return E.dI(u*2.5,"",130,-0.35,g*0.6,x)
case"bounce":return E.dI(140+A.n.F(e,12)*9,"",150,0.9,g,w)
case"bubble":return E.dI(260+A.n.F(e,12)*22,"",120,-0.55,g*0.85,w)
case"pop":E.dI(u,"",160,-0.7,g*0.4,x)
return E.dI(900,"",90,0,g*0.45,v)
case"zap":return E.dI(u*3,"",150,1.6,g*0.4,"square")
case"click":return E.dI(2600+A.n.F(e,7)*180,"",30,0,g*0.5,v)
case"whoosh":E.dI(320,"",220,-0.7,g*0.35,w)
return E.dI(1500,"",200,0,g*0.22,v)
case"organic":return E.dI(85+A.n.F(e,12)*5,"",190,1.1,g,w)
case"lab":return E.dI(u*1.6,"",140,-0.3,g*0.55,x)
default:return E.dI(u,"",t,0,g*0.5,x)}},
Y9(d,e,f){var x,w="sine",v="noise"
if(e===1)x=1.25
else x=e===2?0.8:1
switch(d){case"kick":E.dI(95*x,"",200,1.8,f,w)
break
case"snare":E.dI(220*x,"",140,0,f*0.65,v)
break
case"hat":E.dI(5000,"",50,0,f*0.35,v)
break
case"open":E.dI(5200,"",220,0,f*0.35,v)
break
case"clap":E.dI(1100*x,"",100,0,f*0.5,v)
break
case"tom":E.dI(150*x,"",230,1,f,w)
break
case"low":E.dI(100*x,"",260,0.9,f,w)
break
case"rim":E.dI(1700*x,"",60,0,f*0.4,"square")
break
case"cow":E.dI(820*x,"",240,0,f*0.3,"square")
break
case"crash":E.dI(3200,"",650,0,f*0.4,v)
break
case"shake":E.dI(7000,"",90,0,f*0.3,v)
break
default:E.dI(60*x,"",300,0,f,w)}},
b9V:function b9V(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
cD9:function cD9(d){this.a=d},
cDa:function cDa(d,e){this.a=d
this.b=e},
h85:function h85(d,e,f){this.a=d
this.b=e
this.c=f},
h84:function h84(d){this.a=d},
e_:function e_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cD5:function cD5(d){this.a=d},
fk:function fk(d,e,f){this.c=d
this.d=e
this.a=f},
b9W:function b9W(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
fL:function fL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cD4:function cD4(d){this.a=d},
Gt:function Gt(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cDb:function cDb(d){this.a=d},
nW:function nW(){},
cD6:function cD6(d,e,f){this.a=d
this.b=e
this.c=f},
cD8:function cD8(d){this.a=d},
cD7:function cD7(){},
ajd(b1,b2,b3,b4,b5,b6,b7){var x=0,w=C.j(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$ajd=C.e(function(b8,b9){if(b8===1)return C.f(b9,w)
for(;;)switch(x){case 0:a7=new B.fUK(b3)
a8=y.a
a9=C.a([],a8)
u=0
case 3:if(!(u<8)){x=4
break}b0=a9
x=5
return C.b(a7.$1(A.h.bb(u*b4/8)),$async$ajd)
case 5:b0.push(b9);++u
b6.$1(u/8*0.1)
x=3
break
case 4:t=b7*4
s=new Uint8Array(t*b5)
for(r=0;r<b5;r=p){q=r*t
p=r+1
A.aG.eu(s,q,p*t,a9[A.n.F(r,8)],q)}A.d.a6(a9)
q=new C.zX(null,null,null,null,0,A.dU,0,0)
q.bCw(null,A.aG.gaT(s),0,null,A.bZ,0,0,A.dU,b5,null,0,4,A.Nf,null,A.bZ,null,null,b7,!1)
o=Z.hs4(q,255,3)
n=new Uint8Array(768)
m=0
for(;;){q=o.a
q===$&&C.d()
if(!(m<q.a&&m<255))break
l=m*3
n[l]=A.n.M(q.oJ(m))
n[l+1]=A.n.M(o.a.oI(m))
n[l+2]=A.n.M(o.a.oH(m));++m}k=B.iuF(b7,b5,b1)
a8=new C.adP(C.a([],a8))
j=new B.chH(b7,b5,a8)
a8.K(0,new C.cZ("GIF89a"))
j.LF(b7)
j.LF(b5)
a8.qf(247)
a8.qf(255)
a8.qf(0)
a8.K(0,n)
a8.K(0,D.cCK)
a8.K(0,new C.cZ("NETSCAPE2.0"))
a8.K(0,D.d4t)
i=A.h.R(100/b2)
h=new Int16Array(2097152)
A.xF.h5(h,0,2097152,-1)
q=y.H,l=b7*b5,g=null,f=0
case 6:if(!(f<b4)){x=8
break}x=9
return C.b(a7.$1(f),$async$ajd)
case 9:e=b9
d=new Uint8Array(l)
for(a0=0,a1=0;a0<l;++a0,a1+=4){a2=e[a1]
a3=e[a1+1]
a4=e[a1+2]
a5=(a2>>>1<<14|a3>>>1<<7|a4>>>1)>>>0
m=h[a5]
if(m<0){m=o.aZn(a4,a3,a2)
h[a5]=m}d[a0]=m}for(r=0;r<b5;++r){a6=k[r]
if(a6===0)continue
a2=r*b7
A.aG.h5(d,a2,a2+a6,255)
a2=(r+1)*b7
A.aG.h5(d,a2-a6,a2,255)}if(g==null)j.xQ(0,0,b7,b5,d,i)
else j.cN6(g,d,i);++f
b6.$1(0.1+f/b4*0.9)
x=10
return C.b(C.bO(A.bC,null,q),$async$ajd)
case 10:case 7:g=d
x=6
break
case 8:a8.qf(59)
v=a8.a8b()
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$ajd,w)},
iuF(d,e,f){var x,w,v,u,t,s=C.c8(e,0,!1,y.r)
if(f<=0)return s
f=Math.min(f,Math.min(d,e)/2)
for(x=f*f,w=e-1,v=0;v<e;++v){u=Math.min(v,w-v)+0.5
if(u>=f)continue
t=f-u
s[v]=A.h.R(f-Math.sqrt(x-t*t))}return s},
aT0(d,e){return B.iuP(d,e)},
iuP(d,e){var x=0,w=C.j(y.w),v,u=2,t=[],s,r,q,p
var $async$aT0=C.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=!1
u=4
x=7
return C.b(C.axL(C.a([C.cIo(d,"image/gif",e+".gif")],y.u),null,"Made in NGMY Core Protocol"),$async$aT0)
case 7:s=g
q=s.b!==A.Wj
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:x=!q?8:9
break
case 8:x=10
return C.b(B.fXK(d,e+".gif","image/gif"),$async$aT0)
case 10:q=g
case 9:v=q
x=1
break
case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$aT0,w)},
fUK:function fUK(d){this.a=d},
chH:function chH(d,e,f){this.a=d
this.b=e
this.c=f},
chJ:function chJ(d,e,f){this.a=d
this.b=e
this.c=f},
chI:function chI(d,e){this.a=d
this.b=e},
hD2(d,e){var x
$.T()
x=C.K()
x.r=d.gp(0)
x.c=e
x.b=A.ab
x.d=A.bF
return x},
uz(d,e,f){var x,w,v,u
if(f==null){x=e.length
if(x===2)x=null
else{w=C.a([],y.n)
for(v=x-1,u=0;u<x;++u)w.push(u/v)
x=w}}else x=f
return C.jL(A.J,new C.k(0,d.b),e,x,A.x,null)},
iel(d,e,f){return $.iem.bX(0,d+"|"+A.h.R(e)+"|"+f.m(),new B.ft7(d,f,e))},
ixN(e3,e4,e5,e6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=null,d8=e4.a,d9=e4.b,e0=0+d9,e1=new C.a0(0,0,0+d8,e0),e2=new C.e1()
e2.cV(e6*97+5)
x=new B.h_x(e2)
switch(A.n.F(e6,20)){case 0:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.dlS,d7))
e3.av(e1,e0)
w=new C.k(d8*(0.5+0.2*Math.sin(6.283185307179586*e5)),d9*0.5)
e0=d8*0.5
v=C.K()
v.sam(C.wq(w,e0,C.a([D.bAD,A.L],y.O),d7,A.x,d7,d7,0))
e3.O(w,e0,v)
break
case 1:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.d9B,d7))
e3.av(e1,e0)
for(e0=6.283185307179586*e5,u=0;u<70;++u){v=x.$0()
t=x.$0()
s=e2.aL(3)
r=x.$0()
q=new C.as(A.U,A.T,A.W,A.X,A.V)
q.r=A.c.j(0.35+0.65*(0.5+0.5*Math.sin(e0*(1+s)+u))).gp(0)
e3.O(new C.k(v*d8,t*d9),0.6+r*1.4,q)}p=A.h.F(e5*2,1)
e0=d8*(0.1+p*0.7)
v=d9*(0.1+p*0.3)
e3.ah(new C.k(e0,v),new C.k(e0-d8*0.12,v-d9*0.05),B.hD2(A.c.j(1-p),2))
v=d8*0.85
e0=d9*0.2
t=C.K()
t.r=H.OL.gp(0)
e3.O(new C.k(v,e0),d9*0.09,t)
t=C.K()
t.r=D.a0D.gp(0)
e3.O(new C.k(v+d9*0.03,e0-d9*0.01),d9*0.08,t)
break
case 2:e0=$.T()
v=C.K()
v.sam(B.uz(e4,D.dbM,d7))
e3.av(e1,v)
for(u=0;u<40;++u){v=x.$0()
t=x.$0()
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=A.c.j(0.5).gp(0)
e3.O(new C.k(v*d8,t*d9*0.6),0.7,s)}for(v=d9*0.12,t=d8/24,s=y.v,o=0;o<4;++o){r=C.a([],s)
n=new C.aG(e0.r,A.ai,d7,d7,r)
for(e0=d9*(0.3+0.07*o),q=o*1.3,m=0;m<=d8;m+=t){l=e0+Math.sin(6.283185307179586*(m/d8*1.4+e5)+q)*d9*0.09
if(m===0){k=new C.b0(m,l)
r.push(k)
j=n.f
if(j!=null)k.ai(j)
n.aa()}else{k=new C.aq(m,l)
r.push(k)
j=n.f
if(j!=null)k.ai(j)
n.aa()}}e0=$.T()
r=new C.as(A.U,A.T,A.W,A.X,A.V)
r.r=D.d9y[o].j(0.5).gp(0)
r.b=A.ab
r.c=v
r.y=A.apI
e3.ae(n,r)}break
case 3:e0=$.T()
v=C.K()
v.sam(B.uz(e4,D.dEH,D.dt7))
e3.av(e1,v)
v=6.283185307179586*e5
i=new C.k(d8*0.5,d9*(0.64+0.01*Math.sin(v)))
t=d9*0.36
s=C.K()
s.sam(C.wq(i,t,C.a([D.buE,A.L],y.O),d7,A.x,d7,d7,0))
e3.O(i,t,s)
s=C.K()
s.r=A.a_b.gp(0)
e3.O(i,d9*0.13,s)
for(t=y.v,h=0;h<3;++h,e0=s){s=C.a([],t)
n=new C.aG(e0.r,A.ai,d7,d7,s)
s.push(new C.b0(0,d9))
n.aa()
for(e0=d9*(0.7+0.07*h),r=3+h,q=h*2,m=0;m<=d8;m+=8){k=new C.aq(m,e0+Math.sin(m/d8*r+q)*d9*0.04)
s.push(k)
j=n.f
if(j!=null)k.ai(j)
n.aa()}e0=new C.aq(d8,d9)
s.push(e0)
s=n.f
if(s!=null)e0.ai(s)
n.aa()
e0=[D.bmb,D.bli,A.Gy][h]
s=$.T()
r=new C.as(A.U,A.T,A.W,A.X,A.V)
r.r=e0.gp(0)
e3.ae(n,r)}for(s=[0.18,0.78],r=s.length,q=d9*0.78,k=-d8,j=k*0.005,g=-d9,f=q+g*0.2,g=q+g*0.21,e=d8*0.2,d=d9*0.06,a0=0;a0<r;++a0){a1=d8*s[a0]
a2=a1+j
a3=new C.as(A.U,A.T,A.W,A.X,A.V)
a3.r=D.ale.gp(0)
a3.c=3
a3.b=A.ab
a3.d=A.bF
e3.ah(new C.k(a1,q),new C.k(a2,f),a3)
a2=C.bX(new C.k(a2,g),d,e)
a3=new C.as(A.U,A.T,A.W,A.X,A.V)
a3.r=D.ale.gp(0)
e3.c3(a2,a3)}for(s=k*0.05,v*=6,e0=e0.r,u=0;u<4;++u){w=A.h.F(e5+u*0.22,1)
r=s+w*d8*1.1
q=d9*(0.25+0.05*u)+Math.sin(6.283185307179586*w*3)*d9*0.02
k=Math.sin(v+u)
j=C.a([],t)
g=new C.aG(e0,A.ai,d7,d7,j)
k=q+k*d9*0.012
j.push(new C.b0(r-8,k))
g.aa()
f=q-4
q=new C.cs(r-3,f,r,q)
j.push(q)
e=g.f
if(e!=null)q.ai(e)
g.aa()
r=new C.cs(r+3,f,r+8,k)
j.push(r)
q=g.f
if(q!=null)r.ai(q)
g.aa()
r=new C.as(A.U,A.T,A.W,A.X,A.V)
r.r=A.Gy.gp(0)
r.c=2
r.b=A.ab
r.d=A.bF
e3.ae(g,r)}break
case 4:e0=$.T()
v=C.K()
v.sam(B.uz(e4,D.dyD,D.dgu))
e3.av(e1,v)
v=C.K()
v.r=D.bwL.gp(0)
e3.O(new C.k(d8*0.75,d9*0.2),d9*0.1,v)
for(v=y.v,h=0;h<5;++h,e0=t){t=C.a([],v)
n=new C.aG(e0.r,A.ai,d7,d7,t)
t.push(new C.b0(0,d9))
n.aa()
for(e0=(h&1)===0,s=d9*(0.46+0.1*h),r=1.5+h*0.4,m=0;m<=d8;m+=6){q=e0?1:-1
q=new C.aq(m,s+Math.sin(6.283185307179586*(m/d8*r+e5*q))*d9*0.025)
t.push(q)
k=n.f
if(k!=null)q.ai(k)
n.aa()}e0=new C.aq(d8,d9)
t.push(e0)
t=n.f
if(t!=null)e0.ai(t)
n.aa()
e0=C.ap(A.cD,A.rZ,h/5).j(0.85)
t=$.T()
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=e0.gp(0)
e3.ae(n,s)}break
case 5:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.dov,D.dbB))
e3.av(e1,e0)
a4=d9*0.6
e0=d8/2
v=d9*0.26
t=C.K()
t.sam(C.jL(new C.k(0,a4-v),new C.k(0,a4),D.dCW,d7,A.x,d7))
e3.O(new C.k(e0,a4),v,t)
for(v=d8*0.2,t=a4-d9*0.2,s=d9*0.012,r=v+d8*0.6,u=0;u<5;){q=t+u*d9*0.045;++u
k=new C.as(A.U,A.T,A.W,A.X,A.V)
k.r=D.a0I.gp(0)
e3.av(new C.a0(v,q,r,q+s*u*0.6),k)}v=C.K()
v.r=D.a0I.gp(0)
e3.av(new C.a0(0,a4,d8,d9),v)
a5=B.hD2(A.NY.j(0.85),1.4)
for(v=d9-a4,o=0;o<10;++o){a6=(o+e5)/9
if(a6<0.02)continue
l=a4+a6*a6*v
e3.ah(new C.k(0,l),new C.k(d8,l),a5)}for(o=-8;o<=8;++o){v=o*d8
e3.ah(new C.k(e0+v*0.02,a4),new C.k(e0+v*0.2,d9),a5)}break
case 6:$.T()
e0=C.K()
e0.r=D.bwA.gp(0)
e3.av(e1,e0)
a7=Math.max(12,d8/20)
for(e0=d8/a7,v=e5*12,t=a7*0.9,s=-a7,r=d9+a7*9,q=a7*2,a8=0;a8<e0;++a8){a9=1+A.n.F(a8,3)
b0=A.h.F(e5*a9+x.$0(),1)*r-q
for(k=a8*a7,j=a8*7,g=v*a9,o=0;o<10;++o){l=b0-o*a7
if(l<s||l>d9)continue
b1="01ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[A.n.F(j+o*3+A.h.bb(g),34)]
B.iel(b1,t,o===0?D.bja:A.bn.j(1-o/9)).a2(e3,new C.k(k,l))}}break
case 7:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.dnD,d7))
e3.av(e1,e0)
for(e0=d9+30,v=e3.c,t=6.283185307179586*e5,u=0;u<60;++u){s=x.$0()
r=A.h.F(e5*(1+e2.aL(2))+x.$0(),1)
J.bq(v.save())
v.translate(s*d8+Math.sin(t+u)*8,r*e0-15)
v.rotate((t*(1+A.n.F(u,3))+u)*180/3.141592653589793,0,0)
r=C.bX(A.J,4,8)
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=D.dcZ[A.n.F(u,6)].gp(0)
e3.av(r,s)
v.restore()}break
case 8:$.T()
e0=C.K()
e0.sam(B.uz(e4,K.aBL,d7))
e3.av(e1,e0)
for(e0=d9*0.08,b2=0;b2<3;++b2){w=A.h.F(e5+b2/3,1)
b3=d8*(0.22+0.28*b2)
b4=d9*(0.3+0.1*A.n.F(b2,2))
if(w<0.22){v=d9*(1-w/0.22*(1-b4/d9))
$.T()
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=A.ae.gp(0)
t.c=2
t.b=A.ab
t.d=A.bF
e3.ah(new C.k(b3,v),new C.k(b3,v+e0),t)}else{b5=(w-0.22)/0.78
v=1-b5
b6=1-Math.pow(v,3)
for(t=b5*b5*d9*0.1,s=2.6*v+0.4,u=0;u<28;++u){b7=6.283185307179586*u/28
r=Math.cos(b7)
q=Math.sin(b7)
k=D.daF[b2].j(v)
$.T()
j=new C.as(A.U,A.T,A.W,A.X,A.V)
j.r=k.gp(0)
e3.O(new C.k(b3+r*b6*d9*0.34,b4+q*b6*d9*0.34+t),s,j)}}}break
case 9:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.d58,d7))
e3.av(e1,e0)
for(e0=6.283185307179586*e5,u=0;u<30;++u){o=1+e2.aL(2)
b8=x.$0()
v=x.$0()
b9=4+x.$0()*d9*0.05
l=d9-A.h.F(e5*o+b8,1)*(d9+b9*3)+b9
v=v*d8+Math.sin(e0*o+u)*10
w=new C.k(v,l)
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=A.c.j(0.12).gp(0)
e3.O(w,b9,t)
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=A.c.j(0.5).gp(0)
t.c=1.2
t.b=A.ab
t.d=A.bF
e3.O(w,b9,t)
t=-b9*0.3
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=A.c.j(0.7).gp(0)
e3.O(new C.k(v+t,l+t),b9*0.2,s)}break
case 10:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.cFR,d7))
e3.av(e1,e0)
e0=C.K()
e0.r=H.OL.gp(0)
e3.O(new C.k(d8*0.2,d9*0.2),d9*0.08,e0)
for(e0=d9+10,v=6.283185307179586*e5,u=0;u<90;++u){o=1+e2.aL(3)
b8=x.$0()
t=x.$0()
s=A.h.F(e5*o+b8,1)
r=Math.sin(v*o+u)
q=x.$0()
k=new C.as(A.U,A.T,A.W,A.X,A.V)
k.r=A.c.j(0.9).gp(0)
e3.O(new C.k(t*d8+r*12,s*e0-5),1.2+q*2.4,k)}e0=-d8*0.1
v=d9*0.9
t=C.K()
t.r=A.c.gp(0)
e3.c3(new C.a0(e0,v,e0+d8*1.2,v+d9*0.3),t)
break
case 11:$.T()
v=C.K()
v.r=A.ie.gp(0)
e3.av(e1,v)
c0=d8/12
c1=A.h.F(e5*c0*6,c0*6)
for(u=-6;u<24;++u){m=u*c0+c1
v=new C.as(A.U,A.T,A.W,A.X,A.V)
v.r=D.cNy[A.n.F(A.n.F(u,6)+6,6)].gp(0)
e3.av(new C.a0(m,0,m+c0,e0),v)}for(e0=c0*0.3,v=c0/2,t=y.v,l=0;l<d9;l+=c0)for(s=l/c0,b4=l+v,r=b4-e0,q=b4+e0,u=-6;u<24;++u)if(A.n.F(u+A.h.bb(s),3)===0){b3=u*c0+c1+v
k=$.T()
j=C.a([],t)
k=new C.aG(k.r,A.ai,d7,d7,j)
j.push(new C.b0(b3,r))
k.aa()
g=new C.aq(b3+e0,b4)
j.push(g)
f=k.f
if(f!=null)g.ai(f)
k.aa()
g=new C.aq(b3,q)
j.push(g)
f=k.f
if(f!=null)g.ai(f)
k.aa()
g=new C.aq(b3-e0,b4)
j.push(g)
f=k.f
if(f!=null)g.ai(f)
k.aa()
g=new C.by()
j.push(g)
j=k.f
if(j!=null)g.ai(j)
k.aa()
j=new C.as(A.U,A.T,A.W,A.X,A.V)
j.r=A.c.j(0.75).gp(0)
e3.ae(k,j)}$.T()
e0=C.K()
e0.sam(C.wq(e1.gbA(),d8*0.7,C.a([A.L,A.w.j(0.55)],y.O),C.a([0.4,1],y.n),A.x,d7,d7,0))
e3.av(e1,e0)
break
case 12:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.d5s,d7))
e3.av(e1,e0)
for(e0=6.283185307179586*e5,v=e0*2,u=0;u<18;++u){w=new C.k(x.$0()*d8+Math.sin(e0+u)*18,x.$0()*d9+Math.cos(e0+u*1.7)*14)
b9=d9*(0.05+x.$0()*0.1)*(1+0.15*Math.sin(v+u))
t=new C.as(A.U,A.T,A.W,A.X,A.V)
s=A.n.F(u,5)
t.r=D.aCv[s].j(0.28).gp(0)
t.y=A.HX
e3.O(w,b9,t)
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=D.aCv[s].j(0.35).gp(0)
t.c=1.2
t.b=A.ab
t.d=A.bF
e3.O(w,b9*0.9,t)}break
case 13:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.diG,d7))
e3.av(e1,e0)
c2=Math.max(0,1-Math.abs(e5-0.3)*14)
if(c2>0){e0=A.c.j(0.35*c2)
v=C.K()
v.r=e0.gp(0)
e3.av(e1,v)}for(e0=d9+40,u=0;u<70;++u){m=x.$0()*d8
l=A.h.F(e5*(2+e2.aL(2))+x.$0(),1)*e0-20
v=new C.as(A.U,A.T,A.W,A.X,A.V)
v.r=A.dN.j(0.6).gp(0)
v.c=1.3
v.b=A.ab
v.d=A.bF
e3.ah(new C.k(m,l),new C.k(m-6,l+18),v)}for(u=0;u<10;++u){e0=C.bX(new C.k(x.$0()*d8,A.h.F(e5+x.$0(),1)*d9),11,7)
v=new C.as(A.U,A.T,A.W,A.X,A.V)
v.r=A.c.j(0.18).gp(0)
e3.c3(e0,v)}break
case 14:e0=$.T()
v=C.K()
v.sam(B.uz(e4,D.dbK,d7))
e3.av(e1,v)
for(v=d8*0.035,t=y.v,s=d8*0.02,r=d8*0.08,q=d8*0.07,k=6.283185307179586*e5,j=k*3,g=k*2,e0=e0.r,u=0;u<7;++u){c3=d8*(u+0.5)/7
c4=d9*(0.28+0.1*Math.sin(g+u*2.1)+0.06*A.n.F(u,3))
f=C.a([],t)
w=new C.aG(e0,A.ai,d7,d7,f)
f.push(new C.b0(c3-q,d9))
w.aa()
e=new C.i3(c3-r,d9-c4*0.5,c3+Math.sin(j+u)*6,d9-c4*0.8,c3,d9-c4)
f.push(e)
d=w.f
if(d!=null)e.ai(d)
w.aa()
e=new C.i3(c3+s,d9-c4*0.6,c3+r,d9-c4*0.4,c3+q,d9)
f.push(e)
d=w.f
if(d!=null)e.ai(d)
w.aa()
e=new C.by()
f.push(e)
f=w.f
if(f!=null)e.ai(f)
w.aa()
f=new C.as(A.U,A.T,A.W,A.X,A.V)
f.r=A.fE.j(0.85).gp(0)
e3.ae(w,f)
f=C.a([],t)
e=new C.aG(e0,A.ai,d7,d7,f)
f.push(new C.b0(c3-v,d9))
e.aa()
d=new C.cs(c3,d9-c4*0.9,c3+v,d9)
f.push(d)
a1=e.f
if(a1!=null)d.ai(a1)
e.aa()
d=new C.by()
f.push(d)
f=e.f
if(f!=null)d.ai(f)
e.aa()
f=new C.as(A.U,A.T,A.W,A.X,A.V)
f.r=A.eN.j(0.9).gp(0)
e3.ae(e,f)}for(u=0;u<40;++u){o=1+e2.aL(2)
b8=x.$0()
e0=x.$0()
v=A.h.F(e5*o+b8,1)
t=Math.sin(k*o+u)
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=H.alF.j(0.9).gp(0)
e3.O(new C.k(e0*d8+t*10,d9-v*d9*0.9),1.5,s)}break
case 15:e0=$.T()
v=C.K()
v.sam(B.uz(e4,D.czM,d7))
e3.av(e1,v)
v=C.K()
v.r=A.iw.gp(0)
e3.O(new C.k(d8*0.7,d9*0.28),d9*0.12,v)
for(v=d8+20,t=d8/12,s=6.283185307179586*e5,r=y.v,h=0;h<5;e0=q,h=c5){q=C.a([],r)
n=new C.aG(e0.r,A.ai,d7,d7,q)
q.push(new C.b0(0,d9))
n.aa()
c5=h+1
b8=Math.sin(s+h)*d8*0.02*c5
for(e0=d9*(0.45+0.1*h),k=4+h,j=h*1.7,m=-20;m<=v;m+=t){g=new C.aq(m,e0-Math.abs(Math.sin((m+b8)/d8*k+j))*d9*0.18)
q.push(g)
f=n.f
if(f!=null)g.ai(f)
n.aa()}e0=new C.aq(v,d9)
q.push(e0)
q=n.f
if(q!=null)e0.ai(q)
n.aa()
e0=D.dc6[h]
q=$.T()
k=new C.as(A.U,A.T,A.W,A.X,A.V)
k.r=e0.gp(0)
e3.ae(n,k)}break
case 16:v=$.T()
t=C.K()
t.sam(B.uz(e4,D.dor,d7))
e3.av(e1,t)
c6=Math.sin(6.283185307179586*e5)*0.18
t=e3.c
J.bq(t.save())
s=d8/2
t.translate(s,0)
e3.jM(0,c6)
v=new C.aG(v.r,A.ai,d7,d7,C.a([],y.v))
r=-d8
v.E(new C.b0(r*0.03,0))
q=d8*0.03
v.E(new C.aq(q,0))
v.E(new C.aq(d8*0.34,d9))
v.E(new C.aq(r*0.34,d9))
v.E(new C.by())
r=C.K()
k=y.O
r.sam(C.jL(A.J,new C.k(0,d9),C.a([A.c.j(0.5),A.c.j(0.04)],k),d7,A.x,d7))
e3.ae(v,r)
t.restore()
s=C.bX(new C.k(s+Math.sin(c6)*d9,d9*0.95),d9*0.14,d8*0.6)
t=A.c.j(0.22)
r=C.K()
r.r=t.gp(0)
e3.c3(s,r)
for(v=[-1,1],t=v.length,s=d8*0.18,r=0+d9*0.06,c7=d8*0.82,a0=0;a0<t;++a0){j=v[a0]<0
c8=j?0:c7
for(u=0;u<6;++u){g=c8+u*d8*0.03
f=new C.as(A.U,A.T,A.W,A.X,A.V)
e=C.a([A.eF,A.eG,A.eF],k)
f.sam(new C.Uw(new C.k(0,0),new C.k(q,0),e,A.lO,A.x,d7))
e3.av(new C.a0(g,0,g+q,e0),f)}j=j?0:c7
g=new C.as(A.U,A.T,A.W,A.X,A.V)
g.r=A.kl.gp(0)
e3.av(new C.a0(j,0,j+s,r),g)}break
case 17:e0=$.T()
v=C.K()
v.sam(C.wq(e1.gbA(),d8*0.7,D.ddx,A.lO,A.x,d7,d7,0))
e3.av(e1,v)
v=e3.c
J.bq(v.save())
v.translate(d8/2,d9/2)
e3.jM(0,e5*6.283185307179586/8)
for(t=y.v,e0=e0.r,u=0;u<16;u+=2){c9=6.283185307179586*u/16
d0=6.283185307179586*(u+1)/16
s=C.a([],t)
r=new C.aG(e0,A.ai,d7,d7,s)
s.push(new C.b0(0,0))
r.aa()
q=new C.aq(Math.cos(c9)*d8,Math.sin(c9)*d8)
s.push(q)
k=r.f
if(k!=null)q.ai(k)
r.aa()
q=new C.aq(Math.cos(d0)*d8,Math.sin(d0)*d8)
s.push(q)
k=r.f
if(k!=null)q.ai(k)
r.aa()
q=new C.by()
s.push(q)
s=r.f
if(s!=null)q.ai(s)
r.aa()
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=A.c.j(0.22).gp(0)
e3.ae(r,s)}v.restore()
break
case 18:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.dwm,d7))
e3.av(e1,e0)
for(e0=6.283185307179586*e5,v=e0*2,u=0;u<7;++u){t=x.$0()
s=Math.sin(e0+u*1.1)
r=x.$0()
q=Math.sin(v+u)
k=new C.as(A.U,A.T,A.W,A.X,A.V)
k.r=D.dvz[A.n.F(u,4)].j(0.7).gp(0)
k.y=A.D9
e3.O(new C.k(d8*(0.1+0.8*t)+q*10,d9*(0.5+0.38*s)),d9*(0.1+0.08*r),k)}break
case 19:$.T()
e0=C.K()
e0.sam(B.uz(e4,D.dk7,D.aEh))
e3.av(e1,e0)
for(u=0;u<40;++u){e0=x.$0()
v=x.$0()
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=A.c.j(0.6).gp(0)
e3.O(new C.k(e0*d8,v*d9*0.45),0.7,t)}e0=C.K()
e0.r=H.OL.gp(0)
e3.O(new C.k(d8*0.8,d9*0.2),d9*0.07,e0)
m=-d8*0.02
for(e0=d9-8,v=e5*6,d1=0;m<d8;){d2=d8*(0.07+x.$0()*0.07)
d3=d9*(0.25+x.$0()*0.4)
t=d9-d3
s=m+d2
$.T()
r=new C.as(A.U,A.T,A.W,A.X,A.V)
r.r=D.bo1.gp(0)
e3.av(new C.a0(m,t,s,t+d3),r)
for(d4=t+6,d5=m+4,t=s-6,s=d1*31;d4<e0;d4+=11)for(r=d4*7,q=d4+6,d6=d5;d6<t;d6+=9)if(A.n.F(s+A.h.R(r)+A.h.R(d6*3)+A.h.bb(v),5)!==0){k=F.ajS.j(0.85)
$.T()
j=new C.as(A.U,A.T,A.W,A.X,A.V)
j.r=k.gp(0)
e3.av(new C.a0(d6,d4,d6+4,q),j)}m+=d2+2;++d1}break}},
ibh(d){if(d<0.36363636363636365)return 7.5625*d*d
if(d<0.7272727272727273){d-=0.5454545454545454
return 7.5625*d*d+0.75}if(d<0.9090909090909091){d-=0.8181818181818182
return 7.5625*d*d+0.9375}d-=0.9545454545454546
return 7.5625*d*d+0.984375},
im_(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new B.fnX(),o=f<=1,n=o?0:e/(f-1),m=o?0:e/(f-1)
o=g/0.5
x=A.h.D((o-m*0.45)/0.55,0,1)
w=g<0.86?1:A.h.D((1-g)/0.14,0,1)
v=new C.e1()
v.cV(e*53+11)
switch(d){case"type":p.f=A.h.bb(g/0.55*f)>e?w:0
break
case"bounce":p.b=-Math.abs(Math.sin(A.h.F(g*2-n*0.5,1)*3.141592653589793))*h*0.5
break
case"wave":p.b=Math.sin(6.283185307179586*g-n*3)*h*0.28
break
case"neon":p.x=p.f=Math.sin(6.283185307179586*g*13+e*7)>0.92?0.25:1
break
case"glitch":u=A.n.F(A.h.bb(g*12),6)===0
p.a=u?Math.sin(e*12.9898+g*100)*h*0.14:0
if(u)p.w=(e&1)===0?A.bd:A.cc
break
case"zoom":p.c=p.d=A.mG.aA(0,x)
p.f=x*w
break
case"rainbow":p.w=new I.pC(1,A.h.F(g*360+e*40,360),0.75,1).jy()
break
case"drop":p.b=-(1-B.ibh(x))*h*4
p.f=A.h.D(x*6,0,1)*w
break
case"fly":p.a=-(1-A.ej.aA(0,x))*i*0.8
p.f=A.h.D(x*4,0,1)*w
break
case"spin":p.e=(1-x)*6.283185307179586
p.c=p.d=x
p.f=w
break
case"flip":p.c=Math.cos(3.141592653589793*(1-A.e6.aA(0,x)))
p.f=A.h.D(x*5,0,1)*w
break
case"jelly":t=Math.sin(6.283185307179586*g*2+e)*0.25
p.c=1+t
p.d=1-t
break
case"shake":o=6.283185307179586*g
p.a=Math.sin(o*30+e*3)*h*0.05
p.b=Math.cos(o*27+e*5)*h*0.05
break
case"float":o=6.283185307179586*g
p.b=Math.sin(o+e*0.8)*h*0.15
p.e=Math.sin(o+e)*0.05
break
case"pulse":p.c=p.d=1+0.18*Math.pow(Math.max(0,Math.sin(6.283185307179586*g*2)),3)
break
case"swing":p.r=-h*0.5
p.e=Math.sin(6.283185307179586*g+n*2)*0.35
break
case"reveal":p.f=A.h.D((A.h.D(o,0,1)-n)*6,0,1)*w
break
case"blur":p.c=p.d=2.4-1.4*A.e6.aA(0,x)
p.f=x*w
break
case"domino":p.e=Math.sin(A.h.D(g*1.6-n*0.6,0,1)*3.141592653589793)*0.9
p.r=h*0.5
break
case"spiral":o=1-x
s=o*3.141592653589793*3
r=o*h*3
p.a=Math.cos(s)*r
p.b=Math.sin(s)*r
p.f=x*w
break
case"cascade":q=Math.pow(Math.sin(3.141592653589793*A.h.F(g*2-n,1)),4)
p.w=C.ap(j,A.c,q)
p.x=q
break
case"wobble":o=6.283185307179586*g*2
p.e=Math.sin(o+e)*0.15
p.c=1+0.05*Math.sin(o+e*2)
break
case"rise":p.b=(1-A.co.aA(0,x))*h*2
p.f=x*w
break
case"scatter":o=1-A.dO.aA(0,x)
p.a=o*(v.ag()-0.5)*i
p.b=o*(v.ag()-0.5)*h*6
p.e=o*(v.ag()-0.5)*6
p.f=w
break}return p},
E_(d,e,f,g){var x=null,w=C.h_(x,A.cK,x,x,x,C.cY(x,x,x,x,x,x,x,x,x,C.o(x,x,g==null?f:x,x,x,x,x,x,x,x,x,e,x,x,A.u,g,1,!0,x,x,x,x,x,x,x,x),d),A.a8,A.cf,x,A.e0,A.cg)
w.f1()
return w},
ihr(d,e,f,g,h,i,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.h.D(i,0,1)
if(j<=0.01)return
x=B.E_(e,f,k,k)
w=x.b
v=-w.c/2
w=w.a.c
w=-w.gb2(w)/2
u=new C.k(v,w)
t=x.b
s=t.c
t=t.a.c
r=new C.a0(v,w,v+s,w+t.gb2(t))
q=new B.fzu(j)
p=new B.fzv(e,f,d,u)
switch(g){case"outline":p.$2(q.$1(h),f*0.07)
break
case"three":t=C.ap(h,A.w,0.55)
t.toString
for(o=9;o>=1;--o){s=C.ap(h,t,o/9)
s.toString
n=o*f
B.E_(e,f,q.$1(s),k).a2(d,new C.k(v+n*0.012,w+n*0.014))}B.E_(e,f,q.$1(h),k).a2(d,u)
break
case"neon":p.$3$blur(q.$2(h,0.9*(0.6+0.4*a0)),f*0.16,new C.h3(A.I,f*0.2))
p.$2(q.$2(h,0.9),f*0.07)
p.$2(q.$2(A.c,0.95),f*0.025)
break
case"gradient":$.T()
m=C.K()
w=r.gaLF()
v=r.gaFM()
t=C.ap(h,A.c,0.45)
t.toString
t=q.$1(t)
s=q.$1(h)
n=C.ap(h,A.ax,0.6)
n.toString
m.sam(C.jL(w,v,C.a([t,s,q.$1(n)],y.O),A.lO,A.x,k))
B.E_(e,f,k,m).a2(d,u)
break
case"sticker":B.E_(e,f,q.$2(A.w,0.3),k).a2(d,u.X(0,new C.k(f*0.04,f*0.06)))
p.$2(q.$1(A.c),f*0.2)
p.$4$blur$shift(q.$1(A.aD),f*0.24,k,A.J)
p.$2(q.$1(A.c),f*0.17)
B.E_(e,f,q.$1(h),k).a2(d,u)
break
case"retro":t=I.a70(h)
l=new I.pC(t.a,A.h.F(I.a70(h).b+150,360),t.c,t.d).jy()
for(o=5;o>=1;--o){t=o*f*0.014
B.E_(e,f,q.$1(l),k).a2(d,new C.k(v+t,w+t))}p.$2(q.$1(A.aD),f*0.05)
B.E_(e,f,q.$1(h),k).a2(d,u)
break
case"gold":$.T()
m=C.K()
m.sam(C.jL(r.gaLF(),r.gaFM(),C.a([q.$1(S.Ov),q.$1(A.cV),q.$1(A.df),q.$1(A.wu),q.$1(A.jw)],y.O),D.dI1,A.x,k))
p.$2(q.$1(A.uF),f*0.06)
B.E_(e,f,k,m).a2(d,u)
break
default:B.E_(e,f,q.$1(h),k).a2(d,u)}},
hKw(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=a5.c
J.bq(a4.save())
x=a6.a
w=a6.b
a4.clipRect(C.hB(new C.a0(0,0,0+x,0+w)),$.la()[1],!0)
B.ixN(a5,a6,a7,a8)
v=x<w?0.9:1
u=b0*x/360*v
v=A.a.i(b3)
if(v.length===0)t=C.a(["\u2026"],y.s)
else{v=new C.mL(v)
t=C.A(v,C.a1(v).k("L.E"))}v=C.a([],y.n)
for(s=t.length,r=0;r<t.length;t.length===s||(0,C.H)(t),++r){q=t[r]
p=q===" "
o=B.E_(p?"n":q,u,a3,a3).b.c
v.push(o*(p?0.7:1))}n=x*0.86
s=y.t
m=C.a([C.a([],s)],y.x)
for(p=y.r,l=0,k=0,j=0;j<t.length;++j){if(t[j]===" "){A.d.gak(m).push(j)
l+=v[j]
k=A.d.gak(m).length
continue}if(l+v[j]>n&&A.d.gak(m).length!==0){i=k>0&&k<A.d.gak(m).length?A.d.fB(A.d.gak(m),k):C.a([],s)
if(i.length!==0){o=A.d.gak(m)
h=A.d.gak(m).length
o.$flags&1&&C.aj(o,18)
C.ka(k,h,o.length,a3,a3)
o.splice(k,h-k)}o=C.A(i,p)
m.push(o)
l=A.d.cL(i,0,new B.h_y(v))
k=0}A.d.gak(m).push(j)
l+=v[j]}g=u*1.15
f=w/2-m.length*g/2+g/2
for(w=x/2,e=0;e<m.length;++e){d=m[e]
a0=w-A.d.cL(d,0,new B.h_z(v))/2
for(s=d.length,p=f+e*g,r=0;r<d.length;d.length===s||(0,C.H)(d),++r,a0=a1){j=d[r]
o=v[j]
a1=a0+o
if(t[j]===" ")continue
a2=B.im_(b1,j,t.length,a7,u,x,a9)
J.bq(a4.save())
a4.translate(a0+o/2+a2.a,p+a2.b)
o=a2.r
if(o!==0)a4.translate(0,o)
a4.rotate(a2.e*180/3.141592653589793,0,0)
o=a2.r
if(o!==0)a4.translate(0,-o)
o=a2.c
if(o===0)o=0.001
h=a2.d
if(h===0)h=0.001
a4.scale(o,h)
o=t[j]
h=a2.w
if(h==null)h=a9
B.ihr(a5,o,u,b2,h,a2.f,a2.x)
a4.restore()}}a4.restore()},
hlu(d,e,f,g,h,i,j,k,l,m){var x=0,w=C.j(y.D),v,u,t,s,r
var $async$hlu=C.e(function(n,o){if(n===1)return C.f(o,w)
for(;;)switch(x){case 0:u=d>=1
t=A.h.R(u?i:i*d)
s=A.h.R(u?i/d:i)
r=A.h.R(3.2*h)
v=B.ajd(Math.max(t,s)*22/360,h,new B.fZc(t,s,r,m,j,l,e,f,g),r,s,k,t)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$hlu,w)},
ft7:function ft7(d,e,f){this.a=d
this.b=e
this.c=f},
h_x:function h_x(d){this.a=d},
fnX:function fnX(){var _=this
_.b=_.a=0
_.d=_.c=1
_.e=0
_.f=1
_.r=0
_.w=null
_.x=0},
fzu:function fzu(d){this.a=d},
fzv:function fzv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
baO:function baO(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
h_y:function h_y(d){this.a=d},
h_z:function h_z(d){this.a=d},
fZc:function fZc(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Y8:function Y8(d){this.a=d},
aul:function aul(d,e,f){var _=this
_.d=$
_.e=d
_.f="bounce"
_.r="solid"
_.w=3
_.x=56
_.z=_.y=0
_.Q=!0
_.as=0
_.at=-1
_.ax=""
_.bv$=e
_.ab$=f
_.c=_.a=null},
con:function con(d,e){this.a=d
this.b=e},
coi:function coi(d){this.a=d},
coj:function coj(d){this.a=d},
coh:function coh(d,e){this.a=d
this.b=e},
cok:function cok(d,e){this.a=d
this.b=e},
col:function col(d){this.a=d},
com:function com(d){this.a=d},
co7:function co7(d){this.a=d},
co8:function co8(d){this.a=d},
co6:function co6(){},
co9:function co9(d,e){this.a=d
this.b=e},
coa:function coa(d,e){this.a=d
this.b=e},
co5:function co5(d,e){this.a=d
this.b=e},
cob:function cob(d,e){this.a=d
this.b=e},
co4:function co4(d,e){this.a=d
this.b=e},
coc:function coc(d,e){this.a=d
this.b=e},
co3:function co3(d,e){this.a=d
this.b=e},
cod:function cod(d,e){this.a=d
this.b=e},
co2:function co2(d,e){this.a=d
this.b=e},
coe:function coe(d){this.a=d},
co1:function co1(d){this.a=d},
cof:function cof(d){this.a=d},
cog:function cog(d){this.a=d},
co0:function co0(d,e){this.a=d
this.b=e},
aHe:function aHe(){},
baY(){var x=0,w=C.j(y.U),v,u=2,t=[],s,r,q
var $async$baY=C.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s=$.hf9
x=7
return C.b(s==null?$.hf9=B.cFJ():s,$async$baY)
case 7:s=e
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
$.hf9=null
throw q
x=6
break
case 3:x=2
break
case 6:case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$baY,w)},
cFJ(){var x=0,w=C.j(y.U),v,u
var $async$cFJ=C.e(function(d,e){if(d===1)return C.f(e,w)
for(;;)switch(x){case 0:u=B
x=3
return C.b($.nF().Ds("assets/data/world110.json",!1),$async$cFJ)
case 3:v=u.i6G(e)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$cFJ,w)},
i6G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=y.j,d=e.a(A.R.aM(0,a1,null)),a0=C.a([],y.h)
for(x=J.aJ(d),w=y.n,v=y.b,u=y.d,t=y.f;x.A();){s=u.a(x.gN(x))
r=C.a([],t)
for(q=J.a2(s),p=J.aJ(e.a(q.h(s,"r")));p.A();){o=p.gN(p)
n=C.a([],v)
for(m=J.aJ(e.a(o));m.A();){l=m.gN(m)
k=J.a2(l)
n.push(C.a([C.d1(k.h(l,0)),C.d1(k.h(l,1))],w))}r.push(n)}p=C.cU(q.h(s,"n"))
n=C.cU(q.h(s,"a"))
m=C.cU(q.h(s,"ct"))
k=C.cU(q.h(s,"sr"))
j=C.d1(q.h(s,"pop"))
i=C.d1(q.h(s,"gdp"))
h=C.cU(q.h(s,"inc"))
g=C.af("^\\d\\.\\s*",!0,!1,!1,!1)
h=C.aTx(h,g,"",0)
g=C.d1(J.t(q.h(s,"c"),0))
q=C.d1(J.t(q.h(s,"c"),1))
f=new B.ad4(p,n,m,k,j,i,h,g,q,r)
f.bD4(q,g,n,m,i,h,p,j,r,k)
a0.push(f)}return new B.ad5(a0)},
fKj(d){if(d>=1e12)return A.h.a7(d/1e12,1)+" trillion"
if(d>=1e9)return A.h.a7(d/1e9,2)+" billion"
if(d>=1e6)return A.h.a7(d/1e6,1)+" million"
if(d>=1000)return A.h.a7(d/1000,1)+" thousand"
return A.h.a7(d,0)},
HY(d){var x,w,v,u=A.n.v(A.h.R(d))
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&A.n.F(x-w,3)===0)v+=","
v+=u[w]}return v.charCodeAt(0)==0?v:v},
ad4:function ad4(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.ay=_.ax=_.at=_.as=_.Q=_.z=$},
ad5:function ad5(d){this.a=d},
vS:function vS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
QC:function QC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
yO:function yO(d,e,f){this.a=d
this.b=e
this.c=f},
QB:function QB(d){this.a=0
this.b=d
this.c=0},
i8C(d,e,f){return $.i8D.bX(0,d+"|"+C.v(e)+"|"+f.m(),new B.doh(d,e,f))},
X7:function X7(d){this.a=d},
aG6:function aG6(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=15
_.y=10
_.z=1
_.as=_.Q=0
_.ay=_.ax=_.at=null
_.db=_.cy=_.cx=_.CW=_.ch=!0
_.dx=!1
_.dy=14
_.fr=172
_.fx=null
_.fy=h
_.go=1
_.id=i
_.k1=!1
_.hk$=j
_.ml$=k
_.fo$=l
_.hl$=m
_.bv$=n
_.ab$=o
_.c=_.a=null},
e6t:function e6t(d){this.a=d},
e6u:function e6u(d){this.a=d},
e6s:function e6s(d,e){this.a=d
this.b=e},
e6v:function e6v(d){this.a=d},
e6r:function e6r(d){this.a=d},
e6w:function e6w(d){this.a=d},
e6p:function e6p(d){this.a=d},
e6q:function e6q(d,e,f){this.a=d
this.b=e
this.c=f},
e6o:function e6o(d){this.a=d},
e6n:function e6n(){},
e6m:function e6m(d){this.a=d},
e6P:function e6P(d,e){this.a=d
this.b=e},
e6Q:function e6Q(d,e){this.a=d
this.b=e},
e6E:function e6E(d){this.a=d},
e6F:function e6F(d){this.a=d},
e6D:function e6D(d){this.a=d},
e6G:function e6G(d){this.a=d},
e6x:function e6x(d,e){this.a=d
this.b=e},
e6y:function e6y(d){this.a=d},
e6R:function e6R(d,e){this.a=d
this.b=e},
e6C:function e6C(d,e){this.a=d
this.b=e},
e6V:function e6V(d){this.a=d},
e6O:function e6O(d){this.a=d},
e6W:function e6W(d,e){this.a=d
this.b=e},
e6N:function e6N(d,e){this.a=d
this.b=e},
e6X:function e6X(d){this.a=d},
e6M:function e6M(d,e){this.a=d
this.b=e},
e6Y:function e6Y(d){this.a=d},
e6L:function e6L(d,e){this.a=d
this.b=e},
e6Z:function e6Z(d){this.a=d},
e6K:function e6K(d,e){this.a=d
this.b=e},
e7_:function e7_(d){this.a=d},
e6J:function e6J(d,e){this.a=d
this.b=e},
e70:function e70(d){this.a=d},
e6I:function e6I(d){this.a=d},
e71:function e71(d){this.a=d},
e6H:function e6H(d){this.a=d},
e6S:function e6S(d){this.a=d},
e6B:function e6B(d){this.a=d},
e6T:function e6T(d){this.a=d},
e6A:function e6A(d){this.a=d},
e6U:function e6U(d){this.a=d},
e6z:function e6z(d){this.a=d},
e6l:function e6l(){},
e6k:function e6k(d){this.a=d},
e6j:function e6j(d){this.a=d},
biO:function biO(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.a=p},
doh:function doh(d,e,f){this.a=d
this.b=e
this.c=f},
doi:function doi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aOq:function aOq(){},
aOr:function aOr(){},
ahe(d,e,f,g,h){return new B.bxA(d,e,f,g,h)},
bxA:function bxA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fuK:function fuK(){},
fuL:function fuL(){},
fuM:function fuM(){},
fuN:function fuN(){},
fuO:function fuO(){},
fuP:function fuP(){},
fuQ:function fuQ(){},
Yb:function Yb(d){this.a=d},
bob:function bob(){this.d=$
this.c=this.a=null},
eRS:function eRS(){},
eRT:function eRT(){},
eRP:function eRP(d){this.a=d},
eRQ:function eRQ(d){this.a=d},
eRO:function eRO(d){this.a=d},
eRR:function eRR(){},
eRN:function eRN(d,e){this.a=d
this.b=e},
eRM:function eRM(d){this.a=d},
i94(){var x,w,v=y.n,u=C.a([],v)
for(x=0;x<260;++x){w=new C.e1()
w.cV(x)
u.push(w.ag()*3.141592653589793*2)}v=C.a([],v)
for(x=0;x<260;++x){w=new C.e1()
w.cV(x+900)
v.push(2.2+w.ag())}return new B.bnZ(new C.cA(null,y.z),new B.QB(A.d6),A.J,A.aw,u,v,$,A.bC,0,C.a([],y.X),null,null)},
i96(d){return d===0?0:30+150*Math.sqrt(d/30.1)},
i95(d){return 1.5+1.6*Math.log(d.d/1000+1)},
hzH(d,e,f){return $.i9I.bX(0,d+"|"+C.v(e)+"|"+f.m(),new B.fbZ(d,e,f))},
XX:function XX(d){this.a=d},
bnZ:function bnZ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.d=d
_.e=e
_.f=0
_.r=30
_.w=1
_.x=f
_.y=1
_.Q=_.z=null
_.ay=_.ax=_.at=_.as=!0
_.ch=g
_.CW=h
_.cx=i
_.hk$=j
_.ml$=k
_.fo$=l
_.hl$=m
_.bv$=n
_.ab$=o
_.c=_.a=null},
eKc:function eKc(d,e){this.a=d
this.b=e},
eKn:function eKn(d,e){this.a=d
this.b=e},
eKo:function eKo(d,e){this.a=d
this.b=e},
eKk:function eKk(d){this.a=d},
eKl:function eKl(d){this.a=d},
eKm:function eKm(d){this.a=d},
eKp:function eKp(d){this.a=d},
eKj:function eKj(d){this.a=d},
eKq:function eKq(d,e){this.a=d
this.b=e},
eKr:function eKr(d){this.a=d},
eKi:function eKi(d,e){this.a=d
this.b=e},
eKs:function eKs(d){this.a=d},
eKh:function eKh(d,e){this.a=d
this.b=e},
eKt:function eKt(d){this.a=d},
eKg:function eKg(d){this.a=d},
eKu:function eKu(d){this.a=d},
eKf:function eKf(d){this.a=d},
eKv:function eKv(d){this.a=d},
eKe:function eKe(d){this.a=d},
eKw:function eKw(d){this.a=d},
eKd:function eKd(d){this.a=d},
eKb:function eKb(){},
eKa:function eKa(){},
eK9:function eK9(d){this.a=d},
eK8:function eK8(d){this.a=d},
bvC:function bvC(d,e){this.b=d
this.a=e},
fbZ:function fbZ(d,e,f){this.a=d
this.b=e
this.c=f},
fc_:function fc_(){},
fc0:function fc0(){},
X8:function X8(d){this.a=d},
aG7:function aG7(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.d="drop"
_.e=d
_.r=_.f=!1
_.w=0.4
_.x=!1
_.y=0
_.z=e
_.Q=f
_.as=g
_.at=50
_.ax=0.5
_.ay=7
_.ch=2
_.CW=!1
_.cx=h
_.cy=i
_.db=j
_.dx=""
_.dy=0
_.hk$=k
_.ml$=l
_.fo$=m
_.hl$=n
_.bv$=o
_.ab$=p
_.c=_.a=null},
e75:function e75(){},
e7y:function e7y(){},
e7k:function e7k(d,e){this.a=d
this.b=e},
e7b:function e7b(d,e){this.a=d
this.b=e},
e7l:function e7l(d){this.a=d},
e7a:function e7a(d){this.a=d},
e7m:function e7m(d){this.a=d},
e7j:function e7j(d){this.a=d},
e7q:function e7q(d){this.a=d},
e7i:function e7i(d){this.a=d},
e7r:function e7r(d){this.a=d},
e7h:function e7h(d,e){this.a=d
this.b=e},
e7s:function e7s(d){this.a=d},
e7t:function e7t(d){this.a=d},
e7g:function e7g(d,e){this.a=d
this.b=e},
e7u:function e7u(d){this.a=d},
e7f:function e7f(d,e){this.a=d
this.b=e},
e7v:function e7v(d){this.a=d},
e7e:function e7e(d,e){this.a=d
this.b=e},
e7w:function e7w(d){this.a=d},
e7d:function e7d(d,e){this.a=d
this.b=e},
e7x:function e7x(d){this.a=d},
e7c:function e7c(d){this.a=d},
e7n:function e7n(d){this.a=d},
e79:function e79(d){this.a=d},
e7o:function e7o(d){this.a=d},
e78:function e78(d){this.a=d},
e7p:function e7p(d){this.a=d},
e77:function e77(d){this.a=d},
e74:function e74(d){this.a=d},
e73:function e73(){},
e76:function e76(d,e){this.a=d
this.b=e},
e72:function e72(d){this.a=d},
bdW:function bdW(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
XR:function XR(d){this.a=d},
bnW:function bnW(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=1
_.f=5
_.hk$=e
_.ml$=f
_.fo$=g
_.hl$=h
_.bv$=i
_.ab$=j
_.c=_.a=null},
eCy:function eCy(d,e){this.a=d
this.b=e},
eCz:function eCz(d,e){this.a=d
this.b=e},
eCx:function eCx(d,e){this.a=d
this.b=e},
eCA:function eCA(d,e){this.a=d
this.b=e},
eCw:function eCw(d,e){this.a=d
this.b=e},
bva:function bva(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
fa7:function fa7(d){this.a=d},
aOs:function aOs(){},
bAV:function bAV(){},
aOX:function aOX(){},
bB4:function bB4(){},
aP_:function aP_(){},
bB6:function bB6(){},
i92(){var x,w,v,u=C.a([],y.A),t=C.a([],y.g)
for(x=0;x<150;++x){w=new C.e1()
w.cV(x)
w=w.ag()
v=new C.e1()
v.cV(x+500)
t.push(new C.k(w,v.ag()))}return new B.bmB(new C.cA(null,y.z),new B.QB(A.d6),u,A.aw,t,$,A.bC,0,C.a([],y.X),null,null)},
Ra:function Ra(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
Wb:function Wb(d){this.a=d},
bmB:function bmB(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=d
_.e=e
_.f=0
_.r=10
_.y=_.x=_.w=!0
_.z=f
_.Q=g
_.as=0
_.at=h
_.hk$=i
_.ml$=j
_.fo$=k
_.hl$=l
_.bv$=m
_.ab$=n
_.c=_.a=null},
dPb:function dPb(){},
dP_:function dP_(){},
dP0:function dP0(d,e){this.a=d
this.b=e},
dP1:function dP1(d,e){this.a=d
this.b=e},
dOZ:function dOZ(d){this.a=d},
dOY:function dOY(d){this.a=d},
dP3:function dP3(d){this.a=d},
dOX:function dOX(d,e){this.a=d
this.b=e},
dP4:function dP4(d){this.a=d},
dOW:function dOW(d){this.a=d},
dP5:function dP5(d){this.a=d},
dOV:function dOV(d){this.a=d},
dP6:function dP6(d){this.a=d},
dOU:function dOU(d){this.a=d},
dP7:function dP7(d){this.a=d},
dOT:function dOT(d){this.a=d},
dP8:function dP8(d){this.a=d},
dOS:function dOS(d){this.a=d},
dP9:function dP9(d){this.a=d},
dOR:function dOR(d){this.a=d},
dPa:function dPa(d){this.a=d},
dOQ:function dOQ(d){this.a=d},
dP2:function dP2(d){this.a=d},
dOP:function dOP(d){this.a=d},
bdi:function bdi(d,e){this.b=d
this.a=e},
agS:function agS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
X6:function X6(d){this.a=d},
bn5:function bn5(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u){var _=this
_.d=d
_.e=e
_.f=2
_.r=3.2
_.w=0
_.x=!1
_.z=_.y=!0
_.Q="spiral"
_.as=0.75
_.at=0
_.ax=1
_.ay=f
_.ch=!1
_.CW=g
_.cx=h
_.cy=i
_.db=j
_.dx=k
_.dy=l
_.fr=m
_.fx=n
_.fy=o
_.hk$=p
_.ml$=q
_.fo$=r
_.hl$=s
_.bv$=t
_.ab$=u
_.c=_.a=null},
e65:function e65(d){this.a=d},
e5W:function e5W(d,e){this.a=d
this.b=e},
e5X:function e5X(d,e){this.a=d
this.b=e},
e5V:function e5V(d,e){this.a=d
this.b=e},
e5Y:function e5Y(d){this.a=d},
e5U:function e5U(d){this.a=d},
e5Z:function e5Z(d){this.a=d},
e5T:function e5T(d,e){this.a=d
this.b=e},
e6_:function e6_(d){this.a=d},
e5S:function e5S(d,e){this.a=d
this.b=e},
e60:function e60(d){this.a=d},
e5R:function e5R(d,e){this.a=d
this.b=e},
e61:function e61(d){this.a=d},
e5Q:function e5Q(d,e){this.a=d
this.b=e},
e62:function e62(d){this.a=d},
e5P:function e5P(d){this.a=d},
e63:function e63(d){this.a=d},
e5O:function e5O(d){this.a=d},
e64:function e64(d){this.a=d},
e5N:function e5N(d){this.a=d},
biG:function biG(d,e){this.b=d
this.a=e},
dnr:function dnr(d){this.a=d},
XM:function XM(d){this.a=d},
bnV:function bnV(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f="seasons"
_.w=_.r=0
_.x=!0
_.y=1
_.z=23.4
_.Q=!0
_.as=0
_.hk$=f
_.ml$=g
_.fo$=h
_.hl$=i
_.bv$=j
_.ab$=k
_.c=_.a=null},
ezA:function ezA(d,e){this.a=d
this.b=e},
ezB:function ezB(d){this.a=d},
ezz:function ezz(d){this.a=d},
ezC:function ezC(d){this.a=d},
ezy:function ezy(d){this.a=d},
ezD:function ezD(d){this.a=d},
ezx:function ezx(d){this.a=d},
ezE:function ezE(d){this.a=d},
ezw:function ezw(d){this.a=d},
ezF:function ezF(d){this.a=d},
ezv:function ezv(d,e){this.a=d
this.b=e},
ezG:function ezG(d){this.a=d},
ezu:function ezu(d,e){this.a=d
this.b=e},
ezH:function ezH(d){this.a=d},
ezt:function ezt(d,e){this.a=d
this.b=e},
ezI:function ezI(d){this.a=d},
ezs:function ezs(d,e){this.a=d
this.b=e},
bun:function bun(d,e){this.b=d
this.a=e},
aO_:function aO_(){},
bAM:function bAM(){},
aOp:function aOp(){},
bAU:function bAU(){},
aOV:function aOV(){},
bB3:function bB3(){},
fXK(d,e,f){return B.iuN(d,e,f)},
iuN(d,e,f){var x=0,w=C.j(y.w),v,u=2,t=[],s,r,q,p,o,n,m
var $async$fXK=C.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=C.i1([d],f)
p=(self.URL||self.webkitURL).createObjectURL(s)
p.toString
r=p
o=C.ni(r)
o.download=e
p=o.style
p.display="none"
q=o
p=document.body
if(p!=null)p.appendChild(q).toString
J.I0(q)
x=7
return C.b(C.bO(A.jh,null,y.H),$async$fXK)
case 7:J.m7(q);(self.URL||self.webkitURL).revokeObjectURL(r)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$fXK,w)}},D,E,F,A3,H,K,S,A4,T,L,I,A5,A6
J=c[1]
C=c[0]
A=c[2]
U=c[279]
V=c[134]
W=c[312]
X=c[93]
M=c[189]
Y=c[198]
N=c[270]
Z=c[59]
O=c[180]
P=c[133]
G=c[191]
Q=c[149]
R=c[190]
A_=c[164]
A0=c[178]
A1=c[172]
A2=c[255]
B=a.updateHolder(c[33],B)
D=c[3]
E=c[44]
F=c[151]
A3=c[145]
H=c[304]
K=c[289]
S=c[169]
A4=c[238]
T=c[195]
L=c[146]
I=c[62]
A5=c[313]
A6=c[111]
B.boT.prototype={}
B.Ru.prototype={
ga_(d){return this.d}}
B.XY.prototype={
S(){var x=C.a([],y.G),w=C.a([],y.Z)
return new B.bo_(new C.cA(null,y.z),x,w,A.d6,A.bC,D.GW,null,null)}}
B.bo_.prototype={
b3f(d,e){var x,w,v,u=this
if(u.ch)x=!e&&u.y-u.CW<120
else x=!0
if(x)return
u.CW=u.y
x=u.c
x.toString
w=A.n.D(A.h.bb((1-d.b/(C.aH(x,null,y.m).w.a.b*0.7))*10),0,9)
v=D.aDw[A.n.F(w,5)]+12*A.n.aq(w,5)+12
switch(u.z){case"glow":B.mJ("synth",v,420,0.3)
break
case"rainbow":B.mJ("bell",v,700,0.35)
break
case"stars":B.mJ("pluck",v+12,400,0.4)
break
case"sparks":E.dI(2400+u.r.aL(2000),"",60,0,0.18,"noise")
break
default:E.dI(110+u.r.aL(60),"",140,0,0.22,"noise")}},
cfz(d){return this.b3f(d,!1)},
a1(){var x,w=this
w.a3()
x=w.qm(new B.eKX(w))
x.fZ(0)
w.w!==$&&C.aW()
w.w=x},
t(){var x=this.w
x===$&&C.d()
x.t()
this.bAC()},
gb4Y(){var x=this.Q
return x<0?new I.pC(1,A.h.F(this.y*0.18,360),0.85,1).jy():D.Ee[x]},
aVv(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.gb4Y(),k=m.z
if(k==="fire")x=5
else x=k==="sparks"?4:1
for(k=m.f,w=m.r,v=d.a,u=d.b+0,t=0;t<x;++t){s=w.ag()*3.141592653589793*2
switch(m.z){case"fire":r=w.ag()
q=m.as
p=w.ag()
o=w.ag()
n=C.ap(A.bv,A.aA,w.ag())
n.toString
k.push(new B.Ru(new C.k(v+(r-0.5)*q,u),new C.k((p-0.5)*40,-60-o*120),n,m.as*(0.3+w.ag()*0.4),m.y,700+w.aL(500)))
break
case"sparks":r=Math.cos(s)
q=Math.sin(s)
p=40+w.ag()*200
o=C.ap(l,A.c,w.ag()*0.6)
o.toString
k.push(new B.Ru(d,new C.k(r*p,q*p),o,1.5+w.ag()*3,m.y,600+w.aL(600)))
break
default:r=Math.cos(s)
q=Math.sin(s)
p=10+w.ag()*40
k.push(new B.Ru(d,new C.k(r*p,q*p),l,1.2+w.ag()*1.8,m.y,500))}}},
b1O(d,e){var x,w,v,u,t,s=this
s.ay=!0
x=s.z
if(x==="glow"||x==="rainbow"||x==="stars"){w=s.gb4Y()
v=s.as
u=s.Q<0||s.z==="rainbow"
t=C.a([],y.g)
s.ax=new B.boT(t,x,w,v,u)
t.push(e)
t=s.ax
t.toString
s.e.push(t)}s.aVv(e)
s.b3f(e,!0)
s.l(new B.eKy())},
b1N(){this.ax=null
this.l(new B.eKx())},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.p,m=C.a([C.aK(o,o,o,o,D.oN,o,o,o,new B.eKH(p,d),o,o,o,o,"Share",o)],n),l=p.e,k=C.a([C.b4(o,o,o,new B.bvF(l,p.f,p.y,p.at,o),A.aw)],n)
if(!p.ay&&l.length===0)k.push(D.bgz)
l=C.ax(A.c_,new C.an(A.a0,o,A.b_,A.t,k,o),A.y,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.eKI(p),new B.eKJ(p),new B.eKN(p),o,o,o,o,o,o,o,o,o,new B.eKO(p),new B.eKP(p),o,o,o,!1,A.a3)
k=C.a([],n)
for(x=0;x<5;++x){w=D.ddl[x]
k.push(new B.e_(w.b,p.z===w.a,new B.eKQ(p,w),w.c,A.cc,o))}v=C.a([new B.Gt(A.c,p.Q<0,new B.eKR(p),!0,o)],n)
for(u=0;u<8;++u)v.push(new B.Gt(D.Ee[u],p.Q===u,new B.eKS(p,u),!1,o))
t=p.as
t=B.j6(A.cc,A.n.v(A.h.R(t)),"Size",36,4,new B.eKT(p),t)
s=p.ch
r=s?M.mp:R.rd
r=C.a([new B.e_("Sound",s,new B.eKU(p),r,A.cc,o),new B.fL(A.pO,"Undo",new B.eKK(p),A.c,o),new B.fL(D.xa,"Clear",new B.eKL(p),A.c7,o)],n)
for(x=0;x<4;++x){q=D.dwP[x]
r.push(new B.Gt(q,p.at.B(0,q),new B.eKM(p,q),!1,o))}return B.lW(A.cc,m,"Draw with your finger. Pick a brush: Glow leaves a neon line, Rainbow changes colour as you draw, Stars stamps little stars, Sparks and Fire throw live light that fades away.\n\nUndo removes your last line, Clear starts again, and Share saves a picture of your art.",new C.dS(l,p.d),"SPARK PAINTER",C.x(C.a([new B.fk(k,"BRUSH",o),new B.fk(v,"COLOUR",o),t,new B.fk(r,o,o)],n),A.m,o,A.e,A.O,0,A.p))}}
B.bvF.prototype={
a2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
$.T()
x=C.K()
w=a1.e
x.r=w.gp(w)
a3.av(new C.a0(0,0,0+a4.a,0+a4.b),x)
for(x=a1.b,w=x.length,v=y.v,u=0;u<x.length;x.length===w||(0,C.H)(x),++u){t=x[u]
s=t.a
r=s.length
if(r===0)continue
switch(t.b){case"glow":r=$.T()
q=C.a([],v)
p=new C.aG(r.r,A.ai,a2,a2,q)
q.push(new C.b0(A.d.gH(s).a,A.d.gH(s).b))
p.aa()
for(r=C.U(s),o=r.k("i9<1>"),n=new C.i9(s,1,a2,o),n.my(s,1,a2,r.c),n=new C.bN(n,n.gI(0),o.k("bN<ak.E>")),o=o.k("ak.E");n.A();){r=n.d
if(r==null)r=o.a(r)
r=new C.aq(r.a,r.b)
q.push(r)
m=p.f
if(m!=null)r.ai(m)
p.aa()}if(s.length===1){s=A.d.gH(s)
$.T()
r=new C.as(A.U,A.T,A.W,A.X,A.V)
r.r=t.c.gp(0)
a3.O(s,t.d/2,r)}$.T()
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.b=A.ab
s.d=A.bF
s.e=A.dM
r=t.d
s.c=r*2.2
q=t.c
s.r=q.j(0.45).gp(0)
s.y=new C.h3(A.I,r)
a3.ae(p,s)
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.b=A.ab
s.d=A.bF
s.e=A.dM
s.c=r
s.r=q.gp(0)
a3.ae(p,s)
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.b=A.ab
s.d=A.bF
s.e=A.dM
s.c=r*0.35
s.r=A.c.j(0.85).gp(0)
a3.ae(p,s)
break
case"rainbow":for(r=t.d,l=1;l<s.length;++l){k=new I.pC(1,A.n.F(l*5,360),0.85,1).jy()
q=s[l-1]
o=s[l]
$.T()
n=new C.as(A.U,A.T,A.W,A.X,A.V)
n.c=r
n.d=A.bF
n.r=k.gp(0)
a3.ah(q,o,n)}break
case"stars":for(q=t.d,o=q*2.1,n=t.c,m=t.e,q*=0.9,j=a2,i=0,h=0,g=0;g<s.length;s.length===r||(0,C.H)(s),++g,j=f){f=s[g]
if(j!=null){e=f.a-j.a
d=f.b-j.b
i+=Math.sqrt(e*e+d*d)}e=A.d.gH(s)
if(e.a===f.a&&e.b===f.b||i>o){a0=h+1
e=m?new I.pC(1,A.n.F(a0*23,360),0.7,1).jy():n
a1.cbT(a3,f,q,h*0.5,e)
h=a0
i=0}}break}}for(x=a1.c,w=x.length,v=a1.d,u=0;u<x.length;x.length===w||(0,C.H)(x),++u){f=x[u]
h=A.h.D((v-f.e)/f.f,0,1)
s=f.a
$.T()
r=new C.as(A.U,A.T,A.W,A.X,A.V)
r.r=f.c.j((1-h)*0.9).gp(0)
r.y=K.a2q
a3.O(s,f.d*(1-0.6*h)+1,r)}},
cbT(d,e,f,g,h){var x,w,v,u,t,s,r,q=$.T(),p=C.a([],y.v),o=new C.aG(q.r,A.ai,null,null,p)
for(q=e.a,x=e.b,w=f*0.45,v=0;v<10;++v){u=(v&1)===0?f:w
t=g+v*3.141592653589793/5-1.5707963267948966
s=q+Math.cos(t)*u
r=x+Math.sin(t)*u
if(v===0){s=new C.b0(s,r)
p.push(s)
r=o.f
if(r!=null)s.ai(r)
o.aa()}else{s=new C.aq(s,r)
p.push(s)
r=o.f
if(r!=null)s.ai(r)
o.aa()}}o.E(new C.by())
$.T()
q=C.K()
q.r=h.j(0.4).gp(0)
q.y=A.kU
d.ae(o,q)
q=C.K()
q.r=h.gp(0)
d.ae(o,q)},
aH(d){return!0}}
B.aP0.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.b9V.prototype={
C(d){var x,w=this,v=null,u=w.c,t=F.aLo.h(0,u)
$.aum=t==null?"music":t
t=w.d
x=y.p
u=C.a([C.aK(v,v,v,v,A3.n5,v,v,v,new B.cD9(d),v,v,v,v,v,v),C.E(C.c(u,v,1,A.a2,v,v,v,C.o(v,v,t,v,v,v,v,v,v,v,v,14.5,v,v,A.u,v,v,!0,v,1.6,v,v,v,v,v,v),v,v,v),1)],x)
A.d.u(u,w.w)
u.push(C.aK(v,v,v,v,C.W(A.Dv,t,v,v,v,22),v,v,v,new B.cDa(w,d),v,v,v,v,"How to play",v))
x=C.a([new C.C(D.bLk,C.B(u,A.m,v,A.e,A.j,0,v,v),v),C.E(w.f,1)],x)
x.push(C.r(v,w.r,A.f,v,v,new C.q(F.Cp,v,new C.bD(new C.az(A.c.j(0.08),1,A.r,-1),A.a1,A.a1,A.a1),v,v,v,A.o),v,v,v,v,A.CQ,v,v,1/0))
return C.cd(v,A.c4,C.bo(!0,C.x(x,A.m,v,A.e,A.j,0,A.p),!0,!1,A.af,!0,!0),v,!1,!1,v,v)}}
B.e_.prototype={
C(d){var x,w,v,u=this,t=null,s=C.p(999),r=u.d,q=r?u.r.j(0.22):A.c.j(0.06),p=r?u.r:A.c.j(0.12)
p=C.M(p,A.r,r?1.6:1)
x=y.p
w=C.a([],x)
v=u.f
if(v!=null)A.d.u(w,C.a([C.W(v,r?u.r:A.aR,t,t,t,16),A.eh],x))
w.push(C.c(u.c,t,t,t,t,t,t,C.o(t,t,r?A.c:A.ae,t,t,t,t,t,t,t,t,12,t,t,A.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
return new C.C(F.nH,C.ax(t,C.db(t,C.B(w,A.m,t,A.e,A.O,0,t,t),t,t,A.b4,new C.q(q,t,p,s,t,t,A.o),A.eR,t,t,t,t,A.hj,t,t,t),A.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.cD5(u),t,t,t,t,t,t,!1,A.a3),t)}}
B.fk.prototype={
C(d){var x=null,w=C.a([],y.p),v=this.d
if(v!=null)w.push(new C.a6(54,x,C.c(v,x,x,x,x,x,x,C.o(x,x,A.c.j(0.45),x,x,x,x,x,x,x,x,10.5,x,x,A.u,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x),x))
w.push(C.E(C.cf(C.B(this.c,A.m,x,A.e,A.j,0,x,x),A.t,x,A.y,x,x,x,x,x,A.aK),1))
return new C.C(A.cw,C.B(w,A.m,x,A.e,A.j,0,x,x),x)}}
B.b9W.prototype={
C(d){var x,w,v=this,u=null,t=C.c(v.c,u,u,u,u,u,u,C.o(u,u,A.c.j(0.7),u,u,u,u,u,u,u,u,11.5,u,u,A.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),s=v.w
s=C.ac4(d).bgj(s,A.bB,s.j(0.2),s,3.5)
x=v.f
w=v.r
s=C.E(C.Zz(C.lA(u,u,u,u,w,x,u,v.e,A.h.D(v.d,x,w)),s),1)
return new C.a6(u,34,C.B(C.a([new C.a6(78,u,t,u),s,new C.a6(38,u,C.c(v.x,u,u,u,u,u,u,A.LE,A.dJ,u,u),u)],y.p),A.m,u,A.e,A.j,0,u,u),u)}}
B.fL.prototype={
C(d){var x=this,w=null,v=x.f,u=v.j(0.12)
return new C.C(F.nH,C.aI(!1,A.a4,!0,C.p(12),C.aM(!1,C.p(12),!0,new C.C(A4.anC,C.B(C.a([C.W(x.c,v,w,w,w,17),A.eh,C.c(x.d,w,w,w,w,w,w,C.o(w,w,v,w,w,w,w,w,w,w,w,12,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),A.m,w,A.e,A.O,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new B.cD4(x),w,w,w,w,w,w,w),A.f,u,0,w,w,w,w,w,A.aj),w)}}
B.Gt.prototype={
C(d){var x,w=this,v=null,u=w.d,t=u?34:28,s=u?34:28,r=w.f,q=r?v:w.c
r=r?D.fGE:v
x=u?A.c:A.aX
x=C.M(x,A.r,u?2.5:1)
return C.ax(v,C.db(v,v,v,v,A.b4,new C.q(q,v,x,v,u?C.a([new C.ad(0,A.I,w.c.j(0.6),A.J,10)],y.V):v,r,A.a6),A.h2,v,s,v,D.ann,v,v,v,t),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new B.cDb(w),v,v,v,v,v,v,!1,A.a3)}}
B.nW.prototype={
Vh(d,e){var x=C.dr()
x.sf3(C.cG(C.dG(0,0,0,d,0,0),new B.cD6(this,x,e)))
this.hl$.push(x.bk())},
mx(){var x=this,w=x.qm(new B.cD8(x))
w.fZ(0)
x.hk$!==$&&C.aW()
x.hk$=w}}
B.chH.prototype={
LF(d){var x=this.c
x.qf(d&255)
x.qf(A.n.aI(d,8)&255)},
xQ(d,e,f,g,h,i){var x=this,w=x.c
w.K(0,D.cCJ)
x.LF(i)
w.qf(255)
w.qf(0)
w.qf(44)
x.LF(d)
x.LF(e)
x.LF(f)
x.LF(g)
w.qf(0)
w.qf(8)
x.c6q(h)
w.qf(0)},
cN6(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=k.b
for(x=i,w=j,v=-1,u=-1,t=0;t<i;++t){s=t*j
for(r=0;r<j;++r){q=s+r
if(d[q]!==e[q]){if(r<w)w=r
if(r>v)v=r
if(t<x)x=t
if(t>u)u=t}}}if(v<0){k.xQ(0,0,1,1,new Uint8Array(C.c7(D.cwC)),f)
return}p=v-w+1
o=u-x+1
n=new Uint8Array(p*o)
for(t=0;t<o;++t){s=(x+t)*j+w
for(q=t*p,r=0;r<p;++r){m=s+r
l=e[m]
m=l===d[m]?255:l
n[q+r]=m}}k.xQ(w,x,p,o,n,f)},
c6q(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j={},i=new Int32Array(5003)
A.i4.h5(i,0,5003,-1)
x=new Int32Array(5003)
j.a=9
j.b=j.c=0
w=new Uint8Array(255)
j.d=0
v=new B.chJ(j,this,w)
u=new B.chI(j,v)
u.$1(256)
t=d[0]
A:for(s=d.length,r=258,q=1;q<s;++q){p=d[q]
o=(p<<12>>>0)+t
n=(p<<4^t)>>>0
m=i[n]
if(m===o){t=x[n]
continue A}if(m>=0){l=n===0?1:5003-n
do{n-=l
if(n<0)n+=5003
m=i[n]
if(m===o){t=x[n]
continue A}}while(m>=0)}u.$1(t)
if(r===4096){u.$1(256)
j.a=9
A.i4.h5(i,0,5003,-1)
r=258}else{m=j.a
if(r>=A.n.dJ(1,m))j.a=m+1
k=r+1
x[n]=r
i[n]=o
r=k}t=p}u.$1(t)
u.$1(257)
if(j.b>0)v.$1(j.c&255)
s=j.d
if(s>0){m=this.c
m.qf(s)
m.K(0,C.vT(w,0,j.d))}}}
B.fnX.prototype={}
B.baO.prototype={
a2(d,e){var x=this
B.hKw(d,e,x.b,x.f,x.r,x.w,x.d,x.e,x.c)},
aH(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||d.e!==x.e||d.f!==x.f||!d.r.B(0,x.r)||d.w!==x.w}}
B.Y8.prototype={
S(){return new B.aul(new C.aw(new C.bi("NGMY",A.b8,A.aN),$.aA()),null,null)}}
B.aul.prototype={
gKq(){var x,w=this,v=w.d
if(v===$){x=C.bs(null,C.dG(0,0,0,3200,0,0),null,1,null,w)
x.dB(0)
w.d!==$&&C.bE()
w.d=x
v=x}return v},
gu9(){var x=D.Ee[this.w]
return x},
a1(){this.a3()
var x=this.gKq()
x.ds()
x.e9$.K(0,this.gceU())},
ceV(){var x,w,v,u,t,s,r,q=this,p=q.gKq().x
p===$&&C.d()
x=q.e.a.a
w=Math.max(1,(x.length===0?A.mx:new C.mL(x)).gI(0))
if(q.Q&&p>=q.as)for(x=w-1,v=w<=1,u=0;u<w;++u){t=q.f
s=t==="type"
if(s)r=u/w/1.8
else r=v?0:u/x*0.45
if(q.as<r&&p>=r)if(s)E.dI(1500,"",35,0,0.18,"square")
else if(t==="glitch")E.dI(400+u*60,"",70,0,0.2,"square")
else{t=t==="neon"?"synth":"pluck"
B.mJ(t,D.aCo[A.n.F(u,8)]+12,450,0.35)}}q.as=p},
t(){this.gKq().t()
var x=this.e
x.W$=$.aA()
x.V$=0
this.bxd()},
brY(d){var x
this.l(new B.con(this,d))
x=this.gKq()
x.il(0,0)
x.dB(0)},
a65(){var x=0,w=C.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$a65=C.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.at>=0){x=1
break}s.l(new B.coi(s))
u=4
o=s.e
n=A.a.i(o.a.a)
if(n.length===0)n="title"
m=C.af("[^A-Za-z0-9_-]+",!0,!1,!1,!1)
r=C.aE(n,m,"_")
o=o.a.a
n=s.f
m=s.r
l=s.y
k=s.gu9()
j=s.x
x=7
return C.b(B.hlu(D.a7z[s.z].b,l,k,j,20,1080,n,new B.coj(s),m,o),$async$a65)
case 7:q=e
if(J.aa(q)===0){o=C.bd("empty")
throw C.V(o)}x=8
return C.b(B.aT0(q,r),$async$a65)
case 8:p=e
if(s.c!=null)s.l(new B.cok(s,p))
u=2
x=6
break
case 4:u=3
h=t.pop()
if(s.c!=null)s.l(new B.col(s))
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new B.com(s))
case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$a65,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.at(new C.h7(D.a7z[l.z].b,C.bB(C.p(22),new C.dS(C.c9(l.gKq(),new B.co7(l),k),k),A.ap),k),k,k,k),i=A.c.j(0.06)
i=C.aQ(k,A.M,!1,k,!0,A.t,k,C.aS(),l.e,k,k,k,k,k,2,C.bC(k,new C.b8(4,C.p(14),A.a1),k,k,k,k,"",k,!0,k,k,k,k,k,k,i,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,G.LT,"Type your title",k,k,k,k,k,!0,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),A.y,!0,k,!0,k,!1,k,A.am,k,k,k,k,k,k,k,28,k,1,k,k,!1,"\u2022",k,new B.co8(l),k,k,k,!1,k,k,!1,k,!0,k,A.ag,k,k,k,k,k,k,k,k,k,k,k,A.ha,!0,A.a8,k,A.as,k,k,k,k)
x=y.p
w=C.a([],x)
for(v=0;v<24;++v){u=D.dCL[v]
w.push(new B.e_(u.b,l.f===u.a,new B.co9(l,u),k,A.bv,k))}t=C.a([],x)
for(v=0;v<8;++v){u=D.dcY[v]
t.push(new B.e_(u.b,l.r===u.a,new B.coa(l,u),k,A.cc,k))}s=C.a([],x)
for(r=0;r<20;++r){q=D.dHM[r]
s.push(new B.e_(q.a+" "+q.b,l.y===r,new B.cob(l,r),k,A.aI,k))}q=C.a([],x)
for(r=0;r<8;++r)q.push(new B.Gt(D.Ee[r],l.w===r,new B.coc(l,r),!1,k))
p=C.a([],x)
for(r=0;r<3;++r)p.push(new B.e_(D.a7z[r].a,l.z===r,new B.cod(l,r),k,A.bv,k))
p.push(A.b9)
o=l.Q
n=o?"Sound on":"Sound off"
m=o?M.mp:R.rd
p.push(new B.e_(n,o,new B.coe(l),m,A.bv,k))
p.push(A.b9)
p.push(new B.fL(A.nT,"Replay",new B.cof(l),A.c,k))
m=l.x
m=C.a([i,A.P,new B.fk(w,"MOVE",k),new B.fk(t,"LOOK",k),new B.fk(s,"SCENE",k),new B.fk(q,"COLOUR",k),new B.fk(p,"SHAPE",k),B.j6(A.bv,A.n.v(A.h.R(m)),"Size",96,28,new B.cog(l),m),A.at],x)
i=l.at
if(i>=0)m.push(new C.C(A.jZ,C.x(C.a([C.bB(C.p(6),C.kn(A.bB,k,A.bv,8,k,i,k),A.ap),A.at,C.c("Making your animation\u2026 "+A.h.R(i*100)+"%",k,k,k,k,k,k,A.qd,k,k,k)],x),A.m,k,A.e,A.j,0,A.p),k))
else m.push(new C.a6(1/0,k,C.dp(A.nW,k,D.hcj,l.gcSg(),C.br(A.bv,k,k,k,A.w,k,A.ks,k,k,k,k,k)),k))
i=l.ax
if(i.length!==0)m.push(new C.C(A.hh,C.c(i,k,k,k,k,k,k,D.fIP,A.K,k,k),k))
return B.lW(A.bv,A.fa,"Type a word or a name. Pick how the letters move (24 ways), how they look (8 designs), and a moving background scene (20 designs). The title plays on a loop. Download saves the WHOLE animation as a sharp moving GIF to post or send.",new C.C(A.bH,j,k),"TITLE ANIMATOR",C.x(m,A.m,k,A.e,A.O,0,A.p))},
ga_(d){return this.x}}
B.aHe.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.ad4.prototype={
bD4(d,e,f,a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=-999
for(x=h.y,w=x.length,v=g,u=v,t=999,s=999,r=0;q=x.length,r<q;x.length===w||(0,C.H)(x),++r)for(q=A.d.gad(x[r]);q.A();){p=q.gN(0)
o=J.a2(p)
if(o.h(p,0)<t)t=o.h(p,0)
if(o.h(p,0)>u)u=o.h(p,0)
if(o.h(p,1)<s)s=o.h(p,1)
if(o.h(p,1)>v)v=o.h(p,1)}h.z!==$&&C.aW()
h.z=t
h.Q!==$&&C.aW()
h.Q=u
h.as!==$&&C.aW()
h.as=s
h.at!==$&&C.aW()
h.at=v
for(n=0,r=0;r<x.length;x.length===q||(0,C.H)(x),++r){for(w=A.d.gad(x[r]),m=g,l=m,k=999,j=999;w.A();){p=w.gN(0)
o=J.a2(p)
if(o.h(p,0)<k)k=o.h(p,0)
if(o.h(p,0)>l)l=o.h(p,0)
if(o.h(p,1)<j)j=o.h(p,1)
if(o.h(p,1)>m)m=o.h(p,1)}i=Math.max(l-k,m-j)
if(i>n)n=i}h.ax!==$&&C.aW()
h.ax=n
x=h.bGd()
h.ay!==$&&C.aW()
h.ay=x},
bGd(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.y,w=x.length,v=0,u=0;u<x.length;x.length===w||(0,C.H)(x),++u){t=x[u]
for(s=0,r=0;r<t.length-1;r=q){q=r+1
p=(J.t(t[r],1)+J.t(t[q],1))/2*3.141592653589793/180
o=J.t(t[r],0)
n=Math.cos(p)
m=J.t(t[r],1)
l=J.t(t[q],0)
k=Math.cos(p)
s+=o*n*J.t(t[q],1)-l*k*m}v+=Math.abs(s)/2}return v*111.32*111.32},
GP(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.z
l===$&&C.d()
x=!0
if(!(e<l)){l=m.Q
l===$&&C.d()
if(!(e>l)){l=m.as
l===$&&C.d()
if(!(f<l)){l=m.at
l===$&&C.d()
l=f>l}else l=x}else l=x}else l=x
if(l)return!1
for(l=m.y,x=l.length,w=0;w<l.length;l.length===x||(0,C.H)(l),++w){v=l[w]
for(u=v.length-1,t=!1,s=0;s<v.length;r=s+1,u=s,s=r){q=J.t(v[s],0)
p=J.t(v[s],1)
o=J.t(v[u],0)
n=J.t(v[u],1)
if(p>f!==n>f&&e<(o-q)*(f-p)/(n-p)+q)t=!t}if(t)return!0}return!1}}
B.ad5.prototype={
cMj(d,e){var x,w,v,u,t,s,r,q
for(x=d;x>180;)x-=360
while(x<-180)x+=360
for(w=this.a,v=w.length,u=null,t=0;t<w.length;w.length===v||(0,C.H)(w),++t){s=w[t]
if(s.GP(0,x,e)){if(u!=null){r=s.ax
r===$&&C.d()
q=u.ax
q===$&&C.d()
q=r<q
r=q}else r=!0
if(r)u=s}}return u}}
B.vS.prototype={}
B.QC.prototype={}
B.yO.prototype={}
B.QB.prototype={
fJ(d,e,f){var x,w,v,u=this
if(!f)return
if((u.a+=e)<2.8)return
u.a=0
x=u.b
w=D.cey[x.aL(7)]
x=x.ht()?0:12
v=A.n.F(u.c++,3)===0?"flute":"bell"
B.mJ(v,w+x-12,2200,0.1)}}
B.X7.prototype={
S(){var x=$.aA()
return new B.aG6(new C.cA(null,y.z),new C.aw(A.az,x),new B.QB(A.d6),D.dtM,A.aw,D.a7d,$,A.bC,0,C.a([],y.X),null,null)}}
B.aG6.prototype={
a1(){var x=this
x.a3()
x.mx()
x.a.toString
x.b_f()},
b_f(){var x=this
x.l(new B.e6t(x))
B.baY().bD(new B.e6u(x),y.P).eI(new B.e6v(x))},
t(){var x=this.e
x.W$=$.aA()
x.V$=0
this.bA2()},
czp(d){var x,w,v,u,t,s,r,q,p,o
this.r=d
x=C.a([],y.y)
for(w=d.a,v=w.length,u=y.l,t=0;t<w.length;w.length===v||(0,C.H)(w),++t){s=w[t]
r=C.a([],u)
for(q=s.y,p=q.length,o=0;o<q.length;q.length===p||(0,C.H)(q),++o)r.push(new B.e6w(q[o]).$0())
x.push(r)}this.w=x},
gXD(){var x=this.fy
return x.B(0,A.aw)?100:Math.min(x.a,x.b)*0.43},
awa(d,e,f){var x=this
x.at=d
x.ax=e
x.ay=A.h.D(f,1,16)
x.Q=x.as=0},
aCI(d){var x
this.fx=d
x=d.ax
x===$&&C.d()
this.awa(d.x,d.w,105/Math.max(x,3))
C.f8()
B.mJ("bell",(A.d.cd(D.a6M,d.c)+1)*3+12,900,0.45)
E.dI(300,"",280,1.4,0.15,"tri")},
mP(d){var x,w,v,u,t,s,r,q=this
q.f.fJ(0,d,q.db)
if(q.at!=null){x=1-Math.exp(-d*3.6)
w=q.ax
w.toString
v=q.y
u=w-v
while(u>180)u-=360
while(u<-180)u+=360
q.y=v+u*x
w=q.x
v=q.at
v.toString
w+=(v-w)*x
q.x=w
t=q.z
s=q.ay
s.toString
t+=(s-t)*x
q.z=t
if(Math.abs(u)<0.2&&Math.abs(v-w)<0.2&&Math.abs(s-t)<0.02)q.at=q.ax=q.ay=null}else if(!q.dx){q.y=q.y+q.Q*d
q.x=A.h.D(q.x+q.as*d,-85,85)
r=Math.exp(-d*2.2)
w=q.Q*=r
q.as*=r
if(q.ch&&Math.abs(w)<3)q.y=q.y+7*d/Math.sqrt(q.z)}while(w=q.y,w>180)q.y=w-360
while(w<-180){w+=360
q.y=w}},
cf_(d){var x,w,v,u,t,s,r,q,p,o=this,n=o.r
if(n==null||o.fy.B(0,A.aw))return null
x=o.fy
w=o.gXD()
v=o.z
u=(d.a-x.a/2)/(w*v)
t=(x.b/2-d.b)/(o.gXD()*v)
s=u*u+t*t
if(s>1)return null
r=Math.sqrt(1-s)
q=o.x*3.141592653589793/180
p=Math.asin(A.h.D(r*Math.sin(q)+t*Math.cos(q),-1,1))
return n.cMj((o.y*3.141592653589793/180+Math.atan2(u,r*Math.cos(q)-t*Math.sin(q)))*180/3.141592653589793,p*180/3.141592653589793)},
ceZ(d){var x=this,w=x.r
if(w==null||A.a.i(d).length===0){x.l(new B.e6p(x))
return}x.l(new B.e6q(x,w,A.a.i(d).toLowerCase()))},
bTx(){var x=null,w=this.c
w.toString
C.cp(x,x,!0,x,new B.e6n(),w,x,!0,!0,y.H)},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.fx,m=y.p,l=C.a([C.aK(o,o,o,o,D.bZj,o,o,o,p.gbTw(),o,o,o,o,"Earth facts",o),C.aK(o,o,o,o,D.oN,o,o,o,new B.e6P(p,d),o,o,o,o,"Share",o)],m),k=C.ch(new B.e6Q(p,n)),j=A.c.j(0.06)
j=C.a([C.aQ(o,A.M,!1,o,!0,A.t,o,C.aS(),p.e,o,o,o,o,o,2,C.bC(o,new C.b8(4,C.p(14),A.a1),o,o,o,o,o,o,!0,o,o,o,o,o,o,j,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,G.LT,"Search a country",o,o,o,o,o,!0,o,o,o,!0,!0,!1,o,D.c6E,o,o,o,o,o,o,o,o,o,o,o,o),A.y,!0,o,!0,o,!1,o,A.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,p.gceY(),o,o,o,!1,o,o,!1,o,!0,o,A.ag,o,o,o,o,o,o,o,o,o,o,o,A.jN,!0,A.a8,o,A.as,o,o,o,o)],m)
if(p.id.length!==0){x=C.a([],m)
for(w=p.id,v=w.length,u=0;u<w.length;w.length===v||(0,C.H)(w),++u){t=w[u]
x.push(new B.e_(t.a,!1,new B.e6R(p,t),A.mn,A.aI,o))}j.push(new C.C(A.hh,new C.a6(o,38,C.cj(x,o,o,o,o,o,A.aK,!1),o),o))}j.push(A.ak)
x=C.a([new B.e_("Whole Earth",!1,new B.e6V(p),A.hP,A.aI,o)],m)
for(w=D.aLn.gdT(D.aLn),w=w.gad(w);w.A();){v=w.gN(w)
x.push(new B.e_(v.a,!1,new B.e6W(p,v),o,A.aI,o))}x.push(new B.e_("Random",!1,new B.e6X(p),A.to,A.aI,o))
j.push(new B.fk(x,"GO TO",o))
x=p.z
j.push(B.j6(A.aI,A.h.a7(x,1)+"x","Zoom",16,0.8,new B.e6Y(p),x))
x=p.dy
j.push(B.j6(A.bv,A.a.b4(A.n.v(A.h.bb(x)),2,"0")+":00","Time",24,0,new B.e6Z(p),x))
x=p.fr
j.push(B.j6(A.be,p.cy6(),"Season",365,0,new B.e7_(p),x))
x=p.ch
w=p.CW
v=p.cx
s=p.cy
r=p.db
q=r?A.ln:D.Iv
j.push(new B.fk(C.a([new B.e_("Spin",x,new B.e70(p),A2.Qt,A.aI,o),new B.e_("Night",w,new B.e71(p),A.x6,A.aI,o),new B.e_("Borders",v,new B.e6S(p),D.bUu,A.aI,o),new B.e_("Names",s,new B.e6T(p),L.Dw,A.aI,o),new B.e_("Music",r,new B.e6U(p),q,A.aI,o)],m),o,o))
return B.lW(A.aI,l,"A turning Earth with every country on it.\n\nDrag to spin it. Pinch with two fingers, or use the Zoom slider, to get closer. TAP any country to select it: the globe flies there, zooms in, and shows its capital, people, size and more.\n\nType a name in the search box to fly to any country. The buttons jump to a continent. Night shows which side of Earth is dark right now; move the Time slider to turn the day, and the Season slider to see the Sun move north and south through the year.\n\nTurn Music on for quiet space sounds.",k,"EARTH GLOBE",C.x(j,A.m,o,A.e,A.O,0,A.p))},
cy6(){var x,w,v
for(x=this.fr,w=0,v=0;v<12;++v)if(x>=D.aDL[v])w=v
return A.iP[w]+" "+(A.h.bb(x-D.aDL[w])+1)},
ceX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.ay
j===$&&C.d()
x=j>0?d.e/j:0
w=d.e
v=w/79e8*100
u=d.c
t=new I.pC(1,A.n.F((A.d.cd(D.a6M,u)+1)*47,360),0.55,1).jy()
s=new B.e6l()
r=C.p(20)
q=C.M(t.j(0.6),A.r,1)
p=y.p
o=C.B(C.a([C.r(k,k,A.f,k,k,new C.q(t,k,k,k,k,k,A.a6),k,10,k,k,k,k,k,10),A.aa,C.E(C.c(d.a,k,1,A.a2,k,k,k,A.dj,k,k,k),1),C.aK(k,k,k,k,T.Rm,k,k,k,new B.e6k(this),k,k,k,k,k,A.cy)],p),A.m,k,A.e,A.j,0,k,k)
n=d.d
u=C.c(u+(n.length!==0?" \xb7 "+n:""),k,k,k,k,k,k,X.hp,k,k,k)
n=D.dLS.h(0,d.b)
n=s.$2("CAPITAL",n==null?"\u2014":n)
m=w>0
w=C.B(C.a([n,A.aa,s.$2("PEOPLE",m?B.fKj(w):"\u2014")],p),A.m,k,A.e,A.j,0,k,k)
j=s.$2("SIZE",B.HY(j)+" km\xb2")
if(m)n=(x<10?A.h.a7(x,1):B.HY(x))+" per km\xb2"
else n="\u2014"
n=C.B(C.a([j,A.aa,s.$2("CROWDING",n)],p),A.m,k,A.e,A.j,0,k,k)
j=s.$2("WORLD SHARE",(v<0.1?A.h.a7(v,3):A.h.a7(v,1))+"% of people")
m=d.f
l=d.r
return C.r(k,C.x(C.a([o,u,A.P,w,A.P,n,A.P,C.B(C.a([j,A.aa,s.$2("ECONOMY",m>0?"$"+B.fKj(m*1e6)+" \xb7 "+l:l)],p),A.m,k,A.e,A.j,0,k,k)],p),A.B,k,A.e,A.O,0,A.p),A.f,k,k,new C.q(D.ZU,k,q,r,k,k,A.o),k,k,k,k,D.anW,k,k,k)}}
B.biO.prototype={
a2(d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this,d1=null,d2=d7.a,d3=d7.b,d4=$.T(),d5=C.K()
d5.r=D.Ck.gp(0)
d6.av(new C.a0(0,0,0+d2,0+d3),d5)
x=new C.e1()
x.cV(4)
for(w=0;w<90;++w){d5=x.ag()
v=x.ag()
u=x.ag()
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=A.c.j(0.25+x.ag()*0.5).gp(0)
d6.O(new C.k(d5*d2,v*d3),u*1.2+0.3,t)}d2/=2
d3/=2
s=new C.k(d2,d3)
r=d0.f
d5=C.K()
v=y.O
d5.sam(new C.c_(A.A,0.5,A.x,d1,0,C.a([A.L,A.aI.j(0.35),A.L],v),D.db7,d1).aD(0,C.c0(s,r*1.1)))
d6.O(s,r*1.05,d5)
q=C.c0(s,r)
d5=C.K()
d5.sam(D.eP5.aD(0,q))
d6.O(s,r,d5)
d5=d6.c
J.bq(d5.save())
u=y.v
d4=new C.aG(d4.r,A.ai,d1,d1,C.a([],u))
d4.E(new C.k1(q))
d6.nC(0,d4)
p=d0.d*3.141592653589793/180
o=d0.e*3.141592653589793/180
n=Math.sin(p)
m=Math.cos(p)
l=Math.sin(o)
k=Math.cos(o)
j=C.K()
j.b=A.ab
p=j.c=0.7
j.r=A.c.j(0.1).gp(0)
i=new B.doi(o,n,m,s,r)
for(h=-60;h<=60;h+=30){for(d4=h*3.141592653589793/180,g=d1,f=-180;f<=180;f+=4){e=i.$2(d4,f*3.141592653589793/180)
if(e==null){if(g!=null)d6.ae(g,j)
g=d1}else{t=e.a
d=e.b
if(g==null){a0=$.T()
a1=C.a([],u)
g=new C.aG(a0.r,A.ai,d1,d1,a1)
a1.push(new C.b0(t,d))
g.aa()}else{t=new C.aq(t,d)
g.r.push(t)
d=g.f
if(d!=null)t.ai(d)
g.aa()}}}if(g!=null)d6.ae(g,j)}for(f=-180;f<180;f+=30){for(d4=f*3.141592653589793/180,g=d1,h=-88;h<=88;h+=4){e=i.$2(h*3.141592653589793/180,d4)
if(e==null){if(g!=null)d6.ae(g,j)
g=d1}else{t=e.a
d=e.b
if(g==null){a0=$.T()
a1=C.a([],u)
g=new C.aG(a0.r,A.ai,d1,d1,a1)
a1.push(new C.b0(t,d))
g.aa()}else{t=new C.aq(t,d)
g.r.push(t)
d=g.f
if(d!=null)t.ai(d)
g.aa()}}}if(g!=null)d6.ae(g,j)}a2=d0.b
if(a2!=null&&d0.c.length===a2.a.length){a3=C.a([],y.E)
for(d4=a2.a,t=d0.c,d=!d0.y,a0=d0.w,a4=0;a4<d4.length;++a4){a5=d4[a4]
a6=a5===a0
a7=A.n.F((A.d.cd(D.a6M,a5.c)+1)*47,360)
$.T()
a8=new C.as(A.U,A.T,A.W,A.X,A.V)
a1=a6?0.35:0.5
a8.r=new I.pC(1,a7,a1,a6?1:0.62).jy().gp(0)
a9=new C.as(A.U,A.T,A.W,A.X,A.V)
a9.b=A.ab
a9.c=a6?2.2:p
a9.e=A.dM
a9.r=(a6?A.c:A.w.j(0.55)).gp(0)
for(a1=t[a4],b0=a1.length,b1=0;b1<a1.length;a1.length===b0||(0,C.H)(a1),++b1){b2=a1[b1]
b3=b2.length/4|0
b4=$.T()
b5=C.a([],u)
b6=new C.aG(b4.r,A.ai,d1,d1,b5)
for(b7=!1,w=0;w<b3;++w){b4=w*4
b8=b2[b4]
b9=b2[b4+1]
c0=b2[b4+2]
c1=b2[b4+3]
c2=c1*k+c0*l
c3=r*b9*(c0*k-c1*l)
c4=r*(m*b8-n*b9*c2)
if(n*b8+m*b9*c2>=0)b7=!0
else{c5=Math.sqrt(c3*c3+c4*c4)
if(c5>0){c3=c3/c5*r
c4=c4/c5*r}}b4=d2+c3
c6=d3-c4
if(w===0){b4=new C.b0(b4,c6)
b5.push(b4)
c6=b6.f
if(c6!=null)b4.ai(c6)
b6.aa()}else{b4=new C.aq(b4,c6)
b5.push(b4)
c6=b6.f
if(c6!=null)b4.ai(c6)
b6.aa()}}if(!b7)continue
b4=new C.by()
b5.push(b4)
b5=b6.f
if(b5!=null)b4.ai(b5)
b6.aa()
d6.ae(b6,a8)
if(!d||a6)d6.ae(b6,a9)
if(a6)a3.push(b6)}}for(u=a3.length,b1=0;b1<a3.length;a3.length===u||(0,C.H)(a3),++b1){g=a3[b1]
$.T()
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.b=A.ab
t.c=5
t.r=A.c.j(0.25).gp(0)
t.y=A.uY
d6.ae(g,t)}if(d0.z)for(u=d4.length,t=d0.r,d=!(t<1.8),t=14/t,b1=0;b1<d4.length;d4.length===u||(0,C.H)(d4),++b1){a5=d4[b1]
a6=a5===a0
if(!a6)if(d){a1=a5.ax
a1===$&&C.d()
a1=a1<t}else a1=!0
else a1=!1
if(a1)continue
h=a5.x*3.141592653589793/180
f=a5.w*3.141592653589793/180
if(n*Math.sin(h)+m*Math.cos(h)*Math.cos(f-o)<0.25)continue
e=i.$2(h,f)
if(e==null)continue
a1=a6?13:10.5
b0=a6?A.c:A.c.j(0.9)
c7=B.i8C(a5.a,a1,b0)
b0=c7.b
a1=b0.c
b0=b0.a.c
b0=b0.gb2(b0)
c7.a2(d6,new C.k(e.a-a1/2,e.b-b0/2))}}if(d0.x){c8=-23.44*Math.cos(6.283185307179586*(d0.as+10)/365)*3.141592653589793/180
b8=Math.sin(c8)
b9=Math.cos(c8)
d4=-(d0.Q-12)*15*3.141592653589793/180-o
c9=Math.sin(d4)
c2=Math.cos(d4)
d4=A.h.D(n*b8+m*b9*c2,-1,1)
$.T()
u=C.K()
u.sam(new C.c_(A.A,0.5,A.x,d1,0,C.a([A.L,A.L,D.bjL.j(0.78)],v),D.duh,d1).aD(0,C.c0(new C.k(d2+b9*c9*r,d3-(m*b8-n*b9*c2)*r),r*(1.15+0.5*(1-d4)*0.5))))
d6.O(s,r,u)}$.T()
d2=C.K()
d2.sam(new C.c_(A.A,0.5,A.x,d1,0,C.a([A.L,A.w.j(0.4)],v),D.dJj,d1).aD(0,q))
d6.O(s,r,d2)
d5.restore()
d5=C.K()
d5.b=A.ab
d5.c=1.4
d5.r=A.hg.j(0.5).gp(0)
d6.O(s,r,d5)},
aH(d){return!0}}
B.aOq.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.aOr.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v)x[v].a5(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bA1()}}
B.bxA.prototype={}
B.Yb.prototype={
S(){return new B.bob()}}
B.bob.prototype={
gaVV(){var x=this.d
if(x===$)x=this.d=A.d6.aL(16)
return x},
a1(){this.a3()
B.baY().fq(new B.eRS(),new B.eRT(),y.P)},
C(d){var x=null,w=C.ff(x,x,x,!0,!0,D.Ck,x,1,!0,x,0,!1,x,!1,x,x,C.aK(x,x,x,x,D.aup,x,x,x,new B.eRP(d),x,x,x,x,x,x),x,!0,x,x,x,x,x,D.hfw,x,x,x,1,x,!0),v=C.p(18),u=A.aI.j(0.1),t=C.M(A.aI.j(0.35),A.r,1),s=y.p
return C.cd(w,D.Ck,C.cj(C.a([C.r(x,C.B(C.a([D.bXY,A.ar,C.E(C.c(D.dfK[this.gaVV()],x,x,x,x,x,x,D.fXA,x,x,x),1),C.aK(x,x,x,x,D.c7z,x,x,x,new B.eRQ(this),x,x,x,x,"Another fact",x)],s),A.m,x,A.e,A.j,0,x,x),A.f,x,x,new C.q(u,x,t,v,x,x,A.o),x,x,x,x,A.bH,x,x,x),A.ay,C.ch(new B.eRR())],s),x,x,A.a1W,x,x,A.ah,!1),x,!1,!1,x,x)}}
B.XX.prototype={
S(){return B.i94()}}
B.bnZ.prototype={
cpL(d){var x=d.c,w=B.i96(x),v=d.e,u=v<=0?0:6.283185307179586*(this.f/v)+x*1.7
return new C.k(Math.cos(u)*w,Math.sin(u)*w)},
a1(){this.a3()
this.mx()},
mP(d){var x,w,v,u=this
u.e.fJ(0,d,u.ay)
u.f=u.f+d*u.r
x=u.Q
if(x!=null){w=u.cpL(x)
v=new C.k(-w.a,-w.b).aG(0,u.w)
w=C.l0(u.x,v,1-Math.exp(-d*5))
w.toString
u.x=w}},
gcf0(){var x=this.ch
return new C.k(x.a/2,x.b/2).X(0,this.x)},
cf4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=d.a,w=d.b,v=null,u=30,t=0;t<10;++t){s=D.Ec[t]
r=j.ch
q=j.x
p=s.c
o=p===0?0:30+150*Math.sqrt(p/30.1)
n=s.e
m=n<=0?0:6.283185307179586*(j.f/n)+p*1.7
p=Math.cos(m)
n=Math.sin(m)
l=j.w
p=r.a/2+q.a+p*o*l-x
l=r.b/2+q.b+n*o*l-w
k=Math.sqrt(p*p+l*l)
if(k<u){u=k
v=s}}return v},
b2X(d){this.l(new B.eKc(this,d))
C.f8()
B.mJ("bell",D.dJx[A.n.F(A.d.cd(D.Ec,d),10)]+12,1000,0.5)},
C(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.z,l=y.p,k=C.a([C.aK(n,n,n,n,D.oN,n,n,n,new B.eKn(o,d),n,n,n,n,"Share",n)],l),j=C.ch(new B.eKo(o,m)),i=C.a([new B.e_("All",!1,new B.eKp(o),A.a4M,A.aW,n)],l)
for(x=0;x<10;++x){w=D.Ec[x]
i.push(new B.e_(w.a,o.z===w,new B.eKq(o,w),n,C.b1(w.z),n))}v=Math.log(o.r+1)
u=Math.log(3651)
t=o.r
t=t<10?A.h.a7(t,0)+" d/s":""+A.h.R(t)+" d/s"
u=B.j6(A.aW,t,"Time",1,0,new B.eKr(o),v/u)
v=o.w
v=B.j6(A.aW,A.h.a7(v,1)+"x","Zoom",9,0.5,new B.eKs(o),v)
t=o.as
s=o.at
r=o.ax
q=o.ay
p=q?A.ln:D.Iv
return B.lW(A.aW,k,"The Sun and its worlds, each going round at its own real speed. The distances are squeezed so everything fits.\n\nTap a planet, or use the buttons, to fly to it and read about it: how big it is, how long its day and year are, how strong its gravity is, how hot it is, and what you would weigh there.\n\nThe Time slider makes the planets move faster: at high speed you can watch a whole year of Earth go by in seconds, and see how much slower Neptune is. Pinch to zoom and drag to look around.",j,"SOLAR SYSTEM",C.x(C.a([new B.fk(i,"GO TO",n),u,v,new B.fk(C.a([new B.e_("Orbits",t,new B.eKt(o),n,A.aW,n),new B.e_("Names",s,new B.eKu(o),n,A.aW,n),new B.e_("Asteroids",r,new B.eKv(o),n,A.aW,n),new B.e_("Music",q,new B.eKw(o),p,A.aW,n)],l),n,n)],l),A.m,n,A.e,A.O,0,A.p))},
cf1(d){var x,w,v,u,t,s=null,r=C.b1(d.z),q=d.c,p=q*8.317,o=new B.eKa(),n=C.p(20),m=C.M(r.j(0.6),A.r,1),l=C.r(s,s,A.f,s,s,new C.q(r,s,s,s,s,s,A.a6),s,12,s,s,s,s,s,12),k=d.b,j=k==="star"
if(j)k="Star"
else k=k==="dwarf"?"Dwarf planet":"Planet"
x=y.p
k=C.B(C.a([l,A.aa,C.E(C.c(d.a+"  \xb7  "+k,s,s,s,s,s,s,A.jM,s,s,s),1),C.aK(s,s,s,s,T.Rm,s,s,s,new B.eK9(this),s,s,s,s,s,A.cy)],x),A.m,s,A.e,A.j,0,s,s)
l=C.c(d.y,s,s,s,s,s,s,A1.Fn,s,s,s)
w=o.$2("WIDTH",B.HY(d.d*2)+" km")
v=q===0
q=C.B(C.a([w,A.aa,o.$2("FROM THE SUN",v?"\u2014":C.v(q)+" AU ("+B.HY(q*149.6)+" million km)")],x),A.m,s,A.e,A.j,0,s,s)
w=d.e
w=o.$2("ONE YEAR",w===0?"\u2014":new B.eKb().$1(w))
u=d.f
w=C.B(C.a([w,A.aa,o.$2("ONE DAY",u>=48?A.h.a7(u/24,0)+" Earth days":A.h.a7(u,1)+" hours")],x),A.m,s,A.e,A.j,0,s,s)
u=d.r
t=u>50?0:1
t=C.B(C.a([o.$2("GRAVITY",C.v(u)+" m/s\xb2 \xb7 a 50 kg person weighs "+A.h.a7(50*u/9.81,t)+" kg"),A.aa,o.$2("TEMPERATURE",""+A.n.R(d.x)+"\xb0C")],x),A.m,s,A.e,A.j,0,s,s)
u=o.$2("MOONS",j?"\u2014":""+d.w)
if(v)j="\u2014"
else j=p<90?A.h.a7(p,1)+" minutes":A.h.a7(p/60,1)+" hours"
return C.r(s,C.x(C.a([k,A.at,l,A.P,q,A.P,w,A.P,t,A.P,C.B(C.a([u,A.aa,o.$2("SUNLIGHT TAKES",j)],x),A.m,s,A.e,A.j,0,s,s)],x),A.B,s,A.e,A.O,0,A.p),A.f,s,s,new C.q(D.ZU,s,m,n,s,s,A.o),s,s,s,s,D.anW,s,s,s)}}
B.bvC.prototype={
a2(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=a7.a,a5=a7.b
$.T()
x=C.K()
x.r=D.Ck.gp(0)
a6.av(new C.a0(0,0,0+a4,0+a5),x)
w=new C.e1()
w.cV(8)
for(v=0;v<110;++v){x=w.ag()
u=w.ag()
t=w.ag()
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=A.c.j(0.2+w.ag()*0.5).gp(0)
a6.O(new C.k(x*a4,u*a5),t*1.2+0.3,s)}a4=this.b
r=a4.gcf0()
q=a4.w
if(a4.as)for(a5=A.d.gad(D.Ec),x=new C.eo(a5,new B.fc_());x.A();){u=a5.gN(0).c
u=u===0?0:30+150*Math.sqrt(u/30.1)
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.b=A.ab
t.c=1
t.r=A.c.j(0.12).gp(0)
a6.O(r,u*q,t)}if(a4.ax)for(a5=a4.CW,x=r.a,u=r.b,t=a4.cx,v=0;v<a5.length;++v){s=a5[v]
p=a4.f
o=t[v]
n=s+p*0.0016/o
m=(o===0?0:30+150*Math.sqrt(o/30.1))*q
s=Math.cos(n)
p=Math.sin(n)
o=new C.as(A.U,A.T,A.W,A.X,A.V)
o.r=A.c.j(0.5).gp(0)
a6.O(new C.k(x+s*m,u+p*m),0.9,o)}l=B.i95(A.d.gH(D.Ec))*Math.sqrt(q)*1.4
a5=l*3.2
x=C.K()
u=y.O
x.sam(new C.c_(A.A,0.5,A.x,a3,0,C.a([A.aW.j(0.5),A.L],u),a3,a3).aD(0,C.c0(r,a5)))
a6.O(r,a5,x)
x=C.K()
x.sam(D.eP_.aD(0,C.c0(r,l)))
a6.O(r,l,x)
if(a4.at){k=B.hzH("Sun",10.5,A.ae)
k.a2(a6,r.X(0,new C.k(-k.b.c/2,l+4)))}for(a5=A.d.gad(D.Ec),x=new C.eo(a5,new B.fc0()),t=q>1.6,s=r.a,p=r.b,o=a6.c;x.A();){j=a5.gN(0)
i=j.c
m=i===0?0:30+150*Math.sqrt(i/30.1)
h=j.e
n=h<=0?0:6.283185307179586*(a4.f/h)+i*1.7
i=s+Math.cos(n)*m*q
h=p+Math.sin(n)*m*q
g=new C.k(i,h)
m=(1.5+1.6*Math.log(j.d/1000+1))*Math.sqrt(q)
f=C.b1(j.z)
e=j.a
if(e==="Saturn"){J.bq(o.save())
o.translate(i,h)
o.rotate(-22.91831180523293,0,0)
d=C.bX(A.J,m*1.3,m*4.2)
a0=new C.as(A.U,A.T,A.W,A.X,A.V)
a0.b=A.ab
a0.c=m*0.45
a0.r=A.bO.j(0.55).gp(0)
a6.c3(d,a0)
o.restore()}d=new C.as(A.U,A.T,A.W,A.X,A.V)
d.r=f.j(0.3).gp(0)
d.y=A.uY
a6.O(g,m+3,d)
d=new C.as(A.U,A.T,A.W,A.X,A.V)
a0=C.ap(f,A.w,0.55)
a0.toString
d.sam(new C.c_(O.BG,0.5,A.x,a3,0,C.a([A.c,f,a0],u),N.Td,a3).aD(0,C.c0(g,m)))
a6.O(g,m,d)
if(j===a4.z){j=new C.as(A.U,A.T,A.W,A.X,A.V)
j.b=A.ab
j.c=2
j.r=A.c.gp(0)
a6.O(g,m+7,j)}if(t&&e==="Earth"){n=a4.f/27.3*2*3.141592653589793
a1=m+11*Math.sqrt(q)
j=Math.cos(n)
d=Math.sin(n)
a0=Math.sqrt(q)
a2=new C.as(A.U,A.T,A.W,A.X,A.V)
a2.r=A.c.gp(0)
a6.O(new C.k(i+j*a1,h+d*a1),1.8*a0,a2)}if(t&&e==="Jupiter")for(v=0;v<4;++v){n=a4.f/D.dm8[v]*2*3.141592653589793
a1=m+(6+v*4)*Math.sqrt(q)
j=Math.cos(n)
d=Math.sin(n)
a0=Math.sqrt(q)
a2=new C.as(A.U,A.T,A.W,A.X,A.V)
a2.r=A.ae.gp(0)
a6.O(new C.k(i+j*a1,h+d*a1),1.4*a0,a2)}if(a4.at){k=B.hzH(e,10.5,A.ae)
k.a2(a6,new C.k(i+-k.b.c/2,h+(m+4)))}}},
aH(d){return!0}}
B.X8.prototype={
S(){var x=y.i
return new B.aG7(new B.QB(A.d6),C.c8(5,0,!1,x),C.c8(5,0,!1,x),C.c8(5,null,!1,y.B),A.J,A.J,C.a([],y.g),$,A.bC,0,C.a([],y.X),null,null)}}
B.aG7.prototype={
cCH(){var x,w,v,u,t=this
t.x=!0
t.y=0
for(x=t.z,w=t.Q,v=t.as,u=0;u<5;++u){x[u]=0
w[u]=0
v[u]=null}},
cf3(){var x,w,v,u,t=this,s="An oval orbit: it goes round Earth again and again."
t.cx=D.eBD
t.cy=new C.k(t.ay,0)
x=t.db
A.d.a6(x)
x.push(t.cx)
t.CW=!0
t.dy=0
w=Math.sqrt(58.86870477034412)
v=Math.sqrt(117.73740954068823)
x=t.ay
u=Math.abs(6771*x*x/398600-1)
if(x>=v)t.dx="It escapes Earth and never comes back."
else if(x>=w)t.dx=u<0.03?"A perfect circle: it orbits Earth forever.":s
else t.dx=6771*(1-u)/(1+u)>6371?s:"It is too slow, so it falls back to the ground."
E.dI(150,"",400,0,0.5,"noise")
E.dI(90,"",300,1.5,0.6,"sine")
t.l(new B.e75())},
a1(){this.a3()
this.mx()},
mP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.e.fJ(0,d,j.d!=="drop")
if(j.d==="drop"&&j.x){x=d*j.w
j.y+=x
for(w=j.z,v=x/12,u=j.Q,t=j.as,s=0;s<5;++s){if(t[s]!=null)continue
r=D.Ap[s]
q=r.c
if(j.f){p=j.r?1:0
o=1.6*q*p}else{p=j.r?1:0
o=0.002*q*p}for(q=r.b,n=0;n<12;++n){p=u[s]
p+=(q-o*p*Math.abs(p))*v
u[s]=p
p=w[s]+p*v
w[s]=p
if(p>=20){w[s]=20
t[s]=j.y
if(r.a!=="Sun")E.dI(60+q*5,"",220,0.6,0.55,"sine")
break}}}if(A.d.cD(t,new B.e7y()))j.x=!1}if(j.d==="cannon"&&j.CW){x=d*900/30
for(w=x/2,s=0;s<30;++s){u=j.cx
t=u.a
u=u.b
m=Math.sqrt(t*t+u*u)
u=j.cx
t=-398600/(m*m*m)
q=u.a
u=u.b
p=j.cy
l=p.a+q*t*w
t=p.b+u*t*w
j.cy=new C.k(l,t)
l=q+l*x
t=u+t*x
j.cx=new C.k(l,t)
k=Math.sqrt(l*l+t*t)
t=j.cy
l=j.cx
u=-398600/(k*k*k)
q=l.a
l=l.b
j.cy=new C.k(t.a+q*u*w,t.b+l*u*w)
j.dy+=x
if(Math.sqrt(q*q+l*l)<6371){j.CW=!1
E.dI(70,"",350,0,0.7,"noise")
break}}w=j.db
if(w.length===0||A.d.gak(w).az(0,j.cx).gcC()>120)w.push(j.cx)
if(w.length>700)A.d.cO(w,0)
if(j.cx.gcC()>6e5)j.CW=!1}},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
if(o==="drop")o=q.bRA()
else o=o==="weight"?q.cKq():q.bJB()
x=y.p
w=C.a([],x)
for(v=0;v<3;++v){u=D.dG2[v]
w.push(new B.e_(u.b,q.d===u.a,new B.e7k(q,u),u.c,A.cS,p))}w=C.a([new B.fk(w,p,p)],x)
if(q.d==="drop"){t=q.f
s=q.r
r=s?"Air on":"Air off"
s=C.a([new B.e_("Hammer",!t,new B.e7l(q),A0.Du,A.cS,p),new B.e_("Feather",t,new B.e7m(q),L.Dm,A.cS,p),new B.e_(r,s,new B.e7q(q),A.Ig,A.aI,p)],x)
r=q.w
A.d.u(w,C.a([new B.fk(s,p,p),B.j6(A.cS,""+A.h.R(r*100)+"%","Slow motion",1,0.05,new B.e7r(q),r),new B.fk(C.a([new B.fL(A.qZ,"Drop!",new B.e7s(q),A.be,p)],x),p,p)],x))}if(q.d==="weight"){t=q.at
t=B.j6(A.cS,""+A.h.R(t)+" kg","Your weight",120,20,new B.e7t(q),t)
s=q.ax
A.d.u(w,C.a([t,B.j6(A.cS,""+A.h.R(s*100)+" cm","Your jump",1.2,0.1,new B.e7u(q),s)],x))}if(q.d==="cannon"){t=q.ay
t=B.j6(A.cS,A.h.a7(t,1)+" km/s","Speed",13,0,new B.e7v(q),t)
s=q.ch
A.d.u(w,C.a([t,B.j6(A.cS,A.h.a7(s,1)+"x out","View",8,0.5,new B.e7w(q),s),new B.fk(C.a([new B.fL(A.pR,"Fire!",q.gcf2(),A.be,p),new B.fL(A.qZ,"Falls",new B.e7x(q),A.c,p),new B.fL(A.pF,"Orbit 7.7",new B.e7n(q),A.c,p),new B.fL(D.bXm,"Oval 9",new B.e7o(q),A.c,p),new B.fL(A6.Iy,"Escape",new B.e7p(q),A.c,p)],x),p,p)],x))}return B.lW(A.cS,A.fa,"Gravity is the pull that every thing with mass has on every other thing. The more mass, the stronger the pull.\n\nDROP: let a hammer or a feather fall on the Moon, Mars, Earth, Jupiter and the Sun at the same time. With air switched off they land together on every world (as the Apollo astronauts showed), but a world with stronger gravity makes them land sooner. Switch air on and the feather floats.\n\nWEIGHT: see what you would weigh on each world, and how high you could jump.\n\nNEWTON'S CANNON: fire a ball sideways from a very tall mountain. Too slow and it falls back. At about 7.9 km/s it keeps missing the ground and goes into orbit. At 11.2 km/s it escapes Earth completely. This is how satellites and the Moon stay up.",o,"GRAVITY LAB",C.x(w,A.m,p,A.e,A.O,0,A.p))},
bRA(){return new C.C(D.bG2,C.ch(new B.e74(this)),null)},
cKq(){var x,w,v,u=null,t=[D.fhk,D.fjh,D.fjp,D.fjT,D.fjn,D.fk0,D.fi9,D.fko,D.fiV],s=y.p,r=C.a([D.h3p,A.Y],s)
for(x=0;x<9;++x){w=t[x]
v=C.b1(w.c)
r.push(new C.C(A.cw,new C.c1(A.aK,A.e,A.j,A.m,u,A.p,u,0,C.a([new C.a6(62,u,C.c(w.a,u,u,u,u,u,u,new C.I(!0,v,u,u,u,u,12.5,A.u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u),u),new C.bz(1,A.b6,new C.Cj(new B.e76(this,w),u),u)],s),u),u))}r.push(A.at)
r.push(D.h5P)
return C.cj(r,u,u,A.hx,u,u,A.ah,!1)},
bJB(){return C.ch(new B.e72(this))}}
B.bdW.prototype={
a2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.a,i=e.b,h=$.T(),g=C.K()
g.r=D.Ck.gp(0)
d.av(new C.a0(0,0,0+j,0+i),g)
x=new C.e1()
x.cV(2)
for(w=0;w<80;++w){g=x.ag()
v=x.ag()
u=x.ag()
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=A.c.j(0.2+x.ag()*0.5).gp(0)
d.O(new C.k(g*j,v*i),u*1.1+0.3,t)}j=l.c
s=6371*j
i=l.b
g=C.K()
g.sam(new C.c_(A.A,0.5,A.x,k,0,C.a([A.L,A.aI.j(0.35),A.L],y.O),D.dvi,k).aD(0,C.c0(i,s*1.1)))
d.O(i,s*1.06,g)
g=C.K()
g.sam(D.eOW.aD(0,C.c0(i,s)))
d.O(i,s,g)
r=i.X(0,new C.k(0,-s))
h=h.r
g=y.v
q=new C.aG(h,A.ai,k,k,C.a([],g))
v=r.a
u=r.b
t=u+3
q.E(new C.b0(v-16,t))
q.E(new C.aq(v,u-400*j-4))
q.E(new C.aq(v+16,t))
q.E(new C.by())
t=C.K()
t.r=A.ao.gp(0)
d.ae(q,t)
t=r.X(0,new C.k(0,-400*j-6))
v=C.K()
v.r=A.c.gp(0)
d.O(t,4,v)
v=l.e
if(v.length>1){g=C.a([],g)
p=new C.aG(h,A.ai,k,k,g)
h=i.a
u=i.b
p.E(new C.b0(h+A.d.gH(v).a*j,u+A.d.gH(v).b*j))
for(v=C.cF(v,1,k,C.U(v).c),t=v.$ti,v=new C.bN(v,v.gI(0),t.k("bN<ak.E>")),t=t.k("ak.E");v.A();){o=v.d
if(o==null)o=t.a(o)
o=new C.aq(h+o.a*j,u+o.b*j)
g.push(o)
n=p.f
if(n!=null)o.ai(n)
p.aa()}$.T()
h=C.K()
h.b=A.ab
h.c=2.4
h.d=A.bF
h.r=A.cS.j(0.9).gp(0)
d.ae(p,h)}if(l.f){h=l.d
m=i.X(0,new C.k(h.a*j,h.b*j))
j=C.K()
j.r=A.cS.j(0.4).gp(0)
j.y=G.pB
d.O(m,7,j)
j=C.K()
j.r=A.c.gp(0)
d.O(m,4,j)}},
aH(d){return!0}}
B.XR.prototype={
S(){return new B.bnW(new C.cA(null,y.z),$,A.bC,0,C.a([],y.X),null,null)}}
B.bnW.prototype={
a1(){this.a3()
this.mx()},
mP(d){},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=D.Tt[m.e],j=D.Tt[m.f],i=k.b>=j.b,h=i?k:j,g=i?j:k
i=h.b
x=g.b
w=i/x
v=y.p
u=C.a([C.aK(l,l,l,l,D.oN,l,l,l,new B.eCy(m,d),l,l,l,l,"Share",l)],v)
t=C.E(C.b4(l,l,l,new B.bva(g,h,w,l),A.fY),1)
s=h.a
r=w<10?A.h.a7(w,1):B.HY(w)
q=g.a
r=C.c(s+" is "+r+" times wider than "+q,l,l,l,l,l,l,A.hq,A.K,l,l)
p=B.HY(w*w*w)
o=A.a.c9(q,"s")?"":"s"
i=C.x(C.a([t,C.r(l,C.x(C.a([r,A.at,C.c("About "+p+" "+q+o+" would fit inside "+s+".",l,l,l,l,l,l,Q.rw,A.K,l,l),A.bD,C.c(q+": "+B.HY(x*2)+" km wide. "+s+": "+B.HY(i*2)+" km wide.",l,l,l,l,l,l,Q.xZ,A.K,l,l)],v),A.m,l,A.e,A.j,0,A.p),A.f,l,l,l,l,l,l,l,A.aou,l,l,1/0)],v),A.m,l,A.e,A.j,0,A.p)
s=C.a([],v)
for(n=0;n<10;++n){x=D.Tt[n]
s.push(new B.e_(x.a,m.e===n,new B.eCz(m,n),l,C.b1(x.c),l))}x=C.a([],v)
for(n=0;n<10;++n){t=D.Tt[n]
x.push(new B.e_(t.a,m.f===n,new B.eCA(m,n),l,C.b1(t.c),l))}return B.lW(A.cc,u,"Pick two things in space and see them side by side at their true relative size. The text tells you how many times wider one is, and how many of the smaller one would fit inside the bigger.\n\nTry Earth and the Sun, then the Sun and Betelgeuse, to feel how big space really is.",new C.dS(i,m.d),"SIZE COMPARE",C.x(C.a([new B.fk(s,"FIRST",l),new B.fk(x,"SECOND",l)],v),A.m,l,A.e,A.O,0,A.p))}}
B.bva.prototype={
a2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=e.b
$.T()
x=C.K()
x.r=D.br2.gp(0)
d.av(new C.a0(0,0,0+k,0+j),x)
w=new C.e1()
w.cV(6)
for(v=0;v<70;++v){x=w.ag()
u=w.ag()
t=w.ag()
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=A.c.j(0.2+w.ag()*0.4).gp(0)
d.O(new C.k(x*k,u*j),t+0.3,s)}r=Math.min(k/2-16,j/2-10)*0.98
q=Math.max(r/this.d,0.8)
k*=0.5
j*=0.5
p=new C.k(k,j)
x=new B.fa7(d)
u=this.c
x.$3(p,r,C.b1(u.c))
t=r-q
o=new C.k(k-r+q+6+t*0.1,j+r-q-6-t*0.05)
t=this.b
x.$3(o,q,C.b1(t.c))
x=C.K()
x.b=A.ab
x.c=1.4
x.r=A.ae.gp(0)
d.O(o,q+3,x)
n=C.h_(l,A.cK,l,l,l,C.cY(l,l,l,l,l,l,l,l,l,D.fPh,t.a),A.a8,A.cf,l,A.e0,A.cg)
n.f1()
t=n.b
x=t.c
k=-q
t=t.a.c
if(k-t.gb2(t)-6<4)k=q+6
else{j=n.b.a.c
j=k-j.gb2(j)-6
k=j}n.a2(d,o.X(0,new C.k(-x/2,k)))
m=C.h_(l,A.cK,l,l,l,C.cY(l,l,l,l,l,l,l,l,l,D.fSJ,u.a),A.a8,A.cf,l,A.e0,A.cg)
m.f1()
u=m.b
k=u.c
u=u.a.c
m.a2(d,p.X(0,new C.k(-k/2,-u.gb2(u)/2)))},
aH(d){return!0}}
B.aOs.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.bAV.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v)x[v].a5(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bA3()}}
B.aOX.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.bB4.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v)x[v].a5(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bAy()}}
B.aP_.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.bB6.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v)x[v].a5(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bAB()}}
B.Ra.prototype={}
B.Wb.prototype={
S(){return B.i92()}}
B.bmB.prototype={
a1(){this.a3()
this.mx()},
mP(d){var x,w,v,u,t,s=this
s.f+=d
s.e.fJ(0,d,s.y)
for(x=s.z,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v){u=x[v]
u.a=u.a+d*u.c/Math.pow(u.b,1.5)
t=u.b
t-=d*(0.5+1.6/t)*0.6
u.b=t
if(t<=1){u.e=0;++s.as
E.dI(70,"",500,0.3,0.5,"sine")}}A.d.bq(x,new B.dPb())},
b2Y(d){var x,w,v,u=this.Q
if(u.B(0,A.aw))return
x=this.gbbS()
w=d.az(0,new C.k(u.a/2,u.b*0.42))
v=A.h.D(w.gcC()/x,1.5,12)
u=Math.atan2(w.b,w.a)
this.z.push(new B.Ra(u,v,1.2,new C.tU(1,30+A.d6.ag()*40,0.9,0.7).jy()))
B.mJ("bell",60+A.h.R(12-v)*2,400,0.35)},
gbbS(){var x=this.Q
return Math.min(x.a,x.b)*0.07},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.z,m=Math.sqrt(1-1/A.h.D(n.length===0?3:new C.O(n,new B.dP_(),C.U(n).k("O<1,F>")).eK(0,A.pf),1.0001,99))
n=y.p
x=C.a([C.aK(o,o,o,o,D.oN,o,o,o,new B.dP0(p,d),o,o,o,o,"Share",o)],n)
w=C.ch(new B.dP1(p,m))
v=Math.log(p.r)
u=Math.log(1e10)
t=p.r
t=t<1000?A.h.a7(t,0)+" Suns":B.fKj(t)+" Suns"
u=B.j6(A.bj,t,"Mass",1,0,new B.dP3(p),v/u)
v=C.a([new B.e_("Star (10)",!1,new B.dP4(p),o,A.bj,o),new B.e_("Cygnus X-1 (21)",!1,new B.dP5(p),o,A.bj,o),new B.e_("Milky Way core (4 million)",!1,new B.dP6(p),o,A.bj,o),new B.e_("M87 (6.5 billion)",!1,new B.dP7(p),o,A.bj,o)],n)
t=p.w
s=p.x
r=p.y
q=r?A.ln:D.Iv
return B.lW(A.bj,x,'A black hole is so heavy, squeezed into so small a place, that nothing can get out of it once it crosses the edge, called the event horizon. Not even light.\n\nTap anywhere to throw in a star and watch it spiral inwards, faster and faster. The stars behind the hole look bent, because the hole bends light itself (that is called lensing).\n\nChange the mass to see how big its edge is: if the Sun were squeezed into a ball only 3 km wide it would be a black hole. The "Time" number shows how much slower a clock runs for the star that is closest to the edge, as seen by someone far away.',w,"BLACK HOLE",C.x(C.a([u,new B.fk(v,"LIKE",o),new B.fk(C.a([new B.e_("Glowing ring",t,new B.dP8(p),o,A.bj,o),new B.e_("Bent light",s,new B.dP9(p),o,A.bj,o),new B.e_("Music",r,new B.dPa(p),q,A.bj,o),new B.fL(A.nS,"Clear",new B.dP2(p),A.c,o)],n),o,o)],n),A.m,o,A.e,A.O,0,A.p))},
agY(d,e){var x=null
return C.E(C.x(C.a([C.c(d,x,x,x,x,x,x,D.fKP,x,x,x),A.bD,C.c(e,x,2,x,x,x,x,S.xV,A.K,x,x)],y.p),A.m,x,A.e,A.j,0,A.p),1)}}
B.bdi.prototype={
a2(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=b0.a,a8=b0.b
$.T()
x=C.K()
x.r=D.btT.gp(0)
a9.av(new C.a0(0,0,0+a7,0+a8),x)
x=a7/2
w=a8*0.42
v=new C.k(x,w)
u=this.b
t=u.gbbS()*(0.9+0.35*Math.log(u.r)/2.302585092994046)
for(s=u.at,r=s.length,q=t*t*5,p=t*2.2,o=0;o<s.length;s.length===r||(0,C.H)(s),++o){n=s[o]
m=n.a*a7
l=n.b*a8
k=new C.k(m,l)
if(u.x){m-=x
l-=w
j=Math.sqrt(m*m+l*l)
if(j>1){i=j+A.h.D(q/j,0,p)
k=new C.k(x+m/j*i,w+l/j*i)}}m=new C.as(A.U,A.T,A.W,A.X,A.V)
m.r=A.c.j(0.6).gp(0)
a9.O(k,0.9,m)}if(u.x){a7=C.K()
a7.b=A.ab
a7.c=2
a7.r=A.c.j(0.25).gp(0)
a7.y=K.a2q
a9.O(v,t*1.5,a7)}if(u.w)for(a7=t*0.2,h=0;h<90;++h){g=h/90
a8=1.6+g*2.6
f=t*a8
e=1.4/Math.pow(a8,1.5)
d=g*40
for(a8=1-g,s=0.25+0.6*a8,r=-(f*0.55),a8=0.18*a8,a0=0;a0<4;++a0){a1=d+a0*3.141592653589793/2+u.f*e*2.2
a2=Math.sin(a1)>0
a3=Math.cos(a1)*f
q=Math.sin(a1)
p=C.ap(A.uu,A.fE,g)
p.toString
m=Math.cos(a1)
$.T()
l=new C.as(A.U,A.T,A.W,A.X,A.V)
i=a2?1:0.85
l.r=p.j(s*(0.4+(0.5+0.5*m)*0.6)*i).gp(0)
a9.O(new C.k(x+a3,w+q*f*0.28),1.3,l)
if(!a2&&u.x){q=Math.sin(-a1)
m=new C.as(A.U,A.T,A.W,A.X,A.V)
m.r=p.j(a8).gp(0)
a9.O(new C.k(x+a3*0.5,w+(r*Math.abs(q)*0.6-a7)),1,m)}}}a7=t*1.25
$.T()
a8=C.K()
a8.sam(new C.c_(A.A,0.5,A.x,null,0,C.a([A.w,A.w.j(0)],y.O),D.d4R,null).aD(0,C.c0(v,a7)))
a9.O(v,a7,a8)
a8=C.K()
a8.r=A.w.gp(0)
a9.O(v,t,a8)
a8=C.K()
a8.b=A.ab
a8.c=1
a8.r=A.bj.j(0.55).gp(0)
a9.O(v,t,a8)
for(a7=u.z,a8=a7.length,o=0;o<a7.length;a7.length===a8||(0,C.H)(a7),++o){a4=a7[o]
f=t*a4.b
u=x+Math.cos(a4.a)*f
s=w+Math.sin(a4.a)*f*0.9
a5=1+A.h.D(3.5/a4.b,0,5)
a6=3*a5
r=-Math.sin(a4.a)*a6
q=Math.cos(a4.a)*a6
p=new C.as(A.U,A.T,A.W,A.X,A.V)
p.c=4.2/Math.sqrt(a5)
p.d=A.bF
m=a4.d
p.r=m.j(A.h.D(a4.b/2,0.2,1)).gp(0)
a9.ah(new C.k(u-r,s-q),new C.k(u+r,s+q),p)
p=new C.as(A.U,A.T,A.W,A.X,A.V)
p.r=m.j(0.2).gp(0)
p.y=G.pB
a9.O(new C.k(u,s),6,p)}},
aH(d){return!0}}
B.agS.prototype={}
B.X6.prototype={
S(){var x=y.q,w=y.g
return new B.bn5(new C.cA(null,y.z),new B.QB(A.d6),C.a([],x),A.J,A.J,C.a([],x),C.a([],w),C.a([],w),C.a([],w),C.a([],w),A.J,A.J,$,A.bC,0,C.a([],y.X),null,null)}}
B.bn5.prototype={
a1(){this.a3()
this.a0Y()
this.mx()},
a0Y(){var x,w,v,u,t,s,r,q,p=this,o=new C.e1()
o.cV(5)
x=C.a([],y.q)
w=p.Q==="elliptical"?1800:2300
for(v=0;v<w;++v)if(p.Q==="elliptical"){u=Math.pow(o.ag(),1.6)
x.push(new B.agS(u,o.ag()*3.141592653589793*2,(o.ag()-0.5)*0.5*u,25+o.ag()*20))}else{u=Math.pow(o.ag(),0.8)
t=o.aL(p.f)
s=o.ag()
r=t*(6.283185307179586/p.f)+u*p.r+(s-0.5)*(0.55-u*0.25)
s=p.w
if(s>0&&u<0.3*s+0.05){s=o.ht()?0:3.141592653589793
r=s+(o.ag()-0.5)*0.25}s=o.ag()
q=u<0.25?35+o.ag()*15:205+o.ag()*50
x.push(new B.agS(u,r,(s-0.5)*0.05*(1-u),q))}p.ay=x},
cCz(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.ch=!0
l.CW=D.eDW
l.cx=D.eE_
x=new C.e1()
x.cV(9)
w=l.cy
A.d.a6(w)
v=C.a([],y.q)
for(u=0;u<900;++u)v.push(new B.agS(Math.pow(x.ag(),0.8)*0.7,x.ag()*3.141592653589793*2,0,320+x.ag()*30))
A.d.u(w,v)
v=y.g
t=C.a([],v)
for(s=w.length,r=0;r<w.length;w.length===s||(0,C.H)(w),++r){q=w[r]
p=q.b
o=q.a
t.push(new C.k(Math.cos(p)*o,Math.sin(p)*o))}l.dx=t
t=C.a([],v)
for(s=w.length,r=0;r<w.length;w.length===s||(0,C.H)(w),++r){q=w[r]
p=q.b
o=q.a+0.2
t.push(new C.k(-Math.sin(p)*0.55/Math.sqrt(o),Math.cos(p)*0.55/Math.sqrt(o)))}l.fr=t
w=C.a([],v)
for(t=l.ay,s=y.r,t=C.cF(t,0,C.ds(900,"count",s),C.U(t).c),p=t.$ti,t=new C.bN(t,t.gI(0),p.k("bN<ak.E>")),p=p.k("ak.E");t.A();){o=t.d
if(o==null)o=p.a(o)
n=o.b
m=Math.cos(n)
o=o.a
w.push(new C.k(m*o,Math.sin(n)*o))}l.db=w
w=C.a([],v)
for(v=l.ay,v=C.cF(v,0,C.ds(900,"count",s),C.U(v).c),s=v.$ti,v=new C.bN(v,v.gI(0),s.k("bN<ak.E>")),s=s.k("ak.E");v.A();){t=v.d
if(t==null)t=s.a(t)
p=t.b
o=Math.sin(p)
t=t.a+0.2
w.push(new C.k(-o*0.6/Math.sqrt(t),Math.cos(p)*0.6/Math.sqrt(t)))}l.dy=w
l.fy=l.fx=A.J
E.dI(110,"",900,0.5,0.45,"sine")},
mP(d){var x,w,v,u,t,s,r,q=this
q.e.fJ(0,d,q.y)
x=q.at
w=q.ax
q.at=x+d*0.25*w
if(q.ch){v=d*0.9*w
u=q.CW.az(0,q.fx)
t=Math.max(0.25,u.gcC())
s=u.eA(0,t).aG(0,0.9/(t*t))
x=q.fy.X(0,s.aG(0,v))
q.fy=x
w=q.cx.az(0,s.aG(0,v))
q.cx=w
x=q.fx.X(0,x.aG(0,v))
q.fx=x
w=q.CW.X(0,w.aG(0,v))
q.CW=w
r=new B.e65(v)
r.$6(q.db,q.dy,x,w,0.5,0.35)
r.$6(q.dx,q.fr,q.CW,q.fx,0.35,0.5)}},
C(d){var x,w,v,u,t=this,s=null,r=y.p,q=C.a([C.aK(s,s,s,s,D.oN,s,s,s,new B.e5W(t,d),s,s,s,s,"Share",s)],r),p=C.b4(s,s,s,new B.biG(t,s),A.aw),o=A.w.j(0.5),n=C.p(14),m=C.M(A.bB,A.r,1)
if(t.ch)x="Two galaxies falling together. Gravity pulls long tails of stars out. In a few billion years they settle into one big, round galaxy."
else if(t.x)x="Dark matter (purple haze) is about 5 times more than all the stars and gas together. We cannot see it, but its gravity holds the galaxy together."
else x=t.Q==="elliptical"?"An elliptical galaxy: old red and yellow stars swarming in every direction, with little new star making.":"The bright blue arms are where new stars are born. The yellow middle is older stars."
n=C.a([p,C.ao(8,C.r(s,C.c(x,s,s,s,s,s,s,A.Ly,s,s,s),A.f,s,s,new C.q(o,s,m,n,s,s,A.o),s,s,s,s,A.bX,s,s,s),s,s,10,10,s,s)],r)
m=C.a([],r)
for(w=0;w<3;++w){v=D.dq_[w]
p=t.Q===v.a&&!t.ch
m.push(new B.e_(v.b,p,new B.e5X(t,v),s,A.hf,s))}m.push(new B.e_("Collide",t.ch,new B.e5Y(t),A.x9,A.cc,s))
p=C.a([new B.fk(m,"TYPE",s)],r)
if(t.Q!=="elliptical"&&!t.ch){o=t.f
o=B.j6(A.hf,""+o,"Arms",6,2,new B.e5Z(t),o)
m=t.r
A.d.u(p,C.a([o,B.j6(A.hf,A.h.a7(m,1),"Winding",6,0.8,new B.e6_(t),m)],r))}o=t.as
p.push(B.j6(A.hf,""+A.h.R(o*90)+"\xb0","Tilt",1,0.15,new B.e60(t),o))
o=t.ax
p.push(B.j6(A.hf,A.h.a7(o,1)+"x","Speed",4,0,new B.e61(t),o))
o=t.x
m=t.z
x=t.y
u=x?A.ln:D.Iv
p.push(new B.fk(C.a([new B.e_("Dark matter",o,new B.e62(t),s,A.bj,s),new B.e_("You are here",m,new B.e63(t),s,A.aW,s),new B.e_("Music",x,new B.e64(t),u,A.hf,s)],r),s,s))
return B.lW(A.hf,q,'A galaxy is a huge family of stars, gas and dust held together by gravity. Our galaxy, the Milky Way, has 100 to 400 billion stars. Our Sun is one of them, about two thirds of the way out, taking about 230 million years to go once round.\n\nBuild your own: change the number of arms, how tightly they wind, and add a bar through the middle. Try Elliptical for a galaxy shaped like a ball. "Dark matter" shows the invisible stuff that makes the outer stars move faster than the visible stars alone could explain.\n\nCollide: the Milky Way will meet the Andromeda galaxy in about 4.5 billion years. Press Collide to see what that might look like. The stars are so far apart that almost none will actually hit each other.',new C.dS(new C.an(A.a0,s,A.b_,A.t,n,s),t.d),"GALAXY",C.x(p,A.m,s,A.e,A.O,0,A.p))}}
B.biG.prototype={
a2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a1.a,d=a1.b
$.T()
x=C.K()
x.r=D.bwj.gp(0)
a0.av(new C.a0(0,0,0+e,0+d),x)
w=new C.e1()
w.cV(3)
for(v=0;v<90;++v){x=w.ag()
u=w.ag()
t=w.ag()
s=new C.as(A.U,A.T,A.W,A.X,A.V)
s.r=A.c.j(0.15+w.ag()*0.4).gp(0)
a0.O(new C.k(x*e,u*d),t*1.1+0.2,s)}r=new C.k(e/2,d*0.42)
q=Math.min(e*0.46,d*0.36)
e=this.b
if(e.x){d=q*1.3
x=C.K()
x.sam(new C.c_(A.A,0.5,A.x,f,0,C.a([A.ax.j(0.32),A.ax.j(0.12),A.L],y.O),H.a5G,f).aD(0,C.c0(r,d)))
a0.O(r,d,x)}p=new B.dnr(e.as)
d=q*0.3
x=C.K()
x.sam(new C.c_(A.A,0.5,A.x,f,0,C.a([A.h0.j(0.85),A.av.j(0.3),A.L],y.O),f,f).aD(0,C.c0(r,d)))
a0.O(r,d,x)
if(!e.ch){o=C.K()
for(d=e.ay,x=d.length,n=0;n<d.length;d.length===x||(0,C.H)(d),++n){m=d[n]
u=m.a
l=e.x?1/(0.25+u*0.9):1/Math.pow(u+0.18,1.5)*0.35
t=e.at
s=Math.min(l,6)
k=m.b
j=p.$6(Math.cos(k)*u,Math.sin(k)*u,m.c,r,t*s*0.5,q)
s=m.d
t=A.h.F(s,360)
o.r=new I.pC(1,t,s>200?0.45:0.55,1).jy().j(0.35+(1-u)*0.5).gp(0)
a0.O(j,u<0.3?1.3:1,o)}if(e.z&&e.Q!=="elliptical"){l=e.x?1.1976047904191616:1/Math.pow(0.8300000000000001,1.5)*0.35
e=e.at
d=Math.min(l,6)
j=p.$6(Math.cos(0.9)*0.65,Math.sin(0.9)*0.65,0,r,e*d*0.5,q)
$.T()
d=C.K()
d.b=A.ab
d.c=1.6
d.r=A.aW.gp(0)
a0.O(j,9,d)
i=C.h_(f,A.cK,f,f,f,D.fHO,A.a8,A.cf,f,A.e0,A.cg)
i.f1()
i.a2(a0,j.X(0,new C.k(-i.b.c/2,12)))}}else{h=q*0.8
o=C.K()
for(d=e.db,x=d.length,n=0;n<d.length;d.length===x||(0,C.H)(d),++n){g=d[n]
o.r=D.bxH.j(0.6).gp(0)
a0.O(p.$6(g.a,g.b,0,r,0,h),1,o)}for(d=e.dx,x=d.length,n=0;n<d.length;d.length===x||(0,C.H)(d),++n){g=d[n]
o.r=D.brq.j(0.6).gp(0)
a0.O(p.$6(g.a,g.b,0,r,0,h),1,o)}d=e.fx
d=p.$6(d.a,d.b,0,r,0,h)
$.T()
x=C.K()
x.r=A.h0.gp(0)
a0.O(d,5,x)
e=e.CW
e=p.$6(e.a,e.b,0,r,0,h)
x=C.K()
x.r=A.iv.gp(0)
a0.O(e,5,x)}},
aH(d){return!0}}
B.XM.prototype={
S(){return new B.bnV(new C.cA(null,y.z),new B.QB(A.d6),$,A.bC,0,C.a([],y.X),null,null)}}
B.bnV.prototype={
a1(){this.a3()
this.mx()},
mP(d){var x,w,v,u=this
u.e.fJ(0,d,u.Q)
if(!u.x)return
x=u.f
w=u.y
if(x==="seasons")u.r=A.h.F(u.r+d*0.04*w,1)
else{x=A.h.F(u.w+d*0.05*w,1)
u.w=x
v=A.h.bb(x*4)
if(v!==A.h.bb(u.as))B.mJ("bell",60+v*4,500,0.35)
u.as=v}},
gcy5(){var x=this.r
if(x<0.25)return"Spring in the north, autumn in the south"
if(x<0.5)return"Summer in the north, winter in the south"
if(x<0.75)return"Autumn in the north, spring in the south"
return"Winter in the north, summer in the south"},
gcom(){var x=this.w
if(x<0.03||x>0.97)return"New Moon"
if(x<0.22)return"Waxing crescent"
if(x<0.28)return"First quarter"
if(x<0.47)return"Waxing gibbous"
if(x<0.53)return"Full Moon"
if(x<0.72)return"Waning gibbous"
if(x<0.78)return"Last quarter"
return"Waning crescent"},
C(d){var x,w,v,u,t,s=this,r=null,q=y.p,p=C.a([C.aK(r,r,r,r,D.oN,r,r,r,new B.ezA(s,d),r,r,r,r,"Share",r)],q),o=C.E(new C.dS(C.b4(r,r,r,new B.bun(s,r),A.fY),s.d),1)
if(s.f==="seasons")x=s.gcy5()
else{x=s.gcom()
w=A.h.aq(A.h.D(0.5-0.5*Math.cos(s.w*2*3.141592653589793),0,1)*100,1)
v=s.w
if(v>0.45&&v<0.55||v<0.05||v>0.95)v="  \xb7  Spring tides (the biggest)"
else{if(!(v>0.2&&v<0.3))v=v>0.7&&v<0.8
else v=!0
v=v?"  \xb7  Neap tides (the smallest)":""}v=x+"  \xb7  "+w+"% lit"+v
x=v}x=C.x(C.a([o,C.r(r,C.c(x,r,r,r,r,r,r,A_.Fh,A.K,r,r),A.f,r,r,r,r,r,r,r,K.ao5,r,r,1/0)],q),A.m,r,A.e,A.j,0,A.p)
o=s.f
w=s.x
v=w?"Pause":"Play"
w=w?Y.vb:A.fP
u=s.Q
t=u?A.ln:D.Iv
t=C.a([new B.fk(C.a([new B.e_("Seasons",o==="seasons",new B.ezB(s),A.DJ,A.bs,r),new B.e_("Moon phases",o==="moon",new B.ezC(s),A.x6,A.bs,r),new B.e_(v,!1,new B.ezD(s),w,A.bs,r),new B.e_("Music",u,new B.ezE(s),t,A.bs,r)],q),r,r)],q)
if(s.f==="seasons"){o=s.r
o=B.j6(A.bs,D.dpc[A.n.F(A.h.bb(o*12),12)],"Month",1,0,new B.ezF(s),o)
w=s.z
A.d.u(t,C.a([o,B.j6(A.bs,A.h.a7(w,1)+"\xb0","Tilt",90,0,new B.ezG(s),w)],q))}else{q=s.w
t.push(B.j6(A.bs,""+(A.h.bb(q*29.5)+1),"Day of month",1,0,new B.ezH(s),q))}q=s.y
t.push(B.j6(A.bs,A.h.a7(q,1)+"x","Speed",4,0.2,new B.ezI(s),q))
return B.lW(A.bs,p,"SEASONS: Earth is tipped over by 23.4\xb0. When the north leans towards the Sun it is summer there (long days, high Sun), and winter in the south. Six months later it is the other way round. It is not because Earth gets closer to the Sun. Try setting the tilt to 0\xb0: the seasons vanish!\n\nMOON: the Moon always has one half lit by the Sun. As it goes round Earth we see more or less of the lit half: that is the phase. The Moon also pulls the sea towards it, which makes the tides.",x,"SEASONS & MOON",C.x(t,A.m,r,A.e,A.O,0,A.p))}}
B.bun.prototype={
a2(b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=b8.a,b4=b8.b,b5=$.T(),b6=C.K()
b6.r=D.Ck.gp(0)
b7.av(new C.a0(0,0,0+b3,0+b4),b6)
x=new C.e1()
x.cV(4)
for(w=0;w<70;++w){b6=x.ag()
v=x.ag()
u=x.ag()
t=new C.as(A.U,A.T,A.W,A.X,A.V)
t.r=A.c.j(0.2+x.ag()*0.4).gp(0)
b7.O(new C.k(b6*b3,v*b4),u+0.3,t)}b6=b3/2
v=b4/2
s=new C.k(b6,v)
u=this.b
if(u.f==="seasons"){r=b3*0.36
q=b4*0.3
b6=C.bX(s,q*2,r*2)
v=C.K()
v.b=A.ab
v.c=1
v.r=A.aX.gp(0)
b7.c3(b6,v)
v=C.K()
v.sam(D.eOX.aD(0,C.c0(s,34)))
b7.O(s,22,v)
p=u.r*2*3.141592653589793
o=s.X(0,new C.k(Math.cos(p)*r,Math.sin(p)*q))
n=Math.min(b3,b4)*0.075
m=u.z*3.141592653589793/180
l=s.az(0,o).eA(0,s.az(0,o).gcC())
u=b7.c
J.bq(u.save())
u.translate(o.a,o.b)
b4=C.K()
b4.r=D.btP.gp(0)
b7.O(A.J,n,b4)
J.bq(u.save())
b5=new C.aG(b5.r,A.ai,b2,b2,C.a([],y.v))
b5.E(new C.k1(C.c0(A.J,n)))
b7.nC(0,b5)
b5=l.aG(0,n).aG(0,0.35)
b4=n*1.1
b3=C.K()
b3.sam(D.eP4.aD(0,C.c0(A.J,b4)))
b7.O(b5,b4,b3)
u.restore()
b3=-m
b4=Math.sin(b3)
b3=-Math.cos(b3)
k=new C.k(b4,b3)
b5=new C.k(-b4,-b3).aG(0,n).aG(0,1.7)
v=k.aG(0,n).aG(0,1.7)
b6=C.K()
b6.c=2
b6.r=A.c7.gp(0)
b7.ah(b5,v,b6)
b6=k.aG(0,n).aG(0,1.7)
v=C.K()
v.r=A.c7.gp(0)
b7.O(b6,3.2,v)
b3=b4*l.a+b3*l.b
j=-b3
u.restore()
if(Math.abs(j)<0.12)b3="equinox: day and night equal"
else b3=j*Math.sin(m)*0+b3>0?"north leans to Sun":"south leans to Sun"
i=C.h_(b2,A.cK,b2,b2,b2,C.cY(b2,b2,b2,b2,b2,b2,b2,b2,b2,F.ad7,b3),A.a8,A.cf,b2,A.e0,A.cg)
i.f1()
i.a2(b7,o.X(0,new C.k(-i.b.c/2,n+12)))}else{h=Math.min(b3*0.34,b4*0.32)
t=C.K()
t.b=A.ab
t.c=1
t.r=A.aX.gp(0)
b7.O(s,h,t)
for(t=b4*0.2,w=0;w<9;++w){g=t+w*b4*0.075
f=new C.as(A.U,A.T,A.W,A.X,A.V)
f.r=A.aW.j(0.6).gp(0)
f.c=2
b7.ah(new C.k(10,g),new C.k(40,g),f)}n=h*0.25
t=C.K()
t.sam(new C.c_(new C.dn(-0.5,0),1.1,A.x,b2,0,C.a([D.boh,D.alN],y.O),D.dex,b2).aD(0,C.c0(s,n)))
b7.O(s,n,t)
p=3.141592653589793+u.w*2*3.141592653589793
e=s.X(0,new C.k(Math.cos(p)*h,Math.sin(p)*h))
d=h*0.12
t=C.K()
t.r=D.bkU.gp(0)
b7.O(e,d,t)
t=b7.c
J.bq(t.save())
b5=b5.r
g=y.v
f=new C.aG(b5,A.ai,b2,b2,C.a([],g))
f.E(new C.k1(C.c0(e,d)))
b7.nC(0,f)
f=e.a-d
a0=e.b-d
a1=C.K()
a1.r=A.bN.gp(0)
b7.av(new C.a0(f,a0,f+d,a0+d*2),a1)
t.restore()
a2=e.az(0,s).eA(0,e.az(0,s).gcC())
for(f=a2.a,a0=a2.b,a1=n*0.28,a3=0;a3<2;++a3){a4=F.azI[a3]
a5=new C.as(A.U,A.T,A.W,A.X,A.V)
a5.r=A.aI.j(0.45).gp(0)
a5.y=A.kU
b7.O(new C.k(b6+f*a4*n*1.05,v+a0*a4*n*1.05),a1,a5)}b6=b3-b3*0.17
v=b4*0.18
a6=new C.k(b6,v)
a7=Math.min(b3,b4)*0.1
b4=C.K()
b4.r=D.bkP.gp(0)
b7.O(a6,a7,b4)
a8=0.5-0.5*Math.cos(u.w*2*3.141592653589793)
J.bq(t.save())
b4=new C.aG(b5,A.ai,b2,b2,C.a([],g))
b4.E(new C.k1(C.c0(a6,a7)))
b7.nC(0,b4)
u=u.w
a9=new C.aG(b5,A.ai,b2,b2,C.a([],g))
b0=u<0.5?1:-1
b3=v-a7
a9.E(new C.b0(b6,b3))
b4=b0>0
a9.aFC(new C.k(b6,v+a7),b4,new C.aL(a7,a7))
if(a8<0.5)b4=b0<0
a9.aFC(new C.k(b6,b3),b4,new C.aL(a7*Math.abs(1-2*a8),a7))
b4=C.K()
b4.r=A.bN.gp(0)
b7.ae(a9,b4)
t.restore()
t=C.K()
t.b=A.ab
t.c=1
t.r=A.aX.gp(0)
b7.O(a6,a7,t)
b1=C.h_(b2,A.cK,b2,b2,b2,D.fHP,A.a8,A.cf,b2,A.e0,A.cg)
b1.f1()
b1.a2(b7,a6.X(0,new C.k(-b1.b.c/2,a7+6)))}},
aH(d){return!0}}
B.aO_.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.bAM.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v)x[v].a5(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bzA()}}
B.aOp.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.bAU.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v)x[v].a5(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bA_()}}
B.aOV.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a9(0,x.gbE())
x.ab$=null
x.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
B.bB3.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.H)(x),++v)x[v].a5(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bAw()}}
var z=a.updateTypes(["~()","cu(ad5)","P(vS)","P(Ru)","ay<~>()","~(n)","P(ad4)","X7()","XX()","X8()","Wb()","X6()","XR()","XM()","P(Ra)","F(Ra)"])
B.eKX.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.a,p=d.a,o=A.h.D((p-q.x.a)/1e6,0,0.05)
q.x=d
q.y=A.n.aq(p,1000)
for(p=q.f,x=p.length,w=1-1.2*o,v=0;v<x;++v){u=p[v]
t=u.a
s=u.b
r=s.a
s=s.b
u.a=new C.k(t.a+r*o,t.b+s*o)
u.b=new C.k(r*w,s*w)}A.d.bq(p,new B.eKV(q))
if(q.c!=null)p=p.length!==0||q.ax!=null
else p=!1
if(p)q.l(new B.eKW())},
$S:7}
B.eKV.prototype={
$1(d){return this.a.y-d.e>d.f},
$S:z+3}
B.eKW.prototype={
$0(){},
$S:0}
B.eKy.prototype={
$0(){},
$S:0}
B.eKx.prototype={
$0(){},
$S:0}
B.eKH.prototype={
$0(){return B.uO(this.b,this.a.d,"spark-painter")},
$S:0}
B.eKJ.prototype={
$1(d){return this.a.b1O(0,d.b)},
$S:50}
B.eKN.prototype={
$1(d){var x,w=this.a,v=d.b,u=w.ax
if(u!=null){x=u.a
x=x.length===0||A.d.gak(x).az(0,v).gcC()>2.5}else x=!1
if(x)u.a.push(v)
w.aVv(v)
w.cfz(v)
return null},
$S:17}
B.eKI.prototype={
$1(d){return this.a.b1N()},
$S:37}
B.eKO.prototype={
$1(d){return this.a.b1O(0,d.b)},
$S:24}
B.eKP.prototype={
$1(d){return this.a.b1N()},
$S:54}
B.eKQ.prototype={
$0(){var x=this.a
return x.l(new B.eKG(x,this.b))},
$S:0}
B.eKG.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.eKR.prototype={
$0(){var x=this.a
return x.l(new B.eKF(x))},
$S:0}
B.eKF.prototype={
$0(){return this.a.Q=-1},
$S:0}
B.eKS.prototype={
$0(){var x=this.a
return x.l(new B.eKE(x,this.b))},
$S:0}
B.eKE.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.eKT.prototype={
$1(d){var x=this.a
return x.l(new B.eKD(x,d))},
$S:6}
B.eKD.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.eKU.prototype={
$0(){var x=this.a
return x.l(new B.eKC(x))},
$S:0}
B.eKC.prototype={
$0(){var x=this.a
return x.ch=!x.ch},
$S:0}
B.eKK.prototype={
$0(){var x=this.a
return x.l(new B.eKB(x))},
$S:0}
B.eKB.prototype={
$0(){var x=this.a.e
if(x.length!==0)x.pop()},
$S:0}
B.eKL.prototype={
$0(){var x=this.a
return x.l(new B.eKA(x))},
$S:0}
B.eKA.prototype={
$0(){var x=this.a
A.d.a6(x.e)
A.d.a6(x.f)},
$S:0}
B.eKM.prototype={
$0(){var x=this.a
return x.l(new B.eKz(x,this.b))},
$S:0}
B.eKz.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cD9.prototype={
$0(){return C.a8(this.a,!1).hQ()},
$S:0}
B.cDa.prototype={
$0(){var x=this.a
return B.hLf(this.b,x.c,x.e,x.d)},
$S:0}
B.h85.prototype={
$1(d){var x,w=null,v=C.p(24),u=this.a,t=u.j(0.4)
u=C.c(this.b,w,w,w,w,w,w,C.o(w,w,u,w,w,w,w,w,w,w,w,16,w,w,A.u,w,w,!0,w,1.2,w,w,w,w,w,w),w,w,w)
x=C.c(this.c,w,w,w,w,w,w,D.fL3,w,w,w)
return C.es(C.a([C.bM(!1,D.h2v,w,w,!0,w,w,w,new B.h84(d),w,w)],y.p),w,w,F.mb,x,w,w,w,new C.bc(v,new C.az(t,1,A.r,-1)),u,w)},
$S:19}
B.h84.prototype={
$0(){C.a8(this.a,!1).P(null)
return null},
$S:0}
B.cD5.prototype={
$0(){C.f8()
this.a.e.$0()},
$S:0}
B.cD4.prototype={
$0(){C.f8()
this.a.e.$0()},
$S:0}
B.cDb.prototype={
$0(){C.f8()
this.a.e.$0()},
$S:0}
B.cD6.prototype={
$0(){var x=this.a
A.d.U(x.hl$,this.b.bk())
if(x.c!=null)this.c.$0()},
$S:0}
B.cD8.prototype={
$1(d){var x=this.a,w=d.a,v=A.h.D((w-x.ml$.a)/1e6,0,0.04)
x.ml$=d
x.fo$=A.n.aq(w,1000)
x.mP(v)
if(x.c!=null)x.l(new B.cD7())},
$S:7}
B.cD7.prototype={
$0(){},
$S:0}
B.fUK.prototype={
bpo(d){var x=0,w=C.j(y.D),v,u=this,t,s
var $async$$1=C.e(function(e,f){if(e===1)return C.f(f,w)
for(;;)switch(x){case 0:x=3
return C.b(u.a.$1(d),$async$$1)
case 3:t=f
x=4
return C.b(t.hg(A.IR),$async$$1)
case 4:s=f
t.t()
if(s==null)throw C.V(C.bd("no picture"))
v=J.ev(A.dH.gaT(s),s.byteOffset,s.byteLength)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$$1,w)},
$1(d){return this.bpo(d)},
$S:2017}
B.chJ.prototype={
$1(d){var x=this.c,w=this.a,v=w.d,u=v+1
w.d=u
x.$flags&2&&C.aj(x)
x[v]=d
if(u===255){v=this.b.c
v.qf(255)
v.K(0,new Uint8Array(C.c7(x)))
w.d=0}},
$S:28}
B.chI.prototype={
$1(d){var x,w,v=this.a,u=v.c,t=v.b
u=v.c=(u|A.n.e6(d,t))>>>0
t=v.b=t+v.a
for(x=this.b;t>=8;t=u,u=w){x.$1(u&255)
w=v.c>>>8
v.c=w
u=v.b-=8}},
$S:28}
B.ft7.prototype={
$0(){var x=null,w=C.h_(x,A.cK,x,x,x,C.cY(x,x,x,x,x,x,x,x,x,C.o(x,x,this.b,x,x,x,x,x,"monospace",x,x,this.c,x,x,A.Q,x,x,!0,x,x,x,x,x,x,x,x),this.a),A.a8,A.cf,x,A.e0,A.cg)
w.f1()
return w},
$S:277}
B.h_x.prototype={
$0(){return this.a.ag()},
$S:229}
B.fzu.prototype={
$2(d,e){return d.j(A.h.D(d.a*this.a*e,0,1))},
$1(d){return this.$2(d,1)},
$S:2018}
B.fzv.prototype={
$4$blur$shift(d,e,f,g){var x,w=this
$.T()
x=C.K()
x.b=A.ab
x.c=e
x.e=A.dM
x.r=d.gp(0)
if(f!=null)x.y=f
B.E_(w.a,w.b,null,x).a2(w.c,w.d.X(0,g))},
$2(d,e){return this.$4$blur$shift(d,e,null,A.J)},
$3$blur(d,e,f){return this.$4$blur$shift(d,e,f,A.J)},
$S:2019}
B.h_y.prototype={
$2(d,e){return d+this.a[e]},
$S:542}
B.h_z.prototype={
$2(d,e){return d+this.a[e]},
$S:542}
B.fZc.prototype={
$1(d){return this.bpC(d)},
bpC(d){var x=0,w=C.j(y.I),v,u=this,t,s,r,q,p
var $async$$1=C.e(function(e,f){if(e===1)return C.f(f,w)
for(;;)switch(x){case 0:$.T()
t=new C.px(new C.p8())
s=u.a
r=u.b
B.hKw(C.wg(t,null),new C.au(s,r),d/u.c,u.r,u.w,u.x,u.e,u.f,u.d)
q=t.nF()
x=3
return C.b(q.w4(s,r),$async$$1)
case 3:p=f
q.t()
v=p
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$$1,w)},
$S:680}
B.con.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.coi.prototype={
$0(){var x=this.a
x.at=0
x.ax=""},
$S:0}
B.coj.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.coh(x,d))},
$S:6}
B.coh.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cok.prototype={
$0(){var x=this.b?"Your animated title is saved (a moving GIF).":"Could not save here. Try another browser."
return this.a.ax=x},
$S:0}
B.col.prototype={
$0(){return this.a.ax="Could not make the animation. Try a shorter title."},
$S:0}
B.com.prototype={
$0(){return this.a.at=-1},
$S:0}
B.co7.prototype={
$2(d,e){var x=null,w=this.a,v=w.gKq().x
v===$&&C.d()
return C.b4(x,x,x,new B.baO(v,w.e.a.a,w.f,w.r,w.y,w.gu9(),w.x,x),A.fY)},
$S:57}
B.co8.prototype={
$1(d){return this.a.l(new B.co6())},
$S:2}
B.co6.prototype={
$0(){},
$S:0}
B.co9.prototype={
$0(){return this.a.brY(this.b.a)},
$S:0}
B.coa.prototype={
$0(){var x=this.a
return x.l(new B.co5(x,this.b))},
$S:0}
B.co5.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cob.prototype={
$0(){var x=this.a
return x.l(new B.co4(x,this.b))},
$S:0}
B.co4.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.coc.prototype={
$0(){var x=this.a
return x.l(new B.co3(x,this.b))},
$S:0}
B.co3.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cod.prototype={
$0(){var x=this.a
return x.l(new B.co2(x,this.b))},
$S:0}
B.co2.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.coe.prototype={
$0(){var x=this.a
return x.l(new B.co1(x))},
$S:0}
B.co1.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
B.cof.prototype={
$0(){var x=this.a.gKq()
x.il(0,0)
x.dB(0)},
$S:0}
B.cog.prototype={
$1(d){var x=this.a
return x.l(new B.co0(x,d))},
$S:6}
B.co0.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.e6t.prototype={
$0(){return this.a.k1=!1},
$S:0}
B.e6u.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.e6s(x,d))},
$S:z+1}
B.e6s.prototype={
$0(){return this.a.czp(this.b)},
$S:0}
B.e6v.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.e6r(x))},
$S:76}
B.e6r.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.e6w.prototype={
$0(){var x,w,v,u=this.a,t=J.a2(u),s=t.gI(u),r=new Float64Array(s*4)
for(x=0;x<t.gI(u);++x){w=J.t(t.h(u,x),0)*3.141592653589793/180
v=J.t(t.h(u,x),1)*3.141592653589793/180
s=x*4
r[s]=Math.sin(v)
r[s+1]=Math.cos(v)
r[s+2]=Math.sin(w)
r[s+3]=Math.cos(w)}return r},
$S:692}
B.e6p.prototype={
$0(){return this.a.id=D.a7d},
$S:0}
B.e6q.prototype={
$0(){var x=this.b.a,w=C.U(x).k("X<1>")
w=C.pZ(new C.X(x,new B.e6o(this.c),w),6,w.k("L.E"))
x=C.A(w,C.a1(w).k("L.E"))
return this.a.id=x},
$S:0}
B.e6o.prototype={
$1(d){return A.a.q(d.a.toLowerCase(),this.a)},
$S:z+6}
B.e6n.prototype={
$1(d){var x=null,w=C.cf(C.c("Age: 4.54 billion years\nWidth: 12,742 km (circumference 40,075 km)\nSpin: once every 24 hours, about 1,670 km/h at the equator\nTilt: 23.4 degrees, which gives us the seasons\nOrbit: around the Sun in 365.25 days at about 107,000 km/h\nGravity: 9.81 m/s\xb2 at the surface\nSurface: about 71% ocean and 29% land\nMoon: 384,400 km away; its pull makes the tides\nAtmosphere: 78% nitrogen, 21% oxygen\nFarthest from the Sun in July, closest in January",x,x,x,x,x,x,C.o(x,x,A.ae,x,x,x,x,x,x,x,x,14,x,x,x,x,1.55,!0,x,x,x,x,x,x,x,x),x,x,x),A.t,x,A.y,x,x,x,x,x,A.ah)
return C.es(C.a([C.bM(!1,A.pa,x,x,!0,x,x,x,new B.e6m(d),x,x)],y.p),x,x,F.mb,w,x,x,x,x,D.hdp,x)},
$S:19}
B.e6m.prototype={
$0(){C.a8(this.a,!1).P(null)
return null},
$S:0}
B.e6P.prototype={
$0(){return B.uO(this.b,this.a.d,"earth")},
$S:0}
B.e6Q.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=new C.au(e.b,e.d)
p.fy=o
x=p.r
w=p.w
v=p.x
u=p.y
t=p.gXD()
s=p.z
r=y.p
o=C.a([C.ax(A.c_,C.b4(q,q,q,new B.biO(x,w,v,u,t*s,s,p.fx,p.CW,p.cx,p.cy,p.dy,p.fr,q),o),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.e6D(p),new B.e6E(p),new B.e6F(p),q,q,q,q,q,q,q,new B.e6G(p),q,q,q,!1,A.a3)],r)
if(p.r==null&&!p.k1)o.push(D.bg3)
if(p.r==null&&p.k1)o.push(C.at(new C.C(A.pA,C.x(C.a([D.c6m,A.Y,D.hc9,A.ak,D.h4h,A.ay,C.dp(A.vi,q,A.Bo,p.gc5M(),q)],r),A.m,q,A.e,A.O,0,A.p),q),q,q,q))
x=this.b
if(x!=null)o.push(C.ao(8,p.ceX(x),q,q,10,10,q,q))
return new C.dS(new C.an(A.a0,q,A.b_,A.t,o,q),p.d)},
$S:215}
B.e6E.prototype={
$1(d){var x=this.a
x.dx=!0
x.go=x.z
x.at=x.ax=x.ay=null},
$S:284}
B.e6F.prototype={
$1(d){var x,w,v=this.a
if(d.w>=2)v.z=A.h.D(v.go*d.d,0.8,16)
else{x=57.2958/(v.gXD()*v.z)
w=d.a
v.y=v.y-w.a*x
v.x=A.h.D(v.x+w.b*x,-85,85)}},
$S:232}
B.e6D.prototype={
$1(d){var x,w,v=this.a
v.dx=!1
x=57.2958/(v.gXD()*v.z)
w=d.a.a
v.Q=A.h.D(-w.a*x,-160,160)
v.as=A.h.D(w.b*x,-100,100)},
$S:630}
B.e6G.prototype={
$1(d){var x=this.a,w=x.cf_(d.b)
if(w!=null)x.l(new B.e6x(x,w))
else x.l(new B.e6y(x))},
$S:54}
B.e6x.prototype={
$0(){return this.a.aCI(this.b)},
$S:0}
B.e6y.prototype={
$0(){return this.a.fx=null},
$S:0}
B.e6R.prototype={
$0(){var x=this.a
x.e.bQ(0,A.cx)
x.l(new B.e6C(x,this.b))},
$S:0}
B.e6C.prototype={
$0(){var x=this.a
x.id=D.a7d
x.aCI(this.b)},
$S:0}
B.e6V.prototype={
$0(){var x=this.a
return x.l(new B.e6O(x))},
$S:0}
B.e6O.prototype={
$0(){var x=this.a
x.fx=null
x.awa(15,x.y,1)},
$S:0}
B.e6W.prototype={
$0(){var x=this.a
return x.l(new B.e6N(x,this.b))},
$S:0}
B.e6N.prototype={
$0(){var x=this.b.b
return this.a.awa(x.a,x.b,x.c)},
$S:0}
B.e6X.prototype={
$0(){var x=this.a,w=x.r
if(w!=null)x.l(new B.e6M(x,w))},
$S:0}
B.e6M.prototype={
$0(){var x=this.b.a
return this.a.aCI(x[A.d6.aL(x.length)])},
$S:0}
B.e6Y.prototype={
$1(d){var x=this.a
return x.l(new B.e6L(x,d))},
$S:6}
B.e6L.prototype={
$0(){var x=this.a
x.ay=null
x.z=this.b},
$S:0}
B.e6Z.prototype={
$1(d){var x=this.a
return x.l(new B.e6K(x,d))},
$S:6}
B.e6K.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.e7_.prototype={
$1(d){var x=this.a
return x.l(new B.e6J(x,d))},
$S:6}
B.e6J.prototype={
$0(){return this.a.fr=this.b},
$S:0}
B.e70.prototype={
$0(){var x=this.a
return x.l(new B.e6I(x))},
$S:0}
B.e6I.prototype={
$0(){var x=this.a
return x.ch=!x.ch},
$S:0}
B.e71.prototype={
$0(){var x=this.a
return x.l(new B.e6H(x))},
$S:0}
B.e6H.prototype={
$0(){var x=this.a
return x.CW=!x.CW},
$S:0}
B.e6S.prototype={
$0(){var x=this.a
return x.l(new B.e6B(x))},
$S:0}
B.e6B.prototype={
$0(){var x=this.a
return x.cx=!x.cx},
$S:0}
B.e6T.prototype={
$0(){var x=this.a
return x.l(new B.e6A(x))},
$S:0}
B.e6A.prototype={
$0(){var x=this.a
return x.cy=!x.cy},
$S:0}
B.e6U.prototype={
$0(){var x=this.a
return x.l(new B.e6z(x))},
$S:0}
B.e6z.prototype={
$0(){var x=this.a
return x.db=!x.db},
$S:0}
B.e6l.prototype={
$2(d,e){var x=null
return C.E(C.x(C.a([C.c(d,x,x,x,x,x,x,D.aXX,x,x,x),A.vT,C.c(e,x,2,A.a2,x,x,x,A.Xi,x,x,x)],y.p),A.B,x,A.e,A.j,0,A.p),1)},
$S:106}
B.e6k.prototype={
$0(){var x=this.a
return x.l(new B.e6j(x))},
$S:0}
B.e6j.prototype={
$0(){return this.a.fx=null},
$S:0}
B.doh.prototype={
$0(){var x=null,w=C.h_(x,A.cK,x,x,x,C.cY(x,x,x,x,x,x,x,x,x,C.o(x,x,this.c,x,x,x,x,x,x,x,x,this.b,x,x,A.F,x,x,!0,x,x,x,x,x,D.djE,x,x),this.a),A.a8,A.cf,x,A.e0,A.cg)
w.f1()
return w},
$S:277}
B.doi.prototype={
$2(d,e){var x,w,v,u=this,t=Math.sin(d),s=Math.cos(d),r=e-u.a,q=Math.sin(r),p=Math.cos(r)
r=u.b
x=u.c
if(r*t+x*s*p<0)return null
w=u.d
v=u.e
return new C.k(w.a+v*s*q,w.b-v*(x*t-r*s*p))},
$S:2022}
B.fuK.prototype={
$0(){return D.e6m},
$S:z+7}
B.fuL.prototype={
$0(){return D.euU},
$S:z+8}
B.fuM.prototype={
$0(){return D.e6o},
$S:z+9}
B.fuN.prototype={
$0(){return D.dXs},
$S:z+10}
B.fuO.prototype={
$0(){return D.e6l},
$S:z+11}
B.fuP.prototype={
$0(){return D.et1},
$S:z+12}
B.fuQ.prototype={
$0(){return D.et_},
$S:z+13}
B.eRS.prototype={
$1(d){},
$S:z+1}
B.eRT.prototype={
$1(d){},
$S:76}
B.eRP.prototype={
$0(){return C.a8(this.a,!1).hQ()},
$S:0}
B.eRQ.prototype={
$0(){var x=this.a
return x.l(new B.eRO(x))},
$S:0}
B.eRO.prototype={
$0(){var x=this.a
return x.d=A.n.F(x.gaVV()+1,16)},
$S:0}
B.eRR.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=(e.b-20)/3,l=y.p,k=C.a([],l)
for(x=$.hPh(),w=m*1.15,v=y.O,u=0;u<7;++u){t=x[u]
s=Math.max(w,140)
r=new C.aL(18,18)
q=t.d
p=new C.az(q.j(0.5),1,A.r,-1)
o=C.a([q.j(0.28),D.bwf],v)
k.push(C.ax(n,C.r(n,C.x(C.a([C.W(t.c,q,n,n,n,30),A.P,C.c(t.a,n,2,n,n,n,n,D.fPR,A.K,n,n),A.cU,C.c(t.b,n,2,n,n,n,n,D.fVg,A.K,n,n)],l),A.m,n,A.bb,A.j,0,A.p),A.f,n,n,new C.q(n,n,new C.bD(p,p,p,p),new C.bb(r,r,r,r),n,new C.ab(A.aC,A.aH,A.x,o,n,n),A.o),n,s,n,n,A.ct,n,n,m),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new B.eRN(d,t),n,n,n,n,n,n,!1,A.a3))}return C.bY(A.hr,k,A.bp,n,10,10)},
$S:168}
B.eRN.prototype={
$0(){return C.a8(this.a,!1).cg(C.ek(new B.eRM(this.b),!1,null,y.H))},
$S:0}
B.eRM.prototype={
$1(d){return this.a.e.$0()},
$S:42}
B.eKc.prototype={
$0(){var x=this.a
x.Q=x.z=this.b
if(x.w<2.2)x.w=2.6},
$S:0}
B.eKn.prototype={
$0(){return B.uO(this.b,this.a.d,"solar-system")},
$S:0}
B.eKo.prototype={
$2(d,e){var x,w=null,v=this.a,u=new C.au(e.b,e.d)
v.ch=u
u=C.a([C.ax(A.c_,C.b4(w,w,w,new B.bvC(v,w),u),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.eKk(v),new B.eKl(v),w,w,w,w,w,w,w,new B.eKm(v),w,w,w,!1,A.a3)],y.p)
x=this.b
if(x!=null)u.push(C.ao(8,v.cf1(x),w,w,10,10,w,w))
return new C.dS(new C.an(A.a0,w,A.b_,A.t,u,w),v.d)},
$S:215}
B.eKk.prototype={
$1(d){var x=this.a
x.y=x.w
x.Q=null},
$S:284}
B.eKl.prototype={
$1(d){var x=this.a
if(d.w>=2)x.w=A.h.D(x.y*d.d,0.5,9)
else x.x=x.x.X(0,d.a)},
$S:232}
B.eKm.prototype={
$1(d){var x=this.a,w=x.cf4(d.b)
if(w!=null)x.b2X(w)},
$S:54}
B.eKp.prototype={
$0(){var x=this.a
return x.l(new B.eKj(x))},
$S:0}
B.eKj.prototype={
$0(){var x=this.a
x.z=x.Q=null
x.x=A.J
x.w=1},
$S:0}
B.eKq.prototype={
$0(){return this.a.b2X(this.b)},
$S:0}
B.eKr.prototype={
$1(d){var x=this.a
return x.l(new B.eKi(x,d))},
$S:6}
B.eKi.prototype={
$0(){return this.a.r=Math.exp(this.b*Math.log(3651))-1},
$S:0}
B.eKs.prototype={
$1(d){var x=this.a
return x.l(new B.eKh(x,d))},
$S:6}
B.eKh.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.eKt.prototype={
$0(){var x=this.a
return x.l(new B.eKg(x))},
$S:0}
B.eKg.prototype={
$0(){var x=this.a
return x.as=!x.as},
$S:0}
B.eKu.prototype={
$0(){var x=this.a
return x.l(new B.eKf(x))},
$S:0}
B.eKf.prototype={
$0(){var x=this.a
return x.at=!x.at},
$S:0}
B.eKv.prototype={
$0(){var x=this.a
return x.l(new B.eKe(x))},
$S:0}
B.eKe.prototype={
$0(){var x=this.a
return x.ax=!x.ax},
$S:0}
B.eKw.prototype={
$0(){var x=this.a
return x.l(new B.eKd(x))},
$S:0}
B.eKd.prototype={
$0(){var x=this.a
return x.ay=!x.ay},
$S:0}
B.eKb.prototype={
$1(d){var x
if(d>=730){x=d>8000?0:1
x=A.h.a7(d/365.25,x)+" Earth years"}else x=A.h.a7(d,0)+" Earth days"
return x},
$S:325}
B.eKa.prototype={
$2(d,e){var x=null
return C.E(C.x(C.a([C.c(d,x,x,x,x,x,x,D.aXX,x,x,x),A.vT,C.c(e,x,2,A.a2,x,x,x,A.Xi,x,x,x)],y.p),A.B,x,A.e,A.j,0,A.p),1)},
$S:106}
B.eK9.prototype={
$0(){var x=this.a
return x.l(new B.eK8(x))},
$S:0}
B.eK8.prototype={
$0(){var x=this.a
x.Q=x.z=null},
$S:0}
B.fbZ.prototype={
$0(){var x=null,w=C.h_(x,A.cK,x,x,x,C.cY(x,x,x,x,x,x,x,x,x,C.o(x,x,this.c,x,x,x,x,x,x,x,x,this.b,x,x,A.F,x,x,!0,x,x,x,x,x,K.TG,x,x),this.a),A.a8,A.cf,x,A.e0,A.cg)
w.f1()
return w},
$S:277}
B.fc_.prototype={
$1(d){return d.c>0},
$S:z+2}
B.fc0.prototype={
$1(d){return d.c>0},
$S:z+2}
B.e75.prototype={
$0(){},
$S:0}
B.e7y.prototype={
$1(d){return d!=null},
$S:459}
B.e7k.prototype={
$0(){var x=this.a
return x.l(new B.e7b(x,this.b))},
$S:0}
B.e7b.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
B.e7l.prototype={
$0(){var x=this.a
return x.l(new B.e7a(x))},
$S:0}
B.e7a.prototype={
$0(){return this.a.f=!1},
$S:0}
B.e7m.prototype={
$0(){var x=this.a
return x.l(new B.e7j(x))},
$S:0}
B.e7j.prototype={
$0(){return this.a.f=!0},
$S:0}
B.e7q.prototype={
$0(){var x=this.a
return x.l(new B.e7i(x))},
$S:0}
B.e7i.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
B.e7r.prototype={
$1(d){var x=this.a
return x.l(new B.e7h(x,d))},
$S:6}
B.e7h.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.e7s.prototype={
$0(){var x=this.a
return x.l(x.gcCG())},
$S:0}
B.e7t.prototype={
$1(d){var x=this.a
return x.l(new B.e7g(x,d))},
$S:6}
B.e7g.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.e7u.prototype={
$1(d){var x=this.a
return x.l(new B.e7f(x,d))},
$S:6}
B.e7f.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.e7v.prototype={
$1(d){var x=this.a
return x.l(new B.e7e(x,d))},
$S:6}
B.e7e.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.e7w.prototype={
$1(d){var x=this.a
return x.l(new B.e7d(x,d))},
$S:6}
B.e7d.prototype={
$0(){return this.a.ch=this.b},
$S:0}
B.e7x.prototype={
$0(){var x=this.a
return x.l(new B.e7c(x))},
$S:0}
B.e7c.prototype={
$0(){return this.a.ay=4},
$S:0}
B.e7n.prototype={
$0(){var x=this.a
return x.l(new B.e79(x))},
$S:0}
B.e79.prototype={
$0(){return this.a.ay=7.67},
$S:0}
B.e7o.prototype={
$0(){var x=this.a
return x.l(new B.e78(x))},
$S:0}
B.e78.prototype={
$0(){return this.a.ay=9},
$S:0}
B.e7p.prototype={
$0(){var x=this.a
return x.l(new B.e77(x))},
$S:0}
B.e77.prototype={
$0(){return this.a.ay=11.3},
$S:0}
B.e74.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a1.b/5,g=a1.d,f=g-60,e=y.p,d=C.a([C.bT(0,new C.bQ(new C.q(D.buo,i,i,C.p(20),i,i,A.o),A.bl,i,i),0,0,0)],e)
for(x=this.a,w=x.as,v=y.V,u=h/2,g-=f,t=f-54-22,s=x.z,r=0;r<5;++r){q=r*h
p=D.Ap[r]
o=C.b1(p.d)
p=C.x(C.a([C.c(p.a,i,i,i,i,i,i,new C.I(!0,o,i,i,i,i,12.5,A.u,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),C.c(C.v(D.Ap[r].b)+" m/s\xb2",i,i,i,i,i,i,D.fUA,i,i,i)],e),A.m,i,A.e,A.j,0,A.p)
o=q+u
n=C.r(i,i,A.f,A.ds,i,i,i,i,i,i,i,i,i,1)
m=s[r]
l=x.f?C.W(L.Dm,C.b1(D.Ap[r].d),i,i,i,22):C.r(i,i,A.f,i,i,new C.q(C.b1(D.Ap[r].d),i,i,i,C.a([new C.ad(0,A.I,C.b1(D.Ap[r].d).j(0.6),A.J,10)],v),i,A.a6),i,22,i,i,i,i,i,22)
k=C.r(i,i,A.f,C.b1(D.Ap[r].d).j(0.6),i,i,i,3,i,A.fv,i,i,i,i)
j=w[r]
if(j==null)j=x.x?"\u2026":"\u2014"
else j=A.h.a7(j,2)+" s"
j=C.c(j,i,i,i,i,i,i,A.w3,i,i,i)
A.d.u(d,C.a([new C.cS(q,8,i,i,h,i,p,i),new C.cS(o-0.5,54,i,g,i,i,n,i),new C.cS(o-11,54+t*(m/20),i,i,i,i,l,i),new C.cS(q,i,i,8,h,i,C.x(C.a([k,A.at,j,C.c(w[r]==null?"":"to land",i,i,i,i,i,i,D.fMi,i,i,i)],e),A.m,i,A.e,A.j,0,A.p),i)],e))}if(!x.x&&A.d.cD(w,new B.e73()))d.push(D.bgu)
return new C.an(A.a0,i,A.ac,A.t,d,i)},
$S:69}
B.e73.prototype={
$1(d){return d==null},
$S:459}
B.e76.prototype={
$2(d,e){var x,w=null,v=this.a,u=this.b,t=u.b,s=v.at*t/9.81,r=A.h.D(Math.log(s+1)/Math.log(v.at*274/9.81+1),0.02,1),q=C.p(8)
q=C.r(w,w,A.f,w,w,new C.q(A.c.j(0.05),w,w,q,w,w,A.o),w,26,w,w,w,w,w,w)
u=u.c
u=C.db(w,w,w,w,A.b4,new C.q(w,w,w,C.p(8),w,new C.ab(A.a5,A.a9,A.x,C.a([C.b1(u).j(0.9),C.b1(u).j(0.4)],y.O),w,w),A.o),A.ig,w,26,w,w,w,w,w,e.b*r)
x=s<100?A.h.a7(s,1):B.HY(s)
v=v.ax*9.81/t
v=v<10?A.h.a7(v,2):A.h.a7(v,0)
return new C.an(A.a0,w,A.ac,A.t,C.a([q,u,C.ao(w,C.c(x+" kg  \xb7  jump "+v+" m",w,w,w,w,w,w,D.fSP,w,w,w),w,w,8,w,4,w)],y.p),w)},
$S:69}
B.e72.prototype={
$2(d,e){var x,w=null,v=e.b,u=e.d,t=Math.min(v,u),s=this.a,r=s.ch,q=s.cx,p=s.db,o=s.CW||p.length!==0
o=C.b4(w,w,w,new B.bdW(new C.k(v/2,u/2+u*0.05),t*0.18/6371*(2/r),q,p,o,w),A.aw)
p=A.w.j(0.55)
q=C.p(14)
r=C.M(A.bB,A.r,1)
v=s.dx
u=v.length===0?"Set a speed and press Fire!":v
if(A.a.q(v,"forever")||A.a.q(v,"again"))v=A.be
else v=A.a.q(v,"escapes")?A.aI:A.c
v=C.c(u,w,w,w,w,w,w,C.o(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
u=A.h.a7(Math.sqrt(58.86870477034412),1)
t=A.h.a7(Math.sqrt(117.73740954068823),1)
s=s.CW?"  Height now: "+B.HY(A.h.D(s.cx.gcC()-6371,0,9e9))+" km":""
x=y.p
return new C.an(A.a0,w,A.b_,A.t,C.a([o,C.ao(w,C.r(w,C.x(C.a([v,A.bD,C.c("Circular orbit here: "+u+" km/s.  Escape speed: "+t+" km/s."+s,w,w,w,w,w,w,G.aZM,w,w,w)],x),A.B,w,A.e,A.O,0,A.p),A.f,w,w,new C.q(p,w,r,q,w,w,A.o),w,w,w,w,A.bX,w,w,w),w,w,12,12,8,w)],x),w)},
$S:69}
B.eCy.prototype={
$0(){return B.uO(this.b,this.a.d,"size-compare")},
$S:0}
B.eCz.prototype={
$0(){var x=this.a
return x.l(new B.eCx(x,this.b))},
$S:0}
B.eCx.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.eCA.prototype={
$0(){var x=this.a
return x.l(new B.eCw(x,this.b))},
$S:0}
B.eCw.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.fa7.prototype={
$3(d,e,f){var x,w,v=this.a
$.T()
x=C.K()
x.r=f.j(0.2).gp(0)
x.y=new C.h3(A.I,Math.max(2,e*0.18))
v.O(d,e*1.12,x)
x=C.K()
w=C.ap(f,A.w,0.6)
w.toString
x.sam(new C.c_(O.BG,0.5,A.x,null,0,C.a([A.c,f,w],y.O),N.Td,null).aD(0,C.c0(d,e)))
v.O(d,e,x)},
$S:2023}
B.dPb.prototype={
$1(d){return d.e<=0},
$S:z+14}
B.dP_.prototype={
$1(d){return d.b},
$S:z+15}
B.dP0.prototype={
$0(){return B.uO(this.b,this.a.d,"black-hole")},
$S:0}
B.dP1.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=new C.au(e.b,e.d)
q.Q=p
p=C.ax(A.c_,C.b4(r,r,r,new B.bdi(q,r),p),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.dOY(q),r,r,r,r,r,r,r,r,r,new B.dOZ(q),r,r,r,r,!1,A.a3)
x=A.w.j(0.55)
w=C.p(14)
v=C.M(A.bB,A.r,1)
u=q.r
if(u<1000)u=A.h.a7(u,u<10?1:0)+" Suns"
else u=B.fKj(u)+" Suns"
u=q.agY("MASS",u)
t=2.953*q.r
s=y.p
s=C.a([p,C.ao(r,C.r(r,C.B(C.a([u,q.agY("EDGE WIDTH",(t<100?A.h.a7(t,1):B.HY(t))+" km"),q.agY("TIME",A.h.a7(this.b*100,0)+"%"),q.agY("EATEN",""+q.as)],s),A.m,r,A.e,A.j,0,r,r),A.f,r,r,new C.q(x,r,v,w,r,r,A.o),r,r,r,r,A.bX,r,r,r),r,r,10,10,8,r)],s)
if(q.z.length===0&&q.as===0)s.push(D.eO3)
return new C.dS(new C.an(A.a0,r,A.b_,A.t,s,r),q.d)},
$S:215}
B.dOZ.prototype={
$1(d){return this.a.b2Y(d.b)},
$S:24}
B.dOY.prototype={
$1(d){if(A.d6.ag()<0.12)this.a.b2Y(d.b)},
$S:17}
B.dP3.prototype={
$1(d){var x=this.a
return x.l(new B.dOX(x,d))},
$S:6}
B.dOX.prototype={
$0(){return this.a.r=Math.max(3,Math.exp(this.b*Math.log(1e10)))},
$S:0}
B.dP4.prototype={
$0(){var x=this.a
return x.l(new B.dOW(x))},
$S:0}
B.dOW.prototype={
$0(){return this.a.r=10},
$S:0}
B.dP5.prototype={
$0(){var x=this.a
return x.l(new B.dOV(x))},
$S:0}
B.dOV.prototype={
$0(){return this.a.r=21},
$S:0}
B.dP6.prototype={
$0(){var x=this.a
return x.l(new B.dOU(x))},
$S:0}
B.dOU.prototype={
$0(){return this.a.r=43e5},
$S:0}
B.dP7.prototype={
$0(){var x=this.a
return x.l(new B.dOT(x))},
$S:0}
B.dOT.prototype={
$0(){return this.a.r=65e8},
$S:0}
B.dP8.prototype={
$0(){var x=this.a
return x.l(new B.dOS(x))},
$S:0}
B.dOS.prototype={
$0(){var x=this.a
return x.w=!x.w},
$S:0}
B.dP9.prototype={
$0(){var x=this.a
return x.l(new B.dOR(x))},
$S:0}
B.dOR.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.dPa.prototype={
$0(){var x=this.a
return x.l(new B.dOQ(x))},
$S:0}
B.dOQ.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.dP2.prototype={
$0(){var x=this.a
return x.l(new B.dOP(x))},
$S:0}
B.dOP.prototype={
$0(){var x=this.a
A.d.a6(x.z)
x.as=0},
$S:0}
B.e65.prototype={
$6(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=f.a,w=f.b,v=g.a,u=g.b,t=this.a,s=0;s<d.length;++s){r=d[s]
q=r.a
p=x-q
r=r.b
o=w-r
q=v-q
r=u-r
n=Math.max(0.12,Math.sqrt(p*p+o*o))
m=Math.max(0.12,Math.sqrt(q*q+r*r))
l=e[s]
k=h/(n*n)
j=i/(m*m)
q=l.a+(p/n*k+q/m*j)*t
j=l.b+(o/n*k+r/m*j)*t
e[s]=new C.k(q,j)
r=d[s]
d[s]=new C.k(r.a+q*t,r.b+j*t)}},
$S:2024}
B.e5W.prototype={
$0(){return B.uO(this.b,this.a.d,"galaxy")},
$S:0}
B.e5X.prototype={
$0(){var x=this.a
return x.l(new B.e5V(x,this.b))},
$S:0}
B.e5V.prototype={
$0(){var x,w=this.a
w.ch=!1
x=this.b.a
w.Q=x
w.w=x==="barred"?1:0
w.a0Y()},
$S:0}
B.e5Y.prototype={
$0(){var x=this.a
return x.l(new B.e5U(x))},
$S:0}
B.e5U.prototype={
$0(){var x=this.a
if(x.Q==="elliptical"){x.Q="spiral"
x.a0Y()}x.cCz()},
$S:0}
B.e5Z.prototype={
$1(d){var x=this.a
return x.l(new B.e5T(x,d))},
$S:6}
B.e5T.prototype={
$0(){var x=this.a
x.f=A.h.R(this.b)
x.a0Y()},
$S:0}
B.e6_.prototype={
$1(d){var x=this.a
return x.l(new B.e5S(x,d))},
$S:6}
B.e5S.prototype={
$0(){var x=this.a
x.r=this.b
x.a0Y()},
$S:0}
B.e60.prototype={
$1(d){var x=this.a
return x.l(new B.e5R(x,d))},
$S:6}
B.e5R.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.e61.prototype={
$1(d){var x=this.a
return x.l(new B.e5Q(x,d))},
$S:6}
B.e5Q.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.e62.prototype={
$0(){var x=this.a
return x.l(new B.e5P(x))},
$S:0}
B.e5P.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.e63.prototype={
$0(){var x=this.a
return x.l(new B.e5O(x))},
$S:0}
B.e5O.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
B.e64.prototype={
$0(){var x=this.a
return x.l(new B.e5N(x))},
$S:0}
B.e5N.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.dnr.prototype={
$6(d,e,f,g,h,i){return g.X(0,new C.k((d*Math.cos(h)-e*Math.sin(h))*i,(d*Math.sin(h)+e*Math.cos(h))*i*this.a-f*i*0.9))},
$S:2025}
B.ezA.prototype={
$0(){return B.uO(this.b,this.a.d,"seasons-moon")},
$S:0}
B.ezB.prototype={
$0(){var x=this.a
return x.l(new B.ezz(x))},
$S:0}
B.ezz.prototype={
$0(){return this.a.f="seasons"},
$S:0}
B.ezC.prototype={
$0(){var x=this.a
return x.l(new B.ezy(x))},
$S:0}
B.ezy.prototype={
$0(){return this.a.f="moon"},
$S:0}
B.ezD.prototype={
$0(){var x=this.a
return x.l(new B.ezx(x))},
$S:0}
B.ezx.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.ezE.prototype={
$0(){var x=this.a
return x.l(new B.ezw(x))},
$S:0}
B.ezw.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
B.ezF.prototype={
$1(d){var x=this.a
return x.l(new B.ezv(x,d))},
$S:6}
B.ezv.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.ezG.prototype={
$1(d){var x=this.a
return x.l(new B.ezu(x,d))},
$S:6}
B.ezu.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.ezH.prototype={
$1(d){var x=this.a
return x.l(new B.ezt(x,d))},
$S:6}
B.ezt.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ezI.prototype={
$1(d){var x=this.a
return x.l(new B.ezs(x,d))},
$S:6}
B.ezs.prototype={
$0(){return this.a.y=this.b},
$S:0};(function aliases(){var x=B.aP0.prototype
x.bAC=x.t
x=B.aHe.prototype
x.bxd=x.t
x=B.aOq.prototype
x.bA1=x.t
x=B.aOr.prototype
x.bA2=x.t
x=B.aOs.prototype
x.bA3=x.t
x=B.aOX.prototype
x.bAy=x.t
x=B.aP_.prototype
x.bAB=x.t
x=B.aO_.prototype
x.bzA=x.t
x=B.aOp.prototype
x.bA_=x.t
x=B.aOV.prototype
x.bAw=x.t})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aul.prototype,"gceU","ceV",0)
x(v,"gcSg","a65",4)
x(v=B.aG6.prototype,"gc5M","b_f",0)
w(v,"gceY","ceZ",5)
x(v,"gbTw","bTx",0)
x(v=B.aG7.prototype,"gcCG","cCH",0)
x(v,"gcf2","cf3",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(C.aF,[B.boT,B.Ru,B.nW,B.chH,B.fnX,B.ad4,B.ad5,B.vS,B.QC,B.yO,B.QB,B.bxA,B.Ra,B.agS])
w(C.ah,[B.XY,B.Y8,B.X7,B.Yb,B.XX,B.X8,B.XR,B.Wb,B.X6,B.XM])
w(C.ai,[B.aP0,B.aHe,B.aOq,B.bob,B.aP_,B.aOs,B.aOX,B.aO_,B.aOp,B.aOV])
v(B.bo_,B.aP0)
w(C.hi,[B.eKX,B.eKV,B.eKJ,B.eKN,B.eKI,B.eKO,B.eKP,B.eKT,B.h85,B.cD8,B.fUK,B.chJ,B.chI,B.fzu,B.fzv,B.fZc,B.coj,B.co8,B.cog,B.e6u,B.e6v,B.e6o,B.e6n,B.e6E,B.e6F,B.e6D,B.e6G,B.e6Y,B.e6Z,B.e7_,B.eRS,B.eRT,B.eRM,B.eKk,B.eKl,B.eKm,B.eKr,B.eKs,B.eKb,B.fc_,B.fc0,B.e7y,B.e7r,B.e7t,B.e7u,B.e7v,B.e7w,B.e73,B.fa7,B.dPb,B.dP_,B.dOZ,B.dOY,B.dP3,B.e65,B.e5Z,B.e6_,B.e60,B.e61,B.dnr,B.ezF,B.ezG,B.ezH,B.ezI])
w(C.iJ,[B.eKW,B.eKy,B.eKx,B.eKH,B.eKQ,B.eKG,B.eKR,B.eKF,B.eKS,B.eKE,B.eKD,B.eKU,B.eKC,B.eKK,B.eKB,B.eKL,B.eKA,B.eKM,B.eKz,B.cD9,B.cDa,B.h84,B.cD5,B.cD4,B.cDb,B.cD6,B.cD7,B.ft7,B.h_x,B.con,B.coi,B.coh,B.cok,B.col,B.com,B.co6,B.co9,B.coa,B.co5,B.cob,B.co4,B.coc,B.co3,B.cod,B.co2,B.coe,B.co1,B.cof,B.co0,B.e6t,B.e6s,B.e6r,B.e6w,B.e6p,B.e6q,B.e6m,B.e6P,B.e6x,B.e6y,B.e6R,B.e6C,B.e6V,B.e6O,B.e6W,B.e6N,B.e6X,B.e6M,B.e6L,B.e6K,B.e6J,B.e70,B.e6I,B.e71,B.e6H,B.e6S,B.e6B,B.e6T,B.e6A,B.e6U,B.e6z,B.e6k,B.e6j,B.doh,B.fuK,B.fuL,B.fuM,B.fuN,B.fuO,B.fuP,B.fuQ,B.eRP,B.eRQ,B.eRO,B.eRN,B.eKc,B.eKn,B.eKp,B.eKj,B.eKq,B.eKi,B.eKh,B.eKt,B.eKg,B.eKu,B.eKf,B.eKv,B.eKe,B.eKw,B.eKd,B.eK9,B.eK8,B.fbZ,B.e75,B.e7k,B.e7b,B.e7l,B.e7a,B.e7m,B.e7j,B.e7q,B.e7i,B.e7h,B.e7s,B.e7g,B.e7f,B.e7e,B.e7d,B.e7x,B.e7c,B.e7n,B.e79,B.e7o,B.e78,B.e7p,B.e77,B.eCy,B.eCz,B.eCx,B.eCA,B.eCw,B.dP0,B.dOX,B.dP4,B.dOW,B.dP5,B.dOV,B.dP6,B.dOU,B.dP7,B.dOT,B.dP8,B.dOS,B.dP9,B.dOR,B.dPa,B.dOQ,B.dP2,B.dOP,B.e5W,B.e5X,B.e5V,B.e5Y,B.e5U,B.e5T,B.e5S,B.e5R,B.e5Q,B.e62,B.e5P,B.e63,B.e5O,B.e64,B.e5N,B.ezA,B.ezB,B.ezz,B.ezC,B.ezy,B.ezD,B.ezx,B.ezE,B.ezw,B.ezv,B.ezu,B.ezt,B.ezs])
w(C.mY,[B.bvF,B.baO,B.biO,B.bvC,B.bdW,B.bva,B.bdi,B.biG,B.bun])
w(C.av,[B.b9V,B.e_,B.fk,B.b9W,B.fL,B.Gt])
w(C.jf,[B.h_y,B.h_z,B.co7,B.e6Q,B.e6l,B.doi,B.eRR,B.eKo,B.eKa,B.e74,B.e76,B.e72,B.dP1])
v(B.aul,B.aHe)
v(B.aOr,B.aOq)
v(B.aG6,B.aOr)
v(B.bB6,B.aP_)
v(B.bnZ,B.bB6)
v(B.bAV,B.aOs)
v(B.aG7,B.bAV)
v(B.bB4,B.aOX)
v(B.bnW,B.bB4)
v(B.bAM,B.aO_)
v(B.bmB,B.bAM)
v(B.bAU,B.aOp)
v(B.bn5,B.bAU)
v(B.bB3,B.aOV)
v(B.bnV,B.bB3)
x(B.aP0,C.cl)
x(B.aHe,C.cl)
x(B.aOq,C.cl)
x(B.aOr,B.nW)
x(B.aOs,C.cl)
x(B.bAV,B.nW)
x(B.aOX,C.cl)
x(B.bB4,B.nW)
x(B.aP_,C.cl)
x(B.bB6,B.nW)
x(B.aO_,C.cl)
x(B.bAM,B.nW)
x(B.aOp,C.cl)
x(B.bAU,B.nW)
x(B.aOV,C.cl)
x(B.bB3,B.nW)})()
C.j9(b.typeUniverse,JSON.parse('{"XY":{"ah":[],"w":[]},"bo_":{"ai":["XY"]},"bvF":{"aC":[]},"b9V":{"av":[],"w":[]},"e_":{"av":[],"w":[]},"fk":{"av":[],"w":[]},"b9W":{"av":[],"w":[]},"fL":{"av":[],"w":[]},"Gt":{"av":[],"w":[]},"Y8":{"ah":[],"w":[]},"baO":{"aC":[]},"aul":{"ai":["Y8"]},"X7":{"ah":[],"w":[]},"aG6":{"ai":["X7"]},"biO":{"aC":[]},"Yb":{"ah":[],"w":[]},"bob":{"ai":["Yb"]},"XX":{"ah":[],"w":[]},"X8":{"ah":[],"w":[]},"XR":{"ah":[],"w":[]},"bnZ":{"ai":["XX"]},"bvC":{"aC":[]},"aG7":{"ai":["X8"]},"bdW":{"aC":[]},"bnW":{"ai":["XR"]},"bva":{"aC":[]},"Wb":{"ah":[],"w":[]},"X6":{"ah":[],"w":[]},"XM":{"ah":[],"w":[]},"bmB":{"ai":["Wb"]},"bdi":{"aC":[]},"bn5":{"ai":["X6"]},"biG":{"aC":[]},"bnV":{"ai":["XM"]},"bun":{"aC":[]}}'))
C.RP(b.typeUniverse,JSON.parse('{"nW":1}'))
var y=(function rtii(){var x=C.ar
return{I:x("rU"),V:x("N<ad>"),O:x("N<u>"),l:x("N<C6>"),y:x("N<ag<C6>>"),f:x("N<ag<ag<F>>>"),b:x("N<ag<F>>"),x:x("N<ag<G>>"),g:x("N<k>"),E:x("N<yu>"),v:x("N<hd>"),L:x("N<+(n,n)>"),c:x("N<+(n,n,Z)>"),S:x("N<d0>"),s:x("N<n>"),X:x("N<KN>"),h:x("N<ad4>"),a:x("N<dE>"),p:x("N<w>"),u:x("N<lh>"),A:x("N<Ra>"),Z:x("N<Ru>"),G:x("N<boT>"),q:x("N<agS>"),n:x("N<F>"),t:x("N<G>"),z:x("cA<ai<ah>>"),j:x("ag<@>"),d:x("a7<n,@>"),m:x("iL"),P:x("cu"),U:x("ad5"),D:x("dE"),J:x("lk"),w:x("P"),i:x("F"),r:x("G"),W:x("oz?"),B:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bg3=new C.cw(A.A,null,null,A.ahf,null)
D.hfe=new C.D("Press Drop! and watch them fall from 20 metres.",null,A.jn,null,A.K,null,null,null,null,null,null,null)
D.eH1=new C.C(A.nL,D.hfe,null)
D.bgu=new C.cw(A.A,null,null,D.eH1,null)
D.fVF=new C.I(!0,A.kn,null,null,null,null,18,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hk3=new C.D("Draw anywhere",null,D.fVF,null,null,null,null,null,null,null,null,null)
D.bgz=new C.cw(A.A,null,null,D.hk3,null)
D.bja=new C.u(1,0.8509803921568627,1,0.8941176470588236,A.q)
D.bjL=new C.u(1,0.00784313725490196,0.0196078431372549,0.06274509803921569,A.q)
D.ZU=new C.u(0.9333333333333333,0.06666666666666667,0.07450980392156863,0.09411764705882353,A.q)
D.bkP=new C.u(1,0.08627450980392157,0.08627450980392157,0.11372549019607843,A.q)
D.bkU=new C.u(1,0.11764705882352941,0.11764705882352941,0.14901960784313725,A.q)
D.bli=new C.u(1,0.24705882352941178,0.11372549019607843,0.2901960784313726,A.q)
D.bmb=new C.u(1,0.4196078431372549,0.17647058823529413,0.3607843137254902,A.q)
D.bo1=new C.u(1,0.043137254901960784,0.03137254901960784,0.12549019607843137,A.q)
D.boh=new C.u(1,0.3568627450980392,0.6901960784313725,0.9607843137254902,A.q)
D.Ck=new C.u(1,0.0196078431372549,0.023529411764705882,0.043137254901960784,A.q)
D.br2=new C.u(1,0.027450980392156862,0.027450980392156862,0.043137254901960784,A.q)
D.brq=new C.u(1,0.984313725490196,0.6509803921568628,0.8509803921568627,A.q)
D.btP=new C.u(1,0.043137254901960784,0.10588235294117647,0.2,A.q)
D.btT=new C.u(1,0.00784313725490196,0.00784313725490196,0.01568627450980392,A.q)
D.buo=new C.u(1,0.043137254901960784,0.050980392156862744,0.07058823529411765,A.q)
D.buE=new C.u(0.4,1,0.8901960784313725,0.6392156862745098,A.q)
D.GW=new C.u(1,0.043137254901960784,0.043137254901960784,0.06274509803921569,A.q)
D.ale=new C.u(1,0.0784313725490196,0.0392156862745098,0.13333333333333333,A.q)
D.bwf=new C.u(1,0.043137254901960784,0.050980392156862744,0.0784313725490196,A.q)
D.bwj=new C.u(1,0.01568627450980392,0.01568627450980392,0.0392156862745098,A.q)
D.bwA=new C.u(1,0.00784313725490196,0.043137254901960784,0.0196078431372549,A.q)
D.bwL=new C.u(1,1,0.9686274509803922,0.6980392156862745,A.q)
D.alN=new C.u(1,0.054901960784313725,0.22745098039215686,0.4196078431372549,A.q)
D.bxH=new C.u(1,0.7490196078431373,0.8431372549019608,1,A.q)
D.a0D=new C.u(1,0.043137254901960784,0.06274509803921569,0.18823529411764706,A.q)
D.a0I=new C.u(1,0.0784313725490196,0,0.1803921568627451,A.q)
D.bAD=new C.u(0.2,0.5058823529411764,0.5490196078431373,0.9725490196078431,A.q)
D.ann=new C.R(0,0,9,0)
D.bG2=new C.R(10,10,10,6)
D.anW=new C.R(14,10,8,12)
D.bLk=new C.R(4,4,6,2)
D.bUu=new C.Z(62931,"MaterialIcons",!1)
D.arN=new C.Z(62951,"MaterialIcons",!1)
D.bUM=new C.Z(63070,"MaterialIcons",!1)
D.xa=new C.Z(63128,"MaterialIcons",!1)
D.Iv=new C.Z(63726,"MaterialIcons",!1)
D.asW=new C.Z(983415,"MaterialIcons",!1)
D.bXm=new C.Z(984561,"MaterialIcons",!1)
D.bXY=new C.ae(V.kX,24,A.aW,null,null,null)
D.bZj=new C.ae(A.n2,21,A.ae,null,null,null)
D.aup=new C.ae(A.eS,19,null,null,null,null)
D.oN=new C.ae(A.tr,21,A.ae,null,null,null)
D.c6m=new C.ae(A.QB,46,A.aI,null,null,null)
D.c6E=new C.ae(A.eH,20,A.aF,null,null,null)
D.c7z=new C.ae(A.nS,null,A.aF,null,null,null)
D.cey=x([0,2,4,6,7,9,11],y.t)
D.cwC=x([255],y.t)
D.czM=x([A.bO,A.eY],y.O)
D.cCJ=x([33,249,4,5],y.t)
D.cCK=x([33,255,11],y.t)
D.bnT=new C.u(1,0.043137254901960784,0.10588235294117647,0.24705882352941178,A.q)
D.cFR=x([D.bnT,A.dc],y.O)
D.cNy=x([A.cV,H.nr,A.ie,H.ahH,A.cV,A.ie],y.O)
D.d4t=x([3,1,0,0,0],y.t)
D.d4R=x([0.78,1],y.n)
D.aCo=x([0,2,4,7,9,12,14,16],y.t)
D.d58=x([A.eB,A.op],y.O)
D.d5s=x([A.a_,A.fL],y.O)
D.aCv=x([A.cc,A.aI,A.bv,A.bj,A.be],y.O)
D.d9y=x([A.bs,A.bd,A.bj,A.be],y.O)
D.bs2=new C.u(1,0.011764705882352941,0.023529411764705882,0.09019607843137255,A.q)
D.d9B=x([D.bs2,H.akY],y.O)
D.daF=x([A.bv,A.cc,A.aI],y.O)
D.db7=x([0.93,0.975,1],y.n)
D.dbB=x([0,0.55,0.6],y.n)
D.blS=new C.u(1,0.23137254901960785,0.0392156862745098,0.0392156862745098,A.q)
D.dbK=x([A.uy,D.blS,A.eF],y.O)
D.bvj=new C.u(1,0.01568627450980392,0.06666666666666667,0.16862745098039217,A.q)
D.boS=new C.u(1,0.043137254901960784,0.16470588235294117,0.24705882352941178,A.q)
D.btI=new C.u(1,0.0196078431372549,0.06274509803921569,0.11372549019607843,A.q)
D.dbM=x([D.bvj,D.boS,D.btI],y.O)
D.dc6=x([A.av,A.fE,A.m2,A.ic,A.dD],y.O)
D.fdx=new C.y("solid","Solid")
D.f2l=new C.y("three","3D block")
D.f4A=new C.y("neon","Neon tube")
D.f7T=new C.y("gradient","Gradient")
D.fdK=new C.y("sticker","Sticker")
D.dcY=x([D.fdx,G.aUs,D.f2l,D.f4A,D.f7T,D.fdK,G.aUu,U.VZ],y.L)
D.dcZ=x([A.bv,A.aI,A.be,A.cc,A.c,A.cS],y.O)
D.hoL=new B.yO("Moon",1737,4291941851)
D.hoI=new B.yO("Earth",6371,4281908728)
D.hoM=new B.yO("Neptune",24622,4284524026)
D.hoN=new B.yO("Saturn",58232,4294829706)
D.hoJ=new B.yO("Jupiter",69911,4294677052)
D.hoO=new B.yO("Sun",696340,4294688548)
D.hoP=new B.yO("Sirius A",119e4,4290763774)
D.hoG=new B.yO("Arcturus",179e5,4294818420)
D.hoH=new B.yO("Betelgeuse",531e6,4294472049)
D.hoK=new B.yO("UY Scuti",667e6,4293870660)
D.Tt=x([D.hoL,D.hoI,D.hoM,D.hoN,D.hoJ,D.hoO,D.hoP,D.hoG,D.hoH,D.hoK],C.ar("N<yO>"))
D.flg=new C.aR("glow","Glow",A.Ic)
D.fi6=new C.aR("rainbow","Rainbow",A.lK)
D.fiz=new C.aR("stars","Stars",A.ij)
D.fhM=new C.aR("sparks","Sparks",A.e7)
D.fki=new C.aR("fire","Fire",A.zQ)
D.ddl=x([D.flg,D.fi6,D.fiz,D.fhM,D.fki],y.c)
D.ddx=x([W.alL,A.cS,A.df],y.O)
D.dex=x([0.2,1],y.n)
D.dfK=x(["Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.","There are more stars in the universe than grains of sand on all of Earth's beaches.","A day on Venus is longer than its year.","The Milky Way is about 100,000 light-years across and has 100 to 400 billion stars.","A neutron star is so dense that a teaspoon of it would weigh about a billion tonnes.","The Moon moves about 3.8 cm farther from Earth every year.","If you could fall into a black hole, tides would stretch you like spaghetti. Scientists call it spaghettification.","Earth spins at about 1,670 km/h at the equator, and orbits the Sun at about 107,000 km/h.","Gravity is the weakest of the four forces, yet it holds galaxies together.","Astronauts on the space station are not weightless because gravity is gone: they are in constant free fall around Earth.","The universe is about 13.8 billion years old and is still expanding.","Saturn is the only planet less dense than water.","On the Moon you could jump about six times higher than on Earth.","Most of the mass of a galaxy is dark matter that nobody has ever seen.","Jupiter's gravity is so strong it pulls comets and asteroids away from Earth.","A year on Neptune lasts 165 Earth years."],y.s)
D.dgu=x([0,0.42,0.43,1],y.n)
D.aDw=x([0,2,4,7,9],y.t)
D.diG=x([A.cq,A.a_],y.O)
D.a6M=x(["Africa","Asia","Europe","North America","South America","Oceania","Antarctica","Seven seas (open ocean)"],y.s)
D.fxl=new C.d0(A.br,A.J,4)
D.djE=x([D.fxl],y.S)
D.aDL=x([0,31,59,90,120,151,181,212,243,273,304,334],y.t)
D.bxC=new C.u(1,0.23137254901960785,0.16470588235294117,0.3686274509803922,A.q)
D.bzk=new C.u(1,0.7058823529411765,0.37254901960784315,0.5411764705882353,A.q)
D.dk7=x([D.a0D,D.bxC,D.bzk],y.O)
D.bkb=new C.u(1,0.10588235294117647,0.10588235294117647,0.2,A.q)
D.dlS=x([D.GW,D.bkb],y.O)
D.dm8=x([1.77,3.55,7.15,16.7],y.n)
D.dnD=x([P.wJ,A.m2],y.O)
D.byu=new C.u(1,0.10588235294117647,0.0392156862745098,0.0392156862745098,A.q)
D.bsv=new C.u(1,0.16470588235294117,0.058823529411764705,0.058823529411764705,A.q)
D.dor=x([D.byu,D.bsv],y.O)
D.bsJ=new C.u(1,0.2980392156862745,0.0392156862745098,0.3686274509803922,A.q)
D.bqR=new C.u(1,0.7058823529411765,0.09019607843137255,0.49019607843137253,A.q)
D.dov=x([D.a0I,D.bsJ,D.bqR],y.O)
D.dpc=x(["March","April","May","June","July","August","September","October","November","December","January","February"],y.s)
D.fdB=new C.y("spiral","Spiral")
D.eV0=new C.y("barred","Barred spiral")
D.f6P=new C.y("elliptical","Elliptical")
D.dq_=x([D.fdB,D.eV0,D.f6P],y.L)
D.hoQ=new B.QC("Moon",1.62,0,4291941851)
D.hoR=new B.QC("Mars",3.71,0.01,4294472049)
D.hoS=new B.QC("Earth",9.81,1,4281908728)
D.hoU=new B.QC("Jupiter",24.79,1.4,4294677052)
D.hoT=new B.QC("Sun",274,2,4294688548)
D.Ap=x([D.hoQ,D.hoR,D.hoS,D.hoU,D.hoT],C.ar("N<QC>"))
D.TP=x([0,2,4,5,7,9,11],y.t)
D.aEh=x([0,0.7,1],y.n)
D.dt7=x([0,0.62,1],y.n)
D.dtM=x([],y.y)
D.a7d=x([],y.h)
D.duh=x([0,0.46,0.82],y.n)
D.dvi=x([0.9,0.97,1],y.n)
D.dvz=x([A.cc,A.cS,A.bv,A.bj],y.O)
D.dwm=x([P.wJ,A.fM],y.O)
D.hoE=new B.vS("Sun","star",0,696340,0,609.6,274,0,5500,"It holds 99.86% of all the mass in the solar system. A million Earths would fit inside it.",4294688548)
D.hoF=new B.vS("Mercury","planet",0.39,2440,88,1407.6,3.7,0,167,"A year is only 88 days, but one sunrise to the next takes 176 Earth days.",4288455599)
D.how=new B.vS("Venus","planet",0.72,6052,224.7,5832.5,8.87,0,464,"The hottest planet, hotter than Mercury. It spins backwards, so the Sun rises in the west.",4294759245)
D.hoD=new B.vS("Earth","planet",1,6371,365.25,24,9.81,1,15,"The only world we know with life. About 71% of its surface is ocean.",4281908728)
D.hoB=new B.vS("Mars","planet",1.52,3390,687,24.6,3.71,2,-65,"Home of Olympus Mons, a volcano 22 km high, almost three times Mount Everest.",4294472049)
D.hox=new B.vS("Jupiter","planet",5.2,69911,4331,9.9,24.79,95,-110,"Its Great Red Spot is a storm bigger than Earth that has raged for hundreds of years.",4294677052)
D.hoC=new B.vS("Saturn","planet",9.58,58232,10747,10.7,10.44,146,-140,"Its rings are mostly ice. Saturn is so light for its size that it would float in water.",4294829706)
D.hoy=new B.vS("Uranus","planet",19.2,25362,30589,17.2,8.87,28,-195,"It spins on its side, tipped over about 98 degrees, as if it rolled around its orbit.",4284999929)
D.hoA=new B.vS("Neptune","planet",30.1,24622,59800,16.1,11.15,16,-200,"Winds here reach about 2,000 km/h, the fastest in the solar system.",4284524026)
D.hoz=new B.vS("Pluto","dwarf",39.5,1188,90560,153.3,0.62,5,-230,"A dwarf planet with a heart-shaped glacier. One Pluto year is 248 Earth years.",4292263162)
D.Ec=x([D.hoE,D.hoF,D.how,D.hoD,D.hoB,D.hox,D.hoC,D.hoy,D.hoA,D.hoz],C.ar("N<vS>"))
D.bte=new C.u(1,0.10588235294117647,0.043137254901960784,0.1803921568627451,A.q)
D.bqh=new C.u(1,0.023529411764705882,0.13333333333333333,0.16862745098039217,A.q)
D.dwP=x([D.GW,D.bte,D.bqh,A.aj_],y.O)
D.dyD=x([A.hg,A.eX,A.aI,A.GH],y.O)
D.eXC=new C.y("Wide",1.7777777777777777)
D.feN=new C.y("Tall",0.5625)
D.a7z=x([D.eXC,G.aUc,D.feN],C.ar("N<+(n,F)>"))
D.feg=new C.y("type","Typewriter")
D.f5A=new C.y("bounce","Bounce")
D.ffd=new C.y("wave","Wave")
D.fcg=new C.y("neon","Neon flicker")
D.fgr=new C.y("zoom","Pop")
D.eVO=new C.y("drop","Drop in")
D.eRf=new C.y("fly","Fly in")
D.fdF=new C.y("spin","Spin in")
D.f7k=new C.y("flip","Flip")
D.f8G=new C.y("jelly","Jelly")
D.fdq=new C.y("shake","Shake")
D.f7l=new C.y("float","Float")
D.fce=new C.y("pulse","Heartbeat")
D.fdP=new C.y("swing","Swing")
D.fcU=new C.y("reveal","Reveal")
D.eXD=new C.y("blur","Zoom out")
D.f6s=new C.y("domino","Domino")
D.eWM=new C.y("spiral","Spiral in")
D.f8T=new C.y("cascade","Shine sweep")
D.ffj=new C.y("wobble","Wobble")
D.f1I=new C.y("rise","Rise up")
D.f0V=new C.y("scatter","Scatter & gather")
D.dCL=x([D.feg,D.f5A,D.ffd,D.fcg,G.aUm,D.fgr,G.aUt,D.eVO,D.eRf,D.fdF,D.f7k,D.f8G,D.fdq,D.f7l,D.fce,D.fdP,D.fcU,D.eXD,D.f6s,D.eWM,D.f8T,D.ffj,D.f1I,D.f0V],y.L)
D.dCW=x([F.qK,A.NY],y.O)
D.Ee=x([A.cc,A.bv,A.be,A.aI,A.bj,A.c7,A.c,A.cS],y.O)
D.bj5=new C.u(1,0.16862745098039217,0.06274509803921569,0.3333333333333333,A.q)
D.bnz=new C.u(1,0.984313725490196,0.8431372549019608,0.5254901960784314,A.q)
D.dEH=x([D.bj5,H.aju,D.bnz],y.O)
D.fhc=new C.aR("drop","Drop",F.a4E)
D.fhh=new C.aR("weight","Weight",A5.atq)
D.fkS=new C.aR("cannon","Newton's cannon",A.asl)
D.dG2=x([D.fhc,D.fhh,D.fkS],y.c)
D.fbm=new C.y("\ud83c\udf19","Midnight")
D.faL=new C.y("\u2728","Starfield")
D.eSm=new C.y("\ud83c\udf0c","Aurora")
D.eYf=new C.y("\ud83c\udf05","Savanna sunset")
D.faS=new C.y("\ud83c\udf0a","Ocean waves")
D.eZ3=new C.y("\ud83d\udd79\ufe0f","Neon grid")
D.f41=new C.y("\ud83d\udcbb","Code rain")
D.f09=new C.y("\ud83c\udf89","Confetti")
D.f2P=new C.y("\ud83c\udf86","Fireworks")
D.eTJ=new C.y("\ud83e\udee7","Bubbles")
D.feL=new C.y("\u2744\ufe0f","Snowfall")
D.eZO=new C.y("\ud83e\uddf6","Kente weave")
D.eVi=new C.y("\ud83d\udd2e","Bokeh lights")
D.f3S=new C.y("\ud83c\udf27\ufe0f","Rain")
D.eVW=new C.y("\ud83d\udd25","Fire")
D.f3d=new C.y("\ud83c\udfd4\ufe0f","Paper hills")
D.f_8=new C.y("\ud83c\udfad","Stage")
D.f0Y=new C.y("\u2600\ufe0f","Sunburst")
D.f3G=new C.y("\ud83e\udee0","Lava lamp")
D.eWA=new C.y("\ud83c\udf03","City night")
D.dHM=x([D.fbm,D.faL,D.eSm,D.eYf,D.faS,D.eZ3,D.f41,D.f09,D.f2P,D.eTJ,D.feL,D.eZO,D.eVi,D.f3S,D.eVW,D.f3d,D.f_8,D.f0Y,D.f3G,D.eWA],y.L)
D.dI1=x([0,0.35,0.55,0.75,1],y.n)
D.dJj=x([0.72,1],y.n)
D.dJx=x([0,2,4,7,9,12,14,16,19,21],y.t)
D.eAS={FJI:0,TZA:1,SAH:2,CAN:3,USA:4,KAZ:5,UZB:6,PNG:7,IDN:8,ARG:9,CHL:10,COD:11,SOM:12,KEN:13,SDN:14,TCD:15,HTI:16,DOM:17,RUS:18,BHS:19,FLK:20,NOR:21,GRL:22,ATF:23,TLS:24,ZAF:25,LSO:26,MEX:27,URY:28,BRA:29,BOL:30,PER:31,COL:32,PAN:33,CRI:34,NIC:35,HND:36,SLV:37,GTM:38,BLZ:39,VEN:40,GUY:41,SUR:42,FRA:43,ECU:44,PRI:45,JAM:46,CUB:47,ZWE:48,BWA:49,NAM:50,SEN:51,MLI:52,MRT:53,BEN:54,NER:55,NGA:56,CMR:57,TGO:58,GHA:59,CIV:60,GIN:61,GNB:62,LBR:63,SLE:64,BFA:65,CAF:66,COG:67,GAB:68,GNQ:69,ZMB:70,MWI:71,MOZ:72,SWZ:73,AGO:74,BDI:75,ISR:76,LBN:77,MDG:78,PSX:79,GMB:80,TUN:81,DZA:82,JOR:83,ARE:84,QAT:85,KWT:86,IRQ:87,OMN:88,VUT:89,KHM:90,THA:91,LAO:92,MMR:93,VNM:94,PRK:95,KOR:96,MNG:97,IND:98,BGD:99,BTN:100,NPL:101,PAK:102,AFG:103,TJK:104,KGZ:105,TKM:106,IRN:107,SYR:108,ARM:109,SWE:110,BLR:111,UKR:112,POL:113,AUT:114,HUN:115,MDA:116,ROU:117,LTU:118,LVA:119,EST:120,DEU:121,BGR:122,GRC:123,TUR:124,ALB:125,HRV:126,CHE:127,LUX:128,BEL:129,NLD:130,PRT:131,ESP:132,IRL:133,NCL:134,SLB:135,NZL:136,AUS:137,LKA:138,CHN:139,TWN:140,ITA:141,DNK:142,GBR:143,ISL:144,AZE:145,GEO:146,PHL:147,MYS:148,BRN:149,SVN:150,FIN:151,SVK:152,CZE:153,ERI:154,JPN:155,PRY:156,YEM:157,SAU:158,ATA:159,CYN:160,CYP:161,MAR:162,EGY:163,LBY:164,ETH:165,DJI:166,SOL:167,UGA:168,RWA:169,BIH:170,MKD:171,SRB:172,MNE:173,KOS:174,TTO:175,SDS:176}
D.dLS=new C.bl(D.eAS,["Suva","Dodoma","El Aai\xfan (disputed)","Ottawa","Washington, D.C.","Astana","Tashkent","Port Moresby","Jakarta","Buenos Aires","Santiago","Kinshasa","Mogadishu","Nairobi","Khartoum","N'Djamena","Port-au-Prince","Santo Domingo","Moscow","Nassau","Stanley","Oslo","Nuuk","Port-aux-Fran\xe7ais","Dili","Pretoria, Cape Town, Bloemfontein","Maseru","Mexico City","Montevideo","Bras\xedlia","Sucre and La Paz","Lima","Bogot\xe1","Panama City","San Jos\xe9","Managua","Tegucigalpa","San Salvador","Guatemala City","Belmopan","Caracas","Georgetown","Paramaribo","Paris","Quito","San Juan","Kingston","Havana","Harare","Gaborone","Windhoek","Dakar","Bamako","Nouakchott","Porto-Novo","Niamey","Abuja","Yaound\xe9","Lom\xe9","Accra","Yamoussoukro","Conakry","Bissau","Monrovia","Freetown","Ouagadougou","Bangui","Brazzaville","Libreville","Malabo","Lusaka","Lilongwe","Maputo","Mbabane","Luanda","Gitega","Jerusalem","Beirut","Antananarivo","Ramallah (seat of government)","Banjul","Tunis","Algiers","Amman","Abu Dhabi","Doha","Kuwait City","Baghdad","Muscat","Port Vila","Phnom Penh","Bangkok","Vientiane","Naypyidaw","Hanoi","Pyongyang","Seoul","Ulaanbaatar","New Delhi","Dhaka","Thimphu","Kathmandu","Islamabad","Kabul","Dushanbe","Bishkek","Ashgabat","Tehran","Damascus","Yerevan","Stockholm","Minsk","Kyiv","Warsaw","Vienna","Budapest","Chi\u0219in\u0103u","Bucharest","Vilnius","Riga","Tallinn","Berlin","Sofia","Athens","Ankara","Tirana","Zagreb","Bern","Luxembourg","Brussels","Amsterdam","Lisbon","Madrid","Dublin","Noum\xe9a","Honiara","Wellington","Canberra","Sri Jayawardenepura Kotte","Beijing","Taipei","Rome","Copenhagen","London","Reykjav\xedk","Baku","Tbilisi","Manila","Kuala Lumpur","Bandar Seri Begawan","Ljubljana","Helsinki","Bratislava","Prague","Asmara","Tokyo","Asunci\xf3n","Sana'a","Riyadh","No capital (research stations)","North Nicosia","Nicosia","Rabat","Cairo","Tripoli","Addis Ababa","Djibouti","Hargeisa","Kampala","Kigali","Sarajevo","Skopje","Belgrade","Podgorica","Pristina","Port of Spain","Juba"],C.ar("bl<n,n>"))
D.eAy={Africa:0,Asia:1,Europe:2,"North America":3,"South America":4,Oceania:5,Antarctica:6}
D.fhR=new C.aR(3,20,1.9)
D.fh1=new C.aR(33,90,1.6)
D.flm=new C.aR(52,15,3.2)
D.flk=new C.aR(45,-100,1.8)
D.fjk=new C.aR(-15,-60,1.9)
D.fiF=new C.aR(-25,140,2.4)
D.fit=new C.aR(-82,0,2.2)
D.aLn=new C.bl(D.eAy,[D.fhR,D.fh1,D.flm,D.flk,D.fjk,D.fiF,D.fit],C.ar("bl<n,+(F,F,F)>"))
D.dOv=new C.cX([A.pD,1,A.qX,1,A.qY,1,A.bZ,1,A.k0,2,A.x4,4,A.zv,1,A.zw,2,A.zx,4,A.v0,2,A.x3,4,A.zu,8],C.ar("cX<tT,G>"))
D.dXs=new B.Wb(null)
D.e6l=new B.X6(null)
D.e6m=new B.X7(null)
D.e6o=new B.X8(null)
D.et_=new B.XM(null)
D.et1=new B.XR(null)
D.euU=new B.XX(null)
D.aNS=new B.XY(null)
D.aO_=new B.Y8(null)
D.aO0=new B.Yb(null)
D.eBD=new C.k(0,-6771)
D.eDW=new C.k(1.9,-0.8)
D.eE_=new C.k(-0.22,0.09)
D.heg=new C.D("Tap to throw in a star",null,A.jn,null,null,null,null,null,null,null,null,null)
D.bgw=new C.cw(A.A,null,null,D.heg,null)
D.eO3=new C.cS(0,null,0,14,null,null,D.bgw,null)
D.bpe=new C.u(1,0.1803921568627451,0.49019607843137253,0.7686274509803922,A.q)
D.bvT=new C.u(1,0.027450980392156862,0.10196078431372549,0.2,A.q)
D.djN=x([D.bpe,D.alN,D.bvT],y.O)
D.eOW=new C.c_(A.mF,0.5,A.x,null,0,D.djN,D.aEh,null)
D.cNx=x([A.Cy,A.av,A.L],y.O)
D.dAZ=x([0.3,0.7,1],y.n)
D.eOX=new C.c_(A.A,0.5,A.x,null,0,D.cNx,D.dAZ,null)
D.de9=x([A.Cy,A.av,A.fE],y.O)
D.eP_=new C.c_(A.A,0.5,A.x,null,0,D.de9,null,null)
D.bpu=new C.u(1,0.30980392156862746,0.6392156862745098,0.9411764705882353,A.q)
D.bmT=new C.u(1,0.11372549019607843,0.37254901960784315,0.6588235294117647,A.q)
D.dh5=x([D.bpu,D.bmT],y.O)
D.eP4=new C.c_(A.A,0.5,A.x,null,0,D.dh5,null,null)
D.bvc=new C.u(1,0.11372549019607843,0.3607843137254902,0.611764705882353,A.q)
D.bsG=new C.u(1,0.043137254901960784,0.16470588235294117,0.3215686274509804,A.q)
D.bsO=new C.u(1,0.023529411764705882,0.0784313725490196,0.1568627450980392,A.q)
D.dHO=x([D.bvc,D.bsG,D.bsO],y.O)
D.eP5=new C.c_(A.MI,0.5,A.x,null,0,D.dHO,H.aD2,null)
D.fhk=new C.aR("Moon",1.62,4291941851)
D.fi9=new C.aR("Neptune",11.15,4284524026)
D.fiV=new C.aR("Sun",274,4294688548)
D.fjh=new C.aR("Mercury",3.7,4288455599)
D.fjn=new C.aR("Earth",9.81,4281908728)
D.fjp=new C.aR("Mars",3.71,4294472049)
D.fjT=new C.aR("Venus",8.87,4294759245)
D.fk0=new C.aR("Saturn",10.44,4294829706)
D.fko=new C.aR("Jupiter",24.79,4294677052)
D.hjb=new C.D("Could not share the picture here. Try a screenshot instead.",null,null,null,null,null,null,null,null,null,null,null)
D.aX8=new C.b3(D.hjb,null,null,null,null,null,null,null,null,null,null,null,null,A.Z,!1,null,null,null,A.t,null)
D.dw3=x([A.c7,A.bv,A.be,A.aI,A.m4,A.c7],y.O)
D.fGE=new C.he(A.A,0,6.283185307179586,A.x,D.dw3,null,null)
D.fQ3=new C.I(!0,A.aW,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.TG,null,null,null)
D.fHO=new C.eT("You are here (Sun)",null,null,A.d3,null,null,null,null,null,null,D.fQ3)
D.fHP=new C.eT("What we see",null,null,A.d3,null,null,null,null,null,null,F.ad7)
D.aXX=new C.I(!0,A.bV,null,null,null,null,9.5,A.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIP=new C.I(!0,A.be,null,null,null,null,12.5,A.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKP=new C.I(!0,A.bV,null,null,null,null,9,A.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fL3=new C.I(!0,A.ae,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMi=new C.I(!0,A.bV,null,null,null,null,9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fxC=new C.d0(A.ba,A.J,3)
D.aFZ=x([D.fxC],y.S)
D.fPh=new C.I(!0,A.c,null,null,null,null,11,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.TG,null,null,null)
D.fPR=new C.I(!0,A.c,null,null,null,null,11.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fxp=new C.d0(A.w,A.J,5)
D.d9O=x([D.fxp],y.S)
D.fSJ=new C.I(!0,A.c,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.d9O,null,null,null)
D.fSP=new C.I(!0,A.c,null,null,null,null,12,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.aFZ,null,null,null)
D.fUA=new C.I(!0,A.bV,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVg=new C.I(!0,A.aF,null,null,null,null,10,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXA=new C.I(!0,A.c,null,null,null,null,13,A.a7,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2v=new C.D("Got it",null,null,null,null,null,null,null,null,null,null,null)
D.h3p=new C.D("Your mass never changes. What changes is how hard each world pulls on it.",null,A.LJ,null,null,null,null,null,null,null,null,null)
D.h4h=new C.D("Connect to the internet once and open the globe. After that it works with no internet at all.",null,A.Xf,null,A.K,null,null,null,null,null,null,null)
D.fRh=new C.I(!0,A.kn,null,null,null,null,11,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5P=new C.D("Bars use a squeezed scale so the Sun fits. The numbers are the true values: what a scale would read, and how high you could jump.",null,D.fRh,null,null,null,null,null,null,null,null,null)
D.hc9=new C.D("The map of the world is not saved on this phone yet",null,A.hb,null,A.K,null,null,null,null,null,null,null)
D.hcj=new C.D("Download the animation (GIF)",null,A.d2,null,null,null,null,null,null,null,null,null)
D.fRc=new C.I(!0,A.aI,null,null,null,null,null,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hdp=new C.D("Planet Earth",null,D.fRc,null,null,null,null,null,null,null,null,null)
D.hfw=new C.D("UNIVERSE EXPLORER",null,G.acy,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.iem=C.S(C.ar("n"),C.ar("j0"))
$.hf9=null
$.i8D=C.S(C.ar("n"),C.ar("j0"))
$.i9I=C.S(C.ar("n"),C.ar("j0"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iIi","hPh",()=>C.a([B.ahe("EARTH GLOBE","Turn it, tap a country",A.n2,A.aI,new B.fuK()),B.ahe("SOLAR SYSTEM","The Sun and its worlds",D.arN,A.aW,new B.fuL()),B.ahe("GRAVITY LAB","Drop, weigh, orbit",F.a4E,A.cS,new B.fuM()),B.ahe("BLACK HOLE","Throw in a star",A.oG,A.bj,new B.fuN()),B.ahe("GALAXY","Build, tilt, collide",A.x9,A.hf,new B.fuO()),B.ahe("SIZE COMPARE","Earth next to a star",D.bUM,A.cc,new B.fuP()),B.ahe("SEASONS & MOON","Why it is summer",A.x6,A.bs,new B.fuQ())],C.ar("N<bxA>")))})()};
(a=>{a["Mr6YUjKEYBExlx2qrg8pkVaSWGM="]=a.current})($__dart_deferred_initializers__);