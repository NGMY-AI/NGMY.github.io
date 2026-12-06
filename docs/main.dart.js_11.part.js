((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hSb(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4w(d){var y,x,w,v
if(d==null){if(A.fUk()==null)$.htj="en_US"
y=A.fUk()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hSb(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aW(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hzd(d,e,f){var y,x,w,v
if(d==null){if(A.fUk()==null)$.htj="en_US"
y=A.fUk()
y.toString
return A.hzd(y,e,f)}if(e.$1(d))return d
x=[A.iCX(),A.iCZ(),A.iCY(),new A.hlj(),new A.hlk(),new A.hll()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.izn(d)},
izn(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hw0(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hYh(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hSb(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hlj:function hlj(){},
hlk:function hlk(){},
hll:function hll(){},
fUk(){var y=B.aX($.bH.h(0,D.fL4))
return y==null?$.htj:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[324]
var z=a.updateTypes(["n(n)","n(n?)"])
A.hlj.prototype={
$1(d){return A.hw0(A.hYh(d))},
$S:15}
A.hlk.prototype={
$1(d){return A.hw0(A.a4w(d))},
$S:15}
A.hll.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iCX","a4w",1)
y(A,"iCY","hw0",0)
y(A,"iCZ","hYh",0)})();(function inheritance(){var y=a.inheritMany
y(B.hu,[A.hlj,A.hlk,A.hll])})();(function constants(){D.fL4=new B.q8("Intl.locale")})();(function staticFields(){$.htj=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iXA","hm5",()=>48)})()};
(a=>{a["0xM14s+If6/XXU+NjzgciMu6VzE="]=a.current})($__dart_deferred_initializers__);