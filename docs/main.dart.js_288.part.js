((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bGb(d){return B.it6(d)},
it6(d){var x=0,w=A.j(y.v),v,u,t,s
var $async$bGb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=y.v,t=0
case 3:if(!(t<4)){x=5
break}x=6
return A.b(A.bN(new A.bh(1000*(280+t*220)),null,u),$async$bGb)
case 6:try{d.focus()}catch(r){}try{d.print()
x=1
break}catch(r){}case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$bGb,w)},
bHr(d,e){return B.iyq(d,e)},
iyq(d,e){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n
var $async$bHr=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
if(d.length===0){v=!1
x=1
break}s=A.i6([d],"application/pdf")
p=y.b
r=A.aZt(A.a([s],y.h),e,A.J(["type","application/pdf"],p,p))
q=A.cz(A.J(["files",A.a([r],y.w),"title",e],y.x,y.E))
p=window.navigator
p.toString
x=7
return A.b(A.em(A.jP(p,"share",[q]),y.v),$async$bHr)
case 7:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$bHr,w)},
aSZ(d){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$aSZ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}p=(self.URL||self.webkitURL).createObjectURL(A.i6([d],"application/pdf"))
p.toString
s=p
p=document
o=p.createElement("iframe")
n=o.style
n.position="fixed"
n=o.style
n.left="-10000px"
n=o.style
n.top="0"
n=o.style
n.width="900px"
n=o.style
n.height="1200px"
n=o.style
n.border="0"
n=o.style
n.toString
C.ch.eY(n,C.ch.er(n,"opacity"),"0","")
n=o.style
n.toString
C.ch.eY(n,C.ch.er(n,"pointer-events"),"none","")
o.setAttribute("aria-hidden","true")
o.src=s
r=o
p=p.body
if(p!=null)p.appendChild(r).toString
u=4
u=8
x=11
return A.b(new A.qe(r,"load",!1,y.c).gH(0).d3(0,C.eq),$async$aSZ)
case 11:u=4
x=10
break
case 8:u=7
l=t.pop()
x=10
break
case 7:x=4
break
case 10:q=A.Sr(r.contentWindow)
if(q==null){v=!1
x=1
break}x=12
return A.b(B.bGb(q),$async$aSZ)
case 12:A.cE(C.tJ,new B.fMs(r,s))
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
try{J.mf(r)}catch(j){}try{(self.URL||self.webkitURL).revokeObjectURL(s)}catch(j){}v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aSZ,w)},
fKg(d,e){var x=0,w=A.j(y.e),v,u,t,s
var $async$fKg=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=(self.URL||self.webkitURL).createObjectURL(A.i6([d],"application/pdf"))
u.toString
t=window
t.toString
s=C.l3.rL(t,u,"_blank")
A.cE(C.a1W,new B.fKh(s))
A.bN(C.rj,new B.fKi(u),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fKg,w)},
I2(d,e,f){var x=0,w=A.j(y.e),v,u,t,s,r,q
var $async$I2=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=A.hSb(e)
x=f?3:4
break
case 3:x=5
return A.b(B.aSZ(d),$async$I2)
case 5:if(h){v=!0
x=1
break}x=6
return A.b(B.fKg(d,u),$async$I2)
case 6:if(h){v=!0
x=1
break}x=7
return A.b(B.bHr(d,u),$async$I2)
case 7:if(h){v=!0
x=1
break}v=!1
x=1
break
case 4:t=window.navigator.userAgent.toLowerCase()
s=!0
if(!C.a.q(t,"iphone"))if(!C.a.q(t,"ipad"))if(!C.a.q(t,"ipod"))s=C.a.q(t,"macintosh")&&C.a.q(t,"mobile")
q=s
if(q){x=8
break}else h=q
x=9
break
case 8:x=10
return A.b(B.bHr(d,u),$async$I2)
case 10:case 9:if(h){v=!0
x=1
break}x=11
return A.b(B.aSZ(d),$async$I2)
case 11:if(h){v=!0
x=1
break}x=12
return A.b(B.fKg(d,u),$async$I2)
case 12:if(h){v=!0
x=1
break}s=(self.URL||self.webkitURL).createObjectURL(A.i6([d],"application/pdf"))
s.toString
r=window
r.toString
C.l3.rL(r,s,"_blank")
A.bN(C.rj,new B.h4Q(s),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$I2,w)},
fMs:function fMs(d,e){this.a=d
this.b=e},
fKh:function fKh(d){this.a=d},
fKi:function fKi(d){this.a=d},
h4Q:function h4Q(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
D=c[275]
var z=a.updateTypes([])
B.fMs.prototype={
$0(){var x
try{C.a45.fz(this.a)}catch(x){}try{(self.URL||self.webkitURL).revokeObjectURL(this.b)}catch(x){}},
$S:0}
B.fKh.prototype={
$0(){B.bGb(this.a)},
$S:0}
B.fKi.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:12}
B.h4Q.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:12};(function inheritance(){var x=a.inheritMany
x(A.j1,[B.fMs,B.fKh,B.fKi,B.h4Q])})()
var y={w:A.as("N<mn>"),h:A.as("N<aG>"),E:A.as("aG"),x:A.as("n"),c:A.as("qe<e9>"),e:A.as("P"),b:A.as("@"),v:A.as("~")};(function constants(){D.an5=new A.u(1,0.058823529411764705,0.10588235294117647,0.2,C.q)})()};
(a=>{a["rckZVgvWpvegojfMTSdn8xhnIos="]=a.current})($__dart_deferred_initializers__);