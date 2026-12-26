((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
hEw(d){var y,x=d.length
if(x<3)return-1
y=d[2]
if(y==="-"||y==="_")return 2
if(x<4)return-1
x=d[3]
if(x==="-"||x==="_")return 3
return-1},
a3N(d){var y,x,w,v
if(d==null){if(A.fIl()==null)$.hg5="en_US"
y=A.fIl()
y.toString
return y}if(d==="C")return"en_ISO"
if(d.length<5)return d
x=A.hEw(d)
if(x===-1)return d
w=C.a.aw(d,0,x)
v=C.a.aX(d,x+1)
if(v.length<=3)v=v.toUpperCase()
return w+"_"+v},
hlK(d,e,f){var y,x,w,v
if(d==null){if(A.fIl()==null)$.hg5="en_US"
y=A.fIl()
y.toString
return A.hlK(y,e,f)}if(e.$1(d))return d
x=[A.inW(),A.inY(),A.inX(),new A.h8g(),new A.h8h(),new A.h8i()]
for(w=0;w<6;++w){v=x[w].$1(d)
if(e.$1(v))return v}return A.ikq(d)},
ikq(d){throw B.V(B.dF('Invalid locale "'+d+'"',null))},
hiL(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
hK9(d){var y,x
if(d==="invalid")return"in"
y=d.length
if(y<2)return d
x=A.hEw(d)
if(x===-1)if(y<4)return d.toLowerCase()
else return d
return C.a.aw(d,0,x).toLowerCase()},
h8g:function h8g(){},
h8h:function h8h(){},
h8i:function h8i(){},
fIl(){var y=B.b_($.bF.h(0,D.fFc))
return y==null?$.hg5:y}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[61],A)
D=c[327]
var z=a.updateTypes(["m(m)","m(m?)"])
A.h8g.prototype={
$1(d){return A.hiL(A.hK9(d))},
$S:14}
A.h8h.prototype={
$1(d){return A.hiL(A.a3N(d))},
$S:14}
A.h8i.prototype={
$1(d){return"fallback"},
$S:14};(function installTearOffs(){var y=a._static_1
y(A,"inW","a3N",1)
y(A,"inX","hiL",0)
y(A,"inY","hK9",0)})();(function inheritance(){var y=a.inheritMany
y(B.hi,[A.h8g,A.h8h,A.h8i])})();(function constants(){D.fFc=new B.pX("Intl.locale")})();(function staticFields(){$.hg5=null})();(function lazyInitializers(){var y=a.lazyFinal
y($,"iIz","h92",()=>48)})()};
(a=>{a["zwwCamjnc/h0FiclQ83jv4E4Nv8="]=a.current})($__dart_deferred_initializers__);