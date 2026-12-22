((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bD2(d){return B.ide(d)},
ide(d){var x=0,w=A.j(y.v),v,u,t,s
var $async$bD2=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=y.v,t=0
case 3:if(!(t<4)){x=5
break}x=6
return A.b(A.bP(new A.bl(1000*(280+t*220)),null,u),$async$bD2)
case 6:try{d.focus()}catch(r){}try{d.print()
x=1
break}catch(r){}case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$bD2,w)},
bEf(d,e){return B.iio(d,e)},
iio(d,e){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n
var $async$bEf=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
if(d.length===0){v=!1
x=1
break}s=A.i_([d],"application/pdf")
p=y.b
r=A.aX9(A.a([s],y.h),e,A.J(["type","application/pdf"],p,p))
q=A.cy(A.J(["files",A.a([r],y.w),"title",e],y.x,y.E))
p=window.navigator
p.toString
x=7
return A.b(A.ee(A.jE(p,"share",[q]),y.v),$async$bEf)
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
return A.i($async$bEf,w)},
aQM(d){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$aQM=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}p=(self.URL||self.webkitURL).createObjectURL(A.i_([d],"application/pdf"))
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
return A.b(new A.q3(r,"load",!1,y.c).gH(0).d5(0,C.en),$async$aQM)
case 11:u=4
x=10
break
case 8:u=7
l=t.pop()
x=10
break
case 7:x=4
break
case 10:q=A.RM(r.contentWindow)
if(q==null){v=!1
x=1
break}x=12
return A.b(B.bD2(q),$async$aQM)
case 12:A.cG(C.t6,new B.fzH(r,s))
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
return A.i($async$aQM,w)},
fxy(d,e){var x=0,w=A.j(y.e),v,u,t,s
var $async$fxy=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=(self.URL||self.webkitURL).createObjectURL(A.i_([d],"application/pdf"))
u.toString
t=window
t.toString
s=C.kE.rD(t,u,"_blank")
A.cG(C.Cu,new B.fxz(s))
A.bP(C.qP,new B.fxA(u),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fxy,w)},
Hz(d,e,f){var x=0,w=A.j(y.e),v,u,t,s,r,q
var $async$Hz=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=A.hDt(e)
x=f?3:4
break
case 3:x=5
return A.b(B.aQM(d),$async$Hz)
case 5:if(h){v=!0
x=1
break}x=6
return A.b(B.fxy(d,u),$async$Hz)
case 6:if(h){v=!0
x=1
break}x=7
return A.b(B.bEf(d,u),$async$Hz)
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
return A.b(B.bEf(d,u),$async$Hz)
case 10:case 9:if(h){v=!0
x=1
break}x=11
return A.b(B.aQM(d),$async$Hz)
case 11:if(h){v=!0
x=1
break}x=12
return A.b(B.fxy(d,u),$async$Hz)
case 12:if(h){v=!0
x=1
break}s=(self.URL||self.webkitURL).createObjectURL(A.i_([d],"application/pdf"))
s.toString
r=window
r.toString
C.kE.rD(r,s,"_blank")
A.bP(C.qP,new B.fSF(s),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Hz,w)},
fzH:function fzH(d,e){this.a=d
this.b=e},
fxz:function fxz(d){this.a=d},
fxA:function fxA(d){this.a=d},
fSF:function fSF(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
D=c[274]
var z=a.updateTypes([])
B.fzH.prototype={
$0(){var x
try{C.a2V.fv(this.a)}catch(x){}try{(self.URL||self.webkitURL).revokeObjectURL(this.b)}catch(x){}},
$S:0}
B.fxz.prototype={
$0(){B.bD2(this.a)},
$S:0}
B.fxA.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11}
B.fSF.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:11};(function inheritance(){var x=a.inheritMany
x(A.j1,[B.fzH,B.fxz,B.fxA,B.fSF])})()
var y={w:A.as("N<md>"),h:A.as("N<aE>"),E:A.as("aE"),x:A.as("m"),c:A.as("q3<e2>"),e:A.as("P"),b:A.as("@"),v:A.as("~")};(function constants(){D.als=new A.u(1,0.058823529411764705,0.10588235294117647,0.2,C.q)})()};
(a=>{a["pWWI4vKGhypBzZ6iR4+4sxfGXV4="]=a.current})($__dart_deferred_initializers__);