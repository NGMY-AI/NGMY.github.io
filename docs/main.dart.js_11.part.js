((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hRH(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4t(d){var y,x,w,v
if(d==null){if(A.fTV()==null)$.hsO="en_US"
y=A.fTV()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hRH(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aV(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hyI(d,e,f){var y,x,w,v
if(d==null){if(A.fTV()==null)$.hsO="en_US"
y=A.fTV()
y.toString
return A.hyI(y,e,f)}if(e.$1(d))return d
x=[A.iCo(),A.iCq(),A.iCp(),new A.hkO(),new A.hkP(),new A.hkQ()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.iyP(d)},
iyP(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hvv(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hXM(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hRH(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hkO:function hkO(){},
hkP:function hkP(){},
hkQ:function hkQ(){},
fTV(){var y=B.aX($.bH.h(0,D.fKE))
return y==null?$.hsO:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[324]
var z=a.updateTypes(["o(o)","o(o?)"])
A.hkO.prototype={
$1(d){return A.hvv(A.hXM(d))},
$S:15}
A.hkP.prototype={
$1(d){return A.hvv(A.a4t(d))},
$S:15}
A.hkQ.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iCo","a4t",1)
y(A,"iCp","hvv",0)
y(A,"iCq","hXM",0)})();(function inheritance(){var y=a.inheritMany
y(B.ht,[A.hkO,A.hkP,A.hkQ])})();(function constants(){D.fKE=new B.q7("Intl.locale")})();(function staticFields(){$.hsO=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iX0","hlA",()=>48)})()};
(a=>{a["7xnudGzFKhT2aVZnivwefny7+4k="]=a.current})($__dart_deferred_initializers__);