((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
iyn(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Dn(d){var x=0,w=B.j(y.f),v
var $async$Dn=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fKF?2:4
break
case 2:x=5
return B.b(C.kY.hl("SystemChrome.setEnabledSystemUIMode",d.a9(),v),$async$Dn)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kY.hl("SystemChrome.setEnabledSystemUIOverlays",A.iyn(null),v),$async$Dn)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Dn,w)},
azI:function azI(d,e){this.a=d
this.b=e},
hwG(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.el(w,y.a).bB(new A.h1Y(),y.f).eI(new A.h1Z())}}else if(d)A.hPC()}catch(u){}},
hPC(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.el(w,y.a).eI(new A.fH5())}catch(v){}},
bIJ(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
h1Y:function h1Y(){},
h1Z:function h1Z(){},
fH5:function fH5(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[173]
A.azI.prototype={
a9(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.h1Y.prototype={
$1(d){return A.hPC()},
$S:47}
A.h1Z.prototype={
$1(d){return null},
$S:29}
A.fH5.prototype={
$1(d){return null},
$S:29};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.azI,B.lp)
w(B.ht,[A.h1Y,A.h1Z,A.fH5])})()
var y={h:B.as("N<o>"),a:B.as("aG?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.Hx=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.aok=new B.R(10,6,10,0)
D.aDW=x([0.62,1],B.as("N<F>"))
D.dAh=x([C.aT,C.bQ,C.bo,C.ao,C.aT],B.as("N<u>"))
D.aYo=new B.hh(C.z,0,6.283185307179586,C.w,D.dAh,null,null)
D.add=new A.azI(2,"immersiveSticky")
D.LL=new A.azI(3,"edgeToEdge")
D.fKF=new A.azI(4,"manual")})()};
(a=>{a["eTr2nmRK3Zt9GngaZVf2kidy6vU="]=a.current})($__dart_deferred_initializers__);