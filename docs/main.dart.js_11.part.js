((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hDZ(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3H(d){var y,x,w,v
if(d==null){if(A.fHU()==null)$.hfB="en_US"
y=A.fHU()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hDZ(d)
if(x===-1)return d
w=C.a.aw(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hle(d,e,f){var y,x,w,v
if(d==null){if(A.fHU()==null)$.hfB="en_US"
y=A.fHU()
y.toString
return A.hle(y,e,f)}if(e.$1(d))return d
x=[A.inh(),A.inj(),A.ini(),new A.h7N(),new A.h7O(),new A.h7P()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ijM(d)},
ijM(d){throw B.V(B.dL('Invalid locale "'+d+'"',null))},
hih(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hJB(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hDZ(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.aw(d,0,x).toLowerCase()},
h7N:function h7N(){},
h7O:function h7O(){},
h7P:function h7P(){},
fHU(){var y=B.b_($.bF.h(0,D.fEC))
return y==null?$.hfB:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["m(m)","m(m?)"])
A.h7N.prototype={
$1(d){return A.hih(A.hJB(d))},
$S:14}
A.h7O.prototype={
$1(d){return A.hih(A.a3H(d))},
$S:14}
A.h7P.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"inh","a3H",1)
y(A,"ini","hih",0)
y(A,"inj","hJB",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h7N,A.h7O,A.h7P])})();(function constants(){D.fEC=new B.pX("Intl.locale")})();(function staticFields(){$.hfB=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iHI","h8z",()=>48)})()};
(a=>{a["MbfeMqBFZaKpmzAP21qaYtau+pw="]=a.current})($__dart_deferred_initializers__);