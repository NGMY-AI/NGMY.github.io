((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
izx(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Ds(d){var x=0,w=B.j(y.f),v
var $async$Ds=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fLA?2:4
break
case 2:x=5
return B.b(C.kZ.hn("SystemChrome.setEnabledSystemUIMode",d.a9(),v),$async$Ds)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kZ.hn("SystemChrome.setEnabledSystemUIOverlays",A.izx(null),v),$async$Ds)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Ds,w)},
azQ:function azQ(d,e){this.a=d
this.b=e},
hxG(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.em(w,y.a).bC(new A.h2Q(),y.f).eF(new A.h2R())}}else if(d)A.hQF()}catch(u){}},
hQF(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.em(w,y.a).eF(new A.fHM())}catch(v){}},
bIY(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
h2Q:function h2Q(){},
h2R:function h2R(){},
fHM:function fHM(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[175]
A.azQ.prototype={
a9(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.h2Q.prototype={
$1(d){return A.hQF()},
$S:47}
A.h2R.prototype={
$1(d){return null},
$S:32}
A.fHM.prototype={
$1(d){return null},
$S:32};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.azQ,B.lp)
w(B.hu,[A.h2Q,A.h2R,A.fHM])})()
var y={h:B.as("N<n>"),a:B.as("aG?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.Hz=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.aos=new B.Q(10,6,10,0)
D.aE5=x([0.62,1],B.as("N<F>"))
D.dAN=x([C.aT,C.bQ,C.bo,C.ao,C.aT],B.as("N<u>"))
D.aYz=new B.hh(C.z,0,6.283185307179586,C.w,D.dAN,null,null)
D.adf=new A.azQ(2,"immersiveSticky")
D.LO=new A.azQ(3,"edgeToEdge")
D.fLA=new A.azQ(4,"manual")})()};
(a=>{a["qh22/Gj73CAP91JqXgqrRgpS/XU="]=a.current})($__dart_deferred_initializers__);