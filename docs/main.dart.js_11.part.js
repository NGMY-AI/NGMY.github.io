((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hSJ(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4y(d){var y,x,w,v
if(d==null){if(A.fUP()==null)$.htP="en_US"
y=A.fUP()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hSJ(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aW(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hzK(d,e,f){var y,x,w,v
if(d==null){if(A.fUP()==null)$.htP="en_US"
y=A.fUP()
y.toString
return A.hzK(y,e,f)}if(e.$1(d))return d
x=[A.iDA(),A.iDC(),A.iDB(),new A.hlP(),new A.hlQ(),new A.hlR()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.izZ(d)},
izZ(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hwx(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hYQ(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hSJ(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hlP:function hlP(){},
hlQ:function hlQ(){},
hlR:function hlR(){},
fUP(){var y=B.aX($.bH.h(0,D.fLA))
return y==null?$.htP:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[62],A)
D=c[329]
var z=a.updateTypes(["n(n)","n(n?)"])
A.hlP.prototype={
$1(d){return A.hwx(A.hYQ(d))},
$S:15}
A.hlQ.prototype={
$1(d){return A.hwx(A.a4y(d))},
$S:15}
A.hlR.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iDA","a4y",1)
y(A,"iDB","hwx",0)
y(A,"iDC","hYQ",0)})();(function inheritance(){var y=a.inheritMany
y(B.hk,[A.hlP,A.hlQ,A.hlR])})();(function constants(){D.fLA=new B.q9("Intl.locale")})();(function staticFields(){$.htP=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iYf","hmB",()=>48)})()};
(a=>{a["PdJjlwGnaBmNRfoyduSRUPwj0Tw="]=a.current})($__dart_deferred_initializers__);