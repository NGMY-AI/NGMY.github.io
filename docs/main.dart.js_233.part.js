((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ikr(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Dh(d){var x=0,w=B.j(y.f),v
var $async$Dh=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fGW?2:4
break
case 2:x=5
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$Dh)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kC.hm("SystemChrome.setEnabledSystemUIOverlays",A.ikr(null),v),$async$Dh)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Dh,w)},
ayp:function ayp(d,e){this.a=d
this.b=e},
hk8(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bD(new A.fRz(),y.f).eI(new A.fRA())}}else if(d)A.hCT()}catch(u){}},
hCT(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eI(new A.fvR())}catch(v){}},
bG3(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fRz:function fRz(){},
fRA:function fRA(){},
fvR:function fvR(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[184]
A.ayp.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fRz.prototype={
$1(d){return A.hCT()},
$S:47}
A.fRA.prototype={
$1(d){return null},
$S:33}
A.fvR.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ayp,B.lY)
w(B.hi,[A.fRz,A.fRA,A.fvR])})()
var y={h:B.ar("N<n>"),a:B.ar("aF?"),f:B.ar("~")};(function constants(){var x=a.makeConstList
D.H3=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.any=new B.R(10,6,10,0)
D.aD5=x([0.62,1],B.ar("N<F>"))
D.dwX=x([C.aQ,C.bQ,C.bo,C.ao,C.aQ],B.ar("N<u>"))
D.aXv=new B.he(C.A,0,6.283185307179586,C.x,D.dwX,null,null)
D.acg=new A.ayp(2,"immersiveSticky")
D.Lp=new A.ayp(3,"edgeToEdge")
D.fGW=new A.ayp(4,"manual")})()};
(a=>{a["6MgBvo15CbQWu42HCV0uGfo+wIo="]=a.current})($__dart_deferred_initializers__);