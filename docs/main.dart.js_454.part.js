((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,V,A9,A5,N,Aa,R,A6,Ab,A7,W,P,X,Ac,O,Ad,Ae,Af,Ag,Ah,Y,Ai,Aj,Ak,Al,Z,A_,Q,Am,An,Ao,A0,S,T,A1,A2,Ap,E,I,G,L,Aq,Ar,As,A8,C={
bFO(d){return C.ir9(d)},
ir9(d){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o
var $async$bFO=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.r3(B.no(""),d,A.i9,null,null).d3(0,Au.a21),$async$bFO)
case 7:r=f
q=r.b
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$bFO,v)},
iDX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=d.toLowerCase()
for(w=null,v=0,u=0;u<19;++u){t=D.TZ[u]
for(s=t.e,r=s.length,q=0,p=0;p<r;++p){o=s[p]
if(B.cU(j,o,0))q+=o.length}if(q>v){v=q
w=t}}s=B.ag(y.f,!0,!1,!1,!1)
n=s.b.test(j)
if(n)w=A.d.fb(D.TZ,new C.fZe())
if(w==null)w=A.d.gH(D.TZ)
s=B.S(x.N,x.C)
for(r=w.c,m=r.length,u=0;u<r.length;r.length===m||(0,B.I)(r),++u){l=r[u].a
k=l[0]
l=$.r5().h(0,l[1])
l.toString
s.n(0,k,l)}m=B.a([],x.s)
for(l=r.length,u=0;u<r.length;r.length===l||(0,B.I)(r),++u){k=r[u].a
m.push("Add the "+s.h(0,k[0]).b.toLowerCase()+": "+A.d.gH(s.h(0,k[0]).e.split(". "))+".")}m.push("Join them with wires into one complete loop, so the current can go round and round.")
m.push("Switch on and watch it work!")
s=n?y.d:""
return new C.an9(w.a,w.b,m,w,s,!1)},
ixh(d){return'You are an electronics teacher for children and grown-ups, inside a circuit simulator. Design a circuit for this wish: "'+d+'".\n\nYou may ONLY use these part kinds (each has exactly 2 terminals, number 0 and 1; for battery, solar, crank and turbine terminal 0 is plus and 1 is minus; for led terminal 0 is the anode):\n'+new B.O(D.Up,new C.fMT(),x.bd).aL(0,"\n")+'\n\nRules for a circuit that really works in the simulator:\n- Current needs a complete loop: from the plus of a power source, through the parts, and back to its minus.\n- A bulb works at about 3 volts and burns out above about 5 volts. A LED needs a resistor of at least 100 ohms or it burns out. A radio needs 3 volts or more. A TV needs 6 volts or more. Battery volts can be 1.5, 3, 4.5, 9 or 12. Solar, crank and wind give up to 5 volts (settings are 0 to 1).\n- Be truthful about physics. Energy cannot be made from nothing, so never promise a perpetual motion or free energy machine. If asked for one, say so kindly in "honest" and design the closest real thing that harvests energy from sunlight, wind, water or muscles (solar, crank, turbine) and optionally stores it in a capacitor.\n- Use at most 7 parts. Place them on a board with x and y from 0.15 to 0.85, in a neat row or two, spread out.\n\nReply with ONLY a JSON object, no markdown, in exactly this form:\n{"title":"short name","explain":"two or three simple sentences on how it works","honest":"" ,"steps":["short build step 1","step 2","..."],\n"parts":[{"id":"a","kind":"battery","x":0.2,"y":0.3,"volts":9},{"id":"b","kind":"switch","x":0.5,"y":0.3,"on":1}],\n"wires":[["a",0,"b",0],["b",1,"c",0]]}\nOptional part settings: volts, level (0 to 1), ohms, on (1 or 0). Make sure every wire is [partId, terminal, partId, terminal] and that the wires make complete loops.\n'},
iMF(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
if(b2==null)return b1
w=A.a.c6(b2,"{")
v=A.a.oy(b2,"}")
if(w<0||v<=w)return b1
try{u=x.f.a(A.R.aM(0,A.a.av(b2,w,v+1),b1))
t=B.a([],x.d)
a5=x.N
s=B.aT(a5)
r=0
for(a6=x.j,a7=J.aL(a6.a(J.t(u,"parts"))),a8=x.i;a7.A();){q=a7.gO(a7)
p=B.v(J.t(q,"kind"))
o=B.v(J.t(q,"id"))
if(!$.r5().am(0,p)||J.ex(s,o)||J.ab(t)>=8)continue
J.bU(s,o)
n=B.S(a5,a8)
for(a9=0;a9<4;++a9){m=D.dKH[a9]
l=J.t(q,m)
if(typeof l=="number")J.aM(n,m,l)}k=A.h.D(typeof J.t(q,"x")=="number"?B.d6(J.t(q,"x")):0.2+A.h.F(r,3)*0.3,0.16,0.84)
j=A.h.D(typeof J.t(q,"y")=="number"?B.d6(J.t(q,"y")):0.25+A.h.ao(r,3)*0.3,0.1,0.9)
J.bU(t,new B.e4([o,p,k,j,n]));++r}if(J.ab(t)<2)return b1
i=B.a([],x.o)
for(a5=J.aL(a6.a(J.t(u,"wires")));a5.A();){h=a5.gO(a5)
g=a6.a(h)
if(J.ab(g)<4)continue
f=B.v(J.t(g,0))
e=B.v(J.t(g,2))
d=A.n.D(A.h.L(B.d6(J.t(g,1))),0,1)
a0=A.n.D(A.h.L(B.d6(J.t(g,3))),0,1)
if(J.ex(s,f)&&J.ex(s,e)&&!J.z(f,e))J.bU(i,new B.b_([f,d,e,a0]))}if(J.ab(i)<2)return b1
d=x.s
a1=B.a([],d)
a0=x.R.a(J.t(u,"steps"))
a0=J.aL(a0==null?A.bK:a0)
while(a0.A()){a2=a0.gO(a0)
J.bU(a1,B.v(a2))}a3=a1
a0=J.t(u,"title")
a0=B.v(a0==null?"My invention":a0)
a1=J.t(u,"explain")
a4=new C.nm(a0,B.v(a1==null?"":a1),t,i,A.M)
a0=a4.a
a1=a4.b
d=J.ab(a3)===0?B.a(["Add the parts.","Wire them into a loop.","Switch on!"],d):a3
a5=J.t(u,"honest")
a5=B.v(a5==null?"":a5)
return new C.an9(a0,a1,d,a4,a5,!0)}catch(b0){return b1}},
iCq(d){var w,v,u=C.hD7()
d.C(u)
for(w=0;w<60;++w)u.wp(0,0.03333333333333333)
v=u.a
return A.d.aR(v,new C.fVc(u))&&!A.d.cF(v,new C.fVd())},
iCp(d){var w,v,u,t,s,r,q,p,o,n,m,l=x.N,k=B.S(l,l)
for(l=d.a,w=l.length,v=0,u=0;u<l.length;l.length===w||(0,B.I)(l),++u){t=l[u];++v
k.n(0,t.a,$.r5().h(0,t.b).b+" #"+v)}w=x.s
s=B.a([],w)
for(r=l.length,u=0;u<l.length;l.length===r||(0,B.I)(l),++u){t=l[u]
q=B.a([],w)
p=t.b
if(p==="battery")q.push(B.v(t.e)+" V")
if(p==="resistor")q.push(""+A.h.S(t.r)+" ohms")
if(A.d.q(D.dIE,p))q.push("level "+A.h.S(t.f*100)+"%")
if(p==="switch")q.push(t.w?"closed":"open")
if(t.x)o="BURNT OUT"
else{p=t.fx
o=p>0.05?"working (glow "+A.h.S(p*100)+"%)":"not working"}p=k.h(0,t.a)
n=q.length===0?"":" ("+A.d.aL(q,", ")+")"
s.push(B.v(p)+n+": "+o+", current "+A.h.a2(Math.abs(t.fr)*1000,0)+" mA")}l=B.a([],w)
for(w=d.b,r=w.length,u=0;u<w.length;w.length===r||(0,B.I)(w),++u){m=w[u]
l.push(B.v(k.h(0,m.a.a))+" terminal "+m.b+" to "+B.v(k.h(0,m.c.a))+" terminal "+m.d)}return"Parts:\n"+A.d.aL(s,"\n")+"\nWires: "+A.d.aL(l,"; ")},
ipx(d,e,f,g){var w,v,u,t,s
if(g.length===0)w=""
else{v=B.a([],x.s)
for(u=g.length,t=0;t<g.length;g.length===u||(0,B.I)(g),++t){s=g[t]
v.push("Q: "+s.a+"\nA: "+s.b)}w="Earlier questions:\n"+A.d.aL(v,"\n")+"\n\n"}v=A.d.aL(d.c," | ")
u=d.e
u=u.length===0?"":"Honesty note already given: "+u+"\n"
return'You are a friendly electronics teacher. A person just had you build "'+d.a+'" in a circuit simulator. How it works: '+d.b+"\nBuild steps: "+v+"\n"+u+"\nThis is exactly what is on the board right now:\n"+e+"\n\n"+w+'Answer their question about THIS invention in 2 to 5 short, simple sentences. Use the real parts and numbers above. Be truthful about physics (no free energy). If something is burnt out or not working, explain why and how to fix it. Do not reply with JSON.\nQuestion: "'+f+'"\n'},
iDW(d,e,f){var w,v,u,t,s,r=f.toLowerCase()
for(w=e.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.x)return"The "+$.r5().h(0,t.b).b.toLowerCase()+" burnt out: too much current or too many volts went through it. Lower the battery volts, or add a resistor in the loop, then rebuild it."}for(u=0;u<76;++u){s=D.Up[u]
if(A.d.aR(w,new C.fZb(s)))if(!B.cU(r,s.b.toLowerCase(),0))v=B.cU(r,s.a,0)
else v=!0
else v=!1
if(v)return s.e+" "+s.f}v=B.ag("why|not (work|light|turn|run|on)|dark|nothing",!0,!1,!1,!1)
if(v.b.test(r)){if(new B.X(w,new C.fZc(e),B.T(w).k("X<1>")).gau(0))return"Nothing is flowing. Electricity needs a complete loop from the plus of the power source, through every part, and back to its minus. Check that every wire is joined and that any switch is closed."
return"It is working: current is flowing round the loop. If it looks dim, the power source may be weak. Try more volts, more light, or turn the crank faster."}v=B.ag("volt|amp|current|power|watt",!0,!1,!1,!1)
if(v.b.test(r))return"Voltage is the push, current is how much charge flows each second. Right now the biggest current is about "+A.h.a2(A.d.cI(w,0,new C.fZd())*1000,0)+" milliamps. Tap a power part to change its volts and watch the current change."
v=B.ag("free|forever|perpetual|infinite",!0,!1,!1,!1)
if(v.b.test(r))return"No machine can make energy from nothing. This design only turns energy that is already around (sunlight, wind or your muscles) into electricity."
if(w.length===0)w="battery"
else{w=A.d.gH(w)
w=$.r5().h(0,w.b).b.toLowerCase()}return d.b+' Ask me about a part, like "what does the '+w+' do?", or "why is it not working?".'},
an9:function an9(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZe:function fZe(){},
fMT:function fMT(){},
fVc:function fVc(d){this.a=d},
fVd:function fVd(){},
fZb:function fZb(d){this.a=d},
fZc:function fZc(d){this.a=d},
fZd:function fZd(){},
XS:function XS(d,e){this.c=d
this.a=e},
bpY:function bpY(d,e,f,g,h){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.w=null
_.y=_.x=!1
_.z=0
_.Q=""
_.as=0
_.ax=_.at=!1
_.ay=g
_.ch=h
_.c=_.a=null},
esA:function esA(d){this.a=d},
esB:function esB(d,e,f){this.a=d
this.b=e
this.c=f},
esC:function esC(d){this.a=d},
esN:function esN(d){this.a=d},
esO:function esO(d,e){this.a=d
this.b=e},
esJ:function esJ(d){this.a=d},
esH:function esH(d,e){this.a=d
this.b=e},
esI:function esI(d,e,f){this.a=d
this.b=e
this.c=f},
esK:function esK(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
esF:function esF(d){this.a=d},
esG:function esG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
esL:function esL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
esE:function esE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
esM:function esM(d,e){this.a=d
this.b=e},
esD:function esD(d,e){this.a=d
this.b=e},
esR:function esR(d){this.a=d},
esQ:function esQ(d){this.a=d},
esS:function esS(d){this.a=d},
esP:function esP(d){this.a=d},
esT:function esT(d,e){this.a=d
this.b=e},
esU:function esU(d,e){this.a=d
this.b=e},
esV:function esV(d,e){this.a=d
this.b=e},
esW:function esW(d,e){this.a=d
this.b=e},
bGb(d,e,f){var w=null
return B.w(B.a([B.c(d,w,w,w,w,w,w,D.fR2,w,w,w),B.c(e,w,w,w,w,w,w,B.l(w,w,f,w,w,w,w,w,w,w,w,18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p)},
hRL(d,e,f,g){var w=null,v=B.o(24),u=B.K(f.j(0.6),A.r,1)
return B.at(B.q(w,B.w(B.a([B.c(d,w,w,w,w,w,w,B.l(w,w,f,w,w,w,w,w,w,w,w,22,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),A.K,w,w),A.aj,B.c(e,w,w,w,w,w,w,A.BO,A.K,w,w),A.aA,B.bV(A.fN,g,A.bp,w,0,8)],x.p),A.l,w,A.e,A.P,0,A.p),A.f,w,w,new B.p(D.bmh,w,u,v,w,w,A.m),w,w,w,w,A.ad,w,w,w),w,w,w)},
Hz:function Hz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vU:function vU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Yg:function Yg(d){this.a=d},
aIC:function aIC(d,e,f,g,h,i,j,k,l,m){var _=this
_.e=_.d=0
_.f=d
_.r=e
_.w=0
_.x=1
_.Q=_.z=_.y=!1
_.as="ready"
_.at=""
_.ax=0.5
_.ay=0.3
_.ch=f
_.CW=0
_.cy=_.cx=1
_.db=0
_.dx=g
_.dy=!1
_.hk$=h
_.mo$=i
_.fp$=j
_.hl$=k
_.by$=l
_.ab$=m
_.c=_.a=null},
eI6:function eI6(){},
eIq:function eIq(d){this.a=d},
eIp:function eIp(d,e){this.a=d
this.b=e},
eIr:function eIr(){},
eIs:function eIs(){},
eI8:function eI8(d,e,f){this.a=d
this.b=e
this.c=f},
eI7:function eI7(d,e){this.a=d
this.b=e},
eHY:function eHY(d){this.a=d},
eHZ:function eHZ(d){this.a=d},
eI_:function eI_(d){this.a=d},
eI0:function eI0(d){this.a=d},
eI1:function eI1(d){this.a=d},
eI2:function eI2(d){this.a=d},
eI3:function eI3(d){this.a=d},
eI4:function eI4(d){this.a=d},
eI5:function eI5(d){this.a=d},
eHW:function eHW(d){this.a=d},
eHX:function eHX(d){this.a=d},
eHV:function eHV(d){this.a=d},
eIj:function eIj(d,e){this.a=d
this.b=e},
eIe:function eIe(d){this.a=d},
eIf:function eIf(d){this.a=d},
eIb:function eIb(d){this.a=d},
eIg:function eIg(d){this.a=d},
eIa:function eIa(d){this.a=d},
eIh:function eIh(d){this.a=d},
eIi:function eIi(d){this.a=d},
eI9:function eI9(d){this.a=d},
eIk:function eIk(d,e){this.a=d
this.b=e},
eId:function eId(d,e){this.a=d
this.b=e},
eIl:function eIl(d){this.a=d},
eIm:function eIm(d){this.a=d},
eIn:function eIn(d){this.a=d},
eIo:function eIo(d){this.a=d},
eIc:function eIc(d){this.a=d},
bmO:function bmO(d,e){this.b=d
this.a=e},
aQM:function aQM(){},
bDL:function bDL(){},
hMi(){var w=$.hMg
return w==null?$.hMg=$.ok().d1Q("assets/data/three.min.js"):w},
hMh(){var w=$.hMf
return w==null?$.hMf=C.cUC():w},
cUC(){var w=0,v=B.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$cUC=B.e(function(a0,a1){if(a0===1)return B.f(a1,v)
for(;;)switch(w){case 0:w=3
return B.b($.ok().ip(0,"assets/data/body3d.bin"),$async$cUC)
case 3:d=a1
$.hMj=J.eE(A.dN.gaT(d),d.byteOffset,d.byteLength)
t=B.Uf(d)
s=t.getUint32(4,!0)
r=B.a([],x.h)
for(q=x.t,p=8,o=0;o<s;++o){n=p+1
m=t.getUint8(p)
l=B.a([],q)
for(k=0;k<m;++k)l.push(t.getUint8(n+k))
j=B.k2(l,0,null)
p=n+m
n=p+1
i=t.getUint8(p)
l=t.getUint8(n)
h=t.getUint8(n+1)
g=t.getUint8(n+2)
p=n+3
f=t.getUint8(p)
p=p+1+8
e=D.dva[i]
g=B.b1((l<<16|h<<8|g|4278190080)>>>0)
r.push(new C.a62(j,e,g,f,j==="Hair"||j==="Lips"||j==="Eyes",D.b96))}q=new Float32Array(0)
l=new Float32Array(0)
h=new Int32Array(0)
u=new C.bfF(q,l,h,new Int32Array(0),r)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$cUC,v)},
cb9(){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$cb9=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.he(B.a([C.hMh(),C.hMi()],x.D),x.K),$async$cb9)
case 6:u=1
w=5
break
case 3:u=2
r=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$cb9,v)},
aXa:function aXa(d,e,f){this.a=d
this.b=e
this.c=f},
a62:function a62(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=_.f=0
_.y=i},
bfF:function bfF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
WE:function WE(d){this.a=d},
aH2:function aH2(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
_.d=null
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=null
_.ax=_.at=!1
_.ay=""
_.ch=l
_.CW=2
_.cx=1
_.cy=null
_.db=0.5
_.dx=0.05
_.fr=_.dy=1
_.fx=m
_.fy=n
_.go=!0
_.id=0
_.k1=1
_.k2=o
_.k3=0
_.k4=72
_.ok=!1
_.p1=0
_.p2=!1
_.p3=null
_.p4=0
_.R8=""
_.RG=p
_.rx=q
_.ry=r
_.to=0
_.hk$=s
_.mo$=t
_.fp$=u
_.hl$=v
_.by$=w
_.ab$=a0
_.c=_.a=null},
dXk:function dXk(d){this.a=d},
dXj:function dXj(d,e){this.a=d
this.b=e},
dWV:function dWV(d){this.a=d},
dWW:function dWW(d,e){this.a=d
this.b=e},
dWX:function dWX(d){this.a=d},
dWY:function dWY(){},
dXl:function dXl(){},
dWZ:function dWZ(d,e){this.a=d
this.b=e},
dX_:function dX_(d){this.a=d},
dX0:function dX0(){},
dX1:function dX1(d){this.a=d},
dX3:function dX3(d,e){this.a=d
this.b=e},
dX2:function dX2(d){this.a=d},
dWS:function dWS(d,e,f){this.a=d
this.b=e
this.c=f},
dWT:function dWT(d){this.a=d},
dWU:function dWU(d){this.a=d},
dXa:function dXa(d){this.a=d},
dXb:function dXb(d,e){this.a=d
this.b=e},
dXc:function dXc(d,e){this.a=d
this.b=e},
dXd:function dXd(d){this.a=d},
dX9:function dX9(d,e){this.a=d
this.b=e},
dXe:function dXe(d,e){this.a=d
this.b=e},
dX8:function dX8(d,e){this.a=d
this.b=e},
dXf:function dXf(d){this.a=d},
dX7:function dX7(d){this.a=d},
dXg:function dXg(d){this.a=d},
dX6:function dX6(d){this.a=d},
dXh:function dXh(d){this.a=d},
dX5:function dX5(d){this.a=d},
dXi:function dXi(d){this.a=d},
dX4:function dX4(d){this.a=d},
aPQ:function aPQ(){},
aPR:function aPR(){},
cba:function cba(d){var _=this
_.a=d
_.d=_.c=_.b=null},
cbb:function cbb(d,e){this.a=d
this.b=e},
cbc:function cbc(d){this.a=d},
aCf(d,e,f,g,h){return new C.bgr(d,e,f,g,h)},
hsH(d,e,f,g,h,i){return $.imI.bY(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.d0N(d,e,f,i,g,h))},
z7:function z7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DC:function DC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
o9:function o9(d,e,f){this.a=d
this.b=e
this.c=f},
bgr:function bgr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fFW:function fFW(){},
fFX:function fFX(){},
fFY:function fFY(){},
fG4:function fG4(){},
fG5:function fG5(){},
fG6:function fG6(){},
WL:function WL(d){this.a=d},
aH4:function aH4(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=0
_.z=null
_.Q=j
_.as=null
_.at=k
_.ax=!0
_.ay=null
_.ch=""
_.CW=!1
_.cx=l
_.cy=null
_.hk$=m
_.mo$=n
_.fp$=o
_.hl$=p
_.by$=q
_.ab$=r
_.c=_.a=null},
dZ0:function dZ0(d){this.a=d},
dYF:function dYF(d,e){this.a=d
this.b=e},
dYI:function dYI(){},
dZ1:function dZ1(){},
dYD:function dYD(d,e){this.a=d
this.b=e},
dYE:function dYE(d,e){this.a=d
this.b=e},
dYJ:function dYJ(d,e,f){this.a=d
this.b=e
this.c=f},
dYy:function dYy(){},
dYz:function dYz(){},
dYA:function dYA(d){this.a=d},
dYB:function dYB(d,e){this.a=d
this.b=e},
dYC:function dYC(d,e,f){this.a=d
this.b=e
this.c=f},
dYK:function dYK(){},
dYL:function dYL(d,e){this.a=d
this.b=e},
dYM:function dYM(d){this.a=d},
dYH:function dYH(d,e){this.a=d
this.b=e},
dYG:function dYG(d){this.a=d},
dYx:function dYx(d,e,f){this.a=d
this.b=e
this.c=f},
dYV:function dYV(d){this.a=d},
dYU:function dYU(d){this.a=d},
dYW:function dYW(d){this.a=d},
dYT:function dYT(d){this.a=d},
dYR:function dYR(d){this.a=d},
dYS:function dYS(d){this.a=d},
dYQ:function dYQ(d){this.a=d},
dYN:function dYN(d){this.a=d},
dYP:function dYP(d){this.a=d},
dYX:function dYX(d,e){this.a=d
this.b=e},
dYY:function dYY(d,e){this.a=d
this.b=e},
dYZ:function dYZ(d){this.a=d},
dYO:function dYO(d){this.a=d},
dZ_:function dZ_(d,e){this.a=d
this.b=e},
bgJ:function bgJ(d,e){this.b=d
this.a=e},
d0N:function d0N(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aPV:function aPV(){},
bDt:function bDt(){},
idb(){return new C.P5(null)},
Sf(d,e,f,g,h){return new C.bz_(d,e,f,g,h)},
bxk(d,e,f){return A.h.D((d-e)/(f-e),0,1)},
hte(d,e){var w=d*0.23
return(d-(3*w+2*d*0.1+w*0.3))/2+e*(w+d*0.1)},
iG_(){return B.iC("construction","")},
P5:function P5(d){this.a=d},
LY:function LY(d,e){this.a=d
this.b=e},
BB:function BB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aHk:function aHk(d){var _=this
_.d=null
_.e=d
_.f=0
_.c=_.a=null},
e4_:function e4_(d,e){this.a=d
this.b=e},
e3Z:function e3Z(d){this.a=d},
e41:function e41(d,e){this.a=d
this.b=e},
e40:function e40(d){this.a=d},
bz_:function bz_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fGm:function fGm(){},
fGn:function fGn(){},
fGo:function fGo(){},
fGp:function fGp(){},
fGq:function fGq(){},
fGr:function fGr(){},
fGs:function fGs(){},
fGt:function fGt(){},
fGu:function fGu(){},
bxl:function bxl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
fl2:function fl2(d){this.a=d},
fl1:function fl1(d,e){this.a=d
this.b=e},
fl_:function fl_(d){this.a=d},
fl3:function fl3(d){this.a=d},
fl0:function fl0(d,e){this.a=d
this.b=e},
ahS:function ahS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agF:function agF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
S8:function S8(d,e,f,g,h,i,j,k,l,m){var _=this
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
byl:function byl(d,e){this.b=d
this.a=e},
bxT:function bxT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bfl:function bfl(d,e){this.b=d
this.a=e},
aLN:function aLN(d,e){this.c=d
this.a=e},
aLO:function aLO(d,e,f){var _=this
_.e=_.d=$
_.f=d
_.z=_.y=_.x=_.w=_.r=$
_.Q=1
_.at=_.as=!0
_.ax=0
_.ay=!1
_.ch=-1
_.dz$=e
_.bf$=f
_.c=_.a=null},
fkJ:function fkJ(d){this.a=d},
fkI:function fkI(d){this.a=d},
fky:function fky(d){this.a=d},
fkz:function fkz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fkA:function fkA(d){this.a=d},
fkx:function fkx(d,e){this.a=d
this.b=e},
fkB:function fkB(d){this.a=d},
fkH:function fkH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkG:function fkG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkE:function fkE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkD:function fkD(d,e,f){this.a=d
this.b=e
this.c=f},
fkF:function fkF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fkC:function fkC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkR:function fkR(d){this.a=d},
fkQ:function fkQ(d){this.a=d},
fkS:function fkS(d,e){this.a=d
this.b=e},
fkT:function fkT(d,e){this.a=d
this.b=e},
fkU:function fkU(d,e){this.a=d
this.b=e},
fkP:function fkP(d,e,f){this.a=d
this.b=e
this.c=f},
fkV:function fkV(d,e,f){this.a=d
this.b=e
this.c=f},
fkO:function fkO(d){this.a=d},
fkK:function fkK(d){this.a=d},
fkW:function fkW(d){this.a=d},
fkX:function fkX(d){this.a=d},
fkN:function fkN(d,e){this.a=d
this.b=e},
fkY:function fkY(d,e){this.a=d
this.b=e},
fkM:function fkM(d,e){this.a=d
this.b=e},
fkZ:function fkZ(d,e){this.a=d
this.b=e},
fkL:function fkL(d,e){this.a=d
this.b=e},
fkv:function fkv(){},
fkw:function fkw(){},
bwX:function bwX(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bwl:function bwl(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bg1:function bg1(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bwn:function bwn(d,e,f){this.b=d
this.c=e
this.a=f},
bAt:function bAt(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
aRC:function aRC(){},
hTy(d,e,f){var w=Math.max(40,Math.abs(e.a-d.a)*0.5),v=d.a_(0,new B.m(w,0)),u=e.aH(0,new B.m(w,0)),t=1-f,s=3*t
return d.aI(0,t*t*t).a_(0,v.aI(0,s*t*f)).a_(0,u.aI(0,s*f*f)).a_(0,e.aI(0,f*f*f))},
bmN(d,e,f,g,h,i){return $.inh.bY(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.dxX(d,e,f,i,g,h))},
a3_:function a3_(d,e){this.a=d
this.b=e},
qV:function qV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rF:function rF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
DG:function DG(d,e){this.a=d
this.b=e},
a0S:function a0S(d,e){this.a=d
this.b=e},
ahF:function ahF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3c:function a3c(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
DR:function DR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aet:function aet(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aeL:function aeL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
agJ:function agJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmL:function bmL(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
_.z=n
_.Q=o
_.as=p
_.at=q
_.CW=_.ch=_.ay=_.ax=0
_.cx=r
_.cy=s
_.db=!1
_.dx=-1000
_.V$=0
_.W$=t
_.cj$=_.bZ$=0},
dy0:function dy0(d){this.a=d},
dy1:function dy1(d){this.a=d},
dxY:function dxY(d,e){this.a=d
this.b=e},
dxZ:function dxZ(d){this.a=d},
dy_:function dy_(d){this.a=d},
dy2:function dy2(d){this.a=d},
dy3:function dy3(d){this.a=d},
dy4:function dy4(d){this.a=d},
dy5:function dy5(d){this.a=d},
dy6:function dy6(d){this.a=d},
dy7:function dy7(d){this.a=d},
dy8:function dy8(d){this.a=d},
dy9:function dy9(d){this.a=d},
dya:function dya(d){this.a=d},
Hk:function Hk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Yf:function Yf(d){this.a=d},
aIB:function aIB(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=$
_.f=e
_.w=_.r=!1
_.x=null
_.y=f
_.z=null
_.Q=g
_.as=null
_.ax=_.at=!1
_.ay=!0
_.ch=""
_.CW=h
_.by$=i
_.ab$=j
_.c=_.a=null},
eHr:function eHr(d){this.a=d},
eHg:function eHg(d){this.a=d},
eHi:function eHi(){},
eHj:function eHj(){},
eHm:function eHm(){},
eHn:function eHn(d,e,f){this.a=d
this.b=e
this.c=f},
eHo:function eHo(d){this.a=d},
eHp:function eHp(d){this.a=d},
eHk:function eHk(){},
eHl:function eHl(d){this.a=d},
eHR:function eHR(d){this.a=d},
eHq:function eHq(){},
eHc:function eHc(d){this.a=d},
eHt:function eHt(d){this.a=d},
eHs:function eHs(d){this.a=d},
eHv:function eHv(){},
eHu:function eHu(d,e){this.a=d
this.b=e},
eHf:function eHf(){},
eHd:function eHd(d){this.a=d},
eHe:function eHe(d){this.a=d},
eHP:function eHP(d){this.a=d},
eHO:function eHO(d){this.a=d},
eHQ:function eHQ(d){this.a=d},
eHF:function eHF(d,e){this.a=d
this.b=e},
eHN:function eHN(d){this.a=d},
eHL:function eHL(d){this.a=d},
eHM:function eHM(d){this.a=d},
eHK:function eHK(d){this.a=d},
eHJ:function eHJ(d){this.a=d},
eHG:function eHG(d){this.a=d},
eHH:function eHH(d){this.a=d},
eHI:function eHI(d){this.a=d},
eHh:function eHh(){},
eHB:function eHB(d){this.a=d},
eHC:function eHC(d){this.a=d},
eHA:function eHA(d){this.a=d},
eHD:function eHD(d){this.a=d},
eHz:function eHz(d){this.a=d},
eHE:function eHE(d){this.a=d},
eHy:function eHy(d){this.a=d},
eHx:function eHx(d){this.a=d},
eHw:function eHw(d,e){this.a=d
this.b=e},
bmM:function bmM(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
dxX:function dxX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQK:function aQK(){},
hZB(d,e,f){var w,v,u=f.b
if(!(u===1&&f.d===0&&d.a<e.a))w=u===0&&f.d===1&&e.a<d.a
else w=!0
v=w?10:34+d.aH(0,e).gcE()*0.1
return new B.m((d.a+e.a)/2,Math.max(d.b,e.b)+v)},
hD7(){var w=B.a([],x.bz),v=B.a([],x.bL),u=B.a([],x.fQ)
return new C.a7a(w,v,u,A.cX,B.S(x.N,x.y))},
i6K(d,e,f){var w=d.c,v=e===0?-1:1
return new B.m(w*f.a+v*C.hD8(d),d.d*f.b)},
hD8(d){return 42+(D.mQ.am(0,d.b)?(d.ch-1)*38:0)},
irv(d){var w,v,u,t,s
if(d.B(0,$.hP7))return $.i1J()
w=B.a([],x.n)
for(v=d.a,u=d.b,t=12;t<v;t+=24)for(s=12;s<u;s+=24){w.push(t)
w.push(s)}$.hP7=d
return $.irw=new Float32Array(B.cd(w))},
er:function er(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
um:function um(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=3
_.f=0.5
_.r=100
_.w=!0
_.x=!1
_.Q=_.z=_.y=0
_.as=1
_.ax=_.at=0
_.ay=""
_.ch=1
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=0},
ad7:function ad7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aef:function aef(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a7a:function a7a(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.d=_.c=0
_.e=null
_.f=f
_.r=g
_.x=_.w=0
_.y=h},
bU7:function bU7(){},
bUi:function bUi(d){this.a=d},
bUd:function bUd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUj:function bUj(d){this.a=d},
bUk:function bUk(d){this.a=d},
bUm:function bUm(d){this.a=d},
bUn:function bUn(d){this.a=d},
bUl:function bUl(d){this.a=d},
bUo:function bUo(d,e,f){this.a=d
this.b=e
this.c=f},
bUp:function bUp(d){this.a=d},
bU9:function bU9(d){this.a=d},
bUa:function bUa(d){this.a=d},
bU8:function bU8(d){this.a=d},
bUb:function bUb(d,e,f){this.a=d
this.b=e
this.c=f},
bUc:function bUc(d){this.a=d},
bU6:function bU6(d){this.a=d},
bUq:function bUq(d,e){this.a=d
this.b=e},
bUe:function bUe(d,e){this.a=d
this.b=e},
bUh:function bUh(d){this.a=d},
bUg:function bUg(d){this.a=d},
bUf:function bUf(d){this.a=d},
alU:function alU(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
bOr:function bOr(){},
bOs:function bOs(){},
bOq:function bOq(){},
nm:function nm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cyY:function cyY(d){this.a=d},
iMA(d3,d4,d5,d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null,c7=d4.fx>0&&!d4.x,c8=new C.hbL(),c9=new C.hbN(),d0=new C.hbO(),d1=new C.hbM(),d2=d4.b
switch(d2){case"fridge":w=d0.$4(-16,-28,32,54)
d3.aq(w,d1.$3(new B.a5(w.a,w.b,w.c,w.d),A.cm,A.bQ))
d3.ag(D.eJG,D.eGC,c9.$2(A.e1,1.4))
d3.ag(D.eGh,D.eGf,c9.$2(A.bw,2.4))
d3.ag(D.eGi,A_.aPs,c9.$2(A.bw,2.4))
if(c7){d2=c8.$1(A.fE.j(0.5))
d2.y=A.Ii
d3.P(D.eFY,14,d2)
for(d2=d5*0.6,v=0;v<3;++v){u=A.h.F(d2+v/3,1)
d6.$5(d3,"\u2744",new B.m(-12+v*9,4+u*16),A.c.j(1-u),9)}}return!0
case"washer":d3.aq(d0.$4(-22,-26,44,50),d1.$3(D.aVM,A.aT,A.cG))
d3.P(A.cO,16,c8.$1(A.bw))
d3.P(A.cO,13,c8.$1(c7?A.aH.j(0.85):A.a_))
if(c7){d2=d3.c
J.bs(d2.save())
d2.translate(0,4)
d3.jB(0,d4.y*0.6)
for(v=0;v<3;++v){t=v*2.09
d3.ag(A.J,new B.m(Math.cos(t)*11,Math.sin(t)*11),c9.$2(A.ab,3))}d2.restore()
for(d2=d5*0.8,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.P(new B.m(Math.sin(v*2+d5)*9,4-u*12),1.6+u*2,c8.$1(A.c.j(0.8*(1-u))))}}d3.P(D.eJy,2.4,c8.$1(c7?A.bk:A.ao))
d3.P(D.aQ4,2.4,c8.$1(A.ao))
return!0
case"blender":d3.aq(d0.$5(-14,14,28,12,4),c8.$1(A.cU))
d2=$.U().r
t=x.v
s=new B.aK(d2,A.ak,c6,c6,B.a([],t))
s.E(new B.b0(-16,-26))
s.E(new B.aq(16,-26))
s.E(new B.aq(12,14))
s.E(new B.aq(-12,14))
s.E(new B.bA())
d3.ae(s,c8.$1(A.fE.j(0.35)))
if(c7){d2=new B.aK(d2,A.ak,c6,c6,B.a([],t))
d2.E(new B.b0(-14,-10))
d2.E(new B.aq(14,-10))
d2.E(new B.aq(12,14))
d2.E(new B.aq(-12,14))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.aC.j(0.7)))}d3.ae(s,c9.$2(A.ab,1.6))
d2=d3.c
J.bs(d2.save())
d2.translate(0,10)
d3.jB(0,d4.y)
d3.ag(D.abd,D.aPP,c9.$2(A.bP,3))
d2.restore()
if(c7)for(d2=d5*9,t=d5*1.6,v=0;v<3;++v)d3.P(new B.m(Math.sin(d2+v*2)*9,-10-A.h.F(t+v*0.33,1)*12),2.4,c8.$1(A.f1))
return!0
case"drone":d3.aq(d0.$5(-10,-4,20,10,4),c8.$1(A.aM))
d3.P(A.hu,3,c8.$1(c7?A.bk:A.ao))
r=c7?-3+Math.sin(d5*4)*2:4
for(d2=d3.c,t=-4+r,q=-6+r,p=0;p<2;++p){o=F.a8r[p]
d3.ag(new B.m(o*0.4,1),new B.m(o,t),c9.$2(A.bw,3))
J.bs(d2.save())
d2.translate(o,q)
d3.ag(D.eJp,D.eGm,c9.$2(A.c.j(c7?0.35:0.9),3))
if(c7)d3.c5(B.c1(A.J,6,24+Math.sin(d4.y*3)*4),c8.$1(A.c.j(0.25)))
d2.restore()}return!0
case"drill":w=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
w.E(new B.b0(-24,-12))
w.E(new B.aq(10,-12))
w.E(new B.aq(10,2))
w.E(new B.aq(-2,2))
w.E(new B.aq(-6,22))
w.E(new B.aq(-16,22))
w.E(new B.aq(-14,2))
w.E(new B.aq(-24,2))
w.E(new B.bA())
d3.ae(w,d1.$3(D.fwU,A.aQ,A.df))
d3.aF(D.fw_,c8.$1(A.d1))
d2=d3.c
J.bs(d2.save())
d2.translate(18,-5)
d3.jB(0,d4.y*2)
d3.ag(A.J,D.eGt,c9.$2(A.bP,2.4))
d3.ag(A.ab8,D.eGs,c9.$2(A.i2,1))
d2.restore()
if(c7)for(d2=d5*3,t=d5*20,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.P(new B.m(34+u*6,-5+Math.sin(v*3+t)*6*u),1.4,c8.$1(A.eL.j(1-u)))}return!0
case"torch":if(c7){v=A.h.D(0.5+0.12*(Math.abs(d4.dy)-2),0.5,1)
d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(16,-6))
d2.E(new B.aq(52,-26))
d2.E(new B.aq(52,18))
d2.E(new B.aq(16,4))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.bO.j(0.35*v)))}d3.aq(d0.$5(-26,-6,30,12,3),d1.$3(D.fx_,A.bl,A.cu))
n=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
n.E(new B.b0(4,-6))
n.E(new B.aq(18,-12))
n.E(new B.aq(18,12))
n.E(new B.aq(4,6))
n.E(new B.bA())
d3.ae(n,c8.$1(A.cU))
d3.P(D.eGy,7,c8.$1(c7?A.c:A.d1))
return!0
case"neon":d3.aq(d0.$5(-30,-14,60,28,6),c8.$1(M.nl))
if(c7)m=d4.ax>0.5||A.n.F(A.h.bb(d5*17),3)!==0
else m=!1
l=m?A.c9:D.bx7
if(m){d2=d0.$5(-28,-12,56,24,6)
t=c8.$1(A.c9.j(0.35))
t.y=A.nq
d3.aq(d2,t)}d3.aq(d0.$5(-27,-11,54,22,5),c9.$2(l,2.2))
d6.$5(d3,"OPEN",D.eJM,l,17)
return!0
case"microwave":d3.aq(d0.$4(-30,-18,60,38),d1.$3(D.fx6,A.bP,A.bl))
d2=d0.$5(-26,-14,38,30,3)
d3.aq(d2,c8.$1(c7?A.bO.j(0.75):A.ay))
if(c7){d2=d3.c
J.bs(d2.save())
d2.translate(-7,8)
d3.jB(0,d4.y*0.5)
d3.c5(B.c1(A.J,7,22),c8.$1(A.df))
d2.restore()}d3.aq(d0.$5(15,-14,12,12,2),c8.$1(M.nl))
if(c7)d6.$5(d3,"0:"+A.a.b0(A.n.v(59-A.n.F(A.h.bb(d5),60)),2,"0"),D.eGz,A.bf,6.5)
d3.P(D.eGN,4,c8.$1(A.d1))
return!0
case"doorbell":d3.aq(d0.$5(-16,-26,32,52,8),c8.$1(A.bo))
d3.P(A.KS,10,c8.$1(c7?A.by:A.bw))
d2=d3.c
J.bs(d2.save())
d2.translate(0,-8)
d3.jB(0,c7?Math.sin(d5*16)*0.45:0)
d6.$5(d3,"\ud83d\udd14",D.eKu,A.c,16)
d2.restore()
d3.P(A.ky,6,c8.$1(A.dj))
d3.P(A.ky,6,c9.$2(A.c,1.6))
if(c7)for(d2=d5*14,v=1;v<=2;++v)d3.cQ(B.c0(A.KS,14+v*6+A.h.F(d2,6)),-0.9,1.8,!1,c9.$2(A.by.j(0.9-v*0.3),1.8))
return!0
case"camera":d3.ag(D.eJL,D.eKn,c9.$2(A.bw,4))
d2=d3.c
J.bs(d2.save())
d3.jB(0,c7?Math.sin(d5*0.9)*0.18:0)
d3.aq(d0.$5(-24,-14,46,22,5),d1.$3(D.fwV,A.bP,A.ao))
d3.P(D.aPw,8,c8.$1(A.ay))
d3.P(D.aPw,4.5,c8.$1(c7?A.aH:A.cu))
d3.P(D.eJJ,2.2,c8.$1(c7&&A.n.F(A.h.bb(d5*1.6),2)===0?A.aC:A.kL))
d2.restore()
if(c7)d6.$5(d3,"REC",D.eJT,A.aC,9)
return!0
case"console":d3.aq(d0.$5(-28,-22,56,44,8),d1.$3(D.fx2,A.i4,A.fB))
d3.aq(d0.$5(-20,-17,40,22,3),c8.$1(A.dX))
if(c7){d2=d5*2.3
d3.P(new B.m(Math.sin(d2)*14,-6+Math.cos(d5*3.1)*6),2.6,c8.$1(A.c))
t=-9+Math.sin(d2+0.4)*6
d3.aF(new B.a5(-18,t,-15.6,t+8),c8.$1(A.bf))
d2=-9+Math.sin(d2-0.4)*6
d3.aF(new B.a5(15.6,d2,18,d2+8),c8.$1(A.c9))}d3.P(D.eJE,4,c8.$1(A.bc))
d3.P(D.eGu,2.4,c8.$1(A.aC))
d3.P(D.eGL,2.4,c8.$1(A.bk))
return!0
case"heartmon":d3.aq(d0.$5(-30,-22,60,44,6),c8.$1(A.ay))
d3.aq(d0.$5(-26,-18,52,28,3),c8.$1(A.dX))
if(c7){d2=$.U()
t=B.a([],x.v)
k=new B.aK(d2.r,A.ak,c6,c6,t)
for(d2=d5*0.5,o=-25;o<=25;++o){u=A.h.F((o+25)/50-d2,1)
if(u<0.1)j=Math.sin(u/0.1*3.141592653589793)*-1
else if(u<0.14)j=0.6
else{q=u<0.2?-0.4:0
j=q}i=-4+j*11
if(o===-25){q=new B.b0(o,i)
t.push(q)
h=k.f
if(h!=null)q.aj(h)
k.ac()}else{q=new B.aq(o,i)
t.push(q)
h=k.f
if(h!=null)q.aj(h)
k.ac()}}d3.ae(k,c9.$2(A.bf,1.8))
d6.$5(d3,"72",D.eGv,A.hM,11)
d2=d5*9
d6.$5(d3,"\u2665",D.eJY,A.hM.j((Math.sin(d2)+1.4)/2.4),9+Math.sin(d2)*1.2)}d3.P(D.eJO,3,c8.$1(c7?A.bk:A.bw))
return!0
case"aquarium":d2=d0.$5(-26,-20,52,40,4)
d3.aq(d2,c8.$1(A.cJ.j(c7?0.5:0.3)))
d3.aq(d0.$5(-26,-20,52,40,4),c9.$2(A.ab,1.6))
d3.aF(D.fwX,c8.$1(F.wX))
if(c7){d2=d5*1.1
t=Math.sin(d2)
q=d3.c
J.bs(q.save())
q.translate(t*14,-2+Math.sin(d5*2)*3)
if(Math.cos(d2)<0)d3.o_(0,-1,1)
d3.c5(B.c1(A.J,8,14),c8.$1(A.cY))
d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,0))
d2.E(new B.aq(-12,-4))
d2.E(new B.aq(-12,4))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.cj))
d3.P(D.eHx,1.2,c8.$1(A.v))
q.restore()
for(d2=d5*0.7,v=0;v<5;++v){u=A.h.F(d2+v*0.2,1)
d3.P(new B.m(-18+Math.sin(u*8+v)*2,13-u*30),1.4+A.n.F(v,2),c9.$2(A.ab,1))}}return!0
case"lighthouse":d2=$.U().r
t=x.v
g=new B.aK(d2,A.ak,c6,c6,B.a([],t))
g.E(new B.b0(-9,22))
g.E(new B.aq(-5,-16))
g.E(new B.aq(5,-16))
g.E(new B.aq(9,22))
g.E(new B.bA())
d3.ae(g,d1.$3(D.fxy,A.c,A.bF))
d3.aF(D.fxu,c8.$1(c7?A.eL:A.bw))
q=new B.aK(d2,A.ak,c6,c6,B.a([],t))
q.E(new B.b0(-7,-22))
q.E(new B.aq(0,-29))
q.E(new B.aq(7,-22))
q.E(new B.bA())
d3.ae(q,c8.$1(A.eK))
if(c7){f=Math.sin(d4.y*0.3)
d2=new B.aK(d2,A.ak,c6,c6,B.a([],t))
d2.E(new B.b0(0,-19))
t=f*34
d2.E(new B.aq(t,-26))
d2.E(new B.aq(t,-12))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.eL.j(0.45)))
d2=c8.$1(A.eL.j(0.35))
d2.y=A.Ii
d3.P(D.eFZ,14,d2)}return!0
case"discoball":d3.ag(D.eG0,U.aPn,c9.$2(A.d1,1.4))
d3.P(A.J,16,d1.$3(D.fwG,A.aT,A.ao))
for(v=0;v<8;++v){d2=-12+v*3.4
d3.ag(new B.m(-16,d2),new B.m(16,d2),c9.$2(A.dI,0.7))}for(v=0;v<5;++v){f=d4.y*0.5+v*1.26
d3.ag(new B.m(Math.cos(f)*16*0.3,Math.sin(f)*16*0.3),new B.m(Math.cos(f)*16,0),c9.$2(A.dI,0.7))}if(c7)for(d2=d5*2,t=d5*9,v=0;v<10;++v){f=d2+v*0.63
e=22+A.n.F(v,3)*6
d3.P(new B.m(Math.cos(f)*e,Math.sin(f)*e*0.8),1.8,c8.$1(D.dwm[A.n.F(v,4)].j(0.5+0.5*Math.sin(t+v))))}return!0
case"robot":d3.aq(d0.$5(-14,-4,28,24,5),d1.$3(D.fwD,A.cG,A.ao))
d3.aq(d0.$5(-12,-26,24,20,5),d1.$3(D.fwv,A.bo,A.bQ))
d3.ag(H.aPp,D.eG2,c9.$2(A.bw,1.6))
d3.P(D.eG3,2.2,c8.$1(c7?A.aC:A.bw))
d=c7&&A.h.F(d5*0.8,1)>0.08
for(p=0;p<2;++p){o=F.a8t[p]
if(c7)d2=d?A.be:A.ex
else d2=A.cu
d3.P(new B.m(o,-17),3.2,c8.$1(d2))}d2=d3.c
J.bs(d2.save())
d2.translate(14,0)
d3.jB(0,c7?-0.6+Math.sin(d5*5)*0.6:0.3)
d3.ag(A.J,D.ab3,c9.$2(A.bQ,4))
d2.restore()
d3.ag(D.eJw,D.eJR,c9.$2(A.bQ,4))
d3.aF(D.fxt,c8.$1(c7?A.be.j(0.7):A.aM))
return!0
case"toaster":a0=c7?Math.min(1,d4.ax/3):0
for(d2=-4-a0*14,p=0;p<2;++p){t=d0.$5(D.aG_[p]+1,d2,10,14,2)
q=B.ap(A.bO,A.df,a0)
q.toString
d3.aq(t,c8.$1(q))}d3.aq(d0.$5(-24,-6,48,26,8),d1.$3(D.fwW,A.bP,A.bl))
for(p=0;p<2;++p){o=D.aG_[p]
d2=d0.$5(o,-5,12,5,2)
d3.aq(d2,c8.$1(c7?A.fR:A.ay))
if(c7){d2=d0.$5(o,-5,12,5,2)
t=c8.$1(A.cY.j(0.5))
t.y=O.p4
d3.aq(d2,t)}}d3.ag(D.eGV,D.eHf,c9.$2(A.ay,3))
return!0
case"ledstrip":d3.aq(d0.$5(-34,-4,68,10,4),c8.$1(A.cu))
for(d2=d5*90,v=0;v<9;++v){a1=A.h.F(d2+v*40,360)
l=c7?new Ax.pN(1,a1,0.8,1).jq():A.cU
if(c7){t=c8.$1(l.j(0.45))
t.y=O.p4
d3.P(new B.m(-30+v*7.5,1),7,t)}d3.P(new B.m(-30+v*7.5,1),2.6,c8.$1(l))}d3.aq(d0.$5(-40,-2,6,6,1),c8.$1(A.d1))
return!0
case"pump":d3.aq(d0.$5(-16,-2,32,22,6),d1.$3(D.fwM,A.cJ,A.Hb))
d3.P(D.eK0,8,c8.$1(A.tu))
d2=d3.c
J.bs(d2.save())
d2.translate(-2,9)
d3.jB(0,d4.y)
for(v=0;v<3;++v){t=v*2.09
d3.ag(A.J,new B.m(Math.cos(t)*7,Math.sin(t)*7),c9.$2(A.fE,2.4))}d2.restore()
d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(16,6))
d2.E(new B.aq(26,6))
d2.E(new B.aq(26,-20))
d2.E(new B.aq(10,-20))
d3.ae(d2,c9.$2(A.bQ,4))
if(c7){for(d2=d5*0.9,v=0;v<5;++v)d3.P(new B.m(26,6-A.h.F(d2+v*0.2,1)*26),2.2,c8.$1(A.hq))
d3.P(D.eIb,3.2,c8.$1(A.hq.j(0.7)))}return!0
case"hairdryer":d2=d3.c
J.bs(d2.save())
d3.jB(0,-0.15)
d3.aq(d0.$5(-26,-14,40,22,10),d1.$3(D.fwY,A.i0,A.v3))
d3.aq(d0.$5(14,-10,12,14,3),c8.$1(A.cu))
d3.aq(d0.$5(-10,6,12,22,4),c8.$1(A.cU))
d2.restore()
if(c7){for(d2=d5*3,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
t=u*18
q=-10+v*5
d3.ag(new B.m(24+t,q),new B.m(32+t,q),c9.$2(A.c.j(1-u),1.8))}d2=c8.$1(A.cY.j(0.4))
d2.y=O.p4
d3.P(D.eGM,8,d2)}return!0
case"headphones":d3.cQ(B.c1(A.dQ,44,44),3.141592653589793,3.141592653589793,!1,c9.$2(A.bw,4))
for(d2=d5*12,p=0;p<2;++p){o=F.UC[p]
t=o-7
d3.aq(d0.$5(t,0,14,20,6),d1.$3(new B.a5(t,0,t+14,20),A.bj,A.ne))
if(c7)for(t=o<0,v=1;v<=2;++v){q=B.c0(new B.m(o,10),10+v*5+A.h.F(d2,5))
h=t?2.2:-0.9
d3.cQ(q,h,1.6,!1,c9.$2(A.eQ.j(0.9-v*0.3),1.6))}}if(c7)d6.$5(d3,"\u266a",new B.m(-4,-8-A.h.F(d5*14,8)),A.kF,12)
return!0
case"smartwatch":d3.aq(d0.$5(-8,-30,16,14,3),c8.$1(A.cu))
d3.aq(d0.$5(-8,14,16,14,3),c8.$1(A.cu))
d3.aq(d0.$5(-14,-17,28,32,8),d1.$3(D.fwA,A.d1,A.cU))
d3.aq(d0.$5(-11,-14,22,26,6),c8.$1(A.dX))
if(c7){a2=new B.W(Date.now(),0,!1)
d6.$5(d3,A.a.b0(A.n.v(B.d_(a2)),2,"0")+":"+A.a.b0(A.n.v(B.fA(a2)),2,"0"),D.eG9,A.bf,9.5)
j=(Math.sin(d5*9)+1)/2
d2=B.ap(A.GS,A.hM,j)
d2.toString
d6.$5(d3,"\u2665",new B.m(-8,1),d2,8+j*2)
d6.$5(d3,""+(70+A.n.F(A.h.bb(d5*2),6)),A.dQ,A.c,7)}return!0
case"tablet":d3.aq(d0.$5(-30,-22,60,44,6),c8.$1(M.nl))
d3.aq(d0.$5(-30,-22,60,44,6),c9.$2(A.bQ,1.6))
a3=d0.$5(-27,-19,54,38,3)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(a3),$.n1(),!0)
d2.translate(-27,-19)
K.MX(d3,D.fE2,d5,!1,c6,c6)
d2.restore()}else d3.aq(a3,c8.$1(D.x3))
return!0
case"buck":a4=d0.$5(-26,-22,52,42,5)
d3.aq(a4,d1.$3(new B.a5(a4.a,a4.b,a4.c,a4.d),A.dW,A.di))
d3.aq(a4,c9.$2(A.aS,1.2))
d3.P(D.aPY,9,c8.$1(A.ay))
d3.P(D.aPY,6,c9.$2(A.df,2))
d3.aq(d0.$5(4,-2,14,10,2),c8.$1(A.ay))
d3.aq(d0.$5(-22,-19,44,12,2),c8.$1(A.dX))
d2=A.h.a2(d4.db,1)
t=A.h.a2(c7?d4.dx:d4.e,1)
q=c7?A.bf:A.ao
d6.$5(d3,d2+"\u2192"+t+"V",D.eIm,q,8.2)
d3.P(D.eGD,2.4,c8.$1(c7?A.bk:A.aM))
d6.$5(d3,"IN",D.eJS,A.ab,6)
d6.$5(d3,"OUT",D.eI1,A.ab,6)
return!0
case"regulator":a5=c7?A.h.D(d4.cy*Math.abs(d4.fr)/2.5,0,1):0
d2=d0.$5(-14,-26,28,22,3)
t=B.ap(A.bQ,A.aC,a5)
t.toString
d3.aq(d2,c8.$1(t))
d3.P(H.ab1,3,c8.$1(A.aM))
d3.aq(d0.$5(-12,-4,24,18,3),d1.$3(D.fww,A.cU,A.iq))
d6.$5(d3,"7805",D.abd,A.ab,8)
for(p=0;p<3;++p){d2=D.dDC[p]-1
d3.aF(new B.a5(d2,14,d2+2,22),c8.$1(A.dY))}if(a5>0.2)for(d2=d5*0.9,v=0;v<3;++v){u=A.h.F(d2+v*0.33,1)
d3.P(new B.m(-6+v*6,-28-u*12),2+u*2,c8.$1(A.c.j(0.5*(1-u))))}d6.$5(d3,"5V",D.eKq,A.br,9)
return!0
case"diode":d3.ag(D.aQ2,D.aPJ,c9.$2(A.dY,2.4))
d3.aq(d0.$5(-14,-7,28,14,6),c8.$1(A.as.j(0.85)))
d3.aF(D.fwd,c8.$1(A.br))
if(c7){d2=d0.$5(-14,-7,28,14,6)
t=c8.$1(A.eL.j(0.4))
t.y=A.lf
d3.aq(d2,t)}d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(-8,-4))
d2.E(new B.aq(-8,4))
d2.E(new B.aq(-1,0))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.bc))
d6.$5(d3,"one way",D.eJH,A.aE,8)
return!0
case"ldr":d3.ag(D.aQ2,D.abd,c9.$2(A.dY,2.4))
d3.ag(D.aPP,D.aPJ,c9.$2(A.dY,2.4))
d3.P(A.J,12,c8.$1(A.df))
d3.P(A.J,12,c9.$2(A.tA,1.6))
d2=$.U()
t=B.a([],x.v)
a6=new B.aK(d2.r,A.ak,c6,c6,t)
a6.E(new B.b0(-8,-6))
for(v=0;v<5;++v){d2=(v&1)===0?8:-8
d2=new B.aq(d2,-6+v*3)
t.push(d2)
q=a6.f
if(q!=null)d2.aj(q)
a6.ac()}d3.ae(a6,c9.$2(A.bO,1.4))
d2=B.ap(A.bw,A.eL,d4.f)
d2.toString
d6.$5(d3,"\u2600",new B.m(-6,-26),d2,14)
d6.$5(d3,""+A.h.S(20+980*(1-d4.f))+"\u03a9",D.eJx,A.ab,8.5)
return!0
case"lgtv":case"sonytv":case"appletv":case"bangtv":switch(d2){case"lgtv":t=A.eF
break
case"sonytv":t=A.tk
break
case"appletv":t=A.dY
break
default:t=F.Cz
break}a7=d2==="lgtv"||d2==="appletv"
d3.aq(d0.$5(-36,-24,72,46,6),c8.$1(t))
t=a7?-35:-33
q=a7?-23:-21
h=a7?70:66
a3=d0.$5(t,q,h,a7?40:38,3)
t=a3.a
q=a3.b
if(c7){h=d3.c
J.bs(h.save())
h.clipRRect(B.nq(a3),$.n1(),!0)
h.translate(t,q)
K.hc0(d3,new B.aw(a3.c-t,a3.d-q),d4.at,d5,d4.ax,-1,c6,c6)
h.restore()
d3.P(D.eHi,1.6,c8.$1(A.bf))}else{d3.aq(a3,c8.$1(D.x3))
h=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
h.E(new B.b0(t,q))
h.E(new B.aq(t+24,q))
h.E(new B.aq(t,q+22))
h.E(new B.bA())
d3.ae(h,c8.$1(A.c.j(0.05)))}if(d2==="appletv"){d2=d3.c
J.bs(d2.save())
d2.translate(0,19.6)
d3.bU(0,3.7)
d2.translate(-0.5,-0.55)
d3.ae(K.hVk(),c8.$1(A.cy))
d2.restore()}else{switch(d2){case"lgtv":d2=F.aVm
break
case"sonytv":d2=F.aVa
break
default:d2=F.aVc
break}a8=B.h2(c6,A.cK,c6,c6,c6,B.cX(c6,c6,c6,c6,c6,c6,c6,c6,c6,B.l(c6,c6,d2.b,c6,c6,c6,c6,c6,c6,c6,c6,3.6,c6,c6,A.C,c6,1,!0,c6,0.25,c6,c6,c6,c6,c6,c6),d2.a),A.a8,A.cb,c6,A.e8,A.cc)
a8.eO()
d2=a8.b
t=d2.c
d2=d2.a.c
a8.a6(d3,new B.m(-t/2,19.6-d2.gb5(d2)/2))}return!0
case"iphonefold":case"galaxy":case"zfold":case"pixel":case"xiaomi":case"huawei":case"oppo":case"honor":case"vivo":a9=D.mQ.h(0,d2)
b0=a9.b===D.Bz
b1=b0?44:30
b2=b0?48:54
t=-b1/2
q=-b2/2
h=b0?5:6.5
w=d0.$5(t,q-2,b1,b2,h)
h=w.a
b3=w.b
b4=w.c
b5=w.d
b6=a9.c
b7=B.ap(b6,A.c,0.35)
b7.toString
d3.aq(w,d1.$3(new B.a5(h,b3,b4,b5),b7,b6))
a3=d0.$5(t+2,q,b1-4,b2-4,3.5)
if(c7){t=d3.c
J.bs(t.save())
t.clipRRect(B.nq(a3),$.n1(),!0)
q=a3.a
h=a3.b
t.translate(q,h)
K.MX(d3,new B.aw(a3.c-q,a3.d-h),d5,!1,c6,c6)
t.restore()}else d3.aq(a3,c8.$1(D.x3))
if(b0){t=a3.b
q=a3.d
d3.ag(new B.m(0,t),new B.m(0,q),c9.$2(A.v.j(c7?0.45:0.7),0.9))}if(d2==="iphonefold"||d2==="huawei")d3.aq(d0.$5(-4,a3.b+1.2,8,2.6,1.3),c8.$1(A.v))
else{d2=b0?b1/2-7:0
d3.P(new B.m(d2,a3.b+3),1.3,c8.$1(A.v))}return!0
case"ereader":d3.aq(d0.$5(-17,-28,34,52,4),c8.$1(A.cU))
d3.aq(d0.$5(-14.5,-25.5,29,45,2),c8.$1(A.bP))
if(c7){d6.$5(d3,"NGMY",D.eKx,A.ay,9)
for(v=0;v<9;++v){d2=-9+v*3.6
t=A.n.F(v,4)===3?14:22
d3.aF(new B.a5(-11,d2,-11+t,d2+1.4),c8.$1(A.bl))}d3.P(A.ab_,1.6,c8.$1(A.ay))}return!0
case"laptop":d3.aq(d0.$5(-30,-28,60,42,4),d1.$3(D.fx7,A.cG,A.bl))
b8=d0.$5(-27,-25,54,34,2)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(b8),$.n1(),!0)
t=b8.a
q=b8.b
d2.translate(t,q)
K.MX(d3,new B.aw(b8.c-t,b8.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(b8,c8.$1(D.x3))
d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(-38,16))
d2.E(new B.aq(38,16))
d2.E(new B.aq(34,21))
d2.E(new B.aq(-34,21))
d2.E(new B.bA())
d3.ae(d2,c8.$1(D.alk))
d3.aq(d0.$5(-7,16,14,2,1),c8.$1(A.bl))
return!0
case"imac":d3.aq(d0.$5(-32,-28,64,46,5),d1.$3(D.fxb,A.cm,A.cG))
b9=d0.$5(-29,-25,58,33,2)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(b9),$.n1(),!0)
t=b9.a
q=b9.b
d2.translate(t,q)
K.MX(d3,new B.aw(b9.c-t,b9.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(b9,c8.$1(D.x3))
d3.P(D.eFM,2,c8.$1(A.bQ))
d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,18))
d2.E(new B.aq(6,18))
d2.E(new B.aq(10,26))
d2.E(new B.aq(-10,26))
d2.E(new B.bA())
d3.ae(d2,c8.$1(D.alk))
return!0
case"monitor":d3.aq(d0.$5(-34,-28,68,40,3),c8.$1(A.eF))
c0=d0.$5(-32,-26,64,36,2)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(c0),$.n1(),!0)
t=c0.a
q=c0.b
d2.translate(t,q)
K.MX(d3,new B.aw(c0.c-t,c0.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(c0,c8.$1(D.x3))
d3.aF(D.fxi,c8.$1(A.bl))
d3.aq(d0.$5(-14,22,28,3.5,1.5),c8.$1(A.d1))
return!0
case"projector":if(c7){d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(14,4))
d2.E(new B.aq(-32,-42))
d2.E(new B.aq(34,-42))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.eL.j(0.16)))
c1=d0.$5(-32,-46,66,26,2)
d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(c1),$.n1(),!0)
t=c1.a
q=c1.b
d2.translate(t,q)
K.MX(d3,new B.aw(c1.c-t,c1.d-q),d5,!1,c6,c6)
d2.restore()}d3.aq(d0.$5(-26,-4,52,24,6),d1.$3(D.fwZ,A.hZ,A.d1))
d3.P(D.aPu,7,c8.$1(A.ay))
d3.P(D.aPu,4,c8.$1(c7?A.eL:A.cu))
for(v=0;v<4;++v){d2=-20+v*4
d3.ag(new B.m(d2,2),new B.m(d2,14),c9.$2(A.dI,1))}return!0
case"carscreen":d3.aq(d0.$5(-34,-10,68,32,12),c8.$1(A.ay))
c2=d0.$5(-30,-20,60,28,8)
d3.aq(c2,c8.$1(M.nl))
d3.aq(c2,c9.$2(A.bw,1.2))
if(c7){c3=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
c3.E(new B.b0(-26,4))
c3.E(new B.co(-10,-14+Math.sin(d5)*3,6,-6))
c3.E(new B.aq(22,-16))
d3.ae(c3,c9.$2(A.aH,2.2))
d2=A.h.F(d5*6,48)
d3.P(new B.m(-26+d2,4-d2*0.1),2.4,c8.$1(A.bf))
d6.$5(d3,""+(88+A.n.F(A.h.bb(d5*2),5)),H.aPO,A.c,10)
d6.$5(d3,"km/h",D.eI9,A.aE,5)}return!0
case"vision":c4=d0.$5(-32,-14,64,28,13)
d3.aq(c4,d1.$3(new B.a5(c4.a,c4.b,c4.c,c4.d),A.d1,A.cU))
c5=d0.$5(-29,-11,58,22,10)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(c5),$.n1(),!0)
t=c5.a
q=c5.b
d2.translate(t,q)
K.MX(d3,new B.aw(c5.c-t,c5.d-q),d5,!1,c6,c6)
d2.restore()
d2=c8.$1(A.bj.j(0.2))
d2.y=A.nq
d3.P(A.J,26,d2)}else d3.aq(c5,c8.$1(A.a_))
d3.ag(D.eK7,D.eKc,c9.$2(A.bl,4))
d3.ag(D.eHk,D.eHA,c9.$2(A.bl,4))
return!0}return!1},
hbL:function hbL(){},
hbN:function hbN(){},
hbO:function hbO(){},
hbM:function hbM(){},
hBY(d,e,f,g){return new C.alS(d,g,f,e)},
H4(d,e,f){return new C.bgs(d,e,f)},
alS:function alS(d,e,f,g){var _=this
_.c=d
_.d=e
_.w=f
_.a=g},
alT:function alT(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.e=_.d=null
_.f=!1
_.r=null
_.w=d
_.Q=_.z=_.y=_.x=null
_.as=e
_.at=f
_.ax=0
_.ch=_.ay=null
_.CW=g
_.cx=h
_.cy=!1
_.db=null
_.hk$=i
_.mo$=j
_.fp$=k
_.hl$=l
_.by$=m
_.ab$=n
_.c=_.a=null},
bO3:function bO3(d,e){this.a=d
this.b=e},
bO4:function bO4(d){this.a=d},
bO2:function bO2(d){this.a=d},
bO5:function bO5(){},
bO6:function bO6(d){this.a=d},
bO7:function bO7(d,e,f){this.a=d
this.b=e
this.c=f},
bO1:function bO1(d,e){this.a=d
this.b=e},
bNZ:function bNZ(d,e){this.a=d
this.b=e},
bO_:function bO_(d,e,f){this.a=d
this.b=e
this.c=f},
bNT:function bNT(d,e){this.a=d
this.b=e},
bNU:function bNU(){},
bO0:function bO0(d,e,f){this.a=d
this.b=e
this.c=f},
bNY:function bNY(d,e){this.a=d
this.b=e},
bNV:function bNV(d,e){this.a=d
this.b=e},
bNW:function bNW(d,e){this.a=d
this.b=e},
bNX:function bNX(d){this.a=d},
bOn:function bOn(d){this.a=d},
bOo:function bOo(){},
bNt:function bNt(){},
bOp:function bOp(d,e){this.a=d
this.b=e},
bOm:function bOm(d,e){this.a=d
this.b=e},
bOh:function bOh(d){this.a=d},
bOe:function bOe(d,e,f){this.a=d
this.b=e
this.c=f},
bOf:function bOf(d,e){this.a=d
this.b=e},
bOi:function bOi(d){this.a=d},
bOc:function bOc(d,e){this.a=d
this.b=e},
bOd:function bOd(d,e){this.a=d
this.b=e},
bOg:function bOg(d){this.a=d},
bOj:function bOj(d){this.a=d},
bO9:function bO9(d,e){this.a=d
this.b=e},
bOa:function bOa(d,e){this.a=d
this.b=e},
bOb:function bOb(d,e){this.a=d
this.b=e},
bOk:function bOk(d){this.a=d},
bO8:function bO8(d){this.a=d},
bOl:function bOl(d){this.a=d},
bNu:function bNu(d,e){this.a=d
this.b=e},
bNQ:function bNQ(d,e){this.a=d
this.b=e},
bNS:function bNS(d,e){this.a=d
this.b=e},
bNR:function bNR(d,e){this.a=d
this.b=e},
bNP:function bNP(){},
bNB:function bNB(d){this.a=d},
bNA:function bNA(d){this.a=d},
bNC:function bNC(d,e){this.a=d
this.b=e},
bND:function bND(d){this.a=d},
bNz:function bNz(d){this.a=d},
bNH:function bNH(d,e,f){this.a=d
this.b=e
this.c=f},
bNy:function bNy(d,e){this.a=d
this.b=e},
bNI:function bNI(d,e){this.a=d
this.b=e},
bNJ:function bNJ(d,e){this.a=d
this.b=e},
bNK:function bNK(d,e){this.a=d
this.b=e},
bNL:function bNL(d,e,f){this.a=d
this.b=e
this.c=f},
bNx:function bNx(d,e){this.a=d
this.b=e},
bNM:function bNM(d,e,f){this.a=d
this.b=e
this.c=f},
bNw:function bNw(d,e){this.a=d
this.b=e},
bNN:function bNN(d,e,f){this.a=d
this.b=e
this.c=f},
bNv:function bNv(d,e){this.a=d
this.b=e},
bNO:function bNO(d){this.a=d},
bNE:function bNE(d){this.a=d},
bNF:function bNF(d){this.a=d},
bNG:function bNG(d){this.a=d},
bgs:function bgs(d,e,f){this.a=d
this.b=e
this.c=f},
fG7:function fG7(){},
fG8:function fG8(){},
fG9:function fG9(){},
fFV:function fFV(){},
fGa:function fGa(){},
fFU:function fFU(){},
fGb:function fGb(){},
fFZ:function fFZ(){},
fFT:function fFT(){},
fG_:function fG_(){},
fFS:function fFS(){},
fG0:function fG0(){},
fFR:function fFR(){},
fG1:function fG1(){},
fFP:function fFP(){},
fFQ:function fFQ(){},
fG2:function fG2(){},
fFN:function fFN(){},
fFO:function fFO(){},
fG3:function fG3(){},
fFM:function fFM(){},
Xn:function Xn(d){this.a=d},
aHy:function aHy(d,e,f){var _=this
_.d=d
_.e=e
_.f=0
_.r=f
_.z=_.y=_.x=_.w=0
_.Q=""
_.as=!1
_.c=_.a=null},
e9b:function e9b(d,e){this.a=d
this.b=e},
e9k:function e9k(d){this.a=d},
e9l:function e9l(){},
e9m:function e9m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e9n:function e9n(){},
e9a:function e9a(d){this.a=d},
e99:function e99(d,e,f){this.a=d
this.b=e
this.c=f},
e98:function e98(d,e){this.a=d
this.b=e},
e96:function e96(d){this.a=d},
e97:function e97(){},
e9j:function e9j(d){this.a=d},
e9i:function e9i(d){this.a=d},
e9g:function e9g(d,e){this.a=d
this.b=e},
e9e:function e9e(d){this.a=d},
e9f:function e9f(){},
e9h:function e9h(d,e,f){this.a=d
this.b=e
this.c=f},
e9c:function e9c(d,e){this.a=d
this.b=e},
e9d:function e9d(){},
e9p:function e9p(d){this.a=d},
e9q:function e9q(d,e){this.a=d
this.b=e},
e9o:function e9o(){},
e9r:function e9r(d,e){this.a=d
this.b=e},
e9s:function e9s(d){this.a=d},
e9t:function e9t(d){this.a=d},
aBm:function aBm(d,e){this.c=d
this.a=e},
bew:function bew(d,e){var _=this
_.d=$
_.by$=d
_.ab$=e
_.c=_.a=null},
cQQ:function cQQ(d){this.a=d},
bev:function bev(d,e){this.b=d
this.a=e},
cQP:function cQP(d){this.a=d},
aBH:function aBH(){},
aBI:function aBI(){},
aOh:function aOh(){},
bDw:function bDw(){},
iMB(b9,c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=c0.fx>0&&!c0.x,b8=c0.b
switch(b8){case"voltmeter":case"ammeter":w=b8==="voltmeter"
v=B.c0(A.wd,23)
$.U()
b8=B.M()
b8.r=A.ay.gp(0)
b9.P(A.wd,25,b8)
b8=B.M()
b8.san(D.eTp.aB(0,v))
b9.P(A.wd,23,b8)
for(u=0;u<=10;++u){t=2.5132741228718345+u*3.141592653589793*1.4/10
b8=Math.cos(t)
s=Math.sin(t)
r=Math.cos(t)
q=Math.sin(t)
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.r=A.br.gp(0)
p.c=A.n.F(u,5)===0?1.8:1
b9.ag(new B.m(b8*17,s*17-2),new B.m(r*21,q*21-2),p)}o=w?Math.abs(c0.dy):Math.abs(c0.fr)
t=2.5132741228718345+A.h.D(o/(w?15:1),0,1)*3.141592653589793*1.4
b8=Math.cos(t)
s=Math.sin(t)
r=B.M()
r.r=A.bF.gp(0)
r.c=2
r.d=A.bH
b9.ag(A.wd,new B.m(b8*18,s*18-2),r)
r=B.M()
r.r=A.br.gp(0)
b9.P(A.wd,3,r)
c2.$5(b9,w?"V":"A",D.eKf,A.br,12)
c2.$5(b9,w?A.h.a2(o,1)+" V":""+A.h.S(o*1000)+" mA",D.eJB,A.ay,9.5)
return!0
case"fan":b8=B.bx(D.fws,A.hv)
$.U()
s=B.M()
s.r=A.bw.gp(0)
b9.aq(b8,s)
s=B.M()
s.r=A.ao.gp(0)
b9.aF(D.fxj,s)
s=B.M()
s.r=A.a_.j(0.6).gp(0)
b9.P(H.we,22,s)
for(b8=b9.c,u=0;u<4;++u){J.bs(b8.save())
b8.translate(0,-6)
b8.rotate((c0.y+u*3.141592653589793/2)*180/3.141592653589793,0,0)
s=B.c1(A.aPm,18,10)
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=A.hq.j(b7&&c0.fx>0.5?0.55:0.95).gp(0)
b9.c5(s,r)
b8.restore()}b8=B.M()
b8.r=A.bt.gp(0)
b9.P(H.we,4,b8)
b8=B.M()
b8.b=A.ae
b8.c=2
b8.r=A.cG.gp(0)
b9.P(H.we,22,b8)
b8=B.M()
b8.b=A.ae
b8.c=0.8
b8.r=A.jY.gp(0)
b9.P(H.we,14,b8)
return!0
case"speaker":n=B.bx(D.aVM,A.qz)
$.U()
b8=B.M()
b8.san(D.awy.aB(0,new B.a5(n.a,n.b,n.c,n.d)))
b9.aq(n,b8)
m=b7?Math.sin(c1*40)*1.6:0
b8=B.M()
b8.san(D.eTM.aB(0,B.c0(A.cC,15)))
b9.P(A.cC,14+m,b8)
b8=B.M()
b8.r=A.d1.gp(0)
b9.P(A.cC,5,b8)
b8=B.M()
b8.r=A.bl.gp(0)
b9.P(H.ab0,5+m*0.4,b8)
if(b7)for(b8=c1*18,u=1;u<=3;++u){s=B.c0(D.eGU,6+u*6+A.h.F(b8,6))
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.b=A.ae
r.c=1.8
r.r=A.c9.j(0.9-u*0.2).gp(0)
b9.cQ(s,-0.8,1.6,!1,r)}return!0
case"clock":l=B.bx(D.fxa,A.qz)
$.U()
b8=B.M()
b8.san(D.cfa.aB(0,new B.a5(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
b8=B.bx(D.aVO,A.jM)
s=B.M()
s.r=A.iq.gp(0)
b9.aq(b8,s)
if(b7){k=new B.W(Date.now(),0,!1)
j=B.Gp(k)<500?":":" "
i=A.a.b0(A.n.v(B.d_(k)),2,"0")
h=A.a.b0(A.n.v(B.fA(k)),2,"0")
b8=B.M()
b8.r=A.bf.j(0.12).gp(0)
b9.aF(D.aVO,b8)
c2.$5(b9,i+j+h,D.eJW,A.bf,21)}b8=B.M()
b8.r=A.cG.gp(0)
b9.P(D.eJU,2.4,b8)
b8=B.M()
b8.r=A.cG.gp(0)
b9.P(D.eGZ,2.4,b8)
return!0
case"calculator":l=B.bx(D.fwR,A.iF)
$.U()
b8=B.M()
b8.san(D.awB.aB(0,new B.a5(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
b8=B.bx(D.fwK,A.hJ)
s=B.M()
s.r=(b7?A.a0D:D.bxK).gp(0)
b9.aq(b8,s)
if(b7)c2.$5(b9,"3.14159",D.eJA,A.a_i,10.5)
for(g=0;g<4;++g)for(b8=-6+g*8,s=b8+6,f=0;f<4;++f){r=-15+f*8
r=B.bx(new B.a5(r,b8,r+6,s),A.FE)
$.U()
q=new B.ar(A.V,A.S,A.X,A.Y,A.W)
q.r=(f===3?A.cj:A.bP).gp(0)
b9.aq(r,q)}return!0
case"phone":l=B.bx(D.fwF,A.iF)
$.U()
b8=B.M()
b8.r=M.nl.gp(0)
b9.aq(l,b8)
b8=B.M()
b8.b=A.ae
b8.c=1.9
b8.r=D.ank.gp(0)
b9.aq(l,b8)
e=B.bx(D.fwu,A.hv)
if(b7){b8=B.M()
b8.san(D.cgy.aB(0,new B.a5(e.a,e.b,e.c,e.d)))
b9.aq(e,b8)
b8=b9.c
J.bs(b8.save())
b8.clipRRect(B.nq(e),$.n1(),!0)
b8.translate(-12,-25)
K.MX(b9,D.fDF,c1,!1,b6,b6)
b8.restore()
d=A.h.F(c1*0.12,1)
b8=B.bx(D.fwr,A.hJ)
s=B.M()
s.r=A.bc.gp(0)
b9.aq(b8,s)
s=B.M()
s.r=A.bf.gp(0)
b9.aF(new B.a5(-10,14.5,-10+20*d,16.9),s)
c2.$5(b9,"\u26a1"+A.h.S(d*100)+"%",D.eII,A.c,6)}else{b8=B.M()
b8.r=D.x3.gp(0)
b9.aq(e,b8)}b8=B.bx(D.fxz,D.eTV)
s=B.M()
s.r=A.v.gp(0)
b9.aq(b8,s)
return!0
case"router":l=B.bx(D.fx9,A.pt)
$.U()
b8=B.M()
b8.san(D.cfs.aB(0,new B.a5(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
for(a0=0;a0<2;++a0){a1=F.UC[a0]
b8=a1<0?-4:4
s=new B.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.cu.gp(0)
s.c=4
s.d=A.bH
b9.ag(new B.m(a1,-4),new B.m(a1+b8,-28),s)}for(u=0;u<4;++u){if(b7)a2=A.n.F(A.h.bb(c1*(3+u*1.3)),2)===0||u===0
else a2=!1
b8=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b8.r=(a2?A.bk:A.aM).gp(0)
b9.P(new B.m(-15+u*10,11),2.6,b8)}if(b7)for(b8=c1*10,u=1;u<=3;++u){s=B.c0(H.we,8+u*6+A.h.F(b8,6))
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.b=A.ae
r.c=1.8
r.r=A.fP.j(0.9-u*0.2).gp(0)
b9.cQ(s,-2.3,1.5,!1,r)}return!0
case"siren":a3=b7?(Math.sin(c1*14)+1)/2:0
b8=B.bx(D.fwQ,A.hv)
s=$.U()
r=B.M()
r.r=A.cU.gp(0)
b9.aq(b8,r)
if(b7){b8=B.M()
b8.r=A.aC.j(0.5*a3).gp(0)
b8.y=A.DF
b9.P(A.wd,34,b8)}a4=new B.aK(s.r,A.ak,b6,b6,B.a([],x.v))
a4.E(new B.b0(-16,12))
a4.E(new B.aq(-16,-2))
a4.E(new B.co(0,-30,16,-2))
a4.E(new B.aq(16,12))
a4.E(new B.bA())
b8=B.M()
b8.r=B.ap(A.eK,D.bo4,a3).gp(0)
b9.ae(a4,b8)
b8=B.M()
b8.b=A.ae
b8.c=1.4
b8.r=A.bX.gp(0)
b9.ae(a4,b8)
if(b7){b8=b9.c
J.bs(b8.save())
b8.translate(0,-2)
b9.jB(0,c1*7)
s=B.M()
s.r=A.c.j(0.7).gp(0)
s.c=3
b9.ag(A.J,H.ab0,s)
b8.restore()}return!0
case"toycar":a5=b7?Math.sin(c1*30)*0.8:0
b8=b9.c
J.bs(b8.save())
b8.translate(0,a5)
s=$.U().r
r=x.v
l=new B.aK(s,A.ak,b6,b6,B.a([],r))
l.E(new B.b0(-28,8))
l.E(new B.aq(-28,-2))
l.E(new B.aq(-16,-4))
l.E(new B.aq(-10,-16))
l.E(new B.aq(10,-16))
l.E(new B.aq(18,-4))
l.E(new B.aq(28,-2))
l.E(new B.aq(28,8))
l.E(new B.bA())
q=B.M()
q.san(D.cdr.aB(0,D.fx1))
b9.ae(l,q)
q=new B.aK(s,A.ak,b6,b6,B.a([],r))
q.E(new B.b0(-8,-4))
q.E(new B.aq(-4,-13))
q.E(new B.aq(4,-13))
q.E(new B.aq(4,-4))
q.E(new B.bA())
p=B.M()
p.r=A.fE.gp(0)
b9.ae(q,p)
r=new B.aK(s,A.ak,b6,b6,B.a([],r))
r.E(new B.b0(8,-4))
r.E(new B.aq(8,-13))
r.E(new B.aq(11,-13))
r.E(new B.aq(15,-4))
r.E(new B.bA())
s=B.M()
s.r=A.fE.gp(0)
b9.ae(r,s)
for(a0=0;a0<2;++a0){a1=F.aG0[a0]
s=new B.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.ay.gp(0)
b9.P(new B.m(a1,10),7.5,s)
J.bs(b8.save())
b8.translate(a1,10)
b8.rotate(c0.y*1.4*180/3.141592653589793,0,0)
for(u=0;u<4;++u){s=u*3.141592653589793/2
r=Math.cos(s)
s=Math.sin(s)
q=new B.ar(A.V,A.S,A.X,A.Y,A.W)
q.r=A.bP.gp(0)
q.c=1.6
b9.ag(A.J,new B.m(r*5.5,s*5.5),q)}b8.restore()}b8.restore()
if(b7)for(b8=c1*40,u=0;u<3;++u){s=A.h.F(b8+u*8,14)
r=-4+u*5
q=new B.ar(A.V,A.S,A.X,A.Y,A.W)
q.r=A.aE.gp(0)
q.c=1.6
b9.ag(new B.m(-34-s,r),new B.m(-42-s,r),q)}return!0
case"kettle":b8=$.U().r
s=x.v
l=new B.aK(b8,A.ak,b6,b6,B.a([],s))
l.E(new B.b0(-18,20))
l.E(new B.aq(-14,-12))
l.E(new B.co(0,-20,14,-12))
l.E(new B.aq(18,20))
l.E(new B.bA())
r=B.M()
r.san(D.cez.aB(0,D.fwP))
b9.ae(l,r)
r=new B.aK(b8,A.ak,b6,b6,B.a([],s))
r.E(new B.b0(14,-10))
r.E(new B.aq(30,-22))
r.E(new B.aq(32,-18))
r.E(new B.aq(16,-4))
r.E(new B.bA())
q=B.M()
q.r=A.dY.gp(0)
b9.ae(r,q)
s=new B.aK(b8,A.ak,b6,b6,B.a([],s))
s.E(new B.b0(-14,-8))
s.E(new B.co(-34,-6,-18,12))
b8=B.M()
b8.b=A.ae
b8.c=5
b8.r=A.ay.gp(0)
b9.ae(s,b8)
b8=B.M()
if(b7){s=B.ap(A.cY,A.va,(Math.sin(c1*6)+1)/2)
s.toString}else s=A.cU
b8.r=s.gp(0)
b9.aF(D.fwO,b8)
if(b7){b8=B.M()
b8.r=A.cY.j(0.3).gp(0)
b8.y=A.nq
b9.P(A.aaY,24,b8)
for(b8=c1*0.9,u=0;u<4;++u){a6=A.h.F(b8+u*0.25,1)
s=Math.sin(a6*9+u)
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=A.c.j(0.6*(1-a6)).gp(0)
b9.P(new B.m(30+s*4,-26-a6*26),3+a6*5,r)}}b8=B.M()
b8.r=A.ay.gp(0)
b9.P(D.eFX,3,b8)
return!0
case"lamp":if(b7){u=A.h.D(0.4+0.12*(Math.abs(c0.dy)-3),0.4,1)
b8=new B.aK($.U().r,A.ak,b6,b6,B.a([],x.v))
b8.E(new B.b0(-10,-14))
b8.E(new B.aq(-30,24))
b8.E(new B.aq(10,24))
b8.E(new B.aq(8,-14))
b8.E(new B.bA())
s=B.M()
s.r=A.eL.j(0.28*u).gp(0)
b9.ae(b8,s)
s=B.M()
s.r=A.eL.j(0.5*u).gp(0)
s.y=Z.Q6
b9.P(D.eK1,24,s)}b8=B.bx(D.fxs,A.hv)
s=$.U()
r=B.M()
r.r=A.cU.gp(0)
b9.aq(b8,r)
r=B.M()
r.r=A.d1.gp(0)
r.c=3
r.d=A.bH
b9.ag(D.eGc,D.aPx,r)
r=B.M()
r.r=A.d1.gp(0)
r.c=3
r.d=A.bH
b9.ag(D.aPx,D.eK2,r)
a7=new B.aK(s.r,A.ak,b6,b6,B.a([],x.v))
a7.E(new B.b0(-14,-16))
a7.E(new B.aq(6,-26))
a7.E(new B.aq(10,-12))
a7.E(new B.aq(-10,-6))
a7.E(new B.bA())
s=B.M()
s.r=(b7?A.aQ:A.kj).gp(0)
b9.ae(a7,s)
b8=B.M()
b8.r=(b7?A.c:A.bl).gp(0)
b9.P(D.eK5,4,b8)
return!0
case"lights":b8=$.U().r
s=x.v
a8=new B.aK(b8,A.ak,b6,b6,B.a([],s))
a8.E(new B.b0(-34,-6))
a8.E(new B.co(0,22,34,-6))
r=B.M()
r.b=A.ae
r.c=2
r.r=A.i_.gp(0)
b9.ae(a8,r)
for(r=c1*2.4,u=0;u<5;++u){a9=(u+0.5)/5
q=-34+68*a9
p=-6+4*a9*(1-a9)*4*4.2/1*0.75+0
b0=b7&&A.h.F(r+u*0.7,1.8)<1.1
if(b0){b1=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b1.r=D.a7m[u].j(0.6).gp(0)
b1.y=A.Ii
b9.P(new B.m(q+0,p+6),12,b1)}b1=B.a([],s)
b2=new B.aK(b8,A.ak,b6,b6,b1)
b1.push(new B.b0(q-3,p))
b2.ac()
b3=new B.aq(q+3,p)
b1.push(b3)
b4=b2.f
if(b4!=null)b3.aj(b4)
b2.ac()
b3=p+11
b4=new B.aq(q+5,b3)
b1.push(b4)
b5=b2.f
if(b5!=null)b4.aj(b5)
b2.ac()
q=new B.co(q,p+17,q-5,b3)
b1.push(q)
p=b2.f
if(p!=null)q.aj(p)
b2.ac()
q=new B.bA()
b1.push(q)
p=b2.f
if(p!=null)q.aj(p)
b2.ac()
q=new B.ar(A.V,A.S,A.X,A.Y,A.W)
if(b0)p=D.a7m[u]
else{p=B.ap(D.a7m[u],A.v,0.65)
p.toString}q.r=p.gp(0)
b9.ae(b2,q)}return!0}return C.iMA(b9,c0,c1,c2)},
ha:function ha(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hwP(d){var w=D.mQ.h(0,d)
return(w==null?null:w.b)===D.Bx},
iNU(d,e,f){return B.a6(d,!1).c7(B.vM(null,!1,!0,!0,new C.hh_(e,f),A.f2,null,A.q2,new C.hh0(),x.H))},
KV:function KV(d,e){this.a=d
this.b=e},
mx:function mx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hh_:function hh_(d,e){this.a=d
this.b=e},
hh0:function hh0(){},
X6:function X6(d,e,f){this.c=d
this.d=e
this.a=f},
aHo:function aHo(d,e,f){var _=this
_.d=$
_.e=null
_.r=_.f=!1
_.w=-99
_.x=d
_.z=_.y=0
_.by$=e
_.ab$=f
_.c=_.a=null},
e57:function e57(d,e){this.a=d
this.b=e},
e58:function e58(d,e,f){this.a=d
this.b=e
this.c=f},
e5i:function e5i(d,e,f){this.a=d
this.b=e
this.c=f},
e56:function e56(d,e){this.a=d
this.b=e},
e55:function e55(d,e){this.a=d
this.b=e},
e5j:function e5j(d,e){this.a=d
this.b=e},
e5k:function e5k(d){this.a=d},
e5_:function e5_(d,e){this.a=d
this.b=e},
e4Z:function e4Z(d,e){this.a=d
this.b=e},
e4Y:function e4Y(d){this.a=d},
e5g:function e5g(){},
e5c:function e5c(d){this.a=d},
e5d:function e5d(d){this.a=d},
e5e:function e5e(d){this.a=d},
e5f:function e5f(d){this.a=d},
e5l:function e5l(d){this.a=d},
e5b:function e5b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e59:function e59(){},
e5a:function e5a(d){this.a=d},
e5h:function e5h(d,e){this.a=d
this.b=e},
e54:function e54(d,e){this.a=d
this.b=e},
e52:function e52(d){this.a=d},
e53:function e53(d){this.a=d},
e4X:function e4X(d){this.a=d},
e51:function e51(d,e,f){this.a=d
this.b=e
this.c=f},
e50:function e50(d){this.a=d},
bBx:function bBx(d,e,f){this.b=d
this.c=e
this.a=f},
ahy:function ahy(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
aQ5:function aQ5(){},
a3x(d,e,f,g,h,i){return new C.bAj(d,e,f,g,h,i)},
bAj:function bAj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fGC:function fGC(){},
fGD:function fGD(){},
fGE:function fGE(){},
fGF:function fGF(){},
fGG:function fGG(){},
fGH:function fGH(){},
fGI:function fGI(){},
fGJ:function fGJ(){},
ab6:function ab6(d){this.a=d},
crO:function crO(d){this.a=d},
crP:function crP(){},
crN:function crN(d,e){this.a=d
this.b=e},
crM:function crM(d){this.a=d},
YO:function YO(d){this.a=d},
aJ7:function aJ7(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.r=_.f=0
_.w=""
_.x=-1
_.hk$=f
_.mo$=g
_.fp$=h
_.hl$=i
_.by$=j
_.ab$=k
_.c=_.a=null},
f69:function f69(d){this.a=d},
f65:function f65(d){this.a=d},
f64:function f64(d,e){this.a=d
this.b=e},
f67:function f67(d,e){this.a=d
this.b=e},
f66:function f66(d,e){this.a=d
this.b=e},
f68:function f68(d){this.a=d},
bBK:function bBK(d,e,f){this.b=d
this.c=e
this.a=f},
Xv:function Xv(d){this.a=d},
bpx:function bpx(d,e,f,g,h,i){var _=this
_.d=25
_.e=1500
_.f=!1
_.r=0
_.hk$=d
_.mo$=e
_.fp$=f
_.hl$=g
_.by$=h
_.ab$=i
_.c=_.a=null},
ecU:function ecU(){},
ecV:function ecV(){},
ecP:function ecP(d,e){this.a=d
this.b=e},
ecR:function ecR(d,e){this.a=d
this.b=e},
ecS:function ecS(d){this.a=d},
ecQ:function ecQ(d){this.a=d},
ecT:function ecT(d){this.a=d},
bwm:function bwm(d,e,f){this.b=d
this.c=e
this.a=f},
WF:function WF(d){this.a=d},
bp5:function bp5(d,e,f,g,h,i){var _=this
_.d="Calm"
_.e=!1
_.f=0
_.r=-1
_.w=0
_.hk$=d
_.mo$=e
_.fp$=f
_.hl$=g
_.by$=h
_.ab$=i
_.c=_.a=null},
dXr:function dXr(){},
dXs:function dXs(){},
dXm:function dXm(){},
dXp:function dXp(d,e){this.a=d
this.b=e},
dXo:function dXo(d,e){this.a=d
this.b=e},
dXq:function dXq(d){this.a=d},
dXn:function dXn(d){this.a=d},
aMG:function aMG(d,e,f){this.a=d
this.b=e
this.c=f},
Xm:function Xm(d){this.a=d},
bpo:function bpo(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=6
_.w=!1
_.x=g
_.c=_.a=null},
e8G:function e8G(d,e){this.a=d
this.b=e},
e8H:function e8H(d){this.a=d},
e8F:function e8F(d,e){this.a=d
this.b=e},
e8I:function e8I(d){this.a=d},
e8E:function e8E(d,e){this.a=d
this.b=e},
e8J:function e8J(d){this.a=d},
e8D:function e8D(d,e){this.a=d
this.b=e},
e8K:function e8K(d,e){this.a=d
this.b=e},
e8C:function e8C(d,e){this.a=d
this.b=e},
e8L:function e8L(d){this.a=d},
e8B:function e8B(d,e){this.a=d
this.b=e},
e8M:function e8M(d){this.a=d},
e8A:function e8A(d){this.a=d},
e8N:function e8N(d){this.a=d},
e8z:function e8z(d){this.a=d},
e8O:function e8O(d){this.a=d},
e8P:function e8P(d){this.a=d},
e8y:function e8y(d){this.a=d},
brs:function brs(d,e,f){this.b=d
this.c=e
this.a=f},
Y9:function Y9(d){this.a=d},
aIn:function aIn(d,e){var _=this
_.d=6
_.e=$
_.f=d
_.r=e
_.w=0
_.x=!1
_.c=_.a=null},
eAT:function eAT(d,e){this.a=d
this.b=e},
eAU:function eAU(d,e,f){this.a=d
this.b=e
this.c=f},
eAS:function eAS(d,e,f){this.a=d
this.b=e
this.c=f},
eAV:function eAV(d){this.a=d},
eAR:function eAR(d){this.a=d},
eAZ:function eAZ(d){this.a=d},
eAY:function eAY(d,e){this.a=d
this.b=e},
eAX:function eAX(d,e){this.a=d
this.b=e},
eB_:function eB_(d,e){this.a=d
this.b=e},
eAW:function eAW(d,e){this.a=d
this.b=e},
eB0:function eB0(d){this.a=d},
Yl:function Yl(d){this.a=d},
aIL:function aIL(d){var _=this
_.d=d
_.e=0
_.f=-1
_.w=_.r=!1
_.x=0
_.y="Press Start"
_.c=_.a=null},
eO0:function eO0(d){this.a=d},
eO1:function eO1(d){this.a=d},
eNZ:function eNZ(d,e){this.a=d
this.b=e},
eO_:function eO_(d){this.a=d},
eNY:function eNY(d){this.a=d},
eO2:function eO2(d){this.a=d},
eO3:function eO3(d){this.a=d},
eO4:function eO4(d){this.a=d},
eO5:function eO5(d,e){this.a=d
this.b=e},
YF:function YF(d){this.a=d},
bqG:function bqG(d){var _=this
_.d=d
_.e=10
_.f=2
_.r=!1
_.c=_.a=null},
f1v:function f1v(){},
f1E:function f1E(){},
f1A:function f1A(d){this.a=d},
f1z:function f1z(){},
f1B:function f1B(d,e){this.a=d
this.b=e},
f1y:function f1y(d,e){this.a=d
this.b=e},
f1C:function f1C(d){this.a=d},
f1x:function f1x(d,e){this.a=d
this.b=e},
f1D:function f1D(d){this.a=d},
f1w:function f1w(d){this.a=d},
Y8:function Y8(d){this.a=d},
bq9:function bq9(d,e,f,g,h,i,j,k){var _=this
_.d="dice"
_.e=2
_.f=d
_.r=0
_.w=!0
_.y=_.x=0
_.z=1
_.Q=100
_.as=0
_.at=e
_.hk$=f
_.mo$=g
_.fp$=h
_.hl$=i
_.by$=j
_.ab$=k
_.c=_.a=null},
ezy:function ezy(){},
ezz:function ezz(){},
ezr:function ezr(d){this.a=d},
ezq:function ezq(d){this.a=d},
ezs:function ezs(d){this.a=d},
ezp:function ezp(d){this.a=d},
ezt:function ezt(d){this.a=d},
ezo:function ezo(d){this.a=d},
ezu:function ezu(d,e){this.a=d
this.b=e},
ezn:function ezn(d,e){this.a=d
this.b=e},
ezv:function ezv(d){this.a=d},
ezm:function ezm(d,e){this.a=d
this.b=e},
ezw:function ezw(d){this.a=d},
ezl:function ezl(d,e){this.a=d
this.b=e},
ezx:function ezx(d){this.a=d},
ezk:function ezk(d,e){this.a=d
this.b=e},
biS:function biS(d,e,f){this.c=d
this.d=e
this.a=f},
aPS:function aPS(){},
bDs:function bDs(){},
aQc:function aQc(){},
bDy:function bDy(){},
aQD:function aQD(){},
bDI:function bDI(){},
aR5:function aR5(){},
bDS:function bDS(){},
Kq(d,e,f,g){var w,v,u,t,s,r,q,p=$.avJ
if(p==="music"||p==="space"){for(p=e.length,w=0;w<e.length;e.length===p||(0,B.I)(e),++w)E.mT(d,e[w],f,g)
return}for(p=B.cD(e,0,B.dw(4,"count",x.S),B.T(e).c),v=p.$ti,p=new B.bP(p,p.gI(0),v.k("bP<aj.E>")),u=x.H,v=v.k("aj.E"),t=0;p.A();t=r){s=p.d
if(s==null)s=v.a(s)
r=t+1
q=t*70
if(q===0)E.mT(d,s,f,g)
else B.bN(new B.bh(1000*q),new C.crK(d,s,f,g),u)}},
cp5(d){return C.igj(d)},
igj(d){var w=0,v=B.j(x.P),u,t=2,s=[],r,q,p,o,n,m,l
var $async$cp5=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.aB(),$async$cp5)
case 7:r=f
q=B.aX(J.t(r.a,"ngmy_play_progress_v1_"+d))
if(q==null){u=B.S(x.N,x.z)
w=1
break}p=A.R.aM(0,q,null)
o=x.N
n=x.z
o=x.f.b(p)?B.a1(p,o,n):B.S(o,n)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
u=B.S(x.N,x.z)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$cp5,v)},
b6l(d,e){return C.igk(d,e)},
igk(d,e){var w=0,v=B.j(x.H),u=1,t=[],s,r,q
var $async$b6l=B.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$b6l)
case 6:s=g
w=7
return B.b(s.aA("String","ngmy_play_progress_v1_"+d,A.R.ar(e,null)),$async$b6l)
case 7:u=1
w=5
break
case 3:u=2
q=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$b6l,v)},
crK:function crK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iCE(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=B.S(x.Y,x.S)
for(w=d.a,v=0;v<w.length;++v)l.n(0,w[v],v)
u=B.a([],x.B)
for(t=w.length,s=x.N,r=x.K,q=0;q<w.length;w.length===t||(0,B.I)(w),++q){p=w[q]
u.push(B.J(["k",p.b,"x",B.oS(A.h.a2(p.c,4)),"y",B.oS(A.h.a2(p.d,4)),"v",p.e,"l",B.oS(A.h.a2(p.f,3)),"o",p.r,"on",p.w,"b",p.x,"bw",p.ay,"c",B.oS(A.h.a2(p.as,3)),"ch",p.at,"vc",B.oS(A.h.a2(p.z,3)),"s",B.oS(A.h.a2(p.ch,2))],s,r))}w=B.a([],x.U)
for(t=d.b,o=t.length,n=x.bN,q=0;q<t.length;t.length===o||(0,B.I)(t),++q){m=t[q]
w.push(B.a([l.h(0,m.a),m.b,l.h(0,m.c),m.d],n))}l=B.B(f,B.a3(f).k("cl.E"))
A.d.fn(l)
return A.R.ar(B.J(["parts",u,"wires",w,"challenge",e,"done",l],s,r),null)},
iN0(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null
try{w=A.R.aM(0,a7,a5)
i=x.f
if(!i.b(w))return a5
h=a6.a
A.d.a7(h)
A.d.a7(a6.b)
v=B.a([],x.fs)
g=x.R
f=g.a(J.t(w,"parts"))
f=J.aL(f==null?A.bK:f)
while(f.A()){u=f.gO(f)
t=i.a(u)
e=B.aX(J.t(t,"k"))
s=e==null?"":e
if(!$.r5().am(0,s)){J.bU(v,null)
continue}d=s
a0=B.aJ(J.t(t,"x"))
if(a0==null)a0=0.5
a1=B.aJ(J.t(t,"y"))
if(a1==null)a1=0.5
a2="p"+a6.c++
a3=new C.um(a2,d,a0,a1)
a3.auL(a2,d,a0,a1)
h.push(a3)
r=a3
a1=B.aJ(J.t(t,"v"))
d=a1==null?r.e:a1
r.e=d
d=B.aJ(J.t(t,"l"))
if(d==null)d=r.f
r.f=d
d=B.aJ(J.t(t,"o"))
if(d==null)d=r.r
r.r=d
d=B.kn(J.t(t,"on"))
if(d==null)d=r.w
r.w=d
d=B.kn(J.t(t,"b"))
r.x=d===!0
d=B.aX(J.t(t,"bw"))
if(d==null)d=""
r.ay=d
d=B.aJ(J.t(t,"c"))
if(d==null)d=r.as
r.as=d
d=B.aJ(J.t(t,"ch"))
r.at=A.h.L(d==null?0:d)
d=B.aJ(J.t(t,"vc"))
if(d==null)d=0
r.z=d
d=B.aJ(J.t(t,"s"))
r.ch=A.h.D(d==null?1:d,1,5.2)
J.bU(v,r)}i=g.a(J.t(w,"wires"))
i=J.aL(i==null?A.bK:i)
h=x.j
while(i.A()){q=i.gO(i)
p=h.a(q)
f=B.aJ(J.t(p,0))
o=f==null?a5:A.h.L(f)
f=B.aJ(J.t(p,2))
n=f==null?a5:A.h.L(f)
if(o==null||n==null||o<0||n<0||o>=J.ab(v)||n>=J.ab(v))continue
m=J.t(v,o)
l=J.t(v,n)
if(m!=null&&l!=null)a6.aoC(m,A.h.L(B.d6(J.t(p,1))),l,A.h.L(B.d6(J.t(p,3))))}i=B.aJ(J.t(w,"challenge"))
i=A.h.L(i==null?0:i)
k=B.aT(x.S)
h=g.a(J.t(w,"done"))
h=J.aL(h==null?A.bK:h)
while(h.A()){j=h.gO(h)
J.bU(k,A.h.L(B.d6(j)))}return new B.bur(i,k)}catch(a4){return a5}},
fYR(){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o,n
var $async$fYR=B.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=B
n=J
w=7
return B.b(B.aB(),$async$fYR)
case 7:r=o.aX(n.t(e.a,"ngmy_electronics_lab_v1"))
u=r
w=1
break
t=2
w=6
break
case 4:t=3
p=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$fYR,v)},
bKy(d){return C.iOL(d)},
iOL(d){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$bKy=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=7
return B.b(B.aB(),$async$bKy)
case 7:w=6
return B.b(f.aA("String","ngmy_electronics_lab_v1",d),$async$bKy)
case 6:u=1
w=5
break
case 3:u=2
r=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$bKy,v)},
h4W(d,e,f){var w=0,v=B.j(x.I),u,t,s,r,q,p
var $async$h4W=B.e(function(g,h){if(g===1)return B.f(h,v)
for(;;)switch(w){case 0:if(d.c===e&&d.d===f){u=d
w=1
break}$.U()
t=new B.pK(new B.pj())
s=B.wx(t,null)
r=B.M()
r.r=A.c7.gp(0)
s.aF(new B.a5(0,0,e,f),r)
s.bkq(0,d,A.J,B.M())
q=t.nJ()
w=3
return B.b(q.we(e,f),$async$h4W)
case 3:p=h
q.t()
d.t()
u=p
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$h4W,v)}},D,U,A3,At,K,F,M,H,Au,Av,Aw,A4,Ax
J=c[1]
B=c[0]
A=c[2]
V=c[148]
A9=c[188]
A5=c[129]
N=c[92]
Aa=c[159]
R=c[184]
A6=c[187]
Ab=c[193]
A7=c[192]
W=c[183]
P=c[47]
X=c[179]
Ac=c[174]
O=c[186]
Ad=c[196]
Ae=c[200]
Af=c[144]
Ag=c[177]
Ah=c[109]
Y=c[110]
Ai=c[194]
Aj=c[94]
Ak=c[157]
Al=c[82]
Z=c[181]
A_=c[91]
Q=c[169]
Am=c[95]
An=c[96]
Ao=c[152]
A0=c[165]
S=c[199]
T=c[170]
A1=c[185]
A2=c[197]
Ap=c[142]
E=c[35]
I=c[3]
G=c[46]
L=c[146]
Aq=c[140]
Ar=c[161]
As=c[190]
A8=c[198]
C=a.updateHolder(c[24],C)
D=c[180]
U=c[195]
A3=c[189]
At=c[32]
K=c[34]
F=c[138]
M=c[136]
H=c[182]
Au=c[107]
Av=c[124]
Aw=c[72]
A4=c[191]
Ax=c[63]
C.an9.prototype={}
C.XS.prototype={
R(){return new C.bpY(B.S(x.N,x.i),new B.au(A.aw,$.ay()),B.a([],x.X),B.a([],x.eZ),B.m4(0,null,null))}}
C.bpY.prototype={
gYL(){var w,v=this.d
if(v===$){w=this.a.c
this.d=w
v=w}return v},
t(){var w,v,u
for(w=this.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
this.ch.t()
this.a4()},
Rp(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$Rp=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:q=t.w
p=t.f
o=A.a.i(p.a.a)
if(q==null||o.length===0||t.ax||t.x){w=1
break}s=$.aS.az$.d.c
if(s!=null)s.iX()
p.bM(0,A.ck)
t.l(new C.esA(t))
t.a.toString
p=t.gYL()
w=3
return B.b(C.bFO(C.ipx(q,C.iCp(p),o,t.ay)),$async$Rp)
case 3:s=e
r=s==null?null:J.j2(s)
if(r==null||r.length===0||A.a.X(r,"{"))r=C.iDW(q,p,o)
if(t.c==null){w=1
break}t.l(new C.esB(t,o,r))
$.aS.ry$.push(new C.esC(t))
case 1:return B.h(u,v)}})
return B.i($async$Rp,v)},
a_R(d){return this.c7P(d)},
b0M(){return this.a_R(null)},
c7P(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a_R=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:p={}
o=A.a.i(d==null?t.f.a.a:d)
if(o.length===0||t.x||t.y){w=1
break}s=$.aS.az$.d.c
if(s!=null)s.iX()
t.f.sb1(0,o)
t.l(new C.esN(t))
G.dI(500,"",160,-0.5,0.25,"square")
t.a.toString
n=p
m=C
w=3
return B.b(C.bFO(C.ixh(o)),$async$a_R)
case 3:r=n.a=m.iMF(f)
p.b=""
if(r!=null&&!C.iCq(r.d)){p.a=null
p.b="The first idea did not make a complete loop, so I used a proven design."
s=null}else s=r
if(s==null)s=p.a=C.iDX(o)
q=B.ag(y.f,!0,!1,!1,!1)
if(q.b.test(o.toLowerCase())&&s.e.length===0)p.a=new C.an9(s.a,s.b,s.c,s.d,y.d,s.f)
if(t.c==null){w=1
break}t.l(new C.esO(p,t))
t.cdK(p.a)
case 1:return B.h(u,v)}})
return B.i($async$a_R,v)},
cdK(d){var w,v,u,t,s,r,q,p,o,n,m=this,l={}
for(w=m.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
A.d.a7(w)
w=++m.as
v=m.gYL()
A.d.a7(v.a)
A.d.a7(v.b)
m.e.a7(0)
m.l(new C.esJ(m))
t=d.d
s=B.S(x.N,x.Y)
v=t.c
r=t.d
q=v.length+r.length+1
l.a=0
p=new C.esH(m,w)
for(o=500,n=0;n<v.length;++n){p.$2(o,new C.esK(l,m,v[n],s,n,q,d))
o+=650}o+=250
for(w=r.length,u=0;u<r.length;r.length===w||(0,B.I)(r),++u){p.$2(o,new C.esL(l,m,s,r[u],q,d))
o+=520}p.$2(o+200,new C.esM(m,d))},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.w,j=m.ay,i=j.length===0?200:260,h=A.bj.j(0.1),g=B.o(16),f=B.K(A.bj.j(0.35),A.r,1)
if(m.x)j=B.A(B.a([D.fFd,A.bd,B.E(B.c(m.Q,l,l,l,l,l,l,A.ye,l,l,l),1)],x.p),A.l,l,A.e,A.i,0,l,l)
else if(k==null)j=D.h5T
else{w=B.E(B.c(k.a,l,l,l,l,l,l,A.Mf,l,l,l),1)
v=x.p
w=B.a([B.A(B.a([w,B.c(k.f?"\ud83e\udd16 AI design":"\ud83d\udcda From the library",l,l,l,l,l,l,D.fQp,l,l,l)],v),A.l,l,A.e,A.i,0,l,l)],v)
u=m.Q
if(u.length!==0)w.push(new B.C(A.rm,B.c(u,l,l,l,l,l,l,D.fTk,l,l,l),l))
w.push(A.cR)
w.push(B.c(k.b,l,l,l,l,l,l,A0.G1,l,l,l))
u=k.e
if(u.length!==0){t=A.aQ.j(0.12)
s=B.o(10)
w.push(B.q(l,B.c(u,l,l,l,l,l,l,D.fW1,l,l,l),A.f,l,l,new B.p(t,l,l,s,l,l,A.m),l,l,l,A.hr,A.ct,l,l,l))}w.push(A.aj)
for(u=k.c,r=0;r<u.length;++r){t=m.z
s=r<t
if(s)t="\u2705"
else t=r===t&&m.y?"\ud83d\udd27":"\u2b1c"
t=B.c(t,l,l,l,l,l,l,A.mm,l,l,l)
q=u[r]
s=s?A.c:A.aE
w.push(new B.C(A.HX,new B.c_(A.aJ,A.e,A.i,A.B,l,A.p,l,0,B.a([t,A.b5,new B.bu(1,A.b9,B.c(q,l,l,l,l,l,l,new B.H(!0,s,l,l,l,l,12,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],v),l),l))}for(u=j.length,p=0;p<j.length;j.length===u||(0,B.I)(j),++p){o=j[p]
t=A.bj.j(0.3)
s=new B.aO(12,12)
s=B.q(l,B.c(o.a,l,l,l,l,l,l,A.Xs,l,l,l),A.f,l,l,new B.p(t,l,l,new B.bc(s,s,s,s),l,l,A.m),l,l,l,l,A.h3,l,l,l)
t=A.c.j(0.07)
q=new B.aO(12,12)
A.d.u(w,B.a([A.N,new B.bK(A.a9,l,l,s,l),A.at,B.q(l,B.c(o.b,l,l,l,l,l,l,D.h0X,l,l,l),A.f,l,l,new B.p(t,l,l,new B.bc(q,q,q,q),l,l,A.m),l,l,l,l,A.bS,l,l,l)],v))}if(m.ax)w.push(D.eLz)
j=B.cb(B.w(w,A.B,l,A.e,A.i,0,A.p),A.t,m.ch,A.y,l,l,l,l,l,A.ah)}w=x.p
g=B.w(B.a([B.ali(B.q(l,j,A.f,l,new B.aZ(0,1/0,0,i),new B.p(h,l,f,g,l,l,A.m),l,l,l,D.bHM,A.en,l,l,1/0),A.b0,A.ig),B.E(C.hBY(m.gYL(),l,l,m.e),1)],w),A.l,l,A.e,A.i,0,A.p)
f=B.a([],w)
j=k!=null
if(j){i=m.at
i=B.a([new E.e8("Ask about it",i,new C.esR(m),l,A.bj,l),new E.e8("Invent something new",!i,new C.esS(m),l,A.bj,l)],w)
if(m.at)for(p=0;p<3;++p){n=D.dGl[p]
i.push(new E.e8(n,!1,new C.esT(m,n),l,A.bj,l))}f.push(new E.fm(i,l,l))}if(!j||!m.at){i=B.a([],w)
for(p=0;p<8;++p){r=D.dm3[p]
i.push(new E.e8(r,!1,new C.esU(m,r),l,A.bj,l))}f.push(new E.fm(i,l,l))}i=m.at&&j?"Ask a question about it\u2026":"I want to make\u2026"
h=A.c.j(0.07)
i=B.E(B.aP(l,A.M,!1,l,!0,A.t,l,B.aQ(),m.f,l,l,l,l,l,2,B.bB(l,new B.b6(4,B.o(16),A.a1),l,A.f3,l,l,l,l,!0,l,l,l,l,l,l,h,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,A.jQ,i,l,l,l,l,l,!0,l,l,l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l),A.y,!0,l,!0,l,!1,l,A.am,l,l,l,l,l,l,l,l,l,1,l,l,!1,"\u2022",l,l,l,new C.esV(m,k),l,!1,l,l,!1,l,!0,l,A.ad,l,l,l,l,l,l,l,l,l,l,l,A.dr,!0,A.a8,l,A.an,l,A.Xh,l,l),1)
h=m.at
v=h&&j?D.bY5:A.ec
j=h&&j?"Ask":"Invent"
f.push(B.A(B.a([i,A.aa,new E.fQ(v,j,new C.esW(m,k),A.bj,l)],w),A.l,l,A.e,A.i,0,l,l))
return E.m5(A.bj,A.fi,'Type what you want to make, in your own words: "a radio that works without a battery", "a fan powered by wind", "a night light". The AI works out which parts you need, then you watch them being put on the board and wired up, one by one. When it is built it runs for real, so tap the parts to see how they work and change them.\n\nThe AI is honest about physics: nobody can make free energy from nothing, but it can show you how to make electricity from sunlight, wind or your own hands instead of a battery.\n\nYou can add or remove parts yourself afterwards. If the AI is not reachable the app uses its own library of designs.',g,"AI INVENTOR",B.w(f,A.l,l,A.e,A.P,0,A.p))}}
C.Hz.prototype={}
C.vU.prototype={}
C.Yg.prototype={
R(){return new C.aIC(A.J,A.J,A.az,B.aT(x.S),$,A.bG,0,B.a([],x.X),null,null)}}
C.aIC.prototype={
gb28(){var w,v,u,t=this,s=D.JE[t.cx],r=D.UD[t.cy],q=D.EE[t.db],p=B.a([],x.n)
for(w=t.dx,w=B.ea(w,w.r,B.a3(w).c),v=w.$ti.c;w.A();){u=w.d
p.push(D.aEe[u==null?v.a(u):u].c)}return 0.8+s.c+r.c+q.c+A.d.cI(p,0,new C.eI6())},
ga5I(){return D.JE[this.cx].d/this.gb28()},
gaTW(){return 0.1*(D.JE[this.cx].d/0.9)/D.UD[this.cy].d},
Y(){this.a5()
this.mA()
C.cp5("rocket_lander").bC(new C.eIq(this),x.k)},
cdT(){var w=this
w.ay=A.h.D(0.36-w.d*0.035,0.14,0.4)
w.ax=0.2+A.cX.ah()*0.6
w.f=new B.m(0.15+A.cX.ah()*0.7,0.08)
w.r=new B.m((A.cX.ah()-0.5)*0.08,0)
w.w=0
w.x=1
w.dy=!1
w.as="flying"
w.at=""},
mU(d){var w,v,u,t,s,r,q,p,o,n,m=this
m.CW+=d
if(m.as!=="flying"){m.l(new C.eIr())
return}w=D.ub[m.d]
if(m.y)m.w=m.w-d*2.2
if(m.z)m.w=m.w+d*2.2
m.w=A.h.D(m.w,-1.2,1.2)
if(m.dx.q(0,1)&&!m.y&&!m.z)m.w=m.w*Math.max(0,1-d*2.5)
v=new B.m(0,w.b/9.81*0.28)
if(m.Q&&m.x>0){u=m.ga5I()
v=v.a_(0,new B.m(Math.sin(m.w)*u,-Math.cos(m.w)*u))
m.x=Math.max(0,m.x-d*m.gaTW())}if(m.dy){t=m.r
v=v.aH(0,t.aI(0,t.gcE()*6*D.aGk[m.d]))}t=m.r=m.r.a_(0,v.aI(0,d))
s=m.f=m.f.a_(0,t.aI(0,d))
r=s.a
if(r<0.02||r>0.98){m.r=new B.m(-t.a*0.4,t.b)
t=new B.m(A.h.D(r,0.02,0.98),m.f.b)
m.f=t}else t=s
if(t.b<0.02)t=m.f=new B.m(t.a,0.02)
if(t.b>=0.86){q=Math.abs(t.a-m.ax)<m.ay/2
t=m.r
s=t.b
r=m.db
p=D.EE[r].d
o=!1
if(s<p)if(Math.abs(t.a)<0.08){t=m.w
n=r===2?0.5:0.3
n=Math.abs(t)<n
o=n}if(q&&o){m.as="landed"
t=m.d+1
s=m.e
if(t>s&&t<7)m.e=t
else t=s
C.b6l("rocket_lander",B.J(["unlocked",t],x.N,x.z))
C.Kq("bell",B.a([0,4,7,12],x.t),600,0.45)}else{m.as="crashed"
if(!q)t="You missed the landing pad."
else if(s>=p)if(m.ga5I()/(D.ub[m.d].b/9.81*0.28)<1)t="Too fast, and with a thrust-to-weight ratio of "+A.h.a2(m.ga5I()/(D.ub[m.d].b/9.81*0.28),2)+" this rocket can never hover here. Build with a bigger engine or less weight."
else t=m.x<=0?"You ran out of fuel. A bigger tank carries more, but weighs more.":"Too fast! Start the engine earlier to slow down."
else{t=m.w
s=r===2?0.5:0.3
t=Math.abs(t)>=s?"Not upright. Level out before you land.":"Sideways drift was too big."}m.at=t
G.dI(80,"",500,0,0.6,"noise")
B.h_()}}if(m.Q&&m.x>0&&A.n.F(A.h.bb(m.CW*20),2)===0)G.dI(90,"",70,0,0.12,"noise")
m.l(new C.eIs())},
ajI(d,e,f,g,h){var w,v=null,u=B.c(d,v,v,v,v,v,v,D.fSP,v,v,v),t=x.p,s=B.a([],t)
for(w=0;w<3;++w)s.push(new E.e8(e[w].a,f.$1(w),new C.eI8(this,g,w),v,h,v))
return new B.C(A.ey,B.w(B.a([u,A.cR,B.bV(A.bE,s,A.bp,v,6,6)],t),A.B,v,A.e,A.i,0,A.p),v)},
bMf(d){var w,v,u,t,s=this,r=null,q=s.ga5I()/(D.ub[s.d].b/9.81*0.28)>=1,p=A.h.S(1/s.gaTW()),o=D.aGk[s.d],n=B.o(24),m=d.c,l=B.K(m.j(0.6),A.r,1)
m=B.a([B.c("Build a rocket for "+d.a,r,r,r,r,r,r,B.l(r,r,m,r,r,r,r,r,r,r,r,19,r,r,A.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A.at,B.c(d.d+" Gravity here: "+B.v(d.b)+" m/s\xb2.",r,r,r,r,r,r,F.adW,r,r,r),A.T,s.ajI("ENGINE: "+D.JE[s.cx].b,D.JE,new C.eHY(s),new C.eHZ(s),A.cY),s.ajI("FUEL TANK: "+D.UD[s.cy].b,D.UD,new C.eI_(s),new C.eI0(s),A.bf),s.ajI("LANDING GEAR: "+D.EE[s.db].b,D.EE,new C.eI1(s),new C.eI2(s),A.aH),s.ajI("EXTRAS (tap to add)",D.aEe,new C.eI3(s),new C.eI4(s),A.bj)],x.p)
if(s.dx.q(0,2)&&!(o>0))m.push(D.hpp)
o=(q?A.bf:A.bZ).j(0.14)
w=B.o(12)
v=A.h.a2(s.gb28(),2)
u=A.h.a2(s.ga5I()/(D.ub[s.d].b/9.81*0.28),2)
t=q?"\u2714 the engine can beat gravity and slow you down":"\u2716 under 1: the engine is too weak to hold the rocket up here!"
m.push(B.q(r,B.c("Weight (mass): "+v+"\nThrust-to-weight ratio: "+u+" "+t+"\nFuel lasts about "+p+" seconds of burning.\nSafe landing speed: "+A.h.S(D.EE[s.db].d*100)+".",r,r,r,r,r,r,D.fTu,r,r,r),A.f,r,r,new B.p(o,r,r,w,r,r,A.m),r,r,r,A.hr,A.bS,r,r,r))
m.push(A.T)
m.push(new B.bK(A.z,r,r,new E.fQ(A.om,"Launch",new C.eI5(s),A.bf,r),r))
return B.at(B.q(r,B.cb(B.w(m,A.B,r,A.e,A.P,0,A.p),A.t,r,A.y,r,r,A.bR,r,r,A.ah),A.f,r,A.mq,new B.p(D.bxf,r,l,n,r,r,A.m),r,r,r,A.bS,r,r,r,r),r,r,r)},
b3l(d,e,f,g){var w=null,v=f?A.cY:A.c.j(0.1),u=B.o(18),t=B.K(A.aS,A.r,1)
return B.nc(A.j7,B.q(w,B.V(d,A.c,w,w,w,30),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,62,w,w,w,w,w,g),w,new C.eHV(e),new C.eHW(e),w,w,w,w,new C.eHX(e))},
b3k(d,e,f){return this.b3l(d,e,f,74)},
C(d){var w,v,u,t,s=this,r=null,q=B.cg(new C.eIj(s,D.ub[s.d])),p=x.p,o=B.a([],p)
for(w=0;w<7;++w){v=w<=s.e?D.ub[w].a:"\ud83d\udd12"
o.push(new E.e8(v,s.d===w,new C.eIk(s,w),r,D.ub[w].c,r))}v=B.a([s.b3k(F.atB,new C.eIl(s),s.y),A.bd,s.b3l(A.vG,new C.eIm(s),s.Q,130),A.bd,s.b3k(A.Rv,new C.eIn(s),s.z)],p)
if(s.dx.q(0,2)){u=s.dy?A.aH:A.c.j(0.1)
t=B.o(18)
A.d.u(v,B.a([A.bd,B.aA(r,B.q(r,D.c1w,A.f,r,r,new B.p(u,r,B.K(A.aS,A.r,1),t,r,r,A.m),r,62,r,r,r,r,r,62),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.eIo(s),r,r,r,r,r,r,!1,A.a4)],p))}return E.m5(A.cY,A.fi,"First BUILD your rocket: pick an engine, a fuel tank, landing gear and extras. Everything has weight, and a heavy rocket needs a strong engine. The key number is the thrust-to-weight ratio: it must be above 1 or the engine cannot slow you down. Heavy worlds like Jupiter need a big engine; on the Moon a small one is enough. A parachute only works where there is air.\n\nThen land your rocket softly on the green pad. Gravity pulls you down all the time. Press and hold THRUST to fire the engine and slow your fall (it uses fuel). Press the left and right buttons to tilt the rocket, then thrust to move sideways.\n\nTo land safely you must be on the pad, going slowly, and standing upright.\n\nEach world has different gravity: start on the Moon where it is gentle, and unlock harder worlds all the way to Jupiter, where gravity is 15 times stronger than on the Moon.",q,"ROCKET LANDER",B.w(B.a([new E.fm(o,"WORLD",r),B.A(v,A.l,r,A.ba,A.i,0,r,r)],p),A.l,r,A.e,A.P,0,A.p))}}
C.bmO.prototype={
a6(a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=D.ub[m.d],k=a1.a,j=a1.b,i=0+k,h=0+j,g=$.U(),f=B.M(),e=l.c,d=B.ap(I.a1e,e,0.25)
d.toString
f.san(new B.a7(A.aY,A.b2,A.w,B.a([F.akc,d],x.O),n,n).aB(0,new B.a5(0,0,i,h)))
a0.aF(new B.a5(0,0,i,h),f)
w=new B.dZ()
w.cP(5)
for(v=0;v<70;++v){i=w.ah()
h=w.ah()
f=w.ah()
d=new B.ar(A.V,A.S,A.X,A.Y,A.W)
d.r=A.c.j(0.2+w.ah()*0.5).gp(0)
a0.P(new B.m(i*k,h*j*0.8),f*1.2+0.3,d)}u=j*0.88
i=x.v
h=B.a([],i)
t=new B.aK(g.r,A.ak,n,n,h)
t.E(new B.b0(0,u+14))
s=new B.dZ()
s.cP(2)
for(r=0;r<=k;r+=18){g=new B.aq(r,u+(Math.abs(r/k-m.ax)<m.ay/2+0.02?14:14-s.ah()*18))
h.push(g)
f=t.f
if(f!=null)g.aj(f)
t.ac()}t.E(new B.aq(k,j))
t.E(new B.aq(0,j))
t.E(new B.bA())
h=$.U()
g=B.M()
g.r=B.ap(e,A.v,0.6).gp(0)
a0.ae(t,g)
q=B.c1(new B.m(m.ax*k,u+10),8,m.ay*k)
g=B.bx(q,A.jM)
e=B.M()
e.r=A.bk.gp(0)
a0.aq(g,e)
e=B.bx(q.ct(2),A.pt)
g=B.M()
g.b=A.ae
g.c=2
g.r=A.c.j(0.5+0.3*Math.sin(m.CW*4)).gp(0)
a0.aq(e,g)
if(m.as==="ready")return
g=m.f
f=a0.c
J.bs(f.save())
f.translate(g.a*k,g.b*j)
a0.jB(0,m.w)
k=m.as
if(k==="crashed"){m=B.M()
m.r=A.cY.j(0.6).gp(0)
m.y=Z.Q6
a0.P(A.J,34,m)
f.restore()
return}if(m.Q&&m.x>0&&k==="flying"){k=h.r
p=new B.aK(k,A.ak,n,n,B.a([],i))
p.E(new B.b0(-8,18))
p.E(new B.aq(0,44+Math.sin(m.CW*40)*8))
p.E(new B.aq(8,18))
p.E(new B.bA())
m=B.M()
m.r=A.aQ.gp(0)
a0.ae(p,m)
k=new B.aK(k,A.ak,n,n,B.a([],i))
k.E(new B.b0(-4,18))
k.E(new B.aq(0,32))
k.E(new B.aq(4,18))
k.E(new B.bA())
m=B.M()
m.r=A.c.gp(0)
a0.ae(k,m)}m=h.r
o=new B.aK(m,A.ak,n,n,B.a([],i))
o.E(new B.b0(0,-26))
o.E(new B.co(14,-10,11,18))
o.E(new B.aq(-11,18))
o.E(new B.co(-14,-10,0,-26))
o.E(new B.bA())
k=B.M()
k.san(F.awC.aB(0,D.fwB))
a0.ae(o,k)
k=B.M()
k.r=A.aH.gp(0)
a0.P(H.we,5,k)
k=new B.aK(m,A.ak,n,n,B.a([],i))
k.E(new B.b0(-11,6))
k.E(new B.aq(-20,20))
k.E(new B.aq(-11,18))
k.E(new B.bA())
j=B.M()
j.r=A.aC.gp(0)
a0.ae(k,j)
i=new B.aK(m,A.ak,n,n,B.a([],i))
i.E(new B.b0(11,6))
i.E(new B.aq(20,20))
i.E(new B.aq(11,18))
i.E(new B.bA())
m=B.M()
m.r=A.aC.gp(0)
a0.ae(i,m)
f.restore()},
aE(d){return!0}}
C.aQM.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bDL.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bE2()}}
C.aXa.prototype={}
C.a62.prototype={}
C.bfF.prototype={}
C.WE.prototype={
R(){var w=new Float32Array(0),v=new Float32Array(0),u=new Float32Array(0),t=new Float32Array(0),s=new Float32Array(0),r=new Int32Array(0),q=new Int32Array(0),p=B.eC(["skin"],x.N),o=new Float32Array(0)
return new C.aH2(w,v,u,t,s,r,q,new B.cB(null,x.A),p,D.Nj,D.Nj,A.az,A.cX,o,new Int32Array(0),$,A.bG,0,B.a([],x.X),null,null)}}
C.aH2.prototype={
Y(){var w=this
w.a5()
w.mA()
w.as=new C.cba(w.gcnm())
new C.dXk(w).$0()
return},
t(){var w,v=this.as
if(v!=null){w=v.d
if(w!=null)w.a3(0)
v.d=null}this.bD5()},
cnn(d){var w,v=this
if(v.c==null)return
w=J.a0(d)
switch(w.h(d,"ngmyBody")){case"ready":w=v.as
if(w!=null)w.fm(0,B.J(["t","init","data",$.hMj],x.N,x.z))
v.at=!0
v.ay=""
v.aDN()
break
case"parts":v.l(new C.dWV(v))
break
case"pick":v.l(new C.dWW(v,d))
break
case"shot":v.alC(B.v(w.h(d,"data")))
break
case"error":$.an.$1("[body viewer] "+B.v(w.h(d,"text")))
if(v.c!=null&&!v.ax)v.l(new C.dWX(v))
break}},
aDN(){var w,v,u,t,s,r,q=this
if(!q.at)return
w=D.aC3[q.cx]
v=new C.dWY()
u=q.ch
u=B.B(u,B.a3(u).k("cl.E"))
A.d.fn(u)
t=x.N
s=B.J(["layers",u,"skinMode",q.CW,"tone","#"+B.v(v.$1(w.b))+B.v(v.$1(w.c))+B.v(v.$1(w.d)),"sel",q.cy,"bpm",A.h.S(q.k4),"spin",q.go],t,x.cK)
r=A.R.ar(s,null)
if(r===q.ay)return
q.ay=r
v=q.as
if(v!=null){u=B.S(t,x.z)
u.n(0,"t","state")
u.u(0,s)
v.fm(0,u)}},
alC(d){return this.cF0(d)},
cF0(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$alC=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
r=A.cM.aN(A.a.aW(d,A.a.c6(d,",")+1))
w=6
return B.b(B.az7(B.a([B.cLJ(r,"image/png","body.png")],x.fH),null,"Made in NGMY Core Protocol"),$async$alC)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
p=s.c
if(p!=null)p.M(x.q).f.T(I.aYc)
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$alC,v)},
aDb(d){var w=d.b
if(w==="skin")return this.CW>0
return this.ch.q(0,w)},
mU(d){var w,v=this
if(v.d==null)return
w=(v.k3+=d)*v.k4/60
if(v.ok&&v.ch.q(0,"organ")&&A.h.bb(w)!==A.h.bb(v.p1)){E.YH("kick",0,0.4)
v.Wj(170,new C.dXl())}v.p1=w
return},
ah3(d){var w,v,u,t,s=this
s.l(new C.dWZ(s,d))
if(d==null){s.fy=D.Nj
s.fr=1
w=s.as
if(w!=null)w.fm(0,B.J(["t","focus","group",null],x.N,x.z))
return}w=s.d.e
v=B.T(w).k("X<1>")
u=B.B(new B.X(w,new C.dX_(d),v),v.k("L.E"))
t=A.d.gH(u).b
if(t!=="skin"&&!s.ch.q(0,t)){s.ch.K(0,t)
if(s.CW===2)s.CW=1}s.aDN()
w=s.as
if(w!=null)w.fm(0,B.J(["t","focus","group",d],x.N,x.z))
s.id=0
s.cHz(t,d)
return},
cHz(d,e){var w,v="noise"
switch(d){case"organ":if(e==="Heart"){E.YH("kick",0,0.8)
this.Wj(260,new C.dX0())}else if(e==="Lungs"||e==="Windpipe"||e==="Diaphragm")G.dI(420,"",420,-0.5,0.28,v)
else if(e==="Brain"||e==="Spinal cord")for(w=0;w<4;++w)this.Wj(w*70,new C.dX1(this))
else if(A.a.q(e,"intestine")||e==="Stomach")G.dI(110,"",360,0.7,0.3,"saw")
else E.hqR("organic",6+A.n.F(e.length,8),200,0.6)
break
case"bone":G.dI(210+e.length*4,"",80,0.6,0.55,"tri")
G.dI(2400,"",20,0,0.3,v)
break
case"muscle":G.dI(70,"",150,1,0.6,"sine")
break
case"vessel":G.dI(300,"",380,0.4,0.22,v)
E.YH("kick",0,0.3)
break
default:E.hqR("organic",2+A.n.F(e.length,6),200,0.4)}},
cMn(d){this.l(new C.dX3(this,d))},
b3E(){var w,v,u,t,s,r,q,p=this,o=B.aT(x.N)
for(w=p.d.e,v=w.length,u=p.ch,t=0;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
if(p.aDb(s))r=!(s.b==="skin"&&u.a!==0)
else r=!1
if(r)o.K(0,s.a)}q=B.B(o,o.$ti.k("cl.E"))
w=q.length
if(w===0)return
p.p3=q[p.RG.aw(w)]
p.R8=""},
c3u(d){var w,v,u=this
u.id=0
if(u.p2&&u.p3!=null){if(d==null)return
w=d===u.p3
u.l(new C.dWS(u,w,d))
v=x.t
C.Kq("bell",w?B.a([0,4,7,12],v):B.a([0,1],v),600,0.45)
if(w)u.Wj(1100,new C.dWT(u))
return}if(d==null){if(u.cy!=null)u.ah3(null)
return}u.ah3(d)},
c76(d,e){var w,v=this,u=null,t=B.o(18),s=B.K(A.c9.j(0.5),A.r,1)
if(v.p2){w=v.p3
w=B.c(w==null?"Turn the quiz off and on to start":"Find the "+w.toLowerCase()+"   \xb7   score "+v.p4+"\n"+v.R8,u,u,u,u,u,u,D.fOI,u,u,u)}else if(d==null||e==null)w=D.h3b
else{w=x.p
w=B.A(B.a([B.E(B.w(B.a([B.c(d+"  \xb7  "+e.a,u,u,u,u,u,u,A.hn,u,u,u),A.cR,B.c(e.b,u,u,u,u,u,u,A0.G1,u,u,u)],w),A.B,u,A.e,A.P,0,A.p),1),B.aI(u,u,u,u,D.c4f,u,u,u,new C.dWU(v),u,u,u,u,"Back to the whole body",A.cp)],w),A.B,u,A.e,A.i,0,u,u)}return B.q(u,w,A.f,u,u,new B.p(I.a_s,u,s,t,u,u,A.m),u,u,u,u,W.aoO,u,u,u)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:D.dSH.h(0,g)
i.aDN()
w=B.a([],x.s)
v=i.d
v=v==null?h:v.e
if(v==null)v=D.dxA
u=v.length
t=i.ch
s=0
for(;s<v.length;v.length===u||(0,B.I)(v),++s){r=v[s]
if(i.aDb(r))q=r.b==="skin"&&t.a!==0
else q=!0
if(q)continue
q=r.a
if(!A.d.q(w,q))w.push(q)}v=x.p
u=B.a([B.aI(h,h,h,h,I.pf,h,h,h,new C.dXa(i),h,h,h,h,"Share",h)],v)
q=B.a([],v)
p=i.as
if((p==null?h:p.b!=null)===!0){p=p.b
q.push(p==null?A.bL:B.Cq(h,A.pq,p))}p=i.ax
o=p?0:1
q.push(new B.dj(p,B.xV(B.q(A.z,B.w(D.dI2,A.l,h,A.e,A.P,0,A.p),A.f,h,h,D.bbv,h,h,D.hSx,h,h,h,h,h),A.b0,A.mz,o),h))
q=B.w(B.a([B.E(new B.am(A.a0,h,A.b7,A.t,q,h),1),new B.C(F.aou,i.c76(g,f),h)],v),A.l,h,A.e,A.i,0,A.p)
p=B.a([],v)
for(s=0;s<5;++s){n=D.dnS[s]
o=n.a
m=o==="skin"
if(m){l=i.CW
if(l===2)l="Skin"
else l=l===1?"Skin (see-through)":"Skin off"}else l=n.b
o=m?i.CW>0:t.q(0,o)
p.push(new E.e8(l,o,new C.dXb(i,n),n.c,A.c9,h))}p=B.a([new E.fm(p,h,h)],v)
if(!i.p2&&w.length!==0){o=B.a([],v)
for(m=w.length,s=0;s<w.length;w.length===m||(0,B.I)(w),++s){k=w[s]
o.push(new E.e8(k,k===i.cy,new C.dXc(i,k),h,A.aQ,h))}p.push(new E.fm(o,"FIND",h))}if(t.q(0,"organ")){o=i.k4
p.push(E.jj(A.bZ,""+A.h.S(o)+" beats/min","Heart rate",180,40,new C.dXd(i),o))}if(i.CW>0&&t.a===0){o=B.a([],v)
for(j=0;j<5;++j)o.push(new E.GJ(D.aC3[j],i.cx===j,new C.dXe(i,j),!1,h))
p.push(new E.fm(o,"SKIN",h))}o=i.go
m=i.p2
l=m?"Quiz on":"Quiz"
v=B.a([new E.e8("Spin",o,new C.dXf(i),D.asz,A.aH,h),new E.fQ(A.nt,"Reset view",new C.dXg(i),A.c,h),new E.e8(l,m,new C.dXh(i),A.IX,A.aQ,h)],v)
if(t.q(0,"organ"))v.push(new E.e8("Heartbeat sound",i.ok,new C.dXi(i),R.ol,A.bZ,h))
p.push(new E.fm(v,h,h))
return E.m5(A.c9,u,"A 3D human you can explore.\n\nDrag with one finger to turn the body all the way round. Pinch with two fingers to zoom in and out. Tap any part of the body to fly in close and read about it.\n\nUse the layer buttons to look inside: Skin, Muscles, Organs, Skeleton and Blood vessels. You can have several on at once. The skin turns see-through so you can see what is inside. Tap Skin again to make it solid or switch it off.\n\nReal 3D anatomy from BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International. The model is an adult male reference.\n\nThe list under the buttons names every part: tap a name to find it. In Organs you can watch the lungs breathe and the heart beat, and change the heart rate.\n\nTurn on Quiz and tap the part you are asked to find.",q,"BODY EXPLORER",B.w(p,A.l,h,A.e,A.P,0,A.p))}}
C.aPQ.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.aPR.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bD4()}}
C.cba.prototype={
l2(d,e){var w,v,u,t=this
if(t.b!=null)return
w=B.aD(e,"</script","<\\/script")
v=$.hTx
$.hTx=v+1
u="ngmy-body-viewer-"+v
$.ws()
$.pD().oE(u,new C.cbb(t,'<!doctype html>\n<html><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">\n<style>\nhtml,body{margin:0;height:100%;overflow:hidden;background:#07080f;touch-action:none;-webkit-user-select:none;user-select:none}\ncanvas{display:block;width:100%;height:100%;outline:none}\n#msg{position:fixed;left:0;right:0;top:46%;text-align:center;color:#8a93a6;font:600 13px -apple-system,Roboto,sans-serif;letter-spacing:.4px}\n</style></head>\n<body><div id="msg">Loading the body\u2026</div>\n<script>'+w+"</script>\n<script>\n(function(){\n'use strict';\nfunction post(m){ try{ parent.postMessage(m,'*'); }catch(e){} }\nwindow.addEventListener('error',function(e){ post({ngmyBody:'error',text:String(e.message||e)}); });\nvar THREE=window.THREE;\nvar renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});\nrenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));\nrenderer.outputColorSpace=THREE.SRGBColorSpace;\nrenderer.toneMapping=THREE.ACESFilmicToneMapping;\nrenderer.toneMappingExposure=0.88;\nrenderer.setClearColor(0x07080f,1);\ndocument.body.appendChild(renderer.domElement);\n\nvar scene=new THREE.Scene();\nvar camera=new THREE.PerspectiveCamera(19.3,1,0.05,30);\n\n// A soft studio environment so glossy parts have something to reflect.\n(function(){\n  var env=new THREE.Scene();\n  var sky=new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,\n    vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',\n    fragmentShader:'varying vec3 p;void main(){vec3 top=vec3(.50,.58,.78),mid=vec3(.20,.22,.28),bot=vec3(.06,.05,.05);vec3 c=p.y>0.?mix(mid,top,pow(p.y,.7)):mix(mid,bot,-p.y);gl_FragColor=vec4(c,1.);}'}));\n  env.add(sky);\n  function box(w,h,x,y,z,k,col){\n    var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));\n    m.material.color.multiplyScalar(k); m.position.set(x,y,z); m.lookAt(0,0,0); env.add(m);\n  }\n  box(5,4,-5,3.5,5,7,new THREE.Color(1,.93,.85));   // warm key softbox\n  box(3,6,6,1,2,3.2,new THREE.Color(.7,.8,1));      // cool fill\n  box(6,1.2,0,6,-3,4,new THREE.Color(1,1,1));       // top back strip\n  var pm=new THREE.PMREMGenerator(renderer);\n  scene.environment=pm.fromScene(env,0.03).texture;\n  pm.dispose();\n})();\n\nscene.add(new THREE.HemisphereLight(0xcfe0ff,0x3a2a22,0.22));\nvar key=new THREE.DirectionalLight(0xfff1e0,1.35); key.position.set(-1.6,2.4,3.2); scene.add(key);\nvar rim=new THREE.DirectionalLight(0x9ec5ff,0.9); rim.position.set(2.6,1.2,-2.6); scene.add(rim);\nvar fill=new THREE.DirectionalLight(0xffd9c4,0.35); fill.position.set(2.5,0.2,2); scene.add(fill);\n\n// Floor shadow.\n(function(){\n  var c=document.createElement('canvas'); c.width=c.height=128;\n  var g=c.getContext('2d'), r=g.createRadialGradient(64,64,4,64,64,62);\n  r.addColorStop(0,'rgba(0,0,0,.65)'); r.addColorStop(1,'rgba(0,0,0,0)');\n  g.fillStyle=r; g.fillRect(0,0,128,128);\n  var m=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.62),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));\n  m.rotation.x=-Math.PI/2; m.position.y=-0.002; scene.add(m);\n  window.__floor=m;\n})();\n\nvar pitchG=new THREE.Group(), yawG=new THREE.Group(), model=new THREE.Group();\nscene.add(pitchG); pitchG.add(yawG); yawG.add(model);\npitchG.add(window.__floor); // the shadow turns with the pitch only\n\nvar parts=[];            // {group,layer,fixed,anim,mesh,mat,center,color}\nvar S={layers:[],skinMode:2,tone:'#E2AE86',sel:null,bpm:72,spin:true,quiz:false};\nvar yaw=0.5,pitch=0.05,zoom=1,zoomGoal=1,idle=0,t=0;\nvar target=new THREE.Vector3(0,0.5,0),targetGoal=new THREE.Vector3(0,0.5,0);\nvar DIST=3.2;\n\nfunction ghostMat(){\n  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,\n    vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',\n    fragmentShader:'varying vec3 n;varying vec3 v;uniform float k;void main(){float r=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(.67,.82,.94,(.035+.34*r)*k);}',\n    uniforms:{k:{value:1}}});\n}\n// Inside parts: at every point the surface is lit on the side that faces you (the same at every corner, so it stays smooth).\nfunction faceYou(m){ m.onBeforeCompile=function(sh){\n  sh.vertexShader=sh.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>'+String.fromCharCode(10)+' if(dot(transformedNormal,-(modelViewMatrix*vec4(position,1.0)).xyz)<0.0) transformedNormal=-transformedNormal;');\n  sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); }; return m; }\nfunction makeMat(layer,color,fixed,group){\n  var c=new THREE.Color(color);\n  var m;\n  if(layer==='skin'){\n    if(group==='Hair'){\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:1,sheenRoughness:.35,sheenColor:new THREE.Color(0x8a6a50),side:THREE.DoubleSide});\n    }else{\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:.8,sheenRoughness:.4,sheenColor:new THREE.Color(0xffb59c),clearcoat:.1,clearcoatRoughness:.45,envMapIntensity:.5,side:THREE.DoubleSide});\n      m.onBeforeCompile=function(sh){ sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); };\n      m.emissive=c.clone().multiplyScalar(.05); // light that scatters inside skin\n    }\n  }else if(layer==='muscle'){\n    c.multiplyScalar(.72);\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.4,sheen:.3,sheenRoughness:.5,sheenColor:new THREE.Color(0xc02a20),side:THREE.DoubleSide});\n  }else if(layer==='organ'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,clearcoat:.3,clearcoatRoughness:.35,sheen:.5,sheenRoughness:.4,sheenColor:new THREE.Color(0xffa0a0),side:THREE.DoubleSide});\n  }else if(layer==='bone'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.18,clearcoatRoughness:.5,side:THREE.DoubleSide});\n  }else{\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.45,metalness:0,clearcoat:.3,clearcoatRoughness:.3,side:THREE.DoubleSide});\n  }\n  if(layer!=='skin'||group==='Hair'||group==='Eyes'||group==='Lips') faceYou(m);\n  return m;\n}\n\nvar LAYERS=['skin','muscle','organ','bone','vessel'];\nfunction load(bytes){\n  var buf=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);\n  var d=new DataView(buf), o=4, n=d.getUint32(o,true); o+=4;\n  var heads=[];\n  for(var i=0;i<n;i++){\n    var len=d.getUint8(o++), name='';\n    for(var k=0;k<len;k++) name+=String.fromCharCode(d.getUint8(o+k));\n    o+=len;\n    var layer=d.getUint8(o++), r=d.getUint8(o),g=d.getUint8(o+1),b=d.getUint8(o+2); o+=3;\n    var anim=d.getUint8(o++), nv=d.getUint32(o,true); o+=4; var nt=d.getUint32(o,true); o+=4;\n    heads.push({name:name,layer:LAYERS[layer],color:(r<<16)|(g<<8)|b,anim:anim,nv:nv,nt:nt});\n  }\n  for(var gi=0;gi<heads.length;gi++){\n    var h=heads[gi];\n    var pos16=new Int16Array(buf.slice(o,o+h.nv*6)); o+=h.nv*6;\n    var idx=new Uint16Array(buf.slice(o,o+h.nt*6)); o+=h.nt*6;\n    var pos=new Float32Array(h.nv*3);\n    var minx=1e9,miny=1e9,minz=1e9,maxx=-1e9,maxy=-1e9,maxz=-1e9,sx=0,sy=0,sz=0;\n    for(var v=0;v<h.nv;v++){\n      var x=pos16[v*3]/30000,y=pos16[v*3+1]/30000,z=pos16[v*3+2]/30000;\n      pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;\n      if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y;if(z<minz)minz=z;if(z>maxz)maxz=z;\n      sx+=x;sy+=y;sz+=z;\n    }\n    var cx=sx/Math.max(1,h.nv),cy=sy/Math.max(1,h.nv),cz=sz/Math.max(1,h.nv);\n    // Move the points so the part's own centre is the origin; the heart and lungs can then grow from their middle.\n    for(var v2=0;v2<h.nv;v2++){pos[v2*3]-=cx;pos[v2*3+1]-=cy;pos[v2*3+2]-=cz;}\n    var geo=new THREE.BufferGeometry();\n    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));\n    geo.setIndex(new THREE.BufferAttribute(idx,1));\n    if(h.layer==='skin'&&h.name!=='Hair'&&h.name!=='Eyes'&&h.name!=='Lips'){ geo.computeVertexNormals(); } else { tensorNormals(geo); }\n    geo.computeBoundingSphere();\n    var fixed=(h.name==='Hair'||h.name==='Lips'||h.name==='Eyes');\n    var mat=makeMat(h.layer,h.layer==='organ'&&h.name==='Lungs'?0xE6A2AC:h.color,fixed,h.name);\n    var mesh=new THREE.Mesh(geo,mat);\n    mesh.position.set(cx,cy,cz);\n    mesh.userData.part=gi;\n    model.add(mesh);\n    var back=null;\n    parts.push({group:h.name,layer:h.layer,fixed:fixed,back:back,anim:h.anim,mesh:mesh,mat:mat,ghost:null,center:new THREE.Vector3(cx,cy,cz),\n      min:new THREE.Vector3(minx,miny,minz),max:new THREE.Vector3(maxx,maxy,maxz),color:h.color});\n  }\n  weldSkin();\n  document.getElementById('msg').style.display='none';\n  applyState();\n  post({ngmyBody:'parts',count:parts.length});\n}\n\n// The skin comes in several pieces (head, neck, chest, arms...). Smooth the shading across the joins.\n// The main direction of the surface at every point: it does not matter which way a triangle was wound.\nfunction tensorNormals(geo){\n  var pos=geo.attributes.position.array, idx=geo.index.array, nv=pos.length/3;\n  var T=new Float64Array(nv*6);\n  for(var t=0;t<idx.length;t+=3){\n    var a=idx[t],b=idx[t+1],d=idx[t+2];\n    var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n    var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n    var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx, ar=Math.hypot(nx,ny,nz);\n    if(ar<1e-14) continue;\n    var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n    for(var q=0;q<3;q++){ var k=ids[q]*6; T[k]+=ar*tx*tx; T[k+1]+=ar*tx*ty; T[k+2]+=ar*tx*tz; T[k+3]+=ar*ty*ty; T[k+4]+=ar*ty*tz; T[k+5]+=ar*tz*tz; }\n  }\n  var nrm=new Float32Array(nv*3);\n  for(var v=0;v<nv;v++){\n    var k2=v*6, x=.577,y=.577,z=.577;\n    for(var it=0;it<10;it++){\n      var X=T[k2]*x+T[k2+1]*y+T[k2+2]*z, Y=T[k2+1]*x+T[k2+3]*y+T[k2+4]*z, Z=T[k2+2]*x+T[k2+4]*y+T[k2+5]*z;\n      var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n    }\n    nrm[v*3]=x; nrm[v*3+1]=y; nrm[v*3+2]=z;\n  }\n  geo.setAttribute('normal',new THREE.BufferAttribute(nrm,3));\n}\n\nfunction weldSkin(){\n  var map=new Map(), list=[];\n  function key(x,y,z){ return Math.round(x*20000)+','+Math.round(y*20000)+','+Math.round(z*20000); }\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.layer!=='skin'||p.group==='Hair'||p.group==='Eyes'||p.group==='Lips') continue;\n    var pos=p.mesh.geometry.attributes.position.array, idx=p.mesh.geometry.index.array, c=p.center;\n    var keys=new Array(pos.length/3);\n    for(var v=0;v<keys.length;v++){\n      var k=key(pos[v*3]+c.x,pos[v*3+1]+c.y,pos[v*3+2]+c.z), e=map.get(k);\n      if(!e){ e=[0,0,0,0,0,0,0,0,0]; map.set(k,e); }\n      keys[v]=e;\n    }\n    for(var t=0;t<idx.length;t+=3){\n      var a=idx[t],b=idx[t+1],d=idx[t+2];\n      var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n      var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n      var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      var ar=Math.hypot(nx,ny,nz); if(ar<1e-14) continue;\n      var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n      for(var q=0;q<3;q++){\n        var e2=keys[ids[q]];\n        e2[0]+=nx; e2[1]+=ny; e2[2]+=nz;                       // with the way each triangle faces\n        e2[3]+=ar*tx*tx; e2[4]+=ar*tx*ty; e2[5]+=ar*tx*tz; e2[6]+=ar*ty*ty; e2[7]+=ar*ty*tz; e2[8]+=ar*tz*tz; // and without\n      }\n    }\n    list.push({p:p,keys:keys});\n  }\n  // The surface's main direction at each point does not care which way a stray triangle faces; the majority sets the sign.\n  for(var j=0;j<list.length;j++){\n    var L=list[j], nrm=L.p.mesh.geometry.attributes.normal;\n    for(var v2=0;v2<L.keys.length;v2++){\n      var e3=L.keys[v2];\n      if(!e3.done){\n        var x=.577,y=.577,z=.577;\n        for(var it=0;it<10;it++){\n          var X=e3[3]*x+e3[4]*y+e3[5]*z, Y=e3[4]*x+e3[6]*y+e3[7]*z, Z=e3[5]*x+e3[7]*y+e3[8]*z;\n          var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n        }\n        if(x*e3[0]+y*e3[1]+z*e3[2]<0){ x=-x; y=-y; z=-z; }\n        e3.n=[x,y,z]; e3.done=true;\n      }\n      nrm.setXYZ(v2,e3.n[0],e3.n[1],e3.n[2]);\n    }\n    nrm.needsUpdate=true;\n  }\n}\n\nfunction innerOn(){ return S.layers.length>0; }\nfunction partOn(p){ return p.layer==='skin' ? S.skinMode>0 : S.layers.indexOf(p.layer)>=0; }\nvar tmpC=new THREE.Color();\nfunction applyState(){\n  var tone=new THREE.Color(S.tone);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i], on=partOn(p);\n    var ghost=p.layer==='skin'&&S.skinMode===1;\n    p.mesh.visible=on;\n    if(!on) continue;\n    if(ghost){\n      if(!p.ghost) p.ghost=ghostMat();\n      p.mesh.material=p.ghost;\n      p.mesh.renderOrder=5;\n      continue;\n    }\n    p.mesh.material=p.mat;\n    p.mesh.renderOrder=0;\n    if(p.layer==='skin'&&!p.fixed){ p.mat.color.copy(tone); if(p.mat.emissive) p.mat.emissive.copy(tone).multiplyScalar(.05); }\n    var a=1;\n    if(S.sel&&p.group!==S.sel) a*= p.layer==='skin'?0.6:0.3;\n    p.mat.opacity=a; p.mat.transparent=a<1; p.mat.depthWrite=a>=1; p.mat.needsUpdate=true;\n  }\n}\n\nfunction focusOn(group){\n  idle=0;\n  if(!group){ targetGoal.set(0,0.5,0); zoomGoal=1; return; }\n  var mn=new THREE.Vector3(9,9,9), mx=new THREE.Vector3(-9,-9,-9), n=0;\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.group!==group) continue;\n    var g=p.mesh.geometry; g.computeBoundingBox(); var bb=g.boundingBox;\n    mn.min(bb.min.clone().add(p.center)); mx.max(bb.max.clone().add(p.center)); n++;\n  }\n  if(!n) return;\n  var c=mn.clone().add(mx).multiplyScalar(.5), sz=Math.max(mx.x-mn.x,mx.y-mn.y);\n  targetGoal.copy(c);\n  zoomGoal=Math.min(7,Math.max(1,0.62/Math.max(sz,0.06)));\n}\n\nwindow.addEventListener('message',function(e){\n  var m=e.data; if(!m||typeof m!=='object') return;\n  try{\n    if(m.t==='init'){ load(m.data); }\n    else if(m.t==='state'){ for(var k in m) if(k!=='t') S[k]=m[k]; applyState(); }\n    else if(m.t==='focus'){ focusOn(m.group); }\n    else if(m.t==='reset'){ yaw=0.5; pitch=0.05; zoomGoal=1; targetGoal.set(0,0.5,0); idle=0; }\n    else if(m.t==='shot'){ render(); post({ngmyBody:'shot',data:renderer.domElement.toDataURL('image/png')}); }\n  }catch(err){ post({ngmyBody:'error',text:String(err&&err.stack||err)}); }\n});\n\n// \u2500\u2500 Touch and mouse: drag to turn, pinch to zoom, tap to pick \u2500\u2500\nvar pts={}, startPos=null, moved=false, pinch0=0, zoom0=1;\nvar el=renderer.domElement;\nel.addEventListener('pointerdown',function(e){\n  el.setPointerCapture(e.pointerId); pts[e.pointerId]={x:e.clientX,y:e.clientY}; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length===1){ startPos={x:e.clientX,y:e.clientY}; moved=false; }\n  if(ids.length===2){ var a=pts[ids[0]],b=pts[ids[1]]; pinch0=Math.hypot(a.x-b.x,a.y-b.y); zoom0=zoomGoal; moved=true; }\n});\nel.addEventListener('pointermove',function(e){\n  var p=pts[e.pointerId]; if(!p) return; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length>=2){\n    pts[e.pointerId]={x:e.clientX,y:e.clientY};\n    var a=pts[ids[0]],b=pts[ids[1]]; var d=Math.hypot(a.x-b.x,a.y-b.y);\n    if(pinch0>0) zoomGoal=Math.min(8,Math.max(0.6,zoom0*d/pinch0));\n    return;\n  }\n  var dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY;\n  if(startPos&&Math.hypot(e.clientX-startPos.x,e.clientY-startPos.y)>6) moved=true;\n  yaw-=dx*0.011; pitch=Math.min(1.2,Math.max(-1.2,pitch+dy*0.008));\n});\nfunction up(e){\n  var had=pts[e.pointerId]; delete pts[e.pointerId];\n  if(had&&!moved&&Object.keys(pts).length===0&&e.type==='pointerup') tap(e.clientX,e.clientY);\n  if(Object.keys(pts).length===0) startPos=null;\n}\nel.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);\nel.addEventListener('wheel',function(e){ e.preventDefault(); zoomGoal=Math.min(8,Math.max(0.6,zoomGoal*(e.deltaY<0?1.1:0.91))); idle=0; },{passive:false});\n\nvar ray=new THREE.Raycaster();\nfunction tap(x,y){\n  idle=0;\n  var r=el.getBoundingClientRect();\n  ray.setFromCamera(new THREE.Vector2(((x-r.left)/r.width)*2-1,-((y-r.top)/r.height)*2+1),camera);\n  var list=[];\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i];\n    if(!p.mesh.visible) continue;\n    if(p.layer==='skin'&&innerOn()) continue;\n    list.push(p.mesh);\n  }\n  var hits=ray.intersectObjects(list,false);\n  var g=null;\n  if(hits.length){ g=parts[hits[0].object.userData.part].group; }\n  post({ngmyBody:'pick',group:g});\n}\n\nfunction resize(){\n  var w=window.innerWidth||el.clientWidth, h=window.innerHeight||el.clientHeight;\n  renderer.setSize(w,h,false);\n  camera.aspect=w/Math.max(1,h);\n  // Keep the whole body in view on a narrow screen as well as a wide one.\n  camera.fov=19.3;\n  if(camera.aspect<0.62){ camera.fov=2*Math.atan(Math.tan(19.3*Math.PI/360)*(0.62/camera.aspect))*180/Math.PI; }\n  camera.updateProjectionMatrix();\n}\nwindow.addEventListener('resize',resize); resize();\n\nvar last=performance.now();\nfunction render(){\n  var beat=(t*S.bpm/60)%1;\n  var heart=1+0.16*Math.exp(-beat*7)+0.09*Math.exp(-Math.pow((beat-0.28)*9,2));\n  var breath=1+0.05*Math.sin(t*1.3);\n  var pulse=0.5+0.5*Math.sin(t*6);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(!p.mesh.visible) continue;\n    var s=p.anim===1?heart:(p.anim===2?breath:1); p.mesh.scale.setScalar(s);\n    if(p.mesh.material===p.mat){\n      if(p.group===S.sel){ p.mat.emissive.setRGB(.35*(.6+.4*pulse),.3*(.6+.4*pulse),.3*(.6+.4*pulse)); }\n      else if(p.layer==='skin'&&!p.fixed&&p.group!=='Hair'){ p.mat.emissive.copy(p.mat.color).multiplyScalar(.05); }\n      else { p.mat.emissive.setRGB(0,0,0); }\n    }\n  }\n  yawG.rotation.y=yaw; pitchG.rotation.x=pitch;\n  model.position.set(-target.x,-target.y,-target.z);\n  camera.position.set(0,0,DIST); camera.lookAt(0,0,0);\n  if(camera.zoom!==zoom){ camera.zoom=zoom; camera.updateProjectionMatrix(); }\n  window.__floor.position.y=-target.y-0.002;\n  renderer.render(scene,camera);\n}\nfunction frame(now){\n  requestAnimationFrame(frame);\n  var dt=Math.min(0.05,(now-last)/1000); last=now;\n  t+=dt; idle+=dt;\n  if(S.spin&&idle>1.5&&!S.sel) yaw+=dt*0.35;\n  var k=1-Math.exp(-dt*5);\n  zoom+=(zoomGoal-zoom)*k;\n  target.x+=(targetGoal.x-target.x)*k; target.y+=(targetGoal.y-target.y)*k; target.z+=(targetGoal.z-target.z)*k;\n  if(parts.length) render();\n}\nrequestAnimationFrame(frame);\npost({ngmyBody:'ready'});\n})();\n</script></body></html>"),!0)
v=window
v.toString
t.d=B.fM(v,"message",new C.cbc(t),!1,x.gA)
t.b=u},
fm(d,e){var w,v
try{w=this.c
if(w!=null){w=B.Ss(w.contentWindow)
if(w!=null)J.al4(w,e,"*")}}catch(v){}}}
C.z7.prototype={}
C.DC.prototype={}
C.o9.prototype={}
C.bgr.prototype={}
C.WL.prototype={
R(){var w=x.N,v=x.y,u=x.S
return new C.aH4(B.S(w,x.a2),B.a([],x.cB),B.S(w,v),B.S(w,v),B.S(w,u),A.az,A.J,A.J,B.aT(u),$,A.bG,0,B.a([],x.X),null,null)}}
C.aH4.prototype={
Y(){var w=this
w.a5()
w.mA()
w.afW()
$.aS.ry$.push(new C.dZ0(w))},
afW(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$afW=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$afW)
case 6:q=e.nX("ngmy_circuit_passed_v1")
r=q==null?A.M:q
if(s.c!=null)s.l(new C.dYF(s,r))
u=1
w=5
break
case 3:u=2
o=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$afW,v)},
agi(d){return this.cbp(d)},
cbp(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$agi=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.cx.K(0,d)
u=3
w=6
return B.b(B.aB(),$async$agi)
case 6:r=f
q=s.cx
p=B.a3(q).k("ks<cl.E,n>")
q=B.B(new B.ks(q,new C.dYI(),p),p.k("L.E"))
r.aA("StringList","ngmy_circuit_passed_v1",q)
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$agi,v)},
aBB(d,e,f,g){var w="c"+this.y++,v=new C.DC(w,e,f,g)
this.d.n(0,w,v)
return v},
n9(d,e,f){return this.aBB(0,e,f,0)},
afe(d,e){var w
if(D.B5.h(0,d.b).d===2)w=e===0?-14:14
else w=0
return d.c.a_(0,new B.m(-36,w))},
uS(d,e){var w,v,u,t
for(w=this.e,v=w.length,u=0;u<v;++u){t=w[u]
if(t.b===d&&t.c===e){w=this.f.h(0,t.a)
return w===!0}}return!1},
aYe(d){var w,v,u,t,s,r,q,p,o,n=this,m=d==null?n.fp$:d
for(w=n.d,v=n.f,u=n.r,t=0;t<12;++t){for(s=new B.dz(w,w.r,w.e),r=!1;s.A();){q=s.d
switch(q.b){case"switch":p=u.h(0,q.a)
o=p===!0
break
case"clock":o=(A.n.ed(m,D.d4w[A.n.F(q.d,4)])&1)===0
break
case"and":p=q.a
o=n.uS(p,0)&&n.uS(p,1)
break
case"or":p=q.a
o=n.uS(p,0)||n.uS(p,1)
break
case"xor":p=q.a
o=n.uS(p,0)!==n.uS(p,1)
break
case"nand":p=q.a
o=!(n.uS(p,0)&&n.uS(p,1))
break
case"nor":p=q.a
o=!(n.uS(p,0)||n.uS(p,1))
break
case"not":o=!n.uS(q.a,0)
break
default:o=n.uS(q.a,0)}q=q.a
if(v.h(0,q)!==o){v.n(0,q,o)
r=!0}}if(!r)break}},
bWU(){return this.aYe(null)},
mU(d){var w,v,u,t,s,r,q,p,o,n=this
n.bWU()
if(!n.ax)return
for(w=n.d,w=new B.bb(w,B.a3(w).k("bb<2>")).gad(0),v=new B.eu(w,new C.dZ1()),u=n.f,t=n.w,s=0;v.A();){r=w.gO(0).a
if(u.h(0,r)===!0){q=n.fp$
p=t.h(0,r)
q=q-(p==null?-1000:p)>240}else q=!1
if(q){t.n(0,r,n.fp$)
o=s+1
G.dI(520+90*A.n.F(s,4),"",200,0,0.25,"square")
s=o}}},
aBC(d){var w=this
w.d.a7(0)
A.d.a7(w.e)
w.f.a7(0)
w.r.a7(0)
w.cy=null},
mC(d,e){var w=this.x
return new B.m(d*w.a,e*w.b)},
axL(d){var w=this
if(w.x.B(0,A.az)){$.aS.ry$.push(new C.dYD(w,d))
return}w.l(new C.dYE(w,d))},
cHS(d){this.l(new C.dYJ(this,d,$.bKW()[d]))},
cge(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.ay
if(a0==null)return
w=$.bKW()[a0]
v=d.d
u=B.a3(v).k("bb<2>")
t=u.k("X<L.E>")
s=t.k("L.E")
r=B.B(new B.X(new B.bb(v,u),new C.dYy(),t),s)
A.d.aZ(r,new C.dYz())
q=B.B(new B.X(new B.bb(v,u),new C.dYA(w),t),s)
v=w.c
if(r.length<v||q.length===0){d.l(new C.dYB(d,w))
return}u=d.r
p=B.dD(u,x.N,x.y)
t=x.s
o=B.a([],t)
for(s=A.n.dJ(1,v),n=w.d,m=d.f,l=x.f7,k=0;k<s;++k){j=B.a([],l)
for(i=0;i<v;++i)j.push((A.n.hc(k,i)&1)===1)
for(i=0;i<v;++i)u.n(0,r[i].a,j[i])
d.aYe(0)
h=m.h(0,A.d.gH(q).a)
g=h===!0
if(g!==n.$1(j)){h=B.a([],t)
for(i=0;i<v;++i){f=B.lF(65+i)
e=j[i]?"ON":"OFF"
h.push(f+" "+e)}h=A.d.aL(h,", ")
f=g?"ON":"OFF"
j=n.$1(j)?"ON":"OFF"
o.push(h+": yours is "+f+" but it should be "+j)}}u.a7(0)
u.u(0,p)
d.l(new C.dYC(d,o,a0))},
aCH(d){var w,v,u,t,s=this.d,r=B.a3(s).k("bb<2>")
s=B.B(new B.bb(s,r),r.k("L.E"))
r=B.T(s).k("d9<1>")
s=new B.d9(s,r)
s=new B.bP(s,s.gI(0),r.k("bP<aj.E>"))
w=d.a
r=r.k("aj.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
cpX(d){var w,v,u,t,s,r=this.d,q=B.a3(r).k("bb<2>")
r=B.B(new B.bb(r,q),q.k("L.E"))
q=B.T(r).k("d9<1>")
r=new B.d9(r,q)
r=new B.bP(r,r.gI(0),q.k("bP<aj.E>"))
w=d.a
v=d.b
q=q.k("aj.E")
while(r.A()){u=r.d
if(u==null)u=q.a(u)
t=u.c
s=w-(t.a+36)
t=v-(t.b+0)
if(Math.sqrt(s*s+t*t)<=24)return u.a}return null},
c7_(d){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=this.d,w=new B.dz(w,w.r,w.e),v=d.a,u=d.b,t=null,s=44;w.A();){r=w.d
q=D.B5.h(0,r.b).d
for(p=r.a,o=0;o<q;++o){n=this.afe(r,o)
m=v-n.a
n=u-n.b
l=Math.sqrt(m*m+n*n)
if(l<s){t=new B.y(p,o)
s=l}}}return t},
bVE(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(w=this.e,v=a0.a,u=a0.b,t=this.d,s=0;s<w.length;++s){r=w[s]
q=t.h(0,r.a)
p=t.h(0,r.b)
if(q==null||p==null)continue
for(o=r.c,n=0;n<=24;++n){m=q.c
l=m.a+36
m=m.b+0
k=this.afe(p,o)
j=n/24
i=k.a
h=Math.max(40,Math.abs(i-l)*0.5)
k=k.b
g=1-j
f=g*g*g
e=3*g
d=e*g*j
e=e*j*j
j=j*j*j
i=l*f+(l+h)*d+(i-h)*e+i*j-v
j=m*f+(m+0)*d+k*e+k*j-u
if(Math.sqrt(i*i+j*j)<14)return s}}return null},
cgg(d){var w,v,u,t=this,s=t.aCH(d)
if(s!=null){w=t.d.h(0,s)
w.toString
B.f2()
t.cy=s
v=w.b
if(v==="switch"){w=t.r
v=w.h(0,s)
w.n(0,s,v!==!0)
if(t.ax){w=w.h(0,s)
w.toString
G.dI(w?900:600,"",40,0,0.25,"square")}}else if(v==="clock")w.d=(w.d+1)%4
t.l(new C.dYK())
return}u=t.bVE(d)
if(u!=null)t.l(new C.dYL(t,u))
else t.l(new C.dYM(t))},
aAr(d){return this.cal(d)},
cal(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$aAr=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:s=t.aCH(d)
if(s==null){w=1
break}B.jL()
t.l(new C.dYH(t,s))
case 1:return B.h(u,v)}})
return B.i($async$aAr,v)},
bHZ(d){if(this.x.B(0,A.az))return
this.l(new C.dYx(this,d,A.cX))
B.f2()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:i.d.h(0,g)
g=i.ay
w=g==null?h:$.bKW()[g]
g=x.p
v=B.a([B.aI(h,h,h,h,B.V(i.ax?R.ol:A1.u6,A.ab,h,h,h,21),h,h,h,new C.dYV(i),h,h,h,h,"Sound",h)],g)
u=B.a([],g)
if(w!=null){t=B.o(16)
s=A.cx.j(0.14)
r=B.K(A.cx.j(0.5),A.r,1)
q=B.a([B.c("Challenge: "+w.a,h,h,h,h,h,h,D.fNP,h,h,h),B.c(w.b,h,h,h,h,h,h,A.XF,h,h,h)],g)
p=i.ch
if(p.length!==0)q.push(new B.C(A.kR,B.c(p,h,h,h,h,h,h,B.l(h,h,i.CW?A.bf:A.f1,h,h,h,h,h,h,h,h,12,h,h,A.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),h))
u.push(B.q(h,B.A(B.a([B.E(B.w(q,A.B,h,A.e,A.i,0,A.p),1),B.bI(D.hf8,h,i.gcgd(),B.bp(A.cx,h,h,h,h,h,h,h,h,h,h,A.cp))],g),A.l,h,A.e,A.i,0,h,h),A.f,h,h,new B.p(s,h,r,t,h,h,A.m),h,h,h,A_.PI,D.bIw,h,h,1/0))}u.push(B.E(B.cg(new C.dYW(i)),1))
if(f!=null){t=B.o(14)
s=A.c.j(0.06)
r=f.b
u.push(B.q(h,B.c(D.B5.h(0,r).a+": "+D.B5.h(0,r).e,h,h,h,h,h,h,Aj.uH,h,h,h),A.f,h,h,new B.p(s,h,h,t,h,h,A.m),h,h,h,A.a2s,A.bS,h,h,1/0))}u=B.w(u,A.l,h,A.e,A.i,0,A.p)
t=B.a([],g)
for(s=D.B5.gdV(D.B5),s=s.gad(s);s.A();){r=s.gO(s)
q=new B.aO(13,13)
p=r.b
o=p.c
n=o.j(0.16)
m=new B.ax(o.j(0.5),1,A.r,-1)
t.push(B.aA(h,B.q(h,B.w(B.a([B.V(p.b,o,h,h,h,20),A.bs,B.c(p.a,h,h,h,h,h,h,D.b_h,h,h,h)],g),A.l,h,A.e,A.P,0,A.p),A.f,h,h,new B.p(n,h,new B.bE(m,m,m,m),new B.bc(q,q,q,q),h,h,A.m),h,h,h,A.eW,A.Di,h,h,58),A.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.dYX(i,r),h,h,h,h,h,h,!1,A.a4))}s=B.a([],g)
for(l=0;l<4;++l){k=D.dCA[l]
s.push(new E.fQ(A.Rw,k.b,new C.dYY(i,k),A.cx,h))}s.push(new E.fQ(I.xu,"Clear",new C.dYZ(i),A.bZ,h))
r=B.a([],g)
for(j=0;q=$.bKW(),j<6;++j){q=q[j]
p=i.cx.q(0,j)?A.e4:A.mb
o=i.ay
n=i.cx.q(0,j)?A.bf:A.by
r.push(new E.e8(q.a,o===j,new C.dZ_(i,j),p,n,h))}return E.m5(A.cx,v,"This is how computers think. A signal is either ON or OFF, and logic gates decide what comes next.\n\nPut parts on the board from the shelf. Drag from the right dot of one part to a left dot of another to connect them. Wires turn yellow when the signal on them is ON. Tap a Switch to flip it. Tap a wire to cut it. Press and hold a part to remove it.\n\nTap a part to read its rule. Try the Examples (including a half adder, which adds two bits, and a memory that remembers). Then try the Challenges: build the circuit that does the job, and press Check.",u,"CIRCUIT LAB",B.w(B.a([new E.fm(t,"PARTS",h),new E.fm(s,"TRY",h),new E.fm(r,"TASKS",h)],g),A.l,h,A.e,A.P,0,A.p))}}
C.bgJ.prototype={
a6(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=a6.a,a4=a6.b
$.U()
w=B.M()
w.r=D.aio.gp(0)
a5.aF(new B.a5(0,0,0+a3,0+a4),w)
v=B.M()
v.r=A.c.j(0.05).gp(0)
for(u=20;u<a4;u+=28)for(t=14;t<a3;t+=28)a5.P(new B.m(t,u),1,v)
for(a3=this.b,a4=a3.e,w=a4.length,s=a3.f,r=x.v,q=a3.d,p=0;p<a4.length;a4.length===w||(0,B.I)(a4),++p){o=a4[p]
n=o.a
m=q.h(0,n)
l=q.h(0,o.b)
if(m==null||l==null)continue
k=m.c
j=k.a+36
k=k.b+0
i=a3.afe(l,o.c)
h=s.h(0,n)===!0
n=$.U()
g=B.a([],r)
f=new B.aK(n.r,A.ak,a2,a2,g)
g.push(new B.b0(j,k))
f.ac()
n=i.a
e=Math.max(40,Math.abs(n-j)*0.5)
d=i.b
d=new B.i8(j+e,k,n-e,d,n,d)
g.push(d)
n=f.f
if(n!=null)d.aj(n)
f.ac()
if(h){n=new B.ar(A.V,A.S,A.X,A.Y,A.W)
n.b=A.ae
n.c=9
n.r=A.by.j(0.28).gp(0)
n.y=O.p4
a5.ae(f,n)}n=new B.ar(A.V,A.S,A.X,A.Y,A.W)
n.b=A.ae
n.c=3.2
n.d=A.bH
n.r=(h?A.eL:A.bw).gp(0)
a5.ae(f,n)}a0=a3.as
if(a0!=null&&q.h(0,a0)!=null){a1=q.h(0,a0).c.a_(0,D.KU)
i=a3.at
a3=i.a
a4=a1.a
e=Math.max(40,Math.abs(a3-a4)*0.5)
r=new B.aK($.U().r,A.ak,a2,a2,B.a([],r))
w=a1.b
r.E(new B.b0(a4,w))
s=i.b
r.E(new B.i8(a4+e,w,a3-e,s,a3,s))
s=B.M()
s.b=A.ae
s.c=3
s.r=A.ab.gp(0)
a5.ae(r,s)}for(a3=new B.dz(q,q.r,q.e);a3.A();)this.cgf(a5,a3.d)},
cgf(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.b,e=D.B5.h(0,f)
e.toString
w=this.b
v=a0.a
u=w.f.h(0,v)===!0
t=B.c1(a0.c,64,64)
s=B.bx(t,A.k8)
r=w.cy===v
q=s.eQ(A.cC)
$.U()
p=B.M()
p.r=A.v.j(0.55).gp(0)
p.y=A.nq
d.aq(q,p)
if(u)q=f==="led"||f==="buzzer"
else q=!1
if(q){q=a0.c
p=B.M()
p.san(new B.bX(A.z,0.5,A.w,g,0,B.a([e.c.j(0.6),A.L],x.O),g,g).aB(0,B.c0(a0.c,52)))
d.P(q,52,p)}q=s.eQ(A.cO)
p=B.M()
o=e.c
p.r=B.ap(o,A.v,0.65).gp(0)
d.aq(q,p)
n=u?0.35:0
q=B.M()
p=B.ap(o,A.c,0.1+n)
p.toString
m=B.ap(o,A.v,u?0.2:0.45)
m.toString
q.san(new B.a7(A.aY,A.b2,A.w,B.a([p,m],x.O),g,g).aB(0,t))
d.aq(s,q)
q=B.M()
q.b=A.ae
q.c=r?2.6:1.2
q.r=(r?A.c:A.c.j(0.35)).gp(0)
d.aq(s,q)
if(f==="switch"){v=w.r.h(0,v)
l=v===!0?F.pb:D.bYE}else l=e.b
k=C.hsH(B.lF(l.a),30,A.c,l.b,g,A.C)
v=a0.c
q=k.b
p=q.c
q=q.a.c
k.a6(d,v.aH(0,new B.m(p/2,q.gb5(q)/2)))
j=C.hsH(e.a,10.5,A.c,g,g,A.C)
j.a6(d,a0.c.a_(0,new B.m(-j.b.c/2,38)))
e=e.d
if(e===0||f==="led"||f==="buzzer")f=u?"ON":"OFF"
else f=""
i=C.hsH(f,9,u?A.eL:A.bX,g,g,A.u)
i.a6(d,a0.c.a_(0,new B.m(-i.b.c/2,51)))
for(h=0;h<e;++h)this.b4k(d,w.afe(a0,h),o)
this.b4k(d,a0.c.a_(0,D.KU),o)},
b4k(d,e,f){var w
$.U()
w=B.M()
w.r=D.aio.gp(0)
d.P(e,8.5,w)
w=B.M()
w.b=A.ae
w.c=2.2
w.r=f.gp(0)
d.P(e,8.5,w)
w=B.M()
w.r=A.c.gp(0)
d.P(e,3.2,w)},
aE(d){return!0}}
C.aPV.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bDt.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bD9()}}
C.P5.prototype={
R(){return new C.aHk(B.m4(0,null,null))}}
C.LY.prototype={
a9(){return"_UnfoldStyle."+this.b}}
C.BB.prototype={}
C.aHk.prototype={
Y(){this.a5()
B.bN(A.q1,C.iLA(),x.H)},
cgm(d,e){var w=this,v=w.e
if(v.f.length!==0){v=v.gcr(0).at
v.toString
w.f=v}w.l(new C.e4_(w,e))},
c9_(){var w=this
w.e.t()
w.e=B.m4(w.f,null,null)
w.l(new C.e3Z(w))},
t(){this.e.t()
this.a4()},
C(d){var w=this,v=null,u=w.d,t=u==null,s=t&&B.R(d).ax.a===A.de?A.c:A.c7
return B.pk(t,B.c5(v,s,t?new C.bxl(w.e,w.gcgl(w),new C.e40(d),v):new C.aLN(u,new B.b9(u.b,x.W)),v,!1,!1,v,!1),new C.e41(w,u),x.K)}}
C.bz_.prototype={}
C.bxl.prototype={
b4l(d,e,f){var w=null,v=B.c(d,w,w,w,w,w,w,B.l(w,w,f?A.bA:A.c,w,w,w,w,w,w,w,w,12.5,w,w,A.u,w,w,!0,w,1.6,w,w,w,w,w,w),w,w,w)
return new B.C(W.a2T,B.w(B.a([v,A.bs,B.c(e,w,w,w,w,w,w,B.l(w,w,f?A.cy:A.c.j(0.5),w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.B,w,A.e,A.i,0,A.p),w)},
C(d){var w,v,u,t=this,s=null,r=B.R(d).ax.a===A.de,q=B.aH(d,A.dM,x.w).w,p=B.aI(s,s,s,s,B.V(A.eI,r?A.bA:A.ab,s,s,s,20),s,s,D.hT_,t.e,s,s,s,s,s,s)
if(r)w=new B.p(A.c,s,s,B.o(14),A.JH,s,A.m)
else{w=B.a([A.aH.j(0.22),A.aH.j(0.06)],x.O)
v=B.o(14)
w=new B.p(s,s,B.K(A.aH.j(0.75),A.r,1.6),v,B.a([new B.ac(0,A.G,A.aH.j(0.22),A.J,8)],x.V),new B.a7(A.ax,A.aD,A.w,w,s,s),A.m)}v=B.c("\ud83e\uddea Core Protocol",s,s,s,s,s,s,B.l(s,s,r?A.bA:A.c,s,s,s,s,s,s,s,s,15,s,s,A.u,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)
u=x.p
w=B.A(B.a([p,B.E(B.at(B.q(s,B.w(B.a([v,B.c("Play, make things, keep them.",s,s,s,s,s,s,B.l(s,s,r?A.cy:A.aR,s,s,s,s,s,s,s,s,10.5,s,s,s,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)],u),A.l,s,A.e,A.P,0,A.p),A.f,s,s,w,s,s,D.hT4,s,A6.apn,s,s,s),s,s,s),1),A.uB],u),A.l,s,A.e,A.i,0,s,s)
v=t.b4l("STUDIOS","Play, make things, and keep what you make",r)
$.bKX()
return B.bl(!1,B.w(B.a([B.E(B.vd(0,s,A.t,t.c,A.y,s,s,s,s,s,!1,s,A.ah,!1,B.a([new B.nD(new B.Q(8,q.r.b+6,8,4),new B.l6(w,s),s),new B.l6(v,s),new B.nD(A.ih,B.QQ(new B.pn(new C.fl2(d),9,!0,!0,!0,0,B.tN(),s),D.aY1),s),new B.l6(t.b4l("SCENES","Each one is a studio too: change the style, colours and words",r),s),new B.nD(D.bIF,B.QQ(new B.pn(new C.fl3(t),6,!0,!0,!0,0,B.tN(),s),D.aY1),s)],u)),1)],u),A.l,s,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!1)}}
C.ahS.prototype={
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m.d
if(B.R(d).ax.a===A.de){w=B.o(20)
v=(A.n.ao(o.c,3)&1)===0
u=B.a90(v?A.aH:A.bj,20)
v=v?A.aH:A.bj
return B.aE(!1,A.a3,!0,n,B.aN(!1,w,!0,B.eL(B.w(B.a([new B.WJ(v,44,m.c,n,n),A.N,B.c(m.a,n,2,A.a2,n,n,n,D.fUe,A.K,n,n),A.cR,B.c(m.b,n,2,A.a2,n,n,n,D.fX9,A.K,n,n)],x.p),A.l,n,A.ba,A.i,0,A.p),n,u,n,A.DA,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.ai)}w=B.o(20)
v=B.o(20)
u=B.ap(L.mx,l,0.3)
u.toString
t=x.O
u=B.a([u,D.alM],t)
s=B.K(l.j(0.6),A.r,1.2)
r=x.V
q=B.a([new B.ac(-4,A.G,l.j(0.22),A.J,14)],r)
p=B.ap(l,A.v,0.45)
p.toString
t=B.a([l,p],t)
r=B.a([new B.ac(0,A.G,l.j(0.5),A.J,12)],r)
return B.aE(!1,A.a3,!0,n,B.aN(!1,w,!0,B.eL(B.w(B.a([B.q(n,B.V(m.c,A.c,n,n,n,24),A.f,n,n,new B.p(n,n,n,n,r,new B.a7(A.ax,A.aD,A.w,t,n,n),A.a6),n,44,n,n,n,n,n,44),A.N,B.c(m.a,n,2,A.a2,n,n,n,B.l(n,n,l,n,n,n,n,n,n,n,n,10.5,n,n,A.u,n,1.15,!0,n,0.5,n,n,n,n,n,n),A.K,n,n),A.cR,B.c(m.b,n,2,A.a2,n,n,n,B.l(n,n,A.c.j(0.6),n,n,n,n,n,n,n,n,9.5,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),A.K,n,n)],x.p),A.l,n,A.ba,A.i,0,A.p),n,new B.p(n,n,s,v,q,new B.a7(A.ax,A.aD,A.w,u,n,n),A.m),n,A.DA,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.ai)}}
C.agF.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.d,j=k.d,i=B.R(d).ax.a===A.de,h=(A.n.ao(this.c,3)&1)===0?A.aH:A.bj,g=B.o(20)
if(i)w=B.a90(h,20)
else{w=B.o(20)
v=B.ap(L.mx,A.d.gH(j),0.24)
v.toString
v=B.a([v,D.alM],x.O)
v=new B.p(l,l,B.K(A.d.gH(j).j(0.35),A.r,1),w,B.a([new B.ac(0,A.G,A.v.j(0.4),A.cC,12)],x.V),new B.a7(A.ax,A.aD,A.w,v,l,l),A.m)
w=v}v=x.p
u=B.a([],v)
for(t=k.e,s=x.V,r=x.O,q=0;q<3;++q){p=q===2?0:4
o=new B.aO(6,6)
if(i){n=B.ap(h,A.c,0.1)
n.toString
n=B.a([n,B.WK(h,!0)[1]],r)}else n=B.a([A.d.gH(j),A.d.gal(j)],r)
m=i?l:B.a([new B.ac(0,A.G,A.v.j(0.45),A.aba,0)],s)
u.push(B.q(l,B.V(t[q],A.c,l,l,l,11),A.f,l,l,new B.p(l,l,l,new B.bc(o,o,o,o),m,new B.a7(A.a5,A.a9,A.w,n,l,l),A.m),l,17,l,new B.Q(q*4,0,(2-q)*4,p),l,l,l,l))}u=B.w(u,A.l,l,A.e,A.P,0,A.p)
if(i)t=A.bA
else{t=B.ap(A.d.gH(j),A.d.gal(j),0.4)
t.toString}t=B.c(k.b,l,2,A.a2,l,l,l,B.l(l,l,t,l,l,l,l,l,l,l,l,10.5,l,l,A.u,l,1.2,!0,l,0.6,l,l,l,l,l,l),A.K,l,l)
return B.aE(!1,A.a3,!0,l,B.aN(!1,g,!0,B.eL(B.w(B.a([new B.a4(58,l,u,l),A.T,t,A.at,B.V(A.Ed,i?B.WK(h,!0)[1]:A.d.gH(j),l,l,l,18)],v),A.l,l,A.ba,A.i,0,A.p),l,w,l,A.DA,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.e,l,l,l,l,l,l,l),A.f,A.L,0,l,l,l,l,l,A.ai)}}
C.S8.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e,h=B.ap(A.d.gal(i),A.v,0.62)
h.toString
w=k.c
v=k.d
h=B.ao(-8,new B.bQ(new B.p(h,j,j,B.o(22),j,j,A.m),A.bn,j,j),j,j,2,2,8,j)
u=B.o(22)
t=k.y
s=x.V
r=B.a([new B.ac(0,A.G,A.v.j(0.55),A.KQ,26),new B.ac(-6,A.G,A.d.gH(i).j(0.1+0.4*t),A.J,30)],s)
q=B.o(22)
p=B.ap(A.d.gH(i),A.c,0.14)
p.toString
o=A.d.gH(i)
n=A.d.gal(i)
i=B.ap(A.d.gal(i),A.v,0.45)
i.toString
m=x.O
l=x.p
m=B.a([B.bS(0,new B.bQ(new B.p(j,j,j,j,j,new B.a7(A.ax,A.aD,A.w,B.a([p,o,n,i],m),D.dJ9,j),A.m),A.bn,j,j),0,0,0),B.ao(j,new B.bQ(new B.p(j,j,j,j,j,new B.a7(A.aY,A.b2,A.w,B.a([A.c.j(0.28),A.c.j(0)],m),j,j),A.m),A.bn,j,j),v*0.52,j,0,0,0,j)],l)
i=k.z
if(i>=0)m.push(B.bS(0,B.b5(j,j,j,new C.byl(i,j),A.az),0,0,0))
i=A.c.j(0.16)
p=B.K(A.c.j(0.5),A.r,1.4)
s=B.a([new B.ac(0,A.G,A.c.j(0.25*t),A.J,14)],s)
s=B.q(j,B.V(k.f,A.c,j,j,j,28),A.f,j,j,new B.p(i,j,p,j,s,j,A.a6),j,54,j,j,j,j,j,54)
p=B.a([B.c(k.r,j,j,j,j,j,j,D.fQf,j,j,j)],l)
i=k.w
if(i.length!==0)A.d.u(p,B.a([A.at,B.c(i,j,1,A.a2,j,j,j,B.l(j,j,A.c.j(0.78),j,j,j,j,j,j,j,j,12,j,j,A.a7,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],l))
p.push(A.FO)
p.push(B.q(j,j,A.f,j,j,new B.p(A.c.j(0.28),j,j,B.o(3),j,j,A.m),j,5,j,j,j,j,j,w*0.42))
m.push(new B.C(A.h5,B.A(B.a([s,A.eD,B.E(B.w(p,A.B,j,A.e,A.P,0,A.p),1)],l),A.l,j,A.e,A.i,0,j,j),j))
i=k.x
if(i>0)m.push(B.bS(0,new B.dj(!0,B.ej(j,A.v.j(A.h.D(i*0.6,0,0.7)),!0),j),0,0,0))
i=B.o(22)
m.push(B.bS(0,new B.dj(!0,new B.bQ(new B.p(j,j,B.K(A.c.j(0.3),A.r,1.2),i,j,j,A.m),A.bn,j,j),j),0,0,0))
return new B.a4(w,v,new B.am(A.a0,j,A.ac,A.f,B.a([h,B.bS(0,new B.bQ(new B.p(j,j,j,u,r,j,A.m),A.bn,B.bv(q,new B.am(A.a0,j,A.ac,A.t,m,j),A.ap),j),0,0,0)],l),j),j)}}
C.byl.prototype={
a6(d,e){var w,v,u,t,s=e.a,r=-s*0.4+s*1.8*this.b
s=r+s*0.28
w=-10+(e.b+20)
v=new B.a5(r,-10,s,w)
u=d.c
J.bs(u.save())
u.translate(v.gbE().a,v.gbE().b)
d.jB(0,0.35)
t=B.c1(A.J,(w- -10)*1.6,s-r)
$.U()
s=B.M()
s.san(new B.a7(A.a5,A.a9,A.w,B.a([A.L,A.c.j(0.3),A.L],x.O),null,null).aB(0,t))
d.aF(t,s)
u.restore()},
aE(d){return d.b!==this.b}}
C.bxT.prototype={
C(d){var w=null,v=B.o(22),u=B.a([D.bv4,D.akO],x.O),t=this.e,s=B.K(A.d.gH(t).j(0.4),A.r,1.2),r=B.a([new B.ac(0,A.G,A.v.j(0.5),A.ky,24)],x.V),q=B.o(22),p=A.d.gH(t)
return new B.a4(this.c,this.d,new B.bQ(new B.p(w,w,s,v,r,new B.a7(A.ax,A.aD,A.w,u,w,w),A.m),A.bn,B.bv(q,B.b5(B.at(B.V(A.j9,A.d.gH(t).j(0.7),w,w,w,34),w,w,w),w,w,new C.bfl(p,w),A.az),A.ap),w),w)}}
C.bfl.prototype={
a6(d,e){var w,v,u,t,s,r
$.U()
w=B.M()
v=this.b
w.r=v.j(0.09).gp(0)
w.c=1
for(u=e.a,t=e.b,s=0;s<u;s+=18)d.ag(new B.m(s,0),new B.m(s,t),w)
for(r=0;r<t;r+=18)d.ag(new B.m(0,r),new B.m(u,r),w)
u=e.en(A.J)
$.U()
t=B.M()
t.b=A.ae
t.c=1.4
t.r=v.j(0.35).gp(0)
d.P(u,30,t)},
aE(d){return!1}}
C.aLN.prototype={
R(){return new C.aLO(new B.cB(null,x.A),null,null)}}
C.aLO.prototype={
grm(){var w,v=this,u=v.d
if(u===$){w=B.br(null,D.bFT,null,1,null,v)
w.cV(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
gKL(){var w,v=this,u=v.e
if(u===$){w=B.br(null,A.fT,null,1,null,v)
w.fA(0,!0)
v.e!==$&&B.bF()
v.e=w
u=w}return u},
gaBD(){var w=this.r
return w===$?this.r=this.a.c.a:w},
gcgi(){var w=this.w
if(w===$){w=B.B(this.a.c.d,x.G)
this.w=w}return w},
gb0u(){var w=this.x
if(w===$){w=B.B(this.a.c.e,x.Z)
this.x=w}return w},
gb1i(){var w=this.y
if(w===$){w=B.B(this.a.c.f,x.N)
this.y=w}return w},
gbdx(){var w=this.z
if(w===$){w=B.B(this.a.c.r,x.N)
this.z=w}return w},
Y(){this.a5()
var w=this.grm()
w.dr()
w.e1$.K(0,this.gcHA())},
cHB(){var w,v,u,t,s,r,q,p=this,o=p.grm().x
o===$&&B.d()
if(o<p.ax){p.ax=0
p.ay=!1}if(p.at&&p.as&&p.ch<0){switch(p.gaBD().a){case 0:w=D.or
break
case 1:w=D.vZ
break
case 2:w=D.a7p
break
case 3:w=D.or
break
case 4:w=D.dtS
break
case 5:w=D.vZ
break
default:w=null}for(v=0;v<3;++v){u=w[v]
t=p.r
if(t===$){t=p.r=p.a.c.a
s=t}else s=t
if(t===D.afV)r=0.09
else r=s===D.afW?0.18:0.06
q=u+r
if(p.ax<q&&o>=q){G.dI(260+90*v,"",260,1.6,0.18,"tri")
u=D.chQ[v]
E.mT("bell",u+12,1000,0.55)}}if(!p.ay&&o>=0.55){p.ay=!0
C.Kq("bell",D.cqH,1400,0.35)}}p.ax=o},
t(){this.grm().t()
this.gKL().t()
this.bF_()},
a1p(){var w=this
w.grm().d7n(0,B.dy(0,0,0,A.h.S(11e3/w.Q),0,0))
w.l(new C.fkJ(w))},
cs5(){this.grm().bQ(0)
this.l(new C.fkI(this))},
a1o(){var w=0,v=B.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$a1o=B.e(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:if(r.ch>=0){w=1
break}j=$.aS.az$.x.h(0,r.f)
i=j==null?null:j.gbi()
if(!(i instanceof B.oF)||i.fy==null){w=1
break}h=r.as
j=r.grm()
j.bQ(0)
g=r.gKL()
g.bQ(0)
r.l(new C.fky(r))
f=i.ga0(0)
e=f.a
d=f.b
q=Math.min(3.5,1600/Math.max(e,d))
p=A.h.bb(e*q)
o=A.h.bb(d*q)
n=A.h.S(11/r.Q*20)
m=null
t=4
w=7
return B.b(E.ak7(24*q,20,new C.fkz(r,n,q,p,o),n,o,new C.fkA(r),p),$async$a1o)
case 7:l=a3
if(J.ab(l)===0){e=B.be("empty")
throw B.Y(e)}e=r.a.c
d=B.ag("[^a-z0-9]+",!0,!1,!1,!1)
k=B.aD(e.b.toLowerCase(),d,"_")
w=8
return B.b(E.aV_(l,k),$async$a1o)
case 8:m=a3?"Your scene is saved (a moving GIF).":"Could not save here. Try another browser."
t=2
w=6
break
case 4:t=3
a1=s.pop()
m="Could not make the GIF. Try again."
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new C.fkB(r))
g.fA(0,!0)
j.sp(0,0)
if(h)r.a1p()
r.c.M(x.q).f.T(B.b3(null,null,null,null,null,A.t,null,B.c(m,null,null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$a1o,v)},
aht(){var w=0,v=B.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$aht=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:m=x.cF
l=B.a([],m)
for(t=u.gb1i(),s=t.length,r=0;r<t.length;t.length===s||(0,B.I)(t),++r){q=t[r]
l.push(new B.au(new B.bd(q,A.bb,A.aP),$.ay()))}m=B.a([],m)
for(t=u.gbdx(),s=t.length,r=0;r<t.length;t.length===s||(0,B.I)(t),++r){p=t[r]
m.push(new B.au(new B.bd(p,A.bb,A.aP),$.ay()))}o=B.B(u.gb0u(),x.Z)
t=u.c
t.toString
w=2
return B.b(B.bW(L.mx,null,new C.fkH(u,l,m,o),t,!0,!0,!0,A.mi,!1,!1,x.H),$async$aht)
case 2:l=B.B(l,x.bO)
A.d.u(l,m)
m=l.length
r=0
for(;r<m;++r){n=l[r]
n.W$=$.ay()
n.V$=0}return B.h(null,v)}})
return B.i($async$aht,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gaBD(),e=h.a.c,d=e.b,a0=h.gcgi(),a1=new C.BB(f,d,e.c,a0,h.gb0u(),h.gb1i(),h.gbdx())
e=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
e.toString
f=x.p
w=B.a([B.aI(g,g,g,g,B.V(h.at?R.ol:A1.u6,A.ab,g,g,g,21),g,g,g,new C.fkR(h),g,g,g,g,"Sound",g),B.aI(g,g,g,g,D.c82,g,g,g,h.gcgk(),g,g,g,g,"Edit words and pictures",g),B.aI(g,g,g,g,I.pf,g,g,g,new C.fkS(h,a2),g,g,g,g,"Share",g)],f)
v=B.a([B.ca(h.gKL(),new C.fkT(h,a1),g),B.cg(new C.fkU(h,a1))],f)
u=h.as
t=u?h.gcs4():h.gcgn()
u=u?D.bXQ:A.u3
s=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
s.toString
t=B.A(B.a([B.aI(g,g,g,g,B.V(u,s,g,g,g,34),g,g,g,t,g,g,g,g,g,A.cp),B.E(B.ca(h.grm(),new C.fkV(h,a2,a1),g),1),B.aI(g,g,g,g,D.c45,g,g,g,new C.fkW(h),g,g,g,g,"Replay",A.cp)],f),A.l,g,A.e,A.i,0,g,g)
s=h.Q
u=A.h.a2(s,1)
r=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
r.toString
s=E.jj(r,u+"x","Speed",2.5,0.4,new C.fkX(h),s)
u=B.a([],f)
for(q=0;q<6;++q){p=D.dFT[q]
o=h.r
if(o===$)o=h.r=h.a.c.a
r=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
r.toString
u.push(new E.e8(p.b,o===p.a,new C.fkY(h,p),p.c,r,g))}r=B.a([],f)
for(n=x.G,q=0;q<10;++q){m=D.cie[q]
o=h.w
if(o===$){o=B.B(h.a.c.d,n)
h.w=o}l=A.d.gH(o).B(0,A.d.gH(m))?34:28
o=h.w
if(o===$){o=B.B(h.a.c.d,n)
h.w=o}k=A.d.gH(o).B(0,A.d.gH(m))?34:28
o=h.w
if(o===$){o=B.B(h.a.c.d,n)
h.w=o}j=A.d.gH(o).B(0,A.d.gH(m))?A.c:A.aS
o=h.w
if(o===$){o=B.B(h.a.c.d,n)
h.w=o}i=new B.ax(j,A.d.gH(o).B(0,A.d.gH(m))?2.5:1,A.r,-1)
r.push(B.aA(g,B.q(g,g,A.f,g,g,new B.p(g,g,new B.bE(i,i,i,i),g,g,new B.a7(A.ax,A.aD,A.w,m,g,g),A.a6),g,k,g,I.aoj,g,g,g,l),A.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new C.fkZ(h,m),g,g,g,g,g,g,!1,A.a4))}u=B.a([t,s,new E.fm(u,"STYLE",g),new E.fm(r,"THEME",g),A.aj],f)
t=h.ch
if(t>=0){s=B.o(6)
a0=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
a0.toString
u.push(new B.C(A.k_,B.w(B.a([B.bv(s,B.jM(A.bz,g,a0,8,g,t,g),A.ap),A.at,B.c("Making your GIF\u2026 "+A.h.S(h.ch*100)+"%",g,g,g,g,g,g,A.nG,g,g,g)],f),A.l,g,A.e,A.i,0,A.p),g))}else{f=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
f.toString
u.push(new B.a4(1/0,g,B.di(A.on,g,D.hqA,h.gcgj(),B.bp(f,g,g,g,A.v,g,A.kQ,g,g,g,g,g)),g))}return E.m5(e,w,"A scene that builds itself. Everything on it is yours to change.\n\nStyle switches how it builds: Fold, Flip, Rise, Assemble, Spin or Pop. Theme changes the colours. Edit lets you write your own words and pick your own pictures for the three slabs.\n\nDrag the timeline to scrub through it, change the speed, pause on any moment, and Share saves a picture of your scene.",new B.dU(new B.am(A.a0,g,A.b7,A.t,v,g),h.f),d,B.w(u,A.l,g,A.e,A.P,0,A.p))},
bH8(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=2;r>=0;--r){q=D.or[r]
p=A.h.D((1-A.ej.aC(0,A.h.D((a0-q)/(q+0.15-q),0,1)))*3.141592653589793/2,-0.1,1.5707963267948966)
o=A.h.D(p/1.5707963267948966,0,1)
q=D.or[r]
n=q+0.12
m=A.h.D((a0-n)/(q+0.2-n),0,1)
n=D.or[r]
q=n-0.01
q=A.h.D((a0-q)/(n+0.03-q),0,1)
n=B.dB()
l=n.a
l.$flags&2&&B.ak(l)
l[11]=0.0013
n.kd(p)
l=v[r]
k=u[r]
j=t[r]
i=D.or[r]
h=i+0.1
if(A.h.D((a0-h)/(i+0.3-h),0,1)>0){i=D.or[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)<1
i=h}else i=!1
if(i){i=D.or[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)
i=h}else i=-1
e.push(new B.cS(0,r*118,0,f,f,f,new B.kO(q,new B.jc(n,f,A.aY,!0,f,new C.S8(a2,112,w,l,k,j,o,m*s,i,f),f),f),f))}for(r=1;r<3;++r){v=D.or[r]
u=v-0.02
g=A.h.D((a0-u)/(v+0.1-u),0,1)
u=A.d.gH(w)
v=D.or[r]
t=v+0.12
e.push(new B.cS(0,r*118-3-2,0,f,f,4,new B.n6(new C.bwX(u,g,1-A.h.D((a0-t)/(v+0.22-t),0,1),f),f,A.az,f,f),f))}return new B.a4(a2,358,new B.am(A.a0,f,A.ac,A.f,e,f),f)},
bYv(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=0;r<3;++r){q=D.vZ[r]
p=A.rf.aC(0,A.h.D((a0-q)/(q+0.17-q),0,1))
o=(1-p)*3.141592653589793
n=1+Math.sin(p*3.141592653589793)*0.08
q=D.vZ[r]
m=q+0.15
l=A.h.D((a0-m)/(q+0.25-m),0,1)
m=D.vZ[r]
q=m-0.03
q=A.h.D((a0-q)/(m+0.01-q),0,1)
m=B.dB()
k=m.a
k.$flags&2&&B.ak(k)
k[11]=0.0011
m.kh(n,n,n,1)
m.fR(o)
if(o<1.5707963267948966){k=v[r]
j=u[r]
i=t[r]
h=Math.sin(o)
g=p>0.5&&p<1?(p-0.5)*2:-1
g=new C.S8(a2,108,w,k,j,i,h*0.5,l*s,g,f)
k=g}else{k=B.dB()
k.fR(3.141592653589793)
k=new B.jc(k,f,A.z,!0,f,new C.bxT(a2,108,w,f),f)}e.push(new B.cS(0,r*130,0,f,f,f,new B.kO(q,new B.jc(m,f,A.z,!0,f,k,f),f),f))}return new B.a4(a2,378,new B.am(A.a0,f,A.ac,A.f,e,f),f)},
cMR(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=Math.min(300,g*0.95),l=B.a([],x.n)
for(w=0;w<3;++w){v=D.a7p[w]
l.push(A.cn.aC(0,A.h.D((e-v)/(v+0.2-v),0,1)))}v=B.a([B.bS(0,B.b5(n,n,n,new C.bAt(d.d,l,D.aDN,m,C.bxk(e,0.4,0.62),f,C.bxk(e,0.45,0.7),n),A.az),0,0,0)],x.p)
for(u=d.e,t=g*0.23,s=m+36,w=0;w<3;++w){r=C.hte(g,w)
q=D.aDN[w]
p=l[w]
o=p>0.85?1:0
v.push(new B.cS(r,s-q*m*p+12,n,n,t,n,new B.kO(o,B.V(u[w],A.c,n,n,n,26),n),n))}for(l=m+52,u=d.f,w=0;w<3;++w){s=C.hte(g,w)
r=D.a7p[w]
q=r+0.15
v.push(new B.cS(s,l,n,n,t,n,new B.kO(A.h.D((e-q)/(r+0.25-q),0,1),B.c(u[w],n,n,n,n,n,n,A.XP,A.K,n,n),n),n))}return new B.a4(g,m+90,new B.am(A.a0,n,A.ac,A.f,v,n),n)},
bNB(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5*0.62,d=(1-A.cn.aC(0,C.bxk(a3,0.02,0.5)))*3.141592653589793*3+a3*1.6,a0=B.a([],x.p),a1=a2.d
a0.push(B.bS(0,B.at(B.dR(B.b5(f,f,f,new C.bwl(A.d.gH(a1),C.bxk(a3,0,0.2),a4,f),new B.aw(a5*0.95,70)),D.eFL),f,f,f),0,0,0))
w=B.a([],x.fT)
for(v=a2.e,u=a2.f,t=a2.r,s=0.5+0.5*a4,r=a3*3,q=0;q<3;++q){p=q*2*3.141592653589793/3+d
o=(Math.cos(p)+1)/2
n=Math.sin(p)
m=q*0.06
l=0.02+m
k=A.h.D((a3-l)/(0.12+m-l),0,1)
j=A.dS.aC(0,A.h.D((o-0.7)/0.3,0,1))
l=B.dB()
m=l.a
m.$flags&2&&B.ak(m)
m[11]=0.001
l.fR(-Math.sin(p)*0.7)
m=0.68+0.32*o
l.kh(m,m,m,1)
m=v[q]
i=u[q]
h=t[q]
g=j>0.5?A.h.F(r,1):-1
w.push(new B.y(o,new B.cS(0,0,0,0,f,f,new B.cq(A.z,f,f,new B.kO(k*(0.45+0.55*o),B.dR(new B.jc(l,f,A.z,!0,f,new C.S8(e,100,a1,m,i,h,1-o,j*s,g,f),f),new B.m(n*a5*0.34,-o*18)),f),f),f)))}A.d.aZ(w,new C.fkv())
A.d.u(a0,new B.O(w,new C.fkw(),x.fR))
return new B.a4(a5,330,new B.am(A.a0,f,A.ac,A.f,a0,f),f)},
cgh(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a4*0.86,a0=B.a([],x.p)
for(w=a1.d,v=a1.e,u=a1.f,t=a1.r,s=0.4+0.6*a3,r=d+120,q=0;q<3;++q){p=D.vZ[q]
o=A.h.D((a2-p)/(p+0.22-p),0,1)
n=A.n4.aC(0,o)
p=Math.sin(o*3.141592653589793*6)
m=D.vZ[q]
m=A.h.D((a2-m)/(m+0.02-m),0,1)
l=D.aFY[q]
k=B.dB()
k.nn(p*(1-o)*0.06)
p=Math.max(0.01,n)
k.kh(p,p,p,1)
p=v[q]
j=u[q]
i=t[q]
h=D.vZ[q]
g=h+0.1
g=A.h.D((a2-g)/(h+0.25-g),0,1)
h=o>0.6?(o-0.6)/0.4:-1
a0.push(new B.cS(0,0,0,0,e,e,new B.cq(A.z,e,e,new B.kO(m,B.dR(new B.jc(k,e,A.z,!0,e,new C.S8(d,92,w,p,j,i,0,g*s,h,e),e),new B.m(0,l)),e),e),e))
l=D.vZ[q]
h=l+0.02
f=A.h.D((a2-h)/(l+0.3-h),0,1)
if(f>0&&f<1)a0.push(new B.cS(0,0,0,0,e,e,new B.cq(A.z,e,e,B.dR(new B.n6(new C.bg1(w,f,q,e),e,new B.aw(r,212),e,e),new B.m(0,D.aFY[q])),e),e))}return new B.a4(a4,330,new B.am(A.a0,e,A.ac,A.f,a0,e),e)},
bK8(a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=b0*0.84,a5=[new B.m(-b0,-150),new B.m(b0,-40),D.eFQ],a6=B.a([],x.p)
for(w=a7.d,v=a7.e,u=a7.f,t=a7.r,s=0.4+0.6*a9,r=0;r<3;++r){q=D.or[r]
p=A.h.D((a8-q)/(q+0.2-q),0,1)
o=A.cn.aC(0,p)
q=D.aG7[r]
n=a5[r]
m=n.a
n=n.b
l=1-o
k=l*l
j=2*l*o
i=o*o
h=(r&1)===0?2.8:-2.8
g=D.or[r]
f=g+0.2
e=A.h.D((a8-f)/(g+0.3-f),0,1)
f=D.or[r]
g=f-0.01
g=A.h.D((a8-g)/(f+0.03-g),0,1)
f=B.dB()
d=f.a
d.$flags&2&&B.ak(d)
d[11]=0.001
f.nn(l*h+D.dyF[r]*o)
f.fR(l*0.9)
h=0.55+0.45*o
f.kh(h,h,h,1)
h=v[r]
d=u[r]
a0=t[r]
a1=p>0.7?(p-0.7)/0.3:-1
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cq(A.z,a3,a3,new B.kO(g,B.dR(new B.jc(f,a3,A.z,!0,a3,new C.S8(a4,96,w,h,d,a0,l*0.4,e*s,a1,a3),a3),new B.m(k*m+j*(m*0.35)+i*0,k*n+j*(n*0.2-90)+i*q)),a3),a3),a3))
q=D.or[r]
i=q+0.17
a2=A.h.D((a8-i)/(q+0.33-i),0,1)
if(a2>0&&a2<1){q=D.aG7[r]
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cq(A.z,a3,a3,B.dR(new B.n6(new C.bwn(A.d.gH(w),a2,a3),a3,new B.aw(a4,30),a3,a3),new B.m(0,q+48-4)),a3),a3))}}return new B.a4(b0,330,new B.am(A.a0,a3,A.ac,A.f,a6,a3),a3)}}
C.bwX.prototype={
a6(d,e){var w,v,u,t,s,r=this,q=r.c
if(q<=0||r.d<=0)return
w=e.a/2
v=w*q
u=new B.a5(w-v,0,w+v,e.b)
q=B.bx(u,A.hJ)
$.U()
t=B.M()
s=0.9*r.d
t.r=r.b.j(s).gp(0)
t.y=O.p4
d.aq(q,t)
t=B.bx(u,A.hJ)
q=B.M()
q.r=A.c.j(s).gp(0)
d.aq(t,q)},
aE(d){return d.c!==this.c||d.d!==this.d}}
C.bwl.prototype={
a6(d,e){var w,v,u=this.c,t=B.c1(e.en(A.J),e.b*u,e.a*u)
$.U()
u=B.M()
u.b=A.ae
u.c=10
w=this.b
u.r=w.j(0.12+0.1*this.d).gp(0)
u.y=Z.Q6
d.c5(t,u)
u=B.M()
u.b=A.ae
u.c=2.5
u.r=w.j(0.7).gp(0)
d.c5(t,u)
u=t.ct(-14)
v=B.M()
v.b=A.ae
v.c=1
v.r=w.j(0.3).gp(0)
d.c5(u,v)},
aE(d){return!0}}
C.bg1.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.en(A.J),h=this.c,g=A.cn.aC(0,h)
$.U()
w=B.M()
w.b=A.ae
v=1-h
w.c=5*v
u=this.b
w.r=A.d.gH(u).j(0.6*v).gp(0)
d.P(i,40+g*e.a*0.42,w)
t=new B.dZ()
t.cP(this.d*17+3)
for(w=40*h*h*3,s=i.a,r=i.b,h=1-h*0.6,q=0;q<26;++q){p=t.ah()*3.141592653589793*2
o=(40+t.ah()*110)*g
n=Math.cos(p)
m=Math.sin(p)
l=t.ah()
k=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j=(q&1)===0?A.d.gH(u):A.c
k.r=j.j(A.h.D(v,0,1)).gp(0)
d.P(new B.m(s+n*o*1.6,r+(m*o+w)),(2+l*3)*h,k)}},
aE(d){return!0}}
C.bwn.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o=e.en(A.J)
for(w=e.a,v=e.b,u=this.b,t=this.c,s=0;s<2;++s){r=A.h.D(t-s*0.18,0,1)
if(r<=0)continue
q=B.c1(o,v*(0.3+r*0.9),w*(0.5+r*0.7))
$.U()
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.b=A.ae
p.c=2
p.r=u.j((1-r)*0.7).gp(0)
d.c5(q,p)}},
aE(d){return d.c!==this.c}}
C.bAt.prototype={
a6(d1,d2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=null,c2=c0.e,c3=c2+36,c4=d2.a,c5=c4*0.23,c6=c5*0.34,c7=c6*0.85,c8=-c6*0.5,c9=c3-4,d0=new B.a5(0,c9,0+c4,c9+60)
$.U()
c9=B.M()
w=c0.b
v=x.O
c9.san(new B.a7(A.aY,A.b2,A.w,B.a([A.d.gH(w).j(0.18),A.L],v),c1,c1).aB(0,d0))
d1.aF(d0,c9)
c9=B.M()
c9.r=A.c.j(0.18).gp(0)
c9.c=1
d1.ag(new B.m(0,c3),new B.m(c4,c3),c9)
for(c9=c0.w,u=c9>0,t=(c5-16)/3,s=t-5,r=0.6+0.3*c0.r,q=c0.f,p=c3-14,o=x.v,n=c3+c8,m=c0.d,l=c3-6,k=c5+c7+8,j=l+16,i=c0.c,h=c9<1,g=d1.c,f=0;f<3;++f){e=i[f]
if(e<=0)continue
d=C.hte(c4,f)
a0=m[f]*c2*e
a1=d-4
a2=$.U()
a3=new B.ar(A.V,A.S,A.X,A.Y,A.W)
a3.r=A.v.j(0.5).gp(0)
a3.y=A.nq
d1.c5(new B.a5(a1,l,a1+k,j),a3)
a3=c3-a0
a1=d+c5
a4=new B.a5(d,a3,a1,a3+a0)
a5=new B.ar(A.V,A.S,A.X,A.Y,A.W)
a6=B.ap(A.d.gH(w),A.c,0.1)
a6.toString
a5.san(new B.a7(A.aY,A.b2,A.w,B.a([a6,A.d.gal(w)],v),c1,c1).aB(0,a4))
d1.aF(a4,a5)
a2=a2.r
a5=B.a([],o)
a7=new B.aK(a2,A.ak,c1,c1,a5)
a5.push(new B.b0(a1,a3))
a7.ac()
a6=a1+c7
a8=a3+c8
a9=new B.aq(a6,a8)
a5.push(a9)
b0=a7.f
if(b0!=null)a9.aj(b0)
a7.ac()
a9=new B.aq(a6,n)
a5.push(a9)
b0=a7.f
if(b0!=null)a9.aj(b0)
a7.ac()
a9=new B.aq(a1,c3)
a5.push(a9)
b0=a7.f
if(b0!=null)a9.aj(b0)
a7.ac()
a9=new B.bA()
a5.push(a9)
a5=a7.f
if(a5!=null)a9.aj(a5)
a7.ac()
a5=new B.ar(A.V,A.S,A.X,A.Y,A.W)
a5.r=B.ap(A.d.gal(w),A.v,0.5).gp(0)
d1.ae(a7,a5)
a5=B.a([],o)
b1=new B.aK(a2,A.ak,c1,c1,a5)
a5.push(new B.b0(d,a3))
b1.ac()
a2=new B.aq(d+c7,a8)
a5.push(a2)
a9=b1.f
if(a9!=null)a2.aj(a9)
b1.ac()
a2=new B.aq(a6,a8)
a5.push(a2)
a6=b1.f
if(a6!=null)a2.aj(a6)
b1.ac()
a2=new B.aq(a1,a3)
a5.push(a2)
a6=b1.f
if(a6!=null)a2.aj(a6)
b1.ac()
a2=new B.bA()
a5.push(a2)
a5=b1.f
if(a5!=null)a2.aj(a5)
b1.ac()
a2=new B.ar(A.V,A.S,A.X,A.Y,A.W)
a2.r=B.ap(A.d.gH(w),A.c,0.45).gp(0)
d1.ae(b1,a2)
b2=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b2.b=A.ae
b2.c=1
b2.r=A.c.j(0.28).gp(0)
d1.aF(a4,b2)
d1.ae(a7,b2)
d1.ae(b1,b2)
b3=A.h.bb(a0/22)
for(a2=a3+6,a3=d+8,a5=q*b3*1.3,b4=0;b4<b3;++b4){b5=a5>b3-b4-1
for(a6=p-b4*22-12,a8=a6<a2,a9=a6+10,b6=0;b6<3;++b6){b7=a3+b6*t
if(a8)continue
b0=B.bx(new B.a5(b7,a6,b7+s,a9),A.hJ)
$.U()
b8=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b8.r=(b5?A.c.j(r):A.v.j(0.22)).gp(0)
d1.aq(b0,b8)}}if(u&&h){a2=c3-a0*c9-14
b9=new B.a5(d,a2,a1,a2+28)
J.bs(g.save())
g.clipRect(B.hF(a4),$.lf()[1],!0)
$.U()
a2=new B.ar(A.V,A.S,A.X,A.Y,A.W)
a2.san(new B.a7(A.aY,A.b2,A.w,B.a([A.L,A.c.j(0.4),A.L],v),c1,c1).aB(0,b9))
d1.aF(b9,a2)
g.restore()}}},
aE(d){return!0}}
C.aRC.prototype={
b_(){this.b9()
this.b6()
this.dU()},
t(){var w=this,v=w.bf$
if(v!=null)v.a8(0,w.gdP())
w.bf$=null
w.a4()}}
C.a3_.prototype={
a9(){return"_Role."+this.b}}
C.qV.prototype={}
C.rF.prototype={}
C.DG.prototype={}
C.a0S.prototype={}
C.ahF.prototype={}
C.a3c.prototype={
ga0(d){return this.d}}
C.DR.prototype={}
C.aet.prototype={}
C.aeL.prototype={}
C.agJ.prototype={}
C.bmL.prototype={
a5R(d,e,f,g,h){var w=this
if(!w.db||w.ax-w.dx<35)return
w.dx=w.ax
G.dI(d,"",e,g,h,f)},
beG(d,e,f){return this.a5R(d,e,f,0,0.55)},
aGC(d,e,f,g){return this.a5R(d,e,f,0,g)},
beH(d,e,f,g){return this.a5R(d,e,f,g,0.55)},
a7(d){var w=this
w.a.a7(0)
A.d.a7(w.b)
A.d.a7(w.c)
A.d.a7(w.d)
A.d.a7(w.e)
A.d.a7(w.f)
A.d.a7(w.r)
A.d.a7(w.w)
A.d.a7(w.x)
w.y.a7(0)
w.Q.a7(0)
w.as.a7(0)
w.b4()},
anM(d,e,f,g){var w="n"+this.ay++,v=new C.rF(w,e,f,g)
this.a.n(0,w,v)
this.b4()
return v},
tO(d,e,f){return this.anM(0,e,f,0)},
U(d,e){var w=this
w.a.U(0,e)
A.d.bt(w.b,new C.dy0(e))
A.d.bt(w.c,new C.dy1(e))
w.b4()},
biD(d,e){var w,v,u
if(d===e)return!1
w=this.a
v=w.h(0,e)
u=w.h(0,d)
if(v==null||u==null)return!1
if(D.nx.h(0,v.b).c===D.yK)return!1
w=this.b
if(A.d.aR(w,new C.dxY(d,e)))return!1
w.push(new C.DG(d,e))
this.b4()
return!0},
c7M(d){var w
if(d.b==="beat")return D.cqT[A.n.F(d.d,4)]
w=this.at
switch(A.n.F(d.d,3)){case 1:return 350+w.aw(500)
case 2:return 1400+w.aw(2200)
default:return 450+w.aw(2000)}},
aKf(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="tri",h="sine",g=j.a.h(0,d)
if(g==null)return
j.y.n(0,d,j.ax)
w=j.z
v=w.h(0,d)
w.n(0,d,(v==null?0:v)+1)
u=g.c
w=g.d
v=A.n.F(w,6)
t=D.aGp[v]
s=!0
switch(g.b){case"light":w=j.f
w.push(new C.DR(u,t,j.ax,90))
w.push(new C.DR(u,A.c,j.ax,50))
for(w=j.at,v=j.e,r=0;r<12;++r){q=w.ah()*3.141592653589793*2
v.push(new C.a3c(u,new B.m(Math.cos(q)*110,Math.sin(q)*110),t,4,600,j.ax))}j.beG(261.63*Math.pow(2,([0,4,7,12,16,19][A.n.F(g.d,6)]+12)/12),220,i)
break
case"burst":for(w=j.at,v=j.e,r=0;r<70;++r){q=w.ah()*3.141592653589793*2
p=100+w.ah()*320
o=Math.cos(q)
n=Math.sin(q)
m=B.ap(t,A.c,w.ah()*0.5)
m.toString
v.push(new C.a3c(u,new B.m(o*p,n*p),m,3+w.ah()*4.5,1000+w.aw(700),j.ax))}j.f.push(new C.DR(u,t,j.ax,120))
j.aGC(120,200,"noise",0.5)
j.beG(261.63*Math.pow(2,([7,12,16,19][w.aw(4)]+12)/12),260,i)
break
case"ripple":w=j.f
w.push(new C.DR(u,t,j.ax,230))
w.push(new C.DR(u,t,j.ax+160,160))
w.push(new C.DR(u,t,j.ax+320,100))
j.beH(180+j.at.aw(80),330,h,0.6)
break
case"ball":w=j.at
j.r.push(new C.aet(u,new B.m((w.ah()-0.5)*220,-260-w.ah()*180),t,j.ax))
j.beH(300+w.aw(300),110,h,0.8)
break
case"comet":w=j.at
q=w.ah()*3.141592653589793*2
j.w.push(new C.aeL(u,u.a_(0,new B.m(Math.cos(q),Math.sin(q)).aI(0,260+w.ah()*200)),t,j.ax))
j.a5R(380,400,i,2,0.4)
break
case"shake":j.ch=j.ax+450
B.h_()
j.a5R(70,260,h,0.5,0.9)
break
case"pop":j.x.push(new C.agJ(u,D.aFK[v],t,j.ax))
j.aGC(261.63*Math.pow(2,([0,5,9,12][j.at.aw(4)]+12)/12),150,"square",0.35)
break
case"wash":j.cx=t
j.CW=j.ax+800
j.aGC(261.63*Math.pow(2,0)+40,420,i,0.4)
break
case"echo":l=D.cmX[A.n.F(w,3)]
for(k=1;k<=3;++k)j.cCt(d,j.ax+l*k,!0)
break
case"delay":for(w=A.d.gad(j.b),v=new B.eu(w,new C.dxZ(d));v.A();)j.aF3(w.gO(0),j.ax+D.czs[A.n.F(g.d,4)])
s=!1
break
case"toggle":w=j.as
v=w.h(0,d)
k=(v==null?0:v)+1
w.n(0,d,k)
s=(k&1)===1
break
case"count3":w=j.as
v=w.h(0,d)
k=(v==null?0:v)+1
w.n(0,d,k)
s=k%3===0
break
case"chance":s=j.at.aw(100)<D.cQZ[A.n.F(g.d,3)]
break
default:break}if(s)for(w=A.d.gad(j.b),v=new B.eu(w,new C.dy_(d));v.A();)j.aF3(w.gO(0),j.ax)
w=j.e
v=w.length
if(v>700)A.d.yq(w,0,v-700)},
cCt(d,e,f){var w=this.c
if(w.length>260)return
w.push(new C.a0S(e,"~"+d))},
aF3(d,e){var w,v,u=this.c
if(u.length>260)return
w=e+260
v=d.b
this.d.push(new C.ahF(d.a,v,e,w))
u.push(new C.a0S(w,v))},
a9C(d){var w,v,u,t,s,r,q,p,o=this
o.ax=d
w=o.a
v=B.a3(w).k("bb<2>")
w=B.B(new B.bb(w,v),v.k("L.E"))
v=w.length
u=o.Q
t=0
for(;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
r=s.b
if(r!=="beat"&&r!=="dice")continue
r=s.a
q=u.h(0,r)
if(q==null)u.n(0,r,o.ax+300)
else if(o.ax>=q){o.aKf(r)
u.n(0,r,o.ax+o.c7M(s))}}w=o.c
v=B.T(w).k("X<1>")
q=B.B(new B.X(w,new C.dy2(o),v),v.k("L.E"))
if(q.length!==0){A.d.bt(w,new C.dy3(o))
for(w=q.length,v=o.b,t=0;t<q.length;q.length===w||(0,B.I)(q),++t){u=q[t].b
if(A.a.X(u,"~")){p=A.a.aW(u,1)
for(u=A.d.gad(v),r=new B.eu(u,new C.dy4(p));r.A();)o.aF3(u.gO(0),o.ax)}else o.aKf(u)}}A.d.bt(o.d,new C.dy5(o))
A.d.bt(o.e,new C.dy6(o))
A.d.bt(o.f,new C.dy7(o))
A.d.bt(o.w,new C.dy8(o))
A.d.bt(o.x,new C.dy9(o))
A.d.bt(o.r,new C.dya(o))
o.b4()},
wp(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(w=j.e,v=w.length,u=1-1.6*e,t=120*e,s=0;s<v;++s){r=w[s]
q=r.a
p=r.b
o=p.a
p=p.b
r.a=new B.m(q.a+o*e,q.b+p*e)
r.b=new B.m(o*u,p*u+t)}n=j.cy.b-8
for(w=j.r,v=w.length,u=900*e,s=0;s<v;++s){m=w[s]
t=m.b
q=t.a
t=t.b+u
p=m.b=new B.m(q,t)
o=m.a
l=o.a+q*e
o=o.b+t*e
k=m.a=new B.m(l,o)
if(o>n){p=m.a=new B.m(l,n)
t=m.b=new B.m(q*0.9,-t*0.62)
q=p}else{q=k
t=p}q=q.a
if(q<10||q>j.cy.a-10)m.b=new B.m(-t.a*0.8,t.b)}},
ak(){var w,v,u,t,s,r,q,p,o,n,m=this.cy,l=m.a
if(l<=0)l=1
w=m.b
if(w<=0)w=1
m=B.a([],x.B)
for(v=this.a,v=new B.dz(v,v.r,v.e),u=x.N,t=x.K;v.A();){s=v.d
r=s.a
q=s.b
p=s.c
m.push(B.J(["id",r,"k",q,"x",p.a/l,"y",p.b/w,"p",s.d],u,t))}v=B.a([],x.E)
for(t=this.b,s=t.length,r=x.s,o=0;o<t.length;t.length===s||(0,B.I)(t),++o){n=t[o]
v.push(B.a([n.a,n.b],r))}return A.R.ar(B.J(["nodes",m,"edges",v],u,x.ew),null)},
VX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
try{w=x.P.a(A.R.aM(0,d,null))
k.a7(0)
for(o=x.j,n=J.aL(o.a(J.t(w,"nodes"))),m=k.a;n.A();){v=n.gO(n)
u=B.v(J.t(v,"k"))
if(!D.nx.am(0,u))continue
t=B.v(J.t(v,"id"))
m.n(0,t,new C.rF(t,u,new B.m(B.d6(J.t(v,"x"))*k.cy.a,B.d6(J.t(v,"y"))*k.cy.b),A.h.L(B.d6(J.t(v,"p")))))
s=B.c9(B.aD(t,"n",""),null)
if(s!=null&&s>=k.ay)k.ay=s+1}for(o=J.aL(o.a(J.t(w,"edges"))),n=k.b;o.A();){r=o.gO(o)
q=B.v(J.t(r,0))
p=B.v(J.t(r,1))
if(m.am(0,q)&&m.am(0,p))n.push(new C.DG(q,p))}k.b4()
return!0}catch(l){return!1}},
d1E(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a7(0)
w=B.a([],x.s)
for(v=e.length,u=l.a,t=0;t<v;++t){s=e[t].a
r=s[0]
q=s[1]
p=l.cy
o=s[2]
s=s[3]
n="n"+l.ay++
u.n(0,n,new C.rF(n,r,new B.m(q*p.a,o*p.b),s))
l.b4()
w.push(n)}for(v=f.length,t=0;t<v;++t){m=f[t]
l.biD(w[m.a],w[m.b])}},
ga0(d){return this.cy}}
C.Hk.prototype={}
C.Yf.prototype={
R(){var w=x.N,v=B.a([],x.eW),u=B.a([],x.fY),t=B.a([],x.fr),s=B.a([],x.e4),r=B.a([],x.cd),q=B.a([],x.a_),p=B.a([],x.ba),o=B.a([],x.ac),n=x.S
return new C.aIB(new C.bmL(B.S(w,x.f3),v,u,t,s,r,q,p,o,B.S(w,n),B.S(w,n),B.S(w,n),B.S(w,n),A.cX,A.L,A.az,$.ay()),A.bG,A.J,A.J,A.M,null,null)}}
C.aIB.prototype={
afN(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$afN=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=B
m=J
w=6
return B.b(B.aB(),$async$afN)
case 6:q=n.kn(m.t(e.a,"ngmy_core_lab_coach_v1"))
r=q===!0
if(!r&&s.c!=null)s.l(new C.eHr(s))
u=1
w=5
break
case 3:u=2
o=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$afN,v)},
acE(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$acE=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.l(new C.eHg(s))
u=3
w=6
return B.b(B.aB(),$async$acE)
case 6:e.aA("Bool","ngmy_core_lab_coach_v1",!0)
u=1
w=5
break
case 3:u=2
q=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$acE,v)},
bTL(){var w,v,u,t,s,r,q,p=this,o=p.d,n=o.a
o=o.b
w=B.a3(n).k("bb<2>")
v=""+n.a+"|"+o.length+"|"+new B.bb(n,w).cI(0,0,new C.eHi())+"|"+A.d.cI(o,0,new C.eHj())
if(v===p.ch)return p.CW
u=new C.eHm()
t=x.s
s=B.a([],t)
r=new C.eHn(p,s,u)
for(n=new B.bb(n,w).gad(0),w=new B.eu(n,new C.eHk());w.A();){q=n.gO(0)
if(!A.d.aR(o,new C.eHl(q)))s.push(B.v(u.$1(q))+"  \u2192  (not connected: drag from its right dot)")
else r.$3(q,B.a([u.$1(q)],t),0)}p.ch=v
return p.CW=B.cD(s,0,B.dw(5,"count",x.S),x.N).d7(0)},
Y(){var w,v=this
v.a5()
v.afN()
v.d.db=v.ay
w=v.qs(new C.eHR(v))
w.fX(0)
v.e!==$&&B.aV()
v.e=w},
t(){var w=this,v=w.as
if(v!=null)v.a3(0)
v=w.e
v===$&&B.d()
v.t()
v=w.d
v.W$=$.ay()
v.V$=0
w.bE0()},
afi(d){return this.c7c(d)},
c7c(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$afi=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=s.d
o.cy=d
s.w=!0
r=!1
u=3
m=B
l=J
w=6
return B.b(B.aB(),$async$afi)
case 6:q=m.aX(l.t(f.a,"ngmy_core_reaction_lab_v1"))
if(q!=null&&q.length!==0)r=o.VX(q)
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:if(!r||o.a.a===0)s.b1L(A.d.gH(D.aF9))
if(s.c!=null)s.l(new C.eHq())
return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$afi,v)},
b1L(d){this.d.d1E(0,d.c,d.d)
this.FP()},
FP(){var w=this.as
if(w!=null)w.a3(0)
this.as=B.cE(A.m7,new C.eHc(this))},
aBE(d){var w,v,u,t,s=this.d.a,r=B.a3(s).k("bb<2>")
s=B.B(new B.bb(s,r),r.k("L.E"))
r=B.T(s).k("d9<1>")
s=new B.d9(s,r)
s=new B.bP(s,s.gI(0),r.k("bP<aj.E>"))
w=d.a
r=r.k("aj.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
cpY(d){var w,v,u,t,s,r=this.d.a,q=B.a3(r).k("bb<2>")
r=B.B(new B.bb(r,q),q.k("L.E"))
q=B.T(r).k("d9<1>")
r=new B.d9(r,q)
r=new B.bP(r,r.gI(0),q.k("bP<aj.E>"))
w=d.a
v=d.b
q=q.k("aj.E")
while(r.A()){u=r.d
if(u==null)u=q.a(u)
t=u.c
s=w-(t.a+36)
t=v-(t.b+0)
if(Math.sqrt(s*s+t*t)<=24)return u.a}return null},
c70(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.d.a,w=new B.dz(w,w.r,w.e),v=d.a,u=d.b,t=null,s=46;w.A();){r=w.d
if(D.nx.h(0,r.b).c===D.yK)continue
q=r.c
p=v-(q.a-36)
q=u-q.b
q=Math.sqrt(p*p+q*q)
p=r.c
o=v-p.a
p=u-p.b
n=Math.min(q,Math.sqrt(o*o+p*p))
if(n<s){t=r.a
s=n}}return t},
cgq(d){var w,v,u,t,s,r,q,p,o,n,m
for(w=this.d,v=w.b,u=d.a,t=d.b,w=w.a,s=0;s<v.length;++s){r=v[s]
q=w.h(0,r.a)
p=w.h(0,r.b)
if(q==null||p==null)continue
for(o=0;o<=24;++o){n=q.c
m=p.c
m=C.hTy(new B.m(n.a+36,n.b+0),new B.m(m.a-36,m.b),o/24)
n=m.a-u
m=m.b-t
if(Math.sqrt(n*n+m*m)<15)return s}}return null},
cKs(d){var w,v,u,t,s,r,q=this,p=q.aBE(d)
if(p!=null){w=q.d
v=w.a.h(0,p)
v.toString
B.f2()
u=v.b
if(u==="button"){w.aKf(p)
return}if(q.r)return
t=D.nx.h(0,u)
s=t.e.length
if(!(s!==0))if(t.c===D.t6)s=6
else s=1
v.d=A.n.F(v.d+1,s)
w.b4()
q.FP()
return}if(q.r)return
r=q.cgq(d)
if(r!=null){w=q.d
A.d.cO(w.b,r)
w.b4()
q.FP()}},
crm(d){var w,v,u=this
if(u.r)return
u.at=!1
w=u.cpY(d)
if(w!=null){u.z=w
u.Q=d
return}v=u.aBE(d)
if(v!=null){u.x=v
u.y=u.d.a.h(0,v).c.aH(0,d)}},
crn(d){var w,v,u,t,s=this
if(s.z!=null){s.Q=d
s.d.b4()}else{w=s.x
if(w!=null){v=s.d
u=v.a.h(0,w)
if(u==null)return
t=v.cy
u.c=new B.m(A.h.D(d.a+s.y.a,46,t.a-46),A.h.D(d.b+s.y.b,46,t.b-60))
s.at=!0
v.b4()}}},
b7q(){var w,v,u=this
if(u.z!=null){w=u.c70(u.Q)
if(w!=null){v=u.z
v.toString
v=u.d.biD(v,w)}else v=!1
if(v){B.kt()
u.FP()}u.z=null
u.d.b4()}else if(u.x!=null){if(u.at)u.FP()
u.x=null}},
ag2(d){return this.cam(d)},
cam(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p
var $async$ag2=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.r){w=1
break}s=t.aBE(d)
if(s==null){w=1
break}r=t.d
q=r.a.h(0,s)
q.toString
B.jL()
p=t.c
p.toString
w=3
return B.b(B.bW(L.mx,null,new C.eHt(q),p,!0,!0,!1,A.mi,!1,!1,x.y),$async$ag2)
case 3:if(f===!0){r.U(0,s)
t.FP()}case 1:return B.h(u,v)}})
return B.i($async$ag2,v)},
cgo(d){var w,v,u
if(!this.w)return
w=this.d
v=w.cy
u=w.at
w.tO(0,d,new B.m(v.a*(0.25+u.ah()*0.5),v.b*(0.2+u.ah()*0.55)))
B.f2()
this.FP()},
akf(){var w=0,v=B.j(x.H),u=this,t,s
var $async$akf=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return B.b(B.bW(L.mx,null,new C.eHv(),s,!0,!0,!0,A.mi,!1,!1,x.es),$async$akf)
case 2:t=e
if(t!=null)u.b1L(t)
return B.h(null,v)}})
return B.i($async$akf,v)},
ahu(d){var w=0,v=B.j(x.H),u=this,t
var $async$ahu=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cf(null,null,!0,null,new C.eHf(),t,null,!0,!0,x.y),$async$ahu)
case 2:if(f===!0){u.d.a7(0)
u.FP()}return B.h(null,v)}})
return B.i($async$ahu,v)},
C(d){var w=this,v=null,u=B.a([B.ali(w.r?new B.bK(A.a5,v,v,new B.C(A.Ie,B.hC(D.c1O,D.h7y,new C.eHP(w),v),v),v):w.cgr(),A.b0,A.iw),B.E(B.cg(new C.eHQ(w)),1)],x.p)
if(!w.r)u.push(w.cF3())
return B.c5(v,A.c7,B.bl(!0,B.w(u,A.l,v,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!0),v,!1,!1,v,v)},
bPm(){var w=null,v=new C.eHh(),u=A.v.j(0.7),t=B.o(26),s=B.K(A.bv.j(0.5),A.r,1)
return B.bS(0,B.ej(B.at(B.q(w,B.cb(B.w(B.a([D.hjl,A.at,D.hrn,A.aA,v.$4(A.mJ,A.bv,"1. Something starts it","Clock sends a signal on its own. Button sends one when you tap it. Dice sends them at random."),v.$4(V.E9,A.cx,"2. Something can change it","Delay holds it back. Echo repeats it. Every 3rd and Chance let only some through."),v.$4(A.kp,A.c9,"3. Something shows it","Burst, Ripple, Light, Ball, Comet, Shake, Pop and Wash are the reactions you see and hear."),v.$4(F.QX,A.by,"4. You connect them","Drag from the right dot of one part to the left dot of the next. Tap a wire to cut it, tap a part to change its setting, press and hold a part to remove it."),D.hqD,new B.bK(A.a9,w,w,B.bG(!1,D.hgm,w,w,!0,w,w,w,this.gbPf(),w,w),w)],x.p),A.B,w,A.e,A.P,0,A.p),A.t,w,A.y,w,w,w,w,w,A.ah),A.f,w,A.Np,new B.p(L.mx,w,s,t,w,w,A.m),w,w,w,A.f8,A9.apG,w,w,w),w,w,w),u,!0),0,0,0)},
cgr(){var w=this,v=null,u=B.aI(v,v,v,v,Aq.nv,v,v,v,new C.eHB(w),v,v,v,v,v,v),t=w.ac4(A.E1,"How it works",new C.eHC(w),!0),s=w.ay?R.ol:A1.u6
return new B.C(D.bMU,B.A(B.a([u,D.bOy,t,w.ac4(s,"Sound",new C.eHD(w),!0),w.ac4(A.ec,"Ideas",w.gcvf(),!0),w.ac4(I.xu,"Clear",w.gcgp(w),!0),w.aTf(A.fV,"Show",new C.eHE(w),!0,!0)],x.p),A.l,v,A.e,A.i,0,v,v),v)},
aTf(d,e,f,g,h){var w=null,v=h?A.bv:A.c.j(0.08),u=B.o(14),t=B.o(14),s=B.a([B.V(d,h?A.v:A.c,w,w,w,20)],x.p)
return new B.C(Al.xm,B.aE(!1,A.a3,!0,u,B.aN(!1,t,!0,B.fJ(new B.C(new B.Q(8,8,8,8),B.A(s,A.l,w,A.e,A.P,0,w,w),w),w,e,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),A.f,v,0,w,w,w,w,w,A.ai),w)},
ac4(d,e,f,g){return this.aTf(d,e,f,g,!1)},
cF3(){var w=null,v=new C.eHx(this),u=A.c.j(0.08)
return B.q(w,B.cb(B.A(B.a([v.$2("START",D.yK),v.$2("CHANGE",D.Gm),v.$2("REACT",D.t6)],x.p),A.B,w,A.e,A.i,0,w,w),A.t,w,A.y,w,w,w,w,w,A.aJ),A.f,w,w,new B.p(L.CS,w,new B.bE(new B.ax(u,1,A.r,-1),A.a1,A.a1,A.a1),w,w,w,A.m),w,w,w,w,D.bHO,w,w,w)},
cF4(d){var w,v,u,t,s=null,r=D.nx.h(0,d)
r.toString
w=B.o(14)
v=r.d
u=B.a([v.j(0.32),v.j(0.1)],x.O)
t=B.K(v.j(0.5),A.r,1)
return new B.C(A.eW,B.aA(s,B.q(s,B.w(B.a([B.V(r.b,v,s,s,s,22),A.cR,B.c(r.a,s,1,A.a2,s,s,s,D.b_h,s,s,s)],x.p),A.l,s,A.e,A.P,0,A.p),A.f,s,s,new B.p(s,s,t,w,s,new B.a7(A.aY,A.b2,A.w,u,s,s),A.m),s,s,s,s,A.hD,s,s,62),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.eHw(this,d),s,s,s,s,s,s,!1,A.a4),s)}}
C.bmM.prototype={
a6(b7,b8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=b2.b,b5=b4.ax,b6=b7.c
J.bs(b6.save())
w=b4.ch
if(b5<w){v=(w-b5)/380
b6.translate(Math.sin(b5*0.09)*9*v,Math.cos(b5*0.13)*7*v)}$.U()
u=B.M()
u.r=A.c.j(0.05).gp(0)
for(w=b8.b,t=b8.a,s=20;s<w;s+=28)for(r=14;r<t;r+=28)b7.P(new B.m(r,s),1,u)
q=b4.CW
if(b5<q){$.U()
p=B.M()
p.r=b4.cx.j(0.4*((q-b5)/800)).gp(0)
b7.aF(new B.a5(0,0,0+t,0+w),p)}for(w=b4.b,t=w.length,q=x.O,p=x.v,o=b4.a,n=0;n<w.length;w.length===t||(0,B.I)(w),++n){m=w[n]
l=o.h(0,m.a)
k=o.h(0,m.b)
if(l==null||k==null)continue
j=l.c
i=j.a+36
j=j.b+0
h=k.c
g=h.a-36
h=h.b
f=$.U()
e=B.a([],p)
d=new B.aK(f.r,A.ak,b3,b3,e)
e.push(new B.b0(i,j))
d.ac()
a0=Math.max(40,Math.abs(g-i)*0.5)
f=new B.i8(i+a0,j,g-a0,h,g,h)
e.push(f)
e=d.f
if(e!=null)f.aj(e)
d.ac()
a1=D.nx.h(0,l.b).d
a2=D.nx.h(0,k.b).d
f=new B.ar(A.V,A.S,A.X,A.Y,A.W)
f.b=A.ae
f.c=3
f.d=A.bH
e=B.a([a1.j(0.55),a2.j(0.55)],q)
h=B.rq(new B.m(i,j),new B.m(g,h))
f.san(new B.a7(A.a5,A.a9,A.w,e,b3,b3).aB(0,new B.a5(h.a-2,h.b-2,h.c+2,h.d+2)))
b7.ae(d,f)}for(w=b4.d,t=w.length,n=0;n<w.length;w.length===t||(0,B.I)(w),++n){a3=w[n]
l=o.h(0,a3.a)
k=o.h(0,a3.b)
if(l==null||k==null)continue
j=a3.c
a4=A.h.D((b5-j)/(a3.d-j),0,1)
j=l.c
i=k.c
a5=C.hTy(new B.m(j.a+36,j.b+0),new B.m(i.a-36,i.b),a4)
$.U()
i=new B.ar(A.V,A.S,A.X,A.Y,A.W)
i.r=A.c.j(0.35).gp(0)
i.y=O.p4
b7.P(a5,8,i)
i=new B.ar(A.V,A.S,A.X,A.Y,A.W)
i.r=A.c.gp(0)
b7.P(a5,4,i)}a6=b2.d.$0()
if(a6!=null&&o.h(0,a6)!=null){a7=o.h(0,a6).c.a_(0,D.KU)
a8=b2.e.$0()
w=a8.a
t=a7.a
a0=Math.max(40,Math.abs(w-t)*0.5)
d=new B.aK($.U().r,A.ak,b3,b3,B.a([],p))
p=a7.b
d.E(new B.b0(t,p))
j=a8.b
d.E(new B.i8(t+a0,p,w-a0,j,w,j))
j=B.M()
j.b=A.ae
j.c=3
j.r=A.c.j(0.7).gp(0)
b7.ae(d,j)
j=B.M()
j.r=A.c.gp(0)
b7.P(a8,7,j)}for(w=b4.f,t=w.length,n=0;n<w.length;w.length===t||(0,B.I)(w),++n){a9=w[n]
p=a9.c
v=A.h.D((b5-p)/700,0,1)
if(b5<p)continue
p=A.ed.aC(0,v)
$.U()
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.b=A.ae
i=1-v
j.c=3.5*i+0.5
j.r=a9.b.j(i*0.9).gp(0)
b7.P(a9.a,14+a9.d*p,j)}for(w=b4.w,t=w.length,n=0;n<w.length;w.length===t||(0,B.I)(w),++n){b0=w[n]
v=A.h.D((b5-b0.d)/600,0,1)
p=b0.a
j=b0.b
i=B.l4(p,j,A.ed.aC(0,v))
i.toString
j=B.l4(p,j,A.ed.aC(0,A.h.D(v-0.35,0,1)))
j.toString
$.U()
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.c=5
p.d=A.bH
h=b0.c
g=B.a([h.j(0),h],q)
f=B.rq(j,i)
p.san(new B.a7(A.a5,A.a9,A.w,g,b3,b3).aB(0,new B.a5(f.a-4,f.b-4,f.c+4,f.d+4)))
b7.ag(j,i,p)
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.r=A.c.gp(0)
b7.P(i,6,p)
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.r=h.j(0.5*(1-v)).gp(0)
p.y=A.lf
b7.P(i,12,p)}for(w=b4.e,t=w.length,n=0;n<w.length;w.length===t||(0,B.I)(w),++n){a3=w[n]
v=A.h.D((b5-a3.f)/a3.e,0,1)
p=a3.a
$.U()
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=a3.c.j(1-v).gp(0)
b7.P(p,a3.d*(1-0.5*v),j)}for(w=b4.r,t=w.length,n=0;n<w.length;w.length===t||(0,B.I)(w),++n){k=w[n]
p=k.a
$.U()
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
i=k.c
j.r=i.j(0.35).gp(0)
j.y=A.lf
b7.P(p,11,j)
j=k.a
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.san(new B.bX(Ac.C9,0.5,A.w,b3,0,B.a([A.c,i],q),b3,b3).aB(0,B.c0(k.a,8)))
b7.P(j,8,p)}for(b4=b4.x,w=b4.length,n=0;n<b4.length;b4.length===w||(0,B.I)(b4),++n){a5=b4[n]
v=A.h.D((b5-a5.d)/1000,0,1)
t=1-v
b1=C.bmN(a5.b,26+8*t,a5.c.j(t),b3,b3,A.u)
t=a5.a
q=b1.b
p=q.c
q=q.a.c
b1.a6(b7,new B.m(t.a-p/2,t.b-(40+60*v+q.gb5(q)/2)))}for(b4=new B.dz(o,o.r,o.e);b4.A();)b2.cqR(b7,b4.d,b5)
b6.restore()},
cqR(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.b,h=D.nx.h(0,i)
h.toString
w=k.b.y.h(0,e.a)
v=w==null?0:A.h.D(1-(f-w)/520,0,1)
u=B.c1(e.c,64,64)
t=B.bx(u,A.ib)
s=t.eQ(A.cC)
$.U()
r=B.M()
r.r=A.v.j(0.55).gp(0)
r.y=A.nq
d.aq(s,r)
if(v>0){s=t.ct(6)
r=B.M()
r.r=h.d.j(0.6*v).gp(0)
r.y=A.DF
d.aq(s,r)}s=t.eQ(A.cO)
r=B.M()
q=h.d
r.r=B.ap(q,A.v,0.65).gp(0)
d.aq(s,r)
r=B.M()
s=B.ap(q,A.c,0.18+0.4*v)
s.toString
p=B.ap(q,A.v,0.35)
p.toString
r.san(new B.a7(A.aY,A.b2,A.w,B.a([s,p],x.O),j,j).aB(0,u))
d.aq(t,r)
r=B.M()
r.b=A.ae
r.c=1.2
r.r=A.c.j(0.35).gp(0)
d.aq(t,r)
r=h.b
p=e.c
o=C.bmN(B.lF(r.a),30,A.c,r.b,j,A.C)
r=o.b
s=r.c
r=r.a.c
o.a6(d,p.aH(0,new B.m(s/2,r.gb5(r)/2)))
n=C.bmN(h.a,11,A.c,j,j,A.C)
n.a6(d,e.c.a_(0,new B.m(-n.b.c/2,40)))
s=h.e
r=s.length
if(r!==0)m=s[A.n.F(e.d,r)]
else m=i==="pop"?D.aFK[A.n.F(e.d,6)]:j
h=h.c
if(h===D.t6){s=e.c.a_(0,new B.m(0,62))
r=B.M()
r.r=D.aGp[A.n.F(e.d,6)].gp(0)
d.P(s,5,r)}else if(m!=null){l=C.bmN(m,9.5,A.aE,j,j,A.O)
l.a6(d,e.c.a_(0,new B.m(-l.b.c/2,54)))}if(i==="pop"){m.toString
l=C.bmN(m,9.5,A.aE,j,j,A.O)
l.a6(d,e.c.a_(0,new B.m(-l.b.c/2,54)))}if(k.c)return
if(h!==D.yK)k.b8f(d,e.c.aH(0,D.KU),q)
k.b8f(d,e.c.a_(0,D.KU),q)},
b8f(d,e,f){var w
$.U()
w=B.M()
w.r=A.c7.gp(0)
d.P(e,9,w)
w=B.M()
w.b=A.ae
w.c=2.2
w.r=f.gp(0)
d.P(e,9,w)
w=B.M()
w.r=A.c.gp(0)
d.P(e,3.5,w)},
aE(d){return!0}}
C.aQK.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.er.prototype={}
C.um.prototype={
auL(d,e,f,g){var w=this
switch(w.b){case"battery":w.e=3
break
case"solar":w.f=0.8
break
case"turbine":w.f=0.6
break
case"switch":w.w=!1
break
case"resistor":w.r=100
break
case"pot":w.f=0.5
break
case"ldr":w.f=0.5
break
case"buck":w.e=5
break
case"regulator":w.e=5
break}}}
C.ad7.prototype={}
C.aef.prototype={}
C.a7a.prototype={
bkx(d,e,f){var w,v,u,t=this.r,s=this.f,r=0
for(;;){if(!(r<e&&s.length<160))break
w=t.hg()?-1:1
v=t.ah()*3.141592653589793*2
u=f*(0.3+t.ah())
s.push(new C.ad7(d.c,d.d,w*42,0,Math.cos(v)*u,Math.sin(v)*u-60,0.35+t.ah()*0.45));++r}},
ccy(d){var w,v,u,t,s,r,q
for(w=this.f,v=w.length,u=520*d,t=0;t<v;++t){s=w[t]
s.c=s.c+s.e*d
r=s.d
q=s.f
s.d=r+q*d
s.f=q+u
s.r-=d}A.d.bt(w,new C.bU7())},
anM(d,e,f,g){var w="p"+this.c++,v=new C.um(w,e,f,g)
v.auL(w,e,f,g)
this.a.push(v)
return v},
U(d,e){A.d.U(this.a,e)
A.d.bt(this.b,new C.bUi(e))},
a7(d){A.d.a7(this.a)
A.d.a7(this.b)},
cTv(d,e,f,g,h){return A.d.aR(this.b,new C.bUd(e,f,g,h))},
aoC(d,e,f,g){var w
if(d===f||this.cTv(0,d,e,f,g))return null
w=new C.aef(d,e,f,g)
this.b.push(w)
return w},
aFB(d){var w
switch(d.b){case"battery":w=d.e
return w===1.5&&d.as<=0.02?0:w
case"solar":return 5*d.f
case"crank":return 4*d.f
case"turbine":return 5*d.f}return 0},
Bb(d){var w
switch(d.b){case"battery":w=d.e
if(w<=1.5)return 0.5
if(w<=3)return 0.8
if(w<=4.5)return 1
if(w<=9)return 1.2
return 1.5
case"solar":return 0.1+0.9*d.f
case"crank":return 0.6
case"turbine":return 0.1+0.5*d.f}return 1},
ars(d){return this.NN(d)&&!d.x&&d.cx>this.Bb(d)},
bcH(d){switch(d.b){case"battery":return 0.4+d.e*0.05
case"solar":return 3
case"crank":return 1.5
default:return 1.2}},
NN(d){var w=d.b
return w==="battery"||w==="solar"||w==="crank"||w==="turbine"},
cgL(d){var w,v=d.b
switch(v){case"bulb":return 10
case"motor":return 6
case"buzzer":return 25
case"heater":return 4
case"radio":return 30
case"tv":return 50
case"resistor":return d.r
case"pot":return 1+99*d.f
case"ldr":return 20+980*(1-d.f)
case"voltmeter":return 1e6
case"ammeter":return 0.02}w=D.B6.h(0,v)
if(w!=null)return w.a
return 100},
wp(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.d+=a4
a2.ccy(a4)
a2.w=Math.max(0,a2.w-a4)
a2.x=Math.max(0,a2.x-a4)
w=Math.min(a4*6,0.12)
for(v=a2.a,u=v.length,t=B.T(v).k("X<1>"),s=0;r=v.length,s<r;v.length===u||(0,B.I)(v),++s){q=v[s]
r=q.b
if((r==="buck"||r==="regulator")&&!q.x&&q.db===0&&q.dx===0){p=new B.X(v,new C.bUj(a2),t).cI(0,0,new C.bUk(a2))
q.cy=Math.max(0,p-(r==="regulator"?5:q.e))}}for(u=a4*0.25,s=0;s<r;++s){q=v[s]
if(q.b==="crank")q.f=Math.max(0,q.f-u)}u=x.S
o=B.S(x.N,u)
n=new C.bUm(o)
m=B.a([],x.t)
l=new C.bUl(m)
for(t=v.length,s=0;s<v.length;v.length===t||(0,B.I)(v),++s){q=v[s]
n.$2(q,0)
n.$2(q,1)}for(k=0;k<o.a;++k)m.push(k)
for(t=a2.b,r=t.length,s=0;s<t.length;t.length===r||(0,B.I)(t),++s){j=t[s]
i=l.$1(n.$2(j.a,j.b))
h=l.$1(n.$2(j.c,j.d))
if(i!==h)m[i]=h}g=B.S(u,u)
f=new C.bUo(g,l,n)
for(u=v.length,s=0;t=v.length,s<t;v.length===u||(0,B.I)(v),++s){q=v[s]
f.$2(q,0)
f.$2(q,1)}e=g.a
if(e===0)return
s=0
for(;;){if(!(s<t)){d=0
break}q=v[s]
u=q.b
if(u==="battery"||u==="solar"||u==="crank"||u==="turbine"){d=f.$2(q,1)
break}++s}for(u=v.length,s=0;s<u;++s)v[s].CW=0
a2.bcD(e,d,w,!0)
for(u=v.length,a0=!1,s=0;s<u;++s){q=v[s]
t=q.b
if(!(t==="battery"||t==="solar"||t==="crank"||t==="turbine")||q.x){q.cx=0
continue}t=Math.max(0,-q.fr)
q.cx=t
a1=t/a2.Bb(q)
t=a1>1?Math.min(4,(a1-1)*1.5):0
q.CW=t
if(t>0)a0=!0}if(a0)a2.bcD(e,d,w,!0)
a2.bW7(a4)},
bcD(b7,b8,b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=x.S,b4=B.S(x.N,b3),b5=new C.bU9(b4),b6=B.a([],x.t)
for(w=b2.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u){t=w[u]
b5.$2(t,0)
b5.$2(t,1)}for(s=0;s<b4.a;++s)b6.push(s)
r=new C.bU8(b6)
for(v=b2.b,q=v.length,u=0;u<v.length;v.length===q||(0,B.I)(v),++u){p=v[u]
o=r.$1(b5.$2(p.a,p.b))
n=r.$1(b5.$2(p.c,p.d))
if(o!==n)b6[o]=n}m=new C.bUb(B.S(b3,b3),r,b5)
for(b3=w.length,u=0;u<w.length;w.length===b3||(0,B.I)(w),++u){t=w[u]
m.$2(t,0)
m.$2(t,1)}b3=x.i
l=B.c4(b7,0,!1,b3)
v=x.Y
k=B.S(v,b3)
j=B.S(v,b3)
v=b2.y
i=0.3/b9
q=x.b
h=b7<0
g="Length must be a non-negative integer: "+b7
f=0
for(;;){if(!(f<(c0?10:1)))break
if(h)B.bj(B.dN(g,null))
e=B.a(new Array(b7),q)
for(d=0;d<b7;++d)e[d]=B.c4(b7,0,!1,b3)
a0=B.c4(b7,0,!1,b3)
k.a7(0)
j.a7(0)
for(a1=w.length,u=0;u<w.length;w.length===a1||(0,B.I)(w),++u){t=w[u]
o=m.$2(t,0)
n=m.$2(t,1)
a2=t.b
if((a2==="battery"||a2==="solar"||a2==="crank"||a2==="turbine")&&!t.x){a3=1/(b2.bcH(t)*(1+t.CW))
a4=b2.aFB(t)*a3}else{a5=t.x
a3=1e-9
a4=0
if(!(a5&&a2!=="capacitor"))if(a2==="switch")a3=t.w?100:1e-9
else if(a2==="fuse")a3=20
else{a6=a2==="led"
if(a6||a2==="diode"){a2=v.h(0,t.a)
a7=a2===!0
if(a7)a3=a6?0.06666666666666667:1.25
if(a7)a4=a3*(a6?1.9:0.7)}else if(a2==="buck"||a2==="regulator"){a4=3.3333333333333335*t.cy
a3=3.3333333333333335}else if(a2==="capacitor"){a4=i*t.z
a3=a5?1e-9:i}else a3=1/b2.cgL(t)}}k.n(0,t,a3)
j.n(0,t,a4)
a2=e[o]
a2[o]=a2[o]+a3
a5=e[n]
a5[n]=a5[n]+a3
a2[n]=a2[n]-a3
a5[o]=a5[o]-a3
a0[o]=a0[o]+a4
a0[n]=a0[n]-a4}for(s=0;s<b7;++s){a1=e[s]
a1[s]=a1[s]+1e-9}l=b2.bZw(e,a0,b8)
if(!c0)break
for(a1=w.length,a8=!1,u=0;u<w.length;w.length===a1||(0,B.I)(w),++u){t=w[u]
a2=t.b
a5=a2==="led"
if(!a5&&a2!=="diode")continue
a9=l[m.$2(t,0)]-l[m.$2(t,1)]
a2=t.a
a6=v.h(0,a2)
b0=a6===!0
if(b0)b1=a9>(a5?1.8:0.65)
else b1=a9>(a5?1.95:0.75)
if(b1!==b0){v.n(0,a2,b1)
a8=!0}}if(!a8)break;++f
c0=!0}for(b3=w.length,u=0;u<w.length;w.length===b3||(0,B.I)(w),++u){t=w[u]
o=m.$2(t,0)
n=m.$2(t,1)
v=l[o]
q=l[n]
t.dy=v-q
h=t.b
if(h==="buck"||h==="regulator"){g=l[b8]
t.db=v-g
t.dx=q-g}v=k.h(0,t)
if(v==null)v=0
q=t.dy
g=j.h(0,t)
if(g==null)g=0
t.fr=v*q-g
if(h==="capacitor"&&!t.x)t.z=t.dy}return!0},
bZw(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a2.length,a0=B.a([],x.t)
for(w=0;w<d;++w)if(w!==a3)a0.push(w)
v=a0.length
if(v===0)return B.c4(d,0,!1,x.i)
u=B.a([],x.b)
for(t=a0.length,s=x.n,r=0;r<a0.length;a0.length===t||(0,B.I)(a0),++r){q=a0[r]
p=B.a([],s)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,B.I)(a0),++n){m=a0[n]
p.push(a1[q][m])}p.push(a2[q])
u.push(p)}for(l=0;l<v;l=q){for(q=l+1,k=q,j=l;k<v;++k)if(Math.abs(u[k][l])>Math.abs(u[j][l]))j=k
i=u[l]
u[l]=u[j]
u[j]=i
h=u[l][l]
if(Math.abs(h)<1e-14)continue
for(k=0;k<v;++k){if(k===l)continue
g=u[k][l]/h
if(g===0)continue
for(m=l;m<=v;++m){t=u[k]
t[m]=t[m]-g*u[l][m]}}}f=B.c4(d,0,!1,x.i)
for(e=0;e<v;++e){t=u[e]
h=t[e]
s=a0[e]
f[s]=Math.abs(h)<1e-14?0:t[v]/h}return f},
bW7(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
for(w=a1.a,v=w.length,u=a2*0.015,t=a2*0.2,s=a2*0.8,r=a2*0.9,q=a1.y,p=0;p<w.length;w.length===v||(0,B.I)(w),++p){o=w[p]
n=o.b
m=n==="battery"
if(m&&o.e===1.5&&!o.x){l=o.fr
if(l>0.003)o.as=Math.min(1,o.as+t*Math.min(l,1))
else if(l<-0.003)o.as=Math.max(0,o.as-u*Math.min(-l,1))}m=!m
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x){k=a1.aFB(o)/a1.bcH(o)
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x&&o.cx>a1.Bb(o)&&a1.x<=0&&o.cx<k*0.55){a1.x=8
m=a1.e
if(m!=null)m.$2("overload",o)}if(k>0.3){m=o.cx
m=m>0.4&&m>k*0.55&&!a1.bNW(o)}else m=!1
l=o.Q
if(m){o.Q=l+r
a1.bkx(o,3,260)
if(a1.w<=0){a1.w=0.35
m=a1.e
if(m!=null)m.$2("short",o)}if(o.Q>1.4)a1.uZ(o,"The power source was joined straight back to itself with nothing using the power (a short circuit), so it overheated and burnt out. Always put a part such as a bulb between the + and the \u2212.")}else o.Q=Math.max(0,l-s)}m=o.dy
l=o.fr
j=Math.abs(m*l)
i=Math.abs(l)
if((n==="buck"||n==="regulator")&&!o.x){m=n==="regulator"
h=m?5:o.e
if(i<0.002)o.cy=A.h.D(o.db-h,0,24)
else o.cy=A.h.D(o.cy+(o.dx-h)*0.7,0,24)
l=o.db
g=l>h+0.2&&Math.abs(o.dx-h)<0.35?1:0
o.fx=g
o.ax=g>0?o.ax+a2:0
if(l>26)a1.uZ(o,"The "+$.r5().h(0,n).b+" got "+A.h.a2(o.db,1)+" V going in, more than the 26 V it can take.")
if(i>1.5)a1.uZ(o,"More than 1.5 amps went through the "+$.r5().h(0,n).b+". The gadget on its output takes too much power for it.")
if(m&&o.cy*i>2.5)a1.uZ(o,"The regulator had to turn "+A.h.a2(o.cy,1)+" V into heat while "+A.h.S(i*1000)+" mA flowed. That is "+A.h.a2(o.cy*i,1)+" watts of heat, so it overheated. A step-down converter wastes far less.")}if(n==="diode"&&!o.x){m=q.h(0,o.a)
o.fx=m===!0?1:0
if(i>1.5)a1.uZ(o,"More than 1.5 amps went through the diode, so it burnt out.")}f=D.B6.h(0,n)
if(f!=null){m=f.d
e=o.dy
d=m?e:Math.abs(e)
m=!o.x
a0=m&&d>=f.b
if(m&&Math.abs(e)>f.c){m=$.r5().h(0,n).b
l=f.b
l=l===A.h.ba(l)?""+A.h.S(l):B.v(l)
g=f.c
g=g===A.h.ba(g)?""+A.h.S(g):B.v(g)
a1.uZ(o,"The "+m+" is made for "+l+" to "+g+" volts but got "+A.h.a2(Math.abs(o.dy),1)+" V, so it burnt out.")}m=a0&&!o.x?1:0
o.fx=m
o.ax=m>0?o.ax+a2:0
if(D.fBj.q(0,n)){m=o.fx>0?A.h.D((Math.abs(o.dy)-1)/6,0.15,1.4):0
o.fx=m
l=o.y
g=n==="fan"?30:26
o.y=l+m*a2*g}}switch(n){case"bulb":o.fx=o.x?0:A.h.D(j/0.9,0,1)
if(!o.x&&j>2.4)a1.uZ(o,"The bulb got "+A.h.a2(Math.abs(o.dy),1)+" V but it is made for about 3 V, so its thin wire melted. Add a resistor or use a smaller battery.")
break
case"led":o.fx=o.x?0:A.h.D((i-0.001)/0.02,0,1)
if(!o.x&&i>0.045)a1.uZ(o,"The LED had "+A.h.S(i*1000)+" milliamps going through it, far too much (it can take about 20). An LED always needs a resistor in the loop.")
break
case"heater":o.fx=A.h.D(j/14,0,1)
break
case"motor":n=A.h.D(i/0.5,0,1.6)
o.fx=n
o.y=o.y+n*a2*24
break
case"buzzer":o.fx=A.h.D(i/0.05,0,1)
break
case"ammeter":if(!o.x&&i>1.5)a1.uZ(o,"The ammeter was wired straight across a power source, so far too much current went through it. An ammeter must go in the loop one after another with a part, never straight across a battery.")
break
case"fuse":o.fx=o.x?0:A.h.D(i/1,0,1)
if(!o.x&&i>1)a1.uZ(o,"More than 1 amp flowed, so the fuse wire melted. That is exactly what a fuse is for: it breaks the loop to protect the other parts.")
break
case"resistor":if(!o.x&&j>0.8)a1.uZ(o,"The resistor had to hold back too much power and got too hot. Use a bigger resistor or a smaller battery.")
break
case"capacitor":o.fx=A.h.D(Math.abs(o.z)/9,0,1)
if(!o.x&&Math.abs(o.z)>13)a1.uZ(o,"The capacitor was charged to "+A.h.a2(Math.abs(o.z),1)+" V, more than it can hold.")
break
case"crank":o.y=o.y+o.f*a2*22
break
case"turbine":o.y=o.y+o.f*a2*14
break
case"solar":o.fx=o.f
break}}},
bNW(d){return A.d.aR(this.a,new C.bU6(d))},
uZ(d,e){var w
d.x=!0
d.ay=e
this.bkx(d,34,300)
w=this.e
if(w!=null)w.$2("burn",d)},
bpb(){var w,v,u,t
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
t.x=!1
t.ay=""
t.z=0}this.y.a7(0)},
aM2(d){var w=d.b
return D.aWV.q(0,w)||D.B6.am(0,w)||w==="buck"||w==="regulator"},
bm1(d){var w,v=!0
if(!this.NN(d)){w=d.b
if(w!=="led")if(w!=="diode")if(!(w==="buck"||w==="regulator")){v=D.B6.h(0,w)
v=v==null?null:v.d
v=v===!0}}return v},
Xg(d,e){var w=this.b
return new B.X(w,new C.bUq(d,e),B.T(w).k("X<1>")).gI(0)},
rX(d){var w,v
if(d.x)return!1
w=d.b
if(D.B6.am(0,w))return d.fx>0
v=d.fx
return v>(w==="led"?0.02:0.05)},
bk3(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.b,g=$.r5().h(0,h).b
if(d.x){h=d.ay
return(h.length===0?"The "+g+" burnt out.":h)+" Press the spanner at the top to fit a new one."}if(!i.aM2(d)||i.rX(d))return null
w=i.Xg(d,0)
v=i.Xg(d,1)
u=w===0
if(u&&v===0)return"The "+g+" is not connected to anything yet. Drag a wire from one of its round dots to a battery, and another wire from its other dot back to the battery, so the electricity can go round a full loop."
if(u||v===0){h=u?"left (+)":"right"
return"Only one end of the "+g+" is wired. Electricity needs a full loop, so wire the "+h+" dot as well, and bring it back to the battery."}u=i.a
t=B.T(u).k("X<1>")
s=B.B(new B.X(u,i.gd1b(),t),t.k("L.E"))
if(s.length===0)return"There is no power. Add a battery, a solar panel, a hand crank or a wind turbine."
if(h==="buck"||h==="regulator"){r=h==="regulator"?5:d.e
t=d.db
if(t<-0.3)return"The "+g+" is wired backwards. Its left dot (+) is the INPUT and goes to the battery +. The right dot is the OUTPUT that goes on to your gadget."
if(t<=r+0.2){h=r===A.h.ba(r)?""+A.h.S(r):B.v(r)
return"The "+g+" can only bring volts DOWN. It makes "+h+" V, but only "+A.h.a2(d.db,1)+" V arrives. Use a bigger battery (more volts going in than coming out), or lower the output setting."}}q=D.B6.h(0,h)
h=h==="led"
if(!h){t=q==null?null:q.d
p=t===!0}else p=!0
if(p&&d.dy<-0.3)return"The "+g+" is plugged in backwards. Its left dot is the + side and must go towards the + of the battery, and the right dot back to the \u2212. Swap its two wires."
for(t=i.NZ("battery"),o=J.aL(t.a),t=new B.eu(o,t.b);t.A();){n=o.gO(o)
if(n.e===1.5&&n.as<=0.02&&i.Xg(n,0)+i.Xg(n,1)>0){if(n.dy<-0.3)return"The flat 1.5 V battery is wired backwards. Join the + of the solar panel to the + of the battery, and the \u2212 to the \u2212, to charge it."
return"The 1.5 V battery is flat (empty), so it gives no power yet. Charge it first: wire a solar panel to it (+ to +, \u2212 to \u2212) and wait until it is full, then wire it to the "+g+"."}}for(t=i.NZ("switch"),o=J.aL(t.a),t=new B.eu(o,t.b);t.A();)if(!o.gO(o).w)return"A switch in the circuit is open (off), so the loop is broken. Tap the switch to close it."
for(t=u.length,m=0;m<t;++m){l=u[m]
if(l.x&&l!==d)return"The "+$.r5().h(0,l.b).b+" in the circuit has burnt out, which breaks the loop. Press the spanner at the top to repair it."}for(t=s.length,m=0;m<t;++m){k=s[m]
o=k.b
if(o==="solar"&&k.f<0.05)return"The solar panel has no light. Turn the sunlight up."
if(o==="turbine"&&k.f<0.05)return"The wind turbine has no wind. Turn the wind up."
if(o==="crank"&&k.f<0.05)return"The hand crank has stopped. Tap it again and again to spin it."}for(m=0;m<t;++m){k=s[m]
o=k.b
if((o==="battery"||o==="solar"||o==="crank"||o==="turbine")&&!k.x&&k.cx>i.Bb(k))return"The "+$.r5().h(0,o).b+" is overloaded. Everything connected to it asks for "+A.h.a2(k.cx,2)+" amps, but it can only give about "+A.h.a2(i.Bb(k),2)+" amps, so its volts sag and the "+g+" does not get enough. Take some gadgets off, or use a bigger battery."}if(q!=null&&Math.abs(d.dy)<q.b&&Math.abs(d.fr)>0.0005){j=A.d.aR(u,new C.bUe(i,d))
h=q.b
h=h===A.h.ba(h)?""+A.h.S(h):B.v(h)
u=A.h.a2(Math.abs(d.dy),1)
t=j?", or take out parts that share the voltage with it":""
return"The "+g+" needs at least "+h+" volts but only gets "+u+" V. Use a bigger battery"+t+"."}if(h&&Math.abs(d.fr)>0.0005)return"An LED needs about 2 volts to light up but only gets "+A.h.a2(Math.abs(d.dy),1)+" V. Use a bigger battery."
if(Math.abs(d.fr)<0.0005)return"No current is flowing through the "+g+". The loop is not complete: follow the wires from the battery + through every part and back to the battery \u2212. A wire is probably missing or on the wrong dot."
return"The "+g+" is not getting enough power ("+A.h.a2(Math.abs(d.dy),1)+" V). Try a bigger battery."},
NZ(d){var w=this.a
return new B.X(w,new C.bUh(d),B.T(w).k("X<1>"))},
aLE(d){return this.NZ(d).aR(0,new C.bUg(0.35))},
qD(d,e){return A.d.aR(this.a,new C.bUf(e))}}
C.alU.prototype={
a6(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=c1.a,b7=c1.b,b8=0+b6,b9=0+b7
$.U()
w=B.M()
w.r=F.nV.gp(0)
c0.aF(new B.a5(0,0,b8,b9),w)
w=C.irv(c1)
v=$.i1K()
if(A.n.F(w.length,2)!==0)B.bj(B.dN('"points" must have an even number of values.',b5))
u=c0.b
if(u!=null)u.oD(v)
t=v.np()
v=c0.c
v.drawPoints($.i2C()[0],w,t)
t.delete()
for(w=b4.b,u=w.b,s=u.length,r=b4.f,q=0;q<u.length;u.length===s||(0,B.I)(u),++q){p=u[q]
o=p.a
n=o.c
m=p.b===0?-1:1
l=D.mQ.am(0,o.b)?(o.ch-1)*38:0
o=o.d
k=p.c
j=k.c
i=p.d===0?-1:1
h=D.mQ.am(0,k.b)?(k.ch-1)*38:0
b4.cQ9(c0,new B.m(n*b6+m*(42+l),o*b7),new B.m(j*b6+i*(42+h),k.d*b7),p,p===r)}u=b4.d
if(u!=null&&b4.e!=null){g=C.i6K(u.a,u.b,c1)
u=b4.e
u.toString
$.U()
s=B.M()
s.r=A.ab.gp(0)
s.c=3
s.d=A.bH
c0.ag(g,u,s)}for(u=w.a,s=u.length,r=b4.c,o=b4.r,n=x.v,q=0;q<u.length;u.length===s||(0,B.I)(u),++q){f=u[q]
m=f.c*b6
l=f.d*b7
if(f.Q>0){k=Math.sin(w.d*30)
$.U()
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=F.Oa.j(A.h.D(f.Q*0.45,0,0.6)).gp(0)
j.y=A.DF
c0.P(new B.m(m,l),46+14*k,j)}e=o.h(0,f.a)
if(e==null)e=1
J.bs(v.save())
v.translate(m,l)
k=A.h.D(A.n4.aC(0,A.h.D(e,0,1)),0.01,1.4)
v.scale(k,k)
b4.crU(c0,f,f===r)
v.restore()
k=f.b
if((k==="battery"||k==="solar"||k==="crank"||k==="turbine")&&!f.x&&f.cx>w.Bb(f)){j=m+0
i=l+-40
h=Math.sin(w.d*10)
d=$.U().r
a0=B.a([],n)
a1=new B.aK(d,A.ak,b5,b5,a0)
a2=i-13
a0.push(new B.b0(j,a2))
a1.ac()
a3=j+13
a4=i+10
a5=new B.aq(a3,a4)
a0.push(a5)
a6=a1.f
if(a6!=null)a5.aj(a6)
a1.ac()
a5=j-13
a6=new B.aq(a5,a4)
a0.push(a6)
a7=a1.f
if(a7!=null)a6.aj(a7)
a1.ac()
a6=new B.bA()
a0.push(a6)
a0=a1.f
if(a0!=null)a6.aj(a0)
a1.ac()
a0=new B.ar(A.V,A.S,A.X,A.Y,A.W)
a0.r=A.aC.j(0.65+0.35*h).gp(0)
c0.ae(a1,a0)
a0=B.a([],n)
d=new B.aK(d,A.ak,b5,b5,a0)
a0.push(new B.b0(j,a2))
d.ac()
h=new B.aq(a3,a4)
a0.push(h)
a1=d.f
if(a1!=null)h.aj(a1)
d.ac()
h=new B.aq(a5,a4)
a0.push(h)
a1=d.f
if(a1!=null)h.aj(a1)
d.ac()
h=new B.bA()
a0.push(h)
a0=d.f
if(a0!=null)h.aj(a0)
d.ac()
h=new B.ar(A.V,A.S,A.X,A.Y,A.W)
h.b=A.ae
h.c=1.6
h.r=A.c.gp(0)
c0.ae(d,h)
b4.lQ(c0,"!",new B.m(j+-3,i+-8),A.c,14)}if(!f.x)j=(D.aWV.q(0,k)||D.B6.am(0,k)||k==="buck"||k==="regulator")&&!w.rX(f)&&w.Xg(f,0)+w.Xg(f,1)>0
else j=!1
if(j){m+=0
l+=-40
$.U()
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=A.as.gp(0)
c0.P(new B.m(m,l),10,j)
b4.lQ(c0,"!",new B.m(m+-3,l+-8),A.v,14)}for(a8=0;a8<2;++a8){m=f.c
l=a8===0
j=l?-1:1
i=D.mQ.am(0,k)?(f.ch-1)*38:0
i=m*b6+j*(42+i)
j=f.d*b7
a9=new B.m(i,j)
$.U()
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=F.nV.gp(0)
c0.P(a9,7,m)
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.b=A.ae
m.c=2.4
m.r=(l&&w.bm1(f)?A.bZ:A.ab).gp(0)
c0.P(a9,6,m)
if(l&&w.bm1(f))b4.lQ(c0,"+",new B.m(i+-4,j+-22),A.bZ,13)}}for(v=w.f,s=v.length,q=0;q<v.length;v.length===s||(0,B.I)(v),++q){b0=v[q]
r=b0.a*b6+b0.c
o=b0.b*b7+b0.d
b1=new B.m(r,o)
b2=A.h.D(b0.r/0.8,0,1)
n=B.ap(M.OZ,F.a1f,b2)
n.toString
m=b0.f
$.U()
l=new B.ar(A.V,A.S,A.X,A.Y,A.W)
l.r=n.gp(0)
l.c=2.4
l.d=A.bH
c0.ag(b1,new B.m(r-b0.e*0.035,o-m*0.035),l)
l=new B.ar(A.V,A.S,A.X,A.Y,A.W)
l.r=n.j(0.35*b2).gp(0)
l.y=A.Q7
c0.P(b1,4.5*b2+1,l)}if(A.d.aR(u,new C.bOr())){b3=A.d.cI(u,0,new C.bOs())
$.U()
b7=B.M()
b7.r=D.bm0.j(0.05+0.09*b3*(0.5+0.5*Math.sin(w.d*22))).gp(0)
c0.aF(new B.a5(0,0,b8,b9),b7)
b7="short|"+B.v(b6)
a9=$.aSa.h(0,b7)
if(a9==null){a9=B.h2(b5,A.cK,b5,b5,b5,D.fMv,A.a8,A.cb,b5,A.e8,A.cc)
a9.nP(b6-24)
$.aSa.n(0,b7,a9)}a9.a6(c0,new B.m(12,10))}},
lQ(d,e,f,g,h){var w,v=null,u=e+"|"+g.m()+"|"+B.v(h)
if($.aSa.a>300)$.aSa.a7(0)
w=$.aSa.h(0,u)
if(w==null){w=B.h2(v,A.cK,v,v,v,B.cX(v,v,v,v,v,v,v,v,v,B.l(v,v,g,v,v,v,v,v,v,v,v,h,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),e),A.a8,A.cb,v,A.e8,A.cc)
w.eO()
$.aSa.n(0,u,w)}w.a6(d,f)},
cQ9(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new B.aK($.U().r,A.ak,null,null,B.a([],x.v))
e.E(new B.b0(a0.a,a0.b))
w=C.hZB(a0,a1,a2)
e.E(new B.co(w.a,w.b,a1.a,a1.b))
v=a2.a
u=Math.abs(v.fr)
t=a2.c
s=Math.abs(t.fr)
r=u+s
q=u>0.003&&s>0.003
p=Math.max(v.Q,t.Q)
if(p>0.05){u=B.ap(A.aQ,F.Oa,A.h.D(p/1.2,0,1))
u.toString
o=u}else if(q){u=B.ap(A.aH,A.aQ,A.h.D(r*1.2,0,1))
u.toString
o=u}else o=A.bl
u=B.M()
u.b=A.ae
u.c=a3?7:5
u.d=A.bH
s=a3?A.c:o
u.r=s.j(q?0.4:0.55).gp(0)
d.ae(e,u)
u=B.M()
u.b=A.ae
u.c=2.4
u.d=A.bH
u.r=(a3?A.c:o).gp(0)
d.ae(e,u)
if(q){n=new B.anJ(new B.vg(B.A3(e),!1,B.a([],x.l))).gH(0)
m=40+A.h.D(r*120,0,160)
l=v.fr+t.fr>=0?1:-1
v=n.a
u=n.b
t=v.e
s=this.b
k=0
for(;;){v.k_()
j=t[u].b
j===$&&B.d()
if(!(k<j.a.length()/22))break
j=s.d
v.k_()
i=t[u].b
i===$&&B.d()
i=A.h.F(k*22+j*m*l,i.a.length())
v.k_()
j=t[u].b
j===$&&B.d()
j=j.a.length()
v.k_()
h=t[u].b
h===$&&B.d()
g=A.h.F(i+j,h.a.length())
v.k_()
f=t[u].Xv(g)
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=A.c.gp(0)
d.P(f.a,2.6,j);++k}}},
a0G(d,e,f,g){var w,v,u,t
$.U()
w=B.M()
v=g?A.aY:A.a5
u=g?A.b2:A.a9
t=B.ap(e,A.v,0.3)
t.toString
w.san(new B.a7(v,u,A.w,B.a([e,f,e,t],x.O),A.JF,null).aB(0,d))
return w},
b2s(d,e,f){return this.a0G(d,e,f,!0)},
cc9(d,e){return this.a0G(d,A.bl,A.hZ,e)},
alp(d,e){var w,v,u
$.U()
w=B.M()
w.san(D.eTh.aB(0,B.c0(e,4.2)))
d.P(e,4.2,w)
w=e.a_(0,D.eIp)
v=e.a_(0,D.eIz)
u=B.M()
u.r=A.cU.gp(0)
u.c=1.2
d.ag(w,v,u)},
crU(c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=4294626325,b5=4286331629,b6=4287322667,b7=4293870660,b8=$.U(),b9=B.M()
b9.san(D.cdc.aB(0,D.fxp))
b9.c=3.4
b9.d=A.bH
w=B.M()
w.r=A.v.j(0.45).gp(0)
w.y=O.p4
c0.c5(D.fxe,w)
if(c2){w=B.bx(D.fxn,A.k7)
v=B.M()
v.r=A.c.j(0.14).gp(0)
c0.aq(w,v)}u=C.hD8(c1)
c0.ag(new B.m(-u,0),D.eJX,b9)
c0.ag(D.eH3,new B.m(u,0),b9)
t=c1.x
w=c1.b
s=D.mQ.am(0,w)&&c1.ch!==1
if(s){J.bs(c0.c.save())
c0.bU(0,c1.ch)}switch(w){case"battery":b2.bKz(c0,c1)
break
case"solar":r=B.bx(D.fxg,A.jM)
c0.aq(r,b2.a0G(new B.a5(r.a,r.b,r.c,r.d),A.d1,A.bP,!1))
b8=B.M()
w=B.ap(D.bq8,A.dj,0.25+0.55*c1.f)
w.toString
v=B.ap(D.bzX,A.m2,0.3+0.4*c1.f)
v.toString
b8.san(new B.a7(A.ax,A.aD,A.w,B.a([w,v],x.O),b3,b3).aB(0,D.ac7))
c0.aF(D.ac7,b8)
q=B.M()
q.r=A.c.j(0.35).gp(0)
q.c=0.8
for(p=1;p<6;++p){b8=-34+p*68/6
c0.ag(new B.m(b8,-18),new B.m(b8,18),q)}for(p=1;p<4;++p){b8=-18+p*9
c0.ag(new B.m(-34,b8),new B.m(34,b8),q)}for(p=0;p<6;++p){b8=-34+(p+0.5)*68/6
$.U()
w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=A.cG.j(0.5).gp(0)
w.c=0.6
c0.ag(new B.m(b8,-18),new B.m(b8,18),w)}b8=new B.aK($.U().r,A.ak,b3,b3,B.a([],x.v))
b8.E(new B.b0(-34,18))
b8.E(new B.aq(-6+40*c1.f,-18))
b8.E(new B.aq(4+40*c1.f,-18))
b8.E(new B.aq(-24,18))
b8.E(new B.bA())
w=B.M()
w.r=A.c.j(0.1+0.22*c1.f).gp(0)
c0.ae(b8,w)
w=c1.f
b8=B.M()
b8.r=A.eL.j(0.9).gp(0)
c0.P(D.eH7,4+4*w,b8)
break
case"crank":o=B.bx(D.fx0,A.h9)
c0.aq(o,b2.b2s(new B.a5(o.a,o.b,o.c,o.d),A.bw,A.bQ))
b8=B.M()
b8.san(D.aUY.aB(0,B.c0(A.J,12)))
c0.P(A.J,12,b8)
n=new B.m(Math.cos(c1.y)*22,Math.sin(c1.y)*22)
b8=B.M()
b8.r=A.cG.gp(0)
b8.c=5
b8.d=A.bH
c0.ag(A.J,n,b8)
b8=B.M()
b8.san(D.eTE.aB(0,B.c0(n,7)))
c0.P(n,7,b8)
b2.alp(c0,D.eJQ)
b2.alp(c0,D.eGS)
break
case"turbine":b8=b8.r
w=x.v
v=new B.aK(b8,A.ak,b3,b3,B.a([],w))
v.E(new B.b0(-3,24))
v.E(new B.aq(3,24))
v.E(new B.aq(1.5,0))
v.E(new B.aq(-1.5,0))
v.E(new B.bA())
m=B.M()
m.r=A.bP.gp(0)
c0.ae(v,m)
for(v=c0.c,l=0;l<3;++l){m=c1.y
J.bs(v.save())
v.rotate((m+l*2.094)*180/3.141592653589793,0,0)
m=B.a([],w)
k=new B.aK(b8,A.ak,b3,b3,m)
m.push(new B.b0(0,-2))
k.ac()
j=new B.co(6,-14,2,-30)
m.push(j)
i=k.f
if(i!=null)j.aj(i)
k.ac()
j=new B.co(-2,-14,0,-2)
m.push(j)
i=k.f
if(i!=null)j.aj(i)
k.ac()
j=new B.bA()
m.push(j)
m=k.f
if(m!=null)j.aj(m)
k.ac()
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=A.c.gp(0)
c0.ae(k,m)
v.restore()}b8=B.M()
b8.san(D.eTk.aB(0,B.c0(A.J,4.5)))
c0.P(A.J,4.5,b8)
break
case"switch":o=B.bx(D.fx8,A.pt)
b8=B.M()
b8.san(D.awy.aB(0,new B.a5(o.a,o.b,o.c,o.d)))
c0.aq(o,b8)
b2.alp(c0,D.W0)
b2.alp(c0,D.aPF)
h=c1.w?D.aPF:H.aPv
b8=B.M()
b8.r=A.ay.gp(0)
b8.c=6
b8.d=A.bH
c0.ag(D.W0,h,b8)
b8=B.M()
b8.r=(c1.w?A.bf:A.bP).gp(0)
b8.c=4
b8.d=A.bH
c0.ag(D.W0,h,b8)
b8=B.l4(D.W0,h,0.85)
b8.toString
w=B.M()
w.r=A.aC.gp(0)
c0.P(b8,5,w)
break
case"fuse":g=B.bx(D.aVN,D.aV2)
b8=B.M()
b8.r=A.fE.j(0.25).gp(0)
c0.aq(g,b8)
b8=B.M()
b8.b=A.ae
b8.c=1.4
b8.r=A.aE.gp(0)
c0.aq(g,b8)
if(!t){b8=B.M()
b8.c=1.6
b8.r=B.ap(A.bP,A.cY,c1.fx).gp(0)
c0.ag(D.aQ0,D.aPD,b8)}else{b8=B.M()
b8.c=1.6
b8.r=A.bX.gp(0)
c0.ag(D.aQ0,D.eKk,b8)
b8=B.M()
b8.c=1.6
b8.r=A.bX.gp(0)
c0.ag(D.eHV,D.aPD,b8)
b8=B.M()
b8.r=A.e1.gp(0)
c0.P(A.J,6,b8)}for(f=0;f<2;++f){e=B.c1(new B.m(M.fG[f]*22,0),20,9)
c0.aq(B.bx(e,A.hv),b2.a0G(e,A.df,A.nP,!0))}break
case"pot":b8=B.M()
b8.san(D.eTv.aB(0,B.c0(A.J,21)))
c0.P(A.J,21,b8)
for(l=0;l<=10;++l){d=2.356194490192345+l*3.141592653589793*1.5/10
b8=Math.cos(d)
w=Math.sin(d)
v=Math.cos(d)
m=Math.sin(d)
k=new B.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=A.aE.gp(0)
k.c=1.2
c0.ag(new B.m(b8*18,w*18),new B.m(v*22,m*22),k)}b8=B.M()
b8.san(D.eTi.aB(0,B.c0(A.J,13)))
c0.P(A.J,13,b8)
a0=2.356194490192345+c1.f*3.141592653589793*1.5
b8=Math.cos(a0)
w=Math.sin(a0)
v=Math.cos(a0)
m=Math.sin(a0)
k=B.M()
k.r=A.aQ.gp(0)
k.c=3
k.d=A.bH
c0.ag(new B.m(b8*3,w*3),new B.m(v*12,m*12),k)
break
case"resistor":a1=B.bx(D.aVN,D.aV2)
b8=B.M()
b8.san(D.cgJ.aB(0,new B.a5(a1.a,a1.b,a1.c,a1.d)))
c0.aq(a1,b8)
b8=x.O
a2=B.J([47,B.a([B.b1(b4),B.b1(b5),A.v],b8),100,B.a([B.b1(b6),A.v,B.b1(b6)],b8),220,B.a([B.b1(b7),B.b1(b7),B.b1(b6)],b8),470,B.a([B.b1(b4),B.b1(b5),B.b1(b6)],b8),1000,B.a([B.b1(b6),A.v,B.b1(b7)],b8)],x.i,x.bF)
a3=a2.h(0,c1.r)
if(a3==null){b8=a2.h(0,100)
b8.toString
a3=b8}for(p=0;p<3;++p){b8=-14+p*9
w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=a3[p].gp(0)
c0.aF(new B.a5(b8,-9,b8+4.5,9),w)}b8=B.M()
b8.r=A.aQ.gp(0)
c0.aF(D.fxB,b8)
b8=c1.r
b2.lQ(c0,b8>=1000?"1k\u03a9":""+A.h.S(b8)+"\u03a9",D.eJl,A.ab,10)
break
case"bulb":w=c1.fx
if(w>0){v=B.M()
v.r=A.eL.j(0.55*w).gp(0)
v.y=A.DF
c0.P(H.we,34,v)}o=B.c1(D.eFN,12,18)
c0.aq(B.bx(o,A.hv),b2.a0G(o,A.bl,A.dY,!0))
for(p=0;p<3;++p){w=13+p*3.5
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.dI.gp(0)
v.c=1
c0.ag(new B.m(-9,w),new B.m(9,w),v)}w=B.M()
if(t)v=A.H_
else{v=B.ap(A.dY,A.i1,c1.fx)
m=c1.fx
v=v.j(0.25+0.7*m)}if(t)m=A.Hm
else{m=B.ap(A.d1,A.eL,c1.fx)
m.toString}w.san(new B.bX(A.n2,0.5,A.w,b3,0,B.a([v,m.j(0.18+0.5*c1.fx)],x.O),b3,b3).aB(0,B.c0(A.up,17)))
c0.P(A.up,17,w)
w=B.M()
w.b=A.ae
w.c=1.4
w.r=A.c.j(0.6).gp(0)
c0.P(A.up,17,w)
b8=b8.r
w=x.v
m=new B.aK(b8,A.ak,b3,b3,B.a([],w))
m.E(new B.b0(-9,-12))
m.E(new B.co(-12,-4,-9,0))
v=B.M()
v.b=A.ae
v.c=2
v.r=A.c.j(0.45).gp(0)
c0.ae(m,v)
v=B.M()
v.r=A.cH.gp(0)
v.c=1.4
c0.ag(D.eKe,D.eKg,v)
v=B.M()
v.r=A.cH.gp(0)
v.c=1.4
c0.ag(D.eHO,D.eHR,v)
w=B.a([],w)
a4=new B.aK(b8,A.ak,b3,b3,w)
a4.E(new B.b0(-4,-2))
for(l=0;l<6;l=a5){a5=l+1
b8=(l&1)===0?-6:1
b8=new B.aq(-4+a5*8/6,-2+b8)
w.push(b8)
v=a4.f
if(v!=null)b8.aj(v)
a4.ac()}$.U()
b8=B.M()
b8.b=A.ae
b8.c=1.8
if(t)w=A.bc
else{w=B.ap(A.d1,D.brh,c1.fx)
w.toString}b8.r=w.gp(0)
c0.ae(a4,b8)
break
case"led":w=c1.fx
if(w>0){v=B.M()
v.r=A.aC.j(0.6*w).gp(0)
v.y=D.bOl
c0.P(A.up,30,v)}w=B.M()
w.r=A.dY.gp(0)
w.c=2.4
c0.ag(D.eKm,D.eKl,w)
w=B.M()
w.r=A.dY.gp(0)
w.c=2.4
c0.ag(D.eHX,D.eHW,w)
b8=b8.r
w=x.v
a6=new B.aK(b8,A.ak,b3,b3,B.a([],w))
a6.E(new B.b0(-12,8))
a6.E(new B.aq(-12,-6))
a6.E(new B.co(0,-26,12,-6))
a6.E(new B.aq(12,8))
a6.E(new B.bA())
v=B.M()
if(t)m=A.jB
else{m=B.ap(A.eK,D.bt3,c1.fx)
m.toString}if(t)k=A.lD
else{k=B.ap(A.kL,A.aC,c1.fx)
k.toString}v.san(new B.a7(A.ax,A.aD,A.w,B.a([m,k],x.O),b3,b3).aB(0,D.fwt))
c0.ae(a6,v)
v=B.M()
v.b=A.ae
v.c=1.2
v.r=A.jY.gp(0)
c0.ae(a6,v)
v=B.M()
v.r=A.ev.gp(0)
c0.aF(D.fwz,v)
w=new B.aK(b8,A.ak,b3,b3,B.a([],w))
w.E(new B.b0(-7,-4))
w.E(new B.co(-6,-12,0,-15))
b8=B.M()
b8.b=A.ae
b8.c=2
b8.r=A.c.j(0.5).gp(0)
c0.ae(w,b8)
break
case"motor":a7=new B.a5(-28,-14,20,14)
c0.aq(B.bx(a7,A.iF),b2.b2s(a7,A.ao,A.bo))
b8=B.M()
b8.r=A.cu.gp(0)
c0.aF(D.fw0,b8)
b8=B.M()
b8.r=A.cG.gp(0)
c0.aF(D.fw2,b8)
b8=c0.c
J.bs(b8.save())
b8.translate(31,0)
for(l=0;l<3;++l){J.bs(b8.save())
b8.rotate((c1.y+l*2.094)*180/3.141592653589793,0,0)
w=B.c1(H.aPq,15,7)
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.cY.j(0.9).gp(0)
c0.c5(w,v)
b8.restore()}w=B.M()
w.r=A.ay.gp(0)
c0.P(A.J,3,w)
b8.restore()
b2.lQ(c0,"M",D.eJP,A.ay,14)
break
case"buzzer":a8=B.c1(A.J,42,42)
b8=B.M()
b8.san(D.eTz.aB(0,a8))
c0.c5(a8,b8)
b8=B.M()
b8.r=A.v.gp(0)
c0.P(A.J,6,b8)
b8=B.M()
b8.b=A.ae
b8.c=1.4
b8.r=A.aS.gp(0)
c0.P(A.J,6,b8)
b2.lQ(c0,"+",D.eJI,A.ab,12)
for(b8=b2.b,l=1;l<=3;++l){w=c1.fx
v=w>0?A.h.F(b8.d*14,5):0
v=B.c0(A.J,24+l*5+v)
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.b=A.ae
m.c=2
m.r=A.c9.j(w*(1-l*0.22)).gp(0)
c0.cQ(v,-0.7,1.4,!1,m)}break
case"heater":o=B.bx(D.fx4,A.iF)
w=B.M()
w.san(D.ceg.aB(0,new B.a5(o.a,o.b,o.c,o.d)))
c0.aq(o,w)
w=B.a([],x.v)
a9=new B.aK(b8.r,A.ak,b3,b3,w)
a9.E(new B.b0(-24,0))
for(l=0;l<8;l=a5){b8=(l&1)===0?-10:10
a5=l+1
b8=new B.co(-24+l*6+3,b8,-24+a5*6,0)
w.push(b8)
v=a9.f
if(v!=null)b8.aj(v)
a9.ac()}b8=c1.fx
if(b8>0.1){$.U()
w=B.M()
w.b=A.ae
w.c=10
w.r=D.bs3.j(0.5*b8).gp(0)
w.y=A.lf
c0.ae(a9,w)}$.U()
b8=B.M()
b8.b=A.ae
b8.c=3.2
b8.d=A.bH
b8.r=B.ap(A.mu,Ag.zk,c1.fx).gp(0)
c0.ae(a9,b8)
break
case"capacitor":a7=new B.a5(-16,-22,16,18)
b8=B.bx(a7,A.iF)
w=B.M()
w.san(D.awk.aB(0,a7))
c0.aq(b8,w)
w=B.M()
w.r=A.bP.gp(0)
c0.aF(D.fwJ,w)
for(p=0;p<4;++p)b2.lQ(c0,"\u2212",new B.m(-14,-18+p*9),A.ay,11)
b0=new B.a5(-16,-24,16,-17)
c0.aq(B.bx(b0,A.hv),b2.cc9(b0,!1))
b8=38*c1.fx
w=18-b8
$.U()
v=B.M()
v.r=A.bf.j(0.5).gp(0)
c0.aF(new B.a5(-3,w,11,w+b8),v)
b2.lQ(c0,"1F",H.we,A.c,11)
break
case"radio":a1=B.bx(D.ac7,A.h9)
b8=B.M()
b8.san(D.cgY.aB(0,new B.a5(a1.a,a1.b,a1.c,a1.d)))
c0.aq(a1,b8)
b8=B.M()
b8.b=A.ae
b8.c=1.4
b8.r=A.nP.j(0.6).gp(0)
c0.aq(a1,b8)
b8=B.bx(D.fx5,A.jM)
w=B.M()
w.r=A.e9.gp(0)
c0.aq(b8,w)
for(p=0;p<6;++p){b8=-10+p*4.4
w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=A.mu.gp(0)
w.c=1.4
c0.ag(new B.m(-27,b8),new B.m(-3,b8),w)}b8=B.M()
b8.r=(c1.fx>0?A.he:A.oN).gp(0)
c0.aF(D.fw7,b8)
if(c1.fx>0){b8=8+A.h.F(b2.b.d*7,18)
w=B.M()
w.r=A.bF.gp(0)
w.c=1.6
c0.ag(new B.m(b8,-13),new B.m(b8,-3),w)}b8=B.M()
b8.san(D.aUY.aB(0,B.c0(D.ab3,6)))
c0.P(D.ab3,6,b8)
b8=B.M()
b8.r=A.nP.gp(0)
c0.P(D.eH2,4,b8)
b8=B.M()
b8.r=A.dY.gp(0)
b8.c=1.8
c0.ag(D.eGY,D.aPK,b8)
if(c1.fx>0)for(b8=b2.b,l=1;l<=2;++l){w=B.c0(D.aPK,4+l*5+A.h.F(b8.d*8,5))
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.b=A.ae
v.c=1.4
v.r=A.oV.j(0.7).gp(0)
c0.cQ(w,-2.4,1.6,!1,v)}break
case"tv":w=B.bx(D.fxf,A.iF)
v=B.M()
v.r=M.nl.gp(0)
c0.aq(w,v)
b1=B.bx(D.fxc,A.hv)
if(c1.fx>0&&!c1.x){b8=c0.c
J.bs(b8.save())
b8.clipRRect(B.nq(b1),$.n1(),!0)
b8.translate(-33,-21)
K.hc0(c0,D.fE8,c1.at,b2.b.d,c1.ax,-1,b3,b3)
b8.restore()
b8=B.M()
b8.r=A.bf.gp(0)
c0.P(D.eHe,1.6,b8)}else{w=B.M()
w.r=D.x3.gp(0)
c0.aq(b1,w)
b8=new B.aK(b8.r,A.ak,b3,b3,B.a([],x.v))
b8.E(new B.b0(-33,-21))
b8.E(new B.aq(-10,-21))
b8.E(new B.aq(-33,0))
b8.E(new B.bA())
w=B.M()
w.r=A.c.j(0.05).gp(0)
c0.ae(b8,w)}b8=B.M()
b8.r=A.bw.gp(0)
c0.aF(D.fwy,b8)
break}C.iMB(c0,c1,b2.b.d,b2.gcgM())
if(t)b2.lQ(c0,"\u2716",D.eKo,A.aC,14)
if(s)c0.c.restore()},
aUn(d,e,f,g){var w,v,u,t,s,r,q,p,o=new C.bOq(),n=e.d,m=e.b,l=n-m,k=e.a,j=m+l*0.06,i=k+l*0.16,h=new B.a5(k,j,i,j+l*0.88)
j=l*0.08
k=B.bx(h,new B.aO(j,j))
$.U()
w=B.M()
w.san(o.$2(h,D.dl7))
d.aq(k,w)
i-=0.5
w=l*0.2
k=e.c-w
v=new B.a5(i,m,k,n)
u=k-i
t=i+u*0.66
s=B.M()
s.san(o.$2(v,D.dKK))
d.aF(new B.a5(i,m,t,n),s)
s=B.M()
s.san(o.$2(v,D.dje))
d.aF(new B.a5(t,m,k,n),s)
k-=0.5
s=m+j
n=l*0.12
r=k+n
q=new B.a5(k,s,r,s+l*0.84)
s=B.M()
s.san(o.$2(q,D.aFO))
d.aF(q,s)
r-=0.5
s=m+l*0.3
p=new B.a5(r,s,r+l*0.1,s+l*0.4)
s=l*0.05
s=B.bx(p,new B.aO(s,s))
r=B.M()
r.san(o.$2(p,D.aFO))
d.aq(s,r)
r=i+2
s=m+l*0.18
o=B.M()
o.r=A.c.j(0.18).gp(0)
d.aF(new B.a5(r,s,r+(u-4),s+j),o)
if(f){o=l*0.42
this.lQ(d,"+",new B.m(t+u*0.08,m+n),A.di,o)
if(g!=null)this.lQ(d,g,new B.m(i+u*0.12,m+w),A.bP,o)}},
bNI(d,e,f){return this.aUn(d,e,!0,f)},
bNH(d,e,f){return this.aUn(d,e,f,null)},
bKz(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=a6.e,a4=B.v(a3===A.h.ba(a3)?A.h.S(a3):a3)+"V"
if(a3<=2){a2.bNI(a5,D.fx3,a4)
a2.lQ(a5,"\u2212",D.eJZ,A.ab,12)
a2.lQ(a5,"+",D.eGT,A.aQ,12)
$.U()
w=B.M()
w.r=A.bz.gp(0)
a5.aF(D.fwS,w)
w=a6.as
v=B.M()
v.r=B.ap(A.aC,A.bf,w).gp(0)
a5.aF(new B.a5(-22,15,-22+44*w,19),v)
if(a6.as<=0.02)a2.lQ(a5,"FLAT",D.eJv,A.bZ,9)}else if(a3<=4.5){u=a3>3?3:2
t=u*13+6
w=-t/2
v=w+t
s=new B.a5(-31,w,31,v)
r=B.bx(s,A.jM)
$.U()
q=B.M()
q.san(D.cgo.aB(0,s))
a5.aq(r,q)
for(r=w+3,p=0;p<u;++p){q=r+p*13
a2.bNH(a5,new B.a5(-27,q,25,q+11.5),!1)}for(q=r+(t-6),o=0;o<2;++o){n=D.dj8[o]
$.U()
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=A.dY.gp(0)
a5.aF(new B.a5(n,r,n+1.6,q),m)}a2.lQ(a5,a4,new B.m(-9,v+1),A.aQ,10)
a2.lQ(a5,"+",new B.m(25,w-13),A.aQ,11)}else if(a3<=9){l=new B.a5(-18,-16,18,18)
w=B.bx(l,A.hv)
v=$.U()
r=B.M()
r.san(D.cgF.aB(0,l))
a5.aq(w,r)
k=new B.a5(-18,-4,18,18)
r=B.rp(k,A.hv,A.hv,A.bJ,A.bJ)
w=B.M()
w.san(D.awk.aB(0,k))
a5.aq(r,w)
j=new B.a5(-18,-16,18,-11)
w=B.rp(j,A.bJ,A.bJ,A.hv,A.hv)
r=B.M()
r.san(D.ch5.aB(0,j))
a5.aq(w,r)
i=B.M()
i.san(D.eTP.aB(0,D.fwC))
a5.P(D.aQ4,4,i)
r=B.a([],x.v)
h=new B.aK(v.r,A.ak,null,null,r)
for(g=0;g<6;++g){f=g*3.141592653589793/3
w=7+Math.cos(f)*5
v=-19+Math.sin(f)*5
if(g===0){w=new B.b0(w,v)
r.push(w)
v=h.f
if(v!=null)w.aj(v)
h.ac()}else{w=new B.aq(w,v)
r.push(w)
v=h.f
if(v!=null)w.aj(v)
h.ac()}}h.E(new B.bA())
a5.ae(h,i)
$.U()
w=B.M()
w.r=A.cy.gp(0)
a5.P(D.eI3,2,w)
a2.lQ(a5,"9V",D.eKr,A.c,13)
a2.lQ(a5,"+",D.eJr,A.aQ,11)}else{e=new B.a5(-34,-12,34,18)
w=B.bx(e,A.hv)
$.U()
v=B.M()
v.san(D.ceb.aB(0,e))
a5.aq(w,v)
d=new B.a5(-36,-18,36,-10)
v=B.bx(d,D.eTX)
w=B.M()
w.san(D.awB.aB(0,d))
a5.aq(v,w)
for(g=0;g<6;++g){w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=A.ay.gp(0)
a5.P(new B.m(-14+g*5.6,-14),1.6,w)}w=B.M()
w.r=A.by.j(0.92).gp(0)
a5.aF(D.fxd,w)
for(o=0;o<2;++o){w=D.cJp[o]
n=w.a
a0=w.b
a1=B.c1(new B.m(n,-21),7,8)
w=B.bx(a1,A.FE)
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.san(D.ceK.aB(0,a1))
a5.aq(w,v)
v=B.bx(B.c1(new B.m(n,-24),3.5,9),A.FE)
w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=a0.gp(a0)
a5.aq(v,w)}a2.lQ(a5,"\u2212",D.eK_,A.ab,11)
a2.lQ(a5,"+",D.eGO,A.aC,11)
a2.lQ(a5,"12V",H.aPZ,A.ay,11)}},
aE(d){return!0}}
C.nm.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.a
A.d.a7(k)
A.d.a7(d.b)
w=B.S(x.N,x.Y)
for(v=this.c,u=v.length,t=0;t<v.length;v.length===u||(0,B.I)(v),++t){s=v[t].a
r=s[1]
q=s[2]
p=s[3]
o="p"+d.c++
n=new C.um(o,r,q,p)
n.auL(o,r,q,p)
k.push(n)
J.io(s[4],new C.cyY(n))
w.n(0,s[0],n)}for(k=this.d,v=k.length,t=0;t<k.length;k.length===v||(0,B.I)(k),++t){u=k[t].a
m=w.h(0,u[0])
l=w.h(0,u[2])
if(m!=null&&l!=null)d.aoC(m,u[1],l,u[3])}}}
C.alS.prototype={
R(){var w=x.N
return new C.alT(B.c3(2000,1,1,0,0,0,0,0),A.J,A.az,B.S(w,x.gl),B.aT(w),$,A.bG,0,B.a([],x.X),null,null)}}
C.alT.prototype={
ahF(d){var w=this,v=w.ch
if(v!=null)v.a3(0)
w.l(new C.bO3(w,d))
w.ch=B.cE(A.mB,new C.bO4(w))},
t(){var w=this.ch
if(w!=null)w.a3(0)
w=this.db
if(w!=null)w.a3(0)
this.bA3()},
a3_(d,e){return this.cpH(d,e)},
b6V(d){return this.a3_(d,!1)},
cpH(d,e){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$a3_=B.e(function(f,g){if(f===1)return B.f(g,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
r=d.at
q=e?A.o6:A.zv
p=d.b
w=3
return B.b(K.hzz(s,r,p,d.ax<3.2,q,$.r5().h(0,p).b),$async$a3_)
case 3:o=g
t.cy=!1
if(o!=null)d.at=o
case 1:return B.h(u,v)}})
return B.i($async$a3_,v)},
cCQ(d){var w=this,v=new B.W(Date.now(),0,!1),u=w.CW.bY(0,d.a,new C.bO5()),t=J.cK(u)
t.K(u,v)
t.bt(u,new C.bO6(v))
if(t.gI(u)>=4){t.a7(u)
t=w.db
if(t!=null)t.a3(0)
w.a4m(d)
return}if(t.gI(u)===3){t=w.db
if(t!=null)t.a3(0)
w.db=B.cE(A.j6,new C.bO7(w,u,d))}},
a2E(d){return this.cnW(d)},
cnW(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$a2E=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
w=3
return B.b(C.iNU(s,d.b,A.h.S(A.h.F(t.a.c.d*0.12,1)*100)),$async$a2E)
case 3:t.cy=!1
case 1:return B.h(u,v)}})
return B.i($async$a2E,v)},
a4m(d){return this.cAi(d)},
cAi(d){var w=0,v=B.j(x.H),u=this,t
var $async$a4m=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(A.L,null,new C.bO1(u,d),t,!0,!0,!0,null,!1,!1,x.H),$async$a4m)
case 2:return B.h(null,v)}})
return B.i($async$a4m,v)},
Y(){this.a5()
this.bmb()
this.mA()},
bmb(){this.a.c.e=new C.bOn(this)},
mU(d){var w,v,u,t,s,r,q=this,p="tri",o="noise"
q.a.c.wp(0,d)
for(w=q.a.c.a,v=w.length,u=q.cx,t=0;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
r=D.mQ.h(0,s.b)
if((r==null?null:r.b)!==D.Bx)continue
if(s.fx>0&&!s.x){q.a.toString
if(!u.q(0,s.a)&&!q.cy){u.K(0,s.a)
q.a3_(s,!0)}}else u.U(0,s.a)}if((q.ax+=d)>0.16){q.ax=0
for(w=q.a.c.a,v=w.length,t=0;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
if(s.x)continue
switch(s.b){case"buzzer":u=s.fx
if(u>0.2)G.dI(520,"",110,0,0.16*u,"square")
break
case"motor":u=s.fx
if(u>0.08)G.dI(60+u*55,"",130,0,0.12,p)
break
case"heater":if(s.fx>0.2)u=A.cX.ah()<0.5
else u=!1
if(u)G.dI(2400,"",25,0,0.12*s.fx,o)
break
case"radio":if(s.fx>0){G.dI(900+A.cX.aw(800),"",90,0,0.1,o)
if(A.cX.ah()<0.35)G.dI(300+A.cX.aw(6)*70,"",150,0,0.12,p)}break
case"tv":if(s.fx>0)u=A.cX.ah()<0.4
else u=!1
if(u)G.dI(3000,"",40,0,0.07,o)
break
case"speaker":if(s.fx>0)G.dI(330+A.n.F(110*A.h.bb(q.a.c.d*3),4),"",140,0,0.14,p)
break
case"siren":if(s.fx>0)G.dI((A.h.bb(q.a.c.d*2)&1)===0?700:950,"",150,0,0.12,"square")
break
case"fan":u=s.fx
if(u>0.1)G.dI(90+u*40,"",140,0,0.04,o)
break
case"toycar":u=s.fx
if(u>0.1)G.dI(70+u*60,"",130,0,0.1,p)
break
case"kettle":if(s.fx>0)u=A.cX.ah()<0.5
else u=!1
if(u)G.dI(1200,"",30,0,0.07,o)
break
case"turbine":u=s.f
if(u>0.1)G.dI(80,"",150,0,0.05*u,o)
break
case"crank":u=s.f
if(u>0.15)G.dI(110+u*140,"",70,0,0.08,"saw")
break}}}w=q.a.w
if(w!=null)w.$0()
q.l(new C.bOo())},
be7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
for(w=this.a.c.a,v=w.length,u=d.a,t=d.b,s=null,r=24,q=0;q<w.length;w.length===v||(0,B.I)(w),++q){p=w[q]
for(o=p.b,n=0;n<2;++n){m=this.at
l=p.c
k=n===0?-1:1
j=D.mQ.am(0,o)?(p.ch-1)*38:0
j=l*m.a+k*(42+j)-u
m=p.d*m.b-t
i=Math.sqrt(j*j+m*m)
if(i<r){s=new B.y(p,n)
r=i}}}return s},
b7A(d){var w,v,u,t,s,r,q,p,o
for(w=this.a.c.a,v=B.T(w).k("d9<1>"),w=new B.d9(w,v),w=new B.bP(w,w.gI(0),v.k("bP<aj.E>")),u=d.a,v=v.k("aj.E"),t=d.b;w.A();){s=w.d
if(s==null)s=v.a(s)
r=s.c
q=this.at
p=s.d
o=D.mQ.am(0,s.b)?s.ch:1
if(Math.abs(u-r*q.a)<36*o&&Math.abs(t-p*q.b)<26*o)return s}return null},
cQa(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
for(w=this.a.c.b,v=w.length,u=a2.a,t=a2.b,s=null,r=16,q=0;q<w.length;w.length===v||(0,B.I)(w),++q){p=w[q]
o=p.a
n=this.at
m=o.c
l=p.b===0?-1:1
k=D.mQ.am(0,o.b)?(o.ch-1)*38:0
k=m*n.a+l*(42+k)
n=o.d*n.b
o=p.c
l=this.at
m=o.c
j=p.d===0?-1:1
i=D.mQ.am(0,o.b)?(o.ch-1)*38:0
i=m*l.a+j*(42+i)
l=o.d*l.b
h=C.hZB(new B.m(k,n),new B.m(i,l),p)
for(o=h.a,m=h.b,g=1;g<20;++g){f=g/20
j=1-f
e=j*j
j=2*f*j
d=f*f
a0=k*e+o*j+i*d-u
d=n*e+m*j+l*d-t
a1=Math.sqrt(a0*a0+d*d)
if(a1<r){r=a1
s=p}}}return s},
ahD(){this.a.toString
this.l(new C.bNt())},
bwJ(d){var w,v,u,t,s,r,q,p=this,o=null,n=0
for(;;){if(!(n<6&&o==null))break
for(w=0.13+n*0.15,v=0;v<3;++v){u=D.dmS[v]
if(!A.d.aR(p.a.c.a,new C.bOp(u,w))){o=new B.m(u,w)
break}}++n}t=p.a.c
s=o==null
r=s?A3.Bm:o
s=s?A3.Bm:o
q=t.anM(0,d,r.a,s.b)
s=p.a.d
if(s!=null)s.n(0,q.a,0)
p.d=q
p.x=null
G.dI(1200,"",50,0,0.3,"tri")
p.ahD()},
C(d){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
w=B.a([],x.s)
for(v=0;v<76;++v)w.push(D.Up[v].a)
u=w.length
t=u>8
s=t?A.d.dq(w,0,A.n.ao(u+1,2)):w
r=t?A.d.fC(w,A.n.ao(w.length+1,2)):A.M
q=n.a.d
if(q!=null){w=B.a3(q).k("cx<1>")
w=B.B(new B.cx(q,w),w.k("L.E"))
u=w.length
v=0
for(;v<w.length;w.length===u||(0,B.I)(w),++v){p=w[v]
o=q.h(0,p)
q.n(0,p,Math.min(1,(o==null?1:o)+0.03))}}w=B.a([],x.p)
n.a.toString
w.push(n.b7p(s,!0))
n.a.toString
if(t)w.push(n.b7p(r,!0))
w.push(B.E(B.cg(new C.bOm(n,q)),1))
return B.w(w,A.l,null,A.e,A.i,0,A.p)},
b7p(d,e){var w,v,u,t,s,r,q,p=null,o=A.c.j(0.08),n=x.p,m=B.a([],n)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.I)(d),++v){u=d[v]
t=$.r5()
s=t.h(0,u).d.j(0.14)
r=new B.aO(14,14)
q=new B.ax(t.h(0,u).d.j(0.5),1,A.r,-1)
m.push(B.aA(p,B.q(p,B.w(B.a([B.c(t.h(0,u).c,p,p,p,p,p,p,A.yl,p,p,p),B.c(t.h(0,u).b,p,1,A.a2,p,p,p,A.oy,p,p,p)],n),A.l,p,A.ba,A.i,0,A.p),A.f,p,p,new B.p(s,p,new B.bE(q,q,q,q),new B.bc(r,r,r,r),p,p,A.m),p,p,p,L.o7,p,p,p,62),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bNu(this,u),p,p,p,p,p,p,!1,A.a4))}return B.q(p,B.ck(m,p,p,A.hj,p,p,A.aJ,!1),A.f,p,p,new B.p(L.CS,p,new B.bE(A.a1,A.a1,new B.ax(o,1,A.r,-1),A.a1),p,p,p,A.m),p,58,p,p,p,p,p,p)},
crV(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=a2.b,a1=$.r5().h(0,a0)
a1.toString
w=a2.dy
v=a2.fr
u=new C.bNQ(e,a1)
t=new C.bNP()
s=B.o(20)
r=a1.d
q=B.K(r.j(0.55),A.r,1.3)
p=B.a([new B.ac(0,A.G,r.j(0.18),A.cC,16)],x.V)
o=r.j(0.18)
n=B.o(10)
n=B.q(A.z,B.c(a1.c,d,d,d,d,d,d,A.yl,d,d,d),A.f,d,d,new B.p(o,d,d,n,d,d,A.m),d,34,d,d,d,d,d,34)
o=B.E(B.c(a1.b,d,1,A.a2,d,d,d,B.l(d,d,r,d,d,d,d,d,d,d,d,15,d,d,A.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
m=B.o(999)
l=B.K(A.aS,A.r,1)
k=x.p
m=B.a([B.A(B.a([n,A.aa,o,B.aA(d,B.q(d,B.c(e.f?"Less":"About",d,d,d,d,d,d,A.Xx,d,d,d),A.f,d,d,new B.p(d,d,l,m,d,d,A.m),d,d,d,d,A.p3,d,d,d),A.y,!1,D.hSq,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.bNB(e),d,d,d,d,d,d,!1,A.a4),B.aI(d,d,d,d,D.c8z,d,d,d,new C.bNC(e,a2),d,d,d,d,"Remove part",A.cp),B.aI(d,d,d,d,As.RP,d,d,d,new C.bND(e),d,d,d,d,d,A.cp)],k),A.l,d,A.e,A.i,0,d,d)],k)
if(e.f)A.d.u(m,B.a([B.c(a1.e,d,d,d,d,d,d,A.LW,d,d,d),A.cR,B.c("How it is made: "+a1.f,d,d,d,d,d,d,A_.aZP,d,d,d)],k))
m.push(A.aj)
if(a2.x)m.push(D.h6q)
else m.push(new B.C(A.eW,B.A(B.a([t.$2(A.h.a2(Math.abs(a2.dy),2),"VOLTS"),A.b5,t.$2(A.h.a2(Math.abs(a2.fr)*1000,0),"MILLIAMPS"),A.b5,t.$2(A.h.a2(Math.abs(w*v),2),"WATTS")],k),A.l,d,A.e,A.i,0,d,d),d))
j=e.a.c.bk3(a2)
if(j!=null){a1=(a2.x?A.aC:A.as).j(0.14)
w=B.o(10)
v=B.K((a2.x?A.aC:A.as).j(0.5),A.r,1)
m.push(new B.C(A.hr,B.q(d,B.c((a2.x?"Why it burnt out":"Why it is not working")+": "+j,d,d,d,d,d,d,D.h2d,d,d,d),A.f,d,d,new B.p(a1,d,v,w,d,d,A.m),d,d,d,d,A.ct,d,d,d),d))}if(C.hwP(a0)){a1=B.a([],k)
for(i=0;i<10;i=h){h=i+1
a1.push(new B.C(A.eW,new E.e8("CH "+h,a2.at===i,new C.bNH(e,a2,i),d,r,d),d))}a1=B.cb(B.A(a1,A.l,d,A.e,A.i,0,d,d),A.t,d,A.y,d,d,d,d,d,A.aJ)
if(e.a.c.rX(a2)){w=F.Ud[A.n.F(a2.at,10)]
v=e.f?" Tap the TV 3 times quickly to open the big screen.":""
v="Showing: "+w.a+"."+v
w=v}else w="The TV is off. Give it power with the + dot towards the battery +."
a1=B.a([A.aj,a1,A.at,B.c(w,d,e.f?4:1,A.a2,d,d,d,N.hL,d,d,d)],k)
if(e.a.c.rX(a2))a1.push(new E.fQ(A.xw,"Open big screen",new C.bNI(e,a2),r,d))
A.d.u(m,a1)}if(D.mQ.am(0,a0)&&!C.hwP(a0)){a1=B.a([A.aj],k)
if(e.f||!e.a.c.rX(a2))a1.push(B.c(e.a.c.rX(a2)?"Playing NGMY ads. Tap it 3 times quickly, or press the button, to open it and use its apps. Tap it 4 times to make it bigger.":"It is off. Too few volts and it stays dark, too many and it burns out. Bring big battery volts down with a step-down converter.",d,d,d,d,d,d,N.hL,d,d,d))
if(e.a.c.rX(a2))a1.push(new E.fQ(A.Rr,"Open the "+$.r5().h(0,a0).b,new C.bNJ(e,a2),r,d))
A.d.u(m,a1)}if(D.mQ.am(0,a0))A.d.u(m,B.a([A.aj,new E.fQ(A.E6,"Make it bigger (or tap it 4 times)",new C.bNK(e,a2),r,d)],k))
e.a.toString
a1=a0==="buck"
if(a1||a0==="regulator"){w=A.h.a2(a2.db,1)
if(e.a.c.rX(a2))v=a2.dx
else{e.a.toString
v=a0==="regulator"?5:a2.e}v=B.a([A.aj,B.c("Volts in: "+w+" V   \u2192   Volts out: "+A.h.a2(v,1)+" V",d,d,d,d,d,d,D.fWZ,d,d,d)],k)
if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dHu[g]
w=f===A.h.ba(f)?A.h.S(f):f
a1.push(new E.e8(B.v(w)+" V out",a2.e===f,new C.bNL(e,a2,f),d,r,d))}v.push(new B.C(A.kR,B.bV(A.bE,a1,A.bp,d,0,6),d))}if(a0==="regulator")v.push(D.hlN)
A.d.u(m,v)}if(e.a.c.NN(a2)&&!a2.x){a1=A.h.a2(a2.cx,2)
w=A.h.a2(e.a.c.Bb(a2),2)
v=e.a.c
o=v.ars(a2)?"   \u26a0 OVERLOADED":""
a1=B.c("Supplying "+a1+" A of the "+w+" A it can give"+o,d,d,d,d,d,d,B.l(d,d,v.ars(a2)?A.bZ:A.el,d,d,d,d,d,d,d,d,12.5,d,d,A.C,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)
w=B.o(4)
o=A.h.D(a2.cx/e.a.c.Bb(a2),0,1)
v=e.a.c.ars(a2)?A.aC:A.bf
m.push(new B.C(A.hr,B.w(B.a([a1,A.cR,B.bv(w,B.jM(A.bz,d,d,5,d,o,new B.lh(v,x.c)),A.ap)],k),A.B,d,A.e,A.i,0,A.p),d))}a1=a0==="battery"
if(a1&&a2.e===1.5){w=a2.as
v=A.h.S(w*100)
if(w<=0.02)w="  (flat: charge it first with a solar panel, + to +, \u2212 to \u2212)"
else w=w>=0.99?"  (full)":"  (charging fills it up)"
m.push(new B.C(A.hr,B.c("Charge: "+v+"%"+w,d,d,d,d,d,d,D.fQk,d,d,d),d))}if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.duS[g]
w=f===1.5?"1.5 V (rechargeable)":B.v(f)+" V"
a1.push(new E.e8(w,a2.e===f,new C.bNM(e,a2,f),d,r,d))}m.push(B.bV(A.bE,a1,A.bp,d,0,6))}if(a0==="resistor"){a1=B.a([],k)
for(g=0;g<5;++g){f=D.djC[g]
w=f>=1000?"1 k\u03a9":""+A.n.S(f)+" \u03a9"
a1.push(new E.e8(w,a2.r===f,new C.bNN(e,a2,f),d,r,d))}m.push(B.bV(A.bE,a1,A.bp,d,0,6))}if(a0==="solar")m.push(u.$3("Sunlight",a2.f,new C.bNO(a2)))
if(a0==="turbine")m.push(u.$3("Wind",a2.f,new C.bNE(a2)))
if(a0==="pot")m.push(u.$3("Knob",a2.f,new C.bNF(a2)))
if(a0==="ldr")m.push(u.$3("Light",a2.f,new C.bNG(a2)))
if(a0==="crank")m.push(D.hgY)
if(a0==="switch")m.push(B.c(a2.w?"Closed: the loop is joined up.":"Open: the loop is broken.",d,d,d,d,d,d,N.hL,d,d,d))
return B.q(d,new B.cO(D.bbn,B.cb(B.w(m,A.B,d,A.e,A.P,0,A.p),A.t,d,A.y,d,d,d,d,d,A.ah),d),A.f,d,d,new B.p(F.a_g,d,q,s,p,d,A.m),d,d,D.hRq,d,D.bIt,d,d,d)}}
C.bgs.prototype={}
C.Xn.prototype={
R(){return new C.aHy(C.hD7(),new B.cB(null,x.gJ),B.aT(x.S))}}
C.aHy.prototype={
Y(){this.a5()
$.aS.bl$.push(this)
this.ahE()},
ahE(){var w=0,v=B.j(x.H),u,t=this,s,r
var $async$ahE=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(C.fYR(),$async$ahE)
case 3:r=e
if(t.c==null){w=1
break}if(r!=null&&t.d.a.length===0){s=C.iN0(t.d,r)
if(s!=null){t.l(new C.e9b(t,s))
t.Q=r}}t.as=!0
case 1:return B.h(u,v)}})
return B.i($async$ahE,v)},
GD(){var w,v=this
if(!v.as)return
w=C.iCE(v.d,v.f,v.r)
if(w===v.Q)return
v.Q=w
C.bKy(w)},
j5(d){if(d!==A.fO)this.GD()},
t(){$.aS.hS(this)
this.GD()
this.a4()},
cgO(){var w,v,u,t,s,r,q=this,p=null
if(++q.w%15===0){w=q.d
v=w.a
u=B.T(v).k("X<1>")
t=new B.X(v,new C.e9k(q),u).gI(0)
s=new B.X(v,new C.e9l(),u).gI(0)
r=new B.X(v,w.gd4V(),u).gI(0)
if(t!==q.x||s!==q.y||r!==q.z)q.l(new C.e9m(q,t,s,r))}if(A.n.F(q.w,45)===0)q.GD()
if(A.n.F(q.w,10)===0){w=q.f
$.akX()
w=w>=11}else w=!0
if(w)return
w=q.r
if(!w.q(0,q.f)&&$.akX()[q.f].c.$1(q.d)){w.K(0,q.f)
C.Kq("bell",B.a([0,4,7,12],x.t),700,0.45)
q.l(new C.e9n())
q.GD()
w=q.c
w.toString
w=B.KU(w)
if(w!=null)w.T(B.b3(p,p,p,p,p,A.t,p,B.c("\u2705 Challenge done: "+$.akX()[q.f].a+". Tap the flag for the next one.",p,p,p,p,p,p,p,p,p,p),p,A.m5,p,p,p,p,p,p,p,p,p,p))}},
akB(){var w=0,v=B.j(x.H),u=this,t
var $async$akB=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cf(null,null,!0,null,new C.e9a(u),t,null,!0,!0,x.H),$async$akB)
case 2:return B.h(null,v)}})
return B.i($async$akB,v)},
b4y(d,e,f,g,h){var w=null,v=f.j(0.12),u=B.o(12),t=B.K(f.j(0.45),A.r,1)
u=B.a([B.ao(w,B.q(w,B.V(d,f,w,w,w,18),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,34,w,w,w,w,w,34),w,w,4,w,2,w)],x.p)
if(h!=null)u.push(B.ao(w,h,w,w,w,-1,-3,w))
return B.aA(w,B.fJ(new B.a4(40,38,new B.am(A.a0,w,A.ac,A.f,u,w),w),w,e,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a4)},
b4x(d,e,f,g){return this.b4y(d,e,f,g,null)},
avt(d,e,f,g){var w=null,v=f.j(0.1),u=B.o(10),t=B.K(f.j(0.4),A.r,1)
return B.E(B.aA(w,B.q(w,B.A(B.a([B.V(d,f,w,w,w,15),A.dU,new B.cZ(1,A.c6,B.c(e,w,1,A.a2,w,w,w,B.l(w,w,f,w,w,w,w,w,w,w,w,12,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),A.l,w,A.ba,A.i,0,w,w),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,28,w,w,w,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a4),1)},
aiS(){var w=0,v=B.j(x.H),u=this,t
var $async$aiS=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.a6(t,!1).c7(B.e2(new C.e96(u),!1,null,x.H)),$async$aiS)
case 2:t=u.e.gbo()
if(t!=null)t.bmb()
if(u.c!=null)u.l(new C.e97())
u.GD()
return B.h(null,v)}})
return B.i($async$aiS,v)},
bNP(){var w,v,u,t,s=null,r=this.f
$.akX()
if(r>=11)return s
w=this.r
v=w.q(0,r)
r=v?A.bk:A.aC
u=B.o(9)
t=B.K(L.CS,A.r,1.5)
return B.q(s,B.at(B.c(v?"\u2713":""+(11-w.a),s,s,s,s,s,s,A.yq,s,s,s),s,s,s),A.f,s,D.bbd,new B.p(r,s,t,u,s,s,A.m),s,s,s,s,A.fe,s,s,s)},
alL(){var w=0,v=B.j(x.H),u=this,t
var $async$alL=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(F.nj,null,new C.e9j(u),t,!0,!0,!0,A.k9,!1,!1,x.H),$async$alL)
case 2:return B.h(null,v)}})
return B.i($async$alL,v)},
cgP(d,e){var w,v,u,t,s=this,r=null,q=A.c.j(0.08),p=B.aA(r,B.q(r,D.c57,A.f,r,r,new B.p(A.c.j(0.07),r,r,r,r,r,A.a6),r,34,r,r,r,r,r,34),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e9p(d),r,r,r,r,r,r,!1,A.a4),o=B.o(11)
o=B.q(r,D.bhe,A.f,r,r,new B.p(A.bt,r,B.K(A.aH.j(0.45),A.r,1),o,r,r,A.m),r,34,r,r,r,r,r,34)
w=s.d.a.length
if(w===0)w="Pick a part to start"
else{v=s.x
u=s.y
u=u>0?" \xb7 "+u+" burnt":""
t=s.z>0?" \xb7 \u26a0 overloaded":""
t=""+w+" parts \xb7 "+v+" working"+u+t
w=t}v=x.p
return B.q(r,B.w(B.a([B.A(B.a([p,A.aa,o,A.aa,B.E(B.w(B.a([D.hjG,B.c(w,r,1,A.a2,r,r,r,B.l(r,r,s.y>0||s.z>0?A.f1:A.hq,r,r,r,r,r,r,r,r,11.5,r,r,A.O,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v),A.B,r,A.e,A.i,0,A.p),1),new C.aBm(s.gcnE(),r),A.uA,s.b4x(A.rx,"Construction Lab: real 3D wiring, plumbing and a house",A.cY,new C.e9q(s,d)),s.b4y(A.mb,"Challenges",A.aQ,s.gcFx(),s.bNP()),s.b4x(A.E1,"How to play",A.aH,new C.e9r(d,e))],v),A.l,r,A.e,A.i,0,r,r),A.aj,B.A(B.a([s.avt(A.of,"Circuits",A.bj,s.gcy9()),A.b5,s.avt(A.p8,"Repair",A.aQ,new C.e9s(s)),A.b5,s.avt(I.xu,"Clear",A.bZ,new C.e9t(s))],v),A.l,r,A.e,A.i,0,r,r)],v),A.l,r,A.e,A.P,0,A.p),A.f,r,r,new B.p(L.CS,r,new B.bE(A.a1,A.a1,new B.ax(q,1,A.r,-1),A.a1),r,r,r,A.m),r,r,r,r,D.bNG,r,r,r)},
C(d){var w=this,v=null
$.avJ="tech"
return B.c5(v,A.c7,B.bl(!0,B.w(B.a([w.cgP(d,"Build real circuits.\n\n1. Tap a part in the tool rows at the top to put it on the board. Drag it around.\n2. Drag from a round dot on one part to a round dot on another to join them with a wire. A circuit only works when it makes a complete loop from the battery, through the parts, and back.\n3. Tap a part to read what it does and how it is made, and to change it (battery volts, sunlight, resistor size). Tap a switch to flip it, and a crank to spin it.\n\nThe maths is real: bulbs get brighter with more volts and burn out with too many, LEDs need a resistor, and moving dots on the wires show current flowing.\n\nEvery battery and solar panel can only give so many amps. Connect too many gadgets and a warning sign appears on it: the volts sag and gadgets switch off. Take some gadgets off, or use a bigger battery.\n\nYour board is saved by itself, so it is still there when you come back.\n\nThe AI button at the top is the AI Inventor: say what you want to make and watch it being built on your board. The flag button shows your challenges, with a number on it for how many are left.\n\nLots of tools: two rows above the board (swipe sideways to see them all). A phone burns out above 7 volts, so use a step-down converter (it brings big battery volts down) to run a phone and a TV from one battery. A diode lets electricity go one way only. Appliances, toys and machines each need the right volts. A TV needs 6+ volts and shows 10 NGMY channels, a remote and apps: tap it 3 times quickly for the big screen. A phone plays NGMY ads and has apps too. A 1.5 V battery starts flat and must be charged with a solar panel first. If something does not work, tap it: it tells you why (backwards, burnt, flat battery, overloaded, loop not finished...).\n\nOpen Ready-made circuits to see how a flashlight, radio, TV or solar lamp is wired."),B.E(C.hBY(w.d,w.e,w.gcgN(),v),1)],x.p),A.l,v,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!0),v,!1,!1,v,v)}}
C.aBm.prototype={
R(){return new C.bew(null,null)}}
C.bew.prototype={
gaBN(){var w,v=this,u=v.d
if(u===$){w=B.br(null,A.Z,null,1,null,v)
w.cV(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
t(){this.gaBN().t()
this.bBs()},
C(d){var w=null,v=this.a.c
return B.aA(w,B.fJ(new B.a4(42,42,B.ca(this.gaBN(),new C.cQQ(this),w),w),w,"AI Inventor: say what you want to make",w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a4)}}
C.bev.prototype={
a6(d,e){var w,v,u,t=null,s=e.en(A.J),r=e.a*0.41,q=this.b*3.141592653589793,p=q*2,o=(Math.sin(p)+1)/2
$.U()
w=B.M()
w.r=A.b4.j(0.25+0.15*o).gp(0)
w.y=O.p4
d.P(s,r+2+o*2,w)
w=B.M()
w.san(D.eTu.aB(0,B.c0(s,r)))
d.P(s,r,w)
v=B.M()
v.b=A.ae
v.c=2.2
v.san(new B.hh(A.z,0,6.283185307179586,A.w,D.d8U,t,new B.na(p)).aB(0,B.c0(s,r)))
d.P(s,r,v)
p=new C.cQP(d)
p.$3(s.a_(0,A.up),8+o*1.5,1)
q*=4
p.$3(s.a_(0,D.eIa),3.2,0.5+0.5*Math.sin(q))
p.$3(s.a_(0,D.eKv),2.6,0.5+0.5*Math.cos(q))
u=B.h2(t,A.cK,t,t,t,D.fMB,A.a8,A.cb,t,A.e8,A.cc)
u.eO()
u.a6(d,s.a_(0,new B.m(-u.b.c/2,5)))},
aE(d){return d.b!==this.b}}
C.aBH.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.aBI.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bA2()}}
C.aOh.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bDw.prototype={}
C.ha.prototype={}
C.KV.prototype={
a9(){return"ScreenStyle."+this.b}}
C.mx.prototype={}
C.X6.prototype={
R(){return new C.aHo(A3.Bm,null,null)}}
C.aHo.prototype={
gacC(){var w,v=this,u=v.d
if(u===$){w=B.br(null,A.p2,null,1,null,v)
w.cv(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
gadn(){var w=D.mQ.h(0,this.a.c)
return w==null?D.aW5:w},
t(){if(this.f){P.Ds(X.LO)
P.bIZ()}this.gacC().t()
this.bDk()},
gCB(){var w=this.gacC().y
w=w==null?null:A.n.ao(w.a,1000)
return(w==null?0:w)/1000},
Pn(){var w,v=this,u=v.e
if(u==null)return null
w=F.iA[u].e
if(w===-2)return null
if(w===-1)return A.n.F(v.y+A.h.bb(Math.max(0,v.gCB()-v.z)/10),14)
return w},
L4(d){this.l(new C.e57(this,d))},
b7W(d){this.l(new C.e58(this,d,14))},
aFR(d){var w=this.Pn()
if(w==null)w=d>0?-1:0
return this.b7W(w+d)},
cKE(d,e){if(e.a<=0||e.b<=0||this.Pn()==null)return
this.l(new C.e5i(this,d,e))},
afy(){return this.c8V()},
c8V(){var w=0,v=B.j(x.H),u,t=this,s,r,q
var $async$afy=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:r={}
q=t.Pn()
if(q==null){w=1
break}r.a=!1
s=t.c
s.toString
w=3
return B.b(B.bW(A.L,null,new C.e56(r,q),s,!0,!0,!0,null,!1,!1,x.H),$async$afy)
case 3:if(t.c!=null&&r.a)t.b7W(q)
case 1:return B.h(u,v)}})
return B.i($async$afy,v)},
cMc(){var w=this,v=!w.f
w.l(new C.e5j(w,v))
if(v){P.Ds(X.adg)
P.hxL(w.gadn().b===D.y6)}else{P.Ds(X.LO)
P.bIZ()}},
cgS(){var w,v=this
if(!v.f)return
B.jL()
v.l(new C.e5k(v))
w=v.c.M(x.q).f
w.NB()
if(v.r)w.T(F.aYf)},
aSH(d){return B.cg(new C.e5_(this,d))},
crj(d){var w,v=this,u=null,t=v.gCB(),s=t-v.w,r=s<1.4?new K.b1Y(v.x,s):u
if(F.iA[d].e===-1){w=Math.max(0,t-v.z)
return new C.ahy(d,w,r,A.n.F(v.y+A.h.bb(w/10),14),u)}return new C.ahy(d,t,r,u,u)},
b1s(d){var w=null,v=A.c.j(0.92),u=d*0.42
return B.aE(!1,A.a3,!0,w,B.aN(!1,w,!0,new B.C(new B.Q(u,0,u,0),B.A(B.a([B.V(A.kU,A.ay,w,w,w,d*0.6),new B.a4(d*0.18,w,w,w),B.c("Learn more",w,w,w,w,w,w,B.l(w,w,A.ay,w,w,w,w,w,w,w,w,d*0.48,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,w,w),w),A.nD,!0,w,w,w,w,D.hRs,w,w,w,w,w,w,this.gc8U(),w,w,w,w,w,w,w),A.f,v,0,w,w,A.nD,w,w,A.ai)},
b4z(d,e,f,g){var w=null,v=B.nw(w,A.bc,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aI(w,w,w,w,B.V(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
cgR(d,e,f){return this.b4z(d,e,f,null)},
czs(){var w=this,v=null,u=new C.e5g(),t=A.v.j(0.72),s=B.o(22),r=B.K(w.gadn().d.j(0.5),A.r,1),q=u.$3(D.bYl,"AD \u2212",new C.e5c(w)),p=u.$3(A.atI,"AD +",new C.e5d(w)),o=u.$5$color$on(A.kT,"HOME",new C.e5e(w),w.gadn().d,w.e==null),n=w.e
n=n!=null&&F.iA[n].e===-1
return B.q(v,B.A(B.a([q,p,o,u.$5$color$on(A.Ab,"ADS",new C.e5f(w),A.c9,n)],x.p),A.l,v,A.e,A.P,0,v,v),A.f,v,v,new B.p(t,v,r,s,v,v,A.m),v,v,D.hRy,v,A.If,v,v,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.gadn(),l=o.f,k=!l||!o.r
l=l?B.aH(d,A.dM,x.w).w.r.b+26:8
w=o.cgR(A.cE,"Back to the board",new C.e5l(d))
v=o.f
u=v?Ap.IK:A.xw
v=v?"Leave full screen":"Full screen"
v=o.b4z(u,v,o.gbeB(),D.hSD)
u=B.o(20)
t=o.e
s=m.a
r=x.p
q=new B.C(new B.Q(8,l,8,0),B.A(B.a([w,A.aa,v,A.aa,B.E(new B.bK(A.a9,n,n,B.q(n,B.c(t==null?s:s+" \xb7 "+F.iA[t].a,n,1,A.a2,n,n,n,Ar.yf,n,n,n),A.f,n,n,new B.p(A.bc,n,n,u,n,n,A.m),n,n,n,n,A.lF,n,n,n),n),1)],r),A.l,n,A.e,A.i,0,n,n),n)
p=m.b===D.y6?o.bQ0(m):o.cuQ(m)
l=o.f
w=!l
v=l?o.gb4A():n
if(l){l=B.at(p,n,n,n)
u=k?1:0
r=new B.am(A.a0,n,A.b7,A.t,B.a([l,B.ao(n,B.xV(new B.dj(!k,q,n),A.b0,A.ig,u),n,n,0,0,0,n)],r),n)
l=r}else l=B.w(B.a([q,A.aj,o.czs(),B.E(new B.C(A.cA,B.at(p,n,n,n),n),1)],r),A.l,n,A.e,A.i,0,A.p)
return B.c5(n,A4.a0T,B.bl(w,B.aA(A.c0,l,A.y,!1,n,v,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!1,A.a4),w,!1,A.ag,w,w),n,!1,!1,n,n)},
cgQ(d){var w
switch(d.a){case 1:w=0.46153846153846156
break
case 2:w=0.45
break
case 3:w=0.9259259259259258
break
case 4:w=0.75
break
default:w=0.7317073170731708
break}return w},
cuQ(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.b,m=n===D.acg
switch(n.a){case 1:w=44
break
case 2:w=30
break
case 3:w=22
break
case 4:w=26
break
default:w=14
break}v=B.ca(p.gacC(),new C.e5b(p,w,d,m),o)
if(n===D.ach)v=new B.C9(D.bOk,v,o)
n=p.cgQ(n)
u=p.f?A.hQ:Av.a2m
t=m?4:5
s=d.c
r=B.ap(s,A.c,m?0.25:0.08)
r.toString
q=B.ap(s,A.v,0.5)
q.toString
q=B.a([r,s,q],x.O)
s=B.o(w)
r=B.a([new B.ac(0,A.G,d.d.j(0.28),A.J,36)],x.V)
return new B.fD(n,B.q(o,B.q(o,v,A.f,o,o,new B.p(A.v,o,o,B.o(w-3),o,o,A.m),o,o,o,o,A7.Ig,o,o,o),A.f,o,o,new B.p(o,o,o,s,r,new B.a7(A.ax,A.aD,A.w,q,o,o),A.m),o,o,o,u,new B.Q(t,t,t,t),o,o,o),o)},
bdd(d){var w=Date.now(),v=A.n.D(this.a.d+A.h.bb(this.gCB()*0.4),0,100),u=d.b===D.acg,t=u?34:20,s=u?28:18
return new B.C(new B.Q(t,12,s,2),B.cg(new C.e5h(new B.W(w,0,!1),v)),null)},
azC(d,e,f){var w,v=null,u=d.d,t=B.ap(u,A.v,0.5)
t.toString
t=B.a([u,t],x.O)
u=B.o(e*0.26)
w=x.p
t=B.a([B.q(v,B.at(B.c(d.b,v,v,v,v,v,v,B.l(v,v,v,v,v,v,v,v,v,v,v,e*0.5,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,v,v),A.f,v,v,new B.p(v,v,v,u,D.dBM,new B.a7(A.ax,A.aD,A.w,t,v,v),A.m),v,e,v,v,v,v,v,e)],w)
if(f)A.d.u(t,B.a([A.at,B.c(d.a,v,1,A.a2,v,v,v,D.fTn,v,v,v)],w))
return B.aA(v,B.w(t,A.l,v,A.e,A.P,0,A.p),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.e54(this,d),v,v,v,v,v,v,!1,A.a4)},
c6J(d,e){return this.azC(d,e,!0)},
c6q(d){var w,v,u,t,s,r,q=this,p=null,o=d.b,n=o===D.aW6||o===D.Bz,m=d.d,l=B.ap(m,A.v,0.55)
l.toString
m=B.ap(m,A.kf,0.5)
m.toString
m=B.a([l,A.dD,m],x.O)
l=q.bdd(d)
w=n?190:138
v=B.o(24)
u=B.K(A.aS,A.r,1)
w=B.aA(p,B.q(p,B.bv(B.o(23),B.b5(p,p,p,new C.ahy(0,q.gCB(),p,p,p),A.hl),A.ap),A.f,p,p,new B.p(p,p,u,v,p,p,A.m),p,w,p,A.ih,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.e52(q),p,p,p,p,p,p,!1,A.a4)
v=n?5:4
u=x.p
t=B.a([],u)
for(s=0;s<8;++s){r=F.iA[s]
t.push(new B.cq(A.z,p,p,new B.da(A.dn,A.z,A.f,q.c6J(r,n?58:54),p),p))}l=B.a([l,A.aj,w,A.af,B.E(B.l1(0.92,t,v,8,12,A.vn,p,!1),1)],u)
if(o!==D.ach){o=A.c.j(0.16)
w=B.o(28)
l.push(B.q(p,B.cg(new C.e53(q)),A.f,p,p,new B.p(o,p,p,w,p,p,A.m),p,p,p,D.bID,H.aqu,p,p,p))}return B.q(p,B.w(l,A.l,p,A.e,A.i,0,A.p),A.f,p,p,new B.p(p,p,p,p,p,new B.a7(A.ax,A.aD,A.w,m,p,p),A.m),p,p,p,p,p,p,p,p)},
bJ9(d,e){var w=this,v=null,u=w.Pn(),t=w.bdd(d),s=B.E(w.aSH(e),1),r=x.p,q=B.a([B.bS(0,B.aA(v,B.q(v,B.at(B.c(F.iA[e].a,v,v,v,v,v,v,A.LZ,v,v,v),v,v,v),A.f,A.v,v,v,v,v,v,v,v,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.e4X(w),v,v,v,v,v,v,!1,A.a4),0,0,0)],r)
if(u!=null)u=!w.f||!w.r
else u=!1
if(u)q.push(B.ao(8,w.b1s(22),v,v,v,10,8,v))
return B.q(v,B.w(B.a([t,s,new B.a4(v,38,new B.am(A.a0,v,A.ac,A.t,q,v),v)],r),A.l,v,A.e,A.i,0,A.p),A.f,A.v,v,v,v,v,v,v,v,v,v,v)},
aVM(d,e){return B.ca(this.gacC(),new C.e51(this,e,d),null)},
bQ0(d){var w,v,u,t=this,s=null,r=t.a.c,q=r==="carscreen"
if(t.f)return B.qO(t.aVM(d,q))
r=r==="imac"?26:8
w=d.c
v=B.ap(w,A.c,0.18)
v.toString
w=B.a([v,w],x.O)
v=B.o(q?26:14)
u=B.a([new B.ac(0,A.G,d.d.j(0.25),A.J,36)],x.V)
return new B.fD(1.5384615384615383,B.q(s,B.bv(B.o(q?20:8),t.aVM(d,q),A.ap),A.f,s,s,new B.p(s,s,s,v,u,new B.a7(A.ax,A.aD,A.w,w,s,s),A.m),s,s,s,A.aqo,new B.Q(8,8,8,r),s,s,s),s)}}
C.bBx.prototype={
a6(d,e){var w,v,u,t,s,r=e.a,q=e.b,p=0+r,o=0+q
$.U()
w=B.M()
v=this.c
u=B.ap(v,A.v,0.6)
u.toString
t=B.ap(v,A.kf,0.4)
t.toString
w.san(new B.a7(A.ax,A.aD,A.w,B.a([u,A.dD,t],x.O),null,null).aB(0,new B.a5(0,0,p,o)))
d.aF(new B.a5(0,0,p,o),w)
for(p=this.b,o=p*0.4,p*=0.3,s=0;s<5;++s){w=Math.sin(o+s)
u=Math.sin(p+s*1.7)
t=new B.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=v.j(0.1).gp(0)
t.y=D.bOp
d.P(new B.m(r*(0.15+0.2*s+0.05*w),q*(0.3+0.3*u)),q*(0.2+0.04*s),t)}},
aE(d){return!0}}
C.ahy.prototype={
a6(d,e){var w=this
return K.MY(d,e,w.b,w.c,w.e,w.d)},
aE(d){return!0}}
C.aQ5.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bAj.prototype={}
C.ab6.prototype={
C(d){var w=null
return B.c5(B.eS(w,w,w,!0,!0,D.alc,w,1,!0,w,0,!1,w,!1,w,w,B.aI(w,w,w,w,I.avg,w,w,w,new C.crO(d),w,w,w,w,w,w),w,!0,w,w,w,w,w,D.hsT,w,w,w,1,w,!0),D.alc,B.ck(B.a([D.eM1,B.cg(new C.crP())],x.p),w,w,D.bJK,w,w,A.ah,!1),w,!1,!1,w,w)}}
C.YO.prototype={
R(){var w=B.a(["Pizza","Burgers","Tacos","Salad","Pasta","Sushi"],x.s)
return new C.aJ7(w,new B.au(A.aw,$.ay()),$,A.bG,0,B.a([],x.X),null,null)}}
C.aJ7.prototype={
Y(){this.a5()
this.mA()},
bb2(d){var w=this.d.length
return A.n.F(A.h.bb(A.h.F(A.h.F(-1.5707963267948966-d,6.283185307179586)+6.283185307179586,6.283185307179586)/(6.283185307179586/w)),w)},
mU(d){var w,v=this,u=v.r
if(Math.abs(u)<0.001)return
v.f=v.f+u*d
v.r=u*Math.exp(-d*0.9)
w=v.bb2(v.f)
if(w!==v.x){v.x=w
E.mT("bell",24+A.n.F(w,7),90,0.25)}if(Math.abs(v.r)<0.12){v.r=0
v.l(new C.f69(v))
C.Kq("bell",B.a([0,4,7,12],x.t),1100,0.55)}},
ciS(){if(this.d.length<2)return
this.l(new C.f65(this))},
b5d(d){var w=this,v=A.a.i(w.e.a.a)
if(v.length===0||w.d.length>=12)return
w.l(new C.f64(w,v))},
C(d){var w,v,u,t,s=this,r=null,q=s.gciR(),p=s.d,o=B.E(B.aA(r,B.b5(r,r,r,new C.bBK(p,s.f,r),A.hl),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a4),1),n=s.w
if(n.length===0)n=s.r===0?"Tap the wheel to spin":""
w=x.p
n=B.w(B.a([o,new B.a4(r,40,B.at(B.c(n,r,r,r,r,r,r,D.h0z,r,r,r),r,r,r),r)],w),A.l,r,A.e,A.i,0,A.p)
o=B.a([],w)
for(v=0;v<p.length;++v){u=D.aFf[A.n.F(v,8)].j(0.9)
t=new B.aO(20,20)
o.push(B.aA(r,B.q(r,B.c(p[v],r,r,r,r,r,r,D.h_L,r,r,r),A.f,r,r,new B.p(u,r,r,new B.bc(t,t,t,t),r,r,A.m),r,r,r,A.eW,A.h4,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,new C.f67(s,v),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!1,A.a4))}p=A.c.j(0.07)
return E.m5(A.aQ,A.fi,"Cannot decide? Let the wheel choose! Type your own options (what to eat, who goes first, which game) and add them. Tap the wheel or the Spin button. Press and hold an option to remove it.",n,"SPIN THE WHEEL",B.w(B.a([new E.fm(o,r,r),B.A(B.a([B.E(B.aP(r,A.M,!1,r,!0,A.t,r,B.aQ(),s.e,r,r,r,r,r,2,B.bB(r,new B.b6(4,B.o(14),A.a1),r,r,r,r,r,r,!0,r,r,r,r,r,r,p,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jQ,"Add an option",r,r,r,r,r,!0,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),A.y,!0,r,!0,r,!1,r,A.am,r,r,r,r,r,r,r,r,r,1,r,r,!1,"\u2022",r,r,r,new C.f68(s),r,!1,r,r,!1,r,!0,r,A.ad,r,r,r,r,r,r,r,r,r,r,r,A.dr,!0,A.a8,r,A.an,r,r,r,r),1),A.aa,new E.fQ(A.ii,"Add",s.gciP(s),A.c,r),A.b5,new E.fQ(A.oe,"Spin",q,A.bf,r)],w),A.l,r,A.e,A.i,0,r,r)],w),A.l,r,A.e,A.P,0,A.p))}}
C.bBK.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=k/2,i=e.b,h=i/2+10,g=new B.m(j,h),f=Math.min(k,i)/2-24
i=f+8
k=$.U()
w=B.M()
w.r=D.bnH.gp(0)
d.P(g,i,w)
w=B.M()
w.b=A.ae
w.c=3
w.r=A.aQ.gp(0)
d.P(g,i,w)
w=this.b
v=w.length
u=6.283185307179586/v
for(i=d.c,t=this.c,s=u/2,r=0;r<v;++r){q=t+r*u
p=B.c0(g,f)
o=new B.ar(A.V,A.S,A.X,A.Y,A.W)
o.r=D.aFf[A.n.F(r,8)].gp(0)
d.cQ(p,q,u,!0,o)
o=B.c0(g,f)
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.b=A.ae
p.c=2
p.r=A.c.j(0.6).gp(0)
d.cQ(o,q,u,!0,p)
J.bs(i.save())
i.translate(j,h)
i.rotate((q+s)*180/3.141592653589793,0,0)
p=w[r]
if(p.length>12)p=A.a.av(p,0,11)+"\u2026"
n=new B.iW(new B.eI(p,l,l,A.cW,l,l,l,l,l,l,D.fNq),A.a8,A.cb,new B.k4(1),l,l,l,l,A.cc,l,A.cK)
n.eO()
p=n.b
o=p.c
p=p.a.c
n.a6(d,new B.m(f-o-16,-p.gb5(p)/2))
i.restore()}i=B.M()
i.r=D.akO.gp(0)
d.P(g,20,i)
i=B.M()
i.b=A.ae
i.c=3
i.r=A.aQ.gp(0)
d.P(g,20,i)
m=new B.aK(k.r,A.ak,l,l,B.a([],x.v))
h-=f
m.E(new B.b0(j,h+26))
h-=10
m.E(new B.aq(j-14,h))
m.E(new B.aq(j+14,h))
m.E(new B.bA())
h=B.M()
h.r=A.c.gp(0)
d.ae(m,h)
h=B.M()
h.b=A.ae
h.c=2
h.r=A.bc.gp(0)
d.ae(m,h)},
aE(d){return!0}}
C.Xv.prototype={
R(){return new C.bpx($,A.bG,0,B.a([],x.X),null,null)}}
C.bpx.prototype={
Y(){this.a5()
this.mA()},
mU(d){var w=this
if(!w.f)return
if((w.e-=d)<=0){w.e=0
w.f=!1;++w.r
C.Kq("bell",B.a([0,4,7,12],x.t),1500,0.6)
w.Wj(900,new C.ecU())}w.l(new C.ecV())},
b5f(d){return this.l(new C.ecP(this,d))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m===0?0:o.e/(m*60)
m=o.e
w=A.a.b0(A.n.v(A.h.ao(m,60)),2,"0")
v=A.a.b0(A.n.v(A.n.F(A.h.cB(m),60)),2,"0")
m=B.b5(n,n,n,new C.bwm(l,A.bZ,n),A.aXD)
u=B.c(w+":"+v,n,n,n,n,n,n,D.fSi,n,n,n)
if(o.f)t="Stay focused"
else t=o.e===0?"Time for a break!":"Ready"
s=x.p
t=B.at(new B.a4(280,280,new B.am(A.z,n,A.ac,A.t,B.a([m,B.w(B.a([u,B.c(t,n,n,n,n,n,n,D.fRa,n,n,n),A.at,B.c("Sessions done: "+o.r,n,n,n,n,n,n,A.wp,n,n,n)],s),A.l,n,A.e,A.P,0,A.p)],s),n),n),n,n,n)
u=B.a([],s)
for(r=0;r<6;++r){q=D.dyd[r]
u.push(new E.e8(""+q+" min",o.d===q,new C.ecR(o,q),n,A.bZ,n))}m=o.f
p=m?Ab.vI:A.fV
m=m?"Pause":"Start"
return E.m5(A.bZ,A.fi,"Work in short bursts, then rest. Pick a time, press Start, and put your phone down until it chimes. The classic is 25 minutes of work, then a 5 minute break. Great for homework, chores and studying.",t,"FOCUS TIMER",B.w(B.a([new E.fm(u,n,n),new E.fm(B.a([new E.fQ(p,m,new C.ecS(o),A.bf,n),new E.fQ(A.nt,"Reset",new C.ecT(o),A.c,n)],s),n,n)],s),A.l,n,A.e,A.P,0,A.p))}}
C.bwm.prototype={
a6(d,e){var w,v,u,t,s=e.en(A.J),r=e.a/2-14
$.U()
w=B.M()
w.b=A.ae
w.c=16
w.r=A.c.j(0.08).gp(0)
d.P(s,r,w)
w=B.c0(s,r)
v=B.M()
v.b=A.ae
v.c=16
v.d=A.bH
u=this.c
t=B.ap(u,A.c,0.4)
t.toString
v.san(new B.hh(A.z,-1.5707963267948966,4.71238898038469,A.w,B.a([u,t,u],x.O),null,null).aB(0,B.c0(s,r)))
d.cQ(w,-1.5707963267948966,6.283185307179586*this.b,!1,v)},
aE(d){return d.b!==this.b}}
C.WF.prototype={
R(){return new C.bp5($,A.bG,0,B.a([],x.X),null,null)}}
C.bp5.prototype={
Y(){this.a5()
this.mA()},
mU(d){var w,v,u,t,s,r,q,p=this
if(!p.e)return
p.f+=d
w=D.V5.h(0,p.d)
w.toString
v=A.d.eL(w,new C.dXr())
u=A.h.F(p.f,v)
s=0
r=0
for(;;){if(!(r<4)){t=0
break}s+=w[r]
if(u<s){t=r
break}++r}q=p.r
if(t!==q){if(q!==3)w=q===2&&w[3]===0
else w=!0
if(w)++p.w
p.r=t
E.mT("flute",D.chS[t]+5,1400,0.35)}p.l(new C.dXs())},
gciV(){var w,v,u,t,s,r,q,p
if(!this.e)return new B.LL("Press Start",0.5)
w=D.V5.h(0,this.d)
w.toString
v=A.d.eL(w,new C.dXm())
u=A.h.F(this.f,v)
for(t=0,s=0;s<4;++s,t=q){r=w[s]
q=t+r
if(u<q){p=(u-t)/r
switch(s){case 0:return new B.LL("Breathe in",0.5+0.5*A.dS.aC(0,p))
case 1:return new B.LL("Hold",1)
case 2:return new B.LL("Breathe out",1-0.5*A.dS.aC(0,p))
default:return new B.LL("Hold",0.5)}}}return new B.LL("",0.5)},
C(d){var w,v,u,t,s,r=this,q=null,p=r.gciV(),o=x.p,n=B.a([],o)
for(w=280*p.b,v=x.V,u=3;u>=0;--u){t=w*(1-u*0.12)
s=A.fP.j(0.12+(3-u)*0.05)
n.push(B.q(q,q,A.f,q,q,new B.p(s,q,q,q,u===0?B.a([new B.ac(0,A.G,A.fP.j(0.35),A.J,40)],v):q,q,A.a6),q,t,q,q,q,q,q,t))}n.push(B.c(p.a,q,q,q,q,q,q,A.qI,q,q,q))
n.push(B.ao(0,B.c("Breaths: "+r.w,q,q,q,q,q,q,A.jQ,q,q,q),q,q,q,q,q,q))
n=B.at(new B.a4(300,340,new B.am(A.z,q,A.ac,A.t,n,q),q),q,q,q)
o=B.a([],o)
for(w=J.aL(D.V5.geH(D.V5));w.A();){v=w.gO(w)
o.push(new E.e8(v,r.d===v,new C.dXp(r,v),q,A.fP,q))}w=r.e
v=w?A.vM:A.fV
w=w?"Stop":"Start"
o.push(new E.fQ(v,w,new C.dXq(r),A.bf,q))
return E.m5(A.fP,A.fi,"Slow breathing helps you feel calm. Follow the circle: breathe in as it grows, hold, and breathe out as it shrinks. Calm is a gentle rhythm, Box is used by athletes, and Sleep (4-7-8) helps you wind down at night.",n,"BREATHE",new E.fm(o,q,q))}}
C.aMG.prototype={}
C.Xm.prototype={
R(){return new C.bpo(new B.cB(null,x.A),B.a([],x.au),A.ay,A.c)}}
C.bpo.prototype={
C(d){var w,v,u,t=this,s=null,r=x.p,q=B.a([B.aI(s,s,s,s,I.pf,s,s,s,new C.e8G(t,d),s,s,s,s,"Share",s)],r),p=B.bv(B.o(18),new B.dU(B.aA(s,B.b5(s,s,s,new C.brs(t.e,t.x,s),A.hl),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.e8H(t),new C.e8I(t),s,s,s,s,s,s,s,s,s,new C.e8J(t),s,s,s,s,!1,A.a4),t.d),A.ap),o=B.a([],r)
for(w=0;w<9;++w){v=D.daL[w]
u=!t.w&&t.f.B(0,v)
o.push(new E.GJ(v,u,new C.e8K(t,v),!1,s))}u=t.r
return E.m5(A.bI,q,"Draw with your finger. Pick a colour and a brush size, use the eraser to rub out, undo your last line, or clear the page. Press the share button to save or send your picture. Change the paper colour with the paper button.",new B.C(A.bS,p,s),"DRAW PAD",B.w(B.a([new E.fm(o,s,s),E.jj(A.bI,""+A.h.S(u),"Brush",30,2,new C.e8L(t),u),new E.fm(B.a([new E.e8("Eraser",t.w,new C.e8M(t),A.Ac,A.bI,s),new E.fQ(A.qh,"Undo",new C.e8N(t),A.c,s),new E.fQ(A.es,"Clear",new C.e8O(t),A.c,s),new E.fQ(A.Rd,"Paper",new C.e8P(t),A.c,s)],r),s,s)],r),A.l,s,A.e,A.P,0,A.p))}}
C.brs.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k
$.U()
w=B.M()
w.r=this.c.gp(0)
d.aF(new B.a5(0,0,0+e.a,0+e.b),w)
for(w=this.b,v=w.length,u=x.v,t=0;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
r=$.U()
q=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p=s.a
q.r=p.gp(p)
o=s.b
q.c=o
q.d=A.bH
q.e=A.dR
q.b=A.ae
n=s.c
if(n.length===1){r=A.d.gH(n)
n=new B.ar(A.V,A.S,A.X,A.Y,A.W)
n.r=p.gp(p)
d.P(r,o/2,n)}else{p=B.a([],u)
m=new B.aK(r.r,A.ak,null,null,p)
p.push(new B.b0(A.d.gH(n).a,A.d.gH(n).b))
m.ac()
for(l=1;l<n.length-1;){r=n[l]
o=r.a;++l
k=n[l]
r=r.b
k=new B.co(o,r,(o+k.a)/2,(r+k.b)/2)
p.push(k)
r=m.f
if(r!=null)k.aj(r)
m.ac()}r=new B.aq(A.d.gal(n).a,A.d.gal(n).b)
p.push(r)
p=m.f
if(p!=null)r.aj(p)
m.ac()
d.ae(m,q)}}},
aE(d){return!0}}
C.Y9.prototype={
R(){var w=x.S
return new C.aIn(B.aT(w),B.aT(w))}}
C.aIn.prototype={
Y(){this.a5()
this.awX()},
awX(){var w,v,u=this,t=x.N,s=B.bt(D.dE6,!0,t)
A.d.Ex(s)
w=x.S
v=B.T(s).c
t=B.B(B.cD(s,0,B.dw(u.d,"count",w),v),t)
A.d.u(t,B.cD(s,0,B.dw(u.d,"count",w),v))
A.d.Ex(t)
u.e=t
u.f.a7(0)
u.r.a7(0)
u.w=0
u.x=!1},
ciQ(d){var w,v,u,t,s=this
if(s.x||s.f.q(0,d)||s.r.q(0,d))return
E.mT("bell",12+A.n.F(d,9),150,0.35)
s.l(new C.eAT(s,d))
w=s.f
if(w.a===2){++s.w
v=w.gH(0)
u=w.gal(0)
w=s.e
w===$&&B.d()
t=x.H
if(w[v]===w[u])B.bN(A.nm,new C.eAU(s,v,u),t)
else{s.x=!0
B.bN(Ai.Df,new C.eAV(s),t)}}},
C(d){var w,v,u,t,s,r=this,q=null,p=r.r.a,o=r.e
o===$&&B.d()
w=p===o.length
o=r.d
v=o<=6?3:4
u=B.c("Moves: "+r.w,q,q,q,q,q,q,A.XD,q,q,q)
p=w?"You did it! \ud83c\udf89":"Pairs: "+A.n.ao(p,2)+" / "+o
o=x.p
p=B.w(B.a([new B.C(A.zH,B.A(B.a([u,B.c(p,q,q,q,q,q,q,B.l(q,q,w?A.aQ:A.ab,q,q,q,q,q,q,q,q,q,q,q,A.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],o),A.l,q,A.iC,A.i,0,q,q),q),B.E(B.ir(!0,q,q,A.y,new B.hI(v,8,8,1,q),new C.eAZ(r),r.e.length,A.bg,q,A.ah,!1),1)],o),A.l,q,A.e,A.i,0,A.p)
o=B.a([],o)
for(t=0;t<3;++t){s=D.dcA[t]
o.push(new E.e8(s.b,r.d===s.a,new C.eB_(r,s),q,A.aH,q))}o.push(new E.fQ(I.atH,"New game",new C.eB0(r),A.bf,q))
return E.m5(A.aH,A.fi,"Turn over two cards at a time and find the pairs. If they match they stay up. Try to finish in as few moves as you can. Choose Easy, Medium or Hard for more cards.",p,"MEMORY MATCH",new E.fm(o,q,q))}}
C.Yl.prototype={
R(){return new C.aIL(B.a([],x.t))}}
C.aIL.prototype={
ciU(d){A.d.a7(this.d)
this.w=!0
this.b5e()},
b5e(){this.d.push(A.cX.aw(4))
this.e=0
this.a1W()},
a1W(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a1W=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t.l(new C.eO0(t))
s=x.H
w=3
return B.b(B.bN(A.m7,null,s),$async$a1W)
case 3:r=t.d,q=B.bt(r,!0,x.S),p=q.length,o=0
case 4:if(!(o<p)){w=6
break}n=q[o]
if(t.c==null){w=1
break}t.aYO(n)
w=7
return B.b(B.bN(new B.bh(1000*Math.max(280,600-r.length*18)),null,s),$async$a1W)
case 7:case 5:++o
w=4
break
case 6:if(t.c==null){w=1
break}t.l(new C.eO1(t))
case 1:return B.h(u,v)}})
return B.i($async$a1W,v)},
aYO(d){this.l(new C.eNZ(this,d))
E.mT("marimba",D.chR[d]+5,450,0.55)
B.bN(A.HV,new C.eO_(this),x.H)},
ciW(d){var w,v,u=this
if(!u.w||u.r)return
u.aYO(d)
w=u.d
v=u.e
if(w[v]!==d){G.dI(90,"",600,0,0.5,"saw")
u.l(new C.eO2(u))
return}++v
u.e=v
if(v===w.length){u.l(new C.eO3(u))
B.bN(A.hC,new C.eO4(u),x.H)}},
C(d){var w,v,u,t,s,r,q=this,p=null,o=B.c("Best: "+q.x,p,p,p,p,p,p,U.b_k,p,p,p),n=B.c(q.y,p,p,p,p,p,p,D.h1_,A.K,p,p),m=x.p,l=B.a([],m)
for(w=x.V,v=0;v<4;++v){u=D.aE5[v]
u=u.j(q.f===v?1:0.35)
t=new B.aO(28,28)
s=q.f===v?B.a([new B.ac(0,A.G,D.aE5[v].j(0.8),A.J,30)],w):p
r=new B.ax(A.c.j(q.f===v?0.9:0.15),2,A.r,-1)
l.push(B.aA(p,B.cY(p,p,p,p,A.b0,new B.p(u,p,new B.bE(r,r,r,r),new B.bc(t,t,t,t),s,p,A.m),A.jC,p,p,p,p,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.eO5(q,v),p,p,p,p,p,p,!1,A.a4))}o=B.at(new B.C(A.ad,B.w(B.a([o,A.aj,n,A.dg,new B.fD(1,B.l1(1,l,2,12,12,p,A.ea,!1),p)],m),A.l,p,A.ba,A.i,0,A.p),p),p,p,p)
n=q.w?"Restart":"Start"
return E.m5(A.by,A.fi,"Watch the colours light up and listen to the notes. Then repeat the pattern by tapping the same colours in the same order. Each round adds one more. How long can you go?",o,"SIMON SOUNDS",new E.fm(B.a([new E.fQ(A.fV,n,q.gciT(q),A.bf,p)],m),p,p))}}
C.YF.prototype={
R(){return new C.bqG(new B.au(A.aw,$.ay()))}}
C.bqG.prototype={
aAy(d){return B.oh(A.h.a2(d,2),B.ag("(\\d)(?=(\\d{3})+\\.)",!0,!1,!1,!1),new C.f1v(),null)},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.d,k=l.a.a,j=B.cA(B.aD(k,",","."))
if(j==null)j=0
w=j*n.e/100
v=j+w
u=v/n.f
if(n.r){u=Math.ceil(u)
v=u*n.f}t=new C.f1E()
l=B.aP(m,A.M,!1,m,!0,A.t,m,B.aQ(),l,m,m,m,m,m,2,B.bB(m,m,m,m,m,m,m,m,!0,new B.b6(4,B.o(16),Ad.yQ),m,m,m,m,m,m,m,m,m,m,m,new B.b6(4,B.o(16),D.b9I),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.ml,"Bill amount",!0,!0,!1,m,m,m,m,D.fZc,"$ ",m,m,m,m,m,m,m,m),A.y,!0,m,!0,m,!1,m,A.am,m,m,m,m,m,A.ek,m,m,m,1,m,m,!1,"\u2022",m,new C.f1A(n),m,m,m,!1,m,m,!1,m,!0,m,A.ad,m,m,m,m,m,m,m,m,m,m,m,A.aZh,!0,A.a8,m,A.an,m,m,m,m)
k=A.bf.j(0.1)
s=B.o(20)
r=B.K(A.bf.j(0.35),A.r,1)
q=x.p
s=B.ck(B.a([l,A.bx,B.q(m,B.w(B.a([t.$2("Tip ("+A.h.S(n.e)+"%)","$"+n.aAy(w)),t.$2("Total","$"+n.aAy(v)),Aa.Pp,t.$3$big("Each of "+n.f+" pays","$"+n.aAy(u),!0)],q),A.l,m,A.e,A.i,0,A.p),A.f,m,m,new B.p(k,m,r,s,m,m,A.m),m,m,m,m,A.bR,m,m,m)],q),m,m,A.f8,m,m,A.ah,!1)
r=B.a([],q)
for(p=0;p<7;++p){o=D.cWO[p]
r.push(new E.e8(""+o+"%",A.h.S(n.e)===o,new C.f1B(n,o),m,A.bf,m))}l=n.f
return E.m5(A.bf,A.fi,"Type the bill, choose a tip and how many people are sharing. You see the tip, the total and what each person pays. Turn on Round up to make the share a whole number.",s,"TIP & SPLIT",B.w(B.a([new E.fm(r,"TIP",m),E.jj(A.aH,""+l,"People",20,1,new C.f1C(n),l),new E.fm(B.a([new E.e8("Round up",n.r,new C.f1D(n),m,A.aQ,m)],q),m,m)],q),A.l,m,A.e,A.P,0,A.p))}}
C.Y8.prototype={
R(){var w=B.a([3,5],x.t)
return new C.bq9(w,A.cX,$,A.bG,0,B.a([],x.X),null,null)}}
C.bq9.prototype={
Y(){this.a5()
this.mA()},
mU(d){var w,v,u=this,t=u.r
if(t>0){t-=d
u.r=t
if(A.n.F(A.h.bb(t*14),2)===0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aw(6)+1)
u.f=t}if(u.r<=0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aw(6)+1)
u.f=t
E.YH("snare",0,0.5)}u.l(new C.ezy())}t=u.y
if(t>0){t-=d
u.y=t
u.x=u.x+d*14
if(t<=0){t=u.at.hg()
u.w=t
u.x=t?0:3.141592653589793
E.mT("bell",24,400,0.5)}u.l(new C.ezz())}},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d
if(m==="dice"){m=B.a([],x.p)
for(w=0;w<o.e;++w){v=o.f
v=v.length>w?v[w]:1
m.push(new C.biS(v,o.r>0,n))}u=B.aA(n,B.at(B.bV(A.fN,m,A.bp,n,18,18),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ezr(o),n,n,n,n,n,n,!1,A.a4)}else if(m==="coin"){t=A.h.D(Math.abs(Math.cos(o.x)),0.05,1)
m=Math.cos(o.x)
v=B.K(A.df,A.r,6)
s=B.a([new B.ac(0,A.G,A.aQ.j(0.4),A.J,30)],x.V)
u=B.aA(n,B.at(B.dY(A.z,B.q(A.z,B.c(m>=0?"HEADS":"TAILS",n,n,n,n,n,n,D.fYl,n,n,n),A.f,n,n,new B.p(n,n,v,n,s,D.eTy,A.a6),n,190,n,n,n,n,n,190),n,n,t),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ezs(o),n,n,n,n,n,n,!1,A.a4)}else{m=o.as
u=B.aA(n,B.at(B.w(B.a([B.c(m===0?"?":""+m,n,n,n,n,n,n,D.fMT,n,n,n),B.c("between "+o.z+" and "+o.Q,n,n,n,n,n,n,A.jQ,n,n,n)],x.p),A.l,n,A.e,A.P,0,A.p),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ezt(o),n,n,n,n,n,n,!1,A.a4)}m=x.p
v=B.a([],m)
for(r=0;r<3;++r){q=D.dv6[r]
v.push(new E.e8(q.b,o.d===q.a,new C.ezu(o,q),q.c,A.bj,n))}v=B.a([new E.fm(v,n,n)],m)
if(o.d==="dice"){s=o.e
v.push(E.jj(A.bj,""+s,"Dice",4,1,new C.ezv(o),s))}if(o.d==="num"){s=o.z
s=E.jj(A.bj,""+s,"From",100,1,new C.ezw(o),s)
p=o.Q
A.d.u(v,B.a([s,E.jj(A.bj,""+p,"To",1000,2,new C.ezx(o),p)],m))}return E.m5(A.bj,A.fi,"Tap the screen to roll dice, flip a coin, or pick a random number. Perfect for board games, deciding who goes first, or settling an argument fairly.",u,"LUCKY POCKET",B.w(v,A.l,n,A.e,A.P,0,A.p))}}
C.biS.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w=(A.cX.ah()-0.5)*0.6
else w=0
v=B.o(22)
u=B.a([new B.ac(0,A.G,A.v.j(0.4),A.cC,14)],x.V)
t=B.a([],x.p)
for(s=D.dRv.h(0,A.n.D(this.c,1,6)),r=s.length,q=0;q<r;++q)t.push(new B.bK(s[q],p,p,B.q(p,p,A.f,p,p,A.ZK,p,18,p,p,p,p,p,18),p))
return B.eQ(A.z,w,B.q(p,new B.am(A.a0,p,A.ac,A.t,t,p),A.f,p,p,new B.p(A.c,p,p,v,u,p,A.m),p,100,p,p,A.bD,p,p,100),p)}}
C.aPS.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bDs.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bD6()}}
C.aQc.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bDy.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bDs()}}
C.aQD.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bDI.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bDU()}}
C.aR5.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
C.bDS.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a3(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bEm()}}
var z=a.updateTypes(["P(um)","~()","P(a7a)","az<~>()","P(DG)","G(um,G)","F(F,um)","P(DC)","P(a0S)","P(aef)","P(a62)","P(o9)","YG()","WE()","ab6()","Yf()","Yu()","Yg()","P(nm)","WL()","ahS(Z,G)","agF(Z,G)","~(a9<@,@>)","G(DC,DC)","n(er)","P(ahF)","P(a3c)","P(DR)","P(aeL)","P(agJ)","P(aet)","G(G,rF)","G(G,DG)","n(rF)","~(rF,ah<n>,G)","rF?(DG)","Y8()","x(n,a3_)","P(ad7)","~(BB)","YJ()","~(y2,n,m,u,F)","~(n,um)","Xn()","XS(Z)","P4(Z)","X6(Z,bz<F>,bz<F>)","JC(Z)","YO()","Xv()","WF()","Xm()","Y9()","Yl()","YF()","P(rF)"])
C.fZe.prototype={
$1(d){return d.a==="Hand-crank light"},
$S:z+18}
C.fMT.prototype={
$1(d){return"- "+d.a+": "+d.b+". "+A.d.gH(d.e.split(". "))+"."},
$S:z+24}
C.fVc.prototype={
$1(d){var w
if(!this.a.NN(d))w=Math.abs(d.fr)>0.002||d.fx>0.05
else w=!1
return w},
$S:z+0}
C.fVd.prototype={
$1(d){return d.x},
$S:z+0}
C.fZb.prototype={
$1(d){return d.b===this.a.a},
$S:z+0}
C.fZc.prototype={
$1(d){var w
if(!this.a.NN(d))w=d.fx>0.05||Math.abs(d.fr)>0.002
else w=!1
return w},
$S:z+0}
C.fZd.prototype={
$2(d,e){var w=Math.abs(e.fr)
return w>d?w:d},
$S:z+6}
C.esA.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.esB.prototype={
$0(){var w=this.a
w.ax=!1
w.ay.push(new B.y(this.b,this.c))},
$S:0}
C.esC.prototype={
$1(d){var w=this.a.ch,v=w.f
if(v.length!==0){v=A.d.gd1(v).Q
v.toString
w.lU(v,A.ed,A.ig)}},
$S:7}
C.esN.prototype={
$0(){var w=this.a
w.x=!0
w.w=null
A.d.a7(w.ay)
w.at=!1
w.Q="Thinking about how to build it\u2026"},
$S:0}
C.esO.prototype={
$0(){var w,v=this.b
v.x=!1
w=this.a
v.w=w.a
v.Q=w.b
v.at=!0},
$S:0}
C.esJ.prototype={
$0(){var w=this.a
w.y=!0
w.z=0},
$S:0}
C.esH.prototype={
$2(d,e){var w=this.a
w.r.push(B.cE(B.dy(0,0,0,d,0,0),new C.esI(w,this.b,e)))},
$S:1977}
C.esI.prototype={
$0(){var w=this.a
if(w.c==null||this.b!==w.as)return
this.c.$0()},
$S:0}
C.esK.prototype={
$0(){var w=this,v=w.b,u=w.c.a,t=v.gYL().anM(0,u[1],u[2],u[3])
u[4].bP(0,new C.esF(t))
v.e.n(0,t.a,0)
w.d.n(0,u[0],t)
G.dI(700+w.e*120,"",80,0,0.25,"square")
v.l(new C.esG(w.a,v,w.f,w.r))},
$S:0}
C.esF.prototype={
$2(d,e){var w=this
switch(d){case"volts":w.a.e=e
break
case"level":w.a.f=e
break
case"ohms":w.a.r=e
break
case"on":w.a.w=e>0
break}},
$S:209}
C.esG.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.esL.prototype={
$0(){var w=this,v=w.c,u=w.d.a,t=v.h(0,u[0]),s=v.h(0,u[2])
if(t!=null&&s!=null)w.b.gYL().aoC(t,u[1],s,u[3])
G.dI(1500,"",45,0,0.25,"tri")
v=w.b
v.l(new C.esE(w.a,v,w.e,w.f))},
$S:0}
C.esE.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.esM.prototype={
$0(){G.dI(300,"",360,-1.2,0.3,"square")
var w=this.a
w.l(new C.esD(w,this.b))},
$S:0}
C.esD.prototype={
$0(){var w=this.a
w.y=!1
w.z=this.b.c.length},
$S:0}
C.esR.prototype={
$0(){var w=this.a
return w.l(new C.esQ(w))},
$S:0}
C.esQ.prototype={
$0(){return this.a.at=!0},
$S:0}
C.esS.prototype={
$0(){var w=this.a
return w.l(new C.esP(w))},
$S:0}
C.esP.prototype={
$0(){return this.a.at=!1},
$S:0}
C.esT.prototype={
$0(){var w=this.a
w.f.sb1(0,this.b)
w.Rp()},
$S:0}
C.esU.prototype={
$0(){return this.a.a_R(this.b)},
$S:0}
C.esV.prototype={
$1(d){var w=this.a
return w.at&&this.b!=null?w.Rp():w.b0M()},
$S:2}
C.esW.prototype={
$0(){var w=this.a
return w.at&&this.b!=null?w.Rp():w.b0M()},
$S:0}
C.eI6.prototype={
$2(d,e){return d+e},
$S:1978}
C.eIq.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.eIp(w,d))},
$S:576}
C.eIp.prototype={
$0(){var w=B.aJ(J.t(this.b,"unlocked"))
w=w==null?null:A.h.L(w)
if(w==null)w=0
return this.a.e=w},
$S:0}
C.eIr.prototype={
$0(){},
$S:0}
C.eIs.prototype={
$0(){},
$S:0}
C.eI8.prototype={
$0(){return this.a.l(new C.eI7(this.b,this.c))},
$S:0}
C.eI7.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.eHY.prototype={
$1(d){return this.a.cx===d},
$S:33}
C.eHZ.prototype={
$1(d){return this.a.cx=d},
$S:29}
C.eI_.prototype={
$1(d){return this.a.cy===d},
$S:33}
C.eI0.prototype={
$1(d){return this.a.cy=d},
$S:29}
C.eI1.prototype={
$1(d){return this.a.db===d},
$S:33}
C.eI2.prototype={
$1(d){return this.a.db=d},
$S:29}
C.eI3.prototype={
$1(d){return this.a.dx.q(0,d)},
$S:33}
C.eI4.prototype={
$1(d){var w=this.a.dx
return w.q(0,d)?w.U(0,d):w.K(0,d)},
$S:29}
C.eI5.prototype={
$0(){var w=this.a
return w.l(w.gaB8())},
$S:0}
C.eHW.prototype={
$1(d){return this.a.$1(!0)},
$S:67}
C.eHX.prototype={
$1(d){return this.a.$1(!1)},
$S:116}
C.eHV.prototype={
$1(d){return this.a.$1(!1)},
$S:153}
C.eIj.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.aw(e.b,e.d)
o.ch=n
n=B.b5(p,p,p,new C.bmO(o,p),n)
w=this.b
v=C.bGb("WORLD",w.a,w.c)
u=C.bGb("GRAVITY",B.v(w.b)+" m/s\xb2",A.c)
t=o.x
s=A.h.S(t*100)
t=t<0.25?A.bZ:A.bf
t=C.bGb("FUEL",""+s+"%",t)
s=o.r.b
r=A.h.S(s*100)
s=s>D.EE[o.db].d?A.bZ:A.c
q=x.p
s=B.a([v,u,t,C.bGb("SPEED",""+r,s)],q)
if(o.dx.q(0,0))s.push(C.bGb("HEIGHT",""+A.h.S(A.h.D(0.86-o.f.b,0,1)*1000)+" m",A.c))
n=B.a([n,B.ao(p,B.A(s,A.l,p,A.iC,A.i,0,p,p),p,p,14,14,6,p)],q)
if(o.as==="ready")n.push(o.bMf(w))
if(o.as==="landed"){w=o.d+1
w=w<7?"Next world unlocked: "+D.ub[w].a+".":"You landed on every world!"
v=B.a([new E.fQ(A.oi,"Again",new C.eIe(o),A.c,p),new E.fQ(A.p8,"Rebuild",new C.eIf(o),A.aQ,p)],q)
if(o.d+1<7)v.push(new E.fQ(A.jI,"Next world",new C.eIg(o),A.bf,p))
n.push(C.hRL("Perfect landing!",w,A.bf,v))}if(o.as==="crashed")n.push(C.hRL("Crash!",o.at,A.bZ,B.a([new E.fQ(A.oi,"Try again",new C.eIh(o),A.bf,p),new E.fQ(A.p8,"Rebuild",new C.eIi(o),A.aQ,p)],q)))
return new B.am(A.a0,p,A.b7,A.t,n,p)},
$S:62}
C.eIe.prototype={
$0(){var w=this.a
return w.l(w.gaB8())},
$S:0}
C.eIf.prototype={
$0(){var w=this.a
return w.l(new C.eIb(w))},
$S:0}
C.eIb.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.eIg.prototype={
$0(){var w=this.a
return w.l(new C.eIa(w))},
$S:0}
C.eIa.prototype={
$0(){var w=this.a;++w.d
w.as="ready"},
$S:0}
C.eIh.prototype={
$0(){var w=this.a
return w.l(w.gaB8())},
$S:0}
C.eIi.prototype={
$0(){var w=this.a
return w.l(new C.eI9(w))},
$S:0}
C.eI9.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.eIk.prototype={
$0(){var w=this.b,v=this.a
if(w<=v.e)v.l(new C.eId(v,w))},
$S:0}
C.eId.prototype={
$0(){var w=this.a
w.d=this.b
w.as="ready"},
$S:0}
C.eIl.prototype={
$1(d){return this.a.y=d},
$S:8}
C.eIm.prototype={
$1(d){return this.a.Q=d},
$S:8}
C.eIn.prototype={
$1(d){return this.a.z=d},
$S:8}
C.eIo.prototype={
$0(){var w=this.a
return w.l(new C.eIc(w))},
$S:0}
C.eIc.prototype={
$0(){var w=this.a
return w.dy=!w.dy},
$S:0}
C.dXk.prototype={
$0(){var w=0,v=B.j(x.k),u,t=this,s,r,q
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.he(B.a([C.hMh(),C.hMi()],x.D),x.K),$async$$0)
case 3:r=e
q=t.a
if(q.c==null){w=1
break}s=q.as
s.toString
s.l2(0,B.cW(J.t(r,1)))
q.l(new C.dXj(q,r))
case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:42}
C.dXj.prototype={
$0(){return this.a.d=x.m.a(J.t(this.b,0))},
$S:0}
C.dWV.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dWW.prototype={
$0(){return this.a.c3u(B.aX(J.t(this.b,"group")))},
$S:0}
C.dWX.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dWY.prototype={
$1(d){return A.a.b0(A.n.fS(A.n.D(A.h.S(d*255),0,255),16),2,"0")},
$S:265}
C.dXl.prototype={
$0(){return E.YH("kick",0,0.25)},
$S:0}
C.dWZ.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dX_.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.dX0.prototype={
$0(){return E.YH("kick",0,0.5)},
$S:0}
C.dX1.prototype={
$0(){return G.dI(1300+this.a.RG.aw(900),"",40,0,0.2,"square")},
$S:0}
C.dX3.prototype={
$0(){var w,v,u=this.b
if(u==="skin"){u=this.a
w=u.CW
if(w===2)w=1
else w=w===1?0:2
u.CW=w}else{w=this.a
v=w.ch
if(v.q(0,u))v.U(0,u)
else{v.K(0,u)
if(w.CW===2)w.CW=1}if(v.a===0&&w.CW===0)w.CW=2
u=w}if(u.cy!=null&&!A.d.aR(u.d.e,new C.dX2(u)))u.cy=null
u.id=0},
$S:0}
C.dX2.prototype={
$1(d){var w=this.a
return d.a===w.cy&&w.aDb(d)},
$S:z+10}
C.dWS.prototype={
$0(){var w,v,u=this,t=u.b
if(t)++u.a.p4
w=u.a
v=u.c
w.R8=t?"Yes! That is the "+v.toLowerCase()+".":"That is the "+v.toLowerCase()+". Keep looking for the "+w.p3.toLowerCase()+"."},
$S:0}
C.dWT.prototype={
$0(){var w=this.a
return w.l(w.gcet())},
$S:0}
C.dWU.prototype={
$0(){return this.a.ah3(null)},
$S:0}
C.dXa.prototype={
$0(){var w=this.a.as
return w==null?null:w.fm(0,B.J(["t","shot"],x.N,x.z))},
$S:0}
C.dXb.prototype={
$0(){return this.a.cMn(this.b.a)},
$S:0}
C.dXc.prototype={
$0(){return this.a.ah3(this.b)},
$S:0}
C.dXd.prototype={
$1(d){var w=this.a
return w.l(new C.dX9(w,d))},
$S:6}
C.dX9.prototype={
$0(){return this.a.k4=this.b},
$S:0}
C.dXe.prototype={
$0(){var w=this.a
return w.l(new C.dX8(w,this.b))},
$S:0}
C.dX8.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dXf.prototype={
$0(){var w=this.a
return w.l(new C.dX7(w))},
$S:0}
C.dX7.prototype={
$0(){var w=this.a
return w.go=!w.go},
$S:0}
C.dXg.prototype={
$0(){var w=this.a
return w.l(new C.dX6(w))},
$S:0}
C.dX6.prototype={
$0(){var w=this.a,v=w.as
if(v!=null)v.fm(0,B.J(["t","reset"],x.N,x.z))
w.cy=null
w.db=0.5
w.dx=0.05
w.fr=1
w.fy=D.Nj},
$S:0}
C.dXh.prototype={
$0(){var w=this.a
return w.l(new C.dX5(w))},
$S:0}
C.dX5.prototype={
$0(){var w=this.a,v=!w.p2
w.p2=v
w.p4=0
w.cy=null
if(v)w.b3E()
else w.p3=null},
$S:0}
C.dXi.prototype={
$0(){var w=this.a
return w.l(new C.dX4(w))},
$S:0}
C.dX4.prototype={
$0(){var w=this.a
return w.ok=!w.ok},
$S:0}
C.cbb.prototype={
$1(d){var w=document.createElement("iframe"),v=w.style
v.border="none"
v=w.style
v.width="100%"
v=w.style
v.height="100%"
v=w.style
v.background="#07080f"
w.setAttribute("sandbox","allow-scripts")
w.srcdoc=this.b
return this.a.c=w},
$S:260}
C.cbc.prototype={
$1(d){var w=new B.qU([],[]).oo(d.data,!0)
if(x.f.b(w)&&J.t(w,"ngmyBody")!=null)this.a.a.$1(w)},
$S:807}
C.fFW.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)&&w.h(d,1)},
$S:232}
C.fFX.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)||w.h(d,1)},
$S:232}
C.fFY.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)!==w.h(d,1)},
$S:232}
C.fG4.prototype={
$1(d){return!J.t(d,0)},
$S:232}
C.fG5.prototype={
$1(d){var w=J.a0(d)
return!(w.h(d,0)&&w.h(d,1))},
$S:232}
C.fG6.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)&&w.h(d,1)&&!w.h(d,2)},
$S:232}
C.dZ0.prototype={
$1(d){return this.a.axL(0)},
$S:7}
C.dYF.prototype={
$0(){var w=this.b
return this.a.cx=new B.O(w,B.iC2(),B.T(w).k("O<1,G>")).fL(0)},
$S:0}
C.dYI.prototype={
$1(d){return""+d},
$S:81}
C.dZ1.prototype={
$1(d){return d.b==="buzzer"},
$S:z+7}
C.dYD.prototype={
$1(d){return this.a.axL(this.b)},
$S:7}
C.dYE.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="switch",a0="led",a1=this.a
a1.aBC(0)
a1.ay=null
a1.ch=""
w=a1.e
switch(this.b){case 0:v=a1.n9(0,d,a1.mC(0.15,0.3))
u=a1.n9(0,d,a1.mC(0.15,0.62))
t=a1.n9(0,"and",a1.mC(0.48,0.46))
s=a1.n9(0,a0,a1.mC(0.82,0.46))
a1=t.a
w.push(new C.o9(v.a,a1,0))
w.push(new C.o9(u.a,a1,1))
w.push(new C.o9(a1,s.a,0))
break
case 1:v=a1.n9(0,d,a1.mC(0.12,0.25))
u=a1.n9(0,d,a1.mC(0.12,0.65))
r=a1.n9(0,"xor",a1.mC(0.46,0.25))
q=a1.n9(0,"and",a1.mC(0.46,0.65))
p=a1.aBB(0,a0,a1.mC(0.82,0.25),0)
o=a1.aBB(0,a0,a1.mC(0.82,0.65),0)
a1=v.a
n=r.a
w.push(new C.o9(a1,n,0))
m=u.a
w.push(new C.o9(m,n,1))
l=q.a
w.push(new C.o9(a1,l,0))
w.push(new C.o9(m,l,1))
w.push(new C.o9(n,p.a,0))
w.push(new C.o9(l,o.a,0))
break
case 2:k=a1.n9(0,"clock",a1.mC(0.15,0.4))
j=a1.n9(0,"not",a1.mC(0.45,0.65))
s=a1.n9(0,a0,a1.mC(0.82,0.3))
i=a1.n9(0,"buzzer",a1.mC(0.82,0.65))
a1=k.a
w.push(new C.o9(a1,s.a,0))
n=j.a
w.push(new C.o9(a1,n,0))
w.push(new C.o9(n,i.a,0))
break
default:h=a1.n9(0,d,a1.mC(0.12,0.25))
g=a1.n9(0,d,a1.mC(0.12,0.7))
f=a1.n9(0,"nor",a1.mC(0.5,0.25))
e=a1.n9(0,"nor",a1.mC(0.5,0.7))
s=a1.n9(0,a0,a1.mC(0.86,0.25))
a1=f.a
w.push(new C.o9(g.a,a1,0))
n=e.a
w.push(new C.o9(n,a1,1))
w.push(new C.o9(h.a,n,0))
w.push(new C.o9(a1,n,1))
w.push(new C.o9(a1,s.a,0))}},
$S:0}
C.dYJ.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.aBC(0)
o.ay=this.b
o.ch=""
for(w=this.c,v=w.c,u=v-1,t=v===1,s=0;s<v;++s){r=t?0.5:0.22+0.56*s/u
q=o.x
p="c"+o.y++
o.d.n(0,p,new C.DC(p,"switch",new B.m(0.14*q.a,r*q.b),0))}o.n9(0,w.e,o.mC(0.86,0.5))},
$S:0}
C.dYy.prototype={
$1(d){return d.b==="switch"},
$S:z+7}
C.dYz.prototype={
$2(d,e){return A.h.aQ(d.c.b,e.c.b)},
$S:z+23}
C.dYA.prototype={
$1(d){return d.b===this.a.e},
$S:z+7}
C.dYB.prototype={
$0(){var w=this.a,v=this.b,u=v.c,t=u===1?"":"es"
v=v.e==="led"?"light":"buzzer"
w.ch="Keep the "+u+" switch"+t+" and the "+v+" on the board."
w.CW=!1},
$S:0}
C.dYC.prototype={
$0(){var w=this.b,v=this.a
if(w.length===0){v.ch="Perfect! Your circuit works for every combination."
v.CW=!0
v.agi(this.c)
if(v.ax)C.Kq("bell",B.a([0,4,7,12],x.t),900,0.5)}else{v.ch="Not yet. "+A.d.gH(w)
v.CW=!1
if(v.ax)G.dI(140,"",250,0,0.3,"square")}},
$S:0}
C.dYK.prototype={
$0(){},
$S:0}
C.dYL.prototype={
$0(){return A.d.cO(this.a.e,this.b)},
$S:0}
C.dYM.prototype={
$0(){return this.a.cy=null},
$S:0}
C.dYH.prototype={
$0(){var w=this.a,v=this.b
w.d.U(0,v)
A.d.bt(w.e,new C.dYG(v))
w.cy=null},
$S:0}
C.dYG.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+11}
C.dYx.prototype={
$0(){var w=this.a,v=this.c
w.cy=w.n9(0,this.b,new B.m(w.x.a*(0.3+v.ah()*0.4),w.x.b*(0.2+v.ah()*0.6))).a},
$S:0}
C.dYV.prototype={
$0(){var w=this.a
return w.l(new C.dYU(w))},
$S:0}
C.dYU.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.dYW.prototype={
$2(d,e){var w=null,v=this.a,u=new B.aw(e.b,e.d)
v.x=u
return B.aA(A.c0,B.jo(B.b5(w,w,w,new C.bgJ(v,w),u),A.t,w),A.y,!1,w,w,w,w,w,w,w,w,w,new C.dYP(v),w,w,w,new C.dYQ(v),new C.dYR(v),new C.dYS(v),w,w,w,w,w,w,w,w,w,w,new C.dYT(v),w,w,w,!1,A.a4)},
$S:35}
C.dYT.prototype={
$1(d){return this.a.cgg(d.b)},
$S:55}
C.dYR.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.cpX(u)
if(t!=null){v.as=t
v.at=u
return}w=v.aCH(u)
if(w!=null){v.z=w
v.Q=v.d.h(0,w).c.aH(0,u)}},
$S:51}
C.dYS.prototype={
$1(d){var w,v,u=this.a
if(u.as!=null)u.at=d.b
else{w=u.z
if(w!=null){v=u.d.h(0,w)
if(v!=null){w=d.b
v.c=new B.m(A.h.D(w.a+u.Q.a,46,u.x.a-46),A.h.D(w.b+u.Q.b,46,u.x.b-46))}}}},
$S:19}
C.dYQ.prototype={
$1(d){var w,v,u,t=this.a
if(t.as!=null){w=t.c7_(t.at)
if(w!=null&&w.a!==t.as){v=t.e
A.d.bt(v,new C.dYN(w))
u=t.as
u.toString
v.push(new C.o9(u,w.a,w.b))
B.kt()}}t.z=t.as=null},
$S:37}
C.dYN.prototype={
$1(d){var w=this.a
return d.b===w.a&&d.c===w.b},
$S:z+11}
C.dYP.prototype={
$1(d){return this.a.aAr(d.b)},
$S:315}
C.dYX.prototype={
$0(){return this.a.bHZ(this.b.a)},
$S:0}
C.dYY.prototype={
$0(){return this.a.axL(this.b.a)},
$S:0}
C.dYZ.prototype={
$0(){var w=this.a
return w.l(new C.dYO(w))},
$S:0}
C.dYO.prototype={
$0(){var w=this.a
w.aBC(0)
w.ay=null},
$S:0}
C.dZ_.prototype={
$0(){return this.a.cHS(this.b)},
$S:0}
C.d0N.prototype={
$0(){var w=this,v=null,u=B.h2(v,A.cK,v,v,v,B.cX(v,v,v,v,v,v,v,v,v,B.l(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.cb,v,A.e8,A.cc)
u.eO()
return u},
$S:273}
C.e4_.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e3Z.prototype={
$0(){return this.a.d=null},
$S:0}
C.e41.prototype={
$2(d,e){if(!d&&this.b!=null)this.a.c9_()},
$S:130}
C.e40.prototype={
$0(){return B.a6(this.a,!1).hR()},
$S:0}
C.fGm.prototype={
$0(){return I.aP4},
$S:z+40}
C.fGn.prototype={
$0(){return D.e7T},
$S:z+43}
C.fGo.prototype={
$0(){return D.e0A},
$S:z+13}
C.fGp.prototype={
$0(){return D.ezz},
$S:z+14}
C.fGq.prototype={
$0(){return D.ehs},
$S:z+15}
C.fGr.prototype={
$0(){return I.aOW},
$S:z+16}
C.fGs.prototype={
$0(){return D.exl},
$S:z+17}
C.fGt.prototype={
$0(){return I.aP3},
$S:z+12}
C.fGu.prototype={
$0(){return D.e2R},
$S:z+19}
C.fl2.prototype={
$2(d,e){return new C.ahS(e,$.bKX()[e],new C.fl1(e,this.a),null)},
$S:z+20}
C.fl1.prototype={
$0(){var w=this.a,v=L.aMs.h(0,$.bKX()[w].a)
$.avJ=v==null?"music":v
B.a6(this.b,!1).c7(B.e2(new C.fl_(w),!1,null,x.H))},
$S:0}
C.fl_.prototype={
$1(d){return $.bKX()[this.a].e.$0()},
$S:44}
C.fl3.prototype={
$2(d,e){return new C.agF(e,D.aEN[e],new C.fl0(this.a,e),null)},
$S:z+21}
C.fl0.prototype={
$0(){return this.a.d.$1(D.aEN[this.b])},
$S:0}
C.fkJ.prototype={
$0(){return this.a.as=!0},
$S:0}
C.fkI.prototype={
$0(){return this.a.as=!1},
$S:0}
C.fky.prototype={
$0(){var w=this.a
w.ch=0
w.as=!1},
$S:0}
C.fkz.prototype={
$1(d){return this.bso(d)},
bso(d){var w=0,v=B.j(x.I),u,t=this,s,r,q
var $async$$1=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:r=t.a
r.grm().sp(0,d/t.b)
r.gKL().sp(0,0.5)
w=3
return B.b($.aS.glX(),$async$$1)
case 3:r=$.aS.az$.x.h(0,r.f)
s=r==null?null:r.gbi()
if(!(s instanceof B.oF))throw B.Y(B.be("closed"))
q=C
w=4
return B.b(s.lJ(t.c),$async$$1)
case 4:u=q.h4W(f,t.d,t.e)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$$1,v)},
$S:761}
C.fkA.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.fkx(w,d))},
$S:6}
C.fkx.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.fkB.prototype={
$0(){return this.a.ch=-1},
$S:0}
C.fkH.prototype={
$1(d){var w=this
return new B.ec(new C.fkG(w.a,w.b,w.c,w.d),null)},
$S:20}
C.fkG.prototype={
$2(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=x.w,a2=B.aH(a3,a0,a1).w
a1=B.aH(a3,a0,a1).w
w=x.p
v=B.a([D.h8S,A.at,D.hfP,A.af],w)
for(u=d.d,t=d.a,s=x.G,r=d.b,q=d.c,p=0;p<3;p=o){o=p+1
n=B.c("SLAB "+o,a0,a0,a0,a0,a0,a0,D.fYF,a0,a0,a0)
m=new B.aO(12,12)
l=new B.aO(12,12)
l=B.a([new B.bu(1,A.b9,B.aP(a0,A.M,!1,a0,!0,A.t,a0,B.aQ(),r[p],a0,a0,a0,a0,a0,2,new B.ee(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Title",a0,A.G0,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b6(4,new B.bc(m,m,m,m),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ad,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jP,!0,A.a8,a0,A.an,a0,a0,a0,a0),a0),A.aa,new B.bu(2,A.b9,B.aP(a0,A.M,!1,a0,!0,A.t,a0,B.aQ(),q[p],a0,a0,a0,a0,a0,2,new B.ee(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Small line",a0,A.G0,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b6(4,new B.bc(l,l,l,l),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ad,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jP,!0,A.a8,a0,A.an,a0,a0,a0,a0),a0)],w)
m=B.a([],w)
for(k=0;k<30;++k){j=D.dMj[k]
i=new B.aO(12,12)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.B(t.a.c.d,s)
t.w=h}g=A.d.gH(h).j(0.3)}else g=A.c.j(0.06)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.B(t.a.c.d,s)
t.w=h}f=A.d.gH(h)}else f=A.bz
e=new B.ax(f,u[p].B(0,j)?1.8:1,A.r,-1)
m.push(B.aA(a0,B.q(a0,B.V(j,u[p].B(0,j)?A.c:A.aR,a0,a0,a0,22),A.f,a0,a0,new B.p(g,a0,new B.bE(e,e,e,e),new B.bc(i,i,i,i),a0,a0,A.m),a0,a0,a0,A.eW,a0,a0,a0,42),A.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new C.fkE(a4,p,u,j),a0,a0,a0,a0,a0,a0,!1,A.a4))}A.d.u(v,B.a([n,A.aj,new B.c_(A.aJ,A.e,A.i,A.l,a0,A.p,a0,0,l,a0),A.N,new B.a4(a0,44,B.ck(m,a0,a0,a0,a0,a0,A.aJ,!1),a0),A.aA],w))}v.push(B.bI(A.BS,a0,new C.fkF(t,r,q,u,a3),a0))
return new B.C(new B.Q(0,0,0,a2.f.d),B.bl(!0,new B.cO(new B.aZ(0,1/0,0,a1.a.b*0.86),B.ck(v,a0,a0,A.xh,a0,a0,A.ah,!0),a0),!0,!1,A.ag,!0,!0),a0)},
$S:104}
C.fkE.prototype={
$0(){var w=this
return w.a.$1(new C.fkD(w.b,w.c,w.d))},
$S:0}
C.fkD.prototype={
$0(){var w=this.c
this.b[this.a]=w
return w},
$S:0}
C.fkF.prototype={
$0(){var w=this,v=w.a
v.l(new C.fkC(v,w.b,w.c,w.d))
B.a6(w.e,!1).N(null)},
$S:0}
C.fkC.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this
for(w=m.d,v=m.c,u=m.a,t=m.b,s=x.N,r=x.Z,q=0;q<3;++q){p=u.y
if(p===$){p=B.B(u.a.c.f,s)
u.y=p
o=p}else o=p
n=A.a.i(t[q].a.a)
if(n.length===0)n=o[q]
p[q]=n
p=u.z
if(p===$){p=B.B(u.a.c.r,s)
u.z=p}p[q]=A.a.i(v[q].a.a)
p=u.x
if(p===$){p=B.B(u.a.c.e,r)
u.x=p}p[q]=w[q]}},
$S:0}
C.fkR.prototype={
$0(){var w=this.a
return w.l(new C.fkQ(w))},
$S:0}
C.fkQ.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.fkS.prototype={
$0(){return E.v3(this.b,this.a.f,"scene")},
$S:0}
C.fkT.prototype={
$2(d,e){var w,v=null,u=this.b.d
u=B.ap(A.d.gH(u),A.d.gal(u),0.4)
u.toString
w=this.a.gKL().x
w===$&&B.d()
return new B.bQ(new B.p(v,v,v,v,v,new B.bX(D.b79,0.9,A.w,v,0,B.a([u.j(0.06+0.03*w),A.c7],x.O),v,v),A.m),A.bn,v,v)},
$S:300}
C.fkU.prototype={
$2(d,e){var w=null,v=Math.min(e.b-36,350),u=this.a
return B.at(new B.da(A.dn,A.z,A.f,B.ca(new B.hz(B.a([u.grm(),u.gKL()],x.dS)),new C.fkP(u,this.b,v),w),w),w,w,w)},
$S:217}
C.fkP.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=s.grm().x
r===$&&B.d()
w=r<0.9?1:1-C.bxk(r,0.9,0.98)
v=s.gKL().x
v===$&&B.d()
u=A.dS.aC(0,v)
switch(s.gaBD().a){case 0:s=s.bH8(t.b,r,u,t.c)
break
case 1:s=s.bYv(t.b,r,u,t.c)
break
case 2:s=s.cMR(t.b,r,u,t.c)
break
case 3:s=s.bK8(t.b,r,u,t.c)
break
case 4:s=s.bNB(t.b,r,u,t.c)
break
case 5:s=s.cgh(t.b,r,u,t.c)
break
default:s=null}return B.d4(s,w)},
$S:162}
C.fkV.prototype={
$2(d,e){var w=null,v=B.acV(this.b),u=this.c.d,t=B.ap(A.d.gH(u),A.d.gal(u),0.4)
t.toString
u=B.ap(A.d.gH(u),A.d.gal(u),0.4)
u.toString
u=v.cW3(t,A.bz,u,3.5)
t=this.a
v=t.grm().x
v===$&&B.d()
return B.a_7(B.kU(w,w,w,w,1,0,w,new C.fkO(t),A.h.D(v,0,1)),u)},
$S:1982}
C.fkO.prototype={
$1(d){var w=this.a
w.grm().sp(0,d)
if(w.as)w.l(new C.fkK(w))},
$S:6}
C.fkK.prototype={
$0(){return this.a.as=!1},
$S:0}
C.fkW.prototype={
$0(){var w=this.a
w.grm().sp(0,0)
w.a1p()},
$S:0}
C.fkX.prototype={
$1(d){var w=this.a
w.l(new C.fkN(w,d))
if(w.as)w.a1p()},
$S:6}
C.fkN.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.fkY.prototype={
$0(){var w=this.a
w.l(new C.fkM(w,this.b))
w.grm().sp(0,0)
if(w.as)w.a1p()},
$S:0}
C.fkM.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.fkZ.prototype={
$0(){var w=this.a
return w.l(new C.fkL(w,this.b))},
$S:0}
C.fkL.prototype={
$0(){var w=B.B(this.b,x.G)
return this.a.w=w},
$S:0}
C.fkv.prototype={
$2(d,e){return A.h.aQ(d.a,e.a)},
$S:1983}
C.fkw.prototype={
$1(d){return d.b},
$S:1984}
C.dy0.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+4}
C.dy1.prototype={
$1(d){return d.b===this.a},
$S:z+8}
C.dxY.prototype={
$1(d){return d.a===this.a&&d.b===this.b},
$S:z+4}
C.dxZ.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dy_.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dy2.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dy3.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dy4.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dy5.prototype={
$1(d){return d.d<this.a.ax},
$S:z+25}
C.dy6.prototype={
$1(d){return this.a.ax-d.f>d.e},
$S:z+26}
C.dy7.prototype={
$1(d){return this.a.ax-d.c>900},
$S:z+27}
C.dy8.prototype={
$1(d){return this.a.ax-d.d>700},
$S:z+28}
C.dy9.prototype={
$1(d){return this.a.ax-d.d>1100},
$S:z+29}
C.dya.prototype={
$1(d){return this.a.ax-d.d>4200},
$S:z+30}
C.eHr.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.eHg.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.eHi.prototype={
$2(d,e){return d+e.d*7+A.n.F(A.a.gZ(e.b),97)},
$S:z+31}
C.eHj.prototype={
$2(d,e){return d+A.n.F(A.a.gZ(e.a),31)+A.n.F(A.a.gZ(e.b),17)},
$S:z+32}
C.eHm.prototype={
$1(d){var w=D.nx.h(0,d.b),v=w.e,u=v.length,t=w.a
return u!==0?t+" ("+v[A.n.F(d.d,u)]+")":t},
$S:z+33}
C.eHn.prototype={
$3(d,e,f){var w,v,u,t,s=this,r=s.a,q=r.d.b,p=B.T(q),o=x.dg,n=B.B(new B.eh(new B.cQ(new B.X(q,new C.eHo(d),p.k("X<1>")),new C.eHp(r),p.k("cQ<1,rF?>")),o),o.k("L.E"))
r=n.length
if(r===0||f>4){if(e.length>1)s.b.push(A.d.aL(e,"  \u2192  "))
return}for(q=s.c,p=f+1,o=x.N,w=s.b,v=0;v<n.length;n.length===r||(0,B.I)(n),++v){u=n[v]
if(w.length>=6)return
t=B.B(e,o)
t.push(q.$1(u))
s.$3(u,t,p)}},
$S:z+34}
C.eHo.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.eHp.prototype={
$1(d){return this.a.d.a.h(0,d.b)},
$S:z+35}
C.eHk.prototype={
$1(d){return D.nx.h(0,d.b).c===D.yK},
$S:z+55}
C.eHl.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.eHR.prototype={
$1(d){var w=this.a,v=d.a,u=A.h.D((v-w.f.a)/1e6,0,0.05)
w.f=d
w=w.d
w.wp(0,u)
w.a9C(A.n.ao(v,1000))},
$S:7}
C.eHq.prototype={
$0(){},
$S:0}
C.eHc.prototype={
$0(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$$0=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$$0)
case 6:e.aA("String","ngmy_core_reaction_lab_v1",s.a.d.ak())
u=1
w=5
break
case 3:u=2
q=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$$0,v)},
$S:1}
C.eHt.prototype={
$1(d){var w=null,v=this.a.b
return B.bl(!0,B.w(B.a([A.N,B.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,B.V(D.nx.h(0,v).b,D.nx.h(0,v).d,w,w,w,w),w,w,w,w,w,!1,w,w,w,w,w,D.hrM,w,B.c(D.nx.h(0,v).a,w,w,w,w,w,w,A.ha,w,w,w),w,w,w),B.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,A2.avk,w,w,w,w,new C.eHs(d),!1,w,w,w,w,w,w,w,D.hiJ,w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p),!0,!1,A.ag,!0,!0)},
$S:28}
C.eHs.prototype={
$0(){B.a6(this.a,!1).N(!0)
return null},
$S:0}
C.eHv.prototype={
$1(d){var w,v,u,t=null,s=B.aH(d,t,x.w).w,r=B.a([D.eLO],x.p)
for(w=0;w<6;++w){v=D.aF9[w]
u=B.c(v.a,t,t,t,t,t,t,A.ha,t,t,t)
r.push(B.dQ(!1,t,t,t,!0,t,t,t,!0,t,t,D.c9G,t,t,t,t,new C.eHu(d,v),!1,t,t,t,t,t,B.c(v.b,t,t,t,t,t,t,A.ml,t,t,t),t,u,t,t,t))}return B.bl(!0,new B.cO(new B.aZ(0,1/0,0,s.a.b*0.7),B.ck(r,t,t,D.bNv,t,t,A.ah,!0),t),!0,!1,A.ag,!0,!0)},
$S:28}
C.eHu.prototype={
$0(){B.a6(this.a,!1).N(this.b)
return null},
$S:0}
C.eHf.prototype={
$1(d){var w=null
return B.en(B.a([B.bG(!1,A.dy,w,w,!0,w,w,w,new C.eHd(d),w,w),B.bG(!1,A.G4,w,w,!0,w,w,w,new C.eHe(d),w,w)],x.p),w,w,L.mx,D.hg1,w,w,w,w,D.hj3,w)},
$S:18}
C.eHd.prototype={
$0(){B.a6(this.a,!1).N(!1)
return null},
$S:0}
C.eHe.prototype={
$0(){B.a6(this.a,!1).N(!0)
return null},
$S:0}
C.eHP.prototype={
$0(){var w=this.a
return w.l(new C.eHO(w))},
$S:0}
C.eHO.prototype={
$0(){return this.a.r=!1},
$S:0}
C.eHQ.prototype={
$2(d,e){var w,v,u,t=null,s=new B.aw(e.b,e.d),r=this.a
if(!r.w){w=r.d
w.cy=s
B.nM(new C.eHF(r,s))}else{w=r.d
if(!w.cy.B(0,s))w.cy=s}v=r.r
u=w.a.a===0&&r.w?D.bi8:t
v=B.a([B.b5(u,t,t,new C.bmM(w,v,new C.eHG(r),new C.eHH(r),w),s)],x.p)
if(!r.r&&r.w)v.push(B.ao(t,new B.dj(!0,B.ca(w,new C.eHI(r),t),t),t,t,10,10,6,t))
if(r.ax)v.push(r.bPm())
return B.aA(A.c0,B.jo(new B.am(A.a0,t,A.b7,A.t,v,t),A.t,t),A.y,!1,t,t,t,t,t,t,t,t,t,new C.eHJ(r),t,r.gcrl(),t,new C.eHK(r),new C.eHL(r),new C.eHM(r),t,t,t,t,t,t,t,t,t,t,new C.eHN(r),t,t,t,!1,A.a4)},
$S:35}
C.eHF.prototype={
$0(){return this.a.afi(this.b)},
$S:0}
C.eHN.prototype={
$1(d){return this.a.cKs(d.b)},
$S:55}
C.eHL.prototype={
$1(d){return this.a.crm(d.b)},
$S:51}
C.eHM.prototype={
$1(d){return this.a.crn(d.b)},
$S:19}
C.eHK.prototype={
$1(d){return this.a.b7q()},
$S:37}
C.eHJ.prototype={
$1(d){return this.a.ag2(d.b)},
$S:315}
C.eHG.prototype={
$0(){return this.a.z},
$S:674}
C.eHH.prototype={
$0(){return this.a.Q},
$S:329}
C.eHI.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.a.bTL()
if(p.length===0)return A.bL
w=A.v.j(0.55)
v=B.o(14)
u=B.K(A.bz,A.r,1)
t=B.a([D.hdn,A.cR],x.p)
for(s=p.length,r=0;r<p.length;p.length===s||(0,B.I)(p),++r)t.push(B.c(p[r],q,2,A.a2,q,q,q,A.b_g,q,q,q))
return B.q(q,B.w(t,A.B,q,A.e,A.P,0,A.p),A.f,q,q,new B.p(w,q,u,v,q,q,A.m),q,q,q,q,A.h4,q,q,q)},
$S:63}
C.eHh.prototype={
$4(d,e,f,g){var w=null,v=e.j(0.2),u=B.o(12),t=B.K(e.j(0.6),A.r,1),s=x.p
return new B.C(A.dZ,B.A(B.a([B.q(w,B.V(d,e,w,w,w,21),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,38,w,w,w,w,w,38),A.bd,B.E(B.w(B.a([B.c(f,w,w,w,w,w,w,Ak.M8,w,w,w),A.bs,B.c(g,w,w,w,w,w,w,F.adW,w,w,w)],s),A.B,w,A.e,A.i,0,A.p),1)],s),A.B,w,A.e,A.i,0,w,w),w)},
$S:1985}
C.eHB.prototype={
$0(){var w=this.a.c
w.toString
return B.a6(w,!1).hR()},
$S:0}
C.eHC.prototype={
$0(){var w=this.a
return w.l(new C.eHA(w))},
$S:0}
C.eHA.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.eHD.prototype={
$0(){var w=this.a
return w.l(new C.eHz(w))},
$S:0}
C.eHz.prototype={
$0(){var w=this.a,v=!w.ay
w.ay=v
w.d.db=v},
$S:0}
C.eHE.prototype={
$0(){var w=this.a
return w.l(new C.eHy(w))},
$S:0}
C.eHy.prototype={
$0(){return this.a.r=!0},
$S:0}
C.eHx.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=B.a([],x.s)
for(w=D.nx.gdV(D.nx),w=w.gad(w);w.A();){v=w.gO(w)
if(v.b.c===e)p.push(v.a)}w=B.c(d,q,q,q,q,q,q,B.l(q,q,A.c.j(0.45),q,q,q,q,q,q,q,q,9.5,q,q,A.u,q,q,!0,q,1.4,q,q,q,q,q,q),q,q,q)
v=x.p
u=B.a([],v)
for(t=p.length,s=this.a,r=0;r<p.length;p.length===t||(0,B.I)(p),++r)u.push(s.cF4(p[r]))
return new B.C(A.PC,B.w(B.a([new B.C(A.aq8,w,q),B.A(u,A.l,q,A.e,A.i,0,q,q)],v),A.B,q,A.e,A.i,0,A.p),q)},
$S:z+37}
C.eHw.prototype={
$0(){return this.a.cgo(this.b)},
$S:0}
C.dxX.prototype={
$0(){var w=this,v=null,u=B.h2(v,A.cK,v,v,v,B.cX(v,v,v,v,v,v,v,v,v,B.l(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.cb,v,A.e8,A.cc)
u.eO()
return u},
$S:273}
C.bU7.prototype={
$1(d){return d.r<=0},
$S:z+38}
C.bUi.prototype={
$1(d){var w=this.a
return d.a===w||d.c===w},
$S:z+9}
C.bUd.prototype={
$1(d){var w=this,v=d.a,u=w.a
if(!(v===u&&d.b===w.b&&d.c===w.c&&d.d===w.d))v=v===w.c&&d.b===w.d&&d.c===u&&d.d===w.b
else v=!0
return v},
$S:z+9}
C.bUj.prototype={
$1(d){return this.a.NN(d)&&!d.x},
$S:z+0}
C.bUk.prototype={
$2(d,e){return Math.max(d,this.a.aFB(e))},
$S:z+6}
C.bUm.prototype={
$2(d,e){var w=this.a
return w.bY(0,d.a+"."+e,new C.bUn(w))},
$S:z+5}
C.bUn.prototype={
$0(){return this.a.a},
$S:91}
C.bUl.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:69}
C.bUo.prototype={
$2(d,e){var w=this.a
return w.bY(0,this.b.$1(this.c.$2(d,e)),new C.bUp(w))},
$S:z+5}
C.bUp.prototype={
$0(){return this.a.a},
$S:91}
C.bU9.prototype={
$2(d,e){var w=this.a
return w.bY(0,d.a+"."+e,new C.bUa(w))},
$S:z+5}
C.bUa.prototype={
$0(){return this.a.a},
$S:91}
C.bU8.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:69}
C.bUb.prototype={
$2(d,e){var w=this.a
return w.bY(0,this.b.$1(this.c.$2(d,e)),new C.bUc(w))},
$S:z+5}
C.bUc.prototype={
$0(){return this.a.a},
$S:91}
C.bU6.prototype={
$1(d){var w=this.a
return d!==w&&d.b==="battery"&&d.e===1.5&&!d.x&&Math.abs(d.fr)>0.5*Math.abs(w.fr)},
$S:z+0}
C.bUq.prototype={
$1(d){var w=this.a
if(!(d.a===w&&d.b===this.b))w=d.c===w&&d.d===this.b
else w=!0
return w},
$S:z+9}
C.bUe.prototype={
$1(d){return d!==this.b&&this.a.aM2(d)&&Math.abs(d.fr)>0.0005},
$S:z+0}
C.bUh.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bUg.prototype={
$1(d){return d.fx>=this.a&&!d.x},
$S:z+0}
C.bUf.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bOr.prototype={
$1(d){return d.Q>0.05},
$S:z+0}
C.bOs.prototype={
$2(d,e){return Math.max(d,e.Q)},
$S:z+6}
C.bOq.prototype={
$2(d,e){return new B.a7(A.aY,A.b2,A.w,e,D.dl2,null).aB(0,d)},
$S:1986}
C.cyY.prototype={
$2(d,e){var w=this
switch(d){case"volts":w.a.e=e
break
case"level":w.a.f=e
break
case"ohms":w.a.r=e
break
case"on":w.a.w=e>0
break
case"charge":w.a.as=e
break}},
$S:209}
C.hbL.prototype={
$1(d){var w
$.U()
w=B.M()
w.r=d.gp(0)
return w},
$S:1987}
C.hbN.prototype={
$2(d,e){var w
$.U()
w=B.M()
w.b=A.ae
w.c=e
w.r=d.gp(0)
w.d=A.bH
return w},
$S:1988}
C.hbO.prototype={
$5(d,e,f,g,h){return B.bx(new B.a5(d,e,d+f,e+g),new B.aO(h,h))},
$4(d,e,f,g){return this.$5(d,e,f,g,5)},
$S:1989}
C.hbM.prototype={
$3(d,e,f){var w
$.U()
w=B.M()
w.san(new B.a7(A.aY,A.b2,A.w,B.a([e,f],x.O),null,null).aB(0,d))
return w},
$S:1990}
C.bO3.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.bO4.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bO2(w))},
$S:0}
C.bO2.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bO5.prototype={
$0(){return B.a([],x.F)},
$S:1991}
C.bO6.prototype={
$1(d){return this.a.bw(d).a>15e5},
$S:386}
C.bO7.prototype={
$0(){var w,v,u
J.bL7(this.b)
w=this.a
if(w.c==null)return
v=this.c
if(w.a.c.rX(v))if(C.hwP(v.b))w.b6V(v)
else w.a2E(v)
else{u=w.a.c.bk3(v)
w.ahF(u==null?"The "+$.r5().h(0,v.b).b+" is off. Give it power first.":u)}},
$S:0}
C.bO1.prototype={
$1(d){return new B.ec(new C.bNZ(this.a,this.b),null)},
$S:20}
C.bNZ.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p=null,o=this.b,n=new C.bO_(this.a,o,a3),m=$.r5(),l=o.b,k=m.h(0,l).d,j=A.h.S(o.ch/1.04),i=new C.bO0(o,n,k),h=B.o(26),g=B.K(k.j(0.55),A.r,1.4),f=x.V,e=B.a([new B.ac(0,A.G,k.j(0.25),A.J,26)],f),d=B.q(p,p,A.f,p,p,new B.p(A.aS,p,p,B.o(3),p,p,A.m),p,4,p,p,p,p,p,42),a0=k.j(0.2),a1=B.K(k,A.r,1)
a1=B.q(p,B.at(B.c(m.h(0,l).c,p,p,p,p,p,p,A.pD,p,p,p),p,p,p),A.f,p,p,new B.p(a0,p,a1,p,p,p,A.a6),p,42,p,p,p,p,p,42)
a0=x.p
w=B.E(B.w(B.a([B.c(m.h(0,l).b,p,1,A.a2,p,p,p,A.js,p,p,p),D.hdb],a0),A.B,p,A.e,A.i,0,A.p),1)
v=k.j(0.2)
u=B.o(14)
t=B.K(k,A.r,1)
u=B.A(B.a([a1,A.bd,w,B.q(p,B.c(""+A.h.S(o.ch*100)+"%",p,p,p,p,p,p,B.l(p,p,k,p,p,p,p,p,p,p,p,15,p,p,A.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.f,p,p,new B.p(v,p,t,u,p,p,A.m),p,p,p,p,A.lF,p,p,p)],a0),A.l,p,A.e,A.i,0,p,p)
t=A.v.j(0.35)
v=B.o(18)
w=B.K(A.dA,A.r,1)
a1=30+28*o.ch
s=B.o(8)
r=B.a([k.j(0.85),A.ay],x.O)
q=B.K(A.aE,A.r,2)
f=B.a([new B.ac(0,A.G,k.j(0.5),A.J,14)],f)
v=B.q(p,B.at(B.cY(p,B.at(new B.da(A.dE,A.z,A.f,new B.C(A.hQ,B.c(m.h(0,l).c,p,p,p,p,p,p,A.mY,p,p,p),p),p),p,p,p),p,p,A.b0,new B.p(p,p,q,s,f,new B.a7(A.ax,A.aD,A.w,r,p,p),A.m),A.eM,p,a1*0.58,p,p,p,p,p,a1),p,p,p),A.f,p,p,new B.p(t,p,w,v,p,p,A.m),p,120,p,p,p,p,p,1/0)
i=B.A(B.a([i.$2("1\xd7",1),i.$2("2\xd7",2),i.$2("3\xd7",3),i.$2("4\xd7",4),i.$2("5\xd7",5)],a0),A.l,p,A.e,A.i,0,p,p)
w=B.aI(p,p,p,p,B.V(A.aty,k,p,p,p,30),p,p,p,new C.bNV(n,o),p,p,p,p,p,p)
t=B.acV(a2).bjw(k,A.bz,k.j(0.2),A.c,8)
o=B.A(B.a([w,B.E(B.a_7(B.kU(p,p,p,p,5.2,1,p,n,A.h.D(o.ch,1,5.2)),t),1),B.aI(p,p,p,p,B.V(A.a4I,k,p,p,p,30),p,p,p,new C.bNW(n,o),p,p,p,p,p,p)],a0),A.l,p,A.e,A.i,0,p,p)
return B.bl(!0,B.q(p,B.w(B.a([d,A.af,u,A.aA,v,A.af,i,A.at,o,B.A(B.a([B.E(B.c(j<=1?"Normal size":"About "+j+" times the normal size",p,p,p,p,p,p,N.hL,p,p,p),1),B.bG(!1,A6.b0i,p,p,!0,p,p,p,new C.bNX(a2),p,B.fu(p,p,k.j(0.25),p,p,p,p,p,p,p,p,A.c,p,p,p,p,p,A.tU,p,p,p,p,p,p,p,p))],a0),A.l,p,A.e,A.i,0,p,p)],a0),A.l,p,A.e,A.P,0,A.p),A.f,p,p,new B.p(p,p,g,h,e,D.chb,A.m),p,p,p,A.zz,D.bK4,p,p,p),!0,!1,A.ag,!0,!0)},
$S:86}
C.bO_.prototype={
$1(d){var w=this.a
w.l(new C.bNT(this.b,d))
this.c.$1(new C.bNU())
w.a.toString},
$S:6}
C.bNT.prototype={
$0(){return this.a.ch=A.h.D(this.b,1,5.2)},
$S:0}
C.bNU.prototype={
$0(){},
$S:0}
C.bO0.prototype={
$2(d,e){var w=this,v=null,u=Math.abs(w.a.ch-e)<0.05,t=u?w.c.j(0.28):A.c.j(0.06),s=B.o(14),r=u?w.c:A.bz
r=B.K(r,A.r,u?2:1)
return B.E(B.aA(v,B.cY(v,B.at(new B.da(A.dn,A.z,A.f,B.c(d,v,v,v,v,v,v,B.l(v,v,u?w.c:A.ab,v,v,v,v,v,v,v,v,14,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v),v,v,v),v,v,A.b0,new B.p(t,v,r,s,v,v,A.m),A.hh,v,v,v,A.jl,A.rk,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.bNY(w.b,e),v,v,v,v,v,v,!1,A.a4),1)},
$S:698}
C.bNY.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bNV.prototype={
$0(){return this.a.$1(this.b.ch-0.4)},
$S:0}
C.bNW.prototype={
$0(){return this.a.$1(this.b.ch+0.4)},
$S:0}
C.bNX.prototype={
$0(){B.a6(this.a,!1).N(null)
return null},
$S:0}
C.bOn.prototype={
$2(d,e){var w
if(d==="short"){G.dI(1800,"",120,0,0.55,"noise")
G.dI(200,"",160,2.2,0.4,"saw")
B.h_()
w=this.a
if(w.c!=null)w.ahF("Short circuit! The power source was joined straight back to itself with nothing to use the power, so it is getting very hot. Put a bulb or another part between the + and the \u2212, or add a fuse.")}if(d==="overload"){G.dI(260,"",220,-0.6,0.35,"saw")
w=this.a
if(w.c!=null)w.ahF("\u26a0 Overloaded! The "+$.r5().h(0,e.b).b+" can only give about "+A.h.a2(w.a.c.Bb(e),2)+" amps but your gadgets are asking for "+A.h.a2(e.cx,2)+" amps. Its volts sag, so gadgets may switch off. Take some gadgets off, or use a bigger battery.")}if(d==="burn"){w=this.a
if(w.c!=null)w.ahF("Burnt out! "+e.ay)
G.dI(140,"",320,0,0.6,"noise")
G.dI(900,"",160,1.5,0.35,"square")}},
$S:z+42}
C.bOo.prototype={
$0(){},
$S:0}
C.bNt.prototype={
$0(){},
$S:0}
C.bOp.prototype={
$1(d){return Math.abs(d.c-this.a)<0.16&&Math.abs(d.d-this.b)<0.1},
$S:z+0}
C.bOm.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.aw(e.b,e.d)
o.at=n
w=o.a.c
v=o.d
u=o.y
t=o.z
s=o.x
r=this.b
q=x.p
n=B.a([B.aA(A.c0,new B.dU(B.b5(p,p,p,new C.alU(w,v,u,t,s,r==null?A.jL:r,p),n),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bOg(o),new C.bOh(o),new C.bOi(o),p,p,p,p,p,p,p,p,p,p,new C.bOj(o),p,p,p,!1,A.a4)],q)
if(o.a.c.a.length===0)n.push(D.bhp)
w=o.ay
if(w!=null){v=B.o(14)
u=B.K(A.cY,A.r,1)
n.push(B.ao(p,B.aA(p,B.q(p,B.A(B.a([D.h2Z,B.E(B.c(w,p,p,p,p,p,p,D.fVn,p,p,p),1)],q),A.B,p,A.e,A.i,0,p,p),A.f,p,p,new B.p(D.bnA,p,u,v,p,p,A.m),p,p,p,p,A.oa,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bOk(o),p,p,p,p,p,p,!1,A.a4),p,p,10,10,8,p))}if(o.x!=null){o=B.A(B.a([D.bPK,new E.fQ(A.Ae,"Cut wire",new C.bOl(o),A.bZ,p)],q),A.l,p,A.e,A.i,0,p,p)
w=B.o(18)
n.push(B.ao(8,B.q(p,o,A.f,p,p,new B.p(F.a_g,p,B.K(A.bz,A.r,1),w,p,p,A.m),p,p,p,p,F.aoL,p,p,p),p,p,12,12,p,p))}else{w=o.e
if(w!=null&&A.d.q(o.a.c.a,w)){w=o.e
w.toString
n.push(B.ao(8,o.crV(w),p,p,10,10,p,p))}}return B.jo(new B.am(A.a0,p,A.b7,A.t,n,p),A.t,p)},
$S:257}
C.bOh.prototype={
$1(d){var w,v,u,t=this.a,s=d.b,r=t.be7(s)
if(r!=null){t.l(new C.bOe(t,r,d))
return}w=t.b7A(s)
if(w!=null){t.Q=w
v=w.c
u=t.at
t.as=new B.m(v*u.a,w.d*u.b).aH(0,s)
t.l(new C.bOf(t,w))}},
$S:51}
C.bOe.prototype={
$0(){var w=this.a
w.y=this.b
w.z=this.c.b},
$S:0}
C.bOf.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bOi.prototype={
$1(d){var w=this.a
if(w.y!=null)w.l(new C.bOc(w,d))
else if(w.Q!=null)w.l(new C.bOd(w,d.b.a_(0,w.as)))},
$S:19}
C.bOc.prototype={
$0(){return this.a.z=this.b.b},
$S:0}
C.bOd.prototype={
$0(){var w,v=this.a,u=v.Q
u.toString
w=this.b
u.c=A.h.D(w.a/v.at.a,0.14,0.86)
u=v.Q
u.toString
u.d=A.h.D(w.b/v.at.b,0.08,0.92)},
$S:0}
C.bOg.prototype={
$1(d){var w,v,u,t=this.a
if(t.y!=null&&t.z!=null){w=t.z
w.toString
v=t.be7(w)
if(v!=null&&v.a!==t.y.a){w=t.a.c
u=t.y
if(w.aoC(u.a,u.b,v.a,v.b)!=null)G.dI(1500,"",40,0,0.22,"square")}}t.Q=t.z=t.y=null
t.ahD()},
$S:37}
C.bOj.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.b7A(u)
if(t!=null){v.l(new C.bO9(v,t))
if(D.mQ.am(0,t.b))v.cCQ(t)
w=new B.W(Date.now(),0,!1)
if(v.r===t&&w.bw(v.w).a<38e4){v.l(new C.bOa(v,t))
v.r=null}else{v.r=t
v.w=w}v.a.toString
return}v.l(new C.bOb(v,v.cQa(u)))},
$S:55}
C.bO9.prototype={
$0(){var w,v=this.a,u=v.d=this.b
v.x=null
v=u.b
if(v==="switch"){w=!u.w
u.w=w
G.dI(w?1700:1100,"",30,0,0.45,"noise")}if(v==="crank"){u.f=Math.min(1,u.f+0.35)
G.dI(200,"",70,0,0.2,"saw")}},
$S:0}
C.bOa.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
C.bOb.prototype={
$0(){var w=this.a
w.x=this.b
w.e=w.d=null},
$S:0}
C.bOk.prototype={
$0(){var w=this.a
return w.l(new C.bO8(w))},
$S:0}
C.bO8.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bOl.prototype={
$0(){var w=this.a
A.d.U(w.a.c.b,w.x)
w.x=null
G.dI(300,"",50,0,0.35,"noise")
w.ahD()},
$S:0}
C.bNu.prototype={
$0(){return this.a.bwJ(this.b)},
$S:0}
C.bNQ.prototype={
$5$max$min(d,e,f,g,h){var w=null
return B.A(B.a([B.c(d,w,w,w,w,w,w,D.fPe,w,w,w),B.E(B.kU(this.b.d,w,w,w,g,h,w,new C.bNS(this.a,f),A.h.D(e,h,g)),1)],x.p),A.l,w,A.e,A.i,0,w,w)},
$3(d,e,f){return this.$5$max$min(d,e,f,1,0)},
$S:1992}
C.bNS.prototype={
$1(d){var w=this.a
w.l(new C.bNR(this.b,d))
w.a.toString},
$S:6}
C.bNR.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bNP.prototype={
$2(d,e){var w=null,v=A.c.j(0.06),u=B.o(10)
return B.E(B.q(w,B.w(B.a([B.c(d,w,w,w,w,w,w,A.adK,w,w,w),B.c(e,w,w,w,w,w,w,D.fSa,w,w,w)],x.p),A.l,w,A.e,A.i,0,A.p),A.f,w,w,new B.p(v,w,w,u,w,w,A.m),w,w,w,w,A.vk,w,w,w),1)},
$S:109}
C.bNB.prototype={
$0(){var w=this.a
return w.l(new C.bNA(w))},
$S:0}
C.bNA.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.bNC.prototype={
$0(){var w=this.a
w.a.c.U(0,this.b)
w.e=w.d=null
G.dI(260,"",70,0,0.35,"noise")
w.ahD()},
$S:0}
C.bND.prototype={
$0(){var w=this.a
return w.l(new C.bNz(w))},
$S:0}
C.bNz.prototype={
$0(){return this.a.e=null},
$S:0}
C.bNH.prototype={
$0(){this.a.l(new C.bNy(this.b,this.c))
G.dI(900,"",40,0,0.3,"noise")},
$S:0}
C.bNy.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.bNI.prototype={
$0(){return this.a.b6V(this.b)},
$S:0}
C.bNJ.prototype={
$0(){return this.a.a2E(this.b)},
$S:0}
C.bNK.prototype={
$0(){return this.a.a4m(this.b)},
$S:0}
C.bNL.prototype={
$0(){var w=this.a
w.l(new C.bNx(this.b,this.c))
w.a.toString},
$S:0}
C.bNx.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bNM.prototype={
$0(){var w=this.a
w.l(new C.bNw(this.b,this.c))
w.a.toString},
$S:0}
C.bNw.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.as=v===1.5?0:1},
$S:0}
C.bNN.prototype={
$0(){var w=this.a
w.l(new C.bNv(this.b,this.c))
w.a.toString},
$S:0}
C.bNv.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.bNO.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bNE.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bNF.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bNG.prototype={
$1(d){return this.a.f=d},
$S:6}
C.fG7.prototype={
$1(d){return d.aLE("bulb")},
$S:z+2}
C.fG8.prototype={
$1(d){return d.qD(0,"switch")&&d.aLE("bulb")},
$S:z+2}
C.fG9.prototype={
$1(d){return A.d.aR(d.a,new C.fFV())},
$S:z+2}
C.fFV.prototype={
$1(d){return d.b==="motor"&&d.fx>0.3},
$S:z+0}
C.fGa.prototype={
$1(d){return d.qD(0,"resistor")&&A.d.aR(d.a,new C.fFU())},
$S:z+2}
C.fFU.prototype={
$1(d){return d.b==="led"&&d.fx>0.3&&!d.x},
$S:z+0}
C.fGb.prototype={
$1(d){return!d.qD(0,"battery")&&d.aLE("bulb")},
$S:z+2}
C.fFZ.prototype={
$1(d){return A.d.aR(d.a,new C.fFT())},
$S:z+2}
C.fFT.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fG_.prototype={
$1(d){return A.d.aR(d.a,new C.fFS())},
$S:z+2}
C.fFS.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fG0.prototype={
$1(d){return A.d.aR(d.a,new C.fFR())},
$S:z+2}
C.fFR.prototype={
$1(d){return d.b==="battery"&&d.e===1.5&&d.as>0.95},
$S:z+0}
C.fG1.prototype={
$1(d){var w=d.a
return A.d.aR(w,new C.fFP())&&A.d.aR(w,new C.fFQ())&&d.qD(0,"buck")},
$S:z+2}
C.fFP.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fFQ.prototype={
$1(d){return d.b==="phone"&&d.fx>0},
$S:z+0}
C.fG2.prototype={
$1(d){var w=d.a
return A.d.aR(w,new C.fFN())&&A.d.aR(w,new C.fFO())},
$S:z+2}
C.fFN.prototype={
$1(d){return d.b==="diode"&&d.fx>0},
$S:z+0}
C.fFO.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fG3.prototype={
$1(d){return A.d.aR(d.a,new C.fFM())},
$S:z+2}
C.fFM.prototype={
$1(d){return d.b==="heater"&&d.fx>0.5},
$S:z+0}
C.e9b.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
w.a7(0)
w.u(0,v.b)},
$S:0}
C.e9k.prototype={
$1(d){var w=this.a.d
return w.aM2(d)&&w.rX(d)},
$S:z+0}
C.e9l.prototype={
$1(d){return d.x},
$S:z+0}
C.e9m.prototype={
$0(){var w=this,v=w.a
v.x=w.b
v.y=w.c
v.z=w.d},
$S:0}
C.e9n.prototype={
$0(){},
$S:0}
C.e9a.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=B.o(22),o=x.p,n=B.a([D.hl7,A.at,D.h4R,A.T],o)
for(w=this.a,v=0;v<19;++v){u=D.TZ[v]
t=A.c.j(0.06)
s=new B.aO(14,14)
r=new B.ax(A.bz,1,A.r,-1)
n.push(B.aA(q,B.q(q,B.w(B.a([B.c(u.a,q,q,q,q,q,q,A.j_,q,q,q),A.bs,B.c(u.b,q,3,A.a2,q,q,q,D.fWa,q,q,q)],o),A.B,q,A.e,A.i,0,A.p),A.f,q,q,new B.p(t,q,new B.bE(r,r,r,r),new B.bc(s,s,s,s),q,q,A.m),q,q,q,A.cA,A.bg,q,q,q),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.e99(w,d,u),q,q,q,q,q,q,!1,A.a4))}return B.eG(q,F.nj,new B.C(A.bR,new B.a4(340,q,B.ck(n,q,q,q,q,q,A.ah,!0),q),q),q,q,q,q,q,A.db,q,new B.ba(p,A.a1),q)},
$S:45}
C.e99.prototype={
$0(){B.a6(this.b,!1).N(null)
var w=this.a
w.l(new C.e98(w,this.c))
G.dI(800,"",120,-0.5,0.3,"square")},
$S:0}
C.e98.prototype={
$0(){var w=this.a.d
this.b.C(w)
w.bpb()},
$S:0}
C.e96.prototype={
$1(d){return new C.XS(this.a.d,null)},
$S:z+44}
C.e97.prototype={
$0(){},
$S:0}
C.e9j.prototype={
$1(d){return new B.ec(new C.e9i(this.a),null)},
$S:20}
C.e9i.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.f,j=$.akX(),i=k<11?j[k]:m,h=i==null,g=!h&&l.r.q(0,k),f=g?A.bf:A.aH
k=B.aH(d,m,x.w).w
w=l.r
v=x.p
u=B.a([B.A(B.a([D.hic,A.aW,B.c(""+w.a+" of 11 done",m,m,m,m,m,m,B.l(m,m,f,m,m,m,m,m,m,m,m,12.5,m,m,A.C,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],v),A.l,m,A.e,A.i,0,m,m),A.N,B.bv(B.o(4),B.jM(A.bz,m,m,5,m,w.a/11,new B.lh(f,x.c)),A.ap),A.af],v)
if(h)u.push(D.h8d)
else{h=f.j(0.1)
t=B.o(14)
s=B.K(f.j(0.5),A.r,1)
r=g?"\u2705":"\ud83c\udfaf"
r=B.c(r+" Now: "+i.a,m,m,m,m,m,m,Am.M7,m,m,m)
q=B.c(g?"Well done! You did it.":i.b,m,m,m,m,m,m,A0.G1,m,m,m)
p=g?"Next challenge \u25b6":"Skip this one"
u.push(B.q(m,B.w(B.a([r,A.at,q,new B.bK(A.a9,m,m,B.bG(!1,B.c(p,m,m,m,m,m,m,B.l(m,m,f,m,m,m,m,m,m,m,m,m,m,m,A.C,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,!0,m,m,m,new C.e9g(l,e),m,m),m)],v),A.B,m,A.e,A.i,0,A.p),A.f,m,m,new B.p(h,m,s,t,m,m,A.m),m,m,m,m,A.bg,m,m,m))}u.push(A.T)
for(o=0;o<11;++o){h=o===l.f?A.c.j(0.09):A.c.j(0.04)
t=new B.aO(12,12)
n=new B.ax(o===l.f?f.j(0.6):A.dA,1,A.r,-1)
if(w.q(0,o))s="\u2705"
else s=o===l.f?"\ud83c\udfaf":"\u2b1c"
s=B.c(s,m,m,m,m,m,m,A.adV,m,m,m)
r=j[o]
q=w.q(0,o)?A.aE:A.c
u.push(B.aA(m,B.q(m,new B.c_(A.aJ,A.e,A.i,A.l,m,A.p,m,0,B.a([s,A.ar,new B.bu(1,A.b9,B.c(r.a,m,m,m,m,m,m,new B.H(!0,q,m,m,m,m,13,A.C,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],v),m),A.f,m,m,new B.p(h,m,new B.bE(n,n,n,n),new B.bc(t,t,t,t),m,m,A.m),m,m,m,A.ey,A.oa,m,m,m),A.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.e9h(l,o,e),m,m,m,m,m,m,!1,A.a4))}return B.bl(!0,new B.cO(new B.aZ(0,1/0,0,k.a.b*0.75),B.ck(u,m,m,A.xh,m,m,A.ah,!0),m),!0,!1,A.ag,!0,!0)},
$S:86}
C.e9g.prototype={
$0(){var w=this.a
w.l(new C.e9e(w))
this.b.$1(new C.e9f())
w.GD()},
$S:0}
C.e9e.prototype={
$0(){var w=this.a
$.akX()
return w.f=Math.min(11,w.f+1)},
$S:0}
C.e9f.prototype={
$0(){},
$S:0}
C.e9h.prototype={
$0(){var w=this.a
w.l(new C.e9c(w,this.b))
this.c.$1(new C.e9d())
w.GD()},
$S:0}
C.e9c.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e9d.prototype={
$0(){},
$S:0}
C.e9p.prototype={
$0(){return B.a6(this.a,!1).hR()},
$S:0}
C.e9q.prototype={
$0(){var w=0,v=B.j(x.H),u,t=this
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.iC("construction",""),$async$$0)
case 3:if(t.a.c==null){w=1
break}w=4
return B.b(B.a6(t.b,!1).c7(B.e2(new C.e9o(),!1,null,x.H)),$async$$0)
case 4:case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:1}
C.e9o.prototype={
$1(d){B.iZ("construction")
return At.ida()},
$S:z+45}
C.e9r.prototype={
$0(){return E.hZj(this.a,"ELECTRONICS LAB",this.b,A.aH)},
$S:0}
C.e9s.prototype={
$0(){var w=this.a
return w.l(w.d.gd7m())},
$S:0}
C.e9t.prototype={
$0(){var w=this.a,v=w.d
w.l(v.gtQ(v))
w.GD()},
$S:0}
C.cQQ.prototype={
$2(d,e){var w=null,v=this.a.gaBN().x
v===$&&B.d()
return B.b5(w,w,w,new C.bev(v,w),A.az)},
$S:52}
C.cQP.prototype={
$3(d,e,f){var w=new B.aK($.U().r,A.ak,null,null,B.a([],x.v)),v=d.a,u=d.b,t=u-e
w.E(new B.b0(v,t))
w.E(new B.co(v,u,v+e,u))
w.E(new B.co(v,u,v,u+e))
w.E(new B.co(v,u,v-e,u))
w.E(new B.co(v,u,v,t))
w.E(new B.bA())
t=B.M()
t.r=A.c.j(f).gp(0)
this.a.ae(w,t)},
$S:462}
C.hh_.prototype={
$3(d,e,f){return new C.X6(this.a,this.b,null)},
$C:"$3",
$R:3,
$S:z+46}
C.hh0.prototype={
$4(d,e,f,g){var w=x.a
return new B.df(e,!1,B.iA(A.z,g,null,new B.bi(B.cN(A.cn,e,null),new B.bq(0.85,1,w),w.k("bi<bT.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
C.e57.prototype={
$0(){var w=this.a
w.e=this.b
w.y=0
w.z=w.gCB()},
$S:0}
C.e58.prototype={
$0(){var w,v=this.a
v.e=0
w=this.c
v.y=A.n.F(A.n.F(this.b,w)+w,w)
v.z=v.gCB()},
$S:0}
C.e5i.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.x=new B.m(v.a/u.a,v.b/u.b)
w.w=w.gCB()},
$S:0}
C.e56.prototype={
$1(d){return new K.JC(F.TJ[this.b],new C.e55(this.a,d),null)},
$S:z+47}
C.e55.prototype={
$0(){this.a.a=!0
B.a6(this.b,!1).e3()},
$S:0}
C.e5j.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1},
$S:0}
C.e5k.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.e5_.prototype={
$2(d,e){var w=null,v=this.a,u=v.f?v.gb4A():w
return B.aA(A.c0,B.b5(w,w,w,v.crj(this.b),A.hl),A.y,!1,D.hRD,u,w,w,w,new C.e4Y(v),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.e4Z(v,e),w,w,w,!1,A.a4)},
$S:35}
C.e4Z.prototype={
$1(d){var w=this.b
return this.a.cKE(d.b,new B.aw(B.aR(1/0,w.a,w.b),B.aR(1/0,w.c,w.d)))},
$S:55}
C.e4Y.prototype={
$1(d){var w,v=d.d
if(v==null)v=0
if(Math.abs(v)>120&&this.a.Pn()!=null){w=v<0?1:-1
this.a.aFR(w)}},
$S:37}
C.e5g.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.o(14),t=B.K(h?g:A.aS,A.r,1)
return B.aA(w,B.q(w,B.w(B.a([B.V(d,g,w,w,w,20),A.rY,B.c(e,w,w,w,w,w,w,B.l(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,w,w,A.jl,A.k_,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a4)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:679}
C.e5c.prototype={
$0(){return this.a.aFR(-1)},
$S:0}
C.e5d.prototype={
$0(){return this.a.aFR(1)},
$S:0}
C.e5e.prototype={
$0(){return this.a.L4(null)},
$S:0}
C.e5f.prototype={
$0(){return this.a.L4(0)},
$S:0}
C.e5l.prototype={
$0(){return B.a6(this.a,!1).hR()},
$S:0}
C.e5b.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=B.o(t.b-5),q=t.a,p=q.e,o=t.c,n=p==null?q.c6q(o):q.bJ9(o,p),m=x.p
p=B.a([B.p1(new B.mp(n,new B.b9(p,x.aC)),A.q2,B.ql(),A.b0,A.b0,new C.e59())],m)
n=t.d
if(n){w=A.h.F(q.gCB(),12)<4
v=w?150:96
u=B.o(16)
m=B.a([A.ar],m)
if(w)m.push(D.bPw)
else m.push(A.aW)
m.push(B.q(s,s,A.f,s,s,new B.p(w?A.bf:A.ay,s,s,s,s,s,A.a6),s,9,s,s,s,s,s,9))
m.push(A.ar)
p.push(B.ao(s,B.at(B.cY(s,B.A(m,A.l,s,A.e,A.i,0,s,s),s,s,A.ej,new B.p(A.v,s,s,u,s,s,A.m),A.nm,s,28,s,s,s,s,s,v),s,s,s),s,s,0,0,10,s))}o=o.b
if(o===D.By)p.push(B.ao(s,B.at(B.q(s,s,A.f,s,s,A.Nr,s,11,s,s,s,s,s,11),s,s,s),s,s,0,0,10,s))
if(o===D.Bz)p.push(B.ao(s,B.q(s,s,A.f,s,s,A.Nr,s,9,s,s,s,s,s,9),s,s,s,22,10,s))
if(q.e!=null||n)p.push(B.ao(6,B.aA(s,B.at(B.q(s,s,A.f,s,s,new B.p(A.c.j(0.75),s,s,B.o(3),s,s,A.m),s,5,s,s,s,s,s,120),s,s,s),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.e5a(q),s,s,s,s,s,s,!1,A.a4),s,s,0,0,s,s))
return B.bv(r,new B.am(A.a0,s,A.b7,A.t,p,s),A.ap)},
$S:432}
C.e59.prototype={
$2(d,e){var w=x.a
return new B.df(e,!1,B.iA(A.z,d,null,new B.bi(e,new B.bq(0.92,1,w),w.k("bi<bT.T>"))),null)},
$S:395}
C.e5a.prototype={
$0(){return this.a.L4(null)},
$S:0}
C.e5h.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,230),q=this.a
q=B.a([B.c(A.a.b0(A.n.v(B.d_(q)),2,"0")+":"+A.a.b0(A.n.v(B.fA(q)),2,"0"),s,s,s,s,s,s,A.uI,s,s,s),A.aW],x.p)
for(w=0;w<4;++w){v=new B.aO(1,1)
q.push(B.q(s,s,A.f,s,s,new B.p(A.c,s,s,new B.bc(v,v,v,v),s,s,A.m),s,4+w*2,s,D.bO1,s,s,s,3))}q.push(A.da)
q.push(D.hc9)
q.push(A.b5)
v=B.K(A.ab,A.r,1)
u=B.o(4)
t=this.b
q.push(B.q(s,new B.bK(A.a5,s,s,B.Co(A.z,B.q(s,s,A.f,s,s,new B.p(A.bf,s,s,B.o(2),s,s,A.m),s,s,s,A7.Ig,s,s,s,s),s,t/100),s),A.f,s,s,new B.p(s,s,v,u,s,s,A.m),s,12,s,s,s,s,s,26))
q.push(A.py)
q.push(B.c(""+t+"%",s,s,s,s,s,s,D.h2A,s,s,s))
return new B.da(A.dn,A.a5,A.f,new B.a4(r,s,B.A(q,A.l,s,A.e,A.i,0,s,s),s),s)},
$S:280}
C.e54.prototype={
$0(){return this.a.L4(A.d.c6(F.iA,this.b))},
$S:0}
C.e52.prototype={
$0(){return this.a.L4(0)},
$S:0}
C.e53.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,216),q=B.a([],x.p)
for(w=B.cD(F.iA,0,B.dw(4,"count",x.S),x.gD),v=w.$ti,w=new B.bP(w,w.gI(0),v.k("bP<aj.E>")),u=this.a,v=v.k("aj.E");w.A();){t=w.d
q.push(u.azC(t==null?v.a(t):t,50,!1))}return new B.da(A.dn,A.z,A.f,new B.a4(r,s,B.A(q,A.l,s,A.rL,A.i,0,s,s),s),s)},
$S:280}
C.e4X.prototype={
$0(){return this.a.L4(null)},
$S:0}
C.e51.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.v.j(0.55),l=this.a,k=l.f,j=k?112:10
if(k){k=l.c
k.toString
k=B.aH(k,A.c1,x.w).w.a.a>700}else k=!1
k=k?250:10
w=x.p
k=B.q(n,B.A(B.a([D.hr9,A.ar,B.E(B.c(this.b?"Navigation   Media   Climate":"File   Edit   View   Window   Help",n,1,A.f6,n,n,n,A.Mm,n,n,n),1),B.c(A.a.b0(A.n.v(B.d_(new B.W(Date.now(),0,!1))),2,"0")+":"+A.a.b0(A.n.v(B.fA(new B.W(Date.now(),0,!1))),2,"0"),n,n,n,n,n,n,A.qG,n,n,n)],w),A.l,n,A.e,A.i,0,n,n),A.f,m,n,n,n,24,n,n,new B.Q(j,0,k,0),n,n,n)
j=B.a([B.b5(n,n,n,new C.bBx(l.gCB(),this.c.d,n),A.az)],w)
if(l.e!=null){if(l.f){m=l.c
m.toString
m=B.aH(m,A.dM,x.w).w.r.b+52}else m=12
v=B.o(10)
u=B.K(A.aS,A.r,1)
t=B.o(10)
s=B.aA(n,B.q(n,n,A.f,n,n,A.aho,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.e50(l),n,n,n,n,n,n,!1,A.a4)
r=B.q(n,n,A.f,n,n,A.ZJ,n,12,n,n,n,n,n,12)
q=B.aA(n,B.q(n,n,A.f,n,n,D.bcs,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,l.gbeB(),n,n,n,n,n,n,!1,A.a4)
p=l.e
p.toString
p=B.a([s,A.dU,r,A.dU,q,A.ar,B.E(B.c(F.iA[p].a,n,1,A.a2,n,n,n,A.Xx,n,n,n),1)],w)
if(l.Pn()!=null)s=!l.f||!l.r
else s=!1
if(s)p.push(l.b1s(19))
s=B.q(n,B.A(p,A.l,n,A.e,A.i,0,n,n),A.f,A.cu,n,n,n,26,n,n,A.fF,n,n,n)
r=l.e
r.toString
j.push(B.bS(0,new B.C(new B.Q(26,m,26,58),B.q(n,B.bv(t,B.w(B.a([s,B.E(l.aSH(r),1)],w),A.l,n,A.e,A.i,0,A.p),A.ap),A.f,n,n,new B.p(A.v,n,u,v,D.dHZ,n,A.m),n,n,n,n,n,n,n,n),n),0,0,0))}m=A.c.j(0.16)
v=B.o(18)
u=B.K(A.aS,A.r,1)
t=B.a([],w)
for(o=0;o<8;++o)t.push(new B.C(A.jl,l.azC(F.iA[o],34,!1),n))
j.push(B.ao(8,B.at(B.q(n,B.A(t,A.l,n,A.e,A.P,0,n,n),A.f,n,n,new B.p(m,n,u,v,n,n,A.m),n,n,n,n,A.lG,n,n,n),n,n,n),n,n,0,0,n,n))
return B.q(n,B.w(B.a([k,B.E(new B.am(A.a0,n,A.b7,A.t,j,n),1)],w),A.l,n,A.e,A.i,0,A.p),A.f,A4.a0T,n,n,n,n,n,n,n,n,n,n)},
$S:83}
C.e50.prototype={
$0(){return this.a.L4(null)},
$S:0}
C.fGC.prototype={
$0(){return D.eBC},
$S:z+48}
C.fGD.prototype={
$0(){return D.e8r},
$S:z+49}
C.fGE.prototype={
$0(){return D.e0N},
$S:z+50}
C.fGF.prototype={
$0(){return D.e7P},
$S:z+51}
C.fGG.prototype={
$0(){return D.edj},
$S:z+52}
C.fGH.prototype={
$0(){return D.exo},
$S:z+53}
C.fGI.prototype={
$0(){return D.ezy},
$S:z+54}
C.fGJ.prototype={
$0(){return D.ecm},
$S:z+36}
C.crO.prototype={
$0(){return B.a6(this.a,!1).hR()},
$S:0}
C.crP.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=(e.b-14)/2,i=x.p,h=B.a([],i)
for(w=$.i2c(),v=j*0.95,u=x.O,t=x.V,s=0;s<8;++s){r=w[s]
q=new B.aO(26,26)
p=r.e
o=B.a([r.d,p],u)
p=B.a([new B.ac(0,A.G,p.j(0.4),A.dw,16)],t)
n=B.c(r.c,k,k,k,k,k,k,A.M5,k,k,k)
m=B.c(r.a,k,k,k,k,k,k,D.h0h,k,k,k)
l=A.c.j(0.85)
h.push(B.aA(k,B.q(k,new B.am(A.a0,k,A.ac,A.t,B.a([new B.cS(k,-6,-6,k,k,k,n,k),new B.bK(A.lu,k,k,B.w(B.a([m,A.cR,B.c(r.b,k,k,k,k,k,k,new B.H(!0,l,k,k,k,k,12,A.a7,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],i),A.B,k,A.e,A.P,0,A.p),k)],i),k),A.f,k,k,new B.p(k,k,k,new B.bc(q,q,q,q),p,new B.a7(A.ax,A.aD,A.w,o,k,k),A.m),k,v,k,k,A.bD,k,k,j),A.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.crN(d,r),k,k,k,k,k,k,!1,A.a4))}return B.bV(A.bE,h,A.bp,k,14,14)},
$S:182}
C.crN.prototype={
$0(){return B.a6(this.a,!1).c7(B.e2(new C.crM(this.b),!1,null,x.H))},
$S:0}
C.crM.prototype={
$1(d){return this.a.f.$0()},
$S:44}
C.f69.prototype={
$0(){var w=this.a
return w.w=w.d[w.bb2(w.f)]},
$S:0}
C.f65.prototype={
$0(){var w=this.a
w.w=""
w.r=9+A.cX.ah()*7},
$S:0}
C.f64.prototype={
$0(){var w=this.a
w.d.push(this.b)
w.e.bM(0,A.ck)
w.w=""},
$S:0}
C.f67.prototype={
$0(){var w=this.a
return w.l(new C.f66(w,this.b))},
$S:0}
C.f66.prototype={
$0(){var w=this.a.d
if(w.length>2)A.d.cO(w,this.b)},
$S:0}
C.f68.prototype={
$1(d){return this.a.b5d(0)},
$S:2}
C.ecU.prototype={
$0(){return C.Kq("bell",B.a([0,5,9,12],x.t),1500,0.6)},
$S:0}
C.ecV.prototype={
$0(){},
$S:0}
C.ecP.prototype={
$0(){var w=this.a,v=this.b
w.d=v
w.e=v*60
w.f=!1},
$S:0}
C.ecR.prototype={
$0(){return this.a.b5f(this.b)},
$S:0}
C.ecS.prototype={
$0(){var w=this.a
return w.l(new C.ecQ(w))},
$S:0}
C.ecQ.prototype={
$0(){var w=this.a
if(w.e<=0)w.e=w.d*60
w.f=!w.f},
$S:0}
C.ecT.prototype={
$0(){var w=this.a
return w.b5f(w.d)},
$S:0}
C.dXr.prototype={
$2(d,e){return d+e},
$S:78}
C.dXs.prototype={
$0(){},
$S:0}
C.dXm.prototype={
$2(d,e){return d+e},
$S:78}
C.dXp.prototype={
$0(){var w=this.a
return w.l(new C.dXo(w,this.b))},
$S:0}
C.dXo.prototype={
$0(){var w=this.a
w.d=this.b
w.f=0
w.r=-1},
$S:0}
C.dXq.prototype={
$0(){var w=this.a
return w.l(new C.dXn(w))},
$S:0}
C.dXn.prototype={
$0(){var w=this.a
w.e=!w.e
w.f=0
w.r=-1
w.w=0},
$S:0}
C.e8G.prototype={
$0(){return E.v3(this.b,this.a.d,"drawing")},
$S:0}
C.e8H.prototype={
$1(d){var w=this.a
return w.l(new C.e8F(w,d))},
$S:51}
C.e8F.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aMG(u,v,t))},
$S:0}
C.e8I.prototype={
$1(d){var w=this.a
return w.l(new C.e8E(w,d))},
$S:19}
C.e8E.prototype={
$0(){return A.d.gal(this.a.e).c.push(this.b.b)},
$S:0}
C.e8J.prototype={
$1(d){var w=this.a
return w.l(new C.e8D(w,d))},
$S:24}
C.e8D.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aMG(u,v,t))},
$S:0}
C.e8K.prototype={
$0(){var w=this.a
return w.l(new C.e8C(w,this.b))},
$S:0}
C.e8C.prototype={
$0(){var w=this.a
w.f=this.b
w.w=!1},
$S:0}
C.e8L.prototype={
$1(d){var w=this.a
return w.l(new C.e8B(w,d))},
$S:6}
C.e8B.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.e8M.prototype={
$0(){var w=this.a
return w.l(new C.e8A(w))},
$S:0}
C.e8A.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.e8N.prototype={
$0(){var w=this.a
return w.l(new C.e8z(w))},
$S:0}
C.e8z.prototype={
$0(){var w=this.a.e
if(w.length!==0)w.pop()},
$S:0}
C.e8O.prototype={
$0(){var w=this.a
return w.l(A.d.gtQ(w.e))},
$S:0}
C.e8P.prototype={
$0(){var w=this.a
return w.l(new C.e8y(w))},
$S:0}
C.e8y.prototype={
$0(){var w=this.a
w.x=D.aDY[A.n.F(A.d.c6(D.aDY,w.x)+1,4)]},
$S:0}
C.eAT.prototype={
$0(){return this.a.f.K(0,this.b)},
$S:0}
C.eAU.prototype={
$0(){var w,v,u=this.a
if(u.c==null)return
w=x.t
C.Kq("bell",B.a([0,4,7],w),500,0.45)
u.l(new C.eAS(u,this.b,this.c))
v=u.r.a
u=u.e
u===$&&B.d()
if(v===u.length)C.Kq("bell",B.a([0,4,7,12,16],w),1500,0.6)},
$S:12}
C.eAS.prototype={
$0(){var w=this.a
w.r.u(0,B.a([this.b,this.c],x.t))
w.f.a7(0)},
$S:0}
C.eAV.prototype={
$0(){var w=this.a
if(w.c==null)return
w.l(new C.eAR(w))},
$S:12}
C.eAR.prototype={
$0(){var w=this.a
w.f.a7(0)
w.x=!1},
$S:0}
C.eAZ.prototype={
$2(d,e){var w=null,v=this.a,u=v.f.q(0,e)||v.r.q(0,e)?1:0
return B.aA(w,B.l7(new C.eAX(v,e),w,A.b0,A.q2,w,w,new B.bq(0,u,x.a),x.i),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.eAY(v,e),w,w,w,w,w,w,!1,A.a4)},
$S:85}
C.eAY.prototype={
$0(){return this.a.ciQ(this.b)},
$S:0}
C.eAX.prototype={
$3(d,e,f){var w,v,u,t,s,r,q=this,p=null,o=e>0.5,n=B.dB(),m=n.a
m.$flags&2&&B.ak(m)
m[11]=0.001
n.fR(3.141592653589793*e)
m=B.o(16)
w=o?p:D.cgk
if(o)v=q.a.r.q(0,q.b)?A.bf.j(0.25):A.c.j(0.12)
else v=p
u=q.a
t=q.b
s=B.K(u.r.q(0,t)?A.bf:A.aS,A.r,1)
if(o){r=B.dB()
r.fR(3.141592653589793)
u=u.e
u===$&&B.d()
r=B.fK(A.z,B.c(u[t],p,p,p,p,p,p,H.adZ,p,p,p),p,r,!0)
u=r}else u=D.hjK
return B.fK(A.z,B.q(A.z,u,A.f,p,p,new B.p(v,p,s,m,p,w,A.m),p,p,p,p,p,p,p,p),p,n,!0)},
$S:110}
C.eB_.prototype={
$0(){var w=this.a
return w.l(new C.eAW(w,this.b))},
$S:0}
C.eAW.prototype={
$0(){var w=this.a
w.d=this.b.a
w.awX()},
$S:0}
C.eB0.prototype={
$0(){var w=this.a
return w.l(w.gbSb())},
$S:0}
C.eO0.prototype={
$0(){var w=this.a
w.r=!0
w.y="Watch\u2026"},
$S:0}
C.eO1.prototype={
$0(){var w=this.a
w.r=!1
w.y="Your turn!"},
$S:0}
C.eNZ.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.eO_.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.eNY(w))},
$S:12}
C.eNY.prototype={
$0(){return this.a.f=-1},
$S:0}
C.eO2.prototype={
$0(){var w,v,u=this.a
u.w=!1
w=u.x
v=u.d.length-1
u.x=Math.max(w,v)
u.y="Oops! You got "+v+". Press Start to try again."},
$S:0}
C.eO3.prototype={
$0(){var w=this.a
return w.y="Great! "+w.d.length+" in a row"},
$S:0}
C.eO4.prototype={
$0(){var w=this.a
if(w.c!=null&&w.w)w.b5e()},
$S:12}
C.eO5.prototype={
$0(){return this.a.ciW(this.b)},
$S:0}
C.f1v.prototype={
$1(d){return B.v(d.h(0,1))+","},
$S:59}
C.f1E.prototype={
$3$big(d,e,f){var w=null,v=B.E(B.c(d,w,1,A.a2,w,w,w,B.l(w,w,A.aR,w,w,w,w,w,w,w,w,f?16:14,w,w,A.O,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
return new B.C(A.k_,B.A(B.a([v,A.aa,new B.cZ(1,A.c6,new B.da(A.dn,A.z,A.f,B.c(e,w,w,w,w,w,w,B.l(w,w,A.c,w,w,w,w,w,w,w,w,f?30:18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w),w)],x.p),A.l,w,A.e,A.i,0,w,w),w)},
$2(d,e){return this.$3$big(d,e,!1)},
$S:1993}
C.f1A.prototype={
$1(d){return this.a.l(new C.f1z())},
$S:2}
C.f1z.prototype={
$0(){},
$S:0}
C.f1B.prototype={
$0(){var w=this.a
return w.l(new C.f1y(w,this.b))},
$S:0}
C.f1y.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.f1C.prototype={
$1(d){var w=this.a
return w.l(new C.f1x(w,d))},
$S:6}
C.f1x.prototype={
$0(){return this.a.f=A.h.S(this.b)},
$S:0}
C.f1D.prototype={
$0(){var w=this.a
return w.l(new C.f1w(w))},
$S:0}
C.f1w.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.ezy.prototype={
$0(){},
$S:0}
C.ezz.prototype={
$0(){},
$S:0}
C.ezr.prototype={
$0(){var w=this.a
return w.l(new C.ezq(w))},
$S:0}
C.ezq.prototype={
$0(){var w=this.a,v=w.f.length,u=w.e
if(v!==u)w.f=B.c4(u,1,!1,x.S)
w.r=0.9
E.YH("hat",0,0.6)},
$S:0}
C.ezs.prototype={
$0(){var w=this.a
return w.l(new C.ezp(w))},
$S:0}
C.ezp.prototype={
$0(){this.a.y=1.1
E.mT("bell",36,200,0.4)},
$S:0}
C.ezt.prototype={
$0(){var w=this.a
return w.l(new C.ezo(w))},
$S:0}
C.ezo.prototype={
$0(){var w=this.a,v=w.z,u=w.Q,t=Math.min(v,u)
u=t+w.at.aw(Math.max(v,u)-t+1)
w.as=u
E.mT("bell",12+A.n.F(u,12),500,0.5)},
$S:0}
C.ezu.prototype={
$0(){var w=this.a
return w.l(new C.ezn(w,this.b))},
$S:0}
C.ezn.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.ezv.prototype={
$1(d){var w=this.a
return w.l(new C.ezm(w,d))},
$S:6}
C.ezm.prototype={
$0(){var w,v,u,t=this.a,s=t.e=A.h.S(this.b),r=J.e6(s,x.S)
for(w=t.f,v=w.length,u=0;u<s;++u)r[u]=v>u?w[u]:1
t.f=r},
$S:0}
C.ezw.prototype={
$1(d){var w=this.a
return w.l(new C.ezl(w,d))},
$S:6}
C.ezl.prototype={
$0(){return this.a.z=A.h.S(this.b)},
$S:0}
C.ezx.prototype={
$1(d){var w=this.a
return w.l(new C.ezk(w,d))},
$S:6}
C.ezk.prototype={
$0(){return this.a.Q=A.h.S(this.b)},
$S:0}
C.crK.prototype={
$0(){var w=this
return E.mT(w.a,w.b,w.c,w.d)},
$S:1};(function aliases(){var w=C.aQM.prototype
w.bE2=w.t
w=C.aPQ.prototype
w.bD4=w.t
w=C.aPR.prototype
w.bD5=w.t
w=C.aPV.prototype
w.bD9=w.t
w=C.aRC.prototype
w.bF_=w.t
w=C.aQK.prototype
w.bE0=w.t
w=C.aBH.prototype
w.bA2=w.t
w=C.aBI.prototype
w.bA3=w.t
w=C.aOh.prototype
w.bBs=w.t
w=C.aQ5.prototype
w.bDk=w.t
w=C.aPS.prototype
w.bD6=w.t
w=C.aQc.prototype
w.bDs=w.t
w=C.aQD.prototype
w.bDU=w.t
w=C.aR5.prototype
w.bEm=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._static_0,u=a._instance_1u,t=a._instance_1i,s=a._instance_0i,r=a.installInstanceTearOff
w(C.aIC.prototype,"gaB8","cdT",1)
v(C,"iLA","cb9",3)
var q
u(q=C.aH2.prototype,"gcnm","cnn",22)
w(q,"gcet","b3E",1)
w(C.aH4.prototype,"gcgd","cge",1)
t(C.aHk.prototype,"gcgl","cgm",39)
w(q=C.aLO.prototype,"gcHA","cHB",1)
w(q,"gcgn","a1p",1)
w(q,"gcs4","cs5",1)
w(q,"gcgj","a1o",3)
w(q,"gcgk","aht",3)
w(q=C.aIB.prototype,"gbPf","acE",3)
w(q,"gcrl","b7q",1)
w(q,"gcvf","akf",3)
s(q,"gcgp","ahu",3)
s(q=C.a7a.prototype,"gtQ","a7",1)
u(q,"gd4V","ars",0)
u(q,"gd1b","NN",0)
w(q,"gd7m","bpb",1)
r(C.alU.prototype,"gcgM",0,5,null,["$5"],["lQ"],41,0,0)
w(q=C.aHy.prototype,"gcgN","cgO",1)
w(q,"gcy9","akB",3)
w(q,"gcnE","aiS",3)
w(q,"gcFx","alL",3)
w(q=C.aHo.prototype,"gc8U","afy",3)
w(q,"gbeB","cMc",1)
w(q,"gb4A","cgS",1)
w(q=C.aJ7.prototype,"gciR","ciS",1)
s(q,"gciP","b5d",1)
w(C.aIn.prototype,"gbSb","awX",1)
s(C.aIL.prototype,"gciT","ciU",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(B.aG,[C.an9,C.Hz,C.vU,C.aXa,C.a62,C.bfF,C.cba,C.z7,C.DC,C.o9,C.bgr,C.BB,C.bz_,C.qV,C.rF,C.DG,C.a0S,C.ahF,C.a3c,C.DR,C.aet,C.aeL,C.agJ,C.Hk,C.er,C.um,C.ad7,C.aef,C.a7a,C.nm,C.bgs,C.ha,C.mx,C.bAj,C.aMG])
u(B.hk,[C.fZe,C.fMT,C.fVc,C.fVd,C.fZb,C.fZc,C.esC,C.esV,C.eIq,C.eHY,C.eHZ,C.eI_,C.eI0,C.eI1,C.eI2,C.eI3,C.eI4,C.eHW,C.eHX,C.eHV,C.eIl,C.eIm,C.eIn,C.dWY,C.dX_,C.dX2,C.dXd,C.cbb,C.cbc,C.fFW,C.fFX,C.fFY,C.fG4,C.fG5,C.fG6,C.dZ0,C.dYI,C.dZ1,C.dYD,C.dYy,C.dYA,C.dYG,C.dYT,C.dYR,C.dYS,C.dYQ,C.dYN,C.dYP,C.fl_,C.fkz,C.fkA,C.fkH,C.fkO,C.fkX,C.fkw,C.dy0,C.dy1,C.dxY,C.dxZ,C.dy_,C.dy2,C.dy3,C.dy4,C.dy5,C.dy6,C.dy7,C.dy8,C.dy9,C.dya,C.eHm,C.eHn,C.eHo,C.eHp,C.eHk,C.eHl,C.eHR,C.eHt,C.eHv,C.eHf,C.eHN,C.eHL,C.eHM,C.eHK,C.eHJ,C.eHh,C.bU7,C.bUi,C.bUd,C.bUj,C.bUl,C.bU8,C.bU6,C.bUq,C.bUe,C.bUh,C.bUg,C.bUf,C.bOr,C.hbL,C.hbO,C.hbM,C.bO6,C.bO1,C.bO_,C.bOp,C.bOh,C.bOi,C.bOg,C.bOj,C.bNQ,C.bNS,C.bNO,C.bNE,C.bNF,C.bNG,C.fG7,C.fG8,C.fG9,C.fFV,C.fGa,C.fFU,C.fGb,C.fFZ,C.fFT,C.fG_,C.fFS,C.fG0,C.fFR,C.fG1,C.fFP,C.fFQ,C.fG2,C.fFN,C.fFO,C.fG3,C.fFM,C.e9k,C.e9l,C.e9a,C.e96,C.e9j,C.e9o,C.cQP,C.hh_,C.hh0,C.e56,C.e4Z,C.e4Y,C.e5g,C.crM,C.f68,C.e8H,C.e8I,C.e8J,C.e8L,C.eAX,C.f1v,C.f1E,C.f1A,C.f1C,C.ezv,C.ezw,C.ezx])
u(B.j3,[C.fZd,C.esH,C.esF,C.eI6,C.eIj,C.dYz,C.dYW,C.e41,C.fl2,C.fl3,C.fkG,C.fkT,C.fkU,C.fkP,C.fkV,C.fkv,C.eHi,C.eHj,C.eHQ,C.eHI,C.eHx,C.bUk,C.bUm,C.bUo,C.bU9,C.bUb,C.bOs,C.bOq,C.cyY,C.hbN,C.bNZ,C.bO0,C.bOn,C.bOm,C.bNP,C.e9i,C.cQQ,C.e5_,C.e5b,C.e59,C.e5h,C.e53,C.e51,C.crP,C.dXr,C.dXm,C.eAZ])
u(B.af,[C.XS,C.Yg,C.WE,C.WL,C.P5,C.aLN,C.Yf,C.alS,C.Xn,C.aBm,C.X6,C.YO,C.Xv,C.WF,C.Xm,C.Y9,C.Yl,C.YF,C.Y8])
u(B.ai,[C.bpY,C.aQM,C.aPQ,C.aPV,C.aHk,C.aRC,C.aQK,C.aBH,C.bDw,C.aOh,C.aQ5,C.aR5,C.aQc,C.aPS,C.bpo,C.aIn,C.aIL,C.bqG,C.aQD])
u(B.iR,[C.esA,C.esB,C.esN,C.esO,C.esJ,C.esI,C.esK,C.esG,C.esL,C.esE,C.esM,C.esD,C.esR,C.esQ,C.esS,C.esP,C.esT,C.esU,C.esW,C.eIp,C.eIr,C.eIs,C.eI8,C.eI7,C.eI5,C.eIe,C.eIf,C.eIb,C.eIg,C.eIa,C.eIh,C.eIi,C.eI9,C.eIk,C.eId,C.eIo,C.eIc,C.dXk,C.dXj,C.dWV,C.dWW,C.dWX,C.dXl,C.dWZ,C.dX0,C.dX1,C.dX3,C.dWS,C.dWT,C.dWU,C.dXa,C.dXb,C.dXc,C.dX9,C.dXe,C.dX8,C.dXf,C.dX7,C.dXg,C.dX6,C.dXh,C.dX5,C.dXi,C.dX4,C.dYF,C.dYE,C.dYJ,C.dYB,C.dYC,C.dYK,C.dYL,C.dYM,C.dYH,C.dYx,C.dYV,C.dYU,C.dYX,C.dYY,C.dYZ,C.dYO,C.dZ_,C.d0N,C.e4_,C.e3Z,C.e40,C.fGm,C.fGn,C.fGo,C.fGp,C.fGq,C.fGr,C.fGs,C.fGt,C.fGu,C.fl1,C.fl0,C.fkJ,C.fkI,C.fky,C.fkx,C.fkB,C.fkE,C.fkD,C.fkF,C.fkC,C.fkR,C.fkQ,C.fkS,C.fkK,C.fkW,C.fkN,C.fkY,C.fkM,C.fkZ,C.fkL,C.eHr,C.eHg,C.eHq,C.eHc,C.eHs,C.eHu,C.eHd,C.eHe,C.eHP,C.eHO,C.eHF,C.eHG,C.eHH,C.eHB,C.eHC,C.eHA,C.eHD,C.eHz,C.eHE,C.eHy,C.eHw,C.dxX,C.bUn,C.bUp,C.bUa,C.bUc,C.bO3,C.bO4,C.bO2,C.bO5,C.bO7,C.bNT,C.bNU,C.bNY,C.bNV,C.bNW,C.bNX,C.bOo,C.bNt,C.bOe,C.bOf,C.bOc,C.bOd,C.bO9,C.bOa,C.bOb,C.bOk,C.bO8,C.bOl,C.bNu,C.bNR,C.bNB,C.bNA,C.bNC,C.bND,C.bNz,C.bNH,C.bNy,C.bNI,C.bNJ,C.bNK,C.bNL,C.bNx,C.bNM,C.bNw,C.bNN,C.bNv,C.e9b,C.e9m,C.e9n,C.e99,C.e98,C.e97,C.e9g,C.e9e,C.e9f,C.e9h,C.e9c,C.e9d,C.e9p,C.e9q,C.e9r,C.e9s,C.e9t,C.e57,C.e58,C.e5i,C.e55,C.e5j,C.e5k,C.e5c,C.e5d,C.e5e,C.e5f,C.e5l,C.e5a,C.e54,C.e52,C.e4X,C.e50,C.fGC,C.fGD,C.fGE,C.fGF,C.fGG,C.fGH,C.fGI,C.fGJ,C.crO,C.crN,C.f69,C.f65,C.f64,C.f67,C.f66,C.ecU,C.ecV,C.ecP,C.ecR,C.ecS,C.ecQ,C.ecT,C.dXs,C.dXp,C.dXo,C.dXq,C.dXn,C.e8G,C.e8F,C.e8E,C.e8D,C.e8K,C.e8C,C.e8B,C.e8M,C.e8A,C.e8N,C.e8z,C.e8O,C.e8P,C.e8y,C.eAT,C.eAU,C.eAS,C.eAV,C.eAR,C.eAY,C.eB_,C.eAW,C.eB0,C.eO0,C.eO1,C.eNZ,C.eO_,C.eNY,C.eO2,C.eO3,C.eO4,C.eO5,C.f1z,C.f1B,C.f1y,C.f1x,C.f1D,C.f1w,C.ezy,C.ezz,C.ezr,C.ezq,C.ezs,C.ezp,C.ezt,C.ezo,C.ezu,C.ezn,C.ezm,C.ezl,C.ezk,C.crK])
t(C.bDL,C.aQM)
t(C.aIC,C.bDL)
u(B.mm,[C.bmO,C.bgJ,C.byl,C.bfl,C.bwX,C.bwl,C.bg1,C.bwn,C.bAt,C.bmM,C.alU,C.bev,C.bBx,C.ahy,C.bBK,C.bwm,C.brs])
t(C.aPR,C.aPQ)
t(C.aH2,C.aPR)
t(C.bDt,C.aPV)
t(C.aH4,C.bDt)
u(B.lp,[C.LY,C.a3_,C.KV])
u(B.av,[C.bxl,C.ahS,C.agF,C.S8,C.bxT,C.ab6,C.biS])
t(C.aLO,C.aRC)
t(C.bmL,B.p3)
t(C.aIB,C.aQK)
t(C.aBI,C.aBH)
t(C.alT,C.aBI)
t(C.aHy,C.bDw)
t(C.bew,C.aOh)
t(C.aHo,C.aQ5)
t(C.bDS,C.aR5)
t(C.aJ7,C.bDS)
t(C.bDy,C.aQc)
t(C.bpx,C.bDy)
t(C.bDs,C.aPS)
t(C.bp5,C.bDs)
t(C.bDI,C.aQD)
t(C.bq9,C.bDI)
w(C.aQM,B.cm)
w(C.bDL,E.o5)
w(C.aPQ,B.cm)
w(C.aPR,E.o5)
w(C.aPV,B.cm)
w(C.bDt,E.o5)
w(C.aRC,B.f_)
w(C.aQK,B.cm)
w(C.aBH,B.cm)
w(C.aBI,E.o5)
w(C.aOh,B.cm)
v(C.bDw,B.ez)
w(C.aQ5,B.cm)
w(C.aPS,B.cm)
w(C.bDs,E.o5)
w(C.aQc,B.cm)
w(C.bDy,E.o5)
w(C.aQD,B.cm)
w(C.bDI,E.o5)
w(C.aR5,B.cm)
w(C.bDS,E.o5)})()
B.jd(b.typeUniverse,JSON.parse('{"XS":{"af":[],"x":[]},"bpY":{"ai":["XS"]},"Yg":{"af":[],"x":[]},"aIC":{"ai":["Yg"]},"bmO":{"aC":[]},"WE":{"af":[],"x":[]},"aH2":{"ai":["WE"]},"WL":{"af":[],"x":[]},"aH4":{"ai":["WL"]},"bgJ":{"aC":[]},"ahS":{"av":[],"x":[]},"agF":{"av":[],"x":[]},"aLN":{"af":[],"x":[]},"P5":{"af":[],"x":[]},"aHk":{"ai":["P5"]},"bxl":{"av":[],"x":[]},"S8":{"av":[],"x":[]},"byl":{"aC":[]},"bxT":{"av":[],"x":[]},"bfl":{"aC":[]},"aLO":{"ai":["aLN"]},"bwX":{"aC":[]},"bwl":{"aC":[]},"bg1":{"aC":[]},"bwn":{"aC":[]},"bAt":{"aC":[]},"Yf":{"af":[],"x":[]},"bmL":{"aC":[]},"aIB":{"ai":["Yf"]},"bmM":{"aC":[]},"alU":{"aC":[]},"alS":{"af":[],"x":[]},"alT":{"ai":["alS"]},"Xn":{"af":[],"x":[]},"aBm":{"af":[],"x":[]},"aHy":{"ai":["Xn"],"ez":[]},"bew":{"ai":["aBm"]},"bev":{"aC":[]},"X6":{"af":[],"x":[]},"aHo":{"ai":["X6"]},"bBx":{"aC":[]},"ahy":{"aC":[]},"ab6":{"av":[],"x":[]},"YO":{"af":[],"x":[]},"Xv":{"af":[],"x":[]},"WF":{"af":[],"x":[]},"Xm":{"af":[],"x":[]},"Y9":{"af":[],"x":[]},"Yl":{"af":[],"x":[]},"YF":{"af":[],"x":[]},"Y8":{"af":[],"x":[]},"aJ7":{"ai":["YO"]},"bBK":{"aC":[]},"bpx":{"ai":["Xv"]},"bwm":{"aC":[]},"bp5":{"ai":["WF"]},"bpo":{"ai":["Xm"]},"brs":{"aC":[]},"aIn":{"ai":["Y9"]},"aIL":{"ai":["Yl"]},"bqG":{"ai":["YF"]},"bq9":{"ai":["Y8"]},"biS":{"av":[],"x":[]}}'))
var y={d:'Honest note: no machine can make energy from nothing. A "free energy" or never-stopping machine does not exist, because energy can only be changed from one kind to another. But you CAN make electricity without a battery by catching energy that is already around you: sunlight, wind, moving water, or your own muscles. That is what this design does.',f:"free energy|free electric|perpetual|forever|infinite|unlimited|over.?unity|never.?(stop|end|run out)|no fuel|magnet motor"}
var x=(function rtii(){var w=B.as
return{c:w("lh<u?>"),G:w("u"),J:w("bm<n,F>"),Q:w("de<n>"),Z:w("a_"),I:w("vr"),M:w("N<dp>"),l:w("N<a5Y>"),h:w("N<a62>"),V:w("N<ac>"),O:w("N<u>"),F:w("N<W>"),D:w("N<az<aG>>"),x:w("N<a_>"),E:w("N<ah<n>>"),b:w("N<ah<F>>"),U:w("N<ah<G?>>"),B:w("N<a9<n,aG>>"),g:w("N<m>"),bz:w("N<um>"),v:w("N<h7>"),eZ:w("N<+(n,n)>"),fT:w("N<+(F,x)>"),L:w("N<+(G,n)>"),u:w("N<+(G,G)>"),r:w("N<+(n,n,a_)>"),e:w("N<+(n,F,F,G)>"),o:w("N<+(n,G,n,G)>"),d:w("N<+(n,n,F,F,a9<n,F>)>"),_:w("N<vU>"),fQ:w("N<ad7>"),s:w("N<n>"),cF:w("N<au>"),X:w("N<La>"),p:w("N<x>"),bL:w("N<aef>"),fH:w("N<ln>"),a_:w("N<aet>"),cB:w("N<o9>"),ba:w("N<aeL>"),eW:w("N<DG>"),fY:w("N<a0S>"),ac:w("N<agJ>"),cd:w("N<DR>"),fr:w("N<ahF>"),e4:w("N<a3c>"),au:w("N<aMG>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),fs:w("N<um?>"),bN:w("N<G?>"),gJ:w("cB<alT>"),A:w("cB<ai<af>>"),bF:w("ah<u>"),gl:w("ah<W>"),ew:w("ah<aG>"),j:w("ah<@>"),P:w("a9<n,@>"),f:w("a9<@,@>"),bd:w("O<er,n>"),fR:w("O<+(F,x),x>"),w:w("iu"),gA:w("vv"),gD:w("wU"),k:w("cs"),K:w("aG"),Y:w("um"),C:w("er"),N:w("n"),bO:w("au"),a:w("bq<F>"),W:w("b9<n>"),aC:w("b9<G?>"),dg:w("eh<rF>"),m:w("bfF"),a2:w("DC"),f3:w("rF"),es:w("Hk"),q:w("l8"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),R:w("ah<@>?"),cK:w("aG?"),T:w("n?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b79=new B.dp(0,0.1)
D.b96=new C.aXa(0,0,0)
D.Nj=new C.aXa(0,0.5,0)
D.b9I=new B.ax(A.bf,1,A.r,-1)
D.bbd=new B.aZ(16,1/0,16,1/0)
D.bbn=new B.aZ(0,1/0,0,210)
D.btA=new B.u(1,0.10588235294117647,0.12549019607843137,0.18823529411764706,A.q)
D.dId=w([D.btA,Aw.alH],x.O)
D.eTq=new B.bX(A.Ca,1.1,A.w,null,0,D.dId,null,null)
D.bbv=new B.p(null,null,null,null,null,D.eTq,A.m)
D.bcs=new B.p(A.bk,null,null,null,null,null,A.a6)
D.fOM=new B.H(!0,null,null,null,null,null,19,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hsA=new B.D("\u26a1",null,D.fOM,null,null,null,null,null,null,null,null,null)
D.bhe=new B.cq(A.z,null,null,D.hsA,null)
D.b_b=new B.H(!0,A.bX,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hhI=new B.D("Tap a part below to put it on the board.\nThen drag from a round dot on one part to a dot on another to join them with a wire.",null,D.b_b,null,A.K,null,null,null,null,null,null,null)
D.eLs=new B.C(A.oc,D.hhI,null)
D.bhp=new B.cq(A.z,null,null,D.eLs,null)
D.h7f=new B.D("Tap a part below to put it on the board.\nDrag from the right dot of one part to another to connect them.",null,D.b_b,null,A.K,null,null,null,null,null,null,null)
D.eMp=new B.C(A.Ib,D.h7f,null)
D.bi8=new B.cq(A.z,null,null,D.eMp,null)
D.aio=new B.u(1,0.054901960784313725,0.058823529411764705,0.0784313725490196,A.q)
D.bm0=new B.u(1,1,0.16470588235294117,0.10196078431372549,A.q)
D.bmh=new B.u(0.9333333333333333,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bnA=new B.u(0.9490196078431372,0.2627450980392157,0.0784313725490196,0.027450980392156862,A.q)
D.bnH=new B.u(1,0.16470588235294117,0.16470588235294117,0.2,A.q)
D.bo4=new B.u(1,1,0.4196078431372549,0.4196078431372549,A.q)
D.bq8=new B.u(1,0.043137254901960784,0.10588235294117647,0.30196078431372547,A.q)
D.brh=new B.u(1,1,0.9686274509803922,0.8,A.q)
D.bs3=new B.u(1,1,0.47843137254901963,0.09411764705882353,A.q)
D.akO=new B.u(1,0.06666666666666667,0.06666666666666667,0.0784313725490196,A.q)
D.bt3=new B.u(1,1,0.5411764705882353,0.5411764705882353,A.q)
D.alc=new B.u(1,0.043137254901960784,0.047058823529411764,0.06274509803921569,A.q)
D.alk=new B.u(1,0.7137254901960784,0.7333333333333333,0.7607843137254902,A.q)
D.bv4=new B.u(1,0.14901960784313725,0.14901960784313725,0.16862745098039217,A.q)
D.alM=new B.u(1,0.08235294117647059,0.08235294117647059,0.09411764705882353,A.q)
D.bx7=new B.u(1,0.3568627450980392,0.16470588235294117,0.26666666666666666,A.q)
D.bxf=new B.u(0.9490196078431372,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bxK=new B.u(1,0.24705882352941178,0.2901960784313726,0.22745098039215686,A.q)
D.x3=new B.u(1,0.0196078431372549,0.027450980392156862,0.0392156862745098,A.q)
D.bzX=new B.u(1,0.0196078431372549,0.043137254901960784,0.1411764705882353,A.q)
D.ank=new B.u(1,0.5411764705882353,0.5215686274509804,0.5019607843137255,A.q)
D.bFT=new B.bh(11e6)
D.bHM=new B.Q(10,6,10,2)
D.bHO=new B.Q(10,8,0,10)
D.bIt=new B.Q(12,8,6,10)
D.bIw=new B.Q(12,8,8,8)
D.bID=new B.Q(14,0,14,22)
D.bIF=new B.Q(14,0,14,30)
D.bJK=new B.Q(16,4,16,28)
D.bK4=new B.Q(18,10,18,16)
D.bMU=new B.Q(4,4,8,2)
D.bNv=new B.Q(8,14,8,12)
D.bNG=new B.Q(8,6,8,8)
D.bO1=new B.Q(0,0,1.5,0)
D.b8T=new B.EC(26,"saturation")
D.bOk=new B.vf(A.cH,D.b8T,null,A.a_d)
D.bOl=new B.h5(A.G,11)
D.bOp=new B.h5(A.G,30)
D.h6h=new B.D("REACTION LAB",null,An.aea,null,null,null,null,A.a2,null,1,null,null)
D.bOy=new B.bu(1,A.b9,D.h6h,null)
D.haw=new B.D("\ud83d\udce2 NGMY Ads",null,A.qG,null,null,null,null,A.f6,null,1,null,null)
D.bPw=new B.bu(1,A.b9,D.haw,null)
D.h4S=new B.D("Wire selected",null,A.ha,null,null,null,null,null,null,null,null,null)
D.bPK=new B.bu(1,A.b9,D.h4S,null)
D.asz=new B.a_(62712,"MaterialIcons",!1)
D.bW9=new B.a_(62908,"MaterialIcons",!1)
D.bXQ=new B.a_(983122,"MaterialIcons",!1)
D.bY5=new B.a_(983247,"MaterialIcons",!1)
D.bYl=new B.a_(983443,"MaterialIcons",!1)
D.bYE=new B.a_(983616,"MaterialIcons",!1)
D.bXP=new B.a_(983117,"MaterialIcons",!1)
D.c1w=new B.ae(D.bXP,28,A.c,null,null,null)
D.c1O=new B.ae(A.jn,18,null,null,null,null)
D.c45=new B.ae(A.oi,null,A.ab,null,null,null)
D.c4f=new B.ae(A.a5F,21,A.ab,null,null,null)
D.c57=new B.ae(A.eI,17,A.ab,null,null,null)
D.c82=new B.ae(A.jn,21,A.ab,null,null,null)
D.c8z=new B.ae(A.es,20,A.bZ,null,null,null)
D.c9G=new B.ae(A.ec,null,A.aQ,null,null,null)
D.dFD=w([A.di,A.dj,A.di],x.O)
D.awk=new B.a7(A.a5,A.a9,A.w,D.dFD,null,null)
D.ddU=w([A.bP,A.bl],x.O)
D.cdc=new B.a7(A.aY,A.b2,A.w,D.ddU,null,null)
D.cdr=new B.a7(A.aY,A.b2,A.w,A.a8j,null,null)
D.dAF=w([F.NN,A8.anu],x.O)
D.ceb=new B.a7(A.aY,A.b2,A.w,D.dAF,null,null)
D.db8=w([A.pO,A.iK],x.O)
D.ceg=new B.a7(A.aY,A.b2,A.w,D.db8,null,null)
D.ddB=w([A.cU,A.ay],x.O)
D.awy=new B.a7(A.aY,A.b2,A.w,D.ddB,null,null)
D.dyr=w([A.d1,A.iO,A.bl],x.O)
D.cez=new B.a7(A.a5,A.a9,A.w,D.dyr,null,null)
D.dLc=w([A.d1,A.bP,A.bl],x.O)
D.ceK=new B.a7(A.a5,A.a9,A.w,D.dLc,null,null)
D.dyB=w([A.cy,A.cu],x.O)
D.awB=new B.a7(A.aY,A.b2,A.w,D.dyB,null,null)
D.aGG=w([A.cU,M.nl],x.O)
D.cfa=new B.a7(A.aY,A.b2,A.w,D.aGG,null,null)
D.cfs=new B.a7(A.aY,A.b2,A.w,W.awV,null,null)
D.cgk=new B.a7(A.ax,A.aD,A.w,A.TK,null,null)
D.byF=new B.u(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.q)
D.btQ=new B.u(1,0.0392156862745098,0.0392156862745098,0.043137254901960784,A.q)
D.dnK=w([D.byF,D.btQ],x.O)
D.cgo=new B.a7(A.aY,A.b2,A.w,D.dnK,null,null)
D.cgy=new B.a7(A.aY,A.b2,A.w,H.aFX,null,null)
D.an3=new B.u(1,0.043137254901960784,0.043137254901960784,0.047058823529411764,A.q)
D.byg=new B.u(1,0.22745098039215686,0.22745098039215686,0.23921568627450981,A.q)
D.dHC=w([D.an3,D.byg,D.an3],x.O)
D.cgF=new B.a7(A.a5,A.a9,A.w,D.dHC,null,null)
D.bxE=new B.u(1,0.788235294117647,0.6509803921568628,0.4196078431372549,A.q)
D.byy=new B.u(1,0.5450980392156862,0.4196078431372549,0.22745098039215686,A.q)
D.cWd=w([A.OX,D.bxE,D.byy],x.O)
D.cgJ=new B.a7(A.aY,A.b2,A.w,D.cWd,null,null)
D.cJj=w([A.df,A.j3],x.O)
D.cgY=new B.a7(A.aY,A.b2,A.w,D.cJj,null,null)
D.cWW=w([A.d1,A.hZ,A.d1],x.O)
D.ch5=new B.a7(A.a5,A.a9,A.w,D.cWW,null,null)
D.bBr=new B.u(1,0.07058823529411765,0.0784313725490196,0.10196078431372549,A.q)
D.cK6=w([F.aix,D.bBr],x.O)
D.chb=new B.a7(A.aY,A.b2,A.w,D.cK6,null,null)
D.chQ=w([0,4,7],x.t)
D.chR=w([0,4,7,12],x.t)
D.chS=w([0,4,7,4],x.t)
D.aFC=w([A.hp,A.tz],x.O)
D.aF5=w([A.fP,A.cZ],x.O)
D.aDo=w([A.bj,A.e2],x.O)
D.d4c=w([A.aQ,A.df],x.O)
D.dA4=w([A.c9,A.lY],x.O)
D.aCP=w([A.cY,A.kj],x.O)
D.d9J=w([A.bQ,A.aM],x.O)
D.cie=w([D.aFC,D.aF5,A.a7v,D.aDo,D.d4c,A.a7r,A.a7I,D.dA4,D.aCP,D.d9J],B.as("N<ah<u>>"))
D.cmX=w([120,220,380],x.t)
D.cqH=w([12,16,19,24],x.t)
D.cqT=w([1400,800,450,2400],x.t)
D.czs=w([250,450,900,1500],x.t)
D.blj=new B.u(1,0.9647058823529412,0.8274509803921568,0.7215686274509804,A.q)
D.by3=new B.u(1,0.8862745098039215,0.6823529411764706,0.5254901960784314,A.q)
D.bvJ=new B.u(1,0.7450980392156863,0.5411764705882353,0.4,A.q)
D.bC3=new B.u(1,0.5529411764705883,0.3568627450980392,0.24313725490196078,A.q)
D.buS=new B.u(1,0.3686274509803922,0.23529411764705882,0.1568627450980392,A.q)
D.aC3=w([D.blj,D.by3,D.bvJ,D.bC3,D.buS],x.O)
D.fdz=new B.y(-25,A.ay)
D.f1s=new B.y(25,A.bF)
D.cJp=w([D.fdz,D.f1s],B.as("N<+(F,u)>"))
D.cQZ=w([50,25,75],x.t)
D.cWO=w([0,5,10,15,18,20,25],x.t)
D.d4w=w([900,500,250,1600],x.t)
D.d8U=w([A.bj,A.bI,A.be,A.bj],x.O)
D.a7m=w([A.aC,A.by,A.bk,A.aH,A.oV],x.O)
D.daL=w([A.ay,A.aC,A.cY,A.by,A.bk,A.cJ,A.ci,A.bI,A.a_x],x.O)
D.a7p=w([0.04,0.17,0.3],x.n)
D.fxZ=new C.vU("Small engine","Light, but weak. Fine on small moons.",0.2,0.6)
D.fy4=new C.vU("Medium engine","A good all-rounder.",0.3,0.9)
D.fy3=new C.vU("Big engine","Strong enough for heavy planets, but heavy and thirsty.",0.5,1.6)
D.JE=w([D.fxZ,D.fy4,D.fy3],x._)
D.eZA=new B.y(6,"Easy")
D.f_o=new B.y(8,"Medium")
D.eV2=new B.y(10,"Hard")
D.dcA=w([D.eZA,D.f_o,D.eV2],x.L)
D.aDN=w([0.55,0.78,1],x.n)
D.aDY=w([A.c,A.he,A.pQ,A.ay],x.O)
D.aE5=w([A.bk,A.aC,A.by,A.dj],x.O)
D.fxW=new C.vU("Radar","Shows your height above the ground.",0.1,0)
D.fxX=new C.vU("Gyroscope","Keeps the rocket upright by itself.",0.2,0)
D.fxU=new C.vU("Parachute","Slows you in air. Useless on the Moon, where there is none.",0.15,0)
D.aEe=w([D.fxW,D.fxX,D.fxU],x._)
D.dj8=w([-29.5,28.5],x.n)
D.dje=w([A.bl,A.cm,F.Og,A.cy],x.O)
D.djC=w([47,100,220,470,1000],x.n)
D.dl2=w([0,0.32,0.62,1],x.n)
D.dl7=w([A.d1,A.hZ,A.d1,A.cy],x.O)
D.KP={volts:0}
D.a9n=new B.bm(D.KP,[3],x.J)
D.Lh=new B.e4(["b","battery",0.2,0.3,D.a9n])
D.eFc={on:0}
D.dRH=new B.bm(D.eFc,[1],x.J)
D.FH=new B.e4(["s","switch",0.5,0.3,D.dRH])
D.fvv=new B.e4(["l","bulb",0.8,0.3,A.jL])
D.de4=w([D.Lh,D.FH,D.fvv],x.d)
D.FF=new B.b_(["b",0,"s",0])
D.fuj=new B.b_(["s",1,"l",0])
D.aVA=new B.b_(["l",1,"b",1])
D.dyJ=w([D.FF,D.fuj,D.aVA],x.o)
D.ddp=w(["flashlight","torch","bulb","light","lamp"],x.s)
D.eU9=new C.nm("Flashlight","A battery pushes current round a loop. The switch closes the loop and the bulb glows. Flip the switch to turn it on.",D.de4,D.dyJ,D.ddp)
D.aPe={ohms:0}
D.aMH=new B.bm(D.aPe,[220],x.J)
D.fuU=new B.e4(["r","resistor",0.5,0.3,D.aMH])
D.fvM=new B.e4(["d","led",0.8,0.3,A.jL])
D.dCm=w([D.Lh,D.fuU,D.fvM],x.d)
D.fto=new B.b_(["b",0,"r",0])
D.fub=new B.b_(["r",1,"d",0])
D.ftw=new B.b_(["d",1,"b",1])
D.dN2=w([D.fto,D.fub,D.ftw],x.o)
D.dCP=w(["led","diode","indicator"],x.s)
D.eUg=new C.nm("Safe LED","An LED burns out with too much current, so a resistor goes in the loop to hold the current back.",D.dCm,D.dN2,D.dCP)
D.aaX={level:0}
D.dR1=new B.bm(D.aaX,[0.2],x.J)
D.fv0=new B.e4(["p","pot",0.5,0.3,D.dR1])
D.fv2=new B.e4(["m","motor",0.8,0.3,A.jL])
D.des=w([D.Lh,D.fv0,D.fv2],x.d)
D.ftn=new B.b_(["b",0,"p",0])
D.fu6=new B.b_(["p",1,"m",0])
D.fu0=new B.b_(["m",1,"b",1])
D.dHV=w([D.ftn,D.fu6,D.fu0],x.o)
D.dyk=w(["fan","motor","spin","dimmer"],x.s)
D.eU7=new C.nm("Electric fan","Current through a motor turns its coil into a magnet that spins. A dimmer knob changes how fast.",D.des,D.dHV,D.dyk)
D.a9j=new B.bm(D.aaX,[0.9],x.J)
D.aVJ=new B.e4(["s","solar",0.25,0.3,D.a9j])
D.aVI=new B.e4(["l","bulb",0.75,0.3,A.jL])
D.dhF=w([D.aVJ,D.aVI],x.d)
D.fug=new B.b_(["s",0,"l",0])
D.ftW=new B.b_(["l",1,"s",1])
D.dfn=w([D.fug,D.ftW],x.o)
D.dIJ=w(["solar","sun","without battery","no battery","free"],x.s)
D.eUa=new C.nm("Sun-powered lamp","A solar panel turns light into electricity with no battery at all. More light, brighter bulb.",D.dhF,D.dfn,D.dIJ)
D.fvR=new B.e4(["c","crank",0.25,0.3,D.a9j])
D.dwj=w([D.fvR,D.aVI],x.d)
D.ftr=new B.b_(["c",0,"l",0])
D.ftV=new B.b_(["l",1,"c",1])
D.dx1=w([D.ftr,D.ftV],x.o)
D.dww=w(["crank","dynamo","alternator","generator","hand","bicycle","pedal"],x.s)
D.eU6=new C.nm("Hand-crank light","Turning a crank spins a magnet inside a coil of wire. That makes electricity, like a dynamo or an alternator. Tap the crank to spin it.",D.dwj,D.dx1,D.dww)
D.dR0=new B.bm(D.aaX,[0.7],x.J)
D.fv7=new B.e4(["t","turbine",0.25,0.3,D.dR0])
D.fuS=new B.e4(["m","motor",0.75,0.3,A.jL])
D.dpI=w([D.fv7,D.fuS],x.d)
D.fur=new B.b_(["t",0,"m",0])
D.fu1=new B.b_(["m",1,"t",1])
D.dov=w([D.fur,D.fu1],x.o)
D.duU=w(["wind","turbine","windmill","water","hydro"],x.s)
D.eU3=new C.nm("Wind-powered motor","The wind turns the blades, the blades turn a generator, and the electricity spins a motor. No battery.",D.dpI,D.dov,D.duU)
D.aME=new B.bm(D.KP,[9],x.J)
D.ac5=new B.e4(["b","battery",0.2,0.3,D.aME])
D.aVG=new B.e4(["r","radio",0.8,0.3,A.jL])
D.dJo=w([D.ac5,D.FH,D.aVG],x.d)
D.ful=new B.b_(["s",1,"r",0])
D.aVC=new B.b_(["r",1,"b",1])
D.cht=w([D.FF,D.ful,D.aVC],x.o)
D.dHG=w(["radio","music","listen"],x.s)
D.eUf=new C.nm("Pocket radio","A 9 volt battery powers a radio. Radio waves in the air are caught by the aerial and turned into sound.",D.dJo,D.cht,D.dHG)
D.dS6=new B.bm(D.KP,[12],x.J)
D.aVF=new B.e4(["b","battery",0.2,0.3,D.dS6])
D.fvw=new B.e4(["t","tv",0.8,0.3,A.jL])
D.de6=w([D.aVF,D.FH,D.fvw],x.d)
D.fum=new B.b_(["s",1,"t",0])
D.aVD=new B.b_(["t",1,"b",1])
D.dA8=w([D.FF,D.fum,D.aVD],x.o)
D.dJl=w(["tv","television","screen","watch"],x.s)
D.eU0=new C.nm("Television","A TV needs more power than a torch. Twelve volts light up its screen of tiny coloured dots.",D.de6,D.dA8,D.dJl)
D.fvl=new B.e4(["z","buzzer",0.8,0.3,A.jL])
D.cTn=w([D.Lh,D.FH,D.fvl],x.d)
D.fun=new B.b_(["s",1,"z",0])
D.fuL=new B.b_(["z",1,"b",1])
D.d7V=w([D.FF,D.fun,D.fuL],x.o)
D.dFL=w(["bell","buzzer","alarm","doorbell","sound"],x.s)
D.eUc=new C.nm("Doorbell","Press the switch and current flows through the buzzer, which shakes to make a sound.",D.cTn,D.d7V,D.dFL)
D.fv1=new B.e4(["h","heater",0.8,0.3,A.jL])
D.dto=w([D.ac5,D.FH,D.fv1],x.d)
D.fui=new B.b_(["s",1,"h",0])
D.ftF=new B.b_(["h",1,"b",1])
D.d8P=w([D.FF,D.fui,D.ftF],x.o)
D.cCN=w(["heater","toaster","heat","hot","kettle","warm"],x.s)
D.eU1=new C.nm("Toaster","A heater coil resists the current, so it gets hot and glows orange. Toasters, kettles and hair dryers all work like this.",D.dto,D.d8P,D.cCN)
D.fvy=new B.e4(["s","solar",0.2,0.25,D.a9j])
D.dSb=new B.bm(D.aPe,[100],x.J)
D.fvB=new B.e4(["r","resistor",0.55,0.25,D.dSb])
D.fvK=new B.e4(["c","capacitor",0.85,0.25,A.jL])
D.fuY=new B.e4(["q","resistor",0.55,0.6,D.aMH])
D.fvz=new B.e4(["d","led",0.85,0.6,A.jL])
D.dzv=w([D.fvy,D.fvB,D.fvK,D.fuY,D.fvz],x.d)
D.fuh=new B.b_(["s",0,"r",0])
D.fua=new B.b_(["r",1,"c",0])
D.ftt=new B.b_(["c",1,"s",1])
D.fts=new B.b_(["c",0,"q",0])
D.fu9=new B.b_(["q",1,"d",0])
D.ftx=new B.b_(["d",1,"c",1])
D.dm5=w([D.fuh,D.fua,D.ftt,D.fts,D.fu9,D.ftx],x.o)
D.dvv=w(["capacitor","store","charge","flash"],x.s)
D.eUe=new C.nm("Solar flash","A solar panel slowly fills a capacitor with charge, like a tank. The capacitor keeps the LED lit for a moment even in the shade.",D.dzv,D.dm5,D.dvv)
D.fva=new B.e4(["b","battery",0.15,0.3,D.a9n])
D.fvT=new B.e4(["l1","bulb",0.5,0.3,A.jL])
D.fvi=new B.e4(["l2","bulb",0.85,0.3,A.jL])
D.dbT=w([D.fva,D.fvT,D.fvi],x.d)
D.ftm=new B.b_(["b",0,"l1",0])
D.ftS=new B.b_(["l1",1,"l2",0])
D.ftT=new B.b_(["l2",1,"b",1])
D.dqz=w([D.ftm,D.ftS,D.ftT],x.o)
D.dJ4=w(["series","two bulbs","dim"],x.s)
D.eU4=new C.nm("Two bulbs in a row","Bulbs wired one after another share the push, so each one is dimmer. Add the second bulb and watch.",D.dbT,D.dqz,D.dJ4)
D.eFz={volts:0,charge:1}
D.dSf=new B.bm(D.eFz,[1.5,0],x.J)
D.fvH=new B.e4(["b","battery",0.75,0.3,D.dSf])
D.db9=w([D.aVJ,D.fvH],x.d)
D.fuf=new B.b_(["s",0,"b",0])
D.ftq=new B.b_(["b",1,"s",1])
D.dmq=w([D.fuf,D.ftq],x.o)
D.dvH=w(["charge","rechargeable","flat","recharge"],x.s)
D.eU2=new C.nm("Charge a flat battery","A 1.5 V battery starts flat. A solar panel pushes current into it (+ to +, \u2212 to \u2212) and the charge bar fills up. When it is full, take it off the panel and use it to run a bulb or a calculator.",D.db9,D.dmq,D.dvH)
D.dS5=new B.bm(D.KP,[4.5],x.J)
D.fv3=new B.e4(["b","battery",0.2,0.3,D.dS5])
D.aVE=new B.e4(["p","phone",0.8,0.3,A.jL])
D.dpv=w([D.fv3,D.FH,D.aVE],x.d)
D.fuk=new B.b_(["s",1,"p",0])
D.ac4=new B.b_(["p",1,"b",1])
D.dEq=w([D.FF,D.fuk,D.ac4],x.o)
D.dGf=w(["phone","charger","usb","mobile"],x.s)
D.eU8=new C.nm("Phone charger","A phone charges with 4 to 7 volts. A 4.5 V battery does it. Nine volts would burn it out!",D.dpv,D.dEq,D.dGf)
D.fuP=new B.e4(["f","fan",0.8,0.3,A.jL])
D.cuK=w([D.Lh,D.fuP],x.d)
D.ftl=new B.b_(["b",0,"f",0])
D.ftD=new B.b_(["f",1,"b",1])
D.d9s=w([D.ftl,D.ftD],x.o)
D.dyj=w(["fan","cool","air","wind"],x.s)
D.eUh=new C.nm("Cooling fan","A motor turns the blades. More volts, faster fan. It works either way round.",D.cuK,D.d9s,D.dyj)
D.fvp=new B.e4(["b","battery",0.15,0.2,D.a9n])
D.fuQ=new B.e4(["a","ammeter",0.5,0.2,A.jL])
D.fuO=new B.e4(["l","bulb",0.85,0.2,A.jL])
D.fvr=new B.e4(["v","voltmeter",0.5,0.6,A.jL])
D.dw4=w([D.fvp,D.fuQ,D.fuO,D.fvr],x.d)
D.ftj=new B.b_(["b",0,"a",0])
D.fth=new B.b_(["a",1,"l",0])
D.fuw=new B.b_(["v",0,"l",0])
D.fux=new B.b_(["v",1,"l",1])
D.dmh=w([D.ftj,D.fth,D.aVA,D.fuw,D.fux],x.o)
D.dN1=w(["meter","measure","volt","amp","current","power","watt"],x.s)
D.eUd=new C.nm("Measure a bulb","The ammeter is in the loop (in a row with the bulb) to read the current. The voltmeter goes across the bulb to read its volts. Multiply them to get the watts!",D.dw4,D.dmh,D.dN1)
D.fvW=new B.e4(["b","battery",0.15,0.2,D.aME])
D.fv9=new B.e4(["t","tv",0.55,0.2,A.jL])
D.aMF=new B.bm(D.KP,[5],x.J)
D.fuV=new B.e4(["c","buck",0.4,0.5,D.aMF])
D.fvb=new B.e4(["p","phone",0.8,0.5,A.jL])
D.djo=w([D.fvW,D.fv9,D.fuV,D.fvb],x.d)
D.ftp=new B.b_(["b",0,"t",0])
D.aVy=new B.b_(["b",0,"c",0])
D.aVz=new B.b_(["c",1,"p",0])
D.dps=w([D.ftp,D.aVD,D.aVy,D.aVz,D.ac4],x.o)
D.dha=w(["phone and tv","reduce","step down","converter","buck","one battery","tv and phone","lower voltage"],x.s)
D.eU5=new C.nm("Phone and TV on one battery","The TV needs 9 volts, but a phone burns out above 7. A step-down converter takes the 9 V down to 5 V for the phone, so one battery runs both. The TV takes the 9 V straight from the battery.",D.djo,D.dps,D.dha)
D.fuX=new B.e4(["c","buck",0.5,0.3,D.aMF])
D.d8B=w([D.aVF,D.fuX,D.aVE],x.d)
D.deD=w([D.aVy,D.aVz,D.ac4],x.o)
D.cGm=w(["safe","charger","adapter","usb","lower","reduce"],x.s)
D.eU_=new C.nm("Safe phone charger","A 12 V battery would burn the phone. The step-down converter brings 12 V down to 5 V, which is what a phone wants.",D.d8B,D.deD,D.cGm)
D.fvg=new B.e4(["d","diode",0.5,0.3,A.jL])
D.dqQ=w([D.ac5,D.fvg,D.aVG],x.d)
D.ftk=new B.b_(["b",0,"d",0])
D.fty=new B.b_(["d",1,"r",0])
D.cVZ=w([D.ftk,D.fty,D.aVC],x.o)
D.dgN=w(["diode","protect","backwards","one way"],x.s)
D.eUb=new C.nm("Protect with a diode","A diode lets electricity go one way only, so a battery put in backwards cannot hurt the radio. It uses up about 0.7 V.",D.dqQ,D.cVZ,D.dgN)
D.TZ=w([D.eU9,D.eUg,D.eU7,D.eUa,D.eU6,D.eU3,D.eUf,D.eU0,D.eUc,D.eU1,D.eUe,D.eU4,D.eU2,D.eU8,D.eUh,D.eUd,D.eU5,D.eU_,D.eUb],B.as("N<nm>"))
D.i6Z=new C.Hz("Moon",1.62,A.d1,"The Moon has only one sixth of Earth's gravity, so landing is gentle.")
D.i6X=new C.Hz("Mars",3.71,A.aC,"Mars has about 38 percent of Earth's gravity.")
D.i7_=new C.Hz("Mercury",3.7,A.kK,"Mercury is small, so its gravity is like Mars.")
D.i6U=new C.Hz("Venus",8.87,A.aQ,"Venus is almost as heavy as Earth, with strong gravity.")
D.i6W=new C.Hz("Earth",9.81,A.aH,"On Earth gravity is strong, and the air also slows you down.")
D.i6Y=new C.Hz("Neptune",11.15,A.dj,"Neptune pulls a little harder than Earth.")
D.i6V=new C.Hz("Jupiter",24.79,A.cY,"Jupiter is so heavy that you would weigh two and a half times as much!")
D.ub=w([D.i6Z,D.i6X,D.i7_,D.i6U,D.i6W,D.i6Y,D.i6V],B.as("N<Hz>"))
D.dm3=w(["A motor that works without a battery","Free electricity","A radio with no battery","A night light that charges in the day","A hand-powered torch","A TV","A doorbell","A wind-powered fan"],x.s)
D.dmS=w([0.2,0.5,0.8],x.n)
D.b5S=new C.LY(0,"accordion")
D.d9R=w([A.k2,A.Ar,A.Ab],x.x)
D.diI=w(["Mail","SMS","Ad"],x.s)
D.daD=w(["Lands in the inbox","Texts the phone","Shows on the feed"],x.s)
D.i58=new C.BB(D.b5S,"MESSAGE FUNNEL","Panels fold out of each other, one hinge at a time",D.aFC,D.d9R,D.diI,D.daD)
D.afV=new C.LY(1,"flip")
D.dvp=w([A.rC,A.Eh,A.rE],x.x)
D.dpb=w(["Unlock","Verify","Secure"],x.s)
D.d8w=w(["Opens the door","Checks the key","Locks it safe"],x.s)
D.i57=new C.BB(D.afV,"VAULT UNLOCK","Locked panels flip over to reveal what is inside",D.aF5,D.dvp,D.dpb,D.d8w)
D.b5T=new C.LY(2,"towers")
D.dnM=w([A.Ap,A.mK,A.iy],x.x)
D.dna=w(["Save","Grow","Earn"],x.s)
D.cX1=w(["","",""],x.s)
D.i59=new C.BB(D.b5T,"GROWTH SKYLINE","Solid towers rise from the floor and light up",A.a7v,D.dnM,D.dna,D.cX1)
D.afW=new C.LY(3,"assemble")
D.dwA=w([A.om,A.fU,A.ec],x.x)
D.dhV=w(["Launch","Charge","Shine"],x.s)
D.dsk=w(["Lifts off","Powers up","Lights the sky"],x.s)
D.i5b=new C.BB(D.afW,"ORBIT ASSEMBLY","Pieces spiral in from all sides and lock together",D.aDo,D.dwA,D.dhV,D.dsk)
D.b5U=new C.LY(4,"carousel")
D.dwk=w([A.be,A.ex],x.O)
D.diT=w([A.ns,A.asX,A.RB],x.x)
D.dcp=w(["Explore","Discover","Learn"],x.s)
D.dpD=w(["Go anywhere","Find something new","Know more each day"],x.s)
D.i56=new C.BB(D.b5U,"SPIN CAROUSEL","Cards swing around a glowing ring, front card shines",D.dwk,D.diT,D.dcp,D.dpD)
D.b5V=new C.LY(5,"burst")
D.dn5=w([A.i0,A.v3],x.O)
D.daw=w([A.kp,A.ma,A.hS],x.x)
D.daV=w(["Cheer","Win","Love"],x.s)
D.ddy=w(["Make some noise","First place","Share the joy"],x.s)
D.i5a=new C.BB(D.b5V,"POP BURST","Cards pop in with a shockwave and a burst of sparks",D.dn5,D.daw,D.daV,D.ddy)
D.aEN=w([D.i58,D.i57,D.i59,D.i5b,D.i56,D.i5a],B.as("N<BB>"))
D.fnE=new B.aW("skin","Skin",A.a4Z)
D.fpq=new B.aW("muscle","Muscles",A.R9)
D.fp2=new B.aW("organ","Organs",A.hS)
D.bVQ=new B.a_(62747,"MaterialIcons",!1)
D.fpc=new B.aW("bone","Skeleton",D.bVQ)
D.fpy=new B.aW("vessel","Blood vessels",A.qk)
D.dnS=w([D.fnE,D.fpq,D.fp2,D.fpc,D.fpy],x.r)
D.fxY=new C.vU("Simple legs","Light. Land gently.",0.15,0.2)
D.fy_=new C.vU("Shock legs","Springs soak up a harder landing.",0.3,0.28)
D.fy2=new C.vU("Airbags","Bounce safely at higher speed and survive a tilt.",0.4,0.34)
D.EE=w([D.fxY,D.fy_,D.fy2],x._)
D.fsH=new B.b_(["beat",0.18,0.28,0])
D.fuo=new B.b_(["burst",0.7,0.2,0])
D.fuC=new B.b_(["delay",0.45,0.5,1])
D.fu3=new B.b_(["ripple",0.75,0.6,3])
D.dhA=w([D.fsH,D.fuo,D.fuC,D.fu3],x.e)
D.duE=w([Q.lp,S.Lf,F.Ww],x.u)
D.i1Z=new C.Hk("First spark","A clock lights a burst and a ripple",D.dhA,D.duE)
D.ftC=new B.b_(["beat",0.15,0.3,1])
D.fqS=new B.b_(["ripple",0.62,0.15,0])
D.fuy=new B.b_(["delay",0.4,0.45,0])
D.ft9=new B.b_(["ripple",0.7,0.45,0])
D.fsB=new B.b_(["delay",0.4,0.7,1])
D.fu7=new B.b_(["shake",0.75,0.75,0])
D.dKr=w([D.ftC,D.fqS,D.fuy,D.ft9,D.fsB,D.fu7],x.e)
D.eWc=new B.y(2,4)
D.aV8=new B.y(4,5)
D.dlS=w([Q.lp,S.Lf,F.Ww,D.eWc,D.aV8],x.u)
D.i20=new C.Hk("Heartbeat","Two thumps, then a shake",D.dKr,D.dlS)
D.fsN=new B.b_(["dice",0.15,0.7,1])
D.fuG=new B.b_(["echo",0.4,0.7,0])
D.ft4=new B.b_(["comet",0.7,0.5,4])
D.fup=new B.b_(["burst",0.72,0.2,1])
D.ftz=new B.b_(["burst",0.3,0.25,0])
D.fsO=new B.b_(["pop",0.55,0.85,0])
D.cCk=w([D.fsN,D.fuG,D.ft4,D.fup,D.ftz,D.fsO],x.e)
D.eVw=new B.y(1,3)
D.eVx=new B.y(1,4)
D.aV4=new B.y(0,5)
D.dwe=w([Q.lp,T.wk,D.eVw,D.eVx,D.aV4],x.u)
D.i2_=new C.Hk("Fireworks","Dice launch comets that burst in colour",D.cCk,D.dwe)
D.fsX=new B.b_(["beat",0.15,0.2,2])
D.ftO=new B.b_(["chance",0.4,0.2,0])
D.fsK=new B.b_(["ball",0.7,0.12,3])
D.fsu=new B.b_(["chance",0.4,0.5,1])
D.fuE=new B.b_(["ball",0.3,0.08,1])
D.frJ=new B.b_(["ripple",0.7,0.55,3])
D.cvf=w([D.fsX,D.ftO,D.fsK,D.fsu,D.fuE,D.frJ],x.e)
D.eWd=new B.y(2,5)
D.cT6=w([Q.lp,T.wk,S.abV,F.Wx,D.eWd],x.u)
D.i1Y=new C.Hk("Rain","Balls fall at random and splash",D.cvf,D.cT6)
D.ftP=new B.b_(["beat",0.12,0.45,2])
D.fuq=new B.b_(["toggle",0.38,0.2,0])
D.fuA=new B.b_(["wash",0.7,0.15,4])
D.fsM=new B.b_(["count3",0.38,0.45,0])
D.fus=new B.b_(["burst",0.72,0.4,0])
D.ftA=new B.b_(["light",0.55,0.7,1])
D.fsv=new B.b_(["pop",0.8,0.8,4])
D.dzt=w([D.ftP,D.fuq,D.fuA,D.fsM,D.fus,D.ftA,D.fsv],x.e)
D.eWM=new B.y(3,6)
D.cys=w([Q.lp,T.wk,S.abV,F.Wx,D.aV4,D.eWM],x.u)
D.i1W=new C.Hk("Disco","A beat drives lights, washes and bursts",D.dzt,D.cys)
D.fuK=new B.b_(["button",0.12,0.2,0])
D.fsa=new B.b_(["delay",0.34,0.2,1])
D.fuJ=new B.b_(["light",0.56,0.2,1])
D.fuz=new B.b_(["delay",0.56,0.45,1])
D.ftR=new B.b_(["ball",0.34,0.6,0])
D.fst=new B.b_(["delay",0.34,0.8,1])
D.fqI=new B.b_(["burst",0.7,0.8,5])
D.cih=w([D.fuK,D.fsa,D.fuJ,D.fuz,D.ftR,D.fst,D.fqI],x.e)
D.eZ4=new B.y(5,6)
D.dFW=w([Q.lp,T.wk,F.Ww,F.Wx,D.aV8,D.eZ4],x.u)
D.i1X=new C.Hk("Domino","Tap the button and watch it run down the line",D.cih,D.dFW)
D.aF9=w([D.i1Z,D.i20,D.i2_,D.i1Y,D.i1W,D.i1X],B.as("N<Hk>"))
D.dtS=w([0.05,0.15,0.25],x.n)
D.duS=w([1.5,3,4.5,9,12],x.n)
D.flR=new B.aW("dice","Dice",A.oe)
D.fna=new B.aW("coin","Coin",U.Ai)
D.fpt=new B.aW("num","Number",A.xE)
D.dv6=w([D.flR,D.fna,D.fpt],x.r)
D.dva=w(["skin","muscle","organ","bone","vessel"],x.s)
D.aFf=w([A.bZ,A.aQ,A.bf,A.aH,A.bj,A.c9,A.cY,A.fP],x.O)
D.dwm=w([A.c9,A.aH,A.eL,A.bf],x.O)
D.dxA=w([],x.h)
D.eNd=new C.er("battery","Battery","\ud83d\udd0b",A.bf,"Pushes electric charge round a loop. Tap it to change how many volts it has. More volts means a stronger push.","Two different metals sit in a chemical paste. The chemicals swap electrons between the metals, and that makes a voltage.")
D.eNj=new C.er("solar","Solar panel","\u2600\ufe0f",A.by,"Makes electricity from light, with no battery. Use the light slider: more sunshine means more volts.","Slices of silicon. When light hits them it knocks electrons loose, and a layer on each side pushes them one way.")
D.eNY=new C.er("crank","Hand crank","\ud83d\udd04",A.cY,"A generator you turn by hand. Tap it again and again: the faster you spin it, the more volts it makes.","A magnet spins inside a coil of copper wire. A moving magnet pushes electrons along the wire. This is how an alternator or dynamo works.")
D.eNA=new C.er("turbine","Wind turbine","\ud83c\udf2c\ufe0f",A.aH,"A generator turned by the wind. Change the wind strength to change the volts.","Blades catch the wind and turn a shaft joined to a generator, the same coil-and-magnet idea as a dynamo.")
D.eN5=new C.er("buck","Step-down converter","\ud83d\udd3d",A.fP,"Brings the volts DOWN to the number you choose (3, 5, 6 or 9 V), so a gadget that needs few volts is safe on a big battery. The + (left) dot is the input from the battery. The right dot is the output to the gadget. More volts must go in than come out.","A fast switch chops the power into tiny pulses, and a coil and capacitor smooth them out to a lower voltage. Very little energy is wasted as heat.")
D.eNy=new C.er("regulator","5 V regulator","\ud83e\uddca",A.bQ,"Always gives out 5 volts, whatever bigger battery you use. The + (left) dot is the input. It turns the extra volts into HEAT, so it gets hot if the gadget takes a lot of current. Great for a phone, too hot for a big load.","A transistor acts like a tap that closes more when too many volts arrive, and a tiny circuit checks the output many times a second.")
D.eO2=new C.er("diode","Diode","\u27a1\ufe0f",A.aQ,"Lets electricity go one way only (left to right). It uses up about 0.7 volts. Put it in a loop so a battery connected backwards cannot hurt a gadget.","A join between two kinds of crystal that electrons can cross in one direction but not the other.")
D.eNK=new C.er("ldr","Light sensor","\ud83c\udf1e",A.eL,"A resistor that changes with light: in the dark it holds the current back, in bright light it lets more through. Tap it and move the Light slider.","A flat disc of a special material (cadmium sulfide) that frees more electrons when light hits it.")
D.eNo=new C.er("switch","Switch","\ud83c\udf9a\ufe0f",A.bj,"Opens or closes the loop. Electricity only flows round a closed loop. Tap it to flip it.","Two metal contacts. Flipping the lever makes them touch, or pulls them apart.")
D.eO_=new C.er("fuse","Fuse","\ud83e\uddef",A.bZ,"A safety part. If too much current flows, its thin wire melts and the loop breaks, which stops fires.","A very thin strip of metal inside a glass tube. It heats up and melts when the current is too high.")
D.eMY=new C.er("pot","Dimmer knob","\ud83c\udf9b\ufe0f",A.fP,"A resistor you can change. Turn it to let less or more current through, like a volume control.","A strip of resistive material with a sliding contact that touches it at different places.")
D.eNL=new C.er("resistor","Resistor","\u3030\ufe0f",A.aQ,"Holds back the current, which protects other parts. Tap it to change its size in ohms.","A tiny rod of carbon or a thin metal film, with coloured stripes that tell you its ohms.")
D.eNN=new C.er("bulb","Light bulb","\ud83d\udca1",A.eL,"Glows when current heats its thin wire. It is made for 3 volts. Much more and it burns out!","A very thin coil of tungsten wire in a glass bulb with no air, so it can glow white hot without burning.")
D.eNl=new C.er("led","LED","\ud83d\udd34",A.aC,"A light that uses very little power. It only works one way round, and it burns out without a resistor to protect it.","A tiny chip of special crystal. When electrons cross the join in the chip they give off light.")
D.eNp=new C.er("motor","Motor","\u2699\ufe0f",A.bQ,"Turns electricity into spinning. More current spins it faster. It is the reverse of a generator.","Coils of wire become magnets when current flows, and they push and pull against fixed magnets to make a shaft turn.")
D.eNH=new C.er("buzzer","Buzzer","\ud83d\udd14",A.c9,"Makes a sound when current flows through it.","A thin metal disc is pulled and released many times a second by electric pulses. That shakes the air as sound.")
D.eNe=new C.er("heater","Heater","\ud83d\udd25",A.cY,"Turns electricity into heat. Toasters and kettles work like this. More power makes it glow hotter.","A long coil of special wire that resists the current. The current has to push through it, and that makes it hot.")
D.eNC=new C.er("capacitor","Capacitor","\ud83e\udeab",A.cx,"Stores electric charge like a tiny rechargeable tank. It fills up from a battery, then can give the charge back.","Two sheets of metal foil, rolled up with a thin plastic sheet between them.")
D.eNu=new C.er("radio","Radio","\ud83d\udcfb",A.oV,"Needs about 3 volts or more. When it has power it picks up stations and plays them.","An aerial catches invisible radio waves. A tuner picks one station, and a chip turns it back into sound for the speaker.")
D.eNr=new C.er("tv","Samsung Neo QLED 8K","\ud83d\udcfa",A.be,"Needs 5.5 to 13.5 volts and the + (left) dot towards the battery +. When it switches on it shows NGMY animation channels. Tap it 3 times quickly to open the big screen.","Millions of tiny red, green and blue lights, called pixels, that glow at different strengths to make every colour.")
D.eN4=new C.er("voltmeter","Voltmeter","\ud83e\udded",A.bv,"Measures volts. Wire it across a part (one dot each side) to read how many volts that part gets. It never goes in the loop itself.","A very sensitive coil on a needle, behind a huge resistor so almost no current is stolen from the circuit.")
D.eNb=new C.er("ammeter","Ammeter","\ud83d\udcdf",A.aQ,"Measures how much current is flowing. It goes IN the loop, one after another with the part you are measuring. Never wire it straight across a battery!","A coil on a needle with a tiny resistor, so the current passes through it almost freely.")
D.eNh=new C.er("fan","Fan","\ud83c\udf00",A.aH,"Spins its blades when it gets 2 to 9 volts. More volts, faster spin. Works either way round.","A small motor turns plastic blades that push the air.")
D.eO4=new C.er("speaker","Speaker","\ud83d\udd0a",A.c9,"Plays a sound when powered (1.5 to 9 volts). The + dot goes to the battery +.","A coil and magnet shake a paper cone back and forth. The cone pushes the air to make sound.")
D.eNU=new C.er("clock","Digital clock","\u23f0",A.bf,"Shows the real time once it has 2.5 to 7 volts. Too many volts and it burns out. The + dot goes to the battery +.","A quartz crystal ticks exactly 32,768 times a second, and a chip counts the ticks to show the time.")
D.eNx=new C.er("calculator","Calculator","\ud83e\uddee",A.NQ,"Sips power: it works from 1.2 to 4.8 volts. A 9 volt battery would burn it out. The + dot goes to the battery +.","A tiny chip does the sums and a liquid-crystal screen shows the numbers. A little solar cell can power it.")
D.eNa=new C.er("phone","iPhone 18 Pro Max","\ud83d\udcf1",A.cx,"The newest iPhone with a Dynamic Island. Tap it 3 times for the big phone, 4 times to make it bigger. It charges when it gets 4 to 7 volts (a USB charger gives 5). Too little and it will not charge; too much and it burns. The + dot goes to the battery +.","A lithium battery is filled slowly by a charging chip that keeps the voltage just right.")
D.eO3=new C.er("router","WiFi router","\ud83d\udcf6",A.fP,"Needs 8 to 14 volts. Its lights blink when it is working. The + dot goes to the battery +.","A small computer plus a radio that sends and receives the internet through the air.")
D.eO6=new C.er("siren","Siren","\ud83d\udea8",A.aC,"A loud alarm that needs 5 to 13.5 volts. Lights flash and the sound goes up and down. The + dot goes to the battery +.","A motor spins a mirror that sweeps the light, and an oscillator makes the rising and falling tone.")
D.eN0=new C.er("toycar","Toy car","\ud83d\ude97",A.cY,"A little motor drives the wheels once it gets 2 to 9 volts. Works either way round.","A small motor turns a gear that spins the back wheels.")
D.eO7=new C.er("kettle","Kettle","\ud83e\uded6",A.nh,"Boils water with a heating coil. It needs 3 to 13 volts and a strong battery. Watch the steam!","A coil of resistance wire at the bottom heats the water. A thermostat switches it off when it boils.")
D.eN8=new C.er("lamp","Desk lamp","\ud83e\ude94",A.eL,"A bright lamp that needs 2.5 to 8 volts. It gets brighter with more volts. Works either way round.","A bulb in a bendy arm, with a shade that points the light down at your desk.")
D.eNk=new C.er("lights","Party lights","\ud83c\udf84",A.oV,"A string of coloured lights that twinkle. They need 3.5 to 13.5 volts. The + dot goes to the battery +.","Many small bulbs joined along one wire, each with its own colour of glass.")
D.eNv=new C.er("fridge","Fridge","\ud83e\uddca",A.hq,"Keeps food cold. Needs 4 to 13 volts. When it works the light inside comes on and frost appears. Works either way round.","A pump squeezes a special gas so it gets hot outside the fridge and very cold inside, carrying the warmth away.")
D.eN2=new C.er("washer","Washing machine","\ud83e\udee7",A.cx,"The drum spins and soap bubbles fly. Needs 5 to 13.5 volts. Works either way round.","A strong motor spins a drum full of water and clothes, back and forth, to shake the dirt out.")
D.eNV=new C.er("blender","Blender","\ud83e\udd64",A.bZ,"Sharp blades whizz round and mash the fruit. Needs 2.4 to 10 volts. More volts, faster blades.","A fast motor spins steel blades at the bottom of a jug.")
D.eNs=new C.er("drone","Drone","\ud83d\ude81",A.bQ,"Four rotors lift it off the ground once it gets 5 to 12.5 volts. Works either way round.","Four small motors spin propellers that push air down, so the drone is pushed up.")
D.eN7=new C.er("drill","Power drill","\ud83d\udd29",A.aQ,"The bit spins and sparks fly. Needs 3.5 to 12 volts. Works either way round.","A strong motor and gears turn the drill bit slowly but with great force.")
D.eNw=new C.er("torch","Torch","\ud83d\udd26",A.bO,"A torch beam. It needs only 2 to 6 volts. Too many volts and the little bulb pops. Works either way round.","A small bulb sits in a curved mirror that throws the light forward in a beam.")
D.eNS=new C.er("neon","Neon sign","\ud83e\udea7",A.c9,"A glowing OPEN sign that flickers on. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A glass tube full of neon gas glows when electricity passes through it.")
D.eN3=new C.er("microwave","Microwave","\ud83c\udf72",A.cY,"The plate turns and the timer counts down. Needs a lot of power: 8 to 13.5 volts. Works either way round.","A tube makes invisible microwaves that shake the water in food so it gets hot.")
D.eNM=new C.er("doorbell","Doorbell","\ud83d\udd14",A.by,"Swings its bell and goes ding-dong. Needs 3 to 12 volts. The + dot goes to the battery +.","A little hammer, pulled by a magnet, hits a metal bar again and again.")
D.eNg=new C.er("camera","Security camera","\ud83d\udcf7",A.ao,"A red REC light blinks and the lens looks around. Needs 4 to 12 volts. The + dot goes to the battery +.","A small sensor turns light into numbers, many times a second, and a chip makes them into a video.")
D.eNG=new C.er("console","Game console","\ud83c\udfae",A.bj,"Plays a little ball game on its screen. Needs 4.5 to 9.5 volts. The + dot goes to the battery +.","A fast chip draws the picture over and over, many times each second.")
D.eNX=new C.er("heartmon","Heart monitor","\ud83e\ude7a",A.hM,"Draws a heartbeat line and beeps. Needs 3 to 9 volts. The + dot goes to the battery +.","Sensors on the body feel tiny electric signals made by the heart and a chip draws them as a line.")
D.eN1=new C.er("aquarium","Aquarium","\ud83d\udc20",A.be,"A pump blows bubbles and a fish swims around. Needs 3 to 9 volts. Works either way round.","A small motor pushes air through a stone, making lots of tiny bubbles.")
D.eNB=new C.er("lighthouse","Lighthouse","\ud83d\uddfc",A.eL,"A bright beam sweeps round and round. Needs 4 to 13.5 volts. Works either way round.","A huge lamp sits inside a glass lens that squeezes the light into a beam. A motor turns the lens.")
D.eNJ=new C.er("discoball","Disco ball","\ud83e\udea9",A.oV,"Spins and throws sparkles everywhere. Needs 5 to 13.5 volts. Works either way round.","Hundreds of tiny mirrors on a ball bounce a spotlight all around the room as it turns.")
D.eO1=new C.er("robot","Robot","\ud83e\udd16",A.aH,"Its eyes light up and blink, and its arm waves. Needs 4 to 9 volts. The + dot goes to the battery +.","A tiny computer reads sensors and tells small motors in the arms and head what to do.")
D.eN_=new C.er("toaster","Toaster","\ud83c\udf5e",A.ef,"Glowing wires toast the bread, then it pops up. Needs 3.5 to 13 volts and a strong battery. Works either way round.","Thin wires get red hot as the current squeezes through them and toast the bread.")
D.eO5=new C.er("ledstrip","LED strip","\ud83c\udf08",A.c9,"A strip of colour-changing lights. Needs 3 to 13.5 volts. The + dot goes to the battery +.","Many tiny LEDs in red, green and blue sit along a bendy strip. Mixing the three makes every colour.")
D.eNR=new C.er("pump","Water pump","\ud83d\udeb0",A.aH,"Pushes water round a pipe. Needs 2.5 to 9 volts. Works either way round.","A small motor spins a paddle wheel inside a sealed case and flings water out of the pipe.")
D.eND=new C.er("hairdryer","Hair dryer","\ud83d\udca8",A.i0,"Blows warm air. A hungry gadget: it needs 6 to 13 volts and a strong battery. Works either way round.","A fan blows air past a hot coil of wire, the same coil idea as a toaster.")
D.eNP=new C.er("headphones","Headphones","\ud83c\udfa7",A.bj,"Play music into your ears. They are quiet and need only 1.2 to 5 volts, so 9 volts would burn them. Use a step-down converter! The + dot goes to the battery +.","Two tiny speakers, one for each ear, shake the air with a coil and a thin cone.")
D.eN9=new C.er("smartwatch","Apple Watch Ultra","\u231a",A.bv,"Shows the time and your heartbeat. It sips power: 3 to 4.5 volts only. Use a step-down converter on bigger batteries. The + dot goes to the battery +.","A tiny chip, a screen and a sensor that shines green light on your wrist to feel your pulse.")
D.eO0=new C.er("tablet","iPad Pro M5","\ud83d\udcf2",A.cx,"A big screen playing NGMY ads. Needs 4.5 to 7.5 volts, so a 9 volt battery needs a step-down converter. The + dot goes to the battery +.","A bright flat screen, a fast chip and a lithium battery in a thin case.")
D.eMX=new C.er("lgtv","LG OLED evo G5","\ud83d\udcfa",A.hM,"A premium OLED TV where every pixel makes its own light, so black is truly black. Needs 5.5 to 13.5 volts. The + dot goes to the battery +. Tap it 3 times for the big screen, 4 times to make it bigger.","Each tiny pixel is an organic LED that glows by itself, so there is no backlight at all.")
D.eNt=new C.er("sonytv","Sony Bravia 9","\ud83d\udcfa",A.bu,"A top Mini LED TV with thousands of tiny lights behind the screen for bright, rich pictures. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","Thousands of small LED zones switch on and off to light only the bright parts of the picture.")
D.eNm=new C.er("appletv","Apple TV 4K","\ud83d\udcfa",A.bP,"A slim silver TV with the Apple TV app screen. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","A fast chip decodes the video and a very thin panel shows it with wide, rich colour.")
D.eNI=new C.er("bangtv","Bang and Olufsen Beovision","\ud83d\udcfa",F.wX,"A luxury TV in brushed aluminium with a fabric speaker below the screen. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A hand-finished frame, a big OLED panel and a speaker wrapped in wool fabric.")
D.eMZ=new C.er("iphonefold","iPhone Fold","\ud83d\udcf1",A.b4,"A phone that opens like a book into a big screen. Needs 4 to 7 volts, so a 9 volt battery would burn it: use a step-down converter. The + dot goes to the battery +. Tap 3 times for the big phone, 4 times to make it bigger.","A bendable glass screen folds along a hinge made of tiny gears.")
D.eNc=new C.er("galaxy","Samsung Galaxy S26 Ultra","\ud83d\udcf1",A.dj,"A top Android phone with a huge flat screen and a punch-hole camera. Needs 4 to 7 volts: use a step-down converter on bigger batteries. The + dot goes to the battery +.","A bright AMOLED screen where each pixel makes its own light, with a titanium frame.")
D.eNZ=new C.er("zfold","Samsung Galaxy Z Fold7","\ud83d\udcf1",A.cJ,"A foldable Samsung that opens into a small tablet. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A flexible screen and a strong hinge let it fold flat and open again many thousands of times.")
D.eNE=new C.er("pixel","Google Pixel 10 Pro XL","\ud83d\udcf1",A.bk,"Google's top phone with a smart camera bar. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A chip made for AI helps the camera and the phone understand what you need.")
D.eNz=new C.er("xiaomi","Xiaomi 16 Ultra","\ud83d\udcf1",A.cj,"A top Chinese phone built around a big camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A one-inch camera sensor catches a lot of light, so photos look good even at night.")
D.eNQ=new C.er("huawei","Huawei Mate 80 Pro Max","\ud83d\udcf1",A.aC,"A premium Huawei flagship with a round camera ring. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A tough glass front, a big battery and a camera made with a famous camera maker.")
D.eNn=new C.er("oppo","OPPO Find X9 Ultra","\ud83d\udcf1",A.bf,"A top OPPO with a super fast charger and two zoom cameras. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A curved glass screen, a big battery and a charger that fills it very quickly.")
D.eNF=new C.er("honor","Honor Magic V5","\ud83d\udcf1",A.cx,"One of the thinnest foldable phones. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A very thin hinge and a carbon-fibre frame keep it light even when it opens into a big screen.")
D.eNO=new C.er("vivo","vivo X300 Pro","\ud83d\udcf1",A.cY,"A premium vivo phone with a pro camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A big camera sensor and a special lens system make sharp photos and portraits.")
D.eNT=new C.er("ereader","Kindle Scribe","\ud83d\udcd6",A.bu,"A paper-like screen you can read in sunlight and write on. It sips power: 3 to 5.5 volts. The + dot goes to the battery +.","Tiny black and white capsules move up and down to make the page. It only uses power to change the page.")
D.eMW=new C.er("laptop","MacBook Pro M5 Max","\ud83d\udcbb",A.ci,"A top laptop with a bright screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +. Tap it 3 times to open its desktop, 4 times to make it bigger.","A very fast chip, a bright mini LED screen and a big battery in a thin aluminium case.")
D.eNq=new C.er("imac","iMac 32 inch","\ud83d\udda5\ufe0f",A.cJ,"A beautiful all-in-one computer with a big screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +.","The whole computer is hidden behind the screen, which is only a few millimetres thick.")
D.eNi=new C.er("monitor","Pro Display XDR 8K","\ud83d\udda5\ufe0f",A.be,"A studio monitor with a huge, super sharp screen. Needs 8 to 14 volts. The + dot goes to the battery +.","Thousands of LED zones give very bright whites and deep blacks, with millions of pixels.")
D.eN6=new C.er("projector","Sony Laser Projector","\ud83d\udcfd\ufe0f",A.eL,"Throws a giant picture onto a wall using a laser light. Needs 8 to 14 volts. The + dot goes to the battery +.","A laser lights up a glowing plate, and a lens spreads the picture across the wall.")
D.eNf=new C.er("carscreen","Luxury car touchscreen","\ud83d\ude98",A.aC,"The big screen in a luxury car with a map and the speed. Needs 9 to 14 volts: a 12 volt car battery. The + dot goes to the battery +.","A touch screen made to survive heat, cold and bumps, joined to the car computer.")
D.eNW=new C.er("vision","Apple Vision Pro","\ud83e\udd7d",A.bj,"Goggles with two tiny screens, one for each eye. Needs 5 to 9.5 volts. The + dot goes to the battery +.","Two screens with more pixels than a TV each sit very close to your eyes behind special lenses.")
D.Up=w([D.eNd,D.eNj,D.eNY,D.eNA,D.eN5,D.eNy,D.eO2,D.eNK,D.eNo,D.eO_,D.eMY,D.eNL,D.eNN,D.eNl,D.eNp,D.eNH,D.eNe,D.eNC,D.eNu,D.eNr,D.eN4,D.eNb,D.eNh,D.eO4,D.eNU,D.eNx,D.eNa,D.eO3,D.eO6,D.eN0,D.eO7,D.eN8,D.eNk,D.eNv,D.eN2,D.eNV,D.eNs,D.eN7,D.eNw,D.eNS,D.eN3,D.eNM,D.eNg,D.eNG,D.eNX,D.eN1,D.eNB,D.eNJ,D.eO1,D.eN_,D.eO5,D.eNR,D.eND,D.eNP,D.eN9,D.eO0,D.eMX,D.eNt,D.eNm,D.eNI,D.eMZ,D.eNc,D.eNZ,D.eNE,D.eNz,D.eNQ,D.eNn,D.eNF,D.eNO,D.eNT,D.eMW,D.eNq,D.eNi,D.eN6,D.eNf,D.eNW],B.as("N<er>"))
D.dyd=w([5,10,15,25,45,60],x.t)
D.dyF=w([-0.045,0.03,-0.015],x.n)
D.aFK=w(["WOW","YES","BOOM","LOVE","GO!","\u2728"],x.s)
D.vZ=w([0.05,0.2,0.35],x.n)
D.aFO=w([A.d1,A.iO,A.v6,A.H_],x.O)
D.bdM=new B.ac(0,A.G,A.i2,A.dQ,6)
D.dBM=w([D.bdM],x.V)
D.eUD=new B.y(0,"AND")
D.eVz=new B.y(1,"Adder")
D.eWe=new B.y(2,"Blinker")
D.eWN=new B.y(3,"Memory")
D.dCA=w([D.eUD,D.eVz,D.eWe,D.eWN],x.L)
D.aFY=w([-104,0,104],x.n)
D.aG_=w([-14,3],x.n)
D.dDC=w([-8,0,8],x.n)
D.aG7=w([-92,0,92],x.n)
D.dE6=w(["\ud83d\udc36","\ud83d\udc31","\ud83e\udd81","\ud83d\udc38","\ud83d\udc3c","\ud83e\udd8a","\ud83d\udc35","\ud83d\udc27","\ud83e\udd84","\ud83d\udc22","\ud83d\udc19","\ud83e\udd8b","\ud83c\udf4e","\ud83c\udf4c","\ud83c\udf49","\ud83d\ude80","\u26bd","\ud83c\udfb8"],x.s)
D.fxV=new C.vU("Small tank","Light, but runs dry quickly.",0.2,0.7)
D.fy1=new C.vU("Medium tank","Balanced.",0.35,1)
D.fy0=new C.vU("Large tank","Lots of fuel, but fuel is heavy to carry.",0.6,1.5)
D.UD=w([D.fxV,D.fy1,D.fy0],x._)
D.or=w([0.04,0.2,0.36],x.n)
D.aGk=w([0,0.15,0,1.6,1,0.6,0.8],x.n)
D.fp0=new B.aW(D.b5S,"Fold",U.atV)
D.fnU=new B.aW(D.afV,"Flip",A.DY)
D.bW6=new B.a_(62889,"MaterialIcons",!1)
D.fpp=new B.aW(D.b5T,"Rise",D.bW6)
D.au7=new B.a_(983870,"MaterialIcons",!1)
D.flb=new B.aW(D.afW,"Assemble",D.au7)
D.flo=new B.aW(D.b5U,"Spin",D.asz)
D.fli=new B.aW(D.b5V,"Pop",A.kp)
D.dFT=w([D.fp0,D.fnU,D.fpp,D.flb,D.flo,D.fli],B.as("N<+(LY,n,a_)>"))
D.aGp=w([A.c9,A.eL,A.bv,A.aH,A.bj,A.bZ],x.O)
D.dGl=w(["How does it work?","Why is it not working?","What is the most important part?"],x.s)
D.dHu=w([3,4.5,5,6,9],x.n)
D.bes=new B.ac(0,A.G,A.bc,A.J,16)
D.dHZ=w([D.bes],x.V)
D.hfV=new B.D("\ud83e\uddcd",null,T.Ma,null,null,null,null,null,null,null,null,null)
D.chf=new B.Jv(5,null,null,A.bz,A.c9,null,null,null,null)
D.fF5=new B.a4(150,null,D.chf,null)
D.fXF=new B.H(!0,A.ab,null,null,null,null,14,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjh=new B.D("Getting the body ready...",null,D.fXF,null,null,null,null,null,null,null,null,null)
D.hfY=new B.D("Real 3D anatomy, kept on your phone",null,Af.yj,null,null,null,null,null,null,null,null,null)
D.dI2=w([D.hfV,A.aA,D.fF5,A.af,D.hjh,A.at,D.hfY],x.p)
D.dIE=w(["solar","turbine","crank","pot"],x.s)
D.dJ9=w([0,0.35,0.75,1],x.n)
D.dKH=w(["volts","level","ohms","on"],x.s)
D.bqi=new B.u(1,0.23137254901960785,0.43529411764705883,0.8470588235294118,A.q)
D.bBv=new B.u(1,0.0392156862745098,0.10196078431372549,0.25098039215686274,A.q)
D.dKK=w([A.alL,D.bqi,A.m2,D.bBv],x.O)
D.dMj=w([A.k2,A.Ar,A.Ab,A.rC,A.Eh,A.rE,A.Ap,A.mK,A.iy,A.om,A.fU,A.ec,A.hS,A.ij,A.ma,A.kT,A.rD,A.qj,A.lI,A.IB,A.vL,A.DX,A.DV,A.Ry,A.IA,A.E7,A.R9,A.ati,H.au3,A.kp],x.x)
D.eCP={switch:0,clock:1,and:2,or:3,xor:4,nand:5,nor:6,not:7,led:8,buzzer:9}
D.hV4=new C.z7("Switch",F.pb,A.by,0,"Tap it to turn it ON or OFF.")
D.hV0=new C.z7("Blinker",A.mJ,A.bv,0,"Turns itself ON and OFF. Tap to change the speed.")
D.hV1=new C.z7("AND",D.au7,A.cx,2,"ON only when BOTH inputs are ON.")
D.bXD=new B.a_(63671,"MaterialIcons",!1)
D.hV_=new C.z7("OR",D.bXD,A.bj,2,"ON when EITHER input is ON.")
D.hV2=new C.z7("XOR",A.a4R,A.c9,2,"ON when the inputs are DIFFERENT.")
D.hUX=new C.z7("NAND",A.tX,A.aH,2,"OFF only when BOTH inputs are ON.")
D.bWI=new B.a_(63176,"MaterialIcons",!1)
D.hUY=new C.z7("NOR",D.bWI,A.fP,2,"ON only when BOTH inputs are OFF.")
D.hUZ=new C.z7("NOT",V.E9,A.cY,1,"Flips the signal: ON becomes OFF.")
D.hV3=new C.z7("Light",A5.lh,A.eL,1,"Glows when its input is ON.")
D.hV5=new C.z7("Buzzer",R.ol,A.bZ,1,"Beeps while its input is ON.")
D.B5=new B.bm(D.eCP,[D.hV4,D.hV0,D.hV1,D.hV_,D.hV2,D.hUX,D.hUY,D.hUZ,D.hV3,D.hV5],B.as("bm<n,z7>"))
D.eEI={tv:0,lgtv:1,sonytv:2,appletv:3,bangtv:4,phone:5,iphonefold:6,galaxy:7,zfold:8,pixel:9,xiaomi:10,huawei:11,oppo:12,honor:13,vivo:14,tablet:15,ereader:16,laptop:17,imac:18,monitor:19,projector:20,carscreen:21,vision:22,smartwatch:23}
D.Bx=new C.KV(0,"tv")
D.fzz=new C.mx("Samsung Neo QLED 8K",D.Bx,F.za,A.aH)
D.fzp=new C.mx("LG OLED evo G5",D.Bx,A.eF,A.hM)
D.fzg=new C.mx("Sony Bravia 9",D.Bx,A.tk,A.bu)
D.fzk=new C.mx("Apple TV 4K",D.Bx,A.dY,A.bP)
D.fzh=new C.mx("Bang and Olufsen Beovision",D.Bx,F.Cz,F.wX)
D.acg=new C.KV(1,"iphone")
D.aW5=new C.mx("iPhone 18 Pro Max",D.acg,D.ank,A.ci)
D.Bz=new C.KV(3,"fold")
D.bBJ=new B.u(1,0.6039215686274509,0.5843137254901961,0.5607843137254902,A.q)
D.fzu=new C.mx("iPhone Fold",D.Bz,D.bBJ,A.b4)
D.By=new C.KV(2,"android")
D.fzv=new C.mx("Samsung Galaxy S26 Ultra",D.By,F.NN,A.dj)
D.btV=new B.u(1,0.23137254901960785,0.25098039215686274,0.2823529411764706,A.q)
D.fzn=new C.mx("Samsung Galaxy Z Fold7",D.Bz,D.btV,A.cJ)
D.fzj=new C.mx("Google Pixel 10 Pro XL",D.By,A.d1,A.bk)
D.fzr=new C.mx("Xiaomi 16 Ultra",D.By,A.iv,A.cj)
D.fzm=new C.mx("Huawei Mate 80 Pro Max",D.By,A.ev,A.aC)
D.fzi=new C.mx("OPPO Find X9 Ultra",D.By,A.em,A.bf)
D.fzB=new C.mx("Honor Magic V5",D.Bz,A.di,A.cx)
D.fzo=new C.mx("vivo X300 Pro",D.By,A.h2,A.cY)
D.aW6=new C.KV(4,"tablet")
D.fzt=new C.mx("iPad Pro M5",D.aW6,A.d1,A.aH)
D.ach=new C.KV(5,"reader")
D.fzC=new C.mx("Kindle Scribe",D.ach,A.cU,A.bu)
D.y6=new C.KV(6,"computer")
D.fzs=new C.mx("MacBook Pro M5 Max",D.y6,A.d1,A.ci)
D.fzy=new C.mx("iMac 32 inch",D.y6,A.bP,A.cJ)
D.fzq=new C.mx("Pro Display XDR 8K",D.y6,A.iv,A.be)
D.fzl=new C.mx("Sony Laser Projector",D.y6,A.cu,A.eL)
D.fzw=new C.mx("Luxury car touchscreen",D.y6,M.nl,A.aC)
D.fzA=new C.mx("Apple Vision Pro",D.y6,A.cy,A.bj)
D.fzx=new C.mx("Apple Watch Ultra",D.Bz,F.Cz,A.bv)
D.mQ=new B.bm(D.eEI,[D.fzz,D.fzp,D.fzg,D.fzk,D.fzh,D.aW5,D.fzu,D.fzv,D.fzn,D.fzj,D.fzr,D.fzm,D.fzi,D.fzB,D.fzo,D.fzt,D.fzC,D.fzs,D.fzy,D.fzq,D.fzl,D.fzw,D.fzA,D.fzx],B.as("bm<n,mx>"))
D.d97=w([A.z],x.M)
D.d9D=w([A.ax,A.aD],x.M)
D.dkN=w([A.ax,A.z,A.aD],x.M)
D.dmx=w([A.ax,A.lW,A.z,A.lu,A.aD],x.M)
D.dCw=w([A.ax,A.lW,A.a5,A.a9,A.lu,A.aD],x.M)
D.dRv=new B.d3([1,D.d97,2,D.d9D,3,D.dkN,4,A.aH0,5,D.dmx,6,D.dCw],B.as("d3<G,ah<dp>>"))
D.eFw={Calm:0,Box:1,Sleep:2}
D.cQq=w([4,2,6,0],x.n)
D.cQx=w([4,4,4,4],x.n)
D.cQy=w([4,7,8,0],x.n)
D.V5=new B.bm(D.eFw,[D.cQq,D.cQx,D.cQy],B.as("bm<n,ah<F>>"))
D.eD1={beat:0,button:1,dice:2,delay:3,echo:4,toggle:5,count3:6,chance:7,light:8,burst:9,ripple:10,ball:11,comet:12,shake:13,pop:14,wash:15}
D.yK=new C.a3_(0,"source")
D.dlW=w(["every 1.4s","every 0.8s","every 0.45s","every 2.4s"],x.s)
D.i0P=new C.qV("Clock",A.mJ,D.yK,A.bv,D.dlW)
D.i0L=new C.qV("Button",A.Ec,D.yK,A.aQ,A.M)
D.dHI=w(["random","quick","slow"],x.s)
D.i0W=new C.qV("Dice",A.oe,D.yK,A.c9,D.dHI)
D.bXf=new B.a_(63484,"MaterialIcons",!1)
D.Gm=new C.a3_(1,"logic")
D.dNh=w(["0.25s","0.45s","0.9s","1.5s"],x.s)
D.i0S=new C.qV("Delay",D.bXf,D.Gm,A.cx,D.dNh)
D.dyl=w(["fast","mid","slow"],x.s)
D.i0X=new C.qV("Echo",A.atz,D.Gm,A.bj,D.dyl)
D.i0U=new C.qV("Every 2nd",V.E9,D.Gm,A.fP,A.M)
D.bWX=new B.a_(63309,"MaterialIcons",!1)
D.i0R=new C.qV("Every 3rd",D.bWX,D.Gm,A.aH,A.M)
D.chA=w(["50%","25%","75%"],x.s)
D.i0Z=new C.qV("Chance",A8.au9,D.Gm,A.cY,D.chA)
D.t6=new C.a3_(2,"out")
D.i0N=new C.qV("Light",A5.lh,D.t6,A.eL,A.M)
D.i0O=new C.qV("Burst",A.kp,D.t6,A.c9,A.M)
D.i0M=new C.qV("Ripple",A.Aw,D.t6,A.be,A.M)
D.i0V=new C.qV("Ball",A.atM,D.t6,A.cY,A.M)
D.i0T=new C.qV("Comet",A.om,D.t6,A.bj,A.M)
D.bYL=new B.a_(983669,"MaterialIcons",!1)
D.i0Y=new C.qV("Shake",D.bYL,D.t6,A.bZ,A.M)
D.i1_=new C.qV("Pop",A.DU,D.t6,A.bf,A.M)
D.i0Q=new C.qV("Wash",A.Rd,D.t6,A.oP,A.M)
D.nx=new B.bm(D.eD1,[D.i0P,D.i0L,D.i0W,D.i0S,D.i0X,D.i0U,D.i0R,D.i0Z,D.i0N,D.i0O,D.i0M,D.i0V,D.i0T,D.i0Y,D.i1_,D.i0Q],B.as("bm<n,qV>"))
D.eDt={fridge:0,washer:1,blender:2,drone:3,drill:4,torch:5,neon:6,microwave:7,doorbell:8,camera:9,console:10,heartmon:11,aquarium:12,lighthouse:13,discoball:14,robot:15,toaster:16,ledstrip:17,pump:18,hairdryer:19,headphones:20,smartwatch:21,tablet:22,lgtv:23,sonytv:24,appletv:25,bangtv:26,iphonefold:27,galaxy:28,zfold:29,pixel:30,xiaomi:31,huawei:32,oppo:33,honor:34,vivo:35,ereader:36,laptop:37,imac:38,monitor:39,projector:40,carscreen:41,vision:42,radio:43,tv:44,fan:45,speaker:46,clock:47,calculator:48,phone:49,router:50,siren:51,toycar:52,lamp:53,lights:54,kettle:55}
D.bEx=new C.ha(20,4,13,!1)
D.bEY=new C.ha(14,5,13.5,!1)
D.bEP=new C.ha(9,2.4,10,!1)
D.bF2=new C.ha(7,5,12.5,!1)
D.bES=new C.ha(8,3.5,12,!1)
D.bEt=new C.ha(15,2,6,!1)
D.bF0=new C.ha(45,6,13.5,!0)
D.bEJ=new C.ha(10,8,13.5,!1)
D.bEB=new C.ha(25,3,12,!0)
D.bEH=new C.ha(35,4,12,!0)
D.bEI=new C.ha(40,4.5,9.5,!0)
D.bEK=new C.ha(55,3,9,!0)
D.bEu=new C.ha(18,3,9,!1)
D.bF_=new C.ha(22,4,13.5,!1)
D.bET=new C.ha(16,5,13.5,!1)
D.bEF=new C.ha(30,4,9,!0)
D.bFb=new C.ha(5,3.5,13,!1)
D.bEN=new C.ha(25,3,13.5,!0)
D.bEW=new C.ha(14,2.5,9,!1)
D.bEM=new C.ha(6,6,13,!1)
D.bF3=new C.ha(30,1.2,5,!0)
D.bFa=new C.ha(35,3,4.5,!0)
D.bF6=new C.ha(20,4.5,7.5,!0)
D.bEL=new C.ha(55,5.5,13.5,!0)
D.bEs=new C.ha(45,5.5,13.5,!0)
D.bEX=new C.ha(40,5.5,13.5,!0)
D.bF9=new C.ha(60,6,13.5,!0)
D.anQ=new C.ha(28,4,7,!0)
D.HS=new C.ha(25,4,7,!0)
D.bEE=new C.ha(30,4,7,!0)
D.bEz=new C.ha(22,4,7,!0)
D.bEA=new C.ha(24,4,7,!0)
D.bEO=new C.ha(60,3,5.5,!0)
D.bEv=new C.ha(18,9,14,!0)
D.bEC=new C.ha(25,9,14,!0)
D.anR=new C.ha(30,8,14,!0)
D.bEy=new C.ha(20,8,14,!0)
D.bEG=new C.ha(30,9,14,!0)
D.bF4=new C.ha(22,5,9.5,!0)
D.bEw=new C.ha(30,2.5,10.5,!0)
D.bEU=new C.ha(50,5.5,13.5,!0)
D.bF8=new C.ha(12,2,9.5,!1)
D.bER=new C.ha(16,1.3,9.5,!0)
D.bF1=new C.ha(40,2.5,7,!0)
D.bF7=new C.ha(60,1.2,4.8,!0)
D.bF5=new C.ha(18,5,13.5,!0)
D.bEZ=new C.ha(8,2,9.5,!1)
D.bEQ=new C.ha(12,2.5,8,!1)
D.bED=new C.ha(20,3.5,13.5,!0)
D.bEV=new C.ha(3.5,3,13,!1)
D.B6=new B.bm(D.eDt,[D.bEx,D.bEY,D.bEP,D.bF2,D.bES,D.bEt,D.bF0,D.bEJ,D.bEB,D.bEH,D.bEI,D.bEK,D.bEu,D.bF_,D.bET,D.bEF,D.bFb,D.bEN,D.bEW,D.bEM,D.bF3,D.bFa,D.bF6,D.bEL,D.bEs,D.bEX,D.bF9,D.anQ,D.HS,D.bEE,D.HS,D.bEz,D.HS,D.bEA,D.anQ,D.HS,D.bEO,D.bEv,D.bEC,D.anR,D.bEy,D.bEG,D.bF4,D.bEw,D.bEU,D.bF8,D.bER,D.bF1,D.bF7,D.HS,D.anR,D.bF5,D.bEZ,D.bEQ,D.bED,D.bEV],B.as("bm<n,ha>"))
D.eCZ={"Adrenal glands":0,"Pituitary gland":1,Thymus:2,Tongue:3,"Voice box":4,"Spinal discs":5,Teeth:6,"Back muscles":7,"Chest wall muscles":8,"Face muscles":9,"Foot muscles":10,"Hip muscles":11,"Inner thigh muscles":12,"Pelvic floor":13,"Rotator cuff":14,Arteries:15,Veins:16,"Heart vessels":17,Skin:18,Head:19,Hair:20,Eyes:21,Ears:22,Nose:23,Lips:24,Neck:25,"Chest and belly":26,Arms:27,Hands:28,Legs:29,Feet:30,"Neck muscles":31,Trapezius:32,Deltoids:33,Pectorals:34,Biceps:35,Triceps:36,"Forearm muscles":37,Abs:38,Obliques:39,Latissimus:40,Glutes:41,Quadriceps:42,Hamstrings:43,Calves:44,"Shin muscles":45,Brain:46,Thyroid:47,Windpipe:48,"Food pipe":49,Lungs:50,Heart:51,Diaphragm:52,Liver:53,Gallbladder:54,Stomach:55,Spleen:56,Pancreas:57,Kidneys:58,"Small intestine":59,"Large intestine":60,Bladder:61,"Spinal cord":62,Skull:63,Jaw:64,"Neck bones":65,"Chest spine":66,"Lower spine":67,Tailbone:68,Ribs:69,Breastbone:70,Collarbones:71,"Shoulder blades":72,"Upper arm bones":73,"Forearm bones":74,"Hand bones":75,Pelvis:76,"Thigh bones":77,Kneecaps:78,"Shin bones":79,"Foot bones":80,Aorta:81,"Vena cava":82,"Neck arteries":83,"Lung vessels":84,"Leg arteries":85}
D.fkF=new B.y("Hormones","Two small glands on top of the kidneys. They make adrenaline, the hormone that gets you ready to run or fight.")
D.eZ1=new B.y("Hormones",'A pea-sized gland under the brain. It is the "master gland" that tells your other glands what to do.')
D.eYW=new B.y("Defence","A small gland behind the breastbone where young white blood cells learn to fight germs. It is biggest in children.")
D.fbe=new B.y("Senses","A strong muscle covered in about 10,000 taste buds. It helps you taste, chew, swallow and talk.")
D.fcd=new B.y("Breathing","The larynx holds your vocal cords. Air makes them buzz, and your mouth shapes the buzz into words. The epiglottis is a flap that stops food going down your windpipe.")
D.fba=new B.y("Frame","Soft, spongy cushions between your vertebrae. They absorb shocks when you walk and jump. You are slightly taller in the morning because the discs fill up with water at night.")
D.eWW=new B.y("Digestion","Adults have 32 teeth. The outside, called enamel, is the hardest substance in your body.")
D.f8S=new B.y("Movement","Many layers of muscles along your spine keep you standing tall and let you bend and twist.")
D.fkO=new B.y("Breathing","Muscles between your ribs lift the rib cage to help you breathe in and out.")
D.fcA=new B.y("Movement","You have over 40 muscles in your face. A smile uses about 12 of them. Others move your eyes and jaw.")
D.f1B=new B.y("Movement","Small muscles in your feet curl your toes and hold up the arch of your foot.")
D.eWA=new B.y("Movement","These lift your leg forward when you walk and keep your hips steady.")
D.f0A=new B.y("Movement","They pull your legs together and help you balance.")
D.f2C=new B.y("Movement","A sling of muscles at the bottom of your pelvis that holds up the organs above it.")
D.eZa=new B.y("Movement","Four small muscles that hold your arm bone in your shoulder socket and let you rotate your arm.")
D.fhM=new B.y("Blood","Strong tubes carrying fresh, oxygen-rich blood away from the heart to every part of you.")
D.fj8=new B.y("Blood","Tubes that bring used blood back to the heart. Tiny valves inside stop the blood flowing backwards.")
D.f8C=new B.y("Blood","The coronary arteries and veins feed the heart muscle itself. The heart needs its own supply of blood to keep beating.")
D.fiR=new B.y("Cover","Your biggest organ. It keeps water in and germs out, and sheds about 30,000 dead cells every minute.")
D.f72=new B.y("Skin","Your head holds your brain, eyes, ears, nose and mouth. It weighs about 5 kg, as much as a bag of sugar.")
D.fcI=new B.y("Skin","You have about 100,000 hairs on your head. Each grows about a centimetre a month.")
D.eWH=new B.y("Senses","Your eyes turn light into signals for the brain. Each one sends the picture upside down and the brain flips it.")
D.f3_=new B.y("Senses","Ears hear sounds and also keep you balanced. The three tiny bones inside are the smallest in your body.")
D.fcm=new B.y("Senses","You can smell about a trillion different smells. Your nose also warms and cleans the air you breathe.")
D.f7q=new B.y("Senses","Your lips have lots of touch nerves and thin skin, which is why they are red.")
D.fj_=new B.y("Frame","Your neck holds your head up and carries the windpipe, food pipe, blood vessels and nerves.")
D.faB=new B.y("Cover","Your trunk holds your heart, lungs and digestive system, protected by skin, muscle and bone.")
D.eWU=new B.y("Movement","Each arm has 30 bones. Your elbow bends one way and your shoulder moves in almost any direction.")
D.fdl=new B.y("Touch","Each hand has 27 bones and thousands of touch sensors. Fingertips are some of the most sensitive spots.")
D.fhm=new B.y("Movement","Your legs have the biggest muscles and the longest bones in your body.")
D.ffi=new B.y("Balance","Each foot has 26 bones and about 125,000 sweat glands. Together they carry your whole weight.")
D.eUQ=new B.y("Movement","These muscles turn and tilt your head. Your head weighs as much as a bowling ball, so they work all day.")
D.fai=new B.y("Movement","A big kite-shaped muscle across your upper back that lifts your shoulders and moves your head.")
D.fan=new B.y("Movement","The round caps of your shoulders. They lift your arms in every direction.")
D.f3O=new B.y("Movement","The chest muscles push your arms forward, like when you push a door.")
D.eZs=new B.y("Movement","The biceps bends your elbow. When a muscle works it gets shorter and fatter.")
D.f2o=new B.y("Movement","The triceps straightens your elbow. It works opposite the biceps: muscles can only pull, so they come in pairs.")
D.f95=new B.y("Movement","Long muscles in your forearm pull on tendons that work your fingers, like puppet strings.")
D.fgb=new B.y("Movement","Your tummy muscles hold your body upright and help you bend and twist.")
D.fkK=new B.y("Movement","The muscles at the sides of your waist that help you twist and lean.")
D.fcF=new B.y("Movement","The widest muscle in your back. It pulls your arms down, like when you swim or climb.")
D.eUv=new B.y("Movement","Your bottom muscles are the biggest in your body. They push you up stairs and keep you standing.")
D.f9i=new B.y("Movement","Four muscles at the front of your thigh. Together they are the strongest in your body for lifting weight.")
D.eVq=new B.y("Movement","The muscles at the back of your thigh that bend your knee when you run.")
D.fgr=new B.y("Movement","The calf muscle pushes you up on your toes when you walk, run and jump.")
D.fhI=new B.y("Movement","These lift your foot up so your toes do not drag on the ground.")
D.f9L=new B.y("Nerves","Weighs about 1.4 kg and uses a fifth of your energy. It has around 86 billion nerve cells and runs everything you do.")
D.fgI=new B.y("Hormones","A butterfly-shaped gland in your neck. It makes hormones that control how fast your body uses energy.")
D.eWJ=new B.y("Breathing","The trachea carries air down to your lungs. Rings of tough cartilage keep it open.")
D.fiu=new B.y("Digestion","The oesophagus squeezes food down to your stomach in waves, so you can swallow even upside down.")
D.f_V=new B.y("Breathing","You breathe about 20,000 times a day. Spread flat, your lungs would cover a tennis court.")
D.ffO=new B.y("Blood","About the size of your fist. It beats around 100,000 times a day and pumps blood round a track 100,000 km long.")
D.f3s=new B.y("Breathing","A dome-shaped muscle under your lungs. It pulls down to suck air in. A hiccup is it twitching.")
D.f7k=new B.y("Digestion","Cleans your blood and stores energy. It is the only organ that can grow back after damage.")
D.fd0=new B.y("Digestion","A small green pouch that stores bile, a juice that helps you digest fatty food.")
D.fiF=new B.y("Digestion","Acid in your stomach could dissolve metal, but a thick layer of mucus protects it.")
D.fiw=new B.y("Blood","Filters old blood cells and helps fight germs. You can live without it.")
D.fiA=new B.y("Digestion","Makes juices to digest food and insulin, a hormone that controls the sugar in your blood.")
D.f7V=new B.y("Cleaning","Clean about 180 litres of blood every day and turn the waste into urine.")
D.fe_=new B.y("Digestion","About 6 metres long, folded up in your tummy. This is where most food is turned into energy for your blood.")
D.fff=new B.y("Digestion","Takes the water from what is left and makes the rest into waste. It is about 1.5 metres long.")
D.fib=new B.y("Cleaning","A stretchy bag that holds urine. It can hold about half a litre.")
D.f9K=new B.y("Nerves","A thick rope of nerves inside your backbone. It carries messages between your brain and the rest of your body.")
D.f5y=new B.y("Frame","Your skull is made of 22 bones that protect your brain. Only the jaw can move.")
D.f4g=new B.y("Frame","The only bone in your skull that moves. You use it to chew, talk and smile.")
D.fac=new B.y("Frame","Seven small bones called cervical vertebrae. A giraffe has seven too, just much longer!")
D.fcU=new B.y("Frame","Twelve vertebrae that each hold a pair of ribs.")
D.f67=new B.y("Frame","Five big, strong vertebrae that carry most of your upper body's weight.")
D.f6Q=new B.y("Frame","The sacrum and coccyx. The tailbone is what is left of a tail from our far-off ancestors.")
D.f0j=new B.y("Frame","You have 12 pairs of ribs. They make a cage that protects your heart and lungs and moves when you breathe.")
D.fhE=new B.y("Frame","The sternum is a flat bone in the middle of your chest that holds your ribs together at the front.")
D.f1a=new B.y("Frame","The most often broken bone, and the only long bone that lies sideways.")
D.eVn=new B.y("Frame","Two flat triangle bones on your back that let your arms swing in a big circle.")
D.f3N=new B.y("Frame",'The humerus. The bump at its end is the "funny bone": really a nerve that gets squashed.')
D.eVi=new B.y("Frame","Two bones, the radius and ulna, that twist round each other when you turn your hand over.")
D.eZY=new B.y("Frame","Eight small wrist bones plus the long bones of your palm and fingers: 27 in all.")
D.f3S=new B.y("Frame","The hip bones carry your body's weight and protect organs in your tummy.")
D.f1j=new B.y("Frame","The femur is the longest and strongest bone in your body, about a quarter of your height.")
D.fdh=new B.y("Frame","A small bone that shields your knee joint, like a built-in knee pad.")
D.f2F=new B.y("Frame","The tibia carries most of your weight below the knee. The thin fibula next to it helps hold the ankle steady.")
D.fkp=new B.y("Frame","Seven ankle bones and long toe bones. Your big toe is important for balance.")
D.f4q=new B.y("Blood","The biggest artery, about as wide as a garden hose. It carries fresh blood from the heart to the whole body.")
D.f7M=new B.y("Blood","The biggest vein. It brings used blood from the body back to the heart.")
D.faK=new B.y("Blood","The carotid arteries take blood to your brain. You can feel your pulse here.")
D.f1t=new B.y("Blood","These carry blood to the lungs to pick up oxygen, and back to the heart.")
D.f1c=new B.y("Blood","Blood vessels that feed your legs. If you laid all your blood vessels end to end they would go round the Earth twice.")
D.dSH=new B.bm(D.eCZ,[D.fkF,D.eZ1,D.eYW,D.fbe,D.fcd,D.fba,D.eWW,D.f8S,D.fkO,D.fcA,D.f1B,D.eWA,D.f0A,D.f2C,D.eZa,D.fhM,D.fj8,D.f8C,D.fiR,D.f72,D.fcI,D.eWH,D.f3_,D.fcm,D.f7q,D.fj_,D.faB,D.eWU,D.fdl,D.fhm,D.ffi,D.eUQ,D.fai,D.fan,D.f3O,D.eZs,D.f2o,D.f95,D.fgb,D.fkK,D.fcF,D.eUv,D.f9i,D.eVq,D.fgr,D.fhI,D.f9L,D.fgI,D.eWJ,D.fiu,D.f_V,D.ffO,D.f3s,D.f7k,D.fd0,D.fiF,D.fiw,D.fiA,D.f7V,D.fe_,D.fff,D.fib,D.f9K,D.f5y,D.f4g,D.fac,D.fcU,D.f67,D.f6Q,D.f0j,D.fhE,D.f1a,D.eVn,D.f3N,D.eVi,D.eZY,D.f3S,D.f1j,D.fdh,D.f2F,D.fkp,D.f4q,D.f7M,D.faK,D.f1t,D.f1c],B.as("bm<n,+(n,n)>"))
D.e0A=new C.WE(null)
D.e0N=new C.WF(null)
D.e2R=new C.WL(null)
D.e7P=new C.Xm(null)
D.e7T=new C.Xn(null)
D.e8r=new C.Xv(null)
D.ecm=new C.Y8(null)
D.edj=new C.Y9(null)
D.ehs=new C.Yf(null)
D.exl=new C.Yg(null)
D.exo=new C.Yl(null)
D.ezy=new C.YF(null)
D.ezz=new C.ab6(null)
D.eBC=new C.YO(null)
D.eFL=new B.m(0,118)
D.eFM=new B.m(0,13)
D.eFN=new B.m(0,17)
D.eFQ=new B.m(0,330)
D.eFX=new B.m(0,-17)
D.eFY=new B.m(0,-18)
D.eFZ=new B.m(0,-19)
D.eG0=new B.m(0,-28)
D.eG2=new B.m(0,-31)
D.eG3=new B.m(0,-32)
D.eG9=new B.m(-9.5,-11)
D.eGc=new B.m(10,20)
D.eGf=new B.m(10,-13)
D.eGh=new B.m(10,-22)
D.eGi=new B.m(10,-4)
D.eGm=new B.m(11,0)
D.ab3=new B.m(11,8)
D.eGs=new B.m(12,2)
D.eGt=new B.m(14,0)
D.eGu=new B.m(14,12)
D.aPu=new B.m(14,8)
D.eGv=new B.m(14,-17)
D.aPw=new B.m(14,-3)
D.aPx=new B.m(14,-4)
D.eGy=new B.m(15,0)
D.eGz=new B.m(15,-12)
D.eGC=new B.m(16,-8)
D.eGD=new B.m(18,14)
D.aPD=new B.m(20,0)
D.eGL=new B.m(20,15)
D.eGM=new B.m(20,-3)
D.eGN=new B.m(21,8)
D.eGO=new B.m(21,-36)
D.eGS=new B.m(22,10)
D.aPF=new B.m(22,8)
D.eGT=new B.m(22,-25)
D.eGU=new B.m(24,0)
D.eGV=new B.m(24,2)
D.eGY=new B.m(24,-18)
D.eGZ=new B.m(24,-22)
D.eH2=new B.m(25,8)
D.eH3=new B.m(26,0)
D.eH7=new B.m(28,-30)
D.eHe=new B.m(30,18)
D.eHf=new B.m(30,2)
D.eHi=new B.m(31,19)
D.eHk=new B.m(32,0)
D.aPJ=new B.m(34,0)
D.aPK=new B.m(34,-32)
D.KU=new B.m(36,0)
D.eHx=new B.m(3,-1)
D.eHA=new B.m(40,3)
D.eHO=new B.m(4,11)
D.eHR=new B.m(4,-2)
D.eHV=new B.m(5,0)
D.eHW=new B.m(5,17)
D.eHX=new B.m(5,6)
D.eI1=new B.m(6,11)
D.eI3=new B.m(7,-19)
D.eI9=new B.m(8,7)
D.eIa=new B.m(8,-10)
D.eIb=new B.m(8,-14)
D.aPP=new B.m(9,0)
D.eIm=new B.m(-20.5,-17.6)
D.eIp=new B.m(-2.6,-1)
D.eIz=new B.m(2.6,1)
D.eII=new B.m(-9,12.2)
D.eJl=new B.m(-10,12)
D.aPY=new B.m(-10,4)
D.eJp=new B.m(-11,0)
D.eJr=new B.m(-11,-34)
D.eJv=new B.m(-12,-5)
D.eJw=new B.m(-14,0)
D.eJx=new B.m(-14,13)
D.eJy=new B.m(-14,-19)
D.eJA=new B.m(-14,-23)
D.eJB=new B.m(-15,6)
D.eJE=new B.m(-16,14)
D.eJG=new B.m(-16,-8)
D.eJH=new B.m(-17,10)
D.eJI=new B.m(-17,-18)
D.eJJ=new B.m(-17,-8)
D.eJL=new B.m(-18,20)
D.eJM=new B.m(-18,-9)
D.aQ0=new B.m(-20,0)
D.eJO=new B.m(-20,16)
D.eJP=new B.m(-20,-9)
D.W0=new B.m(-22,8)
D.eJQ=new B.m(-22,-10)
D.eJR=new B.m(-24,10)
D.eJS=new B.m(-24,11)
D.eJT=new B.m(-24,14)
D.eJU=new B.m(-24,-22)
D.eJW=new B.m(-25,-11)
D.eJX=new B.m(-26,0)
D.eJY=new B.m(-26,-18)
D.eJZ=new B.m(-27,-24)
D.eK_=new B.m(-28,-36)
D.eK0=new B.m(-2,9)
D.eK1=new B.m(-2,-10)
D.eK2=new B.m(-2,-20)
D.eK5=new B.m(-2,-9)
D.eK7=new B.m(-32,0)
D.aQ2=new B.m(-34,0)
D.eKc=new B.m(-40,3)
D.eKe=new B.m(-4,11)
D.eKf=new B.m(-4,-17)
D.eKg=new B.m(-4,-2)
D.eKk=new B.m(-5,0)
D.eKl=new B.m(-5,20)
D.eKm=new B.m(-5,6)
D.eKn=new B.m(-6,6)
D.eKo=new B.m(-6,-42)
D.aQ4=new B.m(-7,-19)
D.eKq=new B.m(-7,-24)
D.eKr=new B.m(-8,-1)
D.eKu=new B.m(-8,-9)
D.abd=new B.m(-9,0)
D.eKv=new B.m(-9,1)
D.eKx=new B.m(-9,-23)
D.h6X=new B.D("Thinking\u2026",null,N.hL,null,null,null,null,null,null,null,null,null)
D.eLz=new B.C(A.jF,D.h6X,null)
D.hof=new B.D("Start from a ready-made board",null,A.fM,null,null,null,null,null,null,null,null,null)
D.eLO=new B.C(A.vn,D.hof,null)
D.bMH=new B.Q(4,0,4,14)
D.h1X=new B.H(!0,A.aE,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7Y=new B.D("Games and little helpers for a spare minute.",null,D.h1X,null,null,null,null,null,null,null,null,null)
D.eM1=new B.C(D.bMH,D.h7Y,null)
D.dz5=w([A.hZ,A.bl],x.O)
D.eTh=new B.bX(A.z,0.5,A.w,null,0,D.dz5,null,null)
D.eTi=new B.bX(A.z,0.5,A.w,null,0,D.aGG,null,null)
D.doE=w([A.c,A.bQ],x.O)
D.eTk=new B.bX(A.z,0.5,A.w,null,0,D.doE,null,null)
D.dIV=w([A.bP,A.cy],x.O)
D.aUY=new B.bX(A.z,0.5,A.w,null,0,D.dIV,null,null)
D.d_L=w([A.c,A.bP],x.O)
D.eTp=new B.bX(A.n2,0.5,A.w,null,0,D.d_L,null,null)
D.bBO=new B.u(1,0.058823529411764705,0.043137254901960784,0.12156862745098039,A.q)
D.dGH=w([A.fB,D.bBO],x.O)
D.eTu=new B.bX(A.n2,0.5,A.w,null,0,D.dGH,null,null)
D.cTF=w([A.d1,A.cu],x.O)
D.eTv=new B.bX(A.z,0.5,A.w,null,0,D.cTF,null,null)
D.d7S=w([A.he,A.aQ,A.df],x.O)
D.eTy=new B.bX(A.n2,0.5,A.w,null,0,D.d7S,null,null)
D.dzR=w([A.cy,M.nl],x.O)
D.eTz=new B.bX(A.n2,0.5,A.w,null,0,D.dzR,null,null)
D.eTE=new B.bX(A.z,0.5,A.w,null,0,D.aCP,null,null)
D.dJU=w([A.cy,A.iq],x.O)
D.eTM=new B.bX(A.z,0.5,A.w,null,0,D.dJU,null,null)
D.dhZ=w([A.iO,A.bl],x.O)
D.eTP=new B.bX(A.n2,0.5,A.w,null,0,D.dhZ,null,null)
D.aV2=new B.aO(9,9)
D.eTV=new B.aO(1.4,1.4)
D.eTX=new B.aO(2.5,2.5)
D.fw_=new B.a5(10,-8,18,-2)
D.fw0=new B.a5(14,-14,20,14)
D.fw2=new B.a5(20,-2,30,2)
D.fw7=new B.a5(4,-13,30,-3)
D.fwd=new B.a5(8,-7,12,7)
D.fwr=new B.a5(-12,12,12,19)
D.fws=new B.a5(-12,14,12,22)
D.fwt=new B.a5(-12,-22,12,8)
D.fwu=new B.a5(-12,-25,12,19)
D.fwv=new B.a5(-12,-26,12,-6)
D.fww=new B.a5(-12,-4,12,14)
D.fwy=new B.a5(-14,20,14,24)
D.fwz=new B.a5(-14,6,14,10)
D.fwA=new B.a5(-14,-17,14,15)
D.fwB=new B.a5(-14,-26,14,18)
D.fwC=new B.a5(-14,-26,14,-14)
D.fwD=new B.a5(-14,-4,14,20)
D.fwF=new B.a5(-15,-29,15,25)
D.fwG=new B.a5(-16,-16,16,16)
D.fwJ=new B.a5(-16,-22,-9,18)
D.fwK=new B.a5(-16,-24,16,-10)
D.fwM=new B.a5(-16,-2,16,20)
D.fwO=new B.a5(-18,20,18,24)
D.fwP=new B.a5(-18,-18,18,20)
D.fwQ=new B.a5(-20,12,20,22)
D.fwR=new B.a5(-20,-28,20,26)
D.fwS=new B.a5(-22,15,22,19)
D.aVM=new B.a5(-22,-26,22,24)
D.fwU=new B.a5(-24,-12,10,22)
D.fwV=new B.a5(-24,-14,22,8)
D.fwW=new B.a5(-24,-6,24,20)
D.aVN=new B.a5(-24,-9,24,9)
D.fwX=new B.a5(-25,14,25,19)
D.fwY=new B.a5(-26,-14,14,8)
D.fwZ=new B.a5(-26,-4,26,20)
D.fx_=new B.a5(-26,-6,4,6)
D.aVO=new B.a5(-28,-13,28,13)
D.fx0=new B.a5(-28,-16,28,16)
D.fx1=new B.a5(-28,-16,28,8)
D.fx2=new B.a5(-28,-22,28,22)
D.fx3=new B.a5(-29,-11,29,11)
D.fx4=new B.a5(-30,-12,30,14)
D.fx5=new B.a5(-30,-14,0,14)
D.fx6=new B.a5(-30,-18,30,20)
D.fx7=new B.a5(-30,-28,30,14)
D.fx8=new B.a5(-30,-2,30,18)
D.fx9=new B.a5(-30,-4,30,18)
D.fxa=new B.a5(-32,-17,32,17)
D.fxb=new B.a5(-32,-28,32,18)
D.fxc=new B.a5(-33,-21,33,17)
D.fxd=new B.a5(-34,0,34,10)
D.fxe=new B.a5(-34,14,34,26)
D.ac7=new B.a5(-34,-18,34,18)
D.fxf=new B.a5(-36,-24,36,20)
D.fxg=new B.a5(-38,-22,38,22)
D.fxi=new B.a5(-3,12,3,22)
D.fxj=new B.a5(-3,5,3,15)
D.fxn=new B.a5(-46,-34,46,28)
D.fxp=new B.a5(-48,-3,48,3)
D.fxs=new B.a5(-6,18,24,24)
D.fxt=new B.a5(-6,5,6,12)
D.fxu=new B.a5(-6,-22,6,-15)
D.fxy=new B.a5(-9,-16,9,22)
D.fxz=new B.a5(-4.5,-24,4.5,-21.2)
D.fxB=new B.a5(14,-9,17.5,9)
D.eER={bulb:0,led:1,motor:2,buzzer:3,heater:4}
D.aWV=new B.de(D.eER,5,x.Q)
D.eEi={fan:0,toycar:1,blender:2,drone:3,drill:4,washer:5,discoball:6,lighthouse:7,pump:8,hairdryer:9}
D.fBj=new B.de(D.eEi,10,x.Q)
D.fDF=new B.aw(24,44)
D.fE2=new B.aw(54,38)
D.fE8=new B.aw(66,38)
D.bj8=new B.fp(2,null,null,null,null,A.bj,null,null,null,null)
D.fFd=new B.a4(16,16,D.bj8,null)
D.aY1=new B.hI(3,12,12,0.82,null)
D.fSe=new B.H(!0,A.wT,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMv=new B.eI("\u26a1 SHORT CIRCUIT! Too much current. Add a load or a fuse.",null,null,A.cW,null,null,null,null,null,null,D.fSe)
D.fXt=new B.H(!0,A.kF,null,null,null,null,9.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMB=new B.eI("AI",null,null,A.cW,null,null,null,null,null,null,D.fXt)
D.fMT=new B.H(!0,A.c,null,null,null,null,110,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNq=new B.H(!0,A.br,null,null,null,null,15,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNP=new B.H(!0,A.cx,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOI=new B.H(!0,A.c,null,null,null,null,13.5,A.C,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPe=new B.H(!0,A.aR,null,null,null,null,12,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fC4=new B.d1(A.i2,A.dQ,6)
D.ds0=w([D.fC4],B.as("N<d1>"))
D.fQf=new B.H(!0,A.c,null,null,null,null,19,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.ds0,null,null,null)
D.fQk=new B.H(!0,A.el,null,null,null,null,12.5,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQp=new B.H(!0,A.bX,null,null,null,null,10.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fR2=new B.H(!0,A.bX,null,null,null,null,9.5,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRa=new B.H(!0,A.aE,null,null,null,null,null,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSa=new B.H(!0,A.bX,null,null,null,null,9.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSi=new B.H(!0,A.c,null,null,null,null,60,A.u,null,-1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSP=new B.H(!0,A.aE,null,null,null,null,10.5,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTk=new B.H(!0,A.aQ,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTn=new B.H(!0,A.c,null,null,null,null,10.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.aH3,null,null,null)
D.fTu=new B.H(!0,A.c,null,null,null,null,12.5,A.a7,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUe=new B.H(!0,A.bA,null,null,null,null,10.5,A.u,null,0.5,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVn=new B.H(!0,A.va,null,null,null,null,12.5,A.O,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fW1=new B.H(!0,A.bO,null,null,null,null,11.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWa=new B.H(!0,A.aE,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWZ=new B.H(!0,A.mw,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fX9=new B.H(!0,A.cy,null,null,null,null,9.5,null,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_h=new B.H(!0,A.c,null,null,null,null,9.5,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYl=new B.H(!0,A.j3,null,null,null,null,30,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYF=new B.H(!0,A.bX,null,null,null,null,10.5,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZc=new B.H(!0,A.bf,null,null,null,null,30,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_L=new B.H(!0,A.v,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0h=new B.H(!0,A.c,null,null,null,null,17,A.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0z=new B.H(!0,A.aQ,null,null,null,null,26,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0X=new B.H(!0,A.c,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1_=new B.H(!0,A.aQ,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2d=new B.H(!0,A.va,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2A=new B.H(!0,A.bf,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQs=new B.H(!0,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2Z=new B.D("\u26a0\ufe0f ",null,D.fQs,null,null,null,null,null,null,null,null,null)
D.h3b=new B.D("Drag to turn \xb7 pinch to zoom \xb7 tap a part to learn about it",null,Y.yn,null,null,null,null,null,null,null,null,null)
D.h4R=new B.D("Pick one, then change it and see what happens.",null,Y.yn,null,null,null,null,null,null,null,null,null)
D.fRG=new B.H(!0,A.ab,null,null,null,null,null,A.O,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5T=new B.D("What do you want to invent? Type it below, or tap an idea.",null,D.fRG,null,null,null,null,null,null,null,null,null)
D.fVX=new B.H(!0,A.bZ,null,null,null,null,12.5,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h6q=new B.D("Burnt out! Press Repair.",null,D.fVX,null,null,null,null,null,null,null,null,null)
D.h7y=new B.D("Back to building",null,null,null,null,null,null,null,null,null,null,null)
D.h8d=new B.D("\ud83c\udfc6 All challenges done! Keep inventing.",null,A.ha,null,null,null,null,null,null,null,null,null)
D.h8S=new B.D("Make it yours",null,A.js,null,null,null,null,null,null,null,null,null)
D.hc9=new B.D("5G",null,A4.aZB,null,null,null,null,null,null,null,null,null)
D.hdb=new B.D("Pick how big the screen is on the board",null,N.hL,null,null,null,null,null,null,null,null,null)
D.fYX=new B.H(!0,A.bX,null,null,null,null,9,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hdn=new B.D("WHAT HAPPENS",null,D.fYX,null,null,null,null,null,null,null,null,null)
D.hf8=new B.D("Check",null,null,null,null,null,null,null,null,null,null,null)
D.hfP=new B.D("Change the words and pictures on the three slabs.",null,Y.yn,null,null,null,null,null,null,null,null,null)
D.hg1=new B.D("All the parts and wires will be removed.",null,A.hK,null,null,null,null,null,null,null,null,null)
D.hgm=new B.D("Let's go",null,null,null,null,null,null,null,null,null,null,null)
D.hgY=new B.D("Tap the crank on the board again and again to spin it faster.",null,N.hL,null,null,null,null,null,null,null,null,null)
D.hic=new B.D("\ud83c\udfaf Challenges",null,A.dv,null,null,null,null,null,null,null,null,null)
D.hiJ=new B.D("Remove this part",null,A2.aZb,null,null,null,null,null,null,null,null,null)
D.hj3=new B.D("Clear the board?",null,A.dr,null,null,null,null,null,null,null,null,null)
D.fYm=new B.H(!0,A.bv,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjl=new B.D("How the Lab works",null,D.fYm,null,null,null,null,null,null,null,null,null)
D.fOV=new B.H(!0,A.c,null,null,null,null,16,A.u,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjG=new B.D("Electronics Lab",null,D.fOV,null,null,null,null,A.a2,null,1,null,null)
D.hjK=new B.D("?",null,S.b_O,null,null,null,null,null,null,null,null,null)
D.hl7=new B.D("Ready-made circuits",null,A.dv,null,null,null,null,null,null,null,null,null)
D.hlN=new B.D("Always 5 V out. The extra volts turn into heat, so a hungry gadget will make it too hot.",null,N.hL,null,null,null,null,null,null,null,null,null)
D.h0E=new B.H(!0,A.aQ,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hpp=new B.D("\u26a0 There is no air here, so a parachute will not work.",null,D.h0E,null,null,null,null,null,null,null,null,null)
D.hqA=new B.D("Download the scene (GIF)",null,A.cL,null,null,null,null,null,null,null,null,null)
D.hqD=new B.D("The WHAT HAPPENS box at the top reads your machine back to you. Press the sparkle button for ready-made machines to learn from.",null,A2.aZ6,null,null,null,null,null,null,null,null,null)
D.hr9=new B.D("NGMY",null,A.ws,null,null,null,null,null,null,null,null,null)
D.hrn=new B.D("You build a machine. A little light runs along the wires, and every part it touches does something.",null,Ah.Mb,null,null,null,null,null,null,null,null,null)
D.hrM=new B.D("Tap it to change its setting. Drag from the right dot to connect.",null,A.ml,null,null,null,null,null,null,null,null,null)
D.hsT=new B.D("TOOLBOX",null,Ae.adw,null,null,null,null,null,null,null,null,null)
D.hRq=new B.b9("electronics-part-card",x.W)
D.hRs=new B.b9("device-learn-more",x.W)
D.hRy=new B.b9("device-remote",x.W)
D.hRD=new B.b9("device-picture",x.W)
D.hSq=new B.b9("electronics-part-about",x.W)
D.hSx=new B.b9("body-loading",x.W)
D.hSD=new B.b9("device-fullscreen",x.W)
D.hT_=new B.b9("core-protocol-back",x.W)
D.hT4=new B.b9("core-protocol-title-frame",x.W)})();(function staticFields(){$.hMj=null
$.hMf=null
$.hMg=null
$.hTx=0
$.imI=B.S(x.N,B.as("iW"))
$.inh=B.S(x.N,B.as("iW"))
$.aSa=B.S(x.N,B.as("iW"))
$.hP7=A.az})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"iWB","bKW",()=>{var u="led"
return B.a([C.aCf("Both together","Make the light glow only when BOTH switches are ON.",2,new C.fFW(),u),C.aCf("Either one","Make the light glow when AT LEAST ONE switch is ON.",2,new C.fFX(),u),C.aCf("Opposites","Make the light glow when the two switches are DIFFERENT (one ON, one OFF).",2,new C.fFY(),u),C.aCf("Flip it","One switch only: make the light glow when the switch is OFF.",1,new C.fG4(),u),C.aCf("Not both","Make the light go OFF only when both switches are ON.",2,new C.fG5(),u),C.aCf("Safe lock","The buzzer must sound only when A is ON, B is ON and C is OFF.",3,new C.fG6(),"buzzer")],B.as("N<bgr>"))})
w($,"iX2","bKX",()=>B.a([C.Sf("UNIVERSE","Earth, space and gravity",A.RB,A.aH,new C.fGm()),C.Sf("ELECTRONICS LAB","Batteries, wires, real circuits",Ao.vB,A.aH,new C.fGn()),C.Sf("DISCOVERY LAB","Body Explorer: a real 3D human",D.bW9,A.bf,new C.fGo()),C.Sf("TOOLBOX","Converter, clock, games",H.asK,A.cY,new C.fGp()),C.Sf("REACTION LAB","Wire parts together",A.Eg,A.bv,new C.fGq()),C.Sf("SPARK PAINTER","Paint with light",A.Iz,A.c9,new C.fGr()),C.Sf("ROCKET LANDER","Land softly on the pad",A.om,A.aH,new C.fGs()),C.Sf("TITLE ANIMATOR","Make a moving title",A.xF,A.by,new C.fGt()),C.Sf("CIRCUIT LAB","Connect logic, learn it",A.a5f,A.cx,new C.fGu())],B.as("N<bz_>")))
w($,"iYR","r5",()=>{var u,t,s=B.S(x.N,x.C)
for(u=0;u<76;++u){t=D.Up[u]
s.n(0,t.a,t)}return s})
v($,"irw","i1J",()=>B.aqQ(0))
w($,"iWk","i1K",()=>{var u=B.hJP()
u.seG(0,A.c.j(0.06))
u.c=2.2
u.d=A.bH
return u})
w($,"iWC","akX",()=>B.a([C.H4("Light the bulb","You need a battery and a bulb joined in a loop. Wire the + of the battery to the bulb, and the bulb back to the battery.",new C.fG7()),C.H4("Make a flashlight","Add a switch into the loop, so you can turn the bulb on and off.",new C.fG8()),C.H4("Spin the motor","A battery and a motor in a loop will make it spin.",new C.fG9()),C.H4("Light an LED safely","An LED burns out on its own. Put a resistor in the loop with it. Mind the + side of the LED!",new C.fGa()),C.H4("Light a bulb with no battery","Use a solar panel, a hand crank or a wind turbine instead of a battery.",new C.fGb()),C.H4("Play the radio","A radio needs about 3 volts or more. Try a 9 volt battery.",new C.fFZ()),C.H4("Watch TV","A TV needs 6 volts or more. Set a battery to 12 volts, and wire the TV's + (left) dot towards the battery +.",new C.fG_()),C.H4("Charge a battery","A 1.5 V battery starts flat. Join it to a solar panel (+ to +, \u2212 to \u2212) until its charge bar is full.",new C.fG0()),C.H4("One battery, two gadgets","A TV needs 9 volts but a phone burns out. Use a step-down converter to give the phone 5 V from the same battery.",new C.fG1()),C.H4("Protect a radio","Put a diode in the loop with a radio. It only lets electricity go one way.",new C.fG2()),C.H4("Make toast","A heater turns electricity into heat. Make it glow bright orange.",new C.fG3())],B.as("N<bgs>")))
w($,"iX4","i2c",()=>B.a([C.a3x("Spin the Wheel","Let luck decide","\ud83c\udfa1",A.aQ,A.cj,new C.fGC()),C.a3x("Focus Timer","Work, then rest","\u23f1\ufe0f",A.bZ,A.bF,new C.fGD()),C.a3x("Breathe","Calm down in a minute","\ud83e\udee7",A.fP,A.cJ,new C.fGE()),C.a3x("Draw Pad","Sketch and share","\ud83c\udfa8",A.bI,A.b4,new C.fGF()),C.a3x("Memory Match","Find the pairs","\ud83c\udccf",A.aH,A.ci,new C.fGG()),C.a3x("Simon Sounds","Copy the tune","\ud83c\udfb5",A.by,A.bk,new C.fGH()),C.a3x("Tip & Split","Share the bill","\ud83e\uddfe",A.bf,A.b8,new C.fGI()),C.a3x("Lucky Pocket","Dice, coin, number","\ud83c\udfb2",A.bj,A.aB,new C.fGJ())],B.as("N<bAj>")))})()};
(a=>{a["d7B8D0+kwzrKb00Q9ZRC7LNc6T8="]=a.current})($__dart_deferred_initializers__);