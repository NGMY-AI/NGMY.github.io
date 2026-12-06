((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hSk(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4w(d){var y,x,w,v
if(d==null){if(A.fUt()==null)$.hts="en_US"
y=A.fUt()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hSk(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aW(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hzm(d,e,f){var y,x,w,v
if(d==null){if(A.fUt()==null)$.hts="en_US"
y=A.fUt()
y.toString
return A.hzm(y,e,f)}if(e.$1(d))return d
x=[A.iD5(),A.iD7(),A.iD6(),new A.hls(),new A.hlt(),new A.hlu()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.izw(d)},
izw(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hw9(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hYq(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hSk(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hls:function hls(){},
hlt:function hlt(){},
hlu:function hlu(){},
fUt(){var y=B.aX($.bH.h(0,D.fLa))
return y==null?$.hts:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[325]
var z=a.updateTypes(["n(n)","n(n?)"])
A.hls.prototype={
$1(d){return A.hw9(A.hYq(d))},
$S:15}
A.hlt.prototype={
$1(d){return A.hw9(A.a4w(d))},
$S:15}
A.hlu.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iD5","a4w",1)
y(A,"iD6","hw9",0)
y(A,"iD7","hYq",0)})();(function inheritance(){var y=a.inheritMany
y(B.hu,[A.hls,A.hlt,A.hlu])})();(function constants(){D.fLa=new B.q8("Intl.locale")})();(function staticFields(){$.hts=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iXJ","hme",()=>48)})()};
(a=>{a["JoI2ZZdvkdxtWV2z0HlfpcM/QEg="]=a.current})($__dart_deferred_initializers__);