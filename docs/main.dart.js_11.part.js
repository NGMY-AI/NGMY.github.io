((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hEZ(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3V(d){var y,x,w,v
if(d==null){if(A.fIN()==null)$.hgv="en_US"
y=A.fIN()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hEZ(d)
if(x===-1)return d
w=C.a.az(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hm9(d,e,f){var y,x,w,v
if(d==null){if(A.fIN()==null)$.hgv="en_US"
y=A.fIN()
y.toString
return A.hm9(y,e,f)}if(e.$1(d))return d
x=[A.ioB(),A.ioD(),A.ioC(),new A.h8G(),new A.h8H(),new A.h8I()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ikY(d)},
ikY(d){throw B.V(B.dF('Invalid locale "'+d+'"',null))},
hj9(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hKC(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hEZ(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.az(d,0,x).toLowerCase()},
h8G:function h8G(){},
h8H:function h8H(){},
h8I:function h8I(){},
fIN(){var y=B.aZ($.bF.h(0,D.fGV))
return y==null?$.hgv:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["n(n)","n(n?)"])
A.h8G.prototype={
$1(d){return A.hj9(A.hKC(d))},
$S:14}
A.h8H.prototype={
$1(d){return A.hj9(A.a3V(d))},
$S:14}
A.h8I.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"ioB","a3V",1)
y(A,"ioC","hj9",0)
y(A,"ioD","hKC",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h8G,A.h8H,A.h8I])})();(function constants(){D.fGV=new B.pY("Intl.locale")})();(function staticFields(){$.hgv=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iJh","h9s",()=>48)})()};
(a=>{a["o0FNZpgr0usskYIGwmKT+hA1D1w="]=a.current})($__dart_deferred_initializers__);