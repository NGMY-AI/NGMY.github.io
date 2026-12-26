((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bDv(d){return B.ieV(d)},
ieV(d){var x=0,w=A.j(y.v),v,u,t,s
var $async$bDv=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=y.v,t=0
case 3:if(!(t<4)){x=5
break}x=6
return A.b(A.bO(new A.bh(1000*(280+t*220)),null,u),$async$bDv)
case 6:try{d.focus()}catch(r){}try{d.print()
x=1
break}catch(r){}case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$bDv,w)},
bEI(d,e){return B.ik6(d,e)},
ik6(d,e){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n
var $async$bEI=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
if(d.length===0){v=!1
x=1
break}s=A.i2([d],"application/pdf")
p=y.b
r=A.aXz(A.a([s],y.h),e,A.J(["type","application/pdf"],p,p))
q=A.cy(A.J(["files",A.a([r],y.w),"title",e],y.x,y.E))
p=window.navigator
p.toString
x=7
return A.b(A.ee(A.jl(p,"share",[q]),y.v),$async$bEI)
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
return A.i($async$bEI,w)},
aR7(d){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$aR7=A.e(function(e,f){if(e===1){t.push(f)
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
return A.b(new A.q3(r,"load",!1,y.c).gH(0).d5(0,C.eo),$async$aR7)
case 11:u=4
x=10
break
case 8:u=7
l=t.pop()
x=10
break
case 7:x=4
break
case 10:q=A.RZ(r.contentWindow)
if(q==null){v=!1
x=1
break}x=12
return A.b(B.bDv(q),$async$aR7)
case 12:A.cG(C.tb,new B.fAN(r,s))
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
try{J.m7(r)}catch(j){}try{(self.URL||self.webkitURL).revokeObjectURL(s)}catch(j){}v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aR7,w)},
fyE(d,e){var x=0,w=A.j(y.e),v,u,t,s
var $async$fyE=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=(self.URL||self.webkitURL).createObjectURL(A.i2([d],"application/pdf"))
u.toString
t=window
t.toString
s=C.kG.rF(t,u,"_blank")
A.cG(C.CH,new B.fyF(s))
A.bO(C.qR,new B.fyG(u),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fyE,w)},
HM(d,e,f){var x=0,w=A.j(y.e),v,u,t,s,r,q
var $async$HM=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=A.hEZ(e)
x=f?3:4
break
case 3:x=5
return A.b(B.aR7(d),$async$HM)
case 5:if(h){v=!0
x=1
break}x=6
return A.b(B.fyE(d,u),$async$HM)
case 6:if(h){v=!0
x=1
break}x=7
return A.b(B.bEI(d,u),$async$HM)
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
return A.b(B.bEI(d,u),$async$HM)
case 10:case 9:if(h){v=!0
x=1
break}x=11
return A.b(B.aR7(d),$async$HM)
case 11:if(h){v=!0
x=1
break}x=12
return A.b(B.fyE(d,u),$async$HM)
case 12:if(h){v=!0
x=1
break}s=(self.URL||self.webkitURL).createObjectURL(A.i2([d],"application/pdf"))
s.toString
r=window
r.toString
C.kG.rF(r,s,"_blank")
A.bO(C.qR,new B.fTW(s),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$HM,w)},
fAN:function fAN(d,e){this.a=d
this.b=e},
fyF:function fyF(d){this.a=d},
fyG:function fyG(d){this.a=d},
fTW:function fTW(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
D=c[277]
var z=a.updateTypes([])
B.fAN.prototype={
$0(){var x
try{C.a3m.fv(this.a)}catch(x){}try{(self.URL||self.webkitURL).revokeObjectURL(this.b)}catch(x){}},
$S:0}
B.fyF.prototype={
$0(){B.bDv(this.a)},
$S:0}
B.fyG.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11}
B.fTW.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11};(function inheritance(){var x=a.inheritMany
x(A.iK,[B.fAN,B.fyF,B.fyG,B.fTW])})()
var y={w:A.ar("N<md>"),h:A.ar("N<aF>"),E:A.ar("aF"),x:A.ar("n"),c:A.ar("q3<e3>"),e:A.ar("P"),b:A.ar("@"),v:A.ar("~")};(function constants(){D.amc=new A.u(1,0.058823529411764705,0.10588235294117647,0.2,C.q)})()};
(a=>{a["rXAHQ9lqzkhykTD8rwhtPuWl8nc="]=a.current})($__dart_deferred_initializers__);