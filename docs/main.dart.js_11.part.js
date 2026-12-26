((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hEV(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3S(d){var y,x,w,v
if(d==null){if(A.fIK()==null)$.hgs="en_US"
y=A.fIK()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hEV(d)
if(x===-1)return d
w=C.a.az(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hm6(d,e,f){var y,x,w,v
if(d==null){if(A.fIK()==null)$.hgs="en_US"
y=A.fIK()
y.toString
return A.hm6(y,e,f)}if(e.$1(d))return d
x=[A.iot(),A.iov(),A.iou(),new A.h8E(),new A.h8F(),new A.h8G()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ikS(d)},
ikS(d){throw B.V(B.dF('Invalid locale "'+d+'"',null))},
hj6(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hKy(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hEV(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.az(d,0,x).toLowerCase()},
h8E:function h8E(){},
h8F:function h8F(){},
h8G:function h8G(){},
fIK(){var y=B.aZ($.bF.h(0,D.fGJ))
return y==null?$.hgs:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["n(n)","n(n?)"])
A.h8E.prototype={
$1(d){return A.hj6(A.hKy(d))},
$S:14}
A.h8F.prototype={
$1(d){return A.hj6(A.a3S(d))},
$S:14}
A.h8G.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"iot","a3S",1)
y(A,"iou","hj6",0)
y(A,"iov","hKy",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h8E,A.h8F,A.h8G])})();(function constants(){D.fGJ=new B.pY("Intl.locale")})();(function staticFields(){$.hgs=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iJ6","h9q",()=>48)})()};
(a=>{a["z3c7bf2FaregIrgQ/0bq6OnQaZ0="]=a.current})($__dart_deferred_initializers__);