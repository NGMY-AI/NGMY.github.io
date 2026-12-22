((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hDh(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3D(d){var y,x,w,v
if(d==null){if(A.fHh()==null)$.heW="en_US"
y=A.fHh()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hDh(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aZ(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hkz(d,e,f){var y,x,w,v
if(d==null){if(A.fHh()==null)$.heW="en_US"
y=A.fHh()
y.toString
return A.hkz(y,e,f)}if(e.$1(d))return d
x=[A.imz(),A.imB(),A.imA(),new A.h77(),new A.h78(),new A.h79()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ij3(d)},
ij3(d){throw B.V(B.dL('Invalid locale "'+d+'"',null))},
hhC(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hIU(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hDh(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
h77:function h77(){},
h78:function h78(){},
h79:function h79(){},
fHh(){var y=B.aZ($.bF.h(0,D.fEn))
return y==null?$.heW:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[60],A)
D=c[323]
var z=a.updateTypes(["m(m)","m(m?)"])
A.h77.prototype={
$1(d){return A.hhC(A.hIU(d))},
$S:14}
A.h78.prototype={
$1(d){return A.hhC(A.a3D(d))},
$S:14}
A.h79.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"imz","a3D",1)
y(A,"imA","hhC",0)
y(A,"imB","hIU",0)})();(function inheritance(){var y=a.inheritMany
y(B.hv,[A.h77,A.h78,A.h79])})();(function constants(){D.fEn=new B.pX("Intl.locale")})();(function staticFields(){$.heW=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iGZ","h7U",()=>48)})()};
(a=>{a["+tpHxrn7KjrmTEJS8yLRjA4R9Dk="]=a.current})($__dart_deferred_initializers__);