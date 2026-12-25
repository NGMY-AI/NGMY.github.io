((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,V,A7,A3,P,A8,A9,T,A4,Aa,A5,U,R,W,Ab,Ac,M,Ad,Ae,Af,X,Ag,Ah,Ai,Aj,Y,S,Z,Ak,Al,Am,A_,A0,A1,An,E,I,G,L,Ao,Ap,Aq,A6,O,Q,Ar,As,K,F,N,C={
bCF(d){return C.iaZ(d)},
iaZ(d){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o
var $async$bCF=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.qR(B.ne(""),d,A.hR,null,null).d5(0,At.a0Z),$async$bCF)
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
return B.i($async$bCF,v)},
inm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=d.toLowerCase()
for(w=null,v=0,u=0;u<19;++u){t=D.T7[u]
for(s=t.e,r=s.length,q=0,p=0;p<r;++p){o=s[p]
if(B.dt(j,o,0))q+=o.length}if(q>v){v=q
w=t}}s=B.ah(y.f,!0,!1,!1,!1)
n=s.b.test(j)
if(n)w=A.d.f9(D.T7,new C.fM5())
if(w==null)w=A.d.gH(D.T7)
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
return new C.alQ(w.a,w.b,m,w,s,!1)},
igV(d){return'You are an electronics teacher for children and grown-ups, inside a circuit simulator. Design a circuit for this wish: "'+d+'".\n\nYou may ONLY use these part kinds (each has exactly 2 terminals, number 0 and 1; for battery, solar, crank and turbine terminal 0 is plus and 1 is minus; for led terminal 0 is the anode):\n'+new B.O(D.Tw,new C.fA0(),x.bd).aK(0,"\n")+'\n\nRules for a circuit that really works in the simulator:\n- Current needs a complete loop: from the plus of a power source, through the parts, and back to its minus.\n- A bulb works at about 3 volts and burns out above about 5 volts. A LED needs a resistor of at least 100 ohms or it burns out. A radio needs 3 volts or more. A TV needs 6 volts or more. Battery volts can be 1.5, 3, 4.5, 9 or 12. Solar, crank and wind give up to 5 volts (settings are 0 to 1).\n- Be truthful about physics. Energy cannot be made from nothing, so never promise a perpetual motion or free energy machine. If asked for one, say so kindly in "honest" and design the closest real thing that harvests energy from sunlight, wind, water or muscles (solar, crank, turbine) and optionally stores it in a capacitor.\n- Use at most 7 parts. Place them on a board with x and y from 0.15 to 0.85, in a neat row or two, spread out.\n\nReply with ONLY a JSON object, no markdown, in exactly this form:\n{"title":"short name","explain":"two or three simple sentences on how it works","honest":"" ,"steps":["short build step 1","step 2","..."],\n"parts":[{"id":"a","kind":"battery","x":0.2,"y":0.3,"volts":9},{"id":"b","kind":"switch","x":0.5,"y":0.3,"on":1}],\n"wires":[["a",0,"b",0],["b",1,"c",0]]}\nOptional part settings: volts, level (0 to 1), ohms, on (1 or 0). Make sure every wire is [partId, terminal, partId, terminal] and that the wires make complete loops.\n'},
iw1(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
if(b2==null)return b1
w=A.a.cd(b2,"{")
v=A.a.ov(b2,"}")
if(w<0||v<=w)return b1
try{u=x.f.a(A.S.aN(0,A.a.aw(b2,w,v+1),b1))
t=B.a([],x.d)
a5=x.N
s=B.aS(a5)
r=0
for(a6=x.j,a7=J.aJ(a6.a(J.t(u,"parts"))),a8=x.i;a7.A();){q=a7.gN(a7)
p=B.v(J.t(q,"kind"))
o=B.v(J.t(q,"id"))
if(!$.qS().am(0,p)||J.er(s,o)||J.aa(t)>=8)continue
J.bR(s,o)
n=B.S(a5,a8)
for(a9=0;a9<4;++a9){m=D.dEF[a9]
l=J.t(q,m)
if(typeof l=="number")J.aN(n,m,l)}k=A.h.D(typeof J.t(q,"x")=="number"?B.d2(J.t(q,"x")):0.2+A.h.F(r,3)*0.3,0.16,0.84)
j=A.h.D(typeof J.t(q,"y")=="number"?B.d2(J.t(q,"y")):0.25+A.h.aq(r,3)*0.3,0.1,0.9)
J.bR(t,new B.dX([o,p,k,j,n]));++r}if(J.aa(t)<2)return b1
i=B.a([],x.o)
for(a5=J.aJ(a6.a(J.t(u,"wires")));a5.A();){h=a5.gN(a5)
g=a6.a(h)
if(J.aa(g)<4)continue
f=B.v(J.t(g,0))
e=B.v(J.t(g,2))
d=A.n.D(A.h.M(B.d2(J.t(g,1))),0,1)
a0=A.n.D(A.h.M(B.d2(J.t(g,3))),0,1)
if(J.er(s,f)&&J.er(s,e)&&!J.z(f,e))J.bR(i,new B.aX([f,d,e,a0]))}if(J.aa(i)<2)return b1
d=x.s
a1=B.a([],d)
a0=x.R.a(J.t(u,"steps"))
a0=J.aJ(a0==null?A.bK:a0)
while(a0.A()){a2=a0.gN(a0)
J.bR(a1,B.v(a2))}a3=a1
a0=J.t(u,"title")
a0=B.v(a0==null?"My invention":a0)
a1=J.t(u,"explain")
a4=new C.nc(a0,B.v(a1==null?"":a1),t,i,A.M)
a0=a4.a
a1=a4.b
d=J.aa(a3)===0?B.a(["Add the parts.","Wire them into a loop.","Switch on!"],d):a3
a5=J.t(u,"honest")
a5=B.v(a5==null?"":a5)
return new C.alQ(a0,a1,d,a4,a5,!0)}catch(b0){return b1}},
ilS(d){var w,v,u=C.hom()
d.C(u)
for(w=0;w<60;++w)u.wc(0,0.03333333333333333)
v=u.a
return A.d.aS(v,new C.fI4(u))&&!A.d.cD(v,new C.fI5())},
ilR(d){var w,v,u,t,s,r,q,p,o,n,m,l=x.N,k=B.S(l,l)
for(l=d.a,w=l.length,v=0,u=0;u<l.length;l.length===w||(0,B.H)(l),++u){t=l[u];++v
k.n(0,t.a,$.qS().h(0,t.b).b+" #"+v)}w=x.s
s=B.a([],w)
for(r=l.length,u=0;u<l.length;l.length===r||(0,B.H)(l),++u){t=l[u]
q=B.a([],w)
p=t.b
if(p==="battery")q.push(B.v(t.e)+" V")
if(p==="resistor")q.push(""+A.h.R(t.r)+" ohms")
if(A.d.q(D.dCB,p))q.push("level "+A.h.R(t.f*100)+"%")
if(p==="switch")q.push(t.w?"closed":"open")
if(t.x)o="BURNT OUT"
else{p=t.fx
o=p>0.05?"working (glow "+A.h.R(p*100)+"%)":"not working"}p=k.h(0,t.a)
n=q.length===0?"":" ("+A.d.aK(q,", ")+")"
s.push(B.v(p)+n+": "+o+", current "+A.h.a7(Math.abs(t.fr)*1000,0)+" mA")}l=B.a([],w)
for(w=d.b,r=w.length,u=0;u<w.length;w.length===r||(0,B.H)(w),++u){m=w[u]
l.push(B.v(k.h(0,m.a.a))+" terminal "+m.b+" to "+B.v(k.h(0,m.c.a))+" terminal "+m.d)}return"Parts:\n"+A.d.aK(s,"\n")+"\nWires: "+A.d.aK(l,"; ")},
i9q(d,e,f,g){var w,v,u,t,s
if(g.length===0)w=""
else{v=B.a([],x.s)
for(u=g.length,t=0;t<g.length;g.length===u||(0,B.H)(g),++t){s=g[t]
v.push("Q: "+s.a+"\nA: "+s.b)}w="Earlier questions:\n"+A.d.aK(v,"\n")+"\n\n"}v=A.d.aK(d.c," | ")
u=d.e
u=u.length===0?"":"Honesty note already given: "+u+"\n"
return'You are a friendly electronics teacher. A person just had you build "'+d.a+'" in a circuit simulator. How it works: '+d.b+"\nBuild steps: "+v+"\n"+u+"\nThis is exactly what is on the board right now:\n"+e+"\n\n"+w+'Answer their question about THIS invention in 2 to 5 short, simple sentences. Use the real parts and numbers above. Be truthful about physics (no free energy). If something is burnt out or not working, explain why and how to fix it. Do not reply with JSON.\nQuestion: "'+f+'"\n'},
inl(d,e,f){var w,v,u,t,s,r=f.toLowerCase()
for(w=e.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.x)return"The "+$.qS().h(0,t.b).b.toLowerCase()+" burnt out: too much current or too many volts went through it. Lower the battery volts, or add a resistor in the loop, then rebuild it."}for(u=0;u<76;++u){s=D.Tw[u]
if(A.d.aS(w,new C.fM2(s)))if(!B.dt(r,s.b.toLowerCase(),0))v=B.dt(r,s.a,0)
else v=!0
else v=!1
if(v)return s.e+" "+s.f}v=B.ah("why|not (work|light|turn|run|on)|dark|nothing",!0,!1,!1,!1)
if(v.b.test(r)){if(new B.X(w,new C.fM3(e),B.U(w).k("X<1>")).gar(0))return"Nothing is flowing. Electricity needs a complete loop from the plus of the power source, through every part, and back to its minus. Check that every wire is joined and that any switch is closed."
return"It is working: current is flowing round the loop. If it looks dim, the power source may be weak. Try more volts, more light, or turn the crank faster."}v=B.ah("volt|amp|current|power|watt",!0,!1,!1,!1)
if(v.b.test(r))return"Voltage is the push, current is how much charge flows each second. Right now the biggest current is about "+A.h.a7(A.d.cL(w,0,new C.fM4())*1000,0)+" milliamps. Tap a power part to change its volts and watch the current change."
v=B.ah("free|forever|perpetual|infinite",!0,!1,!1,!1)
if(v.b.test(r))return"No machine can make energy from nothing. This design only turns energy that is already around (sunlight, wind or your muscles) into electricity."
if(w.length===0)w="battery"
else{w=A.d.gH(w)
w=$.qS().h(0,w.b).b.toLowerCase()}return d.b+' Ask me about a part, like "what does the '+w+' do?", or "why is it not working?".'},
alQ:function alQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fM5:function fM5(){},
fA0:function fA0(){},
fI4:function fI4(d){this.a=d},
fI5:function fI5(){},
fM2:function fM2(d){this.a=d},
fM3:function fM3(d){this.a=d},
fM4:function fM4(){},
Xa:function Xa(d,e){this.c=d
this.a=e},
bn2:function bn2(d,e,f,g,h){var _=this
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
eja:function eja(d){this.a=d},
ejb:function ejb(d,e,f){this.a=d
this.b=e
this.c=f},
ejc:function ejc(d){this.a=d},
ejn:function ejn(d){this.a=d},
ejo:function ejo(d,e){this.a=d
this.b=e},
ejj:function ejj(d){this.a=d},
ejh:function ejh(d,e){this.a=d
this.b=e},
eji:function eji(d,e,f){this.a=d
this.b=e
this.c=f},
ejk:function ejk(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ejf:function ejf(d){this.a=d},
ejg:function ejg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ejl:function ejl(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
eje:function eje(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ejm:function ejm(d,e){this.a=d
this.b=e},
ejd:function ejd(d,e){this.a=d
this.b=e},
ejr:function ejr(d){this.a=d},
ejq:function ejq(d){this.a=d},
ejs:function ejs(d){this.a=d},
ejp:function ejp(d){this.a=d},
ejt:function ejt(d,e){this.a=d
this.b=e},
eju:function eju(d,e){this.a=d
this.b=e},
ejv:function ejv(d,e){this.a=d
this.b=e},
ejw:function ejw(d,e){this.a=d
this.b=e},
bD2(d,e,f){var w=null
return B.x(B.a([B.c(d,w,w,w,w,w,w,D.fJL,w,w,w),B.c(e,w,w,w,w,w,w,B.n(w,w,f,w,w,w,w,w,w,w,w,18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p)},
hCP(d,e,f,g){var w=null,v=B.p(24),u=B.M(f.j(0.6),A.r,1)
return B.at(B.r(w,B.x(B.a([B.c(d,w,w,w,w,w,w,B.n(w,w,f,w,w,w,w,w,w,w,w,22,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),A.K,w,w),A.ak,B.c(e,w,w,w,w,w,w,A.B9,A.K,w,w),A.ay,B.bY(A.hb,g,A.bp,w,0,8)],x.p),A.m,w,A.e,A.O,0,A.p),A.f,w,w,new B.q(D.bjQ,w,u,v,w,w,A.o),w,w,w,w,A.ag,w,w,w),w,w,w)},
H6:function H6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vz:function vz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Xv:function Xv(d){this.a=d},
aGB:function aGB(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.ml$=i
_.fo$=j
_.hk$=k
_.bv$=l
_.ab$=m
_.c=_.a=null},
evA:function evA(){},
evU:function evU(d){this.a=d},
evT:function evT(d,e){this.a=d
this.b=e},
evV:function evV(){},
evW:function evW(){},
evC:function evC(d,e,f){this.a=d
this.b=e
this.c=f},
evB:function evB(d,e){this.a=d
this.b=e},
evr:function evr(d){this.a=d},
evs:function evs(d){this.a=d},
evt:function evt(d){this.a=d},
evu:function evu(d){this.a=d},
evv:function evv(d){this.a=d},
evw:function evw(d){this.a=d},
evx:function evx(d){this.a=d},
evy:function evy(d){this.a=d},
evz:function evz(d){this.a=d},
evp:function evp(d){this.a=d},
evq:function evq(d){this.a=d},
evo:function evo(d){this.a=d},
evN:function evN(d,e){this.a=d
this.b=e},
evI:function evI(d){this.a=d},
evJ:function evJ(d){this.a=d},
evF:function evF(d){this.a=d},
evK:function evK(d){this.a=d},
evE:function evE(d){this.a=d},
evL:function evL(d){this.a=d},
evM:function evM(d){this.a=d},
evD:function evD(d){this.a=d},
evO:function evO(d,e){this.a=d
this.b=e},
evH:function evH(d,e){this.a=d
this.b=e},
evP:function evP(d){this.a=d},
evQ:function evQ(d){this.a=d},
evR:function evR(d){this.a=d},
evS:function evS(d){this.a=d},
evG:function evG(d){this.a=d},
bk_:function bk_(d,e){this.b=d
this.a=e},
aOy:function aOy(){},
bAD:function bAD(){},
hxl(){var w=$.hxj
return w==null?$.hxj=$.o9().cWB("assets/data/three.min.js"):w},
hxk(){var w=$.hxi
return w==null?$.hxi=C.cQ8():w},
cQ8(){var w=0,v=B.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$cQ8=B.e(function(a0,a1){if(a0===1)return B.f(a1,v)
for(;;)switch(w){case 0:w=3
return B.b($.o9().im(0,"assets/data/body3d.bin"),$async$cQ8)
case 3:d=a1
$.hxm=J.eA(A.dH.gaT(d),d.byteOffset,d.byteLength)
t=B.I8(d)
s=t.getUint32(4,!0)
r=B.a([],x.h)
for(q=x.t,p=8,o=0;o<s;++o){n=p+1
m=t.getUint8(p)
l=B.a([],q)
for(k=0;k<m;++k)l.push(t.getUint8(n+k))
j=B.jT(l,0,null)
p=n+m
n=p+1
i=t.getUint8(p)
l=t.getUint8(n)
h=t.getUint8(n+1)
g=t.getUint8(n+2)
p=n+3
f=t.getUint8(p)
p=p+1+8
e=D.dpv[i]
g=B.b1((l<<16|h<<8|g|4278190080)>>>0)
r.push(new C.a55(j,e,g,f,j==="Hair"||j==="Lips"||j==="Eyes",D.b76))}q=new Float32Array(0)
l=new Float32Array(0)
h=new Int32Array(0)
u=new C.bcX(q,l,h,new Int32Array(0),r)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$cQ8,v)},
c7S(){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$c7S=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.ha(B.a([C.hxk(),C.hxl()],x.D),x.K),$async$c7S)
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
return B.i($async$c7S,v)},
aUP:function aUP(d,e,f){this.a=d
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
bcX:function bcX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
VX:function VX(d){this.a=d},
aF9:function aF9(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.ml$=t
_.fo$=u
_.hk$=v
_.bv$=w
_.ab$=a0
_.c=_.a=null},
dOJ:function dOJ(d){this.a=d},
dOI:function dOI(d,e){this.a=d
this.b=e},
dOj:function dOj(d){this.a=d},
dOk:function dOk(d,e){this.a=d
this.b=e},
dOl:function dOl(d){this.a=d},
dOm:function dOm(){},
dOK:function dOK(){},
dOn:function dOn(d,e){this.a=d
this.b=e},
dOo:function dOo(d){this.a=d},
dOp:function dOp(){},
dOq:function dOq(d){this.a=d},
dOs:function dOs(d,e){this.a=d
this.b=e},
dOr:function dOr(d){this.a=d},
dOg:function dOg(d,e,f){this.a=d
this.b=e
this.c=f},
dOh:function dOh(d){this.a=d},
dOi:function dOi(d){this.a=d},
dOz:function dOz(d){this.a=d},
dOA:function dOA(d,e){this.a=d
this.b=e},
dOB:function dOB(d,e){this.a=d
this.b=e},
dOC:function dOC(d){this.a=d},
dOy:function dOy(d,e){this.a=d
this.b=e},
dOD:function dOD(d,e){this.a=d
this.b=e},
dOx:function dOx(d,e){this.a=d
this.b=e},
dOE:function dOE(d){this.a=d},
dOw:function dOw(d){this.a=d},
dOF:function dOF(d){this.a=d},
dOv:function dOv(d){this.a=d},
dOG:function dOG(d){this.a=d},
dOu:function dOu(d){this.a=d},
dOH:function dOH(d){this.a=d},
dOt:function dOt(d){this.a=d},
aNG:function aNG(){},
aNH:function aNH(){},
c7T:function c7T(d){var _=this
_.a=d
_.d=_.c=_.b=null},
c7U:function c7U(d,e){this.a=d
this.b=e},
c7V:function c7V(d){this.a=d},
aAy(d,e,f,g,h){return new C.bdI(d,e,f,g,h)},
hee(d,e,f,g,h,i){return $.i6K.bX(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.cXj(d,e,f,i,g,h))},
yL:function yL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Dk:function Dk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
o_:function o_(d,e,f){this.a=d
this.b=e
this.c=f},
bdI:function bdI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ft9:function ft9(){},
fta:function fta(){},
ftb:function ftb(){},
fti:function fti(){},
ftj:function ftj(){},
ftk:function ftk(){},
W3:function W3(d){this.a=d},
aFb:function aFb(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
_.ml$=n
_.fo$=o
_.hk$=p
_.bv$=q
_.ab$=r
_.c=_.a=null},
dQp:function dQp(d){this.a=d},
dQ3:function dQ3(d,e){this.a=d
this.b=e},
dQ6:function dQ6(){},
dQq:function dQq(){},
dQ1:function dQ1(d,e){this.a=d
this.b=e},
dQ2:function dQ2(d,e){this.a=d
this.b=e},
dQ7:function dQ7(d,e,f){this.a=d
this.b=e
this.c=f},
dPX:function dPX(){},
dPY:function dPY(){},
dPZ:function dPZ(d){this.a=d},
dQ_:function dQ_(d,e){this.a=d
this.b=e},
dQ0:function dQ0(d,e,f){this.a=d
this.b=e
this.c=f},
dQ8:function dQ8(){},
dQ9:function dQ9(d,e){this.a=d
this.b=e},
dQa:function dQa(d){this.a=d},
dQ5:function dQ5(d,e){this.a=d
this.b=e},
dQ4:function dQ4(d){this.a=d},
dPW:function dPW(d,e,f){this.a=d
this.b=e
this.c=f},
dQj:function dQj(d){this.a=d},
dQi:function dQi(d){this.a=d},
dQk:function dQk(d){this.a=d},
dQh:function dQh(d){this.a=d},
dQf:function dQf(d){this.a=d},
dQg:function dQg(d){this.a=d},
dQe:function dQe(d){this.a=d},
dQb:function dQb(d){this.a=d},
dQd:function dQd(d){this.a=d},
dQl:function dQl(d,e){this.a=d
this.b=e},
dQm:function dQm(d,e){this.a=d
this.b=e},
dQn:function dQn(d){this.a=d},
dQc:function dQc(d){this.a=d},
dQo:function dQo(d,e){this.a=d
this.b=e},
be_:function be_(d,e){this.b=d
this.a=e},
cXj:function cXj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aNL:function aNL(){},
bAo:function bAo(){},
hYF(){return new C.OB(null)},
Ry(d,e,f,g,h){return new C.bvW(d,e,f,g,h)},
bui(d,e,f){return A.h.D((d-e)/(f-e),0,1)},
heL(d,e){var w=d*0.23
return(d-(3*w+2*d*0.1+w*0.3))/2+e*(w+d*0.1)},
OB:function OB(d){this.a=d},
Lo:function Lo(d,e){this.a=d
this.b=e},
Be:function Be(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aFr:function aFr(d){var _=this
_.d=null
_.e=d
_.f=0
_.c=_.a=null},
dWo:function dWo(d,e){this.a=d
this.b=e},
dWn:function dWn(d){this.a=d},
dWq:function dWq(d,e){this.a=d
this.b=e},
dWp:function dWp(d){this.a=d},
bvW:function bvW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ftA:function ftA(){},
ftB:function ftB(){},
ftC:function ftC(){},
ftD:function ftD(){},
ftE:function ftE(){},
ftF:function ftF(){},
ftG:function ftG(){},
ftH:function ftH(){},
ftI:function ftI(){},
buj:function buj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
f8w:function f8w(d){this.a=d},
f8v:function f8v(d,e){this.a=d
this.b=e},
f8t:function f8t(d){this.a=d},
f8x:function f8x(d){this.a=d},
f8u:function f8u(d,e){this.a=d
this.b=e},
agE:function agE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afs:function afs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Rr:function Rr(d,e,f,g,h,i,j,k,l,m){var _=this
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
bvh:function bvh(d,e){this.b=d
this.a=e},
buQ:function buQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bcD:function bcD(d,e){this.b=d
this.a=e},
aJK:function aJK(d,e){this.c=d
this.a=e},
aJL:function aJL(d,e,f){var _=this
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
f8c:function f8c(d){this.a=d},
f8b:function f8b(d){this.a=d},
f81:function f81(d){this.a=d},
f82:function f82(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f83:function f83(d){this.a=d},
f80:function f80(d,e){this.a=d
this.b=e},
f84:function f84(d){this.a=d},
f8a:function f8a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f89:function f89(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f87:function f87(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f86:function f86(d,e,f){this.a=d
this.b=e
this.c=f},
f88:function f88(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f85:function f85(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f8k:function f8k(d){this.a=d},
f8j:function f8j(d){this.a=d},
f8l:function f8l(d,e){this.a=d
this.b=e},
f8m:function f8m(d,e){this.a=d
this.b=e},
f8n:function f8n(d,e){this.a=d
this.b=e},
f8i:function f8i(d,e,f){this.a=d
this.b=e
this.c=f},
f8o:function f8o(d,e,f){this.a=d
this.b=e
this.c=f},
f8h:function f8h(d){this.a=d},
f8d:function f8d(d){this.a=d},
f8p:function f8p(d){this.a=d},
f8q:function f8q(d){this.a=d},
f8g:function f8g(d,e){this.a=d
this.b=e},
f8r:function f8r(d,e){this.a=d
this.b=e},
f8f:function f8f(d,e){this.a=d
this.b=e},
f8s:function f8s(d,e){this.a=d
this.b=e},
f8e:function f8e(d,e){this.a=d
this.b=e},
f7Z:function f7Z(){},
f8_:function f8_(){},
btV:function btV(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
btk:function btk(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bdj:function bdj(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
btm:function btm(d,e,f){this.b=d
this.c=e
this.a=f},
bxp:function bxp(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
aPn:function aPn(){},
hEy(d,e,f){var w=Math.max(40,Math.abs(e.a-d.a)*0.5),v=d.X(0,new B.k(w,0)),u=e.av(0,new B.k(w,0)),t=1-f,s=3*t
return d.aD(0,t*t*t).X(0,v.aD(0,s*t*f)).X(0,u.aD(0,s*f*f)).X(0,e.aD(0,f*f*f))},
bjZ(d,e,f,g,h,i){return $.i7i.bX(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.drh(d,e,f,i,g,h))},
a25:function a25(d,e){this.a=d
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
Do:function Do(d,e){this.a=d
this.b=e},
a02:function a02(d,e){this.a=d
this.b=e},
agr:function agr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2h:function a2h(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Dz:function Dz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
adk:function adk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
adC:function adC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
afw:function afw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bjX:function bjX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
drl:function drl(d){this.a=d},
drm:function drm(d){this.a=d},
dri:function dri(d,e){this.a=d
this.b=e},
drj:function drj(d){this.a=d},
drk:function drk(d){this.a=d},
drn:function drn(d){this.a=d},
dro:function dro(d){this.a=d},
drp:function drp(d){this.a=d},
drq:function drq(d){this.a=d},
drr:function drr(d){this.a=d},
drs:function drs(d){this.a=d},
drt:function drt(d){this.a=d},
dru:function dru(d){this.a=d},
drv:function drv(d){this.a=d},
GU:function GU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Xu:function Xu(d){this.a=d},
aGA:function aGA(d,e,f,g,h,i,j){var _=this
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
euV:function euV(d){this.a=d},
euK:function euK(d){this.a=d},
euM:function euM(){},
euN:function euN(){},
euQ:function euQ(){},
euR:function euR(d,e,f){this.a=d
this.b=e
this.c=f},
euS:function euS(d){this.a=d},
euT:function euT(d){this.a=d},
euO:function euO(){},
euP:function euP(d){this.a=d},
evk:function evk(d){this.a=d},
euU:function euU(){},
euG:function euG(d){this.a=d},
euX:function euX(d){this.a=d},
euW:function euW(d){this.a=d},
euZ:function euZ(){},
euY:function euY(d,e){this.a=d
this.b=e},
euJ:function euJ(){},
euH:function euH(d){this.a=d},
euI:function euI(d){this.a=d},
evi:function evi(d){this.a=d},
evh:function evh(d){this.a=d},
evj:function evj(d){this.a=d},
ev8:function ev8(d,e){this.a=d
this.b=e},
evg:function evg(d){this.a=d},
eve:function eve(d){this.a=d},
evf:function evf(d){this.a=d},
evd:function evd(d){this.a=d},
evc:function evc(d){this.a=d},
ev9:function ev9(d){this.a=d},
eva:function eva(d){this.a=d},
evb:function evb(d){this.a=d},
euL:function euL(){},
ev4:function ev4(d){this.a=d},
ev5:function ev5(d){this.a=d},
ev3:function ev3(d){this.a=d},
ev6:function ev6(d){this.a=d},
ev2:function ev2(d){this.a=d},
ev7:function ev7(d){this.a=d},
ev1:function ev1(d){this.a=d},
ev0:function ev0(d){this.a=d},
ev_:function ev_(d,e){this.a=d
this.b=e},
bjY:function bjY(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
drh:function drh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aOw:function aOw(){},
hK6(d,e,f){var w,v,u=f.b
if(!(u===1&&f.d===0&&d.a<e.a))w=u===0&&f.d===1&&e.a<d.a
else w=!0
v=w?10:34+d.av(0,e).gcC()*0.1
return new B.k((d.a+e.a)/2,Math.max(d.b,e.b)+v)},
hom(){var w=B.a([],x.bz),v=B.a([],x.bL),u=B.a([],x.fQ)
return new C.a6c(w,v,u,A.d6,B.S(x.N,x.y))},
hSg(d,e,f){var w=d.c,v=e===0?-1:1
return new B.k(w*f.a+v*C.hon(d),d.d*f.b)},
hon(d){return 42+(D.mp.am(0,d.b)?(d.ch-1)*38:0)},
ibk(d){var w,v,u,t,s
if(d.B(0,$.hAa))return $.hNd()
w=B.a([],x.n)
for(v=d.a,u=d.b,t=12;t<v;t+=24)for(s=12;s<u;s+=24){w.push(t)
w.push(s)}$.hAa=d
return $.ibl=new Float32Array(B.c8(w))},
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
ad6:function ad6(d,e,f,g){var _=this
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
bQK:function bQK(){},
bQV:function bQV(d){this.a=d},
bQQ:function bQQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQW:function bQW(d){this.a=d},
bQX:function bQX(d){this.a=d},
bQZ:function bQZ(d){this.a=d},
bR_:function bR_(d){this.a=d},
bQY:function bQY(d){this.a=d},
bR0:function bR0(d,e,f){this.a=d
this.b=e
this.c=f},
bR1:function bR1(d){this.a=d},
bQM:function bQM(d){this.a=d},
bQN:function bQN(d){this.a=d},
bQL:function bQL(d){this.a=d},
bQO:function bQO(d,e,f){this.a=d
this.b=e
this.c=f},
bQP:function bQP(d){this.a=d},
bQJ:function bQJ(d){this.a=d},
bR2:function bR2(d,e){this.a=d
this.b=e},
bQR:function bQR(d,e){this.a=d
this.b=e},
bQU:function bQU(d){this.a=d},
bQT:function bQT(d){this.a=d},
bQS:function bQS(d){this.a=d},
akz:function akz(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
bL3:function bL3(){},
bL4:function bL4(){},
bL2:function bL2(){},
nc:function nc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cuW:function cuW(d){this.a=d},
ivX(d3,d4,d5,d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null,c7=d4.fx>0&&!d4.x,c8=new C.fZ_(),c9=new C.fZ1(),d0=new C.fZ2(),d1=new C.fZ0(),d2=d4.b
switch(d2){case"fridge":w=d0.$4(-16,-28,32,54)
d3.ap(w,d1.$3(new B.a1(w.a,w.b,w.c,w.d),A.cm,A.bQ))
d3.ag(D.eD6,D.eA3,c9.$2(A.dS,1.4))
d3.ag(D.ezJ,D.ezH,c9.$2(A.bx,2.4))
d3.ag(D.ezK,Z.aND,c9.$2(A.bx,2.4))
if(c7){d2=c8.$1(A.fD.j(0.5))
d2.y=A.HA
d3.O(D.ezp,14,d2)
for(d2=d5*0.6,v=0;v<3;++v){u=A.h.F(d2+v/3,1)
d6.$5(d3,"\u2744",new B.k(-12+v*9,4+u*16),A.c.j(1-u),9)}}return!0
case"washer":d3.ap(d0.$4(-22,-26,44,50),d1.$3(D.aU_,A.aQ,A.cI))
d3.O(A.cZ,16,c8.$1(A.bx))
d3.O(A.cZ,13,c8.$1(c7?A.aI.j(0.85):A.a_))
if(c7){d2=d3.c
J.bq(d2.save())
d2.translate(0,4)
d3.jL(0,d4.y*0.6)
for(v=0;v<3;++v){t=v*2.09
d3.ag(A.J,new B.k(Math.cos(t)*11,Math.sin(t)*11),c9.$2(A.ae,3))}d2.restore()
for(d2=d5*0.8,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.O(new B.k(Math.sin(v*2+d5)*9,4-u*12),1.6+u*2,c8.$1(A.c.j(0.8*(1-u))))}}d3.O(D.eCZ,2.4,c8.$1(c7?A.bn:A.ao))
d3.O(D.aOg,2.4,c8.$1(A.ao))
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
d3.ae(d2,c8.$1(A.aA.j(0.7)))}d3.ae(s,c9.$2(A.ae,1.6))
d2=d3.c
J.bq(d2.save())
d2.translate(0,10)
d3.jL(0,d4.y)
d3.ag(D.a9L,D.aO_,c9.$2(A.bO,3))
d2.restore()
if(c7)for(d2=d5*9,t=d5*1.6,v=0;v<3;++v)d3.O(new B.k(Math.sin(d2+v*2)*9,-10-A.h.F(t+v*0.33,1)*12),2.4,c8.$1(A.eY))
return!0
case"drone":d3.ap(d0.$5(-10,-4,20,10,4),c8.$1(A.aM))
d3.O(A.h7,3,c8.$1(c7?A.bn:A.ao))
r=c7?-3+Math.sin(d5*4)*2:4
for(d2=d3.c,t=-4+r,q=-6+r,p=0;p<2;++p){o=F.a73[p]
d3.ag(new B.k(o*0.4,1),new B.k(o,t),c9.$2(A.bx,3))
J.bq(d2.save())
d2.translate(o,q)
d3.ag(D.eCQ,D.ezO,c9.$2(A.c.j(c7?0.35:0.9),3))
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
d3.ae(w,d1.$3(D.fqb,A.aW,A.df))
d3.aG(D.fpi,c8.$1(A.cV))
d2=d3.c
J.bq(d2.save())
d2.translate(18,-5)
d3.jL(0,d4.y*2)
d3.ag(A.J,D.ezV,c9.$2(A.bO,2.4))
d3.ag(A.a9G,D.ezU,c9.$2(A.hL,1))
d2.restore()
if(c7)for(d2=d5*3,t=d5*20,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.O(new B.k(34+u*6,-5+Math.sin(v*3+t)*6*u),1.4,c8.$1(A.eM.j(1-u)))}return!0
case"torch":if(c7){v=A.h.D(0.5+0.12*(Math.abs(d4.dy)-2),0.5,1)
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(16,-6))
d2.E(new B.aq(52,-26))
d2.E(new B.aq(52,18))
d2.E(new B.aq(16,4))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.bN.j(0.35*v)))}d3.ap(d0.$5(-26,-6,30,12,3),d1.$3(D.fqh,A.br,A.cq))
n=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
n.E(new B.b0(4,-6))
n.E(new B.aq(18,-12))
n.E(new B.aq(18,12))
n.E(new B.aq(4,6))
n.E(new B.by())
d3.ae(n,c8.$1(A.cS))
d3.O(D.eA_,7,c8.$1(c7?A.c:A.cV))
return!0
case"neon":d3.ap(d0.$5(-30,-14,60,28,6),c8.$1(N.mU))
if(c7)m=d4.ax>0.5||A.n.F(A.h.bb(d5*17),3)!==0
else m=!1
l=m?A.cb:D.buc
if(m){d2=d0.$5(-28,-12,56,24,6)
t=c8.$1(A.cb.j(0.35))
t.y=A.mX
d3.ap(d2,t)}d3.ap(d0.$5(-27,-11,54,22,5),c9.$2(l,2.2))
d6.$5(d3,"OPEN",D.eDc,l,17)
return!0
case"microwave":d3.ap(d0.$4(-30,-18,60,38),d1.$3(D.fqo,A.bO,A.br))
d2=d0.$5(-26,-14,38,30,3)
d3.ap(d2,c8.$1(c7?A.bN.j(0.75):A.aD))
if(c7){d2=d3.c
J.bq(d2.save())
d2.translate(-7,8)
d3.jL(0,d4.y*0.5)
d3.c3(B.bX(A.J,7,22),c8.$1(A.df))
d2.restore()}d3.ap(d0.$5(15,-14,12,12,2),c8.$1(N.mU))
if(c7)d6.$5(d3,"0:"+A.a.b3(A.n.v(59-A.n.F(A.h.bb(d5),60)),2,"0"),D.eA0,A.be,6.5)
d3.O(D.eAe,4,c8.$1(A.cV))
return!0
case"doorbell":d3.ap(d0.$5(-16,-26,32,52,8),c8.$1(A.bo))
d3.O(A.K7,10,c8.$1(c7?A.bv:A.bx))
d2=d3.c
J.bq(d2.save())
d2.translate(0,-8)
d3.jL(0,c7?Math.sin(d5*16)*0.45:0)
d6.$5(d3,"\ud83d\udd14",D.eDV,A.c,16)
d2.restore()
d3.O(A.kB,6,c8.$1(A.dv))
d3.O(A.kB,6,c9.$2(A.c,1.6))
if(c7)for(d2=d5*14,v=1;v<=2;++v)d3.cT(B.c0(A.K7,14+v*6+A.h.F(d2,6)),-0.9,1.8,!1,c9.$2(A.bv.j(0.9-v*0.3),1.8))
return!0
case"camera":d3.ag(D.eDb,D.eDO,c9.$2(A.bx,4))
d2=d3.c
J.bq(d2.save())
d3.jL(0,c7?Math.sin(d5*0.9)*0.18:0)
d3.ap(d0.$5(-24,-14,46,22,5),d1.$3(D.fqc,A.bO,A.ao))
d3.O(D.aNH,8,c8.$1(A.aD))
d3.O(D.aNH,4.5,c8.$1(c7?A.aI:A.cq))
d3.O(D.eD9,2.2,c8.$1(c7&&A.n.F(A.h.bb(d5*1.6),2)===0?A.aA:A.kl))
d2.restore()
if(c7)d6.$5(d3,"REC",D.eDj,A.aA,9)
return!0
case"console":d3.ap(d0.$5(-28,-22,56,44,8),d1.$3(D.fqk,A.ic,A.fK))
d3.ap(d0.$5(-20,-17,40,22,3),c8.$1(A.dQ))
if(c7){d2=d5*2.3
d3.O(new B.k(Math.sin(d2)*14,-6+Math.cos(d5*3.1)*6),2.6,c8.$1(A.c))
t=-9+Math.sin(d2+0.4)*6
d3.aG(new B.a1(-18,t,-15.6,t+8),c8.$1(A.be))
d2=-9+Math.sin(d2-0.4)*6
d3.aG(new B.a1(15.6,d2,18,d2+8),c8.$1(A.cb))}d3.O(D.eD4,4,c8.$1(A.ba))
d3.O(D.ezW,2.4,c8.$1(A.aA))
d3.O(D.eAc,2.4,c8.$1(A.bn))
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
d6.$5(d3,"72",D.ezX,A.hI,11)
d2=d5*9
d6.$5(d3,"\u2665",D.eDo,A.hI.j((Math.sin(d2)+1.4)/2.4),9+Math.sin(d2)*1.2)}d3.O(D.eDe,3,c8.$1(c7?A.bn:A.bx))
return!0
case"aquarium":d2=d0.$5(-26,-20,52,40,4)
d3.ap(d2,c8.$1(A.cD.j(c7?0.5:0.3)))
d3.ap(d0.$5(-26,-20,52,40,4),c9.$2(A.ae,1.6))
d3.aG(D.fqe,c8.$1(F.ws))
if(c7){d2=d5*1.1
t=Math.sin(d2)
q=d3.c
J.bq(q.save())
q.translate(t*14,-2+Math.sin(d5*2)*3)
if(Math.cos(d2)<0)d3.nV(0,-1,1)
d3.c3(B.bX(A.J,8,14),c8.$1(A.cR))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,0))
d2.E(new B.aq(-12,-4))
d2.E(new B.aq(-12,4))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.ch))
d3.O(D.eAZ,1.2,c8.$1(A.w))
q.restore()
for(d2=d5*0.7,v=0;v<5;++v){u=A.h.F(d2+v*0.2,1)
d3.O(new B.k(-18+Math.sin(u*8+v)*2,13-u*30),1.4+A.n.F(v,2),c9.$2(A.ae,1))}}return!0
case"lighthouse":d2=$.T().r
t=x.v
g=new B.aG(d2,A.ai,c6,c6,B.a([],t))
g.E(new B.b0(-9,22))
g.E(new B.aq(-5,-16))
g.E(new B.aq(5,-16))
g.E(new B.aq(9,22))
g.E(new B.by())
d3.ae(g,d1.$3(D.fqP,A.c,A.bB))
d3.aG(D.fqL,c8.$1(c7?A.eM:A.bx))
q=new B.aG(d2,A.ai,c6,c6,B.a([],t))
q.E(new B.b0(-7,-22))
q.E(new B.aq(0,-29))
q.E(new B.aq(7,-22))
q.E(new B.by())
d3.ae(q,c8.$1(A.eF))
if(c7){f=Math.sin(d4.y*0.3)
d2=new B.aG(d2,A.ai,c6,c6,B.a([],t))
d2.E(new B.b0(0,-19))
t=f*34
d2.E(new B.aq(t,-26))
d2.E(new B.aq(t,-12))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.eM.j(0.45)))
d2=c8.$1(A.eM.j(0.35))
d2.y=A.HA
d3.O(D.ezq,14,d2)}return!0
case"discoball":d3.ag(D.ezs,O.aNy,c9.$2(A.cV,1.4))
d3.O(A.J,16,d1.$3(D.fpZ,A.aQ,A.ao))
for(v=0;v<8;++v){d2=-12+v*3.4
d3.ag(new B.k(-16,d2),new B.k(16,d2),c9.$2(A.dK,0.7))}for(v=0;v<5;++v){f=d4.y*0.5+v*1.26
d3.ag(new B.k(Math.cos(f)*16*0.3,Math.sin(f)*16*0.3),new B.k(Math.cos(f)*16,0),c9.$2(A.dK,0.7))}if(c7)for(d2=d5*2,t=d5*9,v=0;v<10;++v){f=d2+v*0.63
e=22+A.n.F(v,3)*6
d3.O(new B.k(Math.cos(f)*e,Math.sin(f)*e*0.8),1.8,c8.$1(D.dqD[A.n.F(v,4)].j(0.5+0.5*Math.sin(t+v))))}return!0
case"robot":d3.ap(d0.$5(-14,-4,28,24,5),d1.$3(D.fpW,A.cI,A.ao))
d3.ap(d0.$5(-12,-26,24,20,5),d1.$3(D.fpO,A.bo,A.bQ))
d3.ag(H.aNA,D.ezu,c9.$2(A.bx,1.6))
d3.O(D.ezv,2.2,c8.$1(c7?A.aA:A.bx))
d=c7&&A.h.F(d5*0.8,1)>0.08
for(p=0;p<2;++p){o=F.a75[p]
if(c7)d2=d?A.bd:A.eA
else d2=A.cq
d3.O(new B.k(o,-17),3.2,c8.$1(d2))}d2=d3.c
J.bq(d2.save())
d2.translate(14,0)
d3.jL(0,c7?-0.6+Math.sin(d5*5)*0.6:0.3)
d3.ag(A.J,D.a9B,c9.$2(A.bQ,4))
d2.restore()
d3.ag(D.eCX,D.eDh,c9.$2(A.bQ,4))
d3.aG(D.fqK,c8.$1(c7?A.bd.j(0.7):A.aM))
return!0
case"toaster":a0=c7?Math.min(1,d4.ax/3):0
for(d2=-4-a0*14,p=0;p<2;++p){t=d0.$5(D.aEe[p]+1,d2,10,14,2)
q=B.ap(A.bN,A.df,a0)
q.toString
d3.ap(t,c8.$1(q))}d3.ap(d0.$5(-24,-6,48,26,8),d1.$3(D.fqd,A.bO,A.br))
for(p=0;p<2;++p){o=D.aEe[p]
d2=d0.$5(o,-5,12,5,2)
d3.ap(d2,c8.$1(c7?A.fB:A.aD))
if(c7){d2=d0.$5(o,-5,12,5,2)
t=c8.$1(A.cR.j(0.5))
t.y=M.pA
d3.ap(d2,t)}}d3.ag(D.eAm,D.eAH,c9.$2(A.aD,3))
return!0
case"ledstrip":d3.ap(d0.$5(-34,-4,68,10,4),c8.$1(A.cq))
for(d2=d5*90,v=0;v<9;++v){a1=A.h.F(d2+v*40,360)
l=c7?new Aw.pC(1,a1,0.8,1).jx():A.cS
if(c7){t=c8.$1(l.j(0.45))
t.y=M.pA
d3.O(new B.k(-30+v*7.5,1),7,t)}d3.O(new B.k(-30+v*7.5,1),2.6,c8.$1(l))}d3.ap(d0.$5(-40,-2,6,6,1),c8.$1(A.cV))
return!0
case"pump":d3.ap(d0.$5(-16,-2,32,22,6),d1.$3(D.fq4,A.cD,A.Gm))
d3.O(D.eDr,8,c8.$1(A.rU))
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
if(c7){for(d2=d5*0.9,v=0;v<5;++v)d3.O(new B.k(26,6-A.h.F(d2+v*0.2,1)*26),2.2,c8.$1(A.hg))
d3.O(D.eBC,3.2,c8.$1(A.hg.j(0.7)))}return!0
case"hairdryer":d2=d3.c
J.bq(d2.save())
d3.jL(0,-0.15)
d3.ap(d0.$5(-26,-14,40,22,10),d1.$3(D.fqf,A.i_,A.wu))
d3.ap(d0.$5(14,-10,12,14,3),c8.$1(A.cq))
d3.ap(d0.$5(-10,6,12,22,4),c8.$1(A.cS))
d2.restore()
if(c7){for(d2=d5*3,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
t=u*18
q=-10+v*5
d3.ag(new B.k(24+t,q),new B.k(32+t,q),c9.$2(A.c.j(1-u),1.8))}d2=c8.$1(A.cR.j(0.4))
d2.y=M.pA
d3.O(D.eAd,8,d2)}return!0
case"headphones":d3.cT(B.bX(A.dU,44,44),3.141592653589793,3.141592653589793,!1,c9.$2(A.bx,4))
for(d2=d5*12,p=0;p<2;++p){o=F.TG[p]
t=o-7
d3.ap(d0.$5(t,0,14,20,6),d1.$3(new B.a1(t,0,t+14,20),A.bj,A.mO))
if(c7)for(t=o<0,v=1;v<=2;++v){q=B.c0(new B.k(o,10),10+v*5+A.h.F(d2,5))
h=t?2.2:-0.9
d3.cT(q,h,1.6,!1,c9.$2(A.eZ.j(0.9-v*0.3),1.6))}}if(c7)d6.$5(d3,"\u266a",new B.k(-4,-8-A.h.F(d5*14,8)),A.kJ,12)
return!0
case"smartwatch":d3.ap(d0.$5(-8,-30,16,14,3),c8.$1(A.cq))
d3.ap(d0.$5(-8,14,16,14,3),c8.$1(A.cq))
d3.ap(d0.$5(-14,-17,28,32,8),d1.$3(D.fpT,A.cV,A.cS))
d3.ap(d0.$5(-11,-14,22,26,6),c8.$1(A.dQ))
if(c7){a2=new B.Y(Date.now(),0,!1)
d6.$5(d3,A.a.b3(A.n.v(B.d5(a2)),2,"0")+":"+A.a.b3(A.n.v(B.fJ(a2)),2,"0"),D.ezB,A.be,9.5)
j=(Math.sin(d5*9)+1)/2
d2=B.ap(A.G1,A.hI,j)
d2.toString
d6.$5(d3,"\u2665",new B.k(-8,1),d2,8+j*2)
d6.$5(d3,""+(70+A.n.F(A.h.bb(d5*2),6)),A.dU,A.c,7)}return!0
case"tablet":d3.ap(d0.$5(-30,-22,60,44,6),c8.$1(N.mU))
d3.ap(d0.$5(-30,-22,60,44,6),c9.$2(A.bQ,1.6))
a3=d0.$5(-27,-19,54,38,3)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(a3),$.my(),!0)
d2.translate(-27,-19)
K.Mn(d3,D.fx9,d5,!1,c6,c6)
d2.restore()}else d3.ap(a3,c8.$1(D.wA))
return!0
case"buck":a4=d0.$5(-26,-22,52,42,5)
d3.ap(a4,d1.$3(new B.a1(a4.a,a4.b,a4.c,a4.d),A.dY,A.de))
d3.ap(a4,c9.$2(A.aY,1.2))
d3.O(D.aO8,9,c8.$1(A.aD))
d3.O(D.aO8,6,c9.$2(A.df,2))
d3.ap(d0.$5(4,-2,14,10,2),c8.$1(A.aD))
d3.ap(d0.$5(-22,-19,44,12,2),c8.$1(A.dQ))
d2=A.h.a7(d4.db,1)
t=A.h.a7(c7?d4.dx:d4.e,1)
q=c7?A.be:A.ao
d6.$5(d3,d2+"\u2192"+t+"V",D.eBN,q,8.2)
d3.O(D.eA4,2.4,c8.$1(c7?A.bn:A.aM))
d6.$5(d3,"IN",D.eDi,A.ae,6)
d6.$5(d3,"OUT",D.eBs,A.ae,6)
return!0
case"regulator":a5=c7?A.h.D(d4.cy*Math.abs(d4.fr)/2.5,0,1):0
d2=d0.$5(-14,-26,28,22,3)
t=B.ap(A.bQ,A.aA,a5)
t.toString
d3.ap(d2,c8.$1(t))
d3.O(H.a9z,3,c8.$1(A.aM))
d3.ap(d0.$5(-12,-4,24,18,3),d1.$3(D.fpP,A.cS,A.i8))
d6.$5(d3,"7805",D.a9L,A.ae,8)
for(p=0;p<3;++p){d2=D.dxK[p]-1
d3.aG(new B.a1(d2,14,d2+2,22),c8.$1(A.e1))}if(a5>0.2)for(d2=d5*0.9,v=0;v<3;++v){u=A.h.F(d2+v*0.33,1)
d3.O(new B.k(-6+v*6,-28-u*12),2+u*2,c8.$1(A.c.j(0.5*(1-u))))}d6.$5(d3,"5V",D.eDR,A.bq,9)
return!0
case"diode":d3.ag(D.aOe,D.aNU,c9.$2(A.e1,2.4))
d3.ap(d0.$5(-14,-7,28,14,6),c8.$1(A.av.j(0.85)))
d3.aG(D.fpw,c8.$1(A.bq))
if(c7){d2=d0.$5(-14,-7,28,14,6)
t=c8.$1(A.eM.j(0.4))
t.y=A.kS
d3.ap(d2,t)}d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-8,-4))
d2.E(new B.aq(-8,4))
d2.E(new B.aq(-1,0))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.ba))
d6.$5(d3,"one way",D.eD7,A.aF,8)
return!0
case"ldr":d3.ag(D.aOe,D.a9L,c9.$2(A.e1,2.4))
d3.ag(D.aO_,D.aNU,c9.$2(A.e1,2.4))
d3.O(A.J,12,c8.$1(A.df))
d3.O(A.J,12,c9.$2(A.uA,1.6))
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
d2=B.ap(A.bx,A.eM,d4.f)
d2.toString
d6.$5(d3,"\u2600",new B.k(-6,-26),d2,14)
d6.$5(d3,""+A.h.R(20+980*(1-d4.f))+"\u03a9",D.eCY,A.ae,8.5)
return!0
case"lgtv":case"sonytv":case"appletv":case"bangtv":switch(d2){case"lgtv":t=A.eu
break
case"sonytv":t=A.G4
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
h.clipRRect(B.mR(a3),$.my(),!0)
h.translate(t,q)
K.fZf(d3,new B.au(a3.c-t,a3.d-q),d4.at,d5,d4.ax,-1,c6,c6)
h.restore()
d3.O(D.eAK,1.6,c8.$1(A.be))}else{d3.ap(a3,c8.$1(D.wA))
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
d3.ae(K.hGi(),c8.$1(A.cv))
d2.restore()}else{switch(d2){case"lgtv":d2=F.aTA
break
case"sonytv":d2=F.aTo
break
default:d2=F.aTq
break}a8=B.h9(c6,A.cM,c6,c6,c6,B.cY(c6,c6,c6,c6,c6,c6,c6,c6,c6,B.n(c6,c6,d2.b,c6,c6,c6,c6,c6,c6,c6,c6,3.6,c6,c6,A.F,c6,1,!0,c6,0.25,c6,c6,c6,c6,c6,c6),d2.a),A.a9,A.cg,c6,A.e4,A.ci)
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
t.clipRRect(B.mR(a3),$.my(),!0)
q=a3.a
h=a3.b
t.translate(q,h)
K.Mn(d3,new B.au(a3.c-q,a3.d-h),d5,!1,c6,c6)
t.restore()}else d3.ap(a3,c8.$1(D.wA))
if(b0){t=a3.b
q=a3.d
d3.ag(new B.k(0,t),new B.k(0,q),c9.$2(A.w.j(c7?0.45:0.7),0.9))}if(d2==="iphonefold"||d2==="huawei")d3.ap(d0.$5(-4,a3.b+1.2,8,2.6,1.3),c8.$1(A.w))
else{d2=b0?b1/2-7:0
d3.O(new B.k(d2,a3.b+3),1.3,c8.$1(A.w))}return!0
case"ereader":d3.ap(d0.$5(-17,-28,34,52,4),c8.$1(A.cS))
d3.ap(d0.$5(-14.5,-25.5,29,45,2),c8.$1(A.bO))
if(c7){d6.$5(d3,"NGMY",D.eDY,A.aD,9)
for(v=0;v<9;++v){d2=-9+v*3.6
t=A.n.F(v,4)===3?14:22
d3.aG(new B.a1(-11,d2,-11+t,d2+1.4),c8.$1(A.br))}d3.O(A.a9x,1.6,c8.$1(A.aD))}return!0
case"laptop":d3.ap(d0.$5(-30,-28,60,42,4),d1.$3(D.fqp,A.cI,A.br))
b8=d0.$5(-27,-25,54,34,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(b8),$.my(),!0)
t=b8.a
q=b8.b
d2.translate(t,q)
K.Mn(d3,new B.au(b8.c-t,b8.d-q),d5,!1,c6,c6)
d2.restore()}else d3.ap(b8,c8.$1(D.wA))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-38,16))
d2.E(new B.aq(38,16))
d2.E(new B.aq(34,21))
d2.E(new B.aq(-34,21))
d2.E(new B.by())
d3.ae(d2,c8.$1(D.ajF))
d3.ap(d0.$5(-7,16,14,2,1),c8.$1(A.br))
return!0
case"imac":d3.ap(d0.$5(-32,-28,64,46,5),d1.$3(D.fqt,A.cm,A.cI))
b9=d0.$5(-29,-25,58,33,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(b9),$.my(),!0)
t=b9.a
q=b9.b
d2.translate(t,q)
K.Mn(d3,new B.au(b9.c-t,b9.d-q),d5,!1,c6,c6)
d2.restore()}else d3.ap(b9,c8.$1(D.wA))
d3.O(D.ezd,2,c8.$1(A.bQ))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,18))
d2.E(new B.aq(6,18))
d2.E(new B.aq(10,26))
d2.E(new B.aq(-10,26))
d2.E(new B.by())
d3.ae(d2,c8.$1(D.ajF))
return!0
case"monitor":d3.ap(d0.$5(-34,-28,68,40,3),c8.$1(A.eu))
c0=d0.$5(-32,-26,64,36,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(c0),$.my(),!0)
t=c0.a
q=c0.b
d2.translate(t,q)
K.Mn(d3,new B.au(c0.c-t,c0.d-q),d5,!1,c6,c6)
d2.restore()}else d3.ap(c0,c8.$1(D.wA))
d3.aG(D.fqA,c8.$1(A.br))
d3.ap(d0.$5(-14,22,28,3.5,1.5),c8.$1(A.cV))
return!0
case"projector":if(c7){d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(14,4))
d2.E(new B.aq(-32,-42))
d2.E(new B.aq(34,-42))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.eM.j(0.16)))
c1=d0.$5(-32,-46,66,26,2)
d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(c1),$.my(),!0)
t=c1.a
q=c1.b
d2.translate(t,q)
K.Mn(d3,new B.au(c1.c-t,c1.d-q),d5,!1,c6,c6)
d2.restore()}d3.ap(d0.$5(-26,-4,52,24,6),d1.$3(D.fqg,A.j_,A.cV))
d3.O(D.aNF,7,c8.$1(A.aD))
d3.O(D.aNF,4,c8.$1(c7?A.eM:A.cq))
for(v=0;v<4;++v){d2=-20+v*4
d3.ag(new B.k(d2,2),new B.k(d2,14),c9.$2(A.dK,1))}return!0
case"carscreen":d3.ap(d0.$5(-34,-10,68,32,12),c8.$1(A.aD))
c2=d0.$5(-30,-20,60,28,8)
d3.ap(c2,c8.$1(N.mU))
d3.ap(c2,c9.$2(A.bx,1.2))
if(c7){c3=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
c3.E(new B.b0(-26,4))
c3.E(new B.cs(-10,-14+Math.sin(d5)*3,6,-6))
c3.E(new B.aq(22,-16))
d3.ae(c3,c9.$2(A.aI,2.2))
d2=A.h.F(d5*6,48)
d3.O(new B.k(-26+d2,4-d2*0.1),2.4,c8.$1(A.be))
d6.$5(d3,""+(88+A.n.F(A.h.bb(d5*2),5)),H.aNZ,A.c,10)
d6.$5(d3,"km/h",D.eBA,A.aF,5)}return!0
case"vision":c4=d0.$5(-32,-14,64,28,13)
d3.ap(c4,d1.$3(new B.a1(c4.a,c4.b,c4.c,c4.d),A.cV,A.cS))
c5=d0.$5(-29,-11,58,22,10)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mR(c5),$.my(),!0)
t=c5.a
q=c5.b
d2.translate(t,q)
K.Mn(d3,new B.au(c5.c-t,c5.d-q),d5,!1,c6,c6)
d2.restore()
d2=c8.$1(A.bj.j(0.2))
d2.y=A.mX
d3.O(A.J,26,d2)}else d3.ap(c5,c8.$1(A.a_))
d3.ag(D.eDy,D.eDD,c9.$2(A.br,4))
d3.ag(D.eAM,D.eB1,c9.$2(A.br,4))
return!0}return!1},
fZ_:function fZ_(){},
fZ1:function fZ1(){},
fZ2:function fZ2(){},
fZ0:function fZ0(){},
hnb(d,e,f,g){return new C.akx(d,g,f,e)},
GE(d,e,f){return new C.bdJ(d,e,f)},
akx:function akx(d,e,f,g){var _=this
_.c=d
_.d=e
_.w=f
_.a=g},
aky:function aky(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.ml$=j
_.fo$=k
_.hk$=l
_.bv$=m
_.ab$=n
_.c=_.a=null},
bKG:function bKG(d,e){this.a=d
this.b=e},
bKH:function bKH(d){this.a=d},
bKF:function bKF(d){this.a=d},
bKI:function bKI(){},
bKJ:function bKJ(d){this.a=d},
bKK:function bKK(d,e,f){this.a=d
this.b=e
this.c=f},
bKE:function bKE(d,e){this.a=d
this.b=e},
bKB:function bKB(d,e){this.a=d
this.b=e},
bKC:function bKC(d,e,f){this.a=d
this.b=e
this.c=f},
bKv:function bKv(d,e){this.a=d
this.b=e},
bKw:function bKw(){},
bKD:function bKD(d,e,f){this.a=d
this.b=e
this.c=f},
bKA:function bKA(d,e){this.a=d
this.b=e},
bKx:function bKx(d,e){this.a=d
this.b=e},
bKy:function bKy(d,e){this.a=d
this.b=e},
bKz:function bKz(d){this.a=d},
bL_:function bL_(d){this.a=d},
bL0:function bL0(){},
bK5:function bK5(){},
bL1:function bL1(d,e){this.a=d
this.b=e},
bKZ:function bKZ(d,e){this.a=d
this.b=e},
bKU:function bKU(d){this.a=d},
bKR:function bKR(d,e,f){this.a=d
this.b=e
this.c=f},
bKS:function bKS(d,e){this.a=d
this.b=e},
bKV:function bKV(d){this.a=d},
bKP:function bKP(d,e){this.a=d
this.b=e},
bKQ:function bKQ(d,e){this.a=d
this.b=e},
bKT:function bKT(d){this.a=d},
bKW:function bKW(d){this.a=d},
bKM:function bKM(d,e){this.a=d
this.b=e},
bKN:function bKN(d,e){this.a=d
this.b=e},
bKO:function bKO(d,e){this.a=d
this.b=e},
bKX:function bKX(d){this.a=d},
bKL:function bKL(d){this.a=d},
bKY:function bKY(d){this.a=d},
bK6:function bK6(d,e){this.a=d
this.b=e},
bKs:function bKs(d,e){this.a=d
this.b=e},
bKu:function bKu(d,e){this.a=d
this.b=e},
bKt:function bKt(d,e){this.a=d
this.b=e},
bKr:function bKr(){},
bKd:function bKd(d){this.a=d},
bKc:function bKc(d){this.a=d},
bKe:function bKe(d,e){this.a=d
this.b=e},
bKf:function bKf(d){this.a=d},
bKb:function bKb(d){this.a=d},
bKj:function bKj(d,e,f){this.a=d
this.b=e
this.c=f},
bKa:function bKa(d,e){this.a=d
this.b=e},
bKk:function bKk(d,e){this.a=d
this.b=e},
bKl:function bKl(d,e){this.a=d
this.b=e},
bKm:function bKm(d,e){this.a=d
this.b=e},
bKn:function bKn(d,e,f){this.a=d
this.b=e
this.c=f},
bK9:function bK9(d,e){this.a=d
this.b=e},
bKo:function bKo(d,e,f){this.a=d
this.b=e
this.c=f},
bK8:function bK8(d,e){this.a=d
this.b=e},
bKp:function bKp(d,e,f){this.a=d
this.b=e
this.c=f},
bK7:function bK7(d,e){this.a=d
this.b=e},
bKq:function bKq(d){this.a=d},
bKg:function bKg(d){this.a=d},
bKh:function bKh(d){this.a=d},
bKi:function bKi(d){this.a=d},
bdJ:function bdJ(d,e,f){this.a=d
this.b=e
this.c=f},
ftl:function ftl(){},
ftm:function ftm(){},
ftn:function ftn(){},
ft8:function ft8(){},
fto:function fto(){},
ft7:function ft7(){},
ftp:function ftp(){},
ftc:function ftc(){},
ft6:function ft6(){},
ftd:function ftd(){},
ft5:function ft5(){},
fte:function fte(){},
ft4:function ft4(){},
ftf:function ftf(){},
ft2:function ft2(){},
ft3:function ft3(){},
ftg:function ftg(){},
ft0:function ft0(){},
ft1:function ft1(){},
fth:function fth(){},
ft_:function ft_(){},
WF:function WF(d){this.a=d},
aFD:function aFD(d,e,f){var _=this
_.d=d
_.e=e
_.f=0
_.r=f
_.z=_.y=_.x=_.w=0
_.Q=""
_.as=!1
_.c=_.a=null},
e0a:function e0a(d,e){this.a=d
this.b=e},
e0j:function e0j(d){this.a=d},
e0k:function e0k(){},
e0l:function e0l(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e0m:function e0m(){},
e09:function e09(d){this.a=d},
e08:function e08(d,e,f){this.a=d
this.b=e
this.c=f},
e07:function e07(d,e){this.a=d
this.b=e},
e05:function e05(d){this.a=d},
e06:function e06(){},
e0i:function e0i(d){this.a=d},
e0h:function e0h(d){this.a=d},
e0f:function e0f(d,e){this.a=d
this.b=e},
e0d:function e0d(d){this.a=d},
e0e:function e0e(){},
e0g:function e0g(d,e,f){this.a=d
this.b=e
this.c=f},
e0b:function e0b(d,e){this.a=d
this.b=e},
e0c:function e0c(){},
e0o:function e0o(d){this.a=d},
e0p:function e0p(d,e){this.a=d
this.b=e},
e0n:function e0n(){},
e0q:function e0q(d,e){this.a=d
this.b=e},
e0r:function e0r(d){this.a=d},
e0s:function e0s(d){this.a=d},
azF:function azF(d,e){this.c=d
this.a=e},
bbO:function bbO(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
cMm:function cMm(d){this.a=d},
bbN:function bbN(d,e){this.b=d
this.a=e},
cMl:function cMl(d){this.a=d},
aA_:function aA_(){},
aA0:function aA0(){},
aMd:function aMd(){},
bAr:function bAr(){},
ivY(b9,c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=c0.fx>0&&!c0.x,b8=c0.b
switch(b8){case"voltmeter":case"ammeter":w=b8==="voltmeter"
v=B.c0(A.vC,23)
$.T()
b8=B.L()
b8.r=A.aD.gp(0)
b9.O(A.vC,25,b8)
b8=B.L()
b8.san(D.eMN.aC(0,v))
b9.O(A.vC,23,b8)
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
b9.ag(A.vC,new B.k(b8*18,s*18-2),r)
r=B.L()
r.r=A.bq.gp(0)
b9.O(A.vC,3,r)
c2.$5(b9,w?"V":"A",D.eDG,A.bq,12)
c2.$5(b9,w?A.h.a7(o,1)+" V":""+A.h.R(o*1000)+" mA",D.eD1,A.aD,9.5)
return!0
case"fan":b8=B.bv(D.fpL,A.h8)
$.T()
s=B.L()
s.r=A.bx.gp(0)
b9.ap(b8,s)
s=B.L()
s.r=A.ao.gp(0)
b9.aG(D.fqB,s)
s=B.L()
s.r=A.a_.j(0.6).gp(0)
b9.O(H.vD,22,s)
for(b8=b9.c,u=0;u<4;++u){J.bq(b8.save())
b8.translate(0,-6)
b8.rotate((c0.y+u*3.141592653589793/2)*180/3.141592653589793,0,0)
s=B.bX(A.aNx,18,10)
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.r=A.hg.j(b7&&c0.fx>0.5?0.55:0.95).gp(0)
b9.c3(s,r)
b8.restore()}b8=B.L()
b8.r=A.bu.gp(0)
b9.O(H.vD,4,b8)
b8=B.L()
b8.b=A.ab
b8.c=2
b8.r=A.cI.gp(0)
b9.O(H.vD,22,b8)
b8=B.L()
b8.b=A.ab
b8.c=0.8
b8.r=A.kn.gp(0)
b9.O(H.vD,14,b8)
return!0
case"speaker":n=B.bv(D.aU_,A.q4)
$.T()
b8=B.L()
b8.san(D.auR.aC(0,new B.a1(n.a,n.b,n.c,n.d)))
b9.ap(n,b8)
m=b7?Math.sin(c1*40)*1.6:0
b8=B.L()
b8.san(D.eN8.aC(0,B.c0(A.cH,15)))
b9.O(A.cH,14+m,b8)
b8=B.L()
b8.r=A.cV.gp(0)
b9.O(A.cH,5,b8)
b8=B.L()
b8.r=A.br.gp(0)
b9.O(H.a9y,5+m*0.4,b8)
if(b7)for(b8=c1*18,u=1;u<=3;++u){s=B.c0(D.eAl,6+u*6+A.h.F(b8,6))
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.b=A.ab
r.c=1.8
r.r=A.cb.j(0.9-u*0.2).gp(0)
b9.cT(s,-0.8,1.6,!1,r)}return!0
case"clock":l=B.bv(D.fqs,A.q4)
$.T()
b8=B.L()
b8.san(D.caD.aC(0,new B.a1(l.a,l.b,l.c,l.d)))
b9.ap(l,b8)
b8=B.bv(D.aU1,A.ka)
s=B.L()
s.r=A.i8.gp(0)
b9.ap(b8,s)
if(b7){k=new B.Y(Date.now(),0,!1)
j=B.K6(k)<500?":":" "
i=A.a.b3(A.n.v(B.d5(k)),2,"0")
h=A.a.b3(A.n.v(B.fJ(k)),2,"0")
b8=B.L()
b8.r=A.be.j(0.12).gp(0)
b9.aG(D.aU1,b8)
c2.$5(b9,i+j+h,D.eDm,A.be,21)}b8=B.L()
b8.r=A.cI.gp(0)
b9.O(D.eDk,2.4,b8)
b8=B.L()
b8.r=A.cI.gp(0)
b9.O(D.eAq,2.4,b8)
return!0
case"calculator":l=B.bv(D.fq8,A.ip)
$.T()
b8=B.L()
b8.san(D.auS.aC(0,new B.a1(l.a,l.b,l.c,l.d)))
b9.ap(l,b8)
b8=B.bv(D.fq2,A.hq)
s=B.L()
s.r=(b7?A.a_E:D.buP).gp(0)
b9.ap(b8,s)
if(b7)c2.$5(b9,"3.14159",D.eD0,A.Zi,10.5)
for(g=0;g<4;++g)for(b8=-6+g*8,s=b8+6,f=0;f<4;++f){r=-15+f*8
r=B.bv(new B.a1(r,b8,r+6,s),A.Kx)
$.T()
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
q.r=(f===3?A.ch:A.bO).gp(0)
b9.ap(r,q)}return!0
case"phone":l=B.bv(D.fpY,A.ip)
$.T()
b8=B.L()
b8.r=N.mU.gp(0)
b9.ap(l,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.9
b8.r=D.alB.gp(0)
b9.ap(l,b8)
e=B.bv(D.fpN,A.h8)
if(b7){b8=B.L()
b8.san(D.cbP.aC(0,new B.a1(e.a,e.b,e.c,e.d)))
b9.ap(e,b8)
b8=b9.c
J.bq(b8.save())
b8.clipRRect(B.mR(e),$.my(),!0)
b8.translate(-12,-25)
K.Mn(b9,D.fwN,c1,!1,b6,b6)
b8.restore()
d=A.h.F(c1*0.12,1)
b8=B.bv(D.fpK,A.hq)
s=B.L()
s.r=A.ba.gp(0)
b9.ap(b8,s)
s=B.L()
s.r=A.be.gp(0)
b9.aG(new B.a1(-10,14.5,-10+20*d,16.9),s)
c2.$5(b9,"\u26a1"+A.h.R(d*100)+"%",D.eC8,A.c,6)}else{b8=B.L()
b8.r=D.wA.gp(0)
b9.ap(e,b8)}b8=B.bv(D.fqQ,D.eNh)
s=B.L()
s.r=A.w.gp(0)
b9.ap(b8,s)
return!0
case"router":l=B.bv(D.fqr,A.oY)
$.T()
b8=B.L()
b8.san(D.caT.aC(0,new B.a1(l.a,l.b,l.c,l.d)))
b9.ap(l,b8)
for(a0=0;a0<2;++a0){a1=F.TG[a0]
b8=a1<0?-4:4
s=new B.ar(A.U,A.T,A.W,A.X,A.V)
s.r=A.cq.gp(0)
s.c=4
s.d=A.bF
b9.ag(new B.k(a1,-4),new B.k(a1+b8,-28),s)}for(u=0;u<4;++u){if(b7)a2=A.n.F(A.h.bb(c1*(3+u*1.3)),2)===0||u===0
else a2=!1
b8=new B.ar(A.U,A.T,A.W,A.X,A.V)
b8.r=(a2?A.bn:A.aM).gp(0)
b9.O(new B.k(-15+u*10,11),2.6,b8)}if(b7)for(b8=c1*10,u=1;u<=3;++u){s=B.c0(H.vD,8+u*6+A.h.F(b8,6))
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.b=A.ab
r.c=1.8
r.r=A.fz.j(0.9-u*0.2).gp(0)
b9.cT(s,-2.3,1.5,!1,r)}return!0
case"siren":a3=b7?(Math.sin(c1*14)+1)/2:0
b8=B.bv(D.fq7,A.h8)
s=$.T()
r=B.L()
r.r=A.cS.gp(0)
b9.ap(b8,r)
if(b7){b8=B.L()
b8.r=A.aA.j(0.5*a3).gp(0)
b8.y=A.CW
b9.O(A.vC,34,b8)}a4=new B.aG(s.r,A.ai,b6,b6,B.a([],x.v))
a4.E(new B.b0(-16,12))
a4.E(new B.aq(-16,-2))
a4.E(new B.cs(0,-30,16,-2))
a4.E(new B.aq(16,12))
a4.E(new B.by())
b8=B.L()
b8.r=B.ap(A.eF,D.bly,a3).gp(0)
b9.ae(a4,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.4
b8.r=A.bV.gp(0)
b9.ae(a4,b8)
if(b7){b8=b9.c
J.bq(b8.save())
b8.translate(0,-2)
b9.jL(0,c1*7)
s=B.L()
s.r=A.c.j(0.7).gp(0)
s.c=3
b9.ag(A.J,H.a9y,s)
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
q.san(D.c92.aC(0,D.fqj))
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
for(a0=0;a0<2;++a0){a1=F.aEf[a0]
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
r.san(D.ca4.aC(0,D.fq6))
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
if(b7){s=B.ap(A.cR,A.ux,(Math.sin(c1*6)+1)/2)
s.toString}else s=A.cS
b8.r=s.gp(0)
b9.aG(D.fq5,b8)
if(b7){b8=B.L()
b8.r=A.cR.j(0.3).gp(0)
b8.y=A.mX
b9.O(A.a9v,24,b8)
for(b8=c1*0.9,u=0;u<4;++u){a6=A.h.F(b8+u*0.25,1)
s=Math.sin(a6*9+u)
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.r=A.c.j(0.6*(1-a6)).gp(0)
b9.O(new B.k(30+s*4,-26-a6*26),3+a6*5,r)}}b8=B.L()
b8.r=A.aD.gp(0)
b9.O(D.ezo,3,b8)
return!0
case"lamp":if(b7){u=A.h.D(0.4+0.12*(Math.abs(c0.dy)-3),0.4,1)
b8=new B.aG($.T().r,A.ai,b6,b6,B.a([],x.v))
b8.E(new B.b0(-10,-14))
b8.E(new B.aq(-30,24))
b8.E(new B.aq(10,24))
b8.E(new B.aq(8,-14))
b8.E(new B.by())
s=B.L()
s.r=A.eM.j(0.28*u).gp(0)
b9.ae(b8,s)
s=B.L()
s.r=A.eM.j(0.5*u).gp(0)
s.y=Y.Ph
b9.O(D.eDs,24,s)}b8=B.bv(D.fqJ,A.h8)
s=$.T()
r=B.L()
r.r=A.cS.gp(0)
b9.ap(b8,r)
r=B.L()
r.r=A.cV.gp(0)
r.c=3
r.d=A.bF
b9.ag(D.ezE,D.aNI,r)
r=B.L()
r.r=A.cV.gp(0)
r.c=3
r.d=A.bF
b9.ag(D.aNI,D.eDt,r)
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
b9.O(D.eDw,4,b8)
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
b1.r=D.a5Y[u].j(0.6).gp(0)
b1.y=A.HA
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
if(b0)p=D.a5Y[u]
else{p=B.ap(D.a5Y[u],A.w,0.65)
p.toString}q.r=p.gp(0)
b9.ae(b2,q)}return!0}return C.ivX(b9,c0,c1,c2)},
h6:function h6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hii(d){var w=D.mp.h(0,d)
return(w==null?null:w.b)===D.AR},
ixb(d,e,f){return B.a8(d,!1).cf(B.vp(null,!1,!0,!0,new C.h3c(e,f),A.f_,null,A.pw,new C.h3d(),x.H))},
Kl:function Kl(d,e){this.a=d
this.b=e},
mo:function mo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h3c:function h3c(d,e){this.a=d
this.b=e},
h3d:function h3d(){},
Wp:function Wp(d,e,f){this.c=d
this.d=e
this.a=f},
aFv:function aFv(d,e,f){var _=this
_.d=$
_.e=null
_.r=_.f=!1
_.w=-99
_.x=d
_.z=_.y=0
_.bv$=e
_.ab$=f
_.c=_.a=null},
dXw:function dXw(d,e){this.a=d
this.b=e},
dXx:function dXx(d,e,f){this.a=d
this.b=e
this.c=f},
dXH:function dXH(d,e,f){this.a=d
this.b=e
this.c=f},
dXv:function dXv(d,e){this.a=d
this.b=e},
dXu:function dXu(d,e){this.a=d
this.b=e},
dXI:function dXI(d,e){this.a=d
this.b=e},
dXJ:function dXJ(d){this.a=d},
dXo:function dXo(d,e){this.a=d
this.b=e},
dXn:function dXn(d,e){this.a=d
this.b=e},
dXm:function dXm(d){this.a=d},
dXF:function dXF(){},
dXB:function dXB(d){this.a=d},
dXC:function dXC(d){this.a=d},
dXD:function dXD(d){this.a=d},
dXE:function dXE(d){this.a=d},
dXK:function dXK(d){this.a=d},
dXA:function dXA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dXy:function dXy(){},
dXz:function dXz(d){this.a=d},
dXG:function dXG(d,e){this.a=d
this.b=e},
dXt:function dXt(d,e){this.a=d
this.b=e},
dXr:function dXr(d){this.a=d},
dXs:function dXs(d){this.a=d},
dXl:function dXl(d){this.a=d},
dXq:function dXq(d,e,f){this.a=d
this.b=e
this.c=f},
dXp:function dXp(d){this.a=d},
byt:function byt(d,e,f){this.b=d
this.c=e
this.a=f},
agk:function agk(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
aNW:function aNW(){},
a2C(d,e,f,g,h,i){return new C.bxf(d,e,f,g,h,i)},
bxf:function bxf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ftQ:function ftQ(){},
ftR:function ftR(){},
ftS:function ftS(){},
ftT:function ftT(){},
ftU:function ftU(){},
ftV:function ftV(){},
ftW:function ftW(){},
ftX:function ftX(){},
a9W:function a9W(d){this.a=d},
cnM:function cnM(d){this.a=d},
cnN:function cnN(){},
cnL:function cnL(d,e){this.a=d
this.b=e},
cnK:function cnK(d){this.a=d},
Y0:function Y0(d){this.a=d},
aH6:function aH6(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.r=_.f=0
_.w=""
_.x=-1
_.hj$=f
_.ml$=g
_.fo$=h
_.hk$=i
_.bv$=j
_.ab$=k
_.c=_.a=null},
eUF:function eUF(d){this.a=d},
eUB:function eUB(d){this.a=d},
eUA:function eUA(d,e){this.a=d
this.b=e},
eUD:function eUD(d,e){this.a=d
this.b=e},
eUC:function eUC(d,e){this.a=d
this.b=e},
eUE:function eUE(d){this.a=d},
byF:function byF(d,e,f){this.b=d
this.c=e
this.a=f},
WN:function WN(d){this.a=d},
bmD:function bmD(d,e,f,g,h,i){var _=this
_.d=25
_.e=1500
_.f=!1
_.r=0
_.hj$=d
_.ml$=e
_.fo$=f
_.hk$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
e3T:function e3T(){},
e3U:function e3U(){},
e3O:function e3O(d,e){this.a=d
this.b=e},
e3Q:function e3Q(d,e){this.a=d
this.b=e},
e3R:function e3R(d){this.a=d},
e3P:function e3P(d){this.a=d},
e3S:function e3S(d){this.a=d},
btl:function btl(d,e,f){this.b=d
this.c=e
this.a=f},
VY:function VY(d){this.a=d},
bmc:function bmc(d,e,f,g,h,i){var _=this
_.d="Calm"
_.e=!1
_.f=0
_.r=-1
_.w=0
_.hj$=d
_.ml$=e
_.fo$=f
_.hk$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
dOQ:function dOQ(){},
dOR:function dOR(){},
dOL:function dOL(){},
dOO:function dOO(d,e){this.a=d
this.b=e},
dON:function dON(d,e){this.a=d
this.b=e},
dOP:function dOP(d){this.a=d},
dOM:function dOM(d){this.a=d},
aKC:function aKC(d,e,f){this.a=d
this.b=e
this.c=f},
WE:function WE(d){this.a=d},
bmu:function bmu(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=6
_.w=!1
_.x=g
_.c=_.a=null},
e_F:function e_F(d,e){this.a=d
this.b=e},
e_G:function e_G(d){this.a=d},
e_E:function e_E(d,e){this.a=d
this.b=e},
e_H:function e_H(d){this.a=d},
e_D:function e_D(d,e){this.a=d
this.b=e},
e_I:function e_I(d){this.a=d},
e_C:function e_C(d,e){this.a=d
this.b=e},
e_J:function e_J(d,e){this.a=d
this.b=e},
e_B:function e_B(d,e){this.a=d
this.b=e},
e_K:function e_K(d){this.a=d},
e_A:function e_A(d,e){this.a=d
this.b=e},
e_L:function e_L(d){this.a=d},
e_z:function e_z(d){this.a=d},
e_M:function e_M(d){this.a=d},
e_y:function e_y(d){this.a=d},
e_N:function e_N(d){this.a=d},
e_O:function e_O(d){this.a=d},
e_x:function e_x(d){this.a=d},
bou:function bou(d,e,f){this.b=d
this.c=e
this.a=f},
Xo:function Xo(d){this.a=d},
aGm:function aGm(d,e){var _=this
_.d=6
_.e=$
_.f=d
_.r=e
_.w=0
_.x=!1
_.c=_.a=null},
eom:function eom(d,e){this.a=d
this.b=e},
eon:function eon(d,e,f){this.a=d
this.b=e
this.c=f},
eol:function eol(d,e,f){this.a=d
this.b=e
this.c=f},
eoo:function eoo(d){this.a=d},
eok:function eok(d){this.a=d},
eos:function eos(d){this.a=d},
eor:function eor(d,e){this.a=d
this.b=e},
eoq:function eoq(d,e){this.a=d
this.b=e},
eot:function eot(d,e){this.a=d
this.b=e},
eop:function eop(d,e){this.a=d
this.b=e},
eou:function eou(d){this.a=d},
XA:function XA(d){this.a=d},
aGK:function aGK(d){var _=this
_.d=d
_.e=0
_.f=-1
_.w=_.r=!1
_.x=0
_.y="Press Start"
_.c=_.a=null},
eBu:function eBu(d){this.a=d},
eBv:function eBv(d){this.a=d},
eBs:function eBs(d,e){this.a=d
this.b=e},
eBt:function eBt(d){this.a=d},
eBr:function eBr(d){this.a=d},
eBw:function eBw(d){this.a=d},
eBx:function eBx(d){this.a=d},
eBy:function eBy(d){this.a=d},
eBz:function eBz(d,e){this.a=d
this.b=e},
XS:function XS(d){this.a=d},
bnI:function bnI(d){var _=this
_.d=d
_.e=10
_.f=2
_.r=!1
_.c=_.a=null},
eQ1:function eQ1(){},
eQa:function eQa(){},
eQ6:function eQ6(d){this.a=d},
eQ5:function eQ5(){},
eQ7:function eQ7(d,e){this.a=d
this.b=e},
eQ4:function eQ4(d,e){this.a=d
this.b=e},
eQ8:function eQ8(d){this.a=d},
eQ3:function eQ3(d,e){this.a=d
this.b=e},
eQ9:function eQ9(d){this.a=d},
eQ2:function eQ2(d){this.a=d},
Xn:function Xn(d){this.a=d},
bnb:function bnb(d,e,f,g,h,i,j,k){var _=this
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
_.ml$=g
_.fo$=h
_.hk$=i
_.bv$=j
_.ab$=k
_.c=_.a=null},
en1:function en1(){},
en2:function en2(){},
emV:function emV(d){this.a=d},
emU:function emU(d){this.a=d},
emW:function emW(d){this.a=d},
emT:function emT(d){this.a=d},
emX:function emX(d){this.a=d},
emS:function emS(d){this.a=d},
emY:function emY(d,e){this.a=d
this.b=e},
emR:function emR(d,e){this.a=d
this.b=e},
emZ:function emZ(d){this.a=d},
emQ:function emQ(d,e){this.a=d
this.b=e},
en_:function en_(d){this.a=d},
emP:function emP(d,e){this.a=d
this.b=e},
en0:function en0(d){this.a=d},
emO:function emO(d,e){this.a=d
this.b=e},
bg5:function bg5(d,e,f){this.c=d
this.d=e
this.a=f},
aNI:function aNI(){},
bAn:function bAn(){},
aO1:function aO1(){},
bAt:function bAt(){},
aOp:function aOp(){},
bAA:function bAA(){},
aOR:function aOR(){},
bAK:function bAK(){},
JR(d,e,f,g){var w,v,u,t,s,r,q,p=$.au2
if(p==="music"||p==="space"){for(p=e.length,w=0;w<e.length;e.length===p||(0,B.H)(e),++w)E.mJ(d,e[w],f,g)
return}for(p=B.cF(e,0,B.ds(4,"count",x.S),B.U(e).c),v=p.$ti,p=new B.bN(p,p.gI(0),v.k("bN<ak.E>")),u=x.H,v=v.k("ak.E"),t=0;p.A();t=r){s=p.d
if(s==null)s=v.a(s)
r=t+1
q=t*70
if(q===0)E.mJ(d,s,f,g)
else B.bP(new B.bl(1000*q),new C.cnI(d,s,f,g),u)}},
cl2(d){return C.i0l(d)},
i0l(d){var w=0,v=B.j(x.P),u,t=2,s=[],r,q,p,o,n,m,l
var $async$cl2=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.aB(),$async$cl2)
case 7:r=f
q=B.b_(J.t(r.a,"ngmy_play_progress_v1_"+d))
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
return B.i($async$cl2,v)},
b3E(d,e){return C.i0m(d,e)},
i0m(d,e){var w=0,v=B.j(x.H),u=1,t=[],s,r,q
var $async$b3E=B.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$b3E)
case 6:s=g
w=7
return B.b(s.aE("String","ngmy_play_progress_v1_"+d,A.S.au(e,null)),$async$b3E)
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
return B.i($async$b3E,v)},
cnI:function cnI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
im5(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=B.S(x.Y,x.S)
for(w=d.a,v=0;v<w.length;++v)l.n(0,w[v],v)
u=B.a([],x.B)
for(t=w.length,s=x.N,r=x.K,q=0;q<w.length;w.length===t||(0,B.H)(w),++q){p=w[q]
u.push(B.J(["k",p.b,"x",B.LX(A.h.a7(p.c,4)),"y",B.LX(A.h.a7(p.d,4)),"v",p.e,"l",B.LX(A.h.a7(p.f,3)),"o",p.r,"on",p.w,"b",p.x,"bw",p.ay,"c",B.LX(A.h.a7(p.as,3)),"ch",p.at,"vc",B.LX(A.h.a7(p.z,3)),"s",B.LX(A.h.a7(p.ch,2))],s,r))}w=B.a([],x.U)
for(t=d.b,o=t.length,n=x.bN,q=0;q<t.length;t.length===o||(0,B.H)(t),++q){m=t[q]
w.push(B.a([l.h(0,m.a),m.b,l.h(0,m.c),m.d],n))}l=B.A(f,B.a0(f).k("ck.E"))
A.d.fA(l)
return A.S.au(B.J(["parts",u,"wires",w,"challenge",e,"done",l],s,r),null)},
iwk(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null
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
e=B.b_(J.t(t,"k"))
s=e==null?"":e
if(!$.qS().am(0,s)){J.bR(v,null)
continue}d=s
a0=B.aT(J.t(t,"x"))
if(a0==null)a0=0.5
a1=B.aT(J.t(t,"y"))
if(a1==null)a1=0.5
a2="p"+a6.c++
a3=new C.u4(a2,d,a0,a1)
a3.asK(a2,d,a0,a1)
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
d=B.kx(J.t(t,"on"))
if(d==null)d=r.w
r.w=d
d=B.kx(J.t(t,"b"))
r.x=d===!0
d=B.b_(J.t(t,"bw"))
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
J.bR(v,r)}i=g.a(J.t(w,"wires"))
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
if(m!=null&&l!=null)a6.amB(m,A.h.M(B.d2(J.t(p,1))),l,A.h.M(B.d2(J.t(p,3))))}i=B.aT(J.t(w,"challenge"))
i=A.h.M(i==null?0:i)
k=B.aS(x.S)
h=g.a(J.t(w,"done"))
h=J.aJ(h==null?A.bK:h)
while(h.A()){j=h.gN(h)
J.bR(k,A.h.M(B.d2(j)))}return new B.brs(i,k)}catch(a4){return a5}},
fLI(){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o,n
var $async$fLI=B.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=B
n=J
w=7
return B.b(B.aB(),$async$fLI)
case 7:r=o.b_(n.t(e.a,"ngmy_electronics_lab_v1"))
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
return B.i($async$fLI,v)},
bHb(d){return C.ixZ(d)},
ixZ(d){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$bHb=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=7
return B.b(B.aB(),$async$bHb)
case 7:w=6
return B.b(f.aE("String","ngmy_electronics_lab_v1",d),$async$bHb)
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
return B.i($async$bHb,v)},
fSu(d,e,f){var w=0,v=B.j(x.I),u,t,s,r,q,p
var $async$fSu=B.e(function(g,h){if(g===1)return B.f(h,v)
for(;;)switch(w){case 0:if(d.c===e&&d.d===f){u=d
w=1
break}$.T()
t=new B.px(new B.p7())
s=B.wb(t,null)
r=B.L()
r.r=A.c4.gp(0)
s.aG(new B.a1(0,0,e,f),r)
s.bgW(0,d,A.J,B.L())
q=t.nD()
w=3
return B.b(q.w1(e,f),$async$fSu)
case 3:p=h
q.t()
d.t()
u=p
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$fSu,v)}},D,H,At,Au,Av,A2,Aw,Ax
J=c[1]
B=c[0]
A=c[2]
V=c[150]
A7=c[191]
A3=c[131]
P=c[91]
A8=c[163]
A9=c[190]
T=c[186]
A4=c[189]
Aa=c[195]
A5=c[194]
U=c[185]
R=c[46]
W=c[181]
Ab=c[198]
Ac=c[177]
M=c[188]
Ad=c[146]
Ae=c[179]
Af=c[112]
X=c[113]
Ag=c[196]
Ah=c[93]
Ai=c[161]
Aj=c[81]
Y=c[183]
S=c[173]
Z=c[90]
Ak=c[96]
Al=c[97]
Am=c[154]
A_=c[169]
A0=c[187]
A1=c[199]
An=c[144]
E=c[33]
I=c[3]
G=c[44]
L=c[148]
Ao=c[142]
Ap=c[166]
Aq=c[192]
A6=c[201]
O=c[197]
Q=c[174]
Ar=c[200]
As=c[30]
K=c[32]
F=c[140]
N=c[138]
C=a.updateHolder(c[22],C)
D=c[182]
H=c[184]
At=c[110]
Au=c[126]
Av=c[70]
A2=c[193]
Aw=c[61]
Ax=c[109]
C.alQ.prototype={}
C.Xa.prototype={
S(){return new C.bn2(B.S(x.N,x.i),new B.aw(A.az,$.aA()),B.a([],x.X),B.a([],x.eZ),B.lV(0,null,null))}}
C.bn2.prototype={
gXB(){var w,v=this.d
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
break}s=$.aU.aB$.d.c
if(s!=null)s.iV()
p.bQ(0,A.cx)
t.l(new C.eja(t))
t.a.toString
p=t.gXB()
w=3
return B.b(C.bCF(C.i9q(q,C.ilR(p),o,t.ay)),$async$Qx)
case 3:s=e
r=s==null?null:J.iR(s)
if(r==null||r.length===0||A.a.Z(r,"{"))r=C.inl(q,p,o)
if(t.c==null){w=1
break}t.l(new C.ejb(t,o,r))
$.aU.ry$.push(new C.ejc(t))
case 1:return B.h(u,v)}})
return B.i($async$Qx,v)},
ZC(d){return this.c3d(d)},
aZ_(){return this.ZC(null)},
c3d(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$ZC=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:p={}
o=A.a.i(d==null?t.f.a.a:d)
if(o.length===0||t.x||t.y){w=1
break}s=$.aU.aB$.d.c
if(s!=null)s.iV()
t.f.sb7(0,o)
t.l(new C.ejn(t))
G.dH(500,"",160,-0.5,0.25,"square")
t.a.toString
n=p
m=C
w=3
return B.b(C.bCF(C.igV(o)),$async$ZC)
case 3:r=n.a=m.iw1(f)
p.b=""
if(r!=null&&!C.ilS(r.d)){p.a=null
p.b="The first idea did not make a complete loop, so I used a proven design."
s=null}else s=r
if(s==null)s=p.a=C.inm(o)
q=B.ah(y.f,!0,!1,!1,!1)
if(q.b.test(o.toLowerCase())&&s.e.length===0)p.a=new C.alQ(s.a,s.b,s.c,s.d,y.d,s.f)
if(t.c==null){w=1
break}t.l(new C.ejo(p,t))
t.c8O(p.a)
case 1:return B.h(u,v)}})
return B.i($async$ZC,v)},
c8O(d){var w,v,u,t,s,r,q,p,o,n,m=this,l={}
for(w=m.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
A.d.a6(w)
w=++m.as
v=m.gXB()
A.d.a6(v.a)
A.d.a6(v.b)
m.e.a6(0)
m.l(new C.ejj(m))
t=d.d
s=B.S(x.N,x.Y)
v=t.c
r=t.d
q=v.length+r.length+1
l.a=0
p=new C.ejh(m,w)
for(o=500,n=0;n<v.length;++n){p.$2(o,new C.ejk(l,m,v[n],s,n,q,d))
o+=650}o+=250
for(w=r.length,u=0;u<r.length;r.length===w||(0,B.H)(r),++u){p.$2(o,new C.ejl(l,m,s,r[u],q,d))
o+=520}p.$2(o+200,new C.ejm(m,d))},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.w,j=m.ay,i=j.length===0?200:260,h=A.bj.j(0.1),g=B.p(16),f=B.M(A.bj.j(0.35),A.r,1)
if(m.x)j=B.B(B.a([D.fyi,A.bc,B.E(B.c(m.Q,l,l,l,l,l,l,A.B2,l,l,l),1)],x.p),A.m,l,A.e,A.j,0,l,l)
else if(k==null)j=D.fYN
else{w=B.E(B.c(k.a,l,l,l,l,l,l,A.Ly,l,l,l),1)
v=x.p
w=B.a([B.B(B.a([w,B.c(k.f?"\ud83e\udd16 AI design":"\ud83d\udcda From the library",l,l,l,l,l,l,D.fJ9,l,l,l)],v),A.m,l,A.e,A.j,0,l,l)],v)
u=m.Q
if(u.length!==0)w.push(new B.C(A.qR,B.c(u,l,l,l,l,l,l,D.fLY,l,l,l),l))
w.push(A.cT)
w.push(B.c(k.b,l,l,l,l,l,l,A_.Fa,l,l,l))
u=k.e
if(u.length!==0){t=A.aW.j(0.12)
s=B.p(10)
w.push(B.r(l,B.c(u,l,l,l,l,l,l,D.fOy,l,l,l),A.f,l,l,new B.q(t,l,l,s,l,l,A.o),l,l,l,A.hh,A.ct,l,l,l))}w.push(A.ak)
for(u=k.c,r=0;r<u.length;++r){t=m.z
s=r<t
if(s)t="\u2705"
else t=r===t&&m.y?"\ud83d\udd27":"\u2b1c"
t=B.c(t,l,l,l,l,l,l,A.nd,l,l,l)
q=u[r]
s=s?A.c:A.aF
w.push(new B.C(A.H7,new B.c1(A.aK,A.e,A.j,A.B,l,A.p,l,0,B.a([t,A.b9,new B.bz(1,A.b7,B.c(q,l,l,l,l,l,l,new B.I(!0,s,l,l,l,l,12,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],v),l),l))}for(u=j.length,p=0;p<j.length;j.length===u||(0,B.H)(j),++p){o=j[p]
t=A.bj.j(0.3)
s=new B.aL(12,12)
s=B.r(l,B.c(o.a,l,l,l,l,l,l,A.Ws,l,l,l),A.f,l,l,new B.q(t,l,l,new B.bb(s,s,s,s),l,l,A.o),l,l,l,l,A.hi,l,l,l)
t=A.c.j(0.07)
q=new B.aL(12,12)
A.d.u(w,B.a([A.Q,new B.bJ(A.a8,l,l,s,l),A.at,B.r(l,B.c(o.b,l,l,l,l,l,l,D.fUb,l,l,l),A.f,l,l,new B.q(t,l,l,new B.bb(q,q,q,q),l,l,A.o),l,l,l,l,A.bX,l,l,l)],v))}if(m.ax)w.push(D.eEZ)
j=B.cf(B.x(w,A.B,l,A.e,A.j,0,A.p),A.t,m.ch,A.y,l,l,l,l,l,A.ah)}w=x.p
g=B.x(B.a([B.ajY(B.r(l,j,A.f,l,new B.aZ(0,1/0,0,i),new B.q(h,l,f,g,l,l,A.o),l,l,l,D.bEw,A.ek,l,l,1/0),A.b4,A.ig),B.E(C.hnb(m.gXB(),l,l,m.e),1)],w),A.m,l,A.e,A.j,0,A.p)
f=B.a([],w)
j=k!=null
if(j){i=m.at
i=B.a([new E.e_("Ask about it",i,new C.ejr(m),l,A.bj,l),new E.e_("Invent something new",!i,new C.ejs(m),l,A.bj,l)],w)
if(m.at)for(p=0;p<3;++p){n=D.dAl[p]
i.push(new E.e_(n,!1,new C.ejt(m,n),l,A.bj,l))}f.push(new E.fj(i,l,l))}if(!j||!m.at){i=B.a([],w)
for(p=0;p<8;++p){r=D.dgy[p]
i.push(new E.e_(r,!1,new C.eju(m,r),l,A.bj,l))}f.push(new E.fj(i,l,l))}i=m.at&&j?"Ask a question about it\u2026":"I want to make\u2026"
h=A.c.j(0.07)
i=B.E(B.aQ(l,A.M,!1,l,!0,A.t,l,B.aR(),m.f,l,l,l,l,l,2,B.bC(l,new B.b7(4,B.p(16),A.a1),l,A.fm,l,l,l,l,!0,l,l,l,l,l,l,h,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,A.jl,i,l,l,l,l,l,!0,l,l,l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l),A.y,!0,l,!0,l,!1,l,A.am,l,l,l,l,l,l,l,l,l,1,l,l,!1,"\u2022",l,l,l,new C.ejv(m,k),l,!1,l,l,!1,l,!0,l,A.ag,l,l,l,l,l,l,l,l,l,l,l,A.dp,!0,A.a9,l,A.as,l,A.Wh,l,l),1)
h=m.at
v=h&&j?D.bUv:A.e7
j=h&&j?"Ask":"Invent"
f.push(B.B(B.a([i,A.aa,new E.fK(v,j,new C.ejw(m,k),A.bj,l)],w),A.m,l,A.e,A.j,0,l,l))
return E.lW(A.bj,A.f9,'Type what you want to make, in your own words: "a radio that works without a battery", "a fan powered by wind", "a night light". The AI works out which parts you need, then you watch them being put on the board and wired up, one by one. When it is built it runs for real, so tap the parts to see how they work and change them.\n\nThe AI is honest about physics: nobody can make free energy from nothing, but it can show you how to make electricity from sunlight, wind or your own hands instead of a battery.\n\nYou can add or remove parts yourself afterwards. If the AI is not reachable the app uses its own library of designs.',g,"AI INVENTOR",B.x(f,A.m,l,A.e,A.O,0,A.p))}}
C.H6.prototype={}
C.vz.prototype={}
C.Xv.prototype={
S(){return new C.aGB(A.J,A.J,A.aw,B.aS(x.S),$,A.bA,0,B.a([],x.X),null,null)}}
C.aGB.prototype={
gb_l(){var w,v,u,t=this,s=D.IW[t.cx],r=D.TH[t.cy],q=D.DT[t.db],p=B.a([],x.n)
for(w=t.dx,w=B.e3(w,w.r,B.a0(w).c),v=w.$ti.c;w.A();){u=w.d
p.push(D.aCt[u==null?v.a(u):u].c)}return 0.8+s.c+r.c+q.c+A.d.cL(p,0,new C.evA())},
ga4j(){return D.IW[this.cx].d/this.gb_l()},
gaRl(){return 0.1*(D.IW[this.cx].d/0.9)/D.TH[this.cy].d},
a1(){this.a3()
this.mx()
C.cl2("rocket_lander").bF(new C.evU(this),x.k)},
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
mP(d){var w,v,u,t,s,r,q,p,o,n,m=this
m.CW+=d
if(m.as!=="flying"){m.l(new C.evV())
return}w=D.tv[m.d]
if(m.y)m.w=m.w-d*2.2
if(m.z)m.w=m.w+d*2.2
m.w=A.h.D(m.w,-1.2,1.2)
if(m.dx.q(0,1)&&!m.y&&!m.z)m.w=m.w*Math.max(0,1-d*2.5)
v=new B.k(0,w.b/9.81*0.28)
if(m.Q&&m.x>0){u=m.ga4j()
v=v.X(0,new B.k(Math.sin(m.w)*u,-Math.cos(m.w)*u))
m.x=Math.max(0,m.x-d*m.gaRl())}if(m.dy){t=m.r
v=v.av(0,t.aD(0,t.gcC()*6*D.aEx[m.d]))}t=m.r=m.r.X(0,v.aD(0,d))
s=m.f=m.f.X(0,t.aD(0,d))
r=s.a
if(r<0.02||r>0.98){m.r=new B.k(-t.a*0.4,t.b)
t=new B.k(A.h.D(r,0.02,0.98),m.f.b)
m.f=t}else t=s
if(t.b<0.02)t=m.f=new B.k(t.a,0.02)
if(t.b>=0.86){q=Math.abs(t.a-m.ax)<m.ay/2
t=m.r
s=t.b
r=m.db
p=D.DT[r].d
o=!1
if(s<p)if(Math.abs(t.a)<0.08){t=m.w
n=r===2?0.5:0.3
n=Math.abs(t)<n
o=n}if(q&&o){m.as="landed"
t=m.d+1
s=m.e
if(t>s&&t<7)m.e=t
else t=s
C.b3E("rocket_lander",B.J(["unlocked",t],x.N,x.z))
C.JR("bell",B.a([0,4,7,12],x.t),600,0.45)}else{m.as="crashed"
if(!q)t="You missed the landing pad."
else if(s>=p)if(m.ga4j()/(D.tv[m.d].b/9.81*0.28)<1)t="Too fast, and with a thrust-to-weight ratio of "+A.h.a7(m.ga4j()/(D.tv[m.d].b/9.81*0.28),2)+" this rocket can never hover here. Build with a bigger engine or less weight."
else t=m.x<=0?"You ran out of fuel. A bigger tank carries more, but weighs more.":"Too fast! Start the engine earlier to slow down."
else{t=m.w
s=r===2?0.5:0.3
t=Math.abs(t)>=s?"Not upright. Level out before you land.":"Sideways drift was too big."}m.at=t
G.dH(80,"",500,0,0.6,"noise")
B.fX()}}if(m.Q&&m.x>0&&A.n.F(A.h.bb(m.CW*20),2)===0)G.dH(90,"",70,0,0.12,"noise")
m.l(new C.evW())},
ahN(d,e,f,g,h){var w,v=null,u=B.c(d,v,v,v,v,v,v,D.fLr,v,v,v),t=x.p,s=B.a([],t)
for(w=0;w<3;++w)s.push(new E.e_(e[w].a,f.$1(w),new C.evC(this,g,w),v,h,v))
return new B.C(A.f6,B.x(B.a([u,A.cT,B.bY(A.bE,s,A.bp,v,6,6)],t),A.B,v,A.e,A.j,0,A.p),v)},
bIa(d){var w,v,u,t,s=this,r=null,q=s.ga4j()/(D.tv[s.d].b/9.81*0.28)>=1,p=A.h.R(1/s.gaRl()),o=D.aEx[s.d],n=B.p(24),m=d.c,l=B.M(m.j(0.6),A.r,1)
m=B.a([B.c("Build a rocket for "+d.a,r,r,r,r,r,r,B.n(r,r,m,r,r,r,r,r,r,r,r,19,r,r,A.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A.at,B.c(d.d+" Gravity here: "+B.v(d.b)+" m/s\xb2.",r,r,r,r,r,r,F.acm,r,r,r),A.Y,s.ahN("ENGINE: "+D.IW[s.cx].b,D.IW,new C.evr(s),new C.evs(s),A.cR),s.ahN("FUEL TANK: "+D.TH[s.cy].b,D.TH,new C.evt(s),new C.evu(s),A.be),s.ahN("LANDING GEAR: "+D.DT[s.db].b,D.DT,new C.evv(s),new C.evw(s),A.aI),s.ahN("EXTRAS (tap to add)",D.aCt,new C.evx(s),new C.evy(s),A.bj)],x.p)
if(s.dx.q(0,2)&&!(o>0))m.push(D.hg8)
o=(q?A.be:A.c7).j(0.14)
w=B.p(12)
v=A.h.a7(s.gb_l(),2)
u=A.h.a7(s.ga4j()/(D.tv[s.d].b/9.81*0.28),2)
t=q?"\u2714 the engine can beat gravity and slow you down":"\u2716 under 1: the engine is too weak to hold the rocket up here!"
m.push(B.r(r,B.c("Weight (mass): "+v+"\nThrust-to-weight ratio: "+u+" "+t+"\nFuel lasts about "+p+" seconds of burning.\nSafe landing speed: "+A.h.R(D.DT[s.db].d*100)+".",r,r,r,r,r,r,D.fM6,r,r,r),A.f,r,r,new B.q(o,r,r,w,r,r,A.o),r,r,r,A.hh,A.bX,r,r,r))
m.push(A.Y)
m.push(new B.bJ(A.A,r,r,new E.fK(A.pQ,"Launch",new C.evz(s),A.be,r),r))
return B.at(B.r(r,B.cf(B.x(m,A.B,r,A.e,A.O,0,A.p),A.t,r,A.y,r,r,A.bR,r,r,A.ah),A.f,r,A.lY,new B.q(D.buk,r,l,n,r,r,A.o),r,r,r,A.bX,r,r,r,r),r,r,r)},
b0x(d,e,f,g){var w=null,v=f?A.cR:A.c.j(0.1),u=B.p(18),t=B.M(A.aY,A.r,1)
return B.n3(A.iM,B.r(w,B.W(d,A.c,w,w,w,30),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,62,w,w,w,w,w,g),w,new C.evo(e),new C.evp(e),w,w,w,w,new C.evq(e))},
b0w(d,e,f){return this.b0x(d,e,f,74)},
C(d){var w,v,u,t,s=this,r=null,q=B.ch(new C.evN(s,D.tv[s.d])),p=x.p,o=B.a([],p)
for(w=0;w<7;++w){v=w<=s.e?D.tv[w].a:"\ud83d\udd12"
o.push(new E.e_(v,s.d===w,new C.evO(s,w),r,D.tv[w].c,r))}v=B.a([s.b0w(F.as6,new C.evP(s),s.y),A.bc,s.b0x(A.zD,new C.evQ(s),s.Q,130),A.bc,s.b0w(A.QD,new C.evR(s),s.z)],p)
if(s.dx.q(0,2)){u=s.dy?A.aI:A.c.j(0.1)
t=B.p(18)
A.d.u(v,B.a([A.bc,B.ax(r,B.r(r,D.bYS,A.f,r,r,new B.q(u,r,B.M(A.aY,A.r,1),t,r,r,A.o),r,62,r,r,r,r,r,62),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.evS(s),r,r,r,r,r,r,!1,A.a3)],p))}return E.lW(A.cR,A.f9,"First BUILD your rocket: pick an engine, a fuel tank, landing gear and extras. Everything has weight, and a heavy rocket needs a strong engine. The key number is the thrust-to-weight ratio: it must be above 1 or the engine cannot slow you down. Heavy worlds like Jupiter need a big engine; on the Moon a small one is enough. A parachute only works where there is air.\n\nThen land your rocket softly on the green pad. Gravity pulls you down all the time. Press and hold THRUST to fire the engine and slow your fall (it uses fuel). Press the left and right buttons to tilt the rocket, then thrust to move sideways.\n\nTo land safely you must be on the pad, going slowly, and standing upright.\n\nEach world has different gravity: start on the Moon where it is gentle, and unlock harder worlds all the way to Jupiter, where gravity is 15 times stronger than on the Moon.",q,"ROCKET LANDER",B.x(B.a([new E.fj(o,"WORLD",r),B.B(v,A.m,r,A.bb,A.j,0,r,r)],p),A.m,r,A.e,A.O,0,A.p))}}
C.bk_.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=D.tv[m.d],k=a1.a,j=a1.b,i=0+k,h=0+j,g=$.T(),f=B.L(),e=l.c,d=B.ap(I.a0c,e,0.25)
d.toString
f.san(new B.ab(A.aZ,A.b1,A.x,B.a([F.aiy,d],x.O),n,n).aC(0,new B.a1(0,0,i,h)))
a0.aG(new B.a1(0,0,i,h),f)
w=new B.e6()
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
s=new B.e6()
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
m.y=Y.Ph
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
k.san(F.auT.aC(0,D.fpU))
a0.ae(o,k)
k=B.L()
k.r=A.aI.gp(0)
a0.O(H.vD,5,k)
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
aH(d){return!0}}
C.aOy.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bAD.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bAa()}}
C.aUP.prototype={}
C.a55.prototype={}
C.bcX.prototype={}
C.VX.prototype={
S(){var w=new Float32Array(0),v=new Float32Array(0),u=new Float32Array(0),t=new Float32Array(0),s=new Float32Array(0),r=new Int32Array(0),q=new Int32Array(0),p=B.ey(["skin"],x.N),o=new Float32Array(0)
return new C.aF9(w,v,u,t,s,r,q,new B.cA(null,x.A),p,D.MA,D.MA,A.aw,A.d6,o,new Int32Array(0),$,A.bA,0,B.a([],x.X),null,null)}}
C.aF9.prototype={
a1(){var w=this
w.a3()
w.mx()
w.as=new C.c7T(w.gcib())
new C.dOJ(w).$0()
return},
t(){var w,v=this.as
if(v!=null){w=v.d
if(w!=null)w.a5(0)
v.d=null}this.bzi()},
cic(d){var w,v=this
if(v.c==null)return
w=J.a2(d)
switch(w.h(d,"ngmyBody")){case"ready":w=v.as
if(w!=null)w.fl(0,B.J(["t","init","data",$.hxm],x.N,x.z))
v.at=!0
v.ay=""
v.aBo()
break
case"parts":v.l(new C.dOj(v))
break
case"pick":v.l(new C.dOk(v,d))
break
case"shot":v.ajB(B.v(w.h(d,"data")))
break
case"error":$.am.$1("[body viewer] "+B.v(w.h(d,"text")))
if(v.c!=null&&!v.ax)v.l(new C.dOl(v))
break}},
aBo(){var w,v,u,t,s,r,q=this
if(!q.at)return
w=D.aAi[q.cx]
v=new C.dOm()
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
ajB(d){return this.cza(d)},
cza(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$ajB=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
r=A.cN.aM(A.a.aX(d,A.a.cd(d,",")+1))
w=6
return B.b(B.axr(B.a([B.cHC(r,"image/png","body.png")],x.fH),null,"Made in NGMY Core Protocol"),$async$ajB)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
p=s.c
if(p!=null)p.L(x.q).f.T(I.aWn)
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
mP(d){var w,v=this
if(v.d==null)return
w=(v.k3+=d)*v.k4/60
if(v.ok&&v.ch.q(0,"organ")&&A.h.bb(w)!==A.h.bb(v.p1)){E.XU("kick",0,0.4)
v.Vd(170,new C.dOK())}v.p1=w
return},
afg(d){var w,v,u,t,s=this
s.l(new C.dOn(s,d))
if(d==null){s.fy=D.MA
s.fr=1
w=s.as
if(w!=null)w.fl(0,B.J(["t","focus","group",null],x.N,x.z))
return}w=s.d.e
v=B.U(w).k("X<1>")
u=B.A(new B.X(w,new C.dOo(d),v),v.k("K.E"))
t=A.d.gH(u).b
if(t!=="skin"&&!s.ch.q(0,t)){s.ch.K(0,t)
if(s.CW===2)s.CW=1}s.aBo()
w=s.as
if(w!=null)w.fl(0,B.J(["t","focus","group",d],x.N,x.z))
s.id=0
s.cBG(t,d)
return},
cBG(d,e){var w,v="noise"
switch(d){case"organ":if(e==="Heart"){E.XU("kick",0,0.8)
this.Vd(260,new C.dOp())}else if(e==="Lungs"||e==="Windpipe"||e==="Diaphragm")G.dH(420,"",420,-0.5,0.28,v)
else if(e==="Brain"||e==="Spinal cord")for(w=0;w<4;++w)this.Vd(w*70,new C.dOq(this))
else if(A.a.q(e,"intestine")||e==="Stomach")G.dH(110,"",360,0.7,0.3,"saw")
else E.hcp("organic",6+A.n.F(e.length,8),200,0.6)
break
case"bone":G.dH(210+e.length*4,"",80,0.6,0.55,"tri")
G.dH(2400,"",20,0,0.3,v)
break
case"muscle":G.dH(70,"",150,1,0.6,"sine")
break
case"vessel":G.dH(300,"",380,0.4,0.22,v)
E.XU("kick",0,0.3)
break
default:E.hcp("organic",2+A.n.F(e.length,6),200,0.4)}},
cGh(d){this.l(new C.dOs(this,d))},
b0Q(){var w,v,u,t,s,r,q,p=this,o=B.aS(x.N)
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
u.l(new C.dOg(u,w,d))
v=x.t
C.JR("bell",w?B.a([0,4,7,12],v):B.a([0,1],v),600,0.45)
if(w)u.Vd(1100,new C.dOh(u))
return}if(d==null){if(u.cy!=null)u.afg(null)
return}u.afg(d)},
c2w(d,e){var w,v=this,u=null,t=B.p(18),s=B.M(A.cb.j(0.5),A.r,1)
if(v.p2){w=v.p3
w=B.c(w==null?"Turn the quiz off and on to start":"Find the "+w.toLowerCase()+"   \xb7   score "+v.p4+"\n"+v.R8,u,u,u,u,u,u,D.fHv,u,u,u)}else if(d==null||e==null)w=D.fWe
else{w=x.p
w=B.B(B.a([B.E(B.x(B.a([B.c(d+"  \xb7  "+e.a,u,u,u,u,u,u,A.hs,u,u,u),A.cT,B.c(e.b,u,u,u,u,u,u,A_.Fa,u,u,u)],w),A.B,u,A.e,A.O,0,A.p),1),B.aK(u,u,u,u,D.c0p,u,u,u,new C.dOi(v),u,u,u,u,"Back to the whole body",A.cy)],w),A.B,u,A.e,A.j,0,u,u)}return B.r(u,w,A.f,u,u,new B.q(I.Zr,u,s,t,u,u,A.o),u,u,u,u,U.ana,u,u,u)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:D.dMx.h(0,g)
i.aBo()
w=B.a([],x.s)
v=i.d
v=v==null?h:v.e
if(v==null)v=D.drQ
u=v.length
t=i.ch
s=0
for(;s<v.length;v.length===u||(0,B.H)(v),++s){r=v[s]
if(i.aAT(r))q=r.b==="skin"&&t.a!==0
else q=!0
if(q)continue
q=r.a
if(!A.d.q(w,q))w.push(q)}v=x.p
u=B.a([B.aK(h,h,h,h,I.oJ,h,h,h,new C.dOz(i),h,h,h,h,"Share",h)],v)
q=B.a([],v)
p=i.as
if((p==null?h:p.b!=null)===!0){p=p.b
q.push(p==null?A.bL:B.C3(h,A.oV,p))}p=i.ax
o=p?0:1
q.push(new B.du(p,B.xA(B.r(A.A,B.x(D.dBZ,A.m,h,A.e,A.O,0,A.p),A.f,h,h,D.b9j,h,h,D.hJ8,h,h,h,h,h),A.b4,A.nA,o),h))
q=B.x(B.a([B.E(new B.an(A.a0,h,A.b_,A.t,q,h),1),new B.C(F.amQ,i.c2w(g,f),h)],v),A.m,h,A.e,A.j,0,A.p)
p=B.a([],v)
for(s=0;s<5;++s){n=D.dii[s]
o=n.a
m=o==="skin"
if(m){l=i.CW
if(l===2)l="Skin"
else l=l===1?"Skin (see-through)":"Skin off"}else l=n.b
o=m?i.CW>0:t.q(0,o)
p.push(new E.e_(l,o,new C.dOA(i,n),n.c,A.cb,h))}p=B.a([new E.fj(p,h,h)],v)
if(!i.p2&&w.length!==0){o=B.a([],v)
for(m=w.length,s=0;s<w.length;w.length===m||(0,B.H)(w),++s){k=w[s]
o.push(new E.e_(k,k===i.cy,new C.dOB(i,k),h,A.aW,h))}p.push(new E.fj(o,"FIND",h))}if(t.q(0,"organ")){o=i.k4
p.push(E.j6(A.c7,""+A.h.R(o)+" beats/min","Heart rate",180,40,new C.dOC(i),o))}if(i.CW>0&&t.a===0){o=B.a([],v)
for(j=0;j<5;++j)o.push(new E.Gi(D.aAi[j],i.cx===j,new C.dOD(i,j),!1,h))
p.push(new E.fj(o,"SKIN",h))}o=i.go
m=i.p2
l=m?"Quiz on":"Quiz"
v=B.a([new E.e_("Spin",o,new C.dOE(i),D.aqU,A.aI,h),new E.fK(A.nP,"Reset view",new C.dOF(i),A.c,h),new E.e_(l,m,new C.dOG(i),A.Ig,A.aW,h)],v)
if(t.q(0,"organ"))v.push(new E.e_("Heartbeat sound",i.ok,new C.dOH(i),T.nS,A.c7,h))
p.push(new E.fj(v,h,h))
return E.lW(A.cb,u,"A 3D human you can explore.\n\nDrag with one finger to turn the body all the way round. Pinch with two fingers to zoom in and out. Tap any part of the body to fly in close and read about it.\n\nUse the layer buttons to look inside: Skin, Muscles, Organs, Skeleton and Blood vessels. You can have several on at once. The skin turns see-through so you can see what is inside. Tap Skin again to make it solid or switch it off.\n\nReal 3D anatomy from BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International. The model is an adult male reference.\n\nThe list under the buttons names every part: tap a name to find it. In Organs you can watch the lungs breathe and the heart beat, and change the heart rate.\n\nTurn on Quiz and tap the part you are asked to find.",q,"BODY EXPLORER",B.x(p,A.m,h,A.e,A.O,0,A.p))}}
C.aNG.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.aNH.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzh()}}
C.c7T.prototype={
l_(d,e){var w,v,u,t=this
if(t.b!=null)return
w=B.aF(e,"</script","<\\/script")
v=$.hEx
$.hEx=v+1
u="ngmy-body-viewer-"+v
$.w7()
$.pq().oA(u,new C.c7U(t,'<!doctype html>\n<html><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">\n<style>\nhtml,body{margin:0;height:100%;overflow:hidden;background:#07080f;touch-action:none;-webkit-user-select:none;user-select:none}\ncanvas{display:block;width:100%;height:100%;outline:none}\n#msg{position:fixed;left:0;right:0;top:46%;text-align:center;color:#8a93a6;font:600 13px -apple-system,Roboto,sans-serif;letter-spacing:.4px}\n</style></head>\n<body><div id="msg">Loading the body\u2026</div>\n<script>'+w+"</script>\n<script>\n(function(){\n'use strict';\nfunction post(m){ try{ parent.postMessage(m,'*'); }catch(e){} }\nwindow.addEventListener('error',function(e){ post({ngmyBody:'error',text:String(e.message||e)}); });\nvar THREE=window.THREE;\nvar renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});\nrenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));\nrenderer.outputColorSpace=THREE.SRGBColorSpace;\nrenderer.toneMapping=THREE.ACESFilmicToneMapping;\nrenderer.toneMappingExposure=0.88;\nrenderer.setClearColor(0x07080f,1);\ndocument.body.appendChild(renderer.domElement);\n\nvar scene=new THREE.Scene();\nvar camera=new THREE.PerspectiveCamera(19.3,1,0.05,30);\n\n// A soft studio environment so glossy parts have something to reflect.\n(function(){\n  var env=new THREE.Scene();\n  var sky=new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,\n    vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',\n    fragmentShader:'varying vec3 p;void main(){vec3 top=vec3(.50,.58,.78),mid=vec3(.20,.22,.28),bot=vec3(.06,.05,.05);vec3 c=p.y>0.?mix(mid,top,pow(p.y,.7)):mix(mid,bot,-p.y);gl_FragColor=vec4(c,1.);}'}));\n  env.add(sky);\n  function box(w,h,x,y,z,k,col){\n    var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));\n    m.material.color.multiplyScalar(k); m.position.set(x,y,z); m.lookAt(0,0,0); env.add(m);\n  }\n  box(5,4,-5,3.5,5,7,new THREE.Color(1,.93,.85));   // warm key softbox\n  box(3,6,6,1,2,3.2,new THREE.Color(.7,.8,1));      // cool fill\n  box(6,1.2,0,6,-3,4,new THREE.Color(1,1,1));       // top back strip\n  var pm=new THREE.PMREMGenerator(renderer);\n  scene.environment=pm.fromScene(env,0.03).texture;\n  pm.dispose();\n})();\n\nscene.add(new THREE.HemisphereLight(0xcfe0ff,0x3a2a22,0.22));\nvar key=new THREE.DirectionalLight(0xfff1e0,1.35); key.position.set(-1.6,2.4,3.2); scene.add(key);\nvar rim=new THREE.DirectionalLight(0x9ec5ff,0.9); rim.position.set(2.6,1.2,-2.6); scene.add(rim);\nvar fill=new THREE.DirectionalLight(0xffd9c4,0.35); fill.position.set(2.5,0.2,2); scene.add(fill);\n\n// Floor shadow.\n(function(){\n  var c=document.createElement('canvas'); c.width=c.height=128;\n  var g=c.getContext('2d'), r=g.createRadialGradient(64,64,4,64,64,62);\n  r.addColorStop(0,'rgba(0,0,0,.65)'); r.addColorStop(1,'rgba(0,0,0,0)');\n  g.fillStyle=r; g.fillRect(0,0,128,128);\n  var m=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.62),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));\n  m.rotation.x=-Math.PI/2; m.position.y=-0.002; scene.add(m);\n  window.__floor=m;\n})();\n\nvar pitchG=new THREE.Group(), yawG=new THREE.Group(), model=new THREE.Group();\nscene.add(pitchG); pitchG.add(yawG); yawG.add(model);\npitchG.add(window.__floor); // the shadow turns with the pitch only\n\nvar parts=[];            // {group,layer,fixed,anim,mesh,mat,center,color}\nvar S={layers:[],skinMode:2,tone:'#E2AE86',sel:null,bpm:72,spin:true,quiz:false};\nvar yaw=0.5,pitch=0.05,zoom=1,zoomGoal=1,idle=0,t=0;\nvar target=new THREE.Vector3(0,0.5,0),targetGoal=new THREE.Vector3(0,0.5,0);\nvar DIST=3.2;\n\nfunction ghostMat(){\n  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,\n    vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',\n    fragmentShader:'varying vec3 n;varying vec3 v;uniform float k;void main(){float r=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(.67,.82,.94,(.035+.34*r)*k);}',\n    uniforms:{k:{value:1}}});\n}\n// Inside parts: at every point the surface is lit on the side that faces you (the same at every corner, so it stays smooth).\nfunction faceYou(m){ m.onBeforeCompile=function(sh){\n  sh.vertexShader=sh.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>'+String.fromCharCode(10)+' if(dot(transformedNormal,-(modelViewMatrix*vec4(position,1.0)).xyz)<0.0) transformedNormal=-transformedNormal;');\n  sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); }; return m; }\nfunction makeMat(layer,color,fixed,group){\n  var c=new THREE.Color(color);\n  var m;\n  if(layer==='skin'){\n    if(group==='Hair'){\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:1,sheenRoughness:.35,sheenColor:new THREE.Color(0x8a6a50),side:THREE.DoubleSide});\n    }else{\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:.8,sheenRoughness:.4,sheenColor:new THREE.Color(0xffb59c),clearcoat:.1,clearcoatRoughness:.45,envMapIntensity:.5,side:THREE.DoubleSide});\n      m.onBeforeCompile=function(sh){ sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); };\n      m.emissive=c.clone().multiplyScalar(.05); // light that scatters inside skin\n    }\n  }else if(layer==='muscle'){\n    c.multiplyScalar(.72);\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.4,sheen:.3,sheenRoughness:.5,sheenColor:new THREE.Color(0xc02a20),side:THREE.DoubleSide});\n  }else if(layer==='organ'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,clearcoat:.3,clearcoatRoughness:.35,sheen:.5,sheenRoughness:.4,sheenColor:new THREE.Color(0xffa0a0),side:THREE.DoubleSide});\n  }else if(layer==='bone'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.18,clearcoatRoughness:.5,side:THREE.DoubleSide});\n  }else{\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.45,metalness:0,clearcoat:.3,clearcoatRoughness:.3,side:THREE.DoubleSide});\n  }\n  if(layer!=='skin'||group==='Hair'||group==='Eyes'||group==='Lips') faceYou(m);\n  return m;\n}\n\nvar LAYERS=['skin','muscle','organ','bone','vessel'];\nfunction load(bytes){\n  var buf=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);\n  var d=new DataView(buf), o=4, n=d.getUint32(o,true); o+=4;\n  var heads=[];\n  for(var i=0;i<n;i++){\n    var len=d.getUint8(o++), name='';\n    for(var k=0;k<len;k++) name+=String.fromCharCode(d.getUint8(o+k));\n    o+=len;\n    var layer=d.getUint8(o++), r=d.getUint8(o),g=d.getUint8(o+1),b=d.getUint8(o+2); o+=3;\n    var anim=d.getUint8(o++), nv=d.getUint32(o,true); o+=4; var nt=d.getUint32(o,true); o+=4;\n    heads.push({name:name,layer:LAYERS[layer],color:(r<<16)|(g<<8)|b,anim:anim,nv:nv,nt:nt});\n  }\n  for(var gi=0;gi<heads.length;gi++){\n    var h=heads[gi];\n    var pos16=new Int16Array(buf.slice(o,o+h.nv*6)); o+=h.nv*6;\n    var idx=new Uint16Array(buf.slice(o,o+h.nt*6)); o+=h.nt*6;\n    var pos=new Float32Array(h.nv*3);\n    var minx=1e9,miny=1e9,minz=1e9,maxx=-1e9,maxy=-1e9,maxz=-1e9,sx=0,sy=0,sz=0;\n    for(var v=0;v<h.nv;v++){\n      var x=pos16[v*3]/30000,y=pos16[v*3+1]/30000,z=pos16[v*3+2]/30000;\n      pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;\n      if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y;if(z<minz)minz=z;if(z>maxz)maxz=z;\n      sx+=x;sy+=y;sz+=z;\n    }\n    var cx=sx/Math.max(1,h.nv),cy=sy/Math.max(1,h.nv),cz=sz/Math.max(1,h.nv);\n    // Move the points so the part's own centre is the origin; the heart and lungs can then grow from their middle.\n    for(var v2=0;v2<h.nv;v2++){pos[v2*3]-=cx;pos[v2*3+1]-=cy;pos[v2*3+2]-=cz;}\n    var geo=new THREE.BufferGeometry();\n    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));\n    geo.setIndex(new THREE.BufferAttribute(idx,1));\n    if(h.layer==='skin'&&h.name!=='Hair'&&h.name!=='Eyes'&&h.name!=='Lips'){ geo.computeVertexNormals(); } else { tensorNormals(geo); }\n    geo.computeBoundingSphere();\n    var fixed=(h.name==='Hair'||h.name==='Lips'||h.name==='Eyes');\n    var mat=makeMat(h.layer,h.layer==='organ'&&h.name==='Lungs'?0xE6A2AC:h.color,fixed,h.name);\n    var mesh=new THREE.Mesh(geo,mat);\n    mesh.position.set(cx,cy,cz);\n    mesh.userData.part=gi;\n    model.add(mesh);\n    var back=null;\n    parts.push({group:h.name,layer:h.layer,fixed:fixed,back:back,anim:h.anim,mesh:mesh,mat:mat,ghost:null,center:new THREE.Vector3(cx,cy,cz),\n      min:new THREE.Vector3(minx,miny,minz),max:new THREE.Vector3(maxx,maxy,maxz),color:h.color});\n  }\n  weldSkin();\n  document.getElementById('msg').style.display='none';\n  applyState();\n  post({ngmyBody:'parts',count:parts.length});\n}\n\n// The skin comes in several pieces (head, neck, chest, arms...). Smooth the shading across the joins.\n// The main direction of the surface at every point: it does not matter which way a triangle was wound.\nfunction tensorNormals(geo){\n  var pos=geo.attributes.position.array, idx=geo.index.array, nv=pos.length/3;\n  var T=new Float64Array(nv*6);\n  for(var t=0;t<idx.length;t+=3){\n    var a=idx[t],b=idx[t+1],d=idx[t+2];\n    var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n    var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n    var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx, ar=Math.hypot(nx,ny,nz);\n    if(ar<1e-14) continue;\n    var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n    for(var q=0;q<3;q++){ var k=ids[q]*6; T[k]+=ar*tx*tx; T[k+1]+=ar*tx*ty; T[k+2]+=ar*tx*tz; T[k+3]+=ar*ty*ty; T[k+4]+=ar*ty*tz; T[k+5]+=ar*tz*tz; }\n  }\n  var nrm=new Float32Array(nv*3);\n  for(var v=0;v<nv;v++){\n    var k2=v*6, x=.577,y=.577,z=.577;\n    for(var it=0;it<10;it++){\n      var X=T[k2]*x+T[k2+1]*y+T[k2+2]*z, Y=T[k2+1]*x+T[k2+3]*y+T[k2+4]*z, Z=T[k2+2]*x+T[k2+4]*y+T[k2+5]*z;\n      var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n    }\n    nrm[v*3]=x; nrm[v*3+1]=y; nrm[v*3+2]=z;\n  }\n  geo.setAttribute('normal',new THREE.BufferAttribute(nrm,3));\n}\n\nfunction weldSkin(){\n  var map=new Map(), list=[];\n  function key(x,y,z){ return Math.round(x*20000)+','+Math.round(y*20000)+','+Math.round(z*20000); }\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.layer!=='skin'||p.group==='Hair'||p.group==='Eyes'||p.group==='Lips') continue;\n    var pos=p.mesh.geometry.attributes.position.array, idx=p.mesh.geometry.index.array, c=p.center;\n    var keys=new Array(pos.length/3);\n    for(var v=0;v<keys.length;v++){\n      var k=key(pos[v*3]+c.x,pos[v*3+1]+c.y,pos[v*3+2]+c.z), e=map.get(k);\n      if(!e){ e=[0,0,0,0,0,0,0,0,0]; map.set(k,e); }\n      keys[v]=e;\n    }\n    for(var t=0;t<idx.length;t+=3){\n      var a=idx[t],b=idx[t+1],d=idx[t+2];\n      var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n      var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n      var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      var ar=Math.hypot(nx,ny,nz); if(ar<1e-14) continue;\n      var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n      for(var q=0;q<3;q++){\n        var e2=keys[ids[q]];\n        e2[0]+=nx; e2[1]+=ny; e2[2]+=nz;                       // with the way each triangle faces\n        e2[3]+=ar*tx*tx; e2[4]+=ar*tx*ty; e2[5]+=ar*tx*tz; e2[6]+=ar*ty*ty; e2[7]+=ar*ty*tz; e2[8]+=ar*tz*tz; // and without\n      }\n    }\n    list.push({p:p,keys:keys});\n  }\n  // The surface's main direction at each point does not care which way a stray triangle faces; the majority sets the sign.\n  for(var j=0;j<list.length;j++){\n    var L=list[j], nrm=L.p.mesh.geometry.attributes.normal;\n    for(var v2=0;v2<L.keys.length;v2++){\n      var e3=L.keys[v2];\n      if(!e3.done){\n        var x=.577,y=.577,z=.577;\n        for(var it=0;it<10;it++){\n          var X=e3[3]*x+e3[4]*y+e3[5]*z, Y=e3[4]*x+e3[6]*y+e3[7]*z, Z=e3[5]*x+e3[7]*y+e3[8]*z;\n          var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n        }\n        if(x*e3[0]+y*e3[1]+z*e3[2]<0){ x=-x; y=-y; z=-z; }\n        e3.n=[x,y,z]; e3.done=true;\n      }\n      nrm.setXYZ(v2,e3.n[0],e3.n[1],e3.n[2]);\n    }\n    nrm.needsUpdate=true;\n  }\n}\n\nfunction innerOn(){ return S.layers.length>0; }\nfunction partOn(p){ return p.layer==='skin' ? S.skinMode>0 : S.layers.indexOf(p.layer)>=0; }\nvar tmpC=new THREE.Color();\nfunction applyState(){\n  var tone=new THREE.Color(S.tone);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i], on=partOn(p);\n    var ghost=p.layer==='skin'&&S.skinMode===1;\n    p.mesh.visible=on;\n    if(!on) continue;\n    if(ghost){\n      if(!p.ghost) p.ghost=ghostMat();\n      p.mesh.material=p.ghost;\n      p.mesh.renderOrder=5;\n      continue;\n    }\n    p.mesh.material=p.mat;\n    p.mesh.renderOrder=0;\n    if(p.layer==='skin'&&!p.fixed){ p.mat.color.copy(tone); if(p.mat.emissive) p.mat.emissive.copy(tone).multiplyScalar(.05); }\n    var a=1;\n    if(S.sel&&p.group!==S.sel) a*= p.layer==='skin'?0.6:0.3;\n    p.mat.opacity=a; p.mat.transparent=a<1; p.mat.depthWrite=a>=1; p.mat.needsUpdate=true;\n  }\n}\n\nfunction focusOn(group){\n  idle=0;\n  if(!group){ targetGoal.set(0,0.5,0); zoomGoal=1; return; }\n  var mn=new THREE.Vector3(9,9,9), mx=new THREE.Vector3(-9,-9,-9), n=0;\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.group!==group) continue;\n    var g=p.mesh.geometry; g.computeBoundingBox(); var bb=g.boundingBox;\n    mn.min(bb.min.clone().add(p.center)); mx.max(bb.max.clone().add(p.center)); n++;\n  }\n  if(!n) return;\n  var c=mn.clone().add(mx).multiplyScalar(.5), sz=Math.max(mx.x-mn.x,mx.y-mn.y);\n  targetGoal.copy(c);\n  zoomGoal=Math.min(7,Math.max(1,0.62/Math.max(sz,0.06)));\n}\n\nwindow.addEventListener('message',function(e){\n  var m=e.data; if(!m||typeof m!=='object') return;\n  try{\n    if(m.t==='init'){ load(m.data); }\n    else if(m.t==='state'){ for(var k in m) if(k!=='t') S[k]=m[k]; applyState(); }\n    else if(m.t==='focus'){ focusOn(m.group); }\n    else if(m.t==='reset'){ yaw=0.5; pitch=0.05; zoomGoal=1; targetGoal.set(0,0.5,0); idle=0; }\n    else if(m.t==='shot'){ render(); post({ngmyBody:'shot',data:renderer.domElement.toDataURL('image/png')}); }\n  }catch(err){ post({ngmyBody:'error',text:String(err&&err.stack||err)}); }\n});\n\n// \u2500\u2500 Touch and mouse: drag to turn, pinch to zoom, tap to pick \u2500\u2500\nvar pts={}, startPos=null, moved=false, pinch0=0, zoom0=1;\nvar el=renderer.domElement;\nel.addEventListener('pointerdown',function(e){\n  el.setPointerCapture(e.pointerId); pts[e.pointerId]={x:e.clientX,y:e.clientY}; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length===1){ startPos={x:e.clientX,y:e.clientY}; moved=false; }\n  if(ids.length===2){ var a=pts[ids[0]],b=pts[ids[1]]; pinch0=Math.hypot(a.x-b.x,a.y-b.y); zoom0=zoomGoal; moved=true; }\n});\nel.addEventListener('pointermove',function(e){\n  var p=pts[e.pointerId]; if(!p) return; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length>=2){\n    pts[e.pointerId]={x:e.clientX,y:e.clientY};\n    var a=pts[ids[0]],b=pts[ids[1]]; var d=Math.hypot(a.x-b.x,a.y-b.y);\n    if(pinch0>0) zoomGoal=Math.min(8,Math.max(0.6,zoom0*d/pinch0));\n    return;\n  }\n  var dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY;\n  if(startPos&&Math.hypot(e.clientX-startPos.x,e.clientY-startPos.y)>6) moved=true;\n  yaw-=dx*0.011; pitch=Math.min(1.2,Math.max(-1.2,pitch+dy*0.008));\n});\nfunction up(e){\n  var had=pts[e.pointerId]; delete pts[e.pointerId];\n  if(had&&!moved&&Object.keys(pts).length===0&&e.type==='pointerup') tap(e.clientX,e.clientY);\n  if(Object.keys(pts).length===0) startPos=null;\n}\nel.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);\nel.addEventListener('wheel',function(e){ e.preventDefault(); zoomGoal=Math.min(8,Math.max(0.6,zoomGoal*(e.deltaY<0?1.1:0.91))); idle=0; },{passive:false});\n\nvar ray=new THREE.Raycaster();\nfunction tap(x,y){\n  idle=0;\n  var r=el.getBoundingClientRect();\n  ray.setFromCamera(new THREE.Vector2(((x-r.left)/r.width)*2-1,-((y-r.top)/r.height)*2+1),camera);\n  var list=[];\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i];\n    if(!p.mesh.visible) continue;\n    if(p.layer==='skin'&&innerOn()) continue;\n    list.push(p.mesh);\n  }\n  var hits=ray.intersectObjects(list,false);\n  var g=null;\n  if(hits.length){ g=parts[hits[0].object.userData.part].group; }\n  post({ngmyBody:'pick',group:g});\n}\n\nfunction resize(){\n  var w=window.innerWidth||el.clientWidth, h=window.innerHeight||el.clientHeight;\n  renderer.setSize(w,h,false);\n  camera.aspect=w/Math.max(1,h);\n  // Keep the whole body in view on a narrow screen as well as a wide one.\n  camera.fov=19.3;\n  if(camera.aspect<0.62){ camera.fov=2*Math.atan(Math.tan(19.3*Math.PI/360)*(0.62/camera.aspect))*180/Math.PI; }\n  camera.updateProjectionMatrix();\n}\nwindow.addEventListener('resize',resize); resize();\n\nvar last=performance.now();\nfunction render(){\n  var beat=(t*S.bpm/60)%1;\n  var heart=1+0.16*Math.exp(-beat*7)+0.09*Math.exp(-Math.pow((beat-0.28)*9,2));\n  var breath=1+0.05*Math.sin(t*1.3);\n  var pulse=0.5+0.5*Math.sin(t*6);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(!p.mesh.visible) continue;\n    var s=p.anim===1?heart:(p.anim===2?breath:1); p.mesh.scale.setScalar(s);\n    if(p.mesh.material===p.mat){\n      if(p.group===S.sel){ p.mat.emissive.setRGB(.35*(.6+.4*pulse),.3*(.6+.4*pulse),.3*(.6+.4*pulse)); }\n      else if(p.layer==='skin'&&!p.fixed&&p.group!=='Hair'){ p.mat.emissive.copy(p.mat.color).multiplyScalar(.05); }\n      else { p.mat.emissive.setRGB(0,0,0); }\n    }\n  }\n  yawG.rotation.y=yaw; pitchG.rotation.x=pitch;\n  model.position.set(-target.x,-target.y,-target.z);\n  camera.position.set(0,0,DIST); camera.lookAt(0,0,0);\n  if(camera.zoom!==zoom){ camera.zoom=zoom; camera.updateProjectionMatrix(); }\n  window.__floor.position.y=-target.y-0.002;\n  renderer.render(scene,camera);\n}\nfunction frame(now){\n  requestAnimationFrame(frame);\n  var dt=Math.min(0.05,(now-last)/1000); last=now;\n  t+=dt; idle+=dt;\n  if(S.spin&&idle>1.5&&!S.sel) yaw+=dt*0.35;\n  var k=1-Math.exp(-dt*5);\n  zoom+=(zoomGoal-zoom)*k;\n  target.x+=(targetGoal.x-target.x)*k; target.y+=(targetGoal.y-target.y)*k; target.z+=(targetGoal.z-target.z)*k;\n  if(parts.length) render();\n}\nrequestAnimationFrame(frame);\npost({ngmyBody:'ready'});\n})();\n</script></body></html>"),!0)
v=window
v.toString
t.d=B.fH(v,"message",new C.c7V(t),!1,x.gA)
t.b=u},
fl(d,e){var w,v
try{w=this.c
if(w!=null){w=B.RM(w.contentWindow)
if(w!=null)J.ajL(w,e,"*")}}catch(v){}}}
C.yL.prototype={}
C.Dk.prototype={}
C.o_.prototype={}
C.bdI.prototype={}
C.W3.prototype={
S(){var w=x.N,v=x.y,u=x.S
return new C.aFb(B.S(w,x.a2),B.a([],x.cB),B.S(w,v),B.S(w,v),B.S(w,u),A.aw,A.J,A.J,B.aS(u),$,A.bA,0,B.a([],x.X),null,null)}}
C.aFb.prototype={
a1(){var w=this
w.a3()
w.mx()
w.aee()
$.aU.ry$.push(new C.dQp(w))},
aee(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$aee=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$aee)
case 6:q=e.nS("ngmy_circuit_passed_v1")
r=q==null?A.M:q
if(s.c!=null)s.l(new C.dQ3(s,r))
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
p=B.a0(q).k("kX<ck.E,m>")
q=B.A(new B.kX(q,new C.dQ6(),p),p.k("K.E"))
r.aE("StringList","ngmy_circuit_passed_v1",q)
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
azo(d,e,f,g){var w="c"+this.y++,v=new C.Dk(w,e,f,g)
this.d.n(0,w,v)
return v},
n4(d,e,f){return this.azo(0,e,f,0)},
adA(d,e){var w
if(D.Ap.h(0,d.b).d===2)w=e===0?-14:14
else w=0
return d.c.X(0,new B.k(-36,w))},
uH(d,e){var w,v,u,t
for(w=this.e,v=w.length,u=0;u<v;++u){t=w[u]
if(t.b===d&&t.c===e){w=this.f.h(0,t.a)
return w===!0}}return!1},
aVA(d){var w,v,u,t,s,r,q,p,o,n=this,m=d==null?n.fo$:d
for(w=n.d,v=n.f,u=n.r,t=0;t<12;++t){for(s=new B.dv(w,w.r,w.e),r=!1;s.A();){q=s.d
switch(q.b){case"switch":p=u.h(0,q.a)
o=p===!0
break
case"clock":o=(A.n.eb(m,D.d_p[A.n.F(q.d,4)])&1)===0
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
bSy(){return this.aVA(null)},
mP(d){var w,v,u,t,s,r,q,p,o,n=this
n.bSy()
if(!n.ax)return
for(w=n.d,w=new B.ba(w,B.a0(w).k("ba<2>")).gad(0),v=new B.eo(w,new C.dQq()),u=n.f,t=n.w,s=0;v.A();){r=w.gN(0).a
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
mz(d,e){var w=this.x
return new B.k(d*w.a,e*w.b)},
avB(d){var w=this
if(w.x.B(0,A.aw)){$.aU.ry$.push(new C.dQ1(w,d))
return}w.l(new C.dQ2(w,d))},
cBY(d){this.l(new C.dQ7(this,d,$.bHz()[d]))},
cbh(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.ay
if(a0==null)return
w=$.bHz()[a0]
v=d.d
u=B.a0(v).k("ba<2>")
t=u.k("X<K.E>")
s=t.k("K.E")
r=B.A(new B.X(new B.ba(v,u),new C.dPX(),t),s)
A.d.b_(r,new C.dPY())
q=B.A(new B.X(new B.ba(v,u),new C.dPZ(w),t),s)
v=w.c
if(r.length<v||q.length===0){d.l(new C.dQ_(d,w))
return}u=d.r
p=B.dC(u,x.N,x.y)
t=x.s
o=B.a([],t)
for(s=A.n.dJ(1,v),n=w.d,m=d.f,l=x.f7,k=0;k<s;++k){j=B.a([],l)
for(i=0;i<v;++i)j.push((A.n.hb(k,i)&1)===1)
for(i=0;i<v;++i)u.n(0,r[i].a,j[i])
d.aVA(0)
h=m.h(0,A.d.gH(q).a)
g=h===!0
if(g!==n.$1(j)){h=B.a([],t)
for(i=0;i<v;++i){f=B.ly(65+i)
e=j[i]?"ON":"OFF"
h.push(f+" "+e)}h=A.d.aK(h,", ")
f=g?"ON":"OFF"
j=n.$1(j)?"ON":"OFF"
o.push(h+": yours is "+f+" but it should be "+j)}}u.a6(0)
u.u(0,p)
d.l(new C.dQ0(d,o,a0))},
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
ckB(d){var w,v,u,t,s,r=this.d,q=B.a0(r).k("ba<2>")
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
for(w=this.d,w=new B.dv(w,w.r,w.e),v=d.a,u=d.b,t=null,s=44;w.A();){r=w.d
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
t.l(new C.dQ8())
return}u=t.bRj(d)
if(u!=null)t.l(new C.dQ9(t,u))
else t.l(new C.dQa(t))},
ayf(d){return this.c5E(d)},
c5E(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$ayf=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:s=t.aAp(d)
if(s==null){w=1
break}B.jM()
t.l(new C.dQ5(t,s))
case 1:return B.h(u,v)}})
return B.i($async$ayf,v)},
bE4(d){if(this.x.B(0,A.aw))return
this.l(new C.dPW(this,d,A.d6))
B.f8()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:i.d.h(0,g)
g=i.ay
w=g==null?h:$.bHz()[g]
g=x.p
v=B.a([B.aK(h,h,h,h,B.W(i.ax?T.nS:A0.tr,A.ae,h,h,h,21),h,h,h,new C.dQj(i),h,h,h,h,"Sound",h)],g)
u=B.a([],g)
if(w!=null){t=B.p(16)
s=A.cu.j(0.14)
r=B.M(A.cu.j(0.5),A.r,1)
q=B.a([B.c("Challenge: "+w.a,h,h,h,h,h,h,D.fGI,h,h,h),B.c(w.b,h,h,h,h,h,h,A.WH,h,h,h)],g)
p=i.ch
if(p.length!==0)q.push(new B.C(A.kR,B.c(p,h,h,h,h,h,h,B.n(h,h,i.CW?A.be:A.eY,h,h,h,h,h,h,h,h,12,h,h,A.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),h))
u.push(B.r(h,B.B(B.a([B.E(B.x(q,A.B,h,A.e,A.j,0,A.p),1),B.bS(D.h6A,h,i.gcbg(),B.br(A.cu,h,h,h,h,h,h,h,h,h,h,A.cy))],g),A.m,h,A.e,A.j,0,h,h),A.f,h,h,new B.q(s,h,r,t,h,h,A.o),h,h,h,Z.OX,D.bFg,h,h,1/0))}u.push(B.E(B.ch(new C.dQk(i)),1))
if(f!=null){t=B.p(14)
s=A.c.j(0.06)
r=f.b
u.push(B.r(h,B.c(D.Ap.h(0,r).a+": "+D.Ap.h(0,r).e,h,h,h,h,h,h,Ah.u_,h,h,h),A.f,h,h,new B.q(s,h,h,t,h,h,A.o),h,h,h,A.a1l,A.bX,h,h,1/0))}u=B.x(u,A.m,h,A.e,A.j,0,A.p)
t=B.a([],g)
for(s=D.Ap.gdT(D.Ap),s=s.gad(s);s.A();){r=s.gN(s)
q=new B.aL(13,13)
p=r.b
o=p.c
n=o.j(0.16)
m=new B.ay(o.j(0.5),1,A.r,-1)
t.push(B.ax(h,B.r(h,B.x(B.a([B.W(p.b,o,h,h,h,20),A.bD,B.c(p.a,h,h,h,h,h,h,D.aYp,h,h,h)],g),A.m,h,A.e,A.O,0,A.p),A.f,h,h,new B.q(n,h,new B.bD(m,m,m,m),new B.bb(q,q,q,q),h,h,A.o),h,h,h,A.eN,A.Ha,h,h,58),A.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.dQl(i,r),h,h,h,h,h,h,!1,A.a3))}s=B.a([],g)
for(l=0;l<4;++l){k=D.dwJ[l]
s.push(new E.fK(A.QE,k.b,new C.dQm(i,k),A.cu,h))}s.push(new E.fK(I.x2,"Clear",new C.dQn(i),A.c7,h))
r=B.a([],g)
for(j=0;q=$.bHz(),j<6;++j){q=q[j]
p=i.cx.q(0,j)?A.e5:A.mj
o=i.ay
n=i.cx.q(0,j)?A.be:A.bv
r.push(new E.e_(q.a,o===j,new C.dQo(i,j),p,n,h))}return E.lW(A.cu,v,"This is how computers think. A signal is either ON or OFF, and logic gates decide what comes next.\n\nPut parts on the board from the shelf. Drag from the right dot of one part to a left dot of another to connect them. Wires turn yellow when the signal on them is ON. Tap a Switch to flip it. Tap a wire to cut it. Press and hold a part to remove it.\n\nTap a part to read its rule. Try the Examples (including a half adder, which adds two bits, and a memory that remembers). Then try the Challenges: build the circuit that does the job, and press Check.",u,"CIRCUIT LAB",B.x(B.a([new E.fj(t,"PARTS",h),new E.fj(s,"TRY",h),new E.fj(r,"TASKS",h)],g),A.m,h,A.e,A.O,0,A.p))}}
C.be_.prototype={
a2(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=a6.a,a4=a6.b
$.T()
w=B.L()
w.r=D.agQ.gp(0)
a5.aG(new B.a1(0,0,0+a3,0+a4),w)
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
n.r=(h?A.eM:A.bx).gp(0)
a5.ae(f,n)}a0=a3.as
if(a0!=null&&q.h(0,a0)!=null){a1=q.h(0,a0).c.X(0,D.K9)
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
s.r=A.ae.gp(0)
a5.ae(r,s)}for(a3=new B.dv(q,q.r,q.e);a3.A();)this.cbi(a5,a3.d)},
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
p.y=A.mX
d.ap(q,p)
if(u)q=f==="led"||f==="buzzer"
else q=!1
if(q){q=a0.c
p=B.L()
p.san(new B.c_(A.A,0.5,A.x,g,0,B.a([e.c.j(0.6),A.L],x.O),g,g).aC(0,B.c0(a0.c,52)))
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
q.san(new B.ab(A.aZ,A.b1,A.x,B.a([p,m],x.O),g,g).aC(0,t))
d.ap(s,q)
q=B.L()
q.b=A.ab
q.c=r?2.6:1.2
q.r=(r?A.c:A.c.j(0.35)).gp(0)
d.ap(s,q)
if(f==="switch"){v=w.r.h(0,v)
l=v===!0?F.oG:D.bV2}else l=e.b
k=C.hee(B.ly(l.a),30,A.c,l.b,g,A.F)
v=a0.c
q=k.b
p=q.c
q=q.a.c
k.a2(d,v.av(0,new B.k(p/2,q.gb2(q)/2)))
j=C.hee(e.a,10.5,A.c,g,g,A.F)
j.a2(d,a0.c.X(0,new B.k(-j.b.c/2,38)))
e=e.d
if(e===0||f==="led"||f==="buzzer")f=u?"ON":"OFF"
else f=""
i=C.hee(f,9,u?A.eM:A.bV,g,g,A.u)
i.a2(d,a0.c.X(0,new B.k(-i.b.c/2,51)))
for(h=0;h<e;++h)this.b1w(d,w.adA(a0,h),o)
this.b1w(d,a0.c.X(0,D.K9),o)},
b1w(d,e,f){var w
$.T()
w=B.L()
w.r=D.agQ.gp(0)
d.O(e,8.5,w)
w=B.L()
w.b=A.ab
w.c=2.2
w.r=f.gp(0)
d.O(e,8.5,w)
w=B.L()
w.r=A.c.gp(0)
d.O(e,3.2,w)},
aH(d){return!0}}
C.aNL.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bAo.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzm()}}
C.OB.prototype={
S(){return new C.aFr(B.lV(0,null,null))}}
C.Lo.prototype={
a8(){return"_UnfoldStyle."+this.b}}
C.Be.prototype={}
C.aFr.prototype={
a1(){this.a3()
B.bP(A.qL,C.iuM(),x.H)},
cbp(d,e){var w=this,v=w.e
if(v.f.length!==0){v=v.gcn(0).at
v.toString
w.f=v}w.l(new C.dWo(w,e))},
c4n(){var w=this
w.e.t()
w.e=B.lV(w.f,null,null)
w.l(new C.dWn(w))},
t(){this.e.t()
this.a4()},
C(d){var w=this,v=null,u=w.d,t=u==null,s=t&&B.Q(d).ax.a===A.da?A.c:A.c4
return B.pT(t,B.cc(v,s,t?new C.buj(w.e,w.gcbo(w),new C.dWp(d),v):new C.aJK(u,new B.b8(u.b,x.W)),v,!1,!1,v,!1),new C.dWq(w,u),x.K)}}
C.bvW.prototype={}
C.buj.prototype={
b1x(d,e,f){var w=null,v=B.c(d,w,w,w,w,w,w,B.n(w,w,f?A.by:A.c,w,w,w,w,w,w,w,w,12.5,w,w,A.u,w,w,!0,w,1.6,w,w,w,w,w,w),w,w,w)
return new B.C(U.a1J,B.x(B.a([v,A.bD,B.c(e,w,w,w,w,w,w,B.n(w,w,f?A.cv:A.c.j(0.5),w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.B,w,A.e,A.j,0,A.p),w)},
C(d){var w,v,u,t=this,s=null,r=B.Q(d).ax.a===A.da,q=B.aH(d,A.e9,x.w).w,p=B.aK(s,s,s,s,B.W(A.eS,r?A.by:A.ae,s,s,s,20),s,s,D.hJy,t.e,s,s,s,s,s,s)
if(r)w=new B.q(A.c,s,s,B.p(14),A.IZ,s,A.o)
else{w=B.a([A.aI.j(0.22),A.aI.j(0.06)],x.O)
v=B.p(14)
w=new B.q(s,s,B.M(A.aI.j(0.75),A.r,1.6),v,B.a([new B.ad(0,A.I,A.aI.j(0.22),A.J,8)],x.V),new B.ab(A.aC,A.aH,A.x,w,s,s),A.o)}v=B.c("\ud83e\uddea Core Protocol",s,s,s,s,s,s,B.n(s,s,r?A.by:A.c,s,s,s,s,s,s,s,s,15,s,s,A.u,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)
u=x.p
w=B.B(B.a([p,B.E(B.at(B.r(s,B.x(B.a([v,B.c("Play, make things, keep them.",s,s,s,s,s,s,B.n(s,s,r?A.cv:A.aR,s,s,s,s,s,s,s,s,10.5,s,s,s,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)],u),A.m,s,A.e,A.O,0,A.p),A.f,s,s,w,s,s,D.hJD,s,A4.anJ,s,s,s),s,s,s),1),A.tV],u),A.m,s,A.e,A.j,0,s,s)
v=t.b1x("STUDIOS","Play, make things, and keep what you make",r)
$.bHA()
return B.bo(!1,B.x(B.a([B.E(B.xN(0,s,A.t,t.c,A.y,s,s,s,s,s,!1,s,A.ah,!1,B.a([new B.rm(new B.R(8,q.r.b+6,8,4),new B.nu(w,s),s),new B.nu(v,s),new B.rm(A.ih,B.Zk(new B.pV(new C.f8w(d),9,!0,!0,!0,0,B.uJ(),s),D.aWd),s),new B.nu(t.b1x("SCENES","Each one is a studio too: change the style, colours and words",r),s),new B.rm(D.bFo,B.Zk(new B.pV(new C.f8x(t),6,!0,!0,!0,0,B.uJ(),s),D.aWd),s)],u)),1)],u),A.m,s,A.e,A.j,0,A.p),!0,!1,A.af,!0,!1)}}
C.agE.prototype={
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m.d
if(B.Q(d).ax.a===A.da){w=B.p(20)
v=(A.n.aq(o.c,3)&1)===0
u=B.a7Z(v?A.aI:A.bj,20)
v=v?A.aI:A.bj
return B.aI(!1,A.a4,!0,n,B.aM(!1,w,!0,B.eM(B.x(B.a([new B.W1(v,44,m.c,n,n),A.Q,B.c(m.a,n,2,A.a2,n,n,n,D.fMQ,A.K,n,n),A.cT,B.c(m.b,n,2,A.a2,n,n,n,D.fPG,A.K,n,n)],x.p),A.m,n,A.bb,A.j,0,A.p),n,u,n,A.CR,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.aj)}w=B.p(20)
v=B.p(20)
u=B.ap(L.m7,l,0.3)
u.toString
t=x.O
u=B.a([u,D.ak5],t)
s=B.M(l.j(0.6),A.r,1.2)
r=x.V
q=B.a([new B.ad(-4,A.I,l.j(0.22),A.J,14)],r)
p=B.ap(l,A.w,0.45)
p.toString
t=B.a([l,p],t)
r=B.a([new B.ad(0,A.I,l.j(0.5),A.J,12)],r)
return B.aI(!1,A.a4,!0,n,B.aM(!1,w,!0,B.eM(B.x(B.a([B.r(n,B.W(m.c,A.c,n,n,n,24),A.f,n,n,new B.q(n,n,n,n,r,new B.ab(A.aC,A.aH,A.x,t,n,n),A.a7),n,44,n,n,n,n,n,44),A.Q,B.c(m.a,n,2,A.a2,n,n,n,B.n(n,n,l,n,n,n,n,n,n,n,n,10.5,n,n,A.u,n,1.15,!0,n,0.5,n,n,n,n,n,n),A.K,n,n),A.cT,B.c(m.b,n,2,A.a2,n,n,n,B.n(n,n,A.c.j(0.6),n,n,n,n,n,n,n,n,9.5,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),A.K,n,n)],x.p),A.m,n,A.bb,A.j,0,A.p),n,new B.q(n,n,s,v,q,new B.ab(A.aC,A.aH,A.x,u,n,n),A.o),n,A.CR,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.aj)}}
C.afs.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.d,j=k.d,i=B.Q(d).ax.a===A.da,h=(A.n.aq(this.c,3)&1)===0?A.aI:A.bj,g=B.p(20)
if(i)w=B.a7Z(h,20)
else{w=B.p(20)
v=B.ap(L.m7,A.d.gH(j),0.24)
v.toString
v=B.a([v,D.ak5],x.O)
v=new B.q(l,l,B.M(A.d.gH(j).j(0.35),A.r,1),w,B.a([new B.ad(0,A.I,A.w.j(0.4),A.cH,12)],x.V),new B.ab(A.aC,A.aH,A.x,v,l,l),A.o)
w=v}v=x.p
u=B.a([],v)
for(t=k.e,s=x.V,r=x.O,q=0;q<3;++q){p=q===2?0:4
o=new B.aL(6,6)
if(i){n=B.ap(h,A.c,0.1)
n.toString
n=B.a([n,B.W2(h,!0)[1]],r)}else n=B.a([A.d.gH(j),A.d.gak(j)],r)
m=i?l:B.a([new B.ad(0,A.I,A.w.j(0.45),A.a9I,0)],s)
u.push(B.r(l,B.W(t[q],A.c,l,l,l,11),A.f,l,l,new B.q(l,l,l,new B.bb(o,o,o,o),m,new B.ab(A.a5,A.a8,A.x,n,l,l),A.o),l,17,l,new B.R(q*4,0,(2-q)*4,p),l,l,l,l))}u=B.x(u,A.m,l,A.e,A.O,0,A.p)
if(i)t=A.by
else{t=B.ap(A.d.gH(j),A.d.gak(j),0.4)
t.toString}t=B.c(k.b,l,2,A.a2,l,l,l,B.n(l,l,t,l,l,l,l,l,l,l,l,10.5,l,l,A.u,l,1.2,!0,l,0.6,l,l,l,l,l,l),A.K,l,l)
return B.aI(!1,A.a4,!0,l,B.aM(!1,g,!0,B.eM(B.x(B.a([new B.a6(58,l,u,l),A.Y,t,A.at,B.W(A9.Im,i?B.W2(h,!0)[1]:A.d.gH(j),l,l,l,18)],v),A.m,l,A.bb,A.j,0,A.p),l,w,l,A.CR,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.e,l,l,l,l,l,l,l),A.f,A.L,0,l,l,l,l,l,A.aj)}}
C.Rr.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e,h=B.ap(A.d.gak(i),A.w,0.62)
h.toString
w=k.c
v=k.d
h=B.ao(-8,new B.bQ(new B.q(h,j,j,B.p(22),j,j,A.o),A.bl,j,j),j,j,2,2,8,j)
u=B.p(22)
t=k.y
s=x.V
r=B.a([new B.ad(0,A.I,A.w.j(0.55),A.K5,26),new B.ad(-6,A.I,A.d.gH(i).j(0.1+0.4*t),A.J,30)],s)
q=B.p(22)
p=B.ap(A.d.gH(i),A.c,0.14)
p.toString
o=A.d.gH(i)
n=A.d.gak(i)
i=B.ap(A.d.gak(i),A.w,0.45)
i.toString
m=x.O
l=x.p
m=B.a([B.bT(0,new B.bQ(new B.q(j,j,j,j,j,new B.ab(A.aC,A.aH,A.x,B.a([p,o,n,i],m),D.dD5,j),A.o),A.bl,j,j),0,0,0),B.ao(j,new B.bQ(new B.q(j,j,j,j,j,new B.ab(A.aZ,A.b1,A.x,B.a([A.c.j(0.28),A.c.j(0)],m),j,j),A.o),A.bl,j,j),v*0.52,j,0,0,0,j)],l)
i=k.z
if(i>=0)m.push(B.bT(0,B.b4(j,j,j,new C.bvh(i,j),A.aw),0,0,0))
i=A.c.j(0.16)
p=B.M(A.c.j(0.5),A.r,1.4)
s=B.a([new B.ad(0,A.I,A.c.j(0.25*t),A.J,14)],s)
s=B.r(j,B.W(k.f,A.c,j,j,j,28),A.f,j,j,new B.q(i,j,p,j,s,j,A.a7),j,54,j,j,j,j,j,54)
p=B.a([B.c(k.r,j,j,j,j,j,j,D.fJ1,j,j,j)],l)
i=k.w
if(i.length!==0)A.d.u(p,B.a([A.at,B.c(i,j,1,A.a2,j,j,j,B.n(j,j,A.c.j(0.78),j,j,j,j,j,j,j,j,12,j,j,A.a6,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],l))
p.push(A.F0)
p.push(B.r(j,j,A.f,j,j,new B.q(A.c.j(0.28),j,j,B.p(3),j,j,A.o),j,5,j,j,j,j,j,w*0.42))
m.push(new B.C(A.hl,B.B(B.a([s,A.eO,B.E(B.x(p,A.B,j,A.e,A.O,0,A.p),1)],l),A.m,j,A.e,A.j,0,j,j),j))
i=k.x
if(i>0)m.push(B.bT(0,new B.du(!0,B.ex(j,A.w.j(A.h.D(i*0.6,0,0.7)),!0),j),0,0,0))
i=B.p(22)
m.push(B.bT(0,new B.du(!0,new B.bQ(new B.q(j,j,B.M(A.c.j(0.3),A.r,1.2),i,j,j,A.o),A.bl,j,j),j),0,0,0))
return new B.a6(w,v,new B.an(A.a0,j,A.ac,A.f,B.a([h,B.bT(0,new B.bQ(new B.q(j,j,j,u,r,j,A.o),A.bl,B.bB(q,new B.an(A.a0,j,A.ac,A.t,m,j),A.ap),j),0,0,0)],l),j),j)}}
C.bvh.prototype={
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
s.san(new B.ab(A.a5,A.a8,A.x,B.a([A.L,A.c.j(0.3),A.L],x.O),null,null).aC(0,t))
d.aG(t,s)
u.restore()},
aH(d){return d.b!==this.b}}
C.buQ.prototype={
C(d){var w=null,v=B.p(22),u=B.a([D.bsg,D.aj9],x.O),t=this.e,s=B.M(A.d.gH(t).j(0.4),A.r,1.2),r=B.a([new B.ad(0,A.I,A.w.j(0.5),A.kB,24)],x.V),q=B.p(22),p=A.d.gH(t)
return new B.a6(this.c,this.d,new B.bQ(new B.q(w,w,s,v,r,new B.ab(A.aC,A.aH,A.x,u,w,w),A.o),A.bl,B.bB(q,B.b4(B.at(B.W(A.iO,A.d.gH(t).j(0.7),w,w,w,34),w,w,w),w,w,new C.bcD(p,w),A.aw),A.ap),w),w)}}
C.bcD.prototype={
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
aH(d){return!1}}
C.aJK.prototype={
S(){return new C.aJL(new B.cA(null,x.A),null,null)}}
C.aJL.prototype={
grd(){var w,v=this,u=v.d
if(u===$){w=B.bs(null,D.bCJ,null,1,null,v)
w.dB(0)
v.d!==$&&B.bE()
v.d=w
u=w}return u},
gK7(){var w,v=this,u=v.e
if(u===$){w=B.bs(null,A.fN,null,1,null,v)
w.hf(0,!0)
v.e!==$&&B.bE()
v.e=w
u=w}return u},
gazq(){var w=this.r
return w===$?this.r=this.a.c.a:w},
gcbl(){var w=this.w
if(w===$){w=B.A(this.a.c.d,x.G)
this.w=w}return w},
gaYI(){var w=this.x
if(w===$){w=B.A(this.a.c.e,x.Z)
this.x=w}return w},
gaZv(){var w=this.y
if(w===$){w=B.A(this.a.c.f,x.N)
this.y=w}return w},
gbac(){var w=this.z
if(w===$){w=B.A(this.a.c.r,x.N)
this.z=w}return w},
a1(){this.a3()
var w=this.grd()
w.ds()
w.e7$.K(0,this.gcBH())},
cBI(){var w,v,u,t,s,r,q,p=this,o=p.grd().x
o===$&&B.d()
if(o<p.ax){p.ax=0
p.ay=!1}if(p.at&&p.as&&p.ch<0){switch(p.gazq().a){case 0:w=D.nX
break
case 1:w=D.vn
break
case 2:w=D.a60
break
case 3:w=D.nX
break
case 4:w=D.dod
break
case 5:w=D.vn
break
default:w=null}for(v=0;v<3;++v){u=w[v]
t=p.r
if(t===$){t=p.r=p.a.c.a
s=t}else s=t
if(t===D.aeo)r=0.09
else r=s===D.aep?0.18:0.06
q=u+r
if(p.ax<q&&o>=q){G.dH(260+90*v,"",260,1.6,0.18,"tri")
u=D.cd1[v]
E.mJ("bell",u+12,1000,0.55)}}if(!p.ay&&o>=0.55){p.ay=!0
C.JR("bell",D.clQ,1400,0.35)}}p.ax=o},
t(){this.grd().t()
this.gK7().t()
this.bB6()},
a05(){var w=this
w.grd().d1_(0,B.dF(0,0,0,A.h.R(11e3/w.Q),0,0))
w.l(new C.f8c(w))},
cmK(){this.grd().bN(0)
this.l(new C.f8b(this))},
a04(){var w=0,v=B.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$a04=B.e(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:if(r.ch>=0){w=1
break}j=$.aU.aB$.x.h(0,r.f)
i=j==null?null:j.gbg()
if(!(i instanceof B.ox)||i.fy==null){w=1
break}h=r.as
j=r.grd()
j.bN(0)
g=r.gK7()
g.bN(0)
r.l(new C.f81(r))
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
return B.b(E.aiU(24*q,20,new C.f82(r,n,q,p,o),n,o,new C.f83(r),p),$async$a04)
case 7:l=a3
if(J.aa(l)===0){e=B.bd("empty")
throw B.V(e)}e=r.a.c
d=B.ah("[^a-z0-9]+",!0,!1,!1,!1)
k=B.aF(e.b.toLowerCase(),d,"_")
w=8
return B.b(E.aSG(l,k),$async$a04)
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
break}r.l(new C.f84(r))
g.hf(0,!0)
j.sp(0,0)
if(h)r.a05()
r.c.L(x.q).f.T(B.b6(null,null,null,null,null,A.t,null,B.c(m,null,null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$a04,v)},
afG(){var w=0,v=B.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$afG=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:m=x.cF
l=B.a([],m)
for(t=u.gaZv(),s=t.length,r=0;r<t.length;t.length===s||(0,B.H)(t),++r){q=t[r]
l.push(new B.aw(new B.bh(q,A.b6,A.aN),$.aA()))}m=B.a([],m)
for(t=u.gbac(),s=t.length,r=0;r<t.length;t.length===s||(0,B.H)(t),++r){p=t[r]
m.push(new B.aw(new B.bh(p,A.b6,A.aN),$.aA()))}o=B.A(u.gaYI(),x.Z)
t=u.c
t.toString
w=2
return B.b(B.bW(L.m7,null,new C.f8a(u,l,m,o),t,!0,!0,!0,A.lP,!1,!1,x.H),$async$afG)
case 2:l=B.A(l,x.bO)
A.d.u(l,m)
m=l.length
r=0
for(;r<m;++r){n=l[r]
n.W$=$.aA()
n.V$=0}return B.h(null,v)}})
return B.i($async$afG,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gazq(),e=h.a.c,d=e.b,a0=h.gcbl(),a1=new C.Be(f,d,e.c,a0,h.gaYI(),h.gaZv(),h.gbac())
e=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
e.toString
f=x.p
w=B.a([B.aK(g,g,g,g,B.W(h.at?T.nS:A0.tr,A.ae,g,g,g,21),g,g,g,new C.f8k(h),g,g,g,g,"Sound",g),B.aK(g,g,g,g,D.c3Z,g,g,g,h.gcbn(),g,g,g,g,"Edit words and pictures",g),B.aK(g,g,g,g,I.oJ,g,g,g,new C.f8l(h,a2),g,g,g,g,"Share",g)],f)
v=B.a([B.c9(h.gK7(),new C.f8m(h,a1),g),B.ch(new C.f8n(h,a1))],f)
u=h.as
t=u?h.gcmJ():h.gcbq()
u=u?D.bUh:A.to
s=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
s.toString
t=B.B(B.a([B.aK(g,g,g,g,B.W(u,s,g,g,g,34),g,g,g,t,g,g,g,g,g,A.cy),B.E(B.c9(h.grd(),new C.f8o(h,a2,a1),g),1),B.aK(g,g,g,g,D.c0f,g,g,g,new C.f8p(h),g,g,g,g,"Replay",A.cy)],f),A.m,g,A.e,A.j,0,g,g)
s=h.Q
u=A.h.a7(s,1)
r=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
r.toString
s=E.j6(r,u+"x","Speed",2.5,0.4,new C.f8q(h),s)
u=B.a([],f)
for(q=0;q<6;++q){p=D.dzU[q]
o=h.r
if(o===$)o=h.r=h.a.c.a
r=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
r.toString
u.push(new E.e_(p.b,o===p.a,new C.f8r(h,p),p.c,r,g))}r=B.a([],f)
for(n=x.G,q=0;q<10;++q){m=D.cdp[q]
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
h.w=o}i=new B.ay(j,A.d.gH(o).B(0,A.d.gH(m))?2.5:1,A.r,-1)
r.push(B.ax(g,B.r(g,g,A.f,g,g,new B.q(g,g,new B.bD(i,i,i,i),g,g,new B.ab(A.aC,A.aH,A.x,m,g,g),A.a7),g,k,g,I.amD,g,g,g,l),A.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new C.f8s(h,m),g,g,g,g,g,g,!1,A.a3))}u=B.a([t,s,new E.fj(u,"STYLE",g),new E.fj(r,"THEME",g),A.ak],f)
t=h.ch
if(t>=0){s=B.p(6)
a0=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
a0.toString
u.push(new B.C(A.jY,B.x(B.a([B.bB(s,B.km(A.bC,g,a0,8,g,t,g),A.ap),A.at,B.c("Making your GIF\u2026 "+A.h.R(h.ch*100)+"%",g,g,g,g,g,g,A.qc,g,g,g)],f),A.m,g,A.e,A.j,0,A.p),g))}else{f=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
f.toString
u.push(new B.a6(1/0,g,B.dp(A.nU,g,D.hhg,h.gcbm(),B.br(f,g,g,g,A.w,g,A.ks,g,g,g,g,g)),g))}return E.lW(e,w,"A scene that builds itself. Everything on it is yours to change.\n\nStyle switches how it builds: Fold, Flip, Rise, Assemble, Spin or Pop. Theme changes the colours. Edit lets you write your own words and pick your own pictures for the three slabs.\n\nDrag the timeline to scrub through it, change the speed, pause on any moment, and Share saves a picture of your scene.",new B.dS(new B.an(A.a0,g,A.b_,A.t,v,g),h.f),d,B.x(u,A.m,g,A.e,A.O,0,A.p))},
bDf(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=2;r>=0;--r){q=D.nX[r]
p=A.h.D((1-A.ej.az(0,A.h.D((a0-q)/(q+0.15-q),0,1)))*3.141592653589793/2,-0.1,1.5707963267948966)
o=A.h.D(p/1.5707963267948966,0,1)
q=D.nX[r]
n=q+0.12
m=A.h.D((a0-n)/(q+0.2-n),0,1)
n=D.nX[r]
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
i=D.nX[r]
h=i+0.1
if(A.h.D((a0-h)/(i+0.3-h),0,1)>0){i=D.nX[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)<1
i=h}else i=!1
if(i){i=D.nX[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)
i=h}else i=-1
e.push(new B.cS(0,r*118,0,f,f,f,new B.kK(q,new B.j8(n,f,A.aZ,!0,f,new C.Rr(a2,112,w,l,k,j,o,m*s,i,f),f),f),f))}for(r=1;r<3;++r){v=D.nX[r]
u=v-0.02
g=A.h.D((a0-u)/(v+0.1-u),0,1)
u=A.d.gH(w)
v=D.nX[r]
t=v+0.12
e.push(new B.cS(0,r*118-3-2,0,f,f,4,new B.mX(new C.btV(u,g,1-A.h.D((a0-t)/(v+0.22-t),0,1),f),f,A.aw,f,f),f))}return new B.a6(a2,358,new B.an(A.a0,f,A.ac,A.f,e,f),f)},
bU6(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=0;r<3;++r){q=D.vn[r]
p=A.qK.az(0,A.h.D((a0-q)/(q+0.17-q),0,1))
o=(1-p)*3.141592653589793
n=1+Math.sin(p*3.141592653589793)*0.08
q=D.vn[r]
m=q+0.15
l=A.h.D((a0-m)/(q+0.25-m),0,1)
m=D.vn[r]
q=m-0.03
q=A.h.D((a0-q)/(m+0.01-q),0,1)
m=B.dA()
k=m.a
k.$flags&2&&B.aj(k)
k[11]=0.0011
m.kZ(n,n,n,1)
m.fX(o)
if(o<1.5707963267948966){k=v[r]
j=u[r]
i=t[r]
h=Math.sin(o)
g=p>0.5&&p<1?(p-0.5)*2:-1
g=new C.Rr(a2,108,w,k,j,i,h*0.5,l*s,g,f)
k=g}else{k=B.dA()
k.fX(3.141592653589793)
k=new B.j8(k,f,A.A,!0,f,new C.buQ(a2,108,w,f),f)}e.push(new B.cS(0,r*130,0,f,f,f,new B.kK(q,new B.j8(m,f,A.A,!0,f,k,f),f),f))}return new B.a6(a2,378,new B.an(A.a0,f,A.ac,A.f,e,f),f)},
cGK(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=Math.min(300,g*0.95),l=B.a([],x.n)
for(w=0;w<3;++w){v=D.a60[w]
l.push(A.cn.az(0,A.h.D((e-v)/(v+0.2-v),0,1)))}v=B.a([B.bT(0,B.b4(n,n,n,new C.bxp(d.d,l,D.aC2,m,C.bui(e,0.4,0.62),f,C.bui(e,0.45,0.7),n),A.aw),0,0,0)],x.p)
for(u=d.e,t=g*0.23,s=m+36,w=0;w<3;++w){r=C.heL(g,w)
q=D.aC2[w]
p=l[w]
o=p>0.85?1:0
v.push(new B.cS(r,s-q*m*p+12,n,n,t,n,new B.kK(o,B.W(u[w],A.c,n,n,n,26),n),n))}for(l=m+52,u=d.f,w=0;w<3;++w){s=C.heL(g,w)
r=D.a60[w]
q=r+0.15
v.push(new B.cS(s,l,n,n,t,n,new B.kK(A.h.D((e-q)/(r+0.25-q),0,1),B.c(u[w],n,n,n,n,n,n,A.WR,A.K,n,n),n),n))}return new B.a6(g,m+90,new B.an(A.a0,n,A.ac,A.f,v,n),n)},
bJs(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5*0.62,d=(1-A.cn.az(0,C.bui(a3,0.02,0.5)))*3.141592653589793*3+a3*1.6,a0=B.a([],x.p),a1=a2.d
a0.push(B.bT(0,B.at(B.dT(B.b4(f,f,f,new C.btk(A.d.gH(a1),C.bui(a3,0,0.2),a4,f),new B.au(a5*0.95,70)),D.ezc),f,f,f),0,0,0))
w=B.a([],x.fT)
for(v=a2.e,u=a2.f,t=a2.r,s=0.5+0.5*a4,r=a3*3,q=0;q<3;++q){p=q*2*3.141592653589793/3+d
o=(Math.cos(p)+1)/2
n=Math.sin(p)
m=q*0.06
l=0.02+m
k=A.h.D((a3-l)/(0.12+m-l),0,1)
j=A.dN.az(0,A.h.D((o-0.7)/0.3,0,1))
l=B.dA()
m=l.a
m.$flags&2&&B.aj(m)
m[11]=0.001
l.fX(-Math.sin(p)*0.7)
m=0.68+0.32*o
l.kZ(m,m,m,1)
m=v[q]
i=u[q]
h=t[q]
g=j>0.5?A.h.F(r,1):-1
w.push(new B.y(o,new B.cS(0,0,0,0,f,f,new B.cv(A.A,f,f,new B.kK(k*(0.45+0.55*o),B.dT(new B.j8(l,f,A.A,!0,f,new C.Rr(e,100,a1,m,i,h,1-o,j*s,g,f),f),new B.k(n*a5*0.34,-o*18)),f),f),f)))}A.d.b_(w,new C.f7Z())
A.d.u(a0,new B.O(w,new C.f8_(),x.fR))
return new B.a6(a5,330,new B.an(A.a0,f,A.ac,A.f,a0,f),f)},
cbk(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a4*0.86,a0=B.a([],x.p)
for(w=a1.d,v=a1.e,u=a1.f,t=a1.r,s=0.4+0.6*a3,r=d+120,q=0;q<3;++q){p=D.vn[q]
o=A.h.D((a2-p)/(p+0.22-p),0,1)
n=A.mD.az(0,o)
p=Math.sin(o*3.141592653589793*6)
m=D.vn[q]
m=A.h.D((a2-m)/(m+0.02-m),0,1)
l=D.aEc[q]
k=B.dA()
k.nQ(p*(1-o)*0.06)
p=Math.max(0.01,n)
k.kZ(p,p,p,1)
p=v[q]
j=u[q]
i=t[q]
h=D.vn[q]
g=h+0.1
g=A.h.D((a2-g)/(h+0.25-g),0,1)
h=o>0.6?(o-0.6)/0.4:-1
a0.push(new B.cS(0,0,0,0,e,e,new B.cv(A.A,e,e,new B.kK(m,B.dT(new B.j8(k,e,A.A,!0,e,new C.Rr(d,92,w,p,j,i,0,g*s,h,e),e),new B.k(0,l)),e),e),e))
l=D.vn[q]
h=l+0.02
f=A.h.D((a2-h)/(l+0.3-h),0,1)
if(f>0&&f<1)a0.push(new B.cS(0,0,0,0,e,e,new B.cv(A.A,e,e,B.dT(new B.mX(new C.bdj(w,f,q,e),e,new B.au(r,212),e,e),new B.k(0,D.aEc[q])),e),e))}return new B.a6(a4,330,new B.an(A.a0,e,A.ac,A.f,a0,e),e)},
bG4(a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=b0*0.84,a5=[new B.k(-b0,-150),new B.k(b0,-40),D.ezh],a6=B.a([],x.p)
for(w=a7.d,v=a7.e,u=a7.f,t=a7.r,s=0.4+0.6*a9,r=0;r<3;++r){q=D.nX[r]
p=A.h.D((a8-q)/(q+0.2-q),0,1)
o=A.cn.az(0,p)
q=D.aEm[r]
n=a5[r]
m=n.a
n=n.b
l=1-o
k=l*l
j=2*l*o
i=o*o
h=(r&1)===0?2.8:-2.8
g=D.nX[r]
f=g+0.2
e=A.h.D((a8-f)/(g+0.3-f),0,1)
f=D.nX[r]
g=f-0.01
g=A.h.D((a8-g)/(f+0.03-g),0,1)
f=B.dA()
d=f.a
d.$flags&2&&B.aj(d)
d[11]=0.001
f.nQ(l*h+D.dsT[r]*o)
f.fX(l*0.9)
h=0.55+0.45*o
f.kZ(h,h,h,1)
h=v[r]
d=u[r]
a0=t[r]
a1=p>0.7?(p-0.7)/0.3:-1
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cv(A.A,a3,a3,new B.kK(g,B.dT(new B.j8(f,a3,A.A,!0,a3,new C.Rr(a4,96,w,h,d,a0,l*0.4,e*s,a1,a3),a3),new B.k(k*m+j*(m*0.35)+i*0,k*n+j*(n*0.2-90)+i*q)),a3),a3),a3))
q=D.nX[r]
i=q+0.17
a2=A.h.D((a8-i)/(q+0.33-i),0,1)
if(a2>0&&a2<1){q=D.aEm[r]
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cv(A.A,a3,a3,B.dT(new B.mX(new C.btm(A.d.gH(w),a2,a3),a3,new B.au(a4,30),a3,a3),new B.k(0,q+48-4)),a3),a3))}}return new B.a6(b0,330,new B.an(A.a0,a3,A.ac,A.f,a6,a3),a3)}}
C.btV.prototype={
a2(d,e){var w,v,u,t,s,r=this,q=r.c
if(q<=0||r.d<=0)return
w=e.a/2
v=w*q
u=new B.a1(w-v,0,w+v,e.b)
q=B.bv(u,A.hq)
$.T()
t=B.L()
s=0.9*r.d
t.r=r.b.j(s).gp(0)
t.y=M.pA
d.ap(q,t)
t=B.bv(u,A.hq)
q=B.L()
q.r=A.c.j(s).gp(0)
d.ap(t,q)},
aH(d){return d.c!==this.c||d.d!==this.d}}
C.btk.prototype={
a2(d,e){var w,v,u=this.c,t=B.bX(e.ek(A.J),e.b*u,e.a*u)
$.T()
u=B.L()
u.b=A.ab
u.c=10
w=this.b
u.r=w.j(0.12+0.1*this.d).gp(0)
u.y=Y.Ph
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
aH(d){return!0}}
C.bdj.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.ek(A.J),h=this.c,g=A.cn.az(0,h)
$.T()
w=B.L()
w.b=A.ab
v=1-h
w.c=5*v
u=this.b
w.r=A.d.gH(u).j(0.6*v).gp(0)
d.O(i,40+g*e.a*0.42,w)
t=new B.e6()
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
aH(d){return!0}}
C.btm.prototype={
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
aH(d){return d.c!==this.c}}
C.bxp.prototype={
a2(d1,d2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=null,c2=c0.e,c3=c2+36,c4=d2.a,c5=c4*0.23,c6=c5*0.34,c7=c6*0.85,c8=-c6*0.5,c9=c3-4,d0=new B.a1(0,c9,0+c4,c9+60)
$.T()
c9=B.L()
w=c0.b
v=x.O
c9.san(new B.ab(A.aZ,A.b1,A.x,B.a([A.d.gH(w).j(0.18),A.L],v),c1,c1).aC(0,d0))
d1.aG(d0,c9)
c9=B.L()
c9.r=A.c.j(0.18).gp(0)
c9.c=1
d1.ag(new B.k(0,c3),new B.k(c4,c3),c9)
for(c9=c0.w,u=c9>0,t=(c5-16)/3,s=t-5,r=0.6+0.3*c0.r,q=c0.f,p=c3-14,o=x.v,n=c3+c8,m=c0.d,l=c3-6,k=c5+c7+8,j=l+16,i=c0.c,h=c9<1,g=d1.c,f=0;f<3;++f){e=i[f]
if(e<=0)continue
d=C.heL(c4,f)
a0=m[f]*c2*e
a1=d-4
a2=$.T()
a3=new B.ar(A.U,A.T,A.W,A.X,A.V)
a3.r=A.w.j(0.5).gp(0)
a3.y=A.mX
d1.c3(new B.a1(a1,l,a1+k,j),a3)
a3=c3-a0
a1=d+c5
a4=new B.a1(d,a3,a1,a3+a0)
a5=new B.ar(A.U,A.T,A.W,A.X,A.V)
a6=B.ap(A.d.gH(w),A.c,0.1)
a6.toString
a5.san(new B.ab(A.aZ,A.b1,A.x,B.a([a6,A.d.gak(w)],v),c1,c1).aC(0,a4))
d1.aG(a4,a5)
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
d1.aG(a4,b2)
d1.ae(a7,b2)
d1.ae(b1,b2)
b3=A.h.bb(a0/22)
for(a2=a3+6,a3=d+8,a5=q*b3*1.3,b4=0;b4<b3;++b4){b5=a5>b3-b4-1
for(a6=p-b4*22-12,a8=a6<a2,a9=a6+10,b6=0;b6<3;++b6){b7=a3+b6*t
if(a8)continue
b0=B.bv(new B.a1(b7,a6,b7+s,a9),A.hq)
$.T()
b8=new B.ar(A.U,A.T,A.W,A.X,A.V)
b8.r=(b5?A.c.j(r):A.w.j(0.22)).gp(0)
d1.ap(b0,b8)}}if(u&&h){a2=c3-a0*c9-14
b9=new B.a1(d,a2,a1,a2+28)
J.bq(g.save())
g.clipRect(B.hA(a4),$.l8()[1],!0)
$.T()
a2=new B.ar(A.U,A.T,A.W,A.X,A.V)
a2.san(new B.ab(A.aZ,A.b1,A.x,B.a([A.L,A.c.j(0.4),A.L],v),c1,c1).aC(0,b9))
d1.aG(b9,a2)
g.restore()}}},
aH(d){return!0}}
C.aPn.prototype={
aY(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.a25.prototype={
a8(){return"_Role."+this.b}}
C.qI.prototype={}
C.rt.prototype={}
C.Do.prototype={}
C.a02.prototype={}
C.agr.prototype={}
C.a2h.prototype={
ga_(d){return this.d}}
C.Dz.prototype={}
C.adk.prototype={}
C.adC.prototype={}
C.afw.prototype={}
C.bjX.prototype={
a4s(d,e,f,g,h){var w=this
if(!w.db||w.ax-w.dx<35)return
w.dx=w.ax
G.dH(d,"",e,g,h,f)},
bbj(d,e,f){return this.a4s(d,e,f,0,0.55)},
aE7(d,e,f,g){return this.a4s(d,e,f,0,g)},
bbk(d,e,f,g){return this.a4s(d,e,f,g,0.55)},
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
w.aZ()},
alK(d,e,f,g){var w="n"+this.ay++,v=new C.rt(w,e,f,g)
this.a.n(0,w,v)
this.aZ()
return v},
tB(d,e,f){return this.alK(0,e,f,0)},
U(d,e){var w=this
w.a.U(0,e)
A.d.bq(w.b,new C.drl(e))
A.d.bq(w.c,new C.drm(e))
w.aZ()},
bf9(d,e){var w,v,u
if(d===e)return!1
w=this.a
v=w.h(0,e)
u=w.h(0,d)
if(v==null||u==null)return!1
if(D.n3.h(0,v.b).c===D.yc)return!1
w=this.b
if(A.d.aS(w,new C.dri(d,e)))return!1
w.push(new C.Do(d,e))
this.aZ()
return!0},
c3a(d){var w
if(d.b==="beat")return D.cm1[A.n.F(d.d,4)]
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
t=D.aEC[v]
s=!0
switch(g.b){case"light":w=j.f
w.push(new C.Dz(u,t,j.ax,90))
w.push(new C.Dz(u,A.c,j.ax,50))
for(w=j.at,v=j.e,r=0;r<12;++r){q=w.ah()*3.141592653589793*2
v.push(new C.a2h(u,new B.k(Math.cos(q)*110,Math.sin(q)*110),t,4,600,j.ax))}j.bbj(261.63*Math.pow(2,([0,4,7,12,16,19][A.n.F(g.d,6)]+12)/12),220,i)
break
case"burst":for(w=j.at,v=j.e,r=0;r<70;++r){q=w.ah()*3.141592653589793*2
p=100+w.ah()*320
o=Math.cos(q)
n=Math.sin(q)
m=B.ap(t,A.c,w.ah()*0.5)
m.toString
v.push(new C.a2h(u,new B.k(o*p,n*p),m,3+w.ah()*4.5,1000+w.aL(700),j.ax))}j.f.push(new C.Dz(u,t,j.ax,120))
j.aE7(120,200,"noise",0.5)
j.bbj(261.63*Math.pow(2,([7,12,16,19][w.aL(4)]+12)/12),260,i)
break
case"ripple":w=j.f
w.push(new C.Dz(u,t,j.ax,230))
w.push(new C.Dz(u,t,j.ax+160,160))
w.push(new C.Dz(u,t,j.ax+320,100))
j.bbk(180+j.at.aL(80),330,h,0.6)
break
case"ball":w=j.at
j.r.push(new C.adk(u,new B.k((w.ah()-0.5)*220,-260-w.ah()*180),t,j.ax))
j.bbk(300+w.aL(300),110,h,0.8)
break
case"comet":w=j.at
q=w.ah()*3.141592653589793*2
j.w.push(new C.adC(u,u.X(0,new B.k(Math.cos(q),Math.sin(q)).aD(0,260+w.ah()*200)),t,j.ax))
j.a4s(380,400,i,2,0.4)
break
case"shake":j.ch=j.ax+450
B.fX()
j.a4s(70,260,h,0.5,0.9)
break
case"pop":j.x.push(new C.afw(u,D.aDZ[v],t,j.ax))
j.aE7(261.63*Math.pow(2,([0,5,9,12][j.at.aL(4)]+12)/12),150,"square",0.35)
break
case"wash":j.cx=t
j.CW=j.ax+800
j.aE7(261.63*Math.pow(2,0)+40,420,i,0.4)
break
case"echo":l=D.ci5[A.n.F(w,3)]
for(k=1;k<=3;++k)j.cwJ(d,j.ax+l*k,!0)
break
case"delay":for(w=A.d.gad(j.b),v=new B.eo(w,new C.drj(d));v.A();)j.aCC(w.gN(0),j.ax+D.cuy[A.n.F(g.d,4)])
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
case"chance":s=j.at.aL(100)<D.cM_[A.n.F(g.d,3)]
break
default:break}if(s)for(w=A.d.gad(j.b),v=new B.eo(w,new C.drk(d));v.A();)j.aCC(w.gN(0),j.ax)
w=j.e
v=w.length
if(v>700)A.d.yd(w,0,v-700)},
cwJ(d,e,f){var w=this.c
if(w.length>260)return
w.push(new C.a02(e,"~"+d))},
aCC(d,e){var w,v,u=this.c
if(u.length>260)return
w=e+260
v=d.b
this.d.push(new C.agr(d.a,v,e,w))
u.push(new C.a02(w,v))},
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
q=B.A(new B.X(w,new C.drn(o),v),v.k("K.E"))
if(q.length!==0){A.d.bq(w,new C.dro(o))
for(w=q.length,v=o.b,t=0;t<q.length;q.length===w||(0,B.H)(q),++t){u=q[t].b
if(A.a.Z(u,"~")){p=A.a.aX(u,1)
for(u=A.d.gad(v),r=new B.eo(u,new C.drp(p));r.A();)o.aCC(u.gN(0),o.ax)}else o.aHK(u)}}A.d.bq(o.d,new C.drq(o))
A.d.bq(o.e,new C.drr(o))
A.d.bq(o.f,new C.drs(o))
A.d.bq(o.w,new C.drt(o))
A.d.bq(o.x,new C.dru(o))
A.d.bq(o.r,new C.drv(o))
o.aZ()},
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
for(v=this.a,v=new B.dv(v,v.r,v.e),u=x.N,t=x.K;v.A();){s=v.d
r=s.a
q=s.b
p=s.c
m.push(B.J(["id",r,"k",q,"x",p.a/l,"y",p.b/w,"p",s.d],u,t))}v=B.a([],x.E)
for(t=this.b,s=t.length,r=x.s,o=0;o<t.length;t.length===s||(0,B.H)(t),++o){n=t[o]
v.push(B.a([n.a,n.b],r))}return A.S.au(B.J(["nodes",m,"edges",v],u,x.ew),null)},
US(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
try{w=x.P.a(A.S.aN(0,d,null))
k.a6(0)
for(o=x.j,n=J.aJ(o.a(J.t(w,"nodes"))),m=k.a;n.A();){v=n.gN(n)
u=B.v(J.t(v,"k"))
if(!D.n3.am(0,u))continue
t=B.v(J.t(v,"id"))
m.n(0,t,new C.rt(t,u,new B.k(B.d2(J.t(v,"x"))*k.cy.a,B.d2(J.t(v,"y"))*k.cy.b),A.h.M(B.d2(J.t(v,"p")))))
s=B.co(B.aF(t,"n",""),null)
if(s!=null&&s>=k.ay)k.ay=s+1}for(o=J.aJ(o.a(J.t(w,"edges"))),n=k.b;o.A();){r=o.gN(o)
q=B.v(J.t(r,0))
p=B.v(J.t(r,1))
if(m.am(0,q)&&m.am(0,p))n.push(new C.Do(q,p))}k.aZ()
return!0}catch(l){return!1}},
cWp(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this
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
l.aZ()
w.push(n)}for(v=f.length,t=0;t<v;++t){m=f[t]
l.bf9(w[m.a],w[m.b])}},
ga_(d){return this.cy}}
C.GU.prototype={}
C.Xu.prototype={
S(){var w=x.N,v=B.a([],x.eW),u=B.a([],x.fY),t=B.a([],x.fr),s=B.a([],x.e4),r=B.a([],x.cd),q=B.a([],x.a_),p=B.a([],x.ba),o=B.a([],x.ac),n=x.S
return new C.aGA(new C.bjX(B.S(w,x.f3),v,u,t,s,r,q,p,o,B.S(w,n),B.S(w,n),B.S(w,n),B.S(w,n),A.d6,A.L,A.aw,$.aA()),A.bA,A.J,A.J,A.M,null,null)}}
C.aGA.prototype={
ae6(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$ae6=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=B
m=J
w=6
return B.b(B.aB(),$async$ae6)
case 6:q=n.kx(m.t(e.a,"ngmy_core_lab_coach_v1"))
r=q===!0
if(!r&&s.c!=null)s.l(new C.euV(s))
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
w=u}for(;;)switch(w){case 0:s.l(new C.euK(s))
u=3
w=6
return B.b(B.aB(),$async$ab7)
case 6:e.aE("Bool","ngmy_core_lab_coach_v1",!0)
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
v=""+n.a+"|"+o.length+"|"+new B.ba(n,w).cL(0,0,new C.euM())+"|"+A.d.cL(o,0,new C.euN())
if(v===p.ch)return p.CW
u=new C.euQ()
t=x.s
s=B.a([],t)
r=new C.euR(p,s,u)
for(n=new B.ba(n,w).gad(0),w=new B.eo(n,new C.euO());w.A();){q=n.gN(0)
if(!A.d.aS(o,new C.euP(q)))s.push(B.v(u.$1(q))+"  \u2192  (not connected: drag from its right dot)")
else r.$3(q,B.a([u.$1(q)],t),0)}p.ch=v
return p.CW=B.cF(s,0,B.ds(5,"count",x.S),x.N).d1(0)},
a1(){var w,v=this
v.a3()
v.ae6()
v.d.db=v.ay
w=v.qj(new C.evk(v))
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
case 6:q=m.b_(l.t(f.a,"ngmy_core_reaction_lab_v1"))
if(q!=null&&q.length!==0)r=o.US(q)
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:if(!r||o.a.a===0)s.aZY(A.d.gH(D.aDo))
if(s.c!=null)s.l(new C.euU())
return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$adE,v)},
aZY(d){this.d.cWp(0,d.c,d.d)
this.Ft()},
Ft(){var w=this.as
if(w!=null)w.a5(0)
this.as=B.cG(A.mc,new C.euG(this))},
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
ckC(d){var w,v,u,t,s,r=this.d.a,q=B.a0(r).k("ba<2>")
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
for(w=this.d.a,w=new B.dv(w,w.r,w.e),v=d.a,u=d.b,t=null,s=46;w.A();){r=w.d
if(D.n3.h(0,r.b).c===D.yc)continue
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
m=C.hEy(new B.k(n.a+36,n.b+0),new B.k(m.a-36,m.b),o/24)
n=m.a-u
m=m.b-t
if(Math.sqrt(n*n+m*m)<15)return s}}return null},
cEt(d){var w,v,u,t,s,r,q=this,p=q.azr(d)
if(p!=null){w=q.d
v=w.a.h(0,p)
v.toString
B.f8()
u=v.b
if(u==="button"){w.aHK(p)
return}if(q.r)return
t=D.n3.h(0,u)
s=t.e.length
if(!(s!==0))if(t.c===D.rA)s=6
else s=1
v.d=A.n.F(v.d+1,s)
w.aZ()
q.Ft()
return}if(q.r)return
r=q.cbt(d)
if(r!=null){w=q.d
A.d.cO(w.b,r)
w.aZ()
q.Ft()}},
cm0(d){var w,v,u=this
if(u.r)return
u.at=!1
w=u.ckC(d)
if(w!=null){u.z=w
u.Q=d
return}v=u.azr(d)
if(v!=null){u.x=v
u.y=u.d.a.h(0,v).c.av(0,d)}},
cm1(d){var w,v,u,t,s=this
if(s.z!=null){s.Q=d
s.d.aZ()}else{w=s.x
if(w!=null){v=s.d
u=v.a.h(0,w)
if(u==null)return
t=v.cy
u.c=new B.k(A.h.D(d.a+s.y.a,46,t.a-46),A.h.D(d.b+s.y.b,46,t.b-60))
s.at=!0
v.aZ()}}},
b4q(){var w,v,u=this
if(u.z!=null){w=u.c2q(u.Q)
if(w!=null){v=u.z
v.toString
v=u.d.bf9(v,w)}else v=!1
if(v){B.kl()
u.Ft()}u.z=null
u.d.aZ()}else if(u.x!=null){if(u.at)u.Ft()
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
B.jM()
p=t.c
p.toString
w=3
return B.b(B.bW(L.m7,null,new C.euX(q),p,!0,!0,!1,A.lP,!1,!1,x.y),$async$aek)
case 3:if(f===!0){r.U(0,s)
t.Ft()}case 1:return B.h(u,v)}})
return B.i($async$aek,v)},
cbr(d){var w,v,u
if(!this.w)return
w=this.d
v=w.cy
u=w.at
w.tB(0,d,new B.k(v.a*(0.25+u.ah()*0.5),v.b*(0.2+u.ah()*0.55)))
B.f8()
this.Ft()},
aij(){var w=0,v=B.j(x.H),u=this,t,s
var $async$aij=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return B.b(B.bW(L.m7,null,new C.euZ(),s,!0,!0,!0,A.lP,!1,!1,x.es),$async$aij)
case 2:t=e
if(t!=null)u.aZY(t)
return B.h(null,v)}})
return B.i($async$aij,v)},
afH(d){var w=0,v=B.j(x.H),u=this,t
var $async$afH=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cp(null,null,!0,null,new C.euJ(),t,null,!0,!0,x.y),$async$afH)
case 2:if(f===!0){u.d.a6(0)
u.Ft()}return B.h(null,v)}})
return B.i($async$afH,v)},
C(d){var w=this,v=null,u=B.a([B.ajY(w.r?new B.bJ(A.a5,v,v,new B.C(A.Hw,B.iA(D.bZ8,D.h_m,new C.evi(w),v),v),v):w.cbu(),A.b4,A.iL),B.E(B.ch(new C.evj(w)),1)],x.p)
if(!w.r)u.push(w.czd())
return B.cc(v,A.c4,B.bo(!0,B.x(u,A.m,v,A.e,A.j,0,A.p),!0,!1,A.af,!0,!0),v,!1,!1,v,v)},
bLa(){var w=null,v=new C.euL(),u=A.w.j(0.7),t=B.p(26),s=B.M(A.bt.j(0.5),A.r,1)
return B.bT(0,B.ex(B.at(B.r(w,B.cf(B.x(B.a([D.hau,A.at,D.hi1,A.ay,v.$4(A.n_,A.bt,"1. Something starts it","Clock sends a signal on its own. Button sends one when you tap it. Dice sends them at random."),v.$4(V.Dq,A.cu,"2. Something can change it","Delay holds it back. Echo repeats it. Every 3rd and Chance let only some through."),v.$4(A.kv,A.cb,"3. Something shows it","Burst, Ripple, Light, Ball, Comet, Shake, Pop and Wash are the reactions you see and hear."),v.$4(F.Q6,A.bv,"4. You connect them","Drag from the right dot of one part to the left dot of the next. Tap a wire to cut it, tap a part to change its setting, press and hold a part to remove it."),D.hhj,new B.bJ(A.a8,w,w,B.bM(!1,D.h7H,w,w,!0,w,w,w,this.gbL3(),w,w),w)],x.p),A.B,w,A.e,A.O,0,A.p),A.t,w,A.y,w,w,w,w,w,A.ah),A.f,w,A.YF,new B.q(L.m7,w,s,t,w,w,A.o),w,w,w,A.f7,A7.ao0,w,w,w),w,w,w),u,!0),0,0,0)},
cbu(){var w=this,v=null,u=B.aK(v,v,v,v,Ao.n1,v,v,v,new C.ev4(w),v,v,v,v,v,v),t=w.aaC(A.Dg,"How it works",new C.ev5(w),!0),s=w.ay?T.nS:A0.tr
return new B.C(D.bJA,B.B(B.a([u,D.bLb,t,w.aaC(s,"Sound",new C.ev6(w),!0),w.aaC(A.e7,"Ideas",w.gcpE(),!0),w.aaC(I.x2,"Clear",w.gcbs(w),!0),w.aQH(A.fO,"Show",new C.ev7(w),!0,!0)],x.p),A.m,v,A.e,A.j,0,v,v),v)},
aQH(d,e,f,g,h){var w=null,v=h?A.bt:A.c.j(0.08),u=B.p(14),t=B.p(14),s=B.a([B.W(d,h?A.w:A.c,w,w,w,20)],x.p)
return new B.C(Aj.wT,B.aI(!1,A.a4,!0,u,B.aM(!1,t,!0,B.fG(new B.C(new B.R(8,8,8,8),B.B(s,A.m,w,A.e,A.O,0,w,w),w),w,e,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),A.f,v,0,w,w,w,w,w,A.aj),w)},
aaC(d,e,f,g){return this.aQH(d,e,f,g,!1)},
czd(){var w=null,v=new C.ev0(this),u=A.c.j(0.08)
return B.r(w,B.cf(B.B(B.a([v.$2("START",D.yc),v.$2("CHANGE",D.Fv),v.$2("REACT",D.rA)],x.p),A.B,w,A.e,A.j,0,w,w),A.t,w,A.y,w,w,w,w,w,A.aK),A.f,w,w,new B.q(L.Cb,w,new B.bD(new B.ay(u,1,A.r,-1),A.a1,A.a1,A.a1),w,w,w,A.o),w,w,w,w,D.bEy,w,w,w)},
cze(d){var w,v,u,t,s=null,r=D.n3.h(0,d)
r.toString
w=B.p(14)
v=r.d
u=B.a([v.j(0.32),v.j(0.1)],x.O)
t=B.M(v.j(0.5),A.r,1)
return new B.C(A.eN,B.ax(s,B.r(s,B.x(B.a([B.W(r.b,v,s,s,s,22),A.cT,B.c(r.a,s,1,A.a2,s,s,s,D.aYp,s,s,s)],x.p),A.m,s,A.e,A.O,0,A.p),A.f,s,s,new B.q(s,s,t,w,s,new B.ab(A.aZ,A.b1,A.x,u,s,s),A.o),s,s,s,s,A.hw,s,s,62),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.ev_(this,d),s,s,s,s,s,s,!1,A.a3),s)}}
C.bjY.prototype={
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
b7.aG(new B.a1(0,0,0+t,0+w),p)}for(w=b4.b,t=w.length,q=x.O,p=x.v,o=b4.a,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){m=w[n]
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
a1=D.n3.h(0,l.b).d
a2=D.n3.h(0,k.b).d
f=new B.ar(A.U,A.T,A.W,A.X,A.V)
f.b=A.ab
f.c=3
f.d=A.bF
e=B.a([a1.j(0.55),a2.j(0.55)],q)
h=B.re(new B.k(i,j),new B.k(g,h))
f.san(new B.ab(A.a5,A.a8,A.x,e,b3,b3).aC(0,new B.a1(h.a-2,h.b-2,h.c+2,h.d+2)))
b7.ae(d,f)}for(w=b4.d,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){a3=w[n]
l=o.h(0,a3.a)
k=o.h(0,a3.b)
if(l==null||k==null)continue
j=a3.c
a4=A.h.D((b5-j)/(a3.d-j),0,1)
j=l.c
i=k.c
a5=C.hEy(new B.k(j.a+36,j.b+0),new B.k(i.a-36,i.b),a4)
$.T()
i=new B.ar(A.U,A.T,A.W,A.X,A.V)
i.r=A.c.j(0.35).gp(0)
i.y=M.pA
b7.O(a5,8,i)
i=new B.ar(A.U,A.T,A.W,A.X,A.V)
i.r=A.c.gp(0)
b7.O(a5,4,i)}a6=b2.d.$0()
if(a6!=null&&o.h(0,a6)!=null){a7=o.h(0,a6).c.X(0,D.K9)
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
p=A.e6.az(0,v)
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
i=B.l_(p,j,A.e6.az(0,v))
i.toString
j=B.l_(p,j,A.e6.az(0,A.h.D(v-0.35,0,1)))
j.toString
$.T()
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.c=5
p.d=A.bF
h=b0.c
g=B.a([h.j(0),h],q)
f=B.re(j,i)
p.san(new B.ab(A.a5,A.a8,A.x,g,b3,b3).aC(0,new B.a1(f.a-4,f.b-4,f.c+4,f.d+4)))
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
p.san(new B.c_(Ac.Bt,0.5,A.x,b3,0,B.a([A.c,i],q),b3,b3).aC(0,B.c0(k.a,8)))
b7.O(j,8,p)}for(b4=b4.x,w=b4.length,n=0;n<b4.length;b4.length===w||(0,B.H)(b4),++n){a5=b4[n]
v=A.h.D((b5-a5.d)/1000,0,1)
t=1-v
b1=C.bjZ(a5.b,26+8*t,a5.c.j(t),b3,b3,A.u)
t=a5.a
q=b1.b
p=q.c
q=q.a.c
b1.a2(b7,new B.k(t.a-p/2,t.b-(40+60*v+q.gb2(q)/2)))}for(b4=new B.dv(o,o.r,o.e);b4.A();)b2.clv(b7,b4.d,b5)
b6.restore()},
clv(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.b,h=D.n3.h(0,i)
h.toString
w=k.b.y.h(0,e.a)
v=w==null?0:A.h.D(1-(f-w)/520,0,1)
u=B.bX(e.c,64,64)
t=B.bv(u,A.hU)
s=t.eN(A.cH)
$.T()
r=B.L()
r.r=A.w.j(0.55).gp(0)
r.y=A.mX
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
r.san(new B.ab(A.aZ,A.b1,A.x,B.a([s,p],x.O),j,j).aC(0,u))
d.ap(t,r)
r=B.L()
r.b=A.ab
r.c=1.2
r.r=A.c.j(0.35).gp(0)
d.ap(t,r)
r=h.b
p=e.c
o=C.bjZ(B.ly(r.a),30,A.c,r.b,j,A.F)
r=o.b
s=r.c
r=r.a.c
o.a2(d,p.av(0,new B.k(s/2,r.gb2(r)/2)))
n=C.bjZ(h.a,11,A.c,j,j,A.F)
n.a2(d,e.c.X(0,new B.k(-n.b.c/2,40)))
s=h.e
r=s.length
if(r!==0)m=s[A.n.F(e.d,r)]
else m=i==="pop"?D.aDZ[A.n.F(e.d,6)]:j
h=h.c
if(h===D.rA){s=e.c.X(0,new B.k(0,62))
r=B.L()
r.r=D.aEC[A.n.F(e.d,6)].gp(0)
d.O(s,5,r)}else if(m!=null){l=C.bjZ(m,9.5,A.aF,j,j,A.P)
l.a2(d,e.c.X(0,new B.k(-l.b.c/2,54)))}if(i==="pop"){m.toString
l=C.bjZ(m,9.5,A.aF,j,j,A.P)
l.a2(d,e.c.X(0,new B.k(-l.b.c/2,54)))}if(k.c)return
if(h!==D.yc)k.b59(d,e.c.av(0,D.K9),q)
k.b59(d,e.c.X(0,D.K9),q)},
b59(d,e,f){var w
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
aH(d){return!0}}
C.aOw.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.el.prototype={}
C.u4.prototype={
asK(d,e,f,g){var w=this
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
C.ad6.prototype={}
C.a6c.prototype={
bh3(d,e,f){var w,v,u,t=this.r,s=this.f,r=0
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
s.r-=d}A.d.bq(w,new C.bQK())},
alK(d,e,f,g){var w="p"+this.c++,v=new C.u4(w,e,f,g)
v.asK(w,e,f,g)
this.a.push(v)
return v},
U(d,e){A.d.U(this.a,e)
A.d.bq(this.b,new C.bQV(e))},
a6(d){A.d.a6(this.a)
A.d.a6(this.b)},
cNg(d,e,f,g,h){return A.d.aS(this.b,new C.bQQ(e,f,g,h))},
amB(d,e,f,g){var w
if(d===f||this.cNg(0,d,e,f,g))return null
w=new C.ad6(d,e,f,g)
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
apo(d){return this.N2(d)&&!d.x&&d.cx>this.AY(d)},
b9p(d){switch(d.b){case"battery":return 0.4+d.e*0.05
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
if((r==="buck"||r==="regulator")&&!q.x&&q.db===0&&q.dx===0){p=new B.X(v,new C.bQW(a2),t).cL(0,0,new C.bQX(a2))
q.cy=Math.max(0,p-(r==="regulator"?5:q.e))}}for(u=a4*0.25,s=0;s<r;++s){q=v[s]
if(q.b==="crank")q.f=Math.max(0,q.f-u)}u=x.S
o=B.S(x.N,u)
n=new C.bQZ(o)
m=B.a([],x.t)
l=new C.bQY(m)
for(t=v.length,s=0;s<v.length;v.length===t||(0,B.H)(v),++s){q=v[s]
n.$2(q,0)
n.$2(q,1)}for(k=0;k<o.a;++k)m.push(k)
for(t=a2.b,r=t.length,s=0;s<t.length;t.length===r||(0,B.H)(t),++s){j=t[s]
i=l.$1(n.$2(j.a,j.b))
h=l.$1(n.$2(j.c,j.d))
if(i!==h)m[i]=h}g=B.S(u,u)
f=new C.bR0(g,l,n)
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
a2.b9l(e,d,w,!0)
for(u=v.length,a0=!1,s=0;s<u;++s){q=v[s]
t=q.b
if(!(t==="battery"||t==="solar"||t==="crank"||t==="turbine")||q.x){q.cx=0
continue}t=Math.max(0,-q.fr)
q.cx=t
a1=t/a2.AY(q)
t=a1>1?Math.min(4,(a1-1)*1.5):0
q.CW=t
if(t>0)a0=!0}if(a0)a2.b9l(e,d,w,!0)
a2.bRM(a4)},
b9l(b7,b8,b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=x.S,b4=B.S(x.N,b3),b5=new C.bQM(b4),b6=B.a([],x.t)
for(w=b2.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u){t=w[u]
b5.$2(t,0)
b5.$2(t,1)}for(s=0;s<b4.a;++s)b6.push(s)
r=new C.bQL(b6)
for(v=b2.b,q=v.length,u=0;u<v.length;v.length===q||(0,B.H)(v),++u){p=v[u]
o=r.$1(b5.$2(p.a,p.b))
n=r.$1(b5.$2(p.c,p.d))
if(o!==n)b6[o]=n}m=new C.bQO(B.S(b3,b3),r,b5)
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
if((a2==="battery"||a2==="solar"||a2==="crank"||a2==="turbine")&&!t.x){a3=1/(b2.b9p(t)*(1+t.CW))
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
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x){k=a1.aD8(o)/a1.b9p(o)
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x&&o.cx>a1.AY(o)&&a1.x<=0&&o.cx<k*0.55){a1.x=8
m=a1.e
if(m!=null)m.$2("overload",o)}if(k>0.3){m=o.cx
m=m>0.4&&m>k*0.55&&!a1.bJN(o)}else m=!1
l=o.Q
if(m){o.Q=l+r
a1.bh3(o,3,260)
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
if(D.fur.q(0,n)){m=o.fx>0?A.h.D((Math.abs(o.dy)-1)/6,0.15,1.4):0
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
bJN(d){return A.d.aS(this.a,new C.bQJ(d))},
uO(d,e){var w
d.x=!0
d.ay=e
this.bh3(d,34,300)
w=this.e
if(w!=null)w.$2("burn",d)},
blD(){var w,v,u,t
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
t.x=!1
t.ay=""
t.z=0}this.y.a6(0)},
aJx(d){var w=d.b
return D.aV8.q(0,w)||D.Aq.am(0,w)||w==="buck"||w==="regulator"},
biy(d){var w,v=!0
if(!this.N2(d)){w=d.b
if(w!=="led")if(w!=="diode")if(!(w==="buck"||w==="regulator")){v=D.Aq.h(0,w)
v=v==null?null:v.d
v=v===!0}}return v},
Wc(d,e){var w=this.b
return new B.X(w,new C.bR2(d,e),B.U(w).k("X<1>")).gI(0)},
rO(d){var w,v
if(d.x)return!1
w=d.b
if(D.Aq.am(0,w))return d.fx>0
v=d.fx
return v>(w==="led"?0.02:0.05)},
bgz(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.b,g=$.qS().h(0,h).b
if(d.x){h=d.ay
return(h.length===0?"The "+g+" burnt out.":h)+" Press the spanner at the top to fit a new one."}if(!i.aJx(d)||i.rO(d))return null
w=i.Wc(d,0)
v=i.Wc(d,1)
u=w===0
if(u&&v===0)return"The "+g+" is not connected to anything yet. Drag a wire from one of its round dots to a battery, and another wire from its other dot back to the battery, so the electricity can go round a full loop."
if(u||v===0){h=u?"left (+)":"right"
return"Only one end of the "+g+" is wired. Electricity needs a full loop, so wire the "+h+" dot as well, and bring it back to the battery."}u=i.a
t=B.U(u).k("X<1>")
s=B.A(new B.X(u,i.gcVX(),t),t.k("K.E"))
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
if(n.e===1.5&&n.as<=0.02&&i.Wc(n,0)+i.Wc(n,1)>0){if(n.dy<-0.3)return"The flat 1.5 V battery is wired backwards. Join the + of the solar panel to the + of the battery, and the \u2212 to the \u2212, to charge it."
return"The 1.5 V battery is flat (empty), so it gives no power yet. Charge it first: wire a solar panel to it (+ to +, \u2212 to \u2212) and wait until it is full, then wire it to the "+g+"."}}for(t=i.Nd("switch"),o=J.aJ(t.a),t=new B.eo(o,t.b);t.A();)if(!o.gN(o).w)return"A switch in the circuit is open (off), so the loop is broken. Tap the switch to close it."
for(t=u.length,m=0;m<t;++m){l=u[m]
if(l.x&&l!==d)return"The "+$.qS().h(0,l.b).b+" in the circuit has burnt out, which breaks the loop. Press the spanner at the top to repair it."}for(t=s.length,m=0;m<t;++m){k=s[m]
o=k.b
if(o==="solar"&&k.f<0.05)return"The solar panel has no light. Turn the sunlight up."
if(o==="turbine"&&k.f<0.05)return"The wind turbine has no wind. Turn the wind up."
if(o==="crank"&&k.f<0.05)return"The hand crank has stopped. Tap it again and again to spin it."}for(m=0;m<t;++m){k=s[m]
o=k.b
if((o==="battery"||o==="solar"||o==="crank"||o==="turbine")&&!k.x&&k.cx>i.AY(k))return"The "+$.qS().h(0,o).b+" is overloaded. Everything connected to it asks for "+A.h.a7(k.cx,2)+" amps, but it can only give about "+A.h.a7(i.AY(k),2)+" amps, so its volts sag and the "+g+" does not get enough. Take some gadgets off, or use a bigger battery."}if(q!=null&&Math.abs(d.dy)<q.b&&Math.abs(d.fr)>0.0005){j=A.d.aS(u,new C.bQR(i,d))
h=q.b
h=h===A.h.b8(h)?""+A.h.R(h):B.v(h)
u=A.h.a7(Math.abs(d.dy),1)
t=j?", or take out parts that share the voltage with it":""
return"The "+g+" needs at least "+h+" volts but only gets "+u+" V. Use a bigger battery"+t+"."}if(h&&Math.abs(d.fr)>0.0005)return"An LED needs about 2 volts to light up but only gets "+A.h.a7(Math.abs(d.dy),1)+" V. Use a bigger battery."
if(Math.abs(d.fr)<0.0005)return"No current is flowing through the "+g+". The loop is not complete: follow the wires from the battery + through every part and back to the battery \u2212. A wire is probably missing or on the wrong dot."
return"The "+g+" is not getting enough power ("+A.h.a7(Math.abs(d.dy),1)+" V). Try a bigger battery."},
Nd(d){var w=this.a
return new B.X(w,new C.bQU(d),B.U(w).k("X<1>"))},
aJ8(d){return this.Nd(d).aS(0,new C.bQT(0.35))},
qu(d,e){return A.d.aS(this.a,new C.bQS(e))}}
C.akz.prototype={
a2(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=c1.a,b7=c1.b,b8=0+b6,b9=0+b7
$.T()
w=B.L()
w.r=F.nq.gp(0)
c0.aG(new B.a1(0,0,b8,b9),w)
w=C.ibk(c1)
v=$.hNe()
if(A.n.F(w.length,2)!==0)B.bf(B.dL('"points" must have an even number of values.',b5))
u=c0.b
if(u!=null)u.oz(v)
t=v.ni()
v=c0.c
v.drawPoints($.hO6()[0],w,t)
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
b4.cK1(c0,new B.k(n*b6+m*(42+l),o*b7),new B.k(j*b6+i*(42+h),k.d*b7),p,p===r)}u=b4.d
if(u!=null&&b4.e!=null){g=C.hSg(u.a,u.b,c1)
u=b4.e
u.toString
$.T()
s=B.L()
s.r=A.ae.gp(0)
s.c=3
s.d=A.bF
c0.ag(g,u,s)}for(u=w.a,s=u.length,r=b4.c,o=b4.r,n=x.v,q=0;q<u.length;u.length===s||(0,B.H)(u),++q){f=u[q]
m=f.c*b6
l=f.d*b7
if(f.Q>0){k=Math.sin(w.d*30)
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=F.Np.j(A.h.D(f.Q*0.45,0,0.6)).gp(0)
j.y=A.CW
c0.O(new B.k(m,l),46+14*k,j)}e=o.h(0,f.a)
if(e==null)e=1
J.bq(v.save())
v.translate(m,l)
k=A.h.D(A.mD.az(0,A.h.D(e,0,1)),0.01,1.4)
v.scale(k,k)
b4.cmz(c0,f,f===r)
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
b4.lN(c0,"!",new B.k(j+-3,i+-8),A.c,14)}if(!f.x)j=(D.aV8.q(0,k)||D.Aq.am(0,k)||k==="buck"||k==="regulator")&&!w.rO(f)&&w.Wc(f,0)+w.Wc(f,1)>0
else j=!1
if(j){m+=0
l+=-40
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=A.av.gp(0)
c0.O(new B.k(m,l),10,j)
b4.lN(c0,"!",new B.k(m+-3,l+-8),A.w,14)}for(a8=0;a8<2;++a8){m=f.c
l=a8===0
j=l?-1:1
i=D.mp.am(0,k)?(f.ch-1)*38:0
i=m*b6+j*(42+i)
j=f.d*b7
a9=new B.k(i,j)
$.T()
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=F.nq.gp(0)
c0.O(a9,7,m)
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.b=A.ab
m.c=2.4
m.r=(l&&w.biy(f)?A.c7:A.ae).gp(0)
c0.O(a9,6,m)
if(l&&w.biy(f))b4.lN(c0,"+",new B.k(i+-4,j+-22),A.c7,13)}}for(v=w.f,s=v.length,q=0;q<v.length;v.length===s||(0,B.H)(v),++q){b0=v[q]
r=b0.a*b6+b0.c
o=b0.b*b7+b0.d
b1=new B.k(r,o)
b2=A.h.D(b0.r/0.8,0,1)
n=B.ap(N.Of,F.a0d,b2)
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
l.y=A.Pi
c0.O(b1,4.5*b2+1,l)}if(A.d.aS(u,new C.bL3())){b3=A.d.cL(u,0,new C.bL4())
$.T()
b7=B.L()
b7.r=D.bjz.j(0.05+0.09*b3*(0.5+0.5*Math.sin(w.d*22))).gp(0)
c0.aG(new B.a1(0,0,b8,b9),b7)
b7="short|"+B.v(b6)
a9=$.aPV.h(0,b7)
if(a9==null){a9=B.h9(b5,A.cM,b5,b5,b5,D.fFu,A.a9,A.cg,b5,A.e4,A.ci)
a9.nJ(b6-24)
$.aPV.n(0,b7,a9)}a9.a2(c0,new B.k(12,10))}},
lN(d,e,f,g,h){var w,v=null,u=e+"|"+g.m()+"|"+B.v(h)
if($.aPV.a>300)$.aPV.a6(0)
w=$.aPV.h(0,u)
if(w==null){w=B.h9(v,A.cM,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.n(v,v,g,v,v,v,v,v,v,v,v,h,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),e),A.a9,A.cg,v,A.e4,A.ci)
w.f3()
$.aPV.n(0,u,w)}w.a2(d,f)},
cK1(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new B.aG($.T().r,A.ai,null,null,B.a([],x.v))
e.E(new B.b0(a0.a,a0.b))
w=C.hK6(a0,a1,a2)
e.E(new B.cs(w.a,w.b,a1.a,a1.b))
v=a2.a
u=Math.abs(v.fr)
t=a2.c
s=Math.abs(t.fr)
r=u+s
q=u>0.003&&s>0.003
p=Math.max(v.Q,t.Q)
if(p>0.05){u=B.ap(A.aW,F.Np,A.h.D(p/1.2,0,1))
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
if(q){n=new B.amp(new B.uW(B.zG(e),!1,B.a([],x.l))).gH(0)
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
f=t[u].Wr(g)
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=A.c.gp(0)
d.O(f.a,2.6,j);++k}}},
a_p(d,e,f,g){var w,v,u,t
$.T()
w=B.L()
v=g?A.aZ:A.a5
u=g?A.b1:A.a8
t=B.ap(e,A.w,0.3)
t.toString
w.san(new B.ab(v,u,A.x,B.a([e,f,e,t],x.O),A.IX,null).aC(0,d))
return w},
b_F(d,e,f){return this.a_p(d,e,f,!0)},
c7o(d,e){return this.a_p(d,A.br,A.j_,e)},
ajq(d,e){var w,v,u
$.T()
w=B.L()
w.san(D.eMG.aC(0,B.c0(e,4.2)))
d.O(e,4.2,w)
w=e.X(0,D.eBQ)
v=e.X(0,D.eC_)
u=B.L()
u.r=A.cS.gp(0)
u.c=1.2
d.ag(w,v,u)},
cmz(c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=4294626325,b5=4286331629,b6=4287322667,b7=4293870660,b8=$.T(),b9=B.L()
b9.san(D.c8P.aC(0,D.fqG))
b9.c=3.4
b9.d=A.bF
w=B.L()
w.r=A.w.j(0.45).gp(0)
w.y=M.pA
c0.c3(D.fqw,w)
if(c2){w=B.bv(D.fqE,A.jF)
v=B.L()
v.r=A.c.j(0.14).gp(0)
c0.ap(w,v)}u=C.hon(c1)
c0.ag(new B.k(-u,0),D.eDn,b9)
c0.ag(D.eAv,new B.k(u,0),b9)
t=c1.x
w=c1.b
s=D.mp.am(0,w)&&c1.ch!==1
if(s){J.bq(c0.c.save())
c0.bS(0,c1.ch)}switch(w){case"battery":b2.bGv(c0,c1)
break
case"solar":r=B.bv(D.fqy,A.ka)
c0.ap(r,b2.a_p(new B.a1(r.a,r.b,r.c,r.d),A.cV,A.bO,!1))
b8=B.L()
w=B.ap(D.bnw,A.dv,0.25+0.55*c1.f)
w.toString
v=B.ap(D.bwW,A.m5,0.3+0.4*c1.f)
v.toString
b8.san(new B.ab(A.aC,A.aH,A.x,B.a([w,v],x.O),b3,b3).aC(0,D.aaF))
c0.aG(D.aaF,b8)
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
b8.r=A.eM.j(0.9).gp(0)
c0.O(D.eAz,4+4*w,b8)
break
case"crank":o=B.bv(D.fqi,A.fQ)
c0.ap(o,b2.b_F(new B.a1(o.a,o.b,o.c,o.d),A.bx,A.bQ))
b8=B.L()
b8.san(D.aTb.aC(0,B.c0(A.J,12)))
c0.O(A.J,12,b8)
n=new B.k(Math.cos(c1.y)*22,Math.sin(c1.y)*22)
b8=B.L()
b8.r=A.cI.gp(0)
b8.c=5
b8.d=A.bF
c0.ag(A.J,n,b8)
b8=B.L()
b8.san(D.eN0.aC(0,B.c0(n,7)))
c0.O(n,7,b8)
b2.ajq(c0,D.eDg)
b2.ajq(c0,D.eAj)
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
b8.san(D.eMI.aC(0,B.c0(A.J,4.5)))
c0.O(A.J,4.5,b8)
break
case"switch":o=B.bv(D.fqq,A.oY)
b8=B.L()
b8.san(D.auR.aC(0,new B.a1(o.a,o.b,o.c,o.d)))
c0.ap(o,b8)
b2.ajq(c0,D.V0)
b2.ajq(c0,D.aNQ)
h=c1.w?D.aNQ:H.aNG
b8=B.L()
b8.r=A.aD.gp(0)
b8.c=6
b8.d=A.bF
c0.ag(D.V0,h,b8)
b8=B.L()
b8.r=(c1.w?A.be:A.bO).gp(0)
b8.c=4
b8.d=A.bF
c0.ag(D.V0,h,b8)
b8=B.l_(D.V0,h,0.85)
b8.toString
w=B.L()
w.r=A.aA.gp(0)
c0.O(b8,5,w)
break
case"fuse":g=B.bv(D.aU0,D.aTg)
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
c0.ag(D.aOb,D.aNO,b8)}else{b8=B.L()
b8.c=1.6
b8.r=A.bV.gp(0)
c0.ag(D.aOb,D.eDL,b8)
b8=B.L()
b8.c=1.6
b8.r=A.bV.gp(0)
c0.ag(D.eBl,D.aNO,b8)
b8=B.L()
b8.r=A.dS.gp(0)
c0.O(A.J,6,b8)}for(f=0;f<2;++f){e=B.bX(new B.k(N.ft[f]*22,0),20,9)
c0.ap(B.bv(e,A.h8),b2.a_p(e,A.df,A.nl,!0))}break
case"pot":b8=B.L()
b8.san(D.eMS.aC(0,B.c0(A.J,21)))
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
b8.san(D.eMH.aC(0,B.c0(A.J,13)))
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
case"resistor":a1=B.bv(D.aU0,D.aTg)
b8=B.L()
b8.san(D.cbZ.aC(0,new B.a1(a1.a,a1.b,a1.c,a1.d)))
c0.ap(a1,b8)
b8=x.O
a2=B.J([47,B.a([B.b1(b4),B.b1(b5),A.w],b8),100,B.a([B.b1(b6),A.w,B.b1(b6)],b8),220,B.a([B.b1(b7),B.b1(b7),B.b1(b6)],b8),470,B.a([B.b1(b4),B.b1(b5),B.b1(b6)],b8),1000,B.a([B.b1(b6),A.w,B.b1(b7)],b8)],x.i,x.bF)
a3=a2.h(0,c1.r)
if(a3==null){b8=a2.h(0,100)
b8.toString
a3=b8}for(p=0;p<3;++p){b8=-14+p*9
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=a3[p].gp(0)
c0.aG(new B.a1(b8,-9,b8+4.5,9),w)}b8=B.L()
b8.r=A.aW.gp(0)
c0.aG(D.fqS,b8)
b8=c1.r
b2.lN(c0,b8>=1000?"1k\u03a9":""+A.h.R(b8)+"\u03a9",D.eCM,A.ae,10)
break
case"bulb":w=c1.fx
if(w>0){v=B.L()
v.r=A.eM.j(0.55*w).gp(0)
v.y=A.CW
c0.O(H.vD,34,v)}o=B.bX(D.eze,12,18)
c0.ap(B.bv(o,A.h8),b2.a_p(o,A.br,A.e1,!0))
for(p=0;p<3;++p){w=13+p*3.5
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.r=A.dK.gp(0)
v.c=1
c0.ag(new B.k(-9,w),new B.k(9,w),v)}w=B.L()
if(t)v=A.Ga
else{v=B.ap(A.e1,A.ia,c1.fx)
m=c1.fx
v=v.j(0.25+0.7*m)}if(t)m=A.Gv
else{m=B.ap(A.cV,A.eM,c1.fx)
m.toString}w.san(new B.c_(A.mC,0.5,A.x,b3,0,B.a([v,m.j(0.18+0.5*c1.fx)],x.O),b3,b3).aC(0,B.c0(A.tJ,17)))
c0.O(A.tJ,17,w)
w=B.L()
w.b=A.ab
w.c=1.4
w.r=A.c.j(0.6).gp(0)
c0.O(A.tJ,17,w)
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
c0.ag(D.eDF,D.eDH,v)
v=B.L()
v.r=A.cG.gp(0)
v.c=1.4
c0.ag(D.eBf,D.eBh,v)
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
if(t)w=A.ba
else{w=B.ap(A.cV,D.boD,c1.fx)
w.toString}b8.r=w.gp(0)
c0.ae(a4,b8)
break
case"led":w=c1.fx
if(w>0){v=B.L()
v.r=A.aA.j(0.6*w).gp(0)
v.y=D.bKZ
c0.O(A.tJ,30,v)}w=B.L()
w.r=A.e1.gp(0)
w.c=2.4
c0.ag(D.eDN,D.eDM,w)
w=B.L()
w.r=A.e1.gp(0)
w.c=2.4
c0.ag(D.eBn,D.eBm,w)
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
else{m=B.ap(A.eF,D.bqk,c1.fx)
m.toString}if(t)k=A.ld
else{k=B.ap(A.kl,A.aA,c1.fx)
k.toString}v.san(new B.ab(A.aC,A.aH,A.x,B.a([m,k],x.O),b3,b3).aC(0,D.fpM))
c0.ae(a6,v)
v=B.L()
v.b=A.ab
v.c=1.2
v.r=A.kn.gp(0)
c0.ae(a6,v)
v=B.L()
v.r=A.eG.gp(0)
c0.aG(D.fpS,v)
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
c0.ap(B.bv(a7,A.ip),b2.b_F(a7,A.ao,A.bo))
b8=B.L()
b8.r=A.cq.gp(0)
c0.aG(D.fpj,b8)
b8=B.L()
b8.r=A.cI.gp(0)
c0.aG(D.fpl,b8)
b8=c0.c
J.bq(b8.save())
b8.translate(31,0)
for(l=0;l<3;++l){J.bq(b8.save())
b8.rotate((c1.y+l*2.094)*180/3.141592653589793,0,0)
w=B.bX(H.aNB,15,7)
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.r=A.cR.j(0.9).gp(0)
c0.c3(w,v)
b8.restore()}w=B.L()
w.r=A.aD.gp(0)
c0.O(A.J,3,w)
b8.restore()
b2.lN(c0,"M",D.eDf,A.aD,14)
break
case"buzzer":a8=B.bX(A.J,42,42)
b8=B.L()
b8.san(D.eMW.aC(0,a8))
c0.c3(a8,b8)
b8=B.L()
b8.r=A.w.gp(0)
c0.O(A.J,6,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.4
b8.r=A.aY.gp(0)
c0.O(A.J,6,b8)
b2.lN(c0,"+",D.eD8,A.ae,12)
for(b8=b2.b,l=1;l<=3;++l){w=c1.fx
v=w>0?A.h.F(b8.d*14,5):0
v=B.c0(A.J,24+l*5+v)
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.b=A.ab
m.c=2
m.r=A.cb.j(w*(1-l*0.22)).gp(0)
c0.cT(v,-0.7,1.4,!1,m)}break
case"heater":o=B.bv(D.fqm,A.ip)
w=B.L()
w.san(D.c9N.aC(0,new B.a1(o.a,o.b,o.c,o.d)))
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
w.r=D.bpm.j(0.5*b8).gp(0)
w.y=A.kS
c0.ae(a9,w)}$.T()
b8=B.L()
b8.b=A.ab
b8.c=3.2
b8.d=A.bF
b8.r=B.ap(A.mQ,Ae.yO,c1.fx).gp(0)
c0.ae(a9,b8)
break
case"capacitor":a7=new B.a1(-16,-22,16,18)
b8=B.bv(a7,A.ip)
w=B.L()
w.san(D.auG.aC(0,a7))
c0.ap(b8,w)
w=B.L()
w.r=A.bO.gp(0)
c0.aG(D.fq1,w)
for(p=0;p<4;++p)b2.lN(c0,"\u2212",new B.k(-14,-18+p*9),A.aD,11)
b0=new B.a1(-16,-24,16,-17)
c0.ap(B.bv(b0,A.h8),b2.c7o(b0,!1))
b8=38*c1.fx
w=18-b8
$.T()
v=B.L()
v.r=A.be.j(0.5).gp(0)
c0.aG(new B.a1(-3,w,11,w+b8),v)
b2.lN(c0,"1F",H.vD,A.c,11)
break
case"radio":a1=B.bv(D.aaF,A.fQ)
b8=B.L()
b8.san(D.ccd.aC(0,new B.a1(a1.a,a1.b,a1.c,a1.d)))
c0.ap(a1,b8)
b8=B.L()
b8.b=A.ab
b8.c=1.4
b8.r=A.nl.j(0.6).gp(0)
c0.ap(a1,b8)
b8=B.bv(D.fqn,A.ka)
w=B.L()
w.r=A.e0.gp(0)
c0.ap(b8,w)
for(p=0;p<6;++p){b8=-10+p*4.4
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.mQ.gp(0)
w.c=1.4
c0.ag(new B.k(-27,b8),new B.k(-3,b8),w)}b8=B.L()
b8.r=(c1.fx>0?A.h0:A.pm).gp(0)
c0.aG(D.fpq,b8)
if(c1.fx>0){b8=8+A.h.F(b2.b.d*7,18)
w=B.L()
w.r=A.bB.gp(0)
w.c=1.6
c0.ag(new B.k(b8,-13),new B.k(b8,-3),w)}b8=B.L()
b8.san(D.aTb.aC(0,B.c0(D.a9B,6)))
c0.O(D.a9B,6,b8)
b8=B.L()
b8.r=A.nl.gp(0)
c0.O(D.eAu,4,b8)
b8=B.L()
b8.r=A.e1.gp(0)
b8.c=1.8
c0.ag(D.eAp,D.aNV,b8)
if(c1.fx>0)for(b8=b2.b,l=1;l<=2;++l){w=B.c0(D.aNV,4+l*5+A.h.F(b8.d*8,5))
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.b=A.ab
v.c=1.4
v.r=A.oo.j(0.7).gp(0)
c0.cT(w,-2.4,1.6,!1,v)}break
case"tv":w=B.bv(D.fqx,A.ip)
v=B.L()
v.r=N.mU.gp(0)
c0.ap(w,v)
b1=B.bv(D.fqu,A.h8)
if(c1.fx>0&&!c1.x){b8=c0.c
J.bq(b8.save())
b8.clipRRect(B.mR(b1),$.my(),!0)
b8.translate(-33,-21)
K.fZf(c0,D.fxf,c1.at,b2.b.d,c1.ax,-1,b3,b3)
b8.restore()
b8=B.L()
b8.r=A.be.gp(0)
c0.O(D.eAG,1.6,b8)}else{w=B.L()
w.r=D.wA.gp(0)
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
c0.aG(D.fpR,b8)
break}C.ivY(c0,c1,b2.b.d,b2.gcbP())
if(t)b2.lN(c0,"\u2716",D.eDP,A.aA,14)
if(s)c0.c.restore()},
aRL(d,e,f,g){var w,v,u,t,s,r,q,p,o=new C.bL2(),n=e.d,m=e.b,l=n-m,k=e.a,j=m+l*0.06,i=k+l*0.16,h=new B.a1(k,j,i,j+l*0.88)
j=l*0.08
k=B.bv(h,new B.aL(j,j))
$.T()
w=B.L()
w.san(o.$2(h,D.dfC))
d.ap(k,w)
i-=0.5
w=l*0.2
k=e.c-w
v=new B.a1(i,m,k,n)
u=k-i
t=i+u*0.66
s=B.L()
s.san(o.$2(v,D.dEI))
d.aG(new B.a1(i,m,t,n),s)
s=B.L()
s.san(o.$2(v,D.ddL))
d.aG(new B.a1(t,m,k,n),s)
k-=0.5
s=m+j
n=l*0.12
r=k+n
q=new B.a1(k,s,r,s+l*0.84)
s=B.L()
s.san(o.$2(q,D.aE2))
d.aG(q,s)
r-=0.5
s=m+l*0.3
p=new B.a1(r,s,r+l*0.1,s+l*0.4)
s=l*0.05
s=B.bv(p,new B.aL(s,s))
r=B.L()
r.san(o.$2(p,D.aE2))
d.ap(s,r)
r=i+2
s=m+l*0.18
o=B.L()
o.r=A.c.j(0.18).gp(0)
d.aG(new B.a1(r,s,r+(u-4),s+j),o)
if(f){o=l*0.42
this.lN(d,"+",new B.k(t+u*0.08,m+n),A.de,o)
if(g!=null)this.lN(d,g,new B.k(i+u*0.12,m+w),A.bO,o)}},
bJz(d,e,f){return this.aRL(d,e,!0,f)},
bJy(d,e,f){return this.aRL(d,e,f,null)},
bGv(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=a6.e,a4=B.v(a3===A.h.b8(a3)?A.h.R(a3):a3)+"V"
if(a3<=2){a2.bJz(a5,D.fql,a4)
a2.lN(a5,"\u2212",D.eDp,A.ae,12)
a2.lN(a5,"+",D.eAk,A.aW,12)
$.T()
w=B.L()
w.r=A.bC.gp(0)
a5.aG(D.fq9,w)
w=a6.as
v=B.L()
v.r=B.ap(A.aA,A.be,w).gp(0)
a5.aG(new B.a1(-22,15,-22+44*w,19),v)
if(a6.as<=0.02)a2.lN(a5,"FLAT",D.eCW,A.c7,9)}else if(a3<=4.5){u=a3>3?3:2
t=u*13+6
w=-t/2
v=w+t
s=new B.a1(-31,w,31,v)
r=B.bv(s,A.ka)
$.T()
q=B.L()
q.san(D.cbG.aC(0,s))
a5.ap(r,q)
for(r=w+3,p=0;p<u;++p){q=r+p*13
a2.bJy(a5,new B.a1(-27,q,25,q+11.5),!1)}for(q=r+(t-6),o=0;o<2;++o){n=D.ddF[o]
$.T()
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=A.e1.gp(0)
a5.aG(new B.a1(n,r,n+1.6,q),m)}a2.lN(a5,a4,new B.k(-9,v+1),A.aW,10)
a2.lN(a5,"+",new B.k(25,w-13),A.aW,11)}else if(a3<=9){l=new B.a1(-18,-16,18,18)
w=B.bv(l,A.h8)
v=$.T()
r=B.L()
r.san(D.cbV.aC(0,l))
a5.ap(w,r)
k=new B.a1(-18,-4,18,18)
r=B.rd(k,A.h8,A.h8,A.bJ,A.bJ)
w=B.L()
w.san(D.auG.aC(0,k))
a5.ap(r,w)
j=new B.a1(-18,-16,18,-11)
w=B.rd(j,A.bJ,A.bJ,A.h8,A.h8)
r=B.L()
r.san(D.cck.aC(0,j))
a5.ap(w,r)
i=B.L()
i.san(D.eNb.aC(0,D.fpV))
a5.O(D.aOg,4,i)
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
w.r=A.cv.gp(0)
a5.O(D.eBu,2,w)
a2.lN(a5,"9V",D.eDS,A.c,13)
a2.lN(a5,"+",D.eCS,A.aW,11)}else{e=new B.a1(-34,-12,34,18)
w=B.bv(e,A.h8)
$.T()
v=B.L()
v.san(D.c9I.aC(0,e))
a5.ap(w,v)
d=new B.a1(-36,-18,36,-10)
v=B.bv(d,D.eNj)
w=B.L()
w.san(D.auS.aC(0,d))
a5.ap(v,w)
for(g=0;g<6;++g){w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.aD.gp(0)
a5.O(new B.k(-14+g*5.6,-14),1.6,w)}w=B.L()
w.r=A.bv.j(0.92).gp(0)
a5.aG(D.fqv,w)
for(o=0;o<2;++o){w=D.cEq[o]
n=w.a
a0=w.b
a1=B.bX(new B.k(n,-21),7,8)
w=B.bv(a1,A.Kx)
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.san(D.cac.aC(0,a1))
a5.ap(w,v)
v=B.bv(B.bX(new B.k(n,-24),3.5,9),A.Kx)
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=a0.gp(a0)
a5.ap(v,w)}a2.lN(a5,"\u2212",D.eDq,A.ae,11)
a2.lN(a5,"+",D.eAf,A.aA,11)
a2.lN(a5,"12V",H.aO9,A.aD,11)}},
aH(d){return!0}}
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
n.asK(o,r,q,p)
k.push(n)
J.ig(s[4],new C.cuW(n))
w.n(0,s[0],n)}for(k=this.d,v=k.length,t=0;t<k.length;k.length===v||(0,B.H)(k),++t){u=k[t].a
m=w.h(0,u[0])
l=w.h(0,u[2])
if(m!=null&&l!=null)d.amB(m,u[1],l,u[3])}}}
C.akx.prototype={
S(){var w=x.N
return new C.aky(B.cb(2000,1,1,0,0,0,0,0),A.J,A.aw,B.S(w,x.gl),B.aS(w),$,A.bA,0,B.a([],x.X),null,null)}}
C.aky.prototype={
afS(d){var w=this,v=w.ch
if(v!=null)v.a5(0)
w.l(new C.bKG(w,d))
w.ch=B.cG(A.md,new C.bKH(w))},
t(){var w=this.ch
if(w!=null)w.a5(0)
w=this.db
if(w!=null)w.a5(0)
this.bwp()},
a1C(d,e){return this.ckl(d,e)},
b3V(d){return this.a1C(d,!1)},
ckl(d,e){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$a1C=B.e(function(f,g){if(f===1)return B.f(g,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
r=d.at
q=e?A.nC:A.yW
p=d.b
w=3
return B.b(K.hkQ(s,r,p,d.ax<3.2,q,$.qS().h(0,p).b),$async$a1C)
case 3:o=g
t.cy=!1
if(o!=null)d.at=o
case 1:return B.h(u,v)}})
return B.i($async$a1C,v)},
cx4(d){var w=this,v=new B.Y(Date.now(),0,!1),u=w.CW.bX(0,d.a,new C.bKI()),t=J.cL(u)
t.K(u,v)
t.bq(u,new C.bKJ(v))
if(t.gI(u)>=4){t.a6(u)
t=w.db
if(t!=null)t.a5(0)
w.a3_(d)
return}if(t.gI(u)===3){t=w.db
if(t!=null)t.a5(0)
w.db=B.cG(A.jg,new C.bKK(w,u,d))}},
a1i(d){return this.ciI(d)},
ciI(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$a1i=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
w=3
return B.b(C.ixb(s,d.b,A.h.R(A.h.F(t.a.c.d*0.12,1)*100)),$async$a1i)
case 3:t.cy=!1
case 1:return B.h(u,v)}})
return B.i($async$a1i,v)},
a3_(d){return this.cuA(d)},
cuA(d){var w=0,v=B.j(x.H),u=this,t
var $async$a3_=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(A.L,null,new C.bKE(u,d),t,!0,!0,!0,null,!1,!1,x.H),$async$a3_)
case 2:return B.h(null,v)}})
return B.i($async$a3_,v)},
a1(){this.a3()
this.biI()
this.mx()},
biI(){this.a.c.e=new C.bL_(this)},
mP(d){var w,v,u,t,s,r,q=this,p="tri",o="noise"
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
q.l(new C.bL0())},
baL(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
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
b4A(d){var w,v,u,t,s,r,q,p,o
for(w=this.a.c.a,v=B.U(w).k("de<1>"),w=new B.de(w,v),w=new B.bN(w,w.gI(0),v.k("bN<ak.E>")),u=d.a,v=v.k("ak.E"),t=d.b;w.A();){s=w.d
if(s==null)s=v.a(s)
r=s.c
q=this.at
p=s.d
o=D.mp.am(0,s.b)?s.ch:1
if(Math.abs(u-r*q.a)<36*o&&Math.abs(t-p*q.b)<26*o)return s}return null},
cK2(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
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
h=C.hK6(new B.k(k,n),new B.k(i,l),p)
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
this.l(new C.bK5())},
bt4(d){var w,v,u,t,s,r,q,p=this,o=null,n=0
for(;;){if(!(n<6&&o==null))break
for(w=0.13+n*0.15,v=0;v<3;++v){u=D.dhj[v]
if(!A.d.aS(p.a.c.a,new C.bL1(u,w))){o=new B.k(u,w)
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
for(v=0;v<76;++v)w.push(D.Tw[v].a)
u=w.length
t=u>8
s=t?A.d.dj(w,0,A.n.aq(u+1,2)):w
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
w.push(n.b4p(s,!0))
n.a.toString
if(t)w.push(n.b4p(r,!0))
w.push(B.E(B.ch(new C.bKZ(n,q)),1))
return B.x(w,A.m,null,A.e,A.j,0,A.p)},
b4p(d,e){var w,v,u,t,s,r,q,p=null,o=A.c.j(0.08),n=x.p,m=B.a([],n)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.H)(d),++v){u=d[v]
t=$.qS()
s=t.h(0,u).d.j(0.14)
r=new B.aL(14,14)
q=new B.ay(t.h(0,u).d.j(0.5),1,A.r,-1)
m.push(B.ax(p,B.r(p,B.x(B.a([B.c(t.h(0,u).c,p,p,p,p,p,p,A.vW,p,p,p),B.c(t.h(0,u).b,p,1,A.a2,p,p,p,A.p4,p,p,p)],n),A.m,p,A.bb,A.j,0,A.p),A.f,p,p,new B.q(s,p,new B.bD(q,q,q,q),new B.bb(r,r,r,r),p,p,A.o),p,p,p,L.nD,p,p,p,62),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bK6(this,u),p,p,p,p,p,p,!1,A.a3))}return B.r(p,B.cj(m,p,p,A.hx,p,p,A.aK,!1),A.f,p,p,new B.q(L.Cb,p,new B.bD(A.a1,A.a1,new B.ay(o,1,A.r,-1),A.a1),p,p,p,A.o),p,58,p,p,p,p,p,p)},
cmA(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=a2.b,a1=$.qS().h(0,a0)
a1.toString
w=a2.dy
v=a2.fr
u=new C.bKs(e,a1)
t=new C.bKr()
s=B.p(20)
r=a1.d
q=B.M(r.j(0.55),A.r,1.3)
p=B.a([new B.ad(0,A.I,r.j(0.18),A.cH,16)],x.V)
o=r.j(0.18)
n=B.p(10)
n=B.r(A.A,B.c(a1.c,d,d,d,d,d,d,A.vW,d,d,d),A.f,d,d,new B.q(o,d,d,n,d,d,A.o),d,34,d,d,d,d,d,34)
o=B.E(B.c(a1.b,d,1,A.a2,d,d,d,B.n(d,d,r,d,d,d,d,d,d,d,d,15,d,d,A.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
m=B.p(999)
l=B.M(A.aY,A.r,1)
k=x.p
m=B.a([B.B(B.a([n,A.aa,o,B.ax(d,B.r(d,B.c(e.f?"Less":"About",d,d,d,d,d,d,A.WA,d,d,d),A.f,d,d,new B.q(d,d,l,m,d,d,A.o),d,d,d,d,A.qU,d,d,d),A.y,!1,D.hJ2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.bKd(e),d,d,d,d,d,d,!1,A.a3),B.aK(d,d,d,d,D.c4t,d,d,d,new C.bKe(e,a2),d,d,d,d,"Remove part",A.cy),B.aK(d,d,d,d,Aq.QY,d,d,d,new C.bKf(e),d,d,d,d,d,A.cy)],k),A.m,d,A.e,A.j,0,d,d)],k)
if(e.f)A.d.u(m,B.a([B.c(a1.e,d,d,d,d,d,d,A.La,d,d,d),A.cT,B.c("How it is made: "+a1.f,d,d,d,d,d,d,Z.aXY,d,d,d)],k))
m.push(A.ak)
if(a2.x)m.push(D.fZj)
else m.push(new B.C(A.eN,B.B(B.a([t.$2(A.h.a7(Math.abs(a2.dy),2),"VOLTS"),A.b9,t.$2(A.h.a7(Math.abs(a2.fr)*1000,0),"MILLIAMPS"),A.b9,t.$2(A.h.a7(Math.abs(w*v),2),"WATTS")],k),A.m,d,A.e,A.j,0,d,d),d))
j=e.a.c.bgz(a2)
if(j!=null){a1=(a2.x?A.aA:A.av).j(0.14)
w=B.p(10)
v=B.M((a2.x?A.aA:A.av).j(0.5),A.r,1)
m.push(new B.C(A.hh,B.r(d,B.c((a2.x?"Why it burnt out":"Why it is not working")+": "+j,d,d,d,d,d,d,D.fVl,d,d,d),A.f,d,d,new B.q(a1,d,v,w,d,d,A.o),d,d,d,d,A.ct,d,d,d),d))}if(C.hii(a0)){a1=B.a([],k)
for(i=0;i<10;i=h){h=i+1
a1.push(new B.C(A.eN,new E.e_("CH "+h,a2.at===i,new C.bKj(e,a2,i),d,r,d),d))}a1=B.cf(B.B(a1,A.m,d,A.e,A.j,0,d,d),A.t,d,A.y,d,d,d,d,d,A.aK)
if(e.a.c.rO(a2)){w=F.Tl[A.n.F(a2.at,10)]
v=e.f?" Tap the TV 3 times quickly to open the big screen.":""
v="Showing: "+w.a+"."+v
w=v}else w="The TV is off. Give it power with the + dot towards the battery +."
a1=B.a([A.ak,a1,A.at,B.c(w,d,e.f?4:1,A.a2,d,d,d,P.hr,d,d,d)],k)
if(e.a.c.rO(a2))a1.push(new E.fK(A.x4,"Open big screen",new C.bKk(e,a2),r,d))
A.d.u(m,a1)}if(D.mp.am(0,a0)&&!C.hii(a0)){a1=B.a([A.ak],k)
if(e.f||!e.a.c.rO(a2))a1.push(B.c(e.a.c.rO(a2)?"Playing NGMY ads. Tap it 3 times quickly, or press the button, to open it and use its apps. Tap it 4 times to make it bigger.":"It is off. Too few volts and it stays dark, too many and it burns out. Bring big battery volts down with a step-down converter.",d,d,d,d,d,d,P.hr,d,d,d))
if(e.a.c.rO(a2))a1.push(new E.fK(A.QA,"Open the "+$.qS().h(0,a0).b,new C.bKl(e,a2),r,d))
A.d.u(m,a1)}if(D.mp.am(0,a0))A.d.u(m,B.a([A.ak,new E.fK(Ax.Ib,"Make it bigger (or tap it 4 times)",new C.bKm(e,a2),r,d)],k))
e.a.toString
a1=a0==="buck"
if(a1||a0==="regulator"){w=A.h.a7(a2.db,1)
if(e.a.c.rO(a2))v=a2.dx
else{e.a.toString
v=a0==="regulator"?5:a2.e}v=B.a([A.ak,B.c("Volts in: "+w+" V   \u2192   Volts out: "+A.h.a7(v,1)+" V",d,d,d,d,d,d,D.fPv,d,d,d)],k)
if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dBr[g]
w=f===A.h.b8(f)?A.h.R(f):f
a1.push(new E.e_(B.v(w)+" V out",a2.e===f,new C.bKn(e,a2,f),d,r,d))}v.push(new B.C(A.kR,B.bY(A.bE,a1,A.bp,d,0,6),d))}if(a0==="regulator")v.push(D.hcL)
A.d.u(m,v)}if(e.a.c.N2(a2)&&!a2.x){a1=A.h.a7(a2.cx,2)
w=A.h.a7(e.a.c.AY(a2),2)
v=e.a.c
o=v.apo(a2)?"   \u26a0 OVERLOADED":""
a1=B.c("Supplying "+a1+" A of the "+w+" A it can give"+o,d,d,d,d,d,d,B.n(d,d,v.apo(a2)?A.c7:A.em,d,d,d,d,d,d,d,d,12.5,d,d,A.F,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)
w=B.p(4)
o=A.h.D(a2.cx/e.a.c.AY(a2),0,1)
v=e.a.c.apo(a2)?A.aA:A.be
m.push(new B.C(A.hh,B.x(B.a([a1,A.cT,B.bB(w,B.km(A.bC,d,d,5,d,o,new B.ln(v,x.c)),A.ap)],k),A.B,d,A.e,A.j,0,A.p),d))}a1=a0==="battery"
if(a1&&a2.e===1.5){w=a2.as
v=A.h.R(w*100)
if(w<=0.02)w="  (flat: charge it first with a solar panel, + to +, \u2212 to \u2212)"
else w=w>=0.99?"  (full)":"  (charging fills it up)"
m.push(new B.C(A.hh,B.c("Charge: "+v+"%"+w,d,d,d,d,d,d,D.fJ5,d,d,d),d))}if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dpc[g]
w=f===1.5?"1.5 V (rechargeable)":B.v(f)+" V"
a1.push(new E.e_(w,a2.e===f,new C.bKo(e,a2,f),d,r,d))}m.push(B.bY(A.bE,a1,A.bp,d,0,6))}if(a0==="resistor"){a1=B.a([],k)
for(g=0;g<5;++g){f=D.de5[g]
w=f>=1000?"1 k\u03a9":""+A.n.R(f)+" \u03a9"
a1.push(new E.e_(w,a2.r===f,new C.bKp(e,a2,f),d,r,d))}m.push(B.bY(A.bE,a1,A.bp,d,0,6))}if(a0==="solar")m.push(u.$3("Sunlight",a2.f,new C.bKq(a2)))
if(a0==="turbine")m.push(u.$3("Wind",a2.f,new C.bKg(a2)))
if(a0==="pot")m.push(u.$3("Knob",a2.f,new C.bKh(a2)))
if(a0==="ldr")m.push(u.$3("Light",a2.f,new C.bKi(a2)))
if(a0==="crank")m.push(D.h8e)
if(a0==="switch")m.push(B.c(a2.w?"Closed: the loop is joined up.":"Open: the loop is broken.",d,d,d,d,d,d,P.hr,d,d,d))
return B.r(d,new B.cV(D.b9b,B.cf(B.x(m,A.B,d,A.e,A.O,0,A.p),A.t,d,A.y,d,d,d,d,d,A.ah),d),A.f,d,d,new B.q(F.Zg,d,q,s,p,d,A.o),d,d,D.hI_,d,D.bFd,d,d,d)}}
C.bdJ.prototype={}
C.WF.prototype={
S(){return new C.aFD(C.hom(),new B.cA(null,x.gJ),B.aS(x.S))}}
C.aFD.prototype={
a1(){this.a3()
$.aU.bu$.push(this)
this.afR()},
afR(){var w=0,v=B.j(x.H),u,t=this,s,r
var $async$afR=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(C.fLI(),$async$afR)
case 3:r=e
if(t.c==null){w=1
break}if(r!=null&&t.d.a.length===0){s=C.iwk(t.d,r)
if(s!=null){t.l(new C.e0a(t,s))
t.Q=r}}t.as=!0
case 1:return B.h(u,v)}})
return B.i($async$afR,v)},
G8(){var w,v=this
if(!v.as)return
w=C.im5(v.d,v.f,v.r)
if(w===v.Q)return
v.Q=w
C.bHb(w)},
jH(d){if(d!==A.h_)this.G8()},
t(){$.aU.ir(this)
this.G8()
this.a4()},
cbR(){var w,v,u,t,s,r,q=this,p=null
if(++q.w%15===0){w=q.d
v=w.a
u=B.U(v).k("X<1>")
t=new B.X(v,new C.e0j(q),u).gI(0)
s=new B.X(v,new C.e0k(),u).gI(0)
r=new B.X(v,w.gcZv(),u).gI(0)
if(t!==q.x||s!==q.y||r!==q.z)q.l(new C.e0l(q,t,s,r))}if(A.n.F(q.w,45)===0)q.G8()
if(A.n.F(q.w,10)===0){w=q.f
$.ajD()
w=w>=11}else w=!0
if(w)return
w=q.r
if(!w.q(0,q.f)&&$.ajD()[q.f].c.$1(q.d)){w.K(0,q.f)
C.JR("bell",B.a([0,4,7,12],x.t),700,0.45)
q.l(new C.e0m())
q.G8()
w=q.c
w.toString
w=B.Ga(w)
if(w!=null)w.T(B.b6(p,p,p,p,p,A.t,p,B.c("\u2705 Challenge done: "+$.ajD()[q.f].a+". Tap the flag for the next one.",p,p,p,p,p,p,p,p,p,p),p,A.m9,p,p,p,p,p,p,p,p,p,p))}},
aiF(){var w=0,v=B.j(x.H),u=this,t
var $async$aiF=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cp(null,null,!0,null,new C.e09(u),t,null,!0,!0,x.H),$async$aiF)
case 2:return B.h(null,v)}})
return B.i($async$aiF,v)},
b1K(d,e,f,g,h){var w=null,v=f.j(0.12),u=B.p(12),t=B.M(f.j(0.45),A.r,1)
u=B.a([B.ao(w,B.r(w,B.W(d,f,w,w,w,18),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,34,w,w,w,w,w,34),w,w,4,w,2,w)],x.p)
if(h!=null)u.push(B.ao(w,h,w,w,w,-1,-3,w))
return B.ax(w,B.fG(new B.a6(40,38,new B.an(A.a0,w,A.ac,A.f,u,w),w),w,e,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a3)},
b1J(d,e,f,g){return this.b1K(d,e,f,g,null)},
atn(d,e,f,g){var w=null,v=f.j(0.1),u=B.p(10),t=B.M(f.j(0.4),A.r,1)
return B.E(B.ax(w,B.r(w,B.B(B.a([B.W(d,f,w,w,w,15),A.eh,new B.cZ(1,A.cc,B.c(e,w,1,A.a2,w,w,w,B.n(w,w,f,w,w,w,w,w,w,w,w,12,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),A.m,w,A.bb,A.j,0,w,w),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,28,w,w,w,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a3),1)},
ah_(){var w=0,v=B.j(x.H),u=this,t
var $async$ah_=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.a8(t,!1).cf(B.ek(new C.e05(u),!1,null,x.H)),$async$ah_)
case 2:t=u.e.gbm()
if(t!=null)t.biI()
if(u.c!=null)u.l(new C.e06())
u.G8()
return B.h(null,v)}})
return B.i($async$ah_,v)},
bJG(){var w,v,u,t,s=null,r=this.f
$.ajD()
if(r>=11)return s
w=this.r
v=w.q(0,r)
r=v?A.bn:A.aA
u=B.p(9)
t=B.M(L.Cb,A.r,1.5)
return B.r(s,B.at(B.c(v?"\u2713":""+(11-w.a),s,s,s,s,s,s,A.B8,s,s,s),s,s,s),A.f,s,D.b92,new B.q(r,s,t,u,s,s,A.o),s,s,s,s,A.fr,s,s,s)},
ajK(){var w=0,v=B.j(x.H),u=this,t
var $async$ajK=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(F.mT,null,new C.e0i(u),t,!0,!0,!0,A.jH,!1,!1,x.H),$async$ajK)
case 2:return B.h(null,v)}})
return B.i($async$ajK,v)},
cbS(d,e){var w,v,u,t,s=this,r=null,q=A.c.j(0.08),p=B.ax(r,B.r(r,D.c1f,A.f,r,r,new B.q(A.c.j(0.07),r,r,r,r,r,A.a7),r,34,r,r,r,r,r,34),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e0o(d),r,r,r,r,r,r,!1,A.a3),o=B.p(11)
o=B.r(r,D.beR,A.f,r,r,new B.q(A.bu,r,B.M(A.aI.j(0.45),A.r,1),o,r,r,A.o),r,34,r,r,r,r,r,34)
w=s.d.a.length
if(w===0)w="Pick a part to start"
else{v=s.x
u=s.y
u=u>0?" \xb7 "+u+" burnt":""
t=s.z>0?" \xb7 \u26a0 overloaded":""
t=""+w+" parts \xb7 "+v+" working"+u+t
w=t}v=x.p
return B.r(r,B.x(B.a([B.B(B.a([p,A.aa,o,A.aa,B.E(B.x(B.a([D.haO,B.c(w,r,1,A.a2,r,r,r,B.n(r,r,s.y>0||s.z>0?A.eY:A.hg,r,r,r,r,r,r,r,r,11.5,r,r,A.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v),A.B,r,A.e,A.j,0,A.p),1),new C.azF(s.gcit(),r),A.tU,s.b1J(A.r1,"Construction Lab: real 3D wiring, plumbing and a house",A.cR,new C.e0p(s,d)),s.b1K(A.mj,"Challenges",A.aW,s.gczH(),s.bJG()),s.b1J(A.Dg,"How to play",A.aI,new C.e0q(d,e))],v),A.m,r,A.e,A.j,0,r,r),A.ak,B.B(B.a([s.atn(A.nM,"Circuits",A.bj,s.gcsx()),A.b9,s.atn(A.oE,"Repair",A.aW,new C.e0r(s)),A.b9,s.atn(I.x2,"Clear",A.c7,new C.e0s(s))],v),A.m,r,A.e,A.j,0,r,r)],v),A.m,r,A.e,A.O,0,A.p),A.f,r,r,new B.q(L.Cb,r,new B.bD(A.a1,A.a1,new B.ay(q,1,A.r,-1),A.a1),r,r,r,A.o),r,r,r,r,D.bKj,r,r,r)},
C(d){var w=this,v=null
$.au2="tech"
return B.cc(v,A.c4,B.bo(!0,B.x(B.a([w.cbS(d,"Build real circuits.\n\n1. Tap a part in the tool rows at the top to put it on the board. Drag it around.\n2. Drag from a round dot on one part to a round dot on another to join them with a wire. A circuit only works when it makes a complete loop from the battery, through the parts, and back.\n3. Tap a part to read what it does and how it is made, and to change it (battery volts, sunlight, resistor size). Tap a switch to flip it, and a crank to spin it.\n\nThe maths is real: bulbs get brighter with more volts and burn out with too many, LEDs need a resistor, and moving dots on the wires show current flowing.\n\nEvery battery and solar panel can only give so many amps. Connect too many gadgets and a warning sign appears on it: the volts sag and gadgets switch off. Take some gadgets off, or use a bigger battery.\n\nYour board is saved by itself, so it is still there when you come back.\n\nThe AI button at the top is the AI Inventor: say what you want to make and watch it being built on your board. The flag button shows your challenges, with a number on it for how many are left.\n\nLots of tools: two rows above the board (swipe sideways to see them all). A phone burns out above 7 volts, so use a step-down converter (it brings big battery volts down) to run a phone and a TV from one battery. A diode lets electricity go one way only. Appliances, toys and machines each need the right volts. A TV needs 6+ volts and shows 10 NGMY channels, a remote and apps: tap it 3 times quickly for the big screen. A phone plays NGMY ads and has apps too. A 1.5 V battery starts flat and must be charged with a solar panel first. If something does not work, tap it: it tells you why (backwards, burnt, flat battery, overloaded, loop not finished...).\n\nOpen Ready-made circuits to see how a flashlight, radio, TV or solar lamp is wired."),B.E(C.hnb(w.d,w.e,w.gcbQ(),v),1)],x.p),A.m,v,A.e,A.j,0,A.p),!0,!1,A.af,!0,!0),v,!1,!1,v,v)}}
C.azF.prototype={
S(){return new C.bbO(null,null)}}
C.bbO.prototype={
gazA(){var w,v=this,u=v.d
if(u===$){w=B.bs(null,A.Z,null,1,null,v)
w.dB(0)
v.d!==$&&B.bE()
v.d=w
u=w}return u},
t(){this.gazA().t()
this.bxO()},
C(d){var w=null,v=this.a.c
return B.ax(w,B.fG(new B.a6(42,42,B.c9(this.gazA(),new C.cMm(this),w),w),w,"AI Inventor: say what you want to make",w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a3)}}
C.bbN.prototype={
a2(d,e){var w,v,u,t=null,s=e.ek(A.J),r=e.a*0.41,q=this.b*3.141592653589793,p=q*2,o=(Math.sin(p)+1)/2
$.T()
w=B.L()
w.r=A.b2.j(0.25+0.15*o).gp(0)
w.y=M.pA
d.O(s,r+2+o*2,w)
w=B.L()
w.san(D.eMR.aC(0,B.c0(s,r)))
d.O(s,r,w)
v=B.L()
v.b=A.ab
v.c=2.2
v.san(new B.he(A.A,0,6.283185307179586,A.x,D.d3L,t,new B.n0(p)).aC(0,B.c0(s,r)))
d.O(s,r,v)
p=new C.cMl(d)
p.$3(s.X(0,A.tJ),8+o*1.5,1)
q*=4
p.$3(s.X(0,D.eBB),3.2,0.5+0.5*Math.sin(q))
p.$3(s.X(0,D.eDW),2.6,0.5+0.5*Math.cos(q))
u=B.h9(t,A.cM,t,t,t,D.fFz,A.a9,A.cg,t,A.e4,A.ci)
u.f3()
u.a2(d,s.X(0,new B.k(-u.b.c/2,5)))},
aH(d){return d.b!==this.b}}
C.aA_.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.aA0.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bwo()}}
C.aMd.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bAr.prototype={}
C.h6.prototype={}
C.Kl.prototype={
a8(){return"ScreenStyle."+this.b}}
C.mo.prototype={}
C.Wp.prototype={
S(){return new C.aFv(Q.AG,null,null)}}
C.aFv.prototype={
gab5(){var w,v=this,u=v.d
if(u===$){w=B.bs(null,A.oy,null,1,null,v)
w.cz(0)
v.d!==$&&B.bE()
v.d=w
u=w}return u},
gabM(){var w=D.mp.h(0,this.a.c)
return w==null?D.aUj:w},
t(){if(this.f){R.Da(W.L2)
R.bFL()}this.gab5().t()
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
Kq(d){this.l(new C.dXw(this,d))},
b4R(d){this.l(new C.dXx(this,d,14))},
aDn(d){var w=this.OC()
if(w==null)w=d>0?-1:0
return this.b4R(w+d)},
cEE(d,e){if(e.a<=0||e.b<=0||this.OC()==null)return
this.l(new C.dXH(this,d,e))},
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
return B.b(B.bW(A.L,null,new C.dXv(r,q),s,!0,!0,!0,null,!1,!1,x.H),$async$adU)
case 3:if(t.c!=null&&r.a)t.b4R(q)
case 1:return B.h(u,v)}})
return B.i($async$adU,v)},
cG6(){var w=this,v=!w.f
w.l(new C.dXI(w,v))
if(v){R.Da(W.abO)
R.hj8(w.gabM().b===D.xE)}else{R.Da(W.L2)
R.bFL()}},
cbV(){var w,v=this
if(!v.f)return
B.jM()
v.l(new C.dXJ(v))
w=v.c.L(x.q).f
w.MR()
if(v.r)w.T(F.aWq)},
aQa(d){return B.ch(new C.dXo(this,d))},
clY(d){var w,v=this,u=null,t=v.gCh(),s=t-v.w,r=s<1.4?new K.b_B(v.x,s):u
if(F.il[d].e===-1){w=Math.max(0,t-v.z)
return new C.agk(d,w,r,A.n.F(v.y+A.h.bb(w/10),14),u)}return new C.agk(d,t,r,u,u)},
aZF(d){var w=null,v=A.c.j(0.92),u=d*0.42
return B.aI(!1,A.a4,!0,w,B.aM(!1,w,!0,new B.C(new B.R(u,0,u,0),B.B(B.a([B.W(A.lj,A.aD,w,w,w,d*0.6),new B.a6(d*0.18,w,w,w),B.c("Learn more",w,w,w,w,w,w,B.n(w,w,A.aD,w,w,w,w,w,w,w,w,d*0.48,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,w,w),w),A.n7,!0,w,w,w,w,D.hI1,w,w,w,w,w,w,this.gc4h(),w,w,w,w,w,w,w),A.f,v,0,w,w,A.n7,w,w,A.aj)},
b1L(d,e,f,g){var w=null,v=B.nm(w,A.ba,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aK(w,w,w,w,B.W(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
cbU(d,e,f){return this.b1L(d,e,f,null)},
ctM(){var w=this,v=null,u=new C.dXF(),t=A.w.j(0.72),s=B.p(22),r=B.M(w.gabM().d.j(0.5),A.r,1),q=u.$3(D.bUL,"AD \u2212",new C.dXB(w)),p=u.$3(A.asd,"AD +",new C.dXC(w)),o=u.$5$color$on(A.kU,"HOME",new C.dXD(w),w.gabM().d,w.e==null),n=w.e
n=n!=null&&F.il[n].e===-1
return B.r(v,B.B(B.a([q,p,o,u.$5$color$on(A.zw,"ADS",new C.dXE(w),A.cb,n)],x.p),A.m,v,A.e,A.O,0,v,v),A.f,v,v,new B.q(t,v,r,s,v,v,A.o),v,v,D.hI8,v,A.Hx,v,v,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.gabM(),l=o.f,k=!l||!o.r
l=l?B.aH(d,A.e9,x.w).w.r.b+26:8
w=o.cbU(A.cF,"Back to the board",new C.dXK(d))
v=o.f
u=v?An.I1:A.x4
v=v?"Leave full screen":"Full screen"
v=o.b1L(u,v,o.gbbe(),D.hJe)
u=B.p(20)
t=o.e
s=m.a
r=x.p
q=new B.C(new B.R(8,l,8,0),B.B(B.a([w,A.aa,v,A.aa,B.E(new B.bJ(A.a8,n,n,B.r(n,B.c(t==null?s:s+" \xb7 "+F.il[t].a,n,1,A.a2,n,n,n,Ap.xM,n,n,n),A.f,n,n,new B.q(A.ba,n,n,u,n,n,A.o),n,n,n,n,A.mf,n,n,n),n),1)],r),A.m,n,A.e,A.j,0,n,n),n)
p=m.b===D.xE?o.bLO(m):o.cpe(m)
l=o.f
w=!l
v=l?o.gb1M():n
if(l){l=B.at(p,n,n,n)
u=k?1:0
r=new B.an(A.a0,n,A.b_,A.t,B.a([l,B.ao(n,B.xA(new B.du(!k,q,n),A.b4,A.ig,u),n,n,0,0,0,n)],r),n)
l=r}else l=B.x(B.a([q,A.ak,o.ctM(),B.E(new B.C(A.cw,B.at(p,n,n,n),n),1)],r),A.m,n,A.e,A.j,0,A.p)
return B.cc(n,A2.a_T,B.bo(w,B.ax(A.c_,l,A.y,!1,n,v,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!1,A.a3),w,!1,A.af,w,w),n,!1,!1,n,n)},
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
cpe(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.b,m=n===D.aaO
switch(n.a){case 1:w=44
break
case 2:w=30
break
case 3:w=22
break
case 4:w=26
break
default:w=14
break}v=B.c9(p.gab5(),new C.dXA(p,w,d,m),o)
if(n===D.aaP)v=new B.BN(D.bKY,v,o)
n=p.cbT(n)
u=p.f?A.hO:Au.a1f
t=m?4:5
s=d.c
r=B.ap(s,A.c,m?0.25:0.08)
r.toString
q=B.ap(s,A.w,0.5)
q.toString
q=B.a([r,s,q],x.O)
s=B.p(w)
r=B.a([new B.ad(0,A.I,d.d.j(0.28),A.J,36)],x.V)
return new B.h5(n,B.r(o,B.r(o,v,A.f,o,o,new B.q(A.w,o,o,B.p(w-3),o,o,A.o),o,o,o,o,A5.Hy,o,o,o),A.f,o,o,new B.q(o,o,o,s,r,new B.ab(A.aC,A.aH,A.x,q,o,o),A.o),o,o,o,u,new B.R(t,t,t,t),o,o,o),o)},
b9U(d){var w=Date.now(),v=A.n.D(this.a.d+A.h.bb(this.gCh()*0.4),0,100),u=d.b===D.aaO,t=u?34:20,s=u?28:18
return new B.C(new B.R(t,12,s,2),B.ch(new C.dXG(new B.Y(w,0,!1),v)),null)},
axr(d,e,f){var w,v=null,u=d.d,t=B.ap(u,A.w,0.5)
t.toString
t=B.a([u,t],x.O)
u=B.p(e*0.26)
w=x.p
t=B.a([B.r(v,B.at(B.c(d.b,v,v,v,v,v,v,B.n(v,v,v,v,v,v,v,v,v,v,v,e*0.5,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,v,v),A.f,v,v,new B.q(v,v,v,u,D.dvY,new B.ab(A.aC,A.aH,A.x,t,v,v),A.o),v,e,v,v,v,v,v,e)],w)
if(f)A.d.u(t,B.a([A.at,B.c(d.a,v,1,A.a2,v,v,v,D.fM_,v,v,v)],w))
return B.ax(v,B.x(t,A.m,v,A.e,A.O,0,A.p),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dXt(this,d),v,v,v,v,v,v,!1,A.a3)},
c28(d,e){return this.axr(d,e,!0)},
c1Q(d){var w,v,u,t,s,r,q=this,p=null,o=d.b,n=o===D.aUk||o===D.AT,m=d.d,l=B.ap(m,A.w,0.55)
l.toString
m=B.ap(m,A.kj,0.5)
m.toString
m=B.a([l,A.dD,m],x.O)
l=q.b9U(d)
w=n?190:138
v=B.p(24)
u=B.M(A.aY,A.r,1)
w=B.ax(p,B.r(p,B.bB(B.p(23),B.b4(p,p,p,new C.agk(0,q.gCh(),p,p,p),A.fY),A.ap),A.f,p,p,new B.q(p,p,u,v,p,p,A.o),p,w,p,A.ih,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.dXr(q),p,p,p,p,p,p,!1,A.a3)
v=n?5:4
u=x.p
t=B.a([],u)
for(s=0;s<8;++s){r=F.il[s]
t.push(new B.cv(A.A,p,p,new B.dy(A.dt,A.A,A.f,q.c28(r,n?58:54),p),p))}l=B.a([l,A.ak,w,A.ad,B.E(B.le(0.92,t,v,8,12,A.uN,p,!1),1)],u)
if(o!==D.aaP){o=A.c.j(0.16)
w=B.p(28)
l.push(B.r(p,B.ch(new C.dXs(q)),A.f,p,p,new B.q(o,p,p,w,p,p,A.o),p,p,p,D.bFm,H.aoP,p,p,p))}return B.r(p,B.x(l,A.m,p,A.e,A.j,0,A.p),A.f,p,p,new B.q(p,p,p,p,p,new B.ab(A.aC,A.aH,A.x,m,p,p),A.o),p,p,p,p,p,p,p,p)},
bF9(d,e){var w=this,v=null,u=w.OC(),t=w.b9U(d),s=B.E(w.aQa(e),1),r=x.p,q=B.a([B.bT(0,B.ax(v,B.r(v,B.at(B.c(F.il[e].a,v,v,v,v,v,v,A.Lf,v,v,v),v,v,v),A.f,A.w,v,v,v,v,v,v,v,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dXl(w),v,v,v,v,v,v,!1,A.a3),0,0,0)],r)
if(u!=null)u=!w.f||!w.r
else u=!1
if(u)q.push(B.ao(8,w.aZF(22),v,v,v,10,8,v))
return B.r(v,B.x(B.a([t,s,new B.a6(v,38,new B.an(A.a0,v,A.ac,A.t,q,v),v)],r),A.m,v,A.e,A.j,0,A.p),A.f,A.w,v,v,v,v,v,v,v,v,v,v)},
aT9(d,e){return B.c9(this.gab5(),new C.dXq(this,e,d),null)},
bLO(d){var w,v,u,t=this,s=null,r=t.a.c,q=r==="carscreen"
if(t.f)return B.uc(t.aT9(d,q))
r=r==="imac"?26:8
w=d.c
v=B.ap(w,A.c,0.18)
v.toString
w=B.a([v,w],x.O)
v=B.p(q?26:14)
u=B.a([new B.ad(0,A.I,d.d.j(0.25),A.J,36)],x.V)
return new B.h5(1.5384615384615383,B.r(s,B.bB(B.p(q?20:8),t.aT9(d,q),A.ap),A.f,s,s,new B.q(s,s,s,v,u,new B.ab(A.aC,A.aH,A.x,w,s,s),A.o),s,s,s,A.aoJ,new B.R(8,8,8,r),s,s,s),s)}}
C.byt.prototype={
a2(d,e){var w,v,u,t,s,r=e.a,q=e.b,p=0+r,o=0+q
$.T()
w=B.L()
v=this.c
u=B.ap(v,A.w,0.6)
u.toString
t=B.ap(v,A.kj,0.4)
t.toString
w.san(new B.ab(A.aC,A.aH,A.x,B.a([u,A.dD,t],x.O),null,null).aC(0,new B.a1(0,0,p,o)))
d.aG(new B.a1(0,0,p,o),w)
for(p=this.b,o=p*0.4,p*=0.3,s=0;s<5;++s){w=Math.sin(o+s)
u=Math.sin(p+s*1.7)
t=new B.ar(A.U,A.T,A.W,A.X,A.V)
t.r=v.j(0.1).gp(0)
t.y=D.bL2
d.O(new B.k(r*(0.15+0.2*s+0.05*w),q*(0.3+0.3*u)),q*(0.2+0.04*s),t)}},
aH(d){return!0}}
C.agk.prototype={
a2(d,e){var w=this
return K.Mo(d,e,w.b,w.c,w.e,w.d)},
aH(d){return!0}}
C.aNW.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bxf.prototype={}
C.a9W.prototype={
C(d){var w=null
return B.cc(B.fe(w,w,w,!0,!0,D.ajx,w,1,!0,w,0,!1,w,!1,w,w,B.aK(w,w,w,w,I.atG,w,w,w,new C.cnM(d),w,w,w,w,w,w),w,!0,w,w,w,w,w,D.hjt,w,w,w,1,w,!0),D.ajx,B.cj(B.a([D.eFs,B.ch(new C.cnN())],x.p),w,w,D.bGs,w,w,A.ah,!1),w,!1,!1,w,w)}}
C.Y0.prototype={
S(){var w=B.a(["Pizza","Burgers","Tacos","Salad","Pasta","Sushi"],x.s)
return new C.aH6(w,new B.aw(A.az,$.aA()),$,A.bA,0,B.a([],x.X),null,null)}}
C.aH6.prototype={
a1(){this.a3()
this.mx()},
b7V(d){var w=this.d.length
return A.n.F(A.h.bb(A.h.F(A.h.F(-1.5707963267948966-d,6.283185307179586)+6.283185307179586,6.283185307179586)/(6.283185307179586/w)),w)},
mP(d){var w,v=this,u=v.r
if(Math.abs(u)<0.001)return
v.f=v.f+u*d
v.r=u*Math.exp(-d*0.9)
w=v.b7V(v.f)
if(w!==v.x){v.x=w
E.mJ("bell",24+A.n.F(w,7),90,0.25)}if(Math.abs(v.r)<0.12){v.r=0
v.l(new C.eUF(v))
C.JR("bell",B.a([0,4,7,12],x.t),1100,0.55)}},
cdL(){if(this.d.length<2)return
this.l(new C.eUB(this))},
b2j(d){var w=this,v=A.a.i(w.e.a.a)
if(v.length===0||w.d.length>=12)return
w.l(new C.eUA(w,v))},
C(d){var w,v,u,t,s=this,r=null,q=s.gcdK(),p=s.d,o=B.E(B.ax(r,B.b4(r,r,r,new C.byF(p,s.f,r),A.fY),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a3),1),n=s.w
if(n.length===0)n=s.r===0?"Tap the wheel to spin":""
w=x.p
n=B.x(B.a([o,new B.a6(r,40,B.at(B.c(n,r,r,r,r,r,r,D.fTP,r,r,r),r,r,r),r)],w),A.m,r,A.e,A.j,0,A.p)
o=B.a([],w)
for(v=0;v<p.length;++v){u=D.aDu[A.n.F(v,8)].j(0.9)
t=new B.aL(20,20)
o.push(B.ax(r,B.r(r,B.c(p[v],r,r,r,r,r,r,D.fT1,r,r,r),A.f,r,r,new B.q(u,r,r,new B.bb(t,t,t,t),r,r,A.o),r,r,r,A.eN,A.hj,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,new C.eUD(s,v),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!1,A.a3))}p=A.c.j(0.07)
return E.lW(A.aW,A.f9,"Cannot decide? Let the wheel choose! Type your own options (what to eat, who goes first, which game) and add them. Tap the wheel or the Spin button. Press and hold an option to remove it.",n,"SPIN THE WHEEL",B.x(B.a([new E.fj(o,r,r),B.B(B.a([B.E(B.aQ(r,A.M,!1,r,!0,A.t,r,B.aR(),s.e,r,r,r,r,r,2,B.bC(r,new B.b7(4,B.p(14),A.a1),r,r,r,r,r,r,!0,r,r,r,r,r,r,p,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jl,"Add an option",r,r,r,r,r,!0,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),A.y,!0,r,!0,r,!1,r,A.am,r,r,r,r,r,r,r,r,r,1,r,r,!1,"\u2022",r,r,r,new C.eUE(s),r,!1,r,r,!1,r,!0,r,A.ag,r,r,r,r,r,r,r,r,r,r,r,A.dp,!0,A.a9,r,A.as,r,r,r,r),1),A.aa,new E.fK(A.i2,"Add",s.gcdI(s),A.c,r),A.b9,new E.fK(A.tj,"Spin",q,A.be,r)],w),A.m,r,A.e,A.j,0,r,r)],w),A.m,r,A.e,A.O,0,A.p))}}
C.byF.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=k/2,i=e.b,h=i/2+10,g=new B.k(j,h),f=Math.min(k,i)/2-24
i=f+8
k=$.T()
w=B.L()
w.r=D.blc.gp(0)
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
o.r=D.aDu[A.n.F(r,8)].gp(0)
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
if(p.length>12)p=A.a.aw(p,0,11)+"\u2026"
n=new B.j_(new B.f_(p,l,l,A.d5,l,l,l,l,l,l,D.fGk),A.a9,A.cg,new B.kc(1),l,l,l,l,A.ci,l,A.cM)
n.f3()
p=n.b
o=p.c
p=p.a.c
n.a2(d,new B.k(f-o-16,-p.gb2(p)/2))
i.restore()}i=B.L()
i.r=D.aj9.gp(0)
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
h.r=A.ba.gp(0)
d.ae(m,h)},
aH(d){return!0}}
C.WN.prototype={
S(){return new C.bmD($,A.bA,0,B.a([],x.X),null,null)}}
C.bmD.prototype={
a1(){this.a3()
this.mx()},
mP(d){var w=this
if(!w.f)return
if((w.e-=d)<=0){w.e=0
w.f=!1;++w.r
C.JR("bell",B.a([0,4,7,12],x.t),1500,0.6)
w.Vd(900,new C.e3T())}w.l(new C.e3U())},
b2l(d){return this.l(new C.e3O(this,d))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m===0?0:o.e/(m*60)
m=o.e
w=A.a.b3(A.n.v(A.h.aq(m,60)),2,"0")
v=A.a.b3(A.n.v(A.n.F(A.h.cA(m),60)),2,"0")
m=B.b4(n,n,n,new C.btl(l,A.c7,n),A.aVR)
u=B.c(w+":"+v,n,n,n,n,n,n,D.fKZ,n,n,n)
if(o.f)t="Stay focused"
else t=o.e===0?"Time for a break!":"Ready"
s=x.p
t=B.at(new B.a6(280,280,new B.an(A.A,n,A.ac,A.t,B.a([m,B.x(B.a([u,B.c(t,n,n,n,n,n,n,D.fJT,n,n,n),A.at,B.c("Sessions done: "+o.r,n,n,n,n,n,n,A.vS,n,n,n)],s),A.m,n,A.e,A.O,0,A.p)],s),n),n),n,n,n)
u=B.a([],s)
for(r=0;r<6;++r){q=D.dst[r]
u.push(new E.e_(""+q+" min",o.d===q,new C.e3Q(o,q),n,A.c7,n))}m=o.f
p=m?Aa.v5:A.fO
m=m?"Pause":"Start"
return E.lW(A.c7,A.f9,"Work in short bursts, then rest. Pick a time, press Start, and put your phone down until it chimes. The classic is 25 minutes of work, then a 5 minute break. Great for homework, chores and studying.",t,"FOCUS TIMER",B.x(B.a([new E.fj(u,n,n),new E.fj(B.a([new E.fK(p,m,new C.e3R(o),A.be,n),new E.fK(A.nP,"Reset",new C.e3S(o),A.c,n)],s),n,n)],s),A.m,n,A.e,A.O,0,A.p))}}
C.btl.prototype={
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
v.san(new B.he(A.A,-1.5707963267948966,4.71238898038469,A.x,B.a([u,t,u],x.O),null,null).aC(0,B.c0(s,r)))
d.cT(w,-1.5707963267948966,6.283185307179586*this.b,!1,v)},
aH(d){return d.b!==this.b}}
C.VY.prototype={
S(){return new C.bmc($,A.bA,0,B.a([],x.X),null,null)}}
C.bmc.prototype={
a1(){this.a3()
this.mx()},
mP(d){var w,v,u,t,s,r,q,p=this
if(!p.e)return
p.f+=d
w=D.U8.h(0,p.d)
w.toString
v=A.d.eJ(w,new C.dOQ())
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
E.mJ("flute",D.cd3[t]+5,1400,0.35)}p.l(new C.dOR())},
gcdO(){var w,v,u,t,s,r,q,p
if(!this.e)return new B.Lb("Press Start",0.5)
w=D.U8.h(0,this.d)
w.toString
v=A.d.eJ(w,new C.dOL())
u=A.h.F(this.f,v)
for(t=0,s=0;s<4;++s,t=q){r=w[s]
q=t+r
if(u<q){p=(u-t)/r
switch(s){case 0:return new B.Lb("Breathe in",0.5+0.5*A.dN.az(0,p))
case 1:return new B.Lb("Hold",1)
case 2:return new B.Lb("Breathe out",1-0.5*A.dN.az(0,p))
default:return new B.Lb("Hold",0.5)}}}return new B.Lb("",0.5)},
C(d){var w,v,u,t,s,r=this,q=null,p=r.gcdO(),o=x.p,n=B.a([],o)
for(w=280*p.b,v=x.V,u=3;u>=0;--u){t=w*(1-u*0.12)
s=A.fz.j(0.12+(3-u)*0.05)
n.push(B.r(q,q,A.f,q,q,new B.q(s,q,q,q,u===0?B.a([new B.ad(0,A.I,A.fz.j(0.35),A.J,40)],v):q,q,A.a7),q,t,q,q,q,q,q,t))}n.push(B.c(p.a,q,q,q,q,q,q,A.ru,q,q,q))
n.push(B.ao(0,B.c("Breaths: "+r.w,q,q,q,q,q,q,A.jl,q,q,q),q,q,q,q,q,q))
n=B.at(new B.a6(300,340,new B.an(A.A,q,A.ac,A.t,n,q),q),q,q,q)
o=B.a([],o)
for(w=J.aJ(D.U8.geE(D.U8));w.A();){v=w.gN(w)
o.push(new E.e_(v,r.d===v,new C.dOO(r,v),q,A.fz,q))}w=r.e
v=w?A.v9:A.fO
w=w?"Stop":"Start"
o.push(new E.fK(v,w,new C.dOP(r),A.be,q))
return E.lW(A.fz,A.f9,"Slow breathing helps you feel calm. Follow the circle: breathe in as it grows, hold, and breathe out as it shrinks. Calm is a gentle rhythm, Box is used by athletes, and Sleep (4-7-8) helps you wind down at night.",n,"BREATHE",new E.fj(o,q,q))}}
C.aKC.prototype={}
C.WE.prototype={
S(){return new C.bmu(new B.cA(null,x.A),B.a([],x.au),A.aD,A.c)}}
C.bmu.prototype={
C(d){var w,v,u,t=this,s=null,r=x.p,q=B.a([B.aK(s,s,s,s,I.oJ,s,s,s,new C.e_F(t,d),s,s,s,s,"Share",s)],r),p=B.bB(B.p(18),new B.dS(B.ax(s,B.b4(s,s,s,new C.bou(t.e,t.x,s),A.fY),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.e_G(t),new C.e_H(t),s,s,s,s,s,s,s,s,s,new C.e_I(t),s,s,s,s,!1,A.a3),t.d),A.ap),o=B.a([],r)
for(w=0;w<9;++w){v=D.d5A[w]
u=!t.w&&t.f.B(0,v)
o.push(new E.Gi(v,u,new C.e_J(t,v),!1,s))}u=t.r
return E.lW(A.bG,q,"Draw with your finger. Pick a colour and a brush size, use the eraser to rub out, undo your last line, or clear the page. Press the share button to save or send your picture. Change the paper colour with the paper button.",new B.C(A.bX,p,s),"DRAW PAD",B.x(B.a([new E.fj(o,s,s),E.j6(A.bG,""+A.h.R(u),"Brush",30,2,new C.e_K(t),u),new E.fj(B.a([new E.e_("Eraser",t.w,new C.e_L(t),A.zx,A.bG,s),new E.fK(A.pN,"Undo",new C.e_M(t),A.c,s),new E.fK(A.ex,"Clear",new C.e_N(t),A.c,s),new E.fK(A.Qm,"Paper",new C.e_O(t),A.c,s)],r),s,s)],r),A.m,s,A.e,A.O,0,A.p))}}
C.bou.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k
$.T()
w=B.L()
w.r=this.c.gp(0)
d.aG(new B.a1(0,0,0+e.a,0+e.b),w)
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
aH(d){return!0}}
C.Xo.prototype={
S(){var w=x.S
return new C.aGm(B.aS(w),B.aS(w))}}
C.aGm.prototype={
a1(){this.a3()
this.auO()},
auO(){var w,v,u=this,t=x.N,s=B.bA(D.dye,!0,t)
A.d.Ec(s)
w=x.S
v=B.U(s).c
t=B.A(B.cF(s,0,B.ds(u.d,"count",w),v),t)
A.d.u(t,B.cF(s,0,B.ds(u.d,"count",w),v))
A.d.Ec(t)
u.e=t
u.f.a6(0)
u.r.a6(0)
u.w=0
u.x=!1},
cdJ(d){var w,v,u,t,s=this
if(s.x||s.f.q(0,d)||s.r.q(0,d))return
E.mJ("bell",12+A.n.F(d,9),150,0.35)
s.l(new C.eom(s,d))
w=s.f
if(w.a===2){++s.w
v=w.gH(0)
u=w.gak(0)
w=s.e
w===$&&B.d()
t=x.H
if(w[v]===w[u])B.bP(A.nz,new C.eon(s,v,u),t)
else{s.x=!0
B.bP(Ag.Cx,new C.eoo(s),t)}}},
C(d){var w,v,u,t,s,r=this,q=null,p=r.r.a,o=r.e
o===$&&B.d()
w=p===o.length
o=r.d
v=o<=6?3:4
u=B.c("Moves: "+r.w,q,q,q,q,q,q,A.WF,q,q,q)
p=w?"You did it! \ud83c\udf89":"Pairs: "+A.n.aq(p,2)+" / "+o
o=x.p
p=B.x(B.a([new B.C(A.z2,B.B(B.a([u,B.c(p,q,q,q,q,q,q,B.n(q,q,w?A.aW:A.ae,q,q,q,q,q,q,q,q,q,q,q,A.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],o),A.m,q,A.iC,A.j,0,q,q),q),B.E(B.jg(!0,q,q,A.y,new B.iq(v,8,8,1,q),new C.eos(r),r.e.length,A.bg,q,A.ah,!1),1)],o),A.m,q,A.e,A.j,0,A.p)
o=B.a([],o)
for(t=0;t<3;++t){s=D.d7l[t]
o.push(new E.e_(s.b,r.d===s.a,new C.eot(r,s),q,A.aI,q))}o.push(new E.fK(I.asc,"New game",new C.eou(r),A.be,q))
return E.lW(A.aI,A.f9,"Turn over two cards at a time and find the pairs. If they match they stay up. Try to finish in as few moves as you can. Choose Easy, Medium or Hard for more cards.",p,"MEMORY MATCH",new E.fj(o,q,q))}}
C.XA.prototype={
S(){return new C.aGK(B.a([],x.t))}}
C.aGK.prototype={
cdN(d){A.d.a6(this.d)
this.w=!0
this.b2k()},
b2k(){this.d.push(A.d6.aL(4))
this.e=0
this.a0B()},
a0B(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a0B=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t.l(new C.eBu(t))
s=x.H
w=3
return B.b(B.bP(A.mc,null,s),$async$a0B)
case 3:r=t.d,q=B.bA(r,!0,x.S),p=q.length,o=0
case 4:if(!(o<p)){w=6
break}n=q[o]
if(t.c==null){w=1
break}t.aW2(n)
w=7
return B.b(B.bP(new B.bl(1000*Math.max(280,600-r.length*18)),null,s),$async$a0B)
case 7:case 5:++o
w=4
break
case 6:if(t.c==null){w=1
break}t.l(new C.eBv(t))
case 1:return B.h(u,v)}})
return B.i($async$a0B,v)},
aW2(d){this.l(new C.eBs(this,d))
E.mJ("marimba",D.cd2[d]+5,450,0.55)
B.bP(A.OJ,new C.eBt(this),x.H)},
cdP(d){var w,v,u=this
if(!u.w||u.r)return
u.aW2(d)
w=u.d
v=u.e
if(w[v]!==d){G.dH(90,"",600,0,0.5,"saw")
u.l(new C.eBw(u))
return}++v
u.e=v
if(v===w.length){u.l(new C.eBx(u))
B.bP(A.hN,new C.eBy(u),x.H)}},
C(d){var w,v,u,t,s,r,q=this,p=null,o=B.c("Best: "+q.x,p,p,p,p,p,p,O.aYs,p,p,p),n=B.c(q.y,p,p,p,p,p,p,D.fUd,A.K,p,p),m=x.p,l=B.a([],m)
for(w=x.V,v=0;v<4;++v){u=D.aCk[v]
u=u.j(q.f===v?1:0.35)
t=new B.aL(28,28)
s=q.f===v?B.a([new B.ad(0,A.I,D.aCk[v].j(0.8),A.J,30)],w):p
r=new B.ay(A.c.j(q.f===v?0.9:0.15),2,A.r,-1)
l.push(B.ax(p,B.db(p,p,p,p,A.b4,new B.q(u,p,new B.bD(r,r,r,r),new B.bb(t,t,t,t),s,p,A.o),A.jW,p,p,p,p,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.eBz(q,v),p,p,p,p,p,p,!1,A.a3))}o=B.at(new B.C(A.ag,B.x(B.a([o,A.ak,n,A.dr,new B.h5(1,B.le(1,l,2,12,12,p,A.eg,!1),p)],m),A.m,p,A.bb,A.j,0,A.p),p),p,p,p)
n=q.w?"Restart":"Start"
return E.lW(A.bv,A.f9,"Watch the colours light up and listen to the notes. Then repeat the pattern by tapping the same colours in the same order. Each round adds one more. How long can you go?",o,"SIMON SOUNDS",new E.fj(B.a([new E.fK(A.fO,n,q.gcdM(q),A.be,p)],m),p,p))}}
C.XS.prototype={
S(){return new C.bnI(new B.aw(A.az,$.aA()))}}
C.bnI.prototype={
aym(d){return B.pp(A.h.a7(d,2),B.ah("(\\d)(?=(\\d{3})+\\.)",!0,!1,!1,!1),new C.eQ1(),null)},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.d,k=l.a.a,j=B.cK(B.aF(k,",","."))
if(j==null)j=0
w=j*n.e/100
v=j+w
u=v/n.f
if(n.r){u=Math.ceil(u)
v=u*n.f}t=new C.eQa()
l=B.aQ(m,A.M,!1,m,!0,A.t,m,B.aR(),l,m,m,m,m,m,2,B.bC(m,m,m,m,m,m,m,m,!0,new B.b7(4,B.p(16),Ab.yh),m,m,m,m,m,m,m,m,m,m,m,new B.b7(4,B.p(16),D.b7F),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.na,"Bill amount",!0,!0,!1,m,m,m,m,D.fRy,"$ ",m,m,m,m,m,m,m,m),A.y,!0,m,!0,m,!1,m,A.am,m,m,m,m,m,A.eK,m,m,m,1,m,m,!1,"\u2022",m,new C.eQ6(n),m,m,m,!1,m,m,!1,m,!0,m,A.ag,m,m,m,m,m,m,m,m,m,m,m,A.aXp,!0,A.a9,m,A.as,m,m,m,m)
k=A.be.j(0.1)
s=B.p(20)
r=B.M(A.be.j(0.35),A.r,1)
q=x.p
s=B.cj(B.a([l,A.bI,B.r(m,B.x(B.a([t.$2("Tip ("+A.h.R(n.e)+"%)","$"+n.aym(w)),t.$2("Total","$"+n.aym(v)),A8.OG,t.$3$big("Each of "+n.f+" pays","$"+n.aym(u),!0)],q),A.m,m,A.e,A.j,0,A.p),A.f,m,m,new B.q(k,m,r,s,m,m,A.o),m,m,m,m,A.bR,m,m,m)],q),m,m,A.f7,m,m,A.ah,!1)
r=B.a([],q)
for(p=0;p<7;++p){o=D.cRM[p]
r.push(new E.e_(""+o+"%",A.h.R(n.e)===o,new C.eQ7(n,o),m,A.be,m))}l=n.f
return E.lW(A.be,A.f9,"Type the bill, choose a tip and how many people are sharing. You see the tip, the total and what each person pays. Turn on Round up to make the share a whole number.",s,"TIP & SPLIT",B.x(B.a([new E.fj(r,"TIP",m),E.j6(A.aI,""+l,"People",20,1,new C.eQ8(n),l),new E.fj(B.a([new E.e_("Round up",n.r,new C.eQ9(n),m,A.aW,m)],q),m,m)],q),A.m,m,A.e,A.O,0,A.p))}}
C.Xn.prototype={
S(){var w=B.a([3,5],x.t)
return new C.bnb(w,A.d6,$,A.bA,0,B.a([],x.X),null,null)}}
C.bnb.prototype={
a1(){this.a3()
this.mx()},
mP(d){var w,v,u=this,t=u.r
if(t>0){t-=d
u.r=t
if(A.n.F(A.h.bb(t*14),2)===0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aL(6)+1)
u.f=t}if(u.r<=0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aL(6)+1)
u.f=t
E.XU("snare",0,0.5)}u.l(new C.en1())}t=u.y
if(t>0){t-=d
u.y=t
u.x=u.x+d*14
if(t<=0){t=u.at.hC()
u.w=t
u.x=t?0:3.141592653589793
E.mJ("bell",24,400,0.5)}u.l(new C.en2())}},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d
if(m==="dice"){m=B.a([],x.p)
for(w=0;w<o.e;++w){v=o.f
v=v.length>w?v[w]:1
m.push(new C.bg5(v,o.r>0,n))}u=B.ax(n,B.at(B.bY(A.hb,m,A.bp,n,18,18),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.emV(o),n,n,n,n,n,n,!1,A.a3)}else if(m==="coin"){t=A.h.D(Math.abs(Math.cos(o.x)),0.05,1)
m=Math.cos(o.x)
v=B.M(A.df,A.r,6)
s=B.a([new B.ad(0,A.I,A.aW.j(0.4),A.J,30)],x.V)
u=B.ax(n,B.at(B.e0(A.A,B.r(A.A,B.c(m>=0?"HEADS":"TAILS",n,n,n,n,n,n,D.fQL,n,n,n),A.f,n,n,new B.q(n,n,v,n,s,D.eMV,A.a7),n,190,n,n,n,n,n,190),n,n,t),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.emW(o),n,n,n,n,n,n,!1,A.a3)}else{m=o.as
u=B.ax(n,B.at(B.x(B.a([B.c(m===0?"?":""+m,n,n,n,n,n,n,D.fFP,n,n,n),B.c("between "+o.z+" and "+o.Q,n,n,n,n,n,n,A.jl,n,n,n)],x.p),A.m,n,A.e,A.O,0,A.p),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.emX(o),n,n,n,n,n,n,!1,A.a3)}m=x.p
v=B.a([],m)
for(r=0;r<3;++r){q=D.dpr[r]
v.push(new E.e_(q.b,o.d===q.a,new C.emY(o,q),q.c,A.bj,n))}v=B.a([new E.fj(v,n,n)],m)
if(o.d==="dice"){s=o.e
v.push(E.j6(A.bj,""+s,"Dice",4,1,new C.emZ(o),s))}if(o.d==="num"){s=o.z
s=E.j6(A.bj,""+s,"From",100,1,new C.en_(o),s)
p=o.Q
A.d.u(v,B.a([s,E.j6(A.bj,""+p,"To",1000,2,new C.en0(o),p)],m))}return E.lW(A.bj,A.f9,"Tap the screen to roll dice, flip a coin, or pick a random number. Perfect for board games, deciding who goes first, or settling an argument fairly.",u,"LUCKY POCKET",B.x(v,A.m,n,A.e,A.O,0,A.p))}}
C.bg5.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w=(A.d6.ah()-0.5)*0.6
else w=0
v=B.p(22)
u=B.a([new B.ad(0,A.I,A.w.j(0.4),A.cH,14)],x.V)
t=B.a([],x.p)
for(s=D.dLl.h(0,A.n.D(this.c,1,6)),r=s.length,q=0;q<r;++q)t.push(new B.bJ(s[q],p,p,B.r(p,p,A.f,p,p,A.YL,p,18,p,p,p,p,p,18),p))
return B.eT(A.A,w,B.r(p,new B.an(A.a0,p,A.ac,A.t,t,p),A.f,p,p,new B.q(A.c,p,p,v,u,p,A.o),p,100,p,p,A.bH,p,p,100),p)}}
C.aNI.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bAn.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzj()}}
C.aO1.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bAt.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bzD()}}
C.aOp.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bAA.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bA1()}}
C.aOR.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbD())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bE()}}
C.bAK.prototype={
t(){var w,v,u
for(w=this.hk$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hj$
w===$&&B.d()
w.t()
this.bAt()}}
var z=a.updateTypes(["P(u4)","~()","P(a6c)","az<~>()","P(Do)","G(u4,G)","F(F,u4)","P(Dk)","P(a02)","P(ad6)","P(a55)","P(o_)","XT()","VX()","a9W()","Xu()","XI()","Xv()","P(nc)","W3()","agE(a_,G)","afs(a_,G)","~(a7<@,@>)","G(Dk,Dk)","m(el)","P(agr)","P(a2h)","P(Dz)","P(adC)","P(afw)","P(adk)","G(G,rt)","G(G,Do)","m(rt)","~(rt,af<m>,G)","rt?(Do)","Xn()","w(m,a25)","P(abY)","~(Be)","XW()","~(xJ,m,k,u,F)","~(m,u4)","WF()","Xa(a_)","OA(a_)","Wp(a_,bw<F>,bw<F>)","J5(a_)","Y0()","WN()","VY()","WE()","Xo()","XA()","XS()","P(rt)"])
C.fM5.prototype={
$1(d){return d.a==="Hand-crank light"},
$S:z+18}
C.fA0.prototype={
$1(d){return"- "+d.a+": "+d.b+". "+A.d.gH(d.e.split(". "))+"."},
$S:z+24}
C.fI4.prototype={
$1(d){var w
if(!this.a.N2(d))w=Math.abs(d.fr)>0.002||d.fx>0.05
else w=!1
return w},
$S:z+0}
C.fI5.prototype={
$1(d){return d.x},
$S:z+0}
C.fM2.prototype={
$1(d){return d.b===this.a.a},
$S:z+0}
C.fM3.prototype={
$1(d){var w
if(!this.a.N2(d))w=d.fx>0.05||Math.abs(d.fr)>0.002
else w=!1
return w},
$S:z+0}
C.fM4.prototype={
$2(d,e){var w=Math.abs(e.fr)
return w>d?w:d},
$S:z+6}
C.eja.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.ejb.prototype={
$0(){var w=this.a
w.ax=!1
w.ay.push(new B.y(this.b,this.c))},
$S:0}
C.ejc.prototype={
$1(d){var w=this.a.ch,v=w.f
if(v.length!==0){v=A.d.gcZ(v).Q
v.toString
w.lR(v,A.e6,A.ig)}},
$S:7}
C.ejn.prototype={
$0(){var w=this.a
w.x=!0
w.w=null
A.d.a6(w.ay)
w.at=!1
w.Q="Thinking about how to build it\u2026"},
$S:0}
C.ejo.prototype={
$0(){var w,v=this.b
v.x=!1
w=this.a
v.w=w.a
v.Q=w.b
v.at=!0},
$S:0}
C.ejj.prototype={
$0(){var w=this.a
w.y=!0
w.z=0},
$S:0}
C.ejh.prototype={
$2(d,e){var w=this.a
w.r.push(B.cG(B.dF(0,0,0,d,0,0),new C.eji(w,this.b,e)))},
$S:1905}
C.eji.prototype={
$0(){var w=this.a
if(w.c==null||this.b!==w.as)return
this.c.$0()},
$S:0}
C.ejk.prototype={
$0(){var w=this,v=w.b,u=w.c.a,t=v.gXB().alK(0,u[1],u[2],u[3])
u[4].bM(0,new C.ejf(t))
v.e.n(0,t.a,0)
w.d.n(0,u[0],t)
G.dH(700+w.e*120,"",80,0,0.25,"square")
v.l(new C.ejg(w.a,v,w.f,w.r))},
$S:0}
C.ejf.prototype={
$2(d,e){var w=this
switch(d){case"volts":w.a.e=e
break
case"level":w.a.f=e
break
case"ohms":w.a.r=e
break
case"on":w.a.w=e>0
break}},
$S:190}
C.ejg.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.ejl.prototype={
$0(){var w=this,v=w.c,u=w.d.a,t=v.h(0,u[0]),s=v.h(0,u[2])
if(t!=null&&s!=null)w.b.gXB().amB(t,u[1],s,u[3])
G.dH(1500,"",45,0,0.25,"tri")
v=w.b
v.l(new C.eje(w.a,v,w.e,w.f))},
$S:0}
C.eje.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.ejm.prototype={
$0(){G.dH(300,"",360,-1.2,0.3,"square")
var w=this.a
w.l(new C.ejd(w,this.b))},
$S:0}
C.ejd.prototype={
$0(){var w=this.a
w.y=!1
w.z=this.b.c.length},
$S:0}
C.ejr.prototype={
$0(){var w=this.a
return w.l(new C.ejq(w))},
$S:0}
C.ejq.prototype={
$0(){return this.a.at=!0},
$S:0}
C.ejs.prototype={
$0(){var w=this.a
return w.l(new C.ejp(w))},
$S:0}
C.ejp.prototype={
$0(){return this.a.at=!1},
$S:0}
C.ejt.prototype={
$0(){var w=this.a
w.f.sb7(0,this.b)
w.Qx()},
$S:0}
C.eju.prototype={
$0(){return this.a.ZC(this.b)},
$S:0}
C.ejv.prototype={
$1(d){var w=this.a
return w.at&&this.b!=null?w.Qx():w.aZ_()},
$S:2}
C.ejw.prototype={
$0(){var w=this.a
return w.at&&this.b!=null?w.Qx():w.aZ_()},
$S:0}
C.evA.prototype={
$2(d,e){return d+e},
$S:1906}
C.evU.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.evT(w,d))},
$S:570}
C.evT.prototype={
$0(){var w=B.aT(J.t(this.b,"unlocked"))
w=w==null?null:A.h.M(w)
if(w==null)w=0
return this.a.e=w},
$S:0}
C.evV.prototype={
$0(){},
$S:0}
C.evW.prototype={
$0(){},
$S:0}
C.evC.prototype={
$0(){return this.a.l(new C.evB(this.b,this.c))},
$S:0}
C.evB.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.evr.prototype={
$1(d){return this.a.cx===d},
$S:31}
C.evs.prototype={
$1(d){return this.a.cx=d},
$S:30}
C.evt.prototype={
$1(d){return this.a.cy===d},
$S:31}
C.evu.prototype={
$1(d){return this.a.cy=d},
$S:30}
C.evv.prototype={
$1(d){return this.a.db===d},
$S:31}
C.evw.prototype={
$1(d){return this.a.db=d},
$S:30}
C.evx.prototype={
$1(d){return this.a.dx.q(0,d)},
$S:31}
C.evy.prototype={
$1(d){var w=this.a.dx
return w.q(0,d)?w.U(0,d):w.K(0,d)},
$S:30}
C.evz.prototype={
$0(){var w=this.a
return w.l(w.gayW())},
$S:0}
C.evp.prototype={
$1(d){return this.a.$1(!0)},
$S:64}
C.evq.prototype={
$1(d){return this.a.$1(!1)},
$S:116}
C.evo.prototype={
$1(d){return this.a.$1(!1)},
$S:148}
C.evN.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.au(e.b,e.d)
o.ch=n
n=B.b4(p,p,p,new C.bk_(o,p),n)
w=this.b
v=C.bD2("WORLD",w.a,w.c)
u=C.bD2("GRAVITY",B.v(w.b)+" m/s\xb2",A.c)
t=o.x
s=A.h.R(t*100)
t=t<0.25?A.c7:A.be
t=C.bD2("FUEL",""+s+"%",t)
s=o.r.b
r=A.h.R(s*100)
s=s>D.DT[o.db].d?A.c7:A.c
q=x.p
s=B.a([v,u,t,C.bD2("SPEED",""+r,s)],q)
if(o.dx.q(0,0))s.push(C.bD2("HEIGHT",""+A.h.R(A.h.D(0.86-o.f.b,0,1)*1000)+" m",A.c))
n=B.a([n,B.ao(p,B.B(s,A.m,p,A.iC,A.j,0,p,p),p,p,14,14,6,p)],q)
if(o.as==="ready")n.push(o.bIa(w))
if(o.as==="landed"){w=o.d+1
w=w<7?"Next world unlocked: "+D.tv[w].a+".":"You landed on every world!"
v=B.a([new E.fK(A.nQ,"Again",new C.evI(o),A.c,p),new E.fK(A.oE,"Rebuild",new C.evJ(o),A.aW,p)],q)
if(o.d+1<7)v.push(new E.fK(A.jh,"Next world",new C.evK(o),A.be,p))
n.push(C.hCP("Perfect landing!",w,A.be,v))}if(o.as==="crashed")n.push(C.hCP("Crash!",o.at,A.c7,B.a([new E.fK(A.nQ,"Try again",new C.evL(o),A.be,p),new E.fK(A.oE,"Rebuild",new C.evM(o),A.aW,p)],q)))
return new B.an(A.a0,p,A.b_,A.t,n,p)},
$S:65}
C.evI.prototype={
$0(){var w=this.a
return w.l(w.gayW())},
$S:0}
C.evJ.prototype={
$0(){var w=this.a
return w.l(new C.evF(w))},
$S:0}
C.evF.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.evK.prototype={
$0(){var w=this.a
return w.l(new C.evE(w))},
$S:0}
C.evE.prototype={
$0(){var w=this.a;++w.d
w.as="ready"},
$S:0}
C.evL.prototype={
$0(){var w=this.a
return w.l(w.gayW())},
$S:0}
C.evM.prototype={
$0(){var w=this.a
return w.l(new C.evD(w))},
$S:0}
C.evD.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.evO.prototype={
$0(){var w=this.b,v=this.a
if(w<=v.e)v.l(new C.evH(v,w))},
$S:0}
C.evH.prototype={
$0(){var w=this.a
w.d=this.b
w.as="ready"},
$S:0}
C.evP.prototype={
$1(d){return this.a.y=d},
$S:8}
C.evQ.prototype={
$1(d){return this.a.Q=d},
$S:8}
C.evR.prototype={
$1(d){return this.a.z=d},
$S:8}
C.evS.prototype={
$0(){var w=this.a
return w.l(new C.evG(w))},
$S:0}
C.evG.prototype={
$0(){var w=this.a
return w.dy=!w.dy},
$S:0}
C.dOJ.prototype={
$0(){var w=0,v=B.j(x.k),u,t=this,s,r,q
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.ha(B.a([C.hxk(),C.hxl()],x.D),x.K),$async$$0)
case 3:r=e
q=t.a
if(q.c==null){w=1
break}s=q.as
s.toString
s.l_(0,B.cU(J.t(r,1)))
q.l(new C.dOI(q,r))
case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:39}
C.dOI.prototype={
$0(){return this.a.d=x.m.a(J.t(this.b,0))},
$S:0}
C.dOj.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dOk.prototype={
$0(){return this.a.bZY(B.b_(J.t(this.b,"group")))},
$S:0}
C.dOl.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dOm.prototype={
$1(d){return A.a.b3(A.n.fP(A.n.D(A.h.R(d*255),0,255),16),2,"0")},
$S:329}
C.dOK.prototype={
$0(){return E.XU("kick",0,0.25)},
$S:0}
C.dOn.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dOo.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.dOp.prototype={
$0(){return E.XU("kick",0,0.5)},
$S:0}
C.dOq.prototype={
$0(){return G.dH(1300+this.a.RG.aL(900),"",40,0,0.2,"square")},
$S:0}
C.dOs.prototype={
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
u=w}if(u.cy!=null&&!A.d.aS(u.d.e,new C.dOr(u)))u.cy=null
u.id=0},
$S:0}
C.dOr.prototype={
$1(d){var w=this.a
return d.a===w.cy&&w.aAT(d)},
$S:z+10}
C.dOg.prototype={
$0(){var w,v,u=this,t=u.b
if(t)++u.a.p4
w=u.a
v=u.c
w.R8=t?"Yes! That is the "+v.toLowerCase()+".":"That is the "+v.toLowerCase()+". Keep looking for the "+w.p3.toLowerCase()+"."},
$S:0}
C.dOh.prototype={
$0(){var w=this.a
return w.l(w.gc9x())},
$S:0}
C.dOi.prototype={
$0(){return this.a.afg(null)},
$S:0}
C.dOz.prototype={
$0(){var w=this.a.as
return w==null?null:w.fl(0,B.J(["t","shot"],x.N,x.z))},
$S:0}
C.dOA.prototype={
$0(){return this.a.cGh(this.b.a)},
$S:0}
C.dOB.prototype={
$0(){return this.a.afg(this.b)},
$S:0}
C.dOC.prototype={
$1(d){var w=this.a
return w.l(new C.dOy(w,d))},
$S:6}
C.dOy.prototype={
$0(){return this.a.k4=this.b},
$S:0}
C.dOD.prototype={
$0(){var w=this.a
return w.l(new C.dOx(w,this.b))},
$S:0}
C.dOx.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dOE.prototype={
$0(){var w=this.a
return w.l(new C.dOw(w))},
$S:0}
C.dOw.prototype={
$0(){var w=this.a
return w.go=!w.go},
$S:0}
C.dOF.prototype={
$0(){var w=this.a
return w.l(new C.dOv(w))},
$S:0}
C.dOv.prototype={
$0(){var w=this.a,v=w.as
if(v!=null)v.fl(0,B.J(["t","reset"],x.N,x.z))
w.cy=null
w.db=0.5
w.dx=0.05
w.fr=1
w.fy=D.MA},
$S:0}
C.dOG.prototype={
$0(){var w=this.a
return w.l(new C.dOu(w))},
$S:0}
C.dOu.prototype={
$0(){var w=this.a,v=!w.p2
w.p2=v
w.p4=0
w.cy=null
if(v)w.b0Q()
else w.p3=null},
$S:0}
C.dOH.prototype={
$0(){var w=this.a
return w.l(new C.dOt(w))},
$S:0}
C.dOt.prototype={
$0(){var w=this.a
return w.ok=!w.ok},
$S:0}
C.c7U.prototype={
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
$S:258}
C.c7V.prototype={
$1(d){var w=new B.qH([],[]).oj(d.data,!0)
if(x.f.b(w)&&J.t(w,"ngmyBody")!=null)this.a.a.$1(w)},
$S:488}
C.ft9.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)&&w.h(d,1)},
$S:225}
C.fta.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)||w.h(d,1)},
$S:225}
C.ftb.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)!==w.h(d,1)},
$S:225}
C.fti.prototype={
$1(d){return!J.t(d,0)},
$S:225}
C.ftj.prototype={
$1(d){var w=J.a2(d)
return!(w.h(d,0)&&w.h(d,1))},
$S:225}
C.ftk.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)&&w.h(d,1)&&!w.h(d,2)},
$S:225}
C.dQp.prototype={
$1(d){return this.a.avB(0)},
$S:7}
C.dQ3.prototype={
$0(){var w=this.b
return this.a.cx=new B.O(w,B.ilu(),B.U(w).k("O<1,G>")).fI(0)},
$S:0}
C.dQ6.prototype={
$1(d){return""+d},
$S:80}
C.dQq.prototype={
$1(d){return d.b==="buzzer"},
$S:z+7}
C.dQ1.prototype={
$1(d){return this.a.avB(this.b)},
$S:7}
C.dQ2.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="switch",a0="led",a1=this.a
a1.azp(0)
a1.ay=null
a1.ch=""
w=a1.e
switch(this.b){case 0:v=a1.n4(0,d,a1.mz(0.15,0.3))
u=a1.n4(0,d,a1.mz(0.15,0.62))
t=a1.n4(0,"and",a1.mz(0.48,0.46))
s=a1.n4(0,a0,a1.mz(0.82,0.46))
a1=t.a
w.push(new C.o_(v.a,a1,0))
w.push(new C.o_(u.a,a1,1))
w.push(new C.o_(a1,s.a,0))
break
case 1:v=a1.n4(0,d,a1.mz(0.12,0.25))
u=a1.n4(0,d,a1.mz(0.12,0.65))
r=a1.n4(0,"xor",a1.mz(0.46,0.25))
q=a1.n4(0,"and",a1.mz(0.46,0.65))
p=a1.azo(0,a0,a1.mz(0.82,0.25),0)
o=a1.azo(0,a0,a1.mz(0.82,0.65),0)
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
case 2:k=a1.n4(0,"clock",a1.mz(0.15,0.4))
j=a1.n4(0,"not",a1.mz(0.45,0.65))
s=a1.n4(0,a0,a1.mz(0.82,0.3))
i=a1.n4(0,"buzzer",a1.mz(0.82,0.65))
a1=k.a
w.push(new C.o_(a1,s.a,0))
n=j.a
w.push(new C.o_(a1,n,0))
w.push(new C.o_(n,i.a,0))
break
default:h=a1.n4(0,d,a1.mz(0.12,0.25))
g=a1.n4(0,d,a1.mz(0.12,0.7))
f=a1.n4(0,"nor",a1.mz(0.5,0.25))
e=a1.n4(0,"nor",a1.mz(0.5,0.7))
s=a1.n4(0,a0,a1.mz(0.86,0.25))
a1=f.a
w.push(new C.o_(g.a,a1,0))
n=e.a
w.push(new C.o_(n,a1,1))
w.push(new C.o_(h.a,n,0))
w.push(new C.o_(a1,n,1))
w.push(new C.o_(a1,s.a,0))}},
$S:0}
C.dQ7.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.azp(0)
o.ay=this.b
o.ch=""
for(w=this.c,v=w.c,u=v-1,t=v===1,s=0;s<v;++s){r=t?0.5:0.22+0.56*s/u
q=o.x
p="c"+o.y++
o.d.n(0,p,new C.Dk(p,"switch",new B.k(0.14*q.a,r*q.b),0))}o.n4(0,w.e,o.mz(0.86,0.5))},
$S:0}
C.dPX.prototype={
$1(d){return d.b==="switch"},
$S:z+7}
C.dPY.prototype={
$2(d,e){return A.h.aQ(d.c.b,e.c.b)},
$S:z+23}
C.dPZ.prototype={
$1(d){return d.b===this.a.e},
$S:z+7}
C.dQ_.prototype={
$0(){var w=this.a,v=this.b,u=v.c,t=u===1?"":"es"
v=v.e==="led"?"light":"buzzer"
w.ch="Keep the "+u+" switch"+t+" and the "+v+" on the board."
w.CW=!1},
$S:0}
C.dQ0.prototype={
$0(){var w=this.b,v=this.a
if(w.length===0){v.ch="Perfect! Your circuit works for every combination."
v.CW=!0
v.aey(this.c)
if(v.ax)C.JR("bell",B.a([0,4,7,12],x.t),900,0.5)}else{v.ch="Not yet. "+A.d.gH(w)
v.CW=!1
if(v.ax)G.dH(140,"",250,0,0.3,"square")}},
$S:0}
C.dQ8.prototype={
$0(){},
$S:0}
C.dQ9.prototype={
$0(){return A.d.cO(this.a.e,this.b)},
$S:0}
C.dQa.prototype={
$0(){return this.a.cy=null},
$S:0}
C.dQ5.prototype={
$0(){var w=this.a,v=this.b
w.d.U(0,v)
A.d.bq(w.e,new C.dQ4(v))
w.cy=null},
$S:0}
C.dQ4.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+11}
C.dPW.prototype={
$0(){var w=this.a,v=this.c
w.cy=w.n4(0,this.b,new B.k(w.x.a*(0.3+v.ah()*0.4),w.x.b*(0.2+v.ah()*0.6))).a},
$S:0}
C.dQj.prototype={
$0(){var w=this.a
return w.l(new C.dQi(w))},
$S:0}
C.dQi.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.dQk.prototype={
$2(d,e){var w=null,v=this.a,u=new B.au(e.b,e.d)
v.x=u
return B.ax(A.c_,B.jd(B.b4(w,w,w,new C.be_(v,w),u),A.t,w),A.y,!1,w,w,w,w,w,w,w,w,w,new C.dQd(v),w,w,w,new C.dQe(v),new C.dQf(v),new C.dQg(v),w,w,w,w,w,w,w,w,w,w,new C.dQh(v),w,w,w,!1,A.a3)},
$S:35}
C.dQh.prototype={
$1(d){return this.a.cbj(d.b)},
$S:55}
C.dQf.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.ckB(u)
if(t!=null){v.as=t
v.at=u
return}w=v.aAp(u)
if(w!=null){v.z=w
v.Q=v.d.h(0,w).c.av(0,u)}},
$S:49}
C.dQg.prototype={
$1(d){var w,v,u=this.a
if(u.as!=null)u.at=d.b
else{w=u.z
if(w!=null){v=u.d.h(0,w)
if(v!=null){w=d.b
v.c=new B.k(A.h.D(w.a+u.Q.a,46,u.x.a-46),A.h.D(w.b+u.Q.b,46,u.x.b-46))}}}},
$S:17}
C.dQe.prototype={
$1(d){var w,v,u,t=this.a
if(t.as!=null){w=t.c2p(t.at)
if(w!=null&&w.a!==t.as){v=t.e
A.d.bq(v,new C.dQb(w))
u=t.as
u.toString
v.push(new C.o_(u,w.a,w.b))
B.kl()}}t.z=t.as=null},
$S:37}
C.dQb.prototype={
$1(d){var w=this.a
return d.b===w.a&&d.c===w.b},
$S:z+11}
C.dQd.prototype={
$1(d){return this.a.ayf(d.b)},
$S:298}
C.dQl.prototype={
$0(){return this.a.bE4(this.b.a)},
$S:0}
C.dQm.prototype={
$0(){return this.a.avB(this.b.a)},
$S:0}
C.dQn.prototype={
$0(){var w=this.a
return w.l(new C.dQc(w))},
$S:0}
C.dQc.prototype={
$0(){var w=this.a
w.azp(0)
w.ay=null},
$S:0}
C.dQo.prototype={
$0(){return this.a.cBY(this.b)},
$S:0}
C.cXj.prototype={
$0(){var w=this,v=null,u=B.h9(v,A.cM,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.n(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a9,A.cg,v,A.e4,A.ci)
u.f3()
return u},
$S:277}
C.dWo.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dWn.prototype={
$0(){return this.a.d=null},
$S:0}
C.dWq.prototype={
$2(d,e){if(!d&&this.b!=null)this.a.c4n()},
$S:136}
C.dWp.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.ftA.prototype={
$0(){return I.aNf},
$S:z+40}
C.ftB.prototype={
$0(){return D.e1H},
$S:z+43}
C.ftC.prototype={
$0(){return D.dVp},
$S:z+13}
C.ftD.prototype={
$0(){return D.et5},
$S:z+14}
C.ftE.prototype={
$0(){return D.eb_},
$S:z+15}
C.ftF.prototype={
$0(){return I.aN6},
$S:z+16}
C.ftG.prototype={
$0(){return D.eqT},
$S:z+17}
C.ftH.prototype={
$0(){return I.aNe},
$S:z+12}
C.ftI.prototype={
$0(){return D.dXG},
$S:z+19}
C.f8w.prototype={
$2(d,e){return new C.agE(e,$.bHA()[e],new C.f8v(e,this.a),null)},
$S:z+20}
C.f8v.prototype={
$0(){var w=this.a,v=L.aKE.h(0,$.bHA()[w].a)
$.au2=v==null?"music":v
B.a8(this.b,!1).cf(B.ek(new C.f8t(w),!1,null,x.H))},
$S:0}
C.f8t.prototype={
$1(d){return $.bHA()[this.a].e.$0()},
$S:42}
C.f8x.prototype={
$2(d,e){return new C.afs(e,D.aD1[e],new C.f8u(this.a,e),null)},
$S:z+21}
C.f8u.prototype={
$0(){return this.a.d.$1(D.aD1[this.b])},
$S:0}
C.f8c.prototype={
$0(){return this.a.as=!0},
$S:0}
C.f8b.prototype={
$0(){return this.a.as=!1},
$S:0}
C.f81.prototype={
$0(){var w=this.a
w.ch=0
w.as=!1},
$S:0}
C.f82.prototype={
$1(d){return this.boM(d)},
boM(d){var w=0,v=B.j(x.I),u,t=this,s,r,q
var $async$$1=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:r=t.a
r.grd().sp(0,d/t.b)
r.gK7().sp(0,0.5)
w=3
return B.b($.aU.glU(),$async$$1)
case 3:r=$.aU.aB$.x.h(0,r.f)
s=r==null?null:r.gbg()
if(!(s instanceof B.ox))throw B.V(B.bd("closed"))
q=C
w=4
return B.b(s.lG(t.c),$async$$1)
case 4:u=q.fSu(f,t.d,t.e)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$$1,v)},
$S:681}
C.f83.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.f80(w,d))},
$S:6}
C.f80.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.f84.prototype={
$0(){return this.a.ch=-1},
$S:0}
C.f8a.prototype={
$1(d){var w=this
return new B.e5(new C.f89(w.a,w.b,w.c,w.d),null)},
$S:19}
C.f89.prototype={
$2(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=x.w,a2=B.aH(a3,a0,a1).w
a1=B.aH(a3,a0,a1).w
w=x.p
v=B.a([D.h0C,A.at,D.h7d,A.ad],w)
for(u=d.d,t=d.a,s=x.G,r=d.b,q=d.c,p=0;p<3;p=o){o=p+1
n=B.c("SLAB "+o,a0,a0,a0,a0,a0,a0,D.fR2,a0,a0,a0)
m=new B.aL(12,12)
l=new B.aL(12,12)
l=B.a([new B.bz(1,A.b7,B.aQ(a0,A.M,!1,a0,!0,A.t,a0,B.aR(),r[p],a0,a0,a0,a0,a0,2,new B.ej(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Title",a0,M.Lv,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b7(4,new B.bb(m,m,m,m),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ag,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jK,!0,A.a9,a0,A.as,a0,a0,a0,a0),a0),A.aa,new B.bz(2,A.b7,B.aQ(a0,A.M,!1,a0,!0,A.t,a0,B.aR(),q[p],a0,a0,a0,a0,a0,2,new B.ej(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Small line",a0,M.Lv,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b7(4,new B.bb(l,l,l,l),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ag,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jK,!0,A.a9,a0,A.as,a0,a0,a0,a0),a0)],w)
m=B.a([],w)
for(k=0;k<30;++k){j=D.dGc[k]
i=new B.aL(12,12)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.A(t.a.c.d,s)
t.w=h}g=A.d.gH(h).j(0.3)}else g=A.c.j(0.06)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.A(t.a.c.d,s)
t.w=h}f=A.d.gH(h)}else f=A.bC
e=new B.ay(f,u[p].B(0,j)?1.8:1,A.r,-1)
m.push(B.ax(a0,B.r(a0,B.W(j,u[p].B(0,j)?A.c:A.aR,a0,a0,a0,22),A.f,a0,a0,new B.q(g,a0,new B.bD(e,e,e,e),new B.bb(i,i,i,i),a0,a0,A.o),a0,a0,a0,A.eN,a0,a0,a0,42),A.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new C.f87(a4,p,u,j),a0,a0,a0,a0,a0,a0,!1,A.a3))}A.d.u(v,B.a([n,A.ak,new B.c1(A.aK,A.e,A.j,A.m,a0,A.p,a0,0,l,a0),A.Q,new B.a6(a0,44,B.cj(m,a0,a0,a0,a0,a0,A.aK,!1),a0),A.ay],w))}v.push(B.bS(A.Bb,a0,new C.f88(t,r,q,u,a3),a0))
return new B.C(new B.R(0,0,0,a2.f.d),B.bo(!0,new B.cV(new B.aZ(0,1/0,0,a1.a.b*0.86),B.cj(v,a0,a0,A.wP,a0,a0,A.ah,!0),a0),!0,!1,A.af,!0,!0),a0)},
$S:103}
C.f87.prototype={
$0(){var w=this
return w.a.$1(new C.f86(w.b,w.c,w.d))},
$S:0}
C.f86.prototype={
$0(){var w=this.c
this.b[this.a]=w
return w},
$S:0}
C.f88.prototype={
$0(){var w=this,v=w.a
v.l(new C.f85(v,w.b,w.c,w.d))
B.a8(w.e,!1).P(null)},
$S:0}
C.f85.prototype={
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
C.f8k.prototype={
$0(){var w=this.a
return w.l(new C.f8j(w))},
$S:0}
C.f8j.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.f8l.prototype={
$0(){return E.uK(this.b,this.a.f,"scene")},
$S:0}
C.f8m.prototype={
$2(d,e){var w,v=null,u=this.b.d
u=B.ap(A.d.gH(u),A.d.gak(u),0.4)
u.toString
w=this.a.gK7().x
w===$&&B.d()
return new B.bQ(new B.q(v,v,v,v,v,new B.c_(D.b59,0.9,A.x,v,0,B.a([u.j(0.06+0.03*w),A.c4],x.O),v,v),A.o),A.bl,v,v)},
$S:334}
C.f8n.prototype={
$2(d,e){var w=null,v=Math.min(e.b-36,350),u=this.a
return B.at(new B.dy(A.dt,A.A,A.f,B.c9(new B.hQ(B.a([u.grd(),u.gK7()],x.dS)),new C.f8i(u,this.b,v),w),w),w,w,w)},
$S:209}
C.f8i.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=s.grd().x
r===$&&B.d()
w=r<0.9?1:1-C.bui(r,0.9,0.98)
v=s.gK7().x
v===$&&B.d()
u=A.dN.az(0,v)
switch(s.gazq().a){case 0:s=s.bDf(t.b,r,u,t.c)
break
case 1:s=s.bU6(t.b,r,u,t.c)
break
case 2:s=s.cGK(t.b,r,u,t.c)
break
case 3:s=s.bG4(t.b,r,u,t.c)
break
case 4:s=s.bJs(t.b,r,u,t.c)
break
case 5:s=s.cbk(t.b,r,u,t.c)
break
default:s=null}return B.d1(s,w)},
$S:159}
C.f8o.prototype={
$2(d,e){var w=null,v=B.abL(this.b),u=this.c.d,t=B.ap(A.d.gH(u),A.d.gak(u),0.4)
t.toString
u=B.ap(A.d.gH(u),A.d.gak(u),0.4)
u.toString
u=v.cPP(t,A.bC,u,3.5)
t=this.a
v=t.grd().x
v===$&&B.d()
return B.Zj(B.lA(w,w,w,w,1,0,w,new C.f8h(t),A.h.D(v,0,1)),u)},
$S:1910}
C.f8h.prototype={
$1(d){var w=this.a
w.grd().sp(0,d)
if(w.as)w.l(new C.f8d(w))},
$S:6}
C.f8d.prototype={
$0(){return this.a.as=!1},
$S:0}
C.f8p.prototype={
$0(){var w=this.a
w.grd().sp(0,0)
w.a05()},
$S:0}
C.f8q.prototype={
$1(d){var w=this.a
w.l(new C.f8g(w,d))
if(w.as)w.a05()},
$S:6}
C.f8g.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.f8r.prototype={
$0(){var w=this.a
w.l(new C.f8f(w,this.b))
w.grd().sp(0,0)
if(w.as)w.a05()},
$S:0}
C.f8f.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.f8s.prototype={
$0(){var w=this.a
return w.l(new C.f8e(w,this.b))},
$S:0}
C.f8e.prototype={
$0(){var w=B.A(this.b,x.G)
return this.a.w=w},
$S:0}
C.f7Z.prototype={
$2(d,e){return A.h.aQ(d.a,e.a)},
$S:1911}
C.f8_.prototype={
$1(d){return d.b},
$S:1912}
C.drl.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+4}
C.drm.prototype={
$1(d){return d.b===this.a},
$S:z+8}
C.dri.prototype={
$1(d){return d.a===this.a&&d.b===this.b},
$S:z+4}
C.drj.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.drk.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.drn.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dro.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.drp.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.drq.prototype={
$1(d){return d.d<this.a.ax},
$S:z+25}
C.drr.prototype={
$1(d){return this.a.ax-d.f>d.e},
$S:z+26}
C.drs.prototype={
$1(d){return this.a.ax-d.c>900},
$S:z+27}
C.drt.prototype={
$1(d){return this.a.ax-d.d>700},
$S:z+28}
C.dru.prototype={
$1(d){return this.a.ax-d.d>1100},
$S:z+29}
C.drv.prototype={
$1(d){return this.a.ax-d.d>4200},
$S:z+30}
C.euV.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.euK.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.euM.prototype={
$2(d,e){return d+e.d*7+A.n.F(A.a.gY(e.b),97)},
$S:z+31}
C.euN.prototype={
$2(d,e){return d+A.n.F(A.a.gY(e.a),31)+A.n.F(A.a.gY(e.b),17)},
$S:z+32}
C.euQ.prototype={
$1(d){var w=D.n3.h(0,d.b),v=w.e,u=v.length,t=w.a
return u!==0?t+" ("+v[A.n.F(d.d,u)]+")":t},
$S:z+33}
C.euR.prototype={
$3(d,e,f){var w,v,u,t,s=this,r=s.a,q=r.d.b,p=B.U(q),o=x.dg,n=B.A(new B.ei(new B.cR(new B.X(q,new C.euS(d),p.k("X<1>")),new C.euT(r),p.k("cR<1,rt?>")),o),o.k("K.E"))
r=n.length
if(r===0||f>4){if(e.length>1)s.b.push(A.d.aK(e,"  \u2192  "))
return}for(q=s.c,p=f+1,o=x.N,w=s.b,v=0;v<n.length;n.length===r||(0,B.H)(n),++v){u=n[v]
if(w.length>=6)return
t=B.A(e,o)
t.push(q.$1(u))
s.$3(u,t,p)}},
$S:z+34}
C.euS.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.euT.prototype={
$1(d){return this.a.d.a.h(0,d.b)},
$S:z+35}
C.euO.prototype={
$1(d){return D.n3.h(0,d.b).c===D.yc},
$S:z+55}
C.euP.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.evk.prototype={
$1(d){var w=this.a,v=d.a,u=A.h.D((v-w.f.a)/1e6,0,0.05)
w.f=d
w=w.d
w.wc(0,u)
w.a89(A.n.aq(v,1000))},
$S:7}
C.euU.prototype={
$0(){},
$S:0}
C.euG.prototype={
$0(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$$0=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$$0)
case 6:e.aE("String","ngmy_core_reaction_lab_v1",s.a.d.aj())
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
C.euX.prototype={
$1(d){var w=null,v=this.a.b
return B.bo(!0,B.x(B.a([A.Q,B.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.W(D.n3.h(0,v).b,D.n3.h(0,v).d,w,w,w,w),w,w,w,w,w,!1,w,w,w,w,w,D.hip,w,B.c(D.n3.h(0,v).a,w,w,w,w,w,w,A.h9,w,w,w),w,w,w),B.dO(!1,w,w,w,!0,w,w,w,!0,w,w,A1.atK,w,w,w,w,new C.euW(d),!1,w,w,w,w,w,w,w,D.h9T,w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p),!0,!1,A.af,!0,!0)},
$S:29}
C.euW.prototype={
$0(){B.a8(this.a,!1).P(!0)
return null},
$S:0}
C.euZ.prototype={
$1(d){var w,v,u,t=null,s=B.aH(d,t,x.w).w,r=B.a([D.eFe],x.p)
for(w=0;w<6;++w){v=D.aDo[w]
u=B.c(v.a,t,t,t,t,t,t,A.h9,t,t,t)
r.push(B.dO(!1,t,t,t,!0,t,t,t,!0,t,t,D.c5s,t,t,t,t,new C.euY(d,v),!1,t,t,t,t,t,B.c(v.b,t,t,t,t,t,t,A.na,t,t,t),t,u,t,t,t))}return B.bo(!0,new B.cV(new B.aZ(0,1/0,0,s.a.b*0.7),B.cj(r,t,t,D.bK8,t,t,A.ah,!0),t),!0,!1,A.af,!0,!0)},
$S:29}
C.euY.prototype={
$0(){B.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.euJ.prototype={
$1(d){var w=null
return B.es(B.a([B.bM(!1,A.dF,w,w,!0,w,w,w,new C.euH(d),w,w),B.bM(!1,A.Fc,w,w,!0,w,w,w,new C.euI(d),w,w)],x.p),w,w,L.m7,D.h7o,w,w,w,w,D.hac,w)},
$S:18}
C.euH.prototype={
$0(){B.a8(this.a,!1).P(!1)
return null},
$S:0}
C.euI.prototype={
$0(){B.a8(this.a,!1).P(!0)
return null},
$S:0}
C.evi.prototype={
$0(){var w=this.a
return w.l(new C.evh(w))},
$S:0}
C.evh.prototype={
$0(){return this.a.r=!1},
$S:0}
C.evj.prototype={
$2(d,e){var w,v,u,t=null,s=new B.au(e.b,e.d),r=this.a
if(!r.w){w=r.d
w.cy=s
B.nD(new C.ev8(r,s))}else{w=r.d
if(!w.cy.B(0,s))w.cy=s}v=r.r
u=w.a.a===0&&r.w?D.bfK:t
v=B.a([B.b4(u,t,t,new C.bjY(w,v,new C.ev9(r),new C.eva(r),w),s)],x.p)
if(!r.r&&r.w)v.push(B.ao(t,new B.du(!0,B.c9(w,new C.evb(r),t),t),t,t,10,10,6,t))
if(r.ax)v.push(r.bLa())
return B.ax(A.c_,B.jd(new B.an(A.a0,t,A.b_,A.t,v,t),A.t,t),A.y,!1,t,t,t,t,t,t,t,t,t,new C.evc(r),t,r.gcm_(),t,new C.evd(r),new C.eve(r),new C.evf(r),t,t,t,t,t,t,t,t,t,t,new C.evg(r),t,t,t,!1,A.a3)},
$S:35}
C.ev8.prototype={
$0(){return this.a.adE(this.b)},
$S:0}
C.evg.prototype={
$1(d){return this.a.cEt(d.b)},
$S:55}
C.eve.prototype={
$1(d){return this.a.cm0(d.b)},
$S:49}
C.evf.prototype={
$1(d){return this.a.cm1(d.b)},
$S:17}
C.evd.prototype={
$1(d){return this.a.b4q()},
$S:37}
C.evc.prototype={
$1(d){return this.a.aek(d.b)},
$S:298}
C.ev9.prototype={
$0(){return this.a.z},
$S:722}
C.eva.prototype={
$0(){return this.a.Q},
$S:307}
C.evb.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.a.bPq()
if(p.length===0)return A.bL
w=A.w.j(0.55)
v=B.p(14)
u=B.M(A.bC,A.r,1)
t=B.a([D.h4W,A.cT],x.p)
for(s=p.length,r=0;r<p.length;p.length===s||(0,B.H)(p),++r)t.push(B.c(p[r],q,2,A.a2,q,q,q,A.aYo,q,q,q))
return B.r(q,B.x(t,A.B,q,A.e,A.O,0,A.p),A.f,q,q,new B.q(w,q,u,v,q,q,A.o),q,q,q,q,A.hj,q,q,q)},
$S:69}
C.euL.prototype={
$4(d,e,f,g){var w=null,v=e.j(0.2),u=B.p(12),t=B.M(e.j(0.6),A.r,1),s=x.p
return new B.C(A.ed,B.B(B.a([B.r(w,B.W(d,e,w,w,w,21),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,38,w,w,w,w,w,38),A.bc,B.E(B.x(B.a([B.c(f,w,w,w,w,w,w,Ai.Lo,w,w,w),A.bD,B.c(g,w,w,w,w,w,w,F.acm,w,w,w)],s),A.B,w,A.e,A.j,0,A.p),1)],s),A.B,w,A.e,A.j,0,w,w),w)},
$S:1913}
C.ev4.prototype={
$0(){var w=this.a.c
w.toString
return B.a8(w,!1).hQ()},
$S:0}
C.ev5.prototype={
$0(){var w=this.a
return w.l(new C.ev3(w))},
$S:0}
C.ev3.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.ev6.prototype={
$0(){var w=this.a
return w.l(new C.ev2(w))},
$S:0}
C.ev2.prototype={
$0(){var w=this.a,v=!w.ay
w.ay=v
w.d.db=v},
$S:0}
C.ev7.prototype={
$0(){var w=this.a
return w.l(new C.ev1(w))},
$S:0}
C.ev1.prototype={
$0(){return this.a.r=!0},
$S:0}
C.ev0.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=B.a([],x.s)
for(w=D.n3.gdT(D.n3),w=w.gad(w);w.A();){v=w.gN(w)
if(v.b.c===e)p.push(v.a)}w=B.c(d,q,q,q,q,q,q,B.n(q,q,A.c.j(0.45),q,q,q,q,q,q,q,q,9.5,q,q,A.u,q,q,!0,q,1.4,q,q,q,q,q,q),q,q,q)
v=x.p
u=B.a([],v)
for(t=p.length,s=this.a,r=0;r<p.length;p.length===t||(0,B.H)(p),++r)u.push(s.cze(p[r]))
return new B.C(A.OT,B.x(B.a([new B.C(A.aow,w,q),B.B(u,A.m,q,A.e,A.j,0,q,q)],v),A.B,q,A.e,A.j,0,A.p),q)},
$S:z+37}
C.ev_.prototype={
$0(){return this.a.cbr(this.b)},
$S:0}
C.drh.prototype={
$0(){var w=this,v=null,u=B.h9(v,A.cM,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.n(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a9,A.cg,v,A.e4,A.ci)
u.f3()
return u},
$S:277}
C.bQK.prototype={
$1(d){return d.r<=0},
$S:z+38}
C.bQV.prototype={
$1(d){var w=this.a
return d.a===w||d.c===w},
$S:z+9}
C.bQQ.prototype={
$1(d){var w=this,v=d.a,u=w.a
if(!(v===u&&d.b===w.b&&d.c===w.c&&d.d===w.d))v=v===w.c&&d.b===w.d&&d.c===u&&d.d===w.b
else v=!0
return v},
$S:z+9}
C.bQW.prototype={
$1(d){return this.a.N2(d)&&!d.x},
$S:z+0}
C.bQX.prototype={
$2(d,e){return Math.max(d,this.a.aD8(e))},
$S:z+6}
C.bQZ.prototype={
$2(d,e){var w=this.a
return w.bX(0,d.a+"."+e,new C.bR_(w))},
$S:z+5}
C.bR_.prototype={
$0(){return this.a.a},
$S:101}
C.bQY.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:70}
C.bR0.prototype={
$2(d,e){var w=this.a
return w.bX(0,this.b.$1(this.c.$2(d,e)),new C.bR1(w))},
$S:z+5}
C.bR1.prototype={
$0(){return this.a.a},
$S:101}
C.bQM.prototype={
$2(d,e){var w=this.a
return w.bX(0,d.a+"."+e,new C.bQN(w))},
$S:z+5}
C.bQN.prototype={
$0(){return this.a.a},
$S:101}
C.bQL.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:70}
C.bQO.prototype={
$2(d,e){var w=this.a
return w.bX(0,this.b.$1(this.c.$2(d,e)),new C.bQP(w))},
$S:z+5}
C.bQP.prototype={
$0(){return this.a.a},
$S:101}
C.bQJ.prototype={
$1(d){var w=this.a
return d!==w&&d.b==="battery"&&d.e===1.5&&!d.x&&Math.abs(d.fr)>0.5*Math.abs(w.fr)},
$S:z+0}
C.bR2.prototype={
$1(d){var w=this.a
if(!(d.a===w&&d.b===this.b))w=d.c===w&&d.d===this.b
else w=!0
return w},
$S:z+9}
C.bQR.prototype={
$1(d){return d!==this.b&&this.a.aJx(d)&&Math.abs(d.fr)>0.0005},
$S:z+0}
C.bQU.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bQT.prototype={
$1(d){return d.fx>=this.a&&!d.x},
$S:z+0}
C.bQS.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bL3.prototype={
$1(d){return d.Q>0.05},
$S:z+0}
C.bL4.prototype={
$2(d,e){return Math.max(d,e.Q)},
$S:z+6}
C.bL2.prototype={
$2(d,e){return new B.ab(A.aZ,A.b1,A.x,e,D.dfx,null).aC(0,d)},
$S:1914}
C.cuW.prototype={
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
$S:190}
C.fZ_.prototype={
$1(d){var w
$.T()
w=B.L()
w.r=d.gp(0)
return w},
$S:1915}
C.fZ1.prototype={
$2(d,e){var w
$.T()
w=B.L()
w.b=A.ab
w.c=e
w.r=d.gp(0)
w.d=A.bF
return w},
$S:1916}
C.fZ2.prototype={
$5(d,e,f,g,h){return B.bv(new B.a1(d,e,d+f,e+g),new B.aL(h,h))},
$4(d,e,f,g){return this.$5(d,e,f,g,5)},
$S:1917}
C.fZ0.prototype={
$3(d,e,f){var w
$.T()
w=B.L()
w.san(new B.ab(A.aZ,A.b1,A.x,B.a([e,f],x.O),null,null).aC(0,d))
return w},
$S:1918}
C.bKG.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.bKH.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bKF(w))},
$S:0}
C.bKF.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bKI.prototype={
$0(){return B.a([],x.F)},
$S:1919}
C.bKJ.prototype={
$1(d){return this.a.by(d).a>15e5},
$S:451}
C.bKK.prototype={
$0(){var w,v,u
J.bHM(this.b)
w=this.a
if(w.c==null)return
v=this.c
if(w.a.c.rO(v))if(C.hii(v.b))w.b3V(v)
else w.a1i(v)
else{u=w.a.c.bgz(v)
w.afS(u==null?"The "+$.qS().h(0,v.b).b+" is off. Give it power first.":u)}},
$S:0}
C.bKE.prototype={
$1(d){return new B.e5(new C.bKB(this.a,this.b),null)},
$S:19}
C.bKB.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p=null,o=this.b,n=new C.bKC(this.a,o,a3),m=$.qS(),l=o.b,k=m.h(0,l).d,j=A.h.R(o.ch/1.04),i=new C.bKD(o,n,k),h=B.p(26),g=B.M(k.j(0.55),A.r,1.4),f=x.V,e=B.a([new B.ad(0,A.I,k.j(0.25),A.J,26)],f),d=B.r(p,p,A.f,p,p,new B.q(A.aY,p,p,B.p(3),p,p,A.o),p,4,p,p,p,p,p,42),a0=k.j(0.2),a1=B.M(k,A.r,1)
a1=B.r(p,B.at(B.c(m.h(0,l).c,p,p,p,p,p,p,A.p5,p,p,p),p,p,p),A.f,p,p,new B.q(a0,p,a1,p,p,p,A.a7),p,42,p,p,p,p,p,42)
a0=x.p
w=B.E(B.x(B.a([B.c(m.h(0,l).b,p,1,A.a2,p,p,p,A.jJ,p,p,p),D.h4L],a0),A.B,p,A.e,A.j,0,A.p),1)
v=k.j(0.2)
u=B.p(14)
t=B.M(k,A.r,1)
u=B.B(B.a([a1,A.bc,w,B.r(p,B.c(""+A.h.R(o.ch*100)+"%",p,p,p,p,p,p,B.n(p,p,k,p,p,p,p,p,p,p,p,15,p,p,A.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.f,p,p,new B.q(v,p,t,u,p,p,A.o),p,p,p,p,A.mf,p,p,p)],a0),A.m,p,A.e,A.j,0,p,p)
t=A.w.j(0.35)
v=B.p(18)
w=B.M(A.dq,A.r,1)
a1=30+28*o.ch
s=B.p(8)
r=B.a([k.j(0.85),A.aD],x.O)
q=B.M(A.aF,A.r,2)
f=B.a([new B.ad(0,A.I,k.j(0.5),A.J,14)],f)
v=B.r(p,B.at(B.db(p,B.at(new B.dy(A.dP,A.A,A.f,new B.C(A.hO,B.c(m.h(0,l).c,p,p,p,p,p,p,A.mv,p,p,p),p),p),p,p,p),p,p,A.b4,new B.q(p,p,q,s,f,new B.ab(A.aC,A.aH,A.x,r,p,p),A.o),A.eR,p,a1*0.58,p,p,p,p,p,a1),p,p,p),A.f,p,p,new B.q(t,p,w,v,p,p,A.o),p,120,p,p,p,p,p,1/0)
i=B.B(B.a([i.$2("1\xd7",1),i.$2("2\xd7",2),i.$2("3\xd7",3),i.$2("4\xd7",4),i.$2("5\xd7",5)],a0),A.m,p,A.e,A.j,0,p,p)
w=B.aK(p,p,p,p,B.W(A.as1,k,p,p,p,30),p,p,p,new C.bKx(n,o),p,p,p,p,p,p)
t=B.abL(a2).bg2(k,A.bC,k.j(0.2),A.c,8)
o=B.B(B.a([w,B.E(B.Zj(B.lA(p,p,p,p,5.2,1,p,n,A.h.D(o.ch,1,5.2)),t),1),B.aK(p,p,p,p,B.W(A.a3w,k,p,p,p,30),p,p,p,new C.bKy(n,o),p,p,p,p,p,p)],a0),A.m,p,A.e,A.j,0,p,p)
return B.bo(!0,B.r(p,B.x(B.a([d,A.ad,u,A.ay,v,A.ad,i,A.at,o,B.B(B.a([B.E(B.c(j<=1?"Normal size":"About "+j+" times the normal size",p,p,p,p,p,p,P.hr,p,p,p),1),B.bM(!1,A4.aZj,p,p,!0,p,p,p,new C.bKz(a2),p,B.fP(p,p,k.j(0.25),p,p,p,p,p,p,p,p,A.c,p,p,p,p,p,A.tg,p,p,p,p,p,p,p,p))],a0),A.m,p,A.e,A.j,0,p,p)],a0),A.m,p,A.e,A.O,0,A.p),A.f,p,p,new B.q(p,p,g,h,e,D.cco,A.o),p,p,p,A.CA,D.bGM,p,p,p),!0,!1,A.af,!0,!0)},
$S:81}
C.bKC.prototype={
$1(d){var w=this.a
w.l(new C.bKv(this.b,d))
this.c.$1(new C.bKw())
w.a.toString},
$S:6}
C.bKv.prototype={
$0(){return this.a.ch=A.h.D(this.b,1,5.2)},
$S:0}
C.bKw.prototype={
$0(){},
$S:0}
C.bKD.prototype={
$2(d,e){var w=this,v=null,u=Math.abs(w.a.ch-e)<0.05,t=u?w.c.j(0.28):A.c.j(0.06),s=B.p(14),r=u?w.c:A.bC
r=B.M(r,A.r,u?2:1)
return B.E(B.ax(v,B.db(v,B.at(new B.dy(A.dt,A.A,A.f,B.c(d,v,v,v,v,v,v,B.n(v,v,u?w.c:A.ae,v,v,v,v,v,v,v,v,14,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v),v,v,v),v,v,A.b4,new B.q(t,v,r,s,v,v,A.o),A.h2,v,v,v,A.kt,A.tb,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.bKA(w.b,e),v,v,v,v,v,v,!1,A.a3),1)},
$S:634}
C.bKA.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bKx.prototype={
$0(){return this.a.$1(this.b.ch-0.4)},
$S:0}
C.bKy.prototype={
$0(){return this.a.$1(this.b.ch+0.4)},
$S:0}
C.bKz.prototype={
$0(){B.a8(this.a,!1).P(null)
return null},
$S:0}
C.bL_.prototype={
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
C.bL0.prototype={
$0(){},
$S:0}
C.bK5.prototype={
$0(){},
$S:0}
C.bL1.prototype={
$1(d){return Math.abs(d.c-this.a)<0.16&&Math.abs(d.d-this.b)<0.1},
$S:z+0}
C.bKZ.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.au(e.b,e.d)
o.at=n
w=o.a.c
v=o.d
u=o.y
t=o.z
s=o.x
r=this.b
q=x.p
n=B.a([B.ax(A.c_,new B.dS(B.b4(p,p,p,new C.akz(w,v,u,t,s,r==null?A.ji:r,p),n),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bKT(o),new C.bKU(o),new C.bKV(o),p,p,p,p,p,p,p,p,p,p,new C.bKW(o),p,p,p,!1,A.a3)],q)
if(o.a.c.a.length===0)n.push(D.bf1)
w=o.ay
if(w!=null){v=B.p(14)
u=B.M(A.cR,A.r,1)
n.push(B.ao(p,B.ax(p,B.r(p,B.B(B.a([D.fW1,B.E(B.c(w,p,p,p,p,p,p,D.fNW,p,p,p),1)],q),A.B,p,A.e,A.j,0,p,p),A.f,p,p,new B.q(D.bl5,p,u,v,p,p,A.o),p,p,p,p,A.nE,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bKX(o),p,p,p,p,p,p,!1,A.a3),p,p,10,10,8,p))}if(o.x!=null){o=B.B(B.a([D.bMj,new E.fK(A.zz,"Cut wire",new C.bKY(o),A.c7,p)],q),A.m,p,A.e,A.j,0,p,p)
w=B.p(18)
n.push(B.ao(8,B.r(p,o,A.f,p,p,new B.q(F.Zg,p,B.M(A.bC,A.r,1),w,p,p,A.o),p,p,p,p,F.an7,p,p,p),p,p,12,12,p,p))}else{w=o.e
if(w!=null&&A.d.q(o.a.c.a,w)){w=o.e
w.toString
n.push(B.ao(8,o.cmA(w),p,p,10,10,p,p))}}return B.jd(new B.an(A.a0,p,A.b_,A.t,n,p),A.t,p)},
$S:251}
C.bKU.prototype={
$1(d){var w,v,u,t=this.a,s=d.b,r=t.baL(s)
if(r!=null){t.l(new C.bKR(t,r,d))
return}w=t.b4A(s)
if(w!=null){t.Q=w
v=w.c
u=t.at
t.as=new B.k(v*u.a,w.d*u.b).av(0,s)
t.l(new C.bKS(t,w))}},
$S:49}
C.bKR.prototype={
$0(){var w=this.a
w.y=this.b
w.z=this.c.b},
$S:0}
C.bKS.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bKV.prototype={
$1(d){var w=this.a
if(w.y!=null)w.l(new C.bKP(w,d))
else if(w.Q!=null)w.l(new C.bKQ(w,d.b.X(0,w.as)))},
$S:17}
C.bKP.prototype={
$0(){return this.a.z=this.b.b},
$S:0}
C.bKQ.prototype={
$0(){var w,v=this.a,u=v.Q
u.toString
w=this.b
u.c=A.h.D(w.a/v.at.a,0.14,0.86)
u=v.Q
u.toString
u.d=A.h.D(w.b/v.at.b,0.08,0.92)},
$S:0}
C.bKT.prototype={
$1(d){var w,v,u,t=this.a
if(t.y!=null&&t.z!=null){w=t.z
w.toString
v=t.baL(w)
if(v!=null&&v.a!==t.y.a){w=t.a.c
u=t.y
if(w.amB(u.a,u.b,v.a,v.b)!=null)G.dH(1500,"",40,0,0.22,"square")}}t.Q=t.z=t.y=null
t.afQ()},
$S:37}
C.bKW.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.b4A(u)
if(t!=null){v.l(new C.bKM(v,t))
if(D.mp.am(0,t.b))v.cx4(t)
w=new B.Y(Date.now(),0,!1)
if(v.r===t&&w.by(v.w).a<38e4){v.l(new C.bKN(v,t))
v.r=null}else{v.r=t
v.w=w}v.a.toString
return}v.l(new C.bKO(v,v.cK2(u)))},
$S:55}
C.bKM.prototype={
$0(){var w,v=this.a,u=v.d=this.b
v.x=null
v=u.b
if(v==="switch"){w=!u.w
u.w=w
G.dH(w?1700:1100,"",30,0,0.45,"noise")}if(v==="crank"){u.f=Math.min(1,u.f+0.35)
G.dH(200,"",70,0,0.2,"saw")}},
$S:0}
C.bKN.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
C.bKO.prototype={
$0(){var w=this.a
w.x=this.b
w.e=w.d=null},
$S:0}
C.bKX.prototype={
$0(){var w=this.a
return w.l(new C.bKL(w))},
$S:0}
C.bKL.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bKY.prototype={
$0(){var w=this.a
A.d.U(w.a.c.b,w.x)
w.x=null
G.dH(300,"",50,0,0.35,"noise")
w.afQ()},
$S:0}
C.bK6.prototype={
$0(){return this.a.bt4(this.b)},
$S:0}
C.bKs.prototype={
$5$max$min(d,e,f,g,h){var w=null
return B.B(B.a([B.c(d,w,w,w,w,w,w,D.fI0,w,w,w),B.E(B.lA(this.b.d,w,w,w,g,h,w,new C.bKu(this.a,f),A.h.D(e,h,g)),1)],x.p),A.m,w,A.e,A.j,0,w,w)},
$3(d,e,f){return this.$5$max$min(d,e,f,1,0)},
$S:1920}
C.bKu.prototype={
$1(d){var w=this.a
w.l(new C.bKt(this.b,d))
w.a.toString},
$S:6}
C.bKt.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bKr.prototype={
$2(d,e){var w=null,v=A.c.j(0.06),u=B.p(10)
return B.E(B.r(w,B.x(B.a([B.c(d,w,w,w,w,w,w,A.aXW,w,w,w),B.c(e,w,w,w,w,w,w,D.fKQ,w,w,w)],x.p),A.m,w,A.e,A.j,0,A.p),A.f,w,w,new B.q(v,w,w,u,w,w,A.o),w,w,w,w,A.uK,w,w,w),1)},
$S:106}
C.bKd.prototype={
$0(){var w=this.a
return w.l(new C.bKc(w))},
$S:0}
C.bKc.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.bKe.prototype={
$0(){var w=this.a
w.a.c.U(0,this.b)
w.e=w.d=null
G.dH(260,"",70,0,0.35,"noise")
w.afQ()},
$S:0}
C.bKf.prototype={
$0(){var w=this.a
return w.l(new C.bKb(w))},
$S:0}
C.bKb.prototype={
$0(){return this.a.e=null},
$S:0}
C.bKj.prototype={
$0(){this.a.l(new C.bKa(this.b,this.c))
G.dH(900,"",40,0,0.3,"noise")},
$S:0}
C.bKa.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.bKk.prototype={
$0(){return this.a.b3V(this.b)},
$S:0}
C.bKl.prototype={
$0(){return this.a.a1i(this.b)},
$S:0}
C.bKm.prototype={
$0(){return this.a.a3_(this.b)},
$S:0}
C.bKn.prototype={
$0(){var w=this.a
w.l(new C.bK9(this.b,this.c))
w.a.toString},
$S:0}
C.bK9.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bKo.prototype={
$0(){var w=this.a
w.l(new C.bK8(this.b,this.c))
w.a.toString},
$S:0}
C.bK8.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.as=v===1.5?0:1},
$S:0}
C.bKp.prototype={
$0(){var w=this.a
w.l(new C.bK7(this.b,this.c))
w.a.toString},
$S:0}
C.bK7.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.bKq.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKg.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKh.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKi.prototype={
$1(d){return this.a.f=d},
$S:6}
C.ftl.prototype={
$1(d){return d.aJ8("bulb")},
$S:z+2}
C.ftm.prototype={
$1(d){return d.qu(0,"switch")&&d.aJ8("bulb")},
$S:z+2}
C.ftn.prototype={
$1(d){return A.d.aS(d.a,new C.ft8())},
$S:z+2}
C.ft8.prototype={
$1(d){return d.b==="motor"&&d.fx>0.3},
$S:z+0}
C.fto.prototype={
$1(d){return d.qu(0,"resistor")&&A.d.aS(d.a,new C.ft7())},
$S:z+2}
C.ft7.prototype={
$1(d){return d.b==="led"&&d.fx>0.3&&!d.x},
$S:z+0}
C.ftp.prototype={
$1(d){return!d.qu(0,"battery")&&d.aJ8("bulb")},
$S:z+2}
C.ftc.prototype={
$1(d){return A.d.aS(d.a,new C.ft6())},
$S:z+2}
C.ft6.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.ftd.prototype={
$1(d){return A.d.aS(d.a,new C.ft5())},
$S:z+2}
C.ft5.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fte.prototype={
$1(d){return A.d.aS(d.a,new C.ft4())},
$S:z+2}
C.ft4.prototype={
$1(d){return d.b==="battery"&&d.e===1.5&&d.as>0.95},
$S:z+0}
C.ftf.prototype={
$1(d){var w=d.a
return A.d.aS(w,new C.ft2())&&A.d.aS(w,new C.ft3())&&d.qu(0,"buck")},
$S:z+2}
C.ft2.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.ft3.prototype={
$1(d){return d.b==="phone"&&d.fx>0},
$S:z+0}
C.ftg.prototype={
$1(d){var w=d.a
return A.d.aS(w,new C.ft0())&&A.d.aS(w,new C.ft1())},
$S:z+2}
C.ft0.prototype={
$1(d){return d.b==="diode"&&d.fx>0},
$S:z+0}
C.ft1.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fth.prototype={
$1(d){return A.d.aS(d.a,new C.ft_())},
$S:z+2}
C.ft_.prototype={
$1(d){return d.b==="heater"&&d.fx>0.5},
$S:z+0}
C.e0a.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
w.a6(0)
w.u(0,v.b)},
$S:0}
C.e0j.prototype={
$1(d){var w=this.a.d
return w.aJx(d)&&w.rO(d)},
$S:z+0}
C.e0k.prototype={
$1(d){return d.x},
$S:z+0}
C.e0l.prototype={
$0(){var w=this,v=w.a
v.x=w.b
v.y=w.c
v.z=w.d},
$S:0}
C.e0m.prototype={
$0(){},
$S:0}
C.e09.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=B.p(22),o=x.p,n=B.a([D.hca,A.at,D.fXP,A.Y],o)
for(w=this.a,v=0;v<19;++v){u=D.T7[v]
t=A.c.j(0.06)
s=new B.aL(14,14)
r=new B.ay(A.bC,1,A.r,-1)
n.push(B.ax(q,B.r(q,B.x(B.a([B.c(u.a,q,q,q,q,q,q,A.kd,q,q,q),A.bD,B.c(u.b,q,3,A.a2,q,q,q,D.fOH,q,q,q)],o),A.B,q,A.e,A.j,0,A.p),A.f,q,q,new B.q(t,q,new B.bD(r,r,r,r),new B.bb(s,s,s,s),q,q,A.o),q,q,q,A.cw,A.bg,q,q,q),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.e08(w,d,u),q,q,q,q,q,q,!1,A.a3))}return B.eW(q,F.mT,new B.C(A.bR,new B.a6(340,q,B.cj(n,q,q,q,q,q,A.ah,!0),q),q),q,q,q,q,q,A.dh,q,new B.bc(p,A.a1),q)},
$S:45}
C.e08.prototype={
$0(){B.a8(this.b,!1).P(null)
var w=this.a
w.l(new C.e07(w,this.c))
G.dH(800,"",120,-0.5,0.3,"square")},
$S:0}
C.e07.prototype={
$0(){var w=this.a.d
this.b.C(w)
w.blD()},
$S:0}
C.e05.prototype={
$1(d){return new C.Xa(this.a.d,null)},
$S:z+44}
C.e06.prototype={
$0(){},
$S:0}
C.e0i.prototype={
$1(d){return new B.e5(new C.e0h(this.a),null)},
$S:19}
C.e0h.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.f,j=$.ajD(),i=k<11?j[k]:m,h=i==null,g=!h&&l.r.q(0,k),f=g?A.be:A.aI
k=B.aH(d,m,x.w).w
w=l.r
v=x.p
u=B.a([B.B(B.a([D.h9n,A.b8,B.c(""+w.a+" of 11 done",m,m,m,m,m,m,B.n(m,m,f,m,m,m,m,m,m,m,m,12.5,m,m,A.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],v),A.m,m,A.e,A.j,0,m,m),A.Q,B.bB(B.p(4),B.km(A.bC,m,m,5,m,w.a/11,new B.ln(f,x.c)),A.ap),A.ad],v)
if(h)u.push(D.h_Z)
else{h=f.j(0.1)
t=B.p(14)
s=B.M(f.j(0.5),A.r,1)
r=g?"\u2705":"\ud83c\udfaf"
r=B.c(r+" Now: "+i.a,m,m,m,m,m,m,Ak.Wz,m,m,m)
q=B.c(g?"Well done! You did it.":i.b,m,m,m,m,m,m,A_.Fa,m,m,m)
p=g?"Next challenge \u25b6":"Skip this one"
u.push(B.r(m,B.x(B.a([r,A.at,q,new B.bJ(A.a8,m,m,B.bM(!1,B.c(p,m,m,m,m,m,m,B.n(m,m,f,m,m,m,m,m,m,m,m,m,m,m,A.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,!0,m,m,m,new C.e0f(l,e),m,m),m)],v),A.B,m,A.e,A.j,0,A.p),A.f,m,m,new B.q(h,m,s,t,m,m,A.o),m,m,m,m,A.bg,m,m,m))}u.push(A.Y)
for(o=0;o<11;++o){h=o===l.f?A.c.j(0.09):A.c.j(0.04)
t=new B.aL(12,12)
n=new B.ay(o===l.f?f.j(0.6):A.dq,1,A.r,-1)
if(w.q(0,o))s="\u2705"
else s=o===l.f?"\ud83c\udfaf":"\u2b1c"
s=B.c(s,m,m,m,m,m,m,A.aYm,m,m,m)
r=j[o]
q=w.q(0,o)?A.aF:A.c
u.push(B.ax(m,B.r(m,new B.c1(A.aK,A.e,A.j,A.m,m,A.p,m,0,B.a([s,A.ar,new B.bz(1,A.b7,B.c(r.a,m,m,m,m,m,m,new B.I(!0,q,m,m,m,m,13,A.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],v),m),A.f,m,m,new B.q(h,m,new B.bD(n,n,n,n),new B.bb(t,t,t,t),m,m,A.o),m,m,m,A.f6,A.nE,m,m,m),A.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.e0g(l,o,e),m,m,m,m,m,m,!1,A.a3))}return B.bo(!0,new B.cV(new B.aZ(0,1/0,0,k.a.b*0.75),B.cj(u,m,m,A.wP,m,m,A.ah,!0),m),!0,!1,A.af,!0,!0)},
$S:81}
C.e0f.prototype={
$0(){var w=this.a
w.l(new C.e0d(w))
this.b.$1(new C.e0e())
w.G8()},
$S:0}
C.e0d.prototype={
$0(){var w=this.a
$.ajD()
return w.f=Math.min(11,w.f+1)},
$S:0}
C.e0e.prototype={
$0(){},
$S:0}
C.e0g.prototype={
$0(){var w=this.a
w.l(new C.e0b(w,this.b))
this.c.$1(new C.e0c())
w.G8()},
$S:0}
C.e0b.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e0c.prototype={
$0(){},
$S:0}
C.e0o.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.e0p.prototype={
$0(){var w=0,v=B.j(x.H),u,t=this
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.l5("construction",""),$async$$0)
case 3:if(t.a.c==null){w=1
break}w=4
return B.b(B.a8(t.b,!1).cf(B.ek(new C.e0n(),!1,null,x.H)),$async$$0)
case 4:case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:1}
C.e0n.prototype={
$1(d){B.ju("construction")
return As.hYE()},
$S:z+45}
C.e0q.prototype={
$0(){return E.hJP(this.a,"ELECTRONICS LAB",this.b,A.aI)},
$S:0}
C.e0r.prototype={
$0(){var w=this.a
return w.l(w.d.gd0Z())},
$S:0}
C.e0s.prototype={
$0(){var w=this.a,v=w.d
w.l(v.gtD(v))
w.G8()},
$S:0}
C.cMm.prototype={
$2(d,e){var w=null,v=this.a.gazA().x
v===$&&B.d()
return B.b4(w,w,w,new C.bbN(v,w),A.aw)},
$S:57}
C.cMl.prototype={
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
$S:353}
C.h3c.prototype={
$3(d,e,f){return new C.Wp(this.a,this.b,null)},
$C:"$3",
$R:3,
$S:z+46}
C.h3d.prototype={
$4(d,e,f,g){var w=x.a
return new B.df(e,!1,B.iz(A.A,g,null,new B.bj(B.cP(A.cn,e,null),new B.bp(0.85,1,w),w.k("bj<bO.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
C.dXw.prototype={
$0(){var w=this.a
w.e=this.b
w.y=0
w.z=w.gCh()},
$S:0}
C.dXx.prototype={
$0(){var w,v=this.a
v.e=0
w=this.c
v.y=A.n.F(A.n.F(this.b,w)+w,w)
v.z=v.gCh()},
$S:0}
C.dXH.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.x=new B.k(v.a/u.a,v.b/u.b)
w.w=w.gCh()},
$S:0}
C.dXv.prototype={
$1(d){return new K.J5(F.SR[this.b],new C.dXu(this.a,d),null)},
$S:z+47}
C.dXu.prototype={
$0(){this.a.a=!0
B.a8(this.b,!1).e9()},
$S:0}
C.dXI.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1},
$S:0}
C.dXJ.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.dXo.prototype={
$2(d,e){var w=null,v=this.a,u=v.f?v.gb1M():w
return B.ax(A.c_,B.b4(w,w,w,v.clY(this.b),A.fY),A.y,!1,D.hId,u,w,w,w,new C.dXm(v),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.dXn(v,e),w,w,w,!1,A.a3)},
$S:35}
C.dXn.prototype={
$1(d){var w=this.b
return this.a.cEE(d.b,new B.au(B.aO(1/0,w.a,w.b),B.aO(1/0,w.c,w.d)))},
$S:55}
C.dXm.prototype={
$1(d){var w,v=d.d
if(v==null)v=0
if(Math.abs(v)>120&&this.a.OC()!=null){w=v<0?1:-1
this.a.aDn(w)}},
$S:37}
C.dXF.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.p(14),t=B.M(h?g:A.aY,A.r,1)
return B.ax(w,B.r(w,B.x(B.a([B.W(d,g,w,w,w,20),A.vO,B.c(e,w,w,w,w,w,w,B.n(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,w,w,A.kt,A.jY,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a3)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:698}
C.dXB.prototype={
$0(){return this.a.aDn(-1)},
$S:0}
C.dXC.prototype={
$0(){return this.a.aDn(1)},
$S:0}
C.dXD.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.dXE.prototype={
$0(){return this.a.Kq(0)},
$S:0}
C.dXK.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.dXA.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=B.p(t.b-5),q=t.a,p=q.e,o=t.c,n=p==null?q.c1Q(o):q.bF9(o,p),m=x.p
p=B.a([B.qe(new B.mf(n,new B.b8(p,x.aC)),A.pw,B.rw(),A.b4,A.b4,new C.dXy())],m)
n=t.d
if(n){w=A.h.F(q.gCh(),12)<4
v=w?150:96
u=B.p(16)
m=B.a([A.ar],m)
if(w)m.push(D.bM7)
else m.push(A.b8)
m.push(B.r(s,s,A.f,s,s,new B.q(w?A.be:A.aD,s,s,s,s,s,A.a7),s,9,s,s,s,s,s,9))
m.push(A.ar)
p.push(B.ao(s,B.at(B.db(s,B.B(m,A.m,s,A.e,A.j,0,s,s),s,s,A.ej,new B.q(A.w,s,s,u,s,s,A.o),A.nz,s,28,s,s,s,s,s,v),s,s,s),s,s,0,0,10,s))}o=o.b
if(o===D.AS)p.push(B.ao(s,B.at(B.r(s,s,A.f,s,s,A.MH,s,11,s,s,s,s,s,11),s,s,s),s,s,0,0,10,s))
if(o===D.AT)p.push(B.ao(s,B.r(s,s,A.f,s,s,A.MH,s,9,s,s,s,s,s,9),s,s,s,22,10,s))
if(q.e!=null||n)p.push(B.ao(6,B.ax(s,B.at(B.r(s,s,A.f,s,s,new B.q(A.c.j(0.75),s,s,B.p(3),s,s,A.o),s,5,s,s,s,s,s,120),s,s,s),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dXz(q),s,s,s,s,s,s,!1,A.a3),s,s,0,0,s,s))
return B.bB(r,new B.an(A.a0,s,A.b_,A.t,p,s),A.ap)},
$S:390}
C.dXy.prototype={
$2(d,e){var w=x.a
return new B.df(e,!1,B.iz(A.A,d,null,new B.bj(e,new B.bp(0.92,1,w),w.k("bj<bO.T>"))),null)},
$S:437}
C.dXz.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.dXG.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,230),q=this.a
q=B.a([B.c(A.a.b3(A.n.v(B.d5(q)),2,"0")+":"+A.a.b3(A.n.v(B.fJ(q)),2,"0"),s,s,s,s,s,s,A.vY,s,s,s),A.b8],x.p)
for(w=0;w<4;++w){v=new B.aL(1,1)
q.push(B.r(s,s,A.f,s,s,new B.q(A.c,s,s,new B.bb(v,v,v,v),s,s,A.o),s,4+w*2,s,D.bKF,s,s,s,3))}q.push(A.dw)
q.push(D.h3P)
q.push(A.b9)
v=B.M(A.ae,A.r,1)
u=B.p(4)
t=this.b
q.push(B.r(s,new B.bJ(A.a5,s,s,B.C1(A.A,B.r(s,s,A.f,s,s,new B.q(A.be,s,s,B.p(2),s,s,A.o),s,s,s,A5.Hy,s,s,s,s),s,t/100),s),A.f,s,s,new B.q(s,s,v,u,s,s,A.o),s,12,s,s,s,s,s,26))
q.push(A.p1)
q.push(B.c(""+t+"%",s,s,s,s,s,s,D.fVF,s,s,s))
return new B.dy(A.dt,A.a5,A.f,new B.a6(r,s,B.B(q,A.m,s,A.e,A.j,0,s,s),s),s)},
$S:242}
C.dXt.prototype={
$0(){return this.a.Kq(A.d.cd(F.il,this.b))},
$S:0}
C.dXr.prototype={
$0(){return this.a.Kq(0)},
$S:0}
C.dXs.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,216),q=B.a([],x.p)
for(w=B.cF(F.il,0,B.ds(4,"count",x.S),x.gD),v=w.$ti,w=new B.bN(w,w.gI(0),v.k("bN<ak.E>")),u=this.a,v=v.k("ak.E");w.A();){t=w.d
q.push(u.axr(t==null?v.a(t):t,50,!1))}return new B.dy(A.dt,A.A,A.f,new B.a6(r,s,B.B(q,A.m,s,A.tA,A.j,0,s,s),s),s)},
$S:242}
C.dXl.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.dXq.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.w.j(0.55),l=this.a,k=l.f,j=k?112:10
if(k){k=l.c
k.toString
k=B.aH(k,A.c3,x.w).w.a.a>700}else k=!1
k=k?250:10
w=x.p
k=B.r(n,B.B(B.a([D.hhO,A.ar,B.E(B.c(this.b?"Navigation   Media   Climate":"File   Edit   View   Window   Help",n,1,A.eV,n,n,n,A.LD,n,n,n),1),B.c(A.a.b3(A.n.v(B.d5(new B.Y(Date.now(),0,!1))),2,"0")+":"+A.a.b3(A.n.v(B.fJ(new B.Y(Date.now(),0,!1))),2,"0"),n,n,n,n,n,n,A.u0,n,n,n)],w),A.m,n,A.e,A.j,0,n,n),A.f,m,n,n,n,24,n,n,new B.R(j,0,k,0),n,n,n)
j=B.a([B.b4(n,n,n,new C.byt(l.gCh(),this.c.d,n),A.aw)],w)
if(l.e!=null){if(l.f){m=l.c
m.toString
m=B.aH(m,A.e9,x.w).w.r.b+52}else m=12
v=B.p(10)
u=B.M(A.aY,A.r,1)
t=B.p(10)
s=B.ax(n,B.r(n,n,A.f,n,n,A.afP,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dXp(l),n,n,n,n,n,n,!1,A.a3)
r=B.r(n,n,A.f,n,n,A.afV,n,12,n,n,n,n,n,12)
q=B.ax(n,B.r(n,n,A.f,n,n,D.bab,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,l.gbbe(),n,n,n,n,n,n,!1,A.a3)
p=l.e
p.toString
p=B.a([s,A.eh,r,A.eh,q,A.ar,B.E(B.c(F.il[p].a,n,1,A.a2,n,n,n,A.WA,n,n,n),1)],w)
if(l.OC()!=null)s=!l.f||!l.r
else s=!1
if(s)p.push(l.aZF(19))
s=B.r(n,B.B(p,A.m,n,A.e,A.j,0,n,n),A.f,A.cq,n,n,n,26,n,n,A.fF,n,n,n)
r=l.e
r.toString
j.push(B.bT(0,new B.C(new B.R(26,m,26,58),B.r(n,B.bB(t,B.x(B.a([s,B.E(l.aQa(r),1)],w),A.m,n,A.e,A.j,0,A.p),A.ap),A.f,n,n,new B.q(A.w,n,u,v,D.dBV,n,A.o),n,n,n,n,n,n,n,n),n),0,0,0))}m=A.c.j(0.16)
v=B.p(18)
u=B.M(A.aY,A.r,1)
t=B.a([],w)
for(o=0;o<8;++o)t.push(new B.C(A.kt,l.axr(F.il[o],34,!1),n))
j.push(B.ao(8,B.at(B.r(n,B.B(t,A.m,n,A.e,A.O,0,n,n),A.f,n,n,new B.q(m,n,u,v,n,n,A.o),n,n,n,n,A.li,n,n,n),n,n,n),n,n,0,0,n,n))
return B.r(n,B.x(B.a([k,B.E(new B.an(A.a0,n,A.b_,A.t,j,n),1)],w),A.m,n,A.e,A.j,0,A.p),A.f,A2.a_T,n,n,n,n,n,n,n,n,n,n)},
$S:82}
C.dXp.prototype={
$0(){return this.a.Kq(null)},
$S:0}
C.ftQ.prototype={
$0(){return D.ev8},
$S:z+48}
C.ftR.prototype={
$0(){return D.e2h},
$S:z+49}
C.ftS.prototype={
$0(){return D.dVC},
$S:z+50}
C.ftT.prototype={
$0(){return D.e1D},
$S:z+51}
C.ftU.prototype={
$0(){return D.e78},
$S:z+52}
C.ftV.prototype={
$0(){return D.eqW},
$S:z+53}
C.ftW.prototype={
$0(){return D.et4},
$S:z+54}
C.ftX.prototype={
$0(){return D.e6b},
$S:z+36}
C.cnM.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.cnN.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=(e.b-14)/2,i=x.p,h=B.a([],i)
for(w=$.hNH(),v=j*0.95,u=x.O,t=x.V,s=0;s<8;++s){r=w[s]
q=new B.aL(26,26)
p=r.e
o=B.a([r.d,p],u)
p=B.a([new B.ad(0,A.I,p.j(0.4),A.e_,16)],t)
n=B.c(r.c,k,k,k,k,k,k,Ar.Wy,k,k,k)
m=B.c(r.a,k,k,k,k,k,k,D.fTy,k,k,k)
l=A.c.j(0.85)
h.push(B.ax(k,B.r(k,new B.an(A.a0,k,A.ac,A.t,B.a([new B.cS(k,-6,-6,k,k,k,n,k),new B.bJ(A.lw,k,k,B.x(B.a([m,A.cT,B.c(r.b,k,k,k,k,k,k,new B.I(!0,l,k,k,k,k,12,A.a6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],i),A.B,k,A.e,A.O,0,A.p),k)],i),k),A.f,k,k,new B.q(k,k,k,new B.bb(q,q,q,q),p,new B.ab(A.aC,A.aH,A.x,o,k,k),A.o),k,v,k,k,A.bH,k,k,j),A.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cnL(d,r),k,k,k,k,k,k,!1,A.a3))}return B.bY(A.bE,h,A.bp,k,14,14)},
$S:174}
C.cnL.prototype={
$0(){return B.a8(this.a,!1).cf(B.ek(new C.cnK(this.b),!1,null,x.H))},
$S:0}
C.cnK.prototype={
$1(d){return this.a.f.$0()},
$S:42}
C.eUF.prototype={
$0(){var w=this.a
return w.w=w.d[w.b7V(w.f)]},
$S:0}
C.eUB.prototype={
$0(){var w=this.a
w.w=""
w.r=9+A.d6.ah()*7},
$S:0}
C.eUA.prototype={
$0(){var w=this.a
w.d.push(this.b)
w.e.bQ(0,A.cx)
w.w=""},
$S:0}
C.eUD.prototype={
$0(){var w=this.a
return w.l(new C.eUC(w,this.b))},
$S:0}
C.eUC.prototype={
$0(){var w=this.a.d
if(w.length>2)A.d.cO(w,this.b)},
$S:0}
C.eUE.prototype={
$1(d){return this.a.b2j(0)},
$S:2}
C.e3T.prototype={
$0(){return C.JR("bell",B.a([0,5,9,12],x.t),1500,0.6)},
$S:0}
C.e3U.prototype={
$0(){},
$S:0}
C.e3O.prototype={
$0(){var w=this.a,v=this.b
w.d=v
w.e=v*60
w.f=!1},
$S:0}
C.e3Q.prototype={
$0(){return this.a.b2l(this.b)},
$S:0}
C.e3R.prototype={
$0(){var w=this.a
return w.l(new C.e3P(w))},
$S:0}
C.e3P.prototype={
$0(){var w=this.a
if(w.e<=0)w.e=w.d*60
w.f=!w.f},
$S:0}
C.e3S.prototype={
$0(){var w=this.a
return w.b2l(w.d)},
$S:0}
C.dOQ.prototype={
$2(d,e){return d+e},
$S:76}
C.dOR.prototype={
$0(){},
$S:0}
C.dOL.prototype={
$2(d,e){return d+e},
$S:76}
C.dOO.prototype={
$0(){var w=this.a
return w.l(new C.dON(w,this.b))},
$S:0}
C.dON.prototype={
$0(){var w=this.a
w.d=this.b
w.f=0
w.r=-1},
$S:0}
C.dOP.prototype={
$0(){var w=this.a
return w.l(new C.dOM(w))},
$S:0}
C.dOM.prototype={
$0(){var w=this.a
w.e=!w.e
w.f=0
w.r=-1
w.w=0},
$S:0}
C.e_F.prototype={
$0(){return E.uK(this.b,this.a.d,"drawing")},
$S:0}
C.e_G.prototype={
$1(d){var w=this.a
return w.l(new C.e_E(w,d))},
$S:49}
C.e_E.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aKC(u,v,t))},
$S:0}
C.e_H.prototype={
$1(d){var w=this.a
return w.l(new C.e_D(w,d))},
$S:17}
C.e_D.prototype={
$0(){return A.d.gak(this.a.e).c.push(this.b.b)},
$S:0}
C.e_I.prototype={
$1(d){var w=this.a
return w.l(new C.e_C(w,d))},
$S:23}
C.e_C.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aKC(u,v,t))},
$S:0}
C.e_J.prototype={
$0(){var w=this.a
return w.l(new C.e_B(w,this.b))},
$S:0}
C.e_B.prototype={
$0(){var w=this.a
w.f=this.b
w.w=!1},
$S:0}
C.e_K.prototype={
$1(d){var w=this.a
return w.l(new C.e_A(w,d))},
$S:6}
C.e_A.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.e_L.prototype={
$0(){var w=this.a
return w.l(new C.e_z(w))},
$S:0}
C.e_z.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.e_M.prototype={
$0(){var w=this.a
return w.l(new C.e_y(w))},
$S:0}
C.e_y.prototype={
$0(){var w=this.a.e
if(w.length!==0)w.pop()},
$S:0}
C.e_N.prototype={
$0(){var w=this.a
return w.l(A.d.gtD(w.e))},
$S:0}
C.e_O.prototype={
$0(){var w=this.a
return w.l(new C.e_x(w))},
$S:0}
C.e_x.prototype={
$0(){var w=this.a
w.x=D.aCc[A.n.F(A.d.cd(D.aCc,w.x)+1,4)]},
$S:0}
C.eom.prototype={
$0(){return this.a.f.K(0,this.b)},
$S:0}
C.eon.prototype={
$0(){var w,v,u=this.a
if(u.c==null)return
w=x.t
C.JR("bell",B.a([0,4,7],w),500,0.45)
u.l(new C.eol(u,this.b,this.c))
v=u.r.a
u=u.e
u===$&&B.d()
if(v===u.length)C.JR("bell",B.a([0,4,7,12,16],w),1500,0.6)},
$S:11}
C.eol.prototype={
$0(){var w=this.a
w.r.u(0,B.a([this.b,this.c],x.t))
w.f.a6(0)},
$S:0}
C.eoo.prototype={
$0(){var w=this.a
if(w.c==null)return
w.l(new C.eok(w))},
$S:11}
C.eok.prototype={
$0(){var w=this.a
w.f.a6(0)
w.x=!1},
$S:0}
C.eos.prototype={
$2(d,e){var w=null,v=this.a,u=v.f.q(0,e)||v.r.q(0,e)?1:0
return B.ax(w,B.lB(new C.eoq(v,e),w,A.b4,A.pw,w,w,new B.bp(0,u,x.a),x.i),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.eor(v,e),w,w,w,w,w,w,!1,A.a3)},
$S:83}
C.eor.prototype={
$0(){return this.a.cdJ(this.b)},
$S:0}
C.eoq.prototype={
$3(d,e,f){var w,v,u,t,s,r,q=this,p=null,o=e>0.5,n=B.dA(),m=n.a
m.$flags&2&&B.aj(m)
m[11]=0.001
n.fX(3.141592653589793*e)
m=B.p(16)
w=o?p:D.cbD
if(o)v=q.a.r.q(0,q.b)?A.be.j(0.25):A.c.j(0.12)
else v=p
u=q.a
t=q.b
s=B.M(u.r.q(0,t)?A.be:A.aY,A.r,1)
if(o){r=B.dA()
r.fX(3.141592653589793)
u=u.e
u===$&&B.d()
r=B.fQ(A.A,B.c(u[t],p,p,p,p,p,p,H.acp,p,p,p),p,r,!0)
u=r}else u=D.haS
return B.fQ(A.A,B.r(A.A,u,A.f,p,p,new B.q(v,p,s,m,p,w,A.o),p,p,p,p,p,p,p,p),p,n,!0)},
$S:108}
C.eot.prototype={
$0(){var w=this.a
return w.l(new C.eop(w,this.b))},
$S:0}
C.eop.prototype={
$0(){var w=this.a
w.d=this.b.a
w.auO()},
$S:0}
C.eou.prototype={
$0(){var w=this.a
return w.l(w.gbNT())},
$S:0}
C.eBu.prototype={
$0(){var w=this.a
w.r=!0
w.y="Watch\u2026"},
$S:0}
C.eBv.prototype={
$0(){var w=this.a
w.r=!1
w.y="Your turn!"},
$S:0}
C.eBs.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.eBt.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.eBr(w))},
$S:11}
C.eBr.prototype={
$0(){return this.a.f=-1},
$S:0}
C.eBw.prototype={
$0(){var w,v,u=this.a
u.w=!1
w=u.x
v=u.d.length-1
u.x=Math.max(w,v)
u.y="Oops! You got "+v+". Press Start to try again."},
$S:0}
C.eBx.prototype={
$0(){var w=this.a
return w.y="Great! "+w.d.length+" in a row"},
$S:0}
C.eBy.prototype={
$0(){var w=this.a
if(w.c!=null&&w.w)w.b2k()},
$S:11}
C.eBz.prototype={
$0(){return this.a.cdP(this.b)},
$S:0}
C.eQ1.prototype={
$1(d){return B.v(d.h(0,1))+","},
$S:61}
C.eQa.prototype={
$3$big(d,e,f){var w=null,v=B.E(B.c(d,w,1,A.a2,w,w,w,B.n(w,w,A.aR,w,w,w,w,w,w,w,w,f?16:14,w,w,A.P,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
return new B.C(A.jY,B.B(B.a([v,A.aa,new B.cZ(1,A.cc,new B.dy(A.dt,A.A,A.f,B.c(e,w,w,w,w,w,w,B.n(w,w,A.c,w,w,w,w,w,w,w,w,f?30:18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w),w)],x.p),A.m,w,A.e,A.j,0,w,w),w)},
$2(d,e){return this.$3$big(d,e,!1)},
$S:1921}
C.eQ6.prototype={
$1(d){return this.a.l(new C.eQ5())},
$S:2}
C.eQ5.prototype={
$0(){},
$S:0}
C.eQ7.prototype={
$0(){var w=this.a
return w.l(new C.eQ4(w,this.b))},
$S:0}
C.eQ4.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eQ8.prototype={
$1(d){var w=this.a
return w.l(new C.eQ3(w,d))},
$S:6}
C.eQ3.prototype={
$0(){return this.a.f=A.h.R(this.b)},
$S:0}
C.eQ9.prototype={
$0(){var w=this.a
return w.l(new C.eQ2(w))},
$S:0}
C.eQ2.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.en1.prototype={
$0(){},
$S:0}
C.en2.prototype={
$0(){},
$S:0}
C.emV.prototype={
$0(){var w=this.a
return w.l(new C.emU(w))},
$S:0}
C.emU.prototype={
$0(){var w=this.a,v=w.f.length,u=w.e
if(v!==u)w.f=B.c7(u,1,!1,x.S)
w.r=0.9
E.XU("hat",0,0.6)},
$S:0}
C.emW.prototype={
$0(){var w=this.a
return w.l(new C.emT(w))},
$S:0}
C.emT.prototype={
$0(){this.a.y=1.1
E.mJ("bell",36,200,0.4)},
$S:0}
C.emX.prototype={
$0(){var w=this.a
return w.l(new C.emS(w))},
$S:0}
C.emS.prototype={
$0(){var w=this.a,v=w.z,u=w.Q,t=Math.min(v,u)
u=t+w.at.aL(Math.max(v,u)-t+1)
w.as=u
E.mJ("bell",12+A.n.F(u,12),500,0.5)},
$S:0}
C.emY.prototype={
$0(){var w=this.a
return w.l(new C.emR(w,this.b))},
$S:0}
C.emR.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.emZ.prototype={
$1(d){var w=this.a
return w.l(new C.emQ(w,d))},
$S:6}
C.emQ.prototype={
$0(){var w,v,u,t=this.a,s=t.e=A.h.R(this.b),r=J.eI(s,x.S)
for(w=t.f,v=w.length,u=0;u<s;++u)r[u]=v>u?w[u]:1
t.f=r},
$S:0}
C.en_.prototype={
$1(d){var w=this.a
return w.l(new C.emP(w,d))},
$S:6}
C.emP.prototype={
$0(){return this.a.z=A.h.R(this.b)},
$S:0}
C.en0.prototype={
$1(d){var w=this.a
return w.l(new C.emO(w,d))},
$S:6}
C.emO.prototype={
$0(){return this.a.Q=A.h.R(this.b)},
$S:0}
C.cnI.prototype={
$0(){var w=this
return E.mJ(w.a,w.b,w.c,w.d)},
$S:1};(function aliases(){var w=C.aOy.prototype
w.bAa=w.t
w=C.aNG.prototype
w.bzh=w.t
w=C.aNH.prototype
w.bzi=w.t
w=C.aNL.prototype
w.bzm=w.t
w=C.aPn.prototype
w.bB6=w.t
w=C.aOw.prototype
w.bA8=w.t
w=C.aA_.prototype
w.bwo=w.t
w=C.aA0.prototype
w.bwp=w.t
w=C.aMd.prototype
w.bxO=w.t
w=C.aNW.prototype
w.bzx=w.t
w=C.aNI.prototype
w.bzj=w.t
w=C.aO1.prototype
w.bzD=w.t
w=C.aOp.prototype
w.bA1=w.t
w=C.aOR.prototype
w.bAt=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._static_0,u=a._instance_1u,t=a._instance_1i,s=a._instance_0i,r=a.installInstanceTearOff
w(C.aGB.prototype,"gayW","c8X",1)
v(C,"iuM","c7S",3)
var q
u(q=C.aF9.prototype,"gcib","cic",22)
w(q,"gc9x","b0Q",1)
w(C.aFb.prototype,"gcbg","cbh",1)
t(C.aFr.prototype,"gcbo","cbp",39)
w(q=C.aJL.prototype,"gcBH","cBI",1)
w(q,"gcbq","a05",1)
w(q,"gcmJ","cmK",1)
w(q,"gcbm","a04",3)
w(q,"gcbn","afG",3)
w(q=C.aGA.prototype,"gbL3","ab7",3)
w(q,"gcm_","b4q",1)
w(q,"gcpE","aij",3)
s(q,"gcbs","afH",3)
s(q=C.a6c.prototype,"gtD","a6",1)
u(q,"gcZv","apo",0)
u(q,"gcVX","N2",0)
w(q,"gd0Z","blD",1)
r(C.akz.prototype,"gcbP",0,5,null,["$5"],["lN"],41,0,0)
w(q=C.aFD.prototype,"gcbQ","cbR",1)
w(q,"gcsx","aiF",3)
w(q,"gcit","ah_",3)
w(q,"gczH","ajK",3)
w(q=C.aFv.prototype,"gc4h","adU",3)
w(q,"gbbe","cG6",1)
w(q,"gb1M","cbV",1)
w(q=C.aH6.prototype,"gcdK","cdL",1)
s(q,"gcdI","b2j",1)
w(C.aGm.prototype,"gbNT","auO",1)
s(C.aGK.prototype,"gcdM","cdN",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(B.aE,[C.alQ,C.H6,C.vz,C.aUP,C.a55,C.bcX,C.c7T,C.yL,C.Dk,C.o_,C.bdI,C.Be,C.bvW,C.qI,C.rt,C.Do,C.a02,C.agr,C.a2h,C.Dz,C.adk,C.adC,C.afw,C.GU,C.el,C.u4,C.abY,C.ad6,C.a6c,C.nc,C.bdJ,C.h6,C.mo,C.bxf,C.aKC])
u(B.hv,[C.fM5,C.fA0,C.fI4,C.fI5,C.fM2,C.fM3,C.ejc,C.ejv,C.evU,C.evr,C.evs,C.evt,C.evu,C.evv,C.evw,C.evx,C.evy,C.evp,C.evq,C.evo,C.evP,C.evQ,C.evR,C.dOm,C.dOo,C.dOr,C.dOC,C.c7U,C.c7V,C.ft9,C.fta,C.ftb,C.fti,C.ftj,C.ftk,C.dQp,C.dQ6,C.dQq,C.dQ1,C.dPX,C.dPZ,C.dQ4,C.dQh,C.dQf,C.dQg,C.dQe,C.dQb,C.dQd,C.f8t,C.f82,C.f83,C.f8a,C.f8h,C.f8q,C.f8_,C.drl,C.drm,C.dri,C.drj,C.drk,C.drn,C.dro,C.drp,C.drq,C.drr,C.drs,C.drt,C.dru,C.drv,C.euQ,C.euR,C.euS,C.euT,C.euO,C.euP,C.evk,C.euX,C.euZ,C.euJ,C.evg,C.eve,C.evf,C.evd,C.evc,C.euL,C.bQK,C.bQV,C.bQQ,C.bQW,C.bQY,C.bQL,C.bQJ,C.bR2,C.bQR,C.bQU,C.bQT,C.bQS,C.bL3,C.fZ_,C.fZ2,C.fZ0,C.bKJ,C.bKE,C.bKC,C.bL1,C.bKU,C.bKV,C.bKT,C.bKW,C.bKs,C.bKu,C.bKq,C.bKg,C.bKh,C.bKi,C.ftl,C.ftm,C.ftn,C.ft8,C.fto,C.ft7,C.ftp,C.ftc,C.ft6,C.ftd,C.ft5,C.fte,C.ft4,C.ftf,C.ft2,C.ft3,C.ftg,C.ft0,C.ft1,C.fth,C.ft_,C.e0j,C.e0k,C.e09,C.e05,C.e0i,C.e0n,C.cMl,C.h3c,C.h3d,C.dXv,C.dXn,C.dXm,C.dXF,C.cnK,C.eUE,C.e_G,C.e_H,C.e_I,C.e_K,C.eoq,C.eQ1,C.eQa,C.eQ6,C.eQ8,C.emZ,C.en_,C.en0])
u(B.je,[C.fM4,C.ejh,C.ejf,C.evA,C.evN,C.dPY,C.dQk,C.dWq,C.f8w,C.f8x,C.f89,C.f8m,C.f8n,C.f8i,C.f8o,C.f7Z,C.euM,C.euN,C.evj,C.evb,C.ev0,C.bQX,C.bQZ,C.bR0,C.bQM,C.bQO,C.bL4,C.bL2,C.cuW,C.fZ1,C.bKB,C.bKD,C.bL_,C.bKZ,C.bKr,C.e0h,C.cMm,C.dXo,C.dXA,C.dXy,C.dXG,C.dXs,C.dXq,C.cnN,C.dOQ,C.dOL,C.eos])
u(B.ag,[C.Xa,C.Xv,C.VX,C.W3,C.OB,C.aJK,C.Xu,C.akx,C.WF,C.azF,C.Wp,C.Y0,C.WN,C.VY,C.WE,C.Xo,C.XA,C.XS,C.Xn])
u(B.ai,[C.bn2,C.aOy,C.aNG,C.aNL,C.aFr,C.aPn,C.aOw,C.aA_,C.bAr,C.aMd,C.aNW,C.aOR,C.aO1,C.aNI,C.bmu,C.aGm,C.aGK,C.bnI,C.aOp])
u(B.j1,[C.eja,C.ejb,C.ejn,C.ejo,C.ejj,C.eji,C.ejk,C.ejg,C.ejl,C.eje,C.ejm,C.ejd,C.ejr,C.ejq,C.ejs,C.ejp,C.ejt,C.eju,C.ejw,C.evT,C.evV,C.evW,C.evC,C.evB,C.evz,C.evI,C.evJ,C.evF,C.evK,C.evE,C.evL,C.evM,C.evD,C.evO,C.evH,C.evS,C.evG,C.dOJ,C.dOI,C.dOj,C.dOk,C.dOl,C.dOK,C.dOn,C.dOp,C.dOq,C.dOs,C.dOg,C.dOh,C.dOi,C.dOz,C.dOA,C.dOB,C.dOy,C.dOD,C.dOx,C.dOE,C.dOw,C.dOF,C.dOv,C.dOG,C.dOu,C.dOH,C.dOt,C.dQ3,C.dQ2,C.dQ7,C.dQ_,C.dQ0,C.dQ8,C.dQ9,C.dQa,C.dQ5,C.dPW,C.dQj,C.dQi,C.dQl,C.dQm,C.dQn,C.dQc,C.dQo,C.cXj,C.dWo,C.dWn,C.dWp,C.ftA,C.ftB,C.ftC,C.ftD,C.ftE,C.ftF,C.ftG,C.ftH,C.ftI,C.f8v,C.f8u,C.f8c,C.f8b,C.f81,C.f80,C.f84,C.f87,C.f86,C.f88,C.f85,C.f8k,C.f8j,C.f8l,C.f8d,C.f8p,C.f8g,C.f8r,C.f8f,C.f8s,C.f8e,C.euV,C.euK,C.euU,C.euG,C.euW,C.euY,C.euH,C.euI,C.evi,C.evh,C.ev8,C.ev9,C.eva,C.ev4,C.ev5,C.ev3,C.ev6,C.ev2,C.ev7,C.ev1,C.ev_,C.drh,C.bR_,C.bR1,C.bQN,C.bQP,C.bKG,C.bKH,C.bKF,C.bKI,C.bKK,C.bKv,C.bKw,C.bKA,C.bKx,C.bKy,C.bKz,C.bL0,C.bK5,C.bKR,C.bKS,C.bKP,C.bKQ,C.bKM,C.bKN,C.bKO,C.bKX,C.bKL,C.bKY,C.bK6,C.bKt,C.bKd,C.bKc,C.bKe,C.bKf,C.bKb,C.bKj,C.bKa,C.bKk,C.bKl,C.bKm,C.bKn,C.bK9,C.bKo,C.bK8,C.bKp,C.bK7,C.e0a,C.e0l,C.e0m,C.e08,C.e07,C.e06,C.e0f,C.e0d,C.e0e,C.e0g,C.e0b,C.e0c,C.e0o,C.e0p,C.e0q,C.e0r,C.e0s,C.dXw,C.dXx,C.dXH,C.dXu,C.dXI,C.dXJ,C.dXB,C.dXC,C.dXD,C.dXE,C.dXK,C.dXz,C.dXt,C.dXr,C.dXl,C.dXp,C.ftQ,C.ftR,C.ftS,C.ftT,C.ftU,C.ftV,C.ftW,C.ftX,C.cnM,C.cnL,C.eUF,C.eUB,C.eUA,C.eUD,C.eUC,C.e3T,C.e3U,C.e3O,C.e3Q,C.e3R,C.e3P,C.e3S,C.dOR,C.dOO,C.dON,C.dOP,C.dOM,C.e_F,C.e_E,C.e_D,C.e_C,C.e_J,C.e_B,C.e_A,C.e_L,C.e_z,C.e_M,C.e_y,C.e_N,C.e_O,C.e_x,C.eom,C.eon,C.eol,C.eoo,C.eok,C.eor,C.eot,C.eop,C.eou,C.eBu,C.eBv,C.eBs,C.eBt,C.eBr,C.eBw,C.eBx,C.eBy,C.eBz,C.eQ5,C.eQ7,C.eQ4,C.eQ3,C.eQ9,C.eQ2,C.en1,C.en2,C.emV,C.emU,C.emW,C.emT,C.emX,C.emS,C.emY,C.emR,C.emQ,C.emP,C.emO,C.cnI])
t(C.bAD,C.aOy)
t(C.aGB,C.bAD)
u(B.mY,[C.bk_,C.be_,C.bvh,C.bcD,C.btV,C.btk,C.bdj,C.btm,C.bxp,C.bjY,C.akz,C.bbN,C.byt,C.agk,C.byF,C.btl,C.bou])
t(C.aNH,C.aNG)
t(C.aF9,C.aNH)
t(C.bAo,C.aNL)
t(C.aFb,C.bAo)
u(B.lY,[C.Lo,C.a25,C.Kl])
u(B.av,[C.buj,C.agE,C.afs,C.Rr,C.buQ,C.a9W,C.bg5])
t(C.aJL,C.aPn)
t(C.bjX,B.oS)
t(C.aGA,C.aOw)
t(C.aA0,C.aA_)
t(C.aky,C.aA0)
t(C.aFD,C.bAr)
t(C.bbO,C.aMd)
t(C.aFv,C.aNW)
t(C.bAK,C.aOR)
t(C.aH6,C.bAK)
t(C.bAt,C.aO1)
t(C.bmD,C.bAt)
t(C.bAn,C.aNI)
t(C.bmc,C.bAn)
t(C.bAA,C.aOp)
t(C.bnb,C.bAA)
w(C.aOy,B.cl)
w(C.bAD,E.nV)
w(C.aNG,B.cl)
w(C.aNH,E.nV)
w(C.aNL,B.cl)
w(C.bAo,E.nV)
w(C.aPn,B.f3)
w(C.aOw,B.cl)
w(C.aA_,B.cl)
w(C.aA0,E.nV)
w(C.aMd,B.cl)
v(C.bAr,B.eS)
w(C.aNW,B.cl)
w(C.aNI,B.cl)
w(C.bAn,E.nV)
w(C.aO1,B.cl)
w(C.bAt,E.nV)
w(C.aOp,B.cl)
w(C.bAA,E.nV)
w(C.aOR,B.cl)
w(C.bAK,E.nV)})()
B.jj(b.typeUniverse,JSON.parse('{"Xa":{"ag":[],"w":[]},"bn2":{"ai":["Xa"]},"Xv":{"ag":[],"w":[]},"aGB":{"ai":["Xv"]},"bk_":{"aC":[]},"VX":{"ag":[],"w":[]},"aF9":{"ai":["VX"]},"W3":{"ag":[],"w":[]},"aFb":{"ai":["W3"]},"be_":{"aC":[]},"agE":{"av":[],"w":[]},"afs":{"av":[],"w":[]},"aJK":{"ag":[],"w":[]},"OB":{"ag":[],"w":[]},"aFr":{"ai":["OB"]},"buj":{"av":[],"w":[]},"Rr":{"av":[],"w":[]},"bvh":{"aC":[]},"buQ":{"av":[],"w":[]},"bcD":{"aC":[]},"aJL":{"ai":["aJK"]},"btV":{"aC":[]},"btk":{"aC":[]},"bdj":{"aC":[]},"btm":{"aC":[]},"bxp":{"aC":[]},"Xu":{"ag":[],"w":[]},"bjX":{"aC":[]},"aGA":{"ai":["Xu"]},"bjY":{"aC":[]},"akz":{"aC":[]},"akx":{"ag":[],"w":[]},"aky":{"ai":["akx"]},"WF":{"ag":[],"w":[]},"azF":{"ag":[],"w":[]},"aFD":{"ai":["WF"],"eS":[]},"bbO":{"ai":["azF"]},"bbN":{"aC":[]},"Wp":{"ag":[],"w":[]},"aFv":{"ai":["Wp"]},"byt":{"aC":[]},"agk":{"aC":[]},"a9W":{"av":[],"w":[]},"Y0":{"ag":[],"w":[]},"WN":{"ag":[],"w":[]},"VY":{"ag":[],"w":[]},"WE":{"ag":[],"w":[]},"Xo":{"ag":[],"w":[]},"XA":{"ag":[],"w":[]},"XS":{"ag":[],"w":[]},"Xn":{"ag":[],"w":[]},"aH6":{"ai":["Y0"]},"byF":{"aC":[]},"bmD":{"ai":["WN"]},"btl":{"aC":[]},"bmc":{"ai":["VY"]},"bmu":{"ai":["WE"]},"bou":{"aC":[]},"aGm":{"ai":["Xo"]},"aGK":{"ai":["XA"]},"bnI":{"ai":["XS"]},"bnb":{"ai":["Xn"]},"bg5":{"av":[],"w":[]}}'))
var y={d:'Honest note: no machine can make energy from nothing. A "free energy" or never-stopping machine does not exist, because energy can only be changed from one kind to another. But you CAN make electricity without a battery by catching energy that is already around you: sunlight, wind, moving water, or your own muscles. That is what this design does.',f:"free energy|free electric|perpetual|forever|infinite|unlimited|over.?unity|never.?(stop|end|run out)|no fuel|magnet motor"}
var x=(function rtii(){var w=B.as
return{c:w("ln<u?>"),G:w("u"),J:w("bk<m,F>"),Q:w("dg<m>"),Z:w("Z"),I:w("v5"),M:w("N<dn>"),l:w("N<a50>"),h:w("N<a55>"),V:w("N<ad>"),O:w("N<u>"),F:w("N<Y>"),D:w("N<az<aE>>"),x:w("N<Z>"),E:w("N<af<m>>"),b:w("N<af<F>>"),U:w("N<af<G?>>"),B:w("N<a7<m,aE>>"),g:w("N<k>"),bz:w("N<u4>"),v:w("N<hd>"),eZ:w("N<+(m,m)>"),fT:w("N<+(F,w)>"),L:w("N<+(G,m)>"),u:w("N<+(G,G)>"),r:w("N<+(m,m,Z)>"),e:w("N<+(m,F,F,G)>"),o:w("N<+(m,G,m,G)>"),d:w("N<+(m,m,F,F,a7<m,F>)>"),_:w("N<vz>"),fQ:w("N<abY>"),s:w("N<m>"),cF:w("N<aw>"),X:w("N<KC>"),p:w("N<w>"),bL:w("N<ad6>"),fH:w("N<lg>"),a_:w("N<adk>"),cB:w("N<o_>"),ba:w("N<adC>"),eW:w("N<Do>"),fY:w("N<a02>"),ac:w("N<afw>"),cd:w("N<Dz>"),fr:w("N<agr>"),e4:w("N<a2h>"),au:w("N<aKC>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),fs:w("N<u4?>"),bN:w("N<G?>"),gJ:w("cA<aky>"),A:w("cA<ai<ag>>"),bF:w("af<u>"),gl:w("af<Y>"),ew:w("af<aE>"),j:w("af<@>"),P:w("a7<m,@>"),f:w("a7<@,@>"),bd:w("O<el,m>"),fR:w("O<+(F,w),w>"),w:w("iJ"),gA:w("v9"),gD:w("wz"),k:w("cw"),K:w("aE"),Y:w("u4"),C:w("el"),N:w("m"),bO:w("aw"),a:w("bp<F>"),W:w("b8<m>"),aC:w("b8<G?>"),dg:w("ei<rt>"),m:w("bcX"),a2:w("Dk"),f3:w("rt"),es:w("GU"),q:w("lj"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),R:w("af<@>?"),cK:w("aE?"),T:w("m?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b59=new B.dn(0,0.1)
D.b76=new C.aUP(0,0,0)
D.MA=new C.aUP(0,0.5,0)
D.b7F=new B.ay(A.be,1,A.r,-1)
D.b92=new B.aZ(16,1/0,16,1/0)
D.b9b=new B.aZ(0,1/0,0,210)
D.bqQ=new B.u(1,0.10588235294117647,0.12549019607843137,0.18823529411764706,A.q)
D.dC9=w([D.bqQ,Av.ak0],x.O)
D.eMO=new B.c_(A.FB,1.1,A.x,null,0,D.dC9,null,null)
D.b9j=new B.q(null,null,null,null,null,D.eMO,A.o)
D.bab=new B.q(A.bn,null,null,null,null,null,A.a7)
D.fHz=new B.I(!0,null,null,null,null,null,19,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hjd=new B.D("\u26a1",null,D.fHz,null,null,null,null,null,null,null,null,null)
D.beR=new B.cv(A.A,null,null,D.hjd,null)
D.aYj=new B.I(!0,A.bV,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h8U=new B.D("Tap a part below to put it on the board.\nThen drag from a round dot on one part to a dot on another to join them with a wire.",null,D.aYj,null,A.K,null,null,null,null,null,null,null)
D.eES=new B.C(A.nH,D.h8U,null)
D.bf1=new B.cv(A.A,null,null,D.eES,null)
D.h_3=new B.D("Tap a part below to put it on the board.\nDrag from the right dot of one part to another to connect them.",null,D.aYj,null,A.K,null,null,null,null,null,null,null)
D.eFQ=new B.C(A.Hs,D.h_3,null)
D.bfK=new B.cv(A.A,null,null,D.eFQ,null)
D.agQ=new B.u(1,0.054901960784313725,0.058823529411764705,0.0784313725490196,A.q)
D.bjz=new B.u(1,1,0.16470588235294117,0.10196078431372549,A.q)
D.bjQ=new B.u(0.9333333333333333,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bl5=new B.u(0.9490196078431372,0.2627450980392157,0.0784313725490196,0.027450980392156862,A.q)
D.blc=new B.u(1,0.16470588235294117,0.16470588235294117,0.2,A.q)
D.bly=new B.u(1,1,0.4196078431372549,0.4196078431372549,A.q)
D.bnw=new B.u(1,0.043137254901960784,0.10588235294117647,0.30196078431372547,A.q)
D.boD=new B.u(1,1,0.9686274509803922,0.8,A.q)
D.bpm=new B.u(1,1,0.47843137254901963,0.09411764705882353,A.q)
D.aj9=new B.u(1,0.06666666666666667,0.06666666666666667,0.0784313725490196,A.q)
D.bqk=new B.u(1,1,0.5411764705882353,0.5411764705882353,A.q)
D.ajx=new B.u(1,0.043137254901960784,0.047058823529411764,0.06274509803921569,A.q)
D.ajF=new B.u(1,0.7137254901960784,0.7333333333333333,0.7607843137254902,A.q)
D.bsg=new B.u(1,0.14901960784313725,0.14901960784313725,0.16862745098039217,A.q)
D.ak5=new B.u(1,0.08235294117647059,0.08235294117647059,0.09411764705882353,A.q)
D.buc=new B.u(1,0.3568627450980392,0.16470588235294117,0.26666666666666666,A.q)
D.buk=new B.u(0.9490196078431372,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.buP=new B.u(1,0.24705882352941178,0.2901960784313726,0.22745098039215686,A.q)
D.wA=new B.u(1,0.0196078431372549,0.027450980392156862,0.0392156862745098,A.q)
D.bwW=new B.u(1,0.0196078431372549,0.043137254901960784,0.1411764705882353,A.q)
D.alB=new B.u(1,0.5411764705882353,0.5215686274509804,0.5019607843137255,A.q)
D.bCJ=new B.bl(11e6)
D.bEw=new B.R(10,6,10,2)
D.bEy=new B.R(10,8,0,10)
D.bFd=new B.R(12,8,6,10)
D.bFg=new B.R(12,8,8,8)
D.bFm=new B.R(14,0,14,22)
D.bFo=new B.R(14,0,14,30)
D.bGs=new B.R(16,4,16,28)
D.bGM=new B.R(18,10,18,16)
D.bJA=new B.R(4,4,8,2)
D.bK8=new B.R(8,14,8,12)
D.bKj=new B.R(8,6,8,8)
D.bKF=new B.R(0,0,1.5,0)
D.b6T=new B.Eh(26,"saturation")
D.bKY=new B.uV(A.cG,D.b6T,null,A.Zd)
D.bKZ=new B.h2(A.I,11)
D.bL2=new B.h2(A.I,30)
D.fZa=new B.D("REACTION LAB",null,Al.acC,null,null,null,null,A.a2,null,1,null,null)
D.bLb=new B.bz(1,A.b7,D.fZa,null)
D.h2e=new B.D("\ud83d\udce2 NGMY Ads",null,A.u0,null,null,null,null,A.eV,null,1,null,null)
D.bM7=new B.bz(1,A.b7,D.h2e,null)
D.fXQ=new B.D("Wire selected",null,A.h9,null,null,null,null,null,null,null,null,null)
D.bMj=new B.bz(1,A.b7,D.fXQ,null)
D.aqU=new B.Z(62712,"MaterialIcons",!1)
D.bSG=new B.Z(62908,"MaterialIcons",!1)
D.bUh=new B.Z(983122,"MaterialIcons",!1)
D.bUv=new B.Z(983247,"MaterialIcons",!1)
D.bUL=new B.Z(983443,"MaterialIcons",!1)
D.bV2=new B.Z(983616,"MaterialIcons",!1)
D.bUg=new B.Z(983117,"MaterialIcons",!1)
D.bYS=new B.ae(D.bUg,28,A.c,null,null,null)
D.bZ8=new B.ae(A.j3,18,null,null,null,null)
D.c0f=new B.ae(A.nQ,null,A.ae,null,null,null)
D.c0p=new B.ae(A.a4j,21,A.ae,null,null,null)
D.c1f=new B.ae(A.eS,17,A.ae,null,null,null)
D.c3Z=new B.ae(A.j3,21,A.ae,null,null,null)
D.c4t=new B.ae(A.ex,20,A.c7,null,null,null)
D.c5s=new B.ae(A.e7,null,A.aW,null,null,null)
D.dzE=w([A.de,A.dv,A.de],x.O)
D.auG=new B.ab(A.a5,A.a8,A.x,D.dzE,null,null)
D.d8E=w([A.bO,A.br],x.O)
D.c8P=new B.ab(A.aZ,A.b1,A.x,D.d8E,null,null)
D.c92=new B.ab(A.aZ,A.b1,A.x,A.a6V,null,null)
D.duR=w([F.N2,A6.alL],x.O)
D.c9I=new B.ab(A.aZ,A.b1,A.x,D.duR,null,null)
D.d5X=w([A.pg,A.jc],x.O)
D.c9N=new B.ab(A.aZ,A.b1,A.x,D.d5X,null,null)
D.d8l=w([A.cS,A.aD],x.O)
D.auR=new B.ab(A.aZ,A.b1,A.x,D.d8l,null,null)
D.dsH=w([A.cV,A.jS,A.br],x.O)
D.ca4=new B.ab(A.a5,A.a8,A.x,D.dsH,null,null)
D.dFa=w([A.cV,A.bO,A.br],x.O)
D.cac=new B.ab(A.a5,A.a8,A.x,D.dFa,null,null)
D.dsP=w([A.cv,A.cq],x.O)
D.auS=new B.ab(A.aZ,A.b1,A.x,D.dsP,null,null)
D.aES=w([A.cS,N.mU],x.O)
D.caD=new B.ab(A.aZ,A.b1,A.x,D.aES,null,null)
D.caT=new B.ab(A.aZ,A.b1,A.x,U.ava,null,null)
D.cbD=new B.ab(A.aC,A.aH,A.x,A.SS,null,null)
D.bvH=new B.u(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.q)
D.br4=new B.u(1,0.0392156862745098,0.0392156862745098,0.043137254901960784,A.q)
D.dia=w([D.bvH,D.br4],x.O)
D.cbG=new B.ab(A.aZ,A.b1,A.x,D.dia,null,null)
D.cbP=new B.ab(A.aZ,A.b1,A.x,H.aEb,null,null)
D.alj=new B.u(1,0.043137254901960784,0.043137254901960784,0.047058823529411764,A.q)
D.bvi=new B.u(1,0.22745098039215686,0.22745098039215686,0.23921568627450981,A.q)
D.dBy=w([D.alj,D.bvi,D.alj],x.O)
D.cbV=new B.ab(A.a5,A.a8,A.x,D.dBy,null,null)
D.buJ=new B.u(1,0.788235294117647,0.6509803921568628,0.4196078431372549,A.q)
D.bvz=new B.u(1,0.5450980392156862,0.4196078431372549,0.22745098039215686,A.q)
D.cRc=w([A.Od,D.buJ,D.bvz],x.O)
D.cbZ=new B.ab(A.aZ,A.b1,A.x,D.cRc,null,null)
D.cEk=w([A.df,A.jp],x.O)
D.ccd=new B.ab(A.aZ,A.b1,A.x,D.cEk,null,null)
D.cRU=w([A.cV,A.j_,A.cV],x.O)
D.cck=new B.ab(A.a5,A.a8,A.x,D.cRU,null,null)
D.byo=new B.u(1,0.07058823529411765,0.0784313725490196,0.10196078431372549,A.q)
D.cF7=w([F.agY,D.byo],x.O)
D.cco=new B.ab(A.aZ,A.b1,A.x,D.cF7,null,null)
D.cd1=w([0,4,7],x.t)
D.cd2=w([0,4,7,12],x.t)
D.cd3=w([0,4,7,4],x.t)
D.aDR=w([A.hf,A.yN],x.O)
D.aDk=w([A.fz,A.cW],x.O)
D.aBE=w([A.bj,A.e2],x.O)
D.d_6=w([A.aW,A.df],x.O)
D.duf=w([A.cb,A.m_],x.O)
D.aB3=w([A.cR,A.jU],x.O)
D.d4A=w([A.bQ,A.aM],x.O)
D.cdp=w([D.aDR,D.aDk,A.a66,D.aBE,D.d_6,A.a62,A.a6i,D.duf,D.aB3,D.d4A],B.as("N<af<u>>"))
D.ci5=w([120,220,380],x.t)
D.clQ=w([12,16,19,24],x.t)
D.cm1=w([1400,800,450,2400],x.t)
D.cuy=w([250,450,900,1500],x.t)
D.biU=new B.u(1,0.9647058823529412,0.8274509803921568,0.7215686274509804,A.q)
D.bv7=new B.u(1,0.8862745098039215,0.6823529411764706,0.5254901960784314,A.q)
D.bsT=new B.u(1,0.7450980392156863,0.5411764705882353,0.4,A.q)
D.bz_=new B.u(1,0.5529411764705883,0.3568627450980392,0.24313725490196078,A.q)
D.bs4=new B.u(1,0.3686274509803922,0.23529411764705882,0.1568627450980392,A.q)
D.aAi=w([D.biU,D.bv7,D.bsT,D.bz_,D.bs4],x.O)
D.f6T=new B.y(-25,A.aD)
D.eVP=new B.y(25,A.bB)
D.cEq=w([D.f6T,D.eVP],B.as("N<+(F,u)>"))
D.cM_=w([50,25,75],x.t)
D.cRM=w([0,5,10,15,18,20,25],x.t)
D.d_p=w([900,500,250,1600],x.t)
D.d3L=w([A.bj,A.bG,A.bd,A.bj],x.O)
D.a5Y=w([A.aA,A.bv,A.bn,A.aI,A.oo],x.O)
D.d5A=w([A.aD,A.aA,A.cR,A.bv,A.bn,A.cD,A.ck,A.bG,A.Zw],x.O)
D.a60=w([0.04,0.17,0.3],x.n)
D.frf=new C.vz("Small engine","Light, but weak. Fine on small moons.",0.2,0.6)
D.frl=new C.vz("Medium engine","A good all-rounder.",0.3,0.9)
D.frk=new C.vz("Big engine","Strong enough for heavy planets, but heavy and thirsty.",0.5,1.6)
D.IW=w([D.frf,D.frl,D.frk],x._)
D.eSX=new B.y(6,"Easy")
D.eTL=new B.y(8,"Medium")
D.eOp=new B.y(10,"Hard")
D.d7l=w([D.eSX,D.eTL,D.eOp],x.L)
D.aC2=w([0.55,0.78,1],x.n)
D.aCc=w([A.c,A.h0,A.pj,A.aD],x.O)
D.aCk=w([A.bn,A.aA,A.bv,A.dv],x.O)
D.frc=new C.vz("Radar","Shows your height above the ground.",0.1,0)
D.frd=new C.vz("Gyroscope","Keeps the rocket upright by itself.",0.2,0)
D.fra=new C.vz("Parachute","Slows you in air. Useless on the Moon, where there is none.",0.15,0)
D.aCt=w([D.frc,D.frd,D.fra],x._)
D.ddF=w([-29.5,28.5],x.n)
D.ddL=w([A.br,A.cm,F.Nv,A.cv],x.O)
D.de5=w([47,100,220,470,1000],x.n)
D.dfx=w([0,0.32,0.62,1],x.n)
D.dfC=w([A.cV,A.j_,A.cV,A.cv],x.O)
D.K4={volts:0}
D.a7Y=new B.bk(D.K4,[3],x.J)
D.KA=new B.dX(["b","battery",0.2,0.3,D.a7Y])
D.eyE={on:0}
D.dLy=new B.bk(D.eyE,[1],x.J)
D.EU=new B.dX(["s","switch",0.5,0.3,D.dLy])
D.foO=new B.dX(["l","bulb",0.8,0.3,A.ji])
D.d8P=w([D.KA,D.EU,D.foO],x.d)
D.ES=new B.aX(["b",0,"s",0])
D.fnC=new B.aX(["s",1,"l",0])
D.aTO=new B.aX(["l",1,"b",1])
D.dsX=w([D.ES,D.fnC,D.aTO],x.o)
D.d89=w(["flashlight","torch","bulb","light","lamp"],x.s)
D.eNw=new C.nc("Flashlight","A battery pushes current round a loop. The switch closes the loop and the bulb glows. Flip the switch to turn it on.",D.d8P,D.dsX,D.d89)
D.aNp={ohms:0}
D.aKS=new B.bk(D.aNp,[220],x.J)
D.fob=new B.dX(["r","resistor",0.5,0.3,D.aKS])
D.fp4=new B.dX(["d","led",0.8,0.3,A.ji])
D.dwv=w([D.KA,D.fob,D.fp4],x.d)
D.fmF=new B.aX(["b",0,"r",0])
D.fnu=new B.aX(["r",1,"d",0])
D.fmN=new B.aX(["d",1,"b",1])
D.dGW=w([D.fmF,D.fnu,D.fmN],x.o)
D.dwY=w(["led","diode","indicator"],x.s)
D.eND=new C.nc("Safe LED","An LED burns out with too much current, so a resistor goes in the loop to hold the current back.",D.dwv,D.dGW,D.dwY)
D.a9u={level:0}
D.dKS=new B.bk(D.a9u,[0.2],x.J)
D.foi=new B.dX(["p","pot",0.5,0.3,D.dKS])
D.fok=new B.dX(["m","motor",0.8,0.3,A.ji])
D.d9b=w([D.KA,D.foi,D.fok],x.d)
D.fmE=new B.aX(["b",0,"p",0])
D.fnp=new B.aX(["p",1,"m",0])
D.fnj=new B.aX(["m",1,"b",1])
D.dBR=w([D.fmE,D.fnp,D.fnj],x.o)
D.dsA=w(["fan","motor","spin","dimmer"],x.s)
D.eNu=new C.nc("Electric fan","Current through a motor turns its coil into a magnet that spins. A dimmer knob changes how fast.",D.d9b,D.dBR,D.dsA)
D.a7U=new B.bk(D.a9u,[0.9],x.J)
D.aTX=new B.dX(["s","solar",0.25,0.3,D.a7U])
D.aTW=new B.dX(["l","bulb",0.75,0.3,A.ji])
D.dcf=w([D.aTX,D.aTW],x.d)
D.fnz=new B.aX(["s",0,"l",0])
D.fne=new B.aX(["l",1,"s",1])
D.da2=w([D.fnz,D.fne],x.o)
D.dCG=w(["solar","sun","without battery","no battery","free"],x.s)
D.eNx=new C.nc("Sun-powered lamp","A solar panel turns light into electricity with no battery at all. More light, brighter bulb.",D.dcf,D.da2,D.dCG)
D.fp9=new B.dX(["c","crank",0.25,0.3,D.a7U])
D.dqA=w([D.fp9,D.aTW],x.d)
D.fmI=new B.aX(["c",0,"l",0])
D.fnd=new B.aX(["l",1,"c",1])
D.drh=w([D.fmI,D.fnd],x.o)
D.dqN=w(["crank","dynamo","alternator","generator","hand","bicycle","pedal"],x.s)
D.eNt=new C.nc("Hand-crank light","Turning a crank spins a magnet inside a coil of wire. That makes electricity, like a dynamo or an alternator. Tap the crank to spin it.",D.dqA,D.drh,D.dqN)
D.dKR=new B.bk(D.a9u,[0.7],x.J)
D.fop=new B.dX(["t","turbine",0.25,0.3,D.dKR])
D.fo9=new B.dX(["m","motor",0.75,0.3,A.ji])
D.dk7=w([D.fop,D.fo9],x.d)
D.fnK=new B.aX(["t",0,"m",0])
D.fnk=new B.aX(["m",1,"t",1])
D.diV=w([D.fnK,D.fnk],x.o)
D.dpe=w(["wind","turbine","windmill","water","hydro"],x.s)
D.eNq=new C.nc("Wind-powered motor","The wind turns the blades, the blades turn a generator, and the electricity spins a motor. No battery.",D.dk7,D.diV,D.dpe)
D.aKP=new B.bk(D.K4,[9],x.J)
D.aaD=new B.dX(["b","battery",0.2,0.3,D.aKP])
D.aTU=new B.dX(["r","radio",0.8,0.3,A.ji])
D.dDk=w([D.aaD,D.EU,D.aTU],x.d)
D.fnE=new B.aX(["s",1,"r",0])
D.aTQ=new B.aX(["r",1,"b",1])
D.ccF=w([D.ES,D.fnE,D.aTQ],x.o)
D.dBC=w(["radio","music","listen"],x.s)
D.eNC=new C.nc("Pocket radio","A 9 volt battery powers a radio. Radio waves in the air are caught by the aerial and turned into sound.",D.dDk,D.ccF,D.dBC)
D.dLY=new B.bk(D.K4,[12],x.J)
D.aTT=new B.dX(["b","battery",0.2,0.3,D.dLY])
D.foP=new B.dX(["t","tv",0.8,0.3,A.ji])
D.d8R=w([D.aTT,D.EU,D.foP],x.d)
D.fnF=new B.aX(["s",1,"t",0])
D.aTR=new B.aX(["t",1,"b",1])
D.duj=w([D.ES,D.fnF,D.aTR],x.o)
D.dDh=w(["tv","television","screen","watch"],x.s)
D.eNn=new C.nc("Television","A TV needs more power than a torch. Twelve volts light up its screen of tiny coloured dots.",D.d8R,D.duj,D.dDh)
D.foE=new B.dX(["z","buzzer",0.8,0.3,A.ji])
D.cOo=w([D.KA,D.EU,D.foE],x.d)
D.fnG=new B.aX(["s",1,"z",0])
D.fo2=new B.aX(["z",1,"b",1])
D.d2M=w([D.ES,D.fnG,D.fo2],x.o)
D.dzM=w(["bell","buzzer","alarm","doorbell","sound"],x.s)
D.eNz=new C.nc("Doorbell","Press the switch and current flows through the buzzer, which shakes to make a sound.",D.cOo,D.d2M,D.dzM)
D.foj=new B.dX(["h","heater",0.8,0.3,A.ji])
D.dnL=w([D.aaD,D.EU,D.foj],x.d)
D.fnB=new B.aX(["s",1,"h",0])
D.fmW=new B.aX(["h",1,"b",1])
D.d3G=w([D.ES,D.fnB,D.fmW],x.o)
D.cxQ=w(["heater","toaster","heat","hot","kettle","warm"],x.s)
D.eNo=new C.nc("Toaster","A heater coil resists the current, so it gets hot and glows orange. Toasters, kettles and hair dryers all work like this.",D.dnL,D.d3G,D.cxQ)
D.foR=new B.dX(["s","solar",0.2,0.25,D.a7U])
D.dM2=new B.bk(D.aNp,[100],x.J)
D.foU=new B.dX(["r","resistor",0.55,0.25,D.dM2])
D.fp2=new B.dX(["c","capacitor",0.85,0.25,A.ji])
D.fof=new B.dX(["q","resistor",0.55,0.6,D.aKS])
D.foS=new B.dX(["d","led",0.85,0.6,A.ji])
D.dtI=w([D.foR,D.foU,D.fp2,D.fof,D.foS],x.d)
D.fnA=new B.aX(["s",0,"r",0])
D.fnt=new B.aX(["r",1,"c",0])
D.fmK=new B.aX(["c",1,"s",1])
D.fmJ=new B.aX(["c",0,"q",0])
D.fns=new B.aX(["q",1,"d",0])
D.fmO=new B.aX(["d",1,"c",1])
D.dgA=w([D.fnA,D.fnt,D.fmK,D.fmJ,D.fns,D.fmO],x.o)
D.dpP=w(["capacitor","store","charge","flash"],x.s)
D.eNB=new C.nc("Solar flash","A solar panel slowly fills a capacitor with charge, like a tank. The capacitor keeps the LED lit for a moment even in the shade.",D.dtI,D.dgA,D.dpP)
D.fot=new B.dX(["b","battery",0.15,0.3,D.a7Y])
D.fpb=new B.dX(["l1","bulb",0.5,0.3,A.ji])
D.foB=new B.dX(["l2","bulb",0.85,0.3,A.ji])
D.d6F=w([D.fot,D.fpb,D.foB],x.d)
D.fmD=new B.aX(["b",0,"l1",0])
D.fn9=new B.aX(["l1",1,"l2",0])
D.fna=new B.aX(["l2",1,"b",1])
D.dkZ=w([D.fmD,D.fn9,D.fna],x.o)
D.dD0=w(["series","two bulbs","dim"],x.s)
D.eNr=new C.nc("Two bulbs in a row","Bulbs wired one after another share the push, so each one is dimmer. Add the second bulb and watch.",D.d6F,D.dkZ,D.dD0)
D.ez0={volts:0,charge:1}
D.dM6=new B.bk(D.ez0,[1.5,0],x.J)
D.fp_=new B.dX(["b","battery",0.75,0.3,D.dM6])
D.d5Y=w([D.aTX,D.fp_],x.d)
D.fny=new B.aX(["s",0,"b",0])
D.fmH=new B.aX(["b",1,"s",1])
D.dgU=w([D.fny,D.fmH],x.o)
D.dq0=w(["charge","rechargeable","flat","recharge"],x.s)
D.eNp=new C.nc("Charge a flat battery","A 1.5 V battery starts flat. A solar panel pushes current into it (+ to +, \u2212 to \u2212) and the charge bar fills up. When it is full, take it off the panel and use it to run a bulb or a calculator.",D.d5Y,D.dgU,D.dq0)
D.dLX=new B.bk(D.K4,[4.5],x.J)
D.fol=new B.dX(["b","battery",0.2,0.3,D.dLX])
D.aTS=new B.dX(["p","phone",0.8,0.3,A.ji])
D.djV=w([D.fol,D.EU,D.aTS],x.d)
D.fnD=new B.aX(["s",1,"p",0])
D.aaC=new B.aX(["p",1,"b",1])
D.dyw=w([D.ES,D.fnD,D.aaC],x.o)
D.dAg=w(["phone","charger","usb","mobile"],x.s)
D.eNv=new C.nc("Phone charger","A phone charges with 4 to 7 volts. A 4.5 V battery does it. Nine volts would burn it out!",D.djV,D.dyw,D.dAg)
D.fo6=new B.dX(["f","fan",0.8,0.3,A.ji])
D.cpT=w([D.KA,D.fo6],x.d)
D.fmC=new B.aX(["b",0,"f",0])
D.fmU=new B.aX(["f",1,"b",1])
D.d4j=w([D.fmC,D.fmU],x.o)
D.dsz=w(["fan","cool","air","wind"],x.s)
D.eNE=new C.nc("Cooling fan","A motor turns the blades. More volts, faster fan. It works either way round.",D.cpT,D.d4j,D.dsz)
D.foI=new B.dX(["b","battery",0.15,0.2,D.a7Y])
D.fo7=new B.dX(["a","ammeter",0.5,0.2,A.ji])
D.fo5=new B.dX(["l","bulb",0.85,0.2,A.ji])
D.foK=new B.dX(["v","voltmeter",0.5,0.6,A.ji])
D.dql=w([D.foI,D.fo7,D.fo5,D.foK],x.d)
D.fmA=new B.aX(["b",0,"a",0])
D.fmy=new B.aX(["a",1,"l",0])
D.fnO=new B.aX(["v",0,"l",0])
D.fnP=new B.aX(["v",1,"l",1])
D.dgM=w([D.fmA,D.fmy,D.aTO,D.fnO,D.fnP],x.o)
D.dGV=w(["meter","measure","volt","amp","current","power","watt"],x.s)
D.eNA=new C.nc("Measure a bulb","The ammeter is in the loop (in a row with the bulb) to read the current. The voltmeter goes across the bulb to read its volts. Multiply them to get the watts!",D.dql,D.dgM,D.dGV)
D.fpe=new B.dX(["b","battery",0.15,0.2,D.aKP])
D.fos=new B.dX(["t","tv",0.55,0.2,A.ji])
D.aKQ=new B.bk(D.K4,[5],x.J)
D.foc=new B.dX(["c","buck",0.4,0.5,D.aKQ])
D.fou=new B.dX(["p","phone",0.8,0.5,A.ji])
D.ddU=w([D.fpe,D.fos,D.foc,D.fou],x.d)
D.fmG=new B.aX(["b",0,"t",0])
D.aTM=new B.aX(["b",0,"c",0])
D.aTN=new B.aX(["c",1,"p",0])
D.djS=w([D.fmG,D.aTR,D.aTM,D.aTN,D.aaC],x.o)
D.dbN=w(["phone and tv","reduce","step down","converter","buck","one battery","tv and phone","lower voltage"],x.s)
D.eNs=new C.nc("Phone and TV on one battery","The TV needs 9 volts, but a phone burns out above 7. A step-down converter takes the 9 V down to 5 V for the phone, so one battery runs both. The TV takes the 9 V straight from the battery.",D.ddU,D.djS,D.dbN)
D.foe=new B.dX(["c","buck",0.5,0.3,D.aKQ])
D.d3s=w([D.aTT,D.foe,D.aTS],x.d)
D.d9l=w([D.aTM,D.aTN,D.aaC],x.o)
D.cBp=w(["safe","charger","adapter","usb","lower","reduce"],x.s)
D.eNm=new C.nc("Safe phone charger","A 12 V battery would burn the phone. The step-down converter brings 12 V down to 5 V, which is what a phone wants.",D.d3s,D.d9l,D.cBp)
D.foz=new B.dX(["d","diode",0.5,0.3,A.ji])
D.dlf=w([D.aaD,D.foz,D.aTU],x.d)
D.fmB=new B.aX(["b",0,"d",0])
D.fmP=new B.aX(["d",1,"r",0])
D.cQZ=w([D.fmB,D.fmP,D.aTQ],x.o)
D.dbp=w(["diode","protect","backwards","one way"],x.s)
D.eNy=new C.nc("Protect with a diode","A diode lets electricity go one way only, so a battery put in backwards cannot hurt the radio. It uses up about 0.7 V.",D.dlf,D.cQZ,D.dbp)
D.T7=w([D.eNw,D.eND,D.eNu,D.eNx,D.eNt,D.eNq,D.eNC,D.eNn,D.eNz,D.eNo,D.eNB,D.eNr,D.eNp,D.eNv,D.eNE,D.eNA,D.eNs,D.eNm,D.eNy],B.as("N<nc>"))
D.hYo=new C.H6("Moon",1.62,A.cV,"The Moon has only one sixth of Earth's gravity, so landing is gentle.")
D.hYm=new C.H6("Mars",3.71,A.aA,"Mars has about 38 percent of Earth's gravity.")
D.hYp=new C.H6("Mercury",3.7,A.lC,"Mercury is small, so its gravity is like Mars.")
D.hYj=new C.H6("Venus",8.87,A.aW,"Venus is almost as heavy as Earth, with strong gravity.")
D.hYl=new C.H6("Earth",9.81,A.aI,"On Earth gravity is strong, and the air also slows you down.")
D.hYn=new C.H6("Neptune",11.15,A.dv,"Neptune pulls a little harder than Earth.")
D.hYk=new C.H6("Jupiter",24.79,A.cR,"Jupiter is so heavy that you would weigh two and a half times as much!")
D.tv=w([D.hYo,D.hYm,D.hYp,D.hYj,D.hYl,D.hYn,D.hYk],B.as("N<H6>"))
D.dgy=w(["A motor that works without a battery","Free electricity","A radio with no battery","A night light that charges in the day","A hand-powered torch","A TV","A doorbell","A wind-powered fan"],x.s)
D.dhj=w([0.2,0.5,0.8],x.n)
D.b3T=new C.Lo(0,"accordion")
D.d4H=w([A.jy,A.zK,A.zw],x.x)
D.ddg=w(["Mail","SMS","Ad"],x.s)
D.d5s=w(["Lands in the inbox","Texts the phone","Shows on the feed"],x.s)
D.hWy=new C.Be(D.b3T,"MESSAGE FUNNEL","Panels fold out of each other, one hinge at a time",D.aDR,D.d4H,D.ddg,D.d5s)
D.aeo=new C.Lo(1,"flip")
D.dpJ=w([A.tn,A.Dx,A.r7],x.x)
D.djB=w(["Unlock","Verify","Secure"],x.s)
D.d3n=w(["Opens the door","Checks the key","Locks it safe"],x.s)
D.hWx=new C.Be(D.aeo,"VAULT UNLOCK","Locked panels flip over to reveal what is inside",D.aDk,D.dpJ,D.djB,D.d3n)
D.b3U=new C.Lo(2,"towers")
D.dic=w([A.Dn,A.tp,A.jz],x.x)
D.dhB=w(["Save","Grow","Earn"],x.s)
D.cS_=w(["","",""],x.s)
D.hWz=new C.Be(D.b3U,"GROWTH SKYLINE","Solid towers rise from the floor and light up",A.a66,D.dic,D.dhB,D.cS_)
D.aep=new C.Lo(3,"assemble")
D.dqR=w([A.pQ,A.hy,A.e7],x.x)
D.dcv=w(["Launch","Charge","Shine"],x.s)
D.dmJ=w(["Lifts off","Powers up","Lights the sky"],x.s)
D.hWB=new C.Be(D.aep,"ORBIT ASSEMBLY","Pieces spiral in from all sides and lock together",D.aBE,D.dqR,D.dcv,D.dmJ)
D.b3V=new C.Lo(4,"carousel")
D.dqB=w([A.bd,A.eA],x.O)
D.ddr=w([A.mZ,A.arn,A.QL],x.x)
D.d7a=w(["Explore","Discover","Learn"],x.s)
D.dk2=w(["Go anywhere","Find something new","Know more each day"],x.s)
D.hWw=new C.Be(D.b3V,"SPIN CAROUSEL","Cards swing around a glowing ring, front card shines",D.dqB,D.ddr,D.d7a,D.dk2)
D.b3W=new C.Lo(5,"burst")
D.dhw=w([A.i_,A.wu],x.O)
D.d5l=w([A.kv,A.mY,A.hA],x.x)
D.d5K=w(["Cheer","Win","Love"],x.s)
D.d8i=w(["Make some noise","First place","Share the joy"],x.s)
D.hWA=new C.Be(D.b3W,"POP BURST","Cards pop in with a shockwave and a burst of sparks",D.dhw,D.d5l,D.d5K,D.d8i)
D.aD1=w([D.hWy,D.hWx,D.hWz,D.hWB,D.hWw,D.hWA],B.as("N<Be>"))
D.fgV=new B.aY("skin","Skin",U.arp)
D.fiE=new B.aY("muscle","Muscles",A.Qi)
D.fih=new B.aY("organ","Organs",A.hA)
D.bSn=new B.Z(62747,"MaterialIcons",!1)
D.fir=new B.aY("bone","Skeleton",D.bSn)
D.fiM=new B.aY("vessel","Blood vessels",A.pR)
D.dii=w([D.fgV,D.fiE,D.fih,D.fir,D.fiM],x.r)
D.fre=new C.vz("Simple legs","Light. Land gently.",0.15,0.2)
D.frg=new C.vz("Shock legs","Springs soak up a harder landing.",0.3,0.28)
D.frj=new C.vz("Airbags","Bounce safely at higher speed and survive a tilt.",0.4,0.34)
D.DT=w([D.fre,D.frg,D.frj],x._)
D.flX=new B.aX(["beat",0.18,0.28,0])
D.fnH=new B.aX(["burst",0.7,0.2,0])
D.fnU=new B.aX(["delay",0.45,0.5,1])
D.fnm=new B.aX(["ripple",0.75,0.6,3])
D.dca=w([D.flX,D.fnH,D.fnU,D.fnm],x.e)
D.doZ=w([S.l1,O.Ky,F.Vu],x.u)
D.hTo=new C.GU("First spark","A clock lights a burst and a ripple",D.dca,D.doZ)
D.fmT=new B.aX(["beat",0.15,0.3,1])
D.fk5=new B.aX(["ripple",0.62,0.15,0])
D.fnQ=new B.aX(["delay",0.4,0.45,0])
D.fmp=new B.aX(["ripple",0.7,0.45,0])
D.flR=new B.aX(["delay",0.4,0.7,1])
D.fnq=new B.aX(["shake",0.75,0.75,0])
D.dEo=w([D.fmT,D.fk5,D.fnQ,D.fmp,D.flR,D.fnq],x.e)
D.ePz=new B.y(2,4)
D.aTm=new B.y(4,5)
D.dgn=w([S.l1,O.Ky,F.Vu,D.ePz,D.aTm],x.u)
D.hTq=new C.GU("Heartbeat","Two thumps, then a shake",D.dEo,D.dgn)
D.fm3=new B.aX(["dice",0.15,0.7,1])
D.fnY=new B.aX(["echo",0.4,0.7,0])
D.fmk=new B.aX(["comet",0.7,0.5,4])
D.fnI=new B.aX(["burst",0.72,0.2,1])
D.fmQ=new B.aX(["burst",0.3,0.25,0])
D.fm4=new B.aX(["pop",0.55,0.85,0])
D.cxp=w([D.fm3,D.fnY,D.fmk,D.fnI,D.fmQ,D.fm4],x.e)
D.eOT=new B.y(1,3)
D.eOU=new B.y(1,4)
D.aTi=new B.y(0,5)
D.dqv=w([S.l1,Q.vJ,D.eOT,D.eOU,D.aTi],x.u)
D.hTp=new C.GU("Fireworks","Dice launch comets that burst in colour",D.cxp,D.dqv)
D.fmc=new B.aX(["beat",0.15,0.2,2])
D.fn5=new B.aX(["chance",0.4,0.2,0])
D.fm0=new B.aX(["ball",0.7,0.12,3])
D.flJ=new B.aX(["chance",0.4,0.5,1])
D.fnW=new B.aX(["ball",0.3,0.08,1])
D.fkY=new B.aX(["ripple",0.7,0.55,3])
D.cql=w([D.fmc,D.fn5,D.fm0,D.flJ,D.fnW,D.fkY],x.e)
D.ePA=new B.y(2,5)
D.cO7=w([S.l1,Q.vJ,O.aar,F.Vv,D.ePA],x.u)
D.hTn=new C.GU("Rain","Balls fall at random and splash",D.cql,D.cO7)
D.fn6=new B.aX(["beat",0.12,0.45,2])
D.fnJ=new B.aX(["toggle",0.38,0.2,0])
D.fnS=new B.aX(["wash",0.7,0.15,4])
D.fm2=new B.aX(["count3",0.38,0.45,0])
D.fnL=new B.aX(["burst",0.72,0.4,0])
D.fmR=new B.aX(["light",0.55,0.7,1])
D.flK=new B.aX(["pop",0.8,0.8,4])
D.dtG=w([D.fn6,D.fnJ,D.fnS,D.fm2,D.fnL,D.fmR,D.flK],x.e)
D.eQ8=new B.y(3,6)
D.cty=w([S.l1,Q.vJ,O.aar,F.Vv,D.aTi,D.eQ8],x.u)
D.hTl=new C.GU("Disco","A beat drives lights, washes and bursts",D.dtG,D.cty)
D.fo1=new B.aX(["button",0.12,0.2,0])
D.flp=new B.aX(["delay",0.34,0.2,1])
D.fo0=new B.aX(["light",0.56,0.2,1])
D.fnR=new B.aX(["delay",0.56,0.45,1])
D.fn8=new B.aX(["ball",0.34,0.6,0])
D.flI=new B.aX(["delay",0.34,0.8,1])
D.fjW=new B.aX(["burst",0.7,0.8,5])
D.cdr=w([D.fo1,D.flp,D.fo0,D.fnR,D.fn8,D.flI,D.fjW],x.e)
D.eSr=new B.y(5,6)
D.dzX=w([S.l1,Q.vJ,F.Vu,F.Vv,D.aTm,D.eSr],x.u)
D.hTm=new C.GU("Domino","Tap the button and watch it run down the line",D.cdr,D.dzX)
D.aDo=w([D.hTo,D.hTq,D.hTp,D.hTn,D.hTl,D.hTm],B.as("N<GU>"))
D.dod=w([0.05,0.15,0.25],x.n)
D.dpc=w([1.5,3,4.5,9,12],x.n)
D.ff8=new B.aY("dice","Dice",A.tj)
D.fgs=new B.aY("coin","Coin",O.zE)
D.fiH=new B.aY("num","Number",A.zN)
D.dpr=w([D.ff8,D.fgs,D.fiH],x.r)
D.dpv=w(["skin","muscle","organ","bone","vessel"],x.s)
D.aDu=w([A.c7,A.aW,A.be,A.aI,A.bj,A.cb,A.cR,A.fz],x.O)
D.dqD=w([A.cb,A.aI,A.eM,A.be],x.O)
D.drQ=w([],x.h)
D.eGD=new C.el("battery","Battery","\ud83d\udd0b",A.be,"Pushes electric charge round a loop. Tap it to change how many volts it has. More volts means a stronger push.","Two different metals sit in a chemical paste. The chemicals swap electrons between the metals, and that makes a voltage.")
D.eGJ=new C.el("solar","Solar panel","\u2600\ufe0f",A.bv,"Makes electricity from light, with no battery. Use the light slider: more sunshine means more volts.","Slices of silicon. When light hits them it knocks electrons loose, and a layer on each side pushes them one way.")
D.eHn=new C.el("crank","Hand crank","\ud83d\udd04",A.cR,"A generator you turn by hand. Tap it again and again: the faster you spin it, the more volts it makes.","A magnet spins inside a coil of copper wire. A moving magnet pushes electrons along the wire. This is how an alternator or dynamo works.")
D.eH_=new C.el("turbine","Wind turbine","\ud83c\udf2c\ufe0f",A.aI,"A generator turned by the wind. Change the wind strength to change the volts.","Blades catch the wind and turn a shaft joined to a generator, the same coil-and-magnet idea as a dynamo.")
D.eGv=new C.el("buck","Step-down converter","\ud83d\udd3d",A.fz,"Brings the volts DOWN to the number you choose (3, 5, 6 or 9 V), so a gadget that needs few volts is safe on a big battery. The + (left) dot is the input from the battery. The right dot is the output to the gadget. More volts must go in than come out.","A fast switch chops the power into tiny pulses, and a coil and capacitor smooth them out to a lower voltage. Very little energy is wasted as heat.")
D.eGY=new C.el("regulator","5 V regulator","\ud83e\uddca",A.bQ,"Always gives out 5 volts, whatever bigger battery you use. The + (left) dot is the input. It turns the extra volts into HEAT, so it gets hot if the gadget takes a lot of current. Great for a phone, too hot for a big load.","A transistor acts like a tap that closes more when too many volts arrive, and a tiny circuit checks the output many times a second.")
D.eHs=new C.el("diode","Diode","\u27a1\ufe0f",A.aW,"Lets electricity go one way only (left to right). It uses up about 0.7 volts. Put it in a loop so a battery connected backwards cannot hurt a gadget.","A join between two kinds of crystal that electrons can cross in one direction but not the other.")
D.eH9=new C.el("ldr","Light sensor","\ud83c\udf1e",A.eM,"A resistor that changes with light: in the dark it holds the current back, in bright light it lets more through. Tap it and move the Light slider.","A flat disc of a special material (cadmium sulfide) that frees more electrons when light hits it.")
D.eGO=new C.el("switch","Switch","\ud83c\udf9a\ufe0f",A.bj,"Opens or closes the loop. Electricity only flows round a closed loop. Tap it to flip it.","Two metal contacts. Flipping the lever makes them touch, or pulls them apart.")
D.eHp=new C.el("fuse","Fuse","\ud83e\uddef",A.c7,"A safety part. If too much current flows, its thin wire melts and the loop breaks, which stops fires.","A very thin strip of metal inside a glass tube. It heats up and melts when the current is too high.")
D.eGn=new C.el("pot","Dimmer knob","\ud83c\udf9b\ufe0f",A.fz,"A resistor you can change. Turn it to let less or more current through, like a volume control.","A strip of resistive material with a sliding contact that touches it at different places.")
D.eHa=new C.el("resistor","Resistor","\u3030\ufe0f",A.aW,"Holds back the current, which protects other parts. Tap it to change its size in ohms.","A tiny rod of carbon or a thin metal film, with coloured stripes that tell you its ohms.")
D.eHc=new C.el("bulb","Light bulb","\ud83d\udca1",A.eM,"Glows when current heats its thin wire. It is made for 3 volts. Much more and it burns out!","A very thin coil of tungsten wire in a glass bulb with no air, so it can glow white hot without burning.")
D.eGL=new C.el("led","LED","\ud83d\udd34",A.aA,"A light that uses very little power. It only works one way round, and it burns out without a resistor to protect it.","A tiny chip of special crystal. When electrons cross the join in the chip they give off light.")
D.eGP=new C.el("motor","Motor","\u2699\ufe0f",A.bQ,"Turns electricity into spinning. More current spins it faster. It is the reverse of a generator.","Coils of wire become magnets when current flows, and they push and pull against fixed magnets to make a shaft turn.")
D.eH6=new C.el("buzzer","Buzzer","\ud83d\udd14",A.cb,"Makes a sound when current flows through it.","A thin metal disc is pulled and released many times a second by electric pulses. That shakes the air as sound.")
D.eGE=new C.el("heater","Heater","\ud83d\udd25",A.cR,"Turns electricity into heat. Toasters and kettles work like this. More power makes it glow hotter.","A long coil of special wire that resists the current. The current has to push through it, and that makes it hot.")
D.eH1=new C.el("capacitor","Capacitor","\ud83e\udeab",A.cu,"Stores electric charge like a tiny rechargeable tank. It fills up from a battery, then can give the charge back.","Two sheets of metal foil, rolled up with a thin plastic sheet between them.")
D.eGU=new C.el("radio","Radio","\ud83d\udcfb",A.oo,"Needs about 3 volts or more. When it has power it picks up stations and plays them.","An aerial catches invisible radio waves. A tuner picks one station, and a chip turns it back into sound for the speaker.")
D.eGR=new C.el("tv","Samsung Neo QLED 8K","\ud83d\udcfa",A.bd,"Needs 5.5 to 13.5 volts and the + (left) dot towards the battery +. When it switches on it shows NGMY animation channels. Tap it 3 times quickly to open the big screen.","Millions of tiny red, green and blue lights, called pixels, that glow at different strengths to make every colour.")
D.eGu=new C.el("voltmeter","Voltmeter","\ud83e\udded",A.bt,"Measures volts. Wire it across a part (one dot each side) to read how many volts that part gets. It never goes in the loop itself.","A very sensitive coil on a needle, behind a huge resistor so almost no current is stolen from the circuit.")
D.eGB=new C.el("ammeter","Ammeter","\ud83d\udcdf",A.aW,"Measures how much current is flowing. It goes IN the loop, one after another with the part you are measuring. Never wire it straight across a battery!","A coil on a needle with a tiny resistor, so the current passes through it almost freely.")
D.eGH=new C.el("fan","Fan","\ud83c\udf00",A.aI,"Spins its blades when it gets 2 to 9 volts. More volts, faster spin. Works either way round.","A small motor turns plastic blades that push the air.")
D.eHu=new C.el("speaker","Speaker","\ud83d\udd0a",A.cb,"Plays a sound when powered (1.5 to 9 volts). The + dot goes to the battery +.","A coil and magnet shake a paper cone back and forth. The cone pushes the air to make sound.")
D.eHj=new C.el("clock","Digital clock","\u23f0",A.be,"Shows the real time once it has 2.5 to 7 volts. Too many volts and it burns out. The + dot goes to the battery +.","A quartz crystal ticks exactly 32,768 times a second, and a chip counts the ticks to show the time.")
D.eGX=new C.el("calculator","Calculator","\ud83e\uddee",A.N5,"Sips power: it works from 1.2 to 4.8 volts. A 9 volt battery would burn it out. The + dot goes to the battery +.","A tiny chip does the sums and a liquid-crystal screen shows the numbers. A little solar cell can power it.")
D.eGA=new C.el("phone","iPhone 18 Pro Max","\ud83d\udcf1",A.cu,"The newest iPhone with a Dynamic Island. Tap it 3 times for the big phone, 4 times to make it bigger. It charges when it gets 4 to 7 volts (a USB charger gives 5). Too little and it will not charge; too much and it burns. The + dot goes to the battery +.","A lithium battery is filled slowly by a charging chip that keeps the voltage just right.")
D.eHt=new C.el("router","WiFi router","\ud83d\udcf6",A.fz,"Needs 8 to 14 volts. Its lights blink when it is working. The + dot goes to the battery +.","A small computer plus a radio that sends and receives the internet through the air.")
D.eHw=new C.el("siren","Siren","\ud83d\udea8",A.aA,"A loud alarm that needs 5 to 13.5 volts. Lights flash and the sound goes up and down. The + dot goes to the battery +.","A motor spins a mirror that sweeps the light, and an oscillator makes the rising and falling tone.")
D.eGq=new C.el("toycar","Toy car","\ud83d\ude97",A.cR,"A little motor drives the wheels once it gets 2 to 9 volts. Works either way round.","A small motor turns a gear that spins the back wheels.")
D.eHx=new C.el("kettle","Kettle","\ud83e\uded6",A.mR,"Boils water with a heating coil. It needs 3 to 13 volts and a strong battery. Watch the steam!","A coil of resistance wire at the bottom heats the water. A thermostat switches it off when it boils.")
D.eGy=new C.el("lamp","Desk lamp","\ud83e\ude94",A.eM,"A bright lamp that needs 2.5 to 8 volts. It gets brighter with more volts. Works either way round.","A bulb in a bendy arm, with a shade that points the light down at your desk.")
D.eGK=new C.el("lights","Party lights","\ud83c\udf84",A.oo,"A string of coloured lights that twinkle. They need 3.5 to 13.5 volts. The + dot goes to the battery +.","Many small bulbs joined along one wire, each with its own colour of glass.")
D.eGV=new C.el("fridge","Fridge","\ud83e\uddca",A.hg,"Keeps food cold. Needs 4 to 13 volts. When it works the light inside comes on and frost appears. Works either way round.","A pump squeezes a special gas so it gets hot outside the fridge and very cold inside, carrying the warmth away.")
D.eGs=new C.el("washer","Washing machine","\ud83e\udee7",A.cu,"The drum spins and soap bubbles fly. Needs 5 to 13.5 volts. Works either way round.","A strong motor spins a drum full of water and clothes, back and forth, to shake the dirt out.")
D.eHk=new C.el("blender","Blender","\ud83e\udd64",A.c7,"Sharp blades whizz round and mash the fruit. Needs 2.4 to 10 volts. More volts, faster blades.","A fast motor spins steel blades at the bottom of a jug.")
D.eGS=new C.el("drone","Drone","\ud83d\ude81",A.bQ,"Four rotors lift it off the ground once it gets 5 to 12.5 volts. Works either way round.","Four small motors spin propellers that push air down, so the drone is pushed up.")
D.eGx=new C.el("drill","Power drill","\ud83d\udd29",A.aW,"The bit spins and sparks fly. Needs 3.5 to 12 volts. Works either way round.","A strong motor and gears turn the drill bit slowly but with great force.")
D.eGW=new C.el("torch","Torch","\ud83d\udd26",A.bN,"A torch beam. It needs only 2 to 6 volts. Too many volts and the little bulb pops. Works either way round.","A small bulb sits in a curved mirror that throws the light forward in a beam.")
D.eHh=new C.el("neon","Neon sign","\ud83e\udea7",A.cb,"A glowing OPEN sign that flickers on. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A glass tube full of neon gas glows when electricity passes through it.")
D.eGt=new C.el("microwave","Microwave","\ud83c\udf72",A.cR,"The plate turns and the timer counts down. Needs a lot of power: 8 to 13.5 volts. Works either way round.","A tube makes invisible microwaves that shake the water in food so it gets hot.")
D.eHb=new C.el("doorbell","Doorbell","\ud83d\udd14",A.bv,"Swings its bell and goes ding-dong. Needs 3 to 12 volts. The + dot goes to the battery +.","A little hammer, pulled by a magnet, hits a metal bar again and again.")
D.eGG=new C.el("camera","Security camera","\ud83d\udcf7",A.ao,"A red REC light blinks and the lens looks around. Needs 4 to 12 volts. The + dot goes to the battery +.","A small sensor turns light into numbers, many times a second, and a chip makes them into a video.")
D.eH5=new C.el("console","Game console","\ud83c\udfae",A.bj,"Plays a little ball game on its screen. Needs 4.5 to 9.5 volts. The + dot goes to the battery +.","A fast chip draws the picture over and over, many times each second.")
D.eHm=new C.el("heartmon","Heart monitor","\ud83e\ude7a",A.hI,"Draws a heartbeat line and beeps. Needs 3 to 9 volts. The + dot goes to the battery +.","Sensors on the body feel tiny electric signals made by the heart and a chip draws them as a line.")
D.eGr=new C.el("aquarium","Aquarium","\ud83d\udc20",A.bd,"A pump blows bubbles and a fish swims around. Needs 3 to 9 volts. Works either way round.","A small motor pushes air through a stone, making lots of tiny bubbles.")
D.eH0=new C.el("lighthouse","Lighthouse","\ud83d\uddfc",A.eM,"A bright beam sweeps round and round. Needs 4 to 13.5 volts. Works either way round.","A huge lamp sits inside a glass lens that squeezes the light into a beam. A motor turns the lens.")
D.eH8=new C.el("discoball","Disco ball","\ud83e\udea9",A.oo,"Spins and throws sparkles everywhere. Needs 5 to 13.5 volts. Works either way round.","Hundreds of tiny mirrors on a ball bounce a spotlight all around the room as it turns.")
D.eHr=new C.el("robot","Robot","\ud83e\udd16",A.aI,"Its eyes light up and blink, and its arm waves. Needs 4 to 9 volts. The + dot goes to the battery +.","A tiny computer reads sensors and tells small motors in the arms and head what to do.")
D.eGp=new C.el("toaster","Toaster","\ud83c\udf5e",A.ec,"Glowing wires toast the bread, then it pops up. Needs 3.5 to 13 volts and a strong battery. Works either way round.","Thin wires get red hot as the current squeezes through them and toast the bread.")
D.eHv=new C.el("ledstrip","LED strip","\ud83c\udf08",A.cb,"A strip of colour-changing lights. Needs 3 to 13.5 volts. The + dot goes to the battery +.","Many tiny LEDs in red, green and blue sit along a bendy strip. Mixing the three makes every colour.")
D.eHg=new C.el("pump","Water pump","\ud83d\udeb0",A.aI,"Pushes water round a pipe. Needs 2.5 to 9 volts. Works either way round.","A small motor spins a paddle wheel inside a sealed case and flings water out of the pipe.")
D.eH2=new C.el("hairdryer","Hair dryer","\ud83d\udca8",A.i_,"Blows warm air. A hungry gadget: it needs 6 to 13 volts and a strong battery. Works either way round.","A fan blows air past a hot coil of wire, the same coil idea as a toaster.")
D.eHe=new C.el("headphones","Headphones","\ud83c\udfa7",A.bj,"Play music into your ears. They are quiet and need only 1.2 to 5 volts, so 9 volts would burn them. Use a step-down converter! The + dot goes to the battery +.","Two tiny speakers, one for each ear, shake the air with a coil and a thin cone.")
D.eGz=new C.el("smartwatch","Apple Watch Ultra","\u231a",A.bt,"Shows the time and your heartbeat. It sips power: 3 to 4.5 volts only. Use a step-down converter on bigger batteries. The + dot goes to the battery +.","A tiny chip, a screen and a sensor that shines green light on your wrist to feel your pulse.")
D.eHq=new C.el("tablet","iPad Pro M5","\ud83d\udcf2",A.cu,"A big screen playing NGMY ads. Needs 4.5 to 7.5 volts, so a 9 volt battery needs a step-down converter. The + dot goes to the battery +.","A bright flat screen, a fast chip and a lithium battery in a thin case.")
D.eGm=new C.el("lgtv","LG OLED evo G5","\ud83d\udcfa",A.hI,"A premium OLED TV where every pixel makes its own light, so black is truly black. Needs 5.5 to 13.5 volts. The + dot goes to the battery +. Tap it 3 times for the big screen, 4 times to make it bigger.","Each tiny pixel is an organic LED that glows by itself, so there is no backlight at all.")
D.eGT=new C.el("sonytv","Sony Bravia 9","\ud83d\udcfa",A.bs,"A top Mini LED TV with thousands of tiny lights behind the screen for bright, rich pictures. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","Thousands of small LED zones switch on and off to light only the bright parts of the picture.")
D.eGM=new C.el("appletv","Apple TV 4K","\ud83d\udcfa",A.bO,"A slim silver TV with the Apple TV app screen. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","A fast chip decodes the video and a very thin panel shows it with wide, rich colour.")
D.eH7=new C.el("bangtv","Bang and Olufsen Beovision","\ud83d\udcfa",F.ws,"A luxury TV in brushed aluminium with a fabric speaker below the screen. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A hand-finished frame, a big OLED panel and a speaker wrapped in wool fabric.")
D.eGo=new C.el("iphonefold","iPhone Fold","\ud83d\udcf1",A.b2,"A phone that opens like a book into a big screen. Needs 4 to 7 volts, so a 9 volt battery would burn it: use a step-down converter. The + dot goes to the battery +. Tap 3 times for the big phone, 4 times to make it bigger.","A bendable glass screen folds along a hinge made of tiny gears.")
D.eGC=new C.el("galaxy","Samsung Galaxy S26 Ultra","\ud83d\udcf1",A.dv,"A top Android phone with a huge flat screen and a punch-hole camera. Needs 4 to 7 volts: use a step-down converter on bigger batteries. The + dot goes to the battery +.","A bright AMOLED screen where each pixel makes its own light, with a titanium frame.")
D.eHo=new C.el("zfold","Samsung Galaxy Z Fold7","\ud83d\udcf1",A.cD,"A foldable Samsung that opens into a small tablet. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A flexible screen and a strong hinge let it fold flat and open again many thousands of times.")
D.eH3=new C.el("pixel","Google Pixel 10 Pro XL","\ud83d\udcf1",A.bn,"Google's top phone with a smart camera bar. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A chip made for AI helps the camera and the phone understand what you need.")
D.eGZ=new C.el("xiaomi","Xiaomi 16 Ultra","\ud83d\udcf1",A.ch,"A top Chinese phone built around a big camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A one-inch camera sensor catches a lot of light, so photos look good even at night.")
D.eHf=new C.el("huawei","Huawei Mate 80 Pro Max","\ud83d\udcf1",A.aA,"A premium Huawei flagship with a round camera ring. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A tough glass front, a big battery and a camera made with a famous camera maker.")
D.eGN=new C.el("oppo","OPPO Find X9 Ultra","\ud83d\udcf1",A.be,"A top OPPO with a super fast charger and two zoom cameras. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A curved glass screen, a big battery and a charger that fills it very quickly.")
D.eH4=new C.el("honor","Honor Magic V5","\ud83d\udcf1",A.cu,"One of the thinnest foldable phones. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A very thin hinge and a carbon-fibre frame keep it light even when it opens into a big screen.")
D.eHd=new C.el("vivo","vivo X300 Pro","\ud83d\udcf1",A.cR,"A premium vivo phone with a pro camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A big camera sensor and a special lens system make sharp photos and portraits.")
D.eHi=new C.el("ereader","Kindle Scribe","\ud83d\udcd6",A.bs,"A paper-like screen you can read in sunlight and write on. It sips power: 3 to 5.5 volts. The + dot goes to the battery +.","Tiny black and white capsules move up and down to make the page. It only uses power to change the page.")
D.eGl=new C.el("laptop","MacBook Pro M5 Max","\ud83d\udcbb",A.ck,"A top laptop with a bright screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +. Tap it 3 times to open its desktop, 4 times to make it bigger.","A very fast chip, a bright mini LED screen and a big battery in a thin aluminium case.")
D.eGQ=new C.el("imac","iMac 32 inch","\ud83d\udda5\ufe0f",A.cD,"A beautiful all-in-one computer with a big screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +.","The whole computer is hidden behind the screen, which is only a few millimetres thick.")
D.eGI=new C.el("monitor","Pro Display XDR 8K","\ud83d\udda5\ufe0f",A.bd,"A studio monitor with a huge, super sharp screen. Needs 8 to 14 volts. The + dot goes to the battery +.","Thousands of LED zones give very bright whites and deep blacks, with millions of pixels.")
D.eGw=new C.el("projector","Sony Laser Projector","\ud83d\udcfd\ufe0f",A.eM,"Throws a giant picture onto a wall using a laser light. Needs 8 to 14 volts. The + dot goes to the battery +.","A laser lights up a glowing plate, and a lens spreads the picture across the wall.")
D.eGF=new C.el("carscreen","Luxury car touchscreen","\ud83d\ude98",A.aA,"The big screen in a luxury car with a map and the speed. Needs 9 to 14 volts: a 12 volt car battery. The + dot goes to the battery +.","A touch screen made to survive heat, cold and bumps, joined to the car computer.")
D.eHl=new C.el("vision","Apple Vision Pro","\ud83e\udd7d",A.bj,"Goggles with two tiny screens, one for each eye. Needs 5 to 9.5 volts. The + dot goes to the battery +.","Two screens with more pixels than a TV each sit very close to your eyes behind special lenses.")
D.Tw=w([D.eGD,D.eGJ,D.eHn,D.eH_,D.eGv,D.eGY,D.eHs,D.eH9,D.eGO,D.eHp,D.eGn,D.eHa,D.eHc,D.eGL,D.eGP,D.eH6,D.eGE,D.eH1,D.eGU,D.eGR,D.eGu,D.eGB,D.eGH,D.eHu,D.eHj,D.eGX,D.eGA,D.eHt,D.eHw,D.eGq,D.eHx,D.eGy,D.eGK,D.eGV,D.eGs,D.eHk,D.eGS,D.eGx,D.eGW,D.eHh,D.eGt,D.eHb,D.eGG,D.eH5,D.eHm,D.eGr,D.eH0,D.eH8,D.eHr,D.eGp,D.eHv,D.eHg,D.eH2,D.eHe,D.eGz,D.eHq,D.eGm,D.eGT,D.eGM,D.eH7,D.eGo,D.eGC,D.eHo,D.eH3,D.eGZ,D.eHf,D.eGN,D.eH4,D.eHd,D.eHi,D.eGl,D.eGQ,D.eGI,D.eGw,D.eGF,D.eHl],B.as("N<el>"))
D.dst=w([5,10,15,25,45,60],x.t)
D.dsT=w([-0.045,0.03,-0.015],x.n)
D.aDZ=w(["WOW","YES","BOOM","LOVE","GO!","\u2728"],x.s)
D.vn=w([0.05,0.2,0.35],x.n)
D.aE2=w([A.cV,A.jS,A.us,A.Ga],x.O)
D.bbt=new B.ad(0,A.I,A.hL,A.dU,6)
D.dvY=w([D.bbt],x.V)
D.eO_=new B.y(0,"AND")
D.eOW=new B.y(1,"Adder")
D.ePB=new B.y(2,"Blinker")
D.eQ9=new B.y(3,"Memory")
D.dwJ=w([D.eO_,D.eOW,D.ePB,D.eQ9],x.L)
D.aEc=w([-104,0,104],x.n)
D.aEe=w([-14,3],x.n)
D.dxK=w([-8,0,8],x.n)
D.aEm=w([-92,0,92],x.n)
D.dye=w(["\ud83d\udc36","\ud83d\udc31","\ud83e\udd81","\ud83d\udc38","\ud83d\udc3c","\ud83e\udd8a","\ud83d\udc35","\ud83d\udc27","\ud83e\udd84","\ud83d\udc22","\ud83d\udc19","\ud83e\udd8b","\ud83c\udf4e","\ud83c\udf4c","\ud83c\udf49","\ud83d\ude80","\u26bd","\ud83c\udfb8"],x.s)
D.frb=new C.vz("Small tank","Light, but runs dry quickly.",0.2,0.7)
D.fri=new C.vz("Medium tank","Balanced.",0.35,1)
D.frh=new C.vz("Large tank","Lots of fuel, but fuel is heavy to carry.",0.6,1.5)
D.TH=w([D.frb,D.fri,D.frh],x._)
D.nX=w([0.04,0.2,0.36],x.n)
D.aEx=w([0,0.15,0,1.6,1,0.6,0.8],x.n)
D.fif=new B.aY(D.b3T,"Fold",O.asq)
D.fha=new B.aY(D.aeo,"Flip",A.Dc)
D.bSD=new B.Z(62889,"MaterialIcons",!1)
D.fiD=new B.aY(D.b3U,"Rise",D.bSD)
D.asC=new B.Z(983870,"MaterialIcons",!1)
D.fev=new B.aY(D.aep,"Assemble",D.asC)
D.feI=new B.aY(D.b3V,"Spin",D.aqU)
D.feC=new B.aY(D.b3W,"Pop",A.kv)
D.dzU=w([D.fif,D.fha,D.fiD,D.fev,D.feI,D.feC],B.as("N<+(Lo,m,Z)>"))
D.aEC=w([A.cb,A.eM,A.bt,A.aI,A.bj,A.c7],x.O)
D.dAl=w(["How does it work?","Why is it not working?","What is the most important part?"],x.s)
D.dBr=w([3,4.5,5,6,9],x.n)
D.bc8=new B.ad(0,A.I,A.ba,A.J,16)
D.dBV=w([D.bc8],x.V)
D.h7h=new B.D("\ud83e\uddcd",null,Q.Ls,null,null,null,null,null,null,null,null,null)
D.ccr=new B.J_(5,null,null,A.bC,A.cb,null,null,null,null)
D.fya=new B.a6(150,null,D.ccr,null)
D.fQ8=new B.I(!0,A.ae,null,null,null,null,14,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.haq=new B.D("Getting the body ready...",null,D.fQ8,null,null,null,null,null,null,null,null,null)
D.h7k=new B.D("Real 3D anatomy, kept on your phone",null,Ad.xQ,null,null,null,null,null,null,null,null,null)
D.dBZ=w([D.h7h,A.ay,D.fya,A.ad,D.haq,A.at,D.h7k],x.p)
D.dCB=w(["solar","turbine","crank","pot"],x.s)
D.dD5=w([0,0.35,0.75,1],x.n)
D.dEF=w(["volts","level","ohms","on"],x.s)
D.bnG=new B.u(1,0.23137254901960785,0.43529411764705883,0.8470588235294118,A.q)
D.bys=new B.u(1,0.0392156862745098,0.10196078431372549,0.25098039215686274,A.q)
D.dEI=w([A.ak4,D.bnG,A.m5,D.bys],x.O)
D.dGc=w([A.jy,A.zK,A.zw,A.tn,A.Dx,A.r7,A.Dn,A.tp,A.jz,A.pQ,A.hy,A.e7,A.hA,A.ij,A.mY,A.kU,A.r6,A.pO,A.ll,A.Q7,A.v8,A.Db,A.HX,A.QG,A.HR,A.Dm,A.Qi,A.arL,H.asy,A.kv],x.x)
D.ewl={switch:0,clock:1,and:2,or:3,xor:4,nand:5,nor:6,not:7,led:8,buzzer:9}
D.hLD=new C.yL("Switch",F.oG,A.bv,0,"Tap it to turn it ON or OFF.")
D.hLz=new C.yL("Blinker",A.n_,A.bt,0,"Turns itself ON and OFF. Tap to change the speed.")
D.hLA=new C.yL("AND",D.asC,A.cu,2,"ON only when BOTH inputs are ON.")
D.bU5=new B.Z(63671,"MaterialIcons",!1)
D.hLy=new C.yL("OR",D.bU5,A.bj,2,"ON when EITHER input is ON.")
D.hLB=new C.yL("XOR",U.arc,A.cb,2,"ON when the inputs are DIFFERENT.")
D.hLv=new C.yL("NAND",A.uX,A.aI,2,"OFF only when BOTH inputs are ON.")
D.bTd=new B.Z(63176,"MaterialIcons",!1)
D.hLw=new C.yL("NOR",D.bTd,A.fz,2,"ON only when BOTH inputs are OFF.")
D.hLx=new C.yL("NOT",V.Dq,A.cR,1,"Flips the signal: ON becomes OFF.")
D.hLC=new C.yL("Light",A3.kV,A.eM,1,"Glows when its input is ON.")
D.hLE=new C.yL("Buzzer",T.nS,A.c7,1,"Beeps while its input is ON.")
D.Ap=new B.bk(D.ewl,[D.hLD,D.hLz,D.hLA,D.hLy,D.hLB,D.hLv,D.hLw,D.hLx,D.hLC,D.hLE],B.as("bk<m,yL>"))
D.eya={tv:0,lgtv:1,sonytv:2,appletv:3,bangtv:4,phone:5,iphonefold:6,galaxy:7,zfold:8,pixel:9,xiaomi:10,huawei:11,oppo:12,honor:13,vivo:14,tablet:15,ereader:16,laptop:17,imac:18,monitor:19,projector:20,carscreen:21,vision:22,smartwatch:23}
D.AR=new C.Kl(0,"tv")
D.fsK=new C.mo("Samsung Neo QLED 8K",D.AR,F.yC,A.aI)
D.fsA=new C.mo("LG OLED evo G5",D.AR,A.eu,A.hI)
D.fsr=new C.mo("Sony Bravia 9",D.AR,A.G4,A.bs)
D.fsv=new C.mo("Apple TV 4K",D.AR,A.e1,A.bO)
D.fss=new C.mo("Bang and Olufsen Beovision",D.AR,F.BT,F.ws)
D.aaO=new C.Kl(1,"iphone")
D.aUj=new C.mo("iPhone 18 Pro Max",D.aaO,D.alB,A.ck)
D.AT=new C.Kl(3,"fold")
D.byG=new B.u(1,0.6039215686274509,0.5843137254901961,0.5607843137254902,A.q)
D.fsF=new C.mo("iPhone Fold",D.AT,D.byG,A.b2)
D.AS=new C.Kl(2,"android")
D.fsG=new C.mo("Samsung Galaxy S26 Ultra",D.AS,F.N2,A.dv)
D.br9=new B.u(1,0.23137254901960785,0.25098039215686274,0.2823529411764706,A.q)
D.fsy=new C.mo("Samsung Galaxy Z Fold7",D.AT,D.br9,A.cD)
D.fsu=new C.mo("Google Pixel 10 Pro XL",D.AS,A.cV,A.bn)
D.fsC=new C.mo("Xiaomi 16 Ultra",D.AS,A.ie,A.ch)
D.fsx=new C.mo("Huawei Mate 80 Pro Max",D.AS,A.eG,A.aA)
D.fst=new C.mo("OPPO Find X9 Ultra",D.AS,A.ep,A.be)
D.fsM=new C.mo("Honor Magic V5",D.AT,A.de,A.cu)
D.fsz=new C.mo("vivo X300 Pro",D.AS,A.fL,A.cR)
D.aUk=new C.Kl(4,"tablet")
D.fsE=new C.mo("iPad Pro M5",D.aUk,A.cV,A.aI)
D.aaP=new C.Kl(5,"reader")
D.fsN=new C.mo("Kindle Scribe",D.aaP,A.cS,A.bs)
D.xE=new C.Kl(6,"computer")
D.fsD=new C.mo("MacBook Pro M5 Max",D.xE,A.cV,A.ck)
D.fsJ=new C.mo("iMac 32 inch",D.xE,A.bO,A.cD)
D.fsB=new C.mo("Pro Display XDR 8K",D.xE,A.ie,A.bd)
D.fsw=new C.mo("Sony Laser Projector",D.xE,A.cq,A.eM)
D.fsH=new C.mo("Luxury car touchscreen",D.xE,N.mU,A.aA)
D.fsL=new C.mo("Apple Vision Pro",D.xE,A.cv,A.bj)
D.fsI=new C.mo("Apple Watch Ultra",D.AT,F.BT,A.bt)
D.mp=new B.bk(D.eya,[D.fsK,D.fsA,D.fsr,D.fsv,D.fss,D.aUj,D.fsF,D.fsG,D.fsy,D.fsu,D.fsC,D.fsx,D.fst,D.fsM,D.fsz,D.fsE,D.fsN,D.fsD,D.fsJ,D.fsB,D.fsw,D.fsH,D.fsL,D.fsI],B.as("bk<m,mo>"))
D.d3Z=w([A.A],x.M)
D.d4u=w([A.aC,A.aH],x.M)
D.dfh=w([A.aC,A.A,A.aH],x.M)
D.dh_=w([A.aC,A.lW,A.A,A.lw,A.aH],x.M)
D.dwF=w([A.aC,A.lW,A.a5,A.a8,A.lw,A.aH],x.M)
D.dLl=new B.d_([1,D.d3Z,2,D.d4u,3,D.dfh,4,A.aFb,5,D.dh_,6,D.dwF],B.as("d_<G,af<dn>>"))
D.eyY={Calm:0,Box:1,Sleep:2}
D.cLr=w([4,2,6,0],x.n)
D.cLy=w([4,4,4,4],x.n)
D.cLz=w([4,7,8,0],x.n)
D.U8=new B.bk(D.eyY,[D.cLr,D.cLy,D.cLz],B.as("bk<m,af<F>>"))
D.ewy={beat:0,button:1,dice:2,delay:3,echo:4,toggle:5,count3:6,chance:7,light:8,burst:9,ripple:10,ball:11,comet:12,shake:13,pop:14,wash:15}
D.yc=new C.a25(0,"source")
D.dgr=w(["every 1.4s","every 0.8s","every 0.45s","every 2.4s"],x.s)
D.hSe=new C.qI("Clock",A.n_,D.yc,A.bt,D.dgr)
D.hSa=new C.qI("Button",A.Il,D.yc,A.aW,A.M)
D.dBE=w(["random","quick","slow"],x.s)
D.hSl=new C.qI("Dice",A.tj,D.yc,A.cb,D.dBE)
D.bTJ=new B.Z(63484,"MaterialIcons",!1)
D.Fv=new C.a25(1,"logic")
D.dH9=w(["0.25s","0.45s","0.9s","1.5s"],x.s)
D.hSh=new C.qI("Delay",D.bTJ,D.Fv,A.cu,D.dH9)
D.dsB=w(["fast","mid","slow"],x.s)
D.hSm=new C.qI("Echo",A.as2,D.Fv,A.bj,D.dsB)
D.hSj=new C.qI("Every 2nd",V.Dq,D.Fv,A.fz,A.M)
D.bTr=new B.Z(63309,"MaterialIcons",!1)
D.hSg=new C.qI("Every 3rd",D.bTr,D.Fv,A.aI,A.M)
D.ccM=w(["50%","25%","75%"],x.s)
D.hSo=new C.qI("Chance",A6.asE,D.Fv,A.cR,D.ccM)
D.rA=new C.a25(2,"out")
D.hSc=new C.qI("Light",A3.kV,D.rA,A.eM,A.M)
D.hSd=new C.qI("Burst",A.kv,D.rA,A.cb,A.M)
D.hSb=new C.qI("Ripple",A.zQ,D.rA,A.bd,A.M)
D.hSk=new C.qI("Ball",A.ash,D.rA,A.cR,A.M)
D.hSi=new C.qI("Comet",A.pQ,D.rA,A.bj,A.M)
D.bV8=new B.Z(983669,"MaterialIcons",!1)
D.hSn=new C.qI("Shake",D.bV8,D.rA,A.c7,A.M)
D.hSp=new C.qI("Pop",A.HT,D.rA,A.be,A.M)
D.hSf=new C.qI("Wash",A.Qm,D.rA,A.mJ,A.M)
D.n3=new B.bk(D.ewy,[D.hSe,D.hSa,D.hSl,D.hSh,D.hSm,D.hSj,D.hSg,D.hSo,D.hSc,D.hSd,D.hSb,D.hSk,D.hSi,D.hSn,D.hSp,D.hSf],B.as("bk<m,qI>"))
D.ewZ={fridge:0,washer:1,blender:2,drone:3,drill:4,torch:5,neon:6,microwave:7,doorbell:8,camera:9,console:10,heartmon:11,aquarium:12,lighthouse:13,discoball:14,robot:15,toaster:16,ledstrip:17,pump:18,hairdryer:19,headphones:20,smartwatch:21,tablet:22,lgtv:23,sonytv:24,appletv:25,bangtv:26,iphonefold:27,galaxy:28,zfold:29,pixel:30,xiaomi:31,huawei:32,oppo:33,honor:34,vivo:35,ereader:36,laptop:37,imac:38,monitor:39,projector:40,carscreen:41,vision:42,radio:43,tv:44,fan:45,speaker:46,clock:47,calculator:48,phone:49,router:50,siren:51,toycar:52,lamp:53,lights:54,kettle:55}
D.bBr=new C.h6(20,4,13,!1)
D.bBS=new C.h6(14,5,13.5,!1)
D.bBJ=new C.h6(9,2.4,10,!1)
D.bBX=new C.h6(7,5,12.5,!1)
D.bBM=new C.h6(8,3.5,12,!1)
D.bBn=new C.h6(15,2,6,!1)
D.bBV=new C.h6(45,6,13.5,!0)
D.bBD=new C.h6(10,8,13.5,!1)
D.bBv=new C.h6(25,3,12,!0)
D.bBB=new C.h6(35,4,12,!0)
D.bBC=new C.h6(40,4.5,9.5,!0)
D.bBE=new C.h6(55,3,9,!0)
D.bBo=new C.h6(18,3,9,!1)
D.bBU=new C.h6(22,4,13.5,!1)
D.bBN=new C.h6(16,5,13.5,!1)
D.bBz=new C.h6(30,4,9,!0)
D.bC5=new C.h6(5,3.5,13,!1)
D.bBH=new C.h6(25,3,13.5,!0)
D.bBQ=new C.h6(14,2.5,9,!1)
D.bBG=new C.h6(6,6,13,!1)
D.bBY=new C.h6(30,1.2,5,!0)
D.bC4=new C.h6(35,3,4.5,!0)
D.bC0=new C.h6(20,4.5,7.5,!0)
D.bBF=new C.h6(55,5.5,13.5,!0)
D.bBm=new C.h6(45,5.5,13.5,!0)
D.bBR=new C.h6(40,5.5,13.5,!0)
D.bC3=new C.h6(60,6,13.5,!0)
D.am6=new C.h6(28,4,7,!0)
D.H0=new C.h6(25,4,7,!0)
D.bBy=new C.h6(30,4,7,!0)
D.bBt=new C.h6(22,4,7,!0)
D.bBu=new C.h6(24,4,7,!0)
D.bBI=new C.h6(60,3,5.5,!0)
D.bBp=new C.h6(18,9,14,!0)
D.bBw=new C.h6(25,9,14,!0)
D.am7=new C.h6(30,8,14,!0)
D.bBs=new C.h6(20,8,14,!0)
D.bBA=new C.h6(30,9,14,!0)
D.bBZ=new C.h6(22,5,9.5,!0)
D.bBq=new C.h6(30,2.5,10.5,!0)
D.bBO=new C.h6(50,5.5,13.5,!0)
D.bC2=new C.h6(12,2,9.5,!1)
D.bBL=new C.h6(16,1.3,9.5,!0)
D.bBW=new C.h6(40,2.5,7,!0)
D.bC1=new C.h6(60,1.2,4.8,!0)
D.bC_=new C.h6(18,5,13.5,!0)
D.bBT=new C.h6(8,2,9.5,!1)
D.bBK=new C.h6(12,2.5,8,!1)
D.bBx=new C.h6(20,3.5,13.5,!0)
D.bBP=new C.h6(3.5,3,13,!1)
D.Aq=new B.bk(D.ewZ,[D.bBr,D.bBS,D.bBJ,D.bBX,D.bBM,D.bBn,D.bBV,D.bBD,D.bBv,D.bBB,D.bBC,D.bBE,D.bBo,D.bBU,D.bBN,D.bBz,D.bC5,D.bBH,D.bBQ,D.bBG,D.bBY,D.bC4,D.bC0,D.bBF,D.bBm,D.bBR,D.bC3,D.am6,D.H0,D.bBy,D.H0,D.bBt,D.H0,D.bBu,D.am6,D.H0,D.bBI,D.bBp,D.bBw,D.am7,D.bBs,D.bBA,D.bBZ,D.bBq,D.bBO,D.bC2,D.bBL,D.bBW,D.bC1,D.H0,D.am7,D.bC_,D.bBT,D.bBK,D.bBx,D.bBP],B.as("bk<m,h6>"))
D.ewv={"Adrenal glands":0,"Pituitary gland":1,Thymus:2,Tongue:3,"Voice box":4,"Spinal discs":5,Teeth:6,"Back muscles":7,"Chest wall muscles":8,"Face muscles":9,"Foot muscles":10,"Hip muscles":11,"Inner thigh muscles":12,"Pelvic floor":13,"Rotator cuff":14,Arteries:15,Veins:16,"Heart vessels":17,Skin:18,Head:19,Hair:20,Eyes:21,Ears:22,Nose:23,Lips:24,Neck:25,"Chest and belly":26,Arms:27,Hands:28,Legs:29,Feet:30,"Neck muscles":31,Trapezius:32,Deltoids:33,Pectorals:34,Biceps:35,Triceps:36,"Forearm muscles":37,Abs:38,Obliques:39,Latissimus:40,Glutes:41,Quadriceps:42,Hamstrings:43,Calves:44,"Shin muscles":45,Brain:46,Thyroid:47,Windpipe:48,"Food pipe":49,Lungs:50,Heart:51,Diaphragm:52,Liver:53,Gallbladder:54,Stomach:55,Spleen:56,Pancreas:57,Kidneys:58,"Small intestine":59,"Large intestine":60,Bladder:61,"Spinal cord":62,Skull:63,Jaw:64,"Neck bones":65,"Chest spine":66,"Lower spine":67,Tailbone:68,Ribs:69,Breastbone:70,Collarbones:71,"Shoulder blades":72,"Upper arm bones":73,"Forearm bones":74,"Hand bones":75,Pelvis:76,"Thigh bones":77,Kneecaps:78,"Shin bones":79,"Foot bones":80,Aorta:81,"Vena cava":82,"Neck arteries":83,"Lung vessels":84,"Leg arteries":85}
D.fdZ=new B.y("Hormones","Two small glands on top of the kidneys. They make adrenaline, the hormone that gets you ready to run or fight.")
D.eSo=new B.y("Hormones",'A pea-sized gland under the brain. It is the "master gland" that tells your other glands what to do.')
D.eSi=new B.y("Defence","A small gland behind the breastbone where young white blood cells learn to fight germs. It is biggest in children.")
D.f4z=new B.y("Senses","A strong muscle covered in about 10,000 taste buds. It helps you taste, chew, swallow and talk.")
D.f5y=new B.y("Breathing","The larynx holds your vocal cords. Air makes them buzz, and your mouth shapes the buzz into words. The epiglottis is a flap that stops food going down your windpipe.")
D.f4v=new B.y("Frame","Soft, spongy cushions between your vertebrae. They absorb shocks when you walk and jump. You are slightly taller in the morning because the discs fill up with water at night.")
D.eQi=new B.y("Digestion","Adults have 32 teeth. The outside, called enamel, is the hardest substance in your body.")
D.f2c=new B.y("Movement","Many layers of muscles along your spine keep you standing tall and let you bend and twist.")
D.fe7=new B.y("Breathing","Muscles between your ribs lift the rib cage to help you breathe in and out.")
D.f5V=new B.y("Movement","You have over 40 muscles in your face. A smile uses about 12 of them. Others move your eyes and jaw.")
D.eVY=new B.y("Movement","Small muscles in your feet curl your toes and hold up the arch of your foot.")
D.ePX=new B.y("Movement","These lift your leg forward when you walk and keep your hips steady.")
D.eUX=new B.y("Movement","They pull your legs together and help you balance.")
D.eWZ=new B.y("Movement","A sling of muscles at the bottom of your pelvis that holds up the organs above it.")
D.eSx=new B.y("Movement","Four small muscles that hold your arm bone in your shoulder socket and let you rotate your arm.")
D.fb5=new B.y("Blood","Strong tubes carrying fresh, oxygen-rich blood away from the heart to every part of you.")
D.fcs=new B.y("Blood","Tubes that bring used blood back to the heart. Tiny valves inside stop the blood flowing backwards.")
D.f1X=new B.y("Blood","The coronary arteries and veins feed the heart muscle itself. The heart needs its own supply of blood to keep beating.")
D.fca=new B.y("Cover","Your biggest organ. It keeps water in and germs out, and sheds about 30,000 dead cells every minute.")
D.f0o=new B.y("Skin","Your head holds your brain, eyes, ears, nose and mouth. It weighs about 5 kg, as much as a bag of sugar.")
D.f62=new B.y("Skin","You have about 100,000 hairs on your head. Each grows about a centimetre a month.")
D.eQ3=new B.y("Senses","Your eyes turn light into signals for the brain. Each one sends the picture upside down and the brain flips it.")
D.eXm=new B.y("Senses","Ears hear sounds and also keep you balanced. The three tiny bones inside are the smallest in your body.")
D.f5H=new B.y("Senses","You can smell about a trillion different smells. Your nose also warms and cleans the air you breathe.")
D.f0M=new B.y("Senses","Your lips have lots of touch nerves and thin skin, which is why they are red.")
D.fcj=new B.y("Frame","Your neck holds your head up and carries the windpipe, food pipe, blood vessels and nerves.")
D.f3W=new B.y("Cover","Your trunk holds your heart, lungs and digestive system, protected by skin, muscle and bone.")
D.eQg=new B.y("Movement","Each arm has 30 bones. Your elbow bends one way and your shoulder moves in almost any direction.")
D.f6G=new B.y("Touch","Each hand has 27 bones and thousands of touch sensors. Fingertips are some of the most sensitive spots.")
D.faG=new B.y("Movement","Your legs have the biggest muscles and the longest bones in your body.")
D.f8C=new B.y("Balance","Each foot has 26 bones and about 125,000 sweat glands. Together they carry your whole weight.")
D.eOc=new B.y("Movement","These muscles turn and tilt your head. Your head weighs as much as a bowling ball, so they work all day.")
D.f3D=new B.y("Movement","A big kite-shaped muscle across your upper back that lifts your shoulders and moves your head.")
D.f3I=new B.y("Movement","The round caps of your shoulders. They lift your arms in every direction.")
D.eY9=new B.y("Movement","The chest muscles push your arms forward, like when you push a door.")
D.eSP=new B.y("Movement","The biceps bends your elbow. When a muscle works it gets shorter and fatter.")
D.eWL=new B.y("Movement","The triceps straightens your elbow. It works opposite the biceps: muscles can only pull, so they come in pairs.")
D.f2q=new B.y("Movement","Long muscles in your forearm pull on tendons that work your fingers, like puppet strings.")
D.f9v=new B.y("Movement","Your tummy muscles hold your body upright and help you bend and twist.")
D.fe3=new B.y("Movement","The muscles at the sides of your waist that help you twist and lean.")
D.f6_=new B.y("Movement","The widest muscle in your back. It pulls your arms down, like when you swim or climb.")
D.eNS=new B.y("Movement","Your bottom muscles are the biggest in your body. They push you up stairs and keep you standing.")
D.f2D=new B.y("Movement","Four muscles at the front of your thigh. Together they are the strongest in your body for lifting weight.")
D.eON=new B.y("Movement","The muscles at the back of your thigh that bend your knee when you run.")
D.f9L=new B.y("Movement","The calf muscle pushes you up on your toes when you walk, run and jump.")
D.fb1=new B.y("Movement","These lift your foot up so your toes do not drag on the ground.")
D.f35=new B.y("Nerves","Weighs about 1.4 kg and uses a fifth of your energy. It has around 86 billion nerve cells and runs everything you do.")
D.fa1=new B.y("Hormones","A butterfly-shaped gland in your neck. It makes hormones that control how fast your body uses energy.")
D.eQ5=new B.y("Breathing","The trachea carries air down to your lungs. Rings of tough cartilage keep it open.")
D.fbO=new B.y("Digestion","The oesophagus squeezes food down to your stomach in waves, so you can swallow even upside down.")
D.eUh=new B.y("Breathing","You breathe about 20,000 times a day. Spread flat, your lungs would cover a tennis court.")
D.f97=new B.y("Blood","About the size of your fist. It beats around 100,000 times a day and pumps blood round a track 100,000 km long.")
D.eXO=new B.y("Breathing","A dome-shaped muscle under your lungs. It pulls down to suck air in. A hiccup is it twitching.")
D.f0G=new B.y("Digestion","Cleans your blood and stores energy. It is the only organ that can grow back after damage.")
D.f6l=new B.y("Digestion","A small green pouch that stores bile, a juice that helps you digest fatty food.")
D.fbZ=new B.y("Digestion","Acid in your stomach could dissolve metal, but a thick layer of mucus protects it.")
D.fbQ=new B.y("Blood","Filters old blood cells and helps fight germs. You can live without it.")
D.fbU=new B.y("Digestion","Makes juices to digest food and insulin, a hormone that controls the sugar in your blood.")
D.f1g=new B.y("Cleaning","Clean about 180 litres of blood every day and turn the waste into urine.")
D.f7j=new B.y("Digestion","About 6 metres long, folded up in your tummy. This is where most food is turned into energy for your blood.")
D.f8z=new B.y("Digestion","Takes the water from what is left and makes the rest into waste. It is about 1.5 metres long.")
D.fbv=new B.y("Cleaning","A stretchy bag that holds urine. It can hold about half a litre.")
D.f34=new B.y("Nerves","A thick rope of nerves inside your backbone. It carries messages between your brain and the rest of your body.")
D.eZU=new B.y("Frame","Your skull is made of 22 bones that protect your brain. Only the jaw can move.")
D.eYC=new B.y("Frame","The only bone in your skull that moves. You use it to chew, talk and smile.")
D.f3x=new B.y("Frame","Seven small bones called cervical vertebrae. A giraffe has seven too, just much longer!")
D.f6e=new B.y("Frame","Twelve vertebrae that each hold a pair of ribs.")
D.f_t=new B.y("Frame","Five big, strong vertebrae that carry most of your upper body's weight.")
D.f0b=new B.y("Frame","The sacrum and coccyx. The tailbone is what is left of a tail from our far-off ancestors.")
D.eUG=new B.y("Frame","You have 12 pairs of ribs. They make a cage that protects your heart and lungs and moves when you breathe.")
D.faY=new B.y("Frame","The sternum is a flat bone in the middle of your chest that holds your ribs together at the front.")
D.eVx=new B.y("Frame","The most often broken bone, and the only long bone that lies sideways.")
D.eOK=new B.y("Frame","Two flat triangle bones on your back that let your arms swing in a big circle.")
D.eY8=new B.y("Frame",'The humerus. The bump at its end is the "funny bone": really a nerve that gets squashed.')
D.eOF=new B.y("Frame","Two bones, the radius and ulna, that twist round each other when you turn your hand over.")
D.eTk=new B.y("Frame","Eight small wrist bones plus the long bones of your palm and fingers: 27 in all.")
D.eYd=new B.y("Frame","The hip bones carry your body's weight and protect organs in your tummy.")
D.eVG=new B.y("Frame","The femur is the longest and strongest bone in your body, about a quarter of your height.")
D.f6C=new B.y("Frame","A small bone that shields your knee joint, like a built-in knee pad.")
D.eX1=new B.y("Frame","The tibia carries most of your weight below the knee. The thin fibula next to it helps hold the ankle steady.")
D.fdJ=new B.y("Frame","Seven ankle bones and long toe bones. Your big toe is important for balance.")
D.eYM=new B.y("Blood","The biggest artery, about as wide as a garden hose. It carries fresh blood from the heart to the whole body.")
D.f17=new B.y("Blood","The biggest vein. It brings used blood from the body back to the heart.")
D.f44=new B.y("Blood","The carotid arteries take blood to your brain. You can feel your pulse here.")
D.eVQ=new B.y("Blood","These carry blood to the lungs to pick up oxygen, and back to the heart.")
D.eVz=new B.y("Blood","Blood vessels that feed your legs. If you laid all your blood vessels end to end they would go round the Earth twice.")
D.dMx=new B.bk(D.ewv,[D.fdZ,D.eSo,D.eSi,D.f4z,D.f5y,D.f4v,D.eQi,D.f2c,D.fe7,D.f5V,D.eVY,D.ePX,D.eUX,D.eWZ,D.eSx,D.fb5,D.fcs,D.f1X,D.fca,D.f0o,D.f62,D.eQ3,D.eXm,D.f5H,D.f0M,D.fcj,D.f3W,D.eQg,D.f6G,D.faG,D.f8C,D.eOc,D.f3D,D.f3I,D.eY9,D.eSP,D.eWL,D.f2q,D.f9v,D.fe3,D.f6_,D.eNS,D.f2D,D.eON,D.f9L,D.fb1,D.f35,D.fa1,D.eQ5,D.fbO,D.eUh,D.f97,D.eXO,D.f0G,D.f6l,D.fbZ,D.fbQ,D.fbU,D.f1g,D.f7j,D.f8z,D.fbv,D.f34,D.eZU,D.eYC,D.f3x,D.f6e,D.f_t,D.f0b,D.eUG,D.faY,D.eVx,D.eOK,D.eY8,D.eOF,D.eTk,D.eYd,D.eVG,D.f6C,D.eX1,D.fdJ,D.eYM,D.f17,D.f44,D.eVQ,D.eVz],B.as("bk<m,+(m,m)>"))
D.dVp=new C.VX(null)
D.dVC=new C.VY(null)
D.dXG=new C.W3(null)
D.e1D=new C.WE(null)
D.e1H=new C.WF(null)
D.e2h=new C.WN(null)
D.e6b=new C.Xn(null)
D.e78=new C.Xo(null)
D.eb_=new C.Xu(null)
D.eqT=new C.Xv(null)
D.eqW=new C.XA(null)
D.et4=new C.XS(null)
D.et5=new C.a9W(null)
D.ev8=new C.Y0(null)
D.ezc=new B.k(0,118)
D.ezd=new B.k(0,13)
D.eze=new B.k(0,17)
D.ezh=new B.k(0,330)
D.ezo=new B.k(0,-17)
D.ezp=new B.k(0,-18)
D.ezq=new B.k(0,-19)
D.ezs=new B.k(0,-28)
D.ezu=new B.k(0,-31)
D.ezv=new B.k(0,-32)
D.ezB=new B.k(-9.5,-11)
D.ezE=new B.k(10,20)
D.ezH=new B.k(10,-13)
D.ezJ=new B.k(10,-22)
D.ezK=new B.k(10,-4)
D.ezO=new B.k(11,0)
D.a9B=new B.k(11,8)
D.ezU=new B.k(12,2)
D.ezV=new B.k(14,0)
D.ezW=new B.k(14,12)
D.aNF=new B.k(14,8)
D.ezX=new B.k(14,-17)
D.aNH=new B.k(14,-3)
D.aNI=new B.k(14,-4)
D.eA_=new B.k(15,0)
D.eA0=new B.k(15,-12)
D.eA3=new B.k(16,-8)
D.eA4=new B.k(18,14)
D.aNO=new B.k(20,0)
D.eAc=new B.k(20,15)
D.eAd=new B.k(20,-3)
D.eAe=new B.k(21,8)
D.eAf=new B.k(21,-36)
D.eAj=new B.k(22,10)
D.aNQ=new B.k(22,8)
D.eAk=new B.k(22,-25)
D.eAl=new B.k(24,0)
D.eAm=new B.k(24,2)
D.eAp=new B.k(24,-18)
D.eAq=new B.k(24,-22)
D.eAu=new B.k(25,8)
D.eAv=new B.k(26,0)
D.eAz=new B.k(28,-30)
D.eAG=new B.k(30,18)
D.eAH=new B.k(30,2)
D.eAK=new B.k(31,19)
D.eAM=new B.k(32,0)
D.aNU=new B.k(34,0)
D.aNV=new B.k(34,-32)
D.K9=new B.k(36,0)
D.eAZ=new B.k(3,-1)
D.eB1=new B.k(40,3)
D.eBf=new B.k(4,11)
D.eBh=new B.k(4,-2)
D.eBl=new B.k(5,0)
D.eBm=new B.k(5,17)
D.eBn=new B.k(5,6)
D.eBs=new B.k(6,11)
D.eBu=new B.k(7,-19)
D.eBA=new B.k(8,7)
D.eBB=new B.k(8,-10)
D.eBC=new B.k(8,-14)
D.aO_=new B.k(9,0)
D.eBN=new B.k(-20.5,-17.6)
D.eBQ=new B.k(-2.6,-1)
D.eC_=new B.k(2.6,1)
D.eC8=new B.k(-9,12.2)
D.eCM=new B.k(-10,12)
D.aO8=new B.k(-10,4)
D.eCQ=new B.k(-11,0)
D.eCS=new B.k(-11,-34)
D.eCW=new B.k(-12,-5)
D.eCX=new B.k(-14,0)
D.eCY=new B.k(-14,13)
D.eCZ=new B.k(-14,-19)
D.eD0=new B.k(-14,-23)
D.eD1=new B.k(-15,6)
D.eD4=new B.k(-16,14)
D.eD6=new B.k(-16,-8)
D.eD7=new B.k(-17,10)
D.eD8=new B.k(-17,-18)
D.eD9=new B.k(-17,-8)
D.eDb=new B.k(-18,20)
D.eDc=new B.k(-18,-9)
D.aOb=new B.k(-20,0)
D.eDe=new B.k(-20,16)
D.eDf=new B.k(-20,-9)
D.V0=new B.k(-22,8)
D.eDg=new B.k(-22,-10)
D.eDh=new B.k(-24,10)
D.eDi=new B.k(-24,11)
D.eDj=new B.k(-24,14)
D.eDk=new B.k(-24,-22)
D.eDm=new B.k(-25,-11)
D.eDn=new B.k(-26,0)
D.eDo=new B.k(-26,-18)
D.eDp=new B.k(-27,-24)
D.eDq=new B.k(-28,-36)
D.eDr=new B.k(-2,9)
D.eDs=new B.k(-2,-10)
D.eDt=new B.k(-2,-20)
D.eDw=new B.k(-2,-9)
D.eDy=new B.k(-32,0)
D.aOe=new B.k(-34,0)
D.eDD=new B.k(-40,3)
D.eDF=new B.k(-4,11)
D.eDG=new B.k(-4,-17)
D.eDH=new B.k(-4,-2)
D.eDL=new B.k(-5,0)
D.eDM=new B.k(-5,20)
D.eDN=new B.k(-5,6)
D.eDO=new B.k(-6,6)
D.eDP=new B.k(-6,-42)
D.aOg=new B.k(-7,-19)
D.eDR=new B.k(-7,-24)
D.eDS=new B.k(-8,-1)
D.eDV=new B.k(-8,-9)
D.a9L=new B.k(-9,0)
D.eDW=new B.k(-9,1)
D.eDY=new B.k(-9,-23)
D.fZO=new B.D("Thinking\u2026",null,P.hr,null,null,null,null,null,null,null,null,null)
D.eEZ=new B.C(A.jZ,D.fZO,null)
D.hf3=new B.D("Start from a ready-made board",null,A.ha,null,null,null,null,null,null,null,null,null)
D.eFe=new B.C(A.uN,D.hf3,null)
D.bJn=new B.R(4,0,4,14)
D.fV6=new B.I(!0,A.aF,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_K=new B.D("Games and little helpers for a spare minute.",null,D.fV6,null,null,null,null,null,null,null,null,null)
D.eFs=new B.C(D.bJn,D.h_K,null)
D.dti=w([A.j_,A.br],x.O)
D.eMG=new B.c_(A.A,0.5,A.x,null,0,D.dti,null,null)
D.eMH=new B.c_(A.A,0.5,A.x,null,0,D.aES,null,null)
D.dj3=w([A.c,A.bQ],x.O)
D.eMI=new B.c_(A.A,0.5,A.x,null,0,D.dj3,null,null)
D.dCR=w([A.bO,A.cv],x.O)
D.aTb=new B.c_(A.A,0.5,A.x,null,0,D.dCR,null,null)
D.cVJ=w([A.c,A.bO],x.O)
D.eMN=new B.c_(A.mC,0.5,A.x,null,0,D.cVJ,null,null)
D.byL=new B.u(1,0.058823529411764705,0.043137254901960784,0.12156862745098039,A.q)
D.dAH=w([A.fK,D.byL],x.O)
D.eMR=new B.c_(A.mC,0.5,A.x,null,0,D.dAH,null,null)
D.cOG=w([A.cV,A.cq],x.O)
D.eMS=new B.c_(A.A,0.5,A.x,null,0,D.cOG,null,null)
D.d2J=w([A.h0,A.aW,A.df],x.O)
D.eMV=new B.c_(A.mC,0.5,A.x,null,0,D.d2J,null,null)
D.du2=w([A.cv,N.mU],x.O)
D.eMW=new B.c_(A.mC,0.5,A.x,null,0,D.du2,null,null)
D.eN0=new B.c_(A.A,0.5,A.x,null,0,D.aB3,null,null)
D.dDR=w([A.cv,A.i8],x.O)
D.eN8=new B.c_(A.A,0.5,A.x,null,0,D.dDR,null,null)
D.dcz=w([A.jS,A.br],x.O)
D.eNb=new B.c_(A.mC,0.5,A.x,null,0,D.dcz,null,null)
D.aTg=new B.aL(9,9)
D.eNh=new B.aL(1.4,1.4)
D.eNj=new B.aL(2.5,2.5)
D.fpi=new B.a1(10,-8,18,-2)
D.fpj=new B.a1(14,-14,20,14)
D.fpl=new B.a1(20,-2,30,2)
D.fpq=new B.a1(4,-13,30,-3)
D.fpw=new B.a1(8,-7,12,7)
D.fpK=new B.a1(-12,12,12,19)
D.fpL=new B.a1(-12,14,12,22)
D.fpM=new B.a1(-12,-22,12,8)
D.fpN=new B.a1(-12,-25,12,19)
D.fpO=new B.a1(-12,-26,12,-6)
D.fpP=new B.a1(-12,-4,12,14)
D.fpR=new B.a1(-14,20,14,24)
D.fpS=new B.a1(-14,6,14,10)
D.fpT=new B.a1(-14,-17,14,15)
D.fpU=new B.a1(-14,-26,14,18)
D.fpV=new B.a1(-14,-26,14,-14)
D.fpW=new B.a1(-14,-4,14,20)
D.fpY=new B.a1(-15,-29,15,25)
D.fpZ=new B.a1(-16,-16,16,16)
D.fq1=new B.a1(-16,-22,-9,18)
D.fq2=new B.a1(-16,-24,16,-10)
D.fq4=new B.a1(-16,-2,16,20)
D.fq5=new B.a1(-18,20,18,24)
D.fq6=new B.a1(-18,-18,18,20)
D.fq7=new B.a1(-20,12,20,22)
D.fq8=new B.a1(-20,-28,20,26)
D.fq9=new B.a1(-22,15,22,19)
D.aU_=new B.a1(-22,-26,22,24)
D.fqb=new B.a1(-24,-12,10,22)
D.fqc=new B.a1(-24,-14,22,8)
D.fqd=new B.a1(-24,-6,24,20)
D.aU0=new B.a1(-24,-9,24,9)
D.fqe=new B.a1(-25,14,25,19)
D.fqf=new B.a1(-26,-14,14,8)
D.fqg=new B.a1(-26,-4,26,20)
D.fqh=new B.a1(-26,-6,4,6)
D.aU1=new B.a1(-28,-13,28,13)
D.fqi=new B.a1(-28,-16,28,16)
D.fqj=new B.a1(-28,-16,28,8)
D.fqk=new B.a1(-28,-22,28,22)
D.fql=new B.a1(-29,-11,29,11)
D.fqm=new B.a1(-30,-12,30,14)
D.fqn=new B.a1(-30,-14,0,14)
D.fqo=new B.a1(-30,-18,30,20)
D.fqp=new B.a1(-30,-28,30,14)
D.fqq=new B.a1(-30,-2,30,18)
D.fqr=new B.a1(-30,-4,30,18)
D.fqs=new B.a1(-32,-17,32,17)
D.fqt=new B.a1(-32,-28,32,18)
D.fqu=new B.a1(-33,-21,33,17)
D.fqv=new B.a1(-34,0,34,10)
D.fqw=new B.a1(-34,14,34,26)
D.aaF=new B.a1(-34,-18,34,18)
D.fqx=new B.a1(-36,-24,36,20)
D.fqy=new B.a1(-38,-22,38,22)
D.fqA=new B.a1(-3,12,3,22)
D.fqB=new B.a1(-3,5,3,15)
D.fqE=new B.a1(-46,-34,46,28)
D.fqG=new B.a1(-48,-3,48,3)
D.fqJ=new B.a1(-6,18,24,24)
D.fqK=new B.a1(-6,5,6,12)
D.fqL=new B.a1(-6,-22,6,-15)
D.fqP=new B.a1(-9,-16,9,22)
D.fqQ=new B.a1(-4.5,-24,4.5,-21.2)
D.fqS=new B.a1(14,-9,17.5,9)
D.eyj={bulb:0,led:1,motor:2,buzzer:3,heater:4}
D.aV8=new B.dg(D.eyj,5,x.Q)
D.exM={fan:0,toycar:1,blender:2,drone:3,drill:4,washer:5,discoball:6,lighthouse:7,pump:8,hairdryer:9}
D.fur=new B.dg(D.exM,10,x.Q)
D.fwN=new B.au(24,44)
D.fx9=new B.au(54,38)
D.fxf=new B.au(66,38)
D.bgJ=new B.fm(2,null,null,null,null,A.bj,null,null,null,null)
D.fyi=new B.a6(16,16,D.bgJ,null)
D.aWd=new B.iq(3,12,12,0.82,null)
D.fKU=new B.I(!0,A.wm,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFu=new B.f_("\u26a1 SHORT CIRCUIT! Too much current. Add a load or a fuse.",null,null,A.d5,null,null,null,null,null,null,D.fKU)
D.fPZ=new B.I(!0,A.kJ,null,null,null,null,9.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fFz=new B.f_("AI",null,null,A.d5,null,null,null,null,null,null,D.fPZ)
D.fFP=new B.I(!0,A.c,null,null,null,null,110,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fGk=new B.I(!0,A.bq,null,null,null,null,15,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fGI=new B.I(!0,A.cu,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHv=new B.I(!0,A.c,null,null,null,null,13.5,A.F,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fI0=new B.I(!0,A.aR,null,null,null,null,12,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fvc=new B.d0(A.hL,A.dU,6)
D.dmq=w([D.fvc],B.as("N<d0>"))
D.fJ1=new B.I(!0,A.c,null,null,null,null,19,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.dmq,null,null,null)
D.fJ5=new B.I(!0,A.em,null,null,null,null,12.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ9=new B.I(!0,A.bV,null,null,null,null,10.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJL=new B.I(!0,A.bV,null,null,null,null,9.5,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJT=new B.I(!0,A.aF,null,null,null,null,null,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKQ=new B.I(!0,A.bV,null,null,null,null,9.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKZ=new B.I(!0,A.c,null,null,null,null,60,A.u,null,-1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLr=new B.I(!0,A.aF,null,null,null,null,10.5,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLY=new B.I(!0,A.aW,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM_=new B.I(!0,A.c,null,null,null,null,10.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.aFe,null,null,null)
D.fM6=new B.I(!0,A.c,null,null,null,null,12.5,A.a6,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMQ=new B.I(!0,A.by,null,null,null,null,10.5,A.u,null,0.5,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNW=new B.I(!0,A.ux,null,null,null,null,12.5,A.P,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOy=new B.I(!0,A.bN,null,null,null,null,11.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOH=new B.I(!0,A.aF,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPv=new B.I(!0,A.m6,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPG=new B.I(!0,A.cv,null,null,null,null,9.5,null,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYp=new B.I(!0,A.c,null,null,null,null,9.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQL=new B.I(!0,A.jp,null,null,null,null,30,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fR2=new B.I(!0,A.bV,null,null,null,null,10.5,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRy=new B.I(!0,A.be,null,null,null,null,30,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fT1=new B.I(!0,A.w,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTy=new B.I(!0,A.c,null,null,null,null,17,A.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTP=new B.I(!0,A.aW,null,null,null,null,26,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUb=new B.I(!0,A.c,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUd=new B.I(!0,A.aW,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVl=new B.I(!0,A.ux,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVF=new B.I(!0,A.be,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fW1=new B.D("\u26a0\ufe0f ",null,F.aXz,null,null,null,null,null,null,null,null,null)
D.fWe=new B.D("Drag to turn \xb7 pinch to zoom \xb7 tap a part to learn about it",null,X.xS,null,null,null,null,null,null,null,null,null)
D.fXP=new B.D("Pick one, then change it and see what happens.",null,X.xS,null,null,null,null,null,null,null,null,null)
D.fKn=new B.I(!0,A.ae,null,null,null,null,null,A.P,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYN=new B.D("What do you want to invent? Type it below, or tap an idea.",null,D.fKn,null,null,null,null,null,null,null,null,null)
D.fOt=new B.I(!0,A.c7,null,null,null,null,12.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fZj=new B.D("Burnt out! Press Repair.",null,D.fOt,null,null,null,null,null,null,null,null,null)
D.h_m=new B.D("Back to building",null,null,null,null,null,null,null,null,null,null,null)
D.h_Z=new B.D("\ud83c\udfc6 All challenges done! Keep inventing.",null,A.h9,null,null,null,null,null,null,null,null,null)
D.h0C=new B.D("Make it yours",null,A.jJ,null,null,null,null,null,null,null,null,null)
D.h3P=new B.D("5G",null,A2.aXJ,null,null,null,null,null,null,null,null,null)
D.h4L=new B.D("Pick how big the screen is on the board",null,P.hr,null,null,null,null,null,null,null,null,null)
D.fRj=new B.I(!0,A.bV,null,null,null,null,9,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h4W=new B.D("WHAT HAPPENS",null,D.fRj,null,null,null,null,null,null,null,null,null)
D.h6A=new B.D("Check",null,null,null,null,null,null,null,null,null,null,null)
D.h7d=new B.D("Change the words and pictures on the three slabs.",null,X.xS,null,null,null,null,null,null,null,null,null)
D.h7o=new B.D("All the parts and wires will be removed.",null,A.hV,null,null,null,null,null,null,null,null,null)
D.h7H=new B.D("Let's go",null,null,null,null,null,null,null,null,null,null,null)
D.h8e=new B.D("Tap the crank on the board again and again to spin it faster.",null,P.hr,null,null,null,null,null,null,null,null,null)
D.h9n=new B.D("\ud83c\udfaf Challenges",null,A.dl,null,null,null,null,null,null,null,null,null)
D.h9T=new B.D("Remove this part",null,A1.aXk,null,null,null,null,null,null,null,null,null)
D.hac=new B.D("Clear the board?",null,A.dp,null,null,null,null,null,null,null,null,null)
D.fQM=new B.I(!0,A.bt,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hau=new B.D("How the Lab works",null,D.fQM,null,null,null,null,null,null,null,null,null)
D.fHH=new B.I(!0,A.c,null,null,null,null,16,A.u,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.haO=new B.D("Electronics Lab",null,D.fHH,null,null,null,null,A.a2,null,1,null,null)
D.haS=new B.D("?",null,O.aYV,null,null,null,null,null,null,null,null,null)
D.hca=new B.D("Ready-made circuits",null,A.dl,null,null,null,null,null,null,null,null,null)
D.hcL=new B.D("Always 5 V out. The extra volts turn into heat, so a hungry gadget will make it too hot.",null,P.hr,null,null,null,null,null,null,null,null,null)
D.fTU=new B.I(!0,A.aW,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hg8=new B.D("\u26a0 There is no air here, so a parachute will not work.",null,D.fTU,null,null,null,null,null,null,null,null,null)
D.hhg=new B.D("Download the scene (GIF)",null,A.d2,null,null,null,null,null,null,null,null,null)
D.hhj=new B.D("The WHAT HAPPENS box at the top reads your machine back to you. Press the sparkle button for ready-made machines to learn from.",null,A1.aXg,null,null,null,null,null,null,null,null,null)
D.hhO=new B.D("NGMY",null,A.vV,null,null,null,null,null,null,null,null,null)
D.hi1=new B.D("You build a machine. A little light runs along the wires, and every part it touches does something.",null,Af.Lt,null,null,null,null,null,null,null,null,null)
D.hip=new B.D("Tap it to change its setting. Drag from the right dot to connect.",null,A.na,null,null,null,null,null,null,null,null,null)
D.hjt=new B.D("TOOLBOX",null,M.ac3,null,null,null,null,null,null,null,null,null)
D.hI_=new B.b8("electronics-part-card",x.W)
D.hI1=new B.b8("device-learn-more",x.W)
D.hI8=new B.b8("device-remote",x.W)
D.hId=new B.b8("device-picture",x.W)
D.hJ2=new B.b8("electronics-part-about",x.W)
D.hJ8=new B.b8("body-loading",x.W)
D.hJe=new B.b8("device-fullscreen",x.W)
D.hJy=new B.b8("core-protocol-back",x.W)
D.hJD=new B.b8("core-protocol-title-frame",x.W)})();(function staticFields(){$.hxm=null
$.hxi=null
$.hxj=null
$.hEx=0
$.i6K=B.S(x.N,B.as("j_"))
$.i7i=B.S(x.N,B.as("j_"))
$.aPV=B.S(x.N,B.as("j_"))
$.hAa=A.aw})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"iFO","bHz",()=>{var u="led"
return B.a([C.aAy("Both together","Make the light glow only when BOTH switches are ON.",2,new C.ft9(),u),C.aAy("Either one","Make the light glow when AT LEAST ONE switch is ON.",2,new C.fta(),u),C.aAy("Opposites","Make the light glow when the two switches are DIFFERENT (one ON, one OFF).",2,new C.ftb(),u),C.aAy("Flip it","One switch only: make the light glow when the switch is OFF.",1,new C.fti(),u),C.aAy("Not both","Make the light go OFF only when both switches are ON.",2,new C.ftj(),u),C.aAy("Safe lock","The buzzer must sound only when A is ON, B is ON and C is OFF.",3,new C.ftk(),"buzzer")],B.as("N<bdI>"))})
w($,"iGf","bHA",()=>B.a([C.Ry("UNIVERSE","Earth, space and gravity",A.QL,A.aI,new C.ftA()),C.Ry("ELECTRONICS LAB","Batteries, wires, real circuits",Am.uZ,A.aI,new C.ftB()),C.Ry("DISCOVERY LAB","Body Explorer: a real 3D human",D.bSG,A.be,new C.ftC()),C.Ry("TOOLBOX","Converter, clock, games",H.ar6,A.cR,new C.ftD()),C.Ry("REACTION LAB","Wire parts together",A.Dw,A.bt,new C.ftE()),C.Ry("SPARK PAINTER","Paint with light",A.HQ,A.cb,new C.ftF()),C.Ry("ROCKET LANDER","Land softly on the pad",A.pQ,A.aI,new C.ftG()),C.Ry("TITLE ANIMATOR","Make a moving title",A.xd,A.bv,new C.ftH()),C.Ry("CIRCUIT LAB","Connect logic, learn it",A.a3Z,A.cu,new C.ftI())],B.as("N<bvW>")))
w($,"iI3","qS",()=>{var u,t,s=B.S(x.N,x.C)
for(u=0;u<76;++u){t=D.Tw[u]
s.n(0,t.a,t)}return s})
v($,"ibl","hNd",()=>B.aps(0))
w($,"iFx","hNe",()=>{var u=B.huT()
u.seD(0,A.c.j(0.06))
u.c=2.2
u.d=A.bF
return u})
w($,"iFP","ajD",()=>B.a([C.GE("Light the bulb","You need a battery and a bulb joined in a loop. Wire the + of the battery to the bulb, and the bulb back to the battery.",new C.ftl()),C.GE("Make a flashlight","Add a switch into the loop, so you can turn the bulb on and off.",new C.ftm()),C.GE("Spin the motor","A battery and a motor in a loop will make it spin.",new C.ftn()),C.GE("Light an LED safely","An LED burns out on its own. Put a resistor in the loop with it. Mind the + side of the LED!",new C.fto()),C.GE("Light a bulb with no battery","Use a solar panel, a hand crank or a wind turbine instead of a battery.",new C.ftp()),C.GE("Play the radio","A radio needs about 3 volts or more. Try a 9 volt battery.",new C.ftc()),C.GE("Watch TV","A TV needs 6 volts or more. Set a battery to 12 volts, and wire the TV's + (left) dot towards the battery +.",new C.ftd()),C.GE("Charge a battery","A 1.5 V battery starts flat. Join it to a solar panel (+ to +, \u2212 to \u2212) until its charge bar is full.",new C.fte()),C.GE("One battery, two gadgets","A TV needs 9 volts but a phone burns out. Use a step-down converter to give the phone 5 V from the same battery.",new C.ftf()),C.GE("Protect a radio","Put a diode in the loop with a radio. It only lets electricity go one way.",new C.ftg()),C.GE("Make toast","A heater turns electricity into heat. Make it glow bright orange.",new C.fth())],B.as("N<bdJ>")))
w($,"iGh","hNH",()=>B.a([C.a2C("Spin the Wheel","Let luck decide","\ud83c\udfa1",A.aW,A.ch,new C.ftQ()),C.a2C("Focus Timer","Work, then rest","\u23f1\ufe0f",A.c7,A.bB,new C.ftR()),C.a2C("Breathe","Calm down in a minute","\ud83e\udee7",A.fz,A.cD,new C.ftS()),C.a2C("Draw Pad","Sketch and share","\ud83c\udfa8",A.bG,A.b2,new C.ftT()),C.a2C("Memory Match","Find the pairs","\ud83c\udccf",A.aI,A.ck,new C.ftU()),C.a2C("Simon Sounds","Copy the tune","\ud83c\udfb5",A.bv,A.bn,new C.ftV()),C.a2C("Tip & Split","Share the bill","\ud83e\uddfe",A.be,A.b5,new C.ftW()),C.a2C("Lucky Pocket","Dice, coin, number","\ud83c\udfb2",A.bj,A.ax,new C.ftX())],B.as("N<bxf>")))})()};
(a=>{a["DVk++7QKwOsM4iDLgNkAWL5iUfw="]=a.current})($__dart_deferred_initializers__);