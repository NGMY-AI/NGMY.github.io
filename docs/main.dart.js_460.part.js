((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,L,G,E,M,P,I,Q,R,S,H,T,U,K,D={
i5Q(d,e,f,g,h){var w,v,u,t,s=null,r=e.length
if(A.n.F(r,2)!==0)throw B.Y(B.dN('"positions" length must be even.',s))
w=f.length
if(w*2!==r)throw B.Y(B.dN('"positions" and "colors" lengths must match.',s))
if(!A.pm.gau(e)){$.U()
v=J.v5(A.ik.gaS(f),f.byteOffset,w)
r=$.i1y()[d.a]
w=$.eC.cr()
u=v
t=new B.aXx(B.jO(w,"MakeVertices",[r,e,null,u,null]))}else t=s
return D.i5P(t)},
i5P(d){var w=new D.bUR(d)
w.bFB(d)
return w},
bUR:function bUR(d){this.a=d
this.b=$
this.c=!1},
bUS:function bUS(){},
ikJ(d,e,f){return D.i5Q(d,e,f,null,null)},
cJb:function cJb(d,e){this.a=d
this.b=e},
fQ3(d,e,f,g,h,i){var w,v,u,t=null
if(h==null){w=A.h.b8(e*2)
v=A.h.b8(g*4)
u=B.l(t,t,D.akl(f),t,t,t,t,t,"Roboto",t,t,w/2,t,t,i,t,1.12,!0,t,v/4,t,t,t,t,t,t)
return D.a4L(d,u,A.aU,t,1,1/0)}$.U()
w=B.M()
w.san(h)
w=B.cX(t,t,t,t,t,t,t,t,t,B.l(t,t,t,t,t,t,t,t,"Roboto",t,t,e,t,t,i,w,1.12,!0,t,g,t,t,t,t,t,t),d)
w=B.h2(t,A.cK,t,1,t,w,A.a8,A.ca,t,A.e6,A.cb)
w.nO(1/0)
return w},
mF(d,e,f,g,h,i,j,k,l,m){var w,v,u,t
if(e.length===0||g<1)return 0
w=new D.fPQ(j,f,i,l)
v=D.fQ3(e,g,h,k,w.$1(g),m)
u=v.b.c
if(u>l&&u>0){t=g*l/u
v=D.fQ3(e,t,h,k*l/u,w.$1(t),m)}v.a5(d,new B.m(f.a-v.b.c*i,f.b))
w=v.b.a.c
return w.gb4(w)},
hQJ(d,e,f,g,h,i,j,k,l){var w,v,u=null,t=A.h.b8(g*2)
t=B.l(u,u,D.akl(h),u,u,u,u,u,"Roboto",u,u,t/2,u,u,l,u,1.25,!0,u,u,u,u,u,u,u,u)
w=j===0
v=D.a4L(e,t,w?A.aU:A.K,"\u2026",k,i)
t=f.a
t=w?t:t-i/2
v.a5(d,new B.m(t,f.b))
t=v.b.a.c
return t.gb4(t)},
Hy(d,e,f,g,h){var w,v,u,t=null
if(g<1)return
w=B.lF(e.a)
v=A.h.b8(g*2)
u=D.a4L(w,B.l(t,t,D.akl(h),t,t,t,t,t,e.b,t,t,v/2,t,t,t,t,1,!0,t,t,t,t,t,t,t,t),A.aU,t,1,1/0)
v=u.b
w=v.c
v=v.a.c
u.a5(d,f.aI(0,new B.m(w/2,v.gb4(v)/2)))},
iuJ(d,e){var w=A.h.a1(d,e).split("."),v=B.of(w[0],B.ag("\\B(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new D.fJu(),null)
return w.length>1?v+"."+w[1]:v},
bH6(d,e,f,g){var w,v
if(e<=0)return
w=d.c
J.bs(w.save())
v=f.d-f.b
w.clipRect(B.hF(f.cu(v*0.08)),$.le()[1],!0)
w.translate(0,(1-A.cn.aB(0,A.h.D(e,0,1)))*v*1.05)
g.$0()
w.restore()},
iyq(a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=a1.a,j=a1.b,i=0+k,h=new B.a5(0,0,i,0+j),g=$.U(),f=B.M(),e=a2.d,d=B.ap(e,A.v,0.05)
d.toString
w=B.ap(e,A.v,0.55)
w.toString
v=x.O
f.san(new B.bW(C.b73,1.25,A.w,l,0,B.a([d,w,C.bpw],v),A.vT,l).az(0,h))
a0.aE(h,f)
u=Math.sin(a3*0.35)*k*0.04
t=new B.aK(g.r,A.ak,l,l,B.a([],x.v))
t.E(new B.b_(k*0.52+u,0))
t.E(new B.aq(k*0.7+u,0))
t.E(new B.aq(k*0.98,j))
t.E(new B.aq(k*0.34,j))
t.E(new B.bA())
g=B.M()
g.san(new B.a7(A.aY,A.b2,A.w,B.a([A.c.j(0.1),A.c.j(0)],v),l,l).az(0,h))
a0.af(t,g)
s=j*0.8
g=s+(j-s)
f=B.M()
f.san(new B.a7(A.aY,A.b2,A.w,B.a([B.ap(e,A.v,0.6).j(0.85),A.v],v),l,l).az(0,new B.a5(0,s,i,g)))
a0.aE(new B.a5(0,s,i,g),f)
f=s-1
g=B.M()
e=a2.e
g.san(new B.a7(A.a5,A.a9,A.w,B.a([A.L,e.j(0.55),A.L],v),l,l).az(0,new B.a5(0,s,i,s+2)))
a0.aE(new B.a5(0,f,i,f+2),g)
r=a1.gdm()>=300
q=new B.e8()
q.cY(a4*7+3)
for(i=a3*1.3,g=a3*k*0.012,f=k*1.1,d=k*0.05,p=0;p<9;++p){w=A.h.F(q.ai()*k+g*(0.5+q.ai()),f)
v=q.ai()
o=j*(0.025+q.ai()*0.05)
n=(p&1)===0?e:A.c
m=new B.ar(A.V,A.R,A.X,A.Y,A.W)
m.r=n.j(0.06+0.08*(0.5+0.5*Math.sin(i+p))).gp(0)
if(r)m.y=new B.h5(A.G,o*0.5)
a0.P(new B.m(w-d,v*j*0.72),o,m)}},
hOs(d,e,f,g,h,i){var w
$.U()
w=B.M()
w.r=A.v.j(h).gp(0)
if(i)w.y=new B.h5(A.G,g*0.6)
d.c6(B.c1(e,g,f),w)},
hu5(d,e,f,g){var w=B.dA(),v=w.a
v.$flags&2&&B.ak(v)
v[11]=1/(d*2.6)
w.fP(e)
w.kc(f)
w.el(0,0,g,1)
return w},
ivE(d,e,f,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=f*0.49,i=j*0.17,h=B.bx(B.c1(A.J,f,j),new B.aP(i,i)),g=j*0.085
$.U()
w=B.M()
i=h.a
v=h.b
u=h.c
t=h.d
w.san(C.cea.az(0,new B.a5(i,v,u,t)))
for(s=d.c,r=e.a,q=e.b,p=6;p>=1;--p){J.bs(s.save())
s.translate(r,q)
o=D.hu5(f,a0,a1,g*p/6)
s.concat(B.bKj(B.Eh(o.a)))
d.aq(h,w)
s.restore()}J.bs(s.save())
s.translate(r,q)
d.aB(0,D.hu5(f,a0,a1,0).a)
r=$.U()
q=B.M()
q.r=C.bjJ.gp(0)
d.aq(h,q)
q=h.cu(-(j*0.006))
o=B.M()
o.b=A.af
o.c=j*0.012
o.san(C.ce2.az(0,new B.a5(i,v,u,t)))
d.aq(q,o)
n=h.cu(-(j*0.035))
J.bs(s.save())
s.clipRRect(B.no(n),$.n0(),!0)
o=n.a
q=n.b
t=n.c
u=n.d
D.ixo(d,new B.a5(o,q,t,u),a2,a3)
v=t-o
m=o+v*(0.2-a0*0.6)
l=new B.aK(r.r,A.ak,k,k,B.a([],x.v))
l.E(new B.b_(m,q))
l.E(new B.aq(m+v*0.45,q))
l.E(new B.aq(m-v*0.15,u))
l.E(new B.aq(m-v*0.6,u))
l.E(new B.bA())
v=B.M()
v.san(new B.a7(A.aY,A.b2,A.w,B.a([A.c.j(0.16),A.c.j(0.02)],x.O),k,k).az(0,new B.a5(o,q,t,u)))
d.af(l,v)
s.restore()
v=j*0.04
v=B.bx(B.c1(new B.m(0,q+j*0.06),j*0.075,j*0.28),new B.aP(v,v))
q=B.M()
q.r=A.v.gp(0)
d.aq(v,q)
s.restore()},
ixo(c3,c4,c5,c6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=1e9,c0=c4.c,c1=c4.a,c2=c0-c1
$.U()
w=B.M()
v=c5.d
u=B.ap(v,A.v,0.72)
u.toString
t=x.O
w.san(new B.a7(A.aY,A.b2,A.w,B.a([C.bvu,u],t),b8,b8).az(0,c4))
c3.aE(c4,w)
w=c4.b
u=c4.d
s=u-w
r=c1+c2
q=new B.a5(c1,w,r,w+s*0.3)
p=B.M()
o=c5.e
p.san(new B.a7(A.ax,A.aC,A.w,B.a([v,o],t),b8,b8).az(0,q))
c3.aE(q,p)
p=c2*0.1
n=B.M()
n.r=A.c.j(0.08).gp(0)
c3.P(new B.m(r-p,w+c2*0.12),c2*0.42,n)
n=c2*0.045
D.mF(c3,"9:41",new B.m(c1+c2*0.09,w+c2*0.035),n,A.c,0,b8,0,b9,A.C)
r=c2*0.06
D.Hy(c3,C.bVF,new B.m(c0-p,w+r),r,A.c)
c0=c2*0.07
m=c1+c0
l=s*0.085
k=w+l
j=c2*0.17
i=c2*0.05
h=B.bx(new B.a5(m,k,m+j,k+j),new B.aP(i,i))
j=B.M()
j.r=A.c.j(0.22).gp(0)
c3.aq(h,j)
D.Hy(c3,c5.c,h.gbD(),c2*0.11,A.c)
j=h.c+i
k=h.b
D.mF(c3,c5.y,new B.m(j,k+c2*0.012),c0,A.c,0,b8,0,c2*0.62,A.u)
D.mF(c3,"NGMY",new B.m(j,k+c2*0.095),n,A.ab,0,b8,c2*0.006,b9,A.C)
c1+=r
w+=s*0.215
k=c1+c2*0.88
g=B.bx(new B.a5(c1,w,k,w+s*0.165),new B.aP(r,r))
w=g.eO(new B.m(0,c2*0.015))
j=B.M()
j.r=A.v.j(0.25).gp(0)
c3.aq(w,j)
j=B.M()
j.r=A.c.gp(0)
c3.aq(g,j)
f=A.cn.aB(0,A.h.D((c6-1)/2.6,0,1))
r=g.a+r
j=g.b
w=g.d
c0=w-j
D.mF(c3,c5.as,new B.m(r,j+c0*0.16),c2*0.042,A.ao,0,b8,0,c2*0.6,A.O)
m=D.iuJ(c5.z*f,c5.at)
D.mF(c3,B.aD(c5.Q,"#",m),new B.m(r,j+c0*0.42),p,A.a_,0,b8,0,c2*0.58,A.u)
r=g.c-c2*0.25
j+=c0*0.32
e=B.bx(new B.a5(r,j,r+c2*0.2,j+c0*0.36),new B.aP(i,i))
c0=B.M()
c0.r=B.ap(o,A.c,0.75).gp(0)
c3.aq(e,c0)
c0=e.gbD()
j=B.ap(v,A.v,0.1)
j.toString
D.Hy(c3,A.mI,c0,c2*0.065,j)
d=w+s*0.04
a0=s*0.088
for(c0=a0+s*0.022,w=c5.ax,r=c3.c,p=a0*0.55,m=a0*0.33,j=a0*0.38,a1=a0*1.05,a2=c2*0.03,a3=c2*0.46,a4=c2*0.04,a5=c2*0.028,a6=c2*0.046,a7=c2*0.26,a8=0;a8<3;++a8){a9=w[a8]
b0=A.cn.aB(0,A.h.D(A.h.D((c6-(1.3+a8*0.35))/0.5,0,1),0,1))
if(b0>0){J.bs(r.save())
r.translate((1-b0)*c2*0.6,0)
b1=B.bx(new B.a5(c1,d,k,d+a0),new B.aP(n,n))
$.U()
b2=new B.ar(A.V,A.R,A.X,A.Y,A.W)
b2.r=A.c.j(0.075*b0).gp(0)
c3.aq(b1,b2)
b2=b1.a
b3=b2+p
b4=b1.b
b4+=(b1.d-b4)/2
b5=new B.ar(A.V,A.R,A.X,A.Y,A.W)
b5.r=o.j(0.22).gp(0)
c3.P(new B.m(b3,b4),m,b5)
b5=B.ap(o,A.c,0.2)
b5.toString
D.Hy(c3,a9.a,new B.m(b3,b4),j,b5)
D.mF(c3,a9.b,new B.m(b2+a1,b4-a2),i,A.c,0,b8,0,a3,A.O)
b2=B.ap(o,A.c,0.3)
b2.toString
D.mF(c3,a9.c,new B.m(b1.c-a4,b4-a5),a6,b2,1,b8,0,a7,A.C)
r.restore()}d+=c0}b6=A.h.D((c6-5.2)/0.15,0,1)*(1-A.h.D((c6-5.45)/0.2,0,1))
c0=c2*0.08
b7=B.bx(B.c1(new B.m(c4.gbD().a,u-l),s*0.075*(1-b6*0.08),c2*0.8*(1-b6*0.05)),new B.aP(c0,c0))
$.U()
c0=B.M()
s=b7.a
l=b7.c
c0.san(new B.a7(A.a5,A.a9,A.w,B.a([v,o],t),b8,b8).az(0,new B.a5(s,b7.b,l,b7.d)))
c3.aq(b7,c0)
D.mF(c3,"Open NGMY",new B.m(b7.gbD().a,b7.gbD().b-c2*0.033),c2*0.052,A.c,0.5,b8,0,(l-s)*0.85,A.u)
if(b6>0){c0=b7.gbD()
c1=B.M()
c1.r=A.c.j(0.25*(1-b6)).gp(0)
c3.P(c0,i+b6*c2*0.3,c1)}},
fEr(a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="NGMY",a4=1e9
switch(a6.ay.a){case 0:w=B.c0(A.J,a7)
$.U()
v=B.M()
v.san(C.eT6.az(0,w))
a5.c6(w,v)
v=B.M()
v.b=A.af
v.c=a7*0.05
v.r=C.aiy.j(0.7).gp(0)
a5.P(A.J,a7*0.82,v)
for(v=a7*0.02,u=0;u<40;++u){t=u/40*3.141592653589793*2
s=Math.cos(t)
r=Math.sin(t)
q=Math.cos(t)
p=Math.sin(t)
o=new B.ar(A.V,A.R,A.X,A.Y,A.W)
o.c=v
o.r=C.aiy.j(0.5).gp(0)
a5.ah(new B.m(s*a7*0.9,r*a7*0.9),new B.m(q*a7*0.97,p*a7*0.97),o)}n=a8?a3:a6.ch
v=n.length
if(v<=1)m=a7*0.95
else m=v<=3?a7*0.5:a7*0.36
v=-m*0.56
s=a7*1.4
D.mF(a5,n,new B.m(0,v+a7*0.03),m,A.tq.j(0.7),0.5,a2,0,s,A.u)
D.mF(a5,n,new B.m(0,v),m,C.bnT,0.5,a2,0,s,A.u)
break
case 2:w=B.c0(A.J,a7)
$.U()
v=B.M()
v.san(E.aYo.az(0,w))
a5.c6(w,v)
l=B.c0(A.J,a7*0.84)
v=B.M()
s=a6.e
r=B.ap(s,A.c,0.35)
r.toString
q=a6.d
p=B.ap(q,A.v,0.25)
p.toString
v.san(new B.bW(A.n1,0.5,A.w,a2,0,B.a([r,s,p],x.O),A.xT,a2).az(0,l))
a5.c6(l,v)
v=B.M()
v.b=A.af
v.c=a7*0.025
v.r=A.c.j(0.35).gp(0)
a5.P(A.J,a7*0.72,v)
if(a8)D.mF(a5,a3,new B.m(0,-a7*0.2),a7*0.38,A.c,0.5,a2,a7*0.02,a7*1.3,A.u)
else{v=a6.a
s=v==null
r=s?a6.c:v
p=a7*0.95
D.Hy(a5,r,new B.m(0,a7*0.03),p,B.ap(q,A.v,0.45).j(0.35))
D.Hy(a5,s?a6.c:v,A.J,p,A.c)}break
case 1:k=B.c1(A.J,a7*1.9,a7*3)
v=a7*0.16
j=B.bx(k,new B.aP(v,v))
if(a8){$.U()
s=B.M()
r=a6.d
q=B.ap(r,A.v,0.5)
q.toString
r=B.ap(r,A.v,0.75)
r.toString
s.san(new B.a7(A.ax,A.aC,A.w,B.a([q,r],x.O),a2,a2).az(0,k))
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
a5.aE(new B.a5(s,i,s+g,i+f),e)
e=g*0.08
s+=e
p=r+p*0.5
r=a7*0.03
r=B.bx(new B.a5(s,p,s+g*0.55,p+o),new B.aP(r,r))
o=B.M()
o.r=A.c.j(0.9).gp(0)
a5.aq(r,o)
D.mF(a5,"ngmy.org",new B.m(h-e,q-f),v,A.ab,1,a2,0,a4,A.O)
return}$.U()
v=B.M()
s=B.ap(a6.d,A.v,0.15)
s.toString
v.san(new B.a7(A.ax,A.aC,A.w,B.a([s,a6.e],x.O),a2,a2).az(0,k))
a5.aq(j,v)
v=a5.c
J.bs(v.save())
v.clipRRect(B.no(j),$.n0(),!0)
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
D.Hy(a5,a6.c,new B.m(s-v*0.12,r+o*0.2),a7*0.32,A.c.j(0.9))
p+=v*0.08
s=r+o*0.38
q=a7*0.06
d=B.bx(new B.a5(p,s,p+a7*0.48,s+a7*0.36),new B.aP(q,q))
q=B.M()
s=d.a
h=d.b
g=d.c
f=d.d
q.san(C.awl.az(0,new B.a5(s,h,g,f)))
a5.aq(d,q)
q=d.gbD()
e=d.gbD()
a0=B.M()
a0.r=C.aiN.gp(0)
a1=a7*0.012
a0.c=a1
a5.ah(new B.m(s,q.b),new B.m(g,e.b),a0)
a0=d.gbD()
e=d.gbD()
q=B.M()
q.r=C.aiN.gp(0)
q.c=a1
a5.ah(new B.m(a0.a,h),new B.m(e.a,f),q)
D.Hy(a5,A.a4Q,new B.m(g+a7*0.25,d.gbD().b),a7*0.28,A.ab)
D.mF(a5,"\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  2026",new B.m(p,r+o*0.64),a7*0.17,A.c.j(0.9),0,a2,a7*0.02,a4,A.O)
D.mF(a5,a6.ch,new B.m(p,r+o*0.8),a7*0.15,A.c,0,a2,i,v*0.6,A.u)
break}},
irT(d,e,f,g,h,i){var w,v,u,t,s=null,r=g.ay,q=r===C.Ve,p=q?f*0.06:f*0.16,o=Math.cos(h),n=$.U(),m=B.M()
switch(r.a){case 0:r=A.CS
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
w.E(new B.ju(B.bx(B.c1(A.J,f*1.9,f*3),new B.aP(r,r))))}else{w=new B.aK(n,A.ak,s,s,B.a([],r))
w.E(new B.jP(B.c0(A.J,f)))}v=new D.fEs(d,e,f,h)
r=B.a([],x.n)
for(u=1;u<8;++u)r.push(p*u/8)
if(o>=0){v.$2(p,new D.fEt(d,g,f))
for(q=x.Q,r=new B.dn(r,q),r=new B.bQ(r,r.gI(0),q.k("bQ<aj.E>")),q=q.k("aj.E");r.A();){o=r.d
if(o==null)o=q.a(o)
v.$2(o,new D.fEu(d,w,m))}v.$2(0,new D.fEv(d,g,f,i,w))}else{v.$2(0,new D.fEw(d,g,f))
for(q=r.length,t=0;t<r.length;r.length===q||(0,B.I)(r),++t)v.$2(r[t],new D.fEx(d,w,m))
v.$2(p,new D.fEy(d,g,f))}},
hQC(a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(w=a1.a,v=a1.b-a2*0.22,u=a4*1.4,t=a2*0.07,s=a3.e,r=a3.d,q=x.O,p=a3.ax,o=a4*0.7,n=0;n<3;++n){m=o+n*3.141592653589793*2/3
l=Math.sin(m)
if(l<0!==a5)continue
k=w+Math.cos(m)*a2*0.4
j=v+n*a2*0.2+Math.sin(u+n)*a2*0.025
i=new B.m(k,j)
h=t*(0.85-l*0.25)
g=B.c0(i,h)
$.U()
f=new B.ar(A.V,A.R,A.X,A.Y,A.W)
f.r=A.v.j(0.25).gp(0)
a0.P(new B.m(k+0,j+h*0.25),h,f)
f=new B.ar(A.V,A.R,A.X,A.Y,A.W)
e=B.ap(s,A.c,0.55)
e.toString
d=B.ap(r,A.v,0.35)
d.toString
f.san(new B.bW(A.MX,0.5,A.w,null,0,B.a([e,s,d],q),A.xT,null).az(0,g))
a0.c6(g,f)
D.Hy(a0,p[n].a,i,h,A.c)
f=-h
f=B.c1(new B.m(k+f*0.32,j+f*0.48),h*0.32,h*0.7)
j=new B.ar(A.V,A.R,A.X,A.Y,A.W)
j.r=A.c.j(0.45).gp(0)
a0.c6(f,j)}},
hy9(f2,f3,f4,f5,f6,f7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9=null,f0=1e9,f1={}
f1.a=f5
w=A.n.F(f4,14)
v=C.TB[w]
u=f3.a
t=f3.b
if(u<=0||t<=0)return
f5=f1.a=A.h.D(f5,0,10)
s=f2.c
J.bs(s.save())
r=0+u
q=0+t
s.clipRect(B.hF(new B.a5(0,0,r,q)),$.le()[1],!0)
if(f3.gdm()<180){r=f3.gdm()
s.restore()
D.hUU(f2,new B.e2(["ad",w,f6,u,t]),f3,f5+w*1000,new D.haN(f1,180/r,u,t,f4,f6))
return}p=f3.gdm()>=300
D.iyq(f2,f3,v,f5,f4,!0)
o=u>=t*1.15
n=o?t:Math.min(t*0.62,u*1.05)
m=o?u*0.07:u/2
l=o?0:0.5
k=o?u*0.42:u*0.88
j=o?t*0.22:t*0.63
i=o?new B.m(u*0.73,t*0.47):new B.m(u/2,t*0.33)
h=o?t*0.8:Math.min(t*0.5,u*0.6/0.49)
g=f7==null
f=g?0:A.em.aB(0,A.h.D(f7.b/1.1,0,1))*3.141592653589793*2
e=Math.sin(f5*1.1)
if(f5<6.9){d=A.cn.aB(0,A.h.D(A.h.D(f5/1.1,0,1),0,1))
a0=A.dS.aB(0,A.h.D((f5-3.2)/0.9,0,1))
a1=A.pW.aB(0,A.h.D((f5-6.3)/0.6,0,1))
a2=i.a+(1-d)*u*0.45+a1*u*0.7
a3=i.b+Math.sin(f5*1.6)*h*0.012
a4=h*(1+a0*0.06)
a5=new B.m(a2,a3)
D.hOs(f2,new B.m(a2,a3+a4*0.55),a4*0.62,a4*0.07,0.5,p)
D.hQC(f2,a5,a4,v,f5,!1)
D.ivE(f2,a5,a4,-1.15+d*0.73+a0*0.3+a1*0.9+e*0.05+f,0.07-a0*0.03,v,f5)
D.hQC(f2,a5,a4,v,f5,!0)}if(f5>=6.2&&f5<8.9){a6=A.em.aB(0,A.h.D((f5-6.4)/0.7,0,1))
a7=A.pW.aB(0,A.h.D((f5-8.4)/0.45,0,1))
e=v.ay
a8=e===C.Ve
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
b6.san(new B.bW(A.z,0.5,A.w,e9,0,B.a([v.e.j(0.35*a6),A.L],b7),e9,e9).az(0,B.c0(a5,b5)))
f2.P(a5,b5,b6)
D.hOs(f2,new B.m(b1,b2+n*0.33),a9*2.2,a9*0.25,0.45*a6,p)
D.irT(f2,a5,a9,v,(1-a6)*3.141592653589793*1.5+b0*0.35+f+a7*3.141592653589793,A.h.D((f5-7.2)/0.9,0,1))
if(!a8){b8=A.cn.aB(0,A.h.D(A.h.D((f5-7)/0.4,0,1),0,1))*(1-a7)
if(b8>0){b9=B.bx(B.c1(new B.m(b1,b4+a9*1.28),n*0.075,a9*1.9*b8),new B.aP(b3,b3))
a8=b9.eO(new B.m(0,n*0.008))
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
b0.san(new B.a7(A.a5,A.a9,A.w,B.a([b1,a8,b2],b7),e9,e9).az(0,new B.a5(b3,b9.b,b4,b9.d)))
f2.aq(b9,b0)
if(b8>0.6){e=e===C.a9B?A.a.eu(v.b,"NGMY ","").toUpperCase():v.ch
D.mF(f2,e,new B.m(b9.gbD().a,b9.gbD().b-n*0.025),n*0.042,A.c,0.5,e9,n*0.004,(b4-b3)*0.86,A.u)}}}}}e=v.e
a8=B.ap(e,A.c,0.25)
a8.toString
c0=n*(o?0.105:0.095)
if(f5<3.3){c1=1-A.h.D((f5-3)/0.3,0,1)
D.bH6(f2,A.h.D((f5-0.2)/0.4,0,1)*c1,new B.a5(0,j,r,j+n*0.05),new D.haO(f2,v,m,j,n,a8,k,l))
c2=j+n*0.07
a8=c0*1.15
D.bH6(f2,A.h.D((f5-0.45)/0.5,0,1)*c1,new B.a5(0,c2,r,c2+a8),new D.haP(f2,v,m,c2,c0,k,l))
c3=c2+c0*1.18
D.bH6(f2,A.h.D((f5-0.85)/0.5,0,1)*c1,new B.a5(0,c3,r,c3+a8),new D.haQ(f2,v,m,c3,c0,k,l))
c4=c3+c0*1.35
c5=n*0.22*(A.cn.aB(0,A.h.D(A.h.D((f5-1.3)/0.6,0,1),0,1))*c1)
a8=o?m:m-c5/2
b0=n*0.004
b0=B.bx(new B.a5(a8,c4,a8+c5,c4+n*0.008),new B.aP(b0,b0))
$.U()
a8=B.M()
a8.r=e.gp(0)
f2.aq(b0,a8)}else if(f5<6.5){c1=1-A.h.D((f5-6.2)/0.3,0,1)
D.bH6(f2,A.h.D((f5-3.3)/0.4,0,1)*c1,new B.a5(0,j,r,j+n*0.05),new D.haR(f2,v,m,j,n,a8,k,l))
c4=j+n*0.07
c6=A.h.D((f5-3.45)/0.5,0,1)*c1
if(c6>0){J.bs(s.save())
s.translate(0,(1-A.cn.aB(0,A.h.D(c6,0,1)))*n*0.04)
a8=o?0.05:0.046
c7=D.hQJ(f2,v.w,new B.m(m,c4),n*a8,A.c.j(c6),k,l,2,A.O)
s.restore()}else c7=n*0.12
a8=n*0.04
c8=c4+Math.max(c7,n*0.06)+a8
for(b0=n*0.075,b1=v.x,b2=v.d,c9=k-a8*1.8,b3=a8*0.55,b4=m+b3,b5=a8*0.62,b6=a8*0.8,b7=a8*1.6,d0=m+b7,d1=k-b7,d2=0;d2<3;++d2){d3=A.cn.aB(0,A.h.D(A.h.D((f1.a-(3.9+d2*0.3))/0.4,0,1),0,1))*c1
if(d3>0){d4=0.92*d3
d5=(1-d3)*n
if(o){d6=c8+b5
$.U()
d7=new B.ar(A.V,A.R,A.X,A.Y,A.W)
d7.r=e.gp(0)
f2.P(new B.m(b4,d6),b3*d3,d7)
d7=B.ap(b2,A.v,0.4)
d7.toString
D.Hy(f2,A.h3,new B.m(b4,d6),b6*d3,d7)
J.bs(s.save())
s.translate(d5*0.05,0)
D.mF(f2,b1[d2],new B.m(d0,c8),a8,A.c.j(d4),0,e9,0,c9,A.O)
s.restore()}else{d8=m-(Math.min(D.fQ3(b1[d2],a8,A.c,0,e9,A.O).b.c,d1)+b7)/2
d9=c8+d5*0.03
d5=d8+b3
d6=d9+b5
$.U()
d7=new B.ar(A.V,A.R,A.X,A.Y,A.W)
d7.r=e.j(d3).gp(0)
f2.P(new B.m(d5,d6),b3,d7)
D.Hy(f2,A.h3,new B.m(d5,d6),b6,B.ap(b2,A.v,0.4).j(d3))
D.mF(f2,b1[d2],new B.m(d8+b7,d9),a8,A.c.j(d4),0,e9,0,d1,A.O)}}c8+=b0}}else if(f5<8.6){c1=1-A.h.D((f5-8.3)/0.3,0,1)
D.bH6(f2,A.h.D((f5-6.6)/0.4,0,1)*c1,new B.a5(0,j,r,j+n*0.05),new D.haS(f2,v,m,j,n,a8,k,l))
d3=A.h.D((f5-6.8)/0.5,0,1)*c1
if(d3>0){J.bs(s.save())
s.translate(0,(1-A.cn.aB(0,A.h.D(d3,0,1)))*n*0.05)
a8=o?0.085:0.075
b0=A.c.j(d3)
b1=o?3:2
D.hQJ(f2,v.CW,new B.m(m,j+n*0.07),n*a8,b0,k,l,b1,A.u)
s.restore()}}a8=f1.a
if(a8>=8.5){a6=A.h.D((a8-8.5)/0.35,0,1)
$.U()
a8=B.M()
a8.r=A.v.j(0.45*a6).gp(0)
f2.aE(new B.a5(0,0,r,q),a8)
e0=t*(o?0.36:0.38)
e1=A.em.aB(0,A.h.D((f1.a-8.55)/0.5,0,1))
J.bs(s.save())
a8=u/2
s.translate(a8,e0)
f2.bW(0,0.7+0.3*e1)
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
d3=A.em.aB(0,A.h.D((f1.a-8.8)/0.45,0,1))
if(d3>0){b0=n*0.05
e3=B.bx(B.c1(new B.m(a8,b1+n*0.16),n*0.1,Math.min(u*0.6,Math.max(u*0.3,n*0.5))*d3),new B.aP(b0,b0))
e4=B.M()
e4.r=e.j(0.45).gp(0)
if(p)e4.y=new B.h5(A.G,n*0.03)
f2.aq(e3,e4)
b1=B.M()
b3=e3.a
b4=e3.b
b5=e3.c
b6=e3.d
b1.san(new B.a7(A.a5,A.a9,A.w,B.a([v.d,e],b2),e9,e9).az(0,new B.a5(b3,b4,b5,b6)))
f2.aq(e3,b1)
J.bs(s.save())
s.clipRRect(B.no(e3),$.n0(),!0)
b5-=b3
e5=b3-b5*0.3+A.h.D((f1.a-9)/0.9,0,1)*b5*1.6
b3=e5+b5*0.25
b1=B.M()
b1.san(new B.a7(A.a5,A.a9,A.w,B.a([A.c.j(0),A.c.j(0.5),A.c.j(0)],b2),e9,e9).az(0,new B.a5(e5,0,b3,1)))
f2.aE(new B.a5(e5,b4,b3,b4+(b6-b4)),b1)
s.restore()
if(d3>0.7)D.mF(f2,"Open NGMY",new B.m(a8,e3.gbD().b-n*0.03),b0,A.c,0.5,e9,0,b5*0.8,A.u)
D.mF(f2,"ngmy.org",new B.m(a8,b6+n*0.035),n*0.036,A.c.j(0.65*A.h.D(d3,0,1)),0.5,e9,n*0.004,f0,A.O)}}a9=new B.a5(0,0,r,q)
$.U()
e=B.M()
e.san(new B.bW(A.z,0.95,A.w,e9,0,B.a([A.L,A.v.j(0.45)],x.O),E.aDW,e9).az(0,a9))
f2.aE(a9,e)
if(!g&&f7.b<0.7){b8=f7.b/0.7
g=f7.a
e=B.M()
e.b=A.af
a8=1-b8
e.c=n*0.012*a8
e.r=A.c.j(0.8*a8).gp(0)
f2.P(new B.m(g.a*u,g.b*t),n*(0.05+0.3*b8),e)}e6=n*0.035
e7=f6?"Ad "+(w+1)+" of 14":"Ad"
w=e6*0.9
g=D.fQ3(e7,w,A.c,0,e9,A.C).b
e=g.c
g=g.a.c
a8=e6*0.4
e8=B.bx(new B.a5(e6,e6,e6+(e+e6*1.2),e6+(g.gb4(g)+e6*0.5)),new B.aP(a8,a8))
a8=B.M()
a8.r=A.bw.j(0.95).gp(0)
f2.aq(e8,a8)
D.mF(f2,e7,new B.m(e8.a+e6*0.6,e8.b+e6*0.25),w,A.ay,0,e9,0,f0,A.C)
w=n*0.012
a8=t-w
w=a8+w
g=B.M()
g.r=A.c.j(0.2).gp(0)
f2.aE(new B.a5(0,a8,r,w),g)
g=f1.a
e=B.M()
e.r=A.bw.gp(0)
f2.aE(new B.a5(0,a8,0+u*g/10,w),e)
w=f1.a
if(w<0.25)c1=1-w/0.25
else c1=w>9.8?(w-9.8)/0.2:0
if(c1>0){w=B.M()
w.r=A.v.j(A.h.D(c1,0,1)).gp(0)
f2.aE(new B.a5(0,0,r,q),w)}s.restore()},
aqU:function aqU(d,e){this.a=d
this.b=e},
i9:function i9(d,e,f){this.a=d
this.b=e
this.c=f},
t9:function t9(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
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
b1M:function b1M(d,e){this.a=d
this.b=e},
fPQ:function fPQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fJu:function fJu(){},
fEs:function fEs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fEt:function fEt(d,e,f){this.a=d
this.b=e
this.c=f},
fEu:function fEu(d,e,f){this.a=d
this.b=e
this.c=f},
fEv:function fEv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fEw:function fEw(d,e,f){this.a=d
this.b=e
this.c=f},
fEx:function fEx(d,e,f){this.a=d
this.b=e
this.c=f},
fEy:function fEy(d,e,f){this.a=d
this.b=e
this.c=f},
haN:function haN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
haO:function haO(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
haP:function haP(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
haQ:function haQ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
haR:function haR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
haS:function haS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Jw:function Jw(d,e,f){this.c=d
this.d=e
this.a=f},
c7F:function c7F(d){this.a=d},
iyA(d,e,f,g,h,i){var w=new D.fPI(e,h,!0),v=w.$1(g),u=v.b.c
if(u>i&&u>0)v=w.$1(Math.max(2,g*i/u))
w=v.b
u=w.c
w=w.a.c
v.a5(d,f.aI(0,new B.m(u/2,w.gb4(w)/2)))},
MQ(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n,m,l,k
if(j<=0)return
w=new D.haM(e,f,g)
v=A.h.cC(22*A.h.D(j,0,1))
for(u=i-h,t=e,s=1;s<=v;++s,t=q){r=Math.min(s/22,A.h.D(j,0,1))
q=w.$1(r)
$.U()
p=new B.ar(A.V,A.R,A.X,A.Y,A.W)
p.b=A.af
o=p.c=h+u*r
p.r=A.r7.gp(0)
p.d=A.bI
d.ah(t,q,p)
p=-o*0.18
n=q.a
m=q.b
l=B.ap(A.r7,A.c,0.18)
l.toString
k=new B.ar(A.V,A.R,A.X,A.Y,A.W)
k.b=A.af
k.c=o*0.28
k.r=l.gp(0)
k.d=A.bI
d.ah(new B.m(t.a+p,t.b+0),new B.m(n+p,m+0),k)}},
fPI:function fPI(d,e,f){this.a=d
this.b=e
this.c=f},
haM:function haM(d,e,f){this.a=d
this.b=e
this.c=f},
htq(d,e,f,g,h,i){var w=new D.fG1(e,h,!0,0),v=w.$1(g),u=v.b.c
if(u>i&&u>0)v=w.$1(Math.max(2,g*i/u))
w=v.b
u=w.c
w=w.a.c
v.a5(d,f.aI(0,new B.m(u/2,w.gb4(w)/2)))},
MR(d,e,f,g,h,i){var w=h==null,v=w?A.n.F(A.h.bb(f/10),14):h,u=A.h.F(f,10)
D.hy9(d,e,v,u,g||w,i)},
MS(d,e,f,g,h,i){var w,v=d.c
J.bs(v.save())
v.clipRect(B.hF(new B.a5(0,0,0+e.a,0+e.b)),$.le()[1],!0)
w=C.iA[A.n.F(f,8)].e
if(w===-2)D.ioO(d,e,g)
else if(w===-1)D.MR(d,e,g,!0,h,i)
else D.MR(d,e,g,!1,w,i)
v.restore()},
ioO(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=e.a,j=e.b,i=new B.W(Date.now(),0,!1),h=0+k,g=0+j
$.U()
w=B.M()
w.san(C.ccY.az(0,new B.a5(0,0,h,g)))
d.aE(new B.a5(0,0,h,g),w)
w=B.M()
w.r=A.bD.gp(0)
d.aE(new B.a5(0,0,h,0+j*0.15),w)
D.htq(d,A.ph[B.bM(i)-1]+" "+B.bD(i),new B.m(k/2,j*0.075),j*0.08,A.c,k*0.9)
v=k/7
for(h=j*0.21,g=j*0.05,u=0;u<7;++u)D.htq(d,C.dK4[u],new B.m(v*(u+0.5),h),g,A.aE,9999)
t=B.c3(B.bD(i),B.bM(i),1,0,0,0,0,0)
s=B.bY(B.c3(B.bD(i),B.bM(i)+1,0,0,0,0,0,0))
r=B.m2(t)-1
q=j*0.74/A.h.cC((r+s)/7)
for(h=j*0.26,g=f*3,p=1;p<=s;++p){o=r+p-1
n=new B.m(v*(A.n.F(o,7)+0.5),h+q*(A.n.ao(o,7)+0.5))
if(p===B.bY(i)){w=Math.min(v,q)
m=A.aH.j(0.5+0.2*Math.sin(g))
$.U()
l=new B.ar(A.V,A.R,A.X,A.Y,A.W)
l.r=m.gp(0)
d.P(n,w*0.42,l)}w=Math.min(v,q)
m=p===B.bY(i)?A.c:A.ab
D.htq(d,""+p,n,w*0.42,m,9999)}},
fG1:function fG1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
wR:function wR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
haY(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.a
if(j<=0||e.b<=0)return
if(e.gdm()<180){w=e.gdm()
v=h<3
u=v?h:g
D.hUU(d,new B.bv5(["tv",f,i,a0,j,e.b,v]),e,u,new D.haZ(180/w,e,f,g,h,i,a1,a0))
return}w=d.c
J.bs(w.save())
u=e.b
t=0+j
s=0+u
w.clipRect(B.hF(new B.a5(0,0,t,s)),$.le()[1],!0)
if(h<3){$.U()
r=B.M()
r.r=C.a_f.gp(0)
d.aE(new B.a5(0,0,t,s),r)
if(h<0.5)t=h/0.5
else t=h>2.4?(3-h)/0.6:1
q=A.h.D(t,0,1)
t=e.er(A.J)
s=e.gdm()
r=B.M()
r.san(new B.bW(A.z,0.5,A.w,k,0,B.a([A.aH.j(0.35*q),A.L],x.O),k,k).az(0,B.c0(e.er(A.J),e.gdm()*0.5)))
d.P(t,s*0.5,r)
D.aTg(d,"NGMY",new B.m(0,u*0.36),u*0.2,A.c.j(q),A.K,u*0.03,j)
D.aTg(d,"T V",new B.m(0,u*0.6),u*0.08,A.aH.j(q),A.K,u*0.05,j)
r=j*0.3
s=u*0.78
t=B.M()
t.r=A.aH.j(q).gp(0)
d.aE(new B.a5(r,s,r+j*0.4*(h/3),s+3),t)}else if(i>=0){D.MS(d,e,i,g,a0,a1)
p=C.iA[A.n.F(i,8)].e
if(p!==-2){if(p>=0)o=p
else o=a0==null?A.n.F(A.h.bb(g/10),14):a0
D.hNc(d,e,"ADS  \xb7  "+C.TB[A.n.F(o,14)].b)}}else{n=A.h.D((h-3)/0.5,0,1)
m=A.n.F(f,10)
l=C.aMe.h(0,m)
if(m===0)D.iyU(d,e,g)
else if(l==null)D.iLg(d,e,g)
else D.hy9(d,e,D.hWA(l),A.h.F(g,10),!1,a1)
D.hNc(d,e,"CH "+(m+1)+"  \xb7  "+C.U5[m].a)
if(n<1){$.U()
r=B.M()
r.r=A.c.j(0.6*(1-n)).gp(0)
d.aE(new B.a5(0,0,t,s),r)}}t=new B.aK($.U().r,A.ak,k,k,B.a([],x.v))
t.E(new B.b_(0,0))
t.E(new B.aq(j*0.45,0))
t.E(new B.aq(0,u*0.5))
t.E(new B.bA())
u=B.M()
u.r=A.c.j(0.04).gp(0)
d.af(t,u)
w.restore()},
aTg(d,e,f,g,h,i,j,k){var w,v=null,u=D.akl(h),t=A.h.b8(g*2)
u=B.l(v,v,u,v,v,v,v,v,v,v,v,t/2,v,v,A.u,v,v,!0,v,j,v,v,v,v,v,v)
t=k==null
w=D.a4L(e,u,i,v,1,t?9999:k)
w.a5(d,f.a6(0,new B.m(i===A.K&&!t?(k-w.b.c)/2:0,0)))},
hNc(d,e,f){var w=e.b,v=e.a,u=v-w*0.34,t=w*0.04,s=w*0.03,r=B.bx(new B.a5(u,t,u+w*0.3,t+w*0.1),new B.aP(s,s))
$.U()
s=B.M()
s.r=A.v.j(0.55).gp(0)
d.aq(r,s)
D.aTg(d,"NGMY",new B.m(r.a+w*0.025,r.b+w*0.012),w*0.07,A.c,A.aU,1,null)
s=w*0.86
u=B.M()
u.r=A.v.j(0.6).gp(0)
d.aE(new B.a5(0,s,0+v,s+w*0.14),u)
D.aTg(d,f,new B.m(t,w*0.885),w*0.075,A.c,A.aU,0,v*0.74-t)},
aSk(d,e,f,g,h,i,j){var w=new D.fDE(e,h,i,j),v=w.$1(g),u=v.b.c,t=f.c-f.a
if(u>t&&u>0)v=w.$1(g*t/u)
w=f.gbD()
u=v.b
t=u.c
u=u.a.c
v.a5(d,w.aI(0,new B.m(t/2,u.gb4(u)/2)))},
iyU(d5,d6,d7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=null,c6=d6.a,c7=d6.b,c8=A.h.F(d7,14),c9=new D.fQa(c8),d0=new D.fQ6(),d1=0+c6,d2=0+c7,d3=$.U(),d4=B.M()
d4.san(C.ce8.az(0,new B.a5(0,0,d1,d2)))
d5.aE(new B.a5(0,0,d1,d2),d4)
w=c6*0.34
v=new D.fQ9(w,c7)
u=v.$2(0,0.5)
d4=c7*0.75
t=B.M()
t.san(new B.bW(A.z,0.5,A.w,c5,0,B.a([A.bO.j(0.55),A.L],x.O),c5,c5).az(0,B.c0(u,d4)))
d5.P(u,d4,t)
s=new B.e8()
s.cY(11)
for(d4=d7*2,r=0;r<26;++r){t=s.ai()
q=s.ai()
p=s.ai()
o=new B.ar(A.V,A.R,A.X,A.Y,A.W)
o.r=A.c.j(0.35+0.4*Math.sin(d4+r)).gp(0)
d5.P(new B.m(t*c6,q*c7*0.45),0.6+p*1.1,o)}for(t=x.v,n=0;n<2;++n){q=B.a([],t)
m=new B.aK(d3.r,A.ak,c5,c5,q)
q.push(new B.b_(0,c7))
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
q=new B.ar(A.V,A.R,A.X,A.Y,A.W)
q.r=(p?C.NP:C.bxk).gp(0)
d5.af(m,q)}j=v.$2(0,0.81)
i=d0.$1(c9.$2(0.2,1.6))
h=d0.$1(c9.$2(2.4,2.6))
for(d3=d7*1.4,g=0;g<8;++g){t=C.aEL[g]
f=t.a
e=t.b
d=Math.sin(d3+f*7)*c7*0.006
q=v.$2(f,e)
p=q.a
q=q.b
t=c7*t.c
o=new B.ar(A.V,A.R,A.X,A.Y,A.W)
o.r=A.i_.gp(0)
d5.P(new B.m(p+d,q+0),t*h,o)
o=v.$2(f,e-0.015)
q=o.a
o=o.b
p=new B.ar(A.V,A.R,A.X,A.Y,A.W)
p.r=A.eu.gp(0)
d5.P(new B.m(q+d,o+0),t*0.82*h,p)}for(d3=c7*0.01,t=j.a,q=j.b,p=q+d3,o=c7*0.015,q+=o,k=c7*0.04,g=0;g<2;++g){a0=F.ht[g]*c7
D.MQ(d5,j,new B.m(t+a0*0.04,p),new B.m(t+a0*0.12,q),k,d3,i)}t=c7*0.085
D.MQ(d5,j,v.$2(0.02,0.7),v.$2(0,0.6),t,c7*0.055,i)
a1=d0.$1(c9.$2(1.8,1.6))
q=c7*0.05
p=c7*0.026
D.MQ(d5,v.$2(0,0.6),v.$2(-0.1,0.55),v.$2(-0.34,0.44),q,p,a1)
D.MQ(d5,v.$2(0,0.6),v.$2(0.1,0.55),v.$2(0.34,0.44),q,p,a1)
a2=d0.$1(c9.$2(3.2,1.3))
p=c7*0.024
a0=c7*0.018
D.MQ(d5,v.$2(-0.34,0.44),v.$2(-0.17,0.33),v.$2(0,0.39),p,a0,a2)
D.MQ(d5,v.$2(0.34,0.44),v.$2(0.17,0.33),v.$2(0,0.39),p,a0,a2)
a3=d0.$1(c9.$2(4.4,1.3))
a0=c7*0.02
p=c7*0.012
D.MQ(d5,v.$2(0,0.39),v.$2(-0.1,0.3),v.$2(-0.17,0.2),a0,p,a3)
D.MQ(d5,v.$2(0,0.39),v.$2(0.1,0.3),v.$2(0.17,0.2),a0,p,a3)
a0=c7*0.016
D.MQ(d5,v.$2(-0.27,0.72),v.$2(-0.14,0.78),v.$2(0,0.7),a0,p,d0.$1(c9.$2(3.6,1)))
D.MQ(d5,v.$2(0.27,0.72),v.$2(0.14,0.78),v.$2(0,0.7),a0,p,d0.$1(c9.$2(3.6,1)))
a4=new B.e8()
a4.cY(5)
for(a0=d7*1.6,a5=d5.c,a6=d7*1.3,a7=h*1.4,a8=c7*0.03,r=0;r<110;++r){a9=C.aEL[A.n.F(r,8)]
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
b3=new B.ar(A.V,A.R,A.X,A.Y,A.W)
b3.r=B.ap(A.bk,A.ek,(Math.sin(d4+r)+1)/2).gp(0)
d5.c6(b2,b3)
a5.restore()}b6=new D.fQ7(c9,d5,d7,c8)
o=c7*0.075
b6.$5(0,"Bibi",v.$2(-0.27,0.72),o,5)
b6.$5(1,"Babu",v.$2(0.27,0.72),o,5.6)
b6.$5(2,"Mama",v.$2(-0.34,0.44),t,6.4)
b6.$5(3,"Baba",v.$2(0.34,0.44),t,7)
b6.$5(4,"Dada",v.$2(-0.17,0.2),o,8)
b6.$5(5,"Kaka",v.$2(0.17,0.2),o,8.6)
b7=new D.fQ8(c9,d7,d5)
b7.$3(v.$2(0,0.7),c7*0.028,5.9)
b7.$3(v.$2(0,0.39),c7*0.035,7.4)
if(c8>9.3)for(t=(c8-9.3)*0.4,r=0;r<7;++r){b8=A.h.F(t+r/7,1)
D.aTg(d5,"\u2665",v.$2(Math.sin(r*2.3+d4)*0.3,0.38-b8*0.3),c7*(0.04+0.02*A.n.F(r,3)),A.i0.j((1-b8)*0.85),A.aU,0,c5)}d4=c6*0.655+(1-d0.$1(c9.$2(1,0.9)))*c6*0.4
t=c7*0.1
a0=d4+c6*0.315
b9=new B.a5(d4,t,a0,t+c7*0.64)
a5=B.bx(b9,new B.aP(q,q))
$.U()
a6=B.M()
a6.r=C.j4.j(0.88).gp(0)
d5.aq(a5,a6)
a6=B.bx(b9,new B.aP(q,q))
a5=B.M()
a5.b=A.af
a5.c=p
a5.r=F.ff.gp(0)
d5.aq(a6,a5)
c0=new D.fQb(b9,c7)
D.aSk(d5,"NGMY",c0.$2(0.13,0.06),c7*0.06,F.ff,!0,p)
D.aSk(d5,"Family",c0.$2(0.2,0.1),t,A.c,!0,0)
D.aSk(d5,"Tree",c0.$2(0.3,0.1),t,A.c,!0,0)
for(r=0;r<3;++r){c1=c9.$2(5.5+r*1.5,0.5)
if(c1<=0)continue
D.aSk(d5,"\u2665 "+C.chH[r],c0.$2(0.43+r*0.075,0.06).eO(new B.m((1-c1)*30,0)),q,A.iL.j(c1),!1,0)}c2=c9.$2(11,0.5)
if(c2>0){c3=B.c1(new B.m(b9.gbD().a,c7*0.67),o,(a0-d4)*0.6*A.em.aB(0,c2))
d4=B.bx(c3,new B.aP(k,k))
$.U()
t=B.M()
t.r=F.ff.gp(0)
d5.aq(d4,t)
if(c2>0.8)D.aSk(d5,"ngmy.org",c3.cu(-d3),q,C.j4,!0,0)}if(c8>11.6){d3=c7*0.82
D.aSk(d5,"Family is everything",new B.a5(0,d3,0+w*2,d3+q),q,A.c.j(A.h.D((c8-11.6)/0.5,0,1)),!0,0)}if(c8<0.4)c4=1-c8/0.4
else c4=c8>13.5?(c8-13.5)/0.5:0
if(c4>0){$.U()
d3=B.M()
d3.r=A.v.j(c4).gp(0)
d5.aE(new B.a5(0,0,d1,d2),d3)}},
hyu(d,e,f,g,h,i){return B.a6(d,!1).ca(B.vK(null,!1,!0,!0,new D.hjA(e,h,g,i,f),A.f2,null,A.q_,new D.hjB(),x.S))},
yF:function yF(d,e){this.a=d
this.b=e},
haZ:function haZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fDE:function fDE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fQa:function fQa(d){this.a=d},
fQ6:function fQ6(){},
fQ9:function fQ9(d,e){this.a=d
this.b=e},
fQ7:function fQ7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fQ8:function fQ8(d,e,f){this.a=d
this.b=e
this.c=f},
fQb:function fQb(d,e){this.a=d
this.b=e},
hjA:function hjA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
hjB:function hjB(){},
YC:function YC(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aIK:function aIK(d,e,f){var _=this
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
_.bz$=e
_.ab$=f
_.c=_.a=null},
f1q:function f1q(d,e,f){this.a=d
this.b=e
this.c=f},
f1h:function f1h(d,e,f){this.a=d
this.b=e
this.c=f},
f1p:function f1p(d){this.a=d},
f1e:function f1e(d,e){this.a=d
this.b=e},
f1d:function f1d(d,e){this.a=d
this.b=e},
f1f:function f1f(d){this.a=d},
f1c:function f1c(d,e){this.a=d
this.b=e},
f1g:function f1g(d,e){this.a=d
this.b=e},
f1w:function f1w(d,e){this.a=d
this.b=e},
f1v:function f1v(d,e){this.a=d
this.b=e},
f1u:function f1u(d){this.a=d},
f1t:function f1t(d){this.a=d},
f1x:function f1x(d){this.a=d},
f1r:function f1r(d,e){this.a=d
this.b=e},
f1s:function f1s(d){this.a=d},
f1o:function f1o(){},
f1j:function f1j(d){this.a=d},
f1k:function f1k(d){this.a=d},
f1l:function f1l(d){this.a=d},
f1m:function f1m(d){this.a=d},
f1i:function f1i(d){this.a=d},
f1n:function f1n(d){this.a=d},
f1b:function f1b(d){this.a=d},
f1a:function f1a(d){this.a=d},
bAI:function bAI(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
aQN:function aQN(){},
ST(d,e,f,g,h,i,j,k,l,m){var w,v,u
if(g<1||e.length===0)return 0
w=new D.fPP(j,e,m,k,h,f,i,l)
v=w.$1(g)
u=v.b.c
if(u>l&&u>0)v=w.$1(g*l/u)
v.a5(d,new B.m(f.a-v.b.c*i,f.b))
w=v.b.a.c
return w.gb4(w)},
aS_(d,e,f,g,h,i,j,k,l){var w,v,u,t,s,r,q,p,o=h/2,n=f-o,m=f+o
o=i/2
w=g-o
v=g+o
u=l+j
o=new D.fB_()
t=x.g
s=o.$1(B.a([e.hm(n,l,w).a,e.hm(m,l,w).a,e.hm(m,u,w).a,e.hm(n,u,w).a],t))
$.U()
r=B.M()
r.r=B.ap(k,A.v,0.28).gp(0)
d.af(s,r)
r=e.b
r===$&&B.d()
q=r<0?m:n
s=o.$1(B.a([e.hm(q,l,w).a,e.hm(q,l,v).a,e.hm(q,u,v).a,e.hm(q,u,w).a],t))
r=B.M()
r.r=B.ap(k,A.v,0.45).gp(0)
d.af(s,r)
p=o.$1(B.a([e.hm(n,u,w).a,e.hm(m,u,w).a,e.hm(m,u,v).a,e.hm(n,u,v).a],t))
t=B.M()
o=B.ap(k,A.c,0.25)
o.toString
t.san(new B.a7(A.ax,A.aC,A.w,B.a([o,k],x.O),null,null).az(0,B.ajk(p.glp().a.getBounds())))
d.af(p,t)},
fCj(d,e,f,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n=null,m=e.hm(f,a5,a0),l=m.a,k=e.hm(f,a5+a2,a0),j=k.a,i=a1*m.b,h=a1*k.b,g=e.c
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
p.E(new B.b_(t,r))
p.E(new B.aq(v,q))
v=i*2
p.E(new B.alr(B.c1(l,v*w,v),3.141592653589793,-3.141592653589793,!1))
p.E(new B.aq(u,r))
p.E(new B.bA())
u=B.M()
u.san(new B.a7(A.a5,A.a9,A.w,a3,M.TG,n).az(0,new B.a5(s,r,g,q)))
d.af(p,u)
g=h*2
o=B.c1(j,g*w,g)
g=B.M()
v=B.ap(a4,A.c,0.4)
v.toString
g.san(new B.bW(A.n1,0.5,A.w,n,0,B.a([v,a4],x.O),n,n).az(0,o))
d.c6(o,g)},
fJw(d){var w,v,u,t,s=A.h.F(d,1)*7.48,r=[1.24,2.5,1.24,2.5]
for(w=0;w<4;++w){v=r[w]
if(s<=v){v=[C.fsg,C.ftR,C.fsn,C.fs4][w].a
u=v[0]
t=v[1]
return new B.y(u+v[2]*s,t+v[3]*s)}s-=v}return C.fj5},
iLg(g1,g2,g3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7=null,f8=1e9,f9=g2.a,g0=g2.b
if(f9<=0||g0<=0)return
w=A.h.F(g3,10)
v=new B.a5(0,0,0+f9,0+g0)
u=g1.c
J.bs(u.save())
u.clipRect(B.hF(v),$.le()[1],!0)
t=$.U()
s=B.M()
s.san(C.eT1.az(0,v))
g1.aE(v,s)
r=g2.gdm()>=120
if(r){q=new B.e8()
q.cY(5)
for(s=g3*f9*0.01,p=g0*0.02,o=0;o<8;++o){n=A.h.F(q.ai()*f9+s,f9)
m=q.ai()
l=q.ai()
k=new B.ar(A.V,A.R,A.X,A.Y,A.W)
k.r=A.aH.j(0.07).gp(0)
k.y=new B.h5(A.G,p)
g1.P(new B.m(n,m*g0*0.5),g0*(0.02+l*0.04),k)}}j=new D.cZk(g2)
j.b=Math.sin(g3*0.32)*0.22
s=0.86+Math.sin(g3*0.21)*0.05
j.c=s
j.d=g0*1.8
j.e=new B.m(f9*0.5,g0*0.5)
i=A.cn.aB(0,A.h.D(A.h.D((w-1.6)/0.5,0,1),0,1))
h=w<2.2?-1:(w-2.2)/3.4
g=h>=0.5828877005347594
f=g?0.75+0.25*Math.abs(Math.sin(g3*9)):0
t=t.r
p=x.v
e=new B.aK(t,A.ak,f7,f7,B.a([],p))
n=x.g
m=x.H
l=B.B(B.a([j.hm(-1.85,-0.09000000000000001,-1.2).a,j.hm(1.85,-0.09000000000000001,-1.2).a,j.hm(1.85,-0.09000000000000001,1.1500000000000001).a,j.hm(-1.85,-0.09000000000000001,1.1500000000000001).a],n),m)
e.E(new B.zJ(l,!0))
d=B.M()
d.r=A.v.j(0.55).gp(0)
if(r)d.y=new B.h5(A.G,g0*0.025)
g1.af(e,d)
l=new B.aK(t,A.ak,f7,f7,B.a([],p))
k=B.B(B.a([j.hm(-1.75,-0.07,-1.05).a,j.hm(1.75,-0.07,-1.05).a,j.hm(1.75,0,-1.05).a,j.hm(-1.75,0,-1.05).a],n),m)
l.E(new B.zJ(k,!0))
k=B.M()
k.r=C.bv4.gp(0)
g1.af(l,k)
a0=new B.aK(t,A.ak,f7,f7,B.a([],p))
t=B.B(B.a([j.hm(-1.75,0,-1.05).a,j.hm(1.75,0,-1.05).a,j.hm(1.75,0,1.05).a,j.hm(-1.75,0,1.05).a],n),m)
a0.E(new B.zJ(t,!0))
t=B.M()
t.san(C.cfn.az(0,B.ajk(a0.glp().a.getBounds())))
g1.af(a0,t)
if(r){a1=B.M()
a1.r=A.bv.j(0.08).gp(0)
a1.c=1
for(a2=-1.75;a2<=1.76;a2+=0.25)g1.ah(j.hm(a2,0,-1.05).a,j.hm(a2,0,1.05).a,a1)
for(a3=-1.05;a3<=1.06;a3+=0.25)g1.ah(j.hm(-1.75,0,a3).a,j.hm(1.75,0,a3).a,a1)}for(t=[C.fjT,C.fhg,C.fdg,C.feV],n=t.length,a4=0;a4<n;++a4){m=t[a4]
a5=j.hm(m.a,0,m.b)
a6=a5.a
a7=a5.b
a8=Math.sin(s)*0.55+0.1
m=a7*0.12
m=B.c1(a6,m*a8,m)
$.U()
l=new B.ar(A.V,A.R,A.X,A.Y,A.W)
l.r=E.Hx.gp(0)
g1.c6(m,l)
l=a7*0.06
l=B.c1(a6,l*a8,l)
m=new B.ar(A.V,A.R,A.X,A.Y,A.W)
m.r=C.a_f.gp(0)
g1.c6(l,m)}t=$.U()
s=B.a([],p)
a9=new B.aK(t.r,A.ak,f7,f7,s)
for(o=0;o<=120;++o){b0=D.fJw(o/120)
a6=j.hm(b0.a,0.004,b0.b).a
t=a6.a
n=a6.b
if(o===0){t=new B.b_(t,n)
s.push(t)
n=a9.f
if(n!=null)t.aj(n)
a9.ac()}else{t=new B.aq(t,n)
s.push(t)
n=a9.f
if(n!=null)t.aj(n)
a9.ac()}}b1=j.hm(0,0,0).b
$.U()
t=B.M()
t.b=A.af
t.c=b1*0.07
t.e=A.dR
t.r=C.btU.gp(0)
g1.af(a9,t)
t=B.M()
t.b=A.af
t.c=b1*0.045
t.e=A.dR
t.san(C.awl.az(0,v))
g1.af(a9,t)
if(g){b2=B.M()
b2.b=A.af
b2.c=b1*0.09
b2.r=A.ho.j(0.25+0.1*Math.sin(g3*6)).gp(0)
if(r)b2.y=new B.h5(A.G,b1*0.04)
g1.af(a9,b2)}for(t=[C.f2i,C.f1l],s=t.length,a4=0;a4<s;++a4){n=t[a4]
b3=n.a
b4=n.b
for(n=b3-0.2,m=b4-0.17,l=b4+0.17,o=0;o<5;++o){b5=n+o*0.1
D.aS_(g1,j,b5,m,0.035,0.08,0.03,A.cG,0)
D.aS_(g1,j,b5,l,0.035,0.08,0.03,A.cG,0)}D.aS_(g1,j,b3,b4,0.55,0.3,0.08,A.cx,0)
b6=j.hm(b3,0.081,b4)
b7=b6.a
a7=b6.b
D.ST(g1,"NGMY",new B.m(b7.a,b7.b-a7*0.05),a7*0.08,A.c.j(0.75),0.5,f7,a7*0.01,f8,A.u)}D.aS_(g1,j,-0.55,0.62,0.34,0.2,0.08,A.aM,0)
b8=j.hm(-0.7,0.1,0.62).a
b9=(1-i)*0.75
c0=j.hm(-0.7+0.32*Math.cos(b9),0.1+0.32*Math.sin(b9),0.62).a
$.U()
t=B.M()
t.c=b1*0.04
t.d=A.bI
t.san(C.awq.az(0,B.rp(b8,c0)))
g1.ah(b8,c0,t)
t=B.M()
t.r=A.aD.gp(0)
g1.P(b8,b1*0.025,t)
if(i>0.95&&w<2.6){t=A.h.D((w-2.1)/0.5,0,1)
s=B.M()
s.r=A.bO.j(0.8).gp(0)
g1.P(c0,b1*0.08*(1-t),s)}D.aS_(g1,j,0.55,0.62,0.46,0.12,0.1,C.bz7,0.02)
for(t=[C.f9E,C.fcT,C.f3r,C.f03],s=t.length,a4=0;a4<s;++a4){n=t[a4]
D.aS_(g1,j,0.41000000000000003+n.a*0.09,0.62,0.035,0.125,0.105,n.b,0.02)}D.fCj(g1,j,-1.25,0,0.17,0.62,C.cFr,C.ajq,0)
c1=j.hm(-1.25,0.62,0)
a7=c1.b
D.fCj(g1,j,-1.25,0,0.06,0.06,C.dg8,C.an9,0.62)
D.ST(g1,"9V",j.hm(-1.25,0.3,0).a.aI(0,new B.m(0,a7*0.06)),a7*0.11,A.bw,0.5,f7,0,f8,A.u)
D.ST(g1,"+",c1.a.aI(0,new B.m(a7*0.16,a7*0.18)),a7*0.12,A.ab,0.5,f7,0,f8,A.u)
D.fCj(g1,j,0,-0.62,0.13,0.36,C.dwt,A.dW,0)
D.fCj(g1,j,1.25,0,0.12,0.16,C.daP,A.d1,0)
c2=j.hm(1.25,0.36,0)
b2=c2.a
c3=c2.b*0.22
t=f>0
if(t){$.U()
c4=B.M()
s=c3*4
c4.san(new B.bW(A.z,0.5,A.w,f7,0,B.a([A.bO.j(0.65*f),A.as.j(0.18*f),A.L],x.O),W.Ty,f7).az(0,B.c0(b2,s)))
g1.P(b2,s,c4)}c5=B.c0(b2,c3)
s=$.U()
n=B.M()
m=x.O
n.san(new B.bW(A.Zh,0.5,A.w,f7,0,t?B.a([A.c,A.bO,A.as],m):B.a([A.c.j(0.5),A.bQ.j(0.35),A.aM.j(0.55)],m),f7,f7).az(0,c5))
g1.c6(c5,n)
c6=B.M()
c6.b=A.af
c6.c=Math.max(1,c3*0.06)
c6.r=(t?A.c:A.iK).gp(0)
p=B.a([],p)
c7=new B.aK(s.r,A.ak,f7,f7,p)
s=b2.a
n=c3*0.35
l=s-n
k=b2.b
c8=k+c3*0.3
c7.E(new B.b_(l,c8))
for(t=c3*0.12,c9=c3*0.14,d0=-c3,d1=d0*0.05,o=0;o<6;o=d2){d2=o+1
d3=(o&1)===0?d1:t
d3=new B.aq(l+c9*d2,k+d3)
p.push(d3)
d4=c7.f
if(d4!=null)d3.aj(d4)
c7.ac()}c7.E(new B.aq(s+n,c8))
g1.af(c7,c6)
t=B.c1(b2.a6(0,new B.m(d0*0.35,d0*0.4)),c3*0.25,c3*0.45)
$.U()
s=B.M()
s.r=A.c.j(0.6).gp(0)
g1.c6(t,s)
t=h>=0
if(t){for(o=14;o>=0;--o){d5=h-o*0.008
if(d5<0)continue
d6=D.fJw(d5)
d7=j.hm(d6.a,0.06,d6.b)
d8=1-o/15
$.U()
s=new B.ar(A.V,A.R,A.X,A.Y,A.W)
s.r=A.ho.j(0.35*d8).gp(0)
g1.P(d7.a,d7.b*0.05*(0.4+0.6*d8),s)}d9=D.fJw(h)
e0=j.hm(d9.a,0.06,d9.b)
a6=e0.a
e1=e0.b*0.09
s=e1*3
$.U()
p=B.M()
p.san(new B.bW(A.z,0.5,A.w,f7,0,B.a([A.fE.j(0.7),A.aH.j(0.2),A.L],m),M.TG,f7).az(0,B.c0(a6,s)))
g1.P(a6,s,p)
p=B.M()
p.san(new B.bW(A.z,0.5,A.w,f7,0,C.dsw,f7,f7).az(0,B.c0(a6,e1)))
g1.P(a6,e1,p)
q=new B.e8()
q.cY(A.h.bb(g3*20))
for(s=a6.a,p=a6.b,n=e1*0.12,o=0;o<6;++o){d8=q.ai()*3.141592653589793*2
e2=e1*(1.2+q.ai()*1.6)
l=Math.cos(d8)
k=Math.sin(d8)
c8=Math.cos(d8)
c9=Math.sin(d8)
d0=new B.ar(A.V,A.R,A.X,A.Y,A.W)
d0.c=Math.max(1,n)
d0.d=A.bI
d0.r=A.c.j(0.8).gp(0)
g1.ah(new B.m(s+l*e1,p+k*e1),new B.m(s+c8*e2,p+c9*e2),d0)}}if(g2.gdm()<90){u.restore()
return}e3=Math.min(g0,f9*0.6)
if(w<1.9){d8=A.h.D((w-0.2)/0.5,0,1)*(1-A.h.D((w-1.5)/0.4,0,1))
s=f9/2
D.ST(g1,"NGMY ELECTRONICS LAB PRESENTS",new B.m(s,g0*0.08),e3*0.035,A.ho.j(d8),0.5,f7,e3*0.006,f8,A.u)
J.bs(u.save())
u.translate(0,(1-A.cn.aB(0,A.h.D(A.h.D((w-0.4)/0.6,0,1),0,1)))*e3*0.05)
D.ST(g1,"Spark Adventure",new B.m(s,g0*0.13),e3*0.1,A.c.j(d8),0.5,B.a([A.c,A.ho],m),0,f9*0.9,A.u)
u.restore()}if(w>=1.6&&w<2.6){e4="The switch closes"
e5=1}else{e5=2
if(t&&!g){e6=D.fJw(h)
e7=e6.a
if(e6.b>0.61&&e7>0.1)e4="The resistor slows the current"
else if(e7>1.24){e4="Almost at the bulb"
e5=3}else e4="Current flows from the battery"}else if(g&&w<7.6){e4="The bulb lights up!"
e5=4}else{e4=f7
e5=0}}if(e4!=null){b7=D.a4L(e4,B.l(f7,f7,A.c,f7,f7,f7,f7,f7,"Roboto",f7,f7,A.h.b8(e3*0.045*2)/2,f7,f7,A.C,f7,f7,!0,f7,f7,f7,f7,f7,f7,f7,f7),A.aU,f7,1,1/0)
e8=e3*0.025
e9=e3*0.06
t=f9*0.05
s=g0*0.66
p=b7.b
n=p.c
p=p.a.c
l=e3*0.04
f0=B.bx(new B.a5(t,s,t+(e9+e8*3+n),s+(p.gb4(p)+e8*1.4)),new B.aP(l,l))
l=B.M()
l.r=A.v.j(0.6).gp(0)
g1.aq(f0,l)
l=B.M()
l.b=A.af
l.c=1
l.r=A.aH.j(0.6).gp(0)
g1.aq(f0,l)
l=f0.a
p=e9/2
f1=new B.m(l+e8+p,f0.gbD().b)
s=B.M()
s.r=A.aH.gp(0)
g1.P(f1,p,s)
D.ST(g1,""+e5,f1.aI(0,new B.m(0,e9*0.38)),e9*0.6,A.bA,0.5,f7,0,f8,A.u)
s=f0.gbD()
p=b7.b.a.c
b7.a5(g1,new B.m(l+e8*2+e9,s.b-p.gb4(p)/2))}if(w>=7.6){a7=A.h.D((w-7.6)/0.4,0,1)
t=B.M()
t.r=A.v.j(0.55*a7).gp(0)
g1.aE(v,t)
f2=A.em.aB(0,A.h.D((w-7.7)/0.5,0,1))
f3=g0*0.3
J.bs(u.save())
t=f9/2
u.translate(t,f3)
g1.bW(0,0.75+0.25*f2)
u.translate(-f9/2,-f3)
s=e3*0.1
D.ST(g1,"Build it yourself",new B.m(t,f3-e3*0.06),s,A.c.j(a7),0.5,B.a([A.c,A.ho],m),0,f9*0.9,A.u)
u.restore()
m=e3*0.05
D.ST(g1,"NGMY Electronics Lab",new B.m(t,f3+e3*0.08),m,A.ab.j(0.85*a7),0.5,f7,0,f8,A.C)
f4=A.em.aB(0,A.h.D((w-8.1)/0.4,0,1))
if(f4>0){f5=B.bx(B.c1(new B.m(t,f3+e3*0.24),s,Math.max(f9*0.3,e3*0.55)*f4),new B.aP(m,m))
s=B.M()
p=f5.a
n=f5.c
s.san(C.ceK.az(0,new B.a5(p,f5.b,n,f5.d)))
g1.aq(f5,s)
if(f4>0.7)D.ST(g1,"Open the Electronics Lab",new B.m(t,f5.gbD().b-e3*0.03),e3*0.045,A.c,0.5,f7,0,(n-p)*0.85,A.u)}}if(w<0.3)f6=1-w/0.3
else f6=w>9.7?(w-9.7)/0.3:0
if(f6>0){t=B.M()
t.r=A.v.j(A.h.D(f6,0,1)).gp(0)
g1.aE(v,t)}u.restore()},
fPP:function fPP(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cZk:function cZk(d){var _=this
_.a=d
_.e=_.d=_.c=_.b=$},
fB_:function fB_(){},
hkB(d){var w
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
iNR(d){var w
switch(D.hkB(d)){case"lg":w=A.hM
break
case"sony":w=A.d1
break
case"apple":w=A.bP
break
case"bo":w=C.wX
break
default:w=A.aH
break}return w},
avC:function avC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bqu:function bqu(){this.d=0
this.c=this.a=null},
f18:function f18(d,e){this.a=d
this.b=e},
f19:function f19(d,e){this.a=d
this.b=e},
f15:function f15(){},
f14:function f14(d){this.a=d},
f16:function f16(d){this.a=d},
f17:function f17(d){this.a=d},
f12:function f12(d){this.a=d},
f13:function f13(d,e){this.a=d
this.b=e},
b7c:function b7c(d,e,f){this.c=d
this.d=e
this.a=f},
beR:function beR(d){this.a=d},
hRl(d){var w,v,u,t,s={}
$.SO.push(d)
if($.hup)return
v=s.a=null
try{v=$.eX
v.toString
v=s.a=v}catch(u){for(v=$.SO.length,t=0;t<$.SO.length;$.SO.length===v||(0,B.I)($.SO),++t){w=$.SO[t]
w.t()}A.d.a7($.SO)
return}$.hup=!0
v.T$.push(new D.fMW(s))},
hUU(d,e,f,g,h){var w,v,u,t,s,r,q,p=f.a
if(p<=0||f.b<=0)return
if($.hxa){w=d.c
J.bs(w.save())
w.clipRect(B.hF(new B.a5(0,0,0+p,0+f.b)),$.le()[1],!0)
h.$1(d)
w.restore()
return}v=A.h.bb(g*15)
u=$.aT6.X(0,e)
w=u==null
if(w||u.a!==v){$.U()
t=new B.pI(new B.pi())
s=B.wu(t,null)
s.c.clipRect(B.hF(new B.a5(0,0,0+p,0+f.b)),$.le()[1],!0)
h.$1(s)
r=w?null:u.b
if(r!=null)D.hRl(r)
u=new D.bxn(v,t.nI())}$.aT6.n(0,e,u)
for(w=B.a3($.aT6).k("cx<1>");$.aT6.a>24;){q=new B.cx($.aT6,w).gae(0)
if(!q.A())B.bj(B.fe())
D.hRl($.aT6.X(0,q.gO(0)).b)}w=d.c
J.bs(w.save())
w.clipRect(B.hF(new B.a5(0,0,0+p,0+f.b)),$.le()[1],!0)
d.xR(u.b)
w.restore()},
bxn:function bxn(d,e){this.a=d
this.b=e},
fMW:function fMW(d){this.a=d},
fMV:function fMV(){},
i7r(d,e,f){var w=d.BYTES_PER_ELEMENT,v=(B.kB(e,f,A.n.ed(d.byteLength,w),null,null)-e)*w
if(A.n.F(v,4)!==0)throw B.Y(B.dN(y.a,null))
return J.a5y(A.ik.gaS(d),d.byteOffset+e*w,A.n.ao(v,4))},
i6m(d,e,f){var w=d.BYTES_PER_ELEMENT,v=(B.kB(e,f,A.n.ed(d.byteLength,w),null,null)-e)*w
if(A.n.F(v,4)!==0)throw B.Y(B.dN(y.a,null))
return J.aVN(A.pm.gaS(d),d.byteOffset+e*w,A.n.ao(v,4))},
hU9(){var w,v=null,u=$.U().r,t=x.v,s=new B.aK(u,A.ak,v,v,B.a([],t))
s.E(new B.b_(0.5,0.33))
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
w.E(new B.b_(0.49,0.25))
w.E(new B.i8(0.48,0.14,0.56,0.03,0.7,0))
w.E(new B.i8(0.71,0.12,0.62,0.23,0.49,0.25))
w.E(new B.bA())
t=new B.aK(u,A.ak,v,v,B.a([],t))
t.Mp(0,s,A.J)
t.Mp(0,w,A.J)
return t},
hWA(d){return C.duc[A.n.D(d,0,7)]},
akl(d){return d.j(A.h.b8(d.a*16)/16)},
a4L(d,e,f,g,h,i){var w,v,u=null,t=isFinite(i),s=new B.a2M([d,e,h,g,f,t?A.h.b8(i*2)/2:-1]),r=$.ail.X(0,s)
if(r!=null){$.ail.n(0,s,r)
return r}w=B.h2(g,A.cK,u,h,u,B.cX(u,u,u,u,u,u,u,u,u,e,d),f,A.ca,u,A.e6,A.cb)
w.nO(t?A.h.b8(i*2)/2:1/0)
$.ail.n(0,s,w)
for(t=B.a3($.ail).k("cx<1>");$.ail.a>800;){v=new B.cx($.ail,t).gae(0)
if(!v.A())B.bj(B.fe())
$.ail.X(0,v.gO(0)).t()}return w}},C,N,F,V,W
J=c[1]
B=c[0]
A=c[2]
O=c[295]
L=c[127]
G=c[46]
E=c[173]
M=c[267]
P=c[273]
I=c[148]
Q=c[109]
R=c[232]
S=c[138]
H=c[45]
T=c[170]
U=c[156]
K=c[183]
D=a.updateHolder(c[33],D)
C=c[134]
N=c[49]
F=c[132]
V=c[120]
W=c[268]
D.bUR.prototype={
bFB(d){var w=this,v=w.a
if(v!=null){v=B.bda(w,v,"Vertices",new D.bUS(),x.J)
w.b!==$&&B.aV()
w.b=v}else{w.b!==$&&B.aV()
w.b=null}},
gMT(){if(this.c)throw B.Y(B.be("Attempted to use a disposed Vertices."))
return this.a},
t(){if(this.c)return
var w=this.b
w===$&&B.d()
if(w!=null)w.t()
this.c=!0}}
D.cJb.prototype={
a9(){return"VertexMode."+this.b}}
D.aqU.prototype={
a9(){return"NgmyAdHero."+this.b}}
D.i9.prototype={}
D.t9.prototype={}
D.b1M.prototype={}
D.Jw.prototype={
C(d){var w,v,u,t,s=null,r=B.aH(d,A.c0,x.w).w,q=B.n(24),p=this.c,o=p.e,n=B.K(o.j(0.45),A.r,1),m=B.a([new B.ac(0,A.G,o.j(0.25),A.J,30)],x.V),l=p.d,k=B.a([l,o],x.O),j=A.c.j(0.22),i=B.n(14),h=x.p
k=B.a([B.q(s,B.A(B.a([B.q(s,B.V(p.c,A.c,s,s,s,28),A.f,s,s,new B.p(j,s,s,i,s,s,A.m),s,48,s,s,s,s,s,48),A.bd,B.E(B.w(B.a([B.c(p.b,s,s,s,s,s,s,A.dw,s,s,s),A.bs,B.c(p.f+" "+p.r,s,s,s,s,s,s,B.l(s,s,A.c.j(0.85),s,s,s,s,s,s,s,s,12.5,s,s,A.O,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],h),A.B,s,A.e,A.i,0,A.p),1)],h),A.l,s,A.e,A.i,0,s,s),A.f,s,s,new B.p(s,s,s,s,s,new B.a7(A.ax,A.aC,A.w,k,s,s),A.m),s,s,s,s,A.PO,s,s,s),new B.C(K.app,B.c(p.w,s,s,s,s,s,s,C.h_9,s,s,s),s)],h)
for(j=p.x,w=0;w<3;++w){v=j[w]
i=B.ap(l,A.v,0.4)
i.toString
k.push(new B.C(C.bKc,new B.bZ(A.aJ,A.e,A.i,A.l,s,A.p,s,0,B.a([B.q(s,B.V(A.h3,i,s,s,s,14),A.f,s,s,new B.p(o,s,s,s,s,s,A.a6),s,20,s,s,s,s,s,20),A.ar,new B.bu(1,A.b9,B.c(v,s,s,s,s,s,s,A.Xw,s,s,s),s)],h),s),s))}j=o.j(0.12)
i=B.n(14)
u=B.K(o.j(0.4),A.r,1)
t=B.ap(o,A.c,0.2)
t.toString
k.push(B.q(s,B.A(B.a([B.V(A.mG,t,s,s,s,20),A.aa,B.E(B.w(B.a([C.hlX,A.bs,B.c(p.cx,s,s,s,s,s,s,A.l_,s,s,s)],h),A.B,s,A.e,A.i,0,A.p),1)],h),A.l,s,A.e,A.i,0,s,s),A.f,s,s,new B.p(j,s,u,i,s,s,A.m),s,s,C.hRb,C.bJP,A.bg,s,s,s))
i=B.E(B.eo(C.c2J,C.hRX,C.hpq,this.d,B.dj(s,s,s,s,s,s,s,s,s,A.c,s,s,A.kP,s,new B.ba(B.n(14),A.a1),K.agI,s,s,s,s)),1)
l=B.ap(l,A.v,0.5)
l.toString
k.push(new B.C(A.xi,B.A(B.a([i,A.ar,B.E(B.bI(A.aei,C.hQe,new D.c7F(d),B.bp(o,s,s,s,l,s,A.kP,s,new B.ba(B.n(14),A.a1),s,s,s)),1)],h),A.l,s,A.e,A.i,0,s,s),s))
return B.bm(!0,B.at(new B.cO(new B.aZ(0,520,0,r.a.b*0.9),B.q(s,B.cb(B.w(k,A.al,s,A.e,A.P,0,A.p),A.t,s,A.y,s,s,s,s,s,A.ah),A.ap,s,s,new B.p(A.a_z,s,n,q,m,s,A.m),s,s,C.hQM,A.tN,s,s,s,s),s),1,s,s),!0,!1,A.ag,!0,!1)}}
D.wR.prototype={}
D.yF.prototype={}
D.YC.prototype={
R(){return new D.aIK(K.Bl,null,null)}}
D.aIK.prototype={
gRJ(){var w,v=this,u=v.d
if(u===$){w=B.br(null,A.p1,null,1,null,v)
w.cw(0)
v.d!==$&&B.bF()
v.d=w
u=w}return u},
gyX(){var w=this.e
return w===$?this.e=this.a.e:w},
gaUf(){var w=this.as
if(w===$)w=this.as=this.a.f?3:0
return w},
gC7(){var w=this.gRJ().y
w=w==null?null:A.n.ao(w.a,1000)
return(w==null?0:w)/1000},
gazv(){var w=this.f
return w>=0&&C.iA[w].e===-1},
ahy(){var w,v,u=this
if(u.r)return null
w=u.f
if(w>=0){v=C.iA[w].e
if(v===-2)return null
if(v===-1)return A.n.F(u.ay+A.h.bb(Math.max(0,u.gC7()-u.ch)/10),14)
return v}v=C.aMe.h(0,A.n.F(u.gyX(),10))
return v==null?null:D.hWA(v)},
cgK(d,e){if(e.a<=0||e.b<=0)return
this.l(new D.f1q(this,d,e))
H.dI(660,"",90,0,0.25,"tri")},
cgG(d){this.l(new D.f1h(this,d,14))
H.dI(900,"",40,0,0.25,"noise")},
cgI(){this.l(new D.f1p(this))
this.Ys()},
ahA(){return this.c8G()},
c8G(){var w=0,v=B.j(x.o),u,t=this,s,r,q
var $async$ahA=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:r={}
q=t.ahy()
if(q==null){w=1
break}s=t.Q
if(s!=null)s.a2(0)
t.l(t.gbeC())
r.a=!1
s=t.c
s.toString
w=3
return B.b(B.bX(A.L,null,new D.f1e(r,q),s,!0,!0,!0,null,!1,!1,x.o),$async$ahA)
case 3:if(t.c==null){w=1
break}if(r.a)t.cgI()
else t.Ys()
case 1:return B.h(u,v)}})
return B.i($async$ahA,v)},
Ys(){var w=this,v=w.Q
if(v!=null)v.a2(0)
w.Q=B.cE(B.dx(0,0,0,0,0,w.gaUf()>0&&w.gC7()<3.2?13:10),w.gcd3())},
cd4(){var w=this
if(w.c==null)return
if(w.f<0&&!w.r){w.l(new D.f1f(w))
H.dI(900,"",40,0,0.2,"noise")}w.Ys()},
Z(){var w=this
w.a4()
w.w=B.cE(w.a.r,w.gb4q())
w.Ys()
H.dI(520,"",80,0,0.25,"tri")},
cgD(){var w=this.c
if(w!=null&&B.a6(w,!1).qo()){w=this.c
w.toString
B.a6(w,!1).N(this.gyX())}},
CD(){var w=this.w
if(w!=null)w.a2(0)
this.w=null},
ahz(d){this.l(new D.f1c(this,d))
H.dI(900,"",40,0,0.3,"noise")},
b4s(d){this.l(new D.f1g(this,d))
H.dI(700,"",60,0,0.3,"tri")},
t(){var w,v=this
if(v.y){G.Dn(E.LL)
G.bIJ()}w=v.w
if(w!=null)w.a2(0)
w=v.Q
if(w!=null)w.a2(0)
v.gRJ().t()
v.bE5()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.y,i=!j||!l.z
j=j?B.aH(d,A.dM,x.w).w.r.b+26:10
w=l.cgJ(A.cE,"Back to the board",l.gb4q())
v=l.y
u=v?S.II:A.xw
v=v?"Leave full screen":"Full screen"
v=l.b4t(u,v,l.gcgL(),C.hRO)
u=B.n(20)
t=l.f
s=l.a
r=x.p
q=new B.C(new B.R(10,j,10,0),B.A(B.a([w,A.aa,v,A.aa,B.E(new B.bK(A.a9,k,k,B.q(k,B.c(t>=0?s.c+" \xb7 "+C.iA[t].a:s.c+" \xb7 CH "+(l.gyX()+1),k,1,A.a2,k,k,k,U.yf,k,k,k),A.f,k,k,new B.p(A.bc,k,k,u,k,k,A.m),k,k,k,k,A.lE,k,k,k),k),1)],r),A.l,k,A.e,A.i,0,k,k),k)
p=new B.ax(l.gb4r(),6,A.r,-1)
if(l.y)j=A.ahr
else{j=B.n(10)
j=new B.p(k,k,new B.bE(p,p,new B.ax(l.gb4r(),16,A.r,-1),p),j,B.a([new B.ac(0,A.G,D.iNR(l.a.d).j(0.25),A.J,40)],x.V),k,A.m)}j=B.a([B.q(k,B.bv(B.n(l.y?0:4),B.cg(new D.f1w(l,i)),A.ap),A.f,k,k,j,k,k,C.hRI,k,k,k,k,k)],r)
if(!l.y)j.push(B.ao(0,new B.dp(!0,B.at(new D.b7c(l.a.d,9.92,k),k,k,k),k),16,k,0,0,k,k))
o=B.at(new B.fD(1.7777777777777777,new B.am(A.a0,k,A.b7,A.t,j,k),k),k,k,k)
j=l.y
w=!j
v=j?l.gb4u():k
if(j){j=i?1:0
r=new B.am(A.a0,k,A.b7,A.t,B.a([o,B.ao(k,B.xT(new B.dp(!i,q,k),A.b0,A.ig,j),k,k,0,0,0,k)],r),k)
j=r}else{j=l.cgH()
u=B.E(new B.C(A.fF,o,k),1)
t=A.v.j(0.65)
s=B.n(18)
n=l.f
n=B.c(n>=0?C.iA[n].a:C.U5[l.gyX()].a,k,k,k,k,k,k,A.hl,A.K,k,k)
m=l.f
j=B.w(B.a([q,A.aj,j,A.N,u,B.q(k,B.w(B.a([n,B.c(m>=0?C.iA[m].c:C.U5[l.gyX()].b,k,k,k,k,k,k,A.adN,A.K,k,k)],r),A.l,k,A.e,A.P,0,A.p),A.f,k,k,new B.p(t,k,k,s,k,k,A.m),k,k,C.hRo,A.Dn,A.bS,k,k,k)],r),A.l,k,A.e,A.i,0,A.p)}return B.c6(k,A.v,B.bm(w,B.aA(A.c_,j,A.y,!1,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new D.f1x(l),k,k,k,k,k,k,!1,A.a4),w,!1,A.ag,w,w),k,!1,!1,k,k)},
cgM(){var w=!this.y
this.l(new D.f1r(this,w))
if(w){G.Dn(E.add)
G.hwG(!0)}else{G.Dn(E.LL)
G.bIJ()}},
cgN(){var w,v=this
B.jK()
v.l(new D.f1s(v))
w=v.c.M(x.q).f
w.Nt()
if(v.z)w.U(C.aY2)},
cgH(){var w=this,v=null,u=new D.f1o(),t=A.v.j(0.72),s=B.n(22),r=B.K(A.aH.j(0.5),A.r,1)
return B.q(v,B.A(B.a([u.$3(A.xB,"CH \u2212",new D.f1j(w)),u.$3(A.ii,"CH +",new D.f1k(w)),u.$5$color$on(A.IO,"TV",new D.f1l(w),A.aH,w.f<0),u.$5$color$on(A.A5,"APPS",new D.f1m(w),A.bj,w.r),u.$5$color$on(A.Aa,"ADS",new D.f1n(w),A.c8,w.f===0)],x.p),A.l,v,A.e,A.P,0,v,v),A.f,v,v,new B.p(t,v,r,s,v,v,A.m),v,v,v,v,A.Id,v,v,v)},
bJL(){return new D.avC(this.a.d,this.gcgF(),new D.f1b(this),null)},
gb4r(){switch(D.hkB(this.a.d)){case"apple":var w=A.d1
break
case"bo":w=C.Cy
break
case"sony":w=C.bkj
break
case"lg":w=A.eE
break
default:w=A.cx
break}return w},
b4t(d,e,f,g){var w=null,v=B.nv(w,A.bc,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aI(w,w,w,w,B.V(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
cgJ(d,e,f){return this.b4t(d,e,f,null)}}
D.bAI.prototype={
a5(d,e){var w=this
return D.haY(d,e,w.b,w.d,w.e,w.c,w.r,w.f)},
aD(d){return!0}}
D.aQN.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbE())
w.ab$=null
w.a3()},
b0(){this.b9()
this.b7()
this.bF()}}
D.cZk.prototype={
hm(d,e,f){var w,v,u,t,s,r,q=this,p=q.b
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
ga0(d){return this.a}}
D.avC.prototype={
R(){return new D.bqu()},
a8L(d,e){return this.d.$1(e)}}
D.bqu.prototype={
b4v(d){this.l(new D.f18(this,d))
this.a.a8L(0,d)},
C(d){var w,v=this
switch(D.hkB(v.a.c)){case"lg":w=v.c8X()
break
case"sony":w=v.cHf()
break
case"apple":w=v.cgO()
break
case"bo":w=v.bKJ()
break
default:w=v.cBi()
break}return w},
gahB(){var w=new B.W(Date.now(),0,!1)
return A.a.b1(A.n.v(B.d_(w)),2,"0")+":"+A.a.b1(A.n.v(B.fA(w)),2,"0")},
aBH(d,e,f,g,h,i,j){var w,v,u=null,t=C.iA[d],s=this.d===d,r=t.d,q=B.ap(r,A.v,0.55)
q.toString
q=B.a([r,q],x.O)
r=B.n(h)
if(s)w=i
else w=A.L
w=B.K(w,A.r,s?2.5:0)
v=B.a([B.c(t.b,u,u,u,u,u,u,B.l(u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],x.p)
if(g)v.push(new B.C(A.rn,B.c(t.a,u,1,A.a2,u,u,u,A.XF,u,u,u),u))
return B.aA(u,B.q(u,B.w(v,A.l,u,A.ba,A.i,0,A.p),A.f,u,u,new B.p(u,u,w,r,u,new B.a7(A.ax,A.aC,A.w,q,u,u),A.m),u,f,u,u,u,u,u,j),A.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.f19(this,d),u,u,u,u,u,u,!1,A.a4)},
b4w(d,e,f,g,h,i){return this.aBH(d,e,f,!1,g,h,i)},
cBi(){var w,v,u,t,s,r,q=this,p=null,o=q.a.e,n=x.p,m=B.A(B.a([C.hbs,A.aa,C.h37,A.aX,C.c6u,A.aa,C.c1Y,A.aa,B.c(q.gahB(),p,p,p,p,p,p,C.b_n,p,p,p)],n),A.l,p,A.e,A.i,0,p,p),l=C.iA[q.d],k=B.c(l.a,p,p,p,p,p,p,A.l_,p,p,p)
l=B.c(l.c,p,1,A.a2,p,p,p,C.fV9,p,p,p)
w=A.c.j(0.08)
v=B.a([],n)
for(u=0;u<2;++u){t=new B.aP(8,8)
v.push(B.q(p,B.V(C.cBK[u],A.ab,p,p,p,17),A.f,p,p,new B.p(A.bz,p,p,new B.bc(t,t,t,t),p,p,A.m),p,34,p,A.Pw,p,p,p,34))}t=B.a([],n)
for(s=0;s<8;++s){r=q.d===s?1.12:1
t.push(new B.C(A.Pw,new B.zK(q.aBH(s,14,44,!0,8,A.aH,52),r,A.b0,A.hf,p,p),p))}v.push(B.E(B.cb(B.A(t,A.l,p,A.e,A.i,0,p,p),A.t,p,A.y,p,p,p,p,p,A.aJ),1))
return B.aA(p,B.q(p,B.w(B.a([m,A.aX,new B.bK(A.a5,p,p,k,p),new B.bK(A.a5,p,p,l,p),A.aj,B.q(p,B.A(v,A.l,p,A.e,A.i,0,p,p),A.f,p,p,new B.p(w,p,p,A.Zu,p,p,A.m),p,p,p,p,Q.PW,p,p,p)],n),A.l,p,A.e,A.i,0,A.p),A.f,p,p,C.bbT,p,p,p,p,E.aok,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,o,p,p,p,p,p,p,!1,A.a4)},
c8X(){var w=null,v=this.a.e,u=x.p
return B.aA(w,B.q(w,B.w(B.a([B.A(B.a([B.q(w,C.hhH,A.f,w,w,new B.p(A.hM,w,w,B.n(10),w,w,A.m),w,w,w,w,A.np,w,w,w),A.b6,C.hak,A.aX,B.c(this.gahB(),w,w,w,w,w,w,A.FR,w,w,w)],u),A.l,w,A.e,A.i,0,w,w),A.aX,new B.a4(w,62,B.i0(A.t,w,new D.f14(this),8,w,w,A.aJ,new D.f15(),!1),w)],u),A.B,w,A.e,A.i,0,A.p),A.f,w,w,C.bc3,w,w,w,w,O.PC,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a4)},
cHf(){var w,v,u,t,s=this,r=null,q=C.iA[s.d],p=s.a.e,o=x.p,n=B.a([B.q(r,C.fxs,A.f,r,r,new B.p(A.dA,r,r,B.n(12),r,r,A.m),r,r,r,r,A.zO,r,r,r),A.aa],o)
for(w=0;w<3;++w){v=C.dAf[w]
u=v==="Apps"?A.c:A.aE
n.push(new B.C(A.i5,B.c(v,r,r,r,r,r,r,new B.H(!0,u,r,r,r,r,9.5,A.O,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),r))}n.push(A.aX)
n.push(B.c(s.gahB(),r,r,r,r,r,r,C.fUv,r,r,r))
n=B.A(n,A.l,r,A.e,A.i,0,r,r)
u=q.d
t=B.ap(u,A.v,0.7)
t.toString
t=B.a([u,t],x.O)
u=B.n(10)
return B.aA(r,B.q(r,B.w(B.a([n,A.h7,B.E(B.A(B.a([B.E(B.q(r,B.w(B.a([B.c(q.b,r,r,r,r,r,r,A.qE,r,r,r),B.c(q.a,r,r,r,r,r,r,A.oB,r,r,r),B.c(q.c,r,2,A.a2,r,r,r,C.h0n,r,r,r),A.cR,B.aA(r,B.q(r,C.h7_,A.f,r,r,new B.p(A.c,r,r,B.n(10),r,r,A.m),r,r,r,r,A.zO,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new D.f16(s),r,r,r,r,r,r,!1,A.a4)],o),A.B,r,A.mN,A.i,0,A.p),A.f,r,r,new B.p(r,r,r,u,r,new B.a7(A.a5,A.a9,A.w,t,r,r),A.m),r,r,r,r,A.ct,r,r,r),5),A.aa,B.E(B.iq(!0,r,r,A.y,C.fEE,new D.f17(s),8,A.ag,r,A.ah,!1),6)],o),A.l,r,A.e,A.i,0,r,r),1)],o),A.B,r,A.e,A.i,0,A.p),A.f,C.bxo,r,r,r,r,r,r,A.h0,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,r,r,r,r,!1,A.a4)},
cgO(){var w,v,u,t,s=this,r=null,q=s.a.e,p=x.p,o=B.A(B.a([C.c76,A.pw,C.ho6,A.aX,B.c(s.gahB(),r,r,r,r,r,r,A.FT,r,r,r)],p),A.l,r,A.e,A.i,0,r,r),n=B.a([],p)
for(w=0;w<8;++w){v=s.d===w
u=v?6:0
t=v?C.dGP:A.Uf
v=v?1.18:1
n.push(new B.C(A.fd,B.cY(r,new B.zK(s.b4w(w,20,44,12,A.c,44),v,A.b0,A.eM,r,r),r,r,A.b0,new B.p(r,r,r,r,t,r,A.m),A.eM,r,r,r,new B.R(0,0,0,u),r,r,r,r),r))}return B.aA(r,B.q(r,B.w(B.a([o,A.aX,new B.a4(r,68,B.cb(B.A(n,A.ds,r,A.e,A.i,0,r,r),A.t,r,A.y,r,r,r,r,r,A.aJ),r),A.at,B.c(C.iA[s.d].a,r,r,r,r,r,r,A.pB,r,r,r)],p),A.l,r,A.e,A.i,0,A.p),A.f,r,r,C.bbV,r,r,r,r,C.aol,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a4)},
bKJ(){var w,v,u,t,s,r,q=this,p=null,o=q.a.e,n=C.iA[q.d],m=x.p
n=B.E(B.w(B.a([C.h6x,A.aX,B.c(n.b,p,p,p,p,p,p,A.mX,p,p,p),A.at,B.c(n.a,p,p,p,p,p,p,C.fMb,p,p,p),A.bs,B.c(n.c,p,p,p,p,p,p,C.h0H,p,p,p),A.aj,B.aA(p,B.q(p,C.hqj,A.f,p,p,C.bcq,p,p,p,p,C.bG8,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.f12(q),p,p,p,p,p,p,!1,A.a4),A.aX],m),A.B,p,A.e,A.i,0,A.p),4)
w=B.q(p,p,A.f,C.bv1,p,p,p,p,p,A.ez,p,p,p,0.6)
v=B.a([],m)
for(u=0;u<8;++u){t=C.iA[u]
s=q.d===u
r=s?C.wX:C.aiY
s=s?12:10.5
v.push(B.aA(p,new B.C(A.vj,B.c(t.a,p,p,p,p,p,p,new B.H(!0,r,p,"serif",p,p,s,A.k0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.f13(q,u),p,p,p,p,p,p,!1,A.a4))}return B.aA(p,B.q(p,B.A(B.a([n,w,B.E(B.ck(v,p,p,p,p,p,A.ah,!1),3)],m),A.l,p,A.e,A.i,0,p,p),A.f,C.bBi,p,p,p,p,p,p,A.I5,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,o,p,p,p,p,p,p,!1,A.a4)}}
D.b7c.prototype={
C(d){var w,v,u=null,t=D.hkB(this.c)
if(t==="apple"){w=this.d
return new B.a4(w/1.1,w,B.b5(u,u,u,new D.beR(u),A.aA),C.hQn)}switch(t){case"lg":w=C.aVa
break
case"sony":w=C.aUZ
break
case"bo":w=C.aV0
break
default:w=C.f87
break}v=this.d
return B.c(w.a,C.hQ9,u,u,u,u,u,B.l(u,u,w.b,u,u,u,u,u,u,u,u,v*0.82,u,u,A.C,u,1,!0,u,v*0.08,u,u,u,u,u,u),u,u,u)}}
D.beR.prototype={
a5(d,e){var w,v
d.o_(0,e.a,e.b/1.1)
w=D.hU9()
$.U()
v=B.M()
v.r=A.cU.gp(0)
d.af(w,v)},
aD(d){return!1}}
D.bxn.prototype={}
var z=a.updateTypes(["~()","YC(Z,bz<F>,bz<F>)","az<~>()","~(G)","Jw(Z)"])
D.bUS.prototype={
$1(d){d.a.delete()
return null},
$S:1683}
D.fPQ.prototype={
$1(d){var w,v,u,t=this,s=t.a
if(s==null)s=null
else{w=t.b
v=t.d
u=w.a-t.c*A.h.D(v,0,4000)
w=w.b
w=new B.a7(A.a5,A.a9,A.w,s,null,null).az(0,new B.a5(u,w,u+A.h.D(v,1,4000),w+d))
s=w}return s},
$S:1684}
D.fJu.prototype={
$1(d){return","},
$S:59}
D.fEs.prototype={
$2(d,e){var w,v=this,u=v.a,t=u.c
J.bs(t.save())
w=v.b
t.translate(w.a,w.b)
u.aB(0,D.hu5(v.c*3,v.d,-0.12,d).a)
e.$0()
t.restore()},
$S:1685}
D.fEt.prototype={
$0(){var w=this.a
w.o_(0,-1,1)
D.fEr(w,this.b,this.c,!0)},
$S:0}
D.fEu.prototype={
$0(){return this.a.af(this.b,this.c)},
$S:0}
D.fEv.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=s.c
D.fEr(r,s.b,q,!1)
w=s.d
if(w>0&&w<1){r.nd(0,s.e)
v=-q
w=v*3+w*q*6-q*0.5
v*=2
u=w+q
$.U()
t=B.M()
t.san(new B.a7(A.a5,A.a9,A.w,B.a([A.c.j(0),A.c.j(0.45),A.c.j(0)],x.O),null,null).az(0,new B.a5(w,0,u,1)))
r.aE(new B.a5(w,v,u,v+q*4),t)}},
$S:0}
D.fEw.prototype={
$0(){return D.fEr(this.a,this.b,this.c,!1)},
$S:0}
D.fEx.prototype={
$0(){return this.a.af(this.b,this.c)},
$S:0}
D.fEy.prototype={
$0(){var w=this.a
w.o_(0,-1,1)
D.fEr(w,this.b,this.c,!0)},
$S:0}
D.haN.prototype={
$1(d){var w=this,v=w.b
d.bW(0,1/v)
D.hy9(d,new B.av(w.c*v,w.d*v),w.e,w.a.a,w.f,null)},
$S:338}
D.haO.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.b.toUpperCase(),new B.m(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.haP.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.f,new B.m(w.c,w.d),v,A.c,w.r,null,-v*0.02,w.f,A.u)},
$S:0}
D.haQ.prototype={
$0(){var w=this,v=w.b,u=w.e,t=B.ap(v.e,A.c,0.35)
t.toString
return D.mF(w.a,v.r,new B.m(w.c,w.d),u,A.c,w.r,B.a([A.c,t],x.O),-u*0.02,w.f,A.u)},
$S:0}
D.haR.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.b.toUpperCase(),new B.m(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.haS.prototype={
$0(){var w=this,v=w.e
return D.mF(w.a,w.b.b.toUpperCase(),new B.m(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.c7F.prototype={
$0(){return B.a6(this.a,!1).e3()},
$S:0}
D.fPI.prototype={
$1(d){var w=null,v=B.h2(w,A.cK,w,1,w,B.cX(w,w,w,w,w,w,w,w,w,B.l(w,w,this.b,w,w,w,w,w,w,w,w,d,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),this.a),A.a8,A.ca,w,A.e6,A.cb)
v.eM()
return v},
$S:339}
D.haM.prototype={
$1(d){var w=this.b,v=B.l3(this.a,w,d)
v.toString
w=B.l3(w,this.c,d)
w.toString
w=B.l3(v,w,d)
w.toString
return w},
$S:1688}
D.fG1.prototype={
$1(d){var w=null,v=D.akl(this.b),u=A.h.b8(d*2)
return D.a4L(this.a,B.l(w,w,v,w,w,w,w,w,w,w,w,u/2,w,w,A.u,w,w,!0,w,this.d,w,w,w,w,w,w),A.aU,w,1,1/0)},
$S:339}
D.haZ.prototype={
$1(d){var w,v=this,u=v.a
d.bW(0,1/u)
w=v.b
D.haY(d,new B.av(w.a*u,w.b*u),v.c,v.d,v.e,v.f,v.w,v.r)},
$S:338}
D.fDE.prototype={
$1(d){var w=this,v=null,u=D.akl(w.b),t=A.h.b8(d*2),s=w.c?A.u:A.O
return D.a4L(w.a,B.l(v,v,u,v,v,v,v,v,v,v,v,t/2,v,v,s,v,v,!0,v,w.d,v,v,v,v,v,v),A.aU,v,1,1/0)},
$S:339}
D.fQa.prototype={
$2(d,e){return A.h.D((this.a-d)/e,0,1)},
$S:83}
D.fQ6.prototype={
$1(d){return A.dS.aB(0,d)},
$S:5}
D.fQ9.prototype={
$2(d,e){var w=this.b
return new B.m(this.a+d*w,e*w)},
$S:409}
D.fQ7.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r,q,p=this,o=p.a.$2(h,0.6)
if(o<=0)return
w=p.b
v=w.c
J.bs(v.save())
v.translate(f.a,f.b)
w.bW(0,A.h.D(A.n3.aB(0,o),0.01,1.3))
u=p.c
N.hy8(w,A.J,g,d,u,p.d>9.5?0.5+0.3*Math.sin(u*3+d):0)
u=new B.m(0,g*1.42)
t=B.c1(u,g*0.62,g*2.5)
s=g*0.31
r=B.bx(t,new B.aP(s,s))
$.U()
q=B.M()
q.r=A.c.gp(0)
w.aq(r,q)
w.aq(B.bx(t,new B.aP(s,s)),N.aiS(A.bH,g*0.05))
D.iyA(w,"\u2665 "+e,u,g*0.4,A.qU,g*2.2)
v.restore()},
$S:1689}
D.fQ8.prototype={
$3(d,e,f){var w,v,u,t,s=this.a.$2(f,0.5)
if(s<=0)return
w=A.h.D(A.n3.aB(0,s),0.01,1.3)*(1+0.07*Math.sin(this.b*6))
v=this.c
u=e*w
$.U()
t=B.M()
t.r=A.bH.gp(0)
v.P(d,u,t)
t=B.M()
t.b=A.af
t.c=2
t.r=A.c.gp(0)
v.P(d,u,t)
D.aTg(v,"\u2665",d.aI(0,new B.m(e*0.5*w,e*0.62*w)),e*1.3*w,A.c,A.aU,0,null)},
$S:437}
D.fQb.prototype={
$2(d,e){var w,v,u=this.a,t=u.a
u=u.c-t
t+=u*0.08
w=this.b
v=w*d
return new B.a5(t,v,t+u*0.84,v+w*e)},
$S:1691}
D.hjA.prototype={
$3(d,e,f){var w=this
return new D.YC(w.d,w.e,w.a,w.c,w.b,null)},
$C:"$3",
$R:3,
$S:z+1}
D.hjB.prototype={
$4(d,e,f,g){var w=x.t
return new B.dc(e,!1,B.iz(A.z,g,null,new B.bi(B.cN(A.cn,e,null),new B.bq(0.85,1,w),w.k("bi<bS.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
D.f1q.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.ax=new B.m(v.a/u.a,v.b/u.b)
w.at=w.gC7()
w.CD()},
$S:0}
D.f1h.prototype={
$0(){var w,v=this.a
v.f=0
v.r=!1
w=this.c
v.ay=A.n.F(A.n.F(this.b,w)+w,w)
v.ch=v.gC7()
v.CD()},
$S:0}
D.f1p.prototype={
$0(){var w,v=this.a
if(v.gazv()){w=v.ahy()
v.ay=w==null?v.ay:w
v.ch=v.gC7()}else{v.as=v.gC7()
v.x=Math.max(1,v.x)}v.CD()},
$S:0}
D.f1e.prototype={
$1(d){return new D.Jw(C.TB[this.b],new D.f1d(this.a,d),null)},
$S:z+4}
D.f1d.prototype={
$0(){this.a.a=!0
B.a6(this.b,!1).e3()},
$S:0}
D.f1f.prototype={
$0(){var w,v=this.a
v.e=A.n.F(v.gyX()+1,10)
w=v.gRJ().y
w=w==null?null:A.n.ao(w.a,1000)
v.x=w==null?1:w
v.as=v.gC7()},
$S:0}
D.f1c.prototype={
$0(){var w,v=this.a
v.f=-1
v.e=A.n.F(v.gyX()+this.b,10)
if(v.gyX()<0)v.e=v.gyX()+10
w=v.gRJ().y
w=w==null?null:A.n.ao(w.a,1000)
v.x=w==null?1:w
v.as=v.gC7()
v.Ys()
v.CD()},
$S:0}
D.f1g.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1
w.ay=0
w.ch=w.gC7()
w.CD()},
$S:0}
D.f1w.prototype={
$2(d,e){var w,v,u=null,t=e.d*0.14,s=A.h.D(t*0.62,18,30),r=this.a,q=r.y?r.gb4u():u,p=x.p
q=B.a([B.aA(A.c_,B.ca(r.gRJ(),new D.f1t(r),u),A.y,!1,C.hRN,q,u,u,u,new D.f1u(r),u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.f1v(r,e),u,u,u,!1,A.a4)],p)
if(r.r)q.push(r.bJL())
if(this.b&&!r.r&&r.ahy()!=null){w=A.c.j(0.92)
v=s*0.42
q.push(B.ao(t/2-s/2,B.aE(!1,A.a3,!0,u,B.aN(!1,u,!0,new B.C(new B.R(v,0,v,0),B.A(B.a([B.V(A.kT,A.ay,u,u,u,s*0.55),new B.a4(s*0.18,u,u,u),B.c("Learn more",u,u,u,u,u,u,B.l(u,u,A.ay,u,u,u,u,u,u,u,u,s*0.44,u,u,A.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],p),A.l,u,A.e,A.P,0,u,u),u),A.nD,!0,u,u,u,u,C.hRv,u,u,u,u,u,u,r.gcgE(),u,u,u,u,u,u,u),A.f,w,0,u,u,A.nD,u,u,A.ai),s,u,u,t*0.3,u,u))}return new B.am(A.a0,u,A.b7,A.t,q,u)},
$S:64}
D.f1v.prototype={
$1(d){var w=this.b
return this.a.cgK(d.b,new B.av(B.aR(1/0,w.a,w.b),B.aR(1/0,w.c,w.d)))},
$S:56}
D.f1u.prototype={
$1(d){var w,v,u,t=d.d
if(t==null)t=0
if(Math.abs(t)>120){w=this.a
v=t<0?1:-1
if(w.gazv()){u=w.ahy()
w.cgG((u==null?0:u)+v)}else w.ahz(v)}},
$S:37}
D.f1t.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.gRJ().y,o=p==null?r:A.n.ao(p.a,1000),n=(o==null?0:o)/1000,m=q.x===0&&q.a.f?n:99
p=n-q.at
w=p<1.4?new D.b1M(q.ax,p):r
v=q.gazv()
u=Math.max(0,n-q.ch)
t=v?A.n.F(q.ay+A.h.bb(u/10),14):r
if(v)s=u
else s=m<3?n:Math.max(0,n-q.gaUf())
return B.b5(r,r,r,new D.bAI(q.gyX(),q.f,s,m,w,t,r),A.hj)},
$S:54}
D.f1x.prototype={
$0(){var w=this.a
return w.l(w.gbeC())},
$S:0}
D.f1r.prototype={
$0(){var w=this.a
w.y=this.b
w.z=!1
w.CD()},
$S:0}
D.f1s.prototype={
$0(){var w=this.a
w.z=!w.z
w.CD()},
$S:0}
D.f1o.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.n(14),t=B.K(h?g:A.aS,A.r,1)
return B.aA(w,B.q(w,B.w(B.a([B.V(d,g,w,w,w,20),A.rZ,B.c(e,w,w,w,w,w,w,B.l(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.l,w,A.e,A.P,0,A.p),A.f,w,w,new B.p(v,w,t,u,w,w,A.m),w,w,w,A.jl,A.k_,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a4)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:601}
D.f1j.prototype={
$0(){return this.a.ahz(-1)},
$S:0}
D.f1k.prototype={
$0(){return this.a.ahz(1)},
$S:0}
D.f1l.prototype={
$0(){return this.a.ahz(0)},
$S:0}
D.f1m.prototype={
$0(){var w=this.a
return w.l(new D.f1i(w))},
$S:0}
D.f1i.prototype={
$0(){var w=this.a
w.r=!w.r
w.CD()},
$S:0}
D.f1n.prototype={
$0(){return this.a.b4s(0)},
$S:0}
D.f1b.prototype={
$0(){var w=this.a
return w.l(new D.f1a(w))},
$S:0}
D.f1a.prototype={
$0(){return this.a.r=!1},
$S:0}
D.fPP.prototype={
$1(d){var w,v,u,t,s=this,r=null,q=s.a,p=s.b,o=s.c,n=s.d
if(q==null){q=A.h.b8(d*2)
n=D.a4L(p,B.l(r,r,D.akl(s.e),r,r,r,r,r,"Roboto",r,r,q/2,r,r,o,r,1.1,!0,r,n,r,r,r,r,r,r),A.aU,r,1,1/0)
q=n}else{$.U()
w=B.M()
v=s.f
u=s.w
t=v.a-s.r*A.h.D(u,0,4000)
v=v.b
w.san(new B.a7(A.a5,A.a9,A.w,q,r,r).az(0,new B.a5(t,v,t+A.h.D(u,1,4000),v+d)))
p=B.h2(r,A.cK,r,1,r,B.cX(r,r,r,r,r,r,r,r,r,B.l(r,r,r,r,r,r,r,r,"Roboto",r,r,d,r,r,o,w,1.1,!0,r,n,r,r,r,r,r,r),p),A.a8,A.ca,r,A.e6,A.cb)
q=p}q.eM()
return q},
$S:339}
D.fB_.prototype={
$1(d){var w=new B.aK($.U().r,A.ak,null,null,B.a([],x.v)),v=B.B(d,x.H)
w.E(new B.zJ(v,!0))
return w},
$S:1693}
D.f18.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.f19.prototype={
$0(){return this.a.b4v(this.b)},
$S:0}
D.f15.prototype={
$2(d,e){return A.b6},
$S:38}
D.f14.prototype={
$2(d,e){var w=null,v=this.a,u=v.d===e?1.1:1
u=B.a([B.wr(v.b4w(e,18,46,6,A.c,80),A.b0,A.hf,u)],x.p)
if(v.d===e)u.push(new B.C(A.rn,B.c(C.iA[e].a,w,w,w,w,w,w,C.fZK,w,w,w),w))
return B.w(u,A.l,w,A.e,A.P,0,A.p)},
$S:600}
D.f16.prototype={
$0(){var w=this.a
return w.a.a8L(0,w.d)},
$S:0}
D.f17.prototype={
$2(d,e){return this.a.aBH(e,15,1/0,!0,8,A.c,1/0)},
$S:41}
D.f12.prototype={
$0(){var w=this.a
return w.a.a8L(0,w.d)},
$S:0}
D.f13.prototype={
$0(){return this.a.b4v(this.b)},
$S:0}
D.fMW.prototype={
$1(d){this.a.a.T$.push(new D.fMV())},
$S:7}
D.fMV.prototype={
$1(d){var w,v,u
$.hup=!1
w=B.B($.SO,x.K)
A.d.a7($.SO)
for(v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)w[u].t()},
$S:7};(function aliases(){var w=D.aQN.prototype
w.bE5=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
var u
w(u=D.aIK.prototype,"gcgE","ahA",2)
w(u,"gcd3","cd4",0)
w(u,"gb4q","cgD",0)
w(u,"gbeC","CD",0)
v(u,"gcgF","b4s",3)
w(u,"gcgL","cgM",0)
w(u,"gb4u","cgN",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.aG,[D.bUR,D.i9,D.t9,D.b1M,D.wR,D.yF,D.cZk,D.bxn])
v(B.ht,[D.bUS,D.fPQ,D.fJu,D.haN,D.fPI,D.haM,D.fG1,D.haZ,D.fDE,D.fQ6,D.fQ7,D.fQ8,D.hjA,D.hjB,D.f1e,D.f1v,D.f1u,D.f1o,D.fPP,D.fB_,D.fMW,D.fMV])
v(B.lp,[D.cJb,D.aqU])
v(B.j2,[D.fEs,D.fQa,D.fQ9,D.fQb,D.f1w,D.f1t,D.f15,D.f14,D.f17])
v(B.j1,[D.fEt,D.fEu,D.fEv,D.fEw,D.fEx,D.fEy,D.haO,D.haP,D.haQ,D.haR,D.haS,D.c7F,D.f1q,D.f1h,D.f1p,D.f1d,D.f1f,D.f1c,D.f1g,D.f1x,D.f1r,D.f1s,D.f1j,D.f1k,D.f1l,D.f1m,D.f1i,D.f1n,D.f1b,D.f1a,D.f18,D.f19,D.f16,D.f12,D.f13])
v(B.aw,[D.Jw,D.b7c])
v(B.af,[D.YC,D.avC])
v(B.ai,[D.aQN,D.bqu])
u(D.aIK,D.aQN)
v(B.mm,[D.bAI,D.beR])
w(D.aQN,B.cm)})()
B.jk(b.typeUniverse,JSON.parse('{"Jw":{"aw":[],"x":[]},"YC":{"af":[],"x":[]},"aIK":{"ai":["YC"]},"bAI":{"aC":[]},"avC":{"af":[],"x":[]},"bqu":{"ai":["avC"]},"b7c":{"aw":[],"x":[]},"beR":{"aC":[]},"P_":{"af":[],"x":[]}}'))
var y={a:"The number of bytes to view must be a multiple of 4"}
var x=(function rtii(){var w=B.as
return{J:w("bMO"),V:w("N<ac>"),O:w("N<u>"),X:w("N<i9>"),g:w("N<m>"),v:w("N<h7>"),s:w("N<o>"),p:w("N<x>"),n:w("N<F>"),w:w("it"),H:w("m"),K:w("abz"),Q:w("dn<F>"),t:w("bq<F>"),W:w("b9<o>"),q:w("l7"),S:w("G"),o:w("~")}})();(function constants(){var w=a.makeConstList
C.b73=new B.dl(0.35,-0.25)
C.b8G=new B.Ex(2,"dst")
C.aje=new B.u(1,0.0196078431372549,0.03137254901960784,0.058823529411764705,A.q)
C.bze=new B.u(1,0.043137254901960784,0.10196078431372549,0.2,A.q)
C.dwl=w([C.aje,C.bze],x.O)
C.cfS=new B.a7(A.aY,A.b2,A.w,C.dwl,null,null)
C.bbT=new B.p(null,null,null,null,null,C.cfS,A.m)
C.bwI=new B.u(1,0.42745098039215684,0.47843137254901963,0.5764705882352941,A.q)
C.bkM=new B.u(1,0.16862745098039217,0.1803921568627451,0.26666666666666666,A.q)
C.bm0=new B.u(1,0.4823529411764706,0.29411764705882354,0.41568627450980394,A.q)
C.dKy=w([C.bwI,C.bkM,C.bm0],x.O)
C.ce6=new B.a7(A.ax,A.aC,A.w,C.dKy,null,null)
C.bbV=new B.p(null,null,null,null,null,C.ce6,A.m)
C.b76=new B.dl(0.5,-0.6)
C.bAE=new B.u(1,0.22745098039215686,0.054901960784313725,0.10980392156862745,A.q)
C.dqP=w([C.bAE,A.eE],x.O)
C.eTb=new B.bW(C.b76,1.3,A.w,null,0,C.dqP,null,null)
C.bc3=new B.p(null,null,null,null,null,C.eTb,A.m)
C.wX=new B.u(1,0.8392156862745098,0.7176470588235294,0.4823529411764706,A.q)
C.bab=new B.ax(C.wX,1,A.r,-1)
C.bao=new B.bE(A.a1,A.a1,C.bab,A.a1)
C.bcq=new B.p(null,null,C.bao,null,null,null,A.m)
C.bjJ=new B.u(1,0.027450980392156862,0.03137254901960784,0.047058823529411764,A.q)
C.a_c=new B.u(0.9490196078431372,0.06666666666666667,0.07450980392156863,0.09411764705882353,A.q)
C.bkj=new B.u(1,0.16470588235294117,0.16470588235294117,0.17647058823529413,A.q)
C.aiy=new B.u(1,0.6039215686274509,0.4196078431372549,0.07058823529411765,A.q)
C.NH=new B.u(1,0.16862745098039217,0.1843137254901961,0.21176470588235294,A.q)
C.a_f=new B.u(1,0.00784313725490196,0.01568627450980392,0.03529411764705882,A.q)
C.aiN=new B.u(1,0.5411764705882353,0.42745098039215684,0.06274509803921569,A.q)
C.aiY=new B.u(1,0.6588235294117647,0.6235294117647059,0.5647058823529412,A.q)
C.NP=new B.u(1,0.24705882352941178,0.5607843137254902,0.30196078431372547,A.q)
C.Cy=new B.u(1,0.7215686274509804,0.6980392156862745,0.6549019607843137,A.q)
C.ajq=new B.u(1,0.7215686274509804,0.45098039215686275,0.2,A.q)
C.bnT=new B.u(1,0.47843137254901963,0.3058823529411765,0.0196078431372549,A.q)
C.bpw=new B.u(1,0.01568627450980392,0.0196078431372549,0.0392156862745098,A.q)
C.O5=new B.u(1,1,0.23137254901960785,0.12156862745098039,A.q)
C.ak3=new B.u(1,0.00784313725490196,0.011764705882352941,0.0392156862745098,A.q)
C.Ob=new B.u(1,0.7215686274509804,0.7529411764705882,0.8,A.q)
C.za=new B.u(1,0.06666666666666667,0.0784313725490196,0.09411764705882353,A.q)
C.nV=new B.u(1,0.054901960784313725,0.07058823529411765,0.09411764705882353,A.q)
C.btU=new B.u(1,0.5411764705882353,0.41568627450980394,0.06274509803921569,A.q)
C.bv1=new B.u(1,0.2901960784313726,0.26666666666666666,0.23529411764705882,A.q)
C.bv4=new B.u(1,0.0196078431372549,0.18823529411764706,0.12156862745098039,A.q)
C.j4=new B.u(1,0.043137254901960784,0.12156862745098039,0.29411764705882354,A.q)
C.bvu=new B.u(1,0.054901960784313725,0.07058823529411765,0.13333333333333333,A.q)
C.ni=new B.u(1,0.09019607843137255,0.09019607843137255,0.10980392156862745,A.q)
C.bxk=new B.u(1,0.1843137254901961,0.43529411764705883,0.23137254901960785,A.q)
C.bxo=new B.u(1,0.08627450980392157,0.09411764705882353,0.10980392156862745,A.q)
C.bz7=new B.u(1,0.9058823529411765,0.8235294117647058,0.6509803921568628,A.q)
C.a1c=new B.u(1,1,0.9529411764705882,0.6274509803921569,A.q)
C.an9=new B.u(1,0.9607843137254902,0.7686274509803922,0.6039215686274509,A.q)
C.bBi=new B.u(1,0.10196078431372549,0.09019607843137255,0.0784313725490196,A.q)
C.anj=new B.u(1,0.7176470588235294,0.4745098039215686,0.12156862745098039,A.q)
C.bG8=new B.R(0,0,0,1)
C.aol=new B.R(10,6,10,8)
C.aoC=new B.R(14,10,10,10)
C.bJP=new B.R(18,14,18,0)
C.bKc=new B.R(18,6,18,0)
C.bVF=new B.a_(62895,"MaterialIcons",!1)
C.QQ=new B.a_(62970,"MaterialIcons",!1)
C.atp=new B.a_(983316,"MaterialIcons",!1)
C.pa=new B.a_(983617,"MaterialIcons",!1)
C.c1Y=new B.ae(A.E8,13,A.ab,null,null,null)
C.c2J=new B.ae(A.oi,18,null,null,null,null)
C.c6u=new B.ae(A.eR,13,A.ab,null,null,null)
C.bYo=new B.a_(983768,"MaterialIcons",!1)
C.c76=new B.ae(C.bYo,13,A.c,null,null,null)
C.ccY=new B.a7(A.aY,A.b2,A.w,R.TL,null,null)
C.daH=w([A.bO,E.Hx,A.bO],x.O)
C.awl=new B.a7(A.a5,A.a9,A.w,C.daH,null,null)
C.dt8=w([A.bP,A.bl,A.dW],x.O)
C.ce2=new B.a7(A.ax,A.aC,A.w,C.dt8,null,null)
C.NV=new B.u(1,0.11764705882352941,0.30980392156862746,0.6392156862745098,A.q)
C.cVG=w([C.j4,C.NV,A.as,A.bO],x.O)
C.dAz=w([0,0.42,0.8,1],x.n)
C.ce8=new B.a7(A.aY,A.b2,A.w,C.cVG,C.dAz,null)
C.alw=new B.u(1,0.16862745098039217,0.18823529411764706,0.23137254901960785,A.q)
C.bA9=new B.u(1,0.788235294117647,0.8196078431372549,0.8627450980392157,A.q)
C.bwU=new B.u(1,0.34901960784313724,0.3764705882352941,0.43137254901960786,A.q)
C.d86=w([C.alw,C.bA9,C.bwU,C.alw],x.O)
C.cea=new B.a7(A.a5,A.a9,A.w,C.d86,A.Eu,null)
C.cIv=w([A.bP,A.d1],x.O)
C.awq=new B.a7(A.a5,A.a9,A.w,C.cIv,null,null)
C.dak=w([A.zc,A.aH],x.O)
C.ceK=new B.a7(A.a5,A.a9,A.w,C.dak,null,null)
C.bqa=new B.u(1,0.0784313725490196,0.3803921568627451,0.24705882352941178,A.q)
C.bwC=new B.u(1,0.043137254901960784,0.2901960784313726,0.18823529411764706,A.q)
C.bjO=new B.u(1,0.03137254901960784,0.2196078431372549,0.13725490196078433,A.q)
C.ddS=w([C.bqa,C.bwC,C.bjO],x.O)
C.cfn=new B.a7(A.ax,A.aC,A.w,C.ddS,null,null)
C.aiq=new B.u(1,0.12156862745098039,0.1411764705882353,0.18823529411764706,A.q)
C.chH=w(["Add every person","Link mums, dads, kids","Keep it for ever"],x.s)
C.dWt=new D.wR("NGMY Ads","\ud83d\udce2","Every NGMY ad, as a real 3D commercial",A.c8,-1)
C.dWn=new D.wR("Civic Registry","\ud83e\udeaa","Enroll your family in your community",A.di,0)
C.dWs=new D.wR("Jobs","\ud83d\udcbc","Find work and get hired",A.as,1)
C.dWy=new D.wR("NGMY Store","\ud83d\udecd\ufe0f","African food and traditions",A.fP,2)
C.dWz=new D.wR("Kiswahili","\ud83d\udde3\ufe0f","Learn Swahili and English",A.bW,3)
C.dWw=new D.wR("Doc Scanner","\ud83d\udcc4","Scan, save and share",A.ci,4)
C.dWo=new D.wR("Invoices","\ud83e\uddfe","Professional invoices",A.bH,5)
C.dWl=new D.wR("Calendar","\ud83d\udcc5","This month, today lit up",A.aD,-2)
C.iA=w([C.dWt,C.dWn,C.dWs,C.dWy,C.dWz,C.dWw,C.dWo,C.dWl],B.as("N<wR>"))
C.Wq=new B.y(2,3)
C.Wr=new B.y(3,4)
C.cBK=w([A.kS,A.A5],B.as("N<a_>"))
C.cFr=w([A.ay,A.cy,F.nk],x.O)
C.amf=new B.u(1,0.24705882352941178,0.22745098039215686,0.2,A.q)
C.dzj=w(["A Registry ID card for every member","Birthdays and children remembered","Votes and receipts everyone can see"],x.s)
C.dUu=new D.i9(A.f9,"Registry ID","Active")
C.dUi=new D.i9(A.Iy,"Birthdays","On")
C.dUL=new D.i9(A.p8,"Community vote","Open")
C.dMJ=w([C.dUu,C.dUi,C.dUL],x.X)
C.Ve=new D.aqU(1,"card")
C.dUZ=new D.t9(null,"NGMY Civic Registry",A.mE,A.dl,A.aH,"Your family.","Counted. Helped.","Enroll your whole family in the community registry.",C.dzj,"Civic Registry",6,"#","Family members enrolled",0,C.dMJ,C.Ve,"REGISTRY ID","One card for your whole community life.","NGMY Hub tab, then Civic Registry")
C.dqe=w(["Find jobs near you","Book house repairs and workers","Advisors help with applications"],x.s)
C.dUX=new D.i9(V.Ry,"Warehouse helper","Apply")
C.dUE=new D.i9(A.Rb,"House repair","Book")
C.dUK=new D.i9(A.Ab,"House worker","Hire")
C.d_P=w([C.dUX,C.dUE,C.dUK],x.X)
C.uf=new D.aqU(2,"badge")
C.dVa=new D.t9(A.aua,"NGMY Jobs and Help",A.qg,A.ki,A.aQ,"Need work?","Get hired.","Jobs, house repairs and house workers, all in one Help Center.",C.dqe,"Help Center",24,"#","Jobs near you",0,C.d_P,C.uf,"HIRED","From the search to the first paycheck.","NGMY Hub tab, then Help Center")
C.doV=w(["African food and traditions","Open your own store","Support Congolese and African sellers"],x.s)
C.bXH=new B.a_(983309,"MaterialIcons",!1)
C.dUw=new D.i9(C.bXH,"Fufu flour 2 kg","$12")
C.bWZ=new B.a_(63590,"MaterialIcons",!1)
C.dUl=new D.i9(C.bWZ,"Congolese coffee","$18")
C.dUv=new D.i9(A.asB,"Wax print fabric","$15")
C.dxQ=w([C.dUw,C.dUl,C.dUv],x.X)
C.dV_=new D.t9(A.Rr,"NGMY Store",A.kq,A.ki,A.cY,"Shop our community.","Sell yours too.","Buy and sell inside NGMY. Approved members can open a store.",C.doV,"NGMY Store",45,"$#.00","Your cart",0,C.dxQ,C.uf,"OPEN NOW","Every order supports our community.","NGMY Hub tab, then NGMY Store")
C.au5=new B.a_(983989,"MaterialIcons",!1)
C.dgU=w(["Short daily lessons","A picture for every word","Swahili and English both ways"],x.s)
C.dUp=new D.i9(C.au5,"Jambo","Hello")
C.dUq=new D.i9(A.hS,"Asante","Thank you")
C.dUn=new D.i9(A.xv,"Familia","Family")
C.dw1=w([C.dUp,C.dUq,C.dUn],x.X)
C.dV2=new D.t9(C.au5,"Kiswahili School",A.pb,A.tl,A.mu,"Habari!","Learn Swahili.","Learn Swahili and English, one short lesson at a time.",C.dgU,"Kiswahili School",12,"# days","Your learning streak",0,C.dw1,C.uf,"KARIBU","Karibu means welcome.","Creator Hub tab, then Kiswahili School")
C.cSB=w(["Sharp scans from your camera","Saved as a PDF","Share it anywhere"],x.s)
C.dUW=new D.i9(A.tV,"Lease.pdf","2 pages")
C.dUO=new D.i9(A.h5,"Receipt.pdf","1 page")
C.dUT=new D.i9(A.mE,"ID copy.pdf","Shared")
C.dm2=w([C.dUW,C.dUO,C.dUT],x.X)
C.dUY=new D.t9(P.IU,"Document Scanner",A.a4T,A.ajP,A.hn,"Paper in.","PDF out.","Scan, save and share your papers in seconds.",C.cSB,"Document Scanner",3,"# pages","Scanned today",0,C.dm2,C.uf,"PDF","Every paper, safe on your phone.","NGMY Hub tab, then Document Scanner")
C.dCl=w(["Your logo and business details","Totals worked out for you","Send it as a PDF"],x.s)
C.dUA=new D.i9(A.E_,"Kitchen repair","$850")
C.dUP=new D.i9(A.IM,"Materials","$320")
C.dUj=new D.i9(A.E3,"Delivery","$80")
C.cu8=w([C.dUA,C.dUP,C.dUj],x.X)
C.dV5=new D.t9(A.kU,"NGMY Invoices",A.h5,A.ke,A.c8,"Look professional.","Get paid faster.","Make clean invoices and receipts in minutes.",C.dCl,"Invoice 1042",1250,"$#.00","Total due",0,C.cu8,C.uf,"PAID","Paid. Stamped. Done.","Tool Hub tab, then Business Essentials")
C.dqn=w(["Grandparents to grandchildren","A photo on every branch","Share it with the family"],x.s)
C.bWk=new B.a_(63229,"MaterialIcons",!1)
C.dUt=new D.i9(C.bWk,"Grandparents","4")
C.bXq=new B.a_(983134,"MaterialIcons",!1)
C.dUo=new D.i9(C.bXq,"Parents","6")
C.dUC=new D.i9(A.QU,"Children","8")
C.dLx=w([C.dUt,C.dUo,C.dUC],x.X)
C.dV6=new D.t9(F.aue,"NGMY Family Tree",A.QK,A.nd,A.NG,"Every branch.","Every story.","Grow your family tree and write your family book.",C.dqn,"Family Tree",18,"#","Family members",0,C.dLx,C.uf,"FAMILY","Family is everything.","Profile tab, then Worksheets, then Family Tree")
C.dzc=w(["Kept safe on the server","A receipt for every payment","Rewards in one place"],x.s)
C.dUI=new D.i9(A.ja,"Crown reward","+$1.00")
C.dUN=new D.i9(A.kS,"House Care","-$25.00")
C.dUJ=new D.i9(A.Rm,"Gift received","+$20.00")
C.dId=w([C.dUI,C.dUN,C.dUJ],x.X)
C.a9B=new D.aqU(0,"coin")
C.dV0=new D.t9(null,"NGMY Wallet",A.jH,A.wU,A.eL,"One balance.","Everywhere.","Your NGMY balance is the same on every phone you use.",C.dzc,"NGMY Wallet",1250.75,"$#","Balance",2,C.dId,C.a9B,"$","Your money, always in sync.","Your balance shows on Home and all across NGMY")
C.dG8=w(["Quick arcade games","Play offline, counted later","Every win has a receipt"],x.s)
C.dUU=new D.i9(A.oe,"Lucky Dice","Play")
C.dUk=new D.i9(A.R0,"Puzzle Rush","Play")
C.dUr=new D.i9(A.m8,"Top score","2,400")
C.dEO=w([C.dUU,C.dUk,C.dUr],x.X)
C.dV3=new D.t9(null,"NGMY Game Center",A.oj,A.m1,A.be,"Play.","Win coins.","Arcade games in the Vault Channel, with your own game receipts.",C.dG8,"Vault Arcade",2400,"#","High score",0,C.dEO,C.a9B,"WIN","Game on, any time.","Home tab, then Vault Channel")
C.d3R=w(["Parts that really work","An AI Inventor to help you","See how electricity flows"],x.s)
C.bVE=new B.a_(62894,"MaterialIcons",!1)
C.dUz=new D.i9(C.bVE,"Battery","9 V")
C.dUH=new D.i9(C.pa,"Switch","On")
C.dUM=new D.i9(L.lg,"Bulb","Lit")
C.dJm=w([C.dUz,C.dUH,C.dUM],x.X)
C.dV1=new D.t9(L.lg,"NGMY Electronics Lab",I.vB,A.zc,A.b5,"Build it.","Watch it light up.","Wire real circuits: batteries, switches, bulbs, TVs and more.",C.d3R,"Electronics Lab",9,"# V","Battery",0,C.dJm,C.uf,"IT WORKS","Learn by building.","Home tab, then Core Protocol, then Electronics Lab")
C.djj=w(["Chat like with a real person","Help with jobs and benefits","Answers in Swahili too"],x.s)
C.dUB=new D.i9(A.DU,"How do I apply?","Answered")
C.dUR=new D.i9(A.tV,"Check my letter","Done")
C.dUy=new D.i9(A.pb,"Jibu kwa Kiswahili","Sawa")
C.dfx=w([C.dUB,C.dUR,C.dUy],x.X)
C.dV9=new D.t9(A.vD,"NGMY Advisors",A.Ar,A.qU,A.cY,"Questions?","Ask an advisor.","Friendly AI advisors for jobs, applications and everyday life.",C.djj,"NGMY Advisors",24,"# / 7","Always here",0,C.dfx,C.uf,"ASK ME","Help is one message away.","Advisors tab")
C.dJE=w(["Walk through every room","Wire lights and outlets","Learn a trade step by step"],x.s)
C.dUV=new D.i9(F.asW,"Frame","Done")
C.dUG=new D.i9(I.vB,"Wiring","Done")
C.dUm=new D.i9(I.a5l,"Plumbing","Now")
C.dM3=w([C.dUV,C.dUG,C.dUm],x.X)
C.dV4=new D.t9(A.kS,"NGMY Construction Lab",A.ry,A.iP,A.as,"Frame. Wire.","Finish a house.","Real 3D wiring, plumbing and a whole house to build.",C.dJE,"Construction Lab",86,"#%","House finished",0,C.dM3,C.uf,"BUILT","Learn the trade, room by room.","Home tab, then Core Protocol, then Construction Lab")
C.dt5=w(["Record and edit audio","Make videos with titles","QR codes and Doc Share"],x.s)
C.dUs=new D.i9(A.og,"Recorder Studio","Open")
C.dUQ=new D.i9(A.Ri,"Video Studio","Open")
C.dUx=new D.i9(A.jJ,"QR Generator","Open")
C.d7L=w([C.dUs,C.dUQ,C.dUx],x.X)
C.dV7=new D.t9(A.fT,"NGMY Creator Hub",A.eb,A.i4,A.c8,"Record. Film.","Create.","Recorder, Video Studio, QR codes and more in one place.",C.dt5,"Creator Hub",8,"#","Studios ready for you",0,C.d7L,C.uf,"ACTION","Your ideas, made real.","Creator Hub tab")
C.dBX=w(["Many designs to choose from","Your logo and your colours","Share by QR or as a picture"],x.s)
C.dUS=new D.i9(A.ma,"Design","Midnight")
C.bXB=new B.a_(983243,"MaterialIcons",!1)
C.dUD=new D.i9(C.bXB,"QR code","On")
C.dUF=new D.i9(A.IY,"Shared","12 times")
C.dCn=w([C.dUS,C.dUD,C.dUF],x.X)
C.dV8=new D.t9(null,"NGMY Business Cards",A.a4P,A.cZ,A.fN,"First impressions","that last.","Design a card people remember and share it with a QR code.",C.dBX,"Business Card",250,"#","Card scans",0,C.dCn,C.Ve,"YOUR NAME","Hand it over. Be remembered.","Tool Hub tab, then Business Card Creator")
C.TB=w([C.dUZ,C.dVa,C.dV_,C.dV2,C.dUY,C.dV5,C.dV6,C.dV0,C.dV3,C.dV1,C.dV9,C.dV4,C.dV7,C.dV8],B.as("N<t9>"))
C.daP=w([A.bl,A.bP,A.cy],x.O)
C.bon=new B.u(1,0.5411764705882353,0.3333333333333333,0.13725490196078433,A.q)
C.dg8=w([C.ajq,C.an9,C.bon],x.O)
C.fns=new B.aW(-0.3,0.32,0.2)
C.fkO=new B.aW(-0.08,0.17,0.22)
C.fkP=new B.aW(0.14,0.14,0.2)
C.fmE=new B.aW(0.34,0.3,0.2)
C.fpe=new B.aW(0,0.32,0.26)
C.fml=new B.aW(-0.42,0.46,0.15)
C.fp9=new B.aW(0.42,0.46,0.15)
C.fnK=new B.aW(0,0.07,0.15)
C.aEL=w([C.fns,C.fkO,C.fkP,C.fmE,C.fpe,C.fml,C.fp9,C.fnK],B.as("N<+(F,F,F)>"))
C.dsw=w([A.c,A.fE,A.aH],x.O)
C.duc=w([11,9,10,8,0,12,13,2],B.as("N<G>"))
C.ezx=new D.yF("NGMY Tree Story","A family grows, one branch at a time")
C.ezw=new D.yF("NGMY Store","Open the doors to something new")
C.ezy=new D.yF("NGMY Construction Lab","Build, wire and finish a real house")
C.ezr=new D.yF("NGMY Electronics Lab","Build circuits that really light up")
C.ezu=new D.yF("NGMY Advisors","Say hi to a friendly advisor")
C.ezs=new D.yF("Spark Adventure","Follow Sparky round a circuit board")
C.ezz=new D.yF("NGMY Game Center","Play games and win coins")
C.ezt=new D.yF("NGMY Business Cards","Make a card people remember")
C.ezq=new D.yF("NGMY Civic Registry","Your family, counted and helped")
C.ezv=new D.yF("NGMY Creator Hub","Record, film and create")
C.U5=w([C.ezx,C.ezw,C.ezy,C.ezr,C.ezu,C.ezs,C.ezz,C.ezt,C.ezq,C.ezv],B.as("N<yF>"))
C.dwt=w([A.dl,A.cw,A.Hc],x.O)
C.dAf=w(["For you","Apps","Library"],x.s)
C.aFP=w([-16,16],x.n)
C.Uu=w([-22,22],x.n)
C.Uv=w([-24,24],x.n)
C.a8q=w([-5,5],x.n)
C.bey=new B.ac(0,A.G,A.bc,A.dv,14)
C.dGP=w([C.bey],x.V)
C.dK4=w(["M","T","W","T","F","S","S"],x.s)
C.aMe=new B.d2([1,7,2,0,3,1,4,2,6,3,7,6,8,4,9,5],B.as("d2<G,G>"))
C.bpM=new B.u(1,0.054901960784313725,0.16470588235294117,0.22745098039215686,A.q)
C.bB_=new B.u(1,0.027450980392156862,0.08235294117647059,0.12941176470588237,A.q)
C.dki=w([C.bpM,C.bB_,C.a_f],x.O)
C.eT1=new B.bW(A.C9,1.1,A.w,null,0,C.dki,A.vT,null)
C.bwn=new B.u(1,0.9607843137254902,0.7725490196078432,0.25882352941176473,A.q)
C.dhf=w([T.CY,C.bwn,C.anj],x.O)
C.eT6=new B.bW(A.Zh,0.5,A.w,null,0,C.dhf,A.md,null)
C.aUZ=new B.y("SONY",A.bP)
C.f03=new B.y(3,E.Hx)
C.f1l=new B.y(0.45,0.05)
C.f2i=new B.y(-0.35,-0.05)
C.f3r=new B.y(2,A.bD)
C.aV0=new B.y("B&O",C.amf)
C.f87=new B.y("SAMSUNG",A.cG)
C.f9E=new B.y(0,A.iP)
C.aVa=new B.y("LG",A.dW)
C.fcT=new B.y(1,A.v)
C.fdg=new B.y(-1.6,0.9)
C.feV=new B.y(1.6,0.9)
C.fhg=new B.y(1.6,-0.9)
C.fj5=new B.y(-1.25,-0.62)
C.fjT=new B.y(-1.6,-0.9)
C.fs4=new B.b3([1.25,-0.62,-1,0])
C.fsg=new B.b3([-1.25,-0.62,0,1])
C.fsn=new B.b3([1.25,0.62,0,-1])
C.ftR=new B.b3([-1.25,0.62,1,0])
C.c7G=new B.ae(A.eR,11,A.ab,null,null,null)
C.fXr=new B.H(!0,A.aR,null,null,null,null,9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hkU=new B.D("Search",null,C.fXr,null,null,null,null,null,null,null,null,null)
C.cXw=w([C.c7G,A.pw,C.hkU],x.p)
C.fxs=new B.bZ(A.aJ,A.e,A.i,A.l,null,A.p,null,0,C.cXw,null)
C.fEE=new B.hI(3,5,5,1.35,null)
C.h4y=new B.D("Buttons hidden. Double-tap to show them again.",null,null,null,null,null,null,null,null,null,null,null)
C.aY2=new B.b4(C.h4y,null,null,null,null,null,null,null,A.iZ,null,null,null,null,A.o3,!1,null,null,null,A.t,null)
C.bzS=new B.u(1,0.9450980392156862,0.9098039215686274,0.8470588235294118,A.q)
C.fMb=new B.H(!0,C.bzS,null,"serif",null,null,15,A.k0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fUv=new B.H(!0,A.ab,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fV9=new B.H(!0,A.aR,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.adT=new B.H(!0,A.ab,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.b_n=new B.H(!0,A.ab,null,null,null,null,10,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fZK=new B.H(!0,A.c,null,null,null,null,8.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h_9=new B.H(!0,A.c,null,null,null,null,14.5,A.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h0n=new B.H(!0,A.ab,null,null,null,null,8.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h0H=new B.H(!0,C.aiY,null,null,null,null,8.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fRJ=new B.H(!0,A.aE,null,null,null,null,9.5,A.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h37=new B.D("NGMY Apps",null,C.fRJ,null,null,null,null,null,null,null,null,null)
C.fNX=new B.H(!0,C.wX,null,null,null,null,8,A.a7,null,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h6x=new B.D("BANG & OLUFSEN",null,C.fNX,null,null,null,null,null,null,null,null,null)
C.fUb=new B.H(!0,A.v,null,null,null,null,9,A.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h7_=new B.D("Open",null,C.fUb,null,null,null,null,null,null,null,null,null)
C.hak=new B.D("Home",null,C.b_n,null,null,null,null,null,null,null,null,null)
C.hbs=new B.D("SAMSUNG",null,A.aZY,null,null,null,null,null,null,null,null,null)
C.hhH=new B.D("LG",null,A.yq,null,null,null,null,null,null,null,null,null)
C.h17=new B.H(!0,A.aE,null,null,null,null,10,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hlX=new B.D("WHERE TO FIND IT",null,C.h17,null,null,null,null,null,null,null,null,null)
C.ho6=new B.D("tv",null,A.qF,null,null,null,null,null,null,null,null,null)
C.hpq=new B.D("Watch again",null,A.cg,null,null,null,null,null,null,null,null,null)
C.fRD=new B.H(!0,C.wX,null,null,null,null,8.5,null,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hqj=new B.D("OPEN",null,C.fRD,null,null,null,null,null,null,null,null,null)
C.hQ9=new B.b9("tv-maker-name",x.W)
C.hQe=new B.b9("ad-info-ok",x.W)
C.hQn=new B.b9("tv-maker-apple",x.W)
C.hQM=new B.b9("ad-info-sheet",x.W)
C.hRb=new B.b9("ad-info-find",x.W)
C.hRo=new B.b9("tv-info",x.W)
C.hRv=new B.b9("tv-learn-more",x.W)
C.hRI=new B.b9("tv-frame",x.W)
C.hRN=new B.b9("tv-picture",x.W)
C.hRO=new B.b9("tv-fullscreen",x.W)
C.hRX=new B.b9("ad-info-replay",x.W)
C.hSo=new D.cJb(0,"triangles")})();(function staticFields(){$.aT6=B.S(B.as("aG"),B.as("bxn"))
$.SO=B.a([],B.as("N<abz>"))
$.hup=!1
$.hxa=!1
$.ail=B.S(B.as("aG"),B.as("iV"))})()};
(a=>{a["f7490sHQP9TJfkukkO3wsSd2GgU="]=a.current})($__dart_deferred_initializers__);