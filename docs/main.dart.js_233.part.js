((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ik9(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
De(d){var x=0,w=B.j(y.f),v
var $async$De=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fFd?2:4
break
case 2:x=5
return B.b(C.kD.hm("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$De)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kD.hm("SystemChrome.setEnabledSystemUIOverlays",A.ik9(null),v),$async$De)
case 6:case 3:return B.h(null,w)}})
return B.i($async$De,w)},
ayk:function ayk(d,e){this.a=d
this.b=e},
hjS(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bD(new A.fRi(),y.f).eK(new A.fRj())}}else if(d)A.hCA()}catch(u){}},
hCA(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eK(new A.fvF())}catch(v){}},
bFY(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fRi:function fRi(){},
fRj:function fRj(){},
fvF:function fvF(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[184]
A.ayk.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fRi.prototype={
$1(d){return A.hCA()},
$S:45}
A.fRj.prototype={
$1(d){return null},
$S:33}
A.fvF.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ayk,B.lY)
w(B.hi,[A.fRi,A.fRj,A.fvF])})()
var y={h:B.as("N<m>"),a:B.as("aF?"),f:B.as("~")};(function constants(){var x=a.makeConstList
D.GO=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.amY=new B.R(10,6,10,0)
D.aCt=x([0.62,1],B.as("N<F>"))
D.dvz=x([C.aR,C.bQ,C.bo,C.ao,C.aR],B.as("N<u>"))
D.aWT=new B.he(C.A,0,6.283185307179586,C.x,D.dvz,null,null)
D.abV=new A.ayk(2,"immersiveSticky")
D.La=new A.ayk(3,"edgeToEdge")
D.fFd=new A.ayk(4,"manual")})()};
(a=>{a["qgGBMqDwglRoxvtO2wCRUj1hpVE="]=a.current})($__dart_deferred_initializers__);