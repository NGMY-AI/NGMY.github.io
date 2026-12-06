((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hRA(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a4s(d){var y,x,w,v
if(d==null){if(A.fTR()==null)$.hsM="en_US"
y=A.fTR()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hRA(d)
if(x===-1)return d
w=C.a.av(d,0,x)
v=C.a.aV(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hyF(d,e,f){var y,x,w,v
if(d==null){if(A.fTR()==null)$.hsM="en_US"
y=A.fTR()
y.toString
return A.hyF(y,e,f)}if(e.$1(d))return d
x=[A.iCg(),A.iCi(),A.iCh(),new A.hkM(),new A.hkN(),new A.hkO()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.iyH(d)},
iyH(d){throw B.Y(B.dN('Invalid locale "'+d+'"',null))},
hvs(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hXE(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hRA(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.av(d,0,x).toLowerCase()},
hkM:function hkM(){},
hkN:function hkN(){},
hkO:function hkO(){},
fTR(){var y=B.aY($.bH.h(0,D.fKE))
return y==null?$.hsM:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[324]
var z=a.updateTypes(["o(o)","o(o?)"])
A.hkM.prototype={
$1(d){return A.hvs(A.hXE(d))},
$S:15}
A.hkN.prototype={
$1(d){return A.hvs(A.a4s(d))},
$S:15}
A.hkO.prototype={
$1(d){return"fallback"},
$S:15};(function installTearOffs(){var y=a._static_1
y(A,"iCg","a4s",1)
y(A,"iCh","hvs",0)
y(A,"iCi","hXE",0)})();(function inheritance(){var y=a.inheritMany
y(B.ht,[A.hkM,A.hkN,A.hkO])})();(function constants(){D.fKE=new B.q7("Intl.locale")})();(function staticFields(){$.hsM=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iWT","hly",()=>48)})()};
(a=>{a["qzNbOYtzGJ8tAyuG2flKUkcqnIo="]=a.current})($__dart_deferred_initializers__);