((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hSc(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4w(d){var y,x,w,v
if(d==null){if(A.fUl()==null)$.htk="en_US"
y=A.fUl()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hSc(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aW(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hze(d,e,f){var y,x,w,v
if(d==null){if(A.fUl()==null)$.htk="en_US"
y=A.fUl()
y.toString
return A.hze(y,e,f)}if(e.$1(d))return d
x=[A.iCY(),A.iD_(),A.iCZ(),new A.hlk(),new A.hll(),new A.hlm()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.izo(d)},
izo(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hw1(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hYi(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hSc(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hlk:function hlk(){},
hll:function hll(){},
hlm:function hlm(){},
fUl(){var y=B.aX($.bH.h(0,D.fL4))
return y==null?$.htk:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[324]
var z=a.updateTypes(["n(n)","n(n?)"])
A.hlk.prototype={
$1(d){return A.hw1(A.hYi(d))},
$S:15}
A.hll.prototype={
$1(d){return A.hw1(A.a4w(d))},
$S:15}
A.hlm.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iCY","a4w",1)
y(A,"iCZ","hw1",0)
y(A,"iD_","hYi",0)})();(function inheritance(){var y=a.inheritMany
y(B.hu,[A.hlk,A.hll,A.hlm])})();(function constants(){D.fL4=new B.q9("Intl.locale")})();(function staticFields(){$.htk=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iXB","hm6",()=>48)})()};
(a=>{a["zpBt+nGYVmK+uDgUTnE7QlRJM4s="]=a.current})($__dart_deferred_initializers__);