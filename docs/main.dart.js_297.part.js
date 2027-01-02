((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bDF(d){return B.ifH(d)},
ifH(d){var x=0,w=A.j(y.v),v,u,t,s
var $async$bDF=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=y.v,t=0
case 3:if(!(t<4)){x=5
break}x=6
return A.b(A.bO(new A.bi(1000*(280+t*220)),null,u),$async$bDF)
case 6:try{d.focus()}catch(r){}try{d.print()
x=1
break}catch(r){}case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$bDF,w)},
bES(d,e){return B.ikT(d,e)},
ikT(d,e){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n
var $async$bES=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
if(d.length===0){v=!1
x=1
break}s=A.i2([d],"application/pdf")
p=y.b
r=A.aXG(A.a([s],y.h),e,A.J(["type","application/pdf"],p,p))
q=A.cy(A.J(["files",A.a([r],y.w),"title",e],y.x,y.E))
p=window.navigator
p.toString
x=7
return A.b(A.ee(A.jl(p,"share",[q]),y.v),$async$bES)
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
return A.i($async$bES,w)},
aRc(d){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$aRc=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}p=(self.URL||self.webkitURL).createObjectURL(A.i2([d],"application/pdf"))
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
C.ce.eX(n,C.ce.eq(n,"opacity"),"0","")
n=o.style
n.toString
C.ce.eX(n,C.ce.eq(n,"pointer-events"),"none","")
o.setAttribute("aria-hidden","true")
o.src=s
r=o
p=p.body
if(p!=null)p.appendChild(r).toString
u=4
u=8
x=11
return A.b(new A.q5(r,"load",!1,y.c).gH(0).d5(0,C.ep),$async$aRc)
case 11:u=4
x=10
break
case 8:u=7
l=t.pop()
x=10
break
case 7:x=4
break
case 10:q=A.S0(r.contentWindow)
if(q==null){v=!1
x=1
break}x=12
return A.b(B.bDF(q),$async$aRc)
case 12:A.cG(C.tf,new B.fBa(r,s))
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
try{J.ma(r)}catch(j){}try{(self.URL||self.webkitURL).revokeObjectURL(s)}catch(j){}v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aRc,w)},
fz1(d,e){var x=0,w=A.j(y.e),v,u,t,s
var $async$fz1=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=(self.URL||self.webkitURL).createObjectURL(A.i2([d],"application/pdf"))
u.toString
t=window
t.toString
s=C.kH.rG(t,u,"_blank")
A.cG(C.CL,new B.fz2(s))
A.bO(C.qU,new B.fz3(u),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fz1,w)},
HN(d,e,f){var x=0,w=A.j(y.e),v,u,t,s,r,q
var $async$HN=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=A.hFA(e)
x=f?3:4
break
case 3:x=5
return A.b(B.aRc(d),$async$HN)
case 5:if(h){v=!0
x=1
break}x=6
return A.b(B.fz1(d,u),$async$HN)
case 6:if(h){v=!0
x=1
break}x=7
return A.b(B.bES(d,u),$async$HN)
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
return A.b(B.bES(d,u),$async$HN)
case 10:case 9:if(h){v=!0
x=1
break}x=11
return A.b(B.aRc(d),$async$HN)
case 11:if(h){v=!0
x=1
break}x=12
return A.b(B.fz1(d,u),$async$HN)
case 12:if(h){v=!0
x=1
break}s=(self.URL||self.webkitURL).createObjectURL(A.i2([d],"application/pdf"))
s.toString
r=window
r.toString
C.kH.rG(r,s,"_blank")
A.bO(C.qU,new B.fUn(s),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$HN,w)},
fBa:function fBa(d,e){this.a=d
this.b=e},
fz2:function fz2(d){this.a=d},
fz3:function fz3(d){this.a=d},
fUn:function fUn(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
D=c[277]
var z=a.updateTypes([])
B.fBa.prototype={
$0(){var x
try{C.a3q.fv(this.a)}catch(x){}try{(self.URL||self.webkitURL).revokeObjectURL(this.b)}catch(x){}},
$S:0}
B.fz2.prototype={
$0(){B.bDF(this.a)},
$S:0}
B.fz3.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11}
B.fUn.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11};(function inheritance(){var x=a.inheritMany
x(A.iJ,[B.fBa,B.fz2,B.fz3,B.fUn])})()
var y={w:A.ar("N<mg>"),h:A.ar("N<aF>"),E:A.ar("aF"),x:A.ar("n"),c:A.ar("q5<e3>"),e:A.ar("O"),b:A.ar("@"),v:A.ar("~")};(function constants(){D.ame=new A.u(1,0.058823529411764705,0.10588235294117647,0.2,C.q)})()};
(a=>{a["Lc+vT6nqrnU/uTnsWcuplufsJnM="]=a.current})($__dart_deferred_initializers__);