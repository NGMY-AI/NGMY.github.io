((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ij7(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
D9(d){var x=0,w=B.j(y.f),v
var $async$D9=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fEA?2:4
break
case 2:x=5
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$D9)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIOverlays",A.ij7(null),v),$async$D9)
case 6:case 3:return B.h(null,w)}})
return B.i($async$D9,w)},
ay9:function ay9(d,e){this.a=d
this.b=e},
hj3(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bD(new A.fQy(),y.f).eQ(new A.fQz())}}else if(d)A.hBG()}catch(u){}},
hBG(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eQ(new A.fuZ())}catch(v){}},
bFI(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fQy:function fQy(){},
fQz:function fQz(){},
fuZ:function fuZ(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[181]
A.ay9.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fQy.prototype={
$1(d){return A.hBG()},
$S:45}
A.fQz.prototype={
$1(d){return null},
$S:33}
A.fuZ.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ay9,B.lY)
w(B.hv,[A.fQy,A.fQz,A.fuZ])})()
var y={h:B.as("N<m>"),a:B.as("aE?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.GI=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.amN=new B.R(10,6,10,0)
D.aCk=x([0.62,1],B.as("N<F>"))
D.duY=x([C.aQ,C.bQ,C.bo,C.ao,C.aQ],B.as("N<u>"))
D.aWJ=new B.he(C.A,0,6.283185307179586,C.x,D.duY,null,null)
D.abN=new A.ay9(2,"immersiveSticky")
D.L2=new A.ay9(3,"edgeToEdge")
D.fEA=new A.ay9(4,"manual")})()};
(a=>{a["0YlZxeFe7OuZBuCDjFXi8M8ledw="]=a.current})($__dart_deferred_initializers__);