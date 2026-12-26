((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hF7(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3U(d){var y,x,w,v
if(d==null){if(A.fIS()==null)$.hgD="en_US"
y=A.fIS()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hF7(d)
if(x===-1)return d
w=C.a.aw(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hmh(d,e,f){var y,x,w,v
if(d==null){if(A.fIS()==null)$.hgD="en_US"
y=A.fIS()
y.toString
return A.hmh(y,e,f)}if(e.$1(d))return d
x=[A.ioK(),A.ioM(),A.ioL(),new A.h8O(),new A.h8P(),new A.h8Q()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.il6(d)},
il6(d){throw B.V(B.dF('Invalid locale "'+d+'"',null))},
hjh(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hKM(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hF7(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.aw(d,0,x).toLowerCase()},
h8O:function h8O(){},
h8P:function h8P(){},
h8Q:function h8Q(){},
fIS(){var y=B.aZ($.bF.h(0,D.fGY))
return y==null?$.hgD:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["n(n)","n(n?)"])
A.h8O.prototype={
$1(d){return A.hjh(A.hKM(d))},
$S:14}
A.h8P.prototype={
$1(d){return A.hjh(A.a3U(d))},
$S:14}
A.h8Q.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"ioK","a3U",1)
y(A,"ioL","hjh",0)
y(A,"ioM","hKM",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h8O,A.h8P,A.h8Q])})();(function constants(){D.fGY=new B.pX("Intl.locale")})();(function staticFields(){$.hgD=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iJu","h9A",()=>48)})()};
(a=>{a["o8yfvqL/McmmZTV7UuzL1Nv5lGc="]=a.current})($__dart_deferred_initializers__);