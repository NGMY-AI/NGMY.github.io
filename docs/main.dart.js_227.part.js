((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ijf(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Da(d){var x=0,w=B.j(y.f),v
var $async$Da=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fEB?2:4
break
case 2:x=5
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$Da)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIOverlays",A.ijf(null),v),$async$Da)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Da,w)},
ayb:function ayb(d,e){this.a=d
this.b=e},
hj8(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bF(new A.fQD(),y.f).eQ(new A.fQE())}}else if(d)A.hBN()}catch(u){}},
hBN(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eQ(new A.fv3())}catch(v){}},
bFL(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fQD:function fQD(){},
fQE:function fQE(){},
fv3:function fv3(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[181]
A.ayb.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fQD.prototype={
$1(d){return A.hBN()},
$S:46}
A.fQE.prototype={
$1(d){return null},
$S:33}
A.fv3.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ayb,B.lY)
w(B.hv,[A.fQD,A.fQE,A.fv3])})()
var y={h:B.as("N<m>"),a:B.as("aE?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.GI=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.amP=new B.R(10,6,10,0)
D.aCm=x([0.62,1],B.as("N<F>"))
D.dv_=x([C.aQ,C.bQ,C.bo,C.ao,C.aQ],B.as("N<u>"))
D.aWM=new B.he(C.A,0,6.283185307179586,C.x,D.dv_,null,null)
D.abO=new A.ayb(2,"immersiveSticky")
D.L2=new A.ayb(3,"edgeToEdge")
D.fEB=new A.ayb(4,"manual")})()};
(a=>{a["OsIlSPXmcqb1ItoGshQIWyDbnHk="]=a.current})($__dart_deferred_initializers__);