((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ilo(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Dj(d){var x=0,w=B.j(y.f),v
var $async$Dj=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fGZ?2:4
break
case 2:x=5
return B.b(C.kD.hn("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$Dj)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kD.hn("SystemChrome.setEnabledSystemUIOverlays",A.ilo(null),v),$async$Dj)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Dj,w)},
ayy:function ayy(d,e){this.a=d
this.b=e},
hkM(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bD(new A.fS9(),y.f).eI(new A.fSa())}}else if(d)A.hDF()}catch(u){}},
hDF(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eI(new A.fwp())}catch(v){}},
bGm(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fS9:function fS9(){},
fSa:function fSa(){},
fwp:function fwp(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[184]
A.ayy.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fS9.prototype={
$1(d){return A.hDF()},
$S:47}
A.fSa.prototype={
$1(d){return null},
$S:33}
A.fwp.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ayy,B.m0)
w(B.hi,[A.fS9,A.fSa,A.fwp])})()
var y={h:B.as("N<n>"),a:B.as("aF?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.H3=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.anz=new B.R(10,6,10,0)
D.aD6=x([0.62,1],B.as("N<F>"))
D.dwZ=x([C.aQ,C.bQ,C.bo,C.ao,C.aQ],B.as("N<u>"))
D.aXx=new B.he(C.A,0,6.283185307179586,C.x,D.dwZ,null,null)
D.aci=new A.ayy(2,"immersiveSticky")
D.Lq=new A.ayy(3,"edgeToEdge")
D.fGZ=new A.ayy(4,"manual")})()};
(a=>{a["2sTKQ8GACE74g3XJRTrr+Z4qvGA="]=a.current})($__dart_deferred_initializers__);