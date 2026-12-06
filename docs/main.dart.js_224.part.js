((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
iyv(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Do(d){var x=0,w=B.j(y.f),v
var $async$Do=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fKF?2:4
break
case 2:x=5
return B.b(C.kY.hl("SystemChrome.setEnabledSystemUIMode",d.a9(),v),$async$Do)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kY.hl("SystemChrome.setEnabledSystemUIOverlays",A.iyv(null),v),$async$Do)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Do,w)},
azK:function azK(d,e){this.a=d
this.b=e},
hwJ(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.el(w,y.a).bB(new A.h2_(),y.f).eI(new A.h20())}}else if(d)A.hPJ()}catch(u){}},
hPJ(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.el(w,y.a).eI(new A.fH9())}catch(v){}},
bIL(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
h2_:function h2_(){},
h20:function h20(){},
fH9:function fH9(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[173]
A.azK.prototype={
a9(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.h2_.prototype={
$1(d){return A.hPJ()},
$S:47}
A.h20.prototype={
$1(d){return null},
$S:29}
A.fH9.prototype={
$1(d){return null},
$S:29};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.azK,B.lp)
w(B.ht,[A.h2_,A.h20,A.fH9])})()
var y={h:B.as("N<o>"),a:B.as("aG?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.Hx=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.aok=new B.R(10,6,10,0)
D.aDW=x([0.62,1],B.as("N<F>"))
D.dAh=x([C.aT,C.bQ,C.bo,C.ao,C.aT],B.as("N<u>"))
D.aYo=new B.hh(C.z,0,6.283185307179586,C.w,D.dAh,null,null)
D.add=new A.azK(2,"immersiveSticky")
D.LL=new A.azK(3,"edgeToEdge")
D.fKF=new A.azK(4,"manual")})()};
(a=>{a["cMJzxrDIkHRYrcmQ41rKIwxlGDc="]=a.current})($__dart_deferred_initializers__);