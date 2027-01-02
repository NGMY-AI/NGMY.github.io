((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ilC(d){var x,w,v=B.a([],y.h)
for(x=d.length,w=0;w<x;++w)v.push(d[w].v(0))
return v},
Di(d){var x=0,w=B.j(y.f),v
var $async$Di=B.e(function(e,f){if(e===1)return B.f(f,w)
for(;;)switch(x){case 0:v=y.f
x=d!==D.fH3?2:4
break
case 2:x=5
return B.b(C.kE.hn("SystemChrome.setEnabledSystemUIMode",d.a8(),v),$async$Di)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.kE.hn("SystemChrome.setEnabledSystemUIOverlays",A.ilC(null),v),$async$Di)
case 6:case 3:return B.h(null,w)}})
return B.i($async$Di,w)},
ayy:function ayy(d,e){this.a=d
this.b=e},
hkU(d){var x,w,v,u
try{v=document
if(v.fullscreenElement==null){x=v.documentElement
if(x!=null){w=x.requestFullscreen()
if(d&&w!=null)B.ee(w,y.a).bD(new A.fSf(),y.f).eI(new A.fSg())}}else if(d)A.hDN()}catch(u){}},
hDN(){var x,w,v
try{x=window.screen.orientation
if(x==null)return
w=x.lock("landscape")
if(w!=null)B.ee(w,y.a).eI(new A.fwr())}catch(v){}},
bGn(){var x,w,v
try{x=window.screen.orientation
if(x!=null)x.unlock()}catch(w){}try{v=document
if(v.fullscreenElement!=null)v.webkitExitFullscreen()}catch(w){}},
fSf:function fSf(){},
fSg:function fSg(){},
fwr:function fwr(){}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[46],A)
D=c[184]
A.ayy.prototype={
a8(){return"SystemUiMode."+this.b}}
var z=a.updateTypes([])
A.fSf.prototype={
$1(d){return A.hDN()},
$S:47}
A.fSg.prototype={
$1(d){return null},
$S:33}
A.fwr.prototype={
$1(d){return null},
$S:33};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.ayy,B.m0)
w(B.hi,[A.fSf,A.fSg,A.fwr])})()
var y={h:B.ar("N<n>"),a:B.ar("aF?"),f:B.ar("~")};(function constants(){var x=a.makeConstList
D.H9=new B.u(1,0.8313725490196079,0.6274509803921569,0.09019607843137255,C.q)
D.anB=new B.R(10,6,10,0)
D.aD8=x([0.62,1],B.ar("N<G>"))
D.dx0=x([C.aR,C.bQ,C.bo,C.ao,C.aR],B.ar("N<u>"))
D.aXz=new B.he(C.A,0,6.283185307179586,C.x,D.dx0,null,null)
D.acm=new A.ayy(2,"immersiveSticky")
D.Lw=new A.ayy(3,"edgeToEdge")
D.fH3=new A.ayy(4,"manual")})()};
(a=>{a["O0ZjxC/9ORYb+Om+2h6+tQ1LKWo="]=a.current})($__dart_deferred_initializers__);