((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
iyX(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Do(d){var x=0,w=B.j(y.f),v
var $async$Do=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fKQ?2:4
break
case 2:x=5
return B.b(C.kY.hn("SystemChrome.setEnabledSystemUIMode",d.a9(),v),$async$Do)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kY.hn("SystemChrome.setEnabledSystemUIOverlays",A.iyX(null),v),$async$Do)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Do,w)},
azM:function azM(d,e){this.a=d
this.b=e},
hx6(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.em(w,y.a).bC(new A.h2h(),y.f).eF(new A.h2i())}}else if(d)A.hQ7()}catch(u){}},
hQ7(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.em(w,y.a).eF(new A.fHp())}catch(v){}},
bIP(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
h2h:function h2h(){},
h2i:function h2i(){},
fHp:function fHp(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[173]
A.azM.prototype={
a9(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.h2h.prototype={
$1(d){return A.hQ7()},
$S:47}
A.h2i.prototype={
$1(d){return null},
$S:31}
A.fHp.prototype={
$1(d){return null},
$S:31};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.azM,B.lp)
w(B.ht,[A.h2h,A.h2i,A.fHp])})()
var y={h:B.as("N<n>"),a:B.as("aG?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.Hx=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.aol=new B.R(10,6,10,0)
D.aDZ=x([0.62,1],B.as("N<F>"))
D.dAk=x([C.aT,C.bQ,C.bo,C.ao,C.aT],B.as("N<u>"))
D.aYr=new B.hh(C.z,0,6.283185307179586,C.w,D.dAk,null,null)
D.ade=new A.azM(2,"immersiveSticky")
D.LM=new A.azM(3,"edgeToEdge")
D.fKQ=new A.azM(4,"manual")})()};
(a=>{a["WRE8/+C65l0/osUAN1m+n6aYkmc="]=a.current})($__dart_deferred_initializers__);