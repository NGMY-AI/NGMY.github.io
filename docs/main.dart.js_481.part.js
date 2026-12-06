((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
hGc(d){var x=d.kP,w=y.w
w=x.j8(x,new B.ch7(),w,w)
return w},
OY(d,e){var x,w,v=C.a.i(e.toLowerCase())
if(v.length===0)return!1
x=B.hGc(d).h(0,v)
if(x==null||x.length===0)return!1
w=A.bf(x)
return w!=null&&w.cb(new A.W(Date.now(),0,!1))},
ch7:function ch7(){},
cqG(d,e){var x=0,w=A.j(y.m),v,u,t,s
var $async$cqG=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:s=J
x=3
return A.b(A.avp(d),$async$cqG)
case 3:u=s.aL(g)
case 4:if(!u.A()){x=5
break}t=u.gO(u)
if(t.a===e){v=t
x=1
break}x=4
break
case 5:v=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cqG,w)},
b6S(d,e){var x=0,w=A.j(y.e),v
var $async$b6S=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cqG(d,e),$async$b6S)
case 3:v=g!=null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$b6S,w)},
avq(d,e,f,g,h,i){var x=0,w=A.j(y.v),v,u,t,s,r,q,p,o,n
var $async$avq=A.e(function(j,k){if(j===1)return A.f(k,w)
for(;;)switch(x){case 0:n=C.a.i(e.toLowerCase())
if(n.length===0)throw A.Y(A.be("Sign in to save a sync QR code."))
v=C.a.i(f)
if(v.length===0||C.a.i(h).length===0)throw A.Y(A.be("Invalid QR code."))
x=2
return A.b(A.aaZ(),$async$avq)
case 2:u=k
t=J.a0(u)
s=y.u.a(t.h(u,"byEmail"))
if(s==null){s=y.b
s=A.S(s,s)}r=y.w
q=y.b
p=A.a1(s,r,q)
s=A.hpN(u,e)
o=A.a1(s==null?A.S(q,q):s,r,q)
s=g===C.ov
if(o.am(0,s?"advisor":"family_tree"))throw A.Y(A.be("You already saved a "+A.ifT(g)+" QR. Open QR Code Generator \u2192 Saved and delete it before saving a new one."))
s=s?"advisor":"family_tree"
o.n(0,s,new A.wZ(g,v,C.a.i(h),C.a.i(d),i,new A.W(Date.now(),0,!1).aa().ag()).ak())
p.n(0,n,o)
t.n(u,"byEmail",p)
x=3
return A.b(A.avo(u),$async$avq)
case 3:return A.h(null,w)}})
return A.i($async$avq,w)},
hIe(d,e){var x,w,v=C.a.i(d)
if(!C.a.Y(v,(e===C.ov?"NGMYASYNC2":"NGMYFTSYNC2")+"|"))return null
x=v.split("|")
if(x.length<2)return null
w=C.a.i(x[1])
return w.length===0?null:w}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[38],B)
var z=a.updateTypes([])
B.ch7.prototype={
$2(d,e){return new A.bw(J.k(d),J.k(e),y.F)},
$S:101};(function inheritance(){var x=a.inherit
x(B.ch7,A.j2)})()
var y={F:A.as("bw<o,o>"),w:A.as("o"),e:A.as("P"),b:A.as("@"),u:A.as("a9<@,@>?"),m:A.as("wZ?"),v:A.as("~")}};
(a=>{a["O11I3CdHo9c9nxLJRSthRZg49tc="]=a.current})($__dart_deferred_initializers__);