((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,P,L,Q,G,E,M,R,K,S,T,U,V,H,N,I,D={
aX3(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=e.length
if(A.n.F(p,2)!==0)throw B.V(B.dF('"positions" length must be even.',q))
w=h==null
if(!w&&h.length!==p)throw B.V(B.dF('"positions" and "textureCoordinates" lengths must match.',q))
v=f!=null
if(v&&f.length*2!==p)throw B.V(B.dF('"positions" and "colors" lengths must match.',q))
p=g==null
if(!p&&A.kA.aS(g,new D.bRY(e)))throw B.V(B.dF('"indices" values must be valid indices in the positions list.',q))
if(!A.oT.gar(e)){$.T()
u=v?J.uR(A.i3.gaT(f),f.byteOffset,f.length):q
v=$.hPb()[d.a]
t=$.eA.co()
w=w?q:h
s=u==null?q:u
r=new B.aVy(B.jl(t,"MakeVertices",[v,e,w,s,p?q:g]))}else r=q
return D.hTu(r)},
hTu(d){var w=new D.bRW(d)
w.bC4(d)
return w},
bRW:function bRW(d){this.a=d
this.b=$
this.c=!1},
bRY:function bRY(d){this.a=d},
bRX:function bRX(){},
cG3:function cG3(d,e){this.a=d
this.b=e},
fEu(d,e,f,g,h,i){var w,v,u,t=null
if(h==null){w=A.h.b8(e*2)
v=A.h.b8(g*4)
u=B.n(t,t,D.ajk(f),t,t,t,t,t,"Roboto",t,t,w/2,t,t,i,t,1.12,!0,t,v/4,t,t,t,t,t,t)
return D.a44(d,u,A.aP,t,1,1/0)}$.T()
w=B.L()
w.san(h)
w=B.cY(t,t,t,t,t,t,t,t,t,B.n(t,t,t,t,t,t,t,t,"Roboto",t,t,e,t,t,i,w,1.12,!0,t,g,t,t,t,t,t,t),d)
w=B.ha(t,A.cM,t,1,t,w,A.a8,A.cg,t,A.e5,A.ci)
w.nJ(1/0)
return w},
mv(d,e,f,g,h,i,j,k,l,m){var w,v,u,t
if(e.length===0||g<1)return 0
w=new D.fEg(j,f,i,l)
v=D.fEu(e,g,h,k,w.$1(g),m)
u=v.b.c
if(u>l&&u>0){t=g*l/u
v=D.fEu(e,t,h,k*l/u,w.$1(t),m)}v.a2(d,new B.k(f.a-v.b.c*i,f.b))
w=v.b.a.c
return w.gb2(w)},
hDI(d,e,f,g,h,i,j,k,l){var w,v,u=null,t=A.h.b8(g*2)
t=B.n(u,u,D.ajk(h),u,u,u,u,u,"Roboto",u,u,t/2,u,u,l,u,1.25,!0,u,u,u,u,u,u,u,u)
w=j===0
v=D.a44(e,t,w?A.aP:A.K,"\u2026",k,i)
t=f.a
t=w?t:t-i/2
v.a2(d,new B.k(t,f.b))
t=v.b.a.c
return t.gb2(t)},
Hh(d,e,f,g,h){var w,v,u,t=null
if(g<1)return
w=B.ly(e.a)
v=A.h.b8(g*2)
u=D.a44(w,B.n(t,t,D.ajk(h),t,t,t,t,t,e.b,t,t,v/2,t,t,t,t,1,!0,t,t,t,t,t,t,t,t),A.aP,t,1,1/0)
v=u.b
w=v.c
v=v.a.c
u.a2(d,f.av(0,new B.k(w/2,v.gb2(v)/2)))},
igA(d,e){var w=A.h.a7(d,e).split("."),v=B.o9(w[0],B.af("\\B(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new D.fy2(),null)
return w.length>1?v+"."+w[1]:v},
bEm(d,e,f,g){var w,v
if(e<=0)return
w=d.c
J.bq(w.save())
v=f.d-f.b
w.clipRect(B.hA(f.cr(v*0.08)),$.l9()[1],!0)
w.translate(0,(1-A.co.az(0,A.h.D(e,0,1)))*v*1.05)
g.$0()
w.restore()},
ikc(a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=a1.a,j=a1.b,i=0+k,h=new B.a1(0,0,i,0+j),g=$.T(),f=B.L(),e=a2.d,d=B.ap(e,A.w,0.05)
d.toString
w=B.ap(e,A.w,0.55)
w.toString
v=x.O
f.san(new B.c_(C.b5l,1.25,A.x,l,0,B.a([d,w,C.bnw],v),A.vl,l).aC(0,h))
a0.aG(h,f)
u=Math.sin(a3*0.35)*k*0.04
t=new B.aH(g.r,A.ai,l,l,B.a([],x.v))
t.E(new B.b0(k*0.52+u,0))
t.E(new B.aq(k*0.7+u,0))
t.E(new B.aq(k*0.98,j))
t.E(new B.aq(k*0.34,j))
t.E(new B.by())
g=B.L()
g.san(new B.ab(A.aZ,A.b0,A.x,B.a([A.c.j(0.1),A.c.j(0)],v),l,l).aC(0,h))
a0.ae(t,g)
s=j*0.8
g=s+(j-s)
f=B.L()
f.san(new B.ab(A.aZ,A.b0,A.x,B.a([B.ap(e,A.w,0.6).j(0.85),A.w],v),l,l).aC(0,new B.a1(0,s,i,g)))
a0.aG(new B.a1(0,s,i,g),f)
f=s-1
g=B.L()
e=a2.e
g.san(new B.ab(A.a5,A.a9,A.x,B.a([A.L,e.j(0.55),A.L],v),l,l).aC(0,new B.a1(0,s,i,s+2)))
a0.aG(new B.a1(0,f,i,f+2),g)
r=a1.gdi()>=300
q=new B.e6()
q.d0(a4*7+3)
for(i=a3*1.3,g=a3*k*0.012,f=k*1.1,d=k*0.05,p=0;p<9;++p){w=A.h.F(q.ah()*k+g*(0.5+q.ah()),f)
v=q.ah()
o=j*(0.025+q.ah()*0.05)
n=(p&1)===0?e:A.c
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=n.j(0.06+0.08*(0.5+0.5*Math.sin(i+p))).gp(0)
if(r)m.y=new B.h2(A.I,o*0.5)
a0.O(new B.k(w-d,v*j*0.72),o,m)}},
hBp(d,e,f,g,h,i){var w
$.T()
w=B.L()
w.r=A.w.j(h).gp(0)
if(i)w.y=new B.h2(A.I,g*0.6)
d.c3(B.bX(e,g,f),w)},
hhs(d,e,f,g){var w=B.dA(),v=w.a
v.$flags&2&&B.aj(v)
v[11]=1/(d*2.6)
w.fX(e)
w.kU(f)
w.en(0,0,g,1)
return w},
ihv(d,e,f,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=f*0.49,i=j*0.17,h=B.bv(B.bX(A.J,f,j),new B.aL(i,i)),g=j*0.085
$.T()
w=B.L()
i=h.a
v=h.b
u=h.c
t=h.d
w.san(C.caF.aC(0,new B.a1(i,v,u,t)))
for(s=d.c,r=e.a,q=e.b,p=6;p>=1;--p){J.bq(s.save())
s.translate(r,q)
o=D.hhs(f,a0,a1,g*p/6)
s.concat(B.bHp(B.E7(o.a)))
d.ap(h,w)
s.restore()}J.bq(s.save())
s.translate(r,q)
d.az(0,D.hhs(f,a0,a1,0).a)
r=$.T()
q=B.L()
q.r=C.bhM.gp(0)
d.ap(h,q)
q=h.cr(-(j*0.006))
o=B.L()
o.b=A.ab
o.c=j*0.012
o.san(C.cay.aC(0,new B.a1(i,v,u,t)))
d.ap(q,o)
n=h.cr(-(j*0.035))
J.bq(s.save())
s.clipRRect(B.mR(n),$.my(),!0)
o=n.a
q=n.b
t=n.c
u=n.d
D.ijc(d,new B.a1(o,q,t,u),a2,a3)
v=t-o
m=o+v*(0.2-a0*0.6)
l=new B.aH(r.r,A.ai,k,k,B.a([],x.v))
l.E(new B.b0(m,q))
l.E(new B.aq(m+v*0.45,q))
l.E(new B.aq(m-v*0.15,u))
l.E(new B.aq(m-v*0.6,u))
l.E(new B.by())
v=B.L()
v.san(new B.ab(A.aZ,A.b0,A.x,B.a([A.c.j(0.16),A.c.j(0.02)],x.O),k,k).aC(0,new B.a1(o,q,t,u)))
d.ae(l,v)
s.restore()
v=j*0.04
v=B.bv(B.bX(new B.k(0,q+j*0.06),j*0.075,j*0.28),new B.aL(v,v))
q=B.L()
q.r=A.w.gp(0)
d.ap(v,q)
s.restore()},
ijc(c3,c4,c5,c6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=1e9,c0=c4.c,c1=c4.a,c2=c0-c1
$.T()
w=B.L()
v=c5.d
u=B.ap(v,A.w,0.72)
u.toString
t=x.O
w.san(new B.ab(A.aZ,A.b0,A.x,B.a([C.btm,u],t),b8,b8).aC(0,c4))
c3.aG(c4,w)
w=c4.b
u=c4.d
s=u-w
r=c1+c2
q=new B.a1(c1,w,r,w+s*0.3)
p=B.L()
o=c5.e
p.san(new B.ab(A.aC,A.aH,A.x,B.a([v,o],t),b8,b8).aC(0,q))
c3.aG(q,p)
p=c2*0.1
n=B.L()
n.r=A.c.j(0.08).gp(0)
c3.O(new B.k(r-p,w+c2*0.12),c2*0.42,n)
n=c2*0.045
D.mv(c3,"9:41",new B.k(c1+c2*0.09,w+c2*0.035),n,A.c,0,b8,0,b9,A.F)
r=c2*0.06
D.Hh(c3,C.bT9,new B.k(c0-p,w+r),r,A.c)
c0=c2*0.07
m=c1+c0
l=s*0.085
k=w+l
j=c2*0.17
i=c2*0.05
h=B.bv(new B.a1(m,k,m+j,k+j),new B.aL(i,i))
j=B.L()
j.r=A.c.j(0.22).gp(0)
c3.ap(h,j)
D.Hh(c3,c5.c,h.gbA(),c2*0.11,A.c)
j=h.c+i
k=h.b
D.mv(c3,c5.y,new B.k(j,k+c2*0.012),c0,A.c,0,b8,0,c2*0.62,A.u)
D.mv(c3,"NGMY",new B.k(j,k+c2*0.095),n,A.af,0,b8,c2*0.006,b9,A.F)
c1+=r
w+=s*0.215
k=c1+c2*0.88
g=B.bv(new B.a1(c1,w,k,w+s*0.165),new B.aL(r,r))
w=g.eO(new B.k(0,c2*0.015))
j=B.L()
j.r=A.w.j(0.25).gp(0)
c3.ap(w,j)
j=B.L()
j.r=A.c.gp(0)
c3.ap(g,j)
f=A.co.az(0,A.h.D((c6-1)/2.6,0,1))
r=g.a+r
j=g.b
w=g.d
c0=w-j
D.mv(c3,c5.as,new B.k(r,j+c0*0.16),c2*0.042,A.ao,0,b8,0,c2*0.6,A.P)
m=D.igA(c5.z*f,c5.at)
D.mv(c3,B.aE(c5.Q,"#",m),new B.k(r,j+c0*0.42),p,A.a_,0,b8,0,c2*0.58,A.u)
r=g.c-c2*0.25
j+=c0*0.32
e=B.bv(new B.a1(r,j,r+c2*0.2,j+c0*0.36),new B.aL(i,i))
c0=B.L()
c0.r=B.ap(o,A.c,0.75).gp(0)
c3.ap(e,c0)
c0=e.gbA()
j=B.ap(v,A.w,0.1)
j.toString
D.Hh(c3,A.ts,c0,c2*0.065,j)
d=w+s*0.04
a0=s*0.088
for(c0=a0+s*0.022,w=c5.ax,r=c3.c,p=a0*0.55,m=a0*0.33,j=a0*0.38,a1=a0*1.05,a2=c2*0.03,a3=c2*0.46,a4=c2*0.04,a5=c2*0.028,a6=c2*0.046,a7=c2*0.26,a8=0;a8<3;++a8){a9=w[a8]
b0=A.co.az(0,A.h.D(A.h.D((c6-(1.3+a8*0.35))/0.5,0,1),0,1))
if(b0>0){J.bq(r.save())
r.translate((1-b0)*c2*0.6,0)
b1=B.bv(new B.a1(c1,d,k,d+a0),new B.aL(n,n))
$.T()
b2=new B.ar(A.U,A.T,A.W,A.X,A.V)
b2.r=A.c.j(0.075*b0).gp(0)
c3.ap(b1,b2)
b2=b1.a
b3=b2+p
b4=b1.b
b4+=(b1.d-b4)/2
b5=new B.ar(A.U,A.T,A.W,A.X,A.V)
b5.r=o.j(0.22).gp(0)
c3.O(new B.k(b3,b4),m,b5)
b5=B.ap(o,A.c,0.2)
b5.toString
D.Hh(c3,a9.a,new B.k(b3,b4),j,b5)
D.mv(c3,a9.b,new B.k(b2+a1,b4-a2),i,A.c,0,b8,0,a3,A.P)
b2=B.ap(o,A.c,0.3)
b2.toString
D.mv(c3,a9.c,new B.k(b1.c-a4,b4-a5),a6,b2,1,b8,0,a7,A.F)
r.restore()}d+=c0}b6=A.h.D((c6-5.2)/0.15,0,1)*(1-A.h.D((c6-5.45)/0.2,0,1))
c0=c2*0.08
b7=B.bv(B.bX(new B.k(c4.gbA().a,u-l),s*0.075*(1-b6*0.08),c2*0.8*(1-b6*0.05)),new B.aL(c0,c0))
$.T()
c0=B.L()
s=b7.a
l=b7.c
c0.san(new B.ab(A.a5,A.a9,A.x,B.a([v,o],t),b8,b8).aC(0,new B.a1(s,b7.b,l,b7.d)))
c3.ap(b7,c0)
D.mv(c3,"Open NGMY",new B.k(b7.gbA().a,b7.gbA().b-c2*0.033),c2*0.052,A.c,0.5,b8,0,(l-s)*0.85,A.u)
if(b6>0){c0=b7.gbA()
c1=B.L()
c1.r=A.c.j(0.25*(1-b6)).gp(0)
c3.O(c0,i+b6*c2*0.3,c1)}},
ft1(a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="NGMY",a4=1e9
switch(a6.ay.a){case 0:w=B.c0(A.J,a7)
$.T()
v=B.L()
v.san(C.eNG.aC(0,w))
a5.c3(w,v)
v=B.L()
v.b=A.ab
v.c=a7*0.05
v.r=C.ahd.j(0.7).gp(0)
a5.O(A.J,a7*0.82,v)
for(v=a7*0.02,u=0;u<40;++u){t=u/40*3.141592653589793*2
s=Math.cos(t)
r=Math.sin(t)
q=Math.cos(t)
p=Math.sin(t)
o=new B.ar(A.U,A.T,A.W,A.X,A.V)
o.c=v
o.r=C.ahd.j(0.5).gp(0)
a5.ag(new B.k(s*a7*0.9,r*a7*0.9),new B.k(q*a7*0.97,p*a7*0.97),o)}n=a8?a3:a6.ch
v=n.length
if(v<=1)m=a7*0.95
else m=v<=3?a7*0.5:a7*0.36
v=-m*0.56
s=a7*1.4
D.mv(a5,n,new B.k(0,v+a7*0.03),m,A.rU.j(0.7),0.5,a2,0,s,A.u)
D.mv(a5,n,new B.k(0,v),m,C.blU,0.5,a2,0,s,A.u)
break
case 2:w=B.c0(A.J,a7)
$.T()
v=B.L()
v.san(E.aWT.aC(0,w))
a5.c3(w,v)
l=B.c0(A.J,a7*0.84)
v=B.L()
s=a6.e
r=B.ap(s,A.c,0.35)
r.toString
q=a6.d
p=B.ap(q,A.w,0.25)
p.toString
v.san(new B.c_(A.mD,0.5,A.x,a2,0,B.a([r,s,p],x.O),A.Af,a2).aC(0,l))
a5.c3(l,v)
v=B.L()
v.b=A.ab
v.c=a7*0.025
v.r=A.c.j(0.35).gp(0)
a5.O(A.J,a7*0.72,v)
if(a8)D.mv(a5,a3,new B.k(0,-a7*0.2),a7*0.38,A.c,0.5,a2,a7*0.02,a7*1.3,A.u)
else{v=a6.a
s=v==null
r=s?a6.c:v
p=a7*0.95
D.Hh(a5,r,new B.k(0,a7*0.03),p,B.ap(q,A.w,0.45).j(0.35))
D.Hh(a5,s?a6.c:v,A.J,p,A.c)}break
case 1:k=B.bX(A.J,a7*1.9,a7*3)
v=a7*0.16
j=B.bv(k,new B.aL(v,v))
if(a8){$.T()
s=B.L()
r=a6.d
q=B.ap(r,A.w,0.5)
q.toString
r=B.ap(r,A.w,0.75)
r.toString
s.san(new B.ab(A.aC,A.aH,A.x,B.a([q,r],x.O),a2,a2).aC(0,k))
a5.ap(j,s)
s=k.a
r=k.b
q=k.d
p=q-r
o=p*0.16
i=r+o
h=k.c
g=h-s
f=p*0.2
e=B.L()
e.r=A.w.j(0.85).gp(0)
a5.aG(new B.a1(s,i,s+g,i+f),e)
e=g*0.08
s+=e
p=r+p*0.5
r=a7*0.03
r=B.bv(new B.a1(s,p,s+g*0.55,p+o),new B.aL(r,r))
o=B.L()
o.r=A.c.j(0.9).gp(0)
a5.ap(r,o)
D.mv(a5,"ngmy.org",new B.k(h-e,q-f),v,A.af,1,a2,0,a4,A.P)
return}$.T()
v=B.L()
s=B.ap(a6.d,A.w,0.15)
s.toString
v.san(new B.ab(A.aC,A.aH,A.x,B.a([s,a6.e],x.O),a2,a2).aC(0,k))
a5.ap(j,v)
v=a5.c
J.bq(v.save())
v.clipRRect(B.mR(j),$.my(),!0)
s=k.c
r=k.b
q=a7*0.2
p=B.L()
p.r=A.c.j(0.08).gp(0)
a5.O(new B.k(s-a7*0.3,r+q),a7*1.3,p)
p=k.a
o=k.d
i=B.L()
i.r=A.w.j(0.1).gp(0)
a5.O(new B.k(p+q,o),a7*0.9,i)
v.restore()
v=s-p
o-=r
i=a7*0.03
D.mv(a5,a3,new B.k(p+v*0.07,r+o*0.1),a7*0.26,A.c,0,a2,i,a4,A.u)
D.Hh(a5,a6.c,new B.k(s-v*0.12,r+o*0.2),a7*0.32,A.c.j(0.9))
p+=v*0.08
s=r+o*0.38
q=a7*0.06
d=B.bv(new B.a1(p,s,p+a7*0.48,s+a7*0.36),new B.aL(q,q))
q=B.L()
s=d.a
h=d.b
g=d.c
f=d.d
q.san(C.auX.aC(0,new B.a1(s,h,g,f)))
a5.ap(d,q)
q=d.gbA()
e=d.gbA()
a0=B.L()
a0.r=C.ahq.gp(0)
a1=a7*0.012
a0.c=a1
a5.ag(new B.k(s,q.b),new B.k(g,e.b),a0)
a0=d.gbA()
e=d.gbA()
q=B.L()
q.r=C.ahq.gp(0)
q.c=a1
a5.ag(new B.k(a0.a,h),new B.k(e.a,f),q)
D.Hh(a5,A.arm,new B.k(g+a7*0.25,d.gbA().b),a7*0.28,A.af)
D.mv(a5,"\u2022\u2022\u2022\u2022  \u2022\u2022\u2022\u2022  2026",new B.k(p,r+o*0.64),a7*0.17,A.c.j(0.9),0,a2,a7*0.02,a4,A.P)
D.mv(a5,a6.ch,new B.k(p,r+o*0.8),a7*0.15,A.c,0,a2,i,v*0.6,A.u)
break}},
idS(d,e,f,g,h,i){var w,v,u,t,s=null,r=g.ay,q=r===C.Ur,p=q?f*0.06:f*0.16,o=Math.cos(h),n=$.T(),m=B.L()
switch(r.a){case 0:r=A.Ci
break
case 2:r=A.ao
break
case 1:r=B.ap(g.d,A.c,0.55)
r.toString
break
default:r=s}m.r=r.gp(0)
r=x.v
n=n.r
if(q){w=new B.aH(n,A.ai,s,s,B.a([],r))
r=f*0.16
w.E(new B.jp(B.bv(B.bX(A.J,f*1.9,f*3),new B.aL(r,r))))}else{w=new B.aH(n,A.ai,s,s,B.a([],r))
w.E(new B.k1(B.c0(A.J,f)))}v=new D.ft2(d,e,f,h)
r=B.a([],x.n)
for(u=1;u<8;++u)r.push(p*u/8)
if(o>=0){v.$2(p,new D.ft3(d,g,f))
for(q=x.Q,r=new B.de(r,q),r=new B.bN(r,r.gI(0),q.k("bN<ak.E>")),q=q.k("ak.E");r.A();){o=r.d
if(o==null)o=q.a(o)
v.$2(o,new D.ft4(d,w,m))}v.$2(0,new D.ft5(d,g,f,i,w))}else{v.$2(0,new D.ft6(d,g,f))
for(q=r.length,t=0;t<r.length;r.length===q||(0,B.H)(r),++t)v.$2(r[t],new D.ft7(d,w,m))
v.$2(p,new D.ft8(d,g,f))}},
hDB(a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(w=a1.a,v=a1.b-a2*0.22,u=a4*1.4,t=a2*0.07,s=a3.e,r=a3.d,q=x.O,p=a3.ax,o=a4*0.7,n=0;n<3;++n){m=o+n*3.141592653589793*2/3
l=Math.sin(m)
if(l<0!==a5)continue
k=w+Math.cos(m)*a2*0.4
j=v+n*a2*0.2+Math.sin(u+n)*a2*0.025
i=new B.k(k,j)
h=t*(0.85-l*0.25)
g=B.c0(i,h)
$.T()
f=new B.ar(A.U,A.T,A.W,A.X,A.V)
f.r=A.w.j(0.25).gp(0)
a0.O(new B.k(k+0,j+h*0.25),h,f)
f=new B.ar(A.U,A.T,A.W,A.X,A.V)
e=B.ap(s,A.c,0.55)
e.toString
d=B.ap(r,A.w,0.35)
d.toString
f.san(new B.c_(A.Mq,0.5,A.x,null,0,B.a([e,s,d],q),A.Af,null).aC(0,g))
a0.c3(g,f)
D.Hh(a0,p[n].a,i,h,A.c)
f=-h
f=B.bX(new B.k(k+f*0.32,j+f*0.48),h*0.32,h*0.7)
j=new B.ar(A.U,A.T,A.W,A.X,A.V)
j.r=A.c.j(0.45).gp(0)
a0.c3(f,j)}},
hle(f2,f3,f4,f5,f6,f7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9=null,f0=1e9,f1={}
f1.a=f5
w=A.n.F(f4,14)
v=C.SW[w]
u=f3.a
t=f3.b
if(u<=0||t<=0)return
f5=f1.a=A.h.D(f5,0,10)
s=f2.c
J.bq(s.save())
r=0+u
q=0+t
s.clipRect(B.hA(new B.a1(0,0,r,q)),$.l9()[1],!0)
if(f3.gdi()<180){r=f3.gdi()
s.restore()
D.hHM(f2,new B.dX(["ad",w,f6,u,t]),f3,f5+w*1000,new D.fZN(f1,180/r,u,t,f4,f6))
return}p=f3.gdi()>=300
D.ikc(f2,f3,v,f5,f4,!0)
o=u>=t*1.15
n=o?t:Math.min(t*0.62,u*1.05)
m=o?u*0.07:u/2
l=o?0:0.5
k=o?u*0.42:u*0.88
j=o?t*0.22:t*0.63
i=o?new B.k(u*0.73,t*0.47):new B.k(u/2,t*0.33)
h=o?t*0.8:Math.min(t*0.5,u*0.6/0.49)
g=f7==null
f=g?0:A.ej.az(0,A.h.D(f7.b/1.1,0,1))*3.141592653589793*2
e=Math.sin(f5*1.1)
if(f5<6.9){d=A.co.az(0,A.h.D(A.h.D(f5/1.1,0,1),0,1))
a0=A.dN.az(0,A.h.D((f5-3.2)/0.9,0,1))
a1=A.pt.az(0,A.h.D((f5-6.3)/0.6,0,1))
a2=i.a+(1-d)*u*0.45+a1*u*0.7
a3=i.b+Math.sin(f5*1.6)*h*0.012
a4=h*(1+a0*0.06)
a5=new B.k(a2,a3)
D.hBp(f2,new B.k(a2,a3+a4*0.55),a4*0.62,a4*0.07,0.5,p)
D.hDB(f2,a5,a4,v,f5,!1)
D.ihv(f2,a5,a4,-1.15+d*0.73+a0*0.3+a1*0.9+e*0.05+f,0.07-a0*0.03,v,f5)
D.hDB(f2,a5,a4,v,f5,!0)}if(f5>=6.2&&f5<8.9){a6=A.ej.az(0,A.h.D((f5-6.4)/0.7,0,1))
a7=A.pt.az(0,A.h.D((f5-8.4)/0.45,0,1))
e=v.ay
a8=e===C.Ur
a9=(a8?n*0.15:n*0.2)*a6*(1-a7*0.4)
if(a9>1){b0=Math.sin(f5*1.5)
b1=i.a
b2=i.b
b3=n*0.02
b4=b2-b3+Math.sin(f5*2)*n*0.012
a5=new B.k(b1,b4)
b5=a9*2
$.T()
b6=B.L()
b7=x.O
b6.san(new B.c_(A.A,0.5,A.x,e9,0,B.a([v.e.j(0.35*a6),A.L],b7),e9,e9).aC(0,B.c0(a5,b5)))
f2.O(a5,b5,b6)
D.hBp(f2,new B.k(b1,b2+n*0.33),a9*2.2,a9*0.25,0.45*a6,p)
D.idS(f2,a5,a9,v,(1-a6)*3.141592653589793*1.5+b0*0.35+f+a7*3.141592653589793,A.h.D((f5-7.2)/0.9,0,1))
if(!a8){b8=A.co.az(0,A.h.D(A.h.D((f5-7)/0.4,0,1),0,1))*(1-a7)
if(b8>0){b9=B.bv(B.bX(new B.k(b1,b4+a9*1.28),n*0.075,a9*1.9*b8),new B.aL(b3,b3))
a8=b9.eO(new B.k(0,n*0.008))
b0=B.L()
b0.r=A.w.j(0.3).gp(0)
f2.ap(a8,b0)
b0=B.L()
a8=v.d
b1=B.ap(a8,A.w,0.1)
b1.toString
b2=B.ap(a8,A.w,0.1)
b2.toString
b3=b9.a
b4=b9.c
b0.san(new B.ab(A.a5,A.a9,A.x,B.a([b1,a8,b2],b7),e9,e9).aC(0,new B.a1(b3,b9.b,b4,b9.d)))
f2.ap(b9,b0)
if(b8>0.6){e=e===C.a8j?A.a.ey(v.b,"NGMY ","").toUpperCase():v.ch
D.mv(f2,e,new B.k(b9.gbA().a,b9.gbA().b-n*0.025),n*0.042,A.c,0.5,e9,n*0.004,(b4-b3)*0.86,A.u)}}}}}e=v.e
a8=B.ap(e,A.c,0.25)
a8.toString
c0=n*(o?0.105:0.095)
if(f5<3.3){c1=1-A.h.D((f5-3)/0.3,0,1)
D.bEm(f2,A.h.D((f5-0.2)/0.4,0,1)*c1,new B.a1(0,j,r,j+n*0.05),new D.fZO(f2,v,m,j,n,a8,k,l))
c2=j+n*0.07
a8=c0*1.15
D.bEm(f2,A.h.D((f5-0.45)/0.5,0,1)*c1,new B.a1(0,c2,r,c2+a8),new D.fZP(f2,v,m,c2,c0,k,l))
c3=c2+c0*1.18
D.bEm(f2,A.h.D((f5-0.85)/0.5,0,1)*c1,new B.a1(0,c3,r,c3+a8),new D.fZQ(f2,v,m,c3,c0,k,l))
c4=c3+c0*1.35
c5=n*0.22*(A.co.az(0,A.h.D(A.h.D((f5-1.3)/0.6,0,1),0,1))*c1)
a8=o?m:m-c5/2
b0=n*0.004
b0=B.bv(new B.a1(a8,c4,a8+c5,c4+n*0.008),new B.aL(b0,b0))
$.T()
a8=B.L()
a8.r=e.gp(0)
f2.ap(b0,a8)}else if(f5<6.5){c1=1-A.h.D((f5-6.2)/0.3,0,1)
D.bEm(f2,A.h.D((f5-3.3)/0.4,0,1)*c1,new B.a1(0,j,r,j+n*0.05),new D.fZR(f2,v,m,j,n,a8,k,l))
c4=j+n*0.07
c6=A.h.D((f5-3.45)/0.5,0,1)*c1
if(c6>0){J.bq(s.save())
s.translate(0,(1-A.co.az(0,A.h.D(c6,0,1)))*n*0.04)
a8=o?0.05:0.046
c7=D.hDI(f2,v.w,new B.k(m,c4),n*a8,A.c.j(c6),k,l,2,A.P)
s.restore()}else c7=n*0.12
a8=n*0.04
c8=c4+Math.max(c7,n*0.06)+a8
for(b0=n*0.075,b1=v.x,b2=v.d,c9=k-a8*1.8,b3=a8*0.55,b4=m+b3,b5=a8*0.62,b6=a8*0.8,b7=a8*1.6,d0=m+b7,d1=k-b7,d2=0;d2<3;++d2){d3=A.co.az(0,A.h.D(A.h.D((f1.a-(3.9+d2*0.3))/0.4,0,1),0,1))*c1
if(d3>0){d4=0.92*d3
d5=(1-d3)*n
if(o){d6=c8+b5
$.T()
d7=new B.ar(A.U,A.T,A.W,A.X,A.V)
d7.r=e.gp(0)
f2.O(new B.k(b4,d6),b3*d3,d7)
d7=B.ap(b2,A.w,0.4)
d7.toString
D.Hh(f2,A.fW,new B.k(b4,d6),b6*d3,d7)
J.bq(s.save())
s.translate(d5*0.05,0)
D.mv(f2,b1[d2],new B.k(d0,c8),a8,A.c.j(d4),0,e9,0,c9,A.P)
s.restore()}else{d8=m-(Math.min(D.fEu(b1[d2],a8,A.c,0,e9,A.P).b.c,d1)+b7)/2
d9=c8+d5*0.03
d5=d8+b3
d6=d9+b5
$.T()
d7=new B.ar(A.U,A.T,A.W,A.X,A.V)
d7.r=e.j(d3).gp(0)
f2.O(new B.k(d5,d6),b3,d7)
D.Hh(f2,A.fW,new B.k(d5,d6),b6,B.ap(b2,A.w,0.4).j(d3))
D.mv(f2,b1[d2],new B.k(d8+b7,d9),a8,A.c.j(d4),0,e9,0,d1,A.P)}}c8+=b0}}else if(f5<8.6){c1=1-A.h.D((f5-8.3)/0.3,0,1)
D.bEm(f2,A.h.D((f5-6.6)/0.4,0,1)*c1,new B.a1(0,j,r,j+n*0.05),new D.fZS(f2,v,m,j,n,a8,k,l))
d3=A.h.D((f5-6.8)/0.5,0,1)*c1
if(d3>0){J.bq(s.save())
s.translate(0,(1-A.co.az(0,A.h.D(d3,0,1)))*n*0.05)
a8=o?0.085:0.075
b0=A.c.j(d3)
b1=o?3:2
D.hDI(f2,v.CW,new B.k(m,j+n*0.07),n*a8,b0,k,l,b1,A.u)
s.restore()}}a8=f1.a
if(a8>=8.5){a6=A.h.D((a8-8.5)/0.35,0,1)
$.T()
a8=B.L()
a8.r=A.w.j(0.45*a6).gp(0)
f2.aG(new B.a1(0,0,r,q),a8)
e0=t*(o?0.36:0.38)
e1=A.ej.az(0,A.h.D((f1.a-8.55)/0.5,0,1))
J.bq(s.save())
a8=u/2
s.translate(a8,e0)
f2.bS(0,0.7+0.3*e1)
s.translate(-u/2,-e0)
e2=Math.min(n*0.17,u*0.2)
b0=A.c.j(a6)
b1=B.ap(e,A.c,0.3)
b1.toString
b2=x.O
D.mv(f2,"NGMY",new B.k(a8,e0-e2*0.6),e2,b0,0.5,B.a([A.c,b1],b2),e2*0.12,f0,A.u)
s.restore()
b1=e0+e2*0.62
D.mv(f2,v.b,new B.k(a8,b1),n*0.048,A.c.j(0.85*A.h.D((f1.a-8.7)/0.3,0,1)),0.5,e9,0,u*0.86,A.F)
d3=A.ej.az(0,A.h.D((f1.a-8.8)/0.45,0,1))
if(d3>0){b0=n*0.05
e3=B.bv(B.bX(new B.k(a8,b1+n*0.16),n*0.1,Math.min(u*0.6,Math.max(u*0.3,n*0.5))*d3),new B.aL(b0,b0))
e4=B.L()
e4.r=e.j(0.45).gp(0)
if(p)e4.y=new B.h2(A.I,n*0.03)
f2.ap(e3,e4)
b1=B.L()
b3=e3.a
b4=e3.b
b5=e3.c
b6=e3.d
b1.san(new B.ab(A.a5,A.a9,A.x,B.a([v.d,e],b2),e9,e9).aC(0,new B.a1(b3,b4,b5,b6)))
f2.ap(e3,b1)
J.bq(s.save())
s.clipRRect(B.mR(e3),$.my(),!0)
b5-=b3
e5=b3-b5*0.3+A.h.D((f1.a-9)/0.9,0,1)*b5*1.6
b3=e5+b5*0.25
b1=B.L()
b1.san(new B.ab(A.a5,A.a9,A.x,B.a([A.c.j(0),A.c.j(0.5),A.c.j(0)],b2),e9,e9).aC(0,new B.a1(e5,0,b3,1)))
f2.aG(new B.a1(e5,b4,b3,b4+(b6-b4)),b1)
s.restore()
if(d3>0.7)D.mv(f2,"Open NGMY",new B.k(a8,e3.gbA().b-n*0.03),b0,A.c,0.5,e9,0,b5*0.8,A.u)
D.mv(f2,"ngmy.org",new B.k(a8,b6+n*0.035),n*0.036,A.c.j(0.65*A.h.D(d3,0,1)),0.5,e9,n*0.004,f0,A.P)}}a9=new B.a1(0,0,r,q)
$.T()
e=B.L()
e.san(new B.c_(A.A,0.95,A.x,e9,0,B.a([A.L,A.w.j(0.45)],x.O),E.aCt,e9).aC(0,a9))
f2.aG(a9,e)
if(!g&&f7.b<0.7){b8=f7.b/0.7
g=f7.a
e=B.L()
e.b=A.ab
a8=1-b8
e.c=n*0.012*a8
e.r=A.c.j(0.8*a8).gp(0)
f2.O(new B.k(g.a*u,g.b*t),n*(0.05+0.3*b8),e)}e6=n*0.035
e7=f6?"Ad "+(w+1)+" of 14":"Ad"
w=e6*0.9
g=D.fEu(e7,w,A.c,0,e9,A.F).b
e=g.c
g=g.a.c
a8=e6*0.4
e8=B.bv(new B.a1(e6,e6,e6+(e+e6*1.2),e6+(g.gb2(g)+e6*0.5)),new B.aL(a8,a8))
a8=B.L()
a8.r=A.bv.j(0.95).gp(0)
f2.ap(e8,a8)
D.mv(f2,e7,new B.k(e8.a+e6*0.6,e8.b+e6*0.25),w,A.aD,0,e9,0,f0,A.F)
w=n*0.012
a8=t-w
w=a8+w
g=B.L()
g.r=A.c.j(0.2).gp(0)
f2.aG(new B.a1(0,a8,r,w),g)
g=f1.a
e=B.L()
e.r=A.bv.gp(0)
f2.aG(new B.a1(0,a8,0+u*g/10,w),e)
w=f1.a
if(w<0.25)c1=1-w/0.25
else c1=w>9.8?(w-9.8)/0.2:0
if(c1>0){w=B.L()
w.r=A.w.j(A.h.D(c1,0,1)).gp(0)
f2.aG(new B.a1(0,0,r,q),w)}s.restore()},
apO:function apO(d,e){this.a=d
this.b=e},
i4:function i4(d,e,f){this.a=d
this.b=e
this.c=f},
t_:function t_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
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
b_L:function b_L(d,e){this.a=d
this.b=e},
fEg:function fEg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fy2:function fy2(){},
ft2:function ft2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ft3:function ft3(d,e,f){this.a=d
this.b=e
this.c=f},
ft4:function ft4(d,e,f){this.a=d
this.b=e
this.c=f},
ft5:function ft5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ft6:function ft6(d,e,f){this.a=d
this.b=e
this.c=f},
ft7:function ft7(d,e,f){this.a=d
this.b=e
this.c=f},
ft8:function ft8(d,e,f){this.a=d
this.b=e
this.c=f},
fZN:function fZN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fZO:function fZO(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fZP:function fZP(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
fZQ:function fZQ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
fZR:function fZR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fZS:function fZS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Jb:function Jb(d,e,f){this.c=d
this.d=e
this.a=f},
c4F:function c4F(d){this.a=d},
ikm(d,e,f,g,h,i){var w=new D.fEb(e,h,!0),v=w.$1(g),u=v.b.c
if(u>i&&u>0)v=w.$1(Math.max(2,g*i/u))
w=v.b
u=w.c
w=w.a.c
v.a2(d,f.av(0,new B.k(u/2,w.gb2(w)/2)))},
Mr(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n,m,l,k
if(j<=0)return
w=new D.fZM(e,f,g)
v=A.h.cz(22*A.h.D(j,0,1))
for(u=i-h,t=e,s=1;s<=v;++s,t=q){r=Math.min(s/22,A.h.D(j,0,1))
q=w.$1(r)
$.T()
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.b=A.ab
o=p.c=h+u*r
p.r=A.qE.gp(0)
p.d=A.bF
d.ag(t,q,p)
p=-o*0.18
n=q.a
m=q.b
l=B.ap(A.qE,A.c,0.18)
l.toString
k=new B.ar(A.U,A.T,A.W,A.X,A.V)
k.b=A.ab
k.c=o*0.28
k.r=l.gp(0)
k.d=A.bF
d.ag(new B.k(t.a+p,t.b+0),new B.k(n+p,m+0),k)}},
fEb:function fEb(d,e,f){this.a=d
this.b=e
this.c=f},
fZM:function fZM(d,e,f){this.a=d
this.b=e
this.c=f},
hgL(d,e,f,g,h,i){var w=new D.fuB(e,h,!0,0),v=w.$1(g),u=v.b.c
if(u>i&&u>0)v=w.$1(Math.max(2,g*i/u))
w=v.b
u=w.c
w=w.a.c
v.a2(d,f.av(0,new B.k(u/2,w.gb2(w)/2)))},
Ms(d,e,f,g,h,i){var w=h==null,v=w?A.n.F(A.h.bb(f/10),14):h,u=A.h.F(f,10)
D.hle(d,e,v,u,g||w,i)},
Mt(d,e,f,g,h,i){var w,v=d.c
J.bq(v.save())
v.clipRect(B.hA(new B.a1(0,0,0+e.a,0+e.b)),$.l9()[1],!0)
w=C.il[A.n.F(f,8)].e
if(w===-2)D.iaP(d,e,g)
else if(w===-1)D.Ms(d,e,g,!0,h,i)
else D.Ms(d,e,g,!1,w,i)
v.restore()},
iaP(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k=e.a,j=e.b,i=new B.Y(Date.now(),0,!1),h=0+k,g=0+j
$.T()
w=B.L()
w.san(C.c9A.aC(0,new B.a1(0,0,h,g)))
d.aG(new B.a1(0,0,h,g),w)
w=B.L()
w.r=A.bA.gp(0)
d.aG(new B.a1(0,0,h,0+j*0.15),w)
D.hgL(d,A.oN[B.bU(i)-1]+" "+B.bK(i),new B.k(k/2,j*0.075),j*0.08,A.c,k*0.9)
v=k/7
for(h=j*0.21,g=j*0.05,u=0;u<7;++u)D.hgL(d,C.dFc[u],new B.k(v*(u+0.5),h),g,A.aF,9999)
t=B.cb(B.bK(i),B.bU(i),1,0,0,0,0,0)
s=B.c6(B.cb(B.bK(i),B.bU(i)+1,0,0,0,0,0,0))
r=B.vw(t)-1
q=j*0.74/A.h.cz((r+s)/7)
for(h=j*0.26,g=f*3,p=1;p<=s;++p){o=r+p-1
n=new B.k(v*(A.n.F(o,7)+0.5),h+q*(A.n.aq(o,7)+0.5))
if(p===B.c6(i)){w=Math.min(v,q)
m=A.aI.j(0.5+0.2*Math.sin(g))
$.T()
l=new B.ar(A.U,A.T,A.W,A.X,A.V)
l.r=m.gp(0)
d.O(n,w*0.42,l)}w=Math.min(v,q)
m=p===B.c6(i)?A.c:A.af
D.hgL(d,""+p,n,w*0.42,m,9999)}},
fuB:function fuB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
wC:function wC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fZY(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.a
if(j<=0||e.b<=0)return
if(e.gdi()<180){w=e.gdi()
v=h<3
u=v?h:g
D.hHM(d,new B.bsu(["tv",f,i,a0,j,e.b,v]),e,u,new D.fZZ(180/w,e,f,g,h,i,a1,a0))
return}w=d.c
J.bq(w.save())
u=e.b
t=0+j
s=0+u
w.clipRect(B.hA(new B.a1(0,0,t,s)),$.l9()[1],!0)
if(h<3){$.T()
r=B.L()
r.r=C.Zo.gp(0)
d.aG(new B.a1(0,0,t,s),r)
if(h<0.5)t=h/0.5
else t=h>2.4?(3-h)/0.6:1
q=A.h.D(t,0,1)
t=e.ek(A.J)
s=e.gdi()
r=B.L()
r.san(new B.c_(A.A,0.5,A.x,k,0,B.a([A.aI.j(0.35*q),A.L],x.O),k,k).aC(0,B.c0(e.ek(A.J),e.gdi()*0.5)))
d.O(t,s*0.5,r)
D.aRp(d,"NGMY",new B.k(0,u*0.36),u*0.2,A.c.j(q),A.K,u*0.03,j)
D.aRp(d,"T V",new B.k(0,u*0.6),u*0.08,A.aI.j(q),A.K,u*0.05,j)
r=j*0.3
s=u*0.78
t=B.L()
t.r=A.aI.j(q).gp(0)
d.aG(new B.a1(r,s,r+j*0.4*(h/3),s+3),t)}else if(i>=0){D.Mt(d,e,i,g,a0,a1)
p=C.il[A.n.F(i,8)].e
if(p!==-2){if(p>=0)o=p
else o=a0==null?A.n.F(A.h.bb(g/10),14):a0
D.hA8(d,e,"ADS  \xb7  "+C.SW[A.n.F(o,14)].b)}}else{n=A.h.D((h-3)/0.5,0,1)
m=A.n.F(f,10)
l=C.aKJ.h(0,m)
if(m===0)D.ikD(d,e,g)
else if(l==null)D.iwU(d,e,g)
else D.hle(d,e,D.hJj(l),A.h.F(g,10),!1,a1)
D.hA8(d,e,"CH "+(m+1)+"  \xb7  "+C.Tq[m].a)
if(n<1){$.T()
r=B.L()
r.r=A.c.j(0.6*(1-n)).gp(0)
d.aG(new B.a1(0,0,t,s),r)}}t=new B.aH($.T().r,A.ai,k,k,B.a([],x.v))
t.E(new B.b0(0,0))
t.E(new B.aq(j*0.45,0))
t.E(new B.aq(0,u*0.5))
t.E(new B.by())
u=B.L()
u.r=A.c.j(0.04).gp(0)
d.ae(t,u)
w.restore()},
aRp(d,e,f,g,h,i,j,k){var w,v=null,u=D.ajk(h),t=A.h.b8(g*2)
u=B.n(v,v,u,v,v,v,v,v,v,v,v,t/2,v,v,A.u,v,v,!0,v,j,v,v,v,v,v,v)
t=k==null
w=D.a44(e,u,i,v,1,t?9999:k)
w.a2(d,f.X(0,new B.k(i===A.K&&!t?(k-w.b.c)/2:0,0)))},
hA8(d,e,f){var w=e.b,v=e.a,u=v-w*0.34,t=w*0.04,s=w*0.03,r=B.bv(new B.a1(u,t,u+w*0.3,t+w*0.1),new B.aL(s,s))
$.T()
s=B.L()
s.r=A.w.j(0.55).gp(0)
d.ap(r,s)
D.aRp(d,"NGMY",new B.k(r.a+w*0.025,r.b+w*0.012),w*0.07,A.c,A.aP,1,null)
s=w*0.86
u=B.L()
u.r=A.w.j(0.6).gp(0)
d.aG(new B.a1(0,s,0+v,s+w*0.14),u)
D.aRp(d,f,new B.k(t,w*0.885),w*0.075,A.c,A.aP,0,v*0.74-t)},
aQs(d,e,f,g,h,i,j){var w=new D.fsd(e,h,i,j),v=w.$1(g),u=v.b.c,t=f.c-f.a
if(u>t&&u>0)v=w.$1(g*t/u)
w=f.gbA()
u=v.b
t=u.c
u=u.a.c
v.a2(d,w.av(0,new B.k(t/2,u.gb2(u)/2)))},
ikD(d5,d6,d7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=null,c6=d6.a,c7=d6.b,c8=A.h.F(d7,14),c9=new D.fEB(c8),d0=new D.fEx(),d1=0+c6,d2=0+c7,d3=$.T(),d4=B.L()
d4.san(C.caD.aC(0,new B.a1(0,0,d1,d2)))
d5.aG(new B.a1(0,0,d1,d2),d4)
w=c6*0.34
v=new D.fEA(w,c7)
u=v.$2(0,0.5)
d4=c7*0.75
t=B.L()
t.san(new B.c_(A.A,0.5,A.x,c5,0,B.a([A.bO.j(0.55),A.L],x.O),c5,c5).aC(0,B.c0(u,d4)))
d5.O(u,d4,t)
s=new B.e6()
s.d0(11)
for(d4=d7*2,r=0;r<26;++r){t=s.ah()
q=s.ah()
p=s.ah()
o=new B.ar(A.U,A.T,A.W,A.X,A.V)
o.r=A.c.j(0.35+0.4*Math.sin(d4+r)).gp(0)
d5.O(new B.k(t*c6,q*c7*0.45),0.6+p*1.1,o)}for(t=x.v,n=0;n<2;++n){q=B.a([],t)
m=new B.aH(d3.r,A.ai,c5,c5,q)
q.push(new B.b0(0,c7))
m.aa()
for(d3=n*2,p=n===0,l=0;l<=c6;l+=6){o=p?0.78:0.82
o=new B.aq(l,c7*o+Math.sin(l/(p?70:50)+d3)*c7*0.02)
q.push(o)
k=m.f
if(k!=null)o.ai(k)
m.aa()}d3=new B.aq(c6,c7)
q.push(d3)
q=m.f
if(q!=null)d3.ai(q)
m.aa()
d3=$.T()
q=new B.ar(A.U,A.T,A.W,A.X,A.V)
q.r=(p?C.ahE:C.bv9).gp(0)
d5.ae(m,q)}j=v.$2(0,0.81)
i=d0.$1(c9.$2(0.2,1.6))
h=d0.$1(c9.$2(2.4,2.6))
for(d3=d7*1.4,g=0;g<8;++g){t=C.aDi[g]
f=t.a
e=t.b
d=Math.sin(d3+f*7)*c7*0.006
q=v.$2(f,e)
p=q.a
q=q.b
t=c7*t.c
o=new B.ar(A.U,A.T,A.W,A.X,A.V)
o.r=A.hZ.gp(0)
d5.O(new B.k(p+d,q+0),t*h,o)
o=v.$2(f,e-0.015)
q=o.a
o=o.b
p=new B.ar(A.U,A.T,A.W,A.X,A.V)
p.r=A.eQ.gp(0)
d5.O(new B.k(q+d,o+0),t*0.82*h,p)}for(d3=c7*0.01,t=j.a,q=j.b,p=q+d3,o=c7*0.015,q+=o,k=c7*0.04,g=0;g<2;++g){a0=F.fu[g]*c7
D.Mr(d5,j,new B.k(t+a0*0.04,p),new B.k(t+a0*0.12,q),k,d3,i)}t=c7*0.085
D.Mr(d5,j,v.$2(0.02,0.7),v.$2(0,0.6),t,c7*0.055,i)
a1=d0.$1(c9.$2(1.8,1.6))
q=c7*0.05
p=c7*0.026
D.Mr(d5,v.$2(0,0.6),v.$2(-0.1,0.55),v.$2(-0.34,0.44),q,p,a1)
D.Mr(d5,v.$2(0,0.6),v.$2(0.1,0.55),v.$2(0.34,0.44),q,p,a1)
a2=d0.$1(c9.$2(3.2,1.3))
p=c7*0.024
a0=c7*0.018
D.Mr(d5,v.$2(-0.34,0.44),v.$2(-0.17,0.33),v.$2(0,0.39),p,a0,a2)
D.Mr(d5,v.$2(0.34,0.44),v.$2(0.17,0.33),v.$2(0,0.39),p,a0,a2)
a3=d0.$1(c9.$2(4.4,1.3))
a0=c7*0.02
p=c7*0.012
D.Mr(d5,v.$2(0,0.39),v.$2(-0.1,0.3),v.$2(-0.17,0.2),a0,p,a3)
D.Mr(d5,v.$2(0,0.39),v.$2(0.1,0.3),v.$2(0.17,0.2),a0,p,a3)
a0=c7*0.016
D.Mr(d5,v.$2(-0.27,0.72),v.$2(-0.14,0.78),v.$2(0,0.7),a0,p,d0.$1(c9.$2(3.6,1)))
D.Mr(d5,v.$2(0.27,0.72),v.$2(0.14,0.78),v.$2(0,0.7),a0,p,d0.$1(c9.$2(3.6,1)))
a4=new B.e6()
a4.d0(5)
for(a0=d7*1.6,a5=d5.c,a6=d7*1.3,a7=h*1.4,a8=c7*0.03,r=0;r<110;++r){a9=C.aDi[A.n.F(r,8)]
b0=a4.ah()*3.141592653589793*2
b1=Math.sqrt(a4.ah())*a9.c*0.95
b2=v.$2(a9.a+Math.cos(b0)*b1,a9.b+Math.sin(b0)*b1)
b3=Math.sin(a0+r)
b4=b2.a
b2=b2.b
J.bq(a5.save())
a5.translate(b4+b3*c7*0.006,b2+0)
a5.rotate((b0+Math.sin(a6+r)*0.2)*180/3.141592653589793,0,0)
b5=A.h.D(a7-A.n.F(r,10)*0.05,0,1)
b2=B.bX(A.J,o*b5,a8*b5)
$.T()
b3=new B.ar(A.U,A.T,A.W,A.X,A.V)
b3.r=B.ap(A.bn,A.em,(Math.sin(d4+r)+1)/2).gp(0)
d5.c3(b2,b3)
a5.restore()}b6=new D.fEy(c9,d5,d7,c8)
o=c7*0.075
b6.$5(0,"Bibi",v.$2(-0.27,0.72),o,5)
b6.$5(1,"Babu",v.$2(0.27,0.72),o,5.6)
b6.$5(2,"Mama",v.$2(-0.34,0.44),t,6.4)
b6.$5(3,"Baba",v.$2(0.34,0.44),t,7)
b6.$5(4,"Dada",v.$2(-0.17,0.2),o,8)
b6.$5(5,"Kaka",v.$2(0.17,0.2),o,8.6)
b7=new D.fEz(c9,d7,d5)
b7.$3(v.$2(0,0.7),c7*0.028,5.9)
b7.$3(v.$2(0,0.39),c7*0.035,7.4)
if(c8>9.3)for(t=(c8-9.3)*0.4,r=0;r<7;++r){b8=A.h.F(t+r/7,1)
D.aRp(d5,"\u2665",v.$2(Math.sin(r*2.3+d4)*0.3,0.38-b8*0.3),c7*(0.04+0.02*A.n.F(r,3)),A.i_.j((1-b8)*0.85),A.aP,0,c5)}d4=c6*0.655+(1-d0.$1(c9.$2(1,0.9)))*c6*0.4
t=c7*0.1
a0=d4+c6*0.315
b9=new B.a1(d4,t,a0,t+c7*0.64)
a5=B.bv(b9,new B.aL(q,q))
$.T()
a6=B.L()
a6.r=C.iJ.j(0.88).gp(0)
d5.ap(a5,a6)
a6=B.bv(b9,new B.aL(q,q))
a5=B.L()
a5.b=A.ab
a5.c=p
a5.r=F.eA.gp(0)
d5.ap(a6,a5)
c0=new D.fEC(b9,c7)
D.aQs(d5,"NGMY",c0.$2(0.13,0.06),c7*0.06,F.eA,!0,p)
D.aQs(d5,"Family",c0.$2(0.2,0.1),t,A.c,!0,0)
D.aQs(d5,"Tree",c0.$2(0.3,0.1),t,A.c,!0,0)
for(r=0;r<3;++r){c1=c9.$2(5.5+r*1.5,0.5)
if(c1<=0)continue
D.aQs(d5,"\u2665 "+C.cdT[r],c0.$2(0.43+r*0.075,0.06).eO(new B.k((1-c1)*30,0)),q,A.iv.j(c1),!1,0)}c2=c9.$2(11,0.5)
if(c2>0){c3=B.bX(new B.k(b9.gbA().a,c7*0.67),o,(a0-d4)*0.6*A.ej.az(0,c2))
d4=B.bv(c3,new B.aL(k,k))
$.T()
t=B.L()
t.r=F.eA.gp(0)
d5.ap(d4,t)
if(c2>0.8)D.aQs(d5,"ngmy.org",c3.cr(-d3),q,C.iJ,!0,0)}if(c8>11.6){d3=c7*0.82
D.aQs(d5,"Family is everything",new B.a1(0,d3,0+w*2,d3+q),q,A.c.j(A.h.D((c8-11.6)/0.5,0,1)),!0,0)}if(c8<0.4)c4=1-c8/0.4
else c4=c8>13.5?(c8-13.5)/0.5:0
if(c4>0){$.T()
d3=B.L()
d3.r=A.w.j(c4).gp(0)
d5.aG(new B.a1(0,0,d1,d2),d3)}},
hlz(d,e,f,g,h,i){return B.a8(d,!1).cg(B.vr(null,!1,!0,!0,new D.h73(e,h,g,i,f),A.f_,null,A.pw,new D.h74(),x.S))},
ym:function ym(d,e){this.a=d
this.b=e},
fZZ:function fZZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
fsd:function fsd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fEB:function fEB(d){this.a=d},
fEx:function fEx(){},
fEA:function fEA(d,e){this.a=d
this.b=e},
fEy:function fEy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fEz:function fEz(d,e,f){this.a=d
this.b=e
this.c=f},
fEC:function fEC(d,e){this.a=d
this.b=e},
h73:function h73(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
h74:function h74(){},
Y3:function Y3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aH4:function aH4(d,e,f){var _=this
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
_.bv$=e
_.ab$=f
_.c=_.a=null},
eRa:function eRa(d,e,f){this.a=d
this.b=e
this.c=f},
eR1:function eR1(d,e,f){this.a=d
this.b=e
this.c=f},
eR9:function eR9(d){this.a=d},
eQZ:function eQZ(d,e){this.a=d
this.b=e},
eQY:function eQY(d,e){this.a=d
this.b=e},
eR_:function eR_(d){this.a=d},
eQX:function eQX(d,e){this.a=d
this.b=e},
eR0:function eR0(d,e){this.a=d
this.b=e},
eRg:function eRg(d,e){this.a=d
this.b=e},
eRf:function eRf(d,e){this.a=d
this.b=e},
eRe:function eRe(d){this.a=d},
eRd:function eRd(d){this.a=d},
eRh:function eRh(d){this.a=d},
eRb:function eRb(d,e){this.a=d
this.b=e},
eRc:function eRc(d){this.a=d},
eR8:function eR8(){},
eR3:function eR3(d){this.a=d},
eR4:function eR4(d){this.a=d},
eR5:function eR5(d){this.a=d},
eR6:function eR6(d){this.a=d},
eR2:function eR2(d){this.a=d},
eR7:function eR7(d){this.a=d},
eQW:function eQW(d){this.a=d},
eQV:function eQV(d){this.a=d},
by3:function by3(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
aOU:function aOU(){},
Sm(d,e,f,g,h,i,j,k,l,m){var w,v,u
if(g<1||e.length===0)return 0
w=new D.fEf(j,e,m,k,h,f,i,l)
v=w.$1(g)
u=v.b.c
if(u>l&&u>0)v=w.$1(g*l/u)
v.a2(d,new B.k(f.a-v.b.c*i,f.b))
w=v.b.a.c
return w.gb2(w)},
aQ5(d,e,f,g,h,i,j,k,l){var w,v,u,t,s,r,q,p,o=h/2,n=f-o,m=f+o
o=i/2
w=g-o
v=g+o
u=l+j
o=new D.fpA()
t=x.g
s=o.$1(B.a([e.hn(n,l,w).a,e.hn(m,l,w).a,e.hn(m,u,w).a,e.hn(n,u,w).a],t))
$.T()
r=B.L()
r.r=B.ap(k,A.w,0.28).gp(0)
d.ae(s,r)
r=e.b
r===$&&B.d()
q=r<0?m:n
s=o.$1(B.a([e.hn(q,l,w).a,e.hn(q,l,v).a,e.hn(q,u,v).a,e.hn(q,u,w).a],t))
r=B.L()
r.r=B.ap(k,A.w,0.45).gp(0)
d.ae(s,r)
p=o.$1(B.a([e.hn(n,u,w).a,e.hn(m,u,w).a,e.hn(m,u,v).a,e.hn(n,u,v).a],t))
t=B.L()
o=B.ap(k,A.c,0.25)
o.toString
t.san(new B.ab(A.aC,A.aH,A.x,B.a([o,k],x.O),null,null).aC(0,B.aim(p.gll().a.getBounds())))
d.ae(p,t)},
fqO(d,e,f,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n=null,m=e.hn(f,a5,a0),l=m.a,k=e.hn(f,a5+a2,a0),j=k.a,i=a1*m.b,h=a1*k.b,g=e.c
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
p=new B.aH($.T().r,A.ai,n,n,B.a([],x.v))
p.E(new B.b0(t,r))
p.E(new B.aq(v,q))
v=i*2
p.E(new B.akn(B.bX(l,v*w,v),3.141592653589793,-3.141592653589793,!1))
p.E(new B.aq(u,r))
p.E(new B.by())
u=B.L()
u.san(new B.ab(A.a5,A.a9,A.x,a3,M.T1,n).aC(0,new B.a1(s,r,g,q)))
d.ae(p,u)
g=h*2
o=B.bX(j,g*w,g)
g=B.L()
v=B.ap(a4,A.c,0.4)
v.toString
g.san(new B.c_(A.mD,0.5,A.x,n,0,B.a([v,a4],x.O),n,n).aC(0,o))
d.c3(o,g)},
fy4(d){var w,v,u,t,s=A.h.F(d,1)*7.48,r=[1.24,2.5,1.24,2.5]
for(w=0;w<4;++w){v=r[w]
if(s<=v){v=[C.fmM,C.foG,C.fmU,C.fmz][w].a
u=v[0]
t=v[1]
return new B.y(u+v[2]*s,t+v[3]*s)}s-=v}return C.fdC},
iwU(g1,g2,g3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7=null,f8=1e9,f9=g2.a,g0=g2.b
if(f9<=0||g0<=0)return
w=A.h.F(g3,10)
v=new B.a1(0,0,0+f9,0+g0)
u=g1.c
J.bq(u.save())
u.clipRect(B.hA(v),$.l9()[1],!0)
t=$.T()
s=B.L()
s.san(C.eNB.aC(0,v))
g1.aG(v,s)
r=g2.gdi()>=120
if(r){q=new B.e6()
q.d0(5)
for(s=g3*f9*0.01,p=g0*0.02,o=0;o<8;++o){n=A.h.F(q.ah()*f9+s,f9)
m=q.ah()
l=q.ah()
k=new B.ar(A.U,A.T,A.W,A.X,A.V)
k.r=A.aI.j(0.07).gp(0)
k.y=new B.h2(A.I,p)
g1.O(new B.k(n,m*g0*0.5),g0*(0.02+l*0.04),k)}}j=new D.cVU(g2)
j.b=Math.sin(g3*0.32)*0.22
s=0.86+Math.sin(g3*0.21)*0.05
j.c=s
j.d=g0*1.8
j.e=new B.k(f9*0.5,g0*0.5)
i=A.co.az(0,A.h.D(A.h.D((w-1.6)/0.5,0,1),0,1))
h=w<2.2?-1:(w-2.2)/3.4
g=h>=0.5828877005347594
f=g?0.75+0.25*Math.abs(Math.sin(g3*9)):0
t=t.r
p=x.v
e=new B.aH(t,A.ai,f7,f7,B.a([],p))
n=x.g
m=x.H
l=B.A(B.a([j.hn(-1.85,-0.09000000000000001,-1.2).a,j.hn(1.85,-0.09000000000000001,-1.2).a,j.hn(1.85,-0.09000000000000001,1.1500000000000001).a,j.hn(-1.85,-0.09000000000000001,1.1500000000000001).a],n),m)
e.E(new B.zs(l,!0))
d=B.L()
d.r=A.w.j(0.55).gp(0)
if(r)d.y=new B.h2(A.I,g0*0.025)
g1.ae(e,d)
l=new B.aH(t,A.ai,f7,f7,B.a([],p))
k=B.A(B.a([j.hn(-1.75,-0.07,-1.05).a,j.hn(1.75,-0.07,-1.05).a,j.hn(1.75,0,-1.05).a,j.hn(-1.75,0,-1.05).a],n),m)
l.E(new B.zs(k,!0))
k=B.L()
k.r=C.bsZ.gp(0)
g1.ae(l,k)
a0=new B.aH(t,A.ai,f7,f7,B.a([],p))
t=B.A(B.a([j.hn(-1.75,0,-1.05).a,j.hn(1.75,0,-1.05).a,j.hn(1.75,0,1.05).a,j.hn(-1.75,0,1.05).a],n),m)
a0.E(new B.zs(t,!0))
t=B.L()
t.san(C.cbK.aC(0,B.aim(a0.gll().a.getBounds())))
g1.ae(a0,t)
if(r){a1=B.L()
a1.r=A.bs.j(0.08).gp(0)
a1.c=1
for(a2=-1.75;a2<=1.76;a2+=0.25)g1.ag(j.hn(a2,0,-1.05).a,j.hn(a2,0,1.05).a,a1)
for(a3=-1.05;a3<=1.06;a3+=0.25)g1.ag(j.hn(-1.75,0,a3).a,j.hn(1.75,0,a3).a,a1)}for(t=[C.fep,C.fbN,C.f7N,C.f9r],n=t.length,a4=0;a4<n;++a4){m=t[a4]
a5=j.hn(m.a,0,m.b)
a6=a5.a
a7=a5.b
a8=Math.sin(s)*0.55+0.1
m=a7*0.12
m=B.bX(a6,m*a8,m)
$.T()
l=new B.ar(A.U,A.T,A.W,A.X,A.V)
l.r=E.GO.gp(0)
g1.c3(m,l)
l=a7*0.06
l=B.bX(a6,l*a8,l)
m=new B.ar(A.U,A.T,A.W,A.X,A.V)
m.r=C.Zo.gp(0)
g1.c3(l,m)}t=$.T()
s=B.a([],p)
a9=new B.aH(t.r,A.ai,f7,f7,s)
for(o=0;o<=120;++o){b0=D.fy4(o/120)
a6=j.hn(b0.a,0.004,b0.b).a
t=a6.a
n=a6.b
if(o===0){t=new B.b0(t,n)
s.push(t)
n=a9.f
if(n!=null)t.ai(n)
a9.aa()}else{t=new B.aq(t,n)
s.push(t)
n=a9.f
if(n!=null)t.ai(n)
a9.aa()}}b1=j.hn(0,0,0).b
$.T()
t=B.L()
t.b=A.ab
t.c=b1*0.07
t.e=A.dL
t.r=C.brO.gp(0)
g1.ae(a9,t)
t=B.L()
t.b=A.ab
t.c=b1*0.045
t.e=A.dL
t.san(C.auX.aC(0,v))
g1.ae(a9,t)
if(g){b2=B.L()
b2.b=A.ab
b2.c=b1*0.09
b2.r=A.hh.j(0.25+0.1*Math.sin(g3*6)).gp(0)
if(r)b2.y=new B.h2(A.I,b1*0.04)
g1.ae(a9,b2)}for(t=[C.eXS,C.eWV],s=t.length,a4=0;a4<s;++a4){n=t[a4]
b3=n.a
b4=n.b
for(n=b3-0.2,m=b4-0.17,l=b4+0.17,o=0;o<5;++o){b5=n+o*0.1
D.aQ5(g1,j,b5,m,0.035,0.08,0.03,A.cI,0)
D.aQ5(g1,j,b5,l,0.035,0.08,0.03,A.cI,0)}D.aQ5(g1,j,b3,b4,0.55,0.3,0.08,A.cq,0)
b6=j.hn(b3,0.081,b4)
b7=b6.a
a7=b6.b
D.Sm(g1,"NGMY",new B.k(b7.a,b7.b-a7*0.05),a7*0.08,A.c.j(0.75),0.5,f7,a7*0.01,f8,A.u)}D.aQ5(g1,j,-0.55,0.62,0.34,0.2,0.08,A.aM,0)
b8=j.hn(-0.7,0.1,0.62).a
b9=(1-i)*0.75
c0=j.hn(-0.7+0.32*Math.cos(b9),0.1+0.32*Math.sin(b9),0.62).a
$.T()
t=B.L()
t.c=b1*0.04
t.d=A.bF
t.san(C.av_.aC(0,B.rg(b8,c0)))
g1.ag(b8,c0,t)
t=B.L()
t.r=A.aA.gp(0)
g1.O(b8,b1*0.025,t)
if(i>0.95&&w<2.6){t=A.h.D((w-2.1)/0.5,0,1)
s=B.L()
s.r=A.bO.j(0.8).gp(0)
g1.O(c0,b1*0.08*(1-t),s)}D.aQ5(g1,j,0.55,0.62,0.46,0.12,0.1,C.bwU,0.02)
for(t=[C.f4b,C.f7p,C.eZ_,C.eVD],s=t.length,a4=0;a4<s;++a4){n=t[a4]
D.aQ5(g1,j,0.41000000000000003+n.a*0.09,0.62,0.035,0.125,0.105,n.b,0.02)}D.fqO(g1,j,-1.25,0,0.17,0.62,C.cBv,C.ai1,0)
c1=j.hn(-1.25,0.62,0)
a7=c1.b
D.fqO(g1,j,-1.25,0,0.06,0.06,C.dbN,C.alJ,0.62)
D.Sm(g1,"9V",j.hn(-1.25,0.3,0).a.av(0,new B.k(0,a7*0.06)),a7*0.11,A.bv,0.5,f7,0,f8,A.u)
D.Sm(g1,"+",c1.a.av(0,new B.k(a7*0.16,a7*0.18)),a7*0.12,A.af,0.5,f7,0,f8,A.u)
D.fqO(g1,j,0,-0.62,0.13,0.36,C.drP,A.e1,0)
D.fqO(g1,j,1.25,0,0.12,0.16,C.d6F,A.cV,0)
c2=j.hn(1.25,0.36,0)
b2=c2.a
c3=c2.b*0.22
t=f>0
if(t){$.T()
c4=B.L()
s=c3*4
c4.san(new B.c_(A.A,0.5,A.x,f7,0,B.a([A.bO.j(0.65*f),A.av.j(0.18*f),A.L],x.O),Q.ST,f7).aC(0,B.c0(b2,s)))
g1.O(b2,s,c4)}c5=B.c0(b2,c3)
s=$.T()
n=B.L()
m=x.O
n.san(new B.c_(A.Yr,0.5,A.x,f7,0,t?B.a([A.c,A.bO,A.av],m):B.a([A.c.j(0.5),A.bQ.j(0.35),A.aM.j(0.55)],m),f7,f7).aC(0,c5))
g1.c3(c5,n)
c6=B.L()
c6.b=A.ab
c6.c=Math.max(1,c3*0.06)
c6.r=(t?A.c:A.jc).gp(0)
p=B.a([],p)
c7=new B.aH(s.r,A.ai,f7,f7,p)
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
if(d4!=null)d3.ai(d4)
c7.aa()}c7.E(new B.aq(s+n,c8))
g1.ae(c7,c6)
t=B.bX(b2.X(0,new B.k(d0*0.35,d0*0.4)),c3*0.25,c3*0.45)
$.T()
s=B.L()
s.r=A.c.j(0.6).gp(0)
g1.c3(t,s)
t=h>=0
if(t){for(o=14;o>=0;--o){d5=h-o*0.008
if(d5<0)continue
d6=D.fy4(d5)
d7=j.hn(d6.a,0.06,d6.b)
d8=1-o/15
$.T()
s=new B.ar(A.U,A.T,A.W,A.X,A.V)
s.r=A.hh.j(0.35*d8).gp(0)
g1.O(d7.a,d7.b*0.05*(0.4+0.6*d8),s)}d9=D.fy4(h)
e0=j.hn(d9.a,0.06,d9.b)
a6=e0.a
e1=e0.b*0.09
s=e1*3
$.T()
p=B.L()
p.san(new B.c_(A.A,0.5,A.x,f7,0,B.a([A.fD.j(0.7),A.aI.j(0.2),A.L],m),M.T1,f7).aC(0,B.c0(a6,s)))
g1.O(a6,s,p)
p=B.L()
p.san(new B.c_(A.A,0.5,A.x,f7,0,C.dnY,f7,f7).aC(0,B.c0(a6,e1)))
g1.O(a6,e1,p)
q=new B.e6()
q.d0(A.h.bb(g3*20))
for(s=a6.a,p=a6.b,n=e1*0.12,o=0;o<6;++o){d8=q.ah()*3.141592653589793*2
e2=e1*(1.2+q.ah()*1.6)
l=Math.cos(d8)
k=Math.sin(d8)
c8=Math.cos(d8)
c9=Math.sin(d8)
d0=new B.ar(A.U,A.T,A.W,A.X,A.V)
d0.c=Math.max(1,n)
d0.d=A.bF
d0.r=A.c.j(0.8).gp(0)
g1.ag(new B.k(s+l*e1,p+k*e1),new B.k(s+c8*e2,p+c9*e2),d0)}}if(g2.gdi()<90){u.restore()
return}e3=Math.min(g0,f9*0.6)
if(w<1.9){d8=A.h.D((w-0.2)/0.5,0,1)*(1-A.h.D((w-1.5)/0.4,0,1))
s=f9/2
D.Sm(g1,"NGMY ELECTRONICS LAB PRESENTS",new B.k(s,g0*0.08),e3*0.035,A.hh.j(d8),0.5,f7,e3*0.006,f8,A.u)
J.bq(u.save())
u.translate(0,(1-A.co.az(0,A.h.D(A.h.D((w-0.4)/0.6,0,1),0,1)))*e3*0.05)
D.Sm(g1,"Spark Adventure",new B.k(s,g0*0.13),e3*0.1,A.c.j(d8),0.5,B.a([A.c,A.hh],m),0,f9*0.9,A.u)
u.restore()}if(w>=1.6&&w<2.6){e4="The switch closes"
e5=1}else{e5=2
if(t&&!g){e6=D.fy4(h)
e7=e6.a
if(e6.b>0.61&&e7>0.1)e4="The resistor slows the current"
else if(e7>1.24){e4="Almost at the bulb"
e5=3}else e4="Current flows from the battery"}else if(g&&w<7.6){e4="The bulb lights up!"
e5=4}else{e4=f7
e5=0}}if(e4!=null){b7=D.a44(e4,B.n(f7,f7,A.c,f7,f7,f7,f7,f7,"Roboto",f7,f7,A.h.b8(e3*0.045*2)/2,f7,f7,A.F,f7,f7,!0,f7,f7,f7,f7,f7,f7,f7,f7),A.aP,f7,1,1/0)
e8=e3*0.025
e9=e3*0.06
t=f9*0.05
s=g0*0.66
p=b7.b
n=p.c
p=p.a.c
l=e3*0.04
f0=B.bv(new B.a1(t,s,t+(e9+e8*3+n),s+(p.gb2(p)+e8*1.4)),new B.aL(l,l))
l=B.L()
l.r=A.w.j(0.6).gp(0)
g1.ap(f0,l)
l=B.L()
l.b=A.ab
l.c=1
l.r=A.aI.j(0.6).gp(0)
g1.ap(f0,l)
l=f0.a
p=e9/2
f1=new B.k(l+e8+p,f0.gbA().b)
s=B.L()
s.r=A.aI.gp(0)
g1.O(f1,p,s)
D.Sm(g1,""+e5,f1.av(0,new B.k(0,e9*0.38)),e9*0.6,A.by,0.5,f7,0,f8,A.u)
s=f0.gbA()
p=b7.b.a.c
b7.a2(g1,new B.k(l+e8*2+e9,s.b-p.gb2(p)/2))}if(w>=7.6){a7=A.h.D((w-7.6)/0.4,0,1)
t=B.L()
t.r=A.w.j(0.55*a7).gp(0)
g1.aG(v,t)
f2=A.ej.az(0,A.h.D((w-7.7)/0.5,0,1))
f3=g0*0.3
J.bq(u.save())
t=f9/2
u.translate(t,f3)
g1.bS(0,0.75+0.25*f2)
u.translate(-f9/2,-f3)
s=e3*0.1
D.Sm(g1,"Build it yourself",new B.k(t,f3-e3*0.06),s,A.c.j(a7),0.5,B.a([A.c,A.hh],m),0,f9*0.9,A.u)
u.restore()
m=e3*0.05
D.Sm(g1,"NGMY Electronics Lab",new B.k(t,f3+e3*0.08),m,A.af.j(0.85*a7),0.5,f7,0,f8,A.F)
f4=A.ej.az(0,A.h.D((w-8.1)/0.4,0,1))
if(f4>0){f5=B.bv(B.bX(new B.k(t,f3+e3*0.24),s,Math.max(f9*0.3,e3*0.55)*f4),new B.aL(m,m))
s=B.L()
p=f5.a
n=f5.c
s.san(C.cbd.aC(0,new B.a1(p,f5.b,n,f5.d)))
g1.ap(f5,s)
if(f4>0.7)D.Sm(g1,"Open the Electronics Lab",new B.k(t,f5.gbA().b-e3*0.03),e3*0.045,A.c,0.5,f7,0,(n-p)*0.85,A.u)}}if(w<0.3)f6=1-w/0.3
else f6=w>9.7?(w-9.7)/0.3:0
if(f6>0){t=B.L()
t.r=A.w.j(A.h.D(f6,0,1)).gp(0)
g1.aG(v,t)}u.restore()},
fEf:function fEf(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cVU:function cVU(d){var _=this
_.a=d
_.e=_.d=_.c=_.b=$},
fpA:function fpA(){},
h85(d){var w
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
izl(d){var w
switch(D.h85(d)){case"lg":w=A.hK
break
case"sony":w=A.cV
break
case"apple":w=A.bN
break
case"bo":w=C.wv
break
default:w=A.aI
break}return w},
aue:function aue(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bnW:function bnW(){this.d=0
this.c=this.a=null},
eQT:function eQT(d,e){this.a=d
this.b=e},
eQU:function eQU(d,e){this.a=d
this.b=e},
eQQ:function eQQ(){},
eQP:function eQP(d){this.a=d},
eQR:function eQR(d){this.a=d},
eQS:function eQS(d){this.a=d},
eQN:function eQN(d){this.a=d},
eQO:function eQO(d,e){this.a=d
this.b=e},
b4S:function b4S(d,e,f){this.c=d
this.d=e
this.a=f},
bcw:function bcw(d){this.a=d},
hEh(d){var w,v,u,t,s={}
$.Si.push(d)
if($.hhK)return
v=s.a=null
try{v=$.eJ
v.toString
v=s.a=v}catch(u){for(v=$.Si.length,t=0;t<$.Si.length;$.Si.length===v||(0,B.H)($.Si),++t){w=$.Si[t]
w.t()}A.d.a6($.Si)
return}$.hhK=!0
v.ry$.push(new D.fBq(s))},
hHM(d,e,f,g,h){var w,v,u,t,s,r,q,p=f.a
if(p<=0||f.b<=0)return
if($.hkj){w=d.c
J.bq(w.save())
w.clipRect(B.hA(new B.a1(0,0,0+p,0+f.b)),$.l9()[1],!0)
h.$1(d)
w.restore()
return}v=A.h.bb(g*15)
u=$.aRe.U(0,e)
w=u==null
if(w||u.a!==v){$.T()
t=new B.px(new B.p8())
s=B.we(t,null)
s.c.clipRect(B.hA(new B.a1(0,0,0+p,0+f.b)),$.l9()[1],!0)
h.$1(s)
r=w?null:u.b
if(r!=null)D.hEh(r)
u=new D.buL(v,t.nD())}$.aRe.n(0,e,u)
for(w=B.a0($.aRe).k("cx<1>");$.aRe.a>24;){q=new B.cx($.aRe,w).gad(0)
if(!q.A())B.bf(B.fa())
D.hEh($.aRe.U(0,q.gN(0)).b)}w=d.c
J.bq(w.save())
w.clipRect(B.hA(new B.a1(0,0,0+p,0+f.b)),$.l9()[1],!0)
d.xH(u.b)
w.restore()},
buL:function buL(d,e){this.a=d
this.b=e},
fBq:function fBq(d){this.a=d},
fBp:function fBp(){},
bZ2(d,e,f){var w=d.BYTES_PER_ELEMENT,v=(B.ka(e,f,A.n.e6(d.byteLength,w),null,null)-e)*w
if(A.n.F(v,4)!==0)throw B.V(B.dF(y.a,null))
return J.a4U(A.i3.gaT(d),d.byteOffset+e*w,A.n.aq(v,4))},
anc(d,e,f){var w=d.BYTES_PER_ELEMENT,v=(B.ka(e,f,A.n.e6(d.byteLength,w),null,null)-e)*w
if(A.n.F(v,4)!==0)throw B.V(B.dF(y.a,null))
return J.aTM(A.oT.gaT(d),d.byteOffset+e*w,A.n.aq(v,4))},
hH6(){var w,v=null,u=$.T().r,t=x.v,s=new B.aH(u,A.ai,v,v,B.a([],t))
s.E(new B.b0(0.5,0.33))
s.E(new B.i1(0.42,0.33,0.33,0.27,0.22,0.27))
s.E(new B.i1(0.08,0.27,-0.03,0.4,-0.03,0.58))
s.E(new B.i1(-0.03,0.78,0.09,0.98,0.19,1.06))
s.E(new B.i1(0.26,1.11,0.33,1.11,0.39,1.08))
s.E(new B.i1(0.45,1.05,0.55,1.05,0.61,1.08))
s.E(new B.i1(0.67,1.11,0.74,1.11,0.81,1.05))
s.E(new B.i1(0.88,0.98,0.95,0.88,0.99,0.79))
s.E(new B.i1(0.86,0.74,0.79,0.62,0.8,0.51))
s.E(new B.i1(0.81,0.42,0.86,0.36,0.92,0.33))
s.E(new B.i1(0.85,0.28,0.77,0.26,0.7,0.26))
s.E(new B.i1(0.61,0.26,0.56,0.33,0.5,0.33))
s.E(new B.by())
w=new B.aH(u,A.ai,v,v,B.a([],t))
w.E(new B.b0(0.49,0.25))
w.E(new B.i1(0.48,0.14,0.56,0.03,0.7,0))
w.E(new B.i1(0.71,0.12,0.62,0.23,0.49,0.25))
w.E(new B.by())
t=new B.aH(u,A.ai,v,v,B.a([],t))
t.LN(0,s,A.J)
t.LN(0,w,A.J)
return t},
hJj(d){return C.dpB[A.n.D(d,0,7)]},
ajk(d){return d.j(A.h.b8(d.a*16)/16)},
a44(d,e,f,g,h,i){var w,v,u=null,t=isFinite(i),s=new B.a27([d,e,h,g,f,t?A.h.b8(i*2)/2:-1]),r=$.aho.U(0,s)
if(r!=null){$.aho.n(0,s,r)
return r}w=B.ha(g,A.cM,u,h,u,B.cY(u,u,u,u,u,u,u,u,u,e,d),f,A.cg,u,A.e5,A.ci)
w.nJ(t?A.h.b8(i*2)/2:1/0)
$.aho.n(0,s,w)
for(t=B.a0($.aho).k("cx<1>");$.aho.a>800;){v=new B.cx($.aho,t).gad(0)
if(!v.A())B.bf(B.fa())
$.aho.U(0,v.gN(0)).t()}return w}},C,O,F,W,X
J=c[1]
B=c[0]
A=c[2]
P=c[301]
L=c[134]
Q=c[270]
G=c[46]
E=c[184]
M=c[269]
R=c[276]
K=c[157]
S=c[225]
T=c[117]
U=c[241]
V=c[147]
H=c[44]
N=c[169]
I=c[177]
D=a.updateHolder(c[32],D)
C=c[140]
O=c[49]
F=c[142]
W=c[126]
X=c[258]
D.bRW.prototype={
bC4(d){var w=this,v=w.a
if(v!=null){v=B.baQ(w,v,"Vertices",new D.bRX(),x.J)
w.b!==$&&B.aV()
w.b=v}else{w.b!==$&&B.aV()
w.b=null}},
gMg(){if(this.c)throw B.V(B.bd("Attempted to use a disposed Vertices."))
return this.a},
t(){if(this.c)return
var w=this.b
w===$&&B.d()
if(w!=null)w.t()
this.c=!0}}
D.cG3.prototype={
a8(){return"VertexMode."+this.b}}
D.apO.prototype={
a8(){return"NgmyAdHero."+this.b}}
D.i4.prototype={}
D.t_.prototype={}
D.b_L.prototype={}
D.Jb.prototype={
C(d){var w,v,u,t,s=null,r=B.aG(d,A.c3,x.w).w,q=B.p(24),p=this.c,o=p.e,n=B.M(o.j(0.45),A.r,1),m=B.a([new B.ad(0,A.I,o.j(0.25),A.J,30)],x.V),l=p.d,k=B.a([l,o],x.O),j=A.c.j(0.22),i=B.p(14),h=x.p
k=B.a([B.r(s,B.B(B.a([B.r(s,B.W(p.c,A.c,s,s,s,28),A.f,s,s,new B.q(j,s,s,i,s,s,A.o),s,48,s,s,s,s,s,48),A.bc,B.E(B.x(B.a([B.c(p.b,s,s,s,s,s,s,A.dl,s,s,s),A.bD,B.c(p.f+" "+p.r,s,s,s,s,s,s,B.n(s,s,A.c.j(0.85),s,s,s,s,s,s,s,s,12.5,s,s,A.P,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],h),A.B,s,A.e,A.j,0,A.p),1)],h),A.m,s,A.e,A.j,0,s,s),A.f,s,s,new B.q(s,s,s,s,s,new B.ab(A.aC,A.aH,A.x,k,s,s),A.o),s,s,s,s,A.Pf,s,s,s),new B.C(I.ao2,B.c(p.w,s,s,s,s,s,s,C.fU2,s,s,s),s)],h)
for(j=p.x,w=0;w<3;++w){v=j[w]
i=B.ap(l,A.w,0.4)
i.toString
k.push(new B.C(C.bHR,new B.c1(A.aK,A.e,A.j,A.m,s,A.p,s,0,B.a([B.r(s,B.W(A.fW,i,s,s,s,14),A.f,s,s,new B.q(o,s,s,s,s,s,A.a6),s,20,s,s,s,s,s,20),A.ar,new B.bz(1,A.b6,B.c(v,s,s,s,s,s,s,A.WH,s,s,s),s)],h),s),s))}j=o.j(0.12)
i=B.p(14)
u=B.M(o.j(0.4),A.r,1)
t=B.ap(o,A.c,0.2)
t.toString
k.push(B.r(s,B.B(B.a([B.W(A.mk,t,s,s,s,20),A.aa,B.E(B.x(B.a([C.heD,A.bD,B.c(p.cx,s,s,s,s,s,s,A.lT,s,s,s)],h),A.B,s,A.e,A.j,0,A.p),1)],h),A.m,s,A.e,A.j,0,s,s),A.f,s,s,new B.q(j,s,u,i,s,s,A.o),s,s,C.hJH,C.bHs,A.bg,s,s,s))
i=B.E(B.eh(C.c_W,C.hKr,C.hhS,this.d,B.dq(s,s,s,s,s,s,s,s,s,A.c,s,s,A.ks,s,new B.bc(B.p(14),A.a1),I.afo,s,s,s,s)),1)
l=B.ap(l,A.w,0.5)
l.toString
k.push(new B.C(A.z7,B.B(B.a([i,A.ar,B.E(B.bS(A.acX,C.hIE,new D.c4F(d),B.br(o,s,s,s,l,s,A.ks,s,new B.bc(B.p(14),A.a1),s,s,s)),1)],h),A.m,s,A.e,A.j,0,s,s),s))
return B.bo(!0,B.at(new B.cU(new B.aZ(0,520,0,r.a.b*0.9),B.r(s,B.cf(B.x(k,A.al,s,A.e,A.O,0,A.p),A.t,s,A.y,s,s,s,s,s,A.ah),A.ap,s,s,new B.q(A.ZH,s,n,q,m,s,A.o),s,s,C.hJg,A.tg,s,s,s,s),s),1,s,s),!0,!1,A.ae,!0,!1)}}
D.wC.prototype={}
D.ym.prototype={}
D.Y3.prototype={
S(){return new D.aH4(I.AL,null,null)}}
D.aH4.prototype={
gR_(){var w,v=this,u=v.d
if(u===$){w=B.bs(null,A.oz,null,1,null,v)
w.cA(0)
v.d!==$&&B.bE()
v.d=w
u=w}return u},
gyM(){var w=this.e
return w===$?this.e=this.a.e:w},
gaRX(){var w=this.as
if(w===$)w=this.as=this.a.f?3:0
return w},
gBS(){var w=this.gR_().y
w=w==null?null:A.n.aq(w.a,1000)
return(w==null?0:w)/1000},
gaxC(){var w=this.f
return w>=0&&C.il[w].e===-1},
afX(){var w,v,u=this
if(u.r)return null
w=u.f
if(w>=0){v=C.il[w].e
if(v===-2)return null
if(v===-1)return A.n.F(u.ay+A.h.bb(Math.max(0,u.gBS()-u.ch)/10),14)
return v}v=C.aKJ.h(0,A.n.F(u.gyM(),10))
return v==null?null:D.hJj(v)},
ccg(d,e){if(e.a<=0||e.b<=0)return
this.l(new D.eRa(this,d,e))
H.dI(660,"",90,0,0.25,"tri")},
ccc(d){this.l(new D.eR1(this,d,14))
H.dI(900,"",40,0,0.25,"noise")},
cce(){this.l(new D.eR9(this))
this.Xs()},
afZ(){return this.c4x()},
c4x(){var w=0,v=B.j(x.o),u,t=this,s,r,q
var $async$afZ=B.e(function(d,e){if(d===1)return B.f(e,v)
for(;;)switch(w){case 0:r={}
q=t.afX()
if(q==null){w=1
break}s=t.Q
if(s!=null)s.a5(0)
t.l(t.gbbz())
r.a=!1
s=t.c
s.toString
w=3
return B.b(B.bW(A.L,null,new D.eQZ(r,q),s,!0,!0,!0,null,!1,!1,x.o),$async$afZ)
case 3:if(t.c==null){w=1
break}if(r.a)t.cce()
else t.Xs()
case 1:return B.h(u,v)}})
return B.i($async$afZ,v)},
Xs(){var w=this,v=w.Q
if(v!=null)v.a5(0)
w.Q=B.cG(B.dG(0,0,0,0,0,w.gaRX()>0&&w.gBS()<3.2?13:10),w.gc8H())},
c8I(){var w=this
if(w.c==null)return
if(w.f<0&&!w.r){w.l(new D.eR_(w))
H.dI(900,"",40,0,0.2,"noise")}w.Xs()},
a1(){var w=this
w.a3()
w.w=B.cG(w.a.r,w.gb1V())
w.Xs()
H.dI(520,"",80,0,0.25,"tri")},
cc9(){var w=this.c
if(w!=null&&B.a8(w,!1).vc()){w=this.c
w.toString
B.a8(w,!1).P(this.gyM())}},
Ck(){var w=this.w
if(w!=null)w.a5(0)
this.w=null},
afY(d){this.l(new D.eQX(this,d))
H.dI(900,"",40,0,0.3,"noise")},
b1X(d){this.l(new D.eR0(this,d))
H.dI(700,"",60,0,0.3,"tri")},
t(){var w,v=this
if(v.y){G.De(E.La)
G.bFY()}w=v.w
if(w!=null)w.a5(0)
w=v.Q
if(w!=null)w.a5(0)
v.gR_().t()
v.bAA()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.y,i=!j||!l.z
j=j?B.aG(d,A.e9,x.w).w.r.b+26:10
w=l.ccf(A.cF,"Back to the board",l.gb1V())
v=l.y
u=v?V.I8:A.x7
v=v?"Leave full screen":"Full screen"
v=l.b1Y(u,v,l.gcch(),C.hKi)
u=B.p(20)
t=l.f
s=l.a
r=x.p
q=new B.C(new B.R(10,j,10,0),B.B(B.a([w,A.aa,v,A.aa,B.E(new B.bJ(A.a9,k,k,B.r(k,B.c(t>=0?s.c+" \xb7 "+C.il[t].a:s.c+" \xb7 CH "+(l.gyM()+1),k,1,A.a2,k,k,k,N.xP,k,k,k),A.f,k,k,new B.q(A.ba,k,k,u,k,k,A.o),k,k,k,k,A.mf,k,k,k),k),1)],r),A.m,k,A.e,A.j,0,k,k),k)
p=new B.az(l.gb1W(),6,A.r,-1)
if(l.y)j=A.ag5
else{j=B.p(10)
j=new B.q(k,k,new B.bD(p,p,new B.az(l.gb1W(),16,A.r,-1),p),j,B.a([new B.ad(0,A.I,D.izl(l.a.d).j(0.25),A.J,40)],x.V),k,A.o)}j=B.a([B.r(k,B.bB(B.p(l.y?0:4),B.ch(new D.eRg(l,i)),A.ap),A.f,k,k,j,k,k,C.hKc,k,k,k,k,k)],r)
if(!l.y)j.push(B.ao(0,new B.du(!0,B.at(new D.b4S(l.a.d,9.92,k),k,k,k),k),16,k,0,0,k,k))
o=B.at(new B.h5(1.7777777777777777,new B.an(A.a0,k,A.b_,A.t,j,k),k),k,k,k)
j=l.y
w=!j
v=j?l.gb1Z():k
if(j){j=i?1:0
r=new B.an(A.a0,k,A.b_,A.t,B.a([o,B.ao(k,B.xC(new B.du(!i,q,k),A.b4,A.ig,j),k,k,0,0,0,k)],r),k)
j=r}else{j=l.ccd()
u=B.E(new B.C(A.fF,o,k),1)
t=A.w.j(0.65)
s=B.p(18)
n=l.f
n=B.c(n>=0?C.il[n].a:C.Tq[l.gyM()].a,k,k,k,k,k,k,A.hs,A.K,k,k)
m=l.f
j=B.x(B.a([q,A.ak,j,A.Q,u,B.r(k,B.x(B.a([n,B.c(m>=0?C.il[m].c:C.Tq[l.gyM()].b,k,k,k,k,k,k,C.aYd,A.K,k,k)],r),A.m,k,A.e,A.O,0,A.p),A.f,k,k,new B.q(t,k,k,s,k,k,A.o),k,k,C.hJW,X.Hk,A.bX,k,k,k)],r),A.m,k,A.e,A.j,0,A.p)}return B.cc(k,A.w,B.bo(w,B.ay(A.c_,j,A.y,!1,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new D.eRh(l),k,k,k,k,k,k,!1,A.a3),w,!1,A.ae,w,w),k,!1,!1,k,k)},
cci(){var w=!this.y
this.l(new D.eRb(this,w))
if(w){G.De(E.abV)
G.hjS(!0)}else{G.De(E.La)
G.bFY()}},
ccj(){var w,v=this
B.jM()
v.l(new D.eRc(v))
w=v.c.L(x.q).f
w.De()
if(v.z)w.T(C.aWx)},
ccd(){var w=this,v=null,u=new D.eR8(),t=A.w.j(0.72),s=B.p(22),r=B.M(A.aI.j(0.5),A.r,1)
return B.r(v,B.B(B.a([u.$3(A.xd,"CH \u2212",new D.eR3(w)),u.$3(A.i2,"CH +",new D.eR4(w)),u.$5$color$on(A.Id,"TV",new D.eR5(w),A.aI,w.f<0),u.$5$color$on(A.Df,"APPS",new D.eR6(w),A.bj,w.r),u.$5$color$on(A.zz,"ADS",new D.eR7(w),A.cb,w.f===0)],x.p),A.m,v,A.e,A.O,0,v,v),A.f,v,v,new B.q(t,v,r,s,v,v,A.o),v,v,v,v,A.HE,v,v,v)},
bG3(){return new D.aue(this.a.d,this.gccb(),new D.eQW(this),null)},
gb1W(){switch(D.h85(this.a.d)){case"apple":var w=A.cV
break
case"bo":w=C.BZ
break
case"sony":w=C.bil
break
case"lg":w=A.eu
break
default:w=A.cq
break}return w},
b1Y(d,e,f,g){var w=null,v=B.n1(w,A.ba,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)
return B.aK(w,w,w,w,B.W(d,A.c,w,w,w,w),w,w,g,f,w,w,w,v,e,w)},
ccf(d,e,f){return this.b1Y(d,e,f,null)}}
D.by3.prototype={
a2(d,e){var w=this
return D.fZY(d,e,w.b,w.d,w.e,w.c,w.r,w.f)},
aH(d){return!0}}
D.aOU.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
D.cVU.prototype={
hn(d,e,f){var w,v,u,t,s,r,q=this,p=q.b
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
return new B.y(new B.k(p.a+(d*w-f*v)*r,p.b-(e*t+u*s)*r+q.a.b*0.03),r)},
ga_(d){return this.a}}
D.aue.prototype={
S(){return new D.bnW()},
a7s(d,e){return this.d.$1(e)}}
D.bnW.prototype={
b2_(d){this.l(new D.eQT(this,d))
this.a.a7s(0,d)},
C(d){var w,v=this
switch(D.h85(v.a.c)){case"lg":w=v.c4O()
break
case"sony":w=v.cBY()
break
case"apple":w=v.cck()
break
case"bo":w=v.bH1()
break
default:w=v.cw9()
break}return w},
gag_(){var w=new B.Y(Date.now(),0,!1)
return A.a.b3(A.n.v(B.d5(w)),2,"0")+":"+A.a.b3(A.n.v(B.fJ(w)),2,"0")},
azK(d,e,f,g,h,i,j){var w,v,u=null,t=C.il[d],s=this.d===d,r=t.d,q=B.ap(r,A.w,0.55)
q.toString
q=B.a([r,q],x.O)
r=B.p(h)
if(s)w=i
else w=A.L
w=B.M(w,A.r,s?2.5:0)
v=B.a([B.c(t.b,u,u,u,u,u,u,B.n(u,u,u,u,u,u,u,u,u,u,u,e,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],x.p)
if(g)v.push(new B.C(A.py,B.c(t.a,u,1,A.a2,u,u,u,A.WQ,u,u,u),u))
return B.ay(u,B.r(u,B.x(v,A.m,u,A.bb,A.j,0,A.p),A.f,u,u,new B.q(u,u,w,r,u,new B.ab(A.aC,A.aH,A.x,q,u,u),A.o),u,f,u,u,u,u,u,j),A.y,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.eQU(this,d),u,u,u,u,u,u,!1,A.a3)},
b20(d,e,f,g,h,i){return this.azK(d,e,f,!1,g,h,i)},
cw9(){var w,v,u,t,s,r,q=this,p=null,o=q.a.e,n=x.p,m=B.B(B.a([C.h4O,A.aa,C.fXL,A.b7,C.c3r,A.aa,C.c_d,A.aa,B.c(q.gag_(),p,p,p,p,p,p,C.aYP,p,p,p)],n),A.m,p,A.e,A.j,0,p,p),l=C.il[q.d],k=B.c(l.a,p,p,p,p,p,p,A.lT,p,p,p)
l=B.c(l.c,p,1,A.a2,p,p,p,C.fPg,p,p,p)
w=A.c.j(0.08)
v=B.a([],n)
for(u=0;u<2;++u){t=new B.aL(8,8)
v.push(B.r(p,B.W(C.cxQ[u],A.af,p,p,p,17),A.f,p,p,new B.q(A.bB,p,p,new B.bb(t,t,t,t),p,p,A.o),p,34,p,A.P0,p,p,p,34))}t=B.a([],n)
for(s=0;s<8;++s){r=q.d===s?1.12:1
t.push(new B.C(A.P0,new B.zt(q.azK(s,14,44,!0,8,A.aI,52),r,A.b4,A.h1,p,p),p))}v.push(B.E(B.cf(B.B(t,A.m,p,A.e,A.j,0,p,p),A.t,p,A.y,p,p,p,p,p,A.aK),1))
return B.ay(p,B.r(p,B.x(B.a([m,A.b7,new B.bJ(A.a5,p,p,k,p),new B.bJ(A.a5,p,p,l,p),A.ak,B.r(p,B.B(v,A.m,p,A.e,A.j,0,p,p),A.f,p,p,new B.q(w,p,p,A.YE,p,p,A.o),p,p,p,p,T.HB,p,p,p)],n),A.m,p,A.e,A.j,0,A.p),A.f,p,p,C.ba5,p,p,p,p,E.amY,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,o,p,p,p,p,p,p,!1,A.a3)},
c4O(){var w=null,v=this.a.e,u=x.p
return B.ay(w,B.r(w,B.x(B.a([B.B(B.a([B.r(w,C.haC,A.f,w,w,new B.q(A.hK,w,w,B.p(10),w,w,A.o),w,w,w,w,A.nL,w,w,w),A.b9,C.h3K,A.b7,B.c(this.gag_(),w,w,w,w,w,w,S.Lm,w,w,w)],u),A.m,w,A.e,A.j,0,w,w),A.b7,new B.a6(w,62,B.i3(A.t,w,new D.eQP(this),8,w,w,A.aK,new D.eQQ(),!1),w)],u),A.B,w,A.e,A.j,0,A.p),A.f,w,w,C.bae,w,w,w,w,P.P4,w,w,w),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,!1,A.a3)},
cBY(){var w,v,u,t,s=this,r=null,q=C.il[s.d],p=s.a.e,o=x.p,n=B.a([B.r(r,C.fsd,A.f,r,r,new B.q(A.dq,r,r,B.p(12),r,r,A.o),r,r,r,r,A.zb,r,r,r),A.aa],o)
for(w=0;w<3;++w){v=C.dvx[w]
u=v==="Apps"?A.c:A.aF
n.push(new B.C(A.iA,B.c(v,r,r,r,r,r,r,new B.I(!0,u,r,r,r,r,9.5,A.P,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),r))}n.push(A.b7)
n.push(B.c(s.gag_(),r,r,r,r,r,r,C.fOE,r,r,r))
n=B.B(n,A.m,r,A.e,A.j,0,r,r)
u=q.d
t=B.ap(u,A.w,0.7)
t.toString
t=B.a([u,t],x.O)
u=B.p(10)
return B.ay(r,B.r(r,B.x(B.a([n,A.hE,B.E(B.B(B.a([B.E(B.r(r,B.x(B.a([B.c(q.b,r,r,r,r,r,r,A.p6,r,r,r),B.c(q.a,r,r,r,r,r,r,A.ru,r,r,r),B.c(q.c,r,2,A.a2,r,r,r,C.fVb,r,r,r),A.cT,B.ay(r,B.r(r,C.h0r,A.f,r,r,new B.q(A.c,r,r,B.p(10),r,r,A.o),r,r,r,r,A.zb,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new D.eQR(s),r,r,r,r,r,r,!1,A.a3)],o),A.B,r,A.o_,A.j,0,A.p),A.f,r,r,new B.q(r,r,r,u,r,new B.ab(A.a5,A.a9,A.x,t,r,r),A.o),r,r,r,r,A.ct,r,r,r),5),A.aa,B.E(B.jh(!0,r,r,A.y,C.fzi,new D.eQS(s),8,A.ae,r,A.ah,!1),6)],o),A.m,r,A.e,A.j,0,r,r),1)],o),A.B,r,A.e,A.j,0,A.p),A.f,C.bvc,r,r,r,r,r,r,A.hj,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,r,r,r,r,!1,A.a3)},
cck(){var w,v,u,t,s=this,r=null,q=s.a.e,p=x.p,o=B.B(B.a([C.c41,A.p2,C.hgA,A.b7,B.c(s.gag_(),r,r,r,r,r,r,A.F9,r,r,r)],p),A.m,r,A.e,A.j,0,r,r),n=B.a([],p)
for(w=0;w<8;++w){v=s.d===w
u=v?6:0
t=v?C.dBT:A.a6U
v=v?1.18:1
n.push(new B.C(A.fs,B.db(r,new B.zt(s.b20(w,20,44,12,A.c,44),v,A.b4,A.eR,r,r),r,r,A.b4,new B.q(r,r,r,r,t,r,A.o),A.eR,r,r,r,new B.R(0,0,0,u),r,r,r,r),r))}return B.ay(r,B.r(r,B.x(B.a([o,A.b7,new B.a6(r,68,B.cf(B.B(n,A.dA,r,A.e,A.j,0,r,r),A.t,r,A.y,r,r,r,r,r,A.aK),r),A.at,B.c(C.il[s.d].a,r,r,r,r,r,r,A.p7,r,r,r)],p),A.m,r,A.e,A.j,0,A.p),A.f,r,r,C.ba7,r,r,r,r,C.amZ,r,r,r),A.y,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,!1,A.a3)},
bH1(){var w,v,u,t,s,r,q=this,p=null,o=q.a.e,n=C.il[q.d],m=x.p
n=B.E(B.x(B.a([C.h0_,A.b7,B.c(n.b,p,p,p,p,p,p,A.mw,p,p,p),A.at,B.c(n.a,p,p,p,p,p,p,C.fGF,p,p,p),A.bD,B.c(n.c,p,p,p,p,p,p,C.fVw,p,p,p),A.ak,B.ay(p,B.r(p,C.hiK,A.f,p,p,C.baB,p,p,p,p,C.bDT,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.eQN(q),p,p,p,p,p,p,!1,A.a3),A.b7],m),A.B,p,A.e,A.j,0,A.p),4)
w=B.r(p,p,A.f,C.bsW,p,p,p,p,p,A.ew,p,p,p,0.6)
v=B.a([],m)
for(u=0;u<8;++u){t=C.il[u]
s=q.d===u
r=s?C.wv:C.ahA
s=s?12:10.5
v.push(B.ay(p,new B.C(A.CF,B.c(t.a,p,p,p,p,p,p,new B.I(!0,r,p,"serif",p,p,s,A.jA,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.eQO(q,u),p,p,p,p,p,p,!1,A.a3))}return B.ay(p,B.r(p,B.B(B.a([n,w,B.E(B.cj(v,p,p,p,p,p,A.ah,!1),3)],m),A.m,p,A.e,A.j,0,p,p),A.f,C.bz7,p,p,p,p,p,p,A.Hs,p,p,p),A.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,o,p,p,p,p,p,p,!1,A.a3)}}
D.b4S.prototype={
C(d){var w,v,u=null,t=D.h85(this.c)
if(t==="apple"){w=this.d
return new B.a6(w/1.1,w,B.b4(u,u,u,new D.bcw(u),A.aw),C.hIN)}switch(t){case"lg":w=C.aTH
break
case"sony":w=C.aTv
break
case"bo":w=C.aTx
break
default:w=C.f2F
break}v=this.d
return B.c(w.a,C.hIz,u,u,u,u,u,B.n(u,u,w.b,u,u,u,u,u,u,u,u,v*0.82,u,u,A.F,u,1,!0,u,v*0.08,u,u,u,u,u,u),u,u,u)}}
D.bcw.prototype={
a2(d,e){var w,v
d.nV(0,e.a,e.b/1.1)
w=D.hH6()
$.T()
v=B.L()
v.r=A.cS.gp(0)
d.ae(w,v)},
aH(d){return!1}}
D.buL.prototype={}
var z=a.updateTypes(["~()","Y3(a_,bw<F>,bw<F>)","ax<~>()","~(G)","Jb(a_)"])
D.bRY.prototype={
$1(d){return d<0||d>=(this.a.length/2|0)},
$S:30}
D.bRX.prototype={
$1(d){d.a.delete()
return null},
$S:1706}
D.fEg.prototype={
$1(d){var w,v,u,t=this,s=t.a
if(s==null)s=null
else{w=t.b
v=t.d
u=w.a-t.c*A.h.D(v,0,4000)
w=w.b
w=new B.ab(A.a5,A.a9,A.x,s,null,null).aC(0,new B.a1(u,w,u+A.h.D(v,1,4000),w+d))
s=w}return s},
$S:1707}
D.fy2.prototype={
$1(d){return","},
$S:58}
D.ft2.prototype={
$2(d,e){var w,v=this,u=v.a,t=u.c
J.bq(t.save())
w=v.b
t.translate(w.a,w.b)
u.az(0,D.hhs(v.c*3,v.d,-0.12,d).a)
e.$0()
t.restore()},
$S:1708}
D.ft3.prototype={
$0(){var w=this.a
w.nV(0,-1,1)
D.ft1(w,this.b,this.c,!0)},
$S:0}
D.ft4.prototype={
$0(){return this.a.ae(this.b,this.c)},
$S:0}
D.ft5.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=s.c
D.ft1(r,s.b,q,!1)
w=s.d
if(w>0&&w<1){r.nA(0,s.e)
v=-q
w=v*3+w*q*6-q*0.5
v*=2
u=w+q
$.T()
t=B.L()
t.san(new B.ab(A.a5,A.a9,A.x,B.a([A.c.j(0),A.c.j(0.45),A.c.j(0)],x.O),null,null).aC(0,new B.a1(w,0,u,1)))
r.aG(new B.a1(w,v,u,v+q*4),t)}},
$S:0}
D.ft6.prototype={
$0(){return D.ft1(this.a,this.b,this.c,!1)},
$S:0}
D.ft7.prototype={
$0(){return this.a.ae(this.b,this.c)},
$S:0}
D.ft8.prototype={
$0(){var w=this.a
w.nV(0,-1,1)
D.ft1(w,this.b,this.c,!0)},
$S:0}
D.fZN.prototype={
$1(d){var w=this,v=w.b
d.bS(0,1/v)
D.hle(d,new B.au(w.c*v,w.d*v),w.e,w.a.a,w.f,null)},
$S:335}
D.fZO.prototype={
$0(){var w=this,v=w.e
return D.mv(w.a,w.b.b.toUpperCase(),new B.k(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.fZP.prototype={
$0(){var w=this,v=w.e
return D.mv(w.a,w.b.f,new B.k(w.c,w.d),v,A.c,w.r,null,-v*0.02,w.f,A.u)},
$S:0}
D.fZQ.prototype={
$0(){var w=this,v=w.b,u=w.e,t=B.ap(v.e,A.c,0.35)
t.toString
return D.mv(w.a,v.r,new B.k(w.c,w.d),u,A.c,w.r,B.a([A.c,t],x.O),-u*0.02,w.f,A.u)},
$S:0}
D.fZR.prototype={
$0(){var w=this,v=w.e
return D.mv(w.a,w.b.b.toUpperCase(),new B.k(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.fZS.prototype={
$0(){var w=this,v=w.e
return D.mv(w.a,w.b.b.toUpperCase(),new B.k(w.c,w.d),v*0.036,w.f,w.w,null,v*0.006,w.r,A.u)},
$S:0}
D.c4F.prototype={
$0(){return B.a8(this.a,!1).ea()},
$S:0}
D.fEb.prototype={
$1(d){var w=null,v=B.ha(w,A.cM,w,1,w,B.cY(w,w,w,w,w,w,w,w,w,B.n(w,w,this.b,w,w,w,w,w,w,w,w,d,w,w,A.u,w,w,!0,w,w,w,w,w,w,w,w),this.a),A.a8,A.cg,w,A.e5,A.ci)
v.f3()
return v},
$S:309}
D.fZM.prototype={
$1(d){var w=this.b,v=B.l0(this.a,w,d)
v.toString
w=B.l0(w,this.c,d)
w.toString
w=B.l0(v,w,d)
w.toString
return w},
$S:1710}
D.fuB.prototype={
$1(d){var w=null,v=D.ajk(this.b),u=A.h.b8(d*2)
return D.a44(this.a,B.n(w,w,v,w,w,w,w,w,w,w,w,u/2,w,w,A.u,w,w,!0,w,this.d,w,w,w,w,w,w),A.aP,w,1,1/0)},
$S:309}
D.fZZ.prototype={
$1(d){var w,v=this,u=v.a
d.bS(0,1/u)
w=v.b
D.fZY(d,new B.au(w.a*u,w.b*u),v.c,v.d,v.e,v.f,v.w,v.r)},
$S:335}
D.fsd.prototype={
$1(d){var w=this,v=null,u=D.ajk(w.b),t=A.h.b8(d*2),s=w.c?A.u:A.P
return D.a44(w.a,B.n(v,v,u,v,v,v,v,v,v,v,v,t/2,v,v,s,v,v,!0,v,w.d,v,v,v,v,v,v),A.aP,v,1,1/0)},
$S:309}
D.fEB.prototype={
$2(d,e){return A.h.D((this.a-d)/e,0,1)},
$S:77}
D.fEx.prototype={
$1(d){return A.dN.az(0,d)},
$S:5}
D.fEA.prototype={
$2(d,e){var w=this.b
return new B.k(this.a+d*w,e*w)},
$S:376}
D.fEy.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r,q,p=this,o=p.a.$2(h,0.6)
if(o<=0)return
w=p.b
v=w.c
J.bq(v.save())
v.translate(f.a,f.b)
w.bS(0,A.h.D(A.mE.az(0,o),0.01,1.3))
u=p.c
O.hld(w,A.J,g,d,u,p.d>9.5?0.5+0.3*Math.sin(u*3+d):0)
u=new B.k(0,g*1.42)
t=B.bX(u,g*0.62,g*2.5)
s=g*0.31
r=B.bv(t,new B.aL(s,s))
$.T()
q=B.L()
q.r=A.c.gp(0)
w.ap(r,q)
w.ap(B.bv(t,new B.aL(s,s)),O.ahU(A.bG,g*0.05))
D.ikm(w,"\u2665 "+e,u,g*0.4,A.qr,g*2.2)
v.restore()},
$S:1711}
D.fEz.prototype={
$3(d,e,f){var w,v,u,t,s=this.a.$2(f,0.5)
if(s<=0)return
w=A.h.D(A.mE.az(0,s),0.01,1.3)*(1+0.07*Math.sin(this.b*6))
v=this.c
u=e*w
$.T()
t=B.L()
t.r=A.bG.gp(0)
v.O(d,u,t)
t=B.L()
t.b=A.ab
t.c=2
t.r=A.c.gp(0)
v.O(d,u,t)
D.aRp(v,"\u2665",d.av(0,new B.k(e*0.5*w,e*0.62*w)),e*1.3*w,A.c,A.aP,0,null)},
$S:360}
D.fEC.prototype={
$2(d,e){var w,v,u=this.a,t=u.a
u=u.c-t
t+=u*0.08
w=this.b
v=w*d
return new B.a1(t,v,t+u*0.84,v+w*e)},
$S:1713}
D.h73.prototype={
$3(d,e,f){var w=this
return new D.Y3(w.d,w.e,w.a,w.c,w.b,null)},
$C:"$3",
$R:3,
$S:z+1}
D.h74.prototype={
$4(d,e,f,g){var w=x.t
return new B.df(e,!1,B.iz(A.A,g,null,new B.bk(B.cP(A.co,e,null),new B.bp(0.85,1,w),w.k("bk<bP.T>"))),null)},
$C:"$4",
$R:4,
$S:34}
D.eRa.prototype={
$0(){var w=this.a,v=this.b,u=this.c
w.ax=new B.k(v.a/u.a,v.b/u.b)
w.at=w.gBS()
w.Ck()},
$S:0}
D.eR1.prototype={
$0(){var w,v=this.a
v.f=0
v.r=!1
w=this.c
v.ay=A.n.F(A.n.F(this.b,w)+w,w)
v.ch=v.gBS()
v.Ck()},
$S:0}
D.eR9.prototype={
$0(){var w,v=this.a
if(v.gaxC()){w=v.afX()
v.ay=w==null?v.ay:w
v.ch=v.gBS()}else{v.as=v.gBS()
v.x=Math.max(1,v.x)}v.Ck()},
$S:0}
D.eQZ.prototype={
$1(d){return new D.Jb(C.SW[this.b],new D.eQY(this.a,d),null)},
$S:z+4}
D.eQY.prototype={
$0(){this.a.a=!0
B.a8(this.b,!1).ea()},
$S:0}
D.eR_.prototype={
$0(){var w,v=this.a
v.e=A.n.F(v.gyM()+1,10)
w=v.gR_().y
w=w==null?null:A.n.aq(w.a,1000)
v.x=w==null?1:w
v.as=v.gBS()},
$S:0}
D.eQX.prototype={
$0(){var w,v=this.a
v.f=-1
v.e=A.n.F(v.gyM()+this.b,10)
if(v.gyM()<0)v.e=v.gyM()+10
w=v.gR_().y
w=w==null?null:A.n.aq(w.a,1000)
v.x=w==null?1:w
v.as=v.gBS()
v.Xs()
v.Ck()},
$S:0}
D.eR0.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1
w.ay=0
w.ch=w.gBS()
w.Ck()},
$S:0}
D.eRg.prototype={
$2(d,e){var w,v,u=null,t=e.d*0.14,s=A.h.D(t*0.62,18,30),r=this.a,q=r.y?r.gb1Z():u,p=x.p
q=B.a([B.ay(A.c_,B.c9(r.gR_(),new D.eRd(r),u),A.y,!1,C.hKh,q,u,u,u,new D.eRe(r),u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.eRf(r,e),u,u,u,!1,A.a3)],p)
if(r.r)q.push(r.bG3())
if(this.b&&!r.r&&r.afX()!=null){w=A.c.j(0.92)
v=s*0.42
q.push(B.ao(t/2-s/2,B.aI(!1,A.a4,!0,u,B.aM(!1,u,!0,new B.C(new B.R(v,0,v,0),B.B(B.a([B.W(A.lk,A.aD,u,u,u,s*0.55),new B.a6(s*0.18,u,u,u),B.c("Learn more",u,u,u,u,u,u,B.n(u,u,A.aD,u,u,u,u,u,u,u,u,s*0.44,u,u,A.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],p),A.m,u,A.e,A.O,0,u,u),u),A.n9,!0,u,u,u,u,C.hK2,u,u,u,u,u,u,r.gcca(),u,u,u,u,u,u,u),A.f,w,0,u,u,A.n9,u,u,A.aj),s,u,u,t*0.3,u,u))}return new B.an(A.a0,u,A.b_,A.t,q,u)},
$S:69}
D.eRf.prototype={
$1(d){var w=this.b
return this.a.ccg(d.b,new B.au(B.aO(1/0,w.a,w.b),B.aO(1/0,w.c,w.d)))},
$S:54}
D.eRe.prototype={
$1(d){var w,v,u,t=d.d
if(t==null)t=0
if(Math.abs(t)>120){w=this.a
v=t<0?1:-1
if(w.gaxC()){u=w.afX()
w.ccc((u==null?0:u)+v)}else w.afY(v)}},
$S:37}
D.eRd.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.a,p=q.gR_().y,o=p==null?r:A.n.aq(p.a,1000),n=(o==null?0:o)/1000,m=q.x===0&&q.a.f?n:99
p=n-q.at
w=p<1.4?new D.b_L(q.ax,p):r
v=q.gaxC()
u=Math.max(0,n-q.ch)
t=v?A.n.F(q.ay+A.h.bb(u/10),14):r
if(v)s=u
else s=m<3?n:Math.max(0,n-q.gaRX())
return B.b4(r,r,r,new D.by3(q.gyM(),q.f,s,m,w,t,r),A.fY)},
$S:57}
D.eRh.prototype={
$0(){var w=this.a
return w.l(w.gbbz())},
$S:0}
D.eRb.prototype={
$0(){var w=this.a
w.y=this.b
w.z=!1
w.Ck()},
$S:0}
D.eRc.prototype={
$0(){var w=this.a
w.z=!w.z
w.Ck()},
$S:0}
D.eR8.prototype={
$5$color$on(d,e,f,g,h){var w=null,v=h?g.j(0.28):A.c.j(0.08),u=B.p(14),t=B.M(h?g:A.aY,A.r,1)
return B.ay(w,B.r(w,B.x(B.a([B.W(d,g,w,w,w,20),A.vR,B.c(e,w,w,w,w,w,w,B.n(w,w,g,w,w,w,w,w,w,w,w,9.5,w,w,A.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),A.m,w,A.e,A.O,0,A.p),A.f,w,w,new B.q(v,w,t,u,w,w,A.o),w,w,w,A.kt,A.jZ,w,w,56),A.y,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,!1,A.a3)},
$3(d,e,f){return this.$5$color$on(d,e,f,A.c,!1)},
$4$color(d,e,f,g){return this.$5$color$on(d,e,f,g,!1)},
$S:631}
D.eR3.prototype={
$0(){return this.a.afY(-1)},
$S:0}
D.eR4.prototype={
$0(){return this.a.afY(1)},
$S:0}
D.eR5.prototype={
$0(){return this.a.afY(0)},
$S:0}
D.eR6.prototype={
$0(){var w=this.a
return w.l(new D.eR2(w))},
$S:0}
D.eR2.prototype={
$0(){var w=this.a
w.r=!w.r
w.Ck()},
$S:0}
D.eR7.prototype={
$0(){return this.a.b1X(0)},
$S:0}
D.eQW.prototype={
$0(){var w=this.a
return w.l(new D.eQV(w))},
$S:0}
D.eQV.prototype={
$0(){return this.a.r=!1},
$S:0}
D.fEf.prototype={
$1(d){var w,v,u,t,s=this,r=null,q=s.a,p=s.b,o=s.c,n=s.d
if(q==null){q=A.h.b8(d*2)
n=D.a44(p,B.n(r,r,D.ajk(s.e),r,r,r,r,r,"Roboto",r,r,q/2,r,r,o,r,1.1,!0,r,n,r,r,r,r,r,r),A.aP,r,1,1/0)
q=n}else{$.T()
w=B.L()
v=s.f
u=s.w
t=v.a-s.r*A.h.D(u,0,4000)
v=v.b
w.san(new B.ab(A.a5,A.a9,A.x,q,r,r).aC(0,new B.a1(t,v,t+A.h.D(u,1,4000),v+d)))
p=B.ha(r,A.cM,r,1,r,B.cY(r,r,r,r,r,r,r,r,r,B.n(r,r,r,r,r,r,r,r,"Roboto",r,r,d,r,r,o,w,1.1,!0,r,n,r,r,r,r,r,r),p),A.a8,A.cg,r,A.e5,A.ci)
q=p}q.f3()
return q},
$S:309}
D.fpA.prototype={
$1(d){var w=new B.aH($.T().r,A.ai,null,null,B.a([],x.v)),v=B.A(d,x.H)
w.E(new B.zs(v,!0))
return w},
$S:1715}
D.eQT.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.eQU.prototype={
$0(){return this.a.b2_(this.b)},
$S:0}
D.eQQ.prototype={
$2(d,e){return A.b9},
$S:38}
D.eQP.prototype={
$2(d,e){var w=null,v=this.a,u=v.d===e?1.1:1
u=B.a([B.xD(v.b20(e,18,46,6,A.c,80),A.b4,A.h1,u)],x.p)
if(v.d===e)u.push(new B.C(A.py,B.c(C.il[e].a,w,w,w,w,w,w,C.fTD,w,w,w),w))
return B.x(u,A.m,w,A.e,A.O,0,A.p)},
$S:626}
D.eQR.prototype={
$0(){var w=this.a
return w.a.a7s(0,w.d)},
$S:0}
D.eQS.prototype={
$2(d,e){return this.a.azK(e,15,1/0,!0,8,A.c,1/0)},
$S:40}
D.eQN.prototype={
$0(){var w=this.a
return w.a.a7s(0,w.d)},
$S:0}
D.eQO.prototype={
$0(){return this.a.b2_(this.b)},
$S:0}
D.fBq.prototype={
$1(d){this.a.a.ry$.push(new D.fBp())},
$S:7}
D.fBp.prototype={
$1(d){var w,v,u
$.hhK=!1
w=B.A($.Si,x.K)
A.d.a6($.Si)
for(v=w.length,u=0;u<w.length;w.length===v||(0,B.H)(w),++u)w[u].t()},
$S:7};(function aliases(){var w=D.aOU.prototype
w.bAA=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
var u
w(u=D.aH4.prototype,"gcca","afZ",2)
w(u,"gc8H","c8I",0)
w(u,"gb1V","cc9",0)
w(u,"gbbz","Ck",0)
v(u,"gccb","b1X",3)
w(u,"gcch","cci",0)
w(u,"gb1Z","ccj",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.aF,[D.bRW,D.i4,D.t_,D.b_L,D.wC,D.ym,D.cVU,D.buL])
v(B.hi,[D.bRY,D.bRX,D.fEg,D.fy2,D.fZN,D.fEb,D.fZM,D.fuB,D.fZZ,D.fsd,D.fEx,D.fEy,D.fEz,D.h73,D.h74,D.eQZ,D.eRf,D.eRe,D.eR8,D.fEf,D.fpA,D.fBq,D.fBp])
v(B.lY,[D.cG3,D.apO])
v(B.jf,[D.ft2,D.fEB,D.fEA,D.fEC,D.eRg,D.eRd,D.eQQ,D.eQP,D.eQS])
v(B.iI,[D.ft3,D.ft4,D.ft5,D.ft6,D.ft7,D.ft8,D.fZO,D.fZP,D.fZQ,D.fZR,D.fZS,D.c4F,D.eRa,D.eR1,D.eR9,D.eQY,D.eR_,D.eQX,D.eR0,D.eRh,D.eRb,D.eRc,D.eR3,D.eR4,D.eR5,D.eR6,D.eR2,D.eR7,D.eQW,D.eQV,D.eQT,D.eQU,D.eQR,D.eQN,D.eQO])
v(B.av,[D.Jb,D.b4S])
v(B.ah,[D.Y3,D.aue])
v(B.ai,[D.aOU,D.bnW])
u(D.aH4,D.aOU)
v(B.mY,[D.by3,D.bcw])
w(D.aOU,B.cl)})()
B.j9(b.typeUniverse,JSON.parse('{"Jb":{"av":[],"w":[]},"Y3":{"ah":[],"w":[]},"aH4":{"ai":["Y3"]},"by3":{"aC":[]},"aue":{"ah":[],"w":[]},"bnW":{"ai":["aue"]},"b4S":{"av":[],"w":[]},"bcw":{"aC":[]},"OH":{"ah":[],"w":[]}}'))
var y={a:"The number of bytes to view must be a multiple of 4"}
var x=(function rtii(){var w=B.as
return{J:w("bJT"),V:w("N<ad>"),O:w("N<u>"),X:w("N<i4>"),g:w("N<k>"),v:w("N<hd>"),s:w("N<m>"),p:w("N<w>"),n:w("N<F>"),w:w("iK"),H:w("k"),K:w("aaH"),Q:w("de<F>"),t:w("bp<F>"),W:w("b8<m>"),q:w("lj"),S:w("G"),o:w("~")}})();(function constants(){var w=a.makeConstList
C.b5l=new B.dn(0.35,-0.25)
C.af9=new B.El(2,"dst")
C.ahS=new B.u(1,0.0196078431372549,0.03137254901960784,0.058823529411764705,A.q)
C.bwZ=new B.u(1,0.043137254901960784,0.10196078431372549,0.2,A.q)
C.drH=w([C.ahS,C.bwZ],x.O)
C.cca=new B.ab(A.aZ,A.b0,A.x,C.drH,null,null)
C.ba5=new B.q(null,null,null,null,null,C.cca,A.o)
C.buy=new B.u(1,0.42745098039215684,0.47843137254901963,0.5764705882352941,A.q)
C.biQ=new B.u(1,0.16862745098039217,0.1803921568627451,0.26666666666666666,A.q)
C.bk3=new B.u(1,0.4823529411764706,0.29411764705882354,0.41568627450980394,A.q)
C.dFG=w([C.buy,C.biQ,C.bk3],x.O)
C.caB=new B.ab(A.aC,A.aH,A.x,C.dFG,null,null)
C.ba7=new B.q(null,null,null,null,null,C.caB,A.o)
C.b5o=new B.dn(0.5,-0.6)
C.bys=new B.u(1,0.22745098039215686,0.054901960784313725,0.10980392156862745,A.q)
C.dmh=w([C.bys,A.eu],x.O)
C.eNL=new B.c_(C.b5o,1.3,A.x,null,0,C.dmh,null,null)
C.bae=new B.q(null,null,null,null,null,C.eNL,A.o)
C.wv=new B.u(1,0.8392156862745098,0.7176470588235294,0.4823529411764706,A.q)
C.b8u=new B.az(C.wv,1,A.r,-1)
C.b8F=new B.bD(A.a1,A.a1,C.b8u,A.a1)
C.baB=new B.q(null,null,C.b8F,null,null,null,A.o)
C.bhM=new B.u(1,0.027450980392156862,0.03137254901960784,0.047058823529411764,A.q)
C.Zl=new B.u(0.9490196078431372,0.06666666666666667,0.07450980392156863,0.09411764705882353,A.q)
C.bil=new B.u(1,0.16470588235294117,0.16470588235294117,0.17647058823529413,A.q)
C.ahd=new B.u(1,0.6039215686274509,0.4196078431372549,0.07058823529411765,A.q)
C.Na=new B.u(1,0.16862745098039217,0.1843137254901961,0.21176470588235294,A.q)
C.Zo=new B.u(1,0.00784313725490196,0.01568627450980392,0.03529411764705882,A.q)
C.ahq=new B.u(1,0.5411764705882353,0.42745098039215684,0.06274509803921569,A.q)
C.ahA=new B.u(1,0.6588235294117647,0.6235294117647059,0.5647058823529412,A.q)
C.ahE=new B.u(1,0.24705882352941178,0.5607843137254902,0.30196078431372547,A.q)
C.BZ=new B.u(1,0.7215686274509804,0.6980392156862745,0.6549019607843137,A.q)
C.ai1=new B.u(1,0.7215686274509804,0.45098039215686275,0.2,A.q)
C.blU=new B.u(1,0.47843137254901963,0.3058823529411765,0.0196078431372549,A.q)
C.bnw=new B.u(1,0.01568627450980392,0.0196078431372549,0.0392156862745098,A.q)
C.Nx=new B.u(1,1,0.23137254901960785,0.12156862745098039,A.q)
C.aiG=new B.u(1,0.00784313725490196,0.011764705882352941,0.0392156862745098,A.q)
C.ND=new B.u(1,0.7215686274509804,0.7529411764705882,0.8,A.q)
C.yF=new B.u(1,0.06666666666666667,0.0784313725490196,0.09411764705882353,A.q)
C.ns=new B.u(1,0.054901960784313725,0.07058823529411765,0.09411764705882353,A.q)
C.brO=new B.u(1,0.5411764705882353,0.41568627450980394,0.06274509803921569,A.q)
C.bsW=new B.u(1,0.2901960784313726,0.26666666666666666,0.23529411764705882,A.q)
C.bsZ=new B.u(1,0.0196078431372549,0.18823529411764706,0.12156862745098039,A.q)
C.iJ=new B.u(1,0.043137254901960784,0.12156862745098039,0.29411764705882354,A.q)
C.btm=new B.u(1,0.054901960784313725,0.07058823529411765,0.13333333333333333,A.q)
C.mU=new B.u(1,0.09019607843137255,0.09019607843137255,0.10980392156862745,A.q)
C.bv9=new B.u(1,0.1843137254901961,0.43529411764705883,0.23137254901960785,A.q)
C.bvc=new B.u(1,0.08627450980392157,0.09411764705882353,0.10980392156862745,A.q)
C.bwU=new B.u(1,0.9058823529411765,0.8235294117647058,0.6509803921568628,A.q)
C.a0i=new B.u(1,1,0.9529411764705882,0.6274509803921569,A.q)
C.alJ=new B.u(1,0.9607843137254902,0.7686274509803922,0.6039215686274509,A.q)
C.bz7=new B.u(1,0.10196078431372549,0.09019607843137255,0.0784313725490196,A.q)
C.alT=new B.u(1,0.7176470588235294,0.4745098039215686,0.12156862745098039,A.q)
C.bDT=new B.R(0,0,0,1)
C.amZ=new B.R(10,6,10,8)
C.ang=new B.R(14,10,10,10)
C.bHs=new B.R(18,14,18,0)
C.bHR=new B.R(18,6,18,0)
C.bT9=new B.Z(62895,"MaterialIcons",!1)
C.Qb=new B.Z(62970,"MaterialIcons",!1)
C.asd=new B.Z(983316,"MaterialIcons",!1)
C.oH=new B.Z(983617,"MaterialIcons",!1)
C.c_d=new B.ae(A.Dv,13,A.af,null,null,null)
C.c_W=new B.ae(A.nR,18,null,null,null,null)
C.c3r=new B.ae(A.eH,13,A.af,null,null,null)
C.bVN=new B.Z(983768,"MaterialIcons",!1)
C.c41=new B.ae(C.bVN,13,A.c,null,null,null)
C.c9A=new B.ab(A.aZ,A.b0,A.x,U.T6,null,null)
C.d6x=w([A.bO,E.GO,A.bO],x.O)
C.auX=new B.ab(A.a5,A.a9,A.x,C.d6x,null,null)
C.doz=w([A.bN,A.br,A.e1],x.O)
C.cay=new B.ab(A.aC,A.aH,A.x,C.doz,null,null)
C.Nn=new B.u(1,0.11764705882352941,0.30980392156862746,0.6392156862745098,A.q)
C.cRH=w([C.iJ,C.Nn,A.av,A.bO],x.O)
C.dvR=w([0,0.42,0.8,1],x.n)
C.caD=new B.ab(A.aZ,A.b0,A.x,C.cRH,C.dvR,null)
C.ak6=new B.u(1,0.16862745098039217,0.18823529411764706,0.23137254901960785,A.q)
C.by_=new B.u(1,0.788235294117647,0.8196078431372549,0.8627450980392157,A.q)
C.buJ=new B.u(1,0.34901960784313724,0.3764705882352941,0.43137254901960786,A.q)
C.d3Z=w([C.ak6,C.by_,C.buJ,C.ak6],x.O)
C.caF=new B.ab(A.a5,A.a9,A.x,C.d3Z,A.IZ,null)
C.cEz=w([A.bN,A.cV],x.O)
C.av_=new B.ab(A.a5,A.a9,A.x,C.cEz,null,null)
C.d6b=w([A.yI,A.aI],x.O)
C.cbd=new B.ab(A.a5,A.a9,A.x,C.d6b,null,null)
C.bo8=new B.u(1,0.0784313725490196,0.3803921568627451,0.24705882352941178,A.q)
C.but=new B.u(1,0.043137254901960784,0.2901960784313726,0.18823529411764706,A.q)
C.bhQ=new B.u(1,0.03137254901960784,0.2196078431372549,0.13725490196078433,A.q)
C.d9E=w([C.bo8,C.but,C.bhQ],x.O)
C.cbK=new B.ab(A.aC,A.aH,A.x,C.d9E,null,null)
C.ah5=new B.u(1,0.12156862745098039,0.1411764705882353,0.18823529411764706,A.q)
C.cdT=w(["Add every person","Link mums, dads, kids","Keep it for ever"],x.s)
C.dRs=new D.wC("NGMY Ads","\ud83d\udce2","Every NGMY ad, as a real 3D commercial",A.cb,-1)
C.dRm=new D.wC("Civic Registry","\ud83e\udeaa","Enroll your family in your community",A.dv,0)
C.dRr=new D.wC("Jobs","\ud83d\udcbc","Find work and get hired",A.av,1)
C.dRx=new D.wC("NGMY Store","\ud83d\udecd\ufe0f","African food and traditions",A.fB,2)
C.dRy=new D.wC("Kiswahili","\ud83d\udde3\ufe0f","Learn Swahili and English",A.bW,3)
C.dRv=new D.wC("Doc Scanner","\ud83d\udcc4","Scan, save and share",A.ck,4)
C.dRn=new D.wC("Invoices","\ud83e\uddfe","Professional invoices",A.bG,5)
C.dRk=new D.wC("Calendar","\ud83d\udcc5","This month, today lit up",A.aA,-2)
C.il=w([C.dRs,C.dRm,C.dRr,C.dRx,C.dRy,C.dRv,C.dRn,C.dRk],B.as("N<wC>"))
C.Vz=new B.y(2,3)
C.VA=new B.y(3,4)
C.cxQ=w([A.kV,A.Df],B.as("N<Z>"))
C.cBv=w([A.aD,A.cv,F.mV],x.O)
C.akO=new B.u(1,0.24705882352941178,0.22745098039215686,0.2,A.q)
C.duA=w(["A Registry ID card for every member","Birthdays and children remembered","Votes and receipts everyone can see"],x.s)
C.dPt=new D.i4(A.f8,"Registry ID","Active")
C.dPh=new D.i4(A.HY,"Birthdays","On")
C.dPK=new D.i4(A.oG,"Community vote","Open")
C.dHL=w([C.dPt,C.dPh,C.dPK],x.X)
C.Ur=new D.apO(1,"card")
C.dPY=new D.t_(null,"NGMY Civic Registry",A.mi,A.de,A.aI,"Your family.","Counted. Helped.","Enroll your whole family in the community registry.",C.duA,"Civic Registry",6,"#","Family members enrolled",0,C.dHL,C.Ur,"REGISTRY ID","One card for your whole community life.","NGMY Hub tab, then Civic Registry")
C.dlI=w(["Find jobs near you","Book house repairs and workers","Advisors help with applications"],x.s)
C.dPW=new D.i4(W.QU,"Warehouse helper","Apply")
C.dPD=new D.i4(A.Qw,"House repair","Book")
C.dPJ=new D.i4(A.zA,"House worker","Hire")
C.cWN=w([C.dPW,C.dPD,C.dPJ],x.X)
C.tE=new D.apO(2,"badge")
C.dQ9=new D.t_(A.asW,"NGMY Jobs and Help",A.pO,A.jV,A.aW,"Need work?","Get hired.","Jobs, house repairs and house workers, all in one Help Center.",C.dlI,"Help Center",24,"#","Jobs near you",0,C.cWN,C.tE,"HIRED","From the search to the first paycheck.","NGMY Hub tab, then Help Center")
C.dko=w(["African food and traditions","Open your own store","Support Congolese and African sellers"],x.s)
C.bV4=new B.Z(983309,"MaterialIcons",!1)
C.dPv=new D.i4(C.bV4,"Fufu flour 2 kg","$12")
C.bUq=new B.Z(63590,"MaterialIcons",!1)
C.dPk=new D.i4(C.bUq,"Congolese coffee","$18")
C.dPu=new D.i4(A.ari,"Wax print fabric","$15")
C.dta=w([C.dPv,C.dPk,C.dPu],x.X)
C.dPZ=new D.t_(A.QL,"NGMY Store",A.k2,A.jV,A.cR,"Shop our community.","Sell yours too.","Buy and sell inside NGMY. Approved members can open a store.",C.dko,"NGMY Store",45,"$#.00","Your cart",0,C.dta,C.tE,"OPEN NOW","Every order supports our community.","NGMY Hub tab, then NGMY Store")
C.asT=new B.Z(983989,"MaterialIcons",!1)
C.dcx=w(["Short daily lessons","A picture for every word","Swahili and English both ways"],x.s)
C.dPo=new D.i4(C.asT,"Jambo","Hello")
C.dPp=new D.i4(A.hA,"Asante","Thank you")
C.dPm=new D.i4(A.x6,"Familia","Family")
C.drn=w([C.dPo,C.dPp,C.dPm],x.X)
C.dQ1=new D.t_(C.asT,"Kiswahili School",A.oI,A.rO,A.m7,"Habari!","Learn Swahili.","Learn Swahili and English, one short lesson at a time.",C.dcx,"Kiswahili School",12,"# days","Your learning streak",0,C.drn,C.tE,"KARIBU","Karibu means welcome.","Creator Hub tab, then Kiswahili School")
C.cOD=w(["Sharp scans from your camera","Saved as a PDF","Share it anywhere"],x.s)
C.dPV=new D.i4(A.tn,"Lease.pdf","2 pages")
C.dPN=new D.i4(A.hn,"Receipt.pdf","1 page")
C.dPS=new D.i4(A.mi,"ID copy.pdf","Shared")
C.dhz=w([C.dPV,C.dPN,C.dPS],x.X)
C.dPX=new D.t_(R.Im,"Document Scanner",A.a3O,A.air,A.hg,"Paper in.","PDF out.","Scan, save and share your papers in seconds.",C.cOD,"Document Scanner",3,"# pages","Scanned today",0,C.dhz,C.tE,"PDF","Every paper, safe on your phone.","NGMY Hub tab, then Document Scanner")
C.dxA=w(["Your logo and business details","Totals worked out for you","Send it as a PDF"],x.s)
C.dPz=new D.i4(A.Dl,"Kitchen repair","$850")
C.dPO=new D.i4(A.Ib,"Materials","$320")
C.dPi=new D.i4(A.Dp,"Delivery","$80")
C.cqi=w([C.dPz,C.dPO,C.dPi],x.X)
C.dQ4=new D.t_(A.kx,"NGMY Invoices",A.hn,A.kj,A.cb,"Look professional.","Get paid faster.","Make clean invoices and receipts in minutes.",C.dxA,"Invoice 1042",1250,"$#.00","Total due",0,C.cqi,C.tE,"PAID","Paid. Stamped. Done.","Tool Hub tab, then Business Essentials")
C.dlR=w(["Grandparents to grandchildren","A photo on every branch","Share it with the family"],x.s)
C.bTO=new B.Z(63229,"MaterialIcons",!1)
C.dPs=new D.i4(C.bTO,"Grandparents","4")
C.bUP=new B.Z(983134,"MaterialIcons",!1)
C.dPn=new D.i4(C.bUP,"Parents","6")
C.dPB=new D.i4(A.Qf,"Children","8")
C.dGB=w([C.dPs,C.dPn,C.dPB],x.X)
C.dQ5=new D.t_(F.at_,"NGMY Family Tree",A.Q5,A.mP,A.N9,"Every branch.","Every story.","Grow your family tree and write your family book.",C.dlR,"Family Tree",18,"#","Family members",0,C.dGB,C.tE,"FAMILY","Family is everything.","Profile tab, then Worksheets, then Family Tree")
C.dut=w(["Kept safe on the server","A receipt for every payment","Rewards in one place"],x.s)
C.dPH=new D.i4(A.j4,"Crown reward","+$1.00")
C.dPM=new D.i4(A.kV,"House Care","-$25.00")
C.dPI=new D.i4(A.QG,"Gift received","+$20.00")
C.dDj=w([C.dPH,C.dPM,C.dPI],x.X)
C.a8j=new D.apO(0,"coin")
C.dQ_=new D.t_(null,"NGMY Wallet",A.lI,A.wr,A.eM,"One balance.","Everywhere.","Your NGMY balance is the same on every phone you use.",C.dut,"NGMY Wallet",1250.75,"$#","Balance",2,C.dDj,C.a8j,"$","Your money, always in sync.","Your balance shows on Home and all across NGMY")
C.dBf=w(["Quick arcade games","Play offline, counted later","Every win has a receipt"],x.s)
C.dPT=new D.i4(A.tm,"Lucky Dice","Play")
C.dPj=new D.i4(I.arv,"Puzzle Rush","Play")
C.dPq=new D.i4(A.mZ,"Top score","2,400")
C.dzW=w([C.dPT,C.dPj,C.dPq],x.X)
C.dQ2=new D.t_(null,"NGMY Game Center",A.ra,A.m6,A.bd,"Play.","Win coins.","Arcade games in the Vault Channel, with your own game receipts.",C.dBf,"Vault Arcade",2400,"#","High score",0,C.dzW,C.a8j,"WIN","Game on, any time.","Home tab, then Vault Channel")
C.d_M=w(["Parts that really work","An AI Inventor to help you","See how electricity flows"],x.s)
C.bT8=new B.Z(62894,"MaterialIcons",!1)
C.dPy=new D.i4(C.bT8,"Battery","9 V")
C.dPG=new D.i4(C.oH,"Switch","On")
C.dPL=new D.i4(L.kW,"Bulb","Lit")
C.dEt=w([C.dPy,C.dPG,C.dPL],x.X)
C.dQ0=new D.t_(L.kW,"NGMY Electronics Lab",K.v1,A.yI,A.b1,"Build it.","Watch it light up.","Wire real circuits: batteries, switches, bulbs, TVs and more.",C.d_M,"Electronics Lab",9,"# V","Battery",0,C.dEt,C.tE,"IT WORKS","Learn by building.","Home tab, then Core Protocol, then Electronics Lab")
C.deR=w(["Chat like with a real person","Help with jobs and benefits","Answers in Swahili too"],x.s)
C.dPA=new D.i4(A.I_,"How do I apply?","Answered")
C.dPQ=new D.i4(A.tn,"Check my letter","Done")
C.dPx=new D.i4(A.oI,"Jibu kwa Kiswahili","Sawa")
C.dbc=w([C.dPA,C.dPQ,C.dPx],x.X)
C.dQ8=new D.t_(A.v4,"NGMY Advisors",A.zO,A.qr,A.cR,"Questions?","Ask an advisor.","Friendly AI advisors for jobs, applications and everyday life.",C.deR,"NGMY Advisors",24,"# / 7","Always here",0,C.dbc,C.tE,"ASK ME","Help is one message away.","Advisors tab")
C.dEL=w(["Walk through every room","Wire lights and outlets","Learn a trade step by step"],x.s)
C.dPU=new D.i4(F.arG,"Frame","Done")
C.dPF=new D.i4(K.v1,"Wiring","Done")
C.dPl=new D.i4(K.a4e,"Plumbing","Now")
C.dH6=w([C.dPU,C.dPF,C.dPl],x.X)
C.dQ3=new D.t_(A.kV,"NGMY Construction Lab",A.r2,A.jw,A.av,"Frame. Wire.","Finish a house.","Real 3D wiring, plumbing and a whole house to build.",C.dEL,"Construction Lab",86,"#%","House finished",0,C.dH6,C.tE,"BUILT","Learn the trade, room by room.","Home tab, then Core Protocol, then Construction Lab")
C.dow=w(["Record and edit audio","Make videos with titles","QR codes and Doc Share"],x.s)
C.dPr=new D.i4(A.nO,"Recorder Studio","Open")
C.dPP=new D.i4(A.QD,"Video Studio","Open")
C.dPw=new D.i4(A.jE,"QR Generator","Open")
C.d3D=w([C.dPr,C.dPP,C.dPw],x.X)
C.dQ6=new D.t_(A.fO,"NGMY Creator Hub",A.e7,A.ic,A.cb,"Record. Film.","Create.","Recorder, Video Studio, QR codes and more in one place.",C.dow,"Creator Hub",8,"#","Studios ready for you",0,C.d3D,C.tE,"ACTION","Your ideas, made real.","Creator Hub tab")
C.dxb=w(["Many designs to choose from","Your logo and your colours","Share by QR or as a picture"],x.s)
C.dPR=new D.i4(A.lJ,"Design","Midnight")
C.bUZ=new B.Z(983243,"MaterialIcons",!1)
C.dPC=new D.i4(C.bUZ,"QR code","On")
C.dPE=new D.i4(A.Iq,"Shared","12 times")
C.dxC=w([C.dPR,C.dPC,C.dPE],x.X)
C.dQ7=new D.t_(null,"NGMY Business Cards",A.a3L,A.cW,A.fe,"First impressions","that last.","Design a card people remember and share it with a QR code.",C.dxb,"Business Card",250,"#","Card scans",0,C.dxC,C.Ur,"YOUR NAME","Hand it over. Be remembered.","Tool Hub tab, then Business Card Creator")
C.SW=w([C.dPY,C.dQ9,C.dPZ,C.dQ1,C.dPX,C.dQ4,C.dQ5,C.dQ_,C.dQ2,C.dQ0,C.dQ8,C.dQ3,C.dQ6,C.dQ7],B.as("N<t_>"))
C.d6F=w([A.br,A.bN,A.cv],x.O)
C.bmm=new B.u(1,0.5411764705882353,0.3333333333333333,0.13725490196078433,A.q)
C.dbN=w([C.ai1,C.alJ,C.bmm],x.O)
C.fhW=new B.aY(-0.3,0.32,0.2)
C.ffk=new B.aY(-0.08,0.17,0.22)
C.ffl=new B.aY(0.14,0.14,0.2)
C.fh8=new B.aY(0.34,0.3,0.2)
C.fjF=new B.aY(0,0.32,0.26)
C.fgQ=new B.aY(-0.42,0.46,0.15)
C.fjA=new B.aY(0.42,0.46,0.15)
C.fid=new B.aY(0,0.07,0.15)
C.aDi=w([C.fhW,C.ffk,C.ffl,C.fh8,C.fjF,C.fgQ,C.fjA,C.fid],B.as("N<+(F,F,F)>"))
C.dnY=w([A.c,A.fD,A.aI],x.O)
C.dpB=w([11,9,10,8,0,12,13,2],B.as("N<G>"))
C.eud=new D.ym("NGMY Tree Story","A family grows, one branch at a time")
C.euc=new D.ym("NGMY Store","Open the doors to something new")
C.eue=new D.ym("NGMY Construction Lab","Build, wire and finish a real house")
C.eu7=new D.ym("NGMY Electronics Lab","Build circuits that really light up")
C.eua=new D.ym("NGMY Advisors","Say hi to a friendly advisor")
C.eu8=new D.ym("Spark Adventure","Follow Sparky round a circuit board")
C.euf=new D.ym("NGMY Game Center","Play games and win coins")
C.eu9=new D.ym("NGMY Business Cards","Make a card people remember")
C.eu6=new D.ym("NGMY Civic Registry","Your family, counted and helped")
C.eub=new D.ym("NGMY Creator Hub","Record, film and create")
C.Tq=w([C.eud,C.euc,C.eue,C.eu7,C.eua,C.eu8,C.euf,C.eu9,C.eu6,C.eub],B.as("N<ym>"))
C.drP=w([A.de,A.cu,A.Gv],x.O)
C.dvx=w(["For you","Apps","Library"],x.s)
C.aEm=w([-16,16],x.n)
C.TL=w([-22,22],x.n)
C.a7a=w([-24,24],x.n)
C.a7c=w([-5,5],x.n)
C.bcI=new B.ad(0,A.I,A.ba,A.e_,14)
C.dBT=w([C.bcI],x.V)
C.dFc=w(["M","T","W","T","F","S","S"],x.s)
C.aKJ=new B.d_([1,7,2,0,3,1,4,2,6,3,7,6,8,4,9,5],B.as("d_<G,G>"))
C.bnM=new B.u(1,0.054901960784313725,0.16470588235294117,0.22745098039215686,A.q)
C.byP=new B.u(1,0.027450980392156862,0.08235294117647059,0.12941176470588237,A.q)
C.dfR=w([C.bnM,C.byP,C.Zo],x.O)
C.eNB=new B.c_(A.FH,1.1,A.x,null,0,C.dfR,A.vl,null)
C.buf=new B.u(1,0.9607843137254902,0.7725490196078432,0.25882352941176473,A.q)
C.dcT=w([N.Oc,C.buf,C.alT],x.O)
C.eNG=new B.c_(A.Yr,0.5,A.x,null,0,C.dcT,A.lN,null)
C.aTv=new B.y("SONY",A.bN)
C.eVD=new B.y(3,E.GO)
C.eWV=new B.y(0.45,0.05)
C.eXS=new B.y(-0.35,-0.05)
C.eZ_=new B.y(2,A.bA)
C.aTx=new B.y("B&O",C.akO)
C.f2F=new B.y("SAMSUNG",A.cI)
C.f4b=new B.y(0,A.jw)
C.aTH=new B.y("LG",A.e1)
C.f7p=new B.y(1,A.w)
C.f7N=new B.y(-1.6,0.9)
C.f9r=new B.y(1.6,0.9)
C.fbN=new B.y(1.6,-0.9)
C.fdC=new B.y(-1.25,-0.62)
C.fep=new B.y(-1.6,-0.9)
C.fmz=new B.aX([1.25,-0.62,-1,0])
C.fmM=new B.aX([-1.25,-0.62,0,1])
C.fmU=new B.aX([1.25,0.62,0,-1])
C.foG=new B.aX([-1.25,0.62,1,0])
C.c4A=new B.ae(A.eH,11,A.af,null,null,null)
C.fRt=new B.I(!0,A.aQ,null,null,null,null,9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hdD=new B.D("Search",null,C.fRt,null,null,null,null,null,null,null,null,null)
C.cTw=w([C.c4A,A.p2,C.hdD],x.p)
C.fsd=new B.c1(A.aK,A.e,A.j,A.m,null,A.p,null,0,C.cTw,null)
C.fzi=new B.iq(3,5,5,1.35,null)
C.fZ6=new B.D("Buttons hidden. Double-tap to show them again.",null,null,null,null,null,null,null,null,null,null,null)
C.aWx=new B.b3(C.fZ6,null,null,null,null,null,null,null,A.iq,null,null,null,null,A.ow,!1,null,null,null,A.t,null)
C.bxF=new B.u(1,0.9450980392156862,0.9098039215686274,0.8470588235294118,A.q)
C.fGF=new B.I(!0,C.bxF,null,"serif",null,null,15,A.jA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aXG=new B.I(!0,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aYd=new B.I(!0,A.aQ,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fOE=new B.I(!0,A.af,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fPg=new B.I(!0,A.aQ,null,null,null,null,9.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.act=new B.I(!0,A.af,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aYP=new B.I(!0,A.af,null,null,null,null,10,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fTD=new B.I(!0,A.c,null,null,null,null,8.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fU2=new B.I(!0,A.c,null,null,null,null,14.5,A.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVb=new B.I(!0,A.af,null,null,null,null,8.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVw=new B.I(!0,C.ahA,null,null,null,null,8.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fLY=new B.I(!0,A.aF,null,null,null,null,9.5,A.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fXL=new B.D("NGMY Apps",null,C.fLY,null,null,null,null,null,null,null,null,null)
C.fIi=new B.I(!0,C.wv,null,null,null,null,8,A.a7,null,3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h0_=new B.D("BANG & OLUFSEN",null,C.fIi,null,null,null,null,null,null,null,null,null)
C.fOl=new B.I(!0,A.w,null,null,null,null,9,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h0r=new B.D("Open",null,C.fOl,null,null,null,null,null,null,null,null,null)
C.h3K=new B.D("Home",null,C.aYP,null,null,null,null,null,null,null,null,null)
C.h4O=new B.D("SAMSUNG",null,A.aYp,null,null,null,null,null,null,null,null,null)
C.haC=new B.D("LG",null,A.Bd,null,null,null,null,null,null,null,null,null)
C.fVU=new B.I(!0,A.aF,null,null,null,null,10,A.u,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.heD=new B.D("WHERE TO FIND IT",null,C.fVU,null,null,null,null,null,null,null,null,null)
C.hgA=new B.D("tv",null,A.u2,null,null,null,null,null,null,null,null,null)
C.hhS=new B.D("Watch again",null,A.cm,null,null,null,null,null,null,null,null,null)
C.fLT=new B.I(!0,C.wv,null,null,null,null,8.5,null,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hiK=new B.D("OPEN",null,C.fLT,null,null,null,null,null,null,null,null,null)
C.hIz=new B.b8("tv-maker-name",x.W)
C.hIE=new B.b8("ad-info-ok",x.W)
C.hIN=new B.b8("tv-maker-apple",x.W)
C.hJg=new B.b8("ad-info-sheet",x.W)
C.hJH=new B.b8("ad-info-find",x.W)
C.hJW=new B.b8("tv-info",x.W)
C.hK2=new B.b8("tv-learn-more",x.W)
C.hKc=new B.b8("tv-frame",x.W)
C.hKh=new B.b8("tv-picture",x.W)
C.hKi=new B.b8("tv-fullscreen",x.W)
C.hKr=new B.b8("ad-info-replay",x.W)
C.M1=new D.cG3(0,"triangles")})();(function staticFields(){$.aRe=B.S(B.as("aF"),B.as("buL"))
$.Si=B.a([],B.as("N<aaH>"))
$.hhK=!1
$.hkj=!1
$.aho=B.S(B.as("aF"),B.as("j0"))})()};
(a=>{a["jNx7i5fFn/mPS+V8LwES2pZJixc="]=a.current})($__dart_deferred_initializers__);