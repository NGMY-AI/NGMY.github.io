((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hSD(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4x(d){var y,x,w,v
if(d==null){if(A.fUL()==null)$.htK="en_US"
y=A.fUL()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hSD(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aW(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hzF(d,e,f){var y,x,w,v
if(d==null){if(A.fUL()==null)$.htK="en_US"
y=A.fUL()
y.toString
return A.hzF(y,e,f)}if(e.$1(d))return d
x=[A.iDs(),A.iDu(),A.iDt(),new A.hlK(),new A.hlL(),new A.hlM()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.izR(d)},
izR(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hws(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hYK(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hSD(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hlK:function hlK(){},
hlL:function hlL(){},
hlM:function hlM(){},
fUL(){var y=B.aX($.bH.h(0,D.fLz))
return y==null?$.htK:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[325]
var z=a.updateTypes(["n(n)","n(n?)"])
A.hlK.prototype={
$1(d){return A.hws(A.hYK(d))},
$S:15}
A.hlL.prototype={
$1(d){return A.hws(A.a4x(d))},
$S:15}
A.hlM.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iDs","a4x",1)
y(A,"iDt","hws",0)
y(A,"iDu","hYK",0)})();(function inheritance(){var y=a.inheritMany
y(B.hu,[A.hlK,A.hlL,A.hlM])})();(function constants(){D.fLz=new B.q8("Intl.locale")})();(function staticFields(){$.htK=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iY5","hmw",()=>48)})()};
(a=>{a["GMAyC9XvTppIb/AK+cXov9n2dog="]=a.current})($__dart_deferred_initializers__);