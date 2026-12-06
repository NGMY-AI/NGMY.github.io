((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,W,A9,A5,N,Aa,R,A6,Ab,A7,X,P,Y,Ac,O,Ad,Ae,Af,Ag,Ah,Z,Ai,Aj,Ak,Al,A_,U,Q,Am,An,A0,S,T,A1,A2,Ao,E,I,G,L,Ap,Aq,Ar,A8,C={
bFI(d){return C.iqz(d)},
iqz(d){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o
var $async$bFI=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.r3(B.no(""),d,A.i9,null,null).d3(0,At.a2_),$async$bFI)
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
return B.i($async$bFI,v)},
iDj(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=d.toLowerCase()
for(w=null,v=0,u=0;u<19;++u){t=D.TU[u]
for(s=t.e,r=s.length,q=0,p=0;p<r;++p){o=s[p]
if(B.cU(j,o,0))q+=o.length}if(q>v){v=q
w=t}}s=B.ag(y.f,!0,!1,!1,!1)
n=s.b.test(j)
if(n)w=A.d.fb(D.TU,new C.fYK())
if(w==null)w=A.d.gH(D.TU)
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
return new C.an6(w.a,w.b,m,w,s,!1)},
iwG(d){return'You are an electronics teacher for children and grown-ups, inside a circuit simulator. Design a circuit for this wish: "'+d+'".\n\nYou may ONLY use these part kinds (each has exactly 2 terminals, number 0 and 1; for battery, solar, crank and turbine terminal 0 is plus and 1 is minus; for led terminal 0 is the anode):\n'+new B.O(D.Uk,new C.fMA(),x.bd).aL(0,"\n")+'\n\nRules for a circuit that really works in the simulator:\n- Current needs a complete loop: from the plus of a power source, through the parts, and back to its minus.\n- A bulb works at about 3 volts and burns out above about 5 volts. A LED needs a resistor of at least 100 ohms or it burns out. A radio needs 3 volts or more. A TV needs 6 volts or more. Battery volts can be 1.5, 3, 4.5, 9 or 12. Solar, crank and wind give up to 5 volts (settings are 0 to 1).\n- Be truthful about physics. Energy cannot be made from nothing, so never promise a perpetual motion or free energy machine. If asked for one, say so kindly in "honest" and design the closest real thing that harvests energy from sunlight, wind, water or muscles (solar, crank, turbine) and optionally stores it in a capacitor.\n- Use at most 7 parts. Place them on a board with x and y from 0.15 to 0.85, in a neat row or two, spread out.\n\nReply with ONLY a JSON object, no markdown, in exactly this form:\n{"title":"short name","explain":"two or three simple sentences on how it works","honest":"" ,"steps":["short build step 1","step 2","..."],\n"parts":[{"id":"a","kind":"battery","x":0.2,"y":0.3,"volts":9},{"id":"b","kind":"switch","x":0.5,"y":0.3,"on":1}],\n"wires":[["a",0,"b",0],["b",1,"c",0]]}\nOptional part settings: volts, level (0 to 1), ohms, on (1 or 0). Make sure every wire is [partId, terminal, partId, terminal] and that the wires make complete loops.\n'},
iM_(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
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
for(a9=0;a9<4;++a9){m=D.dKa[a9]
l=J.t(q,m)
if(typeof l=="number")J.aM(n,m,l)}k=A.h.D(typeof J.t(q,"x")=="number"?B.d6(J.t(q,"x")):0.2+A.h.F(r,3)*0.3,0.16,0.84)
j=A.h.D(typeof J.t(q,"y")=="number"?B.d6(J.t(q,"y")):0.25+A.h.ao(r,3)*0.3,0.1,0.9)
J.bU(t,new B.e2([o,p,k,j,n]));++r}if(J.ab(t)<2)return b1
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
return new C.an6(a0,a1,d,a4,a5,!0)}catch(b0){return b1}},
iBN(d){var w,v,u=C.hCB()
d.C(u)
for(w=0;w<60;++w)u.wn(0,0.03333333333333333)
v=u.a
return A.d.aR(v,new C.fUI(u))&&!A.d.cE(v,new C.fUJ())},
iBM(d){var w,v,u,t,s,r,q,p,o,n,m,l=x.N,k=B.S(l,l)
for(l=d.a,w=l.length,v=0,u=0;u<l.length;l.length===w||(0,B.I)(l),++u){t=l[u];++v
k.n(0,t.a,$.r5().h(0,t.b).b+" #"+v)}w=x.s
s=B.a([],w)
for(r=l.length,u=0;u<l.length;l.length===r||(0,B.I)(l),++u){t=l[u]
q=B.a([],w)
p=t.b
if(p==="battery")q.push(B.v(t.e)+" V")
if(p==="resistor")q.push(""+A.h.S(t.r)+" ohms")
if(A.d.q(D.dI8,p))q.push("level "+A.h.S(t.f*100)+"%")
if(p==="switch")q.push(t.w?"closed":"open")
if(t.x)o="BURNT OUT"
else{p=t.fx
o=p>0.05?"working (glow "+A.h.S(p*100)+"%)":"not working"}p=k.h(0,t.a)
n=q.length===0?"":" ("+A.d.aL(q,", ")+")"
s.push(B.v(p)+n+": "+o+", current "+A.h.a1(Math.abs(t.fr)*1000,0)+" mA")}l=B.a([],w)
for(w=d.b,r=w.length,u=0;u<w.length;w.length===r||(0,B.I)(w),++u){m=w[u]
l.push(B.v(k.h(0,m.a.a))+" terminal "+m.b+" to "+B.v(k.h(0,m.c.a))+" terminal "+m.d)}return"Parts:\n"+A.d.aL(s,"\n")+"\nWires: "+A.d.aL(l,"; ")},
ioX(d,e,f,g){var w,v,u,t,s
if(g.length===0)w=""
else{v=B.a([],x.s)
for(u=g.length,t=0;t<g.length;g.length===u||(0,B.I)(g),++t){s=g[t]
v.push("Q: "+s.a+"\nA: "+s.b)}w="Earlier questions:\n"+A.d.aL(v,"\n")+"\n\n"}v=A.d.aL(d.c," | ")
u=d.e
u=u.length===0?"":"Honesty note already given: "+u+"\n"
return'You are a friendly electronics teacher. A person just had you build "'+d.a+'" in a circuit simulator. How it works: '+d.b+"\nBuild steps: "+v+"\n"+u+"\nThis is exactly what is on the board right now:\n"+e+"\n\n"+w+'Answer their question about THIS invention in 2 to 5 short, simple sentences. Use the real parts and numbers above. Be truthful about physics (no free energy). If something is burnt out or not working, explain why and how to fix it. Do not reply with JSON.\nQuestion: "'+f+'"\n'},
iDi(d,e,f){var w,v,u,t,s,r=f.toLowerCase()
for(w=e.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.x)return"The "+$.r5().h(0,t.b).b.toLowerCase()+" burnt out: too much current or too many volts went through it. Lower the battery volts, or add a resistor in the loop, then rebuild it."}for(u=0;u<76;++u){s=D.Uk[u]
if(A.d.aR(w,new C.fYH(s)))if(!B.cU(r,s.b.toLowerCase(),0))v=B.cU(r,s.a,0)
else v=!0
else v=!1
if(v)return s.e+" "+s.f}v=B.ag("why|not (work|light|turn|run|on)|dark|nothing",!0,!1,!1,!1)
if(v.b.test(r)){if(new B.X(w,new C.fYI(e),B.T(w).k("X<1>")).gau(0))return"Nothing is flowing. Electricity needs a complete loop from the plus of the power source, through every part, and back to its minus. Check that every wire is joined and that any switch is closed."
return"It is working: current is flowing round the loop. If it looks dim, the power source may be weak. Try more volts, more light, or turn the crank faster."}v=B.ag("volt|amp|current|power|watt",!0,!1,!1,!1)
if(v.b.test(r))return"Voltage is the push, current is how much charge flows each second. Right now the biggest current is about "+A.h.a1(A.d.cI(w,0,new C.fYJ())*1000,0)+" milliamps. Tap a power part to change its volts and watch the current change."
v=B.ag("free|forever|perpetual|infinite",!0,!1,!1,!1)
if(v.b.test(r))return"No machine can make energy from nothing. This design only turns energy that is already around (sunlight, wind or your muscles) into electricity."
if(w.length===0)w="battery"
else{w=A.d.gH(w)
w=$.r5().h(0,w.b).b.toLowerCase()}return d.b+' Ask me about a part, like "what does the '+w+' do?", or "why is it not working?".'},
an6:function an6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fYK:function fYK(){},
fMA:function fMA(){},
fUI:function fUI(d){this.a=d},
fUJ:function fUJ(){},
fYH:function fYH(d){this.a=d},
fYI:function fYI(d){this.a=d},
fYJ:function fYJ(){},
XQ:function XQ(d,e){this.c=d
this.a=e},
bpS:function bpS(d,e,f,g,h){var _=this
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
esk:function esk(d){this.a=d},
esl:function esl(d,e,f){this.a=d
this.b=e
this.c=f},
esm:function esm(d){this.a=d},
esx:function esx(d){this.a=d},
esy:function esy(d,e){this.a=d
this.b=e},
est:function est(d){this.a=d},
esr:function esr(d,e){this.a=d
this.b=e},
ess:function ess(d,e,f){this.a=d
this.b=e
this.c=f},
esu:function esu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
esp:function esp(d){this.a=d},
esq:function esq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
esv:function esv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
eso:function eso(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
esw:function esw(d,e){this.a=d
this.b=e},
esn:function esn(d,e){this.a=d
this.b=e},
esB:function esB(d){this.a=d},
esA:function esA(d){this.a=d},
esC:function esC(d){this.a=d},
esz:function esz(d){this.a=d},
esD:function esD(d,e){this.a=d
this.b=e},
esE:function esE(d,e){this.a=d
this.b=e},
esF:function esF(d,e){this.a=d
this.b=e},
esG:function esG(d,e){this.a=d
this.b=e},
bG5(d,e,f){var w=null
return B.w(B.a([B.c(d,w,w,w,w,w,w,D.fQw,w,w,w),B.c(e,w,w,w,w,w,w,B.l(w,w,f,w,w,w,w,w,w,w,w,18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p)},
hRe(d,e,f,g){var w=null,v=B.o(24),u=B.K(f.j(0.6),A.r,1)
return B.at(B.q(w,B.w(B.a([B.c(d,w,w,w,w,w,w,B.l(w,w,f,w,w,w,w,w,w,w,w,22,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),A.K,w,w),A.aj,B.c(e,w,w,w,w,w,w,A.BO,A.K,w,w),A.az,B.bV(A.fM,g,A.bp,w,0,8)],x.p),A.l,w,A.e,A.P,0,A.p),A.f,w,w,new B.p(D.bm6,w,u,v,w,w,A.m),w,w,w,w,A.ad,w,w,w),w,w,w)},
Hy:function Hy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vU:function vU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ye:function Ye(d){this.a=d},
aIx:function aIx(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.bz$=l
_.ab$=m
_.c=_.a=null},
eHR:function eHR(){},
eIa:function eIa(d){this.a=d},
eI9:function eI9(d,e){this.a=d
this.b=e},
eIb:function eIb(){},
eIc:function eIc(){},
eHT:function eHT(d,e,f){this.a=d
this.b=e
this.c=f},
eHS:function eHS(d,e){this.a=d
this.b=e},
eHI:function eHI(d){this.a=d},
eHJ:function eHJ(d){this.a=d},
eHK:function eHK(d){this.a=d},
eHL:function eHL(d){this.a=d},
eHM:function eHM(d){this.a=d},
eHN:function eHN(d){this.a=d},
eHO:function eHO(d){this.a=d},
eHP:function eHP(d){this.a=d},
eHQ:function eHQ(d){this.a=d},
eHG:function eHG(d){this.a=d},
eHH:function eHH(d){this.a=d},
eHF:function eHF(d){this.a=d},
eI3:function eI3(d,e){this.a=d
this.b=e},
eHZ:function eHZ(d){this.a=d},
eI_:function eI_(d){this.a=d},
eHW:function eHW(d){this.a=d},
eI0:function eI0(d){this.a=d},
eHV:function eHV(d){this.a=d},
eI1:function eI1(d){this.a=d},
eI2:function eI2(d){this.a=d},
eHU:function eHU(d){this.a=d},
eI4:function eI4(d,e){this.a=d
this.b=e},
eHY:function eHY(d,e){this.a=d
this.b=e},
eI5:function eI5(d){this.a=d},
eI6:function eI6(d){this.a=d},
eI7:function eI7(d){this.a=d},
eI8:function eI8(d){this.a=d},
eHX:function eHX(d){this.a=d},
bmI:function bmI(d,e){this.b=d
this.a=e},
aQH:function aQH(){},
bDF:function bDF(){},
hLM(){var w=$.hLK
return w==null?$.hLK=$.oj().d1F("assets/data/three.min.js"):w},
hLL(){var w=$.hLJ
return w==null?$.hLJ=C.cUo():w},
cUo(){var w=0,v=B.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$cUo=B.e(function(a0,a1){if(a0===1)return B.f(a1,v)
for(;;)switch(w){case 0:w=3
return B.b($.oj().io(0,"assets/data/body3d.bin"),$async$cUo)
case 3:d=a1
$.hLN=J.eE(A.dN.gaT(d),d.byteOffset,d.byteLength)
t=B.Ue(d)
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
e=D.duI[i]
g=B.b1((l<<16|h<<8|g|4278190080)>>>0)
r.push(new C.a60(j,e,g,f,j==="Hair"||j==="Lips"||j==="Eyes",D.b8Y))}q=new Float32Array(0)
l=new Float32Array(0)
h=new Int32Array(0)
u=new C.bfz(q,l,h,new Int32Array(0),r)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$cUo,v)},
caY(){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$caY=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.he(B.a([C.hLL(),C.hLM()],x.D),x.K),$async$caY)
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
return B.i($async$caY,v)},
aX5:function aX5(d,e,f){this.a=d
this.b=e
this.c=f},
a60:function a60(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=_.f=0
_.y=i},
bfz:function bfz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
WD:function WD(d){this.a=d},
aGY:function aGY(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.bz$=w
_.ab$=a0
_.c=_.a=null},
dX6:function dX6(d){this.a=d},
dX5:function dX5(d,e){this.a=d
this.b=e},
dWH:function dWH(d){this.a=d},
dWI:function dWI(d,e){this.a=d
this.b=e},
dWJ:function dWJ(d){this.a=d},
dWK:function dWK(){},
dX7:function dX7(){},
dWL:function dWL(d,e){this.a=d
this.b=e},
dWM:function dWM(d){this.a=d},
dWN:function dWN(){},
dWO:function dWO(d){this.a=d},
dWQ:function dWQ(d,e){this.a=d
this.b=e},
dWP:function dWP(d){this.a=d},
dWE:function dWE(d,e,f){this.a=d
this.b=e
this.c=f},
dWF:function dWF(d){this.a=d},
dWG:function dWG(d){this.a=d},
dWX:function dWX(d){this.a=d},
dWY:function dWY(d,e){this.a=d
this.b=e},
dWZ:function dWZ(d,e){this.a=d
this.b=e},
dX_:function dX_(d){this.a=d},
dWW:function dWW(d,e){this.a=d
this.b=e},
dX0:function dX0(d,e){this.a=d
this.b=e},
dWV:function dWV(d,e){this.a=d
this.b=e},
dX1:function dX1(d){this.a=d},
dWU:function dWU(d){this.a=d},
dX2:function dX2(d){this.a=d},
dWT:function dWT(d){this.a=d},
dX3:function dX3(d){this.a=d},
dWS:function dWS(d){this.a=d},
dX4:function dX4(d){this.a=d},
dWR:function dWR(d){this.a=d},
aPL:function aPL(){},
aPM:function aPM(){},
caZ:function caZ(d){var _=this
_.a=d
_.d=_.c=_.b=null},
cb_:function cb_(d,e){this.a=d
this.b=e},
cb0:function cb0(d){this.a=d},
aCb(d,e,f,g,h){return new C.bgl(d,e,f,g,h)},
hsb(d,e,f,g,h,i){return $.im8.bY(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.d0z(d,e,f,i,g,h))},
z7:function z7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DB:function DB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
o8:function o8(d,e,f){this.a=d
this.b=e
this.c=f},
bgl:function bgl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fFD:function fFD(){},
fFE:function fFE(){},
fFF:function fFF(){},
fFM:function fFM(){},
fFN:function fFN(){},
fFO:function fFO(){},
WK:function WK(d){this.a=d},
aH_:function aH_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
_.bz$=q
_.ab$=r
_.c=_.a=null},
dYN:function dYN(d){this.a=d},
dYr:function dYr(d,e){this.a=d
this.b=e},
dYu:function dYu(){},
dYO:function dYO(){},
dYp:function dYp(d,e){this.a=d
this.b=e},
dYq:function dYq(d,e){this.a=d
this.b=e},
dYv:function dYv(d,e,f){this.a=d
this.b=e
this.c=f},
dYk:function dYk(){},
dYl:function dYl(){},
dYm:function dYm(d){this.a=d},
dYn:function dYn(d,e){this.a=d
this.b=e},
dYo:function dYo(d,e,f){this.a=d
this.b=e
this.c=f},
dYw:function dYw(){},
dYx:function dYx(d,e){this.a=d
this.b=e},
dYy:function dYy(d){this.a=d},
dYt:function dYt(d,e){this.a=d
this.b=e},
dYs:function dYs(d){this.a=d},
dYj:function dYj(d,e,f){this.a=d
this.b=e
this.c=f},
dYH:function dYH(d){this.a=d},
dYG:function dYG(d){this.a=d},
dYI:function dYI(d){this.a=d},
dYF:function dYF(d){this.a=d},
dYD:function dYD(d){this.a=d},
dYE:function dYE(d){this.a=d},
dYC:function dYC(d){this.a=d},
dYz:function dYz(d){this.a=d},
dYB:function dYB(d){this.a=d},
dYJ:function dYJ(d,e){this.a=d
this.b=e},
dYK:function dYK(d,e){this.a=d
this.b=e},
dYL:function dYL(d){this.a=d},
dYA:function dYA(d){this.a=d},
dYM:function dYM(d,e){this.a=d
this.b=e},
bgD:function bgD(d,e){this.b=d
this.a=e},
d0z:function d0z(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aPQ:function aPQ(){},
bDn:function bDn(){},
icC(){return new C.P4(null)},
Se(d,e,f,g,h){return new C.byU(d,e,f,g,h)},
bxe(d,e,f){return A.h.D((d-e)/(f-e),0,1)},
hsJ(d,e){var w=d*0.23
return(d-(3*w+2*d*0.1+w*0.3))/2+e*(w+d*0.1)},
iFl(){return B.iO("construction","")},
P4:function P4(d){this.a=d},
LX:function LX(d,e){this.a=d
this.b=e},
BA:function BA(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aHf:function aHf(d){var _=this
_.d=null
_.e=d
_.f=0
_.c=_.a=null},
e3M:function e3M(d,e){this.a=d
this.b=e},
e3L:function e3L(d){this.a=d},
e3O:function e3O(d,e){this.a=d
this.b=e},
e3N:function e3N(d){this.a=d},
byU:function byU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fG3:function fG3(){},
fG4:function fG4(){},
fG5:function fG5(){},
fG6:function fG6(){},
fG7:function fG7(){},
fG8:function fG8(){},
fG9:function fG9(){},
fGa:function fGa(){},
fGb:function fGb(){},
bxf:function bxf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
fkM:function fkM(d){this.a=d},
fkL:function fkL(d,e){this.a=d
this.b=e},
fkJ:function fkJ(d){this.a=d},
fkN:function fkN(d){this.a=d},
fkK:function fkK(d,e){this.a=d
this.b=e},
ahQ:function ahQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agD:function agD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
S7:function S7(d,e,f,g,h,i,j,k,l,m){var _=this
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
byf:function byf(d,e){this.b=d
this.a=e},
bxN:function bxN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bfh:function bfh(d,e){this.b=d
this.a=e},
aLI:function aLI(d,e){this.c=d
this.a=e},
aLJ:function aLJ(d,e,f){var _=this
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
fks:function fks(d){this.a=d},
fkr:function fkr(d){this.a=d},
fkh:function fkh(d){this.a=d},
fki:function fki(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fkj:function fkj(d){this.a=d},
fkg:function fkg(d,e){this.a=d
this.b=e},
fkk:function fkk(d){this.a=d},
fkq:function fkq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkp:function fkp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkn:function fkn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkm:function fkm(d,e,f){this.a=d
this.b=e
this.c=f},
fko:function fko(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fkl:function fkl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fkA:function fkA(d){this.a=d},
fkz:function fkz(d){this.a=d},
fkB:function fkB(d,e){this.a=d
this.b=e},
fkC:function fkC(d,e){this.a=d
this.b=e},
fkD:function fkD(d,e){this.a=d
this.b=e},
fky:function fky(d,e,f){this.a=d
this.b=e
this.c=f},
fkE:function fkE(d,e,f){this.a=d
this.b=e
this.c=f},
fkx:function fkx(d){this.a=d},
fkt:function fkt(d){this.a=d},
fkF:function fkF(d){this.a=d},
fkG:function fkG(d){this.a=d},
fkw:function fkw(d,e){this.a=d
this.b=e},
fkH:function fkH(d,e){this.a=d
this.b=e},
fkv:function fkv(d,e){this.a=d
this.b=e},
fkI:function fkI(d,e){this.a=d
this.b=e},
fku:function fku(d,e){this.a=d
this.b=e},
fke:function fke(){},
fkf:function fkf(){},
bwR:function bwR(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bwf:function bwf(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bfW:function bfW(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bwh:function bwh(d,e,f){this.b=d
this.c=e
this.a=f},
bAn:function bAn(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
aRx:function aRx(){},
hT0(d,e,f){var w=Math.max(40,Math.abs(e.a-d.a)*0.5),v=d.a3(0,new B.m(w,0)),u=e.aH(0,new B.m(w,0)),t=1-f,s=3*t
return d.aI(0,t*t*t).a3(0,v.aI(0,s*t*f)).a3(0,u.aI(0,s*f*f)).a3(0,e.aI(0,f*f*f))},
bmH(d,e,f,g,h,i){return $.imI.bY(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.dxJ(d,e,f,i,g,h))},
a2Y:function a2Y(d,e){this.a=d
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
DF:function DF(d,e){this.a=d
this.b=e},
a0Q:function a0Q(d,e){this.a=d
this.b=e},
ahD:function ahD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3a:function a3a(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
DQ:function DQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aer:function aer(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aeJ:function aeJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
agH:function agH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmF:function bmF(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
dxN:function dxN(d){this.a=d},
dxO:function dxO(d){this.a=d},
dxK:function dxK(d,e){this.a=d
this.b=e},
dxL:function dxL(d){this.a=d},
dxM:function dxM(d){this.a=d},
dxP:function dxP(d){this.a=d},
dxQ:function dxQ(d){this.a=d},
dxR:function dxR(d){this.a=d},
dxS:function dxS(d){this.a=d},
dxT:function dxT(d){this.a=d},
dxU:function dxU(d){this.a=d},
dxV:function dxV(d){this.a=d},
dxW:function dxW(d){this.a=d},
dxX:function dxX(d){this.a=d},
Hj:function Hj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Yd:function Yd(d){this.a=d},
aIw:function aIw(d,e,f,g,h,i,j){var _=this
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
_.bz$=i
_.ab$=j
_.c=_.a=null},
eHb:function eHb(d){this.a=d},
eH0:function eH0(d){this.a=d},
eH2:function eH2(){},
eH3:function eH3(){},
eH6:function eH6(){},
eH7:function eH7(d,e,f){this.a=d
this.b=e
this.c=f},
eH8:function eH8(d){this.a=d},
eH9:function eH9(d){this.a=d},
eH4:function eH4(){},
eH5:function eH5(d){this.a=d},
eHB:function eHB(d){this.a=d},
eHa:function eHa(){},
eGX:function eGX(d){this.a=d},
eHd:function eHd(d){this.a=d},
eHc:function eHc(d){this.a=d},
eHf:function eHf(){},
eHe:function eHe(d,e){this.a=d
this.b=e},
eH_:function eH_(){},
eGY:function eGY(d){this.a=d},
eGZ:function eGZ(d){this.a=d},
eHz:function eHz(d){this.a=d},
eHy:function eHy(d){this.a=d},
eHA:function eHA(d){this.a=d},
eHp:function eHp(d,e){this.a=d
this.b=e},
eHx:function eHx(d){this.a=d},
eHv:function eHv(d){this.a=d},
eHw:function eHw(d){this.a=d},
eHu:function eHu(d){this.a=d},
eHt:function eHt(d){this.a=d},
eHq:function eHq(d){this.a=d},
eHr:function eHr(d){this.a=d},
eHs:function eHs(d){this.a=d},
eH1:function eH1(){},
eHl:function eHl(d){this.a=d},
eHm:function eHm(d){this.a=d},
eHk:function eHk(d){this.a=d},
eHn:function eHn(d){this.a=d},
eHj:function eHj(d){this.a=d},
eHo:function eHo(d){this.a=d},
eHi:function eHi(d){this.a=d},
eHh:function eHh(d){this.a=d},
eHg:function eHg(d,e){this.a=d
this.b=e},
bmG:function bmG(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
dxJ:function dxJ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQF:function aQF(){},
hZ2(d,e,f){var w,v,u=f.b
if(!(u===1&&f.d===0&&d.a<e.a))w=u===0&&f.d===1&&e.a<d.a
else w=!0
v=w?10:34+d.aH(0,e).gcD()*0.1
return new B.m((d.a+e.a)/2,Math.max(d.b,e.b)+v)},
hCB(){var w=B.a([],x.bz),v=B.a([],x.bL),u=B.a([],x.fQ)
return new C.a78(w,v,u,A.cX,B.S(x.N,x.y))},
i6b(d,e,f){var w=d.c,v=e===0?-1:1
return new B.m(w*f.a+v*C.hCC(d),d.d*f.b)},
hCC(d){return 42+(D.mQ.am(0,d.b)?(d.ch-1)*38:0)},
iqU(d){var w,v,u,t,s
if(d.B(0,$.hOB))return $.i1a()
w=B.a([],x.n)
for(v=d.a,u=d.b,t=12;t<v;t+=24)for(s=12;s<u;s+=24){w.push(t)
w.push(s)}$.hOB=d
return $.iqV=new Float32Array(B.cd(w))},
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
ad5:function ad5(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aed:function aed(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a78:function a78(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.d=_.c=0
_.e=null
_.f=f
_.r=g
_.x=_.w=0
_.y=h},
bU1:function bU1(){},
bUc:function bUc(d){this.a=d},
bU7:function bU7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUd:function bUd(d){this.a=d},
bUe:function bUe(d){this.a=d},
bUg:function bUg(d){this.a=d},
bUh:function bUh(d){this.a=d},
bUf:function bUf(d){this.a=d},
bUi:function bUi(d,e,f){this.a=d
this.b=e
this.c=f},
bUj:function bUj(d){this.a=d},
bU3:function bU3(d){this.a=d},
bU4:function bU4(d){this.a=d},
bU2:function bU2(d){this.a=d},
bU5:function bU5(d,e,f){this.a=d
this.b=e
this.c=f},
bU6:function bU6(d){this.a=d},
bU0:function bU0(d){this.a=d},
bUk:function bUk(d,e){this.a=d
this.b=e},
bU8:function bU8(d,e){this.a=d
this.b=e},
bUb:function bUb(d){this.a=d},
bUa:function bUa(d){this.a=d},
bU9:function bU9(d){this.a=d},
alR:function alR(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
bOl:function bOl(){},
bOm:function bOm(){},
bOk:function bOk(){},
nm:function nm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cyL:function cyL(d){this.a=d},
iLV(d3,d4,d5,d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null,c7=d4.fx>0&&!d4.x,c8=new C.hbf(),c9=new C.hbh(),d0=new C.hbi(),d1=new C.hbg(),d2=d4.b
switch(d2){case"fridge":w=d0.$4(-16,-28,32,54)
d3.aq(w,d1.$3(new B.a5(w.a,w.b,w.c,w.d),A.cm,A.bQ))
d3.ag(D.eJa,D.eG6,c9.$2(A.e0,1.4))
d3.ag(D.eFM,D.eFK,c9.$2(A.bx,2.4))
d3.ag(D.eFN,U.aPj,c9.$2(A.bx,2.4))
if(c7){d2=c8.$1(A.fE.j(0.5))
d2.y=A.Ig
d3.P(D.eFs,14,d2)
for(d2=d5*0.6,v=0;v<3;++v){u=A.h.F(d2+v/3,1)
d6.$5(d3,"\u2744",new B.m(-12+v*9,4+u*16),A.c.j(1-u),9)}}return!0
case"washer":d3.aq(d0.$4(-22,-26,44,50),d1.$3(D.aVD,A.aT,A.cG))
d3.P(A.cO,16,c8.$1(A.bx))
d3.P(A.cO,13,c8.$1(c7?A.aH.j(0.85):A.a_))
if(c7){d2=d3.c
J.bs(d2.save())
d2.translate(0,4)
d3.jB(0,d4.y*0.6)
for(v=0;v<3;++v){t=v*2.09
d3.ag(A.J,new B.m(Math.cos(t)*11,Math.sin(t)*11),c9.$2(A.ab,3))}d2.restore()
for(d2=d5*0.8,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.P(new B.m(Math.sin(v*2+d5)*9,4-u*12),1.6+u*2,c8.$1(A.c.j(0.8*(1-u))))}}d3.P(D.eJ2,2.4,c8.$1(c7?A.bk:A.ao))
d3.P(D.aPW,2.4,c8.$1(A.ao))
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
d3.ae(d2,c8.$1(A.aD.j(0.7)))}d3.ae(s,c9.$2(A.ab,1.6))
d2=d3.c
J.bs(d2.save())
d2.translate(0,10)
d3.jB(0,d4.y)
d3.ag(D.abb,D.aPG,c9.$2(A.bP,3))
d2.restore()
if(c7)for(d2=d5*9,t=d5*1.6,v=0;v<3;++v)d3.P(new B.m(Math.sin(d2+v*2)*9,-10-A.h.F(t+v*0.33,1)*12),2.4,c8.$1(A.f1))
return!0
case"drone":d3.aq(d0.$5(-10,-4,20,10,4),c8.$1(A.aM))
d3.P(A.hu,3,c8.$1(c7?A.bk:A.ao))
r=c7?-3+Math.sin(d5*4)*2:4
for(d2=d3.c,t=-4+r,q=-6+r,p=0;p<2;++p){o=F.Uy[p]
d3.ag(new B.m(o*0.4,1),new B.m(o,t),c9.$2(A.bx,3))
J.bs(d2.save())
d2.translate(o,q)
d3.ag(D.eIU,D.eFR,c9.$2(A.c.j(c7?0.35:0.9),3))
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
d3.ae(w,d1.$3(D.fwo,A.aQ,A.df))
d3.aF(D.fvu,c8.$1(A.d1))
d2=d3.c
J.bs(d2.save())
d2.translate(18,-5)
d3.jB(0,d4.y*2)
d3.ag(A.J,D.eFY,c9.$2(A.bP,2.4))
d3.ag(A.ab6,D.eFX,c9.$2(A.i2,1))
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
d3.ae(d2,c8.$1(A.bO.j(0.35*v)))}d3.aq(d0.$5(-26,-6,30,12,3),d1.$3(D.fwu,A.bl,A.cu))
n=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
n.E(new B.b0(4,-6))
n.E(new B.aq(18,-12))
n.E(new B.aq(18,12))
n.E(new B.aq(4,6))
n.E(new B.bA())
d3.ae(n,c8.$1(A.cU))
d3.P(D.eG2,7,c8.$1(c7?A.c:A.d1))
return!0
case"neon":d3.aq(d0.$5(-30,-14,60,28,6),c8.$1(M.nl))
if(c7)m=d4.ax>0.5||A.n.F(A.h.bb(d5*17),3)!==0
else m=!1
l=m?A.c8:D.bwN
if(m){d2=d0.$5(-28,-12,56,24,6)
t=c8.$1(A.c8.j(0.35))
t.y=A.nq
d3.aq(d2,t)}d3.aq(d0.$5(-27,-11,54,22,5),c9.$2(l,2.2))
d6.$5(d3,"OPEN",D.eJg,l,17)
return!0
case"microwave":d3.aq(d0.$4(-30,-18,60,38),d1.$3(D.fwB,A.bP,A.bl))
d2=d0.$5(-26,-14,38,30,3)
d3.aq(d2,c8.$1(c7?A.bO.j(0.75):A.ay))
if(c7){d2=d3.c
J.bs(d2.save())
d2.translate(-7,8)
d3.jB(0,d4.y*0.5)
d3.c5(B.c1(A.J,7,22),c8.$1(A.df))
d2.restore()}d3.aq(d0.$5(15,-14,12,12,2),c8.$1(M.nl))
if(c7)d6.$5(d3,"0:"+A.a.b_(A.n.v(59-A.n.F(A.h.bb(d5),60)),2,"0"),D.eG3,A.bf,6.5)
d3.P(D.eGh,4,c8.$1(A.d1))
return!0
case"doorbell":d3.aq(d0.$5(-16,-26,32,52,8),c8.$1(A.bo))
d3.P(A.KQ,10,c8.$1(c7?A.bw:A.bx))
d2=d3.c
J.bs(d2.save())
d2.translate(0,-8)
d3.jB(0,c7?Math.sin(d5*16)*0.45:0)
d6.$5(d3,"\ud83d\udd14",D.eJZ,A.c,16)
d2.restore()
d3.P(A.ky,6,c8.$1(A.dj))
d3.P(A.ky,6,c9.$2(A.c,1.6))
if(c7)for(d2=d5*14,v=1;v<=2;++v)d3.cT(B.c0(A.KQ,14+v*6+A.h.F(d2,6)),-0.9,1.8,!1,c9.$2(A.bw.j(0.9-v*0.3),1.8))
return!0
case"camera":d3.ag(D.eJf,D.eJS,c9.$2(A.bx,4))
d2=d3.c
J.bs(d2.save())
d3.jB(0,c7?Math.sin(d5*0.9)*0.18:0)
d3.aq(d0.$5(-24,-14,46,22,5),d1.$3(D.fwp,A.bP,A.ao))
d3.P(D.aPn,8,c8.$1(A.ay))
d3.P(D.aPn,4.5,c8.$1(c7?A.aH:A.cu))
d3.P(D.eJd,2.2,c8.$1(c7&&A.n.F(A.h.bb(d5*1.6),2)===0?A.aD:A.kL))
d2.restore()
if(c7)d6.$5(d3,"REC",D.eJn,A.aD,9)
return!0
case"console":d3.aq(d0.$5(-28,-22,56,44,8),d1.$3(D.fwx,A.i4,A.fB))
d3.aq(d0.$5(-20,-17,40,22,3),c8.$1(A.e_))
if(c7){d2=d5*2.3
d3.P(new B.m(Math.sin(d2)*14,-6+Math.cos(d5*3.1)*6),2.6,c8.$1(A.c))
t=-9+Math.sin(d2+0.4)*6
d3.aF(new B.a5(-18,t,-15.6,t+8),c8.$1(A.bf))
d2=-9+Math.sin(d2-0.4)*6
d3.aF(new B.a5(15.6,d2,18,d2+8),c8.$1(A.c8))}d3.P(D.eJ8,4,c8.$1(A.bc))
d3.P(D.eFZ,2.4,c8.$1(A.aD))
d3.P(D.eGf,2.4,c8.$1(A.bk))
return!0
case"heartmon":d3.aq(d0.$5(-30,-22,60,44,6),c8.$1(A.ay))
d3.aq(d0.$5(-26,-18,52,28,3),c8.$1(A.e_))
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
d6.$5(d3,"72",D.eG_,A.hL,11)
d2=d5*9
d6.$5(d3,"\u2665",D.eJs,A.hL.j((Math.sin(d2)+1.4)/2.4),9+Math.sin(d2)*1.2)}d3.P(D.eJi,3,c8.$1(c7?A.bk:A.bx))
return!0
case"aquarium":d2=d0.$5(-26,-20,52,40,4)
d3.aq(d2,c8.$1(A.cJ.j(c7?0.5:0.3)))
d3.aq(d0.$5(-26,-20,52,40,4),c9.$2(A.ab,1.6))
d3.aF(D.fwr,c8.$1(F.wX))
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
d3.P(D.eH1,1.2,c8.$1(A.v))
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
d3.ae(g,d1.$3(D.fx2,A.c,A.bD))
d3.aF(D.fwZ,c8.$1(c7?A.eL:A.bx))
q=new B.aK(d2,A.ak,c6,c6,B.a([],t))
q.E(new B.b0(-7,-22))
q.E(new B.aq(0,-29))
q.E(new B.aq(7,-22))
q.E(new B.bA())
d3.ae(q,c8.$1(A.eF))
if(c7){f=Math.sin(d4.y*0.3)
d2=new B.aK(d2,A.ak,c6,c6,B.a([],t))
d2.E(new B.b0(0,-19))
t=f*34
d2.E(new B.aq(t,-26))
d2.E(new B.aq(t,-12))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.eL.j(0.45)))
d2=c8.$1(A.eL.j(0.35))
d2.y=A.Ig
d3.P(D.eFt,14,d2)}return!0
case"discoball":d3.ag(D.eFv,V.aPe,c9.$2(A.d1,1.4))
d3.P(A.J,16,d1.$3(D.fwa,A.aT,A.ao))
for(v=0;v<8;++v){d2=-12+v*3.4
d3.ag(new B.m(-16,d2),new B.m(16,d2),c9.$2(A.dJ,0.7))}for(v=0;v<5;++v){f=d4.y*0.5+v*1.26
d3.ag(new B.m(Math.cos(f)*16*0.3,Math.sin(f)*16*0.3),new B.m(Math.cos(f)*16,0),c9.$2(A.dJ,0.7))}if(c7)for(d2=d5*2,t=d5*9,v=0;v<10;++v){f=d2+v*0.63
e=22+A.n.F(v,3)*6
d3.P(new B.m(Math.cos(f)*e,Math.sin(f)*e*0.8),1.8,c8.$1(D.dvT[A.n.F(v,4)].j(0.5+0.5*Math.sin(t+v))))}return!0
case"robot":d3.aq(d0.$5(-14,-4,28,24,5),d1.$3(D.fw7,A.cG,A.ao))
d3.aq(d0.$5(-12,-26,24,20,5),d1.$3(D.fw_,A.bo,A.bQ))
d3.ag(H.aPg,D.eFx,c9.$2(A.bx,1.6))
d3.P(D.eFy,2.2,c8.$1(c7?A.aD:A.bx))
d=c7&&A.h.F(d5*0.8,1)>0.08
for(p=0;p<2;++p){o=F.a8r[p]
if(c7)d2=d?A.be:A.ex
else d2=A.cu
d3.P(new B.m(o,-17),3.2,c8.$1(d2))}d2=d3.c
J.bs(d2.save())
d2.translate(14,0)
d3.jB(0,c7?-0.6+Math.sin(d5*5)*0.6:0.3)
d3.ag(A.J,D.ab1,c9.$2(A.bQ,4))
d2.restore()
d3.ag(D.eJ0,D.eJl,c9.$2(A.bQ,4))
d3.aF(D.fwY,c8.$1(c7?A.be.j(0.7):A.aM))
return!0
case"toaster":a0=c7?Math.min(1,d4.ax/3):0
for(d2=-4-a0*14,p=0;p<2;++p){t=d0.$5(D.aFR[p]+1,d2,10,14,2)
q=B.ap(A.bO,A.df,a0)
q.toString
d3.aq(t,c8.$1(q))}d3.aq(d0.$5(-24,-6,48,26,8),d1.$3(D.fwq,A.bP,A.bl))
for(p=0;p<2;++p){o=D.aFR[p]
d2=d0.$5(o,-5,12,5,2)
d3.aq(d2,c8.$1(c7?A.fQ:A.ay))
if(c7){d2=d0.$5(o,-5,12,5,2)
t=c8.$1(A.cY.j(0.5))
t.y=O.p4
d3.aq(d2,t)}}d3.ag(D.eGp,D.eGK,c9.$2(A.ay,3))
return!0
case"ledstrip":d3.aq(d0.$5(-34,-4,68,10,4),c8.$1(A.cu))
for(d2=d5*90,v=0;v<9;++v){a1=A.h.F(d2+v*40,360)
l=c7?new Aw.pM(1,a1,0.8,1).jq():A.cU
if(c7){t=c8.$1(l.j(0.45))
t.y=O.p4
d3.P(new B.m(-30+v*7.5,1),7,t)}d3.P(new B.m(-30+v*7.5,1),2.6,c8.$1(l))}d3.aq(d0.$5(-40,-2,6,6,1),c8.$1(A.d1))
return!0
case"pump":d3.aq(d0.$5(-16,-2,32,22,6),d1.$3(D.fwg,A.cJ,A.H9))
d3.P(D.eJv,8,c8.$1(A.tv))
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
if(c7){for(d2=d5*0.9,v=0;v<5;++v)d3.P(new B.m(26,6-A.h.F(d2+v*0.2,1)*26),2.2,c8.$1(A.hp))
d3.P(D.eHG,3.2,c8.$1(A.hp.j(0.7)))}return!0
case"hairdryer":d2=d3.c
J.bs(d2.save())
d3.jB(0,-0.15)
d3.aq(d0.$5(-26,-14,40,22,10),d1.$3(D.fws,A.i0,A.v3))
d3.aq(d0.$5(14,-10,12,14,3),c8.$1(A.cu))
d3.aq(d0.$5(-10,6,12,22,4),c8.$1(A.cU))
d2.restore()
if(c7){for(d2=d5*3,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
t=u*18
q=-10+v*5
d3.ag(new B.m(24+t,q),new B.m(32+t,q),c9.$2(A.c.j(1-u),1.8))}d2=c8.$1(A.cY.j(0.4))
d2.y=O.p4
d3.P(D.eGg,8,d2)}return!0
case"headphones":d3.cT(B.c1(A.dQ,44,44),3.141592653589793,3.141592653589793,!1,c9.$2(A.bx,4))
for(d2=d5*12,p=0;p<2;++p){o=F.Ux[p]
t=o-7
d3.aq(d0.$5(t,0,14,20,6),d1.$3(new B.a5(t,0,t+14,20),A.bj,A.ne))
if(c7)for(t=o<0,v=1;v<=2;++v){q=B.c0(new B.m(o,10),10+v*5+A.h.F(d2,5))
h=t?2.2:-0.9
d3.cT(q,h,1.6,!1,c9.$2(A.eQ.j(0.9-v*0.3),1.6))}}if(c7)d6.$5(d3,"\u266a",new B.m(-4,-8-A.h.F(d5*14,8)),A.kF,12)
return!0
case"smartwatch":d3.aq(d0.$5(-8,-30,16,14,3),c8.$1(A.cu))
d3.aq(d0.$5(-8,14,16,14,3),c8.$1(A.cu))
d3.aq(d0.$5(-14,-17,28,32,8),d1.$3(D.fw4,A.d1,A.cU))
d3.aq(d0.$5(-11,-14,22,26,6),c8.$1(A.e_))
if(c7){a2=new B.W(Date.now(),0,!1)
d6.$5(d3,A.a.b_(A.n.v(B.d_(a2)),2,"0")+":"+A.a.b_(A.n.v(B.fA(a2)),2,"0"),D.eFE,A.bf,9.5)
j=(Math.sin(d5*9)+1)/2
d2=B.ap(A.GR,A.hL,j)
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
K.MW(d3,D.fDx,d5,!1,c6,c6)
d2.restore()}else d3.aq(a3,c8.$1(D.x3))
return!0
case"buck":a4=d0.$5(-26,-22,52,42,5)
d3.aq(a4,d1.$3(new B.a5(a4.a,a4.b,a4.c,a4.d),A.dV,A.di))
d3.aq(a4,c9.$2(A.aS,1.2))
d3.P(D.aPP,9,c8.$1(A.ay))
d3.P(D.aPP,6,c9.$2(A.df,2))
d3.aq(d0.$5(4,-2,14,10,2),c8.$1(A.ay))
d3.aq(d0.$5(-22,-19,44,12,2),c8.$1(A.e_))
d2=A.h.a1(d4.db,1)
t=A.h.a1(c7?d4.dx:d4.e,1)
q=c7?A.bf:A.ao
d6.$5(d3,d2+"\u2192"+t+"V",D.eHR,q,8.2)
d3.P(D.eG7,2.4,c8.$1(c7?A.bk:A.aM))
d6.$5(d3,"IN",D.eJm,A.ab,6)
d6.$5(d3,"OUT",D.eHw,A.ab,6)
return!0
case"regulator":a5=c7?A.h.D(d4.cy*Math.abs(d4.fr)/2.5,0,1):0
d2=d0.$5(-14,-26,28,22,3)
t=B.ap(A.bQ,A.aD,a5)
t.toString
d3.aq(d2,c8.$1(t))
d3.P(H.ab_,3,c8.$1(A.aM))
d3.aq(d0.$5(-12,-4,24,18,3),d1.$3(D.fw0,A.cU,A.iq))
d6.$5(d3,"7805",D.abb,A.ab,8)
for(p=0;p<3;++p){d2=D.dD7[p]-1
d3.aF(new B.a5(d2,14,d2+2,22),c8.$1(A.dW))}if(a5>0.2)for(d2=d5*0.9,v=0;v<3;++v){u=A.h.F(d2+v*0.33,1)
d3.P(new B.m(-6+v*6,-28-u*12),2+u*2,c8.$1(A.c.j(0.5*(1-u))))}d6.$5(d3,"5V",D.eJV,A.br,9)
return!0
case"diode":d3.ag(D.aPU,D.aPA,c9.$2(A.dW,2.4))
d3.aq(d0.$5(-14,-7,28,14,6),c8.$1(A.as.j(0.85)))
d3.aF(D.fvI,c8.$1(A.br))
if(c7){d2=d0.$5(-14,-7,28,14,6)
t=c8.$1(A.eL.j(0.4))
t.y=A.lf
d3.aq(d2,t)}d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(-8,-4))
d2.E(new B.aq(-8,4))
d2.E(new B.aq(-1,0))
d2.E(new B.bA())
d3.ae(d2,c8.$1(A.bc))
d6.$5(d3,"one way",D.eJb,A.aE,8)
return!0
case"ldr":d3.ag(D.aPU,D.abb,c9.$2(A.dW,2.4))
d3.ag(D.aPG,D.aPA,c9.$2(A.dW,2.4))
d3.P(A.J,12,c8.$1(A.df))
d3.P(A.J,12,c9.$2(A.tB,1.6))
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
d2=B.ap(A.bx,A.eL,d4.f)
d2.toString
d6.$5(d3,"\u2600",new B.m(-6,-26),d2,14)
d6.$5(d3,""+A.h.S(20+980*(1-d4.f))+"\u03a9",D.eJ1,A.ab,8.5)
return!0
case"lgtv":case"sonytv":case"appletv":case"bangtv":switch(d2){case"lgtv":t=A.eE
break
case"sonytv":t=A.tl
break
case"appletv":t=A.dW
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
K.hbv(d3,new B.av(a3.c-t,a3.d-q),d4.at,d5,d4.ax,-1,c6,c6)
h.restore()
d3.P(D.eGN,1.6,c8.$1(A.bf))}else{d3.aq(a3,c8.$1(D.x3))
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
d3.ae(K.hUM(),c8.$1(A.cy))
d2.restore()}else{switch(d2){case"lgtv":d2=F.aVd
break
case"sonytv":d2=F.aV1
break
default:d2=F.aV3
break}a8=B.h2(c6,A.cK,c6,c6,c6,B.cX(c6,c6,c6,c6,c6,c6,c6,c6,c6,B.l(c6,c6,d2.b,c6,c6,c6,c6,c6,c6,c6,c6,3.6,c6,c6,A.C,c6,1,!0,c6,0.25,c6,c6,c6,c6,c6,c6),d2.a),A.a8,A.ca,c6,A.e7,A.cb)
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
K.MW(d3,new B.av(a3.c-q,a3.d-h),d5,!1,c6,c6)
t.restore()}else d3.aq(a3,c8.$1(D.x3))
if(b0){t=a3.b
q=a3.d
d3.ag(new B.m(0,t),new B.m(0,q),c9.$2(A.v.j(c7?0.45:0.7),0.9))}if(d2==="iphonefold"||d2==="huawei")d3.aq(d0.$5(-4,a3.b+1.2,8,2.6,1.3),c8.$1(A.v))
else{d2=b0?b1/2-7:0
d3.P(new B.m(d2,a3.b+3),1.3,c8.$1(A.v))}return!0
case"ereader":d3.aq(d0.$5(-17,-28,34,52,4),c8.$1(A.cU))
d3.aq(d0.$5(-14.5,-25.5,29,45,2),c8.$1(A.bP))
if(c7){d6.$5(d3,"NGMY",D.eK1,A.ay,9)
for(v=0;v<9;++v){d2=-9+v*3.6
t=A.n.F(v,4)===3?14:22
d3.aF(new B.a5(-11,d2,-11+t,d2+1.4),c8.$1(A.bl))}d3.P(A.aaY,1.6,c8.$1(A.ay))}return!0
case"laptop":d3.aq(d0.$5(-30,-28,60,42,4),d1.$3(D.fwC,A.cG,A.bl))
b8=d0.$5(-27,-25,54,34,2)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(b8),$.n1(),!0)
t=b8.a
q=b8.b
d2.translate(t,q)
K.MW(d3,new B.av(b8.c-t,b8.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(b8,c8.$1(D.x3))
d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(-38,16))
d2.E(new B.aq(38,16))
d2.E(new B.aq(34,21))
d2.E(new B.aq(-34,21))
d2.E(new B.bA())
d3.ae(d2,c8.$1(D.alc))
d3.aq(d0.$5(-7,16,14,2,1),c8.$1(A.bl))
return!0
case"imac":d3.aq(d0.$5(-32,-28,64,46,5),d1.$3(D.fwG,A.cm,A.cG))
b9=d0.$5(-29,-25,58,33,2)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(b9),$.n1(),!0)
t=b9.a
q=b9.b
d2.translate(t,q)
K.MW(d3,new B.av(b9.c-t,b9.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(b9,c8.$1(D.x3))
d3.P(D.eFg,2,c8.$1(A.bQ))
d2=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,18))
d2.E(new B.aq(6,18))
d2.E(new B.aq(10,26))
d2.E(new B.aq(-10,26))
d2.E(new B.bA())
d3.ae(d2,c8.$1(D.alc))
return!0
case"monitor":d3.aq(d0.$5(-34,-28,68,40,3),c8.$1(A.eE))
c0=d0.$5(-32,-26,64,36,2)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(c0),$.n1(),!0)
t=c0.a
q=c0.b
d2.translate(t,q)
K.MW(d3,new B.av(c0.c-t,c0.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(c0,c8.$1(D.x3))
d3.aF(D.fwN,c8.$1(A.bl))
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
K.MW(d3,new B.av(c1.c-t,c1.d-q),d5,!1,c6,c6)
d2.restore()}d3.aq(d0.$5(-26,-4,52,24,6),d1.$3(D.fwt,A.hZ,A.d1))
d3.P(D.aPl,7,c8.$1(A.ay))
d3.P(D.aPl,4,c8.$1(c7?A.eL:A.cu))
for(v=0;v<4;++v){d2=-20+v*4
d3.ag(new B.m(d2,2),new B.m(d2,14),c9.$2(A.dJ,1))}return!0
case"carscreen":d3.aq(d0.$5(-34,-10,68,32,12),c8.$1(A.ay))
c2=d0.$5(-30,-20,60,28,8)
d3.aq(c2,c8.$1(M.nl))
d3.aq(c2,c9.$2(A.bx,1.2))
if(c7){c3=new B.aK($.U().r,A.ak,c6,c6,B.a([],x.v))
c3.E(new B.b0(-26,4))
c3.E(new B.co(-10,-14+Math.sin(d5)*3,6,-6))
c3.E(new B.aq(22,-16))
d3.ae(c3,c9.$2(A.aH,2.2))
d2=A.h.F(d5*6,48)
d3.P(new B.m(-26+d2,4-d2*0.1),2.4,c8.$1(A.bf))
d6.$5(d3,""+(88+A.n.F(A.h.bb(d5*2),5)),H.aPF,A.c,10)
d6.$5(d3,"km/h",D.eHE,A.aE,5)}return!0
case"vision":c4=d0.$5(-32,-14,64,28,13)
d3.aq(c4,d1.$3(new B.a5(c4.a,c4.b,c4.c,c4.d),A.d1,A.cU))
c5=d0.$5(-29,-11,58,22,10)
if(c7){d2=d3.c
J.bs(d2.save())
d2.clipRRect(B.nq(c5),$.n1(),!0)
t=c5.a
q=c5.b
d2.translate(t,q)
K.MW(d3,new B.av(c5.c-t,c5.d-q),d5,!1,c6,c6)
d2.restore()
d2=c8.$1(A.bj.j(0.2))
d2.y=A.nq
d3.P(A.J,26,d2)}else d3.aq(c5,c8.$1(A.a_))
d3.ag(D.eJC,D.eJH,c9.$2(A.bl,4))
d3.ag(D.eGP,D.eH4,c9.$2(A.bl,4))
return!0}return!1},
hbf:function hbf(){},
hbh:function hbh(){},
hbi:function hbi(){},
hbg:function hbg(){},
hBr(d,e,f,g){return new C.alP(d,g,f,e)},
H3(d,e,f){return new C.bgm(d,e,f)},
alP:function alP(d,e,f,g){var _=this
_.c=d
_.d=e
_.w=f
_.a=g},
alQ:function alQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.bz$=m
_.ab$=n
_.c=_.a=null},
bNY:function bNY(d,e){this.a=d
this.b=e},
bNZ:function bNZ(d){this.a=d},
bNX:function bNX(d){this.a=d},
bO_:function bO_(){},
bO0:function bO0(d){this.a=d},
bO1:function bO1(d,e,f){this.a=d
this.b=e
this.c=f},
bNW:function bNW(d,e){this.a=d
this.b=e},
bNT:function bNT(d,e){this.a=d
this.b=e},
bNU:function bNU(d,e,f){this.a=d
this.b=e
this.c=f},
bNN:function bNN(d,e){this.a=d
this.b=e},
bNO:function bNO(){},
bNV:function bNV(d,e,f){this.a=d
this.b=e
this.c=f},
bNS:function bNS(d,e){this.a=d
this.b=e},
bNP:function bNP(d,e){this.a=d
this.b=e},
bNQ:function bNQ(d,e){this.a=d
this.b=e},
bNR:function bNR(d){this.a=d},
bOh:function bOh(d){this.a=d},
bOi:function bOi(){},
bNn:function bNn(){},
bOj:function bOj(d,e){this.a=d
this.b=e},
bOg:function bOg(d,e){this.a=d
this.b=e},
bOb:function bOb(d){this.a=d},
bO8:function bO8(d,e,f){this.a=d
this.b=e
this.c=f},
bO9:function bO9(d,e){this.a=d
this.b=e},
bOc:function bOc(d){this.a=d},
bO6:function bO6(d,e){this.a=d
this.b=e},
bO7:function bO7(d,e){this.a=d
this.b=e},
bOa:function bOa(d){this.a=d},
bOd:function bOd(d){this.a=d},
bO3:function bO3(d,e){this.a=d
this.b=e},
bO4:function bO4(d,e){this.a=d
this.b=e},
bO5:function bO5(d,e){this.a=d
this.b=e},
bOe:function bOe(d){this.a=d},
bO2:function bO2(d){this.a=d},
bOf:function bOf(d){this.a=d},
bNo:function bNo(d,e){this.a=d
this.b=e},
bNK:function bNK(d,e){this.a=d
this.b=e},
bNM:function bNM(d,e){this.a=d
this.b=e},
bNL:function bNL(d,e){this.a=d
this.b=e},
bNJ:function bNJ(){},
bNv:function bNv(d){this.a=d},
bNu:function bNu(d){this.a=d},
bNw:function bNw(d,e){this.a=d
this.b=e},
bNx:function bNx(d){this.a=d},
bNt:function bNt(d){this.a=d},
bNB:function bNB(d,e,f){this.a=d
this.b=e
this.c=f},
bNs:function bNs(d,e){this.a=d
this.b=e},
bNC:function bNC(d,e){this.a=d
this.b=e},
bND:function bND(d,e){this.a=d
this.b=e},
bNE:function bNE(d,e){this.a=d
this.b=e},
bNF:function bNF(d,e,f){this.a=d
this.b=e
this.c=f},
bNr:function bNr(d,e){this.a=d
this.b=e},
bNG:function bNG(d,e,f){this.a=d
this.b=e
this.c=f},
bNq:function bNq(d,e){this.a=d
this.b=e},
bNH:function bNH(d,e,f){this.a=d
this.b=e
this.c=f},
bNp:function bNp(d,e){this.a=d
this.b=e},
bNI:function bNI(d){this.a=d},
bNy:function bNy(d){this.a=d},
bNz:function bNz(d){this.a=d},
bNA:function bNA(d){this.a=d},
bgm:function bgm(d,e,f){this.a=d
this.b=e
this.c=f},
fFP:function fFP(){},
fFQ:function fFQ(){},
fFR:function fFR(){},
fFC:function fFC(){},
fFS:function fFS(){},
fFB:function fFB(){},
fFT:function fFT(){},
fFG:function fFG(){},
fFA:function fFA(){},
fFH:function fFH(){},
fFz:function fFz(){},
fFI:function fFI(){},
fFy:function fFy(){},
fFJ:function fFJ(){},
fFw:function fFw(){},
fFx:function fFx(){},
fFK:function fFK(){},
fFu:function fFu(){},
fFv:function fFv(){},
fFL:function fFL(){},
fFt:function fFt(){},
Xl:function Xl(d){this.a=d},
aHt:function aHt(d,e,f){var _=this
_.d=d
_.e=e
_.f=0
_.r=f
_.z=_.y=_.x=_.w=0
_.Q=""
_.as=!1
_.c=_.a=null},
e8Y:function e8Y(d,e){this.a=d
this.b=e},
e96:function e96(d){this.a=d},
e97:function e97(){},
e98:function e98(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e99:function e99(){},
e8X:function e8X(d){this.a=d},
e8W:function e8W(d,e,f){this.a=d
this.b=e
this.c=f},
e8V:function e8V(d,e){this.a=d
this.b=e},
e8T:function e8T(d){this.a=d},
e8U:function e8U(){},
e95:function e95(d){this.a=d},
e94:function e94(d){this.a=d},
e92:function e92(d,e){this.a=d
this.b=e},
e90:function e90(d){this.a=d},
e91:function e91(){},
e93:function e93(d,e,f){this.a=d
this.b=e
this.c=f},
e8Z:function e8Z(d,e){this.a=d
this.b=e},
e9_:function e9_(){},
e9b:function e9b(d){this.a=d},
e9c:function e9c(d,e){this.a=d
this.b=e},
e9a:function e9a(){},
e9d:function e9d(d,e){this.a=d
this.b=e},
e9e:function e9e(d){this.a=d},
e9f:function e9f(d){this.a=d},
aBi:function aBi(d,e){this.c=d
this.a=e},
bes:function bes(d,e){var _=this
_.d=$
_.bz$=d
_.ab$=e
_.c=_.a=null},
cQD:function cQD(d){this.a=d},
ber:function ber(d,e){this.b=d
this.a=e},
cQC:function cQC(d){this.a=d},
aBD:function aBD(){},
aBE:function aBE(){},
aOc:function aOc(){},
bDq:function bDq(){},
iLW(b9,c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=c0.fx>0&&!c0.x,b8=c0.b
switch(b8){case"voltmeter":case"ammeter":w=b8==="voltmeter"
v=B.c0(A.wd,23)
$.U()
b8=B.M()
b8.r=A.ay.gp(0)
b9.P(A.wd,25,b8)
b8=B.M()
b8.san(D.eSU.aB(0,v))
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
r.r=A.bD.gp(0)
r.c=2
r.d=A.bI
b9.ag(A.wd,new B.m(b8*18,s*18-2),r)
r=B.M()
r.r=A.br.gp(0)
b9.P(A.wd,3,r)
c2.$5(b9,w?"V":"A",D.eJK,A.br,12)
c2.$5(b9,w?A.h.a1(o,1)+" V":""+A.h.S(o*1000)+" mA",D.eJ5,A.ay,9.5)
return!0
case"fan":b8=B.bx(D.fvX,A.hv)
$.U()
s=B.M()
s.r=A.bx.gp(0)
b9.aq(b8,s)
s=B.M()
s.r=A.ao.gp(0)
b9.aF(D.fwO,s)
s=B.M()
s.r=A.a_.j(0.6).gp(0)
b9.P(H.we,22,s)
for(b8=b9.c,u=0;u<4;++u){J.bs(b8.save())
b8.translate(0,-6)
b8.rotate((c0.y+u*3.141592653589793/2)*180/3.141592653589793,0,0)
s=B.c1(A.aPd,18,10)
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=A.hp.j(b7&&c0.fx>0.5?0.55:0.95).gp(0)
b9.c5(s,r)
b8.restore()}b8=B.M()
b8.r=A.bt.gp(0)
b9.P(H.we,4,b8)
b8=B.M()
b8.b=A.af
b8.c=2
b8.r=A.cG.gp(0)
b9.P(H.we,22,b8)
b8=B.M()
b8.b=A.af
b8.c=0.8
b8.r=A.jY.gp(0)
b9.P(H.we,14,b8)
return!0
case"speaker":n=B.bx(D.aVD,A.qz)
$.U()
b8=B.M()
b8.san(D.awp.aB(0,new B.a5(n.a,n.b,n.c,n.d)))
b9.aq(n,b8)
m=b7?Math.sin(c1*40)*1.6:0
b8=B.M()
b8.san(D.eTg.aB(0,B.c0(A.cC,15)))
b9.P(A.cC,14+m,b8)
b8=B.M()
b8.r=A.d1.gp(0)
b9.P(A.cC,5,b8)
b8=B.M()
b8.r=A.bl.gp(0)
b9.P(H.aaZ,5+m*0.4,b8)
if(b7)for(b8=c1*18,u=1;u<=3;++u){s=B.c0(D.eGo,6+u*6+A.h.F(b8,6))
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.b=A.af
r.c=1.8
r.r=A.c8.j(0.9-u*0.2).gp(0)
b9.cT(s,-0.8,1.6,!1,r)}return!0
case"clock":l=B.bx(D.fwF,A.qz)
$.U()
b8=B.M()
b8.san(D.ceK.aB(0,new B.a5(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
b8=B.bx(D.aVF,A.jM)
s=B.M()
s.r=A.iq.gp(0)
b9.aq(b8,s)
if(b7){k=new B.W(Date.now(),0,!1)
j=B.Go(k)<500?":":" "
i=A.a.b_(A.n.v(B.d_(k)),2,"0")
h=A.a.b_(A.n.v(B.fA(k)),2,"0")
b8=B.M()
b8.r=A.bf.j(0.12).gp(0)
b9.aF(D.aVF,b8)
c2.$5(b9,i+j+h,D.eJq,A.bf,21)}b8=B.M()
b8.r=A.cG.gp(0)
b9.P(D.eJo,2.4,b8)
b8=B.M()
b8.r=A.cG.gp(0)
b9.P(D.eGt,2.4,b8)
return!0
case"calculator":l=B.bx(D.fwl,A.iF)
$.U()
b8=B.M()
b8.san(D.aws.aB(0,new B.a5(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
b8=B.bx(D.fwe,A.hI)
s=B.M()
s.r=(b7?A.a0B:D.bxp).gp(0)
b9.aq(b8,s)
if(b7)c2.$5(b9,"3.14159",D.eJ4,A.a_f,10.5)
for(g=0;g<4;++g)for(b8=-6+g*8,s=b8+6,f=0;f<4;++f){r=-15+f*8
r=B.bx(new B.a5(r,b8,r+6,s),A.FE)
$.U()
q=new B.ar(A.V,A.S,A.X,A.Y,A.W)
q.r=(f===3?A.cj:A.bP).gp(0)
b9.aq(r,q)}return!0
case"phone":l=B.bx(D.fw9,A.iF)
$.U()
b8=B.M()
b8.r=M.nl.gp(0)
b9.aq(l,b8)
b8=B.M()
b8.b=A.af
b8.c=1.9
b8.r=D.anc.gp(0)
b9.aq(l,b8)
e=B.bx(D.fvZ,A.hv)
if(b7){b8=B.M()
b8.san(D.cg7.aB(0,new B.a5(e.a,e.b,e.c,e.d)))
b9.aq(e,b8)
b8=b9.c
J.bs(b8.save())
b8.clipRRect(B.nq(e),$.n1(),!0)
b8.translate(-12,-25)
K.MW(b9,D.fD9,c1,!1,b6,b6)
b8.restore()
d=A.h.F(c1*0.12,1)
b8=B.bx(D.fvW,A.hI)
s=B.M()
s.r=A.bc.gp(0)
b9.aq(b8,s)
s=B.M()
s.r=A.bf.gp(0)
b9.aF(new B.a5(-10,14.5,-10+20*d,16.9),s)
c2.$5(b9,"\u26a1"+A.h.S(d*100)+"%",D.eIc,A.c,6)}else{b8=B.M()
b8.r=D.x3.gp(0)
b9.aq(e,b8)}b8=B.bx(D.fx3,D.eTp)
s=B.M()
s.r=A.v.gp(0)
b9.aq(b8,s)
return!0
case"router":l=B.bx(D.fwE,A.ps)
$.U()
b8=B.M()
b8.san(D.cf1.aB(0,new B.a5(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
for(a0=0;a0<2;++a0){a1=F.Ux[a0]
b8=a1<0?-4:4
s=new B.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.cu.gp(0)
s.c=4
s.d=A.bI
b9.ag(new B.m(a1,-4),new B.m(a1+b8,-28),s)}for(u=0;u<4;++u){if(b7)a2=A.n.F(A.h.bb(c1*(3+u*1.3)),2)===0||u===0
else a2=!1
b8=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b8.r=(a2?A.bk:A.aM).gp(0)
b9.P(new B.m(-15+u*10,11),2.6,b8)}if(b7)for(b8=c1*10,u=1;u<=3;++u){s=B.c0(H.we,8+u*6+A.h.F(b8,6))
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.b=A.af
r.c=1.8
r.r=A.fO.j(0.9-u*0.2).gp(0)
b9.cT(s,-2.3,1.5,!1,r)}return!0
case"siren":a3=b7?(Math.sin(c1*14)+1)/2:0
b8=B.bx(D.fwk,A.hv)
s=$.U()
r=B.M()
r.r=A.cU.gp(0)
b9.aq(b8,r)
if(b7){b8=B.M()
b8.r=A.aD.j(0.5*a3).gp(0)
b8.y=A.DF
b9.P(A.wd,34,b8)}a4=new B.aK(s.r,A.ak,b6,b6,B.a([],x.v))
a4.E(new B.b0(-16,12))
a4.E(new B.aq(-16,-2))
a4.E(new B.co(0,-30,16,-2))
a4.E(new B.aq(16,12))
a4.E(new B.bA())
b8=B.M()
b8.r=B.ap(A.eF,D.bnR,a3).gp(0)
b9.ae(a4,b8)
b8=B.M()
b8.b=A.af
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
b9.ag(A.J,H.aaZ,s)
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
q.san(D.cd0.aB(0,D.fww))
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
for(a0=0;a0<2;++a0){a1=F.aFS[a0]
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
r.san(D.ce8.aB(0,D.fwj))
b9.ae(l,r)
r=new B.aK(b8,A.ak,b6,b6,B.a([],s))
r.E(new B.b0(14,-10))
r.E(new B.aq(30,-22))
r.E(new B.aq(32,-18))
r.E(new B.aq(16,-4))
r.E(new B.bA())
q=B.M()
q.r=A.dW.gp(0)
b9.ae(r,q)
s=new B.aK(b8,A.ak,b6,b6,B.a([],s))
s.E(new B.b0(-14,-8))
s.E(new B.co(-34,-6,-18,12))
b8=B.M()
b8.b=A.af
b8.c=5
b8.r=A.ay.gp(0)
b9.ae(s,b8)
b8=B.M()
if(b7){s=B.ap(A.cY,A.va,(Math.sin(c1*6)+1)/2)
s.toString}else s=A.cU
b8.r=s.gp(0)
b9.aF(D.fwi,b8)
if(b7){b8=B.M()
b8.r=A.cY.j(0.3).gp(0)
b8.y=A.nq
b9.P(A.aaW,24,b8)
for(b8=c1*0.9,u=0;u<4;++u){a6=A.h.F(b8+u*0.25,1)
s=Math.sin(a6*9+u)
r=new B.ar(A.V,A.S,A.X,A.Y,A.W)
r.r=A.c.j(0.6*(1-a6)).gp(0)
b9.P(new B.m(30+s*4,-26-a6*26),3+a6*5,r)}}b8=B.M()
b8.r=A.ay.gp(0)
b9.P(D.eFr,3,b8)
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
s.y=A_.Q2
b9.P(D.eJw,24,s)}b8=B.bx(D.fwX,A.hv)
s=$.U()
r=B.M()
r.r=A.cU.gp(0)
b9.aq(b8,r)
r=B.M()
r.r=A.d1.gp(0)
r.c=3
r.d=A.bI
b9.ag(D.eFH,D.aPo,r)
r=B.M()
r.r=A.d1.gp(0)
r.c=3
r.d=A.bI
b9.ag(D.aPo,D.eJx,r)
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
b9.P(D.eJA,4,b8)
return!0
case"lights":b8=$.U().r
s=x.v
a8=new B.aK(b8,A.ak,b6,b6,B.a([],s))
a8.E(new B.b0(-34,-6))
a8.E(new B.co(0,22,34,-6))
r=B.M()
r.b=A.af
r.c=2
r.r=A.i_.gp(0)
b9.ae(a8,r)
for(r=c1*2.4,u=0;u<5;++u){a9=(u+0.5)/5
q=-34+68*a9
p=-6+4*a9*(1-a9)*4*4.2/1*0.75+0
b0=b7&&A.h.F(r+u*0.7,1.8)<1.1
if(b0){b1=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b1.r=D.a7l[u].j(0.6).gp(0)
b1.y=A.Ig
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
if(b0)p=D.a7l[u]
else{p=B.ap(D.a7l[u],A.v,0.65)
p.toString}q.r=p.gp(0)
b9.ae(b2,q)}return!0}return C.iLV(b9,c0,c1,c2)},
ha:function ha(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hwi(d){var w=D.mQ.h(0,d)
return(w==null?null:w.b)===D.Bx},
iNe(d,e,f){return B.a6(d,!1).c8(B.vM(null,!1,!0,!0,new C.hgu(e,f),A.f2,null,A.q1,new C.hgv(),x.H))},
KU:function KU(d,e){this.a=d
this.b=e},
mx:function mx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hgu:function hgu(d,e){this.a=d
this.b=e},
hgv:function hgv(){},
X4:function X4(d,e,f){this.c=d
this.d=e
this.a=f},
aHj:function aHj(d,e,f){var _=this
_.d=$
_.e=null
_.r=_.f=!1
_.w=-99
_.x=d
_.z=_.y=0
_.bz$=e
_.ab$=f
_.c=_.a=null},
e4U:function e4U(d,e){this.a=d
this.b=e},
e4V:function e4V(d,e,f){this.a=d
this.b=e
this.c=f},
e54:function e54(d,e,f){this.a=d
this.b=e
this.c=f},
e4T:function e4T(d,e){this.a=d
this.b=e},
e4S:function e4S(d,e){this.a=d
this.b=e},
e55:function e55(d,e){this.a=d
this.b=e},
e56:function e56(d){this.a=d},
e4M:function e4M(d,e){this.a=d
this.b=e},
e4L:function e4L(d,e){this.a=d
this.b=e},
e4K:function e4K(d){this.a=d},
e52:function e52(){},
e4Z:function e4Z(d){this.a=d},
e5_:function e5_(d){this.a=d},
e50:function e50(d){this.a=d},
e51:function e51(d){this.a=d},
e57:function e57(d){this.a=d},
e4Y:function e4Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e4W:function e4W(){},
e4X:function e4X(d){this.a=d},
e53:function e53(d,e){this.a=d
this.b=e},
e4R:function e4R(d,e){this.a=d
this.b=e},
e4P:function e4P(d){this.a=d},
e4Q:function e4Q(d){this.a=d},
e4J:function e4J(d){this.a=d},
e4O:function e4O(d,e,f){this.a=d
this.b=e
this.c=f},
e4N:function e4N(d){this.a=d},
bBr:function bBr(d,e,f){this.b=d
this.c=e
this.a=f},
ahw:function ahw(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
aQ0:function aQ0(){},
a3v(d,e,f,g,h,i){return new C.bAd(d,e,f,g,h,i)},
bAd:function bAd(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fGj:function fGj(){},
fGk:function fGk(){},
fGl:function fGl(){},
fGm:function fGm(){},
fGn:function fGn(){},
fGo:function fGo(){},
fGp:function fGp(){},
fGq:function fGq(){},
ab4:function ab4(d){this.a=d},
crB:function crB(d){this.a=d},
crC:function crC(){},
crA:function crA(d,e){this.a=d
this.b=e},
crz:function crz(d){this.a=d},
YM:function YM(d){this.a=d},
aJ2:function aJ2(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.r=_.f=0
_.w=""
_.x=-1
_.hk$=f
_.mo$=g
_.fp$=h
_.hl$=i
_.bz$=j
_.ab$=k
_.c=_.a=null},
f5U:function f5U(d){this.a=d},
f5Q:function f5Q(d){this.a=d},
f5P:function f5P(d,e){this.a=d
this.b=e},
f5S:function f5S(d,e){this.a=d
this.b=e},
f5R:function f5R(d,e){this.a=d
this.b=e},
f5T:function f5T(d){this.a=d},
bBE:function bBE(d,e,f){this.b=d
this.c=e
this.a=f},
Xt:function Xt(d){this.a=d},
bpr:function bpr(d,e,f,g,h,i){var _=this
_.d=25
_.e=1500
_.f=!1
_.r=0
_.hk$=d
_.mo$=e
_.fp$=f
_.hl$=g
_.bz$=h
_.ab$=i
_.c=_.a=null},
ecG:function ecG(){},
ecH:function ecH(){},
ecB:function ecB(d,e){this.a=d
this.b=e},
ecD:function ecD(d,e){this.a=d
this.b=e},
ecE:function ecE(d){this.a=d},
ecC:function ecC(d){this.a=d},
ecF:function ecF(d){this.a=d},
bwg:function bwg(d,e,f){this.b=d
this.c=e
this.a=f},
WE:function WE(d){this.a=d},
bp_:function bp_(d,e,f,g,h,i){var _=this
_.d="Calm"
_.e=!1
_.f=0
_.r=-1
_.w=0
_.hk$=d
_.mo$=e
_.fp$=f
_.hl$=g
_.bz$=h
_.ab$=i
_.c=_.a=null},
dXd:function dXd(){},
dXe:function dXe(){},
dX8:function dX8(){},
dXb:function dXb(d,e){this.a=d
this.b=e},
dXa:function dXa(d,e){this.a=d
this.b=e},
dXc:function dXc(d){this.a=d},
dX9:function dX9(d){this.a=d},
aMB:function aMB(d,e,f){this.a=d
this.b=e
this.c=f},
Xk:function Xk(d){this.a=d},
bpi:function bpi(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=6
_.w=!1
_.x=g
_.c=_.a=null},
e8s:function e8s(d,e){this.a=d
this.b=e},
e8t:function e8t(d){this.a=d},
e8r:function e8r(d,e){this.a=d
this.b=e},
e8u:function e8u(d){this.a=d},
e8q:function e8q(d,e){this.a=d
this.b=e},
e8v:function e8v(d){this.a=d},
e8p:function e8p(d,e){this.a=d
this.b=e},
e8w:function e8w(d,e){this.a=d
this.b=e},
e8o:function e8o(d,e){this.a=d
this.b=e},
e8x:function e8x(d){this.a=d},
e8n:function e8n(d,e){this.a=d
this.b=e},
e8y:function e8y(d){this.a=d},
e8m:function e8m(d){this.a=d},
e8z:function e8z(d){this.a=d},
e8l:function e8l(d){this.a=d},
e8A:function e8A(d){this.a=d},
e8B:function e8B(d){this.a=d},
e8k:function e8k(d){this.a=d},
brm:function brm(d,e,f){this.b=d
this.c=e
this.a=f},
Y7:function Y7(d){this.a=d},
aIi:function aIi(d,e){var _=this
_.d=6
_.e=$
_.f=d
_.r=e
_.w=0
_.x=!1
_.c=_.a=null},
eAD:function eAD(d,e){this.a=d
this.b=e},
eAE:function eAE(d,e,f){this.a=d
this.b=e
this.c=f},
eAC:function eAC(d,e,f){this.a=d
this.b=e
this.c=f},
eAF:function eAF(d){this.a=d},
eAB:function eAB(d){this.a=d},
eAJ:function eAJ(d){this.a=d},
eAI:function eAI(d,e){this.a=d
this.b=e},
eAH:function eAH(d,e){this.a=d
this.b=e},
eAK:function eAK(d,e){this.a=d
this.b=e},
eAG:function eAG(d,e){this.a=d
this.b=e},
eAL:function eAL(d){this.a=d},
Yj:function Yj(d){this.a=d},
aIG:function aIG(d){var _=this
_.d=d
_.e=0
_.f=-1
_.w=_.r=!1
_.x=0
_.y="Press Start"
_.c=_.a=null},
eNL:function eNL(d){this.a=d},
eNM:function eNM(d){this.a=d},
eNJ:function eNJ(d,e){this.a=d
this.b=e},
eNK:function eNK(d){this.a=d},
eNI:function eNI(d){this.a=d},
eNN:function eNN(d){this.a=d},
eNO:function eNO(d){this.a=d},
eNP:function eNP(d){this.a=d},
eNQ:function eNQ(d,e){this.a=d
this.b=e},
YD:function YD(d){this.a=d},
bqA:function bqA(d){var _=this
_.d=d
_.e=10
_.f=2
_.r=!1
_.c=_.a=null},
f1f:function f1f(){},
f1o:function f1o(){},
f1k:function f1k(d){this.a=d},
f1j:function f1j(){},
f1l:function f1l(d,e){this.a=d
this.b=e},
f1i:function f1i(d,e){this.a=d
this.b=e},
f1m:function f1m(d){this.a=d},
f1h:function f1h(d,e){this.a=d
this.b=e},
f1n:function f1n(d){this.a=d},
f1g:function f1g(d){this.a=d},
Y6:function Y6(d){this.a=d},
bq3:function bq3(d,e,f,g,h,i,j,k){var _=this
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
_.bz$=j
_.ab$=k
_.c=_.a=null},
ezi:function ezi(){},
ezj:function ezj(){},
ezb:function ezb(d){this.a=d},
eza:function eza(d){this.a=d},
ezc:function ezc(d){this.a=d},
ez9:function ez9(d){this.a=d},
ezd:function ezd(d){this.a=d},
ez8:function ez8(d){this.a=d},
eze:function eze(d,e){this.a=d
this.b=e},
ez7:function ez7(d,e){this.a=d
this.b=e},
ezf:function ezf(d){this.a=d},
ez6:function ez6(d,e){this.a=d
this.b=e},
ezg:function ezg(d){this.a=d},
ez5:function ez5(d,e){this.a=d
this.b=e},
ezh:function ezh(d){this.a=d},
ez4:function ez4(d,e){this.a=d
this.b=e},
biM:function biM(d,e,f){this.c=d
this.d=e
this.a=f},
aPN:function aPN(){},
bDm:function bDm(){},
aQ7:function aQ7(){},
bDs:function bDs(){},
aQy:function aQy(){},
bDC:function bDC(){},
aR0:function aR0(){},
bDM:function bDM(){},
Kp(d,e,f,g){var w,v,u,t,s,r,q,p=$.avF
if(p==="music"||p==="space"){for(p=e.length,w=0;w<e.length;e.length===p||(0,B.I)(e),++w)E.mT(d,e[w],f,g)
return}for(p=B.cD(e,0,B.dv(4,"count",x.S),B.T(e).c),v=p.$ti,p=new B.bQ(p,p.gI(0),v.k("bQ<aj.E>")),u=x.H,v=v.k("aj.E"),t=0;p.A();t=r){s=p.d
if(s==null)s=v.a(s)
r=t+1
q=t*70
if(q===0)E.mT(d,s,f,g)
else B.bN(new B.bh(1000*q),new C.crx(d,s,f,g),u)}},
coT(d){return C.ifK(d)},
ifK(d){var w=0,v=B.j(x.P),u,t=2,s=[],r,q,p,o,n,m,l
var $async$coT=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.aB(),$async$coT)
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
return B.i($async$coT,v)},
b6h(d,e){return C.ifL(d,e)},
ifL(d,e){var w=0,v=B.j(x.H),u=1,t=[],s,r,q
var $async$b6h=B.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$b6h)
case 6:s=g
w=7
return B.b(s.aA("String","ngmy_play_progress_v1_"+d,A.R.ar(e,null)),$async$b6h)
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
return B.i($async$b6h,v)},
crx:function crx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iC0(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=B.S(x.Y,x.S)
for(w=d.a,v=0;v<w.length;++v)l.n(0,w[v],v)
u=B.a([],x.B)
for(t=w.length,s=x.N,r=x.K,q=0;q<w.length;w.length===t||(0,B.I)(w),++q){p=w[q]
u.push(B.J(["k",p.b,"x",B.oS(A.h.a1(p.c,4)),"y",B.oS(A.h.a1(p.d,4)),"v",p.e,"l",B.oS(A.h.a1(p.f,3)),"o",p.r,"on",p.w,"b",p.x,"bw",p.ay,"c",B.oS(A.h.a1(p.as,3)),"ch",p.at,"vc",B.oS(A.h.a1(p.z,3)),"s",B.oS(A.h.a1(p.ch,2))],s,r))}w=B.a([],x.U)
for(t=d.b,o=t.length,n=x.bN,q=0;q<t.length;t.length===o||(0,B.I)(t),++q){m=t[q]
w.push(B.a([l.h(0,m.a),m.b,l.h(0,m.c),m.d],n))}l=B.B(f,B.a3(f).k("cl.E"))
A.d.fn(l)
return A.R.ar(B.J(["parts",u,"wires",w,"challenge",e,"done",l],s,r),null)},
iMl(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null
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
a3.auF(a2,d,a0,a1)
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
if(m!=null&&l!=null)a6.aox(m,A.h.L(B.d6(J.t(p,1))),l,A.h.L(B.d6(J.t(p,3))))}i=B.aJ(J.t(w,"challenge"))
i=A.h.L(i==null?0:i)
k=B.aT(x.S)
h=g.a(J.t(w,"done"))
h=J.aL(h==null?A.bK:h)
while(h.A()){j=h.gO(h)
J.bU(k,A.h.L(B.d6(j)))}return new B.bul(i,k)}catch(a4){return a5}},
fYm(){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o,n
var $async$fYm=B.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=B
n=J
w=7
return B.b(B.aB(),$async$fYm)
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
return B.i($async$fYm,v)},
bKs(d){return C.iO5(d)},
iO5(d){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$bKs=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=7
return B.b(B.aB(),$async$bKs)
case 7:w=6
return B.b(f.aA("String","ngmy_electronics_lab_v1",d),$async$bKs)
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
return B.i($async$bKs,v)},
h4q(d,e,f){var w=0,v=B.j(x.I),u,t,s,r,q,p
var $async$h4q=B.e(function(g,h){if(g===1)return B.f(h,v)
for(;;)switch(w){case 0:if(d.c===e&&d.d===f){u=d
w=1
break}$.U()
t=new B.pJ(new B.pj())
s=B.ww(t,null)
r=B.M()
r.r=A.c7.gp(0)
s.aF(new B.a5(0,0,e,f),r)
s.bkg(0,d,A.J,B.M())
q=t.nI()
w=3
return B.b(q.wc(e,f),$async$h4q)
case 3:p=h
q.t()
d.t()
u=p
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$h4q,v)}},D,V,A3,As,K,F,M,H,At,Au,Av,A4,Aw
J=c[1]
B=c[0]
A=c[2]
W=c[144]
A9=c[183]
A5=c[127]
N=c[91]
Aa=c[155]
R=c[179]
A6=c[182]
Ab=c[188]
A7=c[187]
X=c[178]
P=c[46]
Y=c[174]
Ac=c[170]
O=c[181]
Ad=c[191]
Ae=c[195]
Af=c[140]
Ag=c[172]
Ah=c[107]
Z=c[108]
Ai=c[189]
Aj=c[93]
Ak=c[153]
Al=c[81]
A_=c[176]
U=c[90]
Q=c[165]
Am=c[94]
An=c[148]
A0=c[161]
S=c[194]
T=c[166]
A1=c[180]
A2=c[192]
Ao=c[138]
E=c[34]
I=c[3]
G=c[45]
L=c[142]
Ap=c[136]
Aq=c[157]
Ar=c[185]
A8=c[193]
C=a.updateHolder(c[23],C)
D=c[175]
V=c[190]
A3=c[184]
As=c[31]
K=c[33]
F=c[134]
M=c[132]
H=c[177]
At=c[105]
Au=c[122]
Av=c[71]
A4=c[186]
Aw=c[62]
C.an6.prototype={}
C.XQ.prototype={
R(){return new C.bpS(B.S(x.N,x.i),new B.au(A.aw,$.ay()),B.a([],x.X),B.a([],x.eZ),B.m4(0,null,null))}}
C.bpS.prototype={
gYH(){var w,v=this.d
if(v===$){w=this.a.c
this.d=w
v=w}return v},
t(){var w,v,u
for(w=this.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
this.ch.t()
this.a4()},
Rk(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$Rk=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:q=t.w
p=t.f
o=A.a.i(p.a.a)
if(q==null||o.length===0||t.ax||t.x){w=1
break}s=$.aS.az$.d.c
if(s!=null)s.iX()
p.bM(0,A.ck)
t.l(new C.esk(t))
t.a.toString
p=t.gYH()
w=3
return B.b(C.bFI(C.ioX(q,C.iBM(p),o,t.ay)),$async$Rk)
case 3:s=e
r=s==null?null:J.j0(s)
if(r==null||r.length===0||A.a.X(r,"{"))r=C.iDi(q,p,o)
if(t.c==null){w=1
break}t.l(new C.esl(t,o,r))
$.aS.ry$.push(new C.esm(t))
case 1:return B.h(u,v)}})
return B.i($async$Rk,v)},
a_N(d){return this.c7G(d)},
b0D(){return this.a_N(null)},
c7G(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a_N=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:p={}
o=A.a.i(d==null?t.f.a.a:d)
if(o.length===0||t.x||t.y){w=1
break}s=$.aS.az$.d.c
if(s!=null)s.iX()
t.f.sb0(0,o)
t.l(new C.esx(t))
G.dI(500,"",160,-0.5,0.25,"square")
t.a.toString
n=p
m=C
w=3
return B.b(C.bFI(C.iwG(o)),$async$a_N)
case 3:r=n.a=m.iM_(f)
p.b=""
if(r!=null&&!C.iBN(r.d)){p.a=null
p.b="The first idea did not make a complete loop, so I used a proven design."
s=null}else s=r
if(s==null)s=p.a=C.iDj(o)
q=B.ag(y.f,!0,!1,!1,!1)
if(q.b.test(o.toLowerCase())&&s.e.length===0)p.a=new C.an6(s.a,s.b,s.c,s.d,y.d,s.f)
if(t.c==null){w=1
break}t.l(new C.esy(p,t))
t.cdz(p.a)
case 1:return B.h(u,v)}})
return B.i($async$a_N,v)},
cdz(d){var w,v,u,t,s,r,q,p,o,n,m=this,l={}
for(w=m.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
A.d.a7(w)
w=++m.as
v=m.gYH()
A.d.a7(v.a)
A.d.a7(v.b)
m.e.a7(0)
m.l(new C.est(m))
t=d.d
s=B.S(x.N,x.Y)
v=t.c
r=t.d
q=v.length+r.length+1
l.a=0
p=new C.esr(m,w)
for(o=500,n=0;n<v.length;++n){p.$2(o,new C.esu(l,m,v[n],s,n,q,d))
o+=650}o+=250
for(w=r.length,u=0;u<r.length;r.length===w||(0,B.I)(r),++u){p.$2(o,new C.esv(l,m,s,r[u],q,d))
o+=520}p.$2(o+200,new C.esw(m,d))},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.w,j=m.ay,i=j.length===0?200:260,h=A.bj.j(0.1),g=B.o(16),f=B.K(A.bj.j(0.35),A.r,1)
if(m.x)j=B.A(B.a([D.fEI,A.bd,B.E(B.c(m.Q,l,l,l,l,l,l,A.ye,l,l,l),1)],x.p),A.l,l,A.e,A.i,0,l,l)
else if(k==null)j=D.h5l
else{w=B.E(B.c(k.a,l,l,l,l,l,l,A.Md,l,l,l),1)
v=x.p
w=B.a([B.A(B.a([w,B.c(k.f?"\ud83e\udd16 AI design":"\ud83d\udcda From the library",l,l,l,l,l,l,D.fPT,l,l,l)],v),A.l,l,A.e,A.i,0,l,l)],v)
u=m.Q
if(u.length!==0)w.push(new B.C(A.rn,B.c(u,l,l,l,l,l,l,D.fSO,l,l,l),l))
w.push(A.cR)
w.push(B.c(k.b,l,l,l,l,l,l,A0.G1,l,l,l))
u=k.e
if(u.length!==0){t=A.aQ.j(0.12)
s=B.o(10)
w.push(B.q(l,B.c(u,l,l,l,l,l,l,D.fVv,l,l,l),A.f,l,l,new B.p(t,l,l,s,l,l,A.m),l,l,l,A.hq,A.ct,l,l,l))}w.push(A.aj)
for(u=k.c,r=0;r<u.length;++r){t=m.z
s=r<t
if(s)t="\u2705"
else t=r===t&&m.y?"\ud83d\udd27":"\u2b1c"
t=B.c(t,l,l,l,l,l,l,A.ml,l,l,l)
q=u[r]
s=s?A.c:A.aE
w.push(new B.C(A.HV,new B.c_(A.aJ,A.e,A.i,A.B,l,A.p,l,0,B.a([t,A.b6,new B.bu(1,A.b9,B.c(q,l,l,l,l,l,l,new B.H(!0,s,l,l,l,l,12,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],v),l),l))}for(u=j.length,p=0;p<j.length;j.length===u||(0,B.I)(j),++p){o=j[p]
t=A.bj.j(0.3)
s=new B.aO(12,12)
s=B.q(l,B.c(o.a,l,l,l,l,l,l,A.Xp,l,l,l),A.f,l,l,new B.p(t,l,l,new B.bc(s,s,s,s),l,l,A.m),l,l,l,l,A.h1,l,l,l)
t=A.c.j(0.07)
q=new B.aO(12,12)
A.d.u(w,B.a([A.N,new B.bK(A.a9,l,l,s,l),A.at,B.q(l,B.c(o.b,l,l,l,l,l,l,D.h0q,l,l,l),A.f,l,l,new B.p(t,l,l,new B.bc(q,q,q,q),l,l,A.m),l,l,l,l,A.bS,l,l,l)],v))}if(m.ax)w.push(D.eL3)
j=B.cb(B.w(w,A.B,l,A.e,A.i,0,A.p),A.t,m.ch,A.y,l,l,l,l,l,A.ah)}w=x.p
g=B.w(B.a([B.alg(B.q(l,j,A.f,l,new B.aZ(0,1/0,0,i),new B.p(h,l,f,g,l,l,A.m),l,l,l,D.bHl,A.eq,l,l,1/0),A.b0,A.ig),B.E(C.hBr(m.gYH(),l,l,m.e),1)],w),A.l,l,A.e,A.i,0,A.p)
f=B.a([],w)
j=k!=null
if(j){i=m.at
i=B.a([new E.e7("Ask about it",i,new C.esB(m),l,A.bj,l),new E.e7("Invent something new",!i,new C.esC(m),l,A.bj,l)],w)
if(m.at)for(p=0;p<3;++p){n=D.dFR[p]
i.push(new E.e7(n,!1,new C.esD(m,n),l,A.bj,l))}f.push(new E.fm(i,l,l))}if(!j||!m.at){i=B.a([],w)
for(p=0;p<8;++p){r=D.dlB[p]
i.push(new E.e7(r,!1,new C.esE(m,r),l,A.bj,l))}f.push(new E.fm(i,l,l))}i=m.at&&j?"Ask a question about it\u2026":"I want to make\u2026"
h=A.c.j(0.07)
i=B.E(B.aP(l,A.M,!1,l,!0,A.t,l,B.aQ(),m.f,l,l,l,l,l,2,B.bB(l,new B.b6(4,B.o(16),A.a1),l,A.f3,l,l,l,l,!0,l,l,l,l,l,l,h,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,A.jQ,i,l,l,l,l,l,!0,l,l,l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l),A.y,!0,l,!0,l,!1,l,A.am,l,l,l,l,l,l,l,l,l,1,l,l,!1,"\u2022",l,l,l,new C.esF(m,k),l,!1,l,l,!1,l,!0,l,A.ad,l,l,l,l,l,l,l,l,l,l,l,A.dr,!0,A.a8,l,A.an,l,A.Xe,l,l),1)
h=m.at
v=h&&j?D.bXF:A.eb
j=h&&j?"Ask":"Invent"
f.push(B.A(B.a([i,A.aa,new E.fQ(v,j,new C.esG(m,k),A.bj,l)],w),A.l,l,A.e,A.i,0,l,l))
return E.m5(A.bj,A.fi,'Type what you want to make, in your own words: "a radio that works without a battery", "a fan powered by wind", "a night light". The AI works out which parts you need, then you watch them being put on the board and wired up, one by one. When it is built it runs for real, so tap the parts to see how they work and change them.\n\nThe AI is honest about physics: nobody can make free energy from nothing, but it can show you how to make electricity from sunlight, wind or your own hands instead of a battery.\n\nYou can add or remove parts yourself afterwards. If the AI is not reachable the app uses its own library of designs.',g,"AI INVENTOR",B.w(f,A.l,l,A.e,A.P,0,A.p))}}
C.Hy.prototype={}
C.vU.prototype={}
C.Ye.prototype={
R(){return new C.aIx(A.J,A.J,A.aA,B.aT(x.S),$,A.bG,0,B.a([],x.X),null,null)}}
C.aIx.prototype={
gb2_(){var w,v,u,t=this,s=D.JC[t.cx],r=D.UA[t.cy],q=D.EE[t.db],p=B.a([],x.n)
for(w=t.dx,w=B.ea(w,w.r,B.a3(w).c),v=w.$ti.c;w.A();){u=w.d
p.push(D.aE5[u==null?v.a(u):u].c)}return 0.8+s.c+r.c+q.c+A.d.cI(p,0,new C.eHR())},
ga5E(){return D.JC[this.cx].d/this.gb2_()},
gaTO(){return 0.1*(D.JC[this.cx].d/0.9)/D.UA[this.cy].d},
Y(){this.a5()
this.mz()
C.coT("rocket_lander").bC(new C.eIa(this),x.k)},
cdI(){var w=this
w.ay=A.h.D(0.36-w.d*0.035,0.14,0.4)
w.ax=0.2+A.cX.ai()*0.6
w.f=new B.m(0.15+A.cX.ai()*0.7,0.08)
w.r=new B.m((A.cX.ai()-0.5)*0.08,0)
w.w=0
w.x=1
w.dy=!1
w.as="flying"
w.at=""},
mS(d){var w,v,u,t,s,r,q,p,o,n,m=this
m.CW+=d
if(m.as!=="flying"){m.l(new C.eIb())
return}w=D.ub[m.d]
if(m.y)m.w=m.w-d*2.2
if(m.z)m.w=m.w+d*2.2
m.w=A.h.D(m.w,-1.2,1.2)
if(m.dx.q(0,1)&&!m.y&&!m.z)m.w=m.w*Math.max(0,1-d*2.5)
v=new B.m(0,w.b/9.81*0.28)
if(m.Q&&m.x>0){u=m.ga5E()
v=v.a3(0,new B.m(Math.sin(m.w)*u,-Math.cos(m.w)*u))
m.x=Math.max(0,m.x-d*m.gaTO())}if(m.dy){t=m.r
v=v.aH(0,t.aI(0,t.gcD()*6*D.aGb[m.d]))}t=m.r=m.r.a3(0,v.aI(0,d))
s=m.f=m.f.a3(0,t.aI(0,d))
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
C.b6h("rocket_lander",B.J(["unlocked",t],x.N,x.z))
C.Kp("bell",B.a([0,4,7,12],x.t),600,0.45)}else{m.as="crashed"
if(!q)t="You missed the landing pad."
else if(s>=p)if(m.ga5E()/(D.ub[m.d].b/9.81*0.28)<1)t="Too fast, and with a thrust-to-weight ratio of "+A.h.a1(m.ga5E()/(D.ub[m.d].b/9.81*0.28),2)+" this rocket can never hover here. Build with a bigger engine or less weight."
else t=m.x<=0?"You ran out of fuel. A bigger tank carries more, but weighs more.":"Too fast! Start the engine earlier to slow down."
else{t=m.w
s=r===2?0.5:0.3
t=Math.abs(t)>=s?"Not upright. Level out before you land.":"Sideways drift was too big."}m.at=t
G.dI(80,"",500,0,0.6,"noise")
B.h_()}}if(m.Q&&m.x>0&&A.n.F(A.h.bb(m.CW*20),2)===0)G.dI(90,"",70,0,0.12,"noise")
m.l(new C.eIc())},
ajE(d,e,f,g,h){var w,v=null,u=B.c(d,v,v,v,v,v,v,D.fSi,v,v,v),t=x.p,s=B.a([],t)
for(w=0;w<3;++w)s.push(new E.e7(e[w].a,f.$1(w),new C.eHT(this,g,w),v,h,v))
return new B.C(A.ey,B.w(B.a([u,A.cR,B.bV(A.bF,s,A.bp,v,6,6)],t),A.B,v,A.e,A.i,0,A.p),v)},
bM7(d){var w,v,u,t,s=this,r=null,q=s.ga5E()/(D.ub[s.d].b/9.81*0.28)>=1,p=A.h.S(1/s.gaTO()),o=D.aGb[s.d],n=B.o(24),m=d.c,l=B.K(m.j(0.6),A.r,1)
m=B.a([B.c("Build a rocket for "+d.a,r,r,r,r,r,r,B.l(r,r,m,r,r,r,r,r,r,r,r,19,r,r,A.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A.at,B.c(d.d+" Gravity here: "+B.v(d.b)+" m/s\xb2.",r,r,r,r,r,r,F.adU,r,r,r),A.T,s.ajE("ENGINE: "+D.JC[s.cx].b,D.JC,new C.eHI(s),new C.eHJ(s),A.cY),s.ajE("FUEL TANK: "+D.UA[s.cy].b,D.UA,new C.eHK(s),new C.eHL(s),A.bf),s.ajE("LANDING GEAR: "+D.EE[s.db].b,D.EE,new C.eHM(s),new C.eHN(s),A.aH),s.ajE("EXTRAS (tap to add)",D.aE5,new C.eHO(s),new C.eHP(s),A.bj)],x.p)
if(s.dx.q(0,2)&&!(o>0))m.push(D.hoQ)
o=(q?A.bf:A.c3).j(0.14)
w=B.o(12)
v=A.h.a1(s.gb2_(),2)
u=A.h.a1(s.ga5E()/(D.ub[s.d].b/9.81*0.28),2)
t=q?"\u2714 the engine can beat gravity and slow you down":"\u2716 under 1: the engine is too weak to hold the rocket up here!"
m.push(B.q(r,B.c("Weight (mass): "+v+"\nThrust-to-weight ratio: "+u+" "+t+"\nFuel lasts about "+p+" seconds of burning.\nSafe landing speed: "+A.h.S(D.EE[s.db].d*100)+".",r,r,r,r,r,r,D.fSY,r,r,r),A.f,r,r,new B.p(o,r,r,w,r,r,A.m),r,r,r,A.hq,A.bS,r,r,r))
m.push(A.T)
m.push(new B.bK(A.z,r,r,new E.fQ(A.om,"Launch",new C.eHQ(s),A.bf,r),r))
return B.at(B.q(r,B.cb(B.w(m,A.B,r,A.e,A.P,0,A.p),A.t,r,A.y,r,r,A.bR,r,r,A.ah),A.f,r,A.mp,new B.p(D.bwV,r,l,n,r,r,A.m),r,r,r,A.bS,r,r,r,r),r,r,r)},
b3c(d,e,f,g){var w=null,v=f?A.cY:A.c.j(0.1),u=B.o(18),t=B.K(A.aS,A.r,1)
return B.nc(A.j7,B.q(w,B.V(d,A.c,w,w,w,30),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,62,w,w,w,w,w,g),w,new C.eHF(e),new C.eHG(e),w,w,w,w,new C.eHH(e))},
b3b(d,e,f){return this.b3c(d,e,f,74)},
C(d){var w,v,u,t,s=this,r=null,q=B.cg(new C.eI3(s,D.ub[s.d])),p=x.p,o=B.a([],p)
for(w=0;w<7;++w){v=w<=s.e?D.ub[w].a:"\ud83d\udd12"
o.push(new E.e7(v,s.d===w,new C.eI4(s,w),r,D.ub[w].c,r))}v=B.a([s.b3b(F.ats,new C.eI5(s),s.y),A.bd,s.b3c(A.vG,new C.eI6(s),s.Q,130),A.bd,s.b3b(A.Rr,new C.eI7(s),s.z)],p)
if(s.dx.q(0,2)){u=s.dy?A.aH:A.c.j(0.1)
t=B.o(18)
A.d.u(v,B.a([A.bd,B.aA(r,B.q(r,D.c15,A.f,r,r,new B.p(u,r,B.K(A.aS,A.r,1),t,r,r,A.m),r,62,r,r,r,r,r,62),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.eI8(s),r,r,r,r,r,r,!1,A.a4)],p))}return E.m5(A.cY,A.fi,"First BUILD your rocket: pick an engine, a fuel tank, landing gear and extras. Everything has weight, and a heavy rocket needs a strong engine. The key number is the thrust-to-weight ratio: it must be above 1 or the engine cannot slow you down. Heavy worlds like Jupiter need a big engine; on the Moon a small one is enough. A parachute only works where there is air.\n\nThen land your rocket softly on the green pad. Gravity pulls you down all the time. Press and hold THRUST to fire the engine and slow your fall (it uses fuel). Press the left and right buttons to tilt the rocket, then thrust to move sideways.\n\nTo land safely you must be on the pad, going slowly, and standing upright.\n\nEach world has different gravity: start on the Moon where it is gentle, and unlock harder worlds all the way to Jupiter, where gravity is 15 times stronger than on the Moon.",q,"ROCKET LANDER",B.w(B.a([new E.fm(o,"WORLD",r),B.A(v,A.l,r,A.ba,A.i,0,r,r)],p),A.l,r,A.e,A.P,0,A.p))}}
C.bmI.prototype={
a6(a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=D.ub[m.d],k=a1.a,j=a1.b,i=0+k,h=0+j,g=$.U(),f=B.M(),e=l.c,d=B.ap(I.a1c,e,0.25)
d.toString
f.san(new B.a7(A.aY,A.b2,A.w,B.a([F.ak4,d],x.O),n,n).aB(0,new B.a5(0,0,i,h)))
a0.aF(new B.a5(0,0,i,h),f)
w=new B.e8()
w.cW(5)
for(v=0;v<70;++v){i=w.ai()
h=w.ai()
f=w.ai()
d=new B.ar(A.V,A.S,A.X,A.Y,A.W)
d.r=A.c.j(0.2+w.ai()*0.5).gp(0)
a0.P(new B.m(i*k,h*j*0.8),f*1.2+0.3,d)}u=j*0.88
i=x.v
h=B.a([],i)
t=new B.aK(g.r,A.ak,n,n,h)
t.E(new B.b0(0,u+14))
s=new B.e8()
s.cW(2)
for(r=0;r<=k;r+=18){g=new B.aq(r,u+(Math.abs(r/k-m.ax)<m.ay/2+0.02?14:14-s.ai()*18))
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
e=B.bx(q.ct(2),A.ps)
g=B.M()
g.b=A.af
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
m.y=A_.Q2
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
k.san(F.awt.aB(0,D.fw5))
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
j.r=A.aD.gp(0)
a0.ae(k,j)
i=new B.aK(m,A.ak,n,n,B.a([],i))
i.E(new B.b0(11,6))
i.E(new B.aq(20,20))
i.E(new B.aq(11,18))
i.E(new B.bA())
m=B.M()
m.r=A.aD.gp(0)
a0.ae(i,m)
f.restore()},
aE(d){return!0}}
C.aQH.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bDF.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bDV()}}
C.aX5.prototype={}
C.a60.prototype={}
C.bfz.prototype={}
C.WD.prototype={
R(){var w=new Float32Array(0),v=new Float32Array(0),u=new Float32Array(0),t=new Float32Array(0),s=new Float32Array(0),r=new Int32Array(0),q=new Int32Array(0),p=B.eC(["skin"],x.N),o=new Float32Array(0)
return new C.aGY(w,v,u,t,s,r,q,new B.cB(null,x.A),p,D.Nh,D.Nh,A.aA,A.cX,o,new Int32Array(0),$,A.bG,0,B.a([],x.X),null,null)}}
C.aGY.prototype={
Y(){var w=this
w.a5()
w.mz()
w.as=new C.caZ(w.gcnb())
new C.dX6(w).$0()
return},
t(){var w,v=this.as
if(v!=null){w=v.d
if(w!=null)w.a2(0)
v.d=null}this.bCY()},
cnc(d){var w,v=this
if(v.c==null)return
w=J.a0(d)
switch(w.h(d,"ngmyBody")){case"ready":w=v.as
if(w!=null)w.fm(0,B.J(["t","init","data",$.hLN],x.N,x.z))
v.at=!0
v.ay=""
v.aDI()
break
case"parts":v.l(new C.dWH(v))
break
case"pick":v.l(new C.dWI(v,d))
break
case"shot":v.aly(B.v(w.h(d,"data")))
break
case"error":$.an.$1("[body viewer] "+B.v(w.h(d,"text")))
if(v.c!=null&&!v.ax)v.l(new C.dWJ(v))
break}},
aDI(){var w,v,u,t,s,r,q=this
if(!q.at)return
w=D.aBV[q.cx]
v=new C.dWK()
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
aly(d){return this.cEQ(d)},
cEQ(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$aly=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
r=A.cM.aN(A.a.aW(d,A.a.c6(d,",")+1))
w=6
return B.b(B.az3(B.a([B.cLw(r,"image/png","body.png")],x.fH),null,"Made in NGMY Core Protocol"),$async$aly)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
p=s.c
if(p!=null)p.M(x.q).f.T(I.aY2)
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$aly,v)},
aD6(d){var w=d.b
if(w==="skin")return this.CW>0
return this.ch.q(0,w)},
mS(d){var w,v=this
if(v.d==null)return
w=(v.k3+=d)*v.k4/60
if(v.ok&&v.ch.q(0,"organ")&&A.h.bb(w)!==A.h.bb(v.p1)){E.YF("kick",0,0.4)
v.Wf(170,new C.dX7())}v.p1=w
return},
ah_(d){var w,v,u,t,s=this
s.l(new C.dWL(s,d))
if(d==null){s.fy=D.Nh
s.fr=1
w=s.as
if(w!=null)w.fm(0,B.J(["t","focus","group",null],x.N,x.z))
return}w=s.d.e
v=B.T(w).k("X<1>")
u=B.B(new B.X(w,new C.dWM(d),v),v.k("L.E"))
t=A.d.gH(u).b
if(t!=="skin"&&!s.ch.q(0,t)){s.ch.K(0,t)
if(s.CW===2)s.CW=1}s.aDI()
w=s.as
if(w!=null)w.fm(0,B.J(["t","focus","group",d],x.N,x.z))
s.id=0
s.cHn(t,d)
return},
cHn(d,e){var w,v="noise"
switch(d){case"organ":if(e==="Heart"){E.YF("kick",0,0.8)
this.Wf(260,new C.dWN())}else if(e==="Lungs"||e==="Windpipe"||e==="Diaphragm")G.dI(420,"",420,-0.5,0.28,v)
else if(e==="Brain"||e==="Spinal cord")for(w=0;w<4;++w)this.Wf(w*70,new C.dWO(this))
else if(A.a.q(e,"intestine")||e==="Stomach")G.dI(110,"",360,0.7,0.3,"saw")
else E.hql("organic",6+A.n.F(e.length,8),200,0.6)
break
case"bone":G.dI(210+e.length*4,"",80,0.6,0.55,"tri")
G.dI(2400,"",20,0,0.3,v)
break
case"muscle":G.dI(70,"",150,1,0.6,"sine")
break
case"vessel":G.dI(300,"",380,0.4,0.22,v)
E.YF("kick",0,0.3)
break
default:E.hql("organic",2+A.n.F(e.length,6),200,0.4)}},
cMb(d){this.l(new C.dWQ(this,d))},
b3v(){var w,v,u,t,s,r,q,p=this,o=B.aT(x.N)
for(w=p.d.e,v=w.length,u=p.ch,t=0;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
if(p.aD6(s))r=!(s.b==="skin"&&u.a!==0)
else r=!1
if(r)o.K(0,s.a)}q=B.B(o,o.$ti.k("cl.E"))
w=q.length
if(w===0)return
p.p3=q[p.RG.aw(w)]
p.R8=""},
c3l(d){var w,v,u=this
u.id=0
if(u.p2&&u.p3!=null){if(d==null)return
w=d===u.p3
u.l(new C.dWE(u,w,d))
v=x.t
C.Kp("bell",w?B.a([0,4,7,12],v):B.a([0,1],v),600,0.45)
if(w)u.Wf(1100,new C.dWF(u))
return}if(d==null){if(u.cy!=null)u.ah_(null)
return}u.ah_(d)},
c6Y(d,e){var w,v=this,u=null,t=B.o(18),s=B.K(A.c8.j(0.5),A.r,1)
if(v.p2){w=v.p3
w=B.c(w==null?"Turn the quiz off and on to start":"Find the "+w.toLowerCase()+"   \xb7   score "+v.p4+"\n"+v.R8,u,u,u,u,u,u,D.fOb,u,u,u)}else if(d==null||e==null)w=D.h2E
else{w=x.p
w=B.A(B.a([B.E(B.w(B.a([B.c(d+"  \xb7  "+e.a,u,u,u,u,u,u,A.hm,u,u,u),A.cR,B.c(e.b,u,u,u,u,u,u,A0.G1,u,u,u)],w),A.B,u,A.e,A.P,0,A.p),1),B.aI(u,u,u,u,D.c3P,u,u,u,new C.dWG(v),u,u,u,u,"Back to the whole body",A.cp)],w),A.B,u,A.e,A.i,0,u,u)}return B.q(u,w,A.f,u,u,new B.p(I.a_p,u,s,t,u,u,A.m),u,u,u,u,X.aoG,u,u,u)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:D.dSb.h(0,g)
i.aDI()
w=B.a([],x.s)
v=i.d
v=v==null?h:v.e
if(v==null)v=D.dx6
u=v.length
t=i.ch
s=0
for(;s<v.length;v.length===u||(0,B.I)(v),++s){r=v[s]
if(i.aD6(r))q=r.b==="skin"&&t.a!==0
else q=!0
if(q)continue
q=r.a
if(!A.d.q(w,q))w.push(q)}v=x.p
u=B.a([B.aI(h,h,h,h,I.pf,h,h,h,new C.dWX(i),h,h,h,h,"Share",h)],v)
q=B.a([],v)
p=i.as
if((p==null?h:p.b!=null)===!0){p=p.b
q.push(p==null?A.bL:B.Cp(h,A.qx,p))}p=i.ax
o=p?0:1
q.push(new B.di(p,B.xV(B.q(A.z,B.w(D.dHy,A.l,h,A.e,A.P,0,A.p),A.f,h,h,D.bbm,h,h,D.hRS,h,h,h,h,h),A.b0,A.mz,o),h))
q=B.w(B.a([B.E(new B.am(A.a0,h,A.b7,A.t,q,h),1),new B.C(F.aom,i.c6Y(g,f),h)],v),A.l,h,A.e,A.i,0,A.p)
p=B.a([],v)
for(s=0;s<5;++s){n=D.dnp[s]
o=n.a
m=o==="skin"
if(m){l=i.CW
if(l===2)l="Skin"
else l=l===1?"Skin (see-through)":"Skin off"}else l=n.b
o=m?i.CW>0:t.q(0,o)
p.push(new E.e7(l,o,new C.dWY(i,n),n.c,A.c8,h))}p=B.a([new E.fm(p,h,h)],v)
if(!i.p2&&w.length!==0){o=B.a([],v)
for(m=w.length,s=0;s<w.length;w.length===m||(0,B.I)(w),++s){k=w[s]
o.push(new E.e7(k,k===i.cy,new C.dWZ(i,k),h,A.aQ,h))}p.push(new E.fm(o,"FIND",h))}if(t.q(0,"organ")){o=i.k4
p.push(E.ji(A.c3,""+A.h.S(o)+" beats/min","Heart rate",180,40,new C.dX_(i),o))}if(i.CW>0&&t.a===0){o=B.a([],v)
for(j=0;j<5;++j)o.push(new E.GI(D.aBV[j],i.cx===j,new C.dX0(i,j),!1,h))
p.push(new E.fm(o,"SKIN",h))}o=i.go
m=i.p2
l=m?"Quiz on":"Quiz"
v=B.a([new E.e7("Spin",o,new C.dX1(i),D.asq,A.aH,h),new E.fQ(A.nt,"Reset view",new C.dX2(i),A.c,h),new E.e7(l,m,new C.dX3(i),A.IV,A.aQ,h)],v)
if(t.q(0,"organ"))v.push(new E.e7("Heartbeat sound",i.ok,new C.dX4(i),R.ol,A.c3,h))
p.push(new E.fm(v,h,h))
return E.m5(A.c8,u,"A 3D human you can explore.\n\nDrag with one finger to turn the body all the way round. Pinch with two fingers to zoom in and out. Tap any part of the body to fly in close and read about it.\n\nUse the layer buttons to look inside: Skin, Muscles, Organs, Skeleton and Blood vessels. You can have several on at once. The skin turns see-through so you can see what is inside. Tap Skin again to make it solid or switch it off.\n\nReal 3D anatomy from BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International. The model is an adult male reference.\n\nThe list under the buttons names every part: tap a name to find it. In Organs you can watch the lungs breathe and the heart beat, and change the heart rate.\n\nTurn on Quiz and tap the part you are asked to find.",q,"BODY EXPLORER",B.w(p,A.l,h,A.e,A.P,0,A.p))}}
C.aPL.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.aPM.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bCX()}}
C.caZ.prototype={
l1(d,e){var w,v,u,t=this
if(t.b!=null)return
w=B.aD(e,"</script","<\\/script")
v=$.hT_
$.hT_=v+1
u="ngmy-body-viewer-"+v
$.xR()
$.qo().pG(u,new C.cb_(t,'<!doctype html>\n<html><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">\n<style>\nhtml,body{margin:0;height:100%;overflow:hidden;background:#07080f;touch-action:none;-webkit-user-select:none;user-select:none}\ncanvas{display:block;width:100%;height:100%;outline:none}\n#msg{position:fixed;left:0;right:0;top:46%;text-align:center;color:#8a93a6;font:600 13px -apple-system,Roboto,sans-serif;letter-spacing:.4px}\n</style></head>\n<body><div id="msg">Loading the body\u2026</div>\n<script>'+w+"</script>\n<script>\n(function(){\n'use strict';\nfunction post(m){ try{ parent.postMessage(m,'*'); }catch(e){} }\nwindow.addEventListener('error',function(e){ post({ngmyBody:'error',text:String(e.message||e)}); });\nvar THREE=window.THREE;\nvar renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});\nrenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));\nrenderer.outputColorSpace=THREE.SRGBColorSpace;\nrenderer.toneMapping=THREE.ACESFilmicToneMapping;\nrenderer.toneMappingExposure=0.88;\nrenderer.setClearColor(0x07080f,1);\ndocument.body.appendChild(renderer.domElement);\n\nvar scene=new THREE.Scene();\nvar camera=new THREE.PerspectiveCamera(19.3,1,0.05,30);\n\n// A soft studio environment so glossy parts have something to reflect.\n(function(){\n  var env=new THREE.Scene();\n  var sky=new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,\n    vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',\n    fragmentShader:'varying vec3 p;void main(){vec3 top=vec3(.50,.58,.78),mid=vec3(.20,.22,.28),bot=vec3(.06,.05,.05);vec3 c=p.y>0.?mix(mid,top,pow(p.y,.7)):mix(mid,bot,-p.y);gl_FragColor=vec4(c,1.);}'}));\n  env.add(sky);\n  function box(w,h,x,y,z,k,col){\n    var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));\n    m.material.color.multiplyScalar(k); m.position.set(x,y,z); m.lookAt(0,0,0); env.add(m);\n  }\n  box(5,4,-5,3.5,5,7,new THREE.Color(1,.93,.85));   // warm key softbox\n  box(3,6,6,1,2,3.2,new THREE.Color(.7,.8,1));      // cool fill\n  box(6,1.2,0,6,-3,4,new THREE.Color(1,1,1));       // top back strip\n  var pm=new THREE.PMREMGenerator(renderer);\n  scene.environment=pm.fromScene(env,0.03).texture;\n  pm.dispose();\n})();\n\nscene.add(new THREE.HemisphereLight(0xcfe0ff,0x3a2a22,0.22));\nvar key=new THREE.DirectionalLight(0xfff1e0,1.35); key.position.set(-1.6,2.4,3.2); scene.add(key);\nvar rim=new THREE.DirectionalLight(0x9ec5ff,0.9); rim.position.set(2.6,1.2,-2.6); scene.add(rim);\nvar fill=new THREE.DirectionalLight(0xffd9c4,0.35); fill.position.set(2.5,0.2,2); scene.add(fill);\n\n// Floor shadow.\n(function(){\n  var c=document.createElement('canvas'); c.width=c.height=128;\n  var g=c.getContext('2d'), r=g.createRadialGradient(64,64,4,64,64,62);\n  r.addColorStop(0,'rgba(0,0,0,.65)'); r.addColorStop(1,'rgba(0,0,0,0)');\n  g.fillStyle=r; g.fillRect(0,0,128,128);\n  var m=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.62),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));\n  m.rotation.x=-Math.PI/2; m.position.y=-0.002; scene.add(m);\n  window.__floor=m;\n})();\n\nvar pitchG=new THREE.Group(), yawG=new THREE.Group(), model=new THREE.Group();\nscene.add(pitchG); pitchG.add(yawG); yawG.add(model);\npitchG.add(window.__floor); // the shadow turns with the pitch only\n\nvar parts=[];            // {group,layer,fixed,anim,mesh,mat,center,color}\nvar S={layers:[],skinMode:2,tone:'#E2AE86',sel:null,bpm:72,spin:true,quiz:false};\nvar yaw=0.5,pitch=0.05,zoom=1,zoomGoal=1,idle=0,t=0;\nvar target=new THREE.Vector3(0,0.5,0),targetGoal=new THREE.Vector3(0,0.5,0);\nvar DIST=3.2;\n\nfunction ghostMat(){\n  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,\n    vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',\n    fragmentShader:'varying vec3 n;varying vec3 v;uniform float k;void main(){float r=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(.67,.82,.94,(.035+.34*r)*k);}',\n    uniforms:{k:{value:1}}});\n}\n// Inside parts: at every point the surface is lit on the side that faces you (the same at every corner, so it stays smooth).\nfunction faceYou(m){ m.onBeforeCompile=function(sh){\n  sh.vertexShader=sh.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>'+String.fromCharCode(10)+' if(dot(transformedNormal,-(modelViewMatrix*vec4(position,1.0)).xyz)<0.0) transformedNormal=-transformedNormal;');\n  sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); }; return m; }\nfunction makeMat(layer,color,fixed,group){\n  var c=new THREE.Color(color);\n  var m;\n  if(layer==='skin'){\n    if(group==='Hair'){\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:1,sheenRoughness:.35,sheenColor:new THREE.Color(0x8a6a50),side:THREE.DoubleSide});\n    }else{\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:.8,sheenRoughness:.4,sheenColor:new THREE.Color(0xffb59c),clearcoat:.1,clearcoatRoughness:.45,envMapIntensity:.5,side:THREE.DoubleSide});\n      m.onBeforeCompile=function(sh){ sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); };\n      m.emissive=c.clone().multiplyScalar(.05); // light that scatters inside skin\n    }\n  }else if(layer==='muscle'){\n    c.multiplyScalar(.72);\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.4,sheen:.3,sheenRoughness:.5,sheenColor:new THREE.Color(0xc02a20),side:THREE.DoubleSide});\n  }else if(layer==='organ'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,clearcoat:.3,clearcoatRoughness:.35,sheen:.5,sheenRoughness:.4,sheenColor:new THREE.Color(0xffa0a0),side:THREE.DoubleSide});\n  }else if(layer==='bone'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.18,clearcoatRoughness:.5,side:THREE.DoubleSide});\n  }else{\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.45,metalness:0,clearcoat:.3,clearcoatRoughness:.3,side:THREE.DoubleSide});\n  }\n  if(layer!=='skin'||group==='Hair'||group==='Eyes'||group==='Lips') faceYou(m);\n  return m;\n}\n\nvar LAYERS=['skin','muscle','organ','bone','vessel'];\nfunction load(bytes){\n  var buf=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);\n  var d=new DataView(buf), o=4, n=d.getUint32(o,true); o+=4;\n  var heads=[];\n  for(var i=0;i<n;i++){\n    var len=d.getUint8(o++), name='';\n    for(var k=0;k<len;k++) name+=String.fromCharCode(d.getUint8(o+k));\n    o+=len;\n    var layer=d.getUint8(o++), r=d.getUint8(o),g=d.getUint8(o+1),b=d.getUint8(o+2); o+=3;\n    var anim=d.getUint8(o++), nv=d.getUint32(o,true); o+=4; var nt=d.getUint32(o,true); o+=4;\n    heads.push({name:name,layer:LAYERS[layer],color:(r<<16)|(g<<8)|b,anim:anim,nv:nv,nt:nt});\n  }\n  for(var gi=0;gi<heads.length;gi++){\n    var h=heads[gi];\n    var pos16=new Int16Array(buf.slice(o,o+h.nv*6)); o+=h.nv*6;\n    var idx=new Uint16Array(buf.slice(o,o+h.nt*6)); o+=h.nt*6;\n    var pos=new Float32Array(h.nv*3);\n    var minx=1e9,miny=1e9,minz=1e9,maxx=-1e9,maxy=-1e9,maxz=-1e9,sx=0,sy=0,sz=0;\n    for(var v=0;v<h.nv;v++){\n      var x=pos16[v*3]/30000,y=pos16[v*3+1]/30000,z=pos16[v*3+2]/30000;\n      pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;\n      if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y;if(z<minz)minz=z;if(z>maxz)maxz=z;\n      sx+=x;sy+=y;sz+=z;\n    }\n    var cx=sx/Math.max(1,h.nv),cy=sy/Math.max(1,h.nv),cz=sz/Math.max(1,h.nv);\n    // Move the points so the part's own centre is the origin; the heart and lungs can then grow from their middle.\n    for(var v2=0;v2<h.nv;v2++){pos[v2*3]-=cx;pos[v2*3+1]-=cy;pos[v2*3+2]-=cz;}\n    var geo=new THREE.BufferGeometry();\n    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));\n    geo.setIndex(new THREE.BufferAttribute(idx,1));\n    if(h.layer==='skin'&&h.name!=='Hair'&&h.name!=='Eyes'&&h.name!=='Lips'){ geo.computeVertexNormals(); } else { tensorNormals(geo); }\n    geo.computeBoundingSphere();\n    var fixed=(h.name==='Hair'||h.name==='Lips'||h.name==='Eyes');\n    var mat=makeMat(h.layer,h.layer==='organ'&&h.name==='Lungs'?0xE6A2AC:h.color,fixed,h.name);\n    var mesh=new THREE.Mesh(geo,mat);\n    mesh.position.set(cx,cy,cz);\n    mesh.userData.part=gi;\n    model.add(mesh);\n    var back=null;\n    parts.push({group:h.name,layer:h.layer,fixed:fixed,back:back,anim:h.anim,mesh:mesh,mat:mat,ghost:null,center:new THREE.Vector3(cx,cy,cz),\n      min:new THREE.Vector3(minx,miny,minz),max:new THREE.Vector3(maxx,maxy,maxz),color:h.color});\n  }\n  weldSkin();\n  document.getElementById('msg').style.display='none';\n  applyState();\n  post({ngmyBody:'parts',count:parts.length});\n}\n\n// The skin comes in several pieces (head, neck, chest, arms...). Smooth the shading across the joins.\n// The main direction of the surface at every point: it does not matter which way a triangle was wound.\nfunction tensorNormals(geo){\n  var pos=geo.attributes.position.array, idx=geo.index.array, nv=pos.length/3;\n  var T=new Float64Array(nv*6);\n  for(var t=0;t<idx.length;t+=3){\n    var a=idx[t],b=idx[t+1],d=idx[t+2];\n    var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n    var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n    var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx, ar=Math.hypot(nx,ny,nz);\n    if(ar<1e-14) continue;\n    var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n    for(var q=0;q<3;q++){ var k=ids[q]*6; T[k]+=ar*tx*tx; T[k+1]+=ar*tx*ty; T[k+2]+=ar*tx*tz; T[k+3]+=ar*ty*ty; T[k+4]+=ar*ty*tz; T[k+5]+=ar*tz*tz; }\n  }\n  var nrm=new Float32Array(nv*3);\n  for(var v=0;v<nv;v++){\n    var k2=v*6, x=.577,y=.577,z=.577;\n    for(var it=0;it<10;it++){\n      var X=T[k2]*x+T[k2+1]*y+T[k2+2]*z, Y=T[k2+1]*x+T[k2+3]*y+T[k2+4]*z, Z=T[k2+2]*x+T[k2+4]*y+T[k2+5]*z;\n      var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n    }\n    nrm[v*3]=x; nrm[v*3+1]=y; nrm[v*3+2]=z;\n  }\n  geo.setAttribute('normal',new THREE.BufferAttribute(nrm,3));\n}\n\nfunction weldSkin(){\n  var map=new Map(), list=[];\n  function key(x,y,z){ return Math.round(x*20000)+','+Math.round(y*20000)+','+Math.round(z*20000); }\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.layer!=='skin'||p.group==='Hair'||p.group==='Eyes'||p.group==='Lips') continue;\n    var pos=p.mesh.geometry.attributes.position.array, idx=p.mesh.geometry.index.array, c=p.center;\n    var keys=new Array(pos.length/3);\n    for(var v=0;v<keys.length;v++){\n      var k=key(pos[v*3]+c.x,pos[v*3+1]+c.y,pos[v*3+2]+c.z), e=map.get(k);\n      if(!e){ e=[0,0,0,0,0,0,0,0,0]; map.set(k,e); }\n      keys[v]=e;\n    }\n    for(var t=0;t<idx.length;t+=3){\n      var a=idx[t],b=idx[t+1],d=idx[t+2];\n      var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n      var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n      var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      var ar=Math.hypot(nx,ny,nz); if(ar<1e-14) continue;\n      var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n      for(var q=0;q<3;q++){\n        var e2=keys[ids[q]];\n        e2[0]+=nx; e2[1]+=ny; e2[2]+=nz;                       // with the way each triangle faces\n        e2[3]+=ar*tx*tx; e2[4]+=ar*tx*ty; e2[5]+=ar*tx*tz; e2[6]+=ar*ty*ty; e2[7]+=ar*ty*tz; e2[8]+=ar*tz*tz; // and without\n      }\n    }\n    list.push({p:p,keys:keys});\n  }\n  // The surface's main direction at each point does not care which way a stray triangle faces; the majority sets the sign.\n  for(var j=0;j<list.length;j++){\n    var L=list[j], nrm=L.p.mesh.geometry.attributes.normal;\n    for(var v2=0;v2<L.keys.length;v2++){\n      var e3=L.keys[v2];\n      if(!e3.done){\n        var x=.577,y=.577,z=.577;\n        for(var it=0;it<10;it++){\n          var X=e3[3]*x+e3[4]*y+e3[5]*z, Y=e3[4]*x+e3[6]*y+e3[7]*z, Z=e3[5]*x+e3[7]*y+e3[8]*z;\n          var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n        }\n        if(x*e3[0]+y*e3[1]+z*e3[2]<0){ x=-x; y=-y; z=-z; }\n        e3.n=[x,y,z]; e3.done=true;\n      }\n      nrm.setXYZ(v2,e3.n[0],e3.n[1],e3.n[2]);\n    }\n    nrm.needsUpdate=true;\n  }\n}\n\nfunction innerOn(){ return S.layers.length>0; }\nfunction partOn(p){ return p.layer==='skin' ? S.skinMode>0 : S.layers.indexOf(p.layer)>=0; }\nvar tmpC=new THREE.Color();\nfunction applyState(){\n  var tone=new THREE.Color(S.tone);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i], on=partOn(p);\n    var ghost=p.layer==='skin'&&S.skinMode===1;\n    p.mesh.visible=on;\n    if(!on) continue;\n    if(ghost){\n      if(!p.ghost) p.ghost=ghostMat();\n      p.mesh.material=p.ghost;\n      p.mesh.renderOrder=5;\n      continue;\n    }\n    p.mesh.material=p.mat;\n    p.mesh.renderOrder=0;\n    if(p.layer==='skin'&&!p.fixed){ p.mat.color.copy(tone); if(p.mat.emissive) p.mat.emissive.copy(tone).multiplyScalar(.05); }\n    var a=1;\n    if(S.sel&&p.group!==S.sel) a*= p.layer==='skin'?0.6:0.3;\n    p.mat.opacity=a; p.mat.transparent=a<1; p.mat.depthWrite=a>=1; p.mat.needsUpdate=true;\n  }\n}\n\nfunction focusOn(group){\n  idle=0;\n  if(!group){ targetGoal.set(0,0.5,0); zoomGoal=1; return; }\n  var mn=new THREE.Vector3(9,9,9), mx=new THREE.Vector3(-9,-9,-9), n=0;\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.group!==group) continue;\n    var g=p.mesh.geometry; g.computeBoundingBox(); var bb=g.boundingBox;\n    mn.min(bb.min.clone().add(p.center)); mx.max(bb.max.clone().add(p.center)); n++;\n  }\n  if(!n) return;\n  var c=mn.clone().add(mx).multiplyScalar(.5), sz=Math.max(mx.x-mn.x,mx.y-mn.y);\n  targetGoal.copy(c);\n  zoomGoal=Math.min(7,Math.max(1,0.62/Math.max(sz,0.06)));\n}\n\nwindow.addEventListener('message',function(e){\n  var m=e.data; if(!m||typeof m!=='object') return;\n  try{\n    if(m.t==='init'){ load(m.data); }\n    else if(m.t==='state'){ for(var k in m) if(k!=='t') S[k]=m[k]; applyState(); }\n    else if(m.t==='focus'){ focusOn(m.group); }\n    else if(m.t==='reset'){ yaw=0.5; pitch=0.05; zoomGoal=1; targetGoal.set(0,0.5,0); idle=0; }\n    else if(m.t==='shot'){ render(); post({ngmyBody:'shot',data:renderer.domElement.toDataURL('image/png')}); }\n  }catch(err){ post({ngmyBody:'error',text:String(err&&err.stack||err)}); }\n});\n\n// \u2500\u2500 Touch and mouse: drag to turn, pinch to zoom, tap to pick \u2500\u2500\nvar pts={}, startPos=null, moved=false, pinch0=0, zoom0=1;\nvar el=renderer.domElement;\nel.addEventListener('pointerdown',function(e){\n  el.setPointerCapture(e.pointerId); pts[e.pointerId]={x:e.clientX,y:e.clientY}; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length===1){ startPos={x:e.clientX,y:e.clientY}; moved=false; }\n  if(ids.length===2){ var a=pts[ids[0]],b=pts[ids[1]]; pinch0=Math.hypot(a.x-b.x,a.y-b.y); zoom0=zoomGoal; moved=true; }\n});\nel.addEventListener('pointermove',function(e){\n  var p=pts[e.pointerId]; if(!p) return; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length>=2){\n    pts[e.pointerId]={x:e.clientX,y:e.clientY};\n    var a=pts[ids[0]],b=pts[ids[1]]; var d=Math.hypot(a.x-b.x,a.y-b.y);\n    if(pinch0>0) zoomGoal=Math.min(8,Math.max(0.6,zoom0*d/pinch0));\n    return;\n  }\n  var dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY;\n  if(startPos&&Math.hypot(e.clientX-startPos.x,e.clientY-startPos.y)>6) moved=true;\n  yaw-=dx*0.011; pitch=Math.min(1.2,Math.max(-1.2,pitch+dy*0.008));\n});\nfunction up(e){\n  var had=pts[e.pointerId]; delete pts[e.pointerId];\n  if(had&&!moved&&Object.keys(pts).length===0&&e.type==='pointerup') tap(e.clientX,e.clientY);\n  if(Object.keys(pts).length===0) startPos=null;\n}\nel.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);\nel.addEventListener('wheel',function(e){ e.preventDefault(); zoomGoal=Math.min(8,Math.max(0.6,zoomGoal*(e.deltaY<0?1.1:0.91))); idle=0; },{passive:false});\n\nvar ray=new THREE.Raycaster();\nfunction tap(x,y){\n  idle=0;\n  var r=el.getBoundingClientRect();\n  ray.setFromCamera(new THREE.Vector2(((x-r.left)/r.width)*2-1,-((y-r.top)/r.height)*2+1),camera);\n  var list=[];\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i];\n    if(!p.mesh.visible) continue;\n    if(p.layer==='skin'&&innerOn()) continue;\n    list.push(p.mesh);\n  }\n  var hits=ray.intersectObjects(list,false);\n  var g=null;\n  if(hits.length){ g=parts[hits[0].object.userData.part].group; }\n  post({ngmyBody:'pick',group:g});\n}\n\nfunction resize(){\n  var w=window.innerWidth||el.clientWidth, h=window.innerHeight||el.clientHeight;\n  renderer.setSize(w,h,false);\n  camera.aspect=w/Math.max(1,h);\n  // Keep the whole body in view on a narrow screen as well as a wide one.\n  camera.fov=19.3;\n  if(camera.aspect<0.62){ camera.fov=2*Math.atan(Math.tan(19.3*Math.PI/360)*(0.62/camera.aspect))*180/Math.PI; }\n  camera.updateProjectionMatrix();\n}\nwindow.addEventListener('resize',resize); resize();\n\nvar last=performance.now();\nfunction render(){\n  var beat=(t*S.bpm/60)%1;\n  var heart=1+0.16*Math.exp(-beat*7)+0.09*Math.exp(-Math.pow((beat-0.28)*9,2));\n  var breath=1+0.05*Math.sin(t*1.3);\n  var pulse=0.5+0.5*Math.sin(t*6);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(!p.mesh.visible) continue;\n    var s=p.anim===1?heart:(p.anim===2?breath:1); p.mesh.scale.setScalar(s);\n    if(p.mesh.material===p.mat){\n      if(p.group===S.sel){ p.mat.emissive.setRGB(.35*(.6+.4*pulse),.3*(.6+.4*pulse),.3*(.6+.4*pulse)); }\n      else if(p.layer==='skin'&&!p.fixed&&p.group!=='Hair'){ p.mat.emissive.copy(p.mat.color).multiplyScalar(.05); }\n      else { p.mat.emissive.setRGB(0,0,0); }\n    }\n  }\n  yawG.rotation.y=yaw; pitchG.rotation.x=pitch;\n  model.position.set(-target.x,-target.y,-target.z);\n  camera.position.set(0,0,DIST); camera.lookAt(0,0,0);\n  if(camera.zoom!==zoom){ camera.zoom=zoom; camera.updateProjectionMatrix(); }\n  window.__floor.position.y=-target.y-0.002;\n  renderer.render(scene,camera);\n}\nfunction frame(now){\n  requestAnimationFrame(frame);\n  var dt=Math.min(0.05,(now-last)/1000); last=now;\n  t+=dt; idle+=dt;\n  if(S.spin&&idle>1.5&&!S.sel) yaw+=dt*0.35;\n  var k=1-Math.exp(-dt*5);\n  zoom+=(zoomGoal-zoom)*k;\n  target.x+=(targetGoal.x-target.x)*k; target.y+=(targetGoal.y-target.y)*k; target.z+=(targetGoal.z-target.z)*k;\n  if(parts.length) render();\n}\nrequestAnimationFrame(frame);\npost({ngmyBody:'ready'});\n})();\n</script></body></html>"),!0)
v=window
v.toString
t.d=B.fM(v,"message",new C.cb0(t),!1,x.gA)
t.b=u},
fm(d,e){var w,v
try{w=this.c
if(w!=null){w=B.Sr(w.contentWindow)
if(w!=null)J.al2(w,e,"*")}}catch(v){}}}
C.z7.prototype={}
C.DB.prototype={}
C.o8.prototype={}
C.bgl.prototype={}
C.WK.prototype={
R(){var w=x.N,v=x.y,u=x.S
return new C.aH_(B.S(w,x.a2),B.a([],x.cB),B.S(w,v),B.S(w,v),B.S(w,u),A.aA,A.J,A.J,B.aT(u),$,A.bG,0,B.a([],x.X),null,null)}}
C.aH_.prototype={
Y(){var w=this
w.a5()
w.mz()
w.afT()
$.aS.ry$.push(new C.dYN(w))},
afT(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$afT=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$afT)
case 6:q=e.nX("ngmy_circuit_passed_v1")
r=q==null?A.M:q
if(s.c!=null)s.l(new C.dYr(s,r))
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
return B.i($async$afT,v)},
agf(d){return this.cbe(d)},
cbe(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$agf=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.cx.K(0,d)
u=3
w=6
return B.b(B.aB(),$async$agf)
case 6:r=f
q=s.cx
p=B.a3(q).k("ks<cl.E,n>")
q=B.B(new B.ks(q,new C.dYu(),p),p.k("L.E"))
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
return B.i($async$agf,v)},
aBw(d,e,f,g){var w="c"+this.y++,v=new C.DB(w,e,f,g)
this.d.n(0,w,v)
return v},
n7(d,e,f){return this.aBw(0,e,f,0)},
afb(d,e){var w
if(D.B5.h(0,d.b).d===2)w=e===0?-14:14
else w=0
return d.c.a3(0,new B.m(-36,w))},
uR(d,e){var w,v,u,t
for(w=this.e,v=w.length,u=0;u<v;++u){t=w[u]
if(t.b===d&&t.c===e){w=this.f.h(0,t.a)
return w===!0}}return!1},
aY5(d){var w,v,u,t,s,r,q,p,o,n=this,m=d==null?n.fp$:d
for(w=n.d,v=n.f,u=n.r,t=0;t<12;++t){for(s=new B.dy(w,w.r,w.e),r=!1;s.A();){q=s.d
switch(q.b){case"switch":p=u.h(0,q.a)
o=p===!0
break
case"clock":o=(A.n.ed(m,D.d45[A.n.F(q.d,4)])&1)===0
break
case"and":p=q.a
o=n.uR(p,0)&&n.uR(p,1)
break
case"or":p=q.a
o=n.uR(p,0)||n.uR(p,1)
break
case"xor":p=q.a
o=n.uR(p,0)!==n.uR(p,1)
break
case"nand":p=q.a
o=!(n.uR(p,0)&&n.uR(p,1))
break
case"nor":p=q.a
o=!(n.uR(p,0)||n.uR(p,1))
break
case"not":o=!n.uR(q.a,0)
break
default:o=n.uR(q.a,0)}q=q.a
if(v.h(0,q)!==o){v.n(0,q,o)
r=!0}}if(!r)break}},
bWL(){return this.aY5(null)},
mS(d){var w,v,u,t,s,r,q,p,o,n=this
n.bWL()
if(!n.ax)return
for(w=n.d,w=new B.bb(w,B.a3(w).k("bb<2>")).gad(0),v=new B.eu(w,new C.dYO()),u=n.f,t=n.w,s=0;v.A();){r=w.gO(0).a
if(u.h(0,r)===!0){q=n.fp$
p=t.h(0,r)
q=q-(p==null?-1000:p)>240}else q=!1
if(q){t.n(0,r,n.fp$)
o=s+1
G.dI(520+90*A.n.F(s,4),"",200,0,0.25,"square")
s=o}}},
aBx(d){var w=this
w.d.a7(0)
A.d.a7(w.e)
w.f.a7(0)
w.r.a7(0)
w.cy=null},
mB(d,e){var w=this.x
return new B.m(d*w.a,e*w.b)},
axF(d){var w=this
if(w.x.B(0,A.aA)){$.aS.ry$.push(new C.dYp(w,d))
return}w.l(new C.dYq(w,d))},
cHG(d){this.l(new C.dYv(this,d,$.bKQ()[d]))},
cg3(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.ay
if(a0==null)return
w=$.bKQ()[a0]
v=d.d
u=B.a3(v).k("bb<2>")
t=u.k("X<L.E>")
s=t.k("L.E")
r=B.B(new B.X(new B.bb(v,u),new C.dYk(),t),s)
A.d.aZ(r,new C.dYl())
q=B.B(new B.X(new B.bb(v,u),new C.dYm(w),t),s)
v=w.c
if(r.length<v||q.length===0){d.l(new C.dYn(d,w))
return}u=d.r
p=B.dD(u,x.N,x.y)
t=x.s
o=B.a([],t)
for(s=A.n.dJ(1,v),n=w.d,m=d.f,l=x.f7,k=0;k<s;++k){j=B.a([],l)
for(i=0;i<v;++i)j.push((A.n.hc(k,i)&1)===1)
for(i=0;i<v;++i)u.n(0,r[i].a,j[i])
d.aY5(0)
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
d.l(new C.dYo(d,o,a0))},
aCC(d){var w,v,u,t,s=this.d,r=B.a3(s).k("bb<2>")
s=B.B(new B.bb(s,r),r.k("L.E"))
r=B.T(s).k("dp<1>")
s=new B.dp(s,r)
s=new B.bQ(s,s.gI(0),r.k("bQ<aj.E>"))
w=d.a
r=r.k("aj.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
cpM(d){var w,v,u,t,s,r=this.d,q=B.a3(r).k("bb<2>")
r=B.B(new B.bb(r,q),q.k("L.E"))
q=B.T(r).k("dp<1>")
r=new B.dp(r,q)
r=new B.bQ(r,r.gI(0),q.k("bQ<aj.E>"))
w=d.a
v=d.b
q=q.k("aj.E")
while(r.A()){u=r.d
if(u==null)u=q.a(u)
t=u.c
s=w-(t.a+36)
t=v-(t.b+0)
if(Math.sqrt(s*s+t*t)<=24)return u.a}return null},
c6R(d){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=this.d,w=new B.dy(w,w.r,w.e),v=d.a,u=d.b,t=null,s=44;w.A();){r=w.d
q=D.B5.h(0,r.b).d
for(p=r.a,o=0;o<q;++o){n=this.afb(r,o)
m=v-n.a
n=u-n.b
l=Math.sqrt(m*m+n*n)
if(l<s){t=new B.y(p,o)
s=l}}}return t},
bVv(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(w=this.e,v=a0.a,u=a0.b,t=this.d,s=0;s<w.length;++s){r=w[s]
q=t.h(0,r.a)
p=t.h(0,r.b)
if(q==null||p==null)continue
for(o=r.c,n=0;n<=24;++n){m=q.c
l=m.a+36
m=m.b+0
k=this.afb(p,o)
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
cg5(d){var w,v,u,t=this,s=t.aCC(d)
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
t.l(new C.dYw())
return}u=t.bVv(d)
if(u!=null)t.l(new C.dYx(t,u))
else t.l(new C.dYy(t))},
aAl(d){return this.caa(d)},
caa(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$aAl=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:s=t.aCC(d)
if(s==null){w=1
break}B.jL()
t.l(new C.dYt(t,s))
case 1:return B.h(u,v)}})
return B.i($async$aAl,v)},
bHR(d){if(this.x.B(0,A.aA))return
this.l(new C.dYj(this,d,A.cX))
B.f2()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:i.d.h(0,g)
g=i.ay
w=g==null?h:$.bKQ()[g]
g=x.p
v=B.a([B.aI(h,h,h,h,B.V(i.ax?R.ol:A1.u6,A.ab,h,h,h,21),h,h,h,new C.dYH(i),h,h,h,h,"Sound",h)],g)
u=B.a([],g)
if(w!=null){t=B.o(16)
s=A.cx.j(0.14)
r=B.K(A.cx.j(0.5),A.r,1)
q=B.a([B.c("Challenge: "+w.a,h,h,h,h,h,h,D.fNi,h,h,h),B.c(w.b,h,h,h,h,h,h,A.XC,h,h,h)],g)
p=i.ch
if(p.length!==0)q.push(new B.C(A.kR,B.c(p,h,h,h,h,h,h,B.l(h,h,i.CW?A.bf:A.f1,h,h,h,h,h,h,h,h,12,h,h,A.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),h))
u.push(B.q(h,B.A(B.a([B.E(B.w(q,A.B,h,A.e,A.i,0,A.p),1),B.bI(D.heA,h,i.gcg2(),B.bp(A.cx,h,h,h,h,h,h,h,h,h,h,A.cp))],g),A.l,h,A.e,A.i,0,h,h),A.f,h,h,new B.p(s,h,r,t,h,h,A.m),h,h,h,U.PE,D.bI5,h,h,1/0))}u.push(B.E(B.cg(new C.dYI(i)),1))
if(f!=null){t=B.o(14)
s=A.c.j(0.06)
r=f.b
u.push(B.q(h,B.c(D.B5.h(0,r).a+": "+D.B5.h(0,r).e,h,h,h,h,h,h,Aj.uH,h,h,h),A.f,h,h,new B.p(s,h,h,t,h,h,A.m),h,h,h,A.a2q,A.bS,h,h,1/0))}u=B.w(u,A.l,h,A.e,A.i,0,A.p)
t=B.a([],g)
for(s=D.B5.gdV(D.B5),s=s.gad(s);s.A();){r=s.gO(s)
q=new B.aO(13,13)
p=r.b
o=p.c
n=o.j(0.16)
m=new B.ax(o.j(0.5),1,A.r,-1)
t.push(B.aA(h,B.q(h,B.w(B.a([B.V(p.b,o,h,h,h,20),A.bs,B.c(p.a,h,h,h,h,h,h,D.b_7,h,h,h)],g),A.l,h,A.e,A.P,0,A.p),A.f,h,h,new B.p(n,h,new B.bE(m,m,m,m),new B.bc(q,q,q,q),h,h,A.m),h,h,h,A.eW,A.Di,h,h,58),A.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.dYJ(i,r),h,h,h,h,h,h,!1,A.a4))}s=B.a([],g)
for(l=0;l<4;++l){k=D.dC6[l]
s.push(new E.fQ(A.Rs,k.b,new C.dYK(i,k),A.cx,h))}s.push(new E.fQ(I.xu,"Clear",new C.dYL(i),A.c3,h))
r=B.a([],g)
for(j=0;q=$.bKQ(),j<6;++j){q=q[j]
p=i.cx.q(0,j)?A.e3:A.ma
o=i.ay
n=i.cx.q(0,j)?A.bf:A.bw
r.push(new E.e7(q.a,o===j,new C.dYM(i,j),p,n,h))}return E.m5(A.cx,v,"This is how computers think. A signal is either ON or OFF, and logic gates decide what comes next.\n\nPut parts on the board from the shelf. Drag from the right dot of one part to a left dot of another to connect them. Wires turn yellow when the signal on them is ON. Tap a Switch to flip it. Tap a wire to cut it. Press and hold a part to remove it.\n\nTap a part to read its rule. Try the Examples (including a half adder, which adds two bits, and a memory that remembers). Then try the Challenges: build the circuit that does the job, and press Check.",u,"CIRCUIT LAB",B.w(B.a([new E.fm(t,"PARTS",h),new E.fm(s,"TRY",h),new E.fm(r,"TASKS",h)],g),A.l,h,A.e,A.P,0,A.p))}}
C.bgD.prototype={
a6(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=a6.a,a4=a6.b
$.U()
w=B.M()
w.r=D.aij.gp(0)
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
i=a3.afb(l,o.c)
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
n.b=A.af
n.c=9
n.r=A.bw.j(0.28).gp(0)
n.y=O.p4
a5.ae(f,n)}n=new B.ar(A.V,A.S,A.X,A.Y,A.W)
n.b=A.af
n.c=3.2
n.d=A.bI
n.r=(h?A.eL:A.bx).gp(0)
a5.ae(f,n)}a0=a3.as
if(a0!=null&&q.h(0,a0)!=null){a1=q.h(0,a0).c.a3(0,D.KS)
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
s.b=A.af
s.c=3
s.r=A.ab.gp(0)
a5.ae(r,s)}for(a3=new B.dy(q,q.r,q.e);a3.A();)this.cg4(a5,a3.d)},
cg4(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.b,e=D.B5.h(0,f)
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
q.b=A.af
q.c=r?2.6:1.2
q.r=(r?A.c:A.c.j(0.35)).gp(0)
d.aq(s,q)
if(f==="switch"){v=w.r.h(0,v)
l=v===!0?F.pb:D.bYd}else l=e.b
k=C.hsb(B.lF(l.a),30,A.c,l.b,g,A.C)
v=a0.c
q=k.b
p=q.c
q=q.a.c
k.a6(d,v.aH(0,new B.m(p/2,q.gb5(q)/2)))
j=C.hsb(e.a,10.5,A.c,g,g,A.C)
j.a6(d,a0.c.a3(0,new B.m(-j.b.c/2,38)))
e=e.d
if(e===0||f==="led"||f==="buzzer")f=u?"ON":"OFF"
else f=""
i=C.hsb(f,9,u?A.eL:A.bX,g,g,A.u)
i.a6(d,a0.c.a3(0,new B.m(-i.b.c/2,51)))
for(h=0;h<e;++h)this.b4b(d,w.afb(a0,h),o)
this.b4b(d,a0.c.a3(0,D.KS),o)},
b4b(d,e,f){var w
$.U()
w=B.M()
w.r=D.aij.gp(0)
d.P(e,8.5,w)
w=B.M()
w.b=A.af
w.c=2.2
w.r=f.gp(0)
d.P(e,8.5,w)
w=B.M()
w.r=A.c.gp(0)
d.P(e,3.2,w)},
aE(d){return!0}}
C.aPQ.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bDn.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bD1()}}
C.P4.prototype={
R(){return new C.aHf(B.m4(0,null,null))}}
C.LX.prototype={
a9(){return"_UnfoldStyle."+this.b}}
C.BA.prototype={}
C.aHf.prototype={
Y(){this.a5()
B.bN(A.q0,C.iKW(),x.H)},
cgb(d,e){var w=this,v=w.e
if(v.f.length!==0){v=v.gcr(0).at
v.toString
w.f=v}w.l(new C.e3M(w,e))},
c8P(){var w=this
w.e.t()
w.e=B.m4(w.f,null,null)
w.l(new C.e3L(w))},
t(){this.e.t()
this.a4()},
C(d){var w=this,v=null,u=w.d,t=u==null,s=t&&B.R(d).ax.a===A.de?A.c:A.c7
return B.pk(t,B.c6(v,s,t?new C.bxf(w.e,w.gcga(w),new C.e3N(d),v):new C.aLI(u,new B.b9(u.b,x.W)),v,!1,!1,v,!1),new C.e3O(w,u),x.K)}}
C.byU.prototype={}
C.bxf.prototype={
b4c(d,e,f){var w=null,v=B.c(d,w,w,w,w,w,w,B.l(w,w,f?A.bA:A.c,w,w,w,w,w,w,w,w,12.5,w,w,A.u,w,w,!0,w,1.6,w,w,w,w,w,w),w,w,w)
return new B.C(X.a2R,B.w(B.a([v,A.bs,B.c(e,w,w,w,w,w,w,B.l(w,w,f?A.cy:A.c.j(0.5),w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.B,w,A.e,A.i,0,A.p),w)},
C(d){var w,v,u,t=this,s=null,r=B.R(d).ax.a===A.de,q=B.aH(d,A.dM,x.w).w,p=B.aI(s,s,s,s,B.V(A.eI,r?A.bA:A.ab,s,s,s,20),s,s,D.hSk,t.e,s,s,s,s,s,s)
if(r)w=new B.p(A.c,s,s,B.o(14),A.JF,s,A.m)
else{w=B.a([A.aH.j(0.22),A.aH.j(0.06)],x.O)
v=B.o(14)
w=new B.p(s,s,B.K(A.aH.j(0.75),A.r,1.6),v,B.a([new B.ac(0,A.G,A.aH.j(0.22),A.J,8)],x.V),new B.a7(A.ax,A.aC,A.w,w,s,s),A.m)}v=B.c("\ud83e\uddea Core Protocol",s,s,s,s,s,s,B.l(s,s,r?A.bA:A.c,s,s,s,s,s,s,s,s,15,s,s,A.u,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)
u=x.p
w=B.A(B.a([p,B.E(B.at(B.q(s,B.w(B.a([v,B.c("Play, make things, keep them.",s,s,s,s,s,s,B.l(s,s,r?A.cy:A.aR,s,s,s,s,s,s,s,s,10.5,s,s,s,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)],u),A.l,s,A.e,A.P,0,A.p),A.f,s,s,w,s,s,D.hSp,s,A6.apf,s,s,s),s,s,s),1),A.uB],u),A.l,s,A.e,A.i,0,s,s)
v=t.b4c("STUDIOS","Play, make things, and keep what you make",r)
$.bKR()
return B.bn(!1,B.w(B.a([B.E(B.vd(0,s,A.t,t.c,A.y,s,s,s,s,s,!1,s,A.ah,!1,B.a([new B.nD(new B.Q(8,q.r.b+6,8,4),new B.l6(w,s),s),new B.l6(v,s),new B.nD(A.ih,B.QP(new B.pn(new C.fkM(d),9,!0,!0,!0,0,B.tN(),s),D.aXS),s),new B.l6(t.b4c("SCENES","Each one is a studio too: change the style, colours and words",r),s),new B.nD(D.bIe,B.QP(new B.pn(new C.fkN(t),6,!0,!0,!0,0,B.tN(),s),D.aXS),s)],u)),1)],u),A.l,s,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!1)}}
C.ahQ.prototype={
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m.d
if(B.R(d).ax.a===A.de){w=B.o(20)
v=(A.n.ao(o.c,3)&1)===0
u=B.a8Z(v?A.aH:A.bj,20)
v=v?A.aH:A.bj
return B.aE(!1,A.a3,!0,n,B.aN(!1,w,!0,B.eL(B.w(B.a([new B.WI(v,44,m.c,n,n),A.N,B.c(m.a,n,2,A.a2,n,n,n,D.fTI,A.K,n,n),A.cR,B.c(m.b,n,2,A.a2,n,n,n,D.fWD,A.K,n,n)],x.p),A.l,n,A.ba,A.i,0,A.p),n,u,n,A.DA,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.ai)}w=B.o(20)
v=B.o(20)
u=B.ap(L.mw,l,0.3)
u.toString
t=x.O
u=B.a([u,D.alE],t)
s=B.K(l.j(0.6),A.r,1.2)
r=x.V
q=B.a([new B.ac(-4,A.G,l.j(0.22),A.J,14)],r)
p=B.ap(l,A.v,0.45)
p.toString
t=B.a([l,p],t)
r=B.a([new B.ac(0,A.G,l.j(0.5),A.J,12)],r)
return B.aE(!1,A.a3,!0,n,B.aN(!1,w,!0,B.eL(B.w(B.a([B.q(n,B.V(m.c,A.c,n,n,n,24),A.f,n,n,new B.p(n,n,n,n,r,new B.a7(A.ax,A.aC,A.w,t,n,n),A.a6),n,44,n,n,n,n,n,44),A.N,B.c(m.a,n,2,A.a2,n,n,n,B.l(n,n,l,n,n,n,n,n,n,n,n,10.5,n,n,A.u,n,1.15,!0,n,0.5,n,n,n,n,n,n),A.K,n,n),A.cR,B.c(m.b,n,2,A.a2,n,n,n,B.l(n,n,A.c.j(0.6),n,n,n,n,n,n,n,n,9.5,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),A.K,n,n)],x.p),A.l,n,A.ba,A.i,0,A.p),n,new B.p(n,n,s,v,q,new B.a7(A.ax,A.aC,A.w,u,n,n),A.m),n,A.DA,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.ai)}}
C.agD.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.d,j=k.d,i=B.R(d).ax.a===A.de,h=(A.n.ao(this.c,3)&1)===0?A.aH:A.bj,g=B.o(20)
if(i)w=B.a8Z(h,20)
else{w=B.o(20)
v=B.ap(L.mw,A.d.gH(j),0.24)
v.toString
v=B.a([v,D.alE],x.O)
v=new B.p(l,l,B.K(A.d.gH(j).j(0.35),A.r,1),w,B.a([new B.ac(0,A.G,A.v.j(0.4),A.cC,12)],x.V),new B.a7(A.ax,A.aC,A.w,v,l,l),A.m)
w=v}v=x.p
u=B.a([],v)
for(t=k.e,s=x.V,r=x.O,q=0;q<3;++q){p=q===2?0:4
o=new B.aO(6,6)
if(i){n=B.ap(h,A.c,0.1)
n.toString
n=B.a([n,B.WJ(h,!0)[1]],r)}else n=B.a([A.d.gH(j),A.d.gal(j)],r)
m=i?l:B.a([new B.ac(0,A.G,A.v.j(0.45),A.ab8,0)],s)
u.push(B.q(l,B.V(t[q],A.c,l,l,l,11),A.f,l,l,new B.p(l,l,l,new B.bc(o,o,o,o),m,new B.a7(A.a5,A.a9,A.w,n,l,l),A.m),l,17,l,new B.Q(q*4,0,(2-q)*4,p),l,l,l,l))}u=B.w(u,A.l,l,A.e,A.P,0,A.p)
if(i)t=A.bA
else{t=B.ap(A.d.gH(j),A.d.gal(j),0.4)
t.toString}t=B.c(k.b,l,2,A.a2,l,l,l,B.l(l,l,t,l,l,l,l,l,l,l,l,10.5,l,l,A.u,l,1.2,!0,l,0.6,l,l,l,l,l,l),A.K,l,l)
return B.aE(!1,A.a3,!0,l,B.aN(!1,g,!0,B.eL(B.w(B.a([new B.a4(58,l,u,l),A.T,t,A.at,B.V(A.Ed,i?B.WJ(h,!0)[1]:A.d.gH(j),l,l,l,18)],v),A.l,l,A.ba,A.i,0,A.p),l,w,l,A.DA,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.e,l,l,l,l,l,l,l),A.f,A.L,0,l,l,l,l,l,A.ai)}}
C.S7.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e,h=B.ap(A.d.gal(i),A.v,0.62)
h.toString
w=k.c
v=k.d
h=B.ao(-8,new B.bP(new B.p(h,j,j,B.o(22),j,j,A.m),A.bn,j,j),j,j,2,2,8,j)
u=B.o(22)
t=k.y
s=x.V
r=B.a([new B.ac(0,A.G,A.v.j(0.55),A.KO,26),new B.ac(-6,A.G,A.d.gH(i).j(0.1+0.4*t),A.J,30)],s)
q=B.o(22)
p=B.ap(A.d.gH(i),A.c,0.14)
p.toString
o=A.d.gH(i)
n=A.d.gal(i)
i=B.ap(A.d.gal(i),A.v,0.45)
i.toString
m=x.O
l=x.p
m=B.a([B.bS(0,new B.bP(new B.p(j,j,j,j,j,new B.a7(A.ax,A.aC,A.w,B.a([p,o,n,i],m),D.dIE,j),A.m),A.bn,j,j),0,0,0),B.ao(j,new B.bP(new B.p(j,j,j,j,j,new B.a7(A.aY,A.b2,A.w,B.a([A.c.j(0.28),A.c.j(0)],m),j,j),A.m),A.bn,j,j),v*0.52,j,0,0,0,j)],l)
i=k.z
if(i>=0)m.push(B.bS(0,B.b5(j,j,j,new C.byf(i,j),A.aA),0,0,0))
i=A.c.j(0.16)
p=B.K(A.c.j(0.5),A.r,1.4)
s=B.a([new B.ac(0,A.G,A.c.j(0.25*t),A.J,14)],s)
s=B.q(j,B.V(k.f,A.c,j,j,j,28),A.f,j,j,new B.p(i,j,p,j,s,j,A.a6),j,54,j,j,j,j,j,54)
p=B.a([B.c(k.r,j,j,j,j,j,j,D.fPJ,j,j,j)],l)
i=k.w
if(i.length!==0)A.d.u(p,B.a([A.at,B.c(i,j,1,A.a2,j,j,j,B.l(j,j,A.c.j(0.78),j,j,j,j,j,j,j,j,12,j,j,A.a7,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],l))
p.push(A.FO)
p.push(B.q(j,j,A.f,j,j,new B.p(A.c.j(0.28),j,j,B.o(3),j,j,A.m),j,5,j,j,j,j,j,w*0.42))
m.push(new B.C(A.h3,B.A(B.a([s,A.eD,B.E(B.w(p,A.B,j,A.e,A.P,0,A.p),1)],l),A.l,j,A.e,A.i,0,j,j),j))
i=k.x
if(i>0)m.push(B.bS(0,new B.di(!0,B.ej(j,A.v.j(A.h.D(i*0.6,0,0.7)),!0),j),0,0,0))
i=B.o(22)
m.push(B.bS(0,new B.di(!0,new B.bP(new B.p(j,j,B.K(A.c.j(0.3),A.r,1.2),i,j,j,A.m),A.bn,j,j),j),0,0,0))
return new B.a4(w,v,new B.am(A.a0,j,A.ac,A.f,B.a([h,B.bS(0,new B.bP(new B.p(j,j,j,u,r,j,A.m),A.bn,B.bv(q,new B.am(A.a0,j,A.ac,A.t,m,j),A.ap),j),0,0,0)],l),j),j)}}
C.byf.prototype={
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
C.bxN.prototype={
C(d){var w=null,v=B.o(22),u=B.a([D.buK,D.akG],x.O),t=this.e,s=B.K(A.d.gH(t).j(0.4),A.r,1.2),r=B.a([new B.ac(0,A.G,A.v.j(0.5),A.ky,24)],x.V),q=B.o(22),p=A.d.gH(t)
return new B.a4(this.c,this.d,new B.bP(new B.p(w,w,s,v,r,new B.a7(A.ax,A.aC,A.w,u,w,w),A.m),A.bn,B.bv(q,B.b5(B.at(B.V(A.j9,A.d.gH(t).j(0.7),w,w,w,34),w,w,w),w,w,new C.bfh(p,w),A.aA),A.ap),w),w)}}
C.bfh.prototype={
a6(d,e){var w,v,u,t,s,r
$.U()
w=B.M()
v=this.b
w.r=v.j(0.09).gp(0)
w.c=1
for(u=e.a,t=e.b,s=0;s<u;s+=18)d.ag(new B.m(s,0),new B.m(s,t),w)
for(r=0;r<t;r+=18)d.ag(new B.m(0,r),new B.m(u,r),w)
u=e.eu(A.J)
$.U()
t=B.M()
t.b=A.af
t.c=1.4
t.r=v.j(0.35).gp(0)
d.P(u,30,t)},
aE(d){return!1}}
C.aLI.prototype={
R(){return new C.aLJ(new B.cB(null,x.A),null,null)}}
C.aLJ.prototype={
grl(){var w,v=this,u=v.d
if(u===$){w=B.br(null,D.bFs,null,1,null,v)
w.cU(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
gKI(){var w,v=this,u=v.e
if(u===$){w=B.br(null,A.fS,null,1,null,v)
w.fA(0,!0)
v.e!==$&&B.bF()
v.e=w
u=w}return u},
gaBy(){var w=this.r
return w===$?this.r=this.a.c.a:w},
gcg7(){var w=this.w
if(w===$){w=B.B(this.a.c.d,x.G)
this.w=w}return w},
gb0l(){var w=this.x
if(w===$){w=B.B(this.a.c.e,x.Z)
this.x=w}return w},
gb19(){var w=this.y
if(w===$){w=B.B(this.a.c.f,x.N)
this.y=w}return w},
gbdo(){var w=this.z
if(w===$){w=B.B(this.a.c.r,x.N)
this.z=w}return w},
Y(){this.a5()
var w=this.grl()
w.ds()
w.e1$.K(0,this.gcHo())},
cHp(){var w,v,u,t,s,r,q,p=this,o=p.grl().x
o===$&&B.d()
if(o<p.ax){p.ax=0
p.ay=!1}if(p.at&&p.as&&p.ch<0){switch(p.gaBy().a){case 0:w=D.or
break
case 1:w=D.vZ
break
case 2:w=D.a7o
break
case 3:w=D.or
break
case 4:w=D.dtp
break
case 5:w=D.vZ
break
default:w=null}for(v=0;v<3;++v){u=w[v]
t=p.r
if(t===$){t=p.r=p.a.c.a
s=t}else s=t
if(t===D.afT)r=0.09
else r=s===D.afU?0.18:0.06
q=u+r
if(p.ax<q&&o>=q){G.dI(260+90*v,"",260,1.6,0.18,"tri")
u=D.chp[v]
E.mT("bell",u+12,1000,0.55)}}if(!p.ay&&o>=0.55){p.ay=!0
C.Kp("bell",D.cqg,1400,0.35)}}p.ax=o},
t(){this.grl().t()
this.gKI().t()
this.bES()},
a1l(){var w=this
w.grl().d7b(0,B.dx(0,0,0,A.h.S(11e3/w.Q),0,0))
w.l(new C.fks(w))},
crV(){this.grl().bQ(0)
this.l(new C.fkr(this))},
a1k(){var w=0,v=B.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$a1k=B.e(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:if(r.ch>=0){w=1
break}j=$.aS.az$.x.h(0,r.f)
i=j==null?null:j.gbi()
if(!(i instanceof B.oF)||i.fy==null){w=1
break}h=r.as
j=r.grl()
j.bQ(0)
g=r.gKI()
g.bQ(0)
r.l(new C.fkh(r))
f=i.ga_(0)
e=f.a
d=f.b
q=Math.min(3.5,1600/Math.max(e,d))
p=A.h.bb(e*q)
o=A.h.bb(d*q)
n=A.h.S(11/r.Q*20)
m=null
t=4
w=7
return B.b(E.ak5(24*q,20,new C.fki(r,n,q,p,o),n,o,new C.fkj(r),p),$async$a1k)
case 7:l=a3
if(J.ab(l)===0){e=B.be("empty")
throw B.Y(e)}e=r.a.c
d=B.ag("[^a-z0-9]+",!0,!1,!1,!1)
k=B.aD(e.b.toLowerCase(),d,"_")
w=8
return B.b(E.aUV(l,k),$async$a1k)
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
break}r.l(new C.fkk(r))
g.fA(0,!0)
j.sp(0,0)
if(h)r.a1l()
r.c.M(x.q).f.T(B.b3(null,null,null,null,null,A.t,null,B.c(m,null,null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$a1k,v)},
ahp(){var w=0,v=B.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$ahp=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:m=x.cF
l=B.a([],m)
for(t=u.gb19(),s=t.length,r=0;r<t.length;t.length===s||(0,B.I)(t),++r){q=t[r]
l.push(new B.au(new B.bd(q,A.bb,A.aP),$.ay()))}m=B.a([],m)
for(t=u.gbdo(),s=t.length,r=0;r<t.length;t.length===s||(0,B.I)(t),++r){p=t[r]
m.push(new B.au(new B.bd(p,A.bb,A.aP),$.ay()))}o=B.B(u.gb0l(),x.Z)
t=u.c
t.toString
w=2
return B.b(B.bW(L.mw,null,new C.fkq(u,l,m,o),t,!0,!0,!0,A.mh,!1,!1,x.H),$async$ahp)
case 2:l=B.B(l,x.bO)
A.d.u(l,m)
m=l.length
r=0
for(;r<m;++r){n=l[r]
n.W$=$.ay()
n.V$=0}return B.h(null,v)}})
return B.i($async$ahp,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gaBy(),e=h.a.c,d=e.b,a0=h.gcg7(),a1=new C.BA(f,d,e.c,a0,h.gb0l(),h.gb19(),h.gbdo())
e=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
e.toString
f=x.p
w=B.a([B.aI(g,g,g,g,B.V(h.at?R.ol:A1.u6,A.ab,g,g,g,21),g,g,g,new C.fkA(h),g,g,g,g,"Sound",g),B.aI(g,g,g,g,D.c7C,g,g,g,h.gcg9(),g,g,g,g,"Edit words and pictures",g),B.aI(g,g,g,g,I.pf,g,g,g,new C.fkB(h,a2),g,g,g,g,"Share",g)],f)
v=B.a([B.ca(h.gKI(),new C.fkC(h,a1),g),B.cg(new C.fkD(h,a1))],f)
u=h.as
t=u?h.gcrU():h.gcgc()
u=u?D.bXp:A.u3
s=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
s.toString
t=B.A(B.a([B.aI(g,g,g,g,B.V(u,s,g,g,g,34),g,g,g,t,g,g,g,g,g,A.cp),B.E(B.ca(h.grl(),new C.fkE(h,a2,a1),g),1),B.aI(g,g,g,g,D.c3F,g,g,g,new C.fkF(h),g,g,g,g,"Replay",A.cp)],f),A.l,g,A.e,A.i,0,g,g)
s=h.Q
u=A.h.a1(s,1)
r=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
r.toString
s=E.ji(r,u+"x","Speed",2.5,0.4,new C.fkG(h),s)
u=B.a([],f)
for(q=0;q<6;++q){p=D.dFo[q]
o=h.r
if(o===$)o=h.r=h.a.c.a
r=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
r.toString
u.push(new E.e7(p.b,o===p.a,new C.fkH(h,p),p.c,r,g))}r=B.a([],f)
for(n=x.G,q=0;q<10;++q){m=D.chO[q]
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
r.push(B.aA(g,B.q(g,g,A.f,g,g,new B.p(g,g,new B.bE(i,i,i,i),g,g,new B.a7(A.ax,A.aC,A.w,m,g,g),A.a6),g,k,g,I.aob,g,g,g,l),A.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new C.fkI(h,m),g,g,g,g,g,g,!1,A.a4))}u=B.a([t,s,new E.fm(u,"STYLE",g),new E.fm(r,"THEME",g),A.aj],f)
t=h.ch
if(t>=0){s=B.o(6)
a0=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
a0.toString
u.push(new B.C(A.k_,B.w(B.a([B.bv(s,B.jM(A.bz,g,a0,8,g,t,g),A.ap),A.at,B.c("Making your GIF\u2026 "+A.h.S(h.ch*100)+"%",g,g,g,g,g,g,A.nG,g,g,g)],f),A.l,g,A.e,A.i,0,A.p),g))}else{f=B.ap(A.d.gH(a0),A.d.gal(a0),0.4)
f.toString
u.push(new B.a4(1/0,g,B.dg(A.on,g,D.hq0,h.gcg8(),B.bp(f,g,g,g,A.v,g,A.kQ,g,g,g,g,g)),g))}return E.m5(e,w,"A scene that builds itself. Everything on it is yours to change.\n\nStyle switches how it builds: Fold, Flip, Rise, Assemble, Spin or Pop. Theme changes the colours. Edit lets you write your own words and pick your own pictures for the three slabs.\n\nDrag the timeline to scrub through it, change the speed, pause on any moment, and Share saves a picture of your scene.",new B.dW(new B.am(A.a0,g,A.b7,A.t,v,g),h.f),d,B.w(u,A.l,g,A.e,A.P,0,A.p))},
bH0(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=2;r>=0;--r){q=D.or[r]
p=A.h.D((1-A.em.aC(0,A.h.D((a0-q)/(q+0.15-q),0,1)))*3.141592653589793/2,-0.1,1.5707963267948966)
o=A.h.D(p/1.5707963267948966,0,1)
q=D.or[r]
n=q+0.12
m=A.h.D((a0-n)/(q+0.2-n),0,1)
n=D.or[r]
q=n-0.01
q=A.h.D((a0-q)/(n+0.03-q),0,1)
n=B.dA()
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
e.push(new B.cS(0,r*118,0,f,f,f,new B.kO(q,new B.jb(n,f,A.aY,!0,f,new C.S7(a2,112,w,l,k,j,o,m*s,i,f),f),f),f))}for(r=1;r<3;++r){v=D.or[r]
u=v-0.02
g=A.h.D((a0-u)/(v+0.1-u),0,1)
u=A.d.gH(w)
v=D.or[r]
t=v+0.12
e.push(new B.cS(0,r*118-3-2,0,f,f,4,new B.n6(new C.bwR(u,g,1-A.h.D((a0-t)/(v+0.22-t),0,1),f),f,A.aA,f,f),f))}return new B.a4(a2,358,new B.am(A.a0,f,A.ac,A.f,e,f),f)},
bYm(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=0;r<3;++r){q=D.vZ[r]
p=A.rg.aC(0,A.h.D((a0-q)/(q+0.17-q),0,1))
o=(1-p)*3.141592653589793
n=1+Math.sin(p*3.141592653589793)*0.08
q=D.vZ[r]
m=q+0.15
l=A.h.D((a0-m)/(q+0.25-m),0,1)
m=D.vZ[r]
q=m-0.03
q=A.h.D((a0-q)/(m+0.01-q),0,1)
m=B.dA()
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
g=new C.S7(a2,108,w,k,j,i,h*0.5,l*s,g,f)
k=g}else{k=B.dA()
k.fR(3.141592653589793)
k=new B.jb(k,f,A.z,!0,f,new C.bxN(a2,108,w,f),f)}e.push(new B.cS(0,r*130,0,f,f,f,new B.kO(q,new B.jb(m,f,A.z,!0,f,k,f),f),f))}return new B.a4(a2,378,new B.am(A.a0,f,A.ac,A.f,e,f),f)},
cMF(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=Math.min(300,g*0.95),l=B.a([],x.n)
for(w=0;w<3;++w){v=D.a7o[w]
l.push(A.cn.aC(0,A.h.D((e-v)/(v+0.2-v),0,1)))}v=B.a([B.bS(0,B.b5(n,n,n,new C.bAn(d.d,l,D.aDE,m,C.bxe(e,0.4,0.62),f,C.bxe(e,0.45,0.7),n),A.aA),0,0,0)],x.p)
for(u=d.e,t=g*0.23,s=m+36,w=0;w<3;++w){r=C.hsJ(g,w)
q=D.aDE[w]
p=l[w]
o=p>0.85?1:0
v.push(new B.cS(r,s-q*m*p+12,n,n,t,n,new B.kO(o,B.V(u[w],A.c,n,n,n,26),n),n))}for(l=m+52,u=d.f,w=0;w<3;++w){s=C.hsJ(g,w)
r=D.a7o[w]
q=r+0.15
v.push(new B.cS(s,l,n,n,t,n,new B.kO(A.h.D((e-q)/(r+0.25-q),0,1),B.c(u[w],n,n,n,n,n,n,A.XM,A.K,n,n),n),n))}return new B.a4(g,m+90,new B.am(A.a0,n,A.ac,A.f,v,n),n)},
bNs(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5*0.62,d=(1-A.cn.aC(0,C.bxe(a3,0.02,0.5)))*3.141592653589793*3+a3*1.6,a0=B.a([],x.p),a1=a2.d
a0.push(B.bS(0,B.at(B.dR(B.b5(f,f,f,new C.bwf(A.d.gH(a1),C.bxe(a3,0,0.2),a4,f),new B.av(a5*0.95,70)),D.eFf),f,f,f),0,0,0))
w=B.a([],x.fT)
for(v=a2.e,u=a2.f,t=a2.r,s=0.5+0.5*a4,r=a3*3,q=0;q<3;++q){p=q*2*3.141592653589793/3+d
o=(Math.cos(p)+1)/2
n=Math.sin(p)
m=q*0.06
l=0.02+m
k=A.h.D((a3-l)/(0.12+m-l),0,1)
j=A.dS.aC(0,A.h.D((o-0.7)/0.3,0,1))
l=B.dA()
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
w.push(new B.y(o,new B.cS(0,0,0,0,f,f,new B.cq(A.z,f,f,new B.kO(k*(0.45+0.55*o),B.dR(new B.jb(l,f,A.z,!0,f,new C.S7(e,100,a1,m,i,h,1-o,j*s,g,f),f),new B.m(n*a5*0.34,-o*18)),f),f),f)))}A.d.aZ(w,new C.fke())
A.d.u(a0,new B.O(w,new C.fkf(),x.fR))
return new B.a4(a5,330,new B.am(A.a0,f,A.ac,A.f,a0,f),f)},
cg6(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a4*0.86,a0=B.a([],x.p)
for(w=a1.d,v=a1.e,u=a1.f,t=a1.r,s=0.4+0.6*a3,r=d+120,q=0;q<3;++q){p=D.vZ[q]
o=A.h.D((a2-p)/(p+0.22-p),0,1)
n=A.n4.aC(0,o)
p=Math.sin(o*3.141592653589793*6)
m=D.vZ[q]
m=A.h.D((a2-m)/(m+0.02-m),0,1)
l=D.aFP[q]
k=B.dA()
k.nl(p*(1-o)*0.06)
p=Math.max(0.01,n)
k.kh(p,p,p,1)
p=v[q]
j=u[q]
i=t[q]
h=D.vZ[q]
g=h+0.1
g=A.h.D((a2-g)/(h+0.25-g),0,1)
h=o>0.6?(o-0.6)/0.4:-1
a0.push(new B.cS(0,0,0,0,e,e,new B.cq(A.z,e,e,new B.kO(m,B.dR(new B.jb(k,e,A.z,!0,e,new C.S7(d,92,w,p,j,i,0,g*s,h,e),e),new B.m(0,l)),e),e),e))
l=D.vZ[q]
h=l+0.02
f=A.h.D((a2-h)/(l+0.3-h),0,1)
if(f>0&&f<1)a0.push(new B.cS(0,0,0,0,e,e,new B.cq(A.z,e,e,B.dR(new B.n6(new C.bfW(w,f,q,e),e,new B.av(r,212),e,e),new B.m(0,D.aFP[q])),e),e))}return new B.a4(a4,330,new B.am(A.a0,e,A.ac,A.f,a0,e),e)},
bK0(a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=b0*0.84,a5=[new B.m(-b0,-150),new B.m(b0,-40),D.eFk],a6=B.a([],x.p)
for(w=a7.d,v=a7.e,u=a7.f,t=a7.r,s=0.4+0.6*a9,r=0;r<3;++r){q=D.or[r]
p=A.h.D((a8-q)/(q+0.2-q),0,1)
o=A.cn.aC(0,p)
q=D.aFZ[r]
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
f=B.dA()
d=f.a
d.$flags&2&&B.ak(d)
d[11]=0.001
f.nl(l*h+D.dyb[r]*o)
f.fR(l*0.9)
h=0.55+0.45*o
f.kh(h,h,h,1)
h=v[r]
d=u[r]
a0=t[r]
a1=p>0.7?(p-0.7)/0.3:-1
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cq(A.z,a3,a3,new B.kO(g,B.dR(new B.jb(f,a3,A.z,!0,a3,new C.S7(a4,96,w,h,d,a0,l*0.4,e*s,a1,a3),a3),new B.m(k*m+j*(m*0.35)+i*0,k*n+j*(n*0.2-90)+i*q)),a3),a3),a3))
q=D.or[r]
i=q+0.17
a2=A.h.D((a8-i)/(q+0.33-i),0,1)
if(a2>0&&a2<1){q=D.aFZ[r]
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cq(A.z,a3,a3,B.dR(new B.n6(new C.bwh(A.d.gH(w),a2,a3),a3,new B.av(a4,30),a3,a3),new B.m(0,q+48-4)),a3),a3))}}return new B.a4(b0,330,new B.am(A.a0,a3,A.ac,A.f,a6,a3),a3)}}
C.bwR.prototype={
a6(d,e){var w,v,u,t,s,r=this,q=r.c
if(q<=0||r.d<=0)return
w=e.a/2
v=w*q
u=new B.a5(w-v,0,w+v,e.b)
q=B.bx(u,A.hI)
$.U()
t=B.M()
s=0.9*r.d
t.r=r.b.j(s).gp(0)
t.y=O.p4
d.aq(q,t)
t=B.bx(u,A.hI)
q=B.M()
q.r=A.c.j(s).gp(0)
d.aq(t,q)},
aE(d){return d.c!==this.c||d.d!==this.d}}
C.bwf.prototype={
a6(d,e){var w,v,u=this.c,t=B.c1(e.eu(A.J),e.b*u,e.a*u)
$.U()
u=B.M()
u.b=A.af
u.c=10
w=this.b
u.r=w.j(0.12+0.1*this.d).gp(0)
u.y=A_.Q2
d.c5(t,u)
u=B.M()
u.b=A.af
u.c=2.5
u.r=w.j(0.7).gp(0)
d.c5(t,u)
u=t.ct(-14)
v=B.M()
v.b=A.af
v.c=1
v.r=w.j(0.3).gp(0)
d.c5(u,v)},
aE(d){return!0}}
C.bfW.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.eu(A.J),h=this.c,g=A.cn.aC(0,h)
$.U()
w=B.M()
w.b=A.af
v=1-h
w.c=5*v
u=this.b
w.r=A.d.gH(u).j(0.6*v).gp(0)
d.P(i,40+g*e.a*0.42,w)
t=new B.e8()
t.cW(this.d*17+3)
for(w=40*h*h*3,s=i.a,r=i.b,h=1-h*0.6,q=0;q<26;++q){p=t.ai()*3.141592653589793*2
o=(40+t.ai()*110)*g
n=Math.cos(p)
m=Math.sin(p)
l=t.ai()
k=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j=(q&1)===0?A.d.gH(u):A.c
k.r=j.j(A.h.D(v,0,1)).gp(0)
d.P(new B.m(s+n*o*1.6,r+(m*o+w)),(2+l*3)*h,k)}},
aE(d){return!0}}
C.bwh.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o=e.eu(A.J)
for(w=e.a,v=e.b,u=this.b,t=this.c,s=0;s<2;++s){r=A.h.D(t-s*0.18,0,1)
if(r<=0)continue
q=B.c1(o,v*(0.3+r*0.9),w*(0.5+r*0.7))
$.U()
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.b=A.af
p.c=2
p.r=u.j((1-r)*0.7).gp(0)
d.c5(q,p)}},
aE(d){return d.c!==this.c}}
C.bAn.prototype={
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
d=C.hsJ(c4,f)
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
b2.b=A.af
b2.c=1
b2.r=A.c.j(0.28).gp(0)
d1.aF(a4,b2)
d1.ae(a7,b2)
d1.ae(b1,b2)
b3=A.h.bb(a0/22)
for(a2=a3+6,a3=d+8,a5=q*b3*1.3,b4=0;b4<b3;++b4){b5=a5>b3-b4-1
for(a6=p-b4*22-12,a8=a6<a2,a9=a6+10,b6=0;b6<3;++b6){b7=a3+b6*t
if(a8)continue
b0=B.bx(new B.a5(b7,a6,b7+s,a9),A.hI)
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
C.aRx.prototype={
b1(){this.ba()
this.b8()
this.dU()},
t(){var w=this,v=w.bf$
if(v!=null)v.a8(0,w.gdP())
w.bf$=null
w.a4()}}
C.a2Y.prototype={
a9(){return"_Role."+this.b}}
C.qV.prototype={}
C.rF.prototype={}
C.DF.prototype={}
C.a0Q.prototype={}
C.ahD.prototype={}
C.a3a.prototype={
ga_(d){return this.d}}
C.DQ.prototype={}
C.aer.prototype={}
C.aeJ.prototype={}
C.agH.prototype={}
C.bmF.prototype={
a5N(d,e,f,g,h){var w=this
if(!w.db||w.ax-w.dx<35)return
w.dx=w.ax
G.dI(d,"",e,g,h,f)},
bex(d,e,f){return this.a5N(d,e,f,0,0.55)},
aGx(d,e,f,g){return this.a5N(d,e,f,0,g)},
bey(d,e,f,g){return this.a5N(d,e,f,g,0.55)},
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
anI(d,e,f,g){var w="n"+this.ay++,v=new C.rF(w,e,f,g)
this.a.n(0,w,v)
this.b4()
return v},
tN(d,e,f){return this.anI(0,e,f,0)},
U(d,e){var w=this
w.a.U(0,e)
A.d.bt(w.b,new C.dxN(e))
A.d.bt(w.c,new C.dxO(e))
w.b4()},
biu(d,e){var w,v,u
if(d===e)return!1
w=this.a
v=w.h(0,e)
u=w.h(0,d)
if(v==null||u==null)return!1
if(D.nx.h(0,v.b).c===D.yK)return!1
w=this.b
if(A.d.aR(w,new C.dxK(d,e)))return!1
w.push(new C.DF(d,e))
this.b4()
return!0},
c7D(d){var w
if(d.b==="beat")return D.cqs[A.n.F(d.d,4)]
w=this.at
switch(A.n.F(d.d,3)){case 1:return 350+w.aw(500)
case 2:return 1400+w.aw(2200)
default:return 450+w.aw(2000)}},
aK8(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="tri",h="sine",g=j.a.h(0,d)
if(g==null)return
j.y.n(0,d,j.ax)
w=j.z
v=w.h(0,d)
w.n(0,d,(v==null?0:v)+1)
u=g.c
w=g.d
v=A.n.F(w,6)
t=D.aGg[v]
s=!0
switch(g.b){case"light":w=j.f
w.push(new C.DQ(u,t,j.ax,90))
w.push(new C.DQ(u,A.c,j.ax,50))
for(w=j.at,v=j.e,r=0;r<12;++r){q=w.ai()*3.141592653589793*2
v.push(new C.a3a(u,new B.m(Math.cos(q)*110,Math.sin(q)*110),t,4,600,j.ax))}j.bex(261.63*Math.pow(2,([0,4,7,12,16,19][A.n.F(g.d,6)]+12)/12),220,i)
break
case"burst":for(w=j.at,v=j.e,r=0;r<70;++r){q=w.ai()*3.141592653589793*2
p=100+w.ai()*320
o=Math.cos(q)
n=Math.sin(q)
m=B.ap(t,A.c,w.ai()*0.5)
m.toString
v.push(new C.a3a(u,new B.m(o*p,n*p),m,3+w.ai()*4.5,1000+w.aw(700),j.ax))}j.f.push(new C.DQ(u,t,j.ax,120))
j.aGx(120,200,"noise",0.5)
j.bex(261.63*Math.pow(2,([7,12,16,19][w.aw(4)]+12)/12),260,i)
break
case"ripple":w=j.f
w.push(new C.DQ(u,t,j.ax,230))
w.push(new C.DQ(u,t,j.ax+160,160))
w.push(new C.DQ(u,t,j.ax+320,100))
j.bey(180+j.at.aw(80),330,h,0.6)
break
case"ball":w=j.at
j.r.push(new C.aer(u,new B.m((w.ai()-0.5)*220,-260-w.ai()*180),t,j.ax))
j.bey(300+w.aw(300),110,h,0.8)
break
case"comet":w=j.at
q=w.ai()*3.141592653589793*2
j.w.push(new C.aeJ(u,u.a3(0,new B.m(Math.cos(q),Math.sin(q)).aI(0,260+w.ai()*200)),t,j.ax))
j.a5N(380,400,i,2,0.4)
break
case"shake":j.ch=j.ax+450
B.h_()
j.a5N(70,260,h,0.5,0.9)
break
case"pop":j.x.push(new C.agH(u,D.aFB[v],t,j.ax))
j.aGx(261.63*Math.pow(2,([0,5,9,12][j.at.aw(4)]+12)/12),150,"square",0.35)
break
case"wash":j.cx=t
j.CW=j.ax+800
j.aGx(261.63*Math.pow(2,0)+40,420,i,0.4)
break
case"echo":l=D.cmw[A.n.F(w,3)]
for(k=1;k<=3;++k)j.cCi(d,j.ax+l*k,!0)
break
case"delay":for(w=A.d.gad(j.b),v=new B.eu(w,new C.dxL(d));v.A();)j.aEZ(w.gO(0),j.ax+D.cz1[A.n.F(g.d,4)])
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
case"chance":s=j.at.aw(100)<D.cQy[A.n.F(g.d,3)]
break
default:break}if(s)for(w=A.d.gad(j.b),v=new B.eu(w,new C.dxM(d));v.A();)j.aEZ(w.gO(0),j.ax)
w=j.e
v=w.length
if(v>700)A.d.yp(w,0,v-700)},
cCi(d,e,f){var w=this.c
if(w.length>260)return
w.push(new C.a0Q(e,"~"+d))},
aEZ(d,e){var w,v,u=this.c
if(u.length>260)return
w=e+260
v=d.b
this.d.push(new C.ahD(d.a,v,e,w))
u.push(new C.a0Q(w,v))},
a9z(d){var w,v,u,t,s,r,q,p,o=this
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
else if(o.ax>=q){o.aK8(r)
u.n(0,r,o.ax+o.c7D(s))}}w=o.c
v=B.T(w).k("X<1>")
q=B.B(new B.X(w,new C.dxP(o),v),v.k("L.E"))
if(q.length!==0){A.d.bt(w,new C.dxQ(o))
for(w=q.length,v=o.b,t=0;t<q.length;q.length===w||(0,B.I)(q),++t){u=q[t].b
if(A.a.X(u,"~")){p=A.a.aW(u,1)
for(u=A.d.gad(v),r=new B.eu(u,new C.dxR(p));r.A();)o.aEZ(u.gO(0),o.ax)}else o.aK8(u)}}A.d.bt(o.d,new C.dxS(o))
A.d.bt(o.e,new C.dxT(o))
A.d.bt(o.f,new C.dxU(o))
A.d.bt(o.w,new C.dxV(o))
A.d.bt(o.x,new C.dxW(o))
A.d.bt(o.r,new C.dxX(o))
o.b4()},
wn(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
for(v=this.a,v=new B.dy(v,v.r,v.e),u=x.N,t=x.K;v.A();){s=v.d
r=s.a
q=s.b
p=s.c
m.push(B.J(["id",r,"k",q,"x",p.a/l,"y",p.b/w,"p",s.d],u,t))}v=B.a([],x.E)
for(t=this.b,s=t.length,r=x.s,o=0;o<t.length;t.length===s||(0,B.I)(t),++o){n=t[o]
v.push(B.a([n.a,n.b],r))}return A.R.ar(B.J(["nodes",m,"edges",v],u,x.ew),null)},
VT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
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
if(m.am(0,q)&&m.am(0,p))n.push(new C.DF(q,p))}k.b4()
return!0}catch(l){return!1}},
d1t(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this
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
l.biu(w[m.a],w[m.b])}},
ga_(d){return this.cy}}
C.Hj.prototype={}
C.Yd.prototype={
R(){var w=x.N,v=B.a([],x.eW),u=B.a([],x.fY),t=B.a([],x.fr),s=B.a([],x.e4),r=B.a([],x.cd),q=B.a([],x.a_),p=B.a([],x.ba),o=B.a([],x.ac),n=x.S
return new C.aIw(new C.bmF(B.S(w,x.f3),v,u,t,s,r,q,p,o,B.S(w,n),B.S(w,n),B.S(w,n),B.S(w,n),A.cX,A.L,A.aA,$.ay()),A.bG,A.J,A.J,A.M,null,null)}}
C.aIw.prototype={
afK(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$afK=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=B
m=J
w=6
return B.b(B.aB(),$async$afK)
case 6:q=n.kn(m.t(e.a,"ngmy_core_lab_coach_v1"))
r=q===!0
if(!r&&s.c!=null)s.l(new C.eHb(s))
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
return B.i($async$afK,v)},
acB(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$acB=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.l(new C.eH0(s))
u=3
w=6
return B.b(B.aB(),$async$acB)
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
return B.i($async$acB,v)},
bTC(){var w,v,u,t,s,r,q,p=this,o=p.d,n=o.a
o=o.b
w=B.a3(n).k("bb<2>")
v=""+n.a+"|"+o.length+"|"+new B.bb(n,w).cI(0,0,new C.eH2())+"|"+A.d.cI(o,0,new C.eH3())
if(v===p.ch)return p.CW
u=new C.eH6()
t=x.s
s=B.a([],t)
r=new C.eH7(p,s,u)
for(n=new B.bb(n,w).gad(0),w=new B.eu(n,new C.eH4());w.A();){q=n.gO(0)
if(!A.d.aR(o,new C.eH5(q)))s.push(B.v(u.$1(q))+"  \u2192  (not connected: drag from its right dot)")
else r.$3(q,B.a([u.$1(q)],t),0)}p.ch=v
return p.CW=B.cD(s,0,B.dv(5,"count",x.S),x.N).d7(0)},
Y(){var w,v=this
v.a5()
v.afK()
v.d.db=v.ay
w=v.qr(new C.eHB(v))
w.h_(0)
v.e!==$&&B.aV()
v.e=w},
t(){var w=this,v=w.as
if(v!=null)v.a2(0)
v=w.e
v===$&&B.d()
v.t()
v=w.d
v.W$=$.ay()
v.V$=0
w.bDT()},
aff(d){return this.c73(d)},
c73(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$aff=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=s.d
o.cy=d
s.w=!0
r=!1
u=3
m=B
l=J
w=6
return B.b(B.aB(),$async$aff)
case 6:q=m.aX(l.t(f.a,"ngmy_core_reaction_lab_v1"))
if(q!=null&&q.length!==0)r=o.VT(q)
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:if(!r||o.a.a===0)s.b1C(A.d.gH(D.aF0))
if(s.c!=null)s.l(new C.eHa())
return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$aff,v)},
b1C(d){this.d.d1t(0,d.c,d.d)
this.FM()},
FM(){var w=this.as
if(w!=null)w.a2(0)
this.as=B.cE(A.m6,new C.eGX(this))},
aBz(d){var w,v,u,t,s=this.d.a,r=B.a3(s).k("bb<2>")
s=B.B(new B.bb(s,r),r.k("L.E"))
r=B.T(s).k("dp<1>")
s=new B.dp(s,r)
s=new B.bQ(s,s.gI(0),r.k("bQ<aj.E>"))
w=d.a
r=r.k("aj.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
cpN(d){var w,v,u,t,s,r=this.d.a,q=B.a3(r).k("bb<2>")
r=B.B(new B.bb(r,q),q.k("L.E"))
q=B.T(r).k("dp<1>")
r=new B.dp(r,q)
r=new B.bQ(r,r.gI(0),q.k("bQ<aj.E>"))
w=d.a
v=d.b
q=q.k("aj.E")
while(r.A()){u=r.d
if(u==null)u=q.a(u)
t=u.c
s=w-(t.a+36)
t=v-(t.b+0)
if(Math.sqrt(s*s+t*t)<=24)return u.a}return null},
c6S(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.d.a,w=new B.dy(w,w.r,w.e),v=d.a,u=d.b,t=null,s=46;w.A();){r=w.d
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
cgf(d){var w,v,u,t,s,r,q,p,o,n,m
for(w=this.d,v=w.b,u=d.a,t=d.b,w=w.a,s=0;s<v.length;++s){r=v[s]
q=w.h(0,r.a)
p=w.h(0,r.b)
if(q==null||p==null)continue
for(o=0;o<=24;++o){n=q.c
m=p.c
m=C.hT0(new B.m(n.a+36,n.b+0),new B.m(m.a-36,m.b),o/24)
n=m.a-u
m=m.b-t
if(Math.sqrt(n*n+m*m)<15)return s}}return null},
cKg(d){var w,v,u,t,s,r,q=this,p=q.aBz(d)
if(p!=null){w=q.d
v=w.a.h(0,p)
v.toString
B.f2()
u=v.b
if(u==="button"){w.aK8(p)
return}if(q.r)return
t=D.nx.h(0,u)
s=t.e.length
if(!(s!==0))if(t.c===D.t7)s=6
else s=1
v.d=A.n.F(v.d+1,s)
w.b4()
q.FM()
return}if(q.r)return
r=q.cgf(d)
if(r!=null){w=q.d
A.d.cO(w.b,r)
w.b4()
q.FM()}},
crb(d){var w,v,u=this
if(u.r)return
u.at=!1
w=u.cpN(d)
if(w!=null){u.z=w
u.Q=d
return}v=u.aBz(d)
if(v!=null){u.x=v
u.y=u.d.a.h(0,v).c.aH(0,d)}},
crc(d){var w,v,u,t,s=this
if(s.z!=null){s.Q=d
s.d.b4()}else{w=s.x
if(w!=null){v=s.d
u=v.a.h(0,w)
if(u==null)return
t=v.cy
u.c=new B.m(A.h.D(d.a+s.y.a,46,t.a-46),A.h.D(d.b+s.y.b,46,t.b-60))
s.at=!0
v.b4()}}},
b7h(){var w,v,u=this
if(u.z!=null){w=u.c6S(u.Q)
if(w!=null){v=u.z
v.toString
v=u.d.biu(v,w)}else v=!1
if(v){B.kt()
u.FM()}u.z=null
u.d.b4()}else if(u.x!=null){if(u.at)u.FM()
u.x=null}},
ag_(d){return this.cab(d)},
cab(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p
var $async$ag_=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.r){w=1
break}s=t.aBz(d)
if(s==null){w=1
break}r=t.d
q=r.a.h(0,s)
q.toString
B.jL()
p=t.c
p.toString
w=3
return B.b(B.bW(L.mw,null,new C.eHd(q),p,!0,!0,!1,A.mh,!1,!1,x.y),$async$ag_)
case 3:if(f===!0){r.U(0,s)
t.FM()}case 1:return B.h(u,v)}})
return B.i($async$ag_,v)},
cgd(d){var w,v,u
if(!this.w)return
w=this.d
v=w.cy
u=w.at
w.tN(0,d,new B.m(v.a*(0.25+u.ai()*0.5),v.b*(0.2+u.ai()*0.55)))
B.f2()
this.FM()},
akb(){var w=0,v=B.j(x.H),u=this,t,s
var $async$akb=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return B.b(B.bW(L.mw,null,new C.eHf(),s,!0,!0,!0,A.mh,!1,!1,x.es),$async$akb)
case 2:t=e
if(t!=null)u.b1C(t)
return B.h(null,v)}})
return B.i($async$akb,v)},
ahq(d){var w=0,v=B.j(x.H),u=this,t
var $async$ahq=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cf(null,null,!0,null,new C.eH_(),t,null,!0,!0,x.y),$async$ahq)
case 2:if(f===!0){u.d.a7(0)
u.FM()}return B.h(null,v)}})
return B.i($async$ahq,v)},
C(d){var w=this,v=null,u=B.a([B.alg(w.r?new B.bK(A.a5,v,v,new B.C(A.Ic,B.hC(D.c1n,D.h70,new C.eHz(w),v),v),v):w.cgg(),A.b0,A.iw),B.E(B.cg(new C.eHA(w)),1)],x.p)
if(!w.r)u.push(w.cET())
return B.c6(v,A.c7,B.bn(!0,B.w(u,A.l,v,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!0),v,!1,!1,v,v)},
bPd(){var w=null,v=new C.eH1(),u=A.v.j(0.7),t=B.o(26),s=B.K(A.bv.j(0.5),A.r,1)
return B.bS(0,B.ej(B.at(B.q(w,B.cb(B.w(B.a([D.hiM,A.at,D.hqO,A.az,v.$4(A.mJ,A.bv,"1. Something starts it","Clock sends a signal on its own. Button sends one when you tap it. Dice sends them at random."),v.$4(W.E9,A.cx,"2. Something can change it","Delay holds it back. Echo repeats it. Every 3rd and Chance let only some through."),v.$4(A.kp,A.c8,"3. Something shows it","Burst, Ripple, Light, Ball, Comet, Shake, Pop and Wash are the reactions you see and hear."),v.$4(F.QT,A.bw,"4. You connect them","Drag from the right dot of one part to the left dot of the next. Tap a wire to cut it, tap a part to change its setting, press and hold a part to remove it."),D.hq3,new B.bK(A.a9,w,w,B.bG(!1,D.hfN,w,w,!0,w,w,w,this.gbP6(),w,w),w)],x.p),A.B,w,A.e,A.P,0,A.p),A.t,w,A.y,w,w,w,w,w,A.ah),A.f,w,A.Nn,new B.p(L.mw,w,s,t,w,w,A.m),w,w,w,A.f8,A9.apy,w,w,w),w,w,w),u,!0),0,0,0)},
cgg(){var w=this,v=null,u=B.aI(v,v,v,v,Ap.nv,v,v,v,new C.eHl(w),v,v,v,v,v,v),t=w.ac1(A.E1,"How it works",new C.eHm(w),!0),s=w.ay?R.ol:A1.u6
return new B.C(D.bMt,B.A(B.a([u,D.bO8,t,w.ac1(s,"Sound",new C.eHn(w),!0),w.ac1(A.eb,"Ideas",w.gcv4(),!0),w.ac1(I.xu,"Clear",w.gcge(w),!0),w.aT7(A.fU,"Show",new C.eHo(w),!0,!0)],x.p),A.l,v,A.e,A.i,0,v,v),v)},
aT7(d,e,f,g,h){var w=null,v=h?A.bv:A.c.j(0.08),u=B.o(14),t=B.o(14),s=B.a([B.V(d,h?A.v:A.c,w,w,w,20)],x.p)
return new B.C(Al.xm,B.aE(!1,A.a3,!0,u,B.aN(!1,t,!0,B.fJ(new B.C(new B.Q(8,8,8,8),B.A(s,A.l,w,A.e,A.P,0,w,w),w),w,e,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),A.f,v,0,w,w,w,w,w,A.ai),w)},
ac1(d,e,f,g){return this.aT7(d,e,f,g,!1)},
cET(){var w=null,v=new C.eHh(this),u=A.c.j(0.08)
return B.q(w,B.cb(B.A(B.a([v.$2("START",D.yK),v.$2("CHANGE",D.Gm),v.$2("REACT",D.t7)],x.p),A.B,w,A.e,A.i,0,w,w),A.t,w,A.y,w,w,w,w,w,A.aJ),A.f,w,w,new B.p(L.CS,w,new B.bE(new B.ax(u,1,A.r,-1),A.a1,A.a1,A.a1),w,w,w,A.m),w,w,w,w,D.bHn,w,w,w)},
cEU(d){var w,v,u,t,s=null,r=D.nx.h(0,d)
r.toString
w=B.o(14)
v=r.d
u=B.a([v.j(0.32),v.j(0.1)],x.O)
t=B.K(v.j(0.5),A.r,1)
return new B.C(A.eW,B.aA(s,B.q(s,B.w(B.a([B.V(r.b,v,s,s,s,22),A.cR,B.c(r.a,s,1,A.a2,s,s,s,D.b_7,s,s,s)],x.p),A.l,s,A.e,A.P,0,A.p),A.f,s,s,new B.p(s,s,t,w,s,new B.a7(A.aY,A.b2,A.w,u,s,s),A.m),s,s,s,s,A.hC,s,s,62),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.eHg(this,d),s,s,s,s,s,s,!1,A.a4),s)}}
C.bmG.prototype={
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
f.b=A.af
f.c=3
f.d=A.bI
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
a5=C.hT0(new B.m(j.a+36,j.b+0),new B.m(i.a-36,i.b),a4)
$.U()
i=new B.ar(A.V,A.S,A.X,A.Y,A.W)
i.r=A.c.j(0.35).gp(0)
i.y=O.p4
b7.P(a5,8,i)
i=new B.ar(A.V,A.S,A.X,A.Y,A.W)
i.r=A.c.gp(0)
b7.P(a5,4,i)}a6=b2.d.$0()
if(a6!=null&&o.h(0,a6)!=null){a7=o.h(0,a6).c.a3(0,D.KS)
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
j.b=A.af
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
j.b=A.af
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
p.d=A.bI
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
b1=C.bmH(a5.b,26+8*t,a5.c.j(t),b3,b3,A.u)
t=a5.a
q=b1.b
p=q.c
q=q.a.c
b1.a6(b7,new B.m(t.a-p/2,t.b-(40+60*v+q.gb5(q)/2)))}for(b4=new B.dy(o,o.r,o.e);b4.A();)b2.cqG(b7,b4.d,b5)
b6.restore()},
cqG(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.b,h=D.nx.h(0,i)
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
r.b=A.af
r.c=1.2
r.r=A.c.j(0.35).gp(0)
d.aq(t,r)
r=h.b
p=e.c
o=C.bmH(B.lF(r.a),30,A.c,r.b,j,A.C)
r=o.b
s=r.c
r=r.a.c
o.a6(d,p.aH(0,new B.m(s/2,r.gb5(r)/2)))
n=C.bmH(h.a,11,A.c,j,j,A.C)
n.a6(d,e.c.a3(0,new B.m(-n.b.c/2,40)))
s=h.e
r=s.length
if(r!==0)m=s[A.n.F(e.d,r)]
else m=i==="pop"?D.aFB[A.n.F(e.d,6)]:j
h=h.c
if(h===D.t7){s=e.c.a3(0,new B.m(0,62))
r=B.M()
r.r=D.aGg[A.n.F(e.d,6)].gp(0)
d.P(s,5,r)}else if(m!=null){l=C.bmH(m,9.5,A.aE,j,j,A.O)
l.a6(d,e.c.a3(0,new B.m(-l.b.c/2,54)))}if(i==="pop"){m.toString
l=C.bmH(m,9.5,A.aE,j,j,A.O)
l.a6(d,e.c.a3(0,new B.m(-l.b.c/2,54)))}if(k.c)return
if(h!==D.yK)k.b86(d,e.c.aH(0,D.KS),q)
k.b86(d,e.c.a3(0,D.KS),q)},
b86(d,e,f){var w
$.U()
w=B.M()
w.r=A.c7.gp(0)
d.P(e,9,w)
w=B.M()
w.b=A.af
w.c=2.2
w.r=f.gp(0)
d.P(e,9,w)
w=B.M()
w.r=A.c.gp(0)
d.P(e,3.5,w)},
aE(d){return!0}}
C.aQF.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.er.prototype={}
C.um.prototype={
auF(d,e,f,g){var w=this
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
C.ad5.prototype={}
C.aed.prototype={}
C.a78.prototype={
bko(d,e,f){var w,v,u,t=this.r,s=this.f,r=0
for(;;){if(!(r<e&&s.length<160))break
w=t.hg()?-1:1
v=t.ai()*3.141592653589793*2
u=f*(0.3+t.ai())
s.push(new C.ad5(d.c,d.d,w*42,0,Math.cos(v)*u,Math.sin(v)*u-60,0.35+t.ai()*0.45));++r}},
ccn(d){var w,v,u,t,s,r,q
for(w=this.f,v=w.length,u=520*d,t=0;t<v;++t){s=w[t]
s.c=s.c+s.e*d
r=s.d
q=s.f
s.d=r+q*d
s.f=q+u
s.r-=d}A.d.bt(w,new C.bU1())},
anI(d,e,f,g){var w="p"+this.c++,v=new C.um(w,e,f,g)
v.auF(w,e,f,g)
this.a.push(v)
return v},
U(d,e){A.d.U(this.a,e)
A.d.bt(this.b,new C.bUc(e))},
a7(d){A.d.a7(this.a)
A.d.a7(this.b)},
cTj(d,e,f,g,h){return A.d.aR(this.b,new C.bU7(e,f,g,h))},
aox(d,e,f,g){var w
if(d===f||this.cTj(0,d,e,f,g))return null
w=new C.aed(d,e,f,g)
this.b.push(w)
return w},
aFw(d){var w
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
arm(d){return this.NI(d)&&!d.x&&d.cx>this.Bb(d)},
bcy(d){switch(d.b){case"battery":return 0.4+d.e*0.05
case"solar":return 3
case"crank":return 1.5
default:return 1.2}},
NI(d){var w=d.b
return w==="battery"||w==="solar"||w==="crank"||w==="turbine"},
cgA(d){var w,v=d.b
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
wn(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.d+=a4
a2.ccn(a4)
a2.w=Math.max(0,a2.w-a4)
a2.x=Math.max(0,a2.x-a4)
w=Math.min(a4*6,0.12)
for(v=a2.a,u=v.length,t=B.T(v).k("X<1>"),s=0;r=v.length,s<r;v.length===u||(0,B.I)(v),++s){q=v[s]
r=q.b
if((r==="buck"||r==="regulator")&&!q.x&&q.db===0&&q.dx===0){p=new B.X(v,new C.bUd(a2),t).cI(0,0,new C.bUe(a2))
q.cy=Math.max(0,p-(r==="regulator"?5:q.e))}}for(u=a4*0.25,s=0;s<r;++s){q=v[s]
if(q.b==="crank")q.f=Math.max(0,q.f-u)}u=x.S
o=B.S(x.N,u)
n=new C.bUg(o)
m=B.a([],x.t)
l=new C.bUf(m)
for(t=v.length,s=0;s<v.length;v.length===t||(0,B.I)(v),++s){q=v[s]
n.$2(q,0)
n.$2(q,1)}for(k=0;k<o.a;++k)m.push(k)
for(t=a2.b,r=t.length,s=0;s<t.length;t.length===r||(0,B.I)(t),++s){j=t[s]
i=l.$1(n.$2(j.a,j.b))
h=l.$1(n.$2(j.c,j.d))
if(i!==h)m[i]=h}g=B.S(u,u)
f=new C.bUi(g,l,n)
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
a2.bcu(e,d,w,!0)
for(u=v.length,a0=!1,s=0;s<u;++s){q=v[s]
t=q.b
if(!(t==="battery"||t==="solar"||t==="crank"||t==="turbine")||q.x){q.cx=0
continue}t=Math.max(0,-q.fr)
q.cx=t
a1=t/a2.Bb(q)
t=a1>1?Math.min(4,(a1-1)*1.5):0
q.CW=t
if(t>0)a0=!0}if(a0)a2.bcu(e,d,w,!0)
a2.bVZ(a4)},
bcu(b7,b8,b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=x.S,b4=B.S(x.N,b3),b5=new C.bU3(b4),b6=B.a([],x.t)
for(w=b2.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u){t=w[u]
b5.$2(t,0)
b5.$2(t,1)}for(s=0;s<b4.a;++s)b6.push(s)
r=new C.bU2(b6)
for(v=b2.b,q=v.length,u=0;u<v.length;v.length===q||(0,B.I)(v),++u){p=v[u]
o=r.$1(b5.$2(p.a,p.b))
n=r.$1(b5.$2(p.c,p.d))
if(o!==n)b6[o]=n}m=new C.bU5(B.S(b3,b3),r,b5)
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
if((a2==="battery"||a2==="solar"||a2==="crank"||a2==="turbine")&&!t.x){a3=1/(b2.bcy(t)*(1+t.CW))
a4=b2.aFw(t)*a3}else{a5=t.x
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
a3=a5?1e-9:i}else a3=1/b2.cgA(t)}}k.n(0,t,a3)
j.n(0,t,a4)
a2=e[o]
a2[o]=a2[o]+a3
a5=e[n]
a5[n]=a5[n]+a3
a2[n]=a2[n]-a3
a5[o]=a5[o]-a3
a0[o]=a0[o]+a4
a0[n]=a0[n]-a4}for(s=0;s<b7;++s){a1=e[s]
a1[s]=a1[s]+1e-9}l=b2.bZn(e,a0,b8)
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
bZn(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a2.length,a0=B.a([],x.t)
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
bVZ(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
for(w=a1.a,v=w.length,u=a2*0.015,t=a2*0.2,s=a2*0.8,r=a2*0.9,q=a1.y,p=0;p<w.length;w.length===v||(0,B.I)(w),++p){o=w[p]
n=o.b
m=n==="battery"
if(m&&o.e===1.5&&!o.x){l=o.fr
if(l>0.003)o.as=Math.min(1,o.as+t*Math.min(l,1))
else if(l<-0.003)o.as=Math.max(0,o.as-u*Math.min(-l,1))}m=!m
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x){k=a1.aFw(o)/a1.bcy(o)
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x&&o.cx>a1.Bb(o)&&a1.x<=0&&o.cx<k*0.55){a1.x=8
m=a1.e
if(m!=null)m.$2("overload",o)}if(k>0.3){m=o.cx
m=m>0.4&&m>k*0.55&&!a1.bNN(o)}else m=!1
l=o.Q
if(m){o.Q=l+r
a1.bko(o,3,260)
if(a1.w<=0){a1.w=0.35
m=a1.e
if(m!=null)m.$2("short",o)}if(o.Q>1.4)a1.uY(o,"The power source was joined straight back to itself with nothing using the power (a short circuit), so it overheated and burnt out. Always put a part such as a bulb between the + and the \u2212.")}else o.Q=Math.max(0,l-s)}m=o.dy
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
if(l>26)a1.uY(o,"The "+$.r5().h(0,n).b+" got "+A.h.a1(o.db,1)+" V going in, more than the 26 V it can take.")
if(i>1.5)a1.uY(o,"More than 1.5 amps went through the "+$.r5().h(0,n).b+". The gadget on its output takes too much power for it.")
if(m&&o.cy*i>2.5)a1.uY(o,"The regulator had to turn "+A.h.a1(o.cy,1)+" V into heat while "+A.h.S(i*1000)+" mA flowed. That is "+A.h.a1(o.cy*i,1)+" watts of heat, so it overheated. A step-down converter wastes far less.")}if(n==="diode"&&!o.x){m=q.h(0,o.a)
o.fx=m===!0?1:0
if(i>1.5)a1.uY(o,"More than 1.5 amps went through the diode, so it burnt out.")}f=D.B6.h(0,n)
if(f!=null){m=f.d
e=o.dy
d=m?e:Math.abs(e)
m=!o.x
a0=m&&d>=f.b
if(m&&Math.abs(e)>f.c){m=$.r5().h(0,n).b
l=f.b
l=l===A.h.b9(l)?""+A.h.S(l):B.v(l)
g=f.c
g=g===A.h.b9(g)?""+A.h.S(g):B.v(g)
a1.uY(o,"The "+m+" is made for "+l+" to "+g+" volts but got "+A.h.a1(Math.abs(o.dy),1)+" V, so it burnt out.")}m=a0&&!o.x?1:0
o.fx=m
o.ax=m>0?o.ax+a2:0
if(D.fAO.q(0,n)){m=o.fx>0?A.h.D((Math.abs(o.dy)-1)/6,0.15,1.4):0
o.fx=m
l=o.y
g=n==="fan"?30:26
o.y=l+m*a2*g}}switch(n){case"bulb":o.fx=o.x?0:A.h.D(j/0.9,0,1)
if(!o.x&&j>2.4)a1.uY(o,"The bulb got "+A.h.a1(Math.abs(o.dy),1)+" V but it is made for about 3 V, so its thin wire melted. Add a resistor or use a smaller battery.")
break
case"led":o.fx=o.x?0:A.h.D((i-0.001)/0.02,0,1)
if(!o.x&&i>0.045)a1.uY(o,"The LED had "+A.h.S(i*1000)+" milliamps going through it, far too much (it can take about 20). An LED always needs a resistor in the loop.")
break
case"heater":o.fx=A.h.D(j/14,0,1)
break
case"motor":n=A.h.D(i/0.5,0,1.6)
o.fx=n
o.y=o.y+n*a2*24
break
case"buzzer":o.fx=A.h.D(i/0.05,0,1)
break
case"ammeter":if(!o.x&&i>1.5)a1.uY(o,"The ammeter was wired straight across a power source, so far too much current went through it. An ammeter must go in the loop one after another with a part, never straight across a battery.")
break
case"fuse":o.fx=o.x?0:A.h.D(i/1,0,1)
if(!o.x&&i>1)a1.uY(o,"More than 1 amp flowed, so the fuse wire melted. That is exactly what a fuse is for: it breaks the loop to protect the other parts.")
break
case"resistor":if(!o.x&&j>0.8)a1.uY(o,"The resistor had to hold back too much power and got too hot. Use a bigger resistor or a smaller battery.")
break
case"capacitor":o.fx=A.h.D(Math.abs(o.z)/9,0,1)
if(!o.x&&Math.abs(o.z)>13)a1.uY(o,"The capacitor was charged to "+A.h.a1(Math.abs(o.z),1)+" V, more than it can hold.")
break
case"crank":o.y=o.y+o.f*a2*22
break
case"turbine":o.y=o.y+o.f*a2*14
break
case"solar":o.fx=o.f
break}}},
bNN(d){return A.d.aR(this.a,new C.bU0(d))},
uY(d,e){var w
d.x=!0
d.ay=e
this.bko(d,34,300)
w=this.e
if(w!=null)w.$2("burn",d)},
bp2(){var w,v,u,t
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
t.x=!1
t.ay=""
t.z=0}this.y.a7(0)},
aLW(d){var w=d.b
return D.aWM.q(0,w)||D.B6.am(0,w)||w==="buck"||w==="regulator"},
blT(d){var w,v=!0
if(!this.NI(d)){w=d.b
if(w!=="led")if(w!=="diode")if(!(w==="buck"||w==="regulator")){v=D.B6.h(0,w)
v=v==null?null:v.d
v=v===!0}}return v},
Xc(d,e){var w=this.b
return new B.X(w,new C.bUk(d,e),B.T(w).k("X<1>")).gI(0)},
rW(d){var w,v
if(d.x)return!1
w=d.b
if(D.B6.am(0,w))return d.fx>0
v=d.fx
return v>(w==="led"?0.02:0.05)},
bjU(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.b,g=$.r5().h(0,h).b
if(d.x){h=d.ay
return(h.length===0?"The "+g+" burnt out.":h)+" Press the spanner at the top to fit a new one."}if(!i.aLW(d)||i.rW(d))return null
w=i.Xc(d,0)
v=i.Xc(d,1)
u=w===0
if(u&&v===0)return"The "+g+" is not connected to anything yet. Drag a wire from one of its round dots to a battery, and another wire from its other dot back to the battery, so the electricity can go round a full loop."
if(u||v===0){h=u?"left (+)":"right"
return"Only one end of the "+g+" is wired. Electricity needs a full loop, so wire the "+h+" dot as well, and bring it back to the battery."}u=i.a
t=B.T(u).k("X<1>")
s=B.B(new B.X(u,i.gd10(),t),t.k("L.E"))
if(s.length===0)return"There is no power. Add a battery, a solar panel, a hand crank or a wind turbine."
if(h==="buck"||h==="regulator"){r=h==="regulator"?5:d.e
t=d.db
if(t<-0.3)return"The "+g+" is wired backwards. Its left dot (+) is the INPUT and goes to the battery +. The right dot is the OUTPUT that goes on to your gadget."
if(t<=r+0.2){h=r===A.h.b9(r)?""+A.h.S(r):B.v(r)
return"The "+g+" can only bring volts DOWN. It makes "+h+" V, but only "+A.h.a1(d.db,1)+" V arrives. Use a bigger battery (more volts going in than coming out), or lower the output setting."}}q=D.B6.h(0,h)
h=h==="led"
if(!h){t=q==null?null:q.d
p=t===!0}else p=!0
if(p&&d.dy<-0.3)return"The "+g+" is plugged in backwards. Its left dot is the + side and must go towards the + of the battery, and the right dot back to the \u2212. Swap its two wires."
for(t=i.NU("battery"),o=J.aL(t.a),t=new B.eu(o,t.b);t.A();){n=o.gO(o)
if(n.e===1.5&&n.as<=0.02&&i.Xc(n,0)+i.Xc(n,1)>0){if(n.dy<-0.3)return"The flat 1.5 V battery is wired backwards. Join the + of the solar panel to the + of the battery, and the \u2212 to the \u2212, to charge it."
return"The 1.5 V battery is flat (empty), so it gives no power yet. Charge it first: wire a solar panel to it (+ to +, \u2212 to \u2212) and wait until it is full, then wire it to the "+g+"."}}for(t=i.NU("switch"),o=J.aL(t.a),t=new B.eu(o,t.b);t.A();)if(!o.gO(o).w)return"A switch in the circuit is open (off), so the loop is broken. Tap the switch to close it."
for(t=u.length,m=0;m<t;++m){l=u[m]
if(l.x&&l!==d)return"The "+$.r5().h(0,l.b).b+" in the circuit has burnt out, which breaks the loop. Press the spanner at the top to repair it."}for(t=s.length,m=0;m<t;++m){k=s[m]
o=k.b
if(o==="solar"&&k.f<0.05)return"The solar panel has no light. Turn the sunlight up."
if(o==="turbine"&&k.f<0.05)return"The wind turbine has no wind. Turn the wind up."
if(o==="crank"&&k.f<0.05)return"The hand crank has stopped. Tap it again and again to spin it."}for(m=0;m<t;++m){k=s[m]
o=k.b
if((o==="battery"||o==="solar"||o==="crank"||o==="turbine")&&!k.x&&k.cx>i.Bb(k))return"The "+$.r5().h(0,o).b+" is overloaded. Everything connected to it asks for "+A.h.a1(k.cx,2)+" amps, but it can only give about "+A.h.a1(i.Bb(k),2)+" amps, so its volts sag and the "+g+" does not get enough. Take some gadgets off, or use a bigger battery."}if(q!=null&&Math.abs(d.dy)<q.b&&Math.abs(d.fr)>0.0005){j=A.d.aR(u,new C.bU8(i,d))
h=q.b
h=h===A.h.b9(h)?""+A.h.S(h):B.v(h)
u=A.h.a1(Math.abs(d.dy),1)
t=j?", or take out parts that share the voltage with it":""
return"The "+g+" needs at least "+h+" volts but only gets "+u+" V. Use a bigger battery"+t+"."}if(h&&Math.abs(d.fr)>0.0005)return"An LED needs about 2 volts to light up but only gets "+A.h.a1(Math.abs(d.dy),1)+" V. Use a bigger battery."
if(Math.abs(d.fr)<0.0005)return"No current is flowing through the "+g+". The loop is not complete: follow the wires from the battery + through every part and back to the battery \u2212. A wire is probably missing or on the wrong dot."
return"The "+g+" is not getting enough power ("+A.h.a1(Math.abs(d.dy),1)+" V). Try a bigger battery."},
NU(d){var w=this.a
return new B.X(w,new C.bUb(d),B.T(w).k("X<1>"))},
aLx(d){return this.NU(d).aR(0,new C.bUa(0.35))},
qC(d,e){return A.d.aR(this.a,new C.bU9(e))}}
C.alR.prototype={
a6(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=c1.a,b7=c1.b,b8=0+b6,b9=0+b7
$.U()
w=B.M()
w.r=F.nV.gp(0)
c0.aF(new B.a5(0,0,b8,b9),w)
w=C.iqU(c1)
v=$.i1b()
if(A.n.F(w.length,2)!==0)B.bj(B.dN('"points" must have an even number of values.',b5))
u=c0.b
if(u!=null)u.oC(v)
t=v.nn()
v=c0.c
v.drawPoints($.i23()[0],w,t)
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
b4.cPY(c0,new B.m(n*b6+m*(42+l),o*b7),new B.m(j*b6+i*(42+h),k.d*b7),p,p===r)}u=b4.d
if(u!=null&&b4.e!=null){g=C.i6b(u.a,u.b,c1)
u=b4.e
u.toString
$.U()
s=B.M()
s.r=A.ab.gp(0)
s.c=3
s.d=A.bI
c0.ag(g,u,s)}for(u=w.a,s=u.length,r=b4.c,o=b4.r,n=x.v,q=0;q<u.length;u.length===s||(0,B.I)(u),++q){f=u[q]
m=f.c*b6
l=f.d*b7
if(f.Q>0){k=Math.sin(w.d*30)
$.U()
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=F.O8.j(A.h.D(f.Q*0.45,0,0.6)).gp(0)
j.y=A.DF
c0.P(new B.m(m,l),46+14*k,j)}e=o.h(0,f.a)
if(e==null)e=1
J.bs(v.save())
v.translate(m,l)
k=A.h.D(A.n4.aC(0,A.h.D(e,0,1)),0.01,1.4)
v.scale(k,k)
b4.crJ(c0,f,f===r)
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
a0.r=A.aD.j(0.65+0.35*h).gp(0)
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
h.b=A.af
h.c=1.6
h.r=A.c.gp(0)
c0.ae(d,h)
b4.lQ(c0,"!",new B.m(j+-3,i+-8),A.c,14)}if(!f.x)j=(D.aWM.q(0,k)||D.B6.am(0,k)||k==="buck"||k==="regulator")&&!w.rW(f)&&w.Xc(f,0)+w.Xc(f,1)>0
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
m.b=A.af
m.c=2.4
m.r=(l&&w.blT(f)?A.c3:A.ab).gp(0)
c0.P(a9,6,m)
if(l&&w.blT(f))b4.lQ(c0,"+",new B.m(i+-4,j+-22),A.c3,13)}}for(v=w.f,s=v.length,q=0;q<v.length;v.length===s||(0,B.I)(v),++q){b0=v[q]
r=b0.a*b6+b0.c
o=b0.b*b7+b0.d
b1=new B.m(r,o)
b2=A.h.D(b0.r/0.8,0,1)
n=B.ap(M.OV,F.a1d,b2)
n.toString
m=b0.f
$.U()
l=new B.ar(A.V,A.S,A.X,A.Y,A.W)
l.r=n.gp(0)
l.c=2.4
l.d=A.bI
c0.ag(b1,new B.m(r-b0.e*0.035,o-m*0.035),l)
l=new B.ar(A.V,A.S,A.X,A.Y,A.W)
l.r=n.j(0.35*b2).gp(0)
l.y=A.Q3
c0.P(b1,4.5*b2+1,l)}if(A.d.aR(u,new C.bOl())){b3=A.d.cI(u,0,new C.bOm())
$.U()
b7=B.M()
b7.r=D.blQ.j(0.05+0.09*b3*(0.5+0.5*Math.sin(w.d*22))).gp(0)
c0.aF(new B.a5(0,0,b8,b9),b7)
b7="short|"+B.v(b6)
a9=$.aS5.h(0,b7)
if(a9==null){a9=B.h2(b5,A.cK,b5,b5,b5,D.fM_,A.a8,A.ca,b5,A.e7,A.cb)
a9.nO(b6-24)
$.aS5.n(0,b7,a9)}a9.a6(c0,new B.m(12,10))}},
lQ(d,e,f,g,h){var w,v=null,u=e+"|"+g.m()+"|"+B.v(h)
if($.aS5.a>300)$.aS5.a7(0)
w=$.aS5.h(0,u)
if(w==null){w=B.h2(v,A.cK,v,v,v,B.cX(v,v,v,v,v,v,v,v,v,B.l(v,v,g,v,v,v,v,v,v,v,v,h,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),e),A.a8,A.ca,v,A.e7,A.cb)
w.eO()
$.aS5.n(0,u,w)}w.a6(d,f)},
cPY(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new B.aK($.U().r,A.ak,null,null,B.a([],x.v))
e.E(new B.b0(a0.a,a0.b))
w=C.hZ2(a0,a1,a2)
e.E(new B.co(w.a,w.b,a1.a,a1.b))
v=a2.a
u=Math.abs(v.fr)
t=a2.c
s=Math.abs(t.fr)
r=u+s
q=u>0.003&&s>0.003
p=Math.max(v.Q,t.Q)
if(p>0.05){u=B.ap(A.aQ,F.O8,A.h.D(p/1.2,0,1))
u.toString
o=u}else if(q){u=B.ap(A.aH,A.aQ,A.h.D(r*1.2,0,1))
u.toString
o=u}else o=A.bl
u=B.M()
u.b=A.af
u.c=a3?7:5
u.d=A.bI
s=a3?A.c:o
u.r=s.j(q?0.4:0.55).gp(0)
d.ae(e,u)
u=B.M()
u.b=A.af
u.c=2.4
u.d=A.bI
u.r=(a3?A.c:o).gp(0)
d.ae(e,u)
if(q){n=new B.anG(new B.vg(B.A3(e),!1,B.a([],x.l))).gH(0)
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
f=t[u].Xr(g)
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=A.c.gp(0)
d.P(f.a,2.6,j);++k}}},
a0C(d,e,f,g){var w,v,u,t
$.U()
w=B.M()
v=g?A.aY:A.a5
u=g?A.b2:A.a9
t=B.ap(e,A.v,0.3)
t.toString
w.san(new B.a7(v,u,A.w,B.a([e,f,e,t],x.O),A.JD,null).aB(0,d))
return w},
b2j(d,e,f){return this.a0C(d,e,f,!0)},
cbZ(d,e){return this.a0C(d,A.bl,A.hZ,e)},
alk(d,e){var w,v,u
$.U()
w=B.M()
w.san(D.eSM.aB(0,B.c0(e,4.2)))
d.P(e,4.2,w)
w=e.a3(0,D.eHU)
v=e.a3(0,D.eI3)
u=B.M()
u.r=A.cU.gp(0)
u.c=1.2
d.ag(w,v,u)},
crJ(c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=4294626325,b5=4286331629,b6=4287322667,b7=4293870660,b8=$.U(),b9=B.M()
b9.san(D.ccM.aB(0,D.fwU))
b9.c=3.4
b9.d=A.bI
w=B.M()
w.r=A.v.j(0.45).gp(0)
w.y=O.p4
c0.c5(D.fwJ,w)
if(c2){w=B.bx(D.fwS,A.k7)
v=B.M()
v.r=A.c.j(0.14).gp(0)
c0.aq(w,v)}u=C.hCC(c1)
c0.ag(new B.m(-u,0),D.eJr,b9)
c0.ag(D.eGy,new B.m(u,0),b9)
t=c1.x
w=c1.b
s=D.mQ.am(0,w)&&c1.ch!==1
if(s){J.bs(c0.c.save())
c0.bU(0,c1.ch)}switch(w){case"battery":b2.bKr(c0,c1)
break
case"solar":r=B.bx(D.fwL,A.jM)
c0.aq(r,b2.a0C(new B.a5(r.a,r.b,r.c,r.d),A.d1,A.bP,!1))
b8=B.M()
w=B.ap(D.bpU,A.dj,0.25+0.55*c1.f)
w.toString
v=B.ap(D.bzB,A.m2,0.3+0.4*c1.f)
v.toString
b8.san(new B.a7(A.ax,A.aC,A.w,B.a([w,v],x.O),b3,b3).aB(0,D.ac5))
c0.aF(D.ac5,b8)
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
c0.P(D.eGC,4+4*w,b8)
break
case"crank":o=B.bx(D.fwv,A.h7)
c0.aq(o,b2.b2j(new B.a5(o.a,o.b,o.c,o.d),A.bx,A.bQ))
b8=B.M()
b8.san(D.aUP.aB(0,B.c0(A.J,12)))
c0.P(A.J,12,b8)
n=new B.m(Math.cos(c1.y)*22,Math.sin(c1.y)*22)
b8=B.M()
b8.r=A.cG.gp(0)
b8.c=5
b8.d=A.bI
c0.ag(A.J,n,b8)
b8=B.M()
b8.san(D.eT8.aB(0,B.c0(n,7)))
c0.P(n,7,b8)
b2.alk(c0,D.eJk)
b2.alk(c0,D.eGm)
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
b8.san(D.eSP.aB(0,B.c0(A.J,4.5)))
c0.P(A.J,4.5,b8)
break
case"switch":o=B.bx(D.fwD,A.ps)
b8=B.M()
b8.san(D.awp.aB(0,new B.a5(o.a,o.b,o.c,o.d)))
c0.aq(o,b8)
b2.alk(c0,D.VY)
b2.alk(c0,D.aPw)
h=c1.w?D.aPw:H.aPm
b8=B.M()
b8.r=A.ay.gp(0)
b8.c=6
b8.d=A.bI
c0.ag(D.VY,h,b8)
b8=B.M()
b8.r=(c1.w?A.bf:A.bP).gp(0)
b8.c=4
b8.d=A.bI
c0.ag(D.VY,h,b8)
b8=B.l4(D.VY,h,0.85)
b8.toString
w=B.M()
w.r=A.aD.gp(0)
c0.P(b8,5,w)
break
case"fuse":g=B.bx(D.aVE,D.aUU)
b8=B.M()
b8.r=A.fE.j(0.25).gp(0)
c0.aq(g,b8)
b8=B.M()
b8.b=A.af
b8.c=1.4
b8.r=A.aE.gp(0)
c0.aq(g,b8)
if(!t){b8=B.M()
b8.c=1.6
b8.r=B.ap(A.bP,A.cY,c1.fx).gp(0)
c0.ag(D.aPS,D.aPu,b8)}else{b8=B.M()
b8.c=1.6
b8.r=A.bX.gp(0)
c0.ag(D.aPS,D.eJP,b8)
b8=B.M()
b8.c=1.6
b8.r=A.bX.gp(0)
c0.ag(D.eHp,D.aPu,b8)
b8=B.M()
b8.r=A.e0.gp(0)
c0.P(A.J,6,b8)}for(f=0;f<2;++f){e=B.c1(new B.m(M.ht[f]*22,0),20,9)
c0.aq(B.bx(e,A.hv),b2.a0C(e,A.df,A.nP,!0))}break
case"pot":b8=B.M()
b8.san(D.eT_.aB(0,B.c0(A.J,21)))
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
b8.san(D.eSN.aB(0,B.c0(A.J,13)))
c0.P(A.J,13,b8)
a0=2.356194490192345+c1.f*3.141592653589793*1.5
b8=Math.cos(a0)
w=Math.sin(a0)
v=Math.cos(a0)
m=Math.sin(a0)
k=B.M()
k.r=A.aQ.gp(0)
k.c=3
k.d=A.bI
c0.ag(new B.m(b8*3,w*3),new B.m(v*12,m*12),k)
break
case"resistor":a1=B.bx(D.aVE,D.aUU)
b8=B.M()
b8.san(D.cgi.aB(0,new B.a5(a1.a,a1.b,a1.c,a1.d)))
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
c0.aF(D.fx5,b8)
b8=c1.r
b2.lQ(c0,b8>=1000?"1k\u03a9":""+A.h.S(b8)+"\u03a9",D.eIQ,A.ab,10)
break
case"bulb":w=c1.fx
if(w>0){v=B.M()
v.r=A.eL.j(0.55*w).gp(0)
v.y=A.DF
c0.P(H.we,34,v)}o=B.c1(D.eFh,12,18)
c0.aq(B.bx(o,A.hv),b2.a0C(o,A.bl,A.dW,!0))
for(p=0;p<3;++p){w=13+p*3.5
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.dJ.gp(0)
v.c=1
c0.ag(new B.m(-9,w),new B.m(9,w),v)}w=B.M()
if(t)v=A.GZ
else{v=B.ap(A.dW,A.i1,c1.fx)
m=c1.fx
v=v.j(0.25+0.7*m)}if(t)m=A.Hk
else{m=B.ap(A.d1,A.eL,c1.fx)
m.toString}w.san(new B.bX(A.n2,0.5,A.w,b3,0,B.a([v,m.j(0.18+0.5*c1.fx)],x.O),b3,b3).aB(0,B.c0(A.up,17)))
c0.P(A.up,17,w)
w=B.M()
w.b=A.af
w.c=1.4
w.r=A.c.j(0.6).gp(0)
c0.P(A.up,17,w)
b8=b8.r
w=x.v
m=new B.aK(b8,A.ak,b3,b3,B.a([],w))
m.E(new B.b0(-9,-12))
m.E(new B.co(-12,-4,-9,0))
v=B.M()
v.b=A.af
v.c=2
v.r=A.c.j(0.45).gp(0)
c0.ae(m,v)
v=B.M()
v.r=A.cH.gp(0)
v.c=1.4
c0.ag(D.eJJ,D.eJL,v)
v=B.M()
v.r=A.cH.gp(0)
v.c=1.4
c0.ag(D.eHi,D.eHl,v)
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
b8.b=A.af
b8.c=1.8
if(t)w=A.bc
else{w=B.ap(A.d1,D.br1,c1.fx)
w.toString}b8.r=w.gp(0)
c0.ae(a4,b8)
break
case"led":w=c1.fx
if(w>0){v=B.M()
v.r=A.aD.j(0.6*w).gp(0)
v.y=D.bNW
c0.P(A.up,30,v)}w=B.M()
w.r=A.dW.gp(0)
w.c=2.4
c0.ag(D.eJR,D.eJQ,w)
w=B.M()
w.r=A.dW.gp(0)
w.c=2.4
c0.ag(D.eHr,D.eHq,w)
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
else{m=B.ap(A.eF,D.bsK,c1.fx)
m.toString}if(t)k=A.lD
else{k=B.ap(A.kL,A.aD,c1.fx)
k.toString}v.san(new B.a7(A.ax,A.aC,A.w,B.a([m,k],x.O),b3,b3).aB(0,D.fvY))
c0.ae(a6,v)
v=B.M()
v.b=A.af
v.c=1.2
v.r=A.jY.gp(0)
c0.ae(a6,v)
v=B.M()
v.r=A.ev.gp(0)
c0.aF(D.fw3,v)
w=new B.aK(b8,A.ak,b3,b3,B.a([],w))
w.E(new B.b0(-7,-4))
w.E(new B.co(-6,-12,0,-15))
b8=B.M()
b8.b=A.af
b8.c=2
b8.r=A.c.j(0.5).gp(0)
c0.ae(w,b8)
break
case"motor":a7=new B.a5(-28,-14,20,14)
c0.aq(B.bx(a7,A.iF),b2.b2j(a7,A.ao,A.bo))
b8=B.M()
b8.r=A.cu.gp(0)
c0.aF(D.fvv,b8)
b8=B.M()
b8.r=A.cG.gp(0)
c0.aF(D.fvx,b8)
b8=c0.c
J.bs(b8.save())
b8.translate(31,0)
for(l=0;l<3;++l){J.bs(b8.save())
b8.rotate((c1.y+l*2.094)*180/3.141592653589793,0,0)
w=B.c1(H.aPh,15,7)
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.r=A.cY.j(0.9).gp(0)
c0.c5(w,v)
b8.restore()}w=B.M()
w.r=A.ay.gp(0)
c0.P(A.J,3,w)
b8.restore()
b2.lQ(c0,"M",D.eJj,A.ay,14)
break
case"buzzer":a8=B.c1(A.J,42,42)
b8=B.M()
b8.san(D.eT3.aB(0,a8))
c0.c5(a8,b8)
b8=B.M()
b8.r=A.v.gp(0)
c0.P(A.J,6,b8)
b8=B.M()
b8.b=A.af
b8.c=1.4
b8.r=A.aS.gp(0)
c0.P(A.J,6,b8)
b2.lQ(c0,"+",D.eJc,A.ab,12)
for(b8=b2.b,l=1;l<=3;++l){w=c1.fx
v=w>0?A.h.F(b8.d*14,5):0
v=B.c0(A.J,24+l*5+v)
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.b=A.af
m.c=2
m.r=A.c8.j(w*(1-l*0.22)).gp(0)
c0.cT(v,-0.7,1.4,!1,m)}break
case"heater":o=B.bx(D.fwz,A.iF)
w=B.M()
w.san(D.cdQ.aB(0,new B.a5(o.a,o.b,o.c,o.d)))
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
w.b=A.af
w.c=10
w.r=D.brN.j(0.5*b8).gp(0)
w.y=A.lf
c0.ae(a9,w)}$.U()
b8=B.M()
b8.b=A.af
b8.c=3.2
b8.d=A.bI
b8.r=B.ap(A.mt,Ag.zk,c1.fx).gp(0)
c0.ae(a9,b8)
break
case"capacitor":a7=new B.a5(-16,-22,16,18)
b8=B.bx(a7,A.iF)
w=B.M()
w.san(D.awb.aB(0,a7))
c0.aq(b8,w)
w=B.M()
w.r=A.bP.gp(0)
c0.aF(D.fwd,w)
for(p=0;p<4;++p)b2.lQ(c0,"\u2212",new B.m(-14,-18+p*9),A.ay,11)
b0=new B.a5(-16,-24,16,-17)
c0.aq(B.bx(b0,A.hv),b2.cbZ(b0,!1))
b8=38*c1.fx
w=18-b8
$.U()
v=B.M()
v.r=A.bf.j(0.5).gp(0)
c0.aF(new B.a5(-3,w,11,w+b8),v)
b2.lQ(c0,"1F",H.we,A.c,11)
break
case"radio":a1=B.bx(D.ac5,A.h7)
b8=B.M()
b8.san(D.cgx.aB(0,new B.a5(a1.a,a1.b,a1.c,a1.d)))
c0.aq(a1,b8)
b8=B.M()
b8.b=A.af
b8.c=1.4
b8.r=A.nP.j(0.6).gp(0)
c0.aq(a1,b8)
b8=B.bx(D.fwA,A.jM)
w=B.M()
w.r=A.e8.gp(0)
c0.aq(b8,w)
for(p=0;p<6;++p){b8=-10+p*4.4
w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=A.mt.gp(0)
w.c=1.4
c0.ag(new B.m(-27,b8),new B.m(-3,b8),w)}b8=B.M()
b8.r=(c1.fx>0?A.hd:A.oN).gp(0)
c0.aF(D.fvC,b8)
if(c1.fx>0){b8=8+A.h.F(b2.b.d*7,18)
w=B.M()
w.r=A.bD.gp(0)
w.c=1.6
c0.ag(new B.m(b8,-13),new B.m(b8,-3),w)}b8=B.M()
b8.san(D.aUP.aB(0,B.c0(D.ab1,6)))
c0.P(D.ab1,6,b8)
b8=B.M()
b8.r=A.nP.gp(0)
c0.P(D.eGx,4,b8)
b8=B.M()
b8.r=A.dW.gp(0)
b8.c=1.8
c0.ag(D.eGs,D.aPB,b8)
if(c1.fx>0)for(b8=b2.b,l=1;l<=2;++l){w=B.c0(D.aPB,4+l*5+A.h.F(b8.d*8,5))
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.b=A.af
v.c=1.4
v.r=A.oV.j(0.7).gp(0)
c0.cT(w,-2.4,1.6,!1,v)}break
case"tv":w=B.bx(D.fwK,A.iF)
v=B.M()
v.r=M.nl.gp(0)
c0.aq(w,v)
b1=B.bx(D.fwH,A.hv)
if(c1.fx>0&&!c1.x){b8=c0.c
J.bs(b8.save())
b8.clipRRect(B.nq(b1),$.n1(),!0)
b8.translate(-33,-21)
K.hbv(c0,D.fDD,c1.at,b2.b.d,c1.ax,-1,b3,b3)
b8.restore()
b8=B.M()
b8.r=A.bf.gp(0)
c0.P(D.eGJ,1.6,b8)}else{w=B.M()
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
b8.r=A.bx.gp(0)
c0.aF(D.fw2,b8)
break}C.iLW(c0,c1,b2.b.d,b2.gcgB())
if(t)b2.lQ(c0,"\u2716",D.eJT,A.aD,14)
if(s)c0.c.restore()},
aUe(d,e,f,g){var w,v,u,t,s,r,q,p,o=new C.bOk(),n=e.d,m=e.b,l=n-m,k=e.a,j=m+l*0.06,i=k+l*0.16,h=new B.a5(k,j,i,j+l*0.88)
j=l*0.08
k=B.bx(h,new B.aO(j,j))
$.U()
w=B.M()
w.san(o.$2(h,D.dkF))
d.aq(k,w)
i-=0.5
w=l*0.2
k=e.c-w
v=new B.a5(i,m,k,n)
u=k-i
t=i+u*0.66
s=B.M()
s.san(o.$2(v,D.dKd))
d.aF(new B.a5(i,m,t,n),s)
s=B.M()
s.san(o.$2(v,D.diM))
d.aF(new B.a5(t,m,k,n),s)
k-=0.5
s=m+j
n=l*0.12
r=k+n
q=new B.a5(k,s,r,s+l*0.84)
s=B.M()
s.san(o.$2(q,D.aFF))
d.aF(q,s)
r-=0.5
s=m+l*0.3
p=new B.a5(r,s,r+l*0.1,s+l*0.4)
s=l*0.05
s=B.bx(p,new B.aO(s,s))
r=B.M()
r.san(o.$2(p,D.aFF))
d.aq(s,r)
r=i+2
s=m+l*0.18
o=B.M()
o.r=A.c.j(0.18).gp(0)
d.aF(new B.a5(r,s,r+(u-4),s+j),o)
if(f){o=l*0.42
this.lQ(d,"+",new B.m(t+u*0.08,m+n),A.di,o)
if(g!=null)this.lQ(d,g,new B.m(i+u*0.12,m+w),A.bP,o)}},
bNz(d,e,f){return this.aUe(d,e,!0,f)},
bNy(d,e,f){return this.aUe(d,e,f,null)},
bKr(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=a6.e,a4=B.v(a3===A.h.b9(a3)?A.h.S(a3):a3)+"V"
if(a3<=2){a2.bNz(a5,D.fwy,a4)
a2.lQ(a5,"\u2212",D.eJt,A.ab,12)
a2.lQ(a5,"+",D.eGn,A.aQ,12)
$.U()
w=B.M()
w.r=A.bz.gp(0)
a5.aF(D.fwm,w)
w=a6.as
v=B.M()
v.r=B.ap(A.aD,A.bf,w).gp(0)
a5.aF(new B.a5(-22,15,-22+44*w,19),v)
if(a6.as<=0.02)a2.lQ(a5,"FLAT",D.eJ_,A.c3,9)}else if(a3<=4.5){u=a3>3?3:2
t=u*13+6
w=-t/2
v=w+t
s=new B.a5(-31,w,31,v)
r=B.bx(s,A.jM)
$.U()
q=B.M()
q.san(D.cfY.aB(0,s))
a5.aq(r,q)
for(r=w+3,p=0;p<u;++p){q=r+p*13
a2.bNy(a5,new B.a5(-27,q,25,q+11.5),!1)}for(q=r+(t-6),o=0;o<2;++o){n=D.diG[o]
$.U()
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=A.dW.gp(0)
a5.aF(new B.a5(n,r,n+1.6,q),m)}a2.lQ(a5,a4,new B.m(-9,v+1),A.aQ,10)
a2.lQ(a5,"+",new B.m(25,w-13),A.aQ,11)}else if(a3<=9){l=new B.a5(-18,-16,18,18)
w=B.bx(l,A.hv)
v=$.U()
r=B.M()
r.san(D.cge.aB(0,l))
a5.aq(w,r)
k=new B.a5(-18,-4,18,18)
r=B.rp(k,A.hv,A.hv,A.bJ,A.bJ)
w=B.M()
w.san(D.awb.aB(0,k))
a5.aq(r,w)
j=new B.a5(-18,-16,18,-11)
w=B.rp(j,A.bJ,A.bJ,A.hv,A.hv)
r=B.M()
r.san(D.cgF.aB(0,j))
a5.aq(w,r)
i=B.M()
i.san(D.eTj.aB(0,D.fw6))
a5.P(D.aPW,4,i)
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
a5.P(D.eHy,2,w)
a2.lQ(a5,"9V",D.eJW,A.c,13)
a2.lQ(a5,"+",D.eIW,A.aQ,11)}else{e=new B.a5(-34,-12,34,18)
w=B.bx(e,A.hv)
$.U()
v=B.M()
v.san(D.cdL.aB(0,e))
a5.aq(w,v)
d=new B.a5(-36,-18,36,-10)
v=B.bx(d,D.eTr)
w=B.M()
w.san(D.aws.aB(0,d))
a5.aq(v,w)
for(g=0;g<6;++g){w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=A.ay.gp(0)
a5.P(new B.m(-14+g*5.6,-14),1.6,w)}w=B.M()
w.r=A.bw.j(0.92).gp(0)
a5.aF(D.fwI,w)
for(o=0;o<2;++o){w=D.cIZ[o]
n=w.a
a0=w.b
a1=B.c1(new B.m(n,-21),7,8)
w=B.bx(a1,A.FE)
v=new B.ar(A.V,A.S,A.X,A.Y,A.W)
v.san(D.cej.aB(0,a1))
a5.aq(w,v)
v=B.bx(B.c1(new B.m(n,-24),3.5,9),A.FE)
w=new B.ar(A.V,A.S,A.X,A.Y,A.W)
w.r=a0.gp(a0)
a5.aq(v,w)}a2.lQ(a5,"\u2212",D.eJu,A.ab,11)
a2.lQ(a5,"+",D.eGi,A.aD,11)
a2.lQ(a5,"12V",H.aPQ,A.ay,11)}},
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
n.auF(o,r,q,p)
k.push(n)
J.im(s[4],new C.cyL(n))
w.n(0,s[0],n)}for(k=this.d,v=k.length,t=0;t<k.length;k.length===v||(0,B.I)(k),++t){u=k[t].a
m=w.h(0,u[0])
l=w.h(0,u[2])
if(m!=null&&l!=null)d.aox(m,u[1],l,u[3])}}}
C.alP.prototype={
R(){var w=x.N
return new C.alQ(B.c3(2000,1,1,0,0,0,0,0),A.J,A.aA,B.S(w,x.gl),B.aT(w),$,A.bG,0,B.a([],x.X),null,null)}}
C.alQ.prototype={
ahB(d){var w=this,v=w.ch
if(v!=null)v.a2(0)
w.l(new C.bNY(w,d))
w.ch=B.cE(A.mB,new C.bNZ(w))},
t(){var w=this.ch
if(w!=null)w.a2(0)
w=this.db
if(w!=null)w.a2(0)
this.bzX()},
a2W(d,e){return this.cpw(d,e)},
b6M(d){return this.a2W(d,!1)},
cpw(d,e){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$a2W=B.e(function(f,g){if(f===1)return B.f(g,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
r=d.at
q=e?A.o6:A.zv
p=d.b
w=3
return B.b(K.hz2(s,r,p,d.ax<3.2,q,$.r5().h(0,p).b),$async$a2W)
case 3:o=g
t.cy=!1
if(o!=null)d.at=o
case 1:return B.h(u,v)}})
return B.i($async$a2W,v)},
cCF(d){var w=this,v=new B.W(Date.now(),0,!1),u=w.CW.bY(0,d.a,new C.bO_()),t=J.cK(u)
t.K(u,v)
t.bt(u,new C.bO0(v))
if(t.gI(u)>=4){t.a7(u)
t=w.db
if(t!=null)t.a2(0)
w.a4i(d)
return}if(t.gI(u)===3){t=w.db
if(t!=null)t.a2(0)
w.db=B.cE(A.j6,new C.bO1(w,u,d))}},
a2A(d){return this.cnL(d)},
cnL(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$a2A=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
w=3
return B.b(C.iNe(s,d.b,A.h.S(A.h.F(t.a.c.d*0.12,1)*100)),$async$a2A)
case 3:t.cy=!1
case 1:return B.h(u,v)}})
return B.i($async$a2A,v)},
a4i(d){return this.cA7(d)},
cA7(d){var w=0,v=B.j(x.H),u=this,t
var $async$a4i=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(A.L,null,new C.bNW(u,d),t,!0,!0,!0,null,!1,!1,x.H),$async$a4i)
case 2:return B.h(null,v)}})
return B.i($async$a4i,v)},
Y(){this.a5()
this.bm2()
this.mz()},
bm2(){this.a.c.e=new C.bOh(this)},
mS(d){var w,v,u,t,s,r,q=this,p="tri",o="noise"
q.a.c.wn(0,d)
for(w=q.a.c.a,v=w.length,u=q.cx,t=0;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
r=D.mQ.h(0,s.b)
if((r==null?null:r.b)!==D.Bx)continue
if(s.fx>0&&!s.x){q.a.toString
if(!u.q(0,s.a)&&!q.cy){u.K(0,s.a)
q.a2W(s,!0)}}else u.U(0,s.a)}if((q.ax+=d)>0.16){q.ax=0
for(w=q.a.c.a,v=w.length,t=0;t<w.length;w.length===v||(0,B.I)(w),++t){s=w[t]
if(s.x)continue
switch(s.b){case"buzzer":u=s.fx
if(u>0.2)G.dI(520,"",110,0,0.16*u,"square")
break
case"motor":u=s.fx
if(u>0.08)G.dI(60+u*55,"",130,0,0.12,p)
break
case"heater":if(s.fx>0.2)u=A.cX.ai()<0.5
else u=!1
if(u)G.dI(2400,"",25,0,0.12*s.fx,o)
break
case"radio":if(s.fx>0){G.dI(900+A.cX.aw(800),"",90,0,0.1,o)
if(A.cX.ai()<0.35)G.dI(300+A.cX.aw(6)*70,"",150,0,0.12,p)}break
case"tv":if(s.fx>0)u=A.cX.ai()<0.4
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
case"kettle":if(s.fx>0)u=A.cX.ai()<0.5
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
q.l(new C.bOi())},
bdZ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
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
b7r(d){var w,v,u,t,s,r,q,p,o
for(w=this.a.c.a,v=B.T(w).k("dp<1>"),w=new B.dp(w,v),w=new B.bQ(w,w.gI(0),v.k("bQ<aj.E>")),u=d.a,v=v.k("aj.E"),t=d.b;w.A();){s=w.d
if(s==null)s=v.a(s)
r=s.c
q=this.at
p=s.d
o=D.mQ.am(0,s.b)?s.ch:1
if(Math.abs(u-r*q.a)<36*o&&Math.abs(t-p*q.b)<26*o)return s}return null},
cPZ(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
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
h=C.hZ2(new B.m(k,n),new B.m(i,l),p)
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
ahz(){this.a.toString
this.l(new C.bNn())},
bwA(d){var w,v,u,t,s,r,q,p=this,o=null,n=0
for(;;){if(!(n<6&&o==null))break
for(w=0.13+n*0.15,v=0;v<3;++v){u=D.dmp[v]
if(!A.d.aR(p.a.c.a,new C.bOj(u,w))){o=new B.m(u,w)
break}}++n}t=p.a.c
s=o==null
r=s?A3.Bm:o
s=s?A3.Bm:o
q=t.anI(0,d,r.a,s.b)
s=p.a.d
if(s!=null)s.n(0,q.a,0)
p.d=q
p.x=null
G.dI(1200,"",50,0,0.3,"tri")
p.ahz()},
C(d){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
w=B.a([],x.s)
for(v=0;v<76;++v)w.push(D.Uk[v].a)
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
w.push(n.b7g(s,!0))
n.a.toString
if(t)w.push(n.b7g(r,!0))
w.push(B.E(B.cg(new C.bOg(n,q)),1))
return B.w(w,A.l,null,A.e,A.i,0,A.p)},
b7g(d,e){var w,v,u,t,s,r,q,p=null,o=A.c.j(0.08),n=x.p,m=B.a([],n)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.I)(d),++v){u=d[v]
t=$.r5()
s=t.h(0,u).d.j(0.14)
r=new B.aO(14,14)
q=new B.ax(t.h(0,u).d.j(0.5),1,A.r,-1)
m.push(B.aA(p,B.q(p,B.w(B.a([B.c(t.h(0,u).c,p,p,p,p,p,p,A.yl,p,p,p),B.c(t.h(0,u).b,p,1,A.a2,p,p,p,A.oy,p,p,p)],n),A.l,p,A.ba,A.i,0,A.p),A.f,p,p,new B.p(s,p,new B.bE(q,q,q,q),new B.bc(r,r,r,r),p,p,A.m),p,p,p,L.o7,p,p,p,62),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bNo(this,u),p,p,p,p,p,p,!1,A.a4))}return B.q(p,B.ck(m,p,p,A.hi,p,p,A.aJ,!1),A.f,p,p,new B.p(L.CS,p,new B.bE(A.a1,A.a1,new B.ax(o,1,A.r,-1),A.a1),p,p,p,A.m),p,58,p,p,p,p,p,p)},
crK(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=a2.b,a1=$.r5().h(0,a0)
a1.toString
w=a2.dy
v=a2.fr
u=new C.bNK(e,a1)
t=new C.bNJ()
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
m=B.a([B.A(B.a([n,A.aa,o,B.aA(d,B.q(d,B.c(e.f?"Less":"About",d,d,d,d,d,d,A.Xu,d,d,d),A.f,d,d,new B.p(d,d,l,m,d,d,A.m),d,d,d,d,A.p3,d,d,d),A.y,!1,D.hRL,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.bNv(e),d,d,d,d,d,d,!1,A.a4),B.aI(d,d,d,d,D.c88,d,d,d,new C.bNw(e,a2),d,d,d,d,"Remove part",A.cp),B.aI(d,d,d,d,Ar.RK,d,d,d,new C.bNx(e),d,d,d,d,d,A.cp)],k),A.l,d,A.e,A.i,0,d,d)],k)
if(e.f)A.d.u(m,B.a([B.c(a1.e,d,d,d,d,d,d,A.LU,d,d,d),A.cR,B.c("How it is made: "+a1.f,d,d,d,d,d,d,U.aZF,d,d,d)],k))
m.push(A.aj)
if(a2.x)m.push(D.h5T)
else m.push(new B.C(A.eW,B.A(B.a([t.$2(A.h.a1(Math.abs(a2.dy),2),"VOLTS"),A.b6,t.$2(A.h.a1(Math.abs(a2.fr)*1000,0),"MILLIAMPS"),A.b6,t.$2(A.h.a1(Math.abs(w*v),2),"WATTS")],k),A.l,d,A.e,A.i,0,d,d),d))
j=e.a.c.bjU(a2)
if(j!=null){a1=(a2.x?A.aD:A.as).j(0.14)
w=B.o(10)
v=B.K((a2.x?A.aD:A.as).j(0.5),A.r,1)
m.push(new B.C(A.hq,B.q(d,B.c((a2.x?"Why it burnt out":"Why it is not working")+": "+j,d,d,d,d,d,d,D.h1G,d,d,d),A.f,d,d,new B.p(a1,d,v,w,d,d,A.m),d,d,d,d,A.ct,d,d,d),d))}if(C.hwi(a0)){a1=B.a([],k)
for(i=0;i<10;i=h){h=i+1
a1.push(new B.C(A.eW,new E.e7("CH "+h,a2.at===i,new C.bNB(e,a2,i),d,r,d),d))}a1=B.cb(B.A(a1,A.l,d,A.e,A.i,0,d,d),A.t,d,A.y,d,d,d,d,d,A.aJ)
if(e.a.c.rW(a2)){w=F.U8[A.n.F(a2.at,10)]
v=e.f?" Tap the TV 3 times quickly to open the big screen.":""
v="Showing: "+w.a+"."+v
w=v}else w="The TV is off. Give it power with the + dot towards the battery +."
a1=B.a([A.aj,a1,A.at,B.c(w,d,e.f?4:1,A.a2,d,d,d,N.hK,d,d,d)],k)
if(e.a.c.rW(a2))a1.push(new E.fQ(A.xw,"Open big screen",new C.bNC(e,a2),r,d))
A.d.u(m,a1)}if(D.mQ.am(0,a0)&&!C.hwi(a0)){a1=B.a([A.aj],k)
if(e.f||!e.a.c.rW(a2))a1.push(B.c(e.a.c.rW(a2)?"Playing NGMY ads. Tap it 3 times quickly, or press the button, to open it and use its apps. Tap it 4 times to make it bigger.":"It is off. Too few volts and it stays dark, too many and it burns out. Bring big battery volts down with a step-down converter.",d,d,d,d,d,d,N.hK,d,d,d))
if(e.a.c.rW(a2))a1.push(new E.fQ(A.Rn,"Open the "+$.r5().h(0,a0).b,new C.bND(e,a2),r,d))
A.d.u(m,a1)}if(D.mQ.am(0,a0))A.d.u(m,B.a([A.aj,new E.fQ(A.E6,"Make it bigger (or tap it 4 times)",new C.bNE(e,a2),r,d)],k))
e.a.toString
a1=a0==="buck"
if(a1||a0==="regulator"){w=A.h.a1(a2.db,1)
if(e.a.c.rW(a2))v=a2.dx
else{e.a.toString
v=a0==="regulator"?5:a2.e}v=B.a([A.aj,B.c("Volts in: "+w+" V   \u2192   Volts out: "+A.h.a1(v,1)+" V",d,d,d,d,d,d,D.fWs,d,d,d)],k)
if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dH_[g]
w=f===A.h.b9(f)?A.h.S(f):f
a1.push(new E.e7(B.v(w)+" V out",a2.e===f,new C.bNF(e,a2,f),d,r,d))}v.push(new B.C(A.kR,B.bV(A.bF,a1,A.bp,d,0,6),d))}if(a0==="regulator")v.push(D.hld)
A.d.u(m,v)}if(e.a.c.NI(a2)&&!a2.x){a1=A.h.a1(a2.cx,2)
w=A.h.a1(e.a.c.Bb(a2),2)
v=e.a.c
o=v.arm(a2)?"   \u26a0 OVERLOADED":""
a1=B.c("Supplying "+a1+" A of the "+w+" A it can give"+o,d,d,d,d,d,d,B.l(d,d,v.arm(a2)?A.c3:A.ek,d,d,d,d,d,d,d,d,12.5,d,d,A.C,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)
w=B.o(4)
o=A.h.D(a2.cx/e.a.c.Bb(a2),0,1)
v=e.a.c.arm(a2)?A.aD:A.bf
m.push(new B.C(A.hq,B.w(B.a([a1,A.cR,B.bv(w,B.jM(A.bz,d,d,5,d,o,new B.lh(v,x.c)),A.ap)],k),A.B,d,A.e,A.i,0,A.p),d))}a1=a0==="battery"
if(a1&&a2.e===1.5){w=a2.as
v=A.h.S(w*100)
if(w<=0.02)w="  (flat: charge it first with a solar panel, + to +, \u2212 to \u2212)"
else w=w>=0.99?"  (full)":"  (charging fills it up)"
m.push(new B.C(A.hq,B.c("Charge: "+v+"%"+w,d,d,d,d,d,d,D.fPO,d,d,d),d))}if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dup[g]
w=f===1.5?"1.5 V (rechargeable)":B.v(f)+" V"
a1.push(new E.e7(w,a2.e===f,new C.bNG(e,a2,f),d,r,d))}m.push(B.bV(A.bF,a1,A.bp,d,0,6))}if(a0==="resistor"){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dj9[g]
w=f>=1000?"1 k\u03a9":""+A.n.S(f)+" \u03a9"
a1.push(new E.e7(w,a2.r===f,new C.bNH(e,a2,f),d,r,d))}m.push(B.bV(A.bF,a1,A.bp,d,0,6))}if(a0==="solar")m.push(u.$3("Sunlight",a2.f,new C.bNI(a2)))
if(a0==="turbine")m.push(u.$3("Wind",a2.f,new C.bNy(a2)))
if(a0==="pot")m.push(u.$3("Knob",a2.f,new C.bNz(a2)))
if(a0==="ldr")m.push(u.$3("Light",a2.f,new C.bNA(a2)))
if(a0==="crank")m.push(D.hgo)
if(a0==="switch")m.push(B.c(a2.w?"Closed: the loop is joined up.":"Open: the loop is broken.",d,d,d,d,d,d,N.hK,d,d,d))
return B.q(d,new B.cO(D.bbe,B.cb(B.w(m,A.B,d,A.e,A.P,0,A.p),A.t,d,A.y,d,d,d,d,d,A.ah),d),A.f,d,d,new B.p(F.a_d,d,q,s,p,d,A.m),d,d,D.hQN,d,D.bI2,d,d,d)}}
C.bgm.prototype={}
C.Xl.prototype={
R(){return new C.aHt(C.hCB(),new B.cB(null,x.gJ),B.aT(x.S))}}
C.aHt.prototype={
Y(){this.a5()
$.aS.bl$.push(this)
this.ahA()},
ahA(){var w=0,v=B.j(x.H),u,t=this,s,r
var $async$ahA=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(C.fYm(),$async$ahA)
case 3:r=e
if(t.c==null){w=1
break}if(r!=null&&t.d.a.length===0){s=C.iMl(t.d,r)
if(s!=null){t.l(new C.e8Y(t,s))
t.Q=r}}t.as=!0
case 1:return B.h(u,v)}})
return B.i($async$ahA,v)},
GA(){var w,v=this
if(!v.as)return
w=C.iC0(v.d,v.f,v.r)
if(w===v.Q)return
v.Q=w
C.bKs(w)},
j5(d){if(d!==A.fN)this.GA()},
t(){$.aS.hR(this)
this.GA()
this.a4()},
cgD(){var w,v,u,t,s,r,q=this,p=null
if(++q.w%15===0){w=q.d
v=w.a
u=B.T(v).k("X<1>")
t=new B.X(v,new C.e96(q),u).gI(0)
s=new B.X(v,new C.e97(),u).gI(0)
r=new B.X(v,w.gd4K(),u).gI(0)
if(t!==q.x||s!==q.y||r!==q.z)q.l(new C.e98(q,t,s,r))}if(A.n.F(q.w,45)===0)q.GA()
if(A.n.F(q.w,10)===0){w=q.f
$.akV()
w=w>=11}else w=!0
if(w)return
w=q.r
if(!w.q(0,q.f)&&$.akV()[q.f].c.$1(q.d)){w.K(0,q.f)
C.Kp("bell",B.a([0,4,7,12],x.t),700,0.45)
q.l(new C.e99())
q.GA()
w=q.c
w.toString
w=B.KT(w)
if(w!=null)w.T(B.b3(p,p,p,p,p,A.t,p,B.c("\u2705 Challenge done: "+$.akV()[q.f].a+". Tap the flag for the next one.",p,p,p,p,p,p,p,p,p,p),p,A.my,p,p,p,p,p,p,p,p,p,p))}},
akx(){var w=0,v=B.j(x.H),u=this,t
var $async$akx=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cf(null,null,!0,null,new C.e8X(u),t,null,!0,!0,x.H),$async$akx)
case 2:return B.h(null,v)}})
return B.i($async$akx,v)},
b4p(d,e,f,g,h){var w=null,v=f.j(0.12),u=B.o(12),t=B.K(f.j(0.45),A.r,1)
u=B.a([B.ao(w,B.q(w,B.V(d,f,w,w,w,18),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,34,w,w,w,w,w,34),w,w,4,w,2,w)],x.p)
if(h!=null)u.push(B.ao(w,h,w,w,w,-1,-3,w))
return B.aA(w,B.fJ(new B.a4(40,38,new B.am(A.a0,w,A.ac,A.f,u,w),w),w,e,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a4)},
b4o(d,e,f,g){return this.b4p(d,e,f,g,null)},
avn(d,e,f,g){var w=null,v=f.j(0.1),u=B.o(10),t=B.K(f.j(0.4),A.r,1)
return B.E(B.aA(w,B.q(w,B.A(B.a([B.V(d,f,w,w,w,15),A.dU,new B.cZ(1,A.c6,B.c(e,w,1,A.a2,w,w,w,B.l(w,w,f,w,w,w,w,w,w,w,w,12,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),A.l,w,A.ba,A.i,0,w,w),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,28,w,w,w,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a4),1)},
aiO(){var w=0,v=B.j(x.H),u=this,t
var $async$aiO=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.a6(t,!1).c8(B.e5(new C.e8T(u),!1,null,x.H)),$async$aiO)
case 2:t=u.e.gbo()
if(t!=null)t.bm2()
if(u.c!=null)u.l(new C.e8U())
u.GA()
return B.h(null,v)}})
return B.i($async$aiO,v)},
bNG(){var w,v,u,t,s=null,r=this.f
$.akV()
if(r>=11)return s
w=this.r
v=w.q(0,r)
r=v?A.bk:A.aD
u=B.o(9)
t=B.K(L.CS,A.r,1.5)
return B.q(s,B.at(B.c(v?"\u2713":""+(11-w.a),s,s,s,s,s,s,A.yq,s,s,s),s,s,s),A.f,s,D.bb4,new B.p(r,s,t,u,s,s,A.m),s,s,s,s,A.fe,s,s,s)},
alH(){var w=0,v=B.j(x.H),u=this,t
var $async$alH=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(F.nj,null,new C.e95(u),t,!0,!0,!0,A.k9,!1,!1,x.H),$async$alH)
case 2:return B.h(null,v)}})
return B.i($async$alH,v)},
cgE(d,e){var w,v,u,t,s=this,r=null,q=A.c.j(0.08),p=B.aA(r,B.q(r,D.c4H,A.f,r,r,new B.p(A.c.j(0.07),r,r,r,r,r,A.a6),r,34,r,r,r,r,r,34),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e9b(d),r,r,r,r,r,r,!1,A.a4),o=B.o(11)
o=B.q(r,D.bh4,A.f,r,r,new B.p(A.bt,r,B.K(A.aH.j(0.45),A.r,1),o,r,r,A.m),r,34,r,r,r,r,r,34)
w=s.d.a.length
if(w===0)w="Pick a part to start"
else{v=s.x
u=s.y
u=u>0?" \xb7 "+u+" burnt":""
t=s.z>0?" \xb7 \u26a0 overloaded":""
t=""+w+" parts \xb7 "+v+" working"+u+t
w=t}v=x.p
return B.q(r,B.w(B.a([B.A(B.a([p,A.aa,o,A.aa,B.E(B.w(B.a([D.hj6,B.c(w,r,1,A.a2,r,r,r,B.l(r,r,s.y>0||s.z>0?A.f1:A.hp,r,r,r,r,r,r,r,r,11.5,r,r,A.O,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v),A.B,r,A.e,A.i,0,A.p),1),new C.aBi(s.gcnt(),r),A.uA,s.b4o(A.ry,"Construction Lab: real 3D wiring, plumbing and a house",A.cY,new C.e9c(s,d)),s.b4p(A.ma,"Challenges",A.aQ,s.gcFl(),s.bNG()),s.b4o(A.E1,"How to play",A.aH,new C.e9d(d,e))],v),A.l,r,A.e,A.i,0,r,r),A.aj,B.A(B.a([s.avn(A.of,"Circuits",A.bj,s.gcxZ()),A.b6,s.avn(A.p8,"Repair",A.aQ,new C.e9e(s)),A.b6,s.avn(I.xu,"Clear",A.c3,new C.e9f(s))],v),A.l,r,A.e,A.i,0,r,r)],v),A.l,r,A.e,A.P,0,A.p),A.f,r,r,new B.p(L.CS,r,new B.bE(A.a1,A.a1,new B.ax(q,1,A.r,-1),A.a1),r,r,r,A.m),r,r,r,r,D.bNg,r,r,r)},
C(d){var w=this,v=null
$.avF="tech"
return B.c6(v,A.c7,B.bn(!0,B.w(B.a([w.cgE(d,"Build real circuits.\n\n1. Tap a part in the tool rows at the top to put it on the board. Drag it around.\n2. Drag from a round dot on one part to a round dot on another to join them with a wire. A circuit only works when it makes a complete loop from the battery, through the parts, and back.\n3. Tap a part to read what it does and how it is made, and to change it (battery volts, sunlight, resistor size). Tap a switch to flip it, and a crank to spin it.\n\nThe maths is real: bulbs get brighter with more volts and burn out with too many, LEDs need a resistor, and moving dots on the wires show current flowing.\n\nEvery battery and solar panel can only give so many amps. Connect too many gadgets and a warning sign appears on it: the volts sag and gadgets switch off. Take some gadgets off, or use a bigger battery.\n\nYour board is saved by itself, so it is still there when you come back.\n\nThe AI button at the top is the AI Inventor: say what you want to make and watch it being built on your board. The flag button shows your challenges, with a number on it for how many are left.\n\nLots of tools: two rows above the board (swipe sideways to see them all). A phone burns out above 7 volts, so use a step-down converter (it brings big battery volts down) to run a phone and a TV from one battery. A diode lets electricity go one way only. Appliances, toys and machines each need the right volts. A TV needs 6+ volts and shows 10 NGMY channels, a remote and apps: tap it 3 times quickly for the big screen. A phone plays NGMY ads and has apps too. A 1.5 V battery starts flat and must be charged with a solar panel first. If something does not work, tap it: it tells you why (backwards, burnt, flat battery, overloaded, loop not finished...).\n\nOpen Ready-made circuits to see how a flashlight, radio, TV or solar lamp is wired."),B.E(C.hBr(w.d,w.e,w.gcgC(),v),1)],x.p),A.l,v,A.e,A.i,0,A.p),!0,!1,A.ag,!0,!0),v,!1,!1,v,v)}}
C.aBi.prototype={
R(){return new C.bes(null,null)}}
C.bes.prototype={
gaBI(){var w,v=this,u=v.d
if(u===$){w=B.br(null,A.Z,null,1,null,v)
w.cU(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
t(){this.gaBI().t()
this.bBk()},
C(d){var w=null,v=this.a.c
return B.aA(w,B.fJ(new B.a4(42,42,B.ca(this.gaBI(),new C.cQD(this),w),w),w,"AI Inventor: say what you want to make",w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a4)}}
C.ber.prototype={
a6(d,e){var w,v,u,t=null,s=e.eu(A.J),r=e.a*0.41,q=this.b*3.141592653589793,p=q*2,o=(Math.sin(p)+1)/2
$.U()
w=B.M()
w.r=A.b4.j(0.25+0.15*o).gp(0)
w.y=O.p4
d.P(s,r+2+o*2,w)
w=B.M()
w.san(D.eSZ.aB(0,B.c0(s,r)))
d.P(s,r,w)
v=B.M()
v.b=A.af
v.c=2.2
v.san(new B.hh(A.z,0,6.283185307179586,A.w,D.d8t,t,new B.na(p)).aB(0,B.c0(s,r)))
d.P(s,r,v)
p=new C.cQC(d)
p.$3(s.a3(0,A.up),8+o*1.5,1)
q*=4
p.$3(s.a3(0,D.eHF),3.2,0.5+0.5*Math.sin(q))
p.$3(s.a3(0,D.eK_),2.6,0.5+0.5*Math.cos(q))
u=B.h2(t,A.cK,t,t,t,D.fM5,A.a8,A.ca,t,A.e7,A.cb)
u.eO()
u.a6(d,s.a3(0,new B.m(-u.b.c/2,5)))},
aE(d){return d.b!==this.b}}
C.aBD.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.aBE.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bzW()}}
C.aOc.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bDq.prototype={}
C.ha.prototype={}
C.KU.prototype={
a9(){return"ScreenStyle."+this.b}}
C.mx.prototype={}
C.X4.prototype={
R(){return new C.aHj(A3.Bm,null,null)}}
C.aHj.prototype={
gacz(){var w,v=this,u=v.d
if(u===$){w=B.br(null,A.p2,null,1,null,v)
w.cv(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
gadk(){var w=D.mQ.h(0,this.a.c)
return w==null?D.aVX:w},
t(){if(this.f){P.Dr(Y.LM)
P.bIT()}this.gacz().t()
this.bDc()},
gCB(){var w=this.gacz().y
w=w==null?null:A.n.ao(w.a,1000)
return(w==null?0:w)/1000},
Pi(){var w,v=this,u=v.e
if(u==null)return null
w=F.iA[u].e
if(w===-2)return null
if(w===-1)return A.n.F(v.y+A.h.bb(Math.max(0,v.gCB()-v.z)/10),14)
return w},
L1(d){this.l(new C.e4U(this,d))},
b7N(d){this.l(new C.e4V(this,d,14))},
aFM(d){var w=this.Pi()
if(w==null)w=d>0?-1:0
return this.b7N(w+d)},
cKs(d,e){if(e.a<=0||e.b<=0||this.Pi()==null)return
this.l(new C.e54(this,d,e))},
afv(){return this.c8K()},
c8K(){var w=0,v=B.j(x.H),u,t=this,s,r,q
var $async$afv=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:r={}
q=t.Pi()
if(q==null){w=1
break}r.a=!1
s=t.c
s.toString
w=3
return B.b(B.bW(A.L,null,new C.e4T(r,q),s,!0,!0,!0,null,!1,!1,x.H),$async$afv)
case 3:if(t.c!=null&&r.a)t.b7N(q)
case 1:return B.h(u,v)}})
return B.i($async$afv,v)},
cM0(){var w=this,v=!w.f
w.l(new C.e55(w,v))
if(v){P.Dr(Y.ade)
P.hxe(w.gadk().b===D.y6)}else{P.Dr(Y.LM)
P.bIT()}},
cgH(){var w,v=this
if(!v.f)return
B.jL()
v.l(new C.e56(v))
w=v.c.M(x.q).f
w.Nw()
if(v.r)w.T(F.aY5)},
aSz(d){return B.cg(new C.e4M(this,d))},
cr8(d){var w,v=this,u=null,t=v.gCB(),s=t-v.w,r=s<1.4?new K.b1U(v.x,s):u
if(F.iA[d].e===-1){w=Math.max(0,t-v.z)
return new C.ahw(d,w,r,A.n.F(v.y+A.h.bb(w/10),14),u)}return new C.ahw(d,t,r,u,u)},
b1j(d){var w=null,v=A.c.j(0.92),u=d*0.42
return B.aE(!1,A.a3,!0,w,B.aN(!1,w,!0,new B.C(new B.Q(u,0,u,0),B.A(B.a([B.V(A.kU,A.ay,w,w,w,d*0.6),new B.a4(d*0.18,w,w,w),B.c("Learn more",w,w,w,w,w,w,B.l(w,w,A.ay,w,w,w,w,w,w,w,w,d*0.48,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,w,w),w),A.nD,!0,w,w,w,w,D.hQP,w,w,w,w,w,w,this.gc8J(),w,w,w,w,w,w,w),A.f,v,0,w,w,A.nD,w,w,A.ai)},
b4q(d,e,f,g){var w=null,v=B.nw(w,A.bc,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aI(w,w,w,w,B.V(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
cgG(d,e,f){return this.b4q(d,e,f,null)},
czh(){var w=this,v=null,u=new C.e52(),t=A.v.j(0.72),s=B.o(22),r=B.K(w.gadk().d.j(0.5),A.r,1),q=u.$3(D.bXV,"AD \u2212",new C.e4Z(w)),p=u.$3(A.atz,"AD +",new C.e5_(w)),o=u.$5$color$on(A.kT,"HOME",new C.e50(w),w.gadk().d,w.e==null),n=w.e
n=n!=null&&F.iA[n].e===-1
return B.q(v,B.A(B.a([q,p,o,u.$5$color$on(A.Ab,"ADS",new C.e51(w),A.c8,n)],x.p),A.l,v,A.e,A.P,0,v,v),A.f,v,v,new B.p(t,v,r,s,v,v,A.m),v,v,D.hQV,v,A.Id,v,v,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.gadk(),l=o.f,k=!l||!o.r
l=l?B.aH(d,A.dM,x.w).w.r.b+26:8
w=o.cgG(A.cE,"Back to the board",new C.e57(d))
v=o.f
u=v?Ao.II:A.xw
v=v?"Leave full screen":"Full screen"
v=o.b4q(u,v,o.gbes(),D.hRY)
u=B.o(20)
t=o.e
s=m.a
r=x.p
q=new B.C(new B.Q(8,l,8,0),B.A(B.a([w,A.aa,v,A.aa,B.E(new B.bK(A.a9,n,n,B.q(n,B.c(t==null?s:s+" \xb7 "+F.iA[t].a,n,1,A.a2,n,n,n,Aq.yf,n,n,n),A.f,n,n,new B.p(A.bc,n,n,u,n,n,A.m),n,n,n,n,A.lF,n,n,n),n),1)],r),A.l,n,A.e,A.i,0,n,n),n)
p=m.b===D.y6?o.bPS(m):o.cuF(m)
l=o.f
w=!l
v=l?o.gb4r():n
if(l){l=B.at(p,n,n,n)
u=k?1:0
r=new B.am(A.a0,n,A.b7,A.t,B.a([l,B.ao(n,B.xV(new B.di(!k,q,n),A.b0,A.ig,u),n,n,0,0,0,n)],r),n)
l=r}else l=B.w(B.a([q,A.aj,o.czh(),B.E(new B.C(A.cA,B.at(p,n,n,n),n),1)],r),A.l,n,A.e,A.i,0,A.p)
return B.c6(n,A4.a0R,B.bn(w,B.aA(A.c_,l,A.y,!1,n,v,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!1,A.a4),w,!1,A.ag,w,w),n,!1,!1,n,n)},
cgF(d){var w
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
cuF(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.b,m=n===D.ace
switch(n.a){case 1:w=44
break
case 2:w=30
break
case 3:w=22
break
case 4:w=26
break
default:w=14
break}v=B.ca(p.gacz(),new C.e4Y(p,w,d,m),o)
if(n===D.acf)v=new B.C8(D.bNV,v,o)
n=p.cgF(n)
u=p.f?A.hQ:Au.a2k
t=m?4:5
s=d.c
r=B.ap(s,A.c,m?0.25:0.08)
r.toString
q=B.ap(s,A.v,0.5)
q.toString
q=B.a([r,s,q],x.O)
s=B.o(w)
r=B.a([new B.ac(0,A.G,d.d.j(0.28),A.J,36)],x.V)
return new B.fD(n,B.q(o,B.q(o,v,A.f,o,o,new B.p(A.v,o,o,B.o(w-3),o,o,A.m),o,o,o,o,A7.Ie,o,o,o),A.f,o,o,new B.p(o,o,o,s,r,new B.a7(A.ax,A.aC,A.w,q,o,o),A.m),o,o,o,u,new B.Q(t,t,t,t),o,o,o),o)},
bd4(d){var w=Date.now(),v=A.n.D(this.a.d+A.h.bb(this.gCB()*0.4),0,100),u=d.b===D.ace,t=u?34:20,s=u?28:18
return new B.C(new B.Q(t,12,s,2),B.cg(new C.e53(new B.W(w,0,!1),v)),null)},
azw(d,e,f){var w,v=null,u=d.d,t=B.ap(u,A.v,0.5)
t.toString
t=B.a([u,t],x.O)
u=B.o(e*0.26)
w=x.p
t=B.a([B.q(v,B.at(B.c(d.b,v,v,v,v,v,v,B.l(v,v,v,v,v,v,v,v,v,v,v,e*0.5,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,v,v),A.f,v,v,new B.p(v,v,v,u,D.dBi,new B.a7(A.ax,A.aC,A.w,t,v,v),A.m),v,e,v,v,v,v,v,e)],w)
if(f)A.d.u(t,B.a([A.at,B.c(d.a,v,1,A.a2,v,v,v,D.fSR,v,v,v)],w))
return B.aA(v,B.w(t,A.l,v,A.e,A.P,0,A.p),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.e4R(this,d),v,v,v,v,v,v,!1,A.a4)},
c6A(d,e){return this.azw(d,e,!0)},
c6h(d){var w,v,u,t,s,r,q=this,p=null,o=d.b,n=o===D.aVY||o===D.Bz,m=d.d,l=B.ap(m,A.v,0.55)
l.toString
m=B.ap(m,A.kf,0.5)
m.toString
m=B.a([l,A.dD,m],x.O)
l=q.bd4(d)
w=n?190:138
v=B.o(24)
u=B.K(A.aS,A.r,1)
w=B.aA(p,B.q(p,B.bv(B.o(23),B.b5(p,p,p,new C.ahw(0,q.gCB(),p,p,p),A.hk),A.ap),A.f,p,p,new B.p(p,p,u,v,p,p,A.m),p,w,p,A.ih,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.e4P(q),p,p,p,p,p,p,!1,A.a4)
v=n?5:4
u=x.p
t=B.a([],u)
for(s=0;s<8;++s){r=F.iA[s]
t.push(new B.cq(A.z,p,p,new B.d8(A.dn,A.z,A.f,q.c6A(r,n?58:54),p),p))}l=B.a([l,A.aj,w,A.ae,B.E(B.l1(0.92,t,v,8,12,A.vn,p,!1),1)],u)
if(o!==D.acf){o=A.c.j(0.16)
w=B.o(28)
l.push(B.q(p,B.cg(new C.e4Q(q)),A.f,p,p,new B.p(o,p,p,w,p,p,A.m),p,p,p,D.bIc,H.aql,p,p,p))}return B.q(p,B.w(l,A.l,p,A.e,A.i,0,A.p),A.f,p,p,new B.p(p,p,p,p,p,new B.a7(A.ax,A.aC,A.w,m,p,p),A.m),p,p,p,p,p,p,p,p)},
bJ1(d,e){var w=this,v=null,u=w.Pi(),t=w.bd4(d),s=B.E(w.aSz(e),1),r=x.p,q=B.a([B.bS(0,B.aA(v,B.q(v,B.at(B.c(F.iA[e].a,v,v,v,v,v,v,A.LX,v,v,v),v,v,v),A.f,A.v,v,v,v,v,v,v,v,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.e4J(w),v,v,v,v,v,v,!1,A.a4),0,0,0)],r)
if(u!=null)u=!w.f||!w.r
else u=!1
if(u)q.push(B.ao(8,w.b1j(22),v,v,v,10,8,v))
return B.q(v,B.w(B.a([t,s,new B.a4(v,38,new B.am(A.a0,v,A.ac,A.t,q,v),v)],r),A.l,v,A.e,A.i,0,A.p),A.f,A.v,v,v,v,v,v,v,v,v,v,v)},
aVD(d,e){return B.ca(this.gacz(),new C.e4O(this,e,d),null)},
bPS(d){var w,v,u,t=this,s=null,r=t.a.c,q=r==="carscreen"
if(t.f)return B.qO(t.aVD(d,q))
r=r==="imac"?26:8
w=d.c
v=B.ap(w,A.c,0.18)
v.toString
w=B.a([v,w],x.O)
v=B.o(q?26:14)
u=B.a([new B.ac(0,A.G,d.d.j(0.25),A.J,36)],x.V)
return new B.fD(1.5384615384615383,B.q(s,B.bv(B.o(q?20:8),t.aVD(d,q),A.ap),A.f,s,s,new B.p(s,s,s,v,u,new B.a7(A.ax,A.aC,A.w,w,s,s),A.m),s,s,s,A.aqf,new B.Q(8,8,8,r),s,s,s),s)}}
C.bBr.prototype={
a6(d,e){var w,v,u,t,s,r=e.a,q=e.b,p=0+r,o=0+q
$.U()
w=B.M()
v=this.c
u=B.ap(v,A.v,0.6)
u.toString
t=B.ap(v,A.kf,0.4)
t.toString
w.san(new B.a7(A.ax,A.aC,A.w,B.a([u,A.dD,t],x.O),null,null).aB(0,new B.a5(0,0,p,o)))
d.aF(new B.a5(0,0,p,o),w)
for(p=this.b,o=p*0.4,p*=0.3,s=0;s<5;++s){w=Math.sin(o+s)
u=Math.sin(p+s*1.7)
t=new B.ar(A.V,A.S,A.X,A.Y,A.W)
t.r=v.j(0.1).gp(0)
t.y=D.bO_
d.P(new B.m(r*(0.15+0.2*s+0.05*w),q*(0.3+0.3*u)),q*(0.2+0.04*s),t)}},
aE(d){return!0}}
C.ahw.prototype={
a6(d,e){var w=this
return K.MX(d,e,w.b,w.c,w.e,w.d)},
aE(d){return!0}}
C.aQ0.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bAd.prototype={}
C.ab4.prototype={
C(d){var w=null
return B.c6(B.eS(w,w,w,!0,!0,D.al4,w,1,!0,w,0,!1,w,!1,w,w,B.aI(w,w,w,w,I.av7,w,w,w,new C.crB(d),w,w,w,w,w,w),w,!0,w,w,w,w,w,D.hsj,w,w,w,1,w,!0),D.al4,B.ck(B.a([D.eLw,B.cg(new C.crC())],x.p),w,w,D.bJj,w,w,A.ah,!1),w,!1,!1,w,w)}}
C.YM.prototype={
R(){var w=B.a(["Pizza","Burgers","Tacos","Salad","Pasta","Sushi"],x.s)
return new C.aJ2(w,new B.au(A.aw,$.ay()),$,A.bG,0,B.a([],x.X),null,null)}}
C.aJ2.prototype={
Y(){this.a5()
this.mz()},
baU(d){var w=this.d.length
return A.n.F(A.h.bb(A.h.F(A.h.F(-1.5707963267948966-d,6.283185307179586)+6.283185307179586,6.283185307179586)/(6.283185307179586/w)),w)},
mS(d){var w,v=this,u=v.r
if(Math.abs(u)<0.001)return
v.f=v.f+u*d
v.r=u*Math.exp(-d*0.9)
w=v.baU(v.f)
if(w!==v.x){v.x=w
E.mT("bell",24+A.n.F(w,7),90,0.25)}if(Math.abs(v.r)<0.12){v.r=0
v.l(new C.f5U(v))
C.Kp("bell",B.a([0,4,7,12],x.t),1100,0.55)}},
ciH(){if(this.d.length<2)return
this.l(new C.f5Q(this))},
b54(d){var w=this,v=A.a.i(w.e.a.a)
if(v.length===0||w.d.length>=12)return
w.l(new C.f5P(w,v))},
C(d){var w,v,u,t,s=this,r=null,q=s.gciG(),p=s.d,o=B.E(B.aA(r,B.b5(r,r,r,new C.bBE(p,s.f,r),A.hk),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a4),1),n=s.w
if(n.length===0)n=s.r===0?"Tap the wheel to spin":""
w=x.p
n=B.w(B.a([o,new B.a4(r,40,B.at(B.c(n,r,r,r,r,r,r,D.h02,r,r,r),r,r,r),r)],w),A.l,r,A.e,A.i,0,A.p)
o=B.a([],w)
for(v=0;v<p.length;++v){u=D.aF6[A.n.F(v,8)].j(0.9)
t=new B.aO(20,20)
o.push(B.aA(r,B.q(r,B.c(p[v],r,r,r,r,r,r,D.h_e,r,r,r),A.f,r,r,new B.p(u,r,r,new B.bc(t,t,t,t),r,r,A.m),r,r,r,A.eW,A.h2,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,new C.f5S(s,v),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!1,A.a4))}p=A.c.j(0.07)
return E.m5(A.aQ,A.fi,"Cannot decide? Let the wheel choose! Type your own options (what to eat, who goes first, which game) and add them. Tap the wheel or the Spin button. Press and hold an option to remove it.",n,"SPIN THE WHEEL",B.w(B.a([new E.fm(o,r,r),B.A(B.a([B.E(B.aP(r,A.M,!1,r,!0,A.t,r,B.aQ(),s.e,r,r,r,r,r,2,B.bB(r,new B.b6(4,B.o(14),A.a1),r,r,r,r,r,r,!0,r,r,r,r,r,r,p,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jQ,"Add an option",r,r,r,r,r,!0,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),A.y,!0,r,!0,r,!1,r,A.am,r,r,r,r,r,r,r,r,r,1,r,r,!1,"\u2022",r,r,r,new C.f5T(s),r,!1,r,r,!1,r,!0,r,A.ad,r,r,r,r,r,r,r,r,r,r,r,A.dr,!0,A.a8,r,A.an,r,r,r,r),1),A.aa,new E.fQ(A.ii,"Add",s.gciE(s),A.c,r),A.b6,new E.fQ(A.oe,"Spin",q,A.bf,r)],w),A.l,r,A.e,A.i,0,r,r)],w),A.l,r,A.e,A.P,0,A.p))}}
C.bBE.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=k/2,i=e.b,h=i/2+10,g=new B.m(j,h),f=Math.min(k,i)/2-24
i=f+8
k=$.U()
w=B.M()
w.r=D.bnt.gp(0)
d.P(g,i,w)
w=B.M()
w.b=A.af
w.c=3
w.r=A.aQ.gp(0)
d.P(g,i,w)
w=this.b
v=w.length
u=6.283185307179586/v
for(i=d.c,t=this.c,s=u/2,r=0;r<v;++r){q=t+r*u
p=B.c0(g,f)
o=new B.ar(A.V,A.S,A.X,A.Y,A.W)
o.r=D.aF6[A.n.F(r,8)].gp(0)
d.cT(p,q,u,!0,o)
o=B.c0(g,f)
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.b=A.af
p.c=2
p.r=A.c.j(0.6).gp(0)
d.cT(o,q,u,!0,p)
J.bs(i.save())
i.translate(j,h)
i.rotate((q+s)*180/3.141592653589793,0,0)
p=w[r]
if(p.length>12)p=A.a.av(p,0,11)+"\u2026"
n=new B.iV(new B.eI(p,l,l,A.cW,l,l,l,l,l,l,D.fMV),A.a8,A.ca,new B.k4(1),l,l,l,l,A.cb,l,A.cK)
n.eO()
p=n.b
o=p.c
p=p.a.c
n.a6(d,new B.m(f-o-16,-p.gb5(p)/2))
i.restore()}i=B.M()
i.r=D.akG.gp(0)
d.P(g,20,i)
i=B.M()
i.b=A.af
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
h.b=A.af
h.c=2
h.r=A.bc.gp(0)
d.ae(m,h)},
aE(d){return!0}}
C.Xt.prototype={
R(){return new C.bpr($,A.bG,0,B.a([],x.X),null,null)}}
C.bpr.prototype={
Y(){this.a5()
this.mz()},
mS(d){var w=this
if(!w.f)return
if((w.e-=d)<=0){w.e=0
w.f=!1;++w.r
C.Kp("bell",B.a([0,4,7,12],x.t),1500,0.6)
w.Wf(900,new C.ecG())}w.l(new C.ecH())},
b56(d){return this.l(new C.ecB(this,d))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m===0?0:o.e/(m*60)
m=o.e
w=A.a.b_(A.n.v(A.h.ao(m,60)),2,"0")
v=A.a.b_(A.n.v(A.n.F(A.h.cB(m),60)),2,"0")
m=B.b5(n,n,n,new C.bwg(l,A.c3,n),A.aXt)
u=B.c(w+":"+v,n,n,n,n,n,n,D.fRM,n,n,n)
if(o.f)t="Stay focused"
else t=o.e===0?"Time for a break!":"Ready"
s=x.p
t=B.at(new B.a4(280,280,new B.am(A.z,n,A.ac,A.t,B.a([m,B.w(B.a([u,B.c(t,n,n,n,n,n,n,D.fQE,n,n,n),A.at,B.c("Sessions done: "+o.r,n,n,n,n,n,n,A.wp,n,n,n)],s),A.l,n,A.e,A.P,0,A.p)],s),n),n),n,n,n)
u=B.a([],s)
for(r=0;r<6;++r){q=D.dxK[r]
u.push(new E.e7(""+q+" min",o.d===q,new C.ecD(o,q),n,A.c3,n))}m=o.f
p=m?Ab.vI:A.fU
m=m?"Pause":"Start"
return E.m5(A.c3,A.fi,"Work in short bursts, then rest. Pick a time, press Start, and put your phone down until it chimes. The classic is 25 minutes of work, then a 5 minute break. Great for homework, chores and studying.",t,"FOCUS TIMER",B.w(B.a([new E.fm(u,n,n),new E.fm(B.a([new E.fQ(p,m,new C.ecE(o),A.bf,n),new E.fQ(A.nt,"Reset",new C.ecF(o),A.c,n)],s),n,n)],s),A.l,n,A.e,A.P,0,A.p))}}
C.bwg.prototype={
a6(d,e){var w,v,u,t,s=e.eu(A.J),r=e.a/2-14
$.U()
w=B.M()
w.b=A.af
w.c=16
w.r=A.c.j(0.08).gp(0)
d.P(s,r,w)
w=B.c0(s,r)
v=B.M()
v.b=A.af
v.c=16
v.d=A.bI
u=this.c
t=B.ap(u,A.c,0.4)
t.toString
v.san(new B.hh(A.z,-1.5707963267948966,4.71238898038469,A.w,B.a([u,t,u],x.O),null,null).aB(0,B.c0(s,r)))
d.cT(w,-1.5707963267948966,6.283185307179586*this.b,!1,v)},
aE(d){return d.b!==this.b}}
C.WE.prototype={
R(){return new C.bp_($,A.bG,0,B.a([],x.X),null,null)}}
C.bp_.prototype={
Y(){this.a5()
this.mz()},
mS(d){var w,v,u,t,s,r,q,p=this
if(!p.e)return
p.f+=d
w=D.V2.h(0,p.d)
w.toString
v=A.d.eL(w,new C.dXd())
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
E.mT("flute",D.chr[t]+5,1400,0.35)}p.l(new C.dXe())},
gciK(){var w,v,u,t,s,r,q,p
if(!this.e)return new B.LK("Press Start",0.5)
w=D.V2.h(0,this.d)
w.toString
v=A.d.eL(w,new C.dX8())
u=A.h.F(this.f,v)
for(t=0,s=0;s<4;++s,t=q){r=w[s]
q=t+r
if(u<q){p=(u-t)/r
switch(s){case 0:return new B.LK("Breathe in",0.5+0.5*A.dS.aC(0,p))
case 1:return new B.LK("Hold",1)
case 2:return new B.LK("Breathe out",1-0.5*A.dS.aC(0,p))
default:return new B.LK("Hold",0.5)}}}return new B.LK("",0.5)},
C(d){var w,v,u,t,s,r=this,q=null,p=r.gciK(),o=x.p,n=B.a([],o)
for(w=280*p.b,v=x.V,u=3;u>=0;--u){t=w*(1-u*0.12)
s=A.fO.j(0.12+(3-u)*0.05)
n.push(B.q(q,q,A.f,q,q,new B.p(s,q,q,q,u===0?B.a([new B.ac(0,A.G,A.fO.j(0.35),A.J,40)],v):q,q,A.a6),q,t,q,q,q,q,q,t))}n.push(B.c(p.a,q,q,q,q,q,q,A.qI,q,q,q))
n.push(B.ao(0,B.c("Breaths: "+r.w,q,q,q,q,q,q,A.jQ,q,q,q),q,q,q,q,q,q))
n=B.at(new B.a4(300,340,new B.am(A.z,q,A.ac,A.t,n,q),q),q,q,q)
o=B.a([],o)
for(w=J.aL(D.V2.geH(D.V2));w.A();){v=w.gO(w)
o.push(new E.e7(v,r.d===v,new C.dXb(r,v),q,A.fO,q))}w=r.e
v=w?A.vM:A.fU
w=w?"Stop":"Start"
o.push(new E.fQ(v,w,new C.dXc(r),A.bf,q))
return E.m5(A.fO,A.fi,"Slow breathing helps you feel calm. Follow the circle: breathe in as it grows, hold, and breathe out as it shrinks. Calm is a gentle rhythm, Box is used by athletes, and Sleep (4-7-8) helps you wind down at night.",n,"BREATHE",new E.fm(o,q,q))}}
C.aMB.prototype={}
C.Xk.prototype={
R(){return new C.bpi(new B.cB(null,x.A),B.a([],x.au),A.ay,A.c)}}
C.bpi.prototype={
C(d){var w,v,u,t=this,s=null,r=x.p,q=B.a([B.aI(s,s,s,s,I.pf,s,s,s,new C.e8s(t,d),s,s,s,s,"Share",s)],r),p=B.bv(B.o(18),new B.dW(B.aA(s,B.b5(s,s,s,new C.brm(t.e,t.x,s),A.hk),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.e8t(t),new C.e8u(t),s,s,s,s,s,s,s,s,s,new C.e8v(t),s,s,s,s,!1,A.a4),t.d),A.ap),o=B.a([],r)
for(w=0;w<9;++w){v=D.daj[w]
u=!t.w&&t.f.B(0,v)
o.push(new E.GI(v,u,new C.e8w(t,v),!1,s))}u=t.r
return E.m5(A.bH,q,"Draw with your finger. Pick a colour and a brush size, use the eraser to rub out, undo your last line, or clear the page. Press the share button to save or send your picture. Change the paper colour with the paper button.",new B.C(A.bS,p,s),"DRAW PAD",B.w(B.a([new E.fm(o,s,s),E.ji(A.bH,""+A.h.S(u),"Brush",30,2,new C.e8x(t),u),new E.fm(B.a([new E.e7("Eraser",t.w,new C.e8y(t),A.Ac,A.bH,s),new E.fQ(A.qg,"Undo",new C.e8z(t),A.c,s),new E.fQ(A.es,"Clear",new C.e8A(t),A.c,s),new E.fQ(A.R9,"Paper",new C.e8B(t),A.c,s)],r),s,s)],r),A.l,s,A.e,A.P,0,A.p))}}
C.brm.prototype={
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
q.d=A.bI
q.e=A.dR
q.b=A.af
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
C.Y7.prototype={
R(){var w=x.S
return new C.aIi(B.aT(w),B.aT(w))}}
C.aIi.prototype={
Y(){this.a5()
this.awR()},
awR(){var w,v,u=this,t=x.N,s=B.bt(D.dDC,!0,t)
A.d.Eu(s)
w=x.S
v=B.T(s).c
t=B.B(B.cD(s,0,B.dv(u.d,"count",w),v),t)
A.d.u(t,B.cD(s,0,B.dv(u.d,"count",w),v))
A.d.Eu(t)
u.e=t
u.f.a7(0)
u.r.a7(0)
u.w=0
u.x=!1},
ciF(d){var w,v,u,t,s=this
if(s.x||s.f.q(0,d)||s.r.q(0,d))return
E.mT("bell",12+A.n.F(d,9),150,0.35)
s.l(new C.eAD(s,d))
w=s.f
if(w.a===2){++s.w
v=w.gH(0)
u=w.gal(0)
w=s.e
w===$&&B.d()
t=x.H
if(w[v]===w[u])B.bN(A.nm,new C.eAE(s,v,u),t)
else{s.x=!0
B.bN(Ai.Df,new C.eAF(s),t)}}},
C(d){var w,v,u,t,s,r=this,q=null,p=r.r.a,o=r.e
o===$&&B.d()
w=p===o.length
o=r.d
v=o<=6?3:4
u=B.c("Moves: "+r.w,q,q,q,q,q,q,A.XA,q,q,q)
p=w?"You did it! \ud83c\udf89":"Pairs: "+A.n.ao(p,2)+" / "+o
o=x.p
p=B.w(B.a([new B.C(A.zH,B.A(B.a([u,B.c(p,q,q,q,q,q,q,B.l(q,q,w?A.aQ:A.ab,q,q,q,q,q,q,q,q,q,q,q,A.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],o),A.l,q,A.iC,A.i,0,q,q),q),B.E(B.iq(!0,q,q,A.y,new B.hI(v,8,8,1,q),new C.eAJ(r),r.e.length,A.bg,q,A.ah,!1),1)],o),A.l,q,A.e,A.i,0,A.p)
o=B.a([],o)
for(t=0;t<3;++t){s=D.dc7[t]
o.push(new E.e7(s.b,r.d===s.a,new C.eAK(r,s),q,A.aH,q))}o.push(new E.fQ(I.aty,"New game",new C.eAL(r),A.bf,q))
return E.m5(A.aH,A.fi,"Turn over two cards at a time and find the pairs. If they match they stay up. Try to finish in as few moves as you can. Choose Easy, Medium or Hard for more cards.",p,"MEMORY MATCH",new E.fm(o,q,q))}}
C.Yj.prototype={
R(){return new C.aIG(B.a([],x.t))}}
C.aIG.prototype={
ciJ(d){A.d.a7(this.d)
this.w=!0
this.b55()},
b55(){this.d.push(A.cX.aw(4))
this.e=0
this.a1S()},
a1S(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a1S=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t.l(new C.eNL(t))
s=x.H
w=3
return B.b(B.bN(A.m6,null,s),$async$a1S)
case 3:r=t.d,q=B.bt(r,!0,x.S),p=q.length,o=0
case 4:if(!(o<p)){w=6
break}n=q[o]
if(t.c==null){w=1
break}t.aYF(n)
w=7
return B.b(B.bN(new B.bh(1000*Math.max(280,600-r.length*18)),null,s),$async$a1S)
case 7:case 5:++o
w=4
break
case 6:if(t.c==null){w=1
break}t.l(new C.eNM(t))
case 1:return B.h(u,v)}})
return B.i($async$a1S,v)},
aYF(d){this.l(new C.eNJ(this,d))
E.mT("marimba",D.chq[d]+5,450,0.55)
B.bN(A.HT,new C.eNK(this),x.H)},
ciL(d){var w,v,u=this
if(!u.w||u.r)return
u.aYF(d)
w=u.d
v=u.e
if(w[v]!==d){G.dI(90,"",600,0,0.5,"saw")
u.l(new C.eNN(u))
return}++v
u.e=v
if(v===w.length){u.l(new C.eNO(u))
B.bN(A.hB,new C.eNP(u),x.H)}},
C(d){var w,v,u,t,s,r,q=this,p=null,o=B.c("Best: "+q.x,p,p,p,p,p,p,V.b_a,p,p,p),n=B.c(q.y,p,p,p,p,p,p,D.h0t,A.K,p,p),m=x.p,l=B.a([],m)
for(w=x.V,v=0;v<4;++v){u=D.aDX[v]
u=u.j(q.f===v?1:0.35)
t=new B.aO(28,28)
s=q.f===v?B.a([new B.ac(0,A.G,D.aDX[v].j(0.8),A.J,30)],w):p
r=new B.ax(A.c.j(q.f===v?0.9:0.15),2,A.r,-1)
l.push(B.aA(p,B.cY(p,p,p,p,A.b0,new B.p(u,p,new B.bE(r,r,r,r),new B.bc(t,t,t,t),s,p,A.m),A.jC,p,p,p,p,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.eNQ(q,v),p,p,p,p,p,p,!1,A.a4))}o=B.at(new B.C(A.ad,B.w(B.a([o,A.aj,n,A.dg,new B.fD(1,B.l1(1,l,2,12,12,p,A.e9,!1),p)],m),A.l,p,A.ba,A.i,0,A.p),p),p,p,p)
n=q.w?"Restart":"Start"
return E.m5(A.bw,A.fi,"Watch the colours light up and listen to the notes. Then repeat the pattern by tapping the same colours in the same order. Each round adds one more. How long can you go?",o,"SIMON SOUNDS",new E.fm(B.a([new E.fQ(A.fU,n,q.gciI(q),A.bf,p)],m),p,p))}}
C.YD.prototype={
R(){return new C.bqA(new B.au(A.aw,$.ay()))}}
C.bqA.prototype={
aAs(d){return B.og(A.h.a1(d,2),B.ag("(\\d)(?=(\\d{3})+\\.)",!0,!1,!1,!1),new C.f1f(),null)},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.d,k=l.a.a,j=B.cA(B.aD(k,",","."))
if(j==null)j=0
w=j*n.e/100
v=j+w
u=v/n.f
if(n.r){u=Math.ceil(u)
v=u*n.f}t=new C.f1o()
l=B.aP(m,A.M,!1,m,!0,A.t,m,B.aQ(),l,m,m,m,m,m,2,B.bB(m,m,m,m,m,m,m,m,!0,new B.b6(4,B.o(16),Ad.yQ),m,m,m,m,m,m,m,m,m,m,m,new B.b6(4,B.o(16),D.b9z),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.mk,"Bill amount",!0,!0,!1,m,m,m,m,D.fYG,"$ ",m,m,m,m,m,m,m,m),A.y,!0,m,!0,m,!1,m,A.am,m,m,m,m,m,A.ej,m,m,m,1,m,m,!1,"\u2022",m,new C.f1k(n),m,m,m,!1,m,m,!1,m,!0,m,A.ad,m,m,m,m,m,m,m,m,m,m,m,A.aZ7,!0,A.a8,m,A.an,m,m,m,m)
k=A.bf.j(0.1)
s=B.o(20)
r=B.K(A.bf.j(0.35),A.r,1)
q=x.p
s=B.ck(B.a([l,A.by,B.q(m,B.w(B.a([t.$2("Tip ("+A.h.S(n.e)+"%)","$"+n.aAs(w)),t.$2("Total","$"+n.aAs(v)),Aa.Pl,t.$3$big("Each of "+n.f+" pays","$"+n.aAs(u),!0)],q),A.l,m,A.e,A.i,0,A.p),A.f,m,m,new B.p(k,m,r,s,m,m,A.m),m,m,m,m,A.bR,m,m,m)],q),m,m,A.f8,m,m,A.ah,!1)
r=B.a([],q)
for(p=0;p<7;++p){o=D.cWn[p]
r.push(new E.e7(""+o+"%",A.h.S(n.e)===o,new C.f1l(n,o),m,A.bf,m))}l=n.f
return E.m5(A.bf,A.fi,"Type the bill, choose a tip and how many people are sharing. You see the tip, the total and what each person pays. Turn on Round up to make the share a whole number.",s,"TIP & SPLIT",B.w(B.a([new E.fm(r,"TIP",m),E.ji(A.aH,""+l,"People",20,1,new C.f1m(n),l),new E.fm(B.a([new E.e7("Round up",n.r,new C.f1n(n),m,A.aQ,m)],q),m,m)],q),A.l,m,A.e,A.P,0,A.p))}}
C.Y6.prototype={
R(){var w=B.a([3,5],x.t)
return new C.bq3(w,A.cX,$,A.bG,0,B.a([],x.X),null,null)}}
C.bq3.prototype={
Y(){this.a5()
this.mz()},
mS(d){var w,v,u=this,t=u.r
if(t>0){t-=d
u.r=t
if(A.n.F(A.h.bb(t*14),2)===0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aw(6)+1)
u.f=t}if(u.r<=0){t=B.a([],x.t)
for(w=u.at,v=0;v<u.e;++v)t.push(w.aw(6)+1)
u.f=t
E.YF("snare",0,0.5)}u.l(new C.ezi())}t=u.y
if(t>0){t-=d
u.y=t
u.x=u.x+d*14
if(t<=0){t=u.at.hg()
u.w=t
u.x=t?0:3.141592653589793
E.mT("bell",24,400,0.5)}u.l(new C.ezj())}},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d
if(m==="dice"){m=B.a([],x.p)
for(w=0;w<o.e;++w){v=o.f
v=v.length>w?v[w]:1
m.push(new C.biM(v,o.r>0,n))}u=B.aA(n,B.at(B.bV(A.fM,m,A.bp,n,18,18),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ezb(o),n,n,n,n,n,n,!1,A.a4)}else if(m==="coin"){t=A.h.D(Math.abs(Math.cos(o.x)),0.05,1)
m=Math.cos(o.x)
v=B.K(A.df,A.r,6)
s=B.a([new B.ac(0,A.G,A.aQ.j(0.4),A.J,30)],x.V)
u=B.aA(n,B.at(B.e1(A.z,B.q(A.z,B.c(m>=0?"HEADS":"TAILS",n,n,n,n,n,n,D.fXP,n,n,n),A.f,n,n,new B.p(n,n,v,n,s,D.eT2,A.a6),n,190,n,n,n,n,n,190),n,n,t),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ezc(o),n,n,n,n,n,n,!1,A.a4)}else{m=o.as
u=B.aA(n,B.at(B.w(B.a([B.c(m===0?"?":""+m,n,n,n,n,n,n,D.fMn,n,n,n),B.c("between "+o.z+" and "+o.Q,n,n,n,n,n,n,A.jQ,n,n,n)],x.p),A.l,n,A.e,A.P,0,A.p),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ezd(o),n,n,n,n,n,n,!1,A.a4)}m=x.p
v=B.a([],m)
for(r=0;r<3;++r){q=D.duE[r]
v.push(new E.e7(q.b,o.d===q.a,new C.eze(o,q),q.c,A.bj,n))}v=B.a([new E.fm(v,n,n)],m)
if(o.d==="dice"){s=o.e
v.push(E.ji(A.bj,""+s,"Dice",4,1,new C.ezf(o),s))}if(o.d==="num"){s=o.z
s=E.ji(A.bj,""+s,"From",100,1,new C.ezg(o),s)
p=o.Q
A.d.u(v,B.a([s,E.ji(A.bj,""+p,"To",1000,2,new C.ezh(o),p)],m))}return E.m5(A.bj,A.fi,"Tap the screen to roll dice, flip a coin, or pick a random number. Perfect for board games, deciding who goes first, or settling an argument fairly.",u,"LUCKY POCKET",B.w(v,A.l,n,A.e,A.P,0,A.p))}}
C.biM.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w=(A.cX.ai()-0.5)*0.6
else w=0
v=B.o(22)
u=B.a([new B.ac(0,A.G,A.v.j(0.4),A.cC,14)],x.V)
t=B.a([],x.p)
for(s=D.dR_.h(0,A.n.D(this.c,1,6)),r=s.length,q=0;q<r;++q)t.push(new B.bK(s[q],p,p,B.q(p,p,A.f,p,p,A.ZG,p,18,p,p,p,p,p,18),p))
return B.eQ(A.z,w,B.q(p,new B.am(A.a0,p,A.ac,A.t,t,p),A.f,p,p,new B.p(A.c,p,p,v,u,p,A.m),p,100,p,p,A.bE,p,p,100),p)}}
C.aPN.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bDm.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bCZ()}}
C.aQ7.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bDs.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bDk()}}
C.aQy.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bDC.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bDM()}}
C.aR0.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b1(){this.ba()
this.b8()
this.bG()}}
C.bDM.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].a2(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bEe()}}
var z=a.updateTypes(["P(um)","~()","P(a78)","az<~>()","P(DF)","G(um,G)","F(F,um)","P(DB)","P(a0Q)","P(aed)","P(a60)","P(o8)","YE()","WD()","ab4()","Yd()","Ys()","Ye()","P(nm)","WK()","ahQ(Z,G)","agD(Z,G)","~(a9<@,@>)","G(DB,DB)","n(er)","P(ahD)","P(a3a)","P(DQ)","P(aeJ)","P(agH)","P(aer)","G(G,rF)","G(G,DF)","n(rF)","~(rF,ah<n>,G)","rF?(DF)","Y6()","x(n,a2Y)","P(ad5)","~(BA)","YH()","~(y2,n,m,u,F)","~(n,um)","Xl()","XQ(Z)","P3(Z)","X4(Z,bz<F>,bz<F>)","JB(Z)","YM()","Xt()","WE()","Xk()","Y7()","Yj()","YD()","P(rF)"])
C.fYK.prototype={
$1(d){return d.a==="Hand-crank light"},
$S:z+18}
C.fMA.prototype={
$1(d){return"- "+d.a+": "+d.b+". "+A.d.gH(d.e.split(". "))+"."},
$S:z+24}
C.fUI.prototype={
$1(d){var w
if(!this.a.NI(d))w=Math.abs(d.fr)>0.002||d.fx>0.05
else w=!1
return w},
$S:z+0}
C.fUJ.prototype={
$1(d){return d.x},
$S:z+0}
C.fYH.prototype={
$1(d){return d.b===this.a.a},
$S:z+0}
C.fYI.prototype={
$1(d){var w
if(!this.a.NI(d))w=d.fx>0.05||Math.abs(d.fr)>0.002
else w=!1
return w},
$S:z+0}
C.fYJ.prototype={
$2(d,e){var w=Math.abs(e.fr)
return w>d?w:d},
$S:z+6}
C.esk.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.esl.prototype={
$0(){var w=this.a
w.ax=!1
w.ay.push(new B.y(this.b,this.c))},
$S:0}
C.esm.prototype={
$1(d){var w=this.a.ch,v=w.f
if(v.length!==0){v=A.d.gd1(v).Q
v.toString
w.lU(v,A.ed,A.ig)}},
$S:7}
C.esx.prototype={
$0(){var w=this.a
w.x=!0
w.w=null
A.d.a7(w.ay)
w.at=!1
w.Q="Thinking about how to build it\u2026"},
$S:0}
C.esy.prototype={
$0(){var w,v=this.b
v.x=!1
w=this.a
v.w=w.a
v.Q=w.b
v.at=!0},
$S:0}
C.est.prototype={
$0(){var w=this.a
w.y=!0
w.z=0},
$S:0}
C.esr.prototype={
$2(d,e){var w=this.a
w.r.push(B.cE(B.dx(0,0,0,d,0,0),new C.ess(w,this.b,e)))},
$S:1975}
C.ess.prototype={
$0(){var w=this.a
if(w.c==null||this.b!==w.as)return
this.c.$0()},
$S:0}
C.esu.prototype={
$0(){var w=this,v=w.b,u=w.c.a,t=v.gYH().anI(0,u[1],u[2],u[3])
u[4].bP(0,new C.esp(t))
v.e.n(0,t.a,0)
w.d.n(0,u[0],t)
G.dI(700+w.e*120,"",80,0,0.25,"square")
v.l(new C.esq(w.a,v,w.f,w.r))},
$S:0}
C.esp.prototype={
$2(d,e){var w=this
switch(d){case"volts":w.a.e=e
break
case"level":w.a.f=e
break
case"ohms":w.a.r=e
break
case"on":w.a.w=e>0
break}},
$S:189}
C.esq.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.esv.prototype={
$0(){var w=this,v=w.c,u=w.d.a,t=v.h(0,u[0]),s=v.h(0,u[2])
if(t!=null&&s!=null)w.b.gYH().aox(t,u[1],s,u[3])
G.dI(1500,"",45,0,0.25,"tri")
v=w.b
v.l(new C.eso(w.a,v,w.e,w.f))},
$S:0}
C.eso.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.esw.prototype={
$0(){G.dI(300,"",360,-1.2,0.3,"square")
var w=this.a
w.l(new C.esn(w,this.b))},
$S:0}
C.esn.prototype={
$0(){var w=this.a
w.y=!1
w.z=this.b.c.length},
$S:0}
C.esB.prototype={
$0(){var w=this.a
return w.l(new C.esA(w))},
$S:0}
C.esA.prototype={
$0(){return this.a.at=!0},
$S:0}
C.esC.prototype={
$0(){var w=this.a
return w.l(new C.esz(w))},
$S:0}
C.esz.prototype={
$0(){return this.a.at=!1},
$S:0}
C.esD.prototype={
$0(){var w=this.a
w.f.sb0(0,this.b)
w.Rk()},
$S:0}
C.esE.prototype={
$0(){return this.a.a_N(this.b)},
$S:0}
C.esF.prototype={
$1(d){var w=this.a
return w.at&&this.b!=null?w.Rk():w.b0D()},
$S:2}
C.esG.prototype={
$0(){var w=this.a
return w.at&&this.b!=null?w.Rk():w.b0D()},
$S:0}
C.eHR.prototype={
$2(d,e){return d+e},
$S:1976}
C.eIa.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.eI9(w,d))},
$S:576}
C.eI9.prototype={
$0(){var w=B.aJ(J.t(this.b,"unlocked"))
w=w==null?null:A.h.L(w)
if(w==null)w=0
return this.a.e=w},
$S:0}
C.eIb.prototype={
$0(){},
$S:0}
C.eIc.prototype={
$0(){},
$S:0}
C.eHT.prototype={
$0(){return this.a.l(new C.eHS(this.b,this.c))},
$S:0}
C.eHS.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.eHI.prototype={
$1(d){return this.a.cx===d},
$S:33}
C.eHJ.prototype={
$1(d){return this.a.cx=d},
$S:27}
C.eHK.prototype={
$1(d){return this.a.cy===d},
$S:33}
C.eHL.prototype={
$1(d){return this.a.cy=d},
$S:27}
C.eHM.prototype={
$1(d){return this.a.db===d},
$S:33}
C.eHN.prototype={
$1(d){return this.a.db=d},
$S:27}
C.eHO.prototype={
$1(d){return this.a.dx.q(0,d)},
$S:33}
C.eHP.prototype={
$1(d){var w=this.a.dx
return w.q(0,d)?w.U(0,d):w.K(0,d)},
$S:27}
C.eHQ.prototype={
$0(){var w=this.a
return w.l(w.gaB2())},
$S:0}
C.eHG.prototype={
$1(d){return this.a.$1(!0)},
$S:69}
C.eHH.prototype={
$1(d){return this.a.$1(!1)},
$S:114}
C.eHF.prototype={
$1(d){return this.a.$1(!1)},
$S:142}
C.eI3.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.av(e.b,e.d)
o.ch=n
n=B.b5(p,p,p,new C.bmI(o,p),n)
w=this.b
v=C.bG5("WORLD",w.a,w.c)
u=C.bG5("GRAVITY",B.v(w.b)+" m/s\xb2",A.c)
t=o.x
s=A.h.S(t*100)
t=t<0.25?A.c3:A.bf
t=C.bG5("FUEL",""+s+"%",t)
s=o.r.b
r=A.h.S(s*100)
s=s>D.EE[o.db].d?A.c3:A.c
q=x.p
s=B.a([v,u,t,C.bG5("SPEED",""+r,s)],q)
if(o.dx.q(0,0))s.push(C.bG5("HEIGHT",""+A.h.S(A.h.D(0.86-o.f.b,0,1)*1000)+" m",A.c))
n=B.a([n,B.ao(p,B.A(s,A.l,p,A.iC,A.i,0,p,p),p,p,14,14,6,p)],q)
if(o.as==="ready")n.push(o.bM7(w))
if(o.as==="landed"){w=o.d+1
w=w<7?"Next world unlocked: "+D.ub[w].a+".":"You landed on every world!"
v=B.a([new E.fQ(A.oi,"Again",new C.eHZ(o),A.c,p),new E.fQ(A.p8,"Rebuild",new C.eI_(o),A.aQ,p)],q)
if(o.d+1<7)v.push(new E.fQ(A.jI,"Next world",new C.eI0(o),A.bf,p))
n.push(C.hRe("Perfect landing!",w,A.bf,v))}if(o.as==="crashed")n.push(C.hRe("Crash!",o.at,A.c3,B.a([new E.fQ(A.oi,"Try again",new C.eI1(o),A.bf,p),new E.fQ(A.p8,"Rebuild",new C.eI2(o),A.aQ,p)],q)))
return new B.am(A.a0,p,A.b7,A.t,n,p)},
$S:66}
C.eHZ.prototype={
$0(){var w=this.a
return w.l(w.gaB2())},
$S:0}
C.eI_.prototype={
$0(){var w=this.a
return w.l(new C.eHW(w))},
$S:0}
C.eHW.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.eI0.prototype={
$0(){var w=this.a
return w.l(new C.eHV(w))},
$S:0}
C.eHV.prototype={
$0(){var w=this.a;++w.d
w.as="ready"},
$S:0}
C.eI1.prototype={
$0(){var w=this.a
return w.l(w.gaB2())},
$S:0}
C.eI2.prototype={
$0(){var w=this.a
return w.l(new C.eHU(w))},
$S:0}
C.eHU.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.eI4.prototype={
$0(){var w=this.b,v=this.a
if(w<=v.e)v.l(new C.eHY(v,w))},
$S:0}
C.eHY.prototype={
$0(){var w=this.a
w.d=this.b
w.as="ready"},
$S:0}
C.eI5.prototype={
$1(d){return this.a.y=d},
$S:8}
C.eI6.prototype={
$1(d){return this.a.Q=d},
$S:8}
C.eI7.prototype={
$1(d){return this.a.z=d},
$S:8}
C.eI8.prototype={
$0(){var w=this.a
return w.l(new C.eHX(w))},
$S:0}
C.eHX.prototype={
$0(){var w=this.a
return w.dy=!w.dy},
$S:0}
C.dX6.prototype={
$0(){var w=0,v=B.j(x.k),u,t=this,s,r,q
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.he(B.a([C.hLL(),C.hLM()],x.D),x.K),$async$$0)
case 3:r=e
q=t.a
if(q.c==null){w=1
break}s=q.as
s.toString
s.l1(0,B.cW(J.t(r,1)))
q.l(new C.dX5(q,r))
case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:39}
C.dX5.prototype={
$0(){return this.a.d=x.m.a(J.t(this.b,0))},
$S:0}
C.dWH.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dWI.prototype={
$0(){return this.a.c3l(B.aX(J.t(this.b,"group")))},
$S:0}
C.dWJ.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dWK.prototype={
$1(d){return A.a.b_(A.n.fS(A.n.D(A.h.S(d*255),0,255),16),2,"0")},
$S:255}
C.dX7.prototype={
$0(){return E.YF("kick",0,0.25)},
$S:0}
C.dWL.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dWM.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.dWN.prototype={
$0(){return E.YF("kick",0,0.5)},
$S:0}
C.dWO.prototype={
$0(){return G.dI(1300+this.a.RG.aw(900),"",40,0,0.2,"square")},
$S:0}
C.dWQ.prototype={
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
u=w}if(u.cy!=null&&!A.d.aR(u.d.e,new C.dWP(u)))u.cy=null
u.id=0},
$S:0}
C.dWP.prototype={
$1(d){var w=this.a
return d.a===w.cy&&w.aD6(d)},
$S:z+10}
C.dWE.prototype={
$0(){var w,v,u=this,t=u.b
if(t)++u.a.p4
w=u.a
v=u.c
w.R8=t?"Yes! That is the "+v.toLowerCase()+".":"That is the "+v.toLowerCase()+". Keep looking for the "+w.p3.toLowerCase()+"."},
$S:0}
C.dWF.prototype={
$0(){var w=this.a
return w.l(w.gcei())},
$S:0}
C.dWG.prototype={
$0(){return this.a.ah_(null)},
$S:0}
C.dWX.prototype={
$0(){var w=this.a.as
return w==null?null:w.fm(0,B.J(["t","shot"],x.N,x.z))},
$S:0}
C.dWY.prototype={
$0(){return this.a.cMb(this.b.a)},
$S:0}
C.dWZ.prototype={
$0(){return this.a.ah_(this.b)},
$S:0}
C.dX_.prototype={
$1(d){var w=this.a
return w.l(new C.dWW(w,d))},
$S:6}
C.dWW.prototype={
$0(){return this.a.k4=this.b},
$S:0}
C.dX0.prototype={
$0(){var w=this.a
return w.l(new C.dWV(w,this.b))},
$S:0}
C.dWV.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dX1.prototype={
$0(){var w=this.a
return w.l(new C.dWU(w))},
$S:0}
C.dWU.prototype={
$0(){var w=this.a
return w.go=!w.go},
$S:0}
C.dX2.prototype={
$0(){var w=this.a
return w.l(new C.dWT(w))},
$S:0}
C.dWT.prototype={
$0(){var w=this.a,v=w.as
if(v!=null)v.fm(0,B.J(["t","reset"],x.N,x.z))
w.cy=null
w.db=0.5
w.dx=0.05
w.fr=1
w.fy=D.Nh},
$S:0}
C.dX3.prototype={
$0(){var w=this.a
return w.l(new C.dWS(w))},
$S:0}
C.dWS.prototype={
$0(){var w=this.a,v=!w.p2
w.p2=v
w.p4=0
w.cy=null
if(v)w.b3v()
else w.p3=null},
$S:0}
C.dX4.prototype={
$0(){var w=this.a
return w.l(new C.dWR(w))},
$S:0}
C.dWR.prototype={
$0(){var w=this.a
return w.ok=!w.ok},
$S:0}
C.cb_.prototype={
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
$S:345}
C.cb0.prototype={
$1(d){var w=new B.qU([],[]).oo(d.data,!0)
if(x.f.b(w)&&J.t(w,"ngmyBody")!=null)this.a.a.$1(w)},
$S:656}
C.fFD.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)&&w.h(d,1)},
$S:216}
C.fFE.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)||w.h(d,1)},
$S:216}
C.fFF.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)!==w.h(d,1)},
$S:216}
C.fFM.prototype={
$1(d){return!J.t(d,0)},
$S:216}
C.fFN.prototype={
$1(d){var w=J.a0(d)
return!(w.h(d,0)&&w.h(d,1))},
$S:216}
C.fFO.prototype={
$1(d){var w=J.a0(d)
return w.h(d,0)&&w.h(d,1)&&!w.h(d,2)},
$S:216}
C.dYN.prototype={
$1(d){return this.a.axF(0)},
$S:7}
C.dYr.prototype={
$0(){var w=this.b
return this.a.cx=new B.O(w,B.iBp(),B.T(w).k("O<1,G>")).fL(0)},
$S:0}
C.dYu.prototype={
$1(d){return""+d},
$S:79}
C.dYO.prototype={
$1(d){return d.b==="buzzer"},
$S:z+7}
C.dYp.prototype={
$1(d){return this.a.axF(this.b)},
$S:7}
C.dYq.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="switch",a0="led",a1=this.a
a1.aBx(0)
a1.ay=null
a1.ch=""
w=a1.e
switch(this.b){case 0:v=a1.n7(0,d,a1.mB(0.15,0.3))
u=a1.n7(0,d,a1.mB(0.15,0.62))
t=a1.n7(0,"and",a1.mB(0.48,0.46))
s=a1.n7(0,a0,a1.mB(0.82,0.46))
a1=t.a
w.push(new C.o8(v.a,a1,0))
w.push(new C.o8(u.a,a1,1))
w.push(new C.o8(a1,s.a,0))
break
case 1:v=a1.n7(0,d,a1.mB(0.12,0.25))
u=a1.n7(0,d,a1.mB(0.12,0.65))
r=a1.n7(0,"xor",a1.mB(0.46,0.25))
q=a1.n7(0,"and",a1.mB(0.46,0.65))
p=a1.aBw(0,a0,a1.mB(0.82,0.25),0)
o=a1.aBw(0,a0,a1.mB(0.82,0.65),0)
a1=v.a
n=r.a
w.push(new C.o8(a1,n,0))
m=u.a
w.push(new C.o8(m,n,1))
l=q.a
w.push(new C.o8(a1,l,0))
w.push(new C.o8(m,l,1))
w.push(new C.o8(n,p.a,0))
w.push(new C.o8(l,o.a,0))
break
case 2:k=a1.n7(0,"clock",a1.mB(0.15,0.4))
j=a1.n7(0,"not",a1.mB(0.45,0.65))
s=a1.n7(0,a0,a1.mB(0.82,0.3))
i=a1.n7(0,"buzzer",a1.mB(0.82,0.65))
a1=k.a
w.push(new C.o8(a1,s.a,0))
n=j.a
w.push(new C.o8(a1,n,0))
w.push(new C.o8(n,i.a,0))
break
default:h=a1.n7(0,d,a1.mB(0.12,0.25))
g=a1.n7(0,d,a1.mB(0.12,0.7))
f=a1.n7(0,"nor",a1.mB(0.5,0.25))
e=a1.n7(0,"nor",a1.mB(0.5,0.7))
s=a1.n7(0,a0,a1.mB(0.86,0.25))
a1=f.a
w.push(new C.o8(g.a,a1,0))
n=e.a
w.push(new C.o8(n,a1,1))
w.push(new C.o8(h.a,n,0))
w.push(new C.o8(a1,n,1))
w.push(new C.o8(a1,s.a,0))}},
$S:0}
C.dYv.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.aBx(0)
o.ay=this.b
o.ch=""
for(w=this.c,v=w.c,u=v-1,t=v===1,s=0;s<v;++s){r=t?0.5:0.22+0.56*s/u
q=o.x
p="c"+o.y++
o.d.n(0,p,new C.DB(p,"switch",new B.m(0.14*q.a,r*q.b),0))}o.n7(0,w.e,o.mB(0.86,0.5))},
$S:0}
C.dYk.prototype={
$1(d){return d.b==="switch"},
$S:z+7}
C.dYl.prototype={
$2(d,e){return A.h.aQ(d.c.b,e.c.b)},
$S:z+23}
C.dYm.prototype={
$1(d){return d.b===this.a.e},
$S:z+7}
C.dYn.prototype={
$0(){var w=this.a,v=this.b,u=v.c,t=u===1?"":"es"
v=v.e==="led"?"light":"buzzer"
w.ch="Keep the "+u+" switch"+t+" and the "+v+" on the board."
w.CW=!1},
$S:0}
C.dYo.prototype={
$0(){var w=this.b,v=this.a
if(w.length===0){v.ch="Perfect! Your circuit works for every combination."
v.CW=!0
v.agf(this.c)
if(v.ax)C.Kp("bell",B.a([0,4,7,12],x.t),900,0.5)}else{v.ch="Not yet. "+A.d.gH(w)
v.CW=!1
if(v.ax)G.dI(140,"",250,0,0.3,"square")}},
$S:0}
C.dYw.prototype={
$0(){},
$S:0}
C.dYx.prototype={
$0(){return A.d.cO(this.a.e,this.b)},
$S:0}
C.dYy.prototype={
$0(){return this.a.cy=null},
$S:0}
C.dYt.prototype={
$0(){var w=this.a,v=this.b
w.d.U(0,v)
A.d.bt(w.e,new C.dYs(v))
w.cy=null},
$S:0}
C.dYs.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+11}
C.dYj.prototype={
$0(){var w=this.a,v=this.c
w.cy=w.n7(0,this.b,new B.m(w.x.a*(0.3+v.ai()*0.4),w.x.b*(0.2+v.ai()*0.6))).a},
$S:0}
C.dYH.prototype={
$0(){var w=this.a
return w.l(new C.dYG(w))},
$S:0}
C.dYG.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.dYI.prototype={
$2(d,e){var w=null,v=this.a,u=new B.av(e.b,e.d)
v.x=u
return B.aA(A.c_,B.jo(B.b5(w,w,w,new C.bgD(v,w),u),A.t,w),A.y,!1,w,w,w,w,w,w,w,w,w,new C.dYB(v),w,w,w,new C.dYC(v),new C.dYD(v),new C.dYE(v),w,w,w,w,w,w,w,w,w,w,new C.dYF(v),w,w,w,!1,A.a4)},
$S:36}
C.dYF.prototype={
$1(d){return this.a.cg5(d.b)},
$S:56}
C.dYD.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.cpM(u)
if(t!=null){v.as=t
v.at=u
return}w=v.aCC(u)
if(w!=null){v.z=w
v.Q=v.d.h(0,w).c.aH(0,u)}},
$S:51}
C.dYE.prototype={
$1(d){var w,v,u=this.a
if(u.as!=null)u.at=d.b
else{w=u.z
if(w!=null){v=u.d.h(0,w)
if(v!=null){w=d.b
v.c=new B.m(A.h.D(w.a+u.Q.a,46,u.x.a-46),A.h.D(w.b+u.Q.b,46,u.x.b-46))}}}},
$S:19}
C.dYC.prototype={
$1(d){var w,v,u,t=this.a
if(t.as!=null){w=t.c6R(t.at)
if(w!=null&&w.a!==t.as){v=t.e
A.d.bt(v,new C.dYz(w))
u=t.as
u.toString
v.push(new C.o8(u,w.a,w.b))
B.kt()}}t.z=t.as=null},
$S:37}
C.dYz.prototype={
$1(d){var w=this.a
return d.b===w.a&&d.c===w.b},
$S:z+11}
C.dYB.prototype={
$1(d){return this.a.aAl(d.b)},
$S:292}
C.dYJ.prototype={
$0(){return this.a.bHR(this.b.a)},
$S:0}
C.dYK.prototype={
$0(){return this.a.axF(this.b.a)},
$S:0}
C.dYL.prototype={
$0(){var w=this.a
return w.l(new C.dYA(w))},
$S:0}
C.dYA.prototype={
$0(){var w=this.a
w.aBx(0)
w.ay=null},
$S:0}
C.dYM.prototype={
$0(){return this.a.cHG(this.b)},
$S:0}
C.d0z.prototype={
$0(){var w=this,v=null,u=B.h2(v,A.cK,v,v,v,B.cX(v,v,v,v,v,v,v,v,v,B.l(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.ca,v,A.e7,A.cb)
u.eO()
return u},
$S:280}
C.e3M.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.e3L.prototype={
$0(){return this.a.d=null},
$S:0}
C.e3O.prototype={
$2(d,e){if(!d&&this.b!=null)this.a.c8P()},
$S:130}
C.e3N.prototype={
$0(){return B.a6(this.a,!1).hU()},
$S:0}
C.fG3.prototype={
$0(){return I.aOW},
$S:z+40}
C.fG4.prototype={
$0(){return D.e7n},
$S:z+43}
C.fG5.prototype={
$0(){return D.e04},
$S:z+13}
C.fG6.prototype={
$0(){return D.ez3},
$S:z+14}
C.fG7.prototype={
$0(){return D.egX},
$S:z+15}
C.fG8.prototype={
$0(){return I.aON},
$S:z+16}
C.fG9.prototype={
$0(){return D.ewQ},
$S:z+17}
C.fGa.prototype={
$0(){return I.aOV},
$S:z+12}
C.fGb.prototype={
$0(){return D.e2l},
$S:z+19}
C.fkM.prototype={
$2(d,e){return new C.ahQ(e,$.bKR()[e],new C.fkL(e,this.a),null)},
$S:z+20}
C.fkL.prototype={
$0(){var w=this.a,v=L.aMj.h(0,$.bKR()[w].a)
$.avF=v==null?"music":v
B.a6(this.b,!1).c8(B.e5(new C.fkJ(w),!1,null,x.H))},
$S:0}
C.fkJ.prototype={
$1(d){return $.bKR()[this.a].e.$0()},
$S:42}
C.fkN.prototype={
$2(d,e){return new C.agD(e,D.aEE[e],new C.fkK(this.a,e),null)},
$S:z+21}
C.fkK.prototype={
$0(){return this.a.d.$1(D.aEE[this.b])},
$S:0}
C.fks.prototype={
$0(){return this.a.as=!0},
$S:0}
C.fkr.prototype={
$0(){return this.a.as=!1},
$S:0}
C.fkh.prototype={
$0(){var w=this.a
w.ch=0
w.as=!1},
$S:0}
C.fki.prototype={
$1(d){return this.bsf(d)},
bsf(d){var w=0,v=B.j(x.I),u,t=this,s,r,q
var $async$$1=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:r=t.a
r.grl().sp(0,d/t.b)
r.gKI().sp(0,0.5)
w=3
return B.b($.aS.glX(),$async$$1)
case 3:r=$.aS.az$.x.h(0,r.f)
s=r==null?null:r.gbi()
if(!(s instanceof B.oF))throw B.Y(B.be("closed"))
q=C
w=4
return B.b(s.lJ(t.c),$async$$1)
case 4:u=q.h4q(f,t.d,t.e)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$$1,v)},
$S:761}
C.fkj.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.fkg(w,d))},
$S:6}
C.fkg.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.fkk.prototype={
$0(){return this.a.ch=-1},
$S:0}
C.fkq.prototype={
$1(d){var w=this
return new B.ec(new C.fkp(w.a,w.b,w.c,w.d),null)},
$S:20}
C.fkp.prototype={
$2(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=x.w,a2=B.aH(a3,a0,a1).w
a1=B.aH(a3,a0,a1).w
w=x.p
v=B.a([D.h8k,A.at,D.hff,A.ae],w)
for(u=d.d,t=d.a,s=x.G,r=d.b,q=d.c,p=0;p<3;p=o){o=p+1
n=B.c("SLAB "+o,a0,a0,a0,a0,a0,a0,D.fY8,a0,a0,a0)
m=new B.aO(12,12)
l=new B.aO(12,12)
l=B.a([new B.bu(1,A.b9,B.aP(a0,A.M,!1,a0,!0,A.t,a0,B.aQ(),r[p],a0,a0,a0,a0,a0,2,new B.ee(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Title",a0,A.G0,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b6(4,new B.bc(m,m,m,m),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ad,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jP,!0,A.a8,a0,A.an,a0,a0,a0,a0),a0),A.aa,new B.bu(2,A.b9,B.aP(a0,A.M,!1,a0,!0,A.t,a0,B.aQ(),q[p],a0,a0,a0,a0,a0,2,new B.ee(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Small line",a0,A.G0,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b6(4,new B.bc(l,l,l,l),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ad,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jP,!0,A.a8,a0,A.an,a0,a0,a0,a0),a0)],w)
m=B.a([],w)
for(k=0;k<30;++k){j=D.dLO[k]
i=new B.aO(12,12)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.B(t.a.c.d,s)
t.w=h}g=A.d.gH(h).j(0.3)}else g=A.c.j(0.06)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.B(t.a.c.d,s)
t.w=h}f=A.d.gH(h)}else f=A.bz
e=new B.ax(f,u[p].B(0,j)?1.8:1,A.r,-1)
m.push(B.aA(a0,B.q(a0,B.V(j,u[p].B(0,j)?A.c:A.aR,a0,a0,a0,22),A.f,a0,a0,new B.p(g,a0,new B.bE(e,e,e,e),new B.bc(i,i,i,i),a0,a0,A.m),a0,a0,a0,A.eW,a0,a0,a0,42),A.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new C.fkn(a4,p,u,j),a0,a0,a0,a0,a0,a0,!1,A.a4))}A.d.u(v,B.a([n,A.aj,new B.c_(A.aJ,A.e,A.i,A.l,a0,A.p,a0,0,l,a0),A.N,new B.a4(a0,44,B.ck(m,a0,a0,a0,a0,a0,A.aJ,!1),a0),A.az],w))}v.push(B.bI(A.BS,a0,new C.fko(t,r,q,u,a3),a0))
return new B.C(new B.Q(0,0,0,a2.f.d),B.bn(!0,new B.cO(new B.aZ(0,1/0,0,a1.a.b*0.86),B.ck(v,a0,a0,A.xh,a0,a0,A.ah,!0),a0),!0,!1,A.ag,!0,!0),a0)},
$S:106}
C.fkn.prototype={
$0(){var w=this
return w.a.$1(new C.fkm(w.b,w.c,w.d))},
$S:0}
C.fkm.prototype={
$0(){var w=this.c
this.b[this.a]=w
return w},
$S:0}
C.fko.prototype={
$0(){var w=this,v=w.a
v.l(new C.fkl(v,w.b,w.c,w.d))
B.a6(w.e,!1).N(null)},
$S:0}
C.fkl.prototype={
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
C.fkA.prototype={
$0(){var w=this.a
return w.l(new C.fkz(w))},
$S:0}
C.fkz.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.fkB.prototype={
$0(){return E.v3(this.b,this.a.f,"scene")},
$S:0}
C.fkC.prototype={
$2(d,e){var w,v=null,u=this.b.d
u=B.ap(A.d.gH(u),A.d.gal(u),0.4)
u.toString
w=this.a.gKI().x
w===$&&B.d()
return new B.bP(new B.p(v,v,v,v,v,new B.bX(D.b70,0.9,A.w,v,0,B.a([u.j(0.06+0.03*w),A.c7],x.O),v,v),A.m),A.bn,v,v)},
$S:321}
C.fkD.prototype={
$2(d,e){var w=null,v=Math.min(e.b-36,350),u=this.a
return B.at(new B.d8(A.dn,A.z,A.f,B.ca(new B.hz(B.a([u.grl(),u.gKI()],x.dS)),new C.fky(u,this.b,v),w),w),w,w,w)},
$S:222}
C.fky.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=s.grl().x
r===$&&B.d()
w=r<0.9?1:1-C.bxe(r,0.9,0.98)
v=s.gKI().x
v===$&&B.d()
u=A.dS.aC(0,v)
switch(s.gaBy().a){case 0:s=s.bH0(t.b,r,u,t.c)
break
case 1:s=s.bYm(t.b,r,u,t.c)
break
case 2:s=s.cMF(t.b,r,u,t.c)
break
case 3:s=s.bK0(t.b,r,u,t.c)
break
case 4:s=s.bNs(t.b,r,u,t.c)
break
case 5:s=s.cg6(t.b,r,u,t.c)
break
default:s=null}return B.d4(s,w)},
$S:160}
C.fkE.prototype={
$2(d,e){var w=null,v=B.acT(this.b),u=this.c.d,t=B.ap(A.d.gH(u),A.d.gal(u),0.4)
t.toString
u=B.ap(A.d.gH(u),A.d.gal(u),0.4)
u.toString
u=v.cVS(t,A.bz,u,3.5)
t=this.a
v=t.grl().x
v===$&&B.d()
return B.a_5(B.kU(w,w,w,w,1,0,w,new C.fkx(t),A.h.D(v,0,1)),u)},
$S:1980}
C.fkx.prototype={
$1(d){var w=this.a
w.grl().sp(0,d)
if(w.as)w.l(new C.fkt(w))},
$S:6}
C.fkt.prototype={
$0(){return this.a.as=!1},
$S:0}
C.fkF.prototype={
$0(){var w=this.a
w.grl().sp(0,0)
w.a1l()},
$S:0}
C.fkG.prototype={
$1(d){var w=this.a
w.l(new C.fkw(w,d))
if(w.as)w.a1l()},
$S:6}
C.fkw.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.fkH.prototype={
$0(){var w=this.a
w.l(new C.fkv(w,this.b))
w.grl().sp(0,0)
if(w.as)w.a1l()},
$S:0}
C.fkv.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.fkI.prototype={
$0(){var w=this.a
return w.l(new C.fku(w,this.b))},
$S:0}
C.fku.prototype={
$0(){var w=B.B(this.b,x.G)
return this.a.w=w},
$S:0}
C.fke.prototype={
$2(d,e){return A.h.aQ(d.a,e.a)},
$S:1981}
C.fkf.prototype={
$1(d){return d.b},
$S:1982}
C.dxN.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+4}
C.dxO.prototype={
$1(d){return d.b===this.a},
$S:z+8}
C.dxK.prototype={
$1(d){return d.a===this.a&&d.b===this.b},
$S:z+4}
C.dxL.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dxM.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dxP.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dxQ.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dxR.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dxS.prototype={
$1(d){return d.d<this.a.ax},
$S:z+25}
C.dxT.prototype={
$1(d){return this.a.ax-d.f>d.e},
$S:z+26}
C.dxU.prototype={
$1(d){return this.a.ax-d.c>900},
$S:z+27}
C.dxV.prototype={
$1(d){return this.a.ax-d.d>700},
$S:z+28}
C.dxW.prototype={
$1(d){return this.a.ax-d.d>1100},
$S:z+29}
C.dxX.prototype={
$1(d){return this.a.ax-d.d>4200},
$S:z+30}
C.eHb.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.eH0.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.eH2.prototype={
$2(d,e){return d+e.d*7+A.n.F(A.a.gZ(e.b),97)},
$S:z+31}
C.eH3.prototype={
$2(d,e){return d+A.n.F(A.a.gZ(e.a),31)+A.n.F(A.a.gZ(e.b),17)},
$S:z+32}
C.eH6.prototype={
$1(d){var w=D.nx.h(0,d.b),v=w.e,u=v.length,t=w.a
return u!==0?t+" ("+v[A.n.F(d.d,u)]+")":t},
$S:z+33}
C.eH7.prototype={
$3(d,e,f){var w,v,u,t,s=this,r=s.a,q=r.d.b,p=B.T(q),o=x.dg,n=B.B(new B.eh(new B.cQ(new B.X(q,new C.eH8(d),p.k("X<1>")),new C.eH9(r),p.k("cQ<1,rF?>")),o),o.k("L.E"))
r=n.length
if(r===0||f>4){if(e.length>1)s.b.push(A.d.aL(e,"  \u2192  "))
return}for(q=s.c,p=f+1,o=x.N,w=s.b,v=0;v<n.length;n.length===r||(0,B.I)(n),++v){u=n[v]
if(w.length>=6)return
t=B.B(e,o)
t.push(q.$1(u))
s.$3(u,t,p)}},
$S:z+34}
C.eH8.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.eH9.prototype={
$1(d){return this.a.d.a.h(0,d.b)},
$S:z+35}
C.eH4.prototype={
$1(d){return D.nx.h(0,d.b).c===D.yK},
$S:z+55}
C.eH5.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.eHB.prototype={
$1(d){var w=this.a,v=d.a,u=A.h.D((v-w.f.a)/1e6,0,0.05)
w.f=d
w=w.d
w.wn(0,u)
w.a9z(A.n.ao(v,1000))},
$S:7}
C.eHa.prototype={
$0(){},
$S:0}
C.eGX.prototype={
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
C.eHd.prototype={
$1(d){var w=null,v=this.a.b
return B.bn(!0,B.w(B.a([A.N,B.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,B.V(D.nx.h(0,v).b,D.nx.h(0,v).d,w,w,w,w),w,w,w,w,w,!1,w,w,w,w,w,D.hrc,w,B.c(D.nx.h(0,v).a,w,w,w,w,w,w,A.h8,w,w,w),w,w,w),B.dQ(!1,w,w,w,!0,w,w,w,!0,w,w,A2.avb,w,w,w,w,new C.eHc(d),!1,w,w,w,w,w,w,w,D.hi9,w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p),!0,!1,A.ag,!0,!0)},
$S:29}
C.eHc.prototype={
$0(){B.a6(this.a,!1).N(!0)
return null},
$S:0}
C.eHf.prototype={
$1(d){var w,v,u,t=null,s=B.aH(d,t,x.w).w,r=B.a([D.eLi],x.p)
for(w=0;w<6;++w){v=D.aF0[w]
u=B.c(v.a,t,t,t,t,t,t,A.h8,t,t,t)
r.push(B.dQ(!1,t,t,t,!0,t,t,t,!0,t,t,D.c9f,t,t,t,t,new C.eHe(d,v),!1,t,t,t,t,t,B.c(v.b,t,t,t,t,t,t,A.mk,t,t,t),t,u,t,t,t))}return B.bn(!0,new B.cO(new B.aZ(0,1/0,0,s.a.b*0.7),B.ck(r,t,t,D.bN5,t,t,A.ah,!0),t),!0,!1,A.ag,!0,!0)},
$S:29}
C.eHe.prototype={
$0(){B.a6(this.a,!1).N(this.b)
return null},
$S:0}
C.eH_.prototype={
$1(d){var w=null
return B.en(B.a([B.bG(!1,A.dy,w,w,!0,w,w,w,new C.eGY(d),w,w),B.bG(!1,A.G4,w,w,!0,w,w,w,new C.eGZ(d),w,w)],x.p),w,w,L.mw,D.hfs,w,w,w,w,D.hiu,w)},
$S:18}
C.eGY.prototype={
$0(){B.a6(this.a,!1).N(!1)
return null},
$S:0}
C.eGZ.prototype={
$0(){B.a6(this.a,!1).N(!0)
return null},
$S:0}
C.eHz.prototype={
$0(){var w=this.a
return w.l(new C.eHy(w))},
$S:0}
C.eHy.prototype={
$0(){return this.a.r=!1},
$S:0}
C.eHA.prototype={
$2(d,e){var w,v,u,t=null,s=new B.av(e.b,e.d),r=this.a
if(!r.w){w=r.d
w.cy=s
B.nM(new C.eHp(r,s))}else{w=r.d
if(!w.cy.B(0,s))w.cy=s}v=r.r
u=w.a.a===0&&r.w?D.bhZ:t
v=B.a([B.b5(u,t,t,new C.bmG(w,v,new C.eHq(r),new C.eHr(r),w),s)],x.p)
if(!r.r&&r.w)v.push(B.ao(t,new B.di(!0,B.ca(w,new C.eHs(r),t),t),t,t,10,10,6,t))
if(r.ax)v.push(r.bPd())
return B.aA(A.c_,B.jo(new B.am(A.a0,t,A.b7,A.t,v,t),A.t,t),A.y,!1,t,t,t,t,t,t,t,t,t,new C.eHt(r),t,r.gcra(),t,new C.eHu(r),new C.eHv(r),new C.eHw(r),t,t,t,t,t,t,t,t,t,t,new C.eHx(r),t,t,t,!1,A.a4)},
$S:36}
C.eHp.prototype={
$0(){return this.a.aff(this.b)},
$S:0}
C.eHx.prototype={
$1(d){return this.a.cKg(d.b)},
$S:56}
C.eHv.prototype={
$1(d){return this.a.crb(d.b)},
$S:51}
C.eHw.prototype={
$1(d){return this.a.crc(d.b)},
$S:19}
C.eHu.prototype={
$1(d){return this.a.b7h()},
$S:37}
C.eHt.prototype={
$1(d){return this.a.ag_(d.b)},
$S:292}
C.eHq.prototype={
$0(){return this.a.z},
$S:674}
C.eHr.prototype={
$0(){return this.a.Q},
$S:347}
C.eHs.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.a.bTC()
if(p.length===0)return A.bL
w=A.v.j(0.55)
v=B.o(14)
u=B.K(A.bz,A.r,1)
t=B.a([D.hcP,A.cR],x.p)
for(s=p.length,r=0;r<p.length;p.length===s||(0,B.I)(p),++r)t.push(B.c(p[r],q,2,A.a2,q,q,q,A.b_6,q,q,q))
return B.q(q,B.w(t,A.B,q,A.e,A.P,0,A.p),A.f,q,q,new B.p(w,q,u,v,q,q,A.m),q,q,q,q,A.h2,q,q,q)},
$S:62}
C.eH1.prototype={
$4(d,e,f,g){var w=null,v=e.j(0.2),u=B.o(12),t=B.K(e.j(0.6),A.r,1),s=x.p
return new B.C(A.dX,B.A(B.a([B.q(w,B.V(d,e,w,w,w,21),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,38,w,w,w,w,w,38),A.bd,B.E(B.w(B.a([B.c(f,w,w,w,w,w,w,Ak.M6,w,w,w),A.bs,B.c(g,w,w,w,w,w,w,F.adU,w,w,w)],s),A.B,w,A.e,A.i,0,A.p),1)],s),A.B,w,A.e,A.i,0,w,w),w)},
$S:1983}
C.eHl.prototype={
$0(){var w=this.a.c
w.toString
return B.a6(w,!1).hU()},
$S:0}
C.eHm.prototype={
$0(){var w=this.a
return w.l(new C.eHk(w))},
$S:0}
C.eHk.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.eHn.prototype={
$0(){var w=this.a
return w.l(new C.eHj(w))},
$S:0}
C.eHj.prototype={
$0(){var w=this.a,v=!w.ay
w.ay=v
w.d.db=v},
$S:0}
C.eHo.prototype={
$0(){var w=this.a
return w.l(new C.eHi(w))},
$S:0}
C.eHi.prototype={
$0(){return this.a.r=!0},
$S:0}
C.eHh.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=B.a([],x.s)
for(w=D.nx.gdV(D.nx),w=w.gad(w);w.A();){v=w.gO(w)
if(v.b.c===e)p.push(v.a)}w=B.c(d,q,q,q,q,q,q,B.l(q,q,A.c.j(0.45),q,q,q,q,q,q,q,q,9.5,q,q,A.u,q,q,!0,q,1.4,q,q,q,q,q,q),q,q,q)
v=x.p
u=B.a([],v)
for(t=p.length,s=this.a,r=0;r<p.length;p.length===t||(0,B.I)(p),++r)u.push(s.cEU(p[r]))
return new B.C(A.Py,B.w(B.a([new B.C(A.aq0,w,q),B.A(u,A.l,q,A.e,A.i,0,q,q)],v),A.B,q,A.e,A.i,0,A.p),q)},
$S:z+37}
C.eHg.prototype={
$0(){return this.a.cgd(this.b)},
$S:0}
C.dxJ.prototype={
$0(){var w=this,v=null,u=B.h2(v,A.cK,v,v,v,B.cX(v,v,v,v,v,v,v,v,v,B.l(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.ca,v,A.e7,A.cb)
u.eO()
return u},
$S:280}
C.bU1.prototype={
$1(d){return d.r<=0},
$S:z+38}
C.bUc.prototype={
$1(d){var w=this.a
return d.a===w||d.c===w},
$S:z+9}
C.bU7.prototype={
$1(d){var w=this,v=d.a,u=w.a
if(!(v===u&&d.b===w.b&&d.c===w.c&&d.d===w.d))v=v===w.c&&d.b===w.d&&d.c===u&&d.d===w.b
else v=!0
return v},
$S:z+9}
C.bUd.prototype={
$1(d){return this.a.NI(d)&&!d.x},
$S:z+0}
C.bUe.prototype={
$2(d,e){return Math.max(d,this.a.aFw(e))},
$S:z+6}
C.bUg.prototype={
$2(d,e){var w=this.a
return w.bY(0,d.a+"."+e,new C.bUh(w))},
$S:z+5}
C.bUh.prototype={
$0(){return this.a.a},
$S:95}
C.bUf.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:67}
C.bUi.prototype={
$2(d,e){var w=this.a
return w.bY(0,this.b.$1(this.c.$2(d,e)),new C.bUj(w))},
$S:z+5}
C.bUj.prototype={
$0(){return this.a.a},
$S:95}
C.bU3.prototype={
$2(d,e){var w=this.a
return w.bY(0,d.a+"."+e,new C.bU4(w))},
$S:z+5}
C.bU4.prototype={
$0(){return this.a.a},
$S:95}
C.bU2.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:67}
C.bU5.prototype={
$2(d,e){var w=this.a
return w.bY(0,this.b.$1(this.c.$2(d,e)),new C.bU6(w))},
$S:z+5}
C.bU6.prototype={
$0(){return this.a.a},
$S:95}
C.bU0.prototype={
$1(d){var w=this.a
return d!==w&&d.b==="battery"&&d.e===1.5&&!d.x&&Math.abs(d.fr)>0.5*Math.abs(w.fr)},
$S:z+0}
C.bUk.prototype={
$1(d){var w=this.a
if(!(d.a===w&&d.b===this.b))w=d.c===w&&d.d===this.b
else w=!0
return w},
$S:z+9}
C.bU8.prototype={
$1(d){return d!==this.b&&this.a.aLW(d)&&Math.abs(d.fr)>0.0005},
$S:z+0}
C.bUb.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bUa.prototype={
$1(d){return d.fx>=this.a&&!d.x},
$S:z+0}
C.bU9.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bOl.prototype={
$1(d){return d.Q>0.05},
$S:z+0}
C.bOm.prototype={
$2(d,e){return Math.max(d,e.Q)},
$S:z+6}
C.bOk.prototype={
$2(d,e){return new B.a7(A.aY,A.b2,A.w,e,D.dkA,null).aB(0,d)},
$S:1984}
C.cyL.prototype={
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
$S:189}
C.hbf.prototype={
$1(d){var w
$.U()
w=B.M()
w.r=d.gp(0)
return w},
$S:1985}
C.hbh.prototype={
$2(d,e){var w
$.U()
w=B.M()
w.b=A.af
w.c=e
w.r=d.gp(0)
w.d=A.bI
return w},
$S:1986}
C.hbi.prototype={
$5(d,e,f,g,h){return B.bx(new B.a5(d,e,d+f,e+g),new B.aO(h,h))},
$4(d,e,f,g){return this.$5(d,e,f,g,5)},
$S:1987}
C.hbg.prototype={
$3(d,e,f){var w
$.U()
w=B.M()
w.san(new B.a7(A.aY,A.b2,A.w,B.a([e,f],x.O),null,null).aB(0,d))
return w},
$S:1988}
C.bNY.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.bNZ.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bNX(w))},
$S:0}
C.bNX.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bO_.prototype={
$0(){return B.a([],x.F)},
$S:1989}
C.bO0.prototype={
$1(d){return this.a.bw(d).a>15e5},
$S:388}
C.bO1.prototype={
$0(){var w,v,u
J.bL1(this.b)
w=this.a
if(w.c==null)return
v=this.c
if(w.a.c.rW(v))if(C.hwi(v.b))w.b6M(v)
else w.a2A(v)
else{u=w.a.c.bjU(v)
w.ahB(u==null?"The "+$.r5().h(0,v.b).b+" is off. Give it power first.":u)}},
$S:0}
C.bNW.prototype={
$1(d){return new B.ec(new C.bNT(this.a,this.b),null)},
$S:20}
C.bNT.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p=null,o=this.b,n=new C.bNU(this.a,o,a3),m=$.r5(),l=o.b,k=m.h(0,l).d,j=A.h.S(o.ch/1.04),i=new C.bNV(o,n,k),h=B.o(26),g=B.K(k.j(0.55),A.r,1.4),f=x.V,e=B.a([new B.ac(0,A.G,k.j(0.25),A.J,26)],f),d=B.q(p,p,A.f,p,p,new B.p(A.aS,p,p,B.o(3),p,p,A.m),p,4,p,p,p,p,p,42),a0=k.j(0.2),a1=B.K(k,A.r,1)
a1=B.q(p,B.at(B.c(m.h(0,l).c,p,p,p,p,p,p,A.pC,p,p,p),p,p,p),A.f,p,p,new B.p(a0,p,a1,p,p,p,A.a6),p,42,p,p,p,p,p,42)
a0=x.p
w=B.E(B.w(B.a([B.c(m.h(0,l).b,p,1,A.a2,p,p,p,A.js,p,p,p),D.hcD],a0),A.B,p,A.e,A.i,0,A.p),1)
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
v=B.q(p,B.at(B.cY(p,B.at(new B.d8(A.dE,A.z,A.f,new B.C(A.hQ,B.c(m.h(0,l).c,p,p,p,p,p,p,A.mY,p,p,p),p),p),p,p,p),p,p,A.b0,new B.p(p,p,q,s,f,new B.a7(A.ax,A.aC,A.w,r,p,p),A.m),A.eM,p,a1*0.58,p,p,p,p,p,a1),p,p,p),A.f,p,p,new B.p(t,p,w,v,p,p,A.m),p,120,p,p,p,p,p,1/0)
i=B.A(B.a([i.$2("1\xd7",1),i.$2("2\xd7",2),i.$2("3\xd7",3),i.$2("4\xd7",4),i.$2("5\xd7",5)],a0),A.l,p,A.e,A.i,0,p,p)
w=B.aI(p,p,p,p,B.V(A.atp,k,p,p,p,30),p,p,p,new C.bNP(n,o),p,p,p,p,p,p)
t=B.acT(a2).bjn(k,A.bz,k.j(0.2),A.c,8)
o=B.A(B.a([w,B.E(B.a_5(B.kU(p,p,p,p,5.2,1,p,n,A.h.D(o.ch,1,5.2)),t),1),B.aI(p,p,p,p,B.V(A.a4G,k,p,p,p,30),p,p,p,new C.bNQ(n,o),p,p,p,p,p,p)],a0),A.l,p,A.e,A.i,0,p,p)
return B.bn(!0,B.q(p,B.w(B.a([d,A.ae,u,A.az,v,A.ae,i,A.at,o,B.A(B.a([B.E(B.c(j<=1?"Normal size":"About "+j+" times the normal size",p,p,p,p,p,p,N.hK,p,p,p),1),B.bG(!1,A6.b09,p,p,!0,p,p,p,new C.bNR(a2),p,B.fu(p,p,k.j(0.25),p,p,p,p,p,p,p,p,A.c,p,p,p,p,p,A.tU,p,p,p,p,p,p,p,p))],a0),A.l,p,A.e,A.i,0,p,p)],a0),A.l,p,A.e,A.P,0,A.p),A.f,p,p,new B.p(p,p,g,h,e,D.cgL,A.m),p,p,p,A.zz,D.bJE,p,p,p),!0,!1,A.ag,!0,!0)},
$S:89}
C.bNU.prototype={
$1(d){var w=this.a
w.l(new C.bNN(this.b,d))
this.c.$1(new C.bNO())
w.a.toString},
$S:6}
C.bNN.prototype={
$0(){return this.a.ch=A.h.D(this.b,1,5.2)},
$S:0}
C.bNO.prototype={
$0(){},
$S:0}
C.bNV.prototype={
$2(d,e){var w=this,v=null,u=Math.abs(w.a.ch-e)<0.05,t=u?w.c.j(0.28):A.c.j(0.06),s=B.o(14),r=u?w.c:A.bz
r=B.K(r,A.r,u?2:1)
return B.E(B.aA(v,B.cY(v,B.at(new B.d8(A.dn,A.z,A.f,B.c(d,v,v,v,v,v,v,B.l(v,v,u?w.c:A.ab,v,v,v,v,v,v,v,v,14,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v),v,v,v),v,v,A.b0,new B.p(t,v,r,s,v,v,A.m),A.hg,v,v,v,A.jl,A.rl,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.bNS(w.b,e),v,v,v,v,v,v,!1,A.a4),1)},
$S:698}
C.bNS.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bNP.prototype={
$0(){return this.a.$1(this.b.ch-0.4)},
$S:0}
C.bNQ.prototype={
$0(){return this.a.$1(this.b.ch+0.4)},
$S:0}
C.bNR.prototype={
$0(){B.a6(this.a,!1).N(null)
return null},
$S:0}
C.bOh.prototype={
$2(d,e){var w
if(d==="short"){G.dI(1800,"",120,0,0.55,"noise")
G.dI(200,"",160,2.2,0.4,"saw")
B.h_()
w=this.a
if(w.c!=null)w.ahB("Short circuit! The power source was joined straight back to itself with nothing to use the power, so it is getting very hot. Put a bulb or another part between the + and the \u2212, or add a fuse.")}if(d==="overload"){G.dI(260,"",220,-0.6,0.35,"saw")
w=this.a
if(w.c!=null)w.ahB("\u26a0 Overloaded! The "+$.r5().h(0,e.b).b+" can only give about "+A.h.a1(w.a.c.Bb(e),2)+" amps but your gadgets are asking for "+A.h.a1(e.cx,2)+" amps. Its volts sag, so gadgets may switch off. Take some gadgets off, or use a bigger battery.")}if(d==="burn"){w=this.a
if(w.c!=null)w.ahB("Burnt out! "+e.ay)
G.dI(140,"",320,0,0.6,"noise")
G.dI(900,"",160,1.5,0.35,"square")}},
$S:z+42}
C.bOi.prototype={
$0(){},
$S:0}
C.bNn.prototype={
$0(){},
$S:0}
C.bOj.prototype={
$1(d){return Math.abs(d.c-this.a)<0.16&&Math.abs(d.d-this.b)<0.1},
$S:z+0}
C.bOg.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.av(e.b,e.d)
o.at=n
w=o.a.c
v=o.d
u=o.y
t=o.z
s=o.x
r=this.b
q=x.p
n=B.a([B.aA(A.c_,new B.dW(B.b5(p,p,p,new C.alR(w,v,u,t,s,r==null?A.jL:r,p),n),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bOa(o),new C.bOb(o),new C.bOc(o),p,p,p,p,p,p,p,p,p,p,new C.bOd(o),p,p,p,!1,A.a4)],q)
if(o.a.c.a.length===0)n.push(D.bhf)
w=o.ay
if(w!=null){v=B.o(14)
u=B.K(A.cY,A.r,1)
n.push(B.ao(p,B.aA(p,B.q(p,B.A(B.a([D.h2r,B.E(B.c(w,p,p,p,p,p,p,D.fUR,p,p,p),1)],q),A.B,p,A.e,A.i,0,p,p),A.f,p,p,new B.p(D.bnm,p,u,v,p,p,A.m),p,p,p,p,A.oa,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bOe(o),p,p,p,p,p,p,!1,A.a4),p,p,10,10,8,p))}if(o.x!=null){o=B.A(B.a([D.bPk,new E.fQ(A.Ae,"Cut wire",new C.bOf(o),A.c3,p)],q),A.l,p,A.e,A.i,0,p,p)
w=B.o(18)
n.push(B.ao(8,B.q(p,o,A.f,p,p,new B.p(F.a_d,p,B.K(A.bz,A.r,1),w,p,p,A.m),p,p,p,p,F.aoD,p,p,p),p,p,12,12,p,p))}else{w=o.e
if(w!=null&&A.d.q(o.a.c.a,w)){w=o.e
w.toString
n.push(B.ao(8,o.crK(w),p,p,10,10,p,p))}}return B.jo(new B.am(A.a0,p,A.b7,A.t,n,p),A.t,p)},
$S:261}
C.bOb.prototype={
$1(d){var w,v,u,t=this.a,s=d.b,r=t.bdZ(s)
if(r!=null){t.l(new C.bO8(t,r,d))
return}w=t.b7r(s)
if(w!=null){t.Q=w
v=w.c
u=t.at
t.as=new B.m(v*u.a,w.d*u.b).aH(0,s)
t.l(new C.bO9(t,w))}},
$S:51}
C.bO8.prototype={
$0(){var w=this.a
w.y=this.b
w.z=this.c.b},
$S:0}
C.bO9.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bOc.prototype={
$1(d){var w=this.a
if(w.y!=null)w.l(new C.bO6(w,d))
else if(w.Q!=null)w.l(new C.bO7(w,d.b.a3(0,w.as)))},
$S:19}
C.bO6.prototype={
$0(){return this.a.z=this.b.b},
$S:0}
C.bO7.prototype={
$0(){var w,v=this.a,u=v.Q
u.toString
w=this.b
u.c=A.h.D(w.a/v.at.a,0.14,0.86)
u=v.Q
u.toString
u.d=A.h.D(w.b/v.at.b,0.08,0.92)},
$S:0}
C.bOa.prototype={
$1(d){var w,v,u,t=this.a
if(t.y!=null&&t.z!=null){w=t.z
w.toString
v=t.bdZ(w)
if(v!=null&&v.a!==t.y.a){w=t.a.c
u=t.y
if(w.aox(u.a,u.b,v.a,v.b)!=null)G.dI(1500,"",40,0,0.22,"square")}}t.Q=t.z=t.y=null
t.ahz()},
$S:37}
C.bOd.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.b7r(u)
if(t!=null){v.l(new C.bO3(v,t))
if(D.mQ.am(0,t.b))v.cCF(t)
w=new B.W(Date.now(),0,!1)
if(v.r===t&&w.bw(v.w).a<38e4){v.l(new C.bO4(v,t))
v.r=null}else{v.r=t
v.w=w}v.a.toString
return}v.l(new C.bO5(v,v.cPZ(u)))},
$S:56}
C.bO3.prototype={
$0(){var w,v=this.a,u=v.d=this.b
v.x=null
v=u.b
if(v==="switch"){w=!u.w
u.w=w
G.dI(w?1700:1100,"",30,0,0.45,"noise")}if(v==="crank"){u.f=Math.min(1,u.f+0.35)
G.dI(200,"",70,0,0.2,"saw")}},
$S:0}
C.bO4.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
C.bO5.prototype={
$0(){var w=this.a
w.x=this.b
w.e=w.d=null},
$S:0}
C.bOe.prototype={
$0(){var w=this.a
return w.l(new C.bO2(w))},
$S:0}
C.bO2.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bOf.prototype={
$0(){var w=this.a
A.d.U(w.a.c.b,w.x)
w.x=null
G.dI(300,"",50,0,0.35,"noise")
w.ahz()},
$S:0}
C.bNo.prototype={
$0(){return this.a.bwA(this.b)},
$S:0}
C.bNK.prototype={
$5$max$min(d,e,f,g,h){var w=null
return B.A(B.a([B.c(d,w,w,w,w,w,w,D.fOI,w,w,w),B.E(B.kU(this.b.d,w,w,w,g,h,w,new C.bNM(this.a,f),A.h.D(e,h,g)),1)],x.p),A.l,w,A.e,A.i,0,w,w)},
$3(d,e,f){return this.$5$max$min(d,e,f,1,0)},
$S:1990}
C.bNM.prototype={
$1(d){var w=this.a
w.l(new C.bNL(this.b,d))
w.a.toString},
$S:6}
C.bNL.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bNJ.prototype={
$2(d,e){var w=null,v=A.c.j(0.06),u=B.o(10)
return B.E(B.q(w,B.w(B.a([B.c(d,w,w,w,w,w,w,A.adI,w,w,w),B.c(e,w,w,w,w,w,w,D.fRE,w,w,w)],x.p),A.l,w,A.e,A.i,0,A.p),A.f,w,w,new B.p(v,w,w,u,w,w,A.m),w,w,w,w,A.vk,w,w,w),1)},
$S:108}
C.bNv.prototype={
$0(){var w=this.a
return w.l(new C.bNu(w))},
$S:0}
C.bNu.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.bNw.prototype={
$0(){var w=this.a
w.a.c.U(0,this.b)
w.e=w.d=null
G.dI(260,"",70,0,0.35,"noise")
w.ahz()},
$S:0}
C.bNx.prototype={
$0(){var w=this.a
return w.l(new C.bNt(w))},
$S:0}
C.bNt.prototype={
$0(){return this.a.e=null},
$S:0}
C.bNB.prototype={
$0(){this.a.l(new C.bNs(this.b,this.c))
G.dI(900,"",40,0,0.3,"noise")},
$S:0}
C.bNs.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.bNC.prototype={
$0(){return this.a.b6M(this.b)},
$S:0}
C.bND.prototype={
$0(){return this.a.a2A(this.b)},
$S:0}
C.bNE.prototype={
$0(){return this.a.a4i(this.b)},
$S:0}
C.bNF.prototype={
$0(){var w=this.a
w.l(new C.bNr(this.b,this.c))
w.a.toString},
$S:0}
C.bNr.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bNG.prototype={
$0(){var w=this.a
w.l(new C.bNq(this.b,this.c))
w.a.toString},
$S:0}
C.bNq.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.as=v===1.5?0:1},
$S:0}
C.bNH.prototype={
$0(){var w=this.a
w.l(new C.bNp(this.b,this.c))
w.a.toString},
$S:0}
C.bNp.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.bNI.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bNy.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bNz.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bNA.prototype={
$1(d){return this.a.f=d},
$S:6}
C.fFP.prototype={
$1(d){return d.aLx("bulb")},
$S:z+2}
C.fFQ.prototype={
$1(d){return d.qC(0,"switch")&&d.aLx("bulb")},
$S:z+2}
C.fFR.prototype={
$1(d){return A.d.aR(d.a,new C.fFC())},
$S:z+2}
C.fFC.prototype={
$1(d){return d.b==="motor"&&d.fx>0.3},
$S:z+0}
C.fFS.prototype={
$1(d){return d.qC(0,"resistor")&&A.d.aR(d.a,new C.fFB())},
$S:z+2}
C.fFB.prototype={
$1(d){return d.b==="led"&&d.fx>0.3&&!d.x},
$S:z+0}
C.fFT.prototype={
$1(d){return!d.qC(0,"battery")&&d.aLx("bulb")},
$S:z+2}
C.fFG.prototype={
$1(d){return A.d.aR(d.a,new C.fFA())},
$S:z+2}
C.fFA.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fFH.prototype={
$1(d){return A.d.aR(d.a,new C.fFz())},
$S:z+2}
C.fFz.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fFI.prototype={
$1(d){return A.d.aR(d.a,new C.fFy())},
$S:z+2}
C.fFy.prototype={
$1(d){return d.b==="battery"&&d.e===1.5&&d.as>0.95},
$S:z+0}
C.fFJ.prototype={
$1(d){var w=d.a
return A.d.aR(w,new C.fFw())&&A.d.aR(w,new C.fFx())&&d.qC(0,"buck")},
$S:z+2}
C.fFw.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fFx.prototype={
$1(d){return d.b==="phone"&&d.fx>0},
$S:z+0}
C.fFK.prototype={
$1(d){var w=d.a
return A.d.aR(w,new C.fFu())&&A.d.aR(w,new C.fFv())},
$S:z+2}
C.fFu.prototype={
$1(d){return d.b==="diode"&&d.fx>0},
$S:z+0}
C.fFv.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fFL.prototype={
$1(d){return A.d.aR(d.a,new C.fFt())},
$S:z+2}
C.fFt.prototype={
$1(d){return d.b==="heater"&&d.fx>0.5},
$S:z+0}
C.e8Y.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
w.a7(0)
w.u(0,v.b)},
$S:0}
C.e96.prototype={
$1(d){var w=this.a.d
return w.aLW(d)&&w.rW(d)},
$S:z+0}
C.e97.prototype={
$1(d){return d.x},
$S:z+0}
C.e98.prototype={
$0(){var w=this,v=w.a
v.x=w.b
v.y=w.c
v.z=w.d},
$S:0}
C.e99.prototype={
$0(){},
$S:0}
C.e8X.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=B.o(22),o=x.p,n=B.a([D.hky,A.at,D.h4j,A.T],o)
for(w=this.a,v=0;v<19;++v){u=D.TU[v]
t=A.c.j(0.06)
s=new B.aO(14,14)
r=new B.ax(A.bz,1,A.r,-1)
n.push(B.aA(q,B.q(q,B.w(B.a([B.c(u.a,q,q,q,q,q,q,A.j_,q,q,q),A.bs,B.c(u.b,q,3,A.a2,q,q,q,D.fVE,q,q,q)],o),A.B,q,A.e,A.i,0,A.p),A.f,q,q,new B.p(t,q,new B.bE(r,r,r,r),new B.bc(s,s,s,s),q,q,A.m),q,q,q,A.cA,A.bg,q,q,q),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.e8W(w,d,u),q,q,q,q,q,q,!1,A.a4))}return B.eG(q,F.nj,new B.C(A.bR,new B.a4(340,q,B.ck(n,q,q,q,q,q,A.ah,!0),q),q),q,q,q,q,q,A.db,q,new B.ba(p,A.a1),q)},
$S:46}
C.e8W.prototype={
$0(){B.a6(this.b,!1).N(null)
var w=this.a
w.l(new C.e8V(w,this.c))
G.dI(800,"",120,-0.5,0.3,"square")},
$S:0}
C.e8V.prototype={
$0(){var w=this.a.d
this.b.C(w)
w.bp2()},
$S:0}
C.e8T.prototype={
$1(d){return new C.XQ(this.a.d,null)},
$S:z+44}
C.e8U.prototype={
$0(){},
$S:0}
C.e95.prototype={
$1(d){return new B.ec(new C.e94(this.a),null)},
$S:20}
C.e94.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.f,j=$.akV(),i=k<11?j[k]:m,h=i==null,g=!h&&l.r.q(0,k),f=g?A.bf:A.aH
k=B.aH(d,m,x.w).w
w=l.r
v=x.p
u=B.a([B.A(B.a([D.hhD,A.aW,B.c(""+w.a+" of 11 done",m,m,m,m,m,m,B.l(m,m,f,m,m,m,m,m,m,m,m,12.5,m,m,A.C,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],v),A.l,m,A.e,A.i,0,m,m),A.N,B.bv(B.o(4),B.jM(A.bz,m,m,5,m,w.a/11,new B.lh(f,x.c)),A.ap),A.ae],v)
if(h)u.push(D.h7G)
else{h=f.j(0.1)
t=B.o(14)
s=B.K(f.j(0.5),A.r,1)
r=g?"\u2705":"\ud83c\udfaf"
r=B.c(r+" Now: "+i.a,m,m,m,m,m,m,Am.M5,m,m,m)
q=B.c(g?"Well done! You did it.":i.b,m,m,m,m,m,m,A0.G1,m,m,m)
p=g?"Next challenge \u25b6":"Skip this one"
u.push(B.q(m,B.w(B.a([r,A.at,q,new B.bK(A.a9,m,m,B.bG(!1,B.c(p,m,m,m,m,m,m,B.l(m,m,f,m,m,m,m,m,m,m,m,m,m,m,A.C,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,!0,m,m,m,new C.e92(l,e),m,m),m)],v),A.B,m,A.e,A.i,0,A.p),A.f,m,m,new B.p(h,m,s,t,m,m,A.m),m,m,m,m,A.bg,m,m,m))}u.push(A.T)
for(o=0;o<11;++o){h=o===l.f?A.c.j(0.09):A.c.j(0.04)
t=new B.aO(12,12)
n=new B.ax(o===l.f?f.j(0.6):A.dA,1,A.r,-1)
if(w.q(0,o))s="\u2705"
else s=o===l.f?"\ud83c\udfaf":"\u2b1c"
s=B.c(s,m,m,m,m,m,m,A.adT,m,m,m)
r=j[o]
q=w.q(0,o)?A.aE:A.c
u.push(B.aA(m,B.q(m,new B.c_(A.aJ,A.e,A.i,A.l,m,A.p,m,0,B.a([s,A.ar,new B.bu(1,A.b9,B.c(r.a,m,m,m,m,m,m,new B.H(!0,q,m,m,m,m,13,A.C,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],v),m),A.f,m,m,new B.p(h,m,new B.bE(n,n,n,n),new B.bc(t,t,t,t),m,m,A.m),m,m,m,A.ey,A.oa,m,m,m),A.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.e93(l,o,e),m,m,m,m,m,m,!1,A.a4))}return B.bn(!0,new B.cO(new B.aZ(0,1/0,0,k.a.b*0.75),B.ck(u,m,m,A.xh,m,m,A.ah,!0),m),!0,!1,A.ag,!0,!0)},
$S:89}
C.e92.prototype={
$0(){var w=this.a
w.l(new C.e90(w))
this.b.$1(new C.e91())
w.GA()},
$S:0}
C.e90.prototype={
$0(){var w=this.a
$.akV()
return w.f=Math.min(11,w.f+1)},
$S:0}
C.e91.prototype={
$0(){},
$S:0}
C.e93.prototype={
$0(){var w=this.a
w.l(new C.e8Z(w,this.b))
this.c.$1(new C.e9_())
w.GA()},
$S:0}
C.e8Z.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e9_.prototype={
$0(){},
$S:0}
C.e9b.prototype={
$0(){return B.a6(this.a,!1).hU()},
$S:0}
C.e9c.prototype={
$0(){var w=0,v=B.j(x.H),u,t=this
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.iO("construction",""),$async$$0)
case 3:if(t.a.c==null){w=1
break}w=4
return B.b(B.a6(t.b,!1).c8(B.e5(new C.e9a(),!1,null,x.H)),$async$$0)
case 4:case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:1}
C.e9a.prototype={
$1(d){B.jc("construction")
return As.icB()},
$S:z+45}
C.e9d.prototype={
$0(){return E.hYL(this.a,"ELECTRONICS LAB",this.b,A.aH)},
$S:0}
C.e9e.prototype={
$0(){var w=this.a
return w.l(w.d.gd7a())},
$S:0}
C.e9f.prototype={
$0(){var w=this.a,v=w.d
w.l(v.gtQ(v))
w.GA()},
$S:0}
C.cQD.prototype={
$2(d,e){var w=null,v=this.a.gaBI().x
v===$&&B.d()
return B.b5(w,w,w,new C.ber(v,w),A.aA)},
$S:54}
C.cQC.prototype={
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
$S:409}
C.hgu.prototype={
$3(d,e,f){return new C.X4(this.a,this.b,null)},
$C:"$3",
$R:3,
$S:z+46}
C.hgv.prototype={
$4(d,e,f,g){var w=x.a
return new B.dd(e,!1,B.iz(A.z,g,null,new B.bi(B.cN(A.cn,e,null),new B.bq(0.85,1,w),w.k("bi<bT.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
C.e4U.prototype={
$0(){var w=this.a
w.e=this.b
w.y=0
w.z=w.gCB()},
$S:0}
C.e4V.prototype={
$0(){var w,v=this.a
v.e=0
w=this.c
v.y=A.n.F(A.n.F(this.b,w)+w,w)
v.z=v.gCB()},
$S:0}
C.e54.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.x=new B.m(v.a/u.a,v.b/u.b)
w.w=w.gCB()},
$S:0}
C.e4T.prototype={
$1(d){return new K.JB(F.TE[this.b],new C.e4S(this.a,d),null)},
$S:z+47}
C.e4S.prototype={
$0(){this.a.a=!0
B.a6(this.b,!1).e3()},
$S:0}
C.e55.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1},
$S:0}
C.e56.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.e4M.prototype={
$2(d,e){var w=null,v=this.a,u=v.f?v.gb4r():w
return B.aA(A.c_,B.b5(w,w,w,v.cr8(this.b),A.hk),A.y,!1,D.hR_,u,w,w,w,new C.e4K(v),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.e4L(v,e),w,w,w,!1,A.a4)},
$S:36}
C.e4L.prototype={
$1(d){var w=this.b
return this.a.cKs(d.b,new B.av(B.aR(1/0,w.a,w.b),B.aR(1/0,w.c,w.d)))},
$S:56}
C.e4K.prototype={
$1(d){var w,v=d.d
if(v==null)v=0
if(Math.abs(v)>120&&this.a.Pi()!=null){w=v<0?1:-1
this.a.aFM(w)}},
$S:37}
C.e52.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.o(14),t=B.K(h?g:A.aS,A.r,1)
return B.aA(w,B.q(w,B.w(B.a([B.V(d,g,w,w,w,20),A.rZ,B.c(e,w,w,w,w,w,w,B.l(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,w,w,A.jl,A.k_,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a4)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:679}
C.e4Z.prototype={
$0(){return this.a.aFM(-1)},
$S:0}
C.e5_.prototype={
$0(){return this.a.aFM(1)},
$S:0}
C.e50.prototype={
$0(){return this.a.L1(null)},
$S:0}
C.e51.prototype={
$0(){return this.a.L1(0)},
$S:0}
C.e57.prototype={
$0(){return B.a6(this.a,!1).hU()},
$S:0}
C.e4Y.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=B.o(t.b-5),q=t.a,p=q.e,o=t.c,n=p==null?q.c6h(o):q.bJ1(o,p),m=x.p
p=B.a([B.p1(new B.mp(n,new B.b9(p,x.aC)),A.q1,B.qk(),A.b0,A.b0,new C.e4W())],m)
n=t.d
if(n){w=A.h.F(q.gCB(),12)<4
v=w?150:96
u=B.o(16)
m=B.a([A.ar],m)
if(w)m.push(D.bP6)
else m.push(A.aW)
m.push(B.q(s,s,A.f,s,s,new B.p(w?A.bf:A.ay,s,s,s,s,s,A.a6),s,9,s,s,s,s,s,9))
m.push(A.ar)
p.push(B.ao(s,B.at(B.cY(s,B.A(m,A.l,s,A.e,A.i,0,s,s),s,s,A.em,new B.p(A.v,s,s,u,s,s,A.m),A.nm,s,28,s,s,s,s,s,v),s,s,s),s,s,0,0,10,s))}o=o.b
if(o===D.By)p.push(B.ao(s,B.at(B.q(s,s,A.f,s,s,A.Np,s,11,s,s,s,s,s,11),s,s,s),s,s,0,0,10,s))
if(o===D.Bz)p.push(B.ao(s,B.q(s,s,A.f,s,s,A.Np,s,9,s,s,s,s,s,9),s,s,s,22,10,s))
if(q.e!=null||n)p.push(B.ao(6,B.aA(s,B.at(B.q(s,s,A.f,s,s,new B.p(A.c.j(0.75),s,s,B.o(3),s,s,A.m),s,5,s,s,s,s,s,120),s,s,s),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.e4X(q),s,s,s,s,s,s,!1,A.a4),s,s,0,0,s,s))
return B.bv(r,new B.am(A.a0,s,A.b7,A.t,p,s),A.ap)},
$S:446}
C.e4W.prototype={
$2(d,e){var w=x.a
return new B.dd(e,!1,B.iz(A.z,d,null,new B.bi(e,new B.bq(0.92,1,w),w.k("bi<bT.T>"))),null)},
$S:399}
C.e4X.prototype={
$0(){return this.a.L1(null)},
$S:0}
C.e53.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,230),q=this.a
q=B.a([B.c(A.a.b_(A.n.v(B.d_(q)),2,"0")+":"+A.a.b_(A.n.v(B.fA(q)),2,"0"),s,s,s,s,s,s,A.uI,s,s,s),A.aW],x.p)
for(w=0;w<4;++w){v=new B.aO(1,1)
q.push(B.q(s,s,A.f,s,s,new B.p(A.c,s,s,new B.bc(v,v,v,v),s,s,A.m),s,4+w*2,s,D.bNC,s,s,s,3))}q.push(A.da)
q.push(D.hbB)
q.push(A.b6)
v=B.K(A.ab,A.r,1)
u=B.o(4)
t=this.b
q.push(B.q(s,new B.bK(A.a5,s,s,B.Cn(A.z,B.q(s,s,A.f,s,s,new B.p(A.bf,s,s,B.o(2),s,s,A.m),s,s,s,A7.Ie,s,s,s,s),s,t/100),s),A.f,s,s,new B.p(s,s,v,u,s,s,A.m),s,12,s,s,s,s,s,26))
q.push(A.px)
q.push(B.c(""+t+"%",s,s,s,s,s,s,D.h22,s,s,s))
return new B.d8(A.dn,A.a5,A.f,new B.a4(r,s,B.A(q,A.l,s,A.e,A.i,0,s,s),s),s)},
$S:254}
C.e4R.prototype={
$0(){return this.a.L1(A.d.c6(F.iA,this.b))},
$S:0}
C.e4P.prototype={
$0(){return this.a.L1(0)},
$S:0}
C.e4Q.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,216),q=B.a([],x.p)
for(w=B.cD(F.iA,0,B.dv(4,"count",x.S),x.gD),v=w.$ti,w=new B.bQ(w,w.gI(0),v.k("bQ<aj.E>")),u=this.a,v=v.k("aj.E");w.A();){t=w.d
q.push(u.azw(t==null?v.a(t):t,50,!1))}return new B.d8(A.dn,A.z,A.f,new B.a4(r,s,B.A(q,A.l,s,A.rM,A.i,0,s,s),s),s)},
$S:254}
C.e4J.prototype={
$0(){return this.a.L1(null)},
$S:0}
C.e4O.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.v.j(0.55),l=this.a,k=l.f,j=k?112:10
if(k){k=l.c
k.toString
k=B.aH(k,A.c0,x.w).w.a.a>700}else k=!1
k=k?250:10
w=x.p
k=B.q(n,B.A(B.a([D.hqA,A.ar,B.E(B.c(this.b?"Navigation   Media   Climate":"File   Edit   View   Window   Help",n,1,A.f6,n,n,n,A.Mk,n,n,n),1),B.c(A.a.b_(A.n.v(B.d_(new B.W(Date.now(),0,!1))),2,"0")+":"+A.a.b_(A.n.v(B.fA(new B.W(Date.now(),0,!1))),2,"0"),n,n,n,n,n,n,A.qG,n,n,n)],w),A.l,n,A.e,A.i,0,n,n),A.f,m,n,n,n,24,n,n,new B.Q(j,0,k,0),n,n,n)
j=B.a([B.b5(n,n,n,new C.bBr(l.gCB(),this.c.d,n),A.aA)],w)
if(l.e!=null){if(l.f){m=l.c
m.toString
m=B.aH(m,A.dM,x.w).w.r.b+52}else m=12
v=B.o(10)
u=B.K(A.aS,A.r,1)
t=B.o(10)
s=B.aA(n,B.q(n,n,A.f,n,n,A.ahj,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.e4N(l),n,n,n,n,n,n,!1,A.a4)
r=B.q(n,n,A.f,n,n,A.ZF,n,12,n,n,n,n,n,12)
q=B.aA(n,B.q(n,n,A.f,n,n,D.bcj,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,l.gbes(),n,n,n,n,n,n,!1,A.a4)
p=l.e
p.toString
p=B.a([s,A.dU,r,A.dU,q,A.ar,B.E(B.c(F.iA[p].a,n,1,A.a2,n,n,n,A.Xu,n,n,n),1)],w)
if(l.Pi()!=null)s=!l.f||!l.r
else s=!1
if(s)p.push(l.b1j(19))
s=B.q(n,B.A(p,A.l,n,A.e,A.i,0,n,n),A.f,A.cu,n,n,n,26,n,n,A.fF,n,n,n)
r=l.e
r.toString
j.push(B.bS(0,new B.C(new B.Q(26,m,26,58),B.q(n,B.bv(t,B.w(B.a([s,B.E(l.aSz(r),1)],w),A.l,n,A.e,A.i,0,A.p),A.ap),A.f,n,n,new B.p(A.v,n,u,v,D.dHu,n,A.m),n,n,n,n,n,n,n,n),n),0,0,0))}m=A.c.j(0.16)
v=B.o(18)
u=B.K(A.aS,A.r,1)
t=B.a([],w)
for(o=0;o<8;++o)t.push(new B.C(A.jl,l.azw(F.iA[o],34,!1),n))
j.push(B.ao(8,B.at(B.q(n,B.A(t,A.l,n,A.e,A.P,0,n,n),A.f,n,n,new B.p(m,n,u,v,n,n,A.m),n,n,n,n,A.lG,n,n,n),n,n,n),n,n,0,0,n,n))
return B.q(n,B.w(B.a([k,B.E(new B.am(A.a0,n,A.b7,A.t,j,n),1)],w),A.l,n,A.e,A.i,0,A.p),A.f,A4.a0R,n,n,n,n,n,n,n,n,n,n)},
$S:84}
C.e4N.prototype={
$0(){return this.a.L1(null)},
$S:0}
C.fGj.prototype={
$0(){return D.eB6},
$S:z+48}
C.fGk.prototype={
$0(){return D.e7W},
$S:z+49}
C.fGl.prototype={
$0(){return D.e0h},
$S:z+50}
C.fGm.prototype={
$0(){return D.e7j},
$S:z+51}
C.fGn.prototype={
$0(){return D.ecO},
$S:z+52}
C.fGo.prototype={
$0(){return D.ewT},
$S:z+53}
C.fGp.prototype={
$0(){return D.ez2},
$S:z+54}
C.fGq.prototype={
$0(){return D.ebR},
$S:z+36}
C.crB.prototype={
$0(){return B.a6(this.a,!1).hU()},
$S:0}
C.crC.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=(e.b-14)/2,i=x.p,h=B.a([],i)
for(w=$.i1E(),v=j*0.95,u=x.O,t=x.V,s=0;s<8;++s){r=w[s]
q=new B.aO(26,26)
p=r.e
o=B.a([r.d,p],u)
p=B.a([new B.ac(0,A.G,p.j(0.4),A.dw,16)],t)
n=B.c(r.c,k,k,k,k,k,k,A.M3,k,k,k)
m=B.c(r.a,k,k,k,k,k,k,D.h_L,k,k,k)
l=A.c.j(0.85)
h.push(B.aA(k,B.q(k,new B.am(A.a0,k,A.ac,A.t,B.a([new B.cS(k,-6,-6,k,k,k,n,k),new B.bK(A.lu,k,k,B.w(B.a([m,A.cR,B.c(r.b,k,k,k,k,k,k,new B.H(!0,l,k,k,k,k,12,A.a7,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],i),A.B,k,A.e,A.P,0,A.p),k)],i),k),A.f,k,k,new B.p(k,k,k,new B.bc(q,q,q,q),p,new B.a7(A.ax,A.aC,A.w,o,k,k),A.m),k,v,k,k,A.bE,k,k,j),A.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.crA(d,r),k,k,k,k,k,k,!1,A.a4))}return B.bV(A.bF,h,A.bp,k,14,14)},
$S:180}
C.crA.prototype={
$0(){return B.a6(this.a,!1).c8(B.e5(new C.crz(this.b),!1,null,x.H))},
$S:0}
C.crz.prototype={
$1(d){return this.a.f.$0()},
$S:42}
C.f5U.prototype={
$0(){var w=this.a
return w.w=w.d[w.baU(w.f)]},
$S:0}
C.f5Q.prototype={
$0(){var w=this.a
w.w=""
w.r=9+A.cX.ai()*7},
$S:0}
C.f5P.prototype={
$0(){var w=this.a
w.d.push(this.b)
w.e.bM(0,A.ck)
w.w=""},
$S:0}
C.f5S.prototype={
$0(){var w=this.a
return w.l(new C.f5R(w,this.b))},
$S:0}
C.f5R.prototype={
$0(){var w=this.a.d
if(w.length>2)A.d.cO(w,this.b)},
$S:0}
C.f5T.prototype={
$1(d){return this.a.b54(0)},
$S:2}
C.ecG.prototype={
$0(){return C.Kp("bell",B.a([0,5,9,12],x.t),1500,0.6)},
$S:0}
C.ecH.prototype={
$0(){},
$S:0}
C.ecB.prototype={
$0(){var w=this.a,v=this.b
w.d=v
w.e=v*60
w.f=!1},
$S:0}
C.ecD.prototype={
$0(){return this.a.b56(this.b)},
$S:0}
C.ecE.prototype={
$0(){var w=this.a
return w.l(new C.ecC(w))},
$S:0}
C.ecC.prototype={
$0(){var w=this.a
if(w.e<=0)w.e=w.d*60
w.f=!w.f},
$S:0}
C.ecF.prototype={
$0(){var w=this.a
return w.b56(w.d)},
$S:0}
C.dXd.prototype={
$2(d,e){return d+e},
$S:81}
C.dXe.prototype={
$0(){},
$S:0}
C.dX8.prototype={
$2(d,e){return d+e},
$S:81}
C.dXb.prototype={
$0(){var w=this.a
return w.l(new C.dXa(w,this.b))},
$S:0}
C.dXa.prototype={
$0(){var w=this.a
w.d=this.b
w.f=0
w.r=-1},
$S:0}
C.dXc.prototype={
$0(){var w=this.a
return w.l(new C.dX9(w))},
$S:0}
C.dX9.prototype={
$0(){var w=this.a
w.e=!w.e
w.f=0
w.r=-1
w.w=0},
$S:0}
C.e8s.prototype={
$0(){return E.v3(this.b,this.a.d,"drawing")},
$S:0}
C.e8t.prototype={
$1(d){var w=this.a
return w.l(new C.e8r(w,d))},
$S:51}
C.e8r.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aMB(u,v,t))},
$S:0}
C.e8u.prototype={
$1(d){var w=this.a
return w.l(new C.e8q(w,d))},
$S:19}
C.e8q.prototype={
$0(){return A.d.gal(this.a.e).c.push(this.b.b)},
$S:0}
C.e8v.prototype={
$1(d){var w=this.a
return w.l(new C.e8p(w,d))},
$S:24}
C.e8p.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aMB(u,v,t))},
$S:0}
C.e8w.prototype={
$0(){var w=this.a
return w.l(new C.e8o(w,this.b))},
$S:0}
C.e8o.prototype={
$0(){var w=this.a
w.f=this.b
w.w=!1},
$S:0}
C.e8x.prototype={
$1(d){var w=this.a
return w.l(new C.e8n(w,d))},
$S:6}
C.e8n.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.e8y.prototype={
$0(){var w=this.a
return w.l(new C.e8m(w))},
$S:0}
C.e8m.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.e8z.prototype={
$0(){var w=this.a
return w.l(new C.e8l(w))},
$S:0}
C.e8l.prototype={
$0(){var w=this.a.e
if(w.length!==0)w.pop()},
$S:0}
C.e8A.prototype={
$0(){var w=this.a
return w.l(A.d.gtQ(w.e))},
$S:0}
C.e8B.prototype={
$0(){var w=this.a
return w.l(new C.e8k(w))},
$S:0}
C.e8k.prototype={
$0(){var w=this.a
w.x=D.aDP[A.n.F(A.d.c6(D.aDP,w.x)+1,4)]},
$S:0}
C.eAD.prototype={
$0(){return this.a.f.K(0,this.b)},
$S:0}
C.eAE.prototype={
$0(){var w,v,u=this.a
if(u.c==null)return
w=x.t
C.Kp("bell",B.a([0,4,7],w),500,0.45)
u.l(new C.eAC(u,this.b,this.c))
v=u.r.a
u=u.e
u===$&&B.d()
if(v===u.length)C.Kp("bell",B.a([0,4,7,12,16],w),1500,0.6)},
$S:12}
C.eAC.prototype={
$0(){var w=this.a
w.r.u(0,B.a([this.b,this.c],x.t))
w.f.a7(0)},
$S:0}
C.eAF.prototype={
$0(){var w=this.a
if(w.c==null)return
w.l(new C.eAB(w))},
$S:12}
C.eAB.prototype={
$0(){var w=this.a
w.f.a7(0)
w.x=!1},
$S:0}
C.eAJ.prototype={
$2(d,e){var w=null,v=this.a,u=v.f.q(0,e)||v.r.q(0,e)?1:0
return B.aA(w,B.l7(new C.eAH(v,e),w,A.b0,A.q1,w,w,new B.bq(0,u,x.a),x.i),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.eAI(v,e),w,w,w,w,w,w,!1,A.a4)},
$S:82}
C.eAI.prototype={
$0(){return this.a.ciF(this.b)},
$S:0}
C.eAH.prototype={
$3(d,e,f){var w,v,u,t,s,r,q=this,p=null,o=e>0.5,n=B.dA(),m=n.a
m.$flags&2&&B.ak(m)
m[11]=0.001
n.fR(3.141592653589793*e)
m=B.o(16)
w=o?p:D.cfU
if(o)v=q.a.r.q(0,q.b)?A.bf.j(0.25):A.c.j(0.12)
else v=p
u=q.a
t=q.b
s=B.K(u.r.q(0,t)?A.bf:A.aS,A.r,1)
if(o){r=B.dA()
r.fR(3.141592653589793)
u=u.e
u===$&&B.d()
r=B.fK(A.z,B.c(u[t],p,p,p,p,p,p,H.adX,p,p,p),p,r,!0)
u=r}else u=D.hja
return B.fK(A.z,B.q(A.z,u,A.f,p,p,new B.p(v,p,s,m,p,w,A.m),p,p,p,p,p,p,p,p),p,n,!0)},
$S:110}
C.eAK.prototype={
$0(){var w=this.a
return w.l(new C.eAG(w,this.b))},
$S:0}
C.eAG.prototype={
$0(){var w=this.a
w.d=this.b.a
w.awR()},
$S:0}
C.eAL.prototype={
$0(){var w=this.a
return w.l(w.gbS2())},
$S:0}
C.eNL.prototype={
$0(){var w=this.a
w.r=!0
w.y="Watch\u2026"},
$S:0}
C.eNM.prototype={
$0(){var w=this.a
w.r=!1
w.y="Your turn!"},
$S:0}
C.eNJ.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.eNK.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.eNI(w))},
$S:12}
C.eNI.prototype={
$0(){return this.a.f=-1},
$S:0}
C.eNN.prototype={
$0(){var w,v,u=this.a
u.w=!1
w=u.x
v=u.d.length-1
u.x=Math.max(w,v)
u.y="Oops! You got "+v+". Press Start to try again."},
$S:0}
C.eNO.prototype={
$0(){var w=this.a
return w.y="Great! "+w.d.length+" in a row"},
$S:0}
C.eNP.prototype={
$0(){var w=this.a
if(w.c!=null&&w.w)w.b55()},
$S:12}
C.eNQ.prototype={
$0(){return this.a.ciL(this.b)},
$S:0}
C.f1f.prototype={
$1(d){return B.v(d.h(0,1))+","},
$S:59}
C.f1o.prototype={
$3$big(d,e,f){var w=null,v=B.E(B.c(d,w,1,A.a2,w,w,w,B.l(w,w,A.aR,w,w,w,w,w,w,w,w,f?16:14,w,w,A.O,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
return new B.C(A.k_,B.A(B.a([v,A.aa,new B.cZ(1,A.c6,new B.d8(A.dn,A.z,A.f,B.c(e,w,w,w,w,w,w,B.l(w,w,A.c,w,w,w,w,w,w,w,w,f?30:18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w),w)],x.p),A.l,w,A.e,A.i,0,w,w),w)},
$2(d,e){return this.$3$big(d,e,!1)},
$S:1991}
C.f1k.prototype={
$1(d){return this.a.l(new C.f1j())},
$S:2}
C.f1j.prototype={
$0(){},
$S:0}
C.f1l.prototype={
$0(){var w=this.a
return w.l(new C.f1i(w,this.b))},
$S:0}
C.f1i.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.f1m.prototype={
$1(d){var w=this.a
return w.l(new C.f1h(w,d))},
$S:6}
C.f1h.prototype={
$0(){return this.a.f=A.h.S(this.b)},
$S:0}
C.f1n.prototype={
$0(){var w=this.a
return w.l(new C.f1g(w))},
$S:0}
C.f1g.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.ezi.prototype={
$0(){},
$S:0}
C.ezj.prototype={
$0(){},
$S:0}
C.ezb.prototype={
$0(){var w=this.a
return w.l(new C.eza(w))},
$S:0}
C.eza.prototype={
$0(){var w=this.a,v=w.f.length,u=w.e
if(v!==u)w.f=B.c4(u,1,!1,x.S)
w.r=0.9
E.YF("hat",0,0.6)},
$S:0}
C.ezc.prototype={
$0(){var w=this.a
return w.l(new C.ez9(w))},
$S:0}
C.ez9.prototype={
$0(){this.a.y=1.1
E.mT("bell",36,200,0.4)},
$S:0}
C.ezd.prototype={
$0(){var w=this.a
return w.l(new C.ez8(w))},
$S:0}
C.ez8.prototype={
$0(){var w=this.a,v=w.z,u=w.Q,t=Math.min(v,u)
u=t+w.at.aw(Math.max(v,u)-t+1)
w.as=u
E.mT("bell",12+A.n.F(u,12),500,0.5)},
$S:0}
C.eze.prototype={
$0(){var w=this.a
return w.l(new C.ez7(w,this.b))},
$S:0}
C.ez7.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.ezf.prototype={
$1(d){var w=this.a
return w.l(new C.ez6(w,d))},
$S:6}
C.ez6.prototype={
$0(){var w,v,u,t=this.a,s=t.e=A.h.S(this.b),r=J.e4(s,x.S)
for(w=t.f,v=w.length,u=0;u<s;++u)r[u]=v>u?w[u]:1
t.f=r},
$S:0}
C.ezg.prototype={
$1(d){var w=this.a
return w.l(new C.ez5(w,d))},
$S:6}
C.ez5.prototype={
$0(){return this.a.z=A.h.S(this.b)},
$S:0}
C.ezh.prototype={
$1(d){var w=this.a
return w.l(new C.ez4(w,d))},
$S:6}
C.ez4.prototype={
$0(){return this.a.Q=A.h.S(this.b)},
$S:0}
C.crx.prototype={
$0(){var w=this
return E.mT(w.a,w.b,w.c,w.d)},
$S:1};(function aliases(){var w=C.aQH.prototype
w.bDV=w.t
w=C.aPL.prototype
w.bCX=w.t
w=C.aPM.prototype
w.bCY=w.t
w=C.aPQ.prototype
w.bD1=w.t
w=C.aRx.prototype
w.bES=w.t
w=C.aQF.prototype
w.bDT=w.t
w=C.aBD.prototype
w.bzW=w.t
w=C.aBE.prototype
w.bzX=w.t
w=C.aOc.prototype
w.bBk=w.t
w=C.aQ0.prototype
w.bDc=w.t
w=C.aPN.prototype
w.bCZ=w.t
w=C.aQ7.prototype
w.bDk=w.t
w=C.aQy.prototype
w.bDM=w.t
w=C.aR0.prototype
w.bEe=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._static_0,u=a._instance_1u,t=a._instance_1i,s=a._instance_0i,r=a.installInstanceTearOff
w(C.aIx.prototype,"gaB2","cdI",1)
v(C,"iKW","caY",3)
var q
u(q=C.aGY.prototype,"gcnb","cnc",22)
w(q,"gcei","b3v",1)
w(C.aH_.prototype,"gcg2","cg3",1)
t(C.aHf.prototype,"gcga","cgb",39)
w(q=C.aLJ.prototype,"gcHo","cHp",1)
w(q,"gcgc","a1l",1)
w(q,"gcrU","crV",1)
w(q,"gcg8","a1k",3)
w(q,"gcg9","ahp",3)
w(q=C.aIw.prototype,"gbP6","acB",3)
w(q,"gcra","b7h",1)
w(q,"gcv4","akb",3)
s(q,"gcge","ahq",3)
s(q=C.a78.prototype,"gtQ","a7",1)
u(q,"gd4K","arm",0)
u(q,"gd10","NI",0)
w(q,"gd7a","bp2",1)
r(C.alR.prototype,"gcgB",0,5,null,["$5"],["lQ"],41,0,0)
w(q=C.aHt.prototype,"gcgC","cgD",1)
w(q,"gcxZ","akx",3)
w(q,"gcnt","aiO",3)
w(q,"gcFl","alH",3)
w(q=C.aHj.prototype,"gc8J","afv",3)
w(q,"gbes","cM0",1)
w(q,"gb4r","cgH",1)
w(q=C.aJ2.prototype,"gciG","ciH",1)
s(q,"gciE","b54",1)
w(C.aIi.prototype,"gbS2","awR",1)
s(C.aIG.prototype,"gciI","ciJ",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(B.aG,[C.an6,C.Hy,C.vU,C.aX5,C.a60,C.bfz,C.caZ,C.z7,C.DB,C.o8,C.bgl,C.BA,C.byU,C.qV,C.rF,C.DF,C.a0Q,C.ahD,C.a3a,C.DQ,C.aer,C.aeJ,C.agH,C.Hj,C.er,C.um,C.ad5,C.aed,C.a78,C.nm,C.bgm,C.ha,C.mx,C.bAd,C.aMB])
u(B.hu,[C.fYK,C.fMA,C.fUI,C.fUJ,C.fYH,C.fYI,C.esm,C.esF,C.eIa,C.eHI,C.eHJ,C.eHK,C.eHL,C.eHM,C.eHN,C.eHO,C.eHP,C.eHG,C.eHH,C.eHF,C.eI5,C.eI6,C.eI7,C.dWK,C.dWM,C.dWP,C.dX_,C.cb_,C.cb0,C.fFD,C.fFE,C.fFF,C.fFM,C.fFN,C.fFO,C.dYN,C.dYu,C.dYO,C.dYp,C.dYk,C.dYm,C.dYs,C.dYF,C.dYD,C.dYE,C.dYC,C.dYz,C.dYB,C.fkJ,C.fki,C.fkj,C.fkq,C.fkx,C.fkG,C.fkf,C.dxN,C.dxO,C.dxK,C.dxL,C.dxM,C.dxP,C.dxQ,C.dxR,C.dxS,C.dxT,C.dxU,C.dxV,C.dxW,C.dxX,C.eH6,C.eH7,C.eH8,C.eH9,C.eH4,C.eH5,C.eHB,C.eHd,C.eHf,C.eH_,C.eHx,C.eHv,C.eHw,C.eHu,C.eHt,C.eH1,C.bU1,C.bUc,C.bU7,C.bUd,C.bUf,C.bU2,C.bU0,C.bUk,C.bU8,C.bUb,C.bUa,C.bU9,C.bOl,C.hbf,C.hbi,C.hbg,C.bO0,C.bNW,C.bNU,C.bOj,C.bOb,C.bOc,C.bOa,C.bOd,C.bNK,C.bNM,C.bNI,C.bNy,C.bNz,C.bNA,C.fFP,C.fFQ,C.fFR,C.fFC,C.fFS,C.fFB,C.fFT,C.fFG,C.fFA,C.fFH,C.fFz,C.fFI,C.fFy,C.fFJ,C.fFw,C.fFx,C.fFK,C.fFu,C.fFv,C.fFL,C.fFt,C.e96,C.e97,C.e8X,C.e8T,C.e95,C.e9a,C.cQC,C.hgu,C.hgv,C.e4T,C.e4L,C.e4K,C.e52,C.crz,C.f5T,C.e8t,C.e8u,C.e8v,C.e8x,C.eAH,C.f1f,C.f1o,C.f1k,C.f1m,C.ezf,C.ezg,C.ezh])
u(B.j2,[C.fYJ,C.esr,C.esp,C.eHR,C.eI3,C.dYl,C.dYI,C.e3O,C.fkM,C.fkN,C.fkp,C.fkC,C.fkD,C.fky,C.fkE,C.fke,C.eH2,C.eH3,C.eHA,C.eHs,C.eHh,C.bUe,C.bUg,C.bUi,C.bU3,C.bU5,C.bOm,C.bOk,C.cyL,C.hbh,C.bNT,C.bNV,C.bOh,C.bOg,C.bNJ,C.e94,C.cQD,C.e4M,C.e4Y,C.e4W,C.e53,C.e4Q,C.e4O,C.crC,C.dXd,C.dX8,C.eAJ])
u(B.af,[C.XQ,C.Ye,C.WD,C.WK,C.P4,C.aLI,C.Yd,C.alP,C.Xl,C.aBi,C.X4,C.YM,C.Xt,C.WE,C.Xk,C.Y7,C.Yj,C.YD,C.Y6])
u(B.ai,[C.bpS,C.aQH,C.aPL,C.aPQ,C.aHf,C.aRx,C.aQF,C.aBD,C.bDq,C.aOc,C.aQ0,C.aR0,C.aQ7,C.aPN,C.bpi,C.aIi,C.aIG,C.bqA,C.aQy])
u(B.j1,[C.esk,C.esl,C.esx,C.esy,C.est,C.ess,C.esu,C.esq,C.esv,C.eso,C.esw,C.esn,C.esB,C.esA,C.esC,C.esz,C.esD,C.esE,C.esG,C.eI9,C.eIb,C.eIc,C.eHT,C.eHS,C.eHQ,C.eHZ,C.eI_,C.eHW,C.eI0,C.eHV,C.eI1,C.eI2,C.eHU,C.eI4,C.eHY,C.eI8,C.eHX,C.dX6,C.dX5,C.dWH,C.dWI,C.dWJ,C.dX7,C.dWL,C.dWN,C.dWO,C.dWQ,C.dWE,C.dWF,C.dWG,C.dWX,C.dWY,C.dWZ,C.dWW,C.dX0,C.dWV,C.dX1,C.dWU,C.dX2,C.dWT,C.dX3,C.dWS,C.dX4,C.dWR,C.dYr,C.dYq,C.dYv,C.dYn,C.dYo,C.dYw,C.dYx,C.dYy,C.dYt,C.dYj,C.dYH,C.dYG,C.dYJ,C.dYK,C.dYL,C.dYA,C.dYM,C.d0z,C.e3M,C.e3L,C.e3N,C.fG3,C.fG4,C.fG5,C.fG6,C.fG7,C.fG8,C.fG9,C.fGa,C.fGb,C.fkL,C.fkK,C.fks,C.fkr,C.fkh,C.fkg,C.fkk,C.fkn,C.fkm,C.fko,C.fkl,C.fkA,C.fkz,C.fkB,C.fkt,C.fkF,C.fkw,C.fkH,C.fkv,C.fkI,C.fku,C.eHb,C.eH0,C.eHa,C.eGX,C.eHc,C.eHe,C.eGY,C.eGZ,C.eHz,C.eHy,C.eHp,C.eHq,C.eHr,C.eHl,C.eHm,C.eHk,C.eHn,C.eHj,C.eHo,C.eHi,C.eHg,C.dxJ,C.bUh,C.bUj,C.bU4,C.bU6,C.bNY,C.bNZ,C.bNX,C.bO_,C.bO1,C.bNN,C.bNO,C.bNS,C.bNP,C.bNQ,C.bNR,C.bOi,C.bNn,C.bO8,C.bO9,C.bO6,C.bO7,C.bO3,C.bO4,C.bO5,C.bOe,C.bO2,C.bOf,C.bNo,C.bNL,C.bNv,C.bNu,C.bNw,C.bNx,C.bNt,C.bNB,C.bNs,C.bNC,C.bND,C.bNE,C.bNF,C.bNr,C.bNG,C.bNq,C.bNH,C.bNp,C.e8Y,C.e98,C.e99,C.e8W,C.e8V,C.e8U,C.e92,C.e90,C.e91,C.e93,C.e8Z,C.e9_,C.e9b,C.e9c,C.e9d,C.e9e,C.e9f,C.e4U,C.e4V,C.e54,C.e4S,C.e55,C.e56,C.e4Z,C.e5_,C.e50,C.e51,C.e57,C.e4X,C.e4R,C.e4P,C.e4J,C.e4N,C.fGj,C.fGk,C.fGl,C.fGm,C.fGn,C.fGo,C.fGp,C.fGq,C.crB,C.crA,C.f5U,C.f5Q,C.f5P,C.f5S,C.f5R,C.ecG,C.ecH,C.ecB,C.ecD,C.ecE,C.ecC,C.ecF,C.dXe,C.dXb,C.dXa,C.dXc,C.dX9,C.e8s,C.e8r,C.e8q,C.e8p,C.e8w,C.e8o,C.e8n,C.e8y,C.e8m,C.e8z,C.e8l,C.e8A,C.e8B,C.e8k,C.eAD,C.eAE,C.eAC,C.eAF,C.eAB,C.eAI,C.eAK,C.eAG,C.eAL,C.eNL,C.eNM,C.eNJ,C.eNK,C.eNI,C.eNN,C.eNO,C.eNP,C.eNQ,C.f1j,C.f1l,C.f1i,C.f1h,C.f1n,C.f1g,C.ezi,C.ezj,C.ezb,C.eza,C.ezc,C.ez9,C.ezd,C.ez8,C.eze,C.ez7,C.ez6,C.ez5,C.ez4,C.crx])
t(C.bDF,C.aQH)
t(C.aIx,C.bDF)
u(B.mm,[C.bmI,C.bgD,C.byf,C.bfh,C.bwR,C.bwf,C.bfW,C.bwh,C.bAn,C.bmG,C.alR,C.ber,C.bBr,C.ahw,C.bBE,C.bwg,C.brm])
t(C.aPM,C.aPL)
t(C.aGY,C.aPM)
t(C.bDn,C.aPQ)
t(C.aH_,C.bDn)
u(B.lp,[C.LX,C.a2Y,C.KU])
u(B.aw,[C.bxf,C.ahQ,C.agD,C.S7,C.bxN,C.ab4,C.biM])
t(C.aLJ,C.aRx)
t(C.bmF,B.p3)
t(C.aIw,C.aQF)
t(C.aBE,C.aBD)
t(C.alQ,C.aBE)
t(C.aHt,C.bDq)
t(C.bes,C.aOc)
t(C.aHj,C.aQ0)
t(C.bDM,C.aR0)
t(C.aJ2,C.bDM)
t(C.bDs,C.aQ7)
t(C.bpr,C.bDs)
t(C.bDm,C.aPN)
t(C.bp_,C.bDm)
t(C.bDC,C.aQy)
t(C.bq3,C.bDC)
w(C.aQH,B.cm)
w(C.bDF,E.o4)
w(C.aPL,B.cm)
w(C.aPM,E.o4)
w(C.aPQ,B.cm)
w(C.bDn,E.o4)
w(C.aRx,B.f_)
w(C.aQF,B.cm)
w(C.aBD,B.cm)
w(C.aBE,E.o4)
w(C.aOc,B.cm)
v(C.bDq,B.ez)
w(C.aQ0,B.cm)
w(C.aPN,B.cm)
w(C.bDm,E.o4)
w(C.aQ7,B.cm)
w(C.bDs,E.o4)
w(C.aQy,B.cm)
w(C.bDC,E.o4)
w(C.aR0,B.cm)
w(C.bDM,E.o4)})()
B.jk(b.typeUniverse,JSON.parse('{"XQ":{"af":[],"x":[]},"bpS":{"ai":["XQ"]},"Ye":{"af":[],"x":[]},"aIx":{"ai":["Ye"]},"bmI":{"aC":[]},"WD":{"af":[],"x":[]},"aGY":{"ai":["WD"]},"WK":{"af":[],"x":[]},"aH_":{"ai":["WK"]},"bgD":{"aC":[]},"ahQ":{"aw":[],"x":[]},"agD":{"aw":[],"x":[]},"aLI":{"af":[],"x":[]},"P4":{"af":[],"x":[]},"aHf":{"ai":["P4"]},"bxf":{"aw":[],"x":[]},"S7":{"aw":[],"x":[]},"byf":{"aC":[]},"bxN":{"aw":[],"x":[]},"bfh":{"aC":[]},"aLJ":{"ai":["aLI"]},"bwR":{"aC":[]},"bwf":{"aC":[]},"bfW":{"aC":[]},"bwh":{"aC":[]},"bAn":{"aC":[]},"Yd":{"af":[],"x":[]},"bmF":{"aC":[]},"aIw":{"ai":["Yd"]},"bmG":{"aC":[]},"alR":{"aC":[]},"alP":{"af":[],"x":[]},"alQ":{"ai":["alP"]},"Xl":{"af":[],"x":[]},"aBi":{"af":[],"x":[]},"aHt":{"ai":["Xl"],"ez":[]},"bes":{"ai":["aBi"]},"ber":{"aC":[]},"X4":{"af":[],"x":[]},"aHj":{"ai":["X4"]},"bBr":{"aC":[]},"ahw":{"aC":[]},"ab4":{"aw":[],"x":[]},"YM":{"af":[],"x":[]},"Xt":{"af":[],"x":[]},"WE":{"af":[],"x":[]},"Xk":{"af":[],"x":[]},"Y7":{"af":[],"x":[]},"Yj":{"af":[],"x":[]},"YD":{"af":[],"x":[]},"Y6":{"af":[],"x":[]},"aJ2":{"ai":["YM"]},"bBE":{"aC":[]},"bpr":{"ai":["Xt"]},"bwg":{"aC":[]},"bp_":{"ai":["WE"]},"bpi":{"ai":["Xk"]},"brm":{"aC":[]},"aIi":{"ai":["Y7"]},"aIG":{"ai":["Yj"]},"bqA":{"ai":["YD"]},"bq3":{"ai":["Y6"]},"biM":{"aw":[],"x":[]}}'))
var y={d:'Honest note: no machine can make energy from nothing. A "free energy" or never-stopping machine does not exist, because energy can only be changed from one kind to another. But you CAN make electricity without a battery by catching energy that is already around you: sunlight, wind, moving water, or your own muscles. That is what this design does.',f:"free energy|free electric|perpetual|forever|infinite|unlimited|over.?unity|never.?(stop|end|run out)|no fuel|magnet motor"}
var x=(function rtii(){var w=B.as
return{c:w("lh<u?>"),G:w("u"),J:w("bl<n,F>"),Q:w("dc<n>"),Z:w("a_"),I:w("vr"),M:w("N<dm>"),l:w("N<a5W>"),h:w("N<a60>"),V:w("N<ac>"),O:w("N<u>"),F:w("N<W>"),D:w("N<az<aG>>"),x:w("N<a_>"),E:w("N<ah<n>>"),b:w("N<ah<F>>"),U:w("N<ah<G?>>"),B:w("N<a9<n,aG>>"),g:w("N<m>"),bz:w("N<um>"),v:w("N<h7>"),eZ:w("N<+(n,n)>"),fT:w("N<+(F,x)>"),L:w("N<+(G,n)>"),u:w("N<+(G,G)>"),r:w("N<+(n,n,a_)>"),e:w("N<+(n,F,F,G)>"),o:w("N<+(n,G,n,G)>"),d:w("N<+(n,n,F,F,a9<n,F>)>"),_:w("N<vU>"),fQ:w("N<ad5>"),s:w("N<n>"),cF:w("N<au>"),X:w("N<L9>"),p:w("N<x>"),bL:w("N<aed>"),fH:w("N<ln>"),a_:w("N<aer>"),cB:w("N<o8>"),ba:w("N<aeJ>"),eW:w("N<DF>"),fY:w("N<a0Q>"),ac:w("N<agH>"),cd:w("N<DQ>"),fr:w("N<ahD>"),e4:w("N<a3a>"),au:w("N<aMB>"),f7:w("N<P>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),fs:w("N<um?>"),bN:w("N<G?>"),gJ:w("cB<alQ>"),A:w("cB<ai<af>>"),bF:w("ah<u>"),gl:w("ah<W>"),ew:w("ah<aG>"),j:w("ah<@>"),P:w("a9<n,@>"),f:w("a9<@,@>"),bd:w("O<er,n>"),fR:w("O<+(F,x),x>"),w:w("it"),gA:w("vv"),gD:w("wT"),k:w("cs"),K:w("aG"),Y:w("um"),C:w("er"),N:w("n"),bO:w("au"),a:w("bq<F>"),W:w("b9<n>"),aC:w("b9<G?>"),dg:w("eh<rF>"),m:w("bfz"),a2:w("DB"),f3:w("rF"),es:w("Hj"),q:w("l8"),y:w("P"),i:w("F"),z:w("@"),S:w("G"),R:w("ah<@>?"),cK:w("aG?"),T:w("n?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b70=new B.dm(0,0.1)
D.b8Y=new C.aX5(0,0,0)
D.Nh=new C.aX5(0,0.5,0)
D.b9z=new B.ax(A.bf,1,A.r,-1)
D.bb4=new B.aZ(16,1/0,16,1/0)
D.bbe=new B.aZ(0,1/0,0,210)
D.btg=new B.u(1,0.10588235294117647,0.12549019607843137,0.18823529411764706,A.q)
D.dHJ=w([D.btg,Av.alz],x.O)
D.eSV=new B.bX(A.Ca,1.1,A.w,null,0,D.dHJ,null,null)
D.bbm=new B.p(null,null,null,null,null,D.eSV,A.m)
D.bcj=new B.p(A.bk,null,null,null,null,null,A.a6)
D.fOf=new B.H(!0,null,null,null,null,null,19,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hs0=new B.D("\u26a1",null,D.fOf,null,null,null,null,null,null,null,null,null)
D.bh4=new B.cq(A.z,null,null,D.hs0,null)
D.b_1=new B.H(!0,A.bX,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hh8=new B.D("Tap a part below to put it on the board.\nThen drag from a round dot on one part to a dot on another to join them with a wire.",null,D.b_1,null,A.K,null,null,null,null,null,null,null)
D.eKX=new B.C(A.oc,D.hh8,null)
D.bhf=new B.cq(A.z,null,null,D.eKX,null)
D.h6I=new B.D("Tap a part below to put it on the board.\nDrag from the right dot of one part to another to connect them.",null,D.b_1,null,A.K,null,null,null,null,null,null,null)
D.eLU=new B.C(A.I9,D.h6I,null)
D.bhZ=new B.cq(A.z,null,null,D.eLU,null)
D.aij=new B.u(1,0.054901960784313725,0.058823529411764705,0.0784313725490196,A.q)
D.blQ=new B.u(1,1,0.16470588235294117,0.10196078431372549,A.q)
D.bm6=new B.u(0.9333333333333333,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bnm=new B.u(0.9490196078431372,0.2627450980392157,0.0784313725490196,0.027450980392156862,A.q)
D.bnt=new B.u(1,0.16470588235294117,0.16470588235294117,0.2,A.q)
D.bnR=new B.u(1,1,0.4196078431372549,0.4196078431372549,A.q)
D.bpU=new B.u(1,0.043137254901960784,0.10588235294117647,0.30196078431372547,A.q)
D.br1=new B.u(1,1,0.9686274509803922,0.8,A.q)
D.brN=new B.u(1,1,0.47843137254901963,0.09411764705882353,A.q)
D.akG=new B.u(1,0.06666666666666667,0.06666666666666667,0.0784313725490196,A.q)
D.bsK=new B.u(1,1,0.5411764705882353,0.5411764705882353,A.q)
D.al4=new B.u(1,0.043137254901960784,0.047058823529411764,0.06274509803921569,A.q)
D.alc=new B.u(1,0.7137254901960784,0.7333333333333333,0.7607843137254902,A.q)
D.buK=new B.u(1,0.14901960784313725,0.14901960784313725,0.16862745098039217,A.q)
D.alE=new B.u(1,0.08235294117647059,0.08235294117647059,0.09411764705882353,A.q)
D.bwN=new B.u(1,0.3568627450980392,0.16470588235294117,0.26666666666666666,A.q)
D.bwV=new B.u(0.9490196078431372,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bxp=new B.u(1,0.24705882352941178,0.2901960784313726,0.22745098039215686,A.q)
D.x3=new B.u(1,0.0196078431372549,0.027450980392156862,0.0392156862745098,A.q)
D.bzB=new B.u(1,0.0196078431372549,0.043137254901960784,0.1411764705882353,A.q)
D.anc=new B.u(1,0.5411764705882353,0.5215686274509804,0.5019607843137255,A.q)
D.bFs=new B.bh(11e6)
D.bHl=new B.Q(10,6,10,2)
D.bHn=new B.Q(10,8,0,10)
D.bI2=new B.Q(12,8,6,10)
D.bI5=new B.Q(12,8,8,8)
D.bIc=new B.Q(14,0,14,22)
D.bIe=new B.Q(14,0,14,30)
D.bJj=new B.Q(16,4,16,28)
D.bJE=new B.Q(18,10,18,16)
D.bMt=new B.Q(4,4,8,2)
D.bN5=new B.Q(8,14,8,12)
D.bNg=new B.Q(8,6,8,8)
D.bNC=new B.Q(0,0,1.5,0)
D.b8K=new B.EB(26,"saturation")
D.bNV=new B.vf(A.cH,D.b8K,null,A.a_9)
D.bNW=new B.h5(A.G,11)
D.bO_=new B.h5(A.G,30)
D.h5K=new B.D("REACTION LAB",null,U.b_F,null,null,null,null,A.a2,null,1,null,null)
D.bO8=new B.bu(1,A.b9,D.h5K,null)
D.h9Y=new B.D("\ud83d\udce2 NGMY Ads",null,A.qG,null,null,null,null,A.f6,null,1,null,null)
D.bP6=new B.bu(1,A.b9,D.h9Y,null)
D.h4k=new B.D("Wire selected",null,A.h8,null,null,null,null,null,null,null,null,null)
D.bPk=new B.bu(1,A.b9,D.h4k,null)
D.asq=new B.a_(62712,"MaterialIcons",!1)
D.bVJ=new B.a_(62908,"MaterialIcons",!1)
D.bXp=new B.a_(983122,"MaterialIcons",!1)
D.bXF=new B.a_(983247,"MaterialIcons",!1)
D.bXV=new B.a_(983443,"MaterialIcons",!1)
D.bYd=new B.a_(983616,"MaterialIcons",!1)
D.bXo=new B.a_(983117,"MaterialIcons",!1)
D.c15=new B.ae(D.bXo,28,A.c,null,null,null)
D.c1n=new B.ae(A.jn,18,null,null,null,null)
D.c3F=new B.ae(A.oi,null,A.ab,null,null,null)
D.c3P=new B.ae(A.a5D,21,A.ab,null,null,null)
D.c4H=new B.ae(A.eI,17,A.ab,null,null,null)
D.c7C=new B.ae(A.jn,21,A.ab,null,null,null)
D.c88=new B.ae(A.es,20,A.c3,null,null,null)
D.c9f=new B.ae(A.eb,null,A.aQ,null,null,null)
D.dF8=w([A.di,A.dj,A.di],x.O)
D.awb=new B.a7(A.a5,A.a9,A.w,D.dF8,null,null)
D.ddr=w([A.bP,A.bl],x.O)
D.ccM=new B.a7(A.aY,A.b2,A.w,D.ddr,null,null)
D.cd0=new B.a7(A.aY,A.b2,A.w,A.a8i,null,null)
D.dAb=w([F.NK,A8.anm],x.O)
D.cdL=new B.a7(A.aY,A.b2,A.w,D.dAb,null,null)
D.daH=w([A.pN,A.iK],x.O)
D.cdQ=new B.a7(A.aY,A.b2,A.w,D.daH,null,null)
D.dd8=w([A.cU,A.ay],x.O)
D.awp=new B.a7(A.aY,A.b2,A.w,D.dd8,null,null)
D.dxY=w([A.d1,A.iO,A.bl],x.O)
D.ce8=new B.a7(A.a5,A.a9,A.w,D.dxY,null,null)
D.dKG=w([A.d1,A.bP,A.bl],x.O)
D.cej=new B.a7(A.a5,A.a9,A.w,D.dKG,null,null)
D.dy7=w([A.cy,A.cu],x.O)
D.aws=new B.a7(A.aY,A.b2,A.w,D.dy7,null,null)
D.aGx=w([A.cU,M.nl],x.O)
D.ceK=new B.a7(A.aY,A.b2,A.w,D.aGx,null,null)
D.cf1=new B.a7(A.aY,A.b2,A.w,X.awM,null,null)
D.cfU=new B.a7(A.ax,A.aC,A.w,A.TF,null,null)
D.byj=new B.u(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.q)
D.btw=new B.u(1,0.0392156862745098,0.0392156862745098,0.043137254901960784,A.q)
D.dnh=w([D.byj,D.btw],x.O)
D.cfY=new B.a7(A.aY,A.b2,A.w,D.dnh,null,null)
D.cg7=new B.a7(A.aY,A.b2,A.w,H.aFO,null,null)
D.amW=new B.u(1,0.043137254901960784,0.043137254901960784,0.047058823529411764,A.q)
D.bxV=new B.u(1,0.22745098039215686,0.22745098039215686,0.23921568627450981,A.q)
D.dH6=w([D.amW,D.bxV,D.amW],x.O)
D.cge=new B.a7(A.a5,A.a9,A.w,D.dH6,null,null)
D.bxj=new B.u(1,0.788235294117647,0.6509803921568628,0.4196078431372549,A.q)
D.byc=new B.u(1,0.5450980392156862,0.4196078431372549,0.22745098039215686,A.q)
D.cVN=w([A.OT,D.bxj,D.byc],x.O)
D.cgi=new B.a7(A.aY,A.b2,A.w,D.cVN,null,null)
D.cIT=w([A.df,A.j3],x.O)
D.cgx=new B.a7(A.aY,A.b2,A.w,D.cIT,null,null)
D.cWv=w([A.d1,A.hZ,A.d1],x.O)
D.cgF=new B.a7(A.a5,A.a9,A.w,D.cWv,null,null)
D.bB1=new B.u(1,0.07058823529411765,0.0784313725490196,0.10196078431372549,A.q)
D.cJG=w([F.air,D.bB1],x.O)
D.cgL=new B.a7(A.aY,A.b2,A.w,D.cJG,null,null)
D.chp=w([0,4,7],x.t)
D.chq=w([0,4,7,12],x.t)
D.chr=w([0,4,7,4],x.t)
D.aFt=w([A.ho,A.tA],x.O)
D.aEX=w([A.fO,A.cZ],x.O)
D.aDf=w([A.bj,A.e1],x.O)
D.d3M=w([A.aQ,A.df],x.O)
D.dzB=w([A.c8,A.lY],x.O)
D.aCG=w([A.cY,A.kj],x.O)
D.d9i=w([A.bQ,A.aM],x.O)
D.chO=w([D.aFt,D.aEX,A.a7u,D.aDf,D.d3M,A.a7q,A.a7H,D.dzB,D.aCG,D.d9i],B.as("N<ah<u>>"))
D.cmw=w([120,220,380],x.t)
D.cqg=w([12,16,19,24],x.t)
D.cqs=w([1400,800,450,2400],x.t)
D.cz1=w([250,450,900,1500],x.t)
D.bl9=new B.u(1,0.9647058823529412,0.8274509803921568,0.7215686274509804,A.q)
D.bxI=new B.u(1,0.8862745098039215,0.6823529411764706,0.5254901960784314,A.q)
D.bvo=new B.u(1,0.7450980392156863,0.5411764705882353,0.4,A.q)
D.bBD=new B.u(1,0.5529411764705883,0.3568627450980392,0.24313725490196078,A.q)
D.bux=new B.u(1,0.3686274509803922,0.23529411764705882,0.1568627450980392,A.q)
D.aBV=w([D.bl9,D.bxI,D.bvo,D.bBD,D.bux],x.O)
D.fd3=new B.y(-25,A.ay)
D.f0X=new B.y(25,A.bD)
D.cIZ=w([D.fd3,D.f0X],B.as("N<+(F,u)>"))
D.cQy=w([50,25,75],x.t)
D.cWn=w([0,5,10,15,18,20,25],x.t)
D.d45=w([900,500,250,1600],x.t)
D.d8t=w([A.bj,A.bH,A.be,A.bj],x.O)
D.a7l=w([A.aD,A.bw,A.bk,A.aH,A.oV],x.O)
D.daj=w([A.ay,A.aD,A.cY,A.bw,A.bk,A.cJ,A.ci,A.bH,A.a_u],x.O)
D.a7o=w([0.04,0.17,0.3],x.n)
D.fxt=new C.vU("Small engine","Light, but weak. Fine on small moons.",0.2,0.6)
D.fxz=new C.vU("Medium engine","A good all-rounder.",0.3,0.9)
D.fxy=new C.vU("Big engine","Strong enough for heavy planets, but heavy and thirsty.",0.5,1.6)
D.JC=w([D.fxt,D.fxz,D.fxy],x._)
D.eZ4=new B.y(6,"Easy")
D.eZT=new B.y(8,"Medium")
D.eUx=new B.y(10,"Hard")
D.dc7=w([D.eZ4,D.eZT,D.eUx],x.L)
D.aDE=w([0.55,0.78,1],x.n)
D.aDP=w([A.c,A.hd,A.pP,A.ay],x.O)
D.aDX=w([A.bk,A.aD,A.bw,A.dj],x.O)
D.fxq=new C.vU("Radar","Shows your height above the ground.",0.1,0)
D.fxr=new C.vU("Gyroscope","Keeps the rocket upright by itself.",0.2,0)
D.fxo=new C.vU("Parachute","Slows you in air. Useless on the Moon, where there is none.",0.15,0)
D.aE5=w([D.fxq,D.fxr,D.fxo],x._)
D.diG=w([-29.5,28.5],x.n)
D.diM=w([A.bl,A.cm,F.Oe,A.cy],x.O)
D.dj9=w([47,100,220,470,1000],x.n)
D.dkA=w([0,0.32,0.62,1],x.n)
D.dkF=w([A.d1,A.hZ,A.d1,A.cy],x.O)
D.KN={volts:0}
D.a9l=new B.bl(D.KN,[3],x.J)
D.Lf=new B.e2(["b","battery",0.2,0.3,D.a9l])
D.eEH={on:0}
D.dRb=new B.bl(D.eEH,[1],x.J)
D.FH=new B.e2(["s","switch",0.5,0.3,D.dRb])
D.fv_=new B.e2(["l","bulb",0.8,0.3,A.jL])
D.ddC=w([D.Lf,D.FH,D.fv_],x.d)
D.FF=new B.b_(["b",0,"s",0])
D.ftO=new B.b_(["s",1,"l",0])
D.aVr=new B.b_(["l",1,"b",1])
D.dyf=w([D.FF,D.ftO,D.aVr],x.o)
D.dcX=w(["flashlight","torch","bulb","light","lamp"],x.s)
D.eTE=new C.nm("Flashlight","A battery pushes current round a loop. The switch closes the loop and the bulb glows. Flip the switch to turn it on.",D.ddC,D.dyf,D.dcX)
D.aP5={ohms:0}
D.aMy=new B.bl(D.aP5,[220],x.J)
D.fuo=new B.e2(["r","resistor",0.5,0.3,D.aMy])
D.fvg=new B.e2(["d","led",0.8,0.3,A.jL])
D.dBT=w([D.Lf,D.fuo,D.fvg],x.d)
D.fsT=new B.b_(["b",0,"r",0])
D.ftG=new B.b_(["r",1,"d",0])
D.ft0=new B.b_(["d",1,"b",1])
D.dMx=w([D.fsT,D.ftG,D.ft0],x.o)
D.dCl=w(["led","diode","indicator"],x.s)
D.eTL=new C.nm("Safe LED","An LED burns out with too much current, so a resistor goes in the loop to hold the current back.",D.dBT,D.dMx,D.dCl)
D.aaV={level:0}
D.dQw=new B.bl(D.aaV,[0.2],x.J)
D.fuv=new B.e2(["p","pot",0.5,0.3,D.dQw])
D.fux=new B.e2(["m","motor",0.8,0.3,A.jL])
D.de_=w([D.Lf,D.fuv,D.fux],x.d)
D.fsS=new B.b_(["b",0,"p",0])
D.ftB=new B.b_(["p",1,"m",0])
D.ftv=new B.b_(["m",1,"b",1])
D.dHq=w([D.fsS,D.ftB,D.ftv],x.o)
D.dxR=w(["fan","motor","spin","dimmer"],x.s)
D.eTC=new C.nm("Electric fan","Current through a motor turns its coil into a magnet that spins. A dimmer knob changes how fast.",D.de_,D.dHq,D.dxR)
D.a9h=new B.bl(D.aaV,[0.9],x.J)
D.aVA=new B.e2(["s","solar",0.25,0.3,D.a9h])
D.aVz=new B.e2(["l","bulb",0.75,0.3,A.jL])
D.dhc=w([D.aVA,D.aVz],x.d)
D.ftL=new B.b_(["s",0,"l",0])
D.ftq=new B.b_(["l",1,"s",1])
D.deV=w([D.ftL,D.ftq],x.o)
D.dId=w(["solar","sun","without battery","no battery","free"],x.s)
D.eTF=new C.nm("Sun-powered lamp","A solar panel turns light into electricity with no battery at all. More light, brighter bulb.",D.dhc,D.deV,D.dId)
D.fvl=new B.e2(["c","crank",0.25,0.3,D.a9h])
D.dvQ=w([D.fvl,D.aVz],x.d)
D.fsW=new B.b_(["c",0,"l",0])
D.ftp=new B.b_(["l",1,"c",1])
D.dwy=w([D.fsW,D.ftp],x.o)
D.dw2=w(["crank","dynamo","alternator","generator","hand","bicycle","pedal"],x.s)
D.eTB=new C.nm("Hand-crank light","Turning a crank spins a magnet inside a coil of wire. That makes electricity, like a dynamo or an alternator. Tap the crank to spin it.",D.dvQ,D.dwy,D.dw2)
D.dQv=new B.bl(D.aaV,[0.7],x.J)
D.fuC=new B.e2(["t","turbine",0.25,0.3,D.dQv])
D.fum=new B.e2(["m","motor",0.75,0.3,A.jL])
D.dpf=w([D.fuC,D.fum],x.d)
D.ftW=new B.b_(["t",0,"m",0])
D.ftw=new B.b_(["m",1,"t",1])
D.do2=w([D.ftW,D.ftw],x.o)
D.dur=w(["wind","turbine","windmill","water","hydro"],x.s)
D.eTy=new C.nm("Wind-powered motor","The wind turns the blades, the blades turn a generator, and the electricity spins a motor. No battery.",D.dpf,D.do2,D.dur)
D.aMv=new B.bl(D.KN,[9],x.J)
D.ac3=new B.e2(["b","battery",0.2,0.3,D.aMv])
D.aVx=new B.e2(["r","radio",0.8,0.3,A.jL])
D.dIT=w([D.ac3,D.FH,D.aVx],x.d)
D.ftQ=new B.b_(["s",1,"r",0])
D.aVt=new B.b_(["r",1,"b",1])
D.ch2=w([D.FF,D.ftQ,D.aVt],x.o)
D.dHa=w(["radio","music","listen"],x.s)
D.eTK=new C.nm("Pocket radio","A 9 volt battery powers a radio. Radio waves in the air are caught by the aerial and turned into sound.",D.dIT,D.ch2,D.dHa)
D.dRB=new B.bl(D.KN,[12],x.J)
D.aVw=new B.e2(["b","battery",0.2,0.3,D.dRB])
D.fv0=new B.e2(["t","tv",0.8,0.3,A.jL])
D.ddE=w([D.aVw,D.FH,D.fv0],x.d)
D.ftR=new B.b_(["s",1,"t",0])
D.aVu=new B.b_(["t",1,"b",1])
D.dzF=w([D.FF,D.ftR,D.aVu],x.o)
D.dIQ=w(["tv","television","screen","watch"],x.s)
D.eTv=new C.nm("Television","A TV needs more power than a torch. Twelve volts light up its screen of tiny coloured dots.",D.ddE,D.dzF,D.dIQ)
D.fuQ=new B.e2(["z","buzzer",0.8,0.3,A.jL])
D.cSX=w([D.Lf,D.FH,D.fuQ],x.d)
D.ftS=new B.b_(["s",1,"z",0])
D.fuf=new B.b_(["z",1,"b",1])
D.d7u=w([D.FF,D.ftS,D.fuf],x.o)
D.dFg=w(["bell","buzzer","alarm","doorbell","sound"],x.s)
D.eTH=new C.nm("Doorbell","Press the switch and current flows through the buzzer, which shakes to make a sound.",D.cSX,D.d7u,D.dFg)
D.fuw=new B.e2(["h","heater",0.8,0.3,A.jL])
D.dsW=w([D.ac3,D.FH,D.fuw],x.d)
D.ftN=new B.b_(["s",1,"h",0])
D.ft9=new B.b_(["h",1,"b",1])
D.d8o=w([D.FF,D.ftN,D.ft9],x.o)
D.cCm=w(["heater","toaster","heat","hot","kettle","warm"],x.s)
D.eTw=new C.nm("Toaster","A heater coil resists the current, so it gets hot and glows orange. Toasters, kettles and hair dryers all work like this.",D.dsW,D.d8o,D.cCm)
D.fv2=new B.e2(["s","solar",0.2,0.25,D.a9h])
D.dRG=new B.bl(D.aP5,[100],x.J)
D.fv5=new B.e2(["r","resistor",0.55,0.25,D.dRG])
D.fve=new B.e2(["c","capacitor",0.85,0.25,A.jL])
D.fus=new B.e2(["q","resistor",0.55,0.6,D.aMy])
D.fv3=new B.e2(["d","led",0.85,0.6,A.jL])
D.dz1=w([D.fv2,D.fv5,D.fve,D.fus,D.fv3],x.d)
D.ftM=new B.b_(["s",0,"r",0])
D.ftF=new B.b_(["r",1,"c",0])
D.fsY=new B.b_(["c",1,"s",1])
D.fsX=new B.b_(["c",0,"q",0])
D.ftE=new B.b_(["q",1,"d",0])
D.ft1=new B.b_(["d",1,"c",1])
D.dlD=w([D.ftM,D.ftF,D.fsY,D.fsX,D.ftE,D.ft1],x.o)
D.dv2=w(["capacitor","store","charge","flash"],x.s)
D.eTJ=new C.nm("Solar flash","A solar panel slowly fills a capacitor with charge, like a tank. The capacitor keeps the LED lit for a moment even in the shade.",D.dz1,D.dlD,D.dv2)
D.fuF=new B.e2(["b","battery",0.15,0.3,D.a9l])
D.fvn=new B.e2(["l1","bulb",0.5,0.3,A.jL])
D.fuN=new B.e2(["l2","bulb",0.85,0.3,A.jL])
D.dbq=w([D.fuF,D.fvn,D.fuN],x.d)
D.fsR=new B.b_(["b",0,"l1",0])
D.ftm=new B.b_(["l1",1,"l2",0])
D.ftn=new B.b_(["l2",1,"b",1])
D.dq6=w([D.fsR,D.ftm,D.ftn],x.o)
D.dIz=w(["series","two bulbs","dim"],x.s)
D.eTz=new C.nm("Two bulbs in a row","Bulbs wired one after another share the push, so each one is dimmer. Add the second bulb and watch.",D.dbq,D.dq6,D.dIz)
D.eF3={volts:0,charge:1}
D.dRK=new B.bl(D.eF3,[1.5,0],x.J)
D.fvb=new B.e2(["b","battery",0.75,0.3,D.dRK])
D.daI=w([D.aVA,D.fvb],x.d)
D.ftK=new B.b_(["s",0,"b",0])
D.fsV=new B.b_(["b",1,"s",1])
D.dlY=w([D.ftK,D.fsV],x.o)
D.dve=w(["charge","rechargeable","flat","recharge"],x.s)
D.eTx=new C.nm("Charge a flat battery","A 1.5 V battery starts flat. A solar panel pushes current into it (+ to +, \u2212 to \u2212) and the charge bar fills up. When it is full, take it off the panel and use it to run a bulb or a calculator.",D.daI,D.dlY,D.dve)
D.dRA=new B.bl(D.KN,[4.5],x.J)
D.fuy=new B.e2(["b","battery",0.2,0.3,D.dRA])
D.aVv=new B.e2(["p","phone",0.8,0.3,A.jL])
D.dp2=w([D.fuy,D.FH,D.aVv],x.d)
D.ftP=new B.b_(["s",1,"p",0])
D.ac2=new B.b_(["p",1,"b",1])
D.dDW=w([D.FF,D.ftP,D.ac2],x.o)
D.dFL=w(["phone","charger","usb","mobile"],x.s)
D.eTD=new C.nm("Phone charger","A phone charges with 4 to 7 volts. A 4.5 V battery does it. Nine volts would burn it out!",D.dp2,D.dDW,D.dFL)
D.fuj=new B.e2(["f","fan",0.8,0.3,A.jL])
D.cuj=w([D.Lf,D.fuj],x.d)
D.fsQ=new B.b_(["b",0,"f",0])
D.ft7=new B.b_(["f",1,"b",1])
D.d91=w([D.fsQ,D.ft7],x.o)
D.dxQ=w(["fan","cool","air","wind"],x.s)
D.eTM=new C.nm("Cooling fan","A motor turns the blades. More volts, faster fan. It works either way round.",D.cuj,D.d91,D.dxQ)
D.fuU=new B.e2(["b","battery",0.15,0.2,D.a9l])
D.fuk=new B.e2(["a","ammeter",0.5,0.2,A.jL])
D.fui=new B.e2(["l","bulb",0.85,0.2,A.jL])
D.fuW=new B.e2(["v","voltmeter",0.5,0.6,A.jL])
D.dvB=w([D.fuU,D.fuk,D.fui,D.fuW],x.d)
D.fsO=new B.b_(["b",0,"a",0])
D.fsM=new B.b_(["a",1,"l",0])
D.fu0=new B.b_(["v",0,"l",0])
D.fu1=new B.b_(["v",1,"l",1])
D.dlP=w([D.fsO,D.fsM,D.aVr,D.fu0,D.fu1],x.o)
D.dMw=w(["meter","measure","volt","amp","current","power","watt"],x.s)
D.eTI=new C.nm("Measure a bulb","The ammeter is in the loop (in a row with the bulb) to read the current. The voltmeter goes across the bulb to read its volts. Multiply them to get the watts!",D.dvB,D.dlP,D.dMw)
D.fvq=new B.e2(["b","battery",0.15,0.2,D.aMv])
D.fuE=new B.e2(["t","tv",0.55,0.2,A.jL])
D.aMw=new B.bl(D.KN,[5],x.J)
D.fup=new B.e2(["c","buck",0.4,0.5,D.aMw])
D.fuG=new B.e2(["p","phone",0.8,0.5,A.jL])
D.diW=w([D.fvq,D.fuE,D.fup,D.fuG],x.d)
D.fsU=new B.b_(["b",0,"t",0])
D.aVp=new B.b_(["b",0,"c",0])
D.aVq=new B.b_(["c",1,"p",0])
D.dp_=w([D.fsU,D.aVu,D.aVp,D.aVq,D.ac2],x.o)
D.dgI=w(["phone and tv","reduce","step down","converter","buck","one battery","tv and phone","lower voltage"],x.s)
D.eTA=new C.nm("Phone and TV on one battery","The TV needs 9 volts, but a phone burns out above 7. A step-down converter takes the 9 V down to 5 V for the phone, so one battery runs both. The TV takes the 9 V straight from the battery.",D.diW,D.dp_,D.dgI)
D.fur=new B.e2(["c","buck",0.5,0.3,D.aMw])
D.d8a=w([D.aVw,D.fur,D.aVv],x.d)
D.dea=w([D.aVp,D.aVq,D.ac2],x.o)
D.cFW=w(["safe","charger","adapter","usb","lower","reduce"],x.s)
D.eTu=new C.nm("Safe phone charger","A 12 V battery would burn the phone. The step-down converter brings 12 V down to 5 V, which is what a phone wants.",D.d8a,D.dea,D.cFW)
D.fuL=new B.e2(["d","diode",0.5,0.3,A.jL])
D.dqn=w([D.ac3,D.fuL,D.aVx],x.d)
D.fsP=new B.b_(["b",0,"d",0])
D.ft2=new B.b_(["d",1,"r",0])
D.cVy=w([D.fsP,D.ft2,D.aVt],x.o)
D.dgk=w(["diode","protect","backwards","one way"],x.s)
D.eTG=new C.nm("Protect with a diode","A diode lets electricity go one way only, so a battery put in backwards cannot hurt the radio. It uses up about 0.7 V.",D.dqn,D.cVy,D.dgk)
D.TU=w([D.eTE,D.eTL,D.eTC,D.eTF,D.eTB,D.eTy,D.eTK,D.eTv,D.eTH,D.eTw,D.eTJ,D.eTz,D.eTx,D.eTD,D.eTM,D.eTI,D.eTA,D.eTu,D.eTG],B.as("N<nm>"))
D.i6j=new C.Hy("Moon",1.62,A.d1,"The Moon has only one sixth of Earth's gravity, so landing is gentle.")
D.i6h=new C.Hy("Mars",3.71,A.aD,"Mars has about 38 percent of Earth's gravity.")
D.i6k=new C.Hy("Mercury",3.7,A.kK,"Mercury is small, so its gravity is like Mars.")
D.i6e=new C.Hy("Venus",8.87,A.aQ,"Venus is almost as heavy as Earth, with strong gravity.")
D.i6g=new C.Hy("Earth",9.81,A.aH,"On Earth gravity is strong, and the air also slows you down.")
D.i6i=new C.Hy("Neptune",11.15,A.dj,"Neptune pulls a little harder than Earth.")
D.i6f=new C.Hy("Jupiter",24.79,A.cY,"Jupiter is so heavy that you would weigh two and a half times as much!")
D.ub=w([D.i6j,D.i6h,D.i6k,D.i6e,D.i6g,D.i6i,D.i6f],B.as("N<Hy>"))
D.dlB=w(["A motor that works without a battery","Free electricity","A radio with no battery","A night light that charges in the day","A hand-powered torch","A TV","A doorbell","A wind-powered fan"],x.s)
D.dmp=w([0.2,0.5,0.8],x.n)
D.b5J=new C.LX(0,"accordion")
D.d9q=w([A.k2,A.Ar,A.Ab],x.x)
D.dif=w(["Mail","SMS","Ad"],x.s)
D.dab=w(["Lands in the inbox","Texts the phone","Shows on the feed"],x.s)
D.i4t=new C.BA(D.b5J,"MESSAGE FUNNEL","Panels fold out of each other, one hinge at a time",D.aFt,D.d9q,D.dif,D.dab)
D.afT=new C.LX(1,"flip")
D.duX=w([A.rD,A.Eh,A.rF],x.x)
D.doJ=w(["Unlock","Verify","Secure"],x.s)
D.d85=w(["Opens the door","Checks the key","Locks it safe"],x.s)
D.i4s=new C.BA(D.afT,"VAULT UNLOCK","Locked panels flip over to reveal what is inside",D.aEX,D.duX,D.doJ,D.d85)
D.b5K=new C.LX(2,"towers")
D.dnj=w([A.Ap,A.mK,A.iy],x.x)
D.dmI=w(["Save","Grow","Earn"],x.s)
D.cWB=w(["","",""],x.s)
D.i4u=new C.BA(D.b5K,"GROWTH SKYLINE","Solid towers rise from the floor and light up",A.a7u,D.dnj,D.dmI,D.cWB)
D.afU=new C.LX(3,"assemble")
D.dw6=w([A.om,A.fT,A.eb],x.x)
D.dhs=w(["Launch","Charge","Shine"],x.s)
D.drS=w(["Lifts off","Powers up","Lights the sky"],x.s)
D.i4w=new C.BA(D.afU,"ORBIT ASSEMBLY","Pieces spiral in from all sides and lock together",D.aDf,D.dw6,D.dhs,D.drS)
D.b5L=new C.LX(4,"carousel")
D.dvR=w([A.be,A.ex],x.O)
D.diq=w([A.ns,A.asO,A.Rx],x.x)
D.dbX=w(["Explore","Discover","Learn"],x.s)
D.dpa=w(["Go anywhere","Find something new","Know more each day"],x.s)
D.i4r=new C.BA(D.b5L,"SPIN CAROUSEL","Cards swing around a glowing ring, front card shines",D.dvR,D.diq,D.dbX,D.dpa)
D.b5M=new C.LX(5,"burst")
D.dmD=w([A.i0,A.v3],x.O)
D.da4=w([A.kp,A.m9,A.hS],x.x)
D.dat=w(["Cheer","Win","Love"],x.s)
D.dd5=w(["Make some noise","First place","Share the joy"],x.s)
D.i4v=new C.BA(D.b5M,"POP BURST","Cards pop in with a shockwave and a burst of sparks",D.dmD,D.da4,D.dat,D.dd5)
D.aEE=w([D.i4t,D.i4s,D.i4u,D.i4w,D.i4r,D.i4v],B.as("N<BA>"))
D.fn8=new B.aW("skin","Skin",A.a4X)
D.foV=new B.aW("muscle","Muscles",A.R5)
D.fox=new B.aW("organ","Organs",A.hS)
D.bVp=new B.a_(62747,"MaterialIcons",!1)
D.foH=new B.aW("bone","Skeleton",D.bVp)
D.fp2=new B.aW("vessel","Blood vessels",A.qj)
D.dnp=w([D.fn8,D.foV,D.fox,D.foH,D.fp2],x.r)
D.fxs=new C.vU("Simple legs","Light. Land gently.",0.15,0.2)
D.fxu=new C.vU("Shock legs","Springs soak up a harder landing.",0.3,0.28)
D.fxx=new C.vU("Airbags","Bounce safely at higher speed and survive a tilt.",0.4,0.34)
D.EE=w([D.fxs,D.fxu,D.fxx],x._)
D.fsb=new B.b_(["beat",0.18,0.28,0])
D.ftT=new B.b_(["burst",0.7,0.2,0])
D.fu6=new B.b_(["delay",0.45,0.5,1])
D.fty=new B.b_(["ripple",0.75,0.6,3])
D.dh7=w([D.fsb,D.ftT,D.fu6,D.fty],x.e)
D.dub=w([Q.lp,S.Ld,F.Wt],x.u)
D.i1j=new C.Hj("First spark","A clock lights a burst and a ripple",D.dh7,D.dub)
D.ft6=new B.b_(["beat",0.15,0.3,1])
D.fqm=new B.b_(["ripple",0.62,0.15,0])
D.fu2=new B.b_(["delay",0.4,0.45,0])
D.fsE=new B.b_(["ripple",0.7,0.45,0])
D.fs5=new B.b_(["delay",0.4,0.7,1])
D.ftC=new B.b_(["shake",0.75,0.75,0])
D.dJV=w([D.ft6,D.fqm,D.fu2,D.fsE,D.fs5,D.ftC],x.e)
D.eVH=new B.y(2,4)
D.aV_=new B.y(4,5)
D.dlp=w([Q.lp,S.Ld,F.Wt,D.eVH,D.aV_],x.u)
D.i1l=new C.Hj("Heartbeat","Two thumps, then a shake",D.dJV,D.dlp)
D.fsh=new B.b_(["dice",0.15,0.7,1])
D.fua=new B.b_(["echo",0.4,0.7,0])
D.fsz=new B.b_(["comet",0.7,0.5,4])
D.ftU=new B.b_(["burst",0.72,0.2,1])
D.ft3=new B.b_(["burst",0.3,0.25,0])
D.fsi=new B.b_(["pop",0.55,0.85,0])
D.cBU=w([D.fsh,D.fua,D.fsz,D.ftU,D.ft3,D.fsi],x.e)
D.eV0=new B.y(1,3)
D.eV1=new B.y(1,4)
D.aUW=new B.y(0,5)
D.dvL=w([Q.lp,T.wk,D.eV0,D.eV1,D.aUW],x.u)
D.i1k=new C.Hj("Fireworks","Dice launch comets that burst in colour",D.cBU,D.dvL)
D.fsr=new B.b_(["beat",0.15,0.2,2])
D.fti=new B.b_(["chance",0.4,0.2,0])
D.fse=new B.b_(["ball",0.7,0.12,3])
D.frZ=new B.b_(["chance",0.4,0.5,1])
D.fu8=new B.b_(["ball",0.3,0.08,1])
D.frd=new B.b_(["ripple",0.7,0.55,3])
D.cuP=w([D.fsr,D.fti,D.fse,D.frZ,D.fu8,D.frd],x.e)
D.eVI=new B.y(2,5)
D.cSG=w([Q.lp,T.wk,S.abT,F.Wu,D.eVI],x.u)
D.i1i=new C.Hj("Rain","Balls fall at random and splash",D.cuP,D.cSG)
D.ftj=new B.b_(["beat",0.12,0.45,2])
D.ftV=new B.b_(["toggle",0.38,0.2,0])
D.fu4=new B.b_(["wash",0.7,0.15,4])
D.fsg=new B.b_(["count3",0.38,0.45,0])
D.ftX=new B.b_(["burst",0.72,0.4,0])
D.ft4=new B.b_(["light",0.55,0.7,1])
D.fs_=new B.b_(["pop",0.8,0.8,4])
D.dz_=w([D.ftj,D.ftV,D.fu4,D.fsg,D.ftX,D.ft4,D.fs_],x.e)
D.eWg=new B.y(3,6)
D.cy1=w([Q.lp,T.wk,S.abT,F.Wu,D.aUW,D.eWg],x.u)
D.i1g=new C.Hj("Disco","A beat drives lights, washes and bursts",D.dz_,D.cy1)
D.fue=new B.b_(["button",0.12,0.2,0])
D.frF=new B.b_(["delay",0.34,0.2,1])
D.fud=new B.b_(["light",0.56,0.2,1])
D.fu3=new B.b_(["delay",0.56,0.45,1])
D.ftl=new B.b_(["ball",0.34,0.6,0])
D.frY=new B.b_(["delay",0.34,0.8,1])
D.fqc=new B.b_(["burst",0.7,0.8,5])
D.chR=w([D.fue,D.frF,D.fud,D.fu3,D.ftl,D.frY,D.fqc],x.e)
D.eYz=new B.y(5,6)
D.dFr=w([Q.lp,T.wk,F.Wt,F.Wu,D.aV_,D.eYz],x.u)
D.i1h=new C.Hj("Domino","Tap the button and watch it run down the line",D.chR,D.dFr)
D.aF0=w([D.i1j,D.i1l,D.i1k,D.i1i,D.i1g,D.i1h],B.as("N<Hj>"))
D.dtp=w([0.05,0.15,0.25],x.n)
D.dup=w([1.5,3,4.5,9,12],x.n)
D.fll=new B.aW("dice","Dice",A.oe)
D.fmF=new B.aW("coin","Coin",V.Ai)
D.foY=new B.aW("num","Number",A.xE)
D.duE=w([D.fll,D.fmF,D.foY],x.r)
D.duI=w(["skin","muscle","organ","bone","vessel"],x.s)
D.aF6=w([A.c3,A.aQ,A.bf,A.aH,A.bj,A.c8,A.cY,A.fO],x.O)
D.dvT=w([A.c8,A.aH,A.eL,A.bf],x.O)
D.dx6=w([],x.h)
D.eMI=new C.er("battery","Battery","\ud83d\udd0b",A.bf,"Pushes electric charge round a loop. Tap it to change how many volts it has. More volts means a stronger push.","Two different metals sit in a chemical paste. The chemicals swap electrons between the metals, and that makes a voltage.")
D.eMO=new C.er("solar","Solar panel","\u2600\ufe0f",A.bw,"Makes electricity from light, with no battery. Use the light slider: more sunshine means more volts.","Slices of silicon. When light hits them it knocks electrons loose, and a layer on each side pushes them one way.")
D.eNs=new C.er("crank","Hand crank","\ud83d\udd04",A.cY,"A generator you turn by hand. Tap it again and again: the faster you spin it, the more volts it makes.","A magnet spins inside a coil of copper wire. A moving magnet pushes electrons along the wire. This is how an alternator or dynamo works.")
D.eN4=new C.er("turbine","Wind turbine","\ud83c\udf2c\ufe0f",A.aH,"A generator turned by the wind. Change the wind strength to change the volts.","Blades catch the wind and turn a shaft joined to a generator, the same coil-and-magnet idea as a dynamo.")
D.eMA=new C.er("buck","Step-down converter","\ud83d\udd3d",A.fO,"Brings the volts DOWN to the number you choose (3, 5, 6 or 9 V), so a gadget that needs few volts is safe on a big battery. The + (left) dot is the input from the battery. The right dot is the output to the gadget. More volts must go in than come out.","A fast switch chops the power into tiny pulses, and a coil and capacitor smooth them out to a lower voltage. Very little energy is wasted as heat.")
D.eN2=new C.er("regulator","5 V regulator","\ud83e\uddca",A.bQ,"Always gives out 5 volts, whatever bigger battery you use. The + (left) dot is the input. It turns the extra volts into HEAT, so it gets hot if the gadget takes a lot of current. Great for a phone, too hot for a big load.","A transistor acts like a tap that closes more when too many volts arrive, and a tiny circuit checks the output many times a second.")
D.eNx=new C.er("diode","Diode","\u27a1\ufe0f",A.aQ,"Lets electricity go one way only (left to right). It uses up about 0.7 volts. Put it in a loop so a battery connected backwards cannot hurt a gadget.","A join between two kinds of crystal that electrons can cross in one direction but not the other.")
D.eNe=new C.er("ldr","Light sensor","\ud83c\udf1e",A.eL,"A resistor that changes with light: in the dark it holds the current back, in bright light it lets more through. Tap it and move the Light slider.","A flat disc of a special material (cadmium sulfide) that frees more electrons when light hits it.")
D.eMT=new C.er("switch","Switch","\ud83c\udf9a\ufe0f",A.bj,"Opens or closes the loop. Electricity only flows round a closed loop. Tap it to flip it.","Two metal contacts. Flipping the lever makes them touch, or pulls them apart.")
D.eNu=new C.er("fuse","Fuse","\ud83e\uddef",A.c3,"A safety part. If too much current flows, its thin wire melts and the loop breaks, which stops fires.","A very thin strip of metal inside a glass tube. It heats up and melts when the current is too high.")
D.eMs=new C.er("pot","Dimmer knob","\ud83c\udf9b\ufe0f",A.fO,"A resistor you can change. Turn it to let less or more current through, like a volume control.","A strip of resistive material with a sliding contact that touches it at different places.")
D.eNf=new C.er("resistor","Resistor","\u3030\ufe0f",A.aQ,"Holds back the current, which protects other parts. Tap it to change its size in ohms.","A tiny rod of carbon or a thin metal film, with coloured stripes that tell you its ohms.")
D.eNh=new C.er("bulb","Light bulb","\ud83d\udca1",A.eL,"Glows when current heats its thin wire. It is made for 3 volts. Much more and it burns out!","A very thin coil of tungsten wire in a glass bulb with no air, so it can glow white hot without burning.")
D.eMQ=new C.er("led","LED","\ud83d\udd34",A.aD,"A light that uses very little power. It only works one way round, and it burns out without a resistor to protect it.","A tiny chip of special crystal. When electrons cross the join in the chip they give off light.")
D.eMU=new C.er("motor","Motor","\u2699\ufe0f",A.bQ,"Turns electricity into spinning. More current spins it faster. It is the reverse of a generator.","Coils of wire become magnets when current flows, and they push and pull against fixed magnets to make a shaft turn.")
D.eNb=new C.er("buzzer","Buzzer","\ud83d\udd14",A.c8,"Makes a sound when current flows through it.","A thin metal disc is pulled and released many times a second by electric pulses. That shakes the air as sound.")
D.eMJ=new C.er("heater","Heater","\ud83d\udd25",A.cY,"Turns electricity into heat. Toasters and kettles work like this. More power makes it glow hotter.","A long coil of special wire that resists the current. The current has to push through it, and that makes it hot.")
D.eN6=new C.er("capacitor","Capacitor","\ud83e\udeab",A.cx,"Stores electric charge like a tiny rechargeable tank. It fills up from a battery, then can give the charge back.","Two sheets of metal foil, rolled up with a thin plastic sheet between them.")
D.eMZ=new C.er("radio","Radio","\ud83d\udcfb",A.oV,"Needs about 3 volts or more. When it has power it picks up stations and plays them.","An aerial catches invisible radio waves. A tuner picks one station, and a chip turns it back into sound for the speaker.")
D.eMW=new C.er("tv","Samsung Neo QLED 8K","\ud83d\udcfa",A.be,"Needs 5.5 to 13.5 volts and the + (left) dot towards the battery +. When it switches on it shows NGMY animation channels. Tap it 3 times quickly to open the big screen.","Millions of tiny red, green and blue lights, called pixels, that glow at different strengths to make every colour.")
D.eMz=new C.er("voltmeter","Voltmeter","\ud83e\udded",A.bv,"Measures volts. Wire it across a part (one dot each side) to read how many volts that part gets. It never goes in the loop itself.","A very sensitive coil on a needle, behind a huge resistor so almost no current is stolen from the circuit.")
D.eMG=new C.er("ammeter","Ammeter","\ud83d\udcdf",A.aQ,"Measures how much current is flowing. It goes IN the loop, one after another with the part you are measuring. Never wire it straight across a battery!","A coil on a needle with a tiny resistor, so the current passes through it almost freely.")
D.eMM=new C.er("fan","Fan","\ud83c\udf00",A.aH,"Spins its blades when it gets 2 to 9 volts. More volts, faster spin. Works either way round.","A small motor turns plastic blades that push the air.")
D.eNz=new C.er("speaker","Speaker","\ud83d\udd0a",A.c8,"Plays a sound when powered (1.5 to 9 volts). The + dot goes to the battery +.","A coil and magnet shake a paper cone back and forth. The cone pushes the air to make sound.")
D.eNo=new C.er("clock","Digital clock","\u23f0",A.bf,"Shows the real time once it has 2.5 to 7 volts. Too many volts and it burns out. The + dot goes to the battery +.","A quartz crystal ticks exactly 32,768 times a second, and a chip counts the ticks to show the time.")
D.eN1=new C.er("calculator","Calculator","\ud83e\uddee",A.NN,"Sips power: it works from 1.2 to 4.8 volts. A 9 volt battery would burn it out. The + dot goes to the battery +.","A tiny chip does the sums and a liquid-crystal screen shows the numbers. A little solar cell can power it.")
D.eMF=new C.er("phone","iPhone 18 Pro Max","\ud83d\udcf1",A.cx,"The newest iPhone with a Dynamic Island. Tap it 3 times for the big phone, 4 times to make it bigger. It charges when it gets 4 to 7 volts (a USB charger gives 5). Too little and it will not charge; too much and it burns. The + dot goes to the battery +.","A lithium battery is filled slowly by a charging chip that keeps the voltage just right.")
D.eNy=new C.er("router","WiFi router","\ud83d\udcf6",A.fO,"Needs 8 to 14 volts. Its lights blink when it is working. The + dot goes to the battery +.","A small computer plus a radio that sends and receives the internet through the air.")
D.eNB=new C.er("siren","Siren","\ud83d\udea8",A.aD,"A loud alarm that needs 5 to 13.5 volts. Lights flash and the sound goes up and down. The + dot goes to the battery +.","A motor spins a mirror that sweeps the light, and an oscillator makes the rising and falling tone.")
D.eMv=new C.er("toycar","Toy car","\ud83d\ude97",A.cY,"A little motor drives the wheels once it gets 2 to 9 volts. Works either way round.","A small motor turns a gear that spins the back wheels.")
D.eNC=new C.er("kettle","Kettle","\ud83e\uded6",A.nh,"Boils water with a heating coil. It needs 3 to 13 volts and a strong battery. Watch the steam!","A coil of resistance wire at the bottom heats the water. A thermostat switches it off when it boils.")
D.eMD=new C.er("lamp","Desk lamp","\ud83e\ude94",A.eL,"A bright lamp that needs 2.5 to 8 volts. It gets brighter with more volts. Works either way round.","A bulb in a bendy arm, with a shade that points the light down at your desk.")
D.eMP=new C.er("lights","Party lights","\ud83c\udf84",A.oV,"A string of coloured lights that twinkle. They need 3.5 to 13.5 volts. The + dot goes to the battery +.","Many small bulbs joined along one wire, each with its own colour of glass.")
D.eN_=new C.er("fridge","Fridge","\ud83e\uddca",A.hp,"Keeps food cold. Needs 4 to 13 volts. When it works the light inside comes on and frost appears. Works either way round.","A pump squeezes a special gas so it gets hot outside the fridge and very cold inside, carrying the warmth away.")
D.eMx=new C.er("washer","Washing machine","\ud83e\udee7",A.cx,"The drum spins and soap bubbles fly. Needs 5 to 13.5 volts. Works either way round.","A strong motor spins a drum full of water and clothes, back and forth, to shake the dirt out.")
D.eNp=new C.er("blender","Blender","\ud83e\udd64",A.c3,"Sharp blades whizz round and mash the fruit. Needs 2.4 to 10 volts. More volts, faster blades.","A fast motor spins steel blades at the bottom of a jug.")
D.eMX=new C.er("drone","Drone","\ud83d\ude81",A.bQ,"Four rotors lift it off the ground once it gets 5 to 12.5 volts. Works either way round.","Four small motors spin propellers that push air down, so the drone is pushed up.")
D.eMC=new C.er("drill","Power drill","\ud83d\udd29",A.aQ,"The bit spins and sparks fly. Needs 3.5 to 12 volts. Works either way round.","A strong motor and gears turn the drill bit slowly but with great force.")
D.eN0=new C.er("torch","Torch","\ud83d\udd26",A.bO,"A torch beam. It needs only 2 to 6 volts. Too many volts and the little bulb pops. Works either way round.","A small bulb sits in a curved mirror that throws the light forward in a beam.")
D.eNm=new C.er("neon","Neon sign","\ud83e\udea7",A.c8,"A glowing OPEN sign that flickers on. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A glass tube full of neon gas glows when electricity passes through it.")
D.eMy=new C.er("microwave","Microwave","\ud83c\udf72",A.cY,"The plate turns and the timer counts down. Needs a lot of power: 8 to 13.5 volts. Works either way round.","A tube makes invisible microwaves that shake the water in food so it gets hot.")
D.eNg=new C.er("doorbell","Doorbell","\ud83d\udd14",A.bw,"Swings its bell and goes ding-dong. Needs 3 to 12 volts. The + dot goes to the battery +.","A little hammer, pulled by a magnet, hits a metal bar again and again.")
D.eML=new C.er("camera","Security camera","\ud83d\udcf7",A.ao,"A red REC light blinks and the lens looks around. Needs 4 to 12 volts. The + dot goes to the battery +.","A small sensor turns light into numbers, many times a second, and a chip makes them into a video.")
D.eNa=new C.er("console","Game console","\ud83c\udfae",A.bj,"Plays a little ball game on its screen. Needs 4.5 to 9.5 volts. The + dot goes to the battery +.","A fast chip draws the picture over and over, many times each second.")
D.eNr=new C.er("heartmon","Heart monitor","\ud83e\ude7a",A.hL,"Draws a heartbeat line and beeps. Needs 3 to 9 volts. The + dot goes to the battery +.","Sensors on the body feel tiny electric signals made by the heart and a chip draws them as a line.")
D.eMw=new C.er("aquarium","Aquarium","\ud83d\udc20",A.be,"A pump blows bubbles and a fish swims around. Needs 3 to 9 volts. Works either way round.","A small motor pushes air through a stone, making lots of tiny bubbles.")
D.eN5=new C.er("lighthouse","Lighthouse","\ud83d\uddfc",A.eL,"A bright beam sweeps round and round. Needs 4 to 13.5 volts. Works either way round.","A huge lamp sits inside a glass lens that squeezes the light into a beam. A motor turns the lens.")
D.eNd=new C.er("discoball","Disco ball","\ud83e\udea9",A.oV,"Spins and throws sparkles everywhere. Needs 5 to 13.5 volts. Works either way round.","Hundreds of tiny mirrors on a ball bounce a spotlight all around the room as it turns.")
D.eNw=new C.er("robot","Robot","\ud83e\udd16",A.aH,"Its eyes light up and blink, and its arm waves. Needs 4 to 9 volts. The + dot goes to the battery +.","A tiny computer reads sensors and tells small motors in the arms and head what to do.")
D.eMu=new C.er("toaster","Toaster","\ud83c\udf5e",A.ef,"Glowing wires toast the bread, then it pops up. Needs 3.5 to 13 volts and a strong battery. Works either way round.","Thin wires get red hot as the current squeezes through them and toast the bread.")
D.eNA=new C.er("ledstrip","LED strip","\ud83c\udf08",A.c8,"A strip of colour-changing lights. Needs 3 to 13.5 volts. The + dot goes to the battery +.","Many tiny LEDs in red, green and blue sit along a bendy strip. Mixing the three makes every colour.")
D.eNl=new C.er("pump","Water pump","\ud83d\udeb0",A.aH,"Pushes water round a pipe. Needs 2.5 to 9 volts. Works either way round.","A small motor spins a paddle wheel inside a sealed case and flings water out of the pipe.")
D.eN7=new C.er("hairdryer","Hair dryer","\ud83d\udca8",A.i0,"Blows warm air. A hungry gadget: it needs 6 to 13 volts and a strong battery. Works either way round.","A fan blows air past a hot coil of wire, the same coil idea as a toaster.")
D.eNj=new C.er("headphones","Headphones","\ud83c\udfa7",A.bj,"Play music into your ears. They are quiet and need only 1.2 to 5 volts, so 9 volts would burn them. Use a step-down converter! The + dot goes to the battery +.","Two tiny speakers, one for each ear, shake the air with a coil and a thin cone.")
D.eME=new C.er("smartwatch","Apple Watch Ultra","\u231a",A.bv,"Shows the time and your heartbeat. It sips power: 3 to 4.5 volts only. Use a step-down converter on bigger batteries. The + dot goes to the battery +.","A tiny chip, a screen and a sensor that shines green light on your wrist to feel your pulse.")
D.eNv=new C.er("tablet","iPad Pro M5","\ud83d\udcf2",A.cx,"A big screen playing NGMY ads. Needs 4.5 to 7.5 volts, so a 9 volt battery needs a step-down converter. The + dot goes to the battery +.","A bright flat screen, a fast chip and a lithium battery in a thin case.")
D.eMr=new C.er("lgtv","LG OLED evo G5","\ud83d\udcfa",A.hL,"A premium OLED TV where every pixel makes its own light, so black is truly black. Needs 5.5 to 13.5 volts. The + dot goes to the battery +. Tap it 3 times for the big screen, 4 times to make it bigger.","Each tiny pixel is an organic LED that glows by itself, so there is no backlight at all.")
D.eMY=new C.er("sonytv","Sony Bravia 9","\ud83d\udcfa",A.bu,"A top Mini LED TV with thousands of tiny lights behind the screen for bright, rich pictures. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","Thousands of small LED zones switch on and off to light only the bright parts of the picture.")
D.eMR=new C.er("appletv","Apple TV 4K","\ud83d\udcfa",A.bP,"A slim silver TV with the Apple TV app screen. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","A fast chip decodes the video and a very thin panel shows it with wide, rich colour.")
D.eNc=new C.er("bangtv","Bang and Olufsen Beovision","\ud83d\udcfa",F.wX,"A luxury TV in brushed aluminium with a fabric speaker below the screen. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A hand-finished frame, a big OLED panel and a speaker wrapped in wool fabric.")
D.eMt=new C.er("iphonefold","iPhone Fold","\ud83d\udcf1",A.b4,"A phone that opens like a book into a big screen. Needs 4 to 7 volts, so a 9 volt battery would burn it: use a step-down converter. The + dot goes to the battery +. Tap 3 times for the big phone, 4 times to make it bigger.","A bendable glass screen folds along a hinge made of tiny gears.")
D.eMH=new C.er("galaxy","Samsung Galaxy S26 Ultra","\ud83d\udcf1",A.dj,"A top Android phone with a huge flat screen and a punch-hole camera. Needs 4 to 7 volts: use a step-down converter on bigger batteries. The + dot goes to the battery +.","A bright AMOLED screen where each pixel makes its own light, with a titanium frame.")
D.eNt=new C.er("zfold","Samsung Galaxy Z Fold7","\ud83d\udcf1",A.cJ,"A foldable Samsung that opens into a small tablet. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A flexible screen and a strong hinge let it fold flat and open again many thousands of times.")
D.eN8=new C.er("pixel","Google Pixel 10 Pro XL","\ud83d\udcf1",A.bk,"Google's top phone with a smart camera bar. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A chip made for AI helps the camera and the phone understand what you need.")
D.eN3=new C.er("xiaomi","Xiaomi 16 Ultra","\ud83d\udcf1",A.cj,"A top Chinese phone built around a big camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A one-inch camera sensor catches a lot of light, so photos look good even at night.")
D.eNk=new C.er("huawei","Huawei Mate 80 Pro Max","\ud83d\udcf1",A.aD,"A premium Huawei flagship with a round camera ring. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A tough glass front, a big battery and a camera made with a famous camera maker.")
D.eMS=new C.er("oppo","OPPO Find X9 Ultra","\ud83d\udcf1",A.bf,"A top OPPO with a super fast charger and two zoom cameras. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A curved glass screen, a big battery and a charger that fills it very quickly.")
D.eN9=new C.er("honor","Honor Magic V5","\ud83d\udcf1",A.cx,"One of the thinnest foldable phones. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A very thin hinge and a carbon-fibre frame keep it light even when it opens into a big screen.")
D.eNi=new C.er("vivo","vivo X300 Pro","\ud83d\udcf1",A.cY,"A premium vivo phone with a pro camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A big camera sensor and a special lens system make sharp photos and portraits.")
D.eNn=new C.er("ereader","Kindle Scribe","\ud83d\udcd6",A.bu,"A paper-like screen you can read in sunlight and write on. It sips power: 3 to 5.5 volts. The + dot goes to the battery +.","Tiny black and white capsules move up and down to make the page. It only uses power to change the page.")
D.eMq=new C.er("laptop","MacBook Pro M5 Max","\ud83d\udcbb",A.ci,"A top laptop with a bright screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +. Tap it 3 times to open its desktop, 4 times to make it bigger.","A very fast chip, a bright mini LED screen and a big battery in a thin aluminium case.")
D.eMV=new C.er("imac","iMac 32 inch","\ud83d\udda5\ufe0f",A.cJ,"A beautiful all-in-one computer with a big screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +.","The whole computer is hidden behind the screen, which is only a few millimetres thick.")
D.eMN=new C.er("monitor","Pro Display XDR 8K","\ud83d\udda5\ufe0f",A.be,"A studio monitor with a huge, super sharp screen. Needs 8 to 14 volts. The + dot goes to the battery +.","Thousands of LED zones give very bright whites and deep blacks, with millions of pixels.")
D.eMB=new C.er("projector","Sony Laser Projector","\ud83d\udcfd\ufe0f",A.eL,"Throws a giant picture onto a wall using a laser light. Needs 8 to 14 volts. The + dot goes to the battery +.","A laser lights up a glowing plate, and a lens spreads the picture across the wall.")
D.eMK=new C.er("carscreen","Luxury car touchscreen","\ud83d\ude98",A.aD,"The big screen in a luxury car with a map and the speed. Needs 9 to 14 volts: a 12 volt car battery. The + dot goes to the battery +.","A touch screen made to survive heat, cold and bumps, joined to the car computer.")
D.eNq=new C.er("vision","Apple Vision Pro","\ud83e\udd7d",A.bj,"Goggles with two tiny screens, one for each eye. Needs 5 to 9.5 volts. The + dot goes to the battery +.","Two screens with more pixels than a TV each sit very close to your eyes behind special lenses.")
D.Uk=w([D.eMI,D.eMO,D.eNs,D.eN4,D.eMA,D.eN2,D.eNx,D.eNe,D.eMT,D.eNu,D.eMs,D.eNf,D.eNh,D.eMQ,D.eMU,D.eNb,D.eMJ,D.eN6,D.eMZ,D.eMW,D.eMz,D.eMG,D.eMM,D.eNz,D.eNo,D.eN1,D.eMF,D.eNy,D.eNB,D.eMv,D.eNC,D.eMD,D.eMP,D.eN_,D.eMx,D.eNp,D.eMX,D.eMC,D.eN0,D.eNm,D.eMy,D.eNg,D.eML,D.eNa,D.eNr,D.eMw,D.eN5,D.eNd,D.eNw,D.eMu,D.eNA,D.eNl,D.eN7,D.eNj,D.eME,D.eNv,D.eMr,D.eMY,D.eMR,D.eNc,D.eMt,D.eMH,D.eNt,D.eN8,D.eN3,D.eNk,D.eMS,D.eN9,D.eNi,D.eNn,D.eMq,D.eMV,D.eMN,D.eMB,D.eMK,D.eNq],B.as("N<er>"))
D.dxK=w([5,10,15,25,45,60],x.t)
D.dyb=w([-0.045,0.03,-0.015],x.n)
D.aFB=w(["WOW","YES","BOOM","LOVE","GO!","\u2728"],x.s)
D.vZ=w([0.05,0.2,0.35],x.n)
D.aFF=w([A.d1,A.iO,A.v6,A.GZ],x.O)
D.bdD=new B.ac(0,A.G,A.i2,A.dQ,6)
D.dBi=w([D.bdD],x.V)
D.eU7=new B.y(0,"AND")
D.eV3=new B.y(1,"Adder")
D.eVJ=new B.y(2,"Blinker")
D.eWh=new B.y(3,"Memory")
D.dC6=w([D.eU7,D.eV3,D.eVJ,D.eWh],x.L)
D.aFP=w([-104,0,104],x.n)
D.aFR=w([-14,3],x.n)
D.dD7=w([-8,0,8],x.n)
D.aFZ=w([-92,0,92],x.n)
D.dDC=w(["\ud83d\udc36","\ud83d\udc31","\ud83e\udd81","\ud83d\udc38","\ud83d\udc3c","\ud83e\udd8a","\ud83d\udc35","\ud83d\udc27","\ud83e\udd84","\ud83d\udc22","\ud83d\udc19","\ud83e\udd8b","\ud83c\udf4e","\ud83c\udf4c","\ud83c\udf49","\ud83d\ude80","\u26bd","\ud83c\udfb8"],x.s)
D.fxp=new C.vU("Small tank","Light, but runs dry quickly.",0.2,0.7)
D.fxw=new C.vU("Medium tank","Balanced.",0.35,1)
D.fxv=new C.vU("Large tank","Lots of fuel, but fuel is heavy to carry.",0.6,1.5)
D.UA=w([D.fxp,D.fxw,D.fxv],x._)
D.or=w([0.04,0.2,0.36],x.n)
D.aGb=w([0,0.15,0,1.6,1,0.6,0.8],x.n)
D.fov=new B.aW(D.b5J,"Fold",V.atM)
D.fno=new B.aW(D.afT,"Flip",A.DY)
D.bVG=new B.a_(62889,"MaterialIcons",!1)
D.foU=new B.aW(D.b5K,"Rise",D.bVG)
D.atZ=new B.a_(983870,"MaterialIcons",!1)
D.fkG=new B.aW(D.afU,"Assemble",D.atZ)
D.fkT=new B.aW(D.b5L,"Spin",D.asq)
D.fkN=new B.aW(D.b5M,"Pop",A.kp)
D.dFo=w([D.fov,D.fno,D.foU,D.fkG,D.fkT,D.fkN],B.as("N<+(LX,n,a_)>"))
D.aGg=w([A.c8,A.eL,A.bv,A.aH,A.bj,A.c3],x.O)
D.dFR=w(["How does it work?","Why is it not working?","What is the most important part?"],x.s)
D.dH_=w([3,4.5,5,6,9],x.n)
D.bei=new B.ac(0,A.G,A.bc,A.J,16)
D.dHu=w([D.bei],x.V)
D.hfl=new B.D("\ud83e\uddcd",null,T.M8,null,null,null,null,null,null,null,null,null)
D.cgP=new B.Ju(5,null,null,A.bz,A.c8,null,null,null,null)
D.fEA=new B.a4(150,null,D.cgP,null)
D.fX8=new B.H(!0,A.ab,null,null,null,null,14,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiI=new B.D("Getting the body ready...",null,D.fX8,null,null,null,null,null,null,null,null,null)
D.hfo=new B.D("Real 3D anatomy, kept on your phone",null,Af.yj,null,null,null,null,null,null,null,null,null)
D.dHy=w([D.hfl,A.az,D.fEA,A.ae,D.hiI,A.at,D.hfo],x.p)
D.dI8=w(["solar","turbine","crank","pot"],x.s)
D.dIE=w([0,0.35,0.75,1],x.n)
D.dKa=w(["volts","level","ohms","on"],x.s)
D.bq3=new B.u(1,0.23137254901960785,0.43529411764705883,0.8470588235294118,A.q)
D.bB5=new B.u(1,0.0392156862745098,0.10196078431372549,0.25098039215686274,A.q)
D.dKd=w([A.alD,D.bq3,A.m2,D.bB5],x.O)
D.dLO=w([A.k2,A.Ar,A.Ab,A.rD,A.Eh,A.rF,A.Ap,A.mK,A.iy,A.om,A.fT,A.eb,A.hS,A.ij,A.m9,A.kT,A.rE,A.qi,A.lI,A.Iz,A.vL,A.DX,A.DV,A.Ru,A.Iy,A.E7,A.R5,A.at9,H.atV,A.kp],x.x)
D.eCj={switch:0,clock:1,and:2,or:3,xor:4,nand:5,nor:6,not:7,led:8,buzzer:9}
D.hUp=new C.z7("Switch",F.pb,A.bw,0,"Tap it to turn it ON or OFF.")
D.hUl=new C.z7("Blinker",A.mJ,A.bv,0,"Turns itself ON and OFF. Tap to change the speed.")
D.hUm=new C.z7("AND",D.atZ,A.cx,2,"ON only when BOTH inputs are ON.")
D.bXc=new B.a_(63671,"MaterialIcons",!1)
D.hUk=new C.z7("OR",D.bXc,A.bj,2,"ON when EITHER input is ON.")
D.hUn=new C.z7("XOR",A.a4P,A.c8,2,"ON when the inputs are DIFFERENT.")
D.hUh=new C.z7("NAND",A.tX,A.aH,2,"OFF only when BOTH inputs are ON.")
D.bWh=new B.a_(63176,"MaterialIcons",!1)
D.hUi=new C.z7("NOR",D.bWh,A.fO,2,"ON only when BOTH inputs are OFF.")
D.hUj=new C.z7("NOT",W.E9,A.cY,1,"Flips the signal: ON becomes OFF.")
D.hUo=new C.z7("Light",A5.lh,A.eL,1,"Glows when its input is ON.")
D.hUq=new C.z7("Buzzer",R.ol,A.c3,1,"Beeps while its input is ON.")
D.B5=new B.bl(D.eCj,[D.hUp,D.hUl,D.hUm,D.hUk,D.hUn,D.hUh,D.hUi,D.hUj,D.hUo,D.hUq],B.as("bl<n,z7>"))
D.eEc={tv:0,lgtv:1,sonytv:2,appletv:3,bangtv:4,phone:5,iphonefold:6,galaxy:7,zfold:8,pixel:9,xiaomi:10,huawei:11,oppo:12,honor:13,vivo:14,tablet:15,ereader:16,laptop:17,imac:18,monitor:19,projector:20,carscreen:21,vision:22,smartwatch:23}
D.Bx=new C.KU(0,"tv")
D.fz3=new C.mx("Samsung Neo QLED 8K",D.Bx,F.za,A.aH)
D.fyU=new C.mx("LG OLED evo G5",D.Bx,A.eE,A.hL)
D.fyL=new C.mx("Sony Bravia 9",D.Bx,A.tl,A.bu)
D.fyP=new C.mx("Apple TV 4K",D.Bx,A.dW,A.bP)
D.fyM=new C.mx("Bang and Olufsen Beovision",D.Bx,F.Cz,F.wX)
D.ace=new C.KU(1,"iphone")
D.aVX=new C.mx("iPhone 18 Pro Max",D.ace,D.anc,A.ci)
D.Bz=new C.KU(3,"fold")
D.bBj=new B.u(1,0.6039215686274509,0.5843137254901961,0.5607843137254902,A.q)
D.fyZ=new C.mx("iPhone Fold",D.Bz,D.bBj,A.b4)
D.By=new C.KU(2,"android")
D.fz_=new C.mx("Samsung Galaxy S26 Ultra",D.By,F.NK,A.dj)
D.btB=new B.u(1,0.23137254901960785,0.25098039215686274,0.2823529411764706,A.q)
D.fyS=new C.mx("Samsung Galaxy Z Fold7",D.Bz,D.btB,A.cJ)
D.fyO=new C.mx("Google Pixel 10 Pro XL",D.By,A.d1,A.bk)
D.fyW=new C.mx("Xiaomi 16 Ultra",D.By,A.iv,A.cj)
D.fyR=new C.mx("Huawei Mate 80 Pro Max",D.By,A.ev,A.aD)
D.fyN=new C.mx("OPPO Find X9 Ultra",D.By,A.el,A.bf)
D.fz5=new C.mx("Honor Magic V5",D.Bz,A.di,A.cx)
D.fyT=new C.mx("vivo X300 Pro",D.By,A.h0,A.cY)
D.aVY=new C.KU(4,"tablet")
D.fyY=new C.mx("iPad Pro M5",D.aVY,A.d1,A.aH)
D.acf=new C.KU(5,"reader")
D.fz6=new C.mx("Kindle Scribe",D.acf,A.cU,A.bu)
D.y6=new C.KU(6,"computer")
D.fyX=new C.mx("MacBook Pro M5 Max",D.y6,A.d1,A.ci)
D.fz2=new C.mx("iMac 32 inch",D.y6,A.bP,A.cJ)
D.fyV=new C.mx("Pro Display XDR 8K",D.y6,A.iv,A.be)
D.fyQ=new C.mx("Sony Laser Projector",D.y6,A.cu,A.eL)
D.fz0=new C.mx("Luxury car touchscreen",D.y6,M.nl,A.aD)
D.fz4=new C.mx("Apple Vision Pro",D.y6,A.cy,A.bj)
D.fz1=new C.mx("Apple Watch Ultra",D.Bz,F.Cz,A.bv)
D.mQ=new B.bl(D.eEc,[D.fz3,D.fyU,D.fyL,D.fyP,D.fyM,D.aVX,D.fyZ,D.fz_,D.fyS,D.fyO,D.fyW,D.fyR,D.fyN,D.fz5,D.fyT,D.fyY,D.fz6,D.fyX,D.fz2,D.fyV,D.fyQ,D.fz0,D.fz4,D.fz1],B.as("bl<n,mx>"))
D.d8H=w([A.z],x.M)
D.d9c=w([A.ax,A.aC],x.M)
D.dkk=w([A.ax,A.z,A.aC],x.M)
D.dm4=w([A.ax,A.lW,A.z,A.lu,A.aC],x.M)
D.dC2=w([A.ax,A.lW,A.a5,A.a9,A.lu,A.aC],x.M)
D.dR_=new B.d2([1,D.d8H,2,D.d9c,3,D.dkk,4,A.aGS,5,D.dm4,6,D.dC2],B.as("d2<G,ah<dm>>"))
D.eF0={Calm:0,Box:1,Sleep:2}
D.cQ_=w([4,2,6,0],x.n)
D.cQ6=w([4,4,4,4],x.n)
D.cQ7=w([4,7,8,0],x.n)
D.V2=new B.bl(D.eF0,[D.cQ_,D.cQ6,D.cQ7],B.as("bl<n,ah<F>>"))
D.eCw={beat:0,button:1,dice:2,delay:3,echo:4,toggle:5,count3:6,chance:7,light:8,burst:9,ripple:10,ball:11,comet:12,shake:13,pop:14,wash:15}
D.yK=new C.a2Y(0,"source")
D.dlt=w(["every 1.4s","every 0.8s","every 0.45s","every 2.4s"],x.s)
D.i09=new C.qV("Clock",A.mJ,D.yK,A.bv,D.dlt)
D.i05=new C.qV("Button",A.Ec,D.yK,A.aQ,A.M)
D.dHc=w(["random","quick","slow"],x.s)
D.i0g=new C.qV("Dice",A.oe,D.yK,A.c8,D.dHc)
D.bWP=new B.a_(63484,"MaterialIcons",!1)
D.Gm=new C.a2Y(1,"logic")
D.dMM=w(["0.25s","0.45s","0.9s","1.5s"],x.s)
D.i0c=new C.qV("Delay",D.bWP,D.Gm,A.cx,D.dMM)
D.dxS=w(["fast","mid","slow"],x.s)
D.i0h=new C.qV("Echo",A.atq,D.Gm,A.bj,D.dxS)
D.i0e=new C.qV("Every 2nd",W.E9,D.Gm,A.fO,A.M)
D.bWw=new B.a_(63309,"MaterialIcons",!1)
D.i0b=new C.qV("Every 3rd",D.bWw,D.Gm,A.aH,A.M)
D.ch9=w(["50%","25%","75%"],x.s)
D.i0j=new C.qV("Chance",A8.au0,D.Gm,A.cY,D.ch9)
D.t7=new C.a2Y(2,"out")
D.i07=new C.qV("Light",A5.lh,D.t7,A.eL,A.M)
D.i08=new C.qV("Burst",A.kp,D.t7,A.c8,A.M)
D.i06=new C.qV("Ripple",A.Aw,D.t7,A.be,A.M)
D.i0f=new C.qV("Ball",A.atD,D.t7,A.cY,A.M)
D.i0d=new C.qV("Comet",A.om,D.t7,A.bj,A.M)
D.bYk=new B.a_(983669,"MaterialIcons",!1)
D.i0i=new C.qV("Shake",D.bYk,D.t7,A.c3,A.M)
D.i0k=new C.qV("Pop",A.DU,D.t7,A.bf,A.M)
D.i0a=new C.qV("Wash",A.R9,D.t7,A.oP,A.M)
D.nx=new B.bl(D.eCw,[D.i09,D.i05,D.i0g,D.i0c,D.i0h,D.i0e,D.i0b,D.i0j,D.i07,D.i08,D.i06,D.i0f,D.i0d,D.i0i,D.i0k,D.i0a],B.as("bl<n,qV>"))
D.eCY={fridge:0,washer:1,blender:2,drone:3,drill:4,torch:5,neon:6,microwave:7,doorbell:8,camera:9,console:10,heartmon:11,aquarium:12,lighthouse:13,discoball:14,robot:15,toaster:16,ledstrip:17,pump:18,hairdryer:19,headphones:20,smartwatch:21,tablet:22,lgtv:23,sonytv:24,appletv:25,bangtv:26,iphonefold:27,galaxy:28,zfold:29,pixel:30,xiaomi:31,huawei:32,oppo:33,honor:34,vivo:35,ereader:36,laptop:37,imac:38,monitor:39,projector:40,carscreen:41,vision:42,radio:43,tv:44,fan:45,speaker:46,clock:47,calculator:48,phone:49,router:50,siren:51,toycar:52,lamp:53,lights:54,kettle:55}
D.bE6=new C.ha(20,4,13,!1)
D.bEx=new C.ha(14,5,13.5,!1)
D.bEo=new C.ha(9,2.4,10,!1)
D.bEC=new C.ha(7,5,12.5,!1)
D.bEr=new C.ha(8,3.5,12,!1)
D.bE2=new C.ha(15,2,6,!1)
D.bEA=new C.ha(45,6,13.5,!0)
D.bEi=new C.ha(10,8,13.5,!1)
D.bEa=new C.ha(25,3,12,!0)
D.bEg=new C.ha(35,4,12,!0)
D.bEh=new C.ha(40,4.5,9.5,!0)
D.bEj=new C.ha(55,3,9,!0)
D.bE3=new C.ha(18,3,9,!1)
D.bEz=new C.ha(22,4,13.5,!1)
D.bEs=new C.ha(16,5,13.5,!1)
D.bEe=new C.ha(30,4,9,!0)
D.bEL=new C.ha(5,3.5,13,!1)
D.bEm=new C.ha(25,3,13.5,!0)
D.bEv=new C.ha(14,2.5,9,!1)
D.bEl=new C.ha(6,6,13,!1)
D.bED=new C.ha(30,1.2,5,!0)
D.bEK=new C.ha(35,3,4.5,!0)
D.bEG=new C.ha(20,4.5,7.5,!0)
D.bEk=new C.ha(55,5.5,13.5,!0)
D.bE1=new C.ha(45,5.5,13.5,!0)
D.bEw=new C.ha(40,5.5,13.5,!0)
D.bEJ=new C.ha(60,6,13.5,!0)
D.anI=new C.ha(28,4,7,!0)
D.HQ=new C.ha(25,4,7,!0)
D.bEd=new C.ha(30,4,7,!0)
D.bE8=new C.ha(22,4,7,!0)
D.bE9=new C.ha(24,4,7,!0)
D.bEn=new C.ha(60,3,5.5,!0)
D.bE4=new C.ha(18,9,14,!0)
D.bEb=new C.ha(25,9,14,!0)
D.anJ=new C.ha(30,8,14,!0)
D.bE7=new C.ha(20,8,14,!0)
D.bEf=new C.ha(30,9,14,!0)
D.bEE=new C.ha(22,5,9.5,!0)
D.bE5=new C.ha(30,2.5,10.5,!0)
D.bEt=new C.ha(50,5.5,13.5,!0)
D.bEI=new C.ha(12,2,9.5,!1)
D.bEq=new C.ha(16,1.3,9.5,!0)
D.bEB=new C.ha(40,2.5,7,!0)
D.bEH=new C.ha(60,1.2,4.8,!0)
D.bEF=new C.ha(18,5,13.5,!0)
D.bEy=new C.ha(8,2,9.5,!1)
D.bEp=new C.ha(12,2.5,8,!1)
D.bEc=new C.ha(20,3.5,13.5,!0)
D.bEu=new C.ha(3.5,3,13,!1)
D.B6=new B.bl(D.eCY,[D.bE6,D.bEx,D.bEo,D.bEC,D.bEr,D.bE2,D.bEA,D.bEi,D.bEa,D.bEg,D.bEh,D.bEj,D.bE3,D.bEz,D.bEs,D.bEe,D.bEL,D.bEm,D.bEv,D.bEl,D.bED,D.bEK,D.bEG,D.bEk,D.bE1,D.bEw,D.bEJ,D.anI,D.HQ,D.bEd,D.HQ,D.bE8,D.HQ,D.bE9,D.anI,D.HQ,D.bEn,D.bE4,D.bEb,D.anJ,D.bE7,D.bEf,D.bEE,D.bE5,D.bEt,D.bEI,D.bEq,D.bEB,D.bEH,D.HQ,D.anJ,D.bEF,D.bEy,D.bEp,D.bEc,D.bEu],B.as("bl<n,ha>"))
D.eCt={"Adrenal glands":0,"Pituitary gland":1,Thymus:2,Tongue:3,"Voice box":4,"Spinal discs":5,Teeth:6,"Back muscles":7,"Chest wall muscles":8,"Face muscles":9,"Foot muscles":10,"Hip muscles":11,"Inner thigh muscles":12,"Pelvic floor":13,"Rotator cuff":14,Arteries:15,Veins:16,"Heart vessels":17,Skin:18,Head:19,Hair:20,Eyes:21,Ears:22,Nose:23,Lips:24,Neck:25,"Chest and belly":26,Arms:27,Hands:28,Legs:29,Feet:30,"Neck muscles":31,Trapezius:32,Deltoids:33,Pectorals:34,Biceps:35,Triceps:36,"Forearm muscles":37,Abs:38,Obliques:39,Latissimus:40,Glutes:41,Quadriceps:42,Hamstrings:43,Calves:44,"Shin muscles":45,Brain:46,Thyroid:47,Windpipe:48,"Food pipe":49,Lungs:50,Heart:51,Diaphragm:52,Liver:53,Gallbladder:54,Stomach:55,Spleen:56,Pancreas:57,Kidneys:58,"Small intestine":59,"Large intestine":60,Bladder:61,"Spinal cord":62,Skull:63,Jaw:64,"Neck bones":65,"Chest spine":66,"Lower spine":67,Tailbone:68,Ribs:69,Breastbone:70,Collarbones:71,"Shoulder blades":72,"Upper arm bones":73,"Forearm bones":74,"Hand bones":75,Pelvis:76,"Thigh bones":77,Kneecaps:78,"Shin bones":79,"Foot bones":80,Aorta:81,"Vena cava":82,"Neck arteries":83,"Lung vessels":84,"Leg arteries":85}
D.fk9=new B.y("Hormones","Two small glands on top of the kidneys. They make adrenaline, the hormone that gets you ready to run or fight.")
D.eYw=new B.y("Hormones",'A pea-sized gland under the brain. It is the "master gland" that tells your other glands what to do.')
D.eYq=new B.y("Defence","A small gland behind the breastbone where young white blood cells learn to fight germs. It is biggest in children.")
D.faJ=new B.y("Senses","A strong muscle covered in about 10,000 taste buds. It helps you taste, chew, swallow and talk.")
D.fbI=new B.y("Breathing","The larynx holds your vocal cords. Air makes them buzz, and your mouth shapes the buzz into words. The epiglottis is a flap that stops food going down your windpipe.")
D.faF=new B.y("Frame","Soft, spongy cushions between your vertebrae. They absorb shocks when you walk and jump. You are slightly taller in the morning because the discs fill up with water at night.")
D.eWq=new B.y("Digestion","Adults have 32 teeth. The outside, called enamel, is the hardest substance in your body.")
D.f8m=new B.y("Movement","Many layers of muscles along your spine keep you standing tall and let you bend and twist.")
D.fki=new B.y("Breathing","Muscles between your ribs lift the rib cage to help you breathe in and out.")
D.fc4=new B.y("Movement","You have over 40 muscles in your face. A smile uses about 12 of them. Others move your eyes and jaw.")
D.f15=new B.y("Movement","Small muscles in your feet curl your toes and hold up the arch of your foot.")
D.eW4=new B.y("Movement","These lift your leg forward when you walk and keep your hips steady.")
D.f04=new B.y("Movement","They pull your legs together and help you balance.")
D.f26=new B.y("Movement","A sling of muscles at the bottom of your pelvis that holds up the organs above it.")
D.eYF=new B.y("Movement","Four small muscles that hold your arm bone in your shoulder socket and let you rotate your arm.")
D.fhg=new B.y("Blood","Strong tubes carrying fresh, oxygen-rich blood away from the heart to every part of you.")
D.fiD=new B.y("Blood","Tubes that bring used blood back to the heart. Tiny valves inside stop the blood flowing backwards.")
D.f86=new B.y("Blood","The coronary arteries and veins feed the heart muscle itself. The heart needs its own supply of blood to keep beating.")
D.fil=new B.y("Cover","Your biggest organ. It keeps water in and germs out, and sheds about 30,000 dead cells every minute.")
D.f6x=new B.y("Skin","Your head holds your brain, eyes, ears, nose and mouth. It weighs about 5 kg, as much as a bag of sugar.")
D.fcc=new B.y("Skin","You have about 100,000 hairs on your head. Each grows about a centimetre a month.")
D.eWb=new B.y("Senses","Your eyes turn light into signals for the brain. Each one sends the picture upside down and the brain flips it.")
D.f2u=new B.y("Senses","Ears hear sounds and also keep you balanced. The three tiny bones inside are the smallest in your body.")
D.fbR=new B.y("Senses","You can smell about a trillion different smells. Your nose also warms and cleans the air you breathe.")
D.f6V=new B.y("Senses","Your lips have lots of touch nerves and thin skin, which is why they are red.")
D.fiu=new B.y("Frame","Your neck holds your head up and carries the windpipe, food pipe, blood vessels and nerves.")
D.fa5=new B.y("Cover","Your trunk holds your heart, lungs and digestive system, protected by skin, muscle and bone.")
D.eWo=new B.y("Movement","Each arm has 30 bones. Your elbow bends one way and your shoulder moves in almost any direction.")
D.fcQ=new B.y("Touch","Each hand has 27 bones and thousands of touch sensors. Fingertips are some of the most sensitive spots.")
D.fgR=new B.y("Movement","Your legs have the biggest muscles and the longest bones in your body.")
D.feN=new B.y("Balance","Each foot has 26 bones and about 125,000 sweat glands. Together they carry your whole weight.")
D.eUk=new B.y("Movement","These muscles turn and tilt your head. Your head weighs as much as a bowling ball, so they work all day.")
D.f9N=new B.y("Movement","A big kite-shaped muscle across your upper back that lifts your shoulders and moves your head.")
D.f9S=new B.y("Movement","The round caps of your shoulders. They lift your arms in every direction.")
D.f3i=new B.y("Movement","The chest muscles push your arms forward, like when you push a door.")
D.eYX=new B.y("Movement","The biceps bends your elbow. When a muscle works it gets shorter and fatter.")
D.f1T=new B.y("Movement","The triceps straightens your elbow. It works opposite the biceps: muscles can only pull, so they come in pairs.")
D.f8A=new B.y("Movement","Long muscles in your forearm pull on tendons that work your fingers, like puppet strings.")
D.ffG=new B.y("Movement","Your tummy muscles hold your body upright and help you bend and twist.")
D.fke=new B.y("Movement","The muscles at the sides of your waist that help you twist and lean.")
D.fc9=new B.y("Movement","The widest muscle in your back. It pulls your arms down, like when you swim or climb.")
D.eU_=new B.y("Movement","Your bottom muscles are the biggest in your body. They push you up stairs and keep you standing.")
D.f8N=new B.y("Movement","Four muscles at the front of your thigh. Together they are the strongest in your body for lifting weight.")
D.eUV=new B.y("Movement","The muscles at the back of your thigh that bend your knee when you run.")
D.ffW=new B.y("Movement","The calf muscle pushes you up on your toes when you walk, run and jump.")
D.fhc=new B.y("Movement","These lift your foot up so your toes do not drag on the ground.")
D.f9f=new B.y("Nerves","Weighs about 1.4 kg and uses a fifth of your energy. It has around 86 billion nerve cells and runs everything you do.")
D.fgc=new B.y("Hormones","A butterfly-shaped gland in your neck. It makes hormones that control how fast your body uses energy.")
D.eWd=new B.y("Breathing","The trachea carries air down to your lungs. Rings of tough cartilage keep it open.")
D.fhZ=new B.y("Digestion","The oesophagus squeezes food down to your stomach in waves, so you can swallow even upside down.")
D.f_p=new B.y("Breathing","You breathe about 20,000 times a day. Spread flat, your lungs would cover a tennis court.")
D.ffi=new B.y("Blood","About the size of your fist. It beats around 100,000 times a day and pumps blood round a track 100,000 km long.")
D.f2X=new B.y("Breathing","A dome-shaped muscle under your lungs. It pulls down to suck air in. A hiccup is it twitching.")
D.f6P=new B.y("Digestion","Cleans your blood and stores energy. It is the only organ that can grow back after damage.")
D.fcv=new B.y("Digestion","A small green pouch that stores bile, a juice that helps you digest fatty food.")
D.fi9=new B.y("Digestion","Acid in your stomach could dissolve metal, but a thick layer of mucus protects it.")
D.fi0=new B.y("Blood","Filters old blood cells and helps fight germs. You can live without it.")
D.fi4=new B.y("Digestion","Makes juices to digest food and insulin, a hormone that controls the sugar in your blood.")
D.f7p=new B.y("Cleaning","Clean about 180 litres of blood every day and turn the waste into urine.")
D.fdu=new B.y("Digestion","About 6 metres long, folded up in your tummy. This is where most food is turned into energy for your blood.")
D.feK=new B.y("Digestion","Takes the water from what is left and makes the rest into waste. It is about 1.5 metres long.")
D.fhG=new B.y("Cleaning","A stretchy bag that holds urine. It can hold about half a litre.")
D.f9e=new B.y("Nerves","A thick rope of nerves inside your backbone. It carries messages between your brain and the rest of your body.")
D.f52=new B.y("Frame","Your skull is made of 22 bones that protect your brain. Only the jaw can move.")
D.f3L=new B.y("Frame","The only bone in your skull that moves. You use it to chew, talk and smile.")
D.f9H=new B.y("Frame","Seven small bones called cervical vertebrae. A giraffe has seven too, just much longer!")
D.fco=new B.y("Frame","Twelve vertebrae that each hold a pair of ribs.")
D.f5C=new B.y("Frame","Five big, strong vertebrae that carry most of your upper body's weight.")
D.f6k=new B.y("Frame","The sacrum and coccyx. The tailbone is what is left of a tail from our far-off ancestors.")
D.f_O=new B.y("Frame","You have 12 pairs of ribs. They make a cage that protects your heart and lungs and moves when you breathe.")
D.fh8=new B.y("Frame","The sternum is a flat bone in the middle of your chest that holds your ribs together at the front.")
D.f0F=new B.y("Frame","The most often broken bone, and the only long bone that lies sideways.")
D.eUS=new B.y("Frame","Two flat triangle bones on your back that let your arms swing in a big circle.")
D.f3h=new B.y("Frame",'The humerus. The bump at its end is the "funny bone": really a nerve that gets squashed.')
D.eUN=new B.y("Frame","Two bones, the radius and ulna, that twist round each other when you turn your hand over.")
D.eZs=new B.y("Frame","Eight small wrist bones plus the long bones of your palm and fingers: 27 in all.")
D.f3m=new B.y("Frame","The hip bones carry your body's weight and protect organs in your tummy.")
D.f0O=new B.y("Frame","The femur is the longest and strongest bone in your body, about a quarter of your height.")
D.fcM=new B.y("Frame","A small bone that shields your knee joint, like a built-in knee pad.")
D.f29=new B.y("Frame","The tibia carries most of your weight below the knee. The thin fibula next to it helps hold the ankle steady.")
D.fjU=new B.y("Frame","Seven ankle bones and long toe bones. Your big toe is important for balance.")
D.f3V=new B.y("Blood","The biggest artery, about as wide as a garden hose. It carries fresh blood from the heart to the whole body.")
D.f7g=new B.y("Blood","The biggest vein. It brings used blood from the body back to the heart.")
D.fae=new B.y("Blood","The carotid arteries take blood to your brain. You can feel your pulse here.")
D.f0Y=new B.y("Blood","These carry blood to the lungs to pick up oxygen, and back to the heart.")
D.f0H=new B.y("Blood","Blood vessels that feed your legs. If you laid all your blood vessels end to end they would go round the Earth twice.")
D.dSb=new B.bl(D.eCt,[D.fk9,D.eYw,D.eYq,D.faJ,D.fbI,D.faF,D.eWq,D.f8m,D.fki,D.fc4,D.f15,D.eW4,D.f04,D.f26,D.eYF,D.fhg,D.fiD,D.f86,D.fil,D.f6x,D.fcc,D.eWb,D.f2u,D.fbR,D.f6V,D.fiu,D.fa5,D.eWo,D.fcQ,D.fgR,D.feN,D.eUk,D.f9N,D.f9S,D.f3i,D.eYX,D.f1T,D.f8A,D.ffG,D.fke,D.fc9,D.eU_,D.f8N,D.eUV,D.ffW,D.fhc,D.f9f,D.fgc,D.eWd,D.fhZ,D.f_p,D.ffi,D.f2X,D.f6P,D.fcv,D.fi9,D.fi0,D.fi4,D.f7p,D.fdu,D.feK,D.fhG,D.f9e,D.f52,D.f3L,D.f9H,D.fco,D.f5C,D.f6k,D.f_O,D.fh8,D.f0F,D.eUS,D.f3h,D.eUN,D.eZs,D.f3m,D.f0O,D.fcM,D.f29,D.fjU,D.f3V,D.f7g,D.fae,D.f0Y,D.f0H],B.as("bl<n,+(n,n)>"))
D.e04=new C.WD(null)
D.e0h=new C.WE(null)
D.e2l=new C.WK(null)
D.e7j=new C.Xk(null)
D.e7n=new C.Xl(null)
D.e7W=new C.Xt(null)
D.ebR=new C.Y6(null)
D.ecO=new C.Y7(null)
D.egX=new C.Yd(null)
D.ewQ=new C.Ye(null)
D.ewT=new C.Yj(null)
D.ez2=new C.YD(null)
D.ez3=new C.ab4(null)
D.eB6=new C.YM(null)
D.eFf=new B.m(0,118)
D.eFg=new B.m(0,13)
D.eFh=new B.m(0,17)
D.eFk=new B.m(0,330)
D.eFr=new B.m(0,-17)
D.eFs=new B.m(0,-18)
D.eFt=new B.m(0,-19)
D.eFv=new B.m(0,-28)
D.eFx=new B.m(0,-31)
D.eFy=new B.m(0,-32)
D.eFE=new B.m(-9.5,-11)
D.eFH=new B.m(10,20)
D.eFK=new B.m(10,-13)
D.eFM=new B.m(10,-22)
D.eFN=new B.m(10,-4)
D.eFR=new B.m(11,0)
D.ab1=new B.m(11,8)
D.eFX=new B.m(12,2)
D.eFY=new B.m(14,0)
D.eFZ=new B.m(14,12)
D.aPl=new B.m(14,8)
D.eG_=new B.m(14,-17)
D.aPn=new B.m(14,-3)
D.aPo=new B.m(14,-4)
D.eG2=new B.m(15,0)
D.eG3=new B.m(15,-12)
D.eG6=new B.m(16,-8)
D.eG7=new B.m(18,14)
D.aPu=new B.m(20,0)
D.eGf=new B.m(20,15)
D.eGg=new B.m(20,-3)
D.eGh=new B.m(21,8)
D.eGi=new B.m(21,-36)
D.eGm=new B.m(22,10)
D.aPw=new B.m(22,8)
D.eGn=new B.m(22,-25)
D.eGo=new B.m(24,0)
D.eGp=new B.m(24,2)
D.eGs=new B.m(24,-18)
D.eGt=new B.m(24,-22)
D.eGx=new B.m(25,8)
D.eGy=new B.m(26,0)
D.eGC=new B.m(28,-30)
D.eGJ=new B.m(30,18)
D.eGK=new B.m(30,2)
D.eGN=new B.m(31,19)
D.eGP=new B.m(32,0)
D.aPA=new B.m(34,0)
D.aPB=new B.m(34,-32)
D.KS=new B.m(36,0)
D.eH1=new B.m(3,-1)
D.eH4=new B.m(40,3)
D.eHi=new B.m(4,11)
D.eHl=new B.m(4,-2)
D.eHp=new B.m(5,0)
D.eHq=new B.m(5,17)
D.eHr=new B.m(5,6)
D.eHw=new B.m(6,11)
D.eHy=new B.m(7,-19)
D.eHE=new B.m(8,7)
D.eHF=new B.m(8,-10)
D.eHG=new B.m(8,-14)
D.aPG=new B.m(9,0)
D.eHR=new B.m(-20.5,-17.6)
D.eHU=new B.m(-2.6,-1)
D.eI3=new B.m(2.6,1)
D.eIc=new B.m(-9,12.2)
D.eIQ=new B.m(-10,12)
D.aPP=new B.m(-10,4)
D.eIU=new B.m(-11,0)
D.eIW=new B.m(-11,-34)
D.eJ_=new B.m(-12,-5)
D.eJ0=new B.m(-14,0)
D.eJ1=new B.m(-14,13)
D.eJ2=new B.m(-14,-19)
D.eJ4=new B.m(-14,-23)
D.eJ5=new B.m(-15,6)
D.eJ8=new B.m(-16,14)
D.eJa=new B.m(-16,-8)
D.eJb=new B.m(-17,10)
D.eJc=new B.m(-17,-18)
D.eJd=new B.m(-17,-8)
D.eJf=new B.m(-18,20)
D.eJg=new B.m(-18,-9)
D.aPS=new B.m(-20,0)
D.eJi=new B.m(-20,16)
D.eJj=new B.m(-20,-9)
D.VY=new B.m(-22,8)
D.eJk=new B.m(-22,-10)
D.eJl=new B.m(-24,10)
D.eJm=new B.m(-24,11)
D.eJn=new B.m(-24,14)
D.eJo=new B.m(-24,-22)
D.eJq=new B.m(-25,-11)
D.eJr=new B.m(-26,0)
D.eJs=new B.m(-26,-18)
D.eJt=new B.m(-27,-24)
D.eJu=new B.m(-28,-36)
D.eJv=new B.m(-2,9)
D.eJw=new B.m(-2,-10)
D.eJx=new B.m(-2,-20)
D.eJA=new B.m(-2,-9)
D.eJC=new B.m(-32,0)
D.aPU=new B.m(-34,0)
D.eJH=new B.m(-40,3)
D.eJJ=new B.m(-4,11)
D.eJK=new B.m(-4,-17)
D.eJL=new B.m(-4,-2)
D.eJP=new B.m(-5,0)
D.eJQ=new B.m(-5,20)
D.eJR=new B.m(-5,6)
D.eJS=new B.m(-6,6)
D.eJT=new B.m(-6,-42)
D.aPW=new B.m(-7,-19)
D.eJV=new B.m(-7,-24)
D.eJW=new B.m(-8,-1)
D.eJZ=new B.m(-8,-9)
D.abb=new B.m(-9,0)
D.eK_=new B.m(-9,1)
D.eK1=new B.m(-9,-23)
D.h6p=new B.D("Thinking\u2026",null,N.hK,null,null,null,null,null,null,null,null,null)
D.eL3=new B.C(A.jF,D.h6p,null)
D.hnG=new B.D("Start from a ready-made board",null,A.fL,null,null,null,null,null,null,null,null,null)
D.eLi=new B.C(A.vn,D.hnG,null)
D.bMg=new B.Q(4,0,4,14)
D.h1p=new B.H(!0,A.aE,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7q=new B.D("Games and little helpers for a spare minute.",null,D.h1p,null,null,null,null,null,null,null,null,null)
D.eLw=new B.C(D.bMg,D.h7q,null)
D.dyC=w([A.hZ,A.bl],x.O)
D.eSM=new B.bX(A.z,0.5,A.w,null,0,D.dyC,null,null)
D.eSN=new B.bX(A.z,0.5,A.w,null,0,D.aGx,null,null)
D.dob=w([A.c,A.bQ],x.O)
D.eSP=new B.bX(A.z,0.5,A.w,null,0,D.dob,null,null)
D.dIp=w([A.bP,A.cy],x.O)
D.aUP=new B.bX(A.z,0.5,A.w,null,0,D.dIp,null,null)
D.d_k=w([A.c,A.bP],x.O)
D.eSU=new B.bX(A.n2,0.5,A.w,null,0,D.d_k,null,null)
D.bBn=new B.u(1,0.058823529411764705,0.043137254901960784,0.12156862745098039,A.q)
D.dGc=w([A.fB,D.bBn],x.O)
D.eSZ=new B.bX(A.n2,0.5,A.w,null,0,D.dGc,null,null)
D.cTe=w([A.d1,A.cu],x.O)
D.eT_=new B.bX(A.z,0.5,A.w,null,0,D.cTe,null,null)
D.d7r=w([A.hd,A.aQ,A.df],x.O)
D.eT2=new B.bX(A.n2,0.5,A.w,null,0,D.d7r,null,null)
D.dzn=w([A.cy,M.nl],x.O)
D.eT3=new B.bX(A.n2,0.5,A.w,null,0,D.dzn,null,null)
D.eT8=new B.bX(A.z,0.5,A.w,null,0,D.aCG,null,null)
D.dJn=w([A.cy,A.iq],x.O)
D.eTg=new B.bX(A.z,0.5,A.w,null,0,D.dJn,null,null)
D.dhw=w([A.iO,A.bl],x.O)
D.eTj=new B.bX(A.n2,0.5,A.w,null,0,D.dhw,null,null)
D.aUU=new B.aO(9,9)
D.eTp=new B.aO(1.4,1.4)
D.eTr=new B.aO(2.5,2.5)
D.fvu=new B.a5(10,-8,18,-2)
D.fvv=new B.a5(14,-14,20,14)
D.fvx=new B.a5(20,-2,30,2)
D.fvC=new B.a5(4,-13,30,-3)
D.fvI=new B.a5(8,-7,12,7)
D.fvW=new B.a5(-12,12,12,19)
D.fvX=new B.a5(-12,14,12,22)
D.fvY=new B.a5(-12,-22,12,8)
D.fvZ=new B.a5(-12,-25,12,19)
D.fw_=new B.a5(-12,-26,12,-6)
D.fw0=new B.a5(-12,-4,12,14)
D.fw2=new B.a5(-14,20,14,24)
D.fw3=new B.a5(-14,6,14,10)
D.fw4=new B.a5(-14,-17,14,15)
D.fw5=new B.a5(-14,-26,14,18)
D.fw6=new B.a5(-14,-26,14,-14)
D.fw7=new B.a5(-14,-4,14,20)
D.fw9=new B.a5(-15,-29,15,25)
D.fwa=new B.a5(-16,-16,16,16)
D.fwd=new B.a5(-16,-22,-9,18)
D.fwe=new B.a5(-16,-24,16,-10)
D.fwg=new B.a5(-16,-2,16,20)
D.fwi=new B.a5(-18,20,18,24)
D.fwj=new B.a5(-18,-18,18,20)
D.fwk=new B.a5(-20,12,20,22)
D.fwl=new B.a5(-20,-28,20,26)
D.fwm=new B.a5(-22,15,22,19)
D.aVD=new B.a5(-22,-26,22,24)
D.fwo=new B.a5(-24,-12,10,22)
D.fwp=new B.a5(-24,-14,22,8)
D.fwq=new B.a5(-24,-6,24,20)
D.aVE=new B.a5(-24,-9,24,9)
D.fwr=new B.a5(-25,14,25,19)
D.fws=new B.a5(-26,-14,14,8)
D.fwt=new B.a5(-26,-4,26,20)
D.fwu=new B.a5(-26,-6,4,6)
D.aVF=new B.a5(-28,-13,28,13)
D.fwv=new B.a5(-28,-16,28,16)
D.fww=new B.a5(-28,-16,28,8)
D.fwx=new B.a5(-28,-22,28,22)
D.fwy=new B.a5(-29,-11,29,11)
D.fwz=new B.a5(-30,-12,30,14)
D.fwA=new B.a5(-30,-14,0,14)
D.fwB=new B.a5(-30,-18,30,20)
D.fwC=new B.a5(-30,-28,30,14)
D.fwD=new B.a5(-30,-2,30,18)
D.fwE=new B.a5(-30,-4,30,18)
D.fwF=new B.a5(-32,-17,32,17)
D.fwG=new B.a5(-32,-28,32,18)
D.fwH=new B.a5(-33,-21,33,17)
D.fwI=new B.a5(-34,0,34,10)
D.fwJ=new B.a5(-34,14,34,26)
D.ac5=new B.a5(-34,-18,34,18)
D.fwK=new B.a5(-36,-24,36,20)
D.fwL=new B.a5(-38,-22,38,22)
D.fwN=new B.a5(-3,12,3,22)
D.fwO=new B.a5(-3,5,3,15)
D.fwS=new B.a5(-46,-34,46,28)
D.fwU=new B.a5(-48,-3,48,3)
D.fwX=new B.a5(-6,18,24,24)
D.fwY=new B.a5(-6,5,6,12)
D.fwZ=new B.a5(-6,-22,6,-15)
D.fx2=new B.a5(-9,-16,9,22)
D.fx3=new B.a5(-4.5,-24,4.5,-21.2)
D.fx5=new B.a5(14,-9,17.5,9)
D.eEl={bulb:0,led:1,motor:2,buzzer:3,heater:4}
D.aWM=new B.dc(D.eEl,5,x.Q)
D.eDN={fan:0,toycar:1,blender:2,drone:3,drill:4,washer:5,discoball:6,lighthouse:7,pump:8,hairdryer:9}
D.fAO=new B.dc(D.eDN,10,x.Q)
D.fD9=new B.av(24,44)
D.fDx=new B.av(54,38)
D.fDD=new B.av(66,38)
D.biZ=new B.fp(2,null,null,null,null,A.bj,null,null,null,null)
D.fEI=new B.a4(16,16,D.biZ,null)
D.aXS=new B.hI(3,12,12,0.82,null)
D.fRI=new B.H(!0,A.wT,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM_=new B.eI("\u26a1 SHORT CIRCUIT! Too much current. Add a load or a fuse.",null,null,A.cW,null,null,null,null,null,null,D.fRI)
D.fWX=new B.H(!0,A.kF,null,null,null,null,9.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM5=new B.eI("AI",null,null,A.cW,null,null,null,null,null,null,D.fWX)
D.fMn=new B.H(!0,A.c,null,null,null,null,110,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMV=new B.H(!0,A.br,null,null,null,null,15,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNi=new B.H(!0,A.cx,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOb=new B.H(!0,A.c,null,null,null,null,13.5,A.C,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOI=new B.H(!0,A.aR,null,null,null,null,12,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fBz=new B.d5(A.i2,A.dQ,6)
D.dry=w([D.fBz],B.as("N<d5>"))
D.fPJ=new B.H(!0,A.c,null,null,null,null,19,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.dry,null,null,null)
D.fPO=new B.H(!0,A.ek,null,null,null,null,12.5,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPT=new B.H(!0,A.bX,null,null,null,null,10.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQw=new B.H(!0,A.bX,null,null,null,null,9.5,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQE=new B.H(!0,A.aE,null,null,null,null,null,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRE=new B.H(!0,A.bX,null,null,null,null,9.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRM=new B.H(!0,A.c,null,null,null,null,60,A.u,null,-1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSi=new B.H(!0,A.aE,null,null,null,null,10.5,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSO=new B.H(!0,A.aQ,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fSR=new B.H(!0,A.c,null,null,null,null,10.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.aGV,null,null,null)
D.fSY=new B.H(!0,A.c,null,null,null,null,12.5,A.a7,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTI=new B.H(!0,A.bA,null,null,null,null,10.5,A.u,null,0.5,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fUR=new B.H(!0,A.va,null,null,null,null,12.5,A.O,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVv=new B.H(!0,A.bO,null,null,null,null,11.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVE=new B.H(!0,A.aE,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWs=new B.H(!0,A.mv,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWD=new B.H(!0,A.cy,null,null,null,null,9.5,null,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_7=new B.H(!0,A.c,null,null,null,null,9.5,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXP=new B.H(!0,A.j3,null,null,null,null,30,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fY8=new B.H(!0,A.bX,null,null,null,null,10.5,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYG=new B.H(!0,A.bf,null,null,null,null,30,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_e=new B.H(!0,A.v,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h_L=new B.H(!0,A.c,null,null,null,null,17,A.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h02=new B.H(!0,A.aQ,null,null,null,null,26,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0q=new B.H(!0,A.c,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0t=new B.H(!0,A.aQ,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h1G=new B.H(!0,A.va,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h22=new B.H(!0,A.bf,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPW=new B.H(!0,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2r=new B.D("\u26a0\ufe0f ",null,D.fPW,null,null,null,null,null,null,null,null,null)
D.h2E=new B.D("Drag to turn \xb7 pinch to zoom \xb7 tap a part to learn about it",null,Z.yn,null,null,null,null,null,null,null,null,null)
D.h4j=new B.D("Pick one, then change it and see what happens.",null,Z.yn,null,null,null,null,null,null,null,null,null)
D.fR9=new B.H(!0,A.ab,null,null,null,null,null,A.O,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5l=new B.D("What do you want to invent? Type it below, or tap an idea.",null,D.fR9,null,null,null,null,null,null,null,null,null)
D.fVq=new B.H(!0,A.c3,null,null,null,null,12.5,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h5T=new B.D("Burnt out! Press Repair.",null,D.fVq,null,null,null,null,null,null,null,null,null)
D.h70=new B.D("Back to building",null,null,null,null,null,null,null,null,null,null,null)
D.h7G=new B.D("\ud83c\udfc6 All challenges done! Keep inventing.",null,A.h8,null,null,null,null,null,null,null,null,null)
D.h8k=new B.D("Make it yours",null,A.js,null,null,null,null,null,null,null,null,null)
D.hbB=new B.D("5G",null,A4.aZr,null,null,null,null,null,null,null,null,null)
D.hcD=new B.D("Pick how big the screen is on the board",null,N.hK,null,null,null,null,null,null,null,null,null)
D.fYq=new B.H(!0,A.bX,null,null,null,null,9,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hcP=new B.D("WHAT HAPPENS",null,D.fYq,null,null,null,null,null,null,null,null,null)
D.heA=new B.D("Check",null,null,null,null,null,null,null,null,null,null,null)
D.hff=new B.D("Change the words and pictures on the three slabs.",null,Z.yn,null,null,null,null,null,null,null,null,null)
D.hfs=new B.D("All the parts and wires will be removed.",null,A.hJ,null,null,null,null,null,null,null,null,null)
D.hfN=new B.D("Let's go",null,null,null,null,null,null,null,null,null,null,null)
D.hgo=new B.D("Tap the crank on the board again and again to spin it faster.",null,N.hK,null,null,null,null,null,null,null,null,null)
D.hhD=new B.D("\ud83c\udfaf Challenges",null,A.dv,null,null,null,null,null,null,null,null,null)
D.hi9=new B.D("Remove this part",null,A2.aZ1,null,null,null,null,null,null,null,null,null)
D.hiu=new B.D("Clear the board?",null,A.dr,null,null,null,null,null,null,null,null,null)
D.fXQ=new B.H(!0,A.bv,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiM=new B.D("How the Lab works",null,D.fXQ,null,null,null,null,null,null,null,null,null)
D.fOo=new B.H(!0,A.c,null,null,null,null,16,A.u,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hj6=new B.D("Electronics Lab",null,D.fOo,null,null,null,null,A.a2,null,1,null,null)
D.hja=new B.D("?",null,S.b_E,null,null,null,null,null,null,null,null,null)
D.hky=new B.D("Ready-made circuits",null,A.dv,null,null,null,null,null,null,null,null,null)
D.hld=new B.D("Always 5 V out. The extra volts turn into heat, so a hungry gadget will make it too hot.",null,N.hK,null,null,null,null,null,null,null,null,null)
D.h07=new B.H(!0,A.aQ,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hoQ=new B.D("\u26a0 There is no air here, so a parachute will not work.",null,D.h07,null,null,null,null,null,null,null,null,null)
D.hq0=new B.D("Download the scene (GIF)",null,A.cL,null,null,null,null,null,null,null,null,null)
D.hq3=new B.D("The WHAT HAPPENS box at the top reads your machine back to you. Press the sparkle button for ready-made machines to learn from.",null,A2.aYX,null,null,null,null,null,null,null,null,null)
D.hqA=new B.D("NGMY",null,A.ws,null,null,null,null,null,null,null,null,null)
D.hqO=new B.D("You build a machine. A little light runs along the wires, and every part it touches does something.",null,Ah.M9,null,null,null,null,null,null,null,null,null)
D.hrc=new B.D("Tap it to change its setting. Drag from the right dot to connect.",null,A.mk,null,null,null,null,null,null,null,null,null)
D.hsj=new B.D("TOOLBOX",null,Ae.adu,null,null,null,null,null,null,null,null,null)
D.hQN=new B.b9("electronics-part-card",x.W)
D.hQP=new B.b9("device-learn-more",x.W)
D.hQV=new B.b9("device-remote",x.W)
D.hR_=new B.b9("device-picture",x.W)
D.hRL=new B.b9("electronics-part-about",x.W)
D.hRS=new B.b9("body-loading",x.W)
D.hRY=new B.b9("device-fullscreen",x.W)
D.hSk=new B.b9("core-protocol-back",x.W)
D.hSp=new B.b9("core-protocol-title-frame",x.W)})();(function staticFields(){$.hLN=null
$.hLJ=null
$.hLK=null
$.hT_=0
$.im8=B.S(x.N,B.as("iV"))
$.imI=B.S(x.N,B.as("iV"))
$.aS5=B.S(x.N,B.as("iV"))
$.hOB=A.aA})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"iVW","bKQ",()=>{var u="led"
return B.a([C.aCb("Both together","Make the light glow only when BOTH switches are ON.",2,new C.fFD(),u),C.aCb("Either one","Make the light glow when AT LEAST ONE switch is ON.",2,new C.fFE(),u),C.aCb("Opposites","Make the light glow when the two switches are DIFFERENT (one ON, one OFF).",2,new C.fFF(),u),C.aCb("Flip it","One switch only: make the light glow when the switch is OFF.",1,new C.fFM(),u),C.aCb("Not both","Make the light go OFF only when both switches are ON.",2,new C.fFN(),u),C.aCb("Safe lock","The buzzer must sound only when A is ON, B is ON and C is OFF.",3,new C.fFO(),"buzzer")],B.as("N<bgl>"))})
w($,"iWn","bKR",()=>B.a([C.Se("UNIVERSE","Earth, space and gravity",A.Rx,A.aH,new C.fG3()),C.Se("ELECTRONICS LAB","Batteries, wires, real circuits",An.vB,A.aH,new C.fG4()),C.Se("DISCOVERY LAB","Body Explorer: a real 3D human",D.bVJ,A.bf,new C.fG5()),C.Se("TOOLBOX","Converter, clock, games",H.asB,A.cY,new C.fG6()),C.Se("REACTION LAB","Wire parts together",A.Eg,A.bv,new C.fG7()),C.Se("SPARK PAINTER","Paint with light",A.Ix,A.c8,new C.fG8()),C.Se("ROCKET LANDER","Land softly on the pad",A.om,A.aH,new C.fG9()),C.Se("TITLE ANIMATOR","Make a moving title",A.xF,A.bw,new C.fGa()),C.Se("CIRCUIT LAB","Connect logic, learn it",A.a5d,A.cx,new C.fGb())],B.as("N<byU>")))
w($,"iYb","r5",()=>{var u,t,s=B.S(x.N,x.C)
for(u=0;u<76;++u){t=D.Uk[u]
s.n(0,t.a,t)}return s})
v($,"iqV","i1a",()=>B.aqM(0))
w($,"iVF","i1b",()=>{var u=B.hJi()
u.seG(0,A.c.j(0.06))
u.c=2.2
u.d=A.bI
return u})
w($,"iVX","akV",()=>B.a([C.H3("Light the bulb","You need a battery and a bulb joined in a loop. Wire the + of the battery to the bulb, and the bulb back to the battery.",new C.fFP()),C.H3("Make a flashlight","Add a switch into the loop, so you can turn the bulb on and off.",new C.fFQ()),C.H3("Spin the motor","A battery and a motor in a loop will make it spin.",new C.fFR()),C.H3("Light an LED safely","An LED burns out on its own. Put a resistor in the loop with it. Mind the + side of the LED!",new C.fFS()),C.H3("Light a bulb with no battery","Use a solar panel, a hand crank or a wind turbine instead of a battery.",new C.fFT()),C.H3("Play the radio","A radio needs about 3 volts or more. Try a 9 volt battery.",new C.fFG()),C.H3("Watch TV","A TV needs 6 volts or more. Set a battery to 12 volts, and wire the TV's + (left) dot towards the battery +.",new C.fFH()),C.H3("Charge a battery","A 1.5 V battery starts flat. Join it to a solar panel (+ to +, \u2212 to \u2212) until its charge bar is full.",new C.fFI()),C.H3("One battery, two gadgets","A TV needs 9 volts but a phone burns out. Use a step-down converter to give the phone 5 V from the same battery.",new C.fFJ()),C.H3("Protect a radio","Put a diode in the loop with a radio. It only lets electricity go one way.",new C.fFK()),C.H3("Make toast","A heater turns electricity into heat. Make it glow bright orange.",new C.fFL())],B.as("N<bgm>")))
w($,"iWp","i1E",()=>B.a([C.a3v("Spin the Wheel","Let luck decide","\ud83c\udfa1",A.aQ,A.cj,new C.fGj()),C.a3v("Focus Timer","Work, then rest","\u23f1\ufe0f",A.c3,A.bD,new C.fGk()),C.a3v("Breathe","Calm down in a minute","\ud83e\udee7",A.fO,A.cJ,new C.fGl()),C.a3v("Draw Pad","Sketch and share","\ud83c\udfa8",A.bH,A.b4,new C.fGm()),C.a3v("Memory Match","Find the pairs","\ud83c\udccf",A.aH,A.ci,new C.fGn()),C.a3v("Simon Sounds","Copy the tune","\ud83c\udfb5",A.bw,A.bk,new C.fGo()),C.a3v("Tip & Split","Share the bill","\ud83e\uddfe",A.bf,A.b8,new C.fGp()),C.a3v("Lucky Pocket","Dice, coin, number","\ud83c\udfb2",A.bj,A.aB,new C.fGq())],B.as("N<bAd>")))})()};
(a=>{a["Ue21xyS0TgVsED5bBoQX4manGBI="]=a.current})($__dart_deferred_initializers__);