((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hS5(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4u(d){var y,x,w,v
if(d==null){if(A.fUc()==null)$.htb="en_US"
y=A.fUc()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hS5(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aW(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hz5(d,e,f){var y,x,w,v
if(d==null){if(A.fUc()==null)$.htb="en_US"
y=A.fUc()
y.toString
return A.hz5(y,e,f)}if(e.$1(d))return d
x=[A.iCR(),A.iCT(),A.iCS(),new A.hlb(),new A.hlc(),new A.hld()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.izg(d)},
izg(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hvT(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hYc(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hS5(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hlb:function hlb(){},
hlc:function hlc(){},
hld:function hld(){},
fUc(){var y=B.aX($.bH.h(0,D.fKP))
return y==null?$.htb:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[324]
var z=a.updateTypes(["n(n)","n(n?)"])
A.hlb.prototype={
$1(d){return A.hvT(A.hYc(d))},
$S:15}
A.hlc.prototype={
$1(d){return A.hvT(A.a4u(d))},
$S:15}
A.hld.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iCR","a4u",1)
y(A,"iCS","hvT",0)
y(A,"iCT","hYc",0)})();(function inheritance(){var y=a.inheritMany
y(B.ht,[A.hlb,A.hlc,A.hld])})();(function constants(){D.fKP=new B.q7("Intl.locale")})();(function staticFields(){$.htb=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iXu","hlY",()=>48)})()};
(a=>{a["b/O972tcLDGbvStXFfogN/QLV+4="]=a.current})($__dart_deferred_initializers__);