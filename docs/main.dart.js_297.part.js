((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bDn(d){return B.iew(d)},
iew(d){var x=0,w=A.j(y.v),v,u,t,s
var $async$bDn=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=y.v,t=0
case 3:if(!(t<4)){x=5
break}x=6
return A.b(A.bO(new A.bh(1000*(280+t*220)),null,u),$async$bDn)
case 6:try{d.focus()}catch(r){}try{d.print()
x=1
break}catch(r){}case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$bDn,w)},
bEA(d,e){return B.ijI(d,e)},
ijI(d,e){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n
var $async$bEA=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
if(d.length===0){v=!1
x=1
break}s=A.i1([d],"application/pdf")
p=y.b
r=A.aXs(A.a([s],y.h),e,A.J(["type","application/pdf"],p,p))
q=A.cy(A.J(["files",A.a([r],y.w),"title",e],y.x,y.E))
p=window.navigator
p.toString
x=7
return A.b(A.ee(A.jl(p,"share",[q]),y.v),$async$bEA)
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
return A.i($async$bEA,w)},
aR2(d){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$aR2=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}p=(self.URL||self.webkitURL).createObjectURL(A.i1([d],"application/pdf"))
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
return A.b(new A.q4(r,"load",!1,y.c).gH(0).d5(0,C.eo),$async$aR2)
case 11:u=4
x=10
break
case 8:u=7
l=t.pop()
x=10
break
case 7:x=4
break
case 10:q=A.RX(r.contentWindow)
if(q==null){v=!1
x=1
break}x=12
return A.b(B.bDn(q),$async$aR2)
case 12:A.cG(C.ta,new B.fAz(r,s))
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
return A.i($async$aR2,w)},
fyq(d,e){var x=0,w=A.j(y.e),v,u,t,s
var $async$fyq=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=(self.URL||self.webkitURL).createObjectURL(A.i1([d],"application/pdf"))
u.toString
t=window
t.toString
s=C.kF.rE(t,u,"_blank")
A.cG(C.CG,new B.fyr(s))
A.bO(C.qQ,new B.fys(u),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fyq,w)},
HK(d,e,f){var x=0,w=A.j(y.e),v,u,t,s,r,q
var $async$HK=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=A.hEG(e)
x=f?3:4
break
case 3:x=5
return A.b(B.aR2(d),$async$HK)
case 5:if(h){v=!0
x=1
break}x=6
return A.b(B.fyq(d,u),$async$HK)
case 6:if(h){v=!0
x=1
break}x=7
return A.b(B.bEA(d,u),$async$HK)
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
return A.b(B.bEA(d,u),$async$HK)
case 10:case 9:if(h){v=!0
x=1
break}x=11
return A.b(B.aR2(d),$async$HK)
case 11:if(h){v=!0
x=1
break}x=12
return A.b(B.fyq(d,u),$async$HK)
case 12:if(h){v=!0
x=1
break}s=(self.URL||self.webkitURL).createObjectURL(A.i1([d],"application/pdf"))
s.toString
r=window
r.toString
C.kF.rE(r,s,"_blank")
A.bO(C.qQ,new B.fTG(s),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$HK,w)},
fAz:function fAz(d,e){this.a=d
this.b=e},
fyr:function fyr(d){this.a=d},
fys:function fys(d){this.a=d},
fTG:function fTG(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
D=c[277]
var z=a.updateTypes([])
B.fAz.prototype={
$0(){var x
try{C.a3k.fv(this.a)}catch(x){}try{(self.URL||self.webkitURL).revokeObjectURL(this.b)}catch(x){}},
$S:0}
B.fyr.prototype={
$0(){B.bDn(this.a)},
$S:0}
B.fys.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11}
B.fTG.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11};(function inheritance(){var x=a.inheritMany
x(A.iJ,[B.fAz,B.fyr,B.fys,B.fTG])})()
var y={w:A.ar("N<md>"),h:A.ar("N<aF>"),E:A.ar("aF"),x:A.ar("n"),c:A.ar("q4<e3>"),e:A.ar("P"),b:A.ar("@"),v:A.ar("~")};(function constants(){D.amb=new A.u(1,0.058823529411764705,0.10588235294117647,0.2,C.q)})()};
(a=>{a["yiP1iyhMG6MzQs8XUNZOJsJmuXE="]=a.current})($__dart_deferred_initializers__);