((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hFB(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3T(d){var y,x,w,v
if(d==null){if(A.fJd()==null)$.hh0="en_US"
y=A.fJd()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hFB(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aY(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hmF(d,e,f){var y,x,w,v
if(d==null){if(A.fJd()==null)$.hh0="en_US"
y=A.fJd()
y.toString
return A.hmF(y,e,f)}if(e.$1(d))return d
x=[A.ipi(),A.ipk(),A.ipj(),new A.h98(),new A.h99(),new A.h9a()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ilF(d)},
ilF(d){throw B.V(B.dF('Invalid locale "'+d+'"',null))},
hjF(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hLf(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hFB(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
h98:function h98(){},
h99:function h99(){},
h9a:function h9a(){},
fJd(){var y=B.aZ($.bF.h(0,D.fGY))
return y==null?$.hh0:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["n(n)","n(n?)"])
A.h98.prototype={
$1(d){return A.hjF(A.hLf(d))},
$S:14}
A.h99.prototype={
$1(d){return A.hjF(A.a3T(d))},
$S:14}
A.h9a.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"ipi","a3T",1)
y(A,"ipj","hjF",0)
y(A,"ipk","hLf",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h98,A.h99,A.h9a])})();(function constants(){D.fGY=new B.pY("Intl.locale")})();(function staticFields(){$.hh0=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iK6","h9W",()=>48)})()};
(a=>{a["X6XvZ5+VnSY4G4gjRV3ugHMRYOk="]=a.current})($__dart_deferred_initializers__);