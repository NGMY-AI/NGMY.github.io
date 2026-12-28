((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,V,A7,A3,P,A8,A9,T,A4,Aa,A5,U,R,W,Ab,Ac,M,Ad,Ae,Af,X,Y,Ag,Ah,Ai,Aj,S,Z,A_,Ak,Al,Am,A0,A1,An,E,I,G,L,Ao,Ap,Aq,A6,O,Q,Ar,As,K,F,N,C={
bDc(d){return C.id5(d)},
id5(d){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o
var $async$bDc=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.qT(B.nf(""),d,A.hR,null,null).d5(0,At.a1p),$async$bDc)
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
return B.i($async$bDc,v)},
ipD(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=d.toLowerCase()
for(w=null,v=0,u=0;u<19;++u){t=D.Ty[u]
for(s=t.e,r=s.length,q=0,p=0;p<r;++p){o=s[p]
if(B.dt(j,o,0))q+=o.length}if(q>v){v=q
w=t}}s=B.ag(y.f,!0,!1,!1,!1)
n=s.b.test(j)
if(n)w=A.d.f9(D.Ty,new C.fNB())
if(w==null)w=A.d.gH(D.Ty)
s=B.S(x.N,x.C)
for(r=w.c,m=r.length,u=0;u<r.length;r.length===m||(0,B.H)(r),++u){l=r[u].a
k=l[0]
l=$.qU().h(0,l[1])
l.toString
s.n(0,k,l)}m=B.a([],x.s)
for(l=r.length,u=0;u<r.length;r.length===l||(0,B.H)(r),++u){k=r[u].a
m.push("Add the "+s.h(0,k[0]).b.toLowerCase()+": "+A.d.gH(s.h(0,k[0]).e.split(". "))+".")}m.push("Join them with wires into one complete loop, so the current can go round and round.")
m.push("Switch on and watch it work!")
s=n?y.d:""
return new C.amb(w.a,w.b,m,w,s,!1)},
ij3(d){return'You are an electronics teacher for children and grown-ups, inside a circuit simulator. Design a circuit for this wish: "'+d+'".\n\nYou may ONLY use these part kinds (each has exactly 2 terminals, number 0 and 1; for battery, solar, crank and turbine terminal 0 is plus and 1 is minus; for led terminal 0 is the anode):\n'+new B.P(D.TY,new C.fBn(),x.bd).aJ(0,"\n")+'\n\nRules for a circuit that really works in the simulator:\n- Current needs a complete loop: from the plus of a power source, through the parts, and back to its minus.\n- A bulb works at about 3 volts and burns out above about 5 volts. A LED needs a resistor of at least 100 ohms or it burns out. A radio needs 3 volts or more. A TV needs 6 volts or more. Battery volts can be 1.5, 3, 4.5, 9 or 12. Solar, crank and wind give up to 5 volts (settings are 0 to 1).\n- Be truthful about physics. Energy cannot be made from nothing, so never promise a perpetual motion or free energy machine. If asked for one, say so kindly in "honest" and design the closest real thing that harvests energy from sunlight, wind, water or muscles (solar, crank, turbine) and optionally stores it in a capacitor.\n- Use at most 7 parts. Place them on a board with x and y from 0.15 to 0.85, in a neat row or two, spread out.\n\nReply with ONLY a JSON object, no markdown, in exactly this form:\n{"title":"short name","explain":"two or three simple sentences on how it works","honest":"" ,"steps":["short build step 1","step 2","..."],\n"parts":[{"id":"a","kind":"battery","x":0.2,"y":0.3,"volts":9},{"id":"b","kind":"switch","x":0.5,"y":0.3,"on":1}],\n"wires":[["a",0,"b",0],["b",1,"c",0]]}\nOptional part settings: volts, level (0 to 1), ohms, on (1 or 0). Make sure every wire is [partId, terminal, partId, terminal] and that the wires make complete loops.\n'},
iyp(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
if(b2==null)return b1
w=A.a.c8(b2,"{")
v=A.a.ow(b2,"}")
if(w<0||v<=w)return b1
try{u=x.f.a(A.R.aN(0,A.a.av(b2,w,v+1),b1))
t=B.a([],x.d)
a5=x.N
s=B.aT(a5)
r=0
for(a6=x.j,a7=J.aJ(a6.a(J.t(u,"parts"))),a8=x.i;a7.A();){q=a7.gN(a7)
p=B.v(J.t(q,"kind"))
o=B.v(J.t(q,"id"))
if(!$.qU().an(0,p)||J.eq(s,o)||J.aa(t)>=8)continue
J.bR(s,o)
n=B.S(a5,a8)
for(a9=0;a9<4;++a9){m=D.dGI[a9]
l=J.t(q,m)
if(typeof l=="number")J.aN(n,m,l)}k=A.h.D(typeof J.t(q,"x")=="number"?B.cZ(J.t(q,"x")):0.2+A.h.F(r,3)*0.3,0.16,0.84)
j=A.h.D(typeof J.t(q,"y")=="number"?B.cZ(J.t(q,"y")):0.25+A.h.ap(r,3)*0.3,0.1,0.9)
J.bR(t,new B.dX([o,p,k,j,n]));++r}if(J.aa(t)<2)return b1
i=B.a([],x.o)
for(a5=J.aJ(a6.a(J.t(u,"wires")));a5.A();){h=a5.gN(a5)
g=a6.a(h)
if(J.aa(g)<4)continue
f=B.v(J.t(g,0))
e=B.v(J.t(g,2))
d=A.n.D(A.h.M(B.cZ(J.t(g,1))),0,1)
a0=A.n.D(A.h.M(B.cZ(J.t(g,3))),0,1)
if(J.eq(s,f)&&J.eq(s,e)&&!J.z(f,e))J.bR(i,new B.aY([f,d,e,a0]))}if(J.aa(i)<2)return b1
d=x.s
a1=B.a([],d)
a0=x.R.a(J.t(u,"steps"))
a0=J.aJ(a0==null?A.bK:a0)
while(a0.A()){a2=a0.gN(a0)
J.bR(a1,B.v(a2))}a3=a1
a0=J.t(u,"title")
a0=B.v(a0==null?"My invention":a0)
a1=J.t(u,"explain")
a4=new C.nd(a0,B.v(a1==null?"":a1),t,i,A.M)
a0=a4.a
a1=a4.b
d=J.aa(a3)===0?B.a(["Add the parts.","Wire them into a loop.","Switch on!"],d):a3
a5=J.t(u,"honest")
a5=B.v(a5==null?"":a5)
return new C.amb(a0,a1,d,a4,a5,!0)}catch(b0){return b1}},
io8(d){var w,v,u=C.hq6()
d.C(u)
for(w=0;w<60;++w)u.wg(0,0.03333333333333333)
v=u.a
return A.d.aS(v,new C.fJB(u))&&!A.d.cD(v,new C.fJC())},
io7(d){var w,v,u,t,s,r,q,p,o,n,m,l=x.N,k=B.S(l,l)
for(l=d.a,w=l.length,v=0,u=0;u<l.length;l.length===w||(0,B.H)(l),++u){t=l[u];++v
k.n(0,t.a,$.qU().h(0,t.b).b+" #"+v)}w=x.s
s=B.a([],w)
for(r=l.length,u=0;u<l.length;l.length===r||(0,B.H)(l),++u){t=l[u]
q=B.a([],w)
p=t.b
if(p==="battery")q.push(B.v(t.e)+" V")
if(p==="resistor")q.push(""+A.h.R(t.r)+" ohms")
if(A.d.q(D.dED,p))q.push("level "+A.h.R(t.f*100)+"%")
if(p==="switch")q.push(t.w?"closed":"open")
if(t.x)o="BURNT OUT"
else{p=t.fx
o=p>0.05?"working (glow "+A.h.R(p*100)+"%)":"not working"}p=k.h(0,t.a)
n=q.length===0?"":" ("+A.d.aJ(q,", ")+")"
s.push(B.v(p)+n+": "+o+", current "+A.h.a7(Math.abs(t.fr)*1000,0)+" mA")}l=B.a([],w)
for(w=d.b,r=w.length,u=0;u<w.length;w.length===r||(0,B.H)(w),++u){m=w[u]
l.push(B.v(k.h(0,m.a.a))+" terminal "+m.b+" to "+B.v(k.h(0,m.c.a))+" terminal "+m.d)}return"Parts:\n"+A.d.aJ(s,"\n")+"\nWires: "+A.d.aJ(l,"; ")},
ibx(d,e,f,g){var w,v,u,t,s
if(g.length===0)w=""
else{v=B.a([],x.s)
for(u=g.length,t=0;t<g.length;g.length===u||(0,B.H)(g),++t){s=g[t]
v.push("Q: "+s.a+"\nA: "+s.b)}w="Earlier questions:\n"+A.d.aJ(v,"\n")+"\n\n"}v=A.d.aJ(d.c," | ")
u=d.e
u=u.length===0?"":"Honesty note already given: "+u+"\n"
return'You are a friendly electronics teacher. A person just had you build "'+d.a+'" in a circuit simulator. How it works: '+d.b+"\nBuild steps: "+v+"\n"+u+"\nThis is exactly what is on the board right now:\n"+e+"\n\n"+w+'Answer their question about THIS invention in 2 to 5 short, simple sentences. Use the real parts and numbers above. Be truthful about physics (no free energy). If something is burnt out or not working, explain why and how to fix it. Do not reply with JSON.\nQuestion: "'+f+'"\n'},
ipC(d,e,f){var w,v,u,t,s,r=f.toLowerCase()
for(w=e.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.x)return"The "+$.qU().h(0,t.b).b.toLowerCase()+" burnt out: too much current or too many volts went through it. Lower the battery volts, or add a resistor in the loop, then rebuild it."}for(u=0;u<76;++u){s=D.TY[u]
if(A.d.aS(w,new C.fNy(s)))if(!B.dt(r,s.b.toLowerCase(),0))v=B.dt(r,s.a,0)
else v=!0
else v=!1
if(v)return s.e+" "+s.f}v=B.ag("why|not (work|light|turn|run|on)|dark|nothing",!0,!1,!1,!1)
if(v.b.test(r)){if(new B.X(w,new C.fNz(e),B.U(w).k("X<1>")).gar(0))return"Nothing is flowing. Electricity needs a complete loop from the plus of the power source, through every part, and back to its minus. Check that every wire is joined and that any switch is closed."
return"It is working: current is flowing round the loop. If it looks dim, the power source may be weak. Try more volts, more light, or turn the crank faster."}v=B.ag("volt|amp|current|power|watt",!0,!1,!1,!1)
if(v.b.test(r))return"Voltage is the push, current is how much charge flows each second. Right now the biggest current is about "+A.h.a7(A.d.cL(w,0,new C.fNA())*1000,0)+" milliamps. Tap a power part to change its volts and watch the current change."
v=B.ag("free|forever|perpetual|infinite",!0,!1,!1,!1)
if(v.b.test(r))return"No machine can make energy from nothing. This design only turns energy that is already around (sunlight, wind or your muscles) into electricity."
if(w.length===0)w="battery"
else{w=A.d.gH(w)
w=$.qU().h(0,w.b).b.toLowerCase()}return d.b+' Ask me about a part, like "what does the '+w+' do?", or "why is it not working?".'},
amb:function amb(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fNB:function fNB(){},
fBn:function fBn(){},
fJB:function fJB(d){this.a=d},
fJC:function fJC(){},
fNy:function fNy(d){this.a=d},
fNz:function fNz(d){this.a=d},
fNA:function fNA(){},
Xq:function Xq(d,e){this.c=d
this.a=e},
bnA:function bnA(d,e,f,g,h){var _=this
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
eks:function eks(d){this.a=d},
ekt:function ekt(d,e,f){this.a=d
this.b=e
this.c=f},
eku:function eku(d){this.a=d},
ekF:function ekF(d){this.a=d},
ekG:function ekG(d,e){this.a=d
this.b=e},
ekB:function ekB(d){this.a=d},
ekz:function ekz(d,e){this.a=d
this.b=e},
ekA:function ekA(d,e,f){this.a=d
this.b=e
this.c=f},
ekC:function ekC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ekx:function ekx(d){this.a=d},
eky:function eky(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ekD:function ekD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ekw:function ekw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ekE:function ekE(d,e){this.a=d
this.b=e},
ekv:function ekv(d,e){this.a=d
this.b=e},
ekJ:function ekJ(d){this.a=d},
ekI:function ekI(d){this.a=d},
ekK:function ekK(d){this.a=d},
ekH:function ekH(d){this.a=d},
ekL:function ekL(d,e){this.a=d
this.b=e},
ekM:function ekM(d,e){this.a=d
this.b=e},
ekN:function ekN(d,e){this.a=d
this.b=e},
ekO:function ekO(d,e){this.a=d
this.b=e},
bDB(d,e,f){var w=null
return B.x(B.a([B.c(d,w,w,w,w,w,w,D.fM9,w,w,w),B.c(e,w,w,w,w,w,w,B.o(w,w,f,w,w,w,w,w,w,w,w,18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p)},
hEH(d,e,f,g){var w=null,v=B.p(24),u=B.M(f.j(0.6),A.r,1)
return B.at(B.r(w,B.x(B.a([B.c(d,w,w,w,w,w,w,B.o(w,w,f,w,w,w,w,w,w,w,w,22,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),A.K,w,w),A.ak,B.c(e,w,w,w,w,w,w,A.Bo,A.K,w,w),A.ay,B.bY(A.hr,g,A.bp,w,0,8)],x.p),A.m,w,A.e,A.O,0,A.p),A.f,w,w,new B.q(D.bl_,w,u,v,w,w,A.o),w,w,w,w,A.ag,w,w,w),w,w,w)},
Hi:function Hi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vD:function vD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
XL:function XL(d){this.a=d},
aGY:function aGY(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.mm$=i
_.fp$=j
_.hl$=k
_.bv$=l
_.ab$=m
_.c=_.a=null},
ewS:function ewS(){},
exb:function exb(d){this.a=d},
exa:function exa(d,e){this.a=d
this.b=e},
exc:function exc(){},
exd:function exd(){},
ewU:function ewU(d,e,f){this.a=d
this.b=e
this.c=f},
ewT:function ewT(d,e){this.a=d
this.b=e},
ewJ:function ewJ(d){this.a=d},
ewK:function ewK(d){this.a=d},
ewL:function ewL(d){this.a=d},
ewM:function ewM(d){this.a=d},
ewN:function ewN(d){this.a=d},
ewO:function ewO(d){this.a=d},
ewP:function ewP(d){this.a=d},
ewQ:function ewQ(d){this.a=d},
ewR:function ewR(d){this.a=d},
ewH:function ewH(d){this.a=d},
ewI:function ewI(d){this.a=d},
ewG:function ewG(d){this.a=d},
ex4:function ex4(d,e){this.a=d
this.b=e},
ex_:function ex_(d){this.a=d},
ex0:function ex0(d){this.a=d},
ewX:function ewX(d){this.a=d},
ex1:function ex1(d){this.a=d},
ewW:function ewW(d){this.a=d},
ex2:function ex2(d){this.a=d},
ex3:function ex3(d){this.a=d},
ewV:function ewV(d){this.a=d},
ex5:function ex5(d,e){this.a=d
this.b=e},
ewZ:function ewZ(d,e){this.a=d
this.b=e},
ex6:function ex6(d){this.a=d},
ex7:function ex7(d){this.a=d},
ex8:function ex8(d){this.a=d},
ex9:function ex9(d){this.a=d},
ewY:function ewY(d){this.a=d},
bkx:function bkx(d,e){this.b=d
this.a=e},
aOW:function aOW(){},
bBa:function bBa(){},
hzc(){var w=$.hza
return w==null?$.hza=$.nH().cXb("assets/data/three.min.js"):w},
hzb(){var w=$.hz9
return w==null?$.hz9=C.cRj():w},
cRj(){var w=0,v=B.j(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$cRj=B.e(function(a0,a1){if(a0===1)return B.f(a1,v)
for(;;)switch(w){case 0:w=3
return B.b($.nH().i6(0,"assets/data/body3d.bin"),$async$cRj)
case 3:d=a1
$.hzd=J.es(A.dH.gaT(d),d.byteOffset,d.byteLength)
t=B.Ik(d)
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
e=D.drs[i]
g=B.b1((l<<16|h<<8|g|4278190080)>>>0)
r.push(new C.a5n(j,e,g,f,j==="Hair"||j==="Lips"||j==="Eyes",D.b8e))}q=new Float32Array(0)
l=new Float32Array(0)
h=new Int32Array(0)
u=new C.bdt(q,l,h,new Int32Array(0),r)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$cRj,v)},
c8M(){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$c8M=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.h4(B.a([C.hzb(),C.hzc()],x.D),x.K),$async$c8M)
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
return B.i($async$c8M,v)},
aVg:function aVg(d,e,f){this.a=d
this.b=e
this.c=f},
a5n:function a5n(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=_.f=0
_.y=i},
bdt:function bdt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Wd:function Wd(d){this.a=d},
aFw:function aFw(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.mm$=t
_.fp$=u
_.hl$=v
_.bv$=w
_.ab$=a0
_.c=_.a=null},
dQ0:function dQ0(d){this.a=d},
dQ_:function dQ_(d,e){this.a=d
this.b=e},
dPB:function dPB(d){this.a=d},
dPC:function dPC(d,e){this.a=d
this.b=e},
dPD:function dPD(d){this.a=d},
dPE:function dPE(){},
dQ1:function dQ1(){},
dPF:function dPF(d,e){this.a=d
this.b=e},
dPG:function dPG(d){this.a=d},
dPH:function dPH(){},
dPI:function dPI(d){this.a=d},
dPK:function dPK(d,e){this.a=d
this.b=e},
dPJ:function dPJ(d){this.a=d},
dPy:function dPy(d,e,f){this.a=d
this.b=e
this.c=f},
dPz:function dPz(d){this.a=d},
dPA:function dPA(d){this.a=d},
dPR:function dPR(d){this.a=d},
dPS:function dPS(d,e){this.a=d
this.b=e},
dPT:function dPT(d,e){this.a=d
this.b=e},
dPU:function dPU(d){this.a=d},
dPQ:function dPQ(d,e){this.a=d
this.b=e},
dPV:function dPV(d,e){this.a=d
this.b=e},
dPP:function dPP(d,e){this.a=d
this.b=e},
dPW:function dPW(d){this.a=d},
dPO:function dPO(d){this.a=d},
dPX:function dPX(d){this.a=d},
dPN:function dPN(d){this.a=d},
dPY:function dPY(d){this.a=d},
dPM:function dPM(d){this.a=d},
dPZ:function dPZ(d){this.a=d},
dPL:function dPL(d){this.a=d},
aO3:function aO3(){},
aO4:function aO4(){},
c8N:function c8N(d){var _=this
_.a=d
_.d=_.c=_.b=null},
c8O:function c8O(d,e){this.a=d
this.b=e},
c8P:function c8P(d){this.a=d},
aAV(d,e,f,g,h){return new C.bef(d,e,f,g,h)},
hfU(d,e,f,g,h,i){return $.i8Q.bX(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.cYu(d,e,f,i,g,h))},
yR:function yR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Dt:function Dt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
o1:function o1(d,e,f){this.a=d
this.b=e
this.c=f},
bef:function bef(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fuv:function fuv(){},
fuw:function fuw(){},
fux:function fux(){},
fuE:function fuE(){},
fuF:function fuF(){},
fuG:function fuG(){},
Wk:function Wk(d){this.a=d},
aFy:function aFy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
_.mm$=n
_.fp$=o
_.hl$=p
_.bv$=q
_.ab$=r
_.c=_.a=null},
dRH:function dRH(d){this.a=d},
dRl:function dRl(d,e){this.a=d
this.b=e},
dRo:function dRo(){},
dRI:function dRI(){},
dRj:function dRj(d,e){this.a=d
this.b=e},
dRk:function dRk(d,e){this.a=d
this.b=e},
dRp:function dRp(d,e,f){this.a=d
this.b=e
this.c=f},
dRe:function dRe(){},
dRf:function dRf(){},
dRg:function dRg(d){this.a=d},
dRh:function dRh(d,e){this.a=d
this.b=e},
dRi:function dRi(d,e,f){this.a=d
this.b=e
this.c=f},
dRq:function dRq(){},
dRr:function dRr(d,e){this.a=d
this.b=e},
dRs:function dRs(d){this.a=d},
dRn:function dRn(d,e){this.a=d
this.b=e},
dRm:function dRm(d){this.a=d},
dRd:function dRd(d,e,f){this.a=d
this.b=e
this.c=f},
dRB:function dRB(d){this.a=d},
dRA:function dRA(d){this.a=d},
dRC:function dRC(d){this.a=d},
dRz:function dRz(d){this.a=d},
dRx:function dRx(d){this.a=d},
dRy:function dRy(d){this.a=d},
dRw:function dRw(d){this.a=d},
dRt:function dRt(d){this.a=d},
dRv:function dRv(d){this.a=d},
dRD:function dRD(d,e){this.a=d
this.b=e},
dRE:function dRE(d,e){this.a=d
this.b=e},
dRF:function dRF(d){this.a=d},
dRu:function dRu(d){this.a=d},
dRG:function dRG(d,e){this.a=d
this.b=e},
bex:function bex(d,e){this.b=d
this.a=e},
cYu:function cYu(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aO8:function aO8(){},
bAW:function bAW(){},
i_K(){return new C.OP(null)},
RN(d,e,f,g,h){return new C.bwt(d,e,f,g,h)},
buQ(d,e,f){return A.h.D((d-e)/(f-e),0,1)},
hgq(d,e){var w=d*0.23
return(d-(3*w+2*d*0.1+w*0.3))/2+e*(w+d*0.1)},
OP:function OP(d){this.a=d},
Ly:function Ly(d,e){this.a=d
this.b=e},
Bm:function Bm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aFO:function aFO(d){var _=this
_.d=null
_.e=d
_.f=0
_.c=_.a=null},
dXG:function dXG(d,e){this.a=d
this.b=e},
dXF:function dXF(d){this.a=d},
dXI:function dXI(d,e){this.a=d
this.b=e},
dXH:function dXH(d){this.a=d},
bwt:function bwt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fuW:function fuW(){},
fuX:function fuX(){},
fuY:function fuY(){},
fuZ:function fuZ(){},
fv_:function fv_(){},
fv0:function fv0(){},
fv1:function fv1(){},
fv2:function fv2(){},
fv3:function fv3(){},
buR:function buR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
f9T:function f9T(d){this.a=d},
f9S:function f9S(d,e){this.a=d
this.b=e},
f9Q:function f9Q(d){this.a=d},
f9U:function f9U(d){this.a=d},
f9R:function f9R(d,e){this.a=d
this.b=e},
agY:function agY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afM:function afM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
RG:function RG(d,e,f,g,h,i,j,k,l,m){var _=this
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
bvP:function bvP(d,e){this.b=d
this.a=e},
bvn:function bvn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bd9:function bd9(d,e){this.b=d
this.a=e},
aK6:function aK6(d,e){this.c=d
this.a=e},
aK7:function aK7(d,e,f){var _=this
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
f9z:function f9z(d){this.a=d},
f9y:function f9y(d){this.a=d},
f9o:function f9o(d){this.a=d},
f9p:function f9p(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f9q:function f9q(d){this.a=d},
f9n:function f9n(d,e){this.a=d
this.b=e},
f9r:function f9r(d){this.a=d},
f9x:function f9x(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f9w:function f9w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f9u:function f9u(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f9t:function f9t(d,e,f){this.a=d
this.b=e
this.c=f},
f9v:function f9v(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f9s:function f9s(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f9H:function f9H(d){this.a=d},
f9G:function f9G(d){this.a=d},
f9I:function f9I(d,e){this.a=d
this.b=e},
f9J:function f9J(d,e){this.a=d
this.b=e},
f9K:function f9K(d,e){this.a=d
this.b=e},
f9F:function f9F(d,e,f){this.a=d
this.b=e
this.c=f},
f9L:function f9L(d,e,f){this.a=d
this.b=e
this.c=f},
f9E:function f9E(d){this.a=d},
f9A:function f9A(d){this.a=d},
f9M:function f9M(d){this.a=d},
f9N:function f9N(d){this.a=d},
f9D:function f9D(d,e){this.a=d
this.b=e},
f9O:function f9O(d,e){this.a=d
this.b=e},
f9C:function f9C(d,e){this.a=d
this.b=e},
f9P:function f9P(d,e){this.a=d
this.b=e},
f9B:function f9B(d,e){this.a=d
this.b=e},
f9l:function f9l(){},
f9m:function f9m(){},
bus:function bus(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
btS:function btS(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bdQ:function bdQ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
btU:function btU(d,e,f){this.b=d
this.c=e
this.a=f},
bxX:function bxX(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
aPL:function aPL(){},
hGq(d,e,f){var w=Math.max(40,Math.abs(e.a-d.a)*0.5),v=d.X(0,new B.k(w,0)),u=e.az(0,new B.k(w,0)),t=1-f,s=3*t
return d.aG(0,t*t*t).X(0,v.aG(0,s*t*f)).X(0,u.aG(0,s*f*f)).X(0,e.aG(0,f*f*f))},
bkw(d,e,f,g,h,i){return $.i9o.bX(0,d+"|"+B.v(e)+"|"+f.m()+"|"+B.v(g),new C.dsy(d,e,f,i,g,h))},
a2l:function a2l(d,e){this.a=d
this.b=e},
qK:function qK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rw:function rw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Dx:function Dx(d,e){this.a=d
this.b=e},
a0i:function a0i(d,e){this.a=d
this.b=e},
agL:function agL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2x:function a2x(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
DI:function DI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
adE:function adE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
adW:function adW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
afQ:function afQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bku:function bku(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
dsC:function dsC(d){this.a=d},
dsD:function dsD(d){this.a=d},
dsz:function dsz(d,e){this.a=d
this.b=e},
dsA:function dsA(d){this.a=d},
dsB:function dsB(d){this.a=d},
dsE:function dsE(d){this.a=d},
dsF:function dsF(d){this.a=d},
dsG:function dsG(d){this.a=d},
dsH:function dsH(d){this.a=d},
dsI:function dsI(d){this.a=d},
dsJ:function dsJ(d){this.a=d},
dsK:function dsK(d){this.a=d},
dsL:function dsL(d){this.a=d},
dsM:function dsM(d){this.a=d},
H5:function H5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
XK:function XK(d){this.a=d},
aGX:function aGX(d,e,f,g,h,i,j){var _=this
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
ewc:function ewc(d){this.a=d},
ew1:function ew1(d){this.a=d},
ew3:function ew3(){},
ew4:function ew4(){},
ew7:function ew7(){},
ew8:function ew8(d,e,f){this.a=d
this.b=e
this.c=f},
ew9:function ew9(d){this.a=d},
ewa:function ewa(d){this.a=d},
ew5:function ew5(){},
ew6:function ew6(d){this.a=d},
ewC:function ewC(d){this.a=d},
ewb:function ewb(){},
evY:function evY(d){this.a=d},
ewe:function ewe(d){this.a=d},
ewd:function ewd(d){this.a=d},
ewg:function ewg(){},
ewf:function ewf(d,e){this.a=d
this.b=e},
ew0:function ew0(){},
evZ:function evZ(d){this.a=d},
ew_:function ew_(d){this.a=d},
ewA:function ewA(d){this.a=d},
ewz:function ewz(d){this.a=d},
ewB:function ewB(d){this.a=d},
ewq:function ewq(d,e){this.a=d
this.b=e},
ewy:function ewy(d){this.a=d},
eww:function eww(d){this.a=d},
ewx:function ewx(d){this.a=d},
ewv:function ewv(d){this.a=d},
ewu:function ewu(d){this.a=d},
ewr:function ewr(d){this.a=d},
ews:function ews(d){this.a=d},
ewt:function ewt(d){this.a=d},
ew2:function ew2(){},
ewm:function ewm(d){this.a=d},
ewn:function ewn(d){this.a=d},
ewl:function ewl(d){this.a=d},
ewo:function ewo(d){this.a=d},
ewk:function ewk(d){this.a=d},
ewp:function ewp(d){this.a=d},
ewj:function ewj(d){this.a=d},
ewi:function ewi(d){this.a=d},
ewh:function ewh(d,e){this.a=d
this.b=e},
bkv:function bkv(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
dsy:function dsy(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aOU:function aOU(){},
hLY(d,e,f){var w,v,u=f.b
if(!(u===1&&f.d===0&&d.a<e.a))w=u===0&&f.d===1&&e.a<d.a
else w=!0
v=w?10:34+d.az(0,e).gcC()*0.1
return new B.k((d.a+e.a)/2,Math.max(d.b,e.b)+v)},
hq6(){var w=B.a([],x.bz),v=B.a([],x.bL),u=B.a([],x.fQ)
return new C.a6u(w,v,u,A.d6,B.S(x.N,x.y))},
hUn(d,e,f){var w=d.c,v=e===0?-1:1
return new B.k(w*f.a+v*C.hq7(d),d.d*f.b)},
hq7(d){return 42+(D.mt.an(0,d.b)?(d.ch-1)*38:0)},
idr(d){var w,v,u,t,s
if(d.B(0,$.hC2))return $.hPi()
w=B.a([],x.n)
for(v=d.a,u=d.b,t=12;t<v;t+=24)for(s=12;s<u;s+=24){w.push(t)
w.push(s)}$.hC2=d
return $.ids=new Float32Array(B.c6(w))},
el:function el(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
u7:function u7(d,e,f,g){var _=this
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
ach:function ach(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
adq:function adq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a6u:function a6u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.d=_.c=0
_.e=null
_.f=f
_.r=g
_.x=_.w=0
_.y=h},
bRn:function bRn(){},
bRy:function bRy(d){this.a=d},
bRt:function bRt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRz:function bRz(d){this.a=d},
bRA:function bRA(d){this.a=d},
bRC:function bRC(d){this.a=d},
bRD:function bRD(d){this.a=d},
bRB:function bRB(d){this.a=d},
bRE:function bRE(d,e,f){this.a=d
this.b=e
this.c=f},
bRF:function bRF(d){this.a=d},
bRp:function bRp(d){this.a=d},
bRq:function bRq(d){this.a=d},
bRo:function bRo(d){this.a=d},
bRr:function bRr(d,e,f){this.a=d
this.b=e
this.c=f},
bRs:function bRs(d){this.a=d},
bRm:function bRm(d){this.a=d},
bRG:function bRG(d,e){this.a=d
this.b=e},
bRu:function bRu(d,e){this.a=d
this.b=e},
bRx:function bRx(d){this.a=d},
bRw:function bRw(d){this.a=d},
bRv:function bRv(d){this.a=d},
akV:function akV(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
bLH:function bLH(){},
bLI:function bLI(){},
bLG:function bLG(){},
nd:function nd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cw_:function cw_(d){this.a=d},
iyk(d3,d4,d5,d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null,c7=d4.fx>0&&!d4.x,c8=new C.h_A(),c9=new C.h_C(),d0=new C.h_D(),d1=new C.h_B(),d2=d4.b
switch(d2){case"fridge":w=d0.$4(-16,-28,32,54)
d3.aq(w,d1.$3(new B.a0(w.a,w.b,w.c,w.d),A.cn,A.bQ))
d3.ah(D.eFb,D.eC8,c9.$2(A.dU,1.4))
d3.ah(D.eBO,D.eBM,c9.$2(A.bx,2.4))
d3.ah(D.eBP,A_.aOo,c9.$2(A.bx,2.4))
if(c7){d2=c8.$1(A.fG.j(0.5))
d2.y=A.HX
d3.O(D.eBu,14,d2)
for(d2=d5*0.6,v=0;v<3;++v){u=A.h.F(d2+v/3,1)
d6.$5(d3,"\u2744",new B.k(-12+v*9,4+u*16),A.c.j(1-u),9)}}return!0
case"washer":d3.aq(d0.$4(-22,-26,44,50),d1.$3(D.aUL,A.aQ,A.cI))
d3.O(A.cZ,16,c8.$1(A.bx))
d3.O(A.cZ,13,c8.$1(c7?A.aI.j(0.85):A.a_))
if(c7){d2=d3.c
J.bq(d2.save())
d2.translate(0,4)
d3.jM(0,d4.y*0.6)
for(v=0;v<3;++v){t=v*2.09
d3.ah(A.J,new B.k(Math.cos(t)*11,Math.sin(t)*11),c9.$2(A.ae,3))}d2.restore()
for(d2=d5*0.8,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.O(new B.k(Math.sin(v*2+d5)*9,4-u*12),1.6+u*2,c8.$1(A.c.j(0.8*(1-u))))}}d3.O(D.eF3,2.4,c8.$1(c7?A.bn:A.ao))
d3.O(D.aP1,2.4,c8.$1(A.ao))
return!0
case"blender":d3.aq(d0.$5(-14,14,28,12,4),c8.$1(A.cT))
d2=$.T().r
t=x.v
s=new B.aG(d2,A.ai,c6,c6,B.a([],t))
s.E(new B.b0(-16,-26))
s.E(new B.aq(16,-26))
s.E(new B.aq(12,14))
s.E(new B.aq(-12,14))
s.E(new B.by())
d3.ae(s,c8.$1(A.fG.j(0.35)))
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
d3.jM(0,d4.y)
d3.ah(D.aad,D.aOL,c9.$2(A.bN,3))
d2.restore()
if(c7)for(d2=d5*9,t=d5*1.6,v=0;v<3;++v)d3.O(new B.k(Math.sin(d2+v*2)*9,-10-A.h.F(t+v*0.33,1)*12),2.4,c8.$1(A.eY))
return!0
case"drone":d3.aq(d0.$5(-10,-4,20,10,4),c8.$1(A.aM))
d3.O(A.h8,3,c8.$1(c7?A.bn:A.ao))
r=c7?-3+Math.sin(d5*4)*2:4
for(d2=d3.c,t=-4+r,q=-6+r,p=0;p<2;++p){o=F.a7v[p]
d3.ah(new B.k(o*0.4,1),new B.k(o,t),c9.$2(A.bx,3))
J.bq(d2.save())
d2.translate(o,q)
d3.ah(D.eEV,D.eBT,c9.$2(A.c.j(c7?0.35:0.9),3))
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
d3.ae(w,d1.$3(D.fsv,A.aW,A.df))
d3.aw(D.frC,c8.$1(A.cR))
d2=d3.c
J.bq(d2.save())
d2.translate(18,-5)
d3.jM(0,d4.y*2)
d3.ah(A.J,D.eC_,c9.$2(A.bN,2.4))
d3.ah(A.aa8,D.eBZ,c9.$2(A.hL,1))
d2.restore()
if(c7)for(d2=d5*3,t=d5*20,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
d3.O(new B.k(34+u*6,-5+Math.sin(v*3+t)*6*u),1.4,c8.$1(A.eN.j(1-u)))}return!0
case"torch":if(c7){v=A.h.D(0.5+0.12*(Math.abs(d4.dy)-2),0.5,1)
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(16,-6))
d2.E(new B.aq(52,-26))
d2.E(new B.aq(52,18))
d2.E(new B.aq(16,4))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.bO.j(0.35*v)))}d3.aq(d0.$5(-26,-6,30,12,3),d1.$3(D.fsB,A.bq,A.cq))
n=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
n.E(new B.b0(4,-6))
n.E(new B.aq(18,-12))
n.E(new B.aq(18,12))
n.E(new B.aq(4,6))
n.E(new B.by())
d3.ae(n,c8.$1(A.cT))
d3.O(D.eC4,7,c8.$1(c7?A.c:A.cR))
return!0
case"neon":d3.aq(d0.$5(-30,-14,60,28,6),c8.$1(N.mX))
if(c7)m=d4.ax>0.5||A.n.F(A.h.bb(d5*17),3)!==0
else m=!1
l=m?A.cc:D.bvO
if(m){d2=d0.$5(-28,-12,56,24,6)
t=c8.$1(A.cc.j(0.35))
t.y=A.n_
d3.aq(d2,t)}d3.aq(d0.$5(-27,-11,54,22,5),c9.$2(l,2.2))
d6.$5(d3,"OPEN",D.eFh,l,17)
return!0
case"microwave":d3.aq(d0.$4(-30,-18,60,38),d1.$3(D.fsI,A.bN,A.bq))
d2=d0.$5(-26,-14,38,30,3)
d3.aq(d2,c8.$1(c7?A.bO.j(0.75):A.aD))
if(c7){d2=d3.c
J.bq(d2.save())
d2.translate(-7,8)
d3.jM(0,d4.y*0.5)
d3.c3(B.bX(A.J,7,22),c8.$1(A.df))
d2.restore()}d3.aq(d0.$5(15,-14,12,12,2),c8.$1(N.mX))
if(c7)d6.$5(d3,"0:"+A.a.b4(A.n.v(59-A.n.F(A.h.bb(d5),60)),2,"0"),D.eC5,A.be,6.5)
d3.O(D.eCj,4,c8.$1(A.cR))
return!0
case"doorbell":d3.aq(d0.$5(-16,-26,32,52,8),c8.$1(A.bo))
d3.O(A.Kv,10,c8.$1(c7?A.bv:A.bx))
d2=d3.c
J.bq(d2.save())
d2.translate(0,-8)
d3.jM(0,c7?Math.sin(d5*16)*0.45:0)
d6.$5(d3,"\ud83d\udd14",D.eG_,A.c,16)
d2.restore()
d3.O(A.kC,6,c8.$1(A.dx))
d3.O(A.kC,6,c9.$2(A.c,1.6))
if(c7)for(d2=d5*14,v=1;v<=2;++v)d3.cT(B.c0(A.Kv,14+v*6+A.h.F(d2,6)),-0.9,1.8,!1,c9.$2(A.bv.j(0.9-v*0.3),1.8))
return!0
case"camera":d3.ah(D.eFg,D.eFT,c9.$2(A.bx,4))
d2=d3.c
J.bq(d2.save())
d3.jM(0,c7?Math.sin(d5*0.9)*0.18:0)
d3.aq(d0.$5(-24,-14,46,22,5),d1.$3(D.fsw,A.bN,A.ao))
d3.O(D.aOs,8,c8.$1(A.aD))
d3.O(D.aOs,4.5,c8.$1(c7?A.aI:A.cq))
d3.O(D.eFe,2.2,c8.$1(c7&&A.n.F(A.h.bb(d5*1.6),2)===0?A.aA:A.kl))
d2.restore()
if(c7)d6.$5(d3,"REC",D.eFo,A.aA,9)
return!0
case"console":d3.aq(d0.$5(-28,-22,56,44,8),d1.$3(D.fsE,A.id,A.fL))
d3.aq(d0.$5(-20,-17,40,22,3),c8.$1(A.dQ))
if(c7){d2=d5*2.3
d3.O(new B.k(Math.sin(d2)*14,-6+Math.cos(d5*3.1)*6),2.6,c8.$1(A.c))
t=-9+Math.sin(d2+0.4)*6
d3.aw(new B.a0(-18,t,-15.6,t+8),c8.$1(A.be))
d2=-9+Math.sin(d2-0.4)*6
d3.aw(new B.a0(15.6,d2,18,d2+8),c8.$1(A.cc))}d3.O(D.eF9,4,c8.$1(A.ba))
d3.O(D.eC0,2.4,c8.$1(A.aA))
d3.O(D.eCh,2.4,c8.$1(A.bn))
return!0
case"heartmon":d3.aq(d0.$5(-30,-22,60,44,6),c8.$1(A.aD))
d3.aq(d0.$5(-26,-18,52,28,3),c8.$1(A.dQ))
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
d6.$5(d3,"72",D.eC1,A.hI,11)
d2=d5*9
d6.$5(d3,"\u2665",D.eFt,A.hI.j((Math.sin(d2)+1.4)/2.4),9+Math.sin(d2)*1.2)}d3.O(D.eFj,3,c8.$1(c7?A.bn:A.bx))
return!0
case"aquarium":d2=d0.$5(-26,-20,52,40,4)
d3.aq(d2,c8.$1(A.cD.j(c7?0.5:0.3)))
d3.aq(d0.$5(-26,-20,52,40,4),c9.$2(A.ae,1.6))
d3.aw(D.fsy,c8.$1(F.wB))
if(c7){d2=d5*1.1
t=Math.sin(d2)
q=d3.c
J.bq(q.save())
q.translate(t*14,-2+Math.sin(d5*2)*3)
if(Math.cos(d2)<0)d3.mU(0,-1,1)
d3.c3(B.bX(A.J,8,14),c8.$1(A.cS))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,0))
d2.E(new B.aq(-12,-4))
d2.E(new B.aq(-12,4))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.ci))
d3.O(D.eD3,1.2,c8.$1(A.w))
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
d3.ae(g,d1.$3(D.ft8,A.c,A.bA))
d3.aw(D.ft4,c8.$1(c7?A.eN:A.bx))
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
d3.ae(d2,c8.$1(A.eN.j(0.45)))
d2=c8.$1(A.eN.j(0.35))
d2.y=A.HX
d3.O(D.eBv,14,d2)}return!0
case"discoball":d3.ah(D.eBx,O.aOj,c9.$2(A.cR,1.4))
d3.O(A.J,16,d1.$3(D.fsi,A.aQ,A.ao))
for(v=0;v<8;++v){d2=-12+v*3.4
d3.ah(new B.k(-16,d2),new B.k(16,d2),c9.$2(A.dL,0.7))}for(v=0;v<5;++v){f=d4.y*0.5+v*1.26
d3.ah(new B.k(Math.cos(f)*16*0.3,Math.sin(f)*16*0.3),new B.k(Math.cos(f)*16,0),c9.$2(A.dL,0.7))}if(c7)for(d2=d5*2,t=d5*9,v=0;v<10;++v){f=d2+v*0.63
e=22+A.n.F(v,3)*6
d3.O(new B.k(Math.cos(f)*e,Math.sin(f)*e*0.8),1.8,c8.$1(D.dsA[A.n.F(v,4)].j(0.5+0.5*Math.sin(t+v))))}return!0
case"robot":d3.aq(d0.$5(-14,-4,28,24,5),d1.$3(D.fsf,A.cI,A.ao))
d3.aq(d0.$5(-12,-26,24,20,5),d1.$3(D.fs7,A.bo,A.bQ))
d3.ah(H.aOl,D.eBz,c9.$2(A.bx,1.6))
d3.O(D.eBA,2.2,c8.$1(c7?A.aA:A.bx))
d=c7&&A.h.F(d5*0.8,1)>0.08
for(p=0;p<2;++p){o=F.a7x[p]
if(c7)d2=d?A.bd:A.eB
else d2=A.cq
d3.O(new B.k(o,-17),3.2,c8.$1(d2))}d2=d3.c
J.bq(d2.save())
d2.translate(14,0)
d3.jM(0,c7?-0.6+Math.sin(d5*5)*0.6:0.3)
d3.ah(A.J,D.aa3,c9.$2(A.bQ,4))
d2.restore()
d3.ah(D.eF1,D.eFm,c9.$2(A.bQ,4))
d3.aw(D.ft3,c8.$1(c7?A.bd.j(0.7):A.aM))
return!0
case"toaster":a0=c7?Math.min(1,d4.ax/3):0
for(d2=-4-a0*14,p=0;p<2;++p){t=d0.$5(D.aEZ[p]+1,d2,10,14,2)
q=B.ap(A.bO,A.df,a0)
q.toString
d3.aq(t,c8.$1(q))}d3.aq(d0.$5(-24,-6,48,26,8),d1.$3(D.fsx,A.bN,A.bq))
for(p=0;p<2;++p){o=D.aEZ[p]
d2=d0.$5(o,-5,12,5,2)
d3.aq(d2,c8.$1(c7?A.fE:A.aD))
if(c7){d2=d0.$5(o,-5,12,5,2)
t=c8.$1(A.cS.j(0.5))
t.y=M.pB
d3.aq(d2,t)}}d3.ah(D.eCr,D.eCM,c9.$2(A.aD,3))
return!0
case"ledstrip":d3.aq(d0.$5(-34,-4,68,10,4),c8.$1(A.cq))
for(d2=d5*90,v=0;v<9;++v){a1=A.h.F(d2+v*40,360)
l=c7?new Aw.pD(1,a1,0.8,1).jy():A.cT
if(c7){t=c8.$1(l.j(0.45))
t.y=M.pB
d3.O(new B.k(-30+v*7.5,1),7,t)}d3.O(new B.k(-30+v*7.5,1),2.6,c8.$1(l))}d3.aq(d0.$5(-40,-2,6,6,1),c8.$1(A.cR))
return!0
case"pump":d3.aq(d0.$5(-16,-2,32,22,6),d1.$3(D.fso,A.cD,A.GH))
d3.O(D.eFw,8,c8.$1(A.rZ))
d2=d3.c
J.bq(d2.save())
d2.translate(-2,9)
d3.jM(0,d4.y)
for(v=0;v<3;++v){t=v*2.09
d3.ah(A.J,new B.k(Math.cos(t)*7,Math.sin(t)*7),c9.$2(A.fG,2.4))}d2.restore()
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(16,6))
d2.E(new B.aq(26,6))
d2.E(new B.aq(26,-20))
d2.E(new B.aq(10,-20))
d3.ae(d2,c9.$2(A.bQ,4))
if(c7){for(d2=d5*0.9,v=0;v<5;++v)d3.O(new B.k(26,6-A.h.F(d2+v*0.2,1)*26),2.2,c8.$1(A.hg))
d3.O(D.eDH,3.2,c8.$1(A.hg.j(0.7)))}return!0
case"hairdryer":d2=d3.c
J.bq(d2.save())
d3.jM(0,-0.15)
d3.aq(d0.$5(-26,-14,40,22,10),d1.$3(D.fsz,A.i1,A.wD))
d3.aq(d0.$5(14,-10,12,14,3),c8.$1(A.cq))
d3.aq(d0.$5(-10,6,12,22,4),c8.$1(A.cT))
d2.restore()
if(c7){for(d2=d5*3,v=0;v<4;++v){u=A.h.F(d2+v*0.25,1)
t=u*18
q=-10+v*5
d3.ah(new B.k(24+t,q),new B.k(32+t,q),c9.$2(A.c.j(1-u),1.8))}d2=c8.$1(A.cS.j(0.4))
d2.y=M.pB
d3.O(D.eCi,8,d2)}return!0
case"headphones":d3.cT(B.bX(A.dW,44,44),3.141592653589793,3.141592653589793,!1,c9.$2(A.bx,4))
for(d2=d5*12,p=0;p<2;++p){o=F.U7[p]
t=o-7
d3.aq(d0.$5(t,0,14,20,6),d1.$3(new B.a0(t,0,t+14,20),A.bj,A.mR))
if(c7)for(t=o<0,v=1;v<=2;++v){q=B.c0(new B.k(o,10),10+v*5+A.h.F(d2,5))
h=t?2.2:-0.9
d3.cT(q,h,1.6,!1,c9.$2(A.eZ.j(0.9-v*0.3),1.6))}}if(c7)d6.$5(d3,"\u266a",new B.k(-4,-8-A.h.F(d5*14,8)),A.kL,12)
return!0
case"smartwatch":d3.aq(d0.$5(-8,-30,16,14,3),c8.$1(A.cq))
d3.aq(d0.$5(-8,14,16,14,3),c8.$1(A.cq))
d3.aq(d0.$5(-14,-17,28,32,8),d1.$3(D.fsc,A.cR,A.cT))
d3.aq(d0.$5(-11,-14,22,26,6),c8.$1(A.dQ))
if(c7){a2=new B.Y(Date.now(),0,!1)
d6.$5(d3,A.a.b4(A.n.v(B.d6(a2)),2,"0")+":"+A.a.b4(A.n.v(B.fK(a2)),2,"0"),D.eBG,A.be,9.5)
j=(Math.sin(d5*9)+1)/2
d2=B.ap(A.Gk,A.hI,j)
d2.toString
d6.$5(d3,"\u2665",new B.k(-8,1),d2,8+j*2)
d6.$5(d3,""+(70+A.n.F(A.h.bb(d5*2),6)),A.dW,A.c,7)}return!0
case"tablet":d3.aq(d0.$5(-30,-22,60,44,6),c8.$1(N.mX))
d3.aq(d0.$5(-30,-22,60,44,6),c9.$2(A.bQ,1.6))
a3=d0.$5(-27,-19,54,38,3)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mS(a3),$.mA(),!0)
d2.translate(-27,-19)
K.My(d3,D.fzw,d5,!1,c6,c6)
d2.restore()}else d3.aq(a3,c8.$1(D.wJ))
return!0
case"buck":a4=d0.$5(-26,-22,52,42,5)
d3.aq(a4,d1.$3(new B.a0(a4.a,a4.b,a4.c,a4.d),A.dT,A.dc))
d3.aq(a4,c9.$2(A.aX,1.2))
d3.O(D.aOU,9,c8.$1(A.aD))
d3.O(D.aOU,6,c9.$2(A.df,2))
d3.aq(d0.$5(4,-2,14,10,2),c8.$1(A.aD))
d3.aq(d0.$5(-22,-19,44,12,2),c8.$1(A.dQ))
d2=A.h.a7(d4.db,1)
t=A.h.a7(c7?d4.dx:d4.e,1)
q=c7?A.be:A.ao
d6.$5(d3,d2+"\u2192"+t+"V",D.eDS,q,8.2)
d3.O(D.eC9,2.4,c8.$1(c7?A.bn:A.aM))
d6.$5(d3,"IN",D.eFn,A.ae,6)
d6.$5(d3,"OUT",D.eDx,A.ae,6)
return!0
case"regulator":a5=c7?A.h.D(d4.cy*Math.abs(d4.fr)/2.5,0,1):0
d2=d0.$5(-14,-26,28,22,3)
t=B.ap(A.bQ,A.aA,a5)
t.toString
d3.aq(d2,c8.$1(t))
d3.O(H.aa1,3,c8.$1(A.aM))
d3.aq(d0.$5(-12,-4,24,18,3),d1.$3(D.fs8,A.cT,A.i9))
d6.$5(d3,"7805",D.aad,A.ae,8)
for(p=0;p<3;++p){d2=D.dzK[p]-1
d3.aw(new B.a0(d2,14,d2+2,22),c8.$1(A.e2))}if(a5>0.2)for(d2=d5*0.9,v=0;v<3;++v){u=A.h.F(d2+v*0.33,1)
d3.O(new B.k(-6+v*6,-28-u*12),2+u*2,c8.$1(A.c.j(0.5*(1-u))))}d6.$5(d3,"5V",D.eFW,A.br,9)
return!0
case"diode":d3.ah(D.aP_,D.aOF,c9.$2(A.e2,2.4))
d3.aq(d0.$5(-14,-7,28,14,6),c8.$1(A.av.j(0.85)))
d3.aw(D.frQ,c8.$1(A.br))
if(c7){d2=d0.$5(-14,-7,28,14,6)
t=c8.$1(A.eN.j(0.4))
t.y=A.kU
d3.aq(d2,t)}d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-8,-4))
d2.E(new B.aq(-8,4))
d2.E(new B.aq(-1,0))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.ba))
d6.$5(d3,"one way",D.eFc,A.aF,8)
return!0
case"ldr":d3.ah(D.aP_,D.aad,c9.$2(A.e2,2.4))
d3.ah(D.aOL,D.aOF,c9.$2(A.e2,2.4))
d3.O(A.J,12,c8.$1(A.df))
d3.O(A.J,12,c9.$2(A.uF,1.6))
d2=$.T()
t=B.a([],x.v)
a6=new B.aG(d2.r,A.ai,c6,c6,t)
a6.E(new B.b0(-8,-6))
for(v=0;v<5;++v){d2=(v&1)===0?8:-8
d2=new B.aq(d2,-6+v*3)
t.push(d2)
q=a6.f
if(q!=null)d2.ai(q)
a6.aa()}d3.ae(a6,c9.$2(A.bO,1.4))
d2=B.ap(A.bx,A.eN,d4.f)
d2.toString
d6.$5(d3,"\u2600",new B.k(-6,-26),d2,14)
d6.$5(d3,""+A.h.R(20+980*(1-d4.f))+"\u03a9",D.eF2,A.ae,8.5)
return!0
case"lgtv":case"sonytv":case"appletv":case"bangtv":switch(d2){case"lgtv":t=A.eu
break
case"sonytv":t=A.Gn
break
case"appletv":t=A.e2
break
default:t=F.C7
break}a7=d2==="lgtv"||d2==="appletv"
d3.aq(d0.$5(-36,-24,72,46,6),c8.$1(t))
t=a7?-35:-33
q=a7?-23:-21
h=a7?70:66
a3=d0.$5(t,q,h,a7?40:38,3)
t=a3.a
q=a3.b
if(c7){h=d3.c
J.bq(h.save())
h.clipRRect(B.mS(a3),$.mA(),!0)
h.translate(t,q)
K.h_Q(d3,new B.au(a3.c-t,a3.d-q),d4.at,d5,d4.ax,-1,c6,c6)
h.restore()
d3.O(D.eCP,1.6,c8.$1(A.be))}else{d3.aq(a3,c8.$1(D.wJ))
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
d3.ae(K.hIc(),c8.$1(A.cv))
d2.restore()}else{switch(d2){case"lgtv":d2=F.aUl
break
case"sonytv":d2=F.aU9
break
default:d2=F.aUb
break}a8=B.h_(c6,A.cK,c6,c6,c6,B.cY(c6,c6,c6,c6,c6,c6,c6,c6,c6,B.o(c6,c6,d2.b,c6,c6,c6,c6,c6,c6,c6,c6,3.6,c6,c6,A.F,c6,1,!0,c6,0.25,c6,c6,c6,c6,c6,c6),d2.a),A.a8,A.cf,c6,A.e0,A.cg)
a8.f1()
d2=a8.b
t=d2.c
d2=d2.a.c
a8.a2(d3,new B.k(-t/2,19.6-d2.gb2(d2)/2))}return!0
case"iphonefold":case"galaxy":case"zfold":case"pixel":case"xiaomi":case"huawei":case"oppo":case"honor":case"vivo":a9=D.mt.h(0,d2)
b0=a9.b===D.B8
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
d3.aq(w,d1.$3(new B.a0(h,b3,b4,b5),b7,b6))
a3=d0.$5(t+2,q,b1-4,b2-4,3.5)
if(c7){t=d3.c
J.bq(t.save())
t.clipRRect(B.mS(a3),$.mA(),!0)
q=a3.a
h=a3.b
t.translate(q,h)
K.My(d3,new B.au(a3.c-q,a3.d-h),d5,!1,c6,c6)
t.restore()}else d3.aq(a3,c8.$1(D.wJ))
if(b0){t=a3.b
q=a3.d
d3.ah(new B.k(0,t),new B.k(0,q),c9.$2(A.w.j(c7?0.45:0.7),0.9))}if(d2==="iphonefold"||d2==="huawei")d3.aq(d0.$5(-4,a3.b+1.2,8,2.6,1.3),c8.$1(A.w))
else{d2=b0?b1/2-7:0
d3.O(new B.k(d2,a3.b+3),1.3,c8.$1(A.w))}return!0
case"ereader":d3.aq(d0.$5(-17,-28,34,52,4),c8.$1(A.cT))
d3.aq(d0.$5(-14.5,-25.5,29,45,2),c8.$1(A.bN))
if(c7){d6.$5(d3,"NGMY",D.eG2,A.aD,9)
for(v=0;v<9;++v){d2=-9+v*3.6
t=A.n.F(v,4)===3?14:22
d3.aw(new B.a0(-11,d2,-11+t,d2+1.4),c8.$1(A.bq))}d3.O(A.aa_,1.6,c8.$1(A.aD))}return!0
case"laptop":d3.aq(d0.$5(-30,-28,60,42,4),d1.$3(D.fsJ,A.cI,A.bq))
b8=d0.$5(-27,-25,54,34,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mS(b8),$.mA(),!0)
t=b8.a
q=b8.b
d2.translate(t,q)
K.My(d3,new B.au(b8.c-t,b8.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(b8,c8.$1(D.wJ))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-38,16))
d2.E(new B.aq(38,16))
d2.E(new B.aq(34,21))
d2.E(new B.aq(-34,21))
d2.E(new B.by())
d3.ae(d2,c8.$1(D.aki))
d3.aq(d0.$5(-7,16,14,2,1),c8.$1(A.bq))
return!0
case"imac":d3.aq(d0.$5(-32,-28,64,46,5),d1.$3(D.fsN,A.cn,A.cI))
b9=d0.$5(-29,-25,58,33,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mS(b9),$.mA(),!0)
t=b9.a
q=b9.b
d2.translate(t,q)
K.My(d3,new B.au(b9.c-t,b9.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(b9,c8.$1(D.wJ))
d3.O(D.eBi,2,c8.$1(A.bQ))
d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(-6,18))
d2.E(new B.aq(6,18))
d2.E(new B.aq(10,26))
d2.E(new B.aq(-10,26))
d2.E(new B.by())
d3.ae(d2,c8.$1(D.aki))
return!0
case"monitor":d3.aq(d0.$5(-34,-28,68,40,3),c8.$1(A.eu))
c0=d0.$5(-32,-26,64,36,2)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mS(c0),$.mA(),!0)
t=c0.a
q=c0.b
d2.translate(t,q)
K.My(d3,new B.au(c0.c-t,c0.d-q),d5,!1,c6,c6)
d2.restore()}else d3.aq(c0,c8.$1(D.wJ))
d3.aw(D.fsU,c8.$1(A.bq))
d3.aq(d0.$5(-14,22,28,3.5,1.5),c8.$1(A.cR))
return!0
case"projector":if(c7){d2=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
d2.E(new B.b0(14,4))
d2.E(new B.aq(-32,-42))
d2.E(new B.aq(34,-42))
d2.E(new B.by())
d3.ae(d2,c8.$1(A.eN.j(0.16)))
c1=d0.$5(-32,-46,66,26,2)
d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mS(c1),$.mA(),!0)
t=c1.a
q=c1.b
d2.translate(t,q)
K.My(d3,new B.au(c1.c-t,c1.d-q),d5,!1,c6,c6)
d2.restore()}d3.aq(d0.$5(-26,-4,52,24,6),d1.$3(D.fsA,A.j0,A.cR))
d3.O(D.aOq,7,c8.$1(A.aD))
d3.O(D.aOq,4,c8.$1(c7?A.eN:A.cq))
for(v=0;v<4;++v){d2=-20+v*4
d3.ah(new B.k(d2,2),new B.k(d2,14),c9.$2(A.dL,1))}return!0
case"carscreen":d3.aq(d0.$5(-34,-10,68,32,12),c8.$1(A.aD))
c2=d0.$5(-30,-20,60,28,8)
d3.aq(c2,c8.$1(N.mX))
d3.aq(c2,c9.$2(A.bx,1.2))
if(c7){c3=new B.aG($.T().r,A.ai,c6,c6,B.a([],x.v))
c3.E(new B.b0(-26,4))
c3.E(new B.ct(-10,-14+Math.sin(d5)*3,6,-6))
c3.E(new B.aq(22,-16))
d3.ae(c3,c9.$2(A.aI,2.2))
d2=A.h.F(d5*6,48)
d3.O(new B.k(-26+d2,4-d2*0.1),2.4,c8.$1(A.be))
d6.$5(d3,""+(88+A.n.F(A.h.bb(d5*2),5)),H.aOK,A.c,10)
d6.$5(d3,"km/h",D.eDF,A.aF,5)}return!0
case"vision":c4=d0.$5(-32,-14,64,28,13)
d3.aq(c4,d1.$3(new B.a0(c4.a,c4.b,c4.c,c4.d),A.cR,A.cT))
c5=d0.$5(-29,-11,58,22,10)
if(c7){d2=d3.c
J.bq(d2.save())
d2.clipRRect(B.mS(c5),$.mA(),!0)
t=c5.a
q=c5.b
d2.translate(t,q)
K.My(d3,new B.au(c5.c-t,c5.d-q),d5,!1,c6,c6)
d2.restore()
d2=c8.$1(A.bj.j(0.2))
d2.y=A.n_
d3.O(A.J,26,d2)}else d3.aq(c5,c8.$1(A.a_))
d3.ah(D.eFD,D.eFI,c9.$2(A.bq,4))
d3.ah(D.eCR,D.eD6,c9.$2(A.bq,4))
return!0}return!1},
h_A:function h_A(){},
h_C:function h_C(){},
h_D:function h_D(){},
h_B:function h_B(){},
hoW(d,e,f,g){return new C.akT(d,g,f,e)},
GP(d,e,f){return new C.beg(d,e,f)},
akT:function akT(d,e,f,g){var _=this
_.c=d
_.d=e
_.w=f
_.a=g},
akU:function akU(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.mm$=j
_.fp$=k
_.hl$=l
_.bv$=m
_.ab$=n
_.c=_.a=null},
bLj:function bLj(d,e){this.a=d
this.b=e},
bLk:function bLk(d){this.a=d},
bLi:function bLi(d){this.a=d},
bLl:function bLl(){},
bLm:function bLm(d){this.a=d},
bLn:function bLn(d,e,f){this.a=d
this.b=e
this.c=f},
bLh:function bLh(d,e){this.a=d
this.b=e},
bLe:function bLe(d,e){this.a=d
this.b=e},
bLf:function bLf(d,e,f){this.a=d
this.b=e
this.c=f},
bL8:function bL8(d,e){this.a=d
this.b=e},
bL9:function bL9(){},
bLg:function bLg(d,e,f){this.a=d
this.b=e
this.c=f},
bLd:function bLd(d,e){this.a=d
this.b=e},
bLa:function bLa(d,e){this.a=d
this.b=e},
bLb:function bLb(d,e){this.a=d
this.b=e},
bLc:function bLc(d){this.a=d},
bLD:function bLD(d){this.a=d},
bLE:function bLE(){},
bKJ:function bKJ(){},
bLF:function bLF(d,e){this.a=d
this.b=e},
bLC:function bLC(d,e){this.a=d
this.b=e},
bLx:function bLx(d){this.a=d},
bLu:function bLu(d,e,f){this.a=d
this.b=e
this.c=f},
bLv:function bLv(d,e){this.a=d
this.b=e},
bLy:function bLy(d){this.a=d},
bLs:function bLs(d,e){this.a=d
this.b=e},
bLt:function bLt(d,e){this.a=d
this.b=e},
bLw:function bLw(d){this.a=d},
bLz:function bLz(d){this.a=d},
bLp:function bLp(d,e){this.a=d
this.b=e},
bLq:function bLq(d,e){this.a=d
this.b=e},
bLr:function bLr(d,e){this.a=d
this.b=e},
bLA:function bLA(d){this.a=d},
bLo:function bLo(d){this.a=d},
bLB:function bLB(d){this.a=d},
bKK:function bKK(d,e){this.a=d
this.b=e},
bL5:function bL5(d,e){this.a=d
this.b=e},
bL7:function bL7(d,e){this.a=d
this.b=e},
bL6:function bL6(d,e){this.a=d
this.b=e},
bL4:function bL4(){},
bKR:function bKR(d){this.a=d},
bKQ:function bKQ(d){this.a=d},
bKS:function bKS(d,e){this.a=d
this.b=e},
bKT:function bKT(d){this.a=d},
bKP:function bKP(d){this.a=d},
bKX:function bKX(d,e,f){this.a=d
this.b=e
this.c=f},
bKO:function bKO(d,e){this.a=d
this.b=e},
bKY:function bKY(d,e){this.a=d
this.b=e},
bKZ:function bKZ(d,e){this.a=d
this.b=e},
bL_:function bL_(d,e){this.a=d
this.b=e},
bL0:function bL0(d,e,f){this.a=d
this.b=e
this.c=f},
bKN:function bKN(d,e){this.a=d
this.b=e},
bL1:function bL1(d,e,f){this.a=d
this.b=e
this.c=f},
bKM:function bKM(d,e){this.a=d
this.b=e},
bL2:function bL2(d,e,f){this.a=d
this.b=e
this.c=f},
bKL:function bKL(d,e){this.a=d
this.b=e},
bL3:function bL3(d){this.a=d},
bKU:function bKU(d){this.a=d},
bKV:function bKV(d){this.a=d},
bKW:function bKW(d){this.a=d},
beg:function beg(d,e,f){this.a=d
this.b=e
this.c=f},
fuH:function fuH(){},
fuI:function fuI(){},
fuJ:function fuJ(){},
fuu:function fuu(){},
fuK:function fuK(){},
fut:function fut(){},
fuL:function fuL(){},
fuy:function fuy(){},
fus:function fus(){},
fuz:function fuz(){},
fur:function fur(){},
fuA:function fuA(){},
fuq:function fuq(){},
fuB:function fuB(){},
fuo:function fuo(){},
fup:function fup(){},
fuC:function fuC(){},
fum:function fum(){},
fun:function fun(){},
fuD:function fuD(){},
ful:function ful(){},
WW:function WW(d){this.a=d},
aG_:function aG_(d,e,f){var _=this
_.d=d
_.e=e
_.f=0
_.r=f
_.z=_.y=_.x=_.w=0
_.Q=""
_.as=!1
_.c=_.a=null},
e1s:function e1s(d,e){this.a=d
this.b=e},
e1B:function e1B(d){this.a=d},
e1C:function e1C(){},
e1D:function e1D(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e1E:function e1E(){},
e1r:function e1r(d){this.a=d},
e1q:function e1q(d,e,f){this.a=d
this.b=e
this.c=f},
e1p:function e1p(d,e){this.a=d
this.b=e},
e1n:function e1n(d){this.a=d},
e1o:function e1o(){},
e1A:function e1A(d){this.a=d},
e1z:function e1z(d){this.a=d},
e1x:function e1x(d,e){this.a=d
this.b=e},
e1v:function e1v(d){this.a=d},
e1w:function e1w(){},
e1y:function e1y(d,e,f){this.a=d
this.b=e
this.c=f},
e1t:function e1t(d,e){this.a=d
this.b=e},
e1u:function e1u(){},
e1G:function e1G(d){this.a=d},
e1H:function e1H(d,e){this.a=d
this.b=e},
e1F:function e1F(){},
e1I:function e1I(d,e){this.a=d
this.b=e},
e1J:function e1J(d){this.a=d},
e1K:function e1K(d){this.a=d},
aA1:function aA1(d,e){this.c=d
this.a=e},
bck:function bck(d,e){var _=this
_.d=$
_.bv$=d
_.ab$=e
_.c=_.a=null},
cNu:function cNu(d){this.a=d},
bcj:function bcj(d,e){this.b=d
this.a=e},
cNt:function cNt(d){this.a=d},
aAm:function aAm(){},
aAn:function aAn(){},
aMB:function aMB(){},
bAZ:function bAZ(){},
iyl(b9,c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=c0.fx>0&&!c0.x,b8=c0.b
switch(b8){case"voltmeter":case"ammeter":w=b8==="voltmeter"
v=B.c0(A.vI,23)
$.T()
b8=B.K()
b8.r=A.aD.gp(0)
b9.O(A.vI,25,b8)
b8=B.K()
b8.sam(D.eOU.aE(0,v))
b9.O(A.vI,23,b8)
for(u=0;u<=10;++u){t=2.5132741228718345+u*3.141592653589793*1.4/10
b8=Math.cos(t)
s=Math.sin(t)
r=Math.cos(t)
q=Math.sin(t)
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.r=A.br.gp(0)
p.c=A.n.F(u,5)===0?1.8:1
b9.ah(new B.k(b8*17,s*17-2),new B.k(r*21,q*21-2),p)}o=w?Math.abs(c0.dy):Math.abs(c0.fr)
t=2.5132741228718345+A.h.D(o/(w?15:1),0,1)*3.141592653589793*1.4
b8=Math.cos(t)
s=Math.sin(t)
r=B.K()
r.r=A.bA.gp(0)
r.c=2
r.d=A.bF
b9.ah(A.vI,new B.k(b8*18,s*18-2),r)
r=B.K()
r.r=A.br.gp(0)
b9.O(A.vI,3,r)
c2.$5(b9,w?"V":"A",D.eFL,A.br,12)
c2.$5(b9,w?A.h.a7(o,1)+" V":""+A.h.R(o*1000)+" mA",D.eF6,A.aD,9.5)
return!0
case"fan":b8=B.bv(D.fs4,A.h9)
$.T()
s=B.K()
s.r=A.bx.gp(0)
b9.aq(b8,s)
s=B.K()
s.r=A.ao.gp(0)
b9.aw(D.fsV,s)
s=B.K()
s.r=A.a_.j(0.6).gp(0)
b9.O(H.vJ,22,s)
for(b8=b9.c,u=0;u<4;++u){J.bq(b8.save())
b8.translate(0,-6)
b8.rotate((c0.y+u*3.141592653589793/2)*180/3.141592653589793,0,0)
s=B.bX(A.aOi,18,10)
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.r=A.hg.j(b7&&c0.fx>0.5?0.55:0.95).gp(0)
b9.c3(s,r)
b8.restore()}b8=B.K()
b8.r=A.bu.gp(0)
b9.O(H.vJ,4,b8)
b8=B.K()
b8.b=A.ab
b8.c=2
b8.r=A.cI.gp(0)
b9.O(H.vJ,22,b8)
b8=B.K()
b8.b=A.ab
b8.c=0.8
b8.r=A.kn.gp(0)
b9.O(H.vJ,14,b8)
return!0
case"speaker":n=B.bv(D.aUL,A.q5)
$.T()
b8=B.K()
b8.sam(D.avA.aE(0,new B.a0(n.a,n.b,n.c,n.d)))
b9.aq(n,b8)
m=b7?Math.sin(c1*40)*1.6:0
b8=B.K()
b8.sam(D.ePf.aE(0,B.c0(A.cH,15)))
b9.O(A.cH,14+m,b8)
b8=B.K()
b8.r=A.cR.gp(0)
b9.O(A.cH,5,b8)
b8=B.K()
b8.r=A.bq.gp(0)
b9.O(H.aa0,5+m*0.4,b8)
if(b7)for(b8=c1*18,u=1;u<=3;++u){s=B.c0(D.eCq,6+u*6+A.h.F(b8,6))
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.b=A.ab
r.c=1.8
r.r=A.cc.j(0.9-u*0.2).gp(0)
b9.cT(s,-0.8,1.6,!1,r)}return!0
case"clock":l=B.bv(D.fsM,A.q5)
$.T()
b8=B.K()
b8.sam(D.ccs.aE(0,new B.a0(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
b8=B.bv(D.aUN,A.kb)
s=B.K()
s.r=A.i9.gp(0)
b9.aq(b8,s)
if(b7){k=new B.Y(Date.now(),0,!1)
j=B.Kh(k)<500?":":" "
i=A.a.b4(A.n.v(B.d6(k)),2,"0")
h=A.a.b4(A.n.v(B.fK(k)),2,"0")
b8=B.K()
b8.r=A.be.j(0.12).gp(0)
b9.aw(D.aUN,b8)
c2.$5(b9,i+j+h,D.eFr,A.be,21)}b8=B.K()
b8.r=A.cI.gp(0)
b9.O(D.eFp,2.4,b8)
b8=B.K()
b8.r=A.cI.gp(0)
b9.O(D.eCv,2.4,b8)
return!0
case"calculator":l=B.bv(D.fss,A.iq)
$.T()
b8=B.K()
b8.sam(D.avB.aE(0,new B.a0(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
b8=B.bv(D.fsm,A.ho)
s=B.K()
s.r=(b7?A.a05:D.bws).gp(0)
b9.aq(b8,s)
if(b7)c2.$5(b9,"3.14159",D.eF5,A.ZL,10.5)
for(g=0;g<4;++g)for(b8=-6+g*8,s=b8+6,f=0;f<4;++f){r=-15+f*8
r=B.bv(new B.a0(r,b8,r+6,s),A.KV)
$.T()
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
q.r=(f===3?A.ci:A.bN).gp(0)
b9.aq(r,q)}return!0
case"phone":l=B.bv(D.fsh,A.iq)
$.T()
b8=B.K()
b8.r=N.mX.gp(0)
b9.aq(l,b8)
b8=B.K()
b8.b=A.ab
b8.c=1.9
b8.r=D.aml.gp(0)
b9.aq(l,b8)
e=B.bv(D.fs6,A.h9)
if(b7){b8=B.K()
b8.sam(D.cdE.aE(0,new B.a0(e.a,e.b,e.c,e.d)))
b9.aq(e,b8)
b8=b9.c
J.bq(b8.save())
b8.clipRRect(B.mS(e),$.mA(),!0)
b8.translate(-12,-25)
K.My(b9,D.fz9,c1,!1,b6,b6)
b8.restore()
d=A.h.F(c1*0.12,1)
b8=B.bv(D.fs3,A.ho)
s=B.K()
s.r=A.ba.gp(0)
b9.aq(b8,s)
s=B.K()
s.r=A.be.gp(0)
b9.aw(new B.a0(-10,14.5,-10+20*d,16.9),s)
c2.$5(b9,"\u26a1"+A.h.R(d*100)+"%",D.eEd,A.c,6)}else{b8=B.K()
b8.r=D.wJ.gp(0)
b9.aq(e,b8)}b8=B.bv(D.ft9,D.ePo)
s=B.K()
s.r=A.w.gp(0)
b9.aq(b8,s)
return!0
case"router":l=B.bv(D.fsL,A.p0)
$.T()
b8=B.K()
b8.sam(D.ccI.aE(0,new B.a0(l.a,l.b,l.c,l.d)))
b9.aq(l,b8)
for(a0=0;a0<2;++a0){a1=F.U7[a0]
b8=a1<0?-4:4
s=new B.ar(A.U,A.T,A.W,A.X,A.V)
s.r=A.cq.gp(0)
s.c=4
s.d=A.bF
b9.ah(new B.k(a1,-4),new B.k(a1+b8,-28),s)}for(u=0;u<4;++u){if(b7)a2=A.n.F(A.h.bb(c1*(3+u*1.3)),2)===0||u===0
else a2=!1
b8=new B.ar(A.U,A.T,A.W,A.X,A.V)
b8.r=(a2?A.bn:A.aM).gp(0)
b9.O(new B.k(-15+u*10,11),2.6,b8)}if(b7)for(b8=c1*10,u=1;u<=3;++u){s=B.c0(H.vJ,8+u*6+A.h.F(b8,6))
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.b=A.ab
r.c=1.8
r.r=A.f6.j(0.9-u*0.2).gp(0)
b9.cT(s,-2.3,1.5,!1,r)}return!0
case"siren":a3=b7?(Math.sin(c1*14)+1)/2:0
b8=B.bv(D.fsr,A.h9)
s=$.T()
r=B.K()
r.r=A.cT.gp(0)
b9.aq(b8,r)
if(b7){b8=B.K()
b8.r=A.aA.j(0.5*a3).gp(0)
b8.y=A.Da
b9.O(A.vI,34,b8)}a4=new B.aG(s.r,A.ai,b6,b6,B.a([],x.v))
a4.E(new B.b0(-16,12))
a4.E(new B.aq(-16,-2))
a4.E(new B.ct(0,-30,16,-2))
a4.E(new B.aq(16,12))
a4.E(new B.by())
b8=B.K()
b8.r=B.ap(A.eF,D.bmK,a3).gp(0)
b9.ae(a4,b8)
b8=B.K()
b8.b=A.ab
b8.c=1.4
b8.r=A.bV.gp(0)
b9.ae(a4,b8)
if(b7){b8=b9.c
J.bq(b8.save())
b8.translate(0,-2)
b9.jM(0,c1*7)
s=B.K()
s.r=A.c.j(0.7).gp(0)
s.c=3
b9.ah(A.J,H.aa0,s)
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
q=B.K()
q.sam(D.caQ.aE(0,D.fsD))
b9.ae(l,q)
q=new B.aG(s,A.ai,b6,b6,B.a([],r))
q.E(new B.b0(-8,-4))
q.E(new B.aq(-4,-13))
q.E(new B.aq(4,-13))
q.E(new B.aq(4,-4))
q.E(new B.by())
p=B.K()
p.r=A.fG.gp(0)
b9.ae(q,p)
r=new B.aG(s,A.ai,b6,b6,B.a([],r))
r.E(new B.b0(8,-4))
r.E(new B.aq(8,-13))
r.E(new B.aq(11,-13))
r.E(new B.aq(15,-4))
r.E(new B.by())
s=B.K()
s.r=A.fG.gp(0)
b9.ae(r,s)
for(a0=0;a0<2;++a0){a1=F.aF_[a0]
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
q.r=A.bN.gp(0)
q.c=1.6
b9.ah(A.J,new B.k(r*5.5,s*5.5),q)}b8.restore()}b8.restore()
if(b7)for(b8=c1*40,u=0;u<3;++u){s=A.h.F(b8+u*8,14)
r=-4+u*5
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
q.r=A.aF.gp(0)
q.c=1.6
b9.ah(new B.k(-34-s,r),new B.k(-42-s,r),q)}return!0
case"kettle":b8=$.T().r
s=x.v
l=new B.aG(b8,A.ai,b6,b6,B.a([],s))
l.E(new B.b0(-18,20))
l.E(new B.aq(-14,-12))
l.E(new B.ct(0,-20,14,-12))
l.E(new B.aq(18,20))
l.E(new B.by())
r=B.K()
r.sam(D.cbT.aE(0,D.fsq))
b9.ae(l,r)
r=new B.aG(b8,A.ai,b6,b6,B.a([],s))
r.E(new B.b0(14,-10))
r.E(new B.aq(30,-22))
r.E(new B.aq(32,-18))
r.E(new B.aq(16,-4))
r.E(new B.by())
q=B.K()
q.r=A.e2.gp(0)
b9.ae(r,q)
s=new B.aG(b8,A.ai,b6,b6,B.a([],s))
s.E(new B.b0(-14,-8))
s.E(new B.ct(-34,-6,-18,12))
b8=B.K()
b8.b=A.ab
b8.c=5
b8.r=A.aD.gp(0)
b9.ae(s,b8)
b8=B.K()
if(b7){s=B.ap(A.cS,A.uC,(Math.sin(c1*6)+1)/2)
s.toString}else s=A.cT
b8.r=s.gp(0)
b9.aw(D.fsp,b8)
if(b7){b8=B.K()
b8.r=A.cS.j(0.3).gp(0)
b8.y=A.n_
b9.O(A.a9Y,24,b8)
for(b8=c1*0.9,u=0;u<4;++u){a6=A.h.F(b8+u*0.25,1)
s=Math.sin(a6*9+u)
r=new B.ar(A.U,A.T,A.W,A.X,A.V)
r.r=A.c.j(0.6*(1-a6)).gp(0)
b9.O(new B.k(30+s*4,-26-a6*26),3+a6*5,r)}}b8=B.K()
b8.r=A.aD.gp(0)
b9.O(D.eBt,3,b8)
return!0
case"lamp":if(b7){u=A.h.D(0.4+0.12*(Math.abs(c0.dy)-3),0.4,1)
b8=new B.aG($.T().r,A.ai,b6,b6,B.a([],x.v))
b8.E(new B.b0(-10,-14))
b8.E(new B.aq(-30,24))
b8.E(new B.aq(10,24))
b8.E(new B.aq(8,-14))
b8.E(new B.by())
s=B.K()
s.r=A.eN.j(0.28*u).gp(0)
b9.ae(b8,s)
s=B.K()
s.r=A.eN.j(0.5*u).gp(0)
s.y=Z.PG
b9.O(D.eFx,24,s)}b8=B.bv(D.ft2,A.h9)
s=$.T()
r=B.K()
r.r=A.cT.gp(0)
b9.aq(b8,r)
r=B.K()
r.r=A.cR.gp(0)
r.c=3
r.d=A.bF
b9.ah(D.eBJ,D.aOt,r)
r=B.K()
r.r=A.cR.gp(0)
r.c=3
r.d=A.bF
b9.ah(D.aOt,D.eFy,r)
a7=new B.aG(s.r,A.ai,b6,b6,B.a([],x.v))
a7.E(new B.b0(-14,-16))
a7.E(new B.aq(6,-26))
a7.E(new B.aq(10,-12))
a7.E(new B.aq(-10,-6))
a7.E(new B.by())
s=B.K()
s.r=(b7?A.aW:A.jV).gp(0)
b9.ae(a7,s)
b8=B.K()
b8.r=(b7?A.c:A.bq).gp(0)
b9.O(D.eFB,4,b8)
return!0
case"lights":b8=$.T().r
s=x.v
a8=new B.aG(b8,A.ai,b6,b6,B.a([],s))
a8.E(new B.b0(-34,-6))
a8.E(new B.ct(0,22,34,-6))
r=B.K()
r.b=A.ab
r.c=2
r.r=A.i0.gp(0)
b9.ae(a8,r)
for(r=c1*2.4,u=0;u<5;++u){a9=(u+0.5)/5
q=-34+68*a9
p=-6+4*a9*(1-a9)*4*4.2/1*0.75+0
b0=b7&&A.h.F(r+u*0.7,1.8)<1.1
if(b0){b1=new B.ar(A.U,A.T,A.W,A.X,A.V)
b1.r=D.a6o[u].j(0.6).gp(0)
b1.y=A.HX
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
q=new B.ct(q,p+17,q-5,b3)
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
if(b0)p=D.a6o[u]
else{p=B.ap(D.a6o[u],A.w,0.65)
p.toString}q.r=p.gp(0)
b9.ae(b2,q)}return!0}return C.iyk(b9,c0,c1,c2)},
h8:function h8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hjW(d){var w=D.mt.h(0,d)
return(w==null?null:w.b)===D.B6},
izz(d,e,f){return B.a8(d,!1).cg(B.vu(null,!1,!0,!0,new C.h4N(e,f),A.f_,null,A.px,new C.h4O(),x.H))},
Kw:function Kw(d,e){this.a=d
this.b=e},
mr:function mr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
h4N:function h4N(d,e){this.a=d
this.b=e},
h4O:function h4O(){},
WG:function WG(d,e,f){this.c=d
this.d=e
this.a=f},
aFS:function aFS(d,e,f){var _=this
_.d=$
_.e=null
_.r=_.f=!1
_.w=-99
_.x=d
_.z=_.y=0
_.bv$=e
_.ab$=f
_.c=_.a=null},
dYO:function dYO(d,e){this.a=d
this.b=e},
dYP:function dYP(d,e,f){this.a=d
this.b=e
this.c=f},
dYZ:function dYZ(d,e,f){this.a=d
this.b=e
this.c=f},
dYN:function dYN(d,e){this.a=d
this.b=e},
dYM:function dYM(d,e){this.a=d
this.b=e},
dZ_:function dZ_(d,e){this.a=d
this.b=e},
dZ0:function dZ0(d){this.a=d},
dYG:function dYG(d,e){this.a=d
this.b=e},
dYF:function dYF(d,e){this.a=d
this.b=e},
dYE:function dYE(d){this.a=d},
dYX:function dYX(){},
dYT:function dYT(d){this.a=d},
dYU:function dYU(d){this.a=d},
dYV:function dYV(d){this.a=d},
dYW:function dYW(d){this.a=d},
dZ1:function dZ1(d){this.a=d},
dYS:function dYS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dYQ:function dYQ(){},
dYR:function dYR(d){this.a=d},
dYY:function dYY(d,e){this.a=d
this.b=e},
dYL:function dYL(d,e){this.a=d
this.b=e},
dYJ:function dYJ(d){this.a=d},
dYK:function dYK(d){this.a=d},
dYD:function dYD(d){this.a=d},
dYI:function dYI(d,e,f){this.a=d
this.b=e
this.c=f},
dYH:function dYH(d){this.a=d},
bz0:function bz0(d,e,f){this.b=d
this.c=e
this.a=f},
agE:function agE(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
aOj:function aOj(){},
a2S(d,e,f,g,h,i){return new C.bxN(d,e,f,g,h,i)},
bxN:function bxN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fvb:function fvb(){},
fvc:function fvc(){},
fvd:function fvd(){},
fve:function fve(){},
fvf:function fvf(){},
fvg:function fvg(){},
fvh:function fvh(){},
fvi:function fvi(){},
aaf:function aaf(d){this.a=d},
coF:function coF(d){this.a=d},
coG:function coG(){},
coE:function coE(d,e){this.a=d
this.b=e},
coD:function coD(d){this.a=d},
Yg:function Yg(d){this.a=d},
aHt:function aHt(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.r=_.f=0
_.w=""
_.x=-1
_.hk$=f
_.mm$=g
_.fp$=h
_.hl$=i
_.bv$=j
_.ab$=k
_.c=_.a=null},
eW1:function eW1(d){this.a=d},
eVY:function eVY(d){this.a=d},
eVX:function eVX(d,e){this.a=d
this.b=e},
eW_:function eW_(d,e){this.a=d
this.b=e},
eVZ:function eVZ(d,e){this.a=d
this.b=e},
eW0:function eW0(d){this.a=d},
bzc:function bzc(d,e,f){this.b=d
this.c=e
this.a=f},
X2:function X2(d){this.a=d},
bna:function bna(d,e,f,g,h,i){var _=this
_.d=25
_.e=1500
_.f=!1
_.r=0
_.hk$=d
_.mm$=e
_.fp$=f
_.hl$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
e5a:function e5a(){},
e5b:function e5b(){},
e55:function e55(d,e){this.a=d
this.b=e},
e57:function e57(d,e){this.a=d
this.b=e},
e58:function e58(d){this.a=d},
e56:function e56(d){this.a=d},
e59:function e59(d){this.a=d},
btT:function btT(d,e,f){this.b=d
this.c=e
this.a=f},
We:function We(d){this.a=d},
bmK:function bmK(d,e,f,g,h,i){var _=this
_.d="Calm"
_.e=!1
_.f=0
_.r=-1
_.w=0
_.hk$=d
_.mm$=e
_.fp$=f
_.hl$=g
_.bv$=h
_.ab$=i
_.c=_.a=null},
dQ7:function dQ7(){},
dQ8:function dQ8(){},
dQ2:function dQ2(){},
dQ5:function dQ5(d,e){this.a=d
this.b=e},
dQ4:function dQ4(d,e){this.a=d
this.b=e},
dQ6:function dQ6(d){this.a=d},
dQ3:function dQ3(d){this.a=d},
aKZ:function aKZ(d,e,f){this.a=d
this.b=e
this.c=f},
WV:function WV(d){this.a=d},
bn1:function bn1(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=6
_.w=!1
_.x=g
_.c=_.a=null},
e0X:function e0X(d,e){this.a=d
this.b=e},
e0Y:function e0Y(d){this.a=d},
e0W:function e0W(d,e){this.a=d
this.b=e},
e0Z:function e0Z(d){this.a=d},
e0V:function e0V(d,e){this.a=d
this.b=e},
e1_:function e1_(d){this.a=d},
e0U:function e0U(d,e){this.a=d
this.b=e},
e10:function e10(d,e){this.a=d
this.b=e},
e0T:function e0T(d,e){this.a=d
this.b=e},
e11:function e11(d){this.a=d},
e0S:function e0S(d,e){this.a=d
this.b=e},
e12:function e12(d){this.a=d},
e0R:function e0R(d){this.a=d},
e13:function e13(d){this.a=d},
e0Q:function e0Q(d){this.a=d},
e14:function e14(d){this.a=d},
e15:function e15(d){this.a=d},
e0P:function e0P(d){this.a=d},
bp1:function bp1(d,e,f){this.b=d
this.c=e
this.a=f},
XE:function XE(d){this.a=d},
aGJ:function aGJ(d,e){var _=this
_.d=6
_.e=$
_.f=d
_.r=e
_.w=0
_.x=!1
_.c=_.a=null},
epE:function epE(d,e){this.a=d
this.b=e},
epF:function epF(d,e,f){this.a=d
this.b=e
this.c=f},
epD:function epD(d,e,f){this.a=d
this.b=e
this.c=f},
epG:function epG(d){this.a=d},
epC:function epC(d){this.a=d},
epK:function epK(d){this.a=d},
epJ:function epJ(d,e){this.a=d
this.b=e},
epI:function epI(d,e){this.a=d
this.b=e},
epL:function epL(d,e){this.a=d
this.b=e},
epH:function epH(d,e){this.a=d
this.b=e},
epM:function epM(d){this.a=d},
XQ:function XQ(d){this.a=d},
aH6:function aH6(d){var _=this
_.d=d
_.e=0
_.f=-1
_.w=_.r=!1
_.x=0
_.y="Press Start"
_.c=_.a=null},
eCM:function eCM(d){this.a=d},
eCN:function eCN(d){this.a=d},
eCK:function eCK(d,e){this.a=d
this.b=e},
eCL:function eCL(d){this.a=d},
eCJ:function eCJ(d){this.a=d},
eCO:function eCO(d){this.a=d},
eCP:function eCP(d){this.a=d},
eCQ:function eCQ(d){this.a=d},
eCR:function eCR(d,e){this.a=d
this.b=e},
Y7:function Y7(d){this.a=d},
bof:function bof(d){var _=this
_.d=d
_.e=10
_.f=2
_.r=!1
_.c=_.a=null},
eRo:function eRo(){},
eRx:function eRx(){},
eRt:function eRt(d){this.a=d},
eRs:function eRs(){},
eRu:function eRu(d,e){this.a=d
this.b=e},
eRr:function eRr(d,e){this.a=d
this.b=e},
eRv:function eRv(d){this.a=d},
eRq:function eRq(d,e){this.a=d
this.b=e},
eRw:function eRw(d){this.a=d},
eRp:function eRp(d){this.a=d},
XD:function XD(d){this.a=d},
bnJ:function bnJ(d,e,f,g,h,i,j,k){var _=this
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
_.mm$=g
_.fp$=h
_.hl$=i
_.bv$=j
_.ab$=k
_.c=_.a=null},
eoj:function eoj(){},
eok:function eok(){},
eoc:function eoc(d){this.a=d},
eob:function eob(d){this.a=d},
eod:function eod(d){this.a=d},
eoa:function eoa(d){this.a=d},
eoe:function eoe(d){this.a=d},
eo9:function eo9(d){this.a=d},
eof:function eof(d,e){this.a=d
this.b=e},
eo8:function eo8(d,e){this.a=d
this.b=e},
eog:function eog(d){this.a=d},
eo7:function eo7(d,e){this.a=d
this.b=e},
eoh:function eoh(d){this.a=d},
eo6:function eo6(d,e){this.a=d
this.b=e},
eoi:function eoi(d){this.a=d},
eo5:function eo5(d,e){this.a=d
this.b=e},
bgD:function bgD(d,e,f){this.c=d
this.d=e
this.a=f},
aO5:function aO5(){},
bAV:function bAV(){},
aOp:function aOp(){},
bB0:function bB0(){},
aON:function aON(){},
bB7:function bB7(){},
aPe:function aPe(){},
bBh:function bBh(){},
K1(d,e,f,g){var w,v,u,t,s,r,q,p=$.auo
if(p==="music"||p==="space"){for(p=e.length,w=0;w<e.length;e.length===p||(0,B.H)(e),++w)E.mK(d,e[w],f,g)
return}for(p=B.cF(e,0,B.ds(4,"count",x.S),B.U(e).c),v=p.$ti,p=new B.bN(p,p.gI(0),v.k("bN<ak.E>")),u=x.H,v=v.k("ak.E"),t=0;p.A();t=r){s=p.d
if(s==null)s=v.a(s)
r=t+1
q=t*70
if(q===0)E.mK(d,s,f,g)
else B.bO(new B.bh(1000*q),new C.coB(d,s,f,g),u)}},
clX(d){return C.i2q(d)},
i2q(d){var w=0,v=B.j(x.P),u,t=2,s=[],r,q,p,o,n,m,l
var $async$clX=B.e(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.aB(),$async$clX)
case 7:r=f
q=B.aZ(J.t(r.a,"ngmy_play_progress_v1_"+d))
if(q==null){u=B.S(x.N,x.z)
w=1
break}p=A.R.aN(0,q,null)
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
return B.i($async$clX,v)},
b48(d,e){return C.i2r(d,e)},
i2r(d,e){var w=0,v=B.j(x.H),u=1,t=[],s,r,q
var $async$b48=B.e(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$b48)
case 6:s=g
w=7
return B.b(s.aD("String","ngmy_play_progress_v1_"+d,A.R.au(e,null)),$async$b48)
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
return B.i($async$b48,v)},
coB:function coB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iom(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=B.S(x.Y,x.S)
for(w=d.a,v=0;v<w.length;++v)l.n(0,w[v],v)
u=B.a([],x.B)
for(t=w.length,s=x.N,r=x.K,q=0;q<w.length;w.length===t||(0,B.H)(w),++q){p=w[q]
u.push(B.J(["k",p.b,"x",B.M7(A.h.a7(p.c,4)),"y",B.M7(A.h.a7(p.d,4)),"v",p.e,"l",B.M7(A.h.a7(p.f,3)),"o",p.r,"on",p.w,"b",p.x,"bw",p.ay,"c",B.M7(A.h.a7(p.as,3)),"ch",p.at,"vc",B.M7(A.h.a7(p.z,3)),"s",B.M7(A.h.a7(p.ch,2))],s,r))}w=B.a([],x.U)
for(t=d.b,o=t.length,n=x.bN,q=0;q<t.length;t.length===o||(0,B.H)(t),++q){m=t[q]
w.push(B.a([l.h(0,m.a),m.b,l.h(0,m.c),m.d],n))}l=B.A(f,B.a1(f).k("ck.E"))
A.d.fA(l)
return A.R.au(B.J(["parts",u,"wires",w,"challenge",e,"done",l],s,r),null)},
iyI(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null
try{w=A.R.aN(0,a7,a5)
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
if(!$.qU().an(0,s)){J.bR(v,null)
continue}d=s
a0=B.aU(J.t(t,"x"))
if(a0==null)a0=0.5
a1=B.aU(J.t(t,"y"))
if(a1==null)a1=0.5
a2="p"+a6.c++
a3=new C.u7(a2,d,a0,a1)
a3.asW(a2,d,a0,a1)
h.push(a3)
r=a3
a1=B.aU(J.t(t,"v"))
d=a1==null?r.e:a1
r.e=d
d=B.aU(J.t(t,"l"))
if(d==null)d=r.f
r.f=d
d=B.aU(J.t(t,"o"))
if(d==null)d=r.r
r.r=d
d=B.kx(J.t(t,"on"))
if(d==null)d=r.w
r.w=d
d=B.kx(J.t(t,"b"))
r.x=d===!0
d=B.aZ(J.t(t,"bw"))
if(d==null)d=""
r.ay=d
d=B.aU(J.t(t,"c"))
if(d==null)d=r.as
r.as=d
d=B.aU(J.t(t,"ch"))
r.at=A.h.M(d==null?0:d)
d=B.aU(J.t(t,"vc"))
if(d==null)d=0
r.z=d
d=B.aU(J.t(t,"s"))
r.ch=A.h.D(d==null?1:d,1,5.2)
J.bR(v,r)}i=g.a(J.t(w,"wires"))
i=J.aJ(i==null?A.bK:i)
h=x.j
while(i.A()){q=i.gN(i)
p=h.a(q)
f=B.aU(J.t(p,0))
o=f==null?a5:A.h.M(f)
f=B.aU(J.t(p,2))
n=f==null?a5:A.h.M(f)
if(o==null||n==null||o<0||n<0||o>=J.aa(v)||n>=J.aa(v))continue
m=J.t(v,o)
l=J.t(v,n)
if(m!=null&&l!=null)a6.amM(m,A.h.M(B.cZ(J.t(p,1))),l,A.h.M(B.cZ(J.t(p,3))))}i=B.aU(J.t(w,"challenge"))
i=A.h.M(i==null?0:i)
k=B.aT(x.S)
h=g.a(J.t(w,"done"))
h=J.aJ(h==null?A.bK:h)
while(h.A()){j=h.gN(h)
J.bR(k,A.h.M(B.cZ(j)))}return new B.bs_(i,k)}catch(a4){return a5}},
fNd(){var w=0,v=B.j(x.T),u,t=2,s=[],r,q,p,o,n
var $async$fNd=B.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=B
n=J
w=7
return B.b(B.aB(),$async$fNd)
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
return B.i($async$fNd,v)},
bHQ(d){return C.iAm(d)},
iAm(d){var w=0,v=B.j(x.H),u=1,t=[],s,r
var $async$bHQ=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=7
return B.b(B.aB(),$async$bHQ)
case 7:w=6
return B.b(f.aD("String","ngmy_electronics_lab_v1",d),$async$bHQ)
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
return B.i($async$bHQ,v)},
fU1(d,e,f){var w=0,v=B.j(x.I),u,t,s,r,q,p
var $async$fU1=B.e(function(g,h){if(g===1)return B.f(h,v)
for(;;)switch(w){case 0:if(d.c===e&&d.d===f){u=d
w=1
break}$.T()
t=new B.py(new B.p8())
s=B.wg(t,null)
r=B.K()
r.r=A.c4.gp(0)
s.aw(new B.a0(0,0,e,f),r)
s.bhc(0,d,A.J,B.K())
q=t.nG()
w=3
return B.b(q.w4(e,f),$async$fU1)
case 3:p=h
q.t()
d.t()
u=p
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$fU1,v)}},D,H,At,Au,Av,A2,Aw,Ax
J=c[1]
B=c[0]
A=c[2]
V=c[153]
A7=c[194]
A3=c[134]
P=c[93]
A8=c[166]
A9=c[193]
T=c[189]
A4=c[192]
Aa=c[198]
A5=c[197]
U=c[188]
R=c[46]
W=c[184]
Ab=c[201]
Ac=c[180]
M=c[191]
Ad=c[149]
Ae=c[182]
Af=c[114]
X=c[115]
Y=c[190]
Ag=c[199]
Ah=c[95]
Ai=c[164]
Aj=c[83]
S=c[176]
Z=c[186]
A_=c[92]
Ak=c[98]
Al=c[99]
Am=c[157]
A0=c[172]
A1=c[202]
An=c[147]
E=c[33]
I=c[3]
G=c[44]
L=c[151]
Ao=c[145]
Ap=c[169]
Aq=c[195]
A6=c[204]
O=c[200]
Q=c[177]
Ar=c[203]
As=c[30]
K=c[32]
F=c[140]
N=c[142]
C=a.updateHolder(c[22],C)
D=c[185]
H=c[187]
At=c[112]
Au=c[128]
Av=c[72]
A2=c[196]
Aw=c[62]
Ax=c[111]
C.amb.prototype={}
C.Xq.prototype={
S(){return new C.bnA(B.S(x.N,x.i),new B.aw(A.az,$.aA()),B.a([],x.X),B.a([],x.eZ),B.lX(0,null,null))}}
C.bnA.prototype={
gXG(){var w,v=this.d
if(v===$){w=this.a.c
this.d=w
v=w}return v},
t(){var w,v,u
for(w=this.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
this.ch.t()
this.a4()},
QA(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$QA=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:q=t.w
p=t.f
o=A.a.i(p.a.a)
if(q==null||o.length===0||t.ax||t.x){w=1
break}s=$.aV.aF$.d.c
if(s!=null)s.iW()
p.bQ(0,A.cx)
t.l(new C.eks(t))
t.a.toString
p=t.gXG()
w=3
return B.b(C.bDc(C.ibx(q,C.io7(p),o,t.ay)),$async$QA)
case 3:s=e
r=s==null?null:J.iT(s)
if(r==null||r.length===0||A.a.Z(r,"{"))r=C.ipC(q,p,o)
if(t.c==null){w=1
break}t.l(new C.ekt(t,o,r))
$.aV.ry$.push(new C.eku(t))
case 1:return B.h(u,v)}})
return B.i($async$QA,v)},
ZH(d){return this.c3A(d)},
aZf(){return this.ZH(null)},
c3A(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n,m
var $async$ZH=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:p={}
o=A.a.i(d==null?t.f.a.a:d)
if(o.length===0||t.x||t.y){w=1
break}s=$.aV.aF$.d.c
if(s!=null)s.iW()
t.f.sb7(0,o)
t.l(new C.ekF(t))
G.dI(500,"",160,-0.5,0.25,"square")
t.a.toString
n=p
m=C
w=3
return B.b(C.bDc(C.ij3(o)),$async$ZH)
case 3:r=n.a=m.iyp(f)
p.b=""
if(r!=null&&!C.io8(r.d)){p.a=null
p.b="The first idea did not make a complete loop, so I used a proven design."
s=null}else s=r
if(s==null)s=p.a=C.ipD(o)
q=B.ag(y.f,!0,!1,!1,!1)
if(q.b.test(o.toLowerCase())&&s.e.length===0)p.a=new C.amb(s.a,s.b,s.c,s.d,y.d,s.f)
if(t.c==null){w=1
break}t.l(new C.ekG(p,t))
t.c9a(p.a)
case 1:return B.h(u,v)}})
return B.i($async$ZH,v)},
c9a(d){var w,v,u,t,s,r,q,p,o,n,m=this,l={}
for(w=m.r,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
A.d.a6(w)
w=++m.as
v=m.gXG()
A.d.a6(v.a)
A.d.a6(v.b)
m.e.a6(0)
m.l(new C.ekB(m))
t=d.d
s=B.S(x.N,x.Y)
v=t.c
r=t.d
q=v.length+r.length+1
l.a=0
p=new C.ekz(m,w)
for(o=500,n=0;n<v.length;++n){p.$2(o,new C.ekC(l,m,v[n],s,n,q,d))
o+=650}o+=250
for(w=r.length,u=0;u<r.length;r.length===w||(0,B.H)(r),++u){p.$2(o,new C.ekD(l,m,s,r[u],q,d))
o+=520}p.$2(o+200,new C.ekE(m,d))},
C(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.w,j=m.ay,i=j.length===0?200:260,h=A.bj.j(0.1),g=B.p(16),f=B.M(A.bj.j(0.35),A.r,1)
if(m.x)j=B.B(B.a([D.fAF,A.bc,B.E(B.c(m.Q,l,l,l,l,l,l,A.Bi,l,l,l),1)],x.p),A.m,l,A.e,A.j,0,l,l)
else if(k==null)j=D.h0d
else{w=B.E(B.c(k.a,l,l,l,l,l,l,A.LW,l,l,l),1)
v=x.p
w=B.a([B.B(B.a([w,B.c(k.f?"\ud83e\udd16 AI design":"\ud83d\udcda From the library",l,l,l,l,l,l,D.fLy,l,l,l)],v),A.m,l,A.e,A.j,0,l,l)],v)
u=m.Q
if(u.length!==0)w.push(new B.C(A.qT,B.c(u,l,l,l,l,l,l,D.fOn,l,l,l),l))
w.push(A.cU)
w.push(B.c(k.b,l,l,l,l,l,l,A0.Fn,l,l,l))
u=k.e
if(u.length!==0){t=A.aW.j(0.12)
s=B.p(10)
w.push(B.r(l,B.c(u,l,l,l,l,l,l,D.fQY,l,l,l),A.f,l,l,new B.q(t,l,l,s,l,l,A.o),l,l,l,A.hh,A.ct,l,l,l))}w.push(A.ak)
for(u=k.c,r=0;r<u.length;++r){t=m.z
s=r<t
if(s)t="\u2705"
else t=r===t&&m.y?"\ud83d\udd27":"\u2b1c"
t=B.c(t,l,l,l,l,l,l,A.nh,l,l,l)
q=u[r]
s=s?A.c:A.aF
w.push(new B.C(A.Hu,new B.c1(A.aK,A.e,A.j,A.B,l,A.p,l,0,B.a([t,A.b9,new B.bz(1,A.b6,B.c(q,l,l,l,l,l,l,new B.I(!0,s,l,l,l,l,12,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],v),l),l))}for(u=j.length,p=0;p<j.length;j.length===u||(0,B.H)(j),++p){o=j[p]
t=A.bj.j(0.3)
s=new B.aL(12,12)
s=B.r(l,B.c(o.a,l,l,l,l,l,l,A.WV,l,l,l),A.f,l,l,new B.q(t,l,l,new B.bb(s,s,s,s),l,l,A.o),l,l,l,l,A.hi,l,l,l)
t=A.c.j(0.07)
q=new B.aL(12,12)
A.d.u(w,B.a([A.P,new B.bJ(A.a9,l,l,s,l),A.at,B.r(l,B.c(o.b,l,l,l,l,l,l,D.fWB,l,l,l),A.f,l,l,new B.q(t,l,l,new B.bb(q,q,q,q),l,l,A.o),l,l,l,l,A.bX,l,l,l)],v))}if(m.ax)w.push(D.eH3)
j=B.cf(B.x(w,A.B,l,A.e,A.j,0,A.p),A.t,m.ch,A.y,l,l,l,l,l,A.ah)}w=x.p
g=B.x(B.a([B.aki(B.r(l,j,A.f,l,new B.b_(0,1/0,0,i),new B.q(h,l,f,g,l,l,A.o),l,l,l,D.bGi,A.ek,l,l,1/0),A.b4,A.ih),B.E(C.hoW(m.gXG(),l,l,m.e),1)],w),A.m,l,A.e,A.j,0,A.p)
f=B.a([],w)
j=k!=null
if(j){i=m.at
i=B.a([new E.e_("Ask about it",i,new C.ekJ(m),l,A.bj,l),new E.e_("Invent something new",!i,new C.ekK(m),l,A.bj,l)],w)
if(m.at)for(p=0;p<3;++p){n=D.dCm[p]
i.push(new E.e_(n,!1,new C.ekL(m,n),l,A.bj,l))}f.push(new E.fk(i,l,l))}if(!j||!m.at){i=B.a([],w)
for(p=0;p<8;++p){r=D.dit[p]
i.push(new E.e_(r,!1,new C.ekM(m,r),l,A.bj,l))}f.push(new E.fk(i,l,l))}i=m.at&&j?"Ask a question about it\u2026":"I want to make\u2026"
h=A.c.j(0.07)
i=B.E(B.aQ(l,A.M,!1,l,!0,A.t,l,B.aS(),m.f,l,l,l,l,l,2,B.bC(l,new B.b8(4,B.p(16),A.a1),l,A.fp,l,l,l,l,!0,l,l,l,l,l,l,h,!0,l,l,l,l,l,l,l,l,l,l,l,l,l,A.jn,i,l,l,l,l,l,!0,l,l,l,!0,!0,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l),A.y,!0,l,!0,l,!1,l,A.am,l,l,l,l,l,l,l,l,l,1,l,l,!1,"\u2022",l,l,l,new C.ekN(m,k),l,!1,l,l,!1,l,!0,l,A.ag,l,l,l,l,l,l,l,l,l,l,l,A.dp,!0,A.a8,l,A.as,l,A.WL,l,l),1)
h=m.at
v=h&&j?D.bWh:A.e7
j=h&&j?"Ask":"Invent"
f.push(B.B(B.a([i,A.aa,new E.fL(v,j,new C.ekO(m,k),A.bj,l)],w),A.m,l,A.e,A.j,0,l,l))
return E.lY(A.bj,A.fa,'Type what you want to make, in your own words: "a radio that works without a battery", "a fan powered by wind", "a night light". The AI works out which parts you need, then you watch them being put on the board and wired up, one by one. When it is built it runs for real, so tap the parts to see how they work and change them.\n\nThe AI is honest about physics: nobody can make free energy from nothing, but it can show you how to make electricity from sunlight, wind or your own hands instead of a battery.\n\nYou can add or remove parts yourself afterwards. If the AI is not reachable the app uses its own library of designs.',g,"AI INVENTOR",B.x(f,A.m,l,A.e,A.O,0,A.p))}}
C.Hi.prototype={}
C.vD.prototype={}
C.XL.prototype={
S(){return new C.aGY(A.J,A.J,A.aw,B.aT(x.S),$,A.bC,0,B.a([],x.X),null,null)}}
C.aGY.prototype={
gb_B(){var w,v,u,t=this,s=D.Jj[t.cx],r=D.U8[t.cy],q=D.E5[t.db],p=B.a([],x.n)
for(w=t.dx,w=B.e6(w,w.r,B.a1(w).c),v=w.$ti.c;w.A();){u=w.d
p.push(D.aDd[u==null?v.a(u):u].c)}return 0.8+s.c+r.c+q.c+A.d.cL(p,0,new C.ewS())},
ga4o(){return D.Jj[this.cx].d/this.gb_B()},
gaRz(){return 0.1*(D.Jj[this.cx].d/0.9)/D.U8[this.cy].d},
a1(){this.a3()
this.mx()
C.clX("rocket_lander").bD(new C.exb(this),x.k)},
c9j(){var w=this
w.ay=A.h.D(0.36-w.d*0.035,0.14,0.4)
w.ax=0.2+A.d6.ag()*0.6
w.f=new B.k(0.15+A.d6.ag()*0.7,0.08)
w.r=new B.k((A.d6.ag()-0.5)*0.08,0)
w.w=0
w.x=1
w.dy=!1
w.as="flying"
w.at=""},
mP(d){var w,v,u,t,s,r,q,p,o,n,m=this
m.CW+=d
if(m.as!=="flying"){m.l(new C.exc())
return}w=D.tz[m.d]
if(m.y)m.w=m.w-d*2.2
if(m.z)m.w=m.w+d*2.2
m.w=A.h.D(m.w,-1.2,1.2)
if(m.dx.q(0,1)&&!m.y&&!m.z)m.w=m.w*Math.max(0,1-d*2.5)
v=new B.k(0,w.b/9.81*0.28)
if(m.Q&&m.x>0){u=m.ga4o()
v=v.X(0,new B.k(Math.sin(m.w)*u,-Math.cos(m.w)*u))
m.x=Math.max(0,m.x-d*m.gaRz())}if(m.dy){t=m.r
v=v.az(0,t.aG(0,t.gcC()*6*D.aFh[m.d]))}t=m.r=m.r.X(0,v.aG(0,d))
s=m.f=m.f.X(0,t.aG(0,d))
r=s.a
if(r<0.02||r>0.98){m.r=new B.k(-t.a*0.4,t.b)
t=new B.k(A.h.D(r,0.02,0.98),m.f.b)
m.f=t}else t=s
if(t.b<0.02)t=m.f=new B.k(t.a,0.02)
if(t.b>=0.86){q=Math.abs(t.a-m.ax)<m.ay/2
t=m.r
s=t.b
r=m.db
p=D.E5[r].d
o=!1
if(s<p)if(Math.abs(t.a)<0.08){t=m.w
n=r===2?0.5:0.3
n=Math.abs(t)<n
o=n}if(q&&o){m.as="landed"
t=m.d+1
s=m.e
if(t>s&&t<7)m.e=t
else t=s
C.b48("rocket_lander",B.J(["unlocked",t],x.N,x.z))
C.K1("bell",B.a([0,4,7,12],x.t),600,0.45)}else{m.as="crashed"
if(!q)t="You missed the landing pad."
else if(s>=p)if(m.ga4o()/(D.tz[m.d].b/9.81*0.28)<1)t="Too fast, and with a thrust-to-weight ratio of "+A.h.a7(m.ga4o()/(D.tz[m.d].b/9.81*0.28),2)+" this rocket can never hover here. Build with a bigger engine or less weight."
else t=m.x<=0?"You ran out of fuel. A bigger tank carries more, but weighs more.":"Too fast! Start the engine earlier to slow down."
else{t=m.w
s=r===2?0.5:0.3
t=Math.abs(t)>=s?"Not upright. Level out before you land.":"Sideways drift was too big."}m.at=t
G.dI(80,"",500,0,0.6,"noise")
B.fX()}}if(m.Q&&m.x>0&&A.n.F(A.h.bb(m.CW*20),2)===0)G.dI(90,"",70,0,0.12,"noise")
m.l(new C.exd())},
ahW(d,e,f,g,h){var w,v=null,u=B.c(d,v,v,v,v,v,v,D.fNR,v,v,v),t=x.p,s=B.a([],t)
for(w=0;w<3;++w)s.push(new E.e_(e[w].a,f.$1(w),new C.ewU(this,g,w),v,h,v))
return new B.C(A.f7,B.x(B.a([u,A.cU,B.bY(A.bE,s,A.bp,v,6,6)],t),A.B,v,A.e,A.j,0,A.p),v)},
bIx(d){var w,v,u,t,s=this,r=null,q=s.ga4o()/(D.tz[s.d].b/9.81*0.28)>=1,p=A.h.R(1/s.gaRz()),o=D.aFh[s.d],n=B.p(24),m=d.c,l=B.M(m.j(0.6),A.r,1)
m=B.a([B.c("Build a rocket for "+d.a,r,r,r,r,r,r,B.o(r,r,m,r,r,r,r,r,r,r,r,19,r,r,A.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A.at,B.c(d.d+" Gravity here: "+B.v(d.b)+" m/s\xb2.",r,r,r,r,r,r,F.acR,r,r,r),A.Y,s.ahW("ENGINE: "+D.Jj[s.cx].b,D.Jj,new C.ewJ(s),new C.ewK(s),A.cS),s.ahW("FUEL TANK: "+D.U8[s.cy].b,D.U8,new C.ewL(s),new C.ewM(s),A.be),s.ahW("LANDING GEAR: "+D.E5[s.db].b,D.E5,new C.ewN(s),new C.ewO(s),A.aI),s.ahW("EXTRAS (tap to add)",D.aDd,new C.ewP(s),new C.ewQ(s),A.bj)],x.p)
if(s.dx.q(0,2)&&!(o>0))m.push(D.hiB)
o=(q?A.be:A.c7).j(0.14)
w=B.p(12)
v=A.h.a7(s.gb_B(),2)
u=A.h.a7(s.ga4o()/(D.tz[s.d].b/9.81*0.28),2)
t=q?"\u2714 the engine can beat gravity and slow you down":"\u2716 under 1: the engine is too weak to hold the rocket up here!"
m.push(B.r(r,B.c("Weight (mass): "+v+"\nThrust-to-weight ratio: "+u+" "+t+"\nFuel lasts about "+p+" seconds of burning.\nSafe landing speed: "+A.h.R(D.E5[s.db].d*100)+".",r,r,r,r,r,r,D.fOw,r,r,r),A.f,r,r,new B.q(o,r,r,w,r,r,A.o),r,r,r,A.hh,A.bX,r,r,r))
m.push(A.Y)
m.push(new B.bJ(A.A,r,r,new E.fL(A.pR,"Launch",new C.ewR(s),A.be,r),r))
return B.at(B.r(r,B.cf(B.x(m,A.B,r,A.e,A.O,0,A.p),A.t,r,A.y,r,r,A.bR,r,r,A.ah),A.f,r,A.m0,new B.q(D.bvW,r,l,n,r,r,A.o),r,r,r,A.bX,r,r,r,r),r,r,r)},
b0M(d,e,f,g){var w=null,v=f?A.cS:A.c.j(0.1),u=B.p(18),t=B.M(A.aX,A.r,1)
return B.n4(A.iM,B.r(w,B.W(d,A.c,w,w,w,30),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,62,w,w,w,w,w,g),w,new C.ewG(e),new C.ewH(e),w,w,w,w,new C.ewI(e))},
b0L(d,e,f){return this.b0M(d,e,f,74)},
C(d){var w,v,u,t,s=this,r=null,q=B.ch(new C.ex4(s,D.tz[s.d])),p=x.p,o=B.a([],p)
for(w=0;w<7;++w){v=w<=s.e?D.tz[w].a:"\ud83d\udd12"
o.push(new E.e_(v,s.d===w,new C.ex5(s,w),r,D.tz[w].c,r))}v=B.a([s.b0L(F.asQ,new C.ex6(s),s.y),A.bc,s.b0M(A.zR,new C.ex7(s),s.Q,130),A.bc,s.b0L(A.R1,new C.ex8(s),s.z)],p)
if(s.dx.q(0,2)){u=s.dy?A.aI:A.c.j(0.1)
t=B.p(18)
A.d.u(v,B.a([A.bc,B.ay(r,B.r(r,D.c_F,A.f,r,r,new B.q(u,r,B.M(A.aX,A.r,1),t,r,r,A.o),r,62,r,r,r,r,r,62),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.ex9(s),r,r,r,r,r,r,!1,A.a3)],p))}return E.lY(A.cS,A.fa,"First BUILD your rocket: pick an engine, a fuel tank, landing gear and extras. Everything has weight, and a heavy rocket needs a strong engine. The key number is the thrust-to-weight ratio: it must be above 1 or the engine cannot slow you down. Heavy worlds like Jupiter need a big engine; on the Moon a small one is enough. A parachute only works where there is air.\n\nThen land your rocket softly on the green pad. Gravity pulls you down all the time. Press and hold THRUST to fire the engine and slow your fall (it uses fuel). Press the left and right buttons to tilt the rocket, then thrust to move sideways.\n\nTo land safely you must be on the pad, going slowly, and standing upright.\n\nEach world has different gravity: start on the Moon where it is gentle, and unlock harder worlds all the way to Jupiter, where gravity is 15 times stronger than on the Moon.",q,"ROCKET LANDER",B.x(B.a([new E.fk(o,"WORLD",r),B.B(v,A.m,r,A.bb,A.j,0,r,r)],p),A.m,r,A.e,A.O,0,A.p))}}
C.bkx.prototype={
a2(a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=D.tz[m.d],k=a1.a,j=a1.b,i=0+k,h=0+j,g=$.T(),f=B.K(),e=l.c,d=B.ap(I.a0D,e,0.25)
d.toString
f.sam(new B.ab(A.aY,A.b0,A.x,B.a([F.aj7,d],x.O),n,n).aE(0,new B.a0(0,0,i,h)))
a0.aw(new B.a0(0,0,i,h),f)
w=new B.e1()
w.cV(5)
for(v=0;v<70;++v){i=w.ag()
h=w.ag()
f=w.ag()
d=new B.ar(A.U,A.T,A.W,A.X,A.V)
d.r=A.c.j(0.2+w.ag()*0.5).gp(0)
a0.O(new B.k(i*k,h*j*0.8),f*1.2+0.3,d)}u=j*0.88
i=x.v
h=B.a([],i)
t=new B.aG(g.r,A.ai,n,n,h)
t.E(new B.b0(0,u+14))
s=new B.e1()
s.cV(2)
for(r=0;r<=k;r+=18){g=new B.aq(r,u+(Math.abs(r/k-m.ax)<m.ay/2+0.02?14:14-s.ag()*18))
h.push(g)
f=t.f
if(f!=null)g.ai(f)
t.aa()}t.E(new B.aq(k,j))
t.E(new B.aq(0,j))
t.E(new B.by())
h=$.T()
g=B.K()
g.r=B.ap(e,A.w,0.6).gp(0)
a0.ae(t,g)
q=B.bX(new B.k(m.ax*k,u+10),8,m.ay*k)
g=B.bv(q,A.kb)
e=B.K()
e.r=A.bn.gp(0)
a0.aq(g,e)
e=B.bv(q.cs(2),A.p0)
g=B.K()
g.b=A.ab
g.c=2
g.r=A.c.j(0.5+0.3*Math.sin(m.CW*4)).gp(0)
a0.aq(e,g)
if(m.as==="ready")return
g=m.f
f=a0.c
J.bq(f.save())
f.translate(g.a*k,g.b*j)
a0.jM(0,m.w)
k=m.as
if(k==="crashed"){m=B.K()
m.r=A.cS.j(0.6).gp(0)
m.y=Z.PG
a0.O(A.J,34,m)
f.restore()
return}if(m.Q&&m.x>0&&k==="flying"){k=h.r
p=new B.aG(k,A.ai,n,n,B.a([],i))
p.E(new B.b0(-8,18))
p.E(new B.aq(0,44+Math.sin(m.CW*40)*8))
p.E(new B.aq(8,18))
p.E(new B.by())
m=B.K()
m.r=A.aW.gp(0)
a0.ae(p,m)
k=new B.aG(k,A.ai,n,n,B.a([],i))
k.E(new B.b0(-4,18))
k.E(new B.aq(0,32))
k.E(new B.aq(4,18))
k.E(new B.by())
m=B.K()
m.r=A.c.gp(0)
a0.ae(k,m)}m=h.r
o=new B.aG(m,A.ai,n,n,B.a([],i))
o.E(new B.b0(0,-26))
o.E(new B.ct(14,-10,11,18))
o.E(new B.aq(-11,18))
o.E(new B.ct(-14,-10,0,-26))
o.E(new B.by())
k=B.K()
k.sam(F.avC.aE(0,D.fsd))
a0.ae(o,k)
k=B.K()
k.r=A.aI.gp(0)
a0.O(H.vJ,5,k)
k=new B.aG(m,A.ai,n,n,B.a([],i))
k.E(new B.b0(-11,6))
k.E(new B.aq(-20,20))
k.E(new B.aq(-11,18))
k.E(new B.by())
j=B.K()
j.r=A.aA.gp(0)
a0.ae(k,j)
i=new B.aG(m,A.ai,n,n,B.a([],i))
i.E(new B.b0(11,6))
i.E(new B.aq(20,20))
i.E(new B.aq(11,18))
i.E(new B.by())
m=B.K()
m.r=A.aA.gp(0)
a0.ae(i,m)
f.restore()},
aH(d){return!0}}
C.aOW.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bBa.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bAu()}}
C.aVg.prototype={}
C.a5n.prototype={}
C.bdt.prototype={}
C.Wd.prototype={
S(){var w=new Float32Array(0),v=new Float32Array(0),u=new Float32Array(0),t=new Float32Array(0),s=new Float32Array(0),r=new Int32Array(0),q=new Int32Array(0),p=B.ez(["skin"],x.N),o=new Float32Array(0)
return new C.aFw(w,v,u,t,s,r,q,new B.cA(null,x.A),p,D.N_,D.N_,A.aw,A.d6,o,new Int32Array(0),$,A.bC,0,B.a([],x.X),null,null)}}
C.aFw.prototype={
a1(){var w=this
w.a3()
w.mx()
w.as=new C.c8N(w.gciA())
new C.dQ0(w).$0()
return},
t(){var w,v=this.as
if(v!=null){w=v.d
if(w!=null)w.a5(0)
v.d=null}this.bzC()},
ciB(d){var w,v=this
if(v.c==null)return
w=J.a2(d)
switch(w.h(d,"ngmyBody")){case"ready":w=v.as
if(w!=null)w.fm(0,B.J(["t","init","data",$.hzd],x.N,x.z))
v.at=!0
v.ay=""
v.aBC()
break
case"parts":v.l(new C.dPB(v))
break
case"pick":v.l(new C.dPC(v,d))
break
case"shot":v.ajK(B.v(w.h(d,"data")))
break
case"error":$.am.$1("[body viewer] "+B.v(w.h(d,"text")))
if(v.c!=null&&!v.ax)v.l(new C.dPD(v))
break}},
aBC(){var w,v,u,t,s,r,q=this
if(!q.at)return
w=D.aB1[q.cx]
v=new C.dPE()
u=q.ch
u=B.A(u,B.a1(u).k("ck.E"))
A.d.fA(u)
t=x.N
s=B.J(["layers",u,"skinMode",q.CW,"tone","#"+B.v(v.$1(w.b))+B.v(v.$1(w.c))+B.v(v.$1(w.d)),"sel",q.cy,"bpm",A.h.R(q.k4),"spin",q.go],t,x.cK)
r=A.R.au(s,null)
if(r===q.ay)return
q.ay=r
v=q.as
if(v!=null){u=B.S(t,x.z)
u.n(0,"t","state")
u.u(0,s)
v.fm(0,u)}},
ajK(d){return this.czG(d)},
czG(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$ajK=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
r=A.cN.aM(A.a.aY(d,A.a.c8(d,",")+1))
w=6
return B.b(B.axO(B.a([B.cIK(r,"image/png","body.png")],x.fH),null,"Made in NGMY Core Protocol"),$async$ajK)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
p=s.c
if(p!=null)p.L(x.q).f.T(I.aX8)
w=5
break
case 2:w=1
break
case 5:return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$ajK,v)},
aB6(d){var w=d.b
if(w==="skin")return this.CW>0
return this.ch.q(0,w)},
mP(d){var w,v=this
if(v.d==null)return
w=(v.k3+=d)*v.k4/60
if(v.ok&&v.ch.q(0,"organ")&&A.h.bb(w)!==A.h.bb(v.p1)){E.Y9("kick",0,0.4)
v.Vh(170,new C.dQ1())}v.p1=w
return},
afo(d){var w,v,u,t,s=this
s.l(new C.dPF(s,d))
if(d==null){s.fy=D.N_
s.fr=1
w=s.as
if(w!=null)w.fm(0,B.J(["t","focus","group",null],x.N,x.z))
return}w=s.d.e
v=B.U(w).k("X<1>")
u=B.A(new B.X(w,new C.dPG(d),v),v.k("L.E"))
t=A.d.gH(u).b
if(t!=="skin"&&!s.ch.q(0,t)){s.ch.K(0,t)
if(s.CW===2)s.CW=1}s.aBC()
w=s.as
if(w!=null)w.fm(0,B.J(["t","focus","group",d],x.N,x.z))
s.id=0
s.cCd(t,d)
return},
cCd(d,e){var w,v="noise"
switch(d){case"organ":if(e==="Heart"){E.Y9("kick",0,0.8)
this.Vh(260,new C.dPH())}else if(e==="Lungs"||e==="Windpipe"||e==="Diaphragm")G.dI(420,"",420,-0.5,0.28,v)
else if(e==="Brain"||e==="Spinal cord")for(w=0;w<4;++w)this.Vh(w*70,new C.dPI(this))
else if(A.a.q(e,"intestine")||e==="Stomach")G.dI(110,"",360,0.7,0.3,"saw")
else E.he2("organic",6+A.n.F(e.length,8),200,0.6)
break
case"bone":G.dI(210+e.length*4,"",80,0.6,0.55,"tri")
G.dI(2400,"",20,0,0.3,v)
break
case"muscle":G.dI(70,"",150,1,0.6,"sine")
break
case"vessel":G.dI(300,"",380,0.4,0.22,v)
E.Y9("kick",0,0.3)
break
default:E.he2("organic",2+A.n.F(e.length,6),200,0.4)}},
cGR(d){this.l(new C.dPK(this,d))},
b14(){var w,v,u,t,s,r,q,p=this,o=B.aT(x.N)
for(w=p.d.e,v=w.length,u=p.ch,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
if(p.aB6(s))r=!(s.b==="skin"&&u.a!==0)
else r=!1
if(r)o.K(0,s.a)}q=B.A(o,o.$ti.k("ck.E"))
w=q.length
if(w===0)return
p.p3=q[p.RG.aL(w)]
p.R8=""},
c_j(d){var w,v,u=this
u.id=0
if(u.p2&&u.p3!=null){if(d==null)return
w=d===u.p3
u.l(new C.dPy(u,w,d))
v=x.t
C.K1("bell",w?B.a([0,4,7,12],v):B.a([0,1],v),600,0.45)
if(w)u.Vh(1100,new C.dPz(u))
return}if(d==null){if(u.cy!=null)u.afo(null)
return}u.afo(d)},
c2T(d,e){var w,v=this,u=null,t=B.p(18),s=B.M(A.cc.j(0.5),A.r,1)
if(v.p2){w=v.p3
w=B.c(w==null?"Turn the quiz off and on to start":"Find the "+w.toLowerCase()+"   \xb7   score "+v.p4+"\n"+v.R8,u,u,u,u,u,u,D.fJU,u,u,u)}else if(d==null||e==null)w=D.fYE
else{w=x.p
w=B.B(B.a([B.E(B.x(B.a([B.c(d+"  \xb7  "+e.a,u,u,u,u,u,u,A.hq,u,u,u),A.cU,B.c(e.b,u,u,u,u,u,u,A0.Fn,u,u,u)],w),A.B,u,A.e,A.O,0,A.p),1),B.aK(u,u,u,u,D.c2c,u,u,u,new C.dPA(v),u,u,u,u,"Back to the whole body",A.cy)],w),A.B,u,A.e,A.j,0,u,u)}return B.r(u,w,A.f,u,u,new B.q(I.ZU,u,s,t,u,u,A.o),u,u,u,u,U.anV,u,u,u)},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:D.dOB.h(0,g)
i.aBC()
w=B.a([],x.s)
v=i.d
v=v==null?h:v.e
if(v==null)v=D.dtN
u=v.length
t=i.ch
s=0
for(;s<v.length;v.length===u||(0,B.H)(v),++s){r=v[s]
if(i.aB6(r))q=r.b==="skin"&&t.a!==0
else q=!0
if(q)continue
q=r.a
if(!A.d.q(w,q))w.push(q)}v=x.p
u=B.a([B.aK(h,h,h,h,I.oN,h,h,h,new C.dPR(i),h,h,h,h,"Share",h)],v)
q=B.a([],v)
p=i.as
if((p==null?h:p.b!=null)===!0){p=p.b
q.push(p==null?A.bL:B.Cb(h,A.oY,p))}p=i.ax
o=p?0:1
q.push(new B.du(p,B.xF(B.r(A.A,B.x(D.dE0,A.m,h,A.e,A.O,0,A.p),A.f,h,h,D.bar,h,h,D.hLX,h,h,h,h,h),A.b4,A.nE,o),h))
q=B.x(B.a([B.E(new B.an(A.a0,h,A.b_,A.t,q,h),1),new B.C(F.anA,i.c2T(g,f),h)],v),A.m,h,A.e,A.j,0,A.p)
p=B.a([],v)
for(s=0;s<5;++s){n=D.dkd[s]
o=n.a
m=o==="skin"
if(m){l=i.CW
if(l===2)l="Skin"
else l=l===1?"Skin (see-through)":"Skin off"}else l=n.b
o=m?i.CW>0:t.q(0,o)
p.push(new E.e_(l,o,new C.dPS(i,n),n.c,A.cc,h))}p=B.a([new E.fk(p,h,h)],v)
if(!i.p2&&w.length!==0){o=B.a([],v)
for(m=w.length,s=0;s<w.length;w.length===m||(0,B.H)(w),++s){k=w[s]
o.push(new E.e_(k,k===i.cy,new C.dPT(i,k),h,A.aW,h))}p.push(new E.fk(o,"FIND",h))}if(t.q(0,"organ")){o=i.k4
p.push(E.j7(A.c7,""+A.h.R(o)+" beats/min","Heart rate",180,40,new C.dPU(i),o))}if(i.CW>0&&t.a===0){o=B.a([],v)
for(j=0;j<5;++j)o.push(new E.Gt(D.aB1[j],i.cx===j,new C.dPV(i,j),!1,h))
p.push(new E.fk(o,"SKIN",h))}o=i.go
m=i.p2
l=m?"Quiz on":"Quiz"
v=B.a([new E.e_("Spin",o,new C.dPW(i),D.arD,A.aI,h),new E.fL(A.nS,"Reset view",new C.dPX(i),A.c,h),new E.e_(l,m,new C.dPY(i),A.ID,A.aW,h)],v)
if(t.q(0,"organ"))v.push(new E.e_("Heartbeat sound",i.ok,new C.dPZ(i),T.mp,A.c7,h))
p.push(new E.fk(v,h,h))
return E.lY(A.cc,u,"A 3D human you can explore.\n\nDrag with one finger to turn the body all the way round. Pinch with two fingers to zoom in and out. Tap any part of the body to fly in close and read about it.\n\nUse the layer buttons to look inside: Skin, Muscles, Organs, Skeleton and Blood vessels. You can have several on at once. The skin turns see-through so you can see what is inside. Tap Skin again to make it solid or switch it off.\n\nReal 3D anatomy from BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International. The model is an adult male reference.\n\nThe list under the buttons names every part: tap a name to find it. In Organs you can watch the lungs breathe and the heart beat, and change the heart rate.\n\nTurn on Quiz and tap the part you are asked to find.",q,"BODY EXPLORER",B.x(p,A.m,h,A.e,A.O,0,A.p))}}
C.aO3.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.aO4.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bzB()}}
C.c8N.prototype={
l0(d,e){var w,v,u,t=this
if(t.b!=null)return
w=B.aE(e,"</script","<\\/script")
v=$.hGp
$.hGp=v+1
u="ngmy-body-viewer-"+v
$.wb()
$.pq().oB(u,new C.c8O(t,'<!doctype html>\n<html><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">\n<style>\nhtml,body{margin:0;height:100%;overflow:hidden;background:#07080f;touch-action:none;-webkit-user-select:none;user-select:none}\ncanvas{display:block;width:100%;height:100%;outline:none}\n#msg{position:fixed;left:0;right:0;top:46%;text-align:center;color:#8a93a6;font:600 13px -apple-system,Roboto,sans-serif;letter-spacing:.4px}\n</style></head>\n<body><div id="msg">Loading the body\u2026</div>\n<script>'+w+"</script>\n<script>\n(function(){\n'use strict';\nfunction post(m){ try{ parent.postMessage(m,'*'); }catch(e){} }\nwindow.addEventListener('error',function(e){ post({ngmyBody:'error',text:String(e.message||e)}); });\nvar THREE=window.THREE;\nvar renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});\nrenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));\nrenderer.outputColorSpace=THREE.SRGBColorSpace;\nrenderer.toneMapping=THREE.ACESFilmicToneMapping;\nrenderer.toneMappingExposure=0.88;\nrenderer.setClearColor(0x07080f,1);\ndocument.body.appendChild(renderer.domElement);\n\nvar scene=new THREE.Scene();\nvar camera=new THREE.PerspectiveCamera(19.3,1,0.05,30);\n\n// A soft studio environment so glossy parts have something to reflect.\n(function(){\n  var env=new THREE.Scene();\n  var sky=new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,\n    vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',\n    fragmentShader:'varying vec3 p;void main(){vec3 top=vec3(.50,.58,.78),mid=vec3(.20,.22,.28),bot=vec3(.06,.05,.05);vec3 c=p.y>0.?mix(mid,top,pow(p.y,.7)):mix(mid,bot,-p.y);gl_FragColor=vec4(c,1.);}'}));\n  env.add(sky);\n  function box(w,h,x,y,z,k,col){\n    var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));\n    m.material.color.multiplyScalar(k); m.position.set(x,y,z); m.lookAt(0,0,0); env.add(m);\n  }\n  box(5,4,-5,3.5,5,7,new THREE.Color(1,.93,.85));   // warm key softbox\n  box(3,6,6,1,2,3.2,new THREE.Color(.7,.8,1));      // cool fill\n  box(6,1.2,0,6,-3,4,new THREE.Color(1,1,1));       // top back strip\n  var pm=new THREE.PMREMGenerator(renderer);\n  scene.environment=pm.fromScene(env,0.03).texture;\n  pm.dispose();\n})();\n\nscene.add(new THREE.HemisphereLight(0xcfe0ff,0x3a2a22,0.22));\nvar key=new THREE.DirectionalLight(0xfff1e0,1.35); key.position.set(-1.6,2.4,3.2); scene.add(key);\nvar rim=new THREE.DirectionalLight(0x9ec5ff,0.9); rim.position.set(2.6,1.2,-2.6); scene.add(rim);\nvar fill=new THREE.DirectionalLight(0xffd9c4,0.35); fill.position.set(2.5,0.2,2); scene.add(fill);\n\n// Floor shadow.\n(function(){\n  var c=document.createElement('canvas'); c.width=c.height=128;\n  var g=c.getContext('2d'), r=g.createRadialGradient(64,64,4,64,64,62);\n  r.addColorStop(0,'rgba(0,0,0,.65)'); r.addColorStop(1,'rgba(0,0,0,0)');\n  g.fillStyle=r; g.fillRect(0,0,128,128);\n  var m=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.62),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));\n  m.rotation.x=-Math.PI/2; m.position.y=-0.002; scene.add(m);\n  window.__floor=m;\n})();\n\nvar pitchG=new THREE.Group(), yawG=new THREE.Group(), model=new THREE.Group();\nscene.add(pitchG); pitchG.add(yawG); yawG.add(model);\npitchG.add(window.__floor); // the shadow turns with the pitch only\n\nvar parts=[];            // {group,layer,fixed,anim,mesh,mat,center,color}\nvar S={layers:[],skinMode:2,tone:'#E2AE86',sel:null,bpm:72,spin:true,quiz:false};\nvar yaw=0.5,pitch=0.05,zoom=1,zoomGoal=1,idle=0,t=0;\nvar target=new THREE.Vector3(0,0.5,0),targetGoal=new THREE.Vector3(0,0.5,0);\nvar DIST=3.2;\n\nfunction ghostMat(){\n  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,\n    vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',\n    fragmentShader:'varying vec3 n;varying vec3 v;uniform float k;void main(){float r=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(.67,.82,.94,(.035+.34*r)*k);}',\n    uniforms:{k:{value:1}}});\n}\n// Inside parts: at every point the surface is lit on the side that faces you (the same at every corner, so it stays smooth).\nfunction faceYou(m){ m.onBeforeCompile=function(sh){\n  sh.vertexShader=sh.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>'+String.fromCharCode(10)+' if(dot(transformedNormal,-(modelViewMatrix*vec4(position,1.0)).xyz)<0.0) transformedNormal=-transformedNormal;');\n  sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); }; return m; }\nfunction makeMat(layer,color,fixed,group){\n  var c=new THREE.Color(color);\n  var m;\n  if(layer==='skin'){\n    if(group==='Hair'){\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:1,sheenRoughness:.35,sheenColor:new THREE.Color(0x8a6a50),side:THREE.DoubleSide});\n    }else{\n      m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,sheen:.8,sheenRoughness:.4,sheenColor:new THREE.Color(0xffb59c),clearcoat:.1,clearcoatRoughness:.45,envMapIntensity:.5,side:THREE.DoubleSide});\n      m.onBeforeCompile=function(sh){ sh.fragmentShader=sh.fragmentShader.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = 1.0;'); };\n      m.emissive=c.clone().multiplyScalar(.05); // light that scatters inside skin\n    }\n  }else if(layer==='muscle'){\n    c.multiplyScalar(.72);\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.4,sheen:.3,sheenRoughness:.5,sheenColor:new THREE.Color(0xc02a20),side:THREE.DoubleSide});\n  }else if(layer==='organ'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,clearcoat:.3,clearcoatRoughness:.35,sheen:.5,sheenRoughness:.4,sheenColor:new THREE.Color(0xffa0a0),side:THREE.DoubleSide});\n  }else if(layer==='bone'){\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,clearcoat:.18,clearcoatRoughness:.5,side:THREE.DoubleSide});\n  }else{\n    m=new THREE.MeshPhysicalMaterial({color:c,roughness:.45,metalness:0,clearcoat:.3,clearcoatRoughness:.3,side:THREE.DoubleSide});\n  }\n  if(layer!=='skin'||group==='Hair'||group==='Eyes'||group==='Lips') faceYou(m);\n  return m;\n}\n\nvar LAYERS=['skin','muscle','organ','bone','vessel'];\nfunction load(bytes){\n  var buf=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);\n  var d=new DataView(buf), o=4, n=d.getUint32(o,true); o+=4;\n  var heads=[];\n  for(var i=0;i<n;i++){\n    var len=d.getUint8(o++), name='';\n    for(var k=0;k<len;k++) name+=String.fromCharCode(d.getUint8(o+k));\n    o+=len;\n    var layer=d.getUint8(o++), r=d.getUint8(o),g=d.getUint8(o+1),b=d.getUint8(o+2); o+=3;\n    var anim=d.getUint8(o++), nv=d.getUint32(o,true); o+=4; var nt=d.getUint32(o,true); o+=4;\n    heads.push({name:name,layer:LAYERS[layer],color:(r<<16)|(g<<8)|b,anim:anim,nv:nv,nt:nt});\n  }\n  for(var gi=0;gi<heads.length;gi++){\n    var h=heads[gi];\n    var pos16=new Int16Array(buf.slice(o,o+h.nv*6)); o+=h.nv*6;\n    var idx=new Uint16Array(buf.slice(o,o+h.nt*6)); o+=h.nt*6;\n    var pos=new Float32Array(h.nv*3);\n    var minx=1e9,miny=1e9,minz=1e9,maxx=-1e9,maxy=-1e9,maxz=-1e9,sx=0,sy=0,sz=0;\n    for(var v=0;v<h.nv;v++){\n      var x=pos16[v*3]/30000,y=pos16[v*3+1]/30000,z=pos16[v*3+2]/30000;\n      pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;\n      if(x<minx)minx=x;if(x>maxx)maxx=x;if(y<miny)miny=y;if(y>maxy)maxy=y;if(z<minz)minz=z;if(z>maxz)maxz=z;\n      sx+=x;sy+=y;sz+=z;\n    }\n    var cx=sx/Math.max(1,h.nv),cy=sy/Math.max(1,h.nv),cz=sz/Math.max(1,h.nv);\n    // Move the points so the part's own centre is the origin; the heart and lungs can then grow from their middle.\n    for(var v2=0;v2<h.nv;v2++){pos[v2*3]-=cx;pos[v2*3+1]-=cy;pos[v2*3+2]-=cz;}\n    var geo=new THREE.BufferGeometry();\n    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));\n    geo.setIndex(new THREE.BufferAttribute(idx,1));\n    if(h.layer==='skin'&&h.name!=='Hair'&&h.name!=='Eyes'&&h.name!=='Lips'){ geo.computeVertexNormals(); } else { tensorNormals(geo); }\n    geo.computeBoundingSphere();\n    var fixed=(h.name==='Hair'||h.name==='Lips'||h.name==='Eyes');\n    var mat=makeMat(h.layer,h.layer==='organ'&&h.name==='Lungs'?0xE6A2AC:h.color,fixed,h.name);\n    var mesh=new THREE.Mesh(geo,mat);\n    mesh.position.set(cx,cy,cz);\n    mesh.userData.part=gi;\n    model.add(mesh);\n    var back=null;\n    parts.push({group:h.name,layer:h.layer,fixed:fixed,back:back,anim:h.anim,mesh:mesh,mat:mat,ghost:null,center:new THREE.Vector3(cx,cy,cz),\n      min:new THREE.Vector3(minx,miny,minz),max:new THREE.Vector3(maxx,maxy,maxz),color:h.color});\n  }\n  weldSkin();\n  document.getElementById('msg').style.display='none';\n  applyState();\n  post({ngmyBody:'parts',count:parts.length});\n}\n\n// The skin comes in several pieces (head, neck, chest, arms...). Smooth the shading across the joins.\n// The main direction of the surface at every point: it does not matter which way a triangle was wound.\nfunction tensorNormals(geo){\n  var pos=geo.attributes.position.array, idx=geo.index.array, nv=pos.length/3;\n  var T=new Float64Array(nv*6);\n  for(var t=0;t<idx.length;t+=3){\n    var a=idx[t],b=idx[t+1],d=idx[t+2];\n    var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n    var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n    var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx, ar=Math.hypot(nx,ny,nz);\n    if(ar<1e-14) continue;\n    var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n    for(var q=0;q<3;q++){ var k=ids[q]*6; T[k]+=ar*tx*tx; T[k+1]+=ar*tx*ty; T[k+2]+=ar*tx*tz; T[k+3]+=ar*ty*ty; T[k+4]+=ar*ty*tz; T[k+5]+=ar*tz*tz; }\n  }\n  var nrm=new Float32Array(nv*3);\n  for(var v=0;v<nv;v++){\n    var k2=v*6, x=.577,y=.577,z=.577;\n    for(var it=0;it<10;it++){\n      var X=T[k2]*x+T[k2+1]*y+T[k2+2]*z, Y=T[k2+1]*x+T[k2+3]*y+T[k2+4]*z, Z=T[k2+2]*x+T[k2+4]*y+T[k2+5]*z;\n      var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n    }\n    nrm[v*3]=x; nrm[v*3+1]=y; nrm[v*3+2]=z;\n  }\n  geo.setAttribute('normal',new THREE.BufferAttribute(nrm,3));\n}\n\nfunction weldSkin(){\n  var map=new Map(), list=[];\n  function key(x,y,z){ return Math.round(x*20000)+','+Math.round(y*20000)+','+Math.round(z*20000); }\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.layer!=='skin'||p.group==='Hair'||p.group==='Eyes'||p.group==='Lips') continue;\n    var pos=p.mesh.geometry.attributes.position.array, idx=p.mesh.geometry.index.array, c=p.center;\n    var keys=new Array(pos.length/3);\n    for(var v=0;v<keys.length;v++){\n      var k=key(pos[v*3]+c.x,pos[v*3+1]+c.y,pos[v*3+2]+c.z), e=map.get(k);\n      if(!e){ e=[0,0,0,0,0,0,0,0,0]; map.set(k,e); }\n      keys[v]=e;\n    }\n    for(var t=0;t<idx.length;t+=3){\n      var a=idx[t],b=idx[t+1],d=idx[t+2];\n      var ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2];\n      var vx=pos[d*3]-pos[a*3],vy=pos[d*3+1]-pos[a*3+1],vz=pos[d*3+2]-pos[a*3+2];\n      var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;\n      var ar=Math.hypot(nx,ny,nz); if(ar<1e-14) continue;\n      var tx=nx/ar,ty=ny/ar,tz=nz/ar, ids=[a,b,d];\n      for(var q=0;q<3;q++){\n        var e2=keys[ids[q]];\n        e2[0]+=nx; e2[1]+=ny; e2[2]+=nz;                       // with the way each triangle faces\n        e2[3]+=ar*tx*tx; e2[4]+=ar*tx*ty; e2[5]+=ar*tx*tz; e2[6]+=ar*ty*ty; e2[7]+=ar*ty*tz; e2[8]+=ar*tz*tz; // and without\n      }\n    }\n    list.push({p:p,keys:keys});\n  }\n  // The surface's main direction at each point does not care which way a stray triangle faces; the majority sets the sign.\n  for(var j=0;j<list.length;j++){\n    var L=list[j], nrm=L.p.mesh.geometry.attributes.normal;\n    for(var v2=0;v2<L.keys.length;v2++){\n      var e3=L.keys[v2];\n      if(!e3.done){\n        var x=.577,y=.577,z=.577;\n        for(var it=0;it<10;it++){\n          var X=e3[3]*x+e3[4]*y+e3[5]*z, Y=e3[4]*x+e3[6]*y+e3[7]*z, Z=e3[5]*x+e3[7]*y+e3[8]*z;\n          var l=Math.hypot(X,Y,Z); if(l<1e-14) break; x=X/l; y=Y/l; z=Z/l;\n        }\n        if(x*e3[0]+y*e3[1]+z*e3[2]<0){ x=-x; y=-y; z=-z; }\n        e3.n=[x,y,z]; e3.done=true;\n      }\n      nrm.setXYZ(v2,e3.n[0],e3.n[1],e3.n[2]);\n    }\n    nrm.needsUpdate=true;\n  }\n}\n\nfunction innerOn(){ return S.layers.length>0; }\nfunction partOn(p){ return p.layer==='skin' ? S.skinMode>0 : S.layers.indexOf(p.layer)>=0; }\nvar tmpC=new THREE.Color();\nfunction applyState(){\n  var tone=new THREE.Color(S.tone);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i], on=partOn(p);\n    var ghost=p.layer==='skin'&&S.skinMode===1;\n    p.mesh.visible=on;\n    if(!on) continue;\n    if(ghost){\n      if(!p.ghost) p.ghost=ghostMat();\n      p.mesh.material=p.ghost;\n      p.mesh.renderOrder=5;\n      continue;\n    }\n    p.mesh.material=p.mat;\n    p.mesh.renderOrder=0;\n    if(p.layer==='skin'&&!p.fixed){ p.mat.color.copy(tone); if(p.mat.emissive) p.mat.emissive.copy(tone).multiplyScalar(.05); }\n    var a=1;\n    if(S.sel&&p.group!==S.sel) a*= p.layer==='skin'?0.6:0.3;\n    p.mat.opacity=a; p.mat.transparent=a<1; p.mat.depthWrite=a>=1; p.mat.needsUpdate=true;\n  }\n}\n\nfunction focusOn(group){\n  idle=0;\n  if(!group){ targetGoal.set(0,0.5,0); zoomGoal=1; return; }\n  var mn=new THREE.Vector3(9,9,9), mx=new THREE.Vector3(-9,-9,-9), n=0;\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(p.group!==group) continue;\n    var g=p.mesh.geometry; g.computeBoundingBox(); var bb=g.boundingBox;\n    mn.min(bb.min.clone().add(p.center)); mx.max(bb.max.clone().add(p.center)); n++;\n  }\n  if(!n) return;\n  var c=mn.clone().add(mx).multiplyScalar(.5), sz=Math.max(mx.x-mn.x,mx.y-mn.y);\n  targetGoal.copy(c);\n  zoomGoal=Math.min(7,Math.max(1,0.62/Math.max(sz,0.06)));\n}\n\nwindow.addEventListener('message',function(e){\n  var m=e.data; if(!m||typeof m!=='object') return;\n  try{\n    if(m.t==='init'){ load(m.data); }\n    else if(m.t==='state'){ for(var k in m) if(k!=='t') S[k]=m[k]; applyState(); }\n    else if(m.t==='focus'){ focusOn(m.group); }\n    else if(m.t==='reset'){ yaw=0.5; pitch=0.05; zoomGoal=1; targetGoal.set(0,0.5,0); idle=0; }\n    else if(m.t==='shot'){ render(); post({ngmyBody:'shot',data:renderer.domElement.toDataURL('image/png')}); }\n  }catch(err){ post({ngmyBody:'error',text:String(err&&err.stack||err)}); }\n});\n\n// \u2500\u2500 Touch and mouse: drag to turn, pinch to zoom, tap to pick \u2500\u2500\nvar pts={}, startPos=null, moved=false, pinch0=0, zoom0=1;\nvar el=renderer.domElement;\nel.addEventListener('pointerdown',function(e){\n  el.setPointerCapture(e.pointerId); pts[e.pointerId]={x:e.clientX,y:e.clientY}; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length===1){ startPos={x:e.clientX,y:e.clientY}; moved=false; }\n  if(ids.length===2){ var a=pts[ids[0]],b=pts[ids[1]]; pinch0=Math.hypot(a.x-b.x,a.y-b.y); zoom0=zoomGoal; moved=true; }\n});\nel.addEventListener('pointermove',function(e){\n  var p=pts[e.pointerId]; if(!p) return; idle=0;\n  var ids=Object.keys(pts);\n  if(ids.length>=2){\n    pts[e.pointerId]={x:e.clientX,y:e.clientY};\n    var a=pts[ids[0]],b=pts[ids[1]]; var d=Math.hypot(a.x-b.x,a.y-b.y);\n    if(pinch0>0) zoomGoal=Math.min(8,Math.max(0.6,zoom0*d/pinch0));\n    return;\n  }\n  var dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY;\n  if(startPos&&Math.hypot(e.clientX-startPos.x,e.clientY-startPos.y)>6) moved=true;\n  yaw-=dx*0.011; pitch=Math.min(1.2,Math.max(-1.2,pitch+dy*0.008));\n});\nfunction up(e){\n  var had=pts[e.pointerId]; delete pts[e.pointerId];\n  if(had&&!moved&&Object.keys(pts).length===0&&e.type==='pointerup') tap(e.clientX,e.clientY);\n  if(Object.keys(pts).length===0) startPos=null;\n}\nel.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);\nel.addEventListener('wheel',function(e){ e.preventDefault(); zoomGoal=Math.min(8,Math.max(0.6,zoomGoal*(e.deltaY<0?1.1:0.91))); idle=0; },{passive:false});\n\nvar ray=new THREE.Raycaster();\nfunction tap(x,y){\n  idle=0;\n  var r=el.getBoundingClientRect();\n  ray.setFromCamera(new THREE.Vector2(((x-r.left)/r.width)*2-1,-((y-r.top)/r.height)*2+1),camera);\n  var list=[];\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i];\n    if(!p.mesh.visible) continue;\n    if(p.layer==='skin'&&innerOn()) continue;\n    list.push(p.mesh);\n  }\n  var hits=ray.intersectObjects(list,false);\n  var g=null;\n  if(hits.length){ g=parts[hits[0].object.userData.part].group; }\n  post({ngmyBody:'pick',group:g});\n}\n\nfunction resize(){\n  var w=window.innerWidth||el.clientWidth, h=window.innerHeight||el.clientHeight;\n  renderer.setSize(w,h,false);\n  camera.aspect=w/Math.max(1,h);\n  // Keep the whole body in view on a narrow screen as well as a wide one.\n  camera.fov=19.3;\n  if(camera.aspect<0.62){ camera.fov=2*Math.atan(Math.tan(19.3*Math.PI/360)*(0.62/camera.aspect))*180/Math.PI; }\n  camera.updateProjectionMatrix();\n}\nwindow.addEventListener('resize',resize); resize();\n\nvar last=performance.now();\nfunction render(){\n  var beat=(t*S.bpm/60)%1;\n  var heart=1+0.16*Math.exp(-beat*7)+0.09*Math.exp(-Math.pow((beat-0.28)*9,2));\n  var breath=1+0.05*Math.sin(t*1.3);\n  var pulse=0.5+0.5*Math.sin(t*6);\n  for(var i=0;i<parts.length;i++){\n    var p=parts[i]; if(!p.mesh.visible) continue;\n    var s=p.anim===1?heart:(p.anim===2?breath:1); p.mesh.scale.setScalar(s);\n    if(p.mesh.material===p.mat){\n      if(p.group===S.sel){ p.mat.emissive.setRGB(.35*(.6+.4*pulse),.3*(.6+.4*pulse),.3*(.6+.4*pulse)); }\n      else if(p.layer==='skin'&&!p.fixed&&p.group!=='Hair'){ p.mat.emissive.copy(p.mat.color).multiplyScalar(.05); }\n      else { p.mat.emissive.setRGB(0,0,0); }\n    }\n  }\n  yawG.rotation.y=yaw; pitchG.rotation.x=pitch;\n  model.position.set(-target.x,-target.y,-target.z);\n  camera.position.set(0,0,DIST); camera.lookAt(0,0,0);\n  if(camera.zoom!==zoom){ camera.zoom=zoom; camera.updateProjectionMatrix(); }\n  window.__floor.position.y=-target.y-0.002;\n  renderer.render(scene,camera);\n}\nfunction frame(now){\n  requestAnimationFrame(frame);\n  var dt=Math.min(0.05,(now-last)/1000); last=now;\n  t+=dt; idle+=dt;\n  if(S.spin&&idle>1.5&&!S.sel) yaw+=dt*0.35;\n  var k=1-Math.exp(-dt*5);\n  zoom+=(zoomGoal-zoom)*k;\n  target.x+=(targetGoal.x-target.x)*k; target.y+=(targetGoal.y-target.y)*k; target.z+=(targetGoal.z-target.z)*k;\n  if(parts.length) render();\n}\nrequestAnimationFrame(frame);\npost({ngmyBody:'ready'});\n})();\n</script></body></html>"),!0)
v=window
v.toString
t.d=B.fH(v,"message",new C.c8P(t),!1,x.gA)
t.b=u},
fm(d,e){var w,v
try{w=this.c
if(w!=null){w=B.S0(w.contentWindow)
if(w!=null)J.ak5(w,e,"*")}}catch(v){}}}
C.yR.prototype={}
C.Dt.prototype={}
C.o1.prototype={}
C.bef.prototype={}
C.Wk.prototype={
S(){var w=x.N,v=x.y,u=x.S
return new C.aFy(B.S(w,x.a2),B.a([],x.cB),B.S(w,v),B.S(w,v),B.S(w,u),A.aw,A.J,A.J,B.aT(u),$,A.bC,0,B.a([],x.X),null,null)}}
C.aFy.prototype={
a1(){var w=this
w.a3()
w.mx()
w.ael()
$.aV.ry$.push(new C.dRH(w))},
ael(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$ael=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$ael)
case 6:q=e.nU("ngmy_circuit_passed_v1")
r=q==null?A.M:q
if(s.c!=null)s.l(new C.dRl(s,r))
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
return B.i($async$ael,v)},
aeG(d){return this.c70(d)},
c70(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$aeG=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.cx.K(0,d)
u=3
w=6
return B.b(B.aB(),$async$aeG)
case 6:r=f
q=s.cx
p=B.a1(q).k("kX<ck.E,n>")
q=B.A(new B.kX(q,new C.dRo(),p),p.k("L.E"))
r.aD("StringList","ngmy_circuit_passed_v1",q)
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
return B.i($async$aeG,v)},
azC(d,e,f,g){var w="c"+this.y++,v=new C.Dt(w,e,f,g)
this.d.n(0,w,v)
return v},
n5(d,e,f){return this.azC(0,e,f,0)},
adH(d,e){var w
if(D.AF.h(0,d.b).d===2)w=e===0?-14:14
else w=0
return d.c.X(0,new B.k(-36,w))},
uK(d,e){var w,v,u,t
for(w=this.e,v=w.length,u=0;u<v;++u){t=w[u]
if(t.b===d&&t.c===e){w=this.f.h(0,t.a)
return w===!0}}return!1},
aVQ(d){var w,v,u,t,s,r,q,p,o,n=this,m=d==null?n.fp$:d
for(w=n.d,v=n.f,u=n.r,t=0;t<12;++t){for(s=new B.dv(w,w.r,w.e),r=!1;s.A();){q=s.d
switch(q.b){case"switch":p=u.h(0,q.a)
o=p===!0
break
case"clock":o=(A.n.e7(m,D.d1g[A.n.F(q.d,4)])&1)===0
break
case"and":p=q.a
o=n.uK(p,0)&&n.uK(p,1)
break
case"or":p=q.a
o=n.uK(p,0)||n.uK(p,1)
break
case"xor":p=q.a
o=n.uK(p,0)!==n.uK(p,1)
break
case"nand":p=q.a
o=!(n.uK(p,0)&&n.uK(p,1))
break
case"nor":p=q.a
o=!(n.uK(p,0)||n.uK(p,1))
break
case"not":o=!n.uK(q.a,0)
break
default:o=n.uK(q.a,0)}q=q.a
if(v.h(0,q)!==o){v.n(0,q,o)
r=!0}}if(!r)break}},
bSU(){return this.aVQ(null)},
mP(d){var w,v,u,t,s,r,q,p,o,n=this
n.bSU()
if(!n.ax)return
for(w=n.d,w=new B.ba(w,B.a1(w).k("ba<2>")).gad(0),v=new B.eo(w,new C.dRI()),u=n.f,t=n.w,s=0;v.A();){r=w.gN(0).a
if(u.h(0,r)===!0){q=n.fp$
p=t.h(0,r)
q=q-(p==null?-1000:p)>240}else q=!1
if(q){t.n(0,r,n.fp$)
o=s+1
G.dI(520+90*A.n.F(s,4),"",200,0,0.25,"square")
s=o}}},
azD(d){var w=this
w.d.a6(0)
A.d.a6(w.e)
w.f.a6(0)
w.r.a6(0)
w.cy=null},
mz(d,e){var w=this.x
return new B.k(d*w.a,e*w.b)},
avO(d){var w=this
if(w.x.B(0,A.aw)){$.aV.ry$.push(new C.dRj(w,d))
return}w.l(new C.dRk(w,d))},
cCw(d){this.l(new C.dRp(this,d,$.bIb()[d]))},
cbF(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.ay
if(a0==null)return
w=$.bIb()[a0]
v=d.d
u=B.a1(v).k("ba<2>")
t=u.k("X<L.E>")
s=t.k("L.E")
r=B.A(new B.X(new B.ba(v,u),new C.dRe(),t),s)
A.d.aX(r,new C.dRf())
q=B.A(new B.X(new B.ba(v,u),new C.dRg(w),t),s)
v=w.c
if(r.length<v||q.length===0){d.l(new C.dRh(d,w))
return}u=d.r
p=B.dD(u,x.N,x.y)
t=x.s
o=B.a([],t)
for(s=A.n.dJ(1,v),n=w.d,m=d.f,l=x.f7,k=0;k<s;++k){j=B.a([],l)
for(i=0;i<v;++i)j.push((A.n.hb(k,i)&1)===1)
for(i=0;i<v;++i)u.n(0,r[i].a,j[i])
d.aVQ(0)
h=m.h(0,A.d.gH(q).a)
g=h===!0
if(g!==n.$1(j)){h=B.a([],t)
for(i=0;i<v;++i){f=B.lA(65+i)
e=j[i]?"ON":"OFF"
h.push(f+" "+e)}h=A.d.aJ(h,", ")
f=g?"ON":"OFF"
j=n.$1(j)?"ON":"OFF"
o.push(h+": yours is "+f+" but it should be "+j)}}u.a6(0)
u.u(0,p)
d.l(new C.dRi(d,o,a0))},
aAD(d){var w,v,u,t,s=this.d,r=B.a1(s).k("ba<2>")
s=B.A(new B.ba(s,r),r.k("L.E"))
r=B.U(s).k("df<1>")
s=new B.df(s,r)
s=new B.bN(s,s.gI(0),r.k("bN<ak.E>"))
w=d.a
r=r.k("ak.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
cl0(d){var w,v,u,t,s,r=this.d,q=B.a1(r).k("ba<2>")
r=B.A(new B.ba(r,q),q.k("L.E"))
q=B.U(r).k("df<1>")
r=new B.df(r,q)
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
c2M(d){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=this.d,w=new B.dv(w,w.r,w.e),v=d.a,u=d.b,t=null,s=44;w.A();){r=w.d
q=D.AF.h(0,r.b).d
for(p=r.a,o=0;o<q;++o){n=this.adH(r,o)
m=v-n.a
n=u-n.b
l=Math.sqrt(m*m+n*n)
if(l<s){t=new B.y(p,o)
s=l}}}return t},
bRF(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(w=this.e,v=a0.a,u=a0.b,t=this.d,s=0;s<w.length;++s){r=w[s]
q=t.h(0,r.a)
p=t.h(0,r.b)
if(q==null||p==null)continue
for(o=r.c,n=0;n<=24;++n){m=q.c
l=m.a+36
m=m.b+0
k=this.adH(p,o)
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
cbH(d){var w,v,u,t=this,s=t.aAD(d)
if(s!=null){w=t.d.h(0,s)
w.toString
B.f9()
t.cy=s
v=w.b
if(v==="switch"){w=t.r
v=w.h(0,s)
w.n(0,s,v!==!0)
if(t.ax){w=w.h(0,s)
w.toString
G.dI(w?900:600,"",40,0,0.25,"square")}}else if(v==="clock")w.d=(w.d+1)%4
t.l(new C.dRq())
return}u=t.bRF(d)
if(u!=null)t.l(new C.dRr(t,u))
else t.l(new C.dRs(t))},
ayt(d){return this.c60(d)},
c60(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$ayt=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:s=t.aAD(d)
if(s==null){w=1
break}B.jM()
t.l(new C.dRn(t,s))
case 1:return B.h(u,v)}})
return B.i($async$ayt,v)},
bEp(d){if(this.x.B(0,A.aw))return
this.l(new C.dRd(this,d,A.d6))
B.f9()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.cy,f=g==null?h:i.d.h(0,g)
g=i.ay
w=g==null?h:$.bIb()[g]
g=x.p
v=B.a([B.aK(h,h,h,h,B.W(i.ax?T.mp:Y.rd,A.ae,h,h,h,21),h,h,h,new C.dRB(i),h,h,h,h,"Sound",h)],g)
u=B.a([],g)
if(w!=null){t=B.p(16)
s=A.cu.j(0.14)
r=B.M(A.cu.j(0.5),A.r,1)
q=B.a([B.c("Challenge: "+w.a,h,h,h,h,h,h,D.fJ6,h,h,h),B.c(w.b,h,h,h,h,h,h,A.X9,h,h,h)],g)
p=i.ch
if(p.length!==0)q.push(new B.C(A.kT,B.c(p,h,h,h,h,h,h,B.o(h,h,i.CW?A.be:A.eY,h,h,h,h,h,h,h,h,12,h,h,A.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),h))
u.push(B.r(h,B.B(B.a([B.E(B.x(q,A.B,h,A.e,A.j,0,A.p),1),B.bS(D.h91,h,i.gcbE(),B.bs(A.cu,h,h,h,h,h,h,h,h,h,h,A.cy))],g),A.m,h,A.e,A.j,0,h,h),A.f,h,h,new B.q(s,h,r,t,h,h,A.o),h,h,h,A_.Pn,D.bH2,h,h,1/0))}u.push(B.E(B.ch(new C.dRC(i)),1))
if(f!=null){t=B.p(14)
s=A.c.j(0.06)
r=f.b
u.push(B.r(h,B.c(D.AF.h(0,r).a+": "+D.AF.h(0,r).e,h,h,h,h,h,h,Ah.u3,h,h,h),A.f,h,h,new B.q(s,h,h,t,h,h,A.o),h,h,h,A.a1M,A.bX,h,h,1/0))}u=B.x(u,A.m,h,A.e,A.j,0,A.p)
t=B.a([],g)
for(s=D.AF.gdQ(D.AF),s=s.gad(s);s.A();){r=s.gN(s)
q=new B.aL(13,13)
p=r.b
o=p.c
n=o.j(0.16)
m=new B.az(o.j(0.5),1,A.r,-1)
t.push(B.ay(h,B.r(h,B.x(B.a([B.W(p.b,o,h,h,h,20),A.bD,B.c(p.a,h,h,h,h,h,h,D.aZa,h,h,h)],g),A.m,h,A.e,A.O,0,A.p),A.f,h,h,new B.q(n,h,new B.bD(m,m,m,m),new B.bb(q,q,q,q),h,h,A.o),h,h,h,A.eO,A.Hx,h,h,58),A.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.dRD(i,r),h,h,h,h,h,h,!1,A.a3))}s=B.a([],g)
for(l=0;l<4;++l){k=D.dyI[l]
s.push(new E.fL(A.R2,k.b,new C.dRE(i,k),A.cu,h))}s.push(new E.fL(I.xb,"Clear",new C.dRF(i),A.c7,h))
r=B.a([],g)
for(j=0;q=$.bIb(),j<6;++j){q=q[j]
p=i.cx.q(0,j)?A.e5:A.mm
o=i.ay
n=i.cx.q(0,j)?A.be:A.bv
r.push(new E.e_(q.a,o===j,new C.dRG(i,j),p,n,h))}return E.lY(A.cu,v,"This is how computers think. A signal is either ON or OFF, and logic gates decide what comes next.\n\nPut parts on the board from the shelf. Drag from the right dot of one part to a left dot of another to connect them. Wires turn yellow when the signal on them is ON. Tap a Switch to flip it. Tap a wire to cut it. Press and hold a part to remove it.\n\nTap a part to read its rule. Try the Examples (including a half adder, which adds two bits, and a memory that remembers). Then try the Challenges: build the circuit that does the job, and press Check.",u,"CIRCUIT LAB",B.x(B.a([new E.fk(t,"PARTS",h),new E.fk(s,"TRY",h),new E.fk(r,"TASKS",h)],g),A.m,h,A.e,A.O,0,A.p))}}
C.bex.prototype={
a2(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=a6.a,a4=a6.b
$.T()
w=B.K()
w.r=D.ahl.gp(0)
a5.aw(new B.a0(0,0,0+a3,0+a4),w)
v=B.K()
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
i=a3.adH(l,o.c)
h=s.h(0,n)===!0
n=$.T()
g=B.a([],r)
f=new B.aG(n.r,A.ai,a2,a2,g)
g.push(new B.b0(j,k))
f.aa()
n=i.a
e=Math.max(40,Math.abs(n-j)*0.5)
d=i.b
d=new B.i4(j+e,k,n-e,d,n,d)
g.push(d)
n=f.f
if(n!=null)d.ai(n)
f.aa()
if(h){n=new B.ar(A.U,A.T,A.W,A.X,A.V)
n.b=A.ab
n.c=9
n.r=A.bv.j(0.28).gp(0)
n.y=M.pB
a5.ae(f,n)}n=new B.ar(A.U,A.T,A.W,A.X,A.V)
n.b=A.ab
n.c=3.2
n.d=A.bF
n.r=(h?A.eN:A.bx).gp(0)
a5.ae(f,n)}a0=a3.as
if(a0!=null&&q.h(0,a0)!=null){a1=q.h(0,a0).c.X(0,D.Kx)
i=a3.at
a3=i.a
a4=a1.a
e=Math.max(40,Math.abs(a3-a4)*0.5)
r=new B.aG($.T().r,A.ai,a2,a2,B.a([],r))
w=a1.b
r.E(new B.b0(a4,w))
s=i.b
r.E(new B.i4(a4+e,w,a3-e,s,a3,s))
s=B.K()
s.b=A.ab
s.c=3
s.r=A.ae.gp(0)
a5.ae(r,s)}for(a3=new B.dv(q,q.r,q.e);a3.A();)this.cbG(a5,a3.d)},
cbG(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.b,e=D.AF.h(0,f)
e.toString
w=this.b
v=a0.a
u=w.f.h(0,v)===!0
t=B.bX(a0.c,64,64)
s=B.bv(t,A.jK)
r=w.cy===v
q=s.eO(A.cH)
$.T()
p=B.K()
p.r=A.w.j(0.55).gp(0)
p.y=A.n_
d.aq(q,p)
if(u)q=f==="led"||f==="buzzer"
else q=!1
if(q){q=a0.c
p=B.K()
p.sam(new B.c_(A.A,0.5,A.x,g,0,B.a([e.c.j(0.6),A.L],x.O),g,g).aE(0,B.c0(a0.c,52)))
d.O(q,52,p)}q=s.eO(A.cZ)
p=B.K()
o=e.c
p.r=B.ap(o,A.w,0.65).gp(0)
d.aq(q,p)
n=u?0.35:0
q=B.K()
p=B.ap(o,A.c,0.1+n)
p.toString
m=B.ap(o,A.w,u?0.2:0.45)
m.toString
q.sam(new B.ab(A.aY,A.b0,A.x,B.a([p,m],x.O),g,g).aE(0,t))
d.aq(s,q)
q=B.K()
q.b=A.ab
q.c=r?2.6:1.2
q.r=(r?A.c:A.c.j(0.35)).gp(0)
d.aq(s,q)
if(f==="switch"){v=w.r.h(0,v)
l=v===!0?F.oK:D.bWP}else l=e.b
k=C.hfU(B.lA(l.a),30,A.c,l.b,g,A.F)
v=a0.c
q=k.b
p=q.c
q=q.a.c
k.a2(d,v.az(0,new B.k(p/2,q.gb2(q)/2)))
j=C.hfU(e.a,10.5,A.c,g,g,A.F)
j.a2(d,a0.c.X(0,new B.k(-j.b.c/2,38)))
e=e.d
if(e===0||f==="led"||f==="buzzer")f=u?"ON":"OFF"
else f=""
i=C.hfU(f,9,u?A.eN:A.bV,g,g,A.u)
i.a2(d,a0.c.X(0,new B.k(-i.b.c/2,51)))
for(h=0;h<e;++h)this.b1L(d,w.adH(a0,h),o)
this.b1L(d,a0.c.X(0,D.Kx),o)},
b1L(d,e,f){var w
$.T()
w=B.K()
w.r=D.ahl.gp(0)
d.O(e,8.5,w)
w=B.K()
w.b=A.ab
w.c=2.2
w.r=f.gp(0)
d.O(e,8.5,w)
w=B.K()
w.r=A.c.gp(0)
d.O(e,3.2,w)},
aH(d){return!0}}
C.aO8.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bAW.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bzG()}}
C.OP.prototype={
S(){return new C.aFO(B.lX(0,null,null))}}
C.Ly.prototype={
a8(){return"_UnfoldStyle."+this.b}}
C.Bm.prototype={}
C.aFO.prototype={
a1(){this.a3()
B.bO(A.qN,C.ix9(),x.H)},
cbN(d,e){var w=this,v=w.e
if(v.f.length!==0){v=v.gco(0).at
v.toString
w.f=v}w.l(new C.dXG(w,e))},
c4K(){var w=this
w.e.t()
w.e=B.lX(w.f,null,null)
w.l(new C.dXF(w))},
t(){this.e.t()
this.a4()},
C(d){var w=this,v=null,u=w.d,t=u==null,s=t&&B.Q(d).ax.a===A.da?A.c:A.c4
return B.pU(t,B.cd(v,s,t?new C.buR(w.e,w.gcbM(w),new C.dXH(d),v):new C.aK6(u,new B.b7(u.b,x.W)),v,!1,!1,v,!1),new C.dXI(w,u),x.K)}}
C.bwt.prototype={}
C.buR.prototype={
b1M(d,e,f){var w=null,v=B.c(d,w,w,w,w,w,w,B.o(w,w,f?A.by:A.c,w,w,w,w,w,w,w,w,12.5,w,w,A.u,w,w,!0,w,1.6,w,w,w,w,w,w),w,w,w)
return new B.C(U.a2a,B.x(B.a([v,A.bD,B.c(e,w,w,w,w,w,w,B.o(w,w,f?A.cv:A.c.j(0.5),w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.B,w,A.e,A.j,0,A.p),w)},
C(d){var w,v,u,t=this,s=null,r=B.Q(d).ax.a===A.da,q=B.aH(d,A.e9,x.w).w,p=B.aK(s,s,s,s,B.W(A.eS,r?A.by:A.ae,s,s,s,20),s,s,D.hMm,t.e,s,s,s,s,s,s)
if(r)w=new B.q(A.c,s,s,B.p(14),A.Jm,s,A.o)
else{w=B.a([A.aI.j(0.22),A.aI.j(0.06)],x.O)
v=B.p(14)
w=new B.q(s,s,B.M(A.aI.j(0.75),A.r,1.6),v,B.a([new B.ad(0,A.I,A.aI.j(0.22),A.J,8)],x.V),new B.ab(A.aC,A.aH,A.x,w,s,s),A.o)}v=B.c("\ud83e\uddea Core Protocol",s,s,s,s,s,s,B.o(s,s,r?A.by:A.c,s,s,s,s,s,s,s,s,15,s,s,A.u,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)
u=x.p
w=B.B(B.a([p,B.E(B.at(B.r(s,B.x(B.a([v,B.c("Play, make things, keep them.",s,s,s,s,s,s,B.o(s,s,r?A.cv:A.aR,s,s,s,s,s,s,s,s,10.5,s,s,s,s,s,!0,s,s,s,s,s,s,s,s),A.K,s,s)],u),A.m,s,A.e,A.O,0,A.p),A.f,s,s,w,s,s,D.hMr,s,A4.aos,s,s,s),s,s,s),1),A.tZ],u),A.m,s,A.e,A.j,0,s,s)
v=t.b1M("STUDIOS","Play, make things, and keep what you make",r)
$.bIc()
return B.bo(!1,B.x(B.a([B.E(B.xS(0,s,A.t,t.c,A.y,s,s,s,s,s,!1,s,A.ah,!1,B.a([new B.rp(new B.R(8,q.r.b+6,8,4),new B.nw(w,s),s),new B.nw(v,s),new B.rp(A.ii,B.ZA(new B.pW(new C.f9T(d),9,!0,!0,!0,0,B.uO(),s),D.aWZ),s),new B.nw(t.b1M("SCENES","Each one is a studio too: change the style, colours and words",r),s),new B.rp(D.bHa,B.ZA(new B.pW(new C.f9U(t),6,!0,!0,!0,0,B.uO(),s),D.aWZ),s)],u)),1)],u),A.m,s,A.e,A.j,0,A.p),!0,!1,A.af,!0,!1)}}
C.agY.prototype={
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m.d
if(B.Q(d).ax.a===A.da){w=B.p(20)
v=(A.n.ap(o.c,3)&1)===0
u=B.a8i(v?A.aI:A.bj,20)
v=v?A.aI:A.bj
return B.aI(!1,A.a4,!0,n,B.aM(!1,w,!0,B.eM(B.x(B.a([new B.Wi(v,44,m.c,n,n),A.P,B.c(m.a,n,2,A.a2,n,n,n,D.fPf,A.K,n,n),A.cU,B.c(m.b,n,2,A.a2,n,n,n,D.fS5,A.K,n,n)],x.p),A.m,n,A.bb,A.j,0,A.p),n,u,n,A.D5,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.aj)}w=B.p(20)
v=B.p(20)
u=B.ap(L.mb,l,0.3)
u.toString
t=x.O
u=B.a([u,D.akJ],t)
s=B.M(l.j(0.6),A.r,1.2)
r=x.V
q=B.a([new B.ad(-4,A.I,l.j(0.22),A.J,14)],r)
p=B.ap(l,A.w,0.45)
p.toString
t=B.a([l,p],t)
r=B.a([new B.ad(0,A.I,l.j(0.5),A.J,12)],r)
return B.aI(!1,A.a4,!0,n,B.aM(!1,w,!0,B.eM(B.x(B.a([B.r(n,B.W(m.c,A.c,n,n,n,24),A.f,n,n,new B.q(n,n,n,n,r,new B.ab(A.aC,A.aH,A.x,t,n,n),A.a6),n,44,n,n,n,n,n,44),A.P,B.c(m.a,n,2,A.a2,n,n,n,B.o(n,n,l,n,n,n,n,n,n,n,n,10.5,n,n,A.u,n,1.15,!0,n,0.5,n,n,n,n,n,n),A.K,n,n),A.cU,B.c(m.b,n,2,A.a2,n,n,n,B.o(n,n,A.c.j(0.6),n,n,n,n,n,n,n,n,9.5,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),A.K,n,n)],x.p),A.m,n,A.bb,A.j,0,A.p),n,new B.q(n,n,s,v,q,new B.ab(A.aC,A.aH,A.x,u,n,n),A.o),n,A.D5,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,o.e,n,n,n,n,n,n,n),A.f,A.L,0,n,n,n,n,n,A.aj)}}
C.afM.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.d,j=k.d,i=B.Q(d).ax.a===A.da,h=(A.n.ap(this.c,3)&1)===0?A.aI:A.bj,g=B.p(20)
if(i)w=B.a8i(h,20)
else{w=B.p(20)
v=B.ap(L.mb,A.d.gH(j),0.24)
v.toString
v=B.a([v,D.akJ],x.O)
v=new B.q(l,l,B.M(A.d.gH(j).j(0.35),A.r,1),w,B.a([new B.ad(0,A.I,A.w.j(0.4),A.cH,12)],x.V),new B.ab(A.aC,A.aH,A.x,v,l,l),A.o)
w=v}v=x.p
u=B.a([],v)
for(t=k.e,s=x.V,r=x.O,q=0;q<3;++q){p=q===2?0:4
o=new B.aL(6,6)
if(i){n=B.ap(h,A.c,0.1)
n.toString
n=B.a([n,B.Wj(h,!0)[1]],r)}else n=B.a([A.d.gH(j),A.d.gak(j)],r)
m=i?l:B.a([new B.ad(0,A.I,A.w.j(0.45),A.aaa,0)],s)
u.push(B.r(l,B.W(t[q],A.c,l,l,l,11),A.f,l,l,new B.q(l,l,l,new B.bb(o,o,o,o),m,new B.ab(A.a5,A.a9,A.x,n,l,l),A.o),l,17,l,new B.R(q*4,0,(2-q)*4,p),l,l,l,l))}u=B.x(u,A.m,l,A.e,A.O,0,A.p)
if(i)t=A.by
else{t=B.ap(A.d.gH(j),A.d.gak(j),0.4)
t.toString}t=B.c(k.b,l,2,A.a2,l,l,l,B.o(l,l,t,l,l,l,l,l,l,l,l,10.5,l,l,A.u,l,1.2,!0,l,0.6,l,l,l,l,l,l),A.K,l,l)
return B.aI(!1,A.a4,!0,l,B.aM(!1,g,!0,B.eM(B.x(B.a([new B.a6(58,l,u,l),A.Y,t,A.at,B.W(A9.IJ,i?B.Wj(h,!0)[1]:A.d.gH(j),l,l,l,18)],v),A.m,l,A.bb,A.j,0,A.p),l,w,l,A.D5,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.e,l,l,l,l,l,l,l),A.f,A.L,0,l,l,l,l,l,A.aj)}}
C.RG.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e,h=B.ap(A.d.gak(i),A.w,0.62)
h.toString
w=k.c
v=k.d
h=B.ao(-8,new B.bQ(new B.q(h,j,j,B.p(22),j,j,A.o),A.bl,j,j),j,j,2,2,8,j)
u=B.p(22)
t=k.y
s=x.V
r=B.a([new B.ad(0,A.I,A.w.j(0.55),A.Kt,26),new B.ad(-6,A.I,A.d.gH(i).j(0.1+0.4*t),A.J,30)],s)
q=B.p(22)
p=B.ap(A.d.gH(i),A.c,0.14)
p.toString
o=A.d.gH(i)
n=A.d.gak(i)
i=B.ap(A.d.gak(i),A.w,0.45)
i.toString
m=x.O
l=x.p
m=B.a([B.bT(0,new B.bQ(new B.q(j,j,j,j,j,new B.ab(A.aC,A.aH,A.x,B.a([p,o,n,i],m),D.dF8,j),A.o),A.bl,j,j),0,0,0),B.ao(j,new B.bQ(new B.q(j,j,j,j,j,new B.ab(A.aY,A.b0,A.x,B.a([A.c.j(0.28),A.c.j(0)],m),j,j),A.o),A.bl,j,j),v*0.52,j,0,0,0,j)],l)
i=k.z
if(i>=0)m.push(B.bT(0,B.b4(j,j,j,new C.bvP(i,j),A.aw),0,0,0))
i=A.c.j(0.16)
p=B.M(A.c.j(0.5),A.r,1.4)
s=B.a([new B.ad(0,A.I,A.c.j(0.25*t),A.J,14)],s)
s=B.r(j,B.W(k.f,A.c,j,j,j,28),A.f,j,j,new B.q(i,j,p,j,s,j,A.a6),j,54,j,j,j,j,j,54)
p=B.a([B.c(k.r,j,j,j,j,j,j,D.fLq,j,j,j)],l)
i=k.w
if(i.length!==0)A.d.u(p,B.a([A.at,B.c(i,j,1,A.a2,j,j,j,B.o(j,j,A.c.j(0.78),j,j,j,j,j,j,j,j,12,j,j,A.a7,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],l))
p.push(A.Fc)
p.push(B.r(j,j,A.f,j,j,new B.q(A.c.j(0.28),j,j,B.p(3),j,j,A.o),j,5,j,j,j,j,j,w*0.42))
m.push(new B.C(A.hk,B.B(B.a([s,A.eP,B.E(B.x(p,A.B,j,A.e,A.O,0,A.p),1)],l),A.m,j,A.e,A.j,0,j,j),j))
i=k.x
if(i>0)m.push(B.bT(0,new B.du(!0,B.ey(j,A.w.j(A.h.D(i*0.6,0,0.7)),!0),j),0,0,0))
i=B.p(22)
m.push(B.bT(0,new B.du(!0,new B.bQ(new B.q(j,j,B.M(A.c.j(0.3),A.r,1.2),i,j,j,A.o),A.bl,j,j),j),0,0,0))
return new B.a6(w,v,new B.an(A.a0,j,A.ac,A.f,B.a([h,B.bT(0,new B.bQ(new B.q(j,j,j,u,r,j,A.o),A.bl,B.bB(q,new B.an(A.a0,j,A.ac,A.t,m,j),A.ap),j),0,0,0)],l),j),j)}}
C.bvP.prototype={
a2(d,e){var w,v,u,t,s=e.a,r=-s*0.4+s*1.8*this.b
s=r+s*0.28
w=-10+(e.b+20)
v=new B.a0(r,-10,s,w)
u=d.c
J.bq(u.save())
u.translate(v.gbA().a,v.gbA().b)
d.jM(0,0.35)
t=B.bX(A.J,(w- -10)*1.6,s-r)
$.T()
s=B.K()
s.sam(new B.ab(A.a5,A.a9,A.x,B.a([A.L,A.c.j(0.3),A.L],x.O),null,null).aE(0,t))
d.aw(t,s)
u.restore()},
aH(d){return d.b!==this.b}}
C.bvn.prototype={
C(d){var w=null,v=B.p(22),u=B.a([D.btM,D.ajK],x.O),t=this.e,s=B.M(A.d.gH(t).j(0.4),A.r,1.2),r=B.a([new B.ad(0,A.I,A.w.j(0.5),A.kC,24)],x.V),q=B.p(22),p=A.d.gH(t)
return new B.a6(this.c,this.d,new B.bQ(new B.q(w,w,s,v,r,new B.ab(A.aC,A.aH,A.x,u,w,w),A.o),A.bl,B.bB(q,B.b4(B.at(B.W(A.iO,A.d.gH(t).j(0.7),w,w,w,34),w,w,w),w,w,new C.bd9(p,w),A.aw),A.ap),w),w)}}
C.bd9.prototype={
a2(d,e){var w,v,u,t,s,r
$.T()
w=B.K()
v=this.b
w.r=v.j(0.09).gp(0)
w.c=1
for(u=e.a,t=e.b,s=0;s<u;s+=18)d.ah(new B.k(s,0),new B.k(s,t),w)
for(r=0;r<t;r+=18)d.ah(new B.k(0,r),new B.k(u,r),w)
u=e.ek(A.J)
$.T()
t=B.K()
t.b=A.ab
t.c=1.4
t.r=v.j(0.35).gp(0)
d.O(u,30,t)},
aH(d){return!1}}
C.aK6.prototype={
S(){return new C.aK7(new B.cA(null,x.A),null,null)}}
C.aK7.prototype={
grh(){var w,v=this,u=v.d
if(u===$){w=B.bt(null,D.bEt,null,1,null,v)
w.dB(0)
v.d!==$&&B.bE()
v.d=w
u=w}return u},
gK9(){var w,v=this,u=v.e
if(u===$){w=B.bt(null,A.fO,null,1,null,v)
w.hf(0,!0)
v.e!==$&&B.bE()
v.e=w
u=w}return u},
gazE(){var w=this.r
return w===$?this.r=this.a.c.a:w},
gcbJ(){var w=this.w
if(w===$){w=B.A(this.a.c.d,x.G)
this.w=w}return w},
gaYY(){var w=this.x
if(w===$){w=B.A(this.a.c.e,x.Z)
this.x=w}return w},
gaZL(){var w=this.y
if(w===$){w=B.A(this.a.c.f,x.N)
this.y=w}return w},
gbat(){var w=this.z
if(w===$){w=B.A(this.a.c.r,x.N)
this.z=w}return w},
a1(){this.a3()
var w=this.grh()
w.ds()
w.e9$.K(0,this.gcCe())},
cCf(){var w,v,u,t,s,r,q,p=this,o=p.grh().x
o===$&&B.d()
if(o<p.ax){p.ax=0
p.ay=!1}if(p.at&&p.as&&p.ch<0){switch(p.gazE().a){case 0:w=D.o_
break
case 1:w=D.vt
break
case 2:w=D.a6r
break
case 3:w=D.o_
break
case 4:w=D.dq9
break
case 5:w=D.vt
break
default:w=null}for(v=0;v<3;++v){u=w[v]
t=p.r
if(t===$){t=p.r=p.a.c.a
s=t}else s=t
if(t===D.aeU)r=0.09
else r=s===D.aeV?0.18:0.06
q=u+r
if(p.ax<q&&o>=q){G.dI(260+90*v,"",260,1.6,0.18,"tri")
u=D.ceR[v]
E.mK("bell",u+12,1000,0.55)}}if(!p.ay&&o>=0.55){p.ay=!0
C.K1("bell",D.cnF,1400,0.35)}}p.ax=o},
t(){this.grh().t()
this.gK9().t()
this.bBq()},
a0a(){var w=this
w.grh().d1D(0,B.dG(0,0,0,A.h.R(11e3/w.Q),0,0))
w.l(new C.f9z(w))},
cnd(){this.grh().bN(0)
this.l(new C.f9y(this))},
a09(){var w=0,v=B.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$a09=B.e(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:if(r.ch>=0){w=1
break}j=$.aV.aF$.x.h(0,r.f)
i=j==null?null:j.gbg()
if(!(i instanceof B.oA)||i.fy==null){w=1
break}h=r.as
j=r.grh()
j.bN(0)
g=r.gK9()
g.bN(0)
r.l(new C.f9o(r))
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
return B.b(E.aje(24*q,20,new C.f9p(r,n,q,p,o),n,o,new C.f9q(r),p),$async$a09)
case 7:l=a3
if(J.aa(l)===0){e=B.bd("empty")
throw B.V(e)}e=r.a.c
d=B.ag("[^a-z0-9]+",!0,!1,!1,!1)
k=B.aE(e.b.toLowerCase(),d,"_")
w=8
return B.b(E.aT4(l,k),$async$a09)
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
break}r.l(new C.f9r(r))
g.hf(0,!0)
j.sp(0,0)
if(h)r.a0a()
r.c.L(x.q).f.T(B.b6(null,null,null,null,null,A.t,null,B.c(m,null,null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
case 1:return B.h(u,v)
case 2:return B.f(s.at(-1),v)}})
return B.i($async$a09,v)},
afO(){var w=0,v=B.j(x.H),u=this,t,s,r,q,p,o,n,m,l
var $async$afO=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:m=x.cF
l=B.a([],m)
for(t=u.gaZL(),s=t.length,r=0;r<t.length;t.length===s||(0,B.H)(t),++r){q=t[r]
l.push(new B.aw(new B.bi(q,A.b8,A.aN),$.aA()))}m=B.a([],m)
for(t=u.gbat(),s=t.length,r=0;r<t.length;t.length===s||(0,B.H)(t),++r){p=t[r]
m.push(new B.aw(new B.bi(p,A.b8,A.aN),$.aA()))}o=B.A(u.gaYY(),x.Z)
t=u.c
t.toString
w=2
return B.b(B.bW(L.mb,null,new C.f9x(u,l,m,o),t,!0,!0,!0,A.lS,!1,!1,x.H),$async$afO)
case 2:l=B.A(l,x.bO)
A.d.u(l,m)
m=l.length
r=0
for(;r<m;++r){n=l[r]
n.W$=$.aA()
n.V$=0}return B.h(null,v)}})
return B.i($async$afO,v)},
C(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gazE(),e=h.a.c,d=e.b,a0=h.gcbJ(),a1=new C.Bm(f,d,e.c,a0,h.gaYY(),h.gaZL(),h.gbat())
e=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
e.toString
f=x.p
w=B.a([B.aK(g,g,g,g,B.W(h.at?T.mp:Y.rd,A.ae,g,g,g,21),g,g,g,new C.f9H(h),g,g,g,g,"Sound",g),B.aK(g,g,g,g,D.c5M,g,g,g,h.gcbL(),g,g,g,g,"Edit words and pictures",g),B.aK(g,g,g,g,I.oN,g,g,g,new C.f9I(h,a2),g,g,g,g,"Share",g)],f)
v=B.a([B.c9(h.gK9(),new C.f9J(h,a1),g),B.ch(new C.f9K(h,a1))],f)
u=h.as
t=u?h.gcnc():h.gcbO()
u=u?D.bW3:A.tt
s=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
s.toString
t=B.B(B.a([B.aK(g,g,g,g,B.W(u,s,g,g,g,34),g,g,g,t,g,g,g,g,g,A.cy),B.E(B.c9(h.grh(),new C.f9L(h,a2,a1),g),1),B.aK(g,g,g,g,D.c22,g,g,g,new C.f9M(h),g,g,g,g,"Replay",A.cy)],f),A.m,g,A.e,A.j,0,g,g)
s=h.Q
u=A.h.a7(s,1)
r=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
r.toString
s=E.j7(r,u+"x","Speed",2.5,0.4,new C.f9N(h),s)
u=B.a([],f)
for(q=0;q<6;++q){p=D.dBV[q]
o=h.r
if(o===$)o=h.r=h.a.c.a
r=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
r.toString
u.push(new E.e_(p.b,o===p.a,new C.f9O(h,p),p.c,r,g))}r=B.a([],f)
for(n=x.G,q=0;q<10;++q){m=D.cfe[q]
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}l=A.d.gH(o).B(0,A.d.gH(m))?34:28
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}k=A.d.gH(o).B(0,A.d.gH(m))?34:28
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}j=A.d.gH(o).B(0,A.d.gH(m))?A.c:A.aX
o=h.w
if(o===$){o=B.A(h.a.c.d,n)
h.w=o}i=new B.az(j,A.d.gH(o).B(0,A.d.gH(m))?2.5:1,A.r,-1)
r.push(B.ay(g,B.r(g,g,A.f,g,g,new B.q(g,g,new B.bD(i,i,i,i),g,g,new B.ab(A.aC,A.aH,A.x,m,g,g),A.a6),g,k,g,I.ann,g,g,g,l),A.y,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new C.f9P(h,m),g,g,g,g,g,g,!1,A.a3))}u=B.a([t,s,new E.fk(u,"STYLE",g),new E.fk(r,"THEME",g),A.ak],f)
t=h.ch
if(t>=0){s=B.p(6)
a0=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
a0.toString
u.push(new B.C(A.jZ,B.x(B.a([B.bB(s,B.kn(A.bB,g,a0,8,g,t,g),A.ap),A.at,B.c("Making your GIF\u2026 "+A.h.R(h.ch*100)+"%",g,g,g,g,g,g,A.qd,g,g,g)],f),A.m,g,A.e,A.j,0,A.p),g))}else{f=B.ap(A.d.gH(a0),A.d.gak(a0),0.4)
f.toString
u.push(new B.a6(1/0,g,B.dp(A.nW,g,D.hjJ,h.gcbK(),B.bs(f,g,g,g,A.w,g,A.ks,g,g,g,g,g)),g))}return E.lY(e,w,"A scene that builds itself. Everything on it is yours to change.\n\nStyle switches how it builds: Fold, Flip, Rise, Assemble, Spin or Pop. Theme changes the colours. Edit lets you write your own words and pick your own pictures for the three slabs.\n\nDrag the timeline to scrub through it, change the speed, pause on any moment, and Share saves a picture of your scene.",new B.dS(new B.an(A.a0,g,A.b_,A.t,v,g),h.f),d,B.x(u,A.m,g,A.e,A.O,0,A.p))},
bDA(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=2;r>=0;--r){q=D.o_[r]
p=A.h.D((1-A.ej.aA(0,A.h.D((a0-q)/(q+0.15-q),0,1)))*3.141592653589793/2,-0.1,1.5707963267948966)
o=A.h.D(p/1.5707963267948966,0,1)
q=D.o_[r]
n=q+0.12
m=A.h.D((a0-n)/(q+0.2-n),0,1)
n=D.o_[r]
q=n-0.01
q=A.h.D((a0-q)/(n+0.03-q),0,1)
n=B.dB()
l=n.a
l.$flags&2&&B.aj(l)
l[11]=0.0013
n.kU(p)
l=v[r]
k=u[r]
j=t[r]
i=D.o_[r]
h=i+0.1
if(A.h.D((a0-h)/(i+0.3-h),0,1)>0){i=D.o_[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)<1
i=h}else i=!1
if(i){i=D.o_[r]
h=i+0.1
h=A.h.D((a0-h)/(i+0.3-h),0,1)
i=h}else i=-1
e.push(new B.cS(0,r*118,0,f,f,f,new B.kK(q,new B.j9(n,f,A.aY,!0,f,new C.RG(a2,112,w,l,k,j,o,m*s,i,f),f),f),f))}for(r=1;r<3;++r){v=D.o_[r]
u=v-0.02
g=A.h.D((a0-u)/(v+0.1-u),0,1)
u=A.d.gH(w)
v=D.o_[r]
t=v+0.12
e.push(new B.cS(0,r*118-3-2,0,f,f,4,new B.mX(new C.bus(u,g,1-A.h.D((a0-t)/(v+0.22-t),0,1),f),f,A.aw,f,f),f))}return new B.a6(a2,358,new B.an(A.a0,f,A.ac,A.f,e,f),f)},
bUs(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.a([],x.p)
for(w=d.d,v=d.e,u=d.f,t=d.r,s=0.4+0.6*a1,r=0;r<3;++r){q=D.vt[r]
p=A.qM.aA(0,A.h.D((a0-q)/(q+0.17-q),0,1))
o=(1-p)*3.141592653589793
n=1+Math.sin(p*3.141592653589793)*0.08
q=D.vt[r]
m=q+0.15
l=A.h.D((a0-m)/(q+0.25-m),0,1)
m=D.vt[r]
q=m-0.03
q=A.h.D((a0-q)/(m+0.01-q),0,1)
m=B.dB()
k=m.a
k.$flags&2&&B.aj(k)
k[11]=0.0011
m.l_(n,n,n,1)
m.fX(o)
if(o<1.5707963267948966){k=v[r]
j=u[r]
i=t[r]
h=Math.sin(o)
g=p>0.5&&p<1?(p-0.5)*2:-1
g=new C.RG(a2,108,w,k,j,i,h*0.5,l*s,g,f)
k=g}else{k=B.dB()
k.fX(3.141592653589793)
k=new B.j9(k,f,A.A,!0,f,new C.bvn(a2,108,w,f),f)}e.push(new B.cS(0,r*130,0,f,f,f,new B.kK(q,new B.j9(m,f,A.A,!0,f,k,f),f),f))}return new B.a6(a2,378,new B.an(A.a0,f,A.ac,A.f,e,f),f)},
cHl(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=Math.min(300,g*0.95),l=B.a([],x.n)
for(w=0;w<3;++w){v=D.a6r[w]
l.push(A.co.aA(0,A.h.D((e-v)/(v+0.2-v),0,1)))}v=B.a([B.bT(0,B.b4(n,n,n,new C.bxX(d.d,l,D.aCM,m,C.buQ(e,0.4,0.62),f,C.buQ(e,0.45,0.7),n),A.aw),0,0,0)],x.p)
for(u=d.e,t=g*0.23,s=m+36,w=0;w<3;++w){r=C.hgq(g,w)
q=D.aCM[w]
p=l[w]
o=p>0.85?1:0
v.push(new B.cS(r,s-q*m*p+12,n,n,t,n,new B.kK(o,B.W(u[w],A.c,n,n,n,26),n),n))}for(l=m+52,u=d.f,w=0;w<3;++w){s=C.hgq(g,w)
r=D.a6r[w]
q=r+0.15
v.push(new B.cS(s,l,n,n,t,n,new B.kK(A.h.D((e-q)/(r+0.25-q),0,1),B.c(u[w],n,n,n,n,n,n,A.Xj,A.K,n,n),n),n))}return new B.a6(g,m+90,new B.an(A.a0,n,A.ac,A.f,v,n),n)},
bJO(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a5*0.62,d=(1-A.co.aA(0,C.buQ(a3,0.02,0.5)))*3.141592653589793*3+a3*1.6,a0=B.a([],x.p),a1=a2.d
a0.push(B.bT(0,B.at(B.dT(B.b4(f,f,f,new C.btS(A.d.gH(a1),C.buQ(a3,0,0.2),a4,f),new B.au(a5*0.95,70)),D.eBh),f,f,f),0,0,0))
w=B.a([],x.fT)
for(v=a2.e,u=a2.f,t=a2.r,s=0.5+0.5*a4,r=a3*3,q=0;q<3;++q){p=q*2*3.141592653589793/3+d
o=(Math.cos(p)+1)/2
n=Math.sin(p)
m=q*0.06
l=0.02+m
k=A.h.D((a3-l)/(0.12+m-l),0,1)
j=A.dO.aA(0,A.h.D((o-0.7)/0.3,0,1))
l=B.dB()
m=l.a
m.$flags&2&&B.aj(m)
m[11]=0.001
l.fX(-Math.sin(p)*0.7)
m=0.68+0.32*o
l.l_(m,m,m,1)
m=v[q]
i=u[q]
h=t[q]
g=j>0.5?A.h.F(r,1):-1
w.push(new B.y(o,new B.cS(0,0,0,0,f,f,new B.cx(A.A,f,f,new B.kK(k*(0.45+0.55*o),B.dT(new B.j9(l,f,A.A,!0,f,new C.RG(e,100,a1,m,i,h,1-o,j*s,g,f),f),new B.k(n*a5*0.34,-o*18)),f),f),f)))}A.d.aX(w,new C.f9l())
A.d.u(a0,new B.P(w,new C.f9m(),x.fR))
return new B.a6(a5,330,new B.an(A.a0,f,A.ac,A.f,a0,f),f)},
cbI(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a4*0.86,a0=B.a([],x.p)
for(w=a1.d,v=a1.e,u=a1.f,t=a1.r,s=0.4+0.6*a3,r=d+120,q=0;q<3;++q){p=D.vt[q]
o=A.h.D((a2-p)/(p+0.22-p),0,1)
n=A.mG.aA(0,o)
p=Math.sin(o*3.141592653589793*6)
m=D.vt[q]
m=A.h.D((a2-m)/(m+0.02-m),0,1)
l=D.aEX[q]
k=B.dB()
k.nS(p*(1-o)*0.06)
p=Math.max(0.01,n)
k.l_(p,p,p,1)
p=v[q]
j=u[q]
i=t[q]
h=D.vt[q]
g=h+0.1
g=A.h.D((a2-g)/(h+0.25-g),0,1)
h=o>0.6?(o-0.6)/0.4:-1
a0.push(new B.cS(0,0,0,0,e,e,new B.cx(A.A,e,e,new B.kK(m,B.dT(new B.j9(k,e,A.A,!0,e,new C.RG(d,92,w,p,j,i,0,g*s,h,e),e),new B.k(0,l)),e),e),e))
l=D.vt[q]
h=l+0.02
f=A.h.D((a2-h)/(l+0.3-h),0,1)
if(f>0&&f<1)a0.push(new B.cS(0,0,0,0,e,e,new B.cx(A.A,e,e,B.dT(new B.mX(new C.bdQ(w,f,q,e),e,new B.au(r,212),e,e),new B.k(0,D.aEX[q])),e),e))}return new B.a6(a4,330,new B.an(A.a0,e,A.ac,A.f,a0,e),e)},
bGp(a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=b0*0.84,a5=[new B.k(-b0,-150),new B.k(b0,-40),D.eBm],a6=B.a([],x.p)
for(w=a7.d,v=a7.e,u=a7.f,t=a7.r,s=0.4+0.6*a9,r=0;r<3;++r){q=D.o_[r]
p=A.h.D((a8-q)/(q+0.2-q),0,1)
o=A.co.aA(0,p)
q=D.aF6[r]
n=a5[r]
m=n.a
n=n.b
l=1-o
k=l*l
j=2*l*o
i=o*o
h=(r&1)===0?2.8:-2.8
g=D.o_[r]
f=g+0.2
e=A.h.D((a8-f)/(g+0.3-f),0,1)
f=D.o_[r]
g=f-0.01
g=A.h.D((a8-g)/(f+0.03-g),0,1)
f=B.dB()
d=f.a
d.$flags&2&&B.aj(d)
d[11]=0.001
f.nS(l*h+D.duR[r]*o)
f.fX(l*0.9)
h=0.55+0.45*o
f.l_(h,h,h,1)
h=v[r]
d=u[r]
a0=t[r]
a1=p>0.7?(p-0.7)/0.3:-1
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cx(A.A,a3,a3,new B.kK(g,B.dT(new B.j9(f,a3,A.A,!0,a3,new C.RG(a4,96,w,h,d,a0,l*0.4,e*s,a1,a3),a3),new B.k(k*m+j*(m*0.35)+i*0,k*n+j*(n*0.2-90)+i*q)),a3),a3),a3))
q=D.o_[r]
i=q+0.17
a2=A.h.D((a8-i)/(q+0.33-i),0,1)
if(a2>0&&a2<1){q=D.aF6[r]
a6.push(new B.cS(0,0,0,0,a3,a3,new B.cx(A.A,a3,a3,B.dT(new B.mX(new C.btU(A.d.gH(w),a2,a3),a3,new B.au(a4,30),a3,a3),new B.k(0,q+48-4)),a3),a3))}}return new B.a6(b0,330,new B.an(A.a0,a3,A.ac,A.f,a6,a3),a3)}}
C.bus.prototype={
a2(d,e){var w,v,u,t,s,r=this,q=r.c
if(q<=0||r.d<=0)return
w=e.a/2
v=w*q
u=new B.a0(w-v,0,w+v,e.b)
q=B.bv(u,A.ho)
$.T()
t=B.K()
s=0.9*r.d
t.r=r.b.j(s).gp(0)
t.y=M.pB
d.aq(q,t)
t=B.bv(u,A.ho)
q=B.K()
q.r=A.c.j(s).gp(0)
d.aq(t,q)},
aH(d){return d.c!==this.c||d.d!==this.d}}
C.btS.prototype={
a2(d,e){var w,v,u=this.c,t=B.bX(e.ek(A.J),e.b*u,e.a*u)
$.T()
u=B.K()
u.b=A.ab
u.c=10
w=this.b
u.r=w.j(0.12+0.1*this.d).gp(0)
u.y=Z.PG
d.c3(t,u)
u=B.K()
u.b=A.ab
u.c=2.5
u.r=w.j(0.7).gp(0)
d.c3(t,u)
u=t.cs(-14)
v=B.K()
v.b=A.ab
v.c=1
v.r=w.j(0.3).gp(0)
d.c3(u,v)},
aH(d){return!0}}
C.bdQ.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.ek(A.J),h=this.c,g=A.co.aA(0,h)
$.T()
w=B.K()
w.b=A.ab
v=1-h
w.c=5*v
u=this.b
w.r=A.d.gH(u).j(0.6*v).gp(0)
d.O(i,40+g*e.a*0.42,w)
t=new B.e1()
t.cV(this.d*17+3)
for(w=40*h*h*3,s=i.a,r=i.b,h=1-h*0.6,q=0;q<26;++q){p=t.ag()*3.141592653589793*2
o=(40+t.ag()*110)*g
n=Math.cos(p)
m=Math.sin(p)
l=t.ag()
k=new B.ar(A.U,A.T,A.W,A.X,A.V)
j=(q&1)===0?A.d.gH(u):A.c
k.r=j.j(A.h.D(v,0,1)).gp(0)
d.O(new B.k(s+n*o*1.6,r+(m*o+w)),(2+l*3)*h,k)}},
aH(d){return!0}}
C.btU.prototype={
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
C.bxX.prototype={
a2(d1,d2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=null,c2=c0.e,c3=c2+36,c4=d2.a,c5=c4*0.23,c6=c5*0.34,c7=c6*0.85,c8=-c6*0.5,c9=c3-4,d0=new B.a0(0,c9,0+c4,c9+60)
$.T()
c9=B.K()
w=c0.b
v=x.O
c9.sam(new B.ab(A.aY,A.b0,A.x,B.a([A.d.gH(w).j(0.18),A.L],v),c1,c1).aE(0,d0))
d1.aw(d0,c9)
c9=B.K()
c9.r=A.c.j(0.18).gp(0)
c9.c=1
d1.ah(new B.k(0,c3),new B.k(c4,c3),c9)
for(c9=c0.w,u=c9>0,t=(c5-16)/3,s=t-5,r=0.6+0.3*c0.r,q=c0.f,p=c3-14,o=x.v,n=c3+c8,m=c0.d,l=c3-6,k=c5+c7+8,j=l+16,i=c0.c,h=c9<1,g=d1.c,f=0;f<3;++f){e=i[f]
if(e<=0)continue
d=C.hgq(c4,f)
a0=m[f]*c2*e
a1=d-4
a2=$.T()
a3=new B.ar(A.U,A.T,A.W,A.X,A.V)
a3.r=A.w.j(0.5).gp(0)
a3.y=A.n_
d1.c3(new B.a0(a1,l,a1+k,j),a3)
a3=c3-a0
a1=d+c5
a4=new B.a0(d,a3,a1,a3+a0)
a5=new B.ar(A.U,A.T,A.W,A.X,A.V)
a6=B.ap(A.d.gH(w),A.c,0.1)
a6.toString
a5.sam(new B.ab(A.aY,A.b0,A.x,B.a([a6,A.d.gak(w)],v),c1,c1).aE(0,a4))
d1.aw(a4,a5)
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
d1.aw(a4,b2)
d1.ae(a7,b2)
d1.ae(b1,b2)
b3=A.h.bb(a0/22)
for(a2=a3+6,a3=d+8,a5=q*b3*1.3,b4=0;b4<b3;++b4){b5=a5>b3-b4-1
for(a6=p-b4*22-12,a8=a6<a2,a9=a6+10,b6=0;b6<3;++b6){b7=a3+b6*t
if(a8)continue
b0=B.bv(new B.a0(b7,a6,b7+s,a9),A.ho)
$.T()
b8=new B.ar(A.U,A.T,A.W,A.X,A.V)
b8.r=(b5?A.c.j(r):A.w.j(0.22)).gp(0)
d1.aq(b0,b8)}}if(u&&h){a2=c3-a0*c9-14
b9=new B.a0(d,a2,a1,a2+28)
J.bq(g.save())
g.clipRect(B.hB(a4),$.la()[1],!0)
$.T()
a2=new B.ar(A.U,A.T,A.W,A.X,A.V)
a2.sam(new B.ab(A.aY,A.b0,A.x,B.a([A.L,A.c.j(0.4),A.L],v),c1,c1).aE(0,b9))
d1.aw(b9,a2)
g.restore()}}},
aH(d){return!0}}
C.aPL.prototype={
aZ(){this.ba()
this.b9()
this.dZ()},
t(){var w=this,v=w.bh$
if(v!=null)v.a9(0,w.gdX())
w.bh$=null
w.a4()}}
C.a2l.prototype={
a8(){return"_Role."+this.b}}
C.qK.prototype={}
C.rw.prototype={}
C.Dx.prototype={}
C.a0i.prototype={}
C.agL.prototype={}
C.a2x.prototype={
ga_(d){return this.d}}
C.DI.prototype={}
C.adE.prototype={}
C.adW.prototype={}
C.afQ.prototype={}
C.bku.prototype={
a4x(d,e,f,g,h){var w=this
if(!w.db||w.ax-w.dx<35)return
w.dx=w.ax
G.dI(d,"",e,g,h,f)},
bbA(d,e,f){return this.a4x(d,e,f,0,0.55)},
aEl(d,e,f,g){return this.a4x(d,e,f,0,g)},
bbB(d,e,f,g){return this.a4x(d,e,f,g,0.55)},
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
w.b_()},
alT(d,e,f,g){var w="n"+this.ay++,v=new C.rw(w,e,f,g)
this.a.n(0,w,v)
this.b_()
return v},
tE(d,e,f){return this.alT(0,e,f,0)},
U(d,e){var w=this
w.a.U(0,e)
A.d.bq(w.b,new C.dsC(e))
A.d.bq(w.c,new C.dsD(e))
w.b_()},
bfq(d,e){var w,v,u
if(d===e)return!1
w=this.a
v=w.h(0,e)
u=w.h(0,d)
if(v==null||u==null)return!1
if(D.n7.h(0,v.b).c===D.yl)return!1
w=this.b
if(A.d.aS(w,new C.dsz(d,e)))return!1
w.push(new C.Dx(d,e))
this.b_()
return!0},
c3x(d){var w
if(d.b==="beat")return D.cnR[A.n.F(d.d,4)]
w=this.at
switch(A.n.F(d.d,3)){case 1:return 350+w.aL(500)
case 2:return 1400+w.aL(2200)
default:return 450+w.aL(2000)}},
aHZ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="tri",h="sine",g=j.a.h(0,d)
if(g==null)return
j.y.n(0,d,j.ax)
w=j.z
v=w.h(0,d)
w.n(0,d,(v==null?0:v)+1)
u=g.c
w=g.d
v=A.n.F(w,6)
t=D.aFm[v]
s=!0
switch(g.b){case"light":w=j.f
w.push(new C.DI(u,t,j.ax,90))
w.push(new C.DI(u,A.c,j.ax,50))
for(w=j.at,v=j.e,r=0;r<12;++r){q=w.ag()*3.141592653589793*2
v.push(new C.a2x(u,new B.k(Math.cos(q)*110,Math.sin(q)*110),t,4,600,j.ax))}j.bbA(261.63*Math.pow(2,([0,4,7,12,16,19][A.n.F(g.d,6)]+12)/12),220,i)
break
case"burst":for(w=j.at,v=j.e,r=0;r<70;++r){q=w.ag()*3.141592653589793*2
p=100+w.ag()*320
o=Math.cos(q)
n=Math.sin(q)
m=B.ap(t,A.c,w.ag()*0.5)
m.toString
v.push(new C.a2x(u,new B.k(o*p,n*p),m,3+w.ag()*4.5,1000+w.aL(700),j.ax))}j.f.push(new C.DI(u,t,j.ax,120))
j.aEl(120,200,"noise",0.5)
j.bbA(261.63*Math.pow(2,([7,12,16,19][w.aL(4)]+12)/12),260,i)
break
case"ripple":w=j.f
w.push(new C.DI(u,t,j.ax,230))
w.push(new C.DI(u,t,j.ax+160,160))
w.push(new C.DI(u,t,j.ax+320,100))
j.bbB(180+j.at.aL(80),330,h,0.6)
break
case"ball":w=j.at
j.r.push(new C.adE(u,new B.k((w.ag()-0.5)*220,-260-w.ag()*180),t,j.ax))
j.bbB(300+w.aL(300),110,h,0.8)
break
case"comet":w=j.at
q=w.ag()*3.141592653589793*2
j.w.push(new C.adW(u,u.X(0,new B.k(Math.cos(q),Math.sin(q)).aG(0,260+w.ag()*200)),t,j.ax))
j.a4x(380,400,i,2,0.4)
break
case"shake":j.ch=j.ax+450
B.fX()
j.a4x(70,260,h,0.5,0.9)
break
case"pop":j.x.push(new C.afQ(u,D.aEJ[v],t,j.ax))
j.aEl(261.63*Math.pow(2,([0,5,9,12][j.at.aL(4)]+12)/12),150,"square",0.35)
break
case"wash":j.cx=t
j.CW=j.ax+800
j.aEl(261.63*Math.pow(2,0)+40,420,i,0.4)
break
case"echo":l=D.cjV[A.n.F(w,3)]
for(k=1;k<=3;++k)j.cxe(d,j.ax+l*k,!0)
break
case"delay":for(w=A.d.gad(j.b),v=new B.eo(w,new C.dsA(d));v.A();)j.aCQ(w.gN(0),j.ax+D.cwn[A.n.F(g.d,4)])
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
case"chance":s=j.at.aL(100)<D.cNP[A.n.F(g.d,3)]
break
default:break}if(s)for(w=A.d.gad(j.b),v=new B.eo(w,new C.dsB(d));v.A();)j.aCQ(w.gN(0),j.ax)
w=j.e
v=w.length
if(v>700)A.d.yi(w,0,v-700)},
cxe(d,e,f){var w=this.c
if(w.length>260)return
w.push(new C.a0i(e,"~"+d))},
aCQ(d,e){var w,v,u=this.c
if(u.length>260)return
w=e+260
v=d.b
this.d.push(new C.agL(d.a,v,e,w))
u.push(new C.a0i(w,v))},
a8g(d){var w,v,u,t,s,r,q,p,o=this
o.ax=d
w=o.a
v=B.a1(w).k("ba<2>")
w=B.A(new B.ba(w,v),v.k("L.E"))
v=w.length
u=o.Q
t=0
for(;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
r=s.b
if(r!=="beat"&&r!=="dice")continue
r=s.a
q=u.h(0,r)
if(q==null)u.n(0,r,o.ax+300)
else if(o.ax>=q){o.aHZ(r)
u.n(0,r,o.ax+o.c3x(s))}}w=o.c
v=B.U(w).k("X<1>")
q=B.A(new B.X(w,new C.dsE(o),v),v.k("L.E"))
if(q.length!==0){A.d.bq(w,new C.dsF(o))
for(w=q.length,v=o.b,t=0;t<q.length;q.length===w||(0,B.H)(q),++t){u=q[t].b
if(A.a.Z(u,"~")){p=A.a.aY(u,1)
for(u=A.d.gad(v),r=new B.eo(u,new C.dsG(p));r.A();)o.aCQ(u.gN(0),o.ax)}else o.aHZ(u)}}A.d.bq(o.d,new C.dsH(o))
A.d.bq(o.e,new C.dsI(o))
A.d.bq(o.f,new C.dsJ(o))
A.d.bq(o.w,new C.dsK(o))
A.d.bq(o.x,new C.dsL(o))
A.d.bq(o.r,new C.dsM(o))
o.b_()},
wg(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
v.push(B.a([n.a,n.b],r))}return A.R.au(B.J(["nodes",m,"edges",v],u,x.ew),null)},
UW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
try{w=x.P.a(A.R.aN(0,d,null))
k.a6(0)
for(o=x.j,n=J.aJ(o.a(J.t(w,"nodes"))),m=k.a;n.A();){v=n.gN(n)
u=B.v(J.t(v,"k"))
if(!D.n7.an(0,u))continue
t=B.v(J.t(v,"id"))
m.n(0,t,new C.rw(t,u,new B.k(B.cZ(J.t(v,"x"))*k.cy.a,B.cZ(J.t(v,"y"))*k.cy.b),A.h.M(B.cZ(J.t(v,"p")))))
s=B.co(B.aE(t,"n",""),null)
if(s!=null&&s>=k.ay)k.ay=s+1}for(o=J.aJ(o.a(J.t(w,"edges"))),n=k.b;o.A();){r=o.gN(o)
q=B.v(J.t(r,0))
p=B.v(J.t(r,1))
if(m.an(0,q)&&m.an(0,p))n.push(new C.Dx(q,p))}k.b_()
return!0}catch(l){return!1}},
cX_(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a6(0)
w=B.a([],x.s)
for(v=e.length,u=l.a,t=0;t<v;++t){s=e[t].a
r=s[0]
q=s[1]
p=l.cy
o=s[2]
s=s[3]
n="n"+l.ay++
u.n(0,n,new C.rw(n,r,new B.k(q*p.a,o*p.b),s))
l.b_()
w.push(n)}for(v=f.length,t=0;t<v;++t){m=f[t]
l.bfq(w[m.a],w[m.b])}},
ga_(d){return this.cy}}
C.H5.prototype={}
C.XK.prototype={
S(){var w=x.N,v=B.a([],x.eW),u=B.a([],x.fY),t=B.a([],x.fr),s=B.a([],x.e4),r=B.a([],x.cd),q=B.a([],x.a_),p=B.a([],x.ba),o=B.a([],x.ac),n=x.S
return new C.aGX(new C.bku(B.S(w,x.f3),v,u,t,s,r,q,p,o,B.S(w,n),B.S(w,n),B.S(w,n),B.S(w,n),A.d6,A.L,A.aw,$.aA()),A.bC,A.J,A.J,A.M,null,null)}}
C.aGX.prototype={
aed(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$aed=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=B
m=J
w=6
return B.b(B.aB(),$async$aed)
case 6:q=n.kx(m.t(e.a,"ngmy_core_lab_coach_v1"))
r=q===!0
if(!r&&s.c!=null)s.l(new C.ewc(s))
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
return B.i($async$aed,v)},
abe(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$abe=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.l(new C.ew1(s))
u=3
w=6
return B.b(B.aB(),$async$abe)
case 6:e.aD("Bool","ngmy_core_lab_coach_v1",!0)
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
return B.i($async$abe,v)},
bPM(){var w,v,u,t,s,r,q,p=this,o=p.d,n=o.a
o=o.b
w=B.a1(n).k("ba<2>")
v=""+n.a+"|"+o.length+"|"+new B.ba(n,w).cL(0,0,new C.ew3())+"|"+A.d.cL(o,0,new C.ew4())
if(v===p.ch)return p.CW
u=new C.ew7()
t=x.s
s=B.a([],t)
r=new C.ew8(p,s,u)
for(n=new B.ba(n,w).gad(0),w=new B.eo(n,new C.ew5());w.A();){q=n.gN(0)
if(!A.d.aS(o,new C.ew6(q)))s.push(B.v(u.$1(q))+"  \u2192  (not connected: drag from its right dot)")
else r.$3(q,B.a([u.$1(q)],t),0)}p.ch=v
return p.CW=B.cF(s,0,B.ds(5,"count",x.S),x.N).d0(0)},
a1(){var w,v=this
v.a3()
v.aed()
v.d.db=v.ay
w=v.qm(new C.ewC(v))
w.fZ(0)
v.e!==$&&B.aW()
v.e=w},
t(){var w=this,v=w.as
if(v!=null)v.a5(0)
v=w.e
v===$&&B.d()
v.t()
v=w.d
v.W$=$.aA()
v.V$=0
w.bAs()},
adL(d){return this.c2Z(d)},
c2Z(d){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$adL=B.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=s.d
o.cy=d
s.w=!0
r=!1
u=3
m=B
l=J
w=6
return B.b(B.aB(),$async$adL)
case 6:q=m.aZ(l.t(f.a,"ngmy_core_reaction_lab_v1"))
if(q!=null&&q.length!==0)r=o.UW(q)
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:if(!r||o.a.a===0)s.b_d(A.d.gH(D.aE8))
if(s.c!=null)s.l(new C.ewb())
return B.h(null,v)
case 1:return B.f(t.at(-1),v)}})
return B.i($async$adL,v)},
b_d(d){this.d.cX_(0,d.c,d.d)
this.Fy()},
Fy(){var w=this.as
if(w!=null)w.a5(0)
this.as=B.cG(A.mf,new C.evY(this))},
azF(d){var w,v,u,t,s=this.d.a,r=B.a1(s).k("ba<2>")
s=B.A(new B.ba(s,r),r.k("L.E"))
r=B.U(s).k("df<1>")
s=new B.df(s,r)
s=new B.bN(s,s.gI(0),r.k("bN<ak.E>"))
w=d.a
r=r.k("ak.E")
v=d.b
while(s.A()){u=s.d
if(u==null)u=r.a(u)
t=u.c
if(Math.abs(w-t.a)<=36&&Math.abs(v-t.b)<=36)return u.a}return null},
cl1(d){var w,v,u,t,s,r=this.d.a,q=B.a1(r).k("ba<2>")
r=B.A(new B.ba(r,q),q.k("L.E"))
q=B.U(r).k("df<1>")
r=new B.df(r,q)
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
c2N(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.d.a,w=new B.dv(w,w.r,w.e),v=d.a,u=d.b,t=null,s=46;w.A();){r=w.d
if(D.n7.h(0,r.b).c===D.yl)continue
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
cbR(d){var w,v,u,t,s,r,q,p,o,n,m
for(w=this.d,v=w.b,u=d.a,t=d.b,w=w.a,s=0;s<v.length;++s){r=v[s]
q=w.h(0,r.a)
p=w.h(0,r.b)
if(q==null||p==null)continue
for(o=0;o<=24;++o){n=q.c
m=p.c
m=C.hGq(new B.k(n.a+36,n.b+0),new B.k(m.a-36,m.b),o/24)
n=m.a-u
m=m.b-t
if(Math.sqrt(n*n+m*m)<15)return s}}return null},
cF1(d){var w,v,u,t,s,r,q=this,p=q.azF(d)
if(p!=null){w=q.d
v=w.a.h(0,p)
v.toString
B.f9()
u=v.b
if(u==="button"){w.aHZ(p)
return}if(q.r)return
t=D.n7.h(0,u)
s=t.e.length
if(!(s!==0))if(t.c===D.rE)s=6
else s=1
v.d=A.n.F(v.d+1,s)
w.b_()
q.Fy()
return}if(q.r)return
r=q.cbR(d)
if(r!=null){w=q.d
A.d.cO(w.b,r)
w.b_()
q.Fy()}},
cmv(d){var w,v,u=this
if(u.r)return
u.at=!1
w=u.cl1(d)
if(w!=null){u.z=w
u.Q=d
return}v=u.azF(d)
if(v!=null){u.x=v
u.y=u.d.a.h(0,v).c.az(0,d)}},
cmw(d){var w,v,u,t,s=this
if(s.z!=null){s.Q=d
s.d.b_()}else{w=s.x
if(w!=null){v=s.d
u=v.a.h(0,w)
if(u==null)return
t=v.cy
u.c=new B.k(A.h.D(d.a+s.y.a,46,t.a-46),A.h.D(d.b+s.y.b,46,t.b-60))
s.at=!0
v.b_()}}},
b4G(){var w,v,u=this
if(u.z!=null){w=u.c2N(u.Q)
if(w!=null){v=u.z
v.toString
v=u.d.bfq(v,w)}else v=!1
if(v){B.km()
u.Fy()}u.z=null
u.d.b_()}else if(u.x!=null){if(u.at)u.Fy()
u.x=null}},
aes(d){return this.c61(d)},
c61(d){var w=0,v=B.j(x.H),u,t=this,s,r,q,p
var $async$aes=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.r){w=1
break}s=t.azF(d)
if(s==null){w=1
break}r=t.d
q=r.a.h(0,s)
q.toString
B.jM()
p=t.c
p.toString
w=3
return B.b(B.bW(L.mb,null,new C.ewe(q),p,!0,!0,!1,A.lS,!1,!1,x.y),$async$aes)
case 3:if(f===!0){r.U(0,s)
t.Fy()}case 1:return B.h(u,v)}})
return B.i($async$aes,v)},
cbP(d){var w,v,u
if(!this.w)return
w=this.d
v=w.cy
u=w.at
w.tE(0,d,new B.k(v.a*(0.25+u.ag()*0.5),v.b*(0.2+u.ag()*0.55)))
B.f9()
this.Fy()},
ait(){var w=0,v=B.j(x.H),u=this,t,s
var $async$ait=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return B.b(B.bW(L.mb,null,new C.ewg(),s,!0,!0,!0,A.lS,!1,!1,x.es),$async$ait)
case 2:t=e
if(t!=null)u.b_d(t)
return B.h(null,v)}})
return B.i($async$ait,v)},
afP(d){var w=0,v=B.j(x.H),u=this,t
var $async$afP=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cp(null,null,!0,null,new C.ew0(),t,null,!0,!0,x.y),$async$afP)
case 2:if(f===!0){u.d.a6(0)
u.Fy()}return B.h(null,v)}})
return B.i($async$afP,v)},
C(d){var w=this,v=null,u=B.a([B.aki(w.r?new B.bJ(A.a5,v,v,new B.C(A.HT,B.iB(D.c_W,D.h1N,new C.ewA(w),v),v),v):w.cbS(),A.b4,A.iL),B.E(B.ch(new C.ewB(w)),1)],x.p)
if(!w.r)u.push(w.czJ())
return B.cd(v,A.c4,B.bo(!0,B.x(u,A.m,v,A.e,A.j,0,A.p),!0,!1,A.af,!0,!0),v,!1,!1,v,v)},
bLw(){var w=null,v=new C.ew2(),u=A.w.j(0.7),t=B.p(26),s=B.M(A.bs.j(0.5),A.r,1)
return B.bT(0,B.ey(B.at(B.r(w,B.cf(B.x(B.a([D.hcX,A.at,D.hkv,A.ay,v.$4(A.n3,A.bs,"1. Something starts it","Clock sends a signal on its own. Button sends one when you tap it. Dice sends them at random."),v.$4(V.DF,A.cu,"2. Something can change it","Delay holds it back. Echo repeats it. Every 3rd and Chance let only some through."),v.$4(A.kv,A.cc,"3. Something shows it","Burst, Ripple, Light, Ball, Comet, Shake, Pop and Wash are the reactions you see and hear."),v.$4(F.Qv,A.bv,"4. You connect them","Drag from the right dot of one part to the left dot of the next. Tap a wire to cut it, tap a part to change its setting, press and hold a part to remove it."),D.hjM,new B.bJ(A.a9,w,w,B.bM(!1,D.ha9,w,w,!0,w,w,w,this.gbLp(),w,w),w)],x.p),A.B,w,A.e,A.O,0,A.p),A.t,w,A.y,w,w,w,w,w,A.ah),A.f,w,A.Z8,new B.q(L.mb,w,s,t,w,w,A.o),w,w,w,A.f8,A7.aoK,w,w,w),w,w,w),u,!0),0,0,0)},
cbS(){var w=this,v=null,u=B.aK(v,v,v,v,Ao.n5,v,v,v,new C.ewm(w),v,v,v,v,v,v),t=w.aaJ(A.Dv,"How it works",new C.ewn(w),!0),s=w.ay?T.mp:Y.rd
return new B.C(D.bLm,B.B(B.a([u,D.bMY,t,w.aaJ(s,"Sound",new C.ewo(w),!0),w.aaJ(A.e7,"Ideas",w.gcq9(),!0),w.aaJ(I.xb,"Clear",w.gcbQ(w),!0),w.aQV(A.fP,"Show",new C.ewp(w),!0,!0)],x.p),A.m,v,A.e,A.j,0,v,v),v)},
aQV(d,e,f,g,h){var w=null,v=h?A.bs:A.c.j(0.08),u=B.p(14),t=B.p(14),s=B.a([B.W(d,h?A.w:A.c,w,w,w,20)],x.p)
return new B.C(Aj.x1,B.aI(!1,A.a4,!0,u,B.aM(!1,t,!0,B.fG(new B.C(new B.R(8,8,8,8),B.B(s,A.m,w,A.e,A.O,0,w,w),w),w,e,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),A.f,v,0,w,w,w,w,w,A.aj),w)},
aaJ(d,e,f,g){return this.aQV(d,e,f,g,!1)},
czJ(){var w=null,v=new C.ewi(this),u=A.c.j(0.08)
return B.r(w,B.cf(B.B(B.a([v.$2("START",D.yl),v.$2("CHANGE",D.FJ),v.$2("REACT",D.rE)],x.p),A.B,w,A.e,A.j,0,w,w),A.t,w,A.y,w,w,w,w,w,A.aK),A.f,w,w,new B.q(L.Cp,w,new B.bD(new B.az(u,1,A.r,-1),A.a1,A.a1,A.a1),w,w,w,A.o),w,w,w,w,D.bGk,w,w,w)},
czK(d){var w,v,u,t,s=null,r=D.n7.h(0,d)
r.toString
w=B.p(14)
v=r.d
u=B.a([v.j(0.32),v.j(0.1)],x.O)
t=B.M(v.j(0.5),A.r,1)
return new B.C(A.eO,B.ay(s,B.r(s,B.x(B.a([B.W(r.b,v,s,s,s,22),A.cU,B.c(r.a,s,1,A.a2,s,s,s,D.aZa,s,s,s)],x.p),A.m,s,A.e,A.O,0,A.p),A.f,s,s,new B.q(s,s,t,w,s,new B.ab(A.aY,A.b0,A.x,u,s,s),A.o),s,s,s,s,A.hv,s,s,62),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.ewh(this,d),s,s,s,s,s,s,!1,A.a3),s)}}
C.bkv.prototype={
a2(b7,b8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=b2.b,b5=b4.ax,b6=b7.c
J.bq(b6.save())
w=b4.ch
if(b5<w){v=(w-b5)/380
b6.translate(Math.sin(b5*0.09)*9*v,Math.cos(b5*0.13)*7*v)}$.T()
u=B.K()
u.r=A.c.j(0.05).gp(0)
for(w=b8.b,t=b8.a,s=20;s<w;s+=28)for(r=14;r<t;r+=28)b7.O(new B.k(r,s),1,u)
q=b4.CW
if(b5<q){$.T()
p=B.K()
p.r=b4.cx.j(0.4*((q-b5)/800)).gp(0)
b7.aw(new B.a0(0,0,0+t,0+w),p)}for(w=b4.b,t=w.length,q=x.O,p=x.v,o=b4.a,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){m=w[n]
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
f=new B.i4(i+a0,j,g-a0,h,g,h)
e.push(f)
e=d.f
if(e!=null)f.ai(e)
d.aa()
a1=D.n7.h(0,l.b).d
a2=D.n7.h(0,k.b).d
f=new B.ar(A.U,A.T,A.W,A.X,A.V)
f.b=A.ab
f.c=3
f.d=A.bF
e=B.a([a1.j(0.55),a2.j(0.55)],q)
h=B.rh(new B.k(i,j),new B.k(g,h))
f.sam(new B.ab(A.a5,A.a9,A.x,e,b3,b3).aE(0,new B.a0(h.a-2,h.b-2,h.c+2,h.d+2)))
b7.ae(d,f)}for(w=b4.d,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){a3=w[n]
l=o.h(0,a3.a)
k=o.h(0,a3.b)
if(l==null||k==null)continue
j=a3.c
a4=A.h.D((b5-j)/(a3.d-j),0,1)
j=l.c
i=k.c
a5=C.hGq(new B.k(j.a+36,j.b+0),new B.k(i.a-36,i.b),a4)
$.T()
i=new B.ar(A.U,A.T,A.W,A.X,A.V)
i.r=A.c.j(0.35).gp(0)
i.y=M.pB
b7.O(a5,8,i)
i=new B.ar(A.U,A.T,A.W,A.X,A.V)
i.r=A.c.gp(0)
b7.O(a5,4,i)}a6=b2.d.$0()
if(a6!=null&&o.h(0,a6)!=null){a7=o.h(0,a6).c.X(0,D.Kx)
a8=b2.e.$0()
w=a8.a
t=a7.a
a0=Math.max(40,Math.abs(w-t)*0.5)
d=new B.aG($.T().r,A.ai,b3,b3,B.a([],p))
p=a7.b
d.E(new B.b0(t,p))
j=a8.b
d.E(new B.i4(t+a0,p,w-a0,j,w,j))
j=B.K()
j.b=A.ab
j.c=3
j.r=A.c.j(0.7).gp(0)
b7.ae(d,j)
j=B.K()
j.r=A.c.gp(0)
b7.O(a8,7,j)}for(w=b4.f,t=w.length,n=0;n<w.length;w.length===t||(0,B.H)(w),++n){a9=w[n]
p=a9.c
v=A.h.D((b5-p)/700,0,1)
if(b5<p)continue
p=A.e6.aA(0,v)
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
i=B.l0(p,j,A.e6.aA(0,v))
i.toString
j=B.l0(p,j,A.e6.aA(0,A.h.D(v-0.35,0,1)))
j.toString
$.T()
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.c=5
p.d=A.bF
h=b0.c
g=B.a([h.j(0),h],q)
f=B.rh(j,i)
p.sam(new B.ab(A.a5,A.a9,A.x,g,b3,b3).aE(0,new B.a0(f.a-4,f.b-4,f.c+4,f.d+4)))
b7.ah(j,i,p)
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.r=A.c.gp(0)
b7.O(i,6,p)
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.r=h.j(0.5*(1-v)).gp(0)
p.y=A.kU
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
j.y=A.kU
b7.O(p,11,j)
j=k.a
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.sam(new B.c_(Ac.BH,0.5,A.x,b3,0,B.a([A.c,i],q),b3,b3).aE(0,B.c0(k.a,8)))
b7.O(j,8,p)}for(b4=b4.x,w=b4.length,n=0;n<b4.length;b4.length===w||(0,B.H)(b4),++n){a5=b4[n]
v=A.h.D((b5-a5.d)/1000,0,1)
t=1-v
b1=C.bkw(a5.b,26+8*t,a5.c.j(t),b3,b3,A.u)
t=a5.a
q=b1.b
p=q.c
q=q.a.c
b1.a2(b7,new B.k(t.a-p/2,t.b-(40+60*v+q.gb2(q)/2)))}for(b4=new B.dv(o,o.r,o.e);b4.A();)b2.clX(b7,b4.d,b5)
b6.restore()},
clX(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.b,h=D.n7.h(0,i)
h.toString
w=k.b.y.h(0,e.a)
v=w==null?0:A.h.D(1-(f-w)/520,0,1)
u=B.bX(e.c,64,64)
t=B.bv(u,A.hW)
s=t.eO(A.cH)
$.T()
r=B.K()
r.r=A.w.j(0.55).gp(0)
r.y=A.n_
d.aq(s,r)
if(v>0){s=t.cs(6)
r=B.K()
r.r=h.d.j(0.6*v).gp(0)
r.y=A.Da
d.aq(s,r)}s=t.eO(A.cZ)
r=B.K()
q=h.d
r.r=B.ap(q,A.w,0.65).gp(0)
d.aq(s,r)
r=B.K()
s=B.ap(q,A.c,0.18+0.4*v)
s.toString
p=B.ap(q,A.w,0.35)
p.toString
r.sam(new B.ab(A.aY,A.b0,A.x,B.a([s,p],x.O),j,j).aE(0,u))
d.aq(t,r)
r=B.K()
r.b=A.ab
r.c=1.2
r.r=A.c.j(0.35).gp(0)
d.aq(t,r)
r=h.b
p=e.c
o=C.bkw(B.lA(r.a),30,A.c,r.b,j,A.F)
r=o.b
s=r.c
r=r.a.c
o.a2(d,p.az(0,new B.k(s/2,r.gb2(r)/2)))
n=C.bkw(h.a,11,A.c,j,j,A.F)
n.a2(d,e.c.X(0,new B.k(-n.b.c/2,40)))
s=h.e
r=s.length
if(r!==0)m=s[A.n.F(e.d,r)]
else m=i==="pop"?D.aEJ[A.n.F(e.d,6)]:j
h=h.c
if(h===D.rE){s=e.c.X(0,new B.k(0,62))
r=B.K()
r.r=D.aFm[A.n.F(e.d,6)].gp(0)
d.O(s,5,r)}else if(m!=null){l=C.bkw(m,9.5,A.aF,j,j,A.Q)
l.a2(d,e.c.X(0,new B.k(-l.b.c/2,54)))}if(i==="pop"){m.toString
l=C.bkw(m,9.5,A.aF,j,j,A.Q)
l.a2(d,e.c.X(0,new B.k(-l.b.c/2,54)))}if(k.c)return
if(h!==D.yl)k.b5p(d,e.c.az(0,D.Kx),q)
k.b5p(d,e.c.X(0,D.Kx),q)},
b5p(d,e,f){var w
$.T()
w=B.K()
w.r=A.c4.gp(0)
d.O(e,9,w)
w=B.K()
w.b=A.ab
w.c=2.2
w.r=f.gp(0)
d.O(e,9,w)
w=B.K()
w.r=A.c.gp(0)
d.O(e,3.5,w)},
aH(d){return!0}}
C.aOU.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.el.prototype={}
C.u7.prototype={
asW(d,e,f,g){var w=this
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
C.ach.prototype={}
C.adq.prototype={}
C.a6u.prototype={
bhk(d,e,f){var w,v,u,t=this.r,s=this.f,r=0
for(;;){if(!(r<e&&s.length<160))break
w=t.ht()?-1:1
v=t.ag()*3.141592653589793*2
u=f*(0.3+t.ag())
s.push(new C.ach(d.c,d.d,w*42,0,Math.cos(v)*u,Math.sin(v)*u-60,0.35+t.ag()*0.45));++r}},
c87(d){var w,v,u,t,s,r,q
for(w=this.f,v=w.length,u=520*d,t=0;t<v;++t){s=w[t]
s.c=s.c+s.e*d
r=s.d
q=s.f
s.d=r+q*d
s.f=q+u
s.r-=d}A.d.bq(w,new C.bRn())},
alT(d,e,f,g){var w="p"+this.c++,v=new C.u7(w,e,f,g)
v.asW(w,e,f,g)
this.a.push(v)
return v},
U(d,e){A.d.U(this.a,e)
A.d.bq(this.b,new C.bRy(e))},
a6(d){A.d.a6(this.a)
A.d.a6(this.b)},
cNT(d,e,f,g,h){return A.d.aS(this.b,new C.bRt(e,f,g,h))},
amM(d,e,f,g){var w
if(d===f||this.cNT(0,d,e,f,g))return null
w=new C.adq(d,e,f,g)
this.b.push(w)
return w},
aDm(d){var w
switch(d.b){case"battery":w=d.e
return w===1.5&&d.as<=0.02?0:w
case"solar":return 5*d.f
case"crank":return 4*d.f
case"turbine":return 5*d.f}return 0},
B1(d){var w
switch(d.b){case"battery":w=d.e
if(w<=1.5)return 0.5
if(w<=3)return 0.8
if(w<=4.5)return 1
if(w<=9)return 1.2
return 1.5
case"solar":return 0.1+0.9*d.f
case"crank":return 0.6
case"turbine":return 0.1+0.5*d.f}return 1},
apz(d){return this.N3(d)&&!d.x&&d.cx>this.B1(d)},
b9G(d){switch(d.b){case"battery":return 0.4+d.e*0.05
case"solar":return 3
case"crank":return 1.5
default:return 1.2}},
N3(d){var w=d.b
return w==="battery"||w==="solar"||w==="crank"||w==="turbine"},
ccb(d){var w,v=d.b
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
case"ammeter":return 0.02}w=D.AG.h(0,v)
if(w!=null)return w.a
return 100},
wg(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.d+=a4
a2.c87(a4)
a2.w=Math.max(0,a2.w-a4)
a2.x=Math.max(0,a2.x-a4)
w=Math.min(a4*6,0.12)
for(v=a2.a,u=v.length,t=B.U(v).k("X<1>"),s=0;r=v.length,s<r;v.length===u||(0,B.H)(v),++s){q=v[s]
r=q.b
if((r==="buck"||r==="regulator")&&!q.x&&q.db===0&&q.dx===0){p=new B.X(v,new C.bRz(a2),t).cL(0,0,new C.bRA(a2))
q.cy=Math.max(0,p-(r==="regulator"?5:q.e))}}for(u=a4*0.25,s=0;s<r;++s){q=v[s]
if(q.b==="crank")q.f=Math.max(0,q.f-u)}u=x.S
o=B.S(x.N,u)
n=new C.bRC(o)
m=B.a([],x.t)
l=new C.bRB(m)
for(t=v.length,s=0;s<v.length;v.length===t||(0,B.H)(v),++s){q=v[s]
n.$2(q,0)
n.$2(q,1)}for(k=0;k<o.a;++k)m.push(k)
for(t=a2.b,r=t.length,s=0;s<t.length;t.length===r||(0,B.H)(t),++s){j=t[s]
i=l.$1(n.$2(j.a,j.b))
h=l.$1(n.$2(j.c,j.d))
if(i!==h)m[i]=h}g=B.S(u,u)
f=new C.bRE(g,l,n)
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
a2.b9C(e,d,w,!0)
for(u=v.length,a0=!1,s=0;s<u;++s){q=v[s]
t=q.b
if(!(t==="battery"||t==="solar"||t==="crank"||t==="turbine")||q.x){q.cx=0
continue}t=Math.max(0,-q.fr)
q.cx=t
a1=t/a2.B1(q)
t=a1>1?Math.min(4,(a1-1)*1.5):0
q.CW=t
if(t>0)a0=!0}if(a0)a2.b9C(e,d,w,!0)
a2.bS7(a4)},
b9C(b7,b8,b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=x.S,b4=B.S(x.N,b3),b5=new C.bRp(b4),b6=B.a([],x.t)
for(w=b2.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u){t=w[u]
b5.$2(t,0)
b5.$2(t,1)}for(s=0;s<b4.a;++s)b6.push(s)
r=new C.bRo(b6)
for(v=b2.b,q=v.length,u=0;u<v.length;v.length===q||(0,B.H)(v),++u){p=v[u]
o=r.$1(b5.$2(p.a,p.b))
n=r.$1(b5.$2(p.c,p.d))
if(o!==n)b6[o]=n}m=new C.bRr(B.S(b3,b3),r,b5)
for(b3=w.length,u=0;u<w.length;w.length===b3||(0,B.H)(w),++u){t=w[u]
m.$2(t,0)
m.$2(t,1)}b3=x.i
l=B.c8(b7,0,!1,b3)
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
if(h)B.bf(B.dF(g,null))
e=B.a(new Array(b7),q)
for(d=0;d<b7;++d)e[d]=B.c8(b7,0,!1,b3)
a0=B.c8(b7,0,!1,b3)
k.a6(0)
j.a6(0)
for(a1=w.length,u=0;u<w.length;w.length===a1||(0,B.H)(w),++u){t=w[u]
o=m.$2(t,0)
n=m.$2(t,1)
a2=t.b
if((a2==="battery"||a2==="solar"||a2==="crank"||a2==="turbine")&&!t.x){a3=1/(b2.b9G(t)*(1+t.CW))
a4=b2.aDm(t)*a3}else{a5=t.x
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
a3=a5?1e-9:i}else a3=1/b2.ccb(t)}}k.n(0,t,a3)
j.n(0,t,a4)
a2=e[o]
a2[o]=a2[o]+a3
a5=e[n]
a5[n]=a5[n]+a3
a2[n]=a2[n]-a3
a5[o]=a5[o]-a3
a0[o]=a0[o]+a4
a0[n]=a0[n]-a4}for(s=0;s<b7;++s){a1=e[s]
a1[s]=a1[s]+1e-9}l=b2.bVn(e,a0,b8)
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
bVn(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=a2.length,a0=B.a([],x.t)
for(w=0;w<d;++w)if(w!==a3)a0.push(w)
v=a0.length
if(v===0)return B.c8(d,0,!1,x.i)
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
t[m]=t[m]-g*u[l][m]}}}f=B.c8(d,0,!1,x.i)
for(e=0;e<v;++e){t=u[e]
h=t[e]
s=a0[e]
f[s]=Math.abs(h)<1e-14?0:t[v]/h}return f},
bS7(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
for(w=a1.a,v=w.length,u=a2*0.015,t=a2*0.2,s=a2*0.8,r=a2*0.9,q=a1.y,p=0;p<w.length;w.length===v||(0,B.H)(w),++p){o=w[p]
n=o.b
m=n==="battery"
if(m&&o.e===1.5&&!o.x){l=o.fr
if(l>0.003)o.as=Math.min(1,o.as+t*Math.min(l,1))
else if(l<-0.003)o.as=Math.max(0,o.as-u*Math.min(-l,1))}m=!m
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x){k=a1.aDm(o)/a1.b9G(o)
if((!m||n==="solar"||n==="crank"||n==="turbine")&&!o.x&&o.cx>a1.B1(o)&&a1.x<=0&&o.cx<k*0.55){a1.x=8
m=a1.e
if(m!=null)m.$2("overload",o)}if(k>0.3){m=o.cx
m=m>0.4&&m>k*0.55&&!a1.bK8(o)}else m=!1
l=o.Q
if(m){o.Q=l+r
a1.bhk(o,3,260)
if(a1.w<=0){a1.w=0.35
m=a1.e
if(m!=null)m.$2("short",o)}if(o.Q>1.4)a1.uQ(o,"The power source was joined straight back to itself with nothing using the power (a short circuit), so it overheated and burnt out. Always put a part such as a bulb between the + and the \u2212.")}else o.Q=Math.max(0,l-s)}m=o.dy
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
if(l>26)a1.uQ(o,"The "+$.qU().h(0,n).b+" got "+A.h.a7(o.db,1)+" V going in, more than the 26 V it can take.")
if(i>1.5)a1.uQ(o,"More than 1.5 amps went through the "+$.qU().h(0,n).b+". The gadget on its output takes too much power for it.")
if(m&&o.cy*i>2.5)a1.uQ(o,"The regulator had to turn "+A.h.a7(o.cy,1)+" V into heat while "+A.h.R(i*1000)+" mA flowed. That is "+A.h.a7(o.cy*i,1)+" watts of heat, so it overheated. A step-down converter wastes far less.")}if(n==="diode"&&!o.x){m=q.h(0,o.a)
o.fx=m===!0?1:0
if(i>1.5)a1.uQ(o,"More than 1.5 amps went through the diode, so it burnt out.")}f=D.AG.h(0,n)
if(f!=null){m=f.d
e=o.dy
d=m?e:Math.abs(e)
m=!o.x
a0=m&&d>=f.b
if(m&&Math.abs(e)>f.c){m=$.qU().h(0,n).b
l=f.b
l=l===A.h.b8(l)?""+A.h.R(l):B.v(l)
g=f.c
g=g===A.h.b8(g)?""+A.h.R(g):B.v(g)
a1.uQ(o,"The "+m+" is made for "+l+" to "+g+" volts but got "+A.h.a7(Math.abs(o.dy),1)+" V, so it burnt out.")}m=a0&&!o.x?1:0
o.fx=m
o.ax=m>0?o.ax+a2:0
if(D.fwO.q(0,n)){m=o.fx>0?A.h.D((Math.abs(o.dy)-1)/6,0.15,1.4):0
o.fx=m
l=o.y
g=n==="fan"?30:26
o.y=l+m*a2*g}}switch(n){case"bulb":o.fx=o.x?0:A.h.D(j/0.9,0,1)
if(!o.x&&j>2.4)a1.uQ(o,"The bulb got "+A.h.a7(Math.abs(o.dy),1)+" V but it is made for about 3 V, so its thin wire melted. Add a resistor or use a smaller battery.")
break
case"led":o.fx=o.x?0:A.h.D((i-0.001)/0.02,0,1)
if(!o.x&&i>0.045)a1.uQ(o,"The LED had "+A.h.R(i*1000)+" milliamps going through it, far too much (it can take about 20). An LED always needs a resistor in the loop.")
break
case"heater":o.fx=A.h.D(j/14,0,1)
break
case"motor":n=A.h.D(i/0.5,0,1.6)
o.fx=n
o.y=o.y+n*a2*24
break
case"buzzer":o.fx=A.h.D(i/0.05,0,1)
break
case"ammeter":if(!o.x&&i>1.5)a1.uQ(o,"The ammeter was wired straight across a power source, so far too much current went through it. An ammeter must go in the loop one after another with a part, never straight across a battery.")
break
case"fuse":o.fx=o.x?0:A.h.D(i/1,0,1)
if(!o.x&&i>1)a1.uQ(o,"More than 1 amp flowed, so the fuse wire melted. That is exactly what a fuse is for: it breaks the loop to protect the other parts.")
break
case"resistor":if(!o.x&&j>0.8)a1.uQ(o,"The resistor had to hold back too much power and got too hot. Use a bigger resistor or a smaller battery.")
break
case"capacitor":o.fx=A.h.D(Math.abs(o.z)/9,0,1)
if(!o.x&&Math.abs(o.z)>13)a1.uQ(o,"The capacitor was charged to "+A.h.a7(Math.abs(o.z),1)+" V, more than it can hold.")
break
case"crank":o.y=o.y+o.f*a2*22
break
case"turbine":o.y=o.y+o.f*a2*14
break
case"solar":o.fx=o.f
break}}},
bK8(d){return A.d.aS(this.a,new C.bRm(d))},
uQ(d,e){var w
d.x=!0
d.ay=e
this.bhk(d,34,300)
w=this.e
if(w!=null)w.$2("burn",d)},
blV(){var w,v,u,t
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
t.x=!1
t.ay=""
t.z=0}this.y.a6(0)},
aJM(d){var w=d.b
return D.aVU.q(0,w)||D.AG.an(0,w)||w==="buck"||w==="regulator"},
biO(d){var w,v=!0
if(!this.N3(d)){w=d.b
if(w!=="led")if(w!=="diode")if(!(w==="buck"||w==="regulator")){v=D.AG.h(0,w)
v=v==null?null:v.d
v=v===!0}}return v},
Wg(d,e){var w=this.b
return new B.X(w,new C.bRG(d,e),B.U(w).k("X<1>")).gI(0)},
rQ(d){var w,v
if(d.x)return!1
w=d.b
if(D.AG.an(0,w))return d.fx>0
v=d.fx
return v>(w==="led"?0.02:0.05)},
bgQ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.b,g=$.qU().h(0,h).b
if(d.x){h=d.ay
return(h.length===0?"The "+g+" burnt out.":h)+" Press the spanner at the top to fit a new one."}if(!i.aJM(d)||i.rQ(d))return null
w=i.Wg(d,0)
v=i.Wg(d,1)
u=w===0
if(u&&v===0)return"The "+g+" is not connected to anything yet. Drag a wire from one of its round dots to a battery, and another wire from its other dot back to the battery, so the electricity can go round a full loop."
if(u||v===0){h=u?"left (+)":"right"
return"Only one end of the "+g+" is wired. Electricity needs a full loop, so wire the "+h+" dot as well, and bring it back to the battery."}u=i.a
t=B.U(u).k("X<1>")
s=B.A(new B.X(u,i.gcWx(),t),t.k("L.E"))
if(s.length===0)return"There is no power. Add a battery, a solar panel, a hand crank or a wind turbine."
if(h==="buck"||h==="regulator"){r=h==="regulator"?5:d.e
t=d.db
if(t<-0.3)return"The "+g+" is wired backwards. Its left dot (+) is the INPUT and goes to the battery +. The right dot is the OUTPUT that goes on to your gadget."
if(t<=r+0.2){h=r===A.h.b8(r)?""+A.h.R(r):B.v(r)
return"The "+g+" can only bring volts DOWN. It makes "+h+" V, but only "+A.h.a7(d.db,1)+" V arrives. Use a bigger battery (more volts going in than coming out), or lower the output setting."}}q=D.AG.h(0,h)
h=h==="led"
if(!h){t=q==null?null:q.d
p=t===!0}else p=!0
if(p&&d.dy<-0.3)return"The "+g+" is plugged in backwards. Its left dot is the + side and must go towards the + of the battery, and the right dot back to the \u2212. Swap its two wires."
for(t=i.Ne("battery"),o=J.aJ(t.a),t=new B.eo(o,t.b);t.A();){n=o.gN(o)
if(n.e===1.5&&n.as<=0.02&&i.Wg(n,0)+i.Wg(n,1)>0){if(n.dy<-0.3)return"The flat 1.5 V battery is wired backwards. Join the + of the solar panel to the + of the battery, and the \u2212 to the \u2212, to charge it."
return"The 1.5 V battery is flat (empty), so it gives no power yet. Charge it first: wire a solar panel to it (+ to +, \u2212 to \u2212) and wait until it is full, then wire it to the "+g+"."}}for(t=i.Ne("switch"),o=J.aJ(t.a),t=new B.eo(o,t.b);t.A();)if(!o.gN(o).w)return"A switch in the circuit is open (off), so the loop is broken. Tap the switch to close it."
for(t=u.length,m=0;m<t;++m){l=u[m]
if(l.x&&l!==d)return"The "+$.qU().h(0,l.b).b+" in the circuit has burnt out, which breaks the loop. Press the spanner at the top to repair it."}for(t=s.length,m=0;m<t;++m){k=s[m]
o=k.b
if(o==="solar"&&k.f<0.05)return"The solar panel has no light. Turn the sunlight up."
if(o==="turbine"&&k.f<0.05)return"The wind turbine has no wind. Turn the wind up."
if(o==="crank"&&k.f<0.05)return"The hand crank has stopped. Tap it again and again to spin it."}for(m=0;m<t;++m){k=s[m]
o=k.b
if((o==="battery"||o==="solar"||o==="crank"||o==="turbine")&&!k.x&&k.cx>i.B1(k))return"The "+$.qU().h(0,o).b+" is overloaded. Everything connected to it asks for "+A.h.a7(k.cx,2)+" amps, but it can only give about "+A.h.a7(i.B1(k),2)+" amps, so its volts sag and the "+g+" does not get enough. Take some gadgets off, or use a bigger battery."}if(q!=null&&Math.abs(d.dy)<q.b&&Math.abs(d.fr)>0.0005){j=A.d.aS(u,new C.bRu(i,d))
h=q.b
h=h===A.h.b8(h)?""+A.h.R(h):B.v(h)
u=A.h.a7(Math.abs(d.dy),1)
t=j?", or take out parts that share the voltage with it":""
return"The "+g+" needs at least "+h+" volts but only gets "+u+" V. Use a bigger battery"+t+"."}if(h&&Math.abs(d.fr)>0.0005)return"An LED needs about 2 volts to light up but only gets "+A.h.a7(Math.abs(d.dy),1)+" V. Use a bigger battery."
if(Math.abs(d.fr)<0.0005)return"No current is flowing through the "+g+". The loop is not complete: follow the wires from the battery + through every part and back to the battery \u2212. A wire is probably missing or on the wrong dot."
return"The "+g+" is not getting enough power ("+A.h.a7(Math.abs(d.dy),1)+" V). Try a bigger battery."},
Ne(d){var w=this.a
return new B.X(w,new C.bRx(d),B.U(w).k("X<1>"))},
aJn(d){return this.Ne(d).aS(0,new C.bRw(0.35))},
qx(d,e){return A.d.aS(this.a,new C.bRv(e))}}
C.akV.prototype={
a2(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=c1.a,b7=c1.b,b8=0+b6,b9=0+b7
$.T()
w=B.K()
w.r=F.ou.gp(0)
c0.aw(new B.a0(0,0,b8,b9),w)
w=C.idr(c1)
v=$.hPj()
if(A.n.F(w.length,2)!==0)B.bf(B.dF('"points" must have an even number of values.',b5))
u=c0.b
if(u!=null)u.oA(v)
t=v.nk()
v=c0.c
v.drawPoints($.hQc()[0],w,t)
t.delete()
for(w=b4.b,u=w.b,s=u.length,r=b4.f,q=0;q<u.length;u.length===s||(0,B.H)(u),++q){p=u[q]
o=p.a
n=o.c
m=p.b===0?-1:1
l=D.mt.an(0,o.b)?(o.ch-1)*38:0
o=o.d
k=p.c
j=k.c
i=p.d===0?-1:1
h=D.mt.an(0,k.b)?(k.ch-1)*38:0
b4.cKE(c0,new B.k(n*b6+m*(42+l),o*b7),new B.k(j*b6+i*(42+h),k.d*b7),p,p===r)}u=b4.d
if(u!=null&&b4.e!=null){g=C.hUn(u.a,u.b,c1)
u=b4.e
u.toString
$.T()
s=B.K()
s.r=A.ae.gp(0)
s.c=3
s.d=A.bF
c0.ah(g,u,s)}for(u=w.a,s=u.length,r=b4.c,o=b4.r,n=x.v,q=0;q<u.length;u.length===s||(0,B.H)(u),++q){f=u[q]
m=f.c*b6
l=f.d*b7
if(f.Q>0){k=Math.sin(w.d*30)
$.T()
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=F.NP.j(A.h.D(f.Q*0.45,0,0.6)).gp(0)
j.y=A.Da
c0.O(new B.k(m,l),46+14*k,j)}e=o.h(0,f.a)
if(e==null)e=1
J.bq(v.save())
v.translate(m,l)
k=A.h.D(A.mG.aA(0,A.h.D(e,0,1)),0.01,1.4)
v.scale(k,k)
b4.cn2(c0,f,f===r)
v.restore()
k=f.b
if((k==="battery"||k==="solar"||k==="crank"||k==="turbine")&&!f.x&&f.cx>w.B1(f)){j=m+0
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
b4.lN(c0,"!",new B.k(j+-3,i+-8),A.c,14)}if(!f.x)j=(D.aVU.q(0,k)||D.AG.an(0,k)||k==="buck"||k==="regulator")&&!w.rQ(f)&&w.Wg(f,0)+w.Wg(f,1)>0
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
i=D.mt.an(0,k)?(f.ch-1)*38:0
i=m*b6+j*(42+i)
j=f.d*b7
a9=new B.k(i,j)
$.T()
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=F.ou.gp(0)
c0.O(a9,7,m)
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.b=A.ab
m.c=2.4
m.r=(l&&w.biO(f)?A.c7:A.ae).gp(0)
c0.O(a9,6,m)
if(l&&w.biO(f))b4.lN(c0,"+",new B.k(i+-4,j+-22),A.c7,13)}}for(v=w.f,s=v.length,q=0;q<v.length;v.length===s||(0,B.H)(v),++q){b0=v[q]
r=b0.a*b6+b0.c
o=b0.b*b7+b0.d
b1=new B.k(r,o)
b2=A.h.D(b0.r/0.8,0,1)
n=B.ap(N.OH,F.a0E,b2)
n.toString
m=b0.f
$.T()
l=new B.ar(A.U,A.T,A.W,A.X,A.V)
l.r=n.gp(0)
l.c=2.4
l.d=A.bF
c0.ah(b1,new B.k(r-b0.e*0.035,o-m*0.035),l)
l=new B.ar(A.U,A.T,A.W,A.X,A.V)
l.r=n.j(0.35*b2).gp(0)
l.y=A.PH
c0.O(b1,4.5*b2+1,l)}if(A.d.aS(u,new C.bLH())){b3=A.d.cL(u,0,new C.bLI())
$.T()
b7=B.K()
b7.r=D.bkI.j(0.05+0.09*b3*(0.5+0.5*Math.sin(w.d*22))).gp(0)
c0.aw(new B.a0(0,0,b8,b9),b7)
b7="short|"+B.v(b6)
a9=$.aQi.h(0,b7)
if(a9==null){a9=B.h_(b5,A.cK,b5,b5,b5,D.fHT,A.a8,A.cf,b5,A.e0,A.cg)
a9.ne(b6-24)
$.aQi.n(0,b7,a9)}a9.a2(c0,new B.k(12,10))}},
lN(d,e,f,g,h){var w,v=null,u=e+"|"+g.m()+"|"+B.v(h)
if($.aQi.a>300)$.aQi.a6(0)
w=$.aQi.h(0,u)
if(w==null){w=B.h_(v,A.cK,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.o(v,v,g,v,v,v,v,v,v,v,v,h,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),e),A.a8,A.cf,v,A.e0,A.cg)
w.f1()
$.aQi.n(0,u,w)}w.a2(d,f)},
cKE(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new B.aG($.T().r,A.ai,null,null,B.a([],x.v))
e.E(new B.b0(a0.a,a0.b))
w=C.hLY(a0,a1,a2)
e.E(new B.ct(w.a,w.b,a1.a,a1.b))
v=a2.a
u=Math.abs(v.fr)
t=a2.c
s=Math.abs(t.fr)
r=u+s
q=u>0.003&&s>0.003
p=Math.max(v.Q,t.Q)
if(p>0.05){u=B.ap(A.aW,F.NP,A.h.D(p/1.2,0,1))
u.toString
o=u}else if(q){u=B.ap(A.aI,A.aW,A.h.D(r*1.2,0,1))
u.toString
o=u}else o=A.bq
u=B.K()
u.b=A.ab
u.c=a3?7:5
u.d=A.bF
s=a3?A.c:o
u.r=s.j(q?0.4:0.55).gp(0)
d.ae(e,u)
u=B.K()
u.b=A.ab
u.c=2.4
u.d=A.bF
u.r=(a3?A.c:o).gp(0)
d.ae(e,u)
if(q){n=new B.amN(new B.v_(B.zN(e),!1,B.a([],x.l))).gH(0)
m=40+A.h.D(r*120,0,160)
l=v.fr+t.fr>=0?1:-1
v=n.a
u=n.b
t=v.e
s=this.b
k=0
for(;;){v.jY()
j=t[u].b
j===$&&B.d()
if(!(k<j.a.length()/22))break
j=s.d
v.jY()
i=t[u].b
i===$&&B.d()
i=A.h.F(k*22+j*m*l,i.a.length())
v.jY()
j=t[u].b
j===$&&B.d()
j=j.a.length()
v.jY()
h=t[u].b
h===$&&B.d()
g=A.h.F(i+j,h.a.length())
v.jY()
f=t[u].Wv(g)
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=A.c.gp(0)
d.O(f.a,2.6,j);++k}}},
a_u(d,e,f,g){var w,v,u,t
$.T()
w=B.K()
v=g?A.aY:A.a5
u=g?A.b0:A.a9
t=B.ap(e,A.w,0.3)
t.toString
w.sam(new B.ab(v,u,A.x,B.a([e,f,e,t],x.O),A.Jk,null).aE(0,d))
return w},
b_U(d,e,f){return this.a_u(d,e,f,!0)},
c7L(d,e){return this.a_u(d,A.bq,A.j0,e)},
ajz(d,e){var w,v,u
$.T()
w=B.K()
w.sam(D.eON.aE(0,B.c0(e,4.2)))
d.O(e,4.2,w)
w=e.X(0,D.eDV)
v=e.X(0,D.eE4)
u=B.K()
u.r=A.cT.gp(0)
u.c=1.2
d.ah(w,v,u)},
cn2(c0,c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=4294626325,b5=4286331629,b6=4287322667,b7=4293870660,b8=$.T(),b9=B.K()
b9.sam(D.caC.aE(0,D.ft_))
b9.c=3.4
b9.d=A.bF
w=B.K()
w.r=A.w.j(0.45).gp(0)
w.y=M.pB
c0.c3(D.fsQ,w)
if(c2){w=B.bv(D.fsY,A.jJ)
v=B.K()
v.r=A.c.j(0.14).gp(0)
c0.aq(w,v)}u=C.hq7(c1)
c0.ah(new B.k(-u,0),D.eFs,b9)
c0.ah(D.eCA,new B.k(u,0),b9)
t=c1.x
w=c1.b
s=D.mt.an(0,w)&&c1.ch!==1
if(s){J.bq(c0.c.save())
c0.bS(0,c1.ch)}switch(w){case"battery":b2.bGQ(c0,c1)
break
case"solar":r=B.bv(D.fsS,A.kb)
c0.aq(r,b2.a_u(new B.a0(r.a,r.b,r.c,r.d),A.cR,A.bN,!1))
b8=B.K()
w=B.ap(D.boN,A.dx,0.25+0.55*c1.f)
w.toString
v=B.ap(D.byA,A.m9,0.3+0.4*c1.f)
v.toString
b8.sam(new B.ab(A.aC,A.aH,A.x,B.a([w,v],x.O),b3,b3).aE(0,D.ab7))
c0.aw(D.ab7,b8)
q=B.K()
q.r=A.c.j(0.35).gp(0)
q.c=0.8
for(p=1;p<6;++p){b8=-34+p*68/6
c0.ah(new B.k(b8,-18),new B.k(b8,18),q)}for(p=1;p<4;++p){b8=-18+p*9
c0.ah(new B.k(-34,b8),new B.k(34,b8),q)}for(p=0;p<6;++p){b8=-34+(p+0.5)*68/6
$.T()
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.cI.j(0.5).gp(0)
w.c=0.6
c0.ah(new B.k(b8,-18),new B.k(b8,18),w)}b8=new B.aG($.T().r,A.ai,b3,b3,B.a([],x.v))
b8.E(new B.b0(-34,18))
b8.E(new B.aq(-6+40*c1.f,-18))
b8.E(new B.aq(4+40*c1.f,-18))
b8.E(new B.aq(-24,18))
b8.E(new B.by())
w=B.K()
w.r=A.c.j(0.1+0.22*c1.f).gp(0)
c0.ae(b8,w)
w=c1.f
b8=B.K()
b8.r=A.eN.j(0.9).gp(0)
c0.O(D.eCE,4+4*w,b8)
break
case"crank":o=B.bv(D.fsC,A.fR)
c0.aq(o,b2.b_U(new B.a0(o.a,o.b,o.c,o.d),A.bx,A.bQ))
b8=B.K()
b8.sam(D.aTX.aE(0,B.c0(A.J,12)))
c0.O(A.J,12,b8)
n=new B.k(Math.cos(c1.y)*22,Math.sin(c1.y)*22)
b8=B.K()
b8.r=A.cI.gp(0)
b8.c=5
b8.d=A.bF
c0.ah(A.J,n,b8)
b8=B.K()
b8.sam(D.eP7.aE(0,B.c0(n,7)))
c0.O(n,7,b8)
b2.ajz(c0,D.eFl)
b2.ajz(c0,D.eCo)
break
case"turbine":b8=b8.r
w=x.v
v=new B.aG(b8,A.ai,b3,b3,B.a([],w))
v.E(new B.b0(-3,24))
v.E(new B.aq(3,24))
v.E(new B.aq(1.5,0))
v.E(new B.aq(-1.5,0))
v.E(new B.by())
m=B.K()
m.r=A.bN.gp(0)
c0.ae(v,m)
for(v=c0.c,l=0;l<3;++l){m=c1.y
J.bq(v.save())
v.rotate((m+l*2.094)*180/3.141592653589793,0,0)
m=B.a([],w)
k=new B.aG(b8,A.ai,b3,b3,m)
m.push(new B.b0(0,-2))
k.aa()
j=new B.ct(6,-14,2,-30)
m.push(j)
i=k.f
if(i!=null)j.ai(i)
k.aa()
j=new B.ct(-2,-14,0,-2)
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
v.restore()}b8=B.K()
b8.sam(D.eOP.aE(0,B.c0(A.J,4.5)))
c0.O(A.J,4.5,b8)
break
case"switch":o=B.bv(D.fsK,A.p0)
b8=B.K()
b8.sam(D.avA.aE(0,new B.a0(o.a,o.b,o.c,o.d)))
c0.aq(o,b8)
b2.ajz(c0,D.Vt)
b2.ajz(c0,D.aOB)
h=c1.w?D.aOB:H.aOr
b8=B.K()
b8.r=A.aD.gp(0)
b8.c=6
b8.d=A.bF
c0.ah(D.Vt,h,b8)
b8=B.K()
b8.r=(c1.w?A.be:A.bN).gp(0)
b8.c=4
b8.d=A.bF
c0.ah(D.Vt,h,b8)
b8=B.l0(D.Vt,h,0.85)
b8.toString
w=B.K()
w.r=A.aA.gp(0)
c0.O(b8,5,w)
break
case"fuse":g=B.bv(D.aUM,D.aU1)
b8=B.K()
b8.r=A.fG.j(0.25).gp(0)
c0.aq(g,b8)
b8=B.K()
b8.b=A.ab
b8.c=1.4
b8.r=A.aF.gp(0)
c0.aq(g,b8)
if(!t){b8=B.K()
b8.c=1.6
b8.r=B.ap(A.bN,A.cS,c1.fx).gp(0)
c0.ah(D.aOX,D.aOz,b8)}else{b8=B.K()
b8.c=1.6
b8.r=A.bV.gp(0)
c0.ah(D.aOX,D.eFQ,b8)
b8=B.K()
b8.c=1.6
b8.r=A.bV.gp(0)
c0.ah(D.eDq,D.aOz,b8)
b8=B.K()
b8.r=A.dU.gp(0)
c0.O(A.J,6,b8)}for(f=0;f<2;++f){e=B.bX(new B.k(N.fx[f]*22,0),20,9)
c0.aq(B.bv(e,A.h9),b2.a_u(e,A.df,A.np,!0))}break
case"pot":b8=B.K()
b8.sam(D.eOZ.aE(0,B.c0(A.J,21)))
c0.O(A.J,21,b8)
for(l=0;l<=10;++l){d=2.356194490192345+l*3.141592653589793*1.5/10
b8=Math.cos(d)
w=Math.sin(d)
v=Math.cos(d)
m=Math.sin(d)
k=new B.ar(A.U,A.T,A.W,A.X,A.V)
k.r=A.aF.gp(0)
k.c=1.2
c0.ah(new B.k(b8*18,w*18),new B.k(v*22,m*22),k)}b8=B.K()
b8.sam(D.eOO.aE(0,B.c0(A.J,13)))
c0.O(A.J,13,b8)
a0=2.356194490192345+c1.f*3.141592653589793*1.5
b8=Math.cos(a0)
w=Math.sin(a0)
v=Math.cos(a0)
m=Math.sin(a0)
k=B.K()
k.r=A.aW.gp(0)
k.c=3
k.d=A.bF
c0.ah(new B.k(b8*3,w*3),new B.k(v*12,m*12),k)
break
case"resistor":a1=B.bv(D.aUM,D.aU1)
b8=B.K()
b8.sam(D.cdO.aE(0,new B.a0(a1.a,a1.b,a1.c,a1.d)))
c0.aq(a1,b8)
b8=x.O
a2=B.J([47,B.a([B.b1(b4),B.b1(b5),A.w],b8),100,B.a([B.b1(b6),A.w,B.b1(b6)],b8),220,B.a([B.b1(b7),B.b1(b7),B.b1(b6)],b8),470,B.a([B.b1(b4),B.b1(b5),B.b1(b6)],b8),1000,B.a([B.b1(b6),A.w,B.b1(b7)],b8)],x.i,x.bF)
a3=a2.h(0,c1.r)
if(a3==null){b8=a2.h(0,100)
b8.toString
a3=b8}for(p=0;p<3;++p){b8=-14+p*9
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=a3[p].gp(0)
c0.aw(new B.a0(b8,-9,b8+4.5,9),w)}b8=B.K()
b8.r=A.aW.gp(0)
c0.aw(D.ftb,b8)
b8=c1.r
b2.lN(c0,b8>=1000?"1k\u03a9":""+A.h.R(b8)+"\u03a9",D.eER,A.ae,10)
break
case"bulb":w=c1.fx
if(w>0){v=B.K()
v.r=A.eN.j(0.55*w).gp(0)
v.y=A.Da
c0.O(H.vJ,34,v)}o=B.bX(D.eBj,12,18)
c0.aq(B.bv(o,A.h9),b2.a_u(o,A.bq,A.e2,!0))
for(p=0;p<3;++p){w=13+p*3.5
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.r=A.dL.gp(0)
v.c=1
c0.ah(new B.k(-9,w),new B.k(9,w),v)}w=B.K()
if(t)v=A.Gt
else{v=B.ap(A.e2,A.ib,c1.fx)
m=c1.fx
v=v.j(0.25+0.7*m)}if(t)m=A.GQ
else{m=B.ap(A.cR,A.eN,c1.fx)
m.toString}w.sam(new B.c_(A.mF,0.5,A.x,b3,0,B.a([v,m.j(0.18+0.5*c1.fx)],x.O),b3,b3).aE(0,B.c0(A.tN,17)))
c0.O(A.tN,17,w)
w=B.K()
w.b=A.ab
w.c=1.4
w.r=A.c.j(0.6).gp(0)
c0.O(A.tN,17,w)
b8=b8.r
w=x.v
m=new B.aG(b8,A.ai,b3,b3,B.a([],w))
m.E(new B.b0(-9,-12))
m.E(new B.ct(-12,-4,-9,0))
v=B.K()
v.b=A.ab
v.c=2
v.r=A.c.j(0.45).gp(0)
c0.ae(m,v)
v=B.K()
v.r=A.cG.gp(0)
v.c=1.4
c0.ah(D.eFK,D.eFM,v)
v=B.K()
v.r=A.cG.gp(0)
v.c=1.4
c0.ah(D.eDk,D.eDm,v)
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
b8=B.K()
b8.b=A.ab
b8.c=1.8
if(t)w=A.ba
else{w=B.ap(A.cR,D.bpX,c1.fx)
w.toString}b8.r=w.gp(0)
c0.ae(a4,b8)
break
case"led":w=c1.fx
if(w>0){v=B.K()
v.r=A.aA.j(0.6*w).gp(0)
v.y=D.bML
c0.O(A.tN,30,v)}w=B.K()
w.r=A.e2.gp(0)
w.c=2.4
c0.ah(D.eFS,D.eFR,w)
w=B.K()
w.r=A.e2.gp(0)
w.c=2.4
c0.ah(D.eDs,D.eDr,w)
b8=b8.r
w=x.v
a6=new B.aG(b8,A.ai,b3,b3,B.a([],w))
a6.E(new B.b0(-12,8))
a6.E(new B.aq(-12,-6))
a6.E(new B.ct(0,-26,12,-6))
a6.E(new B.aq(12,8))
a6.E(new B.by())
v=B.K()
if(t)m=A.jg
else{m=B.ap(A.eF,D.brK,c1.fx)
m.toString}if(t)k=A.lf
else{k=B.ap(A.kl,A.aA,c1.fx)
k.toString}v.sam(new B.ab(A.aC,A.aH,A.x,B.a([m,k],x.O),b3,b3).aE(0,D.fs5))
c0.ae(a6,v)
v=B.K()
v.b=A.ab
v.c=1.2
v.r=A.kn.gp(0)
c0.ae(a6,v)
v=B.K()
v.r=A.eG.gp(0)
c0.aw(D.fsb,v)
w=new B.aG(b8,A.ai,b3,b3,B.a([],w))
w.E(new B.b0(-7,-4))
w.E(new B.ct(-6,-12,0,-15))
b8=B.K()
b8.b=A.ab
b8.c=2
b8.r=A.c.j(0.5).gp(0)
c0.ae(w,b8)
break
case"motor":a7=new B.a0(-28,-14,20,14)
c0.aq(B.bv(a7,A.iq),b2.b_U(a7,A.ao,A.bo))
b8=B.K()
b8.r=A.cq.gp(0)
c0.aw(D.frD,b8)
b8=B.K()
b8.r=A.cI.gp(0)
c0.aw(D.frF,b8)
b8=c0.c
J.bq(b8.save())
b8.translate(31,0)
for(l=0;l<3;++l){J.bq(b8.save())
b8.rotate((c1.y+l*2.094)*180/3.141592653589793,0,0)
w=B.bX(H.aOm,15,7)
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.r=A.cS.j(0.9).gp(0)
c0.c3(w,v)
b8.restore()}w=B.K()
w.r=A.aD.gp(0)
c0.O(A.J,3,w)
b8.restore()
b2.lN(c0,"M",D.eFk,A.aD,14)
break
case"buzzer":a8=B.bX(A.J,42,42)
b8=B.K()
b8.sam(D.eP2.aE(0,a8))
c0.c3(a8,b8)
b8=B.K()
b8.r=A.w.gp(0)
c0.O(A.J,6,b8)
b8=B.K()
b8.b=A.ab
b8.c=1.4
b8.r=A.aX.gp(0)
c0.O(A.J,6,b8)
b2.lN(c0,"+",D.eFd,A.ae,12)
for(b8=b2.b,l=1;l<=3;++l){w=c1.fx
v=w>0?A.h.F(b8.d*14,5):0
v=B.c0(A.J,24+l*5+v)
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.b=A.ab
m.c=2
m.r=A.cc.j(w*(1-l*0.22)).gp(0)
c0.cT(v,-0.7,1.4,!1,m)}break
case"heater":o=B.bv(D.fsG,A.iq)
w=B.K()
w.sam(D.cbA.aE(0,new B.a0(o.a,o.b,o.c,o.d)))
c0.aq(o,w)
w=B.a([],x.v)
a9=new B.aG(b8.r,A.ai,b3,b3,w)
a9.E(new B.b0(-24,0))
for(l=0;l<8;l=a5){b8=(l&1)===0?-10:10
a5=l+1
b8=new B.ct(-24+l*6+3,b8,-24+a5*6,0)
w.push(b8)
v=a9.f
if(v!=null)b8.ai(v)
a9.aa()}b8=c1.fx
if(b8>0.1){$.T()
w=B.K()
w.b=A.ab
w.c=10
w.r=D.bqH.j(0.5*b8).gp(0)
w.y=A.kU
c0.ae(a9,w)}$.T()
b8=B.K()
b8.b=A.ab
b8.c=3.2
b8.d=A.bF
b8.r=B.ap(A.mT,Ae.z0,c1.fx).gp(0)
c0.ae(a9,b8)
break
case"capacitor":a7=new B.a0(-16,-22,16,18)
b8=B.bv(a7,A.iq)
w=B.K()
w.sam(D.avp.aE(0,a7))
c0.aq(b8,w)
w=B.K()
w.r=A.bN.gp(0)
c0.aw(D.fsl,w)
for(p=0;p<4;++p)b2.lN(c0,"\u2212",new B.k(-14,-18+p*9),A.aD,11)
b0=new B.a0(-16,-24,16,-17)
c0.aq(B.bv(b0,A.h9),b2.c7L(b0,!1))
b8=38*c1.fx
w=18-b8
$.T()
v=B.K()
v.r=A.be.j(0.5).gp(0)
c0.aw(new B.a0(-3,w,11,w+b8),v)
b2.lN(c0,"1F",H.vJ,A.c,11)
break
case"radio":a1=B.bv(D.ab7,A.fR)
b8=B.K()
b8.sam(D.ce2.aE(0,new B.a0(a1.a,a1.b,a1.c,a1.d)))
c0.aq(a1,b8)
b8=B.K()
b8.b=A.ab
b8.c=1.4
b8.r=A.np.j(0.6).gp(0)
c0.aq(a1,b8)
b8=B.bv(D.fsH,A.kb)
w=B.K()
w.r=A.e1.gp(0)
c0.aq(b8,w)
for(p=0;p<6;++p){b8=-10+p*4.4
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.mT.gp(0)
w.c=1.4
c0.ah(new B.k(-27,b8),new B.k(-3,b8),w)}b8=B.K()
b8.r=(c1.fx>0?A.h0:A.po).gp(0)
c0.aw(D.frK,b8)
if(c1.fx>0){b8=8+A.h.F(b2.b.d*7,18)
w=B.K()
w.r=A.bA.gp(0)
w.c=1.6
c0.ah(new B.k(b8,-13),new B.k(b8,-3),w)}b8=B.K()
b8.sam(D.aTX.aE(0,B.c0(D.aa3,6)))
c0.O(D.aa3,6,b8)
b8=B.K()
b8.r=A.np.gp(0)
c0.O(D.eCz,4,b8)
b8=B.K()
b8.r=A.e2.gp(0)
b8.c=1.8
c0.ah(D.eCu,D.aOG,b8)
if(c1.fx>0)for(b8=b2.b,l=1;l<=2;++l){w=B.c0(D.aOG,4+l*5+A.h.F(b8.d*8,5))
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.b=A.ab
v.c=1.4
v.r=A.oq.j(0.7).gp(0)
c0.cT(w,-2.4,1.6,!1,v)}break
case"tv":w=B.bv(D.fsR,A.iq)
v=B.K()
v.r=N.mX.gp(0)
c0.aq(w,v)
b1=B.bv(D.fsO,A.h9)
if(c1.fx>0&&!c1.x){b8=c0.c
J.bq(b8.save())
b8.clipRRect(B.mS(b1),$.mA(),!0)
b8.translate(-33,-21)
K.h_Q(c0,D.fzC,c1.at,b2.b.d,c1.ax,-1,b3,b3)
b8.restore()
b8=B.K()
b8.r=A.be.gp(0)
c0.O(D.eCL,1.6,b8)}else{w=B.K()
w.r=D.wJ.gp(0)
c0.aq(b1,w)
b8=new B.aG(b8.r,A.ai,b3,b3,B.a([],x.v))
b8.E(new B.b0(-33,-21))
b8.E(new B.aq(-10,-21))
b8.E(new B.aq(-33,0))
b8.E(new B.by())
w=B.K()
w.r=A.c.j(0.05).gp(0)
c0.ae(b8,w)}b8=B.K()
b8.r=A.bx.gp(0)
c0.aw(D.fsa,b8)
break}C.iyl(c0,c1,b2.b.d,b2.gccc())
if(t)b2.lN(c0,"\u2716",D.eFU,A.aA,14)
if(s)c0.c.restore()},
aS0(d,e,f,g){var w,v,u,t,s,r,q,p,o=new C.bLG(),n=e.d,m=e.b,l=n-m,k=e.a,j=m+l*0.06,i=k+l*0.16,h=new B.a0(k,j,i,j+l*0.88)
j=l*0.08
k=B.bv(h,new B.aL(j,j))
$.T()
w=B.K()
w.sam(o.$2(h,D.dhx))
d.aq(k,w)
i-=0.5
w=l*0.2
k=e.c-w
v=new B.a0(i,m,k,n)
u=k-i
t=i+u*0.66
s=B.K()
s.sam(o.$2(v,D.dGL))
d.aw(new B.a0(i,m,t,n),s)
s=B.K()
s.sam(o.$2(v,D.dfE))
d.aw(new B.a0(t,m,k,n),s)
k-=0.5
s=m+j
n=l*0.12
r=k+n
q=new B.a0(k,s,r,s+l*0.84)
s=B.K()
s.sam(o.$2(q,D.aEN))
d.aw(q,s)
r-=0.5
s=m+l*0.3
p=new B.a0(r,s,r+l*0.1,s+l*0.4)
s=l*0.05
s=B.bv(p,new B.aL(s,s))
r=B.K()
r.sam(o.$2(p,D.aEN))
d.aq(s,r)
r=i+2
s=m+l*0.18
o=B.K()
o.r=A.c.j(0.18).gp(0)
d.aw(new B.a0(r,s,r+(u-4),s+j),o)
if(f){o=l*0.42
this.lN(d,"+",new B.k(t+u*0.08,m+n),A.dc,o)
if(g!=null)this.lN(d,g,new B.k(i+u*0.12,m+w),A.bN,o)}},
bJV(d,e,f){return this.aS0(d,e,!0,f)},
bJU(d,e,f){return this.aS0(d,e,f,null)},
bGQ(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=a6.e,a4=B.v(a3===A.h.b8(a3)?A.h.R(a3):a3)+"V"
if(a3<=2){a2.bJV(a5,D.fsF,a4)
a2.lN(a5,"\u2212",D.eFu,A.ae,12)
a2.lN(a5,"+",D.eCp,A.aW,12)
$.T()
w=B.K()
w.r=A.bB.gp(0)
a5.aw(D.fst,w)
w=a6.as
v=B.K()
v.r=B.ap(A.aA,A.be,w).gp(0)
a5.aw(new B.a0(-22,15,-22+44*w,19),v)
if(a6.as<=0.02)a2.lN(a5,"FLAT",D.eF0,A.c7,9)}else if(a3<=4.5){u=a3>3?3:2
t=u*13+6
w=-t/2
v=w+t
s=new B.a0(-31,w,31,v)
r=B.bv(s,A.kb)
$.T()
q=B.K()
q.sam(D.cdv.aE(0,s))
a5.aq(r,q)
for(r=w+3,p=0;p<u;++p){q=r+p*13
a2.bJU(a5,new B.a0(-27,q,25,q+11.5),!1)}for(q=r+(t-6),o=0;o<2;++o){n=D.dfy[o]
$.T()
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=A.e2.gp(0)
a5.aw(new B.a0(n,r,n+1.6,q),m)}a2.lN(a5,a4,new B.k(-9,v+1),A.aW,10)
a2.lN(a5,"+",new B.k(25,w-13),A.aW,11)}else if(a3<=9){l=new B.a0(-18,-16,18,18)
w=B.bv(l,A.h9)
v=$.T()
r=B.K()
r.sam(D.cdK.aE(0,l))
a5.aq(w,r)
k=new B.a0(-18,-4,18,18)
r=B.rg(k,A.h9,A.h9,A.bJ,A.bJ)
w=B.K()
w.sam(D.avp.aE(0,k))
a5.aq(r,w)
j=new B.a0(-18,-16,18,-11)
w=B.rg(j,A.bJ,A.bJ,A.h9,A.h9)
r=B.K()
r.sam(D.ce9.aE(0,j))
a5.aq(w,r)
i=B.K()
i.sam(D.ePi.aE(0,D.fse))
a5.O(D.aP1,4,i)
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
w=B.K()
w.r=A.cv.gp(0)
a5.O(D.eDz,2,w)
a2.lN(a5,"9V",D.eFX,A.c,13)
a2.lN(a5,"+",D.eEX,A.aW,11)}else{e=new B.a0(-34,-12,34,18)
w=B.bv(e,A.h9)
$.T()
v=B.K()
v.sam(D.cbv.aE(0,e))
a5.aq(w,v)
d=new B.a0(-36,-18,36,-10)
v=B.bv(d,D.ePq)
w=B.K()
w.sam(D.avB.aE(0,d))
a5.aq(v,w)
for(g=0;g<6;++g){w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=A.aD.gp(0)
a5.O(new B.k(-14+g*5.6,-14),1.6,w)}w=B.K()
w.r=A.bv.j(0.92).gp(0)
a5.aw(D.fsP,w)
for(o=0;o<2;++o){w=D.cGf[o]
n=w.a
a0=w.b
a1=B.bX(new B.k(n,-21),7,8)
w=B.bv(a1,A.KV)
v=new B.ar(A.U,A.T,A.W,A.X,A.V)
v.sam(D.cc0.aE(0,a1))
a5.aq(w,v)
v=B.bv(B.bX(new B.k(n,-24),3.5,9),A.KV)
w=new B.ar(A.U,A.T,A.W,A.X,A.V)
w.r=a0.gp(a0)
a5.aq(v,w)}a2.lN(a5,"\u2212",D.eFv,A.ae,11)
a2.lN(a5,"+",D.eCk,A.aA,11)
a2.lN(a5,"12V",H.aOV,A.aD,11)}},
aH(d){return!0}}
C.nd.prototype={
C(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.a
A.d.a6(k)
A.d.a6(d.b)
w=B.S(x.N,x.Y)
for(v=this.c,u=v.length,t=0;t<v.length;v.length===u||(0,B.H)(v),++t){s=v[t].a
r=s[1]
q=s[2]
p=s[3]
o="p"+d.c++
n=new C.u7(o,r,q,p)
n.asW(o,r,q,p)
k.push(n)
J.i1(s[4],new C.cw_(n))
w.n(0,s[0],n)}for(k=this.d,v=k.length,t=0;t<k.length;k.length===v||(0,B.H)(k),++t){u=k[t].a
m=w.h(0,u[0])
l=w.h(0,u[2])
if(m!=null&&l!=null)d.amM(m,u[1],l,u[3])}}}
C.akT.prototype={
S(){var w=x.N
return new C.akU(B.cb(2000,1,1,0,0,0,0,0),A.J,A.aw,B.S(w,x.gl),B.aT(w),$,A.bC,0,B.a([],x.X),null,null)}}
C.akU.prototype={
ag_(d){var w=this,v=w.ch
if(v!=null)v.a5(0)
w.l(new C.bLj(w,d))
w.ch=B.cG(A.mg,new C.bLk(w))},
t(){var w=this.ch
if(w!=null)w.a5(0)
w=this.db
if(w!=null)w.a5(0)
this.bwJ()},
a1H(d,e){return this.ckL(d,e)},
b4a(d){return this.a1H(d,!1)},
ckL(d,e){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o
var $async$a1H=B.e(function(f,g){if(f===1)return B.f(g,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
r=d.at
q=e?A.nG:A.z9
p=d.b
w=3
return B.b(K.hmu(s,r,p,d.ax<3.2,q,$.qU().h(0,p).b),$async$a1H)
case 3:o=g
t.cy=!1
if(o!=null)d.at=o
case 1:return B.h(u,v)}})
return B.i($async$a1H,v)},
cxA(d){var w=this,v=new B.Y(Date.now(),0,!1),u=w.CW.bX(0,d.a,new C.bLl()),t=J.cL(u)
t.K(u,v)
t.bq(u,new C.bLm(v))
if(t.gI(u)>=4){t.a6(u)
t=w.db
if(t!=null)t.a5(0)
w.a34(d)
return}if(t.gI(u)===3){t=w.db
if(t!=null)t.a5(0)
w.db=B.cG(A.jh,new C.bLn(w,u,d))}},
a1n(d){return this.cj7(d)},
cj7(d){var w=0,v=B.j(x.H),u,t=this,s
var $async$a1n=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:if(t.cy||t.c==null){w=1
break}t.cy=!0
s=t.c
s.toString
w=3
return B.b(C.izz(s,d.b,A.h.R(A.h.F(t.a.c.d*0.12,1)*100)),$async$a1n)
case 3:t.cy=!1
case 1:return B.h(u,v)}})
return B.i($async$a1n,v)},
a34(d){return this.cv5(d)},
cv5(d){var w=0,v=B.j(x.H),u=this,t
var $async$a34=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(A.L,null,new C.bLh(u,d),t,!0,!0,!0,null,!1,!1,x.H),$async$a34)
case 2:return B.h(null,v)}})
return B.i($async$a34,v)},
a1(){this.a3()
this.biY()
this.mx()},
biY(){this.a.c.e=new C.bLD(this)},
mP(d){var w,v,u,t,s,r,q=this,p="tri",o="noise"
q.a.c.wg(0,d)
for(w=q.a.c.a,v=w.length,u=q.cx,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
r=D.mt.h(0,s.b)
if((r==null?null:r.b)!==D.B6)continue
if(s.fx>0&&!s.x){q.a.toString
if(!u.q(0,s.a)&&!q.cy){u.K(0,s.a)
q.a1H(s,!0)}}else u.U(0,s.a)}if((q.ax+=d)>0.16){q.ax=0
for(w=q.a.c.a,v=w.length,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
if(s.x)continue
switch(s.b){case"buzzer":u=s.fx
if(u>0.2)G.dI(520,"",110,0,0.16*u,"square")
break
case"motor":u=s.fx
if(u>0.08)G.dI(60+u*55,"",130,0,0.12,p)
break
case"heater":if(s.fx>0.2)u=A.d6.ag()<0.5
else u=!1
if(u)G.dI(2400,"",25,0,0.12*s.fx,o)
break
case"radio":if(s.fx>0){G.dI(900+A.d6.aL(800),"",90,0,0.1,o)
if(A.d6.ag()<0.35)G.dI(300+A.d6.aL(6)*70,"",150,0,0.12,p)}break
case"tv":if(s.fx>0)u=A.d6.ag()<0.4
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
case"kettle":if(s.fx>0)u=A.d6.ag()<0.5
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
q.l(new C.bLE())},
bb1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
for(w=this.a.c.a,v=w.length,u=d.a,t=d.b,s=null,r=24,q=0;q<w.length;w.length===v||(0,B.H)(w),++q){p=w[q]
for(o=p.b,n=0;n<2;++n){m=this.at
l=p.c
k=n===0?-1:1
j=D.mt.an(0,o)?(p.ch-1)*38:0
j=l*m.a+k*(42+j)-u
m=p.d*m.b-t
i=Math.sqrt(j*j+m*m)
if(i<r){s=new B.y(p,n)
r=i}}}return s},
b4Q(d){var w,v,u,t,s,r,q,p,o
for(w=this.a.c.a,v=B.U(w).k("df<1>"),w=new B.df(w,v),w=new B.bN(w,w.gI(0),v.k("bN<ak.E>")),u=d.a,v=v.k("ak.E"),t=d.b;w.A();){s=w.d
if(s==null)s=v.a(s)
r=s.c
q=this.at
p=s.d
o=D.mt.an(0,s.b)?s.ch:1
if(Math.abs(u-r*q.a)<36*o&&Math.abs(t-p*q.b)<26*o)return s}return null},
cKF(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
for(w=this.a.c.b,v=w.length,u=a2.a,t=a2.b,s=null,r=16,q=0;q<w.length;w.length===v||(0,B.H)(w),++q){p=w[q]
o=p.a
n=this.at
m=o.c
l=p.b===0?-1:1
k=D.mt.an(0,o.b)?(o.ch-1)*38:0
k=m*n.a+l*(42+k)
n=o.d*n.b
o=p.c
l=this.at
m=o.c
j=p.d===0?-1:1
i=D.mt.an(0,o.b)?(o.ch-1)*38:0
i=m*l.a+j*(42+i)
l=o.d*l.b
h=C.hLY(new B.k(k,n),new B.k(i,l),p)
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
afY(){this.a.toString
this.l(new C.bKJ())},
btn(d){var w,v,u,t,s,r,q,p=this,o=null,n=0
for(;;){if(!(n<6&&o==null))break
for(w=0.13+n*0.15,v=0;v<3;++v){u=D.dje[v]
if(!A.d.aS(p.a.c.a,new C.bLF(u,w))){o=new B.k(u,w)
break}}++n}t=p.a.c
s=o==null
r=s?Q.AW:o
s=s?Q.AW:o
q=t.alT(0,d,r.a,s.b)
s=p.a.d
if(s!=null)s.n(0,q.a,0)
p.d=q
p.x=null
G.dI(1200,"",50,0,0.3,"tri")
p.afY()},
C(d){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
w=B.a([],x.s)
for(v=0;v<76;++v)w.push(D.TY[v].a)
u=w.length
t=u>8
s=t?A.d.dj(w,0,A.n.ap(u+1,2)):w
r=t?A.d.fB(w,A.n.ap(w.length+1,2)):A.M
q=n.a.d
if(q!=null){w=B.a1(q).k("cv<1>")
w=B.A(new B.cv(q,w),w.k("L.E"))
u=w.length
v=0
for(;v<w.length;w.length===u||(0,B.H)(w),++v){p=w[v]
o=q.h(0,p)
q.n(0,p,Math.min(1,(o==null?1:o)+0.03))}}w=B.a([],x.p)
n.a.toString
w.push(n.b4F(s,!0))
n.a.toString
if(t)w.push(n.b4F(r,!0))
w.push(B.E(B.ch(new C.bLC(n,q)),1))
return B.x(w,A.m,null,A.e,A.j,0,A.p)},
b4F(d,e){var w,v,u,t,s,r,q,p=null,o=A.c.j(0.08),n=x.p,m=B.a([],n)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.H)(d),++v){u=d[v]
t=$.qU()
s=t.h(0,u).d.j(0.14)
r=new B.aL(14,14)
q=new B.az(t.h(0,u).d.j(0.5),1,A.r,-1)
m.push(B.ay(p,B.r(p,B.x(B.a([B.c(t.h(0,u).c,p,p,p,p,p,p,A.w2,p,p,p),B.c(t.h(0,u).b,p,1,A.a2,p,p,p,A.p7,p,p,p)],n),A.m,p,A.bb,A.j,0,A.p),A.f,p,p,new B.q(s,p,new B.bD(q,q,q,q),new B.bb(r,r,r,r),p,p,A.o),p,p,p,L.nH,p,p,p,62),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bKK(this,u),p,p,p,p,p,p,!1,A.a3))}return B.r(p,B.cj(m,p,p,A.hw,p,p,A.aK,!1),A.f,p,p,new B.q(L.Cp,p,new B.bD(A.a1,A.a1,new B.az(o,1,A.r,-1),A.a1),p,p,p,A.o),p,58,p,p,p,p,p,p)},
cn3(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=a2.b,a1=$.qU().h(0,a0)
a1.toString
w=a2.dy
v=a2.fr
u=new C.bL5(e,a1)
t=new C.bL4()
s=B.p(20)
r=a1.d
q=B.M(r.j(0.55),A.r,1.3)
p=B.a([new B.ad(0,A.I,r.j(0.18),A.cH,16)],x.V)
o=r.j(0.18)
n=B.p(10)
n=B.r(A.A,B.c(a1.c,d,d,d,d,d,d,A.w2,d,d,d),A.f,d,d,new B.q(o,d,d,n,d,d,A.o),d,34,d,d,d,d,d,34)
o=B.E(B.c(a1.b,d,1,A.a2,d,d,d,B.o(d,d,r,d,d,d,d,d,d,d,d,15,d,d,A.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
m=B.p(999)
l=B.M(A.aX,A.r,1)
k=x.p
m=B.a([B.B(B.a([n,A.aa,o,B.ay(d,B.r(d,B.c(e.f?"Less":"About",d,d,d,d,d,d,A.X2,d,d,d),A.f,d,d,new B.q(d,d,l,m,d,d,A.o),d,d,d,d,A.qW,d,d,d),A.y,!1,D.hLR,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.bKR(e),d,d,d,d,d,d,!1,A.a3),B.aK(d,d,d,d,D.c6g,d,d,d,new C.bKS(e,a2),d,d,d,d,"Remove part",A.cy),B.aK(d,d,d,d,Aq.Rm,d,d,d,new C.bKT(e),d,d,d,d,d,A.cy)],k),A.m,d,A.e,A.j,0,d,d)],k)
if(e.f)A.d.u(m,B.a([B.c(a1.e,d,d,d,d,d,d,A.Ly,d,d,d),A.cU,B.c("How it is made: "+a1.f,d,d,d,d,d,d,A_.aYJ,d,d,d)],k))
m.push(A.ak)
if(a2.x)m.push(D.h0K)
else m.push(new B.C(A.eO,B.B(B.a([t.$2(A.h.a7(Math.abs(a2.dy),2),"VOLTS"),A.b9,t.$2(A.h.a7(Math.abs(a2.fr)*1000,0),"MILLIAMPS"),A.b9,t.$2(A.h.a7(Math.abs(w*v),2),"WATTS")],k),A.m,d,A.e,A.j,0,d,d),d))
j=e.a.c.bgQ(a2)
if(j!=null){a1=(a2.x?A.aA:A.av).j(0.14)
w=B.p(10)
v=B.M((a2.x?A.aA:A.av).j(0.5),A.r,1)
m.push(new B.C(A.hh,B.r(d,B.c((a2.x?"Why it burnt out":"Why it is not working")+": "+j,d,d,d,d,d,d,D.fXL,d,d,d),A.f,d,d,new B.q(a1,d,v,w,d,d,A.o),d,d,d,d,A.ct,d,d,d),d))}if(C.hjW(a0)){a1=B.a([],k)
for(i=0;i<10;i=h){h=i+1
a1.push(new B.C(A.eO,new E.e_("CH "+h,a2.at===i,new C.bKX(e,a2,i),d,r,d),d))}a1=B.cf(B.B(a1,A.m,d,A.e,A.j,0,d,d),A.t,d,A.y,d,d,d,d,d,A.aK)
if(e.a.c.rQ(a2)){w=F.TN[A.n.F(a2.at,10)]
v=e.f?" Tap the TV 3 times quickly to open the big screen.":""
v="Showing: "+w.a+"."+v
w=v}else w="The TV is off. Give it power with the + dot towards the battery +."
a1=B.a([A.ak,a1,A.at,B.c(w,d,e.f?4:1,A.a2,d,d,d,P.hp,d,d,d)],k)
if(e.a.c.rQ(a2))a1.push(new E.fL(A.xd,"Open big screen",new C.bKY(e,a2),r,d))
A.d.u(m,a1)}if(D.mt.an(0,a0)&&!C.hjW(a0)){a1=B.a([A.ak],k)
if(e.f||!e.a.c.rQ(a2))a1.push(B.c(e.a.c.rQ(a2)?"Playing NGMY ads. Tap it 3 times quickly, or press the button, to open it and use its apps. Tap it 4 times to make it bigger.":"It is off. Too few volts and it stays dark, too many and it burns out. Bring big battery volts down with a step-down converter.",d,d,d,d,d,d,P.hp,d,d,d))
if(e.a.c.rQ(a2))a1.push(new E.fL(A.QZ,"Open the "+$.qU().h(0,a0).b,new C.bKZ(e,a2),r,d))
A.d.u(m,a1)}if(D.mt.an(0,a0))A.d.u(m,B.a([A.ak,new E.fL(Ax.Iy,"Make it bigger (or tap it 4 times)",new C.bL_(e,a2),r,d)],k))
e.a.toString
a1=a0==="buck"
if(a1||a0==="regulator"){w=A.h.a7(a2.db,1)
if(e.a.c.rQ(a2))v=a2.dx
else{e.a.toString
v=a0==="regulator"?5:a2.e}v=B.a([A.ak,B.c("Volts in: "+w+" V   \u2192   Volts out: "+A.h.a7(v,1)+" V",d,d,d,d,d,d,D.fRV,d,d,d)],k)
if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dDt[g]
w=f===A.h.b8(f)?A.h.R(f):f
a1.push(new E.e_(B.v(w)+" V out",a2.e===f,new C.bL0(e,a2,f),d,r,d))}v.push(new B.C(A.kT,B.bY(A.bE,a1,A.bp,d,0,6),d))}if(a0==="regulator")v.push(D.hfd)
A.d.u(m,v)}if(e.a.c.N3(a2)&&!a2.x){a1=A.h.a7(a2.cx,2)
w=A.h.a7(e.a.c.B1(a2),2)
v=e.a.c
o=v.apz(a2)?"   \u26a0 OVERLOADED":""
a1=B.c("Supplying "+a1+" A of the "+w+" A it can give"+o,d,d,d,d,d,d,B.o(d,d,v.apz(a2)?A.c7:A.em,d,d,d,d,d,d,d,d,12.5,d,d,A.F,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)
w=B.p(4)
o=A.h.D(a2.cx/e.a.c.B1(a2),0,1)
v=e.a.c.apz(a2)?A.aA:A.be
m.push(new B.C(A.hh,B.x(B.a([a1,A.cU,B.bB(w,B.kn(A.bB,d,d,5,d,o,new B.lp(v,x.c)),A.ap)],k),A.B,d,A.e,A.j,0,A.p),d))}a1=a0==="battery"
if(a1&&a2.e===1.5){w=a2.as
v=A.h.R(w*100)
if(w<=0.02)w="  (flat: charge it first with a solar panel, + to +, \u2212 to \u2212)"
else w=w>=0.99?"  (full)":"  (charging fills it up)"
m.push(new B.C(A.hh,B.c("Charge: "+v+"%"+w,d,d,d,d,d,d,D.fLu,d,d,d),d))}if(a1){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dr9[g]
w=f===1.5?"1.5 V (rechargeable)":B.v(f)+" V"
a1.push(new E.e_(w,a2.e===f,new C.bL1(e,a2,f),d,r,d))}m.push(B.bY(A.bE,a1,A.bp,d,0,6))}if(a0==="resistor"){a1=B.a([],k)
for(g=0;g<5;++g){f=D.dfZ[g]
w=f>=1000?"1 k\u03a9":""+A.n.R(f)+" \u03a9"
a1.push(new E.e_(w,a2.r===f,new C.bL2(e,a2,f),d,r,d))}m.push(B.bY(A.bE,a1,A.bp,d,0,6))}if(a0==="solar")m.push(u.$3("Sunlight",a2.f,new C.bL3(a2)))
if(a0==="turbine")m.push(u.$3("Wind",a2.f,new C.bKU(a2)))
if(a0==="pot")m.push(u.$3("Knob",a2.f,new C.bKV(a2)))
if(a0==="ldr")m.push(u.$3("Light",a2.f,new C.bKW(a2)))
if(a0==="crank")m.push(D.haH)
if(a0==="switch")m.push(B.c(a2.w?"Closed: the loop is joined up.":"Open: the loop is broken.",d,d,d,d,d,d,P.hp,d,d,d))
return B.r(d,new B.cV(D.baj,B.cf(B.x(m,A.B,d,A.e,A.O,0,A.p),A.t,d,A.y,d,d,d,d,d,A.ah),d),A.f,d,d,new B.q(F.ZJ,d,q,s,p,d,A.o),d,d,D.hKK,d,D.bH_,d,d,d)}}
C.beg.prototype={}
C.WW.prototype={
S(){return new C.aG_(C.hq6(),new B.cA(null,x.gJ),B.aT(x.S))}}
C.aG_.prototype={
a1(){this.a3()
$.aV.bu$.push(this)
this.afZ()},
afZ(){var w=0,v=B.j(x.H),u,t=this,s,r
var $async$afZ=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(C.fNd(),$async$afZ)
case 3:r=e
if(t.c==null){w=1
break}if(r!=null&&t.d.a.length===0){s=C.iyI(t.d,r)
if(s!=null){t.l(new C.e1s(t,s))
t.Q=r}}t.as=!0
case 1:return B.h(u,v)}})
return B.i($async$afZ,v)},
Gd(){var w,v=this
if(!v.as)return
w=C.iom(v.d,v.f,v.r)
if(w===v.Q)return
v.Q=w
C.bHQ(w)},
jI(d){if(d!==A.h_)this.Gd()},
t(){$.aV.ir(this)
this.Gd()
this.a4()},
cce(){var w,v,u,t,s,r,q=this,p=null
if(++q.w%15===0){w=q.d
v=w.a
u=B.U(v).k("X<1>")
t=new B.X(v,new C.e1B(q),u).gI(0)
s=new B.X(v,new C.e1C(),u).gI(0)
r=new B.X(v,w.gd_7(),u).gI(0)
if(t!==q.x||s!==q.y||r!==q.z)q.l(new C.e1D(q,t,s,r))}if(A.n.F(q.w,45)===0)q.Gd()
if(A.n.F(q.w,10)===0){w=q.f
$.ajY()
w=w>=11}else w=!0
if(w)return
w=q.r
if(!w.q(0,q.f)&&$.ajY()[q.f].c.$1(q.d)){w.K(0,q.f)
C.K1("bell",B.a([0,4,7,12],x.t),700,0.45)
q.l(new C.e1E())
q.Gd()
w=q.c
w.toString
w=B.Gl(w)
if(w!=null)w.T(B.b6(p,p,p,p,p,A.t,p,B.c("\u2705 Challenge done: "+$.ajY()[q.f].a+". Tap the flag for the next one.",p,p,p,p,p,p,p,p,p,p),p,A.lG,p,p,p,p,p,p,p,p,p,p))}},
aiO(){var w=0,v=B.j(x.H),u=this,t
var $async$aiO=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.cp(null,null,!0,null,new C.e1r(u),t,null,!0,!0,x.H),$async$aiO)
case 2:return B.h(null,v)}})
return B.i($async$aiO,v)},
b1Z(d,e,f,g,h){var w=null,v=f.j(0.12),u=B.p(12),t=B.M(f.j(0.45),A.r,1)
u=B.a([B.ao(w,B.r(w,B.W(d,f,w,w,w,18),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,34,w,w,w,w,w,34),w,w,4,w,2,w)],x.p)
if(h!=null)u.push(B.ao(w,h,w,w,w,-1,-3,w))
return B.ay(w,B.fG(new B.a6(40,38,new B.an(A.a0,w,A.ac,A.f,u,w),w),w,e,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a3)},
b1Y(d,e,f,g){return this.b1Z(d,e,f,g,null)},
atA(d,e,f,g){var w=null,v=f.j(0.1),u=B.p(10),t=B.M(f.j(0.4),A.r,1)
return B.E(B.ay(w,B.r(w,B.B(B.a([B.W(d,f,w,w,w,15),A.eh,new B.d0(1,A.c8,B.c(e,w,1,A.a2,w,w,w,B.o(w,w,f,w,w,w,w,w,w,w,w,12,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),A.m,w,A.bb,A.j,0,w,w),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,28,w,w,w,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,!1,A.a3),1)},
ah8(){var w=0,v=B.j(x.H),u=this,t
var $async$ah8=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.a8(t,!1).cg(B.ek(new C.e1n(u),!1,null,x.H)),$async$ah8)
case 2:t=u.e.gbm()
if(t!=null)t.biY()
if(u.c!=null)u.l(new C.e1o())
u.Gd()
return B.h(null,v)}})
return B.i($async$ah8,v)},
bK1(){var w,v,u,t,s=null,r=this.f
$.ajY()
if(r>=11)return s
w=this.r
v=w.q(0,r)
r=v?A.bn:A.aA
u=B.p(9)
t=B.M(L.Cp,A.r,1.5)
return B.r(s,B.at(B.c(v?"\u2713":""+(11-w.a),s,s,s,s,s,s,A.Bn,s,s,s),s,s,s),A.f,s,D.baa,new B.q(r,s,t,u,s,s,A.o),s,s,s,s,A.fu,s,s,s)},
ajT(){var w=0,v=B.j(x.H),u=this,t
var $async$ajT=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return B.b(B.bW(F.mW,null,new C.e1A(u),t,!0,!0,!0,A.jk,!1,!1,x.H),$async$ajT)
case 2:return B.h(null,v)}})
return B.i($async$ajT,v)},
ccf(d,e){var w,v,u,t,s=this,r=null,q=A.c.j(0.08),p=B.ay(r,B.r(r,D.c32,A.f,r,r,new B.q(A.c.j(0.07),r,r,r,r,r,A.a6),r,34,r,r,r,r,r,34),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.e1G(d),r,r,r,r,r,r,!1,A.a3),o=B.p(11)
o=B.r(r,D.bg_,A.f,r,r,new B.q(A.bu,r,B.M(A.aI.j(0.45),A.r,1),o,r,r,A.o),r,34,r,r,r,r,r,34)
w=s.d.a.length
if(w===0)w="Pick a part to start"
else{v=s.x
u=s.y
u=u>0?" \xb7 "+u+" burnt":""
t=s.z>0?" \xb7 \u26a0 overloaded":""
t=""+w+" parts \xb7 "+v+" working"+u+t
w=t}v=x.p
return B.r(r,B.x(B.a([B.B(B.a([p,A.aa,o,A.aa,B.E(B.x(B.a([D.hdg,B.c(w,r,1,A.a2,r,r,r,B.o(r,r,s.y>0||s.z>0?A.eY:A.hg,r,r,r,r,r,r,r,r,11.5,r,r,A.Q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],v),A.B,r,A.e,A.j,0,A.p),1),new C.aA1(s.gciT(),r),A.tY,s.b1Y(A.r3,"Construction Lab: real 3D wiring, plumbing and a house",A.cS,new C.e1H(s,d)),s.b1Z(A.mm,"Challenges",A.aW,s.gcAc(),s.bK1()),s.b1Y(A.Dv,"How to play",A.aI,new C.e1I(d,e))],v),A.m,r,A.e,A.j,0,r,r),A.ak,B.B(B.a([s.atA(A.nP,"Circuits",A.bj,s.gct2()),A.b9,s.atA(A.oI,"Repair",A.aW,new C.e1J(s)),A.b9,s.atA(I.xb,"Clear",A.c7,new C.e1K(s))],v),A.m,r,A.e,A.j,0,r,r)],v),A.m,r,A.e,A.O,0,A.p),A.f,r,r,new B.q(L.Cp,r,new B.bD(A.a1,A.a1,new B.az(q,1,A.r,-1),A.a1),r,r,r,A.o),r,r,r,r,D.bM5,r,r,r)},
C(d){var w=this,v=null
$.auo="tech"
return B.cd(v,A.c4,B.bo(!0,B.x(B.a([w.ccf(d,"Build real circuits.\n\n1. Tap a part in the tool rows at the top to put it on the board. Drag it around.\n2. Drag from a round dot on one part to a round dot on another to join them with a wire. A circuit only works when it makes a complete loop from the battery, through the parts, and back.\n3. Tap a part to read what it does and how it is made, and to change it (battery volts, sunlight, resistor size). Tap a switch to flip it, and a crank to spin it.\n\nThe maths is real: bulbs get brighter with more volts and burn out with too many, LEDs need a resistor, and moving dots on the wires show current flowing.\n\nEvery battery and solar panel can only give so many amps. Connect too many gadgets and a warning sign appears on it: the volts sag and gadgets switch off. Take some gadgets off, or use a bigger battery.\n\nYour board is saved by itself, so it is still there when you come back.\n\nThe AI button at the top is the AI Inventor: say what you want to make and watch it being built on your board. The flag button shows your challenges, with a number on it for how many are left.\n\nLots of tools: two rows above the board (swipe sideways to see them all). A phone burns out above 7 volts, so use a step-down converter (it brings big battery volts down) to run a phone and a TV from one battery. A diode lets electricity go one way only. Appliances, toys and machines each need the right volts. A TV needs 6+ volts and shows 10 NGMY channels, a remote and apps: tap it 3 times quickly for the big screen. A phone plays NGMY ads and has apps too. A 1.5 V battery starts flat and must be charged with a solar panel first. If something does not work, tap it: it tells you why (backwards, burnt, flat battery, overloaded, loop not finished...).\n\nOpen Ready-made circuits to see how a flashlight, radio, TV or solar lamp is wired."),B.E(C.hoW(w.d,w.e,w.gccd(),v),1)],x.p),A.m,v,A.e,A.j,0,A.p),!0,!1,A.af,!0,!0),v,!1,!1,v,v)}}
C.aA1.prototype={
S(){return new C.bck(null,null)}}
C.bck.prototype={
gazO(){var w,v=this,u=v.d
if(u===$){w=B.bt(null,A.Z,null,1,null,v)
w.dB(0)
v.d!==$&&B.bE()
v.d=w
u=w}return u},
t(){this.gazO().t()
this.by7()},
C(d){var w=null,v=this.a.c
return B.ay(w,B.fG(new B.a6(42,42,B.c9(this.gazO(),new C.cNu(this),w),w),w,"AI Inventor: say what you want to make",w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a3)}}
C.bcj.prototype={
a2(d,e){var w,v,u,t=null,s=e.ek(A.J),r=e.a*0.41,q=this.b*3.141592653589793,p=q*2,o=(Math.sin(p)+1)/2
$.T()
w=B.K()
w.r=A.b2.j(0.25+0.15*o).gp(0)
w.y=M.pB
d.O(s,r+2+o*2,w)
w=B.K()
w.sam(D.eOY.aE(0,B.c0(s,r)))
d.O(s,r,w)
v=B.K()
v.b=A.ab
v.c=2.2
v.sam(new B.he(A.A,0,6.283185307179586,A.x,D.d5D,t,new B.n0(p)).aE(0,B.c0(s,r)))
d.O(s,r,v)
p=new C.cNt(d)
p.$3(s.X(0,A.tN),8+o*1.5,1)
q*=4
p.$3(s.X(0,D.eDG),3.2,0.5+0.5*Math.sin(q))
p.$3(s.X(0,D.eG0),2.6,0.5+0.5*Math.cos(q))
u=B.h_(t,A.cK,t,t,t,D.fHY,A.a8,A.cf,t,A.e0,A.cg)
u.f1()
u.a2(d,s.X(0,new B.k(-u.b.c/2,5)))},
aH(d){return d.b!==this.b}}
C.aAm.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.aAn.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bwI()}}
C.aMB.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bAZ.prototype={}
C.h8.prototype={}
C.Kw.prototype={
a8(){return"ScreenStyle."+this.b}}
C.mr.prototype={}
C.WG.prototype={
S(){return new C.aFS(Q.AW,null,null)}}
C.aFS.prototype={
gabc(){var w,v=this,u=v.d
if(u===$){w=B.bt(null,A.oC,null,1,null,v)
w.cB(0)
v.d!==$&&B.bE()
v.d=w
u=w}return u},
gabT(){var w=D.mt.h(0,this.a.c)
return w==null?D.aV4:w},
t(){if(this.f){R.Dj(W.Lq)
R.bGm()}this.gabc().t()
this.bzR()},
gCk(){var w=this.gabc().y
w=w==null?null:A.n.ap(w.a,1000)
return(w==null?0:w)/1000},
OD(){var w,v=this,u=v.e
if(u==null)return null
w=F.im[u].e
if(w===-2)return null
if(w===-1)return A.n.F(v.y+A.h.bb(Math.max(0,v.gCk()-v.z)/10),14)
return w},
Ks(d){this.l(new C.dYO(this,d))},
b56(d){this.l(new C.dYP(this,d,14))},
aDB(d){var w=this.OD()
if(w==null)w=d>0?-1:0
return this.b56(w+d)},
cFc(d,e){if(e.a<=0||e.b<=0||this.OD()==null)return
this.l(new C.dYZ(this,d,e))},
ae0(){return this.c4F()},
c4F(){var w=0,v=B.j(x.H),u,t=this,s,r,q
var $async$ae0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:r={}
q=t.OD()
if(q==null){w=1
break}r.a=!1
s=t.c
s.toString
w=3
return B.b(B.bW(A.L,null,new C.dYN(r,q),s,!0,!0,!0,null,!1,!1,x.H),$async$ae0)
case 3:if(t.c!=null&&r.a)t.b56(q)
case 1:return B.h(u,v)}})
return B.i($async$ae0,v)},
cGG(){var w=this,v=!w.f
w.l(new C.dZ_(w,v))
if(v){R.Dj(W.aci)
R.hkM(w.gabT().b===D.xN)}else{R.Dj(W.Lq)
R.bGm()}},
cci(){var w,v=this
if(!v.f)return
B.jM()
v.l(new C.dZ0(v))
w=v.c.L(x.q).f
w.Dh()
if(v.r)w.T(F.aXb)},
aQo(d){return B.ch(new C.dYG(this,d))},
cms(d){var w,v=this,u=null,t=v.gCk(),s=t-v.w,r=s<1.4?new K.b03(v.x,s):u
if(F.im[d].e===-1){w=Math.max(0,t-v.z)
return new C.agE(d,w,r,A.n.F(v.y+A.h.bb(w/10),14),u)}return new C.agE(d,t,r,u,u)},
aZV(d){var w=null,v=A.c.j(0.92),u=d*0.42
return B.aI(!1,A.a4,!0,w,B.aM(!1,w,!0,new B.C(new B.R(u,0,u,0),B.B(B.a([B.W(A.ll,A.aD,w,w,w,d*0.6),new B.a6(d*0.18,w,w,w),B.c("Learn more",w,w,w,w,w,w,B.o(w,w,A.aD,w,w,w,w,w,w,w,w,d*0.48,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,w,w),w),A.nb,!0,w,w,w,w,D.hKM,w,w,w,w,w,w,this.gc4E(),w,w,w,w,w,w,w),A.f,v,0,w,w,A.nb,w,w,A.aj)},
b2_(d,e,f,g){var w=null,v=B.n1(w,A.ba,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aK(w,w,w,w,B.W(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
cch(d,e,f){return this.b2_(d,e,f,null)},
cuh(){var w=this,v=null,u=new C.dYX(),t=A.w.j(0.72),s=B.p(22),r=B.M(w.gabT().d.j(0.5),A.r,1),q=u.$3(D.bWx,"AD \u2212",new C.dYT(w)),p=u.$3(A.asX,"AD +",new C.dYU(w)),o=u.$5$color$on(A.kW,"HOME",new C.dYV(w),w.gabT().d,w.e==null),n=w.e
n=n!=null&&F.im[n].e===-1
return B.r(v,B.B(B.a([q,p,o,u.$5$color$on(A.zK,"ADS",new C.dYW(w),A.cc,n)],x.p),A.m,v,A.e,A.O,0,v,v),A.f,v,v,new B.q(t,v,r,s,v,v,A.o),v,v,D.hKT,v,A.HU,v,v,v)},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.gabT(),l=o.f,k=!l||!o.r
l=l?B.aH(d,A.e9,x.w).w.r.b+26:8
w=o.cch(A.cF,"Back to the board",new C.dZ1(d))
v=o.f
u=v?An.Io:A.xd
v=v?"Leave full screen":"Full screen"
v=o.b2_(u,v,o.gbbv(),D.hM2)
u=B.p(20)
t=o.e
s=m.a
r=x.p
q=new B.C(new B.R(8,l,8,0),B.B(B.a([w,A.aa,v,A.aa,B.E(new B.bJ(A.a9,n,n,B.r(n,B.c(t==null?s:s+" \xb7 "+F.im[t].a,n,1,A.a2,n,n,n,Ap.xV,n,n,n),A.f,n,n,new B.q(A.ba,n,n,u,n,n,A.o),n,n,n,n,A.mi,n,n,n),n),1)],r),A.m,n,A.e,A.j,0,n,n),n)
p=m.b===D.xN?o.bM9(m):o.cpK(m)
l=o.f
w=!l
v=l?o.gb20():n
if(l){l=B.at(p,n,n,n)
u=k?1:0
r=new B.an(A.a0,n,A.b_,A.t,B.a([l,B.ao(n,B.xF(new B.du(!k,q,n),A.b4,A.ih,u),n,n,0,0,0,n)],r),n)
l=r}else l=B.x(B.a([q,A.ak,o.cuh(),B.E(new B.C(A.cw,B.at(p,n,n,n),n),1)],r),A.m,n,A.e,A.j,0,A.p)
return B.cd(n,A2.a0j,B.bo(w,B.ay(A.c_,l,A.y,!1,n,v,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!1,A.a3),w,!1,A.af,w,w),n,!1,!1,n,n)},
ccg(d){var w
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
cpK(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.b,m=n===D.abg
switch(n.a){case 1:w=44
break
case 2:w=30
break
case 3:w=22
break
case 4:w=26
break
default:w=14
break}v=B.c9(p.gabc(),new C.dYS(p,w,d,m),o)
if(n===D.abh)v=new B.BV(D.bMK,v,o)
n=p.ccg(n)
u=p.f?A.hO:Au.a1G
t=m?4:5
s=d.c
r=B.ap(s,A.c,m?0.25:0.08)
r.toString
q=B.ap(s,A.w,0.5)
q.toString
q=B.a([r,s,q],x.O)
s=B.p(w)
r=B.a([new B.ad(0,A.I,d.d.j(0.28),A.J,36)],x.V)
return new B.h7(n,B.r(o,B.r(o,v,A.f,o,o,new B.q(A.w,o,o,B.p(w-3),o,o,A.o),o,o,o,o,A5.HV,o,o,o),A.f,o,o,new B.q(o,o,o,s,r,new B.ab(A.aC,A.aH,A.x,q,o,o),A.o),o,o,o,u,new B.R(t,t,t,t),o,o,o),o)},
baa(d){var w=Date.now(),v=A.n.D(this.a.d+A.h.bb(this.gCk()*0.4),0,100),u=d.b===D.abg,t=u?34:20,s=u?28:18
return new B.C(new B.R(t,12,s,2),B.ch(new C.dYY(new B.Y(w,0,!1),v)),null)},
axE(d,e,f){var w,v=null,u=d.d,t=B.ap(u,A.w,0.5)
t.toString
t=B.a([u,t],x.O)
u=B.p(e*0.26)
w=x.p
t=B.a([B.r(v,B.at(B.c(d.b,v,v,v,v,v,v,B.o(v,v,v,v,v,v,v,v,v,v,v,e*0.5,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,v,v),A.f,v,v,new B.q(v,v,v,u,D.dxX,new B.ab(A.aC,A.aH,A.x,t,v,v),A.o),v,e,v,v,v,v,v,e)],w)
if(f)A.d.u(t,B.a([A.at,B.c(d.a,v,1,A.a2,v,v,v,D.fOp,v,v,v)],w))
return B.ay(v,B.x(t,A.m,v,A.e,A.O,0,A.p),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dYL(this,d),v,v,v,v,v,v,!1,A.a3)},
c2v(d,e){return this.axE(d,e,!0)},
c2c(d){var w,v,u,t,s,r,q=this,p=null,o=d.b,n=o===D.aV5||o===D.B8,m=d.d,l=B.ap(m,A.w,0.55)
l.toString
m=B.ap(m,A.kj,0.5)
m.toString
m=B.a([l,A.dD,m],x.O)
l=q.baa(d)
w=n?190:138
v=B.p(24)
u=B.M(A.aX,A.r,1)
w=B.ay(p,B.r(p,B.bB(B.p(23),B.b4(p,p,p,new C.agE(0,q.gCk(),p,p,p),A.fY),A.ap),A.f,p,p,new B.q(p,p,u,v,p,p,A.o),p,w,p,A.ii,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.dYJ(q),p,p,p,p,p,p,!1,A.a3)
v=n?5:4
u=x.p
t=B.a([],u)
for(s=0;s<8;++s){r=F.im[s]
t.push(new B.cx(A.A,p,p,new B.dy(A.dr,A.A,A.f,q.c2v(r,n?58:54),p),p))}l=B.a([l,A.ak,w,A.ad,B.E(B.kY(0.92,t,v,8,p,12,A.uS,p,!1),1)],u)
if(o!==D.abh){o=A.c.j(0.16)
w=B.p(28)
l.push(B.r(p,B.ch(new C.dYK(q)),A.f,p,p,new B.q(o,p,p,w,p,p,A.o),p,p,p,D.bH8,H.apy,p,p,p))}return B.r(p,B.x(l,A.m,p,A.e,A.j,0,A.p),A.f,p,p,new B.q(p,p,p,p,p,new B.ab(A.aC,A.aH,A.x,m,p,p),A.o),p,p,p,p,p,p,p,p)},
bFu(d,e){var w=this,v=null,u=w.OD(),t=w.baa(d),s=B.E(w.aQo(e),1),r=x.p,q=B.a([B.bT(0,B.ay(v,B.r(v,B.at(B.c(F.im[e].a,v,v,v,v,v,v,A.LE,v,v,v),v,v,v),A.f,A.w,v,v,v,v,v,v,v,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dYD(w),v,v,v,v,v,v,!1,A.a3),0,0,0)],r)
if(u!=null)u=!w.f||!w.r
else u=!1
if(u)q.push(B.ao(8,w.aZV(22),v,v,v,10,8,v))
return B.r(v,B.x(B.a([t,s,new B.a6(v,38,new B.an(A.a0,v,A.ac,A.t,q,v),v)],r),A.m,v,A.e,A.j,0,A.p),A.f,A.w,v,v,v,v,v,v,v,v,v,v)},
aTp(d,e){return B.c9(this.gabc(),new C.dYI(this,e,d),null)},
bM9(d){var w,v,u,t=this,s=null,r=t.a.c,q=r==="carscreen"
if(t.f)return B.ug(t.aTp(d,q))
r=r==="imac"?26:8
w=d.c
v=B.ap(w,A.c,0.18)
v.toString
w=B.a([v,w],x.O)
v=B.p(q?26:14)
u=B.a([new B.ad(0,A.I,d.d.j(0.25),A.J,36)],x.V)
return new B.h7(1.5384615384615383,B.r(s,B.bB(B.p(q?20:8),t.aTp(d,q),A.ap),A.f,s,s,new B.q(s,s,s,v,u,new B.ab(A.aC,A.aH,A.x,w,s,s),A.o),s,s,s,A.aps,new B.R(8,8,8,r),s,s,s),s)}}
C.bz0.prototype={
a2(d,e){var w,v,u,t,s,r=e.a,q=e.b,p=0+r,o=0+q
$.T()
w=B.K()
v=this.c
u=B.ap(v,A.w,0.6)
u.toString
t=B.ap(v,A.kj,0.4)
t.toString
w.sam(new B.ab(A.aC,A.aH,A.x,B.a([u,A.dD,t],x.O),null,null).aE(0,new B.a0(0,0,p,o)))
d.aw(new B.a0(0,0,p,o),w)
for(p=this.b,o=p*0.4,p*=0.3,s=0;s<5;++s){w=Math.sin(o+s)
u=Math.sin(p+s*1.7)
t=new B.ar(A.U,A.T,A.W,A.X,A.V)
t.r=v.j(0.1).gp(0)
t.y=D.bMP
d.O(new B.k(r*(0.15+0.2*s+0.05*w),q*(0.3+0.3*u)),q*(0.2+0.04*s),t)}},
aH(d){return!0}}
C.agE.prototype={
a2(d,e){var w=this
return K.Mz(d,e,w.b,w.c,w.e,w.d)},
aH(d){return!0}}
C.aOj.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bxN.prototype={}
C.aaf.prototype={
C(d){var w=null
return B.cd(B.ff(w,w,w,!0,!0,D.ak9,w,1,!0,w,0,!1,w,!1,w,w,B.aK(w,w,w,w,I.aup,w,w,w,new C.coF(d),w,w,w,w,w,w),w,!0,w,w,w,w,w,D.hlX,w,w,w,1,w,!0),D.ak9,B.cj(B.a([D.eHx,B.ch(new C.coG())],x.p),w,w,D.bIe,w,w,A.ah,!1),w,!1,!1,w,w)}}
C.Yg.prototype={
S(){var w=B.a(["Pizza","Burgers","Tacos","Salad","Pasta","Sushi"],x.s)
return new C.aHt(w,new B.aw(A.az,$.aA()),$,A.bC,0,B.a([],x.X),null,null)}}
C.aHt.prototype={
a1(){this.a3()
this.mx()},
b8b(d){var w=this.d.length
return A.n.F(A.h.bb(A.h.F(A.h.F(-1.5707963267948966-d,6.283185307179586)+6.283185307179586,6.283185307179586)/(6.283185307179586/w)),w)},
mP(d){var w,v=this,u=v.r
if(Math.abs(u)<0.001)return
v.f=v.f+u*d
v.r=u*Math.exp(-d*0.9)
w=v.b8b(v.f)
if(w!==v.x){v.x=w
E.mK("bell",24+A.n.F(w,7),90,0.25)}if(Math.abs(v.r)<0.12){v.r=0
v.l(new C.eW1(v))
C.K1("bell",B.a([0,4,7,12],x.t),1100,0.55)}},
ce8(){if(this.d.length<2)return
this.l(new C.eVY(this))},
b2y(d){var w=this,v=A.a.i(w.e.a.a)
if(v.length===0||w.d.length>=12)return
w.l(new C.eVX(w,v))},
C(d){var w,v,u,t,s=this,r=null,q=s.gce7(),p=s.d,o=B.E(B.ay(r,B.b4(r,r,r,new C.bzc(p,s.f,r),A.fY),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a3),1),n=s.w
if(n.length===0)n=s.r===0?"Tap the wheel to spin":""
w=x.p
n=B.x(B.a([o,new B.a6(r,40,B.at(B.c(n,r,r,r,r,r,r,D.fWe,r,r,r),r,r,r),r)],w),A.m,r,A.e,A.j,0,A.p)
o=B.a([],w)
for(v=0;v<p.length;++v){u=D.aEe[A.n.F(v,8)].j(0.9)
t=new B.aL(20,20)
o.push(B.ay(r,B.r(r,B.c(p[v],r,r,r,r,r,r,D.fVr,r,r,r),A.f,r,r,new B.q(u,r,r,new B.bb(t,t,t,t),r,r,A.o),r,r,r,A.eO,A.hj,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,new C.eW_(s,v),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!1,A.a3))}p=A.c.j(0.07)
return E.lY(A.aW,A.fa,"Cannot decide? Let the wheel choose! Type your own options (what to eat, who goes first, which game) and add them. Tap the wheel or the Spin button. Press and hold an option to remove it.",n,"SPIN THE WHEEL",B.x(B.a([new E.fk(o,r,r),B.B(B.a([B.E(B.aQ(r,A.M,!1,r,!0,A.t,r,B.aS(),s.e,r,r,r,r,r,2,B.bC(r,new B.b8(4,B.p(14),A.a1),r,r,r,r,r,r,!0,r,r,r,r,r,r,p,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jn,"Add an option",r,r,r,r,r,!0,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r),A.y,!0,r,!0,r,!1,r,A.am,r,r,r,r,r,r,r,r,r,1,r,r,!1,"\u2022",r,r,r,new C.eW0(s),r,!1,r,r,!1,r,!0,r,A.ag,r,r,r,r,r,r,r,r,r,r,r,A.dp,!0,A.a8,r,A.as,r,r,r,r),1),A.aa,new E.fL(A.i4,"Add",s.gce5(s),A.c,r),A.b9,new E.fL(A.to,"Spin",q,A.be,r)],w),A.m,r,A.e,A.j,0,r,r)],w),A.m,r,A.e,A.O,0,A.p))}}
C.bzc.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.a,j=k/2,i=e.b,h=i/2+10,g=new B.k(j,h),f=Math.min(k,i)/2-24
i=f+8
k=$.T()
w=B.K()
w.r=D.bmo.gp(0)
d.O(g,i,w)
w=B.K()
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
o.r=D.aEe[A.n.F(r,8)].gp(0)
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
n=new B.j0(new B.eT(p,l,l,A.d3,l,l,l,l,l,l,D.fIJ),A.a8,A.cf,new B.kd(1),l,l,l,l,A.cg,l,A.cK)
n.f1()
p=n.b
o=p.c
p=p.a.c
n.a2(d,new B.k(f-o-16,-p.gb2(p)/2))
i.restore()}i=B.K()
i.r=D.ajK.gp(0)
d.O(g,20,i)
i=B.K()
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
h=B.K()
h.r=A.c.gp(0)
d.ae(m,h)
h=B.K()
h.b=A.ab
h.c=2
h.r=A.ba.gp(0)
d.ae(m,h)},
aH(d){return!0}}
C.X2.prototype={
S(){return new C.bna($,A.bC,0,B.a([],x.X),null,null)}}
C.bna.prototype={
a1(){this.a3()
this.mx()},
mP(d){var w=this
if(!w.f)return
if((w.e-=d)<=0){w.e=0
w.f=!1;++w.r
C.K1("bell",B.a([0,4,7,12],x.t),1500,0.6)
w.Vh(900,new C.e5a())}w.l(new C.e5b())},
b2A(d){return this.l(new C.e55(this,d))},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=m===0?0:o.e/(m*60)
m=o.e
w=A.a.b4(A.n.v(A.h.ap(m,60)),2,"0")
v=A.a.b4(A.n.v(A.n.F(A.h.cA(m),60)),2,"0")
m=B.b4(n,n,n,new C.btT(l,A.c7,n),A.aWC)
u=B.c(w+":"+v,n,n,n,n,n,n,D.fNo,n,n,n)
if(o.f)t="Stay focused"
else t=o.e===0?"Time for a break!":"Ready"
s=x.p
t=B.at(new B.a6(280,280,new B.an(A.A,n,A.ac,A.t,B.a([m,B.x(B.a([u,B.c(t,n,n,n,n,n,n,D.fMh,n,n,n),A.at,B.c("Sessions done: "+o.r,n,n,n,n,n,n,A.vY,n,n,n)],s),A.m,n,A.e,A.O,0,A.p)],s),n),n),n,n,n)
u=B.a([],s)
for(r=0;r<6;++r){q=D.dur[r]
u.push(new E.e_(""+q+" min",o.d===q,new C.e57(o,q),n,A.c7,n))}m=o.f
p=m?Aa.vb:A.fP
m=m?"Pause":"Start"
return E.lY(A.c7,A.fa,"Work in short bursts, then rest. Pick a time, press Start, and put your phone down until it chimes. The classic is 25 minutes of work, then a 5 minute break. Great for homework, chores and studying.",t,"FOCUS TIMER",B.x(B.a([new E.fk(u,n,n),new E.fk(B.a([new E.fL(p,m,new C.e58(o),A.be,n),new E.fL(A.nS,"Reset",new C.e59(o),A.c,n)],s),n,n)],s),A.m,n,A.e,A.O,0,A.p))}}
C.btT.prototype={
a2(d,e){var w,v,u,t,s=e.ek(A.J),r=e.a/2-14
$.T()
w=B.K()
w.b=A.ab
w.c=16
w.r=A.c.j(0.08).gp(0)
d.O(s,r,w)
w=B.c0(s,r)
v=B.K()
v.b=A.ab
v.c=16
v.d=A.bF
u=this.c
t=B.ap(u,A.c,0.4)
t.toString
v.sam(new B.he(A.A,-1.5707963267948966,4.71238898038469,A.x,B.a([u,t,u],x.O),null,null).aE(0,B.c0(s,r)))
d.cT(w,-1.5707963267948966,6.283185307179586*this.b,!1,v)},
aH(d){return d.b!==this.b}}
C.We.prototype={
S(){return new C.bmK($,A.bC,0,B.a([],x.X),null,null)}}
C.bmK.prototype={
a1(){this.a3()
this.mx()},
mP(d){var w,v,u,t,s,r,q,p=this
if(!p.e)return
p.f+=d
w=D.UB.h(0,p.d)
w.toString
v=A.d.eK(w,new C.dQ7())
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
E.mK("flute",D.ceT[t]+5,1400,0.35)}p.l(new C.dQ8())},
gceb(){var w,v,u,t,s,r,q,p
if(!this.e)return new B.Ll("Press Start",0.5)
w=D.UB.h(0,this.d)
w.toString
v=A.d.eK(w,new C.dQ2())
u=A.h.F(this.f,v)
for(t=0,s=0;s<4;++s,t=q){r=w[s]
q=t+r
if(u<q){p=(u-t)/r
switch(s){case 0:return new B.Ll("Breathe in",0.5+0.5*A.dO.aA(0,p))
case 1:return new B.Ll("Hold",1)
case 2:return new B.Ll("Breathe out",1-0.5*A.dO.aA(0,p))
default:return new B.Ll("Hold",0.5)}}}return new B.Ll("",0.5)},
C(d){var w,v,u,t,s,r=this,q=null,p=r.gceb(),o=x.p,n=B.a([],o)
for(w=280*p.b,v=x.V,u=3;u>=0;--u){t=w*(1-u*0.12)
s=A.f6.j(0.12+(3-u)*0.05)
n.push(B.r(q,q,A.f,q,q,new B.q(s,q,q,q,u===0?B.a([new B.ad(0,A.I,A.f6.j(0.35),A.J,40)],v):q,q,A.a6),q,t,q,q,q,q,q,t))}n.push(B.c(p.a,q,q,q,q,q,q,A.ry,q,q,q))
n.push(B.ao(0,B.c("Breaths: "+r.w,q,q,q,q,q,q,A.jn,q,q,q),q,q,q,q,q,q))
n=B.at(new B.a6(300,340,new B.an(A.A,q,A.ac,A.t,n,q),q),q,q,q)
o=B.a([],o)
for(w=J.aJ(D.UB.geC(D.UB));w.A();){v=w.gN(w)
o.push(new E.e_(v,r.d===v,new C.dQ5(r,v),q,A.f6,q))}w=r.e
v=w?A.vf:A.fP
w=w?"Stop":"Start"
o.push(new E.fL(v,w,new C.dQ6(r),A.be,q))
return E.lY(A.f6,A.fa,"Slow breathing helps you feel calm. Follow the circle: breathe in as it grows, hold, and breathe out as it shrinks. Calm is a gentle rhythm, Box is used by athletes, and Sleep (4-7-8) helps you wind down at night.",n,"BREATHE",new E.fk(o,q,q))}}
C.aKZ.prototype={}
C.WV.prototype={
S(){return new C.bn1(new B.cA(null,x.A),B.a([],x.au),A.aD,A.c)}}
C.bn1.prototype={
C(d){var w,v,u,t=this,s=null,r=x.p,q=B.a([B.aK(s,s,s,s,I.oN,s,s,s,new C.e0X(t,d),s,s,s,s,"Share",s)],r),p=B.bB(B.p(18),new B.dS(B.ay(s,B.b4(s,s,s,new C.bp1(t.e,t.x,s),A.fY),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.e0Y(t),new C.e0Z(t),s,s,s,s,s,s,s,s,s,new C.e1_(t),s,s,s,s,!1,A.a3),t.d),A.ap),o=B.a([],r)
for(w=0;w<9;++w){v=D.d7s[w]
u=!t.w&&t.f.B(0,v)
o.push(new E.Gt(v,u,new C.e10(t,v),!1,s))}u=t.r
return E.lY(A.bG,q,"Draw with your finger. Pick a colour and a brush size, use the eraser to rub out, undo your last line, or clear the page. Press the share button to save or send your picture. Change the paper colour with the paper button.",new B.C(A.bX,p,s),"DRAW PAD",B.x(B.a([new E.fk(o,s,s),E.j7(A.bG,""+A.h.R(u),"Brush",30,2,new C.e11(t),u),new E.fk(B.a([new E.e_("Eraser",t.w,new C.e12(t),A.zL,A.bG,s),new E.fL(A.pO,"Undo",new C.e13(t),A.c,s),new E.fL(A.ey,"Clear",new C.e14(t),A.c,s),new E.fL(A.QL,"Paper",new C.e15(t),A.c,s)],r),s,s)],r),A.m,s,A.e,A.O,0,A.p))}}
C.bp1.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k
$.T()
w=B.K()
w.r=this.c.gp(0)
d.aw(new B.a0(0,0,0+e.a,0+e.b),w)
for(w=this.b,v=w.length,u=x.v,t=0;t<w.length;w.length===v||(0,B.H)(w),++t){s=w[t]
r=$.T()
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
p=s.a
q.r=p.gp(p)
o=s.b
q.c=o
q.d=A.bF
q.e=A.dM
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
k=new B.ct(o,r,(o+k.a)/2,(r+k.b)/2)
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
C.XE.prototype={
S(){var w=x.S
return new C.aGJ(B.aT(w),B.aT(w))}}
C.aGJ.prototype={
a1(){this.a3()
this.av0()},
av0(){var w,v,u=this,t=x.N,s=B.bA(D.dAf,!0,t)
A.d.Ei(s)
w=x.S
v=B.U(s).c
t=B.A(B.cF(s,0,B.ds(u.d,"count",w),v),t)
A.d.u(t,B.cF(s,0,B.ds(u.d,"count",w),v))
A.d.Ei(t)
u.e=t
u.f.a6(0)
u.r.a6(0)
u.w=0
u.x=!1},
ce6(d){var w,v,u,t,s=this
if(s.x||s.f.q(0,d)||s.r.q(0,d))return
E.mK("bell",12+A.n.F(d,9),150,0.35)
s.l(new C.epE(s,d))
w=s.f
if(w.a===2){++s.w
v=w.gH(0)
u=w.gak(0)
w=s.e
w===$&&B.d()
t=x.H
if(w[v]===w[u])B.bO(A.nD,new C.epF(s,v,u),t)
else{s.x=!0
B.bO(Ag.CL,new C.epG(s),t)}}},
C(d){var w,v,u,t,s,r=this,q=null,p=r.r.a,o=r.e
o===$&&B.d()
w=p===o.length
o=r.d
v=o<=6?3:4
u=B.c("Moves: "+r.w,q,q,q,q,q,q,A.X7,q,q,q)
p=w?"You did it! \ud83c\udf89":"Pairs: "+A.n.ap(p,2)+" / "+o
o=x.p
p=B.x(B.a([new B.C(A.zg,B.B(B.a([u,B.c(p,q,q,q,q,q,q,B.o(q,q,w?A.aW:A.ae,q,q,q,q,q,q,q,q,q,q,q,A.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],o),A.m,q,A.iE,A.j,0,q,q),q),B.E(B.jh(!0,q,q,A.y,new B.is(v,8,8,1,q),new C.epK(r),r.e.length,A.bg,q,A.ah,!1),1)],o),A.m,q,A.e,A.j,0,A.p)
o=B.a([],o)
for(t=0;t<3;++t){s=D.d9e[t]
o.push(new E.e_(s.b,r.d===s.a,new C.epL(r,s),q,A.aI,q))}o.push(new E.fL(I.asW,"New game",new C.epM(r),A.be,q))
return E.lY(A.aI,A.fa,"Turn over two cards at a time and find the pairs. If they match they stay up. Try to finish in as few moves as you can. Choose Easy, Medium or Hard for more cards.",p,"MEMORY MATCH",new E.fk(o,q,q))}}
C.XQ.prototype={
S(){return new C.aH6(B.a([],x.t))}}
C.aH6.prototype={
cea(d){A.d.a6(this.d)
this.w=!0
this.b2z()},
b2z(){this.d.push(A.d6.aL(4))
this.e=0
this.a0G()},
a0G(){var w=0,v=B.j(x.H),u,t=this,s,r,q,p,o,n
var $async$a0G=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:t.l(new C.eCM(t))
s=x.H
w=3
return B.b(B.bO(A.mf,null,s),$async$a0G)
case 3:r=t.d,q=B.bA(r,!0,x.S),p=q.length,o=0
case 4:if(!(o<p)){w=6
break}n=q[o]
if(t.c==null){w=1
break}t.aWi(n)
w=7
return B.b(B.bO(new B.bh(1000*Math.max(280,600-r.length*18)),null,s),$async$a0G)
case 7:case 5:++o
w=4
break
case 6:if(t.c==null){w=1
break}t.l(new C.eCN(t))
case 1:return B.h(u,v)}})
return B.i($async$a0G,v)},
aWi(d){this.l(new C.eCK(this,d))
E.mK("marimba",D.ceS[d]+5,450,0.55)
B.bO(A.Pa,new C.eCL(this),x.H)},
cec(d){var w,v,u=this
if(!u.w||u.r)return
u.aWi(d)
w=u.d
v=u.e
if(w[v]!==d){G.dI(90,"",600,0,0.5,"saw")
u.l(new C.eCO(u))
return}++v
u.e=v
if(v===w.length){u.l(new C.eCP(u))
B.bO(A.hN,new C.eCQ(u),x.H)}},
C(d){var w,v,u,t,s,r,q=this,p=null,o=B.c("Best: "+q.x,p,p,p,p,p,p,O.aZd,p,p,p),n=B.c(q.y,p,p,p,p,p,p,D.fWD,A.K,p,p),m=x.p,l=B.a([],m)
for(w=x.V,v=0;v<4;++v){u=D.aD4[v]
u=u.j(q.f===v?1:0.35)
t=new B.aL(28,28)
s=q.f===v?B.a([new B.ad(0,A.I,D.aD4[v].j(0.8),A.J,30)],w):p
r=new B.az(A.c.j(q.f===v?0.9:0.15),2,A.r,-1)
l.push(B.ay(p,B.db(p,p,p,p,A.b4,new B.q(u,p,new B.bD(r,r,r,r),new B.bb(t,t,t,t),s,p,A.o),A.jX,p,p,p,p,p,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.eCR(q,v),p,p,p,p,p,p,!1,A.a3))}o=B.at(new B.C(A.ag,B.x(B.a([o,A.ak,n,A.du,new B.h7(1,B.kY(1,l,2,12,p,12,p,A.eg,!1),p)],m),A.m,p,A.bb,A.j,0,A.p),p),p,p,p)
n=q.w?"Restart":"Start"
return E.lY(A.bv,A.fa,"Watch the colours light up and listen to the notes. Then repeat the pattern by tapping the same colours in the same order. Each round adds one more. How long can you go?",o,"SIMON SOUNDS",new E.fk(B.a([new E.fL(A.fP,n,q.gce9(q),A.be,p)],m),p,p))}}
C.Y7.prototype={
S(){return new C.bof(new B.aw(A.az,$.aA()))}}
C.bof.prototype={
ayA(d){return B.oa(A.h.a7(d,2),B.ag("(\\d)(?=(\\d{3})+\\.)",!0,!1,!1,!1),new C.eRo(),null)},
C(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.d,k=l.a.a,j=B.cJ(B.aE(k,",","."))
if(j==null)j=0
w=j*n.e/100
v=j+w
u=v/n.f
if(n.r){u=Math.ceil(u)
v=u*n.f}t=new C.eRx()
l=B.aQ(m,A.M,!1,m,!0,A.t,m,B.aS(),l,m,m,m,m,m,2,B.bC(m,m,m,m,m,m,m,m,!0,new B.b8(4,B.p(16),Ab.ys),m,m,m,m,m,m,m,m,m,m,m,new B.b8(4,B.p(16),D.b8N),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.ne,"Bill amount",!0,!0,!1,m,m,m,m,D.fTY,"$ ",m,m,m,m,m,m,m,m),A.y,!0,m,!0,m,!1,m,A.am,m,m,m,m,m,A.eK,m,m,m,1,m,m,!1,"\u2022",m,new C.eRt(n),m,m,m,!1,m,m,!1,m,!0,m,A.ag,m,m,m,m,m,m,m,m,m,m,m,A.aYa,!0,A.a8,m,A.as,m,m,m,m)
k=A.be.j(0.1)
s=B.p(20)
r=B.M(A.be.j(0.35),A.r,1)
q=x.p
s=B.cj(B.a([l,A.bI,B.r(m,B.x(B.a([t.$2("Tip ("+A.h.R(n.e)+"%)","$"+n.ayA(w)),t.$2("Total","$"+n.ayA(v)),A8.P7,t.$3$big("Each of "+n.f+" pays","$"+n.ayA(u),!0)],q),A.m,m,A.e,A.j,0,A.p),A.f,m,m,new B.q(k,m,r,s,m,m,A.o),m,m,m,m,A.bR,m,m,m)],q),m,m,A.f8,m,m,A.ah,!1)
r=B.a([],q)
for(p=0;p<7;++p){o=D.cTC[p]
r.push(new E.e_(""+o+"%",A.h.R(n.e)===o,new C.eRu(n,o),m,A.be,m))}l=n.f
return E.lY(A.be,A.fa,"Type the bill, choose a tip and how many people are sharing. You see the tip, the total and what each person pays. Turn on Round up to make the share a whole number.",s,"TIP & SPLIT",B.x(B.a([new E.fk(r,"TIP",m),E.j7(A.aI,""+l,"People",20,1,new C.eRv(n),l),new E.fk(B.a([new E.e_("Round up",n.r,new C.eRw(n),m,A.aW,m)],q),m,m)],q),A.m,m,A.e,A.O,0,A.p))}}
C.XD.prototype={
S(){var w=B.a([3,5],x.t)
return new C.bnJ(w,A.d6,$,A.bC,0,B.a([],x.X),null,null)}}
C.bnJ.prototype={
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
E.Y9("snare",0,0.5)}u.l(new C.eoj())}t=u.y
if(t>0){t-=d
u.y=t
u.x=u.x+d*14
if(t<=0){t=u.at.ht()
u.w=t
u.x=t?0:3.141592653589793
E.mK("bell",24,400,0.5)}u.l(new C.eok())}},
C(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.d
if(m==="dice"){m=B.a([],x.p)
for(w=0;w<o.e;++w){v=o.f
v=v.length>w?v[w]:1
m.push(new C.bgD(v,o.r>0,n))}u=B.ay(n,B.at(B.bY(A.hr,m,A.bp,n,18,18),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.eoc(o),n,n,n,n,n,n,!1,A.a3)}else if(m==="coin"){t=A.h.D(Math.abs(Math.cos(o.x)),0.05,1)
m=Math.cos(o.x)
v=B.M(A.df,A.r,6)
s=B.a([new B.ad(0,A.I,A.aW.j(0.4),A.J,30)],x.V)
u=B.ay(n,B.at(B.e0(A.A,B.r(A.A,B.c(m>=0?"HEADS":"TAILS",n,n,n,n,n,n,D.fTa,n,n,n),A.f,n,n,new B.q(n,n,v,n,s,D.eP1,A.a6),n,190,n,n,n,n,n,190),n,n,t),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.eod(o),n,n,n,n,n,n,!1,A.a3)}else{m=o.as
u=B.ay(n,B.at(B.x(B.a([B.c(m===0?"?":""+m,n,n,n,n,n,n,D.fId,n,n,n),B.c("between "+o.z+" and "+o.Q,n,n,n,n,n,n,A.jn,n,n,n)],x.p),A.m,n,A.e,A.O,0,A.p),n,n,n),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.eoe(o),n,n,n,n,n,n,!1,A.a3)}m=x.p
v=B.a([],m)
for(r=0;r<3;++r){q=D.dro[r]
v.push(new E.e_(q.b,o.d===q.a,new C.eof(o,q),q.c,A.bj,n))}v=B.a([new E.fk(v,n,n)],m)
if(o.d==="dice"){s=o.e
v.push(E.j7(A.bj,""+s,"Dice",4,1,new C.eog(o),s))}if(o.d==="num"){s=o.z
s=E.j7(A.bj,""+s,"From",100,1,new C.eoh(o),s)
p=o.Q
A.d.u(v,B.a([s,E.j7(A.bj,""+p,"To",1000,2,new C.eoi(o),p)],m))}return E.lY(A.bj,A.fa,"Tap the screen to roll dice, flip a coin, or pick a random number. Perfect for board games, deciding who goes first, or settling an argument fairly.",u,"LUCKY POCKET",B.x(v,A.m,n,A.e,A.O,0,A.p))}}
C.bgD.prototype={
C(d){var w,v,u,t,s,r,q,p=null
if(this.d)w=(A.d6.ag()-0.5)*0.6
else w=0
v=B.p(22)
u=B.a([new B.ad(0,A.I,A.w.j(0.4),A.cH,14)],x.V)
t=B.a([],x.p)
for(s=D.dNp.h(0,A.n.D(this.c,1,6)),r=s.length,q=0;q<r;++q)t.push(new B.bJ(s[q],p,p,B.r(p,p,A.f,p,p,A.Ze,p,18,p,p,p,p,p,18),p))
return B.eU(A.A,w,B.r(p,new B.an(A.a0,p,A.ac,A.t,t,p),A.f,p,p,new B.q(A.c,p,p,v,u,p,A.o),p,100,p,p,A.bH,p,p,100),p)}}
C.aO5.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bAV.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bzD()}}
C.aOp.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bB0.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bzX()}}
C.aON.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bB7.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bAl()}}
C.aPe.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aZ(){this.ba()
this.b9()
this.bF()}}
C.bBh.prototype={
t(){var w,v,u
for(w=this.hl$,v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].a5(0)
w=this.hk$
w===$&&B.d()
w.t()
this.bAN()}}
var z=a.updateTypes(["O(u7)","~()","O(a6u)","ax<~>()","O(Dx)","G(u7,G)","F(F,u7)","O(Dt)","O(a0i)","O(adq)","O(a5n)","O(o1)","Y8()","Wd()","aaf()","XK()","XY()","XL()","O(nd)","Wk()","agY(a_,G)","afM(a_,G)","~(a7<@,@>)","G(Dt,Dt)","n(el)","O(agL)","O(a2x)","O(DI)","O(adW)","O(afQ)","O(adE)","G(G,rw)","G(G,Dx)","n(rw)","~(rw,af<n>,G)","rw?(Dx)","XD()","w(n,a2l)","O(ach)","~(Bm)","Yb()","~(xO,n,k,u,F)","~(n,u7)","WW()","Xq(a_)","OO(a_)","WG(a_,bw<F>,bw<F>)","Jg(a_)","Yg()","X2()","We()","WV()","XE()","XQ()","Y7()","O(rw)"])
C.fNB.prototype={
$1(d){return d.a==="Hand-crank light"},
$S:z+18}
C.fBn.prototype={
$1(d){return"- "+d.a+": "+d.b+". "+A.d.gH(d.e.split(". "))+"."},
$S:z+24}
C.fJB.prototype={
$1(d){var w
if(!this.a.N3(d))w=Math.abs(d.fr)>0.002||d.fx>0.05
else w=!1
return w},
$S:z+0}
C.fJC.prototype={
$1(d){return d.x},
$S:z+0}
C.fNy.prototype={
$1(d){return d.b===this.a.a},
$S:z+0}
C.fNz.prototype={
$1(d){var w
if(!this.a.N3(d))w=d.fx>0.05||Math.abs(d.fr)>0.002
else w=!1
return w},
$S:z+0}
C.fNA.prototype={
$2(d,e){var w=Math.abs(e.fr)
return w>d?w:d},
$S:z+6}
C.eks.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.ekt.prototype={
$0(){var w=this.a
w.ax=!1
w.ay.push(new B.y(this.b,this.c))},
$S:0}
C.eku.prototype={
$1(d){var w=this.a.ch,v=w.f
if(v.length!==0){v=A.d.gd1(v).Q
v.toString
w.lR(v,A.e6,A.ih)}},
$S:7}
C.ekF.prototype={
$0(){var w=this.a
w.x=!0
w.w=null
A.d.a6(w.ay)
w.at=!1
w.Q="Thinking about how to build it\u2026"},
$S:0}
C.ekG.prototype={
$0(){var w,v=this.b
v.x=!1
w=this.a
v.w=w.a
v.Q=w.b
v.at=!0},
$S:0}
C.ekB.prototype={
$0(){var w=this.a
w.y=!0
w.z=0},
$S:0}
C.ekz.prototype={
$2(d,e){var w=this.a
w.r.push(B.cG(B.dG(0,0,0,d,0,0),new C.ekA(w,this.b,e)))},
$S:1908}
C.ekA.prototype={
$0(){var w=this.a
if(w.c==null||this.b!==w.as)return
this.c.$0()},
$S:0}
C.ekC.prototype={
$0(){var w=this,v=w.b,u=w.c.a,t=v.gXG().alT(0,u[1],u[2],u[3])
u[4].bM(0,new C.ekx(t))
v.e.n(0,t.a,0)
w.d.n(0,u[0],t)
G.dI(700+w.e*120,"",80,0,0.25,"square")
v.l(new C.eky(w.a,v,w.f,w.r))},
$S:0}
C.ekx.prototype={
$2(d,e){var w=this
switch(d){case"volts":w.a.e=e
break
case"level":w.a.f=e
break
case"ohms":w.a.r=e
break
case"on":w.a.w=e>0
break}},
$S:202}
C.eky.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.ekD.prototype={
$0(){var w=this,v=w.c,u=w.d.a,t=v.h(0,u[0]),s=v.h(0,u[2])
if(t!=null&&s!=null)w.b.gXG().amM(t,u[1],s,u[3])
G.dI(1500,"",45,0,0.25,"tri")
v=w.b
v.l(new C.ekw(w.a,v,w.e,w.f))},
$S:0}
C.ekw.prototype={
$0(){var w=this,v=w.d.c
return w.b.z=A.n.D(A.h.bb(++w.a.a/w.c*v.length),0,v.length)},
$S:0}
C.ekE.prototype={
$0(){G.dI(300,"",360,-1.2,0.3,"square")
var w=this.a
w.l(new C.ekv(w,this.b))},
$S:0}
C.ekv.prototype={
$0(){var w=this.a
w.y=!1
w.z=this.b.c.length},
$S:0}
C.ekJ.prototype={
$0(){var w=this.a
return w.l(new C.ekI(w))},
$S:0}
C.ekI.prototype={
$0(){return this.a.at=!0},
$S:0}
C.ekK.prototype={
$0(){var w=this.a
return w.l(new C.ekH(w))},
$S:0}
C.ekH.prototype={
$0(){return this.a.at=!1},
$S:0}
C.ekL.prototype={
$0(){var w=this.a
w.f.sb7(0,this.b)
w.QA()},
$S:0}
C.ekM.prototype={
$0(){return this.a.ZH(this.b)},
$S:0}
C.ekN.prototype={
$1(d){var w=this.a
return w.at&&this.b!=null?w.QA():w.aZf()},
$S:2}
C.ekO.prototype={
$0(){var w=this.a
return w.at&&this.b!=null?w.QA():w.aZf()},
$S:0}
C.ewS.prototype={
$2(d,e){return d+e},
$S:1909}
C.exb.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.exa(w,d))},
$S:648}
C.exa.prototype={
$0(){var w=B.aU(J.t(this.b,"unlocked"))
w=w==null?null:A.h.M(w)
if(w==null)w=0
return this.a.e=w},
$S:0}
C.exc.prototype={
$0(){},
$S:0}
C.exd.prototype={
$0(){},
$S:0}
C.ewU.prototype={
$0(){return this.a.l(new C.ewT(this.b,this.c))},
$S:0}
C.ewT.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.ewJ.prototype={
$1(d){return this.a.cx===d},
$S:27}
C.ewK.prototype={
$1(d){return this.a.cx=d},
$S:29}
C.ewL.prototype={
$1(d){return this.a.cy===d},
$S:27}
C.ewM.prototype={
$1(d){return this.a.cy=d},
$S:29}
C.ewN.prototype={
$1(d){return this.a.db===d},
$S:27}
C.ewO.prototype={
$1(d){return this.a.db=d},
$S:29}
C.ewP.prototype={
$1(d){return this.a.dx.q(0,d)},
$S:27}
C.ewQ.prototype={
$1(d){var w=this.a.dx
return w.q(0,d)?w.U(0,d):w.K(0,d)},
$S:29}
C.ewR.prototype={
$0(){var w=this.a
return w.l(w.gaz9())},
$S:0}
C.ewH.prototype={
$1(d){return this.a.$1(!0)},
$S:68}
C.ewI.prototype={
$1(d){return this.a.$1(!1)},
$S:114}
C.ewG.prototype={
$1(d){return this.a.$1(!1)},
$S:138}
C.ex4.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.au(e.b,e.d)
o.ch=n
n=B.b4(p,p,p,new C.bkx(o,p),n)
w=this.b
v=C.bDB("WORLD",w.a,w.c)
u=C.bDB("GRAVITY",B.v(w.b)+" m/s\xb2",A.c)
t=o.x
s=A.h.R(t*100)
t=t<0.25?A.c7:A.be
t=C.bDB("FUEL",""+s+"%",t)
s=o.r.b
r=A.h.R(s*100)
s=s>D.E5[o.db].d?A.c7:A.c
q=x.p
s=B.a([v,u,t,C.bDB("SPEED",""+r,s)],q)
if(o.dx.q(0,0))s.push(C.bDB("HEIGHT",""+A.h.R(A.h.D(0.86-o.f.b,0,1)*1000)+" m",A.c))
n=B.a([n,B.ao(p,B.B(s,A.m,p,A.iE,A.j,0,p,p),p,p,14,14,6,p)],q)
if(o.as==="ready")n.push(o.bIx(w))
if(o.as==="landed"){w=o.d+1
w=w<7?"Next world unlocked: "+D.tz[w].a+".":"You landed on every world!"
v=B.a([new E.fL(A.nT,"Again",new C.ex_(o),A.c,p),new E.fL(A.oI,"Rebuild",new C.ex0(o),A.aW,p)],q)
if(o.d+1<7)v.push(new E.fL(A.ji,"Next world",new C.ex1(o),A.be,p))
n.push(C.hEH("Perfect landing!",w,A.be,v))}if(o.as==="crashed")n.push(C.hEH("Crash!",o.at,A.c7,B.a([new E.fL(A.nT,"Try again",new C.ex2(o),A.be,p),new E.fL(A.oI,"Rebuild",new C.ex3(o),A.aW,p)],q)))
return new B.an(A.a0,p,A.b_,A.t,n,p)},
$S:64}
C.ex_.prototype={
$0(){var w=this.a
return w.l(w.gaz9())},
$S:0}
C.ex0.prototype={
$0(){var w=this.a
return w.l(new C.ewX(w))},
$S:0}
C.ewX.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.ex1.prototype={
$0(){var w=this.a
return w.l(new C.ewW(w))},
$S:0}
C.ewW.prototype={
$0(){var w=this.a;++w.d
w.as="ready"},
$S:0}
C.ex2.prototype={
$0(){var w=this.a
return w.l(w.gaz9())},
$S:0}
C.ex3.prototype={
$0(){var w=this.a
return w.l(new C.ewV(w))},
$S:0}
C.ewV.prototype={
$0(){return this.a.as="ready"},
$S:0}
C.ex5.prototype={
$0(){var w=this.b,v=this.a
if(w<=v.e)v.l(new C.ewZ(v,w))},
$S:0}
C.ewZ.prototype={
$0(){var w=this.a
w.d=this.b
w.as="ready"},
$S:0}
C.ex6.prototype={
$1(d){return this.a.y=d},
$S:8}
C.ex7.prototype={
$1(d){return this.a.Q=d},
$S:8}
C.ex8.prototype={
$1(d){return this.a.z=d},
$S:8}
C.ex9.prototype={
$0(){var w=this.a
return w.l(new C.ewY(w))},
$S:0}
C.ewY.prototype={
$0(){var w=this.a
return w.dy=!w.dy},
$S:0}
C.dQ0.prototype={
$0(){var w=0,v=B.j(x.k),u,t=this,s,r,q
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.h4(B.a([C.hzb(),C.hzc()],x.D),x.K),$async$$0)
case 3:r=e
q=t.a
if(q.c==null){w=1
break}s=q.as
s.toString
s.l0(0,B.cU(J.t(r,1)))
q.l(new C.dQ_(q,r))
case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:39}
C.dQ_.prototype={
$0(){return this.a.d=x.m.a(J.t(this.b,0))},
$S:0}
C.dPB.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dPC.prototype={
$0(){return this.a.c_j(B.aZ(J.t(this.b,"group")))},
$S:0}
C.dPD.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.dPE.prototype={
$1(d){return A.a.b4(A.n.fP(A.n.D(A.h.R(d*255),0,255),16),2,"0")},
$S:336}
C.dQ1.prototype={
$0(){return E.Y9("kick",0,0.25)},
$S:0}
C.dPF.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dPG.prototype={
$1(d){return d.a===this.a},
$S:z+10}
C.dPH.prototype={
$0(){return E.Y9("kick",0,0.5)},
$S:0}
C.dPI.prototype={
$0(){return G.dI(1300+this.a.RG.aL(900),"",40,0,0.2,"square")},
$S:0}
C.dPK.prototype={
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
u=w}if(u.cy!=null&&!A.d.aS(u.d.e,new C.dPJ(u)))u.cy=null
u.id=0},
$S:0}
C.dPJ.prototype={
$1(d){var w=this.a
return d.a===w.cy&&w.aB6(d)},
$S:z+10}
C.dPy.prototype={
$0(){var w,v,u=this,t=u.b
if(t)++u.a.p4
w=u.a
v=u.c
w.R8=t?"Yes! That is the "+v.toLowerCase()+".":"That is the "+v.toLowerCase()+". Keep looking for the "+w.p3.toLowerCase()+"."},
$S:0}
C.dPz.prototype={
$0(){var w=this.a
return w.l(w.gc9V())},
$S:0}
C.dPA.prototype={
$0(){return this.a.afo(null)},
$S:0}
C.dPR.prototype={
$0(){var w=this.a.as
return w==null?null:w.fm(0,B.J(["t","shot"],x.N,x.z))},
$S:0}
C.dPS.prototype={
$0(){return this.a.cGR(this.b.a)},
$S:0}
C.dPT.prototype={
$0(){return this.a.afo(this.b)},
$S:0}
C.dPU.prototype={
$1(d){var w=this.a
return w.l(new C.dPQ(w,d))},
$S:6}
C.dPQ.prototype={
$0(){return this.a.k4=this.b},
$S:0}
C.dPV.prototype={
$0(){var w=this.a
return w.l(new C.dPP(w,this.b))},
$S:0}
C.dPP.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dPW.prototype={
$0(){var w=this.a
return w.l(new C.dPO(w))},
$S:0}
C.dPO.prototype={
$0(){var w=this.a
return w.go=!w.go},
$S:0}
C.dPX.prototype={
$0(){var w=this.a
return w.l(new C.dPN(w))},
$S:0}
C.dPN.prototype={
$0(){var w=this.a,v=w.as
if(v!=null)v.fm(0,B.J(["t","reset"],x.N,x.z))
w.cy=null
w.db=0.5
w.dx=0.05
w.fr=1
w.fy=D.N_},
$S:0}
C.dPY.prototype={
$0(){var w=this.a
return w.l(new C.dPM(w))},
$S:0}
C.dPM.prototype={
$0(){var w=this.a,v=!w.p2
w.p2=v
w.p4=0
w.cy=null
if(v)w.b14()
else w.p3=null},
$S:0}
C.dPZ.prototype={
$0(){var w=this.a
return w.l(new C.dPL(w))},
$S:0}
C.dPL.prototype={
$0(){var w=this.a
return w.ok=!w.ok},
$S:0}
C.c8O.prototype={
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
$S:266}
C.c8P.prototype={
$1(d){var w=new B.q3([],[]).nE(d.data,!0)
if(x.f.b(w)&&J.t(w,"ngmyBody")!=null)this.a.a.$1(w)},
$S:687}
C.fuv.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)&&w.h(d,1)},
$S:229}
C.fuw.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)||w.h(d,1)},
$S:229}
C.fux.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)!==w.h(d,1)},
$S:229}
C.fuE.prototype={
$1(d){return!J.t(d,0)},
$S:229}
C.fuF.prototype={
$1(d){var w=J.a2(d)
return!(w.h(d,0)&&w.h(d,1))},
$S:229}
C.fuG.prototype={
$1(d){var w=J.a2(d)
return w.h(d,0)&&w.h(d,1)&&!w.h(d,2)},
$S:229}
C.dRH.prototype={
$1(d){return this.a.avO(0)},
$S:7}
C.dRl.prototype={
$0(){var w=this.b
return this.a.cx=new B.P(w,B.inL(),B.U(w).k("P<1,G>")).fI(0)},
$S:0}
C.dRo.prototype={
$1(d){return""+d},
$S:80}
C.dRI.prototype={
$1(d){return d.b==="buzzer"},
$S:z+7}
C.dRj.prototype={
$1(d){return this.a.avO(this.b)},
$S:7}
C.dRk.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="switch",a0="led",a1=this.a
a1.azD(0)
a1.ay=null
a1.ch=""
w=a1.e
switch(this.b){case 0:v=a1.n5(0,d,a1.mz(0.15,0.3))
u=a1.n5(0,d,a1.mz(0.15,0.62))
t=a1.n5(0,"and",a1.mz(0.48,0.46))
s=a1.n5(0,a0,a1.mz(0.82,0.46))
a1=t.a
w.push(new C.o1(v.a,a1,0))
w.push(new C.o1(u.a,a1,1))
w.push(new C.o1(a1,s.a,0))
break
case 1:v=a1.n5(0,d,a1.mz(0.12,0.25))
u=a1.n5(0,d,a1.mz(0.12,0.65))
r=a1.n5(0,"xor",a1.mz(0.46,0.25))
q=a1.n5(0,"and",a1.mz(0.46,0.65))
p=a1.azC(0,a0,a1.mz(0.82,0.25),0)
o=a1.azC(0,a0,a1.mz(0.82,0.65),0)
a1=v.a
n=r.a
w.push(new C.o1(a1,n,0))
m=u.a
w.push(new C.o1(m,n,1))
l=q.a
w.push(new C.o1(a1,l,0))
w.push(new C.o1(m,l,1))
w.push(new C.o1(n,p.a,0))
w.push(new C.o1(l,o.a,0))
break
case 2:k=a1.n5(0,"clock",a1.mz(0.15,0.4))
j=a1.n5(0,"not",a1.mz(0.45,0.65))
s=a1.n5(0,a0,a1.mz(0.82,0.3))
i=a1.n5(0,"buzzer",a1.mz(0.82,0.65))
a1=k.a
w.push(new C.o1(a1,s.a,0))
n=j.a
w.push(new C.o1(a1,n,0))
w.push(new C.o1(n,i.a,0))
break
default:h=a1.n5(0,d,a1.mz(0.12,0.25))
g=a1.n5(0,d,a1.mz(0.12,0.7))
f=a1.n5(0,"nor",a1.mz(0.5,0.25))
e=a1.n5(0,"nor",a1.mz(0.5,0.7))
s=a1.n5(0,a0,a1.mz(0.86,0.25))
a1=f.a
w.push(new C.o1(g.a,a1,0))
n=e.a
w.push(new C.o1(n,a1,1))
w.push(new C.o1(h.a,n,0))
w.push(new C.o1(a1,n,1))
w.push(new C.o1(a1,s.a,0))}},
$S:0}
C.dRp.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this.a
o.azD(0)
o.ay=this.b
o.ch=""
for(w=this.c,v=w.c,u=v-1,t=v===1,s=0;s<v;++s){r=t?0.5:0.22+0.56*s/u
q=o.x
p="c"+o.y++
o.d.n(0,p,new C.Dt(p,"switch",new B.k(0.14*q.a,r*q.b),0))}o.n5(0,w.e,o.mz(0.86,0.5))},
$S:0}
C.dRe.prototype={
$1(d){return d.b==="switch"},
$S:z+7}
C.dRf.prototype={
$2(d,e){return A.h.aQ(d.c.b,e.c.b)},
$S:z+23}
C.dRg.prototype={
$1(d){return d.b===this.a.e},
$S:z+7}
C.dRh.prototype={
$0(){var w=this.a,v=this.b,u=v.c,t=u===1?"":"es"
v=v.e==="led"?"light":"buzzer"
w.ch="Keep the "+u+" switch"+t+" and the "+v+" on the board."
w.CW=!1},
$S:0}
C.dRi.prototype={
$0(){var w=this.b,v=this.a
if(w.length===0){v.ch="Perfect! Your circuit works for every combination."
v.CW=!0
v.aeG(this.c)
if(v.ax)C.K1("bell",B.a([0,4,7,12],x.t),900,0.5)}else{v.ch="Not yet. "+A.d.gH(w)
v.CW=!1
if(v.ax)G.dI(140,"",250,0,0.3,"square")}},
$S:0}
C.dRq.prototype={
$0(){},
$S:0}
C.dRr.prototype={
$0(){return A.d.cO(this.a.e,this.b)},
$S:0}
C.dRs.prototype={
$0(){return this.a.cy=null},
$S:0}
C.dRn.prototype={
$0(){var w=this.a,v=this.b
w.d.U(0,v)
A.d.bq(w.e,new C.dRm(v))
w.cy=null},
$S:0}
C.dRm.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+11}
C.dRd.prototype={
$0(){var w=this.a,v=this.c
w.cy=w.n5(0,this.b,new B.k(w.x.a*(0.3+v.ag()*0.4),w.x.b*(0.2+v.ag()*0.6))).a},
$S:0}
C.dRB.prototype={
$0(){var w=this.a
return w.l(new C.dRA(w))},
$S:0}
C.dRA.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.dRC.prototype={
$2(d,e){var w=null,v=this.a,u=new B.au(e.b,e.d)
v.x=u
return B.ay(A.c_,B.jf(B.b4(w,w,w,new C.bex(v,w),u),A.t,w),A.y,!1,w,w,w,w,w,w,w,w,w,new C.dRv(v),w,w,w,new C.dRw(v),new C.dRx(v),new C.dRy(v),w,w,w,w,w,w,w,w,w,w,new C.dRz(v),w,w,w,!1,A.a3)},
$S:35}
C.dRz.prototype={
$1(d){return this.a.cbH(d.b)},
$S:55}
C.dRx.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.cl0(u)
if(t!=null){v.as=t
v.at=u
return}w=v.aAD(u)
if(w!=null){v.z=w
v.Q=v.d.h(0,w).c.az(0,u)}},
$S:50}
C.dRy.prototype={
$1(d){var w,v,u=this.a
if(u.as!=null)u.at=d.b
else{w=u.z
if(w!=null){v=u.d.h(0,w)
if(v!=null){w=d.b
v.c=new B.k(A.h.D(w.a+u.Q.a,46,u.x.a-46),A.h.D(w.b+u.Q.b,46,u.x.b-46))}}}},
$S:17}
C.dRw.prototype={
$1(d){var w,v,u,t=this.a
if(t.as!=null){w=t.c2M(t.at)
if(w!=null&&w.a!==t.as){v=t.e
A.d.bq(v,new C.dRt(w))
u=t.as
u.toString
v.push(new C.o1(u,w.a,w.b))
B.km()}}t.z=t.as=null},
$S:36}
C.dRt.prototype={
$1(d){var w=this.a
return d.b===w.a&&d.c===w.b},
$S:z+11}
C.dRv.prototype={
$1(d){return this.a.ayt(d.b)},
$S:294}
C.dRD.prototype={
$0(){return this.a.bEp(this.b.a)},
$S:0}
C.dRE.prototype={
$0(){return this.a.avO(this.b.a)},
$S:0}
C.dRF.prototype={
$0(){var w=this.a
return w.l(new C.dRu(w))},
$S:0}
C.dRu.prototype={
$0(){var w=this.a
w.azD(0)
w.ay=null},
$S:0}
C.dRG.prototype={
$0(){return this.a.cCw(this.b)},
$S:0}
C.cYu.prototype={
$0(){var w=this,v=null,u=B.h_(v,A.cK,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.o(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.cf,v,A.e0,A.cg)
u.f1()
return u},
$S:251}
C.dXG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dXF.prototype={
$0(){return this.a.d=null},
$S:0}
C.dXI.prototype={
$2(d,e){if(!d&&this.b!=null)this.a.c4K()},
$S:139}
C.dXH.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.fuW.prototype={
$0(){return I.aO0},
$S:z+40}
C.fuX.prototype={
$0(){return D.e3M},
$S:z+43}
C.fuY.prototype={
$0(){return D.dXt},
$S:z+13}
C.fuZ.prototype={
$0(){return D.eva},
$S:z+14}
C.fv_.prototype={
$0(){return D.ed4},
$S:z+15}
C.fv0.prototype={
$0(){return I.aNS},
$S:z+16}
C.fv1.prototype={
$0(){return D.esY},
$S:z+17}
C.fv2.prototype={
$0(){return I.aO_},
$S:z+12}
C.fv3.prototype={
$0(){return D.dZK},
$S:z+19}
C.f9T.prototype={
$2(d,e){return new C.agY(e,$.bIc()[e],new C.f9S(e,this.a),null)},
$S:z+20}
C.f9S.prototype={
$0(){var w=this.a,v=L.aLo.h(0,$.bIc()[w].a)
$.auo=v==null?"music":v
B.a8(this.b,!1).cg(B.ek(new C.f9Q(w),!1,null,x.H))},
$S:0}
C.f9Q.prototype={
$1(d){return $.bIc()[this.a].e.$0()},
$S:42}
C.f9U.prototype={
$2(d,e){return new C.afM(e,D.aDM[e],new C.f9R(this.a,e),null)},
$S:z+21}
C.f9R.prototype={
$0(){return this.a.d.$1(D.aDM[this.b])},
$S:0}
C.f9z.prototype={
$0(){return this.a.as=!0},
$S:0}
C.f9y.prototype={
$0(){return this.a.as=!1},
$S:0}
C.f9o.prototype={
$0(){var w=this.a
w.ch=0
w.as=!1},
$S:0}
C.f9p.prototype={
$1(d){return this.bp3(d)},
bp3(d){var w=0,v=B.j(x.I),u,t=this,s,r,q
var $async$$1=B.e(function(e,f){if(e===1)return B.f(f,v)
for(;;)switch(w){case 0:r=t.a
r.grh().sp(0,d/t.b)
r.gK9().sp(0,0.5)
w=3
return B.b($.aV.glU(),$async$$1)
case 3:r=$.aV.aF$.x.h(0,r.f)
s=r==null?null:r.gbg()
if(!(s instanceof B.oA))throw B.V(B.bd("closed"))
q=C
w=4
return B.b(s.lG(t.c),$async$$1)
case 4:u=q.fU1(f,t.d,t.e)
w=1
break
case 1:return B.h(u,v)}})
return B.i($async$$1,v)},
$S:754}
C.f9q.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.f9n(w,d))},
$S:6}
C.f9n.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.f9r.prototype={
$0(){return this.a.ch=-1},
$S:0}
C.f9x.prototype={
$1(d){var w=this
return new B.e5(new C.f9w(w.a,w.b,w.c,w.d),null)},
$S:18}
C.f9w.prototype={
$2(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=x.w,a2=B.aH(a3,a0,a1).w
a1=B.aH(a3,a0,a1).w
w=x.p
v=B.a([D.h33,A.at,D.h9F,A.ad],w)
for(u=d.d,t=d.a,s=x.G,r=d.b,q=d.c,p=0;p<3;p=o){o=p+1
n=B.c("SLAB "+o,a0,a0,a0,a0,a0,a0,D.fTs,a0,a0,a0)
m=new B.aL(12,12)
l=new B.aL(12,12)
l=B.a([new B.bz(1,A.b6,B.aQ(a0,A.M,!1,a0,!0,A.t,a0,B.aS(),r[p],a0,a0,a0,a0,a0,2,new B.ej(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Title",a0,M.LT,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b8(4,new B.bb(m,m,m,m),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ag,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jN,!0,A.a8,a0,A.as,a0,a0,a0,a0),a0),A.aa,new B.bz(2,A.b6,B.aQ(a0,A.M,!1,a0,!0,A.t,a0,B.aS(),q[p],a0,a0,a0,a0,a0,2,new B.ej(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Small line",a0,M.LT,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"",a0,a0,!0,A.c.j(0.06),a0,a0,a0,a0,a0,a0,a0,new B.b8(4,new B.bb(l,l,l,l),A.a1),!0,a0,a0,a0,a0),A.y,!0,a0,!0,a0,!1,a0,A.am,a0,a0,a0,a0,a0,a0,a0,28,a0,1,a0,a0,!1,"\u2022",a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,A.ag,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.jN,!0,A.a8,a0,A.as,a0,a0,a0,a0),a0)],w)
m=B.a([],w)
for(k=0;k<30;++k){j=D.dIf[k]
i=new B.aL(12,12)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.A(t.a.c.d,s)
t.w=h}g=A.d.gH(h).j(0.3)}else g=A.c.j(0.06)
if(u[p].B(0,j)){h=t.w
if(h===$){h=B.A(t.a.c.d,s)
t.w=h}f=A.d.gH(h)}else f=A.bB
e=new B.az(f,u[p].B(0,j)?1.8:1,A.r,-1)
m.push(B.ay(a0,B.r(a0,B.W(j,u[p].B(0,j)?A.c:A.aR,a0,a0,a0,22),A.f,a0,a0,new B.q(g,a0,new B.bD(e,e,e,e),new B.bb(i,i,i,i),a0,a0,A.o),a0,a0,a0,A.eO,a0,a0,a0,42),A.y,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new C.f9u(a4,p,u,j),a0,a0,a0,a0,a0,a0,!1,A.a3))}A.d.u(v,B.a([n,A.ak,new B.c1(A.aK,A.e,A.j,A.m,a0,A.p,a0,0,l,a0),A.P,new B.a6(a0,44,B.cj(m,a0,a0,a0,a0,a0,A.aK,!1),a0),A.ay],w))}v.push(B.bS(A.Bq,a0,new C.f9v(t,r,q,u,a3),a0))
return new B.C(new B.R(0,0,0,a2.f.d),B.bo(!0,new B.cV(new B.b_(0,1/0,0,a1.a.b*0.86),B.cj(v,a0,a0,A.wY,a0,a0,A.ah,!0),a0),!0,!1,A.af,!0,!0),a0)},
$S:101}
C.f9u.prototype={
$0(){var w=this
return w.a.$1(new C.f9t(w.b,w.c,w.d))},
$S:0}
C.f9t.prototype={
$0(){var w=this.c
this.b[this.a]=w
return w},
$S:0}
C.f9v.prototype={
$0(){var w=this,v=w.a
v.l(new C.f9s(v,w.b,w.c,w.d))
B.a8(w.e,!1).P(null)},
$S:0}
C.f9s.prototype={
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
C.f9H.prototype={
$0(){var w=this.a
return w.l(new C.f9G(w))},
$S:0}
C.f9G.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.f9I.prototype={
$0(){return E.uP(this.b,this.a.f,"scene")},
$S:0}
C.f9J.prototype={
$2(d,e){var w,v=null,u=this.b.d
u=B.ap(A.d.gH(u),A.d.gak(u),0.4)
u.toString
w=this.a.gK9().x
w===$&&B.d()
return new B.bQ(new B.q(v,v,v,v,v,new B.c_(D.b5W,0.9,A.x,v,0,B.a([u.j(0.06+0.03*w),A.c4],x.O),v,v),A.o),A.bl,v,v)},
$S:301}
C.f9K.prototype={
$2(d,e){var w=null,v=Math.min(e.b-36,350),u=this.a
return B.at(new B.dy(A.dr,A.A,A.f,B.c9(new B.hS(B.a([u.grh(),u.gK9()],x.dS)),new C.f9F(u,this.b,v),w),w),w,w,w)},
$S:212}
C.f9F.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=s.grh().x
r===$&&B.d()
w=r<0.9?1:1-C.buQ(r,0.9,0.98)
v=s.gK9().x
v===$&&B.d()
u=A.dO.aA(0,v)
switch(s.gazE().a){case 0:s=s.bDA(t.b,r,u,t.c)
break
case 1:s=s.bUs(t.b,r,u,t.c)
break
case 2:s=s.cHl(t.b,r,u,t.c)
break
case 3:s=s.bGp(t.b,r,u,t.c)
break
case 4:s=s.bJO(t.b,r,u,t.c)
break
case 5:s=s.cbI(t.b,r,u,t.c)
break
default:s=null}return B.d2(s,w)},
$S:158}
C.f9L.prototype={
$2(d,e){var w=null,v=B.ac4(this.b),u=this.c.d,t=B.ap(A.d.gH(u),A.d.gak(u),0.4)
t.toString
u=B.ap(A.d.gH(u),A.d.gak(u),0.4)
u.toString
u=v.cQr(t,A.bB,u,3.5)
t=this.a
v=t.grh().x
v===$&&B.d()
return B.Zz(B.lC(w,w,w,w,1,0,w,new C.f9E(t),A.h.D(v,0,1)),u)},
$S:1913}
C.f9E.prototype={
$1(d){var w=this.a
w.grh().sp(0,d)
if(w.as)w.l(new C.f9A(w))},
$S:6}
C.f9A.prototype={
$0(){return this.a.as=!1},
$S:0}
C.f9M.prototype={
$0(){var w=this.a
w.grh().sp(0,0)
w.a0a()},
$S:0}
C.f9N.prototype={
$1(d){var w=this.a
w.l(new C.f9D(w,d))
if(w.as)w.a0a()},
$S:6}
C.f9D.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.f9O.prototype={
$0(){var w=this.a
w.l(new C.f9C(w,this.b))
w.grh().sp(0,0)
if(w.as)w.a0a()},
$S:0}
C.f9C.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.f9P.prototype={
$0(){var w=this.a
return w.l(new C.f9B(w,this.b))},
$S:0}
C.f9B.prototype={
$0(){var w=B.A(this.b,x.G)
return this.a.w=w},
$S:0}
C.f9l.prototype={
$2(d,e){return A.h.aQ(d.a,e.a)},
$S:1914}
C.f9m.prototype={
$1(d){return d.b},
$S:1915}
C.dsC.prototype={
$1(d){var w=this.a
return d.a===w||d.b===w},
$S:z+4}
C.dsD.prototype={
$1(d){return d.b===this.a},
$S:z+8}
C.dsz.prototype={
$1(d){return d.a===this.a&&d.b===this.b},
$S:z+4}
C.dsA.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dsB.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dsE.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dsF.prototype={
$1(d){return d.a<=this.a.ax},
$S:z+8}
C.dsG.prototype={
$1(d){return d.a===this.a},
$S:z+4}
C.dsH.prototype={
$1(d){return d.d<this.a.ax},
$S:z+25}
C.dsI.prototype={
$1(d){return this.a.ax-d.f>d.e},
$S:z+26}
C.dsJ.prototype={
$1(d){return this.a.ax-d.c>900},
$S:z+27}
C.dsK.prototype={
$1(d){return this.a.ax-d.d>700},
$S:z+28}
C.dsL.prototype={
$1(d){return this.a.ax-d.d>1100},
$S:z+29}
C.dsM.prototype={
$1(d){return this.a.ax-d.d>4200},
$S:z+30}
C.ewc.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.ew1.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.ew3.prototype={
$2(d,e){return d+e.d*7+A.n.F(A.a.gY(e.b),97)},
$S:z+31}
C.ew4.prototype={
$2(d,e){return d+A.n.F(A.a.gY(e.a),31)+A.n.F(A.a.gY(e.b),17)},
$S:z+32}
C.ew7.prototype={
$1(d){var w=D.n7.h(0,d.b),v=w.e,u=v.length,t=w.a
return u!==0?t+" ("+v[A.n.F(d.d,u)]+")":t},
$S:z+33}
C.ew8.prototype={
$3(d,e,f){var w,v,u,t,s=this,r=s.a,q=r.d.b,p=B.U(q),o=x.dg,n=B.A(new B.ei(new B.cR(new B.X(q,new C.ew9(d),p.k("X<1>")),new C.ewa(r),p.k("cR<1,rw?>")),o),o.k("L.E"))
r=n.length
if(r===0||f>4){if(e.length>1)s.b.push(A.d.aJ(e,"  \u2192  "))
return}for(q=s.c,p=f+1,o=x.N,w=s.b,v=0;v<n.length;n.length===r||(0,B.H)(n),++v){u=n[v]
if(w.length>=6)return
t=B.A(e,o)
t.push(q.$1(u))
s.$3(u,t,p)}},
$S:z+34}
C.ew9.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.ewa.prototype={
$1(d){return this.a.d.a.h(0,d.b)},
$S:z+35}
C.ew5.prototype={
$1(d){return D.n7.h(0,d.b).c===D.yl},
$S:z+55}
C.ew6.prototype={
$1(d){return d.a===this.a.a},
$S:z+4}
C.ewC.prototype={
$1(d){var w=this.a,v=d.a,u=A.h.D((v-w.f.a)/1e6,0,0.05)
w.f=d
w=w.d
w.wg(0,u)
w.a8g(A.n.ap(v,1000))},
$S:7}
C.ewb.prototype={
$0(){},
$S:0}
C.evY.prototype={
$0(){var w=0,v=B.j(x.H),u=1,t=[],s=this,r,q
var $async$$0=B.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.aB(),$async$$0)
case 6:e.aD("String","ngmy_core_reaction_lab_v1",s.a.d.aj())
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
C.ewe.prototype={
$1(d){var w=null,v=this.a.b
return B.bo(!0,B.x(B.a([A.P,B.dO(!1,w,w,w,!0,w,w,w,!0,w,w,B.W(D.n7.h(0,v).b,D.n7.h(0,v).d,w,w,w,w),w,w,w,w,w,!1,w,w,w,w,w,D.hkT,w,B.c(D.n7.h(0,v).a,w,w,w,w,w,w,A.ha,w,w,w),w,w,w),B.dO(!1,w,w,w,!0,w,w,w,!0,w,w,A1.aut,w,w,w,w,new C.ewd(d),!1,w,w,w,w,w,w,w,D.hcl,w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p),!0,!1,A.af,!0,!0)},
$S:30}
C.ewd.prototype={
$0(){B.a8(this.a,!1).P(!0)
return null},
$S:0}
C.ewg.prototype={
$1(d){var w,v,u,t=null,s=B.aH(d,t,x.w).w,r=B.a([D.eHj],x.p)
for(w=0;w<6;++w){v=D.aE8[w]
u=B.c(v.a,t,t,t,t,t,t,A.ha,t,t,t)
r.push(B.dO(!1,t,t,t,!0,t,t,t,!0,t,t,D.c7f,t,t,t,t,new C.ewf(d,v),!1,t,t,t,t,t,B.c(v.b,t,t,t,t,t,t,A.ne,t,t,t),t,u,t,t,t))}return B.bo(!0,new B.cV(new B.b_(0,1/0,0,s.a.b*0.7),B.cj(r,t,t,D.bLV,t,t,A.ah,!0),t),!0,!1,A.af,!0,!0)},
$S:30}
C.ewf.prototype={
$0(){B.a8(this.a,!1).P(this.b)
return null},
$S:0}
C.ew0.prototype={
$1(d){var w=null
return B.et(B.a([B.bM(!1,A.dF,w,w,!0,w,w,w,new C.evZ(d),w,w),B.bM(!1,A.Fp,w,w,!0,w,w,w,new C.ew_(d),w,w)],x.p),w,w,L.mb,D.h9Q,w,w,w,w,D.hcF,w)},
$S:19}
C.evZ.prototype={
$0(){B.a8(this.a,!1).P(!1)
return null},
$S:0}
C.ew_.prototype={
$0(){B.a8(this.a,!1).P(!0)
return null},
$S:0}
C.ewA.prototype={
$0(){var w=this.a
return w.l(new C.ewz(w))},
$S:0}
C.ewz.prototype={
$0(){return this.a.r=!1},
$S:0}
C.ewB.prototype={
$2(d,e){var w,v,u,t=null,s=new B.au(e.b,e.d),r=this.a
if(!r.w){w=r.d
w.cy=s
B.nF(new C.ewq(r,s))}else{w=r.d
if(!w.cy.B(0,s))w.cy=s}v=r.r
u=w.a.a===0&&r.w?D.bgT:t
v=B.a([B.b4(u,t,t,new C.bkv(w,v,new C.ewr(r),new C.ews(r),w),s)],x.p)
if(!r.r&&r.w)v.push(B.ao(t,new B.du(!0,B.c9(w,new C.ewt(r),t),t),t,t,10,10,6,t))
if(r.ax)v.push(r.bLw())
return B.ay(A.c_,B.jf(new B.an(A.a0,t,A.b_,A.t,v,t),A.t,t),A.y,!1,t,t,t,t,t,t,t,t,t,new C.ewu(r),t,r.gcmu(),t,new C.ewv(r),new C.eww(r),new C.ewx(r),t,t,t,t,t,t,t,t,t,t,new C.ewy(r),t,t,t,!1,A.a3)},
$S:35}
C.ewq.prototype={
$0(){return this.a.adL(this.b)},
$S:0}
C.ewy.prototype={
$1(d){return this.a.cF1(d.b)},
$S:55}
C.eww.prototype={
$1(d){return this.a.cmv(d.b)},
$S:50}
C.ewx.prototype={
$1(d){return this.a.cmw(d.b)},
$S:17}
C.ewv.prototype={
$1(d){return this.a.b4G()},
$S:36}
C.ewu.prototype={
$1(d){return this.a.aes(d.b)},
$S:294}
C.ewr.prototype={
$0(){return this.a.z},
$S:700}
C.ews.prototype={
$0(){return this.a.Q},
$S:338}
C.ewt.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.a.bPM()
if(p.length===0)return A.bL
w=A.w.j(0.55)
v=B.p(14)
u=B.M(A.bB,A.r,1)
t=B.a([D.h7n,A.cU],x.p)
for(s=p.length,r=0;r<p.length;p.length===s||(0,B.H)(p),++r)t.push(B.c(p[r],q,2,A.a2,q,q,q,A.aZ9,q,q,q))
return B.r(q,B.x(t,A.B,q,A.e,A.O,0,A.p),A.f,q,q,new B.q(w,q,u,v,q,q,A.o),q,q,q,q,A.hj,q,q,q)},
$S:63}
C.ew2.prototype={
$4(d,e,f,g){var w=null,v=e.j(0.2),u=B.p(12),t=B.M(e.j(0.6),A.r,1),s=x.p
return new B.C(A.ed,B.B(B.a([B.r(w,B.W(d,e,w,w,w,21),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,38,w,w,w,w,w,38),A.bc,B.E(B.x(B.a([B.c(f,w,w,w,w,w,w,Ai.Fh,w,w,w),A.bD,B.c(g,w,w,w,w,w,w,F.acR,w,w,w)],s),A.B,w,A.e,A.j,0,A.p),1)],s),A.B,w,A.e,A.j,0,w,w),w)},
$S:1916}
C.ewm.prototype={
$0(){var w=this.a.c
w.toString
return B.a8(w,!1).hQ()},
$S:0}
C.ewn.prototype={
$0(){var w=this.a
return w.l(new C.ewl(w))},
$S:0}
C.ewl.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.ewo.prototype={
$0(){var w=this.a
return w.l(new C.ewk(w))},
$S:0}
C.ewk.prototype={
$0(){var w=this.a,v=!w.ay
w.ay=v
w.d.db=v},
$S:0}
C.ewp.prototype={
$0(){var w=this.a
return w.l(new C.ewj(w))},
$S:0}
C.ewj.prototype={
$0(){return this.a.r=!0},
$S:0}
C.ewi.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=B.a([],x.s)
for(w=D.n7.gdQ(D.n7),w=w.gad(w);w.A();){v=w.gN(w)
if(v.b.c===e)p.push(v.a)}w=B.c(d,q,q,q,q,q,q,B.o(q,q,A.c.j(0.45),q,q,q,q,q,q,q,q,9.5,q,q,A.u,q,q,!0,q,1.4,q,q,q,q,q,q),q,q,q)
v=x.p
u=B.a([],v)
for(t=p.length,s=this.a,r=0;r<p.length;p.length===t||(0,B.H)(p),++r)u.push(s.czK(p[r]))
return new B.C(A.Pj,B.x(B.a([new B.C(A.apf,w,q),B.B(u,A.m,q,A.e,A.j,0,q,q)],v),A.B,q,A.e,A.j,0,A.p),q)},
$S:z+37}
C.ewh.prototype={
$0(){return this.a.cbP(this.b)},
$S:0}
C.dsy.prototype={
$0(){var w=this,v=null,u=B.h_(v,A.cK,v,v,v,B.cY(v,v,v,v,v,v,v,v,v,B.o(v,v,w.c,v,v,v,v,v,w.e,v,v,w.b,v,v,w.d,v,v,!0,v,v,v,v,w.f,v,v,v),w.a),A.a8,A.cf,v,A.e0,A.cg)
u.f1()
return u},
$S:251}
C.bRn.prototype={
$1(d){return d.r<=0},
$S:z+38}
C.bRy.prototype={
$1(d){var w=this.a
return d.a===w||d.c===w},
$S:z+9}
C.bRt.prototype={
$1(d){var w=this,v=d.a,u=w.a
if(!(v===u&&d.b===w.b&&d.c===w.c&&d.d===w.d))v=v===w.c&&d.b===w.d&&d.c===u&&d.d===w.b
else v=!0
return v},
$S:z+9}
C.bRz.prototype={
$1(d){return this.a.N3(d)&&!d.x},
$S:z+0}
C.bRA.prototype={
$2(d,e){return Math.max(d,this.a.aDm(e))},
$S:z+6}
C.bRC.prototype={
$2(d,e){var w=this.a
return w.bX(0,d.a+"."+e,new C.bRD(w))},
$S:z+5}
C.bRD.prototype={
$0(){return this.a.a},
$S:103}
C.bRB.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:72}
C.bRE.prototype={
$2(d,e){var w=this.a
return w.bX(0,this.b.$1(this.c.$2(d,e)),new C.bRF(w))},
$S:z+5}
C.bRF.prototype={
$0(){return this.a.a},
$S:103}
C.bRp.prototype={
$2(d,e){var w=this.a
return w.bX(0,d.a+"."+e,new C.bRq(w))},
$S:z+5}
C.bRq.prototype={
$0(){return this.a.a},
$S:103}
C.bRo.prototype={
$1(d){var w,v,u
for(w=this.a;v=w[d],v!==d;d=u){u=w[v]
w[d]=u}return d},
$S:72}
C.bRr.prototype={
$2(d,e){var w=this.a
return w.bX(0,this.b.$1(this.c.$2(d,e)),new C.bRs(w))},
$S:z+5}
C.bRs.prototype={
$0(){return this.a.a},
$S:103}
C.bRm.prototype={
$1(d){var w=this.a
return d!==w&&d.b==="battery"&&d.e===1.5&&!d.x&&Math.abs(d.fr)>0.5*Math.abs(w.fr)},
$S:z+0}
C.bRG.prototype={
$1(d){var w=this.a
if(!(d.a===w&&d.b===this.b))w=d.c===w&&d.d===this.b
else w=!0
return w},
$S:z+9}
C.bRu.prototype={
$1(d){return d!==this.b&&this.a.aJM(d)&&Math.abs(d.fr)>0.0005},
$S:z+0}
C.bRx.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bRw.prototype={
$1(d){return d.fx>=this.a&&!d.x},
$S:z+0}
C.bRv.prototype={
$1(d){return d.b===this.a},
$S:z+0}
C.bLH.prototype={
$1(d){return d.Q>0.05},
$S:z+0}
C.bLI.prototype={
$2(d,e){return Math.max(d,e.Q)},
$S:z+6}
C.bLG.prototype={
$2(d,e){return new B.ab(A.aY,A.b0,A.x,e,D.dhs,null).aE(0,d)},
$S:1917}
C.cw_.prototype={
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
$S:202}
C.h_A.prototype={
$1(d){var w
$.T()
w=B.K()
w.r=d.gp(0)
return w},
$S:1918}
C.h_C.prototype={
$2(d,e){var w
$.T()
w=B.K()
w.b=A.ab
w.c=e
w.r=d.gp(0)
w.d=A.bF
return w},
$S:1919}
C.h_D.prototype={
$5(d,e,f,g,h){return B.bv(new B.a0(d,e,d+f,e+g),new B.aL(h,h))},
$4(d,e,f,g){return this.$5(d,e,f,g,5)},
$S:1920}
C.h_B.prototype={
$3(d,e,f){var w
$.T()
w=B.K()
w.sam(new B.ab(A.aY,A.b0,A.x,B.a([e,f],x.O),null,null).aE(0,d))
return w},
$S:1921}
C.bLj.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.bLk.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.bLi(w))},
$S:0}
C.bLi.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bLl.prototype={
$0(){return B.a([],x.F)},
$S:1922}
C.bLm.prototype={
$1(d){return this.a.by(d).a>15e5},
$S:376}
C.bLn.prototype={
$0(){var w,v,u
J.bIo(this.b)
w=this.a
if(w.c==null)return
v=this.c
if(w.a.c.rQ(v))if(C.hjW(v.b))w.b4a(v)
else w.a1n(v)
else{u=w.a.c.bgQ(v)
w.ag_(u==null?"The "+$.qU().h(0,v.b).b+" is off. Give it power first.":u)}},
$S:0}
C.bLh.prototype={
$1(d){return new B.e5(new C.bLe(this.a,this.b),null)},
$S:18}
C.bLe.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p=null,o=this.b,n=new C.bLf(this.a,o,a3),m=$.qU(),l=o.b,k=m.h(0,l).d,j=A.h.R(o.ch/1.04),i=new C.bLg(o,n,k),h=B.p(26),g=B.M(k.j(0.55),A.r,1.4),f=x.V,e=B.a([new B.ad(0,A.I,k.j(0.25),A.J,26)],f),d=B.r(p,p,A.f,p,p,new B.q(A.aX,p,p,B.p(3),p,p,A.o),p,4,p,p,p,p,p,42),a0=k.j(0.2),a1=B.M(k,A.r,1)
a1=B.r(p,B.at(B.c(m.h(0,l).c,p,p,p,p,p,p,A.p8,p,p,p),p,p,p),A.f,p,p,new B.q(a0,p,a1,p,p,p,A.a6),p,42,p,p,p,p,p,42)
a0=x.p
w=B.E(B.x(B.a([B.c(m.h(0,l).b,p,1,A.a2,p,p,p,A.jM,p,p,p),D.h7c],a0),A.B,p,A.e,A.j,0,A.p),1)
v=k.j(0.2)
u=B.p(14)
t=B.M(k,A.r,1)
u=B.B(B.a([a1,A.bc,w,B.r(p,B.c(""+A.h.R(o.ch*100)+"%",p,p,p,p,p,p,B.o(p,p,k,p,p,p,p,p,p,p,p,15,p,p,A.u,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.f,p,p,new B.q(v,p,t,u,p,p,A.o),p,p,p,p,A.mi,p,p,p)],a0),A.m,p,A.e,A.j,0,p,p)
t=A.w.j(0.35)
v=B.p(18)
w=B.M(A.ds,A.r,1)
a1=30+28*o.ch
s=B.p(8)
r=B.a([k.j(0.85),A.aD],x.O)
q=B.M(A.aF,A.r,2)
f=B.a([new B.ad(0,A.I,k.j(0.5),A.J,14)],f)
v=B.r(p,B.at(B.db(p,B.at(new B.dy(A.dP,A.A,A.f,new B.C(A.hO,B.c(m.h(0,l).c,p,p,p,p,p,p,A.my,p,p,p),p),p),p,p,p),p,p,A.b4,new B.q(p,p,q,s,f,new B.ab(A.aC,A.aH,A.x,r,p,p),A.o),A.eR,p,a1*0.58,p,p,p,p,p,a1),p,p,p),A.f,p,p,new B.q(t,p,w,v,p,p,A.o),p,120,p,p,p,p,p,1/0)
i=B.B(B.a([i.$2("1\xd7",1),i.$2("2\xd7",2),i.$2("3\xd7",3),i.$2("4\xd7",4),i.$2("5\xd7",5)],a0),A.m,p,A.e,A.j,0,p,p)
w=B.aK(p,p,p,p,B.W(A.asL,k,p,p,p,30),p,p,p,new C.bLa(n,o),p,p,p,p,p,p)
t=B.ac4(a2).bgj(k,A.bB,k.j(0.2),A.c,8)
o=B.B(B.a([w,B.E(B.Zz(B.lC(p,p,p,p,5.2,1,p,n,A.h.D(o.ch,1,5.2)),t),1),B.aK(p,p,p,p,B.W(A.a3Z,k,p,p,p,30),p,p,p,new C.bLb(n,o),p,p,p,p,p,p)],a0),A.m,p,A.e,A.j,0,p,p)
return B.bo(!0,B.r(p,B.x(B.a([d,A.ad,u,A.ay,v,A.ad,i,A.at,o,B.B(B.a([B.E(B.c(j<=1?"Normal size":"About "+j+" times the normal size",p,p,p,p,p,p,P.hp,p,p,p),1),B.bM(!1,A4.b_5,p,p,!0,p,p,p,new C.bLc(a2),p,B.fP(p,p,k.j(0.25),p,p,p,p,p,p,p,p,A.c,p,p,p,p,p,A.tl,p,p,p,p,p,p,p,p))],a0),A.m,p,A.e,A.j,0,p,p)],a0),A.m,p,A.e,A.O,0,A.p),A.f,p,p,new B.q(p,p,g,h,e,D.ced,A.o),p,p,p,A.CO,D.bIy,p,p,p),!0,!1,A.af,!0,!0)},
$S:78}
C.bLf.prototype={
$1(d){var w=this.a
w.l(new C.bL8(this.b,d))
this.c.$1(new C.bL9())
w.a.toString},
$S:6}
C.bL8.prototype={
$0(){return this.a.ch=A.h.D(this.b,1,5.2)},
$S:0}
C.bL9.prototype={
$0(){},
$S:0}
C.bLg.prototype={
$2(d,e){var w=this,v=null,u=Math.abs(w.a.ch-e)<0.05,t=u?w.c.j(0.28):A.c.j(0.06),s=B.p(14),r=u?w.c:A.bB
r=B.M(r,A.r,u?2:1)
return B.E(B.ay(v,B.db(v,B.at(new B.dy(A.dr,A.A,A.f,B.c(d,v,v,v,v,v,v,B.o(v,v,u?w.c:A.ae,v,v,v,v,v,v,v,v,14,v,v,A.u,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v),v,v,v),v,v,A.b4,new B.q(t,v,r,s,v,v,A.o),A.h2,v,v,v,A.kt,A.tg,v,v,v),A.y,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.bLd(w.b,e),v,v,v,v,v,v,!1,A.a3),1)},
$S:729}
C.bLd.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bLa.prototype={
$0(){return this.a.$1(this.b.ch-0.4)},
$S:0}
C.bLb.prototype={
$0(){return this.a.$1(this.b.ch+0.4)},
$S:0}
C.bLc.prototype={
$0(){B.a8(this.a,!1).P(null)
return null},
$S:0}
C.bLD.prototype={
$2(d,e){var w
if(d==="short"){G.dI(1800,"",120,0,0.55,"noise")
G.dI(200,"",160,2.2,0.4,"saw")
B.fX()
w=this.a
if(w.c!=null)w.ag_("Short circuit! The power source was joined straight back to itself with nothing to use the power, so it is getting very hot. Put a bulb or another part between the + and the \u2212, or add a fuse.")}if(d==="overload"){G.dI(260,"",220,-0.6,0.35,"saw")
w=this.a
if(w.c!=null)w.ag_("\u26a0 Overloaded! The "+$.qU().h(0,e.b).b+" can only give about "+A.h.a7(w.a.c.B1(e),2)+" amps but your gadgets are asking for "+A.h.a7(e.cx,2)+" amps. Its volts sag, so gadgets may switch off. Take some gadgets off, or use a bigger battery.")}if(d==="burn"){w=this.a
if(w.c!=null)w.ag_("Burnt out! "+e.ay)
G.dI(140,"",320,0,0.6,"noise")
G.dI(900,"",160,1.5,0.35,"square")}},
$S:z+42}
C.bLE.prototype={
$0(){},
$S:0}
C.bKJ.prototype={
$0(){},
$S:0}
C.bLF.prototype={
$1(d){return Math.abs(d.c-this.a)<0.16&&Math.abs(d.d-this.b)<0.1},
$S:z+0}
C.bLC.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=new B.au(e.b,e.d)
o.at=n
w=o.a.c
v=o.d
u=o.y
t=o.z
s=o.x
r=this.b
q=x.p
n=B.a([B.ay(A.c_,new B.dS(B.b4(p,p,p,new C.akV(w,v,u,t,s,r==null?A.jj:r,p),n),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bLw(o),new C.bLx(o),new C.bLy(o),p,p,p,p,p,p,p,p,p,p,new C.bLz(o),p,p,p,!1,A.a3)],q)
if(o.a.c.a.length===0)n.push(D.bga)
w=o.ay
if(w!=null){v=B.p(14)
u=B.M(A.cS,A.r,1)
n.push(B.ao(p,B.ay(p,B.r(p,B.B(B.a([D.fYr,B.E(B.c(w,p,p,p,p,p,p,D.fQl,p,p,p),1)],q),A.B,p,A.e,A.j,0,p,p),A.f,p,p,new B.q(D.bmh,p,u,v,p,p,A.o),p,p,p,p,A.nI,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.bLA(o),p,p,p,p,p,p,!1,A.a3),p,p,10,10,8,p))}if(o.x!=null){o=B.B(B.a([D.bO5,new E.fL(A.zN,"Cut wire",new C.bLB(o),A.c7,p)],q),A.m,p,A.e,A.j,0,p,p)
w=B.p(18)
n.push(B.ao(8,B.r(p,o,A.f,p,p,new B.q(F.ZJ,p,B.M(A.bB,A.r,1),w,p,p,A.o),p,p,p,p,F.anS,p,p,p),p,p,12,12,p,p))}else{w=o.e
if(w!=null&&A.d.q(o.a.c.a,w)){w=o.e
w.toString
n.push(B.ao(8,o.cn3(w),p,p,10,10,p,p))}}return B.jf(new B.an(A.a0,p,A.b_,A.t,n,p),A.t,p)},
$S:270}
C.bLx.prototype={
$1(d){var w,v,u,t=this.a,s=d.b,r=t.bb1(s)
if(r!=null){t.l(new C.bLu(t,r,d))
return}w=t.b4Q(s)
if(w!=null){t.Q=w
v=w.c
u=t.at
t.as=new B.k(v*u.a,w.d*u.b).az(0,s)
t.l(new C.bLv(t,w))}},
$S:50}
C.bLu.prototype={
$0(){var w=this.a
w.y=this.b
w.z=this.c.b},
$S:0}
C.bLv.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bLy.prototype={
$1(d){var w=this.a
if(w.y!=null)w.l(new C.bLs(w,d))
else if(w.Q!=null)w.l(new C.bLt(w,d.b.X(0,w.as)))},
$S:17}
C.bLs.prototype={
$0(){return this.a.z=this.b.b},
$S:0}
C.bLt.prototype={
$0(){var w,v=this.a,u=v.Q
u.toString
w=this.b
u.c=A.h.D(w.a/v.at.a,0.14,0.86)
u=v.Q
u.toString
u.d=A.h.D(w.b/v.at.b,0.08,0.92)},
$S:0}
C.bLw.prototype={
$1(d){var w,v,u,t=this.a
if(t.y!=null&&t.z!=null){w=t.z
w.toString
v=t.bb1(w)
if(v!=null&&v.a!==t.y.a){w=t.a.c
u=t.y
if(w.amM(u.a,u.b,v.a,v.b)!=null)G.dI(1500,"",40,0,0.22,"square")}}t.Q=t.z=t.y=null
t.afY()},
$S:36}
C.bLz.prototype={
$1(d){var w,v=this.a,u=d.b,t=v.b4Q(u)
if(t!=null){v.l(new C.bLp(v,t))
if(D.mt.an(0,t.b))v.cxA(t)
w=new B.Y(Date.now(),0,!1)
if(v.r===t&&w.by(v.w).a<38e4){v.l(new C.bLq(v,t))
v.r=null}else{v.r=t
v.w=w}v.a.toString
return}v.l(new C.bLr(v,v.cKF(u)))},
$S:55}
C.bLp.prototype={
$0(){var w,v=this.a,u=v.d=this.b
v.x=null
v=u.b
if(v==="switch"){w=!u.w
u.w=w
G.dI(w?1700:1100,"",30,0,0.45,"noise")}if(v==="crank"){u.f=Math.min(1,u.f+0.35)
G.dI(200,"",70,0,0.2,"saw")}},
$S:0}
C.bLq.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
C.bLr.prototype={
$0(){var w=this.a
w.x=this.b
w.e=w.d=null},
$S:0}
C.bLA.prototype={
$0(){var w=this.a
return w.l(new C.bLo(w))},
$S:0}
C.bLo.prototype={
$0(){return this.a.ay=null},
$S:0}
C.bLB.prototype={
$0(){var w=this.a
A.d.U(w.a.c.b,w.x)
w.x=null
G.dI(300,"",50,0,0.35,"noise")
w.afY()},
$S:0}
C.bKK.prototype={
$0(){return this.a.btn(this.b)},
$S:0}
C.bL5.prototype={
$5$max$min(d,e,f,g,h){var w=null
return B.B(B.a([B.c(d,w,w,w,w,w,w,D.fKp,w,w,w),B.E(B.lC(this.b.d,w,w,w,g,h,w,new C.bL7(this.a,f),A.h.D(e,h,g)),1)],x.p),A.m,w,A.e,A.j,0,w,w)},
$3(d,e,f){return this.$5$max$min(d,e,f,1,0)},
$S:1923}
C.bL7.prototype={
$1(d){var w=this.a
w.l(new C.bL6(this.b,d))
w.a.toString},
$S:6}
C.bL6.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.bL4.prototype={
$2(d,e){var w=null,v=A.c.j(0.06),u=B.p(10)
return B.E(B.r(w,B.x(B.a([B.c(d,w,w,w,w,w,w,A.aYH,w,w,w),B.c(e,w,w,w,w,w,w,D.fNf,w,w,w)],x.p),A.m,w,A.e,A.j,0,A.p),A.f,w,w,new B.q(v,w,w,u,w,w,A.o),w,w,w,w,A.uP,w,w,w),1)},
$S:109}
C.bKR.prototype={
$0(){var w=this.a
return w.l(new C.bKQ(w))},
$S:0}
C.bKQ.prototype={
$0(){var w=this.a
return w.f=!w.f},
$S:0}
C.bKS.prototype={
$0(){var w=this.a
w.a.c.U(0,this.b)
w.e=w.d=null
G.dI(260,"",70,0,0.35,"noise")
w.afY()},
$S:0}
C.bKT.prototype={
$0(){var w=this.a
return w.l(new C.bKP(w))},
$S:0}
C.bKP.prototype={
$0(){return this.a.e=null},
$S:0}
C.bKX.prototype={
$0(){this.a.l(new C.bKO(this.b,this.c))
G.dI(900,"",40,0,0.3,"noise")},
$S:0}
C.bKO.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.bKY.prototype={
$0(){return this.a.b4a(this.b)},
$S:0}
C.bKZ.prototype={
$0(){return this.a.a1n(this.b)},
$S:0}
C.bL_.prototype={
$0(){return this.a.a34(this.b)},
$S:0}
C.bL0.prototype={
$0(){var w=this.a
w.l(new C.bKN(this.b,this.c))
w.a.toString},
$S:0}
C.bKN.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bL1.prototype={
$0(){var w=this.a
w.l(new C.bKM(this.b,this.c))
w.a.toString},
$S:0}
C.bKM.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.as=v===1.5?0:1},
$S:0}
C.bL2.prototype={
$0(){var w=this.a
w.l(new C.bKL(this.b,this.c))
w.a.toString},
$S:0}
C.bKL.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.bL3.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKU.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKV.prototype={
$1(d){return this.a.f=d},
$S:6}
C.bKW.prototype={
$1(d){return this.a.f=d},
$S:6}
C.fuH.prototype={
$1(d){return d.aJn("bulb")},
$S:z+2}
C.fuI.prototype={
$1(d){return d.qx(0,"switch")&&d.aJn("bulb")},
$S:z+2}
C.fuJ.prototype={
$1(d){return A.d.aS(d.a,new C.fuu())},
$S:z+2}
C.fuu.prototype={
$1(d){return d.b==="motor"&&d.fx>0.3},
$S:z+0}
C.fuK.prototype={
$1(d){return d.qx(0,"resistor")&&A.d.aS(d.a,new C.fut())},
$S:z+2}
C.fut.prototype={
$1(d){return d.b==="led"&&d.fx>0.3&&!d.x},
$S:z+0}
C.fuL.prototype={
$1(d){return!d.qx(0,"battery")&&d.aJn("bulb")},
$S:z+2}
C.fuy.prototype={
$1(d){return A.d.aS(d.a,new C.fus())},
$S:z+2}
C.fus.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fuz.prototype={
$1(d){return A.d.aS(d.a,new C.fur())},
$S:z+2}
C.fur.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fuA.prototype={
$1(d){return A.d.aS(d.a,new C.fuq())},
$S:z+2}
C.fuq.prototype={
$1(d){return d.b==="battery"&&d.e===1.5&&d.as>0.95},
$S:z+0}
C.fuB.prototype={
$1(d){var w=d.a
return A.d.aS(w,new C.fuo())&&A.d.aS(w,new C.fup())&&d.qx(0,"buck")},
$S:z+2}
C.fuo.prototype={
$1(d){return d.b==="tv"&&d.fx>0},
$S:z+0}
C.fup.prototype={
$1(d){return d.b==="phone"&&d.fx>0},
$S:z+0}
C.fuC.prototype={
$1(d){var w=d.a
return A.d.aS(w,new C.fum())&&A.d.aS(w,new C.fun())},
$S:z+2}
C.fum.prototype={
$1(d){return d.b==="diode"&&d.fx>0},
$S:z+0}
C.fun.prototype={
$1(d){return d.b==="radio"&&d.fx>0},
$S:z+0}
C.fuD.prototype={
$1(d){return A.d.aS(d.a,new C.ful())},
$S:z+2}
C.ful.prototype={
$1(d){return d.b==="heater"&&d.fx>0.5},
$S:z+0}
C.e1s.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
w.a6(0)
w.u(0,v.b)},
$S:0}
C.e1B.prototype={
$1(d){var w=this.a.d
return w.aJM(d)&&w.rQ(d)},
$S:z+0}
C.e1C.prototype={
$1(d){return d.x},
$S:z+0}
C.e1D.prototype={
$0(){var w=this,v=w.a
v.x=w.b
v.y=w.c
v.z=w.d},
$S:0}
C.e1E.prototype={
$0(){},
$S:0}
C.e1r.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=B.p(22),o=x.p,n=B.a([D.heD,A.at,D.h_e,A.Y],o)
for(w=this.a,v=0;v<19;++v){u=D.Ty[v]
t=A.c.j(0.06)
s=new B.aL(14,14)
r=new B.az(A.bB,1,A.r,-1)
n.push(B.ay(q,B.r(q,B.x(B.a([B.c(u.a,q,q,q,q,q,q,A.ke,q,q,q),A.bD,B.c(u.b,q,3,A.a2,q,q,q,D.fR6,q,q,q)],o),A.B,q,A.e,A.j,0,A.p),A.f,q,q,new B.q(t,q,new B.bD(r,r,r,r),new B.bb(s,s,s,s),q,q,A.o),q,q,q,A.cw,A.bg,q,q,q),A.y,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.e1q(w,d,u),q,q,q,q,q,q,!1,A.a3))}return B.eX(q,F.mW,new B.C(A.bR,new B.a6(340,q,B.cj(n,q,q,q,q,q,A.ah,!0),q),q),q,q,q,q,q,A.dh,q,new B.bc(p,A.a1),q)},
$S:44}
C.e1q.prototype={
$0(){B.a8(this.b,!1).P(null)
var w=this.a
w.l(new C.e1p(w,this.c))
G.dI(800,"",120,-0.5,0.3,"square")},
$S:0}
C.e1p.prototype={
$0(){var w=this.a.d
this.b.C(w)
w.blV()},
$S:0}
C.e1n.prototype={
$1(d){return new C.Xq(this.a.d,null)},
$S:z+44}
C.e1o.prototype={
$0(){},
$S:0}
C.e1A.prototype={
$1(d){return new B.e5(new C.e1z(this.a),null)},
$S:18}
C.e1z.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=l.f,j=$.ajY(),i=k<11?j[k]:m,h=i==null,g=!h&&l.r.q(0,k),f=g?A.be:A.aI
k=B.aH(d,m,x.w).w
w=l.r
v=x.p
u=B.a([B.B(B.a([D.hbQ,A.b7,B.c(""+w.a+" of 11 done",m,m,m,m,m,m,B.o(m,m,f,m,m,m,m,m,m,m,m,12.5,m,m,A.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],v),A.m,m,A.e,A.j,0,m,m),A.P,B.bB(B.p(4),B.kn(A.bB,m,m,5,m,w.a/11,new B.lp(f,x.c)),A.ap),A.ad],v)
if(h)u.push(D.h2q)
else{h=f.j(0.1)
t=B.p(14)
s=B.M(f.j(0.5),A.r,1)
r=g?"\u2705":"\ud83c\udfaf"
r=B.c(r+" Now: "+i.a,m,m,m,m,m,m,Ak.X1,m,m,m)
q=B.c(g?"Well done! You did it.":i.b,m,m,m,m,m,m,A0.Fn,m,m,m)
p=g?"Next challenge \u25b6":"Skip this one"
u.push(B.r(m,B.x(B.a([r,A.at,q,new B.bJ(A.a9,m,m,B.bM(!1,B.c(p,m,m,m,m,m,m,B.o(m,m,f,m,m,m,m,m,m,m,m,m,m,m,A.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,!0,m,m,m,new C.e1x(l,e),m,m),m)],v),A.B,m,A.e,A.j,0,A.p),A.f,m,m,new B.q(h,m,s,t,m,m,A.o),m,m,m,m,A.bg,m,m,m))}u.push(A.Y)
for(o=0;o<11;++o){h=o===l.f?A.c.j(0.09):A.c.j(0.04)
t=new B.aL(12,12)
n=new B.az(o===l.f?f.j(0.6):A.ds,1,A.r,-1)
if(w.q(0,o))s="\u2705"
else s=o===l.f?"\ud83c\udfaf":"\u2b1c"
s=B.c(s,m,m,m,m,m,m,A.aZ7,m,m,m)
r=j[o]
q=w.q(0,o)?A.aF:A.c
u.push(B.ay(m,B.r(m,new B.c1(A.aK,A.e,A.j,A.m,m,A.p,m,0,B.a([s,A.ar,new B.bz(1,A.b6,B.c(r.a,m,m,m,m,m,m,new B.I(!0,q,m,m,m,m,13,A.F,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],v),m),A.f,m,m,new B.q(h,m,new B.bD(n,n,n,n),new B.bb(t,t,t,t),m,m,A.o),m,m,m,A.f7,A.nI,m,m,m),A.y,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.e1y(l,o,e),m,m,m,m,m,m,!1,A.a3))}return B.bo(!0,new B.cV(new B.b_(0,1/0,0,k.a.b*0.75),B.cj(u,m,m,A.wY,m,m,A.ah,!0),m),!0,!1,A.af,!0,!0)},
$S:78}
C.e1x.prototype={
$0(){var w=this.a
w.l(new C.e1v(w))
this.b.$1(new C.e1w())
w.Gd()},
$S:0}
C.e1v.prototype={
$0(){var w=this.a
$.ajY()
return w.f=Math.min(11,w.f+1)},
$S:0}
C.e1w.prototype={
$0(){},
$S:0}
C.e1y.prototype={
$0(){var w=this.a
w.l(new C.e1t(w,this.b))
this.c.$1(new C.e1u())
w.Gd()},
$S:0}
C.e1t.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.e1u.prototype={
$0(){},
$S:0}
C.e1G.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.e1H.prototype={
$0(){var w=0,v=B.j(x.H),u,t=this
var $async$$0=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:w=3
return B.b(B.l6("construction",""),$async$$0)
case 3:if(t.a.c==null){w=1
break}w=4
return B.b(B.a8(t.b,!1).cg(B.ek(new C.e1F(),!1,null,x.H)),$async$$0)
case 4:case 1:return B.h(u,v)}})
return B.i($async$$0,v)},
$S:1}
C.e1F.prototype={
$1(d){B.jx("construction")
return As.i_J()},
$S:z+45}
C.e1I.prototype={
$0(){return E.hLJ(this.a,"ELECTRONICS LAB",this.b,A.aI)},
$S:0}
C.e1J.prototype={
$0(){var w=this.a
return w.l(w.d.gd1C())},
$S:0}
C.e1K.prototype={
$0(){var w=this.a,v=w.d
w.l(v.gtG(v))
w.Gd()},
$S:0}
C.cNu.prototype={
$2(d,e){var w=null,v=this.a.gazO().x
v===$&&B.d()
return B.b4(w,w,w,new C.bcj(v,w),A.aw)},
$S:57}
C.cNt.prototype={
$3(d,e,f){var w=new B.aG($.T().r,A.ai,null,null,B.a([],x.v)),v=d.a,u=d.b,t=u-e
w.E(new B.b0(v,t))
w.E(new B.ct(v,u,v+e,u))
w.E(new B.ct(v,u,v,u+e))
w.E(new B.ct(v,u,v-e,u))
w.E(new B.ct(v,u,v,t))
w.E(new B.by())
t=B.K()
t.r=A.c.j(f).gp(0)
this.a.ae(w,t)},
$S:437}
C.h4N.prototype={
$3(d,e,f){return new C.WG(this.a,this.b,null)},
$C:"$3",
$R:3,
$S:z+46}
C.h4O.prototype={
$4(d,e,f,g){var w=x.a
return new B.dg(e,!1,B.iA(A.A,g,null,new B.bk(B.cP(A.co,e,null),new B.bp(0.85,1,w),w.k("bk<bP.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
C.dYO.prototype={
$0(){var w=this.a
w.e=this.b
w.y=0
w.z=w.gCk()},
$S:0}
C.dYP.prototype={
$0(){var w,v=this.a
v.e=0
w=this.c
v.y=A.n.F(A.n.F(this.b,w)+w,w)
v.z=v.gCk()},
$S:0}
C.dYZ.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.x=new B.k(v.a/u.a,v.b/u.b)
w.w=w.gCk()},
$S:0}
C.dYN.prototype={
$1(d){return new K.Jg(F.Tg[this.b],new C.dYM(this.a,d),null)},
$S:z+47}
C.dYM.prototype={
$0(){this.a.a=!0
B.a8(this.b,!1).eb()},
$S:0}
C.dZ_.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1},
$S:0}
C.dZ0.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.dYG.prototype={
$2(d,e){var w=null,v=this.a,u=v.f?v.gb20():w
return B.ay(A.c_,B.b4(w,w,w,v.cms(this.b),A.fY),A.y,!1,D.hKZ,u,w,w,w,new C.dYE(v),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.dYF(v,e),w,w,w,!1,A.a3)},
$S:35}
C.dYF.prototype={
$1(d){var w=this.b
return this.a.cFc(d.b,new B.au(B.aO(1/0,w.a,w.b),B.aO(1/0,w.c,w.d)))},
$S:55}
C.dYE.prototype={
$1(d){var w,v=d.d
if(v==null)v=0
if(Math.abs(v)>120&&this.a.OD()!=null){w=v<0?1:-1
this.a.aDB(w)}},
$S:36}
C.dYX.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.p(14),t=B.M(h?g:A.aX,A.r,1)
return B.ay(w,B.r(w,B.x(B.a([B.W(d,g,w,w,w,20),A.vU,B.c(e,w,w,w,w,w,w,B.o(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,w,w,A.kt,A.jZ,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a3)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:716}
C.dYT.prototype={
$0(){return this.a.aDB(-1)},
$S:0}
C.dYU.prototype={
$0(){return this.a.aDB(1)},
$S:0}
C.dYV.prototype={
$0(){return this.a.Ks(null)},
$S:0}
C.dYW.prototype={
$0(){return this.a.Ks(0)},
$S:0}
C.dZ1.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.dYS.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=B.p(t.b-5),q=t.a,p=q.e,o=t.c,n=p==null?q.c2c(o):q.bFu(o,p),m=x.p
p=B.a([B.qf(new B.mi(n,new B.b7(p,x.aC)),A.px,B.rz(),A.b4,A.b4,new C.dYQ())],m)
n=t.d
if(n){w=A.h.F(q.gCk(),12)<4
v=w?150:96
u=B.p(16)
m=B.a([A.ar],m)
if(w)m.push(D.bNU)
else m.push(A.b7)
m.push(B.r(s,s,A.f,s,s,new B.q(w?A.be:A.aD,s,s,s,s,s,A.a6),s,9,s,s,s,s,s,9))
m.push(A.ar)
p.push(B.ao(s,B.at(B.db(s,B.B(m,A.m,s,A.e,A.j,0,s,s),s,s,A.ej,new B.q(A.w,s,s,u,s,s,A.o),A.nD,s,28,s,s,s,s,s,v),s,s,s),s,s,0,0,10,s))}o=o.b
if(o===D.B7)p.push(B.ao(s,B.at(B.r(s,s,A.f,s,s,A.N6,s,11,s,s,s,s,s,11),s,s,s),s,s,0,0,10,s))
if(o===D.B8)p.push(B.ao(s,B.r(s,s,A.f,s,s,A.N6,s,9,s,s,s,s,s,9),s,s,s,22,10,s))
if(q.e!=null||n)p.push(B.ao(6,B.ay(s,B.at(B.r(s,s,A.f,s,s,new B.q(A.c.j(0.75),s,s,B.p(3),s,s,A.o),s,5,s,s,s,s,s,120),s,s,s),A.y,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dYR(q),s,s,s,s,s,s,!1,A.a3),s,s,0,0,s,s))
return B.bB(r,new B.an(A.a0,s,A.b_,A.t,p,s),A.ap)},
$S:390}
C.dYQ.prototype={
$2(d,e){var w=x.a
return new B.dg(e,!1,B.iA(A.A,d,null,new B.bk(e,new B.bp(0.92,1,w),w.k("bk<bP.T>"))),null)},
$S:349}
C.dYR.prototype={
$0(){return this.a.Ks(null)},
$S:0}
C.dYY.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,230),q=this.a
q=B.a([B.c(A.a.b4(A.n.v(B.d6(q)),2,"0")+":"+A.a.b4(A.n.v(B.fK(q)),2,"0"),s,s,s,s,s,s,A.w4,s,s,s),A.b7],x.p)
for(w=0;w<4;++w){v=new B.aL(1,1)
q.push(B.r(s,s,A.f,s,s,new B.q(A.c,s,s,new B.bb(v,v,v,v),s,s,A.o),s,4+w*2,s,D.bMr,s,s,s,3))}q.push(A.dt)
q.push(D.h6g)
q.push(A.b9)
v=B.M(A.ae,A.r,1)
u=B.p(4)
t=this.b
q.push(B.r(s,new B.bJ(A.a5,s,s,B.C9(A.A,B.r(s,s,A.f,s,s,new B.q(A.be,s,s,B.p(2),s,s,A.o),s,s,s,A5.HV,s,s,s,s),s,t/100),s),A.f,s,s,new B.q(s,s,v,u,s,s,A.o),s,12,s,s,s,s,s,26))
q.push(A.p4)
q.push(B.c(""+t+"%",s,s,s,s,s,s,D.fY4,s,s,s))
return new B.dy(A.dr,A.a5,A.f,new B.a6(r,s,B.B(q,A.m,s,A.e,A.j,0,s,s),s),s)},
$S:275}
C.dYL.prototype={
$0(){return this.a.Ks(A.d.c8(F.im,this.b))},
$S:0}
C.dYJ.prototype={
$0(){return this.a.Ks(0)},
$S:0}
C.dYK.prototype={
$2(d,e){var w,v,u,t,s=null,r=Math.max(e.b,216),q=B.a([],x.p)
for(w=B.cF(F.im,0,B.ds(4,"count",x.S),x.gD),v=w.$ti,w=new B.bN(w,w.gI(0),v.k("bN<ak.E>")),u=this.a,v=v.k("ak.E");w.A();){t=w.d
q.push(u.axE(t==null?v.a(t):t,50,!1))}return new B.dy(A.dr,A.A,A.f,new B.a6(r,s,B.B(q,A.m,s,A.tE,A.j,0,s,s),s),s)},
$S:275}
C.dYD.prototype={
$0(){return this.a.Ks(null)},
$S:0}
C.dYI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.w.j(0.55),l=this.a,k=l.f,j=k?112:10
if(k){k=l.c
k.toString
k=B.aH(k,A.c3,x.w).w.a.a>700}else k=!1
k=k?250:10
w=x.p
k=B.r(n,B.B(B.a([D.hkg,A.ar,B.E(B.c(this.b?"Navigation   Media   Climate":"File   Edit   View   Window   Help",n,1,A.eW,n,n,n,A.M0,n,n,n),1),B.c(A.a.b4(A.n.v(B.d6(new B.Y(Date.now(),0,!1))),2,"0")+":"+A.a.b4(A.n.v(B.fK(new B.Y(Date.now(),0,!1))),2,"0"),n,n,n,n,n,n,A.u4,n,n,n)],w),A.m,n,A.e,A.j,0,n,n),A.f,m,n,n,n,24,n,n,new B.R(j,0,k,0),n,n,n)
j=B.a([B.b4(n,n,n,new C.bz0(l.gCk(),this.c.d,n),A.aw)],w)
if(l.e!=null){if(l.f){m=l.c
m.toString
m=B.aH(m,A.e9,x.w).w.r.b+52}else m=12
v=B.p(10)
u=B.M(A.aX,A.r,1)
t=B.p(10)
s=B.ay(n,B.r(n,n,A.f,n,n,A.agk,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.dYH(l),n,n,n,n,n,n,!1,A.a3)
r=B.r(n,n,A.f,n,n,A.agq,n,12,n,n,n,n,n,12)
q=B.ay(n,B.r(n,n,A.f,n,n,D.bbj,n,12,n,n,n,n,n,12),A.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,l.gbbv(),n,n,n,n,n,n,!1,A.a3)
p=l.e
p.toString
p=B.a([s,A.eh,r,A.eh,q,A.ar,B.E(B.c(F.im[p].a,n,1,A.a2,n,n,n,A.X2,n,n,n),1)],w)
if(l.OD()!=null)s=!l.f||!l.r
else s=!1
if(s)p.push(l.aZV(19))
s=B.r(n,B.B(p,A.m,n,A.e,A.j,0,n,n),A.f,A.cq,n,n,n,26,n,n,A.fv,n,n,n)
r=l.e
r.toString
j.push(B.bT(0,new B.C(new B.R(26,m,26,58),B.r(n,B.bB(t,B.x(B.a([s,B.E(l.aQo(r),1)],w),A.m,n,A.e,A.j,0,A.p),A.ap),A.f,n,n,new B.q(A.w,n,u,v,D.dDX,n,A.o),n,n,n,n,n,n,n,n),n),0,0,0))}m=A.c.j(0.16)
v=B.p(18)
u=B.M(A.aX,A.r,1)
t=B.a([],w)
for(o=0;o<8;++o)t.push(new B.C(A.kt,l.axE(F.im[o],34,!1),n))
j.push(B.ao(8,B.at(B.r(n,B.B(t,A.m,n,A.e,A.O,0,n,n),A.f,n,n,new B.q(m,n,u,v,n,n,A.o),n,n,n,n,A.lk,n,n,n),n,n,n),n,n,0,0,n,n))
return B.r(n,B.x(B.a([k,B.E(new B.an(A.a0,n,A.b_,A.t,j,n),1)],w),A.m,n,A.e,A.j,0,A.p),A.f,A2.a0j,n,n,n,n,n,n,n,n,n,n)},
$S:83}
C.dYH.prototype={
$0(){return this.a.Ks(null)},
$S:0}
C.fvb.prototype={
$0(){return D.exd},
$S:z+48}
C.fvc.prototype={
$0(){return D.e4m},
$S:z+49}
C.fvd.prototype={
$0(){return D.dXG},
$S:z+50}
C.fve.prototype={
$0(){return D.e3I},
$S:z+51}
C.fvf.prototype={
$0(){return D.e9d},
$S:z+52}
C.fvg.prototype={
$0(){return D.et0},
$S:z+53}
C.fvh.prototype={
$0(){return D.ev9},
$S:z+54}
C.fvi.prototype={
$0(){return D.e8g},
$S:z+36}
C.coF.prototype={
$0(){return B.a8(this.a,!1).hQ()},
$S:0}
C.coG.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=(e.b-14)/2,i=x.p,h=B.a([],i)
for(w=$.hPN(),v=j*0.95,u=x.O,t=x.V,s=0;s<8;++s){r=w[s]
q=new B.aL(26,26)
p=r.e
o=B.a([r.d,p],u)
p=B.a([new B.ad(0,A.I,p.j(0.4),A.e_,16)],t)
n=B.c(r.c,k,k,k,k,k,k,Ar.X0,k,k,k)
m=B.c(r.a,k,k,k,k,k,k,D.fVY,k,k,k)
l=A.c.j(0.85)
h.push(B.ay(k,B.r(k,new B.an(A.a0,k,A.ac,A.t,B.a([new B.cS(k,-6,-6,k,k,k,n,k),new B.bJ(A.lx,k,k,B.x(B.a([m,A.cU,B.c(r.b,k,k,k,k,k,k,new B.I(!0,l,k,k,k,k,12,A.a7,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],i),A.B,k,A.e,A.O,0,A.p),k)],i),k),A.f,k,k,new B.q(k,k,k,new B.bb(q,q,q,q),p,new B.ab(A.aC,A.aH,A.x,o,k,k),A.o),k,v,k,k,A.bH,k,k,j),A.y,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.coE(d,r),k,k,k,k,k,k,!1,A.a3))}return B.bY(A.bE,h,A.bp,k,14,14)},
$S:168}
C.coE.prototype={
$0(){return B.a8(this.a,!1).cg(B.ek(new C.coD(this.b),!1,null,x.H))},
$S:0}
C.coD.prototype={
$1(d){return this.a.f.$0()},
$S:42}
C.eW1.prototype={
$0(){var w=this.a
return w.w=w.d[w.b8b(w.f)]},
$S:0}
C.eVY.prototype={
$0(){var w=this.a
w.w=""
w.r=9+A.d6.ag()*7},
$S:0}
C.eVX.prototype={
$0(){var w=this.a
w.d.push(this.b)
w.e.bQ(0,A.cx)
w.w=""},
$S:0}
C.eW_.prototype={
$0(){var w=this.a
return w.l(new C.eVZ(w,this.b))},
$S:0}
C.eVZ.prototype={
$0(){var w=this.a.d
if(w.length>2)A.d.cO(w,this.b)},
$S:0}
C.eW0.prototype={
$1(d){return this.a.b2y(0)},
$S:2}
C.e5a.prototype={
$0(){return C.K1("bell",B.a([0,5,9,12],x.t),1500,0.6)},
$S:0}
C.e5b.prototype={
$0(){},
$S:0}
C.e55.prototype={
$0(){var w=this.a,v=this.b
w.d=v
w.e=v*60
w.f=!1},
$S:0}
C.e57.prototype={
$0(){return this.a.b2A(this.b)},
$S:0}
C.e58.prototype={
$0(){var w=this.a
return w.l(new C.e56(w))},
$S:0}
C.e56.prototype={
$0(){var w=this.a
if(w.e<=0)w.e=w.d*60
w.f=!w.f},
$S:0}
C.e59.prototype={
$0(){var w=this.a
return w.b2A(w.d)},
$S:0}
C.dQ7.prototype={
$2(d,e){return d+e},
$S:73}
C.dQ8.prototype={
$0(){},
$S:0}
C.dQ2.prototype={
$2(d,e){return d+e},
$S:73}
C.dQ5.prototype={
$0(){var w=this.a
return w.l(new C.dQ4(w,this.b))},
$S:0}
C.dQ4.prototype={
$0(){var w=this.a
w.d=this.b
w.f=0
w.r=-1},
$S:0}
C.dQ6.prototype={
$0(){var w=this.a
return w.l(new C.dQ3(w))},
$S:0}
C.dQ3.prototype={
$0(){var w=this.a
w.e=!w.e
w.f=0
w.r=-1
w.w=0},
$S:0}
C.e0X.prototype={
$0(){return E.uP(this.b,this.a.d,"drawing")},
$S:0}
C.e0Y.prototype={
$1(d){var w=this.a
return w.l(new C.e0W(w,d))},
$S:50}
C.e0W.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aKZ(u,v,t))},
$S:0}
C.e0Z.prototype={
$1(d){var w=this.a
return w.l(new C.e0V(w,d))},
$S:17}
C.e0V.prototype={
$0(){return A.d.gak(this.a.e).c.push(this.b.b)},
$S:0}
C.e1_.prototype={
$1(d){var w=this.a
return w.l(new C.e0U(w,d))},
$S:24}
C.e0U.prototype={
$0(){var w=this.a,v=w.w,u=v?w.x:w.f,t=w.r
v=v?t*3:t
t=B.a([],x.g)
t.push(this.b.b)
return w.e.push(new C.aKZ(u,v,t))},
$S:0}
C.e10.prototype={
$0(){var w=this.a
return w.l(new C.e0T(w,this.b))},
$S:0}
C.e0T.prototype={
$0(){var w=this.a
w.f=this.b
w.w=!1},
$S:0}
C.e11.prototype={
$1(d){var w=this.a
return w.l(new C.e0S(w,d))},
$S:6}
C.e0S.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.e12.prototype={
$0(){var w=this.a
return w.l(new C.e0R(w))},
$S:0}
C.e0R.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.e13.prototype={
$0(){var w=this.a
return w.l(new C.e0Q(w))},
$S:0}
C.e0Q.prototype={
$0(){var w=this.a.e
if(w.length!==0)w.pop()},
$S:0}
C.e14.prototype={
$0(){var w=this.a
return w.l(A.d.gtG(w.e))},
$S:0}
C.e15.prototype={
$0(){var w=this.a
return w.l(new C.e0P(w))},
$S:0}
C.e0P.prototype={
$0(){var w=this.a
w.x=D.aCX[A.n.F(A.d.c8(D.aCX,w.x)+1,4)]},
$S:0}
C.epE.prototype={
$0(){return this.a.f.K(0,this.b)},
$S:0}
C.epF.prototype={
$0(){var w,v,u=this.a
if(u.c==null)return
w=x.t
C.K1("bell",B.a([0,4,7],w),500,0.45)
u.l(new C.epD(u,this.b,this.c))
v=u.r.a
u=u.e
u===$&&B.d()
if(v===u.length)C.K1("bell",B.a([0,4,7,12,16],w),1500,0.6)},
$S:11}
C.epD.prototype={
$0(){var w=this.a
w.r.u(0,B.a([this.b,this.c],x.t))
w.f.a6(0)},
$S:0}
C.epG.prototype={
$0(){var w=this.a
if(w.c==null)return
w.l(new C.epC(w))},
$S:11}
C.epC.prototype={
$0(){var w=this.a
w.f.a6(0)
w.x=!1},
$S:0}
C.epK.prototype={
$2(d,e){var w=null,v=this.a,u=v.f.q(0,e)||v.r.q(0,e)?1:0
return B.ay(w,B.lD(new C.epI(v,e),w,A.b4,A.px,w,w,new B.bp(0,u,x.a),x.i),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.epJ(v,e),w,w,w,w,w,w,!1,A.a3)},
$S:82}
C.epJ.prototype={
$0(){return this.a.ce6(this.b)},
$S:0}
C.epI.prototype={
$3(d,e,f){var w,v,u,t,s,r,q=this,p=null,o=e>0.5,n=B.dB(),m=n.a
m.$flags&2&&B.aj(m)
m[11]=0.001
n.fX(3.141592653589793*e)
m=B.p(16)
w=o?p:D.cds
if(o)v=q.a.r.q(0,q.b)?A.be.j(0.25):A.c.j(0.12)
else v=p
u=q.a
t=q.b
s=B.M(u.r.q(0,t)?A.be:A.aX,A.r,1)
if(o){r=B.dB()
r.fX(3.141592653589793)
u=u.e
u===$&&B.d()
r=B.fQ(A.A,B.c(u[t],p,p,p,p,p,p,H.acU,p,p,p),p,r,!0)
u=r}else u=D.hdk
return B.fQ(A.A,B.r(A.A,u,A.f,p,p,new B.q(v,p,s,m,p,w,A.o),p,p,p,p,p,p,p,p),p,n,!0)},
$S:106}
C.epL.prototype={
$0(){var w=this.a
return w.l(new C.epH(w,this.b))},
$S:0}
C.epH.prototype={
$0(){var w=this.a
w.d=this.b.a
w.av0()},
$S:0}
C.epM.prototype={
$0(){var w=this.a
return w.l(w.gbOe())},
$S:0}
C.eCM.prototype={
$0(){var w=this.a
w.r=!0
w.y="Watch\u2026"},
$S:0}
C.eCN.prototype={
$0(){var w=this.a
w.r=!1
w.y="Your turn!"},
$S:0}
C.eCK.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.eCL.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.eCJ(w))},
$S:11}
C.eCJ.prototype={
$0(){return this.a.f=-1},
$S:0}
C.eCO.prototype={
$0(){var w,v,u=this.a
u.w=!1
w=u.x
v=u.d.length-1
u.x=Math.max(w,v)
u.y="Oops! You got "+v+". Press Start to try again."},
$S:0}
C.eCP.prototype={
$0(){var w=this.a
return w.y="Great! "+w.d.length+" in a row"},
$S:0}
C.eCQ.prototype={
$0(){var w=this.a
if(w.c!=null&&w.w)w.b2z()},
$S:11}
C.eCR.prototype={
$0(){return this.a.cec(this.b)},
$S:0}
C.eRo.prototype={
$1(d){return B.v(d.h(0,1))+","},
$S:58}
C.eRx.prototype={
$3$big(d,e,f){var w=null,v=B.E(B.c(d,w,1,A.a2,w,w,w,B.o(w,w,A.aR,w,w,w,w,w,w,w,w,f?16:14,w,w,A.Q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
return new B.C(A.jZ,B.B(B.a([v,A.aa,new B.d0(1,A.c8,new B.dy(A.dr,A.A,A.f,B.c(e,w,w,w,w,w,w,B.o(w,w,A.c,w,w,w,w,w,w,w,w,f?30:18,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w),w)],x.p),A.m,w,A.e,A.j,0,w,w),w)},
$2(d,e){return this.$3$big(d,e,!1)},
$S:1924}
C.eRt.prototype={
$1(d){return this.a.l(new C.eRs())},
$S:2}
C.eRs.prototype={
$0(){},
$S:0}
C.eRu.prototype={
$0(){var w=this.a
return w.l(new C.eRr(w,this.b))},
$S:0}
C.eRr.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.eRv.prototype={
$1(d){var w=this.a
return w.l(new C.eRq(w,d))},
$S:6}
C.eRq.prototype={
$0(){return this.a.f=A.h.R(this.b)},
$S:0}
C.eRw.prototype={
$0(){var w=this.a
return w.l(new C.eRp(w))},
$S:0}
C.eRp.prototype={
$0(){var w=this.a
return w.r=!w.r},
$S:0}
C.eoj.prototype={
$0(){},
$S:0}
C.eok.prototype={
$0(){},
$S:0}
C.eoc.prototype={
$0(){var w=this.a
return w.l(new C.eob(w))},
$S:0}
C.eob.prototype={
$0(){var w=this.a,v=w.f.length,u=w.e
if(v!==u)w.f=B.c8(u,1,!1,x.S)
w.r=0.9
E.Y9("hat",0,0.6)},
$S:0}
C.eod.prototype={
$0(){var w=this.a
return w.l(new C.eoa(w))},
$S:0}
C.eoa.prototype={
$0(){this.a.y=1.1
E.mK("bell",36,200,0.4)},
$S:0}
C.eoe.prototype={
$0(){var w=this.a
return w.l(new C.eo9(w))},
$S:0}
C.eo9.prototype={
$0(){var w=this.a,v=w.z,u=w.Q,t=Math.min(v,u)
u=t+w.at.aL(Math.max(v,u)-t+1)
w.as=u
E.mK("bell",12+A.n.F(u,12),500,0.5)},
$S:0}
C.eof.prototype={
$0(){var w=this.a
return w.l(new C.eo8(w,this.b))},
$S:0}
C.eo8.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.eog.prototype={
$1(d){var w=this.a
return w.l(new C.eo7(w,d))},
$S:6}
C.eo7.prototype={
$0(){var w,v,u,t=this.a,s=t.e=A.h.R(this.b),r=J.eF(s,x.S)
for(w=t.f,v=w.length,u=0;u<s;++u)r[u]=v>u?w[u]:1
t.f=r},
$S:0}
C.eoh.prototype={
$1(d){var w=this.a
return w.l(new C.eo6(w,d))},
$S:6}
C.eo6.prototype={
$0(){return this.a.z=A.h.R(this.b)},
$S:0}
C.eoi.prototype={
$1(d){var w=this.a
return w.l(new C.eo5(w,d))},
$S:6}
C.eo5.prototype={
$0(){return this.a.Q=A.h.R(this.b)},
$S:0}
C.coB.prototype={
$0(){var w=this
return E.mK(w.a,w.b,w.c,w.d)},
$S:1};(function aliases(){var w=C.aOW.prototype
w.bAu=w.t
w=C.aO3.prototype
w.bzB=w.t
w=C.aO4.prototype
w.bzC=w.t
w=C.aO8.prototype
w.bzG=w.t
w=C.aPL.prototype
w.bBq=w.t
w=C.aOU.prototype
w.bAs=w.t
w=C.aAm.prototype
w.bwI=w.t
w=C.aAn.prototype
w.bwJ=w.t
w=C.aMB.prototype
w.by7=w.t
w=C.aOj.prototype
w.bzR=w.t
w=C.aO5.prototype
w.bzD=w.t
w=C.aOp.prototype
w.bzX=w.t
w=C.aON.prototype
w.bAl=w.t
w=C.aPe.prototype
w.bAN=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._static_0,u=a._instance_1u,t=a._instance_1i,s=a._instance_0i,r=a.installInstanceTearOff
w(C.aGY.prototype,"gaz9","c9j",1)
v(C,"ix9","c8M",3)
var q
u(q=C.aFw.prototype,"gciA","ciB",22)
w(q,"gc9V","b14",1)
w(C.aFy.prototype,"gcbE","cbF",1)
t(C.aFO.prototype,"gcbM","cbN",39)
w(q=C.aK7.prototype,"gcCe","cCf",1)
w(q,"gcbO","a0a",1)
w(q,"gcnc","cnd",1)
w(q,"gcbK","a09",3)
w(q,"gcbL","afO",3)
w(q=C.aGX.prototype,"gbLp","abe",3)
w(q,"gcmu","b4G",1)
w(q,"gcq9","ait",3)
s(q,"gcbQ","afP",3)
s(q=C.a6u.prototype,"gtG","a6",1)
u(q,"gd_7","apz",0)
u(q,"gcWx","N3",0)
w(q,"gd1C","blV",1)
r(C.akV.prototype,"gccc",0,5,null,["$5"],["lN"],41,0,0)
w(q=C.aG_.prototype,"gccd","cce",1)
w(q,"gct2","aiO",3)
w(q,"gciT","ah8",3)
w(q,"gcAc","ajT",3)
w(q=C.aFS.prototype,"gc4E","ae0",3)
w(q,"gbbv","cGG",1)
w(q,"gb20","cci",1)
w(q=C.aHt.prototype,"gce7","ce8",1)
s(q,"gce5","b2y",1)
w(C.aGJ.prototype,"gbOe","av0",1)
s(C.aH6.prototype,"gce9","cea",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(B.aF,[C.amb,C.Hi,C.vD,C.aVg,C.a5n,C.bdt,C.c8N,C.yR,C.Dt,C.o1,C.bef,C.Bm,C.bwt,C.qK,C.rw,C.Dx,C.a0i,C.agL,C.a2x,C.DI,C.adE,C.adW,C.afQ,C.H5,C.el,C.u7,C.ach,C.adq,C.a6u,C.nd,C.beg,C.h8,C.mr,C.bxN,C.aKZ])
u(B.hi,[C.fNB,C.fBn,C.fJB,C.fJC,C.fNy,C.fNz,C.eku,C.ekN,C.exb,C.ewJ,C.ewK,C.ewL,C.ewM,C.ewN,C.ewO,C.ewP,C.ewQ,C.ewH,C.ewI,C.ewG,C.ex6,C.ex7,C.ex8,C.dPE,C.dPG,C.dPJ,C.dPU,C.c8O,C.c8P,C.fuv,C.fuw,C.fux,C.fuE,C.fuF,C.fuG,C.dRH,C.dRo,C.dRI,C.dRj,C.dRe,C.dRg,C.dRm,C.dRz,C.dRx,C.dRy,C.dRw,C.dRt,C.dRv,C.f9Q,C.f9p,C.f9q,C.f9x,C.f9E,C.f9N,C.f9m,C.dsC,C.dsD,C.dsz,C.dsA,C.dsB,C.dsE,C.dsF,C.dsG,C.dsH,C.dsI,C.dsJ,C.dsK,C.dsL,C.dsM,C.ew7,C.ew8,C.ew9,C.ewa,C.ew5,C.ew6,C.ewC,C.ewe,C.ewg,C.ew0,C.ewy,C.eww,C.ewx,C.ewv,C.ewu,C.ew2,C.bRn,C.bRy,C.bRt,C.bRz,C.bRB,C.bRo,C.bRm,C.bRG,C.bRu,C.bRx,C.bRw,C.bRv,C.bLH,C.h_A,C.h_D,C.h_B,C.bLm,C.bLh,C.bLf,C.bLF,C.bLx,C.bLy,C.bLw,C.bLz,C.bL5,C.bL7,C.bL3,C.bKU,C.bKV,C.bKW,C.fuH,C.fuI,C.fuJ,C.fuu,C.fuK,C.fut,C.fuL,C.fuy,C.fus,C.fuz,C.fur,C.fuA,C.fuq,C.fuB,C.fuo,C.fup,C.fuC,C.fum,C.fun,C.fuD,C.ful,C.e1B,C.e1C,C.e1r,C.e1n,C.e1A,C.e1F,C.cNt,C.h4N,C.h4O,C.dYN,C.dYF,C.dYE,C.dYX,C.coD,C.eW0,C.e0Y,C.e0Z,C.e1_,C.e11,C.epI,C.eRo,C.eRx,C.eRt,C.eRv,C.eog,C.eoh,C.eoi])
u(B.j2,[C.fNA,C.ekz,C.ekx,C.ewS,C.ex4,C.dRf,C.dRC,C.dXI,C.f9T,C.f9U,C.f9w,C.f9J,C.f9K,C.f9F,C.f9L,C.f9l,C.ew3,C.ew4,C.ewB,C.ewt,C.ewi,C.bRA,C.bRC,C.bRE,C.bRp,C.bRr,C.bLI,C.bLG,C.cw_,C.h_C,C.bLe,C.bLg,C.bLD,C.bLC,C.bL4,C.e1z,C.cNu,C.dYG,C.dYS,C.dYQ,C.dYY,C.dYK,C.dYI,C.coG,C.dQ7,C.dQ2,C.epK])
u(B.ah,[C.Xq,C.XL,C.Wd,C.Wk,C.OP,C.aK6,C.XK,C.akT,C.WW,C.aA1,C.WG,C.Yg,C.X2,C.We,C.WV,C.XE,C.XQ,C.Y7,C.XD])
u(B.ai,[C.bnA,C.aOW,C.aO3,C.aO8,C.aFO,C.aPL,C.aOU,C.aAm,C.bAZ,C.aMB,C.aOj,C.aPe,C.aOp,C.aO5,C.bn1,C.aGJ,C.aH6,C.bof,C.aON])
u(B.iJ,[C.eks,C.ekt,C.ekF,C.ekG,C.ekB,C.ekA,C.ekC,C.eky,C.ekD,C.ekw,C.ekE,C.ekv,C.ekJ,C.ekI,C.ekK,C.ekH,C.ekL,C.ekM,C.ekO,C.exa,C.exc,C.exd,C.ewU,C.ewT,C.ewR,C.ex_,C.ex0,C.ewX,C.ex1,C.ewW,C.ex2,C.ex3,C.ewV,C.ex5,C.ewZ,C.ex9,C.ewY,C.dQ0,C.dQ_,C.dPB,C.dPC,C.dPD,C.dQ1,C.dPF,C.dPH,C.dPI,C.dPK,C.dPy,C.dPz,C.dPA,C.dPR,C.dPS,C.dPT,C.dPQ,C.dPV,C.dPP,C.dPW,C.dPO,C.dPX,C.dPN,C.dPY,C.dPM,C.dPZ,C.dPL,C.dRl,C.dRk,C.dRp,C.dRh,C.dRi,C.dRq,C.dRr,C.dRs,C.dRn,C.dRd,C.dRB,C.dRA,C.dRD,C.dRE,C.dRF,C.dRu,C.dRG,C.cYu,C.dXG,C.dXF,C.dXH,C.fuW,C.fuX,C.fuY,C.fuZ,C.fv_,C.fv0,C.fv1,C.fv2,C.fv3,C.f9S,C.f9R,C.f9z,C.f9y,C.f9o,C.f9n,C.f9r,C.f9u,C.f9t,C.f9v,C.f9s,C.f9H,C.f9G,C.f9I,C.f9A,C.f9M,C.f9D,C.f9O,C.f9C,C.f9P,C.f9B,C.ewc,C.ew1,C.ewb,C.evY,C.ewd,C.ewf,C.evZ,C.ew_,C.ewA,C.ewz,C.ewq,C.ewr,C.ews,C.ewm,C.ewn,C.ewl,C.ewo,C.ewk,C.ewp,C.ewj,C.ewh,C.dsy,C.bRD,C.bRF,C.bRq,C.bRs,C.bLj,C.bLk,C.bLi,C.bLl,C.bLn,C.bL8,C.bL9,C.bLd,C.bLa,C.bLb,C.bLc,C.bLE,C.bKJ,C.bLu,C.bLv,C.bLs,C.bLt,C.bLp,C.bLq,C.bLr,C.bLA,C.bLo,C.bLB,C.bKK,C.bL6,C.bKR,C.bKQ,C.bKS,C.bKT,C.bKP,C.bKX,C.bKO,C.bKY,C.bKZ,C.bL_,C.bL0,C.bKN,C.bL1,C.bKM,C.bL2,C.bKL,C.e1s,C.e1D,C.e1E,C.e1q,C.e1p,C.e1o,C.e1x,C.e1v,C.e1w,C.e1y,C.e1t,C.e1u,C.e1G,C.e1H,C.e1I,C.e1J,C.e1K,C.dYO,C.dYP,C.dYZ,C.dYM,C.dZ_,C.dZ0,C.dYT,C.dYU,C.dYV,C.dYW,C.dZ1,C.dYR,C.dYL,C.dYJ,C.dYD,C.dYH,C.fvb,C.fvc,C.fvd,C.fve,C.fvf,C.fvg,C.fvh,C.fvi,C.coF,C.coE,C.eW1,C.eVY,C.eVX,C.eW_,C.eVZ,C.e5a,C.e5b,C.e55,C.e57,C.e58,C.e56,C.e59,C.dQ8,C.dQ5,C.dQ4,C.dQ6,C.dQ3,C.e0X,C.e0W,C.e0V,C.e0U,C.e10,C.e0T,C.e0S,C.e12,C.e0R,C.e13,C.e0Q,C.e14,C.e15,C.e0P,C.epE,C.epF,C.epD,C.epG,C.epC,C.epJ,C.epL,C.epH,C.epM,C.eCM,C.eCN,C.eCK,C.eCL,C.eCJ,C.eCO,C.eCP,C.eCQ,C.eCR,C.eRs,C.eRu,C.eRr,C.eRq,C.eRw,C.eRp,C.eoj,C.eok,C.eoc,C.eob,C.eod,C.eoa,C.eoe,C.eo9,C.eof,C.eo8,C.eo7,C.eo6,C.eo5,C.coB])
t(C.bBa,C.aOW)
t(C.aGY,C.bBa)
u(B.mY,[C.bkx,C.bex,C.bvP,C.bd9,C.bus,C.btS,C.bdQ,C.btU,C.bxX,C.bkv,C.akV,C.bcj,C.bz0,C.agE,C.bzc,C.btT,C.bp1])
t(C.aO4,C.aO3)
t(C.aFw,C.aO4)
t(C.bAW,C.aO8)
t(C.aFy,C.bAW)
u(B.m0,[C.Ly,C.a2l,C.Kw])
u(B.av,[C.buR,C.agY,C.afM,C.RG,C.bvn,C.aaf,C.bgD])
t(C.aK7,C.aPL)
t(C.bku,B.oT)
t(C.aGX,C.aOU)
t(C.aAn,C.aAm)
t(C.akU,C.aAn)
t(C.aG_,C.bAZ)
t(C.bck,C.aMB)
t(C.aFS,C.aOj)
t(C.bBh,C.aPe)
t(C.aHt,C.bBh)
t(C.bB0,C.aOp)
t(C.bna,C.bB0)
t(C.bAV,C.aO5)
t(C.bmK,C.bAV)
t(C.bB7,C.aON)
t(C.bnJ,C.bB7)
w(C.aOW,B.cl)
w(C.bBa,E.nX)
w(C.aO3,B.cl)
w(C.aO4,E.nX)
w(C.aO8,B.cl)
w(C.bAW,E.nX)
w(C.aPL,B.f3)
w(C.aOU,B.cl)
w(C.aAm,B.cl)
w(C.aAn,E.nX)
w(C.aMB,B.cl)
v(C.bAZ,B.eS)
w(C.aOj,B.cl)
w(C.aO5,B.cl)
w(C.bAV,E.nX)
w(C.aOp,B.cl)
w(C.bB0,E.nX)
w(C.aON,B.cl)
w(C.bB7,E.nX)
w(C.aPe,B.cl)
w(C.bBh,E.nX)})()
B.ja(b.typeUniverse,JSON.parse('{"Xq":{"ah":[],"w":[]},"bnA":{"ai":["Xq"]},"XL":{"ah":[],"w":[]},"aGY":{"ai":["XL"]},"bkx":{"aC":[]},"Wd":{"ah":[],"w":[]},"aFw":{"ai":["Wd"]},"Wk":{"ah":[],"w":[]},"aFy":{"ai":["Wk"]},"bex":{"aC":[]},"agY":{"av":[],"w":[]},"afM":{"av":[],"w":[]},"aK6":{"ah":[],"w":[]},"OP":{"ah":[],"w":[]},"aFO":{"ai":["OP"]},"buR":{"av":[],"w":[]},"RG":{"av":[],"w":[]},"bvP":{"aC":[]},"bvn":{"av":[],"w":[]},"bd9":{"aC":[]},"aK7":{"ai":["aK6"]},"bus":{"aC":[]},"btS":{"aC":[]},"bdQ":{"aC":[]},"btU":{"aC":[]},"bxX":{"aC":[]},"XK":{"ah":[],"w":[]},"bku":{"aC":[]},"aGX":{"ai":["XK"]},"bkv":{"aC":[]},"akV":{"aC":[]},"akT":{"ah":[],"w":[]},"akU":{"ai":["akT"]},"WW":{"ah":[],"w":[]},"aA1":{"ah":[],"w":[]},"aG_":{"ai":["WW"],"eS":[]},"bck":{"ai":["aA1"]},"bcj":{"aC":[]},"WG":{"ah":[],"w":[]},"aFS":{"ai":["WG"]},"bz0":{"aC":[]},"agE":{"aC":[]},"aaf":{"av":[],"w":[]},"Yg":{"ah":[],"w":[]},"X2":{"ah":[],"w":[]},"We":{"ah":[],"w":[]},"WV":{"ah":[],"w":[]},"XE":{"ah":[],"w":[]},"XQ":{"ah":[],"w":[]},"Y7":{"ah":[],"w":[]},"XD":{"ah":[],"w":[]},"aHt":{"ai":["Yg"]},"bzc":{"aC":[]},"bna":{"ai":["X2"]},"btT":{"aC":[]},"bmK":{"ai":["We"]},"bn1":{"ai":["WV"]},"bp1":{"aC":[]},"aGJ":{"ai":["XE"]},"aH6":{"ai":["XQ"]},"bof":{"ai":["Y7"]},"bnJ":{"ai":["XD"]},"bgD":{"av":[],"w":[]}}'))
var y={d:'Honest note: no machine can make energy from nothing. A "free energy" or never-stopping machine does not exist, because energy can only be changed from one kind to another. But you CAN make electricity without a battery by catching energy that is already around you: sunlight, wind, moving water, or your own muscles. That is what this design does.',f:"free energy|free electric|perpetual|forever|infinite|unlimited|over.?unity|never.?(stop|end|run out)|no fuel|magnet motor"}
var x=(function rtii(){var w=B.as
return{c:w("lp<u?>"),G:w("u"),J:w("bl<n,F>"),Q:w("dc<n>"),Z:w("Z"),I:w("rU"),M:w("N<dn>"),l:w("N<a5i>"),h:w("N<a5n>"),V:w("N<ad>"),O:w("N<u>"),F:w("N<Y>"),D:w("N<ax<aF>>"),x:w("N<Z>"),E:w("N<af<n>>"),b:w("N<af<F>>"),U:w("N<af<G?>>"),B:w("N<a7<n,aF>>"),g:w("N<k>"),bz:w("N<u7>"),v:w("N<hd>"),eZ:w("N<+(n,n)>"),fT:w("N<+(F,w)>"),L:w("N<+(G,n)>"),u:w("N<+(G,G)>"),r:w("N<+(n,n,Z)>"),e:w("N<+(n,F,F,G)>"),o:w("N<+(n,G,n,G)>"),d:w("N<+(n,n,F,F,a7<n,F>)>"),_:w("N<vD>"),fQ:w("N<ach>"),s:w("N<n>"),cF:w("N<aw>"),X:w("N<KN>"),p:w("N<w>"),bL:w("N<adq>"),fH:w("N<lh>"),a_:w("N<adE>"),cB:w("N<o1>"),ba:w("N<adW>"),eW:w("N<Dx>"),fY:w("N<a0i>"),ac:w("N<afQ>"),cd:w("N<DI>"),fr:w("N<agL>"),e4:w("N<a2x>"),au:w("N<aKZ>"),f7:w("N<O>"),n:w("N<F>"),t:w("N<G>"),dS:w("N<aC?>"),fs:w("N<u7?>"),bN:w("N<G?>"),gJ:w("cA<akU>"),A:w("cA<ai<ah>>"),bF:w("af<u>"),gl:w("af<Y>"),ew:w("af<aF>"),j:w("af<@>"),P:w("a7<n,@>"),f:w("a7<@,@>"),bd:w("P<el,n>"),fR:w("P<+(F,w),w>"),w:w("iL"),gA:w("vd"),gD:w("wF"),k:w("cr"),K:w("aF"),Y:w("u7"),C:w("el"),N:w("n"),bO:w("aw"),a:w("bp<F>"),W:w("b7<n>"),aC:w("b7<G?>"),dg:w("ei<rw>"),m:w("bdt"),a2:w("Dt"),f3:w("rw"),es:w("H5"),q:w("lk"),y:w("O"),i:w("F"),z:w("@"),S:w("G"),R:w("af<@>?"),cK:w("aF?"),T:w("n?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b5W=new B.dn(0,0.1)
D.b8e=new C.aVg(0,0,0)
D.N_=new C.aVg(0,0.5,0)
D.b8N=new B.az(A.be,1,A.r,-1)
D.baa=new B.b_(16,1/0,16,1/0)
D.baj=new B.b_(0,1/0,0,210)
D.bsh=new B.u(1,0.10588235294117647,0.12549019607843137,0.18823529411764706,A.q)
D.dEb=w([D.bsh,Av.akE],x.O)
D.eOV=new B.c_(A.FP,1.1,A.x,null,0,D.dEb,null,null)
D.bar=new B.q(null,null,null,null,null,D.eOV,A.o)
D.bbj=new B.q(A.bn,null,null,null,null,null,A.a6)
D.fJY=new B.I(!0,null,null,null,null,null,19,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hlH=new B.D("\u26a1",null,D.fJY,null,null,null,null,null,null,null,null,null)
D.bg_=new B.cx(A.A,null,null,D.hlH,null)
D.aZ4=new B.I(!0,A.bV,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hbm=new B.D("Tap a part below to put it on the board.\nThen drag from a round dot on one part to a dot on another to join them with a wire.",null,D.aZ4,null,A.K,null,null,null,null,null,null,null)
D.eGX=new B.C(A.nL,D.hbm,null)
D.bga=new B.cx(A.A,null,null,D.eGX,null)
D.h1u=new B.D("Tap a part below to put it on the board.\nDrag from the right dot of one part to another to connect them.",null,D.aZ4,null,A.K,null,null,null,null,null,null,null)
D.eHV=new B.C(A.HP,D.h1u,null)
D.bgT=new B.cx(A.A,null,null,D.eHV,null)
D.ahl=new B.u(1,0.054901960784313725,0.058823529411764705,0.0784313725490196,A.q)
D.bkI=new B.u(1,1,0.16470588235294117,0.10196078431372549,A.q)
D.bl_=new B.u(0.9333333333333333,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bmh=new B.u(0.9490196078431372,0.2627450980392157,0.0784313725490196,0.027450980392156862,A.q)
D.bmo=new B.u(1,0.16470588235294117,0.16470588235294117,0.2,A.q)
D.bmK=new B.u(1,1,0.4196078431372549,0.4196078431372549,A.q)
D.boN=new B.u(1,0.043137254901960784,0.10588235294117647,0.30196078431372547,A.q)
D.bpX=new B.u(1,1,0.9686274509803922,0.8,A.q)
D.bqH=new B.u(1,1,0.47843137254901963,0.09411764705882353,A.q)
D.ajK=new B.u(1,0.06666666666666667,0.06666666666666667,0.0784313725490196,A.q)
D.brK=new B.u(1,1,0.5411764705882353,0.5411764705882353,A.q)
D.ak9=new B.u(1,0.043137254901960784,0.047058823529411764,0.06274509803921569,A.q)
D.aki=new B.u(1,0.7137254901960784,0.7333333333333333,0.7607843137254902,A.q)
D.btM=new B.u(1,0.14901960784313725,0.14901960784313725,0.16862745098039217,A.q)
D.akJ=new B.u(1,0.08235294117647059,0.08235294117647059,0.09411764705882353,A.q)
D.bvO=new B.u(1,0.3568627450980392,0.16470588235294117,0.26666666666666666,A.q)
D.bvW=new B.u(0.9490196078431372,0.09019607843137255,0.09019607843137255,0.10196078431372549,A.q)
D.bws=new B.u(1,0.24705882352941178,0.2901960784313726,0.22745098039215686,A.q)
D.wJ=new B.u(1,0.0196078431372549,0.027450980392156862,0.0392156862745098,A.q)
D.byA=new B.u(1,0.0196078431372549,0.043137254901960784,0.1411764705882353,A.q)
D.aml=new B.u(1,0.5411764705882353,0.5215686274509804,0.5019607843137255,A.q)
D.bEt=new B.bh(11e6)
D.bGi=new B.R(10,6,10,2)
D.bGk=new B.R(10,8,0,10)
D.bH_=new B.R(12,8,6,10)
D.bH2=new B.R(12,8,8,8)
D.bH8=new B.R(14,0,14,22)
D.bHa=new B.R(14,0,14,30)
D.bIe=new B.R(16,4,16,28)
D.bIy=new B.R(18,10,18,16)
D.bLm=new B.R(4,4,8,2)
D.bLV=new B.R(8,14,8,12)
D.bM5=new B.R(8,6,8,8)
D.bMr=new B.R(0,0,1.5,0)
D.b80=new B.Er(26,"saturation")
D.bMK=new B.rN(A.cG,D.b80,null,A.Ga)
D.bML=new B.h3(A.I,11)
D.bMP=new B.h3(A.I,30)
D.h0B=new B.D("REACTION LAB",null,Al.ad6,null,null,null,null,A.a2,null,1,null,null)
D.bMY=new B.bz(1,A.b6,D.h0B,null)
D.h4G=new B.D("\ud83d\udce2 NGMY Ads",null,A.u4,null,null,null,null,A.eW,null,1,null,null)
D.bNU=new B.bz(1,A.b6,D.h4G,null)
D.h_f=new B.D("Wire selected",null,A.ha,null,null,null,null,null,null,null,null,null)
D.bO5=new B.bz(1,A.b6,D.h_f,null)
D.arD=new B.Z(62712,"MaterialIcons",!1)
D.bUs=new B.Z(62908,"MaterialIcons",!1)
D.bW3=new B.Z(983122,"MaterialIcons",!1)
D.bWh=new B.Z(983247,"MaterialIcons",!1)
D.bWx=new B.Z(983443,"MaterialIcons",!1)
D.bWP=new B.Z(983616,"MaterialIcons",!1)
D.bW2=new B.Z(983117,"MaterialIcons",!1)
D.c_F=new B.ae(D.bW2,28,A.c,null,null,null)
D.c_W=new B.ae(A.j4,18,null,null,null,null)
D.c22=new B.ae(A.nT,null,A.ae,null,null,null)
D.c2c=new B.ae(A.a4M,21,A.ae,null,null,null)
D.c32=new B.ae(A.eS,17,A.ae,null,null,null)
D.c5M=new B.ae(A.j4,21,A.ae,null,null,null)
D.c6g=new B.ae(A.ey,20,A.c7,null,null,null)
D.c7f=new B.ae(A.e7,null,A.aW,null,null,null)
D.dBF=w([A.dc,A.dx,A.dc],x.O)
D.avp=new B.ab(A.a5,A.a9,A.x,D.dBF,null,null)
D.dax=w([A.bN,A.bq],x.O)
D.caC=new B.ab(A.aY,A.b0,A.x,D.dax,null,null)
D.caQ=new B.ab(A.aY,A.b0,A.x,A.a7m,null,null)
D.dwQ=w([F.Gh,A6.amw],x.O)
D.cbv=new B.ab(A.aY,A.b0,A.x,D.dwQ,null,null)
D.d7P=w([A.pi,A.jd],x.O)
D.cbA=new B.ab(A.aY,A.b0,A.x,D.d7P,null,null)
D.dae=w([A.cT,A.aD],x.O)
D.avA=new B.ab(A.aY,A.b0,A.x,D.dae,null,null)
D.duF=w([A.cR,A.ju,A.bq],x.O)
D.cbT=new B.ab(A.a5,A.a9,A.x,D.duF,null,null)
D.dHd=w([A.cR,A.bN,A.bq],x.O)
D.cc0=new B.ab(A.a5,A.a9,A.x,D.dHd,null,null)
D.duN=w([A.cv,A.cq],x.O)
D.avB=new B.ab(A.aY,A.b0,A.x,D.duN,null,null)
D.aFC=w([A.cT,N.mX],x.O)
D.ccs=new B.ab(A.aY,A.b0,A.x,D.aFC,null,null)
D.ccI=new B.ab(A.aY,A.b0,A.x,U.avU,null,null)
D.cds=new B.ab(A.aC,A.aH,A.x,A.Th,null,null)
D.bxi=new B.u(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.q)
D.bsw=new B.u(1,0.0392156862745098,0.0392156862745098,0.043137254901960784,A.q)
D.dk5=w([D.bxi,D.bsw],x.O)
D.cdv=new B.ab(A.aY,A.b0,A.x,D.dk5,null,null)
D.cdE=new B.ab(A.aY,A.b0,A.x,H.aEW,null,null)
D.am2=new B.u(1,0.043137254901960784,0.043137254901960784,0.047058823529411764,A.q)
D.bwU=new B.u(1,0.22745098039215686,0.22745098039215686,0.23921568627450981,A.q)
D.dDA=w([D.am2,D.bwU,D.am2],x.O)
D.cdK=new B.ab(A.a5,A.a9,A.x,D.dDA,null,null)
D.bwm=new B.u(1,0.788235294117647,0.6509803921568628,0.4196078431372549,A.q)
D.bxa=new B.u(1,0.5450980392156862,0.4196078431372549,0.22745098039215686,A.q)
D.cT2=w([A.OF,D.bwm,D.bxa],x.O)
D.cdO=new B.ab(A.aY,A.b0,A.x,D.cT2,null,null)
D.cG9=w([A.df,A.jr],x.O)
D.ce2=new B.ab(A.aY,A.b0,A.x,D.cG9,null,null)
D.cTK=w([A.cR,A.j0,A.cR],x.O)
D.ce9=new B.ab(A.a5,A.a9,A.x,D.cTK,null,null)
D.bA3=new B.u(1,0.07058823529411765,0.0784313725490196,0.10196078431372549,A.q)
D.cGX=w([F.aht,D.bA3],x.O)
D.ced=new B.ab(A.aY,A.b0,A.x,D.cGX,null,null)
D.ceR=w([0,4,7],x.t)
D.ceS=w([0,4,7,12],x.t)
D.ceT=w([0,4,7,4],x.t)
D.aEB=w([A.hf,A.z_],x.O)
D.aE4=w([A.f6,A.cW],x.O)
D.aCn=w([A.bj,A.e3],x.O)
D.d0X=w([A.aW,A.df],x.O)
D.dwe=w([A.cc,A.m2],x.O)
D.aBN=w([A.cS,A.jV],x.O)
D.d6s=w([A.bQ,A.aM],x.O)
D.cfe=w([D.aEB,D.aE4,A.a6x,D.aCn,D.d0X,A.a6t,A.a6J,D.dwe,D.aBN,D.d6s],B.as("N<af<u>>"))
D.cjV=w([120,220,380],x.t)
D.cnF=w([12,16,19,24],x.t)
D.cnR=w([1400,800,450,2400],x.t)
D.cwn=w([250,450,900,1500],x.t)
D.bk2=new B.u(1,0.9647058823529412,0.8274509803921568,0.7215686274509804,A.q)
D.bwJ=new B.u(1,0.8862745098039215,0.6823529411764706,0.5254901960784314,A.q)
D.bup=new B.u(1,0.7450980392156863,0.5411764705882353,0.4,A.q)
D.bAI=new B.u(1,0.5529411764705883,0.3568627450980392,0.24313725490196078,A.q)
D.btA=new B.u(1,0.3686274509803922,0.23529411764705882,0.1568627450980392,A.q)
D.aB1=w([D.bk2,D.bwJ,D.bup,D.bAI,D.btA],x.O)
D.f9_=new B.y(-25,A.aD)
D.eXW=new B.y(25,A.bA)
D.cGf=w([D.f9_,D.eXW],B.as("N<+(F,u)>"))
D.cNP=w([50,25,75],x.t)
D.cTC=w([0,5,10,15,18,20,25],x.t)
D.d1g=w([900,500,250,1600],x.t)
D.d5D=w([A.bj,A.bG,A.bd,A.bj],x.O)
D.a6o=w([A.aA,A.bv,A.bn,A.aI,A.oq],x.O)
D.d7s=w([A.aD,A.aA,A.cS,A.bv,A.bn,A.cD,A.cl,A.bG,A.ZY],x.O)
D.a6r=w([0.04,0.17,0.3],x.n)
D.ftz=new C.vD("Small engine","Light, but weak. Fine on small moons.",0.2,0.6)
D.ftF=new C.vD("Medium engine","A good all-rounder.",0.3,0.9)
D.ftE=new C.vD("Big engine","Strong enough for heavy planets, but heavy and thirsty.",0.5,1.6)
D.Jj=w([D.ftz,D.ftF,D.ftE],x._)
D.eV3=new B.y(6,"Easy")
D.eVS=new B.y(8,"Medium")
D.eQw=new B.y(10,"Hard")
D.d9e=w([D.eV3,D.eVS,D.eQw],x.L)
D.aCM=w([0.55,0.78,1],x.n)
D.aCX=w([A.c,A.h0,A.pl,A.aD],x.O)
D.aD4=w([A.bn,A.aA,A.bv,A.dx],x.O)
D.ftw=new C.vD("Radar","Shows your height above the ground.",0.1,0)
D.ftx=new C.vD("Gyroscope","Keeps the rocket upright by itself.",0.2,0)
D.ftu=new C.vD("Parachute","Slows you in air. Useless on the Moon, where there is none.",0.15,0)
D.aDd=w([D.ftw,D.ftx,D.ftu],x._)
D.dfy=w([-29.5,28.5],x.n)
D.dfE=w([A.bq,A.cn,F.NV,A.cv],x.O)
D.dfZ=w([47,100,220,470,1000],x.n)
D.dhs=w([0,0.32,0.62,1],x.n)
D.dhx=w([A.cR,A.j0,A.cR,A.cv],x.O)
D.Ks={volts:0}
D.a8p=new B.bl(D.Ks,[3],x.J)
D.KY=new B.dX(["b","battery",0.2,0.3,D.a8p])
D.eAJ={on:0}
D.dNC=new B.bl(D.eAJ,[1],x.J)
D.F5=new B.dX(["s","switch",0.5,0.3,D.dNC])
D.fr7=new B.dX(["l","bulb",0.8,0.3,A.jj])
D.daI=w([D.KY,D.F5,D.fr7],x.d)
D.F3=new B.aY(["b",0,"s",0])
D.fpX=new B.aY(["s",1,"l",0])
D.aUz=new B.aY(["l",1,"b",1])
D.duV=w([D.F3,D.fpX,D.aUz],x.o)
D.da2=w(["flashlight","torch","bulb","light","lamp"],x.s)
D.ePD=new C.nd("Flashlight","A battery pushes current round a loop. The switch closes the loop and the bulb glows. Flip the switch to turn it on.",D.daI,D.duV,D.da2)
D.aOa={ohms:0}
D.aLC=new B.bl(D.aOa,[220],x.J)
D.fqw=new B.dX(["r","resistor",0.5,0.3,D.aLC])
D.fro=new B.dX(["d","led",0.8,0.3,A.jj])
D.dyu=w([D.KY,D.fqw,D.fro],x.d)
D.fp_=new B.aY(["b",0,"r",0])
D.fpP=new B.aY(["r",1,"d",0])
D.fp7=new B.aY(["d",1,"b",1])
D.dJ_=w([D.fp_,D.fpP,D.fp7],x.o)
D.dyX=w(["led","diode","indicator"],x.s)
D.ePK=new C.nd("Safe LED","An LED burns out with too much current, so a resistor goes in the loop to hold the current back.",D.dyu,D.dJ_,D.dyX)
D.a9X={level:0}
D.dMW=new B.bl(D.a9X,[0.2],x.J)
D.fqD=new B.dX(["p","pot",0.5,0.3,D.dMW])
D.fqF=new B.dX(["m","motor",0.8,0.3,A.jj])
D.db4=w([D.KY,D.fqD,D.fqF],x.d)
D.foZ=new B.aY(["b",0,"p",0])
D.fpK=new B.aY(["p",1,"m",0])
D.fpE=new B.aY(["m",1,"b",1])
D.dDT=w([D.foZ,D.fpK,D.fpE],x.o)
D.duy=w(["fan","motor","spin","dimmer"],x.s)
D.ePB=new C.nd("Electric fan","Current through a motor turns its coil into a magnet that spins. A dimmer knob changes how fast.",D.db4,D.dDT,D.duy)
D.a8k=new B.bl(D.a9X,[0.9],x.J)
D.aUI=new B.dX(["s","solar",0.25,0.3,D.a8k])
D.aUH=new B.dX(["l","bulb",0.75,0.3,A.jj])
D.de8=w([D.aUI,D.aUH],x.d)
D.fpU=new B.aY(["s",0,"l",0])
D.fpz=new B.aY(["l",1,"s",1])
D.dbW=w([D.fpU,D.fpz],x.o)
D.dEI=w(["solar","sun","without battery","no battery","free"],x.s)
D.ePE=new C.nd("Sun-powered lamp","A solar panel turns light into electricity with no battery at all. More light, brighter bulb.",D.de8,D.dbW,D.dEI)
D.frt=new B.dX(["c","crank",0.25,0.3,D.a8k])
D.dsx=w([D.frt,D.aUH],x.d)
D.fp2=new B.aY(["c",0,"l",0])
D.fpy=new B.aY(["l",1,"c",1])
D.dte=w([D.fp2,D.fpy],x.o)
D.dsK=w(["crank","dynamo","alternator","generator","hand","bicycle","pedal"],x.s)
D.ePA=new C.nd("Hand-crank light","Turning a crank spins a magnet inside a coil of wire. That makes electricity, like a dynamo or an alternator. Tap the crank to spin it.",D.dsx,D.dte,D.dsK)
D.dMV=new B.bl(D.a9X,[0.7],x.J)
D.fqK=new B.dX(["t","turbine",0.25,0.3,D.dMV])
D.fqu=new B.dX(["m","motor",0.75,0.3,A.jj])
D.dm3=w([D.fqK,D.fqu],x.d)
D.fq4=new B.aY(["t",0,"m",0])
D.fpF=new B.aY(["m",1,"t",1])
D.dkR=w([D.fq4,D.fpF],x.o)
D.drb=w(["wind","turbine","windmill","water","hydro"],x.s)
D.ePx=new C.nd("Wind-powered motor","The wind turns the blades, the blades turn a generator, and the electricity spins a motor. No battery.",D.dm3,D.dkR,D.drb)
D.aLz=new B.bl(D.Ks,[9],x.J)
D.ab5=new B.dX(["b","battery",0.2,0.3,D.aLz])
D.aUF=new B.dX(["r","radio",0.8,0.3,A.jj])
D.dFn=w([D.ab5,D.F5,D.aUF],x.d)
D.fpZ=new B.aY(["s",1,"r",0])
D.aUB=new B.aY(["r",1,"b",1])
D.ceu=w([D.F3,D.fpZ,D.aUB],x.o)
D.dDE=w(["radio","music","listen"],x.s)
D.ePJ=new C.nd("Pocket radio","A 9 volt battery powers a radio. Radio waves in the air are caught by the aerial and turned into sound.",D.dFn,D.ceu,D.dDE)
D.dO1=new B.bl(D.Ks,[12],x.J)
D.aUE=new B.dX(["b","battery",0.2,0.3,D.dO1])
D.fr8=new B.dX(["t","tv",0.8,0.3,A.jj])
D.daK=w([D.aUE,D.F5,D.fr8],x.d)
D.fq_=new B.aY(["s",1,"t",0])
D.aUC=new B.aY(["t",1,"b",1])
D.dwi=w([D.F3,D.fq_,D.aUC],x.o)
D.dFk=w(["tv","television","screen","watch"],x.s)
D.ePu=new C.nd("Television","A TV needs more power than a torch. Twelve volts light up its screen of tiny coloured dots.",D.daK,D.dwi,D.dFk)
D.fqY=new B.dX(["z","buzzer",0.8,0.3,A.jj])
D.cQd=w([D.KY,D.F5,D.fqY],x.d)
D.fq0=new B.aY(["s",1,"z",0])
D.fqn=new B.aY(["z",1,"b",1])
D.d4D=w([D.F3,D.fq0,D.fqn],x.o)
D.dBN=w(["bell","buzzer","alarm","doorbell","sound"],x.s)
D.ePG=new C.nd("Doorbell","Press the switch and current flows through the buzzer, which shakes to make a sound.",D.cQd,D.d4D,D.dBN)
D.fqE=new B.dX(["h","heater",0.8,0.3,A.jj])
D.dpH=w([D.ab5,D.F5,D.fqE],x.d)
D.fpW=new B.aY(["s",1,"h",0])
D.fpg=new B.aY(["h",1,"b",1])
D.d5y=w([D.F3,D.fpW,D.fpg],x.o)
D.czF=w(["heater","toaster","heat","hot","kettle","warm"],x.s)
D.ePv=new C.nd("Toaster","A heater coil resists the current, so it gets hot and glows orange. Toasters, kettles and hair dryers all work like this.",D.dpH,D.d5y,D.czF)
D.fra=new B.dX(["s","solar",0.2,0.25,D.a8k])
D.dO6=new B.bl(D.aOa,[100],x.J)
D.frd=new B.dX(["r","resistor",0.55,0.25,D.dO6])
D.frm=new B.dX(["c","capacitor",0.85,0.25,A.jj])
D.fqA=new B.dX(["q","resistor",0.55,0.6,D.aLC])
D.frb=new B.dX(["d","led",0.85,0.6,A.jj])
D.dvG=w([D.fra,D.frd,D.frm,D.fqA,D.frb],x.d)
D.fpV=new B.aY(["s",0,"r",0])
D.fpO=new B.aY(["r",1,"c",0])
D.fp4=new B.aY(["c",1,"s",1])
D.fp3=new B.aY(["c",0,"q",0])
D.fpN=new B.aY(["q",1,"d",0])
D.fp8=new B.aY(["d",1,"c",1])
D.div=w([D.fpV,D.fpO,D.fp4,D.fp3,D.fpN,D.fp8],x.o)
D.drM=w(["capacitor","store","charge","flash"],x.s)
D.ePI=new C.nd("Solar flash","A solar panel slowly fills a capacitor with charge, like a tank. The capacitor keeps the LED lit for a moment even in the shade.",D.dvG,D.div,D.drM)
D.fqN=new B.dX(["b","battery",0.15,0.3,D.a8p])
D.frv=new B.dX(["l1","bulb",0.5,0.3,A.jj])
D.fqV=new B.dX(["l2","bulb",0.85,0.3,A.jj])
D.d8y=w([D.fqN,D.frv,D.fqV],x.d)
D.foY=new B.aY(["b",0,"l1",0])
D.fpu=new B.aY(["l1",1,"l2",0])
D.fpv=new B.aY(["l2",1,"b",1])
D.dmV=w([D.foY,D.fpu,D.fpv],x.o)
D.dF2=w(["series","two bulbs","dim"],x.s)
D.ePy=new C.nd("Two bulbs in a row","Bulbs wired one after another share the push, so each one is dimmer. Add the second bulb and watch.",D.d8y,D.dmV,D.dF2)
D.eB5={volts:0,charge:1}
D.dOa=new B.bl(D.eB5,[1.5,0],x.J)
D.frj=new B.dX(["b","battery",0.75,0.3,D.dOa])
D.d7Q=w([D.aUI,D.frj],x.d)
D.fpT=new B.aY(["s",0,"b",0])
D.fp1=new B.aY(["b",1,"s",1])
D.diP=w([D.fpT,D.fp1],x.o)
D.drY=w(["charge","rechargeable","flat","recharge"],x.s)
D.ePw=new C.nd("Charge a flat battery","A 1.5 V battery starts flat. A solar panel pushes current into it (+ to +, \u2212 to \u2212) and the charge bar fills up. When it is full, take it off the panel and use it to run a bulb or a calculator.",D.d7Q,D.diP,D.drY)
D.dO0=new B.bl(D.Ks,[4.5],x.J)
D.fqG=new B.dX(["b","battery",0.2,0.3,D.dO0])
D.aUD=new B.dX(["p","phone",0.8,0.3,A.jj])
D.dlR=w([D.fqG,D.F5,D.aUD],x.d)
D.fpY=new B.aY(["s",1,"p",0])
D.ab4=new B.aY(["p",1,"b",1])
D.dAx=w([D.F3,D.fpY,D.ab4],x.o)
D.dCh=w(["phone","charger","usb","mobile"],x.s)
D.ePC=new C.nd("Phone charger","A phone charges with 4 to 7 volts. A 4.5 V battery does it. Nine volts would burn it out!",D.dlR,D.dAx,D.dCh)
D.fqr=new B.dX(["f","fan",0.8,0.3,A.jj])
D.crI=w([D.KY,D.fqr],x.d)
D.foX=new B.aY(["b",0,"f",0])
D.fpe=new B.aY(["f",1,"b",1])
D.d6b=w([D.foX,D.fpe],x.o)
D.dux=w(["fan","cool","air","wind"],x.s)
D.ePL=new C.nd("Cooling fan","A motor turns the blades. More volts, faster fan. It works either way round.",D.crI,D.d6b,D.dux)
D.fr1=new B.dX(["b","battery",0.15,0.2,D.a8p])
D.fqs=new B.dX(["a","ammeter",0.5,0.2,A.jj])
D.fqq=new B.dX(["l","bulb",0.85,0.2,A.jj])
D.fr3=new B.dX(["v","voltmeter",0.5,0.6,A.jj])
D.dsi=w([D.fr1,D.fqs,D.fqq,D.fr3],x.d)
D.foV=new B.aY(["b",0,"a",0])
D.foT=new B.aY(["a",1,"l",0])
D.fq8=new B.aY(["v",0,"l",0])
D.fq9=new B.aY(["v",1,"l",1])
D.diH=w([D.foV,D.foT,D.aUz,D.fq8,D.fq9],x.o)
D.dIZ=w(["meter","measure","volt","amp","current","power","watt"],x.s)
D.ePH=new C.nd("Measure a bulb","The ammeter is in the loop (in a row with the bulb) to read the current. The voltmeter goes across the bulb to read its volts. Multiply them to get the watts!",D.dsi,D.diH,D.dIZ)
D.fry=new B.dX(["b","battery",0.15,0.2,D.aLz])
D.fqM=new B.dX(["t","tv",0.55,0.2,A.jj])
D.aLA=new B.bl(D.Ks,[5],x.J)
D.fqx=new B.dX(["c","buck",0.4,0.5,D.aLA])
D.fqO=new B.dX(["p","phone",0.8,0.5,A.jj])
D.dfN=w([D.fry,D.fqM,D.fqx,D.fqO],x.d)
D.fp0=new B.aY(["b",0,"t",0])
D.aUx=new B.aY(["b",0,"c",0])
D.aUy=new B.aY(["c",1,"p",0])
D.dlO=w([D.fp0,D.aUC,D.aUx,D.aUy,D.ab4],x.o)
D.ddG=w(["phone and tv","reduce","step down","converter","buck","one battery","tv and phone","lower voltage"],x.s)
D.ePz=new C.nd("Phone and TV on one battery","The TV needs 9 volts, but a phone burns out above 7. A step-down converter takes the 9 V down to 5 V for the phone, so one battery runs both. The TV takes the 9 V straight from the battery.",D.dfN,D.dlO,D.ddG)
D.fqz=new B.dX(["c","buck",0.5,0.3,D.aLA])
D.d5k=w([D.aUE,D.fqz,D.aUD],x.d)
D.dbe=w([D.aUx,D.aUy,D.ab4],x.o)
D.cDe=w(["safe","charger","adapter","usb","lower","reduce"],x.s)
D.ePt=new C.nd("Safe phone charger","A 12 V battery would burn the phone. The step-down converter brings 12 V down to 5 V, which is what a phone wants.",D.d5k,D.dbe,D.cDe)
D.fqT=new B.dX(["d","diode",0.5,0.3,A.jj])
D.dnb=w([D.ab5,D.fqT,D.aUF],x.d)
D.foW=new B.aY(["b",0,"d",0])
D.fp9=new B.aY(["d",1,"r",0])
D.cSP=w([D.foW,D.fp9,D.aUB],x.o)
D.ddi=w(["diode","protect","backwards","one way"],x.s)
D.ePF=new C.nd("Protect with a diode","A diode lets electricity go one way only, so a battery put in backwards cannot hurt the radio. It uses up about 0.7 V.",D.dnb,D.cSP,D.ddi)
D.Ty=w([D.ePD,D.ePK,D.ePB,D.ePE,D.ePA,D.ePx,D.ePJ,D.ePu,D.ePG,D.ePv,D.ePI,D.ePy,D.ePw,D.ePC,D.ePL,D.ePH,D.ePz,D.ePt,D.ePF],B.as("N<nd>"))
D.i0b=new C.Hi("Moon",1.62,A.cR,"The Moon has only one sixth of Earth's gravity, so landing is gentle.")
D.i09=new C.Hi("Mars",3.71,A.aA,"Mars has about 38 percent of Earth's gravity.")
D.i0c=new C.Hi("Mercury",3.7,A.lD,"Mercury is small, so its gravity is like Mars.")
D.i06=new C.Hi("Venus",8.87,A.aW,"Venus is almost as heavy as Earth, with strong gravity.")
D.i08=new C.Hi("Earth",9.81,A.aI,"On Earth gravity is strong, and the air also slows you down.")
D.i0a=new C.Hi("Neptune",11.15,A.dx,"Neptune pulls a little harder than Earth.")
D.i07=new C.Hi("Jupiter",24.79,A.cS,"Jupiter is so heavy that you would weigh two and a half times as much!")
D.tz=w([D.i0b,D.i09,D.i0c,D.i06,D.i08,D.i0a,D.i07],B.as("N<Hi>"))
D.dit=w(["A motor that works without a battery","Free electricity","A radio with no battery","A night light that charges in the day","A hand-powered torch","A TV","A doorbell","A wind-powered fan"],x.s)
D.dje=w([0.2,0.5,0.8],x.n)
D.b4F=new C.Ly(0,"accordion")
D.d6z=w([A.jC,A.zY,A.zK],x.x)
D.df9=w(["Mail","SMS","Ad"],x.s)
D.d7k=w(["Lands in the inbox","Texts the phone","Shows on the feed"],x.s)
D.hZl=new C.Bm(D.b4F,"MESSAGE FUNNEL","Panels fold out of each other, one hinge at a time",D.aEB,D.d6z,D.df9,D.d7k)
D.aeU=new C.Ly(1,"flip")
D.drG=w([A.ts,A.DM,A.r9],x.x)
D.dlx=w(["Unlock","Verify","Secure"],x.s)
D.d5f=w(["Opens the door","Checks the key","Locks it safe"],x.s)
D.hZk=new C.Bm(D.aeU,"VAULT UNLOCK","Locked panels flip over to reveal what is inside",D.aE4,D.drG,D.dlx,D.d5f)
D.b4G=new C.Ly(2,"towers")
D.dk7=w([A.DC,A.tu,A.jD],x.x)
D.djw=w(["Save","Grow","Earn"],x.s)
D.cTQ=w(["","",""],x.s)
D.hZm=new C.Bm(D.b4G,"GROWTH SKYLINE","Solid towers rise from the floor and light up",A.a6x,D.dk7,D.djw,D.cTQ)
D.aeV=new C.Ly(3,"assemble")
D.dsO=w([A.pR,A.hy,A.e7],x.x)
D.deo=w(["Launch","Charge","Shine"],x.s)
D.doF=w(["Lifts off","Powers up","Lights the sky"],x.s)
D.hZo=new C.Bm(D.aeV,"ORBIT ASSEMBLY","Pieces spiral in from all sides and lock together",D.aCn,D.dsO,D.deo,D.doF)
D.b4H=new C.Ly(4,"carousel")
D.dsy=w([A.bd,A.eB],x.O)
D.dfk=w([A.n2,A.as6,A.R9],x.x)
D.d93=w(["Explore","Discover","Learn"],x.s)
D.dlZ=w(["Go anywhere","Find something new","Know more each day"],x.s)
D.hZj=new C.Bm(D.b4H,"SPIN CAROUSEL","Cards swing around a glowing ring, front card shines",D.dsy,D.dfk,D.d93,D.dlZ)
D.b4I=new C.Ly(5,"burst")
D.djr=w([A.i1,A.wD],x.O)
D.d7d=w([A.kv,A.n0,A.hA],x.x)
D.d7C=w(["Cheer","Win","Love"],x.s)
D.dab=w(["Make some noise","First place","Share the joy"],x.s)
D.hZn=new C.Bm(D.b4I,"POP BURST","Cards pop in with a shockwave and a burst of sparks",D.djr,D.d7d,D.d7C,D.dab)
D.aDM=w([D.hZl,D.hZk,D.hZm,D.hZo,D.hZj,D.hZn],B.as("N<Bm>"))
D.fjd=new B.aR("skin","Skin",U.as8)
D.fkY=new B.aR("muscle","Muscles",A.QH)
D.fkA=new B.aR("organ","Organs",A.hA)
D.bU9=new B.Z(62747,"MaterialIcons",!1)
D.fkL=new B.aR("bone","Skeleton",D.bU9)
D.fl5=new B.aR("vessel","Blood vessels",A.pS)
D.dkd=w([D.fjd,D.fkY,D.fkA,D.fkL,D.fl5],x.r)
D.fty=new C.vD("Simple legs","Light. Land gently.",0.15,0.2)
D.ftA=new C.vD("Shock legs","Springs soak up a harder landing.",0.3,0.28)
D.ftD=new C.vD("Airbags","Bounce safely at higher speed and survive a tilt.",0.4,0.34)
D.E5=w([D.fty,D.ftA,D.ftD],x._)
D.fog=new B.aY(["beat",0.18,0.28,0])
D.fq1=new B.aY(["burst",0.7,0.2,0])
D.fqe=new B.aY(["delay",0.45,0.5,1])
D.fpH=new B.aY(["ripple",0.75,0.6,3])
D.de3=w([D.fog,D.fq1,D.fqe,D.fpH],x.e)
D.dqW=w([S.l3,O.KW,F.VX],x.u)
D.hWb=new C.H5("First spark","A clock lights a burst and a ripple",D.de3,D.dqW)
D.fpd=new B.aY(["beat",0.15,0.3,1])
D.fmp=new B.aY(["ripple",0.62,0.15,0])
D.fqa=new B.aY(["delay",0.4,0.45,0])
D.foK=new B.aY(["ripple",0.7,0.45,0])
D.foa=new B.aY(["delay",0.4,0.7,1])
D.fpL=new B.aY(["shake",0.75,0.75,0])
D.dGr=w([D.fpd,D.fmp,D.fqa,D.foK,D.foa,D.fpL],x.e)
D.eRG=new B.y(2,4)
D.aU7=new B.y(4,5)
D.dii=w([S.l3,O.KW,F.VX,D.eRG,D.aU7],x.u)
D.hWd=new C.H5("Heartbeat","Two thumps, then a shake",D.dGr,D.dii)
D.fon=new B.aY(["dice",0.15,0.7,1])
D.fqi=new B.aY(["echo",0.4,0.7,0])
D.foF=new B.aY(["comet",0.7,0.5,4])
D.fq2=new B.aY(["burst",0.72,0.2,1])
D.fpa=new B.aY(["burst",0.3,0.25,0])
D.foo=new B.aY(["pop",0.55,0.85,0])
D.cze=w([D.fon,D.fqi,D.foF,D.fq2,D.fpa,D.foo],x.e)
D.eR_=new B.y(1,3)
D.eR0=new B.y(1,4)
D.aU3=new B.y(0,5)
D.dss=w([S.l3,Q.vP,D.eR_,D.eR0,D.aU3],x.u)
D.hWc=new C.H5("Fireworks","Dice launch comets that burst in colour",D.cze,D.dss)
D.fox=new B.aY(["beat",0.15,0.2,2])
D.fpq=new B.aY(["chance",0.4,0.2,0])
D.fok=new B.aY(["ball",0.7,0.12,3])
D.fo2=new B.aY(["chance",0.4,0.5,1])
D.fqg=new B.aY(["ball",0.3,0.08,1])
D.fnh=new B.aY(["ripple",0.7,0.55,3])
D.csa=w([D.fox,D.fpq,D.fok,D.fo2,D.fqg,D.fnh],x.e)
D.eRH=new B.y(2,5)
D.cPX=w([S.l3,Q.vP,O.aaU,F.VY,D.eRH],x.u)
D.hWa=new C.H5("Rain","Balls fall at random and splash",D.csa,D.cPX)
D.fpr=new B.aY(["beat",0.12,0.45,2])
D.fq3=new B.aY(["toggle",0.38,0.2,0])
D.fqc=new B.aY(["wash",0.7,0.15,4])
D.fom=new B.aY(["count3",0.38,0.45,0])
D.fq5=new B.aY(["burst",0.72,0.4,0])
D.fpb=new B.aY(["light",0.55,0.7,1])
D.fo3=new B.aY(["pop",0.8,0.8,4])
D.dvE=w([D.fpr,D.fq3,D.fqc,D.fom,D.fq5,D.fpb,D.fo3],x.e)
D.eSf=new B.y(3,6)
D.cvn=w([S.l3,Q.vP,O.aaU,F.VY,D.aU3,D.eSf],x.u)
D.hW8=new C.H5("Disco","A beat drives lights, washes and bursts",D.dvE,D.cvn)
D.fqm=new B.aY(["button",0.12,0.2,0])
D.fnJ=new B.aY(["delay",0.34,0.2,1])
D.fql=new B.aY(["light",0.56,0.2,1])
D.fqb=new B.aY(["delay",0.56,0.45,1])
D.fpt=new B.aY(["ball",0.34,0.6,0])
D.fo1=new B.aY(["delay",0.34,0.8,1])
D.fmf=new B.aY(["burst",0.7,0.8,5])
D.cfg=w([D.fqm,D.fnJ,D.fql,D.fqb,D.fpt,D.fo1,D.fmf],x.e)
D.eUy=new B.y(5,6)
D.dBY=w([S.l3,Q.vP,F.VX,F.VY,D.aU7,D.eUy],x.u)
D.hW9=new C.H5("Domino","Tap the button and watch it run down the line",D.cfg,D.dBY)
D.aE8=w([D.hWb,D.hWd,D.hWc,D.hWa,D.hW8,D.hW9],B.as("N<H5>"))
D.dq9=w([0.05,0.15,0.25],x.n)
D.dr9=w([1.5,3,4.5,9,12],x.n)
D.fho=new B.aR("dice","Dice",A.to)
D.fiK=new B.aR("coin","Coin",O.zS)
D.fl0=new B.aR("num","Number",A.A0)
D.dro=w([D.fho,D.fiK,D.fl0],x.r)
D.drs=w(["skin","muscle","organ","bone","vessel"],x.s)
D.aEe=w([A.c7,A.aW,A.be,A.aI,A.bj,A.cc,A.cS,A.f6],x.O)
D.dsA=w([A.cc,A.aI,A.eN,A.be],x.O)
D.dtN=w([],x.h)
D.eII=new C.el("battery","Battery","\ud83d\udd0b",A.be,"Pushes electric charge round a loop. Tap it to change how many volts it has. More volts means a stronger push.","Two different metals sit in a chemical paste. The chemicals swap electrons between the metals, and that makes a voltage.")
D.eIO=new C.el("solar","Solar panel","\u2600\ufe0f",A.bv,"Makes electricity from light, with no battery. Use the light slider: more sunshine means more volts.","Slices of silicon. When light hits them it knocks electrons loose, and a layer on each side pushes them one way.")
D.eJs=new C.el("crank","Hand crank","\ud83d\udd04",A.cS,"A generator you turn by hand. Tap it again and again: the faster you spin it, the more volts it makes.","A magnet spins inside a coil of copper wire. A moving magnet pushes electrons along the wire. This is how an alternator or dynamo works.")
D.eJ4=new C.el("turbine","Wind turbine","\ud83c\udf2c\ufe0f",A.aI,"A generator turned by the wind. Change the wind strength to change the volts.","Blades catch the wind and turn a shaft joined to a generator, the same coil-and-magnet idea as a dynamo.")
D.eIA=new C.el("buck","Step-down converter","\ud83d\udd3d",A.f6,"Brings the volts DOWN to the number you choose (3, 5, 6 or 9 V), so a gadget that needs few volts is safe on a big battery. The + (left) dot is the input from the battery. The right dot is the output to the gadget. More volts must go in than come out.","A fast switch chops the power into tiny pulses, and a coil and capacitor smooth them out to a lower voltage. Very little energy is wasted as heat.")
D.eJ2=new C.el("regulator","5 V regulator","\ud83e\uddca",A.bQ,"Always gives out 5 volts, whatever bigger battery you use. The + (left) dot is the input. It turns the extra volts into HEAT, so it gets hot if the gadget takes a lot of current. Great for a phone, too hot for a big load.","A transistor acts like a tap that closes more when too many volts arrive, and a tiny circuit checks the output many times a second.")
D.eJx=new C.el("diode","Diode","\u27a1\ufe0f",A.aW,"Lets electricity go one way only (left to right). It uses up about 0.7 volts. Put it in a loop so a battery connected backwards cannot hurt a gadget.","A join between two kinds of crystal that electrons can cross in one direction but not the other.")
D.eJe=new C.el("ldr","Light sensor","\ud83c\udf1e",A.eN,"A resistor that changes with light: in the dark it holds the current back, in bright light it lets more through. Tap it and move the Light slider.","A flat disc of a special material (cadmium sulfide) that frees more electrons when light hits it.")
D.eIT=new C.el("switch","Switch","\ud83c\udf9a\ufe0f",A.bj,"Opens or closes the loop. Electricity only flows round a closed loop. Tap it to flip it.","Two metal contacts. Flipping the lever makes them touch, or pulls them apart.")
D.eJu=new C.el("fuse","Fuse","\ud83e\uddef",A.c7,"A safety part. If too much current flows, its thin wire melts and the loop breaks, which stops fires.","A very thin strip of metal inside a glass tube. It heats up and melts when the current is too high.")
D.eIs=new C.el("pot","Dimmer knob","\ud83c\udf9b\ufe0f",A.f6,"A resistor you can change. Turn it to let less or more current through, like a volume control.","A strip of resistive material with a sliding contact that touches it at different places.")
D.eJf=new C.el("resistor","Resistor","\u3030\ufe0f",A.aW,"Holds back the current, which protects other parts. Tap it to change its size in ohms.","A tiny rod of carbon or a thin metal film, with coloured stripes that tell you its ohms.")
D.eJh=new C.el("bulb","Light bulb","\ud83d\udca1",A.eN,"Glows when current heats its thin wire. It is made for 3 volts. Much more and it burns out!","A very thin coil of tungsten wire in a glass bulb with no air, so it can glow white hot without burning.")
D.eIQ=new C.el("led","LED","\ud83d\udd34",A.aA,"A light that uses very little power. It only works one way round, and it burns out without a resistor to protect it.","A tiny chip of special crystal. When electrons cross the join in the chip they give off light.")
D.eIU=new C.el("motor","Motor","\u2699\ufe0f",A.bQ,"Turns electricity into spinning. More current spins it faster. It is the reverse of a generator.","Coils of wire become magnets when current flows, and they push and pull against fixed magnets to make a shaft turn.")
D.eJb=new C.el("buzzer","Buzzer","\ud83d\udd14",A.cc,"Makes a sound when current flows through it.","A thin metal disc is pulled and released many times a second by electric pulses. That shakes the air as sound.")
D.eIJ=new C.el("heater","Heater","\ud83d\udd25",A.cS,"Turns electricity into heat. Toasters and kettles work like this. More power makes it glow hotter.","A long coil of special wire that resists the current. The current has to push through it, and that makes it hot.")
D.eJ6=new C.el("capacitor","Capacitor","\ud83e\udeab",A.cu,"Stores electric charge like a tiny rechargeable tank. It fills up from a battery, then can give the charge back.","Two sheets of metal foil, rolled up with a thin plastic sheet between them.")
D.eIZ=new C.el("radio","Radio","\ud83d\udcfb",A.oq,"Needs about 3 volts or more. When it has power it picks up stations and plays them.","An aerial catches invisible radio waves. A tuner picks one station, and a chip turns it back into sound for the speaker.")
D.eIW=new C.el("tv","Samsung Neo QLED 8K","\ud83d\udcfa",A.bd,"Needs 5.5 to 13.5 volts and the + (left) dot towards the battery +. When it switches on it shows NGMY animation channels. Tap it 3 times quickly to open the big screen.","Millions of tiny red, green and blue lights, called pixels, that glow at different strengths to make every colour.")
D.eIz=new C.el("voltmeter","Voltmeter","\ud83e\udded",A.bs,"Measures volts. Wire it across a part (one dot each side) to read how many volts that part gets. It never goes in the loop itself.","A very sensitive coil on a needle, behind a huge resistor so almost no current is stolen from the circuit.")
D.eIG=new C.el("ammeter","Ammeter","\ud83d\udcdf",A.aW,"Measures how much current is flowing. It goes IN the loop, one after another with the part you are measuring. Never wire it straight across a battery!","A coil on a needle with a tiny resistor, so the current passes through it almost freely.")
D.eIM=new C.el("fan","Fan","\ud83c\udf00",A.aI,"Spins its blades when it gets 2 to 9 volts. More volts, faster spin. Works either way round.","A small motor turns plastic blades that push the air.")
D.eJz=new C.el("speaker","Speaker","\ud83d\udd0a",A.cc,"Plays a sound when powered (1.5 to 9 volts). The + dot goes to the battery +.","A coil and magnet shake a paper cone back and forth. The cone pushes the air to make sound.")
D.eJo=new C.el("clock","Digital clock","\u23f0",A.be,"Shows the real time once it has 2.5 to 7 volts. Too many volts and it burns out. The + dot goes to the battery +.","A quartz crystal ticks exactly 32,768 times a second, and a chip counts the ticks to show the time.")
D.eJ1=new C.el("calculator","Calculator","\ud83e\uddee",A.Nt,"Sips power: it works from 1.2 to 4.8 volts. A 9 volt battery would burn it out. The + dot goes to the battery +.","A tiny chip does the sums and a liquid-crystal screen shows the numbers. A little solar cell can power it.")
D.eIF=new C.el("phone","iPhone 18 Pro Max","\ud83d\udcf1",A.cu,"The newest iPhone with a Dynamic Island. Tap it 3 times for the big phone, 4 times to make it bigger. It charges when it gets 4 to 7 volts (a USB charger gives 5). Too little and it will not charge; too much and it burns. The + dot goes to the battery +.","A lithium battery is filled slowly by a charging chip that keeps the voltage just right.")
D.eJy=new C.el("router","WiFi router","\ud83d\udcf6",A.f6,"Needs 8 to 14 volts. Its lights blink when it is working. The + dot goes to the battery +.","A small computer plus a radio that sends and receives the internet through the air.")
D.eJB=new C.el("siren","Siren","\ud83d\udea8",A.aA,"A loud alarm that needs 5 to 13.5 volts. Lights flash and the sound goes up and down. The + dot goes to the battery +.","A motor spins a mirror that sweeps the light, and an oscillator makes the rising and falling tone.")
D.eIv=new C.el("toycar","Toy car","\ud83d\ude97",A.cS,"A little motor drives the wheels once it gets 2 to 9 volts. Works either way round.","A small motor turns a gear that spins the back wheels.")
D.eJC=new C.el("kettle","Kettle","\ud83e\uded6",A.mU,"Boils water with a heating coil. It needs 3 to 13 volts and a strong battery. Watch the steam!","A coil of resistance wire at the bottom heats the water. A thermostat switches it off when it boils.")
D.eID=new C.el("lamp","Desk lamp","\ud83e\ude94",A.eN,"A bright lamp that needs 2.5 to 8 volts. It gets brighter with more volts. Works either way round.","A bulb in a bendy arm, with a shade that points the light down at your desk.")
D.eIP=new C.el("lights","Party lights","\ud83c\udf84",A.oq,"A string of coloured lights that twinkle. They need 3.5 to 13.5 volts. The + dot goes to the battery +.","Many small bulbs joined along one wire, each with its own colour of glass.")
D.eJ_=new C.el("fridge","Fridge","\ud83e\uddca",A.hg,"Keeps food cold. Needs 4 to 13 volts. When it works the light inside comes on and frost appears. Works either way round.","A pump squeezes a special gas so it gets hot outside the fridge and very cold inside, carrying the warmth away.")
D.eIx=new C.el("washer","Washing machine","\ud83e\udee7",A.cu,"The drum spins and soap bubbles fly. Needs 5 to 13.5 volts. Works either way round.","A strong motor spins a drum full of water and clothes, back and forth, to shake the dirt out.")
D.eJp=new C.el("blender","Blender","\ud83e\udd64",A.c7,"Sharp blades whizz round and mash the fruit. Needs 2.4 to 10 volts. More volts, faster blades.","A fast motor spins steel blades at the bottom of a jug.")
D.eIX=new C.el("drone","Drone","\ud83d\ude81",A.bQ,"Four rotors lift it off the ground once it gets 5 to 12.5 volts. Works either way round.","Four small motors spin propellers that push air down, so the drone is pushed up.")
D.eIC=new C.el("drill","Power drill","\ud83d\udd29",A.aW,"The bit spins and sparks fly. Needs 3.5 to 12 volts. Works either way round.","A strong motor and gears turn the drill bit slowly but with great force.")
D.eJ0=new C.el("torch","Torch","\ud83d\udd26",A.bO,"A torch beam. It needs only 2 to 6 volts. Too many volts and the little bulb pops. Works either way round.","A small bulb sits in a curved mirror that throws the light forward in a beam.")
D.eJm=new C.el("neon","Neon sign","\ud83e\udea7",A.cc,"A glowing OPEN sign that flickers on. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A glass tube full of neon gas glows when electricity passes through it.")
D.eIy=new C.el("microwave","Microwave","\ud83c\udf72",A.cS,"The plate turns and the timer counts down. Needs a lot of power: 8 to 13.5 volts. Works either way round.","A tube makes invisible microwaves that shake the water in food so it gets hot.")
D.eJg=new C.el("doorbell","Doorbell","\ud83d\udd14",A.bv,"Swings its bell and goes ding-dong. Needs 3 to 12 volts. The + dot goes to the battery +.","A little hammer, pulled by a magnet, hits a metal bar again and again.")
D.eIL=new C.el("camera","Security camera","\ud83d\udcf7",A.ao,"A red REC light blinks and the lens looks around. Needs 4 to 12 volts. The + dot goes to the battery +.","A small sensor turns light into numbers, many times a second, and a chip makes them into a video.")
D.eJa=new C.el("console","Game console","\ud83c\udfae",A.bj,"Plays a little ball game on its screen. Needs 4.5 to 9.5 volts. The + dot goes to the battery +.","A fast chip draws the picture over and over, many times each second.")
D.eJr=new C.el("heartmon","Heart monitor","\ud83e\ude7a",A.hI,"Draws a heartbeat line and beeps. Needs 3 to 9 volts. The + dot goes to the battery +.","Sensors on the body feel tiny electric signals made by the heart and a chip draws them as a line.")
D.eIw=new C.el("aquarium","Aquarium","\ud83d\udc20",A.bd,"A pump blows bubbles and a fish swims around. Needs 3 to 9 volts. Works either way round.","A small motor pushes air through a stone, making lots of tiny bubbles.")
D.eJ5=new C.el("lighthouse","Lighthouse","\ud83d\uddfc",A.eN,"A bright beam sweeps round and round. Needs 4 to 13.5 volts. Works either way round.","A huge lamp sits inside a glass lens that squeezes the light into a beam. A motor turns the lens.")
D.eJd=new C.el("discoball","Disco ball","\ud83e\udea9",A.oq,"Spins and throws sparkles everywhere. Needs 5 to 13.5 volts. Works either way round.","Hundreds of tiny mirrors on a ball bounce a spotlight all around the room as it turns.")
D.eJw=new C.el("robot","Robot","\ud83e\udd16",A.aI,"Its eyes light up and blink, and its arm waves. Needs 4 to 9 volts. The + dot goes to the battery +.","A tiny computer reads sensors and tells small motors in the arms and head what to do.")
D.eIu=new C.el("toaster","Toaster","\ud83c\udf5e",A.ec,"Glowing wires toast the bread, then it pops up. Needs 3.5 to 13 volts and a strong battery. Works either way round.","Thin wires get red hot as the current squeezes through them and toast the bread.")
D.eJA=new C.el("ledstrip","LED strip","\ud83c\udf08",A.cc,"A strip of colour-changing lights. Needs 3 to 13.5 volts. The + dot goes to the battery +.","Many tiny LEDs in red, green and blue sit along a bendy strip. Mixing the three makes every colour.")
D.eJl=new C.el("pump","Water pump","\ud83d\udeb0",A.aI,"Pushes water round a pipe. Needs 2.5 to 9 volts. Works either way round.","A small motor spins a paddle wheel inside a sealed case and flings water out of the pipe.")
D.eJ7=new C.el("hairdryer","Hair dryer","\ud83d\udca8",A.i1,"Blows warm air. A hungry gadget: it needs 6 to 13 volts and a strong battery. Works either way round.","A fan blows air past a hot coil of wire, the same coil idea as a toaster.")
D.eJj=new C.el("headphones","Headphones","\ud83c\udfa7",A.bj,"Play music into your ears. They are quiet and need only 1.2 to 5 volts, so 9 volts would burn them. Use a step-down converter! The + dot goes to the battery +.","Two tiny speakers, one for each ear, shake the air with a coil and a thin cone.")
D.eIE=new C.el("smartwatch","Apple Watch Ultra","\u231a",A.bs,"Shows the time and your heartbeat. It sips power: 3 to 4.5 volts only. Use a step-down converter on bigger batteries. The + dot goes to the battery +.","A tiny chip, a screen and a sensor that shines green light on your wrist to feel your pulse.")
D.eJv=new C.el("tablet","iPad Pro M5","\ud83d\udcf2",A.cu,"A big screen playing NGMY ads. Needs 4.5 to 7.5 volts, so a 9 volt battery needs a step-down converter. The + dot goes to the battery +.","A bright flat screen, a fast chip and a lithium battery in a thin case.")
D.eIr=new C.el("lgtv","LG OLED evo G5","\ud83d\udcfa",A.hI,"A premium OLED TV where every pixel makes its own light, so black is truly black. Needs 5.5 to 13.5 volts. The + dot goes to the battery +. Tap it 3 times for the big screen, 4 times to make it bigger.","Each tiny pixel is an organic LED that glows by itself, so there is no backlight at all.")
D.eIY=new C.el("sonytv","Sony Bravia 9","\ud83d\udcfa",A.bt,"A top Mini LED TV with thousands of tiny lights behind the screen for bright, rich pictures. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","Thousands of small LED zones switch on and off to light only the bright parts of the picture.")
D.eIR=new C.el("appletv","Apple TV 4K","\ud83d\udcfa",A.bN,"A slim silver TV with the Apple TV app screen. Needs 5.5 to 13.5 volts. The + dot goes to the battery +.","A fast chip decodes the video and a very thin panel shows it with wide, rich colour.")
D.eJc=new C.el("bangtv","Bang and Olufsen Beovision","\ud83d\udcfa",F.wB,"A luxury TV in brushed aluminium with a fabric speaker below the screen. Needs 6 to 13.5 volts. The + dot goes to the battery +.","A hand-finished frame, a big OLED panel and a speaker wrapped in wool fabric.")
D.eIt=new C.el("iphonefold","iPhone Fold","\ud83d\udcf1",A.b2,"A phone that opens like a book into a big screen. Needs 4 to 7 volts, so a 9 volt battery would burn it: use a step-down converter. The + dot goes to the battery +. Tap 3 times for the big phone, 4 times to make it bigger.","A bendable glass screen folds along a hinge made of tiny gears.")
D.eIH=new C.el("galaxy","Samsung Galaxy S26 Ultra","\ud83d\udcf1",A.dx,"A top Android phone with a huge flat screen and a punch-hole camera. Needs 4 to 7 volts: use a step-down converter on bigger batteries. The + dot goes to the battery +.","A bright AMOLED screen where each pixel makes its own light, with a titanium frame.")
D.eJt=new C.el("zfold","Samsung Galaxy Z Fold7","\ud83d\udcf1",A.cD,"A foldable Samsung that opens into a small tablet. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A flexible screen and a strong hinge let it fold flat and open again many thousands of times.")
D.eJ8=new C.el("pixel","Google Pixel 10 Pro XL","\ud83d\udcf1",A.bn,"Google's top phone with a smart camera bar. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A chip made for AI helps the camera and the phone understand what you need.")
D.eJ3=new C.el("xiaomi","Xiaomi 16 Ultra","\ud83d\udcf1",A.ci,"A top Chinese phone built around a big camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A one-inch camera sensor catches a lot of light, so photos look good even at night.")
D.eJk=new C.el("huawei","Huawei Mate 80 Pro Max","\ud83d\udcf1",A.aA,"A premium Huawei flagship with a round camera ring. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A tough glass front, a big battery and a camera made with a famous camera maker.")
D.eIS=new C.el("oppo","OPPO Find X9 Ultra","\ud83d\udcf1",A.be,"A top OPPO with a super fast charger and two zoom cameras. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A curved glass screen, a big battery and a charger that fills it very quickly.")
D.eJ9=new C.el("honor","Honor Magic V5","\ud83d\udcf1",A.cu,"One of the thinnest foldable phones. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A very thin hinge and a carbon-fibre frame keep it light even when it opens into a big screen.")
D.eJi=new C.el("vivo","vivo X300 Pro","\ud83d\udcf1",A.cS,"A premium vivo phone with a pro camera. Needs 4 to 7 volts: use a step-down converter. The + dot goes to the battery +.","A big camera sensor and a special lens system make sharp photos and portraits.")
D.eJn=new C.el("ereader","Kindle Scribe","\ud83d\udcd6",A.bt,"A paper-like screen you can read in sunlight and write on. It sips power: 3 to 5.5 volts. The + dot goes to the battery +.","Tiny black and white capsules move up and down to make the page. It only uses power to change the page.")
D.eIq=new C.el("laptop","MacBook Pro M5 Max","\ud83d\udcbb",A.cl,"A top laptop with a bright screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +. Tap it 3 times to open its desktop, 4 times to make it bigger.","A very fast chip, a bright mini LED screen and a big battery in a thin aluminium case.")
D.eIV=new C.el("imac","iMac 32 inch","\ud83d\udda5\ufe0f",A.cD,"A beautiful all-in-one computer with a big screen. Needs 9 to 14 volts: use a 12 volt battery. The + dot goes to the battery +.","The whole computer is hidden behind the screen, which is only a few millimetres thick.")
D.eIN=new C.el("monitor","Pro Display XDR 8K","\ud83d\udda5\ufe0f",A.bd,"A studio monitor with a huge, super sharp screen. Needs 8 to 14 volts. The + dot goes to the battery +.","Thousands of LED zones give very bright whites and deep blacks, with millions of pixels.")
D.eIB=new C.el("projector","Sony Laser Projector","\ud83d\udcfd\ufe0f",A.eN,"Throws a giant picture onto a wall using a laser light. Needs 8 to 14 volts. The + dot goes to the battery +.","A laser lights up a glowing plate, and a lens spreads the picture across the wall.")
D.eIK=new C.el("carscreen","Luxury car touchscreen","\ud83d\ude98",A.aA,"The big screen in a luxury car with a map and the speed. Needs 9 to 14 volts: a 12 volt car battery. The + dot goes to the battery +.","A touch screen made to survive heat, cold and bumps, joined to the car computer.")
D.eJq=new C.el("vision","Apple Vision Pro","\ud83e\udd7d",A.bj,"Goggles with two tiny screens, one for each eye. Needs 5 to 9.5 volts. The + dot goes to the battery +.","Two screens with more pixels than a TV each sit very close to your eyes behind special lenses.")
D.TY=w([D.eII,D.eIO,D.eJs,D.eJ4,D.eIA,D.eJ2,D.eJx,D.eJe,D.eIT,D.eJu,D.eIs,D.eJf,D.eJh,D.eIQ,D.eIU,D.eJb,D.eIJ,D.eJ6,D.eIZ,D.eIW,D.eIz,D.eIG,D.eIM,D.eJz,D.eJo,D.eJ1,D.eIF,D.eJy,D.eJB,D.eIv,D.eJC,D.eID,D.eIP,D.eJ_,D.eIx,D.eJp,D.eIX,D.eIC,D.eJ0,D.eJm,D.eIy,D.eJg,D.eIL,D.eJa,D.eJr,D.eIw,D.eJ5,D.eJd,D.eJw,D.eIu,D.eJA,D.eJl,D.eJ7,D.eJj,D.eIE,D.eJv,D.eIr,D.eIY,D.eIR,D.eJc,D.eIt,D.eIH,D.eJt,D.eJ8,D.eJ3,D.eJk,D.eIS,D.eJ9,D.eJi,D.eJn,D.eIq,D.eIV,D.eIN,D.eIB,D.eIK,D.eJq],B.as("N<el>"))
D.dur=w([5,10,15,25,45,60],x.t)
D.duR=w([-0.045,0.03,-0.015],x.n)
D.aEJ=w(["WOW","YES","BOOM","LOVE","GO!","\u2728"],x.s)
D.vt=w([0.05,0.2,0.35],x.n)
D.aEN=w([A.cR,A.ju,A.ux,A.Gt],x.O)
D.bcC=new B.ad(0,A.I,A.hL,A.dW,6)
D.dxX=w([D.bcC],x.V)
D.eQ6=new B.y(0,"AND")
D.eR2=new B.y(1,"Adder")
D.eRI=new B.y(2,"Blinker")
D.eSg=new B.y(3,"Memory")
D.dyI=w([D.eQ6,D.eR2,D.eRI,D.eSg],x.L)
D.aEX=w([-104,0,104],x.n)
D.aEZ=w([-14,3],x.n)
D.dzK=w([-8,0,8],x.n)
D.aF6=w([-92,0,92],x.n)
D.dAf=w(["\ud83d\udc36","\ud83d\udc31","\ud83e\udd81","\ud83d\udc38","\ud83d\udc3c","\ud83e\udd8a","\ud83d\udc35","\ud83d\udc27","\ud83e\udd84","\ud83d\udc22","\ud83d\udc19","\ud83e\udd8b","\ud83c\udf4e","\ud83c\udf4c","\ud83c\udf49","\ud83d\ude80","\u26bd","\ud83c\udfb8"],x.s)
D.ftv=new C.vD("Small tank","Light, but runs dry quickly.",0.2,0.7)
D.ftC=new C.vD("Medium tank","Balanced.",0.35,1)
D.ftB=new C.vD("Large tank","Lots of fuel, but fuel is heavy to carry.",0.6,1.5)
D.U8=w([D.ftv,D.ftC,D.ftB],x._)
D.o_=w([0.04,0.2,0.36],x.n)
D.aFh=w([0,0.15,0,1.6,1,0.6,0.8],x.n)
D.fky=new B.aR(D.b4F,"Fold",O.at9)
D.fjt=new B.aR(D.aeU,"Flip",A.Dr)
D.bUp=new B.Z(62889,"MaterialIcons",!1)
D.fkX=new B.aR(D.b4G,"Rise",D.bUp)
D.atl=new B.Z(983870,"MaterialIcons",!1)
D.fgC=new B.aR(D.aeV,"Assemble",D.atl)
D.fgQ=new B.aR(D.b4H,"Spin",D.arD)
D.fgJ=new B.aR(D.b4I,"Pop",A.kv)
D.dBV=w([D.fky,D.fjt,D.fkX,D.fgC,D.fgQ,D.fgJ],B.as("N<+(Ly,n,Z)>"))
D.aFm=w([A.cc,A.eN,A.bs,A.aI,A.bj,A.c7],x.O)
D.dCm=w(["How does it work?","Why is it not working?","What is the most important part?"],x.s)
D.dDt=w([3,4.5,5,6,9],x.n)
D.bdh=new B.ad(0,A.I,A.ba,A.J,16)
D.dDX=w([D.bdh],x.V)
D.h9J=new B.D("\ud83e\uddcd",null,Q.LQ,null,null,null,null,null,null,null,null,null)
D.ceg=new B.Ja(5,null,null,A.bB,A.cc,null,null,null,null)
D.fAx=new B.a6(150,null,D.ceg,null)
D.fSy=new B.I(!0,A.ae,null,null,null,null,14,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hcT=new B.D("Getting the body ready...",null,D.fSy,null,null,null,null,null,null,null,null,null)
D.h9M=new B.D("Real 3D anatomy, kept on your phone",null,Ad.xZ,null,null,null,null,null,null,null,null,null)
D.dE0=w([D.h9J,A.ay,D.fAx,A.ad,D.hcT,A.at,D.h9M],x.p)
D.dED=w(["solar","turbine","crank","pot"],x.s)
D.dF8=w([0,0.35,0.75,1],x.n)
D.dGI=w(["volts","level","ohms","on"],x.s)
D.boY=new B.u(1,0.23137254901960785,0.43529411764705883,0.8470588235294118,A.q)
D.bA7=new B.u(1,0.0392156862745098,0.10196078431372549,0.25098039215686274,A.q)
D.dGL=w([A.akI,D.boY,A.m9,D.bA7],x.O)
D.dIf=w([A.jC,A.zY,A.zK,A.ts,A.DM,A.r9,A.DC,A.tu,A.jD,A.pR,A.hy,A.e7,A.hA,A.ik,A.n0,A.kW,A.r8,A.pP,A.ln,A.Qw,A.ve,A.Dq,A.Ij,A.R4,A.Id,A.DB,A.QH,A.asu,H.ath,A.kv],x.x)
D.eyq={switch:0,clock:1,and:2,or:3,xor:4,nand:5,nor:6,not:7,led:8,buzzer:9}
D.hOq=new C.yR("Switch",F.oK,A.bv,0,"Tap it to turn it ON or OFF.")
D.hOm=new C.yR("Blinker",A.n3,A.bs,0,"Turns itself ON and OFF. Tap to change the speed.")
D.hOn=new C.yR("AND",D.atl,A.cu,2,"ON only when BOTH inputs are ON.")
D.bVS=new B.Z(63671,"MaterialIcons",!1)
D.hOl=new C.yR("OR",D.bVS,A.bj,2,"ON when EITHER input is ON.")
D.hOo=new C.yR("XOR",U.arW,A.cc,2,"ON when the inputs are DIFFERENT.")
D.hOi=new C.yR("NAND",A.v2,A.aI,2,"OFF only when BOTH inputs are ON.")
D.bV_=new B.Z(63176,"MaterialIcons",!1)
D.hOj=new C.yR("NOR",D.bV_,A.f6,2,"ON only when BOTH inputs are OFF.")
D.hOk=new C.yR("NOT",V.DF,A.cS,1,"Flips the signal: ON becomes OFF.")
D.hOp=new C.yR("Light",A3.kX,A.eN,1,"Glows when its input is ON.")
D.hOr=new C.yR("Buzzer",T.mp,A.c7,1,"Beeps while its input is ON.")
D.AF=new B.bl(D.eyq,[D.hOq,D.hOm,D.hOn,D.hOl,D.hOo,D.hOi,D.hOj,D.hOk,D.hOp,D.hOr],B.as("bl<n,yR>"))
D.eAf={tv:0,lgtv:1,sonytv:2,appletv:3,bangtv:4,phone:5,iphonefold:6,galaxy:7,zfold:8,pixel:9,xiaomi:10,huawei:11,oppo:12,honor:13,vivo:14,tablet:15,ereader:16,laptop:17,imac:18,monitor:19,projector:20,carscreen:21,vision:22,smartwatch:23}
D.B6=new C.Kw(0,"tv")
D.fv3=new C.mr("Samsung Neo QLED 8K",D.B6,F.yO,A.aI)
D.fuU=new C.mr("LG OLED evo G5",D.B6,A.eu,A.hI)
D.fuL=new C.mr("Sony Bravia 9",D.B6,A.Gn,A.bt)
D.fuP=new C.mr("Apple TV 4K",D.B6,A.e2,A.bN)
D.fuM=new C.mr("Bang and Olufsen Beovision",D.B6,F.C7,F.wB)
D.abg=new C.Kw(1,"iphone")
D.aV4=new C.mr("iPhone 18 Pro Max",D.abg,D.aml,A.cl)
D.B8=new C.Kw(3,"fold")
D.bAm=new B.u(1,0.6039215686274509,0.5843137254901961,0.5607843137254902,A.q)
D.fuZ=new C.mr("iPhone Fold",D.B8,D.bAm,A.b2)
D.B7=new C.Kw(2,"android")
D.fv_=new C.mr("Samsung Galaxy S26 Ultra",D.B7,F.Gh,A.dx)
D.fuS=new C.mr("Samsung Galaxy Z Fold7",D.B8,F.Cr,A.cD)
D.fuO=new C.mr("Google Pixel 10 Pro XL",D.B7,A.cR,A.bn)
D.fuW=new C.mr("Xiaomi 16 Ultra",D.B7,A.ig,A.ci)
D.fuR=new C.mr("Huawei Mate 80 Pro Max",D.B7,A.eG,A.aA)
D.fuN=new C.mr("OPPO Find X9 Ultra",D.B7,A.eq,A.be)
D.fv5=new C.mr("Honor Magic V5",D.B8,A.dc,A.cu)
D.fuT=new C.mr("vivo X300 Pro",D.B7,A.fM,A.cS)
D.aV5=new C.Kw(4,"tablet")
D.fuY=new C.mr("iPad Pro M5",D.aV5,A.cR,A.aI)
D.abh=new C.Kw(5,"reader")
D.fv6=new C.mr("Kindle Scribe",D.abh,A.cT,A.bt)
D.xN=new C.Kw(6,"computer")
D.fuX=new C.mr("MacBook Pro M5 Max",D.xN,A.cR,A.cl)
D.fv2=new C.mr("iMac 32 inch",D.xN,A.bN,A.cD)
D.fuV=new C.mr("Pro Display XDR 8K",D.xN,A.ig,A.bd)
D.fuQ=new C.mr("Sony Laser Projector",D.xN,A.cq,A.eN)
D.fv0=new C.mr("Luxury car touchscreen",D.xN,N.mX,A.aA)
D.fv4=new C.mr("Apple Vision Pro",D.xN,A.cv,A.bj)
D.fv1=new C.mr("Apple Watch Ultra",D.B8,F.C7,A.bs)
D.mt=new B.bl(D.eAf,[D.fv3,D.fuU,D.fuL,D.fuP,D.fuM,D.aV4,D.fuZ,D.fv_,D.fuS,D.fuO,D.fuW,D.fuR,D.fuN,D.fv5,D.fuT,D.fuY,D.fv6,D.fuX,D.fv2,D.fuV,D.fuQ,D.fv0,D.fv4,D.fv1],B.as("bl<n,mr>"))
D.d5R=w([A.A],x.M)
D.d6m=w([A.aC,A.aH],x.M)
D.dhc=w([A.aC,A.A,A.aH],x.M)
D.diV=w([A.aC,A.lZ,A.A,A.lx,A.aH],x.M)
D.dyE=w([A.aC,A.lZ,A.a5,A.a9,A.lx,A.aH],x.M)
D.dNp=new B.cX([1,D.d5R,2,D.d6m,3,D.dhc,4,A.aFW,5,D.diV,6,D.dyE],B.as("cX<G,af<dn>>"))
D.eB2={Calm:0,Box:1,Sleep:2}
D.cNg=w([4,2,6,0],x.n)
D.cNn=w([4,4,4,4],x.n)
D.cNo=w([4,7,8,0],x.n)
D.UB=new B.bl(D.eB2,[D.cNg,D.cNn,D.cNo],B.as("bl<n,af<F>>"))
D.eyD={beat:0,button:1,dice:2,delay:3,echo:4,toggle:5,count3:6,chance:7,light:8,burst:9,ripple:10,ball:11,comet:12,shake:13,pop:14,wash:15}
D.yl=new C.a2l(0,"source")
D.dim=w(["every 1.4s","every 0.8s","every 0.45s","every 2.4s"],x.s)
D.hV1=new C.qK("Clock",A.n3,D.yl,A.bs,D.dim)
D.hUY=new C.qK("Button",A.II,D.yl,A.aW,A.M)
D.dDG=w(["random","quick","slow"],x.s)
D.hV8=new C.qK("Dice",A.to,D.yl,A.cc,D.dDG)
D.bVv=new B.Z(63484,"MaterialIcons",!1)
D.FJ=new C.a2l(1,"logic")
D.dJd=w(["0.25s","0.45s","0.9s","1.5s"],x.s)
D.hV4=new C.qK("Delay",D.bVv,D.FJ,A.cu,D.dJd)
D.duz=w(["fast","mid","slow"],x.s)
D.hV9=new C.qK("Echo",A.asM,D.FJ,A.bj,D.duz)
D.hV6=new C.qK("Every 2nd",V.DF,D.FJ,A.f6,A.M)
D.bVd=new B.Z(63309,"MaterialIcons",!1)
D.hV3=new C.qK("Every 3rd",D.bVd,D.FJ,A.aI,A.M)
D.ceB=w(["50%","25%","75%"],x.s)
D.hVb=new C.qK("Chance",A6.atn,D.FJ,A.cS,D.ceB)
D.rE=new C.a2l(2,"out")
D.hV_=new C.qK("Light",A3.kX,D.rE,A.eN,A.M)
D.hV0=new C.qK("Burst",A.kv,D.rE,A.cc,A.M)
D.hUZ=new C.qK("Ripple",A.A3,D.rE,A.bd,A.M)
D.hV7=new C.qK("Ball",A.at0,D.rE,A.cS,A.M)
D.hV5=new C.qK("Comet",A.pR,D.rE,A.bj,A.M)
D.bWV=new B.Z(983669,"MaterialIcons",!1)
D.hVa=new C.qK("Shake",D.bWV,D.rE,A.c7,A.M)
D.hVc=new C.qK("Pop",A.If,D.rE,A.be,A.M)
D.hV2=new C.qK("Wash",A.QL,D.rE,A.m4,A.M)
D.n7=new B.bl(D.eyD,[D.hV1,D.hUY,D.hV8,D.hV4,D.hV9,D.hV6,D.hV3,D.hVb,D.hV_,D.hV0,D.hUZ,D.hV7,D.hV5,D.hVa,D.hVc,D.hV2],B.as("bl<n,qK>"))
D.ez3={fridge:0,washer:1,blender:2,drone:3,drill:4,torch:5,neon:6,microwave:7,doorbell:8,camera:9,console:10,heartmon:11,aquarium:12,lighthouse:13,discoball:14,robot:15,toaster:16,ledstrip:17,pump:18,hairdryer:19,headphones:20,smartwatch:21,tablet:22,lgtv:23,sonytv:24,appletv:25,bangtv:26,iphonefold:27,galaxy:28,zfold:29,pixel:30,xiaomi:31,huawei:32,oppo:33,honor:34,vivo:35,ereader:36,laptop:37,imac:38,monitor:39,projector:40,carscreen:41,vision:42,radio:43,tv:44,fan:45,speaker:46,clock:47,calculator:48,phone:49,router:50,siren:51,toycar:52,lamp:53,lights:54,kettle:55}
D.bDb=new C.h8(20,4,13,!1)
D.bDC=new C.h8(14,5,13.5,!1)
D.bDt=new C.h8(9,2.4,10,!1)
D.bDH=new C.h8(7,5,12.5,!1)
D.bDw=new C.h8(8,3.5,12,!1)
D.bD7=new C.h8(15,2,6,!1)
D.bDF=new C.h8(45,6,13.5,!0)
D.bDn=new C.h8(10,8,13.5,!1)
D.bDf=new C.h8(25,3,12,!0)
D.bDl=new C.h8(35,4,12,!0)
D.bDm=new C.h8(40,4.5,9.5,!0)
D.bDo=new C.h8(55,3,9,!0)
D.bD8=new C.h8(18,3,9,!1)
D.bDE=new C.h8(22,4,13.5,!1)
D.bDx=new C.h8(16,5,13.5,!1)
D.bDj=new C.h8(30,4,9,!0)
D.bDQ=new C.h8(5,3.5,13,!1)
D.bDr=new C.h8(25,3,13.5,!0)
D.bDA=new C.h8(14,2.5,9,!1)
D.bDq=new C.h8(6,6,13,!1)
D.bDI=new C.h8(30,1.2,5,!0)
D.bDP=new C.h8(35,3,4.5,!0)
D.bDL=new C.h8(20,4.5,7.5,!0)
D.bDp=new C.h8(55,5.5,13.5,!0)
D.bD6=new C.h8(45,5.5,13.5,!0)
D.bDB=new C.h8(40,5.5,13.5,!0)
D.bDO=new C.h8(60,6,13.5,!0)
D.amS=new C.h8(28,4,7,!0)
D.Hm=new C.h8(25,4,7,!0)
D.bDi=new C.h8(30,4,7,!0)
D.bDd=new C.h8(22,4,7,!0)
D.bDe=new C.h8(24,4,7,!0)
D.bDs=new C.h8(60,3,5.5,!0)
D.bD9=new C.h8(18,9,14,!0)
D.bDg=new C.h8(25,9,14,!0)
D.amT=new C.h8(30,8,14,!0)
D.bDc=new C.h8(20,8,14,!0)
D.bDk=new C.h8(30,9,14,!0)
D.bDJ=new C.h8(22,5,9.5,!0)
D.bDa=new C.h8(30,2.5,10.5,!0)
D.bDy=new C.h8(50,5.5,13.5,!0)
D.bDN=new C.h8(12,2,9.5,!1)
D.bDv=new C.h8(16,1.3,9.5,!0)
D.bDG=new C.h8(40,2.5,7,!0)
D.bDM=new C.h8(60,1.2,4.8,!0)
D.bDK=new C.h8(18,5,13.5,!0)
D.bDD=new C.h8(8,2,9.5,!1)
D.bDu=new C.h8(12,2.5,8,!1)
D.bDh=new C.h8(20,3.5,13.5,!0)
D.bDz=new C.h8(3.5,3,13,!1)
D.AG=new B.bl(D.ez3,[D.bDb,D.bDC,D.bDt,D.bDH,D.bDw,D.bD7,D.bDF,D.bDn,D.bDf,D.bDl,D.bDm,D.bDo,D.bD8,D.bDE,D.bDx,D.bDj,D.bDQ,D.bDr,D.bDA,D.bDq,D.bDI,D.bDP,D.bDL,D.bDp,D.bD6,D.bDB,D.bDO,D.amS,D.Hm,D.bDi,D.Hm,D.bDd,D.Hm,D.bDe,D.amS,D.Hm,D.bDs,D.bD9,D.bDg,D.amT,D.bDc,D.bDk,D.bDJ,D.bDa,D.bDy,D.bDN,D.bDv,D.bDG,D.bDM,D.Hm,D.amT,D.bDK,D.bDD,D.bDu,D.bDh,D.bDz],B.as("bl<n,h8>"))
D.eyA={"Adrenal glands":0,"Pituitary gland":1,Thymus:2,Tongue:3,"Voice box":4,"Spinal discs":5,Teeth:6,"Back muscles":7,"Chest wall muscles":8,"Face muscles":9,"Foot muscles":10,"Hip muscles":11,"Inner thigh muscles":12,"Pelvic floor":13,"Rotator cuff":14,Arteries:15,Veins:16,"Heart vessels":17,Skin:18,Head:19,Hair:20,Eyes:21,Ears:22,Nose:23,Lips:24,Neck:25,"Chest and belly":26,Arms:27,Hands:28,Legs:29,Feet:30,"Neck muscles":31,Trapezius:32,Deltoids:33,Pectorals:34,Biceps:35,Triceps:36,"Forearm muscles":37,Abs:38,Obliques:39,Latissimus:40,Glutes:41,Quadriceps:42,Hamstrings:43,Calves:44,"Shin muscles":45,Brain:46,Thyroid:47,Windpipe:48,"Food pipe":49,Lungs:50,Heart:51,Diaphragm:52,Liver:53,Gallbladder:54,Stomach:55,Spleen:56,Pancreas:57,Kidneys:58,"Small intestine":59,"Large intestine":60,Bladder:61,"Spinal cord":62,Skull:63,Jaw:64,"Neck bones":65,"Chest spine":66,"Lower spine":67,Tailbone:68,Ribs:69,Breastbone:70,Collarbones:71,"Shoulder blades":72,"Upper arm bones":73,"Forearm bones":74,"Hand bones":75,Pelvis:76,"Thigh bones":77,Kneecaps:78,"Shin bones":79,"Foot bones":80,Aorta:81,"Vena cava":82,"Neck arteries":83,"Lung vessels":84,"Leg arteries":85}
D.fg5=new B.y("Hormones","Two small glands on top of the kidneys. They make adrenaline, the hormone that gets you ready to run or fight.")
D.eUv=new B.y("Hormones",'A pea-sized gland under the brain. It is the "master gland" that tells your other glands what to do.')
D.eUp=new B.y("Defence","A small gland behind the breastbone where young white blood cells learn to fight germs. It is biggest in children.")
D.f6G=new B.y("Senses","A strong muscle covered in about 10,000 taste buds. It helps you taste, chew, swallow and talk.")
D.f7F=new B.y("Breathing","The larynx holds your vocal cords. Air makes them buzz, and your mouth shapes the buzz into words. The epiglottis is a flap that stops food going down your windpipe.")
D.f6C=new B.y("Frame","Soft, spongy cushions between your vertebrae. They absorb shocks when you walk and jump. You are slightly taller in the morning because the discs fill up with water at night.")
D.eSp=new B.y("Digestion","Adults have 32 teeth. The outside, called enamel, is the hardest substance in your body.")
D.f4j=new B.y("Movement","Many layers of muscles along your spine keep you standing tall and let you bend and twist.")
D.fge=new B.y("Breathing","Muscles between your ribs lift the rib cage to help you breathe in and out.")
D.f81=new B.y("Movement","You have over 40 muscles in your face. A smile uses about 12 of them. Others move your eyes and jaw.")
D.eY4=new B.y("Movement","Small muscles in your feet curl your toes and hold up the arch of your foot.")
D.eS3=new B.y("Movement","These lift your leg forward when you walk and keep your hips steady.")
D.eX3=new B.y("Movement","They pull your legs together and help you balance.")
D.eZ5=new B.y("Movement","A sling of muscles at the bottom of your pelvis that holds up the organs above it.")
D.eUE=new B.y("Movement","Four small muscles that hold your arm bone in your shoulder socket and let you rotate your arm.")
D.fdc=new B.y("Blood","Strong tubes carrying fresh, oxygen-rich blood away from the heart to every part of you.")
D.fez=new B.y("Blood","Tubes that bring used blood back to the heart. Tiny valves inside stop the blood flowing backwards.")
D.f43=new B.y("Blood","The coronary arteries and veins feed the heart muscle itself. The heart needs its own supply of blood to keep beating.")
D.feh=new B.y("Cover","Your biggest organ. It keeps water in and germs out, and sheds about 30,000 dead cells every minute.")
D.f2v=new B.y("Skin","Your head holds your brain, eyes, ears, nose and mouth. It weighs about 5 kg, as much as a bag of sugar.")
D.f89=new B.y("Skin","You have about 100,000 hairs on your head. Each grows about a centimetre a month.")
D.eSa=new B.y("Senses","Your eyes turn light into signals for the brain. Each one sends the picture upside down and the brain flips it.")
D.eZt=new B.y("Senses","Ears hear sounds and also keep you balanced. The three tiny bones inside are the smallest in your body.")
D.f7O=new B.y("Senses","You can smell about a trillion different smells. Your nose also warms and cleans the air you breathe.")
D.f2T=new B.y("Senses","Your lips have lots of touch nerves and thin skin, which is why they are red.")
D.feq=new B.y("Frame","Your neck holds your head up and carries the windpipe, food pipe, blood vessels and nerves.")
D.f62=new B.y("Cover","Your trunk holds your heart, lungs and digestive system, protected by skin, muscle and bone.")
D.eSn=new B.y("Movement","Each arm has 30 bones. Your elbow bends one way and your shoulder moves in almost any direction.")
D.f8N=new B.y("Touch","Each hand has 27 bones and thousands of touch sensors. Fingertips are some of the most sensitive spots.")
D.fcN=new B.y("Movement","Your legs have the biggest muscles and the longest bones in your body.")
D.faJ=new B.y("Balance","Each foot has 26 bones and about 125,000 sweat glands. Together they carry your whole weight.")
D.eQj=new B.y("Movement","These muscles turn and tilt your head. Your head weighs as much as a bowling ball, so they work all day.")
D.f5K=new B.y("Movement","A big kite-shaped muscle across your upper back that lifts your shoulders and moves your head.")
D.f5P=new B.y("Movement","The round caps of your shoulders. They lift your arms in every direction.")
D.f_g=new B.y("Movement","The chest muscles push your arms forward, like when you push a door.")
D.eUW=new B.y("Movement","The biceps bends your elbow. When a muscle works it gets shorter and fatter.")
D.eYS=new B.y("Movement","The triceps straightens your elbow. It works opposite the biceps: muscles can only pull, so they come in pairs.")
D.f4x=new B.y("Movement","Long muscles in your forearm pull on tendons that work your fingers, like puppet strings.")
D.fbC=new B.y("Movement","Your tummy muscles hold your body upright and help you bend and twist.")
D.fga=new B.y("Movement","The muscles at the sides of your waist that help you twist and lean.")
D.f86=new B.y("Movement","The widest muscle in your back. It pulls your arms down, like when you swim or climb.")
D.ePZ=new B.y("Movement","Your bottom muscles are the biggest in your body. They push you up stairs and keep you standing.")
D.f4K=new B.y("Movement","Four muscles at the front of your thigh. Together they are the strongest in your body for lifting weight.")
D.eQU=new B.y("Movement","The muscles at the back of your thigh that bend your knee when you run.")
D.fbS=new B.y("Movement","The calf muscle pushes you up on your toes when you walk, run and jump.")
D.fd8=new B.y("Movement","These lift your foot up so your toes do not drag on the ground.")
D.f5c=new B.y("Nerves","Weighs about 1.4 kg and uses a fifth of your energy. It has around 86 billion nerve cells and runs everything you do.")
D.fc8=new B.y("Hormones","A butterfly-shaped gland in your neck. It makes hormones that control how fast your body uses energy.")
D.eSc=new B.y("Breathing","The trachea carries air down to your lungs. Rings of tough cartilage keep it open.")
D.fdV=new B.y("Digestion","The oesophagus squeezes food down to your stomach in waves, so you can swallow even upside down.")
D.eWo=new B.y("Breathing","You breathe about 20,000 times a day. Spread flat, your lungs would cover a tennis court.")
D.fbe=new B.y("Blood","About the size of your fist. It beats around 100,000 times a day and pumps blood round a track 100,000 km long.")
D.eZV=new B.y("Breathing","A dome-shaped muscle under your lungs. It pulls down to suck air in. A hiccup is it twitching.")
D.f2N=new B.y("Digestion","Cleans your blood and stores energy. It is the only organ that can grow back after damage.")
D.f8s=new B.y("Digestion","A small green pouch that stores bile, a juice that helps you digest fatty food.")
D.fe5=new B.y("Digestion","Acid in your stomach could dissolve metal, but a thick layer of mucus protects it.")
D.fdX=new B.y("Blood","Filters old blood cells and helps fight germs. You can live without it.")
D.fe0=new B.y("Digestion","Makes juices to digest food and insulin, a hormone that controls the sugar in your blood.")
D.f3n=new B.y("Cleaning","Clean about 180 litres of blood every day and turn the waste into urine.")
D.f9q=new B.y("Digestion","About 6 metres long, folded up in your tummy. This is where most food is turned into energy for your blood.")
D.faG=new B.y("Digestion","Takes the water from what is left and makes the rest into waste. It is about 1.5 metres long.")
D.fdC=new B.y("Cleaning","A stretchy bag that holds urine. It can hold about half a litre.")
D.f5b=new B.y("Nerves","A thick rope of nerves inside your backbone. It carries messages between your brain and the rest of your body.")
D.f10=new B.y("Frame","Your skull is made of 22 bones that protect your brain. Only the jaw can move.")
D.f_J=new B.y("Frame","The only bone in your skull that moves. You use it to chew, talk and smile.")
D.f5E=new B.y("Frame","Seven small bones called cervical vertebrae. A giraffe has seven too, just much longer!")
D.f8l=new B.y("Frame","Twelve vertebrae that each hold a pair of ribs.")
D.f1A=new B.y("Frame","Five big, strong vertebrae that carry most of your upper body's weight.")
D.f2i=new B.y("Frame","The sacrum and coccyx. The tailbone is what is left of a tail from our far-off ancestors.")
D.eWN=new B.y("Frame","You have 12 pairs of ribs. They make a cage that protects your heart and lungs and moves when you breathe.")
D.fd4=new B.y("Frame","The sternum is a flat bone in the middle of your chest that holds your ribs together at the front.")
D.eXE=new B.y("Frame","The most often broken bone, and the only long bone that lies sideways.")
D.eQR=new B.y("Frame","Two flat triangle bones on your back that let your arms swing in a big circle.")
D.f_f=new B.y("Frame",'The humerus. The bump at its end is the "funny bone": really a nerve that gets squashed.')
D.eQM=new B.y("Frame","Two bones, the radius and ulna, that twist round each other when you turn your hand over.")
D.eVr=new B.y("Frame","Eight small wrist bones plus the long bones of your palm and fingers: 27 in all.")
D.f_k=new B.y("Frame","The hip bones carry your body's weight and protect organs in your tummy.")
D.eXN=new B.y("Frame","The femur is the longest and strongest bone in your body, about a quarter of your height.")
D.f8J=new B.y("Frame","A small bone that shields your knee joint, like a built-in knee pad.")
D.eZ8=new B.y("Frame","The tibia carries most of your weight below the knee. The thin fibula next to it helps hold the ankle steady.")
D.ffQ=new B.y("Frame","Seven ankle bones and long toe bones. Your big toe is important for balance.")
D.f_T=new B.y("Blood","The biggest artery, about as wide as a garden hose. It carries fresh blood from the heart to the whole body.")
D.f3e=new B.y("Blood","The biggest vein. It brings used blood from the body back to the heart.")
D.f6b=new B.y("Blood","The carotid arteries take blood to your brain. You can feel your pulse here.")
D.eXX=new B.y("Blood","These carry blood to the lungs to pick up oxygen, and back to the heart.")
D.eXG=new B.y("Blood","Blood vessels that feed your legs. If you laid all your blood vessels end to end they would go round the Earth twice.")
D.dOB=new B.bl(D.eyA,[D.fg5,D.eUv,D.eUp,D.f6G,D.f7F,D.f6C,D.eSp,D.f4j,D.fge,D.f81,D.eY4,D.eS3,D.eX3,D.eZ5,D.eUE,D.fdc,D.fez,D.f43,D.feh,D.f2v,D.f89,D.eSa,D.eZt,D.f7O,D.f2T,D.feq,D.f62,D.eSn,D.f8N,D.fcN,D.faJ,D.eQj,D.f5K,D.f5P,D.f_g,D.eUW,D.eYS,D.f4x,D.fbC,D.fga,D.f86,D.ePZ,D.f4K,D.eQU,D.fbS,D.fd8,D.f5c,D.fc8,D.eSc,D.fdV,D.eWo,D.fbe,D.eZV,D.f2N,D.f8s,D.fe5,D.fdX,D.fe0,D.f3n,D.f9q,D.faG,D.fdC,D.f5b,D.f10,D.f_J,D.f5E,D.f8l,D.f1A,D.f2i,D.eWN,D.fd4,D.eXE,D.eQR,D.f_f,D.eQM,D.eVr,D.f_k,D.eXN,D.f8J,D.eZ8,D.ffQ,D.f_T,D.f3e,D.f6b,D.eXX,D.eXG],B.as("bl<n,+(n,n)>"))
D.dXt=new C.Wd(null)
D.dXG=new C.We(null)
D.dZK=new C.Wk(null)
D.e3I=new C.WV(null)
D.e3M=new C.WW(null)
D.e4m=new C.X2(null)
D.e8g=new C.XD(null)
D.e9d=new C.XE(null)
D.ed4=new C.XK(null)
D.esY=new C.XL(null)
D.et0=new C.XQ(null)
D.ev9=new C.Y7(null)
D.eva=new C.aaf(null)
D.exd=new C.Yg(null)
D.eBh=new B.k(0,118)
D.eBi=new B.k(0,13)
D.eBj=new B.k(0,17)
D.eBm=new B.k(0,330)
D.eBt=new B.k(0,-17)
D.eBu=new B.k(0,-18)
D.eBv=new B.k(0,-19)
D.eBx=new B.k(0,-28)
D.eBz=new B.k(0,-31)
D.eBA=new B.k(0,-32)
D.eBG=new B.k(-9.5,-11)
D.eBJ=new B.k(10,20)
D.eBM=new B.k(10,-13)
D.eBO=new B.k(10,-22)
D.eBP=new B.k(10,-4)
D.eBT=new B.k(11,0)
D.aa3=new B.k(11,8)
D.eBZ=new B.k(12,2)
D.eC_=new B.k(14,0)
D.eC0=new B.k(14,12)
D.aOq=new B.k(14,8)
D.eC1=new B.k(14,-17)
D.aOs=new B.k(14,-3)
D.aOt=new B.k(14,-4)
D.eC4=new B.k(15,0)
D.eC5=new B.k(15,-12)
D.eC8=new B.k(16,-8)
D.eC9=new B.k(18,14)
D.aOz=new B.k(20,0)
D.eCh=new B.k(20,15)
D.eCi=new B.k(20,-3)
D.eCj=new B.k(21,8)
D.eCk=new B.k(21,-36)
D.eCo=new B.k(22,10)
D.aOB=new B.k(22,8)
D.eCp=new B.k(22,-25)
D.eCq=new B.k(24,0)
D.eCr=new B.k(24,2)
D.eCu=new B.k(24,-18)
D.eCv=new B.k(24,-22)
D.eCz=new B.k(25,8)
D.eCA=new B.k(26,0)
D.eCE=new B.k(28,-30)
D.eCL=new B.k(30,18)
D.eCM=new B.k(30,2)
D.eCP=new B.k(31,19)
D.eCR=new B.k(32,0)
D.aOF=new B.k(34,0)
D.aOG=new B.k(34,-32)
D.Kx=new B.k(36,0)
D.eD3=new B.k(3,-1)
D.eD6=new B.k(40,3)
D.eDk=new B.k(4,11)
D.eDm=new B.k(4,-2)
D.eDq=new B.k(5,0)
D.eDr=new B.k(5,17)
D.eDs=new B.k(5,6)
D.eDx=new B.k(6,11)
D.eDz=new B.k(7,-19)
D.eDF=new B.k(8,7)
D.eDG=new B.k(8,-10)
D.eDH=new B.k(8,-14)
D.aOL=new B.k(9,0)
D.eDS=new B.k(-20.5,-17.6)
D.eDV=new B.k(-2.6,-1)
D.eE4=new B.k(2.6,1)
D.eEd=new B.k(-9,12.2)
D.eER=new B.k(-10,12)
D.aOU=new B.k(-10,4)
D.eEV=new B.k(-11,0)
D.eEX=new B.k(-11,-34)
D.eF0=new B.k(-12,-5)
D.eF1=new B.k(-14,0)
D.eF2=new B.k(-14,13)
D.eF3=new B.k(-14,-19)
D.eF5=new B.k(-14,-23)
D.eF6=new B.k(-15,6)
D.eF9=new B.k(-16,14)
D.eFb=new B.k(-16,-8)
D.eFc=new B.k(-17,10)
D.eFd=new B.k(-17,-18)
D.eFe=new B.k(-17,-8)
D.eFg=new B.k(-18,20)
D.eFh=new B.k(-18,-9)
D.aOX=new B.k(-20,0)
D.eFj=new B.k(-20,16)
D.eFk=new B.k(-20,-9)
D.Vt=new B.k(-22,8)
D.eFl=new B.k(-22,-10)
D.eFm=new B.k(-24,10)
D.eFn=new B.k(-24,11)
D.eFo=new B.k(-24,14)
D.eFp=new B.k(-24,-22)
D.eFr=new B.k(-25,-11)
D.eFs=new B.k(-26,0)
D.eFt=new B.k(-26,-18)
D.eFu=new B.k(-27,-24)
D.eFv=new B.k(-28,-36)
D.eFw=new B.k(-2,9)
D.eFx=new B.k(-2,-10)
D.eFy=new B.k(-2,-20)
D.eFB=new B.k(-2,-9)
D.eFD=new B.k(-32,0)
D.aP_=new B.k(-34,0)
D.eFI=new B.k(-40,3)
D.eFK=new B.k(-4,11)
D.eFL=new B.k(-4,-17)
D.eFM=new B.k(-4,-2)
D.eFQ=new B.k(-5,0)
D.eFR=new B.k(-5,20)
D.eFS=new B.k(-5,6)
D.eFT=new B.k(-6,6)
D.eFU=new B.k(-6,-42)
D.aP1=new B.k(-7,-19)
D.eFW=new B.k(-7,-24)
D.eFX=new B.k(-8,-1)
D.eG_=new B.k(-8,-9)
D.aad=new B.k(-9,0)
D.eG0=new B.k(-9,1)
D.eG2=new B.k(-9,-23)
D.h1e=new B.D("Thinking\u2026",null,P.hp,null,null,null,null,null,null,null,null,null)
D.eH3=new B.C(A.k_,D.h1e,null)
D.hhw=new B.D("Start from a ready-made board",null,A.hb,null,null,null,null,null,null,null,null,null)
D.eHj=new B.C(A.uS,D.hhw,null)
D.bL9=new B.R(4,0,4,14)
D.fXw=new B.I(!0,A.aF,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h2b=new B.D("Games and little helpers for a spare minute.",null,D.fXw,null,null,null,null,null,null,null,null,null)
D.eHx=new B.C(D.bL9,D.h2b,null)
D.dvg=w([A.j0,A.bq],x.O)
D.eON=new B.c_(A.A,0.5,A.x,null,0,D.dvg,null,null)
D.eOO=new B.c_(A.A,0.5,A.x,null,0,D.aFC,null,null)
D.dl_=w([A.c,A.bQ],x.O)
D.eOP=new B.c_(A.A,0.5,A.x,null,0,D.dl_,null,null)
D.dET=w([A.bN,A.cv],x.O)
D.aTX=new B.c_(A.A,0.5,A.x,null,0,D.dET,null,null)
D.cXz=w([A.c,A.bN],x.O)
D.eOU=new B.c_(A.mF,0.5,A.x,null,0,D.cXz,null,null)
D.bAs=new B.u(1,0.058823529411764705,0.043137254901960784,0.12156862745098039,A.q)
D.dCI=w([A.fL,D.bAs],x.O)
D.eOY=new B.c_(A.mF,0.5,A.x,null,0,D.dCI,null,null)
D.cQw=w([A.cR,A.cq],x.O)
D.eOZ=new B.c_(A.A,0.5,A.x,null,0,D.cQw,null,null)
D.d4A=w([A.h0,A.aW,A.df],x.O)
D.eP1=new B.c_(A.mF,0.5,A.x,null,0,D.d4A,null,null)
D.dw0=w([A.cv,N.mX],x.O)
D.eP2=new B.c_(A.mF,0.5,A.x,null,0,D.dw0,null,null)
D.eP7=new B.c_(A.A,0.5,A.x,null,0,D.aBN,null,null)
D.dFU=w([A.cv,A.i9],x.O)
D.ePf=new B.c_(A.A,0.5,A.x,null,0,D.dFU,null,null)
D.des=w([A.ju,A.bq],x.O)
D.ePi=new B.c_(A.mF,0.5,A.x,null,0,D.des,null,null)
D.aU1=new B.aL(9,9)
D.ePo=new B.aL(1.4,1.4)
D.ePq=new B.aL(2.5,2.5)
D.frC=new B.a0(10,-8,18,-2)
D.frD=new B.a0(14,-14,20,14)
D.frF=new B.a0(20,-2,30,2)
D.frK=new B.a0(4,-13,30,-3)
D.frQ=new B.a0(8,-7,12,7)
D.fs3=new B.a0(-12,12,12,19)
D.fs4=new B.a0(-12,14,12,22)
D.fs5=new B.a0(-12,-22,12,8)
D.fs6=new B.a0(-12,-25,12,19)
D.fs7=new B.a0(-12,-26,12,-6)
D.fs8=new B.a0(-12,-4,12,14)
D.fsa=new B.a0(-14,20,14,24)
D.fsb=new B.a0(-14,6,14,10)
D.fsc=new B.a0(-14,-17,14,15)
D.fsd=new B.a0(-14,-26,14,18)
D.fse=new B.a0(-14,-26,14,-14)
D.fsf=new B.a0(-14,-4,14,20)
D.fsh=new B.a0(-15,-29,15,25)
D.fsi=new B.a0(-16,-16,16,16)
D.fsl=new B.a0(-16,-22,-9,18)
D.fsm=new B.a0(-16,-24,16,-10)
D.fso=new B.a0(-16,-2,16,20)
D.fsp=new B.a0(-18,20,18,24)
D.fsq=new B.a0(-18,-18,18,20)
D.fsr=new B.a0(-20,12,20,22)
D.fss=new B.a0(-20,-28,20,26)
D.fst=new B.a0(-22,15,22,19)
D.aUL=new B.a0(-22,-26,22,24)
D.fsv=new B.a0(-24,-12,10,22)
D.fsw=new B.a0(-24,-14,22,8)
D.fsx=new B.a0(-24,-6,24,20)
D.aUM=new B.a0(-24,-9,24,9)
D.fsy=new B.a0(-25,14,25,19)
D.fsz=new B.a0(-26,-14,14,8)
D.fsA=new B.a0(-26,-4,26,20)
D.fsB=new B.a0(-26,-6,4,6)
D.aUN=new B.a0(-28,-13,28,13)
D.fsC=new B.a0(-28,-16,28,16)
D.fsD=new B.a0(-28,-16,28,8)
D.fsE=new B.a0(-28,-22,28,22)
D.fsF=new B.a0(-29,-11,29,11)
D.fsG=new B.a0(-30,-12,30,14)
D.fsH=new B.a0(-30,-14,0,14)
D.fsI=new B.a0(-30,-18,30,20)
D.fsJ=new B.a0(-30,-28,30,14)
D.fsK=new B.a0(-30,-2,30,18)
D.fsL=new B.a0(-30,-4,30,18)
D.fsM=new B.a0(-32,-17,32,17)
D.fsN=new B.a0(-32,-28,32,18)
D.fsO=new B.a0(-33,-21,33,17)
D.fsP=new B.a0(-34,0,34,10)
D.fsQ=new B.a0(-34,14,34,26)
D.ab7=new B.a0(-34,-18,34,18)
D.fsR=new B.a0(-36,-24,36,20)
D.fsS=new B.a0(-38,-22,38,22)
D.fsU=new B.a0(-3,12,3,22)
D.fsV=new B.a0(-3,5,3,15)
D.fsY=new B.a0(-46,-34,46,28)
D.ft_=new B.a0(-48,-3,48,3)
D.ft2=new B.a0(-6,18,24,24)
D.ft3=new B.a0(-6,5,6,12)
D.ft4=new B.a0(-6,-22,6,-15)
D.ft8=new B.a0(-9,-16,9,22)
D.ft9=new B.a0(-4.5,-24,4.5,-21.2)
D.ftb=new B.a0(14,-9,17.5,9)
D.eAo={bulb:0,led:1,motor:2,buzzer:3,heater:4}
D.aVU=new B.dc(D.eAo,5,x.Q)
D.ezR={fan:0,toycar:1,blender:2,drone:3,drill:4,washer:5,discoball:6,lighthouse:7,pump:8,hairdryer:9}
D.fwO=new B.dc(D.ezR,10,x.Q)
D.fz9=new B.au(24,44)
D.fzw=new B.au(54,38)
D.fzC=new B.au(66,38)
D.bhS=new B.fn(2,null,null,null,null,A.bj,null,null,null,null)
D.fAF=new B.a6(16,16,D.bhS,null)
D.aWZ=new B.is(3,12,12,0.82,null)
D.fNj=new B.I(!0,A.wv,null,null,null,null,13,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHT=new B.eT("\u26a1 SHORT CIRCUIT! Too much current. Add a load or a fuse.",null,null,A.d3,null,null,null,null,null,null,D.fNj)
D.fSo=new B.I(!0,A.kL,null,null,null,null,9.5,A.u,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fHY=new B.eT("AI",null,null,A.d3,null,null,null,null,null,null,D.fSo)
D.fId=new B.I(!0,A.c,null,null,null,null,110,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fIJ=new B.I(!0,A.br,null,null,null,null,15,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJ6=new B.I(!0,A.cu,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fJU=new B.I(!0,A.c,null,null,null,null,13.5,A.F,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fKp=new B.I(!0,A.aR,null,null,null,null,12,A.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fxz=new B.d1(A.hL,A.dW,6)
D.dom=w([D.fxz],B.as("N<d1>"))
D.fLq=new B.I(!0,A.c,null,null,null,null,19,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.dom,null,null,null)
D.fLu=new B.I(!0,A.em,null,null,null,null,12.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fLy=new B.I(!0,A.bV,null,null,null,null,10.5,A.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fM9=new B.I(!0,A.bV,null,null,null,null,9.5,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fMh=new B.I(!0,A.aF,null,null,null,null,null,A.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNf=new B.I(!0,A.bV,null,null,null,null,9.5,A.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNo=new B.I(!0,A.c,null,null,null,null,60,A.u,null,-1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fNR=new B.I(!0,A.aF,null,null,null,null,10.5,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOn=new B.I(!0,A.aW,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fOp=new B.I(!0,A.c,null,null,null,null,10.5,A.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,I.aFZ,null,null,null)
D.fOw=new B.I(!0,A.c,null,null,null,null,12.5,A.a7,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fPf=new B.I(!0,A.by,null,null,null,null,10.5,A.u,null,0.5,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQl=new B.I(!0,A.uC,null,null,null,null,12.5,A.Q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fQY=new B.I(!0,A.bO,null,null,null,null,11.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fR6=new B.I(!0,A.aF,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fRV=new B.I(!0,A.ma,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fS5=new B.I(!0,A.cv,null,null,null,null,9.5,null,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZa=new B.I(!0,A.c,null,null,null,null,9.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTa=new B.I(!0,A.jr,null,null,null,null,30,A.u,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTs=new B.I(!0,A.bV,null,null,null,null,10.5,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fTY=new B.I(!0,A.be,null,null,null,null,30,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVr=new B.I(!0,A.w,null,null,null,null,12.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fVY=new B.I(!0,A.c,null,null,null,null,17,A.u,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWe=new B.I(!0,A.aW,null,null,null,null,26,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWB=new B.I(!0,A.c,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fWD=new B.I(!0,A.aW,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fXL=new B.I(!0,A.uC,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fY4=new B.I(!0,A.be,null,null,null,null,10.5,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.fYr=new B.D("\u26a0\ufe0f ",null,F.aYk,null,null,null,null,null,null,null,null,null)
D.fYE=new B.D("Drag to turn \xb7 pinch to zoom \xb7 tap a part to learn about it",null,X.y0,null,null,null,null,null,null,null,null,null)
D.h_e=new B.D("Pick one, then change it and see what happens.",null,X.y0,null,null,null,null,null,null,null,null,null)
D.fMN=new B.I(!0,A.ae,null,null,null,null,null,A.Q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0d=new B.D("What do you want to invent? Type it below, or tap an idea.",null,D.fMN,null,null,null,null,null,null,null,null,null)
D.fQT=new B.I(!0,A.c7,null,null,null,null,12.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h0K=new B.D("Burnt out! Press Repair.",null,D.fQT,null,null,null,null,null,null,null,null,null)
D.h1N=new B.D("Back to building",null,null,null,null,null,null,null,null,null,null,null)
D.h2q=new B.D("\ud83c\udfc6 All challenges done! Keep inventing.",null,A.ha,null,null,null,null,null,null,null,null,null)
D.h33=new B.D("Make it yours",null,A.jM,null,null,null,null,null,null,null,null,null)
D.h6g=new B.D("5G",null,A2.aYu,null,null,null,null,null,null,null,null,null)
D.h7c=new B.D("Pick how big the screen is on the board",null,P.hp,null,null,null,null,null,null,null,null,null)
D.fTJ=new B.I(!0,A.bV,null,null,null,null,9,A.u,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.h7n=new B.D("WHAT HAPPENS",null,D.fTJ,null,null,null,null,null,null,null,null,null)
D.h91=new B.D("Check",null,null,null,null,null,null,null,null,null,null,null)
D.h9F=new B.D("Change the words and pictures on the three slabs.",null,X.y0,null,null,null,null,null,null,null,null,null)
D.h9Q=new B.D("All the parts and wires will be removed.",null,A.hX,null,null,null,null,null,null,null,null,null)
D.ha9=new B.D("Let's go",null,null,null,null,null,null,null,null,null,null,null)
D.haH=new B.D("Tap the crank on the board again and again to spin it faster.",null,P.hp,null,null,null,null,null,null,null,null,null)
D.hbQ=new B.D("\ud83c\udfaf Challenges",null,A.dj,null,null,null,null,null,null,null,null,null)
D.hcl=new B.D("Remove this part",null,A1.aY5,null,null,null,null,null,null,null,null,null)
D.hcF=new B.D("Clear the board?",null,A.dp,null,null,null,null,null,null,null,null,null)
D.fTb=new B.I(!0,A.bs,null,null,null,null,17,A.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hcX=new B.D("How the Lab works",null,D.fTb,null,null,null,null,null,null,null,null,null)
D.fK5=new B.I(!0,A.c,null,null,null,null,16,A.u,null,0.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hdg=new B.D("Electronics Lab",null,D.fK5,null,null,null,null,A.a2,null,1,null,null)
D.hdk=new B.D("?",null,O.aZG,null,null,null,null,null,null,null,null,null)
D.heD=new B.D("Ready-made circuits",null,A.dj,null,null,null,null,null,null,null,null,null)
D.hfd=new B.D("Always 5 V out. The extra volts turn into heat, so a hungry gadget will make it too hot.",null,P.hp,null,null,null,null,null,null,null,null,null)
D.fWj=new B.I(!0,A.aW,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hiB=new B.D("\u26a0 There is no air here, so a parachute will not work.",null,D.fWj,null,null,null,null,null,null,null,null,null)
D.hjJ=new B.D("Download the scene (GIF)",null,A.d2,null,null,null,null,null,null,null,null,null)
D.hjM=new B.D("The WHAT HAPPENS box at the top reads your machine back to you. Press the sparkle button for ready-made machines to learn from.",null,A1.aY1,null,null,null,null,null,null,null,null,null)
D.hkg=new B.D("NGMY",null,A.w1,null,null,null,null,null,null,null,null,null)
D.hkv=new B.D("You build a machine. A little light runs along the wires, and every part it touches does something.",null,Af.LR,null,null,null,null,null,null,null,null,null)
D.hkT=new B.D("Tap it to change its setting. Drag from the right dot to connect.",null,A.ne,null,null,null,null,null,null,null,null,null)
D.hlX=new B.D("TOOLBOX",null,M.acy,null,null,null,null,null,null,null,null,null)
D.hKK=new B.b7("electronics-part-card",x.W)
D.hKM=new B.b7("device-learn-more",x.W)
D.hKT=new B.b7("device-remote",x.W)
D.hKZ=new B.b7("device-picture",x.W)
D.hLR=new B.b7("electronics-part-about",x.W)
D.hLX=new B.b7("body-loading",x.W)
D.hM2=new B.b7("device-fullscreen",x.W)
D.hMm=new B.b7("core-protocol-back",x.W)
D.hMr=new B.b7("core-protocol-title-frame",x.W)})();(function staticFields(){$.hzd=null
$.hz9=null
$.hza=null
$.hGp=0
$.i8Q=B.S(x.N,B.as("j0"))
$.i9o=B.S(x.N,B.as("j0"))
$.aQi=B.S(x.N,B.as("j0"))
$.hC2=A.aw})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"iIr","bIb",()=>{var u="led"
return B.a([C.aAV("Both together","Make the light glow only when BOTH switches are ON.",2,new C.fuv(),u),C.aAV("Either one","Make the light glow when AT LEAST ONE switch is ON.",2,new C.fuw(),u),C.aAV("Opposites","Make the light glow when the two switches are DIFFERENT (one ON, one OFF).",2,new C.fux(),u),C.aAV("Flip it","One switch only: make the light glow when the switch is OFF.",1,new C.fuE(),u),C.aAV("Not both","Make the light go OFF only when both switches are ON.",2,new C.fuF(),u),C.aAV("Safe lock","The buzzer must sound only when A is ON, B is ON and C is OFF.",3,new C.fuG(),"buzzer")],B.as("N<bef>"))})
w($,"iIU","bIc",()=>B.a([C.RN("UNIVERSE","Earth, space and gravity",A.R9,A.aI,new C.fuW()),C.RN("ELECTRONICS LAB","Batteries, wires, real circuits",Am.v4,A.aI,new C.fuX()),C.RN("DISCOVERY LAB","Body Explorer: a real 3D human",D.bUs,A.be,new C.fuY()),C.RN("TOOLBOX","Converter, clock, games",H.arQ,A.cS,new C.fuZ()),C.RN("REACTION LAB","Wire parts together",A.DL,A.bs,new C.fv_()),C.RN("SPARK PAINTER","Paint with light",A.Ic,A.cc,new C.fv0()),C.RN("ROCKET LANDER","Land softly on the pad",A.pR,A.aI,new C.fv1()),C.RN("TITLE ANIMATOR","Make a moving title",A.xm,A.bv,new C.fv2()),C.RN("CIRCUIT LAB","Connect logic, learn it",A.a4r,A.cu,new C.fv3())],B.as("N<bwt>")))
w($,"iKI","qU",()=>{var u,t,s=B.S(x.N,x.C)
for(u=0;u<76;++u){t=D.TY[u]
s.n(0,t.a,t)}return s})
v($,"ids","hPi",()=>B.Cs(0))
w($,"iIa","hPj",()=>{var u=B.b5Y()
u.seE(0,A.c.j(0.06))
u.c=2.2
u.d=A.bF
return u})
w($,"iIs","ajY",()=>B.a([C.GP("Light the bulb","You need a battery and a bulb joined in a loop. Wire the + of the battery to the bulb, and the bulb back to the battery.",new C.fuH()),C.GP("Make a flashlight","Add a switch into the loop, so you can turn the bulb on and off.",new C.fuI()),C.GP("Spin the motor","A battery and a motor in a loop will make it spin.",new C.fuJ()),C.GP("Light an LED safely","An LED burns out on its own. Put a resistor in the loop with it. Mind the + side of the LED!",new C.fuK()),C.GP("Light a bulb with no battery","Use a solar panel, a hand crank or a wind turbine instead of a battery.",new C.fuL()),C.GP("Play the radio","A radio needs about 3 volts or more. Try a 9 volt battery.",new C.fuy()),C.GP("Watch TV","A TV needs 6 volts or more. Set a battery to 12 volts, and wire the TV's + (left) dot towards the battery +.",new C.fuz()),C.GP("Charge a battery","A 1.5 V battery starts flat. Join it to a solar panel (+ to +, \u2212 to \u2212) until its charge bar is full.",new C.fuA()),C.GP("One battery, two gadgets","A TV needs 9 volts but a phone burns out. Use a step-down converter to give the phone 5 V from the same battery.",new C.fuB()),C.GP("Protect a radio","Put a diode in the loop with a radio. It only lets electricity go one way.",new C.fuC()),C.GP("Make toast","A heater turns electricity into heat. Make it glow bright orange.",new C.fuD())],B.as("N<beg>")))
w($,"iIW","hPN",()=>B.a([C.a2S("Spin the Wheel","Let luck decide","\ud83c\udfa1",A.aW,A.ci,new C.fvb()),C.a2S("Focus Timer","Work, then rest","\u23f1\ufe0f",A.c7,A.bA,new C.fvc()),C.a2S("Breathe","Calm down in a minute","\ud83e\udee7",A.f6,A.cD,new C.fvd()),C.a2S("Draw Pad","Sketch and share","\ud83c\udfa8",A.bG,A.b2,new C.fve()),C.a2S("Memory Match","Find the pairs","\ud83c\udccf",A.aI,A.cl,new C.fvf()),C.a2S("Simon Sounds","Copy the tune","\ud83c\udfb5",A.bv,A.bn,new C.fvg()),C.a2S("Tip & Split","Share the bill","\ud83e\uddfe",A.be,A.b5,new C.fvh()),C.a2S("Lucky Pocket","Dice, coin, number","\ud83c\udfb2",A.bj,A.ax,new C.fvi())],B.as("N<bxN>")))})()};
(a=>{a["f8n6WH3M6WhOvHgCYOttRsgmIbA="]=a.current})($__dart_deferred_initializers__);