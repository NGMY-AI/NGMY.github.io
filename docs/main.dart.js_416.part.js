((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,A,U,V,L,W,M,X,Y,N,O,P,I,Q,Z,A_,A0,A1,A2,R,B={bri:function bri(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},RT:function RT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},Yq:function Yq(d){this.a=d},bqp:function bqp(d,e,f,g,h,i,j,k){var _=this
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
_.bz$=j
_.ab$=k
_.c=_.a=null},eW5:function eW5(d){this.a=d},eW3:function eW3(d){this.a=d},eW4:function eW4(){},eVH:function eVH(){},eVG:function eVG(){},eVQ:function eVQ(d,e){this.a=d
this.b=e},eVS:function eVS(d){this.a=d},eVW:function eVW(d){this.a=d},eVR:function eVR(d){this.a=d},eVX:function eVX(d){this.a=d},eVY:function eVY(d){this.a=d},eVZ:function eVZ(d,e){this.a=d
this.b=e},eVP:function eVP(d,e){this.a=d
this.b=e},eW_:function eW_(d){this.a=d},eVO:function eVO(d){this.a=d},eW0:function eW0(d,e){this.a=d
this.b=e},eVN:function eVN(d,e){this.a=d
this.b=e},eW1:function eW1(d){this.a=d},eVM:function eVM(d,e){this.a=d
this.b=e},eW2:function eW2(d){this.a=d},eVL:function eVL(d){this.a=d},eVT:function eVT(d){this.a=d},eVK:function eVK(d){this.a=d},eVU:function eVU(d){this.a=d},eVJ:function eVJ(d){this.a=d},eVV:function eVV(d,e){this.a=d
this.b=e},eVI:function eVI(d,e){this.a=d
this.b=e},bya:function bya(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},aQN:function aQN(){},
m5(d,e,f,g,h,i){return new B.bc6(h,d,f,g,i,e,null)},
hYG(d,e,f,g){var x=null
return C.cf(x,x,!0,x,new B.hku(g,e,f),d,x,!0,!0,y.H)},
ji(d,e,f,g,h,i,j){return new B.bc7(f,j,i,h,g,d,e,null)},
v2(d,e,f){return B.iO4(d,e,f)},
iO4(d,e,f){var x=0,w=C.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$v2=C.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
o=$.aS.az$.x.h(0,e)
o=o==null?null:o.gbi()
s=y.W.a(o)
if(s==null){x=1
break}x=7
return C.b(s.lJ(2),$async$v2)
case 7:r=h
x=8
return C.b(r.hw(A.hs),$async$v2)
case 8:q=h
if(q==null){x=1
break}p=J.eW(A.dN.gaT(q))
x=9
return C.b(C.az1(C.a([C.cLp(p,"image/png",f+".png")],y.u),null,"Made in NGMY Core Protocol"),$async$v2)
case 9:u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.M(y.J).f.T(D.aY2)
x=6
break
case 3:x=2
break
case 6:case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$v2,w)},
mS(d,e,f,g){var x,w=$.avD
if(w==="music")return E.dI(261.63*Math.pow(2,e/12),d,f,0,g,"sine")
if(w==="space"){w=Math.pow(2,e/12)
x=d==="piano"||d==="bell"||d==="pluck"?"synth":d
return E.dI(261.63*w,x,f,0,g,"sine")}return B.hqd(w,e,f,g)},
hqd(d,e,f,g){var x="tri",w="sine",v="noise",u=261.63*Math.pow(2,A.n.D(e,-12,36)/12),t=Math.min(f,260)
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
YD(d,e,f){var x,w="sine",v="noise"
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
bc6:function bc6(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
cGb:function cGb(d){this.a=d},
cGc:function cGc(d,e){this.a=d
this.b=e},
hku:function hku(d,e,f){this.a=d
this.b=e
this.c=f},
hkt:function hkt(d){this.a=d},
e7:function e7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cG7:function cG7(d){this.a=d},
fm:function fm(d,e,f){this.c=d
this.d=e
this.a=f},
bc7:function bc7(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
fQ:function fQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cG6:function cG6(d){this.a=d},
GF:function GF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cGd:function cGd(d){this.a=d},
o3:function o3(){},
cG8:function cG8(d,e,f){this.a=d
this.b=e
this.c=f},
cGa:function cGa(d){this.a=d},
cG9:function cG9(){},
ak3(b1,b2,b3,b4,b5,b6,b7){var x=0,w=C.j(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$ak3=C.e(function(b8,b9){if(b8===1)return C.f(b9,w)
for(;;)switch(x){case 0:a7=new B.h5x(b3)
a8=y.a
a9=C.a([],a8)
u=0
case 3:if(!(u<8)){x=4
break}b0=a9
x=5
return C.b(a7.$1(A.h.bb(u*b4/8)),$async$ak3)
case 5:b0.push(b9);++u
b6.$1(u/8*0.1)
x=3
break
case 4:t=b7*4
s=new Uint8Array(t*b5)
for(r=0;r<b5;r=p){q=r*t
p=r+1
A.aI.ez(s,q,p*t,a9[A.n.F(r,8)],q)}A.d.a7(a9)
q=new C.A9(null,null,null,null,0,A.e2,0,0)
q.bFX(null,A.aI.gaT(s),0,null,A.bZ,0,0,A.e2,b5,null,0,4,A.Nx,null,A.bZ,null,null,b7,!1)
o=Y.hEQ(q,255,3)
n=new Uint8Array(768)
m=0
for(;;){q=o.a
q===$&&C.d()
if(!(m<q.a&&m<255))break
l=m*3
n[l]=A.n.L(q.oL(m))
n[l+1]=A.n.L(o.a.oK(m))
n[l+2]=A.n.L(o.a.oJ(m));++m}k=B.iIW(b7,b5,b1)
a8=new C.aeA(C.a([],a8))
j=new B.ck8(b7,b5,a8)
a8.K(0,new C.d1("GIF89a"))
j.Mh(b7)
j.Mh(b5)
a8.qk(247)
a8.qk(255)
a8.qk(0)
a8.K(0,n)
a8.K(0,D.cFq)
a8.K(0,new C.d1("NETSCAPE2.0"))
a8.K(0,D.d7h)
i=A.h.S(100/b2)
h=new Int16Array(2097152)
A.xY.h6(h,0,2097152,-1)
q=y.H,l=b7*b5,g=null,f=0
case 6:if(!(f<b4)){x=8
break}x=9
return C.b(a7.$1(f),$async$ak3)
case 9:e=b9
d=new Uint8Array(l)
for(a0=0,a1=0;a0<l;++a0,a1+=4){a2=e[a1]
a3=e[a1+1]
a4=e[a1+2]
a5=(a2>>>1<<14|a3>>>1<<7|a4>>>1)>>>0
m=h[a5]
if(m<0){m=o.b0K(a4,a3,a2)
h[a5]=m}d[a0]=m}for(r=0;r<b5;++r){a6=k[r]
if(a6===0)continue
a2=r*b7
A.aI.h6(d,a2,a2+a6,255)
a2=(r+1)*b7
A.aI.h6(d,a2-a6,a2,255)}if(g==null)j.xX(0,0,b7,b5,d,i)
else j.cSx(g,d,i);++f
b6.$1(0.1+f/b4*0.9)
x=10
return C.b(C.bN(A.bG,null,q),$async$ak3)
case 10:case 7:g=d
x=6
break
case 8:a8.qk(59)
v=a8.a9s()
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$ak3,w)},
iIW(d,e,f){var x,w,v,u,t,s=C.c4(e,0,!1,y.r)
if(f<=0)return s
f=Math.min(f,Math.min(d,e)/2)
for(x=f*f,w=e-1,v=0;v<e;++v){u=Math.min(v,w-v)+0.5
if(u>=f)continue
t=f-u
s[v]=A.h.S(f-Math.sqrt(x-t*t))}return s},
aUS(d,e){return B.iJ4(d,e)},
iJ4(d,e){var x=0,w=C.j(y.w),v,u=2,t=[],s,r,q,p
var $async$aUS=C.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=!1
u=4
x=7
return C.b(C.az1(C.a([C.cLp(d,"image/gif",e+".gif")],y.u),null,"Made in NGMY Core Protocol"),$async$aUS)
case 7:s=g
q=s.b!==A.WO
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
return C.b(B.h8x(d,e+".gif","image/gif"),$async$aUS)
case 10:q=g
case 9:v=q
x=1
break
case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$aUS,w)},
h5x:function h5x(d){this.a=d},
ck8:function ck8(d,e,f){this.a=d
this.b=e
this.c=f},
cka:function cka(d,e,f){this.a=d
this.b=e
this.c=f},
ck9:function ck9(d,e){this.a=d
this.b=e},
hPZ(d,e){var x
$.U()
x=C.M()
x.r=d.gp(0)
x.c=e
x.b=A.af
x.d=A.bI
return x},
uN(d,e,f){var x,w,v,u
if(f==null){x=e.length
if(x===2)x=null
else{w=C.a([],y.n)
for(v=x-1,u=0;u<x;++u)w.push(u/v)
x=w}}else x=f
return C.jV(A.J,new C.m(0,d.b),e,x,A.w,null)},
isg(d,e,f){return $.ish.bY(0,d+"|"+A.h.S(e)+"|"+f.m(),new B.fEr(d,f,e))},
iLT(e3,e4,e5,e6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=null,d8=e4.a,d9=e4.b,e0=0+d9,e1=new C.a5(0,0,0+d8,e0),e2=new C.e8()
e2.cW(e6*97+5)
x=new B.hbp(e2)
switch(A.n.F(e6,20)){case 0:$.U()
e0=C.M()
e0.san(B.uN(e4,D.dp3,d7))
e3.aF(e1,e0)
w=new C.m(d8*(0.5+0.2*Math.sin(6.283185307179586*e5)),d9*0.5)
e0=d8*0.5
v=C.M()
v.san(C.wF(w,e0,C.a([D.bBz,A.L],y.O),d7,A.w,d7,d7,0))
e3.P(w,e0,v)
break
case 1:$.U()
e0=C.M()
e0.san(B.uN(e4,D.dcv,d7))
e3.aF(e1,e0)
for(e0=6.283185307179586*e5,u=0;u<70;++u){v=x.$0()
t=x.$0()
s=e2.aw(3)
r=x.$0()
q=new C.ar(A.V,A.S,A.X,A.Y,A.W)
q.r=A.c.j(0.35+0.65*(0.5+0.5*Math.sin(e0*(1+s)+u))).gp(0)
e3.P(new C.m(v*d8,t*d9),0.6+r*1.4,q)}p=A.h.F(e5*2,1)
e0=d8*(0.1+p*0.7)
v=d9*(0.1+p*0.3)
e3.ag(new C.m(e0,v),new C.m(e0-d8*0.12,v-d9*0.05),B.hPZ(A.c.j(1-p),2))
v=d8*0.85
e0=d9*0.2
t=C.M()
t.r=G.OY.gp(0)
e3.P(new C.m(v,e0),d9*0.09,t)
t=C.M()
t.r=D.a1c.gp(0)
e3.P(new C.m(v+d9*0.03,e0-d9*0.01),d9*0.08,t)
break
case 2:e0=$.U()
v=C.M()
v.san(B.uN(e4,D.deJ,d7))
e3.aF(e1,v)
for(u=0;u<40;++u){v=x.$0()
t=x.$0()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.5).gp(0)
e3.P(new C.m(v*d8,t*d9*0.6),0.7,s)}for(v=d9*0.12,t=d8/24,s=y.v,o=0;o<4;++o){r=C.a([],s)
n=new C.aK(e0.r,A.ak,d7,d7,r)
for(e0=d9*(0.3+0.07*o),q=o*1.3,m=0;m<=d8;m+=t){l=e0+Math.sin(6.283185307179586*(m/d8*1.4+e5)+q)*d9*0.09
if(m===0){k=new C.b_(m,l)
r.push(k)
j=n.f
if(j!=null)k.aj(j)
n.ac()}else{k=new C.aq(m,l)
r.push(k)
j=n.f
if(j!=null)k.aj(j)
n.ac()}}e0=$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=D.dcs[o].j(0.5).gp(0)
r.b=A.af
r.c=v
r.y=A.aqr
e3.ae(n,r)}break
case 3:e0=$.U()
v=C.M()
v.san(B.uN(e4,D.dIc,D.dwq))
e3.aF(e1,v)
v=6.283185307179586*e5
i=new C.m(d8*0.5,d9*(0.64+0.01*Math.sin(v)))
t=d9*0.36
s=C.M()
s.san(C.wF(i,t,C.a([D.bvC,A.L],y.O),d7,A.w,d7,d7,0))
e3.P(i,t,s)
s=C.M()
s.r=A.a_F.gp(0)
e3.P(i,d9*0.13,s)
for(t=y.v,h=0;h<3;++h,e0=s){s=C.a([],t)
n=new C.aK(e0.r,A.ak,d7,d7,s)
s.push(new C.b_(0,d9))
n.ac()
for(e0=d9*(0.7+0.07*h),r=3+h,q=h*2,m=0;m<=d8;m+=8){k=new C.aq(m,e0+Math.sin(m/d8*r+q)*d9*0.04)
s.push(k)
j=n.f
if(j!=null)k.aj(j)
n.ac()}e0=new C.aq(d8,d9)
s.push(e0)
s=n.f
if(s!=null)e0.aj(s)
n.ac()
e0=[D.bnh,D.bmn,A.H1][h]
s=$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=e0.gp(0)
e3.ae(n,r)}for(s=[0.18,0.78],r=s.length,q=d9*0.78,k=-d8,j=k*0.005,g=-d9,f=q+g*0.2,g=q+g*0.21,e=d8*0.2,d=d9*0.06,a0=0;a0<r;++a0){a1=d8*s[a0]
a2=a1+j
a3=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a3.r=D.ama.gp(0)
a3.c=3
a3.b=A.af
a3.d=A.bI
e3.ag(new C.m(a1,q),new C.m(a2,f),a3)
a2=C.c1(new C.m(a2,g),d,e)
a3=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a3.r=D.ama.gp(0)
e3.c5(a2,a3)}for(s=k*0.05,v*=6,e0=e0.r,u=0;u<4;++u){w=A.h.F(e5+u*0.22,1)
r=s+w*d8*1.1
q=d9*(0.25+0.05*u)+Math.sin(6.283185307179586*w*3)*d9*0.02
k=Math.sin(v+u)
j=C.a([],t)
g=new C.aK(e0,A.ak,d7,d7,j)
k=q+k*d9*0.012
j.push(new C.b_(r-8,k))
g.ac()
f=q-4
q=new C.co(r-3,f,r,q)
j.push(q)
e=g.f
if(e!=null)q.aj(e)
g.ac()
r=new C.co(r+3,f,r+8,k)
j.push(r)
q=g.f
if(q!=null)r.aj(q)
g.ac()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=A.H1.gp(0)
r.c=2
r.b=A.af
r.d=A.bI
e3.ae(g,r)}break
case 4:e0=$.U()
v=C.M()
v.san(B.uN(e4,D.dC1,D.djD))
e3.aF(e1,v)
v=C.M()
v.r=D.bxL.gp(0)
e3.P(new C.m(d8*0.75,d9*0.2),d9*0.1,v)
for(v=y.v,h=0;h<5;++h,e0=t){t=C.a([],v)
n=new C.aK(e0.r,A.ak,d7,d7,t)
t.push(new C.b_(0,d9))
n.ac()
for(e0=(h&1)===0,s=d9*(0.46+0.1*h),r=1.5+h*0.4,m=0;m<=d8;m+=6){q=e0?1:-1
q=new C.aq(m,s+Math.sin(6.283185307179586*(m/d8*r+e5*q))*d9*0.025)
t.push(q)
k=n.f
if(k!=null)q.aj(k)
n.ac()}e0=new C.aq(d8,d9)
t.push(e0)
t=n.f
if(t!=null)e0.aj(t)
n.ac()
e0=C.ap(A.cJ,A.tu,h/5).j(0.85)
t=$.U()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=e0.gp(0)
e3.ae(n,s)}break
case 5:$.U()
e0=C.M()
e0.san(B.uN(e4,D.drI,D.dex))
e3.aF(e1,e0)
a4=d9*0.6
e0=d8/2
v=d9*0.26
t=C.M()
t.san(C.jV(new C.m(0,a4-v),new C.m(0,a4),D.dGs,d7,A.w,d7))
e3.P(new C.m(e0,a4),v,t)
for(v=d8*0.2,t=a4-d9*0.2,s=d9*0.012,r=v+d8*0.6,u=0;u<5;){q=t+u*d9*0.045;++u
k=new C.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=D.a1h.gp(0)
e3.aF(new C.a5(v,q,r,q+s*u*0.6),k)}v=C.M()
v.r=D.a1h.gp(0)
e3.aF(new C.a5(0,a4,d8,d9),v)
a5=B.hPZ(A.Og.j(0.85),1.4)
for(v=d9-a4,o=0;o<10;++o){a6=(o+e5)/9
if(a6<0.02)continue
l=a4+a6*a6*v
e3.ag(new C.m(0,l),new C.m(d8,l),a5)}for(o=-8;o<=8;++o){v=o*d8
e3.ag(new C.m(e0+v*0.02,a4),new C.m(e0+v*0.2,d9),a5)}break
case 6:$.U()
e0=C.M()
e0.r=D.bxA.gp(0)
e3.aF(e1,e0)
a7=Math.max(12,d8/20)
for(e0=d8/a7,v=e5*12,t=a7*0.9,s=-a7,r=d9+a7*9,q=a7*2,a8=0;a8<e0;++a8){a9=1+A.n.F(a8,3)
b0=A.h.F(e5*a9+x.$0(),1)*r-q
for(k=a8*a7,j=a8*7,g=v*a9,o=0;o<10;++o){l=b0-o*a7
if(l<s||l>d9)continue
b1="01ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[A.n.F(j+o*3+A.h.bb(g),34)]
B.isg(b1,t,o===0?D.bkk:A.bk.j(1-o/9)).a5(e3,new C.m(k,l))}}break
case 7:$.U()
e0=C.M()
e0.san(B.uN(e4,D.dqQ,d7))
e3.aF(e1,e0)
for(e0=d9+30,v=e3.c,t=6.283185307179586*e5,u=0;u<60;++u){s=x.$0()
r=A.h.F(e5*(1+e2.aw(2))+x.$0(),1)
J.bs(v.save())
v.translate(s*d8+Math.sin(t+u)*8,r*e0-15)
v.rotate((t*(1+A.n.F(u,3))+u)*180/3.141592653589793,0,0)
r=C.c1(A.J,4,8)
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=D.dg1[A.n.F(u,6)].gp(0)
e3.aF(r,s)
v.restore()}break
case 8:$.U()
e0=C.M()
e0.san(B.uN(e4,A2.aCE,d7))
e3.aF(e1,e0)
for(e0=d9*0.08,b2=0;b2<3;++b2){w=A.h.F(e5+b2/3,1)
b3=d8*(0.22+0.28*b2)
b4=d9*(0.3+0.1*A.n.F(b2,2))
if(w<0.22){v=d9*(1-w/0.22*(1-b4/d9))
$.U()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.ab.gp(0)
t.c=2
t.b=A.af
t.d=A.bI
e3.ag(new C.m(b3,v),new C.m(b3,v+e0),t)}else{b5=(w-0.22)/0.78
v=1-b5
b6=1-Math.pow(v,3)
for(t=b5*b5*d9*0.1,s=2.6*v+0.4,u=0;u<28;++u){b7=6.283185307179586*u/28
r=Math.cos(b7)
q=Math.sin(b7)
k=D.ddz[b2].j(v)
$.U()
j=new C.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=k.gp(0)
e3.P(new C.m(b3+r*b6*d9*0.34,b4+q*b6*d9*0.34+t),s,j)}}}break
case 9:$.U()
e0=C.M()
e0.san(B.uN(e4,D.d7Z,d7))
e3.aF(e1,e0)
for(e0=6.283185307179586*e5,u=0;u<30;++u){o=1+e2.aw(2)
b8=x.$0()
v=x.$0()
b9=4+x.$0()*d9*0.05
l=d9-A.h.F(e5*o+b8,1)*(d9+b9*3)+b9
v=v*d8+Math.sin(e0*o+u)*10
w=new C.m(v,l)
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.12).gp(0)
e3.P(w,b9,t)
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.5).gp(0)
t.c=1.2
t.b=A.af
t.d=A.bI
e3.P(w,b9,t)
t=-b9*0.3
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.7).gp(0)
e3.P(new C.m(v+t,l+t),b9*0.2,s)}break
case 10:$.U()
e0=C.M()
e0.san(B.uN(e4,D.cIx,d7))
e3.aF(e1,e0)
e0=C.M()
e0.r=G.OY.gp(0)
e3.P(new C.m(d8*0.2,d9*0.2),d9*0.08,e0)
for(e0=d9+10,v=6.283185307179586*e5,u=0;u<90;++u){o=1+e2.aw(3)
b8=x.$0()
t=x.$0()
s=A.h.F(e5*o+b8,1)
r=Math.sin(v*o+u)
q=x.$0()
k=new C.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=A.c.j(0.9).gp(0)
e3.P(new C.m(t*d8+r*12,s*e0-5),1.2+q*2.4,k)}e0=-d8*0.1
v=d9*0.9
t=C.M()
t.r=A.c.gp(0)
e3.c5(new C.a5(e0,v,e0+d8*1.2,v+d9*0.3),t)
break
case 11:$.U()
v=C.M()
v.r=A.iv.gp(0)
e3.aF(e1,v)
c0=d8/12
c1=A.h.F(e5*c0*6,c0*6)
for(u=-6;u<24;++u){m=u*c0+c1
v=new C.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=D.cQg[A.n.F(A.n.F(u,6)+6,6)].gp(0)
e3.aF(new C.a5(m,0,m+c0,e0),v)}for(e0=c0*0.3,v=c0/2,t=y.v,l=0;l<d9;l+=c0)for(s=l/c0,b4=l+v,r=b4-e0,q=b4+e0,u=-6;u<24;++u)if(A.n.F(u+A.h.bb(s),3)===0){b3=u*c0+c1+v
k=$.U()
j=C.a([],t)
k=new C.aK(k.r,A.ak,d7,d7,j)
j.push(new C.b_(b3,r))
k.ac()
g=new C.aq(b3+e0,b4)
j.push(g)
f=k.f
if(f!=null)g.aj(f)
k.ac()
g=new C.aq(b3,q)
j.push(g)
f=k.f
if(f!=null)g.aj(f)
k.ac()
g=new C.aq(b3-e0,b4)
j.push(g)
f=k.f
if(f!=null)g.aj(f)
k.ac()
g=new C.bA()
j.push(g)
j=k.f
if(j!=null)g.aj(j)
k.ac()
j=new C.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=A.c.j(0.75).gp(0)
e3.ae(k,j)}$.U()
e0=C.M()
e0.san(C.wF(e1.gbE(),d8*0.7,C.a([A.L,A.v.j(0.55)],y.O),C.a([0.4,1],y.n),A.w,d7,d7,0))
e3.aF(e1,e0)
break
case 12:$.U()
e0=C.M()
e0.san(B.uN(e4,D.d8h,d7))
e3.aF(e1,e0)
for(e0=6.283185307179586*e5,v=e0*2,u=0;u<18;++u){w=new C.m(x.$0()*d8+Math.sin(e0+u)*18,x.$0()*d9+Math.cos(e0+u*1.7)*14)
b9=d9*(0.05+x.$0()*0.1)*(1+0.15*Math.sin(v+u))
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s=A.n.F(u,5)
t.r=D.aDn[s].j(0.28).gp(0)
t.y=A.Ig
e3.P(w,b9,t)
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=D.aDn[s].j(0.35).gp(0)
t.c=1.2
t.b=A.af
t.d=A.bI
e3.P(w,b9*0.9,t)}break
case 13:$.U()
e0=C.M()
e0.san(B.uN(e4,D.dlN,d7))
e3.aF(e1,e0)
c2=Math.max(0,1-Math.abs(e5-0.3)*14)
if(c2>0){e0=A.c.j(0.35*c2)
v=C.M()
v.r=e0.gp(0)
e3.aF(e1,v)}for(e0=d9+40,u=0;u<70;++u){m=x.$0()*d8
l=A.h.F(e5*(2+e2.aw(2))+x.$0(),1)*e0-20
v=new C.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.dH.j(0.6).gp(0)
v.c=1.3
v.b=A.af
v.d=A.bI
e3.ag(new C.m(m,l),new C.m(m-6,l+18),v)}for(u=0;u<10;++u){e0=C.c1(new C.m(x.$0()*d8,A.h.F(e5+x.$0(),1)*d9),11,7)
v=new C.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.c.j(0.18).gp(0)
e3.c5(e0,v)}break
case 14:e0=$.U()
v=C.M()
v.san(B.uN(e4,D.deH,d7))
e3.aF(e1,v)
for(v=d8*0.035,t=y.v,s=d8*0.02,r=d8*0.08,q=d8*0.07,k=6.283185307179586*e5,j=k*3,g=k*2,e0=e0.r,u=0;u<7;++u){c3=d8*(u+0.5)/7
c4=d9*(0.28+0.1*Math.sin(g+u*2.1)+0.06*A.n.F(u,3))
f=C.a([],t)
w=new C.aK(e0,A.ak,d7,d7,f)
f.push(new C.b_(c3-q,d9))
w.ac()
e=new C.i8(c3-r,d9-c4*0.5,c3+Math.sin(j+u)*6,d9-c4*0.8,c3,d9-c4)
f.push(e)
d=w.f
if(d!=null)e.aj(d)
w.ac()
e=new C.i8(c3+s,d9-c4*0.6,c3+r,d9-c4*0.4,c3+q,d9)
f.push(e)
d=w.f
if(d!=null)e.aj(d)
w.ac()
e=new C.bA()
f.push(e)
f=w.f
if(f!=null)e.aj(f)
w.ac()
f=new C.ar(A.V,A.S,A.X,A.Y,A.W)
f.r=A.fQ.j(0.85).gp(0)
e3.ae(w,f)
f=C.a([],t)
e=new C.aK(e0,A.ak,d7,d7,f)
f.push(new C.b_(c3-v,d9))
e.ac()
d=new C.co(c3,d9-c4*0.9,c3+v,d9)
f.push(d)
a1=e.f
if(a1!=null)d.aj(a1)
e.ac()
d=new C.bA()
f.push(d)
f=e.f
if(f!=null)d.aj(f)
e.ac()
f=new C.ar(A.V,A.S,A.X,A.Y,A.W)
f.r=A.eL.j(0.9).gp(0)
e3.ae(e,f)}for(u=0;u<40;++u){o=1+e2.aw(2)
b8=x.$0()
e0=x.$0()
v=A.h.F(e5*o+b8,1)
t=Math.sin(k*o+u)
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=G.amx.j(0.9).gp(0)
e3.P(new C.m(e0*d8+t*10,d9-v*d9*0.9),1.5,s)}break
case 15:e0=$.U()
v=C.M()
v.san(B.uN(e4,D.cCs,d7))
e3.aF(e1,v)
v=C.M()
v.r=A.is.gp(0)
e3.P(new C.m(d8*0.7,d9*0.28),d9*0.12,v)
for(v=d8+20,t=d8/12,s=6.283185307179586*e5,r=y.v,h=0;h<5;e0=q,h=c5){q=C.a([],r)
n=new C.aK(e0.r,A.ak,d7,d7,q)
q.push(new C.b_(0,d9))
n.ac()
c5=h+1
b8=Math.sin(s+h)*d8*0.02*c5
for(e0=d9*(0.45+0.1*h),k=4+h,j=h*1.7,m=-20;m<=v;m+=t){g=new C.aq(m,e0-Math.abs(Math.sin((m+b8)/d8*k+j))*d9*0.18)
q.push(g)
f=n.f
if(f!=null)g.aj(f)
n.ac()}e0=new C.aq(v,d9)
q.push(e0)
q=n.f
if(q!=null)e0.aj(q)
n.ac()
e0=D.df5[h]
q=$.U()
k=new C.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=e0.gp(0)
e3.ae(n,k)}break
case 16:v=$.U()
t=C.M()
t.san(B.uN(e4,D.drD,d7))
e3.aF(e1,t)
c6=Math.sin(6.283185307179586*e5)*0.18
t=e3.c
J.bs(t.save())
s=d8/2
t.translate(s,0)
e3.jB(0,c6)
v=new C.aK(v.r,A.ak,d7,d7,C.a([],y.v))
r=-d8
v.E(new C.b_(r*0.03,0))
q=d8*0.03
v.E(new C.aq(q,0))
v.E(new C.aq(d8*0.34,d9))
v.E(new C.aq(r*0.34,d9))
v.E(new C.bA())
r=C.M()
k=y.O
r.san(C.jV(A.J,new C.m(0,d9),C.a([A.c.j(0.5),A.c.j(0.04)],k),d7,A.w,d7))
e3.ae(v,r)
t.restore()
s=C.c1(new C.m(s+Math.sin(c6)*d9,d9*0.95),d9*0.14,d8*0.6)
t=A.c.j(0.22)
r=C.M()
r.r=t.gp(0)
e3.c5(s,r)
for(v=[-1,1],t=v.length,s=d8*0.18,r=0+d9*0.06,c7=d8*0.82,a0=0;a0<t;++a0){j=v[a0]<0
c8=j?0:c7
for(u=0;u<6;++u){g=c8+u*d8*0.03
f=new C.ar(A.V,A.S,A.X,A.Y,A.W)
e=C.a([A.eF,A.ev,A.eF],k)
f.san(new C.a7d(new C.m(0,0),new C.m(q,0),e,A.me,A.w,d7))
e3.aF(new C.a5(g,0,g+q,e0),f)}j=j?0:c7
g=new C.ar(A.V,A.S,A.X,A.Y,A.W)
g.r=A.kK.gp(0)
e3.aF(new C.a5(j,0,j+s,r),g)}break
case 17:e0=$.U()
v=C.M()
v.san(C.wF(e1.gbE(),d8*0.7,D.dgz,A.me,A.w,d7,d7,0))
e3.aF(e1,v)
v=e3.c
J.bs(v.save())
v.translate(d8/2,d9/2)
e3.jB(0,e5*6.283185307179586/8)
for(t=y.v,e0=e0.r,u=0;u<16;u+=2){c9=6.283185307179586*u/16
d0=6.283185307179586*(u+1)/16
s=C.a([],t)
r=new C.aK(e0,A.ak,d7,d7,s)
s.push(new C.b_(0,0))
r.ac()
q=new C.aq(Math.cos(c9)*d8,Math.sin(c9)*d8)
s.push(q)
k=r.f
if(k!=null)q.aj(k)
r.ac()
q=new C.aq(Math.cos(d0)*d8,Math.sin(d0)*d8)
s.push(q)
k=r.f
if(k!=null)q.aj(k)
r.ac()
q=new C.bA()
s.push(q)
s=r.f
if(s!=null)q.aj(s)
r.ac()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.22).gp(0)
e3.ae(r,s)}v.restore()
break
case 18:$.U()
e0=C.M()
e0.san(B.uN(e4,D.dzJ,d7))
e3.aF(e1,e0)
for(e0=6.283185307179586*e5,v=e0*2,u=0;u<7;++u){t=x.$0()
s=Math.sin(e0+u*1.1)
r=x.$0()
q=Math.sin(v+u)
k=new C.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=D.dyV[A.n.F(u,4)].j(0.7).gp(0)
k.y=A.DE
e3.P(new C.m(d8*(0.1+0.8*t)+q*10,d9*(0.5+0.38*s)),d9*(0.1+0.08*r),k)}break
case 19:$.U()
e0=C.M()
e0.san(B.uN(e4,D.dni,D.aF9))
e3.aF(e1,e0)
for(u=0;u<40;++u){e0=x.$0()
v=x.$0()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.6).gp(0)
e3.P(new C.m(e0*d8,v*d9*0.45),0.7,t)}e0=C.M()
e0.r=G.OY.gp(0)
e3.P(new C.m(d8*0.8,d9*0.2),d9*0.07,e0)
m=-d8*0.02
for(e0=d9-8,v=e5*6,d1=0;m<d8;){d2=d8*(0.07+x.$0()*0.07)
d3=d9*(0.25+x.$0()*0.4)
t=d9-d3
s=m+d2
$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=D.bp6.gp(0)
e3.aF(new C.a5(m,t,s,t+d3),r)
for(d4=t+6,d5=m+4,t=s-6,s=d1*31;d4<e0;d4+=11)for(r=d4*7,q=d4+6,d6=d5;d6<t;d6+=9)if(A.n.F(s+A.h.S(r)+A.h.S(d6*3)+A.h.bb(v),5)!==0){k=D.bsp.j(0.85)
$.U()
j=new C.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=k.gp(0)
e3.aF(new C.a5(d6,d4,d6+4,q),j)}m+=d2+2;++d1}break}},
ipb(d){if(d<0.36363636363636365)return 7.5625*d*d
if(d<0.7272727272727273){d-=0.5454545454545454
return 7.5625*d*d+0.75}if(d<0.9090909090909091){d-=0.8181818181818182
return 7.5625*d*d+0.9375}d-=0.9545454545454546
return 7.5625*d*d+0.984375},
iAa(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new B.fzb(),o=f<=1,n=o?0:e/(f-1),m=o?0:e/(f-1)
o=g/0.5
x=A.h.D((o-m*0.45)/0.55,0,1)
w=g<0.86?1:A.h.D((1-g)/0.14,0,1)
v=new C.e8()
v.cW(e*53+11)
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
if(u)p.w=(e&1)===0?A.be:A.c8
break
case"zoom":p.c=p.d=A.n4.aC(0,x)
p.f=x*w
break
case"rainbow":p.w=new H.pL(1,A.h.F(g*360+e*40,360),0.75,1).jq()
break
case"drop":p.b=-(1-B.ipb(x))*h*4
p.f=A.h.D(x*6,0,1)*w
break
case"fly":p.a=-(1-A.em.aC(0,x))*i*0.8
p.f=A.h.D(x*4,0,1)*w
break
case"spin":p.e=(1-x)*6.283185307179586
p.c=p.d=x
p.f=w
break
case"flip":p.c=Math.cos(3.141592653589793*(1-A.ed.aC(0,x)))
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
case"blur":p.c=p.d=2.4-1.4*A.ed.aC(0,x)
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
case"rise":p.b=(1-A.cn.aC(0,x))*h*2
p.f=x*w
break
case"scatter":o=1-A.dS.aC(0,x)
p.a=o*(v.ai()-0.5)*i
p.b=o*(v.ai()-0.5)*h*6
p.e=o*(v.ai()-0.5)*6
p.f=w
break}return p},
E4(d,e,f,g){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,g==null?f:x,x,x,x,x,x,x,x,x,e,x,x,A.u,g,1,!0,x,x,x,x,x,x,x,x),d),A.a8,A.ca,x,A.e6,A.cb)
w.eO()
return w},
ivv(d,e,f,g,h,i,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.h.D(i,0,1)
if(j<=0.01)return
x=B.E4(e,f,k,k)
w=x.b
v=-w.c/2
w=w.a.c
w=-w.gb5(w)/2
u=new C.m(v,w)
t=x.b
s=t.c
t=t.a.c
r=new C.a5(v,w,v+s,w+t.gb5(t))
q=new B.fKQ(j)
p=new B.fKR(e,f,d,u)
switch(g){case"outline":p.$2(q.$1(h),f*0.07)
break
case"three":t=C.ap(h,A.v,0.55)
t.toString
for(o=9;o>=1;--o){s=C.ap(h,t,o/9)
s.toString
n=o*f
B.E4(e,f,q.$1(s),k).a5(d,new C.m(v+n*0.012,w+n*0.014))}B.E4(e,f,q.$1(h),k).a5(d,u)
break
case"neon":p.$3$blur(q.$2(h,0.9*(0.6+0.4*a0)),f*0.16,new C.h5(A.G,f*0.2))
p.$2(q.$2(h,0.9),f*0.07)
p.$2(q.$2(A.c,0.95),f*0.025)
break
case"gradient":$.U()
m=C.M()
w=r.gaNR()
v=r.gaHZ()
t=C.ap(h,A.c,0.45)
t.toString
t=q.$1(t)
s=q.$1(h)
n=C.ap(h,A.aB,0.6)
n.toString
m.san(C.jV(w,v,C.a([t,s,q.$1(n)],y.O),A.me,A.w,k))
B.E4(e,f,k,m).a5(d,u)
break
case"sticker":B.E4(e,f,q.$2(A.v,0.3),k).a5(d,u.a6(0,new C.m(f*0.04,f*0.06)))
p.$2(q.$1(A.c),f*0.2)
p.$4$blur$shift(q.$1(A.ay),f*0.24,k,A.J)
p.$2(q.$1(A.c),f*0.17)
B.E4(e,f,q.$1(h),k).a5(d,u)
break
case"retro":t=H.a7B(h)
l=new H.pL(t.a,A.h.F(H.a7B(h).b+150,360),t.c,t.d).jq()
for(o=5;o>=1;--o){t=o*f*0.014
B.E4(e,f,q.$1(l),k).a5(d,new C.m(v+t,w+t))}p.$2(q.$1(A.ay),f*0.05)
B.E4(e,f,q.$1(h),k).a5(d,u)
break
case"gold":$.U()
m=C.M()
m.san(C.jV(r.gaNR(),r.gaHZ(),C.a([q.$1(A4.CY),q.$1(A.d0),q.$1(A.df),q.$1(A.wT),q.$1(A.iP)],y.O),D.dLy,A.w,k))
p.$2(q.$1(A.tA),f*0.06)
B.E4(e,f,k,m).a5(d,u)
break
default:B.E4(e,f,q.$1(h),k).a5(d,u)}},
hXW(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=a5.c
J.bs(a4.save())
x=a6.a
w=a6.b
a4.clipRect(C.hF(new C.a5(0,0,0+x,0+w)),$.le()[1],!0)
B.iLT(a5,a6,a7,a8)
v=x<w?0.9:1
u=b0*x/360*v
v=A.a.i(b3)
if(v.length===0)t=C.a(["\u2026"],y.s)
else{v=new C.mT(v)
t=C.B(v,C.a3(v).k("L.E"))}v=C.a([],y.n)
for(s=t.length,r=0;r<t.length;t.length===s||(0,C.I)(t),++r){q=t[r]
p=q===" "
o=B.E4(p?"n":q,u,a3,a3).b.c
v.push(o*(p?0.7:1))}n=x*0.86
s=y.t
m=C.a([C.a([],s)],y.x)
for(p=y.r,l=0,k=0,j=0;j<t.length;++j){if(t[j]===" "){A.d.gal(m).push(j)
l+=v[j]
k=A.d.gal(m).length
continue}if(l+v[j]>n&&A.d.gal(m).length!==0){i=k>0&&k<A.d.gal(m).length?A.d.fC(A.d.gal(m),k):C.a([],s)
if(i.length!==0){o=A.d.gal(m)
h=A.d.gal(m).length
o.$flags&1&&C.ak(o,18)
C.kB(k,h,o.length,a3,a3)
o.splice(k,h-k)}o=C.B(i,p)
m.push(o)
l=A.d.cI(i,0,new B.hbq(v))
k=0}A.d.gal(m).push(j)
l+=v[j]}g=u*1.15
f=w/2-m.length*g/2+g/2
for(w=x/2,e=0;e<m.length;++e){d=m[e]
a0=w-A.d.cI(d,0,new B.hbr(v))/2
for(s=d.length,p=f+e*g,r=0;r<d.length;d.length===s||(0,C.I)(d),++r,a0=a1){j=d[r]
o=v[j]
a1=a0+o
if(t[j]===" ")continue
a2=B.iAa(b1,j,t.length,a7,u,x,a9)
J.bs(a4.save())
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
B.ivv(a5,o,u,b2,h,a2.f,a2.x)
a4.restore()}}a4.restore()},
hyg(d,e,f,g,h,i,j,k,l,m){var x=0,w=C.j(y.D),v,u,t,s,r
var $async$hyg=C.e(function(n,o){if(n===1)return C.f(o,w)
for(;;)switch(x){case 0:u=d>=1
t=A.h.S(u?i:i*d)
s=A.h.S(u?i/d:i)
r=A.h.S(3.2*h)
v=B.ak3(Math.max(t,s)*22/360,h,new B.ha6(t,s,r,m,j,l,e,f,g),r,s,k,t)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$hyg,w)},
fEr:function fEr(d,e,f){this.a=d
this.b=e
this.c=f},
hbp:function hbp(d){this.a=d},
fzb:function fzb(){var _=this
_.b=_.a=0
_.d=_.c=1
_.e=0
_.f=1
_.r=0
_.w=null
_.x=0},
fKQ:function fKQ(d){this.a=d},
fKR:function fKR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bd_:function bd_(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
hbq:function hbq(d){this.a=d},
hbr:function hbr(d){this.a=d},
ha6:function ha6(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
YC:function YC(d){this.a=d},
avC:function avC(d,e,f){var _=this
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
_.bz$=e
_.ab$=f
_.c=_.a=null},
crn:function crn(d,e){this.a=d
this.b=e},
cri:function cri(d){this.a=d},
crj:function crj(d){this.a=d},
crh:function crh(d,e){this.a=d
this.b=e},
crk:function crk(d,e){this.a=d
this.b=e},
crl:function crl(d){this.a=d},
crm:function crm(d){this.a=d},
cr7:function cr7(d){this.a=d},
cr8:function cr8(d){this.a=d},
cr6:function cr6(){},
cr9:function cr9(d,e){this.a=d
this.b=e},
cra:function cra(d,e){this.a=d
this.b=e},
cr5:function cr5(d,e){this.a=d
this.b=e},
crb:function crb(d,e){this.a=d
this.b=e},
cr4:function cr4(d,e){this.a=d
this.b=e},
crc:function crc(d,e){this.a=d
this.b=e},
cr3:function cr3(d,e){this.a=d
this.b=e},
crd:function crd(d,e){this.a=d
this.b=e},
cr2:function cr2(d,e){this.a=d
this.b=e},
cre:function cre(d){this.a=d},
cr1:function cr1(d){this.a=d},
crf:function crf(d){this.a=d},
crg:function crg(d){this.a=d},
cr0:function cr0(d,e){this.a=d
this.b=e},
aIO:function aIO(){},
bda(){var x=0,w=C.j(y.U),v,u=2,t=[],s,r,q
var $async$bda=C.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s=$.hrH
x=7
return C.b(s==null?$.hrH=B.cIK():s,$async$bda)
case 7:s=e
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
$.hrH=null
throw q
x=6
break
case 3:x=2
break
case 6:case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$bda,w)},
cIK(){var x=0,w=C.j(y.U),v,u
var $async$cIK=C.e(function(d,e){if(d===1)return C.f(e,w)
for(;;)switch(x){case 0:u=B
x=3
return C.b($.oi().DE("assets/data/world110.json",!1),$async$cIK)
case 3:v=u.ikq(e)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$cIK,w)},
ikq(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=y.j,d=e.a(A.R.aM(0,a1,null)),a0=C.a([],y.h)
for(x=J.aL(d),w=y.n,v=y.b,u=y.d,t=y.f;x.A();){s=u.a(x.gO(x))
r=C.a([],t)
for(q=J.a0(s),p=J.aL(e.a(q.h(s,"r")));p.A();){o=p.gO(p)
n=C.a([],v)
for(m=J.aL(e.a(o));m.A();){l=m.gO(m)
k=J.a0(l)
n.push(C.a([C.d6(k.h(l,0)),C.d6(k.h(l,1))],w))}r.push(n)}p=C.cW(q.h(s,"n"))
n=C.cW(q.h(s,"a"))
m=C.cW(q.h(s,"ct"))
k=C.cW(q.h(s,"sr"))
j=C.d6(q.h(s,"pop"))
i=C.d6(q.h(s,"gdp"))
h=C.cW(q.h(s,"inc"))
g=C.ag("^\\d\\.\\s*",!0,!1,!1,!1)
h=C.aVp(h,g,"",0)
g=C.d6(J.t(q.h(s,"c"),0))
q=C.d6(J.t(q.h(s,"c"),1))
f=new B.adR(p,n,m,k,j,i,h,g,q,r)
f.bGv(q,g,n,m,i,h,p,j,r,k)
a0.push(f)}return new B.adS(a0)},
fVE(d){if(d>=1e12)return A.h.a1(d/1e12,1)+" trillion"
if(d>=1e9)return A.h.a1(d/1e9,2)+" billion"
if(d>=1e6)return A.h.a1(d/1e6,1)+" million"
if(d>=1000)return A.h.a1(d/1000,1)+" thousand"
return A.h.a1(d,0)},
Ic(d){var x,w,v,u=A.n.v(A.h.S(d))
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&A.n.F(x-w,3)===0)v+=","
v+=u[w]}return v.charCodeAt(0)==0?v:v},
adR:function adR(d,e,f,g,h,i,j,k,l,m){var _=this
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
adS:function adS(d){this.a=d},
w8:function w8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
R0:function R0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
z3:function z3(d,e,f){this.a=d
this.b=e
this.c=f},
R_:function R_(d){this.a=0
this.b=d
this.c=0},
imo(d,e,f){return $.imp.bY(0,d+"|"+C.v(e)+"|"+f.m(),new B.dtB(d,e,f))},
Xx:function Xx(d){this.a=d},
aHD:function aHD(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.mo$=k
_.fp$=l
_.hl$=m
_.bz$=n
_.ab$=o
_.c=_.a=null},
eeA:function eeA(d){this.a=d},
eeB:function eeB(d){this.a=d},
eez:function eez(d,e){this.a=d
this.b=e},
eeC:function eeC(d){this.a=d},
eey:function eey(d){this.a=d},
eeD:function eeD(d){this.a=d},
eew:function eew(d){this.a=d},
eex:function eex(d,e,f){this.a=d
this.b=e
this.c=f},
eev:function eev(d){this.a=d},
eeu:function eeu(){},
eet:function eet(d){this.a=d},
eeW:function eeW(d,e){this.a=d
this.b=e},
eeX:function eeX(d,e){this.a=d
this.b=e},
eeL:function eeL(d){this.a=d},
eeM:function eeM(d){this.a=d},
eeK:function eeK(d){this.a=d},
eeN:function eeN(d){this.a=d},
eeE:function eeE(d,e){this.a=d
this.b=e},
eeF:function eeF(d){this.a=d},
eeY:function eeY(d,e){this.a=d
this.b=e},
eeJ:function eeJ(d,e){this.a=d
this.b=e},
ef1:function ef1(d){this.a=d},
eeV:function eeV(d){this.a=d},
ef2:function ef2(d,e){this.a=d
this.b=e},
eeU:function eeU(d,e){this.a=d
this.b=e},
ef3:function ef3(d){this.a=d},
eeT:function eeT(d,e){this.a=d
this.b=e},
ef4:function ef4(d){this.a=d},
eeS:function eeS(d,e){this.a=d
this.b=e},
ef5:function ef5(d){this.a=d},
eeR:function eeR(d,e){this.a=d
this.b=e},
ef6:function ef6(d){this.a=d},
eeQ:function eeQ(d,e){this.a=d
this.b=e},
ef7:function ef7(d){this.a=d},
eeP:function eeP(d){this.a=d},
ef8:function ef8(d){this.a=d},
eeO:function eeO(d){this.a=d},
eeZ:function eeZ(d){this.a=d},
eeI:function eeI(d){this.a=d},
ef_:function ef_(d){this.a=d},
eeH:function eeH(d){this.a=d},
ef0:function ef0(d){this.a=d},
eeG:function eeG(d){this.a=d},
ees:function ees(){},
eer:function eer(d){this.a=d},
eeq:function eeq(d){this.a=d},
bl2:function bl2(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dtB:function dtB(d,e,f){this.a=d
this.b=e
this.c=f},
dtC:function dtC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQa:function aQa(){},
aQb:function aQb(){},
ai4(d,e,f,g,h){return new B.bA5(d,e,f,g,h)},
bA5:function bA5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fG4:function fG4(){},
fG5:function fG5(){},
fG6:function fG6(){},
fG7:function fG7(){},
fG8:function fG8(){},
fG9:function fG9(){},
fGa:function fGa(){},
YF:function YF(d){this.a=d},
bqB:function bqB(){this.d=$
this.c=this.a=null},
f1Z:function f1Z(){},
f2_:function f2_(){},
f1W:function f1W(d){this.a=d},
f1X:function f1X(d){this.a=d},
f1V:function f1V(d){this.a=d},
f1Y:function f1Y(){},
f1U:function f1U(d,e){this.a=d
this.b=e},
f1T:function f1T(d){this.a=d},
imR(){var x,w,v=y.n,u=C.a([],v)
for(x=0;x<260;++x){w=new C.e8()
w.cW(x)
u.push(w.ai()*3.141592653589793*2)}v=C.a([],v)
for(x=0;x<260;++x){w=new C.e8()
w.cW(x+900)
v.push(2.2+w.ai())}return new B.bqo(new C.cB(null,y.z),new B.R_(A.cX),A.J,A.aA,u,v,$,A.bG,0,C.a([],y.X),null,null)},
imT(d){return d===0?0:30+150*Math.sqrt(d/30.1)},
imS(d){return 1.5+1.6*Math.log(d.d/1000+1)},
hMF(d,e,f){return $.inu.bY(0,d+"|"+C.v(e)+"|"+f.m(),new B.fn6(d,e,f))},
Yp:function Yp(d){this.a=d},
bqo:function bqo(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.mo$=k
_.fp$=l
_.hl$=m
_.bz$=n
_.ab$=o
_.c=_.a=null},
eVl:function eVl(d,e){this.a=d
this.b=e},
eVw:function eVw(d,e){this.a=d
this.b=e},
eVx:function eVx(d,e){this.a=d
this.b=e},
eVt:function eVt(d){this.a=d},
eVu:function eVu(d){this.a=d},
eVv:function eVv(d){this.a=d},
eVy:function eVy(d){this.a=d},
eVs:function eVs(d){this.a=d},
eVz:function eVz(d,e){this.a=d
this.b=e},
eVA:function eVA(d){this.a=d},
eVr:function eVr(d,e){this.a=d
this.b=e},
eVB:function eVB(d){this.a=d},
eVq:function eVq(d,e){this.a=d
this.b=e},
eVC:function eVC(d){this.a=d},
eVp:function eVp(d){this.a=d},
eVD:function eVD(d){this.a=d},
eVo:function eVo(d){this.a=d},
eVE:function eVE(d){this.a=d},
eVn:function eVn(d){this.a=d},
eVF:function eVF(d){this.a=d},
eVm:function eVm(d){this.a=d},
eVk:function eVk(){},
eVj:function eVj(){},
eVi:function eVi(d){this.a=d},
eVh:function eVh(d){this.a=d},
by7:function by7(d,e){this.b=d
this.a=e},
fn6:function fn6(d,e,f){this.a=d
this.b=e
this.c=f},
fn7:function fn7(){},
fn8:function fn8(){},
Xy:function Xy(d){this.a=d},
aHE:function aHE(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.mo$=l
_.fp$=m
_.hl$=n
_.bz$=o
_.ab$=p
_.c=_.a=null},
efc:function efc(){},
efF:function efF(){},
efr:function efr(d,e){this.a=d
this.b=e},
efi:function efi(d,e){this.a=d
this.b=e},
efs:function efs(d){this.a=d},
efh:function efh(d){this.a=d},
eft:function eft(d){this.a=d},
efq:function efq(d){this.a=d},
efx:function efx(d){this.a=d},
efp:function efp(d){this.a=d},
efy:function efy(d){this.a=d},
efo:function efo(d,e){this.a=d
this.b=e},
efz:function efz(d){this.a=d},
efA:function efA(d){this.a=d},
efn:function efn(d,e){this.a=d
this.b=e},
efB:function efB(d){this.a=d},
efm:function efm(d,e){this.a=d
this.b=e},
efC:function efC(d){this.a=d},
efl:function efl(d,e){this.a=d
this.b=e},
efD:function efD(d){this.a=d},
efk:function efk(d,e){this.a=d
this.b=e},
efE:function efE(d){this.a=d},
efj:function efj(d){this.a=d},
efu:function efu(d){this.a=d},
efg:function efg(d){this.a=d},
efv:function efv(d){this.a=d},
eff:function eff(d){this.a=d},
efw:function efw(d){this.a=d},
efe:function efe(d){this.a=d},
efb:function efb(d){this.a=d},
efa:function efa(){},
efd:function efd(d,e){this.a=d
this.b=e},
ef9:function ef9(d){this.a=d},
bg6:function bg6(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
Yi:function Yi(d){this.a=d},
bql:function bql(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=1
_.f=5
_.hk$=e
_.mo$=f
_.fp$=g
_.hl$=h
_.bz$=i
_.ab$=j
_.c=_.a=null},
eNM:function eNM(d,e){this.a=d
this.b=e},
eNN:function eNN(d,e){this.a=d
this.b=e},
eNL:function eNL(d,e){this.a=d
this.b=e},
eNO:function eNO(d,e){this.a=d
this.b=e},
eNK:function eNK(d,e){this.a=d
this.b=e},
bxF:function bxF(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
flf:function flf(d){this.a=d},
aQc:function aQc(){},
bDr:function bDr(){},
aQJ:function aQJ(){},
bDE:function bDE(){},
aQM:function aQM(){},
bDG:function bDG(){},
imP(){var x,w,v,u=C.a([],y.A),t=C.a([],y.g)
for(x=0;x<150;++x){w=new C.e8()
w.cW(x)
w=w.ai()
v=new C.e8()
v.cW(x+500)
t.push(new C.m(w,v.ai()))}return new B.boW(new C.cB(null,y.z),new B.R_(A.cX),u,A.aA,t,$,A.bG,0,C.a([],y.X),null,null)},
Rz:function Rz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
WA:function WA(d){this.a=d},
boW:function boW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.mo$=j
_.fp$=k
_.hl$=l
_.bz$=m
_.ab$=n
_.c=_.a=null},
dWw:function dWw(){},
dWk:function dWk(){},
dWl:function dWl(d,e){this.a=d
this.b=e},
dWm:function dWm(d,e){this.a=d
this.b=e},
dWj:function dWj(d){this.a=d},
dWi:function dWi(d){this.a=d},
dWo:function dWo(d){this.a=d},
dWh:function dWh(d,e){this.a=d
this.b=e},
dWp:function dWp(d){this.a=d},
dWg:function dWg(d){this.a=d},
dWq:function dWq(d){this.a=d},
dWf:function dWf(d){this.a=d},
dWr:function dWr(d){this.a=d},
dWe:function dWe(d){this.a=d},
dWs:function dWs(d){this.a=d},
dWd:function dWd(d){this.a=d},
dWt:function dWt(d){this.a=d},
dWc:function dWc(d){this.a=d},
dWu:function dWu(d){this.a=d},
dWb:function dWb(d){this.a=d},
dWv:function dWv(d){this.a=d},
dWa:function dWa(d){this.a=d},
dWn:function dWn(d){this.a=d},
dW9:function dW9(d){this.a=d},
bft:function bft(d,e){this.b=d
this.a=e},
ahI:function ahI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Xv:function Xv(d){this.a=d},
bpr:function bpr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u){var _=this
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
_.mo$=q
_.fp$=r
_.hl$=s
_.bz$=t
_.ab$=u
_.c=_.a=null},
edT:function edT(d){this.a=d},
edJ:function edJ(d,e){this.a=d
this.b=e},
edK:function edK(d,e){this.a=d
this.b=e},
edI:function edI(d,e){this.a=d
this.b=e},
edL:function edL(d){this.a=d},
edH:function edH(d){this.a=d},
edM:function edM(d){this.a=d},
edG:function edG(d,e){this.a=d
this.b=e},
edN:function edN(d){this.a=d},
edF:function edF(d,e){this.a=d
this.b=e},
edO:function edO(d){this.a=d},
edE:function edE(d,e){this.a=d
this.b=e},
edP:function edP(d){this.a=d},
edD:function edD(d,e){this.a=d
this.b=e},
edQ:function edQ(d){this.a=d},
edC:function edC(d){this.a=d},
edR:function edR(d){this.a=d},
edB:function edB(d){this.a=d},
edS:function edS(d){this.a=d},
edA:function edA(d){this.a=d},
bkU:function bkU(d,e){this.b=d
this.a=e},
dqL:function dqL(d){this.a=d},
Yd:function Yd(d){this.a=d},
bqk:function bqk(d,e,f,g,h,i,j,k){var _=this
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
_.mo$=g
_.fp$=h
_.hl$=i
_.bz$=j
_.ab$=k
_.c=_.a=null},
eKO:function eKO(d,e){this.a=d
this.b=e},
eKP:function eKP(d){this.a=d},
eKN:function eKN(d){this.a=d},
eKQ:function eKQ(d){this.a=d},
eKM:function eKM(d){this.a=d},
eKR:function eKR(d){this.a=d},
eKL:function eKL(d){this.a=d},
eKS:function eKS(d){this.a=d},
eKK:function eKK(d){this.a=d},
eKT:function eKT(d){this.a=d},
eKJ:function eKJ(d,e){this.a=d
this.b=e},
eKU:function eKU(d){this.a=d},
eKI:function eKI(d,e){this.a=d
this.b=e},
eKV:function eKV(d){this.a=d},
eKH:function eKH(d,e){this.a=d
this.b=e},
eKW:function eKW(d){this.a=d},
eKG:function eKG(d,e){this.a=d
this.b=e},
bwR:function bwR(d,e){this.b=d
this.a=e},
aPI:function aPI(){},
bDi:function bDi(){},
aQ8:function aQ8(){},
bDq:function bDq(){},
aQH:function aQH(){},
bDD:function bDD(){},
h8x(d,e,f){return B.iJ2(d,e,f)},
iJ2(d,e,f){var x=0,w=C.j(y.w),v,u=2,t=[],s,r,q,p,o,n,m
var $async$h8x=C.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=C.i6([d],f)
p=(self.URL||self.webkitURL).createObjectURL(s)
p.toString
r=p
o=C.nq(r)
o.download=e
p=o.style
p.display="none"
q=o
p=document.body
if(p!=null)p.appendChild(q).toString
J.Ig(q)
x=7
return C.b(C.bN(A.j7,null,y.H),$async$h8x)
case 7:J.mf(q);(self.URL||self.webkitURL).revokeObjectURL(r)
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
return C.i($async$h8x,w)}},D,E,F,A3,G,K,A4,A5,A6,S,T,H,A7
J=c[1]
C=c[0]
A=c[2]
U=c[276]
V=c[127]
L=c[137]
W=c[91]
M=c[178]
X=c[187]
Y=c[59]
N=c[126]
O=c[169]
P=c[180]
I=c[195]
Q=c[140]
Z=c[192]
A_=c[166]
A0=c[160]
A1=c[254]
A2=c[305]
R=c[179]
B=a.updateHolder(c[34],B)
D=c[3]
E=c[45]
F=c[142]
A3=c[136]
G=c[298]
K=c[285]
A4=c[170]
A5=c[229]
A6=c[156]
S=c[184]
T=c[268]
H=c[62]
A7=c[310]
B.bri.prototype={}
B.RT.prototype={
ga_(d){return this.d}}
B.Yq.prototype={
R(){var x=C.a([],y.G),w=C.a([],y.Z)
return new B.bqp(new C.cB(null,y.z),x,w,A.cX,A.bG,D.Hq,null,null)}}
B.bqp.prototype={
b5O(d,e){var x,w,v,u=this
if(u.ch)x=!e&&u.y-u.CW<120
else x=!0
if(x)return
u.CW=u.y
x=u.c
x.toString
w=A.n.D(A.h.bb((1-d.b/(C.aH(x,null,y.m).w.a.b*0.7))*10),0,9)
v=D.aEo[A.n.F(w,5)]+12*A.n.ao(w,5)+12
switch(u.z){case"glow":B.mS("synth",v,420,0.3)
break
case"rainbow":B.mS("bell",v,700,0.35)
break
case"stars":B.mS("pluck",v+12,400,0.4)
break
case"sparks":E.dI(2400+u.r.aw(2000),"",60,0,0.18,"noise")
break
default:E.dI(110+u.r.aw(60),"",140,0,0.22,"noise")}},
ck5(d){return this.b5O(d,!1)},
Y(){var x,w=this
w.a4()
x=w.qr(new B.eW5(w))
x.h_(0)
w.w!==$&&C.aW()
w.w=x},
t(){var x=this.w
x===$&&C.d()
x.t()
this.bE2()},
gb7B(){var x=this.Q
return x<0?new H.pL(1,A.h.F(this.y*0.18,360),0.85,1).jq():D.EQ[x]},
aXK(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.gb7B(),k=m.z
if(k==="fire")x=5
else x=k==="sparks"?4:1
for(k=m.f,w=m.r,v=d.a,u=d.b+0,t=0;t<x;++t){s=w.ai()*3.141592653589793*2
switch(m.z){case"fire":r=w.ai()
q=m.as
p=w.ai()
o=w.ai()
n=C.ap(A.bw,A.aD,w.ai())
n.toString
k.push(new B.RT(new C.m(v+(r-0.5)*q,u),new C.m((p-0.5)*40,-60-o*120),n,m.as*(0.3+w.ai()*0.4),m.y,700+w.aw(500)))
break
case"sparks":r=Math.cos(s)
q=Math.sin(s)
p=40+w.ai()*200
o=C.ap(l,A.c,w.ai()*0.6)
o.toString
k.push(new B.RT(d,new C.m(r*p,q*p),o,1.5+w.ai()*3,m.y,600+w.aw(600)))
break
default:r=Math.cos(s)
q=Math.sin(s)
p=10+w.ai()*40
k.push(new B.RT(d,new C.m(r*p,q*p),l,1.2+w.ai()*1.8,m.y,500))}}},
b4d(d,e){var x,w,v,u,t,s=this
s.ay=!0
x=s.z
if(x==="glow"||x==="rainbow"||x==="stars"){w=s.gb7B()
v=s.as
u=s.Q<0||s.z==="rainbow"
t=C.a([],y.g)
s.ax=new B.bri(t,x,w,v,u)
t.push(e)
t=s.ax
t.toString
s.e.push(t)}s.aXK(e)
s.b5O(e,!0)
s.l(new B.eVH())},
b4c(){this.ax=null
this.l(new B.eVG())},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.p,m=C.a([C.aI(o,o,o,o,D.pf,o,o,o,new B.eVQ(p,d),o,o,o,o,"Share",o)],n),l=p.e,k=C.a([C.b5(o,o,o,new B.bya(l,p.f,p.y,p.at,o),A.aA)],n)
if(!p.ay&&l.length===0)k.push(D.bhG)
l=C.aA(A.c_,new C.am(A.a0,o,A.b7,A.t,k,o),A.y,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.eVR(p),new B.eVS(p),new B.eVW(p),o,o,o,o,o,o,o,o,o,new B.eVX(p),new B.eVY(p),o,o,o,!1,A.a4)
k=C.a([],n)
for(x=0;x<5;++x){w=D.dgn[x]
k.push(new B.e7(w.b,p.z===w.a,new B.eVZ(p,w),w.c,A.c8,o))}v=C.a([new B.GF(A.c,p.Q<0,new B.eW_(p),!0,o)],n)
for(u=0;u<8;++u)v.push(new B.GF(D.EQ[u],p.Q===u,new B.eW0(p,u),!1,o))
t=p.as
t=B.ji(A.c8,A.n.v(A.h.S(t)),"Size",36,4,new B.eW1(p),t)
s=p.ch
r=s?M.ol:R.u6
r=C.a([new B.e7("Sound",s,new B.eW2(p),r,A.c8,o),new B.fQ(A.qf,"Undo",new B.eVT(p),A.c,o),new B.fQ(D.xu,"Clear",new B.eVU(p),A.c3,o)],n)
for(x=0;x<4;++x){q=D.dAa[x]
r.push(new B.GF(q,p.at.B(0,q),new B.eVV(p,q),!1,o))}return B.m5(A.c8,m,"Draw with your finger. Pick a brush: Glow leaves a neon line, Rainbow changes colour as you draw, Stars stamps little stars, Sparks and Fire throw live light that fades away.\n\nUndo removes your last line, Clear starts again, and Share saves a picture of your art.",new C.dW(l,p.d),"SPARK PAINTER",C.w(C.a([new B.fm(k,"BRUSH",o),new B.fm(v,"COLOUR",o),t,new B.fm(r,o,o)],n),A.l,o,A.e,A.P,0,A.p))}}
B.bya.prototype={
a5(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
$.U()
x=C.M()
w=a1.e
x.r=w.gp(w)
a3.aF(new C.a5(0,0,0+a4.a,0+a4.b),x)
for(x=a1.b,w=x.length,v=y.v,u=0;u<x.length;x.length===w||(0,C.I)(x),++u){t=x[u]
s=t.a
r=s.length
if(r===0)continue
switch(t.b){case"glow":r=$.U()
q=C.a([],v)
p=new C.aK(r.r,A.ak,a2,a2,q)
q.push(new C.b_(A.d.gH(s).a,A.d.gH(s).b))
p.ac()
for(r=C.T(s),o=r.k("ic<1>"),n=new C.ic(s,1,a2,o),n.mA(s,1,a2,r.c),n=new C.bQ(n,n.gI(0),o.k("bQ<aj.E>")),o=o.k("aj.E");n.A();){r=n.d
if(r==null)r=o.a(r)
r=new C.aq(r.a,r.b)
q.push(r)
m=p.f
if(m!=null)r.aj(m)
p.ac()}if(s.length===1){s=A.d.gH(s)
$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=t.c.gp(0)
a3.P(s,t.d/2,r)}$.U()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.b=A.af
s.d=A.bI
s.e=A.dR
r=t.d
s.c=r*2.2
q=t.c
s.r=q.j(0.45).gp(0)
s.y=new C.h5(A.G,r)
a3.ae(p,s)
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.b=A.af
s.d=A.bI
s.e=A.dR
s.c=r
s.r=q.gp(0)
a3.ae(p,s)
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.b=A.af
s.d=A.bI
s.e=A.dR
s.c=r*0.35
s.r=A.c.j(0.85).gp(0)
a3.ae(p,s)
break
case"rainbow":for(r=t.d,l=1;l<s.length;++l){k=new H.pL(1,A.n.F(l*5,360),0.85,1).jq()
q=s[l-1]
o=s[l]
$.U()
n=new C.ar(A.V,A.S,A.X,A.Y,A.W)
n.c=r
n.d=A.bI
n.r=k.gp(0)
a3.ag(q,o,n)}break
case"stars":for(q=t.d,o=q*2.1,n=t.c,m=t.e,q*=0.9,j=a2,i=0,h=0,g=0;g<s.length;s.length===r||(0,C.I)(s),++g,j=f){f=s[g]
if(j!=null){e=f.a-j.a
d=f.b-j.b
i+=Math.sqrt(e*e+d*d)}e=A.d.gH(s)
if(e.a===f.a&&e.b===f.b||i>o){a0=h+1
e=m?new H.pL(1,A.n.F(a0*23,360),0.7,1).jq():n
a1.cgh(a3,f,q,h*0.5,e)
h=a0
i=0}}break}}for(x=a1.c,w=x.length,v=a1.d,u=0;u<x.length;x.length===w||(0,C.I)(x),++u){f=x[u]
h=A.h.D((v-f.e)/f.f,0,1)
s=f.a
$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=f.c.j((1-h)*0.9).gp(0)
r.y=K.a39
a3.P(s,f.d*(1-0.6*h)+1,r)}},
cgh(d,e,f,g,h){var x,w,v,u,t,s,r,q=$.U(),p=C.a([],y.v),o=new C.aK(q.r,A.ak,null,null,p)
for(q=e.a,x=e.b,w=f*0.45,v=0;v<10;++v){u=(v&1)===0?f:w
t=g+v*3.141592653589793/5-1.5707963267948966
s=q+Math.cos(t)*u
r=x+Math.sin(t)*u
if(v===0){s=new C.b_(s,r)
p.push(s)
r=o.f
if(r!=null)s.aj(r)
o.ac()}else{s=new C.aq(s,r)
p.push(s)
r=o.f
if(r!=null)s.aj(r)
o.ac()}}o.E(new C.bA())
$.U()
q=C.M()
q.r=h.j(0.4).gp(0)
q.y=A.lf
d.ae(o,q)
q=C.M()
q.r=h.gp(0)
d.ae(o,q)},
aE(d){return!0}}
B.aQN.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.bc6.prototype={
C(d){var x,w=this,v=null,u=w.c,t=F.aMj.h(0,u)
$.avD=t==null?"music":t
t=w.d
x=y.p
u=C.a([C.aI(v,v,v,v,A3.nv,v,v,v,new B.cGb(d),v,v,v,v,v,v),C.E(C.c(u,v,1,A.a2,v,v,v,C.l(v,v,t,v,v,v,v,v,v,v,v,14.5,v,v,A.u,v,v,!0,v,1.6,v,v,v,v,v,v),v,v,v),1)],x)
A.d.u(u,w.w)
u.push(C.aI(v,v,v,v,C.V(A.E1,t,v,v,v,22),v,v,v,new B.cGc(w,d),v,v,v,v,"How to play",v))
x=C.a([new C.C(D.bMr,C.A(u,A.l,v,A.e,A.i,0,v,v),v),C.E(w.f,1)],x)
x.push(C.q(v,w.r,A.f,v,v,new C.p(F.CR,v,new C.bE(new C.ax(A.c.j(0.08),1,A.r,-1),A.a1,A.a1,A.a1),v,v,v,A.m),v,v,v,v,A.Dk,v,v,1/0))
return C.c6(v,A.c7,C.bn(!0,C.w(x,A.l,v,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!0),v,!1,!1,v,v)}}
B.e7.prototype={
C(d){var x,w,v,u=this,t=null,s=C.o(999),r=u.d,q=r?u.r.j(0.22):A.c.j(0.06),p=r?u.r:A.c.j(0.12)
p=C.K(p,A.r,r?1.6:1)
x=y.p
w=C.a([],x)
v=u.f
if(v!=null)A.d.u(w,C.a([C.V(v,r?u.r:A.aR,t,t,t,16),A.dU],x))
w.push(C.c(u.c,t,t,t,t,t,t,C.l(t,t,r?A.c:A.ab,t,t,t,t,t,t,t,t,12,t,t,A.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
return new C.C(F.o7,C.aA(t,C.cY(t,C.A(w,A.l,t,A.e,A.P,0,t,t),t,t,A.b0,new C.p(q,t,p,s,t,t,A.m),A.eM,t,t,t,t,A.h1,t,t,t),A.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.cG7(u),t,t,t,t,t,t,!1,A.a4),t)}}
B.fm.prototype={
C(d){var x=null,w=C.a([],y.p),v=this.d
if(v!=null)w.push(new C.a4(54,x,C.c(v,x,x,x,x,x,x,C.l(x,x,A.c.j(0.45),x,x,x,x,x,x,x,x,10.5,x,x,A.u,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x),x))
w.push(C.E(C.cb(C.A(this.c,A.l,x,A.e,A.i,0,x,x),A.t,x,A.y,x,x,x,x,x,A.aJ),1))
return new C.C(A.cz,C.A(w,A.l,x,A.e,A.i,0,x,x),x)}}
B.bc7.prototype={
C(d){var x,w,v=this,u=null,t=C.c(v.c,u,u,u,u,u,u,C.l(u,u,A.c.j(0.7),u,u,u,u,u,u,u,u,11.5,u,u,A.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),s=v.w
s=C.acR(d).bjm(s,A.bz,s.j(0.2),s,3.5)
x=v.f
w=v.r
s=C.E(C.a_3(C.kU(u,u,u,u,w,x,u,v.e,A.h.D(v.d,x,w)),s),1)
return new C.a4(u,34,C.A(C.a([new C.a4(78,u,t,u),s,new C.a4(38,u,C.c(v.x,u,u,u,u,u,u,A.LW,A.dL,u,u),u)],y.p),A.l,u,A.e,A.i,0,u,u),u)}}
B.fQ.prototype={
C(d){var x=this,w=null,v=x.f,u=v.j(0.12)
return new C.C(F.o7,C.aE(!1,A.a3,!0,C.o(12),C.aN(!1,C.o(12),!0,new C.C(A5.aop,C.A(C.a([C.V(x.c,v,w,w,w,17),A.dU,C.c(x.d,w,w,w,w,w,w,C.l(w,w,v,w,w,w,w,w,w,w,w,12,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),A.l,w,A.e,A.P,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new B.cG6(x),w,w,w,w,w,w,w),A.f,u,0,w,w,w,w,w,A.ai),w)}}
B.GF.prototype={
C(d){var x,w=this,v=null,u=w.d,t=u?34:28,s=u?34:28,r=w.f,q=r?v:w.c
r=r?D.fKv:v
x=u?A.c:A.aS
x=C.K(x,A.r,u?2.5:1)
return C.aA(v,C.cY(v,v,v,v,A.b0,new C.p(q,v,x,v,u?C.a([new C.ac(0,A.G,w.c.j(0.6),A.J,10)],y.V):v,r,A.a6),A.hg,v,s,v,D.aob,v,v,v,t),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new B.cGd(w),v,v,v,v,v,v,!1,A.a4)}}
B.o3.prototype={
We(d,e){var x=C.dz()
x.sf5(C.cE(C.dx(0,0,0,d,0,0),new B.cG8(this,x,e)))
this.hl$.push(x.bp())},
mz(){var x=this,w=x.qr(new B.cGa(x))
w.h_(0)
x.hk$!==$&&C.aW()
x.hk$=w}}
B.ck8.prototype={
Mh(d){var x=this.c
x.qk(d&255)
x.qk(A.n.aJ(d,8)&255)},
xX(d,e,f,g,h,i){var x=this,w=x.c
w.K(0,D.cFp)
x.Mh(i)
w.qk(255)
w.qk(0)
w.qk(44)
x.Mh(d)
x.Mh(e)
x.Mh(f)
x.Mh(g)
w.qk(0)
w.qk(8)
x.caA(h)
w.qk(0)},
cSx(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=k.b
for(x=i,w=j,v=-1,u=-1,t=0;t<i;++t){s=t*j
for(r=0;r<j;++r){q=s+r
if(d[q]!==e[q]){if(r<w)w=r
if(r>v)v=r
if(t<x)x=t
if(t>u)u=t}}}if(v<0){k.xX(0,0,1,1,new Uint8Array(C.cd(D.czf)),f)
return}p=v-w+1
o=u-x+1
n=new Uint8Array(p*o)
for(t=0;t<o;++t){s=(x+t)*j+w
for(q=t*p,r=0;r<p;++r){m=s+r
l=e[m]
m=l===d[m]?255:l
n[q+r]=m}}k.xX(w,x,p,o,n,f)},
caA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j={},i=new Int32Array(5003)
A.ik.h6(i,0,5003,-1)
x=new Int32Array(5003)
j.a=9
j.b=j.c=0
w=new Uint8Array(255)
j.d=0
v=new B.cka(j,this,w)
u=new B.ck9(j,v)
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
A.ik.h6(i,0,5003,-1)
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
m.qk(s)
m.K(0,C.w9(w,0,j.d))}}}
B.fzb.prototype={}
B.bd_.prototype={
a5(d,e){var x=this
B.hXW(d,e,x.b,x.f,x.r,x.w,x.d,x.e,x.c)},
aE(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||d.e!==x.e||d.f!==x.f||!d.r.B(0,x.r)||d.w!==x.w}}
B.YC.prototype={
R(){return new B.avC(new C.au(new C.bd("NGMY",A.bc,A.aP),$.ay()),null,null)}}
B.avC.prototype={
gKY(){var x,w=this,v=w.d
if(v===$){x=C.br(null,C.dx(0,0,0,3200,0,0),null,1,null,w)
x.cU(0)
w.d!==$&&C.bF()
w.d=x
v=x}return v},
gui(){var x=D.EQ[this.w]
return x},
Y(){this.a4()
var x=this.gKY()
x.ds()
x.e1$.K(0,this.gcjs())},
cjt(){var x,w,v,u,t,s,r,q=this,p=q.gKY().x
p===$&&C.d()
x=q.e.a.a
w=Math.max(1,(x.length===0?A.mT:new C.mT(x)).gI(0))
if(q.Q&&p>=q.as)for(x=w-1,v=w<=1,u=0;u<w;++u){t=q.f
s=t==="type"
if(s)r=u/w/1.8
else r=v?0:u/x*0.45
if(q.as<r&&p>=r)if(s)E.dI(1500,"",35,0,0.18,"square")
else if(t==="glitch")E.dI(400+u*60,"",70,0,0.2,"square")
else{t=t==="neon"?"synth":"pluck"
B.mS(t,D.aDg[A.n.F(u,8)]+12,450,0.35)}}q.as=p},
t(){this.gKY().t()
var x=this.e
x.W$=$.ay()
x.V$=0
this.bAq()},
bva(d){var x
this.l(new B.crn(this,d))
x=this.gKY()
x.iO(0,0)
x.cU(0)},
a7n(){var x=0,w=C.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$a7n=C.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.at>=0){x=1
break}s.l(new B.cri(s))
u=4
o=s.e
n=A.a.i(o.a.a)
if(n.length===0)n="title"
m=C.ag("[^A-Za-z0-9_-]+",!0,!1,!1,!1)
r=C.aD(n,m,"_")
o=o.a.a
n=s.f
m=s.r
l=s.y
k=s.gui()
j=s.x
x=7
return C.b(B.hyg(D.a8t[s.z].b,l,k,j,20,1080,n,new B.crj(s),m,o),$async$a7n)
case 7:q=e
if(J.ab(q)===0){o=C.be("empty")
throw C.Y(o)}x=8
return C.b(B.aUS(q,r),$async$a7n)
case 8:p=e
if(s.c!=null)s.l(new B.crk(s,p))
u=2
x=6
break
case 4:u=3
h=t.pop()
if(s.c!=null)s.l(new B.crl(s))
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new B.crm(s))
case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$a7n,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.at(new C.fD(D.a8t[l.z].b,C.bv(C.o(22),new C.dW(C.ca(l.gKY(),new B.cr7(l),k),k),A.ap),k),k,k,k),i=A.c.j(0.06)
i=C.aP(k,A.M,!1,k,!0,A.t,k,C.aQ(),l.e,k,k,k,k,k,2,C.bB(k,new C.b6(4,C.o(14),A.a1),k,k,k,k,"",k,!0,k,k,k,k,k,k,i,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,A.G0,"Type your title",k,k,k,k,k,!0,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),A.y,!0,k,!0,k,!1,k,A.am,k,k,k,k,k,k,k,28,k,1,k,k,!1,"\u2022",k,new B.cr8(l),k,k,k,!1,k,k,!1,k,!0,k,A.ad,k,k,k,k,k,k,k,k,k,k,k,A.h8,!0,A.a8,k,A.an,k,k,k,k)
x=y.p
w=C.a([],x)
for(v=0;v<24;++v){u=D.dGf[v]
w.push(new B.e7(u.b,l.f===u.a,new B.cr9(l,u),k,A.bw,k))}t=C.a([],x)
for(v=0;v<8;++v){u=D.dg0[v]
t.push(new B.e7(u.b,l.r===u.a,new B.cra(l,u),k,A.c8,k))}s=C.a([],x)
for(r=0;r<20;++r){q=D.dLg[r]
s.push(new B.e7(q.a+" "+q.b,l.y===r,new B.crb(l,r),k,A.aH,k))}q=C.a([],x)
for(r=0;r<8;++r)q.push(new B.GF(D.EQ[r],l.w===r,new B.crc(l,r),!1,k))
p=C.a([],x)
for(r=0;r<3;++r)p.push(new B.e7(D.a8t[r].a,l.z===r,new B.crd(l,r),k,A.bw,k))
p.push(A.b6)
o=l.Q
n=o?"Sound on":"Sound off"
m=o?M.ol:R.u6
p.push(new B.e7(n,o,new B.cre(l),m,A.bw,k))
p.push(A.b6)
p.push(new B.fQ(A.oi,"Replay",new B.crf(l),A.c,k))
m=l.x
m=C.a([i,A.N,new B.fm(w,"MOVE",k),new B.fm(t,"LOOK",k),new B.fm(s,"SCENE",k),new B.fm(q,"COLOUR",k),new B.fm(p,"SHAPE",k),B.ji(A.bw,A.n.v(A.h.S(m)),"Size",96,28,new B.crg(l),m),A.at],x)
i=l.at
if(i>=0)m.push(new C.C(A.k_,C.w(C.a([C.bv(C.o(6),C.jL(A.bz,k,A.bw,8,k,i,k),A.ap),A.at,C.c("Making your animation\u2026 "+A.h.S(i*100)+"%",k,k,k,k,k,k,A.nG,k,k,k)],x),A.l,k,A.e,A.i,0,A.p),k))
else m.push(new C.a4(1/0,k,C.dg(A.on,k,D.hhO,l.gcXH(),C.bp(A.bw,k,k,k,A.v,k,A.kP,k,k,k,k,k)),k))
i=l.ax
if(i.length!==0)m.push(new C.C(A.hp,C.c(i,k,k,k,k,k,k,D.fMK,A.K,k,k),k))
return B.m5(A.bw,A.fi,"Type a word or a name. Pick how the letters move (24 ways), how they look (8 designs), and a moving background scene (20 designs). The title plays on a loop. Download saves the WHOLE animation as a sharp moving GIF to post or send.",new C.C(A.bE,j,k),"TITLE ANIMATOR",C.w(m,A.l,k,A.e,A.P,0,A.p))},
ga_(d){return this.x}}
B.aIO.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.adR.prototype={
bGv(d,e,f,a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=-999
for(x=h.y,w=x.length,v=g,u=v,t=999,s=999,r=0;q=x.length,r<q;x.length===w||(0,C.I)(x),++r)for(q=A.d.gad(x[r]);q.A();){p=q.gO(0)
o=J.a0(p)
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
for(n=0,r=0;r<x.length;x.length===q||(0,C.I)(x),++r){for(w=A.d.gad(x[r]),m=g,l=m,k=999,j=999;w.A();){p=w.gO(0)
o=J.a0(p)
if(o.h(p,0)<k)k=o.h(p,0)
if(o.h(p,0)>l)l=o.h(p,0)
if(o.h(p,1)<j)j=o.h(p,1)
if(o.h(p,1)>m)m=o.h(p,1)}i=Math.max(l-k,m-j)
if(i>n)n=i}h.ax!==$&&C.aW()
h.ax=n
x=h.bJP()
h.ay!==$&&C.aW()
h.ay=x},
bJP(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.y,w=x.length,v=0,u=0;u<x.length;x.length===w||(0,C.I)(x),++u){t=x[u]
for(s=0,r=0;r<t.length-1;r=q){q=r+1
p=(J.t(t[r],1)+J.t(t[q],1))/2*3.141592653589793/180
o=J.t(t[r],0)
n=Math.cos(p)
m=J.t(t[r],1)
l=J.t(t[q],0)
k=Math.cos(p)
s+=o*n*J.t(t[q],1)-l*k*m}v+=Math.abs(s)/2}return v*111.32*111.32},
He(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.z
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
for(l=m.y,x=l.length,w=0;w<l.length;l.length===x||(0,C.I)(l),++w){v=l[w]
for(u=v.length-1,t=!1,s=0;s<v.length;r=s+1,u=s,s=r){q=J.t(v[s],0)
p=J.t(v[s],1)
o=J.t(v[u],0)
n=J.t(v[u],1)
if(p>f!==n>f&&e<(o-q)*(f-p)/(n-p)+q)t=!t}if(t)return!0}return!1}}
B.adS.prototype={
cRH(d,e){var x,w,v,u,t,s,r,q
for(x=d;x>180;)x-=360
while(x<-180)x+=360
for(w=this.a,v=w.length,u=null,t=0;t<w.length;w.length===v||(0,C.I)(w),++t){s=w[t]
if(s.He(0,x,e)){if(u!=null){r=s.ax
r===$&&C.d()
q=u.ax
q===$&&C.d()
q=r<q
r=q}else r=!0
if(r)u=s}}return u}}
B.w8.prototype={}
B.R0.prototype={}
B.z3.prototype={}
B.R_.prototype={
fM(d,e,f){var x,w,v,u=this
if(!f)return
if((u.a+=e)<2.8)return
u.a=0
x=u.b
w=D.ch5[x.aw(7)]
x=x.hg()?0:12
v=A.n.F(u.c++,3)===0?"flute":"bell"
B.mS(v,w+x-12,2200,0.1)}}
B.Xx.prototype={
R(){var x=$.ay()
return new B.aHD(new C.cB(null,y.z),new C.au(A.aw,x),new B.R_(A.cX),D.dx5,A.aA,D.a8a,$,A.bG,0,C.a([],y.X),null,null)}}
B.aHD.prototype={
Y(){var x=this
x.a4()
x.mz()
x.a.toString
x.b1D()},
b1D(){var x=this
x.l(new B.eeA(x))
B.bda().bC(new B.eeB(x),y.P).eF(new B.eeC(x))},
t(){var x=this.e
x.W$=$.ay()
x.V$=0
this.bDr()},
cEv(d){var x,w,v,u,t,s,r,q,p,o
this.r=d
x=C.a([],y.y)
for(w=d.a,v=w.length,u=y.l,t=0;t<w.length;w.length===v||(0,C.I)(w),++t){s=w[t]
r=C.a([],u)
for(q=s.y,p=q.length,o=0;o<q.length;q.length===p||(0,C.I)(q),++o)r.push(new B.eeD(q[o]).$0())
x.push(r)}this.w=x},
gYD(){var x=this.fy
return x.B(0,A.aA)?100:Math.min(x.a,x.b)*0.43},
ay0(d,e,f){var x=this
x.at=d
x.ax=e
x.ay=A.h.D(f,1,16)
x.Q=x.as=0},
aEQ(d){var x
this.fx=d
x=d.ax
x===$&&C.d()
this.ay0(d.x,d.w,105/Math.max(x,3))
C.f2()
B.mS("bell",(A.d.c6(D.a7K,d.c)+1)*3+12,900,0.45)
E.dI(300,"",280,1.4,0.15,"tri")},
mS(d){var x,w,v,u,t,s,r,q=this
q.f.fM(0,d,q.db)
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
cjx(d){var x,w,v,u,t,s,r,q,p,o=this,n=o.r
if(n==null||o.fy.B(0,A.aA))return null
x=o.fy
w=o.gYD()
v=o.z
u=(d.a-x.a/2)/(w*v)
t=(x.b/2-d.b)/(o.gYD()*v)
s=u*u+t*t
if(s>1)return null
r=Math.sqrt(1-s)
q=o.x*3.141592653589793/180
p=Math.asin(A.h.D(r*Math.sin(q)+t*Math.cos(q),-1,1))
return n.cRH((o.y*3.141592653589793/180+Math.atan2(u,r*Math.cos(q)-t*Math.sin(q)))*180/3.141592653589793,p*180/3.141592653589793)},
cjw(d){var x=this,w=x.r
if(w==null||A.a.i(d).length===0){x.l(new B.eew(x))
return}x.l(new B.eex(x,w,A.a.i(d).toLowerCase()))},
bXp(){var x=null,w=this.c
w.toString
C.cf(x,x,!0,x,new B.eeu(),w,x,!0,!0,y.H)},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.fx,m=y.p,l=C.a([C.aI(o,o,o,o,D.c_J,o,o,o,p.gbXo(),o,o,o,o,"Earth facts",o),C.aI(o,o,o,o,D.pf,o,o,o,new B.eeW(p,d),o,o,o,o,"Share",o)],m),k=C.cg(new B.eeX(p,n)),j=A.c.j(0.06)
j=C.a([C.aP(o,A.M,!1,o,!0,A.t,o,C.aQ(),p.e,o,o,o,o,o,2,C.bB(o,new C.b6(4,C.o(14),A.a1),o,o,o,o,o,o,!0,o,o,o,o,o,o,j,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,A.G0,"Search a country",o,o,o,o,o,!0,o,o,o,!0,!0,!1,o,D.c8w,o,o,o,o,o,o,o,o,o,o,o,o),A.y,!0,o,!0,o,!1,o,A.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,p.gcjv(),o,o,o,!1,o,o,!1,o,!0,o,A.ad,o,o,o,o,o,o,o,o,o,o,o,A.jP,!0,A.a8,o,A.an,o,o,o,o)],m)
if(p.id.length!==0){x=C.a([],m)
for(w=p.id,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
x.push(new B.e7(t.a,!1,new B.eeY(p,t),A.mH,A.aH,o))}j.push(new C.C(A.hp,new C.a4(o,38,C.ci(x,o,o,o,o,o,A.aJ,!1),o),o))}j.push(A.aj)
x=C.a([new B.e7("Whole Earth",!1,new B.ef1(p),A.i6,A.aH,o)],m)
for(w=D.aMi.gdV(D.aMi),w=w.gad(w);w.A();){v=w.gO(w)
x.push(new B.e7(v.a,!1,new B.ef2(p,v),o,A.aH,o))}x.push(new B.e7("Random",!1,new B.ef3(p),A.oe,A.aH,o))
j.push(new B.fm(x,"GO TO",o))
x=p.z
j.push(B.ji(A.aH,A.h.a1(x,1)+"x","Zoom",16,0.8,new B.ef4(p),x))
x=p.dy
j.push(B.ji(A.bw,A.a.b1(A.n.v(A.h.bb(x)),2,"0")+":00","Time",24,0,new B.ef5(p),x))
x=p.fr
j.push(B.ji(A.bf,p.cDb(),"Season",365,0,new B.ef6(p),x))
x=p.ch
w=p.CW
v=p.cx
s=p.cy
r=p.db
q=r?A.lI:D.IQ
j.push(new B.fm(C.a([new B.e7("Spin",x,new B.ef7(p),A1.QQ,A.aH,o),new B.e7("Night",w,new B.ef8(p),A.vx,A.aH,o),new B.e7("Borders",v,new B.eeZ(p),D.bVM,A.aH,o),new B.e7("Names",s,new B.ef_(p),L.E2,A.aH,o),new B.e7("Music",r,new B.ef0(p),q,A.aH,o)],m),o,o))
return B.m5(A.aH,l,"A turning Earth with every country on it.\n\nDrag to spin it. Pinch with two fingers, or use the Zoom slider, to get closer. TAP any country to select it: the globe flies there, zooms in, and shows its capital, people, size and more.\n\nType a name in the search box to fly to any country. The buttons jump to a continent. Night shows which side of Earth is dark right now; move the Time slider to turn the day, and the Season slider to see the Sun move north and south through the year.\n\nTurn Music on for quiet space sounds.",k,"EARTH GLOBE",C.w(j,A.l,o,A.e,A.P,0,A.p))},
cDb(){var x,w,v
for(x=this.fr,w=0,v=0;v<12;++v)if(x>=D.aED[v])w=v
return A.i8[w]+" "+(A.h.bb(x-D.aED[w])+1)},
cju(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.ay
j===$&&C.d()
x=j>0?d.e/j:0
w=d.e
v=w/79e8*100
u=d.c
t=new H.pL(1,A.n.F((A.d.c6(D.a7K,u)+1)*47,360),0.55,1).jq()
s=new B.ees()
r=C.o(20)
q=C.K(t.j(0.6),A.r,1)
p=y.p
o=C.A(C.a([C.q(k,k,A.f,k,k,new C.p(t,k,k,k,k,k,A.a6),k,10,k,k,k,k,k,10),A.aa,C.E(C.c(d.a,k,1,A.a2,k,k,k,A.dv,k,k,k),1),C.aI(k,k,k,k,S.RJ,k,k,k,new B.eer(this),k,k,k,k,k,A.cp)],p),A.l,k,A.e,A.i,0,k,k)
n=d.d
u=C.c(u+(n.length!==0?" \xb7 "+n:""),k,k,k,k,k,k,W.hK,k,k,k)
n=D.dPp.h(0,d.b)
n=s.$2("CAPITAL",n==null?"\u2014":n)
m=w>0
w=C.A(C.a([n,A.aa,s.$2("PEOPLE",m?B.fVE(w):"\u2014")],p),A.l,k,A.e,A.i,0,k,k)
j=s.$2("SIZE",B.Ic(j)+" km\xb2")
if(m)n=(x<10?A.h.a1(x,1):B.Ic(x))+" per km\xb2"
else n="\u2014"
n=C.A(C.a([j,A.aa,s.$2("CROWDING",n)],p),A.l,k,A.e,A.i,0,k,k)
j=s.$2("WORLD SHARE",(v<0.1?A.h.a1(v,3):A.h.a1(v,1))+"% of people")
m=d.f
l=d.r
return C.q(k,C.w(C.a([o,u,A.N,w,A.N,n,A.N,C.A(C.a([j,A.aa,s.$2("ECONOMY",m>0?"$"+B.fVE(m*1e6)+" \xb7 "+l:l)],p),A.l,k,A.e,A.i,0,k,k)],p),A.B,k,A.e,A.P,0,A.p),A.f,k,k,new C.p(D.a_p,k,q,r,k,k,A.m),k,k,k,k,D.aoH,k,k,k)}}
B.bl2.prototype={
a5(d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this,d1=null,d2=d7.a,d3=d7.b,d4=$.U(),d5=C.M()
d5.r=D.CL.gp(0)
d6.aF(new C.a5(0,0,0+d2,0+d3),d5)
x=new C.e8()
x.cW(4)
for(w=0;w<90;++w){d5=x.ai()
v=x.ai()
u=x.ai()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.25+x.ai()*0.5).gp(0)
d6.P(new C.m(d5*d2,v*d3),u*1.2+0.3,t)}d2/=2
d3/=2
s=new C.m(d2,d3)
r=d0.f
d5=C.M()
v=y.O
d5.san(new C.bX(A.z,0.5,A.w,d1,0,C.a([A.L,A.aH.j(0.35),A.L],v),D.de2,d1).aB(0,C.c0(s,r*1.1)))
d6.P(s,r*1.05,d5)
q=C.c0(s,r)
d5=C.M()
d5.san(D.eT3.aB(0,q))
d6.P(s,r,d5)
d5=d6.c
J.bs(d5.save())
u=y.v
d4=new C.aK(d4.r,A.ak,d1,d1,C.a([],u))
d4.E(new C.jQ(q))
d6.nc(0,d4)
p=d0.d*3.141592653589793/180
o=d0.e*3.141592653589793/180
n=Math.sin(p)
m=Math.cos(p)
l=Math.sin(o)
k=Math.cos(o)
j=C.M()
j.b=A.af
p=j.c=0.7
j.r=A.c.j(0.1).gp(0)
i=new B.dtC(o,n,m,s,r)
for(h=-60;h<=60;h+=30){for(d4=h*3.141592653589793/180,g=d1,f=-180;f<=180;f+=4){e=i.$2(d4,f*3.141592653589793/180)
if(e==null){if(g!=null)d6.ae(g,j)
g=d1}else{t=e.a
d=e.b
if(g==null){a0=$.U()
a1=C.a([],u)
g=new C.aK(a0.r,A.ak,d1,d1,a1)
a1.push(new C.b_(t,d))
g.ac()}else{t=new C.aq(t,d)
g.r.push(t)
d=g.f
if(d!=null)t.aj(d)
g.ac()}}}if(g!=null)d6.ae(g,j)}for(f=-180;f<180;f+=30){for(d4=f*3.141592653589793/180,g=d1,h=-88;h<=88;h+=4){e=i.$2(h*3.141592653589793/180,d4)
if(e==null){if(g!=null)d6.ae(g,j)
g=d1}else{t=e.a
d=e.b
if(g==null){a0=$.U()
a1=C.a([],u)
g=new C.aK(a0.r,A.ak,d1,d1,a1)
a1.push(new C.b_(t,d))
g.ac()}else{t=new C.aq(t,d)
g.r.push(t)
d=g.f
if(d!=null)t.aj(d)
g.ac()}}}if(g!=null)d6.ae(g,j)}a2=d0.b
if(a2!=null&&d0.c.length===a2.a.length){a3=C.a([],y.E)
for(d4=a2.a,t=d0.c,d=!d0.y,a0=d0.w,a4=0;a4<d4.length;++a4){a5=d4[a4]
a6=a5===a0
a7=A.n.F((A.d.c6(D.a7K,a5.c)+1)*47,360)
$.U()
a8=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a1=a6?0.35:0.5
a8.r=new H.pL(1,a7,a1,a6?1:0.62).jq().gp(0)
a9=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a9.b=A.af
a9.c=a6?2.2:p
a9.e=A.dR
a9.r=(a6?A.c:A.v.j(0.55)).gp(0)
for(a1=t[a4],b0=a1.length,b1=0;b1<a1.length;a1.length===b0||(0,C.I)(a1),++b1){b2=a1[b1]
b3=b2.length/4|0
b4=$.U()
b5=C.a([],u)
b6=new C.aK(b4.r,A.ak,d1,d1,b5)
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
if(w===0){b4=new C.b_(b4,c6)
b5.push(b4)
c6=b6.f
if(c6!=null)b4.aj(c6)
b6.ac()}else{b4=new C.aq(b4,c6)
b5.push(b4)
c6=b6.f
if(c6!=null)b4.aj(c6)
b6.ac()}}if(!b7)continue
b4=new C.bA()
b5.push(b4)
b5=b6.f
if(b5!=null)b4.aj(b5)
b6.ac()
d6.ae(b6,a8)
if(!d||a6)d6.ae(b6,a9)
if(a6)a3.push(b6)}}for(u=a3.length,b1=0;b1<a3.length;a3.length===u||(0,C.I)(a3),++b1){g=a3[b1]
$.U()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.b=A.af
t.c=5
t.r=A.c.j(0.25).gp(0)
t.y=A.vs
d6.ae(g,t)}if(d0.z)for(u=d4.length,t=d0.r,d=!(t<1.8),t=14/t,b1=0;b1<d4.length;d4.length===u||(0,C.I)(d4),++b1){a5=d4[b1]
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
c7=B.imo(a5.a,a1,b0)
b0=c7.b
a1=b0.c
b0=b0.a.c
b0=b0.gb5(b0)
c7.a5(d6,new C.m(e.a-a1/2,e.b-b0/2))}}if(d0.x){c8=-23.44*Math.cos(6.283185307179586*(d0.as+10)/365)*3.141592653589793/180
b8=Math.sin(c8)
b9=Math.cos(c8)
d4=-(d0.Q-12)*15*3.141592653589793/180-o
c9=Math.sin(d4)
c2=Math.cos(d4)
d4=A.h.D(n*b8+m*b9*c2,-1,1)
$.U()
u=C.M()
u.san(new C.bX(A.z,0.5,A.w,d1,0,C.a([A.L,A.L,D.bkT.j(0.78)],v),D.dxz,d1).aB(0,C.c0(new C.m(d2+b9*c9*r,d3-(m*b8-n*b9*c2)*r),r*(1.15+0.5*(1-d4)*0.5))))
d6.P(s,r,u)}$.U()
d2=C.M()
d2.san(new C.bX(A.z,0.5,A.w,d1,0,C.a([A.L,A.v.j(0.4)],v),D.dMR,d1).aB(0,q))
d6.P(s,r,d2)
d5.restore()
d5=C.M()
d5.b=A.af
d5.c=1.4
d5.r=A.ho.j(0.5).gp(0)
d6.P(s,r,d5)},
aE(d){return!0}}
B.aQa.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.aQb.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a2(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDq()}}
B.bA5.prototype={}
B.YF.prototype={
R(){return new B.bqB()}}
B.bqB.prototype={
gaYc(){var x=this.d
if(x===$)x=this.d=A.cX.aw(16)
return x},
Y(){this.a4()
B.bda().fs(new B.f1Z(),new B.f2_(),y.P)},
C(d){var x=null,w=C.eS(x,x,x,!0,!0,D.CL,x,1,!0,x,0,!1,x,!1,x,x,C.aI(x,x,x,x,D.av7,x,x,x,new B.f1W(d),x,x,x,x,x,x),x,!0,x,x,x,x,x,D.hld,x,x,x,1,x,!0),v=C.o(18),u=A.aH.j(0.1),t=C.K(A.aH.j(0.35),A.r,1),s=y.p
return C.c6(w,D.CL,C.ci(C.a([C.q(x,C.A(C.a([D.bZl,A.ar,C.E(C.c(D.diT[this.gaYc()],x,x,x,x,x,x,D.h1a,x,x,x),1),C.aI(x,x,x,x,D.c9A,x,x,x,new B.f1X(this),x,x,x,x,"Another fact",x)],s),A.l,x,A.e,A.i,0,x,x),A.f,x,x,new C.p(u,x,t,v,x,x,A.m),x,x,x,x,A.bE,x,x,x),A.az,C.cg(new B.f1Y())],s),x,x,A.a2C,x,x,A.ah,!1),x,!1,!1,x,x)}}
B.Yp.prototype={
R(){return B.imR()}}
B.bqo.prototype={
cuG(d){var x=d.c,w=B.imT(x),v=d.e,u=v<=0?0:6.283185307179586*(this.f/v)+x*1.7
return new C.m(Math.cos(u)*w,Math.sin(u)*w)},
Y(){this.a4()
this.mz()},
mS(d){var x,w,v,u=this
u.e.fM(0,d,u.ay)
u.f=u.f+d*u.r
x=u.Q
if(x!=null){w=u.cuG(x)
v=new C.m(-w.a,-w.b).aL(0,u.w)
w=C.l3(u.x,v,1-Math.exp(-d*5))
w.toString
u.x=w}},
gcjy(){var x=this.ch
return new C.m(x.a/2,x.b/2).a6(0,this.x)},
cjC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=d.a,w=d.b,v=null,u=30,t=0;t<10;++t){s=D.EN[t]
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
b5v(d){this.l(new B.eVl(this,d))
C.f2()
B.mS("bell",D.dN4[A.n.F(A.d.c6(D.EN,d),10)]+12,1000,0.5)},
C(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.z,l=y.p,k=C.a([C.aI(n,n,n,n,D.pf,n,n,n,new B.eVw(o,d),n,n,n,n,"Share",n)],l),j=C.cg(new B.eVx(o,m)),i=C.a([new B.e7("All",!1,new B.eVy(o),A.a5D,A.aQ,n)],l)
for(x=0;x<10;++x){w=D.EN[x]
i.push(new B.e7(w.a,o.z===w,new B.eVz(o,w),n,C.b1(w.z),n))}v=Math.log(o.r+1)
u=Math.log(3651)
t=o.r
t=t<10?A.h.a1(t,0)+" d/s":""+A.h.S(t)+" d/s"
u=B.ji(A.aQ,t,"Time",1,0,new B.eVA(o),v/u)
v=o.w
v=B.ji(A.aQ,A.h.a1(v,1)+"x","Zoom",9,0.5,new B.eVB(o),v)
t=o.as
s=o.at
r=o.ax
q=o.ay
p=q?A.lI:D.IQ
return B.m5(A.aQ,k,"The Sun and its worlds, each going round at its own real speed. The distances are squeezed so everything fits.\n\nTap a planet, or use the buttons, to fly to it and read about it: how big it is, how long its day and year are, how strong its gravity is, how hot it is, and what you would weigh there.\n\nThe Time slider makes the planets move faster: at high speed you can watch a whole year of Earth go by in seconds, and see how much slower Neptune is. Pinch to zoom and drag to look around.",j,"SOLAR SYSTEM",C.w(C.a([new B.fm(i,"GO TO",n),u,v,new B.fm(C.a([new B.e7("Orbits",t,new B.eVC(o),n,A.aQ,n),new B.e7("Names",s,new B.eVD(o),n,A.aQ,n),new B.e7("Asteroids",r,new B.eVE(o),n,A.aQ,n),new B.e7("Music",q,new B.eVF(o),p,A.aQ,n)],l),n,n)],l),A.l,n,A.e,A.P,0,A.p))},
cjz(d){var x,w,v,u,t,s=null,r=C.b1(d.z),q=d.c,p=q*8.317,o=new B.eVj(),n=C.o(20),m=C.K(r.j(0.6),A.r,1),l=C.q(s,s,A.f,s,s,new C.p(r,s,s,s,s,s,A.a6),s,12,s,s,s,s,s,12),k=d.b,j=k==="star"
if(j)k="Star"
else k=k==="dwarf"?"Dwarf planet":"Planet"
x=y.p
k=C.A(C.a([l,A.aa,C.E(C.c(d.a+"  \xb7  "+k,s,s,s,s,s,s,A.js,s,s,s),1),C.aI(s,s,s,s,S.RJ,s,s,s,new B.eVi(this),s,s,s,s,s,A.cp)],x),A.l,s,A.e,A.i,0,s,s)
l=C.c(d.y,s,s,s,s,s,s,A0.G1,s,s,s)
w=o.$2("WIDTH",B.Ic(d.d*2)+" km")
v=q===0
q=C.A(C.a([w,A.aa,o.$2("FROM THE SUN",v?"\u2014":C.v(q)+" AU ("+B.Ic(q*149.6)+" million km)")],x),A.l,s,A.e,A.i,0,s,s)
w=d.e
w=o.$2("ONE YEAR",w===0?"\u2014":new B.eVk().$1(w))
u=d.f
w=C.A(C.a([w,A.aa,o.$2("ONE DAY",u>=48?A.h.a1(u/24,0)+" Earth days":A.h.a1(u,1)+" hours")],x),A.l,s,A.e,A.i,0,s,s)
u=d.r
t=u>50?0:1
t=C.A(C.a([o.$2("GRAVITY",C.v(u)+" m/s\xb2 \xb7 a 50 kg person weighs "+A.h.a1(50*u/9.81,t)+" kg"),A.aa,o.$2("TEMPERATURE",""+A.n.S(d.x)+"\xb0C")],x),A.l,s,A.e,A.i,0,s,s)
u=o.$2("MOONS",j?"\u2014":""+d.w)
if(v)j="\u2014"
else j=p<90?A.h.a1(p,1)+" minutes":A.h.a1(p/60,1)+" hours"
return C.q(s,C.w(C.a([k,A.at,l,A.N,q,A.N,w,A.N,t,A.N,C.A(C.a([u,A.aa,o.$2("SUNLIGHT TAKES",j)],x),A.l,s,A.e,A.i,0,s,s)],x),A.B,s,A.e,A.P,0,A.p),A.f,s,s,new C.p(D.a_p,s,m,n,s,s,A.m),s,s,s,s,D.aoH,s,s,s)}}
B.by7.prototype={
a5(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=a7.a,a5=a7.b
$.U()
x=C.M()
x.r=D.CL.gp(0)
a6.aF(new C.a5(0,0,0+a4,0+a5),x)
w=new C.e8()
w.cW(8)
for(v=0;v<110;++v){x=w.ai()
u=w.ai()
t=w.ai()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.2+w.ai()*0.5).gp(0)
a6.P(new C.m(x*a4,u*a5),t*1.2+0.3,s)}a4=this.b
r=a4.gcjy()
q=a4.w
if(a4.as)for(a5=A.d.gad(D.EN),x=new C.eu(a5,new B.fn7());x.A();){u=a5.gO(0).c
u=u===0?0:30+150*Math.sqrt(u/30.1)
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.b=A.af
t.c=1
t.r=A.c.j(0.12).gp(0)
a6.P(r,u*q,t)}if(a4.ax)for(a5=a4.CW,x=r.a,u=r.b,t=a4.cx,v=0;v<a5.length;++v){s=a5[v]
p=a4.f
o=t[v]
n=s+p*0.0016/o
m=(o===0?0:30+150*Math.sqrt(o/30.1))*q
s=Math.cos(n)
p=Math.sin(n)
o=new C.ar(A.V,A.S,A.X,A.Y,A.W)
o.r=A.c.j(0.5).gp(0)
a6.P(new C.m(x+s*m,u+p*m),0.9,o)}l=B.imS(A.d.gH(D.EN))*Math.sqrt(q)*1.4
a5=l*3.2
x=C.M()
u=y.O
x.san(new C.bX(A.z,0.5,A.w,a3,0,C.a([A.aQ.j(0.5),A.L],u),a3,a3).aB(0,C.c0(r,a5)))
a6.P(r,a5,x)
x=C.M()
x.san(D.eSY.aB(0,C.c0(r,l)))
a6.P(r,l,x)
if(a4.at){k=B.hMF("Sun",10.5,A.ab)
k.a5(a6,r.a6(0,new C.m(-k.b.c/2,l+4)))}for(a5=A.d.gad(D.EN),x=new C.eu(a5,new B.fn8()),t=q>1.6,s=r.a,p=r.b,o=a6.c;x.A();){j=a5.gO(0)
i=j.c
m=i===0?0:30+150*Math.sqrt(i/30.1)
h=j.e
n=h<=0?0:6.283185307179586*(a4.f/h)+i*1.7
i=s+Math.cos(n)*m*q
h=p+Math.sin(n)*m*q
g=new C.m(i,h)
m=(1.5+1.6*Math.log(j.d/1000+1))*Math.sqrt(q)
f=C.b1(j.z)
e=j.a
if(e==="Saturn"){J.bs(o.save())
o.translate(i,h)
o.rotate(-22.91831180523293,0,0)
d=C.c1(A.J,m*1.3,m*4.2)
a0=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a0.b=A.af
a0.c=m*0.45
a0.r=A.bO.j(0.55).gp(0)
a6.c5(d,a0)
o.restore()}d=new C.ar(A.V,A.S,A.X,A.Y,A.W)
d.r=f.j(0.3).gp(0)
d.y=A.vs
a6.P(g,m+3,d)
d=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a0=C.ap(f,A.v,0.55)
a0.toString
d.san(new C.bX(O.C8,0.5,A.w,a3,0,C.a([A.c,f,a0],u),T.TA,a3).aB(0,C.c0(g,m)))
a6.P(g,m,d)
if(j===a4.z){j=new C.ar(A.V,A.S,A.X,A.Y,A.W)
j.b=A.af
j.c=2
j.r=A.c.gp(0)
a6.P(g,m+7,j)}if(t&&e==="Earth"){n=a4.f/27.3*2*3.141592653589793
a1=m+11*Math.sqrt(q)
j=Math.cos(n)
d=Math.sin(n)
a0=Math.sqrt(q)
a2=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a2.r=A.c.gp(0)
a6.P(new C.m(i+j*a1,h+d*a1),1.8*a0,a2)}if(t&&e==="Jupiter")for(v=0;v<4;++v){n=a4.f/D.dpk[v]*2*3.141592653589793
a1=m+(6+v*4)*Math.sqrt(q)
j=Math.cos(n)
d=Math.sin(n)
a0=Math.sqrt(q)
a2=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a2.r=A.ab.gp(0)
a6.P(new C.m(i+j*a1,h+d*a1),1.4*a0,a2)}if(a4.at){k=B.hMF(e,10.5,A.ab)
k.a5(a6,new C.m(i+-k.b.c/2,h+(m+4)))}}},
aE(d){return!0}}
B.Xy.prototype={
R(){var x=y.i
return new B.aHE(new B.R_(A.cX),C.c4(5,0,!1,x),C.c4(5,0,!1,x),C.c4(5,null,!1,y.B),A.J,A.J,C.a([],y.g),$,A.bG,0,C.a([],y.X),null,null)}}
B.aHE.prototype={
cHT(){var x,w,v,u,t=this
t.x=!0
t.y=0
for(x=t.z,w=t.Q,v=t.as,u=0;u<5;++u){x[u]=0
w[u]=0
v[u]=null}},
cjB(){var x,w,v,u,t=this,s="An oval orbit: it goes round Earth again and again."
t.cx=D.eFz
t.cy=new C.m(t.ay,0)
x=t.db
A.d.a7(x)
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
t.l(new B.efc())},
Y(){this.a4()
this.mz()},
mS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.e.fM(0,d,j.d!=="drop")
if(j.d==="drop"&&j.x){x=d*j.w
j.y+=x
for(w=j.z,v=x/12,u=j.Q,t=j.as,s=0;s<5;++s){if(t[s]!=null)continue
r=D.AR[s]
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
break}}}if(A.d.cE(t,new B.efF()))j.x=!1}if(j.d==="cannon"&&j.CW){x=d*900/30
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
j.cy=new C.m(l,t)
l=q+l*x
t=u+t*x
j.cx=new C.m(l,t)
k=Math.sqrt(l*l+t*t)
t=j.cy
l=j.cx
u=-398600/(k*k*k)
q=l.a
l=l.b
j.cy=new C.m(t.a+q*u*w,t.b+l*u*w)
j.dy+=x
if(Math.sqrt(q*q+l*l)<6371){j.CW=!1
E.dI(70,"",350,0,0.7,"noise")
break}}w=j.db
if(w.length===0||A.d.gal(w).aI(0,j.cx).gcD()>120)w.push(j.cx)
if(w.length>700)A.d.cO(w,0)
if(j.cx.gcD()>6e5)j.CW=!1}},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
if(o==="drop")o=q.bVq()
else o=o==="weight"?q.cPK():q.bNg()
x=y.p
w=C.a([],x)
for(v=0;v<3;++v){u=D.dJw[v]
w.push(new B.e7(u.b,q.d===u.a,new B.efr(q,u),u.c,A.cY,p))}w=C.a([new B.fm(w,p,p)],x)
if(q.d==="drop"){t=q.f
s=q.r
r=s?"Air on":"Air off"
s=C.a([new B.e7("Hammer",!t,new B.efs(q),A_.E0,A.cY,p),new B.e7("Feather",t,new B.eft(q),L.DS,A.cY,p),new B.e7(r,s,new B.efx(q),A.IB,A.aH,p)],x)
r=q.w
A.d.u(w,C.a([new B.fm(s,p,p),B.ji(A.cY,""+A.h.S(r*100)+"%","Slow motion",1,0.05,new B.efy(q),r),new B.fm(C.a([new B.fQ(A.qa,"Drop!",new B.efz(q),A.bf,p)],x),p,p)],x))}if(q.d==="weight"){t=q.at
t=B.ji(A.cY,""+A.h.S(t)+" kg","Your weight",120,20,new B.efA(q),t)
s=q.ax
A.d.u(w,C.a([t,B.ji(A.cY,""+A.h.S(s*100)+" cm","Your jump",1.2,0.1,new B.efB(q),s)],x))}if(q.d==="cannon"){t=q.ay
t=B.ji(A.cY,A.h.a1(t,1)+" km/s","Speed",13,0,new B.efC(q),t)
s=q.ch
A.d.u(w,C.a([t,B.ji(A.cY,A.h.a1(s,1)+"x out","View",8,0.5,new B.efD(q),s),new B.fm(C.a([new B.fQ(A.om,"Fire!",q.gcjA(),A.bf,p),new B.fQ(A.qa,"Falls",new B.efE(q),A.c,p),new B.fQ(A.q7,"Orbit 7.7",new B.efu(q),A.c,p),new B.fQ(D.bYK,"Oval 9",new B.efv(q),A.c,p),new B.fQ(A.E6,"Escape",new B.efw(q),A.c,p)],x),p,p)],x))}return B.m5(A.cY,A.fi,"Gravity is the pull that every thing with mass has on every other thing. The more mass, the stronger the pull.\n\nDROP: let a hammer or a feather fall on the Moon, Mars, Earth, Jupiter and the Sun at the same time. With air switched off they land together on every world (as the Apollo astronauts showed), but a world with stronger gravity makes them land sooner. Switch air on and the feather floats.\n\nWEIGHT: see what you would weigh on each world, and how high you could jump.\n\nNEWTON'S CANNON: fire a ball sideways from a very tall mountain. Too slow and it falls back. At about 7.9 km/s it keeps missing the ground and goes into orbit. At 11.2 km/s it escapes Earth completely. This is how satellites and the Moon stay up.",o,"GRAVITY LAB",C.w(w,A.l,p,A.e,A.P,0,A.p))},
bVq(){return new C.C(D.bH5,C.cg(new B.efb(this)),null)},
cPK(){var x,w,v,u=null,t=[D.fle,D.fn9,D.fnh,D.fnL,D.fnf,D.fnT,D.fm2,D.foh,D.fmN],s=y.p,r=C.a([D.h8o,A.T],s)
for(x=0;x<9;++x){w=t[x]
v=C.b1(w.c)
r.push(new C.C(A.cz,new C.c_(A.aJ,A.e,A.i,A.l,u,A.p,u,0,C.a([new C.a4(62,u,C.c(w.a,u,u,u,u,u,u,new C.H(!0,v,u,u,u,u,12.5,A.u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u),u),new C.bu(1,A.b9,new C.Cv(new B.efd(this,w),u),u)],s),u),u))}r.push(A.at)
r.push(D.haR)
return C.ci(r,u,u,A.hr,u,u,A.ah,!1)},
bNg(){return C.cg(new B.ef9(this))}}
B.bg6.prototype={
a5(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.a,i=e.b,h=$.U(),g=C.M()
g.r=D.CL.gp(0)
d.aF(new C.a5(0,0,0+j,0+i),g)
x=new C.e8()
x.cW(2)
for(w=0;w<80;++w){g=x.ai()
v=x.ai()
u=x.ai()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.2+x.ai()*0.5).gp(0)
d.P(new C.m(g*j,v*i),u*1.1+0.3,t)}j=l.c
s=6371*j
i=l.b
g=C.M()
g.san(new C.bX(A.z,0.5,A.w,k,0,C.a([A.L,A.aH.j(0.35),A.L],y.O),D.dyE,k).aB(0,C.c0(i,s*1.1)))
d.P(i,s*1.06,g)
g=C.M()
g.san(D.eSU.aB(0,C.c0(i,s)))
d.P(i,s,g)
r=i.a6(0,new C.m(0,-s))
h=h.r
g=y.v
q=new C.aK(h,A.ak,k,k,C.a([],g))
v=r.a
u=r.b
t=u+3
q.E(new C.b_(v-16,t))
q.E(new C.aq(v,u-400*j-4))
q.E(new C.aq(v+16,t))
q.E(new C.bA())
t=C.M()
t.r=A.ao.gp(0)
d.ae(q,t)
t=r.a6(0,new C.m(0,-400*j-6))
v=C.M()
v.r=A.c.gp(0)
d.P(t,4,v)
v=l.e
if(v.length>1){g=C.a([],g)
p=new C.aK(h,A.ak,k,k,g)
h=i.a
u=i.b
p.E(new C.b_(h+A.d.gH(v).a*j,u+A.d.gH(v).b*j))
for(v=C.cD(v,1,k,C.T(v).c),t=v.$ti,v=new C.bQ(v,v.gI(0),t.k("bQ<aj.E>")),t=t.k("aj.E");v.A();){o=v.d
if(o==null)o=t.a(o)
o=new C.aq(h+o.a*j,u+o.b*j)
g.push(o)
n=p.f
if(n!=null)o.aj(n)
p.ac()}$.U()
h=C.M()
h.b=A.af
h.c=2.4
h.d=A.bI
h.r=A.cY.j(0.9).gp(0)
d.ae(p,h)}if(l.f){h=l.d
m=i.a6(0,new C.m(h.a*j,h.b*j))
j=C.M()
j.r=A.cY.j(0.4).gp(0)
j.y=P.p4
d.P(m,7,j)
j=C.M()
j.r=A.c.gp(0)
d.P(m,4,j)}},
aE(d){return!0}}
B.Yi.prototype={
R(){return new B.bql(new C.cB(null,y.z),$,A.bG,0,C.a([],y.X),null,null)}}
B.bql.prototype={
Y(){this.a4()
this.mz()},
mS(d){},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=D.TP[m.e],j=D.TP[m.f],i=k.b>=j.b,h=i?k:j,g=i?j:k
i=h.b
x=g.b
w=i/x
v=y.p
u=C.a([C.aI(l,l,l,l,D.pf,l,l,l,new B.eNM(m,d),l,l,l,l,"Share",l)],v)
t=C.E(C.b5(l,l,l,new B.bxF(g,h,w,l),A.hj),1)
s=h.a
r=w<10?A.h.a1(w,1):B.Ic(w)
q=g.a
r=C.c(s+" is "+r+" times wider than "+q,l,l,l,l,l,l,A.hl,A.K,l,l)
p=B.Ic(w*w*w)
o=A.a.c2(q,"s")?"":"s"
i=C.w(C.a([t,C.q(l,C.w(C.a([r,A.at,C.c("About "+p+" "+q+o+" would fit inside "+s+".",l,l,l,l,l,l,Q.t_,A.K,l,l),A.bs,C.c(q+": "+B.Ic(x*2)+" km wide. "+s+": "+B.Ic(i*2)+" km wide.",l,l,l,l,l,l,Q.yj,A.K,l,l)],v),A.l,l,A.e,A.i,0,A.p),A.f,l,l,l,l,l,l,l,A.aph,l,l,1/0)],v),A.l,l,A.e,A.i,0,A.p)
s=C.a([],v)
for(n=0;n<10;++n){x=D.TP[n]
s.push(new B.e7(x.a,m.e===n,new B.eNN(m,n),l,C.b1(x.c),l))}x=C.a([],v)
for(n=0;n<10;++n){t=D.TP[n]
x.push(new B.e7(t.a,m.f===n,new B.eNO(m,n),l,C.b1(t.c),l))}return B.m5(A.c8,u,"Pick two things in space and see them side by side at their true relative size. The text tells you how many times wider one is, and how many of the smaller one would fit inside the bigger.\n\nTry Earth and the Sun, then the Sun and Betelgeuse, to feel how big space really is.",new C.dW(i,m.d),"SIZE COMPARE",C.w(C.a([new B.fm(s,"FIRST",l),new B.fm(x,"SECOND",l)],v),A.l,l,A.e,A.P,0,A.p))}}
B.bxF.prototype={
a5(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=e.b
$.U()
x=C.M()
x.r=D.bs8.gp(0)
d.aF(new C.a5(0,0,0+k,0+j),x)
w=new C.e8()
w.cW(6)
for(v=0;v<70;++v){x=w.ai()
u=w.ai()
t=w.ai()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.2+w.ai()*0.4).gp(0)
d.P(new C.m(x*k,u*j),t+0.3,s)}r=Math.min(k/2-16,j/2-10)*0.98
q=Math.max(r/this.d,0.8)
k*=0.5
j*=0.5
p=new C.m(k,j)
x=new B.flf(d)
u=this.c
x.$3(p,r,C.b1(u.c))
t=r-q
o=new C.m(k-r+q+6+t*0.1,j+r-q-6-t*0.05)
t=this.b
x.$3(o,q,C.b1(t.c))
x=C.M()
x.b=A.af
x.c=1.4
x.r=A.ab.gp(0)
d.P(o,q+3,x)
n=C.h2(l,A.cK,l,l,l,C.cX(l,l,l,l,l,l,l,l,l,D.fTt,t.a),A.a8,A.ca,l,A.e6,A.cb)
n.eO()
t=n.b
x=t.c
k=-q
t=t.a.c
if(k-t.gb5(t)-6<4)k=q+6
else{j=n.b.a.c
j=k-j.gb5(j)-6
k=j}n.a5(d,o.a6(0,new C.m(-x/2,k)))
m=C.h2(l,A.cK,l,l,l,C.cX(l,l,l,l,l,l,l,l,l,D.fX2,u.a),A.a8,A.ca,l,A.e6,A.cb)
m.eO()
u=m.b
k=u.c
u=u.a.c
m.a5(d,p.a6(0,new C.m(-k/2,-u.gb5(u)/2)))},
aE(d){return!0}}
B.aQc.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.bDr.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a2(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDs()}}
B.aQJ.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.bDE.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a2(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDZ()}}
B.aQM.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.bDG.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a2(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bE1()}}
B.Rz.prototype={}
B.WA.prototype={
R(){return B.imP()}}
B.boW.prototype={
Y(){this.a4()
this.mz()},
mS(d){var x,w,v,u,t,s=this
s.f+=d
s.e.fM(0,d,s.y)
for(x=s.z,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v){u=x[v]
u.a=u.a+d*u.c/Math.pow(u.b,1.5)
t=u.b
t-=d*(0.5+1.6/t)*0.6
u.b=t
if(t<=1){u.e=0;++s.as
E.dI(70,"",500,0.3,0.5,"sine")}}A.d.bt(x,new B.dWw())},
b5w(d){var x,w,v,u=this.Q
if(u.B(0,A.aA))return
x=this.gbeQ()
w=d.aI(0,new C.m(u.a/2,u.b*0.42))
v=A.h.D(w.gcD()/x,1.5,12)
u=Math.atan2(w.b,w.a)
this.z.push(new B.Rz(u,v,1.2,new C.rZ(1,30+A.cX.ai()*40,0.9,0.7).jq()))
B.mS("bell",60+A.h.S(12-v)*2,400,0.35)},
gbeQ(){var x=this.Q
return Math.min(x.a,x.b)*0.07},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.z,m=Math.sqrt(1-1/A.h.D(n.length===0?3:new C.O(n,new B.dWk(),C.T(n).k("O<1,F>")).eL(0,A.pK),1.0001,99))
n=y.p
x=C.a([C.aI(o,o,o,o,D.pf,o,o,o,new B.dWl(p,d),o,o,o,o,"Share",o)],n)
w=C.cg(new B.dWm(p,m))
v=Math.log(p.r)
u=Math.log(1e10)
t=p.r
t=t<1000?A.h.a1(t,0)+" Suns":B.fVE(t)+" Suns"
u=B.ji(A.bj,t,"Mass",1,0,new B.dWo(p),v/u)
v=C.a([new B.e7("Star (10)",!1,new B.dWp(p),o,A.bj,o),new B.e7("Cygnus X-1 (21)",!1,new B.dWq(p),o,A.bj,o),new B.e7("Milky Way core (4 million)",!1,new B.dWr(p),o,A.bj,o),new B.e7("M87 (6.5 billion)",!1,new B.dWs(p),o,A.bj,o)],n)
t=p.w
s=p.x
r=p.y
q=r?A.lI:D.IQ
return B.m5(A.bj,x,'A black hole is so heavy, squeezed into so small a place, that nothing can get out of it once it crosses the edge, called the event horizon. Not even light.\n\nTap anywhere to throw in a star and watch it spiral inwards, faster and faster. The stars behind the hole look bent, because the hole bends light itself (that is called lensing).\n\nChange the mass to see how big its edge is: if the Sun were squeezed into a ball only 3 km wide it would be a black hole. The "Time" number shows how much slower a clock runs for the star that is closest to the edge, as seen by someone far away.',w,"BLACK HOLE",C.w(C.a([u,new B.fm(v,"LIKE",o),new B.fm(C.a([new B.e7("Glowing ring",t,new B.dWt(p),o,A.bj,o),new B.e7("Bent light",s,new B.dWu(p),o,A.bj,o),new B.e7("Music",r,new B.dWv(p),q,A.bj,o),new B.fQ(A.nt,"Clear",new B.dWn(p),A.c,o)],n),o,o)],n),A.l,o,A.e,A.P,0,A.p))},
aiB(d,e){var x=null
return C.E(C.w(C.a([C.c(d,x,x,x,x,x,x,D.fOU,x,x,x),A.bs,C.c(e,x,2,x,x,x,x,A6.yf,A.K,x,x)],y.p),A.l,x,A.e,A.i,0,A.p),1)}}
B.bft.prototype={
a5(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=b0.a,a8=b0.b
$.U()
x=C.M()
x.r=D.buS.gp(0)
a9.aF(new C.a5(0,0,0+a7,0+a8),x)
x=a7/2
w=a8*0.42
v=new C.m(x,w)
u=this.b
t=u.gbeQ()*(0.9+0.35*Math.log(u.r)/2.302585092994046)
for(s=u.at,r=s.length,q=t*t*5,p=t*2.2,o=0;o<s.length;s.length===r||(0,C.I)(s),++o){n=s[o]
m=n.a*a7
l=n.b*a8
k=new C.m(m,l)
if(u.x){m-=x
l-=w
j=Math.sqrt(m*m+l*l)
if(j>1){i=j+A.h.D(q/j,0,p)
k=new C.m(x+m/j*i,w+l/j*i)}}m=new C.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=A.c.j(0.6).gp(0)
a9.P(k,0.9,m)}if(u.x){a7=C.M()
a7.b=A.af
a7.c=2
a7.r=A.c.j(0.25).gp(0)
a7.y=K.a39
a9.P(v,t*1.5,a7)}if(u.w)for(a7=t*0.2,h=0;h<90;++h){g=h/90
a8=1.6+g*2.6
f=t*a8
e=1.4/Math.pow(a8,1.5)
d=g*40
for(a8=1-g,s=0.25+0.6*a8,r=-(f*0.55),a8=0.18*a8,a0=0;a0<4;++a0){a1=d+a0*3.141592653589793/2+u.f*e*2.2
a2=Math.sin(a1)>0
a3=Math.cos(a1)*f
q=Math.sin(a1)
p=C.ap(A.v0,A.fQ,g)
p.toString
m=Math.cos(a1)
$.U()
l=new C.ar(A.V,A.S,A.X,A.Y,A.W)
i=a2?1:0.85
l.r=p.j(s*(0.4+(0.5+0.5*m)*0.6)*i).gp(0)
a9.P(new C.m(x+a3,w+q*f*0.28),1.3,l)
if(!a2&&u.x){q=Math.sin(-a1)
m=new C.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=p.j(a8).gp(0)
a9.P(new C.m(x+a3*0.5,w+(r*Math.abs(q)*0.6-a7)),1,m)}}}a7=t*1.25
$.U()
a8=C.M()
a8.san(new C.bX(A.z,0.5,A.w,null,0,C.a([A.v,A.v.j(0)],y.O),D.d7H,null).aB(0,C.c0(v,a7)))
a9.P(v,a7,a8)
a8=C.M()
a8.r=A.v.gp(0)
a9.P(v,t,a8)
a8=C.M()
a8.b=A.af
a8.c=1
a8.r=A.bj.j(0.55).gp(0)
a9.P(v,t,a8)
for(a7=u.z,a8=a7.length,o=0;o<a7.length;a7.length===a8||(0,C.I)(a7),++o){a4=a7[o]
f=t*a4.b
u=x+Math.cos(a4.a)*f
s=w+Math.sin(a4.a)*f*0.9
a5=1+A.h.D(3.5/a4.b,0,5)
a6=3*a5
r=-Math.sin(a4.a)*a6
q=Math.cos(a4.a)*a6
p=new C.ar(A.V,A.S,A.X,A.Y,A.W)
p.c=4.2/Math.sqrt(a5)
p.d=A.bI
m=a4.d
p.r=m.j(A.h.D(a4.b/2,0.2,1)).gp(0)
a9.ag(new C.m(u-r,s-q),new C.m(u+r,s+q),p)
p=new C.ar(A.V,A.S,A.X,A.Y,A.W)
p.r=m.j(0.2).gp(0)
p.y=P.p4
a9.P(new C.m(u,s),6,p)}},
aE(d){return!0}}
B.ahI.prototype={}
B.Xv.prototype={
R(){var x=y.q,w=y.g
return new B.bpr(new C.cB(null,y.z),new B.R_(A.cX),C.a([],x),A.J,A.J,C.a([],x),C.a([],w),C.a([],w),C.a([],w),C.a([],w),A.J,A.J,$,A.bG,0,C.a([],y.X),null,null)}}
B.bpr.prototype={
Y(){this.a4()
this.a27()
this.mz()},
a27(){var x,w,v,u,t,s,r,q,p=this,o=new C.e8()
o.cW(5)
x=C.a([],y.q)
w=p.Q==="elliptical"?1800:2300
for(v=0;v<w;++v)if(p.Q==="elliptical"){u=Math.pow(o.ai(),1.6)
x.push(new B.ahI(u,o.ai()*3.141592653589793*2,(o.ai()-0.5)*0.5*u,25+o.ai()*20))}else{u=Math.pow(o.ai(),0.8)
t=o.aw(p.f)
s=o.ai()
r=t*(6.283185307179586/p.f)+u*p.r+(s-0.5)*(0.55-u*0.25)
s=p.w
if(s>0&&u<0.3*s+0.05){s=o.hg()?0:3.141592653589793
r=s+(o.ai()-0.5)*0.25}s=o.ai()
q=u<0.25?35+o.ai()*15:205+o.ai()*50
x.push(new B.ahI(u,r,(s-0.5)*0.05*(1-u),q))}p.ay=x},
cHJ(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.ch=!0
l.CW=D.eHT
l.cx=D.eHX
x=new C.e8()
x.cW(9)
w=l.cy
A.d.a7(w)
v=C.a([],y.q)
for(u=0;u<900;++u)v.push(new B.ahI(Math.pow(x.ai(),0.8)*0.7,x.ai()*3.141592653589793*2,0,320+x.ai()*30))
A.d.u(w,v)
v=y.g
t=C.a([],v)
for(s=w.length,r=0;r<w.length;w.length===s||(0,C.I)(w),++r){q=w[r]
p=q.b
o=q.a
t.push(new C.m(Math.cos(p)*o,Math.sin(p)*o))}l.dx=t
t=C.a([],v)
for(s=w.length,r=0;r<w.length;w.length===s||(0,C.I)(w),++r){q=w[r]
p=q.b
o=q.a+0.2
t.push(new C.m(-Math.sin(p)*0.55/Math.sqrt(o),Math.cos(p)*0.55/Math.sqrt(o)))}l.fr=t
w=C.a([],v)
for(t=l.ay,s=y.r,t=C.cD(t,0,C.dv(900,"count",s),C.T(t).c),p=t.$ti,t=new C.bQ(t,t.gI(0),p.k("bQ<aj.E>")),p=p.k("aj.E");t.A();){o=t.d
if(o==null)o=p.a(o)
n=o.b
m=Math.cos(n)
o=o.a
w.push(new C.m(m*o,Math.sin(n)*o))}l.db=w
w=C.a([],v)
for(v=l.ay,v=C.cD(v,0,C.dv(900,"count",s),C.T(v).c),s=v.$ti,v=new C.bQ(v,v.gI(0),s.k("bQ<aj.E>")),s=s.k("aj.E");v.A();){t=v.d
if(t==null)t=s.a(t)
p=t.b
o=Math.sin(p)
t=t.a+0.2
w.push(new C.m(-o*0.6/Math.sqrt(t),Math.cos(p)*0.6/Math.sqrt(t)))}l.dy=w
l.fy=l.fx=A.J
E.dI(110,"",900,0.5,0.45,"sine")},
mS(d){var x,w,v,u,t,s,r,q=this
q.e.fM(0,d,q.y)
x=q.at
w=q.ax
q.at=x+d*0.25*w
if(q.ch){v=d*0.9*w
u=q.CW.aI(0,q.fx)
t=Math.max(0.25,u.gcD())
s=u.eC(0,t).aL(0,0.9/(t*t))
x=q.fy.a6(0,s.aL(0,v))
q.fy=x
w=q.cx.aI(0,s.aL(0,v))
q.cx=w
x=q.fx.a6(0,x.aL(0,v))
q.fx=x
w=q.CW.a6(0,w.aL(0,v))
q.CW=w
r=new B.edT(v)
r.$6(q.db,q.dy,x,w,0.5,0.35)
r.$6(q.dx,q.fr,q.CW,q.fx,0.35,0.5)}},
C(d){var x,w,v,u,t=this,s=null,r=y.p,q=C.a([C.aI(s,s,s,s,D.pf,s,s,s,new B.edJ(t,d),s,s,s,s,"Share",s)],r),p=C.b5(s,s,s,new B.bkU(t,s),A.aA),o=A.v.j(0.5),n=C.o(14),m=C.K(A.bz,A.r,1)
if(t.ch)x="Two galaxies falling together. Gravity pulls long tails of stars out. In a few billion years they settle into one big, round galaxy."
else if(t.x)x="Dark matter (purple haze) is about 5 times more than all the stars and gas together. We cannot see it, but its gravity holds the galaxy together."
else x=t.Q==="elliptical"?"An elliptical galaxy: old red and yellow stars swarming in every direction, with little new star making.":"The bright blue arms are where new stars are born. The yellow middle is older stars."
n=C.a([p,C.ao(8,C.q(s,C.c(x,s,s,s,s,s,s,A.LT,s,s,s),A.f,s,s,new C.p(o,s,m,n,s,s,A.m),s,s,s,s,A.bS,s,s,s),s,s,10,10,s,s)],r)
m=C.a([],r)
for(w=0;w<3;++w){v=D.dte[w]
p=t.Q===v.a&&!t.ch
m.push(new B.e7(v.b,p,new B.edK(t,v),s,A.hn,s))}m.push(new B.e7("Collide",t.ch,new B.edL(t),A.xt,A.c8,s))
p=C.a([new B.fm(m,"TYPE",s)],r)
if(t.Q!=="elliptical"&&!t.ch){o=t.f
o=B.ji(A.hn,""+o,"Arms",6,2,new B.edM(t),o)
m=t.r
A.d.u(p,C.a([o,B.ji(A.hn,A.h.a1(m,1),"Winding",6,0.8,new B.edN(t),m)],r))}o=t.as
p.push(B.ji(A.hn,""+A.h.S(o*90)+"\xb0","Tilt",1,0.15,new B.edO(t),o))
o=t.ax
p.push(B.ji(A.hn,A.h.a1(o,1)+"x","Speed",4,0,new B.edP(t),o))
o=t.x
m=t.z
x=t.y
u=x?A.lI:D.IQ
p.push(new B.fm(C.a([new B.e7("Dark matter",o,new B.edQ(t),s,A.bj,s),new B.e7("You are here",m,new B.edR(t),s,A.aQ,s),new B.e7("Music",x,new B.edS(t),u,A.hn,s)],r),s,s))
return B.m5(A.hn,q,'A galaxy is a huge family of stars, gas and dust held together by gravity. Our galaxy, the Milky Way, has 100 to 400 billion stars. Our Sun is one of them, about two thirds of the way out, taking about 230 million years to go once round.\n\nBuild your own: change the number of arms, how tightly they wind, and add a bar through the middle. Try Elliptical for a galaxy shaped like a ball. "Dark matter" shows the invisible stuff that makes the outer stars move faster than the visible stars alone could explain.\n\nCollide: the Milky Way will meet the Andromeda galaxy in about 4.5 billion years. Press Collide to see what that might look like. The stars are so far apart that almost none will actually hit each other.',new C.dW(new C.am(A.a0,s,A.b7,A.t,n,s),t.d),"GALAXY",C.w(p,A.l,s,A.e,A.P,0,A.p))}}
B.bkU.prototype={
a5(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a1.a,d=a1.b
$.U()
x=C.M()
x.r=D.bxh.gp(0)
a0.aF(new C.a5(0,0,0+e,0+d),x)
w=new C.e8()
w.cW(3)
for(v=0;v<90;++v){x=w.ai()
u=w.ai()
t=w.ai()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.15+w.ai()*0.4).gp(0)
a0.P(new C.m(x*e,u*d),t*1.1+0.2,s)}r=new C.m(e/2,d*0.42)
q=Math.min(e*0.46,d*0.36)
e=this.b
if(e.x){d=q*1.3
x=C.M()
x.san(new C.bX(A.z,0.5,A.w,f,0,C.a([A.aB.j(0.32),A.aB.j(0.12),A.L],y.O),G.a6A,f).aB(0,C.c0(r,d)))
a0.P(r,d,x)}p=new B.dqL(e.as)
d=q*0.3
x=C.M()
x.san(new C.bX(A.z,0.5,A.w,f,0,C.a([A.hd.j(0.85),A.as.j(0.3),A.L],y.O),f,f).aB(0,C.c0(r,d)))
a0.P(r,d,x)
if(!e.ch){o=C.M()
for(d=e.ay,x=d.length,n=0;n<d.length;d.length===x||(0,C.I)(d),++n){m=d[n]
u=m.a
l=e.x?1/(0.25+u*0.9):1/Math.pow(u+0.18,1.5)*0.35
t=e.at
s=Math.min(l,6)
k=m.b
j=p.$6(Math.cos(k)*u,Math.sin(k)*u,m.c,r,t*s*0.5,q)
s=m.d
t=A.h.F(s,360)
o.r=new H.pL(1,t,s>200?0.45:0.55,1).jq().j(0.35+(1-u)*0.5).gp(0)
a0.P(j,u<0.3?1.3:1,o)}if(e.z&&e.Q!=="elliptical"){l=e.x?1.1976047904191616:1/Math.pow(0.8300000000000001,1.5)*0.35
e=e.at
d=Math.min(l,6)
j=p.$6(Math.cos(0.9)*0.65,Math.sin(0.9)*0.65,0,r,e*d*0.5,q)
$.U()
d=C.M()
d.b=A.af
d.c=1.6
d.r=A.aQ.gp(0)
a0.P(j,9,d)
i=C.h2(f,A.cK,f,f,f,D.fLF,A.a8,A.ca,f,A.e6,A.cb)
i.eO()
i.a5(a0,j.a6(0,new C.m(-i.b.c/2,12)))}}else{h=q*0.8
o=C.M()
for(d=e.db,x=d.length,n=0;n<d.length;d.length===x||(0,C.I)(d),++n){g=d[n]
o.r=D.byK.j(0.6).gp(0)
a0.P(p.$6(g.a,g.b,0,r,0,h),1,o)}for(d=e.dx,x=d.length,n=0;n<d.length;d.length===x||(0,C.I)(d),++n){g=d[n]
o.r=D.bsu.j(0.6).gp(0)
a0.P(p.$6(g.a,g.b,0,r,0,h),1,o)}d=e.fx
d=p.$6(d.a,d.b,0,r,0,h)
$.U()
x=C.M()
x.r=A.hd.gp(0)
a0.P(d,5,x)
e=e.CW
e=p.$6(e.a,e.b,0,r,0,h)
x=C.M()
x.r=A.iL.gp(0)
a0.P(e,5,x)}},
aE(d){return!0}}
B.Yd.prototype={
R(){return new B.bqk(new C.cB(null,y.z),new B.R_(A.cX),$,A.bG,0,C.a([],y.X),null,null)}}
B.bqk.prototype={
Y(){this.a4()
this.mz()},
mS(d){var x,w,v,u=this
u.e.fM(0,d,u.Q)
if(!u.x)return
x=u.f
w=u.y
if(x==="seasons")u.r=A.h.F(u.r+d*0.04*w,1)
else{x=A.h.F(u.w+d*0.05*w,1)
u.w=x
v=A.h.bb(x*4)
if(v!==A.h.bb(u.as))B.mS("bell",60+v*4,500,0.35)
u.as=v}},
gcDa(){var x=this.r
if(x<0.25)return"Spring in the north, autumn in the south"
if(x<0.5)return"Summer in the north, winter in the south"
if(x<0.75)return"Autumn in the north, spring in the south"
return"Winter in the north, summer in the south"},
gcta(){var x=this.w
if(x<0.03||x>0.97)return"New Moon"
if(x<0.22)return"Waxing crescent"
if(x<0.28)return"First quarter"
if(x<0.47)return"Waxing gibbous"
if(x<0.53)return"Full Moon"
if(x<0.72)return"Waning gibbous"
if(x<0.78)return"Last quarter"
return"Waning crescent"},
C(d){var x,w,v,u,t,s=this,r=null,q=y.p,p=C.a([C.aI(r,r,r,r,D.pf,r,r,r,new B.eKO(s,d),r,r,r,r,"Share",r)],q),o=C.E(new C.dW(C.b5(r,r,r,new B.bwR(s,r),A.hj),s.d),1)
if(s.f==="seasons")x=s.gcDa()
else{x=s.gcta()
w=A.h.ao(A.h.D(0.5-0.5*Math.cos(s.w*2*3.141592653589793),0,1)*100,1)
v=s.w
if(v>0.45&&v<0.55||v<0.05||v>0.95)v="  \xb7  Spring tides (the biggest)"
else{if(!(v>0.2&&v<0.3))v=v>0.7&&v<0.8
else v=!0
v=v?"  \xb7  Neap tides (the smallest)":""}v=x+"  \xb7  "+w+"% lit"+v
x=v}x=C.w(C.a([o,C.q(r,C.c(x,r,r,r,r,r,r,Z.Xw,A.K,r,r),A.f,r,r,r,r,r,r,r,K.aoR,r,r,1/0)],q),A.l,r,A.e,A.i,0,A.p)
o=s.f
w=s.x
v=w?"Pause":"Play"
w=w?X.vI:A.fU
u=s.Q
t=u?A.lI:D.IQ
t=C.a([new B.fm(C.a([new B.e7("Seasons",o==="seasons",new B.eKP(s),A.Ef,A.bv,r),new B.e7("Moon phases",o==="moon",new B.eKQ(s),A.vx,A.bv,r),new B.e7(v,!1,new B.eKR(s),w,A.bv,r),new B.e7("Music",u,new B.eKS(s),t,A.bv,r)],q),r,r)],q)
if(s.f==="seasons"){o=s.r
o=B.ji(A.bv,D.dsp[A.n.F(A.h.bb(o*12),12)],"Month",1,0,new B.eKT(s),o)
w=s.z
A.d.u(t,C.a([o,B.ji(A.bv,A.h.a1(w,1)+"\xb0","Tilt",90,0,new B.eKU(s),w)],q))}else{q=s.w
t.push(B.ji(A.bv,""+(A.h.bb(q*29.5)+1),"Day of month",1,0,new B.eKV(s),q))}q=s.y
t.push(B.ji(A.bv,A.h.a1(q,1)+"x","Speed",4,0.2,new B.eKW(s),q))
return B.m5(A.bv,p,"SEASONS: Earth is tipped over by 23.4\xb0. When the north leans towards the Sun it is summer there (long days, high Sun), and winter in the south. Six months later it is the other way round. It is not because Earth gets closer to the Sun. Try setting the tilt to 0\xb0: the seasons vanish!\n\nMOON: the Moon always has one half lit by the Sun. As it goes round Earth we see more or less of the lit half: that is the phase. The Moon also pulls the sea towards it, which makes the tides.",x,"SEASONS & MOON",C.w(t,A.l,r,A.e,A.P,0,A.p))}}
B.bwR.prototype={
a5(b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=b8.a,b4=b8.b,b5=$.U(),b6=C.M()
b6.r=D.CL.gp(0)
b7.aF(new C.a5(0,0,0+b3,0+b4),b6)
x=new C.e8()
x.cW(4)
for(w=0;w<70;++w){b6=x.ai()
v=x.ai()
u=x.ai()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.2+x.ai()*0.4).gp(0)
b7.P(new C.m(b6*b3,v*b4),u+0.3,t)}b6=b3/2
v=b4/2
s=new C.m(b6,v)
u=this.b
if(u.f==="seasons"){r=b3*0.36
q=b4*0.3
b6=C.c1(s,q*2,r*2)
v=C.M()
v.b=A.af
v.c=1
v.r=A.aS.gp(0)
b7.c5(b6,v)
v=C.M()
v.san(D.eSV.aB(0,C.c0(s,34)))
b7.P(s,22,v)
p=u.r*2*3.141592653589793
o=s.a6(0,new C.m(Math.cos(p)*r,Math.sin(p)*q))
n=Math.min(b3,b4)*0.075
m=u.z*3.141592653589793/180
l=s.aI(0,o).eC(0,s.aI(0,o).gcD())
u=b7.c
J.bs(u.save())
u.translate(o.a,o.b)
b4=C.M()
b4.r=D.buO.gp(0)
b7.P(A.J,n,b4)
J.bs(u.save())
b5=new C.aK(b5.r,A.ak,b2,b2,C.a([],y.v))
b5.E(new C.jQ(C.c0(A.J,n)))
b7.nc(0,b5)
b5=l.aL(0,n).aL(0,0.35)
b4=n*1.1
b3=C.M()
b3.san(D.eT2.aB(0,C.c0(A.J,b4)))
b7.P(b5,b4,b3)
u.restore()
b3=-m
b4=Math.sin(b3)
b3=-Math.cos(b3)
k=new C.m(b4,b3)
b5=new C.m(-b4,-b3).aL(0,n).aL(0,1.7)
v=k.aL(0,n).aL(0,1.7)
b6=C.M()
b6.c=2
b6.r=A.c3.gp(0)
b7.ag(b5,v,b6)
b6=k.aL(0,n).aL(0,1.7)
v=C.M()
v.r=A.c3.gp(0)
b7.P(b6,3.2,v)
b3=b4*l.a+b3*l.b
j=-b3
u.restore()
if(Math.abs(j)<0.12)b3="equinox: day and night equal"
else b3=j*Math.sin(m)*0+b3>0?"north leans to Sun":"south leans to Sun"
i=C.h2(b2,A.cK,b2,b2,b2,C.cX(b2,b2,b2,b2,b2,b2,b2,b2,b2,F.ae8,b3),A.a8,A.ca,b2,A.e6,A.cb)
i.eO()
i.a5(b7,o.a6(0,new C.m(-i.b.c/2,n+12)))}else{h=Math.min(b3*0.34,b4*0.32)
t=C.M()
t.b=A.af
t.c=1
t.r=A.aS.gp(0)
b7.P(s,h,t)
for(t=b4*0.2,w=0;w<9;++w){g=t+w*b4*0.075
f=new C.ar(A.V,A.S,A.X,A.Y,A.W)
f.r=A.aQ.j(0.6).gp(0)
f.c=2
b7.ag(new C.m(10,g),new C.m(40,g),f)}n=h*0.25
t=C.M()
t.san(new C.bX(new C.dl(-0.5,0),1.1,A.w,b2,0,C.a([D.bpn,D.amF],y.O),D.dhC,b2).aB(0,C.c0(s,n)))
b7.P(s,n,t)
p=3.141592653589793+u.w*2*3.141592653589793
e=s.a6(0,new C.m(Math.cos(p)*h,Math.sin(p)*h))
d=h*0.12
t=C.M()
t.r=D.bm1.gp(0)
b7.P(e,d,t)
t=b7.c
J.bs(t.save())
b5=b5.r
g=y.v
f=new C.aK(b5,A.ak,b2,b2,C.a([],g))
f.E(new C.jQ(C.c0(e,d)))
b7.nc(0,f)
f=e.a-d
a0=e.b-d
a1=C.M()
a1.r=A.bP.gp(0)
b7.aF(new C.a5(f,a0,f+d,a0+d*2),a1)
t.restore()
a2=e.aI(0,s).eC(0,e.aI(0,s).gcD())
for(f=a2.a,a0=a2.b,a1=n*0.28,a3=0;a3<2;++a3){a4=F.aAB[a3]
a5=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a5.r=A.aH.j(0.45).gp(0)
a5.y=A.lf
b7.P(new C.m(b6+f*a4*n*1.05,v+a0*a4*n*1.05),a1,a5)}b6=b3-b3*0.17
v=b4*0.18
a6=new C.m(b6,v)
a7=Math.min(b3,b4)*0.1
b4=C.M()
b4.r=D.blX.gp(0)
b7.P(a6,a7,b4)
a8=0.5-0.5*Math.cos(u.w*2*3.141592653589793)
J.bs(t.save())
b4=new C.aK(b5,A.ak,b2,b2,C.a([],g))
b4.E(new C.jQ(C.c0(a6,a7)))
b7.nc(0,b4)
u=u.w
a9=new C.aK(b5,A.ak,b2,b2,C.a([],g))
b0=u<0.5?1:-1
b3=v-a7
a9.E(new C.b_(b6,b3))
b4=b0>0
a9.aHO(new C.m(b6,v+a7),b4,new C.aO(a7,a7))
if(a8<0.5)b4=b0<0
a9.aHO(new C.m(b6,b3),b4,new C.aO(a7*Math.abs(1-2*a8),a7))
b4=C.M()
b4.r=A.bP.gp(0)
b7.ae(a9,b4)
t.restore()
t=C.M()
t.b=A.af
t.c=1
t.r=A.aS.gp(0)
b7.P(a6,a7,t)
b1=C.h2(b2,A.cK,b2,b2,b2,D.fLG,A.a8,A.ca,b2,A.e6,A.cb)
b1.eO()
b1.a5(b7,a6.a6(0,new C.m(-b1.b.c/2,a7+6)))}},
aE(d){return!0}}
B.aPI.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.bDi.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a2(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bCW()}}
B.aQ8.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.bDq.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a2(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDn()}}
B.aQH.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a3()},
b0(){this.ba()
this.b8()
this.bG()}}
B.bDD.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a2(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDX()}}
var z=a.updateTypes(["~()","cs(adS)","P(w8)","P(RT)","az<~>()","~(n)","P(adR)","Xx()","Yp()","Xy()","WA()","Xv()","Yi()","Yd()","P(Rz)","F(Rz)"])
B.eW5.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.a,p=d.a,o=A.h.D((p-q.x.a)/1e6,0,0.05)
q.x=d
q.y=A.n.ao(p,1000)
for(p=q.f,x=p.length,w=1-1.2*o,v=0;v<x;++v){u=p[v]
t=u.a
s=u.b
r=s.a
s=s.b
u.a=new C.m(t.a+r*o,t.b+s*o)
u.b=new C.m(r*w,s*w)}A.d.bt(p,new B.eW3(q))
if(q.c!=null)p=p.length!==0||q.ax!=null
else p=!1
if(p)q.l(new B.eW4())},
$S:7}
B.eW3.prototype={
$1(d){return this.a.y-d.e>d.f},
$S:z+3}
B.eW4.prototype={
$0(){},
$S:0}
B.eVH.prototype={
$0(){},
$S:0}
B.eVG.prototype={
$0(){},
$S:0}
B.eVQ.prototype={
$0(){return B.v2(this.b,this.a.d,"spark-painter")},
$S:0}
B.eVS.prototype={
$1(d){return this.a.b4d(0,d.b)},
$S:51}
B.eVW.prototype={
$1(d){var x,w=this.a,v=d.b,u=w.ax
if(u!=null){x=u.a
x=x.length===0||A.d.gal(x).aI(0,v).gcD()>2.5}else x=!1
if(x)u.a.push(v)
w.aXK(v)
w.ck5(v)
return null},
$S:19}
B.eVR.prototype={
$1(d){return this.a.b4c()},
$S:37}
B.eVX.prototype={
$1(d){return this.a.b4d(0,d.b)},
$S:24}
B.eVY.prototype={
$1(d){return this.a.b4c()},
$S:55}
B.eVZ.prototype={
$0(){var x=this.a
return x.l(new B.eVP(x,this.b))},
$S:0}
B.eVP.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.eW_.prototype={
$0(){var x=this.a
return x.l(new B.eVO(x))},
$S:0}
B.eVO.prototype={
$0(){return this.a.Q=-1},
$S:0}
B.eW0.prototype={
$0(){var x=this.a
return x.l(new B.eVN(x,this.b))},
$S:0}
B.eVN.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.eW1.prototype={
$1(d){var x=this.a
return x.l(new B.eVM(x,d))},
$S:6}
B.eVM.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.eW2.prototype={
$0(){var x=this.a
return x.l(new B.eVL(x))},
$S:0}
B.eVL.prototype={
$0(){var x=this.a
return x.ch=!x.ch},
$S:0}
B.eVT.prototype={
$0(){var x=this.a
return x.l(new B.eVK(x))},
$S:0}
B.eVK.prototype={
$0(){var x=this.a.e
if(x.length!==0)x.pop()},
$S:0}
B.eVU.prototype={
$0(){var x=this.a
return x.l(new B.eVJ(x))},
$S:0}
B.eVJ.prototype={
$0(){var x=this.a
A.d.a7(x.e)
A.d.a7(x.f)},
$S:0}
B.eVV.prototype={
$0(){var x=this.a
return x.l(new B.eVI(x,this.b))},
$S:0}
B.eVI.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cGb.prototype={
$0(){return C.a6(this.a,!1).hU()},
$S:0}
B.cGc.prototype={
$0(){var x=this.a
return B.hYG(this.b,x.c,x.e,x.d)},
$S:0}
B.hku.prototype={
$1(d){var x,w=null,v=C.o(24),u=this.a,t=u.j(0.4)
u=C.c(this.b,w,w,w,w,w,w,C.l(w,w,u,w,w,w,w,w,w,w,w,16,w,w,A.u,w,w,!0,w,1.2,w,w,w,w,w,w),w,w,w)
x=C.c(this.c,w,w,w,w,w,w,D.fP6,w,w,w)
return C.en(C.a([C.bG(!1,D.h7u,w,w,!0,w,w,w,new B.hkt(d),w,w)],y.p),w,w,F.mv,x,w,w,w,new C.ba(v,new C.ax(t,1,A.r,-1)),u,w)},
$S:17}
B.hkt.prototype={
$0(){C.a6(this.a,!1).N(null)
return null},
$S:0}
B.cG7.prototype={
$0(){C.f2()
this.a.e.$0()},
$S:0}
B.cG6.prototype={
$0(){C.f2()
this.a.e.$0()},
$S:0}
B.cGd.prototype={
$0(){C.f2()
this.a.e.$0()},
$S:0}
B.cG8.prototype={
$0(){var x=this.a
A.d.U(x.hl$,this.b.bp())
if(x.c!=null)this.c.$0()},
$S:0}
B.cGa.prototype={
$1(d){var x=this.a,w=d.a,v=A.h.D((w-x.mo$.a)/1e6,0,0.04)
x.mo$=d
x.fp$=A.n.ao(w,1000)
x.mS(v)
if(x.c!=null)x.l(new B.cG9())},
$S:7}
B.cG9.prototype={
$0(){},
$S:0}
B.h5x.prototype={
bsA(d){var x=0,w=C.j(y.D),v,u=this,t,s
var $async$$1=C.e(function(e,f){if(e===1)return C.f(f,w)
for(;;)switch(x){case 0:x=3
return C.b(u.a.$1(d),$async$$1)
case 3:t=f
x=4
return C.b(t.hw(A.a60),$async$$1)
case 4:s=f
t.t()
if(s==null)throw C.Y(C.be("no picture"))
v=J.eE(A.dN.gaT(s),s.byteOffset,s.byteLength)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$$1,w)},
$1(d){return this.bsA(d)},
$S:2073}
B.cka.prototype={
$1(d){var x=this.c,w=this.a,v=w.d,u=v+1
w.d=u
x.$flags&2&&C.ak(x)
x[v]=d
if(u===255){v=this.b.c
v.qk(255)
v.K(0,new Uint8Array(C.cd(x)))
w.d=0}},
$S:27}
B.ck9.prototype={
$1(d){var x,w,v=this.a,u=v.c,t=v.b
u=v.c=(u|A.n.e9(d,t))>>>0
t=v.b=t+v.a
for(x=this.b;t>=8;t=u,u=w){x.$1(u&255)
w=v.c>>>8
v.c=w
u=v.b-=8}},
$S:27}
B.fEr.prototype={
$0(){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,this.b,x,x,x,x,x,"monospace",x,x,this.c,x,x,A.O,x,x,!0,x,x,x,x,x,x,x,x),this.a),A.a8,A.ca,x,A.e6,A.cb)
w.eO()
return w},
$S:280}
B.hbp.prototype={
$0(){return this.a.ai()},
$S:83}
B.fKQ.prototype={
$2(d,e){return d.j(A.h.D(d.a*this.a*e,0,1))},
$1(d){return this.$2(d,1)},
$S:2074}
B.fKR.prototype={
$4$blur$shift(d,e,f,g){var x,w=this
$.U()
x=C.M()
x.b=A.af
x.c=e
x.e=A.dR
x.r=d.gp(0)
if(f!=null)x.y=f
B.E4(w.a,w.b,null,x).a5(w.c,w.d.a6(0,g))},
$2(d,e){return this.$4$blur$shift(d,e,null,A.J)},
$3$blur(d,e,f){return this.$4$blur$shift(d,e,f,A.J)},
$S:2075}
B.hbq.prototype={
$2(d,e){return d+this.a[e]},
$S:788}
B.hbr.prototype={
$2(d,e){return d+this.a[e]},
$S:788}
B.ha6.prototype={
$1(d){return this.bsO(d)},
bsO(d){var x=0,w=C.j(y.I),v,u=this,t,s,r,q,p
var $async$$1=C.e(function(e,f){if(e===1)return C.f(f,w)
for(;;)switch(x){case 0:$.U()
t=new C.pI(new C.pi())
s=u.a
r=u.b
B.hXW(C.wv(t,null),new C.av(s,r),d/u.c,u.r,u.w,u.x,u.e,u.f,u.d)
q=t.nI()
x=3
return C.b(q.wb(s,r),$async$$1)
case 3:p=f
q.t()
v=p
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$$1,w)},
$S:761}
B.crn.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cri.prototype={
$0(){var x=this.a
x.at=0
x.ax=""},
$S:0}
B.crj.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.crh(x,d))},
$S:6}
B.crh.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.crk.prototype={
$0(){var x=this.b?"Your animated title is saved (a moving GIF).":"Could not save here. Try another browser."
return this.a.ax=x},
$S:0}
B.crl.prototype={
$0(){return this.a.ax="Could not make the animation. Try a shorter title."},
$S:0}
B.crm.prototype={
$0(){return this.a.at=-1},
$S:0}
B.cr7.prototype={
$2(d,e){var x=null,w=this.a,v=w.gKY().x
v===$&&C.d()
return C.b5(x,x,x,new B.bd_(v,w.e.a.a,w.f,w.r,w.y,w.gui(),w.x,x),A.hj)},
$S:52}
B.cr8.prototype={
$1(d){return this.a.l(new B.cr6())},
$S:2}
B.cr6.prototype={
$0(){},
$S:0}
B.cr9.prototype={
$0(){return this.a.bva(this.b.a)},
$S:0}
B.cra.prototype={
$0(){var x=this.a
return x.l(new B.cr5(x,this.b))},
$S:0}
B.cr5.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.crb.prototype={
$0(){var x=this.a
return x.l(new B.cr4(x,this.b))},
$S:0}
B.cr4.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.crc.prototype={
$0(){var x=this.a
return x.l(new B.cr3(x,this.b))},
$S:0}
B.cr3.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.crd.prototype={
$0(){var x=this.a
return x.l(new B.cr2(x,this.b))},
$S:0}
B.cr2.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.cre.prototype={
$0(){var x=this.a
return x.l(new B.cr1(x))},
$S:0}
B.cr1.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
B.crf.prototype={
$0(){var x=this.a.gKY()
x.iO(0,0)
x.cU(0)},
$S:0}
B.crg.prototype={
$1(d){var x=this.a
return x.l(new B.cr0(x,d))},
$S:6}
B.cr0.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.eeA.prototype={
$0(){return this.a.k1=!1},
$S:0}
B.eeB.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.eez(x,d))},
$S:z+1}
B.eez.prototype={
$0(){return this.a.cEv(this.b)},
$S:0}
B.eeC.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.eey(x))},
$S:75}
B.eey.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.eeD.prototype={
$0(){var x,w,v,u=this.a,t=J.a0(u),s=t.gI(u),r=new Float64Array(s*4)
for(x=0;x<t.gI(u);++x){w=J.t(t.h(u,x),0)*3.141592653589793/180
v=J.t(t.h(u,x),1)*3.141592653589793/180
s=x*4
r[s]=Math.sin(v)
r[s+1]=Math.cos(v)
r[s+2]=Math.sin(w)
r[s+3]=Math.cos(w)}return r},
$S:733}
B.eew.prototype={
$0(){return this.a.id=D.a8a},
$S:0}
B.eex.prototype={
$0(){var x=this.b.a,w=C.T(x).k("X<1>")
w=C.oI(new C.X(x,new B.eev(this.c),w),6,w.k("L.E"))
x=C.B(w,C.a3(w).k("L.E"))
return this.a.id=x},
$S:0}
B.eev.prototype={
$1(d){return A.a.q(d.a.toLowerCase(),this.a)},
$S:z+6}
B.eeu.prototype={
$1(d){var x=null,w=C.cb(C.c("Age: 4.54 billion years\nWidth: 12,742 km (circumference 40,075 km)\nSpin: once every 24 hours, about 1,670 km/h at the equator\nTilt: 23.4 degrees, which gives us the seasons\nOrbit: around the Sun in 365.25 days at about 107,000 km/h\nGravity: 9.81 m/s\xb2 at the surface\nSurface: about 71% ocean and 29% land\nMoon: 384,400 km away; its pull makes the tides\nAtmosphere: 78% nitrogen, 21% oxygen\nFarthest from the Sun in July, closest in January",x,x,x,x,x,x,C.l(x,x,A.ab,x,x,x,x,x,x,x,x,14,x,x,x,x,1.55,!0,x,x,x,x,x,x,x,x),x,x,x),A.t,x,A.y,x,x,x,x,x,A.ah)
return C.en(C.a([C.bG(!1,A.pD,x,x,!0,x,x,x,new B.eet(d),x,x)],y.p),x,x,F.mv,w,x,x,x,x,D.hiW,x)},
$S:17}
B.eet.prototype={
$0(){C.a6(this.a,!1).N(null)
return null},
$S:0}
B.eeW.prototype={
$0(){return B.v2(this.b,this.a.d,"earth")},
$S:0}
B.eeX.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=new C.av(e.b,e.d)
p.fy=o
x=p.r
w=p.w
v=p.x
u=p.y
t=p.gYD()
s=p.z
r=y.p
o=C.a([C.aA(A.c_,C.b5(q,q,q,new B.bl2(x,w,v,u,t*s,s,p.fx,p.CW,p.cx,p.cy,p.dy,p.fr,q),o),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.eeK(p),new B.eeL(p),new B.eeM(p),q,q,q,q,q,q,q,new B.eeN(p),q,q,q,!1,A.a4)],r)
if(p.r==null&&!p.k1)o.push(D.bh9)
if(p.r==null&&p.k1)o.push(C.at(new C.C(A.q3,C.w(C.a([D.c8e,A.T,D.hhE,A.aj,D.h9i,A.az,C.dg(A.vO,q,A.BO,p.gc9U(),q)],r),A.l,q,A.e,A.P,0,A.p),q),q,q,q))
x=this.b
if(x!=null)o.push(C.ao(8,p.cju(x),q,q,10,10,q,q))
return new C.dW(new C.am(A.a0,q,A.b7,A.t,o,q),p.d)},
$S:229}
B.eeL.prototype={
$1(d){var x=this.a
x.dx=!0
x.go=x.z
x.at=x.ax=x.ay=null},
$S:270}
B.eeM.prototype={
$1(d){var x,w,v=this.a
if(d.w>=2)v.z=A.h.D(v.go*d.d,0.8,16)
else{x=57.2958/(v.gYD()*v.z)
w=d.a
v.y=v.y-w.a*x
v.x=A.h.D(v.x+w.b*x,-85,85)}},
$S:220}
B.eeK.prototype={
$1(d){var x,w,v=this.a
v.dx=!1
x=57.2958/(v.gYD()*v.z)
w=d.a.a
v.Q=A.h.D(-w.a*x,-160,160)
v.as=A.h.D(w.b*x,-100,100)},
$S:773}
B.eeN.prototype={
$1(d){var x=this.a,w=x.cjx(d.b)
if(w!=null)x.l(new B.eeE(x,w))
else x.l(new B.eeF(x))},
$S:55}
B.eeE.prototype={
$0(){return this.a.aEQ(this.b)},
$S:0}
B.eeF.prototype={
$0(){return this.a.fx=null},
$S:0}
B.eeY.prototype={
$0(){var x=this.a
x.e.bM(0,A.ck)
x.l(new B.eeJ(x,this.b))},
$S:0}
B.eeJ.prototype={
$0(){var x=this.a
x.id=D.a8a
x.aEQ(this.b)},
$S:0}
B.ef1.prototype={
$0(){var x=this.a
return x.l(new B.eeV(x))},
$S:0}
B.eeV.prototype={
$0(){var x=this.a
x.fx=null
x.ay0(15,x.y,1)},
$S:0}
B.ef2.prototype={
$0(){var x=this.a
return x.l(new B.eeU(x,this.b))},
$S:0}
B.eeU.prototype={
$0(){var x=this.b.b
return this.a.ay0(x.a,x.b,x.c)},
$S:0}
B.ef3.prototype={
$0(){var x=this.a,w=x.r
if(w!=null)x.l(new B.eeT(x,w))},
$S:0}
B.eeT.prototype={
$0(){var x=this.b.a
return this.a.aEQ(x[A.cX.aw(x.length)])},
$S:0}
B.ef4.prototype={
$1(d){var x=this.a
return x.l(new B.eeS(x,d))},
$S:6}
B.eeS.prototype={
$0(){var x=this.a
x.ay=null
x.z=this.b},
$S:0}
B.ef5.prototype={
$1(d){var x=this.a
return x.l(new B.eeR(x,d))},
$S:6}
B.eeR.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.ef6.prototype={
$1(d){var x=this.a
return x.l(new B.eeQ(x,d))},
$S:6}
B.eeQ.prototype={
$0(){return this.a.fr=this.b},
$S:0}
B.ef7.prototype={
$0(){var x=this.a
return x.l(new B.eeP(x))},
$S:0}
B.eeP.prototype={
$0(){var x=this.a
return x.ch=!x.ch},
$S:0}
B.ef8.prototype={
$0(){var x=this.a
return x.l(new B.eeO(x))},
$S:0}
B.eeO.prototype={
$0(){var x=this.a
return x.CW=!x.CW},
$S:0}
B.eeZ.prototype={
$0(){var x=this.a
return x.l(new B.eeI(x))},
$S:0}
B.eeI.prototype={
$0(){var x=this.a
return x.cx=!x.cx},
$S:0}
B.ef_.prototype={
$0(){var x=this.a
return x.l(new B.eeH(x))},
$S:0}
B.eeH.prototype={
$0(){var x=this.a
return x.cy=!x.cy},
$S:0}
B.ef0.prototype={
$0(){var x=this.a
return x.l(new B.eeG(x))},
$S:0}
B.eeG.prototype={
$0(){var x=this.a
return x.db=!x.db},
$S:0}
B.ees.prototype={
$2(d,e){var x=null
return C.E(C.w(C.a([C.c(d,x,x,x,x,x,x,D.aYR,x,x,x),A.rY,C.c(e,x,2,A.a2,x,x,x,A.XL,x,x,x)],y.p),A.B,x,A.e,A.i,0,A.p),1)},
$S:108}
B.eer.prototype={
$0(){var x=this.a
return x.l(new B.eeq(x))},
$S:0}
B.eeq.prototype={
$0(){return this.a.fx=null},
$S:0}
B.dtB.prototype={
$0(){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,this.c,x,x,x,x,x,x,x,x,this.b,x,x,A.C,x,x,!0,x,x,x,x,x,D.dmP,x,x),this.a),A.a8,A.ca,x,A.e6,A.cb)
w.eO()
return w},
$S:280}
B.dtC.prototype={
$2(d,e){var x,w,v,u=this,t=Math.sin(d),s=Math.cos(d),r=e-u.a,q=Math.sin(r),p=Math.cos(r)
r=u.b
x=u.c
if(r*t+x*s*p<0)return null
w=u.d
v=u.e
return new C.m(w.a+v*s*q,w.b-v*(x*t-r*s*p))},
$S:2078}
B.fG4.prototype={
$0(){return D.e9V},
$S:z+7}
B.fG5.prototype={
$0(){return D.eyM},
$S:z+8}
B.fG6.prototype={
$0(){return D.e9X},
$S:z+9}
B.fG7.prototype={
$0(){return D.e02},
$S:z+10}
B.fG8.prototype={
$0(){return D.e9U},
$S:z+11}
B.fG9.prototype={
$0(){return D.ewT},
$S:z+12}
B.fGa.prototype={
$0(){return D.ewR},
$S:z+13}
B.f1Z.prototype={
$1(d){},
$S:z+1}
B.f2_.prototype={
$1(d){},
$S:75}
B.f1W.prototype={
$0(){return C.a6(this.a,!1).hU()},
$S:0}
B.f1X.prototype={
$0(){var x=this.a
return x.l(new B.f1V(x))},
$S:0}
B.f1V.prototype={
$0(){var x=this.a
return x.d=A.n.F(x.gaYc()+1,16)},
$S:0}
B.f1Y.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=(e.b-20)/3,l=y.p,k=C.a([],l)
for(x=$.i1y(),w=m*1.15,v=y.O,u=0;u<7;++u){t=x[u]
s=Math.max(w,140)
r=new C.aO(18,18)
q=t.d
p=new C.ax(q.j(0.5),1,A.r,-1)
o=C.a([q.j(0.28),D.bxd],v)
k.push(C.aA(n,C.q(n,C.w(C.a([C.V(t.c,q,n,n,n,30),A.N,C.c(t.a,n,2,n,n,n,n,D.fU3,A.K,n,n),A.cR,C.c(t.b,n,2,n,n,n,n,D.fZL,A.K,n,n)],l),A.l,n,A.ba,A.i,0,A.p),A.f,n,n,new C.p(n,n,new C.bE(p,p,p,p),new C.bc(r,r,r,r),n,new C.a7(A.ax,A.aC,A.w,o,n,n),A.m),n,s,n,n,A.ct,n,n,m),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new B.f1U(d,t),n,n,n,n,n,n,!1,A.a4))}return C.bV(A.fM,k,A.bp,n,10,10)},
$S:177}
B.f1U.prototype={
$0(){return C.a6(this.a,!1).c8(C.e5(new B.f1T(this.b),!1,null,y.H))},
$S:0}
B.f1T.prototype={
$1(d){return this.a.e.$0()},
$S:43}
B.eVl.prototype={
$0(){var x=this.a
x.Q=x.z=this.b
if(x.w<2.2)x.w=2.6},
$S:0}
B.eVw.prototype={
$0(){return B.v2(this.b,this.a.d,"solar-system")},
$S:0}
B.eVx.prototype={
$2(d,e){var x,w=null,v=this.a,u=new C.av(e.b,e.d)
v.ch=u
u=C.a([C.aA(A.c_,C.b5(w,w,w,new B.by7(v,w),u),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.eVt(v),new B.eVu(v),w,w,w,w,w,w,w,new B.eVv(v),w,w,w,!1,A.a4)],y.p)
x=this.b
if(x!=null)u.push(C.ao(8,v.cjz(x),w,w,10,10,w,w))
return new C.dW(new C.am(A.a0,w,A.b7,A.t,u,w),v.d)},
$S:229}
B.eVt.prototype={
$1(d){var x=this.a
x.y=x.w
x.Q=null},
$S:270}
B.eVu.prototype={
$1(d){var x=this.a
if(d.w>=2)x.w=A.h.D(x.y*d.d,0.5,9)
else x.x=x.x.a6(0,d.a)},
$S:220}
B.eVv.prototype={
$1(d){var x=this.a,w=x.cjC(d.b)
if(w!=null)x.b5v(w)},
$S:55}
B.eVy.prototype={
$0(){var x=this.a
return x.l(new B.eVs(x))},
$S:0}
B.eVs.prototype={
$0(){var x=this.a
x.z=x.Q=null
x.x=A.J
x.w=1},
$S:0}
B.eVz.prototype={
$0(){return this.a.b5v(this.b)},
$S:0}
B.eVA.prototype={
$1(d){var x=this.a
return x.l(new B.eVr(x,d))},
$S:6}
B.eVr.prototype={
$0(){return this.a.r=Math.exp(this.b*Math.log(3651))-1},
$S:0}
B.eVB.prototype={
$1(d){var x=this.a
return x.l(new B.eVq(x,d))},
$S:6}
B.eVq.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.eVC.prototype={
$0(){var x=this.a
return x.l(new B.eVp(x))},
$S:0}
B.eVp.prototype={
$0(){var x=this.a
return x.as=!x.as},
$S:0}
B.eVD.prototype={
$0(){var x=this.a
return x.l(new B.eVo(x))},
$S:0}
B.eVo.prototype={
$0(){var x=this.a
return x.at=!x.at},
$S:0}
B.eVE.prototype={
$0(){var x=this.a
return x.l(new B.eVn(x))},
$S:0}
B.eVn.prototype={
$0(){var x=this.a
return x.ax=!x.ax},
$S:0}
B.eVF.prototype={
$0(){var x=this.a
return x.l(new B.eVm(x))},
$S:0}
B.eVm.prototype={
$0(){var x=this.a
return x.ay=!x.ay},
$S:0}
B.eVk.prototype={
$1(d){var x
if(d>=730){x=d>8000?0:1
x=A.h.a1(d/365.25,x)+" Earth years"}else x=A.h.a1(d,0)+" Earth days"
return x},
$S:258}
B.eVj.prototype={
$2(d,e){var x=null
return C.E(C.w(C.a([C.c(d,x,x,x,x,x,x,D.aYR,x,x,x),A.rY,C.c(e,x,2,A.a2,x,x,x,A.XL,x,x,x)],y.p),A.B,x,A.e,A.i,0,A.p),1)},
$S:108}
B.eVi.prototype={
$0(){var x=this.a
return x.l(new B.eVh(x))},
$S:0}
B.eVh.prototype={
$0(){var x=this.a
x.Q=x.z=null},
$S:0}
B.fn6.prototype={
$0(){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,this.c,x,x,x,x,x,x,x,x,this.b,x,x,A.C,x,x,!0,x,x,x,x,x,K.U1,x,x),this.a),A.a8,A.ca,x,A.e6,A.cb)
w.eO()
return w},
$S:280}
B.fn7.prototype={
$1(d){return d.c>0},
$S:z+2}
B.fn8.prototype={
$1(d){return d.c>0},
$S:z+2}
B.efc.prototype={
$0(){},
$S:0}
B.efF.prototype={
$1(d){return d!=null},
$S:485}
B.efr.prototype={
$0(){var x=this.a
return x.l(new B.efi(x,this.b))},
$S:0}
B.efi.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
B.efs.prototype={
$0(){var x=this.a
return x.l(new B.efh(x))},
$S:0}
B.efh.prototype={
$0(){return this.a.f=!1},
$S:0}
B.eft.prototype={
$0(){var x=this.a
return x.l(new B.efq(x))},
$S:0}
B.efq.prototype={
$0(){return this.a.f=!0},
$S:0}
B.efx.prototype={
$0(){var x=this.a
return x.l(new B.efp(x))},
$S:0}
B.efp.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
B.efy.prototype={
$1(d){var x=this.a
return x.l(new B.efo(x,d))},
$S:6}
B.efo.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.efz.prototype={
$0(){var x=this.a
return x.l(x.gcHS())},
$S:0}
B.efA.prototype={
$1(d){var x=this.a
return x.l(new B.efn(x,d))},
$S:6}
B.efn.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.efB.prototype={
$1(d){var x=this.a
return x.l(new B.efm(x,d))},
$S:6}
B.efm.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.efC.prototype={
$1(d){var x=this.a
return x.l(new B.efl(x,d))},
$S:6}
B.efl.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.efD.prototype={
$1(d){var x=this.a
return x.l(new B.efk(x,d))},
$S:6}
B.efk.prototype={
$0(){return this.a.ch=this.b},
$S:0}
B.efE.prototype={
$0(){var x=this.a
return x.l(new B.efj(x))},
$S:0}
B.efj.prototype={
$0(){return this.a.ay=4},
$S:0}
B.efu.prototype={
$0(){var x=this.a
return x.l(new B.efg(x))},
$S:0}
B.efg.prototype={
$0(){return this.a.ay=7.67},
$S:0}
B.efv.prototype={
$0(){var x=this.a
return x.l(new B.eff(x))},
$S:0}
B.eff.prototype={
$0(){return this.a.ay=9},
$S:0}
B.efw.prototype={
$0(){var x=this.a
return x.l(new B.efe(x))},
$S:0}
B.efe.prototype={
$0(){return this.a.ay=11.3},
$S:0}
B.efb.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a1.b/5,g=a1.d,f=g-60,e=y.p,d=C.a([C.bS(0,new C.bP(new C.p(D.bvn,i,i,C.o(20),i,i,A.m),A.bn,i,i),0,0,0)],e)
for(x=this.a,w=x.as,v=y.V,u=h/2,g-=f,t=f-54-22,s=x.z,r=0;r<5;++r){q=r*h
p=D.AR[r]
o=C.b1(p.d)
p=C.w(C.a([C.c(p.a,i,i,i,i,i,i,new C.H(!0,o,i,i,i,i,12.5,A.u,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),C.c(C.v(D.AR[r].b)+" m/s\xb2",i,i,i,i,i,i,D.fZ0,i,i,i)],e),A.l,i,A.e,A.i,0,A.p)
o=q+u
n=C.q(i,i,A.f,A.dA,i,i,i,i,i,i,i,i,i,1)
m=s[r]
l=x.f?C.V(L.DS,C.b1(D.AR[r].d),i,i,i,22):C.q(i,i,A.f,i,i,new C.p(C.b1(D.AR[r].d),i,i,i,C.a([new C.ac(0,A.G,C.b1(D.AR[r].d).j(0.6),A.J,10)],v),i,A.a6),i,22,i,i,i,i,i,22)
k=C.q(i,i,A.f,C.b1(D.AR[r].d).j(0.6),i,i,i,3,i,A.fF,i,i,i,i)
j=w[r]
if(j==null)j=x.x?"\u2026":"\u2014"
else j=A.h.a1(j,2)+" s"
j=C.c(j,i,i,i,i,i,i,A.uI,i,i,i)
A.d.u(d,C.a([new C.cS(q,8,i,i,h,i,p,i),new C.cS(o-0.5,54,i,g,i,i,n,i),new C.cS(o-11,54+t*(m/20),i,i,i,i,l,i),new C.cS(q,i,i,8,h,i,C.w(C.a([k,A.at,j,C.c(w[r]==null?"":"to land",i,i,i,i,i,i,D.fQo,i,i,i)],e),A.l,i,A.e,A.i,0,A.p),i)],e))}if(!x.x&&A.d.cE(w,new B.efa()))d.push(D.bhB)
return new C.am(A.a0,i,A.ac,A.t,d,i)},
$S:65}
B.efa.prototype={
$1(d){return d==null},
$S:485}
B.efd.prototype={
$2(d,e){var x,w=null,v=this.a,u=this.b,t=u.b,s=v.at*t/9.81,r=A.h.D(Math.log(s+1)/Math.log(v.at*274/9.81+1),0.02,1),q=C.o(8)
q=C.q(w,w,A.f,w,w,new C.p(A.c.j(0.05),w,w,q,w,w,A.m),w,26,w,w,w,w,w,w)
u=u.c
u=C.cY(w,w,w,w,A.b0,new C.p(w,w,w,C.o(8),w,new C.a7(A.a5,A.a9,A.w,C.a([C.b1(u).j(0.9),C.b1(u).j(0.4)],y.O),w,w),A.m),A.ig,w,26,w,w,w,w,w,e.b*r)
x=s<100?A.h.a1(s,1):B.Ic(s)
v=v.ax*9.81/t
v=v<10?A.h.a1(v,2):A.h.a1(v,0)
return new C.am(A.a0,w,A.ac,A.t,C.a([q,u,C.ao(w,C.c(x+" kg  \xb7  jump "+v+" m",w,w,w,w,w,w,D.fX9,w,w,w),w,w,8,w,4,w)],y.p),w)},
$S:65}
B.ef9.prototype={
$2(d,e){var x,w=null,v=e.b,u=e.d,t=Math.min(v,u),s=this.a,r=s.ch,q=s.cx,p=s.db,o=s.CW||p.length!==0
o=C.b5(w,w,w,new B.bg6(new C.m(v/2,u/2+u*0.05),t*0.18/6371*(2/r),q,p,o,w),A.aA)
p=A.v.j(0.55)
q=C.o(14)
r=C.K(A.bz,A.r,1)
v=s.dx
u=v.length===0?"Set a speed and press Fire!":v
if(A.a.q(v,"forever")||A.a.q(v,"again"))v=A.bf
else v=A.a.q(v,"escapes")?A.aH:A.c
v=C.c(u,w,w,w,w,w,w,C.l(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
u=A.h.a1(Math.sqrt(58.86870477034412),1)
t=A.h.a1(Math.sqrt(117.73740954068823),1)
s=s.CW?"  Height now: "+B.Ic(A.h.D(s.cx.gcD()-6371,0,9e9))+" km":""
x=y.p
return new C.am(A.a0,w,A.b7,A.t,C.a([o,C.ao(w,C.q(w,C.w(C.a([v,A.bs,C.c("Circular orbit here: "+u+" km/s.  Escape speed: "+t+" km/s."+s,w,w,w,w,w,w,I.b_M,w,w,w)],x),A.B,w,A.e,A.P,0,A.p),A.f,w,w,new C.p(p,w,r,q,w,w,A.m),w,w,w,w,A.bS,w,w,w),w,w,12,12,8,w)],x),w)},
$S:65}
B.eNM.prototype={
$0(){return B.v2(this.b,this.a.d,"size-compare")},
$S:0}
B.eNN.prototype={
$0(){var x=this.a
return x.l(new B.eNL(x,this.b))},
$S:0}
B.eNL.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.eNO.prototype={
$0(){var x=this.a
return x.l(new B.eNK(x,this.b))},
$S:0}
B.eNK.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.flf.prototype={
$3(d,e,f){var x,w,v=this.a
$.U()
x=C.M()
x.r=f.j(0.2).gp(0)
x.y=new C.h5(A.G,Math.max(2,e*0.18))
v.P(d,e*1.12,x)
x=C.M()
w=C.ap(f,A.v,0.6)
w.toString
x.san(new C.bX(O.C8,0.5,A.w,null,0,C.a([A.c,f,w],y.O),T.TA,null).aB(0,C.c0(d,e)))
v.P(d,e,x)},
$S:2079}
B.dWw.prototype={
$1(d){return d.e<=0},
$S:z+14}
B.dWk.prototype={
$1(d){return d.b},
$S:z+15}
B.dWl.prototype={
$0(){return B.v2(this.b,this.a.d,"black-hole")},
$S:0}
B.dWm.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=new C.av(e.b,e.d)
q.Q=p
p=C.aA(A.c_,C.b5(r,r,r,new B.bft(q,r),p),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.dWi(q),r,r,r,r,r,r,r,r,r,new B.dWj(q),r,r,r,r,!1,A.a4)
x=A.v.j(0.55)
w=C.o(14)
v=C.K(A.bz,A.r,1)
u=q.r
if(u<1000)u=A.h.a1(u,u<10?1:0)+" Suns"
else u=B.fVE(u)+" Suns"
u=q.aiB("MASS",u)
t=2.953*q.r
s=y.p
s=C.a([p,C.ao(r,C.q(r,C.A(C.a([u,q.aiB("EDGE WIDTH",(t<100?A.h.a1(t,1):B.Ic(t))+" km"),q.aiB("TIME",A.h.a1(this.b*100,0)+"%"),q.aiB("EATEN",""+q.as)],s),A.l,r,A.e,A.i,0,r,r),A.f,r,r,new C.p(x,r,v,w,r,r,A.m),r,r,r,r,A.bS,r,r,r),r,r,10,10,8,r)],s)
if(q.z.length===0&&q.as===0)s.push(D.eRZ)
return new C.dW(new C.am(A.a0,r,A.b7,A.t,s,r),q.d)},
$S:229}
B.dWj.prototype={
$1(d){return this.a.b5w(d.b)},
$S:24}
B.dWi.prototype={
$1(d){if(A.cX.ai()<0.12)this.a.b5w(d.b)},
$S:19}
B.dWo.prototype={
$1(d){var x=this.a
return x.l(new B.dWh(x,d))},
$S:6}
B.dWh.prototype={
$0(){return this.a.r=Math.max(3,Math.exp(this.b*Math.log(1e10)))},
$S:0}
B.dWp.prototype={
$0(){var x=this.a
return x.l(new B.dWg(x))},
$S:0}
B.dWg.prototype={
$0(){return this.a.r=10},
$S:0}
B.dWq.prototype={
$0(){var x=this.a
return x.l(new B.dWf(x))},
$S:0}
B.dWf.prototype={
$0(){return this.a.r=21},
$S:0}
B.dWr.prototype={
$0(){var x=this.a
return x.l(new B.dWe(x))},
$S:0}
B.dWe.prototype={
$0(){return this.a.r=43e5},
$S:0}
B.dWs.prototype={
$0(){var x=this.a
return x.l(new B.dWd(x))},
$S:0}
B.dWd.prototype={
$0(){return this.a.r=65e8},
$S:0}
B.dWt.prototype={
$0(){var x=this.a
return x.l(new B.dWc(x))},
$S:0}
B.dWc.prototype={
$0(){var x=this.a
return x.w=!x.w},
$S:0}
B.dWu.prototype={
$0(){var x=this.a
return x.l(new B.dWb(x))},
$S:0}
B.dWb.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.dWv.prototype={
$0(){var x=this.a
return x.l(new B.dWa(x))},
$S:0}
B.dWa.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.dWn.prototype={
$0(){var x=this.a
return x.l(new B.dW9(x))},
$S:0}
B.dW9.prototype={
$0(){var x=this.a
A.d.a7(x.z)
x.as=0},
$S:0}
B.edT.prototype={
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
e[s]=new C.m(q,j)
r=d[s]
d[s]=new C.m(r.a+q*t,r.b+j*t)}},
$S:2080}
B.edJ.prototype={
$0(){return B.v2(this.b,this.a.d,"galaxy")},
$S:0}
B.edK.prototype={
$0(){var x=this.a
return x.l(new B.edI(x,this.b))},
$S:0}
B.edI.prototype={
$0(){var x,w=this.a
w.ch=!1
x=this.b.a
w.Q=x
w.w=x==="barred"?1:0
w.a27()},
$S:0}
B.edL.prototype={
$0(){var x=this.a
return x.l(new B.edH(x))},
$S:0}
B.edH.prototype={
$0(){var x=this.a
if(x.Q==="elliptical"){x.Q="spiral"
x.a27()}x.cHJ()},
$S:0}
B.edM.prototype={
$1(d){var x=this.a
return x.l(new B.edG(x,d))},
$S:6}
B.edG.prototype={
$0(){var x=this.a
x.f=A.h.S(this.b)
x.a27()},
$S:0}
B.edN.prototype={
$1(d){var x=this.a
return x.l(new B.edF(x,d))},
$S:6}
B.edF.prototype={
$0(){var x=this.a
x.r=this.b
x.a27()},
$S:0}
B.edO.prototype={
$1(d){var x=this.a
return x.l(new B.edE(x,d))},
$S:6}
B.edE.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.edP.prototype={
$1(d){var x=this.a
return x.l(new B.edD(x,d))},
$S:6}
B.edD.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.edQ.prototype={
$0(){var x=this.a
return x.l(new B.edC(x))},
$S:0}
B.edC.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.edR.prototype={
$0(){var x=this.a
return x.l(new B.edB(x))},
$S:0}
B.edB.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
B.edS.prototype={
$0(){var x=this.a
return x.l(new B.edA(x))},
$S:0}
B.edA.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.dqL.prototype={
$6(d,e,f,g,h,i){return g.a6(0,new C.m((d*Math.cos(h)-e*Math.sin(h))*i,(d*Math.sin(h)+e*Math.cos(h))*i*this.a-f*i*0.9))},
$S:2081}
B.eKO.prototype={
$0(){return B.v2(this.b,this.a.d,"seasons-moon")},
$S:0}
B.eKP.prototype={
$0(){var x=this.a
return x.l(new B.eKN(x))},
$S:0}
B.eKN.prototype={
$0(){return this.a.f="seasons"},
$S:0}
B.eKQ.prototype={
$0(){var x=this.a
return x.l(new B.eKM(x))},
$S:0}
B.eKM.prototype={
$0(){return this.a.f="moon"},
$S:0}
B.eKR.prototype={
$0(){var x=this.a
return x.l(new B.eKL(x))},
$S:0}
B.eKL.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.eKS.prototype={
$0(){var x=this.a
return x.l(new B.eKK(x))},
$S:0}
B.eKK.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
B.eKT.prototype={
$1(d){var x=this.a
return x.l(new B.eKJ(x,d))},
$S:6}
B.eKJ.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.eKU.prototype={
$1(d){var x=this.a
return x.l(new B.eKI(x,d))},
$S:6}
B.eKI.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.eKV.prototype={
$1(d){var x=this.a
return x.l(new B.eKH(x,d))},
$S:6}
B.eKH.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.eKW.prototype={
$1(d){var x=this.a
return x.l(new B.eKG(x,d))},
$S:6}
B.eKG.prototype={
$0(){return this.a.y=this.b},
$S:0};(function aliases(){var x=B.aQN.prototype
x.bE2=x.t
x=B.aIO.prototype
x.bAq=x.t
x=B.aQa.prototype
x.bDq=x.t
x=B.aQb.prototype
x.bDr=x.t
x=B.aQc.prototype
x.bDs=x.t
x=B.aQJ.prototype
x.bDZ=x.t
x=B.aQM.prototype
x.bE1=x.t
x=B.aPI.prototype
x.bCW=x.t
x=B.aQ8.prototype
x.bDn=x.t
x=B.aQH.prototype
x.bDX=x.t})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.avC.prototype,"gcjs","cjt",0)
x(v,"gcXH","a7n",4)
x(v=B.aHD.prototype,"gc9U","b1D",0)
w(v,"gcjv","cjw",5)
x(v,"gbXo","bXp",0)
x(v=B.aHE.prototype,"gcHS","cHT",0)
x(v,"gcjA","cjB",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(C.aG,[B.bri,B.RT,B.o3,B.ck8,B.fzb,B.adR,B.adS,B.w8,B.R0,B.z3,B.R_,B.bA5,B.Rz,B.ahI])
w(C.af,[B.Yq,B.YC,B.Xx,B.YF,B.Yp,B.Xy,B.Yi,B.WA,B.Xv,B.Yd])
w(C.ai,[B.aQN,B.aIO,B.aQa,B.bqB,B.aQM,B.aQc,B.aQJ,B.aPI,B.aQ8,B.aQH])
v(B.bqp,B.aQN)
w(C.ht,[B.eW5,B.eW3,B.eVS,B.eVW,B.eVR,B.eVX,B.eVY,B.eW1,B.hku,B.cGa,B.h5x,B.cka,B.ck9,B.fKQ,B.fKR,B.ha6,B.crj,B.cr8,B.crg,B.eeB,B.eeC,B.eev,B.eeu,B.eeL,B.eeM,B.eeK,B.eeN,B.ef4,B.ef5,B.ef6,B.f1Z,B.f2_,B.f1T,B.eVt,B.eVu,B.eVv,B.eVA,B.eVB,B.eVk,B.fn7,B.fn8,B.efF,B.efy,B.efA,B.efB,B.efC,B.efD,B.efa,B.flf,B.dWw,B.dWk,B.dWj,B.dWi,B.dWo,B.edT,B.edM,B.edN,B.edO,B.edP,B.dqL,B.eKT,B.eKU,B.eKV,B.eKW])
w(C.j1,[B.eW4,B.eVH,B.eVG,B.eVQ,B.eVZ,B.eVP,B.eW_,B.eVO,B.eW0,B.eVN,B.eVM,B.eW2,B.eVL,B.eVT,B.eVK,B.eVU,B.eVJ,B.eVV,B.eVI,B.cGb,B.cGc,B.hkt,B.cG7,B.cG6,B.cGd,B.cG8,B.cG9,B.fEr,B.hbp,B.crn,B.cri,B.crh,B.crk,B.crl,B.crm,B.cr6,B.cr9,B.cra,B.cr5,B.crb,B.cr4,B.crc,B.cr3,B.crd,B.cr2,B.cre,B.cr1,B.crf,B.cr0,B.eeA,B.eez,B.eey,B.eeD,B.eew,B.eex,B.eet,B.eeW,B.eeE,B.eeF,B.eeY,B.eeJ,B.ef1,B.eeV,B.ef2,B.eeU,B.ef3,B.eeT,B.eeS,B.eeR,B.eeQ,B.ef7,B.eeP,B.ef8,B.eeO,B.eeZ,B.eeI,B.ef_,B.eeH,B.ef0,B.eeG,B.eer,B.eeq,B.dtB,B.fG4,B.fG5,B.fG6,B.fG7,B.fG8,B.fG9,B.fGa,B.f1W,B.f1X,B.f1V,B.f1U,B.eVl,B.eVw,B.eVy,B.eVs,B.eVz,B.eVr,B.eVq,B.eVC,B.eVp,B.eVD,B.eVo,B.eVE,B.eVn,B.eVF,B.eVm,B.eVi,B.eVh,B.fn6,B.efc,B.efr,B.efi,B.efs,B.efh,B.eft,B.efq,B.efx,B.efp,B.efo,B.efz,B.efn,B.efm,B.efl,B.efk,B.efE,B.efj,B.efu,B.efg,B.efv,B.eff,B.efw,B.efe,B.eNM,B.eNN,B.eNL,B.eNO,B.eNK,B.dWl,B.dWh,B.dWp,B.dWg,B.dWq,B.dWf,B.dWr,B.dWe,B.dWs,B.dWd,B.dWt,B.dWc,B.dWu,B.dWb,B.dWv,B.dWa,B.dWn,B.dW9,B.edJ,B.edK,B.edI,B.edL,B.edH,B.edG,B.edF,B.edE,B.edD,B.edQ,B.edC,B.edR,B.edB,B.edS,B.edA,B.eKO,B.eKP,B.eKN,B.eKQ,B.eKM,B.eKR,B.eKL,B.eKS,B.eKK,B.eKJ,B.eKI,B.eKH,B.eKG])
w(C.mm,[B.bya,B.bd_,B.bl2,B.by7,B.bg6,B.bxF,B.bft,B.bkU,B.bwR])
w(C.aw,[B.bc6,B.e7,B.fm,B.bc7,B.fQ,B.GF])
w(C.j2,[B.hbq,B.hbr,B.cr7,B.eeX,B.ees,B.dtC,B.f1Y,B.eVx,B.eVj,B.efb,B.efd,B.ef9,B.dWm])
v(B.avC,B.aIO)
v(B.aQb,B.aQa)
v(B.aHD,B.aQb)
v(B.bDG,B.aQM)
v(B.bqo,B.bDG)
v(B.bDr,B.aQc)
v(B.aHE,B.bDr)
v(B.bDE,B.aQJ)
v(B.bql,B.bDE)
v(B.bDi,B.aPI)
v(B.boW,B.bDi)
v(B.bDq,B.aQ8)
v(B.bpr,B.bDq)
v(B.bDD,B.aQH)
v(B.bqk,B.bDD)
x(B.aQN,C.cm)
x(B.aIO,C.cm)
x(B.aQa,C.cm)
x(B.aQb,B.o3)
x(B.aQc,C.cm)
x(B.bDr,B.o3)
x(B.aQJ,C.cm)
x(B.bDE,B.o3)
x(B.aQM,C.cm)
x(B.bDG,B.o3)
x(B.aPI,C.cm)
x(B.bDi,B.o3)
x(B.aQ8,C.cm)
x(B.bDq,B.o3)
x(B.aQH,C.cm)
x(B.bDD,B.o3)})()
C.jk(b.typeUniverse,JSON.parse('{"Yq":{"af":[],"x":[]},"bqp":{"ai":["Yq"]},"bya":{"aC":[]},"bc6":{"aw":[],"x":[]},"e7":{"aw":[],"x":[]},"fm":{"aw":[],"x":[]},"bc7":{"aw":[],"x":[]},"fQ":{"aw":[],"x":[]},"GF":{"aw":[],"x":[]},"YC":{"af":[],"x":[]},"bd_":{"aC":[]},"avC":{"ai":["YC"]},"Xx":{"af":[],"x":[]},"aHD":{"ai":["Xx"]},"bl2":{"aC":[]},"YF":{"af":[],"x":[]},"bqB":{"ai":["YF"]},"Yp":{"af":[],"x":[]},"Xy":{"af":[],"x":[]},"Yi":{"af":[],"x":[]},"bqo":{"ai":["Yp"]},"by7":{"aC":[]},"aHE":{"ai":["Xy"]},"bg6":{"aC":[]},"bql":{"ai":["Yi"]},"bxF":{"aC":[]},"WA":{"af":[],"x":[]},"Xv":{"af":[],"x":[]},"Yd":{"af":[],"x":[]},"boW":{"ai":["WA"]},"bft":{"aC":[]},"bpr":{"ai":["Xv"]},"bkU":{"aC":[]},"bqk":{"ai":["Yd"]},"bwR":{"aC":[]}}'))
C.Sd(b.typeUniverse,JSON.parse('{"o3":1}'))
var y=(function rtii(){var x=C.as
return{I:x("vq"),V:x("N<ac>"),O:x("N<u>"),l:x("N<Ch>"),y:x("N<ah<Ch>>"),f:x("N<ah<ah<F>>>"),b:x("N<ah<F>>"),x:x("N<ah<G>>"),g:x("N<m>"),E:x("N<yL>"),v:x("N<h7>"),L:x("N<+(n,n)>"),c:x("N<+(n,n,a_)>"),S:x("N<d5>"),s:x("N<n>"),X:x("N<L6>"),h:x("N<adR>"),a:x("N<dG>"),p:x("N<x>"),u:x("N<ln>"),A:x("N<Rz>"),Z:x("N<RT>"),G:x("N<bri>"),q:x("N<ahI>"),n:x("N<F>"),t:x("N<G>"),z:x("cB<ai<af>>"),j:x("ah<@>"),d:x("a9<n,@>"),m:x("it"),P:x("cs"),U:x("adS"),D:x("dG"),J:x("l7"),w:x("P"),i:x("F"),r:x("G"),W:x("oE?"),B:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bh9=new C.cq(A.z,null,null,A.aie,null)
D.hkV=new C.D("Press Drop! and watch them fall from 20 metres.",null,A.jQ,null,A.K,null,null,null,null,null,null,null)
D.eL_=new C.C(A.oc,D.hkV,null)
D.bhB=new C.cq(A.z,null,null,D.eL_,null)
D.h_9=new C.H(!0,A.jY,null,null,null,null,18,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hq1=new C.D("Draw anywhere",null,D.h_9,null,null,null,null,null,null,null,null,null)
D.bhG=new C.cq(A.z,null,null,D.hq1,null)
D.bkk=new C.u(1,0.8509803921568627,1,0.8941176470588236,A.q)
D.bkT=new C.u(1,0.00784313725490196,0.0196078431372549,0.06274509803921569,A.q)
D.a_p=new C.u(0.9333333333333333,0.06666666666666667,0.07450980392156863,0.09411764705882353,A.q)
D.blX=new C.u(1,0.08627450980392157,0.08627450980392157,0.11372549019607843,A.q)
D.bm1=new C.u(1,0.11764705882352941,0.11764705882352941,0.14901960784313725,A.q)
D.bmn=new C.u(1,0.24705882352941178,0.11372549019607843,0.2901960784313726,A.q)
D.bnh=new C.u(1,0.4196078431372549,0.17647058823529413,0.3607843137254902,A.q)
D.bp6=new C.u(1,0.043137254901960784,0.03137254901960784,0.12549019607843137,A.q)
D.bpn=new C.u(1,0.3568627450980392,0.6901960784313725,0.9607843137254902,A.q)
D.CL=new C.u(1,0.0196078431372549,0.023529411764705882,0.043137254901960784,A.q)
D.bs8=new C.u(1,0.027450980392156862,0.027450980392156862,0.043137254901960784,A.q)
D.bsp=new C.u(1,1,0.8235294117647058,0.47843137254901963,A.q)
D.bsu=new C.u(1,0.984313725490196,0.6509803921568628,0.8509803921568627,A.q)
D.buO=new C.u(1,0.043137254901960784,0.10588235294117647,0.2,A.q)
D.buS=new C.u(1,0.00784313725490196,0.00784313725490196,0.01568627450980392,A.q)
D.bvn=new C.u(1,0.043137254901960784,0.050980392156862744,0.07058823529411765,A.q)
D.bvC=new C.u(0.4,1,0.8901960784313725,0.6392156862745098,A.q)
D.Hq=new C.u(1,0.043137254901960784,0.043137254901960784,0.06274509803921569,A.q)
D.ama=new C.u(1,0.0784313725490196,0.0392156862745098,0.13333333333333333,A.q)
D.bxd=new C.u(1,0.043137254901960784,0.050980392156862744,0.0784313725490196,A.q)
D.bxh=new C.u(1,0.01568627450980392,0.01568627450980392,0.0392156862745098,A.q)
D.bxA=new C.u(1,0.00784313725490196,0.043137254901960784,0.0196078431372549,A.q)
D.bxL=new C.u(1,1,0.9686274509803922,0.6980392156862745,A.q)
D.amF=new C.u(1,0.054901960784313725,0.22745098039215686,0.4196078431372549,A.q)
D.byK=new C.u(1,0.7490196078431373,0.8431372549019608,1,A.q)
D.a1c=new C.u(1,0.043137254901960784,0.06274509803921569,0.18823529411764706,A.q)
D.a1h=new C.u(1,0.0784313725490196,0,0.1803921568627451,A.q)
D.bBz=new C.u(0.2,0.5058823529411764,0.5490196078431373,0.9725490196078431,A.q)
D.aob=new C.R(0,0,9,0)
D.bH5=new C.R(10,10,10,6)
D.aoH=new C.R(14,10,8,12)
D.bMr=new C.R(4,4,6,2)
D.bVM=new C.a_(62931,"MaterialIcons",!1)
D.asx=new C.a_(62951,"MaterialIcons",!1)
D.bW3=new C.a_(63070,"MaterialIcons",!1)
D.xu=new C.a_(63128,"MaterialIcons",!1)
D.IQ=new C.a_(63726,"MaterialIcons",!1)
D.atx=new C.a_(983415,"MaterialIcons",!1)
D.bYK=new C.a_(984561,"MaterialIcons",!1)
D.bZl=new C.ae(V.lh,24,A.aQ,null,null,null)
D.c_J=new C.ae(A.ns,21,A.ab,null,null,null)
D.av7=new C.ae(A.eI,19,null,null,null,null)
D.pf=new C.ae(A.u_,21,A.ab,null,null,null)
D.c8e=new C.ae(A.QY,46,A.aH,null,null,null)
D.c8w=new C.ae(A.eR,20,A.aE,null,null,null)
D.c9A=new C.ae(A.nt,null,A.aE,null,null,null)
D.ch5=x([0,2,4,6,7,9,11],y.t)
D.czf=x([255],y.t)
D.cCs=x([A.bO,A.f1],y.O)
D.cFp=x([33,249,4,5],y.t)
D.cFq=x([33,255,11],y.t)
D.boY=new C.u(1,0.043137254901960784,0.10588235294117647,0.24705882352941178,A.q)
D.cIx=x([D.boY,A.di],y.O)
D.cQg=x([A.d0,G.nR,A.iv,G.aiH,A.d0,A.iv],y.O)
D.d7h=x([3,1,0,0,0],y.t)
D.d7H=x([0.78,1],y.n)
D.aDg=x([0,2,4,7,9,12,14,16],y.t)
D.d7Z=x([A.ex,A.oU],y.O)
D.d8h=x([A.a_,A.fB],y.O)
D.aDn=x([A.c8,A.aH,A.bw,A.bj,A.bf],y.O)
D.dcs=x([A.bv,A.be,A.bj,A.bf],y.O)
D.bt2=new C.u(1,0.011764705882352941,0.023529411764705882,0.09019607843137255,A.q)
D.dcv=x([D.bt2,G.alT],y.O)
D.ddz=x([A.bw,A.c8,A.aH],y.O)
D.de2=x([0.93,0.975,1],y.n)
D.dex=x([0,0.55,0.6],y.n)
D.bn_=new C.u(1,0.23137254901960785,0.0392156862745098,0.0392156862745098,A.q)
D.deH=x([A.v7,D.bn_,A.eF],y.O)
D.bwg=new C.u(1,0.01568627450980392,0.06666666666666667,0.16862745098039217,A.q)
D.bpZ=new C.u(1,0.043137254901960784,0.16470588235294117,0.24705882352941178,A.q)
D.buH=new C.u(1,0.0196078431372549,0.06274509803921569,0.11372549019607843,A.q)
D.deJ=x([D.bwg,D.bpZ,D.buH],y.O)
D.df5=x([A.as,A.fQ,A.lY,A.i4,A.dD],y.O)
D.fhy=new C.y("solid","Solid")
D.f6k=new C.y("three","3D block")
D.f8A=new C.y("neon","Neon tube")
D.fbT=new C.y("gradient","Gradient")
D.fhL=new C.y("sticker","Sticker")
D.dg0=x([D.fhy,I.aVk,D.f6k,D.f8A,D.fbT,D.fhL,I.aVm,U.Wu],y.L)
D.dg1=x([A.bw,A.aH,A.bf,A.c8,A.c,A.cY],y.O)
D.huP=new B.z3("Moon",1737,4291941851)
D.huM=new B.z3("Earth",6371,4281908728)
D.huQ=new B.z3("Neptune",24622,4284524026)
D.huR=new B.z3("Saturn",58232,4294829706)
D.huN=new B.z3("Jupiter",69911,4294677052)
D.huS=new B.z3("Sun",696340,4294688548)
D.huT=new B.z3("Sirius A",119e4,4290763774)
D.huK=new B.z3("Arcturus",179e5,4294818420)
D.huL=new B.z3("Betelgeuse",531e6,4294472049)
D.huO=new B.z3("UY Scuti",667e6,4293870660)
D.TP=x([D.huP,D.huM,D.huQ,D.huR,D.huN,D.huS,D.huT,D.huK,D.huL,D.huO],C.as("N<z3>"))
D.fpa=new C.aV("glow","Glow",A.Ix)
D.fm_=new C.aV("rainbow","Rainbow",A.mb)
D.fmr=new C.aV("stars","Stars",A.ij)
D.flF=new C.aV("sparks","Sparks",A.eb)
D.fob=new C.aV("fire","Fire",A.vG)
D.dgn=x([D.fpa,D.fm_,D.fmr,D.flF,D.fob],y.c)
D.dgz=x([A.amD,A.cY,A.df],y.O)
D.dhC=x([0.2,1],y.n)
D.diT=x(["Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.","There are more stars in the universe than grains of sand on all of Earth's beaches.","A day on Venus is longer than its year.","The Milky Way is about 100,000 light-years across and has 100 to 400 billion stars.","A neutron star is so dense that a teaspoon of it would weigh about a billion tonnes.","The Moon moves about 3.8 cm farther from Earth every year.","If you could fall into a black hole, tides would stretch you like spaghetti. Scientists call it spaghettification.","Earth spins at about 1,670 km/h at the equator, and orbits the Sun at about 107,000 km/h.","Gravity is the weakest of the four forces, yet it holds galaxies together.","Astronauts on the space station are not weightless because gravity is gone: they are in constant free fall around Earth.","The universe is about 13.8 billion years old and is still expanding.","Saturn is the only planet less dense than water.","On the Moon you could jump about six times higher than on Earth.","Most of the mass of a galaxy is dark matter that nobody has ever seen.","Jupiter's gravity is so strong it pulls comets and asteroids away from Earth.","A year on Neptune lasts 165 Earth years."],y.s)
D.djD=x([0,0.42,0.43,1],y.n)
D.aEo=x([0,2,4,7,9],y.t)
D.dlN=x([A.cu,A.a_],y.O)
D.a7K=x(["Africa","Asia","Europe","North America","South America","Oceania","Antarctica","Seven seas (open ocean)"],y.s)
D.fB4=new C.d5(A.br,A.J,4)
D.dmP=x([D.fB4],y.S)
D.aED=x([0,31,59,90,120,151,181,212,243,273,304,334],y.t)
D.byE=new C.u(1,0.23137254901960785,0.16470588235294117,0.3686274509803922,A.q)
D.bAi=new C.u(1,0.7058823529411765,0.37254901960784315,0.5411764705882353,A.q)
D.dni=x([D.a1c,D.byE,D.bAi],y.O)
D.bll=new C.u(1,0.10588235294117647,0.10588235294117647,0.2,A.q)
D.dp3=x([D.Hq,D.bll],y.O)
D.dpk=x([1.77,3.55,7.15,16.7],y.n)
D.dqQ=x([N.D2,A.lY],y.O)
D.bzw=new C.u(1,0.10588235294117647,0.0392156862745098,0.0392156862745098,A.q)
D.btw=new C.u(1,0.16470588235294117,0.058823529411764705,0.058823529411764705,A.q)
D.drD=x([D.bzw,D.btw],y.O)
D.btM=new C.u(1,0.2980392156862745,0.0392156862745098,0.3686274509803922,A.q)
D.brY=new C.u(1,0.7058823529411765,0.09019607843137255,0.49019607843137253,A.q)
D.drI=x([D.a1h,D.btM,D.brY],y.O)
D.dsp=x(["March","April","May","June","July","August","September","October","November","December","January","February"],y.s)
D.fhC=new C.y("spiral","Spiral")
D.eYZ=new C.y("barred","Barred spiral")
D.faP=new C.y("elliptical","Elliptical")
D.dte=x([D.fhC,D.eYZ,D.faP],y.L)
D.huU=new B.R0("Moon",1.62,0,4291941851)
D.huV=new B.R0("Mars",3.71,0.01,4294472049)
D.huW=new B.R0("Earth",9.81,1,4281908728)
D.huY=new B.R0("Jupiter",24.79,1.4,4294677052)
D.huX=new B.R0("Sun",274,2,4294688548)
D.AR=x([D.huU,D.huV,D.huW,D.huY,D.huX],C.as("N<R0>"))
D.Ua=x([0,2,4,5,7,9,11],y.t)
D.aF9=x([0,0.7,1],y.n)
D.dwq=x([0,0.62,1],y.n)
D.dx5=x([],y.y)
D.a8a=x([],y.h)
D.dxz=x([0,0.46,0.82],y.n)
D.dyE=x([0.9,0.97,1],y.n)
D.dyV=x([A.c8,A.cY,A.bw,A.bj],y.O)
D.dzJ=x([N.D2,A.h_],y.O)
D.huI=new B.w8("Sun","star",0,696340,0,609.6,274,0,5500,"It holds 99.86% of all the mass in the solar system. A million Earths would fit inside it.",4294688548)
D.huJ=new B.w8("Mercury","planet",0.39,2440,88,1407.6,3.7,0,167,"A year is only 88 days, but one sunrise to the next takes 176 Earth days.",4288455599)
D.huA=new B.w8("Venus","planet",0.72,6052,224.7,5832.5,8.87,0,464,"The hottest planet, hotter than Mercury. It spins backwards, so the Sun rises in the west.",4294759245)
D.huH=new B.w8("Earth","planet",1,6371,365.25,24,9.81,1,15,"The only world we know with life. About 71% of its surface is ocean.",4281908728)
D.huF=new B.w8("Mars","planet",1.52,3390,687,24.6,3.71,2,-65,"Home of Olympus Mons, a volcano 22 km high, almost three times Mount Everest.",4294472049)
D.huB=new B.w8("Jupiter","planet",5.2,69911,4331,9.9,24.79,95,-110,"Its Great Red Spot is a storm bigger than Earth that has raged for hundreds of years.",4294677052)
D.huG=new B.w8("Saturn","planet",9.58,58232,10747,10.7,10.44,146,-140,"Its rings are mostly ice. Saturn is so light for its size that it would float in water.",4294829706)
D.huC=new B.w8("Uranus","planet",19.2,25362,30589,17.2,8.87,28,-195,"It spins on its side, tipped over about 98 degrees, as if it rolled around its orbit.",4284999929)
D.huE=new B.w8("Neptune","planet",30.1,24622,59800,16.1,11.15,16,-200,"Winds here reach about 2,000 km/h, the fastest in the solar system.",4284524026)
D.huD=new B.w8("Pluto","dwarf",39.5,1188,90560,153.3,0.62,5,-230,"A dwarf planet with a heart-shaped glacier. One Pluto year is 248 Earth years.",4292263162)
D.EN=x([D.huI,D.huJ,D.huA,D.huH,D.huF,D.huB,D.huG,D.huC,D.huE,D.huD],C.as("N<w8>"))
D.bud=new C.u(1,0.10588235294117647,0.043137254901960784,0.1803921568627451,A.q)
D.brn=new C.u(1,0.023529411764705882,0.13333333333333333,0.16862745098039217,A.q)
D.dAa=x([D.Hq,D.bud,D.brn,A.ajX],y.O)
D.dC1=x([A.ho,A.f0,A.aH,A.H9],y.O)
D.f0A=new C.y("Wide",1.7777777777777777)
D.fiO=new C.y("Tall",0.5625)
D.a8t=x([D.f0A,I.aV4,D.fiO],C.as("N<+(n,F)>"))
D.fih=new C.y("type","Typewriter")
D.f9A=new C.y("bounce","Bounce")
D.fje=new C.y("wave","Wave")
D.fgh=new C.y("neon","Neon flicker")
D.fks=new C.y("zoom","Pop")
D.eZM=new C.y("drop","Drop in")
D.eVd=new C.y("fly","Fly in")
D.fhG=new C.y("spin","Spin in")
D.fbk=new C.y("flip","Flip")
D.fcG=new C.y("jelly","Jelly")
D.fhr=new C.y("shake","Shake")
D.fbl=new C.y("float","Float")
D.fgf=new C.y("pulse","Heartbeat")
D.fhQ=new C.y("swing","Swing")
D.fgV=new C.y("reveal","Reveal")
D.f0B=new C.y("blur","Zoom out")
D.fas=new C.y("domino","Domino")
D.f_K=new C.y("spiral","Spiral in")
D.fcU=new C.y("cascade","Shine sweep")
D.fjk=new C.y("wobble","Wobble")
D.f5H=new C.y("rise","Rise up")
D.f4U=new C.y("scatter","Scatter & gather")
D.dGf=x([D.fih,D.f9A,D.fje,D.fgh,I.aVe,D.fks,I.aVl,D.eZM,D.eVd,D.fhG,D.fbk,D.fcG,D.fhr,D.fbl,D.fgf,D.fhQ,D.fgV,D.f0B,D.fas,D.f_K,D.fcU,D.fjk,D.f5H,D.f4U],y.L)
D.dGs=x([F.rd,A.Og],y.O)
D.EQ=x([A.c8,A.bw,A.bf,A.aH,A.bj,A.c3,A.c,A.cY],y.O)
D.bkf=new C.u(1,0.16862745098039217,0.06274509803921569,0.3333333333333333,A.q)
D.boF=new C.u(1,0.984313725490196,0.8431372549019608,0.5254901960784314,A.q)
D.dIc=x([D.bkf,G.akq,D.boF],y.O)
D.fl8=new C.aV("drop","Drop",F.a5t)
D.flc=new C.aV("weight","Weight",A7.au2)
D.foM=new C.aV("cannon","Newton's cannon",A.at0)
D.dJw=x([D.fl8,D.flc,D.foM],y.c)
D.ffn=new C.y("\ud83c\udf19","Midnight")
D.feM=new C.y("\u2728","Starfield")
D.eWk=new C.y("\ud83c\udf0c","Aurora")
D.f1d=new C.y("\ud83c\udf05","Savanna sunset")
D.feT=new C.y("\ud83c\udf0a","Ocean waves")
D.f21=new C.y("\ud83d\udd79\ufe0f","Neon grid")
D.f81=new C.y("\ud83d\udcbb","Code rain")
D.f48=new C.y("\ud83c\udf89","Confetti")
D.f6O=new C.y("\ud83c\udf86","Fireworks")
D.eXH=new C.y("\ud83e\udee7","Bubbles")
D.fiM=new C.y("\u2744\ufe0f","Snowfall")
D.f2M=new C.y("\ud83e\uddf6","Kente weave")
D.eZg=new C.y("\ud83d\udd2e","Bokeh lights")
D.f7S=new C.y("\ud83c\udf27\ufe0f","Rain")
D.eZU=new C.y("\ud83d\udd25","Fire")
D.f7c=new C.y("\ud83c\udfd4\ufe0f","Paper hills")
D.f37=new C.y("\ud83c\udfad","Stage")
D.f4X=new C.y("\u2600\ufe0f","Sunburst")
D.f7F=new C.y("\ud83e\udee0","Lava lamp")
D.f_y=new C.y("\ud83c\udf03","City night")
D.dLg=x([D.ffn,D.feM,D.eWk,D.f1d,D.feT,D.f21,D.f81,D.f48,D.f6O,D.eXH,D.fiM,D.f2M,D.eZg,D.f7S,D.eZU,D.f7c,D.f37,D.f4X,D.f7F,D.f_y],y.L)
D.dLy=x([0,0.35,0.55,0.75,1],y.n)
D.dMR=x([0.72,1],y.n)
D.dN4=x([0,2,4,7,9,12,14,16,19,21],y.t)
D.eEO={FJI:0,TZA:1,SAH:2,CAN:3,USA:4,KAZ:5,UZB:6,PNG:7,IDN:8,ARG:9,CHL:10,COD:11,SOM:12,KEN:13,SDN:14,TCD:15,HTI:16,DOM:17,RUS:18,BHS:19,FLK:20,NOR:21,GRL:22,ATF:23,TLS:24,ZAF:25,LSO:26,MEX:27,URY:28,BRA:29,BOL:30,PER:31,COL:32,PAN:33,CRI:34,NIC:35,HND:36,SLV:37,GTM:38,BLZ:39,VEN:40,GUY:41,SUR:42,FRA:43,ECU:44,PRI:45,JAM:46,CUB:47,ZWE:48,BWA:49,NAM:50,SEN:51,MLI:52,MRT:53,BEN:54,NER:55,NGA:56,CMR:57,TGO:58,GHA:59,CIV:60,GIN:61,GNB:62,LBR:63,SLE:64,BFA:65,CAF:66,COG:67,GAB:68,GNQ:69,ZMB:70,MWI:71,MOZ:72,SWZ:73,AGO:74,BDI:75,ISR:76,LBN:77,MDG:78,PSX:79,GMB:80,TUN:81,DZA:82,JOR:83,ARE:84,QAT:85,KWT:86,IRQ:87,OMN:88,VUT:89,KHM:90,THA:91,LAO:92,MMR:93,VNM:94,PRK:95,KOR:96,MNG:97,IND:98,BGD:99,BTN:100,NPL:101,PAK:102,AFG:103,TJK:104,KGZ:105,TKM:106,IRN:107,SYR:108,ARM:109,SWE:110,BLR:111,UKR:112,POL:113,AUT:114,HUN:115,MDA:116,ROU:117,LTU:118,LVA:119,EST:120,DEU:121,BGR:122,GRC:123,TUR:124,ALB:125,HRV:126,CHE:127,LUX:128,BEL:129,NLD:130,PRT:131,ESP:132,IRL:133,NCL:134,SLB:135,NZL:136,AUS:137,LKA:138,CHN:139,TWN:140,ITA:141,DNK:142,GBR:143,ISL:144,AZE:145,GEO:146,PHL:147,MYS:148,BRN:149,SVN:150,FIN:151,SVK:152,CZE:153,ERI:154,JPN:155,PRY:156,YEM:157,SAU:158,ATA:159,CYN:160,CYP:161,MAR:162,EGY:163,LBY:164,ETH:165,DJI:166,SOL:167,UGA:168,RWA:169,BIH:170,MKD:171,SRB:172,MNE:173,KOS:174,TTO:175,SDS:176}
D.dPp=new C.bl(D.eEO,["Suva","Dodoma","El Aai\xfan (disputed)","Ottawa","Washington, D.C.","Astana","Tashkent","Port Moresby","Jakarta","Buenos Aires","Santiago","Kinshasa","Mogadishu","Nairobi","Khartoum","N'Djamena","Port-au-Prince","Santo Domingo","Moscow","Nassau","Stanley","Oslo","Nuuk","Port-aux-Fran\xe7ais","Dili","Pretoria, Cape Town, Bloemfontein","Maseru","Mexico City","Montevideo","Bras\xedlia","Sucre and La Paz","Lima","Bogot\xe1","Panama City","San Jos\xe9","Managua","Tegucigalpa","San Salvador","Guatemala City","Belmopan","Caracas","Georgetown","Paramaribo","Paris","Quito","San Juan","Kingston","Havana","Harare","Gaborone","Windhoek","Dakar","Bamako","Nouakchott","Porto-Novo","Niamey","Abuja","Yaound\xe9","Lom\xe9","Accra","Yamoussoukro","Conakry","Bissau","Monrovia","Freetown","Ouagadougou","Bangui","Brazzaville","Libreville","Malabo","Lusaka","Lilongwe","Maputo","Mbabane","Luanda","Gitega","Jerusalem","Beirut","Antananarivo","Ramallah (seat of government)","Banjul","Tunis","Algiers","Amman","Abu Dhabi","Doha","Kuwait City","Baghdad","Muscat","Port Vila","Phnom Penh","Bangkok","Vientiane","Naypyidaw","Hanoi","Pyongyang","Seoul","Ulaanbaatar","New Delhi","Dhaka","Thimphu","Kathmandu","Islamabad","Kabul","Dushanbe","Bishkek","Ashgabat","Tehran","Damascus","Yerevan","Stockholm","Minsk","Kyiv","Warsaw","Vienna","Budapest","Chi\u0219in\u0103u","Bucharest","Vilnius","Riga","Tallinn","Berlin","Sofia","Athens","Ankara","Tirana","Zagreb","Bern","Luxembourg","Brussels","Amsterdam","Lisbon","Madrid","Dublin","Noum\xe9a","Honiara","Wellington","Canberra","Sri Jayawardenepura Kotte","Beijing","Taipei","Rome","Copenhagen","London","Reykjav\xedk","Baku","Tbilisi","Manila","Kuala Lumpur","Bandar Seri Begawan","Ljubljana","Helsinki","Bratislava","Prague","Asmara","Tokyo","Asunci\xf3n","Sana'a","Riyadh","No capital (research stations)","North Nicosia","Nicosia","Rabat","Cairo","Tripoli","Addis Ababa","Djibouti","Hargeisa","Kampala","Kigali","Sarajevo","Skopje","Belgrade","Podgorica","Pristina","Port of Spain","Juba"],C.as("bl<n,n>"))
D.eEt={Africa:0,Asia:1,Europe:2,"North America":3,"South America":4,Oceania:5,Antarctica:6}
D.flK=new C.aV(3,20,1.9)
D.fl0=new C.aV(33,90,1.6)
D.fpg=new C.aV(52,15,3.2)
D.fpe=new C.aV(45,-100,1.8)
D.fnc=new C.aV(-15,-60,1.9)
D.fmx=new C.aV(-25,140,2.4)
D.fml=new C.aV(-82,0,2.2)
D.aMi=new C.bl(D.eEt,[D.flK,D.fl0,D.fpg,D.fpe,D.fnc,D.fmx,D.fml],C.as("bl<n,+(F,F,F)>"))
D.dS4=new C.d2([A.q5,1,A.rq,1,A.rr,1,A.bZ,1,A.kn,2,A.xp,4,A.zY,1,A.zZ,2,A.A_,4,A.vw,2,A.xo,4,A.zX,8],C.as("d2<u3,G>"))
D.e02=new B.WA(null)
D.e9U=new B.Xv(null)
D.e9V=new B.Xx(null)
D.e9X=new B.Xy(null)
D.ewR=new B.Yd(null)
D.ewT=new B.Yi(null)
D.eyM=new B.Yp(null)
D.aON=new B.Yq(null)
D.aOV=new B.YC(null)
D.aOW=new B.YF(null)
D.eFz=new C.m(0,-6771)
D.eHT=new C.m(1.9,-0.8)
D.eHX=new C.m(-0.22,0.09)
D.hjR=new C.D("Tap to throw in a star",null,A.jQ,null,null,null,null,null,null,null,null,null)
D.bhD=new C.cq(A.z,null,null,D.hjR,null)
D.eRZ=new C.cS(0,null,0,14,null,null,D.bhD,null)
D.bql=new C.u(1,0.1803921568627451,0.49019607843137253,0.7686274509803922,A.q)
D.bwT=new C.u(1,0.027450980392156862,0.10196078431372549,0.2,A.q)
D.dmY=x([D.bql,D.amF,D.bwT],y.O)
D.eSU=new C.bX(A.n2,0.5,A.w,null,0,D.dmY,D.aF9,null)
D.cQf=x([A.D0,A.as,A.L],y.O)
D.dEq=x([0.3,0.7,1],y.n)
D.eSV=new C.bX(A.z,0.5,A.w,null,0,D.cQf,D.dEq,null)
D.dhd=x([A.D0,A.as,A.fQ],y.O)
D.eSY=new C.bX(A.z,0.5,A.w,null,0,D.dhd,null,null)
D.bqC=new C.u(1,0.30980392156862746,0.6392156862745098,0.9411764705882353,A.q)
D.bo0=new C.u(1,0.11372549019607843,0.37254901960784315,0.6588235294117647,A.q)
D.dkc=x([D.bqC,D.bo0],y.O)
D.eT2=new C.bX(A.z,0.5,A.w,null,0,D.dkc,null,null)
D.bw9=new C.u(1,0.11372549019607843,0.3607843137254902,0.611764705882353,A.q)
D.btJ=new C.u(1,0.043137254901960784,0.16470588235294117,0.3215686274509804,A.q)
D.btQ=new C.u(1,0.023529411764705882,0.0784313725490196,0.1568627450980392,A.q)
D.dLi=x([D.bw9,D.btJ,D.btQ],y.O)
D.eT3=new C.bX(A.MZ,0.5,A.w,null,0,D.dLi,G.aDU,null)
D.fle=new C.aV("Moon",1.62,4291941851)
D.fm2=new C.aV("Neptune",11.15,4284524026)
D.fmN=new C.aV("Sun",274,4294688548)
D.fn9=new C.aV("Mercury",3.7,4288455599)
D.fnf=new C.aV("Earth",9.81,4281908728)
D.fnh=new C.aV("Mars",3.71,4294472049)
D.fnL=new C.aV("Venus",8.87,4294759245)
D.fnT=new C.aV("Saturn",10.44,4294829706)
D.foh=new C.aV("Jupiter",24.79,4294677052)
D.hp6=new C.D("Could not share the picture here. Try a screenshot instead.",null,null,null,null,null,null,null,null,null,null,null)
D.aY2=new C.b4(D.hp6,null,null,null,null,null,null,null,null,null,null,null,null,A.Z,!1,null,null,null,A.t,null)
D.dzq=x([A.c3,A.bw,A.bf,A.aH,A.oP,A.c3],y.O)
D.fKv=new C.hh(A.z,0,6.283185307179586,A.w,D.dzq,null,null)
D.fUh=new C.H(!0,A.aQ,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.U1,null,null,null)
D.fLF=new C.eI("You are here (Sun)",null,null,A.cW,null,null,null,null,null,null,D.fUh)
D.fLG=new C.eI("What we see",null,null,A.cW,null,null,null,null,null,null,F.ae8)
D.aYR=new C.H(!0,A.bX,null,null,null,null,9.5,A.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMK=new C.H(!0,A.bf,null,null,null,null,12.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOU=new C.H(!0,A.bX,null,null,null,null,9,A.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fP6=new C.H(!0,A.ab,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQo=new C.H(!0,A.bX,null,null,null,null,9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fBm=new C.d5(A.bd,A.J,3)
D.aGV=x([D.fBm],y.S)
D.fTt=new C.H(!0,A.c,null,null,null,null,11,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.U1,null,null,null)
D.fU3=new C.H(!0,A.c,null,null,null,null,11.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fB8=new C.d5(A.v,A.J,5)
D.dcI=x([D.fB8],y.S)
D.fX2=new C.H(!0,A.c,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.dcI,null,null,null)
D.fX9=new C.H(!0,A.c,null,null,null,null,12,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.aGV,null,null,null)
D.fZ0=new C.H(!0,A.bX,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZL=new C.H(!0,A.aE,null,null,null,null,10,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1a=new C.H(!0,A.c,null,null,null,null,13,A.a7,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7u=new C.D("Got it",null,null,null,null,null,null,null,null,null,null,null)
D.h8o=new C.D("Your mass never changes. What changes is how hard each world pulls on it.",null,A.M_,null,null,null,null,null,null,null,null,null)
D.h9i=new C.D("Connect to the internet once and open the globe. After that it works with no internet at all.",null,A.XI,null,A.K,null,null,null,null,null,null,null)
D.fVy=new C.H(!0,A.jY,null,null,null,null,11,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.haR=new C.D("Bars use a squeezed scale so the Sun fits. The numbers are the true values: what a scale would read, and how high you could jump.",null,D.fVy,null,null,null,null,null,null,null,null,null)
D.hhE=new C.D("The map of the world is not saved on this phone yet",null,A.fL,null,A.K,null,null,null,null,null,null,null)
D.hhO=new C.D("Download the animation (GIF)",null,A.cL,null,null,null,null,null,null,null,null,null)
D.fVt=new C.H(!0,A.aH,null,null,null,null,null,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiW=new C.D("Planet Earth",null,D.fVt,null,null,null,null,null,null,null,null,null)
D.hld=new C.D("UNIVERSE EXPLORER",null,I.adu,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ish=C.S(C.as("n"),C.as("iV"))
$.hrH=null
$.imp=C.S(C.as("n"),C.as("iV"))
$.inu=C.S(C.as("n"),C.as("iV"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iWi","i1y",()=>C.a([B.ai4("EARTH GLOBE","Turn it, tap a country",A.ns,A.aH,new B.fG4()),B.ai4("SOLAR SYSTEM","The Sun and its worlds",D.asx,A.aQ,new B.fG5()),B.ai4("GRAVITY LAB","Drop, weigh, orbit",F.a5t,A.cY,new B.fG6()),B.ai4("BLACK HOLE","Throw in a star",A.nr,A.bj,new B.fG7()),B.ai4("GALAXY","Build, tilt, collide",A.xt,A.hn,new B.fG8()),B.ai4("SIZE COMPARE","Earth next to a star",D.bW3,A.c8,new B.fG9()),B.ai4("SEASONS & MOON","Why it is summer",A.vx,A.bv,new B.fGa())],C.as("N<bA5>")))})()};
(a=>{a["eedxT6BOsnQ8GM07SeW2XoIRLoE="]=a.current})($__dart_deferred_initializers__);