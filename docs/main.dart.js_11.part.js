((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hDE(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3E(d){var y,x,w,v
if(d==null){if(A.fHD()==null)$.hfh="en_US"
y=A.fHD()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hDE(d)
if(x===-1)return d
w=C.a.aw(d,0,x)
v=C.a.aZ(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hkV(d,e,f){var y,x,w,v
if(d==null){if(A.fHD()==null)$.hfh="en_US"
y=A.fHD()
y.toString
return A.hkV(y,e,f)}if(e.$1(d))return d
x=[A.imW(),A.imY(),A.imX(),new A.h7t(),new A.h7u(),new A.h7v()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ijq(d)},
ijq(d){throw B.V(B.dL('Invalid locale "'+d+'"',null))},
hhY(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hJg(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hDE(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.aw(d,0,x).toLowerCase()},
h7t:function h7t(){},
h7u:function h7u(){},
h7v:function h7v(){},
fHD(){var y=B.aZ($.bF.h(0,D.fEA))
return y==null?$.hfh:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[60],A)
D=c[324]
var z=a.updateTypes(["m(m)","m(m?)"])
A.h7t.prototype={
$1(d){return A.hhY(A.hJg(d))},
$S:14}
A.h7u.prototype={
$1(d){return A.hhY(A.a3E(d))},
$S:14}
A.h7v.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"imW","a3E",1)
y(A,"imX","hhY",0)
y(A,"imY","hJg",0)})();(function inheritance(){var y=a.inheritMany
y(B.hv,[A.h7t,A.h7u,A.h7v])})();(function constants(){D.fEA=new B.pX("Intl.locale")})();(function staticFields(){$.hfh=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iHl","h8f",()=>48)})()};
(a=>{a["KAhwFs3NI854Y0La7Hp4uz1ZLOs="]=a.current})($__dart_deferred_initializers__);