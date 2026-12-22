((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,V,A7,A3,P,A8,A9,T,A4,Aa,A5,U,R,W,Ab,Ac,M,Ad,Ae,Af,X,Ag,Ah,Ai,Aj,Y,S,Z,Ak,Al,Am,A_,A0,A1,An,E,I,G,L,Ao,Ap,Aq,A6,O,Q,Ar,As,K,F,N,C={
bCC(d){return C.iaw(d)},
iaw(d){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o
var $async$bCC=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.qR(B.ne(""),d,A.hR,null,null).d4(0,At.a0X),$async$bCC)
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
return B.i($async$bCC,v)},
imU(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=d.toLowerCase()
for(w=null,v=0,u=0;u<19;++u){t=D.T6[u]
for(s=t.e,r=s.length,q=0,p=0;p<r;++p){o=s[p]
if(B.ds(j,o,0))q+=o.length}if(q>v){v=q
w=t}}s=B.ag(y.f,!0,!1,!1,!1)
n=s.b.test(j)
if(n)w=A.d.fb(D.T6,new C.fLG())
if(w==null)w=A.d.gH(D.T6)
s=B.S(x.N,x.C)
for(r=w.c,m=r.length,u=0;u<r.length;r.length===m||(0,B.H)(r),++u){l=r[u].a
k=l[0]
l=$.qS().h(0,l[1])
l.toString
s.n(0,k,l)}m=B.a([],x.s)
for(l=r.length,u=0;u<r.length;r.length===l||(0,B.H)(r),++u){k=r[u].a
m.push("Add the "+s.h(0,k[0]).b.toLowerCase()+": "+A.d.gH(s.h(0,k[0]).e.split(". "))+".")}m.push("Join them with wires into one complete loop, so the current can go round and round.")
m.push("Switch on and watch it work!")
s=n?y.d:""
return new C.alP(w.a,w.b,m,w,s,!1)},
igs(d){return'You are an electronics teacher for children and grown-ups, inside a circuit simulator. Design a circuit for this wish: "'+d+'".\n\nYou may ONLY use these part kinds (each has exactly 2 terminals, number 0 and 1; for battery, solar, crank and turbine terminal 0 is plus and 1 is minus; for led terminal 0 is the anode):\n'+new B.O(D.Tv,new C.fzF(),x.bd).aK(0,"\n")+'\n\nRules for a circuit that really works in the simulator:\n- Current needs a complete loop: from the plus of a power source, through the parts, and back to its minus.\n- A bulb works at about 3 volts and burns out above about 5 volts. A LED needs a resistor of at least 100 ohms or it burns out. A radio needs 3 volts or more. A TV needs 6 volts or more. Battery volts can be 1.5, 3, 4.5, 9 or 12. Solar, crank and wind give up to 5 volts (settings are 0 to 1).\n- Be truthful about physics. Energy cannot be made from nothing, so never promise a perpetual motion or free energy machine. If asked for one, say so kindly in "honest" and design the closest real thing that harvests energy from sunlight, wind, water or muscles (solar, crank, turbine) and optionally stores it in a capacitor.\n- Use at most 7 parts. Place them on a board with x and y from 0.15 to 0.85, in a neat row or two, spread out.\n\nReply with ONLY a JSON object, no markdown, in exactly this form:\n{"title":"short name","explain":"two or three simple sentences on how it works","honest":"" ,"steps":["short build step 1","step 2","..."],\n"parts":[{"id":"a","kind":"battery","x":0.2,"y":0.3,"volts":9},{"id":"b","kind":"switch","x":0.5,"y":0.3,"on":1}],\n"wires":[["a",0,"b",0],["b",1,"c",0]]}\nOptional part settings: volts, level (0 to 1), ohms, on (1 or 0). Make sure every wire is [partId, terminal, partId, terminal] and that the wires make complete loops.\n'},
ivz(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
if(b2==null)return b1
w=A.a.cd(b2,"{")
v=A.a.os(b2,"}")
if(w<0||v<=w)return b1
try{u=x.f.a(A.S.aN(0,A.a.av(b2,w,v+1),b1))
t=B.a([],x.d)
a5=x.N
s=B.aS(a5)
r=0
for(a6=x.j,a7=J.aJ(a6.a(J.t(u,"parts"))),a8=x.i;a7.A();){q=a7.gN(a7)
p=B.v(J.t(q,"kind"))
o=B.v(J.t(q,"id"))
if(!$.qS().am(0,p)||J.er(s,o)||J.aa(t)>=8)continue
J.bT(s,o)
n=B.S(a5,a8)
for(a9=0;a9<4;++a9){m=D.dEx[a9]
l=J.t(q,m)
if(typeof l=="number")J.aN(n,m,l)}k=A.h.D(typeof J.t(q,"x")=="number"?B.d1(J.t(q,"x")):0.2+A.h.F(r,3)*0.3,0.16,0.84)
j=A.h.D(typeof J.t(q,"y")=="number"?B.d1(J.t(q,"y")):0.25+A.h.aq(r,3)*0.3,0.1,0.9)
J.bT(t,new B.dX([o,p,k,j,n]));++r}if(J.aa(t)<2)return b1
i=B.a([],x.o)
for(a5=J.aJ(a6.a(J.t(u,"wires")));a5.A();){h=a5.gN(a5)
g=a6.a(h)
if(J.aa(g)<4)continue
f=B.v(J.t(g,0))
e=B.v(J.t(g,2))
d=A.n.D(A.h.M(B.d1(J.t(g,1))),0,1)
a0=A.n.D(A.h.M(B.d1(J.t(g,3))),0,1)
if(J.er(s,f)&&J.er(s,e)&&!J.z(f,e))J.bT(i,new B.aY([f,d,e,a0]))}if(J.aa(i)<2)return b1
d=x.s
a1=B.a([],d)
a0=x.R.a(J.t(u,"steps"))
a0=J.aJ(a0==null?A.bK:a0)
while(a0.A()){a2=a0.gN(a0)
J.bT(a1,B.v(a2))}a3=a1
a0=J.t(u,"title")
a0=B.v(a0==null?"My invention":a0)
a1=J.t(u,"explain")
a4=new C.nc(a0,B.v(a1==null?"":a1),t,i,A.M)
a0=a4.a
a1=a4.b
d=J.aa(a3)===0?B.a(["Add the parts.","Wire them into a loop.","Switch on!"],d):a3
a5=J.t(u,"honest")
a5=B.v(a5==null?"":a5)
return new C.alP(a0,a1,d,a4,a5,!0)}catch(b0){return b1}},
ilp(d){var w,v,u=C.hnW()
d.C(u)
for(w=0;w<60;++w)u.wc(0,0.03333333333333333)
v=u.a
return A.d.aS(v,new C.fHF(u))&&!A.d.cD(v,new C.fHG())},
ilo(d){var w,v,u,t,s,r,q,p,o,n,m,l=x.N,k=B.S(l,l)
for(l=d.a,w=l.length,v=0,u=0;u<l.length;l.length===w||(0,B.H)(l),++u){t=l[u];++v
k.n(0,t.a,$.qS().h(0,t.b).b+" #"+v)}w=x.s
s=B.a([],w)
for(r=l.length,u=0;u<l.length;l.length===r||(0,B.H)(l),++u){t=l[u]
q=B.a([],w)
p=t.b
if(p==="battery")q.push(B.v(t.e)+" V")
if(p==="resistor")q.push(""+A.h.R(t.r)+" ohms")
if(A.d.q(D.dCt,p))q.push("level "+A.h.R(t.f*100)+"%")
if(p==="switch")q.push(t.w?"closed":"open")
if(t.x)o="BURNT OUT"
else{p=t.fx
o=p>0.05?"working (glow "+A.h.R(p*100)+"%)":"not working"}p=k.h(0,t.a)
n=q.length===0?"":" ("+A.d.aK(q,", ")+")"
s.push(B.v(p)+n+": "+o+", current "+A.h.a7(Math.abs(t.fr)*1000,0)+" mA")}l=B.a([],w)
for(w=d.b,r=w.length,u=0;u<w.length;w.length===r||(0,B.H)(w),++u){m=w[u]
l.push(B.v(k.h(0,m.a.a))+" terminal "+m.b+" to "+B.v(k.h(0,m.c.a))+" terminal "+m.d)}return"Parts:\n"+A.d.aK(s,"\n")+"\nWires: "+A.d.aK(l,"; ")},
i8Y(d,e,f,g){var w,v,u,t,s
if(g.length===0)w=""
else{v=B.a([],x.s)
for(u=g.length,t=0;t<g.length;g.length===u||(0,B.H)(g),++t){s=g[t]
v.push("Q: "+s.a+"\nA: "+s.b)}w="Earlier questions:\n"+A.d.aK(v,"\n")+"\n\n"}v=A.d.aK(d.c," | ")
u=d.e
u=u.length===0?"":"Honesty note already given: "+u+"\n"
return'You are a friendly electronics teacher. A person just had you build "'+d.a+'" in a circuit simulator. How it works: '+d.b+"\nBuild steps: "+v+"\n"+u+"\nThis is exactly what is on the board right now:\n"+e+"\n\n"+w+'Answer their question about THIS invention in 2 to 5 short, simple sentences. Use the real parts and numbers above. Be truthful about physics (no free energy). If something is burnt out or not working, explain why and how to fix it. Do not reply with JSON.\nQuestion: "'+f+'"\n'},
imT(d,e,f){var w,v,u,t,s,r=f.toLowerCase()
for(w=e.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.x)return"The "+$.qS().h(0,t.b).b.toLowerCase()+" burnt out: too much current or too many volts went through it. Lower the battery volts, or add a resistor in the loop, then rebuild it."}for(u=0;u<76;++u){s=D.Tv[u]
if(A.d.aS(w,new C.fLD(s)))if(!B.ds(r,s.b.toLowerCase(),0))v=B.ds(r,s.a,0)
else v=!0
else v=!1
if(v)return s.e+" "+s.f}v=B.ag("why|not (work|light|turn|run|on)|dark|nothing",!0,!1,!1,!1)
if(v.b.test(r)){if(new B.X(w,new C.fLE(e),B.U(w).k("X<1>")).gar(0))return"Nothing is flowing. Electricity needs a complete loop from the plus of the power source, through every part, and back to its minus. Check that every wire is joined and that any switch is closed."
return"It is working: current is flowing round the loop. If it looks dim, the power source may be weak. Try more volts, more light, or turn the crank faster."}v=B.ag("volt|amp|current|power|watt",!0,!1,!1,!1)
if(v.b.test(r))return"Voltage is the push, current is how much charge flows each second. Right now the biggest current is about "+A.h.a7(A.d.cL(w,0,new C.fLF())*1000,0)+" milliamps. Tap a power part to change its volts and watch the current change."
v=B.ag("free|forever|perpetual|infinite",!0,!1,!1,!1)
if(v.b.test(r))return"No machine can make energy from nothing. This design only turns energy that is already around (sunlight, wind or your muscles) into electricity."
if(w.length===0)w="battery"
else{w=A.d.gH(w)
w=$.qS().h(0,w.b).b.toLowerCase()}return d.b+' Ask me about a part, like "what does the '+w+' do?", or "why is it not working?".'},
alP:function alP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fLG:function fLG(){},
fzF:function fzF(){},
fHF:function fHF(d){this.a=d},
fHG:function fHG(){},
fLD:function fLD(d){this.a=d},
fLE:function fLE(d){this.a=d},
fLF:function fLF(){},
X9:function X9(d,e){this.c=d
this.a=e},
bn_:function bn_(d,e,f,g,h){var _=this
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
eiT:function eiT(d){this.a=d},
eiU:function eiU(d,e,f){this.a=d
this.b=e
this.c=f},
eiV:function eiV(d){this.a=d},
ej5:function ej5(d){this.a=d},
ej6:function ej6(d,e){this.a=d
this.b=e},
ej1:function ej1(d){this.a=d},
ej_:function ej_(d,e){this.a=d
this.b=e},
ej0:function ej0(d,e,f){this.a=d
this.b=e
this.c=f},
ej2:function ej2(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
eiY:function eiY(d){this.a=d},
eiZ:function eiZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ej3:function ej3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
eiX:function eiX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ej4:function ej4(d,e){this.a=d
this.b=e},
eiW:function eiW(d,e){this.a=d
this.b=e},
ej9:function ej9(d){this.a=d},
ej8:function ej8(d){this.a=d},
eja:function eja(d){this.a=d},
ej7:function ej7(d){this.a=d},
ejb:function ejb(d,e){this.a=d
this.b=e},
ejc:function ejc(d,e){this.a=d
this.b=e},
ejd:function ejd(d,e){this.a=d
this.b=e},
eje:function eje(d,e){this.a=d
this.b=e},
bD_(d,e,f){var w=null
return B.x(B.a([B.c(d,w,w,w,w,w,w,D.fJy,w,w,w),B.c(e,w,w,w,w,w,w,B.n(w,w,f,w,w,w,w,w,w,w,w,18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p)},
hCn(d,e,f,g){var w=null,v=B.p(24),u=B.M(f.j(0.6),A.r,1)
return B.at(B.r(w,B.x(B.a([B.c(d,w,w,w,w,w,w,B.n(w,w,f,w,w,w,w,w,w,w,w,22,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),A.K,w,w),A.ak,B.c(e,w,w,w,w,w,w,A.B9,A.K,w,w),A.ay,B.bY(A.ha,g,A.bp,w,0,8)],x.p),A.m,w,A.e,A.O,0,A.p),A.f,w,w,new B.q(D.bjL,w,u,v,w,w,A.o),w,w,w,w,A.ag,w,w,w),w,w,w)},
H5:function H5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vy:function vy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Xu:function Xu(d){this.a=d},
aGA:function aGA(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.hj$=h
_.mk$=i
_.fo$=j
_.hk$=k
_.bv$=l
_.ab$=m
_.c=_.a=null},
evi:function evi(){},
evC:function evC(d){this.a=d},
evB:function evB(d,e){this.a=d
this.b=e},
evD:function evD(){},
evE:function evE(){},
evk:function evk(d,e,f){this.a=d
this.b=e
this.c=f},
evj:function evj(d,e){this.a=d
this.b=e},
ev9:function ev9(d){this.a=d},
eva:function eva(d){this.a=d},
evb:function evb(d){this.a=d},
evc:function evc(d){this.a=d},
evd:function evd(d){this.a=d},
eve:function eve(d){this.a=d},
evf:function evf(d){this.a=d},
evg:function evg(d){this.a=d},
evh:function evh(d){this.a=d},
ev7:function ev7(d){this.a=d},
ev8:function ev8(d){this.a=d},
ev6:function ev6(d){this.a=d},
evv:function evv(d,e){this.a=d
this.b=e},
evq:function evq(d){this.a=d},
evr:function evr(d){this.a=d},
evn:function evn(d){this.a=d},
evs:function evs(d){this.a=d},
evm:function evm(d){this.a=d},
evt:function evt(d){this.a=d},
evu:function evu(d){this.a=d},
evl:function evl(d){this.a=d},
evw:function evw(d,e){this.a=d
this.b=e},
evp:function evp(d,e){this.a=d
this.b=e},
evx:function evx(d){this.a=d},
evy:function evy(d){this.a=d},
evz:function evz(d){this.a=d},
evA:function evA(d){this.a=d},
evo:function evo(d){this.a=d},
bjX:function bjX(d,e){this.b=d
this.a=e},
aOw:function aOw(){},
bAA:function bAA(){},
hwU(){var w=$.hwS
return w==null?$.hwS=$.o9().cWA("assets/data/three.min.js"):w},
hwT(){var w=$.hwR
return w==null?$.hwR=C.cPL():w},
cPL(){var w=0,v=B.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$cPL=B.e(function(a0,a1){if(a0===1)return B.f(a1,v)
for(;;)switch(w){case 0:w=3
return B.b($.o9().im(0,"assets/data/body3d.bin"),$async$cPL)
case 3:d=a1
$.hwV=J.eA(A.dH.gaT(d),d.byteOffset,d.byteLength)
t=B.Ty(d)
s=t.getUint32(4,!0)
r=B.a([],x.h)
for(q=x.t,p=8,o=0;o<s;++o){n=p+1
m=t.getUint8(p)
l=B.a([],q)
for(k=0;k<m;++k)l.push(t.getUint8(n+k))
j=B.k9(l,0,null)
p=n+m
n=p+1
i=t.getUint8(p)
l=t.getUint8(n)
h=t.getUint8(n+1)
g=t.getUint8(n+2)
p=n+3
f=t.getUint8(p)
p=p+1+8
e=D.dpn[i]
g=B.b1((l<<16|h<<8|g|4278190080)>>>0)
r.push(new C.a55(j,e,g,f,j==="Hair"||j==="Lips"||j==="Eyes",D.b71))}q=new Float32Array(0)
l=new Float32Array(0)
h=new Int32Array(0)
u=new C.bcU(q,l,h,new Int32Array(0),r)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$cPL,v)},
c7y(){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$c7y=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.ha(B.a([C.hwT(),C.hwU()],x.D),x.K),$async$c7y)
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
return B.i($async$c7y,v)},
aUN:function aUN(d,e,f){this.a=d
this.b=e
this.c=f},
a55:function a55(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=_.f=0
_.y=i},
bcU:function bcU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
VX:function VX(d){this.a=d},
aF8:function aF8(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.hj$=s
_.mk$=t
_.fo$=u
_.hk$=v
_.bv$=w
_.ab$=a0
_.c=_.a=null},
dOl:function dOl(d){this.a=d},
dOk:function dOk(d,e){this.a=d
this.b=e},
dNW:function dNW(d){this.a=d},
dNX:function dNX(d,e){this.a=d
this.b=e},
dNY:function dNY(d){this.a=d},
dNZ:function dNZ(){},
dOm:function dOm(){},
dO_:function dO_(d,e){this.a=d
this.b=e},
dO0:function dO0(d){this.a=d},
dO1:function dO1(){},
dO2:function dO2(d){this.a=d},
dO4:function dO4(d,e){this.a=d
this.b=e},
dO3:function dO3(d){this.a=d},
dNT:function dNT(d,e,f){this.a=d
this.b=e
this.c=f},
dNU:function dNU(d){this.a=d},
dNV:function dNV(d){this.a=d},
dOb:function dOb(d){this.a=d},
dOc:function dOc(d,e){this.a=d
this.b=e},
dOd:function dOd(d,e){this.a=d
this.b=e},
dOe:function dOe(d){this.a=d},
dOa:function dOa(d,e){this.a=d
this.b=e},
dOf:function dOf(d,e){this.a=d
this.b=e},
dO9:function dO9(d,e){this.a=d
this.b=e},
dOg:function dOg(d){this.a=d},
dO8:function dO8(d){this.a=d},
dOh:function dOh(d){this.a=d},
dO7:function dO7(d){this.a=d},
dOi:function dOi(d){this.a=d},
dO6:function dO6(d){this.a=d},
dOj:function dOj(d){this.a=d},
dO5:function dO5(d){this.a=d},
aNE:function aNE(){},
aNF:function aNF(){},
c7z:function c7z(d){var _=this
_.a=d
_.d=_.c=_.b=null},
c7A:function c7A(d,e){this.a=d
this.b=e},
c7B:function c7B(d){this.a=d},
aAx(d,e,f,g,h){return new C.bdF(d,e,f,g,h)},
hdP(d,e,f,g,h,i){return $.i6h.bX(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.cWW(d,e,f,i,g,h))},
yL:function yL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Dj:function Dj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
o_:function o_(d,e,f){this.a=d
this.b=e
this.c=f},
bdF:function bdF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fsO:function fsO(){},
fsP:function fsP(){},
fsQ:function fsQ(){},
fsX:function fsX(){},
fsY:function fsY(){},
fsZ:function fsZ(){},
W3:function W3(d){this.a=d},
aFa:function aFa(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
_.hj$=m
_.mk$=n
_.fo$=o
_.hk$=p
_.bv$=q
_.ab$=r
_.c=_.a=null},
dQ1:function dQ1(d){this.a=d},
dPG:function dPG(d,e){this.a=d
this.b=e},
dPJ:function dPJ(){},
dQ2:function dQ2(){},
dPE:function dPE(d,e){this.a=d
this.b=e},
dPF:function dPF(d,e){this.a=d
this.b=e},
dPK:function dPK(d,e,f){this.a=d
this.b=e
this.c=f},
dPz:function dPz(){},
dPA:function dPA(){},
dPB:function dPB(d){this.a=d},
dPC:function dPC(d,e){this.a=d
this.b=e},
dPD:function dPD(d,e,f){this.a=d
this.b=e
this.c=f},
dPL:function dPL(){},
dPM:function dPM(d,e){this.a=d
this.b=e},
dPN:function dPN(d){this.a=d},
dPI:function dPI(d,e){this.a=d
this.b=e},
dPH:function dPH(d){this.a=d},
dPy:function dPy(d,e,f){this.a=d
this.b=e
this.c=f},
dPW:function dPW(d){this.a=d},
dPV:function dPV(d){this.a=d},
dPX:function dPX(d){this.a=d},
dPU:function dPU(d){this.a=d},
dPS:function dPS(d){this.a=d},
dPT:function dPT(d){this.a=d},
dPR:function dPR(d){this.a=d},
dPO:function dPO(d){this.a=d},
dPQ:function dPQ(d){this.a=d},
dPY:function dPY(d,e){this.a=d
this.b=e},
dPZ:function dPZ(d,e){this.a=d
this.b=e},
dQ_:function dQ_(d){this.a=d},
dPP:function dPP(d){this.a=d},
dQ0:function dQ0(d,e){this.a=d
this.b=e},
bdX:function bdX(d,e){this.b=d
this.a=e},
cWW:function cWW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aNJ:function aNJ(){},
bAl:function bAl(){},
hYd(){return new C.Oz(null)},
Rx(d,e,f,g,h){return new C.bvT(d,e,f,g,h)},
buf(d,e,f){return A.h.D((d-e)/(f-e),0,1)},
hel(d,e){var w=d*0.23
return(d-(3*w+2*d*0.1+w*0.3))/2+e*(w+d*0.1)},
Oz:function Oz(d){this.a=d},
Ln:function Ln(d,e){this.a=d
this.b=e},
Bd:function Bd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aFq:function aFq(d){var _=this
_.d=null
_.e=d
_.f=0
_.c=_.a=null},
dW0:function dW0(d,e){this.a=d
this.b=e},
dW_:function dW_(d){this.a=d},
dW2:function dW2(d,e){this.a=d
this.b=e},
dW1:function dW1(d){this.a=d},
bvT:function bvT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fte:function fte(){},
ftf:function ftf(){},
ftg:function ftg(){},
fth:function fth(){},
fti:function fti(){},
ftj:function ftj(){},
ftk:function ftk(){},
ftl:function ftl(){},
ftm:function ftm(){},
bug:function bug(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
f8b:function f8b(d){this.a=d},
f8a:function f8a(d,e){this.a=d
this.b=e},
f88:function f88(d){this.a=d},
f8c:function f8c(d){this.a=d},
f89:function f89(d,e){this.a=d
this.b=e},
agC:function agC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afr:function afr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Rq:function Rq(d,e,f,g,h,i,j,k,l,m){var _=this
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
bve:function bve(d,e){this.b=d
this.a=e},
buN:function buN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bcA:function bcA(d,e){this.b=d
this.a=e},
aJI:function aJI(d,e){this.c=d
this.a=e},
aJJ:function aJJ(d,e,f){var _=this
_.e=_.d=$
_.f=d
_.z=_.y=_.x=_.w=_.r=$
_.Q=1
_.at=_.as=!0
_.ax=0
_.ay=!1
_.ch=-1
_.dG$=e
_.bh$=f
_.c=_.a=null},
f7S:function f7S(d){this.a=d},
f7R:function f7R(d){this.a=d},
f7H:function f7H(d){this.a=d},
f7I:function f7I(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f7J:function f7J(d){this.a=d},
f7G:function f7G(d,e){this.a=d
this.b=e},
f7K:function f7K(d){this.a=d},
f7Q:function f7Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7P:function f7P(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7N:function f7N(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7M:function f7M(d,e,f){this.a=d
this.b=e
this.c=f},
f7O:function f7O(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f7L:function f7L(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f8_:function f8_(d){this.a=d},
f7Z:function f7Z(d){this.a=d},
f80:function f80(d,e){this.a=d
this.b=e},
f81:function f81(d,e){this.a=d
this.b=e},
f82:function f82(d,e){this.a=d
this.b=e},
f7Y:function f7Y(d,e,f){this.a=d
this.b=e
this.c=f},
f83:function f83(d,e,f){this.a=d
this.b=e
this.c=f},
f7X:function f7X(d){this.a=d},
f7T:function f7T(d){this.a=d},
f84:function f84(d){this.a=d},
f85:function f85(d){this.a=d},
f7W:function f7W(d,e){this.a=d
this.b=e},
f86:function f86(d,e){this.a=d
this.b=e},
f7V:function f7V(d,e){this.a=d
this.b=e},
f87:function f87(d,e){this.a=d
this.b=e},
f7U:function f7U(d,e){this.a=d
this.b=e},
f7E:function f7E(){},
f7F:function f7F(){},
btS:function btS(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bth:function bth(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bdg:function bdg(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
btj:function btj(d,e,f){this.b=d
this.c=e
this.a=f},
bxm:function bxm(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
aPl:function aPl(){},
hE6(d,e,f){var w=Math.max(40,Math.abs(e.a-d.a)*0.5),v=d.Z(0,new B.k(w,0)),u=e.aG(0,new B.k(w,0)),t=1-f,s=3*t
return d.aH(0,t*t*t).Z(0,v.aH(0,s*t*f)).Z(0,u.aH(0,s*f*f)).Z(0,e.aH(0,f*f*f))},
bjW(d,e,f,g,h,i){return $.i6Q.bX(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.dqU(d,e,f,i,g,h))},
a24:function a24(d,e){this.a=d
this.b=e},
qI:function qI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rt:function rt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Dn:function Dn(d,e){this.a=d
this.b=e},
a01:function a01(d,e){this.a=d
this.b=e},
agp:function agp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2g:function a2g(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Dy:function Dy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
adj:function adj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
adB:function adB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
afv:function afv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bjU:function bjU(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
_.ce$=_.bW$=0},
dqY:function dqY(d){this.a=d},
dqZ:function dqZ(d){this.a=d},
dqV:function dqV(d,e){this.a=d
this.b=e},
dqW:function dqW(d){this.a=d},
dqX:function dqX(d){this.a=d},
dr_:function dr_(d){this.a=d},
dr0:function dr0(d){this.a=d},
dr1:function dr1(d){this.a=d},
dr2:function dr2(d){this.a=d},
dr3:function dr3(d){this.a=d},
dr4:function dr4(d){this.a=d},
dr5:function dr5(d){this.a=d},
dr6:function dr6(d){this.a=d},
dr7:function dr7(d){this.a=d},
GT:function GT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Xt:function Xt(d){this.a=d},
aGz:function aGz(d,e,f,g,h,i,j){var _=this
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
_.bv$=i
_.ab$=j
_.c=_.a=null},
euD:function euD(d){this.a=d},
eus:function eus(d){this.a=d},
euu:function euu(){},
euv:function euv(){},
euy:function euy(){},
euz:function euz(d,e,f){this.a=d
this.b=e
this.c=f},
euA:function euA(d){this.a=d},
euB:function euB(d){this.a=d},
euw:function euw(){},
eux:function eux(d){this.a=d},
ev2:function ev2(d){this.a=d},
euC:function euC(){},
euo:function euo(d){this.a=d},
euF:function euF(d){this.a=d},
euE:function euE(d){this.a=d},
euH:function euH(){},
euG:function euG(d,e){this.a=d
this.b=e},
eur:function eur(){},
eup:function eup(d){this.a=d},
euq:function euq(d){this.a=d},
ev0:function ev0(d){this.a=d},
ev_:function ev_(d){this.a=d},
ev1:function ev1(d){this.a=d},
euR:function euR(d,e){this.a=d
this.b=e},
euZ:function euZ(d){this.a=d},
euX:function euX(d){this.a=d},
euY:function euY(d){this.a=d},
euW:function euW(d){this.a=d},
euV:function euV(d){this.a=d},
euS:function euS(d){this.a=d},
euT:function euT(d){this.a=d},
euU:function euU(d){this.a=d},
eut:function eut(){},
euN:function euN(d){this.a=d},
euO:function euO(d){this.a=d},
euM:function euM(d){this.a=d},
euP:function euP(d){this.a=d},
euL:function euL(d){this.a=d},
euQ:function euQ(d){this.a=d},
euK:function euK(d){this.a=d},
euJ:function euJ(d){this.a=d},
euI:function euI(d,e){this.a=d
this.b=e},
bjV:function bjV(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
dqU:function dqU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aOu:function aOu(){},
hJF(d,e,f){var w,v,u=f.b
if(!(u===1&&f.d===0&&d.a<e.a))w=u===0&&f.d===1&&e.a<d.a
else w=!0
v=w?10:34+d.aG(0,e).gcC()*0.1
return new B.k((d.a+e.a)/2,Math.max(d.b,e.b)+v)},
hnW(){var w=B.a([],x.bz),v=B.a([],x.bL),u=B.a([],x.fQ)
return new C.a6c(w,v,u,A.d6,B.S(x.N,x.y))},
hRP(d,e,f){var w=d.c,v=e===0?-1:1
return new B.k(w*f.a+v*C.hnX(d),d.d*f.b)},
hnX(d){return 42+(D.mp.am(0,d.b)?(d.ch-1)*38:0)},
iaS(d){var w,v,u,t,s
if(d.B(0,$.hzJ))return $.hMM()
w=B.a([],x.n)
for(v=d.a,u=d.b,t=12;t<v;t+=24)for(s=12;s<u;s+=24){w.push(t)
w.push(s)}$.hzJ=d
return $.iaT=new Float32Array(B.c8(w))},
el:function el(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
u4:function u4(d,e,f,g){var _=this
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
abY:function abY(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ad5:function ad5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a6c:function a6c(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.d=_.c=0
_.e=null
_.f=f
_.r=g
_.x=_.w=0
_.y=h},
bQG:function bQG(){},
bQR:function bQR(d){this.a=d},
bQM:function bQM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQS:function bQS(d){this.a=d},
bQT:function bQT(d){this.a=d},
bQV:function bQV(d){this.a=d},
bQW:function bQW(d){this.a=d},
bQU:function bQU(d){this.a=d},
bQX:function bQX(d,e,f){this.a=d
this.b=e
this.c=f},
bQY:function bQY(d){this.a=d},
bQI:function bQI(d){this.a=d},
bQJ:function bQJ(d){this.a=d},
bQH:function bQH(d){this.a=d},
bQK:function bQK(d,e,f){this.a=d
this.b=e
this.c=f},
bQL:function bQL(d){this.a=d},
bQF:function bQF(d){this.a=d},
bQZ:function bQZ(d,e){this.a=d
this.b=e},
bQN:function bQN(d,e){this.a=d
this.b=e},
bQQ:function bQQ(d){this.a=d},
bQP:function bQP(d){this.a=d},
bQO:function bQO(d){this.a=d},
aky:function aky(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
bL_:function bL_(){},
bL0:function bL0(){},
bKZ:function bKZ(){},
nc:function nc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cuy:function cuy(d){this.a=d},
ivu(d3,d4,d5,d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null,c7=d4.fx>0&&!d4.x,c8=new C.fYA(),c9=new C.fYC(),d0=new C.fYD(),d1=new C.fYB(),d2=d4.b
switch(d2){case"fridge":w=d0.$4(-16,-28,32,54)
d3.ap(w,d1.$3(new B.a1(w.a,w.b,w.c,w.d),A.cm,A.bQ))
d3.ag(D.eCZ,D.ezW,c9.$2(A.dS,1.4))
d3.ag(D.ezB,D.ezz,c9.$2(A.bx,2.4))
d3.ag(D.ezC,Z.aNB,c9.$2(A.bx,2.4))
if(c7){d2=c8.$1(A.fD.j(0.5))
d2.y=A.Hx
d3.O(D.ezh,14,d2)
for(d2=d5*0.6,v=0;v<3;++v){u=A.h.F(d2+v/3,1)
d6.$5(d3,"\u2744",new B.k(-12+v*9,4+u*16),A.c.j(1-u),9)}}return!0
case"washer":d3.ap(d0.$4(-22,-26,44,50),d1.$3(D.aTX,A.aQ,A.cI))
d3.O(A.cZ,16,c8.$1(A.bx))
d3.O(A.cZ,13,c8.$1(c7?A.aI.j(0.85):A.a_))
if(c7){d2=d3.c
J.bq(d2.save())
d2.translate(0,4)
d3.jL(0,d4.y*0.6)
for(v=0;v<3;++v){t=v*2.09
d3.ag(A.J,new B.k(Math.cos(t)*11,Math.sin(t)*11),c9.$2(A.af,3))}d2.restore()
for(d2=d5*0.8,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.O(new B.k(Math.sin(v*2+d5)*9,4-u*12),1.6+u*2,c8.$1(A.c.j(0.8*(1-u))))}}d3.O(D.eCR,2.4,c8.$1(c7?A.bn:A.ao))
d3.O(D.aOe,2.4,c8.$1(A.ao))
return!0
case"blender":d3.ap(d0.$5(-14,14,28,12,4),c8.$1(A.cS))
d2=$.T().r
t=x.v
s=new B.aG(d2,A.ai,c6,c6,B.a([],t))
s.E(new B.b0(-16,-26))
s.E(new B.aq(16,-26))
s.E(new B.aq(12,14))
s.E(new B.aq(-12,14))
s.E(new B.by())
d3.ae(s,c8.$1(A.fD.j(0.35)))
if(c7){d2=new B.aG(d2,A.ai,c6,c6,B.a([],t))
d2.E(new B.b0(-14,-10))
d2.E(new B.aq(14,-10))
d2.E(new B.aq(12,14))
d2.E(new B.aq(-12,14))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.aA.j(0.7)))}d3.ae(s,c9.$2(A.af,1.6))
d2=d3.c
J.bq(d2.save())
d2.translate(0,10)
d3.jL(0,d4.y)
d3.ag(D.a9J,D.aNY,c9.$2(A.bO,3))
d2.restore()
if(c7)for(d2=d5*9,t=d5*1.6,v=0;v<3;++v)d3.O(new B.k(Math.sin(d2+v*2)*9,-10-A.h.F(t+v*0.33,1)*12),2.4,c8.$1(A.f3))
return!0
case"drone":d3.ap(d0.$5(-10,-4,20,10,4),c8.$1(A.aM))
d3.O(A.h6,3,c8.$1(c7?A.bn:A.ao))
r=c7?-3+Math.sin(d5*4)*2:4
for(d2=d3.c,t=-4+r,q=-6+r,p=0;p<2;++p){o=F.a71[p]
d3.ag(new B.k(o*0.4,1),new B.k(o,t),c9.$2(A.bx,3))
J.bq(d2.save())
d2.translate(o,q)
d3.ag(D.eCI,D.ezG,c9.$2(A.c.j(c7?0.35:0.9),3))
if(c7)d3.c3(B.bX(A.J,6,24+Math.sin(d4.y*3)*4),c8.$1(A.c.j(0.25)))
d2.restore()}return!0
case"drill":w=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
w.E(new B.b0(-24,-12))
w.E(new B.aq(10,-12))
w.E(new B.aq(10,2))
w.E(new B.aq(-2,2))
w.E(new B.aq(-6,22))
w.E(new B.aq(-16,22))
w.E(new B.aq(-14,2))
w.E(new B.aq(-24,2))
w.E(new B.by())
d3.ae(w,d1.$3(D.fpZ,A.aW,A.de))
d3.aE(D.fp5,c8.$1(A.cV))
d2=d3.c
J.bq(d2.save())
d2.translate(18,-5)
d3.jL(0,d4.y*2)
d3.ag(A.J,D.ezN,c9.$2(A.bO,2.4))
d3.ag(A.a9E,D.ezM,c9.$2(A.hL,1))
d2.restore()
if(c7)for(d2=d5*3,t=d5*20,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.O(new B.k(34+u*6,-5+Math.sin(v*3+t)*6*u),1.4,c8.$1(A.eL.j(1-u)))}return!0
case"torch":if(c7){v=A.h.D(0.5+0.12*(Math.abs(d4.dy)-2),0.5,1)
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(16,-6))
d2.E(new B.aq(52,-26))
d2.E(new B.aq(52,18))
d2.E(new B.aq(16,4))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.bN.j(0.35*v)))}d3.ap(d0.$5(-26,-6,30,12,3),d1.$3(D.fq4,A.br,A.cq))
n=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
n.E(new B.b0(4,-6))
n.E(new B.aq(18,-12))
n.E(new B.aq(18,12))
n.E(new B.aq(4,6))
n.E(new B.by())
d3.ae(n,c8.$1(A.cS))
d3.O(D.ezS,7,c8.$1(c7?A.c:A.cV))
return!0
case"neon":d3.ap(d0.$5(-30,-14,60,28,6),c8.$1(N.mT))
if(c7)m=d4.ax>0.5||A.n.F(A.h.bb(d5*17),3)!==0
else m=!1
l=m?A.ca:D.bu7
if(m){d2=d0.$5(-28,-12,56,24,6)
t=c8.$1(A.ca.j(0.35))
t.y=A.mW
d3.ap(d2,t)}d3.ap(d0.$5(-27,-11,54,22,5),c9.$2(l,2.2))
d6.$5(d3,"OPEN",D.eD4,l,17)
return!0
case"microwave":d3.ap(d0.$4(-30,-18,60,38),d1.$3(D.fqb,A.bO,A.br))
d2=d0.$5(-26,-14,38,30,3)
d3.ap(d2,c8.$1(c7?A.bN.j(0.75):A.aD))
if(c7){d2=d3.c
J.bq(d2.save())
d2.translate(-7,8)
d3.jL(0,d4.y*0.5)
d3.c3(B.bX(A.J,7,22),c8.$1(A.de))
d2.restore()}d3.ap(d0.$5(15,-14,12,12,2),c8.$1(N.mT))
if(c7)d6.$5(d3,"0:"+A.a.b3(A.n.v(59-A.n.F(A.h.bb(d5),60)),2,"0"),D.ezT,A.be,6.5)
d3.O(D.eA6,4,c8.$1(A.cV))
return!0
case"doorbell":d3.ap(d0.$5(-16,-26,32,52,8),c8.$1(A.bo))
d3.O(A.K6,10,c8.$1(c7?A.bv:A.bx))
d2=d3.c
J.bq(d2.save())
d2.translate(0,-8)
d3.jL(0,c7?Math.sin(d5*16)*0.45:0)
d6.$5(d3,"\ud83d\udd14",D.eDN,A.c,16)
d2.restore()
d3.O(A.kA,6,c8.$1(A.dv))
d3.O(A.kA,6,c9.$2(A.c,1.6))
if(c7)for(d2=d5*14,v=1;v<=2;++v)d3.cT(B.c0(A.K6,14+v*6+A.h.F(d2,6)),-0.9,1.8,!1,c9.$2(A.bv.j(0.9-v*0.3),1.8))
return!0
case"camera":d3.ag(D.eD3,D.eDG,c9.$2(A.bx,4))
d2=d3.c
J.bq(d2.save())
d3.jL(0,c7?Math.sin(d5*0.9)*0.18:0)
d3.ap(d0.$5(-24,-14,46,22,5),d1.$3(D.fq_,A.bO,A.ao))
d3.O(D.aNF,8,c8.$1(A.aD))
d3.O(D.aNF,4.5,c8.$1(c7?A.aI:A.cq))
d3.O(D.eD1,2.2,c8.$1(c7&&A.n.F(A.h.bb(d5*1.6),2)===0?A.aA:A.kl))
d2.restore()
if(c7)d6.$5(d3,"REC",D.eDb,A.aA,9)
return!0
case"console":d3.ap(d0.$5(-28,-22,56,44,8),d1.$3(D.fq7,A.ic,A.fK))
d3.ap(d0.$5(-20,-17,40,22,3),c8.$1(A.dQ))
if(c7){d2=d5*2.3
d3.O(new B.k(Math.sin(d2)*14,-6+Math.cos(d5*3.1)*6),2.6,c8.$1(A.c))
t=-9+Math.sin(d2+0.4)*6
d3.aE(new B.a1(-18,t,-15.6,t+8),c8.$1(A.be))
d2=-9+Math.sin(d2-0.4)*6
d3.aE(new B.a1(15.6,d2,18,d2+8),c8.$1(A.ca))}d3.O(D.eCX,4,c8.$1(A.b9))
d3.O(D.ezO,2.4,c8.$1(A.aA))
d3.O(D.eA4,2.4,c8.$1(A.bn))
return!0
case"heartmon":d3.ap(d0.$5(-30,-22,60,44,6),c8.$1(A.aD))
d3.ap(d0.$5(-26,-18,52,28,3),c8.$1(A.dQ))
if(c7){d2=$.T()
t=B.a([],x.v)
k=new B.aG(d2.r,A.ai,c6,c6,t)
for(d2=d5*0.5,o=-25;o<=25;++o){u=A.h.F((o+25)/50-d2,1)
if(u<0.1)j=Math.sin(u/0.1*3.141592653589793)*-1
else if(u<0.14)j=0.6
else{q=u<0.2?-0.4:0
j=q}i=-4+j*11
if(o===-25){q=new B.b0(o,i)
t.push(q)
h=k.f
if(h!=null)q.ai(h)
k.aa()}else{q=new B.aq(o,i)
t.push(q)
h=k.f
if(h!=null)q.ai(h)
k.aa()}}d3.ae(k,c9.$2(A.be,1.8))
d6.$5(d3,"72",D.ezP,A.hI,11)
d2=d5*9
d6.$5(d3,"\u2665",D.eDg,A.hI.j((Math.sin(d2)+1.4)/2.4),9+Math.sin(d2)*1.2)}d3.O(D.eD6,3,c8.$1(c7?A.bn:A.bx))
return!0
case"aquarium":d2=d0.$5(-26,-20,52,40,4)
d3.ap(d2,c8.$1(A.cD.j(c7?0.5:0.3)))
d3.ap(d0.$5(-26,-20,52,40,4),c9.$2(A.af,1.6))
d3.aE(D.fq1,c8.$1(F.wr))
if(c7){d2=d5*1.1
t=Math.sin(d2)
q=d3.c
J.bq(q.save())
q.translate(t*14,-2+Math.sin(d5*2)*3)
if(Math.cos(d2)<0)d3.nT(0,-1,1)
d3.c3(B.bX(A.J,8,14),c8.$1(A.cR))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,0))
d2.E(new B.aq(-12,-4))
d2.E(new B.aq(-12,4))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.ch))
d3.O(D.eAR,1.2,c8.$1(A.w))
q.restore()
for(d2=d5*0.7,v=0;v<5;++v){u=A.h.F(d2+v*0.2,1)
d3.O(new B.k(-18+Math.sin(u*8+v)*2,13-u*30),1.4+A.n.F(v,2),c9.$2(A.af,1))}}return!0
case"lighthouse":d2=$.T().r
t=x.v
g=new B.aG(d2,A.ai,c6,c6,B.a([],t))
g.E(new B.b0(-9,22))
g.E(new B.aq(-5,-16))
g.E(new B.aq(5,-16))
g.E(new B.aq(9,22))
g.E(new B.by())
d3.ae(g,d1.$3(D.fqC,A.c,A.bB))
d3.aE(D.fqy,c8.$1(c7?A.eL:A.bx))
q=new B.aG(d2,A.ai,c6,c6,B.a([],t))
q.E(new B.b0(-7,-22))
q.E(new B.aq(0,-29))
q.E(new B.aq(7,-22))
q.E(new B.by())
d3.ae(q,c8.$1(A.eE))
if(c7){f=Math.sin(d4.y*0.3)
d2=new B.aG(d2,A.ai,c6,c6,B.a([],t))
d2.E(new B.b0(0,-19))
t=f*34
d2.E(new B.aq(t,-26))
d2.E(new B.aq(t,-12))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.eL.j(0.45)))
d2=c8.$1(A.eL.j(0.35))
d2.y=A.Hx
d3.O(D.ezi,14,d2)}return!0
case"discoball":d3.ag(D.ezk,O.aNw,c9.$2(A.cV,1.4))
d3.O(A.J,16,d1.$3(D.fpM,A.aQ,A.ao))
for(v=0;v<8;++v){d2=-12+v*3.4
d3.ag(new B.k(-16,d2),new B.k(16,d2),c9.$2(A.dK,0.7))}for(v=0;v<5;++v){f=d4.y*0.5+v*1.26
d3.ag(new B.k(Math.cos(f)*16*0.3,Math.sin(f)*16*0.3),new B.k(Math.cos(f)*16,0),c9.$2(A.dK,0.7))}if(c7)for(d2=d5*2,t=d5*9,v=0;v<10;++v){f=d2+v*0.63
e=22+A.n.F(v,3)*6
d3.O(new B.k(Math.cos(f)*e,Math.sin(f)*e*0.8),1.8,c8.$1(D.dqv[A.n.F(v,4)].j(0.5+0.5*Math.sin(t+v))))}return!0
case"robot":d3.ap(d0.$5(-14,-4,28,24,5),d1.$3(D.fpJ,A.cI,A.ao))
d3.ap(d0.$5(-12,-26,24,20,5),d1.$3(D.fpB,A.bo,A.bQ))
d3.ag(H.aNy,D.ezm,c9.$2(A.bx,1.6))
d3.O(D.ezn,2.2,c8.$1(c7?A.aA:A.bx))
d=c7&&A.h.F(d5*0.8,1)>0.08
for(p=0;p<2;++p){o=F.a73[p]
if(c7)d2=d?A.bc:A.ez
else d2=A.cq
d3.O(new B.k(o,-17),3.2,c8.$1(d2))}d2=d3.c
J.bq(d2.save())
d2.translate(14,0)
d3.jL(0,c7?-0.6+Math.sin(d5*5)*0.6:0.3)
d3.ag(A.J,D.a9z,c9.$2(A.bQ,4))
d2.restore()
d3.ag(D.eCP,D.eD9,c9.$2(A.bQ,4))
d3.aE(D.fqx,c8.$1(c7?A.bc.j(0.7):A.aM))
return!0
case"toaster":a0=c7?Math.min(1,d4.ax/3):0
for(d2=-4-a0*14,p=0;p<2;++p){t=d0.$5(D.aEc[p]+1,d2,10,14,2)
q=B.ap(A.bN,A.de,a0)
q.toString
d3.ap(t,c8.$1(q))}d3.ap(d0.$5(-24,-6,48,26,8),d1.$3(D.fq0,A.bO,A.br))
for(p=0;p<2;++p){o=D.aEc[p]
d2=d0.$5(o,-5,12,5,2)
d3.ap(d2,c8.$1(c7?A.fB:A.aD))
if(c7){d2=d0.$5(o,-5,12,5,2)
t=c8.$1(A.cR.j(0.5))
t.y=M.pA
d3.ap(d2,t)}}d3.ag(D.eAe,D.eAz,c9.$2(A.aD,3))
return!0
case"ledstrip":d3.ap(d0.$5(-34,-4,68,10,4),c8.$1(A.cq))
for(d2=d5*90,v=0;v<9;++v){a1=A.h.F(d2+v*40,360)
l=c7?new Aw.pC(1,a1,0.8,1).jx():A.cS
if(c7){t=c8.$1(l.j(0.45))
t.y=M.pA
d3.O(new B.k(-30+v*7.5,1),7,t)}d3.O(new B.k(-30+v*7.5,1),2.6,c8.$1(l))}d3.ap(d0.$5(-40,-2,6,6,1),c8.$1(A.cV))
return!0
case"pump":d3.ap(d0.$5(-16,-2,32,22,6),d1.$3(D.fpS,A.cD,A.Gk))
d3.O(D.eDj,8,c8.$1(A.rT))
d2=d3.c
J.bq(d2.save())
d2.translate(-2,9)
d3.jL(0,d4.y)
for(v=0;v<3;++v){t=v*2.09
d3.ag(A.J,new B.k(Math.cos(t)*7,Math.sin(t)*7),c9.$2(A.fD,2.4))}d2.restore()
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(16,6))
d2.E(new B.aq(26,6))
d2.E(new B.aq(26,-20))
d2.E(new B.aq(10,-20))
d3.ae(d2,c9.$2(A.bQ,4))
if(c7){for(d2=d5*0.9,v=0;v<5;++v)d3.O(new B.k(26,6-A.h.F(d2+v*0.2,1)*26),2.2,c8.$1(A.hf))
d3.O(D.eBu,3.2,c8.$1(A.hf.j(0.7)))}return!0
case"hairdryer":d2=d3.c
J.bq(d2.save())
d3.jL(0,-0.15)
d3.ap(d0.$5(-26,-14,40,22,10),d1.$3(D.fq2,A.i_,A.wt))
d3.ap(d0.$5(14,-10,12,14,3),c8.$1(A.cq))
d3.ap(d0.$5(-10,6,12,22,4),c8.$1(A.cS))
d2.restore()
if(c7){for(d2=d5*3,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
t=u*18
q=-10+v*5
d3.ag(new B.k(24+t,q),new B.k(32+t,q),c9.$2(A.c.j(1-u),1.8))}d2=c8.$1(A.cR.j(0.4))
d2.y=M.pA
d3.O(D.eA5,8,d2)}return!0
case"headphones":d3.cT(B.bX(A.dU,44,44),3.141592653589793,3.141592653589793,!1,c9.$2(A.bx,4))
for(d2=d5*12,p=0;p<2;++p){o=F.TF[p]
t=o-7
d3.ap(d0.$5(t,0,14,20,6),d1.$3(new B.a1(t,0,t+14,20),A.bj,A.mN))
if(c7)for(t=o<0,v=1;v<=2;++v){q=B.c0(new B.k(o,10),10+v*5+A.h.F(d2,5))
h=t?2.2:-0.9
d3.cT(q,h,1.6,!1,c9.$2(A.eW.j(0.9-v*0.3),1.6))}}if(c7)d6.$5(d3,"\u266a",new B.k(-4,-8-A.h.F(d5*14,8)),A.kI,12)
return!0
case"smartwatch":d3.ap(d0.$5(-8,-30,16,14,3),c8.$1(A.cq))
d3.ap(d0.$5(-8,14,16,14,3),c8.$1(A.cq))
d3.ap(d0.$5(-14,-17,28,32,8),d1.$3(D.fpG,A.cV,A.cS))
d3.ap(d0.$5(-11,-14,22,26,6),c8.$1(A.dQ))
if(c7){a2=new B.Y(Date.now(),0,!1)
d6.$5(d3,A.a.b3(A.n.v(B.d5(a2)),2,"0")+":"+A.a.b3(A.n.v(B.fI(a2)),2,"0"),D.ezt,A.be,9.5)
j=(Math.sin(d5*9)+1)/2
d2=B.ap(A.G_,A.hI,j)
d2.toString
d6.$5(d3,"\u2665",new B.k(-8,1),d2,8+j*2)
d6.$5(d3,""+(70+A.n.F(A.h.bb(d5*2),6)),A.dU,A.c,7)}return!0
case"tablet":d3.ap(d0.$5(-30,-22,60,44,6),c8.$1(N.mT))
d3.ap(d0.$5(-30,-22,60,44,6),c9.$2(A.bQ,1.6))
a3=d0.$5(-27,-19,54,38,3)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(a3),$.mx(),!0)
d2.translate(-27,-19)
K.Ml(d3,D.fwX,d5,!1,c6,c6)
d2.restore()}else d3.ap(a3,c8.$1(D.wy))
return!0
case"buck":a4=d0.$5(-26,-22,52,42,5)
d3.ap(a4,d1.$3(new B.a1(a4.a,a4.b,a4.c,a4.d),A.dY,A.di))
d3.ap(a4,c9.$2(A.aY,1.2))
d3.O(D.aO6,9,c8.$1(A.aD))
d3.O(D.aO6,6,c9.$2(A.de,2))
d3.ap(d0.$5(4,-2,14,10,2),c8.$1(A.aD))
d3.ap(d0.$5(-22,-19,44,12,2),c8.$1(A.dQ))
d2=A.h.a7(d4.db,1)
t=A.h.a7(c7?d4.dx:d4.e,1)
q=c7?A.be:A.ao
d6.$5(d3,d2+"\u2192"+t+"V",D.eBF,q,8.2)
d3.O(D.ezX,2.4,c8.$1(c7?A.bn:A.aM))
d6.$5(d3,"IN",D.eDa,A.af,6)
d6.$5(d3,"OUT",D.eBk,A.af,6)
return!0
case"regulator":a5=c7?A.h.D(d4.cy*Math.abs(d4.fr)/2.5,0,1):0
d2=d0.$5(-14,-26,28,22,3)
t=B.ap(A.bQ,A.aA,a5)
t.toString
d3.ap(d2,c8.$1(t))
d3.O(H.a9x,3,c8.$1(A.aM))
d3.ap(d0.$5(-12,-4,24,18,3),d1.$3(D.fpC,A.cS,A.i8))
d6.$5(d3,"7805",D.a9J,A.af,8)
for(p=0;p<3;++p){d2=D.dxC[p]-1
d3.aE(new B.a1(d2,14,d2+2,22),c8.$1(A.e1))}if(a5>0.2)for(d2=d5*0.9,v=0;v<3;++v){u=A.h.F(d2+v*0.33,1)
d3.O(new B.k(-6+v*6,-28-u*12),2+u*2,c8.$1(A.c.j(0.5*(1-u))))}d6.$5(d3,"5V",D.eDJ,A.bq,9)
return!0
case"diode":d3.ag(D.aOc,D.aNS,c9.$2(A.e1,2.4))
d3.ap(d0.$5(-14,-7,28,14,6),c8.$1(A.av.j(0.85)))
d3.aE(D.fpj,c8.$1(A.bq))
if(c7){d2=d0.$5(-14,-7,28,14,6)
t=c8.$1(A.eL.j(0.4))
t.y=A.kS
d3.ap(d2,t)}d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-8,-4))
d2.E(new B.aq(-8,4))
d2.E(new B.aq(-1,0))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.b9))
d6.$5(d3,"one way",D.eD_,A.aF,8)
return!0
case"ldr":d3.ag(D.aOc,D.a9J,c9.$2(A.e1,2.4))
d3.ag(D.aNY,D.aNS,c9.$2(A.e1,2.4))
d3.O(A.J,12,c8.$1(A.de))
d3.O(A.J,12,c9.$2(A.uz,1.6))
d2=$.T()
t=B.a([],x.v)
a6=new B.aG(d2.r,A.ai,c6,c6,t)
a6.E(new B.b0(-8,-6))
for(v=0;v<5;++v){d2=(v&1)===0?8:-8
d2=new B.aq(d2,-6+v*3)
t.push(d2)
q=a6.f
if(q!=null)d2.ai(q)
a6.aa()}d3.ae(a6,c9.$2(A.bN,1.4))
d2=B.ap(A.bx,A.eL,d4.f)
d2.toString
d6.$5(d3,"\u2600",new B.k(-6,-26),d2,14)
d6.$5(d3,""+A.h.R(20+980*(1-d4.f))+"\u03a9",D.eCQ,A.af,8.5)
return!0
case"lgtv":case"sonytv":case"appletv":case"bangtv":switch(d2){case"lgtv":t=A.eu
break
case"sonytv":t=A.G2
break
case"appletv":t=A.e1
break
default:t=F.BT
break}a7=d2==="lgtv"||d2==="appletv"
d3.ap(d0.$5(-36,-24,72,46,6),c8.$1(t))
t=a7?-35:-33
q=a7?-23:-21
h=a7?70:66
a3=d0.$5(t,q,h,a7?40:38,3)
t=a3.a
q=a3.b
if(c7){h=d3.c
J.bq(h.save())
h.clipRRect(B.mR(a3),$.mx(),!0)
h.translate(t,q)
K.fYQ(d3,new B.au(a3.c-t,a3.d-q),d4.at,d5,d4.ax,-1,c6,c6)
h.restore()
d3.O(D.eAC,1.6,c8.$1(A.be))}else{d3.ap(a3,c8.$1(D.wy))
h=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
h.E(new B.b0(t,q))
h.E(new B.aq(t+24,q))
h.E(new B.aq(t,q+22))
h.E(new B.by())
d3.ae(h,c8.$1(A.c.j(0.05)))}if(d2==="appletv"){d2=d3.c
J.bq(d2.save())
d2.translate(0,19.6)
d3.bS(0,3.7)
d2.translate(-0.5,-0.55)
d3.ae(K.hFR(),c8.$1(A.cw))
d2.restore()}else{switch(d2){case"lgtv":d2=F.aTx
break
case"sonytv":d2=F.aTl
break
default:d2=F.aTn
break}a8=B.h9(c6,A.cM,c6,c6,c6,B.cY(c6,c6,c6,c6,c6,c6,c6,c6,c6,B.n(c6,c6,d2.b,c6,c6,c6,c6,c6,c6,c6,c6,3.6,c6,c6,A.F,c6,1,!0,c6,0.25,c6,c6,c6,c6,c6,c6),d2.a),A.a8,A.cg,c6,A.e4,A.ci)
a8.f3()
d2=a8.b
t=d2.c
d2=d2.a.c
a8.a2(d3,new B.k(-t/2,19.6-d2.gb2(d2)/2))}return!0
case"iphonefold":case"galaxy":case"zfold":case"pixel":case"xiaomi":case"huawei":case"oppo":case"honor":case"vivo":a9=D.mp.h(0,d2)
b0=a9.b===D.AT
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
d3.ap(w,d1.$3(new B.a1(h,b3,b4,b5),b7,b6))
a3=d0.$5(t+2,q,b1-4,b2-4,3.5)
if(c7){t=d3.c
J.bq(t.save())
t.clipRRect(B.mR(a3),$.mx(),!0)
q=a3.a
h=a3.b
t.translate(q,h)
K.Ml(d3,new B.au(a3.c-q,a3.d-h),d5,!1,c6,c6)
t.restore()}else d3.ap(a3,c8.$1(D.wy))
if(b0){t=a3.b
q=a3.d
d3.ag(new B.k(0,t),new B.k(0,q),c9.$2(A.w.j(c7?0.45:0.7),0.9))}if(d2==="iphonefold"||d2==="huawei")d3.ap(d0.$5(-4,a3.b+1.2,8,2.6,1.3),c8.$1(A.w))
else{d2=b0?b1/2-7:0
d3.O(new B.k(d2,a3.b+3),1.3,c8.$1(A.w))}return!0
case"ereader":d3.ap(d0.$5(-17,-28,34,52,4),c8.$1(A.cS))
d3.ap(d0.$5(-14.5,-25.5,29,45,2),c8.$1(A.bO))
if(c7){d6.$5(d3,"NGMY",D.eDQ,A.aD,9)
for(v=0;v<9;++v){d2=-9+v*3.6
t=A.n.F(v,4)===3?14:22
d3.aE(new B.a1(-11,d2,-11+t,d2+1.4),c8.$1(A.br))}d3.O(A.a9v,1.6,c8.$1(A.aD))}return!0
case"laptop":d3.ap(d0.$5(-30,-28,60,42,4),d1.$3(D.fqc,A.cI,A.br))
b8=d0.$5(-27,-25,54,34,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(b8),$.mx(),!0)
t=b8.a
q=b8.b
d2.translate(t,q)
K.Ml(d3,new B.au(b8.c-t,b8.d-q),d5,!1,c6,c6)
d2.restore()}else d3.ap(b8,c8.$1(D.wy))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-38,16))
d2.E(new B.aq(38,16))
d2.E(new B.aq(34,21))
d2.E(new B.aq(-34,21))
d2.E(new B.by())
d3.ae(d2,c8.$1(D.ajD))
d3.ap(d0.$5(-7,16,14,2,1),c8.$1(A.br))
return!0
case"imac":d3.ap(d0.$5(-32,-28,64,46,5),d1.$3(D.fqg,A.cm,A.cI))
b9=d0.$5(-29,-25,58,33,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(b9),$.mx(),!0)
t=b9.a
q=b9.b
d2.translate(t,q)
K.Ml(d3,new B.au(b9.c-t,b9.d-q),d5,!1,c6,c6)
d2.restore()}else d3.ap(b9,c8.$1(D.wy))
d3.O(D.ez5,2,c8.$1(A.bQ))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,18))
d2.E(new B.aq(6,18))
d2.E(new B.aq(10,26))
d2.E(new B.aq(-10,26))
d2.E(new B.by())
d3.ae(d2,c8.$1(D.ajD))
return!0
case"monitor":d3.ap(d0.$5(-34,-28,68,40,3),c8.$1(A.eu))
c0=d0.$5(-32,-26,64,36,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(c0),$.mx(),!0)
t=c0.a
q=c0.b
d2.translate(t,q)
K.Ml(d3,new B.au(c0.c-t,c0.d-q),d5,!1,c6,c6)
d2.restore()}else d3.ap(c0,c8.$1(D.wy))
d3.aE(D.fqn,c8.$1(A.br))
d3.ap(d0.$5(-14,22,28,3.5,1.5),c8.$1(A.cV))
return!0
case"projector":if(c7){d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(14,4))
d2.E(new B.aq(-32,-42))
d2.E(new B.aq(34,-42))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.eL.j(0.16)))
c1=d0.$5(-32,-46,66,26,2)
d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(c1),$.mx(),!0)
t=c1.a
q=c1.b
d2.translate(t,q)
K.Ml(d3,new B.au(c1.c-t,c1.d-q),d5,!1,c6,c6)
d2.restore()}d3.ap(d0.$5(-26,-4,52,24,6),d1.$3(D.fq3,A.j_,A.cV))
d3.O(D.aND,7,c8.$1(A.aD))
d3.O(D.aND,4,c8.$1(c7?A.eL:A.cq))
for(v=0;v<4;++v){d2=-20+v*4
d3.ag(new B.k(d2,2),new B.k(d2,14),c9.$2(A.dK,1))}return!0
case"carscreen":d3.ap(d0.$5(-34,-10,68,32,12),c8.$1(A.aD))
c2=d0.$5(-30,-20,60,28,8)
d3.ap(c2,c8.$1(N.mT))
d3.ap(c2,c9.$2(A.bx,1.2))
if(c7){c3=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
c3.E(new B.b0(-26,4))
c3.E(new B.cs(-10,-14+Math.sin(d5)*3,6,-6))
c3.E(new B.aq(22,-16))
d3.ae(c3,c9.$2(A.aI,2.2))
d2=A.h.F(d5*6,48)
d3.O(new B.k(-26+d2,4-d2*0.1),2.4,c8.$1(A.be))
d6.$5(d3,""+(88+A.n.F(A.h.bb(d5*2),5)),H.aNX,A.c,10)
d6.$5(d3,"km/h",D.eBs,A.aF,5)}return!0
case"vision":c4=d0.$5(-32,-14,64,28,13)
d3.ap(c4,d1.$3(new B.a1(c4.a,c4.b,c4.c,c4.d),A.cV,A.cS))
c5=d0.$5(-29,-11,58,22,10)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(c5),$.mx(),!0)
t=c5.a
q=c5.b
d2.translate(t,q)
K.Ml(d3,new B.au(c5.c-t,c5.d-q),d5,!1,c6,c6)
d2.restore()
d2=c8.$1(A.bj.j(0.2))
d2.y=A.mW
d3.O(A.J,26,d2)}else d3.ap(c5,c8.$1(A.a_))
d3.ag(D.eDq,D.eDv,c9.$2(A.br,4))
d3.ag(D.eAE,D.eAU,c9.$2(A.br,4))
return!0}return!1},
fYA:function fYA(){},
fYC:function fYC(){},
fYD:function fYD(){},
fYB:function fYB(){},
hmL(d,e,f,g){return new C.akw(d,g,f,e)},
GD(d,e,f){return new C.bdG(d,e,f)},
akw:function akw(d,e,f,g){var _=this
_.c=d
_.d=e
_.w=f
_.a=g},
akx:function akx(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.hj$=i
_.mk$=j
_.fo$=k
_.hk$=l
_.bv$=m
_.ab$=n
_.c=_.a=null},
bKC:function bKC(d,e){this.a=d
this.b=e},
bKD:function bKD(d){this.a=d},
bKB:function bKB(d){this.a=d},
bKE:function bKE(){},
bKF:function bKF(d){this.a=d},
bKG:function bKG(d,e,f){this.a=d
this.b=e
this.c=f},
bKA:function bKA(d,e){this.a=d
this.b=e},
bKx:function bKx(d,e){this.a=d
this.b=e},
bKy:function bKy(d,e,f){this.a=d
this.b=e
this.c=f},
bKr:function bKr(d,e){this.a=d
this.b=e},
bKs:function bKs(){},
bKz:function bKz(d,e,f){this.a=d
this.b=e
this.c=f},
bKw:function bKw(d,e){this.a=d
this.b=e},
bKt:function bKt(d,e){this.a=d
this.b=e},
bKu:function bKu(d,e){this.a=d
this.b=e},
bKv:function bKv(d){this.a=d},
bKW:function bKW(d){this.a=d},
bKX:function bKX(){},
bK1:function bK1(){},
bKY:function bKY(d,e){this.a=d
this.b=e},
bKV:function bKV(d,e){this.a=d
this.b=e},
bKQ:function bKQ(d){this.a=d},
bKN:function bKN(d,e,f){this.a=d
this.b=e
this.c=f},
bKO:function bKO(d,e){this.a=d
this.b=e},
bKR:function bKR(d){this.a=d},
bKL:function bKL(d,e){this.a=d
this.b=e},
bKM:function bKM(d,e){this.a=d
this.b=e},
bKP:function bKP(d){this.a=d},
bKS:function bKS(d){this.a=d},
bKI:function bKI(d,e){this.a=d
this.b=e},
bKJ:function bKJ(d,e){this.a=d
this.b=e},
bKK:function bKK(d,e){this.a=d
this.b=e},
bKT:function bKT(d){this.a=d},
bKH:function bKH(d){this.a=d},
bKU:function bKU(d){this.a=d},
bK2:function bK2(d,e){this.a=d
this.b=e},
bKo:function bKo(d,e){this.a=d
this.b=e},
bKq:function bKq(d,e){this.a=d
this.b=e},
bKp:function bKp(d,e){this.a=d
this.b=e},
bKn:function bKn(){},
bK9:function bK9(d){this.a=d},
bK8:function bK8(d){this.a=d},
bKa:function bKa(d,e){this.a=d
this.b=e},
bKb:function bKb(d){this.a=d},
bK7:function bK7(d){this.a=d},
bKf:function bKf(d,e,f){this.a=d
this.b=e
this.c=f},
bK6:function bK6(d,e){this.a=d
this.b=e},
bKg:function bKg(d,e){this.a=d
this.b=e},
bKh:function bKh(d,e){this.a=d
this.b=e},
bKi:function bKi(d,e){this.a=d
this.b=e},
bKj:function bKj(d,e,f){this.a=d
this.b=e
this.c=f},
bK5:function bK5(d,e){this.a=d
this.b=e},
bKk:function bKk(d,e,f){this.a=d
this.b=e
this.c=f},
bK4:function bK4(d,e){this.a=d
this.b=e},
bKl:function bKl(d,e,f){this.a=d
this.b=e
this.c=f},
bK3:function bK3(d,e){this.a=d
this.b=e},
bKm:function bKm(d){this.a=d},
bKc:function bKc(d){this.a=d},
bKd:function bKd(d){this.a=d},
bKe:function bKe(d){this.a=d},
bdG:function bdG(d,e,f){this.a=d
this.b=e
this.c=f},
ft_:function ft_(){},
ft0:function ft0(){},
ft1:function ft1(){},
fsN:function fsN(){},
ft2:function ft2(){},
fsM:function fsM(){},
ft3:function ft3(){},
fsR:function fsR(){},
fsL:function fsL(){},
fsS:function fsS(){},
fsK:function fsK(){},
fsT:function fsT(){},
fsJ:function fsJ(){},
fsU:function fsU(){},
fsH:function fsH(){},
fsI:function fsI(){},
fsV:function fsV(){},
fsF:function fsF(){},
fsG:function fsG(){},
fsW:function fsW(){},
fsE:function fsE(){},
WF:function WF(d){this.a=d},
aFC:function aFC(d,e,f){var _=this
_.d=d
_.e=e
_.f=0
_.r=f
_.z=_.y=_.x=_.w=0
_.Q=""
_.as=!1
_.c=_.a=null},
e_T:function e_T(d,e){this.a=d
this.b=e},
e01:function e01(d){this.a=d},
e02:function e02(){},
e03:function e03(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e04:function e04(){},
e_S:function e_S(d){this.a=d},
e_R:function e_R(d,e,f){this.a=d
this.b=e
this.c=f},
e_Q:function e_Q(d,e){this.a=d
this.b=e},
e_O:function e_O(d){this.a=d},
e_P:function e_P(){},
e00:function e00(d){this.a=d},
e0_:function e0_(d){this.a=d},
e_Y:function e_Y(d,e){this.a=d
this.b=e},
e_W:function e_W(d){this.a=d},
e_X:function e_X(){},
e_Z:function e_Z(d,e,f){this.a=d
this.b=e
this.c=f},
e_U:function e_U(d,e){this.a=d
this.b=e},
e_V:function e_V(){},
e06:function e06(d){this.a=d},
e07:function e07(d,e){this.a=d
this.b=e},
e05:function e05(){},
e08:function e08(d,e){this.a=d
this.b=e},
e09:function e09(d){this.a=d},
e0a:function e0a(d){this.a=d},
azE:function azE(d,e){this.c=d
this.a=e},
bbL:function bbL(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
cLZ:function cLZ(d){this.a=d},
bbK:function bbK(d,e){this.b=d
this.a=e},
cLY:function cLY(d){this.a=d},
azZ:function azZ(){},
aA_:function aA_(){},
aMb:function aMb(){},
bAo:function bAo(){},
ivv(b9,c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=c0.fx>0&&!c0.x,b8=c0.b
switch(b8){case"voltmeter":case"ammeter":w=b8==="voltmeter"
v=B.c0(A.vB,23)
$.T()
b8=B.L()
b8.r=A.aD.gp(0)
b9.O(A.vB,25,b8)
b8=B.L()
b8.san(D.eME.aB(0,v))
b9.O(A.vB,23,b8)
for(u=0;u<=10;++u){t=2.5132741228718345+u*3.141592653589793*1.4/10
b8=Math.cos(t)
s=Math.sin(t)
r=Math.cos(t)
q=Math.sin(t)
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.r=A.bq.gp(0)
p.c=A.n.F(u,5)===0?1.8:1
b9.ag(new B.k(b8*17,s*17-2),new B.k(r*21,q*21-2),p)}o=w?Math.abs(c0.dy):Math.abs(c0.fr)
t=2.5132741228718345+A.h.D(o/(w?15:1),0,1)*3.141592653589793*1.4
b8=Math.cos(t)
s=Math.sin(t)
r=B.L()
r.r=A.bB.gp(0)
r.c=2
r.d=A.bF
b9.ag(A.vB,new B.k(b8*18,s*18-2),r)
r=B.L()
r.r=A.bq.gp(0)
b9.O(A.vB,3,r)
c2.$5(b9,w?"V":"A",D.eDy,A.bq,12)
c2.$5(b9,w?A.h.a7(o,1)+" V":""+A.h.R(o*1000)+" mA",D.eCU,A.aD,9.5)
return!0
case"fan":b8=B.bv(D.fpy,A.h7)
$.T()
s=B.L()
s.r=A.bx.gp(0)
b9.ap(b8,s)
s=B.L()
s.r=A.ao.gp(0)
b9.aE(D.fqo,s)
s=B.L()
s.r=A.a_.j(0.6).gp(0)
b9.O(H.vC,22,s)
for(b8=b9.c,u=0;u<4;++u){J.bq(b8.save())
b8.translate(0,-6)
b8.rotate((c0.y+u*3.141592653589793/2)*180/3.141592653589793,0,0)
s=B.bX(A.aNv,18,10)
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.r=A.hf.j(b7&&c0.fx>0.5?0.55:0.95).gp(0)
b9.c3(s,r)
b8.restore()}b8=B.L()
b8.r=A.bt.gp(0)
b9.O(H.vC,4,b8)
b8=B.L()
b8.b=A.ab
b8.c=2
b8.r=A.cI.gp(0)
b9.O(H.vC,22,b8)
b8=B.L()
b8.b=A.ab
b8.c=0.8
b8.r=A.kn.gp(0)
b9.O(H.vC,14,b8)
return!0
case"speaker":n=B.bv(D.aTX,A.q4)
$.T()
b8=B.L()
b8.san(D.auP.aB(0,new B.a1(n.a,n.b,n.c,n.d)))
b9.ap(n,b8)
m=b7?Math.sin(c1*40)*1.6:0
b8=B.L()
b8.san(D.eN_.aB(0,B.c0(A.cH,15)))
b9.O(A.cH,14+m,b8)
b8=B.L()
b8.r=A.cV.gp(0)
b9.O(A.cH,5,b8)
b8=B.L()
b8.r=A.br.gp(0)
b9.O(H.a9w,5+m*0.4,b8)
if(b7)for(b8=c1*18,u=1;u<=3;++u){s=B.c0(D.eAd,6+u*6+A.h.F(b8,6))
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.b=A.ab
r.c=1.8
r.r=A.ca.j(0.9-u*0.2).gp(0)
b9.cT(s,-0.8,1.6,!1,r)}return!0
case"clock":l=B.bv(D.fqf,A.q4)
$.T()
b8=B.L()
b8.san(D.caw.aB(0,new B.a1(l.a,l.b,l.c,l.d)))
b9.ap(l,b8)
b8=B.bv(D.aTZ,A.ka)
s=B.L()
s.r=A.i8.gp(0)
b9.ap(b8,s)
if(b7){k=new B.Y(Date.now(),0,!1)
j=B.K4(k)<500?":":" "
i=A.a.b3(A.n.v(B.d5(k)),2,"0")
h=A.a.b3(A.n.v(B.fI(k)),2,"0")
b8=B.L()
b8.r=A.be.j(0.12).gp(0)
b9.aE(D.aTZ,b8)
c2.$5(b9,i+j+h,D.eDe,A.be,21)}b8=B.L()
b8.r=A.cI.gp(0)
b9.O(D.eDc,2.4,b8)
b8=B.L()
b8.r=A.cI.gp(0)
b9.O(D.eAi,2.4,b8)
return!0
case"calculator":l=B.bv(D.fpW,A.ip)
$.T()
b8=B.L()
b8.san(D.auQ.aB(0,new B.a1(l.a,l.b,l.c,l.d)))
b9.ap(l,b8)
b8=B.bv(D.fpQ,A.hp)
s=B.L()
s.r=(b7?A.a_C:D.buK).gp(0)
b9.ap(b8,s)
if(b7)c2.$5(b9,"3.14159",D.eCT,A.Zg,10.5)
for(g=0;g<4;++g)for(b8=-6+g*8,s=b8+6,f=0;f<4;++f){r=-15+f*8
r=B.bv(new B.a1(r,b8,r+6,s),A.Kw)
$.T()
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
q.r=(f===3?A.ch:A.bO).gp(0)
b9.ap(r,q)}return!0
case"phone":l=B.bv(D.fpL,A.ip)
$.T()
b8=B.L()
b8.r=N.mT.gp(0)
b9.ap(l,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.9
b8.r=D.alz.gp(0)
b9.ap(l,b8)
e=B.bv(D.fpA,A.h7)
if(b7){b8=B.L()
b8.san(D.cbI.aB(0,new B.a1(e.a,e.b,e.c,e.d)))
b9.ap(e,b8)
b8=b9.c
J.bq(b8.save())
b8.clipRRect(B.mR(e),$.mx(),!0)
b8.translate(-12,-25)
K.Ml(b9,D.fwA,c1,!1,b6,b6)
b8.restore()
d=A.h.F(c1*0.12,1)
b8=B.bv(D.fpx,A.hp)
s=B.L()
s.r=A.b9.gp(0)
b9.ap(b8,s)
s=B.L()
s.r=A.be.gp(0)
b9.aE(new B.a1(-10,14.5,-10+20*d,16.9),s)
c2.$5(b9,"\u26a1"+A.h.R(d*100)+"%",D.eC0,A.c,6)}else{b8=B.L()
b8.r=D.wy.gp(0)
b9.ap(e,b8)}b8=B.bv(D.fqD,D.eN8)
s=B.L()
s.r=A.w.gp(0)
b9.ap(b8,s)
return!0
case"router":l=B.bv(D.fqe,A.oY)
$.T()
b8=B.L()
b8.san(D.caM.aB(0,new B.a1(l.a,l.b,l.c,l.d)))
b9.ap(l,b8)
for(a0=0;a0<2;++a0){a1=F.TF[a0]
b8=a1<0?-4:4
s=new B.ar(A.U,A.T,A.W,A.X,A.V)
s.r=A.cq.gp(0)
s.c=4
s.d=A.bF
b9.ag(new B.k(a1,-4),new B.k(a1+b8,-28),s)}for(u=0;u<4;++u){if(b7)a2=A.n.F(A.h.bb(c1*(3+u*1.3)),2)===0||u===0
else a2=!1
b8=new B.ar(A.U,A.T,A.W,A.X,A.V)
b8.r=(a2?A.bn:A.aM).gp(0)
b9.O(new B.k(-15+u*10,11),2.6,b8)}if(b7)for(b8=c1*10,u=1;u<=3;++u){s=B.c0(H.vC,8+u*6+A.h.F(b8,6))
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.b=A.ab
r.c=1.8
r.r=A.fz.j(0.9-u*0.2).gp(0)
b9.cT(s,-2.3,1.5,!1,r)}return!0
case"siren":a3=b7?(Math.sin(c1*14)+1)/2:0
b8=B.bv(D.fpV,A.h7)
s=$.T()
r=B.L()
r.r=A.cS.gp(0)
b9.ap(b8,r)
if(b7){b8=B.L()
b8.r=A.aA.j(0.5*a3).gp(0)
b8.y=A.CW
b9.O(A.vB,34,b8)}a4=new B.aG(s.r,A.ai,b6,b6,B.a([],x.v))
a4.E(new B.b0(-16,12))
a4.E(new B.aq(-16,-2))
a4.E(new B.cs(0,-30,16,-2))
a4.E(new B.aq(16,12))
a4.E(new B.by())
b8=B.L()
b8.r=B.ap(A.eE,D.blt,a3).gp(0)
b9.ae(a4,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.4
b8.r=A.bW.gp(0)
b9.ae(a4,b8)
if(b7){b8=b9.c
J.bq(b8.save())
b8.translate(0,-2)
b9.jL(0,c1*7)
s=B.L()
s.r=A.c.j(0.7).gp(0)
s.c=3
b9.ag(A.J,H.a9w,s)
b8.restore()}return!0
case"toycar":a5=b7?Math.sin(c1*30)*0.8:0
b8=b9.c
J.bq(b8.save())
b8.translate(0,a5)
s=$.T().r
r=x.v
l=new B.aG(s,A.ai,b6,b6,B.a([],r))
l.E(new B.b0(-28,8))
l.E(new B.aq(-28,-2))
l.E(new B.aq(-16,-4))
l.E(new B.aq(-10,-16))
l.E(new B.aq(10,-16))
l.E(new B.aq(18,-4))
l.E(new B.aq(28,-2))
l.E(new B.aq(28,8))
l.E(new B.by())
q=B.L()
q.san(D.c8X.aB(0,D.fq6))
b9.ae(l,q)
q=new B.aG(s,A.ai,b6,b6,B.a([],r))
q.E(new B.b0(-8,-4))
q.E(new B.aq(-4,-13))
q.E(new B.aq(4,-13))
q.E(new B.aq(4,-4))
q.E(new B.by())
p=B.L()
p.r=A.fD.gp(0)
b9.ae(q,p)
r=new B.aG(s,A.ai,b6,b6,B.a([],r))
r.E(new B.b0(8,-4))
r.E(new B.aq(8,-13))
r.E(new B.aq(11,-13))
r.E(new B.aq(15,-4))
r.E(new B.by())
s=B.L()
s.r=A.fD.gp(0)
b9.ae(r,s)
for(a0=0;a0<2;++a0){a1=F.aEd[a0]
s=new B.ar(A.U,A.T,A.W,A.X,A.V)
s.r=A.aD.gp(0)
b9.O(new B.k(a1,10),7.5,s)
J.bq(b8.save())
b8.translate(a1,10)
b8.rotate(c0.y*1.4*180/3.141592653589793,0,0)
for(u=0;u<4;++u){s=u*3.141592653589793/2
r=Math.cos(s)
s=Math.sin(s)
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
q.r=A.bO.gp(0)
q.c=1.6
b9.ag(A.J,new B.k(r*5.5,s*5.5),q)}b8.restore()}b8.restore()
if(b7)for(b8=c1*40,u=0;u<3;++u){s=A.h.F(b8+u*8,14)
r=-4+u*5
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
q.r=A.aF.gp(0)
q.c=1.6
b9.ag(new B.k(-34-s,r),new B.k(-42-s,r),q)}return!0
case"kettle":b8=$.T().r
s=x.v
l=new B.aG(b8,A.ai,b6,b6,B.a([],s))
l.E(new B.b0(-18,20))
l.E(new B.aq(-14,-12))
l.E(new B.cs(0,-20,14,-12))
l.E(new B.aq(18,20))
l.E(new B.by())
r=B.L()
r.san(D.c9Y.aB(0,D.fpU))
b9.ae(l,r)
r=new B.aG(b8,A.ai,b6,b6,B.a([],s))
r.E(new B.b0(14,-10))
r.E(new B.aq(30,-22))
r.E(new B.aq(32,-18))
r.E(new B.aq(16,-4))
r.E(new B.by())
q=B.L()
q.r=A.e1.gp(0)
b9.ae(r,q)
s=new B.aG(b8,A.ai,b6,b6,B.a([],s))
s.E(new B.b0(-14,-8))
s.E(new B.cs(-34,-6,-18,12))
b8=B.L()
b8.b=A.ab
b8.c=5
b8.r=A.aD.gp(0)
b9.ae(s,b8)
b8=B.L()
if(b7){s=B.ap(A.cR,A.uw,(Math.sin(c1*6)+1)/2)
s.toString}else s=A.cS
b8.r=s.gp(0)
b9.aE(D.fpT,b8)
if(b7){b8=B.L()
b8.r=A.cR.j(0.3).gp(0)
b8.y=A.mW
b9.O(A.a9t,24,b8)
for(b8=c1*0.9,u=0;u<4;++u){a6=A.h.F(b8+u*0.25,1)
s=Math.sin(a6*9+u)
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.r=A.c.j(0.6*(1-a6)).gp(0)
b9.O(new B.k(30+s*4,-26-a6*26),3+a6*5,r)}}b8=B.L()
b8.r=A.aD.gp(0)
b9.O(D.ezg,3,b8)
return!0
case"lamp":if(b7){u=A.h.D(0.4+0.12*(Math.abs(c0.dy)-3),0.4,1)
b8=new B.aG($.T().r,A.ai,b6,b6,B.a([],x.v))
b8.E(new B.b0(-10,-14))
b8.E(new B.aq(-30,24))
b8.E(new B.aq(10,24))
b8.E(new B.aq(8,-14))
b8.E(new B.by())
s=B.L()
s.r=A.eL.j(0.28*u).gp(0)
b9.ae(b8,s)
s=B.L()
s.r=A.eL.j(0.5*u).gp(0)
s.y=Y.Pg
b9.O(D.eDk,24,s)}b8=B.bv(D.fqw,A.h7)
s=$.T()
r=B.L()
r.r=A.cS.gp(0)
b9.ap(b8,r)
r=B.L()
r.r=A.cV.gp(0)
r.c=3
r.d=A.bF
b9.ag(D.ezw,D.aNG,r)
r=B.L()
r.r=A.cV.gp(0)
r.c=3
r.d=A.bF
b9.ag(D.aNG,D.eDl,r)
a7=new B.aG(s.r,A.ai,b6,b6,B.a([],x.v))
a7.E(new B.b0(-14,-16))
a7.E(new B.aq(6,-26))
a7.E(new B.aq(10,-12))
a7.E(new B.aq(-10,-6))
a7.E(new B.by())
s=B.L()
s.r=(b7?A.aW:A.jU).gp(0)
b9.ae(a7,s)
b8=B.L()
b8.r=(b7?A.c:A.br).gp(0)
b9.O(D.eDo,4,b8)
return!0
case"lights":b8=$.T().r
s=x.v
a8=new B.aG(b8,A.ai,b6,b6,B.a([],s))
a8.E(new B.b0(-34,-6))
a8.E(new B.cs(0,22,34,-6))
r=B.L()
r.b=A.ab
r.c=2
r.r=A.hZ.gp(0)
b9.ae(a8,r)
for(r=c1*2.4,u=0;u<5;++u){a9=(u+0.5)/5
q=-34+68*a9
p=-6+4*a9*(1-a9)*4*4.2/1*0.75+0
b0=b7&&A.h.F(r+u*0.7,1.8)<1.1
if(b0){b1=new B.ar(A.U,A.T,A.W,A.X,A.V)
b1.r=D.a5W[u].j(0.6).gp(0)
b1.y=A.Hx
b9.O(new B.k(q+0,p+6),12,b1)}b1=B.a([],s)
b2=new B.aG(b8,A.ai,b6,b6,b1)
b1.push(new B.b0(q-3,p))
b2.aa()
b3=new B.aq(q+3,p)
b1.push(b3)
b4=b2.f
if(b4!=null)b3.ai(b4)
b2.aa()
b3=p+11
b4=new B.aq(q+5,b3)
b1.push(b4)
b5=b2.f
if(b5!=null)b4.ai(b5)
b2.aa()
q=new B.cs(q,p+17,q-5,b3)
b1.push(q)
p=b2.f
if(p!=null)q.ai(p)
b2.aa()
q=new B.by()
b1.push(q)
p=b2.f
if(p!=null)q.ai(p)
b2.aa()
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
if(b0)p=D.a5W[u]
else{p=B.ap(D.a5W[u],A.w,0.65)
p.toString}q.r=p.gp(0)
b9.ae(b2,q)}return!0}return C.ivu(b9,c0,c1,c2)},
h6:function h6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hhT(d){var w=D.mp.h(0,d)
return(w==null?null:w.b)===D.AR},
iwJ(d,e,f){return B.a8(d,!1).cf(B.vo(null,!1,!0,!0,new C.h2N(e,f),A.eY,null,A.px,new C.h2O(),x.H))},
Kk:function Kk(d,e){this.a=d
this.b=e},
mn:function mn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h2N:function h2N(d,e){this.a=d
this.b=e},
h2O:function h2O(){},
Wp:function Wp(d,e,f){this.c=d
this.d=e
this.a=f},
aFu:function aFu(d,e,f){var _=this
_.d=$
_.e=null
_.r=_.f=!1
_.w=-99
_.x=d
_.z=_.y=0
_.bv$=e
_.ab$=f
_.c=_.a=null},
dX8:function dX8(d,e){this.a=d
this.b=e},
dX9:function dX9(d,e,f){this.a=d
this.b=e
this.c=f},
dXj:function dXj(d,e,f){this.a=d
this.b=e
this.c=f},
dX7:function dX7(d,e){this.a=d
this.b=e},
dX6:function dX6(d,e){this.a=d
this.b=e},
dXk:function dXk(d,e){this.a=d
this.b=e},
dXl:function dXl(d){this.a=d},
dX0:function dX0(d,e){this.a=d
this.b=e},
dX_:function dX_(d,e){this.a=d
this.b=e},
dWZ:function dWZ(d){this.a=d},
dXh:function dXh(){},
dXd:function dXd(d){this.a=d},
dXe:function dXe(d){this.a=d},
dXf:function dXf(d){this.a=d},
dXg:function dXg(d){this.a=d},
dXm:function dXm(d){this.a=d},
dXc:function dXc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dXa:function dXa(){},
dXb:function dXb(d){this.a=d},
dXi:function dXi(d,e){this.a=d
this.b=e},
dX5:function dX5(d,e){this.a=d
this.b=e},
dX3:function dX3(d){this.a=d},
dX4:function dX4(d){this.a=d},
dWY:function dWY(d){this.a=d},
dX2:function dX2(d,e,f){this.a=d
this.b=e
this.c=f},
dX1:function dX1(d){this.a=d},
byq:function byq(d,e,f){this.b=d
this.c=e
this.a=f},
agi:function agi(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
aNU:function aNU(){},
a2B(d,e,f,g,h,i){return new C.bxc(d,e,f,g,h,i)},
bxc:function bxc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ftu:function ftu(){},
ftv:function ftv(){},
ftw:function ftw(){},
ftx:function ftx(){},
fty:function fty(){},
ftz:function ftz(){},
ftA:function ftA(){},
ftB:function ftB(){},
a9W:function a9W(d){this.a=d},
cno:function cno(d){this.a=d},
cnp:function cnp(){},
cnn:function cnn(d,e){this.a=d
this.b=e},
cnm:function cnm(d){this.a=d},
Y_:function Y_(d){this.a=d},
aH4:function aH4(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.r=_.f=0
_.w=""
_.x=-1
_.hj$=f
_.mk$=g
_.fo$=h
_.hk$=i
_.bv$=j
_.ab$=k
_.c=_.a=null},
eUk:function eUk(d){this.a=d},
eUg:function eUg(d){this.a=d},
eUf:function eUf(d,e){this.a=d
this.b=e},
eUi:function eUi(d,e){this.a=d
this.b=e},
eUh:function eUh(d,e){this.a=d
this.b=e},
eUj:function eUj(d){this.a=d},
byC:function byC(d,e,f){this.b=d
this.c=e
this.a=f},
WM:function WM(d){this.a=d},
bmA:function bmA(d,e,f,g,h,i){var _=this
_.d=25
_.e=1500
_.f=!1
_.r=0
_.hj$=d
_.mk$=e
_.fo$=f
_.hk$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
e3B:function e3B(){},
e3C:function e3C(){},
e3w:function e3w(d,e){this.a=d
this.b=e},
e3y:function e3y(d,e){this.a=d
this.b=e},
e3z:function e3z(d){this.a=d},
e3x:function e3x(d){this.a=d},
e3A:function e3A(d){this.a=d},
bti:function bti(d,e,f){this.b=d
this.c=e
this.a=f},
VY:function VY(d){this.a=d},
bm9:function bm9(d,e,f,g,h,i){var _=this
_.d="Calm"
_.e=!1
_.f=0
_.r=-1
_.w=0
_.hj$=d
_.mk$=e
_.fo$=f
_.hk$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
dOs:function dOs(){},
dOt:function dOt(){},
dOn:function dOn(){},
dOq:function dOq(d,e){this.a=d
this.b=e},
dOp:function dOp(d,e){this.a=d
this.b=e},
dOr:function dOr(d){this.a=d},
dOo:function dOo(d){this.a=d},
aKA:function aKA(d,e,f){this.a=d
this.b=e
this.c=f},
WE:function WE(d){this.a=d},
bmr:function bmr(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=6
_.w=!1
_.x=g
_.c=_.a=null},
e_n:function e_n(d,e){this.a=d
this.b=e},
e_o:function e_o(d){this.a=d},
e_m:function e_m(d,e){this.a=d
this.b=e},
e_p:function e_p(d){this.a=d},
e_l:function e_l(d,e){this.a=d
this.b=e},
e_q:function e_q(d){this.a=d},
e_k:function e_k(d,e){this.a=d
this.b=e},
e_r:function e_r(d,e){this.a=d
this.b=e},
e_j:function e_j(d,e){this.a=d
this.b=e},
e_s:function e_s(d){this.a=d},
e_i:function e_i(d,e){this.a=d
this.b=e},
e_t:function e_t(d){this.a=d},
e_h:function e_h(d){this.a=d},
e_u:function e_u(d){this.a=d},
e_g:function e_g(d){this.a=d},
e_v:function e_v(d){this.a=d},
e_w:function e_w(d){this.a=d},
e_f:function e_f(d){this.a=d},
bor:function bor(d,e,f){this.b=d
this.c=e
this.a=f},
Xn:function Xn(d){this.a=d},
aGl:function aGl(d,e){var _=this
_.d=6
_.e=$
_.f=d
_.r=e
_.w=0
_.x=!1
_.c=_.a=null},
eo4:function eo4(d,e){this.a=d
this.b=e},
eo5:function eo5(d,e,f){this.a=d
this.b=e
this.c=f},
eo3:function eo3(d,e,f){this.a=d
this.b=e
this.c=f},
eo6:function eo6(d){this.a=d},
eo2:function eo2(d){this.a=d},
eoa:function eoa(d){this.a=d},
eo9:function eo9(d,e){this.a=d
this.b=e},
eo8:function eo8(d,e){this.a=d
this.b=e},
eob:function eob(d,e){this.a=d
this.b=e},
eo7:function eo7(d,e){this.a=d
this.b=e},
eoc:function eoc(d){this.a=d},
Xz:function Xz(d){this.a=d},
aGJ:function aGJ(d){var _=this
_.d=d
_.e=0
_.f=-1
_.w=_.r=!1
_.x=0
_.y="Press Start"
_.c=_.a=null},
eBc:function eBc(d){this.a=d},
eBd:function eBd(d){this.a=d},
eBa:function eBa(d,e){this.a=d
this.b=e},
eBb:function eBb(d){this.a=d},
eB9:function eB9(d){this.a=d},
eBe:function eBe(d){this.a=d},
eBf:function eBf(d){this.a=d},
eBg:function eBg(d){this.a=d},
eBh:function eBh(d,e){this.a=d
this.b=e},
XR:function XR(d){this.a=d},
bnF:function bnF(d){var _=this
_.d=d
_.e=10
_.f=2
_.r=!1
_.c=_.a=null},
ePH:function ePH(){},
ePQ:function ePQ(){},
ePM:function ePM(d){this.a=d},
ePL:function ePL(){},
ePN:function ePN(d,e){this.a=d
this.b=e},
ePK:function ePK(d,e){this.a=d
this.b=e},
ePO:function ePO(d){this.a=d},
ePJ:function ePJ(d,e){this.a=d
this.b=e},
ePP:function ePP(d){this.a=d},
ePI:function ePI(d){this.a=d},
Xm:function Xm(d){this.a=d},
bn8:function bn8(d,e,f,g,h,i,j,k){var _=this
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
_.hj$=f
_.mk$=g
_.fo$=h
_.hk$=i
_.bv$=j
_.ab$=k
_.c=_.a=null},
emK:function emK(){},
emL:function emL(){},
emD:function emD(d){this.a=d},
emC:function emC(d){this.a=d},
emE:function emE(d){this.a=d},
emB:function emB(d){this.a=d},
emF:function emF(d){this.a=d},
emA:function emA(d){this.a=d},
emG:function emG(d,e){this.a=d
this.b=e},
emz:function emz(d,e){this.a=d
this.b=e},
emH:function emH(d){this.a=d},
emy:function emy(d,e){this.a=d
this.b=e},
emI:function emI(d){this.a=d},
emx:function emx(d,e){this.a=d
this.b=e},
emJ:function emJ(d){this.a=d},
emw:function emw(d,e){this.a=d
this.b=e},
bg2:function bg2(d,e,f){this.c=d
this.d=e
this.a=f},
aNG:function aNG(){},
bAk:function bAk(){},
aO_:function aO_(){},
bAq:function bAq(){},
aOn:function aOn(){},
bAx:function bAx(){},
aOP:function aOP(){},
bAH:function bAH(){},
JP(d,e,f,g){var w,v,u,t,s,r,q,p=$.au0
if(p==="music"||p==="space"){for(p=e.length,w=0;w<e.length;e.length===p||(0,B.H)(e),++w)E.mJ(d,e[w],f,g)
return}for(p=B.cF(e,0,B.dv(4,"count",x.S),B.U(e).c),v=p.$ti,p=new B.bN(p,p.gI(0),v.k("bN<ak.E>")),u=x.H,v=v.k("ak.E"),t=0;p.A();t=r){s=p.d
if(s==null)s=v.a(s)
r=t+1
q=t*70
if(q===0)E.mJ(d,s,f,g)
else B.bP(new B.bl(1000*q),new C.cnk(d,s,f,g),u)}},
ckG(d){return C.i_T(d)},
i_T(d){var w=0,v=B.j(x.P),u,t=2,s=[],r,q,p,o,n,m,l
var $async$ckG=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.aB(),$async$ckG)
case 7:r=f
q=B.aZ(J.t(r.a,"ngmy_play_progress_v1_"+d))
if(q==null){u=B.S(x.N,x.z)
w=1
break}p=A.S.aN(0,q,null)
o=x.N
n=x.z
o=x.f.b(p)?B.a4(p,o,n):B.S(o,n)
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
return B.i($async$ckG,v)},
b3B(d,e){return C.i_U(d,e)},
i_U(d,e){var w=0,v=B.j(x.H),u=1,t=[],s,r,q
var $async$b3B=B.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$b3B)
case 6:s=g
w=7
return B.b(s.aC("String","ngmy_play_progress_v1_"+d,A.S.au(e,null)),$async$b3B)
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
return B.i($async$b3B,v)},
cnk:function cnk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ilD(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=B.S(x.Y,x.S)
for(w=d.a,v=0;v<w.length;++v)l.n(0,w[v],v)
u=B.a([],x.B)
for(t=w.length,s=x.N,r=x.K,q=0;q<w.length;w.length===t||(0,B.H)(w),++q){p=w[q]
u.push(B.J(["k",p.b,"x",B.LV(A.h.a7(p.c,4)),"y",B.LV(A.h.a7(p.d,4)),"v",p.e,"l",B.LV(A.h.a7(p.f,3)),"o",p.r,"on",p.w,"b",p.x,"bw",p.ay,"c",B.LV(A.h.a7(p.as,3)),"ch",p.at,"vc",B.LV(A.h.a7(p.z,3)),"s",B.LV(A.h.a7(p.ch,2))],s,r))}w=B.a([],x.U)
for(t=d.b,o=t.length,n=x.bN,q=0;q<t.length;t.length===o||(0,B.H)(t),++q){m=t[q]
w.push(B.a([l.h(0,m.a),m.b,l.h(0,m.c),m.d],n))}l=B.A(f,B.a0(f).k("ck.E"))
A.d.fA(l)
return A.S.au(B.J(["parts",u,"wires",w,"challenge",e,"done",l],s,r),null)},
ivS(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null
try{w=A.S.aN(0,a7,a5)
i=x.f
if(!i.b(w))return a5
h=a6.a
A.d.a6(h)
A.d.a6(a6.b)
v=B.a([],x.fs)
g=x.R
f=g.a(J.t(w,"parts"))
f=J.aJ(f==null?A.bK:f)
while(f.A()){u=f.gN(f)
t=i.a(u)
e=B.aZ(J.t(t,"k"))
s=e==null?"":e
if(!$.qS().am(0,s)){J.bT(v,null)
continue}d=s
a0=B.aT(J.t(t,"x"))
if(a0==null)a0=0.5
a1=B.aT(J.t(t,"y"))
if(a1==null)a1=0.5
a2="p"+a6.c++
a3=new C.u4(a2,d,a0,a1)
a3.asL(a2,d,a0,a1)
h.push(a3)
r=a3
a1=B.aT(J.t(t,"v"))
d=a1==null?r.e:a1
r.e=d
d=B.aT(J.t(t,"l"))
if(d==null)d=r.f
r.f=d
d=B.aT(J.t(t,"o"))
if(d==null)d=r.r
r.r=d
d=B.kw(J.t(t,"on"))
if(d==null)d=r.w
r.w=d
d=B.kw(J.t(t,"b"))
r.x=d===!0
d=B.aZ(J.t(t,"bw"))
if(d==null)d=""
r.ay=d
d=B.aT(J.t(t,"c"))
if(d==null)d=r.as
r.as=d
d=B.aT(J.t(t,"ch"))
r.at=A.h.M(d==null?0:d)
d=B.aT(J.t(t,"vc"))
if(d==null)d=0
r.z=d
d=B.aT(J.t(t,"s"))
r.ch=A.h.D(d==null?1:d,1,5.2)
J.bT(v,r)}i=g.a(J.t(w,"wires"))
i=J.aJ(i==null?A.bK:i)
h=x.j
while(i.A()){q=i.gN(i)
p=h.a(q)
f=B.aT(J.t(p,0))
o=f==null?a5:A.h.M(f)
f=B.aT(J.t(p,2))
n=f==null?a5:A.h.M(f)
if(o==null||n==null||o<0||n<0||o>=J.aa(v)||n>=J.aa(v))continue
m=J.t(v,o)
l=J.t(v,n)
if(m!=null&&l!=null)a6.amB(m,A.h.M(B.d1(J.t(p,1))),l,A.h.M(B.d1(J.t(p,3))))}i=B.aT(J.t(w,"challenge"))
i=A.h.M(i==null?0:i)
k=B.aS(x.S)
h=g.a(J.t(w,"done"))
h=J.aJ(h==null?A.bK:h)
while(h.A()){j=h.gN(h)
J.bT(k,A.h.M(B.d1(j)))}return new B.brp(i,k)}catch(a4){return a5}},
fLi(){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o,n
var $async$fLi=B.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=B
n=J
w=7
return B.b(B.aB(),$async$fLi)
case 7:r=o.aZ(n.t(e.a,"ngmy_electronics_lab_v1"))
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
return B.i($async$fLi,v)},
bH8(d){return C.ixw(d)},
ixw(d){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$bH8=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=7
return B.b(B.aB(),$async$bH8)
case 7:w=6
return B.b(f.aC("String","ngmy_electronics_lab_v1",d),$async$bH8)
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
return B.i($async$bH8,v)},
fS4(d,e,f){var w=0,v=B.j(x.I),u,t,s,r,q,p
var $async$fS4=B.e(function(g,h){if(g===1)return B.f(h,v)
for(;;)switch(w){case 0:if(d.c===e&&d.d===f){u=d
w=1
break}$.T()
t=new B.px(new B.p7())
s=B.wa(t,null)
r=B.L()
r.r=A.c4.gp(0)
s.aE(new B.a1(0,0,e,f),r)
s.bgV(0,d,A.J,B.L())
q=t.nC()
w=3
return B.b(q.w1(e,f),$async$fS4)
case 3:p=h
q.t()
d.t()
u=p
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$fS4,v)}},D,H,At,Au,Av,A2,Aw,Ax
J=c[1]
B=c[0]
A=c[2]
V=c[150]
A7=c[189]
A3=c[131]
P=c[91]
A8=c[161]
A9=c[188]
T=c[184]
A4=c[187]
Aa=c[193]
A5=c[192]
U=c[183]
R=c[46]
W=c[179]
Ab=c[196]
Ac=c[175]
M=c[186]
Ad=c[146]
Ae=c[177]
Af=c[112]
X=c[113]
Ag=c[194]
Ah=c[93]
Ai=c[159]
Aj=c[81]
Y=c[181]
S=c[171]
Z=c[90]
Ak=c[96]
Al=c[97]
Am=c[154]
A_=c[167]
A0=c[185]
A1=c[197]
An=c[144]
E=c[33]
I=c[3]
G=c[44]
L=c[148]
Ao=c[142]
Ap=c[164]
Aq=c[190]
A6=c[199]
O=c[195]
Q=c[172]
Ar=c[198]
As=c[30]
K=c[32]
F=c[140]
N=c[138]
C=a.updateHolder(c[22],C)
D=c[180]
H=c[182]
At=c[110]
Au=c[126]
Av=c[70]
A2=c[191]
Aw=c[61]
Ax=c[109]
C.alP.prototype={}
C.X9.prototype={
S(){return new C.bn_(B.S(x.N,x.i),new B.aw(A.az,$.aA()),B.a([],x.X),B.a([],x.eZ),B.lU(0,null,null))}}
C.bn_.prototype={
gXC(){var w,v=this.d
if(v===$){w=this.a.c
this.d=w
v=w}return v},
t(){var w,v,u
for(w=this.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
this.ch.t()
this.a4()},
Qx(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$Qx=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:q=t.w
p=t.f
o=A.a.i(p.a.a)
if(q==null||o.length===0||t.ax||t.x){w=1
break}s=$.aU.aA$.d.c
if(s!=null)s.iV()
p.bQ(0,A.cx)
t.l(new C.eiT(t))
t.a.toString
p=t.gXC()
w=3
return B.b(C.bCC(C.i8Y(q,C.ilo(p),o,t.ay)),$async$Qx)
case 3:s=e
r=s==null?null:J.iR(s)
if(r==null||r.length===0||A.a.Y(r,"{"))r=C.imT(q,p,o)
if(t.c==null){w=1
break}t.l(new C.eiU(t,o,r))
$.aU.ry$.push(new C.eiV(t))
case 1:return B.h(u,v)}})
return B.i($async$Qx,v)},
ZD(d){return this.c3d(d)},
aYY(){return this.ZD(null)},
c3d(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$ZD=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:p={}
o=A.a.i(d==null?t.f.a.a:d)
if(o.length===0||t.x||t.y){w=1
break}s=$.aU.aA$.d.c
if(s!=null)s.iV()
t.f.sb7(0,o)
t.l(new C.ej5(t))
G.dH(500,"",160,-0.5,0.25,"square")
t.a.toString
n=p
m=C
w=3
return B.b(C.bCC(C.igs(o)),$async$ZD)
case 3:r=n.a=m.ivz(f)
p.b=""
if(r!=null&&!C.ilp(r.d)){p.a=null
p.b="The first idea did not make a complete loop, so I used a proven design."
s=null}else s=r
if(s==null)s=p.a=C.imU(o)
q=B.ag(y.f,!0,!1,!1,!1)
if(q.b.test(o.toLowerCase())&&s.e.length===0)p.a=new C.alP(s.a,s.b,s.c,s.d,y.d,s.f)
if(t.c==null){w=1
break}t.l(new C.ej6(p,t))
t.c8O(p.a)
case 1:return B.h(u,v)}})
return B.i($async$ZD,v)},
c8O(d){var w,v,u,t,s,r,q,p,o,n,m=this,l={}
for(w=m.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
A.d.a6(w)
w=++m.as
v=m.gXC()
A.d.a6(v.a)
A.d.a6(v.b)
m.e.a6(0)
m.l(new C.ej1(m))
t=d.d
s=B.S(x.N,x.Y)
v=t.c
r=t.d
q=v.length+r.length+1
l.a=0
p=new C.ej_(m,w)
for(o=500,n=0;n<v.length;++n){p.$2(o,new C.ej2(l,m,v[n],s,n,q,d))
o+=650}o+=250
for(w=r.length,u=0;u<r.length;r.length===w||(0,B.H)(r),++u){p.$2(o,new C.ej3(l,m,s,r[u],q,d))
o+=520}p.$2(o+200,new C.ej4(m,d))},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.w,j=m.ay,i=j.length===0?200:260,h=A.bj.j(0.1),g=B.p(16),f=B.M(A.bj.j(0.35),A.r,1)
if(m.x)j=B.B(B.a([D.fy5,A.bb,B.E(B.c(m.Q,l,l,l,l,l,l,A.B2,l,l,l),1)],x.p),A.m,l,A.e,A.j,0,l,l)
else if(k==null)j=D.fYz
else{w=B.E(B.c(k.a,l,l,l,l,l,l,A.Lx,l,l,l),1)
v=x.p
w=B.a([B.B(B.a([w,B.c(k.f?"\ud83e\udd16 AI design":"\ud83d\udcda From the library",l,l,l,l,l,l,D.fIW,l,l,l)],v),A.m,l,A.e,A.j,0,l,l)],v)
u=m.Q
if(u.length!==0)w.push(new B.C(A.qR,B.c(u,l,l,l,l,l,l,D.fLK,l,l,l),l))
w.push(A.cT)
w.push(B.c(k.b,l,l,l,l,l,l,A_.F8,l,l,l))
u=k.e
if(u.length!==0){t=A.aW.j(0.12)
s=B.p(10)
w.push(B.r(l,B.c(u,l,l,l,l,l,l,D.fOk,l,l,l),A.f,l,l,new B.q(t,l,l,s,l,l,A.o),l,l,l,A.hg,A.ct,l,l,l))}w.push(A.ak)
for(u=k.c,r=0;r<u.length;++r){t=m.z
s=r<t
if(s)t="\u2705"
else t=r===t&&m.y?"\ud83d\udd27":"\u2b1c"
t=B.c(t,l,l,l,l,l,l,A.nc,l,l,l)
q=u[r]
s=s?A.c:A.aF
w.push(new B.C(A.H5,new B.c2(A.aK,A.e,A.j,A.B,l,A.p,l,0,B.a([t,A.b8,new B.bz(1,A.ba,B.c(q,l,l,l,l,l,l,new B.I(!0,s,l,l,l,l,12,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],v),l),l))}for(u=j.length,p=0;p<j.length;j.length===u||(0,B.H)(j),++p){o=j[p]
t=A.bj.j(0.3)
s=new B.aL(12,12)
s=B.r(l,B.c(o.a,l,l,l,l,l,l,A.Wr,l,l,l),A.f,l,l,new B.q(t,l,l,new B.bb(s,s,s,s),l,l,A.o),l,l,l,l,A.hh,l,l,l)
t=A.c.j(0.07)
q=new B.aL(12,12)
A.d.u(w,B.a([A.Q,new B.bJ(A.a9,l,l,s,l),A.at,B.r(l,B.c(o.b,l,l,l,l,l,l,D.fTY,l,l,l),A.f,l,l,new B.q(t,l,l,new B.bb(q,q,q,q),l,l,A.o),l,l,l,l,A.bX,l,l,l)],v))}if(m.ax)w.push(D.eER)
j=B.cf(B.x(w,A.B,l,A.e,A.j,0,A.p),A.t,m.ch,A.y,l,l,l,l,l,A.ah)}w=x.p
g=B.x(B.a([B.ajX(B.r(l,j,A.f,l,new B.b_(0,1/0,0,i),new B.q(h,l,f,g,l,l,A.o),l,l,l,D.bEs,A.ek,l,l,1/0),A.b4,A.ig),B.E(C.hmL(m.gXC(),l,l,m.e),1)],w),A.m,l,A.e,A.j,0,A.p)
f=B.a([],w)
j=k!=null
if(j){i=m.at
i=B.a([new E.e_("Ask about it",i,new C.ej9(m),l,A.bj,l),new E.e_("Invent something new",!i,new C.eja(m),l,A.bj,l)],w)
if(m.at)for(p=0;p<3;++p){n=D.dAd[p]
i.push(new E.e_(n,!1,new C.ejb(m,n),l,A.bj,l))}f.push(new E.fj(i,l,l))}if(!j||!m.at){i=B.a([],w)
for(p=0;p<8;++p){r=D.dgr[p]
i.push(new E.e_(r,!1,new C.ejc(m,r),l,A.bj,l))}f.push(new E.fj(i,l,l))}i=m.at&&j?"Ask a question about it\u2026":"I want to make\u2026"
h=A.c.j(0.07)
i=B.E(B.aQ(l,A.M,!1,l,!0,A.t,l,B.aR(),m.f,l,l,l,l,l,2,B.bC(l,new B.b7(4,B.p(16),A.a1),l,A.fm,l,l,l,l,!0,l,l,l,l,l,l,h,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,A.jl,i,l,l,l,l,l,!0,l,l,l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l),A.y,!0,l,!0,l,!1,l,A.am,l,l,l,l,l,l,l,l,l,1,l,l,!1,"\u2022",l,l,l,new C.ejd(m,k),l,!1,l,l,!1,l,!0,l,A.ag,l,l,l,l,l,l,l,l,l,l,l,A.dp,!0,A.a8,l,A.as,l,A.Wg,l,l),1)
h=m.at
v=h&&j?D.bUq:A.e7
j=h&&j?"Ask":"Invent"
f.push(B.B(B.a([i,A.aa,new E.fJ(v,j,new C.eje(m,k),A.bj,l)],w),A.m,l,A.e,A.j,0,l,l))
return E.lV(A.bj,A.f9,'Type what you want to make, in your own words: "a radio that works without a battery", "a fan powered by wind", "a night light". The AI works out which parts you need, then you watch them being put on the board and wired up, one by one. When it is built it runs for real, so tap the parts to see how they work and change them.\n\nThe AI is honest about physics: nobody can make free energy from nothing, but it can show you how to make electricity from sunlight, wind or your own hands instead of a battery.\n\nYou can add or remove parts yourself afterwards. If the AI is not reachable the app uses its own library of designs.',g,"AI INVENTOR",B.x(f,A.m,l,A.e,A.O,0,A.p))}}
C.H5.prototype={}
C.vy.prototype={}
C.Xu.prototype={
S(){return new C.aGA(A.J,A.J,A.aw,B.aS(x.S),$,A.bA,0,B.a([],x.X),null,null)}}
C.aGA.prototype={
gb_j(){var w,v,u,t=this,s=D.IV[t.cx],r=D.TG[t.cy],q=D.DS[t.db],p=B.a([],x.n)
for(w=t.dx,w=B.e3(w,w.r,B.a0(w).c),v=w.$ti.c;w.A();){u=w.d
p.push(D.aCr[u==null?v.a(u):u].c)}return 0.8+s.c+r.c+q.c+A.d.cL(p,0,new C.evi())},
ga4j(){return D.IV[this.cx].d/this.gb_j()},
gaRj(){return 0.1*(D.IV[this.cx].d/0.9)/D.TG[this.cy].d},
a1(){this.a3()
this.mw()
C.ckG("rocket_lander").bF(new C.evC(this),x.k)},
c8X(){var w=this
w.ay=A.h.D(0.36-w.d*0.035,0.14,0.4)
w.ax=0.2+A.d6.ah()*0.6
w.f=new B.k(0.15+A.d6.ah()*0.7,0.08)
w.r=new B.k((A.d6.ah()-0.5)*0.08,0)
w.w=0
w.x=1
w.dy=!1
w.as="flying"
w.at=""},
mO(d){var w,v,u,t,s,r,q,p,o,n,m=this
m.CW+=d
if(m.as!=="flying"){m.l(new C.evD())
return}w=D.tu[m.d]
if(m.y)m.w=m.w-d*2.2
if(m.z)m.w=m.w+d*2.2
m.w=A.h.D(m.w,-1.2,1.2)
if(m.dx.q(0,1)&&!m.y&&!m.z)m.w=m.w*Math.max(0,1-d*2.5)
v=new B.k(0,w.b/9.81*0.28)
if(m.Q&&m.x>0){u=m.ga4j()
v=v.Z(0,new B.k(Math.sin(m.w)*u,-Math.cos(m.w)*u))
m.x=Math.max(0,m.x-d*m.gaRj())}if(m.dy){t=m.r
v=v.aG(0,t.aH(0,t.gcC()*6*D.aEv[m.d]))}t=m.r=m.r.Z(0,v.aH(0,d))
s=m.f=m.f.Z(0,t.aH(0,d))
r=s.a
if(r<0.02||r>0.98){m.r=new B.k(-t.a*0.4,t.b)
t=new B.k(A.h.D(r,0.02,0.98),m.f.b)
m.f=t}else t=s
if(t.b<0.02)t=m.f=new B.k(t.a,0.02)
if(t.b>=0.86){q=Math.abs(t.a-m.ax)<m.ay/2
t=m.r
s=t.b
r=m.db
p=D.DS[r].d
o=!1
if(s<p)if(Math.abs(t.a)<0.08){t=m.w
n=r===2?0.5:0.3
n=Math.abs(t)<n
o=n}if(q&&o){m.as="landed"
t=m.d+1
s=m.e
if(t>s&&t<7)m.e=t
else t=s
C.b3B("rocket_lander",B.J(["unlocked",t],x.N,x.z))
C.JP("bell",B.a([0,4,7,12],x.t),600,0.45)}else{m.as="crashed"
if(!q)t="You missed the landing pad."
else if(s>=p)if(m.ga4j()/(D.tu[m.d].b/9.81*0.28)<1)t="Too fast, and with a thrust-to-weight ratio of "+A.h.a7(m.ga4j()/(D.tu[m.d].b/9.81*0.28),2)+" this rocket can never hover here. Build with a bigger engine or less weight."
else t=m.x<=0?"You ran out of fuel. A bigger tank carries more, but weighs more.":"Too fast! Start the engine earlier to slow down."
else{t=m.w
s=r===2?0.5:0.3
t=Math.abs(t)>=s?"Not upright. Level out before you land.":"Sideways drift was too big."}m.at=t
G.dH(80,"",500,0,0.6,"noise")
B.fX()}}if(m.Q&&m.x>0&&A.n.F(A.h.bb(m.CW*20),2)===0)G.dH(90,"",70,0,0.12,"noise")
m.l(new C.evE())},
ahN(d,e,f,g,h){var w,v=null,u=B.c(d,v,v,v,v,v,v,D.fLe,v,v,v),t=x.p,s=B.a([],t)
for(w=0;w<3;++w)s.push(new E.e_(e[w].a,f.$1(w),new C.evk(this,g,w),v,h,v))
return new B.C(A.f6,B.x(B.a([u,A.cT,B.bY(A.bE,s,A.bp,v,6,6)],t),A.B,v,A.e,A.j,0,A.p),v)},
bIa(d){var w,v,u,t,s=this,r=null,q=s.ga4j()/(D.tu[s.d].b/9.81*0.28)>=1,p=A.h.R(1/s.gaRj()),o=D.aEv[s.d],n=B.p(24),m=d.c,l=B.M(m.j(0.6),A.r,1)
m=B.a([B.c("Build a rocket for "+d.a,r,r,r,r,r,r,B.n(r,r,m,r,r,r,r,r,r,r,r,19,r,r,A.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A.at,B.c(d.d+" Gravity here: "+B.v(d.b)+" m/s\xb2.",r,r,r,r,r,r,F.ack,r,r,r),A.Y,s.ahN("ENGINE: "+D.IV[s.cx].b,D.IV,new C.ev9(s),new C.eva(s),A.cR),s.ahN("FUEL TANK: "+D.TG[s.cy].b,D.TG,new C.evb(s),new C.evc(s),A.be),s.ahN("LANDING GEAR: "+D.DS[s.db].b,D.DS,new C.evd(s),new C.eve(s),A.aI),s.ahN("EXTRAS (tap to add)",D.aCr,new C.evf(s),new C.evg(s),A.bj)],x.p)
if(s.dx.q(0,2)&&!(o>0))m.push(D.hfU)
o=(q?A.be:A.c7).j(0.14)
w=B.p(12)
v=A.h.a7(s.gb_j(),2)
u=A.h.a7(s.ga4j()/(D.tu[s.d].b/9.81*0.28),2)
t=q?"\u2714 the engine can beat gravity and slow you down":"\u2716 under 1: the engine is too weak to hold the rocket up here!"
m.push(B.r(r,B.c("Weight (mass): "+v+"\nThrust-to-weight ratio: "+u+" "+t+"\nFuel lasts about "+p+" seconds of burning.\nSafe landing speed: "+A.h.R(D.DS[s.db].d*100)+".",r,r,r,r,r,r,D.fLT,r,r,r),A.f,r,r,new B.q(o,r,r,w,r,r,A.o),r,r,r,A.hg,A.bX,r,r,r))
m.push(A.Y)
m.push(new B.bJ(A.A,r,r,new E.fJ(A.pQ,"Launch",new C.evh(s),A.be,r),r))
return B.at(B.r(r,B.cf(B.x(m,A.B,r,A.e,A.O,0,A.p),A.t,r,A.y,r,r,A.bR,r,r,A.ah),A.f,r,A.lY,new B.q(D.buf,r,l,n,r,r,A.o),r,r,r,A.bX,r,r,r,r),r,r,r)},
b0v(d,e,f,g){var w=null,v=f?A.cR:A.c.j(0.1),u=B.p(18),t=B.M(A.aY,A.r,1)
return B.n3(A.iM,B.r(w,B.W(d,A.c,w,w,w,30),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,62,w,w,w,w,w,g),w,new C.ev6(e),new C.ev7(e),w,w,w,w,new C.ev8(e))},
b0u(d,e,f){return this.b0v(d,e,f,74)},
C(d){var w,v,u,t,s=this,r=null,q=B.ch(new C.evv(s,D.tu[s.d])),p=x.p,o=B.a([],p)
for(w=0;w<7;++w){v=w<=s.e?D.tu[w].a:"\ud83d\udd12"
o.push(new E.e_(v,s.d===w,new C.evw(s,w),r,D.tu[w].c,r))}v=B.a([s.b0u(F.as4,new C.evx(s),s.y),A.bb,s.b0v(A.zD,new C.evy(s),s.Q,130),A.bb,s.b0u(A.QC,new C.evz(s),s.z)],p)
if(s.dx.q(0,2)){u=s.dy?A.aI:A.c.j(0.1)
t=B.p(18)
A.d.u(v,B.a([A.bb,B.ay(r,B.r(r,D.bYN,A.f,r,r,new B.q(u,r,B.M(A.aY,A.r,1),t,r,r,A.o),r,62,r,r,r,r,r,62),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.evA(s),r,r,r,r,r,r,!1,A.a3)],p))}return E.lV(A.cR,A.f9,"First BUILD your rocket: pick an engine, a fuel tank, landing gear and extras. Everything has weight, and a heavy rocket needs a strong engine. The key number is the thrust-to-weight ratio: it must be above 1 or the engine cannot slow you down. Heavy worlds like Jupiter need a big engine; on the Moon a small one is enough. A parachute only works where there is air.\n\nThen land your rocket softly on the green pad. Gravity pulls you down all the time. Press and hold THRUST to fire the engine and slow your fall (it uses fuel). Press the left and right buttons to tilt the rocket, then thrust to move sideways.\n\nTo land safely you must be on the pad, going slowly, and standing upright.\n\nEach world has different gravity: start on the Moon where it is gentle, and unlock harder worlds all the way to Jupiter, where gravity is 15 times stronger than on the Moon.",q,"ROCKET LANDER",B.x(B.a([new E.fj(o,"WORLD",r),B.B(v,A.m,r,A.bd,A.j,0,r,r)],p),A.m,r,A.e,A.O,0,A.p))}}
C.bjX.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=D.tu[m.d],k=a1.a,j=a1.b,i=0+k,h=0+j,g=$.T(),f=B.L(),e=l.c,d=B.ap(I.a0a,e,0.25)
d.toString
f.san(new B.ab(A.aZ,A.b1,A.x,B.a([F.aiw,d],x.O),n,n).aB(0,new B.a1(0,0,i,h)))
a0.aE(new B.a1(0,0,i,h),f)
w=new B.e5()
w.d_(5)
for(v=0;v<70;++v){i=w.ah()
h=w.ah()
f=w.ah()
d=new B.ar(A.U,A.T,A.W,A.X,A.V)
d.r=A.c.j(0.2+w.ah()*0.5).gp(0)
a0.O(new B.k(i*k,h*j*0.8),f*1.2+0.3,d)}u=j*0.88
i=x.v
h=B.a([],i)
t=new B.aG(g.r,A.ai,n,n,h)
t.E(new B.b0(0,u+14))
s=new B.e5()
s.d_(2)
for(r=0;r<=k;r+=18){g=new B.aq(r,u+(Math.abs(r/k-m.ax)<m.ay/2+0.02?14:14-s.ah()*18))
h.push(g)
f=t.f
if(f!=null)g.ai(f)
t.aa()}t.E(new B.aq(k,j))
t.E(new B.aq(0,j))
t.E(new B.by())
h=$.T()
g=B.L()
g.r=B.ap(e,A.w,0.6).gp(0)
a0.ae(t,g)
q=B.bX(new B.k(m.ax*k,u+10),8,m.ay*k)
g=B.bv(q,A.ka)
e=B.L()
e.r=A.bn.gp(0)
a0.ap(g,e)
e=B.bv(q.cr(2),A.oY)
g=B.L()
g.b=A.ab
g.c=2
g.r=A.c.j(0.5+0.3*Math.sin(m.CW*4)).gp(0)
a0.ap(e,g)
if(m.as==="ready")return
g=m.f
f=a0.c
J.bq(f.save())
f.translate(g.a*k,g.b*j)
a0.jL(0,m.w)
k=m.as
if(k==="crashed"){m=B.L()
m.r=A.cR.j(0.6).gp(0)
m.y=Y.Pg
a0.O(A.J,34,m)
f.restore()
return}if(m.Q&&m.x>0&&k==="flying"){k=h.r
p=new B.aG(k,A.ai,n,n,B.a([],i))
p.E(new B.b0(-8,18))
p.E(new B.aq(0,44+Math.sin(m.CW*40)*8))
p.E(new B.aq(8,18))
p.E(new B.by())
m=B.L()
m.r=A.aW.gp(0)
a0.ae(p,m)
k=new B.aG(k,A.ai,n,n,B.a([],i))
k.E(new B.b0(-4,18))
k.E(new B.aq(0,32))
k.E(new B.aq(4,18))
k.E(new B.by())
m=B.L()
m.r=A.c.gp(0)
a0.ae(k,m)}m=h.r
o=new B.aG(m,A.ai,n,n,B.a([],i))
o.E(new B.b0(0,-26))
o.E(new B.cs(14,-10,11,18))
o.E(new B.aq(-11,18))
o.E(new B.cs(-14,-10,0,-26))
o.E(new B.by())
k=B.L()
k.san(F.auR.aB(0,D.fpH))
a0.ae(o,k)
k=B.L()
k.r=A.aI.gp(0)
a0.O(H.vC,5,k)
k=new B.aG(m,A.ai,n,n,B.a([],i))
k.E(new B.b0(-11,6))
k.E(new B.aq(-20,20))
k.E(new B.aq(-11,18))
k.E(new B.by())
j=B.L()
j.r=A.aA.gp(0)
a0.ae(k,j)
i=new B.aG(m,A.ai,n,n,B.a([],i))
i.E(new B.b0(11,6))
i.E(new B.aq(20,20))
i.E(new B.aq(11,18))
i.E(new B.by())
m=B.L()
m.r=A.aA.gp(0)
a0.ae(i,m)
f.restore()},
aF(d){return!0}}
C.aOw.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bAA.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bAa()}}
C.aUN.prototype={}
C.a55.prototype={}
C.bcU.prototype={}
C.VX.prototype={
S(){var w=new Float32Array(0),v=new Float32Array(0),u=new Float32Array(0),t=new Float32Array(0),s=new Float32Array(0),r=new Int32Array(0),q=new Int32Array(0),p=B.ey(["skin"],x.N),o=new Float32Array(0)
return new C.aF8(w,v,u,t,s,r,q,new B.cA(null,x.A),p,D.Mz,D.Mz,A.aw,A.d6,o,new Int32Array(0),$,A.bA,0,B.a([],x.X),null,null)}}
C.aF8.prototype={
a1(){var w=this
w.a3()
w.mw()
w.as=new C.c7z(w.gcia())
new C.dOl(w).$0()
return},
t(){var w,v=this.as
if(v!=null){w=v.d
if(w!=null)w.a5(0)
v.d=null}this.bzi()},
cib(d){var w,v=this
if(v.c==null)return
w=J.a2(d)
switch(w.h(d,"ngmyBody")){case"ready":w=v.as
if(w!=null)w.fl(0,B.J(["t","init","data",$.hwV],x.N,x.z))
v.at=!0
v.ay=""
v.aBo()
break
case"parts":v.l(new C.dNW(v))
break
case"pick":v.l(new C.dNX(v,d))
break
case"shot":v.ajB(B.v(w.h(d,"data")))
break
case"error":$.am.$1("[body viewer] "+B.v(w.h(d,"text")))
if(v.c!=null&&!v.ax)v.l(new C.dNY(v))
break}},
aBo(){var w,v,u,t,s,r,q=this
if(!q.at)return
w=D.aAg[q.cx]
v=new C.dNZ()
u=q.ch
u=B.A(u,B.a0(u).k("ck.E"))
A.d.fA(u)
t=x.N
s=B.J(["layers",u,"skinMode",q.CW,"tone","#"+B.v(v.$1(w.b))+B.v(v.$1(w.c))+B.v(v.$1(w.d)),"sel",q.cy,"bpm",A.h.R(q.k4),"spin",q.go],t,x.cK)
r=A.S.au(s,null)
if(r===q.ay)return
q.ay=r
v=q.as
if(v!=null){u=B.S(t,x.z)
u.n(0,"t","state")
u.u(0,s)
v.fl(0,u)}},
ajB(d){return this.cz8(d)},
cz8(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$ajB=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
r=A.cN.aM(A.a.aZ(d,A.a.cd(d,",")+1))
w=6
return B.b(B.axp(B.a([B.cHe(r,"image/png","body.png")],x.fH),null,"Made in NGMY Core Protocol"),$async$ajB)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
p=s.c
if(p!=null)p.L(x.q).f.T(I.aWk)
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$ajB,v)},
aAT(d){var w=d.b
if(w==="skin")return this.CW>0
return this.ch.q(0,w)},
mO(d){var w,v=this
if(v.d==null)return
w=(v.k3+=d)*v.k4/60
if(v.ok&&v.ch.q(0,"organ")&&A.h.bb(w)!==A.h.bb(v.p1)){E.XT("kick",0,0.4)
v.Ve(170,new C.dOm())}v.p1=w
return},
afg(d){var w,v,u,t,s=this
s.l(new C.dO_(s,d))
if(d==null){s.fy=D.Mz
s.fr=1
w=s.as
if(w!=null)w.fl(0,B.J(["t","focus","group",null],x.N,x.z))
return}w=s.d.e
v=B.U(w).k("X<1>")
u=B.A(new B.X(w,new C.dO0(d),v),v.k("K.E"))
t=A.d.gH(u).b
if(t!=="skin"&&!s.ch.q(0,t)){s.ch.K(0,t)
if(s.CW===2)s.CW=1}s.aBo()
w=s.as
if(w!=null)w.fl(0,B.J(["t","focus","group",d],x.N,x.z))
s.id=0
s.cBE(t,d)
return},
cBE(d,e){var w,v="noise"
switch(d){case"organ":if(e==="Heart"){E.XT("kick",0,0.8)
this.Ve(260,new C.dO1())}else if(e==="Lungs"||e==="Windpipe"||e==="Diaphragm")G.dH(420,"",420,-0.5,0.28,v)
else if(e==="Brain"||e==="Spinal cord")for(w=0;w<4;++w)this.Ve(w*70,new C.dO2(this))
else if(A.a.q(e,"intestine")||e==="Stomach")G.dH(110,"",360,0.7,0.3,"saw")
else E.hc_("organic",6+A.n.F(e.length,8),200,0.6)
break
case"bone":G.dH(210+e.length*4,"",80,0.6,0.55,"tri")
G.dH(2400,"",20,0,0.3,v)
break
case"muscle":G.dH(70,"",150,1,0.6,"sine")
break
case"vessel":G.dH(300,"",380,0.4,0.22,v)
E.XT("kick",0,0.3)
break
default:E.hc_("organic",2+A.n.F(e.length,6),200,0.4)}},
cGg(d){this.l(new C.dO4(this,d))},
b0O(){var w,v,u,t,s,r,q,p=this,o=B.aS(x.N)
for(w=p.d.e,v=w.length,u=p.ch,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
if(p.aAT(s))r=!(s.b==="skin"&&u.a!==0)
else r=!1
if(r)o.K(0,s.a)}q=B.A(o,o.$ti.k("ck.E"))
w=q.length
if(w===0)return
p.p3=q[p.RG.aL(w)]
p.R8=""},
bZY(d){var w,v,u=this
u.id=0
if(u.p2&&u.p3!=null){if(d==null)return
w=d===u.p3
u.l(new C.dNT(u,w,d))
v=x.t
C.JP("bell",w?B.a([0,4,7,12],v):B.a([0,1],v),600,0.45)
if(w)u.Ve(1100,new C.dNU(u))
return}if(d==null){if(u.cy!=null)u.afg(null)
return}u.afg(d)},
c2w(d,e){var w,v=this,u=null,t=B.p(18),s=B.M(A.ca.j(0.5),A.r,1)
if(v.p2){w=v.p3
w=B.c(w==null?"Turn the quiz off and on to start":"Find the "+w.toLowerCase()+"   \xb7   score "+v.p4+"\n"+v.R8,u,u,u,u,u,u,D.fHi,u,u,u)}else if(d==null||e==null)w=D.fW0
else{w=x.p
w=B.B(B.a([B.E(B.x(B.a([B.c(d+"  \xb7  "+e.a,u,u,u,u,u,u,A.hr,u,u,u),A.cT,B.c(e.b,u,u,u,u,u,u,A_.F8,u,u,u)],w),A.B,u,A.e,A.O,0,A.p),1),B.aK(u,u,u,u,D.c0j,u,u,u,new C.dNV(v),u,u,u,u,"Back to the whole body",A.cu)],w),A.B,u,A.e,A.j,0,u,u)}return B.r(u,w,A.f,u,u,new B.q(I.Zp,u,s,t,u,u,A.o),u,u,u,u,U.an7,u,u,u)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:D.dMp.h(0,g)
i.aBo()
w=B.a([],x.s)
v=i.d
v=v==null?h:v.e
if(v==null)v=D.drI
u=v.length
t=i.ch
s=0
for(;s<v.length;v.length===u||(0,B.H)(v),++s){r=v[s]
if(i.aAT(r))q=r.b==="skin"&&t.a!==0
else q=!0
if(q)continue
q=r.a
if(!A.d.q(w,q))w.push(q)}v=x.p
u=B.a([B.aK(h,h,h,h,I.oJ,h,h,h,new C.dOb(i),h,h,h,h,"Share",h)],v)
q=B.a([],v)
p=i.as
if((p==null?h:p.b!=null)===!0){p=p.b
q.push(p==null?A.bL:B.C2(h,A.oV,p))}p=i.ax
o=p?0:1
q.push(new B.dt(p,B.xA(B.r(A.A,B.x(D.dBR,A.m,h,A.e,A.O,0,A.p),A.f,h,h,D.b9e,h,h,D.hIP,h,h,h,h,h),A.b4,A.nz,o),h))
q=B.x(B.a([B.E(new B.an(A.a0,h,A.b_,A.t,q,h),1),new B.C(F.amN,i.c2w(g,f),h)],v),A.m,h,A.e,A.j,0,A.p)
p=B.a([],v)
for(s=0;s<5;++s){n=D.dib[s]
o=n.a
m=o==="skin"
if(m){l=i.CW
if(l===2)l="Skin"
else l=l===1?"Skin (see-through)":"Skin off"}else l=n.b
o=m?i.CW>0:t.q(0,o)
p.push(new E.e_(l,o,new C.dOc(i,n),n.c,A.ca,h))}p=B.a([new E.fj(p,h,h)],v)
if(!i.p2&&w.length!==0){o=B.a([],v)
for(m=w.length,s=0;s<w.length;w.length===m||(0,B.H)(w),++s){k=w[s]
o.push(new E.e_(k,k===i.cy,new C.dOd(i,k),h,A.aW,h))}p.push(new E.fj(o,"FIND",h))}if(t.q(0,"organ")){o=i.k4
p.push(E.j6(A.c7,""+A.h.R(o)+" beats/min","Heart rate",180,40,new C.dOe(i),o))}if(i.CW>0&&t.a===0){o=B.a([],v)
for(j=0;j<5;++j)o.push(new E.Gh(D.aAg[j],i.cx===j,new C.dOf(i,j),!1,h))
p.push(new E.fj(o,"SKIN",h))}o=i.go
m=i.p2
l=m?"Quiz on":"Quiz"
v=B.a([new E.e_("Spin",o,new C.dOg(i),D.aqS,A.aI,h),new E.fJ(A.nO,"Reset view",new C.dOh(i),A.c,h),new E.e_(l,m,new C.dOi(i),A.Ie,A.aW,h)],v)
if(t.q(0,"organ"))v.push(new E.e_("Heartbeat sound",i.ok,new C.dOj(i),T.nR,A.c7,h))
p.push(new E.fj(v,h,h))
return E.lV(A.ca,u,"A 3D human you can explore.\n\nDrag with one finger to turn the body all the way round. Pinch with two fingers to zoom in and out. Tap any part of the body to fly in close and read about it.\n\nUse the layer buttons to look inside: Skin, Muscles, Organs, Skeleton and Blood vessels. You can have several on at once. The skin turns see-through so you can see what is inside. Tap Skin again to make it solid or switch it off.\n\nReal 3D anatomy from BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International. The model is an adult male reference.\n\nThe list under the buttons names every part: tap a name to find it. In Organs you can watch the lungs breathe and the heart beat, and change the heart rate.\n\nTurn on Quiz and tap the part you are asked to find.",q,"BODY EXPLORER",B.x(p,A.m,h,A.e,A.O,0,A.p))}}
C.aNE.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.aNF.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzh()}}
C.c7z.prototype={
l_(d,e){var w,v,u,t=this
if(t.b!=null)return
w=B.aF(e,"</script","<\\/script")
v=$.hE5
$.hE5=v+1
u="ngmy-body-viewer-"+v
$.w6()
$.pq().oy(u,new C.c7A(t,'<!doctype html>\n<html><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">\n<style>\nhtml,body{margin:0;height:100%;overflow:hidden;background:#07080f;touch-action:none;-webkit-user-select:none;user-select:none}\ncanvas{display:block;width:100%;height:100%;outline:none}\n#msg{position:fixed;left:0;right:0;top:46%;text-align:center;color:#8a93a6;font:600 13px -apple-system,Roboto,sans-serif;letter-spacing:.4px}\n</style></head>\n<body><div id="msg">Loading the body\u2026</div>\n<script>'+w+"</script>\n<script>\n(function(){\n'use strict';\nfunction post(m){ try{ parent.postMessage(m,'*'); }catch(e){} }\nwindow.addEventListener('error',function(e){ post({ngmyBody:'error',text:String(e.message||e)}); });\nvar THREE=window.THREE;\nvar renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});\nrenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));\nrenderer.outputColorSpace=THREE.SRGBColorSpace;\nrenderer.toneMapping=THREE.ACESFilmicToneMapping;\nrenderer.toneMappingExposure=0.88;\nrenderer.setClearColor(0x07080f,1);\ndocument.body.appendChild(renderer.domElement);\n\nvar scene=new THREE.Scene();\nvar camera=new THREE.PerspectiveCamera(19.3,1,0.05,30);\n\n// A soft studio environment so glossy parts have something to reflect.\n(function(){\n  var env=new THREE.Scene();\n  var sky=new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,\n    vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',\n    fragmentShader:'varying vec3 p;void main(){vec3 top=vec3(.50,.58,.78),mid=vec3(.20,.22,.28),bot=vec3(.06,.05,.05);vec3 c=p.y>0.?mix(mid,top,pow(p.y,.7)):mix(mid,bot,-p.y);gl_FragColor=vec4(c,1.);}'}));\n  env.add(sky);\n  function box(w,h,x,y,z,k,col){\n    var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));\n    m.material.color.multiplyScalar(k); m.position.set(x,y,z); m.lookAt(0,0,0); env.add(m);\n  }\n  box(5,4,-5,3.5,5,7,new THREE.Color(1,.93,.85));   // warm key softbox\n  box(3,6,6,1,2,3.2,new THREE.Color(.7,.8,1));      // cool fill\n  box(6,1.2,0,6,-3,4,new THREE.Color(1,1,1));       // top back strip\n  var pm=new THREE.PMREMGenerator(renderer);\n  scene.environment=pm.fromScene(env,0.03).texture;\n  pm.dispose();\n})();\n\nscene.add(new THREE.HemisphereLight(0xcfe0ff,0x3a2a22,0.22));\nvar key=new THREE.DirectionalLight(0xfff1e0,1.35); key.position.set(-1.6,2.4,3.2); scene.add(key);\nvar rim=new THREE.DirectionalLight(0x9ec5ff,0.9); rim.position.set(2.6,1.2,-2.6); scene.add(rim);\nvar fill=new THREE.DirectionalLight(0xffd9c4,0.35); fill.position.set(2.5,0.2,2); scene.add(fill);\n\n// Floor shadow.\n(function(){\n  var c=document.createElement('canvas'); c.width=c.height=128;\n  var g=c.getContext('2d'), r=g.createRadialGradient(64,64,4,64,64,62);\n  r.addColorStop(0,'rgba(0,0,0,.65)'); r.addColorStop(1,'rgba(0,0,0,0)');\n  g.fillStyle=r; g.fillRect(0,0,128,128);\n  var m=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.62),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));\n  m.rotation.x=-Math.PI/2; m.position.y=-0.002; scene.add(m);\n  window.__floor=m;\n})();\n\nvar pitchG=new THREE.Group(), yawG=new THREE.Group(), model=new THREE.Group();\nscene.add(pitchG); pitchG.add(yawG); yawG.add(model);\npitchG.add(window.__floor); // the shadow turns with the pitch only\n\nvar parts=[];            // {group,layer,fixed,anim,mesh,mat,center,color}\nvar S={layers:[],skinMode:2,tone:'#E2AE86',sel:null,bpm:72,spin:true,quiz:false};\nvar yaw=0.5,pitch=0.05,zoom=1,zoomGoal=1,idle=0,t=0;\nvar target=new THREE.Vector3(0,0.5,0),targetGoal=new THREE.Vector3(0,0.5,0);\nvar DIST=3.2;\n\nfunction ghostMat(){\n  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,\n    vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',\n    fragmentShader:'varying vec3 n;varying vec3 v;uniform float k;void main(){float r=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(.67,.82,.94,(.035+.34*r)*k);}',\n    uniforms:{k:{value:1}}});\n}\n// Inside parts: at every point the surface is lit on the side that faces you (the same at every corner, so it stays smooth).\nfunction faceYou(m){ m.onBeforeCompile=function(sh){\n  sh.vertexShader=sh.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>'+String.fromCharCode(10)+' if(dot(transformedNormal,-(modelViewMatrix*vec4(position,1.0)).xyz)<0.0) transformedNormal=-transformedNormal;');\n  sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); }; return m; }\nfunction makeMat(layer,color,fixed,group){\n  var c=new THREE.Color(color);\n  var m;\n  if(layer==='skin'){\n    if(group==='Hair'){\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:1,sheenRoughness:.35,sheenColor:new THREE.Color(0x8a6a50),side:THREE.DoubleSide});\n    }else{\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:.8,sheenRoughness:.4,sheenColor:new THREE.Color(0xffb59c),clearcoat:.1,clearcoatRoughness:.45,envMapIntensity:.5,side:THREE.DoubleSide});\n      m.onBeforeCompile=function(sh){ sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); };\n      m.emissive=c.clone().multiplyScalar(.05); // light that scatters inside skin\n    }\n  }else if(layer==='muscle'){\n    c.multiplyScalar(.72);\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.4,sheen:.3,sheenRoughness:.5,sheenColor:new THREE.Color(0xc02a20),side:THREE.DoubleSide});\n  }else if(layer==='organ'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,clearcoat:.3,clearcoatRoughness:.35,sheen:.5,sheenRoughness:.4,sheenColor:new THREE.Color(0xffa0a0),side:THREE.DoubleSide});\n  }else if(layer==='bone'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.18,clearcoatRoughness:.5,side:THREE.DoubleSide});\n  }else{\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.45,metalness:0,clearcoat:.3,clearcoatRoughness:.3,side:THREE.DoubleSide});\n  }\n  if(layer!=='skin'||group==='Hair'||group==='Eyes'||group==='Lips') faceYou(m);\n  return m;\n}\n\nvar LAYERS=['skin','muscle','organ','bone','vessel'];\nfunction load(bytes){\n  var buf=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);\n  var d=new DataView(buf), o=4, n=d.getUint32(o,true); o+=4;\n  var heads=[];\n  for(var i=0;i<n;i++){\n    var len=d.getUint8(o++), name='';\n    for(var k=0;k<len;k++) name+=String.fromCharCode(d.getUint8(o+k));\n    o+=len;\n    var layer=d.getUint8(o++), r=d.getUint8(o),g=d.getUint8(o+1),b=d.getUint8(o+2); o+=3;\n    var anim=d.getUint8(o++), nv=d.getUint32(o,true); o+=4; var nt=d.getUint32(o,true); o+=4;\n    heads.push({name:name,layer:LAYERS[layer],color:(r<<16)|(g<<8)|b,anim:anim,nv:nv,nt:nt});\n  }\n  for(var gi=0;gi<heads.length;gi++){\n    var h=heads[gi];\n    var pos16=new Int16Array(buf.slice(o,o+h.nv*6)); o+=h.nv*6;\n    var idx=new Uint16Array(buf.slice(o,o+h.nt*6)); o+=h.nt*6;\n    var pos=new Float32Array(h.nv*3);\n    var minx=1e9,miny=1e9,minz=1e9,maxx=-1e9,maxy=-1e9,maxz=-1e9,sx=0,sy=0,sz=0;\n    for(var v=0;v<h.nv;v++){\n      var x=pos16[v*3]/30000,y=pos16[v*3+1]/30000,z=pos16[v*3+2]/30000;\n      pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;\n      if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y;if(z<minz)minz=z;if(z>maxz)maxz=z;\n      sx+=x;sy+=y;sz+=z;\n    }\n    var cx=sx/Math.max(1,h.nv),cy=sy/Math.max(1,h.nv),cz=sz/Math.max(1,h.nv);\n    // Move the points so the part's own centre is the origin; the heart and lungs can then grow from their middle.\n    for(var v2=0;v2<h.nv;v2++){pos[v2*3]-=cx;pos[v2*3+1]-=cy;pos[v2*3+2]-=cz;}\n    var geo=new THREE.BufferGeometry();\n    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));\n    geo.setIndex(new THREE.BufferAttribute(idx,1));\n    if(h.layer==='skin'&&h.name!=='Hair'&&h.name!=='Eyes'&&h.name!=='Lips'){ geo.computeVertexNormals(); } else { tensorNormals(geo); }\n    geo.computeBoundingSphere();\n    var fixed=(h.name==='Hair'||h.name==='Lips'||h.name==='Eyes');\n    var mat=makeMat(h.layer,h.layer==='organ'&&h.name==='Lungs'?0xE6A2AC:h.color,fixed,h.name);\n    var mesh=new THREE.Mesh(geo,mat);\n    mesh.position.set(cx,cy,cz);\n    mesh.userData.part=gi;\n    model.add(mesh);\n    var back=null;\n    parts.push({group:h.name,layer:h.layer,fixed:fixed,back:back,anim:h.anim,mesh:mesh,mat:mat,ghost:null,center:new THREE.Vector3(cx,cy,cz),\n      min:new THREE.Vector3(minx,miny,minz),max:new THREE.Vector3(maxx,maxy,maxz),color:h.color});\n  }\n  weldSkin();\n  document.getElementById('msg').style.display='none';\n  applyState();\n  post({ngmyBody:'parts',count:parts.length});\n}\n\n// The skin comes in several pieces (head, neck, chest, arms...). Smooth the shading across the joins.\n// The main direction of the surface at every point: it does not matter which way a triangle was wound.\nfunction tensorNormals(geo){\n  var pos=geo.attributes.position.array, idx=geo.index.array, nv=pos.length/3;\n  var T=new Float64Array(nv*6);\n  for(var t=0;t<idx.length;t+=3){\n    var a=idx[t],b=idx[t+1],d=idx[t+2];\n    var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n    var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n    var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx, ar=Math.hypot(nx,ny,nz);\n    if(ar<1e-14) continue;\n    var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n    for(var q=0;q<3;q++){ var k=ids[q]*6; T[k]+=ar*tx*tx; T[k+1]+=ar*tx*ty; T[k+2]+=ar*tx*tz; T[k+3]+=ar*ty*ty; T[k+4]+=ar*ty*tz; T[k+5]+=ar*tz*tz; }\n  }\n  var nrm=new Float32Array(nv*3);\n  for(var v=0;v<nv;v++){\n    var k2=v*6, x=.577,y=.577,z=.577;\n    for(var it=0;it<10;it++){\n      var X=T[k2]*x+T[k2+1]*y+T[k2+2]*z, Y=T[k2+1]*x+T[k2+3]*y+T[k2+4]*z, Z=T[k2+2]*x+T[k2+4]*y+T[k2+5]*z;\n      var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n    }\n    nrm[v*3]=x; nrm[v*3+1]=y; nrm[v*3+2]=z;\n  }\n  geo.setAttribute('normal',new THREE.BufferAttribute(nrm,3));\n}\n\nfunction weldSkin(){\n  var map=new Map(), list=[];\n  function key(x,y,z){ return Math.round(x*20000)+','+Math.round(y*20000)+','+Math.round(z*20000); }\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.layer!=='skin'||p.group==='Hair'||p.group==='Eyes'||p.group==='Lips') continue;\n    var pos=p.mesh.geometry.attributes.position.array, idx=p.mesh.geometry.index.array, c=p.center;\n    var keys=new Array(pos.length/3);\n    for(var v=0;v<keys.length;v++){\n      var k=key(pos[v*3]+c.x,pos[v*3+1]+c.y,pos[v*3+2]+c.z), e=map.get(k);\n      if(!e){ e=[0,0,0,0,0,0,0,0,0]; map.set(k,e); }\n      keys[v]=e;\n    }\n    for(var t=0;t<idx.length;t+=3){\n      var a=idx[t],b=idx[t+1],d=idx[t+2];\n      var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n      var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n      var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      var ar=Math.hypot(nx,ny,nz); if(ar<1e-14) continue;\n      var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n      for(var q=0;q<3;q++){\n        var e2=keys[ids[q]];\n        e2[0]+=nx; e2[1]+=ny; e2[2]+=nz;                       // with the way each triangle faces\n        e2[3]+=ar*tx*tx; e2[4]+=ar*tx*ty; e2[5]+=ar*tx*tz; e2[6]+=ar*ty*ty; e2[7]+=ar*ty*tz; e2[8]+=ar*tz*tz; // and without\n      }\n    }\n    list.push({p:p,keys:keys});\n  }\n  // The surface's main direction at each point does not care which way a stray triangle faces; the majority sets the sign.\n  for(var j=0;j<list.length;j++){\n    var L=list[j], nrm=L.p.mesh.geometry.attributes.normal;\n    for(var v2=0;v2<L.keys.length;v2++){\n      var e3=L.keys[v2];\n      if(!e3.done){\n        var x=.577,y=.577,z=.577;\n        for(var it=0;it<10;it++){\n          var X=e3[3]*x+e3[4]*y+e3[5]*z, Y=e3[4]*x+e3[6]*y+e3[7]*z, Z=e3[5]*x+e3[7]*y+e3[8]*z;\n          var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n        }\n        if(x*e3[0]+y*e3[1]+z*e3[2]<0){ x=-x; y=-y; z=-z; }\n        e3.n=[x,y,z]; e3.done=true;\n      }\n      nrm.setXYZ(v2,e3.n[0],e3.n[1],e3.n[2]);\n    }\n    nrm.needsUpdate=true;\n  }\n}\n\nfunction innerOn(){ return S.layers.length>0; }\nfunction partOn(p){ return p.layer==='skin' ? S.skinMode>0 : S.layers.indexOf(p.layer)>=0; }\nvar tmpC=new THREE.Color();\nfunction applyState(){\n  var tone=new THREE.Color(S.tone);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i], on=partOn(p);\n    var ghost=p.layer==='skin'&&S.skinMode===1;\n    p.mesh.visible=on;\n    if(!on) continue;\n    if(ghost){\n      if(!p.ghost) p.ghost=ghostMat();\n      p.mesh.material=p.ghost;\n      p.mesh.renderOrder=5;\n      continue;\n    }\n    p.mesh.material=p.mat;\n    p.mesh.renderOrder=0;\n    if(p.layer==='skin'&&!p.fixed){ p.mat.color.copy(tone); if(p.mat.emissive) p.mat.emissive.copy(tone).multiplyScalar(.05); }\n    var a=1;\n    if(S.sel&&p.group!==S.sel) a*= p.layer==='skin'?0.6:0.3;\n    p.mat.opacity=a; p.mat.transparent=a<1; p.mat.depthWrite=a>=1; p.mat.needsUpdate=true;\n  }\n}\n\nfunction focusOn(group){\n  idle=0;\n  if(!group){ targetGoal.set(0,0.5,0); zoomGoal=1; return; }\n  var mn=new THREE.Vector3(9,9,9), mx=new THREE.Vector3(-9,-9,-9), n=0;\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.group!==group) continue;\n    var g=p.mesh.geometry; g.computeBoundingBox(); var bb=g.boundingBox;\n    mn.min(bb.min.clone().add(p.center)); mx.max(bb.max.clone().add(p.center)); n++;\n  }\n  if(!n) return;\n  var c=mn.clone().add(mx).multiplyScalar(.5), sz=Math.max(mx.x-mn.x,mx.y-mn.y);\n  targetGoal.copy(c);\n  zoomGoal=Math.min(7,Math.max(1,0.62/Math.max(sz,0.06)));\n}\n\nwindow.addEventListener('message',function(e){\n  var m=e.data; if(!m||typeof m!=='object') return;\n  try{\n    if(m.t==='init'){ load(m.data); }\n    else if(m.t==='state'){ for(var k in m) if(k!=='t') S[k]=m[k]; applyState(); }\n    else if(m.t==='focus'){ focusOn(m.group); }\n    else if(m.t==='reset'){ yaw=0.5; pitch=0.05; zoomGoal=1; targetGoal.set(0,0.5,0); idle=0; }\n    else if(m.t==='shot'){ render(); post({ngmyBody:'shot',data:renderer.domElement.toDataURL('image/png')}); }\n  }catch(err){ post({ngmyBody:'error',text:String(err&&err.stack||err)}); }\n});\n\n// \u2500\u2500 Touch and mouse: drag to turn, pinch to zoom, tap to pick \u2500\u2500\nvar pts={}, startPos=null, moved=false, pinch0=0, zoom0=1;\nvar el=renderer.domElement;\nel.addEventListener('pointerdown',function(e){\n  el.setPointerCapture(e.pointerId); pts[e.pointerId]={x:e.clientX,y:e.clientY}; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length===1){ startPos={x:e.clientX,y:e.clientY}; moved=false; }\n  if(ids.length===2){ var a=pts[ids[0]],b=pts[ids[1]]; pinch0=Math.hypot(a.x-b.x,a.y-b.y); zoom0=zoomGoal; moved=true; }\n});\nel.addEventListener('pointermove',function(e){\n  var p=pts[e.pointerId]; if(!p) return; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length>=2){\n    pts[e.pointerId]={x:e.clientX,y:e.clientY};\n    var a=pts[ids[0]],b=pts[ids[1]]; var d=Math.hypot(a.x-b.x,a.y-b.y);\n    if(pinch0>0) zoomGoal=Math.min(8,Math.max(0.6,zoom0*d/pinch0));\n    return;\n  }\n  var dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY;\n  if(startPos&&Math.hypot(e.clientX-startPos.x,e.clientY-startPos.y)>6) moved=true;\n  yaw-=dx*0.011; pitch=Math.min(1.2,Math.max(-1.2,pitch+dy*0.008));\n});\nfunction up(e){\n  var had=pts[e.pointerId]; delete pts[e.pointerId];\n  if(had&&!moved&&Object.keys(pts).length===0&&e.type==='pointerup') tap(e.clientX,e.clientY);\n  if(Object.keys(pts).length===0) startPos=null;\n}\nel.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);\nel.addEventListener('wheel',function(e){ e.preventDefault(); zoomGoal=Math.min(8,Math.max(0.6,zoomGoal*(e.deltaY<0?1.1:0.91))); idle=0; },{passive:false});\n\nvar ray=new THREE.Raycaster();\nfunction tap(x,y){\n  idle=0;\n  var r=el.getBoundingClientRect();\n  ray.setFromCamera(new THREE.Vector2(((x-r.left)/r.width)*2-1,-((y-r.top)/r.height)*2+1),camera);\n  var list=[];\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i];\n    if(!p.mesh.visible) continue;\n    if(p.layer==='skin'&&innerOn()) continue;\n    list.push(p.mesh);\n  }\n  var hits=ray.intersectObjects(list,false);\n  var g=null;\n  if(hits.length){ g=parts[hits[0].object.userData.part].group; }\n  post({ngmyBody:'pick',group:g});\n}\n\nfunction resize(){\n  var w=window.innerWidth||el.clientWidth, h=window.innerHeight||el.clientHeight;\n  renderer.setSize(w,h,false);\n  camera.aspect=w/Math.max(1,h);\n  // Keep the whole body in view on a narrow screen as well as a wide one.\n  camera.fov=19.3;\n  if(camera.aspect<0.62){ camera.fov=2*Math.atan(Math.tan(19.3*Math.PI/360)*(0.62/camera.aspect))*180/Math.PI; }\n  camera.updateProjectionMatrix();\n}\nwindow.addEventListener('resize',resize); resize();\n\nvar last=performance.now();\nfunction render(){\n  var beat=(t*S.bpm/60)%1;\n  var heart=1+0.16*Math.exp(-beat*7)+0.09*Math.exp(-Math.pow((beat-0.28)*9,2));\n  var breath=1+0.05*Math.sin(t*1.3);\n  var pulse=0.5+0.5*Math.sin(t*6);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(!p.mesh.visible) continue;\n    var s=p.anim===1?heart:(p.anim===2?breath:1); p.mesh.scale.setScalar(s);\n    if(p.mesh.material===p.mat){\n      if(p.group===S.sel){ p.mat.emissive.setRGB(.35*(.6+.4*pulse),.3*(.6+.4*pulse),.3*(.6+.4*pulse)); }\n      else if(p.layer==='skin'&&!p.fixed&&p.group!=='Hair'){ p.mat.emissive.copy(p.mat.color).multiplyScalar(.05); }\n      else { p.mat.emissive.setRGB(0,0,0); }\n    }\n  }\n  yawG.rotation.y=yaw; pitchG.rotation.x=pitch;\n  model.position.set(-target.x,-target.y,-target.z);\n  camera.position.set(0,0,DIST); camera.lookAt(0,0,0);\n  if(camera.zoom!==zoom){ camera.zoom=zoom; camera.updateProjectionMatrix(); }\n  window.__floor.position.y=-target.y-0.002;\n  renderer.render(scene,camera);\n}\nfunction frame(now){\n  requestAnimationFrame(frame);\n  var dt=Math.min(0.05,(now-last)/1000); last=now;\n  t+=dt; idle+=dt;\n  if(S.spin&&idle>1.5&&!S.sel) yaw+=dt*0.35;\n  var k=1-Math.exp(-dt*5);\n  zoom+=(zoomGoal-zoom)*k;\n  target.x+=(targetGoal.x-target.x)*k; target.y+=(targetGoal.y-target.y)*k; target.z+=(targetGoal.z-target.z)*k;\n  if(parts.length) render();\n}\nrequestAnimationFrame(frame);\npost({ngmyBody:'ready'});\n})();\n</script></body></html>"),!0)
v=window
v.toString
t.d=B.fF(v,"message",new C.c7B(t),!1,x.gA)
t.b=u},
fl(d,e){var w,v
try{w=this.c
if(w!=null){w=B.RL(w.contentWindow)
if(w!=null)J.ajK(w,e,"*")}}catch(v){}}}
C.yL.prototype={}
C.Dj.prototype={}
C.o_.prototype={}
C.bdF.prototype={}
C.W3.prototype={
S(){var w=x.N,v=x.y,u=x.S
return new C.aFa(B.S(w,x.a2),B.a([],x.cB),B.S(w,v),B.S(w,v),B.S(w,u),A.aw,A.J,A.J,B.aS(u),$,A.bA,0,B.a([],x.X),null,null)}}
C.aFa.prototype={
a1(){var w=this
w.a3()
w.mw()
w.aee()
$.aU.ry$.push(new C.dQ1(w))},
aee(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$aee=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$aee)
case 6:q=e.oH("ngmy_circuit_passed_v1")
r=q==null?A.M:q
if(s.c!=null)s.l(new C.dPG(s,r))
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
return B.i($async$aee,v)},
aey(d){return this.c6E(d)},
c6E(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$aey=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.cx.K(0,d)
u=3
w=6
return B.b(B.aB(),$async$aey)
case 6:r=f
q=s.cx
p=B.a0(q).k("kW<ck.E,m>")
q=B.A(new B.kW(q,new C.dPJ(),p),p.k("K.E"))
r.aC("StringList","ngmy_circuit_passed_v1",q)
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
return B.i($async$aey,v)},
azo(d,e,f,g){var w="c"+this.y++,v=new C.Dj(w,e,f,g)
this.d.n(0,w,v)
return v},
n3(d,e,f){return this.azo(0,e,f,0)},
adA(d,e){var w
if(D.Ap.h(0,d.b).d===2)w=e===0?-14:14
else w=0
return d.c.Z(0,new B.k(-36,w))},
uH(d,e){var w,v,u,t
for(w=this.e,v=w.length,u=0;u<v;++u){t=w[u]
if(t.b===d&&t.c===e){w=this.f.h(0,t.a)
return w===!0}}return!1},
aVy(d){var w,v,u,t,s,r,q,p,o,n=this,m=d==null?n.fo$:d
for(w=n.d,v=n.f,u=n.r,t=0;t<12;++t){for(s=new B.du(w,w.r,w.e),r=!1;s.A();){q=s.d
switch(q.b){case"switch":p=u.h(0,q.a)
o=p===!0
break
case"clock":o=(A.n.eb(m,D.d_i[A.n.F(q.d,4)])&1)===0
break
case"and":p=q.a
o=n.uH(p,0)&&n.uH(p,1)
break
case"or":p=q.a
o=n.uH(p,0)||n.uH(p,1)
break
case"xor":p=q.a
o=n.uH(p,0)!==n.uH(p,1)
break
case"nand":p=q.a
o=!(n.uH(p,0)&&n.uH(p,1))
break
case"nor":p=q.a
o=!(n.uH(p,0)||n.uH(p,1))
break
case"not":o=!n.uH(q.a,0)
break
default:o=n.uH(q.a,0)}q=q.a
if(v.h(0,q)!==o){v.n(0,q,o)
r=!0}}if(!r)break}},
bSy(){return this.aVy(null)},
mO(d){var w,v,u,t,s,r,q,p,o,n=this
n.bSy()
if(!n.ax)return
for(w=n.d,w=new B.ba(w,B.a0(w).k("ba<2>")).gad(0),v=new B.eo(w,new C.dQ2()),u=n.f,t=n.w,s=0;v.A();){r=w.gN(0).a
if(u.h(0,r)===!0){q=n.fo$
p=t.h(0,r)
q=q-(p==null?-1000:p)>240}else q=!1
if(q){t.n(0,r,n.fo$)
o=s+1
G.dH(520+90*A.n.F(s,4),"",200,0,0.25,"square")
s=o}}},
azp(d){var w=this
w.d.a6(0)
A.d.a6(w.e)
w.f.a6(0)
w.r.a6(0)
w.cy=null},
my(d,e){var w=this.x
return new B.k(d*w.a,e*w.b)},
avC(d){var w=this
if(w.x.B(0,A.aw)){$.aU.ry$.push(new C.dPE(w,d))
return}w.l(new C.dPF(w,d))},
cBX(d){this.l(new C.dPK(this,d,$.bHv()[d]))},
cbh(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.ay
if(a0==null)return
w=$.bHv()[a0]
v=d.d
u=B.a0(v).k("ba<2>")
t=u.k("X<K.E>")
s=t.k("K.E")
r=B.A(new B.X(new B.ba(v,u),new C.dPz(),t),s)
A.d.b_(r,new C.dPA())
q=B.A(new B.X(new B.ba(v,u),new C.dPB(w),t),s)
v=w.c
if(r.length<v||q.length===0){d.l(new C.dPC(d,w))
return}u=d.r
p=B.dC(u,x.N,x.y)
t=x.s
o=B.a([],t)
for(s=A.n.dJ(1,v),n=w.d,m=d.f,l=x.f7,k=0;k<s;++k){j=B.a([],l)
for(i=0;i<v;++i)j.push((A.n.hb(k,i)&1)===1)
for(i=0;i<v;++i)u.n(0,r[i].a,j[i])
d.aVy(0)
h=m.h(0,A.d.gH(q).a)
g=h===!0
if(g!==n.$1(j)){h=B.a([],t)
for(i=0;i<v;++i){f=B.lx(65+i)
e=j[i]?"ON":"OFF"
h.push(f+" "+e)}h=A.d.aK(h,", ")
f=g?"ON":"OFF"
j=n.$1(j)?"ON":"OFF"
o.push(h+": yours is "+f+" but it should be "+j)}}u.a6(0)
u.u(0,p)
d.l(new C.dPD(d,o,a0))},
aAp(d){var w,v,u,t,s=this.d,r=B.a0(s).k("ba<2>")
s=B.A(new B.ba(s,r),r.k("K.E"))
r=B.U(s).k("de<1>")
s=new B.de(s,r)
s=new B.bN(s,s.gI(0),r.k("bN<ak.E>"))
w=d.a
r=r.k("ak.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
ckA(d){var w,v,u,t,s,r=this.d,q=B.a0(r).k("ba<2>")
r=B.A(new B.ba(r,q),q.k("K.E"))
q=B.U(r).k("de<1>")
r=new B.de(r,q)
r=new B.bN(r,r.gI(0),q.k("bN<ak.E>"))
w=d.a
v=d.b
q=q.k("ak.E")
while(r.A()){u=r.d
if(u==null)u=q.a(u)
t=u.c
s=w-(t.a+36)
t=v-(t.b+0)
if(Math.sqrt(s*s+t*t)<=24)return u.a}return null},
c2p(d){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=this.d,w=new B.du(w,w.r,w.e),v=d.a,u=d.b,t=null,s=44;w.A();){r=w.d
q=D.Ap.h(0,r.b).d
for(p=r.a,o=0;o<q;++o){n=this.adA(r,o)
m=v-n.a
n=u-n.b
l=Math.sqrt(m*m+n*n)
if(l<s){t=new B.y(p,o)
s=l}}}return t},
bRj(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(w=this.e,v=a0.a,u=a0.b,t=this.d,s=0;s<w.length;++s){r=w[s]
q=t.h(0,r.a)
p=t.h(0,r.b)
if(q==null||p==null)continue
for(o=r.c,n=0;n<=24;++n){m=q.c
l=m.a+36
m=m.b+0
k=this.adA(p,o)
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
cbj(d){var w,v,u,t=this,s=t.aAp(d)
if(s!=null){w=t.d.h(0,s)
w.toString
B.f8()
t.cy=s
v=w.b
if(v==="switch"){w=t.r
v=w.h(0,s)
w.n(0,s,v!==!0)
if(t.ax){w=w.h(0,s)
w.toString
G.dH(w?900:600,"",40,0,0.25,"square")}}else if(v==="clock")w.d=(w.d+1)%4
t.l(new C.dPL())
return}u=t.bRj(d)
if(u!=null)t.l(new C.dPM(t,u))
else t.l(new C.dPN(t))},
ayg(d){return this.c5E(d)},
c5E(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$ayg=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:s=t.aAp(d)
if(s==null){w=1
break}B.jK()
t.l(new C.dPI(t,s))
case 1:return B.h(u,v)}})
return B.i($async$ayg,v)},
bE4(d){if(this.x.B(0,A.aw))return
this.l(new C.dPy(this,d,A.d6))
B.f8()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:i.d.h(0,g)
g=i.ay
w=g==null?h:$.bHv()[g]
g=x.p
v=B.a([B.aK(h,h,h,h,B.W(i.ax?T.nR:A0.tq,A.af,h,h,h,21),h,h,h,new C.dPW(i),h,h,h,h,"Sound",h)],g)
u=B.a([],g)
if(w!=null){t=B.p(16)
s=A.cv.j(0.14)
r=B.M(A.cv.j(0.5),A.r,1)
q=B.a([B.c("Challenge: "+w.a,h,h,h,h,h,h,D.fGv,h,h,h),B.c(w.b,h,h,h,h,h,h,A.WF,h,h,h)],g)
p=i.ch
if(p.length!==0)q.push(new B.C(A.kQ,B.c(p,h,h,h,h,h,h,B.n(h,h,i.CW?A.be:A.f3,h,h,h,h,h,h,h,h,12,h,h,A.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),h))
u.push(B.r(h,B.B(B.a([B.E(B.x(q,A.B,h,A.e,A.j,0,A.p),1),B.bR(D.h6l,h,i.gcbg(),B.br(A.cv,h,h,h,h,h,h,h,h,h,h,A.cu))],g),A.m,h,A.e,A.j,0,h,h),A.f,h,h,new B.q(s,h,r,t,h,h,A.o),h,h,h,Z.OW,D.bFc,h,h,1/0))}u.push(B.E(B.ch(new C.dPX(i)),1))
if(f!=null){t=B.p(14)
s=A.c.j(0.06)
r=f.b
u.push(B.r(h,B.c(D.Ap.h(0,r).a+": "+D.Ap.h(0,r).e,h,h,h,h,h,h,Ah.tZ,h,h,h),A.f,h,h,new B.q(s,h,h,t,h,h,A.o),h,h,h,A.a1j,A.bX,h,h,1/0))}u=B.x(u,A.m,h,A.e,A.j,0,A.p)
t=B.a([],g)
for(s=D.Ap.gdS(D.Ap),s=s.gad(s);s.A();){r=s.gN(s)
q=new B.aL(13,13)
p=r.b
o=p.c
n=o.j(0.16)
m=new B.az(o.j(0.5),1,A.r,-1)
t.push(B.ay(h,B.r(h,B.x(B.a([B.W(p.b,o,h,h,h,20),A.bD,B.c(p.a,h,h,h,h,h,h,D.aYk,h,h,h)],g),A.m,h,A.e,A.O,0,A.p),A.f,h,h,new B.q(n,h,new B.bE(m,m,m,m),new B.bb(q,q,q,q),h,h,A.o),h,h,h,A.eM,A.H8,h,h,58),A.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.dPY(i,r),h,h,h,h,h,h,!1,A.a3))}s=B.a([],g)
for(l=0;l<4;++l){k=D.dwB[l]
s.push(new E.fJ(A.QD,k.b,new C.dPZ(i,k),A.cv,h))}s.push(new E.fJ(I.x_,"Clear",new C.dQ_(i),A.c7,h))
r=B.a([],g)
for(j=0;q=$.bHv(),j<6;++j){q=q[j]
p=i.cx.q(0,j)?A.e5:A.mj
o=i.ay
n=i.cx.q(0,j)?A.be:A.bv
r.push(new E.e_(q.a,o===j,new C.dQ0(i,j),p,n,h))}return E.lV(A.cv,v,"This is how computers think. A signal is either ON or OFF, and logic gates decide what comes next.\n\nPut parts on the board from the shelf. Drag from the right dot of one part to a left dot of another to connect them. Wires turn yellow when the signal on them is ON. Tap a Switch to flip it. Tap a wire to cut it. Press and hold a part to remove it.\n\nTap a part to read its rule. Try the Examples (including a half adder, which adds two bits, and a memory that remembers). Then try the Challenges: build the circuit that does the job, and press Check.",u,"CIRCUIT LAB",B.x(B.a([new E.fj(t,"PARTS",h),new E.fj(s,"TRY",h),new E.fj(r,"TASKS",h)],g),A.m,h,A.e,A.O,0,A.p))}}
C.bdX.prototype={
a2(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=a6.a,a4=a6.b
$.T()
w=B.L()
w.r=D.agO.gp(0)
a5.aE(new B.a1(0,0,0+a3,0+a4),w)
v=B.L()
v.r=A.c.j(0.05).gp(0)
for(u=20;u<a4;u+=28)for(t=14;t<a3;t+=28)a5.O(new B.k(t,u),1,v)
for(a3=this.b,a4=a3.e,w=a4.length,s=a3.f,r=x.v,q=a3.d,p=0;p<a4.length;a4.length===w||(0,B.H)(a4),++p){o=a4[p]
n=o.a
m=q.h(0,n)
l=q.h(0,o.b)
if(m==null||l==null)continue
k=m.c
j=k.a+36
k=k.b+0
i=a3.adA(l,o.c)
h=s.h(0,n)===!0
n=$.T()
g=B.a([],r)
f=new B.aG(n.r,A.ai,a2,a2,g)
g.push(new B.b0(j,k))
f.aa()
n=i.a
e=Math.max(40,Math.abs(n-j)*0.5)
d=i.b
d=new B.i1(j+e,k,n-e,d,n,d)
g.push(d)
n=f.f
if(n!=null)d.ai(n)
f.aa()
if(h){n=new B.ar(A.U,A.T,A.W,A.X,A.V)
n.b=A.ab
n.c=9
n.r=A.bv.j(0.28).gp(0)
n.y=M.pA
a5.ae(f,n)}n=new B.ar(A.U,A.T,A.W,A.X,A.V)
n.b=A.ab
n.c=3.2
n.d=A.bF
n.r=(h?A.eL:A.bx).gp(0)
a5.ae(f,n)}a0=a3.as
if(a0!=null&&q.h(0,a0)!=null){a1=q.h(0,a0).c.Z(0,D.K8)
i=a3.at
a3=i.a
a4=a1.a
e=Math.max(40,Math.abs(a3-a4)*0.5)
r=new B.aG($.T().r,A.ai,a2,a2,B.a([],r))
w=a1.b
r.E(new B.b0(a4,w))
s=i.b
r.E(new B.i1(a4+e,w,a3-e,s,a3,s))
s=B.L()
s.b=A.ab
s.c=3
s.r=A.af.gp(0)
a5.ae(r,s)}for(a3=new B.du(q,q.r,q.e);a3.A();)this.cbi(a5,a3.d)},
cbi(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.b,e=D.Ap.h(0,f)
e.toString
w=this.b
v=a0.a
u=w.f.h(0,v)===!0
t=B.bX(a0.c,64,64)
s=B.bv(t,A.jG)
r=w.cy===v
q=s.eN(A.cH)
$.T()
p=B.L()
p.r=A.w.j(0.55).gp(0)
p.y=A.mW
d.ap(q,p)
if(u)q=f==="led"||f==="buzzer"
else q=!1
if(q){q=a0.c
p=B.L()
p.san(new B.c_(A.A,0.5,A.x,g,0,B.a([e.c.j(0.6),A.L],x.O),g,g).aB(0,B.c0(a0.c,52)))
d.O(q,52,p)}q=s.eN(A.cZ)
p=B.L()
o=e.c
p.r=B.ap(o,A.w,0.65).gp(0)
d.ap(q,p)
n=u?0.35:0
q=B.L()
p=B.ap(o,A.c,0.1+n)
p.toString
m=B.ap(o,A.w,u?0.2:0.45)
m.toString
q.san(new B.ab(A.aZ,A.b1,A.x,B.a([p,m],x.O),g,g).aB(0,t))
d.ap(s,q)
q=B.L()
q.b=A.ab
q.c=r?2.6:1.2
q.r=(r?A.c:A.c.j(0.35)).gp(0)
d.ap(s,q)
if(f==="switch"){v=w.r.h(0,v)
l=v===!0?F.oG:D.bUY}else l=e.b
k=C.hdP(B.lx(l.a),30,A.c,l.b,g,A.F)
v=a0.c
q=k.b
p=q.c
q=q.a.c
k.a2(d,v.aG(0,new B.k(p/2,q.gb2(q)/2)))
j=C.hdP(e.a,10.5,A.c,g,g,A.F)
j.a2(d,a0.c.Z(0,new B.k(-j.b.c/2,38)))
e=e.d
if(e===0||f==="led"||f==="buzzer")f=u?"ON":"OFF"
else f=""
i=C.hdP(f,9,u?A.eL:A.bW,g,g,A.u)
i.a2(d,a0.c.Z(0,new B.k(-i.b.c/2,51)))
for(h=0;h<e;++h)this.b1u(d,w.adA(a0,h),o)
this.b1u(d,a0.c.Z(0,D.K8),o)},
b1u(d,e,f){var w
$.T()
w=B.L()
w.r=D.agO.gp(0)
d.O(e,8.5,w)
w=B.L()
w.b=A.ab
w.c=2.2
w.r=f.gp(0)
d.O(e,8.5,w)
w=B.L()
w.r=A.c.gp(0)
d.O(e,3.2,w)},
aF(d){return!0}}
C.aNJ.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bAl.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzm()}}
C.Oz.prototype={
S(){return new C.aFq(B.lU(0,null,null))}}
C.Ln.prototype={
a8(){return"_UnfoldStyle."+this.b}}
C.Bd.prototype={}
C.aFq.prototype={
a1(){this.a3()
B.bP(A.qK,C.iuj(),x.H)},
cbp(d,e){var w=this,v=w.e
if(v.f.length!==0){v=v.gcn(0).at
v.toString
w.f=v}w.l(new C.dW0(w,e))},
c4n(){var w=this
w.e.t()
w.e=B.lU(w.f,null,null)
w.l(new C.dW_(w))},
t(){this.e.t()
this.a4()},
C(d){var w=this,v=null,u=w.d,t=u==null,s=t&&B.Q(d).ax.a===A.da?A.c:A.c4
return B.pT(t,B.cc(v,s,t?new C.bug(w.e,w.gcbo(w),new C.dW1(d),v):new C.aJI(u,new B.b9(u.b,x.W)),v,!1,!1,v,!1),new C.dW2(w,u),x.K)}}
C.bvT.prototype={}
C.bug.prototype={
b1v(d,e,f){var w=null,v=B.c(d,w,w,w,w,w,w,B.n(w,w,f?A.by:A.c,w,w,w,w,w,w,w,w,12.5,w,w,A.u,w,w,!0,w,1.6,w,w,w,w,w,w),w,w,w)
return new B.C(U.a1H,B.x(B.a([v,A.bD,B.c(e,w,w,w,w,w,w,B.n(w,w,f?A.cw:A.c.j(0.5),w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.B,w,A.e,A.j,0,A.p),w)},
C(d){var w,v,u,t=this,s=null,r=B.Q(d).ax.a===A.da,q=B.aH(d,A.e9,x.w).w,p=B.aK(s,s,s,s,B.W(A.eR,r?A.by:A.af,s,s,s,20),s,s,D.hJe,t.e,s,s,s,s,s,s)
if(r)w=new B.q(A.c,s,s,B.p(14),A.IY,s,A.o)
else{w=B.a([A.aI.j(0.22),A.aI.j(0.06)],x.O)
v=B.p(14)
w=new B.q(s,s,B.M(A.aI.j(0.75),A.r,1.6),v,B.a([new B.ad(0,A.I,A.aI.j(0.22),A.J,8)],x.V),new B.ab(A.aC,A.aG,A.x,w,s,s),A.o)}v=B.c("\ud83e\uddea Core Protocol",s,s,s,s,s,s,B.n(s,s,r?A.by:A.c,s,s,s,s,s,s,s,s,15,s,s,A.u,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)
u=x.p
w=B.B(B.a([p,B.E(B.at(B.r(s,B.x(B.a([v,B.c("Play, make things, keep them.",s,s,s,s,s,s,B.n(s,s,r?A.cw:A.aR,s,s,s,s,s,s,s,s,10.5,s,s,s,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)],u),A.m,s,A.e,A.O,0,A.p),A.f,s,s,w,s,s,D.hJj,s,A4.anG,s,s,s),s,s,s),1),A.tU],u),A.m,s,A.e,A.j,0,s,s)
v=t.b1v("STUDIOS","Play, make things, and keep what you make",r)
$.bHw()
return B.bo(!1,B.x(B.a([B.E(B.xN(0,s,A.t,t.c,A.y,s,s,s,s,s,!1,s,A.ah,!1,B.a([new B.rm(new B.R(8,q.r.b+6,8,4),new B.nu(w,s),s),new B.nu(v,s),new B.rm(A.ih,B.Zj(new B.pV(new C.f8b(d),9,!0,!0,!0,0,B.uI(),s),D.aWa),s),new B.nu(t.b1v("SCENES","Each one is a studio too: change the style, colours and words",r),s),new B.rm(D.bFk,B.Zj(new B.pV(new C.f8c(t),6,!0,!0,!0,0,B.uI(),s),D.aWa),s)],u)),1)],u),A.m,s,A.e,A.j,0,A.p),!0,!1,A.ae,!0,!1)}}
C.agC.prototype={
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m.d
if(B.Q(d).ax.a===A.da){w=B.p(20)
v=(A.n.aq(o.c,3)&1)===0
u=B.a7Z(v?A.aI:A.bj,20)
v=v?A.aI:A.bj
return B.aI(!1,A.a4,!0,n,B.aM(!1,w,!0,B.eM(B.x(B.a([new B.W1(v,44,m.c,n,n),A.Q,B.c(m.a,n,2,A.a2,n,n,n,D.fMB,A.K,n,n),A.cT,B.c(m.b,n,2,A.a2,n,n,n,D.fPs,A.K,n,n)],x.p),A.m,n,A.bd,A.j,0,A.p),n,u,n,A.CR,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.aj)}w=B.p(20)
v=B.p(20)
u=B.ap(L.m7,l,0.3)
u.toString
t=x.O
u=B.a([u,D.ak3],t)
s=B.M(l.j(0.6),A.r,1.2)
r=x.V
q=B.a([new B.ad(-4,A.I,l.j(0.22),A.J,14)],r)
p=B.ap(l,A.w,0.45)
p.toString
t=B.a([l,p],t)
r=B.a([new B.ad(0,A.I,l.j(0.5),A.J,12)],r)
return B.aI(!1,A.a4,!0,n,B.aM(!1,w,!0,B.eM(B.x(B.a([B.r(n,B.W(m.c,A.c,n,n,n,24),A.f,n,n,new B.q(n,n,n,n,r,new B.ab(A.aC,A.aG,A.x,t,n,n),A.a7),n,44,n,n,n,n,n,44),A.Q,B.c(m.a,n,2,A.a2,n,n,n,B.n(n,n,l,n,n,n,n,n,n,n,n,10.5,n,n,A.u,n,1.15,!0,n,0.5,n,n,n,n,n,n),A.K,n,n),A.cT,B.c(m.b,n,2,A.a2,n,n,n,B.n(n,n,A.c.j(0.6),n,n,n,n,n,n,n,n,9.5,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),A.K,n,n)],x.p),A.m,n,A.bd,A.j,0,A.p),n,new B.q(n,n,s,v,q,new B.ab(A.aC,A.aG,A.x,u,n,n),A.o),n,A.CR,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.aj)}}
C.afr.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.d,j=k.d,i=B.Q(d).ax.a===A.da,h=(A.n.aq(this.c,3)&1)===0?A.aI:A.bj,g=B.p(20)
if(i)w=B.a7Z(h,20)
else{w=B.p(20)
v=B.ap(L.m7,A.d.gH(j),0.24)
v.toString
v=B.a([v,D.ak3],x.O)
v=new B.q(l,l,B.M(A.d.gH(j).j(0.35),A.r,1),w,B.a([new B.ad(0,A.I,A.w.j(0.4),A.cH,12)],x.V),new B.ab(A.aC,A.aG,A.x,v,l,l),A.o)
w=v}v=x.p
u=B.a([],v)
for(t=k.e,s=x.V,r=x.O,q=0;q<3;++q){p=q===2?0:4
o=new B.aL(6,6)
if(i){n=B.ap(h,A.c,0.1)
n.toString
n=B.a([n,B.W2(h,!0)[1]],r)}else n=B.a([A.d.gH(j),A.d.gak(j)],r)
m=i?l:B.a([new B.ad(0,A.I,A.w.j(0.45),A.a9G,0)],s)
u.push(B.r(l,B.W(t[q],A.c,l,l,l,11),A.f,l,l,new B.q(l,l,l,new B.bb(o,o,o,o),m,new B.ab(A.a5,A.a9,A.x,n,l,l),A.o),l,17,l,new B.R(q*4,0,(2-q)*4,p),l,l,l,l))}u=B.x(u,A.m,l,A.e,A.O,0,A.p)
if(i)t=A.by
else{t=B.ap(A.d.gH(j),A.d.gak(j),0.4)
t.toString}t=B.c(k.b,l,2,A.a2,l,l,l,B.n(l,l,t,l,l,l,l,l,l,l,l,10.5,l,l,A.u,l,1.2,!0,l,0.6,l,l,l,l,l,l),A.K,l,l)
return B.aI(!1,A.a4,!0,l,B.aM(!1,g,!0,B.eM(B.x(B.a([new B.a6(58,l,u,l),A.Y,t,A.at,B.W(A9.Ik,i?B.W2(h,!0)[1]:A.d.gH(j),l,l,l,18)],v),A.m,l,A.bd,A.j,0,A.p),l,w,l,A.CR,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.e,l,l,l,l,l,l,l),A.f,A.L,0,l,l,l,l,l,A.aj)}}
C.Rq.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e,h=B.ap(A.d.gak(i),A.w,0.62)
h.toString
w=k.c
v=k.d
h=B.ao(-8,new B.bQ(new B.q(h,j,j,B.p(22),j,j,A.o),A.bl,j,j),j,j,2,2,8,j)
u=B.p(22)
t=k.y
s=x.V
r=B.a([new B.ad(0,A.I,A.w.j(0.55),A.K4,26),new B.ad(-6,A.I,A.d.gH(i).j(0.1+0.4*t),A.J,30)],s)
q=B.p(22)
p=B.ap(A.d.gH(i),A.c,0.14)
p.toString
o=A.d.gH(i)
n=A.d.gak(i)
i=B.ap(A.d.gak(i),A.w,0.45)
i.toString
m=x.O
l=x.p
m=B.a([B.bS(0,new B.bQ(new B.q(j,j,j,j,j,new B.ab(A.aC,A.aG,A.x,B.a([p,o,n,i],m),D.dCY,j),A.o),A.bl,j,j),0,0,0),B.ao(j,new B.bQ(new B.q(j,j,j,j,j,new B.ab(A.aZ,A.b1,A.x,B.a([A.c.j(0.28),A.c.j(0)],m),j,j),A.o),A.bl,j,j),v*0.52,j,0,0,0,j)],l)
i=k.z
if(i>=0)m.push(B.bS(0,B.b4(j,j,j,new C.bve(i,j),A.aw),0,0,0))
i=A.c.j(0.16)
p=B.M(A.c.j(0.5),A.r,1.4)
s=B.a([new B.ad(0,A.I,A.c.j(0.25*t),A.J,14)],s)
s=B.r(j,B.W(k.f,A.c,j,j,j,28),A.f,j,j,new B.q(i,j,p,j,s,j,A.a7),j,54,j,j,j,j,j,54)
p=B.a([B.c(k.r,j,j,j,j,j,j,D.fIO,j,j,j)],l)
i=k.w
if(i.length!==0)A.d.u(p,B.a([A.at,B.c(i,j,1,A.a2,j,j,j,B.n(j,j,A.c.j(0.78),j,j,j,j,j,j,j,j,12,j,j,A.a6,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],l))
p.push(A.EZ)
p.push(B.r(j,j,A.f,j,j,new B.q(A.c.j(0.28),j,j,B.p(3),j,j,A.o),j,5,j,j,j,j,j,w*0.42))
m.push(new B.C(A.hk,B.B(B.a([s,A.eN,B.E(B.x(p,A.B,j,A.e,A.O,0,A.p),1)],l),A.m,j,A.e,A.j,0,j,j),j))
i=k.x
if(i>0)m.push(B.bS(0,new B.dt(!0,B.ex(j,A.w.j(A.h.D(i*0.6,0,0.7)),!0),j),0,0,0))
i=B.p(22)
m.push(B.bS(0,new B.dt(!0,new B.bQ(new B.q(j,j,B.M(A.c.j(0.3),A.r,1.2),i,j,j,A.o),A.bl,j,j),j),0,0,0))
return new B.a6(w,v,new B.an(A.a0,j,A.ac,A.f,B.a([h,B.bS(0,new B.bQ(new B.q(j,j,j,u,r,j,A.o),A.bl,B.bB(q,new B.an(A.a0,j,A.ac,A.t,m,j),A.ap),j),0,0,0)],l),j),j)}}
C.bve.prototype={
a2(d,e){var w,v,u,t,s=e.a,r=-s*0.4+s*1.8*this.b
s=r+s*0.28
w=-10+(e.b+20)
v=new B.a1(r,-10,s,w)
u=d.c
J.bq(u.save())
u.translate(v.gbA().a,v.gbA().b)
d.jL(0,0.35)
t=B.bX(A.J,(w- -10)*1.6,s-r)
$.T()
s=B.L()
s.san(new B.ab(A.a5,A.a9,A.x,B.a([A.L,A.c.j(0.3),A.L],x.O),null,null).aB(0,t))
d.aE(t,s)
u.restore()},
aF(d){return d.b!==this.b}}
C.buN.prototype={
C(d){var w=null,v=B.p(22),u=B.a([D.bsb,D.aj7],x.O),t=this.e,s=B.M(A.d.gH(t).j(0.4),A.r,1.2),r=B.a([new B.ad(0,A.I,A.w.j(0.5),A.kA,24)],x.V),q=B.p(22),p=A.d.gH(t)
return new B.a6(this.c,this.d,new B.bQ(new B.q(w,w,s,v,r,new B.ab(A.aC,A.aG,A.x,u,w,w),A.o),A.bl,B.bB(q,B.b4(B.at(B.W(A.iO,A.d.gH(t).j(0.7),w,w,w,34),w,w,w),w,w,new C.bcA(p,w),A.aw),A.ap),w),w)}}
C.bcA.prototype={
a2(d,e){var w,v,u,t,s,r
$.T()
w=B.L()
v=this.b
w.r=v.j(0.09).gp(0)
w.c=1
for(u=e.a,t=e.b,s=0;s<u;s+=18)d.ag(new B.k(s,0),new B.k(s,t),w)
for(r=0;r<t;r+=18)d.ag(new B.k(0,r),new B.k(u,r),w)
u=e.ek(A.J)
$.T()
t=B.L()
t.b=A.ab
t.c=1.4
t.r=v.j(0.35).gp(0)
d.O(u,30,t)},
aF(d){return!1}}
C.aJI.prototype={
S(){return new C.aJJ(new B.cA(null,x.A),null,null)}}
C.aJJ.prototype={
grd(){var w,v=this,u=v.d
if(u===$){w=B.bs(null,D.bCE,null,1,null,v)
w.dB(0)
v.d!==$&&B.bD()
v.d=w
u=w}return u},
gK7(){var w,v=this,u=v.e
if(u===$){w=B.bs(null,A.fN,null,1,null,v)
w.hf(0,!0)
v.e!==$&&B.bD()
v.e=w
u=w}return u},
gazq(){var w=this.r
return w===$?this.r=this.a.c.a:w},
gcbl(){var w=this.w
if(w===$){w=B.A(this.a.c.d,x.G)
this.w=w}return w},
gaYG(){var w=this.x
if(w===$){w=B.A(this.a.c.e,x.Z)
this.x=w}return w},
gaZt(){var w=this.y
if(w===$){w=B.A(this.a.c.f,x.N)
this.y=w}return w},
gbab(){var w=this.z
if(w===$){w=B.A(this.a.c.r,x.N)
this.z=w}return w},
a1(){this.a3()
var w=this.grd()
w.ds()
w.e7$.K(0,this.gcBF())},
cBG(){var w,v,u,t,s,r,q,p=this,o=p.grd().x
o===$&&B.d()
if(o<p.ax){p.ax=0
p.ay=!1}if(p.at&&p.as&&p.ch<0){switch(p.gazq().a){case 0:w=D.nW
break
case 1:w=D.vm
break
case 2:w=D.a5Z
break
case 3:w=D.nW
break
case 4:w=D.do5
break
case 5:w=D.vm
break
default:w=null}for(v=0;v<3;++v){u=w[v]
t=p.r
if(t===$){t=p.r=p.a.c.a
s=t}else s=t
if(t===D.aem)r=0.09
else r=s===D.aen?0.18:0.06
q=u+r
if(p.ax<q&&o>=q){G.dH(260+90*v,"",260,1.6,0.18,"tri")
u=D.ccV[v]
E.mJ("bell",u+12,1000,0.55)}}if(!p.ay&&o>=0.55){p.ay=!0
C.JP("bell",D.clJ,1400,0.35)}}p.ax=o},
t(){this.grd().t()
this.gK7().t()
this.bB6()},
a06(){var w=this
w.grd().d0Z(0,B.dE(0,0,0,A.h.R(11e3/w.Q),0,0))
w.l(new C.f7S(w))},
cmJ(){this.grd().bN(0)
this.l(new C.f7R(this))},
a05(){var w=0,v=B.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$a05=B.e(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:if(r.ch>=0){w=1
break}j=$.aU.aA$.x.h(0,r.f)
i=j==null?null:j.gbg()
if(!(i instanceof B.ox)||i.fy==null){w=1
break}h=r.as
j=r.grd()
j.bN(0)
g=r.gK7()
g.bN(0)
r.l(new C.f7H(r))
f=i.ga_(0)
e=f.a
d=f.b
q=Math.min(3.5,1600/Math.max(e,d))
p=A.h.bb(e*q)
o=A.h.bb(d*q)
n=A.h.R(11/r.Q*20)
m=null
t=4
w=7
return B.b(E.aiS(24*q,20,new C.f7I(r,n,q,p,o),n,o,new C.f7J(r),p),$async$a05)
case 7:l=a3
if(J.aa(l)===0){e=B.bd("empty")
throw B.V(e)}e=r.a.c
d=B.ag("[^a-z0-9]+",!0,!1,!1,!1)
k=B.aF(e.b.toLowerCase(),d,"_")
w=8
return B.b(E.aSE(l,k),$async$a05)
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
break}r.l(new C.f7K(r))
g.hf(0,!0)
j.sp(0,0)
if(h)r.a06()
r.c.L(x.q).f.T(B.b6(null,null,null,null,null,A.t,null,B.c(m,null,null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$a05,v)},
afG(){var w=0,v=B.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$afG=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:m=x.cF
l=B.a([],m)
for(t=u.gaZt(),s=t.length,r=0;r<t.length;t.length===s||(0,B.H)(t),++r){q=t[r]
l.push(new B.aw(new B.bh(q,A.b6,A.aN),$.aA()))}m=B.a([],m)
for(t=u.gbab(),s=t.length,r=0;r<t.length;t.length===s||(0,B.H)(t),++r){p=t[r]
m.push(new B.aw(new B.bh(p,A.b6,A.aN),$.aA()))}o=B.A(u.gaYG(),x.Z)
t=u.c
t.toString
w=2
return B.b(B.bW(L.m7,null,new C.f7Q(u,l,m,o),t,!0,!0,!0,A.lP,!1,!1,x.H),$async$afG)
case 2:l=B.A(l,x.bO)
A.d.u(l,m)
m=l.length
r=0
for(;r<m;++r){n=l[r]
n.W$=$.aA()
n.V$=0}return B.h(null,v)}})
return B.i($async$afG,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gazq(),e=h.a.c,d=e.b,a0=h.gcbl(),a1=new C.Bd(f,d,e.c,a0,h.gaYG(),h.gaZt(),h.gbab())
e=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
e.toString
f=x.p
w=B.a([B.aK(g,g,g,g,B.W(h.at?T.nR:A0.tq,A.af,g,g,g,21),g,g,g,new C.f8_(h),g,g,g,g,"Sound",g),B.aK(g,g,g,g,D.c3T,g,g,g,h.gcbn(),g,g,g,g,"Edit words and pictures",g),B.aK(g,g,g,g,I.oJ,g,g,g,new C.f80(h,a2),g,g,g,g,"Share",g)],f)
v=B.a([B.c9(h.gK7(),new C.f81(h,a1),g),B.ch(new C.f82(h,a1))],f)
u=h.as
t=u?h.gcmI():h.gcbq()
u=u?D.bUc:A.tn
s=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
s.toString
t=B.B(B.a([B.aK(g,g,g,g,B.W(u,s,g,g,g,34),g,g,g,t,g,g,g,g,g,A.cu),B.E(B.c9(h.grd(),new C.f83(h,a2,a1),g),1),B.aK(g,g,g,g,D.c09,g,g,g,new C.f84(h),g,g,g,g,"Replay",A.cu)],f),A.m,g,A.e,A.j,0,g,g)
s=h.Q
u=A.h.a7(s,1)
r=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
r.toString
s=E.j6(r,u+"x","Speed",2.5,0.4,new C.f85(h),s)
u=B.a([],f)
for(q=0;q<6;++q){p=D.dzM[q]
o=h.r
if(o===$)o=h.r=h.a.c.a
r=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
r.toString
u.push(new E.e_(p.b,o===p.a,new C.f86(h,p),p.c,r,g))}r=B.a([],f)
for(n=x.G,q=0;q<10;++q){m=D.cdi[q]
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}l=A.d.gH(o).B(0,A.d.gH(m))?34:28
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}k=A.d.gH(o).B(0,A.d.gH(m))?34:28
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}j=A.d.gH(o).B(0,A.d.gH(m))?A.c:A.aY
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}i=new B.az(j,A.d.gH(o).B(0,A.d.gH(m))?2.5:1,A.r,-1)
r.push(B.ay(g,B.r(g,g,A.f,g,g,new B.q(g,g,new B.bE(i,i,i,i),g,g,new B.ab(A.aC,A.aG,A.x,m,g,g),A.a7),g,k,g,I.amA,g,g,g,l),A.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new C.f87(h,m),g,g,g,g,g,g,!1,A.a3))}u=B.a([t,s,new E.fj(u,"STYLE",g),new E.fj(r,"THEME",g),A.ak],f)
t=h.ch
if(t>=0){s=B.p(6)
a0=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
a0.toString
u.push(new B.C(A.jY,B.x(B.a([B.bB(s,B.kk(A.bC,g,a0,8,g,t,g),A.ap),A.at,B.c("Making your GIF\u2026 "+A.h.R(h.ch*100)+"%",g,g,g,g,g,g,A.qc,g,g,g)],f),A.m,g,A.e,A.j,0,A.p),g))}else{f=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
f.toString
u.push(new B.a6(1/0,g,B.dp(A.nT,g,D.hh_,h.gcbm(),B.br(f,g,g,g,A.w,g,A.ks,g,g,g,g,g)),g))}return E.lV(e,w,"A scene that builds itself. Everything on it is yours to change.\n\nStyle switches how it builds: Fold, Flip, Rise, Assemble, Spin or Pop. Theme changes the colours. Edit lets you write your own words and pick your own pictures for the three slabs.\n\nDrag the timeline to scrub through it, change the speed, pause on any moment, and Share saves a picture of your scene.",new B.dS(new B.an(A.a0,g,A.b_,A.t,v,g),h.f),d,B.x(u,A.m,g,A.e,A.O,0,A.p))},
bDf(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=2;r>=0;--r){q=D.nW[r]
p=A.h.D((1-A.ej.aw(0,A.h.D((a0-q)/(q+0.15-q),0,1)))*3.141592653589793/2,-0.1,1.5707963267948966)
o=A.h.D(p/1.5707963267948966,0,1)
q=D.nW[r]
n=q+0.12
m=A.h.D((a0-n)/(q+0.2-n),0,1)
n=D.nW[r]
q=n-0.01
q=A.h.D((a0-q)/(n+0.03-q),0,1)
n=B.dA()
l=n.a
l.$flags&2&&B.aj(l)
l[11]=0.0013
n.kU(p)
l=v[r]
k=u[r]
j=t[r]
i=D.nW[r]
h=i+0.1
if(A.h.D((a0-h)/(i+0.3-h),0,1)>0){i=D.nW[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)<1
i=h}else i=!1
if(i){i=D.nW[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)
i=h}else i=-1
e.push(new B.cS(0,r*118,0,f,f,f,new B.kJ(q,new B.j8(n,f,A.aZ,!0,f,new C.Rq(a2,112,w,l,k,j,o,m*s,i,f),f),f),f))}for(r=1;r<3;++r){v=D.nW[r]
u=v-0.02
g=A.h.D((a0-u)/(v+0.1-u),0,1)
u=A.d.gH(w)
v=D.nW[r]
t=v+0.12
e.push(new B.cS(0,r*118-3-2,0,f,f,4,new B.mX(new C.btS(u,g,1-A.h.D((a0-t)/(v+0.22-t),0,1),f),f,A.aw,f,f),f))}return new B.a6(a2,358,new B.an(A.a0,f,A.ac,A.f,e,f),f)},
bU6(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=0;r<3;++r){q=D.vm[r]
p=A.qJ.aw(0,A.h.D((a0-q)/(q+0.17-q),0,1))
o=(1-p)*3.141592653589793
n=1+Math.sin(p*3.141592653589793)*0.08
q=D.vm[r]
m=q+0.15
l=A.h.D((a0-m)/(q+0.25-m),0,1)
m=D.vm[r]
q=m-0.03
q=A.h.D((a0-q)/(m+0.01-q),0,1)
m=B.dA()
k=m.a
k.$flags&2&&B.aj(k)
k[11]=0.0011
m.kZ(n,n,n,1)
m.fW(o)
if(o<1.5707963267948966){k=v[r]
j=u[r]
i=t[r]
h=Math.sin(o)
g=p>0.5&&p<1?(p-0.5)*2:-1
g=new C.Rq(a2,108,w,k,j,i,h*0.5,l*s,g,f)
k=g}else{k=B.dA()
k.fW(3.141592653589793)
k=new B.j8(k,f,A.A,!0,f,new C.buN(a2,108,w,f),f)}e.push(new B.cS(0,r*130,0,f,f,f,new B.kJ(q,new B.j8(m,f,A.A,!0,f,k,f),f),f))}return new B.a6(a2,378,new B.an(A.a0,f,A.ac,A.f,e,f),f)},
cGJ(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=Math.min(300,g*0.95),l=B.a([],x.n)
for(w=0;w<3;++w){v=D.a5Z[w]
l.push(A.cn.aw(0,A.h.D((e-v)/(v+0.2-v),0,1)))}v=B.a([B.bS(0,B.b4(n,n,n,new C.bxm(d.d,l,D.aC0,m,C.buf(e,0.4,0.62),f,C.buf(e,0.45,0.7),n),A.aw),0,0,0)],x.p)
for(u=d.e,t=g*0.23,s=m+36,w=0;w<3;++w){r=C.hel(g,w)
q=D.aC0[w]
p=l[w]
o=p>0.85?1:0
v.push(new B.cS(r,s-q*m*p+12,n,n,t,n,new B.kJ(o,B.W(u[w],A.c,n,n,n,26),n),n))}for(l=m+52,u=d.f,w=0;w<3;++w){s=C.hel(g,w)
r=D.a5Z[w]
q=r+0.15
v.push(new B.cS(s,l,n,n,t,n,new B.kJ(A.h.D((e-q)/(r+0.25-q),0,1),B.c(u[w],n,n,n,n,n,n,A.WP,A.K,n,n),n),n))}return new B.a6(g,m+90,new B.an(A.a0,n,A.ac,A.f,v,n),n)},
bJs(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5*0.62,d=(1-A.cn.aw(0,C.buf(a3,0.02,0.5)))*3.141592653589793*3+a3*1.6,a0=B.a([],x.p),a1=a2.d
a0.push(B.bS(0,B.at(B.dT(B.b4(f,f,f,new C.bth(A.d.gH(a1),C.buf(a3,0,0.2),a4,f),new B.au(a5*0.95,70)),D.ez4),f,f,f),0,0,0))
w=B.a([],x.fT)
for(v=a2.e,u=a2.f,t=a2.r,s=0.5+0.5*a4,r=a3*3,q=0;q<3;++q){p=q*2*3.141592653589793/3+d
o=(Math.cos(p)+1)/2
n=Math.sin(p)
m=q*0.06
l=0.02+m
k=A.h.D((a3-l)/(0.12+m-l),0,1)
j=A.dN.aw(0,A.h.D((o-0.7)/0.3,0,1))
l=B.dA()
m=l.a
m.$flags&2&&B.aj(m)
m[11]=0.001
l.fW(-Math.sin(p)*0.7)
m=0.68+0.32*o
l.kZ(m,m,m,1)
m=v[q]
i=u[q]
h=t[q]
g=j>0.5?A.h.F(r,1):-1
w.push(new B.y(o,new B.cS(0,0,0,0,f,f,new B.cv(A.A,f,f,new B.kJ(k*(0.45+0.55*o),B.dT(new B.j8(l,f,A.A,!0,f,new C.Rq(e,100,a1,m,i,h,1-o,j*s,g,f),f),new B.k(n*a5*0.34,-o*18)),f),f),f)))}A.d.b_(w,new C.f7E())
A.d.u(a0,new B.O(w,new C.f7F(),x.fR))
return new B.a6(a5,330,new B.an(A.a0,f,A.ac,A.f,a0,f),f)},
cbk(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a4*0.86,a0=B.a([],x.p)
for(w=a1.d,v=a1.e,u=a1.f,t=a1.r,s=0.4+0.6*a3,r=d+120,q=0;q<3;++q){p=D.vm[q]
o=A.h.D((a2-p)/(p+0.22-p),0,1)
n=A.mD.aw(0,o)
p=Math.sin(o*3.141592653589793*6)
m=D.vm[q]
m=A.h.D((a2-m)/(m+0.02-m),0,1)
l=D.aEa[q]
k=B.dA()
k.nP(p*(1-o)*0.06)
p=Math.max(0.01,n)
k.kZ(p,p,p,1)
p=v[q]
j=u[q]
i=t[q]
h=D.vm[q]
g=h+0.1
g=A.h.D((a2-g)/(h+0.25-g),0,1)
h=o>0.6?(o-0.6)/0.4:-1
a0.push(new B.cS(0,0,0,0,e,e,new B.cv(A.A,e,e,new B.kJ(m,B.dT(new B.j8(k,e,A.A,!0,e,new C.Rq(d,92,w,p,j,i,0,g*s,h,e),e),new B.k(0,l)),e),e),e))
l=D.vm[q]
h=l+0.02
f=A.h.D((a2-h)/(l+0.3-h),0,1)
if(f>0&&f<1)a0.push(new B.cS(0,0,0,0,e,e,new B.cv(A.A,e,e,B.dT(new B.mX(new C.bdg(w,f,q,e),e,new B.au(r,212),e,e),new B.k(0,D.aEa[q])),e),e))}return new B.a6(a4,330,new B.an(A.a0,e,A.ac,A.f,a0,e),e)},
bG4(a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=b0*0.84,a5=[new B.k(-b0,-150),new B.k(b0,-40),D.ez9],a6=B.a([],x.p)
for(w=a7.d,v=a7.e,u=a7.f,t=a7.r,s=0.4+0.6*a9,r=0;r<3;++r){q=D.nW[r]
p=A.h.D((a8-q)/(q+0.2-q),0,1)
o=A.cn.aw(0,p)
q=D.aEk[r]
n=a5[r]
m=n.a
n=n.b
l=1-o
k=l*l
j=2*l*o
i=o*o
h=(r&1)===0?2.8:-2.8
g=D.nW[r]
f=g+0.2
e=A.h.D((a8-f)/(g+0.3-f),0,1)
f=D.nW[r]
g=f-0.01
g=A.h.D((a8-g)/(f+0.03-g),0,1)
f=B.dA()
d=f.a
d.$flags&2&&B.aj(d)
d[11]=0.001
f.nP(l*h+D.dsL[r]*o)
f.fW(l*0.9)
h=0.55+0.45*o
f.kZ(h,h,h,1)
h=v[r]
d=u[r]
a0=t[r]
a1=p>0.7?(p-0.7)/0.3:-1
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cv(A.A,a3,a3,new B.kJ(g,B.dT(new B.j8(f,a3,A.A,!0,a3,new C.Rq(a4,96,w,h,d,a0,l*0.4,e*s,a1,a3),a3),new B.k(k*m+j*(m*0.35)+i*0,k*n+j*(n*0.2-90)+i*q)),a3),a3),a3))
q=D.nW[r]
i=q+0.17
a2=A.h.D((a8-i)/(q+0.33-i),0,1)
if(a2>0&&a2<1){q=D.aEk[r]
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cv(A.A,a3,a3,B.dT(new B.mX(new C.btj(A.d.gH(w),a2,a3),a3,new B.au(a4,30),a3,a3),new B.k(0,q+48-4)),a3),a3))}}return new B.a6(b0,330,new B.an(A.a0,a3,A.ac,A.f,a6,a3),a3)}}
C.btS.prototype={
a2(d,e){var w,v,u,t,s,r=this,q=r.c
if(q<=0||r.d<=0)return
w=e.a/2
v=w*q
u=new B.a1(w-v,0,w+v,e.b)
q=B.bv(u,A.hp)
$.T()
t=B.L()
s=0.9*r.d
t.r=r.b.j(s).gp(0)
t.y=M.pA
d.ap(q,t)
t=B.bv(u,A.hp)
q=B.L()
q.r=A.c.j(s).gp(0)
d.ap(t,q)},
aF(d){return d.c!==this.c||d.d!==this.d}}
C.bth.prototype={
a2(d,e){var w,v,u=this.c,t=B.bX(e.ek(A.J),e.b*u,e.a*u)
$.T()
u=B.L()
u.b=A.ab
u.c=10
w=this.b
u.r=w.j(0.12+0.1*this.d).gp(0)
u.y=Y.Pg
d.c3(t,u)
u=B.L()
u.b=A.ab
u.c=2.5
u.r=w.j(0.7).gp(0)
d.c3(t,u)
u=t.cr(-14)
v=B.L()
v.b=A.ab
v.c=1
v.r=w.j(0.3).gp(0)
d.c3(u,v)},
aF(d){return!0}}
C.bdg.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.ek(A.J),h=this.c,g=A.cn.aw(0,h)
$.T()
w=B.L()
w.b=A.ab
v=1-h
w.c=5*v
u=this.b
w.r=A.d.gH(u).j(0.6*v).gp(0)
d.O(i,40+g*e.a*0.42,w)
t=new B.e5()
t.d_(this.d*17+3)
for(w=40*h*h*3,s=i.a,r=i.b,h=1-h*0.6,q=0;q<26;++q){p=t.ah()*3.141592653589793*2
o=(40+t.ah()*110)*g
n=Math.cos(p)
m=Math.sin(p)
l=t.ah()
k=new B.ar(A.U,A.T,A.W,A.X,A.V)
j=(q&1)===0?A.d.gH(u):A.c
k.r=j.j(A.h.D(v,0,1)).gp(0)
d.O(new B.k(s+n*o*1.6,r+(m*o+w)),(2+l*3)*h,k)}},
aF(d){return!0}}
C.btj.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o=e.ek(A.J)
for(w=e.a,v=e.b,u=this.b,t=this.c,s=0;s<2;++s){r=A.h.D(t-s*0.18,0,1)
if(r<=0)continue
q=B.bX(o,v*(0.3+r*0.9),w*(0.5+r*0.7))
$.T()
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.b=A.ab
p.c=2
p.r=u.j((1-r)*0.7).gp(0)
d.c3(q,p)}},
aF(d){return d.c!==this.c}}
C.bxm.prototype={
a2(d1,d2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=null,c2=c0.e,c3=c2+36,c4=d2.a,c5=c4*0.23,c6=c5*0.34,c7=c6*0.85,c8=-c6*0.5,c9=c3-4,d0=new B.a1(0,c9,0+c4,c9+60)
$.T()
c9=B.L()
w=c0.b
v=x.O
c9.san(new B.ab(A.aZ,A.b1,A.x,B.a([A.d.gH(w).j(0.18),A.L],v),c1,c1).aB(0,d0))
d1.aE(d0,c9)
c9=B.L()
c9.r=A.c.j(0.18).gp(0)
c9.c=1
d1.ag(new B.k(0,c3),new B.k(c4,c3),c9)
for(c9=c0.w,u=c9>0,t=(c5-16)/3,s=t-5,r=0.6+0.3*c0.r,q=c0.f,p=c3-14,o=x.v,n=c3+c8,m=c0.d,l=c3-6,k=c5+c7+8,j=l+16,i=c0.c,h=c9<1,g=d1.c,f=0;f<3;++f){e=i[f]
if(e<=0)continue
d=C.hel(c4,f)
a0=m[f]*c2*e
a1=d-4
a2=$.T()
a3=new B.ar(A.U,A.T,A.W,A.X,A.V)
a3.r=A.w.j(0.5).gp(0)
a3.y=A.mW
d1.c3(new B.a1(a1,l,a1+k,j),a3)
a3=c3-a0
a1=d+c5
a4=new B.a1(d,a3,a1,a3+a0)
a5=new B.ar(A.U,A.T,A.W,A.X,A.V)
a6=B.ap(A.d.gH(w),A.c,0.1)
a6.toString
a5.san(new B.ab(A.aZ,A.b1,A.x,B.a([a6,A.d.gak(w)],v),c1,c1).aB(0,a4))
d1.aE(a4,a5)
a2=a2.r
a5=B.a([],o)
a7=new B.aG(a2,A.ai,c1,c1,a5)
a5.push(new B.b0(a1,a3))
a7.aa()
a6=a1+c7
a8=a3+c8
a9=new B.aq(a6,a8)
a5.push(a9)
b0=a7.f
if(b0!=null)a9.ai(b0)
a7.aa()
a9=new B.aq(a6,n)
a5.push(a9)
b0=a7.f
if(b0!=null)a9.ai(b0)
a7.aa()
a9=new B.aq(a1,c3)
a5.push(a9)
b0=a7.f
if(b0!=null)a9.ai(b0)
a7.aa()
a9=new B.by()
a5.push(a9)
a5=a7.f
if(a5!=null)a9.ai(a5)
a7.aa()
a5=new B.ar(A.U,A.T,A.W,A.X,A.V)
a5.r=B.ap(A.d.gak(w),A.w,0.5).gp(0)
d1.ae(a7,a5)
a5=B.a([],o)
b1=new B.aG(a2,A.ai,c1,c1,a5)
a5.push(new B.b0(d,a3))
b1.aa()
a2=new B.aq(d+c7,a8)
a5.push(a2)
a9=b1.f
if(a9!=null)a2.ai(a9)
b1.aa()
a2=new B.aq(a6,a8)
a5.push(a2)
a6=b1.f
if(a6!=null)a2.ai(a6)
b1.aa()
a2=new B.aq(a1,a3)
a5.push(a2)
a6=b1.f
if(a6!=null)a2.ai(a6)
b1.aa()
a2=new B.by()
a5.push(a2)
a5=b1.f
if(a5!=null)a2.ai(a5)
b1.aa()
a2=new B.ar(A.U,A.T,A.W,A.X,A.V)
a2.r=B.ap(A.d.gH(w),A.c,0.45).gp(0)
d1.ae(b1,a2)
b2=new B.ar(A.U,A.T,A.W,A.X,A.V)
b2.b=A.ab
b2.c=1
b2.r=A.c.j(0.28).gp(0)
d1.aE(a4,b2)
d1.ae(a7,b2)
d1.ae(b1,b2)
b3=A.h.bb(a0/22)
for(a2=a3+6,a3=d+8,a5=q*b3*1.3,b4=0;b4<b3;++b4){b5=a5>b3-b4-1
for(a6=p-b4*22-12,a8=a6<a2,a9=a6+10,b6=0;b6<3;++b6){b7=a3+b6*t
if(a8)continue
b0=B.bv(new B.a1(b7,a6,b7+s,a9),A.hp)
$.T()
b8=new B.ar(A.U,A.T,A.W,A.X,A.V)
b8.r=(b5?A.c.j(r):A.w.j(0.22)).gp(0)
d1.ap(b0,b8)}}if(u&&h){a2=c3-a0*c9-14
b9=new B.a1(d,a2,a1,a2+28)
J.bq(g.save())
g.clipRect(B.hA(a4),$.l7()[1],!0)
$.T()
a2=new B.ar(A.U,A.T,A.W,A.X,A.V)
a2.san(new B.ab(A.aZ,A.b1,A.x,B.a([A.L,A.c.j(0.4),A.L],v),c1,c1).aB(0,b9))
d1.aE(b9,a2)
g.restore()}}},
aF(d){return!0}}
C.aPl.prototype={
aX(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.a24.prototype={
a8(){return"_Role."+this.b}}
C.qI.prototype={}
C.rt.prototype={}
C.Dn.prototype={}
C.a01.prototype={}
C.agp.prototype={}
C.a2g.prototype={
ga_(d){return this.d}}
C.Dy.prototype={}
C.adj.prototype={}
C.adB.prototype={}
C.afv.prototype={}
C.bjU.prototype={
a4s(d,e,f,g,h){var w=this
if(!w.db||w.ax-w.dx<35)return
w.dx=w.ax
G.dH(d,"",e,g,h,f)},
bbi(d,e,f){return this.a4s(d,e,f,0,0.55)},
aE7(d,e,f,g){return this.a4s(d,e,f,0,g)},
bbj(d,e,f,g){return this.a4s(d,e,f,g,0.55)},
a6(d){var w=this
w.a.a6(0)
A.d.a6(w.b)
A.d.a6(w.c)
A.d.a6(w.d)
A.d.a6(w.e)
A.d.a6(w.f)
A.d.a6(w.r)
A.d.a6(w.w)
A.d.a6(w.x)
w.y.a6(0)
w.Q.a6(0)
w.as.a6(0)
w.aY()},
alK(d,e,f,g){var w="n"+this.ay++,v=new C.rt(w,e,f,g)
this.a.n(0,w,v)
this.aY()
return v},
tB(d,e,f){return this.alK(0,e,f,0)},
U(d,e){var w=this
w.a.U(0,e)
A.d.bq(w.b,new C.dqY(e))
A.d.bq(w.c,new C.dqZ(e))
w.aY()},
bf8(d,e){var w,v,u
if(d===e)return!1
w=this.a
v=w.h(0,e)
u=w.h(0,d)
if(v==null||u==null)return!1
if(D.n2.h(0,v.b).c===D.ya)return!1
w=this.b
if(A.d.aS(w,new C.dqV(d,e)))return!1
w.push(new C.Dn(d,e))
this.aY()
return!0},
c3a(d){var w
if(d.b==="beat")return D.clV[A.n.F(d.d,4)]
w=this.at
switch(A.n.F(d.d,3)){case 1:return 350+w.aL(500)
case 2:return 1400+w.aL(2200)
default:return 450+w.aL(2000)}},
aHK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="tri",h="sine",g=j.a.h(0,d)
if(g==null)return
j.y.n(0,d,j.ax)
w=j.z
v=w.h(0,d)
w.n(0,d,(v==null?0:v)+1)
u=g.c
w=g.d
v=A.n.F(w,6)
t=D.aEA[v]
s=!0
switch(g.b){case"light":w=j.f
w.push(new C.Dy(u,t,j.ax,90))
w.push(new C.Dy(u,A.c,j.ax,50))
for(w=j.at,v=j.e,r=0;r<12;++r){q=w.ah()*3.141592653589793*2
v.push(new C.a2g(u,new B.k(Math.cos(q)*110,Math.sin(q)*110),t,4,600,j.ax))}j.bbi(261.63*Math.pow(2,([0,4,7,12,16,19][A.n.F(g.d,6)]+12)/12),220,i)
break
case"burst":for(w=j.at,v=j.e,r=0;r<70;++r){q=w.ah()*3.141592653589793*2
p=100+w.ah()*320
o=Math.cos(q)
n=Math.sin(q)
m=B.ap(t,A.c,w.ah()*0.5)
m.toString
v.push(new C.a2g(u,new B.k(o*p,n*p),m,3+w.ah()*4.5,1000+w.aL(700),j.ax))}j.f.push(new C.Dy(u,t,j.ax,120))
j.aE7(120,200,"noise",0.5)
j.bbi(261.63*Math.pow(2,([7,12,16,19][w.aL(4)]+12)/12),260,i)
break
case"ripple":w=j.f
w.push(new C.Dy(u,t,j.ax,230))
w.push(new C.Dy(u,t,j.ax+160,160))
w.push(new C.Dy(u,t,j.ax+320,100))
j.bbj(180+j.at.aL(80),330,h,0.6)
break
case"ball":w=j.at
j.r.push(new C.adj(u,new B.k((w.ah()-0.5)*220,-260-w.ah()*180),t,j.ax))
j.bbj(300+w.aL(300),110,h,0.8)
break
case"comet":w=j.at
q=w.ah()*3.141592653589793*2
j.w.push(new C.adB(u,u.Z(0,new B.k(Math.cos(q),Math.sin(q)).aH(0,260+w.ah()*200)),t,j.ax))
j.a4s(380,400,i,2,0.4)
break
case"shake":j.ch=j.ax+450
B.fX()
j.a4s(70,260,h,0.5,0.9)
break
case"pop":j.x.push(new C.afv(u,D.aDX[v],t,j.ax))
j.aE7(261.63*Math.pow(2,([0,5,9,12][j.at.aL(4)]+12)/12),150,"square",0.35)
break
case"wash":j.cx=t
j.CW=j.ax+800
j.aE7(261.63*Math.pow(2,0)+40,420,i,0.4)
break
case"echo":l=D.chZ[A.n.F(w,3)]
for(k=1;k<=3;++k)j.cwH(d,j.ax+l*k,!0)
break
case"delay":for(w=A.d.gad(j.b),v=new B.eo(w,new C.dqW(d));v.A();)j.aCC(w.gN(0),j.ax+D.cur[A.n.F(g.d,4)])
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
case"chance":s=j.at.aL(100)<D.cLT[A.n.F(g.d,3)]
break
default:break}if(s)for(w=A.d.gad(j.b),v=new B.eo(w,new C.dqX(d));v.A();)j.aCC(w.gN(0),j.ax)
w=j.e
v=w.length
if(v>700)A.d.yd(w,0,v-700)},
cwH(d,e,f){var w=this.c
if(w.length>260)return
w.push(new C.a01(e,"~"+d))},
aCC(d,e){var w,v,u=this.c
if(u.length>260)return
w=e+260
v=d.b
this.d.push(new C.agp(d.a,v,e,w))
u.push(new C.a01(w,v))},
a89(d){var w,v,u,t,s,r,q,p,o=this
o.ax=d
w=o.a
v=B.a0(w).k("ba<2>")
w=B.A(new B.ba(w,v),v.k("K.E"))
v=w.length
u=o.Q
t=0
for(;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
r=s.b
if(r!=="beat"&&r!=="dice")continue
r=s.a
q=u.h(0,r)
if(q==null)u.n(0,r,o.ax+300)
else if(o.ax>=q){o.aHK(r)
u.n(0,r,o.ax+o.c3a(s))}}w=o.c
v=B.U(w).k("X<1>")
q=B.A(new B.X(w,new C.dr_(o),v),v.k("K.E"))
if(q.length!==0){A.d.bq(w,new C.dr0(o))
for(w=q.length,v=o.b,t=0;t<q.length;q.length===w||(0,B.H)(q),++t){u=q[t].b
if(A.a.Y(u,"~")){p=A.a.aZ(u,1)
for(u=A.d.gad(v),r=new B.eo(u,new C.dr1(p));r.A();)o.aCC(u.gN(0),o.ax)}else o.aHK(u)}}A.d.bq(o.d,new C.dr2(o))
A.d.bq(o.e,new C.dr3(o))
A.d.bq(o.f,new C.dr4(o))
A.d.bq(o.w,new C.dr5(o))
A.d.bq(o.x,new C.dr6(o))
A.d.bq(o.r,new C.dr7(o))
o.aY()},
wc(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(w=j.e,v=w.length,u=1-1.6*e,t=120*e,s=0;s<v;++s){r=w[s]
q=r.a
p=r.b
o=p.a
p=p.b
r.a=new B.k(q.a+o*e,q.b+p*e)
r.b=new B.k(o*u,p*u+t)}n=j.cy.b-8
for(w=j.r,v=w.length,u=900*e,s=0;s<v;++s){m=w[s]
t=m.b
q=t.a
t=t.b+u
p=m.b=new B.k(q,t)
o=m.a
l=o.a+q*e
o=o.b+t*e
k=m.a=new B.k(l,o)
if(o>n){p=m.a=new B.k(l,n)
t=m.b=new B.k(q*0.9,-t*0.62)
q=p}else{q=k
t=p}q=q.a
if(q<10||q>j.cy.a-10)m.b=new B.k(-t.a*0.8,t.b)}},
aj(){var w,v,u,t,s,r,q,p,o,n,m=this.cy,l=m.a
if(l<=0)l=1
w=m.b
if(w<=0)w=1
m=B.a([],x.B)
for(v=this.a,v=new B.du(v,v.r,v.e),u=x.N,t=x.K;v.A();){s=v.d
r=s.a
q=s.b
p=s.c
m.push(B.J(["id",r,"k",q,"x",p.a/l,"y",p.b/w,"p",s.d],u,t))}v=B.a([],x.E)
for(t=this.b,s=t.length,r=x.s,o=0;o<t.length;t.length===s||(0,B.H)(t),++o){n=t[o]
v.push(B.a([n.a,n.b],r))}return A.S.au(B.J(["nodes",m,"edges",v],u,x.ew),null)},
UT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
try{w=x.P.a(A.S.aN(0,d,null))
k.a6(0)
for(o=x.j,n=J.aJ(o.a(J.t(w,"nodes"))),m=k.a;n.A();){v=n.gN(n)
u=B.v(J.t(v,"k"))
if(!D.n2.am(0,u))continue
t=B.v(J.t(v,"id"))
m.n(0,t,new C.rt(t,u,new B.k(B.d1(J.t(v,"x"))*k.cy.a,B.d1(J.t(v,"y"))*k.cy.b),A.h.M(B.d1(J.t(v,"p")))))
s=B.co(B.aF(t,"n",""),null)
if(s!=null&&s>=k.ay)k.ay=s+1}for(o=J.aJ(o.a(J.t(w,"edges"))),n=k.b;o.A();){r=o.gN(o)
q=B.v(J.t(r,0))
p=B.v(J.t(r,1))
if(m.am(0,q)&&m.am(0,p))n.push(new C.Dn(q,p))}k.aY()
return!0}catch(l){return!1}},
cWo(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a6(0)
w=B.a([],x.s)
for(v=e.length,u=l.a,t=0;t<v;++t){s=e[t].a
r=s[0]
q=s[1]
p=l.cy
o=s[2]
s=s[3]
n="n"+l.ay++
u.n(0,n,new C.rt(n,r,new B.k(q*p.a,o*p.b),s))
l.aY()
w.push(n)}for(v=f.length,t=0;t<v;++t){m=f[t]
l.bf8(w[m.a],w[m.b])}},
ga_(d){return this.cy}}
C.GT.prototype={}
C.Xt.prototype={
S(){var w=x.N,v=B.a([],x.eW),u=B.a([],x.fY),t=B.a([],x.fr),s=B.a([],x.e4),r=B.a([],x.cd),q=B.a([],x.a_),p=B.a([],x.ba),o=B.a([],x.ac),n=x.S
return new C.aGz(new C.bjU(B.S(w,x.f3),v,u,t,s,r,q,p,o,B.S(w,n),B.S(w,n),B.S(w,n),B.S(w,n),A.d6,A.L,A.aw,$.aA()),A.bA,A.J,A.J,A.M,null,null)}}
C.aGz.prototype={
ae6(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$ae6=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=B
m=J
w=6
return B.b(B.aB(),$async$ae6)
case 6:q=n.kw(m.t(e.a,"ngmy_core_lab_coach_v1"))
r=q===!0
if(!r&&s.c!=null)s.l(new C.euD(s))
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
return B.i($async$ae6,v)},
ab7(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$ab7=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.l(new C.eus(s))
u=3
w=6
return B.b(B.aB(),$async$ab7)
case 6:e.aC("Bool","ngmy_core_lab_coach_v1",!0)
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
return B.i($async$ab7,v)},
bPq(){var w,v,u,t,s,r,q,p=this,o=p.d,n=o.a
o=o.b
w=B.a0(n).k("ba<2>")
v=""+n.a+"|"+o.length+"|"+new B.ba(n,w).cL(0,0,new C.euu())+"|"+A.d.cL(o,0,new C.euv())
if(v===p.ch)return p.CW
u=new C.euy()
t=x.s
s=B.a([],t)
r=new C.euz(p,s,u)
for(n=new B.ba(n,w).gad(0),w=new B.eo(n,new C.euw());w.A();){q=n.gN(0)
if(!A.d.aS(o,new C.eux(q)))s.push(B.v(u.$1(q))+"  \u2192  (not connected: drag from its right dot)")
else r.$3(q,B.a([u.$1(q)],t),0)}p.ch=v
return p.CW=B.cF(s,0,B.dv(5,"count",x.S),x.N).d5(0)},
a1(){var w,v=this
v.a3()
v.ae6()
v.d.db=v.ay
w=v.qi(new C.ev2(v))
w.fZ(0)
v.e!==$&&B.aV()
v.e=w},
t(){var w=this,v=w.as
if(v!=null)v.a5(0)
v=w.e
v===$&&B.d()
v.t()
v=w.d
v.W$=$.aA()
v.V$=0
w.bA8()},
adE(d){return this.c2C(d)},
c2C(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$adE=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=s.d
o.cy=d
s.w=!0
r=!1
u=3
m=B
l=J
w=6
return B.b(B.aB(),$async$adE)
case 6:q=m.aZ(l.t(f.a,"ngmy_core_reaction_lab_v1"))
if(q!=null&&q.length!==0)r=o.UT(q)
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:if(!r||o.a.a===0)s.aZW(A.d.gH(D.aDm))
if(s.c!=null)s.l(new C.euC())
return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$adE,v)},
aZW(d){this.d.cWo(0,d.c,d.d)
this.Fs()},
Fs(){var w=this.as
if(w!=null)w.a5(0)
this.as=B.cG(A.mc,new C.euo(this))},
azr(d){var w,v,u,t,s=this.d.a,r=B.a0(s).k("ba<2>")
s=B.A(new B.ba(s,r),r.k("K.E"))
r=B.U(s).k("de<1>")
s=new B.de(s,r)
s=new B.bN(s,s.gI(0),r.k("bN<ak.E>"))
w=d.a
r=r.k("ak.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
ckB(d){var w,v,u,t,s,r=this.d.a,q=B.a0(r).k("ba<2>")
r=B.A(new B.ba(r,q),q.k("K.E"))
q=B.U(r).k("de<1>")
r=new B.de(r,q)
r=new B.bN(r,r.gI(0),q.k("bN<ak.E>"))
w=d.a
v=d.b
q=q.k("ak.E")
while(r.A()){u=r.d
if(u==null)u=q.a(u)
t=u.c
s=w-(t.a+36)
t=v-(t.b+0)
if(Math.sqrt(s*s+t*t)<=24)return u.a}return null},
c2q(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.d.a,w=new B.du(w,w.r,w.e),v=d.a,u=d.b,t=null,s=46;w.A();){r=w.d
if(D.n2.h(0,r.b).c===D.ya)continue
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
cbt(d){var w,v,u,t,s,r,q,p,o,n,m
for(w=this.d,v=w.b,u=d.a,t=d.b,w=w.a,s=0;s<v.length;++s){r=v[s]
q=w.h(0,r.a)
p=w.h(0,r.b)
if(q==null||p==null)continue
for(o=0;o<=24;++o){n=q.c
m=p.c
m=C.hE6(new B.k(n.a+36,n.b+0),new B.k(m.a-36,m.b),o/24)
n=m.a-u
m=m.b-t
if(Math.sqrt(n*n+m*m)<15)return s}}return null},
cEs(d){var w,v,u,t,s,r,q=this,p=q.azr(d)
if(p!=null){w=q.d
v=w.a.h(0,p)
v.toString
B.f8()
u=v.b
if(u==="button"){w.aHK(p)
return}if(q.r)return
t=D.n2.h(0,u)
s=t.e.length
if(!(s!==0))if(t.c===D.rz)s=6
else s=1
v.d=A.n.F(v.d+1,s)
w.aY()
q.Fs()
return}if(q.r)return
r=q.cbt(d)
if(r!=null){w=q.d
A.d.cO(w.b,r)
w.aY()
q.Fs()}},
cm_(d){var w,v,u=this
if(u.r)return
u.at=!1
w=u.ckB(d)
if(w!=null){u.z=w
u.Q=d
return}v=u.azr(d)
if(v!=null){u.x=v
u.y=u.d.a.h(0,v).c.aG(0,d)}},
cm0(d){var w,v,u,t,s=this
if(s.z!=null){s.Q=d
s.d.aY()}else{w=s.x
if(w!=null){v=s.d
u=v.a.h(0,w)
if(u==null)return
t=v.cy
u.c=new B.k(A.h.D(d.a+s.y.a,46,t.a-46),A.h.D(d.b+s.y.b,46,t.b-60))
s.at=!0
v.aY()}}},
b4o(){var w,v,u=this
if(u.z!=null){w=u.c2q(u.Q)
if(w!=null){v=u.z
v.toString
v=u.d.bf8(v,w)}else v=!1
if(v){B.kj()
u.Fs()}u.z=null
u.d.aY()}else if(u.x!=null){if(u.at)u.Fs()
u.x=null}},
aek(d){return this.c5F(d)},
c5F(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p
var $async$aek=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.r){w=1
break}s=t.azr(d)
if(s==null){w=1
break}r=t.d
q=r.a.h(0,s)
q.toString
B.jK()
p=t.c
p.toString
w=3
return B.b(B.bW(L.m7,null,new C.euF(q),p,!0,!0,!1,A.lP,!1,!1,x.y),$async$aek)
case 3:if(f===!0){r.U(0,s)
t.Fs()}case 1:return B.h(u,v)}})
return B.i($async$aek,v)},
cbr(d){var w,v,u
if(!this.w)return
w=this.d
v=w.cy
u=w.at
w.tB(0,d,new B.k(v.a*(0.25+u.ah()*0.5),v.b*(0.2+u.ah()*0.55)))
B.f8()
this.Fs()},
aij(){var w=0,v=B.j(x.H),u=this,t,s
var $async$aij=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return B.b(B.bW(L.m7,null,new C.euH(),s,!0,!0,!0,A.lP,!1,!1,x.es),$async$aij)
case 2:t=e
if(t!=null)u.aZW(t)
return B.h(null,v)}})
return B.i($async$aij,v)},
afH(d){var w=0,v=B.j(x.H),u=this,t
var $async$afH=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cp(null,null,!0,null,new C.eur(),t,null,!0,!0,x.y),$async$afH)
case 2:if(f===!0){u.d.a6(0)
u.Fs()}return B.h(null,v)}})
return B.i($async$afH,v)},
C(d){var w=this,v=null,u=B.a([B.ajX(w.r?new B.bJ(A.a5,v,v,new B.C(A.Ht,B.iA(D.bZ3,D.h_8,new C.ev0(w),v),v),v):w.cbu(),A.b4,A.iL),B.E(B.ch(new C.ev1(w)),1)],x.p)
if(!w.r)u.push(w.czb())
return B.cc(v,A.c4,B.bo(!0,B.x(u,A.m,v,A.e,A.j,0,A.p),!0,!1,A.ae,!0,!0),v,!1,!1,v,v)},
bLa(){var w=null,v=new C.eut(),u=A.w.j(0.7),t=B.p(26),s=B.M(A.bu.j(0.5),A.r,1)
return B.bS(0,B.ex(B.at(B.r(w,B.cf(B.x(B.a([D.hag,A.at,D.hhL,A.ay,v.$4(A.mZ,A.bu,"1. Something starts it","Clock sends a signal on its own. Button sends one when you tap it. Dice sends them at random."),v.$4(V.Dp,A.cv,"2. Something can change it","Delay holds it back. Echo repeats it. Every 3rd and Chance let only some through."),v.$4(A.ku,A.ca,"3. Something shows it","Burst, Ripple, Light, Ball, Comet, Shake, Pop and Wash are the reactions you see and hear."),v.$4(F.Q5,A.bv,"4. You connect them","Drag from the right dot of one part to the left dot of the next. Tap a wire to cut it, tap a part to change its setting, press and hold a part to remove it."),D.hh2,new B.bJ(A.a9,w,w,B.bM(!1,D.h7s,w,w,!0,w,w,w,this.gbL3(),w,w),w)],x.p),A.B,w,A.e,A.O,0,A.p),A.t,w,A.y,w,w,w,w,w,A.ah),A.f,w,A.YD,new B.q(L.m7,w,s,t,w,w,A.o),w,w,w,A.f7,A7.anY,w,w,w),w,w,w),u,!0),0,0,0)},
cbu(){var w=this,v=null,u=B.aK(v,v,v,v,Ao.n0,v,v,v,new C.euN(w),v,v,v,v,v,v),t=w.aaC(A.Df,"How it works",new C.euO(w),!0),s=w.ay?T.nR:A0.tq
return new B.C(D.bJv,B.B(B.a([u,D.bL6,t,w.aaC(s,"Sound",new C.euP(w),!0),w.aaC(A.e7,"Ideas",w.gcpD(),!0),w.aaC(I.x_,"Clear",w.gcbs(w),!0),w.aQF(A.fO,"Show",new C.euQ(w),!0,!0)],x.p),A.m,v,A.e,A.j,0,v,v),v)},
aQF(d,e,f,g,h){var w=null,v=h?A.bu:A.c.j(0.08),u=B.p(14),t=B.p(14),s=B.a([B.W(d,h?A.w:A.c,w,w,w,20)],x.p)
return new B.C(Aj.wQ,B.aI(!1,A.a4,!0,u,B.aM(!1,t,!0,B.fP(new B.C(new B.R(8,8,8,8),B.B(s,A.m,w,A.e,A.O,0,w,w),w),w,e,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),A.f,v,0,w,w,w,w,w,A.aj),w)},
aaC(d,e,f,g){return this.aQF(d,e,f,g,!1)},
czb(){var w=null,v=new C.euJ(this),u=A.c.j(0.08)
return B.r(w,B.cf(B.B(B.a([v.$2("START",D.ya),v.$2("CHANGE",D.Ft),v.$2("REACT",D.rz)],x.p),A.B,w,A.e,A.j,0,w,w),A.t,w,A.y,w,w,w,w,w,A.aK),A.f,w,w,new B.q(L.Cb,w,new B.bE(new B.az(u,1,A.r,-1),A.a1,A.a1,A.a1),w,w,w,A.o),w,w,w,w,D.bEu,w,w,w)},
czc(d){var w,v,u,t,s=null,r=D.n2.h(0,d)
r.toString
w=B.p(14)
v=r.d
u=B.a([v.j(0.32),v.j(0.1)],x.O)
t=B.M(v.j(0.5),A.r,1)
return new B.C(A.eM,B.ay(s,B.r(s,B.x(B.a([B.W(r.b,v,s,s,s,22),A.cT,B.c(r.a,s,1,A.a2,s,s,s,D.aYk,s,s,s)],x.p),A.m,s,A.e,A.O,0,A.p),A.f,s,s,new B.q(s,s,t,w,s,new B.ab(A.aZ,A.b1,A.x,u,s,s),A.o),s,s,s,s,A.hv,s,s,62),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.euI(this,d),s,s,s,s,s,s,!1,A.a3),s)}}
C.bjV.prototype={
a2(b7,b8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=b2.b,b5=b4.ax,b6=b7.c
J.bq(b6.save())
w=b4.ch
if(b5<w){v=(w-b5)/380
b6.translate(Math.sin(b5*0.09)*9*v,Math.cos(b5*0.13)*7*v)}$.T()
u=B.L()
u.r=A.c.j(0.05).gp(0)
for(w=b8.b,t=b8.a,s=20;s<w;s+=28)for(r=14;r<t;r+=28)b7.O(new B.k(r,s),1,u)
q=b4.CW
if(b5<q){$.T()
p=B.L()
p.r=b4.cx.j(0.4*((q-b5)/800)).gp(0)
b7.aE(new B.a1(0,0,0+t,0+w),p)}for(w=b4.b,t=w.length,q=x.O,p=x.v,o=b4.a,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){m=w[n]
l=o.h(0,m.a)
k=o.h(0,m.b)
if(l==null||k==null)continue
j=l.c
i=j.a+36
j=j.b+0
h=k.c
g=h.a-36
h=h.b
f=$.T()
e=B.a([],p)
d=new B.aG(f.r,A.ai,b3,b3,e)
e.push(new B.b0(i,j))
d.aa()
a0=Math.max(40,Math.abs(g-i)*0.5)
f=new B.i1(i+a0,j,g-a0,h,g,h)
e.push(f)
e=d.f
if(e!=null)f.ai(e)
d.aa()
a1=D.n2.h(0,l.b).d
a2=D.n2.h(0,k.b).d
f=new B.ar(A.U,A.T,A.W,A.X,A.V)
f.b=A.ab
f.c=3
f.d=A.bF
e=B.a([a1.j(0.55),a2.j(0.55)],q)
h=B.re(new B.k(i,j),new B.k(g,h))
f.san(new B.ab(A.a5,A.a9,A.x,e,b3,b3).aB(0,new B.a1(h.a-2,h.b-2,h.c+2,h.d+2)))
b7.ae(d,f)}for(w=b4.d,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){a3=w[n]
l=o.h(0,a3.a)
k=o.h(0,a3.b)
if(l==null||k==null)continue
j=a3.c
a4=A.h.D((b5-j)/(a3.d-j),0,1)
j=l.c
i=k.c
a5=C.hE6(new B.k(j.a+36,j.b+0),new B.k(i.a-36,i.b),a4)
$.T()
i=new B.ar(A.U,A.T,A.W,A.X,A.V)
i.r=A.c.j(0.35).gp(0)
i.y=M.pA
b7.O(a5,8,i)
i=new B.ar(A.U,A.T,A.W,A.X,A.V)
i.r=A.c.gp(0)
b7.O(a5,4,i)}a6=b2.d.$0()
if(a6!=null&&o.h(0,a6)!=null){a7=o.h(0,a6).c.Z(0,D.K8)
a8=b2.e.$0()
w=a8.a
t=a7.a
a0=Math.max(40,Math.abs(w-t)*0.5)
d=new B.aG($.T().r,A.ai,b3,b3,B.a([],p))
p=a7.b
d.E(new B.b0(t,p))
j=a8.b
d.E(new B.i1(t+a0,p,w-a0,j,w,j))
j=B.L()
j.b=A.ab
j.c=3
j.r=A.c.j(0.7).gp(0)
b7.ae(d,j)
j=B.L()
j.r=A.c.gp(0)
b7.O(a8,7,j)}for(w=b4.f,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){a9=w[n]
p=a9.c
v=A.h.D((b5-p)/700,0,1)
if(b5<p)continue
p=A.e6.aw(0,v)
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.b=A.ab
i=1-v
j.c=3.5*i+0.5
j.r=a9.b.j(i*0.9).gp(0)
b7.O(a9.a,14+a9.d*p,j)}for(w=b4.w,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){b0=w[n]
v=A.h.D((b5-b0.d)/600,0,1)
p=b0.a
j=b0.b
i=B.kZ(p,j,A.e6.aw(0,v))
i.toString
j=B.kZ(p,j,A.e6.aw(0,A.h.D(v-0.35,0,1)))
j.toString
$.T()
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.c=5
p.d=A.bF
h=b0.c
g=B.a([h.j(0),h],q)
f=B.re(j,i)
p.san(new B.ab(A.a5,A.a9,A.x,g,b3,b3).aB(0,new B.a1(f.a-4,f.b-4,f.c+4,f.d+4)))
b7.ag(j,i,p)
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.r=A.c.gp(0)
b7.O(i,6,p)
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.r=h.j(0.5*(1-v)).gp(0)
p.y=A.kS
b7.O(i,12,p)}for(w=b4.e,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){a3=w[n]
v=A.h.D((b5-a3.f)/a3.e,0,1)
p=a3.a
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=a3.c.j(1-v).gp(0)
b7.O(p,a3.d*(1-0.5*v),j)}for(w=b4.r,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){k=w[n]
p=k.a
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
i=k.c
j.r=i.j(0.35).gp(0)
j.y=A.kS
b7.O(p,11,j)
j=k.a
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.san(new B.c_(Ac.Bt,0.5,A.x,b3,0,B.a([A.c,i],q),b3,b3).aB(0,B.c0(k.a,8)))
b7.O(j,8,p)}for(b4=b4.x,w=b4.length,n=0;n<b4.length;b4.length===w||(0,B.H)(b4),++n){a5=b4[n]
v=A.h.D((b5-a5.d)/1000,0,1)
t=1-v
b1=C.bjW(a5.b,26+8*t,a5.c.j(t),b3,b3,A.u)
t=a5.a
q=b1.b
p=q.c
q=q.a.c
b1.a2(b7,new B.k(t.a-p/2,t.b-(40+60*v+q.gb2(q)/2)))}for(b4=new B.du(o,o.r,o.e);b4.A();)b2.clu(b7,b4.d,b5)
b6.restore()},
clu(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.b,h=D.n2.h(0,i)
h.toString
w=k.b.y.h(0,e.a)
v=w==null?0:A.h.D(1-(f-w)/520,0,1)
u=B.bX(e.c,64,64)
t=B.bv(u,A.hU)
s=t.eN(A.cH)
$.T()
r=B.L()
r.r=A.w.j(0.55).gp(0)
r.y=A.mW
d.ap(s,r)
if(v>0){s=t.cr(6)
r=B.L()
r.r=h.d.j(0.6*v).gp(0)
r.y=A.CW
d.ap(s,r)}s=t.eN(A.cZ)
r=B.L()
q=h.d
r.r=B.ap(q,A.w,0.65).gp(0)
d.ap(s,r)
r=B.L()
s=B.ap(q,A.c,0.18+0.4*v)
s.toString
p=B.ap(q,A.w,0.35)
p.toString
r.san(new B.ab(A.aZ,A.b1,A.x,B.a([s,p],x.O),j,j).aB(0,u))
d.ap(t,r)
r=B.L()
r.b=A.ab
r.c=1.2
r.r=A.c.j(0.35).gp(0)
d.ap(t,r)
r=h.b
p=e.c
o=C.bjW(B.lx(r.a),30,A.c,r.b,j,A.F)
r=o.b
s=r.c
r=r.a.c
o.a2(d,p.aG(0,new B.k(s/2,r.gb2(r)/2)))
n=C.bjW(h.a,11,A.c,j,j,A.F)
n.a2(d,e.c.Z(0,new B.k(-n.b.c/2,40)))
s=h.e
r=s.length
if(r!==0)m=s[A.n.F(e.d,r)]
else m=i==="pop"?D.aDX[A.n.F(e.d,6)]:j
h=h.c
if(h===D.rz){s=e.c.Z(0,new B.k(0,62))
r=B.L()
r.r=D.aEA[A.n.F(e.d,6)].gp(0)
d.O(s,5,r)}else if(m!=null){l=C.bjW(m,9.5,A.aF,j,j,A.P)
l.a2(d,e.c.Z(0,new B.k(-l.b.c/2,54)))}if(i==="pop"){m.toString
l=C.bjW(m,9.5,A.aF,j,j,A.P)
l.a2(d,e.c.Z(0,new B.k(-l.b.c/2,54)))}if(k.c)return
if(h!==D.ya)k.b57(d,e.c.aG(0,D.K8),q)
k.b57(d,e.c.Z(0,D.K8),q)},
b57(d,e,f){var w
$.T()
w=B.L()
w.r=A.c4.gp(0)
d.O(e,9,w)
w=B.L()
w.b=A.ab
w.c=2.2
w.r=f.gp(0)
d.O(e,9,w)
w=B.L()
w.r=A.c.gp(0)
d.O(e,3.5,w)},
aF(d){return!0}}
C.aOu.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.el.prototype={}
C.u4.prototype={
asL(d,e,f,g){var w=this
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
C.abY.prototype={}
C.ad5.prototype={}
C.a6c.prototype={
bh2(d,e,f){var w,v,u,t=this.r,s=this.f,r=0
for(;;){if(!(r<e&&s.length<160))break
w=t.hC()?-1:1
v=t.ah()*3.141592653589793*2
u=f*(0.3+t.ah())
s.push(new C.abY(d.c,d.d,w*42,0,Math.cos(v)*u,Math.sin(v)*u-60,0.35+t.ah()*0.45));++r}},
c7L(d){var w,v,u,t,s,r,q
for(w=this.f,v=w.length,u=520*d,t=0;t<v;++t){s=w[t]
s.c=s.c+s.e*d
r=s.d
q=s.f
s.d=r+q*d
s.f=q+u
s.r-=d}A.d.bq(w,new C.bQG())},
alK(d,e,f,g){var w="p"+this.c++,v=new C.u4(w,e,f,g)
v.asL(w,e,f,g)
this.a.push(v)
return v},
U(d,e){A.d.U(this.a,e)
A.d.bq(this.b,new C.bQR(e))},
a6(d){A.d.a6(this.a)
A.d.a6(this.b)},
cNf(d,e,f,g,h){return A.d.aS(this.b,new C.bQM(e,f,g,h))},
amB(d,e,f,g){var w
if(d===f||this.cNf(0,d,e,f,g))return null
w=new C.ad5(d,e,f,g)
this.b.push(w)
return w},
aD8(d){var w
switch(d.b){case"battery":w=d.e
return w===1.5&&d.as<=0.02?0:w
case"solar":return 5*d.f
case"crank":return 4*d.f
case"turbine":return 5*d.f}return 0},
AY(d){var w
switch(d.b){case"battery":w=d.e
if(w<=1.5)return 0.5
if(w<=3)return 0.8
if(w<=4.5)return 1
if(w<=9)return 1.2
return 1.5
case"solar":return 0.1+0.9*d.f
case"crank":return 0.6
case"turbine":return 0.1+0.5*d.f}return 1},
app(d){return this.N2(d)&&!d.x&&d.cx>this.AY(d)},
b9n(d){switch(d.b){case"battery":return 0.4+d.e*0.05
case"solar":return 3
case"crank":return 1.5
default:return 1.2}},
N2(d){var w=d.b
return w==="battery"||w==="solar"||w==="crank"||w==="turbine"},
cbO(d){var w,v=d.b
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
case"ammeter":return 0.02}w=D.Aq.h(0,v)
if(w!=null)return w.a
return 100},
wc(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.d+=a4
a2.c7L(a4)
a2.w=Math.max(0,a2.w-a4)
a2.x=Math.max(0,a2.x-a4)
w=Math.min(a4*6,0.12)
for(v=a2.a,u=v.length,t=B.U(v).k("X<1>"),s=0;r=v.length,s<r;v.length===u||(0,B.H)(v),++s){q=v[s]
r=q.b
if((r==="buck"||r==="regulator")&&!q.x&&q.db===0&&q.dx===0){p=new B.X(v,new C.bQS(a2),t).cL(0,0,new C.bQT(a2))
q.cy=Math.max(0,p-(r==="regulator"?5:q.e))}}for(u=a4*0.25,s=0;s<r;++s){q=v[s]
if(q.b==="crank")q.f=Math.max(0,q.f-u)}u=x.S
o=B.S(x.N,u)
n=new C.bQV(o)
m=B.a([],x.t)
l=new C.bQU(m)
for(t=v.length,s=0;s<v.length;v.length===t||(0,B.H)(v),++s){q=v[s]
n.$2(q,0)
n.$2(q,1)}for(k=0;k<o.a;++k)m.push(k)
for(t=a2.b,r=t.length,s=0;s<t.length;t.length===r||(0,B.H)(t),++s){j=t[s]
i=l.$1(n.$2(j.a,j.b))
h=l.$1(n.$2(j.c,j.d))
if(i!==h)m[i]=h}g=B.S(u,u)
f=new C.bQX(g,l,n)
for(u=v.length,s=0;t=v.length,s<t;v.length===u||(0,B.H)(v),++s){q=v[s]
f.$2(q,0)
f.$2(q,1)}e=g.a
if(e===0)return
s=0
for(;;){if(!(s<t)){d=0
break}q=v[s]
u=q.b
if(u==="battery"||u==="solar"||u==="crank"||u==="turbine"){d=f.$2(q,1)
break}++s}for(u=v.length,s=0;s<u;++s)v[s].CW=0
a2.b9j(e,d,w,!0)
for(u=v.length,a0=!1,s=0;s<u;++s){q=v[s]
t=q.b
if(!(t==="battery"||t==="solar"||t==="crank"||t==="turbine")||q.x){q.cx=0
continue}t=Math.max(0,-q.fr)
q.cx=t
a1=t/a2.AY(q)
t=a1>1?Math.min(4,(a1-1)*1.5):0
q.CW=t
if(t>0)a0=!0}if(a0)a2.b9j(e,d,w,!0)
a2.bRM(a4)},
b9j(b7,b8,b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=x.S,b4=B.S(x.N,b3),b5=new C.bQI(b4),b6=B.a([],x.t)
for(w=b2.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u){t=w[u]
b5.$2(t,0)
b5.$2(t,1)}for(s=0;s<b4.a;++s)b6.push(s)
r=new C.bQH(b6)
for(v=b2.b,q=v.length,u=0;u<v.length;v.length===q||(0,B.H)(v),++u){p=v[u]
o=r.$1(b5.$2(p.a,p.b))
n=r.$1(b5.$2(p.c,p.d))
if(o!==n)b6[o]=n}m=new C.bQK(B.S(b3,b3),r,b5)
for(b3=w.length,u=0;u<w.length;w.length===b3||(0,B.H)(w),++u){t=w[u]
m.$2(t,0)
m.$2(t,1)}b3=x.i
l=B.c7(b7,0,!1,b3)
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
if(h)B.bf(B.dL(g,null))
e=B.a(new Array(b7),q)
for(d=0;d<b7;++d)e[d]=B.c7(b7,0,!1,b3)
a0=B.c7(b7,0,!1,b3)
k.a6(0)
j.a6(0)
for(a1=w.length,u=0;u<w.length;w.length===a1||(0,B.H)(w),++u){t=w[u]
o=m.$2(t,0)
n=m.$2(t,1)
a2=t.b
if((a2==="battery"||a2==="solar"||a2==="crank"||a2==="turbine")&&!t.x){a3=1/(b2.b9n(t)*(1+t.CW))
a4=b2.aD8(t)*a3}else{a5=t.x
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
a3=a5?1e-9:i}else a3=1/b2.cbO(t)}}k.n(0,t,a3)
j.n(0,t,a4)
a2=e[o]
a2[o]=a2[o]+a3
a5=e[n]
a5[n]=a5[n]+a3
a2[n]=a2[n]-a3
a5[o]=a5[o]-a3
a0[o]=a0[o]+a4
a0[n]=a0[n]-a4}for(s=0;s<b7;++s){a1=e[s]
a1[s]=a1[s]+1e-9}l=b2.bV1(e,a0,b8)
if(!c0)break
for(a1=w.length,a8=!1,u=0;u<w.length;w.length===a1||(0,B.H)(w),++u){t=w[u]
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
c0=!0}for(b3=w.length,u=0;u<w.length;w.length===b3||(0,B.H)(w),++u){t=w[u]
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
bV1(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a2.length,a0=B.a([],x.t)
for(w=0;w<d;++w)if(w!==a3)a0.push(w)
v=a0.length
if(v===0)return B.c7(d,0,!1,x.i)
u=B.a([],x.b)
for(t=a0.length,s=x.n,r=0;r<a0.length;a0.length===t||(0,B.H)(a0),++r){q=a0[r]
p=B.a([],s)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,B.H)(a0),++n){m=a0[n]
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
t[m]=t[m]-g*u[l][m]}}}f=B.c7(d,0,!1,x.i)
for(e=0;e<v;++e){t=u[e]
h=t[e]
s=a0[e]
f[s]=Math.abs(h)<1e-14?0:t[v]/h}return f},
bRM(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
for(w=a1.a,v=w.length,u=a2*0.015,t=a2*0.2,s=a2*0.8,r=a2*0.9,q=a1.y,p=0;p<w.length;w.length===v||(0,B.H)(w),++p){o=w[p]
n=o.b
m=n==="battery"
if(m&&o.e===1.5&&!o.x){l=o.fr
if(l>0.003)o.as=Math.min(1,o.as+t*Math.min(l,1))
else if(l<-0.003)o.as=Math.max(0,o.as-u*Math.min(-l,1))}m=!m
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x){k=a1.aD8(o)/a1.b9n(o)
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x&&o.cx>a1.AY(o)&&a1.x<=0&&o.cx<k*0.55){a1.x=8
m=a1.e
if(m!=null)m.$2("overload",o)}if(k>0.3){m=o.cx
m=m>0.4&&m>k*0.55&&!a1.bJN(o)}else m=!1
l=o.Q
if(m){o.Q=l+r
a1.bh2(o,3,260)
if(a1.w<=0){a1.w=0.35
m=a1.e
if(m!=null)m.$2("short",o)}if(o.Q>1.4)a1.uO(o,"The power source was joined straight back to itself with nothing using the power (a short circuit), so it overheated and burnt out. Always put a part such as a bulb between the + and the \u2212.")}else o.Q=Math.max(0,l-s)}m=o.dy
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
if(l>26)a1.uO(o,"The "+$.qS().h(0,n).b+" got "+A.h.a7(o.db,1)+" V going in, more than the 26 V it can take.")
if(i>1.5)a1.uO(o,"More than 1.5 amps went through the "+$.qS().h(0,n).b+". The gadget on its output takes too much power for it.")
if(m&&o.cy*i>2.5)a1.uO(o,"The regulator had to turn "+A.h.a7(o.cy,1)+" V into heat while "+A.h.R(i*1000)+" mA flowed. That is "+A.h.a7(o.cy*i,1)+" watts of heat, so it overheated. A step-down converter wastes far less.")}if(n==="diode"&&!o.x){m=q.h(0,o.a)
o.fx=m===!0?1:0
if(i>1.5)a1.uO(o,"More than 1.5 amps went through the diode, so it burnt out.")}f=D.Aq.h(0,n)
if(f!=null){m=f.d
e=o.dy
d=m?e:Math.abs(e)
m=!o.x
a0=m&&d>=f.b
if(m&&Math.abs(e)>f.c){m=$.qS().h(0,n).b
l=f.b
l=l===A.h.b8(l)?""+A.h.R(l):B.v(l)
g=f.c
g=g===A.h.b8(g)?""+A.h.R(g):B.v(g)
a1.uO(o,"The "+m+" is made for "+l+" to "+g+" volts but got "+A.h.a7(Math.abs(o.dy),1)+" V, so it burnt out.")}m=a0&&!o.x?1:0
o.fx=m
o.ax=m>0?o.ax+a2:0
if(D.fue.q(0,n)){m=o.fx>0?A.h.D((Math.abs(o.dy)-1)/6,0.15,1.4):0
o.fx=m
l=o.y
g=n==="fan"?30:26
o.y=l+m*a2*g}}switch(n){case"bulb":o.fx=o.x?0:A.h.D(j/0.9,0,1)
if(!o.x&&j>2.4)a1.uO(o,"The bulb got "+A.h.a7(Math.abs(o.dy),1)+" V but it is made for about 3 V, so its thin wire melted. Add a resistor or use a smaller battery.")
break
case"led":o.fx=o.x?0:A.h.D((i-0.001)/0.02,0,1)
if(!o.x&&i>0.045)a1.uO(o,"The LED had "+A.h.R(i*1000)+" milliamps going through it, far too much (it can take about 20). An LED always needs a resistor in the loop.")
break
case"heater":o.fx=A.h.D(j/14,0,1)
break
case"motor":n=A.h.D(i/0.5,0,1.6)
o.fx=n
o.y=o.y+n*a2*24
break
case"buzzer":o.fx=A.h.D(i/0.05,0,1)
break
case"ammeter":if(!o.x&&i>1.5)a1.uO(o,"The ammeter was wired straight across a power source, so far too much current went through it. An ammeter must go in the loop one after another with a part, never straight across a battery.")
break
case"fuse":o.fx=o.x?0:A.h.D(i/1,0,1)
if(!o.x&&i>1)a1.uO(o,"More than 1 amp flowed, so the fuse wire melted. That is exactly what a fuse is for: it breaks the loop to protect the other parts.")
break
case"resistor":if(!o.x&&j>0.8)a1.uO(o,"The resistor had to hold back too much power and got too hot. Use a bigger resistor or a smaller battery.")
break
case"capacitor":o.fx=A.h.D(Math.abs(o.z)/9,0,1)
if(!o.x&&Math.abs(o.z)>13)a1.uO(o,"The capacitor was charged to "+A.h.a7(Math.abs(o.z),1)+" V, more than it can hold.")
break
case"crank":o.y=o.y+o.f*a2*22
break
case"turbine":o.y=o.y+o.f*a2*14
break
case"solar":o.fx=o.f
break}}},
bJN(d){return A.d.aS(this.a,new C.bQF(d))},
uO(d,e){var w
d.x=!0
d.ay=e
this.bh2(d,34,300)
w=this.e
if(w!=null)w.$2("burn",d)},
blC(){var w,v,u,t
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
t.x=!1
t.ay=""
t.z=0}this.y.a6(0)},
aJx(d){var w=d.b
return D.aV5.q(0,w)||D.Aq.am(0,w)||w==="buck"||w==="regulator"},
bix(d){var w,v=!0
if(!this.N2(d)){w=d.b
if(w!=="led")if(w!=="diode")if(!(w==="buck"||w==="regulator")){v=D.Aq.h(0,w)
v=v==null?null:v.d
v=v===!0}}return v},
Wd(d,e){var w=this.b
return new B.X(w,new C.bQZ(d,e),B.U(w).k("X<1>")).gI(0)},
rO(d){var w,v
if(d.x)return!1
w=d.b
if(D.Aq.am(0,w))return d.fx>0
v=d.fx
return v>(w==="led"?0.02:0.05)},
bgy(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.b,g=$.qS().h(0,h).b
if(d.x){h=d.ay
return(h.length===0?"The "+g+" burnt out.":h)+" Press the spanner at the top to fit a new one."}if(!i.aJx(d)||i.rO(d))return null
w=i.Wd(d,0)
v=i.Wd(d,1)
u=w===0
if(u&&v===0)return"The "+g+" is not connected to anything yet. Drag a wire from one of its round dots to a battery, and another wire from its other dot back to the battery, so the electricity can go round a full loop."
if(u||v===0){h=u?"left (+)":"right"
return"Only one end of the "+g+" is wired. Electricity needs a full loop, so wire the "+h+" dot as well, and bring it back to the battery."}u=i.a
t=B.U(u).k("X<1>")
s=B.A(new B.X(u,i.gcVW(),t),t.k("K.E"))
if(s.length===0)return"There is no power. Add a battery, a solar panel, a hand crank or a wind turbine."
if(h==="buck"||h==="regulator"){r=h==="regulator"?5:d.e
t=d.db
if(t<-0.3)return"The "+g+" is wired backwards. Its left dot (+) is the INPUT and goes to the battery +. The right dot is the OUTPUT that goes on to your gadget."
if(t<=r+0.2){h=r===A.h.b8(r)?""+A.h.R(r):B.v(r)
return"The "+g+" can only bring volts DOWN. It makes "+h+" V, but only "+A.h.a7(d.db,1)+" V arrives. Use a bigger battery (more volts going in than coming out), or lower the output setting."}}q=D.Aq.h(0,h)
h=h==="led"
if(!h){t=q==null?null:q.d
p=t===!0}else p=!0
if(p&&d.dy<-0.3)return"The "+g+" is plugged in backwards. Its left dot is the + side and must go towards the + of the battery, and the right dot back to the \u2212. Swap its two wires."
for(t=i.Nd("battery"),o=J.aJ(t.a),t=new B.eo(o,t.b);t.A();){n=o.gN(o)
if(n.e===1.5&&n.as<=0.02&&i.Wd(n,0)+i.Wd(n,1)>0){if(n.dy<-0.3)return"The flat 1.5 V battery is wired backwards. Join the + of the solar panel to the + of the battery, and the \u2212 to the \u2212, to charge it."
return"The 1.5 V battery is flat (empty), so it gives no power yet. Charge it first: wire a solar panel to it (+ to +, \u2212 to \u2212) and wait until it is full, then wire it to the "+g+"."}}for(t=i.Nd("switch"),o=J.aJ(t.a),t=new B.eo(o,t.b);t.A();)if(!o.gN(o).w)return"A switch in the circuit is open (off), so the loop is broken. Tap the switch to close it."
for(t=u.length,m=0;m<t;++m){l=u[m]
if(l.x&&l!==d)return"The "+$.qS().h(0,l.b).b+" in the circuit has burnt out, which breaks the loop. Press the spanner at the top to repair it."}for(t=s.length,m=0;m<t;++m){k=s[m]
o=k.b
if(o==="solar"&&k.f<0.05)return"The solar panel has no light. Turn the sunlight up."
if(o==="turbine"&&k.f<0.05)return"The wind turbine has no wind. Turn the wind up."
if(o==="crank"&&k.f<0.05)return"The hand crank has stopped. Tap it again and again to spin it."}for(m=0;m<t;++m){k=s[m]
o=k.b
if((o==="battery"||o==="solar"||o==="crank"||o==="turbine")&&!k.x&&k.cx>i.AY(k))return"The "+$.qS().h(0,o).b+" is overloaded. Everything connected to it asks for "+A.h.a7(k.cx,2)+" amps, but it can only give about "+A.h.a7(i.AY(k),2)+" amps, so its volts sag and the "+g+" does not get enough. Take some gadgets off, or use a bigger battery."}if(q!=null&&Math.abs(d.dy)<q.b&&Math.abs(d.fr)>0.0005){j=A.d.aS(u,new C.bQN(i,d))
h=q.b
h=h===A.h.b8(h)?""+A.h.R(h):B.v(h)
u=A.h.a7(Math.abs(d.dy),1)
t=j?", or take out parts that share the voltage with it":""
return"The "+g+" needs at least "+h+" volts but only gets "+u+" V. Use a bigger battery"+t+"."}if(h&&Math.abs(d.fr)>0.0005)return"An LED needs about 2 volts to light up but only gets "+A.h.a7(Math.abs(d.dy),1)+" V. Use a bigger battery."
if(Math.abs(d.fr)<0.0005)return"No current is flowing through the "+g+". The loop is not complete: follow the wires from the battery + through every part and back to the battery \u2212. A wire is probably missing or on the wrong dot."
return"The "+g+" is not getting enough power ("+A.h.a7(Math.abs(d.dy),1)+" V). Try a bigger battery."},
Nd(d){var w=this.a
return new B.X(w,new C.bQQ(d),B.U(w).k("X<1>"))},
aJ8(d){return this.Nd(d).aS(0,new C.bQP(0.35))},
qt(d,e){return A.d.aS(this.a,new C.bQO(e))}}
C.aky.prototype={
a2(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=c1.a,b7=c1.b,b8=0+b6,b9=0+b7
$.T()
w=B.L()
w.r=F.np.gp(0)
c0.aE(new B.a1(0,0,b8,b9),w)
w=C.iaS(c1)
v=$.hMN()
if(A.n.F(w.length,2)!==0)B.bf(B.dL('"points" must have an even number of values.',b5))
u=c0.b
if(u!=null)u.ox(v)
t=v.nh()
v=c0.c
v.drawPoints($.hNF()[0],w,t)
t.delete()
for(w=b4.b,u=w.b,s=u.length,r=b4.f,q=0;q<u.length;u.length===s||(0,B.H)(u),++q){p=u[q]
o=p.a
n=o.c
m=p.b===0?-1:1
l=D.mp.am(0,o.b)?(o.ch-1)*38:0
o=o.d
k=p.c
j=k.c
i=p.d===0?-1:1
h=D.mp.am(0,k.b)?(k.ch-1)*38:0
b4.cK0(c0,new B.k(n*b6+m*(42+l),o*b7),new B.k(j*b6+i*(42+h),k.d*b7),p,p===r)}u=b4.d
if(u!=null&&b4.e!=null){g=C.hRP(u.a,u.b,c1)
u=b4.e
u.toString
$.T()
s=B.L()
s.r=A.af.gp(0)
s.c=3
s.d=A.bF
c0.ag(g,u,s)}for(u=w.a,s=u.length,r=b4.c,o=b4.r,n=x.v,q=0;q<u.length;u.length===s||(0,B.H)(u),++q){f=u[q]
m=f.c*b6
l=f.d*b7
if(f.Q>0){k=Math.sin(w.d*30)
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=F.No.j(A.h.D(f.Q*0.45,0,0.6)).gp(0)
j.y=A.CW
c0.O(new B.k(m,l),46+14*k,j)}e=o.h(0,f.a)
if(e==null)e=1
J.bq(v.save())
v.translate(m,l)
k=A.h.D(A.mD.aw(0,A.h.D(e,0,1)),0.01,1.4)
v.scale(k,k)
b4.cmy(c0,f,f===r)
v.restore()
k=f.b
if((k==="battery"||k==="solar"||k==="crank"||k==="turbine")&&!f.x&&f.cx>w.AY(f)){j=m+0
i=l+-40
h=Math.sin(w.d*10)
d=$.T().r
a0=B.a([],n)
a1=new B.aG(d,A.ai,b5,b5,a0)
a2=i-13
a0.push(new B.b0(j,a2))
a1.aa()
a3=j+13
a4=i+10
a5=new B.aq(a3,a4)
a0.push(a5)
a6=a1.f
if(a6!=null)a5.ai(a6)
a1.aa()
a5=j-13
a6=new B.aq(a5,a4)
a0.push(a6)
a7=a1.f
if(a7!=null)a6.ai(a7)
a1.aa()
a6=new B.by()
a0.push(a6)
a0=a1.f
if(a0!=null)a6.ai(a0)
a1.aa()
a0=new B.ar(A.U,A.T,A.W,A.X,A.V)
a0.r=A.aA.j(0.65+0.35*h).gp(0)
c0.ae(a1,a0)
a0=B.a([],n)
d=new B.aG(d,A.ai,b5,b5,a0)
a0.push(new B.b0(j,a2))
d.aa()
h=new B.aq(a3,a4)
a0.push(h)
a1=d.f
if(a1!=null)h.ai(a1)
d.aa()
h=new B.aq(a5,a4)
a0.push(h)
a1=d.f
if(a1!=null)h.ai(a1)
d.aa()
h=new B.by()
a0.push(h)
a0=d.f
if(a0!=null)h.ai(a0)
d.aa()
h=new B.ar(A.U,A.T,A.W,A.X,A.V)
h.b=A.ab
h.c=1.6
h.r=A.c.gp(0)
c0.ae(d,h)
b4.lM(c0,"!",new B.k(j+-3,i+-8),A.c,14)}if(!f.x)j=(D.aV5.q(0,k)||D.Aq.am(0,k)||k==="buck"||k==="regulator")&&!w.rO(f)&&w.Wd(f,0)+w.Wd(f,1)>0
else j=!1
if(j){m+=0
l+=-40
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=A.av.gp(0)
c0.O(new B.k(m,l),10,j)
b4.lM(c0,"!",new B.k(m+-3,l+-8),A.w,14)}for(a8=0;a8<2;++a8){m=f.c
l=a8===0
j=l?-1:1
i=D.mp.am(0,k)?(f.ch-1)*38:0
i=m*b6+j*(42+i)
j=f.d*b7
a9=new B.k(i,j)
$.T()
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=F.np.gp(0)
c0.O(a9,7,m)
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.b=A.ab
m.c=2.4
m.r=(l&&w.bix(f)?A.c7:A.af).gp(0)
c0.O(a9,6,m)
if(l&&w.bix(f))b4.lM(c0,"+",new B.k(i+-4,j+-22),A.c7,13)}}for(v=w.f,s=v.length,q=0;q<v.length;v.length===s||(0,B.H)(v),++q){b0=v[q]
r=b0.a*b6+b0.c
o=b0.b*b7+b0.d
b1=new B.k(r,o)
b2=A.h.D(b0.r/0.8,0,1)
n=B.ap(N.Oe,F.a0b,b2)
n.toString
m=b0.f
$.T()
l=new B.ar(A.U,A.T,A.W,A.X,A.V)
l.r=n.gp(0)
l.c=2.4
l.d=A.bF
c0.ag(b1,new B.k(r-b0.e*0.035,o-m*0.035),l)
l=new B.ar(A.U,A.T,A.W,A.X,A.V)
l.r=n.j(0.35*b2).gp(0)
l.y=A.Ph
c0.O(b1,4.5*b2+1,l)}if(A.d.aS(u,new C.bL_())){b3=A.d.cL(u,0,new C.bL0())
$.T()
b7=B.L()
b7.r=D.bju.j(0.05+0.09*b3*(0.5+0.5*Math.sin(w.d*22))).gp(0)
c0.aE(new B.a1(0,0,b8,b9),b7)
b7="short|"+B.v(b6)
a9=$.aPT.h(0,b7)
if(a9==null){a9=B.h9(b5,A.cM,b5,b5,b5,D.fFh,A.a8,A.cg,b5,A.e4,A.ci)
a9.nI(b6-24)
$.aPT.n(0,b7,a9)}a9.a2(c0,new B.k(12,10))}},
lM(d,e,f,g,h){var w,v=null,u=e+"|"+g.m()+"|"+B.v(h)
if($.aPT.a>300)$.aPT.a6(0)
w=$.aPT.h(0,u)
if(w==null){w=B.h9(v,A.cM,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.n(v,v,g,v,v,v,v,v,v,v,v,h,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),e),A.a8,A.cg,v,A.e4,A.ci)
w.f3()
$.aPT.n(0,u,w)}w.a2(d,f)},
cK0(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new B.aG($.T().r,A.ai,null,null,B.a([],x.v))
e.E(new B.b0(a0.a,a0.b))
w=C.hJF(a0,a1,a2)
e.E(new B.cs(w.a,w.b,a1.a,a1.b))
v=a2.a
u=Math.abs(v.fr)
t=a2.c
s=Math.abs(t.fr)
r=u+s
q=u>0.003&&s>0.003
p=Math.max(v.Q,t.Q)
if(p>0.05){u=B.ap(A.aW,F.No,A.h.D(p/1.2,0,1))
u.toString
o=u}else if(q){u=B.ap(A.aI,A.aW,A.h.D(r*1.2,0,1))
u.toString
o=u}else o=A.br
u=B.L()
u.b=A.ab
u.c=a3?7:5
u.d=A.bF
s=a3?A.c:o
u.r=s.j(q?0.4:0.55).gp(0)
d.ae(e,u)
u=B.L()
u.b=A.ab
u.c=2.4
u.d=A.bF
u.r=(a3?A.c:o).gp(0)
d.ae(e,u)
if(q){n=new B.amo(new B.uV(B.zG(e),!1,B.a([],x.l))).gH(0)
m=40+A.h.D(r*120,0,160)
l=v.fr+t.fr>=0?1:-1
v=n.a
u=n.b
t=v.e
s=this.b
k=0
for(;;){v.jX()
j=t[u].b
j===$&&B.d()
if(!(k<j.a.length()/22))break
j=s.d
v.jX()
i=t[u].b
i===$&&B.d()
i=A.h.F(k*22+j*m*l,i.a.length())
v.jX()
j=t[u].b
j===$&&B.d()
j=j.a.length()
v.jX()
h=t[u].b
h===$&&B.d()
g=A.h.F(i+j,h.a.length())
v.jX()
f=t[u].Ws(g)
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=A.c.gp(0)
d.O(f.a,2.6,j);++k}}},
a_q(d,e,f,g){var w,v,u,t
$.T()
w=B.L()
v=g?A.aZ:A.a5
u=g?A.b1:A.a9
t=B.ap(e,A.w,0.3)
t.toString
w.san(new B.ab(v,u,A.x,B.a([e,f,e,t],x.O),A.IW,null).aB(0,d))
return w},
b_D(d,e,f){return this.a_q(d,e,f,!0)},
c7o(d,e){return this.a_q(d,A.br,A.j_,e)},
ajq(d,e){var w,v,u
$.T()
w=B.L()
w.san(D.eMx.aB(0,B.c0(e,4.2)))
d.O(e,4.2,w)
w=e.Z(0,D.eBI)
v=e.Z(0,D.eBS)
u=B.L()
u.r=A.cS.gp(0)
u.c=1.2
d.ag(w,v,u)},
cmy(c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=4294626325,b5=4286331629,b6=4287322667,b7=4293870660,b8=$.T(),b9=B.L()
b9.san(D.c8J.aB(0,D.fqt))
b9.c=3.4
b9.d=A.bF
w=B.L()
w.r=A.w.j(0.45).gp(0)
w.y=M.pA
c0.c3(D.fqj,w)
if(c2){w=B.bv(D.fqr,A.jF)
v=B.L()
v.r=A.c.j(0.14).gp(0)
c0.ap(w,v)}u=C.hnX(c1)
c0.ag(new B.k(-u,0),D.eDf,b9)
c0.ag(D.eAn,new B.k(u,0),b9)
t=c1.x
w=c1.b
s=D.mp.am(0,w)&&c1.ch!==1
if(s){J.bq(c0.c.save())
c0.bS(0,c1.ch)}switch(w){case"battery":b2.bGv(c0,c1)
break
case"solar":r=B.bv(D.fql,A.ka)
c0.ap(r,b2.a_q(new B.a1(r.a,r.b,r.c,r.d),A.cV,A.bO,!1))
b8=B.L()
w=B.ap(D.bnr,A.dv,0.25+0.55*c1.f)
w.toString
v=B.ap(D.bwR,A.m5,0.3+0.4*c1.f)
v.toString
b8.san(new B.ab(A.aC,A.aG,A.x,B.a([w,v],x.O),b3,b3).aB(0,D.aaC))
c0.aE(D.aaC,b8)
q=B.L()
q.r=A.c.j(0.35).gp(0)
q.c=0.8
for(p=1;p<6;++p){b8=-34+p*68/6
c0.ag(new B.k(b8,-18),new B.k(b8,18),q)}for(p=1;p<4;++p){b8=-18+p*9
c0.ag(new B.k(-34,b8),new B.k(34,b8),q)}for(p=0;p<6;++p){b8=-34+(p+0.5)*68/6
$.T()
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.cI.j(0.5).gp(0)
w.c=0.6
c0.ag(new B.k(b8,-18),new B.k(b8,18),w)}b8=new B.aG($.T().r,A.ai,b3,b3,B.a([],x.v))
b8.E(new B.b0(-34,18))
b8.E(new B.aq(-6+40*c1.f,-18))
b8.E(new B.aq(4+40*c1.f,-18))
b8.E(new B.aq(-24,18))
b8.E(new B.by())
w=B.L()
w.r=A.c.j(0.1+0.22*c1.f).gp(0)
c0.ae(b8,w)
w=c1.f
b8=B.L()
b8.r=A.eL.j(0.9).gp(0)
c0.O(D.eAr,4+4*w,b8)
break
case"crank":o=B.bv(D.fq5,A.fQ)
c0.ap(o,b2.b_D(new B.a1(o.a,o.b,o.c,o.d),A.bx,A.bQ))
b8=B.L()
b8.san(D.aT8.aB(0,B.c0(A.J,12)))
c0.O(A.J,12,b8)
n=new B.k(Math.cos(c1.y)*22,Math.sin(c1.y)*22)
b8=B.L()
b8.r=A.cI.gp(0)
b8.c=5
b8.d=A.bF
c0.ag(A.J,n,b8)
b8=B.L()
b8.san(D.eMS.aB(0,B.c0(n,7)))
c0.O(n,7,b8)
b2.ajq(c0,D.eD8)
b2.ajq(c0,D.eAb)
break
case"turbine":b8=b8.r
w=x.v
v=new B.aG(b8,A.ai,b3,b3,B.a([],w))
v.E(new B.b0(-3,24))
v.E(new B.aq(3,24))
v.E(new B.aq(1.5,0))
v.E(new B.aq(-1.5,0))
v.E(new B.by())
m=B.L()
m.r=A.bO.gp(0)
c0.ae(v,m)
for(v=c0.c,l=0;l<3;++l){m=c1.y
J.bq(v.save())
v.rotate((m+l*2.094)*180/3.141592653589793,0,0)
m=B.a([],w)
k=new B.aG(b8,A.ai,b3,b3,m)
m.push(new B.b0(0,-2))
k.aa()
j=new B.cs(6,-14,2,-30)
m.push(j)
i=k.f
if(i!=null)j.ai(i)
k.aa()
j=new B.cs(-2,-14,0,-2)
m.push(j)
i=k.f
if(i!=null)j.ai(i)
k.aa()
j=new B.by()
m.push(j)
m=k.f
if(m!=null)j.ai(m)
k.aa()
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=A.c.gp(0)
c0.ae(k,m)
v.restore()}b8=B.L()
b8.san(D.eMz.aB(0,B.c0(A.J,4.5)))
c0.O(A.J,4.5,b8)
break
case"switch":o=B.bv(D.fqd,A.oY)
b8=B.L()
b8.san(D.auP.aB(0,new B.a1(o.a,o.b,o.c,o.d)))
c0.ap(o,b8)
b2.ajq(c0,D.V_)
b2.ajq(c0,D.aNO)
h=c1.w?D.aNO:H.aNE
b8=B.L()
b8.r=A.aD.gp(0)
b8.c=6
b8.d=A.bF
c0.ag(D.V_,h,b8)
b8=B.L()
b8.r=(c1.w?A.be:A.bO).gp(0)
b8.c=4
b8.d=A.bF
c0.ag(D.V_,h,b8)
b8=B.kZ(D.V_,h,0.85)
b8.toString
w=B.L()
w.r=A.aA.gp(0)
c0.O(b8,5,w)
break
case"fuse":g=B.bv(D.aTY,D.aTd)
b8=B.L()
b8.r=A.fD.j(0.25).gp(0)
c0.ap(g,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.4
b8.r=A.aF.gp(0)
c0.ap(g,b8)
if(!t){b8=B.L()
b8.c=1.6
b8.r=B.ap(A.bO,A.cR,c1.fx).gp(0)
c0.ag(D.aO9,D.aNM,b8)}else{b8=B.L()
b8.c=1.6
b8.r=A.bW.gp(0)
c0.ag(D.aO9,D.eDD,b8)
b8=B.L()
b8.c=1.6
b8.r=A.bW.gp(0)
c0.ag(D.eBd,D.aNM,b8)
b8=B.L()
b8.r=A.dS.gp(0)
c0.O(A.J,6,b8)}for(f=0;f<2;++f){e=B.bX(new B.k(N.ft[f]*22,0),20,9)
c0.ap(B.bv(e,A.h7),b2.a_q(e,A.de,A.nk,!0))}break
case"pot":b8=B.L()
b8.san(D.eMJ.aB(0,B.c0(A.J,21)))
c0.O(A.J,21,b8)
for(l=0;l<=10;++l){d=2.356194490192345+l*3.141592653589793*1.5/10
b8=Math.cos(d)
w=Math.sin(d)
v=Math.cos(d)
m=Math.sin(d)
k=new B.ar(A.U,A.T,A.W,A.X,A.V)
k.r=A.aF.gp(0)
k.c=1.2
c0.ag(new B.k(b8*18,w*18),new B.k(v*22,m*22),k)}b8=B.L()
b8.san(D.eMy.aB(0,B.c0(A.J,13)))
c0.O(A.J,13,b8)
a0=2.356194490192345+c1.f*3.141592653589793*1.5
b8=Math.cos(a0)
w=Math.sin(a0)
v=Math.cos(a0)
m=Math.sin(a0)
k=B.L()
k.r=A.aW.gp(0)
k.c=3
k.d=A.bF
c0.ag(new B.k(b8*3,w*3),new B.k(v*12,m*12),k)
break
case"resistor":a1=B.bv(D.aTY,D.aTd)
b8=B.L()
b8.san(D.cbS.aB(0,new B.a1(a1.a,a1.b,a1.c,a1.d)))
c0.ap(a1,b8)
b8=x.O
a2=B.J([47,B.a([B.b1(b4),B.b1(b5),A.w],b8),100,B.a([B.b1(b6),A.w,B.b1(b6)],b8),220,B.a([B.b1(b7),B.b1(b7),B.b1(b6)],b8),470,B.a([B.b1(b4),B.b1(b5),B.b1(b6)],b8),1000,B.a([B.b1(b6),A.w,B.b1(b7)],b8)],x.i,x.bF)
a3=a2.h(0,c1.r)
if(a3==null){b8=a2.h(0,100)
b8.toString
a3=b8}for(p=0;p<3;++p){b8=-14+p*9
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=a3[p].gp(0)
c0.aE(new B.a1(b8,-9,b8+4.5,9),w)}b8=B.L()
b8.r=A.aW.gp(0)
c0.aE(D.fqF,b8)
b8=c1.r
b2.lM(c0,b8>=1000?"1k\u03a9":""+A.h.R(b8)+"\u03a9",D.eCE,A.af,10)
break
case"bulb":w=c1.fx
if(w>0){v=B.L()
v.r=A.eL.j(0.55*w).gp(0)
v.y=A.CW
c0.O(H.vC,34,v)}o=B.bX(D.ez6,12,18)
c0.ap(B.bv(o,A.h7),b2.a_q(o,A.br,A.e1,!0))
for(p=0;p<3;++p){w=13+p*3.5
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.r=A.dK.gp(0)
v.c=1
c0.ag(new B.k(-9,w),new B.k(9,w),v)}w=B.L()
if(t)v=A.G8
else{v=B.ap(A.e1,A.ia,c1.fx)
m=c1.fx
v=v.j(0.25+0.7*m)}if(t)m=A.Gt
else{m=B.ap(A.cV,A.eL,c1.fx)
m.toString}w.san(new B.c_(A.mC,0.5,A.x,b3,0,B.a([v,m.j(0.18+0.5*c1.fx)],x.O),b3,b3).aB(0,B.c0(A.tI,17)))
c0.O(A.tI,17,w)
w=B.L()
w.b=A.ab
w.c=1.4
w.r=A.c.j(0.6).gp(0)
c0.O(A.tI,17,w)
b8=b8.r
w=x.v
m=new B.aG(b8,A.ai,b3,b3,B.a([],w))
m.E(new B.b0(-9,-12))
m.E(new B.cs(-12,-4,-9,0))
v=B.L()
v.b=A.ab
v.c=2
v.r=A.c.j(0.45).gp(0)
c0.ae(m,v)
v=B.L()
v.r=A.cG.gp(0)
v.c=1.4
c0.ag(D.eDx,D.eDz,v)
v=B.L()
v.r=A.cG.gp(0)
v.c=1.4
c0.ag(D.eB7,D.eB9,v)
w=B.a([],w)
a4=new B.aG(b8,A.ai,b3,b3,w)
a4.E(new B.b0(-4,-2))
for(l=0;l<6;l=a5){a5=l+1
b8=(l&1)===0?-6:1
b8=new B.aq(-4+a5*8/6,-2+b8)
w.push(b8)
v=a4.f
if(v!=null)b8.ai(v)
a4.aa()}$.T()
b8=B.L()
b8.b=A.ab
b8.c=1.8
if(t)w=A.b9
else{w=B.ap(A.cV,D.boy,c1.fx)
w.toString}b8.r=w.gp(0)
c0.ae(a4,b8)
break
case"led":w=c1.fx
if(w>0){v=B.L()
v.r=A.aA.j(0.6*w).gp(0)
v.y=D.bKU
c0.O(A.tI,30,v)}w=B.L()
w.r=A.e1.gp(0)
w.c=2.4
c0.ag(D.eDF,D.eDE,w)
w=B.L()
w.r=A.e1.gp(0)
w.c=2.4
c0.ag(D.eBf,D.eBe,w)
b8=b8.r
w=x.v
a6=new B.aG(b8,A.ai,b3,b3,B.a([],w))
a6.E(new B.b0(-12,8))
a6.E(new B.aq(-12,-6))
a6.E(new B.cs(0,-26,12,-6))
a6.E(new B.aq(12,8))
a6.E(new B.by())
v=B.L()
if(t)m=A.jf
else{m=B.ap(A.eE,D.bqf,c1.fx)
m.toString}if(t)k=A.ld
else{k=B.ap(A.kl,A.aA,c1.fx)
k.toString}v.san(new B.ab(A.aC,A.aG,A.x,B.a([m,k],x.O),b3,b3).aB(0,D.fpz))
c0.ae(a6,v)
v=B.L()
v.b=A.ab
v.c=1.2
v.r=A.kn.gp(0)
c0.ae(a6,v)
v=B.L()
v.r=A.eF.gp(0)
c0.aE(D.fpF,v)
w=new B.aG(b8,A.ai,b3,b3,B.a([],w))
w.E(new B.b0(-7,-4))
w.E(new B.cs(-6,-12,0,-15))
b8=B.L()
b8.b=A.ab
b8.c=2
b8.r=A.c.j(0.5).gp(0)
c0.ae(w,b8)
break
case"motor":a7=new B.a1(-28,-14,20,14)
c0.ap(B.bv(a7,A.ip),b2.b_D(a7,A.ao,A.bo))
b8=B.L()
b8.r=A.cq.gp(0)
c0.aE(D.fp6,b8)
b8=B.L()
b8.r=A.cI.gp(0)
c0.aE(D.fp8,b8)
b8=c0.c
J.bq(b8.save())
b8.translate(31,0)
for(l=0;l<3;++l){J.bq(b8.save())
b8.rotate((c1.y+l*2.094)*180/3.141592653589793,0,0)
w=B.bX(H.aNz,15,7)
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.r=A.cR.j(0.9).gp(0)
c0.c3(w,v)
b8.restore()}w=B.L()
w.r=A.aD.gp(0)
c0.O(A.J,3,w)
b8.restore()
b2.lM(c0,"M",D.eD7,A.aD,14)
break
case"buzzer":a8=B.bX(A.J,42,42)
b8=B.L()
b8.san(D.eMN.aB(0,a8))
c0.c3(a8,b8)
b8=B.L()
b8.r=A.w.gp(0)
c0.O(A.J,6,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.4
b8.r=A.aY.gp(0)
c0.O(A.J,6,b8)
b2.lM(c0,"+",D.eD0,A.af,12)
for(b8=b2.b,l=1;l<=3;++l){w=c1.fx
v=w>0?A.h.F(b8.d*14,5):0
v=B.c0(A.J,24+l*5+v)
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.b=A.ab
m.c=2
m.r=A.ca.j(w*(1-l*0.22)).gp(0)
c0.cT(v,-0.7,1.4,!1,m)}break
case"heater":o=B.bv(D.fq9,A.ip)
w=B.L()
w.san(D.c9G.aB(0,new B.a1(o.a,o.b,o.c,o.d)))
c0.ap(o,w)
w=B.a([],x.v)
a9=new B.aG(b8.r,A.ai,b3,b3,w)
a9.E(new B.b0(-24,0))
for(l=0;l<8;l=a5){b8=(l&1)===0?-10:10
a5=l+1
b8=new B.cs(-24+l*6+3,b8,-24+a5*6,0)
w.push(b8)
v=a9.f
if(v!=null)b8.ai(v)
a9.aa()}b8=c1.fx
if(b8>0.1){$.T()
w=B.L()
w.b=A.ab
w.c=10
w.r=D.bph.j(0.5*b8).gp(0)
w.y=A.kS
c0.ae(a9,w)}$.T()
b8=B.L()
b8.b=A.ab
b8.c=3.2
b8.d=A.bF
b8.r=B.ap(A.mP,Ae.yN,c1.fx).gp(0)
c0.ae(a9,b8)
break
case"capacitor":a7=new B.a1(-16,-22,16,18)
b8=B.bv(a7,A.ip)
w=B.L()
w.san(D.auE.aB(0,a7))
c0.ap(b8,w)
w=B.L()
w.r=A.bO.gp(0)
c0.aE(D.fpP,w)
for(p=0;p<4;++p)b2.lM(c0,"\u2212",new B.k(-14,-18+p*9),A.aD,11)
b0=new B.a1(-16,-24,16,-17)
c0.ap(B.bv(b0,A.h7),b2.c7o(b0,!1))
b8=38*c1.fx
w=18-b8
$.T()
v=B.L()
v.r=A.be.j(0.5).gp(0)
c0.aE(new B.a1(-3,w,11,w+b8),v)
b2.lM(c0,"1F",H.vC,A.c,11)
break
case"radio":a1=B.bv(D.aaC,A.fQ)
b8=B.L()
b8.san(D.cc6.aB(0,new B.a1(a1.a,a1.b,a1.c,a1.d)))
c0.ap(a1,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.4
b8.r=A.nk.j(0.6).gp(0)
c0.ap(a1,b8)
b8=B.bv(D.fqa,A.ka)
w=B.L()
w.r=A.e0.gp(0)
c0.ap(b8,w)
for(p=0;p<6;++p){b8=-10+p*4.4
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.mP.gp(0)
w.c=1.4
c0.ag(new B.k(-27,b8),new B.k(-3,b8),w)}b8=B.L()
b8.r=(c1.fx>0?A.h0:A.pn).gp(0)
c0.aE(D.fpd,b8)
if(c1.fx>0){b8=8+A.h.F(b2.b.d*7,18)
w=B.L()
w.r=A.bB.gp(0)
w.c=1.6
c0.ag(new B.k(b8,-13),new B.k(b8,-3),w)}b8=B.L()
b8.san(D.aT8.aB(0,B.c0(D.a9z,6)))
c0.O(D.a9z,6,b8)
b8=B.L()
b8.r=A.nk.gp(0)
c0.O(D.eAm,4,b8)
b8=B.L()
b8.r=A.e1.gp(0)
b8.c=1.8
c0.ag(D.eAh,D.aNT,b8)
if(c1.fx>0)for(b8=b2.b,l=1;l<=2;++l){w=B.c0(D.aNT,4+l*5+A.h.F(b8.d*8,5))
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.b=A.ab
v.c=1.4
v.r=A.oo.j(0.7).gp(0)
c0.cT(w,-2.4,1.6,!1,v)}break
case"tv":w=B.bv(D.fqk,A.ip)
v=B.L()
v.r=N.mT.gp(0)
c0.ap(w,v)
b1=B.bv(D.fqh,A.h7)
if(c1.fx>0&&!c1.x){b8=c0.c
J.bq(b8.save())
b8.clipRRect(B.mR(b1),$.mx(),!0)
b8.translate(-33,-21)
K.fYQ(c0,D.fx2,c1.at,b2.b.d,c1.ax,-1,b3,b3)
b8.restore()
b8=B.L()
b8.r=A.be.gp(0)
c0.O(D.eAy,1.6,b8)}else{w=B.L()
w.r=D.wy.gp(0)
c0.ap(b1,w)
b8=new B.aG(b8.r,A.ai,b3,b3,B.a([],x.v))
b8.E(new B.b0(-33,-21))
b8.E(new B.aq(-10,-21))
b8.E(new B.aq(-33,0))
b8.E(new B.by())
w=B.L()
w.r=A.c.j(0.05).gp(0)
c0.ae(b8,w)}b8=B.L()
b8.r=A.bx.gp(0)
c0.aE(D.fpE,b8)
break}C.ivv(c0,c1,b2.b.d,b2.gcbP())
if(t)b2.lM(c0,"\u2716",D.eDH,A.aA,14)
if(s)c0.c.restore()},
aRJ(d,e,f,g){var w,v,u,t,s,r,q,p,o=new C.bKZ(),n=e.d,m=e.b,l=n-m,k=e.a,j=m+l*0.06,i=k+l*0.16,h=new B.a1(k,j,i,j+l*0.88)
j=l*0.08
k=B.bv(h,new B.aL(j,j))
$.T()
w=B.L()
w.san(o.$2(h,D.dfw))
d.ap(k,w)
i-=0.5
w=l*0.2
k=e.c-w
v=new B.a1(i,m,k,n)
u=k-i
t=i+u*0.66
s=B.L()
s.san(o.$2(v,D.dEA))
d.aE(new B.a1(i,m,t,n),s)
s=B.L()
s.san(o.$2(v,D.ddF))
d.aE(new B.a1(t,m,k,n),s)
k-=0.5
s=m+j
n=l*0.12
r=k+n
q=new B.a1(k,s,r,s+l*0.84)
s=B.L()
s.san(o.$2(q,D.aE0))
d.aE(q,s)
r-=0.5
s=m+l*0.3
p=new B.a1(r,s,r+l*0.1,s+l*0.4)
s=l*0.05
s=B.bv(p,new B.aL(s,s))
r=B.L()
r.san(o.$2(p,D.aE0))
d.ap(s,r)
r=i+2
s=m+l*0.18
o=B.L()
o.r=A.c.j(0.18).gp(0)
d.aE(new B.a1(r,s,r+(u-4),s+j),o)
if(f){o=l*0.42
this.lM(d,"+",new B.k(t+u*0.08,m+n),A.di,o)
if(g!=null)this.lM(d,g,new B.k(i+u*0.12,m+w),A.bO,o)}},
bJz(d,e,f){return this.aRJ(d,e,!0,f)},
bJy(d,e,f){return this.aRJ(d,e,f,null)},
bGv(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=a6.e,a4=B.v(a3===A.h.b8(a3)?A.h.R(a3):a3)+"V"
if(a3<=2){a2.bJz(a5,D.fq8,a4)
a2.lM(a5,"\u2212",D.eDh,A.af,12)
a2.lM(a5,"+",D.eAc,A.aW,12)
$.T()
w=B.L()
w.r=A.bC.gp(0)
a5.aE(D.fpX,w)
w=a6.as
v=B.L()
v.r=B.ap(A.aA,A.be,w).gp(0)
a5.aE(new B.a1(-22,15,-22+44*w,19),v)
if(a6.as<=0.02)a2.lM(a5,"FLAT",D.eCO,A.c7,9)}else if(a3<=4.5){u=a3>3?3:2
t=u*13+6
w=-t/2
v=w+t
s=new B.a1(-31,w,31,v)
r=B.bv(s,A.ka)
$.T()
q=B.L()
q.san(D.cbz.aB(0,s))
a5.ap(r,q)
for(r=w+3,p=0;p<u;++p){q=r+p*13
a2.bJy(a5,new B.a1(-27,q,25,q+11.5),!1)}for(q=r+(t-6),o=0;o<2;++o){n=D.ddz[o]
$.T()
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=A.e1.gp(0)
a5.aE(new B.a1(n,r,n+1.6,q),m)}a2.lM(a5,a4,new B.k(-9,v+1),A.aW,10)
a2.lM(a5,"+",new B.k(25,w-13),A.aW,11)}else if(a3<=9){l=new B.a1(-18,-16,18,18)
w=B.bv(l,A.h7)
v=$.T()
r=B.L()
r.san(D.cbO.aB(0,l))
a5.ap(w,r)
k=new B.a1(-18,-4,18,18)
r=B.rd(k,A.h7,A.h7,A.bJ,A.bJ)
w=B.L()
w.san(D.auE.aB(0,k))
a5.ap(r,w)
j=new B.a1(-18,-16,18,-11)
w=B.rd(j,A.bJ,A.bJ,A.h7,A.h7)
r=B.L()
r.san(D.ccd.aB(0,j))
a5.ap(w,r)
i=B.L()
i.san(D.eN2.aB(0,D.fpI))
a5.O(D.aOe,4,i)
r=B.a([],x.v)
h=new B.aG(v.r,A.ai,null,null,r)
for(g=0;g<6;++g){f=g*3.141592653589793/3
w=7+Math.cos(f)*5
v=-19+Math.sin(f)*5
if(g===0){w=new B.b0(w,v)
r.push(w)
v=h.f
if(v!=null)w.ai(v)
h.aa()}else{w=new B.aq(w,v)
r.push(w)
v=h.f
if(v!=null)w.ai(v)
h.aa()}}h.E(new B.by())
a5.ae(h,i)
$.T()
w=B.L()
w.r=A.cw.gp(0)
a5.O(D.eBm,2,w)
a2.lM(a5,"9V",D.eDK,A.c,13)
a2.lM(a5,"+",D.eCK,A.aW,11)}else{e=new B.a1(-34,-12,34,18)
w=B.bv(e,A.h7)
$.T()
v=B.L()
v.san(D.c9B.aB(0,e))
a5.ap(w,v)
d=new B.a1(-36,-18,36,-10)
v=B.bv(d,D.eNa)
w=B.L()
w.san(D.auQ.aB(0,d))
a5.ap(v,w)
for(g=0;g<6;++g){w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.aD.gp(0)
a5.O(new B.k(-14+g*5.6,-14),1.6,w)}w=B.L()
w.r=A.bv.j(0.92).gp(0)
a5.aE(D.fqi,w)
for(o=0;o<2;++o){w=D.cEj[o]
n=w.a
a0=w.b
a1=B.bX(new B.k(n,-21),7,8)
w=B.bv(a1,A.Kw)
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.san(D.ca5.aB(0,a1))
a5.ap(w,v)
v=B.bv(B.bX(new B.k(n,-24),3.5,9),A.Kw)
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=a0.gp(a0)
a5.ap(v,w)}a2.lM(a5,"\u2212",D.eDi,A.af,11)
a2.lM(a5,"+",D.eA7,A.aA,11)
a2.lM(a5,"12V",H.aO7,A.aD,11)}},
aF(d){return!0}}
C.nc.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.a
A.d.a6(k)
A.d.a6(d.b)
w=B.S(x.N,x.Y)
for(v=this.c,u=v.length,t=0;t<v.length;v.length===u||(0,B.H)(v),++t){s=v[t].a
r=s[1]
q=s[2]
p=s[3]
o="p"+d.c++
n=new C.u4(o,r,q,p)
n.asL(o,r,q,p)
k.push(n)
J.ig(s[4],new C.cuy(n))
w.n(0,s[0],n)}for(k=this.d,v=k.length,t=0;t<k.length;k.length===v||(0,B.H)(k),++t){u=k[t].a
m=w.h(0,u[0])
l=w.h(0,u[2])
if(m!=null&&l!=null)d.amB(m,u[1],l,u[3])}}}
C.akw.prototype={
S(){var w=x.N
return new C.akx(B.cb(2000,1,1,0,0,0,0,0),A.J,A.aw,B.S(w,x.gl),B.aS(w),$,A.bA,0,B.a([],x.X),null,null)}}
C.akx.prototype={
afS(d){var w=this,v=w.ch
if(v!=null)v.a5(0)
w.l(new C.bKC(w,d))
w.ch=B.cG(A.md,new C.bKD(w))},
t(){var w=this.ch
if(w!=null)w.a5(0)
w=this.db
if(w!=null)w.a5(0)
this.bwp()},
a1C(d,e){return this.ckk(d,e)},
b3T(d){return this.a1C(d,!1)},
ckk(d,e){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$a1C=B.e(function(f,g){if(f===1)return B.f(g,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
r=d.at
q=e?A.nB:A.yW
p=d.b
w=3
return B.b(K.hkq(s,r,p,d.ax<3.2,q,$.qS().h(0,p).b),$async$a1C)
case 3:o=g
t.cy=!1
if(o!=null)d.at=o
case 1:return B.h(u,v)}})
return B.i($async$a1C,v)},
cx2(d){var w=this,v=new B.Y(Date.now(),0,!1),u=w.CW.bX(0,d.a,new C.bKE()),t=J.cL(u)
t.K(u,v)
t.bq(u,new C.bKF(v))
if(t.gI(u)>=4){t.a6(u)
t=w.db
if(t!=null)t.a5(0)
w.a3_(d)
return}if(t.gI(u)===3){t=w.db
if(t!=null)t.a5(0)
w.db=B.cG(A.jg,new C.bKG(w,u,d))}},
a1i(d){return this.ciH(d)},
ciH(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$a1i=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
w=3
return B.b(C.iwJ(s,d.b,A.h.R(A.h.F(t.a.c.d*0.12,1)*100)),$async$a1i)
case 3:t.cy=!1
case 1:return B.h(u,v)}})
return B.i($async$a1i,v)},
a3_(d){return this.cuy(d)},
cuy(d){var w=0,v=B.j(x.H),u=this,t
var $async$a3_=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(A.L,null,new C.bKA(u,d),t,!0,!0,!0,null,!1,!1,x.H),$async$a3_)
case 2:return B.h(null,v)}})
return B.i($async$a3_,v)},
a1(){this.a3()
this.biH()
this.mw()},
biH(){this.a.c.e=new C.bKW(this)},
mO(d){var w,v,u,t,s,r,q=this,p="tri",o="noise"
q.a.c.wc(0,d)
for(w=q.a.c.a,v=w.length,u=q.cx,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
r=D.mp.h(0,s.b)
if((r==null?null:r.b)!==D.AR)continue
if(s.fx>0&&!s.x){q.a.toString
if(!u.q(0,s.a)&&!q.cy){u.K(0,s.a)
q.a1C(s,!0)}}else u.U(0,s.a)}if((q.ax+=d)>0.16){q.ax=0
for(w=q.a.c.a,v=w.length,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
if(s.x)continue
switch(s.b){case"buzzer":u=s.fx
if(u>0.2)G.dH(520,"",110,0,0.16*u,"square")
break
case"motor":u=s.fx
if(u>0.08)G.dH(60+u*55,"",130,0,0.12,p)
break
case"heater":if(s.fx>0.2)u=A.d6.ah()<0.5
else u=!1
if(u)G.dH(2400,"",25,0,0.12*s.fx,o)
break
case"radio":if(s.fx>0){G.dH(900+A.d6.aL(800),"",90,0,0.1,o)
if(A.d6.ah()<0.35)G.dH(300+A.d6.aL(6)*70,"",150,0,0.12,p)}break
case"tv":if(s.fx>0)u=A.d6.ah()<0.4
else u=!1
if(u)G.dH(3000,"",40,0,0.07,o)
break
case"speaker":if(s.fx>0)G.dH(330+A.n.F(110*A.h.bb(q.a.c.d*3),4),"",140,0,0.14,p)
break
case"siren":if(s.fx>0)G.dH((A.h.bb(q.a.c.d*2)&1)===0?700:950,"",150,0,0.12,"square")
break
case"fan":u=s.fx
if(u>0.1)G.dH(90+u*40,"",140,0,0.04,o)
break
case"toycar":u=s.fx
if(u>0.1)G.dH(70+u*60,"",130,0,0.1,p)
break
case"kettle":if(s.fx>0)u=A.d6.ah()<0.5
else u=!1
if(u)G.dH(1200,"",30,0,0.07,o)
break
case"turbine":u=s.f
if(u>0.1)G.dH(80,"",150,0,0.05*u,o)
break
case"crank":u=s.f
if(u>0.15)G.dH(110+u*140,"",70,0,0.08,"saw")
break}}}w=q.a.w
if(w!=null)w.$0()
q.l(new C.bKX())},
baK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
for(w=this.a.c.a,v=w.length,u=d.a,t=d.b,s=null,r=24,q=0;q<w.length;w.length===v||(0,B.H)(w),++q){p=w[q]
for(o=p.b,n=0;n<2;++n){m=this.at
l=p.c
k=n===0?-1:1
j=D.mp.am(0,o)?(p.ch-1)*38:0
j=l*m.a+k*(42+j)-u
m=p.d*m.b-t
i=Math.sqrt(j*j+m*m)
if(i<r){s=new B.y(p,n)
r=i}}}return s},
b4y(d){var w,v,u,t,s,r,q,p,o
for(w=this.a.c.a,v=B.U(w).k("de<1>"),w=new B.de(w,v),w=new B.bN(w,w.gI(0),v.k("bN<ak.E>")),u=d.a,v=v.k("ak.E"),t=d.b;w.A();){s=w.d
if(s==null)s=v.a(s)
r=s.c
q=this.at
p=s.d
o=D.mp.am(0,s.b)?s.ch:1
if(Math.abs(u-r*q.a)<36*o&&Math.abs(t-p*q.b)<26*o)return s}return null},
cK1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
for(w=this.a.c.b,v=w.length,u=a2.a,t=a2.b,s=null,r=16,q=0;q<w.length;w.length===v||(0,B.H)(w),++q){p=w[q]
o=p.a
n=this.at
m=o.c
l=p.b===0?-1:1
k=D.mp.am(0,o.b)?(o.ch-1)*38:0
k=m*n.a+l*(42+k)
n=o.d*n.b
o=p.c
l=this.at
m=o.c
j=p.d===0?-1:1
i=D.mp.am(0,o.b)?(o.ch-1)*38:0
i=m*l.a+j*(42+i)
l=o.d*l.b
h=C.hJF(new B.k(k,n),new B.k(i,l),p)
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
afQ(){this.a.toString
this.l(new C.bK1())},
bt4(d){var w,v,u,t,s,r,q,p=this,o=null,n=0
for(;;){if(!(n<6&&o==null))break
for(w=0.13+n*0.15,v=0;v<3;++v){u=D.dhc[v]
if(!A.d.aS(p.a.c.a,new C.bKY(u,w))){o=new B.k(u,w)
break}}++n}t=p.a.c
s=o==null
r=s?Q.AG:o
s=s?Q.AG:o
q=t.alK(0,d,r.a,s.b)
s=p.a.d
if(s!=null)s.n(0,q.a,0)
p.d=q
p.x=null
G.dH(1200,"",50,0,0.3,"tri")
p.afQ()},
C(d){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
w=B.a([],x.s)
for(v=0;v<76;++v)w.push(D.Tv[v].a)
u=w.length
t=u>8
s=t?A.d.dm(w,0,A.n.aq(u+1,2)):w
r=t?A.d.fB(w,A.n.aq(w.length+1,2)):A.M
q=n.a.d
if(q!=null){w=B.a0(q).k("cx<1>")
w=B.A(new B.cx(q,w),w.k("K.E"))
u=w.length
v=0
for(;v<w.length;w.length===u||(0,B.H)(w),++v){p=w[v]
o=q.h(0,p)
q.n(0,p,Math.min(1,(o==null?1:o)+0.03))}}w=B.a([],x.p)
n.a.toString
w.push(n.b4n(s,!0))
n.a.toString
if(t)w.push(n.b4n(r,!0))
w.push(B.E(B.ch(new C.bKV(n,q)),1))
return B.x(w,A.m,null,A.e,A.j,0,A.p)},
b4n(d,e){var w,v,u,t,s,r,q,p=null,o=A.c.j(0.08),n=x.p,m=B.a([],n)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.H)(d),++v){u=d[v]
t=$.qS()
s=t.h(0,u).d.j(0.14)
r=new B.aL(14,14)
q=new B.az(t.h(0,u).d.j(0.5),1,A.r,-1)
m.push(B.ay(p,B.r(p,B.x(B.a([B.c(t.h(0,u).c,p,p,p,p,p,p,A.xO,p,p,p),B.c(t.h(0,u).b,p,1,A.a2,p,p,p,A.p4,p,p,p)],n),A.m,p,A.bd,A.j,0,A.p),A.f,p,p,new B.q(s,p,new B.bE(q,q,q,q),new B.bb(r,r,r,r),p,p,A.o),p,p,p,L.nC,p,p,p,62),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bK2(this,u),p,p,p,p,p,p,!1,A.a3))}return B.r(p,B.cj(m,p,p,A.hw,p,p,A.aK,!1),A.f,p,p,new B.q(L.Cb,p,new B.bE(A.a1,A.a1,new B.az(o,1,A.r,-1),A.a1),p,p,p,A.o),p,58,p,p,p,p,p,p)},
cmz(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=a2.b,a1=$.qS().h(0,a0)
a1.toString
w=a2.dy
v=a2.fr
u=new C.bKo(e,a1)
t=new C.bKn()
s=B.p(20)
r=a1.d
q=B.M(r.j(0.55),A.r,1.3)
p=B.a([new B.ad(0,A.I,r.j(0.18),A.cH,16)],x.V)
o=r.j(0.18)
n=B.p(10)
n=B.r(A.A,B.c(a1.c,d,d,d,d,d,d,A.xO,d,d,d),A.f,d,d,new B.q(o,d,d,n,d,d,A.o),d,34,d,d,d,d,d,34)
o=B.E(B.c(a1.b,d,1,A.a2,d,d,d,B.n(d,d,r,d,d,d,d,d,d,d,d,15,d,d,A.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
m=B.p(999)
l=B.M(A.aY,A.r,1)
k=x.p
m=B.a([B.B(B.a([n,A.aa,o,B.ay(d,B.r(d,B.c(e.f?"Less":"About",d,d,d,d,d,d,A.Wy,d,d,d),A.f,d,d,new B.q(d,d,l,m,d,d,A.o),d,d,d,d,A.qU,d,d,d),A.y,!1,D.hIJ,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.bK9(e),d,d,d,d,d,d,!1,A.a3),B.aK(d,d,d,d,D.c4n,d,d,d,new C.bKa(e,a2),d,d,d,d,"Remove part",A.cu),B.aK(d,d,d,d,Aq.QX,d,d,d,new C.bKb(e),d,d,d,d,d,A.cu)],k),A.m,d,A.e,A.j,0,d,d)],k)
if(e.f)A.d.u(m,B.a([B.c(a1.e,d,d,d,d,d,d,A.L9,d,d,d),A.cT,B.c("How it is made: "+a1.f,d,d,d,d,d,d,Z.aXU,d,d,d)],k))
m.push(A.ak)
if(a2.x)m.push(D.fZ5)
else m.push(new B.C(A.eM,B.B(B.a([t.$2(A.h.a7(Math.abs(a2.dy),2),"VOLTS"),A.b8,t.$2(A.h.a7(Math.abs(a2.fr)*1000,0),"MILLIAMPS"),A.b8,t.$2(A.h.a7(Math.abs(w*v),2),"WATTS")],k),A.m,d,A.e,A.j,0,d,d),d))
j=e.a.c.bgy(a2)
if(j!=null){a1=(a2.x?A.aA:A.av).j(0.14)
w=B.p(10)
v=B.M((a2.x?A.aA:A.av).j(0.5),A.r,1)
m.push(new B.C(A.hg,B.r(d,B.c((a2.x?"Why it burnt out":"Why it is not working")+": "+j,d,d,d,d,d,d,D.fV7,d,d,d),A.f,d,d,new B.q(a1,d,v,w,d,d,A.o),d,d,d,d,A.ct,d,d,d),d))}if(C.hhT(a0)){a1=B.a([],k)
for(i=0;i<10;i=h){h=i+1
a1.push(new B.C(A.eM,new E.e_("CH "+h,a2.at===i,new C.bKf(e,a2,i),d,r,d),d))}a1=B.cf(B.B(a1,A.m,d,A.e,A.j,0,d,d),A.t,d,A.y,d,d,d,d,d,A.aK)
if(e.a.c.rO(a2)){w=F.Tk[A.n.F(a2.at,10)]
v=e.f?" Tap the TV 3 times quickly to open the big screen.":""
v="Showing: "+w.a+"."+v
w=v}else w="The TV is off. Give it power with the + dot towards the battery +."
a1=B.a([A.ak,a1,A.at,B.c(w,d,e.f?4:1,A.a2,d,d,d,P.hq,d,d,d)],k)
if(e.a.c.rO(a2))a1.push(new E.fJ(A.x1,"Open big screen",new C.bKg(e,a2),r,d))
A.d.u(m,a1)}if(D.mp.am(0,a0)&&!C.hhT(a0)){a1=B.a([A.ak],k)
if(e.f||!e.a.c.rO(a2))a1.push(B.c(e.a.c.rO(a2)?"Playing NGMY ads. Tap it 3 times quickly, or press the button, to open it and use its apps. Tap it 4 times to make it bigger.":"It is off. Too few volts and it stays dark, too many and it burns out. Bring big battery volts down with a step-down converter.",d,d,d,d,d,d,P.hq,d,d,d))
if(e.a.c.rO(a2))a1.push(new E.fJ(A.Qz,"Open the "+$.qS().h(0,a0).b,new C.bKh(e,a2),r,d))
A.d.u(m,a1)}if(D.mp.am(0,a0))A.d.u(m,B.a([A.ak,new E.fJ(Ax.I9,"Make it bigger (or tap it 4 times)",new C.bKi(e,a2),r,d)],k))
e.a.toString
a1=a0==="buck"
if(a1||a0==="regulator"){w=A.h.a7(a2.db,1)
if(e.a.c.rO(a2))v=a2.dx
else{e.a.toString
v=a0==="regulator"?5:a2.e}v=B.a([A.ak,B.c("Volts in: "+w+" V   \u2192   Volts out: "+A.h.a7(v,1)+" V",d,d,d,d,d,d,D.fPh,d,d,d)],k)
if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dBj[g]
w=f===A.h.b8(f)?A.h.R(f):f
a1.push(new E.e_(B.v(w)+" V out",a2.e===f,new C.bKj(e,a2,f),d,r,d))}v.push(new B.C(A.kQ,B.bY(A.bE,a1,A.bp,d,0,6),d))}if(a0==="regulator")v.push(D.hcx)
A.d.u(m,v)}if(e.a.c.N2(a2)&&!a2.x){a1=A.h.a7(a2.cx,2)
w=A.h.a7(e.a.c.AY(a2),2)
v=e.a.c
o=v.app(a2)?"   \u26a0 OVERLOADED":""
a1=B.c("Supplying "+a1+" A of the "+w+" A it can give"+o,d,d,d,d,d,d,B.n(d,d,v.app(a2)?A.c7:A.em,d,d,d,d,d,d,d,d,12.5,d,d,A.F,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)
w=B.p(4)
o=A.h.D(a2.cx/e.a.c.AY(a2),0,1)
v=e.a.c.app(a2)?A.aA:A.be
m.push(new B.C(A.hg,B.x(B.a([a1,A.cT,B.bB(w,B.kk(A.bC,d,d,5,d,o,new B.lm(v,x.c)),A.ap)],k),A.B,d,A.e,A.j,0,A.p),d))}a1=a0==="battery"
if(a1&&a2.e===1.5){w=a2.as
v=A.h.R(w*100)
if(w<=0.02)w="  (flat: charge it first with a solar panel, + to +, \u2212 to \u2212)"
else w=w>=0.99?"  (full)":"  (charging fills it up)"
m.push(new B.C(A.hg,B.c("Charge: "+v+"%"+w,d,d,d,d,d,d,D.fIS,d,d,d),d))}if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dp4[g]
w=f===1.5?"1.5 V (rechargeable)":B.v(f)+" V"
a1.push(new E.e_(w,a2.e===f,new C.bKk(e,a2,f),d,r,d))}m.push(B.bY(A.bE,a1,A.bp,d,0,6))}if(a0==="resistor"){a1=B.a([],k)
for(g=0;g<5;++g){f=D.de_[g]
w=f>=1000?"1 k\u03a9":""+A.n.R(f)+" \u03a9"
a1.push(new E.e_(w,a2.r===f,new C.bKl(e,a2,f),d,r,d))}m.push(B.bY(A.bE,a1,A.bp,d,0,6))}if(a0==="solar")m.push(u.$3("Sunlight",a2.f,new C.bKm(a2)))
if(a0==="turbine")m.push(u.$3("Wind",a2.f,new C.bKc(a2)))
if(a0==="pot")m.push(u.$3("Knob",a2.f,new C.bKd(a2)))
if(a0==="ldr")m.push(u.$3("Light",a2.f,new C.bKe(a2)))
if(a0==="crank")m.push(D.h80)
if(a0==="switch")m.push(B.c(a2.w?"Closed: the loop is joined up.":"Open: the loop is broken.",d,d,d,d,d,d,P.hq,d,d,d))
return B.r(d,new B.cV(D.b96,B.cf(B.x(m,A.B,d,A.e,A.O,0,A.p),A.t,d,A.y,d,d,d,d,d,A.ah),d),A.f,d,d,new B.q(F.Ze,d,q,s,p,d,A.o),d,d,D.hHJ,d,D.bF9,d,d,d)}}
C.bdG.prototype={}
C.WF.prototype={
S(){return new C.aFC(C.hnW(),new B.cA(null,x.gJ),B.aS(x.S))}}
C.aFC.prototype={
a1(){this.a3()
$.aU.bu$.push(this)
this.afR()},
afR(){var w=0,v=B.j(x.H),u,t=this,s,r
var $async$afR=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(C.fLi(),$async$afR)
case 3:r=e
if(t.c==null){w=1
break}if(r!=null&&t.d.a.length===0){s=C.ivS(t.d,r)
if(s!=null){t.l(new C.e_T(t,s))
t.Q=r}}t.as=!0
case 1:return B.h(u,v)}})
return B.i($async$afR,v)},
G7(){var w,v=this
if(!v.as)return
w=C.ilD(v.d,v.f,v.r)
if(w===v.Q)return
v.Q=w
C.bH8(w)},
jH(d){if(d!==A.h_)this.G7()},
t(){$.aU.ir(this)
this.G7()
this.a4()},
cbR(){var w,v,u,t,s,r,q=this,p=null
if(++q.w%15===0){w=q.d
v=w.a
u=B.U(v).k("X<1>")
t=new B.X(v,new C.e01(q),u).gI(0)
s=new B.X(v,new C.e02(),u).gI(0)
r=new B.X(v,w.gcZu(),u).gI(0)
if(t!==q.x||s!==q.y||r!==q.z)q.l(new C.e03(q,t,s,r))}if(A.n.F(q.w,45)===0)q.G7()
if(A.n.F(q.w,10)===0){w=q.f
$.ajC()
w=w>=11}else w=!0
if(w)return
w=q.r
if(!w.q(0,q.f)&&$.ajC()[q.f].c.$1(q.d)){w.K(0,q.f)
C.JP("bell",B.a([0,4,7,12],x.t),700,0.45)
q.l(new C.e04())
q.G7()
w=q.c
w.toString
w=B.Kj(w)
if(w!=null)w.T(B.b6(p,p,p,p,p,A.t,p,B.c("\u2705 Challenge done: "+$.ajC()[q.f].a+". Tap the flag for the next one.",p,p,p,p,p,p,p,p,p,p),p,A.m9,p,p,p,p,p,p,p,p,p,p))}},
aiF(){var w=0,v=B.j(x.H),u=this,t
var $async$aiF=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cp(null,null,!0,null,new C.e_S(u),t,null,!0,!0,x.H),$async$aiF)
case 2:return B.h(null,v)}})
return B.i($async$aiF,v)},
b1I(d,e,f,g,h){var w=null,v=f.j(0.12),u=B.p(12),t=B.M(f.j(0.45),A.r,1)
u=B.a([B.ao(w,B.r(w,B.W(d,f,w,w,w,18),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,34,w,w,w,w,w,34),w,w,4,w,2,w)],x.p)
if(h!=null)u.push(B.ao(w,h,w,w,w,-1,-3,w))
return B.ay(w,B.fP(new B.a6(40,38,new B.an(A.a0,w,A.ac,A.f,u,w),w),w,e,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a3)},
b1H(d,e,f,g){return this.b1I(d,e,f,g,null)},
ato(d,e,f,g){var w=null,v=f.j(0.1),u=B.p(10),t=B.M(f.j(0.4),A.r,1)
return B.E(B.ay(w,B.r(w,B.B(B.a([B.W(d,f,w,w,w,15),A.eh,new B.d2(1,A.cf,B.c(e,w,1,A.a2,w,w,w,B.n(w,w,f,w,w,w,w,w,w,w,w,12,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),A.m,w,A.bd,A.j,0,w,w),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,28,w,w,w,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a3),1)},
ah_(){var w=0,v=B.j(x.H),u=this,t
var $async$ah_=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.a8(t,!1).cf(B.ek(new C.e_O(u),!1,null,x.H)),$async$ah_)
case 2:t=u.e.gbm()
if(t!=null)t.biH()
if(u.c!=null)u.l(new C.e_P())
u.G7()
return B.h(null,v)}})
return B.i($async$ah_,v)},
bJG(){var w,v,u,t,s=null,r=this.f
$.ajC()
if(r>=11)return s
w=this.r
v=w.q(0,r)
r=v?A.bn:A.aA
u=B.p(9)
t=B.M(L.Cb,A.r,1.5)
return B.r(s,B.at(B.c(v?"\u2713":""+(11-w.a),s,s,s,s,s,s,A.B8,s,s,s),s,s,s),A.f,s,D.b8Y,new B.q(r,s,t,u,s,s,A.o),s,s,s,s,A.fr,s,s,s)},
ajK(){var w=0,v=B.j(x.H),u=this,t
var $async$ajK=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(F.mS,null,new C.e00(u),t,!0,!0,!0,A.jH,!1,!1,x.H),$async$ajK)
case 2:return B.h(null,v)}})
return B.i($async$ajK,v)},
cbS(d,e){var w,v,u,t,s=this,r=null,q=A.c.j(0.08),p=B.ay(r,B.r(r,D.c19,A.f,r,r,new B.q(A.c.j(0.07),r,r,r,r,r,A.a7),r,34,r,r,r,r,r,34),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e06(d),r,r,r,r,r,r,!1,A.a3),o=B.p(11)
o=B.r(r,D.beM,A.f,r,r,new B.q(A.bt,r,B.M(A.aI.j(0.45),A.r,1),o,r,r,A.o),r,34,r,r,r,r,r,34)
w=s.d.a.length
if(w===0)w="Pick a part to start"
else{v=s.x
u=s.y
u=u>0?" \xb7 "+u+" burnt":""
t=s.z>0?" \xb7 \u26a0 overloaded":""
t=""+w+" parts \xb7 "+v+" working"+u+t
w=t}v=x.p
return B.r(r,B.x(B.a([B.B(B.a([p,A.aa,o,A.aa,B.E(B.x(B.a([D.haA,B.c(w,r,1,A.a2,r,r,r,B.n(r,r,s.y>0||s.z>0?A.f3:A.hf,r,r,r,r,r,r,r,r,11.5,r,r,A.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v),A.B,r,A.e,A.j,0,A.p),1),new C.azE(s.gcis(),r),A.tT,s.b1H(A.r1,"Construction Lab: real 3D wiring, plumbing and a house",A.cR,new C.e07(s,d)),s.b1I(A.mj,"Challenges",A.aW,s.gczF(),s.bJG()),s.b1H(A.Df,"How to play",A.aI,new C.e08(d,e))],v),A.m,r,A.e,A.j,0,r,r),A.ak,B.B(B.a([s.ato(A.nL,"Circuits",A.bj,s.gcsv()),A.b8,s.ato(A.oE,"Repair",A.aW,new C.e09(s)),A.b8,s.ato(I.x_,"Clear",A.c7,new C.e0a(s))],v),A.m,r,A.e,A.j,0,r,r)],v),A.m,r,A.e,A.O,0,A.p),A.f,r,r,new B.q(L.Cb,r,new B.bE(A.a1,A.a1,new B.az(q,1,A.r,-1),A.a1),r,r,r,A.o),r,r,r,r,D.bKe,r,r,r)},
C(d){var w=this,v=null
$.au0="tech"
return B.cc(v,A.c4,B.bo(!0,B.x(B.a([w.cbS(d,"Build real circuits.\n\n1. Tap a part in the tool rows at the top to put it on the board. Drag it around.\n2. Drag from a round dot on one part to a round dot on another to join them with a wire. A circuit only works when it makes a complete loop from the battery, through the parts, and back.\n3. Tap a part to read what it does and how it is made, and to change it (battery volts, sunlight, resistor size). Tap a switch to flip it, and a crank to spin it.\n\nThe maths is real: bulbs get brighter with more volts and burn out with too many, LEDs need a resistor, and moving dots on the wires show current flowing.\n\nEvery battery and solar panel can only give so many amps. Connect too many gadgets and a warning sign appears on it: the volts sag and gadgets switch off. Take some gadgets off, or use a bigger battery.\n\nYour board is saved by itself, so it is still there when you come back.\n\nThe AI button at the top is the AI Inventor: say what you want to make and watch it being built on your board. The flag button shows your challenges, with a number on it for how many are left.\n\nLots of tools: two rows above the board (swipe sideways to see them all). A phone burns out above 7 volts, so use a step-down converter (it brings big battery volts down) to run a phone and a TV from one battery. A diode lets electricity go one way only. Appliances, toys and machines each need the right volts. A TV needs 6+ volts and shows 10 NGMY channels, a remote and apps: tap it 3 times quickly for the big screen. A phone plays NGMY ads and has apps too. A 1.5 V battery starts flat and must be charged with a solar panel first. If something does not work, tap it: it tells you why (backwards, burnt, flat battery, overloaded, loop not finished...).\n\nOpen Ready-made circuits to see how a flashlight, radio, TV or solar lamp is wired."),B.E(C.hmL(w.d,w.e,w.gcbQ(),v),1)],x.p),A.m,v,A.e,A.j,0,A.p),!0,!1,A.ae,!0,!0),v,!1,!1,v,v)}}
C.azE.prototype={
S(){return new C.bbL(null,null)}}
C.bbL.prototype={
gazA(){var w,v=this,u=v.d
if(u===$){w=B.bs(null,A.Z,null,1,null,v)
w.dB(0)
v.d!==$&&B.bD()
v.d=w
u=w}return u},
t(){this.gazA().t()
this.bxO()},
C(d){var w=null,v=this.a.c
return B.ay(w,B.fP(new B.a6(42,42,B.c9(this.gazA(),new C.cLZ(this),w),w),w,"AI Inventor: say what you want to make",w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a3)}}
C.bbK.prototype={
a2(d,e){var w,v,u,t=null,s=e.ek(A.J),r=e.a*0.41,q=this.b*3.141592653589793,p=q*2,o=(Math.sin(p)+1)/2
$.T()
w=B.L()
w.r=A.b2.j(0.25+0.15*o).gp(0)
w.y=M.pA
d.O(s,r+2+o*2,w)
w=B.L()
w.san(D.eMI.aB(0,B.c0(s,r)))
d.O(s,r,w)
v=B.L()
v.b=A.ab
v.c=2.2
v.san(new B.he(A.A,0,6.283185307179586,A.x,D.d3E,t,new B.n0(p)).aB(0,B.c0(s,r)))
d.O(s,r,v)
p=new C.cLY(d)
p.$3(s.Z(0,A.tI),8+o*1.5,1)
q*=4
p.$3(s.Z(0,D.eBt),3.2,0.5+0.5*Math.sin(q))
p.$3(s.Z(0,D.eDO),2.6,0.5+0.5*Math.cos(q))
u=B.h9(t,A.cM,t,t,t,D.fFm,A.a8,A.cg,t,A.e4,A.ci)
u.f3()
u.a2(d,s.Z(0,new B.k(-u.b.c/2,5)))},
aF(d){return d.b!==this.b}}
C.azZ.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.aA_.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bwo()}}
C.aMb.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bAo.prototype={}
C.h6.prototype={}
C.Kk.prototype={
a8(){return"ScreenStyle."+this.b}}
C.mn.prototype={}
C.Wp.prototype={
S(){return new C.aFu(Q.AG,null,null)}}
C.aFu.prototype={
gab5(){var w,v=this,u=v.d
if(u===$){w=B.bs(null,A.oy,null,1,null,v)
w.cz(0)
v.d!==$&&B.bD()
v.d=w
u=w}return u},
gabM(){var w=D.mp.h(0,this.a.c)
return w==null?D.aUg:w},
t(){if(this.f){R.D9(W.L1)
R.bFI()}this.gab5().t()
this.bzx()},
gCh(){var w=this.gab5().y
w=w==null?null:A.n.aq(w.a,1000)
return(w==null?0:w)/1000},
OC(){var w,v=this,u=v.e
if(u==null)return null
w=F.il[u].e
if(w===-2)return null
if(w===-1)return A.n.F(v.y+A.h.bb(Math.max(0,v.gCh()-v.z)/10),14)
return w},
Kq(d){this.l(new C.dX8(this,d))},
b4P(d){this.l(new C.dX9(this,d,14))},
aDn(d){var w=this.OC()
if(w==null)w=d>0?-1:0
return this.b4P(w+d)},
cED(d,e){if(e.a<=0||e.b<=0||this.OC()==null)return
this.l(new C.dXj(this,d,e))},
adU(){return this.c4i()},
c4i(){var w=0,v=B.j(x.H),u,t=this,s,r,q
var $async$adU=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:r={}
q=t.OC()
if(q==null){w=1
break}r.a=!1
s=t.c
s.toString
w=3
return B.b(B.bW(A.L,null,new C.dX7(r,q),s,!0,!0,!0,null,!1,!1,x.H),$async$adU)
case 3:if(t.c!=null&&r.a)t.b4P(q)
case 1:return B.h(u,v)}})
return B.i($async$adU,v)},
cG5(){var w=this,v=!w.f
w.l(new C.dXk(w,v))
if(v){R.D9(W.abL)
R.hiJ(w.gabM().b===D.xB)}else{R.D9(W.L1)
R.bFI()}},
cbV(){var w,v=this
if(!v.f)return
B.jK()
v.l(new C.dXl(v))
w=v.c.L(x.q).f
w.MR()
if(v.r)w.T(F.aWn)},
aQ8(d){return B.ch(new C.dX0(this,d))},
clX(d){var w,v=this,u=null,t=v.gCh(),s=t-v.w,r=s<1.4?new K.b_z(v.x,s):u
if(F.il[d].e===-1){w=Math.max(0,t-v.z)
return new C.agi(d,w,r,A.n.F(v.y+A.h.bb(w/10),14),u)}return new C.agi(d,t,r,u,u)},
aZD(d){var w=null,v=A.c.j(0.92),u=d*0.42
return B.aI(!1,A.a4,!0,w,B.aM(!1,w,!0,new B.C(new B.R(u,0,u,0),B.B(B.a([B.W(A.lj,A.aD,w,w,w,d*0.6),new B.a6(d*0.18,w,w,w),B.c("Learn more",w,w,w,w,w,w,B.n(w,w,A.aD,w,w,w,w,w,w,w,w,d*0.48,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,w,w),w),A.n6,!0,w,w,w,w,D.hHL,w,w,w,w,w,w,this.gc4h(),w,w,w,w,w,w,w),A.f,v,0,w,w,A.n6,w,w,A.aj)},
b1J(d,e,f,g){var w=null,v=B.nm(w,A.b9,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aK(w,w,w,w,B.W(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
cbU(d,e,f){return this.b1J(d,e,f,null)},
ctK(){var w=this,v=null,u=new C.dXh(),t=A.w.j(0.72),s=B.p(22),r=B.M(w.gabM().d.j(0.5),A.r,1),q=u.$3(D.bUG,"AD \u2212",new C.dXd(w)),p=u.$3(A.asb,"AD +",new C.dXe(w)),o=u.$5$color$on(A.kU,"HOME",new C.dXf(w),w.gabM().d,w.e==null),n=w.e
n=n!=null&&F.il[n].e===-1
return B.r(v,B.B(B.a([q,p,o,u.$5$color$on(A.zw,"ADS",new C.dXg(w),A.ca,n)],x.p),A.m,v,A.e,A.O,0,v,v),A.f,v,v,new B.q(t,v,r,s,v,v,A.o),v,v,D.hHR,v,A.Hu,v,v,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.gabM(),l=o.f,k=!l||!o.r
l=l?B.aH(d,A.e9,x.w).w.r.b+26:8
w=o.cbU(A.cF,"Back to the board",new C.dXm(d))
v=o.f
u=v?An.I_:A.x1
v=v?"Leave full screen":"Full screen"
v=o.b1J(u,v,o.gbbd(),D.hIV)
u=B.p(20)
t=o.e
s=m.a
r=x.p
q=new B.C(new B.R(8,l,8,0),B.B(B.a([w,A.aa,v,A.aa,B.E(new B.bJ(A.a9,n,n,B.r(n,B.c(t==null?s:s+" \xb7 "+F.il[t].a,n,1,A.a2,n,n,n,Ap.xJ,n,n,n),A.f,n,n,new B.q(A.b9,n,n,u,n,n,A.o),n,n,n,n,A.mf,n,n,n),n),1)],r),A.m,n,A.e,A.j,0,n,n),n)
p=m.b===D.xB?o.bLO(m):o.cpd(m)
l=o.f
w=!l
v=l?o.gb1K():n
if(l){l=B.at(p,n,n,n)
u=k?1:0
r=new B.an(A.a0,n,A.b_,A.t,B.a([l,B.ao(n,B.xA(new B.dt(!k,q,n),A.b4,A.ig,u),n,n,0,0,0,n)],r),n)
l=r}else l=B.x(B.a([q,A.ak,o.ctK(),B.E(new B.C(A.cy,B.at(p,n,n,n),n),1)],r),A.m,n,A.e,A.j,0,A.p)
return B.cc(n,A2.a_R,B.bo(w,B.ay(A.c2,l,A.y,!1,n,v,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!1,A.a3),w,!1,A.ae,w,w),n,!1,!1,n,n)},
cbT(d){var w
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
cpd(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.b,m=n===D.aaL
switch(n.a){case 1:w=44
break
case 2:w=30
break
case 3:w=22
break
case 4:w=26
break
default:w=14
break}v=B.c9(p.gab5(),new C.dXc(p,w,d,m),o)
if(n===D.aaM)v=new B.BM(D.bKT,v,o)
n=p.cbT(n)
u=p.f?A.hO:Au.a1d
t=m?4:5
s=d.c
r=B.ap(s,A.c,m?0.25:0.08)
r.toString
q=B.ap(s,A.w,0.5)
q.toString
q=B.a([r,s,q],x.O)
s=B.p(w)
r=B.a([new B.ad(0,A.I,d.d.j(0.28),A.J,36)],x.V)
return new B.h5(n,B.r(o,B.r(o,v,A.f,o,o,new B.q(A.w,o,o,B.p(w-3),o,o,A.o),o,o,o,o,A5.Hv,o,o,o),A.f,o,o,new B.q(o,o,o,s,r,new B.ab(A.aC,A.aG,A.x,q,o,o),A.o),o,o,o,u,new B.R(t,t,t,t),o,o,o),o)},
b9T(d){var w=Date.now(),v=A.n.D(this.a.d+A.h.bb(this.gCh()*0.4),0,100),u=d.b===D.aaL,t=u?34:20,s=u?28:18
return new B.C(new B.R(t,12,s,2),B.ch(new C.dXi(new B.Y(w,0,!1),v)),null)},
axs(d,e,f){var w,v=null,u=d.d,t=B.ap(u,A.w,0.5)
t.toString
t=B.a([u,t],x.O)
u=B.p(e*0.26)
w=x.p
t=B.a([B.r(v,B.at(B.c(d.b,v,v,v,v,v,v,B.n(v,v,v,v,v,v,v,v,v,v,v,e*0.5,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,v,v),A.f,v,v,new B.q(v,v,v,u,D.dvQ,new B.ab(A.aC,A.aG,A.x,t,v,v),A.o),v,e,v,v,v,v,v,e)],w)
if(f)A.d.u(t,B.a([A.at,B.c(d.a,v,1,A.a2,v,v,v,D.fLM,v,v,v)],w))
return B.ay(v,B.x(t,A.m,v,A.e,A.O,0,A.p),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dX5(this,d),v,v,v,v,v,v,!1,A.a3)},
c28(d,e){return this.axs(d,e,!0)},
c1Q(d){var w,v,u,t,s,r,q=this,p=null,o=d.b,n=o===D.aUh||o===D.AT,m=d.d,l=B.ap(m,A.w,0.55)
l.toString
m=B.ap(m,A.kj,0.5)
m.toString
m=B.a([l,A.dC,m],x.O)
l=q.b9T(d)
w=n?190:138
v=B.p(24)
u=B.M(A.aY,A.r,1)
w=B.ay(p,B.r(p,B.bB(B.p(23),B.b4(p,p,p,new C.agi(0,q.gCh(),p,p,p),A.fY),A.ap),A.f,p,p,new B.q(p,p,u,v,p,p,A.o),p,w,p,A.ih,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.dX3(q),p,p,p,p,p,p,!1,A.a3)
v=n?5:4
u=x.p
t=B.a([],u)
for(s=0;s<8;++s){r=F.il[s]
t.push(new B.cv(A.A,p,p,new B.dy(A.dt,A.A,A.f,q.c28(r,n?58:54),p),p))}l=B.a([l,A.ak,w,A.ad,B.E(B.ld(0.92,t,v,8,12,A.uM,p,!1),1)],u)
if(o!==D.aaM){o=A.c.j(0.16)
w=B.p(28)
l.push(B.r(p,B.ch(new C.dX4(q)),A.f,p,p,new B.q(o,p,p,w,p,p,A.o),p,p,p,D.bFi,H.aoN,p,p,p))}return B.r(p,B.x(l,A.m,p,A.e,A.j,0,A.p),A.f,p,p,new B.q(p,p,p,p,p,new B.ab(A.aC,A.aG,A.x,m,p,p),A.o),p,p,p,p,p,p,p,p)},
bF9(d,e){var w=this,v=null,u=w.OC(),t=w.b9T(d),s=B.E(w.aQ8(e),1),r=x.p,q=B.a([B.bS(0,B.ay(v,B.r(v,B.at(B.c(F.il[e].a,v,v,v,v,v,v,A.Le,v,v,v),v,v,v),A.f,A.w,v,v,v,v,v,v,v,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dWY(w),v,v,v,v,v,v,!1,A.a3),0,0,0)],r)
if(u!=null)u=!w.f||!w.r
else u=!1
if(u)q.push(B.ao(8,w.aZD(22),v,v,v,10,8,v))
return B.r(v,B.x(B.a([t,s,new B.a6(v,38,new B.an(A.a0,v,A.ac,A.t,q,v),v)],r),A.m,v,A.e,A.j,0,A.p),A.f,A.w,v,v,v,v,v,v,v,v,v,v)},
aT7(d,e){return B.c9(this.gab5(),new C.dX2(this,e,d),null)},
bLO(d){var w,v,u,t=this,s=null,r=t.a.c,q=r==="carscreen"
if(t.f)return B.ub(t.aT7(d,q))
r=r==="imac"?26:8
w=d.c
v=B.ap(w,A.c,0.18)
v.toString
w=B.a([v,w],x.O)
v=B.p(q?26:14)
u=B.a([new B.ad(0,A.I,d.d.j(0.25),A.J,36)],x.V)
return new B.h5(1.5384615384615383,B.r(s,B.bB(B.p(q?20:8),t.aT7(d,q),A.ap),A.f,s,s,new B.q(s,s,s,v,u,new B.ab(A.aC,A.aG,A.x,w,s,s),A.o),s,s,s,A.aoH,new B.R(8,8,8,r),s,s,s),s)}}
C.byq.prototype={
a2(d,e){var w,v,u,t,s,r=e.a,q=e.b,p=0+r,o=0+q
$.T()
w=B.L()
v=this.c
u=B.ap(v,A.w,0.6)
u.toString
t=B.ap(v,A.kj,0.4)
t.toString
w.san(new B.ab(A.aC,A.aG,A.x,B.a([u,A.dC,t],x.O),null,null).aB(0,new B.a1(0,0,p,o)))
d.aE(new B.a1(0,0,p,o),w)
for(p=this.b,o=p*0.4,p*=0.3,s=0;s<5;++s){w=Math.sin(o+s)
u=Math.sin(p+s*1.7)
t=new B.ar(A.U,A.T,A.W,A.X,A.V)
t.r=v.j(0.1).gp(0)
t.y=D.bKY
d.O(new B.k(r*(0.15+0.2*s+0.05*w),q*(0.3+0.3*u)),q*(0.2+0.04*s),t)}},
aF(d){return!0}}
C.agi.prototype={
a2(d,e){var w=this
return K.Mm(d,e,w.b,w.c,w.e,w.d)},
aF(d){return!0}}
C.aNU.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bxc.prototype={}
C.a9W.prototype={
C(d){var w=null
return B.cc(B.fe(w,w,w,!0,!0,D.ajv,w,1,!0,w,0,!1,w,!1,w,w,B.aK(w,w,w,w,I.atE,w,w,w,new C.cno(d),w,w,w,w,w,w),w,!0,w,w,w,w,w,D.hjc,w,w,w,1,w,!0),D.ajv,B.cj(B.a([D.eFj,B.ch(new C.cnp())],x.p),w,w,D.bGo,w,w,A.ah,!1),w,!1,!1,w,w)}}
C.Y_.prototype={
S(){var w=B.a(["Pizza","Burgers","Tacos","Salad","Pasta","Sushi"],x.s)
return new C.aH4(w,new B.aw(A.az,$.aA()),$,A.bA,0,B.a([],x.X),null,null)}}
C.aH4.prototype={
a1(){this.a3()
this.mw()},
b7T(d){var w=this.d.length
return A.n.F(A.h.bb(A.h.F(A.h.F(-1.5707963267948966-d,6.283185307179586)+6.283185307179586,6.283185307179586)/(6.283185307179586/w)),w)},
mO(d){var w,v=this,u=v.r
if(Math.abs(u)<0.001)return
v.f=v.f+u*d
v.r=u*Math.exp(-d*0.9)
w=v.b7T(v.f)
if(w!==v.x){v.x=w
E.mJ("bell",24+A.n.F(w,7),90,0.25)}if(Math.abs(v.r)<0.12){v.r=0
v.l(new C.eUk(v))
C.JP("bell",B.a([0,4,7,12],x.t),1100,0.55)}},
cdL(){if(this.d.length<2)return
this.l(new C.eUg(this))},
b2h(d){var w=this,v=A.a.i(w.e.a.a)
if(v.length===0||w.d.length>=12)return
w.l(new C.eUf(w,v))},
C(d){var w,v,u,t,s=this,r=null,q=s.gcdK(),p=s.d,o=B.E(B.ay(r,B.b4(r,r,r,new C.byC(p,s.f,r),A.fY),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a3),1),n=s.w
if(n.length===0)n=s.r===0?"Tap the wheel to spin":""
w=x.p
n=B.x(B.a([o,new B.a6(r,40,B.at(B.c(n,r,r,r,r,r,r,D.fTB,r,r,r),r,r,r),r)],w),A.m,r,A.e,A.j,0,A.p)
o=B.a([],w)
for(v=0;v<p.length;++v){u=D.aDs[A.n.F(v,8)].j(0.9)
t=new B.aL(20,20)
o.push(B.ay(r,B.r(r,B.c(p[v],r,r,r,r,r,r,D.fSO,r,r,r),A.f,r,r,new B.q(u,r,r,new B.bb(t,t,t,t),r,r,A.o),r,r,r,A.eM,A.hi,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,new C.eUi(s,v),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!1,A.a3))}p=A.c.j(0.07)
return E.lV(A.aW,A.f9,"Cannot decide? Let the wheel choose! Type your own options (what to eat, who goes first, which game) and add them. Tap the wheel or the Spin button. Press and hold an option to remove it.",n,"SPIN THE WHEEL",B.x(B.a([new E.fj(o,r,r),B.B(B.a([B.E(B.aQ(r,A.M,!1,r,!0,A.t,r,B.aR(),s.e,r,r,r,r,r,2,B.bC(r,new B.b7(4,B.p(14),A.a1),r,r,r,r,r,r,!0,r,r,r,r,r,r,p,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jl,"Add an option",r,r,r,r,r,!0,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),A.y,!0,r,!0,r,!1,r,A.am,r,r,r,r,r,r,r,r,r,1,r,r,!1,"\u2022",r,r,r,new C.eUj(s),r,!1,r,r,!1,r,!0,r,A.ag,r,r,r,r,r,r,r,r,r,r,r,A.dp,!0,A.a8,r,A.as,r,r,r,r),1),A.aa,new E.fJ(A.i2,"Add",s.gcdI(s),A.c,r),A.b8,new E.fJ(A.ti,"Spin",q,A.be,r)],w),A.m,r,A.e,A.j,0,r,r)],w),A.m,r,A.e,A.O,0,A.p))}}
C.byC.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=k/2,i=e.b,h=i/2+10,g=new B.k(j,h),f=Math.min(k,i)/2-24
i=f+8
k=$.T()
w=B.L()
w.r=D.bl7.gp(0)
d.O(g,i,w)
w=B.L()
w.b=A.ab
w.c=3
w.r=A.aW.gp(0)
d.O(g,i,w)
w=this.b
v=w.length
u=6.283185307179586/v
for(i=d.c,t=this.c,s=u/2,r=0;r<v;++r){q=t+r*u
p=B.c0(g,f)
o=new B.ar(A.U,A.T,A.W,A.X,A.V)
o.r=D.aDs[A.n.F(r,8)].gp(0)
d.cT(p,q,u,!0,o)
o=B.c0(g,f)
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.b=A.ab
p.c=2
p.r=A.c.j(0.6).gp(0)
d.cT(o,q,u,!0,p)
J.bq(i.save())
i.translate(j,h)
i.rotate((q+s)*180/3.141592653589793,0,0)
p=w[r]
if(p.length>12)p=A.a.av(p,0,11)+"\u2026"
n=new B.j_(new B.f_(p,l,l,A.d5,l,l,l,l,l,l,D.fG7),A.a8,A.cg,new B.kb(1),l,l,l,l,A.ci,l,A.cM)
n.f3()
p=n.b
o=p.c
p=p.a.c
n.a2(d,new B.k(f-o-16,-p.gb2(p)/2))
i.restore()}i=B.L()
i.r=D.aj7.gp(0)
d.O(g,20,i)
i=B.L()
i.b=A.ab
i.c=3
i.r=A.aW.gp(0)
d.O(g,20,i)
m=new B.aG(k.r,A.ai,l,l,B.a([],x.v))
h-=f
m.E(new B.b0(j,h+26))
h-=10
m.E(new B.aq(j-14,h))
m.E(new B.aq(j+14,h))
m.E(new B.by())
h=B.L()
h.r=A.c.gp(0)
d.ae(m,h)
h=B.L()
h.b=A.ab
h.c=2
h.r=A.b9.gp(0)
d.ae(m,h)},
aF(d){return!0}}
C.WM.prototype={
S(){return new C.bmA($,A.bA,0,B.a([],x.X),null,null)}}
C.bmA.prototype={
a1(){this.a3()
this.mw()},
mO(d){var w=this
if(!w.f)return
if((w.e-=d)<=0){w.e=0
w.f=!1;++w.r
C.JP("bell",B.a([0,4,7,12],x.t),1500,0.6)
w.Ve(900,new C.e3B())}w.l(new C.e3C())},
b2j(d){return this.l(new C.e3w(this,d))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m===0?0:o.e/(m*60)
m=o.e
w=A.a.b3(A.n.v(A.h.aq(m,60)),2,"0")
v=A.a.b3(A.n.v(A.n.F(A.h.cA(m),60)),2,"0")
m=B.b4(n,n,n,new C.bti(l,A.c7,n),A.aVO)
u=B.c(w+":"+v,n,n,n,n,n,n,D.fKM,n,n,n)
if(o.f)t="Stay focused"
else t=o.e===0?"Time for a break!":"Ready"
s=x.p
t=B.at(new B.a6(280,280,new B.an(A.A,n,A.ac,A.t,B.a([m,B.x(B.a([u,B.c(t,n,n,n,n,n,n,D.fJG,n,n,n),A.at,B.c("Sessions done: "+o.r,n,n,n,n,n,n,A.vS,n,n,n)],s),A.m,n,A.e,A.O,0,A.p)],s),n),n),n,n,n)
u=B.a([],s)
for(r=0;r<6;++r){q=D.dsl[r]
u.push(new E.e_(""+q+" min",o.d===q,new C.e3y(o,q),n,A.c7,n))}m=o.f
p=m?Aa.v4:A.fO
m=m?"Pause":"Start"
return E.lV(A.c7,A.f9,"Work in short bursts, then rest. Pick a time, press Start, and put your phone down until it chimes. The classic is 25 minutes of work, then a 5 minute break. Great for homework, chores and studying.",t,"FOCUS TIMER",B.x(B.a([new E.fj(u,n,n),new E.fj(B.a([new E.fJ(p,m,new C.e3z(o),A.be,n),new E.fJ(A.nO,"Reset",new C.e3A(o),A.c,n)],s),n,n)],s),A.m,n,A.e,A.O,0,A.p))}}
C.bti.prototype={
a2(d,e){var w,v,u,t,s=e.ek(A.J),r=e.a/2-14
$.T()
w=B.L()
w.b=A.ab
w.c=16
w.r=A.c.j(0.08).gp(0)
d.O(s,r,w)
w=B.c0(s,r)
v=B.L()
v.b=A.ab
v.c=16
v.d=A.bF
u=this.c
t=B.ap(u,A.c,0.4)
t.toString
v.san(new B.he(A.A,-1.5707963267948966,4.71238898038469,A.x,B.a([u,t,u],x.O),null,null).aB(0,B.c0(s,r)))
d.cT(w,-1.5707963267948966,6.283185307179586*this.b,!1,v)},
aF(d){return d.b!==this.b}}
C.VY.prototype={
S(){return new C.bm9($,A.bA,0,B.a([],x.X),null,null)}}
C.bm9.prototype={
a1(){this.a3()
this.mw()},
mO(d){var w,v,u,t,s,r,q,p=this
if(!p.e)return
p.f+=d
w=D.U7.h(0,p.d)
w.toString
v=A.d.eJ(w,new C.dOs())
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
E.mJ("flute",D.ccX[t]+5,1400,0.35)}p.l(new C.dOt())},
gcdO(){var w,v,u,t,s,r,q,p
if(!this.e)return new B.La("Press Start",0.5)
w=D.U7.h(0,this.d)
w.toString
v=A.d.eJ(w,new C.dOn())
u=A.h.F(this.f,v)
for(t=0,s=0;s<4;++s,t=q){r=w[s]
q=t+r
if(u<q){p=(u-t)/r
switch(s){case 0:return new B.La("Breathe in",0.5+0.5*A.dN.aw(0,p))
case 1:return new B.La("Hold",1)
case 2:return new B.La("Breathe out",1-0.5*A.dN.aw(0,p))
default:return new B.La("Hold",0.5)}}}return new B.La("",0.5)},
C(d){var w,v,u,t,s,r=this,q=null,p=r.gcdO(),o=x.p,n=B.a([],o)
for(w=280*p.b,v=x.V,u=3;u>=0;--u){t=w*(1-u*0.12)
s=A.fz.j(0.12+(3-u)*0.05)
n.push(B.r(q,q,A.f,q,q,new B.q(s,q,q,q,u===0?B.a([new B.ad(0,A.I,A.fz.j(0.35),A.J,40)],v):q,q,A.a7),q,t,q,q,q,q,q,t))}n.push(B.c(p.a,q,q,q,q,q,q,A.rt,q,q,q))
n.push(B.ao(0,B.c("Breaths: "+r.w,q,q,q,q,q,q,A.jl,q,q,q),q,q,q,q,q,q))
n=B.at(new B.a6(300,340,new B.an(A.A,q,A.ac,A.t,n,q),q),q,q,q)
o=B.a([],o)
for(w=J.aJ(D.U7.geE(D.U7));w.A();){v=w.gN(w)
o.push(new E.e_(v,r.d===v,new C.dOq(r,v),q,A.fz,q))}w=r.e
v=w?A.v9:A.fO
w=w?"Stop":"Start"
o.push(new E.fJ(v,w,new C.dOr(r),A.be,q))
return E.lV(A.fz,A.f9,"Slow breathing helps you feel calm. Follow the circle: breathe in as it grows, hold, and breathe out as it shrinks. Calm is a gentle rhythm, Box is used by athletes, and Sleep (4-7-8) helps you wind down at night.",n,"BREATHE",new E.fj(o,q,q))}}
C.aKA.prototype={}
C.WE.prototype={
S(){return new C.bmr(new B.cA(null,x.A),B.a([],x.au),A.aD,A.c)}}
C.bmr.prototype={
C(d){var w,v,u,t=this,s=null,r=x.p,q=B.a([B.aK(s,s,s,s,I.oJ,s,s,s,new C.e_n(t,d),s,s,s,s,"Share",s)],r),p=B.bB(B.p(18),new B.dS(B.ay(s,B.b4(s,s,s,new C.bor(t.e,t.x,s),A.fY),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.e_o(t),new C.e_p(t),s,s,s,s,s,s,s,s,s,new C.e_q(t),s,s,s,s,!1,A.a3),t.d),A.ap),o=B.a([],r)
for(w=0;w<9;++w){v=D.d5u[w]
u=!t.w&&t.f.B(0,v)
o.push(new E.Gh(v,u,new C.e_r(t,v),!1,s))}u=t.r
return E.lV(A.bG,q,"Draw with your finger. Pick a colour and a brush size, use the eraser to rub out, undo your last line, or clear the page. Press the share button to save or send your picture. Change the paper colour with the paper button.",new B.C(A.bX,p,s),"DRAW PAD",B.x(B.a([new E.fj(o,s,s),E.j6(A.bG,""+A.h.R(u),"Brush",30,2,new C.e_s(t),u),new E.fj(B.a([new E.e_("Eraser",t.w,new C.e_t(t),A.zx,A.bG,s),new E.fJ(A.pN,"Undo",new C.e_u(t),A.c,s),new E.fJ(A.ex,"Clear",new C.e_v(t),A.c,s),new E.fJ(A.Ql,"Paper",new C.e_w(t),A.c,s)],r),s,s)],r),A.m,s,A.e,A.O,0,A.p))}}
C.bor.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k
$.T()
w=B.L()
w.r=this.c.gp(0)
d.aE(new B.a1(0,0,0+e.a,0+e.b),w)
for(w=this.b,v=w.length,u=x.v,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
r=$.T()
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
p=s.a
q.r=p.gp(p)
o=s.b
q.c=o
q.d=A.bF
q.e=A.dL
q.b=A.ab
n=s.c
if(n.length===1){r=A.d.gH(n)
n=new B.ar(A.U,A.T,A.W,A.X,A.V)
n.r=p.gp(p)
d.O(r,o/2,n)}else{p=B.a([],u)
m=new B.aG(r.r,A.ai,null,null,p)
p.push(new B.b0(A.d.gH(n).a,A.d.gH(n).b))
m.aa()
for(l=1;l<n.length-1;){r=n[l]
o=r.a;++l
k=n[l]
r=r.b
k=new B.cs(o,r,(o+k.a)/2,(r+k.b)/2)
p.push(k)
r=m.f
if(r!=null)k.ai(r)
m.aa()}r=new B.aq(A.d.gak(n).a,A.d.gak(n).b)
p.push(r)
p=m.f
if(p!=null)r.ai(p)
m.aa()
d.ae(m,q)}}},
aF(d){return!0}}
C.Xn.prototype={
S(){var w=x.S
return new C.aGl(B.aS(w),B.aS(w))}}
C.aGl.prototype={
a1(){this.a3()
this.auP()},
auP(){var w,v,u=this,t=x.N,s=B.bA(D.dy6,!0,t)
A.d.Eb(s)
w=x.S
v=B.U(s).c
t=B.A(B.cF(s,0,B.dv(u.d,"count",w),v),t)
A.d.u(t,B.cF(s,0,B.dv(u.d,"count",w),v))
A.d.Eb(t)
u.e=t
u.f.a6(0)
u.r.a6(0)
u.w=0
u.x=!1},
cdJ(d){var w,v,u,t,s=this
if(s.x||s.f.q(0,d)||s.r.q(0,d))return
E.mJ("bell",12+A.n.F(d,9),150,0.35)
s.l(new C.eo4(s,d))
w=s.f
if(w.a===2){++s.w
v=w.gH(0)
u=w.gak(0)
w=s.e
w===$&&B.d()
t=x.H
if(w[v]===w[u])B.bP(A.ny,new C.eo5(s,v,u),t)
else{s.x=!0
B.bP(Ag.Cx,new C.eo6(s),t)}}},
C(d){var w,v,u,t,s,r=this,q=null,p=r.r.a,o=r.e
o===$&&B.d()
w=p===o.length
o=r.d
v=o<=6?3:4
u=B.c("Moves: "+r.w,q,q,q,q,q,q,A.WD,q,q,q)
p=w?"You did it! \ud83c\udf89":"Pairs: "+A.n.aq(p,2)+" / "+o
o=x.p
p=B.x(B.a([new B.C(A.z2,B.B(B.a([u,B.c(p,q,q,q,q,q,q,B.n(q,q,w?A.aW:A.af,q,q,q,q,q,q,q,q,q,q,q,A.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],o),A.m,q,A.iC,A.j,0,q,q),q),B.E(B.jg(!0,q,q,A.y,new B.iq(v,8,8,1,q),new C.eoa(r),r.e.length,A.bg,q,A.ah,!1),1)],o),A.m,q,A.e,A.j,0,A.p)
o=B.a([],o)
for(t=0;t<3;++t){s=D.d7f[t]
o.push(new E.e_(s.b,r.d===s.a,new C.eob(r,s),q,A.aI,q))}o.push(new E.fJ(I.asa,"New game",new C.eoc(r),A.be,q))
return E.lV(A.aI,A.f9,"Turn over two cards at a time and find the pairs. If they match they stay up. Try to finish in as few moves as you can. Choose Easy, Medium or Hard for more cards.",p,"MEMORY MATCH",new E.fj(o,q,q))}}
C.Xz.prototype={
S(){return new C.aGJ(B.a([],x.t))}}
C.aGJ.prototype={
cdN(d){A.d.a6(this.d)
this.w=!0
this.b2i()},
b2i(){this.d.push(A.d6.aL(4))
this.e=0
this.a0C()},
a0C(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a0C=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t.l(new C.eBc(t))
s=x.H
w=3
return B.b(B.bP(A.mc,null,s),$async$a0C)
case 3:r=t.d,q=B.bA(r,!0,x.S),p=q.length,o=0
case 4:if(!(o<p)){w=6
break}n=q[o]
if(t.c==null){w=1
break}t.aW0(n)
w=7
return B.b(B.bP(new B.bl(1000*Math.max(280,600-r.length*18)),null,s),$async$a0C)
case 7:case 5:++o
w=4
break
case 6:if(t.c==null){w=1
break}t.l(new C.eBd(t))
case 1:return B.h(u,v)}})
return B.i($async$a0C,v)},
aW0(d){this.l(new C.eBa(this,d))
E.mJ("marimba",D.ccW[d]+5,450,0.55)
B.bP(A.OI,new C.eBb(this),x.H)},
cdP(d){var w,v,u=this
if(!u.w||u.r)return
u.aW0(d)
w=u.d
v=u.e
if(w[v]!==d){G.dH(90,"",600,0,0.5,"saw")
u.l(new C.eBe(u))
return}++v
u.e=v
if(v===w.length){u.l(new C.eBf(u))
B.bP(A.hN,new C.eBg(u),x.H)}},
C(d){var w,v,u,t,s,r,q=this,p=null,o=B.c("Best: "+q.x,p,p,p,p,p,p,O.aYn,p,p,p),n=B.c(q.y,p,p,p,p,p,p,D.fU_,A.K,p,p),m=x.p,l=B.a([],m)
for(w=x.V,v=0;v<4;++v){u=D.aCi[v]
u=u.j(q.f===v?1:0.35)
t=new B.aL(28,28)
s=q.f===v?B.a([new B.ad(0,A.I,D.aCi[v].j(0.8),A.J,30)],w):p
r=new B.az(A.c.j(q.f===v?0.9:0.15),2,A.r,-1)
l.push(B.ay(p,B.db(p,p,p,p,A.b4,new B.q(u,p,new B.bE(r,r,r,r),new B.bb(t,t,t,t),s,p,A.o),A.jW,p,p,p,p,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.eBh(q,v),p,p,p,p,p,p,!1,A.a3))}o=B.at(new B.C(A.ag,B.x(B.a([o,A.ak,n,A.dr,new B.h5(1,B.ld(1,l,2,12,12,p,A.eg,!1),p)],m),A.m,p,A.bd,A.j,0,A.p),p),p,p,p)
n=q.w?"Restart":"Start"
return E.lV(A.bv,A.f9,"Watch the colours light up and listen to the notes. Then repeat the pattern by tapping the same colours in the same order. Each round adds one more. How long can you go?",o,"SIMON SOUNDS",new E.fj(B.a([new E.fJ(A.fO,n,q.gcdM(q),A.be,p)],m),p,p))}}
C.XR.prototype={
S(){return new C.bnF(new B.aw(A.az,$.aA()))}}
C.bnF.prototype={
ayn(d){return B.pp(A.h.a7(d,2),B.ag("(\\d)(?=(\\d{3})+\\.)",!0,!1,!1,!1),new C.ePH(),null)},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.d,k=l.a.a,j=B.cK(B.aF(k,",","."))
if(j==null)j=0
w=j*n.e/100
v=j+w
u=v/n.f
if(n.r){u=Math.ceil(u)
v=u*n.f}t=new C.ePQ()
l=B.aQ(m,A.M,!1,m,!0,A.t,m,B.aR(),l,m,m,m,m,m,2,B.bC(m,m,m,m,m,m,m,m,!0,new B.b7(4,B.p(16),Ab.yf),m,m,m,m,m,m,m,m,m,m,m,new B.b7(4,B.p(16),D.b7A),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.n9,"Bill amount",!0,!0,!1,m,m,m,m,D.fRk,"$ ",m,m,m,m,m,m,m,m),A.y,!0,m,!0,m,!1,m,A.am,m,m,m,m,m,A.eJ,m,m,m,1,m,m,!1,"\u2022",m,new C.ePM(n),m,m,m,!1,m,m,!1,m,!0,m,A.ag,m,m,m,m,m,m,m,m,m,m,m,A.aXm,!0,A.a8,m,A.as,m,m,m,m)
k=A.be.j(0.1)
s=B.p(20)
r=B.M(A.be.j(0.35),A.r,1)
q=x.p
s=B.cj(B.a([l,A.bI,B.r(m,B.x(B.a([t.$2("Tip ("+A.h.R(n.e)+"%)","$"+n.ayn(w)),t.$2("Total","$"+n.ayn(v)),A8.OF,t.$3$big("Each of "+n.f+" pays","$"+n.ayn(u),!0)],q),A.m,m,A.e,A.j,0,A.p),A.f,m,m,new B.q(k,m,r,s,m,m,A.o),m,m,m,m,A.bR,m,m,m)],q),m,m,A.f7,m,m,A.ah,!1)
r=B.a([],q)
for(p=0;p<7;++p){o=D.cRF[p]
r.push(new E.e_(""+o+"%",A.h.R(n.e)===o,new C.ePN(n,o),m,A.be,m))}l=n.f
return E.lV(A.be,A.f9,"Type the bill, choose a tip and how many people are sharing. You see the tip, the total and what each person pays. Turn on Round up to make the share a whole number.",s,"TIP & SPLIT",B.x(B.a([new E.fj(r,"TIP",m),E.j6(A.aI,""+l,"People",20,1,new C.ePO(n),l),new E.fj(B.a([new E.e_("Round up",n.r,new C.ePP(n),m,A.aW,m)],q),m,m)],q),A.m,m,A.e,A.O,0,A.p))}}
C.Xm.prototype={
S(){var w=B.a([3,5],x.t)
return new C.bn8(w,A.d6,$,A.bA,0,B.a([],x.X),null,null)}}
C.bn8.prototype={
a1(){this.a3()
this.mw()},
mO(d){var w,v,u=this,t=u.r
if(t>0){t-=d
u.r=t
if(A.n.F(A.h.bb(t*14),2)===0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aL(6)+1)
u.f=t}if(u.r<=0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aL(6)+1)
u.f=t
E.XT("snare",0,0.5)}u.l(new C.emK())}t=u.y
if(t>0){t-=d
u.y=t
u.x=u.x+d*14
if(t<=0){t=u.at.hC()
u.w=t
u.x=t?0:3.141592653589793
E.mJ("bell",24,400,0.5)}u.l(new C.emL())}},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d
if(m==="dice"){m=B.a([],x.p)
for(w=0;w<o.e;++w){v=o.f
v=v.length>w?v[w]:1
m.push(new C.bg2(v,o.r>0,n))}u=B.ay(n,B.at(B.bY(A.ha,m,A.bp,n,18,18),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.emD(o),n,n,n,n,n,n,!1,A.a3)}else if(m==="coin"){t=A.h.D(Math.abs(Math.cos(o.x)),0.05,1)
m=Math.cos(o.x)
v=B.M(A.de,A.r,6)
s=B.a([new B.ad(0,A.I,A.aW.j(0.4),A.J,30)],x.V)
u=B.ay(n,B.at(B.e0(A.A,B.r(A.A,B.c(m>=0?"HEADS":"TAILS",n,n,n,n,n,n,D.fQx,n,n,n),A.f,n,n,new B.q(n,n,v,n,s,D.eMM,A.a7),n,190,n,n,n,n,n,190),n,n,t),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.emE(o),n,n,n,n,n,n,!1,A.a3)}else{m=o.as
u=B.ay(n,B.at(B.x(B.a([B.c(m===0?"?":""+m,n,n,n,n,n,n,D.fFC,n,n,n),B.c("between "+o.z+" and "+o.Q,n,n,n,n,n,n,A.jl,n,n,n)],x.p),A.m,n,A.e,A.O,0,A.p),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.emF(o),n,n,n,n,n,n,!1,A.a3)}m=x.p
v=B.a([],m)
for(r=0;r<3;++r){q=D.dpj[r]
v.push(new E.e_(q.b,o.d===q.a,new C.emG(o,q),q.c,A.bj,n))}v=B.a([new E.fj(v,n,n)],m)
if(o.d==="dice"){s=o.e
v.push(E.j6(A.bj,""+s,"Dice",4,1,new C.emH(o),s))}if(o.d==="num"){s=o.z
s=E.j6(A.bj,""+s,"From",100,1,new C.emI(o),s)
p=o.Q
A.d.u(v,B.a([s,E.j6(A.bj,""+p,"To",1000,2,new C.emJ(o),p)],m))}return E.lV(A.bj,A.f9,"Tap the screen to roll dice, flip a coin, or pick a random number. Perfect for board games, deciding who goes first, or settling an argument fairly.",u,"LUCKY POCKET",B.x(v,A.m,n,A.e,A.O,0,A.p))}}
C.bg2.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w=(A.d6.ah()-0.5)*0.6
else w=0
v=B.p(22)
u=B.a([new B.ad(0,A.I,A.w.j(0.4),A.cH,14)],x.V)
t=B.a([],x.p)
for(s=D.dLd.h(0,A.n.D(this.c,1,6)),r=s.length,q=0;q<r;++q)t.push(new B.bJ(s[q],p,p,B.r(p,p,A.f,p,p,A.YJ,p,18,p,p,p,p,p,18),p))
return B.eT(A.A,w,B.r(p,new B.an(A.a0,p,A.ac,A.t,t,p),A.f,p,p,new B.q(A.c,p,p,v,u,p,A.o),p,100,p,p,A.bH,p,p,100),p)}}
C.aNG.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bAk.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzj()}}
C.aO_.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bAq.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzD()}}
C.aOn.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bAx.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bA1()}}
C.aOP.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bE()}}
C.bAH.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bAt()}}
var z=a.updateTypes(["P(u4)","~()","P(a6c)","ax<~>()","P(Dn)","G(u4,G)","F(F,u4)","P(Dj)","P(a01)","P(ad5)","P(a55)","P(o_)","XS()","VX()","a9W()","Xt()","XH()","Xu()","P(nc)","W3()","agC(a_,G)","afr(a_,G)","~(a7<@,@>)","G(Dj,Dj)","m(el)","P(agp)","P(a2g)","P(Dy)","P(adB)","P(afv)","P(adj)","G(G,rt)","G(G,Dn)","m(rt)","~(rt,af<m>,G)","rt?(Dn)","Xm()","w(m,a24)","P(abY)","~(Bd)","XV()","~(xJ,m,k,u,F)","~(m,u4)","WF()","X9(a_)","Oy(a_)","Wp(a_,bw<F>,bw<F>)","J3(a_)","Y_()","WM()","VY()","WE()","Xn()","Xz()","XR()","P(rt)"])
C.fLG.prototype={
$1(d){return d.a==="Hand-crank light"},
$S:z+18}
C.fzF.prototype={
$1(d){return"- "+d.a+": "+d.b+". "+A.d.gH(d.e.split(". "))+"."},
$S:z+24}
C.fHF.prototype={
$1(d){var w
if(!this.a.N2(d))w=Math.abs(d.fr)>0.002||d.fx>0.05
else w=!1
return w},
$S:z+0}
C.fHG.prototype={
$1(d){return d.x},
$S:z+0}
C.fLD.prototype={
$1(d){return d.b===this.a.a},
$S:z+0}
C.fLE.prototype={
$1(d){var w
if(!this.a.N2(d))w=d.fx>0.05||Math.abs(d.fr)>0.002
else w=!1
return w},
$S:z+0}
C.fLF.prototype={
$2(d,e){var w=Math.abs(e.fr)
return w>d?w:d},
$S:z+6}
C.eiT.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.eiU.prototype={
$0(){var w=this.a
w.ax=!1
w.ay.push(new B.y(this.b,this.c))},
$S:0}
C.eiV.prototype={
$1(d){var w=this.a.ch,v=w.f
if(v.length!==0){v=A.d.gcZ(v).Q
v.toString
w.lQ(v,A.e6,A.ig)}},
$S:7}
C.ej5.prototype={
$0(){var w=this.a
w.x=!0
w.w=null
A.d.a6(w.ay)
w.at=!1
w.Q="Thinking about how to build it\u2026"},
$S:0}
C.ej6.prototype={
$0(){var w,v=this.b
v.x=!1
w=this.a
v.w=w.a
v.Q=w.b
v.at=!0},
$S:0}
C.ej1.prototype={
$0(){var w=this.a
w.y=!0
w.z=0},
$S:0}
C.ej_.prototype={
$2(d,e){var w=this.a
w.r.push(B.cG(B.dE(0,0,0,d,0,0),new C.ej0(w,this.b,e)))},
$S:1905}
C.ej0.prototype={
$0(){var w=this.a
if(w.c==null||this.b!==w.as)return
this.c.$0()},
$S:0}
C.ej2.prototype={
$0(){var w=this,v=w.b,u=w.c.a,t=v.gXC().alK(0,u[1],u[2],u[3])
u[4].bM(0,new C.eiY(t))
v.e.n(0,t.a,0)
w.d.n(0,u[0],t)
G.dH(700+w.e*120,"",80,0,0.25,"square")
v.l(new C.eiZ(w.a,v,w.f,w.r))},
$S:0}
C.eiY.prototype={
$2(d,e){var w=this
switch(d){case"volts":w.a.e=e
break
case"level":w.a.f=e
break
case"ohms":w.a.r=e
break
case"on":w.a.w=e>0
break}},
$S:197}
C.eiZ.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.ej3.prototype={
$0(){var w=this,v=w.c,u=w.d.a,t=v.h(0,u[0]),s=v.h(0,u[2])
if(t!=null&&s!=null)w.b.gXC().amB(t,u[1],s,u[3])
G.dH(1500,"",45,0,0.25,"tri")
v=w.b
v.l(new C.eiX(w.a,v,w.e,w.f))},
$S:0}
C.eiX.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.ej4.prototype={
$0(){G.dH(300,"",360,-1.2,0.3,"square")
var w=this.a
w.l(new C.eiW(w,this.b))},
$S:0}
C.eiW.prototype={
$0(){var w=this.a
w.y=!1
w.z=this.b.c.length},
$S:0}
C.ej9.prototype={
$0(){var w=this.a
return w.l(new C.ej8(w))},
$S:0}
C.ej8.prototype={
$0(){return this.a.at=!0},
$S:0}
C.eja.prototype={
$0(){var w=this.a
return w.l(new C.ej7(w))},
$S:0}
C.ej7.prototype={
$0(){return this.a.at=!1},
$S:0}
C.ejb.prototype={
$0(){var w=this.a
w.f.sb7(0,this.b)
w.Qx()},
$S:0}
C.ejc.prototype={
$0(){return this.a.ZD(this.b)},
$S:0}
C.ejd.prototype={
$1(d){var w=this.a
return w.at&&this.b!=null?w.Qx():w.aYY()},
$S:2}
C.eje.prototype={
$0(){var w=this.a
return w.at&&this.b!=null?w.Qx():w.aYY()},
$S:0}
C.evi.prototype={
$2(d,e){return d+e},
$S:1906}
C.evC.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.evB(w,d))},
$S:646}
C.evB.prototype={
$0(){var w=B.aT(J.t(this.b,"unlocked"))
w=w==null?null:A.h.M(w)
if(w==null)w=0
return this.a.e=w},
$S:0}
C.evD.prototype={
$0(){},
$S:0}
C.evE.prototype={
$0(){},
$S:0}
C.evk.prototype={
$0(){return this.a.l(new C.evj(this.b,this.c))},
$S:0}
C.evj.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.ev9.prototype={
$1(d){return this.a.cx===d},
$S:32}
C.eva.prototype={
$1(d){return this.a.cx=d},
$S:30}
C.evb.prototype={
$1(d){return this.a.cy===d},
$S:32}
C.evc.prototype={
$1(d){return this.a.cy=d},
$S:30}
C.evd.prototype={
$1(d){return this.a.db===d},
$S:32}
C.eve.prototype={
$1(d){return this.a.db=d},
$S:30}
C.evf.prototype={
$1(d){return this.a.dx.q(0,d)},
$S:32}
C.evg.prototype={
$1(d){var w=this.a.dx
return w.q(0,d)?w.U(0,d):w.K(0,d)},
$S:30}
C.evh.prototype={
$0(){var w=this.a
return w.l(w.gayW())},
$S:0}
C.ev7.prototype={
$1(d){return this.a.$1(!0)},
$S:66}
C.ev8.prototype={
$1(d){return this.a.$1(!1)},
$S:114}
C.ev6.prototype={
$1(d){return this.a.$1(!1)},
$S:141}
C.evv.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.au(e.b,e.d)
o.ch=n
n=B.b4(p,p,p,new C.bjX(o,p),n)
w=this.b
v=C.bD_("WORLD",w.a,w.c)
u=C.bD_("GRAVITY",B.v(w.b)+" m/s\xb2",A.c)
t=o.x
s=A.h.R(t*100)
t=t<0.25?A.c7:A.be
t=C.bD_("FUEL",""+s+"%",t)
s=o.r.b
r=A.h.R(s*100)
s=s>D.DS[o.db].d?A.c7:A.c
q=x.p
s=B.a([v,u,t,C.bD_("SPEED",""+r,s)],q)
if(o.dx.q(0,0))s.push(C.bD_("HEIGHT",""+A.h.R(A.h.D(0.86-o.f.b,0,1)*1000)+" m",A.c))
n=B.a([n,B.ao(p,B.B(s,A.m,p,A.iC,A.j,0,p,p),p,p,14,14,6,p)],q)
if(o.as==="ready")n.push(o.bIa(w))
if(o.as==="landed"){w=o.d+1
w=w<7?"Next world unlocked: "+D.tu[w].a+".":"You landed on every world!"
v=B.a([new E.fJ(A.nP,"Again",new C.evq(o),A.c,p),new E.fJ(A.oE,"Rebuild",new C.evr(o),A.aW,p)],q)
if(o.d+1<7)v.push(new E.fJ(A.jh,"Next world",new C.evs(o),A.be,p))
n.push(C.hCn("Perfect landing!",w,A.be,v))}if(o.as==="crashed")n.push(C.hCn("Crash!",o.at,A.c7,B.a([new E.fJ(A.nP,"Try again",new C.evt(o),A.be,p),new E.fJ(A.oE,"Rebuild",new C.evu(o),A.aW,p)],q)))
return new B.an(A.a0,p,A.b_,A.t,n,p)},
$S:64}
C.evq.prototype={
$0(){var w=this.a
return w.l(w.gayW())},
$S:0}
C.evr.prototype={
$0(){var w=this.a
return w.l(new C.evn(w))},
$S:0}
C.evn.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.evs.prototype={
$0(){var w=this.a
return w.l(new C.evm(w))},
$S:0}
C.evm.prototype={
$0(){var w=this.a;++w.d
w.as="ready"},
$S:0}
C.evt.prototype={
$0(){var w=this.a
return w.l(w.gayW())},
$S:0}
C.evu.prototype={
$0(){var w=this.a
return w.l(new C.evl(w))},
$S:0}
C.evl.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.evw.prototype={
$0(){var w=this.b,v=this.a
if(w<=v.e)v.l(new C.evp(v,w))},
$S:0}
C.evp.prototype={
$0(){var w=this.a
w.d=this.b
w.as="ready"},
$S:0}
C.evx.prototype={
$1(d){return this.a.y=d},
$S:8}
C.evy.prototype={
$1(d){return this.a.Q=d},
$S:8}
C.evz.prototype={
$1(d){return this.a.z=d},
$S:8}
C.evA.prototype={
$0(){var w=this.a
return w.l(new C.evo(w))},
$S:0}
C.evo.prototype={
$0(){var w=this.a
return w.dy=!w.dy},
$S:0}
C.dOl.prototype={
$0(){var w=0,v=B.j(x.k),u,t=this,s,r,q
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.ha(B.a([C.hwT(),C.hwU()],x.D),x.K),$async$$0)
case 3:r=e
q=t.a
if(q.c==null){w=1
break}s=q.as
s.toString
s.l_(0,B.cU(J.t(r,1)))
q.l(new C.dOk(q,r))
case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:40}
C.dOk.prototype={
$0(){return this.a.d=x.m.a(J.t(this.b,0))},
$S:0}
C.dNW.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dNX.prototype={
$0(){return this.a.bZY(B.aZ(J.t(this.b,"group")))},
$S:0}
C.dNY.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dNZ.prototype={
$1(d){return A.a.b3(A.n.fP(A.n.D(A.h.R(d*255),0,255),16),2,"0")},
$S:326}
C.dOm.prototype={
$0(){return E.XT("kick",0,0.25)},
$S:0}
C.dO_.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dO0.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.dO1.prototype={
$0(){return E.XT("kick",0,0.5)},
$S:0}
C.dO2.prototype={
$0(){return G.dH(1300+this.a.RG.aL(900),"",40,0,0.2,"square")},
$S:0}
C.dO4.prototype={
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
u=w}if(u.cy!=null&&!A.d.aS(u.d.e,new C.dO3(u)))u.cy=null
u.id=0},
$S:0}
C.dO3.prototype={
$1(d){var w=this.a
return d.a===w.cy&&w.aAT(d)},
$S:z+10}
C.dNT.prototype={
$0(){var w,v,u=this,t=u.b
if(t)++u.a.p4
w=u.a
v=u.c
w.R8=t?"Yes! That is the "+v.toLowerCase()+".":"That is the "+v.toLowerCase()+". Keep looking for the "+w.p3.toLowerCase()+"."},
$S:0}
C.dNU.prototype={
$0(){var w=this.a
return w.l(w.gc9x())},
$S:0}
C.dNV.prototype={
$0(){return this.a.afg(null)},
$S:0}
C.dOb.prototype={
$0(){var w=this.a.as
return w==null?null:w.fl(0,B.J(["t","shot"],x.N,x.z))},
$S:0}
C.dOc.prototype={
$0(){return this.a.cGg(this.b.a)},
$S:0}
C.dOd.prototype={
$0(){return this.a.afg(this.b)},
$S:0}
C.dOe.prototype={
$1(d){var w=this.a
return w.l(new C.dOa(w,d))},
$S:6}
C.dOa.prototype={
$0(){return this.a.k4=this.b},
$S:0}
C.dOf.prototype={
$0(){var w=this.a
return w.l(new C.dO9(w,this.b))},
$S:0}
C.dO9.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dOg.prototype={
$0(){var w=this.a
return w.l(new C.dO8(w))},
$S:0}
C.dO8.prototype={
$0(){var w=this.a
return w.go=!w.go},
$S:0}
C.dOh.prototype={
$0(){var w=this.a
return w.l(new C.dO7(w))},
$S:0}
C.dO7.prototype={
$0(){var w=this.a,v=w.as
if(v!=null)v.fl(0,B.J(["t","reset"],x.N,x.z))
w.cy=null
w.db=0.5
w.dx=0.05
w.fr=1
w.fy=D.Mz},
$S:0}
C.dOi.prototype={
$0(){var w=this.a
return w.l(new C.dO6(w))},
$S:0}
C.dO6.prototype={
$0(){var w=this.a,v=!w.p2
w.p2=v
w.p4=0
w.cy=null
if(v)w.b0O()
else w.p3=null},
$S:0}
C.dOj.prototype={
$0(){var w=this.a
return w.l(new C.dO5(w))},
$S:0}
C.dO5.prototype={
$0(){var w=this.a
return w.ok=!w.ok},
$S:0}
C.c7A.prototype={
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
$S:271}
C.c7B.prototype={
$1(d){var w=new B.qH([],[]).og(d.data,!0)
if(x.f.b(w)&&J.t(w,"ngmyBody")!=null)this.a.a.$1(w)},
$S:684}
C.fsO.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)&&w.h(d,1)},
$S:234}
C.fsP.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)||w.h(d,1)},
$S:234}
C.fsQ.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)!==w.h(d,1)},
$S:234}
C.fsX.prototype={
$1(d){return!J.t(d,0)},
$S:234}
C.fsY.prototype={
$1(d){var w=J.a2(d)
return!(w.h(d,0)&&w.h(d,1))},
$S:234}
C.fsZ.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)&&w.h(d,1)&&!w.h(d,2)},
$S:234}
C.dQ1.prototype={
$1(d){return this.a.avC(0)},
$S:7}
C.dPG.prototype={
$0(){var w=this.b
return this.a.cx=new B.O(w,B.il1(),B.U(w).k("O<1,G>")).fI(0)},
$S:0}
C.dPJ.prototype={
$1(d){return""+d},
$S:82}
C.dQ2.prototype={
$1(d){return d.b==="buzzer"},
$S:z+7}
C.dPE.prototype={
$1(d){return this.a.avC(this.b)},
$S:7}
C.dPF.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="switch",a0="led",a1=this.a
a1.azp(0)
a1.ay=null
a1.ch=""
w=a1.e
switch(this.b){case 0:v=a1.n3(0,d,a1.my(0.15,0.3))
u=a1.n3(0,d,a1.my(0.15,0.62))
t=a1.n3(0,"and",a1.my(0.48,0.46))
s=a1.n3(0,a0,a1.my(0.82,0.46))
a1=t.a
w.push(new C.o_(v.a,a1,0))
w.push(new C.o_(u.a,a1,1))
w.push(new C.o_(a1,s.a,0))
break
case 1:v=a1.n3(0,d,a1.my(0.12,0.25))
u=a1.n3(0,d,a1.my(0.12,0.65))
r=a1.n3(0,"xor",a1.my(0.46,0.25))
q=a1.n3(0,"and",a1.my(0.46,0.65))
p=a1.azo(0,a0,a1.my(0.82,0.25),0)
o=a1.azo(0,a0,a1.my(0.82,0.65),0)
a1=v.a
n=r.a
w.push(new C.o_(a1,n,0))
m=u.a
w.push(new C.o_(m,n,1))
l=q.a
w.push(new C.o_(a1,l,0))
w.push(new C.o_(m,l,1))
w.push(new C.o_(n,p.a,0))
w.push(new C.o_(l,o.a,0))
break
case 2:k=a1.n3(0,"clock",a1.my(0.15,0.4))
j=a1.n3(0,"not",a1.my(0.45,0.65))
s=a1.n3(0,a0,a1.my(0.82,0.3))
i=a1.n3(0,"buzzer",a1.my(0.82,0.65))
a1=k.a
w.push(new C.o_(a1,s.a,0))
n=j.a
w.push(new C.o_(a1,n,0))
w.push(new C.o_(n,i.a,0))
break
default:h=a1.n3(0,d,a1.my(0.12,0.25))
g=a1.n3(0,d,a1.my(0.12,0.7))
f=a1.n3(0,"nor",a1.my(0.5,0.25))
e=a1.n3(0,"nor",a1.my(0.5,0.7))
s=a1.n3(0,a0,a1.my(0.86,0.25))
a1=f.a
w.push(new C.o_(g.a,a1,0))
n=e.a
w.push(new C.o_(n,a1,1))
w.push(new C.o_(h.a,n,0))
w.push(new C.o_(a1,n,1))
w.push(new C.o_(a1,s.a,0))}},
$S:0}
C.dPK.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.azp(0)
o.ay=this.b
o.ch=""
for(w=this.c,v=w.c,u=v-1,t=v===1,s=0;s<v;++s){r=t?0.5:0.22+0.56*s/u
q=o.x
p="c"+o.y++
o.d.n(0,p,new C.Dj(p,"switch",new B.k(0.14*q.a,r*q.b),0))}o.n3(0,w.e,o.my(0.86,0.5))},
$S:0}
C.dPz.prototype={
$1(d){return d.b==="switch"},
$S:z+7}
C.dPA.prototype={
$2(d,e){return A.h.aQ(d.c.b,e.c.b)},
$S:z+23}
C.dPB.prototype={
$1(d){return d.b===this.a.e},
$S:z+7}
C.dPC.prototype={
$0(){var w=this.a,v=this.b,u=v.c,t=u===1?"":"es"
v=v.e==="led"?"light":"buzzer"
w.ch="Keep the "+u+" switch"+t+" and the "+v+" on the board."
w.CW=!1},
$S:0}
C.dPD.prototype={
$0(){var w=this.b,v=this.a
if(w.length===0){v.ch="Perfect! Your circuit works for every combination."
v.CW=!0
v.aey(this.c)
if(v.ax)C.JP("bell",B.a([0,4,7,12],x.t),900,0.5)}else{v.ch="Not yet. "+A.d.gH(w)
v.CW=!1
if(v.ax)G.dH(140,"",250,0,0.3,"square")}},
$S:0}
C.dPL.prototype={
$0(){},
$S:0}
C.dPM.prototype={
$0(){return A.d.cO(this.a.e,this.b)},
$S:0}
C.dPN.prototype={
$0(){return this.a.cy=null},
$S:0}
C.dPI.prototype={
$0(){var w=this.a,v=this.b
w.d.U(0,v)
A.d.bq(w.e,new C.dPH(v))
w.cy=null},
$S:0}
C.dPH.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+11}
C.dPy.prototype={
$0(){var w=this.a,v=this.c
w.cy=w.n3(0,this.b,new B.k(w.x.a*(0.3+v.ah()*0.4),w.x.b*(0.2+v.ah()*0.6))).a},
$S:0}
C.dPW.prototype={
$0(){var w=this.a
return w.l(new C.dPV(w))},
$S:0}
C.dPV.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.dPX.prototype={
$2(d,e){var w=null,v=this.a,u=new B.au(e.b,e.d)
v.x=u
return B.ay(A.c2,B.jd(B.b4(w,w,w,new C.bdX(v,w),u),A.t,w),A.y,!1,w,w,w,w,w,w,w,w,w,new C.dPQ(v),w,w,w,new C.dPR(v),new C.dPS(v),new C.dPT(v),w,w,w,w,w,w,w,w,w,w,new C.dPU(v),w,w,w,!1,A.a3)},
$S:35}
C.dPU.prototype={
$1(d){return this.a.cbj(d.b)},
$S:56}
C.dPS.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.ckA(u)
if(t!=null){v.as=t
v.at=u
return}w=v.aAp(u)
if(w!=null){v.z=w
v.Q=v.d.h(0,w).c.aG(0,u)}},
$S:49}
C.dPT.prototype={
$1(d){var w,v,u=this.a
if(u.as!=null)u.at=d.b
else{w=u.z
if(w!=null){v=u.d.h(0,w)
if(v!=null){w=d.b
v.c=new B.k(A.h.D(w.a+u.Q.a,46,u.x.a-46),A.h.D(w.b+u.Q.b,46,u.x.b-46))}}}},
$S:17}
C.dPR.prototype={
$1(d){var w,v,u,t=this.a
if(t.as!=null){w=t.c2p(t.at)
if(w!=null&&w.a!==t.as){v=t.e
A.d.bq(v,new C.dPO(w))
u=t.as
u.toString
v.push(new C.o_(u,w.a,w.b))
B.kj()}}t.z=t.as=null},
$S:37}
C.dPO.prototype={
$1(d){var w=this.a
return d.b===w.a&&d.c===w.b},
$S:z+11}
C.dPQ.prototype={
$1(d){return this.a.ayg(d.b)},
$S:312}
C.dPY.prototype={
$0(){return this.a.bE4(this.b.a)},
$S:0}
C.dPZ.prototype={
$0(){return this.a.avC(this.b.a)},
$S:0}
C.dQ_.prototype={
$0(){var w=this.a
return w.l(new C.dPP(w))},
$S:0}
C.dPP.prototype={
$0(){var w=this.a
w.azp(0)
w.ay=null},
$S:0}
C.dQ0.prototype={
$0(){return this.a.cBX(this.b)},
$S:0}
C.cWW.prototype={
$0(){var w=this,v=null,u=B.h9(v,A.cM,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.n(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.cg,v,A.e4,A.ci)
u.f3()
return u},
$S:280}
C.dW0.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dW_.prototype={
$0(){return this.a.d=null},
$S:0}
C.dW2.prototype={
$2(d,e){if(!d&&this.b!=null)this.a.c4n()},
$S:143}
C.dW1.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.fte.prototype={
$0(){return I.aNd},
$S:z+40}
C.ftf.prototype={
$0(){return D.e1z},
$S:z+43}
C.ftg.prototype={
$0(){return D.dVh},
$S:z+13}
C.fth.prototype={
$0(){return D.esY},
$S:z+14}
C.fti.prototype={
$0(){return D.eaS},
$S:z+15}
C.ftj.prototype={
$0(){return I.aN4},
$S:z+16}
C.ftk.prototype={
$0(){return D.eqL},
$S:z+17}
C.ftl.prototype={
$0(){return I.aNc},
$S:z+12}
C.ftm.prototype={
$0(){return D.dXy},
$S:z+19}
C.f8b.prototype={
$2(d,e){return new C.agC(e,$.bHw()[e],new C.f8a(e,this.a),null)},
$S:z+20}
C.f8a.prototype={
$0(){var w=this.a,v=L.aKC.h(0,$.bHw()[w].a)
$.au0=v==null?"music":v
B.a8(this.b,!1).cf(B.ek(new C.f88(w),!1,null,x.H))},
$S:0}
C.f88.prototype={
$1(d){return $.bHw()[this.a].e.$0()},
$S:41}
C.f8c.prototype={
$2(d,e){return new C.afr(e,D.aD_[e],new C.f89(this.a,e),null)},
$S:z+21}
C.f89.prototype={
$0(){return this.a.d.$1(D.aD_[this.b])},
$S:0}
C.f7S.prototype={
$0(){return this.a.as=!0},
$S:0}
C.f7R.prototype={
$0(){return this.a.as=!1},
$S:0}
C.f7H.prototype={
$0(){var w=this.a
w.ch=0
w.as=!1},
$S:0}
C.f7I.prototype={
$1(d){return this.boL(d)},
boL(d){var w=0,v=B.j(x.I),u,t=this,s,r,q
var $async$$1=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:r=t.a
r.grd().sp(0,d/t.b)
r.gK7().sp(0,0.5)
w=3
return B.b($.aU.glT(),$async$$1)
case 3:r=$.aU.aA$.x.h(0,r.f)
s=r==null?null:r.gbg()
if(!(s instanceof B.ox))throw B.V(B.bd("closed"))
q=C
w=4
return B.b(s.lF(t.c),$async$$1)
case 4:u=q.fS4(f,t.d,t.e)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$$1,v)},
$S:751}
C.f7J.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.f7G(w,d))},
$S:6}
C.f7G.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.f7K.prototype={
$0(){return this.a.ch=-1},
$S:0}
C.f7Q.prototype={
$1(d){var w=this
return new B.e9(new C.f7P(w.a,w.b,w.c,w.d),null)},
$S:21}
C.f7P.prototype={
$2(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=x.w,a2=B.aH(a3,a0,a1).w
a1=B.aH(a3,a0,a1).w
w=x.p
v=B.a([D.h0o,A.at,D.h6Z,A.ad],w)
for(u=d.d,t=d.a,s=x.G,r=d.b,q=d.c,p=0;p<3;p=o){o=p+1
n=B.c("SLAB "+o,a0,a0,a0,a0,a0,a0,D.fQP,a0,a0,a0)
m=new B.aL(12,12)
l=new B.aL(12,12)
l=B.a([new B.bz(1,A.ba,B.aQ(a0,A.M,!1,a0,!0,A.t,a0,B.aR(),r[p],a0,a0,a0,a0,a0,2,new B.ej(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Title",a0,M.Lu,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b7(4,new B.bb(m,m,m,m),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ag,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jK,!0,A.a8,a0,A.as,a0,a0,a0,a0),a0),A.aa,new B.bz(2,A.ba,B.aQ(a0,A.M,!1,a0,!0,A.t,a0,B.aR(),q[p],a0,a0,a0,a0,a0,2,new B.ej(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Small line",a0,M.Lu,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b7(4,new B.bb(l,l,l,l),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ag,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jK,!0,A.a8,a0,A.as,a0,a0,a0,a0),a0)],w)
m=B.a([],w)
for(k=0;k<30;++k){j=D.dG4[k]
i=new B.aL(12,12)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.A(t.a.c.d,s)
t.w=h}g=A.d.gH(h).j(0.3)}else g=A.c.j(0.06)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.A(t.a.c.d,s)
t.w=h}f=A.d.gH(h)}else f=A.bC
e=new B.az(f,u[p].B(0,j)?1.8:1,A.r,-1)
m.push(B.ay(a0,B.r(a0,B.W(j,u[p].B(0,j)?A.c:A.aR,a0,a0,a0,22),A.f,a0,a0,new B.q(g,a0,new B.bE(e,e,e,e),new B.bb(i,i,i,i),a0,a0,A.o),a0,a0,a0,A.eM,a0,a0,a0,42),A.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new C.f7N(a4,p,u,j),a0,a0,a0,a0,a0,a0,!1,A.a3))}A.d.u(v,B.a([n,A.ak,new B.c2(A.aK,A.e,A.j,A.m,a0,A.p,a0,0,l,a0),A.Q,new B.a6(a0,44,B.cj(m,a0,a0,a0,a0,a0,A.aK,!1),a0),A.ay],w))}v.push(B.bR(A.Bb,a0,new C.f7O(t,r,q,u,a3),a0))
return new B.C(new B.R(0,0,0,a2.f.d),B.bo(!0,new B.cV(new B.b_(0,1/0,0,a1.a.b*0.86),B.cj(v,a0,a0,A.wM,a0,a0,A.ah,!0),a0),!0,!1,A.ae,!0,!0),a0)},
$S:104}
C.f7N.prototype={
$0(){var w=this
return w.a.$1(new C.f7M(w.b,w.c,w.d))},
$S:0}
C.f7M.prototype={
$0(){var w=this.c
this.b[this.a]=w
return w},
$S:0}
C.f7O.prototype={
$0(){var w=this,v=w.a
v.l(new C.f7L(v,w.b,w.c,w.d))
B.a8(w.e,!1).P(null)},
$S:0}
C.f7L.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this
for(w=m.d,v=m.c,u=m.a,t=m.b,s=x.N,r=x.Z,q=0;q<3;++q){p=u.y
if(p===$){p=B.A(u.a.c.f,s)
u.y=p
o=p}else o=p
n=A.a.i(t[q].a.a)
if(n.length===0)n=o[q]
p[q]=n
p=u.z
if(p===$){p=B.A(u.a.c.r,s)
u.z=p}p[q]=A.a.i(v[q].a.a)
p=u.x
if(p===$){p=B.A(u.a.c.e,r)
u.x=p}p[q]=w[q]}},
$S:0}
C.f8_.prototype={
$0(){var w=this.a
return w.l(new C.f7Z(w))},
$S:0}
C.f7Z.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.f80.prototype={
$0(){return E.uJ(this.b,this.a.f,"scene")},
$S:0}
C.f81.prototype={
$2(d,e){var w,v=null,u=this.b.d
u=B.ap(A.d.gH(u),A.d.gak(u),0.4)
u.toString
w=this.a.gK7().x
w===$&&B.d()
return new B.bQ(new B.q(v,v,v,v,v,new B.c_(D.b54,0.9,A.x,v,0,B.a([u.j(0.06+0.03*w),A.c4],x.O),v,v),A.o),A.bl,v,v)},
$S:298}
C.f82.prototype={
$2(d,e){var w=null,v=Math.min(e.b-36,350),u=this.a
return B.at(new B.dy(A.dt,A.A,A.f,B.c9(new B.hQ(B.a([u.grd(),u.gK7()],x.dS)),new C.f7Y(u,this.b,v),w),w),w,w,w)},
$S:217}
C.f7Y.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=s.grd().x
r===$&&B.d()
w=r<0.9?1:1-C.buf(r,0.9,0.98)
v=s.gK7().x
v===$&&B.d()
u=A.dN.aw(0,v)
switch(s.gazq().a){case 0:s=s.bDf(t.b,r,u,t.c)
break
case 1:s=s.bU6(t.b,r,u,t.c)
break
case 2:s=s.cGJ(t.b,r,u,t.c)
break
case 3:s=s.bG4(t.b,r,u,t.c)
break
case 4:s=s.bJs(t.b,r,u,t.c)
break
case 5:s=s.cbk(t.b,r,u,t.c)
break
default:s=null}return B.d0(s,w)},
$S:153}
C.f83.prototype={
$2(d,e){var w=null,v=B.abL(this.b),u=this.c.d,t=B.ap(A.d.gH(u),A.d.gak(u),0.4)
t.toString
u=B.ap(A.d.gH(u),A.d.gak(u),0.4)
u.toString
u=v.cPO(t,A.bC,u,3.5)
t=this.a
v=t.grd().x
v===$&&B.d()
return B.Zi(B.lz(w,w,w,w,1,0,w,new C.f7X(t),A.h.D(v,0,1)),u)},
$S:1910}
C.f7X.prototype={
$1(d){var w=this.a
w.grd().sp(0,d)
if(w.as)w.l(new C.f7T(w))},
$S:6}
C.f7T.prototype={
$0(){return this.a.as=!1},
$S:0}
C.f84.prototype={
$0(){var w=this.a
w.grd().sp(0,0)
w.a06()},
$S:0}
C.f85.prototype={
$1(d){var w=this.a
w.l(new C.f7W(w,d))
if(w.as)w.a06()},
$S:6}
C.f7W.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.f86.prototype={
$0(){var w=this.a
w.l(new C.f7V(w,this.b))
w.grd().sp(0,0)
if(w.as)w.a06()},
$S:0}
C.f7V.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.f87.prototype={
$0(){var w=this.a
return w.l(new C.f7U(w,this.b))},
$S:0}
C.f7U.prototype={
$0(){var w=B.A(this.b,x.G)
return this.a.w=w},
$S:0}
C.f7E.prototype={
$2(d,e){return A.h.aQ(d.a,e.a)},
$S:1911}
C.f7F.prototype={
$1(d){return d.b},
$S:1912}
C.dqY.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+4}
C.dqZ.prototype={
$1(d){return d.b===this.a},
$S:z+8}
C.dqV.prototype={
$1(d){return d.a===this.a&&d.b===this.b},
$S:z+4}
C.dqW.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dqX.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dr_.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dr0.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dr1.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dr2.prototype={
$1(d){return d.d<this.a.ax},
$S:z+25}
C.dr3.prototype={
$1(d){return this.a.ax-d.f>d.e},
$S:z+26}
C.dr4.prototype={
$1(d){return this.a.ax-d.c>900},
$S:z+27}
C.dr5.prototype={
$1(d){return this.a.ax-d.d>700},
$S:z+28}
C.dr6.prototype={
$1(d){return this.a.ax-d.d>1100},
$S:z+29}
C.dr7.prototype={
$1(d){return this.a.ax-d.d>4200},
$S:z+30}
C.euD.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.eus.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.euu.prototype={
$2(d,e){return d+e.d*7+A.n.F(A.a.gX(e.b),97)},
$S:z+31}
C.euv.prototype={
$2(d,e){return d+A.n.F(A.a.gX(e.a),31)+A.n.F(A.a.gX(e.b),17)},
$S:z+32}
C.euy.prototype={
$1(d){var w=D.n2.h(0,d.b),v=w.e,u=v.length,t=w.a
return u!==0?t+" ("+v[A.n.F(d.d,u)]+")":t},
$S:z+33}
C.euz.prototype={
$3(d,e,f){var w,v,u,t,s=this,r=s.a,q=r.d.b,p=B.U(q),o=x.dg,n=B.A(new B.ei(new B.cR(new B.X(q,new C.euA(d),p.k("X<1>")),new C.euB(r),p.k("cR<1,rt?>")),o),o.k("K.E"))
r=n.length
if(r===0||f>4){if(e.length>1)s.b.push(A.d.aK(e,"  \u2192  "))
return}for(q=s.c,p=f+1,o=x.N,w=s.b,v=0;v<n.length;n.length===r||(0,B.H)(n),++v){u=n[v]
if(w.length>=6)return
t=B.A(e,o)
t.push(q.$1(u))
s.$3(u,t,p)}},
$S:z+34}
C.euA.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.euB.prototype={
$1(d){return this.a.d.a.h(0,d.b)},
$S:z+35}
C.euw.prototype={
$1(d){return D.n2.h(0,d.b).c===D.ya},
$S:z+55}
C.eux.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.ev2.prototype={
$1(d){var w=this.a,v=d.a,u=A.h.D((v-w.f.a)/1e6,0,0.05)
w.f=d
w=w.d
w.wc(0,u)
w.a89(A.n.aq(v,1000))},
$S:7}
C.euC.prototype={
$0(){},
$S:0}
C.euo.prototype={
$0(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$$0=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$$0)
case 6:e.aC("String","ngmy_core_reaction_lab_v1",s.a.d.aj())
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
C.euF.prototype={
$1(d){var w=null,v=this.a.b
return B.bo(!0,B.x(B.a([A.Q,B.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.W(D.n2.h(0,v).b,D.n2.h(0,v).d,w,w,w,w),w,w,w,w,w,!1,w,w,w,w,w,D.hi8,w,B.c(D.n2.h(0,v).a,w,w,w,w,w,w,A.h8,w,w,w),w,w,w),B.dO(!1,w,w,w,!0,w,w,w,!0,w,w,A1.atI,w,w,w,w,new C.euE(d),!1,w,w,w,w,w,w,w,D.h9F,w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p),!0,!1,A.ae,!0,!0)},
$S:26}
C.euE.prototype={
$0(){B.a8(this.a,!1).P(!0)
return null},
$S:0}
C.euH.prototype={
$1(d){var w,v,u,t=null,s=B.aH(d,t,x.w).w,r=B.a([D.eF5],x.p)
for(w=0;w<6;++w){v=D.aDm[w]
u=B.c(v.a,t,t,t,t,t,t,A.h8,t,t,t)
r.push(B.dO(!1,t,t,t,!0,t,t,t,!0,t,t,D.c5m,t,t,t,t,new C.euG(d,v),!1,t,t,t,t,t,B.c(v.b,t,t,t,t,t,t,A.n9,t,t,t),t,u,t,t,t))}return B.bo(!0,new B.cV(new B.b_(0,1/0,0,s.a.b*0.7),B.cj(r,t,t,D.bK4,t,t,A.ah,!0),t),!0,!1,A.ae,!0,!0)},
$S:26}
C.euG.prototype={
$0(){B.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.eur.prototype={
$1(d){var w=null
return B.es(B.a([B.bM(!1,A.dF,w,w,!0,w,w,w,new C.eup(d),w,w),B.bM(!1,A.Fa,w,w,!0,w,w,w,new C.euq(d),w,w)],x.p),w,w,L.m7,D.h79,w,w,w,w,D.h9Z,w)},
$S:18}
C.eup.prototype={
$0(){B.a8(this.a,!1).P(!1)
return null},
$S:0}
C.euq.prototype={
$0(){B.a8(this.a,!1).P(!0)
return null},
$S:0}
C.ev0.prototype={
$0(){var w=this.a
return w.l(new C.ev_(w))},
$S:0}
C.ev_.prototype={
$0(){return this.a.r=!1},
$S:0}
C.ev1.prototype={
$2(d,e){var w,v,u,t=null,s=new B.au(e.b,e.d),r=this.a
if(!r.w){w=r.d
w.cy=s
B.nD(new C.euR(r,s))}else{w=r.d
if(!w.cy.B(0,s))w.cy=s}v=r.r
u=w.a.a===0&&r.w?D.bfF:t
v=B.a([B.b4(u,t,t,new C.bjV(w,v,new C.euS(r),new C.euT(r),w),s)],x.p)
if(!r.r&&r.w)v.push(B.ao(t,new B.dt(!0,B.c9(w,new C.euU(r),t),t),t,t,10,10,6,t))
if(r.ax)v.push(r.bLa())
return B.ay(A.c2,B.jd(new B.an(A.a0,t,A.b_,A.t,v,t),A.t,t),A.y,!1,t,t,t,t,t,t,t,t,t,new C.euV(r),t,r.gclZ(),t,new C.euW(r),new C.euX(r),new C.euY(r),t,t,t,t,t,t,t,t,t,t,new C.euZ(r),t,t,t,!1,A.a3)},
$S:35}
C.euR.prototype={
$0(){return this.a.adE(this.b)},
$S:0}
C.euZ.prototype={
$1(d){return this.a.cEs(d.b)},
$S:56}
C.euX.prototype={
$1(d){return this.a.cm_(d.b)},
$S:49}
C.euY.prototype={
$1(d){return this.a.cm0(d.b)},
$S:17}
C.euW.prototype={
$1(d){return this.a.b4o()},
$S:37}
C.euV.prototype={
$1(d){return this.a.aek(d.b)},
$S:312}
C.euS.prototype={
$0(){return this.a.z},
$S:697}
C.euT.prototype={
$0(){return this.a.Q},
$S:336}
C.euU.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.a.bPq()
if(p.length===0)return A.bL
w=A.w.j(0.55)
v=B.p(14)
u=B.M(A.bC,A.r,1)
t=B.a([D.h4I,A.cT],x.p)
for(s=p.length,r=0;r<p.length;p.length===s||(0,B.H)(p),++r)t.push(B.c(p[r],q,2,A.a2,q,q,q,A.aYj,q,q,q))
return B.r(q,B.x(t,A.B,q,A.e,A.O,0,A.p),A.f,q,q,new B.q(w,q,u,v,q,q,A.o),q,q,q,q,A.hi,q,q,q)},
$S:65}
C.eut.prototype={
$4(d,e,f,g){var w=null,v=e.j(0.2),u=B.p(12),t=B.M(e.j(0.6),A.r,1),s=x.p
return new B.C(A.ed,B.B(B.a([B.r(w,B.W(d,e,w,w,w,21),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,38,w,w,w,w,w,38),A.bb,B.E(B.x(B.a([B.c(f,w,w,w,w,w,w,Ai.Ln,w,w,w),A.bD,B.c(g,w,w,w,w,w,w,F.ack,w,w,w)],s),A.B,w,A.e,A.j,0,A.p),1)],s),A.B,w,A.e,A.j,0,w,w),w)},
$S:1913}
C.euN.prototype={
$0(){var w=this.a.c
w.toString
return B.a8(w,!1).hQ()},
$S:0}
C.euO.prototype={
$0(){var w=this.a
return w.l(new C.euM(w))},
$S:0}
C.euM.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.euP.prototype={
$0(){var w=this.a
return w.l(new C.euL(w))},
$S:0}
C.euL.prototype={
$0(){var w=this.a,v=!w.ay
w.ay=v
w.d.db=v},
$S:0}
C.euQ.prototype={
$0(){var w=this.a
return w.l(new C.euK(w))},
$S:0}
C.euK.prototype={
$0(){return this.a.r=!0},
$S:0}
C.euJ.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=B.a([],x.s)
for(w=D.n2.gdS(D.n2),w=w.gad(w);w.A();){v=w.gN(w)
if(v.b.c===e)p.push(v.a)}w=B.c(d,q,q,q,q,q,q,B.n(q,q,A.c.j(0.45),q,q,q,q,q,q,q,q,9.5,q,q,A.u,q,q,!0,q,1.4,q,q,q,q,q,q),q,q,q)
v=x.p
u=B.a([],v)
for(t=p.length,s=this.a,r=0;r<p.length;p.length===t||(0,B.H)(p),++r)u.push(s.czc(p[r]))
return new B.C(A.OS,B.x(B.a([new B.C(A.aot,w,q),B.B(u,A.m,q,A.e,A.j,0,q,q)],v),A.B,q,A.e,A.j,0,A.p),q)},
$S:z+37}
C.euI.prototype={
$0(){return this.a.cbr(this.b)},
$S:0}
C.dqU.prototype={
$0(){var w=this,v=null,u=B.h9(v,A.cM,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.n(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.cg,v,A.e4,A.ci)
u.f3()
return u},
$S:280}
C.bQG.prototype={
$1(d){return d.r<=0},
$S:z+38}
C.bQR.prototype={
$1(d){var w=this.a
return d.a===w||d.c===w},
$S:z+9}
C.bQM.prototype={
$1(d){var w=this,v=d.a,u=w.a
if(!(v===u&&d.b===w.b&&d.c===w.c&&d.d===w.d))v=v===w.c&&d.b===w.d&&d.c===u&&d.d===w.b
else v=!0
return v},
$S:z+9}
C.bQS.prototype={
$1(d){return this.a.N2(d)&&!d.x},
$S:z+0}
C.bQT.prototype={
$2(d,e){return Math.max(d,this.a.aD8(e))},
$S:z+6}
C.bQV.prototype={
$2(d,e){var w=this.a
return w.bX(0,d.a+"."+e,new C.bQW(w))},
$S:z+5}
C.bQW.prototype={
$0(){return this.a.a},
$S:100}
C.bQU.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:74}
C.bQX.prototype={
$2(d,e){var w=this.a
return w.bX(0,this.b.$1(this.c.$2(d,e)),new C.bQY(w))},
$S:z+5}
C.bQY.prototype={
$0(){return this.a.a},
$S:100}
C.bQI.prototype={
$2(d,e){var w=this.a
return w.bX(0,d.a+"."+e,new C.bQJ(w))},
$S:z+5}
C.bQJ.prototype={
$0(){return this.a.a},
$S:100}
C.bQH.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:74}
C.bQK.prototype={
$2(d,e){var w=this.a
return w.bX(0,this.b.$1(this.c.$2(d,e)),new C.bQL(w))},
$S:z+5}
C.bQL.prototype={
$0(){return this.a.a},
$S:100}
C.bQF.prototype={
$1(d){var w=this.a
return d!==w&&d.b==="battery"&&d.e===1.5&&!d.x&&Math.abs(d.fr)>0.5*Math.abs(w.fr)},
$S:z+0}
C.bQZ.prototype={
$1(d){var w=this.a
if(!(d.a===w&&d.b===this.b))w=d.c===w&&d.d===this.b
else w=!0
return w},
$S:z+9}
C.bQN.prototype={
$1(d){return d!==this.b&&this.a.aJx(d)&&Math.abs(d.fr)>0.0005},
$S:z+0}
C.bQQ.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bQP.prototype={
$1(d){return d.fx>=this.a&&!d.x},
$S:z+0}
C.bQO.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bL_.prototype={
$1(d){return d.Q>0.05},
$S:z+0}
C.bL0.prototype={
$2(d,e){return Math.max(d,e.Q)},
$S:z+6}
C.bKZ.prototype={
$2(d,e){return new B.ab(A.aZ,A.b1,A.x,e,D.dfr,null).aB(0,d)},
$S:1914}
C.cuy.prototype={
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
$S:197}
C.fYA.prototype={
$1(d){var w
$.T()
w=B.L()
w.r=d.gp(0)
return w},
$S:1915}
C.fYC.prototype={
$2(d,e){var w
$.T()
w=B.L()
w.b=A.ab
w.c=e
w.r=d.gp(0)
w.d=A.bF
return w},
$S:1916}
C.fYD.prototype={
$5(d,e,f,g,h){return B.bv(new B.a1(d,e,d+f,e+g),new B.aL(h,h))},
$4(d,e,f,g){return this.$5(d,e,f,g,5)},
$S:1917}
C.fYB.prototype={
$3(d,e,f){var w
$.T()
w=B.L()
w.san(new B.ab(A.aZ,A.b1,A.x,B.a([e,f],x.O),null,null).aB(0,d))
return w},
$S:1918}
C.bKC.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.bKD.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bKB(w))},
$S:0}
C.bKB.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bKE.prototype={
$0(){return B.a([],x.F)},
$S:1919}
C.bKF.prototype={
$1(d){return this.a.by(d).a>15e5},
$S:389}
C.bKG.prototype={
$0(){var w,v,u
J.bHI(this.b)
w=this.a
if(w.c==null)return
v=this.c
if(w.a.c.rO(v))if(C.hhT(v.b))w.b3T(v)
else w.a1i(v)
else{u=w.a.c.bgy(v)
w.afS(u==null?"The "+$.qS().h(0,v.b).b+" is off. Give it power first.":u)}},
$S:0}
C.bKA.prototype={
$1(d){return new B.e9(new C.bKx(this.a,this.b),null)},
$S:21}
C.bKx.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p=null,o=this.b,n=new C.bKy(this.a,o,a3),m=$.qS(),l=o.b,k=m.h(0,l).d,j=A.h.R(o.ch/1.04),i=new C.bKz(o,n,k),h=B.p(26),g=B.M(k.j(0.55),A.r,1.4),f=x.V,e=B.a([new B.ad(0,A.I,k.j(0.25),A.J,26)],f),d=B.r(p,p,A.f,p,p,new B.q(A.aY,p,p,B.p(3),p,p,A.o),p,4,p,p,p,p,p,42),a0=k.j(0.2),a1=B.M(k,A.r,1)
a1=B.r(p,B.at(B.c(m.h(0,l).c,p,p,p,p,p,p,A.p5,p,p,p),p,p,p),A.f,p,p,new B.q(a0,p,a1,p,p,p,A.a7),p,42,p,p,p,p,p,42)
a0=x.p
w=B.E(B.x(B.a([B.c(m.h(0,l).b,p,1,A.a2,p,p,p,A.jJ,p,p,p),D.h4x],a0),A.B,p,A.e,A.j,0,A.p),1)
v=k.j(0.2)
u=B.p(14)
t=B.M(k,A.r,1)
u=B.B(B.a([a1,A.bb,w,B.r(p,B.c(""+A.h.R(o.ch*100)+"%",p,p,p,p,p,p,B.n(p,p,k,p,p,p,p,p,p,p,p,15,p,p,A.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.f,p,p,new B.q(v,p,t,u,p,p,A.o),p,p,p,p,A.mf,p,p,p)],a0),A.m,p,A.e,A.j,0,p,p)
t=A.w.j(0.35)
v=B.p(18)
w=B.M(A.dq,A.r,1)
a1=30+28*o.ch
s=B.p(8)
r=B.a([k.j(0.85),A.aD],x.O)
q=B.M(A.aF,A.r,2)
f=B.a([new B.ad(0,A.I,k.j(0.5),A.J,14)],f)
v=B.r(p,B.at(B.db(p,B.at(new B.dy(A.dP,A.A,A.f,new B.C(A.hO,B.c(m.h(0,l).c,p,p,p,p,p,p,A.mv,p,p,p),p),p),p,p,p),p,p,A.b4,new B.q(p,p,q,s,f,new B.ab(A.aC,A.aG,A.x,r,p,p),A.o),A.eQ,p,a1*0.58,p,p,p,p,p,a1),p,p,p),A.f,p,p,new B.q(t,p,w,v,p,p,A.o),p,120,p,p,p,p,p,1/0)
i=B.B(B.a([i.$2("1\xd7",1),i.$2("2\xd7",2),i.$2("3\xd7",3),i.$2("4\xd7",4),i.$2("5\xd7",5)],a0),A.m,p,A.e,A.j,0,p,p)
w=B.aK(p,p,p,p,B.W(A.as_,k,p,p,p,30),p,p,p,new C.bKt(n,o),p,p,p,p,p,p)
t=B.abL(a2).bg1(k,A.bC,k.j(0.2),A.c,8)
o=B.B(B.a([w,B.E(B.Zi(B.lz(p,p,p,p,5.2,1,p,n,A.h.D(o.ch,1,5.2)),t),1),B.aK(p,p,p,p,B.W(A.a3u,k,p,p,p,30),p,p,p,new C.bKu(n,o),p,p,p,p,p,p)],a0),A.m,p,A.e,A.j,0,p,p)
return B.bo(!0,B.r(p,B.x(B.a([d,A.ad,u,A.ay,v,A.ad,i,A.at,o,B.B(B.a([B.E(B.c(j<=1?"Normal size":"About "+j+" times the normal size",p,p,p,p,p,p,P.hq,p,p,p),1),B.bM(!1,A4.aZe,p,p,!0,p,p,p,new C.bKv(a2),p,B.fO(p,p,k.j(0.25),p,p,p,p,p,p,p,p,A.c,p,p,p,p,p,A.tf,p,p,p,p,p,p,p,p))],a0),A.m,p,A.e,A.j,0,p,p)],a0),A.m,p,A.e,A.O,0,A.p),A.f,p,p,new B.q(p,p,g,h,e,D.cch,A.o),p,p,p,A.CA,D.bGI,p,p,p),!0,!1,A.ae,!0,!0)},
$S:83}
C.bKy.prototype={
$1(d){var w=this.a
w.l(new C.bKr(this.b,d))
this.c.$1(new C.bKs())
w.a.toString},
$S:6}
C.bKr.prototype={
$0(){return this.a.ch=A.h.D(this.b,1,5.2)},
$S:0}
C.bKs.prototype={
$0(){},
$S:0}
C.bKz.prototype={
$2(d,e){var w=this,v=null,u=Math.abs(w.a.ch-e)<0.05,t=u?w.c.j(0.28):A.c.j(0.06),s=B.p(14),r=u?w.c:A.bC
r=B.M(r,A.r,u?2:1)
return B.E(B.ay(v,B.db(v,B.at(new B.dy(A.dt,A.A,A.f,B.c(d,v,v,v,v,v,v,B.n(v,v,u?w.c:A.af,v,v,v,v,v,v,v,v,14,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v),v,v,v),v,v,A.b4,new B.q(t,v,r,s,v,v,A.o),A.h2,v,v,v,A.kR,A.ta,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.bKw(w.b,e),v,v,v,v,v,v,!1,A.a3),1)},
$S:712}
C.bKw.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bKt.prototype={
$0(){return this.a.$1(this.b.ch-0.4)},
$S:0}
C.bKu.prototype={
$0(){return this.a.$1(this.b.ch+0.4)},
$S:0}
C.bKv.prototype={
$0(){B.a8(this.a,!1).P(null)
return null},
$S:0}
C.bKW.prototype={
$2(d,e){var w
if(d==="short"){G.dH(1800,"",120,0,0.55,"noise")
G.dH(200,"",160,2.2,0.4,"saw")
B.fX()
w=this.a
if(w.c!=null)w.afS("Short circuit! The power source was joined straight back to itself with nothing to use the power, so it is getting very hot. Put a bulb or another part between the + and the \u2212, or add a fuse.")}if(d==="overload"){G.dH(260,"",220,-0.6,0.35,"saw")
w=this.a
if(w.c!=null)w.afS("\u26a0 Overloaded! The "+$.qS().h(0,e.b).b+" can only give about "+A.h.a7(w.a.c.AY(e),2)+" amps but your gadgets are asking for "+A.h.a7(e.cx,2)+" amps. Its volts sag, so gadgets may switch off. Take some gadgets off, or use a bigger battery.")}if(d==="burn"){w=this.a
if(w.c!=null)w.afS("Burnt out! "+e.ay)
G.dH(140,"",320,0,0.6,"noise")
G.dH(900,"",160,1.5,0.35,"square")}},
$S:z+42}
C.bKX.prototype={
$0(){},
$S:0}
C.bK1.prototype={
$0(){},
$S:0}
C.bKY.prototype={
$1(d){return Math.abs(d.c-this.a)<0.16&&Math.abs(d.d-this.b)<0.1},
$S:z+0}
C.bKV.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.au(e.b,e.d)
o.at=n
w=o.a.c
v=o.d
u=o.y
t=o.z
s=o.x
r=this.b
q=x.p
n=B.a([B.ay(A.c2,new B.dS(B.b4(p,p,p,new C.aky(w,v,u,t,s,r==null?A.ji:r,p),n),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bKP(o),new C.bKQ(o),new C.bKR(o),p,p,p,p,p,p,p,p,p,p,new C.bKS(o),p,p,p,!1,A.a3)],q)
if(o.a.c.a.length===0)n.push(D.beX)
w=o.ay
if(w!=null){v=B.p(14)
u=B.M(A.cR,A.r,1)
n.push(B.ao(p,B.ay(p,B.r(p,B.B(B.a([D.fVO,B.E(B.c(w,p,p,p,p,p,p,D.fNI,p,p,p),1)],q),A.B,p,A.e,A.j,0,p,p),A.f,p,p,new B.q(D.bl0,p,u,v,p,p,A.o),p,p,p,p,A.nD,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bKT(o),p,p,p,p,p,p,!1,A.a3),p,p,10,10,8,p))}if(o.x!=null){o=B.B(B.a([D.bMe,new E.fJ(A.zz,"Cut wire",new C.bKU(o),A.c7,p)],q),A.m,p,A.e,A.j,0,p,p)
w=B.p(18)
n.push(B.ao(8,B.r(p,o,A.f,p,p,new B.q(F.Ze,p,B.M(A.bC,A.r,1),w,p,p,A.o),p,p,p,p,F.an4,p,p,p),p,p,12,12,p,p))}else{w=o.e
if(w!=null&&A.d.q(o.a.c.a,w)){w=o.e
w.toString
n.push(B.ao(8,o.cmz(w),p,p,10,10,p,p))}}return B.jd(new B.an(A.a0,p,A.b_,A.t,n,p),A.t,p)},
$S:279}
C.bKQ.prototype={
$1(d){var w,v,u,t=this.a,s=d.b,r=t.baK(s)
if(r!=null){t.l(new C.bKN(t,r,d))
return}w=t.b4y(s)
if(w!=null){t.Q=w
v=w.c
u=t.at
t.as=new B.k(v*u.a,w.d*u.b).aG(0,s)
t.l(new C.bKO(t,w))}},
$S:49}
C.bKN.prototype={
$0(){var w=this.a
w.y=this.b
w.z=this.c.b},
$S:0}
C.bKO.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bKR.prototype={
$1(d){var w=this.a
if(w.y!=null)w.l(new C.bKL(w,d))
else if(w.Q!=null)w.l(new C.bKM(w,d.b.Z(0,w.as)))},
$S:17}
C.bKL.prototype={
$0(){return this.a.z=this.b.b},
$S:0}
C.bKM.prototype={
$0(){var w,v=this.a,u=v.Q
u.toString
w=this.b
u.c=A.h.D(w.a/v.at.a,0.14,0.86)
u=v.Q
u.toString
u.d=A.h.D(w.b/v.at.b,0.08,0.92)},
$S:0}
C.bKP.prototype={
$1(d){var w,v,u,t=this.a
if(t.y!=null&&t.z!=null){w=t.z
w.toString
v=t.baK(w)
if(v!=null&&v.a!==t.y.a){w=t.a.c
u=t.y
if(w.amB(u.a,u.b,v.a,v.b)!=null)G.dH(1500,"",40,0,0.22,"square")}}t.Q=t.z=t.y=null
t.afQ()},
$S:37}
C.bKS.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.b4y(u)
if(t!=null){v.l(new C.bKI(v,t))
if(D.mp.am(0,t.b))v.cx2(t)
w=new B.Y(Date.now(),0,!1)
if(v.r===t&&w.by(v.w).a<38e4){v.l(new C.bKJ(v,t))
v.r=null}else{v.r=t
v.w=w}v.a.toString
return}v.l(new C.bKK(v,v.cK1(u)))},
$S:56}
C.bKI.prototype={
$0(){var w,v=this.a,u=v.d=this.b
v.x=null
v=u.b
if(v==="switch"){w=!u.w
u.w=w
G.dH(w?1700:1100,"",30,0,0.45,"noise")}if(v==="crank"){u.f=Math.min(1,u.f+0.35)
G.dH(200,"",70,0,0.2,"saw")}},
$S:0}
C.bKJ.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
C.bKK.prototype={
$0(){var w=this.a
w.x=this.b
w.e=w.d=null},
$S:0}
C.bKT.prototype={
$0(){var w=this.a
return w.l(new C.bKH(w))},
$S:0}
C.bKH.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bKU.prototype={
$0(){var w=this.a
A.d.U(w.a.c.b,w.x)
w.x=null
G.dH(300,"",50,0,0.35,"noise")
w.afQ()},
$S:0}
C.bK2.prototype={
$0(){return this.a.bt4(this.b)},
$S:0}
C.bKo.prototype={
$5$max$min(d,e,f,g,h){var w=null
return B.B(B.a([B.c(d,w,w,w,w,w,w,D.fHO,w,w,w),B.E(B.lz(this.b.d,w,w,w,g,h,w,new C.bKq(this.a,f),A.h.D(e,h,g)),1)],x.p),A.m,w,A.e,A.j,0,w,w)},
$3(d,e,f){return this.$5$max$min(d,e,f,1,0)},
$S:1920}
C.bKq.prototype={
$1(d){var w=this.a
w.l(new C.bKp(this.b,d))
w.a.toString},
$S:6}
C.bKp.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bKn.prototype={
$2(d,e){var w=null,v=A.c.j(0.06),u=B.p(10)
return B.E(B.r(w,B.x(B.a([B.c(d,w,w,w,w,w,w,A.aXS,w,w,w),B.c(e,w,w,w,w,w,w,D.fKD,w,w,w)],x.p),A.m,w,A.e,A.j,0,A.p),A.f,w,w,new B.q(v,w,w,u,w,w,A.o),w,w,w,w,A.uJ,w,w,w),1)},
$S:109}
C.bK9.prototype={
$0(){var w=this.a
return w.l(new C.bK8(w))},
$S:0}
C.bK8.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.bKa.prototype={
$0(){var w=this.a
w.a.c.U(0,this.b)
w.e=w.d=null
G.dH(260,"",70,0,0.35,"noise")
w.afQ()},
$S:0}
C.bKb.prototype={
$0(){var w=this.a
return w.l(new C.bK7(w))},
$S:0}
C.bK7.prototype={
$0(){return this.a.e=null},
$S:0}
C.bKf.prototype={
$0(){this.a.l(new C.bK6(this.b,this.c))
G.dH(900,"",40,0,0.3,"noise")},
$S:0}
C.bK6.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.bKg.prototype={
$0(){return this.a.b3T(this.b)},
$S:0}
C.bKh.prototype={
$0(){return this.a.a1i(this.b)},
$S:0}
C.bKi.prototype={
$0(){return this.a.a3_(this.b)},
$S:0}
C.bKj.prototype={
$0(){var w=this.a
w.l(new C.bK5(this.b,this.c))
w.a.toString},
$S:0}
C.bK5.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bKk.prototype={
$0(){var w=this.a
w.l(new C.bK4(this.b,this.c))
w.a.toString},
$S:0}
C.bK4.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.as=v===1.5?0:1},
$S:0}
C.bKl.prototype={
$0(){var w=this.a
w.l(new C.bK3(this.b,this.c))
w.a.toString},
$S:0}
C.bK3.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.bKm.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKc.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKd.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKe.prototype={
$1(d){return this.a.f=d},
$S:6}
C.ft_.prototype={
$1(d){return d.aJ8("bulb")},
$S:z+2}
C.ft0.prototype={
$1(d){return d.qt(0,"switch")&&d.aJ8("bulb")},
$S:z+2}
C.ft1.prototype={
$1(d){return A.d.aS(d.a,new C.fsN())},
$S:z+2}
C.fsN.prototype={
$1(d){return d.b==="motor"&&d.fx>0.3},
$S:z+0}
C.ft2.prototype={
$1(d){return d.qt(0,"resistor")&&A.d.aS(d.a,new C.fsM())},
$S:z+2}
C.fsM.prototype={
$1(d){return d.b==="led"&&d.fx>0.3&&!d.x},
$S:z+0}
C.ft3.prototype={
$1(d){return!d.qt(0,"battery")&&d.aJ8("bulb")},
$S:z+2}
C.fsR.prototype={
$1(d){return A.d.aS(d.a,new C.fsL())},
$S:z+2}
C.fsL.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fsS.prototype={
$1(d){return A.d.aS(d.a,new C.fsK())},
$S:z+2}
C.fsK.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fsT.prototype={
$1(d){return A.d.aS(d.a,new C.fsJ())},
$S:z+2}
C.fsJ.prototype={
$1(d){return d.b==="battery"&&d.e===1.5&&d.as>0.95},
$S:z+0}
C.fsU.prototype={
$1(d){var w=d.a
return A.d.aS(w,new C.fsH())&&A.d.aS(w,new C.fsI())&&d.qt(0,"buck")},
$S:z+2}
C.fsH.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fsI.prototype={
$1(d){return d.b==="phone"&&d.fx>0},
$S:z+0}
C.fsV.prototype={
$1(d){var w=d.a
return A.d.aS(w,new C.fsF())&&A.d.aS(w,new C.fsG())},
$S:z+2}
C.fsF.prototype={
$1(d){return d.b==="diode"&&d.fx>0},
$S:z+0}
C.fsG.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fsW.prototype={
$1(d){return A.d.aS(d.a,new C.fsE())},
$S:z+2}
C.fsE.prototype={
$1(d){return d.b==="heater"&&d.fx>0.5},
$S:z+0}
C.e_T.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
w.a6(0)
w.u(0,v.b)},
$S:0}
C.e01.prototype={
$1(d){var w=this.a.d
return w.aJx(d)&&w.rO(d)},
$S:z+0}
C.e02.prototype={
$1(d){return d.x},
$S:z+0}
C.e03.prototype={
$0(){var w=this,v=w.a
v.x=w.b
v.y=w.c
v.z=w.d},
$S:0}
C.e04.prototype={
$0(){},
$S:0}
C.e_S.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=B.p(22),o=x.p,n=B.a([D.hbX,A.at,D.fXB,A.Y],o)
for(w=this.a,v=0;v<19;++v){u=D.T6[v]
t=A.c.j(0.06)
s=new B.aL(14,14)
r=new B.az(A.bC,1,A.r,-1)
n.push(B.ay(q,B.r(q,B.x(B.a([B.c(u.a,q,q,q,q,q,q,A.kd,q,q,q),A.bD,B.c(u.b,q,3,A.a2,q,q,q,D.fOt,q,q,q)],o),A.B,q,A.e,A.j,0,A.p),A.f,q,q,new B.q(t,q,new B.bE(r,r,r,r),new B.bb(s,s,s,s),q,q,A.o),q,q,q,A.cy,A.bg,q,q,q),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.e_R(w,d,u),q,q,q,q,q,q,!1,A.a3))}return B.eW(q,F.mS,new B.C(A.bR,new B.a6(340,q,B.cj(n,q,q,q,q,q,A.ah,!0),q),q),q,q,q,q,q,A.dg,q,new B.bc(p,A.a1),q)},
$S:46}
C.e_R.prototype={
$0(){B.a8(this.b,!1).P(null)
var w=this.a
w.l(new C.e_Q(w,this.c))
G.dH(800,"",120,-0.5,0.3,"square")},
$S:0}
C.e_Q.prototype={
$0(){var w=this.a.d
this.b.C(w)
w.blC()},
$S:0}
C.e_O.prototype={
$1(d){return new C.X9(this.a.d,null)},
$S:z+44}
C.e_P.prototype={
$0(){},
$S:0}
C.e00.prototype={
$1(d){return new B.e9(new C.e0_(this.a),null)},
$S:21}
C.e0_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.f,j=$.ajC(),i=k<11?j[k]:m,h=i==null,g=!h&&l.r.q(0,k),f=g?A.be:A.aI
k=B.aH(d,m,x.w).w
w=l.r
v=x.p
u=B.a([B.B(B.a([D.h99,A.b7,B.c(""+w.a+" of 11 done",m,m,m,m,m,m,B.n(m,m,f,m,m,m,m,m,m,m,m,12.5,m,m,A.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],v),A.m,m,A.e,A.j,0,m,m),A.Q,B.bB(B.p(4),B.kk(A.bC,m,m,5,m,w.a/11,new B.lm(f,x.c)),A.ap),A.ad],v)
if(h)u.push(D.h_L)
else{h=f.j(0.1)
t=B.p(14)
s=B.M(f.j(0.5),A.r,1)
r=g?"\u2705":"\ud83c\udfaf"
r=B.c(r+" Now: "+i.a,m,m,m,m,m,m,Ak.Wx,m,m,m)
q=B.c(g?"Well done! You did it.":i.b,m,m,m,m,m,m,A_.F8,m,m,m)
p=g?"Next challenge \u25b6":"Skip this one"
u.push(B.r(m,B.x(B.a([r,A.at,q,new B.bJ(A.a9,m,m,B.bM(!1,B.c(p,m,m,m,m,m,m,B.n(m,m,f,m,m,m,m,m,m,m,m,m,m,m,A.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,!0,m,m,m,new C.e_Y(l,e),m,m),m)],v),A.B,m,A.e,A.j,0,A.p),A.f,m,m,new B.q(h,m,s,t,m,m,A.o),m,m,m,m,A.bg,m,m,m))}u.push(A.Y)
for(o=0;o<11;++o){h=o===l.f?A.c.j(0.09):A.c.j(0.04)
t=new B.aL(12,12)
n=new B.az(o===l.f?f.j(0.6):A.dq,1,A.r,-1)
if(w.q(0,o))s="\u2705"
else s=o===l.f?"\ud83c\udfaf":"\u2b1c"
s=B.c(s,m,m,m,m,m,m,A.aYh,m,m,m)
r=j[o]
q=w.q(0,o)?A.aF:A.c
u.push(B.ay(m,B.r(m,new B.c2(A.aK,A.e,A.j,A.m,m,A.p,m,0,B.a([s,A.ar,new B.bz(1,A.ba,B.c(r.a,m,m,m,m,m,m,new B.I(!0,q,m,m,m,m,13,A.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],v),m),A.f,m,m,new B.q(h,m,new B.bE(n,n,n,n),new B.bb(t,t,t,t),m,m,A.o),m,m,m,A.f6,A.nD,m,m,m),A.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.e_Z(l,o,e),m,m,m,m,m,m,!1,A.a3))}return B.bo(!0,new B.cV(new B.b_(0,1/0,0,k.a.b*0.75),B.cj(u,m,m,A.wM,m,m,A.ah,!0),m),!0,!1,A.ae,!0,!0)},
$S:83}
C.e_Y.prototype={
$0(){var w=this.a
w.l(new C.e_W(w))
this.b.$1(new C.e_X())
w.G7()},
$S:0}
C.e_W.prototype={
$0(){var w=this.a
$.ajC()
return w.f=Math.min(11,w.f+1)},
$S:0}
C.e_X.prototype={
$0(){},
$S:0}
C.e_Z.prototype={
$0(){var w=this.a
w.l(new C.e_U(w,this.b))
this.c.$1(new C.e_V())
w.G7()},
$S:0}
C.e_U.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e_V.prototype={
$0(){},
$S:0}
C.e06.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.e07.prototype={
$0(){var w=0,v=B.j(x.H),u,t=this
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.l4("construction",""),$async$$0)
case 3:if(t.a.c==null){w=1
break}w=4
return B.b(B.a8(t.b,!1).cf(B.ek(new C.e05(),!1,null,x.H)),$async$$0)
case 4:case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:1}
C.e05.prototype={
$1(d){B.jt("construction")
return As.hYc()},
$S:z+45}
C.e08.prototype={
$0(){return E.hJn(this.a,"ELECTRONICS LAB",this.b,A.aI)},
$S:0}
C.e09.prototype={
$0(){var w=this.a
return w.l(w.d.gd0Y())},
$S:0}
C.e0a.prototype={
$0(){var w=this.a,v=w.d
w.l(v.gtD(v))
w.G7()},
$S:0}
C.cLZ.prototype={
$2(d,e){var w=null,v=this.a.gazA().x
v===$&&B.d()
return B.b4(w,w,w,new C.bbK(v,w),A.aw)},
$S:57}
C.cLY.prototype={
$3(d,e,f){var w=new B.aG($.T().r,A.ai,null,null,B.a([],x.v)),v=d.a,u=d.b,t=u-e
w.E(new B.b0(v,t))
w.E(new B.cs(v,u,v+e,u))
w.E(new B.cs(v,u,v,u+e))
w.E(new B.cs(v,u,v-e,u))
w.E(new B.cs(v,u,v,t))
w.E(new B.by())
t=B.L()
t.r=A.c.j(f).gp(0)
this.a.ae(w,t)},
$S:428}
C.h2N.prototype={
$3(d,e,f){return new C.Wp(this.a,this.b,null)},
$C:"$3",
$R:3,
$S:z+46}
C.h2O.prototype={
$4(d,e,f,g){var w=x.a
return new B.df(e,!1,B.iz(A.A,g,null,new B.bj(B.cP(A.cn,e,null),new B.bp(0.85,1,w),w.k("bj<bO.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
C.dX8.prototype={
$0(){var w=this.a
w.e=this.b
w.y=0
w.z=w.gCh()},
$S:0}
C.dX9.prototype={
$0(){var w,v=this.a
v.e=0
w=this.c
v.y=A.n.F(A.n.F(this.b,w)+w,w)
v.z=v.gCh()},
$S:0}
C.dXj.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.x=new B.k(v.a/u.a,v.b/u.b)
w.w=w.gCh()},
$S:0}
C.dX7.prototype={
$1(d){return new K.J3(F.SQ[this.b],new C.dX6(this.a,d),null)},
$S:z+47}
C.dX6.prototype={
$0(){this.a.a=!0
B.a8(this.b,!1).e9()},
$S:0}
C.dXk.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1},
$S:0}
C.dXl.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.dX0.prototype={
$2(d,e){var w=null,v=this.a,u=v.f?v.gb1K():w
return B.ay(A.c2,B.b4(w,w,w,v.clX(this.b),A.fY),A.y,!1,D.hHW,u,w,w,w,new C.dWZ(v),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.dX_(v,e),w,w,w,!1,A.a3)},
$S:35}
C.dX_.prototype={
$1(d){var w=this.b
return this.a.cED(d.b,new B.au(B.aO(1/0,w.a,w.b),B.aO(1/0,w.c,w.d)))},
$S:56}
C.dWZ.prototype={
$1(d){var w,v=d.d
if(v==null)v=0
if(Math.abs(v)>120&&this.a.OC()!=null){w=v<0?1:-1
this.a.aDn(w)}},
$S:37}
C.dXh.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.p(14),t=B.M(h?g:A.aY,A.r,1)
return B.ay(w,B.r(w,B.x(B.a([B.W(d,g,w,w,w,20),A.vO,B.c(e,w,w,w,w,w,w,B.n(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,w,w,A.kR,A.jY,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a3)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:698}
C.dXd.prototype={
$0(){return this.a.aDn(-1)},
$S:0}
C.dXe.prototype={
$0(){return this.a.aDn(1)},
$S:0}
C.dXf.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.dXg.prototype={
$0(){return this.a.Kq(0)},
$S:0}
C.dXm.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.dXc.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=B.p(t.b-5),q=t.a,p=q.e,o=t.c,n=p==null?q.c1Q(o):q.bF9(o,p),m=x.p
p=B.a([B.qe(new B.me(n,new B.b9(p,x.aC)),A.px,B.rw(),A.b4,A.b4,new C.dXa())],m)
n=t.d
if(n){w=A.h.F(q.gCh(),12)<4
v=w?150:96
u=B.p(16)
m=B.a([A.ar],m)
if(w)m.push(D.bM2)
else m.push(A.b7)
m.push(B.r(s,s,A.f,s,s,new B.q(w?A.be:A.aD,s,s,s,s,s,A.a7),s,9,s,s,s,s,s,9))
m.push(A.ar)
p.push(B.ao(s,B.at(B.db(s,B.B(m,A.m,s,A.e,A.j,0,s,s),s,s,A.ej,new B.q(A.w,s,s,u,s,s,A.o),A.ny,s,28,s,s,s,s,s,v),s,s,s),s,s,0,0,10,s))}o=o.b
if(o===D.AS)p.push(B.ao(s,B.at(B.r(s,s,A.f,s,s,A.MG,s,11,s,s,s,s,s,11),s,s,s),s,s,0,0,10,s))
if(o===D.AT)p.push(B.ao(s,B.r(s,s,A.f,s,s,A.MG,s,9,s,s,s,s,s,9),s,s,s,22,10,s))
if(q.e!=null||n)p.push(B.ao(6,B.ay(s,B.at(B.r(s,s,A.f,s,s,new B.q(A.c.j(0.75),s,s,B.p(3),s,s,A.o),s,5,s,s,s,s,s,120),s,s,s),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dXb(q),s,s,s,s,s,s,!1,A.a3),s,s,0,0,s,s))
return B.bB(r,new B.an(A.a0,s,A.b_,A.t,p,s),A.ap)},
$S:390}
C.dXa.prototype={
$2(d,e){var w=x.a
return new B.df(e,!1,B.iz(A.A,d,null,new B.bj(e,new B.bp(0.92,1,w),w.k("bj<bO.T>"))),null)},
$S:484}
C.dXb.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.dXi.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,230),q=this.a
q=B.a([B.c(A.a.b3(A.n.v(B.d5(q)),2,"0")+":"+A.a.b3(A.n.v(B.fI(q)),2,"0"),s,s,s,s,s,s,A.vX,s,s,s),A.b7],x.p)
for(w=0;w<4;++w){v=new B.aL(1,1)
q.push(B.r(s,s,A.f,s,s,new B.q(A.c,s,s,new B.bb(v,v,v,v),s,s,A.o),s,4+w*2,s,D.bKA,s,s,s,3))}q.push(A.dE)
q.push(D.h3A)
q.push(A.b8)
v=B.M(A.af,A.r,1)
u=B.p(4)
t=this.b
q.push(B.r(s,new B.bJ(A.a5,s,s,B.C0(A.A,B.r(s,s,A.f,s,s,new B.q(A.be,s,s,B.p(2),s,s,A.o),s,s,s,A5.Hv,s,s,s,s),s,t/100),s),A.f,s,s,new B.q(s,s,v,u,s,s,A.o),s,12,s,s,s,s,s,26))
q.push(A.p1)
q.push(B.c(""+t+"%",s,s,s,s,s,s,D.fVr,s,s,s))
return new B.dy(A.dt,A.a5,A.f,new B.a6(r,s,B.B(q,A.m,s,A.e,A.j,0,s,s),s),s)},
$S:260}
C.dX5.prototype={
$0(){return this.a.Kq(A.d.cd(F.il,this.b))},
$S:0}
C.dX3.prototype={
$0(){return this.a.Kq(0)},
$S:0}
C.dX4.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,216),q=B.a([],x.p)
for(w=B.cF(F.il,0,B.dv(4,"count",x.S),x.gD),v=w.$ti,w=new B.bN(w,w.gI(0),v.k("bN<ak.E>")),u=this.a,v=v.k("ak.E");w.A();){t=w.d
q.push(u.axs(t==null?v.a(t):t,50,!1))}return new B.dy(A.dt,A.A,A.f,new B.a6(r,s,B.B(q,A.m,s,A.tz,A.j,0,s,s),s),s)},
$S:260}
C.dWY.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.dX2.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.w.j(0.55),l=this.a,k=l.f,j=k?112:10
if(k){k=l.c
k.toString
k=B.aH(k,A.c3,x.w).w.a.a>700}else k=!1
k=k?250:10
w=x.p
k=B.r(n,B.B(B.a([D.hhx,A.ar,B.E(B.c(this.b?"Navigation   Media   Climate":"File   Edit   View   Window   Help",n,1,A.f_,n,n,n,A.LC,n,n,n),1),B.c(A.a.b3(A.n.v(B.d5(new B.Y(Date.now(),0,!1))),2,"0")+":"+A.a.b3(A.n.v(B.fI(new B.Y(Date.now(),0,!1))),2,"0"),n,n,n,n,n,n,A.u_,n,n,n)],w),A.m,n,A.e,A.j,0,n,n),A.f,m,n,n,n,24,n,n,new B.R(j,0,k,0),n,n,n)
j=B.a([B.b4(n,n,n,new C.byq(l.gCh(),this.c.d,n),A.aw)],w)
if(l.e!=null){if(l.f){m=l.c
m.toString
m=B.aH(m,A.e9,x.w).w.r.b+52}else m=12
v=B.p(10)
u=B.M(A.aY,A.r,1)
t=B.p(10)
s=B.ay(n,B.r(n,n,A.f,n,n,A.afN,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dX1(l),n,n,n,n,n,n,!1,A.a3)
r=B.r(n,n,A.f,n,n,A.afT,n,12,n,n,n,n,n,12)
q=B.ay(n,B.r(n,n,A.f,n,n,D.ba6,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,l.gbbd(),n,n,n,n,n,n,!1,A.a3)
p=l.e
p.toString
p=B.a([s,A.eh,r,A.eh,q,A.ar,B.E(B.c(F.il[p].a,n,1,A.a2,n,n,n,A.Wy,n,n,n),1)],w)
if(l.OC()!=null)s=!l.f||!l.r
else s=!1
if(s)p.push(l.aZD(19))
s=B.r(n,B.B(p,A.m,n,A.e,A.j,0,n,n),A.f,A.cq,n,n,n,26,n,n,A.fF,n,n,n)
r=l.e
r.toString
j.push(B.bS(0,new B.C(new B.R(26,m,26,58),B.r(n,B.bB(t,B.x(B.a([s,B.E(l.aQ8(r),1)],w),A.m,n,A.e,A.j,0,A.p),A.ap),A.f,n,n,new B.q(A.w,n,u,v,D.dBN,n,A.o),n,n,n,n,n,n,n,n),n),0,0,0))}m=A.c.j(0.16)
v=B.p(18)
u=B.M(A.aY,A.r,1)
t=B.a([],w)
for(o=0;o<8;++o)t.push(new B.C(A.kR,l.axs(F.il[o],34,!1),n))
j.push(B.ao(8,B.at(B.r(n,B.B(t,A.m,n,A.e,A.O,0,n,n),A.f,n,n,new B.q(m,n,u,v,n,n,A.o),n,n,n,n,A.li,n,n,n),n,n,n),n,n,0,0,n,n))
return B.r(n,B.x(B.a([k,B.E(new B.an(A.a0,n,A.b_,A.t,j,n),1)],w),A.m,n,A.e,A.j,0,A.p),A.f,A2.a_R,n,n,n,n,n,n,n,n,n,n)},
$S:81}
C.dX1.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.ftu.prototype={
$0(){return D.ev0},
$S:z+48}
C.ftv.prototype={
$0(){return D.e29},
$S:z+49}
C.ftw.prototype={
$0(){return D.dVu},
$S:z+50}
C.ftx.prototype={
$0(){return D.e1v},
$S:z+51}
C.fty.prototype={
$0(){return D.e70},
$S:z+52}
C.ftz.prototype={
$0(){return D.eqO},
$S:z+53}
C.ftA.prototype={
$0(){return D.esX},
$S:z+54}
C.ftB.prototype={
$0(){return D.e63},
$S:z+36}
C.cno.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.cnp.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=(e.b-14)/2,i=x.p,h=B.a([],i)
for(w=$.hNf(),v=j*0.95,u=x.O,t=x.V,s=0;s<8;++s){r=w[s]
q=new B.aL(26,26)
p=r.e
o=B.a([r.d,p],u)
p=B.a([new B.ad(0,A.I,p.j(0.4),A.e_,16)],t)
n=B.c(r.c,k,k,k,k,k,k,Ar.Ww,k,k,k)
m=B.c(r.a,k,k,k,k,k,k,D.fTk,k,k,k)
l=A.c.j(0.85)
h.push(B.ay(k,B.r(k,new B.an(A.a0,k,A.ac,A.t,B.a([new B.cS(k,-6,-6,k,k,k,n,k),new B.bJ(A.lw,k,k,B.x(B.a([m,A.cT,B.c(r.b,k,k,k,k,k,k,new B.I(!0,l,k,k,k,k,12,A.a6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],i),A.B,k,A.e,A.O,0,A.p),k)],i),k),A.f,k,k,new B.q(k,k,k,new B.bb(q,q,q,q),p,new B.ab(A.aC,A.aG,A.x,o,k,k),A.o),k,v,k,k,A.bH,k,k,j),A.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cnn(d,r),k,k,k,k,k,k,!1,A.a3))}return B.bY(A.bE,h,A.bp,k,14,14)},
$S:170}
C.cnn.prototype={
$0(){return B.a8(this.a,!1).cf(B.ek(new C.cnm(this.b),!1,null,x.H))},
$S:0}
C.cnm.prototype={
$1(d){return this.a.f.$0()},
$S:41}
C.eUk.prototype={
$0(){var w=this.a
return w.w=w.d[w.b7T(w.f)]},
$S:0}
C.eUg.prototype={
$0(){var w=this.a
w.w=""
w.r=9+A.d6.ah()*7},
$S:0}
C.eUf.prototype={
$0(){var w=this.a
w.d.push(this.b)
w.e.bQ(0,A.cx)
w.w=""},
$S:0}
C.eUi.prototype={
$0(){var w=this.a
return w.l(new C.eUh(w,this.b))},
$S:0}
C.eUh.prototype={
$0(){var w=this.a.d
if(w.length>2)A.d.cO(w,this.b)},
$S:0}
C.eUj.prototype={
$1(d){return this.a.b2h(0)},
$S:2}
C.e3B.prototype={
$0(){return C.JP("bell",B.a([0,5,9,12],x.t),1500,0.6)},
$S:0}
C.e3C.prototype={
$0(){},
$S:0}
C.e3w.prototype={
$0(){var w=this.a,v=this.b
w.d=v
w.e=v*60
w.f=!1},
$S:0}
C.e3y.prototype={
$0(){return this.a.b2j(this.b)},
$S:0}
C.e3z.prototype={
$0(){var w=this.a
return w.l(new C.e3x(w))},
$S:0}
C.e3x.prototype={
$0(){var w=this.a
if(w.e<=0)w.e=w.d*60
w.f=!w.f},
$S:0}
C.e3A.prototype={
$0(){var w=this.a
return w.b2j(w.d)},
$S:0}
C.dOs.prototype={
$2(d,e){return d+e},
$S:78}
C.dOt.prototype={
$0(){},
$S:0}
C.dOn.prototype={
$2(d,e){return d+e},
$S:78}
C.dOq.prototype={
$0(){var w=this.a
return w.l(new C.dOp(w,this.b))},
$S:0}
C.dOp.prototype={
$0(){var w=this.a
w.d=this.b
w.f=0
w.r=-1},
$S:0}
C.dOr.prototype={
$0(){var w=this.a
return w.l(new C.dOo(w))},
$S:0}
C.dOo.prototype={
$0(){var w=this.a
w.e=!w.e
w.f=0
w.r=-1
w.w=0},
$S:0}
C.e_n.prototype={
$0(){return E.uJ(this.b,this.a.d,"drawing")},
$S:0}
C.e_o.prototype={
$1(d){var w=this.a
return w.l(new C.e_m(w,d))},
$S:49}
C.e_m.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aKA(u,v,t))},
$S:0}
C.e_p.prototype={
$1(d){var w=this.a
return w.l(new C.e_l(w,d))},
$S:17}
C.e_l.prototype={
$0(){return A.d.gak(this.a.e).c.push(this.b.b)},
$S:0}
C.e_q.prototype={
$1(d){var w=this.a
return w.l(new C.e_k(w,d))},
$S:23}
C.e_k.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aKA(u,v,t))},
$S:0}
C.e_r.prototype={
$0(){var w=this.a
return w.l(new C.e_j(w,this.b))},
$S:0}
C.e_j.prototype={
$0(){var w=this.a
w.f=this.b
w.w=!1},
$S:0}
C.e_s.prototype={
$1(d){var w=this.a
return w.l(new C.e_i(w,d))},
$S:6}
C.e_i.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.e_t.prototype={
$0(){var w=this.a
return w.l(new C.e_h(w))},
$S:0}
C.e_h.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.e_u.prototype={
$0(){var w=this.a
return w.l(new C.e_g(w))},
$S:0}
C.e_g.prototype={
$0(){var w=this.a.e
if(w.length!==0)w.pop()},
$S:0}
C.e_v.prototype={
$0(){var w=this.a
return w.l(A.d.gtD(w.e))},
$S:0}
C.e_w.prototype={
$0(){var w=this.a
return w.l(new C.e_f(w))},
$S:0}
C.e_f.prototype={
$0(){var w=this.a
w.x=D.aCa[A.n.F(A.d.cd(D.aCa,w.x)+1,4)]},
$S:0}
C.eo4.prototype={
$0(){return this.a.f.K(0,this.b)},
$S:0}
C.eo5.prototype={
$0(){var w,v,u=this.a
if(u.c==null)return
w=x.t
C.JP("bell",B.a([0,4,7],w),500,0.45)
u.l(new C.eo3(u,this.b,this.c))
v=u.r.a
u=u.e
u===$&&B.d()
if(v===u.length)C.JP("bell",B.a([0,4,7,12,16],w),1500,0.6)},
$S:11}
C.eo3.prototype={
$0(){var w=this.a
w.r.u(0,B.a([this.b,this.c],x.t))
w.f.a6(0)},
$S:0}
C.eo6.prototype={
$0(){var w=this.a
if(w.c==null)return
w.l(new C.eo2(w))},
$S:11}
C.eo2.prototype={
$0(){var w=this.a
w.f.a6(0)
w.x=!1},
$S:0}
C.eoa.prototype={
$2(d,e){var w=null,v=this.a,u=v.f.q(0,e)||v.r.q(0,e)?1:0
return B.ay(w,B.lA(new C.eo8(v,e),w,A.b4,A.px,w,w,new B.bp(0,u,x.a),x.i),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.eo9(v,e),w,w,w,w,w,w,!1,A.a3)},
$S:80}
C.eo9.prototype={
$0(){return this.a.cdJ(this.b)},
$S:0}
C.eo8.prototype={
$3(d,e,f){var w,v,u,t,s,r,q=this,p=null,o=e>0.5,n=B.dA(),m=n.a
m.$flags&2&&B.aj(m)
m[11]=0.001
n.fW(3.141592653589793*e)
m=B.p(16)
w=o?p:D.cbw
if(o)v=q.a.r.q(0,q.b)?A.be.j(0.25):A.c.j(0.12)
else v=p
u=q.a
t=q.b
s=B.M(u.r.q(0,t)?A.be:A.aY,A.r,1)
if(o){r=B.dA()
r.fW(3.141592653589793)
u=u.e
u===$&&B.d()
r=B.fQ(A.A,B.c(u[t],p,p,p,p,p,p,H.acn,p,p,p),p,r,!0)
u=r}else u=D.haE
return B.fQ(A.A,B.r(A.A,u,A.f,p,p,new B.q(v,p,s,m,p,w,A.o),p,p,p,p,p,p,p,p),p,n,!0)},
$S:107}
C.eob.prototype={
$0(){var w=this.a
return w.l(new C.eo7(w,this.b))},
$S:0}
C.eo7.prototype={
$0(){var w=this.a
w.d=this.b.a
w.auP()},
$S:0}
C.eoc.prototype={
$0(){var w=this.a
return w.l(w.gbNT())},
$S:0}
C.eBc.prototype={
$0(){var w=this.a
w.r=!0
w.y="Watch\u2026"},
$S:0}
C.eBd.prototype={
$0(){var w=this.a
w.r=!1
w.y="Your turn!"},
$S:0}
C.eBa.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.eBb.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.eB9(w))},
$S:11}
C.eB9.prototype={
$0(){return this.a.f=-1},
$S:0}
C.eBe.prototype={
$0(){var w,v,u=this.a
u.w=!1
w=u.x
v=u.d.length-1
u.x=Math.max(w,v)
u.y="Oops! You got "+v+". Press Start to try again."},
$S:0}
C.eBf.prototype={
$0(){var w=this.a
return w.y="Great! "+w.d.length+" in a row"},
$S:0}
C.eBg.prototype={
$0(){var w=this.a
if(w.c!=null&&w.w)w.b2i()},
$S:11}
C.eBh.prototype={
$0(){return this.a.cdP(this.b)},
$S:0}
C.ePH.prototype={
$1(d){return B.v(d.h(0,1))+","},
$S:61}
C.ePQ.prototype={
$3$big(d,e,f){var w=null,v=B.E(B.c(d,w,1,A.a2,w,w,w,B.n(w,w,A.aR,w,w,w,w,w,w,w,w,f?16:14,w,w,A.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
return new B.C(A.jY,B.B(B.a([v,A.aa,new B.d2(1,A.cf,new B.dy(A.dt,A.A,A.f,B.c(e,w,w,w,w,w,w,B.n(w,w,A.c,w,w,w,w,w,w,w,w,f?30:18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w),w)],x.p),A.m,w,A.e,A.j,0,w,w),w)},
$2(d,e){return this.$3$big(d,e,!1)},
$S:1921}
C.ePM.prototype={
$1(d){return this.a.l(new C.ePL())},
$S:2}
C.ePL.prototype={
$0(){},
$S:0}
C.ePN.prototype={
$0(){var w=this.a
return w.l(new C.ePK(w,this.b))},
$S:0}
C.ePK.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.ePO.prototype={
$1(d){var w=this.a
return w.l(new C.ePJ(w,d))},
$S:6}
C.ePJ.prototype={
$0(){return this.a.f=A.h.R(this.b)},
$S:0}
C.ePP.prototype={
$0(){var w=this.a
return w.l(new C.ePI(w))},
$S:0}
C.ePI.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.emK.prototype={
$0(){},
$S:0}
C.emL.prototype={
$0(){},
$S:0}
C.emD.prototype={
$0(){var w=this.a
return w.l(new C.emC(w))},
$S:0}
C.emC.prototype={
$0(){var w=this.a,v=w.f.length,u=w.e
if(v!==u)w.f=B.c7(u,1,!1,x.S)
w.r=0.9
E.XT("hat",0,0.6)},
$S:0}
C.emE.prototype={
$0(){var w=this.a
return w.l(new C.emB(w))},
$S:0}
C.emB.prototype={
$0(){this.a.y=1.1
E.mJ("bell",36,200,0.4)},
$S:0}
C.emF.prototype={
$0(){var w=this.a
return w.l(new C.emA(w))},
$S:0}
C.emA.prototype={
$0(){var w=this.a,v=w.z,u=w.Q,t=Math.min(v,u)
u=t+w.at.aL(Math.max(v,u)-t+1)
w.as=u
E.mJ("bell",12+A.n.F(u,12),500,0.5)},
$S:0}
C.emG.prototype={
$0(){var w=this.a
return w.l(new C.emz(w,this.b))},
$S:0}
C.emz.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.emH.prototype={
$1(d){var w=this.a
return w.l(new C.emy(w,d))},
$S:6}
C.emy.prototype={
$0(){var w,v,u,t=this.a,s=t.e=A.h.R(this.b),r=J.eI(s,x.S)
for(w=t.f,v=w.length,u=0;u<s;++u)r[u]=v>u?w[u]:1
t.f=r},
$S:0}
C.emI.prototype={
$1(d){var w=this.a
return w.l(new C.emx(w,d))},
$S:6}
C.emx.prototype={
$0(){return this.a.z=A.h.R(this.b)},
$S:0}
C.emJ.prototype={
$1(d){var w=this.a
return w.l(new C.emw(w,d))},
$S:6}
C.emw.prototype={
$0(){return this.a.Q=A.h.R(this.b)},
$S:0}
C.cnk.prototype={
$0(){var w=this
return E.mJ(w.a,w.b,w.c,w.d)},
$S:1};(function aliases(){var w=C.aOw.prototype
w.bAa=w.t
w=C.aNE.prototype
w.bzh=w.t
w=C.aNF.prototype
w.bzi=w.t
w=C.aNJ.prototype
w.bzm=w.t
w=C.aPl.prototype
w.bB6=w.t
w=C.aOu.prototype
w.bA8=w.t
w=C.azZ.prototype
w.bwo=w.t
w=C.aA_.prototype
w.bwp=w.t
w=C.aMb.prototype
w.bxO=w.t
w=C.aNU.prototype
w.bzx=w.t
w=C.aNG.prototype
w.bzj=w.t
w=C.aO_.prototype
w.bzD=w.t
w=C.aOn.prototype
w.bA1=w.t
w=C.aOP.prototype
w.bAt=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._static_0,u=a._instance_1u,t=a._instance_1i,s=a._instance_0i,r=a.installInstanceTearOff
w(C.aGA.prototype,"gayW","c8X",1)
v(C,"iuj","c7y",3)
var q
u(q=C.aF8.prototype,"gcia","cib",22)
w(q,"gc9x","b0O",1)
w(C.aFa.prototype,"gcbg","cbh",1)
t(C.aFq.prototype,"gcbo","cbp",39)
w(q=C.aJJ.prototype,"gcBF","cBG",1)
w(q,"gcbq","a06",1)
w(q,"gcmI","cmJ",1)
w(q,"gcbm","a05",3)
w(q,"gcbn","afG",3)
w(q=C.aGz.prototype,"gbL3","ab7",3)
w(q,"gclZ","b4o",1)
w(q,"gcpD","aij",3)
s(q,"gcbs","afH",3)
s(q=C.a6c.prototype,"gtD","a6",1)
u(q,"gcZu","app",0)
u(q,"gcVW","N2",0)
w(q,"gd0Y","blC",1)
r(C.aky.prototype,"gcbP",0,5,null,["$5"],["lM"],41,0,0)
w(q=C.aFC.prototype,"gcbQ","cbR",1)
w(q,"gcsv","aiF",3)
w(q,"gcis","ah_",3)
w(q,"gczF","ajK",3)
w(q=C.aFu.prototype,"gc4h","adU",3)
w(q,"gbbd","cG5",1)
w(q,"gb1K","cbV",1)
w(q=C.aH4.prototype,"gcdK","cdL",1)
s(q,"gcdI","b2h",1)
w(C.aGl.prototype,"gbNT","auP",1)
s(C.aGJ.prototype,"gcdM","cdN",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(B.aE,[C.alP,C.H5,C.vy,C.aUN,C.a55,C.bcU,C.c7z,C.yL,C.Dj,C.o_,C.bdF,C.Bd,C.bvT,C.qI,C.rt,C.Dn,C.a01,C.agp,C.a2g,C.Dy,C.adj,C.adB,C.afv,C.GT,C.el,C.u4,C.abY,C.ad5,C.a6c,C.nc,C.bdG,C.h6,C.mn,C.bxc,C.aKA])
u(B.hv,[C.fLG,C.fzF,C.fHF,C.fHG,C.fLD,C.fLE,C.eiV,C.ejd,C.evC,C.ev9,C.eva,C.evb,C.evc,C.evd,C.eve,C.evf,C.evg,C.ev7,C.ev8,C.ev6,C.evx,C.evy,C.evz,C.dNZ,C.dO0,C.dO3,C.dOe,C.c7A,C.c7B,C.fsO,C.fsP,C.fsQ,C.fsX,C.fsY,C.fsZ,C.dQ1,C.dPJ,C.dQ2,C.dPE,C.dPz,C.dPB,C.dPH,C.dPU,C.dPS,C.dPT,C.dPR,C.dPO,C.dPQ,C.f88,C.f7I,C.f7J,C.f7Q,C.f7X,C.f85,C.f7F,C.dqY,C.dqZ,C.dqV,C.dqW,C.dqX,C.dr_,C.dr0,C.dr1,C.dr2,C.dr3,C.dr4,C.dr5,C.dr6,C.dr7,C.euy,C.euz,C.euA,C.euB,C.euw,C.eux,C.ev2,C.euF,C.euH,C.eur,C.euZ,C.euX,C.euY,C.euW,C.euV,C.eut,C.bQG,C.bQR,C.bQM,C.bQS,C.bQU,C.bQH,C.bQF,C.bQZ,C.bQN,C.bQQ,C.bQP,C.bQO,C.bL_,C.fYA,C.fYD,C.fYB,C.bKF,C.bKA,C.bKy,C.bKY,C.bKQ,C.bKR,C.bKP,C.bKS,C.bKo,C.bKq,C.bKm,C.bKc,C.bKd,C.bKe,C.ft_,C.ft0,C.ft1,C.fsN,C.ft2,C.fsM,C.ft3,C.fsR,C.fsL,C.fsS,C.fsK,C.fsT,C.fsJ,C.fsU,C.fsH,C.fsI,C.fsV,C.fsF,C.fsG,C.fsW,C.fsE,C.e01,C.e02,C.e_S,C.e_O,C.e00,C.e05,C.cLY,C.h2N,C.h2O,C.dX7,C.dX_,C.dWZ,C.dXh,C.cnm,C.eUj,C.e_o,C.e_p,C.e_q,C.e_s,C.eo8,C.ePH,C.ePQ,C.ePM,C.ePO,C.emH,C.emI,C.emJ])
u(B.je,[C.fLF,C.ej_,C.eiY,C.evi,C.evv,C.dPA,C.dPX,C.dW2,C.f8b,C.f8c,C.f7P,C.f81,C.f82,C.f7Y,C.f83,C.f7E,C.euu,C.euv,C.ev1,C.euU,C.euJ,C.bQT,C.bQV,C.bQX,C.bQI,C.bQK,C.bL0,C.bKZ,C.cuy,C.fYC,C.bKx,C.bKz,C.bKW,C.bKV,C.bKn,C.e0_,C.cLZ,C.dX0,C.dXc,C.dXa,C.dXi,C.dX4,C.dX2,C.cnp,C.dOs,C.dOn,C.eoa])
u(B.ah,[C.X9,C.Xu,C.VX,C.W3,C.Oz,C.aJI,C.Xt,C.akw,C.WF,C.azE,C.Wp,C.Y_,C.WM,C.VY,C.WE,C.Xn,C.Xz,C.XR,C.Xm])
u(B.ai,[C.bn_,C.aOw,C.aNE,C.aNJ,C.aFq,C.aPl,C.aOu,C.azZ,C.bAo,C.aMb,C.aNU,C.aOP,C.aO_,C.aNG,C.bmr,C.aGl,C.aGJ,C.bnF,C.aOn])
u(B.j1,[C.eiT,C.eiU,C.ej5,C.ej6,C.ej1,C.ej0,C.ej2,C.eiZ,C.ej3,C.eiX,C.ej4,C.eiW,C.ej9,C.ej8,C.eja,C.ej7,C.ejb,C.ejc,C.eje,C.evB,C.evD,C.evE,C.evk,C.evj,C.evh,C.evq,C.evr,C.evn,C.evs,C.evm,C.evt,C.evu,C.evl,C.evw,C.evp,C.evA,C.evo,C.dOl,C.dOk,C.dNW,C.dNX,C.dNY,C.dOm,C.dO_,C.dO1,C.dO2,C.dO4,C.dNT,C.dNU,C.dNV,C.dOb,C.dOc,C.dOd,C.dOa,C.dOf,C.dO9,C.dOg,C.dO8,C.dOh,C.dO7,C.dOi,C.dO6,C.dOj,C.dO5,C.dPG,C.dPF,C.dPK,C.dPC,C.dPD,C.dPL,C.dPM,C.dPN,C.dPI,C.dPy,C.dPW,C.dPV,C.dPY,C.dPZ,C.dQ_,C.dPP,C.dQ0,C.cWW,C.dW0,C.dW_,C.dW1,C.fte,C.ftf,C.ftg,C.fth,C.fti,C.ftj,C.ftk,C.ftl,C.ftm,C.f8a,C.f89,C.f7S,C.f7R,C.f7H,C.f7G,C.f7K,C.f7N,C.f7M,C.f7O,C.f7L,C.f8_,C.f7Z,C.f80,C.f7T,C.f84,C.f7W,C.f86,C.f7V,C.f87,C.f7U,C.euD,C.eus,C.euC,C.euo,C.euE,C.euG,C.eup,C.euq,C.ev0,C.ev_,C.euR,C.euS,C.euT,C.euN,C.euO,C.euM,C.euP,C.euL,C.euQ,C.euK,C.euI,C.dqU,C.bQW,C.bQY,C.bQJ,C.bQL,C.bKC,C.bKD,C.bKB,C.bKE,C.bKG,C.bKr,C.bKs,C.bKw,C.bKt,C.bKu,C.bKv,C.bKX,C.bK1,C.bKN,C.bKO,C.bKL,C.bKM,C.bKI,C.bKJ,C.bKK,C.bKT,C.bKH,C.bKU,C.bK2,C.bKp,C.bK9,C.bK8,C.bKa,C.bKb,C.bK7,C.bKf,C.bK6,C.bKg,C.bKh,C.bKi,C.bKj,C.bK5,C.bKk,C.bK4,C.bKl,C.bK3,C.e_T,C.e03,C.e04,C.e_R,C.e_Q,C.e_P,C.e_Y,C.e_W,C.e_X,C.e_Z,C.e_U,C.e_V,C.e06,C.e07,C.e08,C.e09,C.e0a,C.dX8,C.dX9,C.dXj,C.dX6,C.dXk,C.dXl,C.dXd,C.dXe,C.dXf,C.dXg,C.dXm,C.dXb,C.dX5,C.dX3,C.dWY,C.dX1,C.ftu,C.ftv,C.ftw,C.ftx,C.fty,C.ftz,C.ftA,C.ftB,C.cno,C.cnn,C.eUk,C.eUg,C.eUf,C.eUi,C.eUh,C.e3B,C.e3C,C.e3w,C.e3y,C.e3z,C.e3x,C.e3A,C.dOt,C.dOq,C.dOp,C.dOr,C.dOo,C.e_n,C.e_m,C.e_l,C.e_k,C.e_r,C.e_j,C.e_i,C.e_t,C.e_h,C.e_u,C.e_g,C.e_v,C.e_w,C.e_f,C.eo4,C.eo5,C.eo3,C.eo6,C.eo2,C.eo9,C.eob,C.eo7,C.eoc,C.eBc,C.eBd,C.eBa,C.eBb,C.eB9,C.eBe,C.eBf,C.eBg,C.eBh,C.ePL,C.ePN,C.ePK,C.ePJ,C.ePP,C.ePI,C.emK,C.emL,C.emD,C.emC,C.emE,C.emB,C.emF,C.emA,C.emG,C.emz,C.emy,C.emx,C.emw,C.cnk])
t(C.bAA,C.aOw)
t(C.aGA,C.bAA)
u(B.mY,[C.bjX,C.bdX,C.bve,C.bcA,C.btS,C.bth,C.bdg,C.btj,C.bxm,C.bjV,C.aky,C.bbK,C.byq,C.agi,C.byC,C.bti,C.bor])
t(C.aNF,C.aNE)
t(C.aF8,C.aNF)
t(C.bAl,C.aNJ)
t(C.aFa,C.bAl)
u(B.lX,[C.Ln,C.a24,C.Kk])
u(B.av,[C.bug,C.agC,C.afr,C.Rq,C.buN,C.a9W,C.bg2])
t(C.aJJ,C.aPl)
t(C.bjU,B.oS)
t(C.aGz,C.aOu)
t(C.aA_,C.azZ)
t(C.akx,C.aA_)
t(C.aFC,C.bAo)
t(C.bbL,C.aMb)
t(C.aFu,C.aNU)
t(C.bAH,C.aOP)
t(C.aH4,C.bAH)
t(C.bAq,C.aO_)
t(C.bmA,C.bAq)
t(C.bAk,C.aNG)
t(C.bm9,C.bAk)
t(C.bAx,C.aOn)
t(C.bn8,C.bAx)
w(C.aOw,B.cl)
w(C.bAA,E.nV)
w(C.aNE,B.cl)
w(C.aNF,E.nV)
w(C.aNJ,B.cl)
w(C.bAl,E.nV)
w(C.aPl,B.f3)
w(C.aOu,B.cl)
w(C.azZ,B.cl)
w(C.aA_,E.nV)
w(C.aMb,B.cl)
v(C.bAo,B.eS)
w(C.aNU,B.cl)
w(C.aNG,B.cl)
w(C.bAk,E.nV)
w(C.aO_,B.cl)
w(C.bAq,E.nV)
w(C.aOn,B.cl)
w(C.bAx,E.nV)
w(C.aOP,B.cl)
w(C.bAH,E.nV)})()
B.jj(b.typeUniverse,JSON.parse('{"X9":{"ah":[],"w":[]},"bn_":{"ai":["X9"]},"Xu":{"ah":[],"w":[]},"aGA":{"ai":["Xu"]},"bjX":{"aC":[]},"VX":{"ah":[],"w":[]},"aF8":{"ai":["VX"]},"W3":{"ah":[],"w":[]},"aFa":{"ai":["W3"]},"bdX":{"aC":[]},"agC":{"av":[],"w":[]},"afr":{"av":[],"w":[]},"aJI":{"ah":[],"w":[]},"Oz":{"ah":[],"w":[]},"aFq":{"ai":["Oz"]},"bug":{"av":[],"w":[]},"Rq":{"av":[],"w":[]},"bve":{"aC":[]},"buN":{"av":[],"w":[]},"bcA":{"aC":[]},"aJJ":{"ai":["aJI"]},"btS":{"aC":[]},"bth":{"aC":[]},"bdg":{"aC":[]},"btj":{"aC":[]},"bxm":{"aC":[]},"Xt":{"ah":[],"w":[]},"bjU":{"aC":[]},"aGz":{"ai":["Xt"]},"bjV":{"aC":[]},"aky":{"aC":[]},"akw":{"ah":[],"w":[]},"akx":{"ai":["akw"]},"WF":{"ah":[],"w":[]},"azE":{"ah":[],"w":[]},"aFC":{"ai":["WF"],"eS":[]},"bbL":{"ai":["azE"]},"bbK":{"aC":[]},"Wp":{"ah":[],"w":[]},"aFu":{"ai":["Wp"]},"byq":{"aC":[]},"agi":{"aC":[]},"a9W":{"av":[],"w":[]},"Y_":{"ah":[],"w":[]},"WM":{"ah":[],"w":[]},"VY":{"ah":[],"w":[]},"WE":{"ah":[],"w":[]},"Xn":{"ah":[],"w":[]},"Xz":{"ah":[],"w":[]},"XR":{"ah":[],"w":[]},"Xm":{"ah":[],"w":[]},"aH4":{"ai":["Y_"]},"byC":{"aC":[]},"bmA":{"ai":["WM"]},"bti":{"aC":[]},"bm9":{"ai":["VY"]},"bmr":{"ai":["WE"]},"bor":{"aC":[]},"aGl":{"ai":["Xn"]},"aGJ":{"ai":["Xz"]},"bnF":{"ai":["XR"]},"bn8":{"ai":["Xm"]},"bg2":{"av":[],"w":[]}}'))
var y={d:'Honest note: no machine can make energy from nothing. A "free energy" or never-stopping machine does not exist, because energy can only be changed from one kind to another. But you CAN make electricity without a battery by catching energy that is already around you: sunlight, wind, moving water, or your own muscles. That is what this design does.',f:"free energy|free electric|perpetual|forever|infinite|unlimited|over.?unity|never.?(stop|end|run out)|no fuel|magnet motor"}
var x=(function rtii(){var w=B.as
return{c:w("lm<u?>"),G:w("u"),J:w("bk<m,F>"),Q:w("dg<m>"),Z:w("Z"),I:w("v4"),M:w("N<dn>"),l:w("N<a50>"),h:w("N<a55>"),V:w("N<ad>"),O:w("N<u>"),F:w("N<Y>"),D:w("N<ax<aE>>"),x:w("N<Z>"),E:w("N<af<m>>"),b:w("N<af<F>>"),U:w("N<af<G?>>"),B:w("N<a7<m,aE>>"),g:w("N<k>"),bz:w("N<u4>"),v:w("N<hd>"),eZ:w("N<+(m,m)>"),fT:w("N<+(F,w)>"),L:w("N<+(G,m)>"),u:w("N<+(G,G)>"),r:w("N<+(m,m,Z)>"),e:w("N<+(m,F,F,G)>"),o:w("N<+(m,G,m,G)>"),d:w("N<+(m,m,F,F,a7<m,F>)>"),_:w("N<vy>"),fQ:w("N<abY>"),s:w("N<m>"),cF:w("N<aw>"),X:w("N<KB>"),p:w("N<w>"),bL:w("N<ad5>"),fH:w("N<lf>"),a_:w("N<adj>"),cB:w("N<o_>"),ba:w("N<adB>"),eW:w("N<Dn>"),fY:w("N<a01>"),ac:w("N<afv>"),cd:w("N<Dy>"),fr:w("N<agp>"),e4:w("N<a2g>"),au:w("N<aKA>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),fs:w("N<u4?>"),bN:w("N<G?>"),gJ:w("cA<akx>"),A:w("cA<ai<ah>>"),bF:w("af<u>"),gl:w("af<Y>"),ew:w("af<aE>"),j:w("af<@>"),P:w("a7<m,@>"),f:w("a7<@,@>"),bd:w("O<el,m>"),fR:w("O<+(F,w),w>"),w:w("iJ"),gA:w("v8"),gD:w("wy"),k:w("cw"),K:w("aE"),Y:w("u4"),C:w("el"),N:w("m"),bO:w("aw"),a:w("bp<F>"),W:w("b9<m>"),aC:w("b9<G?>"),dg:w("ei<rt>"),m:w("bcU"),a2:w("Dj"),f3:w("rt"),es:w("GT"),q:w("li"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),R:w("af<@>?"),cK:w("aE?"),T:w("m?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b54=new B.dn(0,0.1)
D.b71=new C.aUN(0,0,0)
D.Mz=new C.aUN(0,0.5,0)
D.b7A=new B.az(A.be,1,A.r,-1)
D.b8Y=new B.b_(16,1/0,16,1/0)
D.b96=new B.b_(0,1/0,0,210)
D.bqL=new B.u(1,0.10588235294117647,0.12549019607843137,0.18823529411764706,A.q)
D.dC1=w([D.bqL,Av.ajZ],x.O)
D.eMF=new B.c_(A.Fz,1.1,A.x,null,0,D.dC1,null,null)
D.b9e=new B.q(null,null,null,null,null,D.eMF,A.o)
D.ba6=new B.q(A.bn,null,null,null,null,null,A.a7)
D.fHm=new B.I(!0,null,null,null,null,null,19,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiX=new B.D("\u26a1",null,D.fHm,null,null,null,null,null,null,null,null,null)
D.beM=new B.cv(A.A,null,null,D.hiX,null)
D.aYe=new B.I(!0,A.bW,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h8G=new B.D("Tap a part below to put it on the board.\nThen drag from a round dot on one part to a dot on another to join them with a wire.",null,D.aYe,null,A.K,null,null,null,null,null,null,null)
D.eEK=new B.C(A.nG,D.h8G,null)
D.beX=new B.cv(A.A,null,null,D.eEK,null)
D.fZQ=new B.D("Tap a part below to put it on the board.\nDrag from the right dot of one part to another to connect them.",null,D.aYe,null,A.K,null,null,null,null,null,null,null)
D.eFG=new B.C(A.Hq,D.fZQ,null)
D.bfF=new B.cv(A.A,null,null,D.eFG,null)
D.agO=new B.u(1,0.054901960784313725,0.058823529411764705,0.0784313725490196,A.q)
D.bju=new B.u(1,1,0.16470588235294117,0.10196078431372549,A.q)
D.bjL=new B.u(0.9333333333333333,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bl0=new B.u(0.9490196078431372,0.2627450980392157,0.0784313725490196,0.027450980392156862,A.q)
D.bl7=new B.u(1,0.16470588235294117,0.16470588235294117,0.2,A.q)
D.blt=new B.u(1,1,0.4196078431372549,0.4196078431372549,A.q)
D.bnr=new B.u(1,0.043137254901960784,0.10588235294117647,0.30196078431372547,A.q)
D.boy=new B.u(1,1,0.9686274509803922,0.8,A.q)
D.bph=new B.u(1,1,0.47843137254901963,0.09411764705882353,A.q)
D.aj7=new B.u(1,0.06666666666666667,0.06666666666666667,0.0784313725490196,A.q)
D.bqf=new B.u(1,1,0.5411764705882353,0.5411764705882353,A.q)
D.ajv=new B.u(1,0.043137254901960784,0.047058823529411764,0.06274509803921569,A.q)
D.ajD=new B.u(1,0.7137254901960784,0.7333333333333333,0.7607843137254902,A.q)
D.bsb=new B.u(1,0.14901960784313725,0.14901960784313725,0.16862745098039217,A.q)
D.ak3=new B.u(1,0.08235294117647059,0.08235294117647059,0.09411764705882353,A.q)
D.bu7=new B.u(1,0.3568627450980392,0.16470588235294117,0.26666666666666666,A.q)
D.buf=new B.u(0.9490196078431372,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.buK=new B.u(1,0.24705882352941178,0.2901960784313726,0.22745098039215686,A.q)
D.wy=new B.u(1,0.0196078431372549,0.027450980392156862,0.0392156862745098,A.q)
D.bwR=new B.u(1,0.0196078431372549,0.043137254901960784,0.1411764705882353,A.q)
D.alz=new B.u(1,0.5411764705882353,0.5215686274509804,0.5019607843137255,A.q)
D.bCE=new B.bl(11e6)
D.bEs=new B.R(10,6,10,2)
D.bEu=new B.R(10,8,0,10)
D.bF9=new B.R(12,8,6,10)
D.bFc=new B.R(12,8,8,8)
D.bFi=new B.R(14,0,14,22)
D.bFk=new B.R(14,0,14,30)
D.bGo=new B.R(16,4,16,28)
D.bGI=new B.R(18,10,18,16)
D.bJv=new B.R(4,4,8,2)
D.bK4=new B.R(8,14,8,12)
D.bKe=new B.R(8,6,8,8)
D.bKA=new B.R(0,0,1.5,0)
D.b6O=new B.Eg(26,"saturation")
D.bKT=new B.uU(A.cG,D.b6O,null,A.Zb)
D.bKU=new B.h2(A.I,11)
D.bKY=new B.h2(A.I,30)
D.fYX=new B.D("REACTION LAB",null,Al.acA,null,null,null,null,A.a2,null,1,null,null)
D.bL6=new B.bz(1,A.ba,D.fYX,null)
D.h2_=new B.D("\ud83d\udce2 NGMY Ads",null,A.u_,null,null,null,null,A.f_,null,1,null,null)
D.bM2=new B.bz(1,A.ba,D.h2_,null)
D.fXC=new B.D("Wire selected",null,A.h8,null,null,null,null,null,null,null,null,null)
D.bMe=new B.bz(1,A.ba,D.fXC,null)
D.aqS=new B.Z(62712,"MaterialIcons",!1)
D.bSB=new B.Z(62908,"MaterialIcons",!1)
D.bUc=new B.Z(983122,"MaterialIcons",!1)
D.bUq=new B.Z(983247,"MaterialIcons",!1)
D.bUG=new B.Z(983443,"MaterialIcons",!1)
D.bUY=new B.Z(983616,"MaterialIcons",!1)
D.bUb=new B.Z(983117,"MaterialIcons",!1)
D.bYN=new B.ae(D.bUb,28,A.c,null,null,null)
D.bZ3=new B.ae(A.j3,18,null,null,null,null)
D.c09=new B.ae(A.nP,null,A.af,null,null,null)
D.c0j=new B.ae(A.a4h,21,A.af,null,null,null)
D.c19=new B.ae(A.eR,17,A.af,null,null,null)
D.c3T=new B.ae(A.j3,21,A.af,null,null,null)
D.c4n=new B.ae(A.ex,20,A.c7,null,null,null)
D.c5m=new B.ae(A.e7,null,A.aW,null,null,null)
D.dzw=w([A.di,A.dv,A.di],x.O)
D.auE=new B.ab(A.a5,A.a9,A.x,D.dzw,null,null)
D.d8y=w([A.bO,A.br],x.O)
D.c8J=new B.ab(A.aZ,A.b1,A.x,D.d8y,null,null)
D.c8X=new B.ab(A.aZ,A.b1,A.x,A.a6T,null,null)
D.duJ=w([F.N1,A6.alJ],x.O)
D.c9B=new B.ab(A.aZ,A.b1,A.x,D.duJ,null,null)
D.d5R=w([A.ph,A.jc],x.O)
D.c9G=new B.ab(A.aZ,A.b1,A.x,D.d5R,null,null)
D.d8f=w([A.cS,A.aD],x.O)
D.auP=new B.ab(A.aZ,A.b1,A.x,D.d8f,null,null)
D.dsz=w([A.cV,A.jS,A.br],x.O)
D.c9Y=new B.ab(A.a5,A.a9,A.x,D.dsz,null,null)
D.dF2=w([A.cV,A.bO,A.br],x.O)
D.ca5=new B.ab(A.a5,A.a9,A.x,D.dF2,null,null)
D.dsH=w([A.cw,A.cq],x.O)
D.auQ=new B.ab(A.aZ,A.b1,A.x,D.dsH,null,null)
D.aEQ=w([A.cS,N.mT],x.O)
D.caw=new B.ab(A.aZ,A.b1,A.x,D.aEQ,null,null)
D.caM=new B.ab(A.aZ,A.b1,A.x,U.av8,null,null)
D.cbw=new B.ab(A.aC,A.aG,A.x,A.SR,null,null)
D.bvC=new B.u(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.q)
D.br_=new B.u(1,0.0392156862745098,0.0392156862745098,0.043137254901960784,A.q)
D.di3=w([D.bvC,D.br_],x.O)
D.cbz=new B.ab(A.aZ,A.b1,A.x,D.di3,null,null)
D.cbI=new B.ab(A.aZ,A.b1,A.x,H.aE9,null,null)
D.alh=new B.u(1,0.043137254901960784,0.043137254901960784,0.047058823529411764,A.q)
D.bvd=new B.u(1,0.22745098039215686,0.22745098039215686,0.23921568627450981,A.q)
D.dBq=w([D.alh,D.bvd,D.alh],x.O)
D.cbO=new B.ab(A.a5,A.a9,A.x,D.dBq,null,null)
D.buE=new B.u(1,0.788235294117647,0.6509803921568628,0.4196078431372549,A.q)
D.bvu=new B.u(1,0.5450980392156862,0.4196078431372549,0.22745098039215686,A.q)
D.cR5=w([A.Oc,D.buE,D.bvu],x.O)
D.cbS=new B.ab(A.aZ,A.b1,A.x,D.cR5,null,null)
D.cEd=w([A.de,A.jp],x.O)
D.cc6=new B.ab(A.aZ,A.b1,A.x,D.cEd,null,null)
D.cRN=w([A.cV,A.j_,A.cV],x.O)
D.ccd=new B.ab(A.a5,A.a9,A.x,D.cRN,null,null)
D.byj=new B.u(1,0.07058823529411765,0.0784313725490196,0.10196078431372549,A.q)
D.cF0=w([F.agW,D.byj],x.O)
D.cch=new B.ab(A.aZ,A.b1,A.x,D.cF0,null,null)
D.ccV=w([0,4,7],x.t)
D.ccW=w([0,4,7,12],x.t)
D.ccX=w([0,4,7,4],x.t)
D.aDP=w([A.he,A.yM],x.O)
D.aDi=w([A.fz,A.cW],x.O)
D.aBC=w([A.bj,A.e2],x.O)
D.d__=w([A.aW,A.de],x.O)
D.du7=w([A.ca,A.m_],x.O)
D.aB1=w([A.cR,A.jU],x.O)
D.d4t=w([A.bQ,A.aM],x.O)
D.cdi=w([D.aDP,D.aDi,A.a64,D.aBC,D.d__,A.a60,A.a6g,D.du7,D.aB1,D.d4t],B.as("N<af<u>>"))
D.chZ=w([120,220,380],x.t)
D.clJ=w([12,16,19,24],x.t)
D.clV=w([1400,800,450,2400],x.t)
D.cur=w([250,450,900,1500],x.t)
D.biP=new B.u(1,0.9647058823529412,0.8274509803921568,0.7215686274509804,A.q)
D.bv2=new B.u(1,0.8862745098039215,0.6823529411764706,0.5254901960784314,A.q)
D.bsO=new B.u(1,0.7450980392156863,0.5411764705882353,0.4,A.q)
D.byV=new B.u(1,0.5529411764705883,0.3568627450980392,0.24313725490196078,A.q)
D.bs_=new B.u(1,0.3686274509803922,0.23529411764705882,0.1568627450980392,A.q)
D.aAg=w([D.biP,D.bv2,D.bsO,D.byV,D.bs_],x.O)
D.f6K=new B.y(-25,A.aD)
D.eVG=new B.y(25,A.bB)
D.cEj=w([D.f6K,D.eVG],B.as("N<+(F,u)>"))
D.cLT=w([50,25,75],x.t)
D.cRF=w([0,5,10,15,18,20,25],x.t)
D.d_i=w([900,500,250,1600],x.t)
D.d3E=w([A.bj,A.bG,A.bc,A.bj],x.O)
D.a5W=w([A.aA,A.bv,A.bn,A.aI,A.oo],x.O)
D.d5u=w([A.aD,A.aA,A.cR,A.bv,A.bn,A.cD,A.ck,A.bG,A.Zu],x.O)
D.a5Z=w([0.04,0.17,0.3],x.n)
D.fr2=new C.vy("Small engine","Light, but weak. Fine on small moons.",0.2,0.6)
D.fr8=new C.vy("Medium engine","A good all-rounder.",0.3,0.9)
D.fr7=new C.vy("Big engine","Strong enough for heavy planets, but heavy and thirsty.",0.5,1.6)
D.IV=w([D.fr2,D.fr8,D.fr7],x._)
D.eSO=new B.y(6,"Easy")
D.eTC=new B.y(8,"Medium")
D.eOg=new B.y(10,"Hard")
D.d7f=w([D.eSO,D.eTC,D.eOg],x.L)
D.aC0=w([0.55,0.78,1],x.n)
D.aCa=w([A.c,A.h0,A.pk,A.aD],x.O)
D.aCi=w([A.bn,A.aA,A.bv,A.dv],x.O)
D.fr_=new C.vy("Radar","Shows your height above the ground.",0.1,0)
D.fr0=new C.vy("Gyroscope","Keeps the rocket upright by itself.",0.2,0)
D.fqY=new C.vy("Parachute","Slows you in air. Useless on the Moon, where there is none.",0.15,0)
D.aCr=w([D.fr_,D.fr0,D.fqY],x._)
D.ddz=w([-29.5,28.5],x.n)
D.ddF=w([A.br,A.cm,F.Nu,A.cw],x.O)
D.de_=w([47,100,220,470,1000],x.n)
D.dfr=w([0,0.32,0.62,1],x.n)
D.dfw=w([A.cV,A.j_,A.cV,A.cw],x.O)
D.K3={volts:0}
D.a7W=new B.bk(D.K3,[3],x.J)
D.Kz=new B.dX(["b","battery",0.2,0.3,D.a7W])
D.eyw={on:0}
D.dLp=new B.bk(D.eyw,[1],x.J)
D.ES=new B.dX(["s","switch",0.5,0.3,D.dLp])
D.foB=new B.dX(["l","bulb",0.8,0.3,A.ji])
D.d8J=w([D.Kz,D.ES,D.foB],x.d)
D.EQ=new B.aY(["b",0,"s",0])
D.fno=new B.aY(["s",1,"l",0])
D.aTL=new B.aY(["l",1,"b",1])
D.dsP=w([D.EQ,D.fno,D.aTL],x.o)
D.d83=w(["flashlight","torch","bulb","light","lamp"],x.s)
D.eNn=new C.nc("Flashlight","A battery pushes current round a loop. The switch closes the loop and the bulb glows. Flip the switch to turn it on.",D.d8J,D.dsP,D.d83)
D.aNn={ohms:0}
D.aKQ=new B.bk(D.aNn,[220],x.J)
D.fnZ=new B.dX(["r","resistor",0.5,0.3,D.aKQ])
D.foS=new B.dX(["d","led",0.8,0.3,A.ji])
D.dwn=w([D.Kz,D.fnZ,D.foS],x.d)
D.fmt=new B.aY(["b",0,"r",0])
D.fng=new B.aY(["r",1,"d",0])
D.fmB=new B.aY(["d",1,"b",1])
D.dGO=w([D.fmt,D.fng,D.fmB],x.o)
D.dwQ=w(["led","diode","indicator"],x.s)
D.eNu=new C.nc("Safe LED","An LED burns out with too much current, so a resistor goes in the loop to hold the current back.",D.dwn,D.dGO,D.dwQ)
D.a9s={level:0}
D.dKK=new B.bk(D.a9s,[0.2],x.J)
D.fo5=new B.dX(["p","pot",0.5,0.3,D.dKK])
D.fo7=new B.dX(["m","motor",0.8,0.3,A.ji])
D.d95=w([D.Kz,D.fo5,D.fo7],x.d)
D.fms=new B.aY(["b",0,"p",0])
D.fnb=new B.aY(["p",1,"m",0])
D.fn5=new B.aY(["m",1,"b",1])
D.dBJ=w([D.fms,D.fnb,D.fn5],x.o)
D.dss=w(["fan","motor","spin","dimmer"],x.s)
D.eNl=new C.nc("Electric fan","Current through a motor turns its coil into a magnet that spins. A dimmer knob changes how fast.",D.d95,D.dBJ,D.dss)
D.a7S=new B.bk(D.a9s,[0.9],x.J)
D.aTU=new B.dX(["s","solar",0.25,0.3,D.a7S])
D.aTT=new B.dX(["l","bulb",0.75,0.3,A.ji])
D.dc9=w([D.aTU,D.aTT],x.d)
D.fnl=new B.aY(["s",0,"l",0])
D.fn0=new B.aY(["l",1,"s",1])
D.d9X=w([D.fnl,D.fn0],x.o)
D.dCy=w(["solar","sun","without battery","no battery","free"],x.s)
D.eNo=new C.nc("Sun-powered lamp","A solar panel turns light into electricity with no battery at all. More light, brighter bulb.",D.dc9,D.d9X,D.dCy)
D.foX=new B.dX(["c","crank",0.25,0.3,D.a7S])
D.dqs=w([D.foX,D.aTT],x.d)
D.fmw=new B.aY(["c",0,"l",0])
D.fn_=new B.aY(["l",1,"c",1])
D.dr9=w([D.fmw,D.fn_],x.o)
D.dqF=w(["crank","dynamo","alternator","generator","hand","bicycle","pedal"],x.s)
D.eNk=new C.nc("Hand-crank light","Turning a crank spins a magnet inside a coil of wire. That makes electricity, like a dynamo or an alternator. Tap the crank to spin it.",D.dqs,D.dr9,D.dqF)
D.dKJ=new B.bk(D.a9s,[0.7],x.J)
D.foc=new B.dX(["t","turbine",0.25,0.3,D.dKJ])
D.fnX=new B.dX(["m","motor",0.75,0.3,A.ji])
D.dk0=w([D.foc,D.fnX],x.d)
D.fnw=new B.aY(["t",0,"m",0])
D.fn6=new B.aY(["m",1,"t",1])
D.diO=w([D.fnw,D.fn6],x.o)
D.dp6=w(["wind","turbine","windmill","water","hydro"],x.s)
D.eNh=new C.nc("Wind-powered motor","The wind turns the blades, the blades turn a generator, and the electricity spins a motor. No battery.",D.dk0,D.diO,D.dp6)
D.aKN=new B.bk(D.K3,[9],x.J)
D.aaA=new B.dX(["b","battery",0.2,0.3,D.aKN])
D.aTR=new B.dX(["r","radio",0.8,0.3,A.ji])
D.dDc=w([D.aaA,D.ES,D.aTR],x.d)
D.fnq=new B.aY(["s",1,"r",0])
D.aTN=new B.aY(["r",1,"b",1])
D.ccy=w([D.EQ,D.fnq,D.aTN],x.o)
D.dBu=w(["radio","music","listen"],x.s)
D.eNt=new C.nc("Pocket radio","A 9 volt battery powers a radio. Radio waves in the air are caught by the aerial and turned into sound.",D.dDc,D.ccy,D.dBu)
D.dLP=new B.bk(D.K3,[12],x.J)
D.aTQ=new B.dX(["b","battery",0.2,0.3,D.dLP])
D.foC=new B.dX(["t","tv",0.8,0.3,A.ji])
D.d8L=w([D.aTQ,D.ES,D.foC],x.d)
D.fnr=new B.aY(["s",1,"t",0])
D.aTO=new B.aY(["t",1,"b",1])
D.dub=w([D.EQ,D.fnr,D.aTO],x.o)
D.dD9=w(["tv","television","screen","watch"],x.s)
D.eNe=new C.nc("Television","A TV needs more power than a torch. Twelve volts light up its screen of tiny coloured dots.",D.d8L,D.dub,D.dD9)
D.foq=new B.dX(["z","buzzer",0.8,0.3,A.ji])
D.cOh=w([D.Kz,D.ES,D.foq],x.d)
D.fns=new B.aY(["s",1,"z",0])
D.fnQ=new B.aY(["z",1,"b",1])
D.d2F=w([D.EQ,D.fns,D.fnQ],x.o)
D.dzE=w(["bell","buzzer","alarm","doorbell","sound"],x.s)
D.eNq=new C.nc("Doorbell","Press the switch and current flows through the buzzer, which shakes to make a sound.",D.cOh,D.d2F,D.dzE)
D.fo6=new B.dX(["h","heater",0.8,0.3,A.ji])
D.dnD=w([D.aaA,D.ES,D.fo6],x.d)
D.fnn=new B.aY(["s",1,"h",0])
D.fmK=new B.aY(["h",1,"b",1])
D.d3z=w([D.EQ,D.fnn,D.fmK],x.o)
D.cxJ=w(["heater","toaster","heat","hot","kettle","warm"],x.s)
D.eNf=new C.nc("Toaster","A heater coil resists the current, so it gets hot and glows orange. Toasters, kettles and hair dryers all work like this.",D.dnD,D.d3z,D.cxJ)
D.foE=new B.dX(["s","solar",0.2,0.25,D.a7S])
D.dLU=new B.bk(D.aNn,[100],x.J)
D.foH=new B.dX(["r","resistor",0.55,0.25,D.dLU])
D.foQ=new B.dX(["c","capacitor",0.85,0.25,A.ji])
D.fo2=new B.dX(["q","resistor",0.55,0.6,D.aKQ])
D.foF=new B.dX(["d","led",0.85,0.6,A.ji])
D.dtA=w([D.foE,D.foH,D.foQ,D.fo2,D.foF],x.d)
D.fnm=new B.aY(["s",0,"r",0])
D.fnf=new B.aY(["r",1,"c",0])
D.fmy=new B.aY(["c",1,"s",1])
D.fmx=new B.aY(["c",0,"q",0])
D.fne=new B.aY(["q",1,"d",0])
D.fmC=new B.aY(["d",1,"c",1])
D.dgt=w([D.fnm,D.fnf,D.fmy,D.fmx,D.fne,D.fmC],x.o)
D.dpH=w(["capacitor","store","charge","flash"],x.s)
D.eNs=new C.nc("Solar flash","A solar panel slowly fills a capacitor with charge, like a tank. The capacitor keeps the LED lit for a moment even in the shade.",D.dtA,D.dgt,D.dpH)
D.fof=new B.dX(["b","battery",0.15,0.3,D.a7W])
D.foZ=new B.dX(["l1","bulb",0.5,0.3,A.ji])
D.fon=new B.dX(["l2","bulb",0.85,0.3,A.ji])
D.d6z=w([D.fof,D.foZ,D.fon],x.d)
D.fmr=new B.aY(["b",0,"l1",0])
D.fmX=new B.aY(["l1",1,"l2",0])
D.fmY=new B.aY(["l2",1,"b",1])
D.dkS=w([D.fmr,D.fmX,D.fmY],x.o)
D.dCT=w(["series","two bulbs","dim"],x.s)
D.eNi=new C.nc("Two bulbs in a row","Bulbs wired one after another share the push, so each one is dimmer. Add the second bulb and watch.",D.d6z,D.dkS,D.dCT)
D.eyT={volts:0,charge:1}
D.dLY=new B.bk(D.eyT,[1.5,0],x.J)
D.foN=new B.dX(["b","battery",0.75,0.3,D.dLY])
D.d5S=w([D.aTU,D.foN],x.d)
D.fnk=new B.aY(["s",0,"b",0])
D.fmv=new B.aY(["b",1,"s",1])
D.dgN=w([D.fnk,D.fmv],x.o)
D.dpT=w(["charge","rechargeable","flat","recharge"],x.s)
D.eNg=new C.nc("Charge a flat battery","A 1.5 V battery starts flat. A solar panel pushes current into it (+ to +, \u2212 to \u2212) and the charge bar fills up. When it is full, take it off the panel and use it to run a bulb or a calculator.",D.d5S,D.dgN,D.dpT)
D.dLO=new B.bk(D.K3,[4.5],x.J)
D.fo8=new B.dX(["b","battery",0.2,0.3,D.dLO])
D.aTP=new B.dX(["p","phone",0.8,0.3,A.ji])
D.djO=w([D.fo8,D.ES,D.aTP],x.d)
D.fnp=new B.aY(["s",1,"p",0])
D.aaz=new B.aY(["p",1,"b",1])
D.dyo=w([D.EQ,D.fnp,D.aaz],x.o)
D.dA8=w(["phone","charger","usb","mobile"],x.s)
D.eNm=new C.nc("Phone charger","A phone charges with 4 to 7 volts. A 4.5 V battery does it. Nine volts would burn it out!",D.djO,D.dyo,D.dA8)
D.fnU=new B.dX(["f","fan",0.8,0.3,A.ji])
D.cpM=w([D.Kz,D.fnU],x.d)
D.fmq=new B.aY(["b",0,"f",0])
D.fmI=new B.aY(["f",1,"b",1])
D.d4c=w([D.fmq,D.fmI],x.o)
D.dsr=w(["fan","cool","air","wind"],x.s)
D.eNv=new C.nc("Cooling fan","A motor turns the blades. More volts, faster fan. It works either way round.",D.cpM,D.d4c,D.dsr)
D.fov=new B.dX(["b","battery",0.15,0.2,D.a7W])
D.fnV=new B.dX(["a","ammeter",0.5,0.2,A.ji])
D.fnT=new B.dX(["l","bulb",0.85,0.2,A.ji])
D.fox=new B.dX(["v","voltmeter",0.5,0.6,A.ji])
D.dqd=w([D.fov,D.fnV,D.fnT,D.fox],x.d)
D.fmo=new B.aY(["b",0,"a",0])
D.fmm=new B.aY(["a",1,"l",0])
D.fnB=new B.aY(["v",0,"l",0])
D.fnC=new B.aY(["v",1,"l",1])
D.dgF=w([D.fmo,D.fmm,D.aTL,D.fnB,D.fnC],x.o)
D.dGN=w(["meter","measure","volt","amp","current","power","watt"],x.s)
D.eNr=new C.nc("Measure a bulb","The ammeter is in the loop (in a row with the bulb) to read the current. The voltmeter goes across the bulb to read its volts. Multiply them to get the watts!",D.dqd,D.dgF,D.dGN)
D.fp1=new B.dX(["b","battery",0.15,0.2,D.aKN])
D.foe=new B.dX(["t","tv",0.55,0.2,A.ji])
D.aKO=new B.bk(D.K3,[5],x.J)
D.fo_=new B.dX(["c","buck",0.4,0.5,D.aKO])
D.fog=new B.dX(["p","phone",0.8,0.5,A.ji])
D.ddO=w([D.fp1,D.foe,D.fo_,D.fog],x.d)
D.fmu=new B.aY(["b",0,"t",0])
D.aTJ=new B.aY(["b",0,"c",0])
D.aTK=new B.aY(["c",1,"p",0])
D.djL=w([D.fmu,D.aTO,D.aTJ,D.aTK,D.aaz],x.o)
D.dbH=w(["phone and tv","reduce","step down","converter","buck","one battery","tv and phone","lower voltage"],x.s)
D.eNj=new C.nc("Phone and TV on one battery","The TV needs 9 volts, but a phone burns out above 7. A step-down converter takes the 9 V down to 5 V for the phone, so one battery runs both. The TV takes the 9 V straight from the battery.",D.ddO,D.djL,D.dbH)
D.fo1=new B.dX(["c","buck",0.5,0.3,D.aKO])
D.d3l=w([D.aTQ,D.fo1,D.aTP],x.d)
D.d9f=w([D.aTJ,D.aTK,D.aaz],x.o)
D.cBi=w(["safe","charger","adapter","usb","lower","reduce"],x.s)
D.eNd=new C.nc("Safe phone charger","A 12 V battery would burn the phone. The step-down converter brings 12 V down to 5 V, which is what a phone wants.",D.d3l,D.d9f,D.cBi)
D.fol=new B.dX(["d","diode",0.5,0.3,A.ji])
D.dl8=w([D.aaA,D.fol,D.aTR],x.d)
D.fmp=new B.aY(["b",0,"d",0])
D.fmD=new B.aY(["d",1,"r",0])
D.cQS=w([D.fmp,D.fmD,D.aTN],x.o)
D.dbj=w(["diode","protect","backwards","one way"],x.s)
D.eNp=new C.nc("Protect with a diode","A diode lets electricity go one way only, so a battery put in backwards cannot hurt the radio. It uses up about 0.7 V.",D.dl8,D.cQS,D.dbj)
D.T6=w([D.eNn,D.eNu,D.eNl,D.eNo,D.eNk,D.eNh,D.eNt,D.eNe,D.eNq,D.eNf,D.eNs,D.eNi,D.eNg,D.eNm,D.eNv,D.eNr,D.eNj,D.eNd,D.eNp],B.as("N<nc>"))
D.hY4=new C.H5("Moon",1.62,A.cV,"The Moon has only one sixth of Earth's gravity, so landing is gentle.")
D.hY2=new C.H5("Mars",3.71,A.aA,"Mars has about 38 percent of Earth's gravity.")
D.hY5=new C.H5("Mercury",3.7,A.lC,"Mercury is small, so its gravity is like Mars.")
D.hY_=new C.H5("Venus",8.87,A.aW,"Venus is almost as heavy as Earth, with strong gravity.")
D.hY1=new C.H5("Earth",9.81,A.aI,"On Earth gravity is strong, and the air also slows you down.")
D.hY3=new C.H5("Neptune",11.15,A.dv,"Neptune pulls a little harder than Earth.")
D.hY0=new C.H5("Jupiter",24.79,A.cR,"Jupiter is so heavy that you would weigh two and a half times as much!")
D.tu=w([D.hY4,D.hY2,D.hY5,D.hY_,D.hY1,D.hY3,D.hY0],B.as("N<H5>"))
D.dgr=w(["A motor that works without a battery","Free electricity","A radio with no battery","A night light that charges in the day","A hand-powered torch","A TV","A doorbell","A wind-powered fan"],x.s)
D.dhc=w([0.2,0.5,0.8],x.n)
D.b3O=new C.Ln(0,"accordion")
D.d4A=w([A.jy,A.zK,A.zw],x.x)
D.dda=w(["Mail","SMS","Ad"],x.s)
D.d5m=w(["Lands in the inbox","Texts the phone","Shows on the feed"],x.s)
D.hWe=new C.Bd(D.b3O,"MESSAGE FUNNEL","Panels fold out of each other, one hinge at a time",D.aDP,D.d4A,D.dda,D.d5m)
D.aem=new C.Ln(1,"flip")
D.dpB=w([A.tm,A.Dw,A.r6],x.x)
D.dju=w(["Unlock","Verify","Secure"],x.s)
D.d3g=w(["Opens the door","Checks the key","Locks it safe"],x.s)
D.hWd=new C.Bd(D.aem,"VAULT UNLOCK","Locked panels flip over to reveal what is inside",D.aDi,D.dpB,D.dju,D.d3g)
D.b3P=new C.Ln(2,"towers")
D.di5=w([A.Dm,A.to,A.jz],x.x)
D.dhu=w(["Save","Grow","Earn"],x.s)
D.cRT=w(["","",""],x.s)
D.hWf=new C.Bd(D.b3P,"GROWTH SKYLINE","Solid towers rise from the floor and light up",A.a64,D.di5,D.dhu,D.cRT)
D.aen=new C.Ln(3,"assemble")
D.dqJ=w([A.pQ,A.hy,A.e7],x.x)
D.dcp=w(["Launch","Charge","Shine"],x.s)
D.dmB=w(["Lifts off","Powers up","Lights the sky"],x.s)
D.hWh=new C.Bd(D.aen,"ORBIT ASSEMBLY","Pieces spiral in from all sides and lock together",D.aBC,D.dqJ,D.dcp,D.dmB)
D.b3Q=new C.Ln(4,"carousel")
D.dqt=w([A.bc,A.ez],x.O)
D.ddl=w([A.mY,A.arl,A.QK],x.x)
D.d74=w(["Explore","Discover","Learn"],x.s)
D.djW=w(["Go anywhere","Find something new","Know more each day"],x.s)
D.hWc=new C.Bd(D.b3Q,"SPIN CAROUSEL","Cards swing around a glowing ring, front card shines",D.dqt,D.ddl,D.d74,D.djW)
D.b3R=new C.Ln(5,"burst")
D.dhp=w([A.i_,A.wt],x.O)
D.d5f=w([A.ku,A.mX,A.hA],x.x)
D.d5E=w(["Cheer","Win","Love"],x.s)
D.d8c=w(["Make some noise","First place","Share the joy"],x.s)
D.hWg=new C.Bd(D.b3R,"POP BURST","Cards pop in with a shockwave and a burst of sparks",D.dhp,D.d5f,D.d5E,D.d8c)
D.aD_=w([D.hWe,D.hWd,D.hWf,D.hWh,D.hWc,D.hWg],B.as("N<Bd>"))
D.fgM=new B.aX("skin","Skin",U.arn)
D.fiv=new B.aX("muscle","Muscles",A.Qh)
D.fi8=new B.aX("organ","Organs",A.hA)
D.bSi=new B.Z(62747,"MaterialIcons",!1)
D.fii=new B.aX("bone","Skeleton",D.bSi)
D.fiD=new B.aX("vessel","Blood vessels",A.pR)
D.dib=w([D.fgM,D.fiv,D.fi8,D.fii,D.fiD],x.r)
D.fr1=new C.vy("Simple legs","Light. Land gently.",0.15,0.2)
D.fr3=new C.vy("Shock legs","Springs soak up a harder landing.",0.3,0.28)
D.fr6=new C.vy("Airbags","Bounce safely at higher speed and survive a tilt.",0.4,0.34)
D.DS=w([D.fr1,D.fr3,D.fr6],x._)
D.flM=new B.aY(["beat",0.18,0.28,0])
D.fnt=new B.aY(["burst",0.7,0.2,0])
D.fnH=new B.aY(["delay",0.45,0.5,1])
D.fn8=new B.aY(["ripple",0.75,0.6,3])
D.dc4=w([D.flM,D.fnt,D.fnH,D.fn8],x.e)
D.doR=w([S.l1,O.Kx,F.Vt],x.u)
D.hT4=new C.GT("First spark","A clock lights a burst and a ripple",D.dc4,D.doR)
D.fmH=new B.aY(["beat",0.15,0.3,1])
D.fjX=new B.aY(["ripple",0.62,0.15,0])
D.fnD=new B.aY(["delay",0.4,0.45,0])
D.fme=new B.aY(["ripple",0.7,0.45,0])
D.flG=new B.aY(["delay",0.4,0.7,1])
D.fnc=new B.aY(["shake",0.75,0.75,0])
D.dEg=w([D.fmH,D.fjX,D.fnD,D.fme,D.flG,D.fnc],x.e)
D.ePq=new B.y(2,4)
D.aTj=new B.y(4,5)
D.dgg=w([S.l1,O.Kx,F.Vt,D.ePq,D.aTj],x.u)
D.hT6=new C.GT("Heartbeat","Two thumps, then a shake",D.dEg,D.dgg)
D.flS=new B.aY(["dice",0.15,0.7,1])
D.fnL=new B.aY(["echo",0.4,0.7,0])
D.fm9=new B.aY(["comet",0.7,0.5,4])
D.fnu=new B.aY(["burst",0.72,0.2,1])
D.fmE=new B.aY(["burst",0.3,0.25,0])
D.flT=new B.aY(["pop",0.55,0.85,0])
D.cxi=w([D.flS,D.fnL,D.fm9,D.fnu,D.fmE,D.flT],x.e)
D.eOK=new B.y(1,3)
D.eOL=new B.y(1,4)
D.aTf=new B.y(0,5)
D.dqn=w([S.l1,Q.vJ,D.eOK,D.eOL,D.aTf],x.u)
D.hT5=new C.GT("Fireworks","Dice launch comets that burst in colour",D.cxi,D.dqn)
D.fm1=new B.aY(["beat",0.15,0.2,2])
D.fmT=new B.aY(["chance",0.4,0.2,0])
D.flP=new B.aY(["ball",0.7,0.12,3])
D.flz=new B.aY(["chance",0.4,0.5,1])
D.fnJ=new B.aY(["ball",0.3,0.08,1])
D.fkO=new B.aY(["ripple",0.7,0.55,3])
D.cqe=w([D.fm1,D.fmT,D.flP,D.flz,D.fnJ,D.fkO],x.e)
D.ePr=new B.y(2,5)
D.cO0=w([S.l1,Q.vJ,O.aap,F.Vu,D.ePr],x.u)
D.hT3=new C.GT("Rain","Balls fall at random and splash",D.cqe,D.cO0)
D.fmU=new B.aY(["beat",0.12,0.45,2])
D.fnv=new B.aY(["toggle",0.38,0.2,0])
D.fnF=new B.aY(["wash",0.7,0.15,4])
D.flR=new B.aY(["count3",0.38,0.45,0])
D.fnx=new B.aY(["burst",0.72,0.4,0])
D.fmF=new B.aY(["light",0.55,0.7,1])
D.flA=new B.aY(["pop",0.8,0.8,4])
D.dty=w([D.fmU,D.fnv,D.fnF,D.flR,D.fnx,D.fmF,D.flA],x.e)
D.eQ_=new B.y(3,6)
D.ctr=w([S.l1,Q.vJ,O.aap,F.Vu,D.aTf,D.eQ_],x.u)
D.hT1=new C.GT("Disco","A beat drives lights, washes and bursts",D.dty,D.ctr)
D.fnP=new B.aY(["button",0.12,0.2,0])
D.flf=new B.aY(["delay",0.34,0.2,1])
D.fnO=new B.aY(["light",0.56,0.2,1])
D.fnE=new B.aY(["delay",0.56,0.45,1])
D.fmW=new B.aY(["ball",0.34,0.6,0])
D.fly=new B.aY(["delay",0.34,0.8,1])
D.fjN=new B.aY(["burst",0.7,0.8,5])
D.cdk=w([D.fnP,D.flf,D.fnO,D.fnE,D.fmW,D.fly,D.fjN],x.e)
D.eSi=new B.y(5,6)
D.dzP=w([S.l1,Q.vJ,F.Vt,F.Vu,D.aTj,D.eSi],x.u)
D.hT2=new C.GT("Domino","Tap the button and watch it run down the line",D.cdk,D.dzP)
D.aDm=w([D.hT4,D.hT6,D.hT5,D.hT3,D.hT1,D.hT2],B.as("N<GT>"))
D.do5=w([0.05,0.15,0.25],x.n)
D.dp4=w([1.5,3,4.5,9,12],x.n)
D.ff_=new B.aX("dice","Dice",A.ti)
D.fgj=new B.aX("coin","Coin",O.zE)
D.fiy=new B.aX("num","Number",A.zN)
D.dpj=w([D.ff_,D.fgj,D.fiy],x.r)
D.dpn=w(["skin","muscle","organ","bone","vessel"],x.s)
D.aDs=w([A.c7,A.aW,A.be,A.aI,A.bj,A.ca,A.cR,A.fz],x.O)
D.dqv=w([A.ca,A.aI,A.eL,A.be],x.O)
D.drI=w([],x.h)
D.eGt=new C.el("battery","Battery","\ud83d\udd0b",A.be,"Pushes electric charge round a loop. Tap it to change how many volts it has. More volts means a stronger push.","Two different metals sit in a chemical paste. The chemicals swap electrons between the metals, and that makes a voltage.")
D.eGz=new C.el("solar","Solar panel","\u2600\ufe0f",A.bv,"Makes electricity from light, with no battery. Use the light slider: more sunshine means more volts.","Slices of silicon. When light hits them it knocks electrons loose, and a layer on each side pushes them one way.")
D.eHd=new C.el("crank","Hand crank","\ud83d\udd04",A.cR,"A generator you turn by hand. Tap it again and again: the faster you spin it, the more volts it makes.","A magnet spins inside a coil of copper wire. A moving magnet pushes electrons along the wire. This is how an alternator or dynamo works.")
D.eGQ=new C.el("turbine","Wind turbine","\ud83c\udf2c\ufe0f",A.aI,"A generator turned by the wind. Change the wind strength to change the volts.","Blades catch the wind and turn a shaft joined to a generator, the same coil-and-magnet idea as a dynamo.")
D.eGl=new C.el("buck","Step-down converter","\ud83d\udd3d",A.fz,"Brings the volts DOWN to the number you choose (3, 5, 6 or 9 V), so a gadget that needs few volts is safe on a big battery. The + (left) dot is the input from the battery. The right dot is the output to the gadget. More volts must go in than come out.","A fast switch chops the power into tiny pulses, and a coil and capacitor smooth them out to a lower voltage. Very little energy is wasted as heat.")
D.eGO=new C.el("regulator","5 V regulator","\ud83e\uddca",A.bQ,"Always gives out 5 volts, whatever bigger battery you use. The + (left) dot is the input. It turns the extra volts into HEAT, so it gets hot if the gadget takes a lot of current. Great for a phone, too hot for a big load.","A transistor acts like a tap that closes more when too many volts arrive, and a tiny circuit checks the output many times a second.")
D.eHi=new C.el("diode","Diode","\u27a1\ufe0f",A.aW,"Lets electricity go one way only (left to right). It uses up about 0.7 volts. Put it in a loop so a battery connected backwards cannot hurt a gadget.","A join between two kinds of crystal that electrons can cross in one direction but not the other.")
D.eH_=new C.el("ldr","Light sensor","\ud83c\udf1e",A.eL,"A resistor that changes with light: in the dark it holds the current back, in bright light it lets more through. Tap it and move the Light slider.","A flat disc of a special material (cadmium sulfide) that frees more electrons when light hits it.")
D.eGE=new C.el("switch","Switch","\ud83c\udf9a\ufe0f",A.bj,"Opens or closes the loop. Electricity only flows round a closed loop. Tap it to flip it.","Two metal contacts. Flipping the lever makes them touch, or pulls them apart.")
D.eHf=new C.el("fuse","Fuse","\ud83e\uddef",A.c7,"A safety part. If too much current flows, its thin wire melts and the loop breaks, which stops fires.","A very thin strip of metal inside a glass tube. It heats up and melts when the current is too high.")
D.eGd=new C.el("pot","Dimmer knob","\ud83c\udf9b\ufe0f",A.fz,"A resistor you can change. Turn it to let less or more current through, like a volume control.","A strip of resistive material with a sliding contact that touches it at different places.")
D.eH0=new C.el("resistor","Resistor","\u3030\ufe0f",A.aW,"Holds back the current, which protects other parts. Tap it to change its size in ohms.","A tiny rod of carbon or a thin metal film, with coloured stripes that tell you its ohms.")
D.eH2=new C.el("bulb","Light bulb","\ud83d\udca1",A.eL,"Glows when current heats its thin wire. It is made for 3 volts. Much more and it burns out!","A very thin coil of tungsten wire in a glass bulb with no air, so it can glow white hot without burning.")
D.eGB=new C.el("led","LED","\ud83d\udd34",A.aA,"A light that uses very little power. It only works one way round, and it burns out without a resistor to protect it.","A tiny chip of special crystal. When electrons cross the join in the chip they give off light.")
D.eGF=new C.el("motor","Motor","\u2699\ufe0f",A.bQ,"Turns electricity into spinning. More current spins it faster. It is the reverse of a generator.","Coils of wire become magnets when current flows, and they push and pull against fixed magnets to make a shaft turn.")
D.eGX=new C.el("buzzer","Buzzer","\ud83d\udd14",A.ca,"Makes a sound when current flows through it.","A thin metal disc is pulled and released many times a second by electric pulses. That shakes the air as sound.")
D.eGu=new C.el("heater","Heater","\ud83d\udd25",A.cR,"Turns electricity into heat. Toasters and kettles work like this. More power makes it glow hotter.","A long coil of special wire that resists the current. The current has to push through it, and that makes it hot.")
D.eGS=new C.el("capacitor","Capacitor","\ud83e\udeab",A.cv,"Stores electric charge like a tiny rechargeable tank. It fills up from a battery, then can give the charge back.","Two sheets of metal foil, rolled up with a thin plastic sheet between them.")
D.eGK=new C.el("radio","Radio","\ud83d\udcfb",A.oo,"Needs about 3 volts or more. When it has power it picks up stations and plays them.","An aerial catches invisible radio waves. A tuner picks one station, and a chip turns it back into sound for the speaker.")
D.eGH=new C.el("tv","Samsung Neo QLED 8K","\ud83d\udcfa",A.bc,"Needs 5.5 to 13.5 volts and the + (left) dot towards the battery +. When it switches on it shows NGMY animation channels. Tap it 3 times quickly to open the big screen.","Millions of tiny red, green and blue lights, called pixels, that glow at different strengths to make every colour.")
D.eGk=new C.el("voltmeter","Voltmeter","\ud83e\udded",A.bu,"Measures volts. Wire it across a part (one dot each side) to read how many volts that part gets. It never goes in the loop itself.","A very sensitive coil on a needle, behind a huge resistor so almost no current is stolen from the circuit.")
D.eGr=new C.el("ammeter","Ammeter","\ud83d\udcdf",A.aW,"Measures how much current is flowing. It goes IN the loop, one after another with the part you are measuring. Never wire it straight across a battery!","A coil on a needle with a tiny resistor, so the current passes through it almost freely.")
D.eGx=new C.el("fan","Fan","\ud83c\udf00",A.aI,"Spins its blades when it gets 2 to 9 volts. More volts, faster spin. Works either way round.","A small motor turns plastic blades that push the air.")
D.eHk=new C.el("speaker","Speaker","\ud83d\udd0a",A.ca,"Plays a sound when powered (1.5 to 9 volts). The + dot goes to the battery +.","A coil and magnet shake a paper cone back and forth. The cone pushes the air to make sound.")
D.eH9=new C.el("clock","Digital clock","\u23f0",A.be,"Shows the real time once it has 2.5 to 7 volts. Too many volts and it burns out. The + dot goes to the battery +.","A quartz crystal ticks exactly 32,768 times a second, and a chip counts the ticks to show the time.")
D.eGN=new C.el("calculator","Calculator","\ud83e\uddee",A.N4,"Sips power: it works from 1.2 to 4.8 volts. A 9 volt battery would burn it out. The + dot goes to the battery +.","A tiny chip does the sums and a liquid-crystal screen shows the numbers. A little solar cell can power it.")
D.eGq=new C.el("phone","iPhone 18 Pro Max","\ud83d\udcf1",A.cv,"The newest iPhone with a Dynamic Island. Tap it 3 times for the big phone, 4 times to make it bigger. It charges when it gets 4 to 7 volts (a USB charger gives 5). Too little and it will not charge; too much and it burns. The + dot goes to the battery +.","A lithium battery is filled slowly by a charging chip that keeps the voltage just right.")
D.eHj=new C.el("router","WiFi router","\ud83d\udcf6",A.fz,"Needs 8 to 14 volts. Its lights blink when it is working. The + dot goes to the battery +.","A small computer plus a radio that sends and receives the internet through the air.")
D.eHm=new C.el("siren","Siren","\ud83d\udea8",A.aA,"A loud alarm that needs 5 to 13.5 volts. Lights flash and the sound goes up and down. The + dot goes to the battery +.","A motor spins a mirror that sweeps the light, and an oscillator makes the rising and falling tone.")
D.eGg=new C.el("toycar","Toy car","\ud83d\ude97",A.cR,"A little motor drives the wheels once it gets 2 to 9 volts. Works either way round.","A small motor turns a gear that spins the back wheels.")
D.eHn=new C.el("kettle","Kettle","\ud83e\uded6",A.mQ,"Boils water with a heating coil. It needs 3 to 13 volts and a strong battery. Watch the steam!","A coil of resistance wire at the bottom heats the water. A thermostat switches it off when it boils.")
D.eGo=new C.el("lamp","Desk lamp","\ud83e\ude94",A.eL,"A bright lamp that needs 2.5 to 8 volts. It gets brighter with more volts. Works either way round.","A bulb in a bendy arm, with a shade that points the light down at your desk.")
D.eGA=new C.el("lights","Party lights","\ud83c\udf84",A.oo,"A string of coloured lights that twinkle. They need 3.5 to 13.5 volts. The + dot goes to the battery +.","Many small bulbs joined along one wire, each with its own colour of glass.")
D.eGL=new C.el("fridge","Fridge","\ud83e\uddca",A.hf,"Keeps food cold. Needs 4 to 13 volts. When it works the light inside comes on and frost appears. Works either way round.","A pump squeezes a special gas so it gets hot outside the fridge and very cold inside, carrying the warmth away.")
D.eGi=new C.el("washer","Washing machine","\ud83e\udee7",A.cv,"The drum spins and soap bubbles fly. Needs 5 to 13.5 volts. Works either way round.","A strong motor spins a drum full of water and clothes, back and forth, to shake the dirt out.")
D.eHa=new C.el("blender","Blender","\ud83e\udd64",A.c7,"Sharp blades whizz round and mash the fruit. Needs 2.4 to 10 volts. More volts, faster blades.","A fast motor spins steel blades at the bottom of a jug.")
D.eGI=new C.el("drone","Drone","\ud83d\ude81",A.bQ,"Four rotors lift it off the ground once it gets 5 to 12.5 volts. Works either way round.","Four small motors spin propellers that push air down, so the drone is pushed up.")
D.eGn=new C.el("drill","Power drill","\ud83d\udd29",A.aW,"The bit spins and sparks fly. Needs 3.5 to 12 volts. Works either way round.","A strong motor and gears turn the drill bit slowly but with great force.")
D.eGM=new C.el("torch","Torch","\ud83d\udd26",A.bN,"A torch beam. It needs only 2 to 6 volts. Too many volts and the little bulb pops. Works either way round.","A small bulb sits in a curved mirror that throws the light forward in a beam.")
D.eH7=new C.el("neon","Neon sign","\ud83e\udea7",A.ca,"A glowing OPEN sign that flickers on. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A glass tube full of neon gas glows when electricity passes through it.")
D.eGj=new C.el("microwave","Microwave","\ud83c\udf72",A.cR,"The plate turns and the timer counts down. Needs a lot of power: 8 to 13.5 volts. Works either way round.","A tube makes invisible microwaves that shake the water in food so it gets hot.")
D.eH1=new C.el("doorbell","Doorbell","\ud83d\udd14",A.bv,"Swings its bell and goes ding-dong. Needs 3 to 12 volts. The + dot goes to the battery +.","A little hammer, pulled by a magnet, hits a metal bar again and again.")
D.eGw=new C.el("camera","Security camera","\ud83d\udcf7",A.ao,"A red REC light blinks and the lens looks around. Needs 4 to 12 volts. The + dot goes to the battery +.","A small sensor turns light into numbers, many times a second, and a chip makes them into a video.")
D.eGW=new C.el("console","Game console","\ud83c\udfae",A.bj,"Plays a little ball game on its screen. Needs 4.5 to 9.5 volts. The + dot goes to the battery +.","A fast chip draws the picture over and over, many times each second.")
D.eHc=new C.el("heartmon","Heart monitor","\ud83e\ude7a",A.hI,"Draws a heartbeat line and beeps. Needs 3 to 9 volts. The + dot goes to the battery +.","Sensors on the body feel tiny electric signals made by the heart and a chip draws them as a line.")
D.eGh=new C.el("aquarium","Aquarium","\ud83d\udc20",A.bc,"A pump blows bubbles and a fish swims around. Needs 3 to 9 volts. Works either way round.","A small motor pushes air through a stone, making lots of tiny bubbles.")
D.eGR=new C.el("lighthouse","Lighthouse","\ud83d\uddfc",A.eL,"A bright beam sweeps round and round. Needs 4 to 13.5 volts. Works either way round.","A huge lamp sits inside a glass lens that squeezes the light into a beam. A motor turns the lens.")
D.eGZ=new C.el("discoball","Disco ball","\ud83e\udea9",A.oo,"Spins and throws sparkles everywhere. Needs 5 to 13.5 volts. Works either way round.","Hundreds of tiny mirrors on a ball bounce a spotlight all around the room as it turns.")
D.eHh=new C.el("robot","Robot","\ud83e\udd16",A.aI,"Its eyes light up and blink, and its arm waves. Needs 4 to 9 volts. The + dot goes to the battery +.","A tiny computer reads sensors and tells small motors in the arms and head what to do.")
D.eGf=new C.el("toaster","Toaster","\ud83c\udf5e",A.ec,"Glowing wires toast the bread, then it pops up. Needs 3.5 to 13 volts and a strong battery. Works either way round.","Thin wires get red hot as the current squeezes through them and toast the bread.")
D.eHl=new C.el("ledstrip","LED strip","\ud83c\udf08",A.ca,"A strip of colour-changing lights. Needs 3 to 13.5 volts. The + dot goes to the battery +.","Many tiny LEDs in red, green and blue sit along a bendy strip. Mixing the three makes every colour.")
D.eH6=new C.el("pump","Water pump","\ud83d\udeb0",A.aI,"Pushes water round a pipe. Needs 2.5 to 9 volts. Works either way round.","A small motor spins a paddle wheel inside a sealed case and flings water out of the pipe.")
D.eGT=new C.el("hairdryer","Hair dryer","\ud83d\udca8",A.i_,"Blows warm air. A hungry gadget: it needs 6 to 13 volts and a strong battery. Works either way round.","A fan blows air past a hot coil of wire, the same coil idea as a toaster.")
D.eH4=new C.el("headphones","Headphones","\ud83c\udfa7",A.bj,"Play music into your ears. They are quiet and need only 1.2 to 5 volts, so 9 volts would burn them. Use a step-down converter! The + dot goes to the battery +.","Two tiny speakers, one for each ear, shake the air with a coil and a thin cone.")
D.eGp=new C.el("smartwatch","Apple Watch Ultra","\u231a",A.bu,"Shows the time and your heartbeat. It sips power: 3 to 4.5 volts only. Use a step-down converter on bigger batteries. The + dot goes to the battery +.","A tiny chip, a screen and a sensor that shines green light on your wrist to feel your pulse.")
D.eHg=new C.el("tablet","iPad Pro M5","\ud83d\udcf2",A.cv,"A big screen playing NGMY ads. Needs 4.5 to 7.5 volts, so a 9 volt battery needs a step-down converter. The + dot goes to the battery +.","A bright flat screen, a fast chip and a lithium battery in a thin case.")
D.eGc=new C.el("lgtv","LG OLED evo G5","\ud83d\udcfa",A.hI,"A premium OLED TV where every pixel makes its own light, so black is truly black. Needs 5.5 to 13.5 volts. The + dot goes to the battery +. Tap it 3 times for the big screen, 4 times to make it bigger.","Each tiny pixel is an organic LED that glows by itself, so there is no backlight at all.")
D.eGJ=new C.el("sonytv","Sony Bravia 9","\ud83d\udcfa",A.bs,"A top Mini LED TV with thousands of tiny lights behind the screen for bright, rich pictures. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","Thousands of small LED zones switch on and off to light only the bright parts of the picture.")
D.eGC=new C.el("appletv","Apple TV 4K","\ud83d\udcfa",A.bO,"A slim silver TV with the Apple TV app screen. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","A fast chip decodes the video and a very thin panel shows it with wide, rich colour.")
D.eGY=new C.el("bangtv","Bang and Olufsen Beovision","\ud83d\udcfa",F.wr,"A luxury TV in brushed aluminium with a fabric speaker below the screen. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A hand-finished frame, a big OLED panel and a speaker wrapped in wool fabric.")
D.eGe=new C.el("iphonefold","iPhone Fold","\ud83d\udcf1",A.b2,"A phone that opens like a book into a big screen. Needs 4 to 7 volts, so a 9 volt battery would burn it: use a step-down converter. The + dot goes to the battery +. Tap 3 times for the big phone, 4 times to make it bigger.","A bendable glass screen folds along a hinge made of tiny gears.")
D.eGs=new C.el("galaxy","Samsung Galaxy S26 Ultra","\ud83d\udcf1",A.dv,"A top Android phone with a huge flat screen and a punch-hole camera. Needs 4 to 7 volts: use a step-down converter on bigger batteries. The + dot goes to the battery +.","A bright AMOLED screen where each pixel makes its own light, with a titanium frame.")
D.eHe=new C.el("zfold","Samsung Galaxy Z Fold7","\ud83d\udcf1",A.cD,"A foldable Samsung that opens into a small tablet. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A flexible screen and a strong hinge let it fold flat and open again many thousands of times.")
D.eGU=new C.el("pixel","Google Pixel 10 Pro XL","\ud83d\udcf1",A.bn,"Google's top phone with a smart camera bar. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A chip made for AI helps the camera and the phone understand what you need.")
D.eGP=new C.el("xiaomi","Xiaomi 16 Ultra","\ud83d\udcf1",A.ch,"A top Chinese phone built around a big camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A one-inch camera sensor catches a lot of light, so photos look good even at night.")
D.eH5=new C.el("huawei","Huawei Mate 80 Pro Max","\ud83d\udcf1",A.aA,"A premium Huawei flagship with a round camera ring. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A tough glass front, a big battery and a camera made with a famous camera maker.")
D.eGD=new C.el("oppo","OPPO Find X9 Ultra","\ud83d\udcf1",A.be,"A top OPPO with a super fast charger and two zoom cameras. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A curved glass screen, a big battery and a charger that fills it very quickly.")
D.eGV=new C.el("honor","Honor Magic V5","\ud83d\udcf1",A.cv,"One of the thinnest foldable phones. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A very thin hinge and a carbon-fibre frame keep it light even when it opens into a big screen.")
D.eH3=new C.el("vivo","vivo X300 Pro","\ud83d\udcf1",A.cR,"A premium vivo phone with a pro camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A big camera sensor and a special lens system make sharp photos and portraits.")
D.eH8=new C.el("ereader","Kindle Scribe","\ud83d\udcd6",A.bs,"A paper-like screen you can read in sunlight and write on. It sips power: 3 to 5.5 volts. The + dot goes to the battery +.","Tiny black and white capsules move up and down to make the page. It only uses power to change the page.")
D.eGb=new C.el("laptop","MacBook Pro M5 Max","\ud83d\udcbb",A.ck,"A top laptop with a bright screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +. Tap it 3 times to open its desktop, 4 times to make it bigger.","A very fast chip, a bright mini LED screen and a big battery in a thin aluminium case.")
D.eGG=new C.el("imac","iMac 32 inch","\ud83d\udda5\ufe0f",A.cD,"A beautiful all-in-one computer with a big screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +.","The whole computer is hidden behind the screen, which is only a few millimetres thick.")
D.eGy=new C.el("monitor","Pro Display XDR 8K","\ud83d\udda5\ufe0f",A.bc,"A studio monitor with a huge, super sharp screen. Needs 8 to 14 volts. The + dot goes to the battery +.","Thousands of LED zones give very bright whites and deep blacks, with millions of pixels.")
D.eGm=new C.el("projector","Sony Laser Projector","\ud83d\udcfd\ufe0f",A.eL,"Throws a giant picture onto a wall using a laser light. Needs 8 to 14 volts. The + dot goes to the battery +.","A laser lights up a glowing plate, and a lens spreads the picture across the wall.")
D.eGv=new C.el("carscreen","Luxury car touchscreen","\ud83d\ude98",A.aA,"The big screen in a luxury car with a map and the speed. Needs 9 to 14 volts: a 12 volt car battery. The + dot goes to the battery +.","A touch screen made to survive heat, cold and bumps, joined to the car computer.")
D.eHb=new C.el("vision","Apple Vision Pro","\ud83e\udd7d",A.bj,"Goggles with two tiny screens, one for each eye. Needs 5 to 9.5 volts. The + dot goes to the battery +.","Two screens with more pixels than a TV each sit very close to your eyes behind special lenses.")
D.Tv=w([D.eGt,D.eGz,D.eHd,D.eGQ,D.eGl,D.eGO,D.eHi,D.eH_,D.eGE,D.eHf,D.eGd,D.eH0,D.eH2,D.eGB,D.eGF,D.eGX,D.eGu,D.eGS,D.eGK,D.eGH,D.eGk,D.eGr,D.eGx,D.eHk,D.eH9,D.eGN,D.eGq,D.eHj,D.eHm,D.eGg,D.eHn,D.eGo,D.eGA,D.eGL,D.eGi,D.eHa,D.eGI,D.eGn,D.eGM,D.eH7,D.eGj,D.eH1,D.eGw,D.eGW,D.eHc,D.eGh,D.eGR,D.eGZ,D.eHh,D.eGf,D.eHl,D.eH6,D.eGT,D.eH4,D.eGp,D.eHg,D.eGc,D.eGJ,D.eGC,D.eGY,D.eGe,D.eGs,D.eHe,D.eGU,D.eGP,D.eH5,D.eGD,D.eGV,D.eH3,D.eH8,D.eGb,D.eGG,D.eGy,D.eGm,D.eGv,D.eHb],B.as("N<el>"))
D.dsl=w([5,10,15,25,45,60],x.t)
D.dsL=w([-0.045,0.03,-0.015],x.n)
D.aDX=w(["WOW","YES","BOOM","LOVE","GO!","\u2728"],x.s)
D.vm=w([0.05,0.2,0.35],x.n)
D.aE0=w([A.cV,A.jS,A.ur,A.G8],x.O)
D.bbo=new B.ad(0,A.I,A.hL,A.dU,6)
D.dvQ=w([D.bbo],x.V)
D.eNR=new B.y(0,"AND")
D.eON=new B.y(1,"Adder")
D.ePs=new B.y(2,"Blinker")
D.eQ0=new B.y(3,"Memory")
D.dwB=w([D.eNR,D.eON,D.ePs,D.eQ0],x.L)
D.aEa=w([-104,0,104],x.n)
D.aEc=w([-14,3],x.n)
D.dxC=w([-8,0,8],x.n)
D.aEk=w([-92,0,92],x.n)
D.dy6=w(["\ud83d\udc36","\ud83d\udc31","\ud83e\udd81","\ud83d\udc38","\ud83d\udc3c","\ud83e\udd8a","\ud83d\udc35","\ud83d\udc27","\ud83e\udd84","\ud83d\udc22","\ud83d\udc19","\ud83e\udd8b","\ud83c\udf4e","\ud83c\udf4c","\ud83c\udf49","\ud83d\ude80","\u26bd","\ud83c\udfb8"],x.s)
D.fqZ=new C.vy("Small tank","Light, but runs dry quickly.",0.2,0.7)
D.fr5=new C.vy("Medium tank","Balanced.",0.35,1)
D.fr4=new C.vy("Large tank","Lots of fuel, but fuel is heavy to carry.",0.6,1.5)
D.TG=w([D.fqZ,D.fr5,D.fr4],x._)
D.nW=w([0.04,0.2,0.36],x.n)
D.aEv=w([0,0.15,0,1.6,1,0.6,0.8],x.n)
D.fi6=new B.aX(D.b3O,"Fold",O.aso)
D.fh1=new B.aX(D.aem,"Flip",A.Db)
D.bSy=new B.Z(62889,"MaterialIcons",!1)
D.fiu=new B.aX(D.b3P,"Rise",D.bSy)
D.asA=new B.Z(983870,"MaterialIcons",!1)
D.fem=new B.aX(D.aen,"Assemble",D.asA)
D.fez=new B.aX(D.b3Q,"Spin",D.aqS)
D.fet=new B.aX(D.b3R,"Pop",A.ku)
D.dzM=w([D.fi6,D.fh1,D.fiu,D.fem,D.fez,D.fet],B.as("N<+(Ln,m,Z)>"))
D.aEA=w([A.ca,A.eL,A.bu,A.aI,A.bj,A.c7],x.O)
D.dAd=w(["How does it work?","Why is it not working?","What is the most important part?"],x.s)
D.dBj=w([3,4.5,5,6,9],x.n)
D.bc3=new B.ad(0,A.I,A.b9,A.J,16)
D.dBN=w([D.bc3],x.V)
D.h72=new B.D("\ud83e\uddcd",null,Q.Lr,null,null,null,null,null,null,null,null,null)
D.cck=new B.IY(5,null,null,A.bC,A.ca,null,null,null,null)
D.fxY=new B.a6(150,null,D.cck,null)
D.fPV=new B.I(!0,A.af,null,null,null,null,14,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hac=new B.D("Getting the body ready...",null,D.fPV,null,null,null,null,null,null,null,null,null)
D.h75=new B.D("Real 3D anatomy, kept on your phone",null,Ad.xN,null,null,null,null,null,null,null,null,null)
D.dBR=w([D.h72,A.ay,D.fxY,A.ad,D.hac,A.at,D.h75],x.p)
D.dCt=w(["solar","turbine","crank","pot"],x.s)
D.dCY=w([0,0.35,0.75,1],x.n)
D.dEx=w(["volts","level","ohms","on"],x.s)
D.bnB=new B.u(1,0.23137254901960785,0.43529411764705883,0.8470588235294118,A.q)
D.byn=new B.u(1,0.0392156862745098,0.10196078431372549,0.25098039215686274,A.q)
D.dEA=w([A.ak2,D.bnB,A.m5,D.byn],x.O)
D.dG4=w([A.jy,A.zK,A.zw,A.tm,A.Dw,A.r6,A.Dm,A.to,A.jz,A.pQ,A.hy,A.e7,A.hA,A.ij,A.mX,A.kU,A.r5,A.pO,A.ll,A.Q6,A.v8,A.Da,A.HV,A.QF,A.HP,A.Dl,A.Qh,A.arJ,H.asw,A.ku],x.x)
D.ewd={switch:0,clock:1,and:2,or:3,xor:4,nand:5,nor:6,not:7,led:8,buzzer:9}
D.hLj=new C.yL("Switch",F.oG,A.bv,0,"Tap it to turn it ON or OFF.")
D.hLf=new C.yL("Blinker",A.mZ,A.bu,0,"Turns itself ON and OFF. Tap to change the speed.")
D.hLg=new C.yL("AND",D.asA,A.cv,2,"ON only when BOTH inputs are ON.")
D.bU0=new B.Z(63671,"MaterialIcons",!1)
D.hLe=new C.yL("OR",D.bU0,A.bj,2,"ON when EITHER input is ON.")
D.hLh=new C.yL("XOR",U.ara,A.ca,2,"ON when the inputs are DIFFERENT.")
D.hLb=new C.yL("NAND",A.uW,A.aI,2,"OFF only when BOTH inputs are ON.")
D.bT8=new B.Z(63176,"MaterialIcons",!1)
D.hLc=new C.yL("NOR",D.bT8,A.fz,2,"ON only when BOTH inputs are OFF.")
D.hLd=new C.yL("NOT",V.Dp,A.cR,1,"Flips the signal: ON becomes OFF.")
D.hLi=new C.yL("Light",A3.kV,A.eL,1,"Glows when its input is ON.")
D.hLk=new C.yL("Buzzer",T.nR,A.c7,1,"Beeps while its input is ON.")
D.Ap=new B.bk(D.ewd,[D.hLj,D.hLf,D.hLg,D.hLe,D.hLh,D.hLb,D.hLc,D.hLd,D.hLi,D.hLk],B.as("bk<m,yL>"))
D.ey2={tv:0,lgtv:1,sonytv:2,appletv:3,bangtv:4,phone:5,iphonefold:6,galaxy:7,zfold:8,pixel:9,xiaomi:10,huawei:11,oppo:12,honor:13,vivo:14,tablet:15,ereader:16,laptop:17,imac:18,monitor:19,projector:20,carscreen:21,vision:22,smartwatch:23}
D.AR=new C.Kk(0,"tv")
D.fsx=new C.mn("Samsung Neo QLED 8K",D.AR,F.yA,A.aI)
D.fsn=new C.mn("LG OLED evo G5",D.AR,A.eu,A.hI)
D.fse=new C.mn("Sony Bravia 9",D.AR,A.G2,A.bs)
D.fsi=new C.mn("Apple TV 4K",D.AR,A.e1,A.bO)
D.fsf=new C.mn("Bang and Olufsen Beovision",D.AR,F.BT,F.wr)
D.aaL=new C.Kk(1,"iphone")
D.aUg=new C.mn("iPhone 18 Pro Max",D.aaL,D.alz,A.ck)
D.AT=new C.Kk(3,"fold")
D.byB=new B.u(1,0.6039215686274509,0.5843137254901961,0.5607843137254902,A.q)
D.fss=new C.mn("iPhone Fold",D.AT,D.byB,A.b2)
D.AS=new C.Kk(2,"android")
D.fst=new C.mn("Samsung Galaxy S26 Ultra",D.AS,F.N1,A.dv)
D.br4=new B.u(1,0.23137254901960785,0.25098039215686274,0.2823529411764706,A.q)
D.fsl=new C.mn("Samsung Galaxy Z Fold7",D.AT,D.br4,A.cD)
D.fsh=new C.mn("Google Pixel 10 Pro XL",D.AS,A.cV,A.bn)
D.fsp=new C.mn("Xiaomi 16 Ultra",D.AS,A.ie,A.ch)
D.fsk=new C.mn("Huawei Mate 80 Pro Max",D.AS,A.eF,A.aA)
D.fsg=new C.mn("OPPO Find X9 Ultra",D.AS,A.ep,A.be)
D.fsz=new C.mn("Honor Magic V5",D.AT,A.di,A.cv)
D.fsm=new C.mn("vivo X300 Pro",D.AS,A.fL,A.cR)
D.aUh=new C.Kk(4,"tablet")
D.fsr=new C.mn("iPad Pro M5",D.aUh,A.cV,A.aI)
D.aaM=new C.Kk(5,"reader")
D.fsA=new C.mn("Kindle Scribe",D.aaM,A.cS,A.bs)
D.xB=new C.Kk(6,"computer")
D.fsq=new C.mn("MacBook Pro M5 Max",D.xB,A.cV,A.ck)
D.fsw=new C.mn("iMac 32 inch",D.xB,A.bO,A.cD)
D.fso=new C.mn("Pro Display XDR 8K",D.xB,A.ie,A.bc)
D.fsj=new C.mn("Sony Laser Projector",D.xB,A.cq,A.eL)
D.fsu=new C.mn("Luxury car touchscreen",D.xB,N.mT,A.aA)
D.fsy=new C.mn("Apple Vision Pro",D.xB,A.cw,A.bj)
D.fsv=new C.mn("Apple Watch Ultra",D.AT,F.BT,A.bu)
D.mp=new B.bk(D.ey2,[D.fsx,D.fsn,D.fse,D.fsi,D.fsf,D.aUg,D.fss,D.fst,D.fsl,D.fsh,D.fsp,D.fsk,D.fsg,D.fsz,D.fsm,D.fsr,D.fsA,D.fsq,D.fsw,D.fso,D.fsj,D.fsu,D.fsy,D.fsv],B.as("bk<m,mn>"))
D.d3S=w([A.A],x.M)
D.d4n=w([A.aC,A.aG],x.M)
D.dfb=w([A.aC,A.A,A.aG],x.M)
D.dgT=w([A.aC,A.lW,A.A,A.lw,A.aG],x.M)
D.dwx=w([A.aC,A.lW,A.a5,A.a9,A.lw,A.aG],x.M)
D.dLd=new B.cZ([1,D.d3S,2,D.d4n,3,D.dfb,4,A.aF9,5,D.dgT,6,D.dwx],B.as("cZ<G,af<dn>>"))
D.eyQ={Calm:0,Box:1,Sleep:2}
D.cLk=w([4,2,6,0],x.n)
D.cLr=w([4,4,4,4],x.n)
D.cLs=w([4,7,8,0],x.n)
D.U7=new B.bk(D.eyQ,[D.cLk,D.cLr,D.cLs],B.as("bk<m,af<F>>"))
D.ewq={beat:0,button:1,dice:2,delay:3,echo:4,toggle:5,count3:6,chance:7,light:8,burst:9,ripple:10,ball:11,comet:12,shake:13,pop:14,wash:15}
D.ya=new C.a24(0,"source")
D.dgk=w(["every 1.4s","every 0.8s","every 0.45s","every 2.4s"],x.s)
D.hRV=new C.qI("Clock",A.mZ,D.ya,A.bu,D.dgk)
D.hRR=new C.qI("Button",A.Ij,D.ya,A.aW,A.M)
D.dBw=w(["random","quick","slow"],x.s)
D.hS1=new C.qI("Dice",A.ti,D.ya,A.ca,D.dBw)
D.bTE=new B.Z(63484,"MaterialIcons",!1)
D.Ft=new C.a24(1,"logic")
D.dH1=w(["0.25s","0.45s","0.9s","1.5s"],x.s)
D.hRY=new C.qI("Delay",D.bTE,D.Ft,A.cv,D.dH1)
D.dst=w(["fast","mid","slow"],x.s)
D.hS2=new C.qI("Echo",A.as0,D.Ft,A.bj,D.dst)
D.hS_=new C.qI("Every 2nd",V.Dp,D.Ft,A.fz,A.M)
D.bTm=new B.Z(63309,"MaterialIcons",!1)
D.hRX=new C.qI("Every 3rd",D.bTm,D.Ft,A.aI,A.M)
D.ccF=w(["50%","25%","75%"],x.s)
D.hS4=new C.qI("Chance",A6.asC,D.Ft,A.cR,D.ccF)
D.rz=new C.a24(2,"out")
D.hRT=new C.qI("Light",A3.kV,D.rz,A.eL,A.M)
D.hRU=new C.qI("Burst",A.ku,D.rz,A.ca,A.M)
D.hRS=new C.qI("Ripple",A.zQ,D.rz,A.bc,A.M)
D.hS0=new C.qI("Ball",A.asf,D.rz,A.cR,A.M)
D.hRZ=new C.qI("Comet",A.pQ,D.rz,A.bj,A.M)
D.bV3=new B.Z(983669,"MaterialIcons",!1)
D.hS3=new C.qI("Shake",D.bV3,D.rz,A.c7,A.M)
D.hS5=new C.qI("Pop",A.HR,D.rz,A.be,A.M)
D.hRW=new C.qI("Wash",A.Ql,D.rz,A.oi,A.M)
D.n2=new B.bk(D.ewq,[D.hRV,D.hRR,D.hS1,D.hRY,D.hS2,D.hS_,D.hRX,D.hS4,D.hRT,D.hRU,D.hRS,D.hS0,D.hRZ,D.hS3,D.hS5,D.hRW],B.as("bk<m,qI>"))
D.ewS={fridge:0,washer:1,blender:2,drone:3,drill:4,torch:5,neon:6,microwave:7,doorbell:8,camera:9,console:10,heartmon:11,aquarium:12,lighthouse:13,discoball:14,robot:15,toaster:16,ledstrip:17,pump:18,hairdryer:19,headphones:20,smartwatch:21,tablet:22,lgtv:23,sonytv:24,appletv:25,bangtv:26,iphonefold:27,galaxy:28,zfold:29,pixel:30,xiaomi:31,huawei:32,oppo:33,honor:34,vivo:35,ereader:36,laptop:37,imac:38,monitor:39,projector:40,carscreen:41,vision:42,radio:43,tv:44,fan:45,speaker:46,clock:47,calculator:48,phone:49,router:50,siren:51,toycar:52,lamp:53,lights:54,kettle:55}
D.bBm=new C.h6(20,4,13,!1)
D.bBN=new C.h6(14,5,13.5,!1)
D.bBE=new C.h6(9,2.4,10,!1)
D.bBS=new C.h6(7,5,12.5,!1)
D.bBH=new C.h6(8,3.5,12,!1)
D.bBi=new C.h6(15,2,6,!1)
D.bBQ=new C.h6(45,6,13.5,!0)
D.bBy=new C.h6(10,8,13.5,!1)
D.bBq=new C.h6(25,3,12,!0)
D.bBw=new C.h6(35,4,12,!0)
D.bBx=new C.h6(40,4.5,9.5,!0)
D.bBz=new C.h6(55,3,9,!0)
D.bBj=new C.h6(18,3,9,!1)
D.bBP=new C.h6(22,4,13.5,!1)
D.bBI=new C.h6(16,5,13.5,!1)
D.bBu=new C.h6(30,4,9,!0)
D.bC0=new C.h6(5,3.5,13,!1)
D.bBC=new C.h6(25,3,13.5,!0)
D.bBL=new C.h6(14,2.5,9,!1)
D.bBB=new C.h6(6,6,13,!1)
D.bBT=new C.h6(30,1.2,5,!0)
D.bC_=new C.h6(35,3,4.5,!0)
D.bBW=new C.h6(20,4.5,7.5,!0)
D.bBA=new C.h6(55,5.5,13.5,!0)
D.bBh=new C.h6(45,5.5,13.5,!0)
D.bBM=new C.h6(40,5.5,13.5,!0)
D.bBZ=new C.h6(60,6,13.5,!0)
D.am4=new C.h6(28,4,7,!0)
D.GZ=new C.h6(25,4,7,!0)
D.bBt=new C.h6(30,4,7,!0)
D.bBo=new C.h6(22,4,7,!0)
D.bBp=new C.h6(24,4,7,!0)
D.bBD=new C.h6(60,3,5.5,!0)
D.bBk=new C.h6(18,9,14,!0)
D.bBr=new C.h6(25,9,14,!0)
D.am5=new C.h6(30,8,14,!0)
D.bBn=new C.h6(20,8,14,!0)
D.bBv=new C.h6(30,9,14,!0)
D.bBU=new C.h6(22,5,9.5,!0)
D.bBl=new C.h6(30,2.5,10.5,!0)
D.bBJ=new C.h6(50,5.5,13.5,!0)
D.bBY=new C.h6(12,2,9.5,!1)
D.bBG=new C.h6(16,1.3,9.5,!0)
D.bBR=new C.h6(40,2.5,7,!0)
D.bBX=new C.h6(60,1.2,4.8,!0)
D.bBV=new C.h6(18,5,13.5,!0)
D.bBO=new C.h6(8,2,9.5,!1)
D.bBF=new C.h6(12,2.5,8,!1)
D.bBs=new C.h6(20,3.5,13.5,!0)
D.bBK=new C.h6(3.5,3,13,!1)
D.Aq=new B.bk(D.ewS,[D.bBm,D.bBN,D.bBE,D.bBS,D.bBH,D.bBi,D.bBQ,D.bBy,D.bBq,D.bBw,D.bBx,D.bBz,D.bBj,D.bBP,D.bBI,D.bBu,D.bC0,D.bBC,D.bBL,D.bBB,D.bBT,D.bC_,D.bBW,D.bBA,D.bBh,D.bBM,D.bBZ,D.am4,D.GZ,D.bBt,D.GZ,D.bBo,D.GZ,D.bBp,D.am4,D.GZ,D.bBD,D.bBk,D.bBr,D.am5,D.bBn,D.bBv,D.bBU,D.bBl,D.bBJ,D.bBY,D.bBG,D.bBR,D.bBX,D.GZ,D.am5,D.bBV,D.bBO,D.bBF,D.bBs,D.bBK],B.as("bk<m,h6>"))
D.ewn={"Adrenal glands":0,"Pituitary gland":1,Thymus:2,Tongue:3,"Voice box":4,"Spinal discs":5,Teeth:6,"Back muscles":7,"Chest wall muscles":8,"Face muscles":9,"Foot muscles":10,"Hip muscles":11,"Inner thigh muscles":12,"Pelvic floor":13,"Rotator cuff":14,Arteries:15,Veins:16,"Heart vessels":17,Skin:18,Head:19,Hair:20,Eyes:21,Ears:22,Nose:23,Lips:24,Neck:25,"Chest and belly":26,Arms:27,Hands:28,Legs:29,Feet:30,"Neck muscles":31,Trapezius:32,Deltoids:33,Pectorals:34,Biceps:35,Triceps:36,"Forearm muscles":37,Abs:38,Obliques:39,Latissimus:40,Glutes:41,Quadriceps:42,Hamstrings:43,Calves:44,"Shin muscles":45,Brain:46,Thyroid:47,Windpipe:48,"Food pipe":49,Lungs:50,Heart:51,Diaphragm:52,Liver:53,Gallbladder:54,Stomach:55,Spleen:56,Pancreas:57,Kidneys:58,"Small intestine":59,"Large intestine":60,Bladder:61,"Spinal cord":62,Skull:63,Jaw:64,"Neck bones":65,"Chest spine":66,"Lower spine":67,Tailbone:68,Ribs:69,Breastbone:70,Collarbones:71,"Shoulder blades":72,"Upper arm bones":73,"Forearm bones":74,"Hand bones":75,Pelvis:76,"Thigh bones":77,Kneecaps:78,"Shin bones":79,"Foot bones":80,Aorta:81,"Vena cava":82,"Neck arteries":83,"Lung vessels":84,"Leg arteries":85}
D.fdQ=new B.y("Hormones","Two small glands on top of the kidneys. They make adrenaline, the hormone that gets you ready to run or fight.")
D.eSf=new B.y("Hormones",'A pea-sized gland under the brain. It is the "master gland" that tells your other glands what to do.')
D.eS9=new B.y("Defence","A small gland behind the breastbone where young white blood cells learn to fight germs. It is biggest in children.")
D.f4q=new B.y("Senses","A strong muscle covered in about 10,000 taste buds. It helps you taste, chew, swallow and talk.")
D.f5p=new B.y("Breathing","The larynx holds your vocal cords. Air makes them buzz, and your mouth shapes the buzz into words. The epiglottis is a flap that stops food going down your windpipe.")
D.f4m=new B.y("Frame","Soft, spongy cushions between your vertebrae. They absorb shocks when you walk and jump. You are slightly taller in the morning because the discs fill up with water at night.")
D.eQ9=new B.y("Digestion","Adults have 32 teeth. The outside, called enamel, is the hardest substance in your body.")
D.f23=new B.y("Movement","Many layers of muscles along your spine keep you standing tall and let you bend and twist.")
D.fdZ=new B.y("Breathing","Muscles between your ribs lift the rib cage to help you breathe in and out.")
D.f5M=new B.y("Movement","You have over 40 muscles in your face. A smile uses about 12 of them. Others move your eyes and jaw.")
D.eVP=new B.y("Movement","Small muscles in your feet curl your toes and hold up the arch of your foot.")
D.ePO=new B.y("Movement","These lift your leg forward when you walk and keep your hips steady.")
D.eUO=new B.y("Movement","They pull your legs together and help you balance.")
D.eWQ=new B.y("Movement","A sling of muscles at the bottom of your pelvis that holds up the organs above it.")
D.eSo=new B.y("Movement","Four small muscles that hold your arm bone in your shoulder socket and let you rotate your arm.")
D.faX=new B.y("Blood","Strong tubes carrying fresh, oxygen-rich blood away from the heart to every part of you.")
D.fcj=new B.y("Blood","Tubes that bring used blood back to the heart. Tiny valves inside stop the blood flowing backwards.")
D.f1O=new B.y("Blood","The coronary arteries and veins feed the heart muscle itself. The heart needs its own supply of blood to keep beating.")
D.fc1=new B.y("Cover","Your biggest organ. It keeps water in and germs out, and sheds about 30,000 dead cells every minute.")
D.f0f=new B.y("Skin","Your head holds your brain, eyes, ears, nose and mouth. It weighs about 5 kg, as much as a bag of sugar.")
D.f5U=new B.y("Skin","You have about 100,000 hairs on your head. Each grows about a centimetre a month.")
D.ePV=new B.y("Senses","Your eyes turn light into signals for the brain. Each one sends the picture upside down and the brain flips it.")
D.eXd=new B.y("Senses","Ears hear sounds and also keep you balanced. The three tiny bones inside are the smallest in your body.")
D.f5y=new B.y("Senses","You can smell about a trillion different smells. Your nose also warms and cleans the air you breathe.")
D.f0D=new B.y("Senses","Your lips have lots of touch nerves and thin skin, which is why they are red.")
D.fca=new B.y("Frame","Your neck holds your head up and carries the windpipe, food pipe, blood vessels and nerves.")
D.f3N=new B.y("Cover","Your trunk holds your heart, lungs and digestive system, protected by skin, muscle and bone.")
D.eQ7=new B.y("Movement","Each arm has 30 bones. Your elbow bends one way and your shoulder moves in almost any direction.")
D.f6x=new B.y("Touch","Each hand has 27 bones and thousands of touch sensors. Fingertips are some of the most sensitive spots.")
D.fax=new B.y("Movement","Your legs have the biggest muscles and the longest bones in your body.")
D.f8t=new B.y("Balance","Each foot has 26 bones and about 125,000 sweat glands. Together they carry your whole weight.")
D.eO3=new B.y("Movement","These muscles turn and tilt your head. Your head weighs as much as a bowling ball, so they work all day.")
D.f3u=new B.y("Movement","A big kite-shaped muscle across your upper back that lifts your shoulders and moves your head.")
D.f3z=new B.y("Movement","The round caps of your shoulders. They lift your arms in every direction.")
D.eY0=new B.y("Movement","The chest muscles push your arms forward, like when you push a door.")
D.eSG=new B.y("Movement","The biceps bends your elbow. When a muscle works it gets shorter and fatter.")
D.eWC=new B.y("Movement","The triceps straightens your elbow. It works opposite the biceps: muscles can only pull, so they come in pairs.")
D.f2h=new B.y("Movement","Long muscles in your forearm pull on tendons that work your fingers, like puppet strings.")
D.f9m=new B.y("Movement","Your tummy muscles hold your body upright and help you bend and twist.")
D.fdV=new B.y("Movement","The muscles at the sides of your waist that help you twist and lean.")
D.f5R=new B.y("Movement","The widest muscle in your back. It pulls your arms down, like when you swim or climb.")
D.eNJ=new B.y("Movement","Your bottom muscles are the biggest in your body. They push you up stairs and keep you standing.")
D.f2u=new B.y("Movement","Four muscles at the front of your thigh. Together they are the strongest in your body for lifting weight.")
D.eOE=new B.y("Movement","The muscles at the back of your thigh that bend your knee when you run.")
D.f9C=new B.y("Movement","The calf muscle pushes you up on your toes when you walk, run and jump.")
D.faT=new B.y("Movement","These lift your foot up so your toes do not drag on the ground.")
D.f2X=new B.y("Nerves","Weighs about 1.4 kg and uses a fifth of your energy. It has around 86 billion nerve cells and runs everything you do.")
D.f9T=new B.y("Hormones","A butterfly-shaped gland in your neck. It makes hormones that control how fast your body uses energy.")
D.ePX=new B.y("Breathing","The trachea carries air down to your lungs. Rings of tough cartilage keep it open.")
D.fbF=new B.y("Digestion","The oesophagus squeezes food down to your stomach in waves, so you can swallow even upside down.")
D.eU8=new B.y("Breathing","You breathe about 20,000 times a day. Spread flat, your lungs would cover a tennis court.")
D.f8Z=new B.y("Blood","About the size of your fist. It beats around 100,000 times a day and pumps blood round a track 100,000 km long.")
D.eXF=new B.y("Breathing","A dome-shaped muscle under your lungs. It pulls down to suck air in. A hiccup is it twitching.")
D.f0x=new B.y("Digestion","Cleans your blood and stores energy. It is the only organ that can grow back after damage.")
D.f6c=new B.y("Digestion","A small green pouch that stores bile, a juice that helps you digest fatty food.")
D.fbQ=new B.y("Digestion","Acid in your stomach could dissolve metal, but a thick layer of mucus protects it.")
D.fbH=new B.y("Blood","Filters old blood cells and helps fight germs. You can live without it.")
D.fbL=new B.y("Digestion","Makes juices to digest food and insulin, a hormone that controls the sugar in your blood.")
D.f17=new B.y("Cleaning","Clean about 180 litres of blood every day and turn the waste into urine.")
D.f7a=new B.y("Digestion","About 6 metres long, folded up in your tummy. This is where most food is turned into energy for your blood.")
D.f8q=new B.y("Digestion","Takes the water from what is left and makes the rest into waste. It is about 1.5 metres long.")
D.fbm=new B.y("Cleaning","A stretchy bag that holds urine. It can hold about half a litre.")
D.f2W=new B.y("Nerves","A thick rope of nerves inside your backbone. It carries messages between your brain and the rest of your body.")
D.eZL=new B.y("Frame","Your skull is made of 22 bones that protect your brain. Only the jaw can move.")
D.eYt=new B.y("Frame","The only bone in your skull that moves. You use it to chew, talk and smile.")
D.f3o=new B.y("Frame","Seven small bones called cervical vertebrae. A giraffe has seven too, just much longer!")
D.f65=new B.y("Frame","Twelve vertebrae that each hold a pair of ribs.")
D.f_k=new B.y("Frame","Five big, strong vertebrae that carry most of your upper body's weight.")
D.f02=new B.y("Frame","The sacrum and coccyx. The tailbone is what is left of a tail from our far-off ancestors.")
D.eUx=new B.y("Frame","You have 12 pairs of ribs. They make a cage that protects your heart and lungs and moves when you breathe.")
D.faP=new B.y("Frame","The sternum is a flat bone in the middle of your chest that holds your ribs together at the front.")
D.eVo=new B.y("Frame","The most often broken bone, and the only long bone that lies sideways.")
D.eOB=new B.y("Frame","Two flat triangle bones on your back that let your arms swing in a big circle.")
D.eY_=new B.y("Frame",'The humerus. The bump at its end is the "funny bone": really a nerve that gets squashed.')
D.eOw=new B.y("Frame","Two bones, the radius and ulna, that twist round each other when you turn your hand over.")
D.eTb=new B.y("Frame","Eight small wrist bones plus the long bones of your palm and fingers: 27 in all.")
D.eY4=new B.y("Frame","The hip bones carry your body's weight and protect organs in your tummy.")
D.eVx=new B.y("Frame","The femur is the longest and strongest bone in your body, about a quarter of your height.")
D.f6t=new B.y("Frame","A small bone that shields your knee joint, like a built-in knee pad.")
D.eWT=new B.y("Frame","The tibia carries most of your weight below the knee. The thin fibula next to it helps hold the ankle steady.")
D.fdA=new B.y("Frame","Seven ankle bones and long toe bones. Your big toe is important for balance.")
D.eYD=new B.y("Blood","The biggest artery, about as wide as a garden hose. It carries fresh blood from the heart to the whole body.")
D.f0Z=new B.y("Blood","The biggest vein. It brings used blood from the body back to the heart.")
D.f3W=new B.y("Blood","The carotid arteries take blood to your brain. You can feel your pulse here.")
D.eVH=new B.y("Blood","These carry blood to the lungs to pick up oxygen, and back to the heart.")
D.eVq=new B.y("Blood","Blood vessels that feed your legs. If you laid all your blood vessels end to end they would go round the Earth twice.")
D.dMp=new B.bk(D.ewn,[D.fdQ,D.eSf,D.eS9,D.f4q,D.f5p,D.f4m,D.eQ9,D.f23,D.fdZ,D.f5M,D.eVP,D.ePO,D.eUO,D.eWQ,D.eSo,D.faX,D.fcj,D.f1O,D.fc1,D.f0f,D.f5U,D.ePV,D.eXd,D.f5y,D.f0D,D.fca,D.f3N,D.eQ7,D.f6x,D.fax,D.f8t,D.eO3,D.f3u,D.f3z,D.eY0,D.eSG,D.eWC,D.f2h,D.f9m,D.fdV,D.f5R,D.eNJ,D.f2u,D.eOE,D.f9C,D.faT,D.f2X,D.f9T,D.ePX,D.fbF,D.eU8,D.f8Z,D.eXF,D.f0x,D.f6c,D.fbQ,D.fbH,D.fbL,D.f17,D.f7a,D.f8q,D.fbm,D.f2W,D.eZL,D.eYt,D.f3o,D.f65,D.f_k,D.f02,D.eUx,D.faP,D.eVo,D.eOB,D.eY_,D.eOw,D.eTb,D.eY4,D.eVx,D.f6t,D.eWT,D.fdA,D.eYD,D.f0Z,D.f3W,D.eVH,D.eVq],B.as("bk<m,+(m,m)>"))
D.dVh=new C.VX(null)
D.dVu=new C.VY(null)
D.dXy=new C.W3(null)
D.e1v=new C.WE(null)
D.e1z=new C.WF(null)
D.e29=new C.WM(null)
D.e63=new C.Xm(null)
D.e70=new C.Xn(null)
D.eaS=new C.Xt(null)
D.eqL=new C.Xu(null)
D.eqO=new C.Xz(null)
D.esX=new C.XR(null)
D.esY=new C.a9W(null)
D.ev0=new C.Y_(null)
D.ez4=new B.k(0,118)
D.ez5=new B.k(0,13)
D.ez6=new B.k(0,17)
D.ez9=new B.k(0,330)
D.ezg=new B.k(0,-17)
D.ezh=new B.k(0,-18)
D.ezi=new B.k(0,-19)
D.ezk=new B.k(0,-28)
D.ezm=new B.k(0,-31)
D.ezn=new B.k(0,-32)
D.ezt=new B.k(-9.5,-11)
D.ezw=new B.k(10,20)
D.ezz=new B.k(10,-13)
D.ezB=new B.k(10,-22)
D.ezC=new B.k(10,-4)
D.ezG=new B.k(11,0)
D.a9z=new B.k(11,8)
D.ezM=new B.k(12,2)
D.ezN=new B.k(14,0)
D.ezO=new B.k(14,12)
D.aND=new B.k(14,8)
D.ezP=new B.k(14,-17)
D.aNF=new B.k(14,-3)
D.aNG=new B.k(14,-4)
D.ezS=new B.k(15,0)
D.ezT=new B.k(15,-12)
D.ezW=new B.k(16,-8)
D.ezX=new B.k(18,14)
D.aNM=new B.k(20,0)
D.eA4=new B.k(20,15)
D.eA5=new B.k(20,-3)
D.eA6=new B.k(21,8)
D.eA7=new B.k(21,-36)
D.eAb=new B.k(22,10)
D.aNO=new B.k(22,8)
D.eAc=new B.k(22,-25)
D.eAd=new B.k(24,0)
D.eAe=new B.k(24,2)
D.eAh=new B.k(24,-18)
D.eAi=new B.k(24,-22)
D.eAm=new B.k(25,8)
D.eAn=new B.k(26,0)
D.eAr=new B.k(28,-30)
D.eAy=new B.k(30,18)
D.eAz=new B.k(30,2)
D.eAC=new B.k(31,19)
D.eAE=new B.k(32,0)
D.aNS=new B.k(34,0)
D.aNT=new B.k(34,-32)
D.K8=new B.k(36,0)
D.eAR=new B.k(3,-1)
D.eAU=new B.k(40,3)
D.eB7=new B.k(4,11)
D.eB9=new B.k(4,-2)
D.eBd=new B.k(5,0)
D.eBe=new B.k(5,17)
D.eBf=new B.k(5,6)
D.eBk=new B.k(6,11)
D.eBm=new B.k(7,-19)
D.eBs=new B.k(8,7)
D.eBt=new B.k(8,-10)
D.eBu=new B.k(8,-14)
D.aNY=new B.k(9,0)
D.eBF=new B.k(-20.5,-17.6)
D.eBI=new B.k(-2.6,-1)
D.eBS=new B.k(2.6,1)
D.eC0=new B.k(-9,12.2)
D.eCE=new B.k(-10,12)
D.aO6=new B.k(-10,4)
D.eCI=new B.k(-11,0)
D.eCK=new B.k(-11,-34)
D.eCO=new B.k(-12,-5)
D.eCP=new B.k(-14,0)
D.eCQ=new B.k(-14,13)
D.eCR=new B.k(-14,-19)
D.eCT=new B.k(-14,-23)
D.eCU=new B.k(-15,6)
D.eCX=new B.k(-16,14)
D.eCZ=new B.k(-16,-8)
D.eD_=new B.k(-17,10)
D.eD0=new B.k(-17,-18)
D.eD1=new B.k(-17,-8)
D.eD3=new B.k(-18,20)
D.eD4=new B.k(-18,-9)
D.aO9=new B.k(-20,0)
D.eD6=new B.k(-20,16)
D.eD7=new B.k(-20,-9)
D.V_=new B.k(-22,8)
D.eD8=new B.k(-22,-10)
D.eD9=new B.k(-24,10)
D.eDa=new B.k(-24,11)
D.eDb=new B.k(-24,14)
D.eDc=new B.k(-24,-22)
D.eDe=new B.k(-25,-11)
D.eDf=new B.k(-26,0)
D.eDg=new B.k(-26,-18)
D.eDh=new B.k(-27,-24)
D.eDi=new B.k(-28,-36)
D.eDj=new B.k(-2,9)
D.eDk=new B.k(-2,-10)
D.eDl=new B.k(-2,-20)
D.eDo=new B.k(-2,-9)
D.eDq=new B.k(-32,0)
D.aOc=new B.k(-34,0)
D.eDv=new B.k(-40,3)
D.eDx=new B.k(-4,11)
D.eDy=new B.k(-4,-17)
D.eDz=new B.k(-4,-2)
D.eDD=new B.k(-5,0)
D.eDE=new B.k(-5,20)
D.eDF=new B.k(-5,6)
D.eDG=new B.k(-6,6)
D.eDH=new B.k(-6,-42)
D.aOe=new B.k(-7,-19)
D.eDJ=new B.k(-7,-24)
D.eDK=new B.k(-8,-1)
D.eDN=new B.k(-8,-9)
D.a9J=new B.k(-9,0)
D.eDO=new B.k(-9,1)
D.eDQ=new B.k(-9,-23)
D.fZA=new B.D("Thinking\u2026",null,P.hq,null,null,null,null,null,null,null,null,null)
D.eER=new B.C(A.jZ,D.fZA,null)
D.heQ=new B.D("Start from a ready-made board",null,A.h9,null,null,null,null,null,null,null,null,null)
D.eF5=new B.C(A.uM,D.heQ,null)
D.bJi=new B.R(4,0,4,14)
D.fUT=new B.I(!0,A.aF,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_w=new B.D("Games and little helpers for a spare minute.",null,D.fUT,null,null,null,null,null,null,null,null,null)
D.eFj=new B.C(D.bJi,D.h_w,null)
D.dta=w([A.j_,A.br],x.O)
D.eMx=new B.c_(A.A,0.5,A.x,null,0,D.dta,null,null)
D.eMy=new B.c_(A.A,0.5,A.x,null,0,D.aEQ,null,null)
D.diX=w([A.c,A.bQ],x.O)
D.eMz=new B.c_(A.A,0.5,A.x,null,0,D.diX,null,null)
D.dCJ=w([A.bO,A.cw],x.O)
D.aT8=new B.c_(A.A,0.5,A.x,null,0,D.dCJ,null,null)
D.cVC=w([A.c,A.bO],x.O)
D.eME=new B.c_(A.mC,0.5,A.x,null,0,D.cVC,null,null)
D.byG=new B.u(1,0.058823529411764705,0.043137254901960784,0.12156862745098039,A.q)
D.dAz=w([A.fK,D.byG],x.O)
D.eMI=new B.c_(A.mC,0.5,A.x,null,0,D.dAz,null,null)
D.cOz=w([A.cV,A.cq],x.O)
D.eMJ=new B.c_(A.A,0.5,A.x,null,0,D.cOz,null,null)
D.d2C=w([A.h0,A.aW,A.de],x.O)
D.eMM=new B.c_(A.mC,0.5,A.x,null,0,D.d2C,null,null)
D.dtV=w([A.cw,N.mT],x.O)
D.eMN=new B.c_(A.mC,0.5,A.x,null,0,D.dtV,null,null)
D.eMS=new B.c_(A.A,0.5,A.x,null,0,D.aB1,null,null)
D.dDJ=w([A.cw,A.i8],x.O)
D.eN_=new B.c_(A.A,0.5,A.x,null,0,D.dDJ,null,null)
D.dct=w([A.jS,A.br],x.O)
D.eN2=new B.c_(A.mC,0.5,A.x,null,0,D.dct,null,null)
D.aTd=new B.aL(9,9)
D.eN8=new B.aL(1.4,1.4)
D.eNa=new B.aL(2.5,2.5)
D.fp5=new B.a1(10,-8,18,-2)
D.fp6=new B.a1(14,-14,20,14)
D.fp8=new B.a1(20,-2,30,2)
D.fpd=new B.a1(4,-13,30,-3)
D.fpj=new B.a1(8,-7,12,7)
D.fpx=new B.a1(-12,12,12,19)
D.fpy=new B.a1(-12,14,12,22)
D.fpz=new B.a1(-12,-22,12,8)
D.fpA=new B.a1(-12,-25,12,19)
D.fpB=new B.a1(-12,-26,12,-6)
D.fpC=new B.a1(-12,-4,12,14)
D.fpE=new B.a1(-14,20,14,24)
D.fpF=new B.a1(-14,6,14,10)
D.fpG=new B.a1(-14,-17,14,15)
D.fpH=new B.a1(-14,-26,14,18)
D.fpI=new B.a1(-14,-26,14,-14)
D.fpJ=new B.a1(-14,-4,14,20)
D.fpL=new B.a1(-15,-29,15,25)
D.fpM=new B.a1(-16,-16,16,16)
D.fpP=new B.a1(-16,-22,-9,18)
D.fpQ=new B.a1(-16,-24,16,-10)
D.fpS=new B.a1(-16,-2,16,20)
D.fpT=new B.a1(-18,20,18,24)
D.fpU=new B.a1(-18,-18,18,20)
D.fpV=new B.a1(-20,12,20,22)
D.fpW=new B.a1(-20,-28,20,26)
D.fpX=new B.a1(-22,15,22,19)
D.aTX=new B.a1(-22,-26,22,24)
D.fpZ=new B.a1(-24,-12,10,22)
D.fq_=new B.a1(-24,-14,22,8)
D.fq0=new B.a1(-24,-6,24,20)
D.aTY=new B.a1(-24,-9,24,9)
D.fq1=new B.a1(-25,14,25,19)
D.fq2=new B.a1(-26,-14,14,8)
D.fq3=new B.a1(-26,-4,26,20)
D.fq4=new B.a1(-26,-6,4,6)
D.aTZ=new B.a1(-28,-13,28,13)
D.fq5=new B.a1(-28,-16,28,16)
D.fq6=new B.a1(-28,-16,28,8)
D.fq7=new B.a1(-28,-22,28,22)
D.fq8=new B.a1(-29,-11,29,11)
D.fq9=new B.a1(-30,-12,30,14)
D.fqa=new B.a1(-30,-14,0,14)
D.fqb=new B.a1(-30,-18,30,20)
D.fqc=new B.a1(-30,-28,30,14)
D.fqd=new B.a1(-30,-2,30,18)
D.fqe=new B.a1(-30,-4,30,18)
D.fqf=new B.a1(-32,-17,32,17)
D.fqg=new B.a1(-32,-28,32,18)
D.fqh=new B.a1(-33,-21,33,17)
D.fqi=new B.a1(-34,0,34,10)
D.fqj=new B.a1(-34,14,34,26)
D.aaC=new B.a1(-34,-18,34,18)
D.fqk=new B.a1(-36,-24,36,20)
D.fql=new B.a1(-38,-22,38,22)
D.fqn=new B.a1(-3,12,3,22)
D.fqo=new B.a1(-3,5,3,15)
D.fqr=new B.a1(-46,-34,46,28)
D.fqt=new B.a1(-48,-3,48,3)
D.fqw=new B.a1(-6,18,24,24)
D.fqx=new B.a1(-6,5,6,12)
D.fqy=new B.a1(-6,-22,6,-15)
D.fqC=new B.a1(-9,-16,9,22)
D.fqD=new B.a1(-4.5,-24,4.5,-21.2)
D.fqF=new B.a1(14,-9,17.5,9)
D.eyb={bulb:0,led:1,motor:2,buzzer:3,heater:4}
D.aV5=new B.dg(D.eyb,5,x.Q)
D.exE={fan:0,toycar:1,blender:2,drone:3,drill:4,washer:5,discoball:6,lighthouse:7,pump:8,hairdryer:9}
D.fue=new B.dg(D.exE,10,x.Q)
D.fwA=new B.au(24,44)
D.fwX=new B.au(54,38)
D.fx2=new B.au(66,38)
D.bgE=new B.fm(2,null,null,null,null,A.bj,null,null,null,null)
D.fy5=new B.a6(16,16,D.bgE,null)
D.aWa=new B.iq(3,12,12,0.82,null)
D.fKH=new B.I(!0,A.wl,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFh=new B.f_("\u26a1 SHORT CIRCUIT! Too much current. Add a load or a fuse.",null,null,A.d5,null,null,null,null,null,null,D.fKH)
D.fPL=new B.I(!0,A.kI,null,null,null,null,9.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFm=new B.f_("AI",null,null,A.d5,null,null,null,null,null,null,D.fPL)
D.fFC=new B.I(!0,A.c,null,null,null,null,110,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fG7=new B.I(!0,A.bq,null,null,null,null,15,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fGv=new B.I(!0,A.cv,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHi=new B.I(!0,A.c,null,null,null,null,13.5,A.F,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHO=new B.I(!0,A.aR,null,null,null,null,12,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fv_=new B.d_(A.hL,A.dU,6)
D.dmi=w([D.fv_],B.as("N<d_>"))
D.fIO=new B.I(!0,A.c,null,null,null,null,19,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.dmi,null,null,null)
D.fIS=new B.I(!0,A.em,null,null,null,null,12.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIW=new B.I(!0,A.bW,null,null,null,null,10.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJy=new B.I(!0,A.bW,null,null,null,null,9.5,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJG=new B.I(!0,A.aF,null,null,null,null,null,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKD=new B.I(!0,A.bW,null,null,null,null,9.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKM=new B.I(!0,A.c,null,null,null,null,60,A.u,null,-1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLe=new B.I(!0,A.aF,null,null,null,null,10.5,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLK=new B.I(!0,A.aW,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLM=new B.I(!0,A.c,null,null,null,null,10.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.aFc,null,null,null)
D.fLT=new B.I(!0,A.c,null,null,null,null,12.5,A.a6,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMB=new B.I(!0,A.by,null,null,null,null,10.5,A.u,null,0.5,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNI=new B.I(!0,A.uw,null,null,null,null,12.5,A.P,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOk=new B.I(!0,A.bN,null,null,null,null,11.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOt=new B.I(!0,A.aF,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPh=new B.I(!0,A.m6,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPs=new B.I(!0,A.cw,null,null,null,null,9.5,null,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYk=new B.I(!0,A.c,null,null,null,null,9.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQx=new B.I(!0,A.jp,null,null,null,null,30,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQP=new B.I(!0,A.bW,null,null,null,null,10.5,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRk=new B.I(!0,A.be,null,null,null,null,30,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSO=new B.I(!0,A.w,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTk=new B.I(!0,A.c,null,null,null,null,17,A.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTB=new B.I(!0,A.aW,null,null,null,null,26,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTY=new B.I(!0,A.c,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fU_=new B.I(!0,A.aW,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fV7=new B.I(!0,A.uw,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVr=new B.I(!0,A.be,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIY=new B.I(!0,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVO=new B.D("\u26a0\ufe0f ",null,D.fIY,null,null,null,null,null,null,null,null,null)
D.fW0=new B.D("Drag to turn \xb7 pinch to zoom \xb7 tap a part to learn about it",null,X.xQ,null,null,null,null,null,null,null,null,null)
D.fXB=new B.D("Pick one, then change it and see what happens.",null,X.xQ,null,null,null,null,null,null,null,null,null)
D.fKa=new B.I(!0,A.af,null,null,null,null,null,A.P,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYz=new B.D("What do you want to invent? Type it below, or tap an idea.",null,D.fKa,null,null,null,null,null,null,null,null,null)
D.fOf=new B.I(!0,A.c7,null,null,null,null,12.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZ5=new B.D("Burnt out! Press Repair.",null,D.fOf,null,null,null,null,null,null,null,null,null)
D.h_8=new B.D("Back to building",null,null,null,null,null,null,null,null,null,null,null)
D.h_L=new B.D("\ud83c\udfc6 All challenges done! Keep inventing.",null,A.h8,null,null,null,null,null,null,null,null,null)
D.h0o=new B.D("Make it yours",null,A.jJ,null,null,null,null,null,null,null,null,null)
D.h3A=new B.D("5G",null,A2.aXF,null,null,null,null,null,null,null,null,null)
D.h4x=new B.D("Pick how big the screen is on the board",null,P.hq,null,null,null,null,null,null,null,null,null)
D.fR5=new B.I(!0,A.bW,null,null,null,null,9,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h4I=new B.D("WHAT HAPPENS",null,D.fR5,null,null,null,null,null,null,null,null,null)
D.h6l=new B.D("Check",null,null,null,null,null,null,null,null,null,null,null)
D.h6Z=new B.D("Change the words and pictures on the three slabs.",null,X.xQ,null,null,null,null,null,null,null,null,null)
D.h79=new B.D("All the parts and wires will be removed.",null,A.hV,null,null,null,null,null,null,null,null,null)
D.h7s=new B.D("Let's go",null,null,null,null,null,null,null,null,null,null,null)
D.h80=new B.D("Tap the crank on the board again and again to spin it faster.",null,P.hq,null,null,null,null,null,null,null,null,null)
D.h99=new B.D("\ud83c\udfaf Challenges",null,A.dl,null,null,null,null,null,null,null,null,null)
D.h9F=new B.D("Remove this part",null,A1.aXh,null,null,null,null,null,null,null,null,null)
D.h9Z=new B.D("Clear the board?",null,A.dp,null,null,null,null,null,null,null,null,null)
D.fQy=new B.I(!0,A.bu,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hag=new B.D("How the Lab works",null,D.fQy,null,null,null,null,null,null,null,null,null)
D.fHu=new B.I(!0,A.c,null,null,null,null,16,A.u,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.haA=new B.D("Electronics Lab",null,D.fHu,null,null,null,null,A.a2,null,1,null,null)
D.haE=new B.D("?",null,O.aYQ,null,null,null,null,null,null,null,null,null)
D.hbX=new B.D("Ready-made circuits",null,A.dl,null,null,null,null,null,null,null,null,null)
D.hcx=new B.D("Always 5 V out. The extra volts turn into heat, so a hungry gadget will make it too hot.",null,P.hq,null,null,null,null,null,null,null,null,null)
D.fTG=new B.I(!0,A.aW,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hfU=new B.D("\u26a0 There is no air here, so a parachute will not work.",null,D.fTG,null,null,null,null,null,null,null,null,null)
D.hh_=new B.D("Download the scene (GIF)",null,A.d2,null,null,null,null,null,null,null,null,null)
D.hh2=new B.D("The WHAT HAPPENS box at the top reads your machine back to you. Press the sparkle button for ready-made machines to learn from.",null,A1.aXd,null,null,null,null,null,null,null,null,null)
D.hhx=new B.D("NGMY",null,A.vV,null,null,null,null,null,null,null,null,null)
D.hhL=new B.D("You build a machine. A little light runs along the wires, and every part it touches does something.",null,Af.Ls,null,null,null,null,null,null,null,null,null)
D.hi8=new B.D("Tap it to change its setting. Drag from the right dot to connect.",null,A.n9,null,null,null,null,null,null,null,null,null)
D.hjc=new B.D("TOOLBOX",null,M.ac0,null,null,null,null,null,null,null,null,null)
D.hHJ=new B.b9("electronics-part-card",x.W)
D.hHL=new B.b9("device-learn-more",x.W)
D.hHR=new B.b9("device-remote",x.W)
D.hHW=new B.b9("device-picture",x.W)
D.hIJ=new B.b9("electronics-part-about",x.W)
D.hIP=new B.b9("body-loading",x.W)
D.hIV=new B.b9("device-fullscreen",x.W)
D.hJe=new B.b9("core-protocol-back",x.W)
D.hJj=new B.b9("core-protocol-title-frame",x.W)})();(function staticFields(){$.hwV=null
$.hwR=null
$.hwS=null
$.hE5=0
$.i6h=B.S(x.N,B.as("j_"))
$.i6Q=B.S(x.N,B.as("j_"))
$.aPT=B.S(x.N,B.as("j_"))
$.hzJ=A.aw})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"iFk","bHv",()=>{var u="led"
return B.a([C.aAx("Both together","Make the light glow only when BOTH switches are ON.",2,new C.fsO(),u),C.aAx("Either one","Make the light glow when AT LEAST ONE switch is ON.",2,new C.fsP(),u),C.aAx("Opposites","Make the light glow when the two switches are DIFFERENT (one ON, one OFF).",2,new C.fsQ(),u),C.aAx("Flip it","One switch only: make the light glow when the switch is OFF.",1,new C.fsX(),u),C.aAx("Not both","Make the light go OFF only when both switches are ON.",2,new C.fsY(),u),C.aAx("Safe lock","The buzzer must sound only when A is ON, B is ON and C is OFF.",3,new C.fsZ(),"buzzer")],B.as("N<bdF>"))})
w($,"iFM","bHw",()=>B.a([C.Rx("UNIVERSE","Earth, space and gravity",A.QK,A.aI,new C.fte()),C.Rx("ELECTRONICS LAB","Batteries, wires, real circuits",Am.uY,A.aI,new C.ftf()),C.Rx("DISCOVERY LAB","Body Explorer: a real 3D human",D.bSB,A.be,new C.ftg()),C.Rx("TOOLBOX","Converter, clock, games",H.ar4,A.cR,new C.fth()),C.Rx("REACTION LAB","Wire parts together",A.Dv,A.bu,new C.fti()),C.Rx("SPARK PAINTER","Paint with light",A.HO,A.ca,new C.ftj()),C.Rx("ROCKET LANDER","Land softly on the pad",A.pQ,A.aI,new C.ftk()),C.Rx("TITLE ANIMATOR","Make a moving title",A.xa,A.bv,new C.ftl()),C.Rx("CIRCUIT LAB","Connect logic, learn it",A.a3X,A.cv,new C.ftm())],B.as("N<bvT>")))
w($,"iHA","qS",()=>{var u,t,s=B.S(x.N,x.C)
for(u=0;u<76;++u){t=D.Tv[u]
s.n(0,t.a,t)}return s})
v($,"iaT","hMM",()=>B.apr(0))
w($,"iF3","hMN",()=>{var u=B.hur()
u.seD(0,A.c.j(0.06))
u.c=2.2
u.d=A.bF
return u})
w($,"iFl","ajC",()=>B.a([C.GD("Light the bulb","You need a battery and a bulb joined in a loop. Wire the + of the battery to the bulb, and the bulb back to the battery.",new C.ft_()),C.GD("Make a flashlight","Add a switch into the loop, so you can turn the bulb on and off.",new C.ft0()),C.GD("Spin the motor","A battery and a motor in a loop will make it spin.",new C.ft1()),C.GD("Light an LED safely","An LED burns out on its own. Put a resistor in the loop with it. Mind the + side of the LED!",new C.ft2()),C.GD("Light a bulb with no battery","Use a solar panel, a hand crank or a wind turbine instead of a battery.",new C.ft3()),C.GD("Play the radio","A radio needs about 3 volts or more. Try a 9 volt battery.",new C.fsR()),C.GD("Watch TV","A TV needs 6 volts or more. Set a battery to 12 volts, and wire the TV's + (left) dot towards the battery +.",new C.fsS()),C.GD("Charge a battery","A 1.5 V battery starts flat. Join it to a solar panel (+ to +, \u2212 to \u2212) until its charge bar is full.",new C.fsT()),C.GD("One battery, two gadgets","A TV needs 9 volts but a phone burns out. Use a step-down converter to give the phone 5 V from the same battery.",new C.fsU()),C.GD("Protect a radio","Put a diode in the loop with a radio. It only lets electricity go one way.",new C.fsV()),C.GD("Make toast","A heater turns electricity into heat. Make it glow bright orange.",new C.fsW())],B.as("N<bdG>")))
w($,"iFO","hNf",()=>B.a([C.a2B("Spin the Wheel","Let luck decide","\ud83c\udfa1",A.aW,A.ch,new C.ftu()),C.a2B("Focus Timer","Work, then rest","\u23f1\ufe0f",A.c7,A.bB,new C.ftv()),C.a2B("Breathe","Calm down in a minute","\ud83e\udee7",A.fz,A.cD,new C.ftw()),C.a2B("Draw Pad","Sketch and share","\ud83c\udfa8",A.bG,A.b2,new C.ftx()),C.a2B("Memory Match","Find the pairs","\ud83c\udccf",A.aI,A.ck,new C.fty()),C.a2B("Simon Sounds","Copy the tune","\ud83c\udfb5",A.bv,A.bn,new C.ftz()),C.a2B("Tip & Split","Share the bill","\ud83e\uddfe",A.be,A.b5,new C.ftA()),C.a2B("Lucky Pocket","Dice, coin, number","\ud83c\udfb2",A.bj,A.ax,new C.ftB())],B.as("N<bxc>")))})()};
(a=>{a["wOsyRdzK19Zmh8aPtCtVwk7xcqk="]=a.current})($__dart_deferred_initializers__);