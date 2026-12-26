((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hEP(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3R(d){var y,x,w,v
if(d==null){if(A.fID()==null)$.hgn="en_US"
y=A.fID()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hEP(d)
if(x===-1)return d
w=C.a.az(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hm1(d,e,f){var y,x,w,v
if(d==null){if(A.fID()==null)$.hgn="en_US"
y=A.fID()
y.toString
return A.hm1(y,e,f)}if(e.$1(d))return d
x=[A.iok(),A.iom(),A.iol(),new A.h8x(),new A.h8y(),new A.h8z()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ikI(d)},
ikI(d){throw B.V(B.dG('Invalid locale "'+d+'"',null))},
hj1(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hKs(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hEP(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.az(d,0,x).toLowerCase()},
h8x:function h8x(){},
h8y:function h8y(){},
h8z:function h8z(){},
fID(){var y=B.aZ($.bF.h(0,D.fGV))
return y==null?$.hgn:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["n(n)","n(n?)"])
A.h8x.prototype={
$1(d){return A.hj1(A.hKs(d))},
$S:14}
A.h8y.prototype={
$1(d){return A.hj1(A.a3R(d))},
$S:14}
A.h8z.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"iok","a3R",1)
y(A,"iol","hj1",0)
y(A,"iom","hKs",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h8x,A.h8y,A.h8z])})();(function constants(){D.fGV=new B.pY("Intl.locale")})();(function staticFields(){$.hgn=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iIS","h9j",()=>48)})()};
(a=>{a["X4/5cMNSn7dudSfVMCn8MSz5uUQ="]=a.current})($__dart_deferred_initializers__);