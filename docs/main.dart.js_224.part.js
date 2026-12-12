((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
izF(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Ds(d){var x=0,w=B.j(y.f),v
var $async$Ds=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fLB?2:4
break
case 2:x=5
return B.b(C.kZ.hn("SystemChrome.setEnabledSystemUIMode",d.a9(),v),$async$Ds)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kZ.hn("SystemChrome.setEnabledSystemUIOverlays",A.izF(null),v),$async$Ds)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Ds,w)},
azS:function azS(d,e){this.a=d
this.b=e},
hxL(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.em(w,y.a).bC(new A.h2V(),y.f).eF(new A.h2W())}}else if(d)A.hQK()}catch(u){}},
hQK(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.em(w,y.a).eF(new A.fHQ())}catch(v){}},
bIZ(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
h2V:function h2V(){},
h2W:function h2W(){},
fHQ:function fHQ(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[47],A)
D=c[179]
A.azS.prototype={
a9(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.h2V.prototype={
$1(d){return A.hQK()},
$S:47}
A.h2W.prototype={
$1(d){return null},
$S:32}
A.fHQ.prototype={
$1(d){return null},
$S:32};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.azS,B.lp)
w(B.hk,[A.h2V,A.h2W,A.fHQ])})()
var y={h:B.as("N<n>"),a:B.as("aG?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.Hz=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.aot=new B.Q(10,6,10,0)
D.aE7=x([0.62,1],B.as("N<F>"))
D.dAO=x([C.aT,C.bQ,C.bo,C.ao,C.aT],B.as("N<u>"))
D.aYB=new B.hh(C.z,0,6.283185307179586,C.w,D.dAO,null,null)
D.adg=new A.azS(2,"immersiveSticky")
D.LO=new A.azS(3,"edgeToEdge")
D.fLB=new A.azS(4,"manual")})()};
(a=>{a["h/dPMPQXQsJjphmnb4Od4ttl43E="]=a.current})($__dart_deferred_initializers__);