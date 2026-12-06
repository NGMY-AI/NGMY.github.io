((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
izc(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Dr(d){var x=0,w=B.j(y.f),v
var $async$Dr=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fLb?2:4
break
case 2:x=5
return B.b(C.kZ.hn("SystemChrome.setEnabledSystemUIMode",d.a9(),v),$async$Dr)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kZ.hn("SystemChrome.setEnabledSystemUIOverlays",A.izc(null),v),$async$Dr)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Dr,w)},
azO:function azO(d,e){this.a=d
this.b=e},
hxn(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.em(w,y.a).bC(new A.h2y(),y.f).eF(new A.h2z())}}else if(d)A.hQm()}catch(u){}},
hQm(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.em(w,y.a).eF(new A.fHG())}catch(v){}},
bIW(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
h2y:function h2y(){},
h2z:function h2z(){},
fHG:function fHG(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[175]
A.azO.prototype={
a9(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.h2y.prototype={
$1(d){return A.hQm()},
$S:47}
A.h2z.prototype={
$1(d){return null},
$S:32}
A.fHG.prototype={
$1(d){return null},
$S:32};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.azO,B.lp)
w(B.hu,[A.h2y,A.h2z,A.fHG])})()
var y={h:B.as("N<n>"),a:B.as("aG?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.Hx=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.aom=new B.Q(10,6,10,0)
D.aE_=x([0.62,1],B.as("N<F>"))
D.dAq=x([C.aT,C.bQ,C.bo,C.ao,C.aT],B.as("N<u>"))
D.aYt=new B.hh(C.z,0,6.283185307179586,C.w,D.dAq,null,null)
D.ade=new A.azO(2,"immersiveSticky")
D.LM=new A.azO(3,"edgeToEdge")
D.fLb=new A.azO(4,"manual")})()};
(a=>{a["LSa0FGAeb3GnDbmY8LrLGpcTRmA="]=a.current})($__dart_deferred_initializers__);