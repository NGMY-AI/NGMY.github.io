((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bGd(d){return B.itr(d)},
itr(d){var x=0,w=A.j(y.v),v,u,t,s
var $async$bGd=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=y.v,t=0
case 3:if(!(t<4)){x=5
break}x=6
return A.b(A.bN(new A.bh(1000*(280+t*220)),null,u),$async$bGd)
case 6:try{d.focus()}catch(r){}try{d.print()
x=1
break}catch(r){}case 4:++t
x=3
break
case 5:case 1:return A.h(v,w)}})
return A.i($async$bGd,w)},
bHt(d,e){return B.iyL(d,e)},
iyL(d,e){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n
var $async$bHt=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
if(d.length===0){v=!1
x=1
break}s=A.i6([d],"application/pdf")
p=y.b
r=A.aZv(A.a([s],y.h),e,A.J(["type","application/pdf"],p,p))
q=A.cz(A.J(["files",A.a([r],y.w),"title",e],y.x,y.E))
p=window.navigator
p.toString
x=7
return A.b(A.em(A.jP(p,"share",[q]),y.v),$async$bHt)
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
return A.i($async$bHt,w)},
aT0(d){var x=0,w=A.j(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$aT0=A.e(function(e,f){if(e===1){t.push(f)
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
C.ch.eY(n,C.ch.es(n,"opacity"),"0","")
n=o.style
n.toString
C.ch.eY(n,C.ch.es(n,"pointer-events"),"none","")
o.setAttribute("aria-hidden","true")
o.src=s
r=o
p=p.body
if(p!=null)p.appendChild(r).toString
u=4
u=8
x=11
return A.b(new A.qe(r,"load",!1,y.c).gH(0).d3(0,C.eq),$async$aT0)
case 11:u=4
x=10
break
case 8:u=7
l=t.pop()
x=10
break
case 7:x=4
break
case 10:q=A.Ss(r.contentWindow)
if(q==null){v=!1
x=1
break}x=12
return A.b(B.bGd(q),$async$aT0)
case 12:A.cE(C.tJ,new B.fMy(r,s))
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
return A.i($async$aT0,w)},
fKm(d,e){var x=0,w=A.j(y.e),v,u,t,s
var $async$fKm=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=(self.URL||self.webkitURL).createObjectURL(A.i6([d],"application/pdf"))
u.toString
t=window
t.toString
s=C.l3.rM(t,u,"_blank")
A.cE(C.a1W,new B.fKn(s))
A.bN(C.ri,new B.fKo(u),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$fKm,w)},
I3(d,e,f){var x=0,w=A.j(y.e),v,u,t,s,r,q
var $async$I3=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:if(d.length===0){v=!1
x=1
break}u=A.hSu(e)
x=f?3:4
break
case 3:x=5
return A.b(B.aT0(d),$async$I3)
case 5:if(h){v=!0
x=1
break}x=6
return A.b(B.fKm(d,u),$async$I3)
case 6:if(h){v=!0
x=1
break}x=7
return A.b(B.bHt(d,u),$async$I3)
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
return A.b(B.bHt(d,u),$async$I3)
case 10:case 9:if(h){v=!0
x=1
break}x=11
return A.b(B.aT0(d),$async$I3)
case 11:if(h){v=!0
x=1
break}x=12
return A.b(B.fKm(d,u),$async$I3)
case 12:if(h){v=!0
x=1
break}s=(self.URL||self.webkitURL).createObjectURL(A.i6([d],"application/pdf"))
s.toString
r=window
r.toString
C.l3.rM(r,s,"_blank")
A.bN(C.ri,new B.h57(s),y.v)
v=!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$I3,w)},
fMy:function fMy(d,e){this.a=d
this.b=e},
fKn:function fKn(d){this.a=d},
fKo:function fKo(d){this.a=d},
h57:function h57(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
D=c[275]
var z=a.updateTypes([])
B.fMy.prototype={
$0(){var x
try{C.a45.fz(this.a)}catch(x){}try{(self.URL||self.webkitURL).revokeObjectURL(this.b)}catch(x){}},
$S:0}
B.fKn.prototype={
$0(){B.bGd(this.a)},
$S:0}
B.fKo.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:12}
B.h57.prototype={
$0(){var x
try{(self.URL||self.webkitURL).revokeObjectURL(this.a)}catch(x){}},
$S:12};(function inheritance(){var x=a.inheritMany
x(A.j1,[B.fMy,B.fKn,B.fKo,B.h57])})()
var y={w:A.as("N<mn>"),h:A.as("N<aG>"),E:A.as("aG"),x:A.as("n"),c:A.as("qe<e9>"),e:A.as("P"),b:A.as("@"),v:A.as("~")};(function constants(){D.anb=new A.u(1,0.058823529411764705,0.10588235294117647,0.2,C.q)})()};
(a=>{a["3wgiAZ5dJejYlLIE+pQSwI0hq9c="]=a.current})($__dart_deferred_initializers__);