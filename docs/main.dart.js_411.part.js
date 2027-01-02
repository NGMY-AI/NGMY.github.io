((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D={
i3v(a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.n.ap(22050*b0,1000),a6=a5*2,a7=new DataView(new ArrayBuffer(44+a6)),a8=new D.coB(a7)
a8.$2(0,"RIFF")
a7.setUint32(4,36+a6,!0)
a8.$2(8,"WAVE")
a8.$2(12,"fmt ")
a7.setUint32(16,16,!0)
a7.setUint16(20,1,!0)
a7.setUint16(22,1,!0)
a7.setUint32(24,22050,!0)
a7.setUint32(28,44100,!0)
a7.setUint16(32,2,!0)
a7.setUint16(34,16,!0)
a8.$2(36,"data")
a7.setUint32(40,a6,!0)
x=new B.e1()
x.cV(3)
w=3
v=0.006
u=!1
t=0
switch(b3){case"piano":s=A.dd5
r=A.djq
w=3.4
break
case"organ":s=A.dic
r=A.dAC
v=0.02
u=!0
break
case"bell":s=A.d7V
r=A.d6s
w=2.4
break
case"pluck":s=A.dd4
r=A.cSk
w=7
break
case"synth":s=A.dBF
r=A.dDE
v=0.012
u=!0
break
case"flute":s=A.dIW
r=A.cs_
v=0.07
u=!0
t=0.035
break
default:s=A.aw4
r=A.aw4}a6=s.length
q=B.c8(a6,0,!1,y.b)
for(p=b3.length!==0,o=-w,n=o*0.12,m=t>0,l=b3!=="bell",k=b3!=="piano",j=b3==="pluck",i=0,h=0;h<a5;++h){g=h/22050
f=1-h/a5
e=a9*(1+b2*f)
if(p){for(f=6.283185307179586*e,d=o*g,a0=0,a1=0;a1<a6;++a1){a2=q[a1]+f*r[a1]/22050
q[a1]=a2
a3=!l||!k||j?Math.exp(d*(1+a1*0.35)):1
a0+=Math.sin(a2)*s[a1]*a3}a0/=1.9
if(m)a0+=(x.ag()*2-1)*t
a4=Math.min(1,g/v)*Math.min(1,(a5-h)/1984.5)
a0*=u?a4:a4*Math.exp(n*g)}else{i+=6.283185307179586*e/22050
switch(b1){case"square":d=Math.sin(i)>=0?0.6:-0.6
break
case"noise":d=(x.ag()*2-1)*0.8
break
case"tri":d=0.6366197723675814*Math.asin(Math.sin(i))
break
case"saw":d=C.h.F(i/6.283185307179586,1)*1.2-0.6
break
default:d=Math.sin(i)
break}a0=d*(Math.min(1,h/120)*Math.pow(f,1.6))}a7.setInt16(44+h*2,C.n.D(C.h.R(a0*0.8*32e3),-32768,32767),!0)}return J.eP(C.dH.gaT(a7))},
dJ(d,e,f,g,h,i){return D.i3x(d,e,f,g,h,i)},
i3x(d,e,f,g,h,i){var x=0,w=B.j(y.f),v=1,u=[],t,s,r,q,p,o
var $async$dJ=B.e(function(j,k){if(j===1){u.push(k)
x=v}for(;;)switch(x){case 0:v=3
t=""+C.h.R(d)+"|"+f+"|"+i+"|"+B.v(g)+"|"+e
s=$.i3u.bX(0,t,new D.coD(d,f,i,g,e))
if($.coA.length<12){q=B.a5d()
q.Oi(C.aUR)
$.coA.push(q)}q=$.hwi
$.hwi=q+1
r=$.coA[C.n.F(q,$.coA.length)]
x=6
return B.b(J.hRy(r,new B.a5t(s,null),h),$async$dJ)
case 6:v=1
x=5
break
case 3:v=2
o=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.h(null,w)
case 1:return B.f(u.at(-1),w)}})
return B.i($async$dJ,w)},
coB:function coB(d){this.a=d},
coD:function coD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h}},A
J=c[1]
B=c[0]
C=c[2]
D=a.updateHolder(c[44],D)
A=c[151]
var z=a.updateTypes([])
D.coB.prototype={
$2(d,e){var x,w,v,u
for(x=e.length,w=this.a,v=w.$flags|0,u=0;u<x;++u){v&2&&B.aj(w,9)
w.setUint8(d+u,e.charCodeAt(u))}},
$S:757}
D.coD.prototype={
$0(){var x=this
return D.i3v(x.a,x.b,x.c,x.d,x.e)},
$S:275};(function inheritance(){var x=a.inherit
x(D.coB,B.j2)
x(D.coD,B.iJ)})()
var y={h:B.ar("N<G>"),b:B.ar("G"),f:B.ar("~")};(function constants(){var x=a.makeConstList
A.ajU=new B.u(1,1,0.8235294117647058,0.47843137254901963,C.q)
A.Ct=new B.u(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,C.q)
A.mc=new B.u(1,0.10588235294117647,0.10588235294117647,0.12156862745098039,C.q)
A.qN=new B.u(1,1,0.8784313725490196,0.4,C.q)
A.nK=new B.R(0,0,7,0)
A.a4I=new B.Z(983467,"MaterialIcons",!1)
A.aw4=x([1],y.h)
A.cs_=x([1,2,3],y.h)
A.azK=x([1,-1],y.h)
A.cSk=x([1,2,3,4,5,6,7],y.h)
A.d6s=x([1,2.76,5.4,8.93,13.3],y.h)
A.d7V=x([1,0.6,0.38,0.22,0.12],y.h)
A.dd4=x([1,0.7,0.45,0.28,0.16,0.1,0.06],y.h)
A.dd5=x([1,0.55,0.32,0.2,0.12,0.07],y.h)
A.dic=x([1,0.6,0.45,0.3,0.22,0.15],y.h)
A.djq=x([1,2,3,4,5,6],y.h)
A.dAC=x([1,2,3,4,6,8],y.h)
A.dBF=x([1,0.5,0.33,0.25,0.2,0.16,0.14,0.12],y.h)
A.dDE=x([1,2,3,4,5,6,7,8],y.h)
A.dIW=x([1,0.18,0.06],y.h)
A.ezr={"SPARK PAINTER":0,"MANDALA MAKER":1,"TITLE ANIMATOR":2,"PALETTE LAB":3,"GRAVITY TOY":4,"FIREWORK DESIGNER":5,"CIRCUIT LAB":6,"PERIODIC TABLE":7,"BODY EXPLORER":8,"SPIN THE WHEEL":9,"FOCUS TIMER":10,"MEMORY MATCH":11,"LUCKY POCKET":12,"ELECTRONICS LAB":13,"CONSTRUCTION LAB":14,"AI INVENTOR":15,"MAGNET LAB":16,"RADIO LAB":17,"POWER PLANT":18,"POWER GRID":19,"INTERNET JOURNEY":20,"ROBOT CODER":21,"BUG SMASHER":22,"ROCKET LANDER":23,"DATA SNAKE":24,"BINARY 2048":25,"SIGNAL BREAKER":26,"PASSWORD LAB":27,"WAVE LAB":28,"BUG HUNT":29,"OPTICS LAB":30,"ATOM BUILDER":31,"PIXEL TV":32}
A.aLq=new B.bh(A.ezr,["sparkle","sparkle","whoosh","click","bounce","pop","tech","lab","organic","click","tech","bubble","click","tech","tech","tech","tech","tech","tech","tech","tech","tech","pop","space","bubble","click","zap","click","tech","click","sparkle","lab","tech"],B.ar("bh<n,n>"))
A.ad9=new B.I(!0,C.aF,null,null,null,null,10.5,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.i3u=B.S(B.ar("n"),B.ar("dz"))
$.coA=B.a([],B.ar("N<akE>"))
$.hwi=0
$.auo="music"})()};
(a=>{a["JQ8WxD9W8eFpKLtCe8PIVsPGFck="]=a.current})($__dart_deferred_initializers__);