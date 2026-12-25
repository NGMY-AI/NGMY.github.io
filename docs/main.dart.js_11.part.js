((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hDJ(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3D(d){var y,x,w,v
if(d==null){if(A.fHH()==null)$.hfl="en_US"
y=A.fHH()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hDJ(d)
if(x===-1)return d
w=C.a.aw(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hkZ(d,e,f){var y,x,w,v
if(d==null){if(A.fHH()==null)$.hfl="en_US"
y=A.fHH()
y.toString
return A.hkZ(y,e,f)}if(e.$1(d))return d
x=[A.in1(),A.in3(),A.in2(),new A.h7x(),new A.h7y(),new A.h7z()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ijw(d)},
ijw(d){throw B.V(B.dL('Invalid locale "'+d+'"',null))},
hi1(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hJl(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hDJ(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.aw(d,0,x).toLowerCase()},
h7x:function h7x(){},
h7y:function h7y(){},
h7z:function h7z(){},
fHH(){var y=B.b_($.bF.h(0,D.fEA))
return y==null?$.hfl:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[60],A)
D=c[324]
var z=a.updateTypes(["m(m)","m(m?)"])
A.h7x.prototype={
$1(d){return A.hi1(A.hJl(d))},
$S:14}
A.h7y.prototype={
$1(d){return A.hi1(A.a3D(d))},
$S:14}
A.h7z.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"in1","a3D",1)
y(A,"in2","hi1",0)
y(A,"in3","hJl",0)})();(function inheritance(){var y=a.inheritMany
y(B.hv,[A.h7x,A.h7y,A.h7z])})();(function constants(){D.fEA=new B.pX("Intl.locale")})();(function staticFields(){$.hfl=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iHs","h8j",()=>48)})()};
(a=>{a["5p0Aka73h/kLmoXhr6SFg4ONNUk="]=a.current})($__dart_deferred_initializers__);