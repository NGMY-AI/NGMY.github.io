((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Q,R,E,H,I,S,T,F,K,L,D={
hvd(){return new D.atF(null)},
eB2(d){var w=J.a2(d),v=D.dB(w.h(d,"reading")).h(0,"action"),u=J.m(v==null?"":v)
if(B.a.Z(u,"ENTER UP"))return 0
if(B.a.Z(u,"ENTER DOWN"))return 1
if(!J.z(w.h(d,"open"),!0))return 4
return 2+(100-D.c2(D.dB(w.h(d,"reading")).h(0,"score")))/1000},
hFC(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=A.a([],x.n)
for(w=d.length,v=x.N,u=x.z,t=x.f,s=0;s<d.length;d.length===w||(0,A.H)(d),++s){r=d[s]
q=J.a2(r)
if(A.v(q.h(r,"asset"))!==e)continue
p=q.h(r,"created_at")
o=A.bm(A.v(p==null?"":p))
n=q.h(r,"price")
if(!(typeof n=="number")){p=A.cK(A.v(n==null?"":n))
n=p==null?0:p}if(o==null||n<=0)continue
m=J.z(q.h(r,"decision"),"would buy")
q=q.h(r,"details")
l=(t.b(q)?A.a4(q,v,u):A.S(v,u)).h(0,"pnl")
if(!(typeof l=="number")){q=A.cK(A.v(l==null?"":l))
l=q==null?0:q}q=m?"In "+D.ea(n,!0,!1):"Out "+D.ea(l,!0,!0)
if(m)p=f
else p=l>0?C.cC:C.d1
k.push(new D.R_(o,q,p))}if(g!=null&&A.v(g.h(0,"symbol"))===e){w=g.h(0,"entryAt")
o=A.bm(A.v(w==null?"":w))
if(g.h(0,"spot")!=null)n=D.c2(g.h(0,"spot"))
else n=t.b(g.h(0,"option"))?0:D.c2(g.h(0,"entryPrice"))
if(o!=null&&n>0&&!B.d.aS(k,new D.fEQ(o,f)))k.push(new D.R_(o,"In "+D.ea(n,!0,!1),f))}return k},
fw0(d){var w
switch(d){case"SPY":w=C.hSJ
break
case"QQQ":w=C.hSO
break
case"AAPL":w=C.hSS
break
case"MSFT":w=C.hSN
break
case"NVDA":w=C.hSE
break
case"TSLA":w=C.hSM
break
case"AMZN":w=C.hSV
break
case"BTC/USD":w=C.hSK
break
case"ETH/USD":w=C.hSG
break
case"SOL/USD":w=C.hSQ
break
default:w=new D.yY(d,d.length===0?"?":d[0],B.b2)
break}return w},
bCX(d,e){var w,v,u=null,t=d.split("/")
if(t.length===2&&C.a8m.an(0,t[0])&&C.a8m.an(0,t[1])){t=d.split("/")
w=new D.fqK(e)
return new A.a6(e*1.25,e,new A.an(B.a0,u,B.ac,B.t,A.a([A.ao(u,w.$1(t[0]),u,u,0,u,0,u),A.ao(0,w.$1(t[1]),u,u,u,0,u,u)],x.p),u),u)}v=D.fw0(d)
w=v.b
return A.r(B.A,A.c(w,u,u,u,u,u,u,A.o(u,u,B.c,u,u,u,u,u,u,u,u,w.length>1?e*0.32:e*0.52,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.f,u,u,new A.q(v.c,u,u,u,u,u,B.a6),u,e,u,u,u,u,u,e)},
fwl(d){var w,v=x.g.a(d.h(0,"markets"))
if(v==null)v=B.bK
v=J.cJ(v,x.f)
v=A.ct(v,new D.fwm(),v.$ti.k("L.E"),x.P)
w=A.A(v,A.a1(v).k("L.E"))
return w},
dB(d){var w=x.N,v=x.z
return x.f.b(d)?A.a4(d,w,v):A.S(w,v)},
c2(d){var w
if(typeof d=="number")w=d
else{w=A.cK(A.v(d==null?"":d))
if(w==null)w=0}return w},
bEk(d){var w=x.g.a(D.dB(J.t(d,"chart")).h(0,"points"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.fAC(),w.$ti.k("L.E"),x.P)
w=A.A(w,A.a1(w).k("L.E"))
return w},
ea(d,e,f){var w,v=A.o9(B.h.a7(Math.abs(d),2),A.af("\\B(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new D.fxp(),null)
if(d<0)w="-"
else w=f&&d>0?"+":""
return w+(e?"$":"")+v},
LH(d){var w=B.n.F(A.d5(d),12)===0?12:B.n.F(A.d5(d),12),v=B.a.b3(B.n.v(A.fJ(d)),2,"0"),u=A.d5(d)<12?"AM":"PM"
return""+w+":"+v+" "+u},
Su(d){var w=d.ac(),v=new D.fEK(),u=v.$3(A.bK(w),3,2).bO(252e8),t=v.$3(A.bK(w),11,1).bO(216e8),s=w.bO(0-A.dG(0,!w.dn(u)&&w.dn(t)?4:5,0,0,0,0).a)
return A.cb(A.bK(s),A.bU(s),A.c7(s),A.d5(s),A.fJ(s),0,0,0)},
aQl(d){var w,v,u,t=d==null,s=A.v(t?"":d).split("-")
if(s.length!==3)return A.v(t?"":d)
w=A.co(s[1],null)
t=B.iP[B.n.D((w==null?1:w)-1,0,11)]
v=s[2]
u=A.co(v,null)
return t+" "+A.v(u==null?v:u)+", "+s[0]},
hgz(d){var w,v=A.bm(A.v(d==null?"":d))
if(v==null)return""
w=D.Su(v)
return B.iP[A.bU(w)-1]+" "+A.c7(w)+" at "+D.LH(w)+" ET"},
hiu(d){var w,v,u=d.split(", ")
if(u.length>=4){w=u[1]
v=u[3]
return w+", "+A.aE(v," ET","")}return d},
hAJ(d){return d.length===0?d:d[0].toUpperCase()+B.a.aX(d,1)},
ijZ(d){var w=B.a.cd(d,"(")
return B.a.i(w>0?B.a.az(d,0,w):d)},
hu_(d){return new D.OV(d,null)},
hz8(d){var w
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
hDu(){var w=D.Su(new A.Y(Date.now(),0,!1).ac()),v=B.n.F(A.fJ(w),5)
return"at "+D.LH(A.cb(A.bK(w),A.bU(w),A.c7(w),A.d5(w),A.fJ(w),0,0,0).bO(A.dG(0,0,0,0,5-v,0).a))+" ET"},
iaw(d){if(B.a.Z(d,"ENTER UP"))return C.cC
if(B.a.Z(d,"ENTER DOWN"))return C.d1
if(B.a.q(d,"SKIP")||B.a.q(d,"TOO LATE"))return C.d1
if(B.a.Z(d,"MARKET CLOSED"))return B.bQ
return E.hM},
hEz(a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="mom1h",a4=J.a2(b0),a5=D.dB(a4.h(b0,"reading")),a6=D.dB(a5.h(0,"timing")),a7=D.bEk(b0),a8=a4.h(b0,"asset")
if(a8==null)a8=a4.h(b0,"symbol")
w=J.m(a8==null?"":a8)
a8=a5.h(0,"action")
v=J.m(a8==null?"WAITING FOR DATA":a8)
u=D.iaw(v)
t=B.h.D(D.c2(a5.h(0,"score")),0,100)
a8=x.g.a(a5.h(0,"notes"))
if(a8==null)a8=B.bK
a8=J.b9(a8,new D.fBs(),x.N)
s=A.A(a8,a8.$ti.k("ak.E"))
r=D.c2(a4.h(b0,"changePct"))
a8=a9.a
q=a8?B.c.j(0.92):C.hZ
p=A.p(20)
o=B.a.Z(v,"ENTER")
if(o)n=u.j(0.6)
else n=a8?B.c:C.mV
n=A.M(n,B.r,o?1.6:1)
m=x.V
l=A.a([new A.ad(0,B.I,a9.gIq(),B.hU,14)],m)
k=D.bCX(w,28)
o=A.c(w,a2,a2,a2,a2,a2,a2,A.o(a2,a2,a8?C.ck:B.c,a2,a2,a2,a2,a2,a2,a2,a2,14,a2,a2,B.F,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
j=a4.h(b0,"name")
j=J.m(j==null?"":j)
i=x.p
j=A.a([k,B.ar,A.E(A.x(A.a([o,A.c(j,a2,a2,a2,a2,a2,a2,A.o(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.B,a2,B.e,B.j,0,B.p),1)],i)
if(a7.length>2)B.d.u(j,A.a([new A.a6(58,26,A.b4(a2,a2,a2,new D.bvB(a7,r>=0?C.cC:C.d1,a2),B.aw),a2),B.ar],i))
o=D.hEs(b0)
o=A.c(o,a2,a2,a2,a2,a2,a2,A.o(a2,a2,a8?C.ck:B.c,a2,a2,a2,a2,a2,a2,a2,a2,14,a2,a2,B.F,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
k=r>=0
h=k?"+":""
g=B.h.a7(r,2)
f=J.z(a4.h(b0,"kind"),"forex")?"30m":"4h"
j.push(A.x(A.a([o,A.c(h+g+"% \xb7 "+f,a2,a2,a2,a2,a2,a2,A.o(a2,a2,k?C.cC:C.d1,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.Q,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.dA,a2,B.e,B.j,0,B.p))
o=A.a([A.B(j,B.m,a2,B.e,B.j,0,a2,a2)],i)
k=x.f
if(k.b(a4.h(b0,"v2")))B.d.u(o,A.a([B.ad,D.ilv(a9,b0)],i))
else{j=A.a([],i)
if(k.b(a5.h(0,"entry"))){k=D.dB(a5.h(0,"entry"))
e=J.z(k.h(0,"dir"),"up")
d=e?C.cC:C.d1
a0=Math.max(1,B.h.R(D.c2(k.h(0,"candleMin"))))
h=A.p(18)
g=A.ap(d,B.w,0.25)
g.toString
g=A.a([d,g],x.O)
m=A.a([new A.ad(0,B.I,d.j(0.35),B.cH,16)],m)
f=B.c.j(0.22)
f=A.r(a2,A.W(e?B.pJ:B.qZ,B.c,a2,a2,a2,34),B.f,a2,a2,new A.q(f,a2,a2,a2,a2,a2,B.a6),a2,52,a2,a2,a2,a2,a2,52)
a1=A.c(e?"ENTER UP":"ENTER DOWN",a2,a2,a2,a2,a2,a2,C.fVk,a2,a2,a2)
B.d.u(j,A.a([B.ad,A.r(a2,A.x(A.a([f,B.ak,a1,A.c(e?"BUY / CALL":"SELL / PUT",a2,a2,a2,a2,a2,a2,C.fNd,a2,a2,a2),B.Y,new D.aCm(a0,a2),B.Y,A.B(A.a([A.x(A.a([A.c(B.h.a7(D.c2(k.h(0,"durationMin")),0)+" min",a2,a2,a2,a2,a2,a2,B.jM,a2,a2,a2),A.c("Trade for",a2,a2,a2,a2,a2,a2,M.acE,a2,a2,a2)],i),B.m,a2,B.e,B.j,0,B.p),A.r(a2,a2,B.f,B.kn,a2,a2,a2,30,a2,B.tk,a2,a2,a2,1),A.x(A.a([A.c(A.v(k.h(0,"worked"))+" of "+A.v(k.h(0,"of")),a2,a2,a2,a2,a2,a2,B.jM,a2,a2,a2),A.c("Worked lately",a2,a2,a2,a2,a2,a2,M.acE,a2,a2,a2)],i),B.m,a2,B.e,B.j,0,B.p)],i),B.m,a2,B.bb,B.j,0,a2,a2)],i),B.m,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(a2,a2,a2,h,m,new A.ab(B.aY,B.b0,B.x,g,a2,a2),B.o),a2,a2,a2,a2,B.a1T,a2,a2,1/0)],i))}j.push(B.Y)
m=u.j(0.15)
k=A.p(999)
k=A.a([A.r(a2,A.c(v,a2,a2,a2,a2,a2,a2,A.o(a2,a2,u,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2),B.f,a2,a2,new A.q(m,a2,a2,k,a2,a2,B.o),a2,a2,a2,a2,B.qW,a2,a2,a2),B.b7],i)
if(a5.h(0,"rsi")!=null){m=B.h.a7(D.c2(a5.h(0,"rsi")),0)
k.push(A.c("RSI "+m,a2,a2,a2,a2,a2,a2,A.o(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.Q,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}if(a5.h(0,a3)!=null){m=D.c2(a5.h(0,a3))>=0?"+":""
h=B.h.a7(D.c2(a5.h(0,a3)),2)
B.d.u(k,A.a([B.ar,A.c("1h "+m+h+"%",a2,a2,a2,a2,a2,a2,A.o(a2,a2,D.c2(a5.h(0,a3))>=0?C.cC:C.d1,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.Q,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i))}j.push(A.B(k,B.m,a2,B.e,B.j,0,a2,a2))
j.push(B.Y)
j.push(A.ch(new D.fBt(t,a9)))
j.push(B.at)
m=A.c("Sellers",a2,a2,a2,a2,a2,a2,A.o(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,10,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
k=B.h.a7(t,0)
k=A.c("Strength "+k+"/100",a2,a2,a2,a2,a2,a2,A.o(a2,a2,a8?C.ck:B.c,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.F,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
j.push(A.B(A.a([m,B.b7,k,B.b7,A.c("Buyers",a2,a2,a2,a2,a2,a2,A.o(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,10,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.m,a2,B.e,B.j,0,a2,a2))
j.push(B.P)
m=J.z(a4.h(b0,"open"),!0)?A.cF(s,1,a2,A.U(s).c):s
m=J.I4(m,b1?2:99)
k=m.$ti
m=new A.bN(m,m.gI(0),k.k("bN<ak.E>"))
k=k.k("ak.E")
while(m.A()){h=m.d
if(h==null)h=k.a(h)
g=A.W(B.oF,u,a2,a2,a2,4.5)
f=a8?C.ck:B.c
j.push(new A.C(B.kr,new A.c1(B.aK,B.e,B.j,B.B,a2,B.p,a2,0,A.a([new A.C(B.hh,g,a2),H.vS,new A.bz(1,B.b6,A.c(h,a2,a2,a2,a2,a2,a2,new A.I(!0,f,a2,a2,a2,a2,12.3,a2,a2,a2,a2,a2,1.35,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2)],i),a2),a2))}if(J.z(a4.h(b0,"open"),!0))B.d.u(j,A.a([B.Y,D.icV(a9,a5,a6)],i))
B.d.u(o,j)}if(b2!=null)o.push(new A.bJ(B.a9,a2,a2,A.iB(C.bYw,A.c("Ask the tutor about "+w,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),b2,a2),a2))
return A.r(a2,A.x(o,B.B,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(q,a2,n,p,l,a2,B.o),a2,a2,a2,B.d7,B.bH,a2,a2,a2)},
ilv(a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="activeSignal",a2=null,a3="explain",a4=J.a2(b0),a5=D.dB(a4.h(b0,"v2")),a6=x.f,a7=a6.b(a4.h(b0,a1))?D.dB(a4.h(b0,a1)):a2,a8=J.z(a4.h(b0,"open"),!0)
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
if(s)q=C.cC
else q=t==="SELL"?C.d1:B.bQ
p=a4?a2:a7.h(0,"checks")
if(p==null)p=a5.h(0,"checks")
x.g.a(p)
a6=J.cJ(p==null?B.bK:p,a6)
a6=A.ct(a6,new D.fFe(),a6.$ti.k("L.E"),x.P)
o=A.A(a6,A.a1(a6).k("L.E"))
n=u?5:B.h.M(D.c2(a5.h(0,"passed")))
a6=a4?a2:a7.h(0,"grade_at")
m=A.bm(A.v(a6==null?"":a6))
a4=a4?a2:a7.h(0,"created_at")
l=A.bm(A.v(a4==null?"":a4))
if(!a8)k="This market is closed right now, so the answer is WAIT. No signals while it is closed."
else if(u){a4=a7.h(0,a3)
a4=A.v(a4==null?"":a4)
k=a4}else{if(J.z(a5.h(0,"strong"),!0))a4="All 5 confirmations agree right now, but a signal is only given at the 30-minute checks (at most 5 a day). Until then it is not a signal: do not enter."
else if(v){a4=s?"BUY: the trends point up":"SELL: the trends point down"
a6=a5.h(0,a3)
a4="WEAK "+a4+", but only "+n+" of the 5 confirmations agree. Do NOT enter a weak signal. "+A.v(a6==null?"":a6)}else{a4=a5.h(0,a3)
a4=A.v(a4==null?"WAIT.":a4)}k=a4}a4=q.j(0.08)
a6=A.p(16)
p=A.M(q.j(0.45),B.r,1)
j=A.c(r,a2,a2,a2,a2,a2,a2,A.o(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,22,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2)
i=q.j(0.16)
h=A.p(999)
g=u?"5 of 5":""+n+" of 5"
h=A.r(a2,A.c(g,a2,a2,a2,a2,a2,a2,A.o(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.u,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),B.f,a2,a2,new A.q(i,a2,a2,h,a2,a2,B.o),a2,a2,a2,a2,B.f0,a2,a2,a2)
if(u){i=a7.h(0,"et_time")
i=B.d.gak(A.v(i==null?"":i).split(", "))}else i=""
g=a9.a
f=x.p
i=A.a([A.B(A.a([j,B.aa,h,A.E(A.c(i,a2,1,B.a2,a2,a2,a2,A.o(a2,a2,g?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.Q,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),B.dJ,a2,a2),1)],f),B.m,a2,B.e,B.j,0,a2,a2)],f)
if(v)B.d.u(i,A.a([B.at,A.c("WEAK SIGNAL \xb7 DO NOT ENTER",a2,a2,a2,a2,a2,a2,A.o(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,11.5,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2)],f))
if(u&&l!=null&&m!=null)B.d.u(i,A.a([B.Y,new D.aK9(l,m,s,a2)],f))
i.push(B.at)
i.push(C.h6V)
if(u&&m!=null){u=D.LH(D.Su(m.ac()))
s=s?"higher":"lower"
i.push(A.c("Graded at "+u+" ET, 30 minutes after it was given: WIN if the price finished "+s+".",a2,a2,a2,a2,a2,a2,A.o(a2,a2,g?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,a2,a2,1.3,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}i.push(B.P)
i.push(A.c(k,a2,a2,a2,a2,a2,a2,A.o(a2,a2,g?C.ck:B.c,a2,a2,a2,a2,a2,a2,a2,a2,12.3,a2,a2,a2,a2,1.35,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
i.push(B.P)
for(u=o.length,e=0;e<o.length;o.length===u||(0,A.H)(o),++e){d=o[e]
s=J.a2(d)
j=J.z(s.h(d,"ok"),!0)?B.e5:B.Ie
j=A.W(j,J.z(s.h(d,"ok"),!0)?C.cC:C.d1,a2,a2,a2,15)
h=J.z(s.h(d,"ok"),!0)?"Yes":"No"
s=s.h(d,"text")
s=A.v(s==null?"":s)
a0=g?C.ck:B.c
i.push(new A.C(B.kr,new A.c1(B.aK,B.e,B.j,B.B,a2,B.p,a2,0,A.a([j,B.b9,new A.bz(1,B.b6,A.c(h+" \u2014 "+s,a2,a2,a2,a2,a2,a2,new A.I(!0,a0,a2,a2,a2,a2,11.8,a2,a2,a2,a2,a2,1.3,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2)],f),a2),a2))}return A.r(a2,A.x(i,B.B,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(a4,a2,p,a6,a2,a2,B.o),a2,a2,a2,a2,B.bg,a2,a2,1/0)},
f9P(d){var w=d.a,v=w<0?0:B.n.aq(w,1e6)
return""+B.n.aq(v,60)+":"+B.a.b3(B.n.v(B.n.F(v,60)),2,"0")},
icV(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="dir",d="typicalMin",a0="entry",a1=a5.h(0,"decision"),a2=J.m(a1==null?"NO_DIRECTION":a1),a3=J.z(a5.h(0,e),"up")
a1=x.g.a(a5.h(0,"notes"))
if(a1==null)a1=B.bK
a1=J.b9(a1,new D.frz(),x.N)
w=A.A(a1,a1.$ti.k("ak.E"))
A:{if("ENTER"===a2){a1=a3?C.cC:C.d1
break A}if("SKIP_WEAK"===a2||"WAIT_LATE"===a2){a1=C.d1
break A}a1=E.hM
break A}v=a6.h(0,d)!=null&&a6.h(0,e)!=null&&!J.z(a6.h(0,e),"none")&&a2!=="NO_DIRECTION"&&a2!=="CLOSED"
u=D.c2(a6.h(0,"of"))
t=D.c2(a6.h(0,"worked"))
s=u>0
r=s?t/u:0
q=J.z(a6.h(0,e),"up")?"up":"down"
p=a4.a
o=p?C.qH:C.qI
n=A.p(16)
m=A.M(a1.j(0.55),B.r,1.5)
l=A.W(B.n3,p?C.ck:B.c,f,f,f,16)
k=x.p
l=A.B(A.a([l,B.b9,A.c("DECISION AND DURATION",f,f,f,f,f,f,A.o(f,f,p?C.ck:B.c,f,f,f,f,f,f,f,f,11.5,f,f,B.u,f,f,!0,f,1,f,f,f,f,f,f),f,f,f)],k),B.m,f,B.e,B.j,0,f,f)
j=a1.j(0.14)
i=A.p(10)
h=a5.h(0,"action")
h=A.a([A.c(J.m(h==null?"":h),f,f,f,f,f,f,A.o(f,f,a1,f,f,f,f,f,f,f,f,13,f,f,B.u,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],k)
if(w.length!==0){g=B.d.gH(w)
B.d.u(h,A.a([B.cU,A.c(g,f,f,f,f,f,f,A.o(f,f,p?C.ck:B.c,f,f,f,f,f,f,f,f,12.3,f,f,f,f,1.35,!0,f,f,f,f,f,f,f,f),f,f,f)],k))}l=A.a([l,B.P,A.r(f,A.x(h,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(j,f,f,i,f,f,B.o),f,f,f,f,B.jy,f,f,1/0)],k)
if(a2==="ENTER"&&x.f.b(a5.h(0,a0)))B.d.u(l,A.a([B.P,A.B(A.a([A.E(D.hBt(a4,"Trade for",B.h.a7(D.c2(D.dB(a5.h(0,a0)).h(0,"durationMin")),0)+" min",a1),1),A.E(D.hBt(a4,"Enter at","next "+B.h.a7(D.c2(D.dB(a5.h(0,a0)).h(0,"candleMin")),0)+"-min candle",f),1)],k),B.m,f,B.e,B.j,0,f,f)],k))
if(v){a1=A.c("What this is based on",f,f,f,f,f,f,A.o(f,f,p?C.bS:C.bT,f,f,f,f,f,f,f,f,10.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
j=D.hgD(a4,B.fP,"This "+q+" move started "+B.h.a7(D.c2(a6.h(0,"ageMin")),0)+" min ago.",f)
i=q==="up"?"Up":"Down"
k=A.a([B.Y,a1,B.at,j,D.hgD(a4,B.at6,i+" moves on this market usually end after about "+B.h.a7(D.c2(a6.h(0,d)),0)+" min.",f)],k)
if(s){a1=B.h.a7(u,0)
s=B.h.a7(t,0)
j=B.h.R(r*100)
i=r>=0.5
h=i?"Reliable enough.":"Under half: unreliable."
i=i?C.cC:C.d1
k.push(D.hgD(a4,B.pL,"Of the last "+a1+" "+q+" moves here, "+s+" really went "+q+" ("+j+"%). "+h,i))}B.d.u(l,k)}l.push(B.at)
l.push(A.c("Estimates from this market's recent moves, not promises.",f,f,f,f,f,f,A.o(f,f,p?C.bS:C.bT,f,f,f,f,f,f,f,f,10.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
return A.r(f,A.x(l,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(o,f,m,n,f,f,B.o),f,f,f,f,B.bg,f,f,1/0)},
hgD(d,e,f,g){var w,v=null,u=g==null
if(u)w=d.a?C.bS:C.bT
else w=g
w=A.W(e,w,v,v,v,14)
if(u)u=d.a?C.ck:B.c
else u=g
return new A.C(B.Hu,A.B(A.a([w,B.b9,A.E(A.c(f,v,v,v,v,v,v,A.o(v,v,u,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),1)],x.p),B.B,v,B.e,B.j,0,v,v),v)},
hBt(d,e,f,g){var w=null,v=d.a,u=A.c(e,w,w,w,w,w,w,A.o(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(g==null)v=v?C.ck:B.c
else v=g
return A.x(A.a([u,A.c(f,w,w,w,w,w,w,A.o(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.B,w,B.e,B.j,0,B.p)},
hEs(d){var w=J.a2(d),v=D.c2(w.h(d,"price"))
if(!J.z(w.h(d,"kind"),"forex"))return D.ea(v,!0,!1)
return B.h.a7(v,v>=100?3:5)},
hdh(d,e){return new D.XP(d,e,null)},
hzF(){var w=Math.max(0,$.aLG-1)
$.aLG=w
if(w===0){B.d.a6($.DL)
$.ahh=!1
$.hfW=""
$.fiu=$.fiu+1}},
eC8(d){var w
x.g.a(d)
w=d==null?B.bK:d
w=J.cJ(w,x.f)
w=A.ct(w,new D.eC9(),w.$ti.k("L.E"),x.P)
w=A.A(w,A.a1(w).k("L.E"))
return w},
hz9(d){var w=J.t(d,"kind")
switch(J.m(w==null?"":w)){case"forex":w="Forex"
break
case"crypto":w="Crypto"
break
default:w="Stocks"
break}return w},
atF:function atF(d){this.a=d},
aH_:function aH_(d,e){var _=this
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
eBf:function eBf(d){this.a=d},
eBg:function eBg(d){this.a=d},
eAw:function eAw(d,e){this.a=d
this.b=e},
eAN:function eAN(d,e){this.a=d
this.b=e},
eAy:function eAy(d,e){this.a=d
this.b=e},
eAM:function eAM(d,e){this.a=d
this.b=e},
eAP:function eAP(d,e){this.a=d
this.b=e},
eAQ:function eAQ(d,e){this.a=d
this.b=e},
eAv:function eAv(){},
eAx:function eAx(d,e,f){this.a=d
this.b=e
this.c=f},
eAY:function eAY(){},
eAW:function eAW(d){this.a=d},
eAX:function eAX(d){this.a=d},
eAZ:function eAZ(d,e){this.a=d
this.b=e},
eB_:function eB_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eAF:function eAF(d){this.a=d},
eAS:function eAS(d){this.a=d},
eAT:function eAT(d,e){this.a=d
this.b=e},
eAU:function eAU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eAR:function eAR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eAV:function eAV(){},
eBe:function eBe(d){this.a=d},
eB9:function eB9(d){this.a=d},
eBa:function eBa(d){this.a=d},
eAj:function eAj(d){this.a=d},
eAk:function eAk(d){this.a=d},
eAl:function eAl(d){this.a=d},
eAm:function eAm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eAh:function eAh(d){this.a=d},
eAi:function eAi(d,e){this.a=d
this.b=e},
eAn:function eAn(d){this.a=d},
eAo:function eAo(d){this.a=d},
eB5:function eB5(){},
eB6:function eB6(){},
eB7:function eB7(){},
eB8:function eB8(){},
eB1:function eB1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eB0:function eB0(d){this.a=d},
eB4:function eB4(d,e){this.a=d
this.b=e},
eB3:function eB3(d){this.a=d},
eAA:function eAA(){},
eAB:function eAB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eAC:function eAC(d){this.a=d},
eAE:function eAE(){},
eAD:function eAD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eAz:function eAz(d,e){this.a=d
this.b=e},
eAr:function eAr(d,e){this.a=d
this.b=e},
eAq:function eAq(d,e){this.a=d
this.b=e},
eAs:function eAs(d){this.a=d},
eAp:function eAp(d){this.a=d},
eAt:function eAt(){},
eAf:function eAf(d){this.a=d},
eAg:function eAg(){},
eAH:function eAH(){},
eAI:function eAI(){},
eAJ:function eAJ(){},
eAG:function eAG(){},
eAK:function eAK(d,e,f){this.a=d
this.b=e
this.c=f},
eAL:function eAL(d){this.a=d},
eAO:function eAO(d,e){this.a=d
this.b=e},
eAu:function eAu(d,e){this.a=d
this.b=e},
eAe:function eAe(d){this.a=d},
eBc:function eBc(){},
eBd:function eBd(d){this.a=d},
eBb:function eBb(d){this.a=d},
eAd:function eAd(d){this.a=d},
eAc:function eAc(d){this.a=d},
R_:function R_(d,e,f){this.a=d
this.c=e
this.d=f},
fEQ:function fEQ(d,e){this.a=d
this.b=e},
a_G:function a_G(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bdQ:function bdQ(){this.c=this.a=this.d=null},
cWf:function cWf(d,e){this.a=d
this.b=e},
cWo:function cWo(d){this.a=d},
cWm:function cWm(d,e){this.a=d
this.b=e},
cWk:function cWk(d,e){this.a=d
this.b=e},
cWl:function cWl(d,e){this.a=d
this.b=e},
cWj:function cWj(d){this.a=d},
cWi:function cWi(d){this.a=d},
cWn:function cWn(d){this.a=d},
cWh:function cWh(d){this.a=d},
cWg:function cWg(d){this.a=d},
bdR:function bdR(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.a=l},
cWp:function cWp(d){this.a=d},
cWr:function cWr(d,e){this.a=d
this.b=e},
cWq:function cWq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bvB:function bvB(d,e,f){this.b=d
this.c=e
this.a=f},
fc1:function fc1(){},
yY:function yY(d,e,f){this.a=d
this.b=e
this.c=f},
fqK:function fqK(d){this.a=d},
fwm:function fwm(){},
Rv:function Rv(d){this.a=d},
fAC:function fAC(){},
fxp:function fxp(){},
fEK:function fEK(){},
OV:function OV(d,e){this.c=d
this.a=e},
aG0:function aG0(d){var _=this
_.d=null
_.e=d
_.f=!0
_.r=!1
_.x=_.w=null
_.Q=_.z=_.y=!1
_.c=_.a=_.as=null},
e4j:function e4j(d){this.a=d},
e3M:function e3M(d,e){this.a=d
this.b=e},
e3L:function e3L(){},
e40:function e40(d,e,f){this.a=d
this.b=e
this.c=f},
e4_:function e4_(){},
e46:function e46(d,e){this.a=d
this.b=e},
e47:function e47(d,e,f){this.a=d
this.b=e
this.c=f},
e4h:function e4h(d){this.a=d},
e4i:function e4i(d){this.a=d},
e3F:function e3F(d,e){this.a=d
this.b=e},
e3Y:function e3Y(){},
e3Z:function e3Z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e3J:function e3J(d){this.a=d},
e3K:function e3K(){},
e3G:function e3G(){},
e3H:function e3H(d){this.a=d},
e3I:function e3I(d,e){this.a=d
this.b=e},
e3S:function e3S(){},
e44:function e44(d){this.a=d},
e45:function e45(d){this.a=d},
e42:function e42(){},
e43:function e43(d){this.a=d},
e3P:function e3P(){},
e3R:function e3R(){},
e3Q:function e3Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e3O:function e3O(d,e){this.a=d
this.b=e},
e3N:function e3N(d,e){this.a=d
this.b=e},
e3D:function e3D(){},
e3E:function e3E(){},
e48:function e48(d){this.a=d},
e3V:function e3V(){},
e3W:function e3W(d,e,f){this.a=d
this.b=e
this.c=f},
e3X:function e3X(d){this.a=d},
e3U:function e3U(d){this.a=d},
e3T:function e3T(d){this.a=d},
e4f:function e4f(){},
e4g:function e4g(d){this.a=d},
e4e:function e4e(d){this.a=d},
e4d:function e4d(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
e4a:function e4a(){},
e4c:function e4c(){},
e4b:function e4b(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
e49:function e49(d){this.a=d},
e3C:function e3C(d){this.a=d},
e3B:function e3B(d){this.a=d},
e41:function e41(){},
aB1:function aB1(d,e,f){this.c=d
this.d=e
this.a=f},
beu:function beu(){this.c=this.a=this.d=null},
d9f:function d9f(d){this.a=d},
d9e:function d9e(){},
fBs:function fBs(){},
fBt:function fBt(d,e){this.a=d
this.b=e},
fFe:function fFe(){},
aK9:function aK9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
buZ:function buZ(){this.c=this.a=this.d=null},
f9S:function f9S(d){this.a=d},
f9R:function f9R(){},
f9Q:function f9Q(){},
aCm:function aCm(d,e){this.c=d
this.a=e},
bhm:function bhm(){this.c=this.a=this.d=null},
di9:function di9(d){this.a=d},
di8:function di8(){},
frz:function frz(){},
cH:function cH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ut:function ut(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
XP:function XP(d,e,f){this.c=d
this.d=e
this.a=f},
a_M:function a_M(d,e){this.a=d
this.b=e},
aH0:function aH0(d,e,f,g,h,i,j,k,l){var _=this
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
_.bv$=k
_.ab$=l
_.c=_.a=null},
eBq:function eBq(){},
eCe:function eCe(d){this.a=d},
eCd:function eCd(){},
eCf:function eCf(d){this.a=d},
eCg:function eCg(d){this.a=d},
eCc:function eCc(d,e){this.a=d
this.b=e},
eCh:function eCh(d){this.a=d},
eC9:function eC9(){},
eBL:function eBL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eBU:function eBU(d){this.a=d},
eBt:function eBt(d){this.a=d},
eBu:function eBu(d,e){this.a=d
this.b=e},
eBv:function eBv(d){this.a=d},
eBw:function eBw(d){this.a=d},
eBs:function eBs(d,e){this.a=d
this.b=e},
eBr:function eBr(d,e){this.a=d
this.b=e},
eBT:function eBT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eBS:function eBS(){},
eC6:function eC6(){},
eC7:function eC7(){},
eBz:function eBz(d){this.a=d},
eBA:function eBA(){},
eBB:function eBB(){},
eBm:function eBm(d,e){this.a=d
this.b=e},
eBn:function eBn(){},
eBo:function eBo(){},
eBp:function eBp(){},
eBV:function eBV(d){this.a=d},
eCa:function eCa(d){this.a=d},
eCb:function eCb(d,e){this.a=d
this.b=e},
eBy:function eBy(d){this.a=d},
eBx:function eBx(d,e){this.a=d
this.b=e},
eBR:function eBR(d,e){this.a=d
this.b=e},
eBN:function eBN(d,e){this.a=d
this.b=e},
eBO:function eBO(d,e){this.a=d
this.b=e},
eBM:function eBM(d,e,f){this.a=d
this.b=e
this.c=f},
eBP:function eBP(d,e){this.a=d
this.b=e},
eBQ:function eBQ(d){this.a=d},
eBC:function eBC(d,e,f){this.a=d
this.b=e
this.c=f},
eBK:function eBK(d){this.a=d},
eBD:function eBD(){},
eBE:function eBE(){},
eBF:function eBF(){},
eBG:function eBG(){},
eBH:function eBH(){},
eBI:function eBI(){},
eBJ:function eBJ(){},
eC_:function eC_(d,e){this.a=d
this.b=e},
eC0:function eC0(){},
eC2:function eC2(d,e){this.a=d
this.b=e},
eBZ:function eBZ(d,e){this.a=d
this.b=e},
eC1:function eC1(d){this.a=d},
eC3:function eC3(d){this.a=d},
eBY:function eBY(d){this.a=d},
eC4:function eC4(d){this.a=d},
eBX:function eBX(d,e){this.a=d
this.b=e},
eC5:function eC5(d,e){this.a=d
this.b=e},
eBW:function eBW(){},
eBi:function eBi(d){this.a=d},
eBj:function eBj(d,e){this.a=d
this.b=e},
eBh:function eBh(d,e){this.a=d
this.b=e},
eBk:function eBk(d,e){this.a=d
this.b=e},
eBl:function eBl(d){this.a=d},
a0R:function a0R(d,e,f,g,h,i,j,k,l,m){var _=this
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
bkw:function bkw(d){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=$
_.y=d
_.c=_.a=_.z=null},
dtf:function dtf(){},
dtg:function dtg(){},
dtd:function dtd(){},
dte:function dte(){},
dtb:function dtb(d){this.a=d},
dtc:function dtc(d){this.a=d},
dta:function dta(d){this.a=d},
dt3:function dt3(){},
dt4:function dt4(){},
dt5:function dt5(d){this.a=d},
dt6:function dt6(d){this.a=d},
dt1:function dt1(d,e,f){this.a=d
this.b=e
this.c=f},
dt7:function dt7(d){this.a=d},
dt8:function dt8(d,e){this.a=d
this.b=e},
dt9:function dt9(d,e){this.a=d
this.b=e},
dt2:function dt2(d,e,f){this.a=d
this.b=e
this.c=f},
aOU:function aOU(){}},C,M,G,U,V,W,N,O,P,X,Y,Z
J=c[1]
A=c[0]
B=c[2]
Q=c[134]
R=c[224]
E=c[254]
H=c[159]
I=c[97]
S=c[199]
T=c[167]
F=c[253]
K=c[106]
L=c[223]
D=a.updateHolder(c[19],D)
C=c[252]
M=c[161]
G=c[257]
U=c[135]
V=c[256]
W=c[172]
N=c[48]
O=c[116]
P=c[255]
X=c[207]
Y=c[144]
Z=c[258]
D.atF.prototype={
S(){return new D.aH_(A.a([],x.t),A.lV(0,null,null))}}
D.aH_.prototype={
a1(){var w=this
w.a3()
$.aLG=$.aLG+1
w.a.toString
w.aem()
w.Bx()
w.ze(!1).bD(new D.eBf(w),x.H)
w.ch=A.dD(B.nG,new D.eBg(w))},
Bx(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Bx=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Bx)
case 7:q=e
p=A.aZ(J.t(q.a,"ngmy_signal_grid_status_cache"))
if(p==null||r.c==null||r.d!=null){w=1
break}o=A.a4(x.f.a(B.R.aM(0,p,null)),x.N,x.z)
r.l(new D.eAw(r,o))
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
return A.i($async$Bx,v)},
a3h(d){return this.cwx(d)},
cwx(d){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$a3h=A.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.aB(),$async$a3h)
case 6:s=f
w=7
return A.b(s.aF("String","ngmy_signal_grid_status_cache",B.R.au(d,null)),$async$a3h)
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
return A.i($async$a3h,v)},
t(){var w=this.ch
if(w!=null)w.a5(0)
this.as.t()
D.hzF()
this.a4()},
cpq(d){var w=this
if(!w.at&&d>0){w.at=!0
$.aV.ry$.push(new D.eAN(w,d))}return w.as},
aem(){var w=0,v=A.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$aem=A.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.aB(),$async$aem)
case 6:r=e
q=A.aZ(J.t(r.a,"ngmy_signal_grid_market"))
if(q!=null&&q.length!==0&&s.c!=null&&s.Q==null)s.l(new D.eAy(s,q))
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
return A.i($async$aem,v)},
a28(d){return this.coZ(d)},
coZ(d){var w=0,v=A.j(x.H),u=1,t=[],s=this,r,q,p
var $async$a28=A.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new D.eAM(s,d))
u=3
w=6
return A.b(A.aB(),$async$a28)
case 6:r=f
w=7
return A.b(r.aF("String","ngmy_signal_grid_market",d),$async$a28)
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
return A.i($async$a28,v)},
ze(d){return this.cu8(d)},
cu8(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$ze=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.x?null:t.bTC()
w=3
return A.b(A.fC(A.J(["action","paStatus","live",d],x.N,x.z),!1,!1,!1,!1,B.wR),$async$ze)
case 3:q=f
if(t.c==null){w=1
break}t.l(new D.eAP(t,q))
if(q!=null&&J.z(J.t(q,"ok"),!0))t.a3h(q)
w=r!=null?4:5
break
case 4:w=6
return A.b(r,$async$ze)
case 6:s=f
if(t.c!=null&&s!=null&&t.d!=null)t.l(new D.eAQ(t,s))
case 5:case 1:return A.h(u,v)}})
return A.i($async$ze,v)},
Z8(d){return this.bTD(d)},
bTC(){return this.Z8(0)},
bTD(d){var w=0,v=A.j(x.i),u,t,s
var $async$Z8=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.fC(A.J(["action","paLog","limit",30,"beforeId",d],x.N,x.z),!1,!1,!1,!1,B.h3),$async$Z8)
case 3:s=f
if(s==null||!J.z(J.t(s,"ok"),!0)){u=null
w=1
break}t=x.g.a(J.t(s,"rows"))
if(t==null)t=B.bK
t=J.cJ(t,x.f)
t=A.ct(t,new D.eAv(),t.$ti.k("L.E"),x.P)
t=A.A(t,A.a1(t).k("L.E"))
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Z8,v)},
a_4(d){return this.c5I(d)},
c5H(){return this.a_4(!1)},
c5I(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a_4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=d&&J.cM(t.e)?J.t(J.Tk(t.e),"id"):0
w=3
return A.b(t.Z8(s==null?0:s),$async$a_4)
case 3:r=f
if(t.c==null||r==null){w=1
break}t.l(new D.eAx(t,d,r))
case 1:return A.h(u,v)}})
return A.i($async$a_4,v)},
zC(d){return this.cz1(d)},
cz1(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$zC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p=t.d
o=D.dB(p==null?null:J.t(p,"state"))
w=d&&J.z(o.h(0,"brakePaused"),!0)?3:4
break
case 3:p=t.c
p.toString
w=5
return A.b(A.cp(null,null,!0,null,new D.eAY(),p,null,!0,!0,x.y),$async$zC)
case 5:if(f!==!0){w=1
break}case 4:s=t.d
t.l(new D.eAZ(t,d))
w=6
return A.b(A.fC(A.J(["action","paSet","enabled",d],x.N,x.z),!1,!1,!1,!1,B.h3),$async$zC)
case 6:r=f
if(t.c==null){w=1
break}p=r==null
q=J.z(p?null:J.t(r,"ok"),!0)
t.l(new D.eB_(t,q,r,s))
if(q)p=d?"Agent started.":"Agent stopped."
else{p=p?null:J.t(r,"error")
p=J.m(p==null?"Could not change it.":p)}t.b2M(p,q?C.cC:C.d1)
if(q)t.c5H()
case 1:return A.h(u,v)}})
return A.i($async$zC,v)},
cjU(){var w=this.c
w.toString
A.a8(w,!1).cg(A.ek(new D.eAF(this),!1,null,x.H))},
a3t(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$a3t=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t.l(new D.eAS(t))
w=3
return A.b(A.fC(A.J(["action","paCheck"],x.N,x.z),!1,!1,!1,!1,B.nG),$async$a3t)
case 3:s=e
if(t.c==null){w=1
break}t.l(new D.eAT(t,s))
r=s==null
if(!J.z(r?null:J.t(s,"ok"),!0)){r=r?null:J.t(s,"error")
t.b2M(J.m(r==null?"The check did not finish.":r),C.d1)
w=1
break}r=t.c
r.toString
r=A.Q(r).ax.a===B.da
s.toString
q=D.dB(D.dB(J.t(s,"state")).h(0,"snapshot"))
p=t.c
p.toString
o=r?C.rQ:C.rP
w=4
return A.b(A.bW(o,null,new D.eAU(t,new D.Rv(r),q,s),p,!0,!0,!0,B.aUU,!1,!1,x.H),$async$a3t)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a3t,v)},
cxc(d,e,f,g){var w,v,u,t,s,r=null,q=D.fwl(e)
B.d.b_(q,new D.eAV())
w=d.a
v=w?C.oq:C.ol
v=A.at(A.r(r,r,B.f,r,r,new A.q(v,r,r,A.p(9),r,r,B.o),r,4,r,r,r,r,r,40),r,r,r)
u=A.c("What the agent sees right now",r,r,r,r,r,r,A.o(r,r,w?C.ck:B.c,r,r,r,r,r,r,r,r,19,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
t=J.z(f.h(0,"enabled"),!0)?" (next one "+D.hDu()+")":" (the agent is stopped, so none will be made)"
v=A.a([v,B.ay,u,B.at,A.c("Check now only looks. It never buys or sells. Trades are made only by the automatic check every 5 minutes"+t+".",r,r,r,r,r,r,A.o(r,r,w?C.bS:C.bT,r,r,r,r,r,r,r,r,12.5,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),r,r,r),B.ad],x.p)
for(w=q.length,s=0;s<q.length;q.length===w||(0,A.H)(q),++s)v.push(D.hEz(d,q[s],!0,r))
return A.cj(v,g,r,B.ao9,r,r,B.ah,!1)},
b2M(d,e){var w=null
this.c.L(x.q).f.T(A.b6(w,w,w,e,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
C(d){var w,v=this,u=null,t=A.Q(d).ax.a===B.da,s=new D.Rv(t),r=t?C.rQ:C.rP,q=t?C.rQ:C.rP
q=A.a([q,t?C.Of:C.O7],x.O)
w=v.ceD(s)
if(v.f)t=B.kK
else{if(v.d==null){t=v.ay
t=A.a([v.agy(s,t==null?"Nothing to show yet.":t,B.b2)],x.p)}else t=v.bHb(0,s)
t=A.PX(A.cj(t,u,u,C.aoo,u,u,B.ah,!1),u,new D.eBe(v))}return A.cd(u,r,A.r(u,A.bo(!0,A.x(A.a([w,A.E(t,1)],x.p),B.m,u,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),B.f,u,u,new A.q(u,u,u,u,u,new A.ab(B.aY,B.b0,B.x,q,u,u),B.o),u,u,u,u,u,u,u,u),u,!1,!1,u,u)},
ceD(d){var w,v,u,t,s,r=this,q=null,p=r.d,o=D.dB(p==null?q:J.t(p,"state")),n=J.z(o.h(0,"brakePaused"),!0),m=J.z(o.h(0,"enabled"),!0)&&!n
p=r.b2K(d,B.eS,new D.eB9(r))
w=d.a
v=x.p
u=A.a([A.c("Signal Grid",q,1,B.a2,q,q,q,A.o(q,q,w?C.ck:B.c,q,q,q,q,q,q,q,q,17,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],v)
if(r.d==null)u.push(A.c("Trading agent",q,1,B.a2,q,q,q,A.o(q,q,w?C.bS:C.bT,q,q,q,q,q,q,q,q,11.5,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
else{if(n)t=C.d1
else if(m)t=C.cC
else t=w?C.bS:C.bT
t=A.W(B.oF,t,q,q,q,7)
if(n)s="Paused"
else s=m?"Running":"Stopped"
if(n)w=C.d1
else if(m)w=C.cC
else w=w?C.bS:C.bT
u.push(A.B(A.a([t,B.dr,new A.cZ(1,B.c8,A.c(s,q,1,B.a2,q,q,q,A.o(q,q,w,q,q,q,q,q,q,q,q,11.5,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),q)],v),B.m,q,B.e,B.O,0,q,q))}p=A.a([p,B.ar,A.E(A.B(A.a([new A.cZ(1,B.c8,A.x(u,B.B,q,B.e,B.j,0,B.p),q)],v),B.m,q,B.e,B.j,0,q,q),1)],v)
if(r.d!=null)B.d.u(p,A.a([B.aa,r.baL(d,"options","Options",B.hy,B.ax),B.aa,r.baL(d,"scalper","Scalper",B.r5,B.av)],v))
p.push(B.aa)
p.push(r.b2K(d,B.nS,r.r?q:new D.eBa(r)))
return new A.C(B.hj,A.B(p,B.m,q,B.e,B.j,0,q,q),q)},
bHb(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="asset",c2="liveError",c3=b9.d
c3.toString
w=J.a2(c3)
v=D.dB(w.h(c3,"state"))
u=D.dB(w.h(c3,"config"))
t=D.dB(v.h(0,"snapshot"))
s=x.f
r=s.b(v.h(0,"shadow"))?D.dB(v.h(0,"shadow")):c0
q=D.fwl(t)
p=A.U(q).k("X<1>")
o=A.A(new A.X(q,new D.eAj(r),p),p.k("L.E"))
n=o.length===0?q:o
m=b9.Q!=null&&B.d.aS(n,new D.eAk(b9))?b9.Q:c0
if(m==null){p=r==null?c0:r.h(0,"symbol")
if(p==null)p=t.h(0,c1)
l=p==null?c0:J.m(p)}else l=m
k=B.d.dt(n,new D.eAl(l),new D.eAm(q,l,n,t))
p=r==null
j=p?c0:B.d.dt(q,new D.eAn(r),new D.eAo(k))
p=!p
i=p&&J.z(r.h(0,"symbol"),J.t(k,c1))?r:c0
h=b9.c75(c5,c3,n,k,r)
g=D.dB(w.h(c3,"market"))
f=J.a2(k)
e=f.h(k,c1)
d=J.m(e==null?"SPY":e)
a0=B.a.q(d,"/")
a1=D.bEk(k)
a2=D.c2(f.h(k,"price"))
a3=a1.length!==0?D.c2(J.t(B.d.gH(a1),"c")):0
a4=a3===0?0:(a2-a3)/a3*100
a5=a4>=0
if(a0)a6=!0
else{e=f.h(k,"open")
if(e==null)e=g.h(0,"stockOpen")
a6=e==null?g.h(0,"open"):e}if(a0)a7="Crypto \xb7 the agent trades it on Saturday and Sunday only"
else{e=J.kT(a6)
if(e.B(a6,!0))a7="Stock market open \xb7 the agent trades it on weekdays \xb7 closes 4:00 PM ET"
else{e=e.B(a6,!1)?"Stock market closed"+b9.cKw(g.h(0,"nextOpen")):""
a7=e}}a8=D.fw0(d)
e=c5.a
a9=e?B.c.j(0.92):C.hZ
b0=A.p(22)
b1=A.M(e?B.c:C.mV,B.r,1)
b2=A.a([new A.ad(0,B.I,c5.gIq(),B.cH,12)],x.V)
b3=D.bCX(d,30)
b4=a0?d:d+"/USD"
b4=A.c(b4,c0,c0,c0,c0,c0,c0,A.o(c0,c0,e?C.ck:B.c,c0,c0,c0,c0,c0,c0,c0,c0,17,c0,c0,B.F,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0)
f=f.h(k,"name")
f=J.m(f==null?a8.a:f)
b5=x.p
f=A.B(A.a([b3,B.ar,b4,B.b9,new A.cZ(1,B.c8,A.c(f,c0,c0,B.a2,c0,c0,c0,A.o(c0,c0,e?C.bS:C.bT,c0,c0,c0,c0,c0,c0,c0,c0,13,c0,c0,c0,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0)],b5),B.m,c0,B.e,B.j,0,c0,c0)
b3=a2===0?"\u2014":D.ea(a2,!1,!1)
b3=A.a([A.E(new A.dy(B.du,B.a5,B.f,A.c(b3,c0,c0,c0,c0,c0,c0,A.o(c0,c0,e?C.ck:B.c,c0,c0,c0,c0,c0,c0,c0,F.Ai,34,c0,c0,B.Q,c0,c0,!0,c0,-1,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0),1)],b5)
if(a1.length>1){b4=(a5?C.cC:C.d1).j(0.14)
b6=A.p(10)
b7=a5?L.a41:B.Ia
b7=A.W(b7,a5?C.cC:C.d1,c0,c0,c0,20)
b8=B.h.a7(Math.abs(a4),2)
b3.push(A.r(c0,A.B(A.a([b7,A.c(b8+"%",c0,c0,c0,c0,c0,c0,A.o(c0,c0,a5?C.cC:C.d1,c0,c0,c0,c0,c0,c0,c0,c0,13,c0,c0,B.F,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0)],b5),B.m,c0,B.e,B.O,0,c0,c0),B.f,c0,c0,new A.q(b4,c0,c0,b6,c0,c0,B.o),c0,c0,c0,c0,B.hi,c0,c0,c0))}f=A.a([f,B.P,A.B(b3,B.m,c0,B.e,B.j,0,c0,c0)],b5)
if(a7.length!==0){if(J.z(a6,!0))b3=C.cC
else b3=e?C.bS:C.bT
b3=A.W(B.oF,b3,c0,c0,c0,7)
b4=a1.length>1?"  \xb7  change over 4H":""
B.d.u(f,A.a([B.at,A.B(A.a([b3,B.b9,new A.cZ(1,B.c8,A.c(a7+b4,c0,c0,B.a2,c0,c0,c0,A.o(c0,c0,e?C.bS:C.bT,c0,c0,c0,c0,c0,c0,c0,c0,12,c0,c0,c0,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0)],b5),B.m,c0,B.e,B.j,0,c0,c0)],b5))}h=A.a([h,A.r(c0,A.x(f,B.B,c0,B.e,B.j,0,B.p),B.f,c0,c0,new A.q(a9,c0,b1,b0,b2,c0,B.o),c0,c0,c0,B.ed,B.fp,c0,c0,c0)],b5)
f=u.h(0,"problem")
if(J.m(f==null?"":f).length!==0)h.push(b9.agy(c5,J.m(u.h(0,"problem")),E.hM))
f=w.h(c3,c2)
if(J.m(f==null?"":f).length!==0)h.push(b9.agy(c5,J.m(w.h(c3,c2)),C.d1))
if(J.z(v.h(0,"brakePaused"),!0)){f=D.dB(w.h(c3,"ticket")).h(0,"totalBrakeUsd")
f=B.h.a7(D.c2(f==null?200:f),0)
a9=v.h(0,"brakeReason")
h.push(b9.agy(c5,"Paused by the $"+f+" brake. "+A.v(a9==null?"":a9)+y.g,C.d1))}h.push(b9.bKa(c5,k,i))
h.push(b9.bGO(c5,c3,v,t))
if(s.b(w.h(c3,"pace")))h.push(b9.aB_(c5,c3))
if(p){j.toString
h.push(b9.cpP(c5,r,j,D.dB(w.h(c3,"ticket")),D.dB(t.h(0,"held"))))}h.push(b9.aAl(c5,v))
h.push(b9.bGD(c5,v,c3))
h.push(b9.cHt(c5,c3))
h.push(b9.bDW(c5))
h.push(b9.cw7(c5,c3))
c3=e?B.c.j(0.92):C.hZ
w=A.p(16)
s=A.M(e?B.c:C.mV,B.r,1)
p=A.W(B.k3,C.cC,c0,c0,c0,18)
f=J.z(u.h(0,"ordersSwitchOn"),!0)?"on":"off"
h.push(A.r(c0,A.B(A.a([p,B.aa,A.E(A.c("No order is ever sent to Alpaca. Order switch: "+f+".",c0,c0,c0,c0,c0,c0,A.o(c0,c0,e?C.bS:C.bT,c0,c0,c0,c0,c0,c0,c0,c0,11.5,c0,c0,c0,c0,1.3,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),1)],b5),B.m,c0,B.e,B.j,0,c0,c0),B.f,c0,c0,new A.q(c3,c0,s,w,c0,c0,B.o),c0,c0,c0,T.a1D,B.ek,c0,c0,c0))
return h},
cGo(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=D.dB(J.t(a0,"market")),f=x.g,e=f.a(g.h(0,"activeMarkets"))
if(e==null)e=B.bK
w=x.N
e=J.b9(e,new D.eB5(),w)
v=A.A(e,e.$ti.k("ak.E"))
f=f.a(g.h(0,"todaysList"))
if(f==null)f=B.bK
w=J.b9(f,new D.eB6(),w)
u=A.A(w,w.$ti.k("ak.E"))
t=J.z(g.h(0,"weekend"),!0)
if(a1==null)s=h
else{f=a1.h(0,"symbol")
s=f==null?h:J.m(f)}r=s!=null&&u.length!==0&&!B.d.q(u,s)
q=new A.X(v,new D.eB7(),A.U(v).k("X<1>")).gI(0)
f=v.length
if(f!==0){f=f-q>0
e=""+q
p=f?"TRADING NOW: 10 STOCKS + "+e+" CRYPTO":"TRADING NOW: ALL "+e+" CRYPTO"
if(f)f=", plus the 10 stocks while the stock market is open"
else f=t?" (stocks trade on weekdays)":" (the stocks trade 9:30 AM to 4:00 PM ET)"
o="The 15 liquid crypto majors, around the clock"+f+". All of them are checked at the same time, every 5 minutes, and the agent buys the valid entry with the strongest 1-hour move. One trade at a time, at most 20 trades today (a maximum, never a target)."}else{f=A.U(u).k("X<1>")
o="Crypto trades around the clock and the 10 stocks ("+A.q_(new A.X(u,new D.eB8(),f),10,f.k("L.E")).aJ(0,", ")+") while the stock market is open. The market list is loading."
p="NO MARKET TRADED RIGHT NOW"}f=(v.length===0?h:B.d.gH(v))==null
n=f?E.hM:C.cC
e=d.a
w=e?B.c.j(0.92):C.hZ
m=A.p(22)
l=A.M(n.j(0.55),B.r,1)
k=A.W(!f?B.IE:B.x6,n,h,h,h,26)
j=A.c(p,h,h,h,h,h,h,A.o(h,h,n,h,h,h,h,h,h,h,h,13.5,h,h,B.u,h,h,!0,h,0.3,h,h,h,h,h,h),h,h,h)
f=A.c(o,h,h,h,h,h,h,A.o(h,h,e?C.ck:B.c,h,h,h,h,h,h,h,h,12,h,h,h,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)
i=x.p
f=A.a([j,B.cU,f,B.cU,A.c("Buys only when the fast line crosses up AND the big trend is rising (slow line higher than 1 hour ago, price above it) AND the market moved +0.4% or more in the last hour.",h,h,h,h,h,h,A.o(h,h,e?C.bS:C.bT,h,h,h,h,h,h,h,h,11,h,h,h,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)],i)
if(r)B.d.u(f,A.a([B.at,A.c("Still holding the "+s+" trade from before: the agent keeps checking its exits every 5 minutes.",h,h,h,h,h,h,C.fMT,h,h,h)],i))
return A.r(h,A.B(A.a([k,B.ar,A.E(A.x(f,B.B,h,B.e,B.j,0,B.p),1)],i),B.B,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(w,h,l,m,h,h,B.o),h,h,h,h,B.bR,h,h,h)},
cBn(d,e,f){var w=null,v=this.c
v.toString
A.cp(w,w,!0,w,new D.eB1(this,d,e,f),v,w,!0,!0,x.H)},
baL(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=x.N,m=A.S(n,x.P),l=this.d
l=x.g.a(D.dB(l==null?o:J.t(l,"fast")).h(0,"systems"))
if(l==null)l=B.bK
l=J.cJ(l,x.f)
w=J.aJ(l.a)
l=l.$ti
v=new A.jw(w,l.k("jw<1>"))
u=x.z
l=l.c
while(v.A()){t=l.a(w.gN(w))
s=A.v(J.t(t,"id"))
t=A.a4(t,n,u)
m.n(0,s,t)}r=m.h(0,e)
if(r==null)r=B.cz
q=J.z(r.h(0,"enabled"),!0)
p=r.h(0,"holding")!=null
if(p)n=" \xb7 holding "+A.v(r.h(0,"holding"))
else n=q?" \xb7 running":" \xb7 stopped"
m=A.p(11)
l=A.p(11)
l=A.a([A.r(o,A.W(g,B.c,o,o,o,20),B.f,o,o,new A.q(h,o,o,l,o,o,B.o),o,34,o,o,o,o,o,34)],x.p)
if(q||p){w=p?C.wz:C.cC
l.push(A.ao(o,A.r(o,o,B.f,o,o,new A.q(w,o,A.M(d.a?C.rQ:C.rP,B.r,2),o,o,o,B.a6),o,11,o,o,o,o,o,11),o,o,o,-2,-2,o))}return A.fG(A.dw(o,!0,o,A.aM(!1,m,!0,new A.a6(34,34,new A.an(B.a0,o,B.ac,B.f,l,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new D.eB4(this,e),o,o,o,o,o,o,o),!1,o,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,f,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.c9,o),o,f+n,o,o,o)},
cHN(d){var w,v,u,t,s,r,q,p,o=null,n=J.a2(d)
if(J.z(n.h(d,"open"),!0)){w=D.dB(n.h(d,"chart")).h(0,"trend")
n=w==null?n.h(d,"trend"):w
v=J.m(n==null?"unknown":n)}else v="waiting"
switch(v){case"up":n=C.fhv
break
case"down":n=C.fi5
break
default:n=C.fkH
break}u=n.a
t=o
s=o
r=n.b
q=n.c
s=q
t=r
p=u
n=p.j(0.15)
w=A.p(6)
return A.dw(o,o,o,A.r(o,A.B(A.a([A.W(t,p,o,o,o,12),B.tY,A.c(s,o,o,o,o,o,o,A.o(o,o,p,o,o,o,o,o,o,o,o,9,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],x.p),B.m,o,B.e,B.O,0,o,o),B.f,o,o,new A.q(n,o,o,w,o,o,B.o),o,o,o,o,X.aph,o,o,o),!1,o,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,"trend "+A.v(s),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.c9,o)},
c75(d,e,f,g,h){var w,v,u,t,s,r,q=this,p=null
if(f.length<2)return B.bL
w=new A.X(f,new D.eAA(),A.U(f).k("X<1>")).gI(0)
v=d.a
u=A.c("Today's watchlist",p,p,p,p,p,p,A.o(p,p,v?C.ck:B.c,p,p,p,p,p,p,p,p,14,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
t=w===0
s=t?"NONE TRADED NOW":""+w+" WATCHED NOW"
s=q.aAn(s,t?E.hM:C.cC)
r=A.hbk(!1,p,!0,new A.C(B.ex,A.W(B.ll,t?E.hM:C.cC,p,p,p,19),p),!1,p,!0,!1,p,p,p,B.a6,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.eAB(q,d,e,h),p,p,p,p,20,p,p,p)
t=x.p
return new A.C(B.f7,A.x(A.a([new A.C(C.apf,A.B(A.a([u,B.aa,s,B.dr,r,B.b7,A.c("tap one",p,p,p,p,p,p,A.o(p,p,v?C.bS:C.bT,p,p,p,p,p,p,p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],t),B.m,p,B.e,B.j,0,p,p),p),new A.a6(p,66,A.i5(B.f,q.cpq(B.d.bp(f,new D.eAC(g))),new D.eAD(q,f,g,h,d),f.length,p,p,B.aK,new D.eAE(),!1),p),B.at],t),B.B,p,B.e,B.j,0,B.p),p)},
bKa(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.bEk(e),k=l.length
if(k<2)return n.a0Q(d,new A.a6(m,120,A.at(A.c(y.b,m,m,m,m,m,m,A.o(m,m,d.a?C.bS:C.bT,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,m),m))
w=B.d.fB(l,Math.max(0,k-n.z))
k=x.p
v=A.a([],k)
for(u=0;u<3;++u){t=C.cnE[u]
if(t<=12)s="1H"
else s=t<=24?"2H":"4H"
B.d.u(v,A.a([n.cy9(d,s,n.z===t,new D.eAr(n,t)),B.b9],k))}v.push(B.b7)
v.push(n.cHO(e))
v.push(B.b9)
v.push(n.b8c(d,"Trend lines",n.ax,new D.eAs(n),B.xk))
v=A.B(v,B.m,m,B.e,B.j,0,m,m)
s=n.ax
r=J.a2(e)
q=D.c2(r.h(e,"price"))
p=n.d
p=p==null?m:J.t(p,"trades")
x.g.a(p)
if(p==null)p=B.bK
p=J.cJ(p,x.f)
p=A.ct(p,new D.eAt(),p.$ti.k("L.E"),x.P)
p=A.A(p,A.a1(p).k("L.E"))
o=r.h(e,"asset")
v=A.a([v,B.Y,new D.a_G(w,d,m,s,q,D.hFC(p,A.v(o==null?r.h(e,"symbol"):o),C.wz,f),m)],k)
if(n.ax)B.d.u(v,A.a([B.P,A.bY(B.hr,A.a([n.ay7(d,B.bG,"Fast line (45 min)"),n.ay7(d,B.b2,"Slow line (1 h 45 min)"),n.ay7(d,C.wz,"Trade in")],k),B.bp,m,4,14)],k))
return n.aAk(d,A.x(v,B.m,m,B.e,B.j,0,B.p),B.Hz)},
cHO(d){var w,v,u,t,s,r,q=null,p=D.dB(J.t(d,"chart")).h(0,"trend")
switch(J.m(p==null?"unknown":p)){case"up":p=C.fjs
break
case"down":p=C.fjz
break
case"flat":p=C.fhY
break
default:p=C.fiR
break}w=p.a
v=q
u=q
t=p.b
s=p.c
u=s
v=t
r=w
p=A.p(10)
return A.fG(A.dw(q,q,q,A.r(q,A.W(v,B.c,q,q,q,20),B.f,q,q,new A.q(r,q,q,p,q,q,B.o),q,32,q,q,q,q,q,32),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.c9,q),q,u,q,B.hnd,q)},
bGO(a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="equity",d=J.a2(b0),a0=D.dB(d.h(b0,"today")),a1=D.dB(d.h(b0,"record")),a2=D.dB(d.h(b0,"ticket")),a3=a1.h(0,"pnlSum")!=null?D.c2(a1.h(0,"pnlSum")):D.c2(b1.h(0,"totalPnl")),a4=D.c2(a0.h(0,"day_pnl")),a5=x.f,a6=a5.b(b1.h(0,"shadow"))?D.dB(b1.h(0,"shadow")):f,a7=a6!=null,a8=0
if(a7){w=D.dB(b2.h(0,"held"))
if(w.h(0,"pnl")!=null)a8=D.c2(w.h(0,"pnl"))
else if(!a5.b(a6.h(0,"option"))){v=D.c2(J.t(B.d.dt(D.fwl(b2),new D.eAf(a6),new D.eAg()),"price"))
if(v>0){a5=D.c2(a6.h(0,"qty"))
u=a6.h(0,"mult")==null?1:D.c2(a6.h(0,"mult"))
a8=a5*u*(v-D.c2(a6.h(0,"entryPrice")))}}}t=D.dB(a1.h(0,"newRules"))
s=t.h(0,"winRatePct")
r=D.c2(b2.h(0,e))
q=D.dB(d.h(b0,"fast"))
p=D.c2(q.h(0,"closed"))+D.c2(q.h(0,"open"))
o=a3+a8+p
d=A.p(26)
a5=A.a([new A.ad(0,B.I,B.ic.j(0.3),B.f5,24)],x.V)
u=x.p
n=A.B(A.a([C.b_9],u),B.m,f,B.e,B.j,0,f,f)
n=A.a([n,B.at,new A.dy(B.du,B.a5,B.f,A.c(b2.h(0,e)==null?"\u2014":D.ea(r+a3+a8+p,!0,!1),f,f,f,f,f,f,C.fKF,f,f,f),f)],u)
if(b2.h(0,e)!=null){m=o>=0?L.a41:B.Ia
l=o>0
if(l)k=C.cC
else k=o<0?C.d1:B.ae
k=A.W(m,k,f,f,f,f)
m=D.ea(o,!0,!0)
if(p!==0)a7=" (all systems)"
else a7=a7?" (incl. the open one)":""
if(l)l=C.cC
else l=o<0?C.d1:B.ae
n.push(A.B(A.a([k,A.c(m+" from trades"+a7,f,f,f,f,f,f,A.o(f,f,l,f,f,f,f,f,f,f,f,12.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],u),B.m,f,B.e,B.j,0,f,f))}n.push(B.bD)
n.push(A.c("Alpaca account "+D.ea(r,!0,!1)+" (unchanged, no orders are sent) \xb7 $"+B.h.a7(D.c2(a2.h(0,"amount")),0)+" a trade",f,f,f,f,f,f,O.LO,f,f,f))
n.push(B.ay)
a7=D.ea(a4,!0,!0)
if(a4>0)m=C.cC
else m=a4<0?C.d1:B.c
m=A.E(g.Bi("Today",a7,m),1)
a7=D.ea(a3,!0,!0)
if(a3>0)l=C.cC
else l=a3<0?C.d1:B.c
l=A.E(g.Bi("All time",a7,l),1)
a7=a1.h(0,"wins")
a7=A.v(a7==null?0:a7)
k=a1.h(0,"losses")
a7=A.B(A.a([m,B.aa,l,B.aa,A.E(g.Bi("Wins / losses",a7+" / "+A.v(k==null?0:k),B.c),1)],u),B.m,f,B.e,B.j,0,f,f)
m=a0.h(0,"trades")
m=A.v(m==null?0:m)
l=a2.h(0,"maxTradesToday")
m=A.E(g.Bi("Trades today",m+" of "+A.v(l==null?20:l),B.c),1)
l=a2.h(0,"dailyStopUsd")
l=A.E(g.Bi("Daily stop","-$"+B.h.a7(D.c2(l==null?50:l),0),B.c),1)
k=a2.h(0,"totalBrakeUsd")
n.push(g.aQT("RESULTS AND LIMITS",A.a([a7,B.P,A.B(A.a([m,B.aa,l,B.aa,A.E(g.Bi("Total brake","-$"+B.h.a7(D.c2(k==null?100:k),0),B.c),1)],u),B.m,f,B.e,B.j,0,f,f)],u)))
n.push(B.Y)
a7=a2.h(0,"amount")
a7=B.h.a7(D.c2(a7==null?100:a7),0)
m=J.z(a2.h(0,"kind"),"crypto")?"a coin":"a stock"
m=A.E(g.Bi("Buys","$"+a7+" of "+m,B.c),1)
a7=a2.h(0,"takeProfitUsd")
a7=A.E(g.Bi("Take profit","+$"+B.h.a7(D.c2(a7==null?50:a7),0),C.cC),1)
l=a2.h(0,"stopLossUsd")
a7=A.B(A.a([m,B.aa,a7,B.aa,A.E(g.Bi("Stop loss","-$"+B.h.a7(D.c2(l==null?50:l),0),C.d1),1)],u),B.m,f,B.e,B.j,0,f,f)
m=B.c.j(0.1)
l=A.p(14)
k=s==null
if(k)j="No $100 trades yet"
else{j=B.h.a7(D.c2(s),0)
i=t.h(0,"wins")
i=A.v(i==null?0:i)
h=t.h(0,"trades")
j=j+"%  \xb7  "+i+" won of "+A.v(h==null?0:h)}if(k)k=B.c
else k=D.c2(s)>=50?C.cC:C.d1
n.push(g.aQT("EACH TRADE",A.a([a7,B.P,A.r(f,A.B(A.a([A.E(A.x(A.a([C.h0g,B.bD,A.c(j,f,f,f,f,f,f,A.o(f,f,k,f,f,f,f,f,f,f,f,16,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],u),B.B,f,B.e,B.j,0,B.p),1),C.hgb],u),B.m,f,B.e,B.j,0,f,f),B.f,f,f,new A.q(m,f,f,l,f,f,B.o),f,f,f,f,B.ek,f,f,1/0)],u)))
return A.r(f,A.x(n,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(f,f,f,d,a5,C.avq,B.o),f,f,f,B.ed,B.f8,f,f,f)},
aB_(a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="brakeNote",a1=J.a2(a9),a2=D.dB(a1.h(a9,"pace")),a3=D.dB(a1.h(a9,"todayStats")),a4=D.dB(a1.h(a9,"market")),a5=a2.h(0,"target"),a6=B.h.M(D.c2(a5==null?20:a5)),a7=B.h.M(D.c2(a2.h(0,"trades")))
a5=x.g
w=a5.a(a2.h(0,"lines"))
if(w==null)w=B.bK
v=x.N
w=J.b9(w,new D.eAH(),v)
u=A.A(w,w.$ti.k("ak.E"))
w=a5.a(a4.h(0,"cryptoDropped"))
if(w==null)w=B.bK
w=J.b9(w,new D.eAI(),v)
t=A.A(w,w.$ti.k("ak.E"))
s=D.c2(a3.h(0,"pnl"))
w=a2.h(0,"dayNote")
r=J.m(w==null?"":w)
w=a5.a(a1.h(a9,"cooldowns"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
q=A.A(w,w.$ti.k("L.E"))
a5=a5.a(a1.h(a9,"whyFix"))
if(a5==null)a5=B.bK
a5=J.b9(a5,new D.eAJ(),v)
p=A.A(a5,a5.$ti.k("ak.E"))
a5=""+a6
w=a8.a
o=A.E(A.c("Trades today: "+a7+" of "+a5,d,d,d,d,d,d,A.o(d,d,w?C.ck:B.c,d,d,d,d,d,d,d,d,20,d,d,B.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
n=a7>=a6
a5=n?"MAX REACHED":"MAX "+a5
m=x.p
a5=A.B(A.a([o,this.aAn(a5,n?E.hM:C.cC)],m),B.m,d,B.e,B.j,0,d,d)
o=a2.h(0,"maxHold")
o=B.h.M(D.c2(o==null?120:o))
o=A.c("Max hold "+o+" min \xb7 exits checked every 5 min",d,d,d,d,d,d,A.o(d,d,w?C.bS:C.bT,d,d,d,d,d,d,d,d,12,d,d,B.F,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)
n=A.ch(new D.eAK(a8,a7,a6))
l=a2.h(0,"checkpoints")
l=A.v(l==null?"":l)
a5=A.a([a5,B.bD,o,B.P,n,B.P,A.c(l,d,d,d,d,d,d,A.o(d,d,w?C.ck:B.c,d,d,d,d,d,d,d,d,11,d,d,B.Q,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)],m)
for(o=u.length,k=0;k<u.length;u.length===o||(0,A.H)(u),++k)a5.push(new A.C(B.qT,A.c(u[k],d,d,d,d,d,d,C.aZ_,d,d,d),d))
if(r.length!==0)a5.push(new A.C(B.kT,A.c(r,d,d,d,d,d,d,C.fIO,d,d,d),d))
a5.push(B.P)
if(a3.h(0,"closed")==null||D.c2(a3.h(0,"closed"))===0)o="No closed trades today yet"
else{o=a3.h(0,"wins")
o=A.v(o==null?0:o)
n=a3.h(0,"losses")
o="Today: "+o+" won, "+A.v(n==null?0:n)+" lost ("+B.h.a7(D.c2(a3.h(0,"winRatePct")),0)+"%)"}o=A.E(A.c(o,d,d,d,d,d,d,A.o(d,d,w?C.ck:B.c,d,d,d,d,d,d,d,d,12.5,d,d,B.F,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
n=D.ea(s,!0,!0)
if(s>0)l=C.cC
else if(s<0)l=C.d1
else l=w?C.ck:B.c
a5.push(A.B(A.a([o,A.c(n,d,d,d,d,d,d,A.o(d,d,l,d,d,d,d,d,d,d,d,14,d,d,B.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)],m),B.m,d,B.e,B.j,0,d,d))
a5.push(B.ak)
l=a4.h(0,"cryptoCount")
o=A.v(l==null?"?":l)
n=J.z(a4.h(0,"cryptoFromAlpaca"),!1)?" (Alpaca's list could not be read, using the main ones for now)":" (the liquid majors only, thin coins are never traded)"
l=J.z(a4.h(0,"weekend"),!0)?"":" plus the 10 stocks in market hours"
a5.push(A.c("Watching "+o+" crypto pairs around the clock"+n+l+".",d,d,d,d,d,d,A.o(d,d,w?C.bS:C.bT,d,d,d,d,d,d,d,d,11.5,d,d,d,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d))
if(t.length!==0)a5.push(A.c("Dropped today (no longer tradable on Alpaca): "+B.d.aJ(t,", "),d,d,d,d,d,d,C.fQo,d,d,d))
a5.push(B.ak)
o=q.length===0?"Cooldown: no market is resting right now.":"Cooldown (closed flat, not traded again for 2 hours): "+new A.O(q,new D.eAL(new D.eAG()),A.U(q).k("O<1,n>")).aJ(0,", ")
if(q.length===0)n=w?C.bS:C.bT
else n=E.hM
a5.push(A.c(o,d,d,d,d,d,d,A.o(d,d,n,d,d,d,d,d,d,d,d,11.5,d,d,B.Q,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d))
if(p.length!==0){o=w?C.qH:C.qI
n=A.p(12)
l=A.a([],m)
for(v=A.aof(p,0,v),j=J.aJ(v.a),v=v.b,i=new A.Ff(j,v);i.A();){h=i.c
h=h>=0?new A.y(v+h,j.gN(j)):A.bf(A.fa())
g=h.a===0
f=g?0:3
if(g)e=w?C.ck:B.c
else e=w?C.bS:C.bT
g=g?B.F:B.cE
l.push(new A.C(new A.R(0,f,0,0),A.c(h.b,d,d,d,d,d,d,new A.I(!0,e,d,d,d,d,11.5,g,d,d,d,d,1.3,d,d,d,d,d,d,d,d,d,d,d,d,d),d,d,d),d))}B.d.u(a5,A.a([B.P,A.r(d,A.x(l,B.B,d,B.e,B.j,0,B.p),B.f,d,d,new A.q(o,d,d,n,d,d,B.o),d,d,d,d,B.bX,d,d,1/0)],m))}if(a1.h(a9,a0)!=null){a1=A.v(a1.h(a9,a0))
B.d.u(a5,A.a([B.ak,A.c(a1,d,d,d,d,d,d,A.o(d,d,w?C.bS:C.bT,d,d,d,d,d,d,d,d,11,d,d,d,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)],m))}return this.a0Q(a8,A.x(a5,B.B,d,B.e,B.j,0,B.p))},
aQT(d,e){var w=null,v=B.w.j(0.14),u=A.p(18),t=A.M(B.c.j(0.16),B.r,1),s=A.a([new A.C(B.ap7,A.c(d,w,w,w,w,w,w,C.fLG,w,w,w),w)],x.p)
B.d.u(s,e)
return A.r(w,A.x(s,B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,w,B.bX,w,w,1/0)},
Bi(d,e,f){var w=null,v=B.c.j(0.1),u=A.p(14)
return A.r(w,A.x(A.a([A.c(d,w,1,B.a2,w,w,w,B.M0,w,w,w),B.bD,new A.dy(B.du,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.o(w,w,f,w,w,w,w,w,w,w,w,15,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,C.bGn,w,w,w)},
cpP(a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2="price",a3=D.c2(b0.h(0,"entryPrice")),a4=D.c2(b0.h(0,"qty")),a5=b0.h(0,"mult")==null?1:D.c2(b0.h(0,"mult")),a6=x.f.b(b0.h(0,"option"))?D.dB(b0.h(0,"option")):a1,a7=J.a2(b1),a8=J.z(b0.h(0,"symbol"),a7.h(b1,"asset"))
if(b3.h(0,a2)!=null)w=D.c2(b3.h(0,a2))
else w=a6==null&&a8?D.c2(a7.h(b1,a2)):a3
a7=a4*a5
v=a7*a3
u=a7*w
t=u-v
s=a3===0?0:(w-a3)/a3*100
r=t>=0
q=b2.h(0,"takeProfitUsd")
p=D.c2(q==null?50:q)
q=b2.h(0,"stopLossUsd")
o=D.c2(q==null?50:q)
n=B.h.D((t+o)/(p+o),0,1)
m=a7===0?0:1/a7
l=a3-o*m
a7=a9.a
q=x.p
k=A.B(A.a([A.c("Your position",a1,a1,a1,a1,a1,a1,A.o(a1,a1,a7?C.ck:B.c,a1,a1,a1,a1,a1,a1,a1,a1,16,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),B.b7,a0.aAn("OPEN",C.cC)],q),B.m,a1,B.e,B.j,0,a1,a1)
j=D.ea(t,!0,!0)
j=A.c(j,a1,a1,a1,a1,a1,a1,A.o(a1,a1,r?C.cC:C.d1,a1,a1,a1,a1,a1,a1,a1,a1,34,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
i=s>=0?"+":""
h=B.h.a7(s,2)
j=A.B(A.a([j,B.aa,new A.C(B.f7,A.c(i+h+"%",a1,a1,a1,a1,a1,a1,A.o(a1,a1,r?C.cC:C.d1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),a1)],q),B.dA,a1,B.e,B.j,0,a1,a1)
i=r?"You would be winning right now":"You would be losing right now"
k=A.a([k,B.ad,j,A.c(i,a1,a1,a1,a1,a1,a1,A.o(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,12.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),B.ay],q)
j=a6!=null
if(j){i=a7?C.qH:C.qI
h=A.p(16)
g=A.c("1 SPY call option",a1,a1,a1,a1,a1,a1,A.o(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
f=D.ea(D.c2(a6.h(0,"strike")),!0,!1)
e=D.aQl(a6.h(0,"expiry"))
f=A.c("Strike "+f+" \xb7 expires "+e,a1,a1,a1,a1,a1,a1,A.o(a1,a1,a7?C.ck:B.c,a1,a1,a1,a1,a1,a1,a1,a1,15,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
e=D.ea(a3,!0,!1)
d=D.ea(v,!0,!1)
B.d.u(k,A.a([A.r(a1,A.x(A.a([g,B.bD,f,B.bD,A.c("Premium paid "+e+" a share x 100 = "+d,a1,a1,a1,a1,a1,a1,A.o(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)],q),B.B,a1,B.e,B.j,0,B.p),B.f,a1,a1,new A.q(i,a1,a1,h,a1,a1,B.o),a1,a1,a1,a1,B.bg,a1,a1,1/0),B.P],q))}i=A.E(a0.aAo(a9,"You put in",D.ea(v,!0,!1)),1)
h=D.ea(u,!0,!1)
k.push(A.B(A.a([i,B.aa,A.E(a0.aAp(a9,"Worth now",h,r?C.cC:C.d1),1)],q),B.m,a1,B.e,B.j,0,a1,a1))
k.push(B.P)
i=j?"Premium paid":"Bought at"
i=A.E(a0.aAo(a9,i,D.ea(a3,!0,!1)),1)
if(j){j=J.z(b3.h(0,"priced"),!1)?"no price yet":D.ea(w,!0,!1)
j=a0.aAp(a9,"Premium now",j,r?C.cC:C.d1)}else j=a0.aAo(a9,"Amount",B.h.a7(a4,a4<0.01?6:4)+" "+A.v(b0.h(0,"symbol")))
k.push(A.B(A.a([i,B.aa,A.E(j,1)],q),B.m,a1,B.e,B.j,0,a1,a1))
k.push(B.aO)
k.push(A.ch(new D.eAO(a9,n)))
k.push(B.ak)
j=D.ea(o,!0,!1)
k.push(A.B(A.a([A.E(A.c("Stop loss\n-"+j+" \xb7 at "+D.ea(l<0?0:l,!0,!1),a1,a1,a1,a1,a1,a1,C.fQw,a1,a1,a1),1),A.E(A.c("Take profit\n+"+D.ea(p,!0,!1)+" \xb7 at "+D.ea(a3+p*m,!0,!1),a1,a1,a1,a1,a1,a1,C.fP8,B.dJ,a1,a1),1)],q),B.m,a1,B.e,B.j,0,a1,a1))
k.push(B.ak)
q=D.hgz(b0.h(0,"entryAt"))
k.push(A.c("Bought "+q,a1,a1,a1,a1,a1,a1,A.o(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1))
return a0.a0Q(a9,A.x(k,B.B,a1,B.e,B.j,0,B.p))},
aAl(d,e){var w,v,u,t=this,s=null,r=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),q=r?C.d1:C.cC
q=A.br(q,s,s,s,s,s,s,s,new A.bc(A.p(999),B.a1),s,s,s)
w=t.r?s:new D.eAu(t,r)
v=A.W(r?B.vf:B.fP,s,s,s,s,s)
q=A.E(new A.a6(s,52,A.dp(v,s,A.c(r?"Stop agent":"Start agent",s,s,s,s,s,s,B.nd,s,s,s),w,q),s),3)
w=d.a
v=w?C.ck:B.c
u=w?C.oq:C.ol
w=w?B.c.j(0.92):C.hZ
u=A.dq(s,s,w,s,s,s,s,s,s,v,s,s,s,s,new A.bc(A.p(999),B.a1),new A.az(u,1.5,B.r,-1),s,s,s,s)
w=t.r
v=w?s:t.gcxa()
return new A.C(B.ed,A.B(A.a([q,B.ar,A.E(new A.a6(s,52,A.eh(w?B.Ln:C.c5r,s,C.hig,v,u),s),2)],x.p),B.m,s,B.e,B.j,0,s,s),s)},
bGD(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="every 5 min",h=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),g=e.h(0,"lastTickAt"),f=A.bm(A.v(g==null?"":g))
if(h)w=C.cC
else w=d.a?C.bS:C.bT
g=x.f
v=g.b(e.h(0,"shadow"))?D.dB(e.h(0,"shadow")):j
u=x.g.a(J.t(a0,"trades"))
g=J.cJ(u==null?B.bK:u,g)
t=A.A(g,g.$ti.k("L.E"))
s=t.length===0?j:D.dB(B.d.gH(t))
g=v!=null
r=g?"Current trade from":"Last trade from"
if(g)q=A.v(v.h(0,"symbol"))
else if(s==null)q="no trade yet"
else{g=A.v(s.h(0,"asset"))
u=J.z(s.h(0,"decision"),"would buy")?"bought":"sold "+D.ea(D.c2(D.dB(s.h(0,"details")).h(0,"pnl")),!0,!0)
u=g+" ("+u+")"
q=u}g=new D.eAe(d)
u=d.a
p=u?B.c.j(0.92):C.hZ
o=A.p(20)
n=A.M(w.j(0.35),B.r,1)
m=w.j(0.15)
l=A.p(9)
l=A.r(j,A.W(P.Qt,w,j,j,j,17),B.f,j,j,new A.q(m,j,j,l,j,j,B.o),j,28,j,j,j,j,j,28)
m=h?"Trades are automatic":"Agent is stopped"
m=A.E(A.c(m,j,j,j,j,j,j,A.o(j,j,u?C.ck:B.c,j,j,j,j,j,j,j,j,13.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),1)
k=x.p
m=A.a([A.B(A.a([l,B.aa,m,A.c("Check now only looks",j,j,j,j,j,j,A.o(j,j,u?C.bS:C.bT,j,j,j,j,j,j,j,j,10.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],k),B.m,j,B.e,B.j,0,j,j),B.Y],k)
if(h)B.d.u(m,A.a([A.B(A.a([g.$2("Last check",f==null?"not yet":D.LH(D.Su(f))+" ET"),B.b9,g.$2("Next buy check",D.hDu())],k),B.m,j,B.e,B.j,0,j,j),B.ak,A.B(A.a([g.$2("Checks every market",i),B.b9,g.$2("Open trade exits",i)],k),B.m,j,B.e,B.j,0,j,j),B.ak],k))
else B.d.u(m,A.a([A.c("It makes no trades. Press Start and it checks every market on the day's list every 5 minutes by itself.",j,j,j,j,j,j,A.o(j,j,u?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j),B.P],k))
m.push(A.B(A.a([g.$2(r,q)],k),B.m,j,B.e,B.j,0,j,j))
return A.r(j,A.x(m,B.B,j,B.e,B.j,0,B.p),B.f,j,j,new A.q(p,j,n,o,j,j,B.o),j,j,j,B.ed,B.bg,j,j,j)},
cHt(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2="entryPrice",b3="exitPrice",b4="exitKind",b5="outValue",b6="todayStats",b7=J.a2(c0),b8=x.g.a(b7.h(c0,"trades"))
if(b8==null)b8=B.bK
w=x.f
b8=J.cJ(b8,w)
b8=A.ct(b8,new D.eBc(),b8.$ti.k("L.E"),x.P)
v=A.A(b8,A.a1(b8).k("L.E"))
b8=b9.a
u=x.p
t=A.a([A.c("Trades",b1,b1,b1,b1,b1,b1,A.o(b1,b1,b8?C.ck:B.c,b1,b1,b1,b1,b1,b1,b1,b1,16,b1,b1,B.F,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1),B.P],u)
if(v.length===0){s=A.W(B.hl,b8?C.bS:C.bT,b1,b1,b1,b1)
t.push(new A.C(B.cB,A.B(A.a([s,B.ar,A.E(A.c("No trades yet. Each buy shows what was bought (for a SPY option: strike, expiry and premium) and what was put in; each sell shows the entry and exit price and the win or loss in dollars.",b1,b1,b1,b1,b1,b1,A.o(b1,b1,b8?C.bS:C.bT,b1,b1,b1,b1,b1,b1,b1,b1,12.5,b1,b1,b1,b1,1.3,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1),1)],u),B.m,b1,B.e,B.j,0,b1,b1),b1))}s=J.aJ(b0.y?v:A.cF(v,0,A.ds(4,"count",x.S),A.U(v).c))
r=x.N
q=x.z
while(s.A()){p=s.gN(s)
o=J.a2(p)
n=J.z(o.h(p,"decision"),"would buy")
m=o.h(p,"details")
l=w.b(m)?A.a4(m,r,q):A.S(r,q)
if(w.b(l.h(0,"option"))){m=l.h(0,"option")
k=w.b(m)?A.a4(m,r,q):A.S(r,q)}else k=b1
m=k!=null
if(m){j=k.h(0,"strike")
if(!(typeof j=="number")){j=A.cK(A.v(j==null?"":j))
if(j==null)j=0}i="SPY "+D.ea(j,!0,!1)+" call"}else{j=o.h(p,"asset")
i=J.m(j==null?"":j)}if(l.h(0,"amount")==null)h=50
else{j=l.h(0,"amount")
if(typeof j=="number")h=j
else{j=A.cK(A.v(j==null?"":j))
if(j==null)j=0
h=j}}g=l.h(0,"qty")
if(!(typeof g=="number")){j=A.cK(A.v(g==null?"":g))
g=j==null?0:j}f=l.h(0,"pnl")
if(!(typeof f=="number")){j=A.cK(A.v(f==null?"":f))
f=j==null?0:j}e=l.h(0,b2)!=null
d=l.h(0,b2)
if(!(typeof d=="number")){j=A.cK(A.v(d==null?"":d))
d=j==null?0:j}if(l.h(0,b3)==null){j=o.h(p,"price")
if(typeof j=="number")a0=j
else{j=A.cK(A.v(j==null?"":j))
if(j==null)j=0
a0=j}}else{j=l.h(0,b3)
if(typeof j=="number")a0=j
else{j=A.cK(A.v(j==null?"":j))
if(j==null)j=0
a0=j}}if(m)if(n)a1="expires "+D.aQl(k.h(0,"expiry"))+" \xb7 premium "+D.ea(d,!0,!1)+" x 100"
else{m=D.ea(d,!0,!1)
j=D.ea(a0,!0,!1)
a2=o.h(p,"reason")
a2=J.m(a2==null?"":a2)
a3=B.a.cd(a2,"(")
a1="premium "+m+" to "+j+" \xb7 "+B.a.i(a3>0?B.a.az(a2,0,a3):a2)}else if(n){if(g===0)m=""
else m=B.h.a7(g,g<0.01?6:4)+" at "
if(e)j=d
else{j=o.h(p,"price")
if(!(typeof j=="number")){j=A.cK(A.v(j==null?"":j))
if(j==null)j=0}}a1=m+D.ea(j,!0,!1)}else{m=e?D.ea(d,!0,!1)+" to ":"at "
j=D.ea(a0,!0,!1)
a2=o.h(p,"reason")
a2=J.m(a2==null?"":a2)
a3=B.a.cd(a2,"(")
a1=m+j+" \xb7 "+B.a.i(a3>0?B.a.az(a2,0,a3):a2)}a4=f>=0
if(n)a5=B.cl
else a5=a4?C.cC:C.d1
m=b8?C.oq:C.ol
j=a5.j(0.14)
a2=new A.aL(13,13)
j=A.r(b1,A.W(n?K.R5:I.Ix,a5,b1,b1,b1,20),B.f,b1,b1,new A.q(j,b1,b1,new A.bb(a2,a2,a2,a2),b1,b1,B.o),b1,40,b1,b1,b1,b1,b1,40)
a2=n?"Bought":"Sold"
a6=b8?C.ck:B.c
a2=A.c(a2+" "+i,b1,b1,b1,b1,b1,b1,new A.I(!0,a6,b1,b1,b1,b1,14,B.F,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)
a6=b8?C.bS:C.bT
a2=A.a([a2,B.bD,A.c(a1,b1,2,B.a2,b1,b1,b1,new A.I(!0,a6,b1,b1,b1,b1,11.5,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u)
a6=!n
if(a6&&l.h(0,b4)!=null){a7=A.v(l.h(0,b4))
a8=J.z(l.h(0,"flat"),!0)?" \xb7 flat":""
a9=a4?C.cC:C.d1
a2.push(A.c("Exit: "+a7+a8,b1,b1,b1,b1,b1,b1,new A.I(!0,a9,b1,b1,b1,b1,11,B.F,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}p=o.h(p,"et_time")
p=J.m(p==null?"":p)
o=b8?C.bS:C.bT
a2.push(A.c(p,b1,b1,b1,b1,b1,b1,new A.I(!0,o,b1,b1,b1,b1,10.5,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))
p=A.x(a2,B.B,b1,B.e,B.j,0,B.p)
if(n)o="-"+D.ea(h,!0,!1)
else{if(l.h(0,b5)==null)o=h+f
else{o=l.h(0,b5)
if(!(typeof o=="number")){o=A.cK(A.v(o==null?"":o))
if(o==null)o=0}}o="+"+D.ea(o,!0,!1)}a2=b8?C.ck:B.c
o=A.a([A.c(o,b1,b1,b1,b1,b1,b1,new A.I(!0,a2,b1,b1,b1,b1,14,B.F,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u)
if(a6){a2=D.ea(f,!0,!0)
if(l.h(0,"pct")==null)a6=""
else{a6=l.h(0,"pct")
if(!(typeof a6=="number")){a6=A.cK(A.v(a6==null?"":a6))
if(a6==null)a6=0}a6=a6>=0?"+":""
a7=l.h(0,"pct")
if(!(typeof a7=="number")){a7=A.cK(A.v(a7==null?"":a7))
if(a7==null)a7=0}a7=" ("+a6+B.h.a7(a7,2)+"%)"
a6=a7}a7=a4?C.cC:C.d1
o.push(A.c(a2+a6,b1,b1,b1,b1,b1,b1,new A.I(!0,a7,b1,b1,b1,b1,12,B.F,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}if(n){a2=b8?C.bS:C.bT
o.push(A.c("put in",b1,b1,b1,b1,b1,b1,new A.I(!0,a2,b1,b1,b1,b1,11,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}t.push(A.r(b1,new A.c1(B.aK,B.e,B.j,B.m,b1,B.p,b1,0,A.a([j,B.bc,new A.bz(1,B.b6,p,b1),B.aa,A.x(o,B.dA,b1,B.e,B.j,0,B.p)],u),b1),B.f,b1,b1,new A.q(b1,b1,new A.bD(B.a1,B.a1,new A.az(m,1,B.r,-1),B.a1),b1,b1,b1,B.o),b1,b1,b1,b1,B.jx,b1,b1,b1))}s=v.length
if(s>4)t.push(A.at(A.bM(!1,A.c(b0.y?"Show less":"Show all ("+s+")",b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,!0,b1,b1,b1,new D.eBd(b0),b1,b1),b1,b1,b1))
if(w.b(b7.h(c0,b6))){w=D.dB(b7.h(c0,b6)).h(0,"flat")
w=A.v(w==null?0:w)
b7=D.dB(b7.h(c0,b6)).h(0,"closed")
b7=A.v(b7==null?0:b7)
b7=A.c("Flat trades today: "+w+" of "+b7+" closed",b1,b1,b1,b1,b1,b1,A.o(b1,b1,b8?C.ck:B.c,b1,b1,b1,b1,b1,b1,b1,b1,12.5,b1,b1,B.F,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)
B.d.u(t,A.a([B.P,b7,A.c("A flat trade closed between -$1 and +$1.",b1,b1,b1,b1,b1,b1,A.o(b1,b1,b8?C.bS:C.bT,b1,b1,b1,b1,b1,b1,b1,b1,11,b1,b1,b1,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u))}return b0.a0Q(b9,A.x(t,B.B,b1,B.e,B.j,0,B.p))},
bDW(d){var w,v,u=this,t=null,s=u.x,r=u.e
r=s?r:J.I4(r,4).d1(0)
s=d.a
w=A.c("Agent activity",t,t,t,t,t,t,A.o(t,t,s?C.ck:B.c,t,t,t,t,t,t,t,t,16,t,t,B.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
v=x.p
v=A.a([A.B(A.a([w,B.b7,A.c("newest first",t,t,t,t,t,t,A.o(t,t,s?C.bS:C.bT,t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v),B.m,t,B.e,B.j,0,t,t),B.ak],v)
if(J.ca(u.e))v.push(new A.C(B.fo,A.c("Nothing yet. A new line appears with every automatic check (every 5 minutes).",t,t,t,t,t,t,A.o(t,t,s?C.bS:C.bT,t,t,t,t,t,t,t,t,12.5,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),t))
for(s=J.aJ(r);s.A();)v.push(u.c5V(d,s.gN(s)))
if(J.aa(u.e)>4){if(u.x)s=u.w?"Show older":"Show less"
else s="Show all"
v.push(A.at(A.bM(!1,A.c(s,t,t,t,t,t,t,t,t,t,t),t,t,!0,t,t,t,new D.eAd(u),t,t),t,t,t))}return u.a0Q(d,A.x(v,B.B,t,B.e,B.j,0,B.p))},
c5V(d,e){var w,v,u,t,s,r=null,q="price",p=J.a2(e),o=p.h(e,"decision"),n=J.m(o==null?"":o)
A:{if("would buy"===n){o=C.cC
break A}if("would sell"===n){o=B.bG
break A}if("hold"===n){o=B.b2
break A}if("day start"===n||"day end"===n){o=B.cl
break A}if("start"===n){o=C.cC
break A}if("stop"===n){o=C.d1
break A}if(J.z(p.h(e,"kind"),"error"))o=C.d1
else o=d.a?C.bS:C.bT
break A}w=p.h(e,"fast_ma")!=null&&p.h(e,"slow_ma")!=null
v=A.r(r,r,B.f,r,r,new A.q(o,r,r,r,r,r,B.a6),r,8,r,E.a1E,r,r,r,8)
u=n==="hold"?"Still holding":D.hAJ(n)
t=x.p
o=A.a([A.c(u,r,r,r,r,r,r,A.o(r,r,o,r,r,r,r,r,r,r,r,12.5,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t)
if(J.z(D.dB(p.h(e,"details")).h(0,"by"),"cron"))B.d.u(o,A.a([B.b9,A.c("automatic",r,r,r,r,r,r,A.o(r,r,d.a?C.bS:C.bT,r,r,r,r,r,r,r,r,10,r,r,B.Q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t))
o.push(B.b7)
u=p.h(e,"et_time")
u=D.hiu(J.m(u==null?"":u))
s=d.a
o.push(A.c(u,r,r,r,r,r,r,A.o(r,r,s?C.bS:C.bT,r,r,r,r,r,r,r,r,10.5,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r))
o=A.B(o,B.m,r,B.e,B.j,0,r,r)
u=p.h(e,"reason")
u=D.hAJ(J.m(u==null?"":u))
o=A.a([o,A.c(u,r,r,r,r,r,r,A.o(r,r,s?C.ck:B.c,r,r,r,r,r,r,r,r,12.5,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r)],t)
if(p.h(e,q)!=null||w){u=A.a([],x.s)
if(p.h(e,"asset")!=null&&p.h(e,q)!=null)u.push(A.v(p.h(e,"asset"))+" "+D.ea(D.c2(p.h(e,q)),!0,!1))
if(w)u.push("fast "+B.h.a7(D.c2(p.h(e,"fast_ma")),2)+" \xb7 slow "+B.h.a7(D.c2(p.h(e,"slow_ma")),2))
p=B.d.aJ(u,"  \xb7  ")
o.push(A.c(p,r,r,r,r,r,r,A.o(r,r,s?C.bS:C.bT,r,r,r,r,r,r,r,r,10.5,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r))}return new A.C(B.Hx,A.B(A.a([v,B.ar,A.E(A.x(o,B.B,r,B.e,B.j,0,B.p),1)],t),B.B,r,B.e,B.j,0,r,r),r)},
cw7(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.c
k.toString
k=A.Q(k).aGx(B.L)
w=d.a
v=w?C.ck:B.c
u=w?C.bS:C.bT
t=A.W(C.bWo,B.b2,l,l,l,l)
s=x.p
r=A.B(A.a([new A.cZ(1,B.c8,A.c("The rules it follows",l,l,l,l,l,l,A.o(l,l,w?C.ck:B.c,l,l,l,l,l,l,l,l,14.5,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l),B.aa,A.ax(l,A.r(l,C.fua,B.f,l,l,new A.q(l,l,l,A.p(999),l,E.xu,B.o),l,l,l,l,B.hw,l,l,l),B.y,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,this.gcjT(),l,l,l,l,l,l,!1,B.a3)],s),B.m,l,B.e,B.j,0,l,l)
q=A.c("Read-only, set in the code",l,l,l,l,l,l,A.o(l,l,w?C.bS:C.bT,l,l,l,l,l,l,l,l,11.5,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
p=A.a([],s)
o=x.g.a(J.t(e,"rules"))
o=J.aJ(o==null?B.bK:o)
while(o.A()){n=J.m(o.gN(o))
m=w?C.ck:B.c
p.push(new A.C(C.bFj,new A.c1(B.aK,B.e,B.j,B.B,l,B.p,l,0,A.a([C.eHj,B.aa,new A.bz(1,B.b6,A.c(n,l,l,l,l,l,l,new A.I(!0,m,l,l,l,l,12.5,l,l,l,l,l,1.35,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],s),l),l))}return this.aAk(d,new A.nX(k,A.aI(!1,B.a4,!0,l,N.haW(l,p,V.ao6,l,u,v,!1,t,l,q,B.hk,r),B.f,l,0,l,l,l,l,l,B.hC),l),B.af)},
aAk(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hZ,t=A.p(24)
return A.r(w,e,B.f,w,w,new A.q(u,w,A.M(v?B.c:C.mV,B.r,1),t,A.a([new A.ad(0,B.I,d.gIq(),B.e_,24)],x.V),w,B.o),w,w,w,B.ed,f,w,w,w)},
a0Q(d,e){return this.aAk(d,e,B.bR)},
agy(d,e,f){var w=null,v=f.j(0.12),u=A.p(16),t=A.M(f.j(0.45),B.r,1),s=A.W(B.QR,f,w,w,w,20)
return A.r(w,A.B(A.a([s,B.ar,A.E(A.c(e,w,w,w,w,w,w,A.o(w,w,d.a?C.ck:B.c,w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,B.ed,B.bg,w,w,w)},
b2K(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hZ,t=A.M(v?B.c:C.mV,B.r,1)
return A.aI(!1,B.a4,!0,w,A.aM(!1,w,!0,A.r(w,A.W(e,v?C.ck:B.c,w,w,w,18),B.f,w,w,new A.q(w,w,t,w,w,w,B.a6),w,40,w,w,w,w,w,40),B.cA,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cA,w,w,B.aj)},
b8c(d,e,f,g,h){var w,v,u,t,s,r,q,p=null
if(f){w=d.a
v=w?C.mN:B.c
u=v
v=w
w=u}else{w=d.a
v=w?C.On:C.Ob
u=v
v=w
w=u}t=A.p(999)
s=x.p
r=A.a([],s)
if(h!=null){if(f)q=v?B.c:C.mN
else q=v?C.bS:C.bT
B.d.u(r,A.a([A.W(h,q,p,p,p,14),B.dr],s))}if(f)v=v?B.c:C.mN
else v=v?C.bS:C.bT
r.push(A.c(e,p,p,p,p,p,p,A.o(p,p,v,p,p,p,p,p,p,p,p,11.5,p,p,B.Q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
return A.ax(p,A.db(p,A.B(r,B.m,p,B.e,B.O,0,p,p),p,p,B.b4,new A.q(w,p,p,t,p,p,B.o),B.eR,p,p,p,p,Y.a1K,p,p,p),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,p,p,p,p,p,p,!1,B.a3)},
cy9(d,e,f,g){return this.b8c(d,e,f,g,null)},
ay7(d,e,f){var w=null,v=A.r(w,w,B.f,w,w,new A.q(e,w,w,A.p(2),w,w,B.o),w,3,w,w,w,w,w,14)
return A.B(A.a([v,B.eh,A.c(f,w,w,w,w,w,w,A.o(w,w,d.a?C.bS:C.bT,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w)},
aAn(d,e){var w=null,v=e.j(0.14),u=A.p(999)
return A.r(w,A.c(d,w,w,w,w,w,w,A.o(w,w,e,w,w,w,w,w,w,w,w,10,w,w,B.u,w,w,!0,w,0.6,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,B.f0,w,w,w)},
aAp(d,e,f,g){var w=null,v=d.a,u=v?C.qH:C.qI,t=A.p(16),s=A.c(e,w,w,w,w,w,w,A.o(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,11.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(g==null)v=v?C.ck:B.c
else v=g
return A.r(w,A.x(A.a([s,B.cU,new A.dy(B.du,B.a5,B.f,A.c(f,w,w,w,w,w,w,A.o(w,w,v,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.bg,w,w,w)},
aAo(d,e,f){return this.aAp(d,e,f,null)},
cKw(d){var w=A.v(d==null?"":d),v=A.bm(w.length>=19?B.a.az(w,0,19):"")
if(v==null)return""
return" \xb7 opens "+B.TE[A.vy(v)-1]+" "+D.LH(v)+" ET"}}
D.R_.prototype={}
D.a_G.prototype={
S(){return new D.bdQ()}}
D.bdQ.prototype={
aAm(d,e){var w=this,v=w.a.c.length,u=B.n.D(B.h.bb(d.a/e*v),0,v-1)
if(u!==w.d)w.l(new D.cWf(w,u))},
C(d){return A.ch(new D.cWo(this))}}
D.bdR.prototype={
a2(e2,e3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5=this,d6=null,d7={},d8=e3.b,d9=d8-18,e0=x.u,e1=A.a([],e0)
for(w=d5.d,v=w.length,u=0;t=w.length,u<t;w.length===v||(0,A.H)(w),++u){s=w[u]
t=J.a2(s)
r=t.h(s,"h")
if(!(typeof r=="number")){r=A.cK(A.v(r==null?"":r))
if(r==null)r=0}t=t.h(s,"l")
if(!(typeof t=="number")){t=A.cK(A.v(t==null?"":t))
if(t==null)t=0}B.d.u(e1,A.a([r,t],e0))}v=d5.r
if(v)for(u=0;u<w.length;w.length===t||(0,A.H)(w),++u){s=w[u]
r=A.a([],e0)
q=J.a2(s)
if(q.h(s,"f")!=null){p=q.h(s,"f")
if(!(typeof p=="number")){p=A.cK(A.v(p==null?"":p))
if(p==null)p=0}r.push(p)}if(q.h(s,"s")!=null){q=q.h(s,"s")
if(!(typeof q=="number")){q=A.cK(A.v(q==null?"":q))
if(q==null)q=0}r.push(q)}B.d.u(e1,r)}e0=d5.w
t=e0>0
if(t)e1.push(e0)
d7.a=B.d.eK(e1,B.pf)
o=d7.b=B.d.eK(e1,B.oi)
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
e1=t?D.ea(e0,!0,!1):""
r=d5.e.a
q=r?B.c.j(0.92):C.hZ
p=d5.b
k=A.h6(d6,B.cK,d6,d6,d6,A.d_(d6,d6,d6,d6,d6,d6,d6,d6,d6,A.o(d6,d6,q,d6,d6,d6,d6,d6,p,d6,d6,9.5,d6,d6,B.F,d6,d6,!0,d6,d6,d6,d6,d6,d6,d6,d6),e1),B.a8,B.cf,d6,B.e0,B.ch)
k.f3()
j=t?k.b.c+12:0
e1=e3.a
i=e1-j
h=i/l
g=new D.cWp(h)
f=new D.cWr(d7,d9)
$.T()
e=A.K()
e.r=(r?C.oq:C.ol).j(0.7).gp(0)
e.c=1
for(d=1;d<=3;++d){a0=d9*d/4
for(a1=0;a1<i;a1+=6)e2.ah(new A.k(a1,a0),new A.k(a1+2,a0),e)}q=A.a([],x.w)
for(a2=w.length,u=0;u<w.length;w.length===a2||(0,A.H)(w),++u){a3=J.t(w[u],"t")
q.push(A.bm(A.v(a3==null?"":a3)))}a4=A.a([],x.T)
for(a2=d5.c,a3=a2.length,a5=l-1,u=0;u<a2.length;a2.length===a3||(0,A.H)(a2),++u){a6=a2[u]
a7=!0
if(q.length!==0)if(B.d.gH(q)!=null){a8=a6.a
a9=B.d.gH(q)
b0=a8.a
if(b0>=a9.gbt())a7=b0===a9.gbt()&&a8.b<a9.gcM()}if(a7)continue
for(a7=a6.a,b1=-1,d=0;d<l;++d){b2=q[d]
if(b2!=null){a8=b2.a
if(a8<=a7.gbt())a8=a8===a7.gbt()&&b2.b>a7.gcM()
else a8=!0
a8=!a8}else a8=!1
if(a8)b1=d}b3=B.d.gak(q)
if(b1>=0){a8=!1
if(b1===a5)if(b3!=null){a8=b3.gbt()
a8=B.n.aq(a7.b-b3.gcM()+1000*(a7.a-a8),6e7)>30
a7=a8}else a7=a8
else a7=a8}else a7=!0
if(a7)continue
a4.push(new A.y(b1,a6))}for(q=a4.length,a2=h*0.3,u=0;u<a4.length;a4.length===q||(0,A.H)(a4),++u){a3=a4[u]
a1=g.$1(a3.a)
$.T()
b4=new A.as(B.U,B.T,B.W,B.X,B.V)
b4.r=a3.b.d.j(0.75).gp(0)
b4.c=Math.min(2,Math.max(1,a2))
for(b5=12;b5<d9;b5+=7)e2.ah(new A.k(a1,b5),new A.k(a1,Math.min(d9,b5+3.5)),b4)}if(v){v=new D.cWq(d5,l,g,f,e2)
v.$2("s",B.b2)
v.$2("f",B.bG)}for(v=Math.max(2,h*0.62)/2,q=d5.x,a2=q!=null,d=0;d<l;++d){s=w[d]
a3=J.a2(s)
b6=a3.h(s,"o")
if(!(typeof b6=="number")){a7=A.cK(A.v(b6==null?"":b6))
b6=a7==null?0:a7}b7=a3.h(s,"c")
if(!(typeof b7=="number")){a7=A.cK(A.v(b7==null?"":b7))
b7=a7==null?0:a7}b8=a3.h(s,"h")
if(!(typeof b8=="number")){a7=A.cK(A.v(b8==null?"":b8))
b8=a7==null?0:a7}b9=a3.h(s,"l")
if(!(typeof b9=="number")){a3=A.cK(A.v(b9==null?"":b9))
b9=a3==null?0:a3}c0=b7>=b6?C.cC:E.hM
c1=a2&&q!==d
$.T()
c2=new A.as(B.U,B.T,B.W,B.X,B.V)
c2.r=(c1?c0.j(0.45):c0).gp(0)
a3=g.$1(d)
a7=f.$1(b8)
a8=g.$1(d)
a9=f.$1(b9)
c2.c=1.4
e2.ah(new A.k(a3,a7),new A.k(a8,a9),c2)
c3=f.$1(Math.max(b6,b7))
c4=f.$1(Math.min(b6,b7))
a9=A.bv(new A.a0(g.$1(d)-v,c3,g.$1(d)+v,Math.max(c4,c3+1.5)),B.ho)
c2.b=B.T
e2.ap(a9,c2)}if(t){v=f.$1(e0)
d5.bNS(e2,v,i,(r?C.ck:B.c).j(0.45),"")
e0=f.$1(e0)
v=k.b.a.c
v=v.gb2(v)
t=k.b.a.c
c5=J.a52(e0,v/2+2,d9-t.gb2(t)/2-2)
t=i+3
v=k.b.a.c
v=c5-v.gb2(v)/2-2
e0=k.b
a3=e0.c
e0=e0.a.c
e0=A.bv(new A.a0(t,v,t+(a3+8),v+(e0.gb2(e0)+4)),B.p0)
$.T()
v=A.K()
v.r=(r?C.ck:B.c).j(0.85).gp(0)
e2.ap(e0,v)
e0=k.b.a.c
k.a2(e2,new A.k(i+7,c5-e0.gb2(e0)/2))}for(e0=a4.length,v=x.v,c6=0,u=0;u<a4.length;a4.length===e0||(0,A.H)(a4),++u){t=a4[u]
a6=t.b
a1=g.$1(t.a)
c3=1+B.n.F(c6,2)*12;++c6
t=$.T()
a3=A.a([],v)
c7=new A.aG(t.r,B.ai,d6,d6,a3)
a3.push(new A.b0(a1-5,c3))
c7.aa()
t=new A.aq(a1+5,c3)
a3.push(t)
a7=c7.f
if(a7!=null)t.ai(a7)
c7.aa()
t=new A.aq(a1,c3+9)
a3.push(t)
a7=c7.f
if(a7!=null)t.ai(a7)
c7.aa()
t=new A.by()
a3.push(t)
a3=c7.f
if(a3!=null)t.ai(a3)
c7.aa()
t=new A.as(B.U,B.T,B.W,B.X,B.V)
a3=a6.d
t.r=a3.gp(0)
e2.ae(c7,t)
c8=new A.j0(new A.eT(a6.c,d6,d6,B.d3,d6,d6,d6,d6,d6,d6,new A.I(!0,a3,d6,p,d6,d6,10,B.F,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6)),B.a8,B.cf,new A.kd(1),d6,d6,d6,d6,B.ch,d6,B.cK)
c8.f3()
t=a1+7
a3=c8.b.c
t=t+a3<=i?t:a1-7-a3
c8.a2(e2,new A.k(t,c3-1))}c8=A.h6(d6,B.cK,d6,d6,d6,d6,B.a8,B.cf,d6,B.e0,B.ch)
for(e0=[0,l/3|0,B.n.aq(2*l,3),a5],v=e0.length,d8-=13,u=0;u<v;++u){d=e0[u]
t=J.t(w[d],"t")
b2=A.bm(A.v(t==null?"":t))
if(b2==null)continue
t=D.LH(D.Su(b2))
a3=r?C.bS:C.bT
c8.sb7(0,new A.eT(t,d6,d6,B.d3,d6,d6,d6,d6,d6,d6,new A.I(!0,a3,d6,p,d6,d6,10,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6)))
c8.f3()
t=g.$1(d)
a3=c8.b.c
c8.a2(e2,new A.k(B.h.D(t-a3/2,0,e1-a3),d8))}if(a2&&q<l){s=w[q]
a1=g.$1(q)
d8=J.a2(s)
c9=f.$1(D.c2(d8.h(s,"c")))
$.T()
d0=A.K()
d0.r=(r?C.ck:B.c).j(0.5).gp(0)
d0.c=1
for(b5=0;b5<d9;b5+=6)e2.ah(new A.k(a1,b5),new A.k(a1,b5+3),d0)
$.T()
e0=A.K()
e0.r=(r?B.c.j(0.92):C.hZ).gp(0)
e2.O(new A.k(a1,c9),6,e0)
e0=A.K()
e0.r=(r?C.ck:B.c).gp(0)
e0.b=B.ab
e0.c=2.5
e2.O(new A.k(a1,c9),6,e0)
e0=d8.h(s,"t")
b2=A.bm(A.v(e0==null?"":e0))
e0=b2==null?"":D.LH(D.Su(b2))+" ET\n"
d8=D.ea(D.c2(d8.h(s,"c")),!0,!1)
c8.sb7(0,A.d_(d6,d6,d6,d6,d6,d6,d6,d6,d6,A.o(d6,d6,r?B.c:C.mN,d6,d6,d6,d6,d6,p,d6,d6,11.5,d6,d6,B.F,d6,1.3,!0,d6,d6,d6,d6,d6,d6,d6,d6),e0+d8))
c8.sDJ(0,B.K)
c8.f3()
d8=c8.b
d1=d8.c+18
d8=d8.a.c
d2=d8.gb2(d8)+10
d3=B.h.D(a1-d1/2,0,e1-d1)
d4=Math.max(0,c9-d2-14)
e1=A.bv(new A.a0(d3,d4,d3+d1,d4+d2),B.hD)
d8=A.K()
d8.r=(r?C.mN:B.c).gp(0)
e2.ap(e1,d8)
c8.a2(e2,new A.k(d3+9,d4+5))}},
bNT(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
$.T()
w=A.K()
w.r=g.gp(0)
w.c=1.2
for(v=0;v<f;v+=7)d.ah(new A.k(v,e),new A.k(v+3.5,e),w)
if(h.length===0)return
u=A.h6(m,B.cK,m,m,m,A.d_(m,m,m,m,m,m,m,m,m,A.o(m,m,B.c,m,m,m,m,m,this.b,m,m,10,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),h),B.a8,B.cf,m,B.e0,B.ch)
u.f3()
t=u.b
s=t.c+12
t=t.a.c
r=t.gb2(t)+6
q=i?0:f-s
t=e-r/2
p=A.bv(new A.a0(q,t,q+s,t+r),B.q5)
$.T()
o=A.K()
if(i)n=C.wz
else n=this.e.a?C.mN:B.c
o.r=n.gp(0)
d.ap(p,o)
u.a2(d,new A.k(q+6,t+3))},
bNS(d,e,f,g,h){return this.bNT(d,e,f,g,h,!1)},
aH(d){var w=this
return d.d!==w.d||d.x!=w.x||d.r!==w.r||d.w!==w.w||d.e.a!==w.e.a||d.c!==w.c}}
D.bvB.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(l.length<2)return
w=A.U(l).k("O<1,F>")
v=A.A(new A.O(l,new D.fc1(),w),w.k("ak.E"))
u=B.d.eK(v,B.pf)
t=B.d.eK(v,B.oi)-u
if(t<1e-9)t=1
l=$.T()
w=A.a([],x.v)
s=new A.aG(l.r,B.ai,m,m,w)
for(l=e.a,r=e.b,q=0;p=v.length,q<p;++q){p=q/(p-1)*l
o=r-(v[q]-u)/t*r
if(q===0){p=new A.b0(p,o)
w.push(p)
o=s.f
if(o!=null)p.ai(o)
s.aa()}else{p=new A.aq(p,o)
w.push(p)
o=s.f
if(o!=null)p.ai(o)
s.aa()}}n=A.zN(s)
n.E(new A.aq(l,r))
n.E(new A.aq(0,r))
n.E(new A.by())
$.T()
w=A.K()
p=this.c
w.sam(new A.ab(B.aY,B.b0,B.x,A.a([p.j(0.25),p.j(0)],x.O),m,m).aD(0,new A.a0(0,0,0+l,0+r)))
d.ae(n,w)
w=A.K()
w.r=p.gp(0)
w.b=B.ab
w.c=1.8
w.e=B.dM
d.ae(s,w)
w=B.d.gak(v)
o=A.K()
o.r=p.gp(0)
d.O(new A.k(l,r-(w-u)/t*r),3,o)},
aH(d){return d.b!==this.b||!d.c.B(0,this.c)}}
D.yY.prototype={}
D.Rv.prototype={
gIq(){return this.a?B.cl.j(0.08):B.w.j(0.35)}}
D.OV.prototype={
S(){return new D.aG0(A.a([],x.t))}}
D.aG0.prototype={
a1(){var w=this
w.a3()
w.a.toString
w.Bx()
w.BS()
w.x=A.dD(B.mc,new D.e4j(w))},
t(){var w=this.x
if(w!=null)w.a5(0)
this.a4()},
Bx(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Bx=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Bx)
case 7:q=e
n=r.a.c
p=A.aZ(J.t(q.a,"ngmy_signal_grid_fast_"+n))
if(p==null||r.c==null||r.d!=null){w=1
break}o=A.a4(x.f.a(B.R.aM(0,p,null)),x.N,x.z)
r.l(new D.e3M(r,o))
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
return A.i($async$Bx,v)},
BS(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$BS=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=x.N
l=x.z
w=3
return A.b(A.h3(A.a([A.fC(A.J(["action","fsStatus","system",r.a.c],m,l),!1,!1,!1,!1,B.wR),A.fC(A.J(["action","fsLog","system",r.a.c,"limit",30],m,l),!1,!1,!1,!1,B.mc)],x.o),x.h),$async$BS)
case 3:k=e
l=J.a2(k)
q=l.h(k,0)
o=l.h(k,1)
if(r.c==null){w=1
break}r.l(new D.e40(r,q,o))
w=q!=null&&J.z(J.t(q,"ok"),!0)?4:5
break
case 4:t=7
w=10
return A.b(A.aB(),$async$BS)
case 10:p=e
w=11
return A.b(p.aF("String","ngmy_signal_grid_fast_"+r.a.c,B.R.au(A.J(["s",q,"log",r.e],m,x.K),null)),$async$BS)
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
return A.i($async$BS,v)},
zC(d){return this.cz0(d)},
cz0(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$zC=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
t.l(new D.e46(t,d))
w=3
return A.b(A.fC(A.J(["action","fsSet","system",t.a.c,"enabled",d],x.N,x.z),!1,!1,!1,!1,B.wR),$async$zC)
case 3:s=f
if(t.c==null){w=1
break}t.l(new D.e47(t,s,r))
case 1:return A.h(u,v)}})
return A.i($async$zC,v)},
C(c3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0="brakePaused",b1="enabled",b2="entryPrice",b3="weekendNote",b4="pnlSum",b5="brakeNote",b6=A.Q(c3).ax.a===B.da,b7=new D.Rv(b6),b8=a8.a.c==="options"?"Options":"Scalper",b9=a8.d,c0=D.dB(b9==null?a9:b9.h(0,"state")),c1=J.z(c0.h(0,b0),!0),c2=J.z(c0.h(0,b1),!0)&&!c1
b9=b6?C.rQ:C.rP
w=b6?C.rQ:C.rP
w=A.a([w,b6?C.Of:C.O7],x.O)
v=a8.a0S(b7,B.eS,new D.e4h(c3))
u=a8.a.c==="options"
t=u?B.ax:B.av
s=A.p(11)
t=A.r(a9,A.W(u?B.hy:B.r5,B.c,a9,a9,a9,20),B.f,a9,a9,new A.q(t,a9,a9,s,a9,a9,B.o),a9,34,a9,a9,a9,a9,a9,34)
u=A.c(b8,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.ck:B.c,a9,a9,a9,a9,a9,a9,a9,a9,17,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
s=x.p
u=A.a([v,B.ar,t,B.ar,A.E(A.x(A.a([u,A.c("Fast system",a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p),1)],s)
if(a8.d!=null){if(c1)v=C.d1
else if(c2)v=C.cC
else v=b6?C.bS:C.bT
v=v.j(0.14)
t=A.p(999)
if(c1)r="Paused"
else r=c2?"Running":"Stopped"
if(c1)q=C.d1
else if(c2)q=C.cC
else q=b6?C.bS:C.bT
u.push(A.r(a9,A.c(r,a9,a9,a9,a9,a9,a9,A.o(a9,a9,q,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),B.f,a9,a9,new A.q(v,a9,a9,t,a9,a9,B.o),a9,a9,a9,a9,B.hi,a9,a9,a9))}u.push(B.aa)
u.push(a8.a0S(b7,B.nS,a8.r?a9:new D.e4i(a8)))
v=A.B(u,B.m,a9,B.e,B.j,0,a9,a9)
if(a8.f)b6=B.kK
else{u=a8.d
if(u==null){b6=a8.w
b6=A.a([a8.Rt(b7,b6==null?"Nothing to show yet.":b6,B.b2)],s)}else{c0=D.dB(u.h(0,"state"))
t=x.f
p=t.b(c0.h(0,"shadow"))?D.dB(c0.h(0,"shadow")):a9
r=A.a([],s)
if(p!=null){q=D.dB(c0.h(0,"mark"))
o=t.b(p.h(0,"option"))?D.dB(p.h(0,"option")):a9
t=p.h(0,"entryAt")
n=A.bm(A.v(t==null?"":t))
t=p.h(0,"maxHold")
m=B.h.M(D.c2(t==null?30:t))
l=n==null?a9:n.bO(A.dG(0,0,0,0,m,0).a)
k=D.c2(q.h(0,"pnl"))
t=a8.a.c==="options"?B.ax:B.av
j=A.c("OPEN TRADE",a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,10.5,a9,a9,B.u,a9,a9,!0,a9,0.8,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=A.B(A.a([j,B.b7,new D.aB1(l,a8.a.c==="options"?B.ax:B.av,a9)],s),B.m,a9,B.e,B.j,0,a9,a9)
i=o!=null
if(i){h=A.v(p.h(0,"symbol"))
g=D.ea(D.c2(o.h(0,"strike")),!0,!1)
f=o.h(0,"right")
h=h+" "+g+" "+A.v(f==null?"call":f)+" \xb7 expires "+D.aQl(o.h(0,"expiry"))}else h=A.v(p.h(0,"symbol"))
h=A.c(h,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.ck:B.c,a9,a9,a9,a9,a9,a9,a9,a9,17,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
if(i){i=D.ea(D.c2(p.h(0,b2)),!0,!1)
g=D.ea(D.c2(q.h(0,"cost")),!0,!1)
q=J.z(q.h(0,"priced"),!1)?"no price yet":D.ea(D.c2(q.h(0,"price")),!0,!1)
q="Premium paid "+i+" x 100 = "+g+" \xb7 now "+q}else q="$"+B.h.a7(D.c2(q.h(0,"cost")),0)+" bought at "+D.ea(D.c2(p.h(0,b2)),!0,!1)+" \xb7 now "+D.ea(D.c2(q.h(0,"price")),!0,!1)
q=A.c(q,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
i=D.ea(k,!0,!0)
g=k>=0
i=A.c(i,a9,a9,a9,a9,a9,a9,A.o(a9,a9,g?C.cC:C.d1,a9,a9,a9,a9,a9,a9,a9,a9,26,a9,a9,B.u,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
g=g?"winning right now":"losing right now"
i=A.B(A.a([i,B.aa,A.c(g,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.m,a9,B.e,B.j,0,a9,a9)
g=D.hgz(p.h(0,"entryAt"))
f=l==null?"":" \xb7 max hold "+m+" min, closes by "+D.LH(D.Su(l.ac()))+" ET"
e=p.h(0,"tpUsd")==null?"":" \xb7 take profit +"+D.ea(D.c2(p.h(0,"tpUsd")),!0,!1)+" / stop -"+D.ea(D.c2(p.h(0,"slUsd")),!0,!1)
r.push(a8.b2J(b7,t,A.x(A.a([j,B.P,h,B.bD,q,B.ak,i,A.c("Bought "+g+f+e,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p)))}r.push(a8.c74(b7,u))
r.push(a8.bK9(b7,u))
p=D.dB(u.h(0,"shared"))
d=p.h(0,"balance")
a0=D.c2(p.h(0,"closed"))+D.c2(p.h(0,"open"))
t=A.p(26)
q=A.B(A.a([C.b_9,B.b7,A.r(a9,C.h5X,B.f,a9,a9,new A.q(B.c.j(0.14),a9,a9,A.p(999),a9,a9,B.o),a9,a9,a9,a9,B.f0,a9,a9,a9)],s),B.m,a9,B.e,B.j,0,a9,a9)
j=A.c(d==null?"\u2014":D.ea(D.c2(d),!0,!1),a9,a9,a9,a9,a9,a9,C.fK8,a9,a9,a9)
i=D.ea(a0,!0,!0)
if(a0>0)h=C.cC
else h=a0<0?C.d1:B.ae
h=A.c(i+" from trades of every system",a9,a9,a9,a9,a9,a9,A.o(a9,a9,h,a9,a9,a9,a9,a9,a9,a9,a9,12.5,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
r.push(A.r(a9,A.x(A.a([q,B.at,new A.dy(B.du,B.a5,B.f,j,a9),h,B.bD,A.c("Alpaca account "+(p.h(0,"equity")==null?"\u2014":D.ea(D.c2(p.h(0,"equity")),!0,!1))+" (unchanged, no orders are sent)",a9,a9,a9,a9,a9,a9,O.LO,a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p),B.f,a9,a9,new A.q(a9,a9,a9,t,a9,C.avq,B.o),a9,a9,a9,B.ed,B.f8,a9,a9,a9))
t=a8.w
if(t!=null)r.push(a8.Rt(b7,t,C.d1))
if(J.z(c0.h(0,b0),!0)){t=c0.h(0,"brakeReason")
r.push(a8.Rt(b7,"Paused by this system's brake. "+A.v(t==null?"":t)+y.g,C.d1))}r.push(a8.aAl(b7,c0))
if(u.h(0,b3)!=null){t=A.W(C.bV6,b6?C.bS:C.bT,a9,a9,a9,16)
q=A.v(u.h(0,b3))
r.push(new A.C(C.bL6,A.B(A.a([t,B.b9,A.E(A.c(q,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,B.Q,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),1)],s),B.m,a9,B.e,B.j,0,a9,a9),a9))}r.push(a8.aB_(b7,u))
r.push(a8.c4J(b7,u))
a1=D.dB(u.h(0,"record"))
a2=D.dB(u.h(0,"todayStats"))
a3=a2.h(0,"winRatePct")
a4=D.c2(a2.h(0,"pnl"))
t=a3==null
if(t)a5=b6?C.ck:B.c
else a5=D.c2(a3)>=50?C.cC:C.d1
q=A.c("TODAY: WIN RATE AND P/L",a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,10.5,a9,a9,B.u,a9,a9,!0,a9,0.9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=t?"No closed trades today":B.h.a7(D.c2(a3),0)+"%"
j=A.a([A.c(j,a9,a9,a9,a9,a9,a9,A.o(a9,a9,a5,a9,a9,a9,a9,a9,a9,a9,a9,t?16:30,a9,a9,B.u,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),B.ar],s)
if(!t){t=D.ea(a4,!0,!0)
if(a4>0)i=C.cC
else if(a4<0)i=C.d1
else i=b6?C.ck:B.c
j.push(new A.C(R.Pi,A.c(t,a9,a9,a9,a9,a9,a9,A.o(a9,a9,i,a9,a9,a9,a9,a9,a9,a9,a9,16,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),a9))}t=A.B(j,B.dA,a9,B.e,B.j,0,a9,a9)
j=a2.h(0,"wins")
j=A.v(j==null?0:j)
i=a2.h(0,"closed")
i=A.v(i==null?0:i)
t=A.E(A.x(A.a([q,B.at,t,A.c(j+" won out of "+i+" closed today",a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p),1)
q=A.c("All time",a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=D.ea(D.c2(a1.h(0,b4)),!0,!0)
if(D.c2(a1.h(0,b4))>0)i=C.cC
else if(D.c2(a1.h(0,b4))<0)i=C.d1
else i=b6?C.ck:B.c
i=A.c(j,a9,a9,a9,a9,a9,a9,A.o(a9,a9,i,a9,a9,a9,a9,a9,a9,a9,a9,18,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=a1.h(0,"wins")
j=A.v(j==null?0:j)
h=a1.h(0,"losses")
h=A.v(h==null?0:h)
r.push(a8.wN(b7,A.B(A.a([t,A.x(A.a([q,i,A.c(j+" W / "+h+" L",a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.dA,a9,B.e,B.j,0,B.p)],s),B.m,a9,B.e,B.j,0,a9,a9)))
if(a8.a.c==="options"&&u.h(0,b5)!=null)r.push(a8.Rt(b7,A.v(u.h(0,b5)),B.b2))
if(a8.a.c==="options")r.push(a8.ckU(b7,u))
r.push(a8.czq(b7,u))
t=c0.h(0,"lastNote")
a6=J.m(t==null?"":t)
t=c0.h(0,"lastNoteAt")
if(t==null)t=c0.h(0,"lastTickAt")
a7=A.bm(A.v(t==null?"":t))
if(J.z(c0.h(0,b1),!0))t=C.cC
else t=b6?C.bS:C.bT
t=A.W(P.Qt,t,a9,a9,a9,18)
q=J.z(c0.h(0,b1),!0)?"Checks every minute by itself":"Stopped: press Start to let it check every minute"
q=A.a([A.c(q,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.ck:B.c,a9,a9,a9,a9,a9,a9,a9,a9,13,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s)
if(a6.length!==0){j=a7==null?"":D.LH(D.Su(a7.ac()))+" ET \xb7 "
B.d.u(q,A.a([B.cU,A.c(j+a6,a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,1.3,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s))}r.push(a8.wN(b7,A.B(A.a([t,B.aa,A.E(A.x(q,B.B,a9,B.e,B.j,0,B.p),1)],s),B.B,a9,B.e,B.j,0,a9,a9)))
r.push(a8.cHs(b7,u))
r.push(a8.bDV(b7))
r.push(a8.cw6(b7,u))
r.push(a8.wN(b7,A.B(A.a([C.c5E,B.aa,A.E(A.c("No order is ever sent to Alpaca. Orders are disabled.",a9,a9,a9,a9,a9,a9,A.o(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,1.3,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),1)],s),B.m,a9,B.e,B.j,0,a9,a9)))
b6=r}b6=A.PX(A.cj(b6,a9,a9,C.aoo,a9,a9,B.ah,!1),a9,a8.gceC())}return A.cd(a9,b9,A.r(a9,A.bo(!0,A.x(A.a([new A.C(B.hj,v,a9),A.E(b6,1)],s),B.m,a9,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),B.f,a9,a9,new A.q(a9,a9,a9,a9,a9,new A.ab(B.aY,B.b0,B.x,w,a9,a9),B.o),a9,a9,a9,a9,a9,a9,a9,a9),a9,!1,!1,a9,a9)},
aAl(d,e){var w,v,u,t=this,s=null,r=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),q=r?C.d1:C.cC
q=A.br(q,s,s,s,s,s,s,s,new A.bc(A.p(999),B.a1),s,s,s)
w=t.r
if(!w)t.a.toString
v=w?s:new D.e3F(t,r)
if(w)w=B.rt
else w=A.W(r?B.vf:B.fP,s,s,s,s,s)
if(r)u="Stop "+(t.a.c==="options"?"Options":"Scalper")
else u="Start "+(t.a.c==="options"?"Options":"Scalper")
return new A.C(B.ed,new A.a6(1/0,52,A.dp(w,s,A.c(u,s,s,s,s,s,s,B.nd,s,s,s),v,q),s),s)},
aB_(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="parts",a9="passes",b0=D.dB(b6.h(0,"pace")),b1=b0.h(0,"target"),b2=B.h.M(D.c2(b1==null?40:b1)),b3=B.h.M(D.c2(b0.h(0,"trades"))),b4=D.c2(b0.h(0,"thresholdPct"))
b1=b0.h(0,"entryFloor")
w=D.c2(b1==null?0.5:b1)
v=B.h.M(D.c2(b0.h(0,"minutesLeft")))
b1=x.g.a(b6.h(0,"ranking"))
if(b1==null)b1=B.bK
u=x.f
b1=J.cJ(b1,u)
t=x.P
b1=A.ct(b1,new D.e3Y(),b1.$ti.k("L.E"),t)
s=A.A(b1,A.a1(b1).k("L.E"))
r=b3>=b2?E.hM:C.cC
b1=D.dB(b6.h(0,"state")).h(0,"lastNote")
q=J.m(b1==null?"":b1)
b1=b0.h(0,"learned")
p=J.m(b1==null?"":b1)
b1=b0.h(0,"dayNote")
o=J.m(b1==null?"":b1)
b1=b5.a
n=A.c("TRADES TODAY",a7,a7,a7,a7,a7,a7,A.o(a7,a7,b1?C.bS:C.bT,a7,a7,a7,a7,a7,a7,a7,a7,10.5,a7,a7,B.u,a7,a7,!0,a7,0.9,a7,a7,a7,a7,a7,a7),a7,a7,a7)
m=J.z(b0.h(0,"inWindow"),!0)?""+B.n.aq(v,60)+"h "+B.n.F(v,60)+"m left":"window closed"
l=x.p
m=A.B(A.a([n,B.b7,a6.Cl(m,b1?C.bS:C.bT)],l),B.m,a7,B.e,B.j,0,a7,a7)
n=""+b3
k=""+b2
j=A.B(A.a([A.E(A.c("Trades today: "+n+" of "+k,a7,a7,a7,a7,a7,a7,A.o(a7,a7,b1?C.ck:B.c,a7,a7,a7,a7,a7,a7,a7,a7,22,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),1)],l),B.dA,a7,B.e,B.j,0,a7,a7)
i=b0.h(0,"waiting")
n=A.c(n+" of "+k+" \u2014 "+A.v(i==null?"waiting for a real setup":i)+" ("+k+" is a maximum, never a target)",a7,a7,a7,a7,a7,a7,A.o(a7,a7,r,a7,a7,a7,a7,a7,a7,a7,a7,12.5,a7,a7,B.F,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
k=A.ch(new D.e3Z(b5,b3,b2,r))
i=b1?C.qH:C.qI
h=A.p(12)
g=B.h.a7(w,2)
g=A.a([A.c("Entry floor today: +"+g+"%",a7,a7,a7,a7,a7,a7,A.o(a7,a7,b1?C.ck:B.c,a7,a7,a7,a7,a7,a7,a7,a7,13,a7,a7,B.F,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)],l)
if(b4>w+0.001)g.push(A.c("Needed for the next entry: +"+B.h.a7(b4,2)+"% (raised by a loss streak or a lesson)",a7,a7,a7,a7,a7,a7,C.aZ_,a7,a7,a7))
g.push(B.bD)
g.push(A.c("An entry needs the 5-minute and 15-minute trends to agree, at least that move in the trade's direction in the last 30 minutes, the price past both averages, and no more than 1.5% in the last hour (no chasing). Falling behind never loosens a rule.",a7,a7,a7,a7,a7,a7,A.o(a7,a7,b1?C.bS:C.bT,a7,a7,a7,a7,a7,a7,a7,a7,11,a7,a7,a7,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7))
n=A.a([m,B.ak,j,B.bD,n,B.P,k,B.Y,A.r(a7,A.x(g,B.B,a7,B.e,B.j,0,B.p),B.f,a7,a7,new A.q(i,a7,a7,h,a7,a7,B.o),a7,a7,a7,a7,B.bX,a7,a7,1/0)],l)
if(s.length!==0){m=A.a([B.P,A.c("Top 3 ranked right now",a7,a7,a7,a7,a7,a7,A.o(a7,a7,b1?C.ck:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12.5,a7,a7,B.F,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),B.bD],l)
for(t=A.aof(s,0,t),k=J.aJ(t.a),t=t.b,j=new A.Ff(k,t),i=x.N,h=x.z;j.A();){g=j.c
g=g>=0?new A.y(t+g,k.gN(k)):A.bf(A.fa())
f=g.b
e=J.a2(f)
d=A.v(e.h(f,"symbol"))
a0=A.v(e.h(f,"score"))
a1=e.h(f,a8)
a1=(u.b(a1)?A.a4(a1,i,h):A.S(i,h)).h(0,"base")
a1=A.v(a1==null?"?":a1)
a2=e.h(f,a8)
a2=(u.b(a2)?A.a4(a2,i,h):A.S(i,h)).h(0,"record")
a2=A.v(a2==null?0:a2)
a3=e.h(f,a8)
a3=(u.b(a3)?A.a4(a3,i,h):A.S(i,h)).h(0,"bucket")
a3=A.v(a3==null?0:a3)
if(J.z(e.h(f,a9),!0))a4="PASSES"
else{a4=e.h(f,"why")
if(a4==null)a4=""}a4=A.v(a4)
if(J.z(e.h(f,a9),!0))a5=C.cC
else a5=b1?C.bS:C.bT
e=J.z(e.h(f,a9),!0)?B.F:B.cE
m.push(new A.C(B.qT,A.c(""+(g.a+1)+". "+d+" \xb7 score "+a0+" (strength and trend "+a1+", record "+a2+", setup size "+a3+") \xb7 "+a4,a7,a7,a7,a7,a7,a7,new A.I(!0,a5,a7,a7,a7,a7,11.5,e,a7,a7,a7,a7,1.3,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),a7))}B.d.u(n,m)}if(p.length!==0){u=A.d_(A.a([A.d_(a7,a7,a7,a7,a7,a7,a7,a7,a7,A.o(a7,a7,a6.a.c==="options"?B.ax:B.av,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),"What it learned: "),A.d_(a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,p)],x.R),a7,a7,a7,a7,a7,a7,a7,a7,a7,a7)
B.d.u(n,A.a([B.P,A.KM(u,a7,a7,A.o(a7,a7,b1?C.ck:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,a7,a7,1.35,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7)],l))}if(o.length!==0)B.d.u(n,A.a([B.ak,A.c(o,a7,a7,a7,a7,a7,a7,A.o(a7,a7,E.hM,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,B.Q,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)],l))
if(q.length!==0){u=A.d_(A.a([A.d_(a7,a7,a7,a7,a7,a7,a7,a7,a7,A.o(a7,a7,a6.a.c==="options"?B.ax:B.av,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),"Last decision: "),A.d_(a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,q)],x.R),a7,a7,a7,a7,a7,a7,a7,a7,a7,a7)
B.d.u(n,A.a([B.ak,A.KM(u,a7,a7,A.o(a7,a7,b1?C.ck:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,a7,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7)],l))}return a6.wN(b5,A.x(n,B.B,a7,B.e,B.j,0,B.p))},
c4J(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="text",a4=D.dB(a6.h(0,"learning"))
if(a4.a===0)return B.bL
w=new D.e3J(a4)
v=w.$1("lessons")
u=w.$1("benched")
t=w.$1("lastLosses")
s=x.g.a(a4.h(0,"review"))
if(s==null)s=B.bK
s=J.b9(s,new D.e3G(),x.N)
r=A.A(s,s.$ti.k("ak.E"))
s=a4.h(0,"pauseUntil")
q=A.bm(A.v(s==null?"":s))
p=new D.e3H(a5)
o=new D.e3I(a1,a5)
s=A.W(B.asH,a1.a.c==="options"?B.ax:B.av,a2,a2,a2,18)
n=a5.a
m=A.c("LEARNING",a2,a2,a2,a2,a2,a2,A.o(a2,a2,n?C.ck:B.c,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.u,a2,a2,!0,a2,0.8,a2,a2,a2,a2,a2,a2),a2,a2,a2)
l=J.a2(v)
k=l.gI(v)===0?"NO LESSONS YET":""+l.gI(v)+" ACTIVE"
if(l.gI(v)===0)j=n?C.bS:C.bT
else j=a1.a.c==="options"?B.ax:B.av
i=x.p
j=A.a([A.B(A.a([s,B.b9,m,B.b7,a1.Cl(k,j)],i),B.m,a2,B.e,B.j,0,a2,a2)],i)
if(J.z(a4.h(0,"setupNeeded"),!0))j.push(new A.C(B.hh,A.c("The learning store is not set up yet: run the learning SQL in Supabase.",a2,a2,a2,a2,a2,a2,A.o(a2,a2,C.d1,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.Q,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2))
j.push(p.$1("Lessons active today"))
if(l.gI(v)===0){s=a4.h(0,"empty")
s=A.v(s==null?"No lessons yet \u2014 still learning this market.":s)
j.push(A.c(s,a2,a2,a2,a2,a2,a2,A.o(a2,a2,n?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}for(s=v.length,h=0;h<v.length;v.length===s||(0,A.H)(v),++h){g=v[h]
m=J.a2(g)
l=m.h(g,a3)
l=A.v(l==null?"":l)
j.push(o.$1(l+(m.h(g,"at")==null?"":" \xb7 "+D.hiu(D.hgz(m.h(g,"at"))))))}if(q!=null&&q.ca(new A.Y(Date.now(),0,!1)))j.push(o.$3$c$icon("Paused after 2 losses in a row until "+D.LH(D.Su(q.ac()))+" ET",E.hM,C.bW2))
if(J.z(a4.h(0,"stepUpNext"),!0))j.push(o.$3$c$icon("The next entry needs +0.8% or more in 30 minutes (after 2 losses in a row)",E.hM,B.tu))
j.push(p.$1("Benched markets"))
if(J.aa(u)===0)j.push(A.c("None benched today.",a2,a2,a2,a2,a2,a2,A.o(a2,a2,n?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
for(s=u.length,h=0;h<u.length;u.length===s||(0,A.H)(u),++h){f=u[h]
m=J.a2(f)
l=m.h(f,a3)
j.push(o.$3$c$icon(A.v(l==null?m.h(f,"symbol"):l),C.d1,B.v2))}j.push(p.$1("What the next entry needs"))
s=B.h.a7(D.c2(a4.h(0,"thresholdPct")),2)
m=a1.a.c==="options"?B.ax:B.av
m=a1.Cl("STRENGTH +"+s+"%",m)
s=B.h.M(D.c2(a4.h(0,"maxHold")))
l=a1.a.c==="options"?B.ax:B.av
l=a1.Cl("MAX HOLD "+s+" MIN",l)
s=B.h.a7(D.c2(a4.h(0,"chaseCapPct")),1)
k=a1.a.c==="options"?B.ax:B.av
k=a1.Cl("NO-CHASE "+s+"% IN 1 H",k)
s=B.h.M(D.c2(a4.h(0,"chopSkipAt")))
e=a1.a.c==="options"?B.ax:B.av
e=A.a([m,l,k,a1.Cl("CHOP SKIP "+s+"+",e)],i)
if(J.z(a4.h(0,"need60"),!0))e.push(a1.Cl("1-HOUR TREND MUST AGREE",E.hM))
j.push(A.bY(B.bE,e,B.bp,a2,6,6))
j.push(p.$1("Last 5 loss reasons"))
if(J.aa(t)===0)j.push(A.c("No graded losses yet.",a2,a2,a2,a2,a2,a2,A.o(a2,a2,n?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
for(s=t.length,h=0;h<t.length;t.length===s||(0,A.H)(t),++h){g=t[h]
m=J.a2(g)
l=A.v(m.h(g,"market"))
k=m.h(g,"pnl")
if(!(typeof k=="number")){k=A.cK(A.v(k==null?"":k))
if(k==null)k=0}k=D.ea(k,!0,!0)
e=D.hz8(A.v(m.h(g,"reason")))
m=m.h(g,a3)
m=A.v(m==null?"":m)
d=n?C.ck:B.c
j.push(o.$3$c$icon(l+" "+k+" \xb7 "+e+": "+m,d,B.cF))}if(r.length!==0){s=A.a([p.$1("What I learned yesterday")],i)
for(m=r.length,h=0;h<r.length;r.length===m||(0,A.H)(r),++h){a0=r[h]
s.push(o.$2$c(a0,n?C.bS:C.bT))}B.d.u(j,s)}return a1.wN(a5,A.x(j,B.B,a2,B.e,B.j,0,B.p))},
b_A(d){var w=x.g.a(d.h(0,"markets"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e3S(),w.$ti.k("L.E"),x.P)
w=A.A(w,A.a1(w).k("L.E"))
return w},
b8j(d){if(d.length===0)return null
return B.d.dt(d,new D.e44(this),new D.e45(d))},
c74(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b_A(e)
if(o.length===0)return B.bL
w=q.b8j(o)
w.toString
v=new A.X(o,new D.e3P(),A.U(o).k("X<1>")).gI(0)
u=o.length
t=d.a
u=A.c("Its markets ("+u+")",p,p,p,p,p,p,A.o(p,p,t?C.ck:B.c,p,p,p,p,p,p,p,p,14,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=v===0
r=s?"NONE PASSING NOW":""+v+" PASSING NOW"
if(s)s=t?C.bS:C.bT
else s=C.cC
s=q.Cl(r,s)
r=x.p
return new A.C(B.d7,A.x(A.a([new A.C(C.apf,A.B(A.a([u,B.aa,s,B.b7,A.c("tap one",p,p,p,p,p,p,A.o(p,p,t?C.bS:C.bT,p,p,p,p,p,p,p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.m,p,B.e,B.j,0,p,p),p),new A.a6(p,96,A.i5(B.f,p,new D.e3Q(q,o,w,d),o.length,p,p,B.aK,new D.e3R(),!1),p)],r),B.B,p,B.e,B.j,0,B.p),p)},
bK9(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="symbol",e=h.b8j(h.b_A(a0))
if(e==null)return B.bL
w=J.a2(e)
v=x.g
u=v.a(D.dB(w.h(e,"chart")).h(0,"points"))
if(u==null)u=B.bK
t=x.f
u=J.cJ(u,t)
s=x.P
u=A.ct(u,new D.e3D(),u.$ti.k("L.E"),s)
r=A.A(u,A.a1(u).k("L.E"))
q=D.dB(w.h(e,"analysis"))
p=D.c2(w.h(e,"changePct"))
u=D.bCX(A.v(w.h(e,f)),24)
o=A.v(w.h(e,f))
n=d.a
o=A.c(o,g,g,g,g,g,g,A.o(g,g,n?C.ck:B.c,g,g,g,g,g,g,g,g,15,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
m=w.h(e,"name")
m=A.v(m==null?"":m)
l=x.p
m=A.E(A.x(A.a([o,A.c(m,g,1,B.a2,g,g,g,A.o(g,g,n?C.bS:C.bT,g,g,g,g,g,g,g,g,11.5,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],l),B.B,g,B.e,B.j,0,B.p),1)
o=D.ea(D.c2(w.h(e,"price")),!0,!1)
o=A.c(o,g,g,g,g,g,g,A.o(g,g,n?C.ck:B.c,g,g,g,g,g,g,g,g,17,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
k=p>=0
j=k?"+":""
i=B.h.a7(p,2)
u=A.a([A.B(A.a([u,B.aa,m,A.x(A.a([o,A.c(j+i+"% today",g,g,g,g,g,g,A.o(g,g,k?C.cC:C.d1,g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],l),B.dA,g,B.e,B.j,0,B.p)],l),B.m,g,B.e,B.j,0,g,g),B.Y],l)
o=r.length
if(o>1){o=B.d.fB(r,Math.max(0,o-36))
m=D.c2(w.h(e,"price"))
v=v.a(a0.h(0,"trades"))
v=J.cJ(v==null?B.bK:v,t)
s=A.ct(v,new D.e3E(),v.$ti.k("L.E"),s)
v=A.A(s,A.a1(s).k("L.E"))
w=A.v(w.h(e,f))
s=h.a.c==="options"?B.ax:B.av
u.push(new D.a_G(o,d,g,!0,m,D.hFC(v,w,s,t.b(D.dB(a0.h(0,"state")).h(0,"shadow"))?D.dB(D.dB(a0.h(0,"state")).h(0,"shadow")):g),g))}else u.push(A.c(y.b,g,g,g,g,g,g,A.o(g,g,n?C.bS:C.bT,g,g,g,g,g,g,g,g,12,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g))
if(q.h(0,"why")!=null){w=A.v(q.h(0,"why"))
B.d.u(u,A.a([B.ak,A.c("Analysis: "+w,g,g,g,g,g,g,A.o(g,g,n?C.bS:C.bT,g,g,g,g,g,g,g,g,11.5,g,g,g,g,1.3,!0,g,g,g,g,g,g,g,g),g,g,g)],l))}return h.wN(d,A.x(u,B.B,g,B.e,B.j,0,B.p))},
czq(d,a0){var w,v,u,t,s,r=this,q=null,p="takeProfitUsd",o="stopLossUsd",n="maxHoldMin",m="exitCheckEveryMin",l=D.dB(a0.h(0,"settings")),k=D.dB(a0.h(0,"today")),j=new D.e48(d),i=r.a.c==="options"?"+"+D.ea(D.c2(l.h(0,p)),!0,!1):"+"+B.h.a7(D.c2(l.h(0,"takeProfitPct")),0)+"% (+$"+B.h.a7(D.c2(l.h(0,p)),0)+")",h=r.a.c==="options"?"-"+D.ea(D.c2(l.h(0,o)),!0,!1):"-"+B.h.a7(D.c2(l.h(0,"stopLossPct")),0)+"% (-$"+B.h.a7(D.c2(l.h(0,o)),0)+")",g=A.W(B.n3,r.a.c==="options"?B.ax:B.av,q,q,q,18),f=d.a,e=x.p
g=A.B(A.a([g,B.b9,A.c("THE 30-MINUTE LAW",q,q,q,q,q,q,A.o(q,q,f?C.ck:B.c,q,q,q,q,q,q,q,q,12,q,q,B.u,q,q,!0,q,0.8,q,q,q,q,q,q),q,q,q)],e),B.m,q,B.e,B.j,0,q,q)
w=B.h.a7(D.c2(l.h(0,n)),0)
v=B.h.a7(D.c2(l.h(0,m)),0)
w=A.c("Every trade closes within 30 minutes at most, win, lose or flat. After the options no-follow-through lesson new trades get a shorter max hold: now "+w+" minutes. Exits are checked every "+v+" minute, and the hard close sells at the last check before the max hold.",q,q,q,q,q,q,A.o(q,q,f?C.bS:C.bT,q,q,q,q,q,q,q,q,11.5,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),q,q,q)
v=j.$2("Max hold now",B.h.a7(D.c2(l.h(0,n)),0)+" min")
u=j.$2("Exit checks","every "+B.h.a7(D.c2(l.h(0,m)),0)+" min")
f=A.B(A.a([v,B.b9,u,B.b9,j.$2("Each trade",r.a.c==="options"?"1 call/put \u2264$"+B.h.a7(D.c2(l.h(0,"maxPremiumUsd")),0):"$"+B.h.a7(D.c2(l.h(0,"tradeUsd")),0))],e),B.m,q,B.e,B.j,0,q,q)
v=j.$3$c("Take profit",i,C.cC)
u=j.$3$c("Stop loss",h,C.d1)
t=k.h(0,"trades")
t=A.v(t==null?0:t)
s=l.h(0,"maxTrades")
return r.wN(d,A.x(A.a([g,B.at,w,B.Y,f,B.ak,A.B(A.a([v,B.b9,u,B.b9,j.$2("Trades today",t+" of "+A.v(s==null?"-":s))],e),B.m,q,B.e,B.j,0,q,q),B.ak,A.B(A.a([j.$2("Daily stop","-$"+B.h.a7(D.c2(l.h(0,"dailyStopUsd")),0)),B.b9,j.$2("Total brake","-$"+B.h.a7(D.c2(l.h(0,"totalBrakeUsd")),0)),B.b9,j.$2("Strength","+"+B.h.a7(D.c2(l.h(0,"strengthPct")),2)+"% in 30 min")],e),B.m,q,B.e,B.j,0,q,q)],e),B.B,q,B.e,B.j,0,B.p))},
ckU(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=D.dB(e.h(0,"options"))
if(i.a===0)return B.bL
if(J.z(i.h(0,"weekend"),!0)){w=i.h(0,"message")
return k.Rt(d,J.m(w==null?"":w),B.b2)}if(!J.z(i.h(0,"enabled"),!0)){w=i.h(0,"message")
w=J.m(w==null?"Options are not enabled on the paper account yet":w)
return k.Rt(d,w,J.z(i.h(0,"enabled"),!1)?E.hM:B.b2)}v=D.dB(i.h(0,"preview"))
u=J.z(i.h(0,"fits"),!0)
w=i.h(0,"right")
t=A.v(w==null?"call":w)
w=i.h(0,"underlying")
s=A.v(w==null?"SPY":w)
w=x.g.a(i.h(0,"tried"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e3V(),w.$ti.k("L.E"),x.P)
r=A.A(w,A.a1(w).k("L.E"))
w=s+" "
q=d.a
p=A.E(A.c(w+t.toUpperCase()+" IT WOULD CHOOSE NOW",j,j,B.a2,j,j,j,A.o(j,j,q?C.bS:C.bT,j,j,j,j,j,j,j,j,10.5,j,j,B.u,j,j,!0,j,0.8,j,j,j,j,j,j),j,j,j),1)
o=u?"FITS":"NONE FITS"
n=x.p
o=A.B(A.a([p,k.Cl(o,u?C.cC:C.d1)],n),B.m,j,B.e,B.j,0,j,j)
p=A.a([o,B.at,A.c("For the best-ranked market right now: a call when its trend is up, a put when it is down. Near the money (the strike closest to the price), at least 3 days to expiry, $150 or less, spread at most 10% of the premium.",j,j,j,j,j,j,A.o(j,j,q?C.bS:C.bT,j,j,j,j,j,j,j,j,11.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.P],n)
if(u&&v.a!==0){o=D.ea(D.c2(v.h(0,"strike")),!0,!1)
m=D.aQl(v.h(0,"expiry"))
w=A.c(w+o+" "+t+" \xb7 expires "+m,j,j,j,j,j,j,A.o(j,j,q?C.ck:B.c,j,j,j,j,j,j,j,j,16,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
o=D.ea(D.c2(v.h(0,"premium")),!0,!1)
m=D.ea(D.c2(v.h(0,"cost")),!0,!1)
l=D.ea(D.c2(i.h(0,"spot")),!0,!1)
o=A.c("Premium "+o+" a share x 100 = "+m+"  \xb7  "+s+" "+l,j,j,j,j,j,j,A.o(j,j,q?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
m=i.h(0,"why")
B.d.u(p,A.a([w,B.bD,o,B.at,A.c("It fits: "+A.v(m==null?"":m)+". On a passing setup it would buy this one.",j,j,j,j,j,j,C.fQ7,j,j,j)],n))}else{w=i.h(0,"why")
p.push(A.c(A.v(w==null?"":w)+". It keeps checking every minute; the budget is never raised.",j,j,j,j,j,j,C.fVY,j,j,j))}if(r.length!==0)B.d.u(p,A.a([B.P,A.c("The $150 stepping, in order:",j,j,j,j,j,j,A.o(j,j,q?C.ck:B.c,j,j,j,j,j,j,j,j,12,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.at,new A.fp(new D.e3W(k,r,d),j)],n))
return k.wN(d,A.x(p,B.B,j,B.e,B.j,0,B.p))},
cHs(d,e){var w,v,u=this,t=null,s=x.g.a(e.h(0,"trades"))
if(s==null)s=B.bK
s=J.cJ(s,x.f)
s=A.ct(s,new D.e4f(),s.$ti.k("L.E"),x.P)
w=A.A(s,A.a1(s).k("L.E"))
s=d.a
v=A.a([A.c("Trades",t,t,t,t,t,t,A.o(t,t,s?C.ck:B.c,t,t,t,t,t,t,t,t,16,t,t,B.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.ak],x.p)
if(w.length===0)v.push(A.c("No trades yet. This system is picky: it only takes strong setups.",t,t,t,t,t,t,A.o(t,t,s?C.bS:C.bT,t,t,t,t,t,t,t,t,12.5,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
s=J.aJ(u.y?w:A.cF(w,0,A.ds(4,"count",x.S),A.U(w).c))
while(s.A())v.push(u.cHr(d,s.gN(s)))
s=w.length
if(s>4)v.push(A.at(A.bM(!1,A.c(u.y?"Show less":"Show all ("+s+")",t,t,t,t,t,t,t,t,t,t),t,t,!0,t,t,t,new D.e4g(u),t,t),t,t,t))
return u.wN(d,A.x(v,B.B,t,B.e,B.j,0,B.p))},
cHr(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="entryPrice",f=J.a2(a3),e=J.z(f.h(a3,"decision"),"would buy"),d=D.dB(f.h(a3,"details")),a0=x.f.b(d.h(0,"option"))?D.dB(d.h(0,"option")):h,a1=D.c2(d.h(0,"pnl"))
if(e)w=B.cl
else w=a1>=0?C.cC:C.d1
v=a0!=null
if(v){u=A.v(f.h(a3,"asset"))
t=D.ea(D.c2(a0.h(0,"strike")),!0,!1)
s=a0.h(0,"right")
r=u+" "+t+" "+A.v(s==null?"call":s)}else r=A.v(f.h(a3,"asset"))
if(e)q=v?"expires "+D.aQl(a0.h(0,"expiry"))+" \xb7 premium "+D.ea(D.c2(d.h(0,g)),!0,!1)+" x 100":"at "+D.ea(D.c2(d.h(0,g)),!0,!1)
else{v=D.ea(D.c2(d.h(0,g)),!0,!1)
u=D.ea(D.c2(d.h(0,"exitPrice")),!0,!1)
t=d.h(0,"heldMin")==null?"":B.h.a7(D.c2(d.h(0,"heldMin")),0)+" min \xb7 "
s=f.h(a3,"reason")
q=v+" to "+u+" \xb7 "+t+D.ijZ(J.m(s==null?"":s))}p=D.dB(d.h(0,"analysis"))
if(e){v=p.h(0,"why")
o=J.m(v==null?"":v)}else{v=d.h(0,"entryWhy")
o=J.m(v==null?"":v)}if(e)n=""
else{v=d.h(0,"result")
if(v==null)v=a1>0?"WIN":"LOSS"
n=J.m(v)}if(e)m=""
else{v=d.h(0,"lossText")
m=J.m(v==null?"":v)}v=o.length===0
u=v?h:new D.e4d(this,a2,r,e,p,m,n,o)
t=a2.a
s=t?C.oq:C.ol
l=w.j(0.14)
k=A.p(12)
l=A.r(h,A.W(e?K.R5:I.Ix,w,h,h,h,18),B.f,h,h,new A.q(l,h,h,k,h,h,B.o),h,36,h,h,h,h,h,36)
k=e?"Bought":"Sold"
k=A.c(k+" "+r,h,h,h,h,h,h,A.o(h,h,t?C.ck:B.c,h,h,h,h,h,h,h,h,13.5,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
j=x.p
k=A.a([k,A.c(q,h,2,B.a2,h,h,h,A.o(h,h,t?C.bS:C.bT,h,h,h,h,h,h,h,h,11.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],j)
if(m.length!==0)k.push(A.c(m,h,3,B.a2,h,h,h,C.aZI,h,h,h))
if(!v){v=e?"Why this trade: "+o:n+" \xb7 it was bought because: "+o
if(e)i=this.a.c==="options"?B.ax:B.av
else i=n==="WIN"?C.cC:C.d1
k.push(A.c(v,h,2,B.a2,h,h,h,A.o(h,h,i,h,h,h,h,h,h,h,h,11,h,h,B.Q,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h))}f=f.h(a3,"et_time")
f=J.m(f==null?"":f)
k.push(A.c(f,h,h,h,h,h,h,A.o(h,h,t?C.bS:C.bT,h,h,h,h,h,h,h,h,10.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))
f=A.E(A.x(k,B.B,h,B.e,B.j,0,B.p),1)
v=e?"-"+D.ea(D.c2(d.h(0,"amount")),!0,!1):"+"+D.ea(D.c2(d.h(0,"outValue")),!0,!1)
v=A.a([A.c(v,h,h,h,h,h,h,A.o(h,h,t?C.ck:B.c,h,h,h,h,h,h,h,h,13.5,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],j)
if(!e){k=D.ea(a1,!0,!0)
v.push(A.c(k,h,h,h,h,h,h,A.o(h,h,a1>=0?C.cC:C.d1,h,h,h,h,h,h,h,h,12,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))}if(e)v.push(A.c("put in",h,h,h,h,h,h,A.o(h,h,t?C.bS:C.bT,h,h,h,h,h,h,h,h,11,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))
return A.aM(!1,h,!0,A.r(h,A.B(A.a([l,B.ar,f,B.aa,A.x(v,B.dA,h,B.e,B.j,0,B.p)],j),B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(h,h,new A.bD(B.a1,B.a1,new A.az(s,1,B.r,-1),B.a1),h,h,h,B.o),h,h,h,h,B.wU,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,u,h,h,h,h,h,h,h)},
cBq(d,e,f){var w,v,u=null,t=x.g.a(f.h(0,"ranked"))
if(t==null)t=B.bK
t=J.cJ(t,x.f)
t=A.ct(t,new D.e4a(),t.$ti.k("L.E"),x.P)
w=A.A(t,A.a1(t).k("L.E"))
v=D.dB(f.h(0,"record"))
t=this.c
t.toString
A.cp(u,u,!0,u,new D.e4b(d,e,f,new D.e4c(),v,w),t,u,!0,!0,x.H)},
bDV(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="asset",j=m.z,i=m.e
i=j?i:A.cF(i,0,A.ds(4,"count",x.S),A.U(i).c).d1(0)
j=d.a
w=A.c("Activity",l,l,l,l,l,l,A.o(l,l,j?C.ck:B.c,l,l,l,l,l,l,l,l,16,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
v=x.p
w=A.a([A.B(A.a([w,B.b7,A.c("newest first",l,l,l,l,l,l,A.o(l,l,j?C.bS:C.bT,l,l,l,l,l,l,l,l,11,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],v),B.m,l,B.e,B.j,0,l,l),B.ak],v)
if(m.e.length===0)w.push(A.c("Nothing yet. Buys, sells and passing setups that were skipped show up here.",l,l,l,l,l,l,A.o(l,l,j?C.bS:C.bT,l,l,l,l,l,l,l,l,12.5,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l))
for(u=i.length,t=0;t<i.length;i.length===u||(0,A.H)(i),++t){s=i[t]
r=A.W(B.oF,j?C.bS:C.bT,l,l,l,7)
q=J.a2(s)
if(J.z(q.h(s,"kind"),"lesson"))p="Lesson"+(q.h(s,k)==null?"":" \xb7 "+A.v(q.h(s,k)))
else{p=q.h(s,"decision")
p=A.v(p==null?"":p)
p+=q.h(s,k)==null?"":" \xb7 "+A.v(q.h(s,k))}if(J.z(q.h(s,"kind"),"lesson"))o=m.a.c==="options"?B.ax:B.av
else o=j?C.ck:B.c
p=A.c(p,l,l,l,l,l,l,new A.I(!0,o,l,l,l,l,12.5,B.F,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)
o=q.h(s,"reason")
o=J.m(o==null?"":o)
n=j?C.bS:C.bT
p=A.x(A.a([p,A.c(o,l,l,l,l,l,l,new A.I(!0,n,l,l,l,l,11.5,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],v),B.B,l,B.e,B.j,0,B.p)
q=q.h(s,"et_time")
q=D.hiu(J.m(q==null?"":q))
o=j?C.bS:C.bT
w.push(new A.C(B.jZ,new A.c1(B.aK,B.e,B.j,B.B,l,B.p,l,0,A.a([new A.C(E.a1E,r,l),B.aa,new A.bz(1,B.b6,p,l),B.b9,A.c(q,l,l,l,l,l,l,new A.I(!0,o,l,l,l,l,10.5,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],v),l),l))}if(m.e.length>4)w.push(A.at(A.bM(!1,A.c(m.z?"Show less":"Show all",l,l,l,l,l,l,l,l,l,l),l,l,!0,l,l,l,new D.e3C(m),l,l),l,l,l))
return m.wN(d,A.x(w,B.B,l,B.e,B.j,0,B.p))},
cw6(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=x.g.a(e.h(0,"rules"))
if(l==null)l=B.bK
l=J.b9(l,new D.e41(),x.N)
w=A.A(l,l.$ti.k("ak.E"))
l=this.c
l.toString
l=A.Q(l).aGx(B.L)
v=d.a
u=A.c("The rules it follows",m,m,m,m,m,m,A.o(m,m,v?C.ck:B.c,m,m,m,m,m,m,m,m,15,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
t=x.p
s=A.a([],t)
for(r=w.length,q=0;q<w.length;w.length===r||(0,A.H)(w),++q){p=w[q]
o=this.a.c==="options"?B.ax:B.av
o=A.c("\u2022  ",m,m,m,m,m,m,new A.I(!0,o,m,m,m,m,m,B.u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m)
n=v?C.ck:B.c
s.push(new A.C(B.f7,new A.c1(B.aK,B.e,B.j,B.B,m,B.p,m,0,A.a([o,new A.bz(1,B.b6,A.c(p,m,m,m,m,m,m,new A.I(!0,n,m,m,m,m,12.5,m,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],t),m),m))}return this.wN(d,new A.nX(l,N.haW(m,s,B.af,m,m,m,!1,m,m,m,B.af,u),m))},
b2J(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hZ,t=A.p(20),s=e==null?w:e.j(0.5)
if(s==null)v=v?B.c:C.mV
else v=s
v=A.M(v,B.r,1)
s=A.a([new A.ad(0,B.I,d.gIq(),B.cH,14)],x.V)
return A.r(w,A.aI(!1,B.a4,!0,w,f,B.f,w,0,w,w,w,w,w,B.hC),B.f,w,w,new A.q(u,w,v,t,s,w,B.o),w,w,w,B.ed,B.bH,w,w,w)},
wN(d,e){return this.b2J(d,null,e)},
Rt(d,e,f){var w=null,v=f.j(0.12),u=A.p(16),t=A.M(f.j(0.45),B.r,1),s=A.W(B.QR,f,w,w,w,20)
return A.r(w,A.B(A.a([s,B.ar,A.E(A.c(e,w,w,w,w,w,w,A.o(w,w,d.a?C.ck:B.c,w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,B.ed,B.bg,w,w,w)},
Cl(d,e){var w=null,v=e.j(0.14),u=A.p(999)
return A.r(w,A.c(d,w,w,w,w,w,w,A.o(w,w,e,w,w,w,w,w,w,w,w,10,w,w,B.u,w,w,!0,w,0.5,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,B.f0,w,w,w)},
a0S(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hZ,t=A.M(v?B.c:C.mV,B.r,1)
return A.aI(!1,B.a4,!0,w,A.aM(!1,w,!0,A.r(w,A.W(e,v?C.ck:B.c,w,w,w,18),B.f,w,w,new A.q(w,w,t,w,w,w,B.a6),w,40,w,w,w,w,w,40),B.cA,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cA,w,w,B.aj)}}
D.aB1.prototype={
S(){return new D.beu()}}
D.beu.prototype={
a1(){this.a3()
this.d=A.dD(B.fN,new D.d9f(this))},
t(){var w=this.d
if(w!=null)w.a5(0)
this.a4()},
C(d){var w,v,u,t=null,s=this.a.c,r=s==null?t:s.by(new A.Y(Date.now(),0,!1))
if(r==null||r.a<0)w="0:00"
else{s=r.a
w=""+B.n.aq(s,6e7)+":"+B.a.b3(B.n.v(B.n.F(B.n.aq(s,1e6),60)),2,"0")}v=this.a.d
s=v.j(0.14)
u=A.p(999)
return A.r(t,A.c("closes in "+w+" at most",t,t,t,t,t,t,A.o(t,t,v,t,t,t,t,t,t,t,t,10,t,t,B.u,t,t,!0,t,0.5,t,t,t,t,t,t),t,t,t),B.f,t,t,new A.q(s,t,t,u,t,t,B.o),t,t,t,t,B.f0,t,t,t)}}
D.aK9.prototype={
S(){return new D.buZ()}}
D.buZ.prototype={
a1(){this.a3()
this.d=A.dD(B.fN,new D.f9S(this))},
t(){var w=this.d
if(w!=null)w.a5(0)
this.a4()},
C(a1){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=new A.Y(Date.now(),0,!1).ac(),k=n.a.c.ac().bO(3e8),j=n.a,i=j.d.ac(),h=B.n.aq(i.by(j.c.ac()).a,6e7),g=j.e?C.cC:C.d1,f=l.ca(k),e=l.ca(i),d=A.am2(A.bK(l),A.bU(l),A.c7(l),A.d5(l),A.fJ(l),0,0,0).bO(6e7).by(l),a0=B.n.aq(d.a,1e6)>=45
if(e){w="Being graded now: WIN if the price finished "+(n.a.e?"higher":"lower")+"."
v="SIGNAL CLOSED"}else if(f){v="TOO LATE TO ENTER"
w="The 5-minute entry window has passed. Wait for the next signal: entering an old signal is how money is lost."}else{if(a0)v=(n.a.e?"BUY":"SELL")+" NOW"
else v="Enter in "+D.f9P(d)
w="Entry window closes in "+D.f9P(k.by(l))+" \xb7 enter at the start of a minute."}j=new D.f9Q()
u=!f
t=!u||e?B.ao:g
s=A.p(14)
r=A.a([new A.ad(0,B.I,(!u||e?B.w:g).j(0.25),B.cZ,12)],x.V)
q=A.c(v,m,m,m,m,m,m,A.o(m,m,B.c,m,m,m,m,m,m,m,F.Ai,a0&&u&&!e?26:22,m,m,B.u,m,m,!0,m,0.6,m,m,m,m,m,m),B.K,m,m)
p=A.c(w,m,m,m,m,m,m,C.fJB,B.K,m,m)
o=j.$2("Trade for",""+h+" min")
u=x.p
return A.r(m,A.x(A.a([q,B.bD,p,B.P,A.B(A.a([o,B.b9,j.$2("Entry window",f?"closed":D.f9P(k.by(l))),B.b9,j.$2("Signal closes in",D.f9P(i.by(l)))],u),B.m,m,B.e,B.j,0,m,m)],u),B.m,m,B.e,B.j,0,B.p),B.f,m,m,new A.q(t,m,m,s,r,m,B.o),m,m,m,m,B.bg,m,m,1/0)}}
D.aCm.prototype={
S(){return new D.bhm()}}
D.bhm.prototype={
a1(){this.a3()
this.d=A.dD(B.fN,new D.di9(this))},
t(){var w=this.d
if(w!=null)w.a5(0)
this.a4()},
C(d){var w=null,v=this.a.c*60,u=B.n.F(B.n.aq(new A.Y(Date.now(),0,!1).ac().a,1000),v),t=u<15,s=v-u,r=t?"ENTER NOW":"Enter in "+B.n.aq(s,60)+":"+B.a.b3(B.n.v(B.n.F(s,60)),2,"0"),q=t?B.c:B.c.j(0.18),p=A.p(999),o=t?B.hy:B.n3
o=A.W(o,t?B.w:B.c,w,w,w,20)
return A.db(w,A.B(A.a([o,B.b9,A.c(r,w,w,w,w,w,w,A.o(w,w,t?B.w:B.c,w,w,w,w,w,w,w,F.Ai,22,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w),w,w,B.b4,new A.q(q,w,w,p,w,w,B.o),B.ig,w,w,w,w,B.HM,w,w,w)}}
D.cH.prototype={}
D.ut.prototype={}
D.XP.prototype={
S(){var w,v,u,t=null,s=x.N,r=x.z
r=A.J(["done",A.a([],x.s),"lessons",A.S(s,r)],s,r)
s=$.hfW
w=$.aA()
v=A.lV(0,t,t)
u=A.a([],x.t)
return new D.aH0(r,new A.aw(new A.bi(s,B.b8,B.aN),w),v,u,new A.aw(B.az,w),B.cz,B.M,t,t)}}
D.a_M.prototype={}
D.aH0.prototype={
gLA(){var w,v=this,u=v.d
if(u===$){v.a.toString
w=A.acE(null,0,3,v)
v.d!==$&&A.bE()
v.d=w
u=w}return u},
gKm(){var w=x.g.a(this.x.h(0,"done"))
if(w==null)w=B.bK
return J.b9(w,new D.eBq(),x.N).fI(0)},
a1(){var w,v,u,t=this
t.a3()
w=t.e=t.a.c
v=w==null
t.y=!v
t.ay=D.eC8(v?null:J.t(w,"fx"))
w=t.a.c
u=D.eC8(w==null?null:J.t(w,"markets"))
if(u.length!==0)t.f=u
t.r=new A.Y(Date.now(),0,!1)
t.gLA().aV(0,new D.eCe(t))
$.aLG=$.aLG+1
t.at.aV(0,new D.eCf(t))
if($.DL.length!==0||$.ahh)t.aCz()
if(!t.a.d){t.a0R()
t.Ru()
A.T8().bD(new D.eCg(t),x.H)
t.w=A.dD(B.h3,new D.eCh(t))}},
t(){var w,v=this,u=v.w
if(u!=null)u.a5(0)
u=v.as
if(u!=null)u.a5(0)
v.gLA().t()
u=v.cy
w=$.aA()
u.W$=w
u.V$=0
u=v.at
u.W$=w
u.V$=0
v.ax.t()
D.hzF()
v.bAx()},
a0R(){return this.c5K()},
c5K(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a0R=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g={}
g.a=null
t=4
w=7
return A.b(A.aB(),$async$a0R)
case 7:q=e
p=A.aZ(J.t(q.a,"ngmy_signal_grid_academy_v2"))
n=p!=null?g.a=A.a4(x.f.a(B.R.aM(0,p,null)),x.N,x.z):null
o=q.nT("ngmy_signal_grid_lessons_done")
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
return A.b(A.fC(A.J(["action","paLearnGet"],n,m),!1,!1,!1,!1,B.h3),$async$a0R)
case 8:k=e
if(r.c==null){w=1
break}j=k==null?null:J.t(k,"progress")
i=x.f
if(i.b(j)){k.toString
h=A.a4(i.a(J.t(k,"progress")),n,m)}else h=null
r.l(new D.eBL(g,r,k,h))
if(h==null&&g.a!=null)r.aCq()
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$a0R,v)},
aCq(){var w=this.as
if(w!=null)w.a5(0)
this.as=A.cG(S.CK,new D.eBU(this))},
ae3(d){return this.c4S(d)},
c4S(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$ae3=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.d.cD(C.E4,new D.eBt(u))
u.l(new D.eBu(u,d))
u.aCq()
t=B.d.cD(C.E4,new D.eBv(u))
w=!r&&t&&u.c!=null?2:3
break
case 2:s=u.c
s.toString
w=4
return A.b(A.cp(null,null,!0,null,new D.eBw(u),s,null,!0,!0,x.H),$async$ae3)
case 4:case 3:return A.h(null,v)}})
return A.i($async$ae3,v)},
Ru(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Ru=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.fC(A.J(["action","paSignals"],x.N,x.z),!1,!1,!1,!1,B.wR),$async$Ru)
case 3:r=e
if(t.c==null||r==null||!J.z(J.t(r,"ok"),!0)){w=1
break}s=J.a2(r)
t.l(new D.eBT(t,D.eC8(s.h(r,"fx")),D.eC8(s.h(r,"markets")),r))
case 1:return A.h(u,v)}})
return A.i($async$Ru,v)},
gatj(){var w=A.A(this.gz2(),x.P)
B.d.u(w,this.ay)
return w},
gz2(){var w=this.f
if(w==null){w=this.e
w=D.fwl(D.dB(D.dB(w==null?null:J.t(w,"state")).h(0,"snapshot")))}return w},
gcCs(){var w=this.gz2(),v=A.U(w).k("X<1>"),u=A.A(new A.X(w,new D.eC6(),v),v.k("L.E"))
if(u.length===0)return this.gz2().length===0?null:B.d.gH(this.gz2())
B.d.b_(u,new D.eC7())
return B.d.gH(u)},
c5o(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=" dollars. It sells at +50 or -50 dollars.",a1=e.e,a2=D.dB(a1==null?d:J.t(a1,"state"))
a1=x.f
w=a1.b(a2.h(0,"shadow"))?D.dB(a2.h(0,"shadow")):d
v=e.e
u=D.dB(v==null?d:J.t(v,"today"))
v=e.e
t=D.dB(v==null?d:J.t(v,"record"))
v=e.dy
if(!(v.length!==0)){v=e.e
v=v==null?d:J.t(v,"nowEt")
if(v==null)v="unknown"}v="LIVE DATA from the NGMY paper trading agent (Eastern Time now: "+A.v(v)+"):\n"
if(e.e!=null){s=J.z(a2.h(0,"enabled"),!0)?"running":"stopped"
r=J.z(a2.h(0,"brakePaused"),!0)?", paused by the 25 dollar brake":""
q=D.ea(D.c2(a2.h(0,"totalPnl")),!0,!0)
p=D.ea(D.c2(u.h(0,"day_pnl")),!0,!0)
o=t.h(0,"wins")
o=A.v(o==null?0:o)
n=t.h(0,"losses")
v+="Agent: "+s+r+". P/L all time "+q+", today "+p+", wins "+o+", losses "+A.v(n==null?0:n)+".\n"}if(e.e==null)a1=v
else if(w!=null){m=D.c2(J.t(B.d.dt(e.gz2(),new D.eBz(w),new D.eBA()),"price"))
l=D.c2(w.h(0,"entryPrice"))
k=a1.b(w.h(0,"option"))?D.dB(w.h(0,"option")):d
a1=e.e
j=D.dB(D.dB(D.dB(a1==null?d:J.t(a1,"state")).h(0,"snapshot")).h(0,"held"))
i=j.h(0,"pnl")==null?d:D.c2(j.h(0,"pnl"))
h=i==null?"unknown":B.h.a7(i,2)
a1=v+((k!=null?"Open trade: 1 SPY call option, strike "+B.h.a7(D.c2(k.h(0,"strike")),0)+", expires "+A.v(k.h(0,"expiry"))+", premium paid "+B.h.a7(l,2)+" a share ("+B.h.a7(D.c2(k.h(0,"cost")),2)+" dollars). Win or loss now: "+h+a0:"Open trade: "+A.v(w.h(0,"symbol"))+", bought at "+B.h.a7(l,2)+", now "+B.h.a7(m,2)+". Win or loss now: "+h+a0)+"\n")}else a1=v+"No open trade.\n"
g=new D.eBB()
a1+="Agent markets (5-minute candles; fast line = 9-candle average, slow = 21-candle average; strength 0 bearish to 100 bullish):\n"
for(v=e.gz2(),s=v.length,f=0;f<v.length;v.length===s||(0,A.H)(v),++f)a1+=A.v(g.$1(v[f]))+"\n"
v=e.ay
s=v.length
if(s!==0){a1+="Forex pairs (real interbank prices, 1-minute candles, signals only; the agent does not trade them; OTC prices at brokers differ):\n"
for(f=0;f<v.length;v.length===s||(0,A.H)(v),++f)a1+=A.v(g.$1(v[f]))+"\n"}return a1.charCodeAt(0)==0?a1:a1},
Kl(d){return this.bGh(d)},
bGh(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Kl=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d)
if(j.length===0||$.ahh){w=1
break}t.at.bQ(0,B.cx)
t.l(new D.eBm(t,j))
t.aCz()
s=$.DL.length
if(s>1){s=B.d.dj($.DL,Math.max(0,s-9),s-1)
r=new A.O(s,new D.eBn(),A.U(s).k("O<1,n>")).aJ(0,"\n")}else r=""
s=t.e
s=s==null?null:J.t(s,"rules")
x.g.a(s)
if(s==null)s=t.dx
q=x.N
p=J.b9(s,new D.eBo(),q).aJ(0,"\n")
s=t.c5o()
o=r.length===0?"":"\nCONVERSATION SO FAR:\n"+r+"\n"
n=$.fiu
w=t.a.d?3:5
break
case 3:m="Preview mode: the tutor answers here using the live readings."
w=4
break
case 5:w=6
return A.b(A.fC(A.J(["action","chat","prompt",'You are the NGMY Signal Grid trading tutor. You teach a complete beginner how trading works, using the live market data and the rules of the NGMY paper trading agent below.\nHow to answer:\n- Plain, friendly, simple English. Short sentences. No jargon without explaining it. Usually under 170 words.\n- When the question is about a market or "right now", use the LIVE DATA and quote the real numbers (price, trend, strength, RSI, last hour), then explain what they mean and what the agent\'s rules say.\n- Say clearly whether a market looks bullish, bearish or sideways and why, and what would need to happen for a buy or sell signal under the agent\'s rules.\n- This is practice. You may explain what the rules signal, but never promise profit, never say a price will surely go up or down, and never tell the student to trade real or borrowed money. Remind them briefly when it fits that signals can fail and the stop loss keeps losses small.\n- No markdown headings or tables. You may use short lines starting with "- ".\n\nAGENT RULES:\n'+p+"\n\n"+s+"\n"+o+"\nStudent: "+j+"\nTutor:"],q,x.z),!1,!1,!1,!1,B.nG),$async$Kl)
case 6:l=f
s=l==null
if(s)k=null
else{q=J.t(l,"text")
q=q==null?null:B.a.i(J.m(q))
k=q}if(k==null)k=""
if(k.length!==0){s=A.aE(k,"**","")
q=A.af("^#+\\s*",!0,!1,!0,!1)
m=A.aE(s,q,"")}else{s=s?null:J.t(l,"error")
m=J.m(s==null?"The tutor could not answer just now. Please try again.":s)}case 4:if(n!==$.fiu){w=1
break}$.DL.push(new D.a_M(!1,m))
$.ahh=!1
if(t.c==null){w=1
break}t.l(new D.eBp())
t.aCz()
case 1:return A.h(u,v)}})
return A.i($async$Kl,v)},
aCz(){$.aV.ry$.push(new D.eBV(this))},
aQI(d){this.gLA().Cw(2)
this.Kl(d)},
C(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(a0).ax.a===B.da,f=new D.Rv(g),e=g?C.rQ:C.rP,d=g?C.rQ:C.rP
d=A.a([d,g?C.Of:C.O7],x.O)
w=i.a0S(f,B.eS,new D.eCa(a0))
v=A.c("Trading Academy",h,h,h,h,h,h,A.o(h,h,g?C.ck:B.c,h,h,h,h,h,h,h,h,17,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
u=x.p
v=A.B(A.a([w,B.ar,A.E(A.x(A.a([v,A.c("Lessons, live signals and a tutor",h,h,h,h,h,h,A.o(h,h,g?C.bS:C.bT,h,h,h,h,h,h,h,h,11.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],u),B.B,h,B.e,B.j,0,B.p),1),A.r(h,C.fu7,B.f,h,h,new A.q(C.cC.j(0.14),h,h,A.p(999),h,h,B.o),h,h,h,h,B.hi,h,h,h)],u),B.m,h,B.e,B.j,0,h,h)
w=g?C.On:C.Ob
t=A.p(999)
s=A.a([],u)
for(r=[C.fjD,C.fhQ,C.fiz],q=r.length,p=0;p<q;++p){o={}
n=r[p]
o.a=null
o.a=n.a
m=i.gLA().d===o.a
if(m)l=g?C.mN:B.c
else l=B.L
k=new A.aL(999,999)
if(m)j=g?B.c:C.mN
else j=g?C.bS:C.bT
j=A.W(n.c,j,h,h,h,15)
if(m)m=g?B.c:C.mN
else m=g?C.bS:C.bT
s.push(new A.bz(1,B.b6,A.ax(h,A.db(h,new A.c1(B.aK,B.bb,B.j,B.m,h,B.p,h,0,A.a([j,B.eh,new A.cZ(1,B.c8,A.c(n.b,h,h,B.a2,h,h,h,new A.I(!0,m,h,h,h,h,12.5,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h),h)],u),h),h,h,B.b4,new A.q(l,h,h,new A.bb(k,k,k,k),h,h,B.o),B.a4,h,h,h,h,B.wU,h,h,h),B.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new D.eCb(o,i),h,h,h,h,h,h,!1,B.a3),h))}g=A.r(h,A.B(s,B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(w,h,h,t,h,h,B.o),h,h,h,h,B.ex,h,h,h)
w=i.gLA()
return A.cd(h,e,A.r(h,A.bo(!0,A.x(A.a([new A.C(C.bGW,v,h),new A.C(B.aop,g,h),A.E(A.ba4(A.a([i.c4W(f),i.cBx(f),i.bGn(f)],u),w,h),1)],u),B.m,h,B.e,B.j,0,B.p),!0,!1,B.af,!0,!0),B.f,h,h,new A.q(h,h,h,h,h,new A.ab(B.aY,B.b0,B.x,d,h,h),B.o),h,h,h,h,h,h,h,h),h,!1,!1,h,h)},
a0S(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hZ,t=A.M(v?B.c:C.mV,B.r,1)
return A.aI(!1,B.a4,!0,w,A.aM(!1,w,!0,A.r(w,A.W(e,v?C.ck:B.c,w,w,w,18),B.f,w,w,new A.q(w,w,t,w,w,w,B.a6),w,40,w,w,w,w,w,40),B.cA,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cA,w,w,B.aj)},
c4W(d){var w,v=null,u=new A.X(C.E4,new D.eBy(this),x.E).gI(0),t=A.p(24),s=x.p
s=A.a([A.r(v,A.x(A.a([C.hiW,B.at,C.h0p,B.ay,A.bB(A.p(9),A.kn(B.c.j(0.18),v,v,8,v,u/10,B.af8),B.ap),B.ak,A.c(""+u+" of 10 lessons done",v,v,v,v,v,v,G.aYt,v,v,v)],s),B.B,v,B.e,B.j,0,B.p),B.f,v,v,new A.q(v,v,v,t,v,C.cdU,B.o),v,v,v,v,B.f8,v,v,v),B.ay],s)
for(w=0;w<10;++w)s.push(this.c4U(d,w))
s.push(B.ak)
s.push(A.c("Practice only, no real money. Signals and lessons are for learning; markets can always surprise.",v,v,v,v,v,v,A.o(v,v,d.a?C.bS:C.bT,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),B.K,v,v))
return A.cj(s,v,v,B.a24,v,v,B.ah,!1)},
c4U(d,e){var w,v,u,t=null,s=C.E4[e],r=this.gKm().q(0,s.a),q=d.a,p=q?B.c.j(0.92):C.hZ,o=A.p(20),n=A.M(q?B.c:C.mV,B.r,1),m=A.a([new A.ad(0,B.I,d.gIq(),B.hU,14)],x.V),l=A.p(15)
l=A.r(t,A.W(s.e,B.c,t,t,t,t),B.f,t,t,new A.q(s.f,t,t,l,t,t,B.o),t,46,t,t,t,t,t,46)
w=A.c("Lesson "+(e+1)+" \xb7 "+s.d+" min",t,t,t,t,t,t,A.o(t,t,q?C.bS:C.bT,t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
v=A.c(s.b,t,t,t,t,t,t,A.o(t,t,q?C.ck:B.c,t,t,t,t,t,t,t,t,15,t,t,B.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
v=A.E(A.x(A.a([w,v,A.c(s.c,t,t,t,t,t,t,A.o(t,t,q?C.bS:C.bT,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.j,0,B.p),1)
w=r?B.e5:B.eT
if(r)q=C.cC
else q=q?C.bS:C.bT
return A.ax(t,A.r(t,A.B(A.a([l,B.bc,v,A.W(w,q,t,t,t,t)],u),B.m,t,B.e,B.j,0,t,t),B.f,t,t,new A.q(p,t,n,o,m,t,B.o),t,t,t,B.d7,B.bH,t,t,t),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new D.eBx(this,s),t,t,t,t,t,t,!1,B.a3)},
cjV(d){var w=this.c
w.toString
A.a8(w,!1).cg(A.ek(new D.eBR(this,d),!1,null,x.H))},
c5q(c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this,b7=null,b8="reading",b9="rsi",c0=b6.gcCs()
if(c0==null)return A.c("Live example appears once the markets have loaded.",b7,b7,b7,b7,b7,b7,A.o(b7,b7,c1.a?C.bS:C.bT,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,!0,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7)
w=J.a2(c0)
v=J.m(w.h(c0,"asset"))
u=D.bEk(c0)
t=D.dB(w.h(c0,b8))
s=D.c2(w.h(c0,"price"))
r=new D.eBC(u,c1,s)
q=new D.eBK(c1)
switch(c2){case"basics":p=u.length!==0?D.c2(J.t(B.d.gH(u),"c")):s
o=p===0?100:100*s/p
w=q.$1("Right now "+v+" is "+D.ea(s,!0,!1)+". About 4 hours ago it was "+D.ea(p,!0,!1)+".")
n=D.ea(o,!0,!1)
m=o>=100?"a win of":"a loss of"
return A.x(A.a([w,B.P,q.$1("If you had put $100 into "+v+" then, it would be worth "+n+" now: "+m+" "+D.ea(Math.abs(o-100),!0,!1)+". That difference is your profit or loss.")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"candles":l=u.length!==0?B.d.gak(u):A.S(x.N,x.z)
w=J.a2(l)
n=D.c2(w.h(l,"c"))
m=D.c2(w.h(l,"o"))
k=r.$2$last$lines(24,!1)
j=D.ea(D.c2(w.h(l,"o")),!0,!1)
i=D.ea(D.c2(w.h(l,"c")),!0,!1)
n=n>=m?"GREEN: buyers won those 5 minutes":"YELLOW: sellers won those 5 minutes"
return A.x(A.a([k,B.P,q.$1("The last finished "+v+" candle opened at "+j+" and closed at "+i+", so it is "+n+". Its high was "+D.ea(D.c2(w.h(l,"h")),!0,!1)+" and its low "+D.ea(D.c2(w.h(l,"l")),!0,!1)+".")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"trend":w=x.N
h=A.S(w,x.S)
for(n=b6.gz2(),m=n.length,k=x.z,j=x.f,g=0;g<n.length;n.length===m||(0,A.H)(n),++g){i=J.t(n[g],b8)
i=(j.b(i)?A.a4(i,w,k):A.S(w,k)).h(0,"bias")
f=J.m(i==null?"unknown":i)
i=h.h(0,f)
h.n(0,f,(i==null?0:i)+1)}w=r.$0()
n=t.h(0,"bias")
n=J.m(n==null?"unknown":n)
m=h.h(0,"bullish")
if(m==null)m=0
k=h.h(0,"bearish")
if(k==null)k=0
j=h.h(0,"sideways")
if(j==null)j=0
return A.x(A.a([w,B.P,q.$1(v+" is "+n.toUpperCase()+" right now. Across the markets:"+m+" bullish, "+k+" bearish, "+j+" sideways.")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"ma":e=D.c2(w.h(c0,"fast"))
d=D.c2(w.h(c0,"slow"))
w=r.$0()
n=D.ea(e,!0,!1)
m=D.ea(d,!0,!1)
k=e>=d
j=k?"ABOVE":"BELOW"
k=k?"UP":"DOWN"
return A.x(A.a([w,B.P,q.$1("On "+v+" the pink fast line is at "+n+" and the purple slow line at "+m+". The fast line is "+j+" the slow line, so the short-term trend is "+k+".")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"cross":w=b6.gz2()
n=A.U(w)
m=n.k("cR<1,@>")
a0=A.A(new A.cR(new A.X(w,new D.eBD(),n.k("X<1>")),new D.eBE(),m),m.k("L.E"))
w=b6.gz2()
n=A.U(w)
m=n.k("cR<1,@>")
a1=A.A(new A.cR(new A.X(w,new D.eBF(),n.k("X<1>")),new D.eBG(),m),m.k("L.E"))
w=r.$0()
if(a0.length!==0)n="Fresh BUY crosses right now: "+B.d.aJ(a0,", ")+". On its next automatic check the agent would buy if it holds nothing and it is the market traded today."
else n="No fresh buy cross in any open market right now. "+(a1.length!==0?"Fresh sell crosses: "+B.d.aJ(a1,", ")+". ":"")+"The agent simply waits; no signal means no trade."
return A.x(A.a([w,B.P,q.$1(n)],x.p),B.B,b7,B.e,B.j,0,B.p)
case"rsi":w=b6.gz2()
n=A.U(w).k("X<1>")
a2=A.A(new A.X(w,new D.eBH(),n),n.k("L.E"))
w=x.p
n=A.a([],w)
for(m=a2.length,k=c1.a,j=x.N,i=x.z,a3=x.f,a4=x.c,g=0;g<a2.length;a2.length===m||(0,A.H)(a2),++g){a5=a2[g]
a6=J.a2(a5)
a7=J.m(a6.h(a5,"asset"))
a8=k?C.ck:B.c
a7=A.c(a7,b7,b7,b7,b7,b7,b7,new A.I(!0,a8,b7,b7,b7,b7,12,B.F,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7)
a8=new A.aL(9,9)
a9=a6.h(a5,b8)
a9=(a3.b(a9)?A.a4(a9,j,i):A.S(j,i)).h(0,b9)
if(!(typeof a9=="number")){a9=A.cK(A.v(a9==null?"":a9))
if(a9==null)a9=0}b0=k?C.On:C.Ob
b1=a6.h(a5,b8)
b1=(a3.b(b1)?A.a4(b1,j,i):A.S(j,i)).h(0,b9)
if(!(typeof b1=="number")){b1=A.cK(A.v(b1==null?"":b1))
if(b1==null)b1=0}if(b1>=70)b1=C.d1
else{b1=a6.h(a5,b8)
b1=(a3.b(b1)?A.a4(b1,j,i):A.S(j,i)).h(0,b9)
if(!(typeof b1=="number")){b1=A.cK(A.v(b1==null?"":b1))
if(b1==null)b1=0}b1=b1<=30?B.cD:C.cC}b1=A.kn(b0,b7,b7,8,b7,a9/100,new A.ln(b1,a4))
a6=a6.h(a5,b8)
a6=(a3.b(a6)?A.a4(a6,j,i):A.S(j,i)).h(0,b9)
if(!(typeof a6=="number")){a6=A.cK(A.v(a6==null?"":a6))
if(a6==null)a6=0}a6=B.h.a7(a6,0)
a9=k?C.ck:B.c
n.push(new A.C(B.cw,new A.c1(B.aK,B.e,B.j,B.m,b7,B.p,b7,0,A.a([new A.a6(70,b7,a7,b7),new A.bz(1,B.b6,new A.mW(new A.bb(a8,a8,a8,a8),B.ap,b1,b7),b7),B.aa,new A.a6(26,b7,A.c(a6,b7,b7,b7,b7,b7,b7,new A.I(!0,a9,b7,b7,b7,b7,12,B.F,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7),b7)],w),b7),b7))}n.push(q.$1("Red bars are above 70 (stretched), blue below 30 (oversold), green in between (healthy)."))
return A.x(n,B.B,b7,B.e,B.j,0,B.p)
case"risk":return A.x(A.a([q.$1("Every agent trade is about $100 (of a stock on weekdays, of a coin on weekends). "+v+" is "+D.ea(s,!0,!1)+" right now."),B.ak,q.$1("- Take profit: it sells when the trade is up $50"),q.$1("- Stop loss: it sells when the trade is down $50"),B.ak,q.$1("Win 5 and lose 5 of 10 trades: 5 x 50 - 5 x 50 = $0.00. That is break even. Win 6 of 10 and you are up $100.")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"brakes":w=b6.e
if(w==null)return q.$1('Try it yourself: before your next practice day, write down "I stop after losing $50 today". If three trades in a row lose, close the app and come back tomorrow. That is exactly what the agent does.')
b2=D.dB(J.t(w,"state"))
w=b6.e
w=D.ea(D.c2(D.dB(w==null?b7:J.t(w,"today")).h(0,"day_pnl")),!0,!0)
n=D.ea(D.c2(b2.h(0,"totalPnl")),!0,!0)
m=J.z(b2.h(0,"brakePaused"),!0)?"The brake is ON right now.":"Both brakes are off, it can keep trading."
return q.$1("Today the agent is at "+w+" (the daily stop is -$50) and "+n+" all time (the brake is -$100)."+m)
case"hours":if(b6.f!=null)b3=b6.fr
else{w=b6.e
b3=J.z(D.dB(w==null?b7:J.t(w,"market")).h(0,"stockOpen"),!0)}b4=B.d.aS(b6.ay,new D.eBI())
w=b3?"OPEN":"CLOSED"
n=b4?"OPEN":"CLOSED"
return q.$1("Right now the US stock market is "+w+", the forex market is "+n+", and crypto is open, as always.")
case"practice":w=b6.e
if(w==null){w=b6.gatj()
return q.$1("Right now "+new A.X(w,new D.eBJ(),A.U(w).k("X<1>")).gI(0)+" of "+b6.gatj().length+" markets have signals that worked at least half the time lately. That is why a journal and many trades matter: some markets suit a method, others do not.")}b5=D.dB(J.t(w,"record"))
w=b5.h(0,"trades")
w=A.v(w==null?0:w)
n=b5.h(0,"wins")
n=A.v(n==null?0:n)
m=b5.h(0,"losses")
return q.$1("The agent journal so far: "+w+" finished trades, "+n+" wins and "+A.v(m==null?0:m)+" losses. Keep watching until there are at least 20 before judging it.")}return B.bL},
cBx(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=B.a.i(g.ch),d=g.gatj(),a0=A.U(d).k("X<1>"),a1=A.A(new A.X(d,new D.eC_(g,e.toLowerCase()),a0),a0.k("L.E"))
B.d.b_(a1,new D.eC0())
w=g.db
if(g.r==null)v=0
else{e=Date.now()
u=g.r
u.toString
v=B.n.aq(new A.Y(e,0,!1).by(u).a,1e6)}if(v<20)t="just now"
else t=v<60?""+v+" s ago":""+B.n.aq(v,60)+" min ago"
e=x.p
u=A.a([],e)
for(s=a2.a,r=0;r<4;++r){q=C.d5Q[r]
if(g.cx===q)p=s?C.mN:B.c
else p=s?B.c.j(0.92):C.hZ
o=new A.aL(999,999)
n=new A.az(s?C.oq:C.ol,1,B.r,-1)
m=q==="All"?"All "+d.length:q+" "+new A.X(d,new D.eC1(q),a0).gI(0)
if(g.cx===q)l=s?B.c:C.mN
else l=s?C.ck:B.c
B.d.u(u,A.a([A.ax(f,A.r(f,A.c(m,f,f,f,f,f,f,new A.I(!0,l,f,f,f,f,12,B.F,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.q(p,f,new A.bD(n,n,n,n),new A.bb(o,o,o,o),f,f,B.o),f,f,f,f,C.bH3,f,f,f),B.y,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new D.eC2(g,q),f,f,f,f,f,f,!1,B.a3),B.b9],e))}a0=A.E(A.cf(A.B(u,B.m,f,B.e,B.j,0,f,f),B.t,f,B.y,f,f,f,f,f,B.aK),1)
u=g.CW?B.cF:B.eH
u=A.a([A.B(A.a([a0,B.b9,g.a0S(a2,u,new D.eC3(g))],e),B.m,f,B.e,B.j,0,f,f)],e)
if(g.CW){a0=A.o(f,f,s?C.ck:B.c,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f)
p=A.o(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,13,f,f,f,f,f,!0,f,f,f,f,f,f,f,f)
o=A.W(B.eH,s?C.bS:C.bT,f,f,f,f)
m=s?B.c.j(0.92):C.hZ
l=A.p(999)
k=s?C.oq:C.ol
j=A.p(999)
i=s?C.oq:C.ol
B.d.u(u,A.a([B.Y,A.aQ(f,B.M,!0,f,!0,B.t,f,A.aS(),g.cy,f,f,f,f,f,2,A.bC(f,new A.b8(4,l,new A.az(k,1,B.r,-1)),f,B.fo,f,f,f,f,!0,new A.b8(4,j,new A.az(i,1,B.r,-1)),f,f,f,f,f,m,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,p,"Search a market, for example EUR/USD, GBP or Bitcoin",f,f,f,f,f,f,f,f,f,!0,!0,!1,f,o,f,f,f,f,f,f,f,f,f,f,f,f),B.y,!0,f,!0,f,!1,f,B.am,f,f,f,f,f,f,f,f,f,1,f,f,!1,"\u2022",f,new D.eC4(g),f,f,f,!1,f,f,!1,f,!0,f,B.ag,f,f,f,f,f,f,f,f,f,f,f,a0,!0,B.a8,f,B.as,f,f,f,f)],e))}u.push(B.ad)
u.push(g.bF5(a2))
if(J.z(w.h(0,"paused"),!0)){a0=w.h(0,"pauseReason")
a0=A.v(a0==null?"Record too weak \u2014 signals paused until the pattern improves.":a0)
p=B.h.M(D.c2(w.h(0,"paperStreak")))
o=w.h(0,"liftStreak")
u.push(new A.C(B.kr,A.c(a0+" ("+p+" of "+B.h.M(D.c2(o==null?10:o))+" paper wins in a row to lift it)",f,f,f,f,f,f,C.fPg,B.K,f,f),f))}u.push(B.P)
u.push(A.B(A.a([C.c0w,B.eh,new A.cZ(1,B.c8,A.c("Live confirmations \xb7 updated "+t+" \xb7 signals are only given at the 30-minute checks",f,f,f,f,f,f,A.o(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,11,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),B.K,f,f),f)],e),B.m,f,B.bb,B.j,0,f,f))
u.push(B.ad)
if(d.length===0)u.push(A.c("Loading the markets...",f,f,f,f,f,f,A.o(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
if(d.length!==0&&a1.length===0){e=g.ch
u.push(A.at(A.c('No market matches "'+e+'".',f,f,f,f,f,f,A.o(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),f,f,f))}for(e=a1.length,r=0;r<a1.length;a1.length===e||(0,A.H)(a1),++r){h=a1[r]
u.push(D.hEz(a2,h,!1,new D.eC5(g,h)))}u.push(g.cBv(a2))
u.push(A.c("Signals are opinions from price patterns, not guarantees. Even strong signals lose. Signals only: nothing is ever traded here.",f,f,f,f,f,f,A.o(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,11,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),B.K,f,f))
return A.PX(A.cj(u,f,f,B.a24,f,f,B.ah,!1),f,g.gceB())},
cBv(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="direction",d="graded",a0="exit_price",a1="move_pct",a2=x.g.a(this.db.h(0,"history"))
if(a2==null)a2=B.bK
a2=J.cJ(a2,x.f)
a2=A.ct(a2,new D.eBW(),a2.$ti.k("L.E"),x.P)
w=A.A(a2,A.a1(a2).k("L.E"))
a2=a3.a
v=a2?B.c.j(0.92):C.hZ
u=A.p(20)
t=A.M(a2?B.c:C.mV,B.r,1)
s=A.c("Signal history",f,f,f,f,f,f,A.o(f,f,a2?C.ck:B.c,f,f,f,f,f,f,f,f,15,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
r=x.p
s=A.a([s,B.at,A.c("Every STRONG signal, graded at its 30-minute expiry: did the price finish its way? The record is the record.",f,f,f,f,f,f,A.o(f,f,a2?C.bS:C.bT,f,f,f,f,f,f,f,f,11.5,f,f,f,f,1.3,!0,f,f,f,f,f,f,f,f),f,f,f),B.P],r)
if(w.length===0)s.push(A.c("No STRONG signals yet. Zero signals is a correct outcome when the confirmations do not all agree.",f,f,f,f,f,f,A.o(f,f,a2?C.bS:C.bT,f,f,f,f,f,f,f,f,12.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
for(q=w.length,p=0;p<w.length;w.length===q||(0,A.H)(w),++p){o=w[p]
n=a2?C.oq:C.ol
m=J.a2(o)
l=(J.z(m.h(o,e),"BUY")?C.cC:C.d1).j(0.14)
k=new A.aL(8,8)
j=A.v(m.h(o,e))
i=J.z(m.h(o,e),"BUY")?C.cC:C.d1
l=A.r(B.A,A.c(j,f,f,f,f,f,f,new A.I(!0,i,f,f,f,f,11,B.u,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.q(l,f,f,new A.bb(k,k,k,k),f,f,B.o),f,f,f,f,B.wT,f,f,46)
k=A.v(m.h(o,"market"))
j=m.h(o,"price")
if(!(typeof j=="number")){j=A.cK(A.v(j==null?"":j))
if(j==null)j=0}i=m.h(o,"price")
if(!(typeof i=="number")){i=A.cK(A.v(i==null?"":i))
if(i==null)i=0}j=B.h.a7(j,i<10?4:2)
i=a2?C.ck:B.c
k=A.c(k+" at "+j,f,f,f,f,f,f,new A.I(!0,i,f,f,f,f,13,B.F,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f)
j=m.h(o,"et_time")
j=A.v(j==null?"":j)
if(J.z(m.h(o,d),!0)){i=m.h(o,a0)
if(!(typeof i=="number")){i=A.cK(A.v(i==null?"":i))
if(i==null)i=0}h=m.h(o,a0)
if(!(typeof h=="number")){h=A.cK(A.v(h==null?"":h))
if(h==null)h=0}i=B.h.a7(i,h<10?4:2)
h=m.h(o,a1)
if(!(typeof h=="number")){h=A.cK(A.v(h==null?"":h))
if(h==null)h=0}h=h>=0?"+":""
g=m.h(o,a1)
if(!(typeof g=="number")){g=A.cK(A.v(g==null?"":g))
if(g==null)g=0}g=" \xb7 then "+i+" ("+h+B.h.a7(g,2)+"%)"
i=g}else i=""
h=a2?C.bS:C.bT
k=A.x(A.a([k,A.c(j+i,f,f,f,f,f,f,new A.I(!0,h,f,f,f,f,11,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f)],r),B.B,f,B.e,B.j,0,B.p)
j=J.z(m.h(o,d),!0)?A.v(m.h(o,"result")):"PENDING"
if(!J.z(m.h(o,d),!0))m=B.b2
else m=J.z(m.h(o,"result"),"WIN")?C.cC:C.d1
i=m.j(0.14)
h=new A.aL(999,999)
s.push(A.r(f,new A.c1(B.aK,B.e,B.j,B.m,f,B.p,f,0,A.a([l,B.ar,new A.bz(1,B.b6,k,f),A.r(f,A.c(j,f,f,f,f,f,f,new A.I(!0,m,f,f,f,f,10.5,B.u,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.q(i,f,f,new A.bb(h,h,h,h),f,f,B.o),f,f,f,f,B.f0,f,f,f)],r),f),B.f,f,f,new A.q(f,f,new A.bD(B.a1,B.a1,new A.az(n,1,B.r,-1),B.a1),f,f,f,B.o),f,f,f,f,B.hv,f,f,f))}return A.r(f,A.x(s,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(v,f,t,u,f,f,B.o),f,f,f,C.bFK,B.bH,f,f,f)},
bF5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=new A.X(C.E4,new D.eBi(h),x.E).gI(0),e=h.z||h.y
if(!e)w=new A.aY([B.iO,B.b2,"Signal alerts unlock when you finish all 10 lessons ("+f+" of 10 done). You will be told the market and STRONG BUY or SELL (only when all 5 confirmations agree), built for a 15\u201330 minute expiry.","Go to lessons"])
else w=!h.Q?C.fpF:C.foR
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
m=A.p(16)
l=A.M(t.j(0.45),B.r,1)
k=A.W(n,t,g,g,g,g)
j=x.p
k=A.a([k,B.ar,A.E(A.c(s,g,g,g,g,g,g,A.o(g,g,d.a?C.ck:B.c,g,g,g,g,g,g,g,g,12,g,g,g,g,1.35,!0,g,g,g,g,g,g,g,g),g,g,g),1)],j)
if(r!=null){i=A.br(t,g,g,g,g,g,B.ew,g,g,g,g,g)
B.d.u(k,A.a([B.aa,A.bS(A.c(r,g,g,g,g,g,g,B.rv,g,g,g),g,new D.eBj(h,e),i)],j))}return A.r(g,A.B(k,B.m,g,B.e,B.j,0,g,g),B.f,g,g,new A.q(v,g,l,m,g,g,B.o),g,g,g,B.ed,B.bg,g,g,g)},
bGn(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.p,h=A.a([],i)
if($.DL.length===0){w=d.a
v=w?B.c.j(0.92):C.hZ
u=A.p(22)
t=A.M(w?B.c:C.mV,B.r,1)
s=A.r(j,C.c1n,B.f,j,j,E.agq,j,40,j,j,j,j,j,40)
s=A.B(A.a([s,B.ar,A.E(A.c("Your trading tutor",j,j,j,j,j,j,A.o(j,j,w?C.ck:B.c,j,j,j,j,j,j,j,j,16,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),1)],i),B.m,j,B.e,B.j,0,j,j)
v=A.r(j,A.x(A.a([s,B.P,A.c("Ask anything about trading. The tutor sees the same live prices and readings as the agent, so it can explain what each market is doing right now.",j,j,j,j,j,j,A.o(j,j,w?C.bS:C.bT,j,j,j,j,j,j,j,j,12.5,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)],i),B.B,j,B.e,B.j,0,B.p),B.f,j,j,new A.q(v,j,t,u,j,j,B.o),j,j,j,j,B.bR,j,j,j)
u=A.a([],i)
for(r=0;r<6;++r){q=C.dca[r]
t=w?C.ck:B.c
t=A.c(q,j,j,j,j,j,j,new A.I(!0,t,j,j,j,j,12,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)
s=w?B.c.j(0.92):C.hZ
p=w?C.oq:C.ol
o=new A.aL(999,999)
u.push(A.mB(j,s,j,t,j,new D.eBk(k,q),j,new A.bc(new A.bb(o,o,o,o),B.a1),new A.az(p,1,B.r,-1),j))}B.d.u(h,A.a([v,B.ad,A.bY(B.bE,u,B.bp,j,8,8)],i))}for(w=$.DL.length,v=d.a,r=0;r<$.DL.length;$.DL.length===w||(0,A.H)($.DL),++r){n=$.DL[r]
u=n.a
t=u?B.a9:B.a5
if(u)s=v?C.mN:B.c
else s=v?B.c.j(0.92):C.hZ
p=u?18:4
o=u?4:18
if(u)m=j
else{l=new A.az(v?B.c:C.mV,1,B.r,-1)
m=new A.bD(l,l,l,l)}if(u)u=v?B.c:C.mN
else u=v?C.ck:B.c
h.push(new A.bJ(t,j,j,A.r(j,A.yE(n.b,new A.I(!0,u,j,j,j,j,13.5,j,j,j,j,j,1.4,j,j,j,j,j,j,j,j,j,j,j,j,j),j),B.f,j,C.b9U,new A.q(s,j,m,new A.bb(B.hV,B.hV,new A.aL(p,p),new A.aL(o,o)),j,j,B.o),j,j,j,B.k_,B.hx,j,j,j),j))}if($.ahh){w=v?B.c.j(0.92):C.hZ
u=A.p(18)
h.push(new A.bJ(B.a5,j,j,A.r(j,A.B(A.a([B.Wx,B.aa,A.c("Reading the markets...",j,j,j,j,j,j,A.o(j,j,v?C.bS:C.bT,j,j,j,j,j,j,j,j,12.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],i),B.m,j,B.e,B.O,0,j,j),B.f,j,j,new A.q(w,j,j,u,j,j,B.o),j,j,j,B.hh,B.hx,j,j,j),j))}h=A.E(A.cj(h,k.ax,j,C.bIh,j,j,B.ah,!1),1)
w=A.o(j,j,v?C.ck:B.c,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j)
u=A.o(j,j,v?C.bS:C.bT,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j)
t=v?B.c.j(0.92):C.hZ
s=A.p(999)
p=v?C.oq:C.ol
o=A.p(999)
m=v?C.oq:C.ol
w=A.E(A.aQ(j,B.M,!1,j,!0,B.t,j,A.aS(),k.at,j,j,j,j,j,2,A.bC(j,new A.b8(4,s,new A.az(p,1,B.r,-1)),j,B.zf,j,j,j,j,!0,new A.b8(4,o,new A.az(m,1,B.r,-1)),j,j,j,j,j,t,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,u,"Ask about trading or a market...",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),B.y,!0,j,!0,j,!1,j,B.am,j,j,j,j,j,j,j,j,j,4,1,j,!1,"\u2022",j,j,j,k.gceA(),j,!1,j,j,!1,j,!0,j,B.ag,j,j,j,j,j,j,j,j,j,j,j,w,!0,B.a8,j,B.as,j,B.WM,j,j),1)
u=v?C.mN:B.c
t=$.ahh?j:new D.eBl(k)
return A.x(A.a([h,A.r(j,A.B(A.a([w,B.aa,A.aI(!1,B.a4,!0,j,A.aM(!1,j,!0,new A.a6(48,48,A.W(B.pJ,v?B.c:C.mN,j,j,j,j),j),B.cA,!0,j,j,j,j,j,j,j,j,j,j,j,t,j,j,j,j,j,j,j),B.f,u,0,j,j,B.cA,j,j,B.aj)],i),B.m,j,B.e,B.j,0,j,j),B.f,j,j,j,j,j,j,j,Z.HA,j,j,j)],i),B.m,j,B.e,B.j,0,B.p)}}
D.a0R.prototype={
S(){var w=x.S
return new D.bkw(A.S(w,w))},
cWZ(d){return this.e.$0()},
cZA(d){return this.x.$1(d)},
rE(){return this.y.$0()},
cYf(d){return this.z.$1(d)},
gd3(d){return this.w}}
D.bkw.prototype={
a1(){var w,v,u,t,s,r,q,p,o,n=this
n.a3()
w=C.dLS.h(0,n.a.c.a)
n.d=w==null?n.a.c.x:w
v=n.a.w
u=new D.dtf()
t=new D.dtd()
w=u.$1(v.h(0,"slots"))
s=A.U(w).k("X<1>")
w=A.A(new A.X(w,new D.dtb(n),s),s.k("L.E"))
n.e=w
w=w.length
s=n.d.length
if(w!==Math.min(10,s)){w=x.S
r=J.eF(s,w)
for(q=0;q<s;++q)r[q]=q
B.d.eG(r,B.d6)
n.e=A.cF(r,0,A.ds(Math.min(10,n.d.length),"count",w),A.U(r).c).d1(0)}w=u.$1(v.h(0,"right"))
n.f=A.jD(w,A.U(w).c)
n.r=t.$1(v.h(0,"tries"))
n.w=t.$1(v.h(0,"locks"))
n.x=u.$1(v.h(0,"used"))
for(w=n.e,s=w.length,p=0;p<w.length;w.length===s||(0,A.H)(w),++p){o=w[p]
if(!B.d.q(n.x,o))B.d.K(n.x,o)}n.baB(!1)
n.z=A.dD(B.fN,new D.dtc(n))},
t(){var w=this.z
if(w!=null)w.a5(0)
this.a4()},
b2L(){var w,v,u,t,s,r,q=this,p=q.a
p.toString
w=q.e
w===$&&A.d()
v=q.f
v===$&&A.d()
v=A.A(v,A.a1(v).k("ck.E"))
u=q.r
u===$&&A.d()
t=x.N
s=x.S
u=u.j6(u,new D.dt3(),t,s)
r=q.w
r===$&&A.d()
s=r.j6(r,new D.dt4(),t,s)
r=q.x
r===$&&A.d()
return p.cZA(A.J(["slots",w,"right",v,"tries",u,"locks",s,"used",r],t,x.z))},
baB(d){var w,v,u,t,s,r,q,p,o,n=this,m=Date.now(),l=n.y,k=x.X,j=!1,i=0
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
w=A.U(s).k("X<1>")
q=A.A(new A.X(s,new D.dt5(n),w),w.k("L.E"))
if(q.length!==0)p=q
else{t=n.d.length
s=A.a(new Array(t),k)
for(r=0;r<t;++r)s[r]=r
w=A.U(s).k("X<1>")
p=A.A(new A.X(s,new D.dt6(n),w),w.k("L.E"))}w=p.length
if(w===0)o=v
else o=p[B.d6.aL(w)]
n.w.U(0,v)
w=n.r
w===$&&A.d()
w.U(0,v)
l.U(0,v)
n.e[i]=o
w=n.x
w===$&&A.d()
if(!B.d.q(w,o))B.d.K(n.x,o)
j=!0}++i}if(j&&d)n.b2L()},
cEb(){return this.baB(!0)},
ckW(d){var w,v,u,t,s=this.d
s===$&&A.d()
w=s[d].b.length
s=J.eF(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=this.x
u===$&&A.d()
t=new A.e1()
t.cV(d*7919+u.length)
B.d.eG(s,t)
return s},
cez(d,e){var w=this,v=w.f
v===$&&A.d()
if(!v.q(0,d)){v=w.w
v===$&&A.d()
v=v.an(0,d)}else v=!0
if(v)return
w.l(new D.dt1(w,e,d))
w.b2L()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.da,i=new D.Rv(j),h=l.a.c,g=l.e
g===$&&A.d()
w=l.f
w===$&&A.d()
v=new A.X(g,w.gjH(w),A.U(g).k("X<1>")).gI(0)
u=v===l.e.length
g=j?C.rQ:C.rP
w=j?C.rQ:C.rP
t=j?C.Of:C.O7
s=x.O
t=A.a([w,t],s)
w=A.aK(k,k,k,k,A.W(B.eS,j?C.ck:B.c,k,k,k,18),k,k,k,new D.dt7(d),k,k,k,k,k,k)
r=l.a.d
q=x.p
r=A.B(A.a([w,B.b7,A.c("Lesson "+r+" of 10",k,k,k,k,k,k,A.o(k,k,j?C.bS:C.bT,k,k,k,k,k,k,k,k,12,k,k,B.Q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.m,k,B.e,B.j,0,k,k)
w=A.p(24)
p=h.f
o=A.ap(p,B.w,0.35)
o.toString
s=A.a([p,o],s)
o=B.c.j(0.2)
p=A.p(16)
s=A.a([r,A.r(k,A.B(A.a([A.r(k,A.W(h.e,B.c,k,k,k,28),B.f,k,k,new A.q(o,k,k,p,k,k,B.o),k,52,k,k,k,k,k,52),B.eO,A.E(A.x(A.a([A.c(h.b,k,k,k,k,k,k,B.fS,k,k,k),A.c(h.c+" \xb7 "+h.d+" min",k,k,k,k,k,k,B.qd,k,k,k)],q),B.B,k,B.e,B.j,0,B.p),1)],q),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,k,w,k,new A.ab(B.a5,B.a9,B.x,s,k,k),B.o),k,k,k,k,B.f8,k,k,k),B.ay],q)
for(w=h.w,n=0;n<4;++n){r=w[n]
p=j?C.ck:B.c
p=A.c(r.a,k,k,k,k,k,k,new A.I(!0,p,k,k,k,k,16,B.F,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
o=j?C.ck:B.c
B.d.u(s,A.a([p,B.at,A.c(r.b,k,k,k,k,k,k,new A.I(!0,o,k,k,k,k,14,k,k,k,k,k,1.5,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),B.ay],q))}w=j?B.c.j(0.92):C.hZ
r=A.p(22)
p=A.M(C.cC.j(0.45),B.r,1.5)
s.push(A.r(k,A.x(A.a([A.B(A.a([C.bY4,B.b9,A.c("See it live right now",k,k,k,k,k,k,A.o(k,k,j?C.ck:B.c,k,k,k,k,k,k,k,k,14,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.m,k,B.e,B.j,0,k,k),B.Y,l.a.cWZ(0)],q),B.B,k,B.e,B.j,0,B.p),B.f,k,k,new A.q(w,k,p,r,k,k,B.o),k,k,k,k,B.bH,k,k,k))
s.push(B.bI)
w=A.c("Quiz",k,k,k,k,k,k,A.o(k,k,j?C.ck:B.c,k,k,k,k,k,k,k,k,16,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r=""+v+" of "
p=l.e.length
if(u)o=C.cC
else o=j?C.bS:C.bT
s.push(A.B(A.a([w,B.b7,A.c(r+p+" right",k,k,k,k,k,k,A.o(k,k,o,k,k,k,k,k,k,k,k,12.5,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.m,k,B.e,B.j,0,k,k))
s.push(B.ak)
o=A.p(9)
w=l.e.length
w=w===0?0:v/w
s.push(A.bB(o,A.kn(j?C.On:C.Ob,k,k,7,k,w,C.b6a),B.ap))
s.push(B.P)
w=l.a.f?"Admin: you can retry any question.":"Get all 10 right to finish. A wrong answer gets one more try; wrong twice and that question locks for 5 minutes, then a new question takes its place."
s.push(A.c(w,k,k,k,k,k,k,A.o(k,k,j?C.bS:C.bT,k,k,k,k,k,k,k,k,11.8,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k))
s.push(B.Y)
for(m=0;w=l.e,m<w.length;++m)s.push(l.cs7(i,m,w[m]))
s.push(B.P)
w=j?C.ck:B.c
p=j?C.oq:C.ol
p=A.E(A.eh(C.c3y,k,C.h_a,new D.dt8(l,h),A.dq(k,k,k,k,k,k,k,k,k,w,k,k,B.cB,k,new A.bc(A.p(999),B.a1),new A.az(p,1.5,B.r,-1),k,k,k,k)),1)
w=!u
if(!w||l.a.r)j=C.cC
else j=j?C.bS:C.bT
j=A.br(j,k,k,k,k,k,B.cB,k,new A.bc(A.p(999),B.a1),k,k,k)
o=!w||l.a.r?new D.dt9(l,d):k
s.push(A.B(A.a([p,B.ar,A.E(A.dp(B.Rn,k,A.c(!w||l.a.r?"Finish lesson":r+l.e.length+" right",k,k,k,k,k,k,B.cm,k,k,k),o,j),1)],q),B.m,k,B.e,B.j,0,k,k))
return A.cd(k,g,A.r(k,A.bo(!0,A.cj(s,k,k,C.bIn,k,k,B.ah,!1),!0,!1,B.af,!0,!0),B.f,k,k,new A.q(k,k,k,k,k,new A.ab(B.aY,B.b0,B.x,t,k,k),B.o),k,k,k,k,k,k,k,k),k,!1,!1,k,k)},
cs7(a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a5.d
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
if(u!=null){a7=A.dG(0,0,0,Math.max(0,u-Date.now()),0,0).a
r=B.n.aq(a7,6e7)
q=B.a.b3(B.n.v(B.n.F(B.n.aq(a7,1e6),60)),2,"0")
a7=a8.a
p=a7?C.qH:C.qI
o=A.p(20)
n=A.M(C.d1.j(0.4),B.r,1)
m=A.c("Question "+(a9+1)+" is locked",a6,a6,a6,a6,a6,a6,A.o(a6,a6,a7?C.ck:B.c,a6,a6,a6,a6,a6,a6,a6,a6,14,a6,a6,B.F,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
l=x.p
return A.r(a6,A.B(A.a([C.c5v,B.ar,A.E(A.x(A.a([m,A.c("Wrong twice. Re-read the lesson; a new question appears in "+r+":"+q+".",a6,a6,a6,a6,a6,a6,A.o(a6,a6,a7?C.bS:C.bT,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,a6,a6,1.35,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],l),B.B,a6,B.e,B.j,0,B.p),1)],l),B.m,a6,B.e,B.j,0,a6,a6),B.f,a6,a6,new A.q(p,a6,n,o,a6,a6,B.o),a6,a6,a6,B.d7,B.bH,a6,a6,a6)}a7=a8.a
p=a7?B.c.j(0.92):C.hZ
o=A.p(20)
if(v)n=C.cC.j(0.6)
else n=a7?B.c:C.mV
n=A.M(n,B.r,v?1.5:1)
m=x.p
l=A.a([A.c(""+(a9+1)+". "+w.a,a6,a6,a6,a6,a6,a6,A.o(a6,a6,a7?C.ck:B.c,a6,a6,a6,a6,a6,a6,a6,a6,14,a6,a6,B.F,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.P],m)
for(k=a5.ckW(b0),j=k.length,i=!v,h=w.b,g=w.c,f=0;f<k.length;k.length===j||(0,A.H)(k),++f){e=k[f]
d=v?a6:new D.dt2(a5,b0,e)
if(v&&e===g)a0=C.cC.j(0.14)
else if(s===e)a0=C.d1.j(0.12)
else a0=a7?C.qH:C.qI
a1=new A.aL(14,14)
if(v&&e===g)a2=C.cC
else a2=s===e?C.d1:B.L
a3=new A.az(a2,1,B.r,-1)
a2=h[e]
a4=a7?C.ck:B.c
a2=A.a([new A.bz(1,B.b6,A.c(a2,a6,a6,a6,a6,a6,a6,new A.I(!0,a4,a6,a6,a6,a6,13.5,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6)],m)
if(v&&e===g)a2.push(C.c19)
if(i&&s===e)a2.push(C.c6O)
l.push(A.ax(a6,A.r(a6,new A.c1(B.aK,B.e,B.j,B.m,a6,B.p,a6,0,a2,a6),B.f,a6,a6,new A.q(a0,a6,new A.bD(a3,a3,a3,a3),new A.bb(a1,a1,a1,a1),a6,a6,B.o),a6,a6,a6,B.f7,B.ek,a6,a6,a6),B.y,!1,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,B.a3))}if(v)l.push(A.c("Right! "+w.d,a6,a6,a6,a6,a6,a6,C.fUn,a6,a6,a6))
else if(t===1&&!a5.a.f)l.push(C.h1P)
else if(t>=1)l.push(C.h_k)
return A.r(a6,A.x(l,B.B,a6,B.e,B.j,0,B.p),B.f,a6,a6,new A.q(p,a6,n,o,a6,a6,B.o),a6,a6,a6,B.d7,B.bH,a6,a6,a6)}}
D.aOU.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aY(){this.ba()
this.b9()
this.bF()}}
var z=a.updateTypes(["P(ut)","ay<~>()","~()","XP(a_)","P(R_)","ay<~>(n)","n(a_M)","a0R(a_)"])
D.eBf.prototype={
$1(d){var w=this.a
if(w.c!=null)w.ze(!0)},
$S:32}
D.eBg.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.zr(v))w.ze(!0)},
$S:12}
D.eAw.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
D.eAN.prototype={
$1(d){var w=this.a.as,v=w.f
if(v.length!==0){v=B.d.gd0(v).Q
v.toString
w.im(B.h.D(Math.min(this.b*160-16,v),0,1/0))}},
$S:7}
D.eAy.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eAM.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eAP.prototype={
$0(){var w=this.a,v=w.f=!1,u=this.b,t=u==null
if(!t?J.z(J.t(u,"ok"),!0):v){w.d=u
w.ay=null}else{v=t?null:J.t(u,"error")
w.ay=J.m(v==null?"Could not reach the server. Pull down to try again.":v)
if(!J.z(t?null:J.t(u,"ownerOnly"),!0))v=J.z(t?null:J.t(u,"setupNeeded"),!0)
else v=!0
if(v)w.d=null}},
$S:0}
D.eAQ.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.w=J.aa(v)>=30},
$S:0}
D.eAv.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.eAx.prototype={
$0(){var w,v,u=this,t=u.a
if(u.b){w=A.A(t.e,x.P)
v=u.c
B.d.u(w,v)}else{w=u.c
v=w}t.e=w
t.w=J.aa(v)>=30},
$S:0}
D.eAY.prototype={
$1(d){var w=null
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new D.eAW(d),w,w),A.bS(C.hln,w,new D.eAX(d),w)],x.p),w,w,w,C.hlL,w,w,w,w,C.h3l,w)},
$S:19}
D.eAW.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
D.eAX.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
D.eAZ.prototype={
$0(){var w,v,u,t,s=this.a
s.r=!0
w=s.d
if(w!=null){v=x.N
u=x.z
w=A.dC(w,v,u)
t=s.d
t.toString
u=A.dC(D.dB(J.t(t,"state")),v,u)
v=this.b
u.n(0,"enabled",v)
if(v)u.n(0,"brakePaused",!1)
w.n(0,"state",u)
s.d=w}},
$S:0}
D.eB_.prototype={
$0(){var w=this,v=w.a,u=v.r=!1,t=w.b
if(t){u=w.c
u.toString
u=J.t(u,"state")!=null}if(u)v.d=w.c
else if(!t)v.d=w.d},
$S:0}
D.eAF.prototype={
$1(d){var w=this.a,v=w.d
w.a.toString
return D.hdh(v,!1)},
$S:z+3}
D.eAS.prototype={
$0(){return this.a.r=!0},
$S:0}
D.eAT.prototype={
$0(){var w=this.a,v=w.r=!1,u=this.b
if(u!=null?J.z(J.t(u,"ok"),!0):v)w.d=u},
$S:0}
D.eAU.prototype={
$1(d){var w=this
return A.pB(new D.eAR(w.a,w.b,w.c,w.d),!1,0.8,0.95,0.25,!1,null)},
$S:141}
D.eAR.prototype={
$2(d,e){var w=this
return w.a.cxc(w.b,w.c,D.dB(J.t(w.d,"state")),e)},
$S:2052}
D.eAV.prototype={
$2(d,e){return B.h.aQ(D.eB2(d),D.eB2(e))},
$S:43}
D.eBe.prototype={
$0(){return this.a.ze(!0)},
$S:1}
D.eB9.prototype={
$0(){var w=this.a.c
w.toString
return A.Oo(w)},
$S:0}
D.eBa.prototype={
$0(){return this.a.ze(!0)},
$S:0}
D.eAj.prototype={
$1(d){var w,v=J.a2(d)
if(!J.z(v.h(d,"today"),!0)){v=v.h(d,"asset")
w=this.a
v=J.z(v,w==null?null:w.h(0,"symbol"))}else v=!0
return v},
$S:4}
D.eAk.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.Q)},
$S:4}
D.eAl.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a)},
$S:4}
D.eAm.prototype={
$0(){var w=this
return B.d.dt(w.a,new D.eAh(w.b),new D.eAi(w.c,w.d))},
$S:142}
D.eAh.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a)},
$S:4}
D.eAi.prototype={
$0(){var w=this.a
return w.length===0?this.b:B.d.gH(w)},
$S:142}
D.eAn.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.eAo.prototype={
$0(){return this.a},
$S:142}
D.eB5.prototype={
$1(d){return A.v(d)},
$S:14}
D.eB6.prototype={
$1(d){return A.v(d)},
$S:14}
D.eB7.prototype={
$1(d){return B.a.q(d,"/")},
$S:3}
D.eB8.prototype={
$1(d){return!B.a.q(d,"/")},
$S:3}
D.eB1.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=v.a.cGo(t,v.c,v.d)
t=t.a
w=A.fP(u,u,t?B.c.j(0.92):C.hZ,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.nb,u,u,u,u,u,u)
return A.eX(u,B.L,A.aI(!1,B.a4,!0,u,A.x(A.a([s,B.Y,A.bM(!1,A.c("Got it",u,u,u,u,u,u,A.o(u,u,t?C.ck:B.c,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u,!0,u,u,u,new D.eB0(d),u,w)],x.p),B.m,u,B.e,B.O,0,B.p),B.f,B.L,0,u,u,u,u,u,B.aj),u,u,u,B.zi,u,B.dh,u,u,u)},
$S:45}
D.eB0.prototype={
$0(){return A.a8(this.a,!1).eb()},
$S:0}
D.eB4.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.c
s.toString
w=2
return A.b(A.a8(s,!1).cg(A.ek(new D.eB3(u.b),!1,null,x.H)),$async$$0)
case 2:if(t.c!=null)t.ze(!1)
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eB3.prototype={
$1(d){return D.hu_(this.a)},
$S:548}
D.eAA.prototype={
$1(d){return J.z(J.t(d,"open"),!0)},
$S:4}
D.eAB.prototype={
$0(){var w=this
return w.a.cBn(w.b,w.c,w.d)},
$S:0}
D.eAC.prototype={
$1(d){return J.z(J.t(d,"asset"),J.t(this.a,"asset"))},
$S:4}
D.eAE.prototype={
$2(d,e){return B.ar},
$S:38}
D.eAD.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.b[a0],l=J.a2(m),k=J.m(l.h(m,"asset")),j=k===J.t(o.c,"asset"),i=D.c2(l.h(m,"changePct")),h=i>=0,g=o.d,f=J.z(g==null?n:g.h(0,"symbol"),k),e=J.z(D.dB(l.h(m,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dB(l.h(m,"reading")).h(0,"dir"),"up")
g=o.a
w=o.e
v=w.a
u=v?B.c.j(0.92):C.hZ
t=A.p(16)
if(j)s=D.fw0(k).c
else s=v?B.c:C.mV
s=A.M(s,B.r,j?2:1)
w=j?D.fw0(k).c.j(0.2):w.gIq()
w=A.a([new A.ad(0,B.I,w,B.cZ,j?12:8)],x.V)
r=D.bCX(k,16)
q=x.p
r=A.a([r,B.eh,A.E(A.c(k,n,1,B.a2,n,n,n,A.o(n,n,v?C.ck:B.c,n,n,n,n,n,n,n,n,11.5,n,n,B.F,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],q)
if(f)B.d.u(r,A.a([A.W(B.pP,C.wz,n,n,n,13),B.p4],q))
else if(e)B.d.u(r,A.a([A.W(B.hy,C.cC,n,n,n,14),B.p4],q))
r.push(g.cHN(m))
r=A.B(r,B.m,n,B.e,B.j,0,n,n)
l=D.ea(D.c2(l.h(m,"price")),!0,!1)
l=A.E(new A.dy(B.du,B.a5,B.f,A.c(l,n,n,n,n,n,n,A.o(n,n,v?C.ck:B.c,n,n,n,n,n,n,n,n,14.5,n,n,B.F,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),1)
v=h?"+":""
p=B.h.a7(i,2)
return A.ax(n,A.db(n,A.x(A.a([r,A.B(A.a([l,B.dr,A.c(v+p+"%",n,n,n,n,n,n,A.o(n,n,h?C.cC:C.d1,n,n,n,n,n,n,n,n,10.5,n,n,B.F,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.dA,n,B.e,B.j,0,n,n)],q),B.B,n,B.iD,B.j,0,B.p),n,n,B.b4,new A.q(u,n,s,t,w,n,B.o),B.a4,n,n,n,n,B.jy,n,n,152),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new D.eAz(g,k),n,n,n,n,n,n,!1,B.a3)},
$S:83}
D.eAz.prototype={
$0(){return this.a.a28(this.b)},
$S:0}
D.eAr.prototype={
$0(){var w=this.a
return w.l(new D.eAq(w,this.b))},
$S:0}
D.eAq.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.eAs.prototype={
$0(){var w=this.a
return w.l(new D.eAp(w))},
$S:0}
D.eAp.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
D.eAt.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.eAf.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.eAg.prototype={
$0(){return A.S(x.N,x.z)},
$S:142}
D.eAH.prototype={
$1(d){return A.v(d)},
$S:14}
D.eAI.prototype={
$1(d){return A.v(d)},
$S:14}
D.eAJ.prototype={
$1(d){return A.v(d)},
$S:14}
D.eAG.prototype={
$1(d){var w,v,u,t,s=A.bm(A.v(d==null?"":d))
if(s==null)return"?"
w=s.c7()
v=B.n.F(A.d5(w),12)===0?12:B.n.F(A.d5(w),12)
u=B.a.b3(B.n.v(A.fJ(w)),2,"0")
t=A.d5(w)<12?"AM":"PM"
return""+v+":"+u+" "+t},
$S:14}
D.eAK.prototype={
$2(d,e){var w,v=null,u=this.a.a?C.qH:C.qI
u=A.bT(3,A.r(v,v,B.f,v,v,new A.q(u,v,v,A.p(99),v,v,B.o),v,v,v,v,v,v,v,v),0,0,3)
w=B.h.D(this.b/this.c,0,1)
return new A.a6(v,14,new A.an(B.a0,v,B.ac,B.t,A.a([u,A.ao(3,A.r(v,v,B.f,v,v,new A.q(C.cC,v,v,A.p(99),v,v,B.o),v,v,v,v,v,v,v,v),v,v,0,v,3,e.b*w)],x.p),v),v)},
$S:119}
D.eAL.prototype={
$1(d){var w=J.a2(d),v=A.v(w.h(d,"symbol"))
return A.aE(v,"/USD","")+" until "+A.v(this.a.$1(w.h(d,"until")))},
$S:2053}
D.eAO.prototype={
$2(d,e){var w=null,v=e.b,u=A.ao(w,A.r(w,w,B.f,w,w,new A.q(w,w,w,A.p(99),w,C.cb8,B.o),w,8,w,w,w,w,w,w),w,w,0,0,9,w),t=this.a.a,s=A.ao(w,A.r(w,w,B.f,(t?C.ck:B.c).j(0.5),w,w,w,18,w,w,w,w,w,2),w,w,v/2-1,w,4,w),r=B.h.D(this.b*v-9,0,v-18)
return new A.a6(w,26,new A.an(B.a0,w,B.ac,B.f,A.a([u,s,A.ao(w,A.r(w,w,B.f,w,w,new A.q(B.c,w,A.M(t?C.ck:B.c,B.r,3),w,w,w,B.a6),w,18,w,w,w,w,w,18),w,w,r,w,4,w)],x.p),w),w)},
$S:119}
D.eAu.prototype={
$0(){return this.a.zC(!this.b)},
$S:0}
D.eAe.prototype={
$2(d,e){var w=null,v=this.a.a,u=v?C.qH:C.qI,t=A.p(12),s=A.c(d,w,1,B.a2,w,w,w,A.o(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.E(A.r(w,A.x(A.a([s,B.bD,new A.dy(B.du,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.o(w,w,v?C.ck:B.c,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.jy,w,w,w),1)},
$S:106}
D.eBc.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.eBd.prototype={
$0(){var w=this.a
return w.l(new D.eBb(w))},
$S:0}
D.eBb.prototype={
$0(){var w=this.a
return w.y=!w.y},
$S:0}
D.eAd.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=t.x&&t.w?2:4
break
case 2:w=5
return A.b(t.a_4(!0),$async$$0)
case 5:w=3
break
case 4:t.l(new D.eAc(t))
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eAc.prototype={
$0(){var w=this.a
return w.x=!w.x},
$S:0}
D.fEQ.prototype={
$1(d){return Math.abs(B.n.aq(d.a.by(this.a).a,1e6))<90&&d.d.B(0,this.b)},
$S:z+4}
D.cWf.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.cWo.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=this.a,r=s.a,q=r.c,p=r.d,o=r.e,n=r.f
r=r.r
w=s.d
v=d.L(x.D)
if(v==null)v=B.CC
return A.ax(u,new A.a6(t,250,A.b4(u,u,u,new D.bdR(v.w.d,s.a.w,q,p,o,n,r,w,u),B.aw),u),B.y,!1,u,u,u,u,u,new D.cWj(s),new D.cWk(s,t),new D.cWl(s,t),u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.cWm(s,t),new D.cWn(s),u,u,u,!1,B.a3)},
$S:35}
D.cWm.prototype={
$1(d){return this.a.aAm(d.b,this.b)},
$S:24}
D.cWk.prototype={
$1(d){return this.a.aAm(d.b,this.b)},
$S:50}
D.cWl.prototype={
$1(d){return this.a.aAm(d.b,this.b)},
$S:17}
D.cWj.prototype={
$1(d){var w=this.a
return w.l(new D.cWi(w))},
$S:37}
D.cWi.prototype={
$0(){return this.a.d=null},
$S:0}
D.cWn.prototype={
$1(d){return A.bO(B.fO,new D.cWh(this.a),x.b)},
$S:54}
D.cWh.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new D.cWg(w))},
$S:11}
D.cWg.prototype={
$0(){return this.a.d=null},
$S:0}
D.cWp.prototype={
$1(d){var w=this.a
return w*d+w/2},
$S:158}
D.cWr.prototype={
$1(d){var w=this.b,v=this.a,u=v.a
return w-(d-u)/(v.b-u)*w},
$S:5}
D.cWq.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=$.T(),m=A.a([],x.v),l=new A.aG(n.r,B.ai,null,null,m)
for(n=o.b,w=o.c,v=o.d,u=o.a.d,t=!1,s=0;s<n;++s){r=J.t(u[s],d)
if(r==null)continue
q=w.$1(s)
if(typeof r=="number")p=r
else{p=A.cK(A.v(r))
if(p==null)p=0}p=v.$1(p)
if(t){q=new A.aq(q,p)
m.push(q)
p=l.f
if(p!=null)q.ai(p)
l.aa()}else{q=new A.b0(q,p)
m.push(q)
p=l.f
if(p!=null)q.ai(p)
l.aa()}t=!0}$.T()
n=A.K()
n.r=e.j(0.85).gp(0)
n.b=B.ab
n.c=2
n.d=B.bF
n.e=B.dM
o.e.ae(l,n)},
$S:2054}
D.fc1.prototype={
$1(d){return D.c2(J.t(d,"c"))},
$S:2055}
D.fqK.prototype={
$1(d){var w=null,v=C.a8m.h(0,d),u=v.a,t=v.b,s=this.a,r=s*0.78,q=A.M(B.c,B.r,1.2)
return A.r(B.A,A.c(u,w,w,w,w,w,w,A.o(w,w,B.c,w,w,w,w,w,w,w,w,s*(u.length>1?0.26:0.36),w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.q(t,w,q,w,w,w,B.a6),w,r,w,w,w,w,w,r)},
$S:124}
D.fwm.prototype={
$1(d){var w=x.N,v=x.z,u=A.a4(d,w,v)
v=A.dC(u,w,v)
v.n(0,"asset",u.h(0,"symbol"))
return v},
$S:21}
D.fAC.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.fxp.prototype={
$1(d){return","},
$S:58}
D.fEK.prototype={
$3(d,e,f){var w=A.am2(d,e,1,0,0,0,0,0)
while(A.vy(w)!==7)w=w.bO(864e8)
return w.bO(A.dG(7*(f-1),0,0,0,0,0).a)},
$S:2056}
D.e4j.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.zr(v))w.BS()},
$S:12}
D.e3M.prototype={
$0(){var w=this.a,v=this.b
w.d=A.a4(D.dB(v.h(0,"s")),x.N,x.z)
v=x.g.a(v.h(0,"log"))
if(v==null)v=B.bK
v=J.cJ(v,x.f)
v=A.ct(v,new D.e3L(),v.$ti.k("L.E"),x.P)
v=A.A(v,A.a1(v).k("L.E"))
w.e=v
w.f=!1},
$S:0}
D.e3L.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e40.prototype={
$0(){var w,v,u=this.a
u.f=!1
w=this.b
v=w==null
if(!v&&J.z(J.t(w,"ok"),!0)){u.d=A.a4(w,x.N,x.z)
u.w=null}else{w=v?null:J.t(w,"error")
u.w=J.m(w==null?"Could not load this system right now.":w)}w=this.c
if(w!=null&&J.z(J.t(w,"ok"),!0)){w=x.g.a(J.t(w,"rows"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e4_(),w.$ti.k("L.E"),x.P)
w=A.A(w,A.a1(w).k("L.E"))
u.e=w}},
$S:0}
D.e4_.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e46.prototype={
$0(){var w,v,u,t=this.a
t.r=!0
w=t.d
if(w!=null){v=x.N
u=x.z
w=A.dC(w,v,u)
u=A.dC(D.dB(t.d.h(0,"state")),v,u)
v=this.b
u.n(0,"enabled",v)
if(v)u.n(0,"brakePaused",!1)
w.n(0,"state",u)
t.d=w}},
$S:0}
D.e47.prototype={
$0(){var w=this.a,v=w.r=!1,u=this.b,t=u==null
if(!t?J.z(J.t(u,"ok"),!0):v)w.d=A.a4(u,x.N,x.z)
else{w.d=this.c
v=t?null:J.t(u,"error")
w.w=J.m(v==null?"Could not change it right now.":v)}},
$S:0}
D.e4h.prototype={
$0(){return A.Oo(this.a)},
$S:0}
D.e4i.prototype={
$0(){this.a.BS()
return null},
$S:0}
D.e3F.prototype={
$0(){return this.a.zC(!this.b)},
$S:0}
D.e3Y.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3Z.prototype={
$2(d,e){var w,v=this,u=null,t=v.a.a?C.qH:C.qI
t=A.bT(3,A.r(u,u,B.f,u,u,new A.q(t,u,u,A.p(99),u,u,B.o),u,u,u,u,u,u,u,u),0,0,3)
w=B.h.D(v.b/v.c,0,1)
return new A.a6(u,14,new A.an(B.a0,u,B.ac,B.t,A.a([t,A.ao(3,A.r(u,u,B.f,u,u,new A.q(v.d,u,u,A.p(99),u,u,B.o),u,u,u,u,u,u,u,u),u,u,0,u,3,e.b*w)],x.p),u),u)},
$S:119}
D.e3J.prototype={
$1(d){var w=x.g.a(this.a.h(0,d))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e3K(),w.$ti.k("L.E"),x.P)
w=A.A(w,A.a1(w).k("L.E"))
return w},
$S:2057}
D.e3K.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3G.prototype={
$1(d){return A.v(d)},
$S:14}
D.e3H.prototype={
$1(d){var w=null
return new A.C(C.bFs,A.c(d,w,w,w,w,w,w,A.o(w,w,this.a.a?C.ck:B.c,w,w,w,w,w,w,w,w,12.5,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$S:124}
D.e3I.prototype={
$3$c$icon(d,e,f){var w,v=null,u=f.B(0,B.oF)?6:13,t=e==null
if(t)w=this.a.a.c==="options"?B.ax:B.av
else w=e
u=A.W(f,w,v,v,v,u)
if(t)t=this.b.a?C.ck:B.c
else t=e
return new A.C(B.kr,A.B(A.a([new A.C(B.kT,u,v),H.vS,A.E(A.c(d,v,v,v,v,v,v,A.o(v,v,t,v,v,v,v,v,v,v,v,12,v,v,v,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),1)],x.p),B.B,v,B.e,B.j,0,v,v),v)},
$1(d){return this.$3$c$icon(d,null,B.oF)},
$2$icon(d,e){return this.$3$c$icon(d,null,e)},
$2$c(d,e){return this.$3$c$icon(d,e,B.oF)},
$S:2058}
D.e3S.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e44.prototype={
$1(d){return J.z(J.t(d,"symbol"),this.a.as)},
$S:4}
D.e45.prototype={
$0(){var w=this.a
return B.d.dt(w,new D.e42(),new D.e43(w))},
$S:142}
D.e42.prototype={
$1(d){return J.z(J.t(d,"tag"),"TRADED NOW")},
$S:4}
D.e43.prototype={
$0(){return B.d.gH(this.a)},
$S:142}
D.e3P.prototype={
$1(d){return J.z(D.dB(J.t(d,"analysis")).h(0,"passes"),!0)},
$S:4}
D.e3R.prototype={
$2(d,e){return B.ar},
$S:38}
D.e3Q.prototype={
$2(b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="benched",d=g.b[b2],a0=J.a2(d),a1=A.v(a0.h(d,"symbol")),a2=a1===J.t(g.c,"symbol"),a3=D.c2(a0.h(d,"changePct")),a4=D.dB(a0.h(d,"record")),a5=D.dB(a0.h(d,"analysis")),a6=a0.h(d,"tag"),a7=A.v(a6==null?"":a6),a8=D.dB(a0.h(d,"today")),a9=B.h.M(D.c2(a8.h(0,"wins"))),b0=B.h.M(D.c2(a8.h(0,"losses")))
if(a7==="TRADED NOW")w=C.f9z
else if(a0.h(d,e)!=null)w=C.fcq
else{if(J.z(a5.h(0,"passes"),!0))a6=C.fc9
else if(J.z(a5.h(0,"falling"),!0))a6=C.fci
else{a6=g.d.a?C.bS:C.bT
a6=new A.y(a6,a7==="closed"?"CLOSED":"WATCHING")}w=a6}v=w.a
u=f
t=w.b
u=t
s=v
a6=g.a
r=g.d
q=r.a
p=q?B.c.j(0.92):C.hZ
o=A.p(16)
if(a2)n=a6.a.c==="options"?B.ax:B.av
else n=q?B.c:C.mV
n=A.M(n,B.r,a2?2:1)
if(a2)r=(a6.a.c==="options"?B.ax:B.av).j(0.18)
else r=r.gIq()
r=A.a([new A.ad(0,B.I,r,B.cZ,a2?12:8)],x.V)
m=D.bCX(a1,16)
l=x.p
m=A.B(A.a([m,B.eh,A.E(A.c(a1,f,1,B.a2,f,f,f,A.o(f,f,q?C.ck:B.c,f,f,f,f,f,f,f,f,11.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),1),A.c(u,f,f,f,f,f,f,A.o(f,f,s,f,f,f,f,f,f,f,f,8.5,f,f,B.u,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.m,f,B.e,B.j,0,f,f)
k=D.ea(D.c2(a0.h(d,"price")),!0,!1)
k=A.E(new A.dy(B.du,B.a5,B.f,A.c(k,f,f,f,f,f,f,A.o(f,f,q?C.ck:B.c,f,f,f,f,f,f,f,f,14.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),f),1)
j=a3>=0
i=j?"+":""
h=B.h.a7(a3,2)
k=A.B(A.a([k,B.dr,A.c(i+h+"%",f,f,f,f,f,f,A.o(f,f,j?C.cC:C.d1,f,f,f,f,f,f,f,f,10.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.dA,f,B.e,B.j,0,f,f)
j=D.c2(a4.h(0,"n"))===0?"":" \xb7 last "+B.h.M(D.c2(a4.h(0,"n")))+": "+B.h.M(D.c2(a4.h(0,"wins")))+"W/"+B.h.M(D.c2(a4.h(0,"losses")))+"L"
if(a9+b0>0)i=q?C.ck:B.c
else i=q?C.bS:C.bT
i=A.c("today "+a9+"W/"+b0+"L"+j,f,1,B.a2,f,f,f,A.o(f,f,i,f,f,f,f,f,f,f,f,9.5,f,f,B.Q,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
if(a0.h(d,e)!=null)j="benched for today"
else if(D.c2(a4.h(0,"n"))===0)j="no trades here yet"
else{j=D.ea(D.c2(a4.h(0,"pnl")),!0,!0)
j+=a4.h(0,"topLoss")!=null?" \xb7 most losses: "+D.hz8(A.v(a4.h(0,"topLoss"))):""}if(a0.h(d,e)!=null)a0=C.d1
else a0=q?C.bS:C.bT
return A.ax(f,A.db(f,A.x(A.a([m,k,i,A.c(j,f,1,B.a2,f,f,f,A.o(f,f,a0,f,f,f,f,f,f,f,f,9.5,f,f,B.Q,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.B,f,B.iD,B.j,0,B.p),f,f,B.b4,new A.q(p,f,n,o,r,f,B.o),B.eR,f,f,f,f,B.jy,f,f,152),B.y,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new D.e3O(a6,a1),f,f,f,f,f,f,!1,B.a3)},
$S:83}
D.e3O.prototype={
$0(){var w=this.a
return w.l(new D.e3N(w,this.b))},
$S:0}
D.e3N.prototype={
$0(){return this.a.as=this.b},
$S:0}
D.e3D.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3E.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e48.prototype={
$3$c(d,e,f){var w=null,v=this.a.a,u=v?C.qH:C.qI,t=A.p(12),s=A.c(d,w,1,B.a2,w,w,w,A.o(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(f==null)v=v?C.ck:B.c
else v=f
return A.E(A.r(w,A.x(A.a([s,B.bD,new A.dy(B.du,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.o(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.jy,w,w,w),1)},
$2(d,e){return this.$3$c(d,e,null)},
$S:2059}
D.e3V.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3W.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=this.b,o=x.S,n=A.U(p),m=q.Q?A.cF(p,0,A.ds(18,"count",o),n.c).d1(0):A.cF(p,0,A.ds(4,"count",o),n.c).d1(0),l=new D.e3X(this.c)
o=x.p
n=A.a([],o)
for(w=x.N,v=x.z,u=0;u<m.length;u+=2){t=A.a4(m[u],w,v)
t=l.$1(t)
s=u+1
if(s<m.length){s=A.a4(m[s],w,v)
s=l.$1(s)}else s=B.vU
n.push(new A.C(B.f7,new A.c1(B.aK,B.e,B.j,B.m,r,B.p,r,0,A.a([new A.bz(1,B.b6,t,r),B.b9,new A.bz(1,B.b6,s,r)],o),r),r))}p=p.length
if(p>4)n.push(new A.bJ(B.a5,r,r,A.bM(!1,A.c(q.Q?"Show less":"See more ("+A.v(Math.min(p,18)-4)+")",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,new D.e3U(q),r,r),r))
return A.x(n,B.B,r,B.e,B.j,0,B.p)},
$S:249}
D.e3X.prototype={
$1(d){var w,v,u,t,s,r,q="cost",p=null,o="strike",n="spreadPct"
if(d.h(0,q)!=null&&D.c2(d.h(0,q))<=150)w=C.cC
else w=this.a.a?C.bS:C.bT
w=w.j(0.12)
v=A.p(8)
u=D.c2(d.h(0,o))
u=B.h.a7(u,typeof d.h(0,o)=="number"&&B.h.F(D.c2(d.h(0,o)),1)!==0?2:0)
t=D.aQl(d.h(0,"expiry"))
s=A.af(", \\d{4}$",!0,!1,!1,!1)
t=A.aE(t,s,"")
s=this.a.a
u=A.c("$"+u+" \xb7 "+t,p,1,B.a2,p,p,p,A.o(p,p,s?C.ck:B.c,p,p,p,p,p,p,p,p,11,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
t=d.h(0,q)==null?"no price":D.ea(D.c2(d.h(0,q)),!0,!1)
r=d.h(0,n)==null||D.c2(d.h(0,n))>=100?"":" \xb7 spread "+B.h.a7(D.c2(d.h(0,n)),0)+"%"
return A.r(p,A.x(A.a([u,A.c(t+r,p,1,B.a2,p,p,p,A.o(p,p,s?C.bS:C.bT,p,p,p,p,p,p,p,p,10.5,p,p,B.Q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(w,p,p,v,p,p,B.o),p,p,p,p,B.lk,p,p,p)},
$S:2060}
D.e3U.prototype={
$0(){var w=this.a
return w.l(new D.e3T(w))},
$S:0}
D.e3T.prototype={
$0(){var w=this.a
return w.Q=!w.Q},
$S:0}
D.e4f.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e4g.prototype={
$0(){var w=this.a
return w.l(new D.e4e(w))},
$S:0}
D.e4e.prototype={
$0(){var w=this.a
return w.y=!w.y},
$S:0}
D.e4d.prototype={
$0(){var w,v=this
if(v.d)w=v.e
else{w=v.f
w=A.J(["why",(w.length!==0?w+".\n\n":v.r+". ")+"Bought because: "+v.w],x.N,x.z)}return v.a.cBq(v.b,v.c,w)},
$S:0}
D.e4a.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e4c.prototype={
$1(d){var w
if(d==null)w="?"
else{w=D.c2(d)>=0?"+":""
w=w+B.h.a7(D.c2(d),2)+"%"}return w},
$S:14}
D.e4b.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="strength",h="thresholdPct",g=k.a.a,f=g?B.c.j(0.92):C.hZ,e=A.c("Why this trade: "+k.b,j,j,j,j,j,j,A.o(j,j,g?C.ck:B.c,j,j,j,j,j,j,j,j,16,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),d=k.c,a0=d.h(0,"why")
a0=A.v(a0==null?"":a0)
a0=A.c(a0,j,j,j,j,j,j,A.o(j,j,g?C.ck:B.c,j,j,j,j,j,j,j,j,13,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)
w=d.h(0,"market")
w=A.v(w==null?"?":w)
v=D.ea(D.c2(d.h(0,"price")),!0,!1)
u=d.h(0,"trend")
u=A.v(u==null?"?":u)
t=k.d
s=A.v(t.$1(d.h(0,i)))
r=d.h(0,"score")
r=A.v(r==null?"?":r)
d=d.h(0,h)!=null?" \xb7 needed +"+B.h.a7(D.c2(d.h(0,h)),2)+"%":""
q=x.p
d=A.a([a0,B.Y,A.c("Market "+w+" at "+v+" \xb7 trend "+u+" \xb7 15 min "+s+" \xb7 score "+r+d,j,j,j,j,j,j,A.o(j,j,g?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)],q)
a0=k.e
if(a0.a!==0&&D.c2(a0.h(0,"n"))>0){w=B.h.M(D.c2(a0.h(0,"n")))
v=B.h.M(D.c2(a0.h(0,"wins")))
u=B.h.M(D.c2(a0.h(0,"losses")))
a0=D.ea(D.c2(a0.h(0,"pnl")),!0,!0)
d.push(A.c("Its record here before: last "+w+": "+v+"W / "+u+"L \xb7 "+a0,j,j,j,j,j,j,A.o(j,j,g?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j))}a0=k.f
if(a0.length!==0){w=A.a([B.Y,A.c("How the markets ranked:",j,j,j,j,j,j,A.o(j,j,g?C.ck:B.c,j,j,j,j,j,j,j,j,12.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],q)
for(a0=A.aof(a0,0,x.P),v=J.aJ(a0.a),a0=a0.b,u=new A.Ff(v,a0);u.A();){s=u.c
s=s>=0?new A.y(a0+s,v.gN(v)):A.bf(A.fa())
p=s.b
r=J.a2(p)
o=A.v(r.h(p,"s"))
n=A.v(r.h(p,"score"))
m=A.v(t.$1(r.h(p,i)))
if(J.z(r.h(p,"passes"),!0))r="passes"
else{l=r.h(p,"why")
if(l==null){l=r.h(p,"trend")
r=l==null?r.h(p,"dir"):l
r="trend "+A.v(r==null?"?":r)}else r=l}r=A.v(r)
l=g?C.bS:C.bT
w.push(A.c(""+(s.a+1)+". "+o+" \xb7 score "+n+" \xb7 "+m+" \xb7 "+r,j,j,j,j,j,j,new A.I(!0,l,j,j,j,j,12,j,j,j,j,j,1.4,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j))}B.d.u(d,w)}g=A.cf(A.x(d,B.B,j,B.e,B.O,0,B.p),B.t,j,B.y,j,j,j,j,j,B.ah)
return A.es(A.a([A.bM(!1,B.pa,j,j,!0,j,j,j,new D.e49(a1),j,j)],q),j,j,f,g,j,j,j,j,e,j)},
$S:19}
D.e49.prototype={
$0(){return A.a8(this.a,!1).eb()},
$S:0}
D.e3C.prototype={
$0(){var w=this.a
return w.l(new D.e3B(w))},
$S:0}
D.e3B.prototype={
$0(){var w=this.a
return w.z=!w.z},
$S:0}
D.e41.prototype={
$1(d){return A.v(d)},
$S:14}
D.d9f.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.d9e())},
$S:12}
D.d9e.prototype={
$0(){},
$S:0}
D.fBs.prototype={
$1(d){return J.m(d)},
$S:14}
D.fBt.prototype={
$2(d,e){var w=null,v=e.b,u=A.ao(w,A.r(w,w,B.f,w,w,new A.q(w,w,w,A.p(9),w,C.caB,B.o),w,6,w,w,w,w,w,w),w,w,0,0,4,w),t=B.h.D(this.a/100*v-7,0,v-14)
return new A.a6(w,14,new A.an(B.a0,w,B.ac,B.f,A.a([u,A.ao(w,A.r(w,w,B.f,w,w,new A.q(B.c,w,A.M(this.b.a?C.ck:B.c,B.r,2.5),w,w,w,B.a6),w,14,w,w,w,w,w,14),w,w,t,w,0,w)],x.p),w),w)},
$S:119}
D.fFe.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.f9S.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.f9R())},
$S:12}
D.f9R.prototype={
$0(){},
$S:0}
D.f9Q.prototype={
$2(d,e){var w=null,v=B.c.j(0.16),u=A.p(10)
return A.E(A.r(w,A.x(A.a([A.c(d,w,w,w,w,w,w,C.fXc,w,w,w),new A.dy(B.du,B.a5,B.f,A.c(e,w,w,w,w,w,w,C.fKU,w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,B.HU,w,w,w),1)},
$S:106}
D.di9.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.di8())},
$S:12}
D.di8.prototype={
$0(){},
$S:0}
D.frz.prototype={
$1(d){return J.m(d)},
$S:14}
D.eBq.prototype={
$1(d){return J.m(d)},
$S:14}
D.eCe.prototype={
$0(){return this.a.l(new D.eCd())},
$S:0}
D.eCd.prototype={
$0(){},
$S:0}
D.eCf.prototype={
$0(){return $.hfW=this.a.at.a.a},
$S:0}
D.eCg.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.eCc(w,d))},
$S:202}
D.eCc.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eCh.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.zr(v))w.Ru()},
$S:12}
D.eC9.prototype={
$1(d){var w=x.N,v=x.z
v=A.dC(A.a4(d,w,v),w,v)
v.n(0,"asset",J.t(d,"symbol"))
return v},
$S:21}
D.eBL.prototype={
$0(){var w,v,u=this,t=u.c
if(J.z(t==null?null:J.t(t,"isAdmin"),!0))u.b.y=!0
w=u.d
if(w==null)w=u.a.a
if(w!=null){t=x.g.a(w.h(0,"done"))
if(t==null)t=A.a([],x.s)
v=x.Y.a(w.h(0,"lessons"))
u.b.x=A.J(["done",t,"lessons",v==null?A.S(x.N,x.z):v],x.N,x.z)}},
$S:0}
D.eBU.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$$0)
case 7:q=e
w=8
return A.b(q.aF("String","ngmy_signal_grid_academy_v2",B.R.au(r.a.x,null)),$async$$0)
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
return A.b(A.fC(A.J(["action","paLearnSave","progress",o.x],x.N,x.z),!1,!1,!1,!1,B.h3),$async$$0)
case 9:n=e
if(J.z(n==null?null:J.t(n,"allDone"),!0)){$.cmd=new A.Y(A.fN(0,0),0,!1)
A.JW()}case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
D.eBt.prototype={
$1(d){return this.a.gKm().q(0,d.a)},
$S:z+0}
D.eBu.prototype={
$0(){var w,v=this.a,u=x.N,t=A.d6(v.gKm(),u)
t.K(0,this.b)
w=A.A(t,A.a1(t).k("ck.E"))
u=A.dC(v.x,u,x.z)
u.n(0,"done",w)
v.x=u},
$S:0}
D.eBv.prototype={
$1(d){return this.a.gKm().q(0,d.a)},
$S:z+0}
D.eBw.prototype={
$1(d){var w=null
return A.es(A.a([A.bS(C.hfv,w,new D.eBs(this.a,d),w)],x.p),w,w,w,C.hcA,w,w,w,w,C.h0i,w)},
$S:19}
D.eBs.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(A.Mr(),$async$$0)
case 2:t=e
s=u.a
if(s.c!=null)s.l(new D.eBr(s,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eBr.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eBT.prototype={
$0(){var w,v,u,t=this,s=t.b
if(s.length!==0)t.a.ay=s
s=t.c
if(s.length!==0)t.a.f=s
s=t.a
w=t.d
v=J.a2(w)
s.z=J.z(v.h(w,"alertsAllowed"),!0)
if(J.z(v.h(w,"isAdmin"),!0))s.y=!0
u=x.g.a(v.h(w,"rules"))
if(u==null)u=B.bK
u=J.b9(u,new D.eBS(),x.N)
u=A.A(u,u.$ti.k("ak.E"))
s.dx=u
u=v.h(w,"nowEt")
s.dy=J.m(u==null?"":u)
s.fr=J.z(v.h(w,"stockOpen"),!0)
s.r=new A.Y(Date.now(),0,!1)
if(x.f.b(v.h(w,"signals")))s.db=D.dB(v.h(w,"signals"))},
$S:0}
D.eBS.prototype={
$1(d){return J.m(d)},
$S:14}
D.eC6.prototype={
$1(d){return J.z(J.t(d,"open"),!0)&&D.bEk(d).length>5},
$S:4}
D.eC7.prototype={
$2(d,e){return B.h.aQ(D.eB2(d),D.eB2(e))},
$S:43}
D.eBz.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.eBA.prototype={
$0(){return A.S(x.N,x.z)},
$S:142}
D.eBB.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m="typicalMin",l="enterWithinMin",k=J.a2(d),j=D.dB(k.h(d,"reading")),i=D.dB(j.h(0,"timing"))
if(i.h(0,m)==null)w=""
else{v=A.v(i.h(0,"dir"))
u=A.v(i.h(0,"ageMin"))
t=A.v(i.h(0,m))
s=A.v(i.h(0,"remainingMin"))
r=A.v(i.h(0,"dir"))
q=A.v(i.h(0,"worked"))
p=A.v(i.h(0,"of"))
o=D.c2(i.h(0,l))>0?"still early (enter within "+A.v(i.h(0,l))+" min)":"too late to enter"
w=", current "+v+" move "+u+" min old, such moves usually last "+t+" min (about "+s+" min left), past "+r+" moves really went that way "+q+" of "+p+" times, "+o}v=A.v(k.h(d,"asset"))
u=A.v(k.h(d,"name"))
t=D.hEs(d)
s=B.h.a7(D.c2(k.h(d,"changePct")),2)
k=J.z(k.h(d,"open"),!0)?"open":"closed"
r=j.h(0,"bias")
r=A.v(r==null?"unknown":r)
q=B.h.a7(D.c2(j.h(0,"score")),0)
p=j.h(0,"rsi")==null?"n/a":B.h.a7(D.c2(j.h(0,"rsi")),0)
o=j.h(0,"mom1h")==null?"n/a":B.h.a7(D.c2(j.h(0,"mom1h")),2)+"%"
n=j.h(0,"action")
return"- "+v+" ("+u+"): price "+t+", change "+s+"%, "+k+", "+r+", strength "+q+", RSI "+p+", last hour "+o+", reading: "+A.v(n==null?"n/a":n)+w+"."},
$S:52}
D.eBm.prototype={
$0(){$.DL.push(new D.a_M(!0,this.b))
$.ahh=!0},
$S:0}
D.eBn.prototype={
$1(d){return(d.a?"Student":"Tutor")+": "+d.b},
$S:z+6}
D.eBo.prototype={
$1(d){return"- "+A.v(d)},
$S:14}
D.eBp.prototype={
$0(){},
$S:0}
D.eBV.prototype={
$1(d){var w=this.a.ax,v=w.f
if(v.length!==0){v=B.d.gd0(v).Q
v.toString
w.lR(v+200,B.e6,B.f_)}},
$S:7}
D.eCa.prototype={
$0(){return A.Oo(this.a)},
$S:0}
D.eCb.prototype={
$0(){return this.b.gLA().Cw(this.a.a)},
$S:0}
D.eBy.prototype={
$1(d){return this.a.gKm().q(0,d.a)},
$S:z+0}
D.eBx.prototype={
$0(){return this.a.cjV(this.b)},
$S:0}
D.eBR.prototype={
$1(d){var w=this.b,v=B.d.cd(C.E4,w),u=this.a,t=u.y,s=w.a,r=u.gKm().q(0,s)
s=x.Y.a(D.dB(u.x.h(0,"lessons")).h(0,s))
if(s==null)s=B.l0
return new D.a0R(w,v+1,new D.eBN(u,w),t,r,A.a4(s,x.N,x.z),new D.eBO(u,w),new D.eBP(u,w),new D.eBQ(u),null)},
$S:z+7}
D.eBN.prototype={
$0(){var w=this.a,v=w.c
v.toString
return w.c5q(new D.Rv(A.Q(v).ax.a===B.da),this.b.r)},
$S:137}
D.eBO.prototype={
$1(d){var w=this.a
w.l(new D.eBM(w,this.b,d))
w.aCq()},
$S:121}
D.eBM.prototype={
$0(){var w=this.a,v=x.N,u=x.z,t=A.a4(D.dB(w.x.h(0,"lessons")),v,u)
t.n(0,this.b.a,this.c)
u=A.dC(w.x,v,u)
u.n(0,"lessons",t)
w.x=u},
$S:0}
D.eBP.prototype={
$0(){return this.a.ae3(this.b.a)},
$S:0}
D.eBQ.prototype={
$1(d){var w=this.a,v=w.c
v.toString
A.a8(v,!1).eb()
w.aQI(d)},
$S:2}
D.eBC.prototype={
$2$last$lines(d,e){var w=this.a
return new D.a_G(B.d.fB(w,Math.max(0,w.length-d)),this.b,null,e,this.c,C.dtE,null)},
$0(){return this.$2$last$lines(36,!0)},
$1$lines(d){return this.$2$last$lines(36,d)},
$S:2061}
D.eBK.prototype={
$1(d){var w=null
return A.c(d,w,w,w,w,w,w,A.o(w,w,this.a.a?C.ck:B.c,w,w,w,w,w,w,w,w,13,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:2062}
D.eBD.prototype={
$1(d){var w=J.a2(d)
return J.z(D.dB(w.h(d,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dB(w.h(d,"reading")).h(0,"dir"),"up")},
$S:4}
D.eBE.prototype={
$1(d){return J.t(d,"asset")},
$S:649}
D.eBF.prototype={
$1(d){var w=J.a2(d)
return J.z(D.dB(w.h(d,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dB(w.h(d,"reading")).h(0,"dir"),"down")},
$S:4}
D.eBG.prototype={
$1(d){return J.t(d,"asset")},
$S:649}
D.eBH.prototype={
$1(d){var w=J.a2(d)
return J.z(w.h(d,"open"),!0)&&D.dB(w.h(d,"reading")).h(0,"rsi")!=null},
$S:4}
D.eBI.prototype={
$1(d){return J.z(J.t(d,"open"),!0)},
$S:4}
D.eBJ.prototype={
$1(d){var w=D.dB(D.dB(J.t(d,"reading")).h(0,"timing"))
return D.c2(w.h(0,"of"))>=3&&D.c2(w.h(0,"worked"))/D.c2(w.h(0,"of"))>=0.5},
$S:4}
D.eC_.prototype={
$1(d){var w,v,u,t=this.a
if(t.cx!=="All"&&D.hz9(d)!==t.cx)return!1
t=this.b
if(t.length===0)return!0
w=J.a2(d)
v=A.v(w.h(d,"asset"))
u=A.v(w.h(d,"name"))
w=w.h(d,"asset")
w=J.m(w==null?"":w)
return B.a.q((v+" "+u+" "+A.aE(w,"/","")).toLowerCase(),t)},
$S:4}
D.eC0.prototype={
$2(d,e){var w="activeSignal",v=J.a2(d),u=x.f,t=u.b(v.h(d,w))?0:1,s=J.a2(e),r=u.b(s.h(e,w))?0:1
if(t!==r)return t-r
return B.h.aQ(D.c2(D.dB(s.h(e,"v2")).h(0,"passed")),D.c2(D.dB(v.h(d,"v2")).h(0,"passed")))},
$S:43}
D.eC2.prototype={
$0(){var w=this.a
return w.l(new D.eBZ(w,this.b))},
$S:0}
D.eBZ.prototype={
$0(){return this.a.cx=this.b},
$S:0}
D.eC1.prototype={
$1(d){return D.hz9(d)===this.a},
$S:4}
D.eC3.prototype={
$0(){var w=this.a
w.l(new D.eBY(w))},
$S:0}
D.eBY.prototype={
$0(){var w=this.a,v=w.CW
w.CW=!v
if(v){w.ch=""
w.cy.bQ(0,B.cx)}},
$S:0}
D.eC4.prototype={
$1(d){var w=this.a
return w.l(new D.eBX(w,d))},
$S:2}
D.eBX.prototype={
$0(){return this.a.ch=this.b},
$S:0}
D.eC5.prototype={
$0(){return this.a.aQI("What is happening with "+A.v(J.t(this.b,"asset"))+" right now? Which of the 5 confirmations are missing, and why is the answer BUY, SELL or WAIT?")},
$S:0}
D.eBW.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.eBi.prototype={
$1(d){return this.a.gKm().q(0,d.a)},
$S:z+0}
D.eBj.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=!u.b?2:4
break
case 2:u.a.gLA().Cw(0)
w=3
break
case 4:w=5
return A.b(A.Mr(),$async$$0)
case 5:t=e
s=u.a
if(s.c!=null)s.l(new D.eBh(s,t))
$.cmd=new A.Y(A.fN(0,0),0,!1)
A.JW()
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eBh.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eBk.prototype={
$0(){return this.a.Kl(this.b)},
$S:0}
D.eBl.prototype={
$0(){var w=this.a
return w.Kl(w.at.a.a)},
$S:0}
D.dtf.prototype={
$1(d){var w
x.g.a(d)
w=d==null?B.bK:d
w=J.b9(w,new D.dtg(),x.S)
w=A.A(w,w.$ti.k("ak.E"))
return w},
$S:2064}
D.dtg.prototype={
$1(d){var w=A.co(A.v(d),null)
return w==null?0:w},
$S:595}
D.dtd.prototype={
$1(d){var w,v
x.Y.a(d)
w=d==null?B.l0:d
v=x.S
return J.oQ(w,new D.dte(),v,v)},
$S:2065}
D.dte.prototype={
$2(d,e){var w,v=A.co(A.v(d),null)
if(v==null)v=0
w=A.co(A.v(e),null)
if(w==null)w=0
return new A.bt(v,w,x.a)},
$S:2066}
D.dtb.prototype={
$1(d){var w
if(d>=0){w=this.a.d
w===$&&A.d()
w=d<w.length}else w=!1
return w},
$S:29}
D.dtc.prototype={
$1(d){var w,v=this.a
if(v.c==null)return
w=v.w
w===$&&A.d()
if(w.a!==0)v.l(new D.dta(v))},
$S:12}
D.dta.prototype={
$0(){return this.a.cEb()},
$S:0}
D.dt3.prototype={
$2(d,e){return new A.bt(""+d,e,x.W)},
$S:615}
D.dt4.prototype={
$2(d,e){return new A.bt(""+d,e,x.W)},
$S:615}
D.dt5.prototype={
$1(d){var w=this.a,v=w.x
v===$&&A.d()
if(!B.d.q(v,d)){w=w.e
w===$&&A.d()
w=!B.d.q(w,d)}else w=!1
return w},
$S:29}
D.dt6.prototype={
$1(d){var w=this.a,v=w.e
v===$&&A.d()
if(!B.d.q(v,d)){w=w.f
w===$&&A.d()
w=!w.q(0,d)}else w=!1
return w},
$S:29}
D.dt1.prototype={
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
t.n(0,w,new A.Y(Date.now(),0,!1).bO(3e8).a)}}},
$S:0}
D.dt7.prototype={
$0(){return A.Oo(this.a)},
$S:0}
D.dt8.prototype={
$0(){return this.a.a.cYf('I just read the lesson "'+this.b.b+'". Can you explain it again with a live example from the markets right now?')},
$S:0}
D.dt9.prototype={
$0(){this.a.a.rE()
A.Oo(this.b)},
$S:0}
D.dt2.prototype={
$0(){return this.a.cez(this.b,this.c)},
$S:0};(function aliases(){var w=D.aOU.prototype
w.bAx=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
var u
w(u=D.aH_.prototype,"gcjT","cjU",2)
w(u,"gcxa","a3t",1)
w(D.aG0.prototype,"gceC","BS",1)
w(u=D.aH0.prototype,"gceB","Ru",1)
v(u,"gceA","Kl",5)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.ah,[D.atF,D.a_G,D.OV,D.aB1,D.aK9,D.aCm,D.XP,D.a0R])
v(A.ai,[D.aH_,D.bdQ,D.aG0,D.beu,D.buZ,D.bhm,D.aOU,D.bkw])
v(A.hi,[D.eBf,D.eBg,D.eAN,D.eAv,D.eAY,D.eAF,D.eAU,D.eAj,D.eAk,D.eAl,D.eAh,D.eAn,D.eB5,D.eB6,D.eB7,D.eB8,D.eB1,D.eB3,D.eAA,D.eAC,D.eAt,D.eAf,D.eAH,D.eAI,D.eAJ,D.eAG,D.eAL,D.eBc,D.fEQ,D.cWm,D.cWk,D.cWl,D.cWj,D.cWn,D.cWp,D.cWr,D.fc1,D.fqK,D.fwm,D.fAC,D.fxp,D.fEK,D.e4j,D.e3L,D.e4_,D.e3Y,D.e3J,D.e3K,D.e3G,D.e3H,D.e3I,D.e3S,D.e44,D.e42,D.e3P,D.e3D,D.e3E,D.e48,D.e3V,D.e3W,D.e3X,D.e4f,D.e4a,D.e4c,D.e4b,D.e41,D.d9f,D.fBs,D.fFe,D.f9S,D.di9,D.frz,D.eBq,D.eCg,D.eCh,D.eC9,D.eBt,D.eBv,D.eBw,D.eBS,D.eC6,D.eBz,D.eBB,D.eBn,D.eBo,D.eBV,D.eBy,D.eBR,D.eBO,D.eBQ,D.eBC,D.eBK,D.eBD,D.eBE,D.eBF,D.eBG,D.eBH,D.eBI,D.eBJ,D.eC_,D.eC1,D.eC4,D.eBW,D.eBi,D.dtf,D.dtg,D.dtd,D.dtb,D.dtc,D.dt5,D.dt6])
v(A.iJ,[D.eAw,D.eAy,D.eAM,D.eAP,D.eAQ,D.eAx,D.eAW,D.eAX,D.eAZ,D.eB_,D.eAS,D.eAT,D.eBe,D.eB9,D.eBa,D.eAm,D.eAi,D.eAo,D.eB0,D.eB4,D.eAB,D.eAz,D.eAr,D.eAq,D.eAs,D.eAp,D.eAg,D.eAu,D.eBd,D.eBb,D.eAd,D.eAc,D.cWf,D.cWi,D.cWh,D.cWg,D.e3M,D.e40,D.e46,D.e47,D.e4h,D.e4i,D.e3F,D.e45,D.e43,D.e3O,D.e3N,D.e3U,D.e3T,D.e4g,D.e4e,D.e4d,D.e49,D.e3C,D.e3B,D.d9e,D.f9R,D.di8,D.eCe,D.eCd,D.eCf,D.eCc,D.eBL,D.eBU,D.eBu,D.eBs,D.eBr,D.eBT,D.eBA,D.eBm,D.eBp,D.eCa,D.eCb,D.eBx,D.eBN,D.eBM,D.eBP,D.eC2,D.eBZ,D.eC3,D.eBY,D.eBX,D.eC5,D.eBj,D.eBh,D.eBk,D.eBl,D.dta,D.dt1,D.dt7,D.dt8,D.dt9,D.dt2])
v(A.jf,[D.eAR,D.eAV,D.eAE,D.eAD,D.eAK,D.eAO,D.eAe,D.cWo,D.cWq,D.e3Z,D.e3R,D.e3Q,D.fBt,D.f9Q,D.eC7,D.eC0,D.dte,D.dt3,D.dt4])
v(A.aF,[D.R_,D.yY,D.Rv,D.cH,D.ut,D.a_M])
v(A.mY,[D.bdR,D.bvB])
u(D.aH0,D.aOU)
w(D.aOU,A.cl)})()
A.j9(b.typeUniverse,JSON.parse('{"atF":{"ah":[],"w":[]},"a_G":{"ah":[],"w":[]},"aB1":{"ah":[],"w":[]},"aK9":{"ah":[],"w":[]},"aCm":{"ah":[],"w":[]},"XP":{"ah":[],"w":[]},"a0R":{"ah":[],"w":[]},"aH_":{"ai":["atF"]},"bdQ":{"ai":["a_G"]},"bdR":{"aC":[]},"bvB":{"aC":[]},"OV":{"ah":[],"w":[]},"aG0":{"ai":["OV"]},"beu":{"ai":["aB1"]},"buZ":{"ai":["aK9"]},"bhm":{"ai":["aCm"]},"aH0":{"ai":["XP"]},"bkw":{"ai":["a0R"]}}'))
var y={g:". Look over the trades, then press Start to turn it back on.",b:"The chart appears after the first reading."}
var x=(function rtii(){var w=A.ar
return{c:w("ln<u?>"),D:w("EM"),V:w("N<ad>"),O:w("N<u>"),o:w("N<ay<a7<n,@>?>>"),R:w("N<n3>"),t:w("N<a7<n,@>>"),v:w("N<hd>"),L:w("N<+(n,n)>"),T:w("N<+(G,R_)>"),s:w("N<n>"),p:w("N<w>"),n:w("N<R_>"),r:w("N<cH>"),u:w("N<F>"),X:w("N<G>"),w:w("N<Y?>"),W:w("bt<n,G>"),a:w("bt<G,G>"),P:w("a7<n,@>"),f:w("a7<@,@>"),b:w("cu"),K:w("aF"),N:w("n"),E:w("X<ut>"),q:w("lj"),y:w("P"),z:w("@"),S:w("G"),i:w("ag<a7<n,@>>?"),g:w("ag<@>?"),h:w("a7<n,@>?"),Y:w("a7<@,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.cC=new A.u(1,0.12156862745098039,0.7490196078431373,0.592156862745098,B.q)
C.b6a=new A.ln(C.cC,x.c)
C.b9U=new A.b_(0,330,0,1/0)
C.hZ=new A.u(1,0.08627450980392157,0.10588235294117647,0.1803921568627451,B.q)
C.bS=new A.u(1,0.5411764705882353,0.5607843137254902,0.6392156862745098,B.q)
C.rP=new A.u(1,0.0392156862745098,0.050980392156862744,0.09411764705882353,B.q)
C.rQ=new A.u(1,0.9294117647058824,0.9372549019607843,0.9803921568627451,B.q)
C.bT=new A.u(1,0.5529411764705883,0.5843137254901961,0.6705882352941176,B.q)
C.mN=new A.u(1,0.08627450980392157,0.09019607843137255,0.11372549019607843,B.q)
C.wz=new A.u(1,0.9686274509803922,0.5764705882352941,0.10196078431372549,B.q)
C.ol=new A.u(1,0.14901960784313725,0.17647058823529413,0.27058823529411763,B.q)
C.oq=new A.u(1,0.9058823529411765,0.9098039215686274,0.9411764705882353,B.q)
C.O7=new A.u(1,0.06666666666666667,0.08235294117647059,0.1607843137254902,B.q)
C.Ob=new A.u(1,0.12549019607843137,0.14901960784313725,0.23137254901960785,B.q)
C.Of=new A.u(1,0.9725490196078431,0.9450980392156862,0.9490196078431372,B.q)
C.mV=new A.u(1,0.13725490196078433,0.16470588235294117,0.25882352941176473,B.q)
C.On=new A.u(1,0.9372549019607843,0.9411764705882353,0.9607843137254902,B.q)
C.ck=new A.u(1,0.07058823529411765,0.0784313725490196,0.10980392156862745,B.q)
C.d1=new A.u(1,0.9411764705882353,0.33725490196078434,0.41568627450980394,B.q)
C.qH=new A.u(1,0.9568627450980393,0.9607843137254902,0.9803921568627451,B.q)
C.qI=new A.u(1,0.11372549019607843,0.13725490196078433,0.2196078431372549,B.q)
C.bFj=new A.R(0,0,0,7)
C.bFs=new A.R(0,10,0,4)
C.bFK=new A.R(0,4,0,12)
C.bGn=new A.R(10,9,10,9)
C.bGW=new A.R(12,8,12,6)
C.bH3=new A.R(13,7,13,7)
C.aoo=new A.R(16,4,16,40)
C.bIh=new A.R(16,6,16,16)
C.bIn=new A.R(16,8,16,40)
C.bL6=new A.R(4,0,4,10)
C.apf=new A.R(4,0,4,8)
C.bV6=new A.Z(63258,"MaterialIcons",!1)
C.bW2=new A.Z(983124,"MaterialIcons",!1)
C.bWo=new A.Z(983325,"MaterialIcons",!1)
C.asT=new A.Z(983372,"MaterialIcons",!1)
C.bY4=new A.ae(C.asT,18,C.cC,null,null,null)
C.bYw=new A.ae(B.v7,16,null,null,null,null)
C.c0w=new A.ae(B.oF,7,C.cC,null,null,null)
C.c19=new A.ae(B.e5,18,C.cC,null,null,null)
C.c1n=new A.ae(B.r8,20,B.c,null,null,null)
C.c3y=new A.ae(B.v7,18,null,null,null,null)
C.c5r=new A.ae(B.IE,18,null,null,null,null)
C.c5v=new A.ae(B.xg,null,C.d1,null,null,null)
C.c5E=new A.ae(B.k3,18,C.cC,null,null,null)
C.c6O=new A.ae(B.Ie,18,C.d1,null,null,null)
C.cNt=w([B.dD,B.fL,B.ic],x.O)
C.avq=new A.ab(B.aC,B.aH,B.x,C.cNt,null,null)
C.aDb=w([C.d1,B.av,C.cC],x.O)
C.caB=new A.ab(B.a5,B.a9,B.x,C.aDb,null,null)
C.cb8=new A.ab(B.a5,B.a9,B.x,C.aDb,B.lO,null)
C.dqH=w([B.dD,B.ic,B.bG],x.O)
C.cdU=new A.ab(B.aC,B.aH,B.x,C.dqH,null,null)
C.cnE=w([12,24,48],x.X)
C.d5Q=w(["All","Forex","Stocks","Crypto"],x.s)
C.dca=w(["Which market looks strongest right now?","Is Bitcoin going up or down right now?","Why has the agent not bought yet?","Explain RSI like I am new","How do I know when to sell?","What does bullish and bearish mean?"],x.s)
C.fcU=new A.y("The idea","Trading means buying something and selling it later. You make money when you sell for more than you paid, and you lose money when you sell for less. That is all a trade is.")
C.f4i=new A.y("Why prices move","Every price is set by buyers and sellers. When more people want to buy than sell, the price goes up. When more want to sell, it goes down. A chart is simply a picture of that tug of war over time.")
C.f5g=new A.y("Nobody knows the future","No person, app or AI can know for sure where a price goes next. Good traders do not guess. They follow clear rules, keep losses small, and let the winners pay for the losers.")
C.f3E=new A.y("Why practise first","This agent uses Alpaca paper money: real prices, fake dollars. You can learn every step, make mistakes and see real results without risking a cent. Professionals practise this way too.")
C.d8j=w([C.fcU,C.f4i,C.f5g,C.f3E],x.L)
C.dar=w(["When you buy","When you sell for more than you paid","When the market opens"],x.s)
C.b4a=new D.cH("When do you make money on a trade?",C.dar,1,"Profit only exists after you sell higher than you bought.")
C.d4E=w(["More buyers than sellers","The app","The time of day"],x.s)
C.b45=new D.cH("What makes a price go up?",C.d4E,0,"More people wanting to buy pushes the price up.")
C.dyZ=w([C.b4a,C.b45],x.r)
C.hSx=new D.ut("basics","What trading really is","Buyers, sellers and why prices move",4,Q.kX,B.av,"basics",C.d8j,C.dyZ)
C.bX3=new A.Z(983780,"MaterialIcons",!1)
C.eVS=new A.y("One candle = one time slice","On this chart every candle is 5 minutes. It shows four prices: where it started (open), where it ended (close), the highest point (high) and the lowest point (low).")
C.f2C=new A.y("The colours","Green candle: the price closed HIGHER than it opened, buyers won those 5 minutes. Yellow candle: it closed LOWER, sellers won. Many apps use red instead of yellow, it means the same thing.")
C.feh=new A.y("Body and wicks","The thick part (the body) runs from open to close. The thin lines (the wicks) show how far the price went up or down before coming back. A long wick on top means buyers pushed up but sellers pushed it back down.")
C.fb7=new A.y("Reading a row of candles","Several green candles in a row, each closing higher, show buyers in control. Many yellow ones closing lower show sellers in control. Candles that go up and down with no direction mean the market is undecided.")
C.cff=w([C.eVS,C.f2C,C.feh,C.fb7],x.L)
C.day=w(["It closed higher than it opened","It is a good time to buy","The market is closed"],x.s)
C.b48=new D.cH("A green candle means...",C.day,0,"Colour only tells you if it closed above or below where it opened.")
C.cG6=w(["1 day","5 minutes","1 hour"],x.s)
C.b3Y=new D.cH("On this chart one candle covers...",C.cG6,1,"The agent works with 5-minute candles.")
C.dgY=w([C.b48,C.b3Y],x.r)
C.hSz=new D.ut("candles","Reading candles","Open, close, high and low in one shape",5,C.bX3,C.cC,"candles",C.cff,C.dgY)
C.f6s=new A.y("Bullish","An uptrend. The price makes higher highs and higher lows, like climbing stairs. Buyers are in control. Traders call this bullish (a bull attacks upward with its horns).")
C.ffd=new A.y("Bearish","A downtrend. Lower highs and lower lows, like walking down stairs. Sellers are in control. This is bearish (a bear swipes downward).")
C.eXa=new A.y("Sideways","The price bounces between a ceiling and a floor with no clear direction. Most trading signals fail here, so the best move is often to wait.")
C.f9e=new A.y("The golden rule","Trade WITH the trend, not against it. Buying in a downtrend because it looks cheap is how most beginners lose. The agent only buys when the trend turns up.")
C.d8A=w([C.f6s,C.ffd,C.eXa,C.f9e],x.L)
C.d6z=w(["Bearish","Bullish","Sideways"],x.s)
C.b49=new D.cH("Higher highs and higher lows means...",C.d6z,1,"Climbing stairs = uptrend = bullish.")
C.daJ=w(["Work best","Often fail","Are always right"],x.s)
C.b42=new D.cH("In a sideways market, signals...",C.daJ,1,"With no direction, signals flip back and forth.")
C.dzx=w([C.b49,C.b42],x.r)
C.hSs=new D.ut("trend","Trends: up, down, sideways","Bullish, bearish and how to tell",5,B.tu,B.cl,"trend",C.d8A,C.dzx)
C.fgj=new A.y("What an average line is","A moving average is the average closing price of the last few candles, drawn as a smooth line. It hides the small wiggles so you can see the real direction.")
C.eV1=new A.y("Fast line (pink)","The average of the last 9 candles, about 45 minutes. It reacts quickly to new moves.")
C.eWF=new A.y("Slow line (purple)","The average of the last 21 candles, about 1 hour 45 minutes. It moves slowly and shows the bigger direction.")
C.f7v=new A.y("How to read them","Fast line ABOVE slow line: recent prices are higher than older ones, the trend is up. Fast line BELOW: the trend is down. When the price itself is above both lines, buyers are strong.")
C.dsD=w([C.fgj,C.eV1,C.eWF,C.f7v],x.L)
C.dIE=w(["45 minutes","1 day","1 week"],x.s)
C.b4b=new D.cH("The pink fast line averages about...",C.dIE,0,"9 candles x 5 minutes = 45 minutes.")
C.dE2=w(["Trend is up","Trend is down","Market closed"],x.s)
C.b44=new D.cH("Fast line above slow line means...",C.dE2,0,"Recent prices are higher than older prices.")
C.dom=w([C.b4b,C.b44],x.r)
C.hSt=new D.ut("ma","Moving averages","The pink fast line and the purple slow line",6,B.xk,B.bG,"ma",C.dsD,C.dom)
C.fcg=new A.y("Buy signal","When the fast line crosses UP through the slow line, the short-term trend has just turned up. That moment is the buy signal. The agent buys at that point ($100 of the stock or coin), but only if the big trend is rising too. It watches the 10 stocks on weekdays and the 15 liquid crypto majors around the clock, all at the same time, and buys whichever gives a valid entry first.")
C.f4r=new A.y("Sell signal","When the fast line crosses back DOWN through the slow line, the up move is over. That is the sell signal, and the agent closes the trade.")
C.f9p=new A.y("Why it must be fresh","If the cross happened an hour ago, the easy part of the move may be gone. Buying late means buying high. So the agent only acts on a cross that happened since its last check, never on an old one.")
C.fbq=new A.y("The weakness","In sideways markets the lines cross back and forth and give false signals. That is why every trade also has a stop loss: when a signal is wrong, the loss stays small.")
C.djB=w([C.fcg,C.f4r,C.f9p,C.fbq],x.L)
C.duX=w(["Crosses above the slow line","Crosses below the slow line","Is flat"],x.s)
C.b43=new D.cH("The buy signal is when the fast line...",C.duX,0,"Crossing up = trend turning up.")
C.dHA=w(["To avoid buying late","The app is slow","Old crosses are illegal"],x.s)
C.b3W=new D.cH("Why does the agent skip old crosses?",C.dHA,0,"A late entry means buying after most of the move.")
C.d4L=w([C.b43,C.b3W],x.r)
C.hSq=new D.ut("cross","The crossover signal","Exactly when the agent buys and sells",6,B.arS,B.b2,"cross",C.djB,C.d4L)
C.bWy=new A.Z(983477,"MaterialIcons",!1)
C.f8Y=new A.y("What RSI measures","RSI (Relative Strength Index) compares the size of recent rises with recent falls and gives a number from 0 to 100. Above 50, rises have been bigger. Below 50, falls have been bigger.")
C.eYT=new A.y("Above 70: stretched","The price rose very fast. It is called overbought. It often pauses or pulls back, so buying right then is risky. It can still keep rising in a strong trend.")
C.f94=new A.y("Below 30: oversold","The price fell very fast. It often bounces, but in a strong downtrend it can stay low. Oversold is not a reason to buy on its own.")
C.f8d=new A.y("How to use it","Use RSI as a second opinion. A buy signal with RSI between 50 and 70 is healthy. A buy signal with RSI above 75 means the move may already be tired.")
C.d5a=w([C.f8Y,C.eYT,C.f94,C.f8d],x.L)
C.dgO=w(["Oversold","Overbought","Neutral"],x.s)
C.b3V=new D.cH("RSI above 70 is called...",C.dgO,1,"It rose fast and is stretched.")
C.b47=new D.cH("RSI below 30 always means buy.",G.TB,1,"Falling markets can stay oversold. It is a hint, not a signal.")
C.dIw=w([C.b3V,C.b47],x.r)
C.hSy=new D.ut("rsi","RSI: momentum","Is the move strong, stretched or tired?",5,C.bWy,B.cD,"rsi",C.d5a,C.dIw)
C.f_l=new A.y("Decide the exit before you enter","Every agent trade has two exits set before it starts, in dollars: take profit when the trade is up $50, stop loss when it is down $50.")
C.f2w=new A.y("Win the same as you risk","The win (+$50) is the same size as the loss (-$50). So every win cancels one loss: winning 5 out of 10 trades breaks even. More than 5 out of 10 is profit, fewer is a loss. The win rate on the agent screen shows which side it is on.")
C.ePR=new A.y("Size matters most","The agent uses $100 per trade even though the paper account has $100,000. Small trades mean no single mistake can hurt much. Pros rarely risk more than 1 to 2 percent of their money on one trade.")
C.f5L=new A.y("Never move the stop","The biggest beginner mistake is hoping a losing trade comes back and moving the stop lower. Small losses are the cost of doing business. Big losses end accounts.")
C.dCq=w([C.f_l,C.f2w,C.ePR,C.f5L],x.L)
C.csb=w(["5 in 10 trades","9 in 10 trades","Every trade"],x.s)
C.b40=new D.cH("With +$50 wins and -$50 losses, to break even you must win about...",C.csb,0,"Each win (+50) cancels one loss (-50).")
C.dfh=w(["Move the stop lower","Let the stop loss work","Buy more"],x.s)
C.b3Z=new D.cH("A trade is losing. The best move is...",C.dfh,1,"The stop exists to keep losses small.")
C.dl7=w([C.b40,C.b3Z],x.r)
C.hSr=new D.ut("risk","Risk: stop loss and take profit","Why small losses beat big wins",7,B.r9,C.d1,"risk",C.dCq,C.dl7)
C.bX9=new A.Z(983848,"MaterialIcons",!1)
C.eZu=new A.y("Bad days happen","Some days every signal fails. The danger is trying to win it back by trading more and bigger. That is called revenge trading and it is how small losses become big ones.")
C.f4N=new A.y("Daily stop: $50","If the day loses $50, the agent makes no more buys until tomorrow. It walks away and lets the market calm down.")
C.fc7=new A.y("Total brake: $100","If total losses reach $100, the agent pauses completely until you review what happened and turn it back on. Reviewing is the most important part of learning.")
C.eXS=new A.y("Your own rules","When you trade yourself, set the same kind of limits before the day starts, and keep them even when it hurts.")
C.dhh=w([C.eZu,C.f4N,C.fc7,C.eXS],x.L)
C.dk2=w(["Doubles the next trade","Stops buying for the day","Sells everything forever"],x.s)
C.b4_=new D.cH("After losing $50 in a day, the agent...",C.dk2,1,"The daily stop prevents revenge trading.")
C.dgZ=w([C.b4_],x.r)
C.hSu=new D.ut("brakes","Daily stop and total brake","Protecting your account from bad days",4,C.bX9,E.hM,"brakes",C.dhh,C.dgZ)
C.aj7=new A.u(1,0.3843137254901961,0.49411764705882355,0.9176470588235294,B.q)
C.f3w=new A.y("Stocks and funds","SPY, QQQ, Apple, Microsoft, Nvidia, Tesla and Amazon trade on US market days from 9:30 AM to 4:00 PM Eastern Time. Closed at night, on weekends and on holidays.")
C.f4o=new A.y("Overnight gaps","News can come out while the stock market is closed, so the next morning it can open far higher or lower. That is why the agent sells stocks by 3:55 PM and never holds them overnight.")
C.f1q=new A.y("Crypto","Bitcoin, Ethereum and Solana trade all day, every day, including weekends. More hours means more chances, but crypto also moves faster and harder, so stops get hit more often.")
C.faT=new A.y("Funds vs single companies","SPY holds the 500 biggest US companies and QQQ holds 100 big tech companies, so they move more calmly. One company like Tesla can jump a lot on its own news.")
C.cSV=w([C.f3w,C.f4o,C.f1q,C.faT],x.L)
C.d8z=w(["Only weekdays","All day, every day","Only at night"],x.s)
C.b46=new D.cH("When can Bitcoin be traded?",C.d8z,1,"Crypto never closes.")
C.d5p=w(["To avoid overnight gaps","Stocks expire","It is the law"],x.s)
C.b3X=new D.cH("Why sell stocks before the close?",C.d5p,0,"Overnight news can make the price jump at the open.")
C.dpn=w([C.b46,C.b3X],x.r)
C.hSw=new D.ut("hours","Stocks vs crypto","Market hours, weekends and jumpiness",5,B.kw,C.aj7,"hours",C.cSV,C.dpn)
C.f9q=new A.y("Judge many trades, not one","One trade tells you nothing. Luck decides single trades. After 20 to 50 trades you start to see if a method really works. That is why the plan is 2 to 4 weeks of paper trading.")
C.eYE=new A.y("Keep a journal","For each trade write: why you bought, where your stop and target were, what happened, and what you learned. The Trades list on the main screen is the agent's journal.")
C.eUV=new A.y("Follow the rules exactly","The point of the agent is to follow rules perfectly, with no fear and no greed. Check that it did. If it ever breaks a rule, that is a bug to fix before real money.")
C.f1r=new A.y("Before real money","Real money comes only after a long paper test with a positive result, a full review, and money you can truly afford to lose. Never borrow to trade.")
C.dxS=w([C.f9q,C.eYE,C.eUV,C.f1r],x.L)
C.dF_=w(["1","3","20 or more"],x.s)
C.b3U=new D.cH("How many trades before judging a method?",C.dF_,2,"Small samples are mostly luck.")
C.dI3=w(["Borrowed","Money you can afford to lose","Rent money"],x.s)
C.b41=new D.cH("Money for trading should be...",C.dI3,1,"Never trade money you need.")
C.dIr=w([C.b3U,C.b41],x.r)
C.hSv=new D.ut("practice","Practising like a pro","Journals, patience and judging results",5,B.n0,B.bn,"practice",C.dxS,C.dIr)
C.E4=w([C.hSx,C.hSz,C.hSs,C.hSt,C.hSq,C.hSy,C.hSr,C.hSu,C.hSw,C.hSv],A.ar("N<ut>"))
C.dtE=w([],x.n)
C.eyE={basics:0,candles:1,trend:2,ma:3,cross:4,rsi:5,risk:6,brakes:7,hours:8,practice:9}
C.dbl=w(["A $4 profit","A $4 loss","Nothing"],x.s)
C.hWj=new D.cH("You buy at $100 and sell at $96. What happened?",C.dbl,1,"Selling lower than you bought is a loss.")
C.duV=w(["The future price","How the price moved over time","Who is buying"],x.s)
C.hWh=new D.cH("What does a price chart show?",C.duV,1,"A chart is a record of past prices.")
C.dGN=w(["Yes, experts can","Yes, an AI can","No, nobody can"],x.s)
C.hWp=new D.cH("Can anyone know for sure where a price goes next?",C.dGN,2,"Markets are uncertain; rules and stops manage that.")
C.dFr=w(["Trading with real prices and practice money","Trading newspapers","Trading on paper forms"],x.s)
C.hY6=new D.cH("What is paper trading?",C.dFr,0,"Real prices, fake dollars: practice without risk.")
C.dta=w(["It is faster","To learn without risking real money","Practice money earns more"],x.s)
C.hY1=new D.cH("Why practise first?",C.dta,1,"Mistakes cost nothing while you learn.")
C.cs5=w(["Rise","Fall","Stay frozen"],x.s)
C.hWq=new D.cH("More people want to sell than buy. The price will most likely...",C.cs5,1,"Selling pressure pushes prices down.")
C.dgz=w(["Clear rules and small losses","Lucky guesses","Tips from friends"],x.s)
C.hXU=new D.cH("Good traders mostly rely on...",C.dgz,0,"Rules and risk control beat guessing.")
C.cek=w(["$45","$55","$60"],x.s)
C.hXl=new D.cH("You buy $50 of something and it rises 10%. It is now worth...",C.cek,1,"10% of $50 is $5, so $55.")
C.cXF=w(["Buy","Sell","Look at the chart"],x.s)
C.hWH=new D.cH("A trade is only finished when you...",C.cXF,1,"Until you sell, a gain or loss is not locked in.")
C.dFZ=w(["Good traders never lose","Every trader has losing trades","Losses only happen to beginners"],x.s)
C.hWC=new D.cH("Which is true about losses?",C.dFZ,1,"Losing trades are normal; keeping them small is the skill.")
C.cQw=w(["Real dollars are spent","No real money is at risk","It trades in secret"],x.s)
C.hXt=new D.cH("The agent uses Alpaca paper money. That means...",C.cQw,1,"Paper accounts use fake dollars.")
C.dqq=w(["The government","Buyers and sellers agreeing","The app makers"],x.s)
C.hWg=new D.cH("A price is set by...",C.dqq,1,"Each trade is a buyer and seller agreeing on a price.")
C.dBt=w([C.b4a,C.b45,C.hWj,C.hWh,C.hWp,C.hY6,C.hY1,C.hWq,C.hXU,C.hXl,C.hWH,C.hWC,C.hXt,C.hWg],x.r)
C.dab=w(["It closed lower than it opened","It closed higher","Nothing traded"],x.s)
C.hXE=new D.cH("A yellow (or red) candle means...",C.dab,0,"Sellers won that time slice.")
C.deu=w(["Wick","Body","Tail light"],x.s)
C.hWr=new D.cH("The thick part of a candle is called the...",C.deu,1,"The body runs from open to close.")
C.dnl=w(["Wicks","Bodies","Averages"],x.s)
C.hX9=new D.cH("The thin lines above and below are the...",C.dnl,0,"Wicks show the high and the low.")
C.ddV=w(["Open","Close","Highest price"],x.s)
C.hXv=new D.cH("The top of the upper wick shows the...",C.ddV,2,"The tip of the upper wick is the high.")
C.dIV=w(["Lowest price","Open","Average"],x.s)
C.hXN=new D.cH("The bottom of the lower wick shows the...",C.dIV,0,"The tip of the lower wick is the low.")
C.dgK=w(["One","Two","Four"],x.s)
C.hXm=new D.cH("How many prices does one candle show?",C.dgK,2,"Open, high, low and close.")
C.dsm=w(["Buyers pushed up but sellers pushed it back down","The price never moved","The market closed early"],x.s)
C.hXo=new D.cH("A long upper wick means...",C.dsm,0,"The price went high, then fell back before the close.")
C.d4U=w(["Sellers in control","Buyers in control","No direction"],x.s)
C.hX5=new D.cH("Many green candles in a row, each closing higher, show...",C.d4U,1,"Rising closes mean buyers are winning.")
C.d4A=w(["A strong uptrend","The market is undecided","A crash"],x.s)
C.hXC=new D.cH("Candles going up and down with no direction mean...",C.d4A,1,"Mixed candles show indecision.")
C.daA=w(["Green","Yellow","Grey"],x.s)
C.hXk=new D.cH("A candle opened at 10 and closed at 12. Its colour here is...",C.daA,0,"It closed above the open.")
C.dJz=w(["5 candles","12 candles","60 candles"],x.s)
C.hWt=new D.cH("In 1 hour of 5-minute candles there are...",C.dJz,1,"60 minutes divided by 5 is 12.")
C.dr3=w(["The first price in that time","The last price in that time","The highest price"],x.s)
C.hXW=new D.cH('The "close" of a candle is...',C.dr3,1,"Close is where the price ended.")
C.dyo=w([C.b48,C.b3Y,C.hXE,C.hWr,C.hX9,C.hXv,C.hXN,C.hXm,C.hXo,C.hX5,C.hXC,C.hXk,C.hWt,C.hXW],x.r)
C.d6Q=w(["Bullish","Bearish","Sideways"],x.s)
C.hXx=new D.cH("Lower highs and lower lows means...",C.d6Q,1,"Walking down stairs = downtrend = bearish.")
C.dmL=w(["Rise","Fall","Stay the same"],x.s)
C.hY0=new D.cH('"Bullish" means you expect prices to...',C.dmL,0,"A bull attacks upward.")
C.dj7=w(["Rise","Fall","Double"],x.s)
C.hXZ=new D.cH('"Bearish" means you expect prices to...',C.dj7,1,"A bear swipes downward.")
C.dmV=w(["Trade against the trend","Trade with the trend","Ignore the trend"],x.s)
C.hXd=new D.cH("The golden rule of trends is...",C.dmV,1,"Going with the trend wins more often.")
C.d8m=w(["A safe plan","A common beginner mistake","What the agent does"],x.s)
C.hXH=new D.cH("Buying in a downtrend because it looks cheap is...",C.d8m,1,"Cheap can get cheaper.")
C.djz=w(["Sideways","Bullish","Bearish"],x.s)
C.hWL=new D.cH("A price bouncing between a ceiling and a floor is...",C.djz,0,"No higher highs or lower lows: sideways.")
C.dBH=w(["Trade a lot","Wait","Borrow money"],x.s)
C.hWY=new D.cH("In a sideways market the best move is often to...",C.dBH,1,"Patience avoids false signals.")
C.dlw=w(["Up","Down","Flat"],x.s)
C.hX0=new D.cH("When sellers are in control, the trend is...",C.dlw,1,"Sellers push prices down.")
C.dlt=w(["Stairs going up","Stairs going down","A flat road"],x.s)
C.hWi=new D.cH("Which picture fits an uptrend?",C.dlt,0,"Each step a bit higher.")
C.dBr=w(["Turns down","Turns up","Is sideways"],x.s)
C.hXi=new D.cH("The agent only buys when the trend...",C.dBr,1,"It buys the start of up moves.")
C.dzQ=w(["Getting lower","Getting higher","Gone"],x.s)
C.hWx=new D.cH("A trend changes from bearish to bullish. Lows are now...",C.dzQ,1,"Higher lows are the first sign of an uptrend.")
C.dqN=w(["Strong uptrend","Strong downtrend","Sideways"],x.s)
C.hXr=new D.cH("Most trading signals fail in which market?",C.dqN,2,"Without direction, signals flip constantly.")
C.d8k=w([C.b49,C.b42,C.hXx,C.hY0,C.hXZ,C.hXd,C.hXH,C.hWL,C.hWY,C.hX0,C.hWi,C.hXi,C.hWx,C.hXr],x.r)
C.dgy=w(["The average closing price of recent candles","The highest price ever","A news feed"],x.s)
C.hXO=new D.cH("A moving average is...",C.dgy,0,"It smooths prices into a line.")
C.dHp=w(["To hide small wiggles and show direction","To predict news","To make charts colourful"],x.s)
C.hXQ=new D.cH("Why use a moving average?",C.dHp,0,"It filters noise.")
C.dcZ=w(["9","21","100"],x.s)
C.hXa=new D.cH("The purple slow line averages how many candles?",C.dcZ,1,"21 candles, about 1 hour 45 minutes.")
C.dr8=w(["The fast (pink) line","The slow (purple) line","Both the same"],x.s)
C.hXc=new D.cH("Which line reacts faster to new moves?",C.dr8,0,"Fewer candles means quicker reaction.")
C.dHF=w(["Trend is up","Trend is down","Buy now"],x.s)
C.hWZ=new D.cH("Fast line below slow line means...",C.dHF,1,"Recent prices are lower than older ones.")
C.d8X=w(["Buyers are strong","Sellers are strong","Nothing"],x.s)
C.hWl=new D.cH("The price is above both lines. That shows...",C.d8X,0,"Price above its averages = strength.")
C.d4J=w(["The bigger direction","Only the last candle","Tomorrow price"],x.s)
C.hXw=new D.cH("The slow line shows...",C.d4J,0,"It changes slowly and shows the wider trend.")
C.d11=w(["15 minutes","1 hour 45 minutes","1 week"],x.s)
C.hWB=new D.cH("The slow line covers about...",C.d11,1,"21 x 5 minutes = 105 minutes.")
C.cnO=w(["Past prices","Future prices","Opinions"],x.s)
C.hXD=new D.cH("Moving averages are based on...",C.cnO,0,"They average prices that already happened.")
C.d58=w(["Lag behind the price","Lead the price","Never move"],x.s)
C.hXR=new D.cH("Because they use past prices, moving averages...",C.d58,0,"Averages are always a little late.")
C.dq4=w(["A bullish picture","A bearish picture","A closed market"],x.s)
C.hX_=new D.cH("Both lines pointing up and the price above them is...",C.dq4,0,"Everything points up.")
C.dfg=w(["Trending strongly","Sideways","Crashing"],x.s)
C.hY_=new D.cH("When the two lines are tangled together, the market is often...",C.dfg,1,"Tangled lines mean no clear direction.")
C.dBb=w([C.b4b,C.b44,C.hXO,C.hXQ,C.hXa,C.hXc,C.hWZ,C.hWl,C.hXw,C.hWB,C.hXD,C.hXR,C.hX_,C.hY_],x.r)
C.dgw=w(["Crosses below the slow line","Crosses above the slow line","Touches the price"],x.s)
C.hWf=new D.cH("The sell signal is when the fast line...",C.dgw,0,"Crossing down = the up move is over.")
C.dGK=w(["About $100","$5,000","All the money"],x.s)
C.hY7=new D.cH("How much does the agent put into one trade?",C.dGK,0,"Every trade is $100 of the stock (weekdays) or coin (weekends) itself.")
C.dB5=w(["A fresh signal","An old signal","Not a signal at all ever"],x.s)
C.hXI=new D.cH("A cross that happened an hour ago is...",C.dB5,1,"Fresh means since the last check.")
C.csf=w(["Sideways markets","Strong trends","Closed markets"],x.s)
C.hXM=new D.cH("Crossovers give many false signals in...",C.csf,0,"Lines cross back and forth with no direction.")
C.dpe=w(["The stop loss","Buying more","Ignoring it"],x.s)
C.hWA=new D.cH("What protects you when a signal is wrong?",C.dpe,0,"The stop keeps the loss small.")
C.diT=w(["Just changed direction","Ended forever","Doubled"],x.s)
C.hXX=new D.cH("The crossover tells you the short-term trend has...",C.diT,0,"A cross marks a turn.")
C.d22=w(["1 second","5 minutes","1 day"],x.s)
C.hXP=new D.cH("The agent checks every market on the list every...",C.d22,1,"The automatic check runs every 5 minutes and looks at all of the day markets at once.")
C.d6d=w(["Buying higher, with less room to rise","A guaranteed win","A cheaper price"],x.s)
C.hWu=new D.cH("Buying late in a move usually means...",C.d6d,0,"Most of the move is already gone.")
C.duq=w(["Trust it more","Trust it less","Bet bigger"],x.s)
C.hXG=new D.cH("If a signal fails often on one market, you should...",C.duq,1,"Check how often it worked before trusting it.")
C.d66=w(["Buys more","Sells","Waits a week"],x.s)
C.hXn=new D.cH("When the agent holds a trade and the fast line crosses down, it...",C.d66,1,"The sell signal closes the trade.")
C.cNo=w(["Yes","No","Only on Fridays"],x.s)
C.hX2=new D.cH("Does a buy signal guarantee the price will rise?",C.cNo,1,"Signals improve the odds; they never guarantee.")
C.d9O=w(["Holds no other position","Already holds three","Has lost $100"],x.s)
C.hY8=new D.cH("The agent buys on a signal only if it...",C.d9O,0,"One position at a time.")
C.dHw=w([C.b43,C.b3W,C.hWf,C.hY7,C.hXI,C.hXM,C.hWA,C.hXX,C.hXP,C.hWu,C.hXG,C.hXn,C.hX2,C.hY8],x.r)
C.dlh=w(["0 to 100","1 to 10","-50 to 50"],x.s)
C.hXK=new D.cH("RSI is a number from...",C.dlh,0,"It always sits between 0 and 100.")
C.dwA=w(["Rises were bigger than falls","Falls were bigger than rises","Nothing moved"],x.s)
C.hWW=new D.cH("RSI above 50 means recent...",C.dwA,0,"Above 50 = buyers stronger lately.")
C.dgN=w(["Overbought","Oversold","Balanced"],x.s)
C.hX4=new D.cH("RSI below 30 is called...",C.dgN,1,"It fell fast and is stretched downward.")
C.du4=w(["Momentum: strength of recent moves","The company profit","Trading volume"],x.s)
C.hXf=new D.cH("RSI measures...",C.du4,0,"It compares gains with losses.")
C.d5U=w(["Healthy","Very stretched","Impossible"],x.s)
C.hWJ=new D.cH("A buy signal with RSI 60 is...",C.d5U,0,"Between 50 and 70 is healthy strength.")
C.ddF=w(["Just starting","Tired and stretched","Guaranteed"],x.s)
C.hWm=new D.cH("A buy signal with RSI 80 means the move may be...",C.ddF,1,"Very high RSI often comes before a pause.")
C.dkU=w(["As a second opinion","As the only reason to trade","Never"],x.s)
C.hWP=new D.cH("Best way to use RSI?",C.dkU,0,"Combine it with the trend signal.")
C.dvL=w(["For a while","Never","Only one candle"],x.s)
C.hXe=new D.cH("In a strong uptrend, RSI can stay above 70...",C.dvL,0,"Strong trends can stay overbought.")
C.dqe=w(["Balanced buyers and sellers","Market closed","Crash coming"],x.s)
C.hXg=new D.cH("RSI of 50 means...",C.dqe,0,"50 is the middle.")
C.d8V=w(["Rose very fast","Fell very fast","Did not move"],x.s)
C.hXS=new D.cH("Overbought means prices...",C.d8V,0,"Overbought = rose fast.")
C.cPA=w(["Stay oversold and keep falling","Only go up","Freeze the market"],x.s)
C.hWR=new D.cH("Oversold in a strong downtrend can...",C.cPA,0,"Oversold is not a reason to buy on its own.")
C.cLE=w(["Sellers a little stronger","Extreme buying","Extreme selling"],x.s)
C.hX6=new D.cH("RSI 45 suggests...",C.cLE,0,"Just below 50: sellers slightly ahead.")
C.dkS=w([C.b3V,C.b47,C.hXK,C.hWW,C.hX4,C.hXf,C.hWJ,C.hWm,C.hWP,C.hXe,C.hXg,C.hXS,C.hWR,C.hX6],x.r)
C.dIL=w(["When the trade is up $50","When the trade is up $5","Never"],x.s)
C.hXT=new D.cH("The agent take profit is...",C.dIL,0,"It sells when the trade is up $50.")
C.dAJ=w(["When the trade is down $50","When the trade is down $500","It has none"],x.s)
C.hXy=new D.cH("The agent stop loss is...",C.dAJ,0,"It sells when the trade is down $50.")
C.doV=w(["A planned exit that limits a loss","A way to stop the app","A bonus"],x.s)
C.hWz=new D.cH("A stop loss is...",C.doV,0,"It sells automatically when the loss reaches a set size.")
C.de9=w(["Before entering the trade","After it goes wrong","Never"],x.s)
C.hWI=new D.cH("When should you decide your exits?",C.de9,0,"Plan exits first, while calm.")
C.dkF=w(["So no single mistake hurts much","It is the maximum allowed","To lose faster"],x.s)
C.hWQ=new D.cH("Why does the agent use only about $100 per trade?",C.dkF,0,"Small size protects the account.")
C.dIn=w(["1 to 2 percent","50 percent","100 percent"],x.s)
C.hXs=new D.cH("Pros rarely risk more than about ... of their money on one trade.",C.dIn,0,"Small risk per trade keeps them in the game.")
C.div=w(["$0","+$100","-$100"],x.s)
C.hXF=new D.cH("Win $50 twice and lose $50 twice. Your total is...",C.div,0,"50 + 50 - 50 - 50 = 0.")
C.dsY=w(["Profitable","Break even","A loss"],x.s)
C.hXz=new D.cH("Winning half the time with 2 to 1 reward to risk is...",C.dsY,0,"Each win is twice each loss.")
C.dei=w(["Turns small losses into big ones","Guarantees a win","Has no effect"],x.s)
C.hWV=new D.cH('Moving your stop lower to "give it room" usually...',C.dei,0,"Hope is not a plan.")
C.d71=w(["1 to 1","1 to 2","10 to 1"],x.s)
C.hX1=new D.cH("Reward to risk of the agent is...",C.d71,0,"$50 target vs $50 stop: the same size.")
C.crJ=w(["Can end an account","Are rare","Do not matter"],x.s)
C.hY4=new D.cH("Big losses are dangerous because they...",C.crJ,0,"A 50% loss needs a 100% gain to recover.")
C.cV2=w(["Selling when the planned gain is reached","Buying more","Holding forever"],x.s)
C.hWO=new D.cH("Take profit means...",C.cV2,0,"It locks in the win.")
C.dcv=w([C.b40,C.b3Z,C.hXT,C.hXy,C.hWz,C.hWI,C.hWQ,C.hXs,C.hXF,C.hXz,C.hWV,C.hX1,C.hY4,C.hWO],x.r)
C.dwG=w(["Trading more to win losses back","Taking a break","Following rules"],x.s)
C.hXb=new D.cH("Revenge trading means...",C.dwG,0,"It usually makes losses bigger.")
C.d6F=w(["$100 total losses","$25 total losses","Never"],x.s)
C.hWK=new D.cH("The total brake pauses the agent at...",C.d6F,0,"$100 total demo losses.")
C.d6e=w(["An admin, after a review","It turns itself on","Nobody ever"],x.s)
C.hX7=new D.cH("Who turns the agent back on after the $100 brake?",C.d6e,0,"A human review comes first.")
C.cel=w(["$50","$1","$500"],x.s)
C.hWs=new D.cH("The daily stop is...",C.cel,0,"If the day loses $50, no more buys.")
C.d17=w(["Stop and reset","Trade bigger","Ignore your limits"],x.s)
C.hXL=new D.cH("Bad days happen. The best response is...",C.d17,0,"Walking away protects your money.")
C.dnx=w(["Before the day starts","After you lose","Only on weekends"],x.s)
C.hWn=new D.cH("Limits should be set...",C.dnx,0,"Decide limits while calm.")
C.dD5=w(["Reviewing what happened","Forgetting it","Blaming the market"],x.s)
C.hWX=new D.cH("The most important part of learning after a bad run is...",C.dD5,0,"Reviews turn losses into lessons.")
C.cQ0=w(["Yes, exits still work","No, it freezes","It buys more instead"],x.s)
C.hXp=new D.cH("After the daily stop, can the agent still sell an open trade?",C.cQ0,0,"The stop blocks new buys, not exits.")
C.dHV=w(["Protect the account from bad days","Make more trades","Win every day"],x.s)
C.hXj=new D.cH("Brakes are there to...",C.dHV,0,"They cap the damage.")
C.d8n=w(["Stop trading and rethink","Raise the limits","Borrow money"],x.s)
C.hWT=new D.cH("If you keep breaking your own limits, you should...",C.d8n,0,"Rules only work when kept.")
C.dzX=w(["The next day","Never","Every minute"],x.s)
C.hXq=new D.cH("The daily stop resets...",C.dzX,0,"A new Eastern Time day starts fresh.")
C.dmw=w(["Can lose everything on a bad day","Always wins","Pays no fees"],x.s)
C.hWv=new D.cH("A trader with no loss limits...",C.dmw,0,"Limits are the safety net.")
C.dGC=w(["Pause","Trade faster","Bet bigger"],x.s)
C.hWk=new D.cH("Feeling angry after a loss is a sign to...",C.dGC,0,"Emotions lead to bad trades.")
C.d8I=w([C.b4_,C.hXb,C.hWK,C.hX7,C.hWs,C.hXL,C.hWn,C.hWX,C.hXp,C.hXj,C.hWT,C.hXq,C.hWv,C.hWk],x.r)
C.daB=w(["9:30 AM to 4:00 PM Eastern","24 hours","8 PM to midnight"],x.s)
C.hWD=new D.cH("US stock market hours are...",C.daB,0,"On market days only.")
C.hWw=new D.cH("Is the US stock market open on Saturday?",U.a6Y,1,"Weekends are closed.")
C.dG8=w(["A jump between the close and the next open","A break in the chart software","A holiday"],x.s)
C.hXh=new D.cH("An overnight gap is...",C.dG8,0,"News while closed moves the next open.")
C.d16=w(["Faster and harder","Slower","Exactly the same"],x.s)
C.hWU=new D.cH("Crypto compared with SPY usually moves...",C.d16,0,"Crypto is more jumpy.")
C.duS=w(["The 500 biggest US companies","One company","Bitcoin"],x.s)
C.hY2=new D.cH("SPY holds...",C.duS,0,"It is a fund of 500 companies.")
C.dJx=w(["They spread over many companies","They are closed","They are crypto"],x.s)
C.hWe=new D.cH("Why do funds like SPY move more calmly?",C.dJx,0,"One bad company matters less.")
C.dB8=w(["3:55 PM Eastern","Midnight","Noon"],x.s)
C.hXV=new D.cH("The agent sells stocks by...",C.dB8,0,"Before the 4:00 PM close.")
C.d8o=w(["Sunday 5 PM to Friday 5 PM Eastern","Only 9:30 to 4","Only weekends"],x.s)
C.hWE=new D.cH("Forex (currency pairs) trades...",C.d8o,0,"Real forex is closed on weekends.")
C.ddG=w(["The broker itself","The real world market","The government"],x.s)
C.hWN=new D.cH("OTC prices at a broker on weekends come from...",C.ddG,0,"They are made by the broker and can differ.")
C.dwW=w(["Do not trade","Trade double","Trade at night"],x.s)
C.hX8=new D.cH("On a US market holiday, stocks...",C.dwW,0,"Holidays are closed days.")
C.ceE=w(["More often","Never","Less often"],x.s)
C.hXY=new D.cH("Because crypto moves fast, stop losses are hit...",C.ceE,0,"Bigger swings reach stops sooner.")
C.dB7=w(["Its own news","Weekend rules","The colour of candles"],x.s)
C.hXJ=new D.cH("One company like Tesla can jump a lot because of...",C.dB7,0,"Single stocks react to company news.")
C.dr_=w([C.b46,C.b3X,C.hWD,C.hWw,C.hXh,C.hWU,C.hY2,C.hWe,C.hXV,C.hWE,C.hWN,C.hX8,C.hXY,C.hXJ],x.r)
C.dfp=w(["Why you entered, your exits and what happened","Only wins","Nothing"],x.s)
C.hWG=new D.cH("A trading journal records...",C.dfp,0,"It shows what really works.")
C.hX3=new D.cH("One winning trade proves a method works.",G.TB,1,"One trade can be pure luck.")
C.djN=w(["2 to 4 weeks","1 hour","1 day"],x.s)
C.hWo=new D.cH("The plan is to paper trade for...",C.djN,0,"Enough time for many trades.")
C.dod=w(["A bug to fix before real money","Fine","A bonus"],x.s)
C.hWy=new D.cH("If the agent ever breaks a rule, that is...",C.dod,0,"Rules must be followed exactly.")
C.dte=w(["A long positive paper test and a full review","One good day","A tip from a friend"],x.s)
C.hY3=new D.cH("Before using real money you need...",C.dte,0,"Evidence first.")
C.da5=w(["Worse than a coin flip","Excellent","Guaranteed"],x.s)
C.hXA=new D.cH("Signals that worked under 50% of the time are...",C.da5,0,"Do not trust them.")
C.d5j=w(["Never a good idea for beginners","Smart","Required"],x.s)
C.hXu=new D.cH("Borrowing money to trade is...",C.d5j,0,"Borrowed losses still have to be paid.")
C.dc2=w(["The agent journal","An advert","A game"],x.s)
C.hXB=new D.cH("The Trades list on the main screen is...",C.dc2,0,"Every buy and sell is recorded.")
C.dpu=w(["No fear and no greed","Lots of emotion","Random choices"],x.s)
C.hWS=new D.cH("The point of an agent is to follow rules with...",C.dpu,0,"Discipline is its strength.")
C.cTz=w(["+$100","-$100","$0"],x.s)
C.hY5=new D.cH("After 10 trades you have 6 wins at +$50 and 4 losses at -$50. Total?",C.cTz,0,"6 x 50 = 300; 4 x 50 = 200; 300 - 200 = +100.")
C.cY_=w(["Review the trades calmly","Quit forever without looking","Double the size"],x.s)
C.hWF=new D.cH("A losing week means you should...",C.cY_,0,"Reviews find what to fix.")
C.dEK=w(["Patient and disciplined","Lucky","Fast clickers"],x.s)
C.hWM=new D.cH("The best traders are mostly...",C.dEK,0,"Patience and rules win over time.")
C.dii=w([C.b3U,C.b41,C.hWG,C.hX3,C.hWo,C.hWy,C.hY3,C.hXA,C.hXu,C.hXB,C.hWS,C.hY5,C.hWF,C.hWM],x.r)
C.dLS=new A.bl(C.eyE,[C.dBt,C.dyo,C.d8k,C.dBb,C.dHw,C.dkS,C.dcv,C.d8I,C.dr_,C.dii],A.ar("bl<n,ag<cH>>"))
C.eAE={EUR:0,USD:1,GBP:2,JPY:3,CAD:4,AUD:5,NZD:6,CHF:7,TRY:8,NOK:9,THB:10}
C.ff_=new A.y("\u20ac",B.dS)
C.ffW=new A.y("$",B.eQ)
C.eV2=new A.y("\xa3",B.dc)
C.f3A=new A.y("\xa5",B.bA)
C.f1s=new A.y("C$",B.hK)
C.f4_=new A.y("A$",B.cW)
C.eUl=new A.y("NZ",B.aD)
C.f7U=new A.y("Fr",B.eG)
C.fcZ=new A.y("TL",B.fE)
C.fbZ=new A.y("kr",B.fM)
C.eYW=new A.y("TH",B.yO)
C.a8m=new A.bl(C.eAE,[C.ff_,C.ffW,C.eV2,C.f3A,C.f1s,C.f4_,C.eUl,C.f7U,C.fcZ,C.fbZ,C.eYW],A.ar("bl<n,+(n,u)>"))
C.c0Y=new A.ae(B.oF,5,B.b2,null,null,null)
C.eHj=new A.C(B.hh,C.c0Y,null)
C.f9z=new A.y(C.wz,"HOLDING")
C.fc9=new A.y(C.cC,"PASSES")
C.fci=new A.y(C.d1,"FALLING")
C.fcq=new A.y(C.d1,"BENCHED")
C.fhv=new A.aR(C.cC,B.tu,"up")
C.fhQ=new A.aR(1,"Live signals",C.asT)
C.bWO=new A.Z(983635,"MaterialIcons",!0)
C.fhY=new A.aR(E.hM,C.bWO,"Moving sideways")
C.fi5=new A.aR(C.d1,B.a4I,"down")
C.fiz=new A.aR(2,"Ask tutor",B.v7)
C.fiR=new A.aR(B.b2,B.n1,"Waiting for data")
C.fjs=new A.aR(C.cC,B.tu,"Trending up")
C.fjz=new A.aR(C.d1,B.a4I,"Trending down")
C.fjD=new A.aR(0,"Lessons",B.nP)
C.fkH=new A.aR(B.bQ,B.n1,"waiting")
C.foR=new A.aY([B.Dz,C.cC,"Signal alerts are ON: only STRONG BUY or SELL signals (all 5 confirmations), built for a 15\u201330 minute expiry, while NGMY is open or in the background.",null])
C.fpF=new A.aY([B.asC,E.hM,"Signal alerts are unlocked. Allow notifications so the app can tell you when a STRONG signal is given.","Allow"])
C.c_e=new A.ae(B.oF,8,C.cC,null,null,null)
C.fQz=new A.I(!0,C.cC,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hf2=new A.D("LIVE",null,C.fQz,null,null,null,null,null,null,null,null,null)
C.dvK=w([C.c_e,B.b9,C.hf2],x.p)
C.fu7=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,C.dvK,null)
C.c_G=new A.ae(B.r8,14,B.c,null,null,null)
C.hlH=new A.D("Learn",null,B.oa,null,null,null,null,null,null,null,null,null)
C.d9R=w([C.c_G,B.dr,C.hlH],x.p)
C.fua=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,C.d9R,null)
C.fIO=new A.I(!0,E.hM,null,null,null,null,12,B.Q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fJB=new A.I(!0,B.c,null,null,null,null,11.5,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fK8=new A.I(!0,B.c,null,null,null,null,34,B.F,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fKF=new A.I(!0,B.c,null,null,null,null,36,B.F,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fKU=new A.I(!0,B.c,null,null,null,null,14,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,F.Ai,null,null)
C.fLG=new A.I(!0,B.ae,null,null,null,null,10.5,B.u,null,0.9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fMT=new A.I(!0,C.wz,null,null,null,null,11,B.Q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fNd=new A.I(!0,B.ae,null,null,null,null,11.5,B.F,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fP8=new A.I(!0,C.cC,null,null,null,null,11.5,B.Q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fPg=new A.I(!0,C.d1,null,null,null,null,12,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fQ7=new A.I(!0,C.cC,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fQo=new A.I(!0,C.d1,null,null,null,null,11.5,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fQw=new A.I(!0,C.d1,null,null,null,null,11.5,B.Q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aZ_=new A.I(!0,E.hM,null,null,null,null,11.5,B.Q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fUn=new A.I(!0,C.cC,null,null,null,null,12.5,B.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVk=new A.I(!0,B.c,null,null,null,null,22,B.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fVY=new A.I(!0,C.d1,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aZI=new A.I(!0,C.d1,null,null,null,null,11.5,B.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fXc=new A.I(!0,B.ae,null,null,null,null,9.5,B.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h_a=new A.D("Ask the tutor",null,B.cm,null,null,null,null,null,null,null,null,null)
C.aYf=new A.I(!0,C.d1,null,null,null,null,12.5,B.Q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h_k=new A.D("Not quite. Try again.",null,C.aYf,null,null,null,null,null,null,null,null,null)
C.h0g=new A.D("Win rate ($100 trades)",null,B.M0,null,null,null,null,null,null,null,null,null)
C.h0i=new A.D("All 10 lessons done!",null,null,null,null,null,null,null,null,null,null,null)
C.h0p=new A.D("10 short lessons. Each one shows you the idea live on the real markets the agent is watching.",null,W.Fn,null,null,null,null,null,null,null,null,null)
C.h1P=new A.D("Wrong. You have one more try.",null,C.aYf,null,null,null,null,null,null,null,null,null)
C.h3l=new A.D("Turn the agent back on?",null,null,null,null,null,null,null,null,null,null,null)
C.fXw=new A.I(!0,B.c,null,null,null,null,9.5,B.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h5X=new A.D("ALL SYSTEMS",null,C.fXw,null,null,null,null,null,null,null,null,null)
C.h6V=new A.D("Built for a 15\u201330 minute expiry. Do NOT use this for 1\u20135 minute trades.",null,C.aZI,null,null,null,null,null,null,null,null,null)
C.hcA=new A.D("Signal alerts are now unlocked. When a market says ENTER UP or ENTER DOWN, the app will tell you the market, the direction and the duration. Allow notifications to receive them.",null,null,null,null,null,null,null,null,null,null,null)
C.b_9=new A.D("Balance",null,B.X4,null,null,null,null,null,null,null,null,null)
C.hfv=new A.D("Allow notifications",null,null,null,null,null,null,null,null,null,null,null)
C.fSS=new A.I(!0,B.aR,null,null,null,null,10.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hgb=new A.D("5 of 10\n= break even",null,C.fSS,null,B.dJ,null,null,null,null,null,null,null)
C.hig=new A.D("Check now",null,B.cm,null,null,null,null,null,null,null,null,null)
C.hiW=new A.D("Learn to trade",null,B.q9,null,null,null,null,null,null,null,null,null)
C.hln=new A.D("Turn back on",null,null,null,null,null,null,null,null,null,null,null)
C.hlL=new A.D("The $100 brake paused the agent. Turning it back on means you have reviewed it. The running demo profit and loss starts again from $0.",null,null,null,null,null,null,null,null,null,null,null)
C.hSE=new D.yY("Nvidia","N",B.NI)
C.hSG=new D.yY("Ethereum","\u039e",C.aj7)
C.hSJ=new D.yY("S&P 500 fund","S&P",B.cl)
C.hSK=new D.yY("Bitcoin","B",C.wz)
C.hSM=new D.yY("Tesla","T",B.bA)
C.hSN=new D.yY("Microsoft","M",B.bm)
C.hSO=new D.yY("Nasdaq 100 fund","Q",B.cD)
C.boI=new A.u(1,0.6,0.27058823529411763,1,B.q)
C.hSQ=new D.yY("Solana","S",C.boI)
C.hSS=new D.yY("Apple","A",B.cT)
C.hSV=new D.yY("Amazon","a",B.av)})();(function staticFields(){$.DL=A.a([],A.ar("N<a_M>"))
$.ahh=!1
$.hfW=""
$.aLG=0
$.fiu=0})()};
(a=>{a["7DBtY5bBRq+ZWREnvXnqnb3fIZ4="]=a.current})($__dart_deferred_initializers__);