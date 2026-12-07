((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,P,Q,E,H,R,I,S,G,K,D={
hIP(){return new D.av2(null)},
eME(d){var w=J.a0(d),v=D.dF(w.h(d,"reading")).h(0,"action"),u=J.k(v==null?"":v)
if(B.a.X(u,"ENTER UP"))return 0
if(B.a.X(u,"ENTER DOWN"))return 1
if(!J.z(w.h(d,"open"),!0))return 4
return 2+(100-D.c5(D.dF(w.h(d,"reading")).h(0,"score")))/1000},
hTg(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=A.a([],x.n)
for(w=d.length,v=x.N,u=x.z,t=x.f,s=0;s<d.length;d.length===w||(0,A.I)(d),++s){r=d[s]
q=J.a0(r)
if(A.v(q.h(r,"asset"))!==e)continue
p=q.h(r,"created_at")
o=A.bf(A.v(p==null?"":p))
n=q.h(r,"price")
if(!(typeof n=="number")){p=A.cA(A.v(n==null?"":n))
n=p==null?0:p}if(o==null||n<=0)continue
m=J.z(q.h(r,"decision"),"would buy")
q=q.h(r,"details")
l=(t.b(q)?A.a1(q,v,u):A.S(v,u)).h(0,"pnl")
if(!(typeof l=="number")){q=A.cA(A.v(l==null?"":l))
l=q==null?0:q}q=m?"In "+D.ei(n,!0,!1):"Out "+D.ei(l,!0,!0)
if(m)p=f
else p=l>0?C.cI:C.d7
k.push(new D.Rs(o,q,p))}if(g!=null&&A.v(g.h(0,"symbol"))===e){w=g.h(0,"entryAt")
o=A.bf(A.v(w==null?"":w))
if(g.h(0,"spot")!=null)n=D.c5(g.h(0,"spot"))
else n=t.b(g.h(0,"option"))?0:D.c5(g.h(0,"entryPrice"))
if(o!=null&&n>0&&!B.d.aR(k,new D.fQN(o,f)))k.push(new D.Rs(o,"In "+D.ei(n,!0,!1),f))}return k},
fHN(d){var w
switch(d){case"SPY":w=C.hZx
break
case"QQQ":w=C.hZC
break
case"AAPL":w=C.hZG
break
case"MSFT":w=C.hZB
break
case"NVDA":w=C.hZs
break
case"TSLA":w=C.hZA
break
case"AMZN":w=C.hZJ
break
case"BTC/USD":w=C.hZy
break
case"ETH/USD":w=C.hZu
break
case"SOL/USD":w=C.hZE
break
default:w=new D.ze(d,d.length===0?"?":d[0],B.b4)
break}return w},
bFH(d,e){var w,v,u=null,t=d.split("/")
if(t.length===2&&C.a9k.am(0,t[0])&&C.a9k.am(0,t[1])){t=d.split("/")
w=new D.fCt(e)
return new A.a4(e*1.25,e,new A.am(B.a0,u,B.ac,B.t,A.a([A.ao(u,w.$1(t[0]),u,u,0,u,0,u),A.ao(0,w.$1(t[1]),u,u,u,0,u,u)],x.p),u),u)}v=D.fHN(d)
w=v.b
return A.q(B.z,A.c(w,u,u,u,u,u,u,A.l(u,u,B.c,u,u,u,u,u,u,u,u,w.length>1?e*0.32:e*0.52,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.f,u,u,new A.p(v.c,u,u,u,u,u,B.a6),u,e,u,u,u,u,u,e)},
fI5(d){var w,v=x.g.a(d.h(0,"markets"))
if(v==null)v=B.bK
v=J.cL(v,x.f)
v=A.cv(v,new D.fI6(),v.$ti.k("L.E"),x.P)
w=A.B(v,A.a3(v).k("L.E"))
return w},
dF(d){var w=x.N,v=x.z
return x.f.b(d)?A.a1(d,w,v):A.S(w,v)},
c5(d){var w
if(typeof d=="number")w=d
else{w=A.cA(A.v(d==null?"":d))
if(w==null)w=0}return w},
bH8(d){var w=x.g.a(D.dF(J.t(d,"chart")).h(0,"points"))
if(w==null)w=B.bK
w=J.cL(w,x.f)
w=A.cv(w,new D.fMp(),w.$ti.k("L.E"),x.P)
w=A.B(w,A.a3(w).k("L.E"))
return w},
ei(d,e,f){var w,v=A.og(B.h.a2(Math.abs(d),2),A.ag("\\B(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new D.fJc(),null)
if(d<0)w="-"
else w=f&&d>0?"+":""
return w+(e?"$":"")+v},
M6(d){var w=B.n.F(A.d_(d),12)===0?12:B.n.F(A.d_(d),12),v=B.a.b0(B.n.v(A.fA(d)),2,"0"),u=A.d_(d)<12?"AM":"PM"
return""+w+":"+v+" "+u},
SZ(d){var w=d.aa(),v=new D.fQH(),u=v.$3(A.bD(w),3,2).bN(252e8),t=v.$3(A.bD(w),11,1).bN(216e8),s=w.bN(0-A.dy(0,!w.d_(u)&&w.d_(t)?4:5,0,0,0,0).a)
return A.c3(A.bD(s),A.bM(s),A.bY(s),A.d_(s),A.fA(s),0,0,0)},
aSf(d){var w,v,u,t=d==null,s=A.v(t?"":d).split("-")
if(s.length!==3)return A.v(t?"":d)
w=A.c9(s[1],null)
t=B.i8[B.n.D((w==null?1:w)-1,0,11)]
v=s[2]
u=A.c9(v,null)
return t+" "+A.v(u==null?v:u)+", "+s[0]},
htO(d){var w,v=A.bf(A.v(d==null?"":d))
if(v==null)return""
w=D.SZ(v)
return B.i8[A.bM(w)-1]+" "+A.bY(w)+" at "+D.M6(w)+" ET"},
hvK(d){var w,v,u=d.split(", ")
if(u.length>=4){w=u[1]
v=u[3]
return w+", "+A.aD(v," ET","")}return d},
hOl(d){return d.length===0?d:d[0].toUpperCase()+B.a.aW(d,1)},
iyM(d){var w=B.a.c6(d,"(")
return B.a.i(w>0?B.a.av(d,0,w):d)},
hHr(d){return new D.Pd(d,null)},
hMM(d){var w
switch(d){case"AGAINST_TREND":w="against trend"
break
case"CHASED":w="chased"
break
case"CHOP":w="chop"
break
case"NOISE_STOP":w="noise stop"
break
case"NO_FOLLOW_THROUGH":w="no follow-through"
break
case"WIDE_SPREAD":w="wide spread"
break
default:w=d.toLowerCase()
break}return w},
hR6(){var w=D.SZ(new A.W(Date.now(),0,!1).aa()),v=B.n.F(A.fA(w),5)
return"at "+D.M6(A.c3(A.bD(w),A.bM(w),A.bY(w),A.d_(w),A.fA(w),0,0,0).bN(A.dy(0,0,0,0,5-v,0).a))+" ET"},
ip6(d){if(B.a.X(d,"ENTER UP"))return C.cI
if(B.a.X(d,"ENTER DOWN"))return C.d7
if(B.a.q(d,"SKIP")||B.a.q(d,"TOO LATE"))return C.d7
if(B.a.X(d,"MARKET CLOSED"))return B.bQ
return E.i3},
hSc(a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="mom1h",a4=J.a0(b0),a5=D.dF(a4.h(b0,"reading")),a6=D.dF(a5.h(0,"timing")),a7=D.bH8(b0),a8=a4.h(b0,"asset")
if(a8==null)a8=a4.h(b0,"symbol")
w=J.k(a8==null?"":a8)
a8=a5.h(0,"action")
v=J.k(a8==null?"WAITING FOR DATA":a8)
u=D.ip6(v)
t=B.h.D(D.c5(a5.h(0,"score")),0,100)
a8=x.g.a(a5.h(0,"notes"))
if(a8==null)a8=B.bK
a8=J.b8(a8,new D.fNk(),x.N)
s=A.B(a8,a8.$ti.k("aj.E"))
r=D.c5(a4.h(b0,"changePct"))
a8=a9.a
q=a8?B.c.j(0.92):C.ie
p=A.o(20)
o=B.a.X(v,"ENTER")
if(o)n=u.j(0.6)
else n=a8?B.c:C.ni
n=A.K(n,B.r,o?1.6:1)
m=x.V
l=A.a([new A.ac(0,B.G,a9.gIV(),B.hI,14)],m)
k=D.bFH(w,28)
o=A.c(w,a2,a2,a2,a2,a2,a2,A.l(a2,a2,a8?C.cl:B.c,a2,a2,a2,a2,a2,a2,a2,a2,14,a2,a2,B.C,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
j=a4.h(b0,"name")
j=J.k(j==null?"":j)
i=x.p
j=A.a([k,B.ar,A.E(A.w(A.a([o,A.c(j,a2,a2,a2,a2,a2,a2,A.l(a2,a2,a8?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.B,a2,B.e,B.i,0,B.p),1)],i)
if(a7.length>2)B.d.u(j,A.a([new A.a4(58,26,A.b5(a2,a2,a2,new D.byh(a7,r>=0?C.cI:C.d7,a2),B.az),a2),B.ar],i))
o=D.hS5(b0)
o=A.c(o,a2,a2,a2,a2,a2,a2,A.l(a2,a2,a8?C.cl:B.c,a2,a2,a2,a2,a2,a2,a2,a2,14,a2,a2,B.C,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
k=r>=0
h=k?"+":""
g=B.h.a2(r,2)
f=J.z(a4.h(b0,"kind"),"forex")?"30m":"4h"
j.push(A.w(A.a([o,A.c(h+g+"% \xb7 "+f,a2,a2,a2,a2,a2,a2,A.l(a2,a2,k?C.cI:C.d7,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.O,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.ds,a2,B.e,B.i,0,B.p))
o=A.a([A.A(j,B.l,a2,B.e,B.i,0,a2,a2)],i)
k=x.f
if(k.b(a4.h(b0,"v2")))B.d.u(o,A.a([B.af,D.iAp(a9,b0)],i))
else{j=A.a([],i)
if(k.b(a5.h(0,"entry"))){k=D.dF(a5.h(0,"entry"))
e=J.z(k.h(0,"dir"),"up")
d=e?C.cI:C.d7
a0=Math.max(1,B.h.S(D.c5(k.h(0,"candleMin"))))
h=A.o(18)
g=A.ap(d,B.v,0.25)
g.toString
g=A.a([d,g],x.O)
m=A.a([new A.ac(0,B.G,d.j(0.35),B.cC,16)],m)
f=B.c.j(0.22)
f=A.q(a2,A.V(e?B.p7:B.qb,B.c,a2,a2,a2,34),B.f,a2,a2,new A.p(f,a2,a2,a2,a2,a2,B.a6),a2,52,a2,a2,a2,a2,a2,52)
a1=A.c(e?"ENTER UP":"ENTER DOWN",a2,a2,a2,a2,a2,a2,C.h_G,a2,a2,a2)
B.d.u(j,A.a([B.af,A.q(a2,A.w(A.a([f,B.aj,a1,A.c(e?"BUY / CALL":"SELL / PUT",a2,a2,a2,a2,a2,a2,C.fSa,a2,a2,a2),B.T,new D.aDL(a0,a2),B.T,A.A(A.a([A.w(A.a([A.c(B.h.a2(D.c5(k.h(0,"durationMin")),0)+" min",a2,a2,a2,a2,a2,a2,B.js,a2,a2,a2),A.c("Trade for",a2,a2,a2,a2,a2,a2,L.adE,a2,a2,a2)],i),B.l,a2,B.e,B.i,0,B.p),A.q(a2,a2,B.f,B.jY,a2,a2,a2,30,a2,B.ro,a2,a2,a2,1),A.w(A.a([A.c(A.v(k.h(0,"worked"))+" of "+A.v(k.h(0,"of")),a2,a2,a2,a2,a2,a2,B.js,a2,a2,a2),A.c("Worked lately",a2,a2,a2,a2,a2,a2,L.adE,a2,a2,a2)],i),B.l,a2,B.e,B.i,0,B.p)],i),B.l,a2,B.ba,B.i,0,a2,a2)],i),B.l,a2,B.e,B.i,0,B.p),B.f,a2,a2,new A.p(a2,a2,a2,h,m,new A.a7(B.aY,B.b2,B.w,g,a2,a2),B.m),a2,a2,a2,a2,B.a2z,a2,a2,1/0)],i))}j.push(B.T)
m=u.j(0.15)
k=A.o(999)
k=A.a([A.q(a2,A.c(v,a2,a2,a2,a2,a2,a2,A.l(a2,a2,u,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2),B.f,a2,a2,new A.p(m,a2,a2,k,a2,a2,B.m),a2,a2,a2,a2,B.p3,a2,a2,a2),B.aW],i)
if(a5.h(0,"rsi")!=null){m=B.h.a2(D.c5(a5.h(0,"rsi")),0)
k.push(A.c("RSI "+m,a2,a2,a2,a2,a2,a2,A.l(a2,a2,a8?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.O,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}if(a5.h(0,a3)!=null){m=D.c5(a5.h(0,a3))>=0?"+":""
h=B.h.a2(D.c5(a5.h(0,a3)),2)
B.d.u(k,A.a([B.ar,A.c("1h "+m+h+"%",a2,a2,a2,a2,a2,a2,A.l(a2,a2,D.c5(a5.h(0,a3))>=0?C.cI:C.d7,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.O,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i))}j.push(A.A(k,B.l,a2,B.e,B.i,0,a2,a2))
j.push(B.T)
j.push(A.cg(new D.fNl(t,a9)))
j.push(B.at)
m=A.c("Sellers",a2,a2,a2,a2,a2,a2,A.l(a2,a2,a8?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,10,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
k=B.h.a2(t,0)
k=A.c("Strength "+k+"/100",a2,a2,a2,a2,a2,a2,A.l(a2,a2,a8?C.cl:B.c,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.C,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
j.push(A.A(A.a([m,B.aW,k,B.aW,A.c("Buyers",a2,a2,a2,a2,a2,a2,A.l(a2,a2,a8?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,10,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.l,a2,B.e,B.i,0,a2,a2))
j.push(B.N)
m=J.z(a4.h(b0,"open"),!0)?A.cD(s,1,a2,A.T(s).c):s
m=J.Er(m,b1?2:99)
k=m.$ti
m=new A.bP(m,m.gI(0),k.k("bP<aj.E>"))
k=k.k("aj.E")
while(m.A()){h=m.d
if(h==null)h=k.a(h)
g=A.V(B.nr,u,a2,a2,a2,4.5)
f=a8?C.cl:B.c
j.push(new A.C(B.kP,new A.c_(B.aJ,B.e,B.i,B.B,a2,B.p,a2,0,A.a([new A.C(B.hr,g,a2),H.wn,new A.bu(1,B.b9,A.c(h,a2,a2,a2,a2,a2,a2,new A.H(!0,f,a2,a2,a2,a2,12.3,a2,a2,a2,a2,a2,1.35,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2)],i),a2),a2))}if(J.z(a4.h(b0,"open"),!0))B.d.u(j,A.a([B.T,D.iry(a9,a5,a6)],i))
B.d.u(o,j)}if(b2!=null)o.push(new A.bK(B.a9,a2,a2,A.hC(C.c_l,A.c("Ask the tutor about "+w,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),b2,a2),a2))
return A.q(a2,A.w(o,B.B,a2,B.e,B.i,0,B.p),B.f,a2,a2,new A.p(q,a2,n,p,l,a2,B.m),a2,a2,a2,B.d2,B.bD,a2,a2,a2)},
iAp(a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="activeSignal",a2=null,a3="explain",a4=J.a0(b0),a5=D.dF(a4.h(b0,"v2")),a6=x.f,a7=a6.b(a4.h(b0,a1))?D.dF(a4.h(b0,a1)):a2,a8=J.z(a4.h(b0,"open"),!0)
a4=a5.h(0,"lean")
w=A.v(a4==null?"none":a4)
a4=a7==null
v=!1
if(a4)if(a8){u=w==="up"||w==="down"
v=u}u=!a4
if(u)t=A.v(a7.h(0,"direction"))
else if(v){s=w==="up"?"BUY":"SELL"
t=s}else t="WAIT"
if(u)r="STRONG "+t
else r=v?"WEAK "+t:"WAIT"
s=t==="BUY"
if(s)q=C.cI
else q=t==="SELL"?C.d7:B.bQ
p=a4?a2:a7.h(0,"checks")
if(p==null)p=a5.h(0,"checks")
x.g.a(p)
a6=J.cL(p==null?B.bK:p,a6)
a6=A.cv(a6,new D.fRd(),a6.$ti.k("L.E"),x.P)
o=A.B(a6,A.a3(a6).k("L.E"))
n=u?5:B.h.L(D.c5(a5.h(0,"passed")))
a6=a4?a2:a7.h(0,"grade_at")
m=A.bf(A.v(a6==null?"":a6))
a4=a4?a2:a7.h(0,"created_at")
l=A.bf(A.v(a4==null?"":a4))
if(!a8)k="This market is closed right now, so the answer is WAIT. No signals while it is closed."
else if(u){a4=a7.h(0,a3)
a4=A.v(a4==null?"":a4)
k=a4}else{if(J.z(a5.h(0,"strong"),!0))a4="All 5 confirmations agree right now, but a signal is only given at the 30-minute checks (at most 5 a day). Until then it is not a signal: do not enter."
else if(v){a4=s?"BUY: the trends point up":"SELL: the trends point down"
a6=a5.h(0,a3)
a4="WEAK "+a4+", but only "+n+" of the 5 confirmations agree. Do NOT enter a weak signal. "+A.v(a6==null?"":a6)}else{a4=a5.h(0,a3)
a4=A.v(a4==null?"WAIT.":a4)}k=a4}a4=q.j(0.08)
a6=A.o(16)
p=A.K(q.j(0.45),B.r,1)
j=A.c(r,a2,a2,a2,a2,a2,a2,A.l(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,22,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2)
i=q.j(0.16)
h=A.o(999)
g=u?"5 of 5":""+n+" of 5"
h=A.q(a2,A.c(g,a2,a2,a2,a2,a2,a2,A.l(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.u,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),B.f,a2,a2,new A.p(i,a2,a2,h,a2,a2,B.m),a2,a2,a2,a2,B.f9,a2,a2,a2)
if(u){i=a7.h(0,"et_time")
i=B.d.gal(A.v(i==null?"":i).split(", "))}else i=""
g=a9.a
f=x.p
i=A.a([A.A(A.a([j,B.aa,h,A.E(A.c(i,a2,1,B.a2,a2,a2,a2,A.l(a2,a2,g?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.O,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),B.dL,a2,a2),1)],f),B.l,a2,B.e,B.i,0,a2,a2)],f)
if(v)B.d.u(i,A.a([B.at,A.c("WEAK SIGNAL \xb7 DO NOT ENTER",a2,a2,a2,a2,a2,a2,A.l(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,11.5,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2)],f))
if(u&&l!=null&&m!=null)B.d.u(i,A.a([B.T,new D.aLT(l,m,s,a2)],f))
i.push(B.at)
i.push(C.hcS)
if(u&&m!=null){u=D.M6(D.SZ(m.aa()))
s=s?"higher":"lower"
i.push(A.c("Graded at "+u+" ET, 30 minutes after it was given: WIN if the price finished "+s+".",a2,a2,a2,a2,a2,a2,A.l(a2,a2,g?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,a2,a2,1.3,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}i.push(B.N)
i.push(A.c(k,a2,a2,a2,a2,a2,a2,A.l(a2,a2,g?C.cl:B.c,a2,a2,a2,a2,a2,a2,a2,a2,12.3,a2,a2,a2,a2,1.35,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
i.push(B.N)
for(u=o.length,e=0;e<o.length;o.length===u||(0,A.I)(o),++e){d=o[e]
s=J.a0(d)
j=J.z(s.h(d,"ok"),!0)?B.e4:B.IC
j=A.V(j,J.z(s.h(d,"ok"),!0)?C.cI:C.d7,a2,a2,a2,15)
h=J.z(s.h(d,"ok"),!0)?"Yes":"No"
s=s.h(d,"text")
s=A.v(s==null?"":s)
a0=g?C.cl:B.c
i.push(new A.C(B.kP,new A.c_(B.aJ,B.e,B.i,B.B,a2,B.p,a2,0,A.a([j,B.b5,new A.bu(1,B.b9,A.c(h+" \u2014 "+s,a2,a2,a2,a2,a2,a2,new A.H(!0,a0,a2,a2,a2,a2,11.8,a2,a2,a2,a2,a2,1.3,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2)],f),a2),a2))}return A.q(a2,A.w(i,B.B,a2,B.e,B.i,0,B.p),B.f,a2,a2,new A.p(a4,a2,p,a6,a2,a2,B.m),a2,a2,a2,a2,B.bg,a2,a2,1/0)},
fll(d){var w=d.a,v=w<0?0:B.n.ao(w,1e6)
return""+B.n.ao(v,60)+":"+B.a.b0(B.n.v(B.n.F(v,60)),2,"0")},
iry(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="dir",d="typicalMin",a0="entry",a1=a5.h(0,"decision"),a2=J.k(a1==null?"NO_DIRECTION":a1),a3=J.z(a5.h(0,e),"up")
a1=x.g.a(a5.h(0,"notes"))
if(a1==null)a1=B.bK
a1=J.b8(a1,new D.fDk(),x.N)
w=A.B(a1,a1.$ti.k("aj.E"))
A:{if("ENTER"===a2){a1=a3?C.cI:C.d7
break A}if("SKIP_WEAK"===a2||"WAIT_LATE"===a2){a1=C.d7
break A}a1=E.i3
break A}v=a6.h(0,d)!=null&&a6.h(0,e)!=null&&!J.z(a6.h(0,e),"none")&&a2!=="NO_DIRECTION"&&a2!=="CLOSED"
u=D.c5(a6.h(0,"of"))
t=D.c5(a6.h(0,"worked"))
s=u>0
r=s?t/u:0
q=J.z(a6.h(0,e),"up")?"up":"down"
p=a4.a
o=p?C.r9:C.ra
n=A.o(16)
m=A.K(a1.j(0.55),B.r,1.5)
l=A.V(B.mJ,p?C.cl:B.c,f,f,f,16)
k=x.p
l=A.A(A.a([l,B.b5,A.c("DECISION AND DURATION",f,f,f,f,f,f,A.l(f,f,p?C.cl:B.c,f,f,f,f,f,f,f,f,11.5,f,f,B.u,f,f,!0,f,1,f,f,f,f,f,f),f,f,f)],k),B.l,f,B.e,B.i,0,f,f)
j=a1.j(0.14)
i=A.o(10)
h=a5.h(0,"action")
h=A.a([A.c(J.k(h==null?"":h),f,f,f,f,f,f,A.l(f,f,a1,f,f,f,f,f,f,f,f,13,f,f,B.u,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],k)
if(w.length!==0){g=B.d.gH(w)
B.d.u(h,A.a([B.cR,A.c(g,f,f,f,f,f,f,A.l(f,f,p?C.cl:B.c,f,f,f,f,f,f,f,f,12.3,f,f,f,f,1.35,!0,f,f,f,f,f,f,f,f),f,f,f)],k))}l=A.a([l,B.N,A.q(f,A.w(h,B.B,f,B.e,B.i,0,B.p),B.f,f,f,new A.p(j,f,f,i,f,f,B.m),f,f,f,f,B.iT,f,f,1/0)],k)
if(a2==="ENTER"&&x.f.b(a5.h(0,a0)))B.d.u(l,A.a([B.N,A.A(A.a([A.E(D.hP5(a4,"Trade for",B.h.a2(D.c5(D.dF(a5.h(0,a0)).h(0,"durationMin")),0)+" min",a1),1),A.E(D.hP5(a4,"Enter at","next "+B.h.a2(D.c5(D.dF(a5.h(0,a0)).h(0,"candleMin")),0)+"-min candle",f),1)],k),B.l,f,B.e,B.i,0,f,f)],k))
if(v){a1=A.c("What this is based on",f,f,f,f,f,f,A.l(f,f,p?C.bT:C.bU,f,f,f,f,f,f,f,f,10.5,f,f,B.C,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
j=D.htS(a4,B.fV,"This "+q+" move started "+B.h.a2(D.c5(a6.h(0,"ageMin")),0)+" min ago.",f)
i=q==="up"?"Up":"Down"
k=A.a([B.T,a1,B.at,j,D.htS(a4,B.atR,i+" moves on this market usually end after about "+B.h.a2(D.c5(a6.h(0,d)),0)+" min.",f)],k)
if(s){a1=B.h.a2(u,0)
s=B.h.a2(t,0)
j=B.h.S(r*100)
i=r>=0.5
h=i?"Reliable enough.":"Under half: unreliable."
i=i?C.cI:C.d7
k.push(D.htS(a4,B.qd,"Of the last "+a1+" "+q+" moves here, "+s+" really went "+q+" ("+j+"%). "+h,i))}B.d.u(l,k)}l.push(B.at)
l.push(A.c("Estimates from this market's recent moves, not promises.",f,f,f,f,f,f,A.l(f,f,p?C.bT:C.bU,f,f,f,f,f,f,f,f,10.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
return A.q(f,A.w(l,B.B,f,B.e,B.i,0,B.p),B.f,f,f,new A.p(o,f,m,n,f,f,B.m),f,f,f,f,B.bg,f,f,1/0)},
htS(d,e,f,g){var w,v=null,u=g==null
if(u)w=d.a?C.bT:C.bU
else w=g
w=A.V(e,w,v,v,v,14)
if(u)u=d.a?C.cl:B.c
else u=g
return new A.C(B.HX,A.A(A.a([w,B.b5,A.E(A.c(f,v,v,v,v,v,v,A.l(v,v,u,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),1)],x.p),B.B,v,B.e,B.i,0,v,v),v)},
hP5(d,e,f,g){var w=null,v=d.a,u=A.c(e,w,w,w,w,w,w,A.l(w,w,v?C.bT:C.bU,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(g==null)v=v?C.cl:B.c
else v=g
return A.w(A.a([u,A.c(f,w,w,w,w,w,w,A.l(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.B,w,B.e,B.i,0,B.p)},
hS5(d){var w=J.a0(d),v=D.c5(w.h(d,"price"))
if(!J.z(w.h(d,"kind"),"forex"))return D.ei(v,!0,!1)
return B.h.a2(v,v>=100?3:5)},
hqu(d,e){return new D.Yi(d,e,null)},
hNi(){var w=Math.max(0,$.aNq-1)
$.aNq=w
if(w===0){B.d.a7($.DU)
$.aia=!1
$.hta=""
$.fu7=$.fu7+1}},
eNK(d){var w
x.g.a(d)
w=d==null?B.bK:d
w=J.cL(w,x.f)
w=A.cv(w,new D.eNL(),w.$ti.k("L.E"),x.P)
w=A.B(w,A.a3(w).k("L.E"))
return w},
hMN(d){var w=J.t(d,"kind")
switch(J.k(w==null?"":w)){case"forex":w="Forex"
break
case"crypto":w="Crypto"
break
default:w="Stocks"
break}return w},
av2:function av2(d){this.a=d},
aIH:function aIH(d,e){var _=this
_.d=null
_.e=d
_.f=!0
_.r=!1
_.w=!0
_.y=_.x=!1
_.z=48
_.Q=null
_.as=e
_.at=!1
_.ax=!0
_.c=_.a=_.ch=_.ay=null},
eMR:function eMR(d){this.a=d},
eMS:function eMS(d){this.a=d},
eM7:function eM7(d,e){this.a=d
this.b=e},
eMo:function eMo(d,e){this.a=d
this.b=e},
eM9:function eM9(d,e){this.a=d
this.b=e},
eMn:function eMn(d,e){this.a=d
this.b=e},
eMq:function eMq(d,e){this.a=d
this.b=e},
eMr:function eMr(d,e){this.a=d
this.b=e},
eM6:function eM6(){},
eM8:function eM8(d,e,f){this.a=d
this.b=e
this.c=f},
eMz:function eMz(){},
eMx:function eMx(d){this.a=d},
eMy:function eMy(d){this.a=d},
eMA:function eMA(d,e){this.a=d
this.b=e},
eMB:function eMB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eMg:function eMg(d){this.a=d},
eMt:function eMt(d){this.a=d},
eMu:function eMu(d,e){this.a=d
this.b=e},
eMv:function eMv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eMs:function eMs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eMw:function eMw(){},
eMQ:function eMQ(d){this.a=d},
eML:function eML(d){this.a=d},
eMM:function eMM(d){this.a=d},
eLV:function eLV(d){this.a=d},
eLW:function eLW(d){this.a=d},
eLX:function eLX(d){this.a=d},
eLY:function eLY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eLT:function eLT(d){this.a=d},
eLU:function eLU(d,e){this.a=d
this.b=e},
eLZ:function eLZ(d){this.a=d},
eM_:function eM_(d){this.a=d},
eMH:function eMH(){},
eMI:function eMI(){},
eMJ:function eMJ(){},
eMK:function eMK(){},
eMD:function eMD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eMC:function eMC(d){this.a=d},
eMG:function eMG(d,e){this.a=d
this.b=e},
eMF:function eMF(d){this.a=d},
eMb:function eMb(){},
eMc:function eMc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eMd:function eMd(d){this.a=d},
eMf:function eMf(){},
eMe:function eMe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eMa:function eMa(d,e){this.a=d
this.b=e},
eM2:function eM2(d,e){this.a=d
this.b=e},
eM1:function eM1(d,e){this.a=d
this.b=e},
eM3:function eM3(d){this.a=d},
eM0:function eM0(d){this.a=d},
eM4:function eM4(){},
eLR:function eLR(d){this.a=d},
eLS:function eLS(){},
eMi:function eMi(){},
eMj:function eMj(){},
eMk:function eMk(){},
eMh:function eMh(){},
eMl:function eMl(d,e,f){this.a=d
this.b=e
this.c=f},
eMm:function eMm(d){this.a=d},
eMp:function eMp(d,e){this.a=d
this.b=e},
eM5:function eM5(d,e){this.a=d
this.b=e},
eLQ:function eLQ(d){this.a=d},
eMO:function eMO(){},
eMP:function eMP(d){this.a=d},
eMN:function eMN(d){this.a=d},
eLP:function eLP(d){this.a=d},
eLO:function eLO(d){this.a=d},
Rs:function Rs(d,e,f){this.a=d
this.c=e
this.d=f},
fQN:function fQN(d,e){this.a=d
this.b=e},
a0c:function a0c(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bgb:function bgb(){this.c=this.a=this.d=null},
cZV:function cZV(d,e){this.a=d
this.b=e},
d_3:function d_3(d){this.a=d},
d_1:function d_1(d,e){this.a=d
this.b=e},
d__:function d__(d,e){this.a=d
this.b=e},
d_0:function d_0(d,e){this.a=d
this.b=e},
cZZ:function cZZ(d){this.a=d},
cZY:function cZY(d){this.a=d},
d_2:function d_2(d){this.a=d},
cZX:function cZX(d){this.a=d},
cZW:function cZW(d){this.a=d},
bgc:function bgc(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.a=l},
d_4:function d_4(d){this.a=d},
d_6:function d_6(d,e){this.a=d
this.b=e},
d_5:function d_5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
byh:function byh(d,e,f){this.b=d
this.c=e
this.a=f},
fny:function fny(){},
ze:function ze(d,e,f){this.a=d
this.b=e
this.c=f},
fCt:function fCt(d){this.a=d},
fI6:function fI6(){},
RY:function RY(d){this.a=d},
fMp:function fMp(){},
fJc:function fJc(){},
fQH:function fQH(){},
Pd:function Pd(d,e){this.c=d
this.a=e},
aHC:function aHC(d){var _=this
_.d=null
_.e=d
_.f=!0
_.r=!1
_.x=_.w=null
_.Q=_.z=_.y=!1
_.c=_.a=_.as=null},
ecr:function ecr(d){this.a=d},
ebU:function ebU(d,e){this.a=d
this.b=e},
ebT:function ebT(){},
ec8:function ec8(d,e,f){this.a=d
this.b=e
this.c=f},
ec7:function ec7(){},
ece:function ece(d,e){this.a=d
this.b=e},
ecf:function ecf(d,e,f){this.a=d
this.b=e
this.c=f},
ecp:function ecp(d){this.a=d},
ecq:function ecq(d){this.a=d},
ebN:function ebN(d,e){this.a=d
this.b=e},
ec5:function ec5(){},
ec6:function ec6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ebR:function ebR(d){this.a=d},
ebS:function ebS(){},
ebO:function ebO(){},
ebP:function ebP(d){this.a=d},
ebQ:function ebQ(d,e){this.a=d
this.b=e},
ec_:function ec_(){},
ecc:function ecc(d){this.a=d},
ecd:function ecd(d){this.a=d},
eca:function eca(){},
ecb:function ecb(d){this.a=d},
ebX:function ebX(){},
ebZ:function ebZ(){},
ebY:function ebY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ebW:function ebW(d,e){this.a=d
this.b=e},
ebV:function ebV(d,e){this.a=d
this.b=e},
ebL:function ebL(){},
ebM:function ebM(){},
ecg:function ecg(d){this.a=d},
ec2:function ec2(){},
ec3:function ec3(d,e,f){this.a=d
this.b=e
this.c=f},
ec4:function ec4(d){this.a=d},
ec1:function ec1(d){this.a=d},
ec0:function ec0(d){this.a=d},
ecn:function ecn(){},
eco:function eco(d){this.a=d},
ecm:function ecm(d){this.a=d},
ecl:function ecl(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
eci:function eci(){},
eck:function eck(){},
ecj:function ecj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ech:function ech(d){this.a=d},
ebK:function ebK(d){this.a=d},
ebJ:function ebJ(d){this.a=d},
ec9:function ec9(){},
aCp:function aCp(d,e,f){this.c=d
this.d=e
this.a=f},
bgT:function bgT(){this.c=this.a=this.d=null},
dcV:function dcV(d){this.a=d},
dcU:function dcU(){},
fNk:function fNk(){},
fNl:function fNl(d,e){this.a=d
this.b=e},
fRd:function fRd(){},
aLT:function aLT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bxD:function bxD(){this.c=this.a=this.d=null},
flo:function flo(d){this.a=d},
fln:function fln(){},
flm:function flm(){},
aDL:function aDL(d,e){this.c=d
this.a=e},
bjL:function bjL(){this.c=this.a=this.d=null},
dlT:function dlT(d){this.a=d},
dlS:function dlS(){},
fDk:function fDk(){},
cJ:function cJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uH:function uH(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Yi:function Yi(d,e,f){this.c=d
this.d=e
this.a=f},
a0i:function a0i(d,e){this.a=d
this.b=e},
aII:function aII(d,e,f,g,h,i,j,k,l){var _=this
_.d=$
_.w=_.r=_.f=_.e=null
_.x=d
_.Q=_.z=_.y=!1
_.as=null
_.at=e
_.ax=f
_.ay=g
_.ch=""
_.CW=!1
_.cx="All"
_.cy=h
_.db=i
_.dx=j
_.dy=""
_.fr=!1
_.by$=k
_.ab$=l
_.c=_.a=null},
eN1:function eN1(){},
eNQ:function eNQ(d){this.a=d},
eNP:function eNP(){},
eNR:function eNR(d){this.a=d},
eNS:function eNS(d){this.a=d},
eNO:function eNO(d,e){this.a=d
this.b=e},
eNT:function eNT(d){this.a=d},
eNL:function eNL(){},
eNm:function eNm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eNv:function eNv(d){this.a=d},
eN4:function eN4(d){this.a=d},
eN5:function eN5(d,e){this.a=d
this.b=e},
eN6:function eN6(d){this.a=d},
eN7:function eN7(d){this.a=d},
eN3:function eN3(d,e){this.a=d
this.b=e},
eN2:function eN2(d,e){this.a=d
this.b=e},
eNu:function eNu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eNt:function eNt(){},
eNI:function eNI(){},
eNJ:function eNJ(){},
eNa:function eNa(d){this.a=d},
eNb:function eNb(){},
eNc:function eNc(){},
eMY:function eMY(d,e){this.a=d
this.b=e},
eMZ:function eMZ(){},
eN_:function eN_(){},
eN0:function eN0(){},
eNw:function eNw(d){this.a=d},
eNM:function eNM(d){this.a=d},
eNN:function eNN(d,e){this.a=d
this.b=e},
eN9:function eN9(d){this.a=d},
eN8:function eN8(d,e){this.a=d
this.b=e},
eNs:function eNs(d,e){this.a=d
this.b=e},
eNo:function eNo(d,e){this.a=d
this.b=e},
eNp:function eNp(d,e){this.a=d
this.b=e},
eNn:function eNn(d,e,f){this.a=d
this.b=e
this.c=f},
eNq:function eNq(d,e){this.a=d
this.b=e},
eNr:function eNr(d){this.a=d},
eNd:function eNd(d,e,f){this.a=d
this.b=e
this.c=f},
eNl:function eNl(d){this.a=d},
eNe:function eNe(){},
eNf:function eNf(){},
eNg:function eNg(){},
eNh:function eNh(){},
eNi:function eNi(){},
eNj:function eNj(){},
eNk:function eNk(){},
eNB:function eNB(d,e){this.a=d
this.b=e},
eNC:function eNC(){},
eNE:function eNE(d,e){this.a=d
this.b=e},
eNA:function eNA(d,e){this.a=d
this.b=e},
eND:function eND(d){this.a=d},
eNF:function eNF(d){this.a=d},
eNz:function eNz(d){this.a=d},
eNG:function eNG(d){this.a=d},
eNy:function eNy(d,e){this.a=d
this.b=e},
eNH:function eNH(d,e){this.a=d
this.b=e},
eNx:function eNx(){},
eMU:function eMU(d){this.a=d},
eMV:function eMV(d,e){this.a=d
this.b=e},
eMT:function eMT(d,e){this.a=d
this.b=e},
eMW:function eMW(d,e){this.a=d
this.b=e},
eMX:function eMX(d){this.a=d},
a1o:function a1o(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
bmX:function bmX(d){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=$
_.y=d
_.c=_.a=_.z=null},
dz2:function dz2(){},
dz3:function dz3(){},
dz0:function dz0(){},
dz1:function dz1(){},
dyZ:function dyZ(d){this.a=d},
dz_:function dz_(d){this.a=d},
dyY:function dyY(d){this.a=d},
dyR:function dyR(){},
dyS:function dyS(){},
dyT:function dyT(d){this.a=d},
dyU:function dyU(d){this.a=d},
dyP:function dyP(d,e,f){this.a=d
this.b=e
this.c=f},
dyV:function dyV(d){this.a=d},
dyW:function dyW(d,e){this.a=d
this.b=e},
dyX:function dyX(d,e){this.a=d
this.b=e},
dyQ:function dyQ(d,e,f){this.a=d
this.b=e
this.c=f},
aQN:function aQN(){}},C,L,M,T,U,V,F,N,O,W,X
J=c[1]
A=c[0]
B=c[2]
P=c[127]
Q=c[216]
E=c[254]
H=c[150]
R=c[190]
I=c[242]
S=c[156]
G=c[253]
K=c[214]
D=a.updateHolder(c[21],D)
C=c[252]
L=c[152]
M=c[257]
T=c[128]
U=c[161]
V=c[256]
F=c[240]
N=c[48]
O=c[255]
W=c[199]
X=c[135]
D.av2.prototype={
R(){return new D.aIH(A.a([],x.t),A.m4(0,null,null))}}
D.aIH.prototype={
Y(){var w=this
w.a5()
$.aNq=$.aNq+1
w.a.toString
w.afX()
w.BJ()
w.zp(!1).bC(new D.eMR(w),x.H)
w.ch=A.d5(B.o6,new D.eMS(w))},
BJ(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$BJ=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$BJ)
case 7:q=e
p=A.aX(J.t(q.a,"ngmy_signal_grid_status_cache"))
if(p==null||r.c==null||r.d!=null){w=1
break}o=A.a1(x.f.a(B.R.aM(0,p,null)),x.N,x.z)
r.l(new D.eM7(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$BJ,v)},
a4z(d){return this.cBI(d)},
cBI(d){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$a4z=A.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.aB(),$async$a4z)
case 6:s=f
w=7
return A.b(s.aA("String","ngmy_signal_grid_status_cache",B.R.ar(d,null)),$async$a4z)
case 7:u=1
w=5
break
case 3:u=2
q=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.h(null,v)
case 1:return A.f(t.at(-1),v)}})
return A.i($async$a4z,v)},
t(){var w=this.ch
if(w!=null)w.a3(0)
this.as.t()
D.hNi()
this.a4()},
cur(d){var w=this
if(!w.at&&d>0){w.at=!0
$.aS.ry$.push(new D.eMo(w,d))}return w.as},
afX(){var w=0,v=A.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$afX=A.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.aB(),$async$afX)
case 6:r=e
q=A.aX(J.t(r.a,"ngmy_signal_grid_market"))
if(q!=null&&q.length!==0&&s.c!=null&&s.Q==null)s.l(new D.eM9(s,q))
u=1
w=5
break
case 3:u=2
o=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.h(null,v)
case 1:return A.f(t.at(-1),v)}})
return A.i($async$afX,v)},
a3r(d){return this.ctY(d)},
ctY(d){var w=0,v=A.j(x.H),u=1,t=[],s=this,r,q,p
var $async$a3r=A.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new D.eMn(s,d))
u=3
w=6
return A.b(A.aB(),$async$a3r)
case 6:r=f
w=7
return A.b(r.aA("String","ngmy_signal_grid_market",d),$async$a3r)
case 7:u=1
w=5
break
case 3:u=2
p=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.h(null,v)
case 1:return A.f(t.at(-1),v)}})
return A.i($async$a3r,v)},
zp(d){return this.czh(d)},
czh(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$zp=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.x?null:t.bXF()
w=3
return A.b(A.fN(A.J(["action","paStatus","live",d],x.N,x.z),!1,!1,!1,!1,B.xc),$async$zp)
case 3:q=f
if(t.c==null){w=1
break}t.l(new D.eMq(t,q))
if(q!=null&&J.z(J.t(q,"ok"),!0))t.a4z(q)
w=r!=null?4:5
break
case 4:w=6
return A.b(r,$async$zp)
case 6:s=f
if(t.c!=null&&s!=null&&t.d!=null)t.l(new D.eMr(t,s))
case 5:case 1:return A.h(u,v)}})
return A.i($async$zp,v)},
a_h(d){return this.bXG(d)},
bXF(){return this.a_h(0)},
bXG(d){var w=0,v=A.j(x.i),u,t,s
var $async$a_h=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.fN(A.J(["action","paLog","limit",30,"beforeId",d],x.N,x.z),!1,!1,!1,!1,B.hi),$async$a_h)
case 3:s=f
if(s==null||!J.z(J.t(s,"ok"),!0)){u=null
w=1
break}t=x.g.a(J.t(s,"rows"))
if(t==null)t=B.bK
t=J.cL(t,x.f)
t=A.cv(t,new D.eM6(),t.$ti.k("L.E"),x.P)
t=A.B(t,A.a3(t).k("L.E"))
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$a_h,v)},
a0f(d){return this.c9Z(d)},
c9Y(){return this.a0f(!1)},
c9Z(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a0f=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=d&&J.cM(t.e)?J.t(J.TM(t.e),"id"):0
w=3
return A.b(t.a_h(s==null?0:s),$async$a0f)
case 3:r=f
if(t.c==null||r==null){w=1
break}t.l(new D.eM8(t,d,r))
case 1:return A.h(u,v)}})
return A.i($async$a0f,v)},
zM(d){return this.cEg(d)},
cEg(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$zM=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p=t.d
o=D.dF(p==null?null:J.t(p,"state"))
w=d&&J.z(o.h(0,"brakePaused"),!0)?3:4
break
case 3:p=t.c
p.toString
w=5
return A.b(A.cf(null,null,!0,null,new D.eMz(),p,null,!0,!0,x.y),$async$zM)
case 5:if(f!==!0){w=1
break}case 4:s=t.d
t.l(new D.eMA(t,d))
w=6
return A.b(A.fN(A.J(["action","paSet","enabled",d],x.N,x.z),!1,!1,!1,!1,B.hi),$async$zM)
case 6:r=f
if(t.c==null){w=1
break}p=r==null
q=J.z(p?null:J.t(r,"ok"),!0)
t.l(new D.eMB(t,q,r,s))
if(q)p=d?"Agent started.":"Agent stopped."
else{p=p?null:J.t(r,"error")
p=J.k(p==null?"Could not change it.":p)}t.b5r(p,q?C.cI:C.d7)
if(q)t.c9Y()
case 1:return A.h(u,v)}})
return A.i($async$zM,v)},
coL(){var w=this.c
w.toString
A.a6(w,!1).c8(A.e6(new D.eMg(this),!1,null,x.H))},
a4L(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$a4L=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t.l(new D.eMt(t))
w=3
return A.b(A.fN(A.J(["action","paCheck"],x.N,x.z),!1,!1,!1,!1,B.o6),$async$a4L)
case 3:s=e
if(t.c==null){w=1
break}t.l(new D.eMu(t,s))
r=s==null
if(!J.z(r?null:J.t(s,"ok"),!0)){r=r?null:J.t(s,"error")
t.b5r(J.k(r==null?"The check did not finish.":r),C.d7)
w=1
break}r=t.c
r.toString
r=A.R(r).ax.a===B.de
s.toString
q=D.dF(D.dF(J.t(s,"state")).h(0,"snapshot"))
p=t.c
p.toString
o=r?C.tl:C.tj
w=4
return A.b(A.bW(o,null,new D.eMv(t,new D.RY(r),q,s),p,!0,!0,!0,B.aVV,!1,!1,x.H),$async$a4L)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a4L,v)},
cCp(d,e,f,g){var w,v,u,t,s,r=null,q=D.fI5(e)
B.d.aZ(q,new D.eMw())
w=d.a
v=w?C.oW:C.oR
v=A.at(A.q(r,r,B.f,r,r,new A.p(v,r,r,A.o(9),r,r,B.m),r,4,r,r,r,r,r,40),r,r,r)
u=A.c("What the agent sees right now",r,r,r,r,r,r,A.l(r,r,w?C.cl:B.c,r,r,r,r,r,r,r,r,19,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
t=J.z(f.h(0,"enabled"),!0)?" (next one "+D.hR6()+")":" (the agent is stopped, so none will be made)"
v=A.a([v,B.aA,u,B.at,A.c("Check now only looks. It never buys or sells. Trades are made only by the automatic check every 5 minutes"+t+".",r,r,r,r,r,r,A.l(r,r,w?C.bT:C.bU,r,r,r,r,r,r,r,r,12.5,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),r,r,r),B.af],x.p)
for(w=q.length,s=0;s<q.length;q.length===w||(0,A.I)(q),++s)v.push(D.hSc(d,q[s],!0,r))
return A.ck(v,g,r,B.ap2,r,r,B.ah,!1)},
b5r(d,e){var w=null
this.c.M(x.q).f.T(A.b3(w,w,w,e,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
C(d){var w,v=this,u=null,t=A.R(d).ax.a===B.de,s=new D.RY(t),r=t?C.tl:C.tj,q=t?C.tl:C.tj
q=A.a([q,t?C.OA:C.Os],x.O)
w=v.cjk(s)
if(v.f)t=B.l7
else{if(v.d==null){t=v.ay
t=A.a([v.aif(s,t==null?"Nothing to show yet.":t,B.b4)],x.p)}else t=v.bKU(0,s)
t=A.Gw(A.ck(t,u,u,C.apj,u,u,B.ah,!1),u,new D.eMQ(v))}return A.c6(u,r,A.q(u,A.bn(!0,A.w(A.a([w,A.E(t,1)],x.p),B.l,u,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),B.f,u,u,new A.p(u,u,u,u,u,new A.a7(B.aY,B.b2,B.w,q,u,u),B.m),u,u,u,u,u,u,u,u),u,!1,!1,u,u)},
cjk(d){var w,v,u,t,s,r=this,q=null,p=r.d,o=D.dF(p==null?q:J.t(p,"state")),n=J.z(o.h(0,"brakePaused"),!0),m=J.z(o.h(0,"enabled"),!0)&&!n
p=r.b5p(d,B.eI,new D.eML(r))
w=d.a
v=x.p
u=A.a([A.c("Signal Grid",q,1,B.a2,q,q,q,A.l(q,q,w?C.cl:B.c,q,q,q,q,q,q,q,q,17,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],v)
if(r.d==null)u.push(A.c("Trading agent",q,1,B.a2,q,q,q,A.l(q,q,w?C.bT:C.bU,q,q,q,q,q,q,q,q,11.5,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
else{if(n)t=C.d7
else if(m)t=C.cI
else t=w?C.bT:C.bU
t=A.V(B.nr,t,q,q,q,7)
if(n)s="Paused"
else s=m?"Running":"Stopped"
if(n)w=C.d7
else if(m)w=C.cI
else w=w?C.bT:C.bU
u.push(A.A(A.a([t,B.da,new A.cZ(1,B.c6,A.c(s,q,1,B.a2,q,q,q,A.l(q,q,w,q,q,q,q,q,q,q,q,11.5,q,q,B.C,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),q)],v),B.l,q,B.e,B.P,0,q,q))}p=A.a([p,B.ar,A.E(A.A(A.a([new A.cZ(1,B.c6,A.w(u,B.B,q,B.e,B.i,0,B.p),q)],v),B.l,q,B.e,B.i,0,q,q),1)],v)
if(r.d!=null)B.d.u(p,A.a([B.aa,r.bdQ(d,"options","Options",B.fU,B.aB),B.aa,r.bdQ(d,"scalper","Scalper",B.rz,B.as)],v))
p.push(B.aa)
p.push(r.b5p(d,B.nt,r.r?q:new D.eMM(r)))
return new A.C(B.h4,A.A(p,B.l,q,B.e,B.i,0,q,q),q)},
bKU(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="asset",c2="liveError",c3=b9.d
c3.toString
w=J.a0(c3)
v=D.dF(w.h(c3,"state"))
u=D.dF(w.h(c3,"config"))
t=D.dF(v.h(0,"snapshot"))
s=x.f
r=s.b(v.h(0,"shadow"))?D.dF(v.h(0,"shadow")):c0
q=D.fI5(t)
p=A.T(q).k("X<1>")
o=A.B(new A.X(q,new D.eLV(r),p),p.k("L.E"))
n=o.length===0?q:o
m=b9.Q!=null&&B.d.aR(n,new D.eLW(b9))?b9.Q:c0
if(m==null){p=r==null?c0:r.h(0,"symbol")
if(p==null)p=t.h(0,c1)
l=p==null?c0:J.k(p)}else l=m
k=B.d.du(n,new D.eLX(l),new D.eLY(q,l,n,t))
p=r==null
j=p?c0:B.d.du(q,new D.eLZ(r),new D.eM_(k))
p=!p
i=p&&J.z(r.h(0,"symbol"),J.t(k,c1))?r:c0
h=b9.cbs(c5,c3,n,k,r)
g=D.dF(w.h(c3,"market"))
f=J.a0(k)
e=f.h(k,c1)
d=J.k(e==null?"SPY":e)
a0=B.a.q(d,"/")
a1=D.bH8(k)
a2=D.c5(f.h(k,"price"))
a3=a1.length!==0?D.c5(J.t(B.d.gH(a1),"c")):0
a4=a3===0?0:(a2-a3)/a3*100
a5=a4>=0
if(a0)a6=!0
else{e=f.h(k,"open")
if(e==null)e=g.h(0,"stockOpen")
a6=e==null?g.h(0,"open"):e}if(a0)a7="Crypto \xb7 the agent trades it on Saturday and Sunday only"
else{e=J.kY(a6)
if(e.B(a6,!0))a7="Stock market open \xb7 the agent trades it on weekdays \xb7 closes 4:00 PM ET"
else{e=e.B(a6,!1)?"Stock market closed"+b9.cQ_(g.h(0,"nextOpen")):""
a7=e}}a8=D.fHN(d)
e=c5.a
a9=e?B.c.j(0.92):C.ie
b0=A.o(22)
b1=A.K(e?B.c:C.ni,B.r,1)
b2=A.a([new A.ac(0,B.G,c5.gIV(),B.cC,12)],x.V)
b3=D.bFH(d,30)
b4=a0?d:d+"/USD"
b4=A.c(b4,c0,c0,c0,c0,c0,c0,A.l(c0,c0,e?C.cl:B.c,c0,c0,c0,c0,c0,c0,c0,c0,17,c0,c0,B.C,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0)
f=f.h(k,"name")
f=J.k(f==null?a8.a:f)
b5=x.p
f=A.A(A.a([b3,B.ar,b4,B.b5,new A.cZ(1,B.c6,A.c(f,c0,c0,B.a2,c0,c0,c0,A.l(c0,c0,e?C.bT:C.bU,c0,c0,c0,c0,c0,c0,c0,c0,13,c0,c0,c0,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0)],b5),B.l,c0,B.e,B.i,0,c0,c0)
b3=a2===0?"\u2014":D.ei(a2,!1,!1)
b3=A.a([A.E(new A.da(B.dn,B.a5,B.f,A.c(b3,c0,c0,c0,c0,c0,c0,A.l(c0,c0,e?C.cl:B.c,c0,c0,c0,c0,c0,c0,c0,G.AN,34,c0,c0,B.O,c0,c0,!0,c0,-1,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0),1)],b5)
if(a1.length>1){b4=(a5?C.cI:C.d7).j(0.14)
b6=A.o(10)
b7=a5?K.a4J:B.Ix
b7=A.V(b7,a5?C.cI:C.d7,c0,c0,c0,20)
b8=B.h.a2(Math.abs(a4),2)
b3.push(A.q(c0,A.A(A.a([b7,A.c(b8+"%",c0,c0,c0,c0,c0,c0,A.l(c0,c0,a5?C.cI:C.d7,c0,c0,c0,c0,c0,c0,c0,c0,13,c0,c0,B.C,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0)],b5),B.l,c0,B.e,B.P,0,c0,c0),B.f,c0,c0,new A.p(b4,c0,c0,b6,c0,c0,B.m),c0,c0,c0,c0,B.h3,c0,c0,c0))}f=A.a([f,B.N,A.A(b3,B.l,c0,B.e,B.i,0,c0,c0)],b5)
if(a7.length!==0){if(J.z(a6,!0))b3=C.cI
else b3=e?C.bT:C.bU
b3=A.V(B.nr,b3,c0,c0,c0,7)
b4=a1.length>1?"  \xb7  change over 4H":""
B.d.u(f,A.a([B.at,A.A(A.a([b3,B.b5,new A.cZ(1,B.c6,A.c(a7+b4,c0,c0,B.a2,c0,c0,c0,A.l(c0,c0,e?C.bT:C.bU,c0,c0,c0,c0,c0,c0,c0,c0,12,c0,c0,c0,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0)],b5),B.l,c0,B.e,B.i,0,c0,c0)],b5))}h=A.a([h,A.q(c0,A.w(f,B.B,c0,B.e,B.i,0,B.p),B.f,c0,c0,new A.p(a9,c0,b1,b0,b2,c0,B.m),c0,c0,c0,B.dY,B.f3,c0,c0,c0)],b5)
f=u.h(0,"problem")
if(J.k(f==null?"":f).length!==0)h.push(b9.aif(c5,J.k(u.h(0,"problem")),E.i3))
f=w.h(c3,c2)
if(J.k(f==null?"":f).length!==0)h.push(b9.aif(c5,J.k(w.h(c3,c2)),C.d7))
if(J.z(v.h(0,"brakePaused"),!0)){f=D.dF(w.h(c3,"ticket")).h(0,"totalBrakeUsd")
f=B.h.a2(D.c5(f==null?200:f),0)
a9=v.h(0,"brakeReason")
h.push(b9.aif(c5,"Paused by the $"+f+" brake. "+A.v(a9==null?"":a9)+y.g,C.d7))}h.push(b9.bNY(c5,k,i))
h.push(b9.bKx(c5,c3,v,t))
if(s.b(w.h(c3,"pace")))h.push(b9.aD4(c5,c3))
if(p){j.toString
h.push(b9.cuT(c5,r,j,D.dF(w.h(c3,"ticket")),D.dF(t.h(0,"held"))))}h.push(b9.aCo(c5,v))
h.push(b9.bKm(c5,v,c3))
h.push(b9.cMX(c5,c3))
h.push(b9.bHv(c5))
h.push(b9.cBi(c5,c3))
c3=e?B.c.j(0.92):C.ie
w=A.o(16)
s=A.K(e?B.c:C.ni,B.r,1)
p=A.V(B.ks,C.cI,c0,c0,c0,18)
f=J.z(u.h(0,"ordersSwitchOn"),!0)?"on":"off"
h.push(A.q(c0,A.A(A.a([p,B.aa,A.E(A.c("No order is ever sent to Alpaca. Order switch: "+f+".",c0,c0,c0,c0,c0,c0,A.l(c0,c0,e?C.bT:C.bU,c0,c0,c0,c0,c0,c0,c0,c0,11.5,c0,c0,c0,c0,1.3,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),1)],b5),B.l,c0,B.e,B.i,0,c0,c0),B.f,c0,c0,new A.p(c3,c0,s,w,c0,c0,B.m),c0,c0,c0,S.a2g,B.en,c0,c0,c0))
return h},
cLT(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=D.dF(J.t(a0,"market")),f=x.g,e=f.a(g.h(0,"activeMarkets"))
if(e==null)e=B.bK
w=x.N
e=J.b8(e,new D.eMH(),w)
v=A.B(e,e.$ti.k("aj.E"))
f=f.a(g.h(0,"todaysList"))
if(f==null)f=B.bK
w=J.b8(f,new D.eMI(),w)
u=A.B(w,w.$ti.k("aj.E"))
t=J.z(g.h(0,"weekend"),!0)
if(a1==null)s=h
else{f=a1.h(0,"symbol")
s=f==null?h:J.k(f)}r=s!=null&&u.length!==0&&!B.d.q(u,s)
q=new A.X(v,new D.eMJ(),A.T(v).k("X<1>")).gI(0)
f=v.length
if(f!==0){f=f-q>0
e=""+q
p=f?"TRADING NOW: 10 STOCKS + "+e+" CRYPTO":"TRADING NOW: ALL "+e+" CRYPTO"
if(f)f=", plus the 10 stocks while the stock market is open"
else f=t?" (stocks trade on weekdays)":" (the stocks trade 9:30 AM to 4:00 PM ET)"
o="The 15 liquid crypto majors, around the clock"+f+". All of them are checked at the same time, every 5 minutes, and the agent buys the valid entry with the strongest 1-hour move. One trade at a time, at most 20 trades today (a maximum, never a target)."}else{f=A.T(u).k("X<1>")
o="Crypto trades around the clock and the 10 stocks ("+A.oJ(new A.X(u,new D.eMK(),f),10,f.k("L.E")).aL(0,", ")+") while the stock market is open. The market list is loading."
p="NO MARKET TRADED RIGHT NOW"}f=(v.length===0?h:B.d.gH(v))==null
n=f?E.i3:C.cI
e=d.a
w=e?B.c.j(0.92):C.ie
m=A.o(22)
l=A.K(n.j(0.55),B.r,1)
k=A.V(!f?B.IY:B.vx,n,h,h,h,26)
j=A.c(p,h,h,h,h,h,h,A.l(h,h,n,h,h,h,h,h,h,h,h,13.5,h,h,B.u,h,h,!0,h,0.3,h,h,h,h,h,h),h,h,h)
f=A.c(o,h,h,h,h,h,h,A.l(h,h,e?C.cl:B.c,h,h,h,h,h,h,h,h,12,h,h,h,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)
i=x.p
f=A.a([j,B.cR,f,B.cR,A.c("Buys only when the fast line crosses up AND the big trend is rising (slow line higher than 1 hour ago, price above it) AND the market moved +0.4% or more in the last hour.",h,h,h,h,h,h,A.l(h,h,e?C.bT:C.bU,h,h,h,h,h,h,h,h,11,h,h,h,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)],i)
if(r)B.d.u(f,A.a([B.at,A.c("Still holding the "+s+" trade from before: the agent keeps checking its exits every 5 minutes.",h,h,h,h,h,h,C.fRO,h,h,h)],i))
return A.q(h,A.A(A.a([k,B.ar,A.E(A.w(f,B.B,h,B.e,B.i,0,B.p),1)],i),B.B,h,B.e,B.i,0,h,h),B.f,h,h,new A.p(w,h,l,m,h,h,B.m),h,h,h,h,B.bR,h,h,h)},
cGI(d,e,f){var w=null,v=this.c
v.toString
A.cf(w,w,!0,w,new D.eMD(this,d,e,f),v,w,!0,!0,x.H)},
bdQ(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=x.N,m=A.S(n,x.P),l=this.d
l=x.g.a(D.dF(l==null?o:J.t(l,"fast")).h(0,"systems"))
if(l==null)l=B.bK
l=J.cL(l,x.f)
w=J.aL(l.a)
l=l.$ti
v=new A.jD(w,l.k("jD<1>"))
u=x.z
l=l.c
while(v.A()){t=l.a(w.gO(w))
s=A.v(J.t(t,"id"))
t=A.a1(t,n,u)
m.n(0,s,t)}r=m.h(0,e)
if(r==null)r=B.cF
q=J.z(r.h(0,"enabled"),!0)
p=r.h(0,"holding")!=null
if(p)n=" \xb7 holding "+A.v(r.h(0,"holding"))
else n=q?" \xb7 running":" \xb7 stopped"
m=A.o(11)
l=A.o(11)
l=A.a([A.q(o,A.V(g,B.c,o,o,o,20),B.f,o,o,new A.p(h,o,o,l,o,o,B.m),o,34,o,o,o,o,o,34)],x.p)
if(q||p){w=p?F.qZ:C.cI
l.push(A.ao(o,A.q(o,o,B.f,o,o,new A.p(w,o,A.K(d.a?C.tl:C.tj,B.r,2),o,o,o,B.a6),o,11,o,o,o,o,o,11),o,o,o,-2,-2,o))}return A.fJ(A.dC(o,!0,o,A.aN(!1,m,!0,new A.a4(34,34,new A.am(B.a0,o,B.ac,B.f,l,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new D.eMG(this,e),o,o,o,o,o,o,o),!1,o,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,f,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.ca,o),o,f+n,o,o,o)},
cNg(d){var w,v,u,t,s,r,q,p,o=null,n=J.a0(d)
if(J.z(n.h(d,"open"),!0)){w=D.dF(n.h(d,"chart")).h(0,"trend")
n=w==null?n.h(d,"trend"):w
v=J.k(n==null?"unknown":n)}else v="waiting"
switch(v){case"up":n=C.flZ
break
case"down":n=C.fmz
break
default:n=C.fpa
break}u=n.a
t=o
s=o
r=n.b
q=n.c
s=q
t=r
p=u
n=p.j(0.15)
w=A.o(6)
return A.dC(o,o,o,A.q(o,A.A(A.a([A.V(t,p,o,o,o,12),B.uA,A.c(s,o,o,o,o,o,o,A.l(o,o,p,o,o,o,o,o,o,o,o,9,o,o,B.C,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],x.p),B.l,o,B.e,B.P,0,o,o),B.f,o,o,new A.p(n,o,o,w,o,o,B.m),o,o,o,o,W.aqa,o,o,o),!1,o,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,"trend "+A.v(s),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.ca,o)},
cbs(d,e,f,g,h){var w,v,u,t,s,r,q=this,p=null
if(f.length<2)return B.bL
w=new A.X(f,new D.eMb(),A.T(f).k("X<1>")).gI(0)
v=d.a
u=A.c("Today's watchlist",p,p,p,p,p,p,A.l(p,p,v?C.cl:B.c,p,p,p,p,p,p,p,p,14,p,p,B.C,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
t=w===0
s=t?"NONE TRADED NOW":""+w+" WATCHED NOW"
s=q.aCq(s,t?E.i3:C.cI)
r=A.hom(!1,p,!0,new A.C(B.eH,A.V(B.kU,t?E.i3:C.cI,p,p,p,19),p),!1,p,!0,!1,p,p,p,B.a6,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.eMc(q,d,e,h),p,p,p,p,20,p,p,p)
t=x.p
return new A.C(B.ey,A.w(A.a([new A.C(C.aq8,A.A(A.a([u,B.aa,s,B.da,r,B.aW,A.c("tap one",p,p,p,p,p,p,A.l(p,p,v?C.bT:C.bU,p,p,p,p,p,p,p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],t),B.l,p,B.e,B.i,0,p,p),p),new A.a4(p,66,A.i0(B.f,q.cur(B.d.bn(f,new D.eMd(g))),new D.eMe(q,f,g,h,d),f.length,p,p,B.aJ,new D.eMf(),!1),p),B.at],t),B.B,p,B.e,B.i,0,B.p),p)},
bNY(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.bH8(e),k=l.length
if(k<2)return n.a25(d,new A.a4(m,120,A.at(A.c(y.b,m,m,m,m,m,m,A.l(m,m,d.a?C.bT:C.bU,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,m),m))
w=B.d.fC(l,Math.max(0,k-n.z))
k=x.p
v=A.a([],k)
for(u=0;u<3;++u){t=C.cqH[u]
if(t<=12)s="1H"
else s=t<=24?"2H":"4H"
B.d.u(v,A.a([n.cDn(d,s,n.z===t,new D.eM2(n,t)),B.b5],k))}v.push(B.aW)
v.push(n.cNh(e))
v.push(B.b5)
v.push(n.bb3(d,"Trend lines",n.ax,new D.eM3(n),B.xD))
v=A.A(v,B.l,m,B.e,B.i,0,m,m)
s=n.ax
r=J.a0(e)
q=D.c5(r.h(e,"price"))
p=n.d
p=p==null?m:J.t(p,"trades")
x.g.a(p)
if(p==null)p=B.bK
p=J.cL(p,x.f)
p=A.cv(p,new D.eM4(),p.$ti.k("L.E"),x.P)
p=A.B(p,A.a3(p).k("L.E"))
o=r.h(e,"asset")
v=A.a([v,B.T,new D.a0c(w,d,m,s,q,D.hTg(p,A.v(o==null?r.h(e,"symbol"):o),F.qZ,f),m)],k)
if(n.ax)B.d.u(v,A.a([B.N,A.bV(B.fN,A.a([n.aA6(d,B.bI,"Fast line (45 min)"),n.aA6(d,B.b4,"Slow line (1 h 45 min)"),n.aA6(d,F.qZ,"Trade in")],k),B.bp,m,4,14)],k))
return n.aCn(d,A.w(v,B.l,m,B.e,B.i,0,B.p),B.zE)},
cNh(d){var w,v,u,t,s,r,q=null,p=D.dF(J.t(d,"chart")).h(0,"trend")
switch(J.k(p==null?"unknown":p)){case"up":p=C.fnV
break
case"down":p=C.fo1
break
case"flat":p=C.fmr
break
default:p=C.fnj
break}w=p.a
v=q
u=q
t=p.b
s=p.c
u=s
v=t
r=w
p=A.o(10)
return A.fJ(A.dC(q,q,q,A.q(q,A.V(v,B.c,q,q,q,20),B.f,q,q,new A.p(r,q,q,p,q,q,B.m),q,32,q,q,q,q,q,32),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.ca,q),q,u,q,B.hub,q)},
bKx(a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="equity",d=J.a0(b0),a0=D.dF(d.h(b0,"today")),a1=D.dF(d.h(b0,"record")),a2=D.dF(d.h(b0,"ticket")),a3=a1.h(0,"pnlSum")!=null?D.c5(a1.h(0,"pnlSum")):D.c5(b1.h(0,"totalPnl")),a4=D.c5(a0.h(0,"day_pnl")),a5=x.f,a6=a5.b(b1.h(0,"shadow"))?D.dF(b1.h(0,"shadow")):f,a7=a6!=null,a8=0
if(a7){w=D.dF(b2.h(0,"held"))
if(w.h(0,"pnl")!=null)a8=D.c5(w.h(0,"pnl"))
else if(!a5.b(a6.h(0,"option"))){v=D.c5(J.t(B.d.du(D.fI5(b2),new D.eLR(a6),new D.eLS()),"price"))
if(v>0){a5=D.c5(a6.h(0,"qty"))
u=a6.h(0,"mult")==null?1:D.c5(a6.h(0,"mult"))
a8=a5*u*(v-D.c5(a6.h(0,"entryPrice")))}}}t=D.dF(a1.h(0,"newRules"))
s=t.h(0,"winRatePct")
r=D.c5(b2.h(0,e))
q=D.dF(d.h(b0,"fast"))
p=D.c5(q.h(0,"closed"))+D.c5(q.h(0,"open"))
o=a3+a8+p
d=A.o(26)
a5=A.a([new A.ac(0,B.G,B.i4.j(0.3),B.eS,24)],x.V)
u=x.p
n=A.A(A.a([C.b0n],u),B.l,f,B.e,B.i,0,f,f)
n=A.a([n,B.at,new A.da(B.dn,B.a5,B.f,A.c(b2.h(0,e)==null?"\u2014":D.ei(r+a3+a8+p,!0,!1),f,f,f,f,f,f,C.fPy,f,f,f),f)],u)
if(b2.h(0,e)!=null){m=o>=0?K.a4J:B.Ix
l=o>0
if(l)k=C.cI
else k=o<0?C.d7:B.ab
k=A.V(m,k,f,f,f,f)
m=D.ei(o,!0,!0)
if(p!==0)a7=" (all systems)"
else a7=a7?" (incl. the open one)":""
if(l)l=C.cI
else l=o<0?C.d7:B.ab
n.push(A.A(A.a([k,A.c(m+" from trades"+a7,f,f,f,f,f,f,A.l(f,f,l,f,f,f,f,f,f,f,f,12.5,f,f,B.C,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],u),B.l,f,B.e,B.i,0,f,f))}n.push(B.bs)
n.push(A.c("Alpaca account "+D.ei(r,!0,!1)+" (unchanged, no orders are sent) \xb7 $"+B.h.a2(D.c5(a2.h(0,"amount")),0)+" a trade",f,f,f,f,f,f,B.FV,f,f,f))
n.push(B.aA)
a7=D.ei(a4,!0,!0)
if(a4>0)m=C.cI
else m=a4<0?C.d7:B.c
m=A.E(g.Bs("Today",a7,m),1)
a7=D.ei(a3,!0,!0)
if(a3>0)l=C.cI
else l=a3<0?C.d7:B.c
l=A.E(g.Bs("All time",a7,l),1)
a7=a1.h(0,"wins")
a7=A.v(a7==null?0:a7)
k=a1.h(0,"losses")
a7=A.A(A.a([m,B.aa,l,B.aa,A.E(g.Bs("Wins / losses",a7+" / "+A.v(k==null?0:k),B.c),1)],u),B.l,f,B.e,B.i,0,f,f)
m=a0.h(0,"trades")
m=A.v(m==null?0:m)
l=a2.h(0,"maxTradesToday")
m=A.E(g.Bs("Trades today",m+" of "+A.v(l==null?20:l),B.c),1)
l=a2.h(0,"dailyStopUsd")
l=A.E(g.Bs("Daily stop","-$"+B.h.a2(D.c5(l==null?50:l),0),B.c),1)
k=a2.h(0,"totalBrakeUsd")
n.push(g.aTd("RESULTS AND LIMITS",A.a([a7,B.N,A.A(A.a([m,B.aa,l,B.aa,A.E(g.Bs("Total brake","-$"+B.h.a2(D.c5(k==null?100:k),0),B.c),1)],u),B.l,f,B.e,B.i,0,f,f)],u)))
n.push(B.T)
a7=a2.h(0,"amount")
a7=B.h.a2(D.c5(a7==null?100:a7),0)
m=J.z(a2.h(0,"kind"),"crypto")?"a coin":"a stock"
m=A.E(g.Bs("Buys","$"+a7+" of "+m,B.c),1)
a7=a2.h(0,"takeProfitUsd")
a7=A.E(g.Bs("Take profit","+$"+B.h.a2(D.c5(a7==null?50:a7),0),C.cI),1)
l=a2.h(0,"stopLossUsd")
a7=A.A(A.a([m,B.aa,a7,B.aa,A.E(g.Bs("Stop loss","-$"+B.h.a2(D.c5(l==null?50:l),0),C.d7),1)],u),B.l,f,B.e,B.i,0,f,f)
m=B.c.j(0.1)
l=A.o(14)
k=s==null
if(k)j="No $100 trades yet"
else{j=B.h.a2(D.c5(s),0)
i=t.h(0,"wins")
i=A.v(i==null?0:i)
h=t.h(0,"trades")
j=j+"%  \xb7  "+i+" won of "+A.v(h==null?0:h)}if(k)k=B.c
else k=D.c5(s)>=50?C.cI:C.d7
n.push(g.aTd("EACH TRADE",A.a([a7,B.N,A.q(f,A.A(A.a([A.E(A.w(A.a([C.h5Y,B.bs,A.c(j,f,f,f,f,f,f,A.l(f,f,k,f,f,f,f,f,f,f,f,16,f,f,B.C,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],u),B.B,f,B.e,B.i,0,B.p),1),C.hmP],u),B.l,f,B.e,B.i,0,f,f),B.f,f,f,new A.p(m,f,f,l,f,f,B.m),f,f,f,f,B.en,f,f,1/0)],u)))
return A.q(f,A.w(n,B.B,f,B.e,B.i,0,B.p),B.f,f,f,new A.p(f,f,f,d,a5,C.awk,B.m),f,f,f,B.dY,B.f8,f,f,f)},
aD4(a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="brakeNote",a1=J.a0(a9),a2=D.dF(a1.h(a9,"pace")),a3=D.dF(a1.h(a9,"todayStats")),a4=D.dF(a1.h(a9,"market")),a5=a2.h(0,"target"),a6=B.h.L(D.c5(a5==null?20:a5)),a7=B.h.L(D.c5(a2.h(0,"trades")))
a5=x.g
w=a5.a(a2.h(0,"lines"))
if(w==null)w=B.bK
v=x.N
w=J.b8(w,new D.eMi(),v)
u=A.B(w,w.$ti.k("aj.E"))
w=a5.a(a4.h(0,"cryptoDropped"))
if(w==null)w=B.bK
w=J.b8(w,new D.eMj(),v)
t=A.B(w,w.$ti.k("aj.E"))
s=D.c5(a3.h(0,"pnl"))
w=a2.h(0,"dayNote")
r=J.k(w==null?"":w)
w=a5.a(a1.h(a9,"cooldowns"))
if(w==null)w=B.bK
w=J.cL(w,x.f)
q=A.B(w,w.$ti.k("L.E"))
a5=a5.a(a1.h(a9,"whyFix"))
if(a5==null)a5=B.bK
a5=J.b8(a5,new D.eMk(),v)
p=A.B(a5,a5.$ti.k("aj.E"))
a5=""+a6
w=a8.a
o=A.E(A.c("Trades today: "+a7+" of "+a5,d,d,d,d,d,d,A.l(d,d,w?C.cl:B.c,d,d,d,d,d,d,d,d,20,d,d,B.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
n=a7>=a6
a5=n?"MAX REACHED":"MAX "+a5
m=x.p
a5=A.A(A.a([o,this.aCq(a5,n?E.i3:C.cI)],m),B.l,d,B.e,B.i,0,d,d)
o=a2.h(0,"maxHold")
o=B.h.L(D.c5(o==null?120:o))
o=A.c("Max hold "+o+" min \xb7 exits checked every 5 min",d,d,d,d,d,d,A.l(d,d,w?C.bT:C.bU,d,d,d,d,d,d,d,d,12,d,d,B.C,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)
n=A.cg(new D.eMl(a8,a7,a6))
l=a2.h(0,"checkpoints")
l=A.v(l==null?"":l)
a5=A.a([a5,B.bs,o,B.N,n,B.N,A.c(l,d,d,d,d,d,d,A.l(d,d,w?C.cl:B.c,d,d,d,d,d,d,d,d,11,d,d,B.O,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)],m)
for(o=u.length,k=0;k<u.length;u.length===o||(0,A.I)(u),++k)a5.push(new A.C(B.rm,A.c(u[k],d,d,d,d,d,d,C.b_5,d,d,d),d))
if(r.length!==0)a5.push(new A.C(B.kR,A.c(r,d,d,d,d,d,d,C.fNx,d,d,d),d))
a5.push(B.N)
if(a3.h(0,"closed")==null||D.c5(a3.h(0,"closed"))===0)o="No closed trades today yet"
else{o=a3.h(0,"wins")
o=A.v(o==null?0:o)
n=a3.h(0,"losses")
o="Today: "+o+" won, "+A.v(n==null?0:n)+" lost ("+B.h.a2(D.c5(a3.h(0,"winRatePct")),0)+"%)"}o=A.E(A.c(o,d,d,d,d,d,d,A.l(d,d,w?C.cl:B.c,d,d,d,d,d,d,d,d,12.5,d,d,B.C,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
n=D.ei(s,!0,!0)
if(s>0)l=C.cI
else if(s<0)l=C.d7
else l=w?C.cl:B.c
a5.push(A.A(A.a([o,A.c(n,d,d,d,d,d,d,A.l(d,d,l,d,d,d,d,d,d,d,d,14,d,d,B.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)],m),B.l,d,B.e,B.i,0,d,d))
a5.push(B.aj)
l=a4.h(0,"cryptoCount")
o=A.v(l==null?"?":l)
n=J.z(a4.h(0,"cryptoFromAlpaca"),!1)?" (Alpaca's list could not be read, using the main ones for now)":" (the liquid majors only, thin coins are never traded)"
l=J.z(a4.h(0,"weekend"),!0)?"":" plus the 10 stocks in market hours"
a5.push(A.c("Watching "+o+" crypto pairs around the clock"+n+l+".",d,d,d,d,d,d,A.l(d,d,w?C.bT:C.bU,d,d,d,d,d,d,d,d,11.5,d,d,d,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d))
if(t.length!==0)a5.push(A.c("Dropped today (no longer tradable on Alpaca): "+B.d.aL(t,", "),d,d,d,d,d,d,C.fVs,d,d,d))
a5.push(B.aj)
o=q.length===0?"Cooldown: no market is resting right now.":"Cooldown (closed flat, not traded again for 2 hours): "+new A.O(q,new D.eMm(new D.eMh()),A.T(q).k("O<1,n>")).aL(0,", ")
if(q.length===0)n=w?C.bT:C.bU
else n=E.i3
a5.push(A.c(o,d,d,d,d,d,d,A.l(d,d,n,d,d,d,d,d,d,d,d,11.5,d,d,B.O,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d))
if(p.length!==0){o=w?C.r9:C.ra
n=A.o(12)
l=A.a([],m)
for(v=A.apg(p,0,v),j=J.aL(v.a),v=v.b,i=new A.Fq(j,v);i.A();){h=i.c
h=h>=0?new A.y(v+h,j.gO(j)):A.bj(A.fe())
g=h.a===0
f=g?0:3
if(g)e=w?C.cl:B.c
else e=w?C.bT:C.bU
g=g?B.C:B.cD
l.push(new A.C(new A.Q(0,f,0,0),A.c(h.b,d,d,d,d,d,d,new A.H(!0,e,d,d,d,d,11.5,g,d,d,d,d,1.3,d,d,d,d,d,d,d,d,d,d,d,d,d),d,d,d),d))}B.d.u(a5,A.a([B.N,A.q(d,A.w(l,B.B,d,B.e,B.i,0,B.p),B.f,d,d,new A.p(o,d,d,n,d,d,B.m),d,d,d,d,B.bS,d,d,1/0)],m))}if(a1.h(a9,a0)!=null){a1=A.v(a1.h(a9,a0))
B.d.u(a5,A.a([B.aj,A.c(a1,d,d,d,d,d,d,A.l(d,d,w?C.bT:C.bU,d,d,d,d,d,d,d,d,11,d,d,d,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)],m))}return this.a25(a8,A.w(a5,B.B,d,B.e,B.i,0,B.p))},
aTd(d,e){var w=null,v=B.v.j(0.14),u=A.o(18),t=A.K(B.c.j(0.16),B.r,1),s=A.a([new A.C(B.aq1,A.c(d,w,w,w,w,w,w,C.fQB,w,w,w),w)],x.p)
B.d.u(s,e)
return A.q(w,A.w(s,B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(v,w,t,u,w,w,B.m),w,w,w,w,B.bS,w,w,1/0)},
Bs(d,e,f){var w=null,v=B.c.j(0.1),u=A.o(14)
return A.q(w,A.w(A.a([A.c(d,w,1,B.a2,w,w,w,B.Mm,w,w,w),B.bs,new A.da(B.dn,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.l(w,w,f,w,w,w,w,w,w,w,w,15,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(v,w,w,u,w,w,B.m),w,w,w,w,B.aou,w,w,w)},
cuT(a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2="price",a3=D.c5(b0.h(0,"entryPrice")),a4=D.c5(b0.h(0,"qty")),a5=b0.h(0,"mult")==null?1:D.c5(b0.h(0,"mult")),a6=x.f.b(b0.h(0,"option"))?D.dF(b0.h(0,"option")):a1,a7=J.a0(b1),a8=J.z(b0.h(0,"symbol"),a7.h(b1,"asset"))
if(b3.h(0,a2)!=null)w=D.c5(b3.h(0,a2))
else w=a6==null&&a8?D.c5(a7.h(b1,a2)):a3
a7=a4*a5
v=a7*a3
u=a7*w
t=u-v
s=a3===0?0:(w-a3)/a3*100
r=t>=0
q=b2.h(0,"takeProfitUsd")
p=D.c5(q==null?50:q)
q=b2.h(0,"stopLossUsd")
o=D.c5(q==null?50:q)
n=B.h.D((t+o)/(p+o),0,1)
m=a7===0?0:1/a7
l=a3-o*m
a7=a9.a
q=x.p
k=A.A(A.a([A.c("Your position",a1,a1,a1,a1,a1,a1,A.l(a1,a1,a7?C.cl:B.c,a1,a1,a1,a1,a1,a1,a1,a1,16,a1,a1,B.C,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),B.aW,a0.aCq("OPEN",C.cI)],q),B.l,a1,B.e,B.i,0,a1,a1)
j=D.ei(t,!0,!0)
j=A.c(j,a1,a1,a1,a1,a1,a1,A.l(a1,a1,r?C.cI:C.d7,a1,a1,a1,a1,a1,a1,a1,a1,34,a1,a1,B.C,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
i=s>=0?"+":""
h=B.h.a2(s,2)
j=A.A(A.a([j,B.aa,new A.C(B.ey,A.c(i+h+"%",a1,a1,a1,a1,a1,a1,A.l(a1,a1,r?C.cI:C.d7,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,B.C,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),a1)],q),B.ds,a1,B.e,B.i,0,a1,a1)
i=r?"You would be winning right now":"You would be losing right now"
k=A.a([k,B.af,j,A.c(i,a1,a1,a1,a1,a1,a1,A.l(a1,a1,a7?C.bT:C.bU,a1,a1,a1,a1,a1,a1,a1,a1,12.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),B.aA],q)
j=a6!=null
if(j){i=a7?C.r9:C.ra
h=A.o(16)
g=A.c("1 SPY call option",a1,a1,a1,a1,a1,a1,A.l(a1,a1,a7?C.bT:C.bU,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
f=D.ei(D.c5(a6.h(0,"strike")),!0,!1)
e=D.aSf(a6.h(0,"expiry"))
f=A.c("Strike "+f+" \xb7 expires "+e,a1,a1,a1,a1,a1,a1,A.l(a1,a1,a7?C.cl:B.c,a1,a1,a1,a1,a1,a1,a1,a1,15,a1,a1,B.C,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
e=D.ei(a3,!0,!1)
d=D.ei(v,!0,!1)
B.d.u(k,A.a([A.q(a1,A.w(A.a([g,B.bs,f,B.bs,A.c("Premium paid "+e+" a share x 100 = "+d,a1,a1,a1,a1,a1,a1,A.l(a1,a1,a7?C.bT:C.bU,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)],q),B.B,a1,B.e,B.i,0,B.p),B.f,a1,a1,new A.p(i,a1,a1,h,a1,a1,B.m),a1,a1,a1,a1,B.bg,a1,a1,1/0),B.N],q))}i=A.E(a0.aCr(a9,"You put in",D.ei(v,!0,!1)),1)
h=D.ei(u,!0,!1)
k.push(A.A(A.a([i,B.aa,A.E(a0.aCs(a9,"Worth now",h,r?C.cI:C.d7),1)],q),B.l,a1,B.e,B.i,0,a1,a1))
k.push(B.N)
i=j?"Premium paid":"Bought at"
i=A.E(a0.aCr(a9,i,D.ei(a3,!0,!1)),1)
if(j){j=J.z(b3.h(0,"priced"),!1)?"no price yet":D.ei(w,!0,!1)
j=a0.aCs(a9,"Premium now",j,r?C.cI:C.d7)}else j=a0.aCr(a9,"Amount",B.h.a2(a4,a4<0.01?6:4)+" "+A.v(b0.h(0,"symbol")))
k.push(A.A(A.a([i,B.aa,A.E(j,1)],q),B.l,a1,B.e,B.i,0,a1,a1))
k.push(B.aN)
k.push(A.cg(new D.eMp(a9,n)))
k.push(B.aj)
j=D.ei(o,!0,!1)
k.push(A.A(A.a([A.E(A.c("Stop loss\n-"+j+" \xb7 at "+D.ei(l<0?0:l,!0,!1),a1,a1,a1,a1,a1,a1,C.fVB,a1,a1,a1),1),A.E(A.c("Take profit\n+"+D.ei(p,!0,!1)+" \xb7 at "+D.ei(a3+p*m,!0,!1),a1,a1,a1,a1,a1,a1,C.fU9,B.dL,a1,a1),1)],q),B.l,a1,B.e,B.i,0,a1,a1))
k.push(B.aj)
q=D.htO(b0.h(0,"entryAt"))
k.push(A.c("Bought "+q,a1,a1,a1,a1,a1,a1,A.l(a1,a1,a7?C.bT:C.bU,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1))
return a0.a25(a9,A.w(k,B.B,a1,B.e,B.i,0,B.p))},
aCo(d,e){var w,v,u,t=this,s=null,r=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),q=r?C.d7:C.cI
q=A.bp(q,s,s,s,s,s,s,s,new A.ba(A.o(999),B.a1),s,s,s)
w=t.r?s:new D.eM5(t,r)
v=A.V(r?B.vM:B.fV,s,s,s,s,s)
q=A.E(new A.a4(s,52,A.di(v,s,A.c(r?"Stop agent":"Start agent",s,s,s,s,s,s,B.mX,s,s,s),w,q),s),3)
w=d.a
v=w?C.cl:B.c
u=w?C.oW:C.oR
w=w?B.c.j(0.92):C.ie
u=A.dm(s,s,w,s,s,s,s,s,s,v,s,s,s,s,new A.ba(A.o(999),B.a1),new A.ax(u,1.5,B.r,-1),s,s,s,s)
w=t.r
v=w?s:t.gcCn()
return new A.C(B.dY,A.A(A.a([q,B.ar,A.E(new A.a4(s,52,A.eo(w?B.LK:C.c7J,s,C.hp6,v,u),s),2)],x.p),B.l,s,B.e,B.i,0,s,s),s)},
bKm(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="every 5 min",h=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),g=e.h(0,"lastTickAt"),f=A.bf(A.v(g==null?"":g))
if(h)w=C.cI
else w=d.a?C.bT:C.bU
g=x.f
v=g.b(e.h(0,"shadow"))?D.dF(e.h(0,"shadow")):j
u=x.g.a(J.t(a0,"trades"))
g=J.cL(u==null?B.bK:u,g)
t=A.B(g,g.$ti.k("L.E"))
s=t.length===0?j:D.dF(B.d.gH(t))
g=v!=null
r=g?"Current trade from":"Last trade from"
if(g)q=A.v(v.h(0,"symbol"))
else if(s==null)q="no trade yet"
else{g=A.v(s.h(0,"asset"))
u=J.z(s.h(0,"decision"),"would buy")?"bought":"sold "+D.ei(D.c5(D.dF(s.h(0,"details")).h(0,"pnl")),!0,!0)
u=g+" ("+u+")"
q=u}g=new D.eLQ(d)
u=d.a
p=u?B.c.j(0.92):C.ie
o=A.o(20)
n=A.K(w.j(0.35),B.r,1)
m=w.j(0.15)
l=A.o(9)
l=A.q(j,A.V(O.QV,w,j,j,j,17),B.f,j,j,new A.p(m,j,j,l,j,j,B.m),j,28,j,j,j,j,j,28)
m=h?"Trades are automatic":"Agent is stopped"
m=A.E(A.c(m,j,j,j,j,j,j,A.l(j,j,u?C.cl:B.c,j,j,j,j,j,j,j,j,13.5,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),1)
k=x.p
m=A.a([A.A(A.a([l,B.aa,m,A.c("Check now only looks",j,j,j,j,j,j,A.l(j,j,u?C.bT:C.bU,j,j,j,j,j,j,j,j,10.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],k),B.l,j,B.e,B.i,0,j,j),B.T],k)
if(h)B.d.u(m,A.a([A.A(A.a([g.$2("Last check",f==null?"not yet":D.M6(D.SZ(f))+" ET"),B.b5,g.$2("Next buy check",D.hR6())],k),B.l,j,B.e,B.i,0,j,j),B.aj,A.A(A.a([g.$2("Checks every market",i),B.b5,g.$2("Open trade exits",i)],k),B.l,j,B.e,B.i,0,j,j),B.aj],k))
else B.d.u(m,A.a([A.c("It makes no trades. Press Start and it checks every market on the day's list every 5 minutes by itself.",j,j,j,j,j,j,A.l(j,j,u?C.bT:C.bU,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j),B.N],k))
m.push(A.A(A.a([g.$2(r,q)],k),B.l,j,B.e,B.i,0,j,j))
return A.q(j,A.w(m,B.B,j,B.e,B.i,0,B.p),B.f,j,j,new A.p(p,j,n,o,j,j,B.m),j,j,j,B.dY,B.bg,j,j,j)},
cMX(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2="entryPrice",b3="exitPrice",b4="exitKind",b5="outValue",b6="todayStats",b7=J.a0(c0),b8=x.g.a(b7.h(c0,"trades"))
if(b8==null)b8=B.bK
w=x.f
b8=J.cL(b8,w)
b8=A.cv(b8,new D.eMO(),b8.$ti.k("L.E"),x.P)
v=A.B(b8,A.a3(b8).k("L.E"))
b8=b9.a
u=x.p
t=A.a([A.c("Trades",b1,b1,b1,b1,b1,b1,A.l(b1,b1,b8?C.cl:B.c,b1,b1,b1,b1,b1,b1,b1,b1,16,b1,b1,B.C,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1),B.N],u)
if(v.length===0){s=A.V(B.h8,b8?C.bT:C.bU,b1,b1,b1,b1)
t.push(new A.C(B.cq,A.A(A.a([s,B.ar,A.E(A.c("No trades yet. Each buy shows what was bought (for a SPY option: strike, expiry and premium) and what was put in; each sell shows the entry and exit price and the win or loss in dollars.",b1,b1,b1,b1,b1,b1,A.l(b1,b1,b8?C.bT:C.bU,b1,b1,b1,b1,b1,b1,b1,b1,12.5,b1,b1,b1,b1,1.3,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1),1)],u),B.l,b1,B.e,B.i,0,b1,b1),b1))}s=J.aL(b0.y?v:A.cD(v,0,A.dw(4,"count",x.S),A.T(v).c))
r=x.N
q=x.z
while(s.A()){p=s.gO(s)
o=J.a0(p)
n=J.z(o.h(p,"decision"),"would buy")
m=o.h(p,"details")
l=w.b(m)?A.a1(m,r,q):A.S(r,q)
if(w.b(l.h(0,"option"))){m=l.h(0,"option")
k=w.b(m)?A.a1(m,r,q):A.S(r,q)}else k=b1
m=k!=null
if(m){j=k.h(0,"strike")
if(!(typeof j=="number")){j=A.cA(A.v(j==null?"":j))
if(j==null)j=0}i="SPY "+D.ei(j,!0,!1)+" call"}else{j=o.h(p,"asset")
i=J.k(j==null?"":j)}if(l.h(0,"amount")==null)h=50
else{j=l.h(0,"amount")
if(typeof j=="number")h=j
else{j=A.cA(A.v(j==null?"":j))
if(j==null)j=0
h=j}}g=l.h(0,"qty")
if(!(typeof g=="number")){j=A.cA(A.v(g==null?"":g))
g=j==null?0:j}f=l.h(0,"pnl")
if(!(typeof f=="number")){j=A.cA(A.v(f==null?"":f))
f=j==null?0:j}e=l.h(0,b2)!=null
d=l.h(0,b2)
if(!(typeof d=="number")){j=A.cA(A.v(d==null?"":d))
d=j==null?0:j}if(l.h(0,b3)==null){j=o.h(p,"price")
if(typeof j=="number")a0=j
else{j=A.cA(A.v(j==null?"":j))
if(j==null)j=0
a0=j}}else{j=l.h(0,b3)
if(typeof j=="number")a0=j
else{j=A.cA(A.v(j==null?"":j))
if(j==null)j=0
a0=j}}if(m)if(n)a1="expires "+D.aSf(k.h(0,"expiry"))+" \xb7 premium "+D.ei(d,!0,!1)+" x 100"
else{m=D.ei(d,!0,!1)
j=D.ei(a0,!0,!1)
a2=o.h(p,"reason")
a2=J.k(a2==null?"":a2)
a3=B.a.c6(a2,"(")
a1="premium "+m+" to "+j+" \xb7 "+B.a.i(a3>0?B.a.av(a2,0,a3):a2)}else if(n){if(g===0)m=""
else m=B.h.a2(g,g<0.01?6:4)+" at "
if(e)j=d
else{j=o.h(p,"price")
if(!(typeof j=="number")){j=A.cA(A.v(j==null?"":j))
if(j==null)j=0}}a1=m+D.ei(j,!0,!1)}else{m=e?D.ei(d,!0,!1)+" to ":"at "
j=D.ei(a0,!0,!1)
a2=o.h(p,"reason")
a2=J.k(a2==null?"":a2)
a3=B.a.c6(a2,"(")
a1=m+j+" \xb7 "+B.a.i(a3>0?B.a.av(a2,0,a3):a2)}a4=f>=0
if(n)a5=B.ci
else a5=a4?C.cI:C.d7
m=b8?C.oW:C.oR
j=a5.j(0.14)
a2=new A.aO(13,13)
j=A.q(b1,A.V(n?B.u4:B.qf,a5,b1,b1,b1,20),B.f,b1,b1,new A.p(j,b1,b1,new A.bc(a2,a2,a2,a2),b1,b1,B.m),b1,40,b1,b1,b1,b1,b1,40)
a2=n?"Bought":"Sold"
a6=b8?C.cl:B.c
a2=A.c(a2+" "+i,b1,b1,b1,b1,b1,b1,new A.H(!0,a6,b1,b1,b1,b1,14,B.C,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)
a6=b8?C.bT:C.bU
a2=A.a([a2,B.bs,A.c(a1,b1,2,B.a2,b1,b1,b1,new A.H(!0,a6,b1,b1,b1,b1,11.5,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u)
a6=!n
if(a6&&l.h(0,b4)!=null){a7=A.v(l.h(0,b4))
a8=J.z(l.h(0,"flat"),!0)?" \xb7 flat":""
a9=a4?C.cI:C.d7
a2.push(A.c("Exit: "+a7+a8,b1,b1,b1,b1,b1,b1,new A.H(!0,a9,b1,b1,b1,b1,11,B.C,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}p=o.h(p,"et_time")
p=J.k(p==null?"":p)
o=b8?C.bT:C.bU
a2.push(A.c(p,b1,b1,b1,b1,b1,b1,new A.H(!0,o,b1,b1,b1,b1,10.5,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))
p=A.w(a2,B.B,b1,B.e,B.i,0,B.p)
if(n)o="-"+D.ei(h,!0,!1)
else{if(l.h(0,b5)==null)o=h+f
else{o=l.h(0,b5)
if(!(typeof o=="number")){o=A.cA(A.v(o==null?"":o))
if(o==null)o=0}}o="+"+D.ei(o,!0,!1)}a2=b8?C.cl:B.c
o=A.a([A.c(o,b1,b1,b1,b1,b1,b1,new A.H(!0,a2,b1,b1,b1,b1,14,B.C,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u)
if(a6){a2=D.ei(f,!0,!0)
if(l.h(0,"pct")==null)a6=""
else{a6=l.h(0,"pct")
if(!(typeof a6=="number")){a6=A.cA(A.v(a6==null?"":a6))
if(a6==null)a6=0}a6=a6>=0?"+":""
a7=l.h(0,"pct")
if(!(typeof a7=="number")){a7=A.cA(A.v(a7==null?"":a7))
if(a7==null)a7=0}a7=" ("+a6+B.h.a2(a7,2)+"%)"
a6=a7}a7=a4?C.cI:C.d7
o.push(A.c(a2+a6,b1,b1,b1,b1,b1,b1,new A.H(!0,a7,b1,b1,b1,b1,12,B.C,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}if(n){a2=b8?C.bT:C.bU
o.push(A.c("put in",b1,b1,b1,b1,b1,b1,new A.H(!0,a2,b1,b1,b1,b1,11,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}t.push(A.q(b1,new A.c_(B.aJ,B.e,B.i,B.l,b1,B.p,b1,0,A.a([j,B.bd,new A.bu(1,B.b9,p,b1),B.aa,A.w(o,B.ds,b1,B.e,B.i,0,B.p)],u),b1),B.f,b1,b1,new A.p(b1,b1,new A.bE(B.a1,B.a1,new A.ax(m,1,B.r,-1),B.a1),b1,b1,b1,B.m),b1,b1,b1,b1,B.jE,b1,b1,b1))}s=v.length
if(s>4)t.push(A.at(A.bG(!1,A.c(b0.y?"Show less":"Show all ("+s+")",b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,!0,b1,b1,b1,new D.eMP(b0),b1,b1),b1,b1,b1))
if(w.b(b7.h(c0,b6))){w=D.dF(b7.h(c0,b6)).h(0,"flat")
w=A.v(w==null?0:w)
b7=D.dF(b7.h(c0,b6)).h(0,"closed")
b7=A.v(b7==null?0:b7)
b7=A.c("Flat trades today: "+w+" of "+b7+" closed",b1,b1,b1,b1,b1,b1,A.l(b1,b1,b8?C.cl:B.c,b1,b1,b1,b1,b1,b1,b1,b1,12.5,b1,b1,B.C,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)
B.d.u(t,A.a([B.N,b7,A.c("A flat trade closed between -$1 and +$1.",b1,b1,b1,b1,b1,b1,A.l(b1,b1,b8?C.bT:C.bU,b1,b1,b1,b1,b1,b1,b1,b1,11,b1,b1,b1,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u))}return b0.a25(b9,A.w(t,B.B,b1,B.e,B.i,0,B.p))},
bHv(d){var w,v,u=this,t=null,s=u.x,r=u.e
r=s?r:J.Er(r,4).d7(0)
s=d.a
w=A.c("Agent activity",t,t,t,t,t,t,A.l(t,t,s?C.cl:B.c,t,t,t,t,t,t,t,t,16,t,t,B.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
v=x.p
v=A.a([A.A(A.a([w,B.aW,A.c("newest first",t,t,t,t,t,t,A.l(t,t,s?C.bT:C.bU,t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v),B.l,t,B.e,B.i,0,t,t),B.aj],v)
if(J.ch(u.e))v.push(new A.C(B.fd,A.c("Nothing yet. A new line appears with every automatic check (every 5 minutes).",t,t,t,t,t,t,A.l(t,t,s?C.bT:C.bU,t,t,t,t,t,t,t,t,12.5,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),t))
for(s=J.aL(r);s.A();)v.push(u.cad(d,s.gO(s)))
if(J.ab(u.e)>4){if(u.x)s=u.w?"Show older":"Show less"
else s="Show all"
v.push(A.at(A.bG(!1,A.c(s,t,t,t,t,t,t,t,t,t,t),t,t,!0,t,t,t,new D.eLP(u),t,t),t,t,t))}return u.a25(d,A.w(v,B.B,t,B.e,B.i,0,B.p))},
cad(d,e){var w,v,u,t,s,r=null,q="price",p=J.a0(e),o=p.h(e,"decision"),n=J.k(o==null?"":o)
A:{if("would buy"===n){o=C.cI
break A}if("would sell"===n){o=B.bI
break A}if("hold"===n){o=B.b4
break A}if("day start"===n||"day end"===n){o=B.ci
break A}if("start"===n){o=C.cI
break A}if("stop"===n){o=C.d7
break A}if(J.z(p.h(e,"kind"),"error"))o=C.d7
else o=d.a?C.bT:C.bU
break A}w=p.h(e,"fast_ma")!=null&&p.h(e,"slow_ma")!=null
v=A.q(r,r,B.f,r,r,new A.p(o,r,r,r,r,r,B.a6),r,8,r,I.PF,r,r,r,8)
u=n==="hold"?"Still holding":D.hOl(n)
t=x.p
o=A.a([A.c(u,r,r,r,r,r,r,A.l(r,r,o,r,r,r,r,r,r,r,r,12.5,r,r,B.C,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t)
if(J.z(D.dF(p.h(e,"details")).h(0,"by"),"cron"))B.d.u(o,A.a([B.b5,A.c("automatic",r,r,r,r,r,r,A.l(r,r,d.a?C.bT:C.bU,r,r,r,r,r,r,r,r,10,r,r,B.O,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t))
o.push(B.aW)
u=p.h(e,"et_time")
u=D.hvK(J.k(u==null?"":u))
s=d.a
o.push(A.c(u,r,r,r,r,r,r,A.l(r,r,s?C.bT:C.bU,r,r,r,r,r,r,r,r,10.5,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r))
o=A.A(o,B.l,r,B.e,B.i,0,r,r)
u=p.h(e,"reason")
u=D.hOl(J.k(u==null?"":u))
o=A.a([o,A.c(u,r,r,r,r,r,r,A.l(r,r,s?C.cl:B.c,r,r,r,r,r,r,r,r,12.5,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r)],t)
if(p.h(e,q)!=null||w){u=A.a([],x.s)
if(p.h(e,"asset")!=null&&p.h(e,q)!=null)u.push(A.v(p.h(e,"asset"))+" "+D.ei(D.c5(p.h(e,q)),!0,!1))
if(w)u.push("fast "+B.h.a2(D.c5(p.h(e,"fast_ma")),2)+" \xb7 slow "+B.h.a2(D.c5(p.h(e,"slow_ma")),2))
p=B.d.aL(u,"  \xb7  ")
o.push(A.c(p,r,r,r,r,r,r,A.l(r,r,s?C.bT:C.bU,r,r,r,r,r,r,r,r,10.5,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r))}return new A.C(B.Di,A.A(A.a([v,B.ar,A.E(A.w(o,B.B,r,B.e,B.i,0,B.p),1)],t),B.B,r,B.e,B.i,0,r,r),r)},
cBi(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.c
k.toString
k=A.R(k).aIQ(B.L)
w=d.a
v=w?C.cl:B.c
u=w?C.bT:C.bU
t=A.V(C.bYd,B.b4,l,l,l,l)
s=x.p
r=A.A(A.a([new A.cZ(1,B.c6,A.c("The rules it follows",l,l,l,l,l,l,A.l(l,l,w?C.cl:B.c,l,l,l,l,l,l,l,l,14.5,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l),B.aa,A.aA(l,A.q(l,C.fyG,B.f,l,l,new A.p(l,l,l,A.o(999),l,B.ua,B.m),l,l,l,l,B.hj,l,l,l),B.y,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,this.gcoK(),l,l,l,l,l,l,!1,B.a4)],s),B.l,l,B.e,B.i,0,l,l)
q=A.c("Read-only, set in the code",l,l,l,l,l,l,A.l(l,l,w?C.bT:C.bU,l,l,l,l,l,l,l,l,11.5,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
p=A.a([],s)
o=x.g.a(J.t(e,"rules"))
o=J.aL(o==null?B.bK:o)
while(o.A()){n=J.k(o.gO(o))
m=w?C.cl:B.c
p.push(new A.C(C.bGL,new A.c_(B.aJ,B.e,B.i,B.B,l,B.p,l,0,A.a([C.eLQ,B.aa,new A.bu(1,B.b9,A.c(n,l,l,l,l,l,l,new A.H(!0,m,l,l,l,l,12.5,l,l,l,l,l,1.35,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],s),l),l))}return this.aCn(d,new A.o5(k,A.aE(!1,B.a3,!0,l,N.hnY(l,p,V.ap_,l,u,v,!1,t,l,q,B.h5,r),B.f,l,0,l,l,l,l,l,B.hU),l),B.ag)},
aCn(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.ie,t=A.o(24)
return A.q(w,e,B.f,w,w,new A.p(u,w,A.K(v?B.c:C.ni,B.r,1),t,A.a([new A.ac(0,B.G,d.gIV(),B.dw,24)],x.V),w,B.m),w,w,w,B.dY,f,w,w,w)},
a25(d,e){return this.aCn(d,e,B.bR)},
aif(d,e,f){var w=null,v=f.j(0.12),u=A.o(16),t=A.K(f.j(0.45),B.r,1),s=A.V(B.Rj,f,w,w,w,20)
return A.q(w,A.A(A.a([s,B.ar,A.E(A.c(e,w,w,w,w,w,w,A.l(w,w,d.a?C.cl:B.c,w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.l,w,B.e,B.i,0,w,w),B.f,w,w,new A.p(v,w,t,u,w,w,B.m),w,w,w,B.dY,B.bg,w,w,w)},
b5p(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.ie,t=A.K(v?B.c:C.ni,B.r,1)
return A.aE(!1,B.a3,!0,w,A.aN(!1,w,!0,A.q(w,A.V(e,v?C.cl:B.c,w,w,w,18),B.f,w,w,new A.p(w,w,t,w,w,w,B.a6),w,40,w,w,w,w,w,40),B.cz,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cz,w,w,B.ai)},
bb3(d,e,f,g,h){var w,v,u,t,s,r,q,p=null
if(f){w=d.a
v=w?C.na:B.c
u=v
v=w
w=u}else{w=d.a
v=w?C.OH:C.Ow
u=v
v=w
w=u}t=A.o(999)
s=x.p
r=A.a([],s)
if(h!=null){if(f)q=v?B.c:C.na
else q=v?C.bT:C.bU
B.d.u(r,A.a([A.V(h,q,p,p,p,14),B.da],s))}if(f)v=v?B.c:C.na
else v=v?C.bT:C.bU
r.push(A.c(e,p,p,p,p,p,p,A.l(p,p,v,p,p,p,p,p,p,p,p,11.5,p,p,B.O,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
return A.aA(p,A.cY(p,A.A(r,B.l,p,B.e,B.P,0,p,p),p,p,B.b0,new A.p(w,p,p,t,p,p,B.m),B.eM,p,p,p,p,X.a2o,p,p,p),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,p,p,p,p,p,p,!1,B.a4)},
cDn(d,e,f,g){return this.bb3(d,e,f,g,null)},
aA6(d,e,f){var w=null,v=A.q(w,w,B.f,w,w,new A.p(e,w,w,A.o(2),w,w,B.m),w,3,w,w,w,w,w,14)
return A.A(A.a([v,B.dU,A.c(f,w,w,w,w,w,w,A.l(w,w,d.a?C.bT:C.bU,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.P,0,w,w)},
aCq(d,e){var w=null,v=e.j(0.14),u=A.o(999)
return A.q(w,A.c(d,w,w,w,w,w,w,A.l(w,w,e,w,w,w,w,w,w,w,w,10,w,w,B.u,w,w,!0,w,0.6,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.p(v,w,w,u,w,w,B.m),w,w,w,w,B.f9,w,w,w)},
aCs(d,e,f,g){var w=null,v=d.a,u=v?C.r9:C.ra,t=A.o(16),s=A.c(e,w,w,w,w,w,w,A.l(w,w,v?C.bT:C.bU,w,w,w,w,w,w,w,w,11.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(g==null)v=v?C.cl:B.c
else v=g
return A.q(w,A.w(A.a([s,B.cR,new A.da(B.dn,B.a5,B.f,A.c(f,w,w,w,w,w,w,A.l(w,w,v,w,w,w,w,w,w,w,w,16,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(u,w,w,t,w,w,B.m),w,w,w,w,B.bg,w,w,w)},
aCr(d,e,f){return this.aCs(d,e,f,null)},
cQ_(d){var w=A.v(d==null?"":d),v=A.bf(w.length>=19?B.a.av(w,0,19):"")
if(v==null)return""
return" \xb7 opens "+B.U3[A.m2(v)-1]+" "+D.M6(v)+" ET"}}
D.Rs.prototype={}
D.a0c.prototype={
R(){return new D.bgb()}}
D.bgb.prototype={
aCp(d,e){var w=this,v=w.a.c.length,u=B.n.D(B.h.bb(d.a/e*v),0,v-1)
if(u!==w.d)w.l(new D.cZV(w,u))},
C(d){return A.cg(new D.d_3(this))}}
D.bgc.prototype={
a6(e2,e3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5=this,d6=null,d7={},d8=e3.b,d9=d8-18,e0=x.u,e1=A.a([],e0)
for(w=d5.d,v=w.length,u=0;t=w.length,u<t;w.length===v||(0,A.I)(w),++u){s=w[u]
t=J.a0(s)
r=t.h(s,"h")
if(!(typeof r=="number")){r=A.cA(A.v(r==null?"":r))
if(r==null)r=0}t=t.h(s,"l")
if(!(typeof t=="number")){t=A.cA(A.v(t==null?"":t))
if(t==null)t=0}B.d.u(e1,A.a([r,t],e0))}v=d5.r
if(v)for(u=0;u<w.length;w.length===t||(0,A.I)(w),++u){s=w[u]
r=A.a([],e0)
q=J.a0(s)
if(q.h(s,"f")!=null){p=q.h(s,"f")
if(!(typeof p=="number")){p=A.cA(A.v(p==null?"":p))
if(p==null)p=0}r.push(p)}if(q.h(s,"s")!=null){q=q.h(s,"s")
if(!(typeof q=="number")){q=A.cA(A.v(q==null?"":q))
if(q==null)q=0}r.push(q)}B.d.u(e1,r)}e0=d5.w
t=e0>0
if(t)e1.push(e0)
d7.a=B.d.eL(e1,B.pL)
o=d7.b=B.d.eL(e1,B.oH)
e1=d7.a
if(o-e1<1e-9){r=d7.b=o+1
e1=d7.a=e1-1
n=r
r=e1
e1=n}else{r=e1
e1=o}m=(e1-r)*0.1
d7.a=r-m
d7.b=e1+m
l=w.length
e1=t?D.ei(e0,!0,!1):""
r=d5.e.a
q=r?B.c.j(0.92):C.ie
p=d5.b
k=A.h2(d6,B.cK,d6,d6,d6,A.cX(d6,d6,d6,d6,d6,d6,d6,d6,d6,A.l(d6,d6,q,d6,d6,d6,d6,d6,p,d6,d6,9.5,d6,d6,B.C,d6,d6,!0,d6,d6,d6,d6,d6,d6,d6,d6),e1),B.a8,B.cb,d6,B.e8,B.cc)
k.eO()
j=t?k.b.c+12:0
e1=e3.a
i=e1-j
h=i/l
g=new D.d_4(h)
f=new D.d_6(d7,d9)
$.U()
e=A.M()
e.r=(r?C.oW:C.oR).j(0.7).gp(0)
e.c=1
for(d=1;d<=3;++d){a0=d9*d/4
for(a1=0;a1<i;a1+=6)e2.ag(new A.m(a1,a0),new A.m(a1+2,a0),e)}q=A.a([],x.w)
for(a2=w.length,u=0;u<w.length;w.length===a2||(0,A.I)(w),++u){a3=J.t(w[u],"t")
q.push(A.bf(A.v(a3==null?"":a3)))}a4=A.a([],x.T)
for(a2=d5.c,a3=a2.length,a5=l-1,u=0;u<a2.length;a2.length===a3||(0,A.I)(a2),++u){a6=a2[u]
a7=!0
if(q.length!==0)if(B.d.gH(q)!=null){a8=a6.a
a9=B.d.gH(q)
b0=a8.a
if(b0>=a9.gbs())a7=b0===a9.gbs()&&a8.b<a9.gcA()}if(a7)continue
for(a7=a6.a,b1=-1,d=0;d<l;++d){b2=q[d]
if(b2!=null){a8=b2.a
if(a8<=a7.gbs())a8=a8===a7.gbs()&&b2.b>a7.gcA()
else a8=!0
a8=!a8}else a8=!1
if(a8)b1=d}b3=B.d.gal(q)
if(b1>=0){a8=!1
if(b1===a5)if(b3!=null){a8=b3.gbs()
a8=B.n.ao(a7.b-b3.gcA()+1000*(a7.a-a8),6e7)>30
a7=a8}else a7=a8
else a7=a8}else a7=!0
if(a7)continue
a4.push(new A.y(b1,a6))}for(q=a4.length,a2=h*0.3,u=0;u<a4.length;a4.length===q||(0,A.I)(a4),++u){a3=a4[u]
a1=g.$1(a3.a)
$.U()
b4=new A.ar(B.V,B.S,B.X,B.Y,B.W)
b4.r=a3.b.d.j(0.75).gp(0)
b4.c=Math.min(2,Math.max(1,a2))
for(b5=12;b5<d9;b5+=7)e2.ag(new A.m(a1,b5),new A.m(a1,Math.min(d9,b5+3.5)),b4)}if(v){v=new D.d_5(d5,l,g,f,e2)
v.$2("s",B.b4)
v.$2("f",B.bI)}for(v=Math.max(2,h*0.62)/2,q=d5.x,a2=q!=null,d=0;d<l;++d){s=w[d]
a3=J.a0(s)
b6=a3.h(s,"o")
if(!(typeof b6=="number")){a7=A.cA(A.v(b6==null?"":b6))
b6=a7==null?0:a7}b7=a3.h(s,"c")
if(!(typeof b7=="number")){a7=A.cA(A.v(b7==null?"":b7))
b7=a7==null?0:a7}b8=a3.h(s,"h")
if(!(typeof b8=="number")){a7=A.cA(A.v(b8==null?"":b8))
b8=a7==null?0:a7}b9=a3.h(s,"l")
if(!(typeof b9=="number")){a3=A.cA(A.v(b9==null?"":b9))
b9=a3==null?0:a3}c0=b7>=b6?C.cI:E.i3
c1=a2&&q!==d
$.U()
c2=new A.ar(B.V,B.S,B.X,B.Y,B.W)
c2.r=(c1?c0.j(0.45):c0).gp(0)
a3=g.$1(d)
a7=f.$1(b8)
a8=g.$1(d)
a9=f.$1(b9)
c2.c=1.4
e2.ag(new A.m(a3,a7),new A.m(a8,a9),c2)
c3=f.$1(Math.max(b6,b7))
c4=f.$1(Math.min(b6,b7))
a9=A.bx(new A.a5(g.$1(d)-v,c3,g.$1(d)+v,Math.max(c4,c3+1.5)),B.hJ)
c2.b=B.S
e2.aq(a9,c2)}if(t){v=f.$1(e0)
d5.bRP(e2,v,i,(r?C.cl:B.c).j(0.45),"")
e0=f.$1(e0)
v=k.b.a.c
v=v.gb5(v)
t=k.b.a.c
c5=J.a5F(e0,v/2+2,d9-t.gb5(t)/2-2)
t=i+3
v=k.b.a.c
v=c5-v.gb5(v)/2-2
e0=k.b
a3=e0.c
e0=e0.a.c
e0=A.bx(new A.a5(t,v,t+(a3+8),v+(e0.gb5(e0)+4)),B.ps)
$.U()
v=A.M()
v.r=(r?C.cl:B.c).j(0.85).gp(0)
e2.aq(e0,v)
e0=k.b.a.c
k.a6(e2,new A.m(i+7,c5-e0.gb5(e0)/2))}for(e0=a4.length,v=x.v,c6=0,u=0;u<a4.length;a4.length===e0||(0,A.I)(a4),++u){t=a4[u]
a6=t.b
a1=g.$1(t.a)
c3=1+B.n.F(c6,2)*12;++c6
t=$.U()
a3=A.a([],v)
c7=new A.aK(t.r,B.ak,d6,d6,a3)
a3.push(new A.b0(a1-5,c3))
c7.ac()
t=new A.aq(a1+5,c3)
a3.push(t)
a7=c7.f
if(a7!=null)t.aj(a7)
c7.ac()
t=new A.aq(a1,c3+9)
a3.push(t)
a7=c7.f
if(a7!=null)t.aj(a7)
c7.ac()
t=new A.bA()
a3.push(t)
a3=c7.f
if(a3!=null)t.aj(a3)
c7.ac()
t=new A.ar(B.V,B.S,B.X,B.Y,B.W)
a3=a6.d
t.r=a3.gp(0)
e2.ae(c7,t)
c8=new A.iV(new A.eI(a6.c,d6,d6,B.cW,d6,d6,d6,d6,d6,d6,new A.H(!0,a3,d6,p,d6,d6,10,B.C,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6)),B.a8,B.cb,new A.k4(1),d6,d6,d6,d6,B.cc,d6,B.cK)
c8.eO()
t=a1+7
a3=c8.b.c
t=t+a3<=i?t:a1-7-a3
c8.a6(e2,new A.m(t,c3-1))}c8=A.h2(d6,B.cK,d6,d6,d6,d6,B.a8,B.cb,d6,B.e8,B.cc)
for(e0=[0,l/3|0,B.n.ao(2*l,3),a5],v=e0.length,d8-=13,u=0;u<v;++u){d=e0[u]
t=J.t(w[d],"t")
b2=A.bf(A.v(t==null?"":t))
if(b2==null)continue
t=D.M6(D.SZ(b2))
a3=r?C.bT:C.bU
c8.sb1(0,new A.eI(t,d6,d6,B.cW,d6,d6,d6,d6,d6,d6,new A.H(!0,a3,d6,p,d6,d6,10,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6)))
c8.eO()
t=g.$1(d)
a3=c8.b.c
c8.a6(e2,new A.m(B.h.D(t-a3/2,0,e1-a3),d8))}if(a2&&q<l){s=w[q]
a1=g.$1(q)
d8=J.a0(s)
c9=f.$1(D.c5(d8.h(s,"c")))
$.U()
d0=A.M()
d0.r=(r?C.cl:B.c).j(0.5).gp(0)
d0.c=1
for(b5=0;b5<d9;b5+=6)e2.ag(new A.m(a1,b5),new A.m(a1,b5+3),d0)
$.U()
e0=A.M()
e0.r=(r?B.c.j(0.92):C.ie).gp(0)
e2.P(new A.m(a1,c9),6,e0)
e0=A.M()
e0.r=(r?C.cl:B.c).gp(0)
e0.b=B.ae
e0.c=2.5
e2.P(new A.m(a1,c9),6,e0)
e0=d8.h(s,"t")
b2=A.bf(A.v(e0==null?"":e0))
e0=b2==null?"":D.M6(D.SZ(b2))+" ET\n"
d8=D.ei(D.c5(d8.h(s,"c")),!0,!1)
c8.sb1(0,A.cX(d6,d6,d6,d6,d6,d6,d6,d6,d6,A.l(d6,d6,r?B.c:C.na,d6,d6,d6,d6,d6,p,d6,d6,11.5,d6,d6,B.C,d6,1.3,!0,d6,d6,d6,d6,d6,d6,d6,d6),e0+d8))
c8.sE_(0,B.K)
c8.eO()
d8=c8.b
d1=d8.c+18
d8=d8.a.c
d2=d8.gb5(d8)+10
d3=B.h.D(a1-d1/2,0,e1-d1)
d4=Math.max(0,c9-d2-14)
e1=A.bx(new A.a5(d3,d4,d3+d1,d4+d2),B.hV)
d8=A.M()
d8.r=(r?C.na:B.c).gp(0)
e2.aq(e1,d8)
c8.a6(e2,new A.m(d3+9,d4+5))}},
bRQ(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
$.U()
w=A.M()
w.r=g.gp(0)
w.c=1.2
for(v=0;v<f;v+=7)d.ag(new A.m(v,e),new A.m(v+3.5,e),w)
if(h.length===0)return
u=A.h2(m,B.cK,m,m,m,A.cX(m,m,m,m,m,m,m,m,m,A.l(m,m,B.c,m,m,m,m,m,this.b,m,m,10,m,m,B.C,m,m,!0,m,m,m,m,m,m,m,m),h),B.a8,B.cb,m,B.e8,B.cc)
u.eO()
t=u.b
s=t.c+12
t=t.a.c
r=t.gb5(t)+6
q=i?0:f-s
t=e-r/2
p=A.bx(new A.a5(q,t,q+s,t+r),B.qz)
$.U()
o=A.M()
if(i)n=F.qZ
else n=this.e.a?C.na:B.c
o.r=n.gp(0)
d.aq(p,o)
u.a6(d,new A.m(q+6,t+3))},
bRP(d,e,f,g,h){return this.bRQ(d,e,f,g,h,!1)},
aE(d){var w=this
return d.d!==w.d||d.x!=w.x||d.r!==w.r||d.w!==w.w||d.e.a!==w.e.a||d.c!==w.c}}
D.byh.prototype={
a6(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(l.length<2)return
w=A.T(l).k("O<1,F>")
v=A.B(new A.O(l,new D.fny(),w),w.k("aj.E"))
u=B.d.eL(v,B.pL)
t=B.d.eL(v,B.oH)-u
if(t<1e-9)t=1
l=$.U()
w=A.a([],x.v)
s=new A.aK(l.r,B.ak,m,m,w)
for(l=e.a,r=e.b,q=0;p=v.length,q<p;++q){p=q/(p-1)*l
o=r-(v[q]-u)/t*r
if(q===0){p=new A.b0(p,o)
w.push(p)
o=s.f
if(o!=null)p.aj(o)
s.ac()}else{p=new A.aq(p,o)
w.push(p)
o=s.f
if(o!=null)p.aj(o)
s.ac()}}n=A.A3(s)
n.E(new A.aq(l,r))
n.E(new A.aq(0,r))
n.E(new A.bA())
$.U()
w=A.M()
p=this.c
w.san(new A.a7(B.aY,B.b2,B.w,A.a([p.j(0.25),p.j(0)],x.O),m,m).aB(0,new A.a5(0,0,0+l,0+r)))
d.ae(n,w)
w=A.M()
w.r=p.gp(0)
w.b=B.ae
w.c=1.8
w.e=B.dR
d.ae(s,w)
w=B.d.gal(v)
o=A.M()
o.r=p.gp(0)
d.P(new A.m(l,r-(w-u)/t*r),3,o)},
aE(d){return d.b!==this.b||!d.c.B(0,this.c)}}
D.ze.prototype={}
D.RY.prototype={
gIV(){return this.a?B.ci.j(0.08):B.v.j(0.35)}}
D.Pd.prototype={
R(){return new D.aHC(A.a([],x.t))}}
D.aHC.prototype={
Y(){var w=this
w.a5()
w.a.toString
w.BJ()
w.C5()
w.x=A.d5(B.m6,new D.ecr(w))},
t(){var w=this.x
if(w!=null)w.a3(0)
this.a4()},
BJ(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$BJ=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$BJ)
case 7:q=e
n=r.a.c
p=A.aX(J.t(q.a,"ngmy_signal_grid_fast_"+n))
if(p==null||r.c==null||r.d!=null){w=1
break}o=A.a1(x.f.a(B.R.aM(0,p,null)),x.N,x.z)
r.l(new D.ebU(r,o))
t=2
w=6
break
case 4:t=3
l=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$BJ,v)},
C5(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$C5=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=x.N
l=x.z
w=3
return A.b(A.he(A.a([A.fN(A.J(["action","fsStatus","system",r.a.c],m,l),!1,!1,!1,!1,B.xc),A.fN(A.J(["action","fsLog","system",r.a.c,"limit",30],m,l),!1,!1,!1,!1,B.m6)],x.o),x.h),$async$C5)
case 3:k=e
l=J.a0(k)
q=l.h(k,0)
o=l.h(k,1)
if(r.c==null){w=1
break}r.l(new D.ec8(r,q,o))
w=q!=null&&J.z(J.t(q,"ok"),!0)?4:5
break
case 4:t=7
w=10
return A.b(A.aB(),$async$C5)
case 10:p=e
w=11
return A.b(p.aA("String","ngmy_signal_grid_fast_"+r.a.c,B.R.ar(A.J(["s",q,"log",r.e],m,x.K),null)),$async$C5)
case 11:t=2
w=9
break
case 7:t=6
j=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$C5,v)},
zM(d){return this.cEf(d)},
cEf(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$zM=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
t.l(new D.ece(t,d))
w=3
return A.b(A.fN(A.J(["action","fsSet","system",t.a.c,"enabled",d],x.N,x.z),!1,!1,!1,!1,B.xc),$async$zM)
case 3:s=f
if(t.c==null){w=1
break}t.l(new D.ecf(t,s,r))
case 1:return A.h(u,v)}})
return A.i($async$zM,v)},
C(c3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0="brakePaused",b1="enabled",b2="entryPrice",b3="weekendNote",b4="pnlSum",b5="brakeNote",b6=A.R(c3).ax.a===B.de,b7=new D.RY(b6),b8=a8.a.c==="options"?"Options":"Scalper",b9=a8.d,c0=D.dF(b9==null?a9:b9.h(0,"state")),c1=J.z(c0.h(0,b0),!0),c2=J.z(c0.h(0,b1),!0)&&!c1
b9=b6?C.tl:C.tj
w=b6?C.tl:C.tj
w=A.a([w,b6?C.OA:C.Os],x.O)
v=a8.a27(b7,B.eI,new D.ecp(c3))
u=a8.a.c==="options"
t=u?B.aB:B.as
s=A.o(11)
t=A.q(a9,A.V(u?B.fU:B.rz,B.c,a9,a9,a9,20),B.f,a9,a9,new A.p(t,a9,a9,s,a9,a9,B.m),a9,34,a9,a9,a9,a9,a9,34)
u=A.c(b8,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.cl:B.c,a9,a9,a9,a9,a9,a9,a9,a9,17,a9,a9,B.C,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
s=x.p
u=A.a([v,B.ar,t,B.ar,A.E(A.w(A.a([u,A.c("Fast system",a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.i,0,B.p),1)],s)
if(a8.d!=null){if(c1)v=C.d7
else if(c2)v=C.cI
else v=b6?C.bT:C.bU
v=v.j(0.14)
t=A.o(999)
if(c1)r="Paused"
else r=c2?"Running":"Stopped"
if(c1)q=C.d7
else if(c2)q=C.cI
else q=b6?C.bT:C.bU
u.push(A.q(a9,A.c(r,a9,a9,a9,a9,a9,a9,A.l(a9,a9,q,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,B.C,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),B.f,a9,a9,new A.p(v,a9,a9,t,a9,a9,B.m),a9,a9,a9,a9,B.h3,a9,a9,a9))}u.push(B.aa)
u.push(a8.a27(b7,B.nt,a8.r?a9:new D.ecq(a8)))
v=A.A(u,B.l,a9,B.e,B.i,0,a9,a9)
if(a8.f)b6=B.l7
else{u=a8.d
if(u==null){b6=a8.w
b6=A.a([a8.Si(b7,b6==null?"Nothing to show yet.":b6,B.b4)],s)}else{c0=D.dF(u.h(0,"state"))
t=x.f
p=t.b(c0.h(0,"shadow"))?D.dF(c0.h(0,"shadow")):a9
r=A.a([],s)
if(p!=null){q=D.dF(c0.h(0,"mark"))
o=t.b(p.h(0,"option"))?D.dF(p.h(0,"option")):a9
t=p.h(0,"entryAt")
n=A.bf(A.v(t==null?"":t))
t=p.h(0,"maxHold")
m=B.h.L(D.c5(t==null?30:t))
l=n==null?a9:n.bN(A.dy(0,0,0,0,m,0).a)
k=D.c5(q.h(0,"pnl"))
t=a8.a.c==="options"?B.aB:B.as
j=A.c("OPEN TRADE",a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,10.5,a9,a9,B.u,a9,a9,!0,a9,0.8,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=A.A(A.a([j,B.aW,new D.aCp(l,a8.a.c==="options"?B.aB:B.as,a9)],s),B.l,a9,B.e,B.i,0,a9,a9)
i=o!=null
if(i){h=A.v(p.h(0,"symbol"))
g=D.ei(D.c5(o.h(0,"strike")),!0,!1)
f=o.h(0,"right")
h=h+" "+g+" "+A.v(f==null?"call":f)+" \xb7 expires "+D.aSf(o.h(0,"expiry"))}else h=A.v(p.h(0,"symbol"))
h=A.c(h,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.cl:B.c,a9,a9,a9,a9,a9,a9,a9,a9,17,a9,a9,B.C,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
if(i){i=D.ei(D.c5(p.h(0,b2)),!0,!1)
g=D.ei(D.c5(q.h(0,"cost")),!0,!1)
q=J.z(q.h(0,"priced"),!1)?"no price yet":D.ei(D.c5(q.h(0,"price")),!0,!1)
q="Premium paid "+i+" x 100 = "+g+" \xb7 now "+q}else q="$"+B.h.a2(D.c5(q.h(0,"cost")),0)+" bought at "+D.ei(D.c5(p.h(0,b2)),!0,!1)+" \xb7 now "+D.ei(D.c5(q.h(0,"price")),!0,!1)
q=A.c(q,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
i=D.ei(k,!0,!0)
g=k>=0
i=A.c(i,a9,a9,a9,a9,a9,a9,A.l(a9,a9,g?C.cI:C.d7,a9,a9,a9,a9,a9,a9,a9,a9,26,a9,a9,B.u,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
g=g?"winning right now":"losing right now"
i=A.A(A.a([i,B.aa,A.c(g,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.l,a9,B.e,B.i,0,a9,a9)
g=D.htO(p.h(0,"entryAt"))
f=l==null?"":" \xb7 max hold "+m+" min, closes by "+D.M6(D.SZ(l.aa()))+" ET"
e=p.h(0,"tpUsd")==null?"":" \xb7 take profit +"+D.ei(D.c5(p.h(0,"tpUsd")),!0,!1)+" / stop -"+D.ei(D.c5(p.h(0,"slUsd")),!0,!1)
r.push(a8.b5o(b7,t,A.w(A.a([j,B.N,h,B.bs,q,B.aj,i,A.c("Bought "+g+f+e,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.i,0,B.p)))}r.push(a8.cbr(b7,u))
r.push(a8.bNX(b7,u))
p=D.dF(u.h(0,"shared"))
d=p.h(0,"balance")
a0=D.c5(p.h(0,"closed"))+D.c5(p.h(0,"open"))
t=A.o(26)
q=A.A(A.a([C.b0n,B.aW,A.q(a9,C.hbR,B.f,a9,a9,new A.p(B.c.j(0.14),a9,a9,A.o(999),a9,a9,B.m),a9,a9,a9,a9,B.f9,a9,a9,a9)],s),B.l,a9,B.e,B.i,0,a9,a9)
j=A.c(d==null?"\u2014":D.ei(D.c5(d),!0,!1),a9,a9,a9,a9,a9,a9,C.fP_,a9,a9,a9)
i=D.ei(a0,!0,!0)
if(a0>0)h=C.cI
else h=a0<0?C.d7:B.ab
h=A.c(i+" from trades of every system",a9,a9,a9,a9,a9,a9,A.l(a9,a9,h,a9,a9,a9,a9,a9,a9,a9,a9,12.5,a9,a9,B.C,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
r.push(A.q(a9,A.w(A.a([q,B.at,new A.da(B.dn,B.a5,B.f,j,a9),h,B.bs,A.c("Alpaca account "+(p.h(0,"equity")==null?"\u2014":D.ei(D.c5(p.h(0,"equity")),!0,!1))+" (unchanged, no orders are sent)",a9,a9,a9,a9,a9,a9,B.FV,a9,a9,a9)],s),B.B,a9,B.e,B.i,0,B.p),B.f,a9,a9,new A.p(a9,a9,a9,t,a9,C.awk,B.m),a9,a9,a9,B.dY,B.f8,a9,a9,a9))
t=a8.w
if(t!=null)r.push(a8.Si(b7,t,C.d7))
if(J.z(c0.h(0,b0),!0)){t=c0.h(0,"brakeReason")
r.push(a8.Si(b7,"Paused by this system's brake. "+A.v(t==null?"":t)+y.g,C.d7))}r.push(a8.aCo(b7,c0))
if(u.h(0,b3)!=null){t=A.V(B.asU,b6?C.bT:C.bU,a9,a9,a9,16)
q=A.v(u.h(0,b3))
r.push(new A.C(C.bMF,A.A(A.a([t,B.b5,A.E(A.c(q,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,B.O,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),1)],s),B.l,a9,B.e,B.i,0,a9,a9),a9))}r.push(a8.aD4(b7,u))
r.push(a8.c8X(b7,u))
a1=D.dF(u.h(0,"record"))
a2=D.dF(u.h(0,"todayStats"))
a3=a2.h(0,"winRatePct")
a4=D.c5(a2.h(0,"pnl"))
t=a3==null
if(t)a5=b6?C.cl:B.c
else a5=D.c5(a3)>=50?C.cI:C.d7
q=A.c("TODAY: WIN RATE AND P/L",a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,10.5,a9,a9,B.u,a9,a9,!0,a9,0.9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=t?"No closed trades today":B.h.a2(D.c5(a3),0)+"%"
j=A.a([A.c(j,a9,a9,a9,a9,a9,a9,A.l(a9,a9,a5,a9,a9,a9,a9,a9,a9,a9,a9,t?16:30,a9,a9,B.u,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),B.ar],s)
if(!t){t=D.ei(a4,!0,!0)
if(a4>0)i=C.cI
else if(a4<0)i=C.d7
else i=b6?C.cl:B.c
j.push(new A.C(Q.PA,A.c(t,a9,a9,a9,a9,a9,a9,A.l(a9,a9,i,a9,a9,a9,a9,a9,a9,a9,a9,16,a9,a9,B.C,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),a9))}t=A.A(j,B.ds,a9,B.e,B.i,0,a9,a9)
j=a2.h(0,"wins")
j=A.v(j==null?0:j)
i=a2.h(0,"closed")
i=A.v(i==null?0:i)
t=A.E(A.w(A.a([q,B.at,t,A.c(j+" won out of "+i+" closed today",a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.i,0,B.p),1)
q=A.c("All time",a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,11,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=D.ei(D.c5(a1.h(0,b4)),!0,!0)
if(D.c5(a1.h(0,b4))>0)i=C.cI
else if(D.c5(a1.h(0,b4))<0)i=C.d7
else i=b6?C.cl:B.c
i=A.c(j,a9,a9,a9,a9,a9,a9,A.l(a9,a9,i,a9,a9,a9,a9,a9,a9,a9,a9,18,a9,a9,B.C,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=a1.h(0,"wins")
j=A.v(j==null?0:j)
h=a1.h(0,"losses")
h=A.v(h==null?0:h)
r.push(a8.wY(b7,A.A(A.a([t,A.w(A.a([q,i,A.c(j+" W / "+h+" L",a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,11,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.ds,a9,B.e,B.i,0,B.p)],s),B.l,a9,B.e,B.i,0,a9,a9)))
if(a8.a.c==="options"&&u.h(0,b5)!=null)r.push(a8.Si(b7,A.v(u.h(0,b5)),B.b4))
if(a8.a.c==="options")r.push(a8.cpO(b7,u))
r.push(a8.cEF(b7,u))
t=c0.h(0,"lastNote")
a6=J.k(t==null?"":t)
t=c0.h(0,"lastNoteAt")
if(t==null)t=c0.h(0,"lastTickAt")
a7=A.bf(A.v(t==null?"":t))
if(J.z(c0.h(0,b1),!0))t=C.cI
else t=b6?C.bT:C.bU
t=A.V(O.QV,t,a9,a9,a9,18)
q=J.z(c0.h(0,b1),!0)?"Checks every minute by itself":"Stopped: press Start to let it check every minute"
q=A.a([A.c(q,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.cl:B.c,a9,a9,a9,a9,a9,a9,a9,a9,13,a9,a9,B.C,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s)
if(a6.length!==0){j=a7==null?"":D.M6(D.SZ(a7.aa()))+" ET \xb7 "
B.d.u(q,A.a([B.cR,A.c(j+a6,a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,1.3,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s))}r.push(a8.wY(b7,A.A(A.a([t,B.aa,A.E(A.w(q,B.B,a9,B.e,B.i,0,B.p),1)],s),B.B,a9,B.e,B.i,0,a9,a9)))
r.push(a8.cMW(b7,u))
r.push(a8.bHu(b7))
r.push(a8.cBh(b7,u))
r.push(a8.wY(b7,A.A(A.a([C.c7W,B.aa,A.E(A.c("No order is ever sent to Alpaca. Orders are disabled.",a9,a9,a9,a9,a9,a9,A.l(a9,a9,b6?C.bT:C.bU,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,1.3,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),1)],s),B.l,a9,B.e,B.i,0,a9,a9)))
b6=r}b6=A.Gw(A.ck(b6,a9,a9,C.apj,a9,a9,B.ah,!1),a9,a8.gcjj())}return A.c6(a9,b9,A.q(a9,A.bn(!0,A.w(A.a([new A.C(B.h4,v,a9),A.E(b6,1)],s),B.l,a9,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),B.f,a9,a9,new A.p(a9,a9,a9,a9,a9,new A.a7(B.aY,B.b2,B.w,w,a9,a9),B.m),a9,a9,a9,a9,a9,a9,a9,a9),a9,!1,!1,a9,a9)},
aCo(d,e){var w,v,u,t=this,s=null,r=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),q=r?C.d7:C.cI
q=A.bp(q,s,s,s,s,s,s,s,new A.ba(A.o(999),B.a1),s,s,s)
w=t.r
if(!w)t.a.toString
v=w?s:new D.ebN(t,r)
if(w)w=B.rX
else w=A.V(r?B.vM:B.fV,s,s,s,s,s)
if(r)u="Stop "+(t.a.c==="options"?"Options":"Scalper")
else u="Start "+(t.a.c==="options"?"Options":"Scalper")
return new A.C(B.dY,new A.a4(1/0,52,A.di(w,s,A.c(u,s,s,s,s,s,s,B.mX,s,s,s),v,q),s),s)},
aD4(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="parts",a9="passes",b0=D.dF(b6.h(0,"pace")),b1=b0.h(0,"target"),b2=B.h.L(D.c5(b1==null?40:b1)),b3=B.h.L(D.c5(b0.h(0,"trades"))),b4=D.c5(b0.h(0,"thresholdPct"))
b1=b0.h(0,"entryFloor")
w=D.c5(b1==null?0.5:b1)
v=B.h.L(D.c5(b0.h(0,"minutesLeft")))
b1=x.g.a(b6.h(0,"ranking"))
if(b1==null)b1=B.bK
u=x.f
b1=J.cL(b1,u)
t=x.P
b1=A.cv(b1,new D.ec5(),b1.$ti.k("L.E"),t)
s=A.B(b1,A.a3(b1).k("L.E"))
r=b3>=b2?E.i3:C.cI
b1=D.dF(b6.h(0,"state")).h(0,"lastNote")
q=J.k(b1==null?"":b1)
b1=b0.h(0,"learned")
p=J.k(b1==null?"":b1)
b1=b0.h(0,"dayNote")
o=J.k(b1==null?"":b1)
b1=b5.a
n=A.c("TRADES TODAY",a7,a7,a7,a7,a7,a7,A.l(a7,a7,b1?C.bT:C.bU,a7,a7,a7,a7,a7,a7,a7,a7,10.5,a7,a7,B.u,a7,a7,!0,a7,0.9,a7,a7,a7,a7,a7,a7),a7,a7,a7)
m=J.z(b0.h(0,"inWindow"),!0)?""+B.n.ao(v,60)+"h "+B.n.F(v,60)+"m left":"window closed"
l=x.p
m=A.A(A.a([n,B.aW,a6.CC(m,b1?C.bT:C.bU)],l),B.l,a7,B.e,B.i,0,a7,a7)
n=""+b3
k=""+b2
j=A.A(A.a([A.E(A.c("Trades today: "+n+" of "+k,a7,a7,a7,a7,a7,a7,A.l(a7,a7,b1?C.cl:B.c,a7,a7,a7,a7,a7,a7,a7,a7,22,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),1)],l),B.ds,a7,B.e,B.i,0,a7,a7)
i=b0.h(0,"waiting")
n=A.c(n+" of "+k+" \u2014 "+A.v(i==null?"waiting for a real setup":i)+" ("+k+" is a maximum, never a target)",a7,a7,a7,a7,a7,a7,A.l(a7,a7,r,a7,a7,a7,a7,a7,a7,a7,a7,12.5,a7,a7,B.C,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
k=A.cg(new D.ec6(b5,b3,b2,r))
i=b1?C.r9:C.ra
h=A.o(12)
g=B.h.a2(w,2)
g=A.a([A.c("Entry floor today: +"+g+"%",a7,a7,a7,a7,a7,a7,A.l(a7,a7,b1?C.cl:B.c,a7,a7,a7,a7,a7,a7,a7,a7,13,a7,a7,B.C,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)],l)
if(b4>w+0.001)g.push(A.c("Needed for the next entry: +"+B.h.a2(b4,2)+"% (raised by a loss streak or a lesson)",a7,a7,a7,a7,a7,a7,C.b_5,a7,a7,a7))
g.push(B.bs)
g.push(A.c("An entry needs the 5-minute and 15-minute trends to agree, at least that move in the trade's direction in the last 30 minutes, the price past both averages, and no more than 1.5% in the last hour (no chasing). Falling behind never loosens a rule.",a7,a7,a7,a7,a7,a7,A.l(a7,a7,b1?C.bT:C.bU,a7,a7,a7,a7,a7,a7,a7,a7,11,a7,a7,a7,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7))
n=A.a([m,B.aj,j,B.bs,n,B.N,k,B.T,A.q(a7,A.w(g,B.B,a7,B.e,B.i,0,B.p),B.f,a7,a7,new A.p(i,a7,a7,h,a7,a7,B.m),a7,a7,a7,a7,B.bS,a7,a7,1/0)],l)
if(s.length!==0){m=A.a([B.N,A.c("Top 3 ranked right now",a7,a7,a7,a7,a7,a7,A.l(a7,a7,b1?C.cl:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12.5,a7,a7,B.C,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),B.bs],l)
for(t=A.apg(s,0,t),k=J.aL(t.a),t=t.b,j=new A.Fq(k,t),i=x.N,h=x.z;j.A();){g=j.c
g=g>=0?new A.y(t+g,k.gO(k)):A.bj(A.fe())
f=g.b
e=J.a0(f)
d=A.v(e.h(f,"symbol"))
a0=A.v(e.h(f,"score"))
a1=e.h(f,a8)
a1=(u.b(a1)?A.a1(a1,i,h):A.S(i,h)).h(0,"base")
a1=A.v(a1==null?"?":a1)
a2=e.h(f,a8)
a2=(u.b(a2)?A.a1(a2,i,h):A.S(i,h)).h(0,"record")
a2=A.v(a2==null?0:a2)
a3=e.h(f,a8)
a3=(u.b(a3)?A.a1(a3,i,h):A.S(i,h)).h(0,"bucket")
a3=A.v(a3==null?0:a3)
if(J.z(e.h(f,a9),!0))a4="PASSES"
else{a4=e.h(f,"why")
if(a4==null)a4=""}a4=A.v(a4)
if(J.z(e.h(f,a9),!0))a5=C.cI
else a5=b1?C.bT:C.bU
e=J.z(e.h(f,a9),!0)?B.C:B.cD
m.push(new A.C(B.rm,A.c(""+(g.a+1)+". "+d+" \xb7 score "+a0+" (strength and trend "+a1+", record "+a2+", setup size "+a3+") \xb7 "+a4,a7,a7,a7,a7,a7,a7,new A.H(!0,a5,a7,a7,a7,a7,11.5,e,a7,a7,a7,a7,1.3,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),a7))}B.d.u(n,m)}if(p.length!==0){u=A.cX(A.a([A.cX(a7,a7,a7,a7,a7,a7,a7,a7,a7,A.l(a7,a7,a6.a.c==="options"?B.aB:B.as,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),"What it learned: "),A.cX(a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,p)],x.R),a7,a7,a7,a7,a7,a7,a7,a7,a7,a7)
B.d.u(n,A.a([B.N,A.GS(u,a7,a7,A.l(a7,a7,b1?C.cl:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,a7,a7,1.35,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7)],l))}if(o.length!==0)B.d.u(n,A.a([B.aj,A.c(o,a7,a7,a7,a7,a7,a7,A.l(a7,a7,E.i3,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,B.O,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)],l))
if(q.length!==0){u=A.cX(A.a([A.cX(a7,a7,a7,a7,a7,a7,a7,a7,a7,A.l(a7,a7,a6.a.c==="options"?B.aB:B.as,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),"Last decision: "),A.cX(a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,q)],x.R),a7,a7,a7,a7,a7,a7,a7,a7,a7,a7)
B.d.u(n,A.a([B.aj,A.GS(u,a7,a7,A.l(a7,a7,b1?C.cl:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,a7,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7)],l))}return a6.wY(b5,A.w(n,B.B,a7,B.e,B.i,0,B.p))},
c8X(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="text",a4=D.dF(a6.h(0,"learning"))
if(a4.a===0)return B.bL
w=new D.ebR(a4)
v=w.$1("lessons")
u=w.$1("benched")
t=w.$1("lastLosses")
s=x.g.a(a4.h(0,"review"))
if(s==null)s=B.bK
s=J.b8(s,new D.ebO(),x.N)
r=A.B(s,s.$ti.k("aj.E"))
s=a4.h(0,"pauseUntil")
q=A.bf(A.v(s==null?"":s))
p=new D.ebP(a5)
o=new D.ebQ(a1,a5)
s=A.V(B.Rs,a1.a.c==="options"?B.aB:B.as,a2,a2,a2,18)
n=a5.a
m=A.c("LEARNING",a2,a2,a2,a2,a2,a2,A.l(a2,a2,n?C.cl:B.c,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.u,a2,a2,!0,a2,0.8,a2,a2,a2,a2,a2,a2),a2,a2,a2)
l=J.a0(v)
k=l.gI(v)===0?"NO LESSONS YET":""+l.gI(v)+" ACTIVE"
if(l.gI(v)===0)j=n?C.bT:C.bU
else j=a1.a.c==="options"?B.aB:B.as
i=x.p
j=A.a([A.A(A.a([s,B.b5,m,B.aW,a1.CC(k,j)],i),B.l,a2,B.e,B.i,0,a2,a2)],i)
if(J.z(a4.h(0,"setupNeeded"),!0))j.push(new A.C(B.hr,A.c("The learning store is not set up yet: run the learning SQL in Supabase.",a2,a2,a2,a2,a2,a2,A.l(a2,a2,C.d7,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.O,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2))
j.push(p.$1("Lessons active today"))
if(l.gI(v)===0){s=a4.h(0,"empty")
s=A.v(s==null?"No lessons yet \u2014 still learning this market.":s)
j.push(A.c(s,a2,a2,a2,a2,a2,a2,A.l(a2,a2,n?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}for(s=v.length,h=0;h<v.length;v.length===s||(0,A.I)(v),++h){g=v[h]
m=J.a0(g)
l=m.h(g,a3)
l=A.v(l==null?"":l)
j.push(o.$1(l+(m.h(g,"at")==null?"":" \xb7 "+D.hvK(D.htO(m.h(g,"at"))))))}if(q!=null&&q.c9(new A.W(Date.now(),0,!1)))j.push(o.$3$c$icon("Paused after 2 losses in a row until "+D.M6(D.SZ(q.aa()))+" ET",E.i3,C.bXQ))
if(J.z(a4.h(0,"stepUpNext"),!0))j.push(o.$3$c$icon("The next entry needs +0.8% or more in 30 minutes (after 2 losses in a row)",E.i3,B.mK))
j.push(p.$1("Benched markets"))
if(J.ab(u)===0)j.push(A.c("None benched today.",a2,a2,a2,a2,a2,a2,A.l(a2,a2,n?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
for(s=u.length,h=0;h<u.length;u.length===s||(0,A.I)(u),++h){f=u[h]
m=J.a0(f)
l=m.h(f,a3)
j.push(o.$3$c$icon(A.v(l==null?m.h(f,"symbol"):l),C.d7,B.tX))}j.push(p.$1("What the next entry needs"))
s=B.h.a2(D.c5(a4.h(0,"thresholdPct")),2)
m=a1.a.c==="options"?B.aB:B.as
m=a1.CC("STRENGTH +"+s+"%",m)
s=B.h.L(D.c5(a4.h(0,"maxHold")))
l=a1.a.c==="options"?B.aB:B.as
l=a1.CC("MAX HOLD "+s+" MIN",l)
s=B.h.a2(D.c5(a4.h(0,"chaseCapPct")),1)
k=a1.a.c==="options"?B.aB:B.as
k=a1.CC("NO-CHASE "+s+"% IN 1 H",k)
s=B.h.L(D.c5(a4.h(0,"chopSkipAt")))
e=a1.a.c==="options"?B.aB:B.as
e=A.a([m,l,k,a1.CC("CHOP SKIP "+s+"+",e)],i)
if(J.z(a4.h(0,"need60"),!0))e.push(a1.CC("1-HOUR TREND MUST AGREE",E.i3))
j.push(A.bV(B.bE,e,B.bp,a2,6,6))
j.push(p.$1("Last 5 loss reasons"))
if(J.ab(t)===0)j.push(A.c("No graded losses yet.",a2,a2,a2,a2,a2,a2,A.l(a2,a2,n?C.bT:C.bU,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
for(s=t.length,h=0;h<t.length;t.length===s||(0,A.I)(t),++h){g=t[h]
m=J.a0(g)
l=A.v(m.h(g,"market"))
k=m.h(g,"pnl")
if(!(typeof k=="number")){k=A.cA(A.v(k==null?"":k))
if(k==null)k=0}k=D.ei(k,!0,!0)
e=D.hMM(A.v(m.h(g,"reason")))
m=m.h(g,a3)
m=A.v(m==null?"":m)
d=n?C.cl:B.c
j.push(o.$3$c$icon(l+" "+k+" \xb7 "+e+": "+m,d,B.cE))}if(r.length!==0){s=A.a([p.$1("What I learned yesterday")],i)
for(m=r.length,h=0;h<r.length;r.length===m||(0,A.I)(r),++h){a0=r[h]
s.push(o.$2$c(a0,n?C.bT:C.bU))}B.d.u(j,s)}return a1.wY(a5,A.w(j,B.B,a2,B.e,B.i,0,B.p))},
b27(d){var w=x.g.a(d.h(0,"markets"))
if(w==null)w=B.bK
w=J.cL(w,x.f)
w=A.cv(w,new D.ec_(),w.$ti.k("L.E"),x.P)
w=A.B(w,A.a3(w).k("L.E"))
return w},
bbb(d){if(d.length===0)return null
return B.d.du(d,new D.ecc(this),new D.ecd(d))},
cbr(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b27(e)
if(o.length===0)return B.bL
w=q.bbb(o)
w.toString
v=new A.X(o,new D.ebX(),A.T(o).k("X<1>")).gI(0)
u=o.length
t=d.a
u=A.c("Its markets ("+u+")",p,p,p,p,p,p,A.l(p,p,t?C.cl:B.c,p,p,p,p,p,p,p,p,14,p,p,B.C,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=v===0
r=s?"NONE PASSING NOW":""+v+" PASSING NOW"
if(s)s=t?C.bT:C.bU
else s=C.cI
s=q.CC(r,s)
r=x.p
return new A.C(B.d2,A.w(A.a([new A.C(C.aq8,A.A(A.a([u,B.aa,s,B.aW,A.c("tap one",p,p,p,p,p,p,A.l(p,p,t?C.bT:C.bU,p,p,p,p,p,p,p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.l,p,B.e,B.i,0,p,p),p),new A.a4(p,96,A.i0(B.f,p,new D.ebY(q,o,w,d),o.length,p,p,B.aJ,new D.ebZ(),!1),p)],r),B.B,p,B.e,B.i,0,B.p),p)},
bNX(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="symbol",e=h.bbb(h.b27(a0))
if(e==null)return B.bL
w=J.a0(e)
v=x.g
u=v.a(D.dF(w.h(e,"chart")).h(0,"points"))
if(u==null)u=B.bK
t=x.f
u=J.cL(u,t)
s=x.P
u=A.cv(u,new D.ebL(),u.$ti.k("L.E"),s)
r=A.B(u,A.a3(u).k("L.E"))
q=D.dF(w.h(e,"analysis"))
p=D.c5(w.h(e,"changePct"))
u=D.bFH(A.v(w.h(e,f)),24)
o=A.v(w.h(e,f))
n=d.a
o=A.c(o,g,g,g,g,g,g,A.l(g,g,n?C.cl:B.c,g,g,g,g,g,g,g,g,15,g,g,B.C,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
m=w.h(e,"name")
m=A.v(m==null?"":m)
l=x.p
m=A.E(A.w(A.a([o,A.c(m,g,1,B.a2,g,g,g,A.l(g,g,n?C.bT:C.bU,g,g,g,g,g,g,g,g,11.5,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],l),B.B,g,B.e,B.i,0,B.p),1)
o=D.ei(D.c5(w.h(e,"price")),!0,!1)
o=A.c(o,g,g,g,g,g,g,A.l(g,g,n?C.cl:B.c,g,g,g,g,g,g,g,g,17,g,g,B.C,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
k=p>=0
j=k?"+":""
i=B.h.a2(p,2)
u=A.a([A.A(A.a([u,B.aa,m,A.w(A.a([o,A.c(j+i+"% today",g,g,g,g,g,g,A.l(g,g,k?C.cI:C.d7,g,g,g,g,g,g,g,g,11,g,g,B.C,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],l),B.ds,g,B.e,B.i,0,B.p)],l),B.l,g,B.e,B.i,0,g,g),B.T],l)
o=r.length
if(o>1){o=B.d.fC(r,Math.max(0,o-36))
m=D.c5(w.h(e,"price"))
v=v.a(a0.h(0,"trades"))
v=J.cL(v==null?B.bK:v,t)
s=A.cv(v,new D.ebM(),v.$ti.k("L.E"),s)
v=A.B(s,A.a3(s).k("L.E"))
w=A.v(w.h(e,f))
s=h.a.c==="options"?B.aB:B.as
u.push(new D.a0c(o,d,g,!0,m,D.hTg(v,w,s,t.b(D.dF(a0.h(0,"state")).h(0,"shadow"))?D.dF(D.dF(a0.h(0,"state")).h(0,"shadow")):g),g))}else u.push(A.c(y.b,g,g,g,g,g,g,A.l(g,g,n?C.bT:C.bU,g,g,g,g,g,g,g,g,12,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g))
if(q.h(0,"why")!=null){w=A.v(q.h(0,"why"))
B.d.u(u,A.a([B.aj,A.c("Analysis: "+w,g,g,g,g,g,g,A.l(g,g,n?C.bT:C.bU,g,g,g,g,g,g,g,g,11.5,g,g,g,g,1.3,!0,g,g,g,g,g,g,g,g),g,g,g)],l))}return h.wY(d,A.w(u,B.B,g,B.e,B.i,0,B.p))},
cEF(d,a0){var w,v,u,t,s,r=this,q=null,p="takeProfitUsd",o="stopLossUsd",n="maxHoldMin",m="exitCheckEveryMin",l=D.dF(a0.h(0,"settings")),k=D.dF(a0.h(0,"today")),j=new D.ecg(d),i=r.a.c==="options"?"+"+D.ei(D.c5(l.h(0,p)),!0,!1):"+"+B.h.a2(D.c5(l.h(0,"takeProfitPct")),0)+"% (+$"+B.h.a2(D.c5(l.h(0,p)),0)+")",h=r.a.c==="options"?"-"+D.ei(D.c5(l.h(0,o)),!0,!1):"-"+B.h.a2(D.c5(l.h(0,"stopLossPct")),0)+"% (-$"+B.h.a2(D.c5(l.h(0,o)),0)+")",g=A.V(B.mJ,r.a.c==="options"?B.aB:B.as,q,q,q,18),f=d.a,e=x.p
g=A.A(A.a([g,B.b5,A.c("THE 30-MINUTE LAW",q,q,q,q,q,q,A.l(q,q,f?C.cl:B.c,q,q,q,q,q,q,q,q,12,q,q,B.u,q,q,!0,q,0.8,q,q,q,q,q,q),q,q,q)],e),B.l,q,B.e,B.i,0,q,q)
w=B.h.a2(D.c5(l.h(0,n)),0)
v=B.h.a2(D.c5(l.h(0,m)),0)
w=A.c("Every trade closes within 30 minutes at most, win, lose or flat. After the options no-follow-through lesson new trades get a shorter max hold: now "+w+" minutes. Exits are checked every "+v+" minute, and the hard close sells at the last check before the max hold.",q,q,q,q,q,q,A.l(q,q,f?C.bT:C.bU,q,q,q,q,q,q,q,q,11.5,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),q,q,q)
v=j.$2("Max hold now",B.h.a2(D.c5(l.h(0,n)),0)+" min")
u=j.$2("Exit checks","every "+B.h.a2(D.c5(l.h(0,m)),0)+" min")
f=A.A(A.a([v,B.b5,u,B.b5,j.$2("Each trade",r.a.c==="options"?"1 call/put \u2264$"+B.h.a2(D.c5(l.h(0,"maxPremiumUsd")),0):"$"+B.h.a2(D.c5(l.h(0,"tradeUsd")),0))],e),B.l,q,B.e,B.i,0,q,q)
v=j.$3$c("Take profit",i,C.cI)
u=j.$3$c("Stop loss",h,C.d7)
t=k.h(0,"trades")
t=A.v(t==null?0:t)
s=l.h(0,"maxTrades")
return r.wY(d,A.w(A.a([g,B.at,w,B.T,f,B.aj,A.A(A.a([v,B.b5,u,B.b5,j.$2("Trades today",t+" of "+A.v(s==null?"-":s))],e),B.l,q,B.e,B.i,0,q,q),B.aj,A.A(A.a([j.$2("Daily stop","-$"+B.h.a2(D.c5(l.h(0,"dailyStopUsd")),0)),B.b5,j.$2("Total brake","-$"+B.h.a2(D.c5(l.h(0,"totalBrakeUsd")),0)),B.b5,j.$2("Strength","+"+B.h.a2(D.c5(l.h(0,"strengthPct")),2)+"% in 30 min")],e),B.l,q,B.e,B.i,0,q,q)],e),B.B,q,B.e,B.i,0,B.p))},
cpO(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=D.dF(e.h(0,"options"))
if(i.a===0)return B.bL
if(J.z(i.h(0,"weekend"),!0)){w=i.h(0,"message")
return k.Si(d,J.k(w==null?"":w),B.b4)}if(!J.z(i.h(0,"enabled"),!0)){w=i.h(0,"message")
w=J.k(w==null?"Options are not enabled on the paper account yet":w)
return k.Si(d,w,J.z(i.h(0,"enabled"),!1)?E.i3:B.b4)}v=D.dF(i.h(0,"preview"))
u=J.z(i.h(0,"fits"),!0)
w=i.h(0,"right")
t=A.v(w==null?"call":w)
w=i.h(0,"underlying")
s=A.v(w==null?"SPY":w)
w=x.g.a(i.h(0,"tried"))
if(w==null)w=B.bK
w=J.cL(w,x.f)
w=A.cv(w,new D.ec2(),w.$ti.k("L.E"),x.P)
r=A.B(w,A.a3(w).k("L.E"))
w=s+" "
q=d.a
p=A.E(A.c(w+t.toUpperCase()+" IT WOULD CHOOSE NOW",j,j,B.a2,j,j,j,A.l(j,j,q?C.bT:C.bU,j,j,j,j,j,j,j,j,10.5,j,j,B.u,j,j,!0,j,0.8,j,j,j,j,j,j),j,j,j),1)
o=u?"FITS":"NONE FITS"
n=x.p
o=A.A(A.a([p,k.CC(o,u?C.cI:C.d7)],n),B.l,j,B.e,B.i,0,j,j)
p=A.a([o,B.at,A.c("For the best-ranked market right now: a call when its trend is up, a put when it is down. Near the money (the strike closest to the price), at least 3 days to expiry, $150 or less, spread at most 10% of the premium.",j,j,j,j,j,j,A.l(j,j,q?C.bT:C.bU,j,j,j,j,j,j,j,j,11.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.N],n)
if(u&&v.a!==0){o=D.ei(D.c5(v.h(0,"strike")),!0,!1)
m=D.aSf(v.h(0,"expiry"))
w=A.c(w+o+" "+t+" \xb7 expires "+m,j,j,j,j,j,j,A.l(j,j,q?C.cl:B.c,j,j,j,j,j,j,j,j,16,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
o=D.ei(D.c5(v.h(0,"premium")),!0,!1)
m=D.ei(D.c5(v.h(0,"cost")),!0,!1)
l=D.ei(D.c5(i.h(0,"spot")),!0,!1)
o=A.c("Premium "+o+" a share x 100 = "+m+"  \xb7  "+s+" "+l,j,j,j,j,j,j,A.l(j,j,q?C.bT:C.bU,j,j,j,j,j,j,j,j,12,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
m=i.h(0,"why")
B.d.u(p,A.a([w,B.bs,o,B.at,A.c("It fits: "+A.v(m==null?"":m)+". On a passing setup it would buy this one.",j,j,j,j,j,j,C.fVa,j,j,j)],n))}else{w=i.h(0,"why")
p.push(A.c(A.v(w==null?"":w)+". It keeps checking every minute; the budget is never raised.",j,j,j,j,j,j,C.h0j,j,j,j))}if(r.length!==0)B.d.u(p,A.a([B.N,A.c("The $150 stepping, in order:",j,j,j,j,j,j,A.l(j,j,q?C.cl:B.c,j,j,j,j,j,j,j,j,12,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.at,new A.fo(new D.ec3(k,r,d),j)],n))
return k.wY(d,A.w(p,B.B,j,B.e,B.i,0,B.p))},
cMW(d,e){var w,v,u=this,t=null,s=x.g.a(e.h(0,"trades"))
if(s==null)s=B.bK
s=J.cL(s,x.f)
s=A.cv(s,new D.ecn(),s.$ti.k("L.E"),x.P)
w=A.B(s,A.a3(s).k("L.E"))
s=d.a
v=A.a([A.c("Trades",t,t,t,t,t,t,A.l(t,t,s?C.cl:B.c,t,t,t,t,t,t,t,t,16,t,t,B.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.aj],x.p)
if(w.length===0)v.push(A.c("No trades yet. This system is picky: it only takes strong setups.",t,t,t,t,t,t,A.l(t,t,s?C.bT:C.bU,t,t,t,t,t,t,t,t,12.5,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
s=J.aL(u.y?w:A.cD(w,0,A.dw(4,"count",x.S),A.T(w).c))
while(s.A())v.push(u.cMV(d,s.gO(s)))
s=w.length
if(s>4)v.push(A.at(A.bG(!1,A.c(u.y?"Show less":"Show all ("+s+")",t,t,t,t,t,t,t,t,t,t),t,t,!0,t,t,t,new D.eco(u),t,t),t,t,t))
return u.wY(d,A.w(v,B.B,t,B.e,B.i,0,B.p))},
cMV(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="entryPrice",f=J.a0(a3),e=J.z(f.h(a3,"decision"),"would buy"),d=D.dF(f.h(a3,"details")),a0=x.f.b(d.h(0,"option"))?D.dF(d.h(0,"option")):h,a1=D.c5(d.h(0,"pnl"))
if(e)w=B.ci
else w=a1>=0?C.cI:C.d7
v=a0!=null
if(v){u=A.v(f.h(a3,"asset"))
t=D.ei(D.c5(a0.h(0,"strike")),!0,!1)
s=a0.h(0,"right")
r=u+" "+t+" "+A.v(s==null?"call":s)}else r=A.v(f.h(a3,"asset"))
if(e)q=v?"expires "+D.aSf(a0.h(0,"expiry"))+" \xb7 premium "+D.ei(D.c5(d.h(0,g)),!0,!1)+" x 100":"at "+D.ei(D.c5(d.h(0,g)),!0,!1)
else{v=D.ei(D.c5(d.h(0,g)),!0,!1)
u=D.ei(D.c5(d.h(0,"exitPrice")),!0,!1)
t=d.h(0,"heldMin")==null?"":B.h.a2(D.c5(d.h(0,"heldMin")),0)+" min \xb7 "
s=f.h(a3,"reason")
q=v+" to "+u+" \xb7 "+t+D.iyM(J.k(s==null?"":s))}p=D.dF(d.h(0,"analysis"))
if(e){v=p.h(0,"why")
o=J.k(v==null?"":v)}else{v=d.h(0,"entryWhy")
o=J.k(v==null?"":v)}if(e)n=""
else{v=d.h(0,"result")
if(v==null)v=a1>0?"WIN":"LOSS"
n=J.k(v)}if(e)m=""
else{v=d.h(0,"lossText")
m=J.k(v==null?"":v)}v=o.length===0
u=v?h:new D.ecl(this,a2,r,e,p,m,n,o)
t=a2.a
s=t?C.oW:C.oR
l=w.j(0.14)
k=A.o(12)
l=A.q(h,A.V(e?B.u4:B.qf,w,h,h,h,18),B.f,h,h,new A.p(l,h,h,k,h,h,B.m),h,36,h,h,h,h,h,36)
k=e?"Bought":"Sold"
k=A.c(k+" "+r,h,h,h,h,h,h,A.l(h,h,t?C.cl:B.c,h,h,h,h,h,h,h,h,13.5,h,h,B.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
j=x.p
k=A.a([k,A.c(q,h,2,B.a2,h,h,h,A.l(h,h,t?C.bT:C.bU,h,h,h,h,h,h,h,h,11.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],j)
if(m.length!==0)k.push(A.c(m,h,3,B.a2,h,h,h,C.b_R,h,h,h))
if(!v){v=e?"Why this trade: "+o:n+" \xb7 it was bought because: "+o
if(e)i=this.a.c==="options"?B.aB:B.as
else i=n==="WIN"?C.cI:C.d7
k.push(A.c(v,h,2,B.a2,h,h,h,A.l(h,h,i,h,h,h,h,h,h,h,h,11,h,h,B.O,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h))}f=f.h(a3,"et_time")
f=J.k(f==null?"":f)
k.push(A.c(f,h,h,h,h,h,h,A.l(h,h,t?C.bT:C.bU,h,h,h,h,h,h,h,h,10.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))
f=A.E(A.w(k,B.B,h,B.e,B.i,0,B.p),1)
v=e?"-"+D.ei(D.c5(d.h(0,"amount")),!0,!1):"+"+D.ei(D.c5(d.h(0,"outValue")),!0,!1)
v=A.a([A.c(v,h,h,h,h,h,h,A.l(h,h,t?C.cl:B.c,h,h,h,h,h,h,h,h,13.5,h,h,B.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],j)
if(!e){k=D.ei(a1,!0,!0)
v.push(A.c(k,h,h,h,h,h,h,A.l(h,h,a1>=0?C.cI:C.d7,h,h,h,h,h,h,h,h,12,h,h,B.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))}if(e)v.push(A.c("put in",h,h,h,h,h,h,A.l(h,h,t?C.bT:C.bU,h,h,h,h,h,h,h,h,11,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))
return A.aN(!1,h,!0,A.q(h,A.A(A.a([l,B.ar,f,B.aa,A.w(v,B.ds,h,B.e,B.i,0,B.p)],j),B.l,h,B.e,B.i,0,h,h),B.f,h,h,new A.p(h,h,new A.bE(B.a1,B.a1,new A.ax(s,1,B.r,-1),B.a1),h,h,h,B.m),h,h,h,h,B.xe,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,u,h,h,h,h,h,h,h)},
cGL(d,e,f){var w,v,u=null,t=x.g.a(f.h(0,"ranked"))
if(t==null)t=B.bK
t=J.cL(t,x.f)
t=A.cv(t,new D.eci(),t.$ti.k("L.E"),x.P)
w=A.B(t,A.a3(t).k("L.E"))
v=D.dF(f.h(0,"record"))
t=this.c
t.toString
A.cf(u,u,!0,u,new D.ecj(d,e,f,new D.eck(),v,w),t,u,!0,!0,x.H)},
bHu(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="asset",j=m.z,i=m.e
i=j?i:A.cD(i,0,A.dw(4,"count",x.S),A.T(i).c).d7(0)
j=d.a
w=A.c("Activity",l,l,l,l,l,l,A.l(l,l,j?C.cl:B.c,l,l,l,l,l,l,l,l,16,l,l,B.C,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
v=x.p
w=A.a([A.A(A.a([w,B.aW,A.c("newest first",l,l,l,l,l,l,A.l(l,l,j?C.bT:C.bU,l,l,l,l,l,l,l,l,11,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],v),B.l,l,B.e,B.i,0,l,l),B.aj],v)
if(m.e.length===0)w.push(A.c("Nothing yet. Buys, sells and passing setups that were skipped show up here.",l,l,l,l,l,l,A.l(l,l,j?C.bT:C.bU,l,l,l,l,l,l,l,l,12.5,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l))
for(u=i.length,t=0;t<i.length;i.length===u||(0,A.I)(i),++t){s=i[t]
r=A.V(B.nr,j?C.bT:C.bU,l,l,l,7)
q=J.a0(s)
if(J.z(q.h(s,"kind"),"lesson"))p="Lesson"+(q.h(s,k)==null?"":" \xb7 "+A.v(q.h(s,k)))
else{p=q.h(s,"decision")
p=A.v(p==null?"":p)
p+=q.h(s,k)==null?"":" \xb7 "+A.v(q.h(s,k))}if(J.z(q.h(s,"kind"),"lesson"))o=m.a.c==="options"?B.aB:B.as
else o=j?C.cl:B.c
p=A.c(p,l,l,l,l,l,l,new A.H(!0,o,l,l,l,l,12.5,B.C,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)
o=q.h(s,"reason")
o=J.k(o==null?"":o)
n=j?C.bT:C.bU
p=A.w(A.a([p,A.c(o,l,l,l,l,l,l,new A.H(!0,n,l,l,l,l,11.5,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],v),B.B,l,B.e,B.i,0,B.p)
q=q.h(s,"et_time")
q=D.hvK(J.k(q==null?"":q))
o=j?C.bT:C.bU
w.push(new A.C(B.k_,new A.c_(B.aJ,B.e,B.i,B.B,l,B.p,l,0,A.a([new A.C(I.PF,r,l),B.aa,new A.bu(1,B.b9,p,l),B.b5,A.c(q,l,l,l,l,l,l,new A.H(!0,o,l,l,l,l,10.5,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],v),l),l))}if(m.e.length>4)w.push(A.at(A.bG(!1,A.c(m.z?"Show less":"Show all",l,l,l,l,l,l,l,l,l,l),l,l,!0,l,l,l,new D.ebK(m),l,l),l,l,l))
return m.wY(d,A.w(w,B.B,l,B.e,B.i,0,B.p))},
cBh(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=x.g.a(e.h(0,"rules"))
if(l==null)l=B.bK
l=J.b8(l,new D.ec9(),x.N)
w=A.B(l,l.$ti.k("aj.E"))
l=this.c
l.toString
l=A.R(l).aIQ(B.L)
v=d.a
u=A.c("The rules it follows",m,m,m,m,m,m,A.l(m,m,v?C.cl:B.c,m,m,m,m,m,m,m,m,15,m,m,B.C,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
t=x.p
s=A.a([],t)
for(r=w.length,q=0;q<w.length;w.length===r||(0,A.I)(w),++q){p=w[q]
o=this.a.c==="options"?B.aB:B.as
o=A.c("\u2022  ",m,m,m,m,m,m,new A.H(!0,o,m,m,m,m,m,B.u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m)
n=v?C.cl:B.c
s.push(new A.C(B.ey,new A.c_(B.aJ,B.e,B.i,B.B,m,B.p,m,0,A.a([o,new A.bu(1,B.b9,A.c(p,m,m,m,m,m,m,new A.H(!0,n,m,m,m,m,12.5,m,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],t),m),m))}return this.wY(d,new A.o5(l,N.hnY(m,s,B.ag,m,m,m,!1,m,m,m,B.ag,u),m))},
b5o(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.ie,t=A.o(20),s=e==null?w:e.j(0.5)
if(s==null)v=v?B.c:C.ni
else v=s
v=A.K(v,B.r,1)
s=A.a([new A.ac(0,B.G,d.gIV(),B.cC,14)],x.V)
return A.q(w,A.aE(!1,B.a3,!0,w,f,B.f,w,0,w,w,w,w,w,B.hU),B.f,w,w,new A.p(u,w,v,t,s,w,B.m),w,w,w,B.dY,B.bD,w,w,w)},
wY(d,e){return this.b5o(d,null,e)},
Si(d,e,f){var w=null,v=f.j(0.12),u=A.o(16),t=A.K(f.j(0.45),B.r,1),s=A.V(B.Rj,f,w,w,w,20)
return A.q(w,A.A(A.a([s,B.ar,A.E(A.c(e,w,w,w,w,w,w,A.l(w,w,d.a?C.cl:B.c,w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.l,w,B.e,B.i,0,w,w),B.f,w,w,new A.p(v,w,t,u,w,w,B.m),w,w,w,B.dY,B.bg,w,w,w)},
CC(d,e){var w=null,v=e.j(0.14),u=A.o(999)
return A.q(w,A.c(d,w,w,w,w,w,w,A.l(w,w,e,w,w,w,w,w,w,w,w,10,w,w,B.u,w,w,!0,w,0.5,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.p(v,w,w,u,w,w,B.m),w,w,w,w,B.f9,w,w,w)},
a27(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.ie,t=A.K(v?B.c:C.ni,B.r,1)
return A.aE(!1,B.a3,!0,w,A.aN(!1,w,!0,A.q(w,A.V(e,v?C.cl:B.c,w,w,w,18),B.f,w,w,new A.p(w,w,t,w,w,w,B.a6),w,40,w,w,w,w,w,40),B.cz,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cz,w,w,B.ai)}}
D.aCp.prototype={
R(){return new D.bgT()}}
D.bgT.prototype={
Y(){this.a5()
this.d=A.d5(B.fg,new D.dcV(this))},
t(){var w=this.d
if(w!=null)w.a3(0)
this.a4()},
C(d){var w,v,u,t=null,s=this.a.c,r=s==null?t:s.bw(new A.W(Date.now(),0,!1))
if(r==null||r.a<0)w="0:00"
else{s=r.a
w=""+B.n.ao(s,6e7)+":"+B.a.b0(B.n.v(B.n.F(B.n.ao(s,1e6),60)),2,"0")}v=this.a.d
s=v.j(0.14)
u=A.o(999)
return A.q(t,A.c("closes in "+w+" at most",t,t,t,t,t,t,A.l(t,t,v,t,t,t,t,t,t,t,t,10,t,t,B.u,t,t,!0,t,0.5,t,t,t,t,t,t),t,t,t),B.f,t,t,new A.p(s,t,t,u,t,t,B.m),t,t,t,t,B.f9,t,t,t)}}
D.aLT.prototype={
R(){return new D.bxD()}}
D.bxD.prototype={
Y(){this.a5()
this.d=A.d5(B.fg,new D.flo(this))},
t(){var w=this.d
if(w!=null)w.a3(0)
this.a4()},
C(a1){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=new A.W(Date.now(),0,!1).aa(),k=n.a.c.aa().bN(3e8),j=n.a,i=j.d.aa(),h=B.n.ao(i.bw(j.c.aa()).a,6e7),g=j.e?C.cI:C.d7,f=l.c9(k),e=l.c9(i),d=A.an1(A.bD(l),A.bM(l),A.bY(l),A.d_(l),A.fA(l),0,0,0).bN(6e7).bw(l),a0=B.n.ao(d.a,1e6)>=45
if(e){w="Being graded now: WIN if the price finished "+(n.a.e?"higher":"lower")+"."
v="SIGNAL CLOSED"}else if(f){v="TOO LATE TO ENTER"
w="The 5-minute entry window has passed. Wait for the next signal: entering an old signal is how money is lost."}else{if(a0)v=(n.a.e?"BUY":"SELL")+" NOW"
else v="Enter in "+D.fll(d)
w="Entry window closes in "+D.fll(k.bw(l))+" \xb7 enter at the start of a minute."}j=new D.flm()
u=!f
t=!u||e?B.ao:g
s=A.o(14)
r=A.a([new A.ac(0,B.G,(!u||e?B.v:g).j(0.25),B.cO,12)],x.V)
q=A.c(v,m,m,m,m,m,m,A.l(m,m,B.c,m,m,m,m,m,m,m,G.AN,a0&&u&&!e?26:22,m,m,B.u,m,m,!0,m,0.6,m,m,m,m,m,m),B.K,m,m)
p=A.c(w,m,m,m,m,m,m,C.fOq,B.K,m,m)
o=j.$2("Trade for",""+h+" min")
u=x.p
return A.q(m,A.w(A.a([q,B.bs,p,B.N,A.A(A.a([o,B.b5,j.$2("Entry window",f?"closed":D.fll(k.bw(l))),B.b5,j.$2("Signal closes in",D.fll(i.bw(l)))],u),B.l,m,B.e,B.i,0,m,m)],u),B.l,m,B.e,B.i,0,B.p),B.f,m,m,new A.p(t,m,m,s,r,m,B.m),m,m,m,m,B.bg,m,m,1/0)}}
D.aDL.prototype={
R(){return new D.bjL()}}
D.bjL.prototype={
Y(){this.a5()
this.d=A.d5(B.fg,new D.dlT(this))},
t(){var w=this.d
if(w!=null)w.a3(0)
this.a4()},
C(d){var w=null,v=this.a.c*60,u=B.n.F(B.n.ao(new A.W(Date.now(),0,!1).aa().a,1000),v),t=u<15,s=v-u,r=t?"ENTER NOW":"Enter in "+B.n.ao(s,60)+":"+B.a.b0(B.n.v(B.n.F(s,60)),2,"0"),q=t?B.c:B.c.j(0.18),p=A.o(999),o=t?B.fU:B.mJ
o=A.V(o,t?B.v:B.c,w,w,w,20)
return A.cY(w,A.A(A.a([o,B.b5,A.c(r,w,w,w,w,w,w,A.l(w,w,t?B.v:B.c,w,w,w,w,w,w,w,G.AN,22,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.l,w,B.e,B.P,0,w,w),w,w,B.b0,new A.p(q,w,w,p,w,w,B.m),B.ig,w,w,w,w,B.Dv,w,w,w)}}
D.cJ.prototype={}
D.uH.prototype={}
D.Yi.prototype={
R(){var w,v,u,t=null,s=x.N,r=x.z
r=A.J(["done",A.a([],x.s),"lessons",A.S(s,r)],s,r)
s=$.hta
w=$.ay()
v=A.m4(0,t,t)
u=A.a([],x.t)
return new D.aII(r,new A.au(new A.bd(s,B.bb,B.aP),w),v,u,new A.au(B.aw,w),B.cF,B.M,t,t)}}
D.a0i.prototype={}
D.aII.prototype={
gMh(){var w,v=this,u=v.d
if(u===$){v.a.toString
w=A.ads(null,0,3,v)
v.d!==$&&A.bF()
v.d=w
u=w}return u},
gKZ(){var w=x.g.a(this.x.h(0,"done"))
if(w==null)w=B.bK
return J.b8(w,new D.eN1(),x.N).fL(0)},
Y(){var w,v,u,t=this
t.a5()
w=t.e=t.a.c
v=w==null
t.y=!v
t.ay=D.eNK(v?null:J.t(w,"fx"))
w=t.a.c
u=D.eNK(w==null?null:J.t(w,"markets"))
if(u.length!==0)t.f=u
t.r=new A.W(Date.now(),0,!1)
t.gMh().aV(0,new D.eNQ(t))
$.aNq=$.aNq+1
t.at.aV(0,new D.eNR(t))
if($.DU.length!==0||$.aia)t.aEN()
if(!t.a.d){t.a26()
t.Sj()
A.TB().bC(new D.eNS(t),x.H)
t.w=A.d5(B.hi,new D.eNT(t))}},
t(){var w,v=this,u=v.w
if(u!=null)u.a3(0)
u=v.as
if(u!=null)u.a3(0)
v.gMh().t()
u=v.cy
w=$.ay()
u.W$=w
u.V$=0
u=v.at
u.W$=w
u.V$=0
v.ax.t()
D.hNi()
v.bE5()},
a26(){return this.ca0()},
ca0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a26=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g={}
g.a=null
t=4
w=7
return A.b(A.aB(),$async$a26)
case 7:q=e
p=A.aX(J.t(q.a,"ngmy_signal_grid_academy_v2"))
n=p!=null?g.a=A.a1(x.f.a(B.R.aM(0,p,null)),x.N,x.z):null
o=q.nX("ngmy_signal_grid_lessons_done")
if(n==null&&o!=null){n=x.N
m=x.z
g.a=A.J(["done",o,"lessons",A.S(n,m)],n,m)}t=2
w=6
break
case 4:t=3
f=s.pop()
w=6
break
case 3:w=2
break
case 6:n=x.N
m=x.z
w=8
return A.b(A.fN(A.J(["action","paLearnGet"],n,m),!1,!1,!1,!1,B.hi),$async$a26)
case 8:k=e
if(r.c==null){w=1
break}j=k==null?null:J.t(k,"progress")
i=x.f
if(i.b(j)){k.toString
h=A.a1(i.a(J.t(k,"progress")),n,m)}else h=null
r.l(new D.eNm(g,r,k,h))
if(h==null&&g.a!=null)r.aED()
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$a26,v)},
aED(){var w=this.as
if(w!=null)w.a3(0)
this.as=A.cE(R.Df,new D.eNv(this))},
afC(d){return this.c95(d)},
c95(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$afC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.d.cF(C.ED,new D.eN4(u))
u.l(new D.eN5(u,d))
u.aED()
t=B.d.cF(C.ED,new D.eN6(u))
w=!r&&t&&u.c!=null?2:3
break
case 2:s=u.c
s.toString
w=4
return A.b(A.cf(null,null,!0,null,new D.eN7(u),s,null,!0,!0,x.H),$async$afC)
case 4:case 3:return A.h(null,v)}})
return A.i($async$afC,v)},
Sj(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Sj=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.fN(A.J(["action","paSignals"],x.N,x.z),!1,!1,!1,!1,B.xc),$async$Sj)
case 3:r=e
if(t.c==null||r==null||!J.z(J.t(r,"ok"),!0)){w=1
break}s=J.a0(r)
t.l(new D.eNu(t,D.eNK(s.h(r,"fx")),D.eNK(s.h(r,"markets")),r))
case 1:return A.h(u,v)}})
return A.i($async$Sj,v)},
gav8(){var w=A.B(this.gzc(),x.P)
B.d.u(w,this.ay)
return w},
gzc(){var w=this.f
if(w==null){w=this.e
w=D.fI5(D.dF(D.dF(w==null?null:J.t(w,"state")).h(0,"snapshot")))}return w},
gcHM(){var w=this.gzc(),v=A.T(w).k("X<1>"),u=A.B(new A.X(w,new D.eNI(),v),v.k("L.E"))
if(u.length===0)return this.gzc().length===0?null:B.d.gH(this.gzc())
B.d.aZ(u,new D.eNJ())
return B.d.gH(u)},
c9D(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=" dollars. It sells at +50 or -50 dollars.",a1=e.e,a2=D.dF(a1==null?d:J.t(a1,"state"))
a1=x.f
w=a1.b(a2.h(0,"shadow"))?D.dF(a2.h(0,"shadow")):d
v=e.e
u=D.dF(v==null?d:J.t(v,"today"))
v=e.e
t=D.dF(v==null?d:J.t(v,"record"))
v=e.dy
if(!(v.length!==0)){v=e.e
v=v==null?d:J.t(v,"nowEt")
if(v==null)v="unknown"}v="LIVE DATA from the NGMY paper trading agent (Eastern Time now: "+A.v(v)+"):\n"
if(e.e!=null){s=J.z(a2.h(0,"enabled"),!0)?"running":"stopped"
r=J.z(a2.h(0,"brakePaused"),!0)?", paused by the 25 dollar brake":""
q=D.ei(D.c5(a2.h(0,"totalPnl")),!0,!0)
p=D.ei(D.c5(u.h(0,"day_pnl")),!0,!0)
o=t.h(0,"wins")
o=A.v(o==null?0:o)
n=t.h(0,"losses")
v+="Agent: "+s+r+". P/L all time "+q+", today "+p+", wins "+o+", losses "+A.v(n==null?0:n)+".\n"}if(e.e==null)a1=v
else if(w!=null){m=D.c5(J.t(B.d.du(e.gzc(),new D.eNa(w),new D.eNb()),"price"))
l=D.c5(w.h(0,"entryPrice"))
k=a1.b(w.h(0,"option"))?D.dF(w.h(0,"option")):d
a1=e.e
j=D.dF(D.dF(D.dF(a1==null?d:J.t(a1,"state")).h(0,"snapshot")).h(0,"held"))
i=j.h(0,"pnl")==null?d:D.c5(j.h(0,"pnl"))
h=i==null?"unknown":B.h.a2(i,2)
a1=v+((k!=null?"Open trade: 1 SPY call option, strike "+B.h.a2(D.c5(k.h(0,"strike")),0)+", expires "+A.v(k.h(0,"expiry"))+", premium paid "+B.h.a2(l,2)+" a share ("+B.h.a2(D.c5(k.h(0,"cost")),2)+" dollars). Win or loss now: "+h+a0:"Open trade: "+A.v(w.h(0,"symbol"))+", bought at "+B.h.a2(l,2)+", now "+B.h.a2(m,2)+". Win or loss now: "+h+a0)+"\n")}else a1=v+"No open trade.\n"
g=new D.eNc()
a1+="Agent markets (5-minute candles; fast line = 9-candle average, slow = 21-candle average; strength 0 bearish to 100 bullish):\n"
for(v=e.gzc(),s=v.length,f=0;f<v.length;v.length===s||(0,A.I)(v),++f)a1+=A.v(g.$1(v[f]))+"\n"
v=e.ay
s=v.length
if(s!==0){a1+="Forex pairs (real interbank prices, 1-minute candles, signals only; the agent does not trade them; OTC prices at brokers differ):\n"
for(f=0;f<v.length;v.length===s||(0,A.I)(v),++f)a1+=A.v(g.$1(v[f]))+"\n"}return a1.charCodeAt(0)==0?a1:a1},
KY(d){return this.bK0(d)},
bK0(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$KY=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d)
if(j.length===0||$.aia){w=1
break}t.at.bM(0,B.ck)
t.l(new D.eMY(t,j))
t.aEN()
s=$.DU.length
if(s>1){s=B.d.dq($.DU,Math.max(0,s-9),s-1)
r=new A.O(s,new D.eMZ(),A.T(s).k("O<1,n>")).aL(0,"\n")}else r=""
s=t.e
s=s==null?null:J.t(s,"rules")
x.g.a(s)
if(s==null)s=t.dx
q=x.N
p=J.b8(s,new D.eN_(),q).aL(0,"\n")
s=t.c9D()
o=r.length===0?"":"\nCONVERSATION SO FAR:\n"+r+"\n"
n=$.fu7
w=t.a.d?3:5
break
case 3:m="Preview mode: the tutor answers here using the live readings."
w=4
break
case 5:w=6
return A.b(A.fN(A.J(["action","chat","prompt",'You are the NGMY Signal Grid trading tutor. You teach a complete beginner how trading works, using the live market data and the rules of the NGMY paper trading agent below.\nHow to answer:\n- Plain, friendly, simple English. Short sentences. No jargon without explaining it. Usually under 170 words.\n- When the question is about a market or "right now", use the LIVE DATA and quote the real numbers (price, trend, strength, RSI, last hour), then explain what they mean and what the agent\'s rules say.\n- Say clearly whether a market looks bullish, bearish or sideways and why, and what would need to happen for a buy or sell signal under the agent\'s rules.\n- This is practice. You may explain what the rules signal, but never promise profit, never say a price will surely go up or down, and never tell the student to trade real or borrowed money. Remind them briefly when it fits that signals can fail and the stop loss keeps losses small.\n- No markdown headings or tables. You may use short lines starting with "- ".\n\nAGENT RULES:\n'+p+"\n\n"+s+"\n"+o+"\nStudent: "+j+"\nTutor:"],q,x.z),!1,!1,!1,!1,B.o6),$async$KY)
case 6:l=f
s=l==null
if(s)k=null
else{q=J.t(l,"text")
q=q==null?null:B.a.i(J.k(q))
k=q}if(k==null)k=""
if(k.length!==0){s=A.aD(k,"**","")
q=A.ag("^#+\\s*",!0,!1,!0,!1)
m=A.aD(s,q,"")}else{s=s?null:J.t(l,"error")
m=J.k(s==null?"The tutor could not answer just now. Please try again.":s)}case 4:if(n!==$.fu7){w=1
break}$.DU.push(new D.a0i(!1,m))
$.aia=!1
if(t.c==null){w=1
break}t.l(new D.eN0())
t.aEN()
case 1:return A.h(u,v)}})
return A.i($async$KY,v)},
aEN(){$.aS.ry$.push(new D.eNw(this))},
aT1(d){this.gMh().CN(2)
this.KY(d)},
C(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.R(a0).ax.a===B.de,f=new D.RY(g),e=g?C.tl:C.tj,d=g?C.tl:C.tj
d=A.a([d,g?C.OA:C.Os],x.O)
w=i.a27(f,B.eI,new D.eNM(a0))
v=A.c("Trading Academy",h,h,h,h,h,h,A.l(h,h,g?C.cl:B.c,h,h,h,h,h,h,h,h,17,h,h,B.C,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
u=x.p
v=A.A(A.a([w,B.ar,A.E(A.w(A.a([v,A.c("Lessons, live signals and a tutor",h,h,h,h,h,h,A.l(h,h,g?C.bT:C.bU,h,h,h,h,h,h,h,h,11.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],u),B.B,h,B.e,B.i,0,B.p),1),A.q(h,C.fyD,B.f,h,h,new A.p(C.cI.j(0.14),h,h,A.o(999),h,h,B.m),h,h,h,h,B.h3,h,h,h)],u),B.l,h,B.e,B.i,0,h,h)
w=g?C.OH:C.Ow
t=A.o(999)
s=A.a([],u)
for(r=[C.fo5,C.fmj,C.fn1],q=r.length,p=0;p<q;++p){o={}
n=r[p]
o.a=null
o.a=n.a
m=i.gMh().d===o.a
if(m)l=g?C.na:B.c
else l=B.L
k=new A.aO(999,999)
if(m)j=g?B.c:C.na
else j=g?C.bT:C.bU
j=A.V(n.c,j,h,h,h,15)
if(m)m=g?B.c:C.na
else m=g?C.bT:C.bU
s.push(new A.bu(1,B.b9,A.aA(h,A.cY(h,new A.c_(B.aJ,B.ba,B.i,B.l,h,B.p,h,0,A.a([j,B.dU,new A.cZ(1,B.c6,A.c(n.b,h,h,B.a2,h,h,h,new A.H(!0,m,h,h,h,h,12.5,B.C,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h),h)],u),h),h,h,B.b0,new A.p(l,h,h,new A.bc(k,k,k,k),h,h,B.m),B.a3,h,h,h,h,B.xe,h,h,h),B.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new D.eNN(o,i),h,h,h,h,h,h,!1,B.a4),h))}g=A.q(h,A.A(s,B.l,h,B.e,B.i,0,h,h),B.f,h,h,new A.p(w,h,h,t,h,h,B.m),h,h,h,h,B.eH,h,h,h)
w=i.gMh()
return A.c6(h,e,A.q(h,A.bn(!0,A.w(A.a([new A.C(C.bIq,v,h),new A.C(B.apk,g,h),A.E(A.bcp(A.a([i.c99(f),i.cGR(f),i.bK6(f)],u),w,h),1)],u),B.l,h,B.e,B.i,0,B.p),!0,!1,B.ag,!0,!0),B.f,h,h,new A.p(h,h,h,h,h,new A.a7(B.aY,B.b2,B.w,d,h,h),B.m),h,h,h,h,h,h,h,h),h,!1,!1,h,h)},
a27(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.ie,t=A.K(v?B.c:C.ni,B.r,1)
return A.aE(!1,B.a3,!0,w,A.aN(!1,w,!0,A.q(w,A.V(e,v?C.cl:B.c,w,w,w,18),B.f,w,w,new A.p(w,w,t,w,w,w,B.a6),w,40,w,w,w,w,w,40),B.cz,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cz,w,w,B.ai)},
c99(d){var w,v=null,u=new A.X(C.ED,new D.eN9(this),x.E).gI(0),t=A.o(24),s=x.p
s=A.a([A.q(v,A.w(A.a([C.hpM,B.at,C.h67,B.aA,A.bv(A.o(9),A.jM(B.c.j(0.18),v,v,8,v,u/10,B.aga),B.ap),B.aj,A.c(""+u+" of 10 lessons done",v,v,v,v,v,v,B.adC,v,v,v)],s),B.B,v,B.e,B.i,0,B.p),B.f,v,v,new A.p(v,v,v,t,v,C.cgQ,B.m),v,v,v,v,B.f8,v,v,v),B.aA],s)
for(w=0;w<10;++w)s.push(this.c97(d,w))
s.push(B.aj)
s.push(A.c("Practice only, no real money. Signals and lessons are for learning; markets can always surprise.",v,v,v,v,v,v,A.l(v,v,d.a?C.bT:C.bU,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),B.K,v,v))
return A.ck(s,v,v,B.a2J,v,v,B.ah,!1)},
c97(d,e){var w,v,u,t=null,s=C.ED[e],r=this.gKZ().q(0,s.a),q=d.a,p=q?B.c.j(0.92):C.ie,o=A.o(20),n=A.K(q?B.c:C.ni,B.r,1),m=A.a([new A.ac(0,B.G,d.gIV(),B.hI,14)],x.V),l=A.o(15)
l=A.q(t,A.V(s.e,B.c,t,t,t,t),B.f,t,t,new A.p(s.f,t,t,l,t,t,B.m),t,46,t,t,t,t,t,46)
w=A.c("Lesson "+(e+1)+" \xb7 "+s.d+" min",t,t,t,t,t,t,A.l(t,t,q?C.bT:C.bU,t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
v=A.c(s.b,t,t,t,t,t,t,A.l(t,t,q?C.cl:B.c,t,t,t,t,t,t,t,t,15,t,t,B.C,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
v=A.E(A.w(A.a([w,v,A.c(s.c,t,t,t,t,t,t,A.l(t,t,q?C.bT:C.bU,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.i,0,B.p),1)
w=r?B.e4:B.eO
if(r)q=C.cI
else q=q?C.bT:C.bU
return A.aA(t,A.q(t,A.A(A.a([l,B.bd,v,A.V(w,q,t,t,t,t)],u),B.l,t,B.e,B.i,0,t,t),B.f,t,t,new A.p(p,t,n,o,m,t,B.m),t,t,t,B.d2,B.bD,t,t,t),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new D.eN8(this,s),t,t,t,t,t,t,!1,B.a4)},
coM(d){var w=this.c
w.toString
A.a6(w,!1).c8(A.e6(new D.eNs(this,d),!1,null,x.H))},
c9H(c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this,b7=null,b8="reading",b9="rsi",c0=b6.gcHM()
if(c0==null)return A.c("Live example appears once the markets have loaded.",b7,b7,b7,b7,b7,b7,A.l(b7,b7,c1.a?C.bT:C.bU,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,!0,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7)
w=J.a0(c0)
v=J.k(w.h(c0,"asset"))
u=D.bH8(c0)
t=D.dF(w.h(c0,b8))
s=D.c5(w.h(c0,"price"))
r=new D.eNd(u,c1,s)
q=new D.eNl(c1)
switch(c2){case"basics":p=u.length!==0?D.c5(J.t(B.d.gH(u),"c")):s
o=p===0?100:100*s/p
w=q.$1("Right now "+v+" is "+D.ei(s,!0,!1)+". About 4 hours ago it was "+D.ei(p,!0,!1)+".")
n=D.ei(o,!0,!1)
m=o>=100?"a win of":"a loss of"
return A.w(A.a([w,B.N,q.$1("If you had put $100 into "+v+" then, it would be worth "+n+" now: "+m+" "+D.ei(Math.abs(o-100),!0,!1)+". That difference is your profit or loss.")],x.p),B.B,b7,B.e,B.i,0,B.p)
case"candles":l=u.length!==0?B.d.gal(u):A.S(x.N,x.z)
w=J.a0(l)
n=D.c5(w.h(l,"c"))
m=D.c5(w.h(l,"o"))
k=r.$2$last$lines(24,!1)
j=D.ei(D.c5(w.h(l,"o")),!0,!1)
i=D.ei(D.c5(w.h(l,"c")),!0,!1)
n=n>=m?"GREEN: buyers won those 5 minutes":"YELLOW: sellers won those 5 minutes"
return A.w(A.a([k,B.N,q.$1("The last finished "+v+" candle opened at "+j+" and closed at "+i+", so it is "+n+". Its high was "+D.ei(D.c5(w.h(l,"h")),!0,!1)+" and its low "+D.ei(D.c5(w.h(l,"l")),!0,!1)+".")],x.p),B.B,b7,B.e,B.i,0,B.p)
case"trend":w=x.N
h=A.S(w,x.S)
for(n=b6.gzc(),m=n.length,k=x.z,j=x.f,g=0;g<n.length;n.length===m||(0,A.I)(n),++g){i=J.t(n[g],b8)
i=(j.b(i)?A.a1(i,w,k):A.S(w,k)).h(0,"bias")
f=J.k(i==null?"unknown":i)
i=h.h(0,f)
h.n(0,f,(i==null?0:i)+1)}w=r.$0()
n=t.h(0,"bias")
n=J.k(n==null?"unknown":n)
m=h.h(0,"bullish")
if(m==null)m=0
k=h.h(0,"bearish")
if(k==null)k=0
j=h.h(0,"sideways")
if(j==null)j=0
return A.w(A.a([w,B.N,q.$1(v+" is "+n.toUpperCase()+" right now. Across the markets:"+m+" bullish, "+k+" bearish, "+j+" sideways.")],x.p),B.B,b7,B.e,B.i,0,B.p)
case"ma":e=D.c5(w.h(c0,"fast"))
d=D.c5(w.h(c0,"slow"))
w=r.$0()
n=D.ei(e,!0,!1)
m=D.ei(d,!0,!1)
k=e>=d
j=k?"ABOVE":"BELOW"
k=k?"UP":"DOWN"
return A.w(A.a([w,B.N,q.$1("On "+v+" the pink fast line is at "+n+" and the purple slow line at "+m+". The fast line is "+j+" the slow line, so the short-term trend is "+k+".")],x.p),B.B,b7,B.e,B.i,0,B.p)
case"cross":w=b6.gzc()
n=A.T(w)
m=n.k("cQ<1,@>")
a0=A.B(new A.cQ(new A.X(w,new D.eNe(),n.k("X<1>")),new D.eNf(),m),m.k("L.E"))
w=b6.gzc()
n=A.T(w)
m=n.k("cQ<1,@>")
a1=A.B(new A.cQ(new A.X(w,new D.eNg(),n.k("X<1>")),new D.eNh(),m),m.k("L.E"))
w=r.$0()
if(a0.length!==0)n="Fresh BUY crosses right now: "+B.d.aL(a0,", ")+". On its next automatic check the agent would buy if it holds nothing and it is the market traded today."
else n="No fresh buy cross in any open market right now. "+(a1.length!==0?"Fresh sell crosses: "+B.d.aL(a1,", ")+". ":"")+"The agent simply waits; no signal means no trade."
return A.w(A.a([w,B.N,q.$1(n)],x.p),B.B,b7,B.e,B.i,0,B.p)
case"rsi":w=b6.gzc()
n=A.T(w).k("X<1>")
a2=A.B(new A.X(w,new D.eNi(),n),n.k("L.E"))
w=x.p
n=A.a([],w)
for(m=a2.length,k=c1.a,j=x.N,i=x.z,a3=x.f,a4=x.c,g=0;g<a2.length;a2.length===m||(0,A.I)(a2),++g){a5=a2[g]
a6=J.a0(a5)
a7=J.k(a6.h(a5,"asset"))
a8=k?C.cl:B.c
a7=A.c(a7,b7,b7,b7,b7,b7,b7,new A.H(!0,a8,b7,b7,b7,b7,12,B.C,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7)
a8=new A.aO(9,9)
a9=a6.h(a5,b8)
a9=(a3.b(a9)?A.a1(a9,j,i):A.S(j,i)).h(0,b9)
if(!(typeof a9=="number")){a9=A.cA(A.v(a9==null?"":a9))
if(a9==null)a9=0}b0=k?C.OH:C.Ow
b1=a6.h(a5,b8)
b1=(a3.b(b1)?A.a1(b1,j,i):A.S(j,i)).h(0,b9)
if(!(typeof b1=="number")){b1=A.cA(A.v(b1==null?"":b1))
if(b1==null)b1=0}if(b1>=70)b1=C.d7
else{b1=a6.h(a5,b8)
b1=(a3.b(b1)?A.a1(b1,j,i):A.S(j,i)).h(0,b9)
if(!(typeof b1=="number")){b1=A.cA(A.v(b1==null?"":b1))
if(b1==null)b1=0}b1=b1<=30?B.cJ:C.cI}b1=A.jM(b0,b7,b7,8,b7,a9/100,new A.lh(b1,a4))
a6=a6.h(a5,b8)
a6=(a3.b(a6)?A.a1(a6,j,i):A.S(j,i)).h(0,b9)
if(!(typeof a6=="number")){a6=A.cA(A.v(a6==null?"":a6))
if(a6==null)a6=0}a6=B.h.a2(a6,0)
a9=k?C.cl:B.c
n.push(new A.C(B.cA,new A.c_(B.aJ,B.e,B.i,B.l,b7,B.p,b7,0,A.a([new A.a4(70,b7,a7,b7),new A.bu(1,B.b9,new A.n5(new A.bc(a8,a8,a8,a8),B.ap,b1,b7),b7),B.aa,new A.a4(26,b7,A.c(a6,b7,b7,b7,b7,b7,b7,new A.H(!0,a9,b7,b7,b7,b7,12,B.C,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7),b7)],w),b7),b7))}n.push(q.$1("Red bars are above 70 (stretched), blue below 30 (oversold), green in between (healthy)."))
return A.w(n,B.B,b7,B.e,B.i,0,B.p)
case"risk":return A.w(A.a([q.$1("Every agent trade is about $100 (of a stock on weekdays, of a coin on weekends). "+v+" is "+D.ei(s,!0,!1)+" right now."),B.aj,q.$1("- Take profit: it sells when the trade is up $50"),q.$1("- Stop loss: it sells when the trade is down $50"),B.aj,q.$1("Win 5 and lose 5 of 10 trades: 5 x 50 - 5 x 50 = $0.00. That is break even. Win 6 of 10 and you are up $100.")],x.p),B.B,b7,B.e,B.i,0,B.p)
case"brakes":w=b6.e
if(w==null)return q.$1('Try it yourself: before your next practice day, write down "I stop after losing $50 today". If three trades in a row lose, close the app and come back tomorrow. That is exactly what the agent does.')
b2=D.dF(J.t(w,"state"))
w=b6.e
w=D.ei(D.c5(D.dF(w==null?b7:J.t(w,"today")).h(0,"day_pnl")),!0,!0)
n=D.ei(D.c5(b2.h(0,"totalPnl")),!0,!0)
m=J.z(b2.h(0,"brakePaused"),!0)?"The brake is ON right now.":"Both brakes are off, it can keep trading."
return q.$1("Today the agent is at "+w+" (the daily stop is -$50) and "+n+" all time (the brake is -$100)."+m)
case"hours":if(b6.f!=null)b3=b6.fr
else{w=b6.e
b3=J.z(D.dF(w==null?b7:J.t(w,"market")).h(0,"stockOpen"),!0)}b4=B.d.aR(b6.ay,new D.eNj())
w=b3?"OPEN":"CLOSED"
n=b4?"OPEN":"CLOSED"
return q.$1("Right now the US stock market is "+w+", the forex market is "+n+", and crypto is open, as always.")
case"practice":w=b6.e
if(w==null){w=b6.gav8()
return q.$1("Right now "+new A.X(w,new D.eNk(),A.T(w).k("X<1>")).gI(0)+" of "+b6.gav8().length+" markets have signals that worked at least half the time lately. That is why a journal and many trades matter: some markets suit a method, others do not.")}b5=D.dF(J.t(w,"record"))
w=b5.h(0,"trades")
w=A.v(w==null?0:w)
n=b5.h(0,"wins")
n=A.v(n==null?0:n)
m=b5.h(0,"losses")
return q.$1("The agent journal so far: "+w+" finished trades, "+n+" wins and "+A.v(m==null?0:m)+" losses. Keep watching until there are at least 20 before judging it.")}return B.bL},
cGR(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=B.a.i(g.ch),d=g.gav8(),a0=A.T(d).k("X<1>"),a1=A.B(new A.X(d,new D.eNB(g,e.toLowerCase()),a0),a0.k("L.E"))
B.d.aZ(a1,new D.eNC())
w=g.db
if(g.r==null)v=0
else{e=Date.now()
u=g.r
u.toString
v=B.n.ao(new A.W(e,0,!1).bw(u).a,1e6)}if(v<20)t="just now"
else t=v<60?""+v+" s ago":""+B.n.ao(v,60)+" min ago"
e=x.p
u=A.a([],e)
for(s=a2.a,r=0;r<4;++r){q=C.d97[r]
if(g.cx===q)p=s?C.na:B.c
else p=s?B.c.j(0.92):C.ie
o=new A.aO(999,999)
n=new A.ax(s?C.oW:C.oR,1,B.r,-1)
m=q==="All"?"All "+d.length:q+" "+new A.X(d,new D.eND(q),a0).gI(0)
if(g.cx===q)l=s?B.c:C.na
else l=s?C.cl:B.c
B.d.u(u,A.a([A.aA(f,A.q(f,A.c(m,f,f,f,f,f,f,new A.H(!0,l,f,f,f,f,12,B.C,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.p(p,f,new A.bE(n,n,n,n),new A.bc(o,o,o,o),f,f,B.m),f,f,f,f,C.bIz,f,f,f),B.y,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new D.eNE(g,q),f,f,f,f,f,f,!1,B.a4),B.b5],e))}a0=A.E(A.cb(A.A(u,B.l,f,B.e,B.i,0,f,f),B.t,f,B.y,f,f,f,f,f,B.aJ),1)
u=g.CW?B.cE:B.eR
u=A.a([A.A(A.a([a0,B.b5,g.a27(a2,u,new D.eNF(g))],e),B.l,f,B.e,B.i,0,f,f)],e)
if(g.CW){a0=A.l(f,f,s?C.cl:B.c,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f)
p=A.l(f,f,s?C.bT:C.bU,f,f,f,f,f,f,f,f,13,f,f,f,f,f,!0,f,f,f,f,f,f,f,f)
o=A.V(B.eR,s?C.bT:C.bU,f,f,f,f)
m=s?B.c.j(0.92):C.ie
l=A.o(999)
k=s?C.oW:C.oR
j=A.o(999)
i=s?C.oW:C.oR
B.d.u(u,A.a([B.T,A.aP(f,B.M,!0,f,!0,B.t,f,A.aQ(),g.cy,f,f,f,f,f,2,A.bB(f,new A.b6(4,l,new A.ax(k,1,B.r,-1)),f,B.fd,f,f,f,f,!0,new A.b6(4,j,new A.ax(i,1,B.r,-1)),f,f,f,f,f,m,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,p,"Search a market, for example EUR/USD, GBP or Bitcoin",f,f,f,f,f,f,f,f,f,!0,!0,!1,f,o,f,f,f,f,f,f,f,f,f,f,f,f),B.y,!0,f,!0,f,!1,f,B.am,f,f,f,f,f,f,f,f,f,1,f,f,!1,"\u2022",f,new D.eNG(g),f,f,f,!1,f,f,!1,f,!0,f,B.ad,f,f,f,f,f,f,f,f,f,f,f,a0,!0,B.a8,f,B.an,f,f,f,f)],e))}u.push(B.af)
u.push(g.bIL(a2))
if(J.z(w.h(0,"paused"),!0)){a0=w.h(0,"pauseReason")
a0=A.v(a0==null?"Record too weak \u2014 signals paused until the pattern improves.":a0)
p=B.h.L(D.c5(w.h(0,"paperStreak")))
o=w.h(0,"liftStreak")
u.push(new A.C(B.kP,A.c(a0+" ("+p+" of "+B.h.L(D.c5(o==null?10:o))+" paper wins in a row to lift it)",f,f,f,f,f,f,C.fUh,B.K,f,f),f))}u.push(B.N)
u.push(A.A(A.a([C.c2t,B.dU,new A.cZ(1,B.c6,A.c("Live confirmations \xb7 updated "+t+" \xb7 signals are only given at the 30-minute checks",f,f,f,f,f,f,A.l(f,f,s?C.bT:C.bU,f,f,f,f,f,f,f,f,11,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),B.K,f,f),f)],e),B.l,f,B.ba,B.i,0,f,f))
u.push(B.af)
if(d.length===0)u.push(A.c("Loading the markets...",f,f,f,f,f,f,A.l(f,f,s?C.bT:C.bU,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
if(d.length!==0&&a1.length===0){e=g.ch
u.push(A.at(A.c('No market matches "'+e+'".',f,f,f,f,f,f,A.l(f,f,s?C.bT:C.bU,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),f,f,f))}for(e=a1.length,r=0;r<a1.length;a1.length===e||(0,A.I)(a1),++r){h=a1[r]
u.push(D.hSc(a2,h,!1,new D.eNH(g,h)))}u.push(g.cGQ(a2))
u.push(A.c("Signals are opinions from price patterns, not guarantees. Even strong signals lose. Signals only: nothing is ever traded here.",f,f,f,f,f,f,A.l(f,f,s?C.bT:C.bU,f,f,f,f,f,f,f,f,11,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),B.K,f,f))
return A.Gw(A.ck(u,f,f,B.a2J,f,f,B.ah,!1),f,g.gcji())},
cGQ(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="direction",d="graded",a0="exit_price",a1="move_pct",a2=x.g.a(this.db.h(0,"history"))
if(a2==null)a2=B.bK
a2=J.cL(a2,x.f)
a2=A.cv(a2,new D.eNx(),a2.$ti.k("L.E"),x.P)
w=A.B(a2,A.a3(a2).k("L.E"))
a2=a3.a
v=a2?B.c.j(0.92):C.ie
u=A.o(20)
t=A.K(a2?B.c:C.ni,B.r,1)
s=A.c("Signal history",f,f,f,f,f,f,A.l(f,f,a2?C.cl:B.c,f,f,f,f,f,f,f,f,15,f,f,B.C,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
r=x.p
s=A.a([s,B.at,A.c("Every STRONG signal, graded at its 30-minute expiry: did the price finish its way? The record is the record.",f,f,f,f,f,f,A.l(f,f,a2?C.bT:C.bU,f,f,f,f,f,f,f,f,11.5,f,f,f,f,1.3,!0,f,f,f,f,f,f,f,f),f,f,f),B.N],r)
if(w.length===0)s.push(A.c("No STRONG signals yet. Zero signals is a correct outcome when the confirmations do not all agree.",f,f,f,f,f,f,A.l(f,f,a2?C.bT:C.bU,f,f,f,f,f,f,f,f,12.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
for(q=w.length,p=0;p<w.length;w.length===q||(0,A.I)(w),++p){o=w[p]
n=a2?C.oW:C.oR
m=J.a0(o)
l=(J.z(m.h(o,e),"BUY")?C.cI:C.d7).j(0.14)
k=new A.aO(8,8)
j=A.v(m.h(o,e))
i=J.z(m.h(o,e),"BUY")?C.cI:C.d7
l=A.q(B.z,A.c(j,f,f,f,f,f,f,new A.H(!0,i,f,f,f,f,11,B.u,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.p(l,f,f,new A.bc(k,k,k,k),f,f,B.m),f,f,f,f,B.tP,f,f,46)
k=A.v(m.h(o,"market"))
j=m.h(o,"price")
if(!(typeof j=="number")){j=A.cA(A.v(j==null?"":j))
if(j==null)j=0}i=m.h(o,"price")
if(!(typeof i=="number")){i=A.cA(A.v(i==null?"":i))
if(i==null)i=0}j=B.h.a2(j,i<10?4:2)
i=a2?C.cl:B.c
k=A.c(k+" at "+j,f,f,f,f,f,f,new A.H(!0,i,f,f,f,f,13,B.C,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f)
j=m.h(o,"et_time")
j=A.v(j==null?"":j)
if(J.z(m.h(o,d),!0)){i=m.h(o,a0)
if(!(typeof i=="number")){i=A.cA(A.v(i==null?"":i))
if(i==null)i=0}h=m.h(o,a0)
if(!(typeof h=="number")){h=A.cA(A.v(h==null?"":h))
if(h==null)h=0}i=B.h.a2(i,h<10?4:2)
h=m.h(o,a1)
if(!(typeof h=="number")){h=A.cA(A.v(h==null?"":h))
if(h==null)h=0}h=h>=0?"+":""
g=m.h(o,a1)
if(!(typeof g=="number")){g=A.cA(A.v(g==null?"":g))
if(g==null)g=0}g=" \xb7 then "+i+" ("+h+B.h.a2(g,2)+"%)"
i=g}else i=""
h=a2?C.bT:C.bU
k=A.w(A.a([k,A.c(j+i,f,f,f,f,f,f,new A.H(!0,h,f,f,f,f,11,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f)],r),B.B,f,B.e,B.i,0,B.p)
j=J.z(m.h(o,d),!0)?A.v(m.h(o,"result")):"PENDING"
if(!J.z(m.h(o,d),!0))m=B.b4
else m=J.z(m.h(o,"result"),"WIN")?C.cI:C.d7
i=m.j(0.14)
h=new A.aO(999,999)
s.push(A.q(f,new A.c_(B.aJ,B.e,B.i,B.l,f,B.p,f,0,A.a([l,B.ar,new A.bu(1,B.b9,k,f),A.q(f,A.c(j,f,f,f,f,f,f,new A.H(!0,m,f,f,f,f,10.5,B.u,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.p(i,f,f,new A.bc(h,h,h,h),f,f,B.m),f,f,f,f,B.f9,f,f,f)],r),f),B.f,f,f,new A.p(f,f,new A.bE(B.a1,B.a1,new A.ax(n,1,B.r,-1),B.a1),f,f,f,B.m),f,f,f,f,B.hD,f,f,f))}return A.q(f,A.w(s,B.B,f,B.e,B.i,0,B.p),B.f,f,f,new A.p(v,f,t,u,f,f,B.m),f,f,f,C.bHc,B.bD,f,f,f)},
bIL(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=new A.X(C.ED,new D.eMU(h),x.E).gI(0),e=h.z||h.y
if(!e)w=new A.b_([B.j9,B.b4,"Signal alerts unlock when you finish all 10 lessons ("+f+" of 10 done). You will be told the market and STRONG BUY or SELL (only when all 5 confirmations agree), built for a 15\u201330 minute expiry.","Go to lessons"])
else w=!h.Q?C.fu3:C.fth
v=w.a
u=v[0]
t=g
s=g
r=g
q=v[1]
p=v[2]
o=v[3]
r=o
s=p
t=q
n=u
v=t.j(0.12)
m=A.o(16)
l=A.K(t.j(0.45),B.r,1)
k=A.V(n,t,g,g,g,g)
j=x.p
k=A.a([k,B.ar,A.E(A.c(s,g,g,g,g,g,g,A.l(g,g,d.a?C.cl:B.c,g,g,g,g,g,g,g,g,12,g,g,g,g,1.35,!0,g,g,g,g,g,g,g,g),g,g,g),1)],j)
if(r!=null){i=A.bp(t,g,g,g,g,g,B.ez,g,g,g,g,g)
B.d.u(k,A.a([B.aa,A.bI(A.c(r,g,g,g,g,g,g,B.pA,g,g,g),g,new D.eMV(h,e),i)],j))}return A.q(g,A.A(k,B.l,g,B.e,B.i,0,g,g),B.f,g,g,new A.p(v,g,l,m,g,g,B.m),g,g,g,B.dY,B.bg,g,g,g)},
bK6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.p,h=A.a([],i)
if($.DU.length===0){w=d.a
v=w?B.c.j(0.92):C.ie
u=A.o(22)
t=A.K(w?B.c:C.ni,B.r,1)
s=A.q(j,C.c3p,B.f,j,j,E.ahu,j,40,j,j,j,j,j,40)
s=A.A(A.a([s,B.ar,A.E(A.c("Your trading tutor",j,j,j,j,j,j,A.l(j,j,w?C.cl:B.c,j,j,j,j,j,j,j,j,16,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),1)],i),B.l,j,B.e,B.i,0,j,j)
v=A.q(j,A.w(A.a([s,B.N,A.c("Ask anything about trading. The tutor sees the same live prices and readings as the agent, so it can explain what each market is doing right now.",j,j,j,j,j,j,A.l(j,j,w?C.bT:C.bU,j,j,j,j,j,j,j,j,12.5,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)],i),B.B,j,B.e,B.i,0,B.p),B.f,j,j,new A.p(v,j,t,u,j,j,B.m),j,j,j,j,B.bR,j,j,j)
u=A.a([],i)
for(r=0;r<6;++r){q=C.dfE[r]
t=w?C.cl:B.c
t=A.c(q,j,j,j,j,j,j,new A.H(!0,t,j,j,j,j,12,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)
s=w?B.c.j(0.92):C.ie
p=w?C.oW:C.oR
o=new A.aO(999,999)
u.push(A.lN(j,s,j,t,j,new D.eMW(k,q),j,new A.ba(new A.bc(o,o,o,o),B.a1),new A.ax(p,1,B.r,-1),j))}B.d.u(h,A.a([v,B.af,A.bV(B.bE,u,B.bp,j,8,8)],i))}for(w=$.DU.length,v=d.a,r=0;r<$.DU.length;$.DU.length===w||(0,A.I)($.DU),++r){n=$.DU[r]
u=n.a
t=u?B.a9:B.a5
if(u)s=v?C.na:B.c
else s=v?B.c.j(0.92):C.ie
p=u?18:4
o=u?4:18
if(u)m=j
else{l=new A.ax(v?B.c:C.ni,1,B.r,-1)
m=new A.bE(l,l,l,l)}if(u)u=v?B.c:C.na
else u=v?C.cl:B.c
h.push(new A.bK(t,j,j,A.q(j,A.yW(n.b,new A.H(!0,u,j,j,j,j,13.5,j,j,j,j,j,1.4,j,j,j,j,j,j,j,j,j,j,j,j,j),j),B.f,j,F.ah3,new A.p(s,j,m,new A.bc(B.ib,B.ib,new A.aO(p,p),new A.aO(o,o)),j,j,B.m),j,j,j,B.jF,B.hs,j,j,j),j))}if($.aia){w=v?B.c.j(0.92):C.ie
u=A.o(18)
h.push(new A.bK(B.a5,j,j,A.q(j,A.A(A.a([B.X2,B.aa,A.c("Reading the markets...",j,j,j,j,j,j,A.l(j,j,v?C.bT:C.bU,j,j,j,j,j,j,j,j,12.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],i),B.l,j,B.e,B.P,0,j,j),B.f,j,j,new A.p(w,j,j,u,j,j,B.m),j,j,j,B.hr,B.hs,j,j,j),j))}h=A.E(A.ck(h,k.ax,j,C.bJO,j,j,B.ah,!1),1)
w=A.l(j,j,v?C.cl:B.c,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j)
u=A.l(j,j,v?C.bT:C.bU,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j)
t=v?B.c.j(0.92):C.ie
s=A.o(999)
p=v?C.oW:C.oR
o=A.o(999)
m=v?C.oW:C.oR
w=A.E(A.aP(j,B.M,!1,j,!0,B.t,j,A.aQ(),k.at,j,j,j,j,j,2,A.bB(j,new A.b6(4,s,new A.ax(p,1,B.r,-1)),j,B.zI,j,j,j,j,!0,new A.b6(4,o,new A.ax(m,1,B.r,-1)),j,j,j,j,j,t,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,u,"Ask about trading or a market...",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),B.y,!0,j,!0,j,!1,j,B.am,j,j,j,j,j,j,j,j,j,4,1,j,!1,"\u2022",j,j,j,k.gcjh(),j,!1,j,j,!1,j,!0,j,B.ad,j,j,j,j,j,j,j,j,j,j,j,w,!0,B.a8,j,B.an,j,B.Xh,j,j),1)
u=v?C.na:B.c
t=$.aia?j:new D.eMX(k)
return A.w(A.a([h,A.q(j,A.A(A.a([w,B.aa,A.aE(!1,B.a3,!0,j,A.aN(!1,j,!0,new A.a4(48,48,A.V(B.p7,v?B.c:C.na,j,j,j,j),j),B.cz,!0,j,j,j,j,j,j,j,j,j,j,j,t,j,j,j,j,j,j,j),B.f,u,0,j,j,B.cz,j,j,B.ai)],i),B.l,j,B.e,B.i,0,j,j),B.f,j,j,j,j,j,j,j,B.Dn,j,j,j)],i),B.l,j,B.e,B.i,0,B.p)}}
D.a1o.prototype={
R(){var w=x.S
return new D.bmX(A.S(w,w))},
d1A(d){return this.e.$0()},
d4l(d){return this.x.$1(d)},
rL(){return this.y.$0()},
d2T(d){return this.z.$1(d)},
gd5(d){return this.w}}
D.bmX.prototype={
Y(){var w,v,u,t,s,r,q,p,o,n=this
n.a5()
w=C.dPX.h(0,n.a.c.a)
n.d=w==null?n.a.c.x:w
v=n.a.w
u=new D.dz2()
t=new D.dz0()
w=u.$1(v.h(0,"slots"))
s=A.T(w).k("X<1>")
w=A.B(new A.X(w,new D.dyZ(n),s),s.k("L.E"))
n.e=w
w=w.length
s=n.d.length
if(w!==Math.min(10,s)){w=x.S
r=J.e5(s,w)
for(q=0;q<s;++q)r[q]=q
B.d.e_(r,B.cX)
n.e=A.cD(r,0,A.dw(Math.min(10,n.d.length),"count",w),A.T(r).c).d7(0)}w=u.$1(v.h(0,"right"))
n.f=A.jy(w,A.T(w).c)
n.r=t.$1(v.h(0,"tries"))
n.w=t.$1(v.h(0,"locks"))
n.x=u.$1(v.h(0,"used"))
for(w=n.e,s=w.length,p=0;p<w.length;w.length===s||(0,A.I)(w),++p){o=w[p]
if(!B.d.q(n.x,o))B.d.K(n.x,o)}n.bdF(!1)
n.z=A.d5(B.fg,new D.dz_(n))},
t(){var w=this.z
if(w!=null)w.a3(0)
this.a4()},
b5q(){var w,v,u,t,s,r,q=this,p=q.a
p.toString
w=q.e
w===$&&A.d()
v=q.f
v===$&&A.d()
v=A.B(v,A.a3(v).k("cl.E"))
u=q.r
u===$&&A.d()
t=x.N
s=x.S
u=u.j9(u,new D.dyR(),t,s)
r=q.w
r===$&&A.d()
s=r.j9(r,new D.dyS(),t,s)
r=q.x
r===$&&A.d()
return p.d4l(A.J(["slots",w,"right",v,"tries",u,"locks",s,"used",r],t,x.z))},
bdF(d){var w,v,u,t,s,r,q,p,o,n=this,m=Date.now(),l=n.y,k=x.X,j=!1,i=0
for(;;){w=n.e
w===$&&A.d()
if(!(i<w.length))break
A:{v=w[i]
w=n.w
w===$&&A.d()
u=w.h(0,v)
if(u==null||u>m)break A
w=n.d
w===$&&A.d()
t=w.length
s=A.a(new Array(t),k)
for(r=0;r<t;++r)s[r]=r
w=A.T(s).k("X<1>")
q=A.B(new A.X(s,new D.dyT(n),w),w.k("L.E"))
if(q.length!==0)p=q
else{t=n.d.length
s=A.a(new Array(t),k)
for(r=0;r<t;++r)s[r]=r
w=A.T(s).k("X<1>")
p=A.B(new A.X(s,new D.dyU(n),w),w.k("L.E"))}w=p.length
if(w===0)o=v
else o=p[B.cX.aw(w)]
n.w.U(0,v)
w=n.r
w===$&&A.d()
w.U(0,v)
l.U(0,v)
n.e[i]=o
w=n.x
w===$&&A.d()
if(!B.d.q(w,o))B.d.K(n.x,o)
j=!0}++i}if(j&&d)n.b5q()},
cJz(){return this.bdF(!0)},
cpQ(d){var w,v,u,t,s=this.d
s===$&&A.d()
w=s[d].b.length
s=J.e5(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=this.x
u===$&&A.d()
t=new A.dZ()
t.cP(d*7919+u.length)
B.d.e_(s,t)
return s},
cjg(d,e){var w=this,v=w.f
v===$&&A.d()
if(!v.q(0,d)){v=w.w
v===$&&A.d()
v=v.am(0,d)}else v=!0
if(v)return
w.l(new D.dyP(w,e,d))
w.b5q()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.R(d).ax.a===B.de,i=new D.RY(j),h=l.a.c,g=l.e
g===$&&A.d()
w=l.f
w===$&&A.d()
v=new A.X(g,w.gjM(w),A.T(g).k("X<1>")).gI(0)
u=v===l.e.length
g=j?C.tl:C.tj
w=j?C.tl:C.tj
t=j?C.OA:C.Os
s=x.O
t=A.a([w,t],s)
w=A.aI(k,k,k,k,A.V(B.eI,j?C.cl:B.c,k,k,k,18),k,k,k,new D.dyV(d),k,k,k,k,k,k)
r=l.a.d
q=x.p
r=A.A(A.a([w,B.aW,A.c("Lesson "+r+" of 10",k,k,k,k,k,k,A.l(k,k,j?C.bT:C.bU,k,k,k,k,k,k,k,k,12,k,k,B.O,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.l,k,B.e,B.i,0,k,k)
w=A.o(24)
p=h.f
o=A.ap(p,B.v,0.35)
o.toString
s=A.a([p,o],s)
o=B.c.j(0.2)
p=A.o(16)
s=A.a([r,A.q(k,A.A(A.a([A.q(k,A.V(h.e,B.c,k,k,k,28),B.f,k,k,new A.p(o,k,k,p,k,k,B.m),k,52,k,k,k,k,k,52),B.eD,A.E(A.w(A.a([A.c(h.b,k,k,k,k,k,k,B.fX,k,k,k),A.c(h.c+" \xb7 "+h.d+" min",k,k,k,k,k,k,B.nG,k,k,k)],q),B.B,k,B.e,B.i,0,B.p),1)],q),B.l,k,B.e,B.i,0,k,k),B.f,k,k,new A.p(k,k,k,w,k,new A.a7(B.a5,B.a9,B.w,s,k,k),B.m),k,k,k,k,B.f8,k,k,k),B.aA],q)
for(w=h.w,n=0;n<4;++n){r=w[n]
p=j?C.cl:B.c
p=A.c(r.a,k,k,k,k,k,k,new A.H(!0,p,k,k,k,k,16,B.C,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
o=j?C.cl:B.c
B.d.u(s,A.a([p,B.at,A.c(r.b,k,k,k,k,k,k,new A.H(!0,o,k,k,k,k,14,k,k,k,k,k,1.5,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),B.aA],q))}w=j?B.c.j(0.92):C.ie
r=A.o(22)
p=A.K(C.cI.j(0.45),B.r,1.5)
s.push(A.q(k,A.w(A.a([A.A(A.a([C.bZU,B.b5,A.c("See it live right now",k,k,k,k,k,k,A.l(k,k,j?C.cl:B.c,k,k,k,k,k,k,k,k,14,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.l,k,B.e,B.i,0,k,k),B.T,l.a.d1A(0)],q),B.B,k,B.e,B.i,0,B.p),B.f,k,k,new A.p(w,k,p,r,k,k,B.m),k,k,k,k,B.bD,k,k,k))
s.push(B.bx)
w=A.c("Quiz",k,k,k,k,k,k,A.l(k,k,j?C.cl:B.c,k,k,k,k,k,k,k,k,16,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r=""+v+" of "
p=l.e.length
if(u)o=C.cI
else o=j?C.bT:C.bU
s.push(A.A(A.a([w,B.aW,A.c(r+p+" right",k,k,k,k,k,k,A.l(k,k,o,k,k,k,k,k,k,k,k,12.5,k,k,B.C,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.l,k,B.e,B.i,0,k,k))
s.push(B.aj)
o=A.o(9)
w=l.e.length
w=w===0?0:v/w
s.push(A.bv(o,A.jM(j?C.OH:C.Ow,k,k,7,k,w,C.b7p),B.ap))
s.push(B.N)
w=l.a.f?"Admin: you can retry any question.":"Get all 10 right to finish. A wrong answer gets one more try; wrong twice and that question locks for 5 minutes, then a new question takes its place."
s.push(A.c(w,k,k,k,k,k,k,A.l(k,k,j?C.bT:C.bU,k,k,k,k,k,k,k,k,11.8,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k))
s.push(B.T)
for(m=0;w=l.e,m<w.length;++m)s.push(l.cxd(i,m,w[m]))
s.push(B.N)
w=j?C.cl:B.c
p=j?C.oW:C.oR
p=A.E(A.eo(C.c5F,k,C.h4P,new D.dyW(l,h),A.dm(k,k,k,k,k,k,k,k,k,w,k,k,B.cq,k,new A.ba(A.o(999),B.a1),new A.ax(p,1.5,B.r,-1),k,k,k,k)),1)
w=!u
if(!w||l.a.r)j=C.cI
else j=j?C.bT:C.bU
j=A.bp(j,k,k,k,k,k,B.cq,k,new A.ba(A.o(999),B.a1),k,k,k)
o=!w||l.a.r?new D.dyX(l,d):k
s.push(A.A(A.a([p,B.ar,A.E(A.di(B.RP,k,A.c(!w||l.a.r?"Finish lesson":r+l.e.length+" right",k,k,k,k,k,k,B.cg,k,k,k),o,j),1)],q),B.l,k,B.e,B.i,0,k,k))
return A.c6(k,g,A.q(k,A.bn(!0,A.ck(s,k,k,C.bJV,k,k,B.ah,!1),!0,!1,B.ag,!0,!0),B.f,k,k,new A.p(k,k,k,k,k,new A.a7(B.aY,B.b2,B.w,t,k,k),B.m),k,k,k,k,k,k,k,k),k,!1,!1,k,k)},
cxd(a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a5.d
a7===$&&A.d()
w=a7[b0]
a7=a5.f
a7===$&&A.d()
v=a7.q(0,b0)
a7=a5.w
a7===$&&A.d()
u=a7.h(0,b0)
a7=a5.r
a7===$&&A.d()
t=a7.h(0,b0)
if(t==null)t=0
s=a5.y.h(0,b0)
if(u!=null){a7=A.dy(0,0,0,Math.max(0,u-Date.now()),0,0).a
r=B.n.ao(a7,6e7)
q=B.a.b0(B.n.v(B.n.F(B.n.ao(a7,1e6),60)),2,"0")
a7=a8.a
p=a7?C.r9:C.ra
o=A.o(20)
n=A.K(C.d7.j(0.4),B.r,1)
m=A.c("Question "+(a9+1)+" is locked",a6,a6,a6,a6,a6,a6,A.l(a6,a6,a7?C.cl:B.c,a6,a6,a6,a6,a6,a6,a6,a6,14,a6,a6,B.C,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
l=x.p
return A.q(a6,A.A(A.a([C.c7N,B.ar,A.E(A.w(A.a([m,A.c("Wrong twice. Re-read the lesson; a new question appears in "+r+":"+q+".",a6,a6,a6,a6,a6,a6,A.l(a6,a6,a7?C.bT:C.bU,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,a6,a6,1.35,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],l),B.B,a6,B.e,B.i,0,B.p),1)],l),B.l,a6,B.e,B.i,0,a6,a6),B.f,a6,a6,new A.p(p,a6,n,o,a6,a6,B.m),a6,a6,a6,B.d2,B.bD,a6,a6,a6)}a7=a8.a
p=a7?B.c.j(0.92):C.ie
o=A.o(20)
if(v)n=C.cI.j(0.6)
else n=a7?B.c:C.ni
n=A.K(n,B.r,v?1.5:1)
m=x.p
l=A.a([A.c(""+(a9+1)+". "+w.a,a6,a6,a6,a6,a6,a6,A.l(a6,a6,a7?C.cl:B.c,a6,a6,a6,a6,a6,a6,a6,a6,14,a6,a6,B.C,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.N],m)
for(k=a5.cpQ(b0),j=k.length,i=!v,h=w.b,g=w.c,f=0;f<k.length;k.length===j||(0,A.I)(k),++f){e=k[f]
d=v?a6:new D.dyQ(a5,b0,e)
if(v&&e===g)a0=C.cI.j(0.14)
else if(s===e)a0=C.d7.j(0.12)
else a0=a7?C.r9:C.ra
a1=new A.aO(14,14)
if(v&&e===g)a2=C.cI
else a2=s===e?C.d7:B.L
a3=new A.ax(a2,1,B.r,-1)
a2=h[e]
a4=a7?C.cl:B.c
a2=A.a([new A.bu(1,B.b9,A.c(a2,a6,a6,a6,a6,a6,a6,new A.H(!0,a4,a6,a6,a6,a6,13.5,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6)],m)
if(v&&e===g)a2.push(C.c39)
if(i&&s===e)a2.push(C.c9a)
l.push(A.aA(a6,A.q(a6,new A.c_(B.aJ,B.e,B.i,B.l,a6,B.p,a6,0,a2,a6),B.f,a6,a6,new A.p(a0,a6,new A.bE(a3,a3,a3,a3),new A.bc(a1,a1,a1,a1),a6,a6,B.m),a6,a6,a6,B.ey,B.en,a6,a6,a6),B.y,!1,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,B.a4))}if(v)l.push(A.c("Right! "+w.d,a6,a6,a6,a6,a6,a6,C.fZE,a6,a6,a6))
else if(t===1&&!a5.a.f)l.push(C.h7C)
else if(t>=1)l.push(C.h5_)
return A.q(a6,A.w(l,B.B,a6,B.e,B.i,0,B.p),B.f,a6,a6,new A.p(p,a6,n,o,a6,a6,B.m),a6,a6,a6,B.d2,B.bD,a6,a6,a6)}}
D.aQN.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a8(0,w.gbF())
w.ab$=null
w.a4()},
b_(){this.b9()
this.b6()
this.bG()}}
var z=a.updateTypes(["P(uH)","az<~>()","~()","Yi(Z)","P(Rs)","az<~>(n)","n(a0i)","a1o(Z)"])
D.eMR.prototype={
$1(d){var w=this.a
if(w.c!=null)w.zp(!0)},
$S:26}
D.eMS.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.v1(v))w.zp(!0)},
$S:10}
D.eM7.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
D.eMo.prototype={
$1(d){var w=this.a.as,v=w.f
if(v.length!==0){v=B.d.gd1(v).Q
v.toString
w.io(B.h.D(Math.min(this.b*160-16,v),0,1/0))}},
$S:7}
D.eM9.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eMn.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eMq.prototype={
$0(){var w=this.a,v=w.f=!1,u=this.b,t=u==null
if(!t?J.z(J.t(u,"ok"),!0):v){w.d=u
w.ay=null}else{v=t?null:J.t(u,"error")
w.ay=J.k(v==null?"Could not reach the server. Pull down to try again.":v)
if(!J.z(t?null:J.t(u,"ownerOnly"),!0))v=J.z(t?null:J.t(u,"setupNeeded"),!0)
else v=!0
if(v)w.d=null}},
$S:0}
D.eMr.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.w=J.ab(v)>=30},
$S:0}
D.eM6.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.eM8.prototype={
$0(){var w,v,u=this,t=u.a
if(u.b){w=A.B(t.e,x.P)
v=u.c
B.d.u(w,v)}else{w=u.c
v=w}t.e=w
t.w=J.ab(v)>=30},
$S:0}
D.eMz.prototype={
$1(d){var w=null
return A.en(A.a([A.bG(!1,B.dy,w,w,!0,w,w,w,new D.eMx(d),w,w),A.bI(C.hsh,w,new D.eMy(d),w)],x.p),w,w,w,C.hsH,w,w,w,w,C.h9c,w)},
$S:18}
D.eMx.prototype={
$0(){A.a6(this.a,!1).N(!1)
return null},
$S:0}
D.eMy.prototype={
$0(){A.a6(this.a,!1).N(!0)
return null},
$S:0}
D.eMA.prototype={
$0(){var w,v,u,t,s=this.a
s.r=!0
w=s.d
if(w!=null){v=x.N
u=x.z
w=A.dD(w,v,u)
t=s.d
t.toString
u=A.dD(D.dF(J.t(t,"state")),v,u)
v=this.b
u.n(0,"enabled",v)
if(v)u.n(0,"brakePaused",!1)
w.n(0,"state",u)
s.d=w}},
$S:0}
D.eMB.prototype={
$0(){var w=this,v=w.a,u=v.r=!1,t=w.b
if(t){u=w.c
u.toString
u=J.t(u,"state")!=null}if(u)v.d=w.c
else if(!t)v.d=w.d},
$S:0}
D.eMg.prototype={
$1(d){var w=this.a,v=w.d
w.a.toString
return D.hqu(v,!1)},
$S:z+3}
D.eMt.prototype={
$0(){return this.a.r=!0},
$S:0}
D.eMu.prototype={
$0(){var w=this.a,v=w.r=!1,u=this.b
if(u!=null?J.z(J.t(u,"ok"),!0):v)w.d=u},
$S:0}
D.eMv.prototype={
$1(d){var w=this
return A.oo(new D.eMs(w.a,w.b,w.c,w.d),!1,0.8,0.95,0.25,!1,null)},
$S:130}
D.eMs.prototype={
$2(d,e){var w=this
return w.a.cCp(w.b,w.c,D.dF(J.t(w.d,"state")),e)},
$S:2107}
D.eMw.prototype={
$2(d,e){return B.h.aQ(D.eME(d),D.eME(e))},
$S:41}
D.eMQ.prototype={
$0(){return this.a.zp(!0)},
$S:1}
D.eML.prototype={
$0(){var w=this.a.c
w.toString
return A.OE(w)},
$S:0}
D.eMM.prototype={
$0(){return this.a.zp(!0)},
$S:0}
D.eLV.prototype={
$1(d){var w,v=J.a0(d)
if(!J.z(v.h(d,"today"),!0)){v=v.h(d,"asset")
w=this.a
v=J.z(v,w==null?null:w.h(0,"symbol"))}else v=!0
return v},
$S:4}
D.eLW.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.Q)},
$S:4}
D.eLX.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a)},
$S:4}
D.eLY.prototype={
$0(){var w=this
return B.d.du(w.a,new D.eLT(w.b),new D.eLU(w.c,w.d))},
$S:141}
D.eLT.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a)},
$S:4}
D.eLU.prototype={
$0(){var w=this.a
return w.length===0?this.b:B.d.gH(w)},
$S:141}
D.eLZ.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.eM_.prototype={
$0(){return this.a},
$S:141}
D.eMH.prototype={
$1(d){return A.v(d)},
$S:15}
D.eMI.prototype={
$1(d){return A.v(d)},
$S:15}
D.eMJ.prototype={
$1(d){return B.a.q(d,"/")},
$S:3}
D.eMK.prototype={
$1(d){return!B.a.q(d,"/")},
$S:3}
D.eMD.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=v.a.cLT(t,v.c,v.d)
t=t.a
w=A.fu(u,u,t?B.c.j(0.92):C.ie,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.nD,u,u,u,u,u,u)
return A.eG(u,B.L,A.aE(!1,B.a3,!0,u,A.w(A.a([s,B.T,A.bG(!1,A.c("Got it",u,u,u,u,u,u,A.l(u,u,t?C.cl:B.c,u,u,u,u,u,u,u,u,u,u,u,B.C,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u,!0,u,u,u,new D.eMC(d),u,w)],x.p),B.l,u,B.e,B.P,0,B.p),B.f,B.L,0,u,u,u,u,u,B.ai),u,u,u,B.zL,u,B.db,u,u,u)},
$S:45}
D.eMC.prototype={
$0(){return A.a6(this.a,!1).e3()},
$S:0}
D.eMG.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.c
s.toString
w=2
return A.b(A.a6(s,!1).c8(A.e6(new D.eMF(u.b),!1,null,x.H)),$async$$0)
case 2:if(t.c!=null)t.zp(!1)
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eMF.prototype={
$1(d){return D.hHr(this.a)},
$S:593}
D.eMb.prototype={
$1(d){return J.z(J.t(d,"open"),!0)},
$S:4}
D.eMc.prototype={
$0(){var w=this
return w.a.cGI(w.b,w.c,w.d)},
$S:0}
D.eMd.prototype={
$1(d){return J.z(J.t(d,"asset"),J.t(this.a,"asset"))},
$S:4}
D.eMf.prototype={
$2(d,e){return B.ar},
$S:38}
D.eMe.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.b[a0],l=J.a0(m),k=J.k(l.h(m,"asset")),j=k===J.t(o.c,"asset"),i=D.c5(l.h(m,"changePct")),h=i>=0,g=o.d,f=J.z(g==null?n:g.h(0,"symbol"),k),e=J.z(D.dF(l.h(m,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dF(l.h(m,"reading")).h(0,"dir"),"up")
g=o.a
w=o.e
v=w.a
u=v?B.c.j(0.92):C.ie
t=A.o(16)
if(j)s=D.fHN(k).c
else s=v?B.c:C.ni
s=A.K(s,B.r,j?2:1)
w=j?D.fHN(k).c.j(0.2):w.gIV()
w=A.a([new A.ac(0,B.G,w,B.cO,j?12:8)],x.V)
r=D.bFH(k,16)
q=x.p
r=A.a([r,B.dU,A.E(A.c(k,n,1,B.a2,n,n,n,A.l(n,n,v?C.cl:B.c,n,n,n,n,n,n,n,n,11.5,n,n,B.C,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],q)
if(f)B.d.u(r,A.a([A.V(B.qi,F.qZ,n,n,n,13),B.px],q))
else if(e)B.d.u(r,A.a([A.V(B.fU,C.cI,n,n,n,14),B.px],q))
r.push(g.cNg(m))
r=A.A(r,B.l,n,B.e,B.i,0,n,n)
l=D.ei(D.c5(l.h(m,"price")),!0,!1)
l=A.E(new A.da(B.dn,B.a5,B.f,A.c(l,n,n,n,n,n,n,A.l(n,n,v?C.cl:B.c,n,n,n,n,n,n,n,n,14.5,n,n,B.C,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),1)
v=h?"+":""
p=B.h.a2(i,2)
return A.aA(n,A.cY(n,A.w(A.a([r,A.A(A.a([l,B.da,A.c(v+p+"%",n,n,n,n,n,n,A.l(n,n,h?C.cI:C.d7,n,n,n,n,n,n,n,n,10.5,n,n,B.C,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.ds,n,B.e,B.i,0,n,n)],q),B.B,n,B.iC,B.i,0,B.p),n,n,B.b0,new A.p(u,n,s,t,w,n,B.m),B.a3,n,n,n,n,B.iT,n,n,152),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new D.eMa(g,k),n,n,n,n,n,n,!1,B.a4)},
$S:85}
D.eMa.prototype={
$0(){return this.a.a3r(this.b)},
$S:0}
D.eM2.prototype={
$0(){var w=this.a
return w.l(new D.eM1(w,this.b))},
$S:0}
D.eM1.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.eM3.prototype={
$0(){var w=this.a
return w.l(new D.eM0(w))},
$S:0}
D.eM0.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
D.eM4.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.eLR.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.eLS.prototype={
$0(){return A.S(x.N,x.z)},
$S:141}
D.eMi.prototype={
$1(d){return A.v(d)},
$S:15}
D.eMj.prototype={
$1(d){return A.v(d)},
$S:15}
D.eMk.prototype={
$1(d){return A.v(d)},
$S:15}
D.eMh.prototype={
$1(d){var w,v,u,t,s=A.bf(A.v(d==null?"":d))
if(s==null)return"?"
w=s.bS()
v=B.n.F(A.d_(w),12)===0?12:B.n.F(A.d_(w),12)
u=B.a.b0(B.n.v(A.fA(w)),2,"0")
t=A.d_(w)<12?"AM":"PM"
return""+v+":"+u+" "+t},
$S:15}
D.eMl.prototype={
$2(d,e){var w,v=null,u=this.a.a?C.r9:C.ra
u=A.bS(3,A.q(v,v,B.f,v,v,new A.p(u,v,v,A.o(99),v,v,B.m),v,v,v,v,v,v,v,v),0,0,3)
w=B.h.D(this.b/this.c,0,1)
return new A.a4(v,14,new A.am(B.a0,v,B.ac,B.t,A.a([u,A.ao(3,A.q(v,v,B.f,v,v,new A.p(C.cI,v,v,A.o(99),v,v,B.m),v,v,v,v,v,v,v,v),v,v,0,v,3,e.b*w)],x.p),v),v)},
$S:108}
D.eMm.prototype={
$1(d){var w=J.a0(d),v=A.v(w.h(d,"symbol"))
return A.aD(v,"/USD","")+" until "+A.v(this.a.$1(w.h(d,"until")))},
$S:2108}
D.eMp.prototype={
$2(d,e){var w=null,v=e.b,u=A.ao(w,A.q(w,w,B.f,w,w,new A.p(w,w,w,A.o(99),w,C.cdM,B.m),w,8,w,w,w,w,w,w),w,w,0,0,9,w),t=this.a.a,s=A.ao(w,A.q(w,w,B.f,(t?C.cl:B.c).j(0.5),w,w,w,18,w,w,w,w,w,2),w,w,v/2-1,w,4,w),r=B.h.D(this.b*v-9,0,v-18)
return new A.a4(w,26,new A.am(B.a0,w,B.ac,B.f,A.a([u,s,A.ao(w,A.q(w,w,B.f,w,w,new A.p(B.c,w,A.K(t?C.cl:B.c,B.r,3),w,w,w,B.a6),w,18,w,w,w,w,w,18),w,w,r,w,4,w)],x.p),w),w)},
$S:108}
D.eM5.prototype={
$0(){return this.a.zM(!this.b)},
$S:0}
D.eLQ.prototype={
$2(d,e){var w=null,v=this.a.a,u=v?C.r9:C.ra,t=A.o(12),s=A.c(d,w,1,B.a2,w,w,w,A.l(w,w,v?C.bT:C.bU,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.E(A.q(w,A.w(A.a([s,B.bs,new A.da(B.dn,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.l(w,w,v?C.cl:B.c,w,w,w,w,w,w,w,w,13,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(u,w,w,t,w,w,B.m),w,w,w,w,B.iT,w,w,w),1)},
$S:113}
D.eMO.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.eMP.prototype={
$0(){var w=this.a
return w.l(new D.eMN(w))},
$S:0}
D.eMN.prototype={
$0(){var w=this.a
return w.y=!w.y},
$S:0}
D.eLP.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=t.x&&t.w?2:4
break
case 2:w=5
return A.b(t.a0f(!0),$async$$0)
case 5:w=3
break
case 4:t.l(new D.eLO(t))
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eLO.prototype={
$0(){var w=this.a
return w.x=!w.x},
$S:0}
D.fQN.prototype={
$1(d){return Math.abs(B.n.ao(d.a.bw(this.a).a,1e6))<90&&d.d.B(0,this.b)},
$S:z+4}
D.cZV.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.d_3.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=this.a,r=s.a,q=r.c,p=r.d,o=r.e,n=r.f
r=r.r
w=s.d
v=d.M(x.D)
if(v==null)v=B.D7
return A.aA(u,new A.a4(t,250,A.b5(u,u,u,new D.bgc(v.w.d,s.a.w,q,p,o,n,r,w,u),B.az),u),B.y,!1,u,u,u,u,u,new D.cZZ(s),new D.d__(s,t),new D.d_0(s,t),u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.d_1(s,t),new D.d_2(s),u,u,u,!1,B.a4)},
$S:35}
D.d_1.prototype={
$1(d){return this.a.aCp(d.b,this.b)},
$S:24}
D.d__.prototype={
$1(d){return this.a.aCp(d.b,this.b)},
$S:51}
D.d_0.prototype={
$1(d){return this.a.aCp(d.b,this.b)},
$S:19}
D.cZZ.prototype={
$1(d){var w=this.a
return w.l(new D.cZY(w))},
$S:37}
D.cZY.prototype={
$0(){return this.a.d=null},
$S:0}
D.d_2.prototype={
$1(d){return A.bN(B.fT,new D.cZX(this.a),x.b)},
$S:55}
D.cZX.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new D.cZW(w))},
$S:12}
D.cZW.prototype={
$0(){return this.a.d=null},
$S:0}
D.d_4.prototype={
$1(d){var w=this.a
return w*d+w/2},
$S:161}
D.d_6.prototype={
$1(d){var w=this.b,v=this.a,u=v.a
return w-(d-u)/(v.b-u)*w},
$S:5}
D.d_5.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=$.U(),m=A.a([],x.v),l=new A.aK(n.r,B.ak,null,null,m)
for(n=o.b,w=o.c,v=o.d,u=o.a.d,t=!1,s=0;s<n;++s){r=J.t(u[s],d)
if(r==null)continue
q=w.$1(s)
if(typeof r=="number")p=r
else{p=A.cA(A.v(r))
if(p==null)p=0}p=v.$1(p)
if(t){q=new A.aq(q,p)
m.push(q)
p=l.f
if(p!=null)q.aj(p)
l.ac()}else{q=new A.b0(q,p)
m.push(q)
p=l.f
if(p!=null)q.aj(p)
l.ac()}t=!0}$.U()
n=A.M()
n.r=e.j(0.85).gp(0)
n.b=B.ae
n.c=2
n.d=B.bH
n.e=B.dR
o.e.ae(l,n)},
$S:2109}
D.fny.prototype={
$1(d){return D.c5(J.t(d,"c"))},
$S:2110}
D.fCt.prototype={
$1(d){var w=null,v=C.a9k.h(0,d),u=v.a,t=v.b,s=this.a,r=s*0.78,q=A.K(B.c,B.r,1.2)
return A.q(B.z,A.c(u,w,w,w,w,w,w,A.l(w,w,B.c,w,w,w,w,w,w,w,w,s*(u.length>1?0.26:0.36),w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.p(t,w,q,w,w,w,B.a6),w,r,w,w,w,w,w,r)},
$S:121}
D.fI6.prototype={
$1(d){var w=x.N,v=x.z,u=A.a1(d,w,v)
v=A.dD(u,w,v)
v.n(0,"asset",u.h(0,"symbol"))
return v},
$S:22}
D.fMp.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.fJc.prototype={
$1(d){return","},
$S:59}
D.fQH.prototype={
$3(d,e,f){var w=A.an1(d,e,1,0,0,0,0,0)
while(A.m2(w)!==7)w=w.bN(864e8)
return w.bN(A.dy(7*(f-1),0,0,0,0,0).a)},
$S:2111}
D.ecr.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.v1(v))w.C5()},
$S:10}
D.ebU.prototype={
$0(){var w=this.a,v=this.b
w.d=A.a1(D.dF(v.h(0,"s")),x.N,x.z)
v=x.g.a(v.h(0,"log"))
if(v==null)v=B.bK
v=J.cL(v,x.f)
v=A.cv(v,new D.ebT(),v.$ti.k("L.E"),x.P)
v=A.B(v,A.a3(v).k("L.E"))
w.e=v
w.f=!1},
$S:0}
D.ebT.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ec8.prototype={
$0(){var w,v,u=this.a
u.f=!1
w=this.b
v=w==null
if(!v&&J.z(J.t(w,"ok"),!0)){u.d=A.a1(w,x.N,x.z)
u.w=null}else{w=v?null:J.t(w,"error")
u.w=J.k(w==null?"Could not load this system right now.":w)}w=this.c
if(w!=null&&J.z(J.t(w,"ok"),!0)){w=x.g.a(J.t(w,"rows"))
if(w==null)w=B.bK
w=J.cL(w,x.f)
w=A.cv(w,new D.ec7(),w.$ti.k("L.E"),x.P)
w=A.B(w,A.a3(w).k("L.E"))
u.e=w}},
$S:0}
D.ec7.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ece.prototype={
$0(){var w,v,u,t=this.a
t.r=!0
w=t.d
if(w!=null){v=x.N
u=x.z
w=A.dD(w,v,u)
u=A.dD(D.dF(t.d.h(0,"state")),v,u)
v=this.b
u.n(0,"enabled",v)
if(v)u.n(0,"brakePaused",!1)
w.n(0,"state",u)
t.d=w}},
$S:0}
D.ecf.prototype={
$0(){var w=this.a,v=w.r=!1,u=this.b,t=u==null
if(!t?J.z(J.t(u,"ok"),!0):v)w.d=A.a1(u,x.N,x.z)
else{w.d=this.c
v=t?null:J.t(u,"error")
w.w=J.k(v==null?"Could not change it right now.":v)}},
$S:0}
D.ecp.prototype={
$0(){return A.OE(this.a)},
$S:0}
D.ecq.prototype={
$0(){this.a.C5()
return null},
$S:0}
D.ebN.prototype={
$0(){return this.a.zM(!this.b)},
$S:0}
D.ec5.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ec6.prototype={
$2(d,e){var w,v=this,u=null,t=v.a.a?C.r9:C.ra
t=A.bS(3,A.q(u,u,B.f,u,u,new A.p(t,u,u,A.o(99),u,u,B.m),u,u,u,u,u,u,u,u),0,0,3)
w=B.h.D(v.b/v.c,0,1)
return new A.a4(u,14,new A.am(B.a0,u,B.ac,B.t,A.a([t,A.ao(3,A.q(u,u,B.f,u,u,new A.p(v.d,u,u,A.o(99),u,u,B.m),u,u,u,u,u,u,u,u),u,u,0,u,3,e.b*w)],x.p),u),u)},
$S:108}
D.ebR.prototype={
$1(d){var w=x.g.a(this.a.h(0,d))
if(w==null)w=B.bK
w=J.cL(w,x.f)
w=A.cv(w,new D.ebS(),w.$ti.k("L.E"),x.P)
w=A.B(w,A.a3(w).k("L.E"))
return w},
$S:2112}
D.ebS.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ebO.prototype={
$1(d){return A.v(d)},
$S:15}
D.ebP.prototype={
$1(d){var w=null
return new A.C(C.bGU,A.c(d,w,w,w,w,w,w,A.l(w,w,this.a.a?C.cl:B.c,w,w,w,w,w,w,w,w,12.5,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$S:121}
D.ebQ.prototype={
$3$c$icon(d,e,f){var w,v=null,u=f.B(0,B.nr)?6:13,t=e==null
if(t)w=this.a.a.c==="options"?B.aB:B.as
else w=e
u=A.V(f,w,v,v,v,u)
if(t)t=this.b.a?C.cl:B.c
else t=e
return new A.C(B.kP,A.A(A.a([new A.C(B.kR,u,v),H.wn,A.E(A.c(d,v,v,v,v,v,v,A.l(v,v,t,v,v,v,v,v,v,v,v,12,v,v,v,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),1)],x.p),B.B,v,B.e,B.i,0,v,v),v)},
$1(d){return this.$3$c$icon(d,null,B.nr)},
$2$icon(d,e){return this.$3$c$icon(d,null,e)},
$2$c(d,e){return this.$3$c$icon(d,e,B.nr)},
$S:2113}
D.ec_.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ecc.prototype={
$1(d){return J.z(J.t(d,"symbol"),this.a.as)},
$S:4}
D.ecd.prototype={
$0(){var w=this.a
return B.d.du(w,new D.eca(),new D.ecb(w))},
$S:141}
D.eca.prototype={
$1(d){return J.z(J.t(d,"tag"),"TRADED NOW")},
$S:4}
D.ecb.prototype={
$0(){return B.d.gH(this.a)},
$S:141}
D.ebX.prototype={
$1(d){return J.z(D.dF(J.t(d,"analysis")).h(0,"passes"),!0)},
$S:4}
D.ebZ.prototype={
$2(d,e){return B.ar},
$S:38}
D.ebY.prototype={
$2(b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="benched",d=g.b[b2],a0=J.a0(d),a1=A.v(a0.h(d,"symbol")),a2=a1===J.t(g.c,"symbol"),a3=D.c5(a0.h(d,"changePct")),a4=D.dF(a0.h(d,"record")),a5=D.dF(a0.h(d,"analysis")),a6=a0.h(d,"tag"),a7=A.v(a6==null?"":a6),a8=D.dF(a0.h(d,"today")),a9=B.h.L(D.c5(a8.h(0,"wins"))),b0=B.h.L(D.c5(a8.h(0,"losses")))
if(a7==="TRADED NOW")w=C.fea
else if(a0.h(d,e)!=null)w=C.fh1
else{if(J.z(a5.h(0,"passes"),!0))a6=C.fgL
else if(J.z(a5.h(0,"falling"),!0))a6=C.fgU
else{a6=g.d.a?C.bT:C.bU
a6=new A.y(a6,a7==="closed"?"CLOSED":"WATCHING")}w=a6}v=w.a
u=f
t=w.b
u=t
s=v
a6=g.a
r=g.d
q=r.a
p=q?B.c.j(0.92):C.ie
o=A.o(16)
if(a2)n=a6.a.c==="options"?B.aB:B.as
else n=q?B.c:C.ni
n=A.K(n,B.r,a2?2:1)
if(a2)r=(a6.a.c==="options"?B.aB:B.as).j(0.18)
else r=r.gIV()
r=A.a([new A.ac(0,B.G,r,B.cO,a2?12:8)],x.V)
m=D.bFH(a1,16)
l=x.p
m=A.A(A.a([m,B.dU,A.E(A.c(a1,f,1,B.a2,f,f,f,A.l(f,f,q?C.cl:B.c,f,f,f,f,f,f,f,f,11.5,f,f,B.C,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),1),A.c(u,f,f,f,f,f,f,A.l(f,f,s,f,f,f,f,f,f,f,f,8.5,f,f,B.u,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.l,f,B.e,B.i,0,f,f)
k=D.ei(D.c5(a0.h(d,"price")),!0,!1)
k=A.E(new A.da(B.dn,B.a5,B.f,A.c(k,f,f,f,f,f,f,A.l(f,f,q?C.cl:B.c,f,f,f,f,f,f,f,f,14.5,f,f,B.C,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),f),1)
j=a3>=0
i=j?"+":""
h=B.h.a2(a3,2)
k=A.A(A.a([k,B.da,A.c(i+h+"%",f,f,f,f,f,f,A.l(f,f,j?C.cI:C.d7,f,f,f,f,f,f,f,f,10.5,f,f,B.C,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.ds,f,B.e,B.i,0,f,f)
j=D.c5(a4.h(0,"n"))===0?"":" \xb7 last "+B.h.L(D.c5(a4.h(0,"n")))+": "+B.h.L(D.c5(a4.h(0,"wins")))+"W/"+B.h.L(D.c5(a4.h(0,"losses")))+"L"
if(a9+b0>0)i=q?C.cl:B.c
else i=q?C.bT:C.bU
i=A.c("today "+a9+"W/"+b0+"L"+j,f,1,B.a2,f,f,f,A.l(f,f,i,f,f,f,f,f,f,f,f,9.5,f,f,B.O,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
if(a0.h(d,e)!=null)j="benched for today"
else if(D.c5(a4.h(0,"n"))===0)j="no trades here yet"
else{j=D.ei(D.c5(a4.h(0,"pnl")),!0,!0)
j+=a4.h(0,"topLoss")!=null?" \xb7 most losses: "+D.hMM(A.v(a4.h(0,"topLoss"))):""}if(a0.h(d,e)!=null)a0=C.d7
else a0=q?C.bT:C.bU
return A.aA(f,A.cY(f,A.w(A.a([m,k,i,A.c(j,f,1,B.a2,f,f,f,A.l(f,f,a0,f,f,f,f,f,f,f,f,9.5,f,f,B.O,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.B,f,B.iC,B.i,0,B.p),f,f,B.b0,new A.p(p,f,n,o,r,f,B.m),B.eM,f,f,f,f,B.iT,f,f,152),B.y,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new D.ebW(a6,a1),f,f,f,f,f,f,!1,B.a4)},
$S:85}
D.ebW.prototype={
$0(){var w=this.a
return w.l(new D.ebV(w,this.b))},
$S:0}
D.ebV.prototype={
$0(){return this.a.as=this.b},
$S:0}
D.ebL.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ebM.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ecg.prototype={
$3$c(d,e,f){var w=null,v=this.a.a,u=v?C.r9:C.ra,t=A.o(12),s=A.c(d,w,1,B.a2,w,w,w,A.l(w,w,v?C.bT:C.bU,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(f==null)v=v?C.cl:B.c
else v=f
return A.E(A.q(w,A.w(A.a([s,B.bs,new A.da(B.dn,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.l(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(u,w,w,t,w,w,B.m),w,w,w,w,B.iT,w,w,w),1)},
$2(d,e){return this.$3$c(d,e,null)},
$S:2114}
D.ec2.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.ec3.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=this.b,o=x.S,n=A.T(p),m=q.Q?A.cD(p,0,A.dw(18,"count",o),n.c).d7(0):A.cD(p,0,A.dw(4,"count",o),n.c).d7(0),l=new D.ec4(this.c)
o=x.p
n=A.a([],o)
for(w=x.N,v=x.z,u=0;u<m.length;u+=2){t=A.a1(m[u],w,v)
t=l.$1(t)
s=u+1
if(s<m.length){s=A.a1(m[s],w,v)
s=l.$1(s)}else s=B.wo
n.push(new A.C(B.ey,new A.c_(B.aJ,B.e,B.i,B.l,r,B.p,r,0,A.a([new A.bu(1,B.b9,t,r),B.b5,new A.bu(1,B.b9,s,r)],o),r),r))}p=p.length
if(p>4)n.push(new A.bK(B.a5,r,r,A.bG(!1,A.c(q.Q?"Show less":"See more ("+A.v(Math.min(p,18)-4)+")",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,new D.ec1(q),r,r),r))
return A.w(n,B.B,r,B.e,B.i,0,B.p)},
$S:249}
D.ec4.prototype={
$1(d){var w,v,u,t,s,r,q="cost",p=null,o="strike",n="spreadPct"
if(d.h(0,q)!=null&&D.c5(d.h(0,q))<=150)w=C.cI
else w=this.a.a?C.bT:C.bU
w=w.j(0.12)
v=A.o(8)
u=D.c5(d.h(0,o))
u=B.h.a2(u,typeof d.h(0,o)=="number"&&B.h.F(D.c5(d.h(0,o)),1)!==0?2:0)
t=D.aSf(d.h(0,"expiry"))
s=A.ag(", \\d{4}$",!0,!1,!1,!1)
t=A.aD(t,s,"")
s=this.a.a
u=A.c("$"+u+" \xb7 "+t,p,1,B.a2,p,p,p,A.l(p,p,s?C.cl:B.c,p,p,p,p,p,p,p,p,11,p,p,B.C,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
t=d.h(0,q)==null?"no price":D.ei(D.c5(d.h(0,q)),!0,!1)
r=d.h(0,n)==null||D.c5(d.h(0,n))>=100?"":" \xb7 spread "+B.h.a2(D.c5(d.h(0,n)),0)+"%"
return A.q(p,A.w(A.a([u,A.c(t+r,p,1,B.a2,p,p,p,A.l(p,p,s?C.bT:C.bU,p,p,p,p,p,p,p,p,10.5,p,p,B.O,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.B,p,B.e,B.i,0,B.p),B.f,p,p,new A.p(w,p,p,v,p,p,B.m),p,p,p,p,B.lG,p,p,p)},
$S:2115}
D.ec1.prototype={
$0(){var w=this.a
return w.l(new D.ec0(w))},
$S:0}
D.ec0.prototype={
$0(){var w=this.a
return w.Q=!w.Q},
$S:0}
D.ecn.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.eco.prototype={
$0(){var w=this.a
return w.l(new D.ecm(w))},
$S:0}
D.ecm.prototype={
$0(){var w=this.a
return w.y=!w.y},
$S:0}
D.ecl.prototype={
$0(){var w,v=this
if(v.d)w=v.e
else{w=v.f
w=A.J(["why",(w.length!==0?w+".\n\n":v.r+". ")+"Bought because: "+v.w],x.N,x.z)}return v.a.cGL(v.b,v.c,w)},
$S:0}
D.eci.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.eck.prototype={
$1(d){var w
if(d==null)w="?"
else{w=D.c5(d)>=0?"+":""
w=w+B.h.a2(D.c5(d),2)+"%"}return w},
$S:15}
D.ecj.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="strength",h="thresholdPct",g=k.a.a,f=g?B.c.j(0.92):C.ie,e=A.c("Why this trade: "+k.b,j,j,j,j,j,j,A.l(j,j,g?C.cl:B.c,j,j,j,j,j,j,j,j,16,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),d=k.c,a0=d.h(0,"why")
a0=A.v(a0==null?"":a0)
a0=A.c(a0,j,j,j,j,j,j,A.l(j,j,g?C.cl:B.c,j,j,j,j,j,j,j,j,13,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)
w=d.h(0,"market")
w=A.v(w==null?"?":w)
v=D.ei(D.c5(d.h(0,"price")),!0,!1)
u=d.h(0,"trend")
u=A.v(u==null?"?":u)
t=k.d
s=A.v(t.$1(d.h(0,i)))
r=d.h(0,"score")
r=A.v(r==null?"?":r)
d=d.h(0,h)!=null?" \xb7 needed +"+B.h.a2(D.c5(d.h(0,h)),2)+"%":""
q=x.p
d=A.a([a0,B.T,A.c("Market "+w+" at "+v+" \xb7 trend "+u+" \xb7 15 min "+s+" \xb7 score "+r+d,j,j,j,j,j,j,A.l(j,j,g?C.bT:C.bU,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)],q)
a0=k.e
if(a0.a!==0&&D.c5(a0.h(0,"n"))>0){w=B.h.L(D.c5(a0.h(0,"n")))
v=B.h.L(D.c5(a0.h(0,"wins")))
u=B.h.L(D.c5(a0.h(0,"losses")))
a0=D.ei(D.c5(a0.h(0,"pnl")),!0,!0)
d.push(A.c("Its record here before: last "+w+": "+v+"W / "+u+"L \xb7 "+a0,j,j,j,j,j,j,A.l(j,j,g?C.bT:C.bU,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j))}a0=k.f
if(a0.length!==0){w=A.a([B.T,A.c("How the markets ranked:",j,j,j,j,j,j,A.l(j,j,g?C.cl:B.c,j,j,j,j,j,j,j,j,12.5,j,j,B.C,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],q)
for(a0=A.apg(a0,0,x.P),v=J.aL(a0.a),a0=a0.b,u=new A.Fq(v,a0);u.A();){s=u.c
s=s>=0?new A.y(a0+s,v.gO(v)):A.bj(A.fe())
p=s.b
r=J.a0(p)
o=A.v(r.h(p,"s"))
n=A.v(r.h(p,"score"))
m=A.v(t.$1(r.h(p,i)))
if(J.z(r.h(p,"passes"),!0))r="passes"
else{l=r.h(p,"why")
if(l==null){l=r.h(p,"trend")
r=l==null?r.h(p,"dir"):l
r="trend "+A.v(r==null?"?":r)}else r=l}r=A.v(r)
l=g?C.bT:C.bU
w.push(A.c(""+(s.a+1)+". "+o+" \xb7 score "+n+" \xb7 "+m+" \xb7 "+r,j,j,j,j,j,j,new A.H(!0,l,j,j,j,j,12,j,j,j,j,j,1.4,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j))}B.d.u(d,w)}g=A.cb(A.w(d,B.B,j,B.e,B.P,0,B.p),B.t,j,B.y,j,j,j,j,j,B.ah)
return A.en(A.a([A.bG(!1,B.pE,j,j,!0,j,j,j,new D.ech(a1),j,j)],q),j,j,f,g,j,j,j,j,e,j)},
$S:18}
D.ech.prototype={
$0(){return A.a6(this.a,!1).e3()},
$S:0}
D.ebK.prototype={
$0(){var w=this.a
return w.l(new D.ebJ(w))},
$S:0}
D.ebJ.prototype={
$0(){var w=this.a
return w.z=!w.z},
$S:0}
D.ec9.prototype={
$1(d){return A.v(d)},
$S:15}
D.dcV.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.dcU())},
$S:10}
D.dcU.prototype={
$0(){},
$S:0}
D.fNk.prototype={
$1(d){return J.k(d)},
$S:15}
D.fNl.prototype={
$2(d,e){var w=null,v=e.b,u=A.ao(w,A.q(w,w,B.f,w,w,new A.p(w,w,w,A.o(9),w,C.cdc,B.m),w,6,w,w,w,w,w,w),w,w,0,0,4,w),t=B.h.D(this.a/100*v-7,0,v-14)
return new A.a4(w,14,new A.am(B.a0,w,B.ac,B.f,A.a([u,A.ao(w,A.q(w,w,B.f,w,w,new A.p(B.c,w,A.K(this.b.a?C.cl:B.c,B.r,2.5),w,w,w,B.a6),w,14,w,w,w,w,w,14),w,w,t,w,0,w)],x.p),w),w)},
$S:108}
D.fRd.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.flo.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.fln())},
$S:10}
D.fln.prototype={
$0(){},
$S:0}
D.flm.prototype={
$2(d,e){var w=null,v=B.c.j(0.16),u=A.o(10)
return A.E(A.q(w,A.w(A.a([A.c(d,w,w,w,w,w,w,C.h1E,w,w,w),new A.da(B.dn,B.a5,B.f,A.c(e,w,w,w,w,w,w,C.fPM,w,w,w),w)],x.p),B.B,w,B.e,B.i,0,B.p),B.f,w,w,new A.p(v,w,w,u,w,w,B.m),w,w,w,w,B.If,w,w,w),1)},
$S:113}
D.dlT.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.dlS())},
$S:10}
D.dlS.prototype={
$0(){},
$S:0}
D.fDk.prototype={
$1(d){return J.k(d)},
$S:15}
D.eN1.prototype={
$1(d){return J.k(d)},
$S:15}
D.eNQ.prototype={
$0(){return this.a.l(new D.eNP())},
$S:0}
D.eNP.prototype={
$0(){},
$S:0}
D.eNR.prototype={
$0(){return $.hta=this.a.at.a.a},
$S:0}
D.eNS.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.eNO(w,d))},
$S:196}
D.eNO.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eNT.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.v1(v))w.Sj()},
$S:10}
D.eNL.prototype={
$1(d){var w=x.N,v=x.z
v=A.dD(A.a1(d,w,v),w,v)
v.n(0,"asset",J.t(d,"symbol"))
return v},
$S:22}
D.eNm.prototype={
$0(){var w,v,u=this,t=u.c
if(J.z(t==null?null:J.t(t,"isAdmin"),!0))u.b.y=!0
w=u.d
if(w==null)w=u.a.a
if(w!=null){t=x.g.a(w.h(0,"done"))
if(t==null)t=A.a([],x.s)
v=x.Y.a(w.h(0,"lessons"))
u.b.x=A.J(["done",t,"lessons",v==null?A.S(x.N,x.z):v],x.N,x.z)}},
$S:0}
D.eNv.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$$0)
case 7:q=e
w=8
return A.b(q.aA("String","ngmy_signal_grid_academy_v2",B.R.ar(r.a.x,null)),$async$$0)
case 8:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:o=r.a
if(o.a.d){w=1
break}w=9
return A.b(A.fN(A.J(["action","paLearnSave","progress",o.x],x.N,x.z),!1,!1,!1,!1,B.hi),$async$$0)
case 9:n=e
if(J.z(n==null?null:J.t(n,"allDone"),!0)){$.cpy=new A.W(A.fP(0,0),0,!1)
A.Kk()}case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
D.eN4.prototype={
$1(d){return this.a.gKZ().q(0,d.a)},
$S:z+0}
D.eN5.prototype={
$0(){var w,v=this.a,u=x.N,t=A.db(v.gKZ(),u)
t.K(0,this.b)
w=A.B(t,A.a3(t).k("cl.E"))
u=A.dD(v.x,u,x.z)
u.n(0,"done",w)
v.x=u},
$S:0}
D.eN6.prototype={
$1(d){return this.a.gKZ().q(0,d.a)},
$S:z+0}
D.eN7.prototype={
$1(d){var w=null
return A.en(A.a([A.bI(C.hm6,w,new D.eN3(this.a,d),w)],x.p),w,w,w,C.hj_,w,w,w,w,C.h6_,w)},
$S:18}
D.eN3.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a6(u.b,!1).N(null)
w=2
return A.b(A.MP(),$async$$0)
case 2:t=e
s=u.a
if(s.c!=null)s.l(new D.eN2(s,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eN2.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eNu.prototype={
$0(){var w,v,u,t=this,s=t.b
if(s.length!==0)t.a.ay=s
s=t.c
if(s.length!==0)t.a.f=s
s=t.a
w=t.d
v=J.a0(w)
s.z=J.z(v.h(w,"alertsAllowed"),!0)
if(J.z(v.h(w,"isAdmin"),!0))s.y=!0
u=x.g.a(v.h(w,"rules"))
if(u==null)u=B.bK
u=J.b8(u,new D.eNt(),x.N)
u=A.B(u,u.$ti.k("aj.E"))
s.dx=u
u=v.h(w,"nowEt")
s.dy=J.k(u==null?"":u)
s.fr=J.z(v.h(w,"stockOpen"),!0)
s.r=new A.W(Date.now(),0,!1)
if(x.f.b(v.h(w,"signals")))s.db=D.dF(v.h(w,"signals"))},
$S:0}
D.eNt.prototype={
$1(d){return J.k(d)},
$S:15}
D.eNI.prototype={
$1(d){return J.z(J.t(d,"open"),!0)&&D.bH8(d).length>5},
$S:4}
D.eNJ.prototype={
$2(d,e){return B.h.aQ(D.eME(d),D.eME(e))},
$S:41}
D.eNa.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.eNb.prototype={
$0(){return A.S(x.N,x.z)},
$S:141}
D.eNc.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m="typicalMin",l="enterWithinMin",k=J.a0(d),j=D.dF(k.h(d,"reading")),i=D.dF(j.h(0,"timing"))
if(i.h(0,m)==null)w=""
else{v=A.v(i.h(0,"dir"))
u=A.v(i.h(0,"ageMin"))
t=A.v(i.h(0,m))
s=A.v(i.h(0,"remainingMin"))
r=A.v(i.h(0,"dir"))
q=A.v(i.h(0,"worked"))
p=A.v(i.h(0,"of"))
o=D.c5(i.h(0,l))>0?"still early (enter within "+A.v(i.h(0,l))+" min)":"too late to enter"
w=", current "+v+" move "+u+" min old, such moves usually last "+t+" min (about "+s+" min left), past "+r+" moves really went that way "+q+" of "+p+" times, "+o}v=A.v(k.h(d,"asset"))
u=A.v(k.h(d,"name"))
t=D.hS5(d)
s=B.h.a2(D.c5(k.h(d,"changePct")),2)
k=J.z(k.h(d,"open"),!0)?"open":"closed"
r=j.h(0,"bias")
r=A.v(r==null?"unknown":r)
q=B.h.a2(D.c5(j.h(0,"score")),0)
p=j.h(0,"rsi")==null?"n/a":B.h.a2(D.c5(j.h(0,"rsi")),0)
o=j.h(0,"mom1h")==null?"n/a":B.h.a2(D.c5(j.h(0,"mom1h")),2)+"%"
n=j.h(0,"action")
return"- "+v+" ("+u+"): price "+t+", change "+s+"%, "+k+", "+r+", strength "+q+", RSI "+p+", last hour "+o+", reading: "+A.v(n==null?"n/a":n)+w+"."},
$S:53}
D.eMY.prototype={
$0(){$.DU.push(new D.a0i(!0,this.b))
$.aia=!0},
$S:0}
D.eMZ.prototype={
$1(d){return(d.a?"Student":"Tutor")+": "+d.b},
$S:z+6}
D.eN_.prototype={
$1(d){return"- "+A.v(d)},
$S:15}
D.eN0.prototype={
$0(){},
$S:0}
D.eNw.prototype={
$1(d){var w=this.a.ax,v=w.f
if(v.length!==0){v=B.d.gd1(v).Q
v.toString
w.lU(v+200,B.ed,B.f2)}},
$S:7}
D.eNM.prototype={
$0(){return A.OE(this.a)},
$S:0}
D.eNN.prototype={
$0(){return this.b.gMh().CN(this.a.a)},
$S:0}
D.eN9.prototype={
$1(d){return this.a.gKZ().q(0,d.a)},
$S:z+0}
D.eN8.prototype={
$0(){return this.a.coM(this.b)},
$S:0}
D.eNs.prototype={
$1(d){var w=this.b,v=B.d.c6(C.ED,w),u=this.a,t=u.y,s=w.a,r=u.gKZ().q(0,s)
s=x.Y.a(D.dF(u.x.h(0,"lessons")).h(0,s))
if(s==null)s=B.ll
return new D.a1o(w,v+1,new D.eNo(u,w),t,r,A.a1(s,x.N,x.z),new D.eNp(u,w),new D.eNq(u,w),new D.eNr(u),null)},
$S:z+7}
D.eNo.prototype={
$0(){var w=this.a,v=w.c
v.toString
return w.c9H(new D.RY(A.R(v).ax.a===B.de),this.b.r)},
$S:138}
D.eNp.prototype={
$1(d){var w=this.a
w.l(new D.eNn(w,this.b,d))
w.aED()},
$S:118}
D.eNn.prototype={
$0(){var w=this.a,v=x.N,u=x.z,t=A.a1(D.dF(w.x.h(0,"lessons")),v,u)
t.n(0,this.b.a,this.c)
u=A.dD(w.x,v,u)
u.n(0,"lessons",t)
w.x=u},
$S:0}
D.eNq.prototype={
$0(){return this.a.afC(this.b.a)},
$S:0}
D.eNr.prototype={
$1(d){var w=this.a,v=w.c
v.toString
A.a6(v,!1).e3()
w.aT1(d)},
$S:2}
D.eNd.prototype={
$2$last$lines(d,e){var w=this.a
return new D.a0c(B.d.fC(w,Math.max(0,w.length-d)),this.b,null,e,this.c,C.dxt,null)},
$0(){return this.$2$last$lines(36,!0)},
$1$lines(d){return this.$2$last$lines(36,d)},
$S:2116}
D.eNl.prototype={
$1(d){var w=null
return A.c(d,w,w,w,w,w,w,A.l(w,w,this.a.a?C.cl:B.c,w,w,w,w,w,w,w,w,13,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:2117}
D.eNe.prototype={
$1(d){var w=J.a0(d)
return J.z(D.dF(w.h(d,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dF(w.h(d,"reading")).h(0,"dir"),"up")},
$S:4}
D.eNf.prototype={
$1(d){return J.t(d,"asset")},
$S:602}
D.eNg.prototype={
$1(d){var w=J.a0(d)
return J.z(D.dF(w.h(d,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dF(w.h(d,"reading")).h(0,"dir"),"down")},
$S:4}
D.eNh.prototype={
$1(d){return J.t(d,"asset")},
$S:602}
D.eNi.prototype={
$1(d){var w=J.a0(d)
return J.z(w.h(d,"open"),!0)&&D.dF(w.h(d,"reading")).h(0,"rsi")!=null},
$S:4}
D.eNj.prototype={
$1(d){return J.z(J.t(d,"open"),!0)},
$S:4}
D.eNk.prototype={
$1(d){var w=D.dF(D.dF(J.t(d,"reading")).h(0,"timing"))
return D.c5(w.h(0,"of"))>=3&&D.c5(w.h(0,"worked"))/D.c5(w.h(0,"of"))>=0.5},
$S:4}
D.eNB.prototype={
$1(d){var w,v,u,t=this.a
if(t.cx!=="All"&&D.hMN(d)!==t.cx)return!1
t=this.b
if(t.length===0)return!0
w=J.a0(d)
v=A.v(w.h(d,"asset"))
u=A.v(w.h(d,"name"))
w=w.h(d,"asset")
w=J.k(w==null?"":w)
return B.a.q((v+" "+u+" "+A.aD(w,"/","")).toLowerCase(),t)},
$S:4}
D.eNC.prototype={
$2(d,e){var w="activeSignal",v=J.a0(d),u=x.f,t=u.b(v.h(d,w))?0:1,s=J.a0(e),r=u.b(s.h(e,w))?0:1
if(t!==r)return t-r
return B.h.aQ(D.c5(D.dF(s.h(e,"v2")).h(0,"passed")),D.c5(D.dF(v.h(d,"v2")).h(0,"passed")))},
$S:41}
D.eNE.prototype={
$0(){var w=this.a
return w.l(new D.eNA(w,this.b))},
$S:0}
D.eNA.prototype={
$0(){return this.a.cx=this.b},
$S:0}
D.eND.prototype={
$1(d){return D.hMN(d)===this.a},
$S:4}
D.eNF.prototype={
$0(){var w=this.a
w.l(new D.eNz(w))},
$S:0}
D.eNz.prototype={
$0(){var w=this.a,v=w.CW
w.CW=!v
if(v){w.ch=""
w.cy.bM(0,B.ck)}},
$S:0}
D.eNG.prototype={
$1(d){var w=this.a
return w.l(new D.eNy(w,d))},
$S:2}
D.eNy.prototype={
$0(){return this.a.ch=this.b},
$S:0}
D.eNH.prototype={
$0(){return this.a.aT1("What is happening with "+A.v(J.t(this.b,"asset"))+" right now? Which of the 5 confirmations are missing, and why is the answer BUY, SELL or WAIT?")},
$S:0}
D.eNx.prototype={
$1(d){return A.a1(d,x.N,x.z)},
$S:22}
D.eMU.prototype={
$1(d){return this.a.gKZ().q(0,d.a)},
$S:z+0}
D.eMV.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=!u.b?2:4
break
case 2:u.a.gMh().CN(0)
w=3
break
case 4:w=5
return A.b(A.MP(),$async$$0)
case 5:t=e
s=u.a
if(s.c!=null)s.l(new D.eMT(s,t))
$.cpy=new A.W(A.fP(0,0),0,!1)
A.Kk()
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eMT.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eMW.prototype={
$0(){return this.a.KY(this.b)},
$S:0}
D.eMX.prototype={
$0(){var w=this.a
return w.KY(w.at.a.a)},
$S:0}
D.dz2.prototype={
$1(d){var w
x.g.a(d)
w=d==null?B.bK:d
w=J.b8(w,new D.dz3(),x.S)
w=A.B(w,w.$ti.k("aj.E"))
return w},
$S:427}
D.dz3.prototype={
$1(d){var w=A.c9(A.v(d),null)
return w==null?0:w},
$S:343}
D.dz0.prototype={
$1(d){var w,v
x.Y.a(d)
w=d==null?B.ll:d
v=x.S
return J.p_(w,new D.dz1(),v,v)},
$S:2119}
D.dz1.prototype={
$2(d,e){var w,v=A.c9(A.v(d),null)
if(v==null)v=0
w=A.c9(A.v(e),null)
if(w==null)w=0
return new A.bw(v,w,x.a)},
$S:2120}
D.dyZ.prototype={
$1(d){var w
if(d>=0){w=this.a.d
w===$&&A.d()
w=d<w.length}else w=!1
return w},
$S:33}
D.dz_.prototype={
$1(d){var w,v=this.a
if(v.c==null)return
w=v.w
w===$&&A.d()
if(w.a!==0)v.l(new D.dyY(v))},
$S:10}
D.dyY.prototype={
$0(){return this.a.cJz()},
$S:0}
D.dyR.prototype={
$2(d,e){return new A.bw(""+d,e,x.W)},
$S:574}
D.dyS.prototype={
$2(d,e){return new A.bw(""+d,e,x.W)},
$S:574}
D.dyT.prototype={
$1(d){var w=this.a,v=w.x
v===$&&A.d()
if(!B.d.q(v,d)){w=w.e
w===$&&A.d()
w=!B.d.q(w,d)}else w=!1
return w},
$S:33}
D.dyU.prototype={
$1(d){var w=this.a,v=w.e
v===$&&A.d()
if(!B.d.q(v,d)){w=w.f
w===$&&A.d()
w=!w.q(0,d)}else w=!1
return w},
$S:33}
D.dyP.prototype={
$0(){var w,v,u,t=this.b,s=this.a,r=s.d
r===$&&A.d()
w=this.c
v=s.y
if(t===r[w].c){t=s.f
t===$&&A.d()
t.K(0,w)
v.U(0,w)}else{v.n(0,w,t)
t=s.r
t===$&&A.d()
t=t.h(0,w)
u=(t==null?0:t)+1
s.r.n(0,w,u)
if(!s.a.f&&u>=2){t=s.w
t===$&&A.d()
t.n(0,w,new A.W(Date.now(),0,!1).bN(3e8).a)}}},
$S:0}
D.dyV.prototype={
$0(){return A.OE(this.a)},
$S:0}
D.dyW.prototype={
$0(){return this.a.a.d2T('I just read the lesson "'+this.b.b+'". Can you explain it again with a live example from the markets right now?')},
$S:0}
D.dyX.prototype={
$0(){this.a.a.rL()
A.OE(this.b)},
$S:0}
D.dyQ.prototype={
$0(){return this.a.cjg(this.b,this.c)},
$S:0};(function aliases(){var w=D.aQN.prototype
w.bE5=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
var u
w(u=D.aIH.prototype,"gcoK","coL",2)
w(u,"gcCn","a4L",1)
w(D.aHC.prototype,"gcjj","C5",1)
w(u=D.aII.prototype,"gcji","Sj",1)
v(u,"gcjh","KY",5)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.af,[D.av2,D.a0c,D.Pd,D.aCp,D.aLT,D.aDL,D.Yi,D.a1o])
v(A.ai,[D.aIH,D.bgb,D.aHC,D.bgT,D.bxD,D.bjL,D.aQN,D.bmX])
v(A.hu,[D.eMR,D.eMS,D.eMo,D.eM6,D.eMz,D.eMg,D.eMv,D.eLV,D.eLW,D.eLX,D.eLT,D.eLZ,D.eMH,D.eMI,D.eMJ,D.eMK,D.eMD,D.eMF,D.eMb,D.eMd,D.eM4,D.eLR,D.eMi,D.eMj,D.eMk,D.eMh,D.eMm,D.eMO,D.fQN,D.d_1,D.d__,D.d_0,D.cZZ,D.d_2,D.d_4,D.d_6,D.fny,D.fCt,D.fI6,D.fMp,D.fJc,D.fQH,D.ecr,D.ebT,D.ec7,D.ec5,D.ebR,D.ebS,D.ebO,D.ebP,D.ebQ,D.ec_,D.ecc,D.eca,D.ebX,D.ebL,D.ebM,D.ecg,D.ec2,D.ec3,D.ec4,D.ecn,D.eci,D.eck,D.ecj,D.ec9,D.dcV,D.fNk,D.fRd,D.flo,D.dlT,D.fDk,D.eN1,D.eNS,D.eNT,D.eNL,D.eN4,D.eN6,D.eN7,D.eNt,D.eNI,D.eNa,D.eNc,D.eMZ,D.eN_,D.eNw,D.eN9,D.eNs,D.eNp,D.eNr,D.eNd,D.eNl,D.eNe,D.eNf,D.eNg,D.eNh,D.eNi,D.eNj,D.eNk,D.eNB,D.eND,D.eNG,D.eNx,D.eMU,D.dz2,D.dz3,D.dz0,D.dyZ,D.dz_,D.dyT,D.dyU])
v(A.j1,[D.eM7,D.eM9,D.eMn,D.eMq,D.eMr,D.eM8,D.eMx,D.eMy,D.eMA,D.eMB,D.eMt,D.eMu,D.eMQ,D.eML,D.eMM,D.eLY,D.eLU,D.eM_,D.eMC,D.eMG,D.eMc,D.eMa,D.eM2,D.eM1,D.eM3,D.eM0,D.eLS,D.eM5,D.eMP,D.eMN,D.eLP,D.eLO,D.cZV,D.cZY,D.cZX,D.cZW,D.ebU,D.ec8,D.ece,D.ecf,D.ecp,D.ecq,D.ebN,D.ecd,D.ecb,D.ebW,D.ebV,D.ec1,D.ec0,D.eco,D.ecm,D.ecl,D.ech,D.ebK,D.ebJ,D.dcU,D.fln,D.dlS,D.eNQ,D.eNP,D.eNR,D.eNO,D.eNm,D.eNv,D.eN5,D.eN3,D.eN2,D.eNu,D.eNb,D.eMY,D.eN0,D.eNM,D.eNN,D.eN8,D.eNo,D.eNn,D.eNq,D.eNE,D.eNA,D.eNF,D.eNz,D.eNy,D.eNH,D.eMV,D.eMT,D.eMW,D.eMX,D.dyY,D.dyP,D.dyV,D.dyW,D.dyX,D.dyQ])
v(A.j2,[D.eMs,D.eMw,D.eMf,D.eMe,D.eMl,D.eMp,D.eLQ,D.d_3,D.d_5,D.ec6,D.ebZ,D.ebY,D.fNl,D.flm,D.eNJ,D.eNC,D.dz1,D.dyR,D.dyS])
v(A.aG,[D.Rs,D.ze,D.RY,D.cJ,D.uH,D.a0i])
v(A.mm,[D.bgc,D.byh])
u(D.aII,D.aQN)
w(D.aQN,A.cm)})()
A.jk(b.typeUniverse,JSON.parse('{"av2":{"af":[],"x":[]},"a0c":{"af":[],"x":[]},"aCp":{"af":[],"x":[]},"aLT":{"af":[],"x":[]},"aDL":{"af":[],"x":[]},"Yi":{"af":[],"x":[]},"a1o":{"af":[],"x":[]},"aIH":{"ai":["av2"]},"bgb":{"ai":["a0c"]},"bgc":{"aC":[]},"byh":{"aC":[]},"Pd":{"af":[],"x":[]},"aHC":{"ai":["Pd"]},"bgT":{"ai":["aCp"]},"bxD":{"ai":["aLT"]},"bjL":{"ai":["aDL"]},"aII":{"ai":["Yi"]},"bmX":{"ai":["a1o"]}}'))
var y={g:". Look over the trades, then press Start to turn it back on.",b:"The chart appears after the first reading."}
var x=(function rtii(){var w=A.as
return{c:w("lh<u?>"),D:w("EY"),V:w("N<ac>"),O:w("N<u>"),o:w("N<az<a9<n,@>?>>"),R:w("N<mP>"),t:w("N<a9<n,@>>"),v:w("N<h7>"),L:w("N<+(n,n)>"),T:w("N<+(G,Rs)>"),s:w("N<n>"),p:w("N<x>"),n:w("N<Rs>"),r:w("N<cJ>"),u:w("N<F>"),X:w("N<G>"),w:w("N<W?>"),W:w("bw<n,G>"),a:w("bw<G,G>"),P:w("a9<n,@>"),f:w("a9<@,@>"),b:w("cs"),K:w("aG"),N:w("n"),E:w("X<uH>"),q:w("l8"),y:w("P"),z:w("@"),S:w("G"),i:w("ah<a9<n,@>>?"),g:w("ah<@>?"),h:w("a9<n,@>?"),Y:w("a9<@,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.cI=new A.u(1,0.12156862745098039,0.7490196078431373,0.592156862745098,B.q)
C.b7p=new A.lh(C.cI,x.c)
C.ie=new A.u(1,0.08627450980392157,0.10588235294117647,0.1803921568627451,B.q)
C.bT=new A.u(1,0.5411764705882353,0.5607843137254902,0.6392156862745098,B.q)
C.tj=new A.u(1,0.0392156862745098,0.050980392156862744,0.09411764705882353,B.q)
C.tl=new A.u(1,0.9294117647058824,0.9372549019607843,0.9803921568627451,B.q)
C.bU=new A.u(1,0.5529411764705883,0.5843137254901961,0.6705882352941176,B.q)
C.na=new A.u(1,0.08627450980392157,0.09019607843137255,0.11372549019607843,B.q)
C.oR=new A.u(1,0.14901960784313725,0.17647058823529413,0.27058823529411763,B.q)
C.oW=new A.u(1,0.9058823529411765,0.9098039215686274,0.9411764705882353,B.q)
C.Os=new A.u(1,0.06666666666666667,0.08235294117647059,0.1607843137254902,B.q)
C.Ow=new A.u(1,0.12549019607843137,0.14901960784313725,0.23137254901960785,B.q)
C.OA=new A.u(1,0.9725490196078431,0.9450980392156862,0.9490196078431372,B.q)
C.ni=new A.u(1,0.13725490196078433,0.16470588235294117,0.25882352941176473,B.q)
C.OH=new A.u(1,0.9372549019607843,0.9411764705882353,0.9607843137254902,B.q)
C.cl=new A.u(1,0.07058823529411765,0.0784313725490196,0.10980392156862745,B.q)
C.d7=new A.u(1,0.9411764705882353,0.33725490196078434,0.41568627450980394,B.q)
C.r9=new A.u(1,0.9568627450980393,0.9607843137254902,0.9803921568627451,B.q)
C.ra=new A.u(1,0.11372549019607843,0.13725490196078433,0.2196078431372549,B.q)
C.bGL=new A.Q(0,0,0,7)
C.bGU=new A.Q(0,10,0,4)
C.bHc=new A.Q(0,4,0,12)
C.bIq=new A.Q(12,8,12,6)
C.bIz=new A.Q(13,7,13,7)
C.apj=new A.Q(16,4,16,40)
C.bJO=new A.Q(16,6,16,16)
C.bJV=new A.Q(16,8,16,40)
C.bMF=new A.Q(4,0,4,10)
C.aq8=new A.Q(4,0,4,8)
C.bXQ=new A.a_(983124,"MaterialIcons",!1)
C.bYd=new A.a_(983325,"MaterialIcons",!1)
C.atD=new A.a_(983372,"MaterialIcons",!1)
C.bZU=new A.ae(C.atD,18,C.cI,null,null,null)
C.c_l=new A.ae(B.vD,16,null,null,null,null)
C.c2t=new A.ae(B.nr,7,C.cI,null,null,null)
C.c39=new A.ae(B.e4,18,C.cI,null,null,null)
C.c3p=new A.ae(B.rD,20,B.c,null,null,null)
C.c5F=new A.ae(B.vD,18,null,null,null,null)
C.c7J=new A.ae(B.IY,18,null,null,null,null)
C.c7N=new A.ae(B.xy,null,C.d7,null,null,null)
C.c7W=new A.ae(B.ks,18,C.cI,null,null,null)
C.c9a=new A.ae(B.IC,18,C.d7,null,null,null)
C.cQE=w([B.dD,B.fB,B.i4],x.O)
C.awk=new A.a7(B.ax,B.aD,B.w,C.cQE,null,null)
C.aEb=w([C.d7,B.as,C.cI],x.O)
C.cdc=new A.a7(B.a5,B.a9,B.w,C.aEb,null,null)
C.cdM=new A.a7(B.a5,B.a9,B.w,C.aEb,B.mf,null)
C.dus=w([B.dD,B.i4,B.bI],x.O)
C.cgQ=new A.a7(B.ax,B.aD,B.w,C.dus,null,null)
C.cqH=w([12,24,48],x.X)
C.d97=w(["All","Forex","Stocks","Crypto"],x.s)
C.dfE=w(["Which market looks strongest right now?","Is Bitcoin going up or down right now?","Why has the agent not bought yet?","Explain RSI like I am new","How do I know when to sell?","What does bullish and bearish mean?"],x.s)
C.fhv=new A.y("The idea","Trading means buying something and selling it later. You make money when you sell for more than you paid, and you lose money when you sell for less. That is all a trade is.")
C.f8T=new A.y("Why prices move","Every price is set by buyers and sellers. When more people want to buy than sell, the price goes up. When more want to sell, it goes down. A chart is simply a picture of that tug of war over time.")
C.f9R=new A.y("Nobody knows the future","No person, app or AI can know for sure where a price goes next. Good traders do not guess. They follow clear rules, keep losses small, and let the winners pay for the losers.")
C.f8d=new A.y("Why practise first","This agent uses Alpaca paper money: real prices, fake dollars. You can learn every step, make mistakes and see real results without risking a cent. Professionals practise this way too.")
C.dbF=w([C.fhv,C.f8T,C.f9R,C.f8d],x.L)
C.ddP=w(["When you buy","When you sell for more than you paid","When the market opens"],x.s)
C.b5o=new D.cJ("When do you make money on a trade?",C.ddP,1,"Profit only exists after you sell higher than you bought.")
C.d7X=w(["More buyers than sellers","The app","The time of day"],x.s)
C.b5j=new D.cJ("What makes a price go up?",C.d7X,0,"More people wanting to buy pushes the price up.")
C.dCS=w([C.b5o,C.b5j],x.r)
C.hZl=new D.uH("basics","What trading really is","Buyers, sellers and why prices move",4,P.lh,B.as,"basics",C.dbF,C.dCS)
C.bYS=new A.a_(983780,"MaterialIcons",!1)
C.f_q=new A.y("One candle = one time slice","On this chart every candle is 5 minutes. It shows four prices: where it started (open), where it ended (close), the highest point (high) and the lowest point (low).")
C.f7b=new A.y("The colours","Green candle: the price closed HIGHER than it opened, buyers won those 5 minutes. Yellow candle: it closed LOWER, sellers won. Many apps use red instead of yellow, it means the same thing.")
C.fiT=new A.y("Body and wicks","The thick part (the body) runs from open to close. The thin lines (the wicks) show how far the price went up or down before coming back. A long wick on top means buyers pushed up but sellers pushed it back down.")
C.ffJ=new A.y("Reading a row of candles","Several green candles in a row, each closing higher, show buyers in control. Many yellow ones closing lower show sellers in control. Candles that go up and down with no direction mean the market is undecided.")
C.cih=w([C.f_q,C.f7b,C.fiT,C.ffJ],x.L)
C.ddW=w(["It closed higher than it opened","It is a good time to buy","The market is closed"],x.s)
C.b5m=new D.cJ("A green candle means...",C.ddW,0,"Colour only tells you if it closed above or below where it opened.")
C.cJh=w(["1 day","5 minutes","1 hour"],x.s)
C.b5b=new D.cJ("On this chart one candle covers...",C.cJh,1,"The agent works with 5-minute candles.")
C.dkz=w([C.b5m,C.b5b],x.r)
C.hZn=new D.uH("candles","Reading candles","Open, close, high and low in one shape",5,C.bYS,C.cI,"candles",C.cih,C.dkz)
C.fb2=new A.y("Bullish","An uptrend. The price makes higher highs and higher lows, like climbing stairs. Buyers are in control. Traders call this bullish (a bull attacks upward with its horns).")
C.fjP=new A.y("Bearish","A downtrend. Lower highs and lower lows, like walking down stairs. Sellers are in control. This is bearish (a bear swipes downward).")
C.f0J=new A.y("Sideways","The price bounces between a ceiling and a floor with no clear direction. Most trading signals fail here, so the best move is often to wait.")
C.fdQ=new A.y("The golden rule","Trade WITH the trend, not against it. Buying in a downtrend because it looks cheap is how most beginners lose. The agent only buys when the trend turns up.")
C.dbW=w([C.fb2,C.fjP,C.f0J,C.fdQ],x.L)
C.d9S=w(["Bearish","Bullish","Sideways"],x.s)
C.b5n=new D.cJ("Higher highs and higher lows means...",C.d9S,1,"Climbing stairs = uptrend = bullish.")
C.de6=w(["Work best","Often fail","Are always right"],x.s)
C.b5g=new D.cJ("In a sideways market, signals...",C.de6,1,"With no direction, signals flip back and forth.")
C.dDq=w([C.b5n,C.b5g],x.r)
C.hZg=new D.uH("trend","Trends: up, down, sideways","Bullish, bearish and how to tell",5,B.mK,B.ci,"trend",C.dbW,C.dDq)
C.fkV=new A.y("What an average line is","A moving average is the average closing price of the last few candles, drawn as a smooth line. It hides the small wiggles so you can see the real direction.")
C.eZA=new A.y("Fast line (pink)","The average of the last 9 candles, about 45 minutes. It reacts quickly to new moves.")
C.f0d=new A.y("Slow line (purple)","The average of the last 21 candles, about 1 hour 45 minutes. It moves slowly and shows the bigger direction.")
C.fc5=new A.y("How to read them","Fast line ABOVE slow line: recent prices are higher than older ones, the trend is up. Fast line BELOW: the trend is down. When the price itself is above both lines, buyers are strong.")
C.dwq=w([C.fkV,C.eZA,C.f0d,C.fc5],x.L)
C.dMI=w(["45 minutes","1 day","1 week"],x.s)
C.b5p=new D.cJ("The pink fast line averages about...",C.dMI,0,"9 candles x 5 minutes = 45 minutes.")
C.dI5=w(["Trend is up","Trend is down","Market closed"],x.s)
C.b5i=new D.cJ("Fast line above slow line means...",C.dI5,0,"Recent prices are higher than older prices.")
C.ds2=w([C.b5p,C.b5i],x.r)
C.hZh=new D.uH("ma","Moving averages","The pink fast line and the purple slow line",6,B.xD,B.bI,"ma",C.dwq,C.ds2)
C.fgS=new A.y("Buy signal","When the fast line crosses UP through the slow line, the short-term trend has just turned up. That moment is the buy signal. The agent buys at that point ($100 of the stock or coin), but only if the big trend is rising too. It watches the 10 stocks on weekdays and the 15 liquid crypto majors around the clock, all at the same time, and buys whichever gives a valid entry first.")
C.f91=new A.y("Sell signal","When the fast line crosses back DOWN through the slow line, the up move is over. That is the sell signal, and the agent closes the trade.")
C.fe0=new A.y("Why it must be fresh","If the cross happened an hour ago, the easy part of the move may be gone. Buying late means buying high. So the agent only acts on a cross that happened since its last check, never on an old one.")
C.fg1=new A.y("The weakness","In sideways markets the lines cross back and forth and give false signals. That is why every trade also has a stop loss: when a signal is wrong, the loss stays small.")
C.dnf=w([C.fgS,C.f91,C.fe0,C.fg1],x.L)
C.dyM=w(["Crosses above the slow line","Crosses below the slow line","Is flat"],x.s)
C.b5h=new D.cJ("The buy signal is when the fast line...",C.dyM,0,"Crossing up = trend turning up.")
C.dLC=w(["To avoid buying late","The app is slow","Old crosses are illegal"],x.s)
C.b59=new D.cJ("Why does the agent skip old crosses?",C.dLC,0,"A late entry means buying after most of the move.")
C.d83=w([C.b5h,C.b59],x.r)
C.hZe=new D.uH("cross","The crossover signal","Exactly when the agent buys and sells",6,B.asJ,B.b4,"cross",C.dnf,C.d83)
C.bYn=new A.a_(983477,"MaterialIcons",!1)
C.fdz=new A.y("What RSI measures","RSI (Relative Strength Index) compares the size of recent rises with recent falls and gives a number from 0 to 100. Above 50, rises have been bigger. Below 50, falls have been bigger.")
C.f2r=new A.y("Above 70: stretched","The price rose very fast. It is called overbought. It often pauses or pulls back, so buying right then is risky. It can still keep rising in a strong trend.")
C.fdG=new A.y("Below 30: oversold","The price fell very fast. It often bounces, but in a strong downtrend it can stay low. Oversold is not a reason to buy on its own.")
C.fcO=new A.y("How to use it","Use RSI as a second opinion. A buy signal with RSI between 50 and 70 is healthy. A buy signal with RSI above 75 means the move may already be tired.")
C.d8s=w([C.fdz,C.f2r,C.fdG,C.fcO],x.L)
C.dkq=w(["Oversold","Overbought","Neutral"],x.s)
C.b58=new D.cJ("RSI above 70 is called...",C.dkq,1,"It rose fast and is stretched.")
C.b5l=new D.cJ("RSI below 30 always means buy.",M.U0,1,"Falling markets can stay oversold. It is a hint, not a signal.")
C.dMA=w([C.b58,C.b5l],x.r)
C.hZm=new D.uH("rsi","RSI: momentum","Is the move strong, stretched or tired?",5,C.bYn,B.cJ,"rsi",C.d8s,C.dMA)
C.f3V=new A.y("Decide the exit before you enter","Every agent trade has two exits set before it starts, in dollars: take profit when the trade is up $50, stop loss when it is down $50.")
C.f75=new A.y("Win the same as you risk","The win (+$50) is the same size as the loss (-$50). So every win cancels one loss: winning 5 out of 10 trades breaks even. More than 5 out of 10 is profit, fewer is a loss. The win rate on the agent screen shows which side it is on.")
C.eUp=new A.y("Size matters most","The agent uses $100 per trade even though the paper account has $100,000. Small trades mean no single mistake can hurt much. Pros rarely risk more than 1 to 2 percent of their money on one trade.")
C.fal=new A.y("Never move the stop","The biggest beginner mistake is hoping a losing trade comes back and moving the stop lower. Small losses are the cost of doing business. Big losses end accounts.")
C.dGq=w([C.f3V,C.f75,C.eUp,C.fal],x.L)
C.cvh=w(["5 in 10 trades","9 in 10 trades","Every trade"],x.s)
C.b5e=new D.cJ("With +$50 wins and -$50 losses, to break even you must win about...",C.cvh,0,"Each win (+50) cancels one loss (-50).")
C.diQ=w(["Move the stop lower","Let the stop loss work","Buy more"],x.s)
C.b5c=new D.cJ("A trade is losing. The best move is...",C.diQ,1,"The stop exists to keep losses small.")
C.doO=w([C.b5e,C.b5c],x.r)
C.hZf=new D.uH("risk","Risk: stop loss and take profit","Why small losses beat big wins",7,B.rE,C.d7,"risk",C.dGq,C.doO)
C.bYY=new A.a_(983848,"MaterialIcons",!1)
C.f32=new A.y("Bad days happen","Some days every signal fails. The danger is trying to win it back by trading more and bigger. That is called revenge trading and it is how small losses become big ones.")
C.f9n=new A.y("Daily stop: $50","If the day loses $50, the agent makes no more buys until tomorrow. It walks away and lets the market calm down.")
C.fgJ=new A.y("Total brake: $100","If total losses reach $100, the agent pauses completely until you review what happened and turn it back on. Reviewing is the most important part of learning.")
C.f1q=new A.y("Your own rules","When you trade yourself, set the same kind of limits before the day starts, and keep them even when it hurts.")
C.dkS=w([C.f32,C.f9n,C.fgJ,C.f1q],x.L)
C.dnH=w(["Doubles the next trade","Stops buying for the day","Sells everything forever"],x.s)
C.b5d=new D.cJ("After losing $50 in a day, the agent...",C.dnH,1,"The daily stop prevents revenge trading.")
C.dkA=w([C.b5d],x.r)
C.hZi=new D.uH("brakes","Daily stop and total brake","Protecting your account from bad days",4,C.bYY,E.i3,"brakes",C.dkS,C.dkA)
C.akc=new A.u(1,0.3843137254901961,0.49411764705882355,0.9176470588235294,B.q)
C.f85=new A.y("Stocks and funds","SPY, QQQ, Apple, Microsoft, Nvidia, Tesla and Amazon trade on US market days from 9:30 AM to 4:00 PM Eastern Time. Closed at night, on weekends and on holidays.")
C.f8Z=new A.y("Overnight gaps","News can come out while the stock market is closed, so the next morning it can open far higher or lower. That is why the agent sells stocks by 3:55 PM and never holds them overnight.")
C.f6_=new A.y("Crypto","Bitcoin, Ethereum and Solana trade all day, every day, including weekends. More hours means more chances, but crypto also moves faster and harder, so stops get hit more often.")
C.ffu=new A.y("Funds vs single companies","SPY holds the 500 biggest US companies and QQQ holds 100 big tech companies, so they move more calmly. One company like Tesla can jump a lot on its own news.")
C.cW6=w([C.f85,C.f8Z,C.f6_,C.ffu],x.L)
C.dbV=w(["Only weekdays","All day, every day","Only at night"],x.s)
C.b5k=new D.cJ("When can Bitcoin be traded?",C.dbV,1,"Crypto never closes.")
C.d8H=w(["To avoid overnight gaps","Stocks expire","It is the law"],x.s)
C.b5a=new D.cJ("Why sell stocks before the close?",C.d8H,0,"Overnight news can make the price jump at the open.")
C.dt5=w([C.b5k,C.b5a],x.r)
C.hZk=new D.uH("hours","Stocks vs crypto","Market hours, weekends and jumpiness",5,B.k3,C.akc,"hours",C.cW6,C.dt5)
C.fe1=new A.y("Judge many trades, not one","One trade tells you nothing. Luck decides single trades. After 20 to 50 trades you start to see if a method really works. That is why the plan is 2 to 4 weeks of paper trading.")
C.f2c=new A.y("Keep a journal","For each trade write: why you bought, where your stop and target were, what happened, and what you learned. The Trades list on the main screen is the agent's journal.")
C.eZt=new A.y("Follow the rules exactly","The point of the agent is to follow rules perfectly, with no fear and no greed. Check that it did. If it ever breaks a rule, that is a bug to fix before real money.")
C.f60=new A.y("Before real money","Real money comes only after a long paper test with a positive result, a full review, and money you can truly afford to lose. Never borrow to trade.")
C.dBI=w([C.fe1,C.f2c,C.eZt,C.f60],x.L)
C.dJ2=w(["1","3","20 or more"],x.s)
C.b57=new D.cJ("How many trades before judging a method?",C.dJ2,2,"Small samples are mostly luck.")
C.dM7=w(["Borrowed","Money you can afford to lose","Rent money"],x.s)
C.b5f=new D.cJ("Money for trading should be...",C.dM7,1,"Never trade money you need.")
C.dMv=w([C.b57,C.b5f],x.r)
C.hZj=new D.uH("practice","Practising like a pro","Journals, patience and judging results",5,B.ma,B.bk,"practice",C.dBI,C.dMv)
C.ED=w([C.hZl,C.hZn,C.hZg,C.hZh,C.hZe,C.hZm,C.hZf,C.hZi,C.hZk,C.hZj],A.as("N<uH>"))
C.dxt=w([],x.n)
C.eD4={basics:0,candles:1,trend:2,ma:3,cross:4,rsi:5,risk:6,brakes:7,hours:8,practice:9}
C.deL=w(["A $4 profit","A $4 loss","Nothing"],x.s)
C.i28=new D.cJ("You buy at $100 and sell at $96. What happened?",C.deL,1,"Selling lower than you bought is a loss.")
C.dyK=w(["The future price","How the price moved over time","Who is buying"],x.s)
C.i26=new D.cJ("What does a price chart show?",C.dyK,1,"A chart is a record of past prices.")
C.dKN=w(["Yes, experts can","Yes, an AI can","No, nobody can"],x.s)
C.i2e=new D.cJ("Can anyone know for sure where a price goes next?",C.dKN,2,"Markets are uncertain; rules and stops manage that.")
C.dJt=w(["Trading with real prices and practice money","Trading newspapers","Trading on paper forms"],x.s)
C.i3W=new D.cJ("What is paper trading?",C.dJt,0,"Real prices, fake dollars: practice without risk.")
C.dwY=w(["It is faster","To learn without risking real money","Practice money earns more"],x.s)
C.i3R=new D.cJ("Why practise first?",C.dwY,1,"Mistakes cost nothing while you learn.")
C.cvb=w(["Rise","Fall","Stay frozen"],x.s)
C.i2f=new D.cJ("More people want to sell than buy. The price will most likely...",C.cvb,1,"Selling pressure pushes prices down.")
C.dkb=w(["Clear rules and small losses","Lucky guesses","Tips from friends"],x.s)
C.i3J=new D.cJ("Good traders mostly rely on...",C.dkb,0,"Rules and risk control beat guessing.")
C.chk=w(["$45","$55","$60"],x.s)
C.i3a=new D.cJ("You buy $50 of something and it rises 10%. It is now worth...",C.chk,1,"10% of $50 is $5, so $55.")
C.d_S=w(["Buy","Sell","Look at the chart"],x.s)
C.i2w=new D.cJ("A trade is only finished when you...",C.d_S,1,"Until you sell, a gain or loss is not locked in.")
C.dK_=w(["Good traders never lose","Every trader has losing trades","Losses only happen to beginners"],x.s)
C.i2r=new D.cJ("Which is true about losses?",C.dK_,1,"Losing trades are normal; keeping them small is the skill.")
C.cTG=w(["Real dollars are spent","No real money is at risk","It trades in secret"],x.s)
C.i3i=new D.cJ("The agent uses Alpaca paper money. That means...",C.cTG,1,"Paper accounts use fake dollars.")
C.dua=w(["The government","Buyers and sellers agreeing","The app makers"],x.s)
C.i25=new D.cJ("A price is set by...",C.dua,1,"Each trade is a buyer and seller agreeing on a price.")
C.dFs=w([C.b5o,C.b5j,C.i28,C.i26,C.i2e,C.i3W,C.i3R,C.i2f,C.i3J,C.i3a,C.i2w,C.i2r,C.i3i,C.i25],x.r)
C.ddz=w(["It closed lower than it opened","It closed higher","Nothing traded"],x.s)
C.i3t=new D.cJ("A yellow (or red) candle means...",C.ddz,0,"Sellers won that time slice.")
C.di1=w(["Wick","Body","Tail light"],x.s)
C.i2g=new D.cJ("The thick part of a candle is called the...",C.di1,1,"The body runs from open to close.")
C.dr1=w(["Wicks","Bodies","Averages"],x.s)
C.i2Z=new D.cJ("The thin lines above and below are the...",C.dr1,0,"Wicks show the high and the low.")
C.dhs=w(["Open","Close","Highest price"],x.s)
C.i3k=new D.cJ("The top of the upper wick shows the...",C.dhs,2,"The tip of the upper wick is the high.")
C.dMZ=w(["Lowest price","Open","Average"],x.s)
C.i3C=new D.cJ("The bottom of the lower wick shows the...",C.dMZ,0,"The tip of the lower wick is the low.")
C.dkm=w(["One","Two","Four"],x.s)
C.i3b=new D.cJ("How many prices does one candle show?",C.dkm,2,"Open, high, low and close.")
C.dw9=w(["Buyers pushed up but sellers pushed it back down","The price never moved","The market closed early"],x.s)
C.i3d=new D.cJ("A long upper wick means...",C.dw9,0,"The price went high, then fell back before the close.")
C.d8c=w(["Sellers in control","Buyers in control","No direction"],x.s)
C.i2V=new D.cJ("Many green candles in a row, each closing higher, show...",C.d8c,1,"Rising closes mean buyers are winning.")
C.d7T=w(["A strong uptrend","The market is undecided","A crash"],x.s)
C.i3r=new D.cJ("Candles going up and down with no direction mean...",C.d7T,1,"Mixed candles show indecision.")
C.ddY=w(["Green","Yellow","Grey"],x.s)
C.i39=new D.cJ("A candle opened at 10 and closed at 12. Its colour here is...",C.ddY,0,"It closed above the open.")
C.dNE=w(["5 candles","12 candles","60 candles"],x.s)
C.i2i=new D.cJ("In 1 hour of 5-minute candles there are...",C.dNE,1,"60 minutes divided by 5 is 12.")
C.duO=w(["The first price in that time","The last price in that time","The highest price"],x.s)
C.i3L=new D.cJ('The "close" of a candle is...',C.duO,1,"Close is where the price ended.")
C.dCh=w([C.b5m,C.b5b,C.i3t,C.i2g,C.i2Z,C.i3k,C.i3C,C.i3b,C.i3d,C.i2V,C.i3r,C.i39,C.i2i,C.i3L],x.r)
C.da8=w(["Bullish","Bearish","Sideways"],x.s)
C.i3m=new D.cJ("Lower highs and lower lows means...",C.da8,1,"Walking down stairs = downtrend = bearish.")
C.dqr=w(["Rise","Fall","Stay the same"],x.s)
C.i3Q=new D.cJ('"Bullish" means you expect prices to...',C.dqr,0,"A bull attacks upward.")
C.dmK=w(["Rise","Fall","Double"],x.s)
C.i3O=new D.cJ('"Bearish" means you expect prices to...',C.dmK,1,"A bear swipes downward.")
C.dqB=w(["Trade against the trend","Trade with the trend","Ignore the trend"],x.s)
C.i32=new D.cJ("The golden rule of trends is...",C.dqB,1,"Going with the trend wins more often.")
C.dbI=w(["A safe plan","A common beginner mistake","What the agent does"],x.s)
C.i3w=new D.cJ("Buying in a downtrend because it looks cheap is...",C.dbI,1,"Cheap can get cheaper.")
C.dnd=w(["Sideways","Bullish","Bearish"],x.s)
C.i2A=new D.cJ("A price bouncing between a ceiling and a floor is...",C.dnd,0,"No higher highs or lower lows: sideways.")
C.dFG=w(["Trade a lot","Wait","Borrow money"],x.s)
C.i2N=new D.cJ("In a sideways market the best move is often to...",C.dFG,1,"Patience avoids false signals.")
C.dpc=w(["Up","Down","Flat"],x.s)
C.i2Q=new D.cJ("When sellers are in control, the trend is...",C.dpc,1,"Sellers push prices down.")
C.dp9=w(["Stairs going up","Stairs going down","A flat road"],x.s)
C.i27=new D.cJ("Which picture fits an uptrend?",C.dp9,0,"Each step a bit higher.")
C.dFq=w(["Turns down","Turns up","Is sideways"],x.s)
C.i37=new D.cJ("The agent only buys when the trend...",C.dFq,1,"It buys the start of up moves.")
C.dDJ=w(["Getting lower","Getting higher","Gone"],x.s)
C.i2m=new D.cJ("A trend changes from bearish to bullish. Lows are now...",C.dDJ,1,"Higher lows are the first sign of an uptrend.")
C.duy=w(["Strong uptrend","Strong downtrend","Sideways"],x.s)
C.i3g=new D.cJ("Most trading signals fail in which market?",C.duy,2,"Without direction, signals flip constantly.")
C.dbG=w([C.b5n,C.b5g,C.i3m,C.i3Q,C.i3O,C.i32,C.i3w,C.i2A,C.i2N,C.i2Q,C.i27,C.i37,C.i2m,C.i3g],x.r)
C.dka=w(["The average closing price of recent candles","The highest price ever","A news feed"],x.s)
C.i3D=new D.cJ("A moving average is...",C.dka,0,"It smooths prices into a line.")
C.dLq=w(["To hide small wiggles and show direction","To predict news","To make charts colourful"],x.s)
C.i3F=new D.cJ("Why use a moving average?",C.dLq,0,"It filters noise.")
C.dgv=w(["9","21","100"],x.s)
C.i3_=new D.cJ("The purple slow line averages how many candles?",C.dgv,1,"21 candles, about 1 hour 45 minutes.")
C.duT=w(["The fast (pink) line","The slow (purple) line","Both the same"],x.s)
C.i31=new D.cJ("Which line reacts faster to new moves?",C.duT,0,"Fewer candles means quicker reaction.")
C.dLH=w(["Trend is up","Trend is down","Buy now"],x.s)
C.i2O=new D.cJ("Fast line below slow line means...",C.dLH,1,"Recent prices are lower than older ones.")
C.dcj=w(["Buyers are strong","Sellers are strong","Nothing"],x.s)
C.i2a=new D.cJ("The price is above both lines. That shows...",C.dcj,0,"Price above its averages = strength.")
C.d81=w(["The bigger direction","Only the last candle","Tomorrow price"],x.s)
C.i3l=new D.cJ("The slow line shows...",C.d81,0,"It changes slowly and shows the wider trend.")
C.d4j=w(["15 minutes","1 hour 45 minutes","1 week"],x.s)
C.i2q=new D.cJ("The slow line covers about...",C.d4j,1,"21 x 5 minutes = 105 minutes.")
C.cqR=w(["Past prices","Future prices","Opinions"],x.s)
C.i3s=new D.cJ("Moving averages are based on...",C.cqR,0,"They average prices that already happened.")
C.d8q=w(["Lag behind the price","Lead the price","Never move"],x.s)
C.i3G=new D.cJ("Because they use past prices, moving averages...",C.d8q,0,"Averages are always a little late.")
C.dtO=w(["A bullish picture","A bearish picture","A closed market"],x.s)
C.i2P=new D.cJ("Both lines pointing up and the price above them is...",C.dtO,0,"Everything points up.")
C.diP=w(["Trending strongly","Sideways","Crashing"],x.s)
C.i3P=new D.cJ("When the two lines are tangled together, the market is often...",C.diP,1,"Tangled lines mean no clear direction.")
C.dFa=w([C.b5p,C.b5i,C.i3D,C.i3F,C.i3_,C.i31,C.i2O,C.i2a,C.i3l,C.i2q,C.i3s,C.i3G,C.i2P,C.i3P],x.r)
C.dk8=w(["Crosses below the slow line","Crosses above the slow line","Touches the price"],x.s)
C.i24=new D.cJ("The sell signal is when the fast line...",C.dk8,0,"Crossing down = the up move is over.")
C.dKK=w(["About $100","$5,000","All the money"],x.s)
C.i3X=new D.cJ("How much does the agent put into one trade?",C.dKK,0,"Every trade is $100 of the stock (weekdays) or coin (weekends) itself.")
C.dF3=w(["A fresh signal","An old signal","Not a signal at all ever"],x.s)
C.i3x=new D.cJ("A cross that happened an hour ago is...",C.dF3,1,"Fresh means since the last check.")
C.cvl=w(["Sideways markets","Strong trends","Closed markets"],x.s)
C.i3B=new D.cJ("Crossovers give many false signals in...",C.cvl,0,"Lines cross back and forth with no direction.")
C.dsW=w(["The stop loss","Buying more","Ignoring it"],x.s)
C.i2p=new D.cJ("What protects you when a signal is wrong?",C.dsW,0,"The stop keeps the loss small.")
C.dmv=w(["Just changed direction","Ended forever","Doubled"],x.s)
C.i3M=new D.cJ("The crossover tells you the short-term trend has...",C.dmv,0,"A cross marks a turn.")
C.d5j=w(["1 second","5 minutes","1 day"],x.s)
C.i3E=new D.cJ("The agent checks every market on the list every...",C.d5j,1,"The automatic check runs every 5 minutes and looks at all of the day markets at once.")
C.d9v=w(["Buying higher, with less room to rise","A guaranteed win","A cheaper price"],x.s)
C.i2j=new D.cJ("Buying late in a move usually means...",C.d9v,0,"Most of the move is already gone.")
C.dyd=w(["Trust it more","Trust it less","Bet bigger"],x.s)
C.i3v=new D.cJ("If a signal fails often on one market, you should...",C.dyd,1,"Check how often it worked before trusting it.")
C.d9o=w(["Buys more","Sells","Waits a week"],x.s)
C.i3c=new D.cJ("When the agent holds a trade and the fast line crosses down, it...",C.d9o,1,"The sell signal closes the trade.")
C.cQz=w(["Yes","No","Only on Fridays"],x.s)
C.i2S=new D.cJ("Does a buy signal guarantee the price will rise?",C.cQz,1,"Signals improve the odds; they never guarantee.")
C.ddb=w(["Holds no other position","Already holds three","Has lost $100"],x.s)
C.i3Y=new D.cJ("The agent buys on a signal only if it...",C.ddb,0,"One position at a time.")
C.dLx=w([C.b5h,C.b59,C.i24,C.i3X,C.i3x,C.i3B,C.i2p,C.i3M,C.i3E,C.i2j,C.i3v,C.i3c,C.i2S,C.i3Y],x.r)
C.doY=w(["0 to 100","1 to 10","-50 to 50"],x.s)
C.i3z=new D.cJ("RSI is a number from...",C.doY,0,"It always sits between 0 and 100.")
C.dAq=w(["Rises were bigger than falls","Falls were bigger than rises","Nothing moved"],x.s)
C.i2L=new D.cJ("RSI above 50 means recent...",C.dAq,0,"Above 50 = buyers stronger lately.")
C.dkp=w(["Overbought","Oversold","Balanced"],x.s)
C.i2U=new D.cJ("RSI below 30 is called...",C.dkp,1,"It fell fast and is stretched downward.")
C.dxS=w(["Momentum: strength of recent moves","The company profit","Trading volume"],x.s)
C.i34=new D.cJ("RSI measures...",C.dxS,0,"It compares gains with losses.")
C.d9b=w(["Healthy","Very stretched","Impossible"],x.s)
C.i2y=new D.cJ("A buy signal with RSI 60 is...",C.d9b,0,"Between 50 and 70 is healthy strength.")
C.dha=w(["Just starting","Tired and stretched","Guaranteed"],x.s)
C.i2b=new D.cJ("A buy signal with RSI 80 means the move may be...",C.dha,1,"Very high RSI often comes before a pause.")
C.doA=w(["As a second opinion","As the only reason to trade","Never"],x.s)
C.i2E=new D.cJ("Best way to use RSI?",C.doA,0,"Combine it with the trend signal.")
C.dzB=w(["For a while","Never","Only one candle"],x.s)
C.i33=new D.cJ("In a strong uptrend, RSI can stay above 70...",C.dzB,0,"Strong trends can stay overbought.")
C.dtZ=w(["Balanced buyers and sellers","Market closed","Crash coming"],x.s)
C.i35=new D.cJ("RSI of 50 means...",C.dtZ,0,"50 is the middle.")
C.dch=w(["Rose very fast","Fell very fast","Did not move"],x.s)
C.i3H=new D.cJ("Overbought means prices...",C.dch,0,"Overbought = rose fast.")
C.cSL=w(["Stay oversold and keep falling","Only go up","Freeze the market"],x.s)
C.i2G=new D.cJ("Oversold in a strong downtrend can...",C.cSL,0,"Oversold is not a reason to buy on its own.")
C.cOQ=w(["Sellers a little stronger","Extreme buying","Extreme selling"],x.s)
C.i2W=new D.cJ("RSI 45 suggests...",C.cOQ,0,"Just below 50: sellers slightly ahead.")
C.doy=w([C.b58,C.b5l,C.i3z,C.i2L,C.i2U,C.i34,C.i2y,C.i2b,C.i2E,C.i33,C.i35,C.i3H,C.i2G,C.i2W],x.r)
C.dMP=w(["When the trade is up $50","When the trade is up $5","Never"],x.s)
C.i3I=new D.cJ("The agent take profit is...",C.dMP,0,"It sells when the trade is up $50.")
C.dEG=w(["When the trade is down $50","When the trade is down $500","It has none"],x.s)
C.i3n=new D.cJ("The agent stop loss is...",C.dEG,0,"It sells when the trade is down $50.")
C.dsC=w(["A planned exit that limits a loss","A way to stop the app","A bonus"],x.s)
C.i2o=new D.cJ("A stop loss is...",C.dsC,0,"It sells automatically when the loss reaches a set size.")
C.dhH=w(["Before entering the trade","After it goes wrong","Never"],x.s)
C.i2x=new D.cJ("When should you decide your exits?",C.dhH,0,"Plan exits first, while calm.")
C.dok=w(["So no single mistake hurts much","It is the maximum allowed","To lose faster"],x.s)
C.i2F=new D.cJ("Why does the agent use only about $100 per trade?",C.dok,0,"Small size protects the account.")
C.dMr=w(["1 to 2 percent","50 percent","100 percent"],x.s)
C.i3h=new D.cJ("Pros rarely risk more than about ... of their money on one trade.",C.dMr,0,"Small risk per trade keeps them in the game.")
C.dm5=w(["$0","+$100","-$100"],x.s)
C.i3u=new D.cJ("Win $50 twice and lose $50 twice. Your total is...",C.dm5,0,"50 + 50 - 50 - 50 = 0.")
C.dwL=w(["Profitable","Break even","A loss"],x.s)
C.i3o=new D.cJ("Winning half the time with 2 to 1 reward to risk is...",C.dwL,0,"Each win is twice each loss.")
C.dhP=w(["Turns small losses into big ones","Guarantees a win","Has no effect"],x.s)
C.i2K=new D.cJ('Moving your stop lower to "give it room" usually...',C.dhP,0,"Hope is not a plan.")
C.dak=w(["1 to 1","1 to 2","10 to 1"],x.s)
C.i2R=new D.cJ("Reward to risk of the agent is...",C.dak,0,"$50 target vs $50 stop: the same size.")
C.cuN=w(["Can end an account","Are rare","Do not matter"],x.s)
C.i3U=new D.cJ("Big losses are dangerous because they...",C.cuN,0,"A 50% loss needs a 100% gain to recover.")
C.cYf=w(["Selling when the planned gain is reached","Buying more","Holding forever"],x.s)
C.i2D=new D.cJ("Take profit means...",C.cYf,0,"It locks in the win.")
C.dg0=w([C.b5e,C.b5c,C.i3I,C.i3n,C.i2o,C.i2x,C.i2F,C.i3h,C.i3u,C.i3o,C.i2K,C.i2R,C.i3U,C.i2D],x.r)
C.dAw=w(["Trading more to win losses back","Taking a break","Following rules"],x.s)
C.i30=new D.cJ("Revenge trading means...",C.dAw,0,"It usually makes losses bigger.")
C.d9Y=w(["$100 total losses","$25 total losses","Never"],x.s)
C.i2z=new D.cJ("The total brake pauses the agent at...",C.d9Y,0,"$100 total demo losses.")
C.d9w=w(["An admin, after a review","It turns itself on","Nobody ever"],x.s)
C.i2X=new D.cJ("Who turns the agent back on after the $100 brake?",C.d9w,0,"A human review comes first.")
C.chl=w(["$50","$1","$500"],x.s)
C.i2h=new D.cJ("The daily stop is...",C.chl,0,"If the day loses $50, no more buys.")
C.d4p=w(["Stop and reset","Trade bigger","Ignore your limits"],x.s)
C.i3A=new D.cJ("Bad days happen. The best response is...",C.d4p,0,"Walking away protects your money.")
C.dre=w(["Before the day starts","After you lose","Only on weekends"],x.s)
C.i2c=new D.cJ("Limits should be set...",C.dre,0,"Decide limits while calm.")
C.dH8=w(["Reviewing what happened","Forgetting it","Blaming the market"],x.s)
C.i2M=new D.cJ("The most important part of learning after a bad run is...",C.dH8,0,"Reviews turn losses into lessons.")
C.cTb=w(["Yes, exits still work","No, it freezes","It buys more instead"],x.s)
C.i3e=new D.cJ("After the daily stop, can the agent still sell an open trade?",C.cTb,0,"The stop blocks new buys, not exits.")
C.dLY=w(["Protect the account from bad days","Make more trades","Win every day"],x.s)
C.i38=new D.cJ("Brakes are there to...",C.dLY,0,"They cap the damage.")
C.dbJ=w(["Stop trading and rethink","Raise the limits","Borrow money"],x.s)
C.i2I=new D.cJ("If you keep breaking your own limits, you should...",C.dbJ,0,"Rules only work when kept.")
C.dDQ=w(["The next day","Never","Every minute"],x.s)
C.i3f=new D.cJ("The daily stop resets...",C.dDQ,0,"A new Eastern Time day starts fresh.")
C.dqc=w(["Can lose everything on a bad day","Always wins","Pays no fees"],x.s)
C.i2k=new D.cJ("A trader with no loss limits...",C.dqc,0,"Limits are the safety net.")
C.dKC=w(["Pause","Trade faster","Bet bigger"],x.s)
C.i29=new D.cJ("Feeling angry after a loss is a sign to...",C.dKC,0,"Emotions lead to bad trades.")
C.dc3=w([C.b5d,C.i30,C.i2z,C.i2X,C.i2h,C.i3A,C.i2c,C.i2M,C.i3e,C.i38,C.i2I,C.i3f,C.i2k,C.i29],x.r)
C.ddZ=w(["9:30 AM to 4:00 PM Eastern","24 hours","8 PM to midnight"],x.s)
C.i2s=new D.cJ("US stock market hours are...",C.ddZ,0,"On market days only.")
C.i2l=new D.cJ("Is the US stock market open on Saturday?",T.a7W,1,"Weekends are closed.")
C.dK9=w(["A jump between the close and the next open","A break in the chart software","A holiday"],x.s)
C.i36=new D.cJ("An overnight gap is...",C.dK9,0,"News while closed moves the next open.")
C.d4o=w(["Faster and harder","Slower","Exactly the same"],x.s)
C.i2J=new D.cJ("Crypto compared with SPY usually moves...",C.d4o,0,"Crypto is more jumpy.")
C.dyH=w(["The 500 biggest US companies","One company","Bitcoin"],x.s)
C.i3S=new D.cJ("SPY holds...",C.dyH,0,"It is a fund of 500 companies.")
C.dNC=w(["They spread over many companies","They are closed","They are crypto"],x.s)
C.i23=new D.cJ("Why do funds like SPY move more calmly?",C.dNC,0,"One bad company matters less.")
C.dF6=w(["3:55 PM Eastern","Midnight","Noon"],x.s)
C.i3K=new D.cJ("The agent sells stocks by...",C.dF6,0,"Before the 4:00 PM close.")
C.dbK=w(["Sunday 5 PM to Friday 5 PM Eastern","Only 9:30 to 4","Only weekends"],x.s)
C.i2t=new D.cJ("Forex (currency pairs) trades...",C.dbK,0,"Real forex is closed on weekends.")
C.dhb=w(["The broker itself","The real world market","The government"],x.s)
C.i2C=new D.cJ("OTC prices at a broker on weekends come from...",C.dhb,0,"They are made by the broker and can differ.")
C.dAM=w(["Do not trade","Trade double","Trade at night"],x.s)
C.i2Y=new D.cJ("On a US market holiday, stocks...",C.dAM,0,"Holidays are closed days.")
C.chE=w(["More often","Never","Less often"],x.s)
C.i3N=new D.cJ("Because crypto moves fast, stop losses are hit...",C.chE,0,"Bigger swings reach stops sooner.")
C.dF5=w(["Its own news","Weekend rules","The colour of candles"],x.s)
C.i3y=new D.cJ("One company like Tesla can jump a lot because of...",C.dF5,0,"Single stocks react to company news.")
C.duK=w([C.b5k,C.b5a,C.i2s,C.i2l,C.i36,C.i2J,C.i3S,C.i23,C.i3K,C.i2t,C.i2C,C.i2Y,C.i3N,C.i3y],x.r)
C.diY=w(["Why you entered, your exits and what happened","Only wins","Nothing"],x.s)
C.i2v=new D.cJ("A trading journal records...",C.diY,0,"It shows what really works.")
C.i2T=new D.cJ("One winning trade proves a method works.",M.U0,1,"One trade can be pure luck.")
C.dnr=w(["2 to 4 weeks","1 hour","1 day"],x.s)
C.i2d=new D.cJ("The plan is to paper trade for...",C.dnr,0,"Enough time for many trades.")
C.drU=w(["A bug to fix before real money","Fine","A bonus"],x.s)
C.i2n=new D.cJ("If the agent ever breaks a rule, that is...",C.drU,0,"Rules must be followed exactly.")
C.dx2=w(["A long positive paper test and a full review","One good day","A tip from a friend"],x.s)
C.i3T=new D.cJ("Before using real money you need...",C.dx2,0,"Evidence first.")
C.ddt=w(["Worse than a coin flip","Excellent","Guaranteed"],x.s)
C.i3p=new D.cJ("Signals that worked under 50% of the time are...",C.ddt,0,"Do not trust them.")
C.d8B=w(["Never a good idea for beginners","Smart","Required"],x.s)
C.i3j=new D.cJ("Borrowing money to trade is...",C.d8B,0,"Borrowed losses still have to be paid.")
C.dfv=w(["The agent journal","An advert","A game"],x.s)
C.i3q=new D.cJ("The Trades list on the main screen is...",C.dfv,0,"Every buy and sell is recorded.")
C.dtd=w(["No fear and no greed","Lots of emotion","Random choices"],x.s)
C.i2H=new D.cJ("The point of an agent is to follow rules with...",C.dtd,0,"Discipline is its strength.")
C.cWM=w(["+$100","-$100","$0"],x.s)
C.i3V=new D.cJ("After 10 trades you have 6 wins at +$50 and 4 losses at -$50. Total?",C.cWM,0,"6 x 50 = 300; 4 x 50 = 200; 300 - 200 = +100.")
C.d0d=w(["Review the trades calmly","Quit forever without looking","Double the size"],x.s)
C.i2u=new D.cJ("A losing week means you should...",C.d0d,0,"Reviews find what to fix.")
C.dIM=w(["Patient and disciplined","Lucky","Fast clickers"],x.s)
C.i2B=new D.cJ("The best traders are mostly...",C.dIM,0,"Patience and rules win over time.")
C.dlS=w([C.b57,C.b5f,C.i2v,C.i2T,C.i2d,C.i2n,C.i3T,C.i3p,C.i3j,C.i3q,C.i2H,C.i3V,C.i2u,C.i2B],x.r)
C.dPX=new A.bl(C.eD4,[C.dFs,C.dCh,C.dbG,C.dFa,C.dLx,C.doy,C.dg0,C.dc3,C.duK,C.dlS],A.as("bl<n,ah<cJ>>"))
C.eF9={EUR:0,USD:1,GBP:2,JPY:3,CAD:4,AUD:5,NZD:6,CHF:7,TRY:8,NOK:9,THB:10}
C.fjB=new A.y("\u20ac",B.dW)
C.fkx=new A.y("$",B.eu)
C.eZB=new A.y("\xa3",B.di)
C.f89=new A.y("\xa5",B.bF)
C.f61=new A.y("C$",B.hN)
C.f8A=new A.y("A$",B.cZ)
C.eYU=new A.y("NZ",B.ay)
C.fcu=new A.y("Fr",B.ev)
C.fhA=new A.y("TL",B.fR)
C.fgA=new A.y("kr",B.h2)
C.f2u=new A.y("TH",B.wZ)
C.a9k=new A.bl(C.eF9,[C.fjB,C.fkx,C.eZB,C.f89,C.f61,C.f8A,C.eYU,C.fcu,C.fhA,C.fgA,C.f2u],A.as("bl<n,+(n,u)>"))
C.c2W=new A.ae(B.nr,5,B.b4,null,null,null)
C.eLQ=new A.C(B.hr,C.c2W,null)
C.fea=new A.y(F.qZ,"HOLDING")
C.fgL=new A.y(C.cI,"PASSES")
C.fgU=new A.y(C.d7,"FALLING")
C.fh1=new A.y(C.d7,"BENCHED")
C.flZ=new A.aW(C.cI,B.mK,"up")
C.fmj=new A.aW(1,"Live signals",C.atD)
C.bYE=new A.a_(983635,"MaterialIcons",!0)
C.fmr=new A.aW(E.i3,C.bYE,"Moving sideways")
C.fmz=new A.aW(C.d7,B.a5x,"down")
C.fn1=new A.aW(2,"Ask tutor",B.vD)
C.fnj=new A.aW(B.b4,B.mH,"Waiting for data")
C.fnV=new A.aW(C.cI,B.mK,"Trending up")
C.fo1=new A.aW(C.d7,B.a5x,"Trending down")
C.fo5=new A.aW(0,"Lessons",B.of)
C.fpa=new A.aW(B.bQ,B.mH,"waiting")
C.fth=new A.b_([B.Aj,C.cI,"Signal alerts are ON: only STRONG BUY or SELL signals (all 5 confirmations), built for a 15\u201330 minute expiry, while NGMY is open or in the background.",null])
C.fu3=new A.b_([B.atp,E.i3,"Signal alerts are unlocked. Allow notifications so the app can tell you when a STRONG signal is given.","Allow"])
C.c16=new A.ae(B.nr,8,C.cI,null,null,null)
C.fVF=new A.H(!0,C.cI,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hlB=new A.D("LIVE",null,C.fVF,null,null,null,null,null,null,null,null,null)
C.dzA=w([C.c16,B.b5,C.hlB],x.p)
C.fyD=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,C.dzA,null)
C.c1y=new A.ae(B.rD,14,B.c,null,null,null)
C.hsD=new A.D("Learn",null,B.mk,null,null,null,null,null,null,null,null,null)
C.dde=w([C.c1y,B.da,C.hsD],x.p)
C.fyG=new A.c_(B.aJ,B.e,B.P,B.l,null,B.p,null,0,C.dde,null)
C.fNx=new A.H(!0,E.i3,null,null,null,null,12,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fOq=new A.H(!0,B.c,null,null,null,null,11.5,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fP_=new A.H(!0,B.c,null,null,null,null,34,B.C,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fPy=new A.H(!0,B.c,null,null,null,null,36,B.C,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fPM=new A.H(!0,B.c,null,null,null,null,14,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,G.AN,null,null)
C.fQB=new A.H(!0,B.ab,null,null,null,null,10.5,B.u,null,0.9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fRO=new A.H(!0,F.qZ,null,null,null,null,11,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fSa=new A.H(!0,B.ab,null,null,null,null,11.5,B.C,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fU9=new A.H(!0,C.cI,null,null,null,null,11.5,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fUh=new A.H(!0,C.d7,null,null,null,null,12,B.C,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVa=new A.H(!0,C.cI,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVs=new A.H(!0,C.d7,null,null,null,null,11.5,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVB=new A.H(!0,C.d7,null,null,null,null,11.5,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.b_5=new A.H(!0,E.i3,null,null,null,null,11.5,B.O,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fZE=new A.H(!0,C.cI,null,null,null,null,12.5,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h_G=new A.H(!0,B.c,null,null,null,null,22,B.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h0j=new A.H(!0,C.d7,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.b_R=new A.H(!0,C.d7,null,null,null,null,11.5,B.C,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h1E=new A.H(!0,B.ab,null,null,null,null,9.5,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h4P=new A.D("Ask the tutor",null,B.cg,null,null,null,null,null,null,null,null,null)
C.aZn=new A.H(!0,C.d7,null,null,null,null,12.5,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h5_=new A.D("Not quite. Try again.",null,C.aZn,null,null,null,null,null,null,null,null,null)
C.h5Y=new A.D("Win rate ($100 trades)",null,B.Mm,null,null,null,null,null,null,null,null,null)
C.h6_=new A.D("All 10 lessons done!",null,null,null,null,null,null,null,null,null,null,null)
C.h67=new A.D("10 short lessons. Each one shows you the idea live on the real markets the agent is watching.",null,U.G1,null,null,null,null,null,null,null,null,null)
C.h7C=new A.D("Wrong. You have one more try.",null,C.aZn,null,null,null,null,null,null,null,null,null)
C.h9c=new A.D("Turn the agent back on?",null,null,null,null,null,null,null,null,null,null,null)
C.h1Z=new A.H(!0,B.c,null,null,null,null,9.5,B.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hbR=new A.D("ALL SYSTEMS",null,C.h1Z,null,null,null,null,null,null,null,null,null)
C.hcS=new A.D("Built for a 15\u201330 minute expiry. Do NOT use this for 1\u20135 minute trades.",null,C.b_R,null,null,null,null,null,null,null,null,null)
C.hj_=new A.D("Signal alerts are now unlocked. When a market says ENTER UP or ENTER DOWN, the app will tell you the market, the direction and the duration. Allow notifications to receive them.",null,null,null,null,null,null,null,null,null,null,null)
C.b0n=new A.D("Balance",null,B.Xz,null,null,null,null,null,null,null,null,null)
C.hm6=new A.D("Allow notifications",null,null,null,null,null,null,null,null,null,null,null)
C.fY4=new A.H(!0,B.aR,null,null,null,null,10.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hmP=new A.D("5 of 10\n= break even",null,C.fY4,null,B.dL,null,null,null,null,null,null,null)
C.hp6=new A.D("Check now",null,B.cg,null,null,null,null,null,null,null,null,null)
C.hpM=new A.D("Learn to trade",null,B.mj,null,null,null,null,null,null,null,null,null)
C.hsh=new A.D("Turn back on",null,null,null,null,null,null,null,null,null,null,null)
C.hsH=new A.D("The $100 brake paused the agent. Turning it back on means you have reviewed it. The running demo profit and loss starts again from $0.",null,null,null,null,null,null,null,null,null,null,null)
C.hZs=new D.ze("Nvidia","N",B.O3)
C.hZu=new D.ze("Ethereum","\u039e",C.akc)
C.hZx=new D.ze("S&P 500 fund","S&P",B.ci)
C.hZy=new D.ze("Bitcoin","B",F.qZ)
C.hZA=new D.ze("Tesla","T",B.bF)
C.hZB=new D.ze("Microsoft","M",B.bq)
C.hZC=new D.ze("Nasdaq 100 fund","Q",B.cJ)
C.bq4=new A.u(1,0.6,0.27058823529411763,1,B.q)
C.hZE=new D.ze("Solana","S",C.bq4)
C.hZG=new D.ze("Apple","A",B.cU)
C.hZJ=new D.ze("Amazon","a",B.as)})();(function staticFields(){$.DU=A.a([],A.as("N<a0i>"))
$.aia=!1
$.hta=""
$.aNq=0
$.fu7=0})()};
(a=>{a["lY1VWs0s2Pt5euKEzh2v4C3O5Bw="]=a.current})($__dart_deferred_initializers__);