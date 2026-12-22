((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hDC(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3D(d){var y,x,w,v
if(d==null){if(A.fHC()==null)$.hfg="en_US"
y=A.fHC()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hDC(d)
if(x===-1)return d
w=C.a.aw(d,0,x)
v=C.a.aZ(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hkU(d,e,f){var y,x,w,v
if(d==null){if(A.fHC()==null)$.hfg="en_US"
y=A.fHC()
y.toString
return A.hkU(y,e,f)}if(e.$1(d))return d
x=[A.imU(),A.imW(),A.imV(),new A.h7s(),new A.h7t(),new A.h7u()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ijo(d)},
ijo(d){throw B.V(B.dL('Invalid locale "'+d+'"',null))},
hhX(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hJe(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hDC(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.aw(d,0,x).toLowerCase()},
h7s:function h7s(){},
h7t:function h7t(){},
h7u:function h7u(){},
fHC(){var y=B.aZ($.bF.h(0,D.fEz))
return y==null?$.hfg:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[60],A)
D=c[324]
var z=a.updateTypes(["m(m)","m(m?)"])
A.h7s.prototype={
$1(d){return A.hhX(A.hJe(d))},
$S:14}
A.h7t.prototype={
$1(d){return A.hhX(A.a3D(d))},
$S:14}
A.h7u.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"imU","a3D",1)
y(A,"imV","hhX",0)
y(A,"imW","hJe",0)})();(function inheritance(){var y=a.inheritMany
y(B.hv,[A.h7s,A.h7t,A.h7u])})();(function constants(){D.fEz=new B.pX("Intl.locale")})();(function staticFields(){$.hfg=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iHj","h8e",()=>48)})()};
(a=>{a["etJyXN1JBVR+a/sul5jqrndLpJk="]=a.current})($__dart_deferred_initializers__);