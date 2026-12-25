((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ij9(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
D9(d){var x=0,w=B.j(y.f),v
var $async$D9=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fEB?2:4
break
case 2:x=5
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$D9)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIOverlays",A.ij9(null),v),$async$D9)
case 6:case 3:return B.h(null,w)}})
return B.i($async$D9,w)},
ay9:function ay9(d,e){this.a=d
this.b=e},
hj4(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bD(new A.fQz(),y.f).eQ(new A.fQA())}}else if(d)A.hBI()}catch(u){}},
hBI(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eQ(new A.fv_())}catch(v){}},
bFI(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fQz:function fQz(){},
fQA:function fQA(){},
fv_:function fv_(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[181]
A.ay9.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fQz.prototype={
$1(d){return A.hBI()},
$S:45}
A.fQA.prototype={
$1(d){return null},
$S:33}
A.fv_.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ay9,B.lY)
w(B.hv,[A.fQz,A.fQA,A.fv_])})()
var y={h:B.as("N<m>"),a:B.as("aE?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.GI=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.amP=new B.R(10,6,10,0)
D.aCm=x([0.62,1],B.as("N<F>"))
D.duZ=x([C.aQ,C.bQ,C.bo,C.ao,C.aQ],B.as("N<u>"))
D.aWL=new B.he(C.A,0,6.283185307179586,C.x,D.duZ,null,null)
D.abO=new A.ay9(2,"immersiveSticky")
D.L2=new A.ay9(3,"edgeToEdge")
D.fEB=new A.ay9(4,"manual")})()};
(a=>{a["j2zx8hG3ETbigFIgjvcdM4GyP1Y="]=a.current})($__dart_deferred_initializers__);