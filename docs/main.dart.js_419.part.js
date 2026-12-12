((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,A,U,V,L,W,M,X,Y,N,O,P,I,Q,Z,A_,A0,A1,A2,R,B={brr:function brr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},RX:function RX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},Yu:function Yu(d){this.a=d},bqy:function bqy(d,e,f,g,h,i,j,k){var _=this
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
_.by$=j
_.ab$=k
_.c=_.a=null},eWs:function eWs(d){this.a=d},eWq:function eWq(d){this.a=d},eWr:function eWr(){},eW3:function eW3(){},eW2:function eW2(){},eWc:function eWc(d,e){this.a=d
this.b=e},eWe:function eWe(d){this.a=d},eWi:function eWi(d){this.a=d},eWd:function eWd(d){this.a=d},eWj:function eWj(d){this.a=d},eWk:function eWk(d){this.a=d},eWl:function eWl(d,e){this.a=d
this.b=e},eWb:function eWb(d,e){this.a=d
this.b=e},eWm:function eWm(d){this.a=d},eWa:function eWa(d){this.a=d},eWn:function eWn(d,e){this.a=d
this.b=e},eW9:function eW9(d,e){this.a=d
this.b=e},eWo:function eWo(d){this.a=d},eW8:function eW8(d,e){this.a=d
this.b=e},eWp:function eWp(d){this.a=d},eW7:function eW7(d){this.a=d},eWf:function eWf(d){this.a=d},eW6:function eW6(d){this.a=d},eWg:function eWg(d){this.a=d},eW5:function eW5(d){this.a=d},eWh:function eWh(d,e){this.a=d
this.b=e},eW4:function eW4(d,e){this.a=d
this.b=e},byj:function byj(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},aQU:function aQU(){},
m5(d,e,f,g,h,i){return new B.bcd(h,d,f,g,i,e,null)},
hZj(d,e,f,g){var x=null
return C.cf(x,x,!0,x,new B.hl7(g,e,f),d,x,!0,!0,y.H)},
jj(d,e,f,g,h,i,j){return new B.bce(f,j,i,h,g,d,e,null)},
v3(d,e,f){return B.iOQ(d,e,f)},
iOQ(d,e,f){var x=0,w=C.j(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$v3=C.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
o=$.aS.az$.x.h(0,e)
o=o==null?null:o.gbi()
s=y.W.a(o)
if(s==null){x=1
break}x=7
return C.b(s.lJ(2),$async$v3)
case 7:r=h
x=8
return C.b(r.hw(A.ht),$async$v3)
case 8:q=h
if(q==null){x=1
break}p=J.eW(A.dN.gaT(q))
x=9
return C.b(C.az7(C.a([C.cLJ(p,"image/png",f+".png")],y.u),null,"Made in NGMY Core Protocol"),$async$v3)
case 9:u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.M(y.J).f.T(D.aYc)
x=6
break
case 3:x=2
break
case 6:case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$v3,w)},
mT(d,e,f,g){var x,w=$.avJ
if(w==="music")return E.dI(261.63*Math.pow(2,e/12),d,f,0,g,"sine")
if(w==="space"){w=Math.pow(2,e/12)
x=d==="piano"||d==="bell"||d==="pluck"?"synth":d
return E.dI(261.63*w,x,f,0,g,"sine")}return B.hqR(w,e,f,g)},
hqR(d,e,f,g){var x="tri",w="sine",v="noise",u=261.63*Math.pow(2,A.n.D(e,-12,36)/12),t=Math.min(f,260)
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
YH(d,e,f){var x,w="sine",v="noise"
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
bcd:function bcd(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
cGv:function cGv(d){this.a=d},
cGw:function cGw(d,e){this.a=d
this.b=e},
hl7:function hl7(d,e,f){this.a=d
this.b=e
this.c=f},
hl6:function hl6(d){this.a=d},
e8:function e8(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cGr:function cGr(d){this.a=d},
fm:function fm(d,e,f){this.c=d
this.d=e
this.a=f},
bce:function bce(d,e,f,g,h,i,j,k){var _=this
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
cGq:function cGq(d){this.a=d},
GJ:function GJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
cGx:function cGx(d){this.a=d},
o5:function o5(){},
cGs:function cGs(d,e,f){this.a=d
this.b=e
this.c=f},
cGu:function cGu(d){this.a=d},
cGt:function cGt(){},
ak7(b1,b2,b3,b4,b5,b6,b7){var x=0,w=C.j(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$ak7=C.e(function(b8,b9){if(b8===1)return C.f(b9,w)
for(;;)switch(x){case 0:a7=new B.h6a(b3)
a8=y.a
a9=C.a([],a8)
u=0
case 3:if(!(u<8)){x=4
break}b0=a9
x=5
return C.b(a7.$1(A.h.bb(u*b4/8)),$async$ak7)
case 5:b0.push(b9);++u
b6.$1(u/8*0.1)
x=3
break
case 4:t=b7*4
s=new Uint8Array(t*b5)
for(r=0;r<b5;r=p){q=r*t
p=r+1
A.aI.ez(s,q,p*t,a9[A.n.F(r,8)],q)}A.d.a7(a9)
q=new C.Ab(null,null,null,null,0,A.e3,0,0)
q.bG4(null,A.aI.gaT(s),0,null,A.c_,0,0,A.e3,b5,null,0,4,A.NA,null,A.c_,null,null,b7,!1)
o=Y.hFs(q,255,3)
n=new Uint8Array(768)
m=0
for(;;){q=o.a
q===$&&C.d()
if(!(m<q.a&&m<255))break
l=m*3
n[l]=A.n.L(q.oN(m))
n[l+1]=A.n.L(o.a.oM(m))
n[l+2]=A.n.L(o.a.oL(m));++m}k=B.iJG(b7,b5,b1)
a8=new C.aeE(C.a([],a8))
j=new B.cks(b7,b5,a8)
a8.K(0,new C.d2("GIF89a"))
j.Mm(b7)
j.Mm(b5)
a8.qk(247)
a8.qk(255)
a8.qk(0)
a8.K(0,n)
a8.K(0,D.cFS)
a8.K(0,new C.d2("NETSCAPE2.0"))
a8.K(0,D.d7J)
i=A.h.S(100/b2)
h=new Int16Array(2097152)
A.xY.h6(h,0,2097152,-1)
q=y.H,l=b7*b5,g=null,f=0
case 6:if(!(f<b4)){x=8
break}x=9
return C.b(a7.$1(f),$async$ak7)
case 9:e=b9
d=new Uint8Array(l)
for(a0=0,a1=0;a0<l;++a0,a1+=4){a2=e[a1]
a3=e[a1+1]
a4=e[a1+2]
a5=(a2>>>1<<14|a3>>>1<<7|a4>>>1)>>>0
m=h[a5]
if(m<0){m=o.b0U(a4,a3,a2)
h[a5]=m}d[a0]=m}for(r=0;r<b5;++r){a6=k[r]
if(a6===0)continue
a2=r*b7
A.aI.h6(d,a2,a2+a6,255)
a2=(r+1)*b7
A.aI.h6(d,a2-a6,a2,255)}if(g==null)j.xZ(0,0,b7,b5,d,i)
else j.cSJ(g,d,i);++f
b6.$1(0.1+f/b4*0.9)
x=10
return C.b(C.bN(A.bG,null,q),$async$ak7)
case 10:case 7:g=d
x=6
break
case 8:a8.qk(59)
v=a8.a9x()
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$ak7,w)},
iJG(d,e,f){var x,w,v,u,t,s=C.c4(e,0,!1,y.r)
if(f<=0)return s
f=Math.min(f,Math.min(d,e)/2)
for(x=f*f,w=e-1,v=0;v<e;++v){u=Math.min(v,w-v)+0.5
if(u>=f)continue
t=f-u
s[v]=A.h.S(f-Math.sqrt(x-t*t))}return s},
aV_(d,e){return B.iJP(d,e)},
iJP(d,e){var x=0,w=C.j(y.w),v,u=2,t=[],s,r,q,p
var $async$aV_=C.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=!1
u=4
x=7
return C.b(C.az7(C.a([C.cLJ(d,"image/gif",e+".gif")],y.u),null,"Made in NGMY Core Protocol"),$async$aV_)
case 7:s=g
q=s.b!==A.WS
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
return C.b(B.h9a(d,e+".gif","image/gif"),$async$aV_)
case 10:q=g
case 9:v=q
x=1
break
case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$aV_,w)},
h6a:function h6a(d){this.a=d},
cks:function cks(d,e,f){this.a=d
this.b=e
this.c=f},
cku:function cku(d,e,f){this.a=d
this.b=e
this.c=f},
ckt:function ckt(d,e){this.a=d
this.b=e},
hQB(d,e){var x
$.U()
x=C.M()
x.r=d.gp(0)
x.c=e
x.b=A.ae
x.d=A.bH
return x},
uO(d,e,f){var x,w,v,u
if(f==null){x=e.length
if(x===2)x=null
else{w=C.a([],y.n)
for(v=x-1,u=0;u<x;++u)w.push(u/v)
x=w}}else x=f
return C.jV(A.J,new C.m(0,d.b),e,x,A.w,null)},
isY(d,e,f){return $.isZ.bY(0,d+"|"+A.h.S(e)+"|"+f.m(),new B.fES(d,f,e))},
iME(e3,e4,e5,e6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=null,d8=e4.a,d9=e4.b,e0=0+d9,e1=new C.a5(0,0,0+d8,e0),e2=new C.dZ()
e2.cP(e6*97+5)
x=new B.hc2(e2)
switch(A.n.F(e6,20)){case 0:$.U()
e0=C.M()
e0.san(B.uO(e4,D.dpw,d7))
e3.aF(e1,e0)
w=new C.m(d8*(0.5+0.2*Math.sin(6.283185307179586*e5)),d9*0.5)
e0=d8*0.5
v=C.M()
v.san(C.wH(w,e0,C.a([D.bBZ,A.L],y.O),d7,A.w,d7,d7,0))
e3.P(w,e0,v)
break
case 1:$.U()
e0=C.M()
e0.san(B.uO(e4,D.dcY,d7))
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
e3.ag(new C.m(e0,v),new C.m(e0-d8*0.12,v-d9*0.05),B.hQB(A.c.j(1-p),2))
v=d8*0.85
e0=d9*0.2
t=C.M()
t.r=G.P2.gp(0)
e3.P(new C.m(v,e0),d9*0.09,t)
t=C.M()
t.r=D.a1e.gp(0)
e3.P(new C.m(v+d9*0.03,e0-d9*0.01),d9*0.08,t)
break
case 2:e0=$.U()
v=C.M()
v.san(B.uO(e4,D.dfb,d7))
e3.aF(e1,v)
for(u=0;u<40;++u){v=x.$0()
t=x.$0()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.5).gp(0)
e3.P(new C.m(v*d8,t*d9*0.6),0.7,s)}for(v=d9*0.12,t=d8/24,s=y.v,o=0;o<4;++o){r=C.a([],s)
n=new C.aK(e0.r,A.ak,d7,d7,r)
for(e0=d9*(0.3+0.07*o),q=o*1.3,m=0;m<=d8;m+=t){l=e0+Math.sin(6.283185307179586*(m/d8*1.4+e5)+q)*d9*0.09
if(m===0){k=new C.b0(m,l)
r.push(k)
j=n.f
if(j!=null)k.aj(j)
n.ac()}else{k=new C.aq(m,l)
r.push(k)
j=n.f
if(j!=null)k.aj(j)
n.ac()}}e0=$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=D.dcV[o].j(0.5).gp(0)
r.b=A.ae
r.c=v
r.y=A.aqB
e3.ae(n,r)}break
case 3:e0=$.U()
v=C.M()
v.san(B.uO(e4,D.dII,D.dwU))
e3.aF(e1,v)
v=6.283185307179586*e5
i=new C.m(d8*0.5,d9*(0.64+0.01*Math.sin(v)))
t=d9*0.36
s=C.M()
s.san(C.wH(i,t,C.a([D.bvW,A.L],y.O),d7,A.w,d7,d7,0))
e3.P(i,t,s)
s=C.M()
s.r=A.a_I.gp(0)
e3.P(i,d9*0.13,s)
for(t=y.v,h=0;h<3;++h,e0=s){s=C.a([],t)
n=new C.aK(e0.r,A.ak,d7,d7,s)
s.push(new C.b0(0,d9))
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
e0=[D.bnu,D.bmx,A.H3][h]
s=$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=e0.gp(0)
e3.ae(n,r)}for(s=[0.18,0.78],r=s.length,q=d9*0.78,k=-d8,j=k*0.005,g=-d9,f=q+g*0.2,g=q+g*0.21,e=d8*0.2,d=d9*0.06,a0=0;a0<r;++a0){a1=d8*s[a0]
a2=a1+j
a3=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a3.r=D.ami.gp(0)
a3.c=3
a3.b=A.ae
a3.d=A.bH
e3.ag(new C.m(a1,q),new C.m(a2,f),a3)
a2=C.c1(new C.m(a2,g),d,e)
a3=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a3.r=D.ami.gp(0)
e3.c5(a2,a3)}for(s=k*0.05,v*=6,e0=e0.r,u=0;u<4;++u){w=A.h.F(e5+u*0.22,1)
r=s+w*d8*1.1
q=d9*(0.25+0.05*u)+Math.sin(6.283185307179586*w*3)*d9*0.02
k=Math.sin(v+u)
j=C.a([],t)
g=new C.aK(e0,A.ak,d7,d7,j)
k=q+k*d9*0.012
j.push(new C.b0(r-8,k))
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
r.r=A.H3.gp(0)
r.c=2
r.b=A.ae
r.d=A.bH
e3.ae(g,r)}break
case 4:e0=$.U()
v=C.M()
v.san(B.uO(e4,D.dCv,D.dk5))
e3.aF(e1,v)
v=C.M()
v.r=D.by5.gp(0)
e3.P(new C.m(d8*0.75,d9*0.2),d9*0.1,v)
for(v=y.v,h=0;h<5;++h,e0=t){t=C.a([],v)
n=new C.aK(e0.r,A.ak,d7,d7,t)
t.push(new C.b0(0,d9))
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
e0.san(B.uO(e4,D.dsa,D.df_))
e3.aF(e1,e0)
a4=d9*0.6
e0=d8/2
v=d9*0.26
t=C.M()
t.san(C.jV(new C.m(0,a4-v),new C.m(0,a4),D.dGX,d7,A.w,d7))
e3.P(new C.m(e0,a4),v,t)
for(v=d8*0.2,t=a4-d9*0.2,s=d9*0.012,r=v+d8*0.6,u=0;u<5;){q=t+u*d9*0.045;++u
k=new C.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=D.a1j.gp(0)
e3.aF(new C.a5(v,q,r,q+s*u*0.6),k)}v=C.M()
v.r=D.a1j.gp(0)
e3.aF(new C.a5(0,a4,d8,d9),v)
a5=B.hQB(A.Oj.j(0.85),1.4)
for(v=d9-a4,o=0;o<10;++o){a6=(o+e5)/9
if(a6<0.02)continue
l=a4+a6*a6*v
e3.ag(new C.m(0,l),new C.m(d8,l),a5)}for(o=-8;o<=8;++o){v=o*d8
e3.ag(new C.m(e0+v*0.02,a4),new C.m(e0+v*0.2,d9),a5)}break
case 6:$.U()
e0=C.M()
e0.r=D.bxU.gp(0)
e3.aF(e1,e0)
a7=Math.max(12,d8/20)
for(e0=d8/a7,v=e5*12,t=a7*0.9,s=-a7,r=d9+a7*9,q=a7*2,a8=0;a8<e0;++a8){a9=1+A.n.F(a8,3)
b0=A.h.F(e5*a9+x.$0(),1)*r-q
for(k=a8*a7,j=a8*7,g=v*a9,o=0;o<10;++o){l=b0-o*a7
if(l<s||l>d9)continue
b1="01ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[A.n.F(j+o*3+A.h.bb(g),34)]
B.isY(b1,t,o===0?D.bkt:A.bk.j(1-o/9)).a6(e3,new C.m(k,l))}}break
case 7:$.U()
e0=C.M()
e0.san(B.uO(e4,D.dri,d7))
e3.aF(e1,e0)
for(e0=d9+30,v=e3.c,t=6.283185307179586*e5,u=0;u<60;++u){s=x.$0()
r=A.h.F(e5*(1+e2.aw(2))+x.$0(),1)
J.bs(v.save())
v.translate(s*d8+Math.sin(t+u)*8,r*e0-15)
v.rotate((t*(1+A.n.F(u,3))+u)*180/3.141592653589793,0,0)
r=C.c1(A.J,4,8)
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=D.dgu[A.n.F(u,6)].gp(0)
e3.aF(r,s)
v.restore()}break
case 8:$.U()
e0=C.M()
e0.san(B.uO(e4,A2.aCN,d7))
e3.aF(e1,e0)
for(e0=d9*0.08,b2=0;b2<3;++b2){w=A.h.F(e5+b2/3,1)
b3=d8*(0.22+0.28*b2)
b4=d9*(0.3+0.1*A.n.F(b2,2))
if(w<0.22){v=d9*(1-w/0.22*(1-b4/d9))
$.U()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.ab.gp(0)
t.c=2
t.b=A.ae
t.d=A.bH
e3.ag(new C.m(b3,v),new C.m(b3,v+e0),t)}else{b5=(w-0.22)/0.78
v=1-b5
b6=1-Math.pow(v,3)
for(t=b5*b5*d9*0.1,s=2.6*v+0.4,u=0;u<28;++u){b7=6.283185307179586*u/28
r=Math.cos(b7)
q=Math.sin(b7)
k=D.de1[b2].j(v)
$.U()
j=new C.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=k.gp(0)
e3.P(new C.m(b3+r*b6*d9*0.34,b4+q*b6*d9*0.34+t),s,j)}}}break
case 9:$.U()
e0=C.M()
e0.san(B.uO(e4,D.d8q,d7))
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
t.b=A.ae
t.d=A.bH
e3.P(w,b9,t)
t=-b9*0.3
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.7).gp(0)
e3.P(new C.m(v+t,l+t),b9*0.2,s)}break
case 10:$.U()
e0=C.M()
e0.san(B.uO(e4,D.cIZ,d7))
e3.aF(e1,e0)
e0=C.M()
e0.r=G.P2.gp(0)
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
v.r=D.cQI[A.n.F(A.n.F(u,6)+6,6)].gp(0)
e3.aF(new C.a5(m,0,m+c0,e0),v)}for(e0=c0*0.3,v=c0/2,t=y.v,l=0;l<d9;l+=c0)for(s=l/c0,b4=l+v,r=b4-e0,q=b4+e0,u=-6;u<24;++u)if(A.n.F(u+A.h.bb(s),3)===0){b3=u*c0+c1+v
k=$.U()
j=C.a([],t)
k=new C.aK(k.r,A.ak,d7,d7,j)
j.push(new C.b0(b3,r))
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
e0.san(C.wH(e1.gbE(),d8*0.7,C.a([A.L,A.v.j(0.55)],y.O),C.a([0.4,1],y.n),A.w,d7,d7,0))
e3.aF(e1,e0)
break
case 12:$.U()
e0=C.M()
e0.san(B.uO(e4,D.d8J,d7))
e3.aF(e1,e0)
for(e0=6.283185307179586*e5,v=e0*2,u=0;u<18;++u){w=new C.m(x.$0()*d8+Math.sin(e0+u)*18,x.$0()*d9+Math.cos(e0+u*1.7)*14)
b9=d9*(0.05+x.$0()*0.1)*(1+0.15*Math.sin(v+u))
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s=A.n.F(u,5)
t.r=D.aDw[s].j(0.28).gp(0)
t.y=A.Ii
e3.P(w,b9,t)
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=D.aDw[s].j(0.35).gp(0)
t.c=1.2
t.b=A.ae
t.d=A.bH
e3.P(w,b9*0.9,t)}break
case 13:$.U()
e0=C.M()
e0.san(B.uO(e4,D.dmf,d7))
e3.aF(e1,e0)
c2=Math.max(0,1-Math.abs(e5-0.3)*14)
if(c2>0){e0=A.c.j(0.35*c2)
v=C.M()
v.r=e0.gp(0)
e3.aF(e1,v)}for(e0=d9+40,u=0;u<70;++u){m=x.$0()*d8
l=A.h.F(e5*(2+e2.aw(2))+x.$0(),1)*e0-20
v=new C.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.dJ.j(0.6).gp(0)
v.c=1.3
v.b=A.ae
v.d=A.bH
e3.ag(new C.m(m,l),new C.m(m-6,l+18),v)}for(u=0;u<10;++u){e0=C.c1(new C.m(x.$0()*d8,A.h.F(e5+x.$0(),1)*d9),11,7)
v=new C.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.c.j(0.18).gp(0)
e3.c5(e0,v)}break
case 14:e0=$.U()
v=C.M()
v.san(B.uO(e4,D.df9,d7))
e3.aF(e1,v)
for(v=d8*0.035,t=y.v,s=d8*0.02,r=d8*0.08,q=d8*0.07,k=6.283185307179586*e5,j=k*3,g=k*2,e0=e0.r,u=0;u<7;++u){c3=d8*(u+0.5)/7
c4=d9*(0.28+0.1*Math.sin(g+u*2.1)+0.06*A.n.F(u,3))
f=C.a([],t)
w=new C.aK(e0,A.ak,d7,d7,f)
f.push(new C.b0(c3-q,d9))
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
f.r=A.fR.j(0.85).gp(0)
e3.ae(w,f)
f=C.a([],t)
e=new C.aK(e0,A.ak,d7,d7,f)
f.push(new C.b0(c3-v,d9))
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
s.r=G.amF.j(0.9).gp(0)
e3.P(new C.m(e0*d8+t*10,d9-v*d9*0.9),1.5,s)}break
case 15:e0=$.U()
v=C.M()
v.san(B.uO(e4,D.cCU,d7))
e3.aF(e1,v)
v=C.M()
v.r=A.is.gp(0)
e3.P(new C.m(d8*0.7,d9*0.28),d9*0.12,v)
for(v=d8+20,t=d8/12,s=6.283185307179586*e5,r=y.v,h=0;h<5;e0=q,h=c5){q=C.a([],r)
n=new C.aK(e0.r,A.ak,d7,d7,q)
q.push(new C.b0(0,d9))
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
e0=D.dfy[h]
q=$.U()
k=new C.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=e0.gp(0)
e3.ae(n,k)}break
case 16:v=$.U()
t=C.M()
t.san(B.uO(e4,D.ds5,d7))
e3.aF(e1,t)
c6=Math.sin(6.283185307179586*e5)*0.18
t=e3.c
J.bs(t.save())
s=d8/2
t.translate(s,0)
e3.jB(0,c6)
v=new C.aK(v.r,A.ak,d7,d7,C.a([],y.v))
r=-d8
v.E(new C.b0(r*0.03,0))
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
e=C.a([A.eK,A.ev,A.eK],k)
f.san(new C.a7h(new C.m(0,0),new C.m(q,0),e,A.mf,A.w,d7))
e3.aF(new C.a5(g,0,g+q,e0),f)}j=j?0:c7
g=new C.ar(A.V,A.S,A.X,A.Y,A.W)
g.r=A.kL.gp(0)
e3.aF(new C.a5(j,0,j+s,r),g)}break
case 17:e0=$.U()
v=C.M()
v.san(C.wH(e1.gbE(),d8*0.7,D.dh1,A.mf,A.w,d7,d7,0))
e3.aF(e1,v)
v=e3.c
J.bs(v.save())
v.translate(d8/2,d9/2)
e3.jB(0,e5*6.283185307179586/8)
for(t=y.v,e0=e0.r,u=0;u<16;u+=2){c9=6.283185307179586*u/16
d0=6.283185307179586*(u+1)/16
s=C.a([],t)
r=new C.aK(e0,A.ak,d7,d7,s)
s.push(new C.b0(0,0))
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
e0.san(B.uO(e4,D.dAc,d7))
e3.aF(e1,e0)
for(e0=6.283185307179586*e5,v=e0*2,u=0;u<7;++u){t=x.$0()
s=Math.sin(e0+u*1.1)
r=x.$0()
q=Math.sin(v+u)
k=new C.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=D.dzo[A.n.F(u,4)].j(0.7).gp(0)
k.y=A.DE
e3.P(new C.m(d8*(0.1+0.8*t)+q*10,d9*(0.5+0.38*s)),d9*(0.1+0.08*r),k)}break
case 19:$.U()
e0=C.M()
e0.san(B.uO(e4,D.dnL,D.aFi))
e3.aF(e1,e0)
for(u=0;u<40;++u){e0=x.$0()
v=x.$0()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.6).gp(0)
e3.P(new C.m(e0*d8,v*d9*0.45),0.7,t)}e0=C.M()
e0.r=G.P2.gp(0)
e3.P(new C.m(d8*0.8,d9*0.2),d9*0.07,e0)
m=-d8*0.02
for(e0=d9-8,v=e5*6,d1=0;m<d8;){d2=d8*(0.07+x.$0()*0.07)
d3=d9*(0.25+x.$0()*0.4)
t=d9-d3
s=m+d2
$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=D.bpj.gp(0)
e3.aF(new C.a5(m,t,s,t+d3),r)
for(d4=t+6,d5=m+4,t=s-6,s=d1*31;d4<e0;d4+=11)for(r=d4*7,q=d4+6,d6=d5;d6<t;d6+=9)if(A.n.F(s+A.h.S(r)+A.h.S(d6*3)+A.h.bb(v),5)!==0){k=D.bsG.j(0.85)
$.U()
j=new C.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=k.gp(0)
e3.aF(new C.a5(d6,d4,d6+4,q),j)}m+=d2+2;++d1}break}},
ipR(d){if(d<0.36363636363636365)return 7.5625*d*d
if(d<0.7272727272727273){d-=0.5454545454545454
return 7.5625*d*d+0.75}if(d<0.9090909090909091){d-=0.8181818181818182
return 7.5625*d*d+0.9375}d-=0.9545454545454546
return 7.5625*d*d+0.984375},
iAT(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new B.fzz(),o=f<=1,n=o?0:e/(f-1),m=o?0:e/(f-1)
o=g/0.5
x=A.h.D((o-m*0.45)/0.55,0,1)
w=g<0.86?1:A.h.D((1-g)/0.14,0,1)
v=new C.dZ()
v.cP(e*53+11)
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
if(u)p.w=(e&1)===0?A.be:A.c9
break
case"zoom":p.c=p.d=A.n4.aC(0,x)
p.f=x*w
break
case"rainbow":p.w=new H.pN(1,A.h.F(g*360+e*40,360),0.75,1).jq()
break
case"drop":p.b=-(1-B.ipR(x))*h*4
p.f=A.h.D(x*6,0,1)*w
break
case"fly":p.a=-(1-A.ej.aC(0,x))*i*0.8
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
p.a=o*(v.ah()-0.5)*i
p.b=o*(v.ah()-0.5)*h*6
p.e=o*(v.ah()-0.5)*6
p.f=w
break}return p},
E8(d,e,f,g){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,g==null?f:x,x,x,x,x,x,x,x,x,e,x,x,A.u,g,1,!0,x,x,x,x,x,x,x,x),d),A.a8,A.cb,x,A.e8,A.cc)
w.eO()
return w},
iwc(d,e,f,g,h,i,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.h.D(i,0,1)
if(j<=0.01)return
x=B.E8(e,f,k,k)
w=x.b
v=-w.c/2
w=w.a.c
w=-w.gb5(w)/2
u=new C.m(v,w)
t=x.b
s=t.c
t=t.a.c
r=new C.a5(v,w,v+s,w+t.gb5(t))
q=new B.fLg(j)
p=new B.fLh(e,f,d,u)
switch(g){case"outline":p.$2(q.$1(h),f*0.07)
break
case"three":t=C.ap(h,A.v,0.55)
t.toString
for(o=9;o>=1;--o){s=C.ap(h,t,o/9)
s.toString
n=o*f
B.E8(e,f,q.$1(s),k).a6(d,new C.m(v+n*0.012,w+n*0.014))}B.E8(e,f,q.$1(h),k).a6(d,u)
break
case"neon":p.$3$blur(q.$2(h,0.9*(0.6+0.4*a0)),f*0.16,new C.h5(A.G,f*0.2))
p.$2(q.$2(h,0.9),f*0.07)
p.$2(q.$2(A.c,0.95),f*0.025)
break
case"gradient":$.U()
m=C.M()
w=r.gaNZ()
v=r.gaI4()
t=C.ap(h,A.c,0.45)
t.toString
t=q.$1(t)
s=q.$1(h)
n=C.ap(h,A.aB,0.6)
n.toString
m.san(C.jV(w,v,C.a([t,s,q.$1(n)],y.O),A.mf,A.w,k))
B.E8(e,f,k,m).a6(d,u)
break
case"sticker":B.E8(e,f,q.$2(A.v,0.3),k).a6(d,u.a_(0,new C.m(f*0.04,f*0.06)))
p.$2(q.$1(A.c),f*0.2)
p.$4$blur$shift(q.$1(A.ay),f*0.24,k,A.J)
p.$2(q.$1(A.c),f*0.17)
B.E8(e,f,q.$1(h),k).a6(d,u)
break
case"retro":t=H.a7F(h)
l=new H.pN(t.a,A.h.F(H.a7F(h).b+150,360),t.c,t.d).jq()
for(o=5;o>=1;--o){t=o*f*0.014
B.E8(e,f,q.$1(l),k).a6(d,new C.m(v+t,w+t))}p.$2(q.$1(A.ay),f*0.05)
B.E8(e,f,q.$1(h),k).a6(d,u)
break
case"gold":$.U()
m=C.M()
m.san(C.jV(r.gaNZ(),r.gaI4(),C.a([q.$1(A4.CZ),q.$1(A.d0),q.$1(A.df),q.$1(A.wT),q.$1(A.iP)],y.O),D.dM4,A.w,k))
p.$2(q.$1(A.tA),f*0.06)
B.E8(e,f,k,m).a6(d,u)
break
default:B.E8(e,f,q.$1(h),k).a6(d,u)}},
hYz(a5,a6,a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=a5.c
J.bs(a4.save())
x=a6.a
w=a6.b
a4.clipRect(C.hF(new C.a5(0,0,0+x,0+w)),$.lf()[1],!0)
B.iME(a5,a6,a7,a8)
v=x<w?0.9:1
u=b0*x/360*v
v=A.a.i(b3)
if(v.length===0)t=C.a(["\u2026"],y.s)
else{v=new C.mU(v)
t=C.B(v,C.a3(v).k("L.E"))}v=C.a([],y.n)
for(s=t.length,r=0;r<t.length;t.length===s||(0,C.I)(t),++r){q=t[r]
p=q===" "
o=B.E8(p?"n":q,u,a3,a3).b.c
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
l=A.d.cI(i,0,new B.hc3(v))
k=0}A.d.gal(m).push(j)
l+=v[j]}g=u*1.15
f=w/2-m.length*g/2+g/2
for(w=x/2,e=0;e<m.length;++e){d=m[e]
a0=w-A.d.cI(d,0,new B.hc4(v))/2
for(s=d.length,p=f+e*g,r=0;r<d.length;d.length===s||(0,C.I)(d),++r,a0=a1){j=d[r]
o=v[j]
a1=a0+o
if(t[j]===" ")continue
a2=B.iAT(b1,j,t.length,a7,u,x,a9)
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
B.iwc(a5,o,u,b2,h,a2.f,a2.x)
a4.restore()}}a4.restore()},
hyV(d,e,f,g,h,i,j,k,l,m){var x=0,w=C.j(y.D),v,u,t,s,r
var $async$hyV=C.e(function(n,o){if(n===1)return C.f(o,w)
for(;;)switch(x){case 0:u=d>=1
t=A.h.S(u?i:i*d)
s=A.h.S(u?i/d:i)
r=A.h.S(3.2*h)
v=B.ak7(Math.max(t,s)*22/360,h,new B.haK(t,s,r,m,j,l,e,f,g),r,s,k,t)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$hyV,w)},
fES:function fES(d,e,f){this.a=d
this.b=e
this.c=f},
hc2:function hc2(d){this.a=d},
fzz:function fzz(){var _=this
_.b=_.a=0
_.d=_.c=1
_.e=0
_.f=1
_.r=0
_.w=null
_.x=0},
fLg:function fLg(d){this.a=d},
fLh:function fLh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bd6:function bd6(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
hc3:function hc3(d){this.a=d},
hc4:function hc4(d){this.a=d},
haK:function haK(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
YG:function YG(d){this.a=d},
avI:function avI(d,e,f){var _=this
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
_.by$=e
_.ab$=f
_.c=_.a=null},
crH:function crH(d,e){this.a=d
this.b=e},
crC:function crC(d){this.a=d},
crD:function crD(d){this.a=d},
crB:function crB(d,e){this.a=d
this.b=e},
crE:function crE(d,e){this.a=d
this.b=e},
crF:function crF(d){this.a=d},
crG:function crG(d){this.a=d},
crr:function crr(d){this.a=d},
crs:function crs(d){this.a=d},
crq:function crq(){},
crt:function crt(d,e){this.a=d
this.b=e},
cru:function cru(d,e){this.a=d
this.b=e},
crp:function crp(d,e){this.a=d
this.b=e},
crv:function crv(d,e){this.a=d
this.b=e},
cro:function cro(d,e){this.a=d
this.b=e},
crw:function crw(d,e){this.a=d
this.b=e},
crn:function crn(d,e){this.a=d
this.b=e},
crx:function crx(d,e){this.a=d
this.b=e},
crm:function crm(d,e){this.a=d
this.b=e},
cry:function cry(d){this.a=d},
crl:function crl(d){this.a=d},
crz:function crz(d){this.a=d},
crA:function crA(d){this.a=d},
crk:function crk(d,e){this.a=d
this.b=e},
aIV:function aIV(){},
bdh(){var x=0,w=C.j(y.U),v,u=2,t=[],s,r,q
var $async$bdh=C.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s=$.hsk
x=7
return C.b(s==null?$.hsk=B.cJ3():s,$async$bdh)
case 7:s=e
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
$.hsk=null
throw q
x=6
break
case 3:x=2
break
case 6:case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$bdh,w)},
cJ3(){var x=0,w=C.j(y.U),v,u
var $async$cJ3=C.e(function(d,e){if(d===1)return C.f(e,w)
for(;;)switch(x){case 0:u=B
x=3
return C.b($.ok().DJ("assets/data/world110.json",!1),$async$cJ3)
case 3:v=u.il4(e)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$cJ3,w)},
il4(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=y.j,d=e.a(A.R.aM(0,a1,null)),a0=C.a([],y.h)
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
h=C.aVx(h,g,"",0)
g=C.d6(J.t(q.h(s,"c"),0))
q=C.d6(J.t(q.h(s,"c"),1))
f=new B.adV(p,n,m,k,j,i,h,g,q,r)
f.bGD(q,g,n,m,i,h,p,j,r,k)
a0.push(f)}return new B.adW(a0)},
fWg(d){if(d>=1e12)return A.h.a2(d/1e12,1)+" trillion"
if(d>=1e9)return A.h.a2(d/1e9,2)+" billion"
if(d>=1e6)return A.h.a2(d/1e6,1)+" million"
if(d>=1000)return A.h.a2(d/1000,1)+" thousand"
return A.h.a2(d,0)},
Ig(d){var x,w,v,u=A.n.v(A.h.S(d))
for(x=u.length,w=0,v="";w<x;++w){if(w>0&&A.n.F(x-w,3)===0)v+=","
v+=u[w]}return v.charCodeAt(0)==0?v:v},
adV:function adV(d,e,f,g,h,i,j,k,l,m){var _=this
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
adW:function adW(d){this.a=d},
w9:function w9(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
R4:function R4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
z4:function z4(d,e,f){this.a=d
this.b=e
this.c=f},
R3:function R3(d){this.a=0
this.b=d
this.c=0},
in2(d,e,f){return $.in3.bY(0,d+"|"+C.v(e)+"|"+f.m(),new B.dtW(d,e,f))},
XB:function XB(d){this.a=d},
aHK:function aHK(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.by$=n
_.ab$=o
_.c=_.a=null},
eeV:function eeV(d){this.a=d},
eeW:function eeW(d){this.a=d},
eeU:function eeU(d,e){this.a=d
this.b=e},
eeX:function eeX(d){this.a=d},
eeT:function eeT(d){this.a=d},
eeY:function eeY(d){this.a=d},
eeR:function eeR(d){this.a=d},
eeS:function eeS(d,e,f){this.a=d
this.b=e
this.c=f},
eeQ:function eeQ(d){this.a=d},
eeP:function eeP(){},
eeO:function eeO(d){this.a=d},
efg:function efg(d,e){this.a=d
this.b=e},
efh:function efh(d,e){this.a=d
this.b=e},
ef5:function ef5(d){this.a=d},
ef6:function ef6(d){this.a=d},
ef4:function ef4(d){this.a=d},
ef7:function ef7(d){this.a=d},
eeZ:function eeZ(d,e){this.a=d
this.b=e},
ef_:function ef_(d){this.a=d},
efi:function efi(d,e){this.a=d
this.b=e},
ef3:function ef3(d,e){this.a=d
this.b=e},
efm:function efm(d){this.a=d},
eff:function eff(d){this.a=d},
efn:function efn(d,e){this.a=d
this.b=e},
efe:function efe(d,e){this.a=d
this.b=e},
efo:function efo(d){this.a=d},
efd:function efd(d,e){this.a=d
this.b=e},
efp:function efp(d){this.a=d},
efc:function efc(d,e){this.a=d
this.b=e},
efq:function efq(d){this.a=d},
efb:function efb(d,e){this.a=d
this.b=e},
efr:function efr(d){this.a=d},
efa:function efa(d,e){this.a=d
this.b=e},
efs:function efs(d){this.a=d},
ef9:function ef9(d){this.a=d},
eft:function eft(d){this.a=d},
ef8:function ef8(d){this.a=d},
efj:function efj(d){this.a=d},
ef2:function ef2(d){this.a=d},
efk:function efk(d){this.a=d},
ef1:function ef1(d){this.a=d},
efl:function efl(d){this.a=d},
ef0:function ef0(d){this.a=d},
eeN:function eeN(){},
eeM:function eeM(d){this.a=d},
eeL:function eeL(d){this.a=d},
blb:function blb(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dtW:function dtW(d,e,f){this.a=d
this.b=e
this.c=f},
dtX:function dtX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQh:function aQh(){},
aQi:function aQi(){},
ai8(d,e,f,g,h){return new B.bAe(d,e,f,g,h)},
bAe:function bAe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fGv:function fGv(){},
fGw:function fGw(){},
fGx:function fGx(){},
fGy:function fGy(){},
fGz:function fGz(){},
fGA:function fGA(){},
fGB:function fGB(){},
YJ:function YJ(d){this.a=d},
bqK:function bqK(){this.d=$
this.c=this.a=null},
f2l:function f2l(){},
f2m:function f2m(){},
f2i:function f2i(d){this.a=d},
f2j:function f2j(d){this.a=d},
f2h:function f2h(d){this.a=d},
f2k:function f2k(){},
f2g:function f2g(d,e){this.a=d
this.b=e},
f2f:function f2f(d){this.a=d},
inv(){var x,w,v=y.n,u=C.a([],v)
for(x=0;x<260;++x){w=new C.dZ()
w.cP(x)
u.push(w.ah()*3.141592653589793*2)}v=C.a([],v)
for(x=0;x<260;++x){w=new C.dZ()
w.cP(x+900)
v.push(2.2+w.ah())}return new B.bqx(new C.cB(null,y.z),new B.R3(A.cX),A.J,A.az,u,v,$,A.bG,0,C.a([],y.X),null,null)},
inx(d){return d===0?0:30+150*Math.sqrt(d/30.1)},
inw(d){return 1.5+1.6*Math.log(d.d/1000+1)},
hNh(d,e,f){return $.io8.bY(0,d+"|"+C.v(e)+"|"+f.m(),new B.fnu(d,e,f))},
Yt:function Yt(d){this.a=d},
bqx:function bqx(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.by$=n
_.ab$=o
_.c=_.a=null},
eVI:function eVI(d,e){this.a=d
this.b=e},
eVT:function eVT(d,e){this.a=d
this.b=e},
eVU:function eVU(d,e){this.a=d
this.b=e},
eVQ:function eVQ(d){this.a=d},
eVR:function eVR(d){this.a=d},
eVS:function eVS(d){this.a=d},
eVV:function eVV(d){this.a=d},
eVP:function eVP(d){this.a=d},
eVW:function eVW(d,e){this.a=d
this.b=e},
eVX:function eVX(d){this.a=d},
eVO:function eVO(d,e){this.a=d
this.b=e},
eVY:function eVY(d){this.a=d},
eVN:function eVN(d,e){this.a=d
this.b=e},
eVZ:function eVZ(d){this.a=d},
eVM:function eVM(d){this.a=d},
eW_:function eW_(d){this.a=d},
eVL:function eVL(d){this.a=d},
eW0:function eW0(d){this.a=d},
eVK:function eVK(d){this.a=d},
eW1:function eW1(d){this.a=d},
eVJ:function eVJ(d){this.a=d},
eVH:function eVH(){},
eVG:function eVG(){},
eVF:function eVF(d){this.a=d},
eVE:function eVE(d){this.a=d},
byg:function byg(d,e){this.b=d
this.a=e},
fnu:function fnu(d,e,f){this.a=d
this.b=e
this.c=f},
fnv:function fnv(){},
fnw:function fnw(){},
XC:function XC(d){this.a=d},
aHL:function aHL(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.by$=o
_.ab$=p
_.c=_.a=null},
efx:function efx(){},
eg_:function eg_(){},
efM:function efM(d,e){this.a=d
this.b=e},
efD:function efD(d,e){this.a=d
this.b=e},
efN:function efN(d){this.a=d},
efC:function efC(d){this.a=d},
efO:function efO(d){this.a=d},
efL:function efL(d){this.a=d},
efS:function efS(d){this.a=d},
efK:function efK(d){this.a=d},
efT:function efT(d){this.a=d},
efJ:function efJ(d,e){this.a=d
this.b=e},
efU:function efU(d){this.a=d},
efV:function efV(d){this.a=d},
efI:function efI(d,e){this.a=d
this.b=e},
efW:function efW(d){this.a=d},
efH:function efH(d,e){this.a=d
this.b=e},
efX:function efX(d){this.a=d},
efG:function efG(d,e){this.a=d
this.b=e},
efY:function efY(d){this.a=d},
efF:function efF(d,e){this.a=d
this.b=e},
efZ:function efZ(d){this.a=d},
efE:function efE(d){this.a=d},
efP:function efP(d){this.a=d},
efB:function efB(d){this.a=d},
efQ:function efQ(d){this.a=d},
efA:function efA(d){this.a=d},
efR:function efR(d){this.a=d},
efz:function efz(d){this.a=d},
efw:function efw(d){this.a=d},
efv:function efv(){},
efy:function efy(d,e){this.a=d
this.b=e},
efu:function efu(d){this.a=d},
bgf:function bgf(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
Ym:function Ym(d){this.a=d},
bqu:function bqu(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=1
_.f=5
_.hk$=e
_.mo$=f
_.fp$=g
_.hl$=h
_.by$=i
_.ab$=j
_.c=_.a=null},
eO8:function eO8(d,e){this.a=d
this.b=e},
eO9:function eO9(d,e){this.a=d
this.b=e},
eO7:function eO7(d,e){this.a=d
this.b=e},
eOa:function eOa(d,e){this.a=d
this.b=e},
eO6:function eO6(d,e){this.a=d
this.b=e},
bxO:function bxO(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
flD:function flD(d){this.a=d},
aQj:function aQj(){},
bDA:function bDA(){},
aQQ:function aQQ(){},
bDN:function bDN(){},
aQT:function aQT(){},
bDP:function bDP(){},
int(){var x,w,v,u=C.a([],y.A),t=C.a([],y.g)
for(x=0;x<150;++x){w=new C.dZ()
w.cP(x)
w=w.ah()
v=new C.dZ()
v.cP(x+500)
t.push(new C.m(w,v.ah()))}return new B.bp4(new C.cB(null,y.z),new B.R3(A.cX),u,A.az,t,$,A.bG,0,C.a([],y.X),null,null)},
RD:function RD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
WD:function WD(d){this.a=d},
bp4:function bp4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.by$=m
_.ab$=n
_.c=_.a=null},
dWR:function dWR(){},
dWF:function dWF(){},
dWG:function dWG(d,e){this.a=d
this.b=e},
dWH:function dWH(d,e){this.a=d
this.b=e},
dWE:function dWE(d){this.a=d},
dWD:function dWD(d){this.a=d},
dWJ:function dWJ(d){this.a=d},
dWC:function dWC(d,e){this.a=d
this.b=e},
dWK:function dWK(d){this.a=d},
dWB:function dWB(d){this.a=d},
dWL:function dWL(d){this.a=d},
dWA:function dWA(d){this.a=d},
dWM:function dWM(d){this.a=d},
dWz:function dWz(d){this.a=d},
dWN:function dWN(d){this.a=d},
dWy:function dWy(d){this.a=d},
dWO:function dWO(d){this.a=d},
dWx:function dWx(d){this.a=d},
dWP:function dWP(d){this.a=d},
dWw:function dWw(d){this.a=d},
dWQ:function dWQ(d){this.a=d},
dWv:function dWv(d){this.a=d},
dWI:function dWI(d){this.a=d},
dWu:function dWu(d){this.a=d},
bfC:function bfC(d,e){this.b=d
this.a=e},
ahM:function ahM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Xz:function Xz(d){this.a=d},
bpA:function bpA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u){var _=this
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
_.by$=t
_.ab$=u
_.c=_.a=null},
eed:function eed(d){this.a=d},
ee3:function ee3(d,e){this.a=d
this.b=e},
ee4:function ee4(d,e){this.a=d
this.b=e},
ee2:function ee2(d,e){this.a=d
this.b=e},
ee5:function ee5(d){this.a=d},
ee1:function ee1(d){this.a=d},
ee6:function ee6(d){this.a=d},
ee0:function ee0(d,e){this.a=d
this.b=e},
ee7:function ee7(d){this.a=d},
ee_:function ee_(d,e){this.a=d
this.b=e},
ee8:function ee8(d){this.a=d},
edZ:function edZ(d,e){this.a=d
this.b=e},
ee9:function ee9(d){this.a=d},
edY:function edY(d,e){this.a=d
this.b=e},
eea:function eea(d){this.a=d},
edX:function edX(d){this.a=d},
eeb:function eeb(d){this.a=d},
edW:function edW(d){this.a=d},
eec:function eec(d){this.a=d},
edV:function edV(d){this.a=d},
bl2:function bl2(d,e){this.b=d
this.a=e},
dr5:function dr5(d){this.a=d},
Yh:function Yh(d){this.a=d},
bqt:function bqt(d,e,f,g,h,i,j,k){var _=this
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
_.by$=j
_.ab$=k
_.c=_.a=null},
eLa:function eLa(d,e){this.a=d
this.b=e},
eLb:function eLb(d){this.a=d},
eL9:function eL9(d){this.a=d},
eLc:function eLc(d){this.a=d},
eL8:function eL8(d){this.a=d},
eLd:function eLd(d){this.a=d},
eL7:function eL7(d){this.a=d},
eLe:function eLe(d){this.a=d},
eL6:function eL6(d){this.a=d},
eLf:function eLf(d){this.a=d},
eL5:function eL5(d,e){this.a=d
this.b=e},
eLg:function eLg(d){this.a=d},
eL4:function eL4(d,e){this.a=d
this.b=e},
eLh:function eLh(d){this.a=d},
eL3:function eL3(d,e){this.a=d
this.b=e},
eLi:function eLi(d){this.a=d},
eL2:function eL2(d,e){this.a=d
this.b=e},
bx_:function bx_(d,e){this.b=d
this.a=e},
aPP:function aPP(){},
bDr:function bDr(){},
aQf:function aQf(){},
bDz:function bDz(){},
aQO:function aQO(){},
bDM:function bDM(){},
h9a(d,e,f){return B.iJN(d,e,f)},
iJN(d,e,f){var x=0,w=C.j(y.w),v,u=2,t=[],s,r,q,p,o,n,m
var $async$h9a=C.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=C.i6([d],f)
p=(self.URL||self.webkitURL).createObjectURL(s)
p.toString
r=p
o=C.nr(r)
o.download=e
p=o.style
p.display="none"
q=o
p=document.body
if(p!=null)p.appendChild(q).toString
J.Ik(q)
x=7
return C.b(C.bN(A.j6,null,y.H),$async$h9a)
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
return C.i($async$h9a,w)}},D,E,F,A3,G,K,A4,A5,A6,S,T,H,A7
J=c[1]
C=c[0]
A=c[2]
U=c[281]
V=c[129]
L=c[141]
W=c[92]
M=c[184]
X=c[193]
Y=c[60]
N=c[174]
O=c[128]
P=c[186]
I=c[200]
Q=c[144]
Z=c[157]
A_=c[171]
A0=c[165]
A1=c[259]
A2=c[310]
R=c[185]
B=a.updateHolder(c[35],B)
D=c[3]
E=c[46]
F=c[146]
A3=c[140]
G=c[303]
K=c[290]
A4=c[176]
A5=c[234]
A6=c[161]
S=c[190]
T=c[273]
H=c[63]
A7=c[315]
B.brr.prototype={}
B.RX.prototype={
ga0(d){return this.d}}
B.Yu.prototype={
R(){var x=C.a([],y.G),w=C.a([],y.Z)
return new B.bqy(new C.cB(null,y.z),x,w,A.cX,A.bG,D.Hs,null,null)}}
B.bqy.prototype={
b5Y(d,e){var x,w,v,u=this
if(u.ch)x=!e&&u.y-u.CW<120
else x=!0
if(x)return
u.CW=u.y
x=u.c
x.toString
w=A.n.D(A.h.bb((1-d.b/(C.aH(x,null,y.m).w.a.b*0.7))*10),0,9)
v=D.aEx[A.n.F(w,5)]+12*A.n.ao(w,5)+12
switch(u.z){case"glow":B.mT("synth",v,420,0.3)
break
case"rainbow":B.mT("bell",v,700,0.35)
break
case"stars":B.mT("pluck",v+12,400,0.4)
break
case"sparks":E.dI(2400+u.r.aw(2000),"",60,0,0.18,"noise")
break
default:E.dI(110+u.r.aw(60),"",140,0,0.22,"noise")}},
ckg(d){return this.b5Y(d,!1)},
Y(){var x,w=this
w.a5()
x=w.qs(new B.eWs(w))
x.fX(0)
w.w!==$&&C.aV()
w.w=x},
t(){var x=this.w
x===$&&C.d()
x.t()
this.bEa()},
gb7L(){var x=this.Q
return x<0?new H.pN(1,A.h.F(this.y*0.18,360),0.85,1).jq():D.EQ[x]},
aXU(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.gb7L(),k=m.z
if(k==="fire")x=5
else x=k==="sparks"?4:1
for(k=m.f,w=m.r,v=d.a,u=d.b+0,t=0;t<x;++t){s=w.ah()*3.141592653589793*2
switch(m.z){case"fire":r=w.ah()
q=m.as
p=w.ah()
o=w.ah()
n=C.ap(A.by,A.aC,w.ah())
n.toString
k.push(new B.RX(new C.m(v+(r-0.5)*q,u),new C.m((p-0.5)*40,-60-o*120),n,m.as*(0.3+w.ah()*0.4),m.y,700+w.aw(500)))
break
case"sparks":r=Math.cos(s)
q=Math.sin(s)
p=40+w.ah()*200
o=C.ap(l,A.c,w.ah()*0.6)
o.toString
k.push(new B.RX(d,new C.m(r*p,q*p),o,1.5+w.ah()*3,m.y,600+w.aw(600)))
break
default:r=Math.cos(s)
q=Math.sin(s)
p=10+w.ah()*40
k.push(new B.RX(d,new C.m(r*p,q*p),l,1.2+w.ah()*1.8,m.y,500))}}},
b4n(d,e){var x,w,v,u,t,s=this
s.ay=!0
x=s.z
if(x==="glow"||x==="rainbow"||x==="stars"){w=s.gb7L()
v=s.as
u=s.Q<0||s.z==="rainbow"
t=C.a([],y.g)
s.ax=new B.brr(t,x,w,v,u)
t.push(e)
t=s.ax
t.toString
s.e.push(t)}s.aXU(e)
s.b5Y(e,!0)
s.l(new B.eW3())},
b4m(){this.ax=null
this.l(new B.eW2())},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.p,m=C.a([C.aI(o,o,o,o,D.pf,o,o,o,new B.eWc(p,d),o,o,o,o,"Share",o)],n),l=p.e,k=C.a([C.b5(o,o,o,new B.byj(l,p.f,p.y,p.at,o),A.az)],n)
if(!p.ay&&l.length===0)k.push(D.bhP)
l=C.aA(A.c0,new C.am(A.a0,o,A.b7,A.t,k,o),A.y,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.eWd(p),new B.eWe(p),new B.eWi(p),o,o,o,o,o,o,o,o,o,new B.eWj(p),new B.eWk(p),o,o,o,!1,A.a4)
k=C.a([],n)
for(x=0;x<5;++x){w=D.dgQ[x]
k.push(new B.e8(w.b,p.z===w.a,new B.eWl(p,w),w.c,A.c9,o))}v=C.a([new B.GJ(A.c,p.Q<0,new B.eWm(p),!0,o)],n)
for(u=0;u<8;++u)v.push(new B.GJ(D.EQ[u],p.Q===u,new B.eWn(p,u),!1,o))
t=p.as
t=B.jj(A.c9,A.n.v(A.h.S(t)),"Size",36,4,new B.eWo(p),t)
s=p.ch
r=s?M.ol:R.u6
r=C.a([new B.e8("Sound",s,new B.eWp(p),r,A.c9,o),new B.fQ(A.qh,"Undo",new B.eWf(p),A.c,o),new B.fQ(D.xu,"Clear",new B.eWg(p),A.bZ,o)],n)
for(x=0;x<4;++x){q=D.dAE[x]
r.push(new B.GJ(q,p.at.B(0,q),new B.eWh(p,q),!1,o))}return B.m5(A.c9,m,"Draw with your finger. Pick a brush: Glow leaves a neon line, Rainbow changes colour as you draw, Stars stamps little stars, Sparks and Fire throw live light that fades away.\n\nUndo removes your last line, Clear starts again, and Share saves a picture of your art.",new C.dU(l,p.d),"SPARK PAINTER",C.w(C.a([new B.fm(k,"BRUSH",o),new B.fm(v,"COLOUR",o),t,new B.fm(r,o,o)],n),A.l,o,A.e,A.P,0,A.p))}}
B.byj.prototype={
a6(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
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
q.push(new C.b0(A.d.gH(s).a,A.d.gH(s).b))
p.ac()
for(r=C.T(s),o=r.k("ic<1>"),n=new C.ic(s,1,a2,o),n.mB(s,1,a2,r.c),n=new C.bP(n,n.gI(0),o.k("bP<aj.E>")),o=o.k("aj.E");n.A();){r=n.d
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
s.b=A.ae
s.d=A.bH
s.e=A.dR
r=t.d
s.c=r*2.2
q=t.c
s.r=q.j(0.45).gp(0)
s.y=new C.h5(A.G,r)
a3.ae(p,s)
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.b=A.ae
s.d=A.bH
s.e=A.dR
s.c=r
s.r=q.gp(0)
a3.ae(p,s)
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.b=A.ae
s.d=A.bH
s.e=A.dR
s.c=r*0.35
s.r=A.c.j(0.85).gp(0)
a3.ae(p,s)
break
case"rainbow":for(r=t.d,l=1;l<s.length;++l){k=new H.pN(1,A.n.F(l*5,360),0.85,1).jq()
q=s[l-1]
o=s[l]
$.U()
n=new C.ar(A.V,A.S,A.X,A.Y,A.W)
n.c=r
n.d=A.bH
n.r=k.gp(0)
a3.ag(q,o,n)}break
case"stars":for(q=t.d,o=q*2.1,n=t.c,m=t.e,q*=0.9,j=a2,i=0,h=0,g=0;g<s.length;s.length===r||(0,C.I)(s),++g,j=f){f=s[g]
if(j!=null){e=f.a-j.a
d=f.b-j.b
i+=Math.sqrt(e*e+d*d)}e=A.d.gH(s)
if(e.a===f.a&&e.b===f.b||i>o){a0=h+1
e=m?new H.pN(1,A.n.F(a0*23,360),0.7,1).jq():n
a1.cgs(a3,f,q,h*0.5,e)
h=a0
i=0}}break}}for(x=a1.c,w=x.length,v=a1.d,u=0;u<x.length;x.length===w||(0,C.I)(x),++u){f=x[u]
h=A.h.D((v-f.e)/f.f,0,1)
s=f.a
$.U()
r=new C.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=f.c.j((1-h)*0.9).gp(0)
r.y=K.a3b
a3.P(s,f.d*(1-0.6*h)+1,r)}},
cgs(d,e,f,g,h){var x,w,v,u,t,s,r,q=$.U(),p=C.a([],y.v),o=new C.aK(q.r,A.ak,null,null,p)
for(q=e.a,x=e.b,w=f*0.45,v=0;v<10;++v){u=(v&1)===0?f:w
t=g+v*3.141592653589793/5-1.5707963267948966
s=q+Math.cos(t)*u
r=x+Math.sin(t)*u
if(v===0){s=new C.b0(s,r)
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
B.aQU.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.bcd.prototype={
C(d){var x,w=this,v=null,u=w.c,t=F.aMs.h(0,u)
$.avJ=t==null?"music":t
t=w.d
x=y.p
u=C.a([C.aI(v,v,v,v,A3.nv,v,v,v,new B.cGv(d),v,v,v,v,v,v),C.E(C.c(u,v,1,A.a2,v,v,v,C.l(v,v,t,v,v,v,v,v,v,v,v,14.5,v,v,A.u,v,v,!0,v,1.6,v,v,v,v,v,v),v,v,v),1)],x)
A.d.u(u,w.w)
u.push(C.aI(v,v,v,v,C.V(A.E1,t,v,v,v,22),v,v,v,new B.cGw(w,d),v,v,v,v,"How to play",v))
x=C.a([new C.C(D.bMS,C.A(u,A.l,v,A.e,A.i,0,v,v),v),C.E(w.f,1)],x)
x.push(C.q(v,w.r,A.f,v,v,new C.p(F.CS,v,new C.bE(new C.ax(A.c.j(0.08),1,A.r,-1),A.a1,A.a1,A.a1),v,v,v,A.m),v,v,v,v,A.Dk,v,v,1/0))
return C.c5(v,A.c7,C.bl(!0,C.w(x,A.l,v,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!0),v,!1,!1,v,v)}}
B.e8.prototype={
C(d){var x,w,v,u=this,t=null,s=C.o(999),r=u.d,q=r?u.r.j(0.22):A.c.j(0.06),p=r?u.r:A.c.j(0.12)
p=C.K(p,A.r,r?1.6:1)
x=y.p
w=C.a([],x)
v=u.f
if(v!=null)A.d.u(w,C.a([C.V(v,r?u.r:A.aR,t,t,t,16),A.dU],x))
w.push(C.c(u.c,t,t,t,t,t,t,C.l(t,t,r?A.c:A.ab,t,t,t,t,t,t,t,t,12,t,t,A.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
return new C.C(F.o7,C.aA(t,C.cY(t,C.A(w,A.l,t,A.e,A.P,0,t,t),t,t,A.b0,new C.p(q,t,p,s,t,t,A.m),A.eM,t,t,t,t,A.h4,t,t,t),A.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.cGr(u),t,t,t,t,t,t,!1,A.a4),t)}}
B.fm.prototype={
C(d){var x=null,w=C.a([],y.p),v=this.d
if(v!=null)w.push(new C.a4(54,x,C.c(v,x,x,x,x,x,x,C.l(x,x,A.c.j(0.45),x,x,x,x,x,x,x,x,10.5,x,x,A.u,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x),x))
w.push(C.E(C.cb(C.A(this.c,A.l,x,A.e,A.i,0,x,x),A.t,x,A.y,x,x,x,x,x,A.aJ),1))
return new C.C(A.cA,C.A(w,A.l,x,A.e,A.i,0,x,x),x)}}
B.bce.prototype={
C(d){var x,w,v=this,u=null,t=C.c(v.c,u,u,u,u,u,u,C.l(u,u,A.c.j(0.7),u,u,u,u,u,u,u,u,11.5,u,u,A.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),s=v.w
s=C.acV(d).bjw(s,A.bz,s.j(0.2),s,3.5)
x=v.f
w=v.r
s=C.E(C.a_7(C.kU(u,u,u,u,w,x,u,v.e,A.h.D(v.d,x,w)),s),1)
return new C.a4(u,34,C.A(C.a([new C.a4(78,u,t,u),s,new C.a4(38,u,C.c(v.x,u,u,u,u,u,u,A.LZ,A.dL,u,u),u)],y.p),A.l,u,A.e,A.i,0,u,u),u)}}
B.fQ.prototype={
C(d){var x=this,w=null,v=x.f,u=v.j(0.12)
return new C.C(F.o7,C.aE(!1,A.a3,!0,C.o(12),C.aN(!1,C.o(12),!0,new C.C(A5.aox,C.A(C.a([C.V(x.c,v,w,w,w,17),A.dU,C.c(x.d,w,w,w,w,w,w,C.l(w,w,v,w,w,w,w,w,w,w,w,12,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),A.l,w,A.e,A.P,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new B.cGq(x),w,w,w,w,w,w,w),A.f,u,0,w,w,w,w,w,A.ai),w)}}
B.GJ.prototype={
C(d){var x,w=this,v=null,u=w.d,t=u?34:28,s=u?34:28,r=w.f,q=r?v:w.c
r=r?D.fLg:v
x=u?A.c:A.aS
x=C.K(x,A.r,u?2.5:1)
return C.aA(v,C.cY(v,v,v,v,A.b0,new C.p(q,v,x,v,u?C.a([new C.ac(0,A.G,w.c.j(0.6),A.J,10)],y.V):v,r,A.a6),A.hh,v,s,v,D.aoj,v,v,v,t),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new B.cGx(w),v,v,v,v,v,v,!1,A.a4)}}
B.o5.prototype={
Wj(d,e){var x=C.dA()
x.sf4(C.cE(C.dy(0,0,0,d,0,0),new B.cGs(this,x,e)))
this.hl$.push(x.bp())},
mA(){var x=this,w=x.qs(new B.cGu(x))
w.fX(0)
x.hk$!==$&&C.aV()
x.hk$=w}}
B.cks.prototype={
Mm(d){var x=this.c
x.qk(d&255)
x.qk(A.n.aK(d,8)&255)},
xZ(d,e,f,g,h,i){var x=this,w=x.c
w.K(0,D.cFR)
x.Mm(i)
w.qk(255)
w.qk(0)
w.qk(44)
x.Mm(d)
x.Mm(e)
x.Mm(f)
x.Mm(g)
w.qk(0)
w.qk(8)
x.caL(h)
w.qk(0)},
cSJ(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=k.b
for(x=i,w=j,v=-1,u=-1,t=0;t<i;++t){s=t*j
for(r=0;r<j;++r){q=s+r
if(d[q]!==e[q]){if(r<w)w=r
if(r>v)v=r
if(t<x)x=t
if(t>u)u=t}}}if(v<0){k.xZ(0,0,1,1,new Uint8Array(C.cd(D.czH)),f)
return}p=v-w+1
o=u-x+1
n=new Uint8Array(p*o)
for(t=0;t<o;++t){s=(x+t)*j+w
for(q=t*p,r=0;r<p;++r){m=s+r
l=e[m]
m=l===d[m]?255:l
n[q+r]=m}}k.xZ(w,x,p,o,n,f)},
caL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j={},i=new Int32Array(5003)
A.ik.h6(i,0,5003,-1)
x=new Int32Array(5003)
j.a=9
j.b=j.c=0
w=new Uint8Array(255)
j.d=0
v=new B.cku(j,this,w)
u=new B.ckt(j,v)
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
m.K(0,C.wa(w,0,j.d))}}}
B.fzz.prototype={}
B.bd6.prototype={
a6(d,e){var x=this
B.hYz(d,e,x.b,x.f,x.r,x.w,x.d,x.e,x.c)},
aE(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||d.e!==x.e||d.f!==x.f||!d.r.B(0,x.r)||d.w!==x.w}}
B.YG.prototype={
R(){return new B.avI(new C.au(new C.bd("NGMY",A.bb,A.aP),$.ay()),null,null)}}
B.avI.prototype={
gL2(){var x,w=this,v=w.d
if(v===$){x=C.br(null,C.dy(0,0,0,3200,0,0),null,1,null,w)
x.cV(0)
w.d!==$&&C.bF()
w.d=x
v=x}return v},
guk(){var x=D.EQ[this.w]
return x},
Y(){this.a5()
var x=this.gL2()
x.dr()
x.e1$.K(0,this.gcjD())},
cjE(){var x,w,v,u,t,s,r,q=this,p=q.gL2().x
p===$&&C.d()
x=q.e.a.a
w=Math.max(1,(x.length===0?A.mU:new C.mU(x)).gI(0))
if(q.Q&&p>=q.as)for(x=w-1,v=w<=1,u=0;u<w;++u){t=q.f
s=t==="type"
if(s)r=u/w/1.8
else r=v?0:u/x*0.45
if(q.as<r&&p>=r)if(s)E.dI(1500,"",35,0,0.18,"square")
else if(t==="glitch")E.dI(400+u*60,"",70,0,0.2,"square")
else{t=t==="neon"?"synth":"pluck"
B.mT(t,D.aDp[A.n.F(u,8)]+12,450,0.35)}}q.as=p},
t(){this.gL2().t()
var x=this.e
x.W$=$.ay()
x.V$=0
this.bAy()},
bvj(d){var x
this.l(new B.crH(this,d))
x=this.gL2()
x.il(0,0)
x.cV(0)},
a7s(){var x=0,w=C.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$a7s=C.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.at>=0){x=1
break}s.l(new B.crC(s))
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
k=s.guk()
j=s.x
x=7
return C.b(B.hyV(D.a8v[s.z].b,l,k,j,20,1080,n,new B.crD(s),m,o),$async$a7s)
case 7:q=e
if(J.ab(q)===0){o=C.be("empty")
throw C.Y(o)}x=8
return C.b(B.aV_(q,r),$async$a7s)
case 8:p=e
if(s.c!=null)s.l(new B.crE(s,p))
u=2
x=6
break
case 4:u=3
h=t.pop()
if(s.c!=null)s.l(new B.crF(s))
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new B.crG(s))
case 1:return C.h(v,w)
case 2:return C.f(t.at(-1),w)}})
return C.i($async$a7s,w)},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.at(new C.fD(D.a8v[l.z].b,C.bv(C.o(22),new C.dU(C.ca(l.gL2(),new B.crr(l),k),k),A.ap),k),k,k,k),i=A.c.j(0.06)
i=C.aP(k,A.M,!1,k,!0,A.t,k,C.aQ(),l.e,k,k,k,k,k,2,C.bB(k,new C.b6(4,C.o(14),A.a1),k,k,k,k,"",k,!0,k,k,k,k,k,k,i,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,A.G0,"Type your title",k,k,k,k,k,!0,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k),A.y,!0,k,!0,k,!1,k,A.am,k,k,k,k,k,k,k,28,k,1,k,k,!1,"\u2022",k,new B.crs(l),k,k,k,!1,k,k,!1,k,!0,k,A.ad,k,k,k,k,k,k,k,k,k,k,k,A.ha,!0,A.a8,k,A.an,k,k,k,k)
x=y.p
w=C.a([],x)
for(v=0;v<24;++v){u=D.dGK[v]
w.push(new B.e8(u.b,l.f===u.a,new B.crt(l,u),k,A.by,k))}t=C.a([],x)
for(v=0;v<8;++v){u=D.dgt[v]
t.push(new B.e8(u.b,l.r===u.a,new B.cru(l,u),k,A.c9,k))}s=C.a([],x)
for(r=0;r<20;++r){q=D.dLN[r]
s.push(new B.e8(q.a+" "+q.b,l.y===r,new B.crv(l,r),k,A.aH,k))}q=C.a([],x)
for(r=0;r<8;++r)q.push(new B.GJ(D.EQ[r],l.w===r,new B.crw(l,r),!1,k))
p=C.a([],x)
for(r=0;r<3;++r)p.push(new B.e8(D.a8v[r].a,l.z===r,new B.crx(l,r),k,A.by,k))
p.push(A.b5)
o=l.Q
n=o?"Sound on":"Sound off"
m=o?M.ol:R.u6
p.push(new B.e8(n,o,new B.cry(l),m,A.by,k))
p.push(A.b5)
p.push(new B.fQ(A.oi,"Replay",new B.crz(l),A.c,k))
m=l.x
m=C.a([i,A.N,new B.fm(w,"MOVE",k),new B.fm(t,"LOOK",k),new B.fm(s,"SCENE",k),new B.fm(q,"COLOUR",k),new B.fm(p,"SHAPE",k),B.jj(A.by,A.n.v(A.h.S(m)),"Size",96,28,new B.crA(l),m),A.at],x)
i=l.at
if(i>=0)m.push(new C.C(A.k_,C.w(C.a([C.bv(C.o(6),C.jM(A.bz,k,A.by,8,k,i,k),A.ap),A.at,C.c("Making your animation\u2026 "+A.h.S(i*100)+"%",k,k,k,k,k,k,A.nG,k,k,k)],x),A.l,k,A.e,A.i,0,A.p),k))
else m.push(new C.a4(1/0,k,C.di(A.on,k,D.hiH,l.gcXS(),C.bp(A.by,k,k,k,A.v,k,A.kQ,k,k,k,k,k)),k))
i=l.ax
if(i.length!==0)m.push(new C.C(A.hr,C.c(i,k,k,k,k,k,k,D.fNw,A.K,k,k),k))
return B.m5(A.by,A.fi,"Type a word or a name. Pick how the letters move (24 ways), how they look (8 designs), and a moving background scene (20 designs). The title plays on a loop. Download saves the WHOLE animation as a sharp moving GIF to post or send.",new C.C(A.bD,j,k),"TITLE ANIMATOR",C.w(m,A.l,k,A.e,A.P,0,A.p))},
ga0(d){return this.x}}
B.aIV.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.adV.prototype={
bGD(d,e,f,a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=-999
for(x=h.y,w=x.length,v=g,u=v,t=999,s=999,r=0;q=x.length,r<q;x.length===w||(0,C.I)(x),++r)for(q=A.d.gad(x[r]);q.A();){p=q.gO(0)
o=J.a0(p)
if(o.h(p,0)<t)t=o.h(p,0)
if(o.h(p,0)>u)u=o.h(p,0)
if(o.h(p,1)<s)s=o.h(p,1)
if(o.h(p,1)>v)v=o.h(p,1)}h.z!==$&&C.aV()
h.z=t
h.Q!==$&&C.aV()
h.Q=u
h.as!==$&&C.aV()
h.as=s
h.at!==$&&C.aV()
h.at=v
for(n=0,r=0;r<x.length;x.length===q||(0,C.I)(x),++r){for(w=A.d.gad(x[r]),m=g,l=m,k=999,j=999;w.A();){p=w.gO(0)
o=J.a0(p)
if(o.h(p,0)<k)k=o.h(p,0)
if(o.h(p,0)>l)l=o.h(p,0)
if(o.h(p,1)<j)j=o.h(p,1)
if(o.h(p,1)>m)m=o.h(p,1)}i=Math.max(l-k,m-j)
if(i>n)n=i}h.ax!==$&&C.aV()
h.ax=n
x=h.bJX()
h.ay!==$&&C.aV()
h.ay=x},
bJX(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.y,w=x.length,v=0,u=0;u<x.length;x.length===w||(0,C.I)(x),++u){t=x[u]
for(s=0,r=0;r<t.length-1;r=q){q=r+1
p=(J.t(t[r],1)+J.t(t[q],1))/2*3.141592653589793/180
o=J.t(t[r],0)
n=Math.cos(p)
m=J.t(t[r],1)
l=J.t(t[q],0)
k=Math.cos(p)
s+=o*n*J.t(t[q],1)-l*k*m}v+=Math.abs(s)/2}return v*111.32*111.32},
Hj(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.z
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
B.adW.prototype={
cRT(d,e){var x,w,v,u,t,s,r,q
for(x=d;x>180;)x-=360
while(x<-180)x+=360
for(w=this.a,v=w.length,u=null,t=0;t<w.length;w.length===v||(0,C.I)(w),++t){s=w[t]
if(s.Hj(0,x,e)){if(u!=null){r=s.ax
r===$&&C.d()
q=u.ax
q===$&&C.d()
q=r<q
r=q}else r=!0
if(r)u=s}}return u}}
B.w9.prototype={}
B.R4.prototype={}
B.z4.prototype={}
B.R3.prototype={
fM(d,e,f){var x,w,v,u=this
if(!f)return
if((u.a+=e)<2.8)return
u.a=0
x=u.b
w=D.chx[x.aw(7)]
x=x.hg()?0:12
v=A.n.F(u.c++,3)===0?"flute":"bell"
B.mT(v,w+x-12,2200,0.1)}}
B.XB.prototype={
R(){var x=$.ay()
return new B.aHK(new C.cB(null,y.z),new C.au(A.aw,x),new B.R3(A.cX),D.dxz,A.az,D.a8b,$,A.bG,0,C.a([],y.X),null,null)}}
B.aHK.prototype={
Y(){var x=this
x.a5()
x.mA()
x.a.toString
x.b1N()},
b1N(){var x=this
x.l(new B.eeV(x))
B.bdh().bC(new B.eeW(x),y.P).eF(new B.eeX(x))},
t(){var x=this.e
x.W$=$.ay()
x.V$=0
this.bDz()},
cEG(d){var x,w,v,u,t,s,r,q,p,o
this.r=d
x=C.a([],y.y)
for(w=d.a,v=w.length,u=y.l,t=0;t<w.length;w.length===v||(0,C.I)(w),++t){s=w[t]
r=C.a([],u)
for(q=s.y,p=q.length,o=0;o<q.length;q.length===p||(0,C.I)(q),++o)r.push(new B.eeY(q[o]).$0())
x.push(r)}this.w=x},
gYI(){var x=this.fy
return x.B(0,A.az)?100:Math.min(x.a,x.b)*0.43},
ay7(d,e,f){var x=this
x.at=d
x.ax=e
x.ay=A.h.D(f,1,16)
x.Q=x.as=0},
aEW(d){var x
this.fx=d
x=d.ax
x===$&&C.d()
this.ay7(d.x,d.w,105/Math.max(x,3))
C.f2()
B.mT("bell",(A.d.c6(D.a7L,d.c)+1)*3+12,900,0.45)
E.dI(300,"",280,1.4,0.15,"tri")},
mU(d){var x,w,v,u,t,s,r,q=this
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
cjI(d){var x,w,v,u,t,s,r,q,p,o=this,n=o.r
if(n==null||o.fy.B(0,A.az))return null
x=o.fy
w=o.gYI()
v=o.z
u=(d.a-x.a/2)/(w*v)
t=(x.b/2-d.b)/(o.gYI()*v)
s=u*u+t*t
if(s>1)return null
r=Math.sqrt(1-s)
q=o.x*3.141592653589793/180
p=Math.asin(A.h.D(r*Math.sin(q)+t*Math.cos(q),-1,1))
return n.cRT((o.y*3.141592653589793/180+Math.atan2(u,r*Math.cos(q)-t*Math.sin(q)))*180/3.141592653589793,p*180/3.141592653589793)},
cjH(d){var x=this,w=x.r
if(w==null||A.a.i(d).length===0){x.l(new B.eeR(x))
return}x.l(new B.eeS(x,w,A.a.i(d).toLowerCase()))},
bXy(){var x=null,w=this.c
w.toString
C.cf(x,x,!0,x,new B.eeP(),w,x,!0,!0,y.H)},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.fx,m=y.p,l=C.a([C.aI(o,o,o,o,D.c08,o,o,o,p.gbXx(),o,o,o,o,"Earth facts",o),C.aI(o,o,o,o,D.pf,o,o,o,new B.efg(p,d),o,o,o,o,"Share",o)],m),k=C.cg(new B.efh(p,n)),j=A.c.j(0.06)
j=C.a([C.aP(o,A.M,!1,o,!0,A.t,o,C.aQ(),p.e,o,o,o,o,o,2,C.bB(o,new C.b6(4,C.o(14),A.a1),o,o,o,o,o,o,!0,o,o,o,o,o,o,j,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,A.G0,"Search a country",o,o,o,o,o,!0,o,o,o,!0,!0,!1,o,D.c8Y,o,o,o,o,o,o,o,o,o,o,o,o),A.y,!0,o,!0,o,!1,o,A.am,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,p.gcjG(),o,o,o,!1,o,o,!1,o,!0,o,A.ad,o,o,o,o,o,o,o,o,o,o,o,A.jP,!0,A.a8,o,A.an,o,o,o,o)],m)
if(p.id.length!==0){x=C.a([],m)
for(w=p.id,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
x.push(new B.e8(t.a,!1,new B.efi(p,t),A.mI,A.aH,o))}j.push(new C.C(A.hr,new C.a4(o,38,C.ck(x,o,o,o,o,o,A.aJ,!1),o),o))}j.push(A.aj)
x=C.a([new B.e8("Whole Earth",!1,new B.efm(p),A.i6,A.aH,o)],m)
for(w=D.aMr.gdV(D.aMr),w=w.gad(w);w.A();){v=w.gO(w)
x.push(new B.e8(v.a,!1,new B.efn(p,v),o,A.aH,o))}x.push(new B.e8("Random",!1,new B.efo(p),A.oe,A.aH,o))
j.push(new B.fm(x,"GO TO",o))
x=p.z
j.push(B.jj(A.aH,A.h.a2(x,1)+"x","Zoom",16,0.8,new B.efp(p),x))
x=p.dy
j.push(B.jj(A.by,A.a.b0(A.n.v(A.h.bb(x)),2,"0")+":00","Time",24,0,new B.efq(p),x))
x=p.fr
j.push(B.jj(A.bf,p.cDm(),"Season",365,0,new B.efr(p),x))
x=p.ch
w=p.CW
v=p.cx
s=p.cy
r=p.db
q=r?A.lI:D.IS
j.push(new B.fm(C.a([new B.e8("Spin",x,new B.efs(p),A1.QV,A.aH,o),new B.e8("Night",w,new B.eft(p),A.vx,A.aH,o),new B.e8("Borders",v,new B.efj(p),D.bWb,A.aH,o),new B.e8("Names",s,new B.efk(p),L.E2,A.aH,o),new B.e8("Music",r,new B.efl(p),q,A.aH,o)],m),o,o))
return B.m5(A.aH,l,"A turning Earth with every country on it.\n\nDrag to spin it. Pinch with two fingers, or use the Zoom slider, to get closer. TAP any country to select it: the globe flies there, zooms in, and shows its capital, people, size and more.\n\nType a name in the search box to fly to any country. The buttons jump to a continent. Night shows which side of Earth is dark right now; move the Time slider to turn the day, and the Season slider to see the Sun move north and south through the year.\n\nTurn Music on for quiet space sounds.",k,"EARTH GLOBE",C.w(j,A.l,o,A.e,A.P,0,A.p))},
cDm(){var x,w,v
for(x=this.fr,w=0,v=0;v<12;++v)if(x>=D.aEM[v])w=v
return A.i8[w]+" "+(A.h.bb(x-D.aEM[w])+1)},
cjF(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.ay
j===$&&C.d()
x=j>0?d.e/j:0
w=d.e
v=w/79e8*100
u=d.c
t=new H.pN(1,A.n.F((A.d.c6(D.a7L,u)+1)*47,360),0.55,1).jq()
s=new B.eeN()
r=C.o(20)
q=C.K(t.j(0.6),A.r,1)
p=y.p
o=C.A(C.a([C.q(k,k,A.f,k,k,new C.p(t,k,k,k,k,k,A.a6),k,10,k,k,k,k,k,10),A.aa,C.E(C.c(d.a,k,1,A.a2,k,k,k,A.dv,k,k,k),1),C.aI(k,k,k,k,S.RP,k,k,k,new B.eeM(this),k,k,k,k,k,A.cp)],p),A.l,k,A.e,A.i,0,k,k)
n=d.d
u=C.c(u+(n.length!==0?" \xb7 "+n:""),k,k,k,k,k,k,W.hL,k,k,k)
n=D.dPW.h(0,d.b)
n=s.$2("CAPITAL",n==null?"\u2014":n)
m=w>0
w=C.A(C.a([n,A.aa,s.$2("PEOPLE",m?B.fWg(w):"\u2014")],p),A.l,k,A.e,A.i,0,k,k)
j=s.$2("SIZE",B.Ig(j)+" km\xb2")
if(m)n=(x<10?A.h.a2(x,1):B.Ig(x))+" per km\xb2"
else n="\u2014"
n=C.A(C.a([j,A.aa,s.$2("CROWDING",n)],p),A.l,k,A.e,A.i,0,k,k)
j=s.$2("WORLD SHARE",(v<0.1?A.h.a2(v,3):A.h.a2(v,1))+"% of people")
m=d.f
l=d.r
return C.q(k,C.w(C.a([o,u,A.N,w,A.N,n,A.N,C.A(C.a([j,A.aa,s.$2("ECONOMY",m>0?"$"+B.fWg(m*1e6)+" \xb7 "+l:l)],p),A.l,k,A.e,A.i,0,k,k)],p),A.B,k,A.e,A.P,0,A.p),A.f,k,k,new C.p(D.a_s,k,q,r,k,k,A.m),k,k,k,k,D.aoP,k,k,k)}}
B.blb.prototype={
a6(d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this,d1=null,d2=d7.a,d3=d7.b,d4=$.U(),d5=C.M()
d5.r=D.CM.gp(0)
d6.aF(new C.a5(0,0,0+d2,0+d3),d5)
x=new C.dZ()
x.cP(4)
for(w=0;w<90;++w){d5=x.ah()
v=x.ah()
u=x.ah()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.25+x.ah()*0.5).gp(0)
d6.P(new C.m(d5*d2,v*d3),u*1.2+0.3,t)}d2/=2
d3/=2
s=new C.m(d2,d3)
r=d0.f
d5=C.M()
v=y.O
d5.san(new C.bX(A.z,0.5,A.w,d1,0,C.a([A.L,A.aH.j(0.35),A.L],v),D.dev,d1).aB(0,C.c0(s,r*1.1)))
d6.P(s,r*1.05,d5)
q=C.c0(s,r)
d5=C.M()
d5.san(D.eTC.aB(0,q))
d6.P(s,r,d5)
d5=d6.c
J.bs(d5.save())
u=y.v
d4=new C.aK(d4.r,A.ak,d1,d1,C.a([],u))
d4.E(new C.jQ(q))
d6.ne(0,d4)
p=d0.d*3.141592653589793/180
o=d0.e*3.141592653589793/180
n=Math.sin(p)
m=Math.cos(p)
l=Math.sin(o)
k=Math.cos(o)
j=C.M()
j.b=A.ae
p=j.c=0.7
j.r=A.c.j(0.1).gp(0)
i=new B.dtX(o,n,m,s,r)
for(h=-60;h<=60;h+=30){for(d4=h*3.141592653589793/180,g=d1,f=-180;f<=180;f+=4){e=i.$2(d4,f*3.141592653589793/180)
if(e==null){if(g!=null)d6.ae(g,j)
g=d1}else{t=e.a
d=e.b
if(g==null){a0=$.U()
a1=C.a([],u)
g=new C.aK(a0.r,A.ak,d1,d1,a1)
a1.push(new C.b0(t,d))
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
a1.push(new C.b0(t,d))
g.ac()}else{t=new C.aq(t,d)
g.r.push(t)
d=g.f
if(d!=null)t.aj(d)
g.ac()}}}if(g!=null)d6.ae(g,j)}a2=d0.b
if(a2!=null&&d0.c.length===a2.a.length){a3=C.a([],y.E)
for(d4=a2.a,t=d0.c,d=!d0.y,a0=d0.w,a4=0;a4<d4.length;++a4){a5=d4[a4]
a6=a5===a0
a7=A.n.F((A.d.c6(D.a7L,a5.c)+1)*47,360)
$.U()
a8=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a1=a6?0.35:0.5
a8.r=new H.pN(1,a7,a1,a6?1:0.62).jq().gp(0)
a9=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a9.b=A.ae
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
if(w===0){b4=new C.b0(b4,c6)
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
t.b=A.ae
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
c7=B.in2(a5.a,a1,b0)
b0=c7.b
a1=b0.c
b0=b0.a.c
b0=b0.gb5(b0)
c7.a6(d6,new C.m(e.a-a1/2,e.b-b0/2))}}if(d0.x){c8=-23.44*Math.cos(6.283185307179586*(d0.as+10)/365)*3.141592653589793/180
b8=Math.sin(c8)
b9=Math.cos(c8)
d4=-(d0.Q-12)*15*3.141592653589793/180-o
c9=Math.sin(d4)
c2=Math.cos(d4)
d4=A.h.D(n*b8+m*b9*c2,-1,1)
$.U()
u=C.M()
u.san(new C.bX(A.z,0.5,A.w,d1,0,C.a([A.L,A.L,D.bl1.j(0.78)],v),D.dy2,d1).aB(0,C.c0(new C.m(d2+b9*c9*r,d3-(m*b8-n*b9*c2)*r),r*(1.15+0.5*(1-d4)*0.5))))
d6.P(s,r,u)}$.U()
d2=C.M()
d2.san(new C.bX(A.z,0.5,A.w,d1,0,C.a([A.L,A.v.j(0.4)],v),D.dNn,d1).aB(0,q))
d6.P(s,r,d2)
d5.restore()
d5=C.M()
d5.b=A.ae
d5.c=1.4
d5.r=A.hq.j(0.5).gp(0)
d6.P(s,r,d5)},
aE(d){return!0}}
B.aQh.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.aQi.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a3(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDy()}}
B.bAe.prototype={}
B.YJ.prototype={
R(){return new B.bqK()}}
B.bqK.prototype={
gaYm(){var x=this.d
if(x===$)x=this.d=A.cX.aw(16)
return x},
Y(){this.a5()
B.bdh().fs(new B.f2l(),new B.f2m(),y.P)},
C(d){var x=null,w=C.eS(x,x,x,!0,!0,D.CM,x,1,!0,x,0,!1,x,!1,x,x,C.aI(x,x,x,x,D.avg,x,x,x,new B.f2i(d),x,x,x,x,x,x),x,!0,x,x,x,x,x,D.hm6,x,x,x,1,x,!0),v=C.o(18),u=A.aH.j(0.1),t=C.K(A.aH.j(0.35),A.r,1),s=y.p
return C.c5(w,D.CM,C.ck(C.a([C.q(x,C.A(C.a([D.bZL,A.ar,C.E(C.c(D.djl[this.gaYm()],x,x,x,x,x,x,D.h20,x,x,x),1),C.aI(x,x,x,x,D.ca1,x,x,x,new B.f2j(this),x,x,x,x,"Another fact",x)],s),A.l,x,A.e,A.i,0,x,x),A.f,x,x,new C.p(u,x,t,v,x,x,A.m),x,x,x,x,A.bD,x,x,x),A.aA,C.cg(new B.f2k())],s),x,x,A.a2E,x,x,A.ah,!1),x,!1,!1,x,x)}}
B.Yt.prototype={
R(){return B.inv()}}
B.bqx.prototype={
cuR(d){var x=d.c,w=B.inx(x),v=d.e,u=v<=0?0:6.283185307179586*(this.f/v)+x*1.7
return new C.m(Math.cos(u)*w,Math.sin(u)*w)},
Y(){this.a5()
this.mA()},
mU(d){var x,w,v,u=this
u.e.fM(0,d,u.ay)
u.f=u.f+d*u.r
x=u.Q
if(x!=null){w=u.cuR(x)
v=new C.m(-w.a,-w.b).aI(0,u.w)
w=C.l4(u.x,v,1-Math.exp(-d*5))
w.toString
u.x=w}},
gcjJ(){var x=this.ch
return new C.m(x.a/2,x.b/2).a_(0,this.x)},
cjN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
b5F(d){this.l(new B.eVI(this,d))
C.f2()
B.mT("bell",D.dNB[A.n.F(A.d.c6(D.EN,d),10)]+12,1000,0.5)},
C(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.z,l=y.p,k=C.a([C.aI(n,n,n,n,D.pf,n,n,n,new B.eVT(o,d),n,n,n,n,"Share",n)],l),j=C.cg(new B.eVU(o,m)),i=C.a([new B.e8("All",!1,new B.eVV(o),A.a5F,A.aQ,n)],l)
for(x=0;x<10;++x){w=D.EN[x]
i.push(new B.e8(w.a,o.z===w,new B.eVW(o,w),n,C.b1(w.z),n))}v=Math.log(o.r+1)
u=Math.log(3651)
t=o.r
t=t<10?A.h.a2(t,0)+" d/s":""+A.h.S(t)+" d/s"
u=B.jj(A.aQ,t,"Time",1,0,new B.eVX(o),v/u)
v=o.w
v=B.jj(A.aQ,A.h.a2(v,1)+"x","Zoom",9,0.5,new B.eVY(o),v)
t=o.as
s=o.at
r=o.ax
q=o.ay
p=q?A.lI:D.IS
return B.m5(A.aQ,k,"The Sun and its worlds, each going round at its own real speed. The distances are squeezed so everything fits.\n\nTap a planet, or use the buttons, to fly to it and read about it: how big it is, how long its day and year are, how strong its gravity is, how hot it is, and what you would weigh there.\n\nThe Time slider makes the planets move faster: at high speed you can watch a whole year of Earth go by in seconds, and see how much slower Neptune is. Pinch to zoom and drag to look around.",j,"SOLAR SYSTEM",C.w(C.a([new B.fm(i,"GO TO",n),u,v,new B.fm(C.a([new B.e8("Orbits",t,new B.eVZ(o),n,A.aQ,n),new B.e8("Names",s,new B.eW_(o),n,A.aQ,n),new B.e8("Asteroids",r,new B.eW0(o),n,A.aQ,n),new B.e8("Music",q,new B.eW1(o),p,A.aQ,n)],l),n,n)],l),A.l,n,A.e,A.P,0,A.p))},
cjK(d){var x,w,v,u,t,s=null,r=C.b1(d.z),q=d.c,p=q*8.317,o=new B.eVG(),n=C.o(20),m=C.K(r.j(0.6),A.r,1),l=C.q(s,s,A.f,s,s,new C.p(r,s,s,s,s,s,A.a6),s,12,s,s,s,s,s,12),k=d.b,j=k==="star"
if(j)k="Star"
else k=k==="dwarf"?"Dwarf planet":"Planet"
x=y.p
k=C.A(C.a([l,A.aa,C.E(C.c(d.a+"  \xb7  "+k,s,s,s,s,s,s,A.js,s,s,s),1),C.aI(s,s,s,s,S.RP,s,s,s,new B.eVF(this),s,s,s,s,s,A.cp)],x),A.l,s,A.e,A.i,0,s,s)
l=C.c(d.y,s,s,s,s,s,s,A0.G1,s,s,s)
w=o.$2("WIDTH",B.Ig(d.d*2)+" km")
v=q===0
q=C.A(C.a([w,A.aa,o.$2("FROM THE SUN",v?"\u2014":C.v(q)+" AU ("+B.Ig(q*149.6)+" million km)")],x),A.l,s,A.e,A.i,0,s,s)
w=d.e
w=o.$2("ONE YEAR",w===0?"\u2014":new B.eVH().$1(w))
u=d.f
w=C.A(C.a([w,A.aa,o.$2("ONE DAY",u>=48?A.h.a2(u/24,0)+" Earth days":A.h.a2(u,1)+" hours")],x),A.l,s,A.e,A.i,0,s,s)
u=d.r
t=u>50?0:1
t=C.A(C.a([o.$2("GRAVITY",C.v(u)+" m/s\xb2 \xb7 a 50 kg person weighs "+A.h.a2(50*u/9.81,t)+" kg"),A.aa,o.$2("TEMPERATURE",""+A.n.S(d.x)+"\xb0C")],x),A.l,s,A.e,A.i,0,s,s)
u=o.$2("MOONS",j?"\u2014":""+d.w)
if(v)j="\u2014"
else j=p<90?A.h.a2(p,1)+" minutes":A.h.a2(p/60,1)+" hours"
return C.q(s,C.w(C.a([k,A.at,l,A.N,q,A.N,w,A.N,t,A.N,C.A(C.a([u,A.aa,o.$2("SUNLIGHT TAKES",j)],x),A.l,s,A.e,A.i,0,s,s)],x),A.B,s,A.e,A.P,0,A.p),A.f,s,s,new C.p(D.a_s,s,m,n,s,s,A.m),s,s,s,s,D.aoP,s,s,s)}}
B.byg.prototype={
a6(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=a7.a,a5=a7.b
$.U()
x=C.M()
x.r=D.CM.gp(0)
a6.aF(new C.a5(0,0,0+a4,0+a5),x)
w=new C.dZ()
w.cP(8)
for(v=0;v<110;++v){x=w.ah()
u=w.ah()
t=w.ah()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.2+w.ah()*0.5).gp(0)
a6.P(new C.m(x*a4,u*a5),t*1.2+0.3,s)}a4=this.b
r=a4.gcjJ()
q=a4.w
if(a4.as)for(a5=A.d.gad(D.EN),x=new C.eu(a5,new B.fnv());x.A();){u=a5.gO(0).c
u=u===0?0:30+150*Math.sqrt(u/30.1)
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.b=A.ae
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
a6.P(new C.m(x+s*m,u+p*m),0.9,o)}l=B.inw(A.d.gH(D.EN))*Math.sqrt(q)*1.4
a5=l*3.2
x=C.M()
u=y.O
x.san(new C.bX(A.z,0.5,A.w,a3,0,C.a([A.aQ.j(0.5),A.L],u),a3,a3).aB(0,C.c0(r,a5)))
a6.P(r,a5,x)
x=C.M()
x.san(D.eTw.aB(0,C.c0(r,l)))
a6.P(r,l,x)
if(a4.at){k=B.hNh("Sun",10.5,A.ab)
k.a6(a6,r.a_(0,new C.m(-k.b.c/2,l+4)))}for(a5=A.d.gad(D.EN),x=new C.eu(a5,new B.fnw()),t=q>1.6,s=r.a,p=r.b,o=a6.c;x.A();){j=a5.gO(0)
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
a0.b=A.ae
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
d.san(new C.bX(N.C9,0.5,A.w,a3,0,C.a([A.c,f,a0],u),T.TG,a3).aB(0,C.c0(g,m)))
a6.P(g,m,d)
if(j===a4.z){j=new C.ar(A.V,A.S,A.X,A.Y,A.W)
j.b=A.ae
j.c=2
j.r=A.c.gp(0)
a6.P(g,m+7,j)}if(t&&e==="Earth"){n=a4.f/27.3*2*3.141592653589793
a1=m+11*Math.sqrt(q)
j=Math.cos(n)
d=Math.sin(n)
a0=Math.sqrt(q)
a2=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a2.r=A.c.gp(0)
a6.P(new C.m(i+j*a1,h+d*a1),1.8*a0,a2)}if(t&&e==="Jupiter")for(v=0;v<4;++v){n=a4.f/D.dpN[v]*2*3.141592653589793
a1=m+(6+v*4)*Math.sqrt(q)
j=Math.cos(n)
d=Math.sin(n)
a0=Math.sqrt(q)
a2=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a2.r=A.ab.gp(0)
a6.P(new C.m(i+j*a1,h+d*a1),1.4*a0,a2)}if(a4.at){k=B.hNh(e,10.5,A.ab)
k.a6(a6,new C.m(i+-k.b.c/2,h+(m+4)))}}},
aE(d){return!0}}
B.XC.prototype={
R(){var x=y.i
return new B.aHL(new B.R3(A.cX),C.c4(5,0,!1,x),C.c4(5,0,!1,x),C.c4(5,null,!1,y.B),A.J,A.J,C.a([],y.g),$,A.bG,0,C.a([],y.X),null,null)}}
B.aHL.prototype={
cI4(){var x,w,v,u,t=this
t.x=!0
t.y=0
for(x=t.z,w=t.Q,v=t.as,u=0;u<5;++u){x[u]=0
w[u]=0
v[u]=null}},
cjM(){var x,w,v,u,t=this,s="An oval orbit: it goes round Earth again and again."
t.cx=D.eG6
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
t.l(new B.efx())},
Y(){this.a5()
this.mA()},
mU(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.e.fM(0,d,j.d!=="drop")
if(j.d==="drop"&&j.x){x=d*j.w
j.y+=x
for(w=j.z,v=x/12,u=j.Q,t=j.as,s=0;s<5;++s){if(t[s]!=null)continue
r=D.AS[s]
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
break}}}if(A.d.cF(t,new B.eg_()))j.x=!1}if(j.d==="cannon"&&j.CW){x=d*900/30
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
if(w.length===0||A.d.gal(w).aH(0,j.cx).gcE()>120)w.push(j.cx)
if(w.length>700)A.d.cO(w,0)
if(j.cx.gcE()>6e5)j.CW=!1}},
C(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
if(o==="drop")o=q.bVz()
else o=o==="weight"?q.cPW():q.bNp()
x=y.p
w=C.a([],x)
for(v=0;v<3;++v){u=D.dK2[v]
w.push(new B.e8(u.b,q.d===u.a,new B.efM(q,u),u.c,A.cY,p))}w=C.a([new B.fm(w,p,p)],x)
if(q.d==="drop"){t=q.f
s=q.r
r=s?"Air on":"Air off"
s=C.a([new B.e8("Hammer",!t,new B.efN(q),A_.E0,A.cY,p),new B.e8("Feather",t,new B.efO(q),L.DS,A.cY,p),new B.e8(r,s,new B.efS(q),A.ID,A.aH,p)],x)
r=q.w
A.d.u(w,C.a([new B.fm(s,p,p),B.jj(A.cY,""+A.h.S(r*100)+"%","Slow motion",1,0.05,new B.efT(q),r),new B.fm(C.a([new B.fQ(A.qc,"Drop!",new B.efU(q),A.bf,p)],x),p,p)],x))}if(q.d==="weight"){t=q.at
t=B.jj(A.cY,""+A.h.S(t)+" kg","Your weight",120,20,new B.efV(q),t)
s=q.ax
A.d.u(w,C.a([t,B.jj(A.cY,""+A.h.S(s*100)+" cm","Your jump",1.2,0.1,new B.efW(q),s)],x))}if(q.d==="cannon"){t=q.ay
t=B.jj(A.cY,A.h.a2(t,1)+" km/s","Speed",13,0,new B.efX(q),t)
s=q.ch
A.d.u(w,C.a([t,B.jj(A.cY,A.h.a2(s,1)+"x out","View",8,0.5,new B.efY(q),s),new B.fm(C.a([new B.fQ(A.om,"Fire!",q.gcjL(),A.bf,p),new B.fQ(A.qc,"Falls",new B.efZ(q),A.c,p),new B.fQ(A.q9,"Orbit 7.7",new B.efP(q),A.c,p),new B.fQ(D.bZ9,"Oval 9",new B.efQ(q),A.c,p),new B.fQ(A.E6,"Escape",new B.efR(q),A.c,p)],x),p,p)],x))}return B.m5(A.cY,A.fi,"Gravity is the pull that every thing with mass has on every other thing. The more mass, the stronger the pull.\n\nDROP: let a hammer or a feather fall on the Moon, Mars, Earth, Jupiter and the Sun at the same time. With air switched off they land together on every world (as the Apollo astronauts showed), but a world with stronger gravity makes them land sooner. Switch air on and the feather floats.\n\nWEIGHT: see what you would weigh on each world, and how high you could jump.\n\nNEWTON'S CANNON: fire a ball sideways from a very tall mountain. Too slow and it falls back. At about 7.9 km/s it keeps missing the ground and goes into orbit. At 11.2 km/s it escapes Earth completely. This is how satellites and the Moon stay up.",o,"GRAVITY LAB",C.w(w,A.l,p,A.e,A.P,0,A.p))},
bVz(){return new C.C(D.bHv,C.cg(new B.efw(this)),null)},
cPW(){var x,w,v,u=null,t=[D.flN,D.fnI,D.fnQ,D.foj,D.fnO,D.fos,D.fmB,D.foR,D.fnl],s=y.p,r=C.a([D.h9e,A.T],s)
for(x=0;x<9;++x){w=t[x]
v=C.b1(w.c)
r.push(new C.C(A.cA,new C.c_(A.aJ,A.e,A.i,A.l,u,A.p,u,0,C.a([new C.a4(62,u,C.c(w.a,u,u,u,u,u,u,new C.H(!0,v,u,u,u,u,12.5,A.u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u),u),new C.bu(1,A.b9,new C.Cz(new B.efy(this,w),u),u)],s),u),u))}r.push(A.at)
r.push(D.hbH)
return C.ck(r,u,u,A.hs,u,u,A.ah,!1)},
bNp(){return C.cg(new B.efu(this))}}
B.bgf.prototype={
a6(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.a,i=e.b,h=$.U(),g=C.M()
g.r=D.CM.gp(0)
d.aF(new C.a5(0,0,0+j,0+i),g)
x=new C.dZ()
x.cP(2)
for(w=0;w<80;++w){g=x.ah()
v=x.ah()
u=x.ah()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.2+x.ah()*0.5).gp(0)
d.P(new C.m(g*j,v*i),u*1.1+0.3,t)}j=l.c
s=6371*j
i=l.b
g=C.M()
g.san(new C.bX(A.z,0.5,A.w,k,0,C.a([A.L,A.aH.j(0.35),A.L],y.O),D.dz7,k).aB(0,C.c0(i,s*1.1)))
d.P(i,s*1.06,g)
g=C.M()
g.san(D.eTs.aB(0,C.c0(i,s)))
d.P(i,s,g)
r=i.a_(0,new C.m(0,-s))
h=h.r
g=y.v
q=new C.aK(h,A.ak,k,k,C.a([],g))
v=r.a
u=r.b
t=u+3
q.E(new C.b0(v-16,t))
q.E(new C.aq(v,u-400*j-4))
q.E(new C.aq(v+16,t))
q.E(new C.bA())
t=C.M()
t.r=A.ao.gp(0)
d.ae(q,t)
t=r.a_(0,new C.m(0,-400*j-6))
v=C.M()
v.r=A.c.gp(0)
d.P(t,4,v)
v=l.e
if(v.length>1){g=C.a([],g)
p=new C.aK(h,A.ak,k,k,g)
h=i.a
u=i.b
p.E(new C.b0(h+A.d.gH(v).a*j,u+A.d.gH(v).b*j))
for(v=C.cD(v,1,k,C.T(v).c),t=v.$ti,v=new C.bP(v,v.gI(0),t.k("bP<aj.E>")),t=t.k("aj.E");v.A();){o=v.d
if(o==null)o=t.a(o)
o=new C.aq(h+o.a*j,u+o.b*j)
g.push(o)
n=p.f
if(n!=null)o.aj(n)
p.ac()}$.U()
h=C.M()
h.b=A.ae
h.c=2.4
h.d=A.bH
h.r=A.cY.j(0.9).gp(0)
d.ae(p,h)}if(l.f){h=l.d
m=i.a_(0,new C.m(h.a*j,h.b*j))
j=C.M()
j.r=A.cY.j(0.4).gp(0)
j.y=P.p4
d.P(m,7,j)
j=C.M()
j.r=A.c.gp(0)
d.P(m,4,j)}},
aE(d){return!0}}
B.Ym.prototype={
R(){return new B.bqu(new C.cB(null,y.z),$,A.bG,0,C.a([],y.X),null,null)}}
B.bqu.prototype={
Y(){this.a5()
this.mA()},
mU(d){},
C(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=D.TV[m.e],j=D.TV[m.f],i=k.b>=j.b,h=i?k:j,g=i?j:k
i=h.b
x=g.b
w=i/x
v=y.p
u=C.a([C.aI(l,l,l,l,D.pf,l,l,l,new B.eO8(m,d),l,l,l,l,"Share",l)],v)
t=C.E(C.b5(l,l,l,new B.bxO(g,h,w,l),A.hl),1)
s=h.a
r=w<10?A.h.a2(w,1):B.Ig(w)
q=g.a
r=C.c(s+" is "+r+" times wider than "+q,l,l,l,l,l,l,A.hn,A.K,l,l)
p=B.Ig(w*w*w)
o=A.a.c2(q,"s")?"":"s"
i=C.w(C.a([t,C.q(l,C.w(C.a([r,A.at,C.c("About "+p+" "+q+o+" would fit inside "+s+".",l,l,l,l,l,l,Q.t_,A.K,l,l),A.bs,C.c(q+": "+B.Ig(x*2)+" km wide. "+s+": "+B.Ig(i*2)+" km wide.",l,l,l,l,l,l,Q.yj,A.K,l,l)],v),A.l,l,A.e,A.i,0,A.p),A.f,l,l,l,l,l,l,l,A.app,l,l,1/0)],v),A.l,l,A.e,A.i,0,A.p)
s=C.a([],v)
for(n=0;n<10;++n){x=D.TV[n]
s.push(new B.e8(x.a,m.e===n,new B.eO9(m,n),l,C.b1(x.c),l))}x=C.a([],v)
for(n=0;n<10;++n){t=D.TV[n]
x.push(new B.e8(t.a,m.f===n,new B.eOa(m,n),l,C.b1(t.c),l))}return B.m5(A.c9,u,"Pick two things in space and see them side by side at their true relative size. The text tells you how many times wider one is, and how many of the smaller one would fit inside the bigger.\n\nTry Earth and the Sun, then the Sun and Betelgeuse, to feel how big space really is.",new C.dU(i,m.d),"SIZE COMPARE",C.w(C.a([new B.fm(s,"FIRST",l),new B.fm(x,"SECOND",l)],v),A.l,l,A.e,A.P,0,A.p))}}
B.bxO.prototype={
a6(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=e.b
$.U()
x=C.M()
x.r=D.bsp.gp(0)
d.aF(new C.a5(0,0,0+k,0+j),x)
w=new C.dZ()
w.cP(6)
for(v=0;v<70;++v){x=w.ah()
u=w.ah()
t=w.ah()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.2+w.ah()*0.4).gp(0)
d.P(new C.m(x*k,u*j),t+0.3,s)}r=Math.min(k/2-16,j/2-10)*0.98
q=Math.max(r/this.d,0.8)
k*=0.5
j*=0.5
p=new C.m(k,j)
x=new B.flD(d)
u=this.c
x.$3(p,r,C.b1(u.c))
t=r-q
o=new C.m(k-r+q+6+t*0.1,j+r-q-6-t*0.05)
t=this.b
x.$3(o,q,C.b1(t.c))
x=C.M()
x.b=A.ae
x.c=1.4
x.r=A.ab.gp(0)
d.P(o,q+3,x)
n=C.h2(l,A.cK,l,l,l,C.cX(l,l,l,l,l,l,l,l,l,D.fUg,t.a),A.a8,A.cb,l,A.e8,A.cc)
n.eO()
t=n.b
x=t.c
k=-q
t=t.a.c
if(k-t.gb5(t)-6<4)k=q+6
else{j=n.b.a.c
j=k-j.gb5(j)-6
k=j}n.a6(d,o.a_(0,new C.m(-x/2,k)))
m=C.h2(l,A.cK,l,l,l,C.cX(l,l,l,l,l,l,l,l,l,D.fXS,u.a),A.a8,A.cb,l,A.e8,A.cc)
m.eO()
u=m.b
k=u.c
u=u.a.c
m.a6(d,p.a_(0,new C.m(-k/2,-u.gb5(u)/2)))},
aE(d){return!0}}
B.aQj.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.bDA.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a3(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDA()}}
B.aQQ.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.bDN.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a3(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bE6()}}
B.aQT.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.bDP.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a3(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bE9()}}
B.RD.prototype={}
B.WD.prototype={
R(){return B.int()}}
B.bp4.prototype={
Y(){this.a5()
this.mA()},
mU(d){var x,w,v,u,t,s=this
s.f+=d
s.e.fM(0,d,s.y)
for(x=s.z,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v){u=x[v]
u.a=u.a+d*u.c/Math.pow(u.b,1.5)
t=u.b
t-=d*(0.5+1.6/t)*0.6
u.b=t
if(t<=1){u.e=0;++s.as
E.dI(70,"",500,0.3,0.5,"sine")}}A.d.bt(x,new B.dWR())},
b5G(d){var x,w,v,u=this.Q
if(u.B(0,A.az))return
x=this.gbf_()
w=d.aH(0,new C.m(u.a/2,u.b*0.42))
v=A.h.D(w.gcE()/x,1.5,12)
u=Math.atan2(w.b,w.a)
this.z.push(new B.RD(u,v,1.2,new C.t_(1,30+A.cX.ah()*40,0.9,0.7).jq()))
B.mT("bell",60+A.h.S(12-v)*2,400,0.35)},
gbf_(){var x=this.Q
return Math.min(x.a,x.b)*0.07},
C(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.z,m=Math.sqrt(1-1/A.h.D(n.length===0?3:new C.O(n,new B.dWF(),C.T(n).k("O<1,F>")).eL(0,A.pM),1.0001,99))
n=y.p
x=C.a([C.aI(o,o,o,o,D.pf,o,o,o,new B.dWG(p,d),o,o,o,o,"Share",o)],n)
w=C.cg(new B.dWH(p,m))
v=Math.log(p.r)
u=Math.log(1e10)
t=p.r
t=t<1000?A.h.a2(t,0)+" Suns":B.fWg(t)+" Suns"
u=B.jj(A.bj,t,"Mass",1,0,new B.dWJ(p),v/u)
v=C.a([new B.e8("Star (10)",!1,new B.dWK(p),o,A.bj,o),new B.e8("Cygnus X-1 (21)",!1,new B.dWL(p),o,A.bj,o),new B.e8("Milky Way core (4 million)",!1,new B.dWM(p),o,A.bj,o),new B.e8("M87 (6.5 billion)",!1,new B.dWN(p),o,A.bj,o)],n)
t=p.w
s=p.x
r=p.y
q=r?A.lI:D.IS
return B.m5(A.bj,x,'A black hole is so heavy, squeezed into so small a place, that nothing can get out of it once it crosses the edge, called the event horizon. Not even light.\n\nTap anywhere to throw in a star and watch it spiral inwards, faster and faster. The stars behind the hole look bent, because the hole bends light itself (that is called lensing).\n\nChange the mass to see how big its edge is: if the Sun were squeezed into a ball only 3 km wide it would be a black hole. The "Time" number shows how much slower a clock runs for the star that is closest to the edge, as seen by someone far away.',w,"BLACK HOLE",C.w(C.a([u,new B.fm(v,"LIKE",o),new B.fm(C.a([new B.e8("Glowing ring",t,new B.dWO(p),o,A.bj,o),new B.e8("Bent light",s,new B.dWP(p),o,A.bj,o),new B.e8("Music",r,new B.dWQ(p),q,A.bj,o),new B.fQ(A.nt,"Clear",new B.dWI(p),A.c,o)],n),o,o)],n),A.l,o,A.e,A.P,0,A.p))},
aiG(d,e){var x=null
return C.E(C.w(C.a([C.c(d,x,x,x,x,x,x,D.fPG,x,x,x),A.bs,C.c(e,x,2,x,x,x,x,A6.yf,A.K,x,x)],y.p),A.l,x,A.e,A.i,0,A.p),1)}}
B.bfC.prototype={
a6(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=b0.a,a8=b0.b
$.U()
x=C.M()
x.r=D.bvb.gp(0)
a9.aF(new C.a5(0,0,0+a7,0+a8),x)
x=a7/2
w=a8*0.42
v=new C.m(x,w)
u=this.b
t=u.gbf_()*(0.9+0.35*Math.log(u.r)/2.302585092994046)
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
a7.b=A.ae
a7.c=2
a7.r=A.c.j(0.25).gp(0)
a7.y=K.a3b
a9.P(v,t*1.5,a7)}if(u.w)for(a7=t*0.2,h=0;h<90;++h){g=h/90
a8=1.6+g*2.6
f=t*a8
e=1.4/Math.pow(a8,1.5)
d=g*40
for(a8=1-g,s=0.25+0.6*a8,r=-(f*0.55),a8=0.18*a8,a0=0;a0<4;++a0){a1=d+a0*3.141592653589793/2+u.f*e*2.2
a2=Math.sin(a1)>0
a3=Math.cos(a1)*f
q=Math.sin(a1)
p=C.ap(A.v0,A.fR,g)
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
a8.san(new C.bX(A.z,0.5,A.w,null,0,C.a([A.v,A.v.j(0)],y.O),D.d88,null).aB(0,C.c0(v,a7)))
a9.P(v,a7,a8)
a8=C.M()
a8.r=A.v.gp(0)
a9.P(v,t,a8)
a8=C.M()
a8.b=A.ae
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
p.d=A.bH
m=a4.d
p.r=m.j(A.h.D(a4.b/2,0.2,1)).gp(0)
a9.ag(new C.m(u-r,s-q),new C.m(u+r,s+q),p)
p=new C.ar(A.V,A.S,A.X,A.Y,A.W)
p.r=m.j(0.2).gp(0)
p.y=P.p4
a9.P(new C.m(u,s),6,p)}},
aE(d){return!0}}
B.ahM.prototype={}
B.Xz.prototype={
R(){var x=y.q,w=y.g
return new B.bpA(new C.cB(null,y.z),new B.R3(A.cX),C.a([],x),A.J,A.J,C.a([],x),C.a([],w),C.a([],w),C.a([],w),C.a([],w),A.J,A.J,$,A.bG,0,C.a([],y.X),null,null)}}
B.bpA.prototype={
Y(){this.a5()
this.a2c()
this.mA()},
a2c(){var x,w,v,u,t,s,r,q,p=this,o=new C.dZ()
o.cP(5)
x=C.a([],y.q)
w=p.Q==="elliptical"?1800:2300
for(v=0;v<w;++v)if(p.Q==="elliptical"){u=Math.pow(o.ah(),1.6)
x.push(new B.ahM(u,o.ah()*3.141592653589793*2,(o.ah()-0.5)*0.5*u,25+o.ah()*20))}else{u=Math.pow(o.ah(),0.8)
t=o.aw(p.f)
s=o.ah()
r=t*(6.283185307179586/p.f)+u*p.r+(s-0.5)*(0.55-u*0.25)
s=p.w
if(s>0&&u<0.3*s+0.05){s=o.hg()?0:3.141592653589793
r=s+(o.ah()-0.5)*0.25}s=o.ah()
q=u<0.25?35+o.ah()*15:205+o.ah()*50
x.push(new B.ahM(u,r,(s-0.5)*0.05*(1-u),q))}p.ay=x},
cHV(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.ch=!0
l.CW=D.eIq
l.cx=D.eIu
x=new C.dZ()
x.cP(9)
w=l.cy
A.d.a7(w)
v=C.a([],y.q)
for(u=0;u<900;++u)v.push(new B.ahM(Math.pow(x.ah(),0.8)*0.7,x.ah()*3.141592653589793*2,0,320+x.ah()*30))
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
for(t=l.ay,s=y.r,t=C.cD(t,0,C.dw(900,"count",s),C.T(t).c),p=t.$ti,t=new C.bP(t,t.gI(0),p.k("bP<aj.E>")),p=p.k("aj.E");t.A();){o=t.d
if(o==null)o=p.a(o)
n=o.b
m=Math.cos(n)
o=o.a
w.push(new C.m(m*o,Math.sin(n)*o))}l.db=w
w=C.a([],v)
for(v=l.ay,v=C.cD(v,0,C.dw(900,"count",s),C.T(v).c),s=v.$ti,v=new C.bP(v,v.gI(0),s.k("bP<aj.E>")),s=s.k("aj.E");v.A();){t=v.d
if(t==null)t=s.a(t)
p=t.b
o=Math.sin(p)
t=t.a+0.2
w.push(new C.m(-o*0.6/Math.sqrt(t),Math.cos(p)*0.6/Math.sqrt(t)))}l.dy=w
l.fy=l.fx=A.J
E.dI(110,"",900,0.5,0.45,"sine")},
mU(d){var x,w,v,u,t,s,r,q=this
q.e.fM(0,d,q.y)
x=q.at
w=q.ax
q.at=x+d*0.25*w
if(q.ch){v=d*0.9*w
u=q.CW.aH(0,q.fx)
t=Math.max(0.25,u.gcE())
s=u.eC(0,t).aI(0,0.9/(t*t))
x=q.fy.a_(0,s.aI(0,v))
q.fy=x
w=q.cx.aH(0,s.aI(0,v))
q.cx=w
x=q.fx.a_(0,x.aI(0,v))
q.fx=x
w=q.CW.a_(0,w.aI(0,v))
q.CW=w
r=new B.eed(v)
r.$6(q.db,q.dy,x,w,0.5,0.35)
r.$6(q.dx,q.fr,q.CW,q.fx,0.35,0.5)}},
C(d){var x,w,v,u,t=this,s=null,r=y.p,q=C.a([C.aI(s,s,s,s,D.pf,s,s,s,new B.ee3(t,d),s,s,s,s,"Share",s)],r),p=C.b5(s,s,s,new B.bl2(t,s),A.az),o=A.v.j(0.5),n=C.o(14),m=C.K(A.bz,A.r,1)
if(t.ch)x="Two galaxies falling together. Gravity pulls long tails of stars out. In a few billion years they settle into one big, round galaxy."
else if(t.x)x="Dark matter (purple haze) is about 5 times more than all the stars and gas together. We cannot see it, but its gravity holds the galaxy together."
else x=t.Q==="elliptical"?"An elliptical galaxy: old red and yellow stars swarming in every direction, with little new star making.":"The bright blue arms are where new stars are born. The yellow middle is older stars."
n=C.a([p,C.ao(8,C.q(s,C.c(x,s,s,s,s,s,s,A.LW,s,s,s),A.f,s,s,new C.p(o,s,m,n,s,s,A.m),s,s,s,s,A.bS,s,s,s),s,s,10,10,s,s)],r)
m=C.a([],r)
for(w=0;w<3;++w){v=D.dtH[w]
p=t.Q===v.a&&!t.ch
m.push(new B.e8(v.b,p,new B.ee4(t,v),s,A.hp,s))}m.push(new B.e8("Collide",t.ch,new B.ee5(t),A.xt,A.c9,s))
p=C.a([new B.fm(m,"TYPE",s)],r)
if(t.Q!=="elliptical"&&!t.ch){o=t.f
o=B.jj(A.hp,""+o,"Arms",6,2,new B.ee6(t),o)
m=t.r
A.d.u(p,C.a([o,B.jj(A.hp,A.h.a2(m,1),"Winding",6,0.8,new B.ee7(t),m)],r))}o=t.as
p.push(B.jj(A.hp,""+A.h.S(o*90)+"\xb0","Tilt",1,0.15,new B.ee8(t),o))
o=t.ax
p.push(B.jj(A.hp,A.h.a2(o,1)+"x","Speed",4,0,new B.ee9(t),o))
o=t.x
m=t.z
x=t.y
u=x?A.lI:D.IS
p.push(new B.fm(C.a([new B.e8("Dark matter",o,new B.eea(t),s,A.bj,s),new B.e8("You are here",m,new B.eeb(t),s,A.aQ,s),new B.e8("Music",x,new B.eec(t),u,A.hp,s)],r),s,s))
return B.m5(A.hp,q,'A galaxy is a huge family of stars, gas and dust held together by gravity. Our galaxy, the Milky Way, has 100 to 400 billion stars. Our Sun is one of them, about two thirds of the way out, taking about 230 million years to go once round.\n\nBuild your own: change the number of arms, how tightly they wind, and add a bar through the middle. Try Elliptical for a galaxy shaped like a ball. "Dark matter" shows the invisible stuff that makes the outer stars move faster than the visible stars alone could explain.\n\nCollide: the Milky Way will meet the Andromeda galaxy in about 4.5 billion years. Press Collide to see what that might look like. The stars are so far apart that almost none will actually hit each other.',new C.dU(new C.am(A.a0,s,A.b7,A.t,n,s),t.d),"GALAXY",C.w(p,A.l,s,A.e,A.P,0,A.p))}}
B.bl2.prototype={
a6(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a1.a,d=a1.b
$.U()
x=C.M()
x.r=D.bxB.gp(0)
a0.aF(new C.a5(0,0,0+e,0+d),x)
w=new C.dZ()
w.cP(3)
for(v=0;v<90;++v){x=w.ah()
u=w.ah()
t=w.ah()
s=new C.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.c.j(0.15+w.ah()*0.4).gp(0)
a0.P(new C.m(x*e,u*d),t*1.1+0.2,s)}r=new C.m(e/2,d*0.42)
q=Math.min(e*0.46,d*0.36)
e=this.b
if(e.x){d=q*1.3
x=C.M()
x.san(new C.bX(A.z,0.5,A.w,f,0,C.a([A.aB.j(0.32),A.aB.j(0.12),A.L],y.O),G.a6B,f).aB(0,C.c0(r,d)))
a0.P(r,d,x)}p=new B.dr5(e.as)
d=q*0.3
x=C.M()
x.san(new C.bX(A.z,0.5,A.w,f,0,C.a([A.he.j(0.85),A.as.j(0.3),A.L],y.O),f,f).aB(0,C.c0(r,d)))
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
o.r=new H.pN(1,t,s>200?0.45:0.55,1).jq().j(0.35+(1-u)*0.5).gp(0)
a0.P(j,u<0.3?1.3:1,o)}if(e.z&&e.Q!=="elliptical"){l=e.x?1.1976047904191616:1/Math.pow(0.8300000000000001,1.5)*0.35
e=e.at
d=Math.min(l,6)
j=p.$6(Math.cos(0.9)*0.65,Math.sin(0.9)*0.65,0,r,e*d*0.5,q)
$.U()
d=C.M()
d.b=A.ae
d.c=1.6
d.r=A.aQ.gp(0)
a0.P(j,9,d)
i=C.h2(f,A.cK,f,f,f,D.fMq,A.a8,A.cb,f,A.e8,A.cc)
i.eO()
i.a6(a0,j.a_(0,new C.m(-i.b.c/2,12)))}}else{h=q*0.8
o=C.M()
for(d=e.db,x=d.length,n=0;n<d.length;d.length===x||(0,C.I)(d),++n){g=d[n]
o.r=D.bz4.j(0.6).gp(0)
a0.P(p.$6(g.a,g.b,0,r,0,h),1,o)}for(d=e.dx,x=d.length,n=0;n<d.length;d.length===x||(0,C.I)(d),++n){g=d[n]
o.r=D.bsM.j(0.6).gp(0)
a0.P(p.$6(g.a,g.b,0,r,0,h),1,o)}d=e.fx
d=p.$6(d.a,d.b,0,r,0,h)
$.U()
x=C.M()
x.r=A.he.gp(0)
a0.P(d,5,x)
e=e.CW
e=p.$6(e.a,e.b,0,r,0,h)
x=C.M()
x.r=A.iL.gp(0)
a0.P(e,5,x)}},
aE(d){return!0}}
B.Yh.prototype={
R(){return new B.bqt(new C.cB(null,y.z),new B.R3(A.cX),$,A.bG,0,C.a([],y.X),null,null)}}
B.bqt.prototype={
Y(){this.a5()
this.mA()},
mU(d){var x,w,v,u=this
u.e.fM(0,d,u.Q)
if(!u.x)return
x=u.f
w=u.y
if(x==="seasons")u.r=A.h.F(u.r+d*0.04*w,1)
else{x=A.h.F(u.w+d*0.05*w,1)
u.w=x
v=A.h.bb(x*4)
if(v!==A.h.bb(u.as))B.mT("bell",60+v*4,500,0.35)
u.as=v}},
gcDl(){var x=this.r
if(x<0.25)return"Spring in the north, autumn in the south"
if(x<0.5)return"Summer in the north, winter in the south"
if(x<0.75)return"Autumn in the north, spring in the south"
return"Winter in the north, summer in the south"},
gctl(){var x=this.w
if(x<0.03||x>0.97)return"New Moon"
if(x<0.22)return"Waxing crescent"
if(x<0.28)return"First quarter"
if(x<0.47)return"Waxing gibbous"
if(x<0.53)return"Full Moon"
if(x<0.72)return"Waning gibbous"
if(x<0.78)return"Last quarter"
return"Waning crescent"},
C(d){var x,w,v,u,t,s=this,r=null,q=y.p,p=C.a([C.aI(r,r,r,r,D.pf,r,r,r,new B.eLa(s,d),r,r,r,r,"Share",r)],q),o=C.E(new C.dU(C.b5(r,r,r,new B.bx_(s,r),A.hl),s.d),1)
if(s.f==="seasons")x=s.gcDl()
else{x=s.gctl()
w=A.h.ao(A.h.D(0.5-0.5*Math.cos(s.w*2*3.141592653589793),0,1)*100,1)
v=s.w
if(v>0.45&&v<0.55||v<0.05||v>0.95)v="  \xb7  Spring tides (the biggest)"
else{if(!(v>0.2&&v<0.3))v=v>0.7&&v<0.8
else v=!0
v=v?"  \xb7  Neap tides (the smallest)":""}v=x+"  \xb7  "+w+"% lit"+v
x=v}x=C.w(C.a([o,C.q(r,C.c(x,r,r,r,r,r,r,Z.M8,A.K,r,r),A.f,r,r,r,r,r,r,r,K.aoZ,r,r,1/0)],q),A.l,r,A.e,A.i,0,A.p)
o=s.f
w=s.x
v=w?"Pause":"Play"
w=w?X.vI:A.fV
u=s.Q
t=u?A.lI:D.IS
t=C.a([new B.fm(C.a([new B.e8("Seasons",o==="seasons",new B.eLb(s),A.Ef,A.bv,r),new B.e8("Moon phases",o==="moon",new B.eLc(s),A.vx,A.bv,r),new B.e8(v,!1,new B.eLd(s),w,A.bv,r),new B.e8("Music",u,new B.eLe(s),t,A.bv,r)],q),r,r)],q)
if(s.f==="seasons"){o=s.r
o=B.jj(A.bv,D.dsS[A.n.F(A.h.bb(o*12),12)],"Month",1,0,new B.eLf(s),o)
w=s.z
A.d.u(t,C.a([o,B.jj(A.bv,A.h.a2(w,1)+"\xb0","Tilt",90,0,new B.eLg(s),w)],q))}else{q=s.w
t.push(B.jj(A.bv,""+(A.h.bb(q*29.5)+1),"Day of month",1,0,new B.eLh(s),q))}q=s.y
t.push(B.jj(A.bv,A.h.a2(q,1)+"x","Speed",4,0.2,new B.eLi(s),q))
return B.m5(A.bv,p,"SEASONS: Earth is tipped over by 23.4\xb0. When the north leans towards the Sun it is summer there (long days, high Sun), and winter in the south. Six months later it is the other way round. It is not because Earth gets closer to the Sun. Try setting the tilt to 0\xb0: the seasons vanish!\n\nMOON: the Moon always has one half lit by the Sun. As it goes round Earth we see more or less of the lit half: that is the phase. The Moon also pulls the sea towards it, which makes the tides.",x,"SEASONS & MOON",C.w(t,A.l,r,A.e,A.P,0,A.p))}}
B.bx_.prototype={
a6(b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=b8.a,b4=b8.b,b5=$.U(),b6=C.M()
b6.r=D.CM.gp(0)
b7.aF(new C.a5(0,0,0+b3,0+b4),b6)
x=new C.dZ()
x.cP(4)
for(w=0;w<70;++w){b6=x.ah()
v=x.ah()
u=x.ah()
t=new C.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=A.c.j(0.2+x.ah()*0.4).gp(0)
b7.P(new C.m(b6*b3,v*b4),u+0.3,t)}b6=b3/2
v=b4/2
s=new C.m(b6,v)
u=this.b
if(u.f==="seasons"){r=b3*0.36
q=b4*0.3
b6=C.c1(s,q*2,r*2)
v=C.M()
v.b=A.ae
v.c=1
v.r=A.aS.gp(0)
b7.c5(b6,v)
v=C.M()
v.san(D.eTt.aB(0,C.c0(s,34)))
b7.P(s,22,v)
p=u.r*2*3.141592653589793
o=s.a_(0,new C.m(Math.cos(p)*r,Math.sin(p)*q))
n=Math.min(b3,b4)*0.075
m=u.z*3.141592653589793/180
l=s.aH(0,o).eC(0,s.aH(0,o).gcE())
u=b7.c
J.bs(u.save())
u.translate(o.a,o.b)
b4=C.M()
b4.r=D.bv7.gp(0)
b7.P(A.J,n,b4)
J.bs(u.save())
b5=new C.aK(b5.r,A.ak,b2,b2,C.a([],y.v))
b5.E(new C.jQ(C.c0(A.J,n)))
b7.ne(0,b5)
b5=l.aI(0,n).aI(0,0.35)
b4=n*1.1
b3=C.M()
b3.san(D.eTB.aB(0,C.c0(A.J,b4)))
b7.P(b5,b4,b3)
u.restore()
b3=-m
b4=Math.sin(b3)
b3=-Math.cos(b3)
k=new C.m(b4,b3)
b5=new C.m(-b4,-b3).aI(0,n).aI(0,1.7)
v=k.aI(0,n).aI(0,1.7)
b6=C.M()
b6.c=2
b6.r=A.bZ.gp(0)
b7.ag(b5,v,b6)
b6=k.aI(0,n).aI(0,1.7)
v=C.M()
v.r=A.bZ.gp(0)
b7.P(b6,3.2,v)
b3=b4*l.a+b3*l.b
j=-b3
u.restore()
if(Math.abs(j)<0.12)b3="equinox: day and night equal"
else b3=j*Math.sin(m)*0+b3>0?"north leans to Sun":"south leans to Sun"
i=C.h2(b2,A.cK,b2,b2,b2,C.cX(b2,b2,b2,b2,b2,b2,b2,b2,b2,F.aeb,b3),A.a8,A.cb,b2,A.e8,A.cc)
i.eO()
i.a6(b7,o.a_(0,new C.m(-i.b.c/2,n+12)))}else{h=Math.min(b3*0.34,b4*0.32)
t=C.M()
t.b=A.ae
t.c=1
t.r=A.aS.gp(0)
b7.P(s,h,t)
for(t=b4*0.2,w=0;w<9;++w){g=t+w*b4*0.075
f=new C.ar(A.V,A.S,A.X,A.Y,A.W)
f.r=A.aQ.j(0.6).gp(0)
f.c=2
b7.ag(new C.m(10,g),new C.m(40,g),f)}n=h*0.25
t=C.M()
t.san(new C.bX(new C.dp(-0.5,0),1.1,A.w,b2,0,C.a([D.bpA,D.amN],y.O),D.di4,b2).aB(0,C.c0(s,n)))
b7.P(s,n,t)
p=3.141592653589793+u.w*2*3.141592653589793
e=s.a_(0,new C.m(Math.cos(p)*h,Math.sin(p)*h))
d=h*0.12
t=C.M()
t.r=D.bmb.gp(0)
b7.P(e,d,t)
t=b7.c
J.bs(t.save())
b5=b5.r
g=y.v
f=new C.aK(b5,A.ak,b2,b2,C.a([],g))
f.E(new C.jQ(C.c0(e,d)))
b7.ne(0,f)
f=e.a-d
a0=e.b-d
a1=C.M()
a1.r=A.bP.gp(0)
b7.aF(new C.a5(f,a0,f+d,a0+d*2),a1)
t.restore()
a2=e.aH(0,s).eC(0,e.aH(0,s).gcE())
for(f=a2.a,a0=a2.b,a1=n*0.28,a3=0;a3<2;++a3){a4=F.aAK[a3]
a5=new C.ar(A.V,A.S,A.X,A.Y,A.W)
a5.r=A.aH.j(0.45).gp(0)
a5.y=A.lf
b7.P(new C.m(b6+f*a4*n*1.05,v+a0*a4*n*1.05),a1,a5)}b6=b3-b3*0.17
v=b4*0.18
a6=new C.m(b6,v)
a7=Math.min(b3,b4)*0.1
b4=C.M()
b4.r=D.bm6.gp(0)
b7.P(a6,a7,b4)
a8=0.5-0.5*Math.cos(u.w*2*3.141592653589793)
J.bs(t.save())
b4=new C.aK(b5,A.ak,b2,b2,C.a([],g))
b4.E(new C.jQ(C.c0(a6,a7)))
b7.ne(0,b4)
u=u.w
a9=new C.aK(b5,A.ak,b2,b2,C.a([],g))
b0=u<0.5?1:-1
b3=v-a7
a9.E(new C.b0(b6,b3))
b4=b0>0
a9.aHU(new C.m(b6,v+a7),b4,new C.aO(a7,a7))
if(a8<0.5)b4=b0<0
a9.aHU(new C.m(b6,b3),b4,new C.aO(a7*Math.abs(1-2*a8),a7))
b4=C.M()
b4.r=A.bP.gp(0)
b7.ae(a9,b4)
t.restore()
t=C.M()
t.b=A.ae
t.c=1
t.r=A.aS.gp(0)
b7.P(a6,a7,t)
b1=C.h2(b2,A.cK,b2,b2,b2,D.fMr,A.a8,A.cb,b2,A.e8,A.cc)
b1.eO()
b1.a6(b7,a6.a_(0,new C.m(-b1.b.c/2,a7+6)))}},
aE(d){return!0}}
B.aPP.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.bDr.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a3(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bD3()}}
B.aQf.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.bDz.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a3(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bDv()}}
B.aQO.prototype={
t(){var x=this,w=x.ab$
if(w!=null)w.a8(0,x.gbF())
x.ab$=null
x.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
B.bDM.prototype={
t(){var x,w,v
for(x=this.hl$,w=x.length,v=0;v<x.length;x.length===w||(0,C.I)(x),++v)x[v].a3(0)
x=this.hk$
x===$&&C.d()
x.t()
this.bE4()}}
var z=a.updateTypes(["~()","cs(adW)","P(w9)","P(RX)","az<~>()","~(n)","P(adV)","XB()","Yt()","XC()","WD()","Xz()","Ym()","Yh()","P(RD)","F(RD)"])
B.eWs.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.a,p=d.a,o=A.h.D((p-q.x.a)/1e6,0,0.05)
q.x=d
q.y=A.n.ao(p,1000)
for(p=q.f,x=p.length,w=1-1.2*o,v=0;v<x;++v){u=p[v]
t=u.a
s=u.b
r=s.a
s=s.b
u.a=new C.m(t.a+r*o,t.b+s*o)
u.b=new C.m(r*w,s*w)}A.d.bt(p,new B.eWq(q))
if(q.c!=null)p=p.length!==0||q.ax!=null
else p=!1
if(p)q.l(new B.eWr())},
$S:7}
B.eWq.prototype={
$1(d){return this.a.y-d.e>d.f},
$S:z+3}
B.eWr.prototype={
$0(){},
$S:0}
B.eW3.prototype={
$0(){},
$S:0}
B.eW2.prototype={
$0(){},
$S:0}
B.eWc.prototype={
$0(){return B.v3(this.b,this.a.d,"spark-painter")},
$S:0}
B.eWe.prototype={
$1(d){return this.a.b4n(0,d.b)},
$S:51}
B.eWi.prototype={
$1(d){var x,w=this.a,v=d.b,u=w.ax
if(u!=null){x=u.a
x=x.length===0||A.d.gal(x).aH(0,v).gcE()>2.5}else x=!1
if(x)u.a.push(v)
w.aXU(v)
w.ckg(v)
return null},
$S:19}
B.eWd.prototype={
$1(d){return this.a.b4m()},
$S:37}
B.eWj.prototype={
$1(d){return this.a.b4n(0,d.b)},
$S:24}
B.eWk.prototype={
$1(d){return this.a.b4m()},
$S:55}
B.eWl.prototype={
$0(){var x=this.a
return x.l(new B.eWb(x,this.b))},
$S:0}
B.eWb.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.eWm.prototype={
$0(){var x=this.a
return x.l(new B.eWa(x))},
$S:0}
B.eWa.prototype={
$0(){return this.a.Q=-1},
$S:0}
B.eWn.prototype={
$0(){var x=this.a
return x.l(new B.eW9(x,this.b))},
$S:0}
B.eW9.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.eWo.prototype={
$1(d){var x=this.a
return x.l(new B.eW8(x,d))},
$S:6}
B.eW8.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.eWp.prototype={
$0(){var x=this.a
return x.l(new B.eW7(x))},
$S:0}
B.eW7.prototype={
$0(){var x=this.a
return x.ch=!x.ch},
$S:0}
B.eWf.prototype={
$0(){var x=this.a
return x.l(new B.eW6(x))},
$S:0}
B.eW6.prototype={
$0(){var x=this.a.e
if(x.length!==0)x.pop()},
$S:0}
B.eWg.prototype={
$0(){var x=this.a
return x.l(new B.eW5(x))},
$S:0}
B.eW5.prototype={
$0(){var x=this.a
A.d.a7(x.e)
A.d.a7(x.f)},
$S:0}
B.eWh.prototype={
$0(){var x=this.a
return x.l(new B.eW4(x,this.b))},
$S:0}
B.eW4.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cGv.prototype={
$0(){return C.a6(this.a,!1).hR()},
$S:0}
B.cGw.prototype={
$0(){var x=this.a
return B.hZj(this.b,x.c,x.e,x.d)},
$S:0}
B.hl7.prototype={
$1(d){var x,w=null,v=C.o(24),u=this.a,t=u.j(0.4)
u=C.c(this.b,w,w,w,w,w,w,C.l(w,w,u,w,w,w,w,w,w,w,w,16,w,w,A.u,w,w,!0,w,1.2,w,w,w,w,w,w),w,w,w)
x=C.c(this.c,w,w,w,w,w,w,D.fPT,w,w,w)
return C.en(C.a([C.bG(!1,D.h8j,w,w,!0,w,w,w,new B.hl6(d),w,w)],y.p),w,w,F.mx,x,w,w,w,new C.ba(v,new C.ax(t,1,A.r,-1)),u,w)},
$S:18}
B.hl6.prototype={
$0(){C.a6(this.a,!1).N(null)
return null},
$S:0}
B.cGr.prototype={
$0(){C.f2()
this.a.e.$0()},
$S:0}
B.cGq.prototype={
$0(){C.f2()
this.a.e.$0()},
$S:0}
B.cGx.prototype={
$0(){C.f2()
this.a.e.$0()},
$S:0}
B.cGs.prototype={
$0(){var x=this.a
A.d.U(x.hl$,this.b.bp())
if(x.c!=null)this.c.$0()},
$S:0}
B.cGu.prototype={
$1(d){var x=this.a,w=d.a,v=A.h.D((w-x.mo$.a)/1e6,0,0.04)
x.mo$=d
x.fp$=A.n.ao(w,1000)
x.mU(v)
if(x.c!=null)x.l(new B.cGt())},
$S:7}
B.cGt.prototype={
$0(){},
$S:0}
B.h6a.prototype={
bsJ(d){var x=0,w=C.j(y.D),v,u=this,t,s
var $async$$1=C.e(function(e,f){if(e===1)return C.f(f,w)
for(;;)switch(x){case 0:x=3
return C.b(u.a.$1(d),$async$$1)
case 3:t=f
x=4
return C.b(t.hw(A.a61),$async$$1)
case 4:s=f
t.t()
if(s==null)throw C.Y(C.be("no picture"))
v=J.eE(A.dN.gaT(s),s.byteOffset,s.byteLength)
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$$1,w)},
$1(d){return this.bsJ(d)},
$S:2076}
B.cku.prototype={
$1(d){var x=this.c,w=this.a,v=w.d,u=v+1
w.d=u
x.$flags&2&&C.ak(x)
x[v]=d
if(u===255){v=this.b.c
v.qk(255)
v.K(0,new Uint8Array(C.cd(x)))
w.d=0}},
$S:29}
B.ckt.prototype={
$1(d){var x,w,v=this.a,u=v.c,t=v.b
u=v.c=(u|A.n.e9(d,t))>>>0
t=v.b=t+v.a
for(x=this.b;t>=8;t=u,u=w){x.$1(u&255)
w=v.c>>>8
v.c=w
u=v.b-=8}},
$S:29}
B.fES.prototype={
$0(){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,this.b,x,x,x,x,x,"monospace",x,x,this.c,x,x,A.O,x,x,!0,x,x,x,x,x,x,x,x),this.a),A.a8,A.cb,x,A.e8,A.cc)
w.eO()
return w},
$S:273}
B.hc2.prototype={
$0(){return this.a.ah()},
$S:84}
B.fLg.prototype={
$2(d,e){return d.j(A.h.D(d.a*this.a*e,0,1))},
$1(d){return this.$2(d,1)},
$S:2077}
B.fLh.prototype={
$4$blur$shift(d,e,f,g){var x,w=this
$.U()
x=C.M()
x.b=A.ae
x.c=e
x.e=A.dR
x.r=d.gp(0)
if(f!=null)x.y=f
B.E8(w.a,w.b,null,x).a6(w.c,w.d.a_(0,g))},
$2(d,e){return this.$4$blur$shift(d,e,null,A.J)},
$3$blur(d,e,f){return this.$4$blur$shift(d,e,f,A.J)},
$S:2078}
B.hc3.prototype={
$2(d,e){return d+this.a[e]},
$S:788}
B.hc4.prototype={
$2(d,e){return d+this.a[e]},
$S:788}
B.haK.prototype={
$1(d){return this.bsX(d)},
bsX(d){var x=0,w=C.j(y.I),v,u=this,t,s,r,q,p
var $async$$1=C.e(function(e,f){if(e===1)return C.f(f,w)
for(;;)switch(x){case 0:$.U()
t=new C.pK(new C.pj())
s=u.a
r=u.b
B.hYz(C.wx(t,null),new C.aw(s,r),d/u.c,u.r,u.w,u.x,u.e,u.f,u.d)
q=t.nJ()
x=3
return C.b(q.we(s,r),$async$$1)
case 3:p=f
q.t()
v=p
x=1
break
case 1:return C.h(v,w)}})
return C.i($async$$1,w)},
$S:761}
B.crH.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.crC.prototype={
$0(){var x=this.a
x.at=0
x.ax=""},
$S:0}
B.crD.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.crB(x,d))},
$S:6}
B.crB.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.crE.prototype={
$0(){var x=this.b?"Your animated title is saved (a moving GIF).":"Could not save here. Try another browser."
return this.a.ax=x},
$S:0}
B.crF.prototype={
$0(){return this.a.ax="Could not make the animation. Try a shorter title."},
$S:0}
B.crG.prototype={
$0(){return this.a.at=-1},
$S:0}
B.crr.prototype={
$2(d,e){var x=null,w=this.a,v=w.gL2().x
v===$&&C.d()
return C.b5(x,x,x,new B.bd6(v,w.e.a.a,w.f,w.r,w.y,w.guk(),w.x,x),A.hl)},
$S:52}
B.crs.prototype={
$1(d){return this.a.l(new B.crq())},
$S:2}
B.crq.prototype={
$0(){},
$S:0}
B.crt.prototype={
$0(){return this.a.bvj(this.b.a)},
$S:0}
B.cru.prototype={
$0(){var x=this.a
return x.l(new B.crp(x,this.b))},
$S:0}
B.crp.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.crv.prototype={
$0(){var x=this.a
return x.l(new B.cro(x,this.b))},
$S:0}
B.cro.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.crw.prototype={
$0(){var x=this.a
return x.l(new B.crn(x,this.b))},
$S:0}
B.crn.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.crx.prototype={
$0(){var x=this.a
return x.l(new B.crm(x,this.b))},
$S:0}
B.crm.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.cry.prototype={
$0(){var x=this.a
return x.l(new B.crl(x))},
$S:0}
B.crl.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
B.crz.prototype={
$0(){var x=this.a.gL2()
x.il(0,0)
x.cV(0)},
$S:0}
B.crA.prototype={
$1(d){var x=this.a
return x.l(new B.crk(x,d))},
$S:6}
B.crk.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.eeV.prototype={
$0(){return this.a.k1=!1},
$S:0}
B.eeW.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.eeU(x,d))},
$S:z+1}
B.eeU.prototype={
$0(){return this.a.cEG(this.b)},
$S:0}
B.eeX.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.eeT(x))},
$S:74}
B.eeT.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.eeY.prototype={
$0(){var x,w,v,u=this.a,t=J.a0(u),s=t.gI(u),r=new Float64Array(s*4)
for(x=0;x<t.gI(u);++x){w=J.t(t.h(u,x),0)*3.141592653589793/180
v=J.t(t.h(u,x),1)*3.141592653589793/180
s=x*4
r[s]=Math.sin(v)
r[s+1]=Math.cos(v)
r[s+2]=Math.sin(w)
r[s+3]=Math.cos(w)}return r},
$S:733}
B.eeR.prototype={
$0(){return this.a.id=D.a8b},
$S:0}
B.eeS.prototype={
$0(){var x=this.b.a,w=C.T(x).k("X<1>")
w=C.oJ(new C.X(x,new B.eeQ(this.c),w),6,w.k("L.E"))
x=C.B(w,C.a3(w).k("L.E"))
return this.a.id=x},
$S:0}
B.eeQ.prototype={
$1(d){return A.a.q(d.a.toLowerCase(),this.a)},
$S:z+6}
B.eeP.prototype={
$1(d){var x=null,w=C.cb(C.c("Age: 4.54 billion years\nWidth: 12,742 km (circumference 40,075 km)\nSpin: once every 24 hours, about 1,670 km/h at the equator\nTilt: 23.4 degrees, which gives us the seasons\nOrbit: around the Sun in 365.25 days at about 107,000 km/h\nGravity: 9.81 m/s\xb2 at the surface\nSurface: about 71% ocean and 29% land\nMoon: 384,400 km away; its pull makes the tides\nAtmosphere: 78% nitrogen, 21% oxygen\nFarthest from the Sun in July, closest in January",x,x,x,x,x,x,C.l(x,x,A.ab,x,x,x,x,x,x,x,x,14,x,x,x,x,1.55,!0,x,x,x,x,x,x,x,x),x,x,x),A.t,x,A.y,x,x,x,x,x,A.ah)
return C.en(C.a([C.bG(!1,A.pF,x,x,!0,x,x,x,new B.eeO(d),x,x)],y.p),x,x,F.mx,w,x,x,x,x,D.hjP,x)},
$S:18}
B.eeO.prototype={
$0(){C.a6(this.a,!1).N(null)
return null},
$S:0}
B.efg.prototype={
$0(){return B.v3(this.b,this.a.d,"earth")},
$S:0}
B.efh.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=new C.aw(e.b,e.d)
p.fy=o
x=p.r
w=p.w
v=p.x
u=p.y
t=p.gYI()
s=p.z
r=y.p
o=C.a([C.aA(A.c0,C.b5(q,q,q,new B.blb(x,w,v,u,t*s,s,p.fx,p.CW,p.cx,p.cy,p.dy,p.fr,q),o),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.ef4(p),new B.ef5(p),new B.ef6(p),q,q,q,q,q,q,q,new B.ef7(p),q,q,q,!1,A.a4)],r)
if(p.r==null&&!p.k1)o.push(D.bhi)
if(p.r==null&&p.k1)o.push(C.at(new C.C(A.q5,C.w(C.a([D.c8G,A.T,D.hix,A.aj,D.ha8,A.aA,C.di(A.vO,q,A.BP,p.gca4(),q)],r),A.l,q,A.e,A.P,0,A.p),q),q,q,q))
x=this.b
if(x!=null)o.push(C.ao(8,p.cjF(x),q,q,10,10,q,q))
return new C.dU(new C.am(A.a0,q,A.b7,A.t,o,q),p.d)},
$S:231}
B.ef5.prototype={
$1(d){var x=this.a
x.dx=!0
x.go=x.z
x.at=x.ax=x.ay=null},
$S:250}
B.ef6.prototype={
$1(d){var x,w,v=this.a
if(d.w>=2)v.z=A.h.D(v.go*d.d,0.8,16)
else{x=57.2958/(v.gYI()*v.z)
w=d.a
v.y=v.y-w.a*x
v.x=A.h.D(v.x+w.b*x,-85,85)}},
$S:223}
B.ef4.prototype={
$1(d){var x,w,v=this.a
v.dx=!1
x=57.2958/(v.gYI()*v.z)
w=d.a.a
v.Q=A.h.D(-w.a*x,-160,160)
v.as=A.h.D(w.b*x,-100,100)},
$S:550}
B.ef7.prototype={
$1(d){var x=this.a,w=x.cjI(d.b)
if(w!=null)x.l(new B.eeZ(x,w))
else x.l(new B.ef_(x))},
$S:55}
B.eeZ.prototype={
$0(){return this.a.aEW(this.b)},
$S:0}
B.ef_.prototype={
$0(){return this.a.fx=null},
$S:0}
B.efi.prototype={
$0(){var x=this.a
x.e.bM(0,A.ck)
x.l(new B.ef3(x,this.b))},
$S:0}
B.ef3.prototype={
$0(){var x=this.a
x.id=D.a8b
x.aEW(this.b)},
$S:0}
B.efm.prototype={
$0(){var x=this.a
return x.l(new B.eff(x))},
$S:0}
B.eff.prototype={
$0(){var x=this.a
x.fx=null
x.ay7(15,x.y,1)},
$S:0}
B.efn.prototype={
$0(){var x=this.a
return x.l(new B.efe(x,this.b))},
$S:0}
B.efe.prototype={
$0(){var x=this.b.b
return this.a.ay7(x.a,x.b,x.c)},
$S:0}
B.efo.prototype={
$0(){var x=this.a,w=x.r
if(w!=null)x.l(new B.efd(x,w))},
$S:0}
B.efd.prototype={
$0(){var x=this.b.a
return this.a.aEW(x[A.cX.aw(x.length)])},
$S:0}
B.efp.prototype={
$1(d){var x=this.a
return x.l(new B.efc(x,d))},
$S:6}
B.efc.prototype={
$0(){var x=this.a
x.ay=null
x.z=this.b},
$S:0}
B.efq.prototype={
$1(d){var x=this.a
return x.l(new B.efb(x,d))},
$S:6}
B.efb.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.efr.prototype={
$1(d){var x=this.a
return x.l(new B.efa(x,d))},
$S:6}
B.efa.prototype={
$0(){return this.a.fr=this.b},
$S:0}
B.efs.prototype={
$0(){var x=this.a
return x.l(new B.ef9(x))},
$S:0}
B.ef9.prototype={
$0(){var x=this.a
return x.ch=!x.ch},
$S:0}
B.eft.prototype={
$0(){var x=this.a
return x.l(new B.ef8(x))},
$S:0}
B.ef8.prototype={
$0(){var x=this.a
return x.CW=!x.CW},
$S:0}
B.efj.prototype={
$0(){var x=this.a
return x.l(new B.ef2(x))},
$S:0}
B.ef2.prototype={
$0(){var x=this.a
return x.cx=!x.cx},
$S:0}
B.efk.prototype={
$0(){var x=this.a
return x.l(new B.ef1(x))},
$S:0}
B.ef1.prototype={
$0(){var x=this.a
return x.cy=!x.cy},
$S:0}
B.efl.prototype={
$0(){var x=this.a
return x.l(new B.ef0(x))},
$S:0}
B.ef0.prototype={
$0(){var x=this.a
return x.db=!x.db},
$S:0}
B.eeN.prototype={
$2(d,e){var x=null
return C.E(C.w(C.a([C.c(d,x,x,x,x,x,x,D.aZ0,x,x,x),A.rY,C.c(e,x,2,A.a2,x,x,x,A.XO,x,x,x)],y.p),A.B,x,A.e,A.i,0,A.p),1)},
$S:109}
B.eeM.prototype={
$0(){var x=this.a
return x.l(new B.eeL(x))},
$S:0}
B.eeL.prototype={
$0(){return this.a.fx=null},
$S:0}
B.dtW.prototype={
$0(){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,this.c,x,x,x,x,x,x,x,x,this.b,x,x,A.C,x,x,!0,x,x,x,x,x,D.dnh,x,x),this.a),A.a8,A.cb,x,A.e8,A.cc)
w.eO()
return w},
$S:273}
B.dtX.prototype={
$2(d,e){var x,w,v,u=this,t=Math.sin(d),s=Math.cos(d),r=e-u.a,q=Math.sin(r),p=Math.cos(r)
r=u.b
x=u.c
if(r*t+x*s*p<0)return null
w=u.d
v=u.e
return new C.m(w.a+v*s*q,w.b-v*(x*t-r*s*p))},
$S:2081}
B.fGv.prototype={
$0(){return D.ear},
$S:z+7}
B.fGw.prototype={
$0(){return D.ezi},
$S:z+8}
B.fGx.prototype={
$0(){return D.eat},
$S:z+9}
B.fGy.prototype={
$0(){return D.e0z},
$S:z+10}
B.fGz.prototype={
$0(){return D.eaq},
$S:z+11}
B.fGA.prototype={
$0(){return D.exp},
$S:z+12}
B.fGB.prototype={
$0(){return D.exn},
$S:z+13}
B.f2l.prototype={
$1(d){},
$S:z+1}
B.f2m.prototype={
$1(d){},
$S:74}
B.f2i.prototype={
$0(){return C.a6(this.a,!1).hR()},
$S:0}
B.f2j.prototype={
$0(){var x=this.a
return x.l(new B.f2h(x))},
$S:0}
B.f2h.prototype={
$0(){var x=this.a
return x.d=A.n.F(x.gaYm()+1,16)},
$S:0}
B.f2k.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=(e.b-20)/3,l=y.p,k=C.a([],l)
for(x=$.i2b(),w=m*1.15,v=y.O,u=0;u<7;++u){t=x[u]
s=Math.max(w,140)
r=new C.aO(18,18)
q=t.d
p=new C.ax(q.j(0.5),1,A.r,-1)
o=C.a([q.j(0.28),D.bxx],v)
k.push(C.aA(n,C.q(n,C.w(C.a([C.V(t.c,q,n,n,n,30),A.N,C.c(t.a,n,2,n,n,n,n,D.fUR,A.K,n,n),A.cR,C.c(t.b,n,2,n,n,n,n,D.h_A,A.K,n,n)],l),A.l,n,A.ba,A.i,0,A.p),A.f,n,n,new C.p(n,n,new C.bE(p,p,p,p),new C.bc(r,r,r,r),n,new C.a7(A.ax,A.aD,A.w,o,n,n),A.m),n,s,n,n,A.ct,n,n,m),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new B.f2g(d,t),n,n,n,n,n,n,!1,A.a4))}return C.bV(A.fN,k,A.bp,n,10,10)},
$S:182}
B.f2g.prototype={
$0(){return C.a6(this.a,!1).c7(C.e2(new B.f2f(this.b),!1,null,y.H))},
$S:0}
B.f2f.prototype={
$1(d){return this.a.e.$0()},
$S:44}
B.eVI.prototype={
$0(){var x=this.a
x.Q=x.z=this.b
if(x.w<2.2)x.w=2.6},
$S:0}
B.eVT.prototype={
$0(){return B.v3(this.b,this.a.d,"solar-system")},
$S:0}
B.eVU.prototype={
$2(d,e){var x,w=null,v=this.a,u=new C.aw(e.b,e.d)
v.ch=u
u=C.a([C.aA(A.c0,C.b5(w,w,w,new B.byg(v,w),u),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.eVQ(v),new B.eVR(v),w,w,w,w,w,w,w,new B.eVS(v),w,w,w,!1,A.a4)],y.p)
x=this.b
if(x!=null)u.push(C.ao(8,v.cjK(x),w,w,10,10,w,w))
return new C.dU(new C.am(A.a0,w,A.b7,A.t,u,w),v.d)},
$S:231}
B.eVQ.prototype={
$1(d){var x=this.a
x.y=x.w
x.Q=null},
$S:250}
B.eVR.prototype={
$1(d){var x=this.a
if(d.w>=2)x.w=A.h.D(x.y*d.d,0.5,9)
else x.x=x.x.a_(0,d.a)},
$S:223}
B.eVS.prototype={
$1(d){var x=this.a,w=x.cjN(d.b)
if(w!=null)x.b5F(w)},
$S:55}
B.eVV.prototype={
$0(){var x=this.a
return x.l(new B.eVP(x))},
$S:0}
B.eVP.prototype={
$0(){var x=this.a
x.z=x.Q=null
x.x=A.J
x.w=1},
$S:0}
B.eVW.prototype={
$0(){return this.a.b5F(this.b)},
$S:0}
B.eVX.prototype={
$1(d){var x=this.a
return x.l(new B.eVO(x,d))},
$S:6}
B.eVO.prototype={
$0(){return this.a.r=Math.exp(this.b*Math.log(3651))-1},
$S:0}
B.eVY.prototype={
$1(d){var x=this.a
return x.l(new B.eVN(x,d))},
$S:6}
B.eVN.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.eVZ.prototype={
$0(){var x=this.a
return x.l(new B.eVM(x))},
$S:0}
B.eVM.prototype={
$0(){var x=this.a
return x.as=!x.as},
$S:0}
B.eW_.prototype={
$0(){var x=this.a
return x.l(new B.eVL(x))},
$S:0}
B.eVL.prototype={
$0(){var x=this.a
return x.at=!x.at},
$S:0}
B.eW0.prototype={
$0(){var x=this.a
return x.l(new B.eVK(x))},
$S:0}
B.eVK.prototype={
$0(){var x=this.a
return x.ax=!x.ax},
$S:0}
B.eW1.prototype={
$0(){var x=this.a
return x.l(new B.eVJ(x))},
$S:0}
B.eVJ.prototype={
$0(){var x=this.a
return x.ay=!x.ay},
$S:0}
B.eVH.prototype={
$1(d){var x
if(d>=730){x=d>8000?0:1
x=A.h.a2(d/365.25,x)+" Earth years"}else x=A.h.a2(d,0)+" Earth days"
return x},
$S:265}
B.eVG.prototype={
$2(d,e){var x=null
return C.E(C.w(C.a([C.c(d,x,x,x,x,x,x,D.aZ0,x,x,x),A.rY,C.c(e,x,2,A.a2,x,x,x,A.XO,x,x,x)],y.p),A.B,x,A.e,A.i,0,A.p),1)},
$S:109}
B.eVF.prototype={
$0(){var x=this.a
return x.l(new B.eVE(x))},
$S:0}
B.eVE.prototype={
$0(){var x=this.a
x.Q=x.z=null},
$S:0}
B.fnu.prototype={
$0(){var x=null,w=C.h2(x,A.cK,x,x,x,C.cX(x,x,x,x,x,x,x,x,x,C.l(x,x,this.c,x,x,x,x,x,x,x,x,this.b,x,x,A.C,x,x,!0,x,x,x,x,x,K.U7,x,x),this.a),A.a8,A.cb,x,A.e8,A.cc)
w.eO()
return w},
$S:273}
B.fnv.prototype={
$1(d){return d.c>0},
$S:z+2}
B.fnw.prototype={
$1(d){return d.c>0},
$S:z+2}
B.efx.prototype={
$0(){},
$S:0}
B.eg_.prototype={
$1(d){return d!=null},
$S:376}
B.efM.prototype={
$0(){var x=this.a
return x.l(new B.efD(x,this.b))},
$S:0}
B.efD.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
B.efN.prototype={
$0(){var x=this.a
return x.l(new B.efC(x))},
$S:0}
B.efC.prototype={
$0(){return this.a.f=!1},
$S:0}
B.efO.prototype={
$0(){var x=this.a
return x.l(new B.efL(x))},
$S:0}
B.efL.prototype={
$0(){return this.a.f=!0},
$S:0}
B.efS.prototype={
$0(){var x=this.a
return x.l(new B.efK(x))},
$S:0}
B.efK.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
B.efT.prototype={
$1(d){var x=this.a
return x.l(new B.efJ(x,d))},
$S:6}
B.efJ.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.efU.prototype={
$0(){var x=this.a
return x.l(x.gcI3())},
$S:0}
B.efV.prototype={
$1(d){var x=this.a
return x.l(new B.efI(x,d))},
$S:6}
B.efI.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.efW.prototype={
$1(d){var x=this.a
return x.l(new B.efH(x,d))},
$S:6}
B.efH.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.efX.prototype={
$1(d){var x=this.a
return x.l(new B.efG(x,d))},
$S:6}
B.efG.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.efY.prototype={
$1(d){var x=this.a
return x.l(new B.efF(x,d))},
$S:6}
B.efF.prototype={
$0(){return this.a.ch=this.b},
$S:0}
B.efZ.prototype={
$0(){var x=this.a
return x.l(new B.efE(x))},
$S:0}
B.efE.prototype={
$0(){return this.a.ay=4},
$S:0}
B.efP.prototype={
$0(){var x=this.a
return x.l(new B.efB(x))},
$S:0}
B.efB.prototype={
$0(){return this.a.ay=7.67},
$S:0}
B.efQ.prototype={
$0(){var x=this.a
return x.l(new B.efA(x))},
$S:0}
B.efA.prototype={
$0(){return this.a.ay=9},
$S:0}
B.efR.prototype={
$0(){var x=this.a
return x.l(new B.efz(x))},
$S:0}
B.efz.prototype={
$0(){return this.a.ay=11.3},
$S:0}
B.efw.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a1.b/5,g=a1.d,f=g-60,e=y.p,d=C.a([C.bS(0,new C.bQ(new C.p(D.bvH,i,i,C.o(20),i,i,A.m),A.bn,i,i),0,0,0)],e)
for(x=this.a,w=x.as,v=y.V,u=h/2,g-=f,t=f-54-22,s=x.z,r=0;r<5;++r){q=r*h
p=D.AS[r]
o=C.b1(p.d)
p=C.w(C.a([C.c(p.a,i,i,i,i,i,i,new C.H(!0,o,i,i,i,i,12.5,A.u,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),C.c(C.v(D.AS[r].b)+" m/s\xb2",i,i,i,i,i,i,D.fZQ,i,i,i)],e),A.l,i,A.e,A.i,0,A.p)
o=q+u
n=C.q(i,i,A.f,A.dA,i,i,i,i,i,i,i,i,i,1)
m=s[r]
l=x.f?C.V(L.DS,C.b1(D.AS[r].d),i,i,i,22):C.q(i,i,A.f,i,i,new C.p(C.b1(D.AS[r].d),i,i,i,C.a([new C.ac(0,A.G,C.b1(D.AS[r].d).j(0.6),A.J,10)],v),i,A.a6),i,22,i,i,i,i,i,22)
k=C.q(i,i,A.f,C.b1(D.AS[r].d).j(0.6),i,i,i,3,i,A.fF,i,i,i,i)
j=w[r]
if(j==null)j=x.x?"\u2026":"\u2014"
else j=A.h.a2(j,2)+" s"
j=C.c(j,i,i,i,i,i,i,A.uI,i,i,i)
A.d.u(d,C.a([new C.cS(q,8,i,i,h,i,p,i),new C.cS(o-0.5,54,i,g,i,i,n,i),new C.cS(o-11,54+t*(m/20),i,i,i,i,l,i),new C.cS(q,i,i,8,h,i,C.w(C.a([k,A.at,j,C.c(w[r]==null?"":"to land",i,i,i,i,i,i,D.fRb,i,i,i)],e),A.l,i,A.e,A.i,0,A.p),i)],e))}if(!x.x&&A.d.cF(w,new B.efv()))d.push(D.bhK)
return new C.am(A.a0,i,A.ac,A.t,d,i)},
$S:62}
B.efv.prototype={
$1(d){return d==null},
$S:376}
B.efy.prototype={
$2(d,e){var x,w=null,v=this.a,u=this.b,t=u.b,s=v.at*t/9.81,r=A.h.D(Math.log(s+1)/Math.log(v.at*274/9.81+1),0.02,1),q=C.o(8)
q=C.q(w,w,A.f,w,w,new C.p(A.c.j(0.05),w,w,q,w,w,A.m),w,26,w,w,w,w,w,w)
u=u.c
u=C.cY(w,w,w,w,A.b0,new C.p(w,w,w,C.o(8),w,new C.a7(A.a5,A.a9,A.w,C.a([C.b1(u).j(0.9),C.b1(u).j(0.4)],y.O),w,w),A.m),A.ig,w,26,w,w,w,w,w,e.b*r)
x=s<100?A.h.a2(s,1):B.Ig(s)
v=v.ax*9.81/t
v=v<10?A.h.a2(v,2):A.h.a2(v,0)
return new C.am(A.a0,w,A.ac,A.t,C.a([q,u,C.ao(w,C.c(x+" kg  \xb7  jump "+v+" m",w,w,w,w,w,w,D.fXZ,w,w,w),w,w,8,w,4,w)],y.p),w)},
$S:62}
B.efu.prototype={
$2(d,e){var x,w=null,v=e.b,u=e.d,t=Math.min(v,u),s=this.a,r=s.ch,q=s.cx,p=s.db,o=s.CW||p.length!==0
o=C.b5(w,w,w,new B.bgf(new C.m(v/2,u/2+u*0.05),t*0.18/6371*(2/r),q,p,o,w),A.az)
p=A.v.j(0.55)
q=C.o(14)
r=C.K(A.bz,A.r,1)
v=s.dx
u=v.length===0?"Set a speed and press Fire!":v
if(A.a.q(v,"forever")||A.a.q(v,"again"))v=A.bf
else v=A.a.q(v,"escapes")?A.aH:A.c
v=C.c(u,w,w,w,w,w,w,C.l(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
u=A.h.a2(Math.sqrt(58.86870477034412),1)
t=A.h.a2(Math.sqrt(117.73740954068823),1)
s=s.CW?"  Height now: "+B.Ig(A.h.D(s.cx.gcE()-6371,0,9e9))+" km":""
x=y.p
return new C.am(A.a0,w,A.b7,A.t,C.a([o,C.ao(w,C.q(w,C.w(C.a([v,A.bs,C.c("Circular orbit here: "+u+" km/s.  Escape speed: "+t+" km/s."+s,w,w,w,w,w,w,I.b_U,w,w,w)],x),A.B,w,A.e,A.P,0,A.p),A.f,w,w,new C.p(p,w,r,q,w,w,A.m),w,w,w,w,A.bS,w,w,w),w,w,12,12,8,w)],x),w)},
$S:62}
B.eO8.prototype={
$0(){return B.v3(this.b,this.a.d,"size-compare")},
$S:0}
B.eO9.prototype={
$0(){var x=this.a
return x.l(new B.eO7(x,this.b))},
$S:0}
B.eO7.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.eOa.prototype={
$0(){var x=this.a
return x.l(new B.eO6(x,this.b))},
$S:0}
B.eO6.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.flD.prototype={
$3(d,e,f){var x,w,v=this.a
$.U()
x=C.M()
x.r=f.j(0.2).gp(0)
x.y=new C.h5(A.G,Math.max(2,e*0.18))
v.P(d,e*1.12,x)
x=C.M()
w=C.ap(f,A.v,0.6)
w.toString
x.san(new C.bX(N.C9,0.5,A.w,null,0,C.a([A.c,f,w],y.O),T.TG,null).aB(0,C.c0(d,e)))
v.P(d,e,x)},
$S:2082}
B.dWR.prototype={
$1(d){return d.e<=0},
$S:z+14}
B.dWF.prototype={
$1(d){return d.b},
$S:z+15}
B.dWG.prototype={
$0(){return B.v3(this.b,this.a.d,"black-hole")},
$S:0}
B.dWH.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=new C.aw(e.b,e.d)
q.Q=p
p=C.aA(A.c0,C.b5(r,r,r,new B.bfC(q,r),p),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.dWD(q),r,r,r,r,r,r,r,r,r,new B.dWE(q),r,r,r,r,!1,A.a4)
x=A.v.j(0.55)
w=C.o(14)
v=C.K(A.bz,A.r,1)
u=q.r
if(u<1000)u=A.h.a2(u,u<10?1:0)+" Suns"
else u=B.fWg(u)+" Suns"
u=q.aiG("MASS",u)
t=2.953*q.r
s=y.p
s=C.a([p,C.ao(r,C.q(r,C.A(C.a([u,q.aiG("EDGE WIDTH",(t<100?A.h.a2(t,1):B.Ig(t))+" km"),q.aiG("TIME",A.h.a2(this.b*100,0)+"%"),q.aiG("EATEN",""+q.as)],s),A.l,r,A.e,A.i,0,r,r),A.f,r,r,new C.p(x,r,v,w,r,r,A.m),r,r,r,r,A.bS,r,r,r),r,r,10,10,8,r)],s)
if(q.z.length===0&&q.as===0)s.push(D.eSx)
return new C.dU(new C.am(A.a0,r,A.b7,A.t,s,r),q.d)},
$S:231}
B.dWE.prototype={
$1(d){return this.a.b5G(d.b)},
$S:24}
B.dWD.prototype={
$1(d){if(A.cX.ah()<0.12)this.a.b5G(d.b)},
$S:19}
B.dWJ.prototype={
$1(d){var x=this.a
return x.l(new B.dWC(x,d))},
$S:6}
B.dWC.prototype={
$0(){return this.a.r=Math.max(3,Math.exp(this.b*Math.log(1e10)))},
$S:0}
B.dWK.prototype={
$0(){var x=this.a
return x.l(new B.dWB(x))},
$S:0}
B.dWB.prototype={
$0(){return this.a.r=10},
$S:0}
B.dWL.prototype={
$0(){var x=this.a
return x.l(new B.dWA(x))},
$S:0}
B.dWA.prototype={
$0(){return this.a.r=21},
$S:0}
B.dWM.prototype={
$0(){var x=this.a
return x.l(new B.dWz(x))},
$S:0}
B.dWz.prototype={
$0(){return this.a.r=43e5},
$S:0}
B.dWN.prototype={
$0(){var x=this.a
return x.l(new B.dWy(x))},
$S:0}
B.dWy.prototype={
$0(){return this.a.r=65e8},
$S:0}
B.dWO.prototype={
$0(){var x=this.a
return x.l(new B.dWx(x))},
$S:0}
B.dWx.prototype={
$0(){var x=this.a
return x.w=!x.w},
$S:0}
B.dWP.prototype={
$0(){var x=this.a
return x.l(new B.dWw(x))},
$S:0}
B.dWw.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.dWQ.prototype={
$0(){var x=this.a
return x.l(new B.dWv(x))},
$S:0}
B.dWv.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.dWI.prototype={
$0(){var x=this.a
return x.l(new B.dWu(x))},
$S:0}
B.dWu.prototype={
$0(){var x=this.a
A.d.a7(x.z)
x.as=0},
$S:0}
B.eed.prototype={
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
$S:2083}
B.ee3.prototype={
$0(){return B.v3(this.b,this.a.d,"galaxy")},
$S:0}
B.ee4.prototype={
$0(){var x=this.a
return x.l(new B.ee2(x,this.b))},
$S:0}
B.ee2.prototype={
$0(){var x,w=this.a
w.ch=!1
x=this.b.a
w.Q=x
w.w=x==="barred"?1:0
w.a2c()},
$S:0}
B.ee5.prototype={
$0(){var x=this.a
return x.l(new B.ee1(x))},
$S:0}
B.ee1.prototype={
$0(){var x=this.a
if(x.Q==="elliptical"){x.Q="spiral"
x.a2c()}x.cHV()},
$S:0}
B.ee6.prototype={
$1(d){var x=this.a
return x.l(new B.ee0(x,d))},
$S:6}
B.ee0.prototype={
$0(){var x=this.a
x.f=A.h.S(this.b)
x.a2c()},
$S:0}
B.ee7.prototype={
$1(d){var x=this.a
return x.l(new B.ee_(x,d))},
$S:6}
B.ee_.prototype={
$0(){var x=this.a
x.r=this.b
x.a2c()},
$S:0}
B.ee8.prototype={
$1(d){var x=this.a
return x.l(new B.edZ(x,d))},
$S:6}
B.edZ.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.ee9.prototype={
$1(d){var x=this.a
return x.l(new B.edY(x,d))},
$S:6}
B.edY.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.eea.prototype={
$0(){var x=this.a
return x.l(new B.edX(x))},
$S:0}
B.edX.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.eeb.prototype={
$0(){var x=this.a
return x.l(new B.edW(x))},
$S:0}
B.edW.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
B.eec.prototype={
$0(){var x=this.a
return x.l(new B.edV(x))},
$S:0}
B.edV.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.dr5.prototype={
$6(d,e,f,g,h,i){return g.a_(0,new C.m((d*Math.cos(h)-e*Math.sin(h))*i,(d*Math.sin(h)+e*Math.cos(h))*i*this.a-f*i*0.9))},
$S:2084}
B.eLa.prototype={
$0(){return B.v3(this.b,this.a.d,"seasons-moon")},
$S:0}
B.eLb.prototype={
$0(){var x=this.a
return x.l(new B.eL9(x))},
$S:0}
B.eL9.prototype={
$0(){return this.a.f="seasons"},
$S:0}
B.eLc.prototype={
$0(){var x=this.a
return x.l(new B.eL8(x))},
$S:0}
B.eL8.prototype={
$0(){return this.a.f="moon"},
$S:0}
B.eLd.prototype={
$0(){var x=this.a
return x.l(new B.eL7(x))},
$S:0}
B.eL7.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.eLe.prototype={
$0(){var x=this.a
return x.l(new B.eL6(x))},
$S:0}
B.eL6.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
B.eLf.prototype={
$1(d){var x=this.a
return x.l(new B.eL5(x,d))},
$S:6}
B.eL5.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.eLg.prototype={
$1(d){var x=this.a
return x.l(new B.eL4(x,d))},
$S:6}
B.eL4.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.eLh.prototype={
$1(d){var x=this.a
return x.l(new B.eL3(x,d))},
$S:6}
B.eL3.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.eLi.prototype={
$1(d){var x=this.a
return x.l(new B.eL2(x,d))},
$S:6}
B.eL2.prototype={
$0(){return this.a.y=this.b},
$S:0};(function aliases(){var x=B.aQU.prototype
x.bEa=x.t
x=B.aIV.prototype
x.bAy=x.t
x=B.aQh.prototype
x.bDy=x.t
x=B.aQi.prototype
x.bDz=x.t
x=B.aQj.prototype
x.bDA=x.t
x=B.aQQ.prototype
x.bE6=x.t
x=B.aQT.prototype
x.bE9=x.t
x=B.aPP.prototype
x.bD3=x.t
x=B.aQf.prototype
x.bDv=x.t
x=B.aQO.prototype
x.bE4=x.t})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.avI.prototype,"gcjD","cjE",0)
x(v,"gcXS","a7s",4)
x(v=B.aHK.prototype,"gca4","b1N",0)
w(v,"gcjG","cjH",5)
x(v,"gbXx","bXy",0)
x(v=B.aHL.prototype,"gcI3","cI4",0)
x(v,"gcjL","cjM",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(C.aG,[B.brr,B.RX,B.o5,B.cks,B.fzz,B.adV,B.adW,B.w9,B.R4,B.z4,B.R3,B.bAe,B.RD,B.ahM])
w(C.af,[B.Yu,B.YG,B.XB,B.YJ,B.Yt,B.XC,B.Ym,B.WD,B.Xz,B.Yh])
w(C.ai,[B.aQU,B.aIV,B.aQh,B.bqK,B.aQT,B.aQj,B.aQQ,B.aPP,B.aQf,B.aQO])
v(B.bqy,B.aQU)
w(C.hk,[B.eWs,B.eWq,B.eWe,B.eWi,B.eWd,B.eWj,B.eWk,B.eWo,B.hl7,B.cGu,B.h6a,B.cku,B.ckt,B.fLg,B.fLh,B.haK,B.crD,B.crs,B.crA,B.eeW,B.eeX,B.eeQ,B.eeP,B.ef5,B.ef6,B.ef4,B.ef7,B.efp,B.efq,B.efr,B.f2l,B.f2m,B.f2f,B.eVQ,B.eVR,B.eVS,B.eVX,B.eVY,B.eVH,B.fnv,B.fnw,B.eg_,B.efT,B.efV,B.efW,B.efX,B.efY,B.efv,B.flD,B.dWR,B.dWF,B.dWE,B.dWD,B.dWJ,B.eed,B.ee6,B.ee7,B.ee8,B.ee9,B.dr5,B.eLf,B.eLg,B.eLh,B.eLi])
w(C.iR,[B.eWr,B.eW3,B.eW2,B.eWc,B.eWl,B.eWb,B.eWm,B.eWa,B.eWn,B.eW9,B.eW8,B.eWp,B.eW7,B.eWf,B.eW6,B.eWg,B.eW5,B.eWh,B.eW4,B.cGv,B.cGw,B.hl6,B.cGr,B.cGq,B.cGx,B.cGs,B.cGt,B.fES,B.hc2,B.crH,B.crC,B.crB,B.crE,B.crF,B.crG,B.crq,B.crt,B.cru,B.crp,B.crv,B.cro,B.crw,B.crn,B.crx,B.crm,B.cry,B.crl,B.crz,B.crk,B.eeV,B.eeU,B.eeT,B.eeY,B.eeR,B.eeS,B.eeO,B.efg,B.eeZ,B.ef_,B.efi,B.ef3,B.efm,B.eff,B.efn,B.efe,B.efo,B.efd,B.efc,B.efb,B.efa,B.efs,B.ef9,B.eft,B.ef8,B.efj,B.ef2,B.efk,B.ef1,B.efl,B.ef0,B.eeM,B.eeL,B.dtW,B.fGv,B.fGw,B.fGx,B.fGy,B.fGz,B.fGA,B.fGB,B.f2i,B.f2j,B.f2h,B.f2g,B.eVI,B.eVT,B.eVV,B.eVP,B.eVW,B.eVO,B.eVN,B.eVZ,B.eVM,B.eW_,B.eVL,B.eW0,B.eVK,B.eW1,B.eVJ,B.eVF,B.eVE,B.fnu,B.efx,B.efM,B.efD,B.efN,B.efC,B.efO,B.efL,B.efS,B.efK,B.efJ,B.efU,B.efI,B.efH,B.efG,B.efF,B.efZ,B.efE,B.efP,B.efB,B.efQ,B.efA,B.efR,B.efz,B.eO8,B.eO9,B.eO7,B.eOa,B.eO6,B.dWG,B.dWC,B.dWK,B.dWB,B.dWL,B.dWA,B.dWM,B.dWz,B.dWN,B.dWy,B.dWO,B.dWx,B.dWP,B.dWw,B.dWQ,B.dWv,B.dWI,B.dWu,B.ee3,B.ee4,B.ee2,B.ee5,B.ee1,B.ee0,B.ee_,B.edZ,B.edY,B.eea,B.edX,B.eeb,B.edW,B.eec,B.edV,B.eLa,B.eLb,B.eL9,B.eLc,B.eL8,B.eLd,B.eL7,B.eLe,B.eL6,B.eL5,B.eL4,B.eL3,B.eL2])
w(C.mm,[B.byj,B.bd6,B.blb,B.byg,B.bgf,B.bxO,B.bfC,B.bl2,B.bx_])
w(C.av,[B.bcd,B.e8,B.fm,B.bce,B.fQ,B.GJ])
w(C.j3,[B.hc3,B.hc4,B.crr,B.efh,B.eeN,B.dtX,B.f2k,B.eVU,B.eVG,B.efw,B.efy,B.efu,B.dWH])
v(B.avI,B.aIV)
v(B.aQi,B.aQh)
v(B.aHK,B.aQi)
v(B.bDP,B.aQT)
v(B.bqx,B.bDP)
v(B.bDA,B.aQj)
v(B.aHL,B.bDA)
v(B.bDN,B.aQQ)
v(B.bqu,B.bDN)
v(B.bDr,B.aPP)
v(B.bp4,B.bDr)
v(B.bDz,B.aQf)
v(B.bpA,B.bDz)
v(B.bDM,B.aQO)
v(B.bqt,B.bDM)
x(B.aQU,C.cm)
x(B.aIV,C.cm)
x(B.aQh,C.cm)
x(B.aQi,B.o5)
x(B.aQj,C.cm)
x(B.bDA,B.o5)
x(B.aQQ,C.cm)
x(B.bDN,B.o5)
x(B.aQT,C.cm)
x(B.bDP,B.o5)
x(B.aPP,C.cm)
x(B.bDr,B.o5)
x(B.aQf,C.cm)
x(B.bDz,B.o5)
x(B.aQO,C.cm)
x(B.bDM,B.o5)})()
C.jd(b.typeUniverse,JSON.parse('{"Yu":{"af":[],"x":[]},"bqy":{"ai":["Yu"]},"byj":{"aC":[]},"bcd":{"av":[],"x":[]},"e8":{"av":[],"x":[]},"fm":{"av":[],"x":[]},"bce":{"av":[],"x":[]},"fQ":{"av":[],"x":[]},"GJ":{"av":[],"x":[]},"YG":{"af":[],"x":[]},"bd6":{"aC":[]},"avI":{"ai":["YG"]},"XB":{"af":[],"x":[]},"aHK":{"ai":["XB"]},"blb":{"aC":[]},"YJ":{"af":[],"x":[]},"bqK":{"ai":["YJ"]},"Yt":{"af":[],"x":[]},"XC":{"af":[],"x":[]},"Ym":{"af":[],"x":[]},"bqx":{"ai":["Yt"]},"byg":{"aC":[]},"aHL":{"ai":["XC"]},"bgf":{"aC":[]},"bqu":{"ai":["Ym"]},"bxO":{"aC":[]},"WD":{"af":[],"x":[]},"Xz":{"af":[],"x":[]},"Yh":{"af":[],"x":[]},"bp4":{"ai":["WD"]},"bfC":{"aC":[]},"bpA":{"ai":["Xz"]},"bl2":{"aC":[]},"bqt":{"ai":["Yh"]},"bx_":{"aC":[]}}'))
C.Sh(b.typeUniverse,JSON.parse('{"o5":1}'))
var y=(function rtii(){var x=C.as
return{I:x("vr"),V:x("N<ac>"),O:x("N<u>"),l:x("N<Cl>"),y:x("N<ah<Cl>>"),f:x("N<ah<ah<F>>>"),b:x("N<ah<F>>"),x:x("N<ah<G>>"),g:x("N<m>"),E:x("N<yM>"),v:x("N<h7>"),L:x("N<+(n,n)>"),c:x("N<+(n,n,a_)>"),S:x("N<d1>"),s:x("N<n>"),X:x("N<La>"),h:x("N<adV>"),a:x("N<dG>"),p:x("N<x>"),u:x("N<ln>"),A:x("N<RD>"),Z:x("N<RX>"),G:x("N<brr>"),q:x("N<ahM>"),n:x("N<F>"),t:x("N<G>"),z:x("cB<ai<af>>"),j:x("ah<@>"),d:x("a9<n,@>"),m:x("iu"),P:x("cs"),U:x("adW"),D:x("dG"),J:x("l8"),w:x("P"),i:x("F"),r:x("G"),W:x("oF?"),B:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bhi=new C.cq(A.z,null,null,A.aij,null)
D.hlO=new C.D("Press Drop! and watch them fall from 20 metres.",null,A.jQ,null,A.K,null,null,null,null,null,null,null)
D.eLx=new C.C(A.oc,D.hlO,null)
D.bhK=new C.cq(A.z,null,null,D.eLx,null)
D.h_Z=new C.H(!0,A.jY,null,null,null,null,18,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hqV=new C.D("Draw anywhere",null,D.h_Z,null,null,null,null,null,null,null,null,null)
D.bhP=new C.cq(A.z,null,null,D.hqV,null)
D.bkt=new C.u(1,0.8509803921568627,1,0.8941176470588236,A.q)
D.bl1=new C.u(1,0.00784313725490196,0.0196078431372549,0.06274509803921569,A.q)
D.a_s=new C.u(0.9333333333333333,0.06666666666666667,0.07450980392156863,0.09411764705882353,A.q)
D.bm6=new C.u(1,0.08627450980392157,0.08627450980392157,0.11372549019607843,A.q)
D.bmb=new C.u(1,0.11764705882352941,0.11764705882352941,0.14901960784313725,A.q)
D.bmx=new C.u(1,0.24705882352941178,0.11372549019607843,0.2901960784313726,A.q)
D.bnu=new C.u(1,0.4196078431372549,0.17647058823529413,0.3607843137254902,A.q)
D.bpj=new C.u(1,0.043137254901960784,0.03137254901960784,0.12549019607843137,A.q)
D.bpA=new C.u(1,0.3568627450980392,0.6901960784313725,0.9607843137254902,A.q)
D.CM=new C.u(1,0.0196078431372549,0.023529411764705882,0.043137254901960784,A.q)
D.bsp=new C.u(1,0.027450980392156862,0.027450980392156862,0.043137254901960784,A.q)
D.bsG=new C.u(1,1,0.8235294117647058,0.47843137254901963,A.q)
D.bsM=new C.u(1,0.984313725490196,0.6509803921568628,0.8509803921568627,A.q)
D.bv7=new C.u(1,0.043137254901960784,0.10588235294117647,0.2,A.q)
D.bvb=new C.u(1,0.00784313725490196,0.00784313725490196,0.01568627450980392,A.q)
D.bvH=new C.u(1,0.043137254901960784,0.050980392156862744,0.07058823529411765,A.q)
D.bvW=new C.u(0.4,1,0.8901960784313725,0.6392156862745098,A.q)
D.Hs=new C.u(1,0.043137254901960784,0.043137254901960784,0.06274509803921569,A.q)
D.ami=new C.u(1,0.0784313725490196,0.0392156862745098,0.13333333333333333,A.q)
D.bxx=new C.u(1,0.043137254901960784,0.050980392156862744,0.0784313725490196,A.q)
D.bxB=new C.u(1,0.01568627450980392,0.01568627450980392,0.0392156862745098,A.q)
D.bxU=new C.u(1,0.00784313725490196,0.043137254901960784,0.0196078431372549,A.q)
D.by5=new C.u(1,1,0.9686274509803922,0.6980392156862745,A.q)
D.amN=new C.u(1,0.054901960784313725,0.22745098039215686,0.4196078431372549,A.q)
D.bz4=new C.u(1,0.7490196078431373,0.8431372549019608,1,A.q)
D.a1e=new C.u(1,0.043137254901960784,0.06274509803921569,0.18823529411764706,A.q)
D.a1j=new C.u(1,0.0784313725490196,0,0.1803921568627451,A.q)
D.bBZ=new C.u(0.2,0.5058823529411764,0.5490196078431373,0.9725490196078431,A.q)
D.aoj=new C.Q(0,0,9,0)
D.bHv=new C.Q(10,10,10,6)
D.aoP=new C.Q(14,10,8,12)
D.bMS=new C.Q(4,4,6,2)
D.bWb=new C.a_(62931,"MaterialIcons",!1)
D.asH=new C.a_(62951,"MaterialIcons",!1)
D.bWt=new C.a_(63070,"MaterialIcons",!1)
D.xu=new C.a_(63128,"MaterialIcons",!1)
D.IS=new C.a_(63726,"MaterialIcons",!1)
D.atH=new C.a_(983415,"MaterialIcons",!1)
D.bZ9=new C.a_(984561,"MaterialIcons",!1)
D.bZL=new C.ae(V.lh,24,A.aQ,null,null,null)
D.c08=new C.ae(A.ns,21,A.ab,null,null,null)
D.avg=new C.ae(A.eI,19,null,null,null,null)
D.pf=new C.ae(A.u_,21,A.ab,null,null,null)
D.c8G=new C.ae(A.R2,46,A.aH,null,null,null)
D.c8Y=new C.ae(A.eR,20,A.aE,null,null,null)
D.ca1=new C.ae(A.nt,null,A.aE,null,null,null)
D.chx=x([0,2,4,6,7,9,11],y.t)
D.czH=x([255],y.t)
D.cCU=x([A.bO,A.f1],y.O)
D.cFR=x([33,249,4,5],y.t)
D.cFS=x([33,255,11],y.t)
D.bpa=new C.u(1,0.043137254901960784,0.10588235294117647,0.24705882352941178,A.q)
D.cIZ=x([D.bpa,A.di],y.O)
D.cQI=x([A.d0,G.nR,A.iv,G.aiN,A.d0,A.iv],y.O)
D.d7J=x([3,1,0,0,0],y.t)
D.d88=x([0.78,1],y.n)
D.aDp=x([0,2,4,7,9,12,14,16],y.t)
D.d8q=x([A.ex,A.oU],y.O)
D.d8J=x([A.a_,A.fB],y.O)
D.aDw=x([A.c9,A.aH,A.by,A.bj,A.bf],y.O)
D.dcV=x([A.bv,A.be,A.bj,A.bf],y.O)
D.btl=new C.u(1,0.011764705882352941,0.023529411764705882,0.09019607843137255,A.q)
D.dcY=x([D.btl,G.am0],y.O)
D.de1=x([A.by,A.c9,A.aH],y.O)
D.dev=x([0.93,0.975,1],y.n)
D.df_=x([0,0.55,0.6],y.n)
D.bnb=new C.u(1,0.23137254901960785,0.0392156862745098,0.0392156862745098,A.q)
D.df9=x([A.v7,D.bnb,A.eK],y.O)
D.bwA=new C.u(1,0.01568627450980392,0.06666666666666667,0.16862745098039217,A.q)
D.bqc=new C.u(1,0.043137254901960784,0.16470588235294117,0.24705882352941178,A.q)
D.bv0=new C.u(1,0.0196078431372549,0.06274509803921569,0.11372549019607843,A.q)
D.dfb=x([D.bwA,D.bqc,D.bv0],y.O)
D.dfy=x([A.as,A.fR,A.lY,A.i4,A.dD],y.O)
D.fi6=new C.y("solid","Solid")
D.f6T=new C.y("three","3D block")
D.f98=new C.y("neon","Neon tube")
D.fcr=new C.y("gradient","Gradient")
D.fij=new C.y("sticker","Sticker")
D.dgt=x([D.fi6,I.aVt,D.f6T,D.f98,D.fcr,D.fij,I.aVv,U.Wy],y.L)
D.dgu=x([A.by,A.aH,A.bf,A.c9,A.c,A.cY],y.O)
D.hvI=new B.z4("Moon",1737,4291941851)
D.hvF=new B.z4("Earth",6371,4281908728)
D.hvJ=new B.z4("Neptune",24622,4284524026)
D.hvK=new B.z4("Saturn",58232,4294829706)
D.hvG=new B.z4("Jupiter",69911,4294677052)
D.hvL=new B.z4("Sun",696340,4294688548)
D.hvM=new B.z4("Sirius A",119e4,4290763774)
D.hvD=new B.z4("Arcturus",179e5,4294818420)
D.hvE=new B.z4("Betelgeuse",531e6,4294472049)
D.hvH=new B.z4("UY Scuti",667e6,4293870660)
D.TV=x([D.hvI,D.hvF,D.hvJ,D.hvK,D.hvG,D.hvL,D.hvM,D.hvD,D.hvE,D.hvH],C.as("N<z4>"))
D.fpJ=new C.aW("glow","Glow",A.Iz)
D.fmy=new C.aW("rainbow","Rainbow",A.mc)
D.fn_=new C.aW("stars","Stars",A.ij)
D.fmd=new C.aW("sparks","Sparks",A.ec)
D.foL=new C.aW("fire","Fire",A.vG)
D.dgQ=x([D.fpJ,D.fmy,D.fn_,D.fmd,D.foL],y.c)
D.dh1=x([A.amL,A.cY,A.df],y.O)
D.di4=x([0.2,1],y.n)
D.djl=x(["Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.","There are more stars in the universe than grains of sand on all of Earth's beaches.","A day on Venus is longer than its year.","The Milky Way is about 100,000 light-years across and has 100 to 400 billion stars.","A neutron star is so dense that a teaspoon of it would weigh about a billion tonnes.","The Moon moves about 3.8 cm farther from Earth every year.","If you could fall into a black hole, tides would stretch you like spaghetti. Scientists call it spaghettification.","Earth spins at about 1,670 km/h at the equator, and orbits the Sun at about 107,000 km/h.","Gravity is the weakest of the four forces, yet it holds galaxies together.","Astronauts on the space station are not weightless because gravity is gone: they are in constant free fall around Earth.","The universe is about 13.8 billion years old and is still expanding.","Saturn is the only planet less dense than water.","On the Moon you could jump about six times higher than on Earth.","Most of the mass of a galaxy is dark matter that nobody has ever seen.","Jupiter's gravity is so strong it pulls comets and asteroids away from Earth.","A year on Neptune lasts 165 Earth years."],y.s)
D.dk5=x([0,0.42,0.43,1],y.n)
D.aEx=x([0,2,4,7,9],y.t)
D.dmf=x([A.cu,A.a_],y.O)
D.a7L=x(["Africa","Asia","Europe","North America","South America","Oceania","Antarctica","Seven seas (open ocean)"],y.s)
D.fBR=new C.d1(A.br,A.J,4)
D.dnh=x([D.fBR],y.S)
D.aEM=x([0,31,59,90,120,151,181,212,243,273,304,334],y.t)
D.byZ=new C.u(1,0.23137254901960785,0.16470588235294117,0.3686274509803922,A.q)
D.bAH=new C.u(1,0.7058823529411765,0.37254901960784315,0.5411764705882353,A.q)
D.dnL=x([D.a1e,D.byZ,D.bAH],y.O)
D.blu=new C.u(1,0.10588235294117647,0.10588235294117647,0.2,A.q)
D.dpw=x([D.Hs,D.blu],y.O)
D.dpN=x([1.77,3.55,7.15,16.7],y.n)
D.dri=x([O.zm,A.lY],y.O)
D.bzR=new C.u(1,0.10588235294117647,0.0392156862745098,0.0392156862745098,A.q)
D.btP=new C.u(1,0.16470588235294117,0.058823529411764705,0.058823529411764705,A.q)
D.ds5=x([D.bzR,D.btP],y.O)
D.bu5=new C.u(1,0.2980392156862745,0.0392156862745098,0.3686274509803922,A.q)
D.bse=new C.u(1,0.7058823529411765,0.09019607843137255,0.49019607843137253,A.q)
D.dsa=x([D.a1j,D.bu5,D.bse],y.O)
D.dsS=x(["March","April","May","June","July","August","September","October","November","December","January","February"],y.s)
D.fia=new C.y("spiral","Spiral")
D.eZx=new C.y("barred","Barred spiral")
D.fbn=new C.y("elliptical","Elliptical")
D.dtH=x([D.fia,D.eZx,D.fbn],y.L)
D.hvN=new B.R4("Moon",1.62,0,4291941851)
D.hvO=new B.R4("Mars",3.71,0.01,4294472049)
D.hvP=new B.R4("Earth",9.81,1,4281908728)
D.hvR=new B.R4("Jupiter",24.79,1.4,4294677052)
D.hvQ=new B.R4("Sun",274,2,4294688548)
D.AS=x([D.hvN,D.hvO,D.hvP,D.hvR,D.hvQ],C.as("N<R4>"))
D.Ug=x([0,2,4,5,7,9,11],y.t)
D.aFi=x([0,0.7,1],y.n)
D.dwU=x([0,0.62,1],y.n)
D.dxz=x([],y.y)
D.a8b=x([],y.h)
D.dy2=x([0,0.46,0.82],y.n)
D.dz7=x([0.9,0.97,1],y.n)
D.dzo=x([A.c9,A.cY,A.by,A.bj],y.O)
D.dAc=x([O.zm,A.h2],y.O)
D.hvB=new B.w9("Sun","star",0,696340,0,609.6,274,0,5500,"It holds 99.86% of all the mass in the solar system. A million Earths would fit inside it.",4294688548)
D.hvC=new B.w9("Mercury","planet",0.39,2440,88,1407.6,3.7,0,167,"A year is only 88 days, but one sunrise to the next takes 176 Earth days.",4288455599)
D.hvt=new B.w9("Venus","planet",0.72,6052,224.7,5832.5,8.87,0,464,"The hottest planet, hotter than Mercury. It spins backwards, so the Sun rises in the west.",4294759245)
D.hvA=new B.w9("Earth","planet",1,6371,365.25,24,9.81,1,15,"The only world we know with life. About 71% of its surface is ocean.",4281908728)
D.hvy=new B.w9("Mars","planet",1.52,3390,687,24.6,3.71,2,-65,"Home of Olympus Mons, a volcano 22 km high, almost three times Mount Everest.",4294472049)
D.hvu=new B.w9("Jupiter","planet",5.2,69911,4331,9.9,24.79,95,-110,"Its Great Red Spot is a storm bigger than Earth that has raged for hundreds of years.",4294677052)
D.hvz=new B.w9("Saturn","planet",9.58,58232,10747,10.7,10.44,146,-140,"Its rings are mostly ice. Saturn is so light for its size that it would float in water.",4294829706)
D.hvv=new B.w9("Uranus","planet",19.2,25362,30589,17.2,8.87,28,-195,"It spins on its side, tipped over about 98 degrees, as if it rolled around its orbit.",4284999929)
D.hvx=new B.w9("Neptune","planet",30.1,24622,59800,16.1,11.15,16,-200,"Winds here reach about 2,000 km/h, the fastest in the solar system.",4284524026)
D.hvw=new B.w9("Pluto","dwarf",39.5,1188,90560,153.3,0.62,5,-230,"A dwarf planet with a heart-shaped glacier. One Pluto year is 248 Earth years.",4292263162)
D.EN=x([D.hvB,D.hvC,D.hvt,D.hvA,D.hvy,D.hvu,D.hvz,D.hvv,D.hvx,D.hvw],C.as("N<w9>"))
D.bux=new C.u(1,0.10588235294117647,0.043137254901960784,0.1803921568627451,A.q)
D.brD=new C.u(1,0.023529411764705882,0.13333333333333333,0.16862745098039217,A.q)
D.dAE=x([D.Hs,D.bux,D.brD,A.ak4],y.O)
D.dCv=x([A.hq,A.f0,A.aH,A.Hb],y.O)
D.f18=new C.y("Wide",1.7777777777777777)
D.fjm=new C.y("Tall",0.5625)
D.a8v=x([D.f18,I.aVd,D.fjm],C.as("N<+(n,F)>"))
D.fiQ=new C.y("type","Typewriter")
D.fa8=new C.y("bounce","Bounce")
D.fjN=new C.y("wave","Wave")
D.fgQ=new C.y("neon","Neon flicker")
D.fl0=new C.y("zoom","Pop")
D.f_k=new C.y("drop","Drop in")
D.eVM=new C.y("fly","Fly in")
D.fie=new C.y("spin","Spin in")
D.fbT=new C.y("flip","Flip")
D.fde=new C.y("jelly","Jelly")
D.fi_=new C.y("shake","Shake")
D.fbU=new C.y("float","Float")
D.fgO=new C.y("pulse","Heartbeat")
D.fio=new C.y("swing","Swing")
D.fht=new C.y("reveal","Reveal")
D.f19=new C.y("blur","Zoom out")
D.fb0=new C.y("domino","Domino")
D.f0i=new C.y("spiral","Spiral in")
D.fds=new C.y("cascade","Shine sweep")
D.fjT=new C.y("wobble","Wobble")
D.f6f=new C.y("rise","Rise up")
D.f5s=new C.y("scatter","Scatter & gather")
D.dGK=x([D.fiQ,D.fa8,D.fjN,D.fgQ,I.aVn,D.fl0,I.aVu,D.f_k,D.eVM,D.fie,D.fbT,D.fde,D.fi_,D.fbU,D.fgO,D.fio,D.fht,D.f19,D.fb0,D.f0i,D.fds,D.fjT,D.f6f,D.f5s],y.L)
D.dGX=x([F.rd,A.Oj],y.O)
D.EQ=x([A.c9,A.by,A.bf,A.aH,A.bj,A.bZ,A.c,A.cY],y.O)
D.bko=new C.u(1,0.16862745098039217,0.06274509803921569,0.3333333333333333,A.q)
D.boS=new C.u(1,0.984313725490196,0.8431372549019608,0.5254901960784314,A.q)
D.dII=x([D.bko,G.aky,D.boS],y.O)
D.flH=new C.aW("drop","Drop",F.a5v)
D.flL=new C.aW("weight","Weight",A7.auc)
D.fpk=new C.aW("cannon","Newton's cannon",A.ata)
D.dK2=x([D.flH,D.flL,D.fpk],y.c)
D.ffW=new C.y("\ud83c\udf19","Midnight")
D.ffk=new C.y("\u2728","Starfield")
D.eWT=new C.y("\ud83c\udf0c","Aurora")
D.f1M=new C.y("\ud83c\udf05","Savanna sunset")
D.ffr=new C.y("\ud83c\udf0a","Ocean waves")
D.f2A=new C.y("\ud83d\udd79\ufe0f","Neon grid")
D.f8A=new C.y("\ud83d\udcbb","Code rain")
D.f4H=new C.y("\ud83c\udf89","Confetti")
D.f7m=new C.y("\ud83c\udf86","Fireworks")
D.eYf=new C.y("\ud83e\udee7","Bubbles")
D.fjk=new C.y("\u2744\ufe0f","Snowfall")
D.f3k=new C.y("\ud83e\uddf6","Kente weave")
D.eZP=new C.y("\ud83d\udd2e","Bokeh lights")
D.f8q=new C.y("\ud83c\udf27\ufe0f","Rain")
D.f_s=new C.y("\ud83d\udd25","Fire")
D.f7L=new C.y("\ud83c\udfd4\ufe0f","Paper hills")
D.f3G=new C.y("\ud83c\udfad","Stage")
D.f5v=new C.y("\u2600\ufe0f","Sunburst")
D.f8d=new C.y("\ud83e\udee0","Lava lamp")
D.f06=new C.y("\ud83c\udf03","City night")
D.dLN=x([D.ffW,D.ffk,D.eWT,D.f1M,D.ffr,D.f2A,D.f8A,D.f4H,D.f7m,D.eYf,D.fjk,D.f3k,D.eZP,D.f8q,D.f_s,D.f7L,D.f3G,D.f5v,D.f8d,D.f06],y.L)
D.dM4=x([0,0.35,0.55,0.75,1],y.n)
D.dNn=x([0.72,1],y.n)
D.dNB=x([0,2,4,7,9,12,14,16,19,21],y.t)
D.eFl={FJI:0,TZA:1,SAH:2,CAN:3,USA:4,KAZ:5,UZB:6,PNG:7,IDN:8,ARG:9,CHL:10,COD:11,SOM:12,KEN:13,SDN:14,TCD:15,HTI:16,DOM:17,RUS:18,BHS:19,FLK:20,NOR:21,GRL:22,ATF:23,TLS:24,ZAF:25,LSO:26,MEX:27,URY:28,BRA:29,BOL:30,PER:31,COL:32,PAN:33,CRI:34,NIC:35,HND:36,SLV:37,GTM:38,BLZ:39,VEN:40,GUY:41,SUR:42,FRA:43,ECU:44,PRI:45,JAM:46,CUB:47,ZWE:48,BWA:49,NAM:50,SEN:51,MLI:52,MRT:53,BEN:54,NER:55,NGA:56,CMR:57,TGO:58,GHA:59,CIV:60,GIN:61,GNB:62,LBR:63,SLE:64,BFA:65,CAF:66,COG:67,GAB:68,GNQ:69,ZMB:70,MWI:71,MOZ:72,SWZ:73,AGO:74,BDI:75,ISR:76,LBN:77,MDG:78,PSX:79,GMB:80,TUN:81,DZA:82,JOR:83,ARE:84,QAT:85,KWT:86,IRQ:87,OMN:88,VUT:89,KHM:90,THA:91,LAO:92,MMR:93,VNM:94,PRK:95,KOR:96,MNG:97,IND:98,BGD:99,BTN:100,NPL:101,PAK:102,AFG:103,TJK:104,KGZ:105,TKM:106,IRN:107,SYR:108,ARM:109,SWE:110,BLR:111,UKR:112,POL:113,AUT:114,HUN:115,MDA:116,ROU:117,LTU:118,LVA:119,EST:120,DEU:121,BGR:122,GRC:123,TUR:124,ALB:125,HRV:126,CHE:127,LUX:128,BEL:129,NLD:130,PRT:131,ESP:132,IRL:133,NCL:134,SLB:135,NZL:136,AUS:137,LKA:138,CHN:139,TWN:140,ITA:141,DNK:142,GBR:143,ISL:144,AZE:145,GEO:146,PHL:147,MYS:148,BRN:149,SVN:150,FIN:151,SVK:152,CZE:153,ERI:154,JPN:155,PRY:156,YEM:157,SAU:158,ATA:159,CYN:160,CYP:161,MAR:162,EGY:163,LBY:164,ETH:165,DJI:166,SOL:167,UGA:168,RWA:169,BIH:170,MKD:171,SRB:172,MNE:173,KOS:174,TTO:175,SDS:176}
D.dPW=new C.bm(D.eFl,["Suva","Dodoma","El Aai\xfan (disputed)","Ottawa","Washington, D.C.","Astana","Tashkent","Port Moresby","Jakarta","Buenos Aires","Santiago","Kinshasa","Mogadishu","Nairobi","Khartoum","N'Djamena","Port-au-Prince","Santo Domingo","Moscow","Nassau","Stanley","Oslo","Nuuk","Port-aux-Fran\xe7ais","Dili","Pretoria, Cape Town, Bloemfontein","Maseru","Mexico City","Montevideo","Bras\xedlia","Sucre and La Paz","Lima","Bogot\xe1","Panama City","San Jos\xe9","Managua","Tegucigalpa","San Salvador","Guatemala City","Belmopan","Caracas","Georgetown","Paramaribo","Paris","Quito","San Juan","Kingston","Havana","Harare","Gaborone","Windhoek","Dakar","Bamako","Nouakchott","Porto-Novo","Niamey","Abuja","Yaound\xe9","Lom\xe9","Accra","Yamoussoukro","Conakry","Bissau","Monrovia","Freetown","Ouagadougou","Bangui","Brazzaville","Libreville","Malabo","Lusaka","Lilongwe","Maputo","Mbabane","Luanda","Gitega","Jerusalem","Beirut","Antananarivo","Ramallah (seat of government)","Banjul","Tunis","Algiers","Amman","Abu Dhabi","Doha","Kuwait City","Baghdad","Muscat","Port Vila","Phnom Penh","Bangkok","Vientiane","Naypyidaw","Hanoi","Pyongyang","Seoul","Ulaanbaatar","New Delhi","Dhaka","Thimphu","Kathmandu","Islamabad","Kabul","Dushanbe","Bishkek","Ashgabat","Tehran","Damascus","Yerevan","Stockholm","Minsk","Kyiv","Warsaw","Vienna","Budapest","Chi\u0219in\u0103u","Bucharest","Vilnius","Riga","Tallinn","Berlin","Sofia","Athens","Ankara","Tirana","Zagreb","Bern","Luxembourg","Brussels","Amsterdam","Lisbon","Madrid","Dublin","Noum\xe9a","Honiara","Wellington","Canberra","Sri Jayawardenepura Kotte","Beijing","Taipei","Rome","Copenhagen","London","Reykjav\xedk","Baku","Tbilisi","Manila","Kuala Lumpur","Bandar Seri Begawan","Ljubljana","Helsinki","Bratislava","Prague","Asmara","Tokyo","Asunci\xf3n","Sana'a","Riyadh","No capital (research stations)","North Nicosia","Nicosia","Rabat","Cairo","Tripoli","Addis Ababa","Djibouti","Hargeisa","Kampala","Kigali","Sarajevo","Skopje","Belgrade","Podgorica","Pristina","Port of Spain","Juba"],C.as("bm<n,n>"))
D.eF0={Africa:0,Asia:1,Europe:2,"North America":3,"South America":4,Oceania:5,Antarctica:6}
D.fmi=new C.aW(3,20,1.9)
D.flz=new C.aW(33,90,1.6)
D.fpP=new C.aW(52,15,3.2)
D.fpN=new C.aW(45,-100,1.8)
D.fnL=new C.aW(-15,-60,1.9)
D.fn5=new C.aW(-25,140,2.4)
D.fmU=new C.aW(-82,0,2.2)
D.aMr=new C.bm(D.eF0,[D.fmi,D.flz,D.fpP,D.fpN,D.fnL,D.fn5,D.fmU],C.as("bm<n,+(F,F,F)>"))
D.dSB=new C.d3([A.q7,1,A.rq,1,A.rr,1,A.c_,1,A.kn,2,A.xp,4,A.zZ,1,A.A_,2,A.A0,4,A.vw,2,A.xo,4,A.zY,8],C.as("d3<u4,G>"))
D.e0z=new B.WD(null)
D.eaq=new B.Xz(null)
D.ear=new B.XB(null)
D.eat=new B.XC(null)
D.exn=new B.Yh(null)
D.exp=new B.Ym(null)
D.ezi=new B.Yt(null)
D.aOW=new B.Yu(null)
D.aP3=new B.YG(null)
D.aP4=new B.YJ(null)
D.eG6=new C.m(0,-6771)
D.eIq=new C.m(1.9,-0.8)
D.eIu=new C.m(-0.22,0.09)
D.hkK=new C.D("Tap to throw in a star",null,A.jQ,null,null,null,null,null,null,null,null,null)
D.bhM=new C.cq(A.z,null,null,D.hkK,null)
D.eSx=new C.cS(0,null,0,14,null,null,D.bhM,null)
D.bqz=new C.u(1,0.1803921568627451,0.49019607843137253,0.7686274509803922,A.q)
D.bxc=new C.u(1,0.027450980392156862,0.10196078431372549,0.2,A.q)
D.dnq=x([D.bqz,D.amN,D.bxc],y.O)
D.eTs=new C.bX(A.n2,0.5,A.w,null,0,D.dnq,D.aFi,null)
D.cQH=x([A.D1,A.as,A.L],y.O)
D.dEV=x([0.3,0.7,1],y.n)
D.eTt=new C.bX(A.z,0.5,A.w,null,0,D.cQH,D.dEV,null)
D.dhG=x([A.D1,A.as,A.fR],y.O)
D.eTw=new C.bX(A.z,0.5,A.w,null,0,D.dhG,null,null)
D.bqQ=new C.u(1,0.30980392156862746,0.6392156862745098,0.9411764705882353,A.q)
D.bod=new C.u(1,0.11372549019607843,0.37254901960784315,0.6588235294117647,A.q)
D.dkF=x([D.bqQ,D.bod],y.O)
D.eTB=new C.bX(A.z,0.5,A.w,null,0,D.dkF,null,null)
D.bwt=new C.u(1,0.11372549019607843,0.3607843137254902,0.611764705882353,A.q)
D.bu2=new C.u(1,0.043137254901960784,0.16470588235294117,0.3215686274509804,A.q)
D.bu9=new C.u(1,0.023529411764705882,0.0784313725490196,0.1568627450980392,A.q)
D.dLP=x([D.bwt,D.bu2,D.bu9],y.O)
D.eTC=new C.bX(A.N1,0.5,A.w,null,0,D.dLP,G.aE2,null)
D.flN=new C.aW("Moon",1.62,4291941851)
D.fmB=new C.aW("Neptune",11.15,4284524026)
D.fnl=new C.aW("Sun",274,4294688548)
D.fnI=new C.aW("Mercury",3.7,4288455599)
D.fnO=new C.aW("Earth",9.81,4281908728)
D.fnQ=new C.aW("Mars",3.71,4294472049)
D.foj=new C.aW("Venus",8.87,4294759245)
D.fos=new C.aW("Saturn",10.44,4294829706)
D.foR=new C.aW("Jupiter",24.79,4294677052)
D.hq_=new C.D("Could not share the picture here. Try a screenshot instead.",null,null,null,null,null,null,null,null,null,null,null)
D.aYc=new C.b4(D.hq_,null,null,null,null,null,null,null,null,null,null,null,null,A.Z,!1,null,null,null,A.t,null)
D.dzU=x([A.bZ,A.by,A.bf,A.aH,A.oP,A.bZ],y.O)
D.fLg=new C.hh(A.z,0,6.283185307179586,A.w,D.dzU,null,null)
D.fV4=new C.H(!0,A.aQ,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.U7,null,null,null)
D.fMq=new C.eI("You are here (Sun)",null,null,A.cW,null,null,null,null,null,null,D.fV4)
D.fMr=new C.eI("What we see",null,null,A.cW,null,null,null,null,null,null,F.aeb)
D.aZ0=new C.H(!0,A.bX,null,null,null,null,9.5,A.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNw=new C.H(!0,A.bf,null,null,null,null,12.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPG=new C.H(!0,A.bX,null,null,null,null,9,A.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPT=new C.H(!0,A.ab,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRb=new C.H(!0,A.bX,null,null,null,null,9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fC7=new C.d1(A.bc,A.J,3)
D.aH3=x([D.fC7],y.S)
D.fUg=new C.H(!0,A.c,null,null,null,null,11,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,K.U7,null,null,null)
D.fUR=new C.H(!0,A.c,null,null,null,null,11.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fBV=new C.d1(A.v,A.J,5)
D.dda=x([D.fBV],y.S)
D.fXS=new C.H(!0,A.c,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.dda,null,null,null)
D.fXZ=new C.H(!0,A.c,null,null,null,null,12,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.aH3,null,null,null)
D.fZQ=new C.H(!0,A.bX,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_A=new C.H(!0,A.aE,null,null,null,null,10,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h20=new C.H(!0,A.c,null,null,null,null,13,A.a7,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h8j=new C.D("Got it",null,null,null,null,null,null,null,null,null,null,null)
D.h9e=new C.D("Your mass never changes. What changes is how hard each world pulls on it.",null,A.M2,null,null,null,null,null,null,null,null,null)
D.ha8=new C.D("Connect to the internet once and open the globe. After that it works with no internet at all.",null,A.XL,null,A.K,null,null,null,null,null,null,null)
D.fWl=new C.H(!0,A.jY,null,null,null,null,11,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hbH=new C.D("Bars use a squeezed scale so the Sun fits. The numbers are the true values: what a scale would read, and how high you could jump.",null,D.fWl,null,null,null,null,null,null,null,null,null)
D.hix=new C.D("The map of the world is not saved on this phone yet",null,A.fM,null,A.K,null,null,null,null,null,null,null)
D.hiH=new C.D("Download the animation (GIF)",null,A.cL,null,null,null,null,null,null,null,null,null)
D.fWg=new C.H(!0,A.aH,null,null,null,null,null,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjP=new C.D("Planet Earth",null,D.fWg,null,null,null,null,null,null,null,null,null)
D.hm6=new C.D("UNIVERSE EXPLORER",null,I.adw,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.isZ=C.S(C.as("n"),C.as("iW"))
$.hsk=null
$.in3=C.S(C.as("n"),C.as("iW"))
$.io8=C.S(C.as("n"),C.as("iW"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iX3","i2b",()=>C.a([B.ai8("EARTH GLOBE","Turn it, tap a country",A.ns,A.aH,new B.fGv()),B.ai8("SOLAR SYSTEM","The Sun and its worlds",D.asH,A.aQ,new B.fGw()),B.ai8("GRAVITY LAB","Drop, weigh, orbit",F.a5v,A.cY,new B.fGx()),B.ai8("BLACK HOLE","Throw in a star",A.nr,A.bj,new B.fGy()),B.ai8("GALAXY","Build, tilt, collide",A.xt,A.hp,new B.fGz()),B.ai8("SIZE COMPARE","Earth next to a star",D.bWt,A.c9,new B.fGA()),B.ai8("SEASONS & MOON","Why it is summer",A.vx,A.bv,new B.fGB())],C.as("N<bAe>")))})()};
(a=>{a["8EKGG0u/wARGO12q4WrnPdKGKBY="]=a.current})($__dart_deferred_initializers__);