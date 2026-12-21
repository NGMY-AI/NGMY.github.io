((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hSy(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4y(d){var y,x,w,v
if(d==null){if(A.fUI()==null)$.htH="en_US"
y=A.fUI()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hSy(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aW(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hzy(d,e,f){var y,x,w,v
if(d==null){if(A.fUI()==null)$.htH="en_US"
y=A.fUI()
y.toString
return A.hzy(y,e,f)}if(e.$1(d))return d
x=[A.iD2(),A.iD4(),A.iD3(),new A.hlF(),new A.hlG(),new A.hlH()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.izr(d)},
izr(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hwp(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hYo(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hSy(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hlF:function hlF(){},
hlG:function hlG(){},
hlH:function hlH(){},
fUI(){var y=B.aX($.bH.h(0,D.fLB))
return y==null?$.htH:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[62],A)
D=c[329]
var z=a.updateTypes(["n(n)","n(n?)"])
A.hlF.prototype={
$1(d){return A.hwp(A.hYo(d))},
$S:15}
A.hlG.prototype={
$1(d){return A.hwp(A.a4y(d))},
$S:15}
A.hlH.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iD2","a4y",1)
y(A,"iD3","hwp",0)
y(A,"iD4","hYo",0)})();(function inheritance(){var y=a.inheritMany
y(B.hk,[A.hlF,A.hlG,A.hlH])})();(function constants(){D.fLB=new B.q9("Intl.locale")})();(function staticFields(){$.htH=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iXV","hmr",()=>48)})()};
(a=>{a["ayxFMPVAGeLcKLQgKq9e7ufo1M0="]=a.current})($__dart_deferred_initializers__);