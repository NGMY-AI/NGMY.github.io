((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hFJ(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3T(d){var y,x,w,v
if(d==null){if(A.fJf()==null)$.hh7="en_US"
y=A.fJf()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hFJ(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hmN(d,e,f){var y,x,w,v
if(d==null){if(A.fJf()==null)$.hh7="en_US"
y=A.fJf()
y.toString
return A.hmN(y,e,f)}if(e.$1(d))return d
x=[A.ipw(),A.ipy(),A.ipx(),new A.h9f(),new A.h9g(),new A.h9h()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ilT(d)},
ilT(d){throw B.V(B.dF('Invalid locale "'+d+'"',null))},
hjM(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hLr(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hFJ(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
h9f:function h9f(){},
h9g:function h9g(){},
h9h:function h9h(){},
fJf(){var y=B.aZ($.bF.h(0,D.fH2))
return y==null?$.hh7:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["n(n)","n(n?)"])
A.h9f.prototype={
$1(d){return A.hjM(A.hLr(d))},
$S:14}
A.h9g.prototype={
$1(d){return A.hjM(A.a3T(d))},
$S:14}
A.h9h.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"ipw","a3T",1)
y(A,"ipx","hjM",0)
y(A,"ipy","hLr",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h9f,A.h9g,A.h9h])})();(function constants(){D.fH2=new B.pY("Intl.locale")})();(function staticFields(){$.hh7=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iKp","ha2",()=>48)})()};
(a=>{a["5vmTxYPO6KytZILAsFpzhO44eNg="]=a.current})($__dart_deferred_initializers__);