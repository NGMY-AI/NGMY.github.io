((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,E,C={
iY(a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6=y.b,a7=B.a([b5,b7,b6,b8],a6)
if(!C.iAz(a7,B.a([0,0,a8.gc2(0)-1,a8.gb4(0)-1],a6)))return a8
b5=a7[0]
b7=a7[1]
b6=a7[2]
b8=a7[3]
x=b6-b5
w=b8-b7
v=A.h.bb(b4/2)
a6=x===0
if(a6&&w===0){if(b4===1)B.jm(a8,b5,b7,b1,a5,b0,!1,b2,b3)
else B.lb(a8,!1,b0,b1,b2,b3,v,b5,b7)
return a8}if(a6){if(w<0)for(a6=b5-v,u=b4<=1,t=b8;t<=b7;++t)if(u)B.jm(a8,b5,t,b1,a5,b0,!1,b2,b3)
else for(s=0;s<b4;++s)B.jm(a8,a6+s,t,b1,a5,b0,!1,b2,b3)
else for(a6=b5-v,u=b4<=1,t=b7;t<=b8;++t)if(u)B.jm(a8,b5,t,b1,a5,b0,!1,b2,b3)
else for(s=0;s<b4;++s)B.jm(a8,a6+s,t,b1,a5,b0,!1,b2,b3)
return a8}else if(w===0){if(x<0)for(a6=b7-v,u=b4<=1,r=b6;r<=b5;++r)if(u)B.jm(a8,r,b7,b1,a5,b0,!1,b2,b3)
else for(s=0;s<b4;++s)B.jm(a8,r,a6+s,b1,a5,b0,!1,b2,b3)
else for(a6=b7-v,u=b4<=1,r=b5;r<=b6;++r)if(u)B.jm(a8,r,b7,b1,a5,b0,!1,b2,b3)
else for(s=0;s<b4;++s)B.jm(a8,r,a6+s,b1,a5,b0,!1,b2,b3)
return a8}q=new C.fUs()
if(!a9){p=Math.abs(x)
o=Math.abs(w)
if(o<=p){n=Math.cos(Math.atan2(o,p))
m=n!==0?A.h.ed(b4,n):1
if(m===0)m=1
a6=2*o
l=a6-p
k=2*(o-p)
if(b5>b6){j=b5
t=b8
r=b6
i=-1}else{j=b6
t=b7
r=b5
i=1}u=m/2
h=A.h.L(t-u)
for(g=h+m,f=h;f<g;++f)B.jm(a8,r,f,b1,a5,b0,!1,b2,b3)
if(w*i>0)while(r<j){++r
if(l<0)l+=a6
else{++t
l+=k}h=A.h.L(t-u)
for(g=h+m,f=h;f<g;++f)B.jm(a8,r,f,b1,a5,b0,!1,b2,b3)}else while(r<j){++r
if(l<0)l+=a6
else{--t
l+=k}h=A.h.L(t-u)
for(g=h+m,f=h;f<g;++f)B.jm(a8,r,f,b1,a5,b0,!1,b2,b3)}}else{e=Math.sin(Math.atan2(o,p))
m=e!==0?A.h.ed(b4,e):1
if(m===0)m=1
a6=2*p
l=a6-o
k=2*(p-o)
if(b7>b8){d=b7
t=b8
r=b6
a0=-1}else{d=b8
t=b7
r=b5
a0=1}u=m/2
h=A.h.L(r-u)
for(g=h+m,f=h;f<g;++f)B.jm(a8,f,t,b1,a5,b0,!1,b2,b3)
if(x*a0>0)while(t<d){++t
if(l<0)l+=a6
else{++r
l+=k}h=A.h.L(r-u)
for(g=h+m,f=h;f<g;++f)B.jm(a8,f,t,b1,a5,b0,!1,b2,b3)}else while(t<d){++t
if(l<0)l+=a6
else{--r
l+=k}h=A.h.L(r-u)
for(g=h+m,f=h;f<g;++f)B.jm(a8,f,t,b1,a5,b0,!1,b2,b3)}}return a8}if(b4===1)return C.iqs(a8,b0,b1,b5,b6,b7,b8)
a6=Math.abs(w)
u=Math.abs(x)
a1=a6<u?Math.cos(Math.atan2(w,x)):Math.sin(Math.atan2(w,x))
m=a1!==0?A.h.L(Math.abs(b4/a1)):1
if(m===0)m=1
if(u>a6){if(x<0){x=b5-b6
w=b7-b8
b7=b8
a2=b6
b6=b5
b5=a2}a3=A.n.ed(w*65536,x)
for(r=b5,t=b7,a4=0;r<=b6;++r){h=t-A.n.ao(m,2)
for(a6=h+m,f=h;f<a6;){B.jm(a8,r,f,b1,(A.n.aH(a4,8)&255)/255,b0,!1,b2,b3);++f
B.jm(a8,r,f,b1,(A.h.aH(q.$1(a4),8)&255)/255,b0,!1,b2,b3)}a4+=a3
if(a4>=65536){a4-=65536;++t}else if(a4<0){a4+=65536;--t}}}else{if(w<0){x=b5-b6
w=b7-b8
b5=b6
a2=b8
b8=b7
b7=a2}a3=A.n.ed(x*65536,w)
for(t=b7,r=b5,a4=0;t<=b8;++t){h=r-A.n.ao(m,2)
for(a6=h+m,f=h;f<a6;){B.jm(a8,f,t,b1,(A.n.aH(a4,8)&255)/255,A.d5,!1,b2,b3);++f
B.jm(a8,f,t,b1,(A.h.aH(q.$1(a4),8)&255)/255,A.d5,!1,b2,b3)}a4+=a3
if(a4>=65536){a4-=65536;++r}else if(a4<0){a4+=65536;--r}}}return a8},
iqs(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=Math.abs(j-i)>Math.abs(h-g)
if(k){x=j
j=h
h=x
x=i
i=g
g=x}if(g>h){x=j
j=i
i=x
x=h
h=g
g=x}w=h-g
v=w===1?1:(j-i)/w
u=g+0.5
t=A.h.bb(u)
s=i+v*(t-g)
r=1-(u-A.h.bb(u))
q=A.h.bb(s)
u=q+1
if(k){B.jm(d,q,t,f,(1-(s-A.h.bb(s)))*r,e,!1,l,A.cQ)
B.jm(d,u,t,f,(s-A.h.bb(s))*r,e,!1,l,A.cQ)}else{B.jm(d,t,q,f,(1-(s-A.h.bb(s)))*r,e,!1,l,A.cQ)
B.jm(d,t,u,f,(s-A.h.bb(s))*r,e,!1,l,A.cQ)}p=s+v
u=h+0.5
o=A.h.bb(u)
s=j+v*(o-h)
r=u-A.h.bb(u)
n=A.h.bb(s)
u=n+1
if(k){B.jm(d,n,o,f,(1-(s-A.h.bb(s)))*r,e,!1,l,A.cQ)
B.jm(d,u,o,f,(s-A.h.bb(s))*r,e,!1,l,A.cQ)
for(m=t+1,u=o-1;m<=u;++m){B.jm(d,A.h.bb(p),m,f,1-(p-A.h.bb(p)),e,!1,l,A.cQ)
B.jm(d,A.h.bb(p)+1,m,f,p-A.h.bb(p),e,!1,l,A.cQ)
p+=v}}else{B.jm(d,o,n,f,(1-(s-A.h.bb(s)))*r,e,!1,l,A.cQ)
B.jm(d,o,u,f,(s-A.h.bb(s))*r,e,!1,l,A.cQ)
for(m=t+1,u=o-1;m<=u;++m){B.jm(d,m,A.h.bb(p),f,1-(p-A.h.bb(p)),e,!1,l,A.cQ)
B.jm(d,m,A.h.bb(p)+1,f,p-A.h.bb(p),e,!1,l,A.cQ)
p+=v}}return d},
fUs:function fUs(){},
b8H:function b8H(d,e){this.a=d
this.b=e},
cvz:function cvz(d,e){var _=this
_.a=null
_.b=d
_.c=0
_.d=e
_.e=$
_.f=0
_.r=!1
_.w=null},
iAz(d,e){var x,w,v,u,t=d[0],s=d[1],r=d[2],q=d[3],p=e[0],o=e[1],n=e[2],m=e[3],l=new C.fTw(p,n,o,m),k=l.$2(t,s),j=l.$2(r,q)
while(x=!1,!0)if((k|j)>>>0===0){x=!0
break}else if((k&j)>>>0!==0)break
else{w=k!==0?k:j
if((w&8)!==0){v=t+A.n.ed((r-t)*(m-s),q-s)
u=m}else if((w&4)!==0){v=t+A.n.ed((r-t)*(o-s),q-s)
u=o}else if((w&2)!==0){u=s+A.n.ed((q-s)*(n-t),r-t)
v=n}else if((w&1)!==0){u=s+A.n.ed((q-s)*(p-t),r-t)
v=p}else{v=null
u=null}if(w===k){v.toString
u.toString
k=l.$2(v,u)
s=u
t=v}else{v.toString
u.toString
j=l.$2(v,u)
q=u
r=v}}d[0]=t
d[1]=s
d[2]=r
d[3]=q
return x},
fTw:function fTw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fU:function fU(d,e){this.a=d
this.b=e},
BM(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a1.gbq(0)
if(d===0)return a0
x=a2.length
if(x===0)return a0
if(x===1){d=a2[0]
return B.jm(a0,A.h.L(d.a),A.h.L(d.b),a1,e,A.d5,!1,e,A.cQ)}if(x===2){d=a2[0]
w=A.h.L(d.a)
d=A.h.L(d.b)
v=a2[1]
return C.iY(a0,!1,A.d5,a1,e,A.cQ,1,w,A.h.L(v.a),d,A.h.L(v.b))}for(u=0,t=0,s=0,r=0,q=!0,p=0;p<x;++p){o=a2[p]
d=o.a
w=o.b
if(q){u=A.h.L(d)
t=A.h.L(w)
r=t
s=u
q=!1}else{d=A.h.L(d)
u=Math.min(u,d)
w=A.h.L(w)
t=Math.min(t,w)
s=Math.max(s,d)
r=Math.max(r,w)}}u=Math.max(u,0)
t=Math.max(t,0)
s=Math.min(s,a0.gc2(0)-1)
r=Math.min(r,a0.gb4(0)-1)
for(n=t+0.5,m=u+0.5,l=t;l<=r;++l,++n)for(k=m,j=u;j<=s;++j,++k){for(i=0,h=0;h<x;){g=a2[h];++h
f=a2[h%x]
d=g.b
if(!(d<=n&&f.b>n))w=f.b<=n&&d>n
else w=!0
if(w){w=g.a
if(k<w+(n-d)/(f.b-d)*(f.a-w))++i}}if((i&1)===1)B.jm(a0,j,l,a1,e,A.d5,!1,e,A.cQ)}return a0},
bHW(d){return new C.cvz(D.eRi,6).cY2(d,!1)},
avc(d,e){var x=0,w=B.j(y.g),v,u,t
var $async$avc=B.e(function(f,g){if(f===1)return B.f(g,w)
for(;;)switch(x){case 0:x=3
return B.b(B.b6C(d,e),$async$avc)
case 3:u=g
x=4
return B.b(B.b6F(d,e),$async$avc)
case 4:t=g
if(u==null){v=t
x=1
break}if(t==null){v=u
x=1
break}v=u.cb(t)?u:t
x=1
break
case 1:return B.h(v,w)}})
return B.i($async$avc,w)}},D
J=c[1]
B=c[0]
A=c[2]
E=c[59]
C=a.updateHolder(c[36],C)
D=c[111]
C.b8H.prototype={
a9(){return"PngFilter."+this.b}}
C.cvz.prototype={
oh(d){var x,w,v,u,t,s,r,q,p=this,o=8192,n=d.a
n=n==null?null:n.gvO()
if(!(n===!0&&d.gdX()!==A.km))n=d.gom()<8&&!d.gvM()&&d.grI()>1
else n=!0
if(n)d=d.qp(A.bZ)
if(p.w==null){n=B.yJ(!0,o)
p.w=n
n.mA(B.a([137,80,78,71,13,10,26,10],y.b))
x=B.yJ(!0,o)
x.ir(d.gc2(0))
x.ir(d.gb4(0))
x.bM(d.gom())
if(d.gvM())n=3
else if(d.grI()===1)n=0
else if(d.grI()===2)n=4
else n=d.grI()===3?2:6
x.bM(n)
x.bM(0)
x.bM(0)
x.bM(0)
n=p.w
n.toString
p.xs(n,"IHDR",J.eE(A.aI.gaS(x.c),0,x.a))
n=d.c
if(n!=null){x=B.yJ(!0,o)
x.mA(new B.d1(n.a))
x.bM(0)
x.bM(0)
x.mA(n.cTa())
n=p.w
n.toString
p.xs(n,"iCCP",J.eE(A.aI.gaS(x.c),0,x.a))}if(d.gvM()){n=p.a
if(n!=null){n=n.a
n===$&&B.d()
p.bgD(n)}else{n=d.a
n=n==null?null:n.gfi()
n.toString
p.bgD(n)}}if(p.r){x=B.yJ(!0,o)
n=p.e
n===$&&B.d()
x.ir(n)
x.ir(p.c)
n=p.w
n.toString
p.xs(n,"acTL",J.eE(A.aI.gaS(x.c),0,x.a))}}w=d.gvM()?1:d.grI()
v=d.gdX()===A.km?2:1
n=d.gc2(0)
u=d.gb4(0)
t=d.gb4(0)
s=new Uint8Array(n*u*w*v+t)
p.cuq(0,d,s)
r=A.ZR.a7s(s,p.d)
n=d.d
if(n!=null)for(n=new B.i_(n,n.r,n.e);n.A();){u=n.d
t=d.d.h(0,u)
t.toString
x=new B.b7Q(!0,new Uint8Array(8192))
x.mA(A.AD.aN(u))
x.bM(0)
x.mA(A.AD.aN(t))
u=p.w
u.toString
p.xs(u,"tEXt",J.eE(A.aI.gaS(x.c),0,x.a))}if(p.r){x=B.yJ(!0,o)
x.ir(p.f)
x.ir(d.gc2(0))
x.ir(d.gb4(0))
x.ir(0)
x.ir(0)
x.lN(d.y)
x.lN(1000)
x.bM(1)
x.bM(0)
n=p.w
n.toString
p.xs(n,"fcTL",J.eE(A.aI.gaS(x.c),0,x.a));++p.f}if(p.f<=1){n=p.w
n.toString
p.xs(n,"IDAT",r)}else{q=B.yJ(!0,o)
q.ir(p.f)
q.mA(r)
n=p.w
n.toString
p.xs(n,"fdAT",J.eE(A.aI.gaS(q.c),0,q.a));++p.f}},
cYS(d){var x,w=this,v=w.w
if(v==null)return null
w.xs(v,"IEND",B.a([],y.b))
w.f=0
v=w.w
x=J.eE(A.aI.gaS(v.c),0,v.a)
w.w=null
return x},
cY2(d,e){var x,w,v,u,t,s=this,r=d.gkQ().length
if(r<=1){s.e=1
s.r=!1
s.oh(d)}else{r=d.gkQ().length
s.e=r
s.r=r>1
s.c=d.r
if(d.gvM()){x=s.a=E.hEs(d,256,10)
for(r=d.gkQ(),w=r.length,v=0;v<r.length;r.length===w||(0,B.I)(r),++v){u=r[v]
if(u!==d){x.b1g(u)
x.aYB()
x.b0I()
x.aVS()}}}for(r=d.gkQ(),w=r.length,v=0;v<r.length;r.length===w||(0,B.I)(r),++v){u=r[v]
t=s.a
if(t!=null)s.oh(t.btl(u))
else s.oh(u)}}r=s.cYS(0)
r.toString
return r},
bgD(d){var x,w,v,u=this
if(d.gdX()===A.bZ&&d.b===3&&d.a===256){x=u.w
x.toString
u.xs(x,"PLTE",J.eE(d.gaS(d),0,null))}else{x=d.a
w=B.yJ(!0,x*3)
for(v=0;v<x;++v){w.bM(A.h.L(d.oL(v)))
w.bM(A.h.L(d.oK(v)))
w.bM(A.h.L(d.oJ(v)))}x=u.w
x.toString
u.xs(x,"PLTE",J.eE(A.aI.gaS(w.c),0,w.a))}if(d.b===4){x=d.a
w=B.yJ(!0,x)
for(v=0;v<x;++v)w.bM(A.h.L(d.qV(v)))
x=u.w
x.toString
u.xs(x,"tRNS",J.eE(A.aI.gaS(w.c),0,w.a))}},
xs(d,e,f){d.ir(f.length)
d.mA(new B.d1(e))
d.mA(f)
d.ir(B.HT(f,B.HT(new B.d1(e),0)))},
cuq(d,e,f){var x,w,v=this,u=e.gvM()?D.eRh:v.b,t=e.gaS(0),s=e.a.gug(),r=e.gvM()?1:e.grI(),q=A.n.aH(r*e.gom()+7,3),p=e.gom()+7>>>3,o=u.a,n=J.dw(t),m=0,l=0,k=null,j=0
for(;;){x=e.a
x=x==null?null:x.b
if(!(j<(x==null?0:x)))break
w=n.a6k(t,l,s)
l+=s
switch(o){case 1:m=v.bXC(w,p,q,f,m)
break
case 2:m=v.bXD(w,k,p,f,m)
break
case 3:m=v.bXx(w,k,p,q,f,m)
break
case 4:m=v.bXA(w,k,p,q,f,m)
break
default:m=v.bXz(w,p,f,m)
break}++j
k=w}},
b7Z(d,e,f,g,h){var x,w,v;--d
for(x=g.$flags|0;d>=0;h=w){w=h+1
v=e[f+d]
x&2&&B.ak(g)
g[h]=v;--d}return h},
bXz(d,e,f,g){var x,w,v=g+1
f.$flags&2&&B.ak(f)
f[g]=0
x=d.length
if(e===1)for(g=v,w=0;w<x;++w,g=v){v=g+1
f[g]=d[w]}else for(g=v,w=0;w<x;w+=e)g=this.b7Z(e,d,w,f,g)
return g},
bXC(d,e,f,g,h){var x,w,v,u,t,s,r=h+1
g.$flags&2&&B.ak(g)
g[h]=1
for(h=r,x=0;x<f;x+=e)h=this.b7Z(e,d,x,g,h)
w=d.length
for(v=e-1,x=f;x<w;x+=e)for(u=v,t=0;t<e;++t,--u,h=r){r=h+1
s=x+u
g[h]=d[s]-d[s-f]&255}return h},
bXD(d,e,f,g,h){var x,w,v,u,t,s,r,q=h+1
g.$flags&2&&B.ak(g)
g[h]=2
x=d.length
for(w=f-1,v=e!=null,h=q,u=0;u<x;u+=f)for(t=w,s=0;s<f;++s,--t,h=q){r=v?e[u+t]:0
q=h+1
g[h]=d[u+t]-r&255}return h},
bXx(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o=i+1
h.$flags&2&&B.ak(h)
h[i]=3
x=d.length
for(w=f-1,v=e==null,i=o,u=0;u<x;u+=f)for(t=w,s=0;s<f;++s,--t,i=o){r=u+t
q=r<g?0:d[r-g]
p=v?0:e[r]
o=i+1
h[i]=d[r]-(q+p>>>1)}return i},
cpU(d,e,f){var x=d+e-f,w=x>d?x-d:d-x,v=x>e?x-e:e-x,u=x>f?x-f:f-x
if(w<=v&&w<=u)return d
else if(v<=u)return e
return f},
bXA(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o,n,m=i+1
h.$flags&2&&B.ak(h)
h[i]=4
x=d.length
for(w=f-1,v=e==null,i=m,u=0;u<x;u+=f)for(t=w,s=0;s<f;++s,--t,i=m){r=u+t
q=r<g
p=q?0:d[r-g]
o=v?0:e[r]
n=q||v?0:e[r-g]
m=i+1
h[i]=d[r]-this.cpU(p,o,n)&255}return i}}
C.fU.prototype={
aK(d,e){return new C.fU(this.a*e,this.b*e)},
a6(d,e){return new C.fU(this.a+e.a,this.b+e.b)},
B(d,e){if(e==null)return!1
return e instanceof C.fU&&this.a===e.a&&this.b===e.b},
ga_(d){return A.h.ga_(this.a)^A.h.ga_(this.b)}}
var z=a.updateTypes([])
C.fUs.prototype={
$1(d){return(~d>>>0)+65536&65535},
$S:68}
C.fTw.prototype={
$2(d,e){var x,w=this
if(d<w.a)x=1
else x=d>w.b?2:0
if(e<w.c)x|=4
else if(e>w.d)x|=8
return x},
$S:66};(function inheritance(){var x=a.inherit
x(C.fUs,B.ht)
x(C.b8H,B.lp)
x(C.cvz,B.aYU)
x(C.fTw,B.j2)
x(C.fU,B.aG)})()
var y={b:B.as("N<G>"),g:B.as("W?")};(function constants(){D.alj=new B.u(0.5333333333333333,0,0,0,A.q)
D.a5Y=new B.ae(A.rs,null,A.aE,null,null,null)
D.eRh=new C.b8H(0,"none")
D.eRi=new C.b8H(4,"paeth")})()};
(a=>{a["aKs+7KVb5aNxxUTbhk6X9KZa7O0="]=a.current})($__dart_deferred_initializers__);