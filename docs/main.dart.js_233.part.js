((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ikH(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Dj(d){var x=0,w=B.j(y.f),v
var $async$Dj=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fGW?2:4
break
case 2:x=5
return B.b(C.kD.hn("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$Dj)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kD.hn("SystemChrome.setEnabledSystemUIOverlays",A.ikH(null),v),$async$Dj)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Dj,w)},
ayt:function ayt(d,e){this.a=d
this.b=e},
hkg(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bD(new A.fRI(),y.f).eI(new A.fRJ())}}else if(d)A.hD2()}catch(u){}},
hD2(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eI(new A.fw_())}catch(v){}},
bGa(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fRI:function fRI(){},
fRJ:function fRJ(){},
fw_:function fw_(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[184]
A.ayt.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fRI.prototype={
$1(d){return A.hD2()},
$S:46}
A.fRJ.prototype={
$1(d){return null},
$S:33}
A.fw_.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ayt,B.lY)
w(B.hi,[A.fRI,A.fRJ,A.fw_])})()
var y={h:B.ar("N<n>"),a:B.ar("aF?"),f:B.ar("~")};(function constants(){var x=a.makeConstList
D.H3=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.any=new B.R(10,6,10,0)
D.aD5=x([0.62,1],B.ar("N<F>"))
D.dwX=x([C.aQ,C.bQ,C.bo,C.ao,C.aQ],B.ar("N<u>"))
D.aXv=new B.he(C.A,0,6.283185307179586,C.x,D.dwX,null,null)
D.ach=new A.ayt(2,"immersiveSticky")
D.Lq=new A.ayt(3,"edgeToEdge")
D.fGW=new A.ayt(4,"manual")})()};
(a=>{a["yDhLIFlhWckqaX9iTSP76WtoY+8="]=a.current})($__dart_deferred_initializers__);