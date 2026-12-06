((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,L,G,E,M,P,I,Q,R,S,H,T,U,K,D={
i6C(d,e,f,g,h){var w,v,u,t,s=null,r=e.length
if(A.n.F(r,2)!==0)throw B.Y(B.dN('"positions" length must be even.',s))
w=f.length
if(w*2!==r)throw B.Y(B.dN('"positions" and "colors" lengths must match.',s))
if(!A.pn.gau(e)){$.U()
v=J.v7(A.ik.gaT(f),f.byteOffset,w)
r=$.i2k()[d.a]
w=$.eD.cq()
u=v
t=new B.aXG(B.jP(w,"MakeVertices",[r,e,null,u,null]))}else t=s
return D.i6B(t)},
i6B(d){var w=new D.bV5(d)
w.bFE(d)
return w},
bV5:function bV5(d){this.a=d
this.b=$
this.c=!1},
bV6:function bV6(){},
ilv(d,e,f){return D.i6C(d,e,f,null,null)},
cJH:function cJH(d,e){this.a=d
this.b=e},
fQG(d,e,f,g,h,i){var w,v,u,t=null
if(h==null){w=A.h.ba(e*2)
v=A.h.ba(g*4)
u=B.l(t,t,D.akq(f),t,t,t,t,t,"Roboto",t,t,w/2,t,t,i,t,1.12,!0,t,v/4,t,t,t,t,t,t)
return D.a4P(d,u,A.aU,t,1,1/0)}$.U()
w=B.M()
w.san(h)
w=B.cX(t,t,t,t,t,t,t,t,t,B.l(t,t,t,t,t,t,t,t,"Roboto",t,t,e,t,t,i,w,1.12,!0,t,g,t,t,t,t,t,t),d)
w=B.h2(t,A.cK,t,1,t,w,A.a8,A.cb,t,A.e7,A.cc)
w.nO(1/0)
return w},
mF(d,e,f,g,h,i,j,k,l,m){var w,v,u,t
if(e.length===0||g<1)return 0
w=new D.fQs(j,f,i,l)
v=D.fQG(e,g,h,k,w.$1(g),m)
u=v.b.c
if(u>l&&u>0){t=g*l/u
v=D.fQG(e,t,h,k*l/u,w.$1(t),m)}v.a6(d,new B.m(f.a-v.b.c*i,f.b))
w=v.b.a.c
return w.gb5(w)},
hRt(d,e,f,g,h,i,j,k,l){var w,v,u=null,t=A.h.ba(g*2)
t=B.l(u,u,D.akq(h),u,u,u,u,u,"Roboto",u,u,t/2,u,u,l,u,1.25,!0,u,u,u,u,u,u,u,u)
w=j===0
v=D.a4P(e,t,w?A.aU:A.K,"\u2026",k,i)
t=f.a
t=w?t:t-i/2
v.a6(d,new B.m(t,f.b))
t=v.b.a.c
return t.gb5(t)},
HD(d,e,f,g,h){var w,v,u,t=null
if(g<1)return
w=B.lF(e.a)
v=A.h.ba(g*2)
u=D.a4P(w,B.l(t,t,D.akq(h),t,t,t,t,t,e.b,t,t,v/2,t,t,t,t,1,!0,t,t,t,t,t,t,t,t),A.aU,t,1,1/0)
v=u.b
w=v.c
v=v.a.c
u.a6(d,f.aH(0,new B.m(w/2,v.gb5(v)/2)))},
ivx(d,e){var w=A.h.a1(d,e).split("."),v=B.og(w[0],B.ag("\\B(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new D.fK4(),null)
return w.length>1?v+"."+w[1]:v},
bHj(d,e,f,g){var w,v
if(e<=0)return
w=d.c
J.bs(w.save())
v=f.d-f.b
w.clipRect(B.hF(f.ct(v*0.08)),$.lf()[1],!0)
w.translate(0,(1-A.cn.aC(0,A.h.D(e,0,1)))*v*1.05)
g.$0()
w.restore()},
izf(a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=a1.a,j=a1.b,i=0+k,h=new B.a5(0,0,i,0+j),g=$.U(),f=B.M(),e=a2.d,d=B.ap(e,A.v,0.05)
d.toString
w=B.ap(e,A.v,0.55)
w.toString
v=x.O
f.san(new B.bX(C.b78,1.25,A.w,l,0,B.a([d,w,C.bpB],v),A.vT,l).aB(0,h))
a0.aF(h,f)
u=Math.sin(a3*0.35)*k*0.04
t=new B.aK(g.r,A.ak,l,l,B.a([],x.v))
t.E(new B.b0(k*0.52+u,0))
t.E(new B.aq(k*0.7+u,0))
t.E(new B.aq(k*0.98,j))
t.E(new B.aq(k*0.34,j))
t.E(new B.bA())
g=B.M()
g.san(new B.a7(A.aY,A.b2,A.w,B.a([A.c.j(0.1),A.c.j(0)],v),l,l).aB(0,h))
a0.ae(t,g)
s=j*0.8
g=s+(j-s)
f=B.M()
f.san(new B.a7(A.aY,A.b2,A.w,B.a([B.ap(e,A.v,0.6).j(0.85),A.v],v),l,l).aB(0,new B.a5(0,s,i,g)))
a0.aF(new B.a5(0,s,i,g),f)
f=s-1
g=B.M()
e=a2.e
g.san(new B.a7(A.a5,A.a9,A.w,B.a([A.L,e.j(0.55),A.L],v),l,l).aB(0,new B.a5(0,s,i,s+2)))
a0.aF(new B.a5(0,f,i,f+2),g)
r=a1.gdk()>=300
q=new B.e8()
q.cW(a4*7+3)
for(i=a3*1.3,g=a3*k*0.012,f=k*1.1,d=k*0.05,p=0;p<9;++p){w=A.h.F(q.ai()*k+g*(0.5+q.ai()),f)
v=q.ai()
o=j*(0.025+q.ai()*0.05)
n=(p&1)===0?e:A.c
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=n.j(0.06+0.08*(0.5+0.5*Math.sin(i+p))).gp(0)
if(r)m.y=new B.h5(A.G,o*0.5)
a0.P(new B.m(w-d,v*j*0.72),o,m)}},
hPb(d,e,f,g,h,i){var w
$.U()
w=B.M()
w.r=A.v.j(h).gp(0)
if(i)w.y=new B.h5(A.G,g*0.6)
d.c5(B.c1(e,g,f),w)},
huN(d,e,f,g){var w=B.dA(),v=w.a
v.$flags&2&&B.ak(v)
v[11]=1/(d*2.6)
w.fR(e)
w.kd(f)
w.ep(0,0,g,1)
return w},
iws(d,e,f,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=f*0.49,i=j*0.17,h=B.bx(B.c1(A.J,f,j),new B.aO(i,i)),g=j*0.085
$.U()
w=B.M()
i=h.a
v=h.b
u=h.c
t=h.d
w.san(C.cei.aB(0,new B.a5(i,v,u,t)))
for(s=d.c,r=e.a,q=e.b,p=6;p>=1;--p){J.bs(s.save())
s.translate(r,q)
o=D.huN(f,a0,a1,g*p/6)
s.concat(B.bKw(B.El(o.a)))
d.aq(h,w)
s.restore()}J.bs(s.save())
s.translate(r,q)
d.aC(0,D.huN(f,a0,a1,0).a)
r=$.U()
q=B.M()
q.r=C.bjP.gp(0)
d.aq(h,q)
q=h.ct(-(j*0.006))
o=B.M()
o.b=A.ae
o.c=j*0.012
o.san(C.cea.aB(0,new B.a5(i,v,u,t)))
d.aq(q,o)
n=h.ct(-(j*0.035))
J.bs(s.save())
s.clipRRect(B.nq(n),$.n1(),!0)
o=n.a
q=n.b
t=n.c
u=n.d
D.iyc(d,new B.a5(o,q,t,u),a2,a3)
v=t-o
m=o+v*(0.2-a0*0.6)
l=new B.aK(r.r,A.ak,k,k,B.a([],x.v))
l.E(new B.b0(m,q))
l.E(new B.aq(m+v*0.45,q))
l.E(new B.aq(m-v*0.15,u))
l.E(new B.aq(m-v*0.6,u))
l.E(new B.bA())
v=B.M()
v.san(new B.a7(A.aY,A.b2,A.w,B.a([A.c.j(0.16),A.c.j(0.02)],x.O),k,k).aB(0,new B.a5(o,q,t,u)))
d.ae(l,v)
s.restore()
v=j*0.04
v=B.bx(B.c1(new B.m(0,q+j*0.06),j*0.075,j*0.28),new B.aO(v,v))
q=B.M()
q.r=A.v.gp(0)
d.aq(v,q)
s.restore()},
iyc(c3,c4,c5,c6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=1e9,c0=c4.c,c1=c4.a,c2=c0-c1
$.U()
w=B.M()
v=c5.d
u=B.ap(v,A.v,0.72)
u.toString
t=x.O
w.san(new B.a7(A.aY,A.b2,A.w,B.a([C.bvA,u],t),b8,b8).aB(0,c4))
c3.aF(c4,w)
w=c4.b
u=c4.d
s=u-w
r=c1+c2
q=new B.a5(c1,w,r,w+s*0.3)
p=B.M()
o=c5.e
p.san(new B.a7(A.ax,A.aD,A.w,B.a([v,o],t),b8,b8).aB(0,q))
c3.aF(q,p)
p=c2*0.1
n=B.M()
n.r=A.c.j(0.08).gp(0)
c3.P(new B.m(r-p,w+c2*0.12),c2*0.42,n)
n=c2*0.045
D.mF(c3,"9:41",new B.m(c1+c2*0.09,w+c2*0.035),n,A.c,0,b8,0,b9,A.C)
r=c2*0.06
D.HD(c3,C.bVM,new B.m(c0-p,w+r),r,A.c)
c0=c2*0.07
m=c1+c0
l=s*0.085
k=w+l
j=c2*0.17
i=c2*0.05
h=B.bx(new B.a5(m,k,m+j,k+j),new B.aO(i,i))
j=B.M()
j.r=A.c.j(0.22).gp(0)
c3.aq(h,j)
D.HD(c3,c5.c,h.gbE(),c2*0.11,A.c)
j=h.c+i
k=h.b
D.mF(c3,c5.y,new B.m(j,k+c2*0.012),c0,A.c,0,b8,0,c2*0.62,A.u)
D.mF(c3,"NGMY",new B.m(j,k+c2*0.095),n,A.ab,0,b8,c2*0.006,b9,A.C)
c1+=r
w+=s*0.215
k=c1+c2*0.88
g=B.bx(new B.a5(c1,w,k,w+s*0.165),new B.aO(r,r))
w=g.eQ(new B.m(0,c2*0.015))
j=B.M()
j.r=A.v.j(0.25).gp(0)
c3.aq(w,j)
j=B.M()
j.r=A.c.gp(0)
c3.aq(g,j)
f=A.cn.aC(0,A.h.D((c6-1)/2.6,0,1))
r=g.a+r
j=g.b
w=g.d
c0=w-j
D.mF(c3,c5.as,new B.m(r,j+c0*0.16),c2*0.042,A.ao,0,b8,0,c2*0.6,A.O)
m=D.ivx(c5.z*f,c5.at)
D.mF(c3,B.aD(c5.Q,"#",m),new B.m(r,j+c0*0.42),p,A.a_,0,b8,0,c2*0.58,A.u)
r=g.c-c2*0.25
j+=c0*0.32
e=B.bx(new B.a5(r,j,r+c2*0.2,j+c0*0.36),new B.aO(i,i))
c0=B.M()
c0.r=B.ap(o,A.c,0.75).gp(0)
c3.aq(e,c0)
c0=e.gbE()
j=B.ap(v,A.v,0.1)
j.toString
D.HD(c3,A.mK,c0,c2*0.065,j)
d=w+s*0.04
a0=s*0.088
for(c0=a0+s*0.022,w=c5.ax,r=c3.c,p=a0*0.55,m=a0*0.33,j=a0*0.38,a1=a0*1.05,a2=c2*0.03,a3=c2*0.46,a4=c2*0.04,a5=c2*0.028,a6=c2*0.046,a7=c2*0.26,a8=0;a8<3;++a8){a9=w[a8]
b0=A.cn.aC(0,A.h.D(A.h.D((c6-(1.3+a8*0.35))/0.5,0,1),0,1))
if(b0>0){J.bs(r.save())
r.translate((1-b0)*c2*0.6,0)
b1=B.bx(new B.a5(c1,d,k,d+a0),new B.aO(n,n))
$.U()
b2=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b2.r=A.c.j(0.075*b0).gp(0)
c3.aq(b1,b2)
b2=b1.a
b3=b2+p
b4=b1.b
b4+=(b1.d-b4)/2
b5=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b5.r=o.j(0.22).gp(0)
c3.P(new B.m(b3,b4),m,b5)
b5=B.ap(o,A.c,0.2)
b5.toString
D.HD(c3,a9.a,new B.m(b3,b4),j,b5)
D.mF(c3,a9.b,new B.m(b2+a1,b4-a2),i,A.c,0,b8,0,a3,A.O)
b2=B.ap(o,A.c,0.3)
b2.toString
D.mF(c3,a9.c,new B.m(b1.c-a4,b4-a5),a6,b2,1,b8,0,a7,A.C)
r.restore()}d+=c0}b6=A.h.D((c6-5.2)/0.15,0,1)*(1-A.h.D((c6-5.45)/0.2,0,1))
c0=c2*0.08
b7=B.bx(B.c1(new B.m(c4.gbE().a,u-l),s*0.075*(1-b6*0.08),c2*0.8*(1-b6*0.05)),new B.aO(c0,c0))
$.U()
c0=B.M()
s=b7.a
l=b7.c
c0.san(new B.a7(A.a5,A.a9,A.w,B.a([v,o],t),b8,b8).aB(0,new B.a5(s,b7.b,l,b7.d)))
c3.aq(b7,c0)
D.mF(c3,"Open NGMY",new B.m(b7.gbE().a,b7.gbE().b-c2*0.033),c2*0.052,A.c,0.5,b8,0,(l-s)*0.85,A.u)
if(b6>0){c0=b7.gbE()
c1=B.M()
c1.r=A.c.j(0.25*(1-b6)).gp(0)
c3.P(c0,i+b6*c2*0.3,c1)}},
fF1(a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="NGMY",a4=1e9
switch(a6.ay.a){case 0:w=B.c0(A.J,a7)
$.U()
v=B.M()
v.san(C.eTi.aB(0,w))
a5.c5(w,v)
v=B.M()
v.b=A.ae
v.c=a7*0.05
v.r=C.aiz.j(0.7).gp(0)
a5.P(A.J,a7*0.82,v)
for(v=a7*0.02,u=0;u<40;++u){t=u/40*3.141592653589793*2
s=Math.cos(t)
r=Math.sin(t)
q=Math.cos(t)
p=Math.sin(t)
o=new B.ar(A.V,A.S,A.X,A.Y,A.W)
o.c=v
o.r=C.aiz.j(0.5).gp(0)
a5.ag(new B.m(s*a7*0.9,r*a7*0.9),new B.m(q*a7*0.97,p*a7*0.97),o)}n=a8?a3:a6.ch
v=n.length
if(v<=1)m=a7*0.95
else m=v<=3?a7*0.5:a7*0.36
v=-m*0.56
s=a7*1.4
D.mF(a5,n,new B.m(0,v+a7*0.03),m,A.tt.j(0.7),0.5,a2,0,s,A.u)
D.mF(a5,n,new B.m(0,v),m,C.bnZ,0.5,a2,0,s,A.u)
break
case 2:w=B.c0(A.J,a7)
$.U()
v=B.M()
v.san(E.aYt.aB(0,w))
a5.c5(w,v)
l=B.c0(A.J,a7*0.84)
v=B.M()
s=a6.e
r=B.ap(s,A.c,0.35)
r.toString
q=a6.d
p=B.ap(q,A.v,0.25)
p.toString
v.san(new B.bX(A.n2,0.5,A.w,a2,0,B.a([r,s,p],x.O),A.xT,a2).aB(0,l))
a5.c5(l,v)
v=B.M()
v.b=A.ae
v.c=a7*0.025
v.r=A.c.j(0.35).gp(0)
a5.P(A.J,a7*0.72,v)
if(a8)D.mF(a5,a3,new B.m(0,-a7*0.2),a7*0.38,A.c,0.5,a2,a7*0.02,a7*1.3,A.u)
else{v=a6.a
s=v==null
r=s?a6.c:v
p=a7*0.95
D.HD(a5,r,new B.m(0,a7*0.03),p,B.ap(q,A.v,0.45).j(0.35))
D.HD(a5,s?a6.c:v,A.J,p,A.c)}break
case 1:k=B.c1(A.J,a7*1.9,a7*3)
v=a7*0.16
j=B.bx(k,new B.aO(v,v))
if(a8){$.U()
s=B.M()
r=a6.d
q=B.ap(r,A.v,0.5)
q.toString
r=B.ap(r,A.v,0.75)
r.toString
s.san(new B.a7(A.ax,A.aD,A.w,B.a([q,r],x.O),a2,a2).aB(0,k))
a5.aq(j,s)
s=k.a
r=k.b
q=k.d
p=q-r
o=p*0.16
i=r+o
h=k.c
g=h-s
f=p*0.2
e=B.M()
e.r=A.v.j(0.85).gp(0)
a5.aF(new B.a5(s,i,s+g,i+f),e)
e=g*0.08
s+=e
p=r+p*0.5
r=a7*0.03
r=B.bx(new B.a5(s,p,s+g*0.55,p+o),new B.aO(r,r))
o=B.M()
o.r=A.c.j(0.9).gp(0)
a5.aq(r,o)
D.mF(a5,"ngmy.org",new B.m(h-e,q-f),v,A.ab,1,a2,0,a4,A.O)
return}$.U()
v=B.M()
s=B.ap(a6.d,A.v,0.15)
s.toString
v.san(new B.a7(A.ax,A.aD,A.w,B.a([s,a6.e],x.O),a2,a2).aB(0,k))
a5.aq(j,v)
v=a5.c
J.bs(v.save())
v.clipRRect(B.nq(j),$.n1(),!0)
s=k.c
r=k.b
q=a7*0.2
p=B.M()
p.r=A.c.j(0.08).gp(0)
a5.P(new B.m(s-a7*0.3,r+q),a7*1.3,p)
p=k.a
o=k.d
i=B.M()
i.r=A.v.j(0.1).gp(0)
a5.P(new B.m(p+q,o),a7*0.9,i)
v.restore()
v=s-p
o-=r
i=a7*0.03
D.mF(a5,a3,new B.m(p+v*0.07,r+o*0.1),a7*0.26,A.c,0,a2,i,a4,A.u)
D.HD(a5,a6.c,new B.m(s-v*0.12,r+o*0.2),a7*0.32,A.c.j(0.9))
p+=v*0.08
s=r+o*0.38
q=a7*0.06
d=B.bx(new B.a5(p,s,p+a7*0.48,s+a7*0.36),new B.aO(q,q))
q=B.M()
s=d.a
h=d.b
g=d.c
f=d.d
q.san(C.awp.aB(0,new B.a5(s,h,g,f)))
a5.aq(d,q)
q=d.gbE()
e=d.gbE()
a0=B.M()
a0.r=C.aiO.gp(0)
a1=a7*0.012
a0.c=a1
a5.ag(new B.m(s,q.b),new B.m(g,e.b),a0)
a0=d.gbE()
e=d.gbE()
q=B.M()
q.r=C.aiO.gp(0)
q.c=a1
a5.ag(new B.m(a0.a,h),new B.m(e.a,f),q)
D.HD(a5,A.a4R,new B.m(g+a7*0.25,d.gbE().b),a7*0.28,A.ab)
D.mF(a5,"\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  2026",new B.m(p,r+o*0.64),a7*0.17,A.c.j(0.9),0,a2,a7*0.02,a4,A.O)
D.mF(a5,a6.ch,new B.m(p,r+o*0.8),a7*0.15,A.c,0,a2,i,v*0.6,A.u)
break}},
isH(d,e,f,g,h,i){var w,v,u,t,s=null,r=g.ay,q=r===C.Vi,p=q?f*0.06:f*0.16,o=Math.cos(h),n=$.U(),m=B.M()
switch(r.a){case 0:r=A.CT
break
case 2:r=A.ao
break
case 1:r=B.ap(g.d,A.c,0.55)
r.toString
break
default:r=s}m.r=r.gp(0)
r=x.v
n=n.r
if(q){w=new B.aK(n,A.ak,s,s,B.a([],r))
r=f*0.16
w.E(new B.jw(B.bx(B.c1(A.J,f*1.9,f*3),new B.aO(r,r))))}else{w=new B.aK(n,A.ak,s,s,B.a([],r))
w.E(new B.jQ(B.c0(A.J,f)))}v=new D.fF2(d,e,f,h)
r=B.a([],x.n)
for(u=1;u<8;++u)r.push(p*u/8)
if(o>=0){v.$2(p,new D.fF3(d,g,f))
for(q=x.Q,r=new B.dp(r,q),r=new B.bQ(r,r.gI(0),q.k("bQ<aj.E>")),q=q.k("aj.E");r.A();){o=r.d
if(o==null)o=q.a(o)
v.$2(o,new D.fF4(d,w,m))}v.$2(0,new D.fF5(d,g,f,i,w))}else{v.$2(0,new D.fF6(d,g,f))
for(q=r.length,t=0;t<r.length;r.length===q||(0,B.I)(r),++t)v.$2(r[t],new D.fF7(d,w,m))
v.$2(p,new D.fF8(d,g,f))}},
hRm(a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(w=a1.a,v=a1.b-a2*0.22,u=a4*1.4,t=a2*0.07,s=a3.e,r=a3.d,q=x.O,p=a3.ax,o=a4*0.7,n=0;n<3;++n){m=o+n*3.141592653589793*2/3
l=Math.sin(m)
if(l<0!==a5)continue
k=w+Math.cos(m)*a2*0.4
j=v+n*a2*0.2+Math.sin(u+n)*a2*0.025
i=new B.m(k,j)
h=t*(0.85-l*0.25)
g=B.c0(i,h)
$.U()
f=new B.ar(A.V,A.S,A.X,A.Y,A.W)
f.r=A.v.j(0.25).gp(0)
a0.P(new B.m(k+0,j+h*0.25),h,f)
f=new B.ar(A.V,A.S,A.X,A.Y,A.W)
e=B.ap(s,A.c,0.55)
e.toString
d=B.ap(r,A.v,0.35)
d.toString
f.san(new B.bX(A.N_,0.5,A.w,null,0,B.a([e,s,d],q),A.xT,null).aB(0,g))
a0.c5(g,f)
D.HD(a0,p[n].a,i,h,A.c)
f=-h
f=B.c1(new B.m(k+f*0.32,j+f*0.48),h*0.32,h*0.7)
j=new B.ar(A.V,A.S,A.X,A.Y,A.W)
j.r=A.c.j(0.45).gp(0)
a0.c5(f,j)}},
hyR(f2,f3,f4,f5,f6,f7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9=null,f0=1e9,f1={}
f1.a=f5
w=A.n.F(f4,14)
v=C.TF[w]
u=f3.a
t=f3.b
if(u<=0||t<=0)return
f5=f1.a=A.h.D(f5,0,10)
s=f2.c
J.bs(s.save())
r=0+u
q=0+t
s.clipRect(B.hF(new B.a5(0,0,r,q)),$.lf()[1],!0)
if(f3.gdk()<180){r=f3.gdk()
s.restore()
D.hVF(f2,new B.e2(["ad",w,f6,u,t]),f3,f5+w*1000,new D.hbt(f1,180/r,u,t,f4,f6))
return}p=f3.gdk()>=300
D.izf(f2,f3,v,f5,f4,!0)
o=u>=t*1.15
n=o?t:Math.min(t*0.62,u*1.05)
m=o?u*0.07:u/2
l=o?0:0.5
k=o?u*0.42:u*0.88
j=o?t*0.22:t*0.63
i=o?new B.m(u*0.73,t*0.47):new B.m(u/2,t*0.33)
h=o?t*0.8:Math.min(t*0.5,u*0.6/0.49)
g=f7==null
f=g?0:A.ej.aC(0,A.h.D(f7.b/1.1,0,1))*3.141592653589793*2
e=Math.sin(f5*1.1)
if(f5<6.9){d=A.cn.aC(0,A.h.D(A.h.D(f5/1.1,0,1),0,1))
a0=A.dS.aC(0,A.h.D((f5-3.2)/0.9,0,1))
a1=A.pY.aC(0,A.h.D((f5-6.3)/0.6,0,1))
a2=i.a+(1-d)*u*0.45+a1*u*0.7
a3=i.b+Math.sin(f5*1.6)*h*0.012
a4=h*(1+a0*0.06)
a5=new B.m(a2,a3)
D.hPb(f2,new B.m(a2,a3+a4*0.55),a4*0.62,a4*0.07,0.5,p)
D.hRm(f2,a5,a4,v,f5,!1)
D.iws(f2,a5,a4,-1.15+d*0.73+a0*0.3+a1*0.9+e*0.05+f,0.07-a0*0.03,v,f5)
D.hRm(f2,a5,a4,v,f5,!0)}if(f5>=6.2&&f5<8.9){a6=A.ej.aC(0,A.h.D((f5-6.4)/0.7,0,1))
a7=A.pY.aC(0,A.h.D((f5-8.4)/0.45,0,1))
e=v.ay
a8=e===C.Vi
a9=(a8?n*0.15:n*0.2)*a6*(1-a7*0.4)
if(a9>1){b0=Math.sin(f5*1.5)
b1=i.a
b2=i.b
b3=n*0.02
b4=b2-b3+Math.sin(f5*2)*n*0.012
a5=new B.m(b1,b4)
b5=a9*2
$.U()
b6=B.M()
b7=x.O
b6.san(new B.bX(A.z,0.5,A.w,e9,0,B.a([v.e.j(0.35*a6),A.L],b7),e9,e9).aB(0,B.c0(a5,b5)))
f2.P(a5,b5,b6)
D.hPb(f2,new B.m(b1,b2+n*0.33),a9*2.2,a9*0.25,0.45*a6,p)
D.isH(f2,a5,a9,v,(1-a6)*3.141592653589793*1.5+b0*0.35+f+a7*3.141592653589793,A.h.D((f5-7.2)/0.9,0,1))
if(!a8){b8=A.cn.aC(0,A.h.D(A.h.D((f5-7)/0.4,0,1),0,1))*(1-a7)
if(b8>0){b9=B.bx(B.c1(new B.m(b1,b4+a9*1.28),n*0.075,a9*1.9*b8),new B.aO(b3,b3))
a8=b9.eQ(new B.m(0,n*0.008))
b0=B.M()
b0.r=A.v.j(0.3).gp(0)
f2.aq(a8,b0)
b0=B.M()
a8=v.d
b1=B.ap(a8,A.v,0.1)
b1.toString
b2=B.ap(a8,A.v,0.1)
b2.toString
b3=b9.a
b4=b9.c
b0.san(new B.a7(A.a5,A.a9,A.w,B.a([b1,a8,b2],b7),e9,e9).aB(0,new B.a5(b3,b9.b,b4,b9.d)))
f2.aq(b9,b0)
if(b8>0.6){e=e===C.a9C?A.a.ev(v.b,"NGMY ","").toUpperCase():v.ch
D.mF(f2,e,new B.m(b9.gbE().a,b9.gbE().b-n*0.025),n*0.042,A.c,0.5,e9,n*0.004,(b4-b3)*0.86,A.u)}}}}}e=v.e
a8=B.ap(e,A.c,0.25)
a8.toString
c0=n*(o?0.105:0.095)
if(f5<3.3){c1=1-A.h.D((f5-3)/0.3,0,1)
D.bHj(f2,A.h.D((f5-0.2)/0.4,0,1)*c1,new B.a5(0,j,r,j+n*0.05),new D.hbu(f2,v,m,j,n,a8,k,l))
c2=j+n*0.07
a8=c0*1.15
D.bHj(f2,A.h.D((f5-0.45)/0.5,0,1)*c1,new B.a5(0,c2,r,c2+a8),new D.hbv(f2,v,m,c2,c0,k,l))
c3=c2+c0*1.18
D.bHj(f2,A.h.D((f5-0.85)/0.5,0,1)*c1,new B.a5(0,c3,r,c3+a8),new D.hbw(f2,v,m,c3,c0,k,l))
c4=c3+c0*1.35
c5=n*0.22*(A.cn.aC(0,A.h.D(A.h.D((f5-1.3)/0.6,0,1),0,1))*c1)
a8=o?m:m-c5/2
b0=n*0.004
b0=B.bx(new B.a5(a8,c4,a8+c5,c4+n*0.008),new B.aO(b0,b0))
$.U()
a8=B.M()
a8.r=e.gp(0)
f2.aq(b0,a8)}else if(f5<6.5){c1=1-A.h.D((f5-6.2)/0.3,0,1)
D.bHj(f2,A.h.D((f5-3.3)/0.4,0,1)*c1,new B.a5(0,j,r,j+n*0.05),new D.hbx(f2,v,m,j,n,a8,k,l))
c4=j+n*0.07
c6=A.h.D((f5-3.45)/0.5,0,1)*c1
if(c6>0){J.bs(s.save())
s.translate(0,(1-A.cn.aC(0,A.h.D(c6,0,1)))*n*0.04)
a8=o?0.05:0.046
c7=D.hRt(f2,v.w,new B.m(m,c4),n*a8,A.c.j(c6),k,l,2,A.O)
s.restore()}else c7=n*0.12
a8=n*0.04
c8=c4+Math.max(c7,n*0.06)+a8
for(b0=n*0.075,b1=v.x,b2=v.d,c9=k-a8*1.8,b3=a8*0.55,b4=m+b3,b5=a8*0.62,b6=a8*0.8,b7=a8*1.6,d0=m+b7,d1=k-b7,d2=0;d2<3;++d2){d3=A.cn.aC(0,A.h.D(A.h.D((f1.a-(3.9+d2*0.3))/0.4,0,1),0,1))*c1
if(d3>0){d4=0.92*d3
d5=(1-d3)*n
if(o){d6=c8+b5
$.U()
d7=new B.ar(A.V,A.S,A.X,A.Y,A.W)
d7.r=e.gp(0)
f2.P(new B.m(b4,d6),b3*d3,d7)
d7=B.ap(b2,A.v,0.4)
d7.toString
D.HD(f2,A.h4,new B.m(b4,d6),b6*d3,d7)
J.bs(s.save())
s.translate(d5*0.05,0)
D.mF(f2,b1[d2],new B.m(d0,c8),a8,A.c.j(d4),0,e9,0,c9,A.O)
s.restore()}else{d8=m-(Math.min(D.fQG(b1[d2],a8,A.c,0,e9,A.O).b.c,d1)+b7)/2
d9=c8+d5*0.03
d5=d8+b3
d6=d9+b5
$.U()
d7=new B.ar(A.V,A.S,A.X,A.Y,A.W)
d7.r=e.j(d3).gp(0)
f2.P(new B.m(d5,d6),b3,d7)
D.HD(f2,A.h4,new B.m(d5,d6),b6,B.ap(b2,A.v,0.4).j(d3))
D.mF(f2,b1[d2],new B.m(d8+b7,d9),a8,A.c.j(d4),0,e9,0,d1,A.O)}}c8+=b0}}else if(f5<8.6){c1=1-A.h.D((f5-8.3)/0.3,0,1)
D.bHj(f2,A.h.D((f5-6.6)/0.4,0,1)*c1,new B.a5(0,j,r,j+n*0.05),new D.hby(f2,v,m,j,n,a8,k,l))
d3=A.h.D((f5-6.8)/0.5,0,1)*c1
if(d3>0){J.bs(s.save())
s.translate(0,(1-A.cn.aC(0,A.h.D(d3,0,1)))*n*0.05)
a8=o?0.085:0.075
b0=A.c.j(d3)
b1=o?3:2
D.hRt(f2,v.CW,new B.m(m,j+n*0.07),n*a8,b0,k,l,b1,A.u)
s.restore()}}a8=f1.a
if(a8>=8.5){a6=A.h.D((a8-8.5)/0.35,0,1)
$.U()
a8=B.M()
a8.r=A.v.j(0.45*a6).gp(0)
f2.aF(new B.a5(0,0,r,q),a8)
e0=t*(o?0.36:0.38)
e1=A.ej.aC(0,A.h.D((f1.a-8.55)/0.5,0,1))
J.bs(s.save())
a8=u/2
s.translate(a8,e0)
f2.bU(0,0.7+0.3*e1)
s.translate(-u/2,-e0)
e2=Math.min(n*0.17,u*0.2)
b0=A.c.j(a6)
b1=B.ap(e,A.c,0.3)
b1.toString
b2=x.O
D.mF(f2,"NGMY",new B.m(a8,e0-e2*0.6),e2,b0,0.5,B.a([A.c,b1],b2),e2*0.12,f0,A.u)
s.restore()
b1=e0+e2*0.62
D.mF(f2,v.b,new B.m(a8,b1),n*0.048,A.c.j(0.85*A.h.D((f1.a-8.7)/0.3,0,1)),0.5,e9,0,u*0.86,A.C)
d3=A.ej.aC(0,A.h.D((f1.a-8.8)/0.45,0,1))
if(d3>0){b0=n*0.05
e3=B.bx(B.c1(new B.m(a8,b1+n*0.16),n*0.1,Math.min(u*0.6,Math.max(u*0.3,n*0.5))*d3),new B.aO(b0,b0))
e4=B.M()
e4.r=e.j(0.45).gp(0)
if(p)e4.y=new B.h5(A.G,n*0.03)
f2.aq(e3,e4)
b1=B.M()
b3=e3.a
b4=e3.b
b5=e3.c
b6=e3.d
b1.san(new B.a7(A.a5,A.a9,A.w,B.a([v.d,e],b2),e9,e9).aB(0,new B.a5(b3,b4,b5,b6)))
f2.aq(e3,b1)
J.bs(s.save())
s.clipRRect(B.nq(e3),$.n1(),!0)
b5-=b3
e5=b3-b5*0.3+A.h.D((f1.a-9)/0.9,0,1)*b5*1.6
b3=e5+b5*0.25
b1=B.M()
b1.san(new B.a7(A.a5,A.a9,A.w,B.a([A.c.j(0),A.c.j(0.5),A.c.j(0)],b2),e9,e9).aB(0,new B.a5(e5,0,b3,1)))
f2.aF(new B.a5(e5,b4,b3,b4+(b6-b4)),b1)
s.restore()
if(d3>0.7)D.mF(f2,"Open NGMY",new B.m(a8,e3.gbE().b-n*0.03),b0,A.c,0.5,e9,0,b5*0.8,A.u)
D.mF(f2,"ngmy.org",new B.m(a8,b6+n*0.035),n*0.036,A.c.j(0.65*A.h.D(d3,0,1)),0.5,e9,n*0.004,f0,A.O)}}a9=new B.a5(0,0,r,q)
$.U()
e=B.M()
e.san(new B.bX(A.z,0.95,A.w,e9,0,B.a([A.L,A.v.j(0.45)],x.O),E.aE_,e9).aB(0,a9))
f2.aF(a9,e)
if(!g&&f7.b<0.7){b8=f7.b/0.7
g=f7.a
e=B.M()
e.b=A.ae
a8=1-b8
e.c=n*0.012*a8
e.r=A.c.j(0.8*a8).gp(0)
f2.P(new B.m(g.a*u,g.b*t),n*(0.05+0.3*b8),e)}e6=n*0.035
e7=f6?"Ad "+(w+1)+" of 14":"Ad"
w=e6*0.9
g=D.fQG(e7,w,A.c,0,e9,A.C).b
e=g.c
g=g.a.c
a8=e6*0.4
e8=B.bx(new B.a5(e6,e6,e6+(e+e6*1.2),e6+(g.gb5(g)+e6*0.5)),new B.aO(a8,a8))
a8=B.M()
a8.r=A.bw.j(0.95).gp(0)
f2.aq(e8,a8)
D.mF(f2,e7,new B.m(e8.a+e6*0.6,e8.b+e6*0.25),w,A.ay,0,e9,0,f0,A.C)
w=n*0.012
a8=t-w
w=a8+w
g=B.M()
g.r=A.c.j(0.2).gp(0)
f2.aF(new B.a5(0,a8,r,w),g)
g=f1.a
e=B.M()
e.r=A.bw.gp(0)
f2.aF(new B.a5(0,a8,0+u*g/10,w),e)
w=f1.a
if(w<0.25)c1=1-w/0.25
else c1=w>9.8?(w-9.8)/0.2:0
if(c1>0){w=B.M()
w.r=A.v.j(A.h.D(c1,0,1)).gp(0)
f2.aF(new B.a5(0,0,r,q),w)}s.restore()},
ar_:function ar_(d,e){this.a=d
this.b=e},
i9:function i9(d,e,f){this.a=d
this.b=e
this.c=f},
ta:function ta(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v},
b1V:function b1V(d,e){this.a=d
this.b=e},
fQs:function fQs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fK4:function fK4(){},
fF2:function fF2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fF3:function fF3(d,e,f){this.a=d
this.b=e
this.c=f},
fF4:function fF4(d,e,f){this.a=d
this.b=e
this.c=f},
fF5:function fF5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fF6:function fF6(d,e,f){this.a=d
this.b=e
this.c=f},
fF7:function fF7(d,e,f){this.a=d
this.b=e
this.c=f},
fF8:function fF8(d,e,f){this.a=d
this.b=e
this.c=f},
hbt:function hbt(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hbu:function hbu(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
hbv:function hbv(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
hbw:function hbw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
hbx:function hbx(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
hby:function hby(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
JB:function JB(d,e,f){this.c=d
this.d=e
this.a=f},
c7U:function c7U(d){this.a=d},
izp(d,e,f,g,h,i){var w=new D.fQk(e,h,!0),v=w.$1(g),u=v.b.c
if(u>i&&u>0)v=w.$1(Math.max(2,g*i/u))
w=v.b
u=w.c
w=w.a.c
v.a6(d,f.aH(0,new B.m(u/2,w.gb5(w)/2)))},
MV(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n,m,l,k
if(j<=0)return
w=new D.hbs(e,f,g)
v=A.h.cB(22*A.h.D(j,0,1))
for(u=i-h,t=e,s=1;s<=v;++s,t=q){r=Math.min(s/22,A.h.D(j,0,1))
q=w.$1(r)
$.U()
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.b=A.ae
o=p.c=h+u*r
p.r=A.r7.gp(0)
p.d=A.bH
d.ag(t,q,p)
p=-o*0.18
n=q.a
m=q.b
l=B.ap(A.r7,A.c,0.18)
l.toString
k=new B.ar(A.V,A.S,A.X,A.Y,A.W)
k.b=A.ae
k.c=o*0.28
k.r=l.gp(0)
k.d=A.bH
d.ag(new B.m(t.a+p,t.b+0),new B.m(n+p,m+0),k)}},
fQk:function fQk(d,e,f){this.a=d
this.b=e
this.c=f},
hbs:function hbs(d,e,f){this.a=d
this.b=e
this.c=f},
hu7(d,e,f,g,h,i){var w=new D.fGC(e,h,!0,0),v=w.$1(g),u=v.b.c
if(u>i&&u>0)v=w.$1(Math.max(2,g*i/u))
w=v.b
u=w.c
w=w.a.c
v.a6(d,f.aH(0,new B.m(u/2,w.gb5(w)/2)))},
MW(d,e,f,g,h,i){var w=h==null,v=w?A.n.F(A.h.bb(f/10),14):h,u=A.h.F(f,10)
D.hyR(d,e,v,u,g||w,i)},
MX(d,e,f,g,h,i){var w,v=d.c
J.bs(v.save())
v.clipRect(B.hF(new B.a5(0,0,0+e.a,0+e.b)),$.lf()[1],!0)
w=C.iA[A.n.F(f,8)].e
if(w===-2)D.ipB(d,e,g)
else if(w===-1)D.MW(d,e,g,!0,h,i)
else D.MW(d,e,g,!1,w,i)
v.restore()},
ipB(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=e.a,j=e.b,i=new B.W(Date.now(),0,!1),h=0+k,g=0+j
$.U()
w=B.M()
w.san(C.cd5.aB(0,new B.a5(0,0,h,g)))
d.aF(new B.a5(0,0,h,g),w)
w=B.M()
w.r=A.bD.gp(0)
d.aF(new B.a5(0,0,h,0+j*0.15),w)
D.hu7(d,A.pi[B.bM(i)-1]+" "+B.bD(i),new B.m(k/2,j*0.075),j*0.08,A.c,k*0.9)
v=k/7
for(h=j*0.21,g=j*0.05,u=0;u<7;++u)D.hu7(d,C.dKe[u],new B.m(v*(u+0.5),h),g,A.aE,9999)
t=B.c3(B.bD(i),B.bM(i),1,0,0,0,0,0)
s=B.bY(B.c3(B.bD(i),B.bM(i)+1,0,0,0,0,0,0))
r=B.m2(t)-1
q=j*0.74/A.h.cB((r+s)/7)
for(h=j*0.26,g=f*3,p=1;p<=s;++p){o=r+p-1
n=new B.m(v*(A.n.F(o,7)+0.5),h+q*(A.n.ao(o,7)+0.5))
if(p===B.bY(i)){w=Math.min(v,q)
m=A.aH.j(0.5+0.2*Math.sin(g))
$.U()
l=new B.ar(A.V,A.S,A.X,A.Y,A.W)
l.r=m.gp(0)
d.P(n,w*0.42,l)}w=Math.min(v,q)
m=p===B.bY(i)?A.c:A.ab
D.hu7(d,""+p,n,w*0.42,m,9999)}},
fGC:function fGC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
wT:function wT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
hbE(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.a
if(j<=0||e.b<=0)return
if(e.gdk()<180){w=e.gdk()
v=h<3
u=v?h:g
D.hVF(d,new B.bvg(["tv",f,i,a0,j,e.b,v]),e,u,new D.hbF(180/w,e,f,g,h,i,a1,a0))
return}w=d.c
J.bs(w.save())
u=e.b
t=0+j
s=0+u
w.clipRect(B.hF(new B.a5(0,0,t,s)),$.lf()[1],!0)
if(h<3){$.U()
r=B.M()
r.r=C.a_h.gp(0)
d.aF(new B.a5(0,0,t,s),r)
if(h<0.5)t=h/0.5
else t=h>2.4?(3-h)/0.6:1
q=A.h.D(t,0,1)
t=e.em(A.J)
s=e.gdk()
r=B.M()
r.san(new B.bX(A.z,0.5,A.w,k,0,B.a([A.aH.j(0.35*q),A.L],x.O),k,k).aB(0,B.c0(e.em(A.J),e.gdk()*0.5)))
d.P(t,s*0.5,r)
D.aTq(d,"NGMY",new B.m(0,u*0.36),u*0.2,A.c.j(q),A.K,u*0.03,j)
D.aTq(d,"T V",new B.m(0,u*0.6),u*0.08,A.aH.j(q),A.K,u*0.05,j)
r=j*0.3
s=u*0.78
t=B.M()
t.r=A.aH.j(q).gp(0)
d.aF(new B.a5(r,s,r+j*0.4*(h/3),s+3),t)}else if(i>=0){D.MX(d,e,i,g,a0,a1)
p=C.iA[A.n.F(i,8)].e
if(p!==-2){if(p>=0)o=p
else o=a0==null?A.n.F(A.h.bb(g/10),14):a0
D.hNV(d,e,"ADS  \xb7  "+C.TF[A.n.F(o,14)].b)}}else{n=A.h.D((h-3)/0.5,0,1)
m=A.n.F(f,10)
l=C.aMi.h(0,m)
if(m===0)D.izJ(d,e,g)
else if(l==null)D.iM6(d,e,g)
else D.hyR(d,e,D.hXm(l),A.h.F(g,10),!1,a1)
D.hNV(d,e,"CH "+(m+1)+"  \xb7  "+C.U9[m].a)
if(n<1){$.U()
r=B.M()
r.r=A.c.j(0.6*(1-n)).gp(0)
d.aF(new B.a5(0,0,t,s),r)}}t=new B.aK($.U().r,A.ak,k,k,B.a([],x.v))
t.E(new B.b0(0,0))
t.E(new B.aq(j*0.45,0))
t.E(new B.aq(0,u*0.5))
t.E(new B.bA())
u=B.M()
u.r=A.c.j(0.04).gp(0)
d.ae(t,u)
w.restore()},
aTq(d,e,f,g,h,i,j,k){var w,v=null,u=D.akq(h),t=A.h.ba(g*2)
u=B.l(v,v,u,v,v,v,v,v,v,v,v,t/2,v,v,A.u,v,v,!0,v,j,v,v,v,v,v,v)
t=k==null
w=D.a4P(e,u,i,v,1,t?9999:k)
w.a6(d,f.a3(0,new B.m(i===A.K&&!t?(k-w.b.c)/2:0,0)))},
hNV(d,e,f){var w=e.b,v=e.a,u=v-w*0.34,t=w*0.04,s=w*0.03,r=B.bx(new B.a5(u,t,u+w*0.3,t+w*0.1),new B.aO(s,s))
$.U()
s=B.M()
s.r=A.v.j(0.55).gp(0)
d.aq(r,s)
D.aTq(d,"NGMY",new B.m(r.a+w*0.025,r.b+w*0.012),w*0.07,A.c,A.aU,1,null)
s=w*0.86
u=B.M()
u.r=A.v.j(0.6).gp(0)
d.aF(new B.a5(0,s,0+v,s+w*0.14),u)
D.aTq(d,f,new B.m(t,w*0.885),w*0.075,A.c,A.aU,0,v*0.74-t)},
aSt(d,e,f,g,h,i,j){var w=new D.fEd(e,h,i,j),v=w.$1(g),u=v.b.c,t=f.c-f.a
if(u>t&&u>0)v=w.$1(g*t/u)
w=f.gbE()
u=v.b
t=u.c
u=u.a.c
v.a6(d,w.aH(0,new B.m(t/2,u.gb5(u)/2)))},
izJ(d5,d6,d7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=null,c6=d6.a,c7=d6.b,c8=A.h.F(d7,14),c9=new D.fQN(c8),d0=new D.fQJ(),d1=0+c6,d2=0+c7,d3=$.U(),d4=B.M()
d4.san(C.ceg.aB(0,new B.a5(0,0,d1,d2)))
d5.aF(new B.a5(0,0,d1,d2),d4)
w=c6*0.34
v=new D.fQM(w,c7)
u=v.$2(0,0.5)
d4=c7*0.75
t=B.M()
t.san(new B.bX(A.z,0.5,A.w,c5,0,B.a([A.bO.j(0.55),A.L],x.O),c5,c5).aB(0,B.c0(u,d4)))
d5.P(u,d4,t)
s=new B.e8()
s.cW(11)
for(d4=d7*2,r=0;r<26;++r){t=s.ai()
q=s.ai()
p=s.ai()
o=new B.ar(A.V,A.S,A.X,A.Y,A.W)
o.r=A.c.j(0.35+0.4*Math.sin(d4+r)).gp(0)
d5.P(new B.m(t*c6,q*c7*0.45),0.6+p*1.1,o)}for(t=x.v,n=0;n<2;++n){q=B.a([],t)
m=new B.aK(d3.r,A.ak,c5,c5,q)
q.push(new B.b0(0,c7))
m.ac()
for(d3=n*2,p=n===0,l=0;l<=c6;l+=6){o=p?0.78:0.82
o=new B.aq(l,c7*o+Math.sin(l/(p?70:50)+d3)*c7*0.02)
q.push(o)
k=m.f
if(k!=null)o.aj(k)
m.ac()}d3=new B.aq(c6,c7)
q.push(d3)
q=m.f
if(q!=null)d3.aj(q)
m.ac()
d3=$.U()
q=new B.ar(A.V,A.S,A.X,A.Y,A.W)
q.r=(p?C.NS:C.bxq).gp(0)
d5.ae(m,q)}j=v.$2(0,0.81)
i=d0.$1(c9.$2(0.2,1.6))
h=d0.$1(c9.$2(2.4,2.6))
for(d3=d7*1.4,g=0;g<8;++g){t=C.aEP[g]
f=t.a
e=t.b
d=Math.sin(d3+f*7)*c7*0.006
q=v.$2(f,e)
p=q.a
q=q.b
t=c7*t.c
o=new B.ar(A.V,A.S,A.X,A.Y,A.W)
o.r=A.i_.gp(0)
d5.P(new B.m(p+d,q+0),t*h,o)
o=v.$2(f,e-0.015)
q=o.a
o=o.b
p=new B.ar(A.V,A.S,A.X,A.Y,A.W)
p.r=A.eu.gp(0)
d5.P(new B.m(q+d,o+0),t*0.82*h,p)}for(d3=c7*0.01,t=j.a,q=j.b,p=q+d3,o=c7*0.015,q+=o,k=c7*0.04,g=0;g<2;++g){a0=F.ht[g]*c7
D.MV(d5,j,new B.m(t+a0*0.04,p),new B.m(t+a0*0.12,q),k,d3,i)}t=c7*0.085
D.MV(d5,j,v.$2(0.02,0.7),v.$2(0,0.6),t,c7*0.055,i)
a1=d0.$1(c9.$2(1.8,1.6))
q=c7*0.05
p=c7*0.026
D.MV(d5,v.$2(0,0.6),v.$2(-0.1,0.55),v.$2(-0.34,0.44),q,p,a1)
D.MV(d5,v.$2(0,0.6),v.$2(0.1,0.55),v.$2(0.34,0.44),q,p,a1)
a2=d0.$1(c9.$2(3.2,1.3))
p=c7*0.024
a0=c7*0.018
D.MV(d5,v.$2(-0.34,0.44),v.$2(-0.17,0.33),v.$2(0,0.39),p,a0,a2)
D.MV(d5,v.$2(0.34,0.44),v.$2(0.17,0.33),v.$2(0,0.39),p,a0,a2)
a3=d0.$1(c9.$2(4.4,1.3))
a0=c7*0.02
p=c7*0.012
D.MV(d5,v.$2(0,0.39),v.$2(-0.1,0.3),v.$2(-0.17,0.2),a0,p,a3)
D.MV(d5,v.$2(0,0.39),v.$2(0.1,0.3),v.$2(0.17,0.2),a0,p,a3)
a0=c7*0.016
D.MV(d5,v.$2(-0.27,0.72),v.$2(-0.14,0.78),v.$2(0,0.7),a0,p,d0.$1(c9.$2(3.6,1)))
D.MV(d5,v.$2(0.27,0.72),v.$2(0.14,0.78),v.$2(0,0.7),a0,p,d0.$1(c9.$2(3.6,1)))
a4=new B.e8()
a4.cW(5)
for(a0=d7*1.6,a5=d5.c,a6=d7*1.3,a7=h*1.4,a8=c7*0.03,r=0;r<110;++r){a9=C.aEP[A.n.F(r,8)]
b0=a4.ai()*3.141592653589793*2
b1=Math.sqrt(a4.ai())*a9.c*0.95
b2=v.$2(a9.a+Math.cos(b0)*b1,a9.b+Math.sin(b0)*b1)
b3=Math.sin(a0+r)
b4=b2.a
b2=b2.b
J.bs(a5.save())
a5.translate(b4+b3*c7*0.006,b2+0)
a5.rotate((b0+Math.sin(a6+r)*0.2)*180/3.141592653589793,0,0)
b5=A.h.D(a7-A.n.F(r,10)*0.05,0,1)
b2=B.c1(A.J,o*b5,a8*b5)
$.U()
b3=new B.ar(A.V,A.S,A.X,A.Y,A.W)
b3.r=B.ap(A.bk,A.el,(Math.sin(d4+r)+1)/2).gp(0)
d5.c5(b2,b3)
a5.restore()}b6=new D.fQK(c9,d5,d7,c8)
o=c7*0.075
b6.$5(0,"Bibi",v.$2(-0.27,0.72),o,5)
b6.$5(1,"Babu",v.$2(0.27,0.72),o,5.6)
b6.$5(2,"Mama",v.$2(-0.34,0.44),t,6.4)
b6.$5(3,"Baba",v.$2(0.34,0.44),t,7)
b6.$5(4,"Dada",v.$2(-0.17,0.2),o,8)
b6.$5(5,"Kaka",v.$2(0.17,0.2),o,8.6)
b7=new D.fQL(c9,d7,d5)
b7.$3(v.$2(0,0.7),c7*0.028,5.9)
b7.$3(v.$2(0,0.39),c7*0.035,7.4)
if(c8>9.3)for(t=(c8-9.3)*0.4,r=0;r<7;++r){b8=A.h.F(t+r/7,1)
D.aTq(d5,"\u2665",v.$2(Math.sin(r*2.3+d4)*0.3,0.38-b8*0.3),c7*(0.04+0.02*A.n.F(r,3)),A.i0.j((1-b8)*0.85),A.aU,0,c5)}d4=c6*0.655+(1-d0.$1(c9.$2(1,0.9)))*c6*0.4
t=c7*0.1
a0=d4+c6*0.315
b9=new B.a5(d4,t,a0,t+c7*0.64)
a5=B.bx(b9,new B.aO(q,q))
$.U()
a6=B.M()
a6.r=C.j4.j(0.88).gp(0)
d5.aq(a5,a6)
a6=B.bx(b9,new B.aO(q,q))
a5=B.M()
a5.b=A.ae
a5.c=p
a5.r=F.f7.gp(0)
d5.aq(a6,a5)
c0=new D.fQO(b9,c7)
D.aSt(d5,"NGMY",c0.$2(0.13,0.06),c7*0.06,F.f7,!0,p)
D.aSt(d5,"Family",c0.$2(0.2,0.1),t,A.c,!0,0)
D.aSt(d5,"Tree",c0.$2(0.3,0.1),t,A.c,!0,0)
for(r=0;r<3;++r){c1=c9.$2(5.5+r*1.5,0.5)
if(c1<=0)continue
D.aSt(d5,"\u2665 "+C.chP[r],c0.$2(0.43+r*0.075,0.06).eQ(new B.m((1-c1)*30,0)),q,A.iL.j(c1),!1,0)}c2=c9.$2(11,0.5)
if(c2>0){c3=B.c1(new B.m(b9.gbE().a,c7*0.67),o,(a0-d4)*0.6*A.ej.aC(0,c2))
d4=B.bx(c3,new B.aO(k,k))
$.U()
t=B.M()
t.r=F.f7.gp(0)
d5.aq(d4,t)
if(c2>0.8)D.aSt(d5,"ngmy.org",c3.ct(-d3),q,C.j4,!0,0)}if(c8>11.6){d3=c7*0.82
D.aSt(d5,"Family is everything",new B.a5(0,d3,0+w*2,d3+q),q,A.c.j(A.h.D((c8-11.6)/0.5,0,1)),!0,0)}if(c8<0.4)c4=1-c8/0.4
else c4=c8>13.5?(c8-13.5)/0.5:0
if(c4>0){$.U()
d3=B.M()
d3.r=A.v.j(c4).gp(0)
d5.aF(new B.a5(0,0,d1,d2),d3)}},
hzb(d,e,f,g,h,i){return B.a6(d,!1).c8(B.vM(null,!1,!0,!0,new D.hkg(e,h,g,i,f),A.f2,null,A.q1,new D.hkh(),x.S))},
yH:function yH(d,e){this.a=d
this.b=e},
hbF:function hbF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fEd:function fEd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fQN:function fQN(d){this.a=d},
fQJ:function fQJ(){},
fQM:function fQM(d,e){this.a=d
this.b=e},
fQK:function fQK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fQL:function fQL(d,e,f){this.a=d
this.b=e
this.c=f},
fQO:function fQO(d,e){this.a=d
this.b=e},
hkg:function hkg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
hkh:function hkh(){},
YG:function YG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aIS:function aIS(d,e,f){var _=this
_.e=_.d=$
_.f=-1
_.r=!1
_.w=null
_.x=0
_.z=_.y=!1
_.Q=null
_.as=$
_.at=-99
_.ax=d
_.ch=_.ay=0
_.by$=e
_.ab$=f
_.c=_.a=null},
f1W:function f1W(d,e,f){this.a=d
this.b=e
this.c=f},
f1N:function f1N(d,e,f){this.a=d
this.b=e
this.c=f},
f1V:function f1V(d){this.a=d},
f1K:function f1K(d,e){this.a=d
this.b=e},
f1J:function f1J(d,e){this.a=d
this.b=e},
f1L:function f1L(d){this.a=d},
f1I:function f1I(d,e){this.a=d
this.b=e},
f1M:function f1M(d,e){this.a=d
this.b=e},
f21:function f21(d,e){this.a=d
this.b=e},
f20:function f20(d,e){this.a=d
this.b=e},
f2_:function f2_(d){this.a=d},
f1Z:function f1Z(d){this.a=d},
f22:function f22(d){this.a=d},
f1X:function f1X(d,e){this.a=d
this.b=e},
f1Y:function f1Y(d){this.a=d},
f1U:function f1U(){},
f1P:function f1P(d){this.a=d},
f1Q:function f1Q(d){this.a=d},
f1R:function f1R(d){this.a=d},
f1S:function f1S(d){this.a=d},
f1O:function f1O(d){this.a=d},
f1T:function f1T(d){this.a=d},
f1H:function f1H(d){this.a=d},
f1G:function f1G(d){this.a=d},
bAT:function bAT(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
aQV:function aQV(){},
SX(d,e,f,g,h,i,j,k,l,m){var w,v,u
if(g<1||e.length===0)return 0
w=new D.fQr(j,e,m,k,h,f,i,l)
v=w.$1(g)
u=v.b.c
if(u>l&&u>0)v=w.$1(g*l/u)
v.a6(d,new B.m(f.a-v.b.c*i,f.b))
w=v.b.a.c
return w.gb5(w)},
aS8(d,e,f,g,h,i,j,k,l){var w,v,u,t,s,r,q,p,o=h/2,n=f-o,m=f+o
o=i/2
w=g-o
v=g+o
u=l+j
o=new D.fBx()
t=x.g
s=o.$1(B.a([e.ho(n,l,w).a,e.ho(m,l,w).a,e.ho(m,u,w).a,e.ho(n,u,w).a],t))
$.U()
r=B.M()
r.r=B.ap(k,A.v,0.28).gp(0)
d.ae(s,r)
r=e.b
r===$&&B.d()
q=r<0?m:n
s=o.$1(B.a([e.ho(q,l,w).a,e.ho(q,l,v).a,e.ho(q,u,v).a,e.ho(q,u,w).a],t))
r=B.M()
r.r=B.ap(k,A.v,0.45).gp(0)
d.ae(s,r)
p=o.$1(B.a([e.ho(n,u,w).a,e.ho(m,u,w).a,e.ho(m,u,v).a,e.ho(n,u,v).a],t))
t=B.M()
o=B.ap(k,A.c,0.25)
o.toString
t.san(new B.a7(A.ax,A.aD,A.w,B.a([o,k],x.O),null,null).aB(0,B.ajp(p.glo().a.getBounds())))
d.ae(p,t)},
fCQ(d,e,f,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n=null,m=e.ho(f,a5,a0),l=m.a,k=e.ho(f,a5+a2,a0),j=k.a,i=a1*m.b,h=a1*k.b,g=e.c
g===$&&B.d()
w=Math.sin(g)*0.55+0.1
g=l.a
v=g-i
u=j.a
t=u-h
s=Math.min(v,t)
r=j.b
u+=h
g=Math.max(g+i,u)
q=l.b
p=new B.aK($.U().r,A.ak,n,n,B.a([],x.v))
p.E(new B.b0(t,r))
p.E(new B.aq(v,q))
v=i*2
p.E(new B.alw(B.c1(l,v*w,v),3.141592653589793,-3.141592653589793,!1))
p.E(new B.aq(u,r))
p.E(new B.bA())
u=B.M()
u.san(new B.a7(A.a5,A.a9,A.w,a3,M.TK,n).aB(0,new B.a5(s,r,g,q)))
d.ae(p,u)
g=h*2
o=B.c1(j,g*w,g)
g=B.M()
v=B.ap(a4,A.c,0.4)
v.toString
g.san(new B.bX(A.n2,0.5,A.w,n,0,B.a([v,a4],x.O),n,n).aB(0,o))
d.c5(o,g)},
fK6(d){var w,v,u,t,s=A.h.F(d,1)*7.48,r=[1.24,2.5,1.24,2.5]
for(w=0;w<4;++w){v=r[w]
if(s<=v){v=[C.fsv,C.fum,C.fsD,C.fsi][w].a
u=v[0]
t=v[1]
return new B.y(u+v[2]*s,t+v[3]*s)}s-=v}return C.fjh},
iM6(g1,g2,g3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7=null,f8=1e9,f9=g2.a,g0=g2.b
if(f9<=0||g0<=0)return
w=A.h.F(g3,10)
v=new B.a5(0,0,0+f9,0+g0)
u=g1.c
J.bs(u.save())
u.clipRect(B.hF(v),$.lf()[1],!0)
t=$.U()
s=B.M()
s.san(C.eTd.aB(0,v))
g1.aF(v,s)
r=g2.gdk()>=120
if(r){q=new B.e8()
q.cW(5)
for(s=g3*f9*0.01,p=g0*0.02,o=0;o<8;++o){n=A.h.F(q.ai()*f9+s,f9)
m=q.ai()
l=q.ai()
k=new B.ar(A.V,A.S,A.X,A.Y,A.W)
k.r=A.aH.j(0.07).gp(0)
k.y=new B.h5(A.G,p)
g1.P(new B.m(n,m*g0*0.5),g0*(0.02+l*0.04),k)}}j=new D.cZR(g2)
j.b=Math.sin(g3*0.32)*0.22
s=0.86+Math.sin(g3*0.21)*0.05
j.c=s
j.d=g0*1.8
j.e=new B.m(f9*0.5,g0*0.5)
i=A.cn.aC(0,A.h.D(A.h.D((w-1.6)/0.5,0,1),0,1))
h=w<2.2?-1:(w-2.2)/3.4
g=h>=0.5828877005347594
f=g?0.75+0.25*Math.abs(Math.sin(g3*9)):0
t=t.r
p=x.v
e=new B.aK(t,A.ak,f7,f7,B.a([],p))
n=x.g
m=x.H
l=B.B(B.a([j.ho(-1.85,-0.09000000000000001,-1.2).a,j.ho(1.85,-0.09000000000000001,-1.2).a,j.ho(1.85,-0.09000000000000001,1.1500000000000001).a,j.ho(-1.85,-0.09000000000000001,1.1500000000000001).a],n),m)
e.E(new B.zN(l,!0))
d=B.M()
d.r=A.v.j(0.55).gp(0)
if(r)d.y=new B.h5(A.G,g0*0.025)
g1.ae(e,d)
l=new B.aK(t,A.ak,f7,f7,B.a([],p))
k=B.B(B.a([j.ho(-1.75,-0.07,-1.05).a,j.ho(1.75,-0.07,-1.05).a,j.ho(1.75,0,-1.05).a,j.ho(-1.75,0,-1.05).a],n),m)
l.E(new B.zN(k,!0))
k=B.M()
k.r=C.bva.gp(0)
g1.ae(l,k)
a0=new B.aK(t,A.ak,f7,f7,B.a([],p))
t=B.B(B.a([j.ho(-1.75,0,-1.05).a,j.ho(1.75,0,-1.05).a,j.ho(1.75,0,1.05).a,j.ho(-1.75,0,1.05).a],n),m)
a0.E(new B.zN(t,!0))
t=B.M()
t.san(C.cfv.aB(0,B.ajp(a0.glo().a.getBounds())))
g1.ae(a0,t)
if(r){a1=B.M()
a1.r=A.bv.j(0.08).gp(0)
a1.c=1
for(a2=-1.75;a2<=1.76;a2+=0.25)g1.ag(j.ho(a2,0,-1.05).a,j.ho(a2,0,1.05).a,a1)
for(a3=-1.05;a3<=1.06;a3+=0.25)g1.ag(j.ho(-1.75,0,a3).a,j.ho(1.75,0,a3).a,a1)}for(t=[C.fk4,C.fhs,C.fds,C.ff6],n=t.length,a4=0;a4<n;++a4){m=t[a4]
a5=j.ho(m.a,0,m.b)
a6=a5.a
a7=a5.b
a8=Math.sin(s)*0.55+0.1
m=a7*0.12
m=B.c1(a6,m*a8,m)
$.U()
l=new B.ar(A.V,A.S,A.X,A.Y,A.W)
l.r=E.Hx.gp(0)
g1.c5(m,l)
l=a7*0.06
l=B.c1(a6,l*a8,l)
m=new B.ar(A.V,A.S,A.X,A.Y,A.W)
m.r=C.a_h.gp(0)
g1.c5(l,m)}t=$.U()
s=B.a([],p)
a9=new B.aK(t.r,A.ak,f7,f7,s)
for(o=0;o<=120;++o){b0=D.fK6(o/120)
a6=j.ho(b0.a,0.004,b0.b).a
t=a6.a
n=a6.b
if(o===0){t=new B.b0(t,n)
s.push(t)
n=a9.f
if(n!=null)t.aj(n)
a9.ac()}else{t=new B.aq(t,n)
s.push(t)
n=a9.f
if(n!=null)t.aj(n)
a9.ac()}}b1=j.ho(0,0,0).b
$.U()
t=B.M()
t.b=A.ae
t.c=b1*0.07
t.e=A.dR
t.r=C.bu_.gp(0)
g1.ae(a9,t)
t=B.M()
t.b=A.ae
t.c=b1*0.045
t.e=A.dR
t.san(C.awp.aB(0,v))
g1.ae(a9,t)
if(g){b2=B.M()
b2.b=A.ae
b2.c=b1*0.09
b2.r=A.hp.j(0.25+0.1*Math.sin(g3*6)).gp(0)
if(r)b2.y=new B.h5(A.G,b1*0.04)
g1.ae(a9,b2)}for(t=[C.f2u,C.f1x],s=t.length,a4=0;a4<s;++a4){n=t[a4]
b3=n.a
b4=n.b
for(n=b3-0.2,m=b4-0.17,l=b4+0.17,o=0;o<5;++o){b5=n+o*0.1
D.aS8(g1,j,b5,m,0.035,0.08,0.03,A.cG,0)
D.aS8(g1,j,b5,l,0.035,0.08,0.03,A.cG,0)}D.aS8(g1,j,b3,b4,0.55,0.3,0.08,A.cu,0)
b6=j.ho(b3,0.081,b4)
b7=b6.a
a7=b6.b
D.SX(g1,"NGMY",new B.m(b7.a,b7.b-a7*0.05),a7*0.08,A.c.j(0.75),0.5,f7,a7*0.01,f8,A.u)}D.aS8(g1,j,-0.55,0.62,0.34,0.2,0.08,A.aM,0)
b8=j.ho(-0.7,0.1,0.62).a
b9=(1-i)*0.75
c0=j.ho(-0.7+0.32*Math.cos(b9),0.1+0.32*Math.sin(b9),0.62).a
$.U()
t=B.M()
t.c=b1*0.04
t.d=A.bH
t.san(C.awu.aB(0,B.rq(b8,c0)))
g1.ag(b8,c0,t)
t=B.M()
t.r=A.aC.gp(0)
g1.P(b8,b1*0.025,t)
if(i>0.95&&w<2.6){t=A.h.D((w-2.1)/0.5,0,1)
s=B.M()
s.r=A.bO.j(0.8).gp(0)
g1.P(c0,b1*0.08*(1-t),s)}D.aS8(g1,j,0.55,0.62,0.46,0.12,0.1,C.bzd,0.02)
for(t=[C.f9Q,C.fd4,C.f3D,C.f0f],s=t.length,a4=0;a4<s;++a4){n=t[a4]
D.aS8(g1,j,0.41000000000000003+n.a*0.09,0.62,0.035,0.125,0.105,n.b,0.02)}D.fCQ(g1,j,-1.25,0,0.17,0.62,C.cFz,C.ajr,0)
c1=j.ho(-1.25,0.62,0)
a7=c1.b
D.fCQ(g1,j,-1.25,0,0.06,0.06,C.dgg,C.anb,0.62)
D.SX(g1,"9V",j.ho(-1.25,0.3,0).a.aH(0,new B.m(0,a7*0.06)),a7*0.11,A.bw,0.5,f7,0,f8,A.u)
D.SX(g1,"+",c1.a.aH(0,new B.m(a7*0.16,a7*0.18)),a7*0.12,A.ab,0.5,f7,0,f8,A.u)
D.fCQ(g1,j,0,-0.62,0.13,0.36,C.dwC,A.dW,0)
D.fCQ(g1,j,1.25,0,0.12,0.16,C.daW,A.d1,0)
c2=j.ho(1.25,0.36,0)
b2=c2.a
c3=c2.b*0.22
t=f>0
if(t){$.U()
c4=B.M()
s=c3*4
c4.san(new B.bX(A.z,0.5,A.w,f7,0,B.a([A.bO.j(0.65*f),A.as.j(0.18*f),A.L],x.O),W.TC,f7).aB(0,B.c0(b2,s)))
g1.P(b2,s,c4)}c5=B.c0(b2,c3)
s=$.U()
n=B.M()
m=x.O
n.san(new B.bX(A.Zj,0.5,A.w,f7,0,t?B.a([A.c,A.bO,A.as],m):B.a([A.c.j(0.5),A.bQ.j(0.35),A.aM.j(0.55)],m),f7,f7).aB(0,c5))
g1.c5(c5,n)
c6=B.M()
c6.b=A.ae
c6.c=Math.max(1,c3*0.06)
c6.r=(t?A.c:A.iK).gp(0)
p=B.a([],p)
c7=new B.aK(s.r,A.ak,f7,f7,p)
s=b2.a
n=c3*0.35
l=s-n
k=b2.b
c8=k+c3*0.3
c7.E(new B.b0(l,c8))
for(t=c3*0.12,c9=c3*0.14,d0=-c3,d1=d0*0.05,o=0;o<6;o=d2){d2=o+1
d3=(o&1)===0?d1:t
d3=new B.aq(l+c9*d2,k+d3)
p.push(d3)
d4=c7.f
if(d4!=null)d3.aj(d4)
c7.ac()}c7.E(new B.aq(s+n,c8))
g1.ae(c7,c6)
t=B.c1(b2.a3(0,new B.m(d0*0.35,d0*0.4)),c3*0.25,c3*0.45)
$.U()
s=B.M()
s.r=A.c.j(0.6).gp(0)
g1.c5(t,s)
t=h>=0
if(t){for(o=14;o>=0;--o){d5=h-o*0.008
if(d5<0)continue
d6=D.fK6(d5)
d7=j.ho(d6.a,0.06,d6.b)
d8=1-o/15
$.U()
s=new B.ar(A.V,A.S,A.X,A.Y,A.W)
s.r=A.hp.j(0.35*d8).gp(0)
g1.P(d7.a,d7.b*0.05*(0.4+0.6*d8),s)}d9=D.fK6(h)
e0=j.ho(d9.a,0.06,d9.b)
a6=e0.a
e1=e0.b*0.09
s=e1*3
$.U()
p=B.M()
p.san(new B.bX(A.z,0.5,A.w,f7,0,B.a([A.fE.j(0.7),A.aH.j(0.2),A.L],m),M.TK,f7).aB(0,B.c0(a6,s)))
g1.P(a6,s,p)
p=B.M()
p.san(new B.bX(A.z,0.5,A.w,f7,0,C.dsF,f7,f7).aB(0,B.c0(a6,e1)))
g1.P(a6,e1,p)
q=new B.e8()
q.cW(A.h.bb(g3*20))
for(s=a6.a,p=a6.b,n=e1*0.12,o=0;o<6;++o){d8=q.ai()*3.141592653589793*2
e2=e1*(1.2+q.ai()*1.6)
l=Math.cos(d8)
k=Math.sin(d8)
c8=Math.cos(d8)
c9=Math.sin(d8)
d0=new B.ar(A.V,A.S,A.X,A.Y,A.W)
d0.c=Math.max(1,n)
d0.d=A.bH
d0.r=A.c.j(0.8).gp(0)
g1.ag(new B.m(s+l*e1,p+k*e1),new B.m(s+c8*e2,p+c9*e2),d0)}}if(g2.gdk()<90){u.restore()
return}e3=Math.min(g0,f9*0.6)
if(w<1.9){d8=A.h.D((w-0.2)/0.5,0,1)*(1-A.h.D((w-1.5)/0.4,0,1))
s=f9/2
D.SX(g1,"NGMY ELECTRONICS LAB PRESENTS",new B.m(s,g0*0.08),e3*0.035,A.hp.j(d8),0.5,f7,e3*0.006,f8,A.u)
J.bs(u.save())
u.translate(0,(1-A.cn.aC(0,A.h.D(A.h.D((w-0.4)/0.6,0,1),0,1)))*e3*0.05)
D.SX(g1,"Spark Adventure",new B.m(s,g0*0.13),e3*0.1,A.c.j(d8),0.5,B.a([A.c,A.hp],m),0,f9*0.9,A.u)
u.restore()}if(w>=1.6&&w<2.6){e4="The switch closes"
e5=1}else{e5=2
if(t&&!g){e6=D.fK6(h)
e7=e6.a
if(e6.b>0.61&&e7>0.1)e4="The resistor slows the current"
else if(e7>1.24){e4="Almost at the bulb"
e5=3}else e4="Current flows from the battery"}else if(g&&w<7.6){e4="The bulb lights up!"
e5=4}else{e4=f7
e5=0}}if(e4!=null){b7=D.a4P(e4,B.l(f7,f7,A.c,f7,f7,f7,f7,f7,"Roboto",f7,f7,A.h.ba(e3*0.045*2)/2,f7,f7,A.C,f7,f7,!0,f7,f7,f7,f7,f7,f7,f7,f7),A.aU,f7,1,1/0)
e8=e3*0.025
e9=e3*0.06
t=f9*0.05
s=g0*0.66
p=b7.b
n=p.c
p=p.a.c
l=e3*0.04
f0=B.bx(new B.a5(t,s,t+(e9+e8*3+n),s+(p.gb5(p)+e8*1.4)),new B.aO(l,l))
l=B.M()
l.r=A.v.j(0.6).gp(0)
g1.aq(f0,l)
l=B.M()
l.b=A.ae
l.c=1
l.r=A.aH.j(0.6).gp(0)
g1.aq(f0,l)
l=f0.a
p=e9/2
f1=new B.m(l+e8+p,f0.gbE().b)
s=B.M()
s.r=A.aH.gp(0)
g1.P(f1,p,s)
D.SX(g1,""+e5,f1.aH(0,new B.m(0,e9*0.38)),e9*0.6,A.bA,0.5,f7,0,f8,A.u)
s=f0.gbE()
p=b7.b.a.c
b7.a6(g1,new B.m(l+e8*2+e9,s.b-p.gb5(p)/2))}if(w>=7.6){a7=A.h.D((w-7.6)/0.4,0,1)
t=B.M()
t.r=A.v.j(0.55*a7).gp(0)
g1.aF(v,t)
f2=A.ej.aC(0,A.h.D((w-7.7)/0.5,0,1))
f3=g0*0.3
J.bs(u.save())
t=f9/2
u.translate(t,f3)
g1.bU(0,0.75+0.25*f2)
u.translate(-f9/2,-f3)
s=e3*0.1
D.SX(g1,"Build it yourself",new B.m(t,f3-e3*0.06),s,A.c.j(a7),0.5,B.a([A.c,A.hp],m),0,f9*0.9,A.u)
u.restore()
m=e3*0.05
D.SX(g1,"NGMY Electronics Lab",new B.m(t,f3+e3*0.08),m,A.ab.j(0.85*a7),0.5,f7,0,f8,A.C)
f4=A.ej.aC(0,A.h.D((w-8.1)/0.4,0,1))
if(f4>0){f5=B.bx(B.c1(new B.m(t,f3+e3*0.24),s,Math.max(f9*0.3,e3*0.55)*f4),new B.aO(m,m))
s=B.M()
p=f5.a
n=f5.c
s.san(C.ceS.aB(0,new B.a5(p,f5.b,n,f5.d)))
g1.aq(f5,s)
if(f4>0.7)D.SX(g1,"Open the Electronics Lab",new B.m(t,f5.gbE().b-e3*0.03),e3*0.045,A.c,0.5,f7,0,(n-p)*0.85,A.u)}}if(w<0.3)f6=1-w/0.3
else f6=w>9.7?(w-9.7)/0.3:0
if(f6>0){t=B.M()
t.r=A.v.j(A.h.D(f6,0,1)).gp(0)
g1.aF(v,t)}u.restore()},
fQr:function fQr(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cZR:function cZR(d){var _=this
_.a=d
_.e=_.d=_.c=_.b=$},
fBx:function fBx(){},
hlh(d){var w
switch(d){case"lgtv":w="lg"
break
case"sonytv":w="sony"
break
case"appletv":w="apple"
break
case"bangtv":w="bo"
break
default:w="samsung"
break}return w},
iOH(d){var w
switch(D.hlh(d)){case"lg":w=A.hM
break
case"sony":w=A.d1
break
case"apple":w=A.bP
break
case"bo":w=C.wX
break
default:w=A.aH
break}return w},
avI:function avI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bqF:function bqF(){this.d=0
this.c=this.a=null},
f1E:function f1E(d,e){this.a=d
this.b=e},
f1F:function f1F(d,e){this.a=d
this.b=e},
f1B:function f1B(){},
f1A:function f1A(d){this.a=d},
f1C:function f1C(d){this.a=d},
f1D:function f1D(d){this.a=d},
f1y:function f1y(d){this.a=d},
f1z:function f1z(d,e){this.a=d
this.b=e},
b7l:function b7l(d,e,f){this.c=d
this.d=e
this.a=f},
bf_:function bf_(d){this.a=d},
hS5(d){var w,v,u,t,s={}
$.SS.push(d)
if($.hv6)return
v=s.a=null
try{v=$.eP
v.toString
v=s.a=v}catch(u){for(v=$.SS.length,t=0;t<$.SS.length;$.SS.length===v||(0,B.I)($.SS),++t){w=$.SS[t]
w.t()}A.d.a7($.SS)
return}$.hv6=!0
v.ry$.push(new D.fNx(s))},
hVF(d,e,f,g,h){var w,v,u,t,s,r,q,p=f.a
if(p<=0||f.b<=0)return
if($.hxS){w=d.c
J.bs(w.save())
w.clipRect(B.hF(new B.a5(0,0,0+p,0+f.b)),$.lf()[1],!0)
h.$1(d)
w.restore()
return}v=A.h.bb(g*15)
u=$.aTg.U(0,e)
w=u==null
if(w||u.a!==v){$.U()
t=new B.pJ(new B.pj())
s=B.ww(t,null)
s.c.clipRect(B.hF(new B.a5(0,0,0+p,0+f.b)),$.lf()[1],!0)
h.$1(s)
r=w?null:u.b
if(r!=null)D.hS5(r)
u=new D.bxy(v,t.nI())}$.aTg.n(0,e,u)
for(w=B.a3($.aTg).k("cx<1>");$.aTg.a>24;){q=new B.cx($.aTg,w).gad(0)
if(!q.A())B.bj(B.fe())
D.hS5($.aTg.U(0,q.gO(0)).b)}w=d.c
J.bs(w.save())
w.clipRect(B.hF(new B.a5(0,0,0+p,0+f.b)),$.lf()[1],!0)
d.xS(u.b)
w.restore()},
bxy:function bxy(d,e){this.a=d
this.b=e},
fNx:function fNx(d){this.a=d},
fNw:function fNw(){},
i8d(d,e,f){var w=d.BYTES_PER_ELEMENT,v=(B.kB(e,f,A.n.ed(d.byteLength,w),null,null)-e)*w
if(A.n.F(v,4)!==0)throw B.Y(B.dN(y.a,null))
return J.a5D(A.ik.gaT(d),d.byteOffset+e*w,A.n.ao(v,4))},
i78(d,e,f){var w=d.BYTES_PER_ELEMENT,v=(B.kB(e,f,A.n.ed(d.byteLength,w),null,null)-e)*w
if(A.n.F(v,4)!==0)throw B.Y(B.dN(y.a,null))
return J.aVW(A.pn.gaT(d),d.byteOffset+e*w,A.n.ao(v,4))},
hUV(){var w,v=null,u=$.U().r,t=x.v,s=new B.aK(u,A.ak,v,v,B.a([],t))
s.E(new B.b0(0.5,0.33))
s.E(new B.i8(0.42,0.33,0.33,0.27,0.22,0.27))
s.E(new B.i8(0.08,0.27,-0.03,0.4,-0.03,0.58))
s.E(new B.i8(-0.03,0.78,0.09,0.98,0.19,1.06))
s.E(new B.i8(0.26,1.11,0.33,1.11,0.39,1.08))
s.E(new B.i8(0.45,1.05,0.55,1.05,0.61,1.08))
s.E(new B.i8(0.67,1.11,0.74,1.11,0.81,1.05))
s.E(new B.i8(0.88,0.98,0.95,0.88,0.99,0.79))
s.E(new B.i8(0.86,0.74,0.79,0.62,0.8,0.51))
s.E(new B.i8(0.81,0.42,0.86,0.36,0.92,0.33))
s.E(new B.i8(0.85,0.28,0.77,0.26,0.7,0.26))
s.E(new B.i8(0.61,0.26,0.56,0.33,0.5,0.33))
s.E(new B.bA())
w=new B.aK(u,A.ak,v,v,B.a([],t))
w.E(new B.b0(0.49,0.25))
w.E(new B.i8(0.48,0.14,0.56,0.03,0.7,0))
w.E(new B.i8(0.71,0.12,0.62,0.23,0.49,0.25))
w.E(new B.bA())
t=new B.aK(u,A.ak,v,v,B.a([],t))
t.Ms(0,s,A.J)
t.Ms(0,w,A.J)
return t},
hXm(d){return C.dul[A.n.D(d,0,7)]},
akq(d){return d.j(A.h.ba(d.a*16)/16)},
a4P(d,e,f,g,h,i){var w,v,u=null,t=isFinite(i),s=new B.a2Q([d,e,h,g,f,t?A.h.ba(i*2)/2:-1]),r=$.aiq.U(0,s)
if(r!=null){$.aiq.n(0,s,r)
return r}w=B.h2(g,A.cK,u,h,u,B.cX(u,u,u,u,u,u,u,u,u,e,d),f,A.cb,u,A.e7,A.cc)
w.nO(t?A.h.ba(i*2)/2:1/0)
$.aiq.n(0,s,w)
for(t=B.a3($.aiq).k("cx<1>");$.aiq.a>800;){v=new B.cx($.aiq,t).gad(0)
if(!v.A())B.bj(B.fe())
$.aiq.U(0,v.gO(0)).t()}return w}},C,N,F,V,W
J=c[1]
B=c[0]
A=c[2]
O=c[296]
L=c[127]
G=c[46]
E=c[175]
M=c[268]
P=c[274]
I=c[148]
Q=c[109]
R=c[233]
S=c[138]
H=c[45]
T=c[172]
U=c[157]
K=c[185]
D=a.updateHolder(c[33],D)
C=c[134]
N=c[49]
F=c[132]
V=c[120]
W=c[269]
D.bV5.prototype={
bFE(d){var w=this,v=w.a
if(v!=null){v=B.bdj(w,v,"Vertices",new D.bV6(),x.J)
w.b!==$&&B.aV()
w.b=v}else{w.b!==$&&B.aV()
w.b=null}},
gMW(){if(this.c)throw B.Y(B.be("Attempted to use a disposed Vertices."))
return this.a},
t(){if(this.c)return
var w=this.b
w===$&&B.d()
if(w!=null)w.t()
this.c=!0}}
D.cJH.prototype={
a9(){return"VertexMode."+this.b}}
D.ar_.prototype={
a9(){return"NgmyAdHero."+this.b}}
D.i9.prototype={}
D.ta.prototype={}
D.b1V.prototype={}
D.JB.prototype={
C(d){var w,v,u,t,s=null,r=B.aH(d,A.c1,x.w).w,q=B.o(24),p=this.c,o=p.e,n=B.K(o.j(0.45),A.r,1),m=B.a([new B.ac(0,A.G,o.j(0.25),A.J,30)],x.V),l=p.d,k=B.a([l,o],x.O),j=A.c.j(0.22),i=B.o(14),h=x.p
k=B.a([B.q(s,B.A(B.a([B.q(s,B.V(p.c,A.c,s,s,s,28),A.f,s,s,new B.p(j,s,s,i,s,s,A.m),s,48,s,s,s,s,s,48),A.bd,B.E(B.w(B.a([B.c(p.b,s,s,s,s,s,s,A.dv,s,s,s),A.bs,B.c(p.f+" "+p.r,s,s,s,s,s,s,B.l(s,s,A.c.j(0.85),s,s,s,s,s,s,s,s,12.5,s,s,A.O,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],h),A.B,s,A.e,A.i,0,A.p),1)],h),A.l,s,A.e,A.i,0,s,s),A.f,s,s,new B.p(s,s,s,s,s,new B.a7(A.ax,A.aD,A.w,k,s,s),A.m),s,s,s,s,A.PS,s,s,s),new B.C(K.aps,B.c(p.w,s,s,s,s,s,s,C.h_J,s,s,s),s)],h)
for(j=p.x,w=0;w<3;++w){v=j[w]
i=B.ap(l,A.v,0.4)
i.toString
k.push(new B.C(C.bKj,new B.c_(A.aJ,A.e,A.i,A.l,s,A.p,s,0,B.a([B.q(s,B.V(A.h4,i,s,s,s,14),A.f,s,s,new B.p(o,s,s,s,s,s,A.a6),s,20,s,s,s,s,s,20),A.ar,new B.bu(1,A.b9,B.c(v,s,s,s,s,s,s,A.Xy,s,s,s),s)],h),s),s))}j=o.j(0.12)
i=B.o(14)
u=B.K(o.j(0.4),A.r,1)
t=B.ap(o,A.c,0.2)
t.toString
k.push(B.q(s,B.A(B.a([B.V(A.mI,t,s,s,s,20),A.aa,B.E(B.w(B.a([C.hmB,A.bs,B.c(p.cx,s,s,s,s,s,s,A.l0,s,s,s)],h),A.B,s,A.e,A.i,0,A.p),1)],h),A.l,s,A.e,A.i,0,s,s),A.f,s,s,new B.p(j,s,u,i,s,s,A.m),s,s,C.hRR,C.bJW,A.bg,s,s,s))
i=B.E(B.eo(C.c2Q,C.hSD,C.hq4,this.d,B.dk(s,s,s,s,s,s,s,s,s,A.c,s,s,A.kQ,s,new B.ba(B.o(14),A.a1),K.agJ,s,s,s,s)),1)
l=B.ap(l,A.v,0.5)
l.toString
k.push(new B.C(A.xi,B.A(B.a([i,A.ar,B.E(B.bI(A.aej,C.hQT,new D.c7U(d),B.bp(o,s,s,s,l,s,A.kQ,s,new B.ba(B.o(14),A.a1),s,s,s)),1)],h),A.l,s,A.e,A.i,0,s,s),s))
return B.bn(!0,B.at(new B.cO(new B.aZ(0,520,0,r.a.b*0.9),B.q(s,B.cb(B.w(k,A.al,s,A.e,A.P,0,A.p),A.t,s,A.y,s,s,s,s,s,A.ah),A.ap,s,s,new B.p(A.a_B,s,n,q,m,s,A.m),s,s,C.hRr,A.tR,s,s,s,s),s),1,s,s),!0,!1,A.ag,!0,!1)}}
D.wT.prototype={}
D.yH.prototype={}
D.YG.prototype={
R(){return new D.aIS(K.Bm,null,null)}}
D.aIS.prototype={
gRN(){var w,v=this,u=v.d
if(u===$){w=B.br(null,A.p2,null,1,null,v)
w.cv(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
gyY(){var w=this.e
return w===$?this.e=this.a.e:w},
gaUk(){var w=this.as
if(w===$)w=this.as=this.a.f?3:0
return w},
gC8(){var w=this.gRN().y
w=w==null?null:A.n.ao(w.a,1000)
return(w==null?0:w)/1000},
gazz(){var w=this.f
return w>=0&&C.iA[w].e===-1},
ahD(){var w,v,u=this
if(u.r)return null
w=u.f
if(w>=0){v=C.iA[w].e
if(v===-2)return null
if(v===-1)return A.n.F(u.ay+A.h.bb(Math.max(0,u.gC8()-u.ch)/10),14)
return v}v=C.aMi.h(0,A.n.F(u.gyY(),10))
return v==null?null:D.hXm(v)},
cgR(d,e){if(e.a<=0||e.b<=0)return
this.l(new D.f1W(this,d,e))
H.dI(660,"",90,0,0.25,"tri")},
cgN(d){this.l(new D.f1N(this,d,14))
H.dI(900,"",40,0,0.25,"noise")},
cgP(){this.l(new D.f1V(this))
this.Yv()},
ahF(){return this.c8N()},
c8N(){var w=0,v=B.j(x.o),u,t=this,s,r,q
var $async$ahF=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:r={}
q=t.ahD()
if(q==null){w=1
break}s=t.Q
if(s!=null)s.a2(0)
t.l(t.gbeH())
r.a=!1
s=t.c
s.toString
w=3
return B.b(B.bW(A.L,null,new D.f1K(r,q),s,!0,!0,!0,null,!1,!1,x.o),$async$ahF)
case 3:if(t.c==null){w=1
break}if(r.a)t.cgP()
else t.Yv()
case 1:return B.h(u,v)}})
return B.i($async$ahF,v)},
Yv(){var w=this,v=w.Q
if(v!=null)v.a2(0)
w.Q=B.cE(B.dx(0,0,0,0,0,w.gaUk()>0&&w.gC8()<3.2?13:10),w.gcda())},
cdb(){var w=this
if(w.c==null)return
if(w.f<0&&!w.r){w.l(new D.f1L(w))
H.dI(900,"",40,0,0.2,"noise")}w.Yv()},
Y(){var w=this
w.a5()
w.w=B.cE(w.a.r,w.gb4v())
w.Yv()
H.dI(520,"",80,0,0.25,"tri")},
cgK(){var w=this.c
if(w!=null&&B.a6(w,!1).qp()){w=this.c
w.toString
B.a6(w,!1).N(this.gyY())}},
CE(){var w=this.w
if(w!=null)w.a2(0)
this.w=null},
ahE(d){this.l(new D.f1I(this,d))
H.dI(900,"",40,0,0.3,"noise")},
b4x(d){this.l(new D.f1M(this,d))
H.dI(700,"",60,0,0.3,"tri")},
t(){var w,v=this
if(v.y){G.Dr(E.LM)
G.bIW()}w=v.w
if(w!=null)w.a2(0)
w=v.Q
if(w!=null)w.a2(0)
v.gRN().t()
v.bE8()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.y,i=!j||!l.z
j=j?B.aH(d,A.dM,x.w).w.r.b+26:10
w=l.cgQ(A.cE,"Back to the board",l.gb4v())
v=l.y
u=v?S.II:A.xw
v=v?"Leave full screen":"Full screen"
v=l.b4y(u,v,l.gcgS(),C.hSu)
u=B.o(20)
t=l.f
s=l.a
r=x.p
q=new B.C(new B.Q(10,j,10,0),B.A(B.a([w,A.aa,v,A.aa,B.E(new B.bK(A.a9,k,k,B.q(k,B.c(t>=0?s.c+" \xb7 "+C.iA[t].a:s.c+" \xb7 CH "+(l.gyY()+1),k,1,A.a2,k,k,k,U.yf,k,k,k),A.f,k,k,new B.p(A.bc,k,k,u,k,k,A.m),k,k,k,k,A.lF,k,k,k),k),1)],r),A.l,k,A.e,A.i,0,k,k),k)
p=new B.ax(l.gb4w(),6,A.r,-1)
if(l.y)j=A.ahs
else{j=B.o(10)
j=new B.p(k,k,new B.bE(p,p,new B.ax(l.gb4w(),16,A.r,-1),p),j,B.a([new B.ac(0,A.G,D.iOH(l.a.d).j(0.25),A.J,40)],x.V),k,A.m)}j=B.a([B.q(k,B.bv(B.o(l.y?0:4),B.cg(new D.f21(l,i)),A.ap),A.f,k,k,j,k,k,C.hSo,k,k,k,k,k)],r)
if(!l.y)j.push(B.ao(0,new B.dh(!0,B.at(new D.b7l(l.a.d,9.92,k),k,k,k),k),16,k,0,0,k,k))
o=B.at(new B.fD(1.7777777777777777,new B.am(A.a0,k,A.b7,A.t,j,k),k),k,k,k)
j=l.y
w=!j
v=j?l.gb4z():k
if(j){j=i?1:0
r=new B.am(A.a0,k,A.b7,A.t,B.a([o,B.ao(k,B.xV(new B.dh(!i,q,k),A.b0,A.ig,j),k,k,0,0,0,k)],r),k)
j=r}else{j=l.cgO()
u=B.E(new B.C(A.fF,o,k),1)
t=A.v.j(0.65)
s=B.o(18)
n=l.f
n=B.c(n>=0?C.iA[n].a:C.U9[l.gyY()].a,k,k,k,k,k,k,A.hm,A.K,k,k)
m=l.f
j=B.w(B.a([q,A.aj,j,A.N,u,B.q(k,B.w(B.a([n,B.c(m>=0?C.iA[m].c:C.U9[l.gyY()].b,k,k,k,k,k,k,A.adO,A.K,k,k)],r),A.l,k,A.e,A.P,0,A.p),A.f,k,k,new B.p(t,k,k,s,k,k,A.m),k,k,C.hS4,A.Dn,A.bS,k,k,k)],r),A.l,k,A.e,A.i,0,A.p)}return B.c6(k,A.v,B.bn(w,B.aA(A.c0,j,A.y,!1,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new D.f22(l),k,k,k,k,k,k,!1,A.a4),w,!1,A.ag,w,w),k,!1,!1,k,k)},
cgT(){var w=!this.y
this.l(new D.f1X(this,w))
if(w){G.Dr(E.ade)
G.hxn(!0)}else{G.Dr(E.LM)
G.bIW()}},
cgU(){var w,v=this
B.jL()
v.l(new D.f1Y(v))
w=v.c.M(x.q).f
w.Nw()
if(v.z)w.T(C.aY7)},
cgO(){var w=this,v=null,u=new D.f1U(),t=A.v.j(0.72),s=B.o(22),r=B.K(A.aH.j(0.5),A.r,1)
return B.q(v,B.A(B.a([u.$3(A.xB,"CH \u2212",new D.f1P(w)),u.$3(A.ii,"CH +",new D.f1Q(w)),u.$5$color$on(A.IO,"TV",new D.f1R(w),A.aH,w.f<0),u.$5$color$on(A.A6,"APPS",new D.f1S(w),A.bj,w.r),u.$5$color$on(A.Ab,"ADS",new D.f1T(w),A.c8,w.f===0)],x.p),A.l,v,A.e,A.P,0,v,v),A.f,v,v,new B.p(t,v,r,s,v,v,A.m),v,v,v,v,A.Id,v,v,v)},
bJO(){return new D.avI(this.a.d,this.gcgM(),new D.f1H(this),null)},
gb4w(){switch(D.hlh(this.a.d)){case"apple":var w=A.d1
break
case"bo":w=C.Cz
break
case"sony":w=C.bkp
break
case"lg":w=A.eF
break
default:w=A.cu
break}return w},
b4y(d,e,f,g){var w=null,v=B.nw(w,A.bc,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aI(w,w,w,w,B.V(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
cgQ(d,e,f){return this.b4y(d,e,f,null)}}
D.bAT.prototype={
a6(d,e){var w=this
return D.hbE(d,e,w.b,w.d,w.e,w.c,w.r,w.f)},
aE(d){return!0}}
D.aQV.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
D.cZR.prototype={
ho(d,e,f){var w,v,u,t,s,r,q=this,p=q.b
p===$&&B.d()
w=Math.cos(p)
v=Math.sin(p)
u=d*v+f*w
p=q.c
p===$&&B.d()
t=Math.cos(p)
s=Math.sin(p)
p=q.d
p===$&&B.d()
r=p/(6+u*t-e*s)
p=q.e
p===$&&B.d()
return new B.y(new B.m(p.a+(d*w-f*v)*r,p.b-(e*t+u*s)*r+q.a.b*0.03),r)},
ga_(d){return this.a}}
D.avI.prototype={
R(){return new D.bqF()},
a8O(d,e){return this.d.$1(e)}}
D.bqF.prototype={
b4A(d){this.l(new D.f1E(this,d))
this.a.a8O(0,d)},
C(d){var w,v=this
switch(D.hlh(v.a.c)){case"lg":w=v.c93()
break
case"sony":w=v.cHn()
break
case"apple":w=v.cgV()
break
case"bo":w=v.bKM()
break
default:w=v.cBp()
break}return w},
gahG(){var w=new B.W(Date.now(),0,!1)
return A.a.b0(A.n.v(B.d_(w)),2,"0")+":"+A.a.b0(A.n.v(B.fA(w)),2,"0")},
aBJ(d,e,f,g,h,i,j){var w,v,u=null,t=C.iA[d],s=this.d===d,r=t.d,q=B.ap(r,A.v,0.55)
q.toString
q=B.a([r,q],x.O)
r=B.o(h)
if(s)w=i
else w=A.L
w=B.K(w,A.r,s?2.5:0)
v=B.a([B.c(t.b,u,u,u,u,u,u,B.l(u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],x.p)
if(g)v.push(new B.C(A.rm,B.c(t.a,u,1,A.a2,u,u,u,A.XH,u,u,u),u))
return B.aA(u,B.q(u,B.w(v,A.l,u,A.ba,A.i,0,A.p),A.f,u,u,new B.p(u,u,w,r,u,new B.a7(A.ax,A.aD,A.w,q,u,u),A.m),u,f,u,u,u,u,u,j),A.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.f1F(this,d),u,u,u,u,u,u,!1,A.a4)},
b4B(d,e,f,g,h,i){return this.aBJ(d,e,f,!1,g,h,i)},
cBp(){var w,v,u,t,s,r,q=this,p=null,o=q.a.e,n=x.p,m=B.A(B.a([C.hc4,A.aa,C.h3I,A.aW,C.c6B,A.aa,C.c24,A.aa,B.c(q.gahG(),p,p,p,p,p,p,C.b_s,p,p,p)],n),A.l,p,A.e,A.i,0,p,p),l=C.iA[q.d],k=B.c(l.a,p,p,p,p,p,p,A.l0,p,p,p)
l=B.c(l.c,p,1,A.a2,p,p,p,C.fVH,p,p,p)
w=A.c.j(0.08)
v=B.a([],n)
for(u=0;u<2;++u){t=new B.aO(8,8)
v.push(B.q(p,B.V(C.cBS[u],A.ab,p,p,p,17),A.f,p,p,new B.p(A.bz,p,p,new B.bc(t,t,t,t),p,p,A.m),p,34,p,A.PA,p,p,p,34))}t=B.a([],n)
for(s=0;s<8;++s){r=q.d===s?1.12:1
t.push(new B.C(A.PA,new B.zO(q.aBJ(s,14,44,!0,8,A.aH,52),r,A.b0,A.hf,p,p),p))}v.push(B.E(B.cb(B.A(t,A.l,p,A.e,A.i,0,p,p),A.t,p,A.y,p,p,p,p,p,A.aJ),1))
return B.aA(p,B.q(p,B.w(B.a([m,A.aW,new B.bK(A.a5,p,p,k,p),new B.bK(A.a5,p,p,l,p),A.aj,B.q(p,B.A(v,A.l,p,A.e,A.i,0,p,p),A.f,p,p,new B.p(w,p,p,A.Zw,p,p,A.m),p,p,p,p,Q.Q_,p,p,p)],n),A.l,p,A.e,A.i,0,A.p),A.f,p,p,C.bbY,p,p,p,p,E.aom,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,o,p,p,p,p,p,p,!1,A.a4)},
c93(){var w=null,v=this.a.e,u=x.p
return B.aA(w,B.q(w,B.w(B.a([B.A(B.a([B.q(w,C.hil,A.f,w,w,new B.p(A.hM,w,w,B.o(10),w,w,A.m),w,w,w,w,A.np,w,w,w),A.b5,C.haX,A.aW,B.c(this.gahG(),w,w,w,w,w,w,A.FR,w,w,w)],u),A.l,w,A.e,A.i,0,w,w),A.aW,new B.a4(w,62,B.i0(A.t,w,new D.f1A(this),8,w,w,A.aJ,new D.f1B(),!1),w)],u),A.B,w,A.e,A.i,0,A.p),A.f,w,w,C.bc8,w,w,w,w,O.PG,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a4)},
cHn(){var w,v,u,t,s=this,r=null,q=C.iA[s.d],p=s.a.e,o=x.p,n=B.a([B.q(r,C.fxY,A.f,r,r,new B.p(A.dA,r,r,B.o(12),r,r,A.m),r,r,r,r,A.zP,r,r,r),A.aa],o)
for(w=0;w<3;++w){v=C.dAo[w]
u=v==="Apps"?A.c:A.aE
n.push(new B.C(A.i5,B.c(v,r,r,r,r,r,r,new B.G(!0,u,r,r,r,r,9.5,A.O,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),r))}n.push(A.aW)
n.push(B.c(s.gahG(),r,r,r,r,r,r,C.fV2,r,r,r))
n=B.A(n,A.l,r,A.e,A.i,0,r,r)
u=q.d
t=B.ap(u,A.v,0.7)
t.toString
t=B.a([u,t],x.O)
u=B.o(10)
return B.aA(r,B.q(r,B.w(B.a([n,A.fV,B.E(B.A(B.a([B.E(B.q(r,B.w(B.a([B.c(q.b,r,r,r,r,r,r,A.pC,r,r,r),B.c(q.a,r,r,r,r,r,r,A.oB,r,r,r),B.c(q.c,r,2,A.a2,r,r,r,C.h0X,r,r,r),A.cR,B.aA(r,B.q(r,C.h7A,A.f,r,r,new B.p(A.c,r,r,B.o(10),r,r,A.m),r,r,r,r,A.zP,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new D.f1C(s),r,r,r,r,r,r,!1,A.a4)],o),A.B,r,A.mP,A.i,0,A.p),A.f,r,r,new B.p(r,r,r,u,r,new B.a7(A.a5,A.a9,A.w,t,r,r),A.m),r,r,r,r,A.ct,r,r,r),5),A.aa,B.E(B.iq(!0,r,r,A.y,C.fFa,new D.f1D(s),8,A.ag,r,A.ah,!1),6)],o),A.l,r,A.e,A.i,0,r,r),1)],o),A.B,r,A.e,A.i,0,A.p),A.f,C.bxu,r,r,r,r,r,r,A.h1,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,r,r,r,r,!1,A.a4)},
cgV(){var w,v,u,t,s=this,r=null,q=s.a.e,p=x.p,o=B.A(B.a([C.c7d,A.px,C.hoL,A.aW,B.c(s.gahG(),r,r,r,r,r,r,A.FT,r,r,r)],p),A.l,r,A.e,A.i,0,r,r),n=B.a([],p)
for(w=0;w<8;++w){v=s.d===w
u=v?6:0
t=v?C.dGY:A.Uj
v=v?1.18:1
n.push(new B.C(A.fe,B.cY(r,new B.zO(s.b4B(w,20,44,12,A.c,44),v,A.b0,A.eM,r,r),r,r,A.b0,new B.p(r,r,r,r,t,r,A.m),A.eM,r,r,r,new B.Q(0,0,0,u),r,r,r,r),r))}return B.aA(r,B.q(r,B.w(B.a([o,A.aW,new B.a4(r,68,B.cb(B.A(n,A.ds,r,A.e,A.i,0,r,r),A.t,r,A.y,r,r,r,r,r,A.aJ),r),A.at,B.c(C.iA[s.d].a,r,r,r,r,r,r,A.pD,r,r,r)],p),A.l,r,A.e,A.i,0,A.p),A.f,r,r,C.bc_,r,r,r,r,C.aon,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a4)},
bKM(){var w,v,u,t,s,r,q=this,p=null,o=q.a.e,n=C.iA[q.d],m=x.p
n=B.E(B.w(B.a([C.h77,A.aW,B.c(n.b,p,p,p,p,p,p,A.mY,p,p,p),A.at,B.c(n.a,p,p,p,p,p,p,C.fMI,p,p,p),A.bs,B.c(n.c,p,p,p,p,p,p,C.h1h,p,p,p),A.aj,B.aA(p,B.q(p,C.hqY,A.f,p,p,C.bcv,p,p,p,p,C.bGf,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.f1y(q),p,p,p,p,p,p,!1,A.a4),A.aW],m),A.B,p,A.e,A.i,0,A.p),4)
w=B.q(p,p,A.f,C.bv7,p,p,p,p,p,A.ez,p,p,p,0.6)
v=B.a([],m)
for(u=0;u<8;++u){t=C.iA[u]
s=q.d===u
r=s?C.wX:C.aiZ
s=s?12:10.5
v.push(B.aA(p,new B.C(A.vj,B.c(t.a,p,p,p,p,p,p,new B.G(!0,r,p,"serif",p,p,s,A.k0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.f1z(q,u),p,p,p,p,p,p,!1,A.a4))}return B.aA(p,B.q(p,B.A(B.a([n,w,B.E(B.ck(v,p,p,p,p,p,A.ah,!1),3)],m),A.l,p,A.e,A.i,0,p,p),A.f,C.bBp,p,p,p,p,p,p,A.I5,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,o,p,p,p,p,p,p,!1,A.a4)}}
D.b7l.prototype={
C(d){var w,v,u=null,t=D.hlh(this.c)
if(t==="apple"){w=this.d
return new B.a4(w/1.1,w,B.b5(u,u,u,new D.bf_(u),A.az),C.hR1)}switch(t){case"lg":w=C.aVe
break
case"sony":w=C.aV2
break
case"bo":w=C.aV4
break
default:w=C.f8j
break}v=this.d
return B.c(w.a,C.hQO,u,u,u,u,u,B.l(u,u,w.b,u,u,u,u,u,u,u,u,v*0.82,u,u,A.C,u,1,!0,u,v*0.08,u,u,u,u,u,u),u,u,u)}}
D.bf_.prototype={
a6(d,e){var w,v
d.o_(0,e.a,e.b/1.1)
w=D.hUV()
$.U()
v=B.M()
v.r=A.cU.gp(0)
d.ae(w,v)},
aE(d){return!1}}
D.bxy.prototype={}
var z=a.updateTypes(["~()","YG(Z,bz<F>,bz<F>)","az<~>()","~(H)","JB(Z)"])
D.bV6.prototype={
$1(d){d.a.delete()
return null},
$S:1683}
D.fQs.prototype={
$1(d){var w,v,u,t=this,s=t.a
if(s==null)s=null
else{w=t.b
v=t.d
u=w.a-t.c*A.h.D(v,0,4000)
w=w.b
w=new B.a7(A.a5,A.a9,A.w,s,null,null).aB(0,new B.a5(u,w,u+A.h.D(v,1,4000),w+d))
s=w}return s},
$S:1684}
D.fK4.prototype={
$1(d){return","},
$S:59}
D.fF2.prototype={
$2(d,e){var w,v=this,u=v.a,t=u.c
J.bs(t.save())
w=v.b
t.translate(w.a,w.b)
u.aC(0,D.huN(v.c*3,v.d,-0.12,d).a)
e.$0()
t.restore()},
$S:1685}
D.fF3.prototype={
$0(){var w=this.a
w.o_(0,-1,1)
D.fF1(w,this.b,this.c,!0)},
$S:0}
D.fF4.prototype={
$0(){return this.a.ae(this.b,this.c)},
$S:0}
D.fF5.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=s.c
D.fF1(r,s.b,q,!1)
w=s.d
if(w>0&&w<1){r.nc(0,s.e)
v=-q
w=v*3+w*q*6-q*0.5
v*=2
u=w+q
$.U()
t=B.M()
t.san(new B.a7(A.a5,A.a9,A.w,B.a([A.c.j(0),A.c.j(0.45),A.c.j(0)],x.O),null,null).aB(0,new B.a5(w,0,u,1)))
r.aF(new B.a5(w,v,u,v+q*4),t)}},
$S:0}
D.fF6.prototype={
$0(){return D.fF1(this.a,this.b,this.c,!1)},
$S:0}
D.fF7.prototype={
$0(){return this.a.ae(this.b,this.c)},
$S:0}
D.fF8.prototype={
$0(){var w=this.a
w.o_(0,-1,1)
D.fF1(w,this.b,this.c,!0)},
$S:0}
D.hbt.prototype={
$1(d){var w=this,v=w.b
d.bU(0,1/v)
D.hyR(d,new B.av(w.c*v,w.d*v),w.e,w.a.a,w.f,null)},
$S:343}
D.hbu.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.b.toUpperCase(),new B.m(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.hbv.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.f,new B.m(w.c,w.d),v,A.c,w.r,null,-v*0.02,w.f,A.u)},
$S:0}
D.hbw.prototype={
$0(){var w=this,v=w.b,u=w.e,t=B.ap(v.e,A.c,0.35)
t.toString
return D.mF(w.a,v.r,new B.m(w.c,w.d),u,A.c,w.r,B.a([A.c,t],x.O),-u*0.02,w.f,A.u)},
$S:0}
D.hbx.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.b.toUpperCase(),new B.m(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.hby.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.b.toUpperCase(),new B.m(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.c7U.prototype={
$0(){return B.a6(this.a,!1).e3()},
$S:0}
D.fQk.prototype={
$1(d){var w=null,v=B.h2(w,A.cK,w,1,w,B.cX(w,w,w,w,w,w,w,w,w,B.l(w,w,this.b,w,w,w,w,w,w,w,w,d,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),this.a),A.a8,A.cb,w,A.e7,A.cc)
v.eO()
return v},
$S:344}
D.hbs.prototype={
$1(d){var w=this.b,v=B.l4(this.a,w,d)
v.toString
w=B.l4(w,this.c,d)
w.toString
w=B.l4(v,w,d)
w.toString
return w},
$S:1688}
D.fGC.prototype={
$1(d){var w=null,v=D.akq(this.b),u=A.h.ba(d*2)
return D.a4P(this.a,B.l(w,w,v,w,w,w,w,w,w,w,w,u/2,w,w,A.u,w,w,!0,w,this.d,w,w,w,w,w,w),A.aU,w,1,1/0)},
$S:344}
D.hbF.prototype={
$1(d){var w,v=this,u=v.a
d.bU(0,1/u)
w=v.b
D.hbE(d,new B.av(w.a*u,w.b*u),v.c,v.d,v.e,v.f,v.w,v.r)},
$S:343}
D.fEd.prototype={
$1(d){var w=this,v=null,u=D.akq(w.b),t=A.h.ba(d*2),s=w.c?A.u:A.O
return D.a4P(w.a,B.l(v,v,u,v,v,v,v,v,v,v,v,t/2,v,v,s,v,v,!0,v,w.d,v,v,v,v,v,v),A.aU,v,1,1/0)},
$S:344}
D.fQN.prototype={
$2(d,e){return A.h.D((this.a-d)/e,0,1)},
$S:81}
D.fQJ.prototype={
$1(d){return A.dS.aC(0,d)},
$S:5}
D.fQM.prototype={
$2(d,e){var w=this.b
return new B.m(this.a+d*w,e*w)},
$S:390}
D.fQK.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r,q,p=this,o=p.a.$2(h,0.6)
if(o<=0)return
w=p.b
v=w.c
J.bs(v.save())
v.translate(f.a,f.b)
w.bU(0,A.h.D(A.n4.aC(0,o),0.01,1.3))
u=p.c
N.hyQ(w,A.J,g,d,u,p.d>9.5?0.5+0.3*Math.sin(u*3+d):0)
u=new B.m(0,g*1.42)
t=B.c1(u,g*0.62,g*2.5)
s=g*0.31
r=B.bx(t,new B.aO(s,s))
$.U()
q=B.M()
q.r=A.c.gp(0)
w.aq(r,q)
w.aq(B.bx(t,new B.aO(s,s)),N.aiX(A.bI,g*0.05))
D.izp(w,"\u2665 "+e,u,g*0.4,A.qU,g*2.2)
v.restore()},
$S:1689}
D.fQL.prototype={
$3(d,e,f){var w,v,u,t,s=this.a.$2(f,0.5)
if(s<=0)return
w=A.h.D(A.n4.aC(0,s),0.01,1.3)*(1+0.07*Math.sin(this.b*6))
v=this.c
u=e*w
$.U()
t=B.M()
t.r=A.bI.gp(0)
v.P(d,u,t)
t=B.M()
t.b=A.ae
t.c=2
t.r=A.c.gp(0)
v.P(d,u,t)
D.aTq(v,"\u2665",d.aH(0,new B.m(e*0.5*w,e*0.62*w)),e*1.3*w,A.c,A.aU,0,null)},
$S:409}
D.fQO.prototype={
$2(d,e){var w,v,u=this.a,t=u.a
u=u.c-t
t+=u*0.08
w=this.b
v=w*d
return new B.a5(t,v,t+u*0.84,v+w*e)},
$S:1691}
D.hkg.prototype={
$3(d,e,f){var w=this
return new D.YG(w.d,w.e,w.a,w.c,w.b,null)},
$C:"$3",
$R:3,
$S:z+1}
D.hkh.prototype={
$4(d,e,f,g){var w=x.t
return new B.dd(e,!1,B.iz(A.z,g,null,new B.bi(B.cN(A.cn,e,null),new B.bq(0.85,1,w),w.k("bi<bT.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
D.f1W.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.ax=new B.m(v.a/u.a,v.b/u.b)
w.at=w.gC8()
w.CE()},
$S:0}
D.f1N.prototype={
$0(){var w,v=this.a
v.f=0
v.r=!1
w=this.c
v.ay=A.n.F(A.n.F(this.b,w)+w,w)
v.ch=v.gC8()
v.CE()},
$S:0}
D.f1V.prototype={
$0(){var w,v=this.a
if(v.gazz()){w=v.ahD()
v.ay=w==null?v.ay:w
v.ch=v.gC8()}else{v.as=v.gC8()
v.x=Math.max(1,v.x)}v.CE()},
$S:0}
D.f1K.prototype={
$1(d){return new D.JB(C.TF[this.b],new D.f1J(this.a,d),null)},
$S:z+4}
D.f1J.prototype={
$0(){this.a.a=!0
B.a6(this.b,!1).e3()},
$S:0}
D.f1L.prototype={
$0(){var w,v=this.a
v.e=A.n.F(v.gyY()+1,10)
w=v.gRN().y
w=w==null?null:A.n.ao(w.a,1000)
v.x=w==null?1:w
v.as=v.gC8()},
$S:0}
D.f1I.prototype={
$0(){var w,v=this.a
v.f=-1
v.e=A.n.F(v.gyY()+this.b,10)
if(v.gyY()<0)v.e=v.gyY()+10
w=v.gRN().y
w=w==null?null:A.n.ao(w.a,1000)
v.x=w==null?1:w
v.as=v.gC8()
v.Yv()
v.CE()},
$S:0}
D.f1M.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1
w.ay=0
w.ch=w.gC8()
w.CE()},
$S:0}
D.f21.prototype={
$2(d,e){var w,v,u=null,t=e.d*0.14,s=A.h.D(t*0.62,18,30),r=this.a,q=r.y?r.gb4z():u,p=x.p
q=B.a([B.aA(A.c0,B.ca(r.gRN(),new D.f1Z(r),u),A.y,!1,C.hSt,q,u,u,u,new D.f2_(r),u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.f20(r,e),u,u,u,!1,A.a4)],p)
if(r.r)q.push(r.bJO())
if(this.b&&!r.r&&r.ahD()!=null){w=A.c.j(0.92)
v=s*0.42
q.push(B.ao(t/2-s/2,B.aE(!1,A.a3,!0,u,B.aN(!1,u,!0,new B.C(new B.Q(v,0,v,0),B.A(B.a([B.V(A.kU,A.ay,u,u,u,s*0.55),new B.a4(s*0.18,u,u,u),B.c("Learn more",u,u,u,u,u,u,B.l(u,u,A.ay,u,u,u,u,u,u,u,u,s*0.44,u,u,A.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],p),A.l,u,A.e,A.P,0,u,u),u),A.nD,!0,u,u,u,u,C.hSb,u,u,u,u,u,u,r.gcgL(),u,u,u,u,u,u,u),A.f,w,0,u,u,A.nD,u,u,A.ai),s,u,u,t*0.3,u,u))}return new B.am(A.a0,u,A.b7,A.t,q,u)},
$S:66}
D.f20.prototype={
$1(d){var w=this.b
return this.a.cgR(d.b,new B.av(B.aR(1/0,w.a,w.b),B.aR(1/0,w.c,w.d)))},
$S:56}
D.f2_.prototype={
$1(d){var w,v,u,t=d.d
if(t==null)t=0
if(Math.abs(t)>120){w=this.a
v=t<0?1:-1
if(w.gazz()){u=w.ahD()
w.cgN((u==null?0:u)+v)}else w.ahE(v)}},
$S:37}
D.f1Z.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.gRN().y,o=p==null?r:A.n.ao(p.a,1000),n=(o==null?0:o)/1000,m=q.x===0&&q.a.f?n:99
p=n-q.at
w=p<1.4?new D.b1V(q.ax,p):r
v=q.gazz()
u=Math.max(0,n-q.ch)
t=v?A.n.F(q.ay+A.h.bb(u/10),14):r
if(v)s=u
else s=m<3?n:Math.max(0,n-q.gaUk())
return B.b5(r,r,r,new D.bAT(q.gyY(),q.f,s,m,w,t,r),A.hk)},
$S:54}
D.f22.prototype={
$0(){var w=this.a
return w.l(w.gbeH())},
$S:0}
D.f1X.prototype={
$0(){var w=this.a
w.y=this.b
w.z=!1
w.CE()},
$S:0}
D.f1Y.prototype={
$0(){var w=this.a
w.z=!w.z
w.CE()},
$S:0}
D.f1U.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.o(14),t=B.K(h?g:A.aS,A.r,1)
return B.aA(w,B.q(w,B.w(B.a([B.V(d,g,w,w,w,20),A.rZ,B.c(e,w,w,w,w,w,w,B.l(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,w,w,A.jl,A.k_,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a4)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:679}
D.f1P.prototype={
$0(){return this.a.ahE(-1)},
$S:0}
D.f1Q.prototype={
$0(){return this.a.ahE(1)},
$S:0}
D.f1R.prototype={
$0(){return this.a.ahE(0)},
$S:0}
D.f1S.prototype={
$0(){var w=this.a
return w.l(new D.f1O(w))},
$S:0}
D.f1O.prototype={
$0(){var w=this.a
w.r=!w.r
w.CE()},
$S:0}
D.f1T.prototype={
$0(){return this.a.b4x(0)},
$S:0}
D.f1H.prototype={
$0(){var w=this.a
return w.l(new D.f1G(w))},
$S:0}
D.f1G.prototype={
$0(){return this.a.r=!1},
$S:0}
D.fQr.prototype={
$1(d){var w,v,u,t,s=this,r=null,q=s.a,p=s.b,o=s.c,n=s.d
if(q==null){q=A.h.ba(d*2)
n=D.a4P(p,B.l(r,r,D.akq(s.e),r,r,r,r,r,"Roboto",r,r,q/2,r,r,o,r,1.1,!0,r,n,r,r,r,r,r,r),A.aU,r,1,1/0)
q=n}else{$.U()
w=B.M()
v=s.f
u=s.w
t=v.a-s.r*A.h.D(u,0,4000)
v=v.b
w.san(new B.a7(A.a5,A.a9,A.w,q,r,r).aB(0,new B.a5(t,v,t+A.h.D(u,1,4000),v+d)))
p=B.h2(r,A.cK,r,1,r,B.cX(r,r,r,r,r,r,r,r,r,B.l(r,r,r,r,r,r,r,r,"Roboto",r,r,d,r,r,o,w,1.1,!0,r,n,r,r,r,r,r,r),p),A.a8,A.cb,r,A.e7,A.cc)
q=p}q.eO()
return q},
$S:344}
D.fBx.prototype={
$1(d){var w=new B.aK($.U().r,A.ak,null,null,B.a([],x.v)),v=B.B(d,x.H)
w.E(new B.zN(v,!0))
return w},
$S:1693}
D.f1E.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.f1F.prototype={
$0(){return this.a.b4A(this.b)},
$S:0}
D.f1B.prototype={
$2(d,e){return A.b5},
$S:38}
D.f1A.prototype={
$2(d,e){var w=null,v=this.a,u=v.d===e?1.1:1
u=B.a([B.wt(v.b4B(e,18,46,6,A.c,80),A.b0,A.hf,u)],x.p)
if(v.d===e)u.push(new B.C(A.rm,B.c(C.iA[e].a,w,w,w,w,w,w,C.h_j,w,w,w),w))
return B.w(u,A.l,w,A.e,A.P,0,A.p)},
$S:680}
D.f1C.prototype={
$0(){var w=this.a
return w.a.a8O(0,w.d)},
$S:0}
D.f1D.prototype={
$2(d,e){return this.a.aBJ(e,15,1/0,!0,8,A.c,1/0)},
$S:41}
D.f1y.prototype={
$0(){var w=this.a
return w.a.a8O(0,w.d)},
$S:0}
D.f1z.prototype={
$0(){return this.a.b4A(this.b)},
$S:0}
D.fNx.prototype={
$1(d){this.a.a.ry$.push(new D.fNw())},
$S:7}
D.fNw.prototype={
$1(d){var w,v,u
$.hv6=!1
w=B.B($.SS,x.K)
A.d.a7($.SS)
for(v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].t()},
$S:7};(function aliases(){var w=D.aQV.prototype
w.bE8=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
var u
w(u=D.aIS.prototype,"gcgL","ahF",2)
w(u,"gcda","cdb",0)
w(u,"gb4v","cgK",0)
w(u,"gbeH","CE",0)
v(u,"gcgM","b4x",3)
w(u,"gcgS","cgT",0)
w(u,"gb4z","cgU",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.aG,[D.bV5,D.i9,D.ta,D.b1V,D.wT,D.yH,D.cZR,D.bxy])
v(B.hu,[D.bV6,D.fQs,D.fK4,D.hbt,D.fQk,D.hbs,D.fGC,D.hbF,D.fEd,D.fQJ,D.fQK,D.fQL,D.hkg,D.hkh,D.f1K,D.f20,D.f2_,D.f1U,D.fQr,D.fBx,D.fNx,D.fNw])
v(B.lp,[D.cJH,D.ar_])
v(B.j2,[D.fF2,D.fQN,D.fQM,D.fQO,D.f21,D.f1Z,D.f1B,D.f1A,D.f1D])
v(B.j1,[D.fF3,D.fF4,D.fF5,D.fF6,D.fF7,D.fF8,D.hbu,D.hbv,D.hbw,D.hbx,D.hby,D.c7U,D.f1W,D.f1N,D.f1V,D.f1J,D.f1L,D.f1I,D.f1M,D.f22,D.f1X,D.f1Y,D.f1P,D.f1Q,D.f1R,D.f1S,D.f1O,D.f1T,D.f1H,D.f1G,D.f1E,D.f1F,D.f1C,D.f1y,D.f1z])
v(B.aw,[D.JB,D.b7l])
v(B.af,[D.YG,D.avI])
v(B.ai,[D.aQV,D.bqF])
u(D.aIS,D.aQV)
v(B.mm,[D.bAT,D.bf_])
w(D.aQV,B.cm)})()
B.jk(b.typeUniverse,JSON.parse('{"JB":{"aw":[],"x":[]},"YG":{"af":[],"x":[]},"aIS":{"ai":["YG"]},"bAT":{"aC":[]},"avI":{"af":[],"x":[]},"bqF":{"ai":["avI"]},"b7l":{"aw":[],"x":[]},"bf_":{"aC":[]},"P3":{"af":[],"x":[]}}'))
var y={a:"The number of bytes to view must be a multiple of 4"}
var x=(function rtii(){var w=B.as
return{J:w("bN1"),V:w("N<ac>"),O:w("N<u>"),X:w("N<i9>"),g:w("N<m>"),v:w("N<h7>"),s:w("N<n>"),p:w("N<x>"),n:w("N<F>"),w:w("it"),H:w("m"),K:w("abE"),Q:w("dp<F>"),t:w("bq<F>"),W:w("b9<n>"),q:w("l8"),S:w("H"),o:w("~")}})();(function constants(){var w=a.makeConstList
C.b78=new B.dm(0.35,-0.25)
C.b8L=new B.EB(2,"dst")
C.ajf=new B.u(1,0.0196078431372549,0.03137254901960784,0.058823529411764705,A.q)
C.bzk=new B.u(1,0.043137254901960784,0.10196078431372549,0.2,A.q)
C.dwu=w([C.ajf,C.bzk],x.O)
C.cg_=new B.a7(A.aY,A.b2,A.w,C.dwu,null,null)
C.bbY=new B.p(null,null,null,null,null,C.cg_,A.m)
C.bwO=new B.u(1,0.42745098039215684,0.47843137254901963,0.5764705882352941,A.q)
C.bkS=new B.u(1,0.16862745098039217,0.1803921568627451,0.26666666666666666,A.q)
C.bm6=new B.u(1,0.4823529411764706,0.29411764705882354,0.41568627450980394,A.q)
C.dKI=w([C.bwO,C.bkS,C.bm6],x.O)
C.cee=new B.a7(A.ax,A.aD,A.w,C.dKI,null,null)
C.bc_=new B.p(null,null,null,null,null,C.cee,A.m)
C.b7b=new B.dm(0.5,-0.6)
C.bAL=new B.u(1,0.22745098039215686,0.054901960784313725,0.10980392156862745,A.q)
C.dqY=w([C.bAL,A.eF],x.O)
C.eTn=new B.bX(C.b7b,1.3,A.w,null,0,C.dqY,null,null)
C.bc8=new B.p(null,null,null,null,null,C.eTn,A.m)
C.wX=new B.u(1,0.8392156862745098,0.7176470588235294,0.4823529411764706,A.q)
C.bag=new B.ax(C.wX,1,A.r,-1)
C.bat=new B.bE(A.a1,A.a1,C.bag,A.a1)
C.bcv=new B.p(null,null,C.bat,null,null,null,A.m)
C.bjP=new B.u(1,0.027450980392156862,0.03137254901960784,0.047058823529411764,A.q)
C.a_e=new B.u(0.9490196078431372,0.06666666666666667,0.07450980392156863,0.09411764705882353,A.q)
C.bkp=new B.u(1,0.16470588235294117,0.16470588235294117,0.17647058823529413,A.q)
C.aiz=new B.u(1,0.6039215686274509,0.4196078431372549,0.07058823529411765,A.q)
C.NK=new B.u(1,0.16862745098039217,0.1843137254901961,0.21176470588235294,A.q)
C.a_h=new B.u(1,0.00784313725490196,0.01568627450980392,0.03529411764705882,A.q)
C.aiO=new B.u(1,0.5411764705882353,0.42745098039215684,0.06274509803921569,A.q)
C.aiZ=new B.u(1,0.6588235294117647,0.6235294117647059,0.5647058823529412,A.q)
C.NS=new B.u(1,0.24705882352941178,0.5607843137254902,0.30196078431372547,A.q)
C.Cz=new B.u(1,0.7215686274509804,0.6980392156862745,0.6549019607843137,A.q)
C.ajr=new B.u(1,0.7215686274509804,0.45098039215686275,0.2,A.q)
C.bnZ=new B.u(1,0.47843137254901963,0.3058823529411765,0.0196078431372549,A.q)
C.bpB=new B.u(1,0.01568627450980392,0.0196078431372549,0.0392156862745098,A.q)
C.O8=new B.u(1,1,0.23137254901960785,0.12156862745098039,A.q)
C.ak5=new B.u(1,0.00784313725490196,0.011764705882352941,0.0392156862745098,A.q)
C.Oe=new B.u(1,0.7215686274509804,0.7529411764705882,0.8,A.q)
C.za=new B.u(1,0.06666666666666667,0.0784313725490196,0.09411764705882353,A.q)
C.nV=new B.u(1,0.054901960784313725,0.07058823529411765,0.09411764705882353,A.q)
C.bu_=new B.u(1,0.5411764705882353,0.41568627450980394,0.06274509803921569,A.q)
C.bv7=new B.u(1,0.2901960784313726,0.26666666666666666,0.23529411764705882,A.q)
C.bva=new B.u(1,0.0196078431372549,0.18823529411764706,0.12156862745098039,A.q)
C.j4=new B.u(1,0.043137254901960784,0.12156862745098039,0.29411764705882354,A.q)
C.bvA=new B.u(1,0.054901960784313725,0.07058823529411765,0.13333333333333333,A.q)
C.nj=new B.u(1,0.09019607843137255,0.09019607843137255,0.10980392156862745,A.q)
C.bxq=new B.u(1,0.1843137254901961,0.43529411764705883,0.23137254901960785,A.q)
C.bxu=new B.u(1,0.08627450980392157,0.09411764705882353,0.10980392156862745,A.q)
C.bzd=new B.u(1,0.9058823529411765,0.8235294117647058,0.6509803921568628,A.q)
C.a1d=new B.u(1,1,0.9529411764705882,0.6274509803921569,A.q)
C.anb=new B.u(1,0.9607843137254902,0.7686274509803922,0.6039215686274509,A.q)
C.bBp=new B.u(1,0.10196078431372549,0.09019607843137255,0.0784313725490196,A.q)
C.anl=new B.u(1,0.7176470588235294,0.4745098039215686,0.12156862745098039,A.q)
C.bGf=new B.Q(0,0,0,1)
C.aon=new B.Q(10,6,10,8)
C.aoE=new B.Q(14,10,10,10)
C.bJW=new B.Q(18,14,18,0)
C.bKj=new B.Q(18,6,18,0)
C.bVM=new B.a_(62895,"MaterialIcons",!1)
C.QU=new B.a_(62970,"MaterialIcons",!1)
C.att=new B.a_(983316,"MaterialIcons",!1)
C.pb=new B.a_(983617,"MaterialIcons",!1)
C.c24=new B.ae(A.E8,13,A.ab,null,null,null)
C.c2Q=new B.ae(A.oi,18,null,null,null,null)
C.c6B=new B.ae(A.eR,13,A.ab,null,null,null)
C.bYv=new B.a_(983768,"MaterialIcons",!1)
C.c7d=new B.ae(C.bYv,13,A.c,null,null,null)
C.cd5=new B.a7(A.aY,A.b2,A.w,R.TP,null,null)
C.daO=w([A.bO,E.Hx,A.bO],x.O)
C.awp=new B.a7(A.a5,A.a9,A.w,C.daO,null,null)
C.dth=w([A.bP,A.bl,A.dW],x.O)
C.cea=new B.a7(A.ax,A.aD,A.w,C.dth,null,null)
C.NY=new B.u(1,0.11764705882352941,0.30980392156862746,0.6392156862745098,A.q)
C.cVO=w([C.j4,C.NY,A.as,A.bO],x.O)
C.dAI=w([0,0.42,0.8,1],x.n)
C.ceg=new B.a7(A.aY,A.b2,A.w,C.cVO,C.dAI,null)
C.aly=new B.u(1,0.16862745098039217,0.18823529411764706,0.23137254901960785,A.q)
C.bAg=new B.u(1,0.788235294117647,0.8196078431372549,0.8627450980392157,A.q)
C.bx_=new B.u(1,0.34901960784313724,0.3764705882352941,0.43137254901960786,A.q)
C.d8d=w([C.aly,C.bAg,C.bx_,C.aly],x.O)
C.cei=new B.a7(A.a5,A.a9,A.w,C.d8d,A.Eu,null)
C.cID=w([A.bP,A.d1],x.O)
C.awu=new B.a7(A.a5,A.a9,A.w,C.cID,null,null)
C.dar=w([A.zc,A.aH],x.O)
C.ceS=new B.a7(A.a5,A.a9,A.w,C.dar,null,null)
C.bqg=new B.u(1,0.0784313725490196,0.3803921568627451,0.24705882352941178,A.q)
C.bwI=new B.u(1,0.043137254901960784,0.2901960784313726,0.18823529411764706,A.q)
C.bjU=new B.u(1,0.03137254901960784,0.2196078431372549,0.13725490196078433,A.q)
C.de_=w([C.bqg,C.bwI,C.bjU],x.O)
C.cfv=new B.a7(A.ax,A.aD,A.w,C.de_,null,null)
C.air=new B.u(1,0.12156862745098039,0.1411764705882353,0.18823529411764706,A.q)
C.chP=w(["Add every person","Link mums, dads, kids","Keep it for ever"],x.s)
C.dWD=new D.wT("NGMY Ads","\ud83d\udce2","Every NGMY ad, as a real 3D commercial",A.c8,-1)
C.dWx=new D.wT("Civic Registry","\ud83e\udeaa","Enroll your family in your community",A.dj,0)
C.dWC=new D.wT("Jobs","\ud83d\udcbc","Find work and get hired",A.as,1)
C.dWI=new D.wT("NGMY Store","\ud83d\udecd\ufe0f","African food and traditions",A.fQ,2)
C.dWJ=new D.wT("Kiswahili","\ud83d\udde3\ufe0f","Learn Swahili and English",A.bW,3)
C.dWG=new D.wT("Doc Scanner","\ud83d\udcc4","Scan, save and share",A.ci,4)
C.dWy=new D.wT("Invoices","\ud83e\uddfe","Professional invoices",A.bI,5)
C.dWv=new D.wT("Calendar","\ud83d\udcc5","This month, today lit up",A.aC,-2)
C.iA=w([C.dWD,C.dWx,C.dWC,C.dWI,C.dWJ,C.dWG,C.dWy,C.dWv],B.as("N<wT>"))
C.Wu=new B.y(2,3)
C.Wv=new B.y(3,4)
C.cBS=w([A.kT,A.A6],B.as("N<a_>"))
C.cFz=w([A.ay,A.cy,F.nl],x.O)
C.amh=new B.u(1,0.24705882352941178,0.22745098039215686,0.2,A.q)
C.dzs=w(["A Registry ID card for every member","Birthdays and children remembered","Votes and receipts everyone can see"],x.s)
C.dUE=new D.i9(A.fa,"Registry ID","Active")
C.dUs=new D.i9(A.Iy,"Birthdays","On")
C.dUV=new D.i9(A.p9,"Community vote","Open")
C.dMT=w([C.dUE,C.dUs,C.dUV],x.X)
C.Vi=new D.ar_(1,"card")
C.dV8=new D.ta(null,"NGMY Civic Registry",A.mG,A.di,A.aH,"Your family.","Counted. Helped.","Enroll your whole family in the community registry.",C.dzs,"Civic Registry",6,"#","Family members enrolled",0,C.dMT,C.Vi,"REGISTRY ID","One card for your whole community life.","NGMY Hub tab, then Civic Registry")
C.dqn=w(["Find jobs near you","Book house repairs and workers","Advisors help with applications"],x.s)
C.dV6=new D.i9(V.RC,"Warehouse helper","Apply")
C.dUO=new D.i9(A.Rf,"House repair","Book")
C.dUU=new D.i9(A.Ac,"House worker","Hire")
C.d_X=w([C.dV6,C.dUO,C.dUU],x.X)
C.ui=new D.ar_(2,"badge")
C.dVk=new D.ta(A.aue,"NGMY Jobs and Help",A.qi,A.kj,A.aQ,"Need work?","Get hired.","Jobs, house repairs and house workers, all in one Help Center.",C.dqn,"Help Center",24,"#","Jobs near you",0,C.d_X,C.ui,"HIRED","From the search to the first paycheck.","NGMY Hub tab, then Help Center")
C.dp3=w(["African food and traditions","Open your own store","Support Congolese and African sellers"],x.s)
C.bXO=new B.a_(983309,"MaterialIcons",!1)
C.dUG=new D.i9(C.bXO,"Fufu flour 2 kg","$12")
C.bX5=new B.a_(63590,"MaterialIcons",!1)
C.dUv=new D.i9(C.bX5,"Congolese coffee","$18")
C.dUF=new D.i9(A.asF,"Wax print fabric","$15")
C.dxZ=w([C.dUG,C.dUv,C.dUF],x.X)
C.dV9=new D.ta(A.Rv,"NGMY Store",A.kr,A.kj,A.cY,"Shop our community.","Sell yours too.","Buy and sell inside NGMY. Approved members can open a store.",C.dp3,"NGMY Store",45,"$#.00","Your cart",0,C.dxZ,C.ui,"OPEN NOW","Every order supports our community.","NGMY Hub tab, then NGMY Store")
C.au9=new B.a_(983989,"MaterialIcons",!1)
C.dh1=w(["Short daily lessons","A picture for every word","Swahili and English both ways"],x.s)
C.dUz=new D.i9(C.au9,"Jambo","Hello")
C.dUA=new D.i9(A.hS,"Asante","Thank you")
C.dUx=new D.i9(A.xv,"Familia","Family")
C.dwa=w([C.dUz,C.dUA,C.dUx],x.X)
C.dVc=new D.ta(C.au9,"Kiswahili School",A.pc,A.to,A.mw,"Habari!","Learn Swahili.","Learn Swahili and English, one short lesson at a time.",C.dh1,"Kiswahili School",12,"# days","Your learning streak",0,C.dwa,C.ui,"KARIBU","Karibu means welcome.","Creator Hub tab, then Kiswahili School")
C.cSJ=w(["Sharp scans from your camera","Saved as a PDF","Share it anywhere"],x.s)
C.dV5=new D.i9(A.tY,"Lease.pdf","2 pages")
C.dUY=new D.i9(A.h6,"Receipt.pdf","1 page")
C.dV2=new D.i9(A.mG,"ID copy.pdf","Shared")
C.dmb=w([C.dV5,C.dUY,C.dV2],x.X)
C.dV7=new D.ta(P.IU,"Document Scanner",A.a4U,A.ajR,A.ho,"Paper in.","PDF out.","Scan, save and share your papers in seconds.",C.cSJ,"Document Scanner",3,"# pages","Scanned today",0,C.dmb,C.ui,"PDF","Every paper, safe on your phone.","NGMY Hub tab, then Document Scanner")
C.dCu=w(["Your logo and business details","Totals worked out for you","Send it as a PDF"],x.s)
C.dUK=new D.i9(A.E_,"Kitchen repair","$850")
C.dUZ=new D.i9(A.IM,"Materials","$320")
C.dUt=new D.i9(A.E3,"Delivery","$80")
C.cug=w([C.dUK,C.dUZ,C.dUt],x.X)
C.dVf=new D.ta(A.kV,"NGMY Invoices",A.h6,A.kf,A.c8,"Look professional.","Get paid faster.","Make clean invoices and receipts in minutes.",C.dCu,"Invoice 1042",1250,"$#.00","Total due",0,C.cug,C.ui,"PAID","Paid. Stamped. Done.","Tool Hub tab, then Business Essentials")
C.dqw=w(["Grandparents to grandchildren","A photo on every branch","Share it with the family"],x.s)
C.bWr=new B.a_(63229,"MaterialIcons",!1)
C.dUD=new D.i9(C.bWr,"Grandparents","4")
C.bXx=new B.a_(983134,"MaterialIcons",!1)
C.dUy=new D.i9(C.bXx,"Parents","6")
C.dUM=new D.i9(A.QY,"Children","8")
C.dLH=w([C.dUD,C.dUy,C.dUM],x.X)
C.dVg=new D.ta(F.aui,"NGMY Family Tree",A.QO,A.ne,A.NJ,"Every branch.","Every story.","Grow your family tree and write your family book.",C.dqw,"Family Tree",18,"#","Family members",0,C.dLH,C.ui,"FAMILY","Family is everything.","Profile tab, then Worksheets, then Family Tree")
C.dzl=w(["Kept safe on the server","A receipt for every payment","Rewards in one place"],x.s)
C.dUS=new D.i9(A.ja,"Crown reward","+$1.00")
C.dUX=new D.i9(A.kT,"House Care","-$25.00")
C.dUT=new D.i9(A.Rq,"Gift received","+$20.00")
C.dIn=w([C.dUS,C.dUX,C.dUT],x.X)
C.a9C=new D.ar_(0,"coin")
C.dVa=new D.ta(null,"NGMY Wallet",A.jH,A.wU,A.eL,"One balance.","Everywhere.","Your NGMY balance is the same on every phone you use.",C.dzl,"NGMY Wallet",1250.75,"$#","Balance",2,C.dIn,C.a9C,"$","Your money, always in sync.","Your balance shows on Home and all across NGMY")
C.dGh=w(["Quick arcade games","Play offline, counted later","Every win has a receipt"],x.s)
C.dV3=new D.i9(A.oe,"Lucky Dice","Play")
C.dUu=new D.i9(A.R4,"Puzzle Rush","Play")
C.dUB=new D.i9(A.ma,"Top score","2,400")
C.dEX=w([C.dV3,C.dUu,C.dUB],x.X)
C.dVd=new D.ta(null,"NGMY Game Center",A.oj,A.m2,A.be,"Play.","Win coins.","Arcade games in the Vault Channel, with your own game receipts.",C.dGh,"Vault Arcade",2400,"#","High score",0,C.dEX,C.a9C,"WIN","Game on, any time.","Home tab, then Vault Channel")
C.d3Z=w(["Parts that really work","An AI Inventor to help you","See how electricity flows"],x.s)
C.bVL=new B.a_(62894,"MaterialIcons",!1)
C.dUJ=new D.i9(C.bVL,"Battery","9 V")
C.dUR=new D.i9(C.pb,"Switch","On")
C.dUW=new D.i9(L.lh,"Bulb","Lit")
C.dJw=w([C.dUJ,C.dUR,C.dUW],x.X)
C.dVb=new D.ta(L.lh,"NGMY Electronics Lab",I.vB,A.zc,A.b6,"Build it.","Watch it light up.","Wire real circuits: batteries, switches, bulbs, TVs and more.",C.d3Z,"Electronics Lab",9,"# V","Battery",0,C.dJw,C.ui,"IT WORKS","Learn by building.","Home tab, then Core Protocol, then Electronics Lab")
C.djr=w(["Chat like with a real person","Help with jobs and benefits","Answers in Swahili too"],x.s)
C.dUL=new D.i9(A.DU,"How do I apply?","Answered")
C.dV0=new D.i9(A.tY,"Check my letter","Done")
C.dUI=new D.i9(A.pc,"Jibu kwa Kiswahili","Sawa")
C.dfF=w([C.dUL,C.dV0,C.dUI],x.X)
C.dVj=new D.ta(A.vD,"NGMY Advisors",A.As,A.qU,A.cY,"Questions?","Ask an advisor.","Friendly AI advisors for jobs, applications and everyday life.",C.djr,"NGMY Advisors",24,"# / 7","Always here",0,C.dfF,C.ui,"ASK ME","Help is one message away.","Advisors tab")
C.dJO=w(["Walk through every room","Wire lights and outlets","Learn a trade step by step"],x.s)
C.dV4=new D.i9(F.at_,"Frame","Done")
C.dUQ=new D.i9(I.vB,"Wiring","Done")
C.dUw=new D.i9(I.a5m,"Plumbing","Now")
C.dMd=w([C.dV4,C.dUQ,C.dUw],x.X)
C.dVe=new D.ta(A.kT,"NGMY Construction Lab",A.ry,A.iP,A.as,"Frame. Wire.","Finish a house.","Real 3D wiring, plumbing and a whole house to build.",C.dJO,"Construction Lab",86,"#%","House finished",0,C.dMd,C.ui,"BUILT","Learn the trade, room by room.","Home tab, then Core Protocol, then Construction Lab")
C.dte=w(["Record and edit audio","Make videos with titles","QR codes and Doc Share"],x.s)
C.dUC=new D.i9(A.og,"Recorder Studio","Open")
C.dV_=new D.i9(A.Rm,"Video Studio","Open")
C.dUH=new D.i9(A.jJ,"QR Generator","Open")
C.d7S=w([C.dUC,C.dV_,C.dUH],x.X)
C.dVh=new D.ta(A.fU,"NGMY Creator Hub",A.eb,A.i4,A.c8,"Record. Film.","Create.","Recorder, Video Studio, QR codes and more in one place.",C.dte,"Creator Hub",8,"#","Studios ready for you",0,C.d7S,C.ui,"ACTION","Your ideas, made real.","Creator Hub tab")
C.dC5=w(["Many designs to choose from","Your logo and your colours","Share by QR or as a picture"],x.s)
C.dV1=new D.i9(A.mc,"Design","Midnight")
C.bXI=new B.a_(983243,"MaterialIcons",!1)
C.dUN=new D.i9(C.bXI,"QR code","On")
C.dUP=new D.i9(A.IY,"Shared","12 times")
C.dCw=w([C.dV1,C.dUN,C.dUP],x.X)
C.dVi=new D.ta(null,"NGMY Business Cards",A.a4Q,A.cZ,A.fO,"First impressions","that last.","Design a card people remember and share it with a QR code.",C.dC5,"Business Card",250,"#","Card scans",0,C.dCw,C.Vi,"YOUR NAME","Hand it over. Be remembered.","Tool Hub tab, then Business Card Creator")
C.TF=w([C.dV8,C.dVk,C.dV9,C.dVc,C.dV7,C.dVf,C.dVg,C.dVa,C.dVd,C.dVb,C.dVj,C.dVe,C.dVh,C.dVi],B.as("N<ta>"))
C.daW=w([A.bl,A.bP,A.cy],x.O)
C.bos=new B.u(1,0.5411764705882353,0.3333333333333333,0.13725490196078433,A.q)
C.dgg=w([C.ajr,C.anb,C.bos],x.O)
C.fnE=new B.aW(-0.3,0.32,0.2)
C.fl_=new B.aW(-0.08,0.17,0.22)
C.fl0=new B.aW(0.14,0.14,0.2)
C.fmQ=new B.aW(0.34,0.3,0.2)
C.fpq=new B.aW(0,0.32,0.26)
C.fmx=new B.aW(-0.42,0.46,0.15)
C.fpl=new B.aW(0.42,0.46,0.15)
C.fnW=new B.aW(0,0.07,0.15)
C.aEP=w([C.fnE,C.fl_,C.fl0,C.fmQ,C.fpq,C.fmx,C.fpl,C.fnW],B.as("N<+(F,F,F)>"))
C.dsF=w([A.c,A.fE,A.aH],x.O)
C.dul=w([11,9,10,8,0,12,13,2],B.as("N<H>"))
C.ezH=new D.yH("NGMY Tree Story","A family grows, one branch at a time")
C.ezG=new D.yH("NGMY Store","Open the doors to something new")
C.ezI=new D.yH("NGMY Construction Lab","Build, wire and finish a real house")
C.ezB=new D.yH("NGMY Electronics Lab","Build circuits that really light up")
C.ezE=new D.yH("NGMY Advisors","Say hi to a friendly advisor")
C.ezC=new D.yH("Spark Adventure","Follow Sparky round a circuit board")
C.ezJ=new D.yH("NGMY Game Center","Play games and win coins")
C.ezD=new D.yH("NGMY Business Cards","Make a card people remember")
C.ezA=new D.yH("NGMY Civic Registry","Your family, counted and helped")
C.ezF=new D.yH("NGMY Creator Hub","Record, film and create")
C.U9=w([C.ezH,C.ezG,C.ezI,C.ezB,C.ezE,C.ezC,C.ezJ,C.ezD,C.ezA,C.ezF],B.as("N<yH>"))
C.dwC=w([A.di,A.cx,A.Hc],x.O)
C.dAo=w(["For you","Apps","Library"],x.s)
C.aFT=w([-16,16],x.n)
C.Uy=w([-22,22],x.n)
C.Uz=w([-24,24],x.n)
C.a8r=w([-5,5],x.n)
C.beE=new B.ac(0,A.G,A.bc,A.dw,14)
C.dGY=w([C.beE],x.V)
C.dKe=w(["M","T","W","T","F","S","S"],x.s)
C.aMi=new B.d3([1,7,2,0,3,1,4,2,6,3,7,6,8,4,9,5],B.as("d3<H,H>"))
C.bpS=new B.u(1,0.054901960784313725,0.16470588235294117,0.22745098039215686,A.q)
C.bB6=new B.u(1,0.027450980392156862,0.08235294117647059,0.12941176470588237,A.q)
C.dkr=w([C.bpS,C.bB6,C.a_h],x.O)
C.eTd=new B.bX(A.Ca,1.1,A.w,null,0,C.dkr,A.vT,null)
C.bwt=new B.u(1,0.9607843137254902,0.7725490196078432,0.25882352941176473,A.q)
C.dhn=w([T.CZ,C.bwt,C.anl],x.O)
C.eTi=new B.bX(A.Zj,0.5,A.w,null,0,C.dhn,A.mf,null)
C.aV2=new B.y("SONY",A.bP)
C.f0f=new B.y(3,E.Hx)
C.f1x=new B.y(0.45,0.05)
C.f2u=new B.y(-0.35,-0.05)
C.f3D=new B.y(2,A.bD)
C.aV4=new B.y("B&O",C.amh)
C.f8j=new B.y("SAMSUNG",A.cG)
C.f9Q=new B.y(0,A.iP)
C.aVe=new B.y("LG",A.dW)
C.fd4=new B.y(1,A.v)
C.fds=new B.y(-1.6,0.9)
C.ff6=new B.y(1.6,0.9)
C.fhs=new B.y(1.6,-0.9)
C.fjh=new B.y(-1.25,-0.62)
C.fk4=new B.y(-1.6,-0.9)
C.fsi=new B.b_([1.25,-0.62,-1,0])
C.fsv=new B.b_([-1.25,-0.62,0,1])
C.fsD=new B.b_([1.25,0.62,0,-1])
C.fum=new B.b_([-1.25,0.62,1,0])
C.c7N=new B.ae(A.eR,11,A.ab,null,null,null)
C.fY0=new B.G(!0,A.aR,null,null,null,null,9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hly=new B.D("Search",null,C.fY0,null,null,null,null,null,null,null,null,null)
C.cXE=w([C.c7N,A.px,C.hly],x.p)
C.fxY=new B.c_(A.aJ,A.e,A.i,A.l,null,A.p,null,0,C.cXE,null)
C.fFa=new B.hI(3,5,5,1.35,null)
C.h58=new B.D("Buttons hidden. Double-tap to show them again.",null,null,null,null,null,null,null,null,null,null,null)
C.aY7=new B.b4(C.h58,null,null,null,null,null,null,null,A.iZ,null,null,null,null,A.o3,!1,null,null,null,A.t,null)
C.bzZ=new B.u(1,0.9450980392156862,0.9098039215686274,0.8470588235294118,A.q)
C.fMI=new B.G(!0,C.bzZ,null,"serif",null,null,15,A.k0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fV2=new B.G(!0,A.ab,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVH=new B.G(!0,A.aR,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.adU=new B.G(!0,A.ab,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.b_s=new B.G(!0,A.ab,null,null,null,null,10,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h_j=new B.G(!0,A.c,null,null,null,null,8.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h_J=new B.G(!0,A.c,null,null,null,null,14.5,A.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h0X=new B.G(!0,A.ab,null,null,null,null,8.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h1h=new B.G(!0,C.aiZ,null,null,null,null,8.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fSg=new B.G(!0,A.aE,null,null,null,null,9.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h3I=new B.D("NGMY Apps",null,C.fSg,null,null,null,null,null,null,null,null,null)
C.fOu=new B.G(!0,C.wX,null,null,null,null,8,A.a7,null,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h77=new B.D("BANG & OLUFSEN",null,C.fOu,null,null,null,null,null,null,null,null,null)
C.fUJ=new B.G(!0,A.v,null,null,null,null,9,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h7A=new B.D("Open",null,C.fUJ,null,null,null,null,null,null,null,null,null)
C.haX=new B.D("Home",null,C.b_s,null,null,null,null,null,null,null,null,null)
C.hc4=new B.D("SAMSUNG",null,A.b_2,null,null,null,null,null,null,null,null,null)
C.hil=new B.D("LG",null,A.yq,null,null,null,null,null,null,null,null,null)
C.h1I=new B.G(!0,A.aE,null,null,null,null,10,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hmB=new B.D("WHERE TO FIND IT",null,C.h1I,null,null,null,null,null,null,null,null,null)
C.hoL=new B.D("tv",null,A.qG,null,null,null,null,null,null,null,null,null)
C.hq4=new B.D("Watch again",null,A.cg,null,null,null,null,null,null,null,null,null)
C.fSa=new B.G(!0,C.wX,null,null,null,null,8.5,null,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hqY=new B.D("OPEN",null,C.fSa,null,null,null,null,null,null,null,null,null)
C.hQO=new B.b9("tv-maker-name",x.W)
C.hQT=new B.b9("ad-info-ok",x.W)
C.hR1=new B.b9("tv-maker-apple",x.W)
C.hRr=new B.b9("ad-info-sheet",x.W)
C.hRR=new B.b9("ad-info-find",x.W)
C.hS4=new B.b9("tv-info",x.W)
C.hSb=new B.b9("tv-learn-more",x.W)
C.hSo=new B.b9("tv-frame",x.W)
C.hSt=new B.b9("tv-picture",x.W)
C.hSu=new B.b9("tv-fullscreen",x.W)
C.hSD=new B.b9("ad-info-replay",x.W)
C.hT4=new D.cJH(0,"triangles")})();(function staticFields(){$.aTg=B.S(B.as("aG"),B.as("bxy"))
$.SS=B.a([],B.as("N<abE>"))
$.hv6=!1
$.hxS=!1
$.aiq=B.S(B.as("aG"),B.as("iV"))})()};
(a=>{a["xfHUXD81TbApAQTMsFE4MHK8nzA="]=a.current})($__dart_deferred_initializers__);