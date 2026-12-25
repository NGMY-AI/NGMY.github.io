((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Q,R,E,H,I,S,T,F,K,L,D={
htT(){return new D.atl(null)},
eAa(d){var w=J.a2(d),v=D.dB(w.h(d,"reading")).h(0,"action"),u=J.l(v==null?"":v)
if(B.a.Z(u,"ENTER UP"))return 0
if(B.a.Z(u,"ENTER DOWN"))return 1
if(!J.z(w.h(d,"open"),!0))return 4
return 2+(100-D.c2(D.dB(w.h(d,"reading")).h(0,"score")))/1000},
hEh(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=A.a([],x.n)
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
k.push(new D.QM(o,q,p))}if(g!=null&&A.v(g.h(0,"symbol"))===e){w=g.h(0,"entryAt")
o=A.bm(A.v(w==null?"":w))
if(g.h(0,"spot")!=null)n=D.c2(g.h(0,"spot"))
else n=t.b(g.h(0,"option"))?0:D.c2(g.h(0,"entryPrice"))
if(o!=null&&n>0&&!B.d.aS(k,new D.fDQ(o,f)))k.push(new D.QM(o,"In "+D.ea(n,!0,!1),f))}return k},
fv0(d){var w
switch(d){case"SPY":w=C.hPZ
break
case"QQQ":w=C.hQ3
break
case"AAPL":w=C.hQ7
break
case"MSFT":w=C.hQ2
break
case"NVDA":w=C.hPU
break
case"TSLA":w=C.hQ1
break
case"AMZN":w=C.hQa
break
case"BTC/USD":w=C.hQ_
break
case"ETH/USD":w=C.hPW
break
case"SOL/USD":w=C.hQ5
break
default:w=new D.yS(d,d.length===0?"?":d[0],B.b2)
break}return w},
bCx(d,e){var w,v,u=null,t=d.split("/")
if(t.length===2&&C.a7W.am(0,t[0])&&C.a7W.am(0,t[1])){t=d.split("/")
w=new D.fpK(e)
return new A.a6(e*1.25,e,new A.an(B.a0,u,B.ac,B.t,A.a([A.ao(u,w.$1(t[0]),u,u,0,u,0,u),A.ao(0,w.$1(t[1]),u,u,u,0,u,u)],x.p),u),u)}v=D.fv0(d)
w=v.b
return A.r(B.A,A.c(w,u,u,u,u,u,u,A.n(u,u,B.c,u,u,u,u,u,u,u,u,w.length>1?e*0.32:e*0.52,u,u,B.u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.f,u,u,new A.q(v.c,u,u,u,u,u,B.a7),u,e,u,u,u,u,u,e)},
fvl(d){var w,v=x.g.a(d.h(0,"markets"))
if(v==null)v=B.bK
v=J.cJ(v,x.f)
v=A.ct(v,new D.fvm(),v.$ti.k("K.E"),x.P)
w=A.A(v,A.a0(v).k("K.E"))
return w},
dB(d){var w=x.N,v=x.z
return x.f.b(d)?A.a4(d,w,v):A.S(w,v)},
c2(d){var w
if(typeof d=="number")w=d
else{w=A.cK(A.v(d==null?"":d))
if(w==null)w=0}return w},
bDV(d){var w=x.g.a(D.dB(J.t(d,"chart")).h(0,"points"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.fzC(),w.$ti.k("K.E"),x.P)
w=A.A(w,A.a0(w).k("K.E"))
return w},
ea(d,e,f){var w,v=A.pp(B.h.a7(Math.abs(d),2),A.ag("\\B(?=(\\d{3})+(?!\\d))",!0,!1,!1,!1),new D.fwp(),null)
if(d<0)w="-"
else w=f&&d>0?"+":""
return w+(e?"$":"")+v},
Lw(d){var w=B.n.F(A.d5(d),12)===0?12:B.n.F(A.d5(d),12),v=B.a.b3(B.n.v(A.fI(d)),2,"0"),u=A.d5(d)<12?"AM":"PM"
return""+w+":"+v+" "+u},
Sg(d){var w=d.ac(),v=new D.fDK(),u=v.$3(A.bK(w),3,2).bO(252e8),t=v.$3(A.bK(w),11,1).bO(216e8),s=w.bO(0-A.dE(0,!w.dn(u)&&w.dn(t)?4:5,0,0,0,0).a)
return A.cb(A.bK(s),A.bU(s),A.c6(s),A.d5(s),A.fI(s),0,0,0)},
aQ0(d){var w,v,u,t=d==null,s=A.v(t?"":d).split("-")
if(s.length!==3)return A.v(t?"":d)
w=A.co(s[1],null)
t=B.iP[B.n.D((w==null?1:w)-1,0,11)]
v=s[2]
u=A.co(v,null)
return t+" "+A.v(u==null?v:u)+", "+s[0]},
hfl(d){var w,v=A.bm(A.v(d==null?"":d))
if(v==null)return""
w=D.Sg(v)
return B.iP[A.bU(w)-1]+" "+A.c6(w)+" at "+D.Lw(w)+" ET"},
hhg(d){var w,v,u=d.split(", ")
if(u.length>=4){w=u[1]
v=u[3]
return w+", "+A.aF(v," ET","")}return d},
hzo(d){return d.length===0?d:d[0].toUpperCase()+B.a.aZ(d,1)},
iir(d){var w=B.a.cd(d,"(")
return B.a.i(w>0?B.a.aw(d,0,w):d)},
hsG(d){return new D.OH(d,null)},
hxO(d){var w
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
hC9(){var w=D.Sg(new A.Y(Date.now(),0,!1).ac()),v=B.n.F(A.fI(w),5)
return"at "+D.Lw(A.cb(A.bK(w),A.bU(w),A.c6(w),A.d5(w),A.fI(w),0,0,0).bO(A.dE(0,0,0,0,5-v,0).a))+" ET"},
i91(d){if(B.a.Z(d,"ENTER UP"))return C.cC
if(B.a.Z(d,"ENTER DOWN"))return C.d1
if(B.a.q(d,"SKIP")||B.a.q(d,"TOO LATE"))return C.d1
if(B.a.Z(d,"MARKET CLOSED"))return B.bQ
return E.hM},
hDe(a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3="mom1h",a4=J.a2(b0),a5=D.dB(a4.h(b0,"reading")),a6=D.dB(a5.h(0,"timing")),a7=D.bDV(b0),a8=a4.h(b0,"asset")
if(a8==null)a8=a4.h(b0,"symbol")
w=J.l(a8==null?"":a8)
a8=a5.h(0,"action")
v=J.l(a8==null?"WAITING FOR DATA":a8)
u=D.i91(v)
t=B.h.D(D.c2(a5.h(0,"score")),0,100)
a8=x.g.a(a5.h(0,"notes"))
if(a8==null)a8=B.bK
a8=J.b9(a8,new D.fAs(),x.N)
s=A.A(a8,a8.$ti.k("ak.E"))
r=D.c2(a4.h(b0,"changePct"))
a8=a9.a
q=a8?B.c.j(0.92):C.hY
p=A.p(20)
o=B.a.Z(v,"ENTER")
if(o)n=u.j(0.6)
else n=a8?B.c:C.mS
n=A.M(n,B.r,o?1.6:1)
m=x.V
l=A.a([new A.ad(0,B.I,a9.gIo(),B.hT,14)],m)
k=D.bCx(w,28)
o=A.c(w,a2,a2,a2,a2,a2,a2,A.n(a2,a2,a8?C.cj:B.c,a2,a2,a2,a2,a2,a2,a2,a2,14,a2,a2,B.F,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
j=a4.h(b0,"name")
j=J.l(j==null?"":j)
i=x.p
j=A.a([k,B.ar,A.E(A.x(A.a([o,A.c(j,a2,a2,a2,a2,a2,a2,A.n(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.B,a2,B.e,B.j,0,B.p),1)],i)
if(a7.length>2)B.d.u(j,A.a([new A.a6(58,26,A.b4(a2,a2,a2,new D.bvb(a7,r>=0?C.cC:C.d1,a2),B.aw),a2),B.ar],i))
o=D.hD7(b0)
o=A.c(o,a2,a2,a2,a2,a2,a2,A.n(a2,a2,a8?C.cj:B.c,a2,a2,a2,a2,a2,a2,a2,a2,14,a2,a2,B.F,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
k=r>=0
h=k?"+":""
g=B.h.a7(r,2)
f=J.z(a4.h(b0,"kind"),"forex")?"30m":"4h"
j.push(A.x(A.a([o,A.c(h+g+"% \xb7 "+f,a2,a2,a2,a2,a2,a2,A.n(a2,a2,k?C.cC:C.d1,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.P,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.dz,a2,B.e,B.j,0,B.p))
o=A.a([A.B(j,B.m,a2,B.e,B.j,0,a2,a2)],i)
k=x.f
if(k.b(a4.h(b0,"v2")))B.d.u(o,A.a([B.ad,D.ijY(a9,b0)],i))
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
f=A.r(a2,A.W(e?B.pJ:B.qX,B.c,a2,a2,a2,34),B.f,a2,a2,new A.q(f,a2,a2,a2,a2,a2,B.a7),a2,52,a2,a2,a2,a2,a2,52)
a1=A.c(e?"ENTER UP":"ENTER DOWN",a2,a2,a2,a2,a2,a2,C.fSY,a2,a2,a2)
B.d.u(j,A.a([B.ad,A.r(a2,A.x(A.a([f,B.ak,a1,A.c(e?"BUY / CALL":"SELL / PUT",a2,a2,a2,a2,a2,a2,C.fKR,a2,a2,a2),B.Y,new D.aC3(a0,a2),B.Y,A.B(A.a([A.x(A.a([A.c(B.h.a7(D.c2(k.h(0,"durationMin")),0)+" min",a2,a2,a2,a2,a2,a2,B.jJ,a2,a2,a2),A.c("Trade for",a2,a2,a2,a2,a2,a2,M.aca,a2,a2,a2)],i),B.m,a2,B.e,B.j,0,B.p),A.r(a2,a2,B.f,B.kn,a2,a2,a2,30,a2,B.tf,a2,a2,a2,1),A.x(A.a([A.c(A.v(k.h(0,"worked"))+" of "+A.v(k.h(0,"of")),a2,a2,a2,a2,a2,a2,B.jJ,a2,a2,a2),A.c("Worked lately",a2,a2,a2,a2,a2,a2,M.aca,a2,a2,a2)],i),B.m,a2,B.e,B.j,0,B.p)],i),B.m,a2,B.bb,B.j,0,a2,a2)],i),B.m,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(a2,a2,a2,h,m,new A.ab(B.aZ,B.b1,B.x,g,a2,a2),B.o),a2,a2,a2,a2,B.a1r,a2,a2,1/0)],i))}j.push(B.Y)
m=u.j(0.15)
k=A.p(999)
k=A.a([A.r(a2,A.c(v,a2,a2,a2,a2,a2,a2,A.n(a2,a2,u,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2),B.f,a2,a2,new A.q(m,a2,a2,k,a2,a2,B.o),a2,a2,a2,a2,B.qU,a2,a2,a2),B.b8],i)
if(a5.h(0,"rsi")!=null){m=B.h.a7(D.c2(a5.h(0,"rsi")),0)
k.push(A.c("RSI "+m,a2,a2,a2,a2,a2,a2,A.n(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.P,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}if(a5.h(0,a3)!=null){m=D.c2(a5.h(0,a3))>=0?"+":""
h=B.h.a7(D.c2(a5.h(0,a3)),2)
B.d.u(k,A.a([B.ar,A.c("1h "+m+h+"%",a2,a2,a2,a2,a2,a2,A.n(a2,a2,D.c2(a5.h(0,a3))>=0?C.cC:C.d1,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,B.P,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i))}j.push(A.B(k,B.m,a2,B.e,B.j,0,a2,a2))
j.push(B.Y)
j.push(A.ch(new D.fAt(t,a9)))
j.push(B.at)
m=A.c("Sellers",a2,a2,a2,a2,a2,a2,A.n(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,10,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
k=B.h.a7(t,0)
k=A.c("Strength "+k+"/100",a2,a2,a2,a2,a2,a2,A.n(a2,a2,a8?C.cj:B.c,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.F,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
j.push(A.B(A.a([m,B.b8,k,B.b8,A.c("Buyers",a2,a2,a2,a2,a2,a2,A.n(a2,a2,a8?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,10,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)],i),B.m,a2,B.e,B.j,0,a2,a2))
j.push(B.Q)
m=J.z(a4.h(b0,"open"),!0)?A.cF(s,1,a2,A.U(s).c):s
m=J.HS(m,b1?2:99)
k=m.$ti
m=new A.bN(m,m.gI(0),k.k("bN<ak.E>"))
k=k.k("ak.E")
while(m.A()){h=m.d
if(h==null)h=k.a(h)
g=A.W(B.oC,u,a2,a2,a2,4.5)
f=a8?C.cj:B.c
j.push(new A.C(B.kr,new A.c1(B.aK,B.e,B.j,B.B,a2,B.p,a2,0,A.a([new A.C(B.hg,g,a2),H.vO,new A.bz(1,B.b7,A.c(h,a2,a2,a2,a2,a2,a2,new A.I(!0,f,a2,a2,a2,a2,12.3,a2,a2,a2,a2,a2,1.35,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2)],i),a2),a2))}if(J.z(a4.h(b0,"open"),!0))B.d.u(j,A.a([B.Y,D.ibp(a9,a5,a6)],i))
B.d.u(o,j)}if(b2!=null)o.push(new A.bJ(B.a9,a2,a2,A.iA(C.bWK,A.c("Ask the tutor about "+w,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),b2,a2),a2))
return A.r(a2,A.x(o,B.B,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(q,a2,n,p,l,a2,B.o),a2,a2,a2,B.d7,B.bH,a2,a2,a2)},
ijY(a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="activeSignal",a2=null,a3="explain",a4=J.a2(b0),a5=D.dB(a4.h(b0,"v2")),a6=x.f,a7=a6.b(a4.h(b0,a1))?D.dB(a4.h(b0,a1)):a2,a8=J.z(a4.h(b0,"open"),!0)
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
a6=A.ct(a6,new D.fEe(),a6.$ti.k("K.E"),x.P)
o=A.A(a6,A.a0(a6).k("K.E"))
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
j=A.c(r,a2,a2,a2,a2,a2,a2,A.n(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,22,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2)
i=q.j(0.16)
h=A.p(999)
g=u?"5 of 5":""+n+" of 5"
h=A.r(a2,A.c(g,a2,a2,a2,a2,a2,a2,A.n(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.u,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),B.f,a2,a2,new A.q(i,a2,a2,h,a2,a2,B.o),a2,a2,a2,a2,B.f0,a2,a2,a2)
if(u){i=a7.h(0,"et_time")
i=B.d.gak(A.v(i==null?"":i).split(", "))}else i=""
g=a9.a
f=x.p
i=A.a([A.B(A.a([j,B.aa,h,A.E(A.c(i,a2,1,B.a2,a2,a2,a2,A.n(a2,a2,g?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,10.5,a2,a2,B.P,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),B.dI,a2,a2),1)],f),B.m,a2,B.e,B.j,0,a2,a2)],f)
if(v)B.d.u(i,A.a([B.at,A.c("WEAK SIGNAL \xb7 DO NOT ENTER",a2,a2,a2,a2,a2,a2,A.n(a2,a2,q,a2,a2,a2,a2,a2,a2,a2,a2,11.5,a2,a2,B.u,a2,a2,!0,a2,0.4,a2,a2,a2,a2,a2,a2),a2,a2,a2)],f))
if(u&&l!=null&&m!=null)B.d.u(i,A.a([B.Y,new D.aJQ(l,m,s,a2)],f))
i.push(B.at)
i.push(C.h4w)
if(u&&m!=null){u=D.Lw(D.Sg(m.ac()))
s=s?"higher":"lower"
i.push(A.c("Graded at "+u+" ET, 30 minutes after it was given: WIN if the price finished "+s+".",a2,a2,a2,a2,a2,a2,A.n(a2,a2,g?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,11,a2,a2,a2,a2,1.3,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}i.push(B.Q)
i.push(A.c(k,a2,a2,a2,a2,a2,a2,A.n(a2,a2,g?C.cj:B.c,a2,a2,a2,a2,a2,a2,a2,a2,12.3,a2,a2,a2,a2,1.35,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
i.push(B.Q)
for(u=o.length,e=0;e<o.length;o.length===u||(0,A.H)(o),++e){d=o[e]
s=J.a2(d)
j=J.z(s.h(d,"ok"),!0)?B.e5:B.HS
j=A.W(j,J.z(s.h(d,"ok"),!0)?C.cC:C.d1,a2,a2,a2,15)
h=J.z(s.h(d,"ok"),!0)?"Yes":"No"
s=s.h(d,"text")
s=A.v(s==null?"":s)
a0=g?C.cj:B.c
i.push(new A.C(B.kr,new A.c1(B.aK,B.e,B.j,B.B,a2,B.p,a2,0,A.a([j,B.b9,new A.bz(1,B.b7,A.c(h+" \u2014 "+s,a2,a2,a2,a2,a2,a2,new A.I(!0,a0,a2,a2,a2,a2,11.8,a2,a2,a2,a2,a2,1.3,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2)],f),a2),a2))}return A.r(a2,A.x(i,B.B,a2,B.e,B.j,0,B.p),B.f,a2,a2,new A.q(a4,a2,p,a6,a2,a2,B.o),a2,a2,a2,a2,B.bg,a2,a2,1/0)},
f8P(d){var w=d.a,v=w<0?0:B.n.aq(w,1e6)
return""+B.n.aq(v,60)+":"+B.a.b3(B.n.v(B.n.F(v,60)),2,"0")},
ibp(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="dir",d="typicalMin",a0="entry",a1=a5.h(0,"decision"),a2=J.l(a1==null?"NO_DIRECTION":a1),a3=J.z(a5.h(0,e),"up")
a1=x.g.a(a5.h(0,"notes"))
if(a1==null)a1=B.bK
a1=J.b9(a1,new D.fqz(),x.N)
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
o=p?C.qF:C.qG
n=A.p(16)
m=A.M(a1.j(0.55),B.r,1.5)
l=A.W(B.n_,p?C.cj:B.c,f,f,f,16)
k=x.p
l=A.B(A.a([l,B.b9,A.c("DECISION AND DURATION",f,f,f,f,f,f,A.n(f,f,p?C.cj:B.c,f,f,f,f,f,f,f,f,11.5,f,f,B.u,f,f,!0,f,1,f,f,f,f,f,f),f,f,f)],k),B.m,f,B.e,B.j,0,f,f)
j=a1.j(0.14)
i=A.p(10)
h=a5.h(0,"action")
h=A.a([A.c(J.l(h==null?"":h),f,f,f,f,f,f,A.n(f,f,a1,f,f,f,f,f,f,f,f,13,f,f,B.u,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],k)
if(w.length!==0){g=B.d.gH(w)
B.d.u(h,A.a([B.cT,A.c(g,f,f,f,f,f,f,A.n(f,f,p?C.cj:B.c,f,f,f,f,f,f,f,f,12.3,f,f,f,f,1.35,!0,f,f,f,f,f,f,f,f),f,f,f)],k))}l=A.a([l,B.Q,A.r(f,A.x(h,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(j,f,f,i,f,f,B.o),f,f,f,f,B.ju,f,f,1/0)],k)
if(a2==="ENTER"&&x.f.b(a5.h(0,a0)))B.d.u(l,A.a([B.Q,A.B(A.a([A.E(D.hA8(a4,"Trade for",B.h.a7(D.c2(D.dB(a5.h(0,a0)).h(0,"durationMin")),0)+" min",a1),1),A.E(D.hA8(a4,"Enter at","next "+B.h.a7(D.c2(D.dB(a5.h(0,a0)).h(0,"candleMin")),0)+"-min candle",f),1)],k),B.m,f,B.e,B.j,0,f,f)],k))
if(v){a1=A.c("What this is based on",f,f,f,f,f,f,A.n(f,f,p?C.bS:C.bT,f,f,f,f,f,f,f,f,10.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
j=D.hfp(a4,B.fO,"This "+q+" move started "+B.h.a7(D.c2(a6.h(0,"ageMin")),0)+" min ago.",f)
i=q==="up"?"Up":"Down"
k=A.a([B.Y,a1,B.at,j,D.hfp(a4,B.aso,i+" moves on this market usually end after about "+B.h.a7(D.c2(a6.h(0,d)),0)+" min.",f)],k)
if(s){a1=B.h.a7(u,0)
s=B.h.a7(t,0)
j=B.h.R(r*100)
i=r>=0.5
h=i?"Reliable enough.":"Under half: unreliable."
i=i?C.cC:C.d1
k.push(D.hfp(a4,B.pL,"Of the last "+a1+" "+q+" moves here, "+s+" really went "+q+" ("+j+"%). "+h,i))}B.d.u(l,k)}l.push(B.at)
l.push(A.c("Estimates from this market's recent moves, not promises.",f,f,f,f,f,f,A.n(f,f,p?C.bS:C.bT,f,f,f,f,f,f,f,f,10.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
return A.r(f,A.x(l,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(o,f,m,n,f,f,B.o),f,f,f,f,B.bg,f,f,1/0)},
hfp(d,e,f,g){var w,v=null,u=g==null
if(u)w=d.a?C.bS:C.bT
else w=g
w=A.W(e,w,v,v,v,14)
if(u)u=d.a?C.cj:B.c
else u=g
return new A.C(B.H7,A.B(A.a([w,B.b9,A.E(A.c(f,v,v,v,v,v,v,A.n(v,v,u,v,v,v,v,v,v,v,v,12,v,v,v,v,1.35,!0,v,v,v,v,v,v,v,v),v,v,v),1)],x.p),B.B,v,B.e,B.j,0,v,v),v)},
hA8(d,e,f,g){var w=null,v=d.a,u=A.c(e,w,w,w,w,w,w,A.n(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(g==null)v=v?C.cj:B.c
else v=g
return A.x(A.a([u,A.c(f,w,w,w,w,w,w,A.n(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.B,w,B.e,B.j,0,B.p)},
hD7(d){var w=J.a2(d),v=D.c2(w.h(d,"price"))
if(!J.z(w.h(d,"kind"),"forex"))return D.ea(v,!0,!1)
return B.h.a7(v,v>=100?3:5)},
hc3(d,e){return new D.Xz(d,e,null)},
hyk(){var w=Math.max(0,$.aLm-1)
$.aLm=w
if(w===0){B.d.a6($.DB)
$.agW=!1
$.heI=""
$.fhu=$.fhu+1}},
eBg(d){var w
x.g.a(d)
w=d==null?B.bK:d
w=J.cJ(w,x.f)
w=A.ct(w,new D.eBh(),w.$ti.k("K.E"),x.P)
w=A.A(w,A.a0(w).k("K.E"))
return w},
hxP(d){var w=J.t(d,"kind")
switch(J.l(w==null?"":w)){case"forex":w="Forex"
break
case"crypto":w="Crypto"
break
default:w="Stocks"
break}return w},
atl:function atl(d){this.a=d},
aGH:function aGH(d,e){var _=this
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
eAn:function eAn(d){this.a=d},
eAo:function eAo(d){this.a=d},
ezE:function ezE(d,e){this.a=d
this.b=e},
ezV:function ezV(d,e){this.a=d
this.b=e},
ezG:function ezG(d,e){this.a=d
this.b=e},
ezU:function ezU(d,e){this.a=d
this.b=e},
ezX:function ezX(d,e){this.a=d
this.b=e},
ezY:function ezY(d,e){this.a=d
this.b=e},
ezD:function ezD(){},
ezF:function ezF(d,e,f){this.a=d
this.b=e
this.c=f},
eA5:function eA5(){},
eA3:function eA3(d){this.a=d},
eA4:function eA4(d){this.a=d},
eA6:function eA6(d,e){this.a=d
this.b=e},
eA7:function eA7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ezN:function ezN(d){this.a=d},
eA_:function eA_(d){this.a=d},
eA0:function eA0(d,e){this.a=d
this.b=e},
eA1:function eA1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ezZ:function ezZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eA2:function eA2(){},
eAm:function eAm(d){this.a=d},
eAh:function eAh(d){this.a=d},
eAi:function eAi(d){this.a=d},
ezr:function ezr(d){this.a=d},
ezs:function ezs(d){this.a=d},
ezt:function ezt(d){this.a=d},
ezu:function ezu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ezp:function ezp(d){this.a=d},
ezq:function ezq(d,e){this.a=d
this.b=e},
ezv:function ezv(d){this.a=d},
ezw:function ezw(d){this.a=d},
eAd:function eAd(){},
eAe:function eAe(){},
eAf:function eAf(){},
eAg:function eAg(){},
eA9:function eA9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eA8:function eA8(d){this.a=d},
eAc:function eAc(d,e){this.a=d
this.b=e},
eAb:function eAb(d){this.a=d},
ezI:function ezI(){},
ezJ:function ezJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ezK:function ezK(d){this.a=d},
ezM:function ezM(){},
ezL:function ezL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ezH:function ezH(d,e){this.a=d
this.b=e},
ezz:function ezz(d,e){this.a=d
this.b=e},
ezy:function ezy(d,e){this.a=d
this.b=e},
ezA:function ezA(d){this.a=d},
ezx:function ezx(d){this.a=d},
ezB:function ezB(){},
ezn:function ezn(d){this.a=d},
ezo:function ezo(){},
ezP:function ezP(){},
ezQ:function ezQ(){},
ezR:function ezR(){},
ezO:function ezO(){},
ezS:function ezS(d,e,f){this.a=d
this.b=e
this.c=f},
ezT:function ezT(d){this.a=d},
ezW:function ezW(d,e){this.a=d
this.b=e},
ezC:function ezC(d,e){this.a=d
this.b=e},
ezm:function ezm(d){this.a=d},
eAk:function eAk(){},
eAl:function eAl(d){this.a=d},
eAj:function eAj(d){this.a=d},
ezl:function ezl(d){this.a=d},
ezk:function ezk(d){this.a=d},
QM:function QM(d,e,f){this.a=d
this.c=e
this.d=f},
fDQ:function fDQ(d,e){this.a=d
this.b=e},
a_q:function a_q(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bdr:function bdr(){this.c=this.a=this.d=null},
cVm:function cVm(d,e){this.a=d
this.b=e},
cVv:function cVv(d){this.a=d},
cVt:function cVt(d,e){this.a=d
this.b=e},
cVr:function cVr(d,e){this.a=d
this.b=e},
cVs:function cVs(d,e){this.a=d
this.b=e},
cVq:function cVq(d){this.a=d},
cVp:function cVp(d){this.a=d},
cVu:function cVu(d){this.a=d},
cVo:function cVo(d){this.a=d},
cVn:function cVn(d){this.a=d},
bds:function bds(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.a=l},
cVw:function cVw(d){this.a=d},
cVy:function cVy(d,e){this.a=d
this.b=e},
cVx:function cVx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bvb:function bvb(d,e,f){this.b=d
this.c=e
this.a=f},
fb1:function fb1(){},
yS:function yS(d,e,f){this.a=d
this.b=e
this.c=f},
fpK:function fpK(d){this.a=d},
fvm:function fvm(){},
Rh:function Rh(d){this.a=d},
fzC:function fzC(){},
fwp:function fwp(){},
fDK:function fDK(){},
OH:function OH(d,e){this.c=d
this.a=e},
aFI:function aFI(d){var _=this
_.d=null
_.e=d
_.f=!0
_.r=!1
_.x=_.w=null
_.Q=_.z=_.y=!1
_.c=_.a=_.as=null},
e3r:function e3r(d){this.a=d},
e2U:function e2U(d,e){this.a=d
this.b=e},
e2T:function e2T(){},
e38:function e38(d,e,f){this.a=d
this.b=e
this.c=f},
e37:function e37(){},
e3e:function e3e(d,e){this.a=d
this.b=e},
e3f:function e3f(d,e,f){this.a=d
this.b=e
this.c=f},
e3p:function e3p(d){this.a=d},
e3q:function e3q(d){this.a=d},
e2N:function e2N(d,e){this.a=d
this.b=e},
e35:function e35(){},
e36:function e36(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2R:function e2R(d){this.a=d},
e2S:function e2S(){},
e2O:function e2O(){},
e2P:function e2P(d){this.a=d},
e2Q:function e2Q(d,e){this.a=d
this.b=e},
e3_:function e3_(){},
e3c:function e3c(d){this.a=d},
e3d:function e3d(d){this.a=d},
e3a:function e3a(){},
e3b:function e3b(d){this.a=d},
e2X:function e2X(){},
e2Z:function e2Z(){},
e2Y:function e2Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e2W:function e2W(d,e){this.a=d
this.b=e},
e2V:function e2V(d,e){this.a=d
this.b=e},
e2L:function e2L(){},
e2M:function e2M(){},
e3g:function e3g(d){this.a=d},
e32:function e32(){},
e33:function e33(d,e,f){this.a=d
this.b=e
this.c=f},
e34:function e34(d){this.a=d},
e31:function e31(d){this.a=d},
e30:function e30(d){this.a=d},
e3n:function e3n(){},
e3o:function e3o(d){this.a=d},
e3m:function e3m(d){this.a=d},
e3l:function e3l(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
e3i:function e3i(){},
e3k:function e3k(){},
e3j:function e3j(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
e3h:function e3h(d){this.a=d},
e2K:function e2K(d){this.a=d},
e2J:function e2J(d){this.a=d},
e39:function e39(){},
aAJ:function aAJ(d,e,f){this.c=d
this.d=e
this.a=f},
be4:function be4(){this.c=this.a=this.d=null},
d8m:function d8m(d){this.a=d},
d8l:function d8l(){},
fAs:function fAs(){},
fAt:function fAt(d,e){this.a=d
this.b=e},
fEe:function fEe(){},
aJQ:function aJQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
buz:function buz(){this.c=this.a=this.d=null},
f8S:function f8S(d){this.a=d},
f8R:function f8R(){},
f8Q:function f8Q(){},
aC3:function aC3(d,e){this.c=d
this.a=e},
bgX:function bgX(){this.c=this.a=this.d=null},
dhg:function dhg(d){this.a=d},
dhf:function dhf(){},
fqz:function fqz(){},
cH:function cH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uo:function uo(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Xz:function Xz(d,e,f){this.c=d
this.d=e
this.a=f},
a_w:function a_w(d,e){this.a=d
this.b=e},
aGI:function aGI(d,e,f,g,h,i,j,k,l){var _=this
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
eAy:function eAy(){},
eBm:function eBm(d){this.a=d},
eBl:function eBl(){},
eBn:function eBn(d){this.a=d},
eBo:function eBo(d){this.a=d},
eBk:function eBk(d,e){this.a=d
this.b=e},
eBp:function eBp(d){this.a=d},
eBh:function eBh(){},
eAT:function eAT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eB1:function eB1(d){this.a=d},
eAB:function eAB(d){this.a=d},
eAC:function eAC(d,e){this.a=d
this.b=e},
eAD:function eAD(d){this.a=d},
eAE:function eAE(d){this.a=d},
eAA:function eAA(d,e){this.a=d
this.b=e},
eAz:function eAz(d,e){this.a=d
this.b=e},
eB0:function eB0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eB_:function eB_(){},
eBe:function eBe(){},
eBf:function eBf(){},
eAH:function eAH(d){this.a=d},
eAI:function eAI(){},
eAJ:function eAJ(){},
eAu:function eAu(d,e){this.a=d
this.b=e},
eAv:function eAv(){},
eAw:function eAw(){},
eAx:function eAx(){},
eB2:function eB2(d){this.a=d},
eBi:function eBi(d){this.a=d},
eBj:function eBj(d,e){this.a=d
this.b=e},
eAG:function eAG(d){this.a=d},
eAF:function eAF(d,e){this.a=d
this.b=e},
eAZ:function eAZ(d,e){this.a=d
this.b=e},
eAV:function eAV(d,e){this.a=d
this.b=e},
eAW:function eAW(d,e){this.a=d
this.b=e},
eAU:function eAU(d,e,f){this.a=d
this.b=e
this.c=f},
eAX:function eAX(d,e){this.a=d
this.b=e},
eAY:function eAY(d){this.a=d},
eAK:function eAK(d,e,f){this.a=d
this.b=e
this.c=f},
eAS:function eAS(d){this.a=d},
eAL:function eAL(){},
eAM:function eAM(){},
eAN:function eAN(){},
eAO:function eAO(){},
eAP:function eAP(){},
eAQ:function eAQ(){},
eAR:function eAR(){},
eB7:function eB7(d,e){this.a=d
this.b=e},
eB8:function eB8(){},
eBa:function eBa(d,e){this.a=d
this.b=e},
eB6:function eB6(d,e){this.a=d
this.b=e},
eB9:function eB9(d){this.a=d},
eBb:function eBb(d){this.a=d},
eB5:function eB5(d){this.a=d},
eBc:function eBc(d){this.a=d},
eB4:function eB4(d,e){this.a=d
this.b=e},
eBd:function eBd(d,e){this.a=d
this.b=e},
eB3:function eB3(){},
eAq:function eAq(d){this.a=d},
eAr:function eAr(d,e){this.a=d
this.b=e},
eAp:function eAp(d,e){this.a=d
this.b=e},
eAs:function eAs(d,e){this.a=d
this.b=e},
eAt:function eAt(d){this.a=d},
a0B:function a0B(d,e,f,g,h,i,j,k,l,m){var _=this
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
bk6:function bk6(d){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=$
_.y=d
_.c=_.a=_.z=null},
dsi:function dsi(){},
dsj:function dsj(){},
dsg:function dsg(){},
dsh:function dsh(){},
dse:function dse(d){this.a=d},
dsf:function dsf(d){this.a=d},
dsd:function dsd(d){this.a=d},
ds6:function ds6(){},
ds7:function ds7(){},
ds8:function ds8(d){this.a=d},
ds9:function ds9(d){this.a=d},
ds4:function ds4(d,e,f){this.a=d
this.b=e
this.c=f},
dsa:function dsa(d){this.a=d},
dsb:function dsb(d,e){this.a=d
this.b=e},
dsc:function dsc(d,e){this.a=d
this.b=e},
ds5:function ds5(d,e,f){this.a=d
this.b=e
this.c=f},
aOz:function aOz(){}},C,M,G,U,V,W,N,O,P,X,Y,Z
J=c[1]
A=c[0]
B=c[2]
Q=c[131]
R=c[221]
E=c[251]
H=c[156]
I=c[95]
S=c[196]
T=c[164]
F=c[250]
K=c[104]
L=c[220]
D=a.updateHolder(c[19],D)
C=c[249]
M=c[158]
G=c[254]
U=c[132]
V=c[253]
W=c[169]
N=c[48]
O=c[114]
P=c[252]
X=c[204]
Y=c[141]
Z=c[255]
D.atl.prototype={
S(){return new D.aGH(A.a([],x.t),A.lV(0,null,null))}}
D.aGH.prototype={
a1(){var w=this
w.a3()
$.aLm=$.aLm+1
w.a.toString
w.aef()
w.Bt()
w.za(!1).bD(new D.eAn(w),x.H)
w.ch=A.dD(B.nC,new D.eAo(w))},
Bt(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Bt=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Bt)
case 7:q=e
p=A.aZ(J.t(q.a,"ngmy_signal_grid_status_cache"))
if(p==null||r.c==null||r.d!=null){w=1
break}o=A.a4(x.f.a(B.S.aN(0,p,null)),x.N,x.z)
r.l(new D.ezE(r,o))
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
return A.i($async$Bt,v)},
a3c(d){return this.cw1(d)},
cw1(d){var w=0,v=A.j(x.H),u=1,t=[],s,r,q
var $async$a3c=A.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.aB(),$async$a3c)
case 6:s=f
w=7
return A.b(s.aE("String","ngmy_signal_grid_status_cache",B.S.au(d,null)),$async$a3c)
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
return A.i($async$a3c,v)},
t(){var w=this.ch
if(w!=null)w.a5(0)
this.as.t()
D.hyk()
this.a4()},
coV(d){var w=this
if(!w.at&&d>0){w.at=!0
$.aU.ry$.push(new D.ezV(w,d))}return w.as},
aef(){var w=0,v=A.j(x.H),u=1,t=[],s=this,r,q,p,o
var $async$aef=A.e(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.aB(),$async$aef)
case 6:r=e
q=A.aZ(J.t(r.a,"ngmy_signal_grid_market"))
if(q!=null&&q.length!==0&&s.c!=null&&s.Q==null)s.l(new D.ezG(s,q))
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
return A.i($async$aef,v)},
a23(d){return this.cov(d)},
cov(d){var w=0,v=A.j(x.H),u=1,t=[],s=this,r,q,p
var $async$a23=A.e(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new D.ezU(s,d))
u=3
w=6
return A.b(A.aB(),$async$a23)
case 6:r=f
w=7
return A.b(r.aE("String","ngmy_signal_grid_market",d),$async$a23)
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
return A.i($async$a23,v)},
za(d){return this.ctD(d)},
ctD(d){var w=0,v=A.j(x.H),u,t=this,s,r,q
var $async$za=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.x?null:t.bTh()
w=3
return A.b(A.fB(A.J(["action","paStatus","live",d],x.N,x.z),!1,!1,!1,!1,B.wK),$async$za)
case 3:q=f
if(t.c==null){w=1
break}t.l(new D.ezX(t,q))
if(q!=null&&J.z(J.t(q,"ok"),!0))t.a3c(q)
w=r!=null?4:5
break
case 4:w=6
return A.b(r,$async$za)
case 6:s=f
if(t.c!=null&&s!=null&&t.d!=null)t.l(new D.ezY(t,s))
case 5:case 1:return A.h(u,v)}})
return A.i($async$za,v)},
Z4(d){return this.bTi(d)},
bTh(){return this.Z4(0)},
bTi(d){var w=0,v=A.j(x.i),u,t,s
var $async$Z4=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:w=3
return A.b(A.fB(A.J(["action","paLog","limit",30,"beforeId",d],x.N,x.z),!1,!1,!1,!1,B.h3),$async$Z4)
case 3:s=f
if(s==null||!J.z(J.t(s,"ok"),!0)){u=null
w=1
break}t=x.g.a(J.t(s,"rows"))
if(t==null)t=B.bK
t=J.cJ(t,x.f)
t=A.ct(t,new D.ezD(),t.$ti.k("K.E"),x.P)
t=A.A(t,A.a0(t).k("K.E"))
u=t
w=1
break
case 1:return A.h(u,v)}})
return A.i($async$Z4,v)},
a_0(d){return this.c5m(d)},
c5l(){return this.a_0(!1)},
c5m(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$a_0=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:s=d&&J.cM(t.e)?J.t(J.T4(t.e),"id"):0
w=3
return A.b(t.Z4(s==null?0:s),$async$a_0)
case 3:r=f
if(t.c==null||r==null){w=1
break}t.l(new D.ezF(t,d,r))
case 1:return A.h(u,v)}})
return A.i($async$a_0,v)},
zx(d){return this.cyw(d)},
cyw(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$zx=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:p=t.d
o=D.dB(p==null?null:J.t(p,"state"))
w=d&&J.z(o.h(0,"brakePaused"),!0)?3:4
break
case 3:p=t.c
p.toString
w=5
return A.b(A.cp(null,null,!0,null,new D.eA5(),p,null,!0,!0,x.y),$async$zx)
case 5:if(f!==!0){w=1
break}case 4:s=t.d
t.l(new D.eA6(t,d))
w=6
return A.b(A.fB(A.J(["action","paSet","enabled",d],x.N,x.z),!1,!1,!1,!1,B.h3),$async$zx)
case 6:r=f
if(t.c==null){w=1
break}p=r==null
q=J.z(p?null:J.t(r,"ok"),!0)
t.l(new D.eA7(t,q,r,s))
if(q)p=d?"Agent started.":"Agent stopped."
else{p=p?null:J.t(r,"error")
p=J.l(p==null?"Could not change it.":p)}t.b2x(p,q?C.cC:C.d1)
if(q)t.c5l()
case 1:return A.h(u,v)}})
return A.i($async$zx,v)},
cju(){var w=this.c
w.toString
A.a8(w,!1).cf(A.ek(new D.ezN(this),!1,null,x.H))},
a3o(){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o
var $async$a3o=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t.l(new D.eA_(t))
w=3
return A.b(A.fB(A.J(["action","paCheck"],x.N,x.z),!1,!1,!1,!1,B.nC),$async$a3o)
case 3:s=e
if(t.c==null){w=1
break}t.l(new D.eA0(t,s))
r=s==null
if(!J.z(r?null:J.t(s,"ok"),!0)){r=r?null:J.t(s,"error")
t.b2x(J.l(r==null?"The check did not finish.":r),C.d1)
w=1
break}r=t.c
r.toString
r=A.Q(r).ax.a===B.da
s.toString
q=D.dB(D.dB(J.t(s,"state")).h(0,"snapshot"))
p=t.c
p.toString
o=r?C.rL:C.rK
w=4
return A.b(A.bW(o,null,new D.eA1(t,new D.Rh(r),q,s),p,!0,!0,!0,B.aU9,!1,!1,x.H),$async$a3o)
case 4:case 1:return A.h(u,v)}})
return A.i($async$a3o,v)},
cwH(d,e,f,g){var w,v,u,t,s,r=null,q=D.fvl(e)
B.d.b_(q,new D.eA2())
w=d.a
v=w?C.op:C.ok
v=A.at(A.r(r,r,B.f,r,r,new A.q(v,r,r,A.p(9),r,r,B.o),r,4,r,r,r,r,r,40),r,r,r)
u=A.c("What the agent sees right now",r,r,r,r,r,r,A.n(r,r,w?C.cj:B.c,r,r,r,r,r,r,r,r,19,r,r,B.u,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
t=J.z(f.h(0,"enabled"),!0)?" (next one "+D.hC9()+")":" (the agent is stopped, so none will be made)"
v=A.a([v,B.ay,u,B.at,A.c("Check now only looks. It never buys or sells. Trades are made only by the automatic check every 5 minutes"+t+".",r,r,r,r,r,r,A.n(r,r,w?C.bS:C.bT,r,r,r,r,r,r,r,r,12.5,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),r,r,r),B.ad],x.p)
for(w=q.length,s=0;s<q.length;q.length===w||(0,A.H)(q),++s)v.push(D.hDe(d,q[s],!0,r))
return A.cj(v,g,r,B.anr,r,r,B.ah,!1)},
b2x(d,e){var w=null
this.c.L(x.q).f.T(A.b6(w,w,w,e,w,B.t,w,A.c(d,w,w,w,w,w,w,w,w,w,w),w,B.Z,w,w,w,w,w,w,w,w,w,w))},
C(d){var w,v=this,u=null,t=A.Q(d).ax.a===B.da,s=new D.Rh(t),r=t?C.rL:C.rK,q=t?C.rL:C.rK
q=A.a([q,t?C.NQ:C.NI],x.O)
w=v.ceg(s)
if(v.f)t=B.kI
else{if(v.d==null){t=v.ay
t=A.a([v.agp(s,t==null?"Nothing to show yet.":t,B.b2)],x.p)}else t=v.bGR(0,s)
t=A.PJ(A.cj(t,u,u,C.anG,u,u,B.ah,!1),u,new D.eAm(v))}return A.cc(u,r,A.r(u,A.bo(!0,A.x(A.a([w,A.E(t,1)],x.p),B.m,u,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),B.f,u,u,new A.q(u,u,u,u,u,new A.ab(B.aZ,B.b1,B.x,q,u,u),B.o),u,u,u,u,u,u,u,u),u,!1,!1,u,u)},
ceg(d){var w,v,u,t,s,r=this,q=null,p=r.d,o=D.dB(p==null?q:J.t(p,"state")),n=J.z(o.h(0,"brakePaused"),!0),m=J.z(o.h(0,"enabled"),!0)&&!n
p=r.b2v(d,B.eS,new D.eAh(r))
w=d.a
v=x.p
u=A.a([A.c("Signal Grid",q,1,B.a2,q,q,q,A.n(q,q,w?C.cj:B.c,q,q,q,q,q,q,q,q,17,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],v)
if(r.d==null)u.push(A.c("Trading agent",q,1,B.a2,q,q,q,A.n(q,q,w?C.bS:C.bT,q,q,q,q,q,q,q,q,11.5,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q))
else{if(n)t=C.d1
else if(m)t=C.cC
else t=w?C.bS:C.bT
t=A.W(B.oC,t,q,q,q,7)
if(n)s="Paused"
else s=m?"Running":"Stopped"
if(n)w=C.d1
else if(m)w=C.cC
else w=w?C.bS:C.bT
u.push(A.B(A.a([t,B.dA,new A.cZ(1,B.cb,A.c(s,q,1,B.a2,q,q,q,A.n(q,q,w,q,q,q,q,q,q,q,q,11.5,q,q,B.F,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),q)],v),B.m,q,B.e,B.O,0,q,q))}p=A.a([p,B.ar,A.E(A.B(A.a([new A.cZ(1,B.cb,A.x(u,B.B,q,B.e,B.j,0,B.p),q)],v),B.m,q,B.e,B.j,0,q,q),1)],v)
if(r.d!=null)B.d.u(p,A.a([B.aa,r.bav(d,"options","Options",B.hy,B.ax),B.aa,r.bav(d,"scalper","Scalper",B.r3,B.av)],v))
p.push(B.aa)
p.push(r.b2v(d,B.nP,r.r?q:new D.eAi(r)))
return new A.C(B.hi,A.B(p,B.m,q,B.e,B.j,0,q,q),q)},
bGR(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="asset",c2="liveError",c3=b9.d
c3.toString
w=J.a2(c3)
v=D.dB(w.h(c3,"state"))
u=D.dB(w.h(c3,"config"))
t=D.dB(v.h(0,"snapshot"))
s=x.f
r=s.b(v.h(0,"shadow"))?D.dB(v.h(0,"shadow")):c0
q=D.fvl(t)
p=A.U(q).k("X<1>")
o=A.A(new A.X(q,new D.ezr(r),p),p.k("K.E"))
n=o.length===0?q:o
m=b9.Q!=null&&B.d.aS(n,new D.ezs(b9))?b9.Q:c0
if(m==null){p=r==null?c0:r.h(0,"symbol")
if(p==null)p=t.h(0,c1)
l=p==null?c0:J.l(p)}else l=m
k=B.d.dw(n,new D.ezt(l),new D.ezu(q,l,n,t))
p=r==null
j=p?c0:B.d.dw(q,new D.ezv(r),new D.ezw(k))
p=!p
i=p&&J.z(r.h(0,"symbol"),J.t(k,c1))?r:c0
h=b9.c6K(c5,c3,n,k,r)
g=D.dB(w.h(c3,"market"))
f=J.a2(k)
e=f.h(k,c1)
d=J.l(e==null?"SPY":e)
a0=B.a.q(d,"/")
a1=D.bDV(k)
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
else{e=e.B(a6,!1)?"Stock market closed"+b9.cJV(g.h(0,"nextOpen")):""
a7=e}}a8=D.fv0(d)
e=c5.a
a9=e?B.c.j(0.92):C.hY
b0=A.p(22)
b1=A.M(e?B.c:C.mS,B.r,1)
b2=A.a([new A.ad(0,B.I,c5.gIo(),B.cH,12)],x.V)
b3=D.bCx(d,30)
b4=a0?d:d+"/USD"
b4=A.c(b4,c0,c0,c0,c0,c0,c0,A.n(c0,c0,e?C.cj:B.c,c0,c0,c0,c0,c0,c0,c0,c0,17,c0,c0,B.F,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0)
f=f.h(k,"name")
f=J.l(f==null?a8.a:f)
b5=x.p
f=A.B(A.a([b3,B.ar,b4,B.b9,new A.cZ(1,B.cb,A.c(f,c0,c0,B.a2,c0,c0,c0,A.n(c0,c0,e?C.bS:C.bT,c0,c0,c0,c0,c0,c0,c0,c0,13,c0,c0,c0,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0)],b5),B.m,c0,B.e,B.j,0,c0,c0)
b3=a2===0?"\u2014":D.ea(a2,!1,!1)
b3=A.a([A.E(new A.dy(B.dt,B.a5,B.f,A.c(b3,c0,c0,c0,c0,c0,c0,A.n(c0,c0,e?C.cj:B.c,c0,c0,c0,c0,c0,c0,c0,F.A6,34,c0,c0,B.P,c0,c0,!0,c0,-1,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0),1)],b5)
if(a1.length>1){b4=(a5?C.cC:C.d1).j(0.14)
b6=A.p(10)
b7=a5?L.a3z:B.HO
b7=A.W(b7,a5?C.cC:C.d1,c0,c0,c0,20)
b8=B.h.a7(Math.abs(a4),2)
b3.push(A.r(c0,A.B(A.a([b7,A.c(b8+"%",c0,c0,c0,c0,c0,c0,A.n(c0,c0,a5?C.cC:C.d1,c0,c0,c0,c0,c0,c0,c0,c0,13,c0,c0,B.F,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0)],b5),B.m,c0,B.e,B.O,0,c0,c0),B.f,c0,c0,new A.q(b4,c0,c0,b6,c0,c0,B.o),c0,c0,c0,c0,B.hh,c0,c0,c0))}f=A.a([f,B.Q,A.B(b3,B.m,c0,B.e,B.j,0,c0,c0)],b5)
if(a7.length!==0){if(J.z(a6,!0))b3=C.cC
else b3=e?C.bS:C.bT
b3=A.W(B.oC,b3,c0,c0,c0,7)
b4=a1.length>1?"  \xb7  change over 4H":""
B.d.u(f,A.a([B.at,A.B(A.a([b3,B.b9,new A.cZ(1,B.cb,A.c(a7+b4,c0,c0,B.a2,c0,c0,c0,A.n(c0,c0,e?C.bS:C.bT,c0,c0,c0,c0,c0,c0,c0,c0,12,c0,c0,c0,c0,c0,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),c0)],b5),B.m,c0,B.e,B.j,0,c0,c0)],b5))}h=A.a([h,A.r(c0,A.x(f,B.B,c0,B.e,B.j,0,B.p),B.f,c0,c0,new A.q(a9,c0,b1,b0,b2,c0,B.o),c0,c0,c0,B.ed,B.fm,c0,c0,c0)],b5)
f=u.h(0,"problem")
if(J.l(f==null?"":f).length!==0)h.push(b9.agp(c5,J.l(u.h(0,"problem")),E.hM))
f=w.h(c3,c2)
if(J.l(f==null?"":f).length!==0)h.push(b9.agp(c5,J.l(w.h(c3,c2)),C.d1))
if(J.z(v.h(0,"brakePaused"),!0)){f=D.dB(w.h(c3,"ticket")).h(0,"totalBrakeUsd")
f=B.h.a7(D.c2(f==null?200:f),0)
a9=v.h(0,"brakeReason")
h.push(b9.agp(c5,"Paused by the $"+f+" brake. "+A.v(a9==null?"":a9)+y.g,C.d1))}h.push(b9.bJQ(c5,k,i))
h.push(b9.bGu(c5,c3,v,t))
if(s.b(w.h(c3,"pace")))h.push(b9.aAN(c5,c3))
if(p){j.toString
h.push(b9.cpj(c5,r,j,D.dB(w.h(c3,"ticket")),D.dB(t.h(0,"held"))))}h.push(b9.aA8(c5,v))
h.push(b9.bGj(c5,v,c3))
h.push(b9.cGT(c5,c3))
h.push(b9.bDC(c5))
h.push(b9.cvC(c5,c3))
c3=e?B.c.j(0.92):C.hY
w=A.p(16)
s=A.M(e?B.c:C.mS,B.r,1)
p=A.W(B.k2,C.cC,c0,c0,c0,18)
f=J.z(u.h(0,"ordersSwitchOn"),!0)?"on":"off"
h.push(A.r(c0,A.B(A.a([p,B.aa,A.E(A.c("No order is ever sent to Alpaca. Order switch: "+f+".",c0,c0,c0,c0,c0,c0,A.n(c0,c0,e?C.bS:C.bT,c0,c0,c0,c0,c0,c0,c0,c0,11.5,c0,c0,c0,c0,1.3,!0,c0,c0,c0,c0,c0,c0,c0,c0),c0,c0,c0),1)],b5),B.m,c0,B.e,B.j,0,c0,c0),B.f,c0,c0,new A.q(c3,c0,s,w,c0,c0,B.o),c0,c0,c0,T.a1b,B.ek,c0,c0,c0))
return h},
cFQ(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=D.dB(J.t(a0,"market")),f=x.g,e=f.a(g.h(0,"activeMarkets"))
if(e==null)e=B.bK
w=x.N
e=J.b9(e,new D.eAd(),w)
v=A.A(e,e.$ti.k("ak.E"))
f=f.a(g.h(0,"todaysList"))
if(f==null)f=B.bK
w=J.b9(f,new D.eAe(),w)
u=A.A(w,w.$ti.k("ak.E"))
t=J.z(g.h(0,"weekend"),!0)
if(a1==null)s=h
else{f=a1.h(0,"symbol")
s=f==null?h:J.l(f)}r=s!=null&&u.length!==0&&!B.d.q(u,s)
q=new A.X(v,new D.eAf(),A.U(v).k("X<1>")).gI(0)
f=v.length
if(f!==0){f=f-q>0
e=""+q
p=f?"TRADING NOW: 10 STOCKS + "+e+" CRYPTO":"TRADING NOW: ALL "+e+" CRYPTO"
if(f)f=", plus the 10 stocks while the stock market is open"
else f=t?" (stocks trade on weekdays)":" (the stocks trade 9:30 AM to 4:00 PM ET)"
o="The 15 liquid crypto majors, around the clock"+f+". All of them are checked at the same time, every 5 minutes, and the agent buys the valid entry with the strongest 1-hour move. One trade at a time, at most 20 trades today (a maximum, never a target)."}else{f=A.U(u).k("X<1>")
o="Crypto trades around the clock and the 10 stocks ("+A.pZ(new A.X(u,new D.eAg(),f),10,f.k("K.E")).aK(0,", ")+") while the stock market is open. The market list is loading."
p="NO MARKET TRADED RIGHT NOW"}f=(v.length===0?h:B.d.gH(v))==null
n=f?E.hM:C.cC
e=d.a
w=e?B.c.j(0.92):C.hY
m=A.p(22)
l=A.M(n.j(0.55),B.r,1)
k=A.W(!f?B.Ih:B.x_,n,h,h,h,26)
j=A.c(p,h,h,h,h,h,h,A.n(h,h,n,h,h,h,h,h,h,h,h,13.5,h,h,B.u,h,h,!0,h,0.3,h,h,h,h,h,h),h,h,h)
f=A.c(o,h,h,h,h,h,h,A.n(h,h,e?C.cj:B.c,h,h,h,h,h,h,h,h,12,h,h,h,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)
i=x.p
f=A.a([j,B.cT,f,B.cT,A.c("Buys only when the fast line crosses up AND the big trend is rising (slow line higher than 1 hour ago, price above it) AND the market moved +0.4% or more in the last hour.",h,h,h,h,h,h,A.n(h,h,e?C.bS:C.bT,h,h,h,h,h,h,h,h,11,h,h,h,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)],i)
if(r)B.d.u(f,A.a([B.at,A.c("Still holding the "+s+" trade from before: the agent keeps checking its exits every 5 minutes.",h,h,h,h,h,h,C.fKw,h,h,h)],i))
return A.r(h,A.B(A.a([k,B.ar,A.E(A.x(f,B.B,h,B.e,B.j,0,B.p),1)],i),B.B,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(w,h,l,m,h,h,B.o),h,h,h,h,B.bR,h,h,h)},
cAS(d,e,f){var w=null,v=this.c
v.toString
A.cp(w,w,!0,w,new D.eA9(this,d,e,f),v,w,!0,!0,x.H)},
bav(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=x.N,m=A.S(n,x.P),l=this.d
l=x.g.a(D.dB(l==null?o:J.t(l,"fast")).h(0,"systems"))
if(l==null)l=B.bK
l=J.cJ(l,x.f)
w=J.aJ(l.a)
l=l.$ti
v=new A.jt(w,l.k("jt<1>"))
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
if(q||p){w=p?C.ws:C.cC
l.push(A.ao(o,A.r(o,o,B.f,o,o,new A.q(w,o,A.M(d.a?C.rL:C.rK,B.r,2),o,o,o,B.a7),o,11,o,o,o,o,o,11),o,o,o,-2,-2,o))}return A.fP(A.dx(o,!0,o,A.aM(!1,m,!0,new A.a6(34,34,new A.an(B.a0,o,B.ac,B.f,l,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new D.eAc(this,e),o,o,o,o,o,o,o),!1,o,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,f,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.cd,o),o,f+n,o,o,o)},
cHc(d){var w,v,u,t,s,r,q,p,o=null,n=J.a2(d)
if(J.z(n.h(d,"open"),!0)){w=D.dB(n.h(d,"chart")).h(0,"trend")
n=w==null?n.h(d,"trend"):w
v=J.l(n==null?"unknown":n)}else v="waiting"
switch(v){case"up":n=C.ffh
break
case"down":n=C.ffS
break
default:n=C.fiq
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
return A.dx(o,o,o,A.r(o,A.B(A.a([A.W(t,p,o,o,o,12),B.tU,A.c(s,o,o,o,o,o,o,A.n(o,o,p,o,o,o,o,o,o,o,o,9,o,o,B.F,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],x.p),B.m,o,B.e,B.O,0,o,o),B.f,o,o,new A.q(n,o,o,w,o,o,B.o),o,o,o,o,X.aoz,o,o,o),!1,o,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,"trend "+A.v(s),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.cd,o)},
c6K(d,e,f,g,h){var w,v,u,t,s,r,q=this,p=null
if(f.length<2)return B.bL
w=new A.X(f,new D.ezI(),A.U(f).k("X<1>")).gI(0)
v=d.a
u=A.c("Today's watchlist",p,p,p,p,p,p,A.n(p,p,v?C.cj:B.c,p,p,p,p,p,p,p,p,14,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
t=w===0
s=t?"NONE TRADED NOW":""+w+" WATCHED NOW"
s=q.aAa(s,t?E.hM:C.cC)
r=A.ha7(!1,p,!0,new A.C(B.eC,A.W(B.lj,t?E.hM:C.cC,p,p,p,19),p),!1,p,!0,!1,p,p,p,B.a7,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new D.ezJ(q,d,e,h),p,p,p,p,20,p,p,p)
t=x.p
return new A.C(B.f6,A.x(A.a([new A.C(C.aox,A.B(A.a([u,B.aa,s,B.dA,r,B.b8,A.c("tap one",p,p,p,p,p,p,A.n(p,p,v?C.bS:C.bT,p,p,p,p,p,p,p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],t),B.m,p,B.e,B.j,0,p,p),p),new A.a6(p,66,A.i3(B.f,q.coV(B.d.bp(f,new D.ezK(g))),new D.ezL(q,f,g,h,d),f.length,p,p,B.aK,new D.ezM(),!1),p),B.at],t),B.B,p,B.e,B.j,0,B.p),p)},
bJQ(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.bDV(e),k=l.length
if(k<2)return n.a0M(d,new A.a6(m,120,A.at(A.c(y.b,m,m,m,m,m,m,A.n(m,m,d.a?C.bS:C.bT,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m,m,m),m))
w=B.d.fB(l,Math.max(0,k-n.z))
k=x.p
v=A.a([],k)
for(u=0;u<3;++u){t=C.clQ[u]
if(t<=12)s="1H"
else s=t<=24?"2H":"4H"
B.d.u(v,A.a([n.cxE(d,s,n.z===t,new D.ezz(n,t)),B.b9],k))}v.push(B.b8)
v.push(n.cHd(e))
v.push(B.b9)
v.push(n.b7W(d,"Trend lines",n.ax,new D.ezA(n),B.xd))
v=A.B(v,B.m,m,B.e,B.j,0,m,m)
s=n.ax
r=J.a2(e)
q=D.c2(r.h(e,"price"))
p=n.d
p=p==null?m:J.t(p,"trades")
x.g.a(p)
if(p==null)p=B.bK
p=J.cJ(p,x.f)
p=A.ct(p,new D.ezB(),p.$ti.k("K.E"),x.P)
p=A.A(p,A.a0(p).k("K.E"))
o=r.h(e,"asset")
v=A.a([v,B.Y,new D.a_q(w,d,m,s,q,D.hEh(p,A.v(o==null?r.h(e,"symbol"):o),C.ws,f),m)],k)
if(n.ax)B.d.u(v,A.a([B.Q,A.bY(B.ha,A.a([n.axW(d,B.bG,"Fast line (45 min)"),n.axW(d,B.b2,"Slow line (1 h 45 min)"),n.axW(d,C.ws,"Trade in")],k),B.bp,m,4,14)],k))
return n.aA7(d,A.x(v,B.m,m,B.e,B.j,0,B.p),B.Hc)},
cHd(d){var w,v,u,t,s,r,q=null,p=D.dB(J.t(d,"chart")).h(0,"trend")
switch(J.l(p==null?"unknown":p)){case"up":p=C.fhc
break
case"down":p=C.fhj
break
case"flat":p=C.ffK
break
default:p=C.fgC
break}w=p.a
v=q
u=q
t=p.b
s=p.c
u=s
v=t
r=w
p=A.p(10)
return A.fP(A.dx(q,q,q,A.r(q,A.W(v,B.c,q,q,q,20),B.f,q,q,new A.q(r,q,q,p,q,q,B.o),q,32,q,q,q,q,q,32),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.cd,q),q,u,q,B.hkN,q)},
bGu(a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="equity",d=J.a2(b0),a0=D.dB(d.h(b0,"today")),a1=D.dB(d.h(b0,"record")),a2=D.dB(d.h(b0,"ticket")),a3=a1.h(0,"pnlSum")!=null?D.c2(a1.h(0,"pnlSum")):D.c2(b1.h(0,"totalPnl")),a4=D.c2(a0.h(0,"day_pnl")),a5=x.f,a6=a5.b(b1.h(0,"shadow"))?D.dB(b1.h(0,"shadow")):f,a7=a6!=null,a8=0
if(a7){w=D.dB(b2.h(0,"held"))
if(w.h(0,"pnl")!=null)a8=D.c2(w.h(0,"pnl"))
else if(!a5.b(a6.h(0,"option"))){v=D.c2(J.t(B.d.dw(D.fvl(b2),new D.ezn(a6),new D.ezo()),"price"))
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
n=A.B(A.a([C.aZo],u),B.m,f,B.e,B.j,0,f,f)
n=A.a([n,B.at,new A.dy(B.dt,B.a5,B.f,A.c(b2.h(0,e)==null?"\u2014":D.ea(r+a3+a8+p,!0,!1),f,f,f,f,f,f,C.fIj,f,f,f),f)],u)
if(b2.h(0,e)!=null){m=o>=0?L.a3z:B.HO
l=o>0
if(l)k=C.cC
else k=o<0?C.d1:B.af
k=A.W(m,k,f,f,f,f)
m=D.ea(o,!0,!0)
if(p!==0)a7=" (all systems)"
else a7=a7?" (incl. the open one)":""
if(l)l=C.cC
else l=o<0?C.d1:B.af
n.push(A.B(A.a([k,A.c(m+" from trades"+a7,f,f,f,f,f,f,A.n(f,f,l,f,f,f,f,f,f,f,f,12.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],u),B.m,f,B.e,B.j,0,f,f))}n.push(B.bD)
n.push(A.c("Alpaca account "+D.ea(r,!0,!1)+" (unchanged, no orders are sent) \xb7 $"+B.h.a7(D.c2(a2.h(0,"amount")),0)+" a trade",f,f,f,f,f,f,O.Lq,f,f,f))
n.push(B.ay)
a7=D.ea(a4,!0,!0)
if(a4>0)m=C.cC
else m=a4<0?C.d1:B.c
m=A.E(g.Be("Today",a7,m),1)
a7=D.ea(a3,!0,!0)
if(a3>0)l=C.cC
else l=a3<0?C.d1:B.c
l=A.E(g.Be("All time",a7,l),1)
a7=a1.h(0,"wins")
a7=A.v(a7==null?0:a7)
k=a1.h(0,"losses")
a7=A.B(A.a([m,B.aa,l,B.aa,A.E(g.Be("Wins / losses",a7+" / "+A.v(k==null?0:k),B.c),1)],u),B.m,f,B.e,B.j,0,f,f)
m=a0.h(0,"trades")
m=A.v(m==null?0:m)
l=a2.h(0,"maxTradesToday")
m=A.E(g.Be("Trades today",m+" of "+A.v(l==null?20:l),B.c),1)
l=a2.h(0,"dailyStopUsd")
l=A.E(g.Be("Daily stop","-$"+B.h.a7(D.c2(l==null?50:l),0),B.c),1)
k=a2.h(0,"totalBrakeUsd")
n.push(g.aQF("RESULTS AND LIMITS",A.a([a7,B.Q,A.B(A.a([m,B.aa,l,B.aa,A.E(g.Be("Total brake","-$"+B.h.a7(D.c2(k==null?100:k),0),B.c),1)],u),B.m,f,B.e,B.j,0,f,f)],u)))
n.push(B.Y)
a7=a2.h(0,"amount")
a7=B.h.a7(D.c2(a7==null?100:a7),0)
m=J.z(a2.h(0,"kind"),"crypto")?"a coin":"a stock"
m=A.E(g.Be("Buys","$"+a7+" of "+m,B.c),1)
a7=a2.h(0,"takeProfitUsd")
a7=A.E(g.Be("Take profit","+$"+B.h.a7(D.c2(a7==null?50:a7),0),C.cC),1)
l=a2.h(0,"stopLossUsd")
a7=A.B(A.a([m,B.aa,a7,B.aa,A.E(g.Be("Stop loss","-$"+B.h.a7(D.c2(l==null?50:l),0),C.d1),1)],u),B.m,f,B.e,B.j,0,f,f)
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
n.push(g.aQF("EACH TRADE",A.a([a7,B.Q,A.r(f,A.B(A.a([A.E(A.x(A.a([C.fYT,B.bD,A.c(j,f,f,f,f,f,f,A.n(f,f,k,f,f,f,f,f,f,f,f,16,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],u),B.B,f,B.e,B.j,0,B.p),1),C.hdM],u),B.m,f,B.e,B.j,0,f,f),B.f,f,f,new A.q(m,f,f,l,f,f,B.o),f,f,f,f,B.ek,f,f,1/0)],u)))
return A.r(f,A.x(n,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(f,f,f,d,a5,C.auI,B.o),f,f,f,B.ed,B.f7,f,f,f)},
aAN(a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="brakeNote",a1=J.a2(a9),a2=D.dB(a1.h(a9,"pace")),a3=D.dB(a1.h(a9,"todayStats")),a4=D.dB(a1.h(a9,"market")),a5=a2.h(0,"target"),a6=B.h.M(D.c2(a5==null?20:a5)),a7=B.h.M(D.c2(a2.h(0,"trades")))
a5=x.g
w=a5.a(a2.h(0,"lines"))
if(w==null)w=B.bK
v=x.N
w=J.b9(w,new D.ezP(),v)
u=A.A(w,w.$ti.k("ak.E"))
w=a5.a(a4.h(0,"cryptoDropped"))
if(w==null)w=B.bK
w=J.b9(w,new D.ezQ(),v)
t=A.A(w,w.$ti.k("ak.E"))
s=D.c2(a3.h(0,"pnl"))
w=a2.h(0,"dayNote")
r=J.l(w==null?"":w)
w=a5.a(a1.h(a9,"cooldowns"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
q=A.A(w,w.$ti.k("K.E"))
a5=a5.a(a1.h(a9,"whyFix"))
if(a5==null)a5=B.bK
a5=J.b9(a5,new D.ezR(),v)
p=A.A(a5,a5.$ti.k("ak.E"))
a5=""+a6
w=a8.a
o=A.E(A.c("Trades today: "+a7+" of "+a5,d,d,d,d,d,d,A.n(d,d,w?C.cj:B.c,d,d,d,d,d,d,d,d,20,d,d,B.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
n=a7>=a6
a5=n?"MAX REACHED":"MAX "+a5
m=x.p
a5=A.B(A.a([o,this.aAa(a5,n?E.hM:C.cC)],m),B.m,d,B.e,B.j,0,d,d)
o=a2.h(0,"maxHold")
o=B.h.M(D.c2(o==null?120:o))
o=A.c("Max hold "+o+" min \xb7 exits checked every 5 min",d,d,d,d,d,d,A.n(d,d,w?C.bS:C.bT,d,d,d,d,d,d,d,d,12,d,d,B.F,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)
n=A.ch(new D.ezS(a8,a7,a6))
l=a2.h(0,"checkpoints")
l=A.v(l==null?"":l)
a5=A.a([a5,B.bD,o,B.Q,n,B.Q,A.c(l,d,d,d,d,d,d,A.n(d,d,w?C.cj:B.c,d,d,d,d,d,d,d,d,11,d,d,B.P,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)],m)
for(o=u.length,k=0;k<u.length;u.length===o||(0,A.H)(u),++k)a5.push(new A.C(B.qR,A.c(u[k],d,d,d,d,d,d,C.aYf,d,d,d),d))
if(r.length!==0)a5.push(new A.C(B.kR,A.c(r,d,d,d,d,d,d,C.fGs,d,d,d),d))
a5.push(B.Q)
if(a3.h(0,"closed")==null||D.c2(a3.h(0,"closed"))===0)o="No closed trades today yet"
else{o=a3.h(0,"wins")
o=A.v(o==null?0:o)
n=a3.h(0,"losses")
o="Today: "+o+" won, "+A.v(n==null?0:n)+" lost ("+B.h.a7(D.c2(a3.h(0,"winRatePct")),0)+"%)"}o=A.E(A.c(o,d,d,d,d,d,d,A.n(d,d,w?C.cj:B.c,d,d,d,d,d,d,d,d,12.5,d,d,B.F,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),1)
n=D.ea(s,!0,!0)
if(s>0)l=C.cC
else if(s<0)l=C.d1
else l=w?C.cj:B.c
a5.push(A.B(A.a([o,A.c(n,d,d,d,d,d,d,A.n(d,d,l,d,d,d,d,d,d,d,d,14,d,d,B.u,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)],m),B.m,d,B.e,B.j,0,d,d))
a5.push(B.ak)
l=a4.h(0,"cryptoCount")
o=A.v(l==null?"?":l)
n=J.z(a4.h(0,"cryptoFromAlpaca"),!1)?" (Alpaca's list could not be read, using the main ones for now)":" (the liquid majors only, thin coins are never traded)"
l=J.z(a4.h(0,"weekend"),!0)?"":" plus the 10 stocks in market hours"
a5.push(A.c("Watching "+o+" crypto pairs around the clock"+n+l+".",d,d,d,d,d,d,A.n(d,d,w?C.bS:C.bT,d,d,d,d,d,d,d,d,11.5,d,d,d,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d))
if(t.length!==0)a5.push(A.c("Dropped today (no longer tradable on Alpaca): "+B.d.aK(t,", "),d,d,d,d,d,d,C.fO1,d,d,d))
a5.push(B.ak)
o=q.length===0?"Cooldown: no market is resting right now.":"Cooldown (closed flat, not traded again for 2 hours): "+new A.O(q,new D.ezT(new D.ezO()),A.U(q).k("O<1,m>")).aK(0,", ")
if(q.length===0)n=w?C.bS:C.bT
else n=E.hM
a5.push(A.c(o,d,d,d,d,d,d,A.n(d,d,n,d,d,d,d,d,d,d,d,11.5,d,d,B.P,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d))
if(p.length!==0){o=w?C.qF:C.qG
n=A.p(12)
l=A.a([],m)
for(v=A.anV(p,0,v),j=J.aJ(v.a),v=v.b,i=new A.F3(j,v);i.A();){h=i.c
h=h>=0?new A.y(v+h,j.gN(j)):A.bf(A.fa())
g=h.a===0
f=g?0:3
if(g)e=w?C.cj:B.c
else e=w?C.bS:C.bT
g=g?B.F:B.cE
l.push(new A.C(new A.R(0,f,0,0),A.c(h.b,d,d,d,d,d,d,new A.I(!0,e,d,d,d,d,11.5,g,d,d,d,d,1.3,d,d,d,d,d,d,d,d,d,d,d,d,d),d,d,d),d))}B.d.u(a5,A.a([B.Q,A.r(d,A.x(l,B.B,d,B.e,B.j,0,B.p),B.f,d,d,new A.q(o,d,d,n,d,d,B.o),d,d,d,d,B.bX,d,d,1/0)],m))}if(a1.h(a9,a0)!=null){a1=A.v(a1.h(a9,a0))
B.d.u(a5,A.a([B.ak,A.c(a1,d,d,d,d,d,d,A.n(d,d,w?C.bS:C.bT,d,d,d,d,d,d,d,d,11,d,d,d,d,1.3,!0,d,d,d,d,d,d,d,d),d,d,d)],m))}return this.a0M(a8,A.x(a5,B.B,d,B.e,B.j,0,B.p))},
aQF(d,e){var w=null,v=B.w.j(0.14),u=A.p(18),t=A.M(B.c.j(0.16),B.r,1),s=A.a([new A.C(B.aop,A.c(d,w,w,w,w,w,w,C.fJk,w,w,w),w)],x.p)
B.d.u(s,e)
return A.r(w,A.x(s,B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,w,B.bX,w,w,1/0)},
Be(d,e,f){var w=null,v=B.c.j(0.1),u=A.p(14)
return A.r(w,A.x(A.a([A.c(d,w,1,B.a2,w,w,w,B.LD,w,w,w),B.bD,new A.dy(B.dt,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.n(w,w,f,w,w,w,w,w,w,w,w,15,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,C.bEC,w,w,w)},
cpj(a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2="price",a3=D.c2(b0.h(0,"entryPrice")),a4=D.c2(b0.h(0,"qty")),a5=b0.h(0,"mult")==null?1:D.c2(b0.h(0,"mult")),a6=x.f.b(b0.h(0,"option"))?D.dB(b0.h(0,"option")):a1,a7=J.a2(b1),a8=J.z(b0.h(0,"symbol"),a7.h(b1,"asset"))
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
k=A.B(A.a([A.c("Your position",a1,a1,a1,a1,a1,a1,A.n(a1,a1,a7?C.cj:B.c,a1,a1,a1,a1,a1,a1,a1,a1,16,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),B.b8,a0.aAa("OPEN",C.cC)],q),B.m,a1,B.e,B.j,0,a1,a1)
j=D.ea(t,!0,!0)
j=A.c(j,a1,a1,a1,a1,a1,a1,A.n(a1,a1,r?C.cC:C.d1,a1,a1,a1,a1,a1,a1,a1,a1,34,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
i=s>=0?"+":""
h=B.h.a7(s,2)
j=A.B(A.a([j,B.aa,new A.C(B.f6,A.c(i+h+"%",a1,a1,a1,a1,a1,a1,A.n(a1,a1,r?C.cC:C.d1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),a1)],q),B.dz,a1,B.e,B.j,0,a1,a1)
i=r?"You would be winning right now":"You would be losing right now"
k=A.a([k,B.ad,j,A.c(i,a1,a1,a1,a1,a1,a1,A.n(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,12.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),B.ay],q)
j=a6!=null
if(j){i=a7?C.qF:C.qG
h=A.p(16)
g=A.c("1 SPY call option",a1,a1,a1,a1,a1,a1,A.n(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
f=D.ea(D.c2(a6.h(0,"strike")),!0,!1)
e=D.aQ0(a6.h(0,"expiry"))
f=A.c("Strike "+f+" \xb7 expires "+e,a1,a1,a1,a1,a1,a1,A.n(a1,a1,a7?C.cj:B.c,a1,a1,a1,a1,a1,a1,a1,a1,15,a1,a1,B.F,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)
e=D.ea(a3,!0,!1)
d=D.ea(v,!0,!1)
B.d.u(k,A.a([A.r(a1,A.x(A.a([g,B.bD,f,B.bD,A.c("Premium paid "+e+" a share x 100 = "+d,a1,a1,a1,a1,a1,a1,A.n(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1)],q),B.B,a1,B.e,B.j,0,B.p),B.f,a1,a1,new A.q(i,a1,a1,h,a1,a1,B.o),a1,a1,a1,a1,B.bg,a1,a1,1/0),B.Q],q))}i=A.E(a0.aAb(a9,"You put in",D.ea(v,!0,!1)),1)
h=D.ea(u,!0,!1)
k.push(A.B(A.a([i,B.aa,A.E(a0.aAc(a9,"Worth now",h,r?C.cC:C.d1),1)],q),B.m,a1,B.e,B.j,0,a1,a1))
k.push(B.Q)
i=j?"Premium paid":"Bought at"
i=A.E(a0.aAb(a9,i,D.ea(a3,!0,!1)),1)
if(j){j=J.z(b3.h(0,"priced"),!1)?"no price yet":D.ea(w,!0,!1)
j=a0.aAc(a9,"Premium now",j,r?C.cC:C.d1)}else j=a0.aAb(a9,"Amount",B.h.a7(a4,a4<0.01?6:4)+" "+A.v(b0.h(0,"symbol")))
k.push(A.B(A.a([i,B.aa,A.E(j,1)],q),B.m,a1,B.e,B.j,0,a1,a1))
k.push(B.aO)
k.push(A.ch(new D.ezW(a9,n)))
k.push(B.ak)
j=D.ea(o,!0,!1)
k.push(A.B(A.a([A.E(A.c("Stop loss\n-"+j+" \xb7 at "+D.ea(l<0?0:l,!0,!1),a1,a1,a1,a1,a1,a1,C.fO9,a1,a1,a1),1),A.E(A.c("Take profit\n+"+D.ea(p,!0,!1)+" \xb7 at "+D.ea(a3+p*m,!0,!1),a1,a1,a1,a1,a1,a1,C.fMM,B.dI,a1,a1),1)],q),B.m,a1,B.e,B.j,0,a1,a1))
k.push(B.ak)
q=D.hfl(b0.h(0,"entryAt"))
k.push(A.c("Bought "+q,a1,a1,a1,a1,a1,a1,A.n(a1,a1,a7?C.bS:C.bT,a1,a1,a1,a1,a1,a1,a1,a1,11.5,a1,a1,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1))
return a0.a0M(a9,A.x(k,B.B,a1,B.e,B.j,0,B.p))},
aA8(d,e){var w,v,u,t=this,s=null,r=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),q=r?C.d1:C.cC
q=A.br(q,s,s,s,s,s,s,s,new A.bc(A.p(999),B.a1),s,s,s)
w=t.r?s:new D.ezC(t,r)
v=A.W(r?B.v9:B.fO,s,s,s,s,s)
q=A.E(new A.a6(s,52,A.dp(v,s,A.c(r?"Stop agent":"Start agent",s,s,s,s,s,s,B.n9,s,s,s),w,q),s),3)
w=d.a
v=w?C.cj:B.c
u=w?C.op:C.ok
w=w?B.c.j(0.92):C.hY
u=A.dq(s,s,w,s,s,s,s,s,s,v,s,s,s,s,new A.bc(A.p(999),B.a1),new A.ay(u,1.5,B.r,-1),s,s,s,s)
w=t.r
v=w?s:t.gcwF()
return new A.C(B.ed,A.B(A.a([q,B.ar,A.E(new A.a6(s,52,A.eh(w?B.L_:C.c3F,s,C.hfR,v,u),s),2)],x.p),B.m,s,B.e,B.j,0,s,s),s)},
bGj(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="every 5 min",h=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),g=e.h(0,"lastTickAt"),f=A.bm(A.v(g==null?"":g))
if(h)w=C.cC
else w=d.a?C.bS:C.bT
g=x.f
v=g.b(e.h(0,"shadow"))?D.dB(e.h(0,"shadow")):j
u=x.g.a(J.t(a0,"trades"))
g=J.cJ(u==null?B.bK:u,g)
t=A.A(g,g.$ti.k("K.E"))
s=t.length===0?j:D.dB(B.d.gH(t))
g=v!=null
r=g?"Current trade from":"Last trade from"
if(g)q=A.v(v.h(0,"symbol"))
else if(s==null)q="no trade yet"
else{g=A.v(s.h(0,"asset"))
u=J.z(s.h(0,"decision"),"would buy")?"bought":"sold "+D.ea(D.c2(D.dB(s.h(0,"details")).h(0,"pnl")),!0,!0)
u=g+" ("+u+")"
q=u}g=new D.ezm(d)
u=d.a
p=u?B.c.j(0.92):C.hY
o=A.p(20)
n=A.M(w.j(0.35),B.r,1)
m=w.j(0.15)
l=A.p(9)
l=A.r(j,A.W(P.Q3,w,j,j,j,17),B.f,j,j,new A.q(m,j,j,l,j,j,B.o),j,28,j,j,j,j,j,28)
m=h?"Trades are automatic":"Agent is stopped"
m=A.E(A.c(m,j,j,j,j,j,j,A.n(j,j,u?C.cj:B.c,j,j,j,j,j,j,j,j,13.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),1)
k=x.p
m=A.a([A.B(A.a([l,B.aa,m,A.c("Check now only looks",j,j,j,j,j,j,A.n(j,j,u?C.bS:C.bT,j,j,j,j,j,j,j,j,10.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],k),B.m,j,B.e,B.j,0,j,j),B.Y],k)
if(h)B.d.u(m,A.a([A.B(A.a([g.$2("Last check",f==null?"not yet":D.Lw(D.Sg(f))+" ET"),B.b9,g.$2("Next buy check",D.hC9())],k),B.m,j,B.e,B.j,0,j,j),B.ak,A.B(A.a([g.$2("Checks every market",i),B.b9,g.$2("Open trade exits",i)],k),B.m,j,B.e,B.j,0,j,j),B.ak],k))
else B.d.u(m,A.a([A.c("It makes no trades. Press Start and it checks every market on the day's list every 5 minutes by itself.",j,j,j,j,j,j,A.n(j,j,u?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j),B.Q],k))
m.push(A.B(A.a([g.$2(r,q)],k),B.m,j,B.e,B.j,0,j,j))
return A.r(j,A.x(m,B.B,j,B.e,B.j,0,B.p),B.f,j,j,new A.q(p,j,n,o,j,j,B.o),j,j,j,B.ed,B.bg,j,j,j)},
cGT(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2="entryPrice",b3="exitPrice",b4="exitKind",b5="outValue",b6="todayStats",b7=J.a2(c0),b8=x.g.a(b7.h(c0,"trades"))
if(b8==null)b8=B.bK
w=x.f
b8=J.cJ(b8,w)
b8=A.ct(b8,new D.eAk(),b8.$ti.k("K.E"),x.P)
v=A.A(b8,A.a0(b8).k("K.E"))
b8=b9.a
u=x.p
t=A.a([A.c("Trades",b1,b1,b1,b1,b1,b1,A.n(b1,b1,b8?C.cj:B.c,b1,b1,b1,b1,b1,b1,b1,b1,16,b1,b1,B.F,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1),B.Q],u)
if(v.length===0){s=A.W(B.hn,b8?C.bS:C.bT,b1,b1,b1,b1)
t.push(new A.C(B.cB,A.B(A.a([s,B.ar,A.E(A.c("No trades yet. Each buy shows what was bought (for a SPY option: strike, expiry and premium) and what was put in; each sell shows the entry and exit price and the win or loss in dollars.",b1,b1,b1,b1,b1,b1,A.n(b1,b1,b8?C.bS:C.bT,b1,b1,b1,b1,b1,b1,b1,b1,12.5,b1,b1,b1,b1,1.3,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1),1)],u),B.m,b1,B.e,B.j,0,b1,b1),b1))}s=J.aJ(b0.y?v:A.cF(v,0,A.ds(4,"count",x.S),A.U(v).c))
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
i=J.l(j==null?"":j)}if(l.h(0,"amount")==null)h=50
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
a0=j}}if(m)if(n)a1="expires "+D.aQ0(k.h(0,"expiry"))+" \xb7 premium "+D.ea(d,!0,!1)+" x 100"
else{m=D.ea(d,!0,!1)
j=D.ea(a0,!0,!1)
a2=o.h(p,"reason")
a2=J.l(a2==null?"":a2)
a3=B.a.cd(a2,"(")
a1="premium "+m+" to "+j+" \xb7 "+B.a.i(a3>0?B.a.aw(a2,0,a3):a2)}else if(n){if(g===0)m=""
else m=B.h.a7(g,g<0.01?6:4)+" at "
if(e)j=d
else{j=o.h(p,"price")
if(!(typeof j=="number")){j=A.cK(A.v(j==null?"":j))
if(j==null)j=0}}a1=m+D.ea(j,!0,!1)}else{m=e?D.ea(d,!0,!1)+" to ":"at "
j=D.ea(a0,!0,!1)
a2=o.h(p,"reason")
a2=J.l(a2==null?"":a2)
a3=B.a.cd(a2,"(")
a1=m+j+" \xb7 "+B.a.i(a3>0?B.a.aw(a2,0,a3):a2)}a4=f>=0
if(n)a5=B.ck
else a5=a4?C.cC:C.d1
m=b8?C.op:C.ok
j=a5.j(0.14)
a2=new A.aL(13,13)
j=A.r(b1,A.W(n?K.QG:I.Ia,a5,b1,b1,b1,20),B.f,b1,b1,new A.q(j,b1,b1,new A.bb(a2,a2,a2,a2),b1,b1,B.o),b1,40,b1,b1,b1,b1,b1,40)
a2=n?"Bought":"Sold"
a6=b8?C.cj:B.c
a2=A.c(a2+" "+i,b1,b1,b1,b1,b1,b1,new A.I(!0,a6,b1,b1,b1,b1,14,B.F,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)
a6=b8?C.bS:C.bT
a2=A.a([a2,B.bD,A.c(a1,b1,2,B.a2,b1,b1,b1,new A.I(!0,a6,b1,b1,b1,b1,11.5,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u)
a6=!n
if(a6&&l.h(0,b4)!=null){a7=A.v(l.h(0,b4))
a8=J.z(l.h(0,"flat"),!0)?" \xb7 flat":""
a9=a4?C.cC:C.d1
a2.push(A.c("Exit: "+a7+a8,b1,b1,b1,b1,b1,b1,new A.I(!0,a9,b1,b1,b1,b1,11,B.F,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}p=o.h(p,"et_time")
p=J.l(p==null?"":p)
o=b8?C.bS:C.bT
a2.push(A.c(p,b1,b1,b1,b1,b1,b1,new A.I(!0,o,b1,b1,b1,b1,10.5,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))
p=A.x(a2,B.B,b1,B.e,B.j,0,B.p)
if(n)o="-"+D.ea(h,!0,!1)
else{if(l.h(0,b5)==null)o=h+f
else{o=l.h(0,b5)
if(!(typeof o=="number")){o=A.cK(A.v(o==null?"":o))
if(o==null)o=0}}o="+"+D.ea(o,!0,!1)}a2=b8?C.cj:B.c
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
o.push(A.c("put in",b1,b1,b1,b1,b1,b1,new A.I(!0,a2,b1,b1,b1,b1,11,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1))}t.push(A.r(b1,new A.c1(B.aK,B.e,B.j,B.m,b1,B.p,b1,0,A.a([j,B.bc,new A.bz(1,B.b7,p,b1),B.aa,A.x(o,B.dz,b1,B.e,B.j,0,B.p)],u),b1),B.f,b1,b1,new A.q(b1,b1,new A.bD(B.a1,B.a1,new A.ay(m,1,B.r,-1),B.a1),b1,b1,b1,B.o),b1,b1,b1,b1,B.jt,b1,b1,b1))}s=v.length
if(s>4)t.push(A.at(A.bM(!1,A.c(b0.y?"Show less":"Show all ("+s+")",b1,b1,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,!0,b1,b1,b1,new D.eAl(b0),b1,b1),b1,b1,b1))
if(w.b(b7.h(c0,b6))){w=D.dB(b7.h(c0,b6)).h(0,"flat")
w=A.v(w==null?0:w)
b7=D.dB(b7.h(c0,b6)).h(0,"closed")
b7=A.v(b7==null?0:b7)
b7=A.c("Flat trades today: "+w+" of "+b7+" closed",b1,b1,b1,b1,b1,b1,A.n(b1,b1,b8?C.cj:B.c,b1,b1,b1,b1,b1,b1,b1,b1,12.5,b1,b1,B.F,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)
B.d.u(t,A.a([B.Q,b7,A.c("A flat trade closed between -$1 and +$1.",b1,b1,b1,b1,b1,b1,A.n(b1,b1,b8?C.bS:C.bT,b1,b1,b1,b1,b1,b1,b1,b1,11,b1,b1,b1,b1,b1,!0,b1,b1,b1,b1,b1,b1,b1,b1),b1,b1,b1)],u))}return b0.a0M(b9,A.x(t,B.B,b1,B.e,B.j,0,B.p))},
bDC(d){var w,v,u=this,t=null,s=u.x,r=u.e
r=s?r:J.HS(r,4).d1(0)
s=d.a
w=A.c("Agent activity",t,t,t,t,t,t,A.n(t,t,s?C.cj:B.c,t,t,t,t,t,t,t,t,16,t,t,B.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
v=x.p
v=A.a([A.B(A.a([w,B.b8,A.c("newest first",t,t,t,t,t,t,A.n(t,t,s?C.bS:C.bT,t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v),B.m,t,B.e,B.j,0,t,t),B.ak],v)
if(J.ca(u.e))v.push(new A.C(B.fl,A.c("Nothing yet. A new line appears with every automatic check (every 5 minutes).",t,t,t,t,t,t,A.n(t,t,s?C.bS:C.bT,t,t,t,t,t,t,t,t,12.5,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),t))
for(s=J.aJ(r);s.A();)v.push(u.c5z(d,s.gN(s)))
if(J.aa(u.e)>4){if(u.x)s=u.w?"Show older":"Show less"
else s="Show all"
v.push(A.at(A.bM(!1,A.c(s,t,t,t,t,t,t,t,t,t,t),t,t,!0,t,t,t,new D.ezl(u),t,t),t,t,t))}return u.a0M(d,A.x(v,B.B,t,B.e,B.j,0,B.p))},
c5z(d,e){var w,v,u,t,s,r=null,q="price",p=J.a2(e),o=p.h(e,"decision"),n=J.l(o==null?"":o)
A:{if("would buy"===n){o=C.cC
break A}if("would sell"===n){o=B.bG
break A}if("hold"===n){o=B.b2
break A}if("day start"===n||"day end"===n){o=B.ck
break A}if("start"===n){o=C.cC
break A}if("stop"===n){o=C.d1
break A}if(J.z(p.h(e,"kind"),"error"))o=C.d1
else o=d.a?C.bS:C.bT
break A}w=p.h(e,"fast_ma")!=null&&p.h(e,"slow_ma")!=null
v=A.r(r,r,B.f,r,r,new A.q(o,r,r,r,r,r,B.a7),r,8,r,E.a1c,r,r,r,8)
u=n==="hold"?"Still holding":D.hzo(n)
t=x.p
o=A.a([A.c(u,r,r,r,r,r,r,A.n(r,r,o,r,r,r,r,r,r,r,r,12.5,r,r,B.F,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t)
if(J.z(D.dB(p.h(e,"details")).h(0,"by"),"cron"))B.d.u(o,A.a([B.b9,A.c("automatic",r,r,r,r,r,r,A.n(r,r,d.a?C.bS:C.bT,r,r,r,r,r,r,r,r,10,r,r,B.P,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],t))
o.push(B.b8)
u=p.h(e,"et_time")
u=D.hhg(J.l(u==null?"":u))
s=d.a
o.push(A.c(u,r,r,r,r,r,r,A.n(r,r,s?C.bS:C.bT,r,r,r,r,r,r,r,r,10.5,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r))
o=A.B(o,B.m,r,B.e,B.j,0,r,r)
u=p.h(e,"reason")
u=D.hzo(J.l(u==null?"":u))
o=A.a([o,A.c(u,r,r,r,r,r,r,A.n(r,r,s?C.cj:B.c,r,r,r,r,r,r,r,r,12.5,r,r,r,r,1.3,!0,r,r,r,r,r,r,r,r),r,r,r)],t)
if(p.h(e,q)!=null||w){u=A.a([],x.s)
if(p.h(e,"asset")!=null&&p.h(e,q)!=null)u.push(A.v(p.h(e,"asset"))+" "+D.ea(D.c2(p.h(e,q)),!0,!1))
if(w)u.push("fast "+B.h.a7(D.c2(p.h(e,"fast_ma")),2)+" \xb7 slow "+B.h.a7(D.c2(p.h(e,"slow_ma")),2))
p=B.d.aK(u,"  \xb7  ")
o.push(A.c(p,r,r,r,r,r,r,A.n(r,r,s?C.bS:C.bT,r,r,r,r,r,r,r,r,10.5,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r))}return new A.C(B.Ha,A.B(A.a([v,B.ar,A.E(A.x(o,B.B,r,B.e,B.j,0,B.p),1)],t),B.B,r,B.e,B.j,0,r,r),r)},
cvC(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.c
k.toString
k=A.Q(k).aGl(B.L)
w=d.a
v=w?C.cj:B.c
u=w?C.bS:C.bT
t=A.W(C.bUD,B.b2,l,l,l,l)
s=x.p
r=A.B(A.a([new A.cZ(1,B.cb,A.c("The rules it follows",l,l,l,l,l,l,A.n(l,l,w?C.cj:B.c,l,l,l,l,l,l,l,l,14.5,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l),B.aa,A.ax(l,A.r(l,C.frU,B.f,l,l,new A.q(l,l,l,A.p(999),l,E.xn,B.o),l,l,l,l,B.hx,l,l,l),B.y,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,this.gcjt(),l,l,l,l,l,l,!1,B.a3)],s),B.m,l,B.e,B.j,0,l,l)
q=A.c("Read-only, set in the code",l,l,l,l,l,l,A.n(l,l,w?C.bS:C.bT,l,l,l,l,l,l,l,l,11.5,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
p=A.a([],s)
o=x.g.a(J.t(e,"rules"))
o=J.aJ(o==null?B.bK:o)
while(o.A()){n=J.l(o.gN(o))
m=w?C.cj:B.c
p.push(new A.C(C.bDy,new A.c1(B.aK,B.e,B.j,B.B,l,B.p,l,0,A.a([C.eFg,B.aa,new A.bz(1,B.b7,A.c(n,l,l,l,l,l,l,new A.I(!0,m,l,l,l,l,12.5,l,l,l,l,l,1.35,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],s),l),l))}return this.aA7(d,new A.nW(k,A.aI(!1,B.a4,!0,l,N.h9K(l,p,V.ano,l,u,v,!1,t,l,q,B.hk,r),B.f,l,0,l,l,l,l,l,B.hC),l),B.ae)},
aA7(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hY,t=A.p(24)
return A.r(w,e,B.f,w,w,new A.q(u,w,A.M(v?B.c:C.mS,B.r,1),t,A.a([new A.ad(0,B.I,d.gIo(),B.e_,24)],x.V),w,B.o),w,w,w,B.ed,f,w,w,w)},
a0M(d,e){return this.aA7(d,e,B.bR)},
agp(d,e,f){var w=null,v=f.j(0.12),u=A.p(16),t=A.M(f.j(0.45),B.r,1),s=A.W(B.Qr,f,w,w,w,20)
return A.r(w,A.B(A.a([s,B.ar,A.E(A.c(e,w,w,w,w,w,w,A.n(w,w,d.a?C.cj:B.c,w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,B.ed,B.bg,w,w,w)},
b2v(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hY,t=A.M(v?B.c:C.mS,B.r,1)
return A.aI(!1,B.a4,!0,w,A.aM(!1,w,!0,A.r(w,A.W(e,v?C.cj:B.c,w,w,w,18),B.f,w,w,new A.q(w,w,t,w,w,w,B.a7),w,40,w,w,w,w,w,40),B.cA,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cA,w,w,B.aj)},
b7W(d,e,f,g,h){var w,v,u,t,s,r,q,p=null
if(f){w=d.a
v=w?C.mK:B.c
u=v
v=w
w=u}else{w=d.a
v=w?C.NX:C.NM
u=v
v=w
w=u}t=A.p(999)
s=x.p
r=A.a([],s)
if(h!=null){if(f)q=v?B.c:C.mK
else q=v?C.bS:C.bT
B.d.u(r,A.a([A.W(h,q,p,p,p,14),B.dA],s))}if(f)v=v?B.c:C.mK
else v=v?C.bS:C.bT
r.push(A.c(e,p,p,p,p,p,p,A.n(p,p,v,p,p,p,p,p,p,p,p,11.5,p,p,B.P,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
return A.ax(p,A.db(p,A.B(r,B.m,p,B.e,B.O,0,p,p),p,p,B.b4,new A.q(w,p,p,t,p,p,B.o),B.eR,p,p,p,p,Y.a1i,p,p,p),B.y,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,p,p,p,p,p,p,!1,B.a3)},
cxE(d,e,f,g){return this.b7W(d,e,f,g,null)},
axW(d,e,f){var w=null,v=A.r(w,w,B.f,w,w,new A.q(e,w,w,A.p(2),w,w,B.o),w,3,w,w,w,w,w,14)
return A.B(A.a([v,B.eh,A.c(f,w,w,w,w,w,w,A.n(w,w,d.a?C.bS:C.bT,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w)},
aAa(d,e){var w=null,v=e.j(0.14),u=A.p(999)
return A.r(w,A.c(d,w,w,w,w,w,w,A.n(w,w,e,w,w,w,w,w,w,w,w,10,w,w,B.u,w,w,!0,w,0.6,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,B.f0,w,w,w)},
aAc(d,e,f,g){var w=null,v=d.a,u=v?C.qF:C.qG,t=A.p(16),s=A.c(e,w,w,w,w,w,w,A.n(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,11.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(g==null)v=v?C.cj:B.c
else v=g
return A.r(w,A.x(A.a([s,B.cT,new A.dy(B.dt,B.a5,B.f,A.c(f,w,w,w,w,w,w,A.n(w,w,v,w,w,w,w,w,w,w,w,16,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.bg,w,w,w)},
aAb(d,e,f){return this.aAc(d,e,f,null)},
cJV(d){var w=A.v(d==null?"":d),v=A.bm(w.length>=19?B.a.aw(w,0,19):"")
if(v==null)return""
return" \xb7 opens "+B.Tc[A.vt(v)-1]+" "+D.Lw(v)+" ET"}}
D.QM.prototype={}
D.a_q.prototype={
S(){return new D.bdr()}}
D.bdr.prototype={
aA9(d,e){var w=this,v=w.a.c.length,u=B.n.D(B.h.bb(d.a/e*v),0,v-1)
if(u!==w.d)w.l(new D.cVm(w,u))},
C(d){return A.ch(new D.cVv(this))}}
D.bds.prototype={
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
d7.a=B.d.eJ(e1,B.pe)
o=d7.b=B.d.eJ(e1,B.of)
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
q=r?B.c.j(0.92):C.hY
p=d5.b
k=A.h9(d6,B.cM,d6,d6,d6,A.cY(d6,d6,d6,d6,d6,d6,d6,d6,d6,A.n(d6,d6,q,d6,d6,d6,d6,d6,p,d6,d6,9.5,d6,d6,B.F,d6,d6,!0,d6,d6,d6,d6,d6,d6,d6,d6),e1),B.a8,B.cg,d6,B.e4,B.ci)
k.f3()
j=t?k.b.c+12:0
e1=e3.a
i=e1-j
h=i/l
g=new D.cVw(h)
f=new D.cVy(d7,d9)
$.T()
e=A.L()
e.r=(r?C.op:C.ok).j(0.7).gp(0)
e.c=1
for(d=1;d<=3;++d){a0=d9*d/4
for(a1=0;a1<i;a1+=6)e2.ag(new A.k(a1,a0),new A.k(a1+2,a0),e)}q=A.a([],x.w)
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
b4=new A.ar(B.U,B.T,B.W,B.X,B.V)
b4.r=a3.b.d.j(0.75).gp(0)
b4.c=Math.min(2,Math.max(1,a2))
for(b5=12;b5<d9;b5+=7)e2.ag(new A.k(a1,b5),new A.k(a1,Math.min(d9,b5+3.5)),b4)}if(v){v=new D.cVx(d5,l,g,f,e2)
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
c2=new A.ar(B.U,B.T,B.W,B.X,B.V)
c2.r=(c1?c0.j(0.45):c0).gp(0)
a3=g.$1(d)
a7=f.$1(b8)
a8=g.$1(d)
a9=f.$1(b9)
c2.c=1.4
e2.ag(new A.k(a3,a7),new A.k(a8,a9),c2)
c3=f.$1(Math.max(b6,b7))
c4=f.$1(Math.min(b6,b7))
a9=A.bv(new A.a1(g.$1(d)-v,c3,g.$1(d)+v,Math.max(c4,c3+1.5)),B.hq)
c2.b=B.T
e2.ap(a9,c2)}if(t){v=f.$1(e0)
d5.bNx(e2,v,i,(r?C.cj:B.c).j(0.45),"")
e0=f.$1(e0)
v=k.b.a.c
v=v.gb2(v)
t=k.b.a.c
c5=J.a4K(e0,v/2+2,d9-t.gb2(t)/2-2)
t=i+3
v=k.b.a.c
v=c5-v.gb2(v)/2-2
e0=k.b
a3=e0.c
e0=e0.a.c
e0=A.bv(new A.a1(t,v,t+(a3+8),v+(e0.gb2(e0)+4)),B.oY)
$.T()
v=A.L()
v.r=(r?C.cj:B.c).j(0.85).gp(0)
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
t=new A.ar(B.U,B.T,B.W,B.X,B.V)
a3=a6.d
t.r=a3.gp(0)
e2.ae(c7,t)
c8=new A.j_(new A.f_(a6.c,d6,d6,B.d5,d6,d6,d6,d6,d6,d6,new A.I(!0,a3,d6,p,d6,d6,10,B.F,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6)),B.a8,B.cg,new A.kc(1),d6,d6,d6,d6,B.ci,d6,B.cM)
c8.f3()
t=a1+7
a3=c8.b.c
t=t+a3<=i?t:a1-7-a3
c8.a2(e2,new A.k(t,c3-1))}c8=A.h9(d6,B.cM,d6,d6,d6,d6,B.a8,B.cg,d6,B.e4,B.ci)
for(e0=[0,l/3|0,B.n.aq(2*l,3),a5],v=e0.length,d8-=13,u=0;u<v;++u){d=e0[u]
t=J.t(w[d],"t")
b2=A.bm(A.v(t==null?"":t))
if(b2==null)continue
t=D.Lw(D.Sg(b2))
a3=r?C.bS:C.bT
c8.sb7(0,new A.f_(t,d6,d6,B.d5,d6,d6,d6,d6,d6,d6,new A.I(!0,a3,d6,p,d6,d6,10,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6,d6)))
c8.f3()
t=g.$1(d)
a3=c8.b.c
c8.a2(e2,new A.k(B.h.D(t-a3/2,0,e1-a3),d8))}if(a2&&q<l){s=w[q]
a1=g.$1(q)
d8=J.a2(s)
c9=f.$1(D.c2(d8.h(s,"c")))
$.T()
d0=A.L()
d0.r=(r?C.cj:B.c).j(0.5).gp(0)
d0.c=1
for(b5=0;b5<d9;b5+=6)e2.ag(new A.k(a1,b5),new A.k(a1,b5+3),d0)
$.T()
e0=A.L()
e0.r=(r?B.c.j(0.92):C.hY).gp(0)
e2.O(new A.k(a1,c9),6,e0)
e0=A.L()
e0.r=(r?C.cj:B.c).gp(0)
e0.b=B.ab
e0.c=2.5
e2.O(new A.k(a1,c9),6,e0)
e0=d8.h(s,"t")
b2=A.bm(A.v(e0==null?"":e0))
e0=b2==null?"":D.Lw(D.Sg(b2))+" ET\n"
d8=D.ea(D.c2(d8.h(s,"c")),!0,!1)
c8.sb7(0,A.cY(d6,d6,d6,d6,d6,d6,d6,d6,d6,A.n(d6,d6,r?B.c:C.mK,d6,d6,d6,d6,d6,p,d6,d6,11.5,d6,d6,B.F,d6,1.3,!0,d6,d6,d6,d6,d6,d6,d6,d6),e0+d8))
c8.sDG(0,B.K)
c8.f3()
d8=c8.b
d1=d8.c+18
d8=d8.a.c
d2=d8.gb2(d8)+10
d3=B.h.D(a1-d1/2,0,e1-d1)
d4=Math.max(0,c9-d2-14)
e1=A.bv(new A.a1(d3,d4,d3+d1,d4+d2),B.hD)
d8=A.L()
d8.r=(r?C.mK:B.c).gp(0)
e2.ap(e1,d8)
c8.a2(e2,new A.k(d3+9,d4+5))}},
bNy(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
$.T()
w=A.L()
w.r=g.gp(0)
w.c=1.2
for(v=0;v<f;v+=7)d.ag(new A.k(v,e),new A.k(v+3.5,e),w)
if(h.length===0)return
u=A.h9(m,B.cM,m,m,m,A.cY(m,m,m,m,m,m,m,m,m,A.n(m,m,B.c,m,m,m,m,m,this.b,m,m,10,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),h),B.a8,B.cg,m,B.e4,B.ci)
u.f3()
t=u.b
s=t.c+12
t=t.a.c
r=t.gb2(t)+6
q=i?0:f-s
t=e-r/2
p=A.bv(new A.a1(q,t,q+s,t+r),B.q5)
$.T()
o=A.L()
if(i)n=C.ws
else n=this.e.a?C.mK:B.c
o.r=n.gp(0)
d.ap(p,o)
u.a2(d,new A.k(q+6,t+3))},
bNx(d,e,f,g,h){return this.bNy(d,e,f,g,h,!1)},
aH(d){var w=this
return d.d!==w.d||d.x!=w.x||d.r!==w.r||d.w!==w.w||d.e.a!==w.e.a||d.c!==w.c}}
D.bvb.prototype={
a2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(l.length<2)return
w=A.U(l).k("O<1,F>")
v=A.A(new A.O(l,new D.fb1(),w),w.k("ak.E"))
u=B.d.eJ(v,B.pe)
t=B.d.eJ(v,B.of)-u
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
s.aa()}}n=A.zG(s)
n.E(new A.aq(l,r))
n.E(new A.aq(0,r))
n.E(new A.by())
$.T()
w=A.L()
p=this.c
w.san(new A.ab(B.aZ,B.b1,B.x,A.a([p.j(0.25),p.j(0)],x.O),m,m).aC(0,new A.a1(0,0,0+l,0+r)))
d.ae(n,w)
w=A.L()
w.r=p.gp(0)
w.b=B.ab
w.c=1.8
w.e=B.dL
d.ae(s,w)
w=B.d.gak(v)
o=A.L()
o.r=p.gp(0)
d.O(new A.k(l,r-(w-u)/t*r),3,o)},
aH(d){return d.b!==this.b||!d.c.B(0,this.c)}}
D.yS.prototype={}
D.Rh.prototype={
gIo(){return this.a?B.ck.j(0.08):B.w.j(0.35)}}
D.OH.prototype={
S(){return new D.aFI(A.a([],x.t))}}
D.aFI.prototype={
a1(){var w=this
w.a3()
w.a.toString
w.Bt()
w.BO()
w.x=A.dD(B.ma,new D.e3r(w))},
t(){var w=this.x
if(w!=null)w.a5(0)
this.a4()},
Bt(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Bt=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$Bt)
case 7:q=e
n=r.a.c
p=A.aZ(J.t(q.a,"ngmy_signal_grid_fast_"+n))
if(p==null||r.c==null||r.d!=null){w=1
break}o=A.a4(x.f.a(B.S.aN(0,p,null)),x.N,x.z)
r.l(new D.e2U(r,o))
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
return A.i($async$Bt,v)},
BO(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$BO=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=x.N
l=x.z
w=3
return A.b(A.ha(A.a([A.fB(A.J(["action","fsStatus","system",r.a.c],m,l),!1,!1,!1,!1,B.wK),A.fB(A.J(["action","fsLog","system",r.a.c,"limit",30],m,l),!1,!1,!1,!1,B.ma)],x.o),x.h),$async$BO)
case 3:k=e
l=J.a2(k)
q=l.h(k,0)
o=l.h(k,1)
if(r.c==null){w=1
break}r.l(new D.e38(r,q,o))
w=q!=null&&J.z(J.t(q,"ok"),!0)?4:5
break
case 4:t=7
w=10
return A.b(A.aB(),$async$BO)
case 10:p=e
w=11
return A.b(p.aE("String","ngmy_signal_grid_fast_"+r.a.c,B.S.au(A.J(["s",q,"log",r.e],m,x.K),null)),$async$BO)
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
return A.i($async$BO,v)},
zx(d){return this.cyv(d)},
cyv(d){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$zx=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=t.d
t.l(new D.e3e(t,d))
w=3
return A.b(A.fB(A.J(["action","fsSet","system",t.a.c,"enabled",d],x.N,x.z),!1,!1,!1,!1,B.wK),$async$zx)
case 3:s=f
if(t.c==null){w=1
break}t.l(new D.e3f(t,s,r))
case 1:return A.h(u,v)}})
return A.i($async$zx,v)},
C(c3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0="brakePaused",b1="enabled",b2="entryPrice",b3="weekendNote",b4="pnlSum",b5="brakeNote",b6=A.Q(c3).ax.a===B.da,b7=new D.Rh(b6),b8=a8.a.c==="options"?"Options":"Scalper",b9=a8.d,c0=D.dB(b9==null?a9:b9.h(0,"state")),c1=J.z(c0.h(0,b0),!0),c2=J.z(c0.h(0,b1),!0)&&!c1
b9=b6?C.rL:C.rK
w=b6?C.rL:C.rK
w=A.a([w,b6?C.NQ:C.NI],x.O)
v=a8.a0O(b7,B.eS,new D.e3p(c3))
u=a8.a.c==="options"
t=u?B.ax:B.av
s=A.p(11)
t=A.r(a9,A.W(u?B.hy:B.r3,B.c,a9,a9,a9,20),B.f,a9,a9,new A.q(t,a9,a9,s,a9,a9,B.o),a9,34,a9,a9,a9,a9,a9,34)
u=A.c(b8,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.cj:B.c,a9,a9,a9,a9,a9,a9,a9,a9,17,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
s=x.p
u=A.a([v,B.ar,t,B.ar,A.E(A.x(A.a([u,A.c("Fast system",a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p),1)],s)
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
u.push(A.r(a9,A.c(r,a9,a9,a9,a9,a9,a9,A.n(a9,a9,q,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),B.f,a9,a9,new A.q(v,a9,a9,t,a9,a9,B.o),a9,a9,a9,a9,B.hh,a9,a9,a9))}u.push(B.aa)
u.push(a8.a0O(b7,B.nP,a8.r?a9:new D.e3q(a8)))
v=A.B(u,B.m,a9,B.e,B.j,0,a9,a9)
if(a8.f)b6=B.kI
else{u=a8.d
if(u==null){b6=a8.w
b6=A.a([a8.Rp(b7,b6==null?"Nothing to show yet.":b6,B.b2)],s)}else{c0=D.dB(u.h(0,"state"))
t=x.f
p=t.b(c0.h(0,"shadow"))?D.dB(c0.h(0,"shadow")):a9
r=A.a([],s)
if(p!=null){q=D.dB(c0.h(0,"mark"))
o=t.b(p.h(0,"option"))?D.dB(p.h(0,"option")):a9
t=p.h(0,"entryAt")
n=A.bm(A.v(t==null?"":t))
t=p.h(0,"maxHold")
m=B.h.M(D.c2(t==null?30:t))
l=n==null?a9:n.bO(A.dE(0,0,0,0,m,0).a)
k=D.c2(q.h(0,"pnl"))
t=a8.a.c==="options"?B.ax:B.av
j=A.c("OPEN TRADE",a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,10.5,a9,a9,B.u,a9,a9,!0,a9,0.8,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=A.B(A.a([j,B.b8,new D.aAJ(l,a8.a.c==="options"?B.ax:B.av,a9)],s),B.m,a9,B.e,B.j,0,a9,a9)
i=o!=null
if(i){h=A.v(p.h(0,"symbol"))
g=D.ea(D.c2(o.h(0,"strike")),!0,!1)
f=o.h(0,"right")
h=h+" "+g+" "+A.v(f==null?"call":f)+" \xb7 expires "+D.aQ0(o.h(0,"expiry"))}else h=A.v(p.h(0,"symbol"))
h=A.c(h,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.cj:B.c,a9,a9,a9,a9,a9,a9,a9,a9,17,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
if(i){i=D.ea(D.c2(p.h(0,b2)),!0,!1)
g=D.ea(D.c2(q.h(0,"cost")),!0,!1)
q=J.z(q.h(0,"priced"),!1)?"no price yet":D.ea(D.c2(q.h(0,"price")),!0,!1)
q="Premium paid "+i+" x 100 = "+g+" \xb7 now "+q}else q="$"+B.h.a7(D.c2(q.h(0,"cost")),0)+" bought at "+D.ea(D.c2(p.h(0,b2)),!0,!1)+" \xb7 now "+D.ea(D.c2(q.h(0,"price")),!0,!1)
q=A.c(q,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
i=D.ea(k,!0,!0)
g=k>=0
i=A.c(i,a9,a9,a9,a9,a9,a9,A.n(a9,a9,g?C.cC:C.d1,a9,a9,a9,a9,a9,a9,a9,a9,26,a9,a9,B.u,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
g=g?"winning right now":"losing right now"
i=A.B(A.a([i,B.aa,A.c(g,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.m,a9,B.e,B.j,0,a9,a9)
g=D.hfl(p.h(0,"entryAt"))
f=l==null?"":" \xb7 max hold "+m+" min, closes by "+D.Lw(D.Sg(l.ac()))+" ET"
e=p.h(0,"tpUsd")==null?"":" \xb7 take profit +"+D.ea(D.c2(p.h(0,"tpUsd")),!0,!1)+" / stop -"+D.ea(D.c2(p.h(0,"slUsd")),!0,!1)
r.push(a8.b2u(b7,t,A.x(A.a([j,B.Q,h,B.bD,q,B.ak,i,A.c("Bought "+g+f+e,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p)))}r.push(a8.c6J(b7,u))
r.push(a8.bJP(b7,u))
p=D.dB(u.h(0,"shared"))
d=p.h(0,"balance")
a0=D.c2(p.h(0,"closed"))+D.c2(p.h(0,"open"))
t=A.p(26)
q=A.B(A.a([C.aZo,B.b8,A.r(a9,C.h3y,B.f,a9,a9,new A.q(B.c.j(0.14),a9,a9,A.p(999),a9,a9,B.o),a9,a9,a9,a9,B.f0,a9,a9,a9)],s),B.m,a9,B.e,B.j,0,a9,a9)
j=A.c(d==null?"\u2014":D.ea(D.c2(d),!0,!1),a9,a9,a9,a9,a9,a9,C.fHN,a9,a9,a9)
i=D.ea(a0,!0,!0)
if(a0>0)h=C.cC
else h=a0<0?C.d1:B.af
h=A.c(i+" from trades of every system",a9,a9,a9,a9,a9,a9,A.n(a9,a9,h,a9,a9,a9,a9,a9,a9,a9,a9,12.5,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
r.push(A.r(a9,A.x(A.a([q,B.at,new A.dy(B.dt,B.a5,B.f,j,a9),h,B.bD,A.c("Alpaca account "+(p.h(0,"equity")==null?"\u2014":D.ea(D.c2(p.h(0,"equity")),!0,!1))+" (unchanged, no orders are sent)",a9,a9,a9,a9,a9,a9,O.Lq,a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p),B.f,a9,a9,new A.q(a9,a9,a9,t,a9,C.auI,B.o),a9,a9,a9,B.ed,B.f7,a9,a9,a9))
t=a8.w
if(t!=null)r.push(a8.Rp(b7,t,C.d1))
if(J.z(c0.h(0,b0),!0)){t=c0.h(0,"brakeReason")
r.push(a8.Rp(b7,"Paused by this system's brake. "+A.v(t==null?"":t)+y.g,C.d1))}r.push(a8.aA8(b7,c0))
if(u.h(0,b3)!=null){t=A.W(C.bTl,b6?C.bS:C.bT,a9,a9,a9,16)
q=A.v(u.h(0,b3))
r.push(new A.C(C.bJl,A.B(A.a([t,B.b9,A.E(A.c(q,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,B.P,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),1)],s),B.m,a9,B.e,B.j,0,a9,a9),a9))}r.push(a8.aAN(b7,u))
r.push(a8.c4n(b7,u))
a1=D.dB(u.h(0,"record"))
a2=D.dB(u.h(0,"todayStats"))
a3=a2.h(0,"winRatePct")
a4=D.c2(a2.h(0,"pnl"))
t=a3==null
if(t)a5=b6?C.cj:B.c
else a5=D.c2(a3)>=50?C.cC:C.d1
q=A.c("TODAY: WIN RATE AND P/L",a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,10.5,a9,a9,B.u,a9,a9,!0,a9,0.9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=t?"No closed trades today":B.h.a7(D.c2(a3),0)+"%"
j=A.a([A.c(j,a9,a9,a9,a9,a9,a9,A.n(a9,a9,a5,a9,a9,a9,a9,a9,a9,a9,a9,t?16:30,a9,a9,B.u,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),B.ar],s)
if(!t){t=D.ea(a4,!0,!0)
if(a4>0)i=C.cC
else if(a4<0)i=C.d1
else i=b6?C.cj:B.c
j.push(new A.C(R.OS,A.c(t,a9,a9,a9,a9,a9,a9,A.n(a9,a9,i,a9,a9,a9,a9,a9,a9,a9,a9,16,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),a9))}t=A.B(j,B.dz,a9,B.e,B.j,0,a9,a9)
j=a2.h(0,"wins")
j=A.v(j==null?0:j)
i=a2.h(0,"closed")
i=A.v(i==null?0:i)
t=A.E(A.x(A.a([q,B.at,t,A.c(j+" won out of "+i+" closed today",a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.B,a9,B.e,B.j,0,B.p),1)
q=A.c("All time",a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=D.ea(D.c2(a1.h(0,b4)),!0,!0)
if(D.c2(a1.h(0,b4))>0)i=C.cC
else if(D.c2(a1.h(0,b4))<0)i=C.d1
else i=b6?C.cj:B.c
i=A.c(j,a9,a9,a9,a9,a9,a9,A.n(a9,a9,i,a9,a9,a9,a9,a9,a9,a9,a9,18,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)
j=a1.h(0,"wins")
j=A.v(j==null?0:j)
h=a1.h(0,"losses")
h=A.v(h==null?0:h)
r.push(a8.wK(b7,A.B(A.a([t,A.x(A.a([q,i,A.c(j+" W / "+h+" L",a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11,a9,a9,a9,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s),B.dz,a9,B.e,B.j,0,B.p)],s),B.m,a9,B.e,B.j,0,a9,a9)))
if(a8.a.c==="options"&&u.h(0,b5)!=null)r.push(a8.Rp(b7,A.v(u.h(0,b5)),B.b2))
if(a8.a.c==="options")r.push(a8.cku(b7,u))
r.push(a8.cyV(b7,u))
t=c0.h(0,"lastNote")
a6=J.l(t==null?"":t)
t=c0.h(0,"lastNoteAt")
if(t==null)t=c0.h(0,"lastTickAt")
a7=A.bm(A.v(t==null?"":t))
if(J.z(c0.h(0,b1),!0))t=C.cC
else t=b6?C.bS:C.bT
t=A.W(P.Q3,t,a9,a9,a9,18)
q=J.z(c0.h(0,b1),!0)?"Checks every minute by itself":"Stopped: press Start to let it check every minute"
q=A.a([A.c(q,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.cj:B.c,a9,a9,a9,a9,a9,a9,a9,a9,13,a9,a9,B.F,a9,a9,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s)
if(a6.length!==0){j=a7==null?"":D.Lw(D.Sg(a7.ac()))+" ET \xb7 "
B.d.u(q,A.a([B.cT,A.c(j+a6,a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,12,a9,a9,a9,a9,1.3,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9)],s))}r.push(a8.wK(b7,A.B(A.a([t,B.aa,A.E(A.x(q,B.B,a9,B.e,B.j,0,B.p),1)],s),B.B,a9,B.e,B.j,0,a9,a9)))
r.push(a8.cGS(b7,u))
r.push(a8.bDB(b7))
r.push(a8.cvB(b7,u))
r.push(a8.wK(b7,A.B(A.a([C.c3S,B.aa,A.E(A.c("No order is ever sent to Alpaca. Orders are disabled.",a9,a9,a9,a9,a9,a9,A.n(a9,a9,b6?C.bS:C.bT,a9,a9,a9,a9,a9,a9,a9,a9,11.5,a9,a9,a9,a9,1.3,!0,a9,a9,a9,a9,a9,a9,a9,a9),a9,a9,a9),1)],s),B.m,a9,B.e,B.j,0,a9,a9)))
b6=r}b6=A.PJ(A.cj(b6,a9,a9,C.anG,a9,a9,B.ah,!1),a9,a8.gcef())}return A.cc(a9,b9,A.r(a9,A.bo(!0,A.x(A.a([new A.C(B.hi,v,a9),A.E(b6,1)],s),B.m,a9,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),B.f,a9,a9,new A.q(a9,a9,a9,a9,a9,new A.ab(B.aZ,B.b1,B.x,w,a9,a9),B.o),a9,a9,a9,a9,a9,a9,a9,a9),a9,!1,!1,a9,a9)},
aA8(d,e){var w,v,u,t=this,s=null,r=J.z(e.h(0,"enabled"),!0)&&!J.z(e.h(0,"brakePaused"),!0),q=r?C.d1:C.cC
q=A.br(q,s,s,s,s,s,s,s,new A.bc(A.p(999),B.a1),s,s,s)
w=t.r
if(!w)t.a.toString
v=w?s:new D.e2N(t,r)
if(w)w=B.rp
else w=A.W(r?B.v9:B.fO,s,s,s,s,s)
if(r)u="Stop "+(t.a.c==="options"?"Options":"Scalper")
else u="Start "+(t.a.c==="options"?"Options":"Scalper")
return new A.C(B.ed,new A.a6(1/0,52,A.dp(w,s,A.c(u,s,s,s,s,s,s,B.n9,s,s,s),v,q),s),s)},
aAN(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8="parts",a9="passes",b0=D.dB(b6.h(0,"pace")),b1=b0.h(0,"target"),b2=B.h.M(D.c2(b1==null?40:b1)),b3=B.h.M(D.c2(b0.h(0,"trades"))),b4=D.c2(b0.h(0,"thresholdPct"))
b1=b0.h(0,"entryFloor")
w=D.c2(b1==null?0.5:b1)
v=B.h.M(D.c2(b0.h(0,"minutesLeft")))
b1=x.g.a(b6.h(0,"ranking"))
if(b1==null)b1=B.bK
u=x.f
b1=J.cJ(b1,u)
t=x.P
b1=A.ct(b1,new D.e35(),b1.$ti.k("K.E"),t)
s=A.A(b1,A.a0(b1).k("K.E"))
r=b3>=b2?E.hM:C.cC
b1=D.dB(b6.h(0,"state")).h(0,"lastNote")
q=J.l(b1==null?"":b1)
b1=b0.h(0,"learned")
p=J.l(b1==null?"":b1)
b1=b0.h(0,"dayNote")
o=J.l(b1==null?"":b1)
b1=b5.a
n=A.c("TRADES TODAY",a7,a7,a7,a7,a7,a7,A.n(a7,a7,b1?C.bS:C.bT,a7,a7,a7,a7,a7,a7,a7,a7,10.5,a7,a7,B.u,a7,a7,!0,a7,0.9,a7,a7,a7,a7,a7,a7),a7,a7,a7)
m=J.z(b0.h(0,"inWindow"),!0)?""+B.n.aq(v,60)+"h "+B.n.F(v,60)+"m left":"window closed"
l=x.p
m=A.B(A.a([n,B.b8,a6.Ci(m,b1?C.bS:C.bT)],l),B.m,a7,B.e,B.j,0,a7,a7)
n=""+b3
k=""+b2
j=A.B(A.a([A.E(A.c("Trades today: "+n+" of "+k,a7,a7,a7,a7,a7,a7,A.n(a7,a7,b1?C.cj:B.c,a7,a7,a7,a7,a7,a7,a7,a7,22,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),1)],l),B.dz,a7,B.e,B.j,0,a7,a7)
i=b0.h(0,"waiting")
n=A.c(n+" of "+k+" \u2014 "+A.v(i==null?"waiting for a real setup":i)+" ("+k+" is a maximum, never a target)",a7,a7,a7,a7,a7,a7,A.n(a7,a7,r,a7,a7,a7,a7,a7,a7,a7,a7,12.5,a7,a7,B.F,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
k=A.ch(new D.e36(b5,b3,b2,r))
i=b1?C.qF:C.qG
h=A.p(12)
g=B.h.a7(w,2)
g=A.a([A.c("Entry floor today: +"+g+"%",a7,a7,a7,a7,a7,a7,A.n(a7,a7,b1?C.cj:B.c,a7,a7,a7,a7,a7,a7,a7,a7,13,a7,a7,B.F,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)],l)
if(b4>w+0.001)g.push(A.c("Needed for the next entry: +"+B.h.a7(b4,2)+"% (raised by a loss streak or a lesson)",a7,a7,a7,a7,a7,a7,C.aYf,a7,a7,a7))
g.push(B.bD)
g.push(A.c("An entry needs the 5-minute and 15-minute trends to agree, at least that move in the trade's direction in the last 30 minutes, the price past both averages, and no more than 1.5% in the last hour (no chasing). Falling behind never loosens a rule.",a7,a7,a7,a7,a7,a7,A.n(a7,a7,b1?C.bS:C.bT,a7,a7,a7,a7,a7,a7,a7,a7,11,a7,a7,a7,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7))
n=A.a([m,B.ak,j,B.bD,n,B.Q,k,B.Y,A.r(a7,A.x(g,B.B,a7,B.e,B.j,0,B.p),B.f,a7,a7,new A.q(i,a7,a7,h,a7,a7,B.o),a7,a7,a7,a7,B.bX,a7,a7,1/0)],l)
if(s.length!==0){m=A.a([B.Q,A.c("Top 3 ranked right now",a7,a7,a7,a7,a7,a7,A.n(a7,a7,b1?C.cj:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12.5,a7,a7,B.F,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),B.bD],l)
for(t=A.anV(s,0,t),k=J.aJ(t.a),t=t.b,j=new A.F3(k,t),i=x.N,h=x.z;j.A();){g=j.c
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
m.push(new A.C(B.qR,A.c(""+(g.a+1)+". "+d+" \xb7 score "+a0+" (strength and trend "+a1+", record "+a2+", setup size "+a3+") \xb7 "+a4,a7,a7,a7,a7,a7,a7,new A.I(!0,a5,a7,a7,a7,a7,11.5,e,a7,a7,a7,a7,1.3,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),a7))}B.d.u(n,m)}if(p.length!==0){u=A.cY(A.a([A.cY(a7,a7,a7,a7,a7,a7,a7,a7,a7,A.n(a7,a7,a6.a.c==="options"?B.ax:B.av,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),"What it learned: "),A.cY(a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,p)],x.R),a7,a7,a7,a7,a7,a7,a7,a7,a7,a7)
B.d.u(n,A.a([B.Q,A.KA(u,a7,a7,A.n(a7,a7,b1?C.cj:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,a7,a7,1.35,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7)],l))}if(o.length!==0)B.d.u(n,A.a([B.ak,A.c(o,a7,a7,a7,a7,a7,a7,A.n(a7,a7,E.hM,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,B.P,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)],l))
if(q.length!==0){u=A.cY(A.a([A.cY(a7,a7,a7,a7,a7,a7,a7,a7,a7,A.n(a7,a7,a6.a.c==="options"?B.ax:B.av,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,B.u,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),"Last decision: "),A.cY(a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,q)],x.R),a7,a7,a7,a7,a7,a7,a7,a7,a7,a7)
B.d.u(n,A.a([B.ak,A.KA(u,a7,a7,A.n(a7,a7,b1?C.cj:B.c,a7,a7,a7,a7,a7,a7,a7,a7,12,a7,a7,a7,a7,1.3,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7)],l))}return a6.wK(b5,A.x(n,B.B,a7,B.e,B.j,0,B.p))},
c4n(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="text",a4=D.dB(a6.h(0,"learning"))
if(a4.a===0)return B.bL
w=new D.e2R(a4)
v=w.$1("lessons")
u=w.$1("benched")
t=w.$1("lastLosses")
s=x.g.a(a4.h(0,"review"))
if(s==null)s=B.bK
s=J.b9(s,new D.e2O(),x.N)
r=A.A(s,s.$ti.k("ak.E"))
s=a4.h(0,"pauseUntil")
q=A.bm(A.v(s==null?"":s))
p=new D.e2P(a5)
o=new D.e2Q(a1,a5)
s=A.W(B.arZ,a1.a.c==="options"?B.ax:B.av,a2,a2,a2,18)
n=a5.a
m=A.c("LEARNING",a2,a2,a2,a2,a2,a2,A.n(a2,a2,n?C.cj:B.c,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.u,a2,a2,!0,a2,0.8,a2,a2,a2,a2,a2,a2),a2,a2,a2)
l=J.a2(v)
k=l.gI(v)===0?"NO LESSONS YET":""+l.gI(v)+" ACTIVE"
if(l.gI(v)===0)j=n?C.bS:C.bT
else j=a1.a.c==="options"?B.ax:B.av
i=x.p
j=A.a([A.B(A.a([s,B.b9,m,B.b8,a1.Ci(k,j)],i),B.m,a2,B.e,B.j,0,a2,a2)],i)
if(J.z(a4.h(0,"setupNeeded"),!0))j.push(new A.C(B.hg,A.c("The learning store is not set up yet: run the learning SQL in Supabase.",a2,a2,a2,a2,a2,a2,A.n(a2,a2,C.d1,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.P,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2))
j.push(p.$1("Lessons active today"))
if(l.gI(v)===0){s=a4.h(0,"empty")
s=A.v(s==null?"No lessons yet \u2014 still learning this market.":s)
j.push(A.c(s,a2,a2,a2,a2,a2,a2,A.n(a2,a2,n?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))}for(s=v.length,h=0;h<v.length;v.length===s||(0,A.H)(v),++h){g=v[h]
m=J.a2(g)
l=m.h(g,a3)
l=A.v(l==null?"":l)
j.push(o.$1(l+(m.h(g,"at")==null?"":" \xb7 "+D.hhg(D.hfl(m.h(g,"at"))))))}if(q!=null&&q.ca(new A.Y(Date.now(),0,!1)))j.push(o.$3$c$icon("Paused after 2 losses in a row until "+D.Lw(D.Sg(q.ac()))+" ET",E.hM,C.bUh))
if(J.z(a4.h(0,"stepUpNext"),!0))j.push(o.$3$c$icon("The next entry needs +0.8% or more in 30 minutes (after 2 losses in a row)",E.hM,B.tp))
j.push(p.$1("Benched markets"))
if(J.aa(u)===0)j.push(A.c("None benched today.",a2,a2,a2,a2,a2,a2,A.n(a2,a2,n?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
for(s=u.length,h=0;h<u.length;u.length===s||(0,A.H)(u),++h){f=u[h]
m=J.a2(f)
l=m.h(f,a3)
j.push(o.$3$c$icon(A.v(l==null?m.h(f,"symbol"):l),C.d1,B.uX))}j.push(p.$1("What the next entry needs"))
s=B.h.a7(D.c2(a4.h(0,"thresholdPct")),2)
m=a1.a.c==="options"?B.ax:B.av
m=a1.Ci("STRENGTH +"+s+"%",m)
s=B.h.M(D.c2(a4.h(0,"maxHold")))
l=a1.a.c==="options"?B.ax:B.av
l=a1.Ci("MAX HOLD "+s+" MIN",l)
s=B.h.a7(D.c2(a4.h(0,"chaseCapPct")),1)
k=a1.a.c==="options"?B.ax:B.av
k=a1.Ci("NO-CHASE "+s+"% IN 1 H",k)
s=B.h.M(D.c2(a4.h(0,"chopSkipAt")))
e=a1.a.c==="options"?B.ax:B.av
e=A.a([m,l,k,a1.Ci("CHOP SKIP "+s+"+",e)],i)
if(J.z(a4.h(0,"need60"),!0))e.push(a1.Ci("1-HOUR TREND MUST AGREE",E.hM))
j.push(A.bY(B.bE,e,B.bp,a2,6,6))
j.push(p.$1("Last 5 loss reasons"))
if(J.aa(t)===0)j.push(A.c("No graded losses yet.",a2,a2,a2,a2,a2,a2,A.n(a2,a2,n?C.bS:C.bT,a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,a2,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2))
for(s=t.length,h=0;h<t.length;t.length===s||(0,A.H)(t),++h){g=t[h]
m=J.a2(g)
l=A.v(m.h(g,"market"))
k=m.h(g,"pnl")
if(!(typeof k=="number")){k=A.cK(A.v(k==null?"":k))
if(k==null)k=0}k=D.ea(k,!0,!0)
e=D.hxO(A.v(m.h(g,"reason")))
m=m.h(g,a3)
m=A.v(m==null?"":m)
d=n?C.cj:B.c
j.push(o.$3$c$icon(l+" "+k+" \xb7 "+e+": "+m,d,B.cF))}if(r.length!==0){s=A.a([p.$1("What I learned yesterday")],i)
for(m=r.length,h=0;h<r.length;r.length===m||(0,A.H)(r),++h){a0=r[h]
s.push(o.$2$c(a0,n?C.bS:C.bT))}B.d.u(j,s)}return a1.wK(a5,A.x(j,B.B,a2,B.e,B.j,0,B.p))},
b_k(d){var w=x.g.a(d.h(0,"markets"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e3_(),w.$ti.k("K.E"),x.P)
w=A.A(w,A.a0(w).k("K.E"))
return w},
b82(d){if(d.length===0)return null
return B.d.dw(d,new D.e3c(this),new D.e3d(d))},
c6J(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b_k(e)
if(o.length===0)return B.bL
w=q.b82(o)
w.toString
v=new A.X(o,new D.e2X(),A.U(o).k("X<1>")).gI(0)
u=o.length
t=d.a
u=A.c("Its markets ("+u+")",p,p,p,p,p,p,A.n(p,p,t?C.cj:B.c,p,p,p,p,p,p,p,p,14,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=v===0
r=s?"NONE PASSING NOW":""+v+" PASSING NOW"
if(s)s=t?C.bS:C.bT
else s=C.cC
s=q.Ci(r,s)
r=x.p
return new A.C(B.d7,A.x(A.a([new A.C(C.aox,A.B(A.a([u,B.aa,s,B.b8,A.c("tap one",p,p,p,p,p,p,A.n(p,p,t?C.bS:C.bT,p,p,p,p,p,p,p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.m,p,B.e,B.j,0,p,p),p),new A.a6(p,96,A.i3(B.f,p,new D.e2Y(q,o,w,d),o.length,p,p,B.aK,new D.e2Z(),!1),p)],r),B.B,p,B.e,B.j,0,B.p),p)},
bJP(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f="symbol",e=h.b82(h.b_k(a0))
if(e==null)return B.bL
w=J.a2(e)
v=x.g
u=v.a(D.dB(w.h(e,"chart")).h(0,"points"))
if(u==null)u=B.bK
t=x.f
u=J.cJ(u,t)
s=x.P
u=A.ct(u,new D.e2L(),u.$ti.k("K.E"),s)
r=A.A(u,A.a0(u).k("K.E"))
q=D.dB(w.h(e,"analysis"))
p=D.c2(w.h(e,"changePct"))
u=D.bCx(A.v(w.h(e,f)),24)
o=A.v(w.h(e,f))
n=d.a
o=A.c(o,g,g,g,g,g,g,A.n(g,g,n?C.cj:B.c,g,g,g,g,g,g,g,g,15,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
m=w.h(e,"name")
m=A.v(m==null?"":m)
l=x.p
m=A.E(A.x(A.a([o,A.c(m,g,1,B.a2,g,g,g,A.n(g,g,n?C.bS:C.bT,g,g,g,g,g,g,g,g,11.5,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],l),B.B,g,B.e,B.j,0,B.p),1)
o=D.ea(D.c2(w.h(e,"price")),!0,!1)
o=A.c(o,g,g,g,g,g,g,A.n(g,g,n?C.cj:B.c,g,g,g,g,g,g,g,g,17,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
k=p>=0
j=k?"+":""
i=B.h.a7(p,2)
u=A.a([A.B(A.a([u,B.aa,m,A.x(A.a([o,A.c(j+i+"% today",g,g,g,g,g,g,A.n(g,g,k?C.cC:C.d1,g,g,g,g,g,g,g,g,11,g,g,B.F,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],l),B.dz,g,B.e,B.j,0,B.p)],l),B.m,g,B.e,B.j,0,g,g),B.Y],l)
o=r.length
if(o>1){o=B.d.fB(r,Math.max(0,o-36))
m=D.c2(w.h(e,"price"))
v=v.a(a0.h(0,"trades"))
v=J.cJ(v==null?B.bK:v,t)
s=A.ct(v,new D.e2M(),v.$ti.k("K.E"),s)
v=A.A(s,A.a0(s).k("K.E"))
w=A.v(w.h(e,f))
s=h.a.c==="options"?B.ax:B.av
u.push(new D.a_q(o,d,g,!0,m,D.hEh(v,w,s,t.b(D.dB(a0.h(0,"state")).h(0,"shadow"))?D.dB(D.dB(a0.h(0,"state")).h(0,"shadow")):g),g))}else u.push(A.c(y.b,g,g,g,g,g,g,A.n(g,g,n?C.bS:C.bT,g,g,g,g,g,g,g,g,12,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g))
if(q.h(0,"why")!=null){w=A.v(q.h(0,"why"))
B.d.u(u,A.a([B.ak,A.c("Analysis: "+w,g,g,g,g,g,g,A.n(g,g,n?C.bS:C.bT,g,g,g,g,g,g,g,g,11.5,g,g,g,g,1.3,!0,g,g,g,g,g,g,g,g),g,g,g)],l))}return h.wK(d,A.x(u,B.B,g,B.e,B.j,0,B.p))},
cyV(d,a0){var w,v,u,t,s,r=this,q=null,p="takeProfitUsd",o="stopLossUsd",n="maxHoldMin",m="exitCheckEveryMin",l=D.dB(a0.h(0,"settings")),k=D.dB(a0.h(0,"today")),j=new D.e3g(d),i=r.a.c==="options"?"+"+D.ea(D.c2(l.h(0,p)),!0,!1):"+"+B.h.a7(D.c2(l.h(0,"takeProfitPct")),0)+"% (+$"+B.h.a7(D.c2(l.h(0,p)),0)+")",h=r.a.c==="options"?"-"+D.ea(D.c2(l.h(0,o)),!0,!1):"-"+B.h.a7(D.c2(l.h(0,"stopLossPct")),0)+"% (-$"+B.h.a7(D.c2(l.h(0,o)),0)+")",g=A.W(B.n_,r.a.c==="options"?B.ax:B.av,q,q,q,18),f=d.a,e=x.p
g=A.B(A.a([g,B.b9,A.c("THE 30-MINUTE LAW",q,q,q,q,q,q,A.n(q,q,f?C.cj:B.c,q,q,q,q,q,q,q,q,12,q,q,B.u,q,q,!0,q,0.8,q,q,q,q,q,q),q,q,q)],e),B.m,q,B.e,B.j,0,q,q)
w=B.h.a7(D.c2(l.h(0,n)),0)
v=B.h.a7(D.c2(l.h(0,m)),0)
w=A.c("Every trade closes within 30 minutes at most, win, lose or flat. After the options no-follow-through lesson new trades get a shorter max hold: now "+w+" minutes. Exits are checked every "+v+" minute, and the hard close sells at the last check before the max hold.",q,q,q,q,q,q,A.n(q,q,f?C.bS:C.bT,q,q,q,q,q,q,q,q,11.5,q,q,q,q,1.35,!0,q,q,q,q,q,q,q,q),q,q,q)
v=j.$2("Max hold now",B.h.a7(D.c2(l.h(0,n)),0)+" min")
u=j.$2("Exit checks","every "+B.h.a7(D.c2(l.h(0,m)),0)+" min")
f=A.B(A.a([v,B.b9,u,B.b9,j.$2("Each trade",r.a.c==="options"?"1 call/put \u2264$"+B.h.a7(D.c2(l.h(0,"maxPremiumUsd")),0):"$"+B.h.a7(D.c2(l.h(0,"tradeUsd")),0))],e),B.m,q,B.e,B.j,0,q,q)
v=j.$3$c("Take profit",i,C.cC)
u=j.$3$c("Stop loss",h,C.d1)
t=k.h(0,"trades")
t=A.v(t==null?0:t)
s=l.h(0,"maxTrades")
return r.wK(d,A.x(A.a([g,B.at,w,B.Y,f,B.ak,A.B(A.a([v,B.b9,u,B.b9,j.$2("Trades today",t+" of "+A.v(s==null?"-":s))],e),B.m,q,B.e,B.j,0,q,q),B.ak,A.B(A.a([j.$2("Daily stop","-$"+B.h.a7(D.c2(l.h(0,"dailyStopUsd")),0)),B.b9,j.$2("Total brake","-$"+B.h.a7(D.c2(l.h(0,"totalBrakeUsd")),0)),B.b9,j.$2("Strength","+"+B.h.a7(D.c2(l.h(0,"strengthPct")),2)+"% in 30 min")],e),B.m,q,B.e,B.j,0,q,q)],e),B.B,q,B.e,B.j,0,B.p))},
cku(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=D.dB(e.h(0,"options"))
if(i.a===0)return B.bL
if(J.z(i.h(0,"weekend"),!0)){w=i.h(0,"message")
return k.Rp(d,J.l(w==null?"":w),B.b2)}if(!J.z(i.h(0,"enabled"),!0)){w=i.h(0,"message")
w=J.l(w==null?"Options are not enabled on the paper account yet":w)
return k.Rp(d,w,J.z(i.h(0,"enabled"),!1)?E.hM:B.b2)}v=D.dB(i.h(0,"preview"))
u=J.z(i.h(0,"fits"),!0)
w=i.h(0,"right")
t=A.v(w==null?"call":w)
w=i.h(0,"underlying")
s=A.v(w==null?"SPY":w)
w=x.g.a(i.h(0,"tried"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e32(),w.$ti.k("K.E"),x.P)
r=A.A(w,A.a0(w).k("K.E"))
w=s+" "
q=d.a
p=A.E(A.c(w+t.toUpperCase()+" IT WOULD CHOOSE NOW",j,j,B.a2,j,j,j,A.n(j,j,q?C.bS:C.bT,j,j,j,j,j,j,j,j,10.5,j,j,B.u,j,j,!0,j,0.8,j,j,j,j,j,j),j,j,j),1)
o=u?"FITS":"NONE FITS"
n=x.p
o=A.B(A.a([p,k.Ci(o,u?C.cC:C.d1)],n),B.m,j,B.e,B.j,0,j,j)
p=A.a([o,B.at,A.c("For the best-ranked market right now: a call when its trend is up, a put when it is down. Near the money (the strike closest to the price), at least 3 days to expiry, $150 or less, spread at most 10% of the premium.",j,j,j,j,j,j,A.n(j,j,q?C.bS:C.bT,j,j,j,j,j,j,j,j,11.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.Q],n)
if(u&&v.a!==0){o=D.ea(D.c2(v.h(0,"strike")),!0,!1)
m=D.aQ0(v.h(0,"expiry"))
w=A.c(w+o+" "+t+" \xb7 expires "+m,j,j,j,j,j,j,A.n(j,j,q?C.cj:B.c,j,j,j,j,j,j,j,j,16,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
o=D.ea(D.c2(v.h(0,"premium")),!0,!1)
m=D.ea(D.c2(v.h(0,"cost")),!0,!1)
l=D.ea(D.c2(i.h(0,"spot")),!0,!1)
o=A.c("Premium "+o+" a share x 100 = "+m+"  \xb7  "+s+" "+l,j,j,j,j,j,j,A.n(j,j,q?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)
m=i.h(0,"why")
B.d.u(p,A.a([w,B.bD,o,B.at,A.c("It fits: "+A.v(m==null?"":m)+". On a passing setup it would buy this one.",j,j,j,j,j,j,C.fNL,j,j,j)],n))}else{w=i.h(0,"why")
p.push(A.c(A.v(w==null?"":w)+". It keeps checking every minute; the budget is never raised.",j,j,j,j,j,j,C.fTB,j,j,j))}if(r.length!==0)B.d.u(p,A.a([B.Q,A.c("The $150 stepping, in order:",j,j,j,j,j,j,A.n(j,j,q?C.cj:B.c,j,j,j,j,j,j,j,j,12,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),B.at,new A.fq(new D.e33(k,r,d),j)],n))
return k.wK(d,A.x(p,B.B,j,B.e,B.j,0,B.p))},
cGS(d,e){var w,v,u=this,t=null,s=x.g.a(e.h(0,"trades"))
if(s==null)s=B.bK
s=J.cJ(s,x.f)
s=A.ct(s,new D.e3n(),s.$ti.k("K.E"),x.P)
w=A.A(s,A.a0(s).k("K.E"))
s=d.a
v=A.a([A.c("Trades",t,t,t,t,t,t,A.n(t,t,s?C.cj:B.c,t,t,t,t,t,t,t,t,16,t,t,B.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.ak],x.p)
if(w.length===0)v.push(A.c("No trades yet. This system is picky: it only takes strong setups.",t,t,t,t,t,t,A.n(t,t,s?C.bS:C.bT,t,t,t,t,t,t,t,t,12.5,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t))
s=J.aJ(u.y?w:A.cF(w,0,A.ds(4,"count",x.S),A.U(w).c))
while(s.A())v.push(u.cGR(d,s.gN(s)))
s=w.length
if(s>4)v.push(A.at(A.bM(!1,A.c(u.y?"Show less":"Show all ("+s+")",t,t,t,t,t,t,t,t,t,t),t,t,!0,t,t,t,new D.e3o(u),t,t),t,t,t))
return u.wK(d,A.x(v,B.B,t,B.e,B.j,0,B.p))},
cGR(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="entryPrice",f=J.a2(a3),e=J.z(f.h(a3,"decision"),"would buy"),d=D.dB(f.h(a3,"details")),a0=x.f.b(d.h(0,"option"))?D.dB(d.h(0,"option")):h,a1=D.c2(d.h(0,"pnl"))
if(e)w=B.ck
else w=a1>=0?C.cC:C.d1
v=a0!=null
if(v){u=A.v(f.h(a3,"asset"))
t=D.ea(D.c2(a0.h(0,"strike")),!0,!1)
s=a0.h(0,"right")
r=u+" "+t+" "+A.v(s==null?"call":s)}else r=A.v(f.h(a3,"asset"))
if(e)q=v?"expires "+D.aQ0(a0.h(0,"expiry"))+" \xb7 premium "+D.ea(D.c2(d.h(0,g)),!0,!1)+" x 100":"at "+D.ea(D.c2(d.h(0,g)),!0,!1)
else{v=D.ea(D.c2(d.h(0,g)),!0,!1)
u=D.ea(D.c2(d.h(0,"exitPrice")),!0,!1)
t=d.h(0,"heldMin")==null?"":B.h.a7(D.c2(d.h(0,"heldMin")),0)+" min \xb7 "
s=f.h(a3,"reason")
q=v+" to "+u+" \xb7 "+t+D.iir(J.l(s==null?"":s))}p=D.dB(d.h(0,"analysis"))
if(e){v=p.h(0,"why")
o=J.l(v==null?"":v)}else{v=d.h(0,"entryWhy")
o=J.l(v==null?"":v)}if(e)n=""
else{v=d.h(0,"result")
if(v==null)v=a1>0?"WIN":"LOSS"
n=J.l(v)}if(e)m=""
else{v=d.h(0,"lossText")
m=J.l(v==null?"":v)}v=o.length===0
u=v?h:new D.e3l(this,a2,r,e,p,m,n,o)
t=a2.a
s=t?C.op:C.ok
l=w.j(0.14)
k=A.p(12)
l=A.r(h,A.W(e?K.QG:I.Ia,w,h,h,h,18),B.f,h,h,new A.q(l,h,h,k,h,h,B.o),h,36,h,h,h,h,h,36)
k=e?"Bought":"Sold"
k=A.c(k+" "+r,h,h,h,h,h,h,A.n(h,h,t?C.cj:B.c,h,h,h,h,h,h,h,h,13.5,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
j=x.p
k=A.a([k,A.c(q,h,2,B.a2,h,h,h,A.n(h,h,t?C.bS:C.bT,h,h,h,h,h,h,h,h,11.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],j)
if(m.length!==0)k.push(A.c(m,h,3,B.a2,h,h,h,C.aYX,h,h,h))
if(!v){v=e?"Why this trade: "+o:n+" \xb7 it was bought because: "+o
if(e)i=this.a.c==="options"?B.ax:B.av
else i=n==="WIN"?C.cC:C.d1
k.push(A.c(v,h,2,B.a2,h,h,h,A.n(h,h,i,h,h,h,h,h,h,h,h,11,h,h,B.P,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h))}f=f.h(a3,"et_time")
f=J.l(f==null?"":f)
k.push(A.c(f,h,h,h,h,h,h,A.n(h,h,t?C.bS:C.bT,h,h,h,h,h,h,h,h,10.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))
f=A.E(A.x(k,B.B,h,B.e,B.j,0,B.p),1)
v=e?"-"+D.ea(D.c2(d.h(0,"amount")),!0,!1):"+"+D.ea(D.c2(d.h(0,"outValue")),!0,!1)
v=A.a([A.c(v,h,h,h,h,h,h,A.n(h,h,t?C.cj:B.c,h,h,h,h,h,h,h,h,13.5,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],j)
if(!e){k=D.ea(a1,!0,!0)
v.push(A.c(k,h,h,h,h,h,h,A.n(h,h,a1>=0?C.cC:C.d1,h,h,h,h,h,h,h,h,12,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))}if(e)v.push(A.c("put in",h,h,h,h,h,h,A.n(h,h,t?C.bS:C.bT,h,h,h,h,h,h,h,h,11,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))
return A.aM(!1,h,!0,A.r(h,A.B(A.a([l,B.ar,f,B.aa,A.x(v,B.dz,h,B.e,B.j,0,B.p)],j),B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(h,h,new A.bD(B.a1,B.a1,new A.ay(s,1,B.r,-1),B.a1),h,h,h,B.o),h,h,h,h,B.wN,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,u,h,h,h,h,h,h,h)},
cAV(d,e,f){var w,v,u=null,t=x.g.a(f.h(0,"ranked"))
if(t==null)t=B.bK
t=J.cJ(t,x.f)
t=A.ct(t,new D.e3i(),t.$ti.k("K.E"),x.P)
w=A.A(t,A.a0(t).k("K.E"))
v=D.dB(f.h(0,"record"))
t=this.c
t.toString
A.cp(u,u,!0,u,new D.e3j(d,e,f,new D.e3k(),v,w),t,u,!0,!0,x.H)},
bDB(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="asset",j=m.z,i=m.e
i=j?i:A.cF(i,0,A.ds(4,"count",x.S),A.U(i).c).d1(0)
j=d.a
w=A.c("Activity",l,l,l,l,l,l,A.n(l,l,j?C.cj:B.c,l,l,l,l,l,l,l,l,16,l,l,B.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
v=x.p
w=A.a([A.B(A.a([w,B.b8,A.c("newest first",l,l,l,l,l,l,A.n(l,l,j?C.bS:C.bT,l,l,l,l,l,l,l,l,11,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],v),B.m,l,B.e,B.j,0,l,l),B.ak],v)
if(m.e.length===0)w.push(A.c("Nothing yet. Buys, sells and passing setups that were skipped show up here.",l,l,l,l,l,l,A.n(l,l,j?C.bS:C.bT,l,l,l,l,l,l,l,l,12.5,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l))
for(u=i.length,t=0;t<i.length;i.length===u||(0,A.H)(i),++t){s=i[t]
r=A.W(B.oC,j?C.bS:C.bT,l,l,l,7)
q=J.a2(s)
if(J.z(q.h(s,"kind"),"lesson"))p="Lesson"+(q.h(s,k)==null?"":" \xb7 "+A.v(q.h(s,k)))
else{p=q.h(s,"decision")
p=A.v(p==null?"":p)
p+=q.h(s,k)==null?"":" \xb7 "+A.v(q.h(s,k))}if(J.z(q.h(s,"kind"),"lesson"))o=m.a.c==="options"?B.ax:B.av
else o=j?C.cj:B.c
p=A.c(p,l,l,l,l,l,l,new A.I(!0,o,l,l,l,l,12.5,B.F,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)
o=q.h(s,"reason")
o=J.l(o==null?"":o)
n=j?C.bS:C.bT
p=A.x(A.a([p,A.c(o,l,l,l,l,l,l,new A.I(!0,n,l,l,l,l,11.5,l,l,l,l,l,1.3,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],v),B.B,l,B.e,B.j,0,B.p)
q=q.h(s,"et_time")
q=D.hhg(J.l(q==null?"":q))
o=j?C.bS:C.bT
w.push(new A.C(B.jY,new A.c1(B.aK,B.e,B.j,B.B,l,B.p,l,0,A.a([new A.C(E.a1c,r,l),B.aa,new A.bz(1,B.b7,p,l),B.b9,A.c(q,l,l,l,l,l,l,new A.I(!0,o,l,l,l,l,10.5,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],v),l),l))}if(m.e.length>4)w.push(A.at(A.bM(!1,A.c(m.z?"Show less":"Show all",l,l,l,l,l,l,l,l,l,l),l,l,!0,l,l,l,new D.e2K(m),l,l),l,l,l))
return m.wK(d,A.x(w,B.B,l,B.e,B.j,0,B.p))},
cvB(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=x.g.a(e.h(0,"rules"))
if(l==null)l=B.bK
l=J.b9(l,new D.e39(),x.N)
w=A.A(l,l.$ti.k("ak.E"))
l=this.c
l.toString
l=A.Q(l).aGl(B.L)
v=d.a
u=A.c("The rules it follows",m,m,m,m,m,m,A.n(m,m,v?C.cj:B.c,m,m,m,m,m,m,m,m,15,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
t=x.p
s=A.a([],t)
for(r=w.length,q=0;q<w.length;w.length===r||(0,A.H)(w),++q){p=w[q]
o=this.a.c==="options"?B.ax:B.av
o=A.c("\u2022  ",m,m,m,m,m,m,new A.I(!0,o,m,m,m,m,m,B.u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m)
n=v?C.cj:B.c
s.push(new A.C(B.f6,new A.c1(B.aK,B.e,B.j,B.B,m,B.p,m,0,A.a([o,new A.bz(1,B.b7,A.c(p,m,m,m,m,m,m,new A.I(!0,n,m,m,m,m,12.5,m,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m)],t),m),m))}return this.wK(d,new A.nW(l,N.h9K(m,s,B.ae,m,m,m,!1,m,m,m,B.ae,u),m))},
b2u(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hY,t=A.p(20),s=e==null?w:e.j(0.5)
if(s==null)v=v?B.c:C.mS
else v=s
v=A.M(v,B.r,1)
s=A.a([new A.ad(0,B.I,d.gIo(),B.cH,14)],x.V)
return A.r(w,A.aI(!1,B.a4,!0,w,f,B.f,w,0,w,w,w,w,w,B.hC),B.f,w,w,new A.q(u,w,v,t,s,w,B.o),w,w,w,B.ed,B.bH,w,w,w)},
wK(d,e){return this.b2u(d,null,e)},
Rp(d,e,f){var w=null,v=f.j(0.12),u=A.p(16),t=A.M(f.j(0.45),B.r,1),s=A.W(B.Qr,f,w,w,w,20)
return A.r(w,A.B(A.a([s,B.ar,A.E(A.c(e,w,w,w,w,w,w,A.n(w,w,d.a?C.cj:B.c,w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.m,w,B.e,B.j,0,w,w),B.f,w,w,new A.q(v,w,t,u,w,w,B.o),w,w,w,B.ed,B.bg,w,w,w)},
Ci(d,e){var w=null,v=e.j(0.14),u=A.p(999)
return A.r(w,A.c(d,w,w,w,w,w,w,A.n(w,w,e,w,w,w,w,w,w,w,w,10,w,w,B.u,w,w,!0,w,0.5,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,B.f0,w,w,w)},
a0O(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hY,t=A.M(v?B.c:C.mS,B.r,1)
return A.aI(!1,B.a4,!0,w,A.aM(!1,w,!0,A.r(w,A.W(e,v?C.cj:B.c,w,w,w,18),B.f,w,w,new A.q(w,w,t,w,w,w,B.a7),w,40,w,w,w,w,w,40),B.cA,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cA,w,w,B.aj)}}
D.aAJ.prototype={
S(){return new D.be4()}}
D.be4.prototype={
a1(){this.a3()
this.d=A.dD(B.fM,new D.d8m(this))},
t(){var w=this.d
if(w!=null)w.a5(0)
this.a4()},
C(d){var w,v,u,t=null,s=this.a.c,r=s==null?t:s.by(new A.Y(Date.now(),0,!1))
if(r==null||r.a<0)w="0:00"
else{s=r.a
w=""+B.n.aq(s,6e7)+":"+B.a.b3(B.n.v(B.n.F(B.n.aq(s,1e6),60)),2,"0")}v=this.a.d
s=v.j(0.14)
u=A.p(999)
return A.r(t,A.c("closes in "+w+" at most",t,t,t,t,t,t,A.n(t,t,v,t,t,t,t,t,t,t,t,10,t,t,B.u,t,t,!0,t,0.5,t,t,t,t,t,t),t,t,t),B.f,t,t,new A.q(s,t,t,u,t,t,B.o),t,t,t,t,B.f0,t,t,t)}}
D.aJQ.prototype={
S(){return new D.buz()}}
D.buz.prototype={
a1(){this.a3()
this.d=A.dD(B.fM,new D.f8S(this))},
t(){var w=this.d
if(w!=null)w.a5(0)
this.a4()},
C(a1){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=new A.Y(Date.now(),0,!1).ac(),k=n.a.c.ac().bO(3e8),j=n.a,i=j.d.ac(),h=B.n.aq(i.by(j.c.ac()).a,6e7),g=j.e?C.cC:C.d1,f=l.ca(k),e=l.ca(i),d=A.alI(A.bK(l),A.bU(l),A.c6(l),A.d5(l),A.fI(l),0,0,0).bO(6e7).by(l),a0=B.n.aq(d.a,1e6)>=45
if(e){w="Being graded now: WIN if the price finished "+(n.a.e?"higher":"lower")+"."
v="SIGNAL CLOSED"}else if(f){v="TOO LATE TO ENTER"
w="The 5-minute entry window has passed. Wait for the next signal: entering an old signal is how money is lost."}else{if(a0)v=(n.a.e?"BUY":"SELL")+" NOW"
else v="Enter in "+D.f8P(d)
w="Entry window closes in "+D.f8P(k.by(l))+" \xb7 enter at the start of a minute."}j=new D.f8Q()
u=!f
t=!u||e?B.ao:g
s=A.p(14)
r=A.a([new A.ad(0,B.I,(!u||e?B.w:g).j(0.25),B.cZ,12)],x.V)
q=A.c(v,m,m,m,m,m,m,A.n(m,m,B.c,m,m,m,m,m,m,m,F.A6,a0&&u&&!e?26:22,m,m,B.u,m,m,!0,m,0.6,m,m,m,m,m,m),B.K,m,m)
p=A.c(w,m,m,m,m,m,m,C.fHf,B.K,m,m)
o=j.$2("Trade for",""+h+" min")
u=x.p
return A.r(m,A.x(A.a([q,B.bD,p,B.Q,A.B(A.a([o,B.b9,j.$2("Entry window",f?"closed":D.f8P(k.by(l))),B.b9,j.$2("Signal closes in",D.f8P(i.by(l)))],u),B.m,m,B.e,B.j,0,m,m)],u),B.m,m,B.e,B.j,0,B.p),B.f,m,m,new A.q(t,m,m,s,r,m,B.o),m,m,m,m,B.bg,m,m,1/0)}}
D.aC3.prototype={
S(){return new D.bgX()}}
D.bgX.prototype={
a1(){this.a3()
this.d=A.dD(B.fM,new D.dhg(this))},
t(){var w=this.d
if(w!=null)w.a5(0)
this.a4()},
C(d){var w=null,v=this.a.c*60,u=B.n.F(B.n.aq(new A.Y(Date.now(),0,!1).ac().a,1000),v),t=u<15,s=v-u,r=t?"ENTER NOW":"Enter in "+B.n.aq(s,60)+":"+B.a.b3(B.n.v(B.n.F(s,60)),2,"0"),q=t?B.c:B.c.j(0.18),p=A.p(999),o=t?B.hy:B.n_
o=A.W(o,t?B.w:B.c,w,w,w,20)
return A.db(w,A.B(A.a([o,B.b9,A.c(r,w,w,w,w,w,w,A.n(w,w,t?B.w:B.c,w,w,w,w,w,w,w,F.A6,22,w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.m,w,B.e,B.O,0,w,w),w,w,B.b4,new A.q(q,w,w,p,w,w,B.o),B.ig,w,w,w,w,B.Hp,w,w,w)}}
D.cH.prototype={}
D.uo.prototype={}
D.Xz.prototype={
S(){var w,v,u,t=null,s=x.N,r=x.z
r=A.J(["done",A.a([],x.s),"lessons",A.S(s,r)],s,r)
s=$.heI
w=$.aA()
v=A.lV(0,t,t)
u=A.a([],x.t)
return new D.aGI(r,new A.aw(new A.bh(s,B.b6,B.aN),w),v,u,new A.aw(B.az,w),B.cz,B.M,t,t)}}
D.a_w.prototype={}
D.aGI.prototype={
gLy(){var w,v=this,u=v.d
if(u===$){v.a.toString
w=A.acj(null,0,3,v)
v.d!==$&&A.bE()
v.d=w
u=w}return u},
gKk(){var w=x.g.a(this.x.h(0,"done"))
if(w==null)w=B.bK
return J.b9(w,new D.eAy(),x.N).fI(0)},
a1(){var w,v,u,t=this
t.a3()
w=t.e=t.a.c
v=w==null
t.y=!v
t.ay=D.eBg(v?null:J.t(w,"fx"))
w=t.a.c
u=D.eBg(w==null?null:J.t(w,"markets"))
if(u.length!==0)t.f=u
t.r=new A.Y(Date.now(),0,!1)
t.gLy().aV(0,new D.eBm(t))
$.aLm=$.aLm+1
t.at.aV(0,new D.eBn(t))
if($.DB.length!==0||$.agW)t.aCm()
if(!t.a.d){t.a0N()
t.Rq()
A.SU().bD(new D.eBo(t),x.H)
t.w=A.dD(B.h3,new D.eBp(t))}},
t(){var w,v=this,u=v.w
if(u!=null)u.a5(0)
u=v.as
if(u!=null)u.a5(0)
v.gLy().t()
u=v.cy
w=$.aA()
u.W$=w
u.V$=0
u=v.at
u.W$=w
u.V$=0
v.ax.t()
D.hyk()
v.bAe()},
a0N(){return this.c5o()},
c5o(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a0N=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g={}
g.a=null
t=4
w=7
return A.b(A.aB(),$async$a0N)
case 7:q=e
p=A.aZ(J.t(q.a,"ngmy_signal_grid_academy_v2"))
n=p!=null?g.a=A.a4(x.f.a(B.S.aN(0,p,null)),x.N,x.z):null
o=q.nS("ngmy_signal_grid_lessons_done")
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
return A.b(A.fB(A.J(["action","paLearnGet"],n,m),!1,!1,!1,!1,B.h3),$async$a0N)
case 8:k=e
if(r.c==null){w=1
break}j=k==null?null:J.t(k,"progress")
i=x.f
if(i.b(j)){k.toString
h=A.a4(i.a(J.t(k,"progress")),n,m)}else h=null
r.l(new D.eAT(g,r,k,h))
if(h==null&&g.a!=null)r.aCd()
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$a0N,v)},
aCd(){var w=this.as
if(w!=null)w.a5(0)
this.as=A.cG(S.Cy,new D.eB1(this))},
adX(d){return this.c4w(d)},
c4w(d){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$adX=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:r=B.d.cD(C.DT,new D.eAB(u))
u.l(new D.eAC(u,d))
u.aCd()
t=B.d.cD(C.DT,new D.eAD(u))
w=!r&&t&&u.c!=null?2:3
break
case 2:s=u.c
s.toString
w=4
return A.b(A.cp(null,null,!0,null,new D.eAE(u),s,null,!0,!0,x.H),$async$adX)
case 4:case 3:return A.h(null,v)}})
return A.i($async$adX,v)},
Rq(){var w=0,v=A.j(x.H),u,t=this,s,r
var $async$Rq=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.fB(A.J(["action","paSignals"],x.N,x.z),!1,!1,!1,!1,B.wK),$async$Rq)
case 3:r=e
if(t.c==null||r==null||!J.z(J.t(r,"ok"),!0)){w=1
break}s=J.a2(r)
t.l(new D.eB0(t,D.eBg(s.h(r,"fx")),D.eBg(s.h(r,"markets")),r))
case 1:return A.h(u,v)}})
return A.i($async$Rq,v)},
gat7(){var w=A.A(this.gyZ(),x.P)
B.d.u(w,this.ay)
return w},
gyZ(){var w=this.f
if(w==null){w=this.e
w=D.fvl(D.dB(D.dB(w==null?null:J.t(w,"state")).h(0,"snapshot")))}return w},
gcBV(){var w=this.gyZ(),v=A.U(w).k("X<1>"),u=A.A(new A.X(w,new D.eBe(),v),v.k("K.E"))
if(u.length===0)return this.gyZ().length===0?null:B.d.gH(this.gyZ())
B.d.b_(u,new D.eBf())
return B.d.gH(u)},
c52(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=" dollars. It sells at +50 or -50 dollars.",a1=e.e,a2=D.dB(a1==null?d:J.t(a1,"state"))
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
else if(w!=null){m=D.c2(J.t(B.d.dw(e.gyZ(),new D.eAH(w),new D.eAI()),"price"))
l=D.c2(w.h(0,"entryPrice"))
k=a1.b(w.h(0,"option"))?D.dB(w.h(0,"option")):d
a1=e.e
j=D.dB(D.dB(D.dB(a1==null?d:J.t(a1,"state")).h(0,"snapshot")).h(0,"held"))
i=j.h(0,"pnl")==null?d:D.c2(j.h(0,"pnl"))
h=i==null?"unknown":B.h.a7(i,2)
a1=v+((k!=null?"Open trade: 1 SPY call option, strike "+B.h.a7(D.c2(k.h(0,"strike")),0)+", expires "+A.v(k.h(0,"expiry"))+", premium paid "+B.h.a7(l,2)+" a share ("+B.h.a7(D.c2(k.h(0,"cost")),2)+" dollars). Win or loss now: "+h+a0:"Open trade: "+A.v(w.h(0,"symbol"))+", bought at "+B.h.a7(l,2)+", now "+B.h.a7(m,2)+". Win or loss now: "+h+a0)+"\n")}else a1=v+"No open trade.\n"
g=new D.eAJ()
a1+="Agent markets (5-minute candles; fast line = 9-candle average, slow = 21-candle average; strength 0 bearish to 100 bullish):\n"
for(v=e.gyZ(),s=v.length,f=0;f<v.length;v.length===s||(0,A.H)(v),++f)a1+=A.v(g.$1(v[f]))+"\n"
v=e.ay
s=v.length
if(s!==0){a1+="Forex pairs (real interbank prices, 1-minute candles, signals only; the agent does not trade them; OTC prices at brokers differ):\n"
for(f=0;f<v.length;v.length===s||(0,A.H)(v),++f)a1+=A.v(g.$1(v[f]))+"\n"}return a1.charCodeAt(0)==0?a1:a1},
Kj(d){return this.bFY(d)},
bFY(d){var w=0,v=A.j(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$Kj=A.e(function(e,f){if(e===1)return A.f(f,v)
for(;;)switch(w){case 0:j=B.a.i(d)
if(j.length===0||$.agW){w=1
break}t.at.bQ(0,B.cy)
t.l(new D.eAu(t,j))
t.aCm()
s=$.DB.length
if(s>1){s=B.d.dm($.DB,Math.max(0,s-9),s-1)
r=new A.O(s,new D.eAv(),A.U(s).k("O<1,m>")).aK(0,"\n")}else r=""
s=t.e
s=s==null?null:J.t(s,"rules")
x.g.a(s)
if(s==null)s=t.dx
q=x.N
p=J.b9(s,new D.eAw(),q).aK(0,"\n")
s=t.c52()
o=r.length===0?"":"\nCONVERSATION SO FAR:\n"+r+"\n"
n=$.fhu
w=t.a.d?3:5
break
case 3:m="Preview mode: the tutor answers here using the live readings."
w=4
break
case 5:w=6
return A.b(A.fB(A.J(["action","chat","prompt",'You are the NGMY Signal Grid trading tutor. You teach a complete beginner how trading works, using the live market data and the rules of the NGMY paper trading agent below.\nHow to answer:\n- Plain, friendly, simple English. Short sentences. No jargon without explaining it. Usually under 170 words.\n- When the question is about a market or "right now", use the LIVE DATA and quote the real numbers (price, trend, strength, RSI, last hour), then explain what they mean and what the agent\'s rules say.\n- Say clearly whether a market looks bullish, bearish or sideways and why, and what would need to happen for a buy or sell signal under the agent\'s rules.\n- This is practice. You may explain what the rules signal, but never promise profit, never say a price will surely go up or down, and never tell the student to trade real or borrowed money. Remind them briefly when it fits that signals can fail and the stop loss keeps losses small.\n- No markdown headings or tables. You may use short lines starting with "- ".\n\nAGENT RULES:\n'+p+"\n\n"+s+"\n"+o+"\nStudent: "+j+"\nTutor:"],q,x.z),!1,!1,!1,!1,B.nC),$async$Kj)
case 6:l=f
s=l==null
if(s)k=null
else{q=J.t(l,"text")
q=q==null?null:B.a.i(J.l(q))
k=q}if(k==null)k=""
if(k.length!==0){s=A.aF(k,"**","")
q=A.ag("^#+\\s*",!0,!1,!0,!1)
m=A.aF(s,q,"")}else{s=s?null:J.t(l,"error")
m=J.l(s==null?"The tutor could not answer just now. Please try again.":s)}case 4:if(n!==$.fhu){w=1
break}$.DB.push(new D.a_w(!1,m))
$.agW=!1
if(t.c==null){w=1
break}t.l(new D.eAx())
t.aCm()
case 1:return A.h(u,v)}})
return A.i($async$Kj,v)},
aCm(){$.aU.ry$.push(new D.eB2(this))},
aQu(d){this.gLy().Ct(2)
this.Kj(d)},
C(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.Q(a0).ax.a===B.da,f=new D.Rh(g),e=g?C.rL:C.rK,d=g?C.rL:C.rK
d=A.a([d,g?C.NQ:C.NI],x.O)
w=i.a0O(f,B.eS,new D.eBi(a0))
v=A.c("Trading Academy",h,h,h,h,h,h,A.n(h,h,g?C.cj:B.c,h,h,h,h,h,h,h,h,17,h,h,B.F,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
u=x.p
v=A.B(A.a([w,B.ar,A.E(A.x(A.a([v,A.c("Lessons, live signals and a tutor",h,h,h,h,h,h,A.n(h,h,g?C.bS:C.bT,h,h,h,h,h,h,h,h,11.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],u),B.B,h,B.e,B.j,0,B.p),1),A.r(h,C.frR,B.f,h,h,new A.q(C.cC.j(0.14),h,h,A.p(999),h,h,B.o),h,h,h,h,B.hh,h,h,h)],u),B.m,h,B.e,B.j,0,h,h)
w=g?C.NX:C.NM
t=A.p(999)
s=A.a([],u)
for(r=[C.fhn,C.ffC,C.fgk],q=r.length,p=0;p<q;++p){o={}
n=r[p]
o.a=null
o.a=n.a
m=i.gLy().d===o.a
if(m)l=g?C.mK:B.c
else l=B.L
k=new A.aL(999,999)
if(m)j=g?B.c:C.mK
else j=g?C.bS:C.bT
j=A.W(n.c,j,h,h,h,15)
if(m)m=g?B.c:C.mK
else m=g?C.bS:C.bT
s.push(new A.bz(1,B.b7,A.ax(h,A.db(h,new A.c1(B.aK,B.bb,B.j,B.m,h,B.p,h,0,A.a([j,B.eh,new A.cZ(1,B.cb,A.c(n.b,h,h,B.a2,h,h,h,new A.I(!0,m,h,h,h,h,12.5,B.F,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h),h)],u),h),h,h,B.b4,new A.q(l,h,h,new A.bb(k,k,k,k),h,h,B.o),B.a4,h,h,h,h,B.wN,h,h,h),B.y,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new D.eBj(o,i),h,h,h,h,h,h,!1,B.a3),h))}g=A.r(h,A.B(s,B.m,h,B.e,B.j,0,h,h),B.f,h,h,new A.q(w,h,h,t,h,h,B.o),h,h,h,h,B.eC,h,h,h)
w=i.gLy()
return A.cc(h,e,A.r(h,A.bo(!0,A.x(A.a([new A.C(C.bFa,v,h),new A.C(B.anH,g,h),A.E(A.b9G(A.a([i.c4A(f),i.cB0(f),i.bG3(f)],u),w,h),1)],u),B.m,h,B.e,B.j,0,B.p),!0,!1,B.ae,!0,!0),B.f,h,h,new A.q(h,h,h,h,h,new A.ab(B.aZ,B.b1,B.x,d,h,h),B.o),h,h,h,h,h,h,h,h),h,!1,!1,h,h)},
a0O(d,e,f){var w=null,v=d.a,u=v?B.c.j(0.92):C.hY,t=A.M(v?B.c:C.mS,B.r,1)
return A.aI(!1,B.a4,!0,w,A.aM(!1,w,!0,A.r(w,A.W(e,v?C.cj:B.c,w,w,w,18),B.f,w,w,new A.q(w,w,t,w,w,w,B.a7),w,40,w,w,w,w,w,40),B.cA,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.f,u,0,w,w,B.cA,w,w,B.aj)},
c4A(d){var w,v=null,u=new A.X(C.DT,new D.eAG(this),x.E).gI(0),t=A.p(24),s=x.p
s=A.a([A.r(v,A.x(A.a([C.hgw,B.at,C.fZ1,B.ay,A.bB(A.p(9),A.km(B.c.j(0.18),v,v,8,v,u/10,B.aeE),B.ap),B.ak,A.c(""+u+" of 10 lessons done",v,v,v,v,v,v,G.aXJ,v,v,v)],s),B.B,v,B.e,B.j,0,B.p),B.f,v,v,new A.q(v,v,v,t,v,C.cc5,B.o),v,v,v,v,B.f7,v,v,v),B.ay],s)
for(w=0;w<10;++w)s.push(this.c4y(d,w))
s.push(B.ak)
s.push(A.c("Practice only, no real money. Signals and lessons are for learning; markets can always surprise.",v,v,v,v,v,v,A.n(v,v,d.a?C.bS:C.bT,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),B.K,v,v))
return A.cj(s,v,v,B.a1C,v,v,B.ah,!1)},
c4y(d,e){var w,v,u,t=null,s=C.DT[e],r=this.gKk().q(0,s.a),q=d.a,p=q?B.c.j(0.92):C.hY,o=A.p(20),n=A.M(q?B.c:C.mS,B.r,1),m=A.a([new A.ad(0,B.I,d.gIo(),B.hT,14)],x.V),l=A.p(15)
l=A.r(t,A.W(s.e,B.c,t,t,t,t),B.f,t,t,new A.q(s.f,t,t,l,t,t,B.o),t,46,t,t,t,t,t,46)
w=A.c("Lesson "+(e+1)+" \xb7 "+s.d+" min",t,t,t,t,t,t,A.n(t,t,q?C.bS:C.bT,t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
v=A.c(s.b,t,t,t,t,t,t,A.n(t,t,q?C.cj:B.c,t,t,t,t,t,t,t,t,15,t,t,B.F,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
u=x.p
v=A.E(A.x(A.a([w,v,A.c(s.c,t,t,t,t,t,t,A.n(t,t,q?C.bS:C.bT,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.B,t,B.e,B.j,0,B.p),1)
w=r?B.e5:B.eT
if(r)q=C.cC
else q=q?C.bS:C.bT
return A.ax(t,A.r(t,A.B(A.a([l,B.bc,v,A.W(w,q,t,t,t,t)],u),B.m,t,B.e,B.j,0,t,t),B.f,t,t,new A.q(p,t,n,o,m,t,B.o),t,t,t,B.d7,B.bH,t,t,t),B.y,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new D.eAF(this,s),t,t,t,t,t,t,!1,B.a3)},
cjv(d){var w=this.c
w.toString
A.a8(w,!1).cf(A.ek(new D.eAZ(this,d),!1,null,x.H))},
c54(c1,c2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this,b7=null,b8="reading",b9="rsi",c0=b6.gcBV()
if(c0==null)return A.c("Live example appears once the markets have loaded.",b7,b7,b7,b7,b7,b7,A.n(b7,b7,c1.a?C.bS:C.bT,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,!0,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7)
w=J.a2(c0)
v=J.l(w.h(c0,"asset"))
u=D.bDV(c0)
t=D.dB(w.h(c0,b8))
s=D.c2(w.h(c0,"price"))
r=new D.eAK(u,c1,s)
q=new D.eAS(c1)
switch(c2){case"basics":p=u.length!==0?D.c2(J.t(B.d.gH(u),"c")):s
o=p===0?100:100*s/p
w=q.$1("Right now "+v+" is "+D.ea(s,!0,!1)+". About 4 hours ago it was "+D.ea(p,!0,!1)+".")
n=D.ea(o,!0,!1)
m=o>=100?"a win of":"a loss of"
return A.x(A.a([w,B.Q,q.$1("If you had put $100 into "+v+" then, it would be worth "+n+" now: "+m+" "+D.ea(Math.abs(o-100),!0,!1)+". That difference is your profit or loss.")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"candles":l=u.length!==0?B.d.gak(u):A.S(x.N,x.z)
w=J.a2(l)
n=D.c2(w.h(l,"c"))
m=D.c2(w.h(l,"o"))
k=r.$2$last$lines(24,!1)
j=D.ea(D.c2(w.h(l,"o")),!0,!1)
i=D.ea(D.c2(w.h(l,"c")),!0,!1)
n=n>=m?"GREEN: buyers won those 5 minutes":"YELLOW: sellers won those 5 minutes"
return A.x(A.a([k,B.Q,q.$1("The last finished "+v+" candle opened at "+j+" and closed at "+i+", so it is "+n+". Its high was "+D.ea(D.c2(w.h(l,"h")),!0,!1)+" and its low "+D.ea(D.c2(w.h(l,"l")),!0,!1)+".")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"trend":w=x.N
h=A.S(w,x.S)
for(n=b6.gyZ(),m=n.length,k=x.z,j=x.f,g=0;g<n.length;n.length===m||(0,A.H)(n),++g){i=J.t(n[g],b8)
i=(j.b(i)?A.a4(i,w,k):A.S(w,k)).h(0,"bias")
f=J.l(i==null?"unknown":i)
i=h.h(0,f)
h.n(0,f,(i==null?0:i)+1)}w=r.$0()
n=t.h(0,"bias")
n=J.l(n==null?"unknown":n)
m=h.h(0,"bullish")
if(m==null)m=0
k=h.h(0,"bearish")
if(k==null)k=0
j=h.h(0,"sideways")
if(j==null)j=0
return A.x(A.a([w,B.Q,q.$1(v+" is "+n.toUpperCase()+" right now. Across the markets:"+m+" bullish, "+k+" bearish, "+j+" sideways.")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"ma":e=D.c2(w.h(c0,"fast"))
d=D.c2(w.h(c0,"slow"))
w=r.$0()
n=D.ea(e,!0,!1)
m=D.ea(d,!0,!1)
k=e>=d
j=k?"ABOVE":"BELOW"
k=k?"UP":"DOWN"
return A.x(A.a([w,B.Q,q.$1("On "+v+" the pink fast line is at "+n+" and the purple slow line at "+m+". The fast line is "+j+" the slow line, so the short-term trend is "+k+".")],x.p),B.B,b7,B.e,B.j,0,B.p)
case"cross":w=b6.gyZ()
n=A.U(w)
m=n.k("cR<1,@>")
a0=A.A(new A.cR(new A.X(w,new D.eAL(),n.k("X<1>")),new D.eAM(),m),m.k("K.E"))
w=b6.gyZ()
n=A.U(w)
m=n.k("cR<1,@>")
a1=A.A(new A.cR(new A.X(w,new D.eAN(),n.k("X<1>")),new D.eAO(),m),m.k("K.E"))
w=r.$0()
if(a0.length!==0)n="Fresh BUY crosses right now: "+B.d.aK(a0,", ")+". On its next automatic check the agent would buy if it holds nothing and it is the market traded today."
else n="No fresh buy cross in any open market right now. "+(a1.length!==0?"Fresh sell crosses: "+B.d.aK(a1,", ")+". ":"")+"The agent simply waits; no signal means no trade."
return A.x(A.a([w,B.Q,q.$1(n)],x.p),B.B,b7,B.e,B.j,0,B.p)
case"rsi":w=b6.gyZ()
n=A.U(w).k("X<1>")
a2=A.A(new A.X(w,new D.eAP(),n),n.k("K.E"))
w=x.p
n=A.a([],w)
for(m=a2.length,k=c1.a,j=x.N,i=x.z,a3=x.f,a4=x.c,g=0;g<a2.length;a2.length===m||(0,A.H)(a2),++g){a5=a2[g]
a6=J.a2(a5)
a7=J.l(a6.h(a5,"asset"))
a8=k?C.cj:B.c
a7=A.c(a7,b7,b7,b7,b7,b7,b7,new A.I(!0,a8,b7,b7,b7,b7,12,B.F,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7)
a8=new A.aL(9,9)
a9=a6.h(a5,b8)
a9=(a3.b(a9)?A.a4(a9,j,i):A.S(j,i)).h(0,b9)
if(!(typeof a9=="number")){a9=A.cK(A.v(a9==null?"":a9))
if(a9==null)a9=0}b0=k?C.NX:C.NM
b1=a6.h(a5,b8)
b1=(a3.b(b1)?A.a4(b1,j,i):A.S(j,i)).h(0,b9)
if(!(typeof b1=="number")){b1=A.cK(A.v(b1==null?"":b1))
if(b1==null)b1=0}if(b1>=70)b1=C.d1
else{b1=a6.h(a5,b8)
b1=(a3.b(b1)?A.a4(b1,j,i):A.S(j,i)).h(0,b9)
if(!(typeof b1=="number")){b1=A.cK(A.v(b1==null?"":b1))
if(b1==null)b1=0}b1=b1<=30?B.cD:C.cC}b1=A.km(b0,b7,b7,8,b7,a9/100,new A.ln(b1,a4))
a6=a6.h(a5,b8)
a6=(a3.b(a6)?A.a4(a6,j,i):A.S(j,i)).h(0,b9)
if(!(typeof a6=="number")){a6=A.cK(A.v(a6==null?"":a6))
if(a6==null)a6=0}a6=B.h.a7(a6,0)
a9=k?C.cj:B.c
n.push(new A.C(B.cx,new A.c1(B.aK,B.e,B.j,B.m,b7,B.p,b7,0,A.a([new A.a6(70,b7,a7,b7),new A.bz(1,B.b7,new A.mW(new A.bb(a8,a8,a8,a8),B.ap,b1,b7),b7),B.aa,new A.a6(26,b7,A.c(a6,b7,b7,b7,b7,b7,b7,new A.I(!0,a9,b7,b7,b7,b7,12,B.F,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7,b7),b7,b7,b7),b7)],w),b7),b7))}n.push(q.$1("Red bars are above 70 (stretched), blue below 30 (oversold), green in between (healthy)."))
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
b3=J.z(D.dB(w==null?b7:J.t(w,"market")).h(0,"stockOpen"),!0)}b4=B.d.aS(b6.ay,new D.eAQ())
w=b3?"OPEN":"CLOSED"
n=b4?"OPEN":"CLOSED"
return q.$1("Right now the US stock market is "+w+", the forex market is "+n+", and crypto is open, as always.")
case"practice":w=b6.e
if(w==null){w=b6.gat7()
return q.$1("Right now "+new A.X(w,new D.eAR(),A.U(w).k("X<1>")).gI(0)+" of "+b6.gat7().length+" markets have signals that worked at least half the time lately. That is why a journal and many trades matter: some markets suit a method, others do not.")}b5=D.dB(J.t(w,"record"))
w=b5.h(0,"trades")
w=A.v(w==null?0:w)
n=b5.h(0,"wins")
n=A.v(n==null?0:n)
m=b5.h(0,"losses")
return q.$1("The agent journal so far: "+w+" finished trades, "+n+" wins and "+A.v(m==null?0:m)+" losses. Keep watching until there are at least 20 before judging it.")}return B.bL},
cB0(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=B.a.i(g.ch),d=g.gat7(),a0=A.U(d).k("X<1>"),a1=A.A(new A.X(d,new D.eB7(g,e.toLowerCase()),a0),a0.k("K.E"))
B.d.b_(a1,new D.eB8())
w=g.db
if(g.r==null)v=0
else{e=Date.now()
u=g.r
u.toString
v=B.n.aq(new A.Y(e,0,!1).by(u).a,1e6)}if(v<20)t="just now"
else t=v<60?""+v+" s ago":""+B.n.aq(v,60)+" min ago"
e=x.p
u=A.a([],e)
for(s=a2.a,r=0;r<4;++r){q=C.d4_[r]
if(g.cx===q)p=s?C.mK:B.c
else p=s?B.c.j(0.92):C.hY
o=new A.aL(999,999)
n=new A.ay(s?C.op:C.ok,1,B.r,-1)
m=q==="All"?"All "+d.length:q+" "+new A.X(d,new D.eB9(q),a0).gI(0)
if(g.cx===q)l=s?B.c:C.mK
else l=s?C.cj:B.c
B.d.u(u,A.a([A.ax(f,A.r(f,A.c(m,f,f,f,f,f,f,new A.I(!0,l,f,f,f,f,12,B.F,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.q(p,f,new A.bD(n,n,n,n),new A.bb(o,o,o,o),f,f,B.o),f,f,f,f,C.bFi,f,f,f),B.y,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new D.eBa(g,q),f,f,f,f,f,f,!1,B.a3),B.b9],e))}a0=A.E(A.cf(A.B(u,B.m,f,B.e,B.j,0,f,f),B.t,f,B.y,f,f,f,f,f,B.aK),1)
u=g.CW?B.cF:B.eH
u=A.a([A.B(A.a([a0,B.b9,g.a0O(a2,u,new D.eBb(g))],e),B.m,f,B.e,B.j,0,f,f)],e)
if(g.CW){a0=A.n(f,f,s?C.cj:B.c,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f)
p=A.n(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,13,f,f,f,f,f,!0,f,f,f,f,f,f,f,f)
o=A.W(B.eH,s?C.bS:C.bT,f,f,f,f)
m=s?B.c.j(0.92):C.hY
l=A.p(999)
k=s?C.op:C.ok
j=A.p(999)
i=s?C.op:C.ok
B.d.u(u,A.a([B.Y,A.aQ(f,B.M,!0,f,!0,B.t,f,A.aR(),g.cy,f,f,f,f,f,2,A.bC(f,new A.b7(4,l,new A.ay(k,1,B.r,-1)),f,B.fl,f,f,f,f,!0,new A.b7(4,j,new A.ay(i,1,B.r,-1)),f,f,f,f,f,m,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,p,"Search a market, for example EUR/USD, GBP or Bitcoin",f,f,f,f,f,f,f,f,f,!0,!0,!1,f,o,f,f,f,f,f,f,f,f,f,f,f,f),B.y,!0,f,!0,f,!1,f,B.am,f,f,f,f,f,f,f,f,f,1,f,f,!1,"\u2022",f,new D.eBc(g),f,f,f,!1,f,f,!1,f,!0,f,B.ag,f,f,f,f,f,f,f,f,f,f,f,a0,!0,B.a8,f,B.as,f,f,f,f)],e))}u.push(B.ad)
u.push(g.bEM(a2))
if(J.z(w.h(0,"paused"),!0)){a0=w.h(0,"pauseReason")
a0=A.v(a0==null?"Record too weak \u2014 signals paused until the pattern improves.":a0)
p=B.h.M(D.c2(w.h(0,"paperStreak")))
o=w.h(0,"liftStreak")
u.push(new A.C(B.kr,A.c(a0+" ("+p+" of "+B.h.M(D.c2(o==null?10:o))+" paper wins in a row to lift it)",f,f,f,f,f,f,C.fMU,B.K,f,f),f))}u.push(B.Q)
u.push(A.B(A.a([C.bZK,B.eh,new A.cZ(1,B.cb,A.c("Live confirmations \xb7 updated "+t+" \xb7 signals are only given at the 30-minute checks",f,f,f,f,f,f,A.n(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,11,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),B.K,f,f),f)],e),B.m,f,B.bb,B.j,0,f,f))
u.push(B.ad)
if(d.length===0)u.push(A.c("Loading the markets...",f,f,f,f,f,f,A.n(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
if(d.length!==0&&a1.length===0){e=g.ch
u.push(A.at(A.c('No market matches "'+e+'".',f,f,f,f,f,f,A.n(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),f,f,f))}for(e=a1.length,r=0;r<a1.length;a1.length===e||(0,A.H)(a1),++r){h=a1[r]
u.push(D.hDe(a2,h,!1,new D.eBd(g,h)))}u.push(g.cB_(a2))
u.push(A.c("Signals are opinions from price patterns, not guarantees. Even strong signals lose. Signals only: nothing is ever traded here.",f,f,f,f,f,f,A.n(f,f,s?C.bS:C.bT,f,f,f,f,f,f,f,f,11,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),B.K,f,f))
return A.PJ(A.cj(u,f,f,B.a1C,f,f,B.ah,!1),f,g.gcee())},
cB_(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="direction",d="graded",a0="exit_price",a1="move_pct",a2=x.g.a(this.db.h(0,"history"))
if(a2==null)a2=B.bK
a2=J.cJ(a2,x.f)
a2=A.ct(a2,new D.eB3(),a2.$ti.k("K.E"),x.P)
w=A.A(a2,A.a0(a2).k("K.E"))
a2=a3.a
v=a2?B.c.j(0.92):C.hY
u=A.p(20)
t=A.M(a2?B.c:C.mS,B.r,1)
s=A.c("Signal history",f,f,f,f,f,f,A.n(f,f,a2?C.cj:B.c,f,f,f,f,f,f,f,f,15,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
r=x.p
s=A.a([s,B.at,A.c("Every STRONG signal, graded at its 30-minute expiry: did the price finish its way? The record is the record.",f,f,f,f,f,f,A.n(f,f,a2?C.bS:C.bT,f,f,f,f,f,f,f,f,11.5,f,f,f,f,1.3,!0,f,f,f,f,f,f,f,f),f,f,f),B.Q],r)
if(w.length===0)s.push(A.c("No STRONG signals yet. Zero signals is a correct outcome when the confirmations do not all agree.",f,f,f,f,f,f,A.n(f,f,a2?C.bS:C.bT,f,f,f,f,f,f,f,f,12.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f))
for(q=w.length,p=0;p<w.length;w.length===q||(0,A.H)(w),++p){o=w[p]
n=a2?C.op:C.ok
m=J.a2(o)
l=(J.z(m.h(o,e),"BUY")?C.cC:C.d1).j(0.14)
k=new A.aL(8,8)
j=A.v(m.h(o,e))
i=J.z(m.h(o,e),"BUY")?C.cC:C.d1
l=A.r(B.A,A.c(j,f,f,f,f,f,f,new A.I(!0,i,f,f,f,f,11,B.u,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.q(l,f,f,new A.bb(k,k,k,k),f,f,B.o),f,f,f,f,B.wM,f,f,46)
k=A.v(m.h(o,"market"))
j=m.h(o,"price")
if(!(typeof j=="number")){j=A.cK(A.v(j==null?"":j))
if(j==null)j=0}i=m.h(o,"price")
if(!(typeof i=="number")){i=A.cK(A.v(i==null?"":i))
if(i==null)i=0}j=B.h.a7(j,i<10?4:2)
i=a2?C.cj:B.c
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
s.push(A.r(f,new A.c1(B.aK,B.e,B.j,B.m,f,B.p,f,0,A.a([l,B.ar,new A.bz(1,B.b7,k,f),A.r(f,A.c(j,f,f,f,f,f,f,new A.I(!0,m,f,f,f,f,10.5,B.u,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f),B.f,f,f,new A.q(i,f,f,new A.bb(h,h,h,h),f,f,B.o),f,f,f,f,B.f0,f,f,f)],r),f),B.f,f,f,new A.q(f,f,new A.bD(B.a1,B.a1,new A.ay(n,1,B.r,-1),B.a1),f,f,f,B.o),f,f,f,f,B.hw,f,f,f))}return A.r(f,A.x(s,B.B,f,B.e,B.j,0,B.p),B.f,f,f,new A.q(v,f,t,u,f,f,B.o),f,f,f,C.bDZ,B.bH,f,f,f)},
bEM(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=new A.X(C.DT,new D.eAq(h),x.E).gI(0),e=h.z||h.y
if(!e)w=new A.aX([B.iO,B.b2,"Signal alerts unlock when you finish all 10 lessons ("+f+" of 10 done). You will be told the market and STRONG BUY or SELL (only when all 5 confirmations agree), built for a 15\u201330 minute expiry.","Go to lessons"])
else w=!h.Q?C.fnn:C.fmz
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
k=A.a([k,B.ar,A.E(A.c(s,g,g,g,g,g,g,A.n(g,g,d.a?C.cj:B.c,g,g,g,g,g,g,g,g,12,g,g,g,g,1.35,!0,g,g,g,g,g,g,g,g),g,g,g),1)],j)
if(r!=null){i=A.br(t,g,g,g,g,g,B.ew,g,g,g,g,g)
B.d.u(k,A.a([B.aa,A.bS(A.c(r,g,g,g,g,g,g,B.rr,g,g,g),g,new D.eAr(h,e),i)],j))}return A.r(g,A.B(k,B.m,g,B.e,B.j,0,g,g),B.f,g,g,new A.q(v,g,l,m,g,g,B.o),g,g,g,B.ed,B.bg,g,g,g)},
bG3(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.p,h=A.a([],i)
if($.DB.length===0){w=d.a
v=w?B.c.j(0.92):C.hY
u=A.p(22)
t=A.M(w?B.c:C.mS,B.r,1)
s=A.r(j,C.c_B,B.f,j,j,E.afW,j,40,j,j,j,j,j,40)
s=A.B(A.a([s,B.ar,A.E(A.c("Your trading tutor",j,j,j,j,j,j,A.n(j,j,w?C.cj:B.c,j,j,j,j,j,j,j,j,16,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),1)],i),B.m,j,B.e,B.j,0,j,j)
v=A.r(j,A.x(A.a([s,B.Q,A.c("Ask anything about trading. The tutor sees the same live prices and readings as the agent, so it can explain what each market is doing right now.",j,j,j,j,j,j,A.n(j,j,w?C.bS:C.bT,j,j,j,j,j,j,j,j,12.5,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)],i),B.B,j,B.e,B.j,0,B.p),B.f,j,j,new A.q(v,j,t,u,j,j,B.o),j,j,j,j,B.bR,j,j,j)
u=A.a([],i)
for(r=0;r<6;++r){q=C.daj[r]
t=w?C.cj:B.c
t=A.c(q,j,j,j,j,j,j,new A.I(!0,t,j,j,j,j,12,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)
s=w?B.c.j(0.92):C.hY
p=w?C.op:C.ok
o=new A.aL(999,999)
u.push(A.mB(j,s,j,t,j,new D.eAs(k,q),j,new A.bc(new A.bb(o,o,o,o),B.a1),new A.ay(p,1,B.r,-1),j))}B.d.u(h,A.a([v,B.ad,A.bY(B.bE,u,B.bp,j,8,8)],i))}for(w=$.DB.length,v=d.a,r=0;r<$.DB.length;$.DB.length===w||(0,A.H)($.DB),++r){n=$.DB[r]
u=n.a
t=u?B.a9:B.a5
if(u)s=v?C.mK:B.c
else s=v?B.c.j(0.92):C.hY
p=u?18:4
o=u?4:18
if(u)m=j
else{l=new A.ay(v?B.c:C.mS,1,B.r,-1)
m=new A.bD(l,l,l,l)}if(u)u=v?B.c:C.mK
else u=v?C.cj:B.c
h.push(new A.bJ(t,j,j,A.r(j,A.yz(n.b,new A.I(!0,u,j,j,j,j,13.5,j,j,j,j,j,1.4,j,j,j,j,j,j,j,j,j,j,j,j,j),j),B.f,j,C.b8N,new A.q(s,j,m,new A.bb(B.hU,B.hU,new A.aL(p,p),new A.aL(o,o)),j,j,B.o),j,j,j,B.jZ,B.hj,j,j,j),j))}if($.agW){w=v?B.c.j(0.92):C.hY
u=A.p(18)
h.push(new A.bJ(B.a5,j,j,A.r(j,A.B(A.a([B.W2,B.aa,A.c("Reading the markets...",j,j,j,j,j,j,A.n(j,j,v?C.bS:C.bT,j,j,j,j,j,j,j,j,12.5,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],i),B.m,j,B.e,B.O,0,j,j),B.f,j,j,new A.q(w,j,j,u,j,j,B.o),j,j,j,B.hg,B.hj,j,j,j),j))}h=A.E(A.cj(h,k.ax,j,C.bGw,j,j,B.ah,!1),1)
w=A.n(j,j,v?C.cj:B.c,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j)
u=A.n(j,j,v?C.bS:C.bT,j,j,j,j,j,j,j,j,j,j,j,j,j,j,!0,j,j,j,j,j,j,j,j)
t=v?B.c.j(0.92):C.hY
s=A.p(999)
p=v?C.op:C.ok
o=A.p(999)
m=v?C.op:C.ok
w=A.E(A.aQ(j,B.M,!1,j,!0,B.t,j,A.aR(),k.at,j,j,j,j,j,2,A.bC(j,new A.b7(4,s,new A.ay(p,1,B.r,-1)),j,B.z4,j,j,j,j,!0,new A.b7(4,o,new A.ay(m,1,B.r,-1)),j,j,j,j,j,t,!0,j,j,j,j,j,j,j,j,j,j,j,j,j,u,"Ask about trading or a market...",j,j,j,j,j,j,j,j,j,!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),B.y,!0,j,!0,j,!1,j,B.am,j,j,j,j,j,j,j,j,j,4,1,j,!1,"\u2022",j,j,j,k.gced(),j,!1,j,j,!1,j,!0,j,B.ag,j,j,j,j,j,j,j,j,j,j,j,w,!0,B.a8,j,B.as,j,B.Wh,j,j),1)
u=v?C.mK:B.c
t=$.agW?j:new D.eAt(k)
return A.x(A.a([h,A.r(j,A.B(A.a([w,B.aa,A.aI(!1,B.a4,!0,j,A.aM(!1,j,!0,new A.a6(48,48,A.W(B.pJ,v?B.c:C.mK,j,j,j,j),j),B.cA,!0,j,j,j,j,j,j,j,j,j,j,j,t,j,j,j,j,j,j,j),B.f,u,0,j,j,B.cA,j,j,B.aj)],i),B.m,j,B.e,B.j,0,j,j),B.f,j,j,j,j,j,j,j,Z.Hd,j,j,j)],i),B.m,j,B.e,B.j,0,B.p)}}
D.a0B.prototype={
S(){var w=x.S
return new D.bk6(A.S(w,w))},
cWp(d){return this.e.$0()},
cYZ(d){return this.x.$1(d)},
rC(){return this.y.$0()},
cXE(d){return this.z.$1(d)},
gd3(d){return this.w}}
D.bk6.prototype={
a1(){var w,v,u,t,s,r,q,p,o,n=this
n.a3()
w=C.dJP.h(0,n.a.c.a)
n.d=w==null?n.a.c.x:w
v=n.a.w
u=new D.dsi()
t=new D.dsg()
w=u.$1(v.h(0,"slots"))
s=A.U(w).k("X<1>")
w=A.A(new A.X(w,new D.dse(n),s),s.k("K.E"))
n.e=w
w=w.length
s=n.d.length
if(w!==Math.min(10,s)){w=x.S
r=J.eI(s,w)
for(q=0;q<s;++q)r[q]=q
B.d.eG(r,B.d6)
n.e=A.cF(r,0,A.ds(Math.min(10,n.d.length),"count",w),A.U(r).c).d1(0)}w=u.$1(v.h(0,"right"))
n.f=A.jB(w,A.U(w).c)
n.r=t.$1(v.h(0,"tries"))
n.w=t.$1(v.h(0,"locks"))
n.x=u.$1(v.h(0,"used"))
for(w=n.e,s=w.length,p=0;p<w.length;w.length===s||(0,A.H)(w),++p){o=w[p]
if(!B.d.q(n.x,o))B.d.K(n.x,o)}n.bal(!1)
n.z=A.dD(B.fM,new D.dsf(n))},
t(){var w=this.z
if(w!=null)w.a5(0)
this.a4()},
b2w(){var w,v,u,t,s,r,q=this,p=q.a
p.toString
w=q.e
w===$&&A.d()
v=q.f
v===$&&A.d()
v=A.A(v,A.a0(v).k("ck.E"))
u=q.r
u===$&&A.d()
t=x.N
s=x.S
u=u.j5(u,new D.ds6(),t,s)
r=q.w
r===$&&A.d()
s=r.j5(r,new D.ds7(),t,s)
r=q.x
r===$&&A.d()
return p.cYZ(A.J(["slots",w,"right",v,"tries",u,"locks",s,"used",r],t,x.z))},
bal(d){var w,v,u,t,s,r,q,p,o,n=this,m=Date.now(),l=n.y,k=x.X,j=!1,i=0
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
q=A.A(new A.X(s,new D.ds8(n),w),w.k("K.E"))
if(q.length!==0)p=q
else{t=n.d.length
s=A.a(new Array(t),k)
for(r=0;r<t;++r)s[r]=r
w=A.U(s).k("X<1>")
p=A.A(new A.X(s,new D.ds9(n),w),w.k("K.E"))}w=p.length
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
j=!0}++i}if(j&&d)n.b2w()},
cDE(){return this.bal(!0)},
ckw(d){var w,v,u,t,s=this.d
s===$&&A.d()
w=s[d].b.length
s=J.eI(w,x.S)
for(v=0;v<w;++v)s[v]=v
u=this.x
u===$&&A.d()
t=new A.e6()
t.d_(d*7919+u.length)
B.d.eG(s,t)
return s},
cec(d,e){var w=this,v=w.f
v===$&&A.d()
if(!v.q(0,d)){v=w.w
v===$&&A.d()
v=v.am(0,d)}else v=!0
if(v)return
w.l(new D.ds4(w,e,d))
w.b2w()},
C(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.Q(d).ax.a===B.da,i=new D.Rh(j),h=l.a.c,g=l.e
g===$&&A.d()
w=l.f
w===$&&A.d()
v=new A.X(g,w.gjG(w),A.U(g).k("X<1>")).gI(0)
u=v===l.e.length
g=j?C.rL:C.rK
w=j?C.rL:C.rK
t=j?C.NQ:C.NI
s=x.O
t=A.a([w,t],s)
w=A.aK(k,k,k,k,A.W(B.eS,j?C.cj:B.c,k,k,k,18),k,k,k,new D.dsa(d),k,k,k,k,k,k)
r=l.a.d
q=x.p
r=A.B(A.a([w,B.b8,A.c("Lesson "+r+" of 10",k,k,k,k,k,k,A.n(k,k,j?C.bS:C.bT,k,k,k,k,k,k,k,k,12,k,k,B.P,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.m,k,B.e,B.j,0,k,k)
w=A.p(24)
p=h.f
o=A.ap(p,B.w,0.35)
o.toString
s=A.a([p,o],s)
o=B.c.j(0.2)
p=A.p(16)
s=A.a([r,A.r(k,A.B(A.a([A.r(k,A.W(h.e,B.c,k,k,k,28),B.f,k,k,new A.q(o,k,k,p,k,k,B.o),k,52,k,k,k,k,k,52),B.eO,A.E(A.x(A.a([A.c(h.b,k,k,k,k,k,k,B.fR,k,k,k),A.c(h.c+" \xb7 "+h.d+" min",k,k,k,k,k,k,B.qd,k,k,k)],q),B.B,k,B.e,B.j,0,B.p),1)],q),B.m,k,B.e,B.j,0,k,k),B.f,k,k,new A.q(k,k,k,w,k,new A.ab(B.a5,B.a9,B.x,s,k,k),B.o),k,k,k,k,B.f7,k,k,k),B.ay],q)
for(w=h.w,n=0;n<4;++n){r=w[n]
p=j?C.cj:B.c
p=A.c(r.a,k,k,k,k,k,k,new A.I(!0,p,k,k,k,k,16,B.F,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
o=j?C.cj:B.c
B.d.u(s,A.a([p,B.at,A.c(r.b,k,k,k,k,k,k,new A.I(!0,o,k,k,k,k,14,k,k,k,k,k,1.5,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),B.ay],q))}w=j?B.c.j(0.92):C.hY
r=A.p(22)
p=A.M(C.cC.j(0.45),B.r,1.5)
s.push(A.r(k,A.x(A.a([A.B(A.a([C.bWi,B.b9,A.c("See it live right now",k,k,k,k,k,k,A.n(k,k,j?C.cj:B.c,k,k,k,k,k,k,k,k,14,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.m,k,B.e,B.j,0,k,k),B.Y,l.a.cWp(0)],q),B.B,k,B.e,B.j,0,B.p),B.f,k,k,new A.q(w,k,p,r,k,k,B.o),k,k,k,k,B.bH,k,k,k))
s.push(B.bI)
w=A.c("Quiz",k,k,k,k,k,k,A.n(k,k,j?C.cj:B.c,k,k,k,k,k,k,k,k,16,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
r=""+v+" of "
p=l.e.length
if(u)o=C.cC
else o=j?C.bS:C.bT
s.push(A.B(A.a([w,B.b8,A.c(r+p+" right",k,k,k,k,k,k,A.n(k,k,o,k,k,k,k,k,k,k,k,12.5,k,k,B.F,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.m,k,B.e,B.j,0,k,k))
s.push(B.ak)
o=A.p(9)
w=l.e.length
w=w===0?0:v/w
s.push(A.bB(o,A.km(j?C.NX:C.NM,k,k,7,k,w,C.b5p),B.ap))
s.push(B.Q)
w=l.a.f?"Admin: you can retry any question.":"Get all 10 right to finish. A wrong answer gets one more try; wrong twice and that question locks for 5 minutes, then a new question takes its place."
s.push(A.c(w,k,k,k,k,k,k,A.n(k,k,j?C.bS:C.bT,k,k,k,k,k,k,k,k,11.8,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k))
s.push(B.Y)
for(m=0;w=l.e,m<w.length;++m)s.push(l.crC(i,m,w[m]))
s.push(B.Q)
w=j?C.cj:B.c
p=j?C.op:C.ok
p=A.E(A.eh(C.c1M,k,C.fXO,new D.dsb(l,h),A.dq(k,k,k,k,k,k,k,k,k,w,k,k,B.cB,k,new A.bc(A.p(999),B.a1),new A.ay(p,1.5,B.r,-1),k,k,k,k)),1)
w=!u
if(!w||l.a.r)j=C.cC
else j=j?C.bS:C.bT
j=A.br(j,k,k,k,k,k,B.cB,k,new A.bc(A.p(999),B.a1),k,k,k)
o=!w||l.a.r?new D.dsc(l,d):k
s.push(A.B(A.a([p,B.ar,A.E(A.dp(B.QY,k,A.c(!w||l.a.r?"Finish lesson":r+l.e.length+" right",k,k,k,k,k,k,B.cl,k,k,k),o,j),1)],q),B.m,k,B.e,B.j,0,k,k))
return A.cc(k,g,A.r(k,A.bo(!0,A.cj(s,k,k,C.bGC,k,k,B.ah,!1),!0,!1,B.ae,!0,!0),B.f,k,k,new A.q(k,k,k,k,k,new A.ab(B.aZ,B.b1,B.x,t,k,k),B.o),k,k,k,k,k,k,k,k),k,!1,!1,k,k)},
crC(a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a5.d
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
if(u!=null){a7=A.dE(0,0,0,Math.max(0,u-Date.now()),0,0).a
r=B.n.aq(a7,6e7)
q=B.a.b3(B.n.v(B.n.F(B.n.aq(a7,1e6),60)),2,"0")
a7=a8.a
p=a7?C.qF:C.qG
o=A.p(20)
n=A.M(C.d1.j(0.4),B.r,1)
m=A.c("Question "+(a9+1)+" is locked",a6,a6,a6,a6,a6,a6,A.n(a6,a6,a7?C.cj:B.c,a6,a6,a6,a6,a6,a6,a6,a6,14,a6,a6,B.F,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
l=x.p
return A.r(a6,A.B(A.a([C.c3J,B.ar,A.E(A.x(A.a([m,A.c("Wrong twice. Re-read the lesson; a new question appears in "+r+":"+q+".",a6,a6,a6,a6,a6,a6,A.n(a6,a6,a7?C.bS:C.bT,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,a6,a6,1.35,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],l),B.B,a6,B.e,B.j,0,B.p),1)],l),B.m,a6,B.e,B.j,0,a6,a6),B.f,a6,a6,new A.q(p,a6,n,o,a6,a6,B.o),a6,a6,a6,B.d7,B.bH,a6,a6,a6)}a7=a8.a
p=a7?B.c.j(0.92):C.hY
o=A.p(20)
if(v)n=C.cC.j(0.6)
else n=a7?B.c:C.mS
n=A.M(n,B.r,v?1.5:1)
m=x.p
l=A.a([A.c(""+(a9+1)+". "+w.a,a6,a6,a6,a6,a6,a6,A.n(a6,a6,a7?C.cj:B.c,a6,a6,a6,a6,a6,a6,a6,a6,14,a6,a6,B.F,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.Q],m)
for(k=a5.ckw(b0),j=k.length,i=!v,h=w.b,g=w.c,f=0;f<k.length;k.length===j||(0,A.H)(k),++f){e=k[f]
d=v?a6:new D.ds5(a5,b0,e)
if(v&&e===g)a0=C.cC.j(0.14)
else if(s===e)a0=C.d1.j(0.12)
else a0=a7?C.qF:C.qG
a1=new A.aL(14,14)
if(v&&e===g)a2=C.cC
else a2=s===e?C.d1:B.L
a3=new A.ay(a2,1,B.r,-1)
a2=h[e]
a4=a7?C.cj:B.c
a2=A.a([new A.bz(1,B.b7,A.c(a2,a6,a6,a6,a6,a6,a6,new A.I(!0,a4,a6,a6,a6,a6,13.5,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6)],m)
if(v&&e===g)a2.push(C.c_n)
if(i&&s===e)a2.push(C.c51)
l.push(A.ax(a6,A.r(a6,new A.c1(B.aK,B.e,B.j,B.m,a6,B.p,a6,0,a2,a6),B.f,a6,a6,new A.q(a0,a6,new A.bD(a3,a3,a3,a3),new A.bb(a1,a1,a1,a1),a6,a6,B.o),a6,a6,a6,B.f6,B.ek,a6,a6,a6),B.y,!1,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,B.a3))}if(v)l.push(A.c("Right! "+w.d,a6,a6,a6,a6,a6,a6,C.fS0,a6,a6,a6))
else if(t===1&&!a5.a.f)l.push(C.h_r)
else if(t>=1)l.push(C.fXY)
return A.r(a6,A.x(l,B.B,a6,B.e,B.j,0,B.p),B.f,a6,a6,new A.q(p,a6,n,o,a6,a6,B.o),a6,a6,a6,B.d7,B.bH,a6,a6,a6)}}
D.aOz.prototype={
t(){var w=this,v=w.ab$
if(v!=null)v.a9(0,w.gbE())
w.ab$=null
w.a4()},
aX(){this.ba()
this.b9()
this.bF()}}
var z=a.updateTypes(["P(uo)","az<~>()","~()","Xz(a_)","P(QM)","az<~>(m)","m(a_w)","a0B(a_)"])
D.eAn.prototype={
$1(d){var w=this.a
if(w.c!=null)w.za(!0)},
$S:29}
D.eAo.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.zl(v))w.za(!0)},
$S:12}
D.ezE.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
D.ezV.prototype={
$1(d){var w=this.a.as,v=w.f
if(v.length!==0){v=B.d.gcZ(v).Q
v.toString
w.il(B.h.D(Math.min(this.b*160-16,v),0,1/0))}},
$S:7}
D.ezG.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.ezU.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.ezX.prototype={
$0(){var w=this.a,v=w.f=!1,u=this.b,t=u==null
if(!t?J.z(J.t(u,"ok"),!0):v){w.d=u
w.ay=null}else{v=t?null:J.t(u,"error")
w.ay=J.l(v==null?"Could not reach the server. Pull down to try again.":v)
if(!J.z(t?null:J.t(u,"ownerOnly"),!0))v=J.z(t?null:J.t(u,"setupNeeded"),!0)
else v=!0
if(v)w.d=null}},
$S:0}
D.ezY.prototype={
$0(){var w=this.a,v=this.b
w.e=v
w.w=J.aa(v)>=30},
$S:0}
D.ezD.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.ezF.prototype={
$0(){var w,v,u=this,t=u.a
if(u.b){w=A.A(t.e,x.P)
v=u.c
B.d.u(w,v)}else{w=u.c
v=w}t.e=w
t.w=J.aa(v)>=30},
$S:0}
D.eA5.prototype={
$1(d){var w=null
return A.es(A.a([A.bM(!1,B.dF,w,w,!0,w,w,w,new D.eA3(d),w,w),A.bS(C.hiX,w,new D.eA4(d),w)],x.p),w,w,w,C.hjk,w,w,w,w,C.h0X,w)},
$S:18}
D.eA3.prototype={
$0(){A.a8(this.a,!1).P(!1)
return null},
$S:0}
D.eA4.prototype={
$0(){A.a8(this.a,!1).P(!0)
return null},
$S:0}
D.eA6.prototype={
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
D.eA7.prototype={
$0(){var w=this,v=w.a,u=v.r=!1,t=w.b
if(t){u=w.c
u.toString
u=J.t(u,"state")!=null}if(u)v.d=w.c
else if(!t)v.d=w.d},
$S:0}
D.ezN.prototype={
$1(d){var w=this.a,v=w.d
w.a.toString
return D.hc3(v,!1)},
$S:z+3}
D.eA_.prototype={
$0(){return this.a.r=!0},
$S:0}
D.eA0.prototype={
$0(){var w=this.a,v=w.r=!1,u=this.b
if(u!=null?J.z(J.t(u,"ok"),!0):v)w.d=u},
$S:0}
D.eA1.prototype={
$1(d){var w=this
return A.pA(new D.ezZ(w.a,w.b,w.c,w.d),!1,0.8,0.95,0.25,!1,null)},
$S:139}
D.ezZ.prototype={
$2(d,e){var w=this
return w.a.cwH(w.b,w.c,D.dB(J.t(w.d,"state")),e)},
$S:2046}
D.eA2.prototype={
$2(d,e){return B.h.aQ(D.eAa(d),D.eAa(e))},
$S:43}
D.eAm.prototype={
$0(){return this.a.za(!0)},
$S:1}
D.eAh.prototype={
$0(){var w=this.a.c
w.toString
return A.O9(w)},
$S:0}
D.eAi.prototype={
$0(){return this.a.za(!0)},
$S:0}
D.ezr.prototype={
$1(d){var w,v=J.a2(d)
if(!J.z(v.h(d,"today"),!0)){v=v.h(d,"asset")
w=this.a
v=J.z(v,w==null?null:w.h(0,"symbol"))}else v=!0
return v},
$S:4}
D.ezs.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.Q)},
$S:4}
D.ezt.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a)},
$S:4}
D.ezu.prototype={
$0(){var w=this
return B.d.dw(w.a,new D.ezp(w.b),new D.ezq(w.c,w.d))},
$S:148}
D.ezp.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a)},
$S:4}
D.ezq.prototype={
$0(){var w=this.a
return w.length===0?this.b:B.d.gH(w)},
$S:148}
D.ezv.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.ezw.prototype={
$0(){return this.a},
$S:148}
D.eAd.prototype={
$1(d){return A.v(d)},
$S:14}
D.eAe.prototype={
$1(d){return A.v(d)},
$S:14}
D.eAf.prototype={
$1(d){return B.a.q(d,"/")},
$S:3}
D.eAg.prototype={
$1(d){return!B.a.q(d,"/")},
$S:3}
D.eA9.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=v.a.cFQ(t,v.c,v.d)
t=t.a
w=A.fO(u,u,t?B.c.j(0.92):C.hY,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.n7,u,u,u,u,u,u)
return A.eW(u,B.L,A.aI(!1,B.a4,!0,u,A.x(A.a([s,B.Y,A.bM(!1,A.c("Got it",u,u,u,u,u,u,A.n(u,u,t?C.cj:B.c,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u,!0,u,u,u,new D.eA8(d),u,w)],x.p),B.m,u,B.e,B.O,0,B.p),B.f,B.L,0,u,u,u,u,u,B.aj),u,u,u,B.z7,u,B.dh,u,u,u)},
$S:46}
D.eA8.prototype={
$0(){return A.a8(this.a,!1).e9()},
$S:0}
D.eAc.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.c
s.toString
w=2
return A.b(A.a8(s,!1).cf(A.ek(new D.eAb(u.b),!1,null,x.H)),$async$$0)
case 2:if(t.c!=null)t.za(!1)
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eAb.prototype={
$1(d){return D.hsG(this.a)},
$S:662}
D.ezI.prototype={
$1(d){return J.z(J.t(d,"open"),!0)},
$S:4}
D.ezJ.prototype={
$0(){var w=this
return w.a.cAS(w.b,w.c,w.d)},
$S:0}
D.ezK.prototype={
$1(d){return J.z(J.t(d,"asset"),J.t(this.a,"asset"))},
$S:4}
D.ezM.prototype={
$2(d,e){return B.ar},
$S:38}
D.ezL.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.b[a0],l=J.a2(m),k=J.l(l.h(m,"asset")),j=k===J.t(o.c,"asset"),i=D.c2(l.h(m,"changePct")),h=i>=0,g=o.d,f=J.z(g==null?n:g.h(0,"symbol"),k),e=J.z(D.dB(l.h(m,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dB(l.h(m,"reading")).h(0,"dir"),"up")
g=o.a
w=o.e
v=w.a
u=v?B.c.j(0.92):C.hY
t=A.p(16)
if(j)s=D.fv0(k).c
else s=v?B.c:C.mS
s=A.M(s,B.r,j?2:1)
w=j?D.fv0(k).c.j(0.2):w.gIo()
w=A.a([new A.ad(0,B.I,w,B.cZ,j?12:8)],x.V)
r=D.bCx(k,16)
q=x.p
r=A.a([r,B.eh,A.E(A.c(k,n,1,B.a2,n,n,n,A.n(n,n,v?C.cj:B.c,n,n,n,n,n,n,n,n,11.5,n,n,B.F,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],q)
if(f)B.d.u(r,A.a([A.W(B.pP,C.ws,n,n,n,13),B.p1],q))
else if(e)B.d.u(r,A.a([A.W(B.hy,C.cC,n,n,n,14),B.p1],q))
r.push(g.cHc(m))
r=A.B(r,B.m,n,B.e,B.j,0,n,n)
l=D.ea(D.c2(l.h(m,"price")),!0,!1)
l=A.E(new A.dy(B.dt,B.a5,B.f,A.c(l,n,n,n,n,n,n,A.n(n,n,v?C.cj:B.c,n,n,n,n,n,n,n,n,14.5,n,n,B.F,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),1)
v=h?"+":""
p=B.h.a7(i,2)
return A.ax(n,A.db(n,A.x(A.a([r,A.B(A.a([l,B.dA,A.c(v+p+"%",n,n,n,n,n,n,A.n(n,n,h?C.cC:C.d1,n,n,n,n,n,n,n,n,10.5,n,n,B.F,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.dz,n,B.e,B.j,0,n,n)],q),B.B,n,B.iC,B.j,0,B.p),n,n,B.b4,new A.q(u,n,s,t,w,n,B.o),B.a4,n,n,n,n,B.ju,n,n,152),B.y,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new D.ezH(g,k),n,n,n,n,n,n,!1,B.a3)},
$S:81}
D.ezH.prototype={
$0(){return this.a.a23(this.b)},
$S:0}
D.ezz.prototype={
$0(){var w=this.a
return w.l(new D.ezy(w,this.b))},
$S:0}
D.ezy.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.ezA.prototype={
$0(){var w=this.a
return w.l(new D.ezx(w))},
$S:0}
D.ezx.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
D.ezB.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.ezn.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.ezo.prototype={
$0(){return A.S(x.N,x.z)},
$S:148}
D.ezP.prototype={
$1(d){return A.v(d)},
$S:14}
D.ezQ.prototype={
$1(d){return A.v(d)},
$S:14}
D.ezR.prototype={
$1(d){return A.v(d)},
$S:14}
D.ezO.prototype={
$1(d){var w,v,u,t,s=A.bm(A.v(d==null?"":d))
if(s==null)return"?"
w=s.c7()
v=B.n.F(A.d5(w),12)===0?12:B.n.F(A.d5(w),12)
u=B.a.b3(B.n.v(A.fI(w)),2,"0")
t=A.d5(w)<12?"AM":"PM"
return""+v+":"+u+" "+t},
$S:14}
D.ezS.prototype={
$2(d,e){var w,v=null,u=this.a.a?C.qF:C.qG
u=A.bT(3,A.r(v,v,B.f,v,v,new A.q(u,v,v,A.p(99),v,v,B.o),v,v,v,v,v,v,v,v),0,0,3)
w=B.h.D(this.b/this.c,0,1)
return new A.a6(v,14,new A.an(B.a0,v,B.ac,B.t,A.a([u,A.ao(3,A.r(v,v,B.f,v,v,new A.q(C.cC,v,v,A.p(99),v,v,B.o),v,v,v,v,v,v,v,v),v,v,0,v,3,e.b*w)],x.p),v),v)},
$S:118}
D.ezT.prototype={
$1(d){var w=J.a2(d),v=A.v(w.h(d,"symbol"))
return A.aF(v,"/USD","")+" until "+A.v(this.a.$1(w.h(d,"until")))},
$S:2047}
D.ezW.prototype={
$2(d,e){var w=null,v=e.b,u=A.ao(w,A.r(w,w,B.f,w,w,new A.q(w,w,w,A.p(99),w,C.c9m,B.o),w,8,w,w,w,w,w,w),w,w,0,0,9,w),t=this.a.a,s=A.ao(w,A.r(w,w,B.f,(t?C.cj:B.c).j(0.5),w,w,w,18,w,w,w,w,w,2),w,w,v/2-1,w,4,w),r=B.h.D(this.b*v-9,0,v-18)
return new A.a6(w,26,new A.an(B.a0,w,B.ac,B.f,A.a([u,s,A.ao(w,A.r(w,w,B.f,w,w,new A.q(B.c,w,A.M(t?C.cj:B.c,B.r,3),w,w,w,B.a7),w,18,w,w,w,w,w,18),w,w,r,w,4,w)],x.p),w),w)},
$S:118}
D.ezC.prototype={
$0(){return this.a.zx(!this.b)},
$S:0}
D.ezm.prototype={
$2(d,e){var w=null,v=this.a.a,u=v?C.qF:C.qG,t=A.p(12),s=A.c(d,w,1,B.a2,w,w,w,A.n(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.E(A.r(w,A.x(A.a([s,B.bD,new A.dy(B.dt,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.n(w,w,v?C.cj:B.c,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.ju,w,w,w),1)},
$S:110}
D.eAk.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.eAl.prototype={
$0(){var w=this.a
return w.l(new D.eAj(w))},
$S:0}
D.eAj.prototype={
$0(){var w=this.a
return w.y=!w.y},
$S:0}
D.ezl.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
w=t.x&&t.w?2:4
break
case 2:w=5
return A.b(t.a_0(!0),$async$$0)
case 5:w=3
break
case 4:t.l(new D.ezk(t))
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.ezk.prototype={
$0(){var w=this.a
return w.x=!w.x},
$S:0}
D.fDQ.prototype={
$1(d){return Math.abs(B.n.aq(d.a.by(this.a).a,1e6))<90&&d.d.B(0,this.b)},
$S:z+4}
D.cVm.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.cVv.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=this.a,r=s.a,q=r.c,p=r.d,o=r.e,n=r.f
r=r.r
w=s.d
v=d.L(x.D)
if(v==null)v=B.Cq
return A.ax(u,new A.a6(t,250,A.b4(u,u,u,new D.bds(v.w.d,s.a.w,q,p,o,n,r,w,u),B.aw),u),B.y,!1,u,u,u,u,u,new D.cVq(s),new D.cVr(s,t),new D.cVs(s,t),u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new D.cVt(s,t),new D.cVu(s),u,u,u,!1,B.a3)},
$S:35}
D.cVt.prototype={
$1(d){return this.a.aA9(d.b,this.b)},
$S:23}
D.cVr.prototype={
$1(d){return this.a.aA9(d.b,this.b)},
$S:50}
D.cVs.prototype={
$1(d){return this.a.aA9(d.b,this.b)},
$S:17}
D.cVq.prototype={
$1(d){var w=this.a
return w.l(new D.cVp(w))},
$S:37}
D.cVp.prototype={
$0(){return this.a.d=null},
$S:0}
D.cVu.prototype={
$1(d){return A.bP(B.fN,new D.cVo(this.a),x.b)},
$S:56}
D.cVo.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new D.cVn(w))},
$S:11}
D.cVn.prototype={
$0(){return this.a.d=null},
$S:0}
D.cVw.prototype={
$1(d){var w=this.a
return w*d+w/2},
$S:157}
D.cVy.prototype={
$1(d){var w=this.b,v=this.a,u=v.a
return w-(d-u)/(v.b-u)*w},
$S:5}
D.cVx.prototype={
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
n=A.L()
n.r=e.j(0.85).gp(0)
n.b=B.ab
n.c=2
n.d=B.bF
n.e=B.dL
o.e.ae(l,n)},
$S:2048}
D.fb1.prototype={
$1(d){return D.c2(J.t(d,"c"))},
$S:2049}
D.fpK.prototype={
$1(d){var w=null,v=C.a7W.h(0,d),u=v.a,t=v.b,s=this.a,r=s*0.78,q=A.M(B.c,B.r,1.2)
return A.r(B.A,A.c(u,w,w,w,w,w,w,A.n(w,w,B.c,w,w,w,w,w,w,w,w,s*(u.length>1?0.26:0.36),w,w,B.u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.f,w,w,new A.q(t,w,q,w,w,w,B.a7),w,r,w,w,w,w,w,r)},
$S:117}
D.fvm.prototype={
$1(d){var w=x.N,v=x.z,u=A.a4(d,w,v)
v=A.dC(u,w,v)
v.n(0,"asset",u.h(0,"symbol"))
return v},
$S:21}
D.fzC.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.fwp.prototype={
$1(d){return","},
$S:61}
D.fDK.prototype={
$3(d,e,f){var w=A.alI(d,e,1,0,0,0,0,0)
while(A.vt(w)!==7)w=w.bO(864e8)
return w.bO(A.dE(7*(f-1),0,0,0,0,0).a)},
$S:2050}
D.e3r.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.zl(v))w.BO()},
$S:12}
D.e2U.prototype={
$0(){var w=this.a,v=this.b
w.d=A.a4(D.dB(v.h(0,"s")),x.N,x.z)
v=x.g.a(v.h(0,"log"))
if(v==null)v=B.bK
v=J.cJ(v,x.f)
v=A.ct(v,new D.e2T(),v.$ti.k("K.E"),x.P)
v=A.A(v,A.a0(v).k("K.E"))
w.e=v
w.f=!1},
$S:0}
D.e2T.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e38.prototype={
$0(){var w,v,u=this.a
u.f=!1
w=this.b
v=w==null
if(!v&&J.z(J.t(w,"ok"),!0)){u.d=A.a4(w,x.N,x.z)
u.w=null}else{w=v?null:J.t(w,"error")
u.w=J.l(w==null?"Could not load this system right now.":w)}w=this.c
if(w!=null&&J.z(J.t(w,"ok"),!0)){w=x.g.a(J.t(w,"rows"))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e37(),w.$ti.k("K.E"),x.P)
w=A.A(w,A.a0(w).k("K.E"))
u.e=w}},
$S:0}
D.e37.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3e.prototype={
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
D.e3f.prototype={
$0(){var w=this.a,v=w.r=!1,u=this.b,t=u==null
if(!t?J.z(J.t(u,"ok"),!0):v)w.d=A.a4(u,x.N,x.z)
else{w.d=this.c
v=t?null:J.t(u,"error")
w.w=J.l(v==null?"Could not change it right now.":v)}},
$S:0}
D.e3p.prototype={
$0(){return A.O9(this.a)},
$S:0}
D.e3q.prototype={
$0(){this.a.BO()
return null},
$S:0}
D.e2N.prototype={
$0(){return this.a.zx(!this.b)},
$S:0}
D.e35.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e36.prototype={
$2(d,e){var w,v=this,u=null,t=v.a.a?C.qF:C.qG
t=A.bT(3,A.r(u,u,B.f,u,u,new A.q(t,u,u,A.p(99),u,u,B.o),u,u,u,u,u,u,u,u),0,0,3)
w=B.h.D(v.b/v.c,0,1)
return new A.a6(u,14,new A.an(B.a0,u,B.ac,B.t,A.a([t,A.ao(3,A.r(u,u,B.f,u,u,new A.q(v.d,u,u,A.p(99),u,u,B.o),u,u,u,u,u,u,u,u),u,u,0,u,3,e.b*w)],x.p),u),u)},
$S:118}
D.e2R.prototype={
$1(d){var w=x.g.a(this.a.h(0,d))
if(w==null)w=B.bK
w=J.cJ(w,x.f)
w=A.ct(w,new D.e2S(),w.$ti.k("K.E"),x.P)
w=A.A(w,A.a0(w).k("K.E"))
return w},
$S:2051}
D.e2S.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e2O.prototype={
$1(d){return A.v(d)},
$S:14}
D.e2P.prototype={
$1(d){var w=null
return new A.C(C.bDH,A.c(d,w,w,w,w,w,w,A.n(w,w,this.a.a?C.cj:B.c,w,w,w,w,w,w,w,w,12.5,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$S:117}
D.e2Q.prototype={
$3$c$icon(d,e,f){var w,v=null,u=f.B(0,B.oC)?6:13,t=e==null
if(t)w=this.a.a.c==="options"?B.ax:B.av
else w=e
u=A.W(f,w,v,v,v,u)
if(t)t=this.b.a?C.cj:B.c
else t=e
return new A.C(B.kr,A.B(A.a([new A.C(B.kR,u,v),H.vO,A.E(A.c(d,v,v,v,v,v,v,A.n(v,v,t,v,v,v,v,v,v,v,v,12,v,v,v,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),1)],x.p),B.B,v,B.e,B.j,0,v,v),v)},
$1(d){return this.$3$c$icon(d,null,B.oC)},
$2$icon(d,e){return this.$3$c$icon(d,null,e)},
$2$c(d,e){return this.$3$c$icon(d,e,B.oC)},
$S:2052}
D.e3_.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3c.prototype={
$1(d){return J.z(J.t(d,"symbol"),this.a.as)},
$S:4}
D.e3d.prototype={
$0(){var w=this.a
return B.d.dw(w,new D.e3a(),new D.e3b(w))},
$S:148}
D.e3a.prototype={
$1(d){return J.z(J.t(d,"tag"),"TRADED NOW")},
$S:4}
D.e3b.prototype={
$0(){return B.d.gH(this.a)},
$S:148}
D.e2X.prototype={
$1(d){return J.z(D.dB(J.t(d,"analysis")).h(0,"passes"),!0)},
$S:4}
D.e2Z.prototype={
$2(d,e){return B.ar},
$S:38}
D.e2Y.prototype={
$2(b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="benched",d=g.b[b2],a0=J.a2(d),a1=A.v(a0.h(d,"symbol")),a2=a1===J.t(g.c,"symbol"),a3=D.c2(a0.h(d,"changePct")),a4=D.dB(a0.h(d,"record")),a5=D.dB(a0.h(d,"analysis")),a6=a0.h(d,"tag"),a7=A.v(a6==null?"":a6),a8=D.dB(a0.h(d,"today")),a9=B.h.M(D.c2(a8.h(0,"wins"))),b0=B.h.M(D.c2(a8.h(0,"losses")))
if(a7==="TRADED NOW")w=C.f7v
else if(a0.h(d,e)!=null)w=C.fam
else{if(J.z(a5.h(0,"passes"),!0))a6=C.fa5
else if(J.z(a5.h(0,"falling"),!0))a6=C.fae
else{a6=g.d.a?C.bS:C.bT
a6=new A.y(a6,a7==="closed"?"CLOSED":"WATCHING")}w=a6}v=w.a
u=f
t=w.b
u=t
s=v
a6=g.a
r=g.d
q=r.a
p=q?B.c.j(0.92):C.hY
o=A.p(16)
if(a2)n=a6.a.c==="options"?B.ax:B.av
else n=q?B.c:C.mS
n=A.M(n,B.r,a2?2:1)
if(a2)r=(a6.a.c==="options"?B.ax:B.av).j(0.18)
else r=r.gIo()
r=A.a([new A.ad(0,B.I,r,B.cZ,a2?12:8)],x.V)
m=D.bCx(a1,16)
l=x.p
m=A.B(A.a([m,B.eh,A.E(A.c(a1,f,1,B.a2,f,f,f,A.n(f,f,q?C.cj:B.c,f,f,f,f,f,f,f,f,11.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),1),A.c(u,f,f,f,f,f,f,A.n(f,f,s,f,f,f,f,f,f,f,f,8.5,f,f,B.u,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.m,f,B.e,B.j,0,f,f)
k=D.ea(D.c2(a0.h(d,"price")),!0,!1)
k=A.E(new A.dy(B.dt,B.a5,B.f,A.c(k,f,f,f,f,f,f,A.n(f,f,q?C.cj:B.c,f,f,f,f,f,f,f,f,14.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),f),1)
j=a3>=0
i=j?"+":""
h=B.h.a7(a3,2)
k=A.B(A.a([k,B.dA,A.c(i+h+"%",f,f,f,f,f,f,A.n(f,f,j?C.cC:C.d1,f,f,f,f,f,f,f,f,10.5,f,f,B.F,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.dz,f,B.e,B.j,0,f,f)
j=D.c2(a4.h(0,"n"))===0?"":" \xb7 last "+B.h.M(D.c2(a4.h(0,"n")))+": "+B.h.M(D.c2(a4.h(0,"wins")))+"W/"+B.h.M(D.c2(a4.h(0,"losses")))+"L"
if(a9+b0>0)i=q?C.cj:B.c
else i=q?C.bS:C.bT
i=A.c("today "+a9+"W/"+b0+"L"+j,f,1,B.a2,f,f,f,A.n(f,f,i,f,f,f,f,f,f,f,f,9.5,f,f,B.P,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)
if(a0.h(d,e)!=null)j="benched for today"
else if(D.c2(a4.h(0,"n"))===0)j="no trades here yet"
else{j=D.ea(D.c2(a4.h(0,"pnl")),!0,!0)
j+=a4.h(0,"topLoss")!=null?" \xb7 most losses: "+D.hxO(A.v(a4.h(0,"topLoss"))):""}if(a0.h(d,e)!=null)a0=C.d1
else a0=q?C.bS:C.bT
return A.ax(f,A.db(f,A.x(A.a([m,k,i,A.c(j,f,1,B.a2,f,f,f,A.n(f,f,a0,f,f,f,f,f,f,f,f,9.5,f,f,B.P,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],l),B.B,f,B.iC,B.j,0,B.p),f,f,B.b4,new A.q(p,f,n,o,r,f,B.o),B.eR,f,f,f,f,B.ju,f,f,152),B.y,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new D.e2W(a6,a1),f,f,f,f,f,f,!1,B.a3)},
$S:81}
D.e2W.prototype={
$0(){var w=this.a
return w.l(new D.e2V(w,this.b))},
$S:0}
D.e2V.prototype={
$0(){return this.a.as=this.b},
$S:0}
D.e2L.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e2M.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3g.prototype={
$3$c(d,e,f){var w=null,v=this.a.a,u=v?C.qF:C.qG,t=A.p(12),s=A.c(d,w,1,B.a2,w,w,w,A.n(w,w,v?C.bS:C.bT,w,w,w,w,w,w,w,w,10.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
if(f==null)v=v?C.cj:B.c
else v=f
return A.E(A.r(w,A.x(A.a([s,B.bD,new A.dy(B.dt,B.a5,B.f,A.c(e,w,w,w,w,w,w,A.n(w,w,v,w,w,w,w,w,w,w,w,13.5,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(u,w,w,t,w,w,B.o),w,w,w,w,B.ju,w,w,w),1)},
$2(d,e){return this.$3$c(d,e,null)},
$S:2053}
D.e32.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e33.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=this.b,o=x.S,n=A.U(p),m=q.Q?A.cF(p,0,A.ds(18,"count",o),n.c).d1(0):A.cF(p,0,A.ds(4,"count",o),n.c).d1(0),l=new D.e34(this.c)
o=x.p
n=A.a([],o)
for(w=x.N,v=x.z,u=0;u<m.length;u+=2){t=A.a4(m[u],w,v)
t=l.$1(t)
s=u+1
if(s<m.length){s=A.a4(m[s],w,v)
s=l.$1(s)}else s=B.vQ
n.push(new A.C(B.f6,new A.c1(B.aK,B.e,B.j,B.m,r,B.p,r,0,A.a([new A.bz(1,B.b7,t,r),B.b9,new A.bz(1,B.b7,s,r)],o),r),r))}p=p.length
if(p>4)n.push(new A.bJ(B.a5,r,r,A.bM(!1,A.c(q.Q?"Show less":"See more ("+A.v(Math.min(p,18)-4)+")",r,r,r,r,r,r,r,r,r,r),r,r,!0,r,r,r,new D.e31(q),r,r),r))
return A.x(n,B.B,r,B.e,B.j,0,B.p)},
$S:256}
D.e34.prototype={
$1(d){var w,v,u,t,s,r,q="cost",p=null,o="strike",n="spreadPct"
if(d.h(0,q)!=null&&D.c2(d.h(0,q))<=150)w=C.cC
else w=this.a.a?C.bS:C.bT
w=w.j(0.12)
v=A.p(8)
u=D.c2(d.h(0,o))
u=B.h.a7(u,typeof d.h(0,o)=="number"&&B.h.F(D.c2(d.h(0,o)),1)!==0?2:0)
t=D.aQ0(d.h(0,"expiry"))
s=A.ag(", \\d{4}$",!0,!1,!1,!1)
t=A.aF(t,s,"")
s=this.a.a
u=A.c("$"+u+" \xb7 "+t,p,1,B.a2,p,p,p,A.n(p,p,s?C.cj:B.c,p,p,p,p,p,p,p,p,11,p,p,B.F,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
t=d.h(0,q)==null?"no price":D.ea(D.c2(d.h(0,q)),!0,!1)
r=d.h(0,n)==null||D.c2(d.h(0,n))>=100?"":" \xb7 spread "+B.h.a7(D.c2(d.h(0,n)),0)+"%"
return A.r(p,A.x(A.a([u,A.c(t+r,p,1,B.a2,p,p,p,A.n(p,p,s?C.bS:C.bT,p,p,p,p,p,p,p,p,10.5,p,p,B.P,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],x.p),B.B,p,B.e,B.j,0,B.p),B.f,p,p,new A.q(w,p,p,v,p,p,B.o),p,p,p,p,B.li,p,p,p)},
$S:2054}
D.e31.prototype={
$0(){var w=this.a
return w.l(new D.e30(w))},
$S:0}
D.e30.prototype={
$0(){var w=this.a
return w.Q=!w.Q},
$S:0}
D.e3n.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3o.prototype={
$0(){var w=this.a
return w.l(new D.e3m(w))},
$S:0}
D.e3m.prototype={
$0(){var w=this.a
return w.y=!w.y},
$S:0}
D.e3l.prototype={
$0(){var w,v=this
if(v.d)w=v.e
else{w=v.f
w=A.J(["why",(w.length!==0?w+".\n\n":v.r+". ")+"Bought because: "+v.w],x.N,x.z)}return v.a.cAV(v.b,v.c,w)},
$S:0}
D.e3i.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.e3k.prototype={
$1(d){var w
if(d==null)w="?"
else{w=D.c2(d)>=0?"+":""
w=w+B.h.a7(D.c2(d),2)+"%"}return w},
$S:14}
D.e3j.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="strength",h="thresholdPct",g=k.a.a,f=g?B.c.j(0.92):C.hY,e=A.c("Why this trade: "+k.b,j,j,j,j,j,j,A.n(j,j,g?C.cj:B.c,j,j,j,j,j,j,j,j,16,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j),d=k.c,a0=d.h(0,"why")
a0=A.v(a0==null?"":a0)
a0=A.c(a0,j,j,j,j,j,j,A.n(j,j,g?C.cj:B.c,j,j,j,j,j,j,j,j,13,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)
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
d=A.a([a0,B.Y,A.c("Market "+w+" at "+v+" \xb7 trend "+u+" \xb7 15 min "+s+" \xb7 score "+r+d,j,j,j,j,j,j,A.n(j,j,g?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j)],q)
a0=k.e
if(a0.a!==0&&D.c2(a0.h(0,"n"))>0){w=B.h.M(D.c2(a0.h(0,"n")))
v=B.h.M(D.c2(a0.h(0,"wins")))
u=B.h.M(D.c2(a0.h(0,"losses")))
a0=D.ea(D.c2(a0.h(0,"pnl")),!0,!0)
d.push(A.c("Its record here before: last "+w+": "+v+"W / "+u+"L \xb7 "+a0,j,j,j,j,j,j,A.n(j,j,g?C.bS:C.bT,j,j,j,j,j,j,j,j,12,j,j,j,j,1.35,!0,j,j,j,j,j,j,j,j),j,j,j))}a0=k.f
if(a0.length!==0){w=A.a([B.Y,A.c("How the markets ranked:",j,j,j,j,j,j,A.n(j,j,g?C.cj:B.c,j,j,j,j,j,j,j,j,12.5,j,j,B.F,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],q)
for(a0=A.anV(a0,0,x.P),v=J.aJ(a0.a),a0=a0.b,u=new A.F3(v,a0);u.A();){s=u.c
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
return A.es(A.a([A.bM(!1,B.p7,j,j,!0,j,j,j,new D.e3h(a1),j,j)],q),j,j,f,g,j,j,j,j,e,j)},
$S:18}
D.e3h.prototype={
$0(){return A.a8(this.a,!1).e9()},
$S:0}
D.e2K.prototype={
$0(){var w=this.a
return w.l(new D.e2J(w))},
$S:0}
D.e2J.prototype={
$0(){var w=this.a
return w.z=!w.z},
$S:0}
D.e39.prototype={
$1(d){return A.v(d)},
$S:14}
D.d8m.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.d8l())},
$S:12}
D.d8l.prototype={
$0(){},
$S:0}
D.fAs.prototype={
$1(d){return J.l(d)},
$S:14}
D.fAt.prototype={
$2(d,e){var w=null,v=e.b,u=A.ao(w,A.r(w,w,B.f,w,w,new A.q(w,w,w,A.p(9),w,C.c8P,B.o),w,6,w,w,w,w,w,w),w,w,0,0,4,w),t=B.h.D(this.a/100*v-7,0,v-14)
return new A.a6(w,14,new A.an(B.a0,w,B.ac,B.f,A.a([u,A.ao(w,A.r(w,w,B.f,w,w,new A.q(B.c,w,A.M(this.b.a?C.cj:B.c,B.r,2.5),w,w,w,B.a7),w,14,w,w,w,w,w,14),w,w,t,w,0,w)],x.p),w),w)},
$S:118}
D.fEe.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.f8S.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.f8R())},
$S:12}
D.f8R.prototype={
$0(){},
$S:0}
D.f8Q.prototype={
$2(d,e){var w=null,v=B.c.j(0.16),u=A.p(10)
return A.E(A.r(w,A.x(A.a([A.c(d,w,w,w,w,w,w,C.fUQ,w,w,w),new A.dy(B.dt,B.a5,B.f,A.c(e,w,w,w,w,w,w,C.fIy,w,w,w),w)],x.p),B.B,w,B.e,B.j,0,B.p),B.f,w,w,new A.q(v,w,w,u,w,w,B.o),w,w,w,w,B.Hx,w,w,w),1)},
$S:110}
D.dhg.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.dhf())},
$S:12}
D.dhf.prototype={
$0(){},
$S:0}
D.fqz.prototype={
$1(d){return J.l(d)},
$S:14}
D.eAy.prototype={
$1(d){return J.l(d)},
$S:14}
D.eBm.prototype={
$0(){return this.a.l(new D.eBl())},
$S:0}
D.eBl.prototype={
$0(){},
$S:0}
D.eBn.prototype={
$0(){return $.heI=this.a.at.a.a},
$S:0}
D.eBo.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.eBk(w,d))},
$S:202}
D.eBk.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eBp.prototype={
$1(d){var w=this.a,v=w.c
if(v!=null&&A.zl(v))w.Rq()},
$S:12}
D.eBh.prototype={
$1(d){var w=x.N,v=x.z
v=A.dC(A.a4(d,w,v),w,v)
v.n(0,"asset",J.t(d,"symbol"))
return v},
$S:21}
D.eAT.prototype={
$0(){var w,v,u=this,t=u.c
if(J.z(t==null?null:J.t(t,"isAdmin"),!0))u.b.y=!0
w=u.d
if(w==null)w=u.a.a
if(w!=null){t=x.g.a(w.h(0,"done"))
if(t==null)t=A.a([],x.s)
v=x.Y.a(w.h(0,"lessons"))
u.b.x=A.J(["done",t,"lessons",v==null?A.S(x.N,x.z):v],x.N,x.z)}},
$S:0}
D.eB1.prototype={
$0(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.aB(),$async$$0)
case 7:q=e
w=8
return A.b(q.aE("String","ngmy_signal_grid_academy_v2",B.S.au(r.a.x,null)),$async$$0)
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
return A.b(A.fB(A.J(["action","paLearnSave","progress",o.x],x.N,x.z),!1,!1,!1,!1,B.h3),$async$$0)
case 9:n=e
if(J.z(n==null?null:J.t(n,"allDone"),!0)){$.clr=new A.Y(A.fM(0,0),0,!1)
A.JJ()}case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$$0,v)},
$S:1}
D.eAB.prototype={
$1(d){return this.a.gKk().q(0,d.a)},
$S:z+0}
D.eAC.prototype={
$0(){var w,v=this.a,u=x.N,t=A.d8(v.gKk(),u)
t.K(0,this.b)
w=A.A(t,A.a0(t).k("ck.E"))
u=A.dC(v.x,u,x.z)
u.n(0,"done",w)
v.x=u},
$S:0}
D.eAD.prototype={
$1(d){return this.a.gKk().q(0,d.a)},
$S:z+0}
D.eAE.prototype={
$1(d){var w=null
return A.es(A.a([A.bS(C.hd5,w,new D.eAA(this.a,d),w)],x.p),w,w,w,C.haa,w,w,w,w,C.fYV,w)},
$S:18}
D.eAA.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:A.a8(u.b,!1).P(null)
w=2
return A.b(A.Mf(),$async$$0)
case 2:t=e
s=u.a
if(s.c!=null)s.l(new D.eAz(s,t))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eAz.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eB0.prototype={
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
u=J.b9(u,new D.eB_(),x.N)
u=A.A(u,u.$ti.k("ak.E"))
s.dx=u
u=v.h(w,"nowEt")
s.dy=J.l(u==null?"":u)
s.fr=J.z(v.h(w,"stockOpen"),!0)
s.r=new A.Y(Date.now(),0,!1)
if(x.f.b(v.h(w,"signals")))s.db=D.dB(v.h(w,"signals"))},
$S:0}
D.eB_.prototype={
$1(d){return J.l(d)},
$S:14}
D.eBe.prototype={
$1(d){return J.z(J.t(d,"open"),!0)&&D.bDV(d).length>5},
$S:4}
D.eBf.prototype={
$2(d,e){return B.h.aQ(D.eAa(d),D.eAa(e))},
$S:43}
D.eAH.prototype={
$1(d){return J.z(J.t(d,"asset"),this.a.h(0,"symbol"))},
$S:4}
D.eAI.prototype={
$0(){return A.S(x.N,x.z)},
$S:148}
D.eAJ.prototype={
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
t=D.hD7(d)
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
D.eAu.prototype={
$0(){$.DB.push(new D.a_w(!0,this.b))
$.agW=!0},
$S:0}
D.eAv.prototype={
$1(d){return(d.a?"Student":"Tutor")+": "+d.b},
$S:z+6}
D.eAw.prototype={
$1(d){return"- "+A.v(d)},
$S:14}
D.eAx.prototype={
$0(){},
$S:0}
D.eB2.prototype={
$1(d){var w=this.a.ax,v=w.f
if(v.length!==0){v=B.d.gcZ(v).Q
v.toString
w.lR(v+200,B.e6,B.f_)}},
$S:7}
D.eBi.prototype={
$0(){return A.O9(this.a)},
$S:0}
D.eBj.prototype={
$0(){return this.b.gLy().Ct(this.a.a)},
$S:0}
D.eAG.prototype={
$1(d){return this.a.gKk().q(0,d.a)},
$S:z+0}
D.eAF.prototype={
$0(){return this.a.cjv(this.b)},
$S:0}
D.eAZ.prototype={
$1(d){var w=this.b,v=B.d.cd(C.DT,w),u=this.a,t=u.y,s=w.a,r=u.gKk().q(0,s)
s=x.Y.a(D.dB(u.x.h(0,"lessons")).h(0,s))
if(s==null)s=B.kZ
return new D.a0B(w,v+1,new D.eAV(u,w),t,r,A.a4(s,x.N,x.z),new D.eAW(u,w),new D.eAX(u,w),new D.eAY(u),null)},
$S:z+7}
D.eAV.prototype={
$0(){var w=this.a,v=w.c
v.toString
return w.c54(new D.Rh(A.Q(v).ax.a===B.da),this.b.r)},
$S:146}
D.eAW.prototype={
$1(d){var w=this.a
w.l(new D.eAU(w,this.b,d))
w.aCd()},
$S:124}
D.eAU.prototype={
$0(){var w=this.a,v=x.N,u=x.z,t=A.a4(D.dB(w.x.h(0,"lessons")),v,u)
t.n(0,this.b.a,this.c)
u=A.dC(w.x,v,u)
u.n(0,"lessons",t)
w.x=u},
$S:0}
D.eAX.prototype={
$0(){return this.a.adX(this.b.a)},
$S:0}
D.eAY.prototype={
$1(d){var w=this.a,v=w.c
v.toString
A.a8(v,!1).e9()
w.aQu(d)},
$S:2}
D.eAK.prototype={
$2$last$lines(d,e){var w=this.a
return new D.a_q(B.d.fB(w,Math.max(0,w.length-d)),this.b,null,e,this.c,C.drI,null)},
$0(){return this.$2$last$lines(36,!0)},
$1$lines(d){return this.$2$last$lines(36,d)},
$S:2055}
D.eAS.prototype={
$1(d){var w=null
return A.c(d,w,w,w,w,w,w,A.n(w,w,this.a.a?C.cj:B.c,w,w,w,w,w,w,w,w,13,w,w,w,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:2056}
D.eAL.prototype={
$1(d){var w=J.a2(d)
return J.z(D.dB(w.h(d,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dB(w.h(d,"reading")).h(0,"dir"),"up")},
$S:4}
D.eAM.prototype={
$1(d){return J.t(d,"asset")},
$S:773}
D.eAN.prototype={
$1(d){var w=J.a2(d)
return J.z(D.dB(w.h(d,"reading")).h(0,"decision"),"ENTER")&&J.z(D.dB(w.h(d,"reading")).h(0,"dir"),"down")},
$S:4}
D.eAO.prototype={
$1(d){return J.t(d,"asset")},
$S:773}
D.eAP.prototype={
$1(d){var w=J.a2(d)
return J.z(w.h(d,"open"),!0)&&D.dB(w.h(d,"reading")).h(0,"rsi")!=null},
$S:4}
D.eAQ.prototype={
$1(d){return J.z(J.t(d,"open"),!0)},
$S:4}
D.eAR.prototype={
$1(d){var w=D.dB(D.dB(J.t(d,"reading")).h(0,"timing"))
return D.c2(w.h(0,"of"))>=3&&D.c2(w.h(0,"worked"))/D.c2(w.h(0,"of"))>=0.5},
$S:4}
D.eB7.prototype={
$1(d){var w,v,u,t=this.a
if(t.cx!=="All"&&D.hxP(d)!==t.cx)return!1
t=this.b
if(t.length===0)return!0
w=J.a2(d)
v=A.v(w.h(d,"asset"))
u=A.v(w.h(d,"name"))
w=w.h(d,"asset")
w=J.l(w==null?"":w)
return B.a.q((v+" "+u+" "+A.aF(w,"/","")).toLowerCase(),t)},
$S:4}
D.eB8.prototype={
$2(d,e){var w="activeSignal",v=J.a2(d),u=x.f,t=u.b(v.h(d,w))?0:1,s=J.a2(e),r=u.b(s.h(e,w))?0:1
if(t!==r)return t-r
return B.h.aQ(D.c2(D.dB(s.h(e,"v2")).h(0,"passed")),D.c2(D.dB(v.h(d,"v2")).h(0,"passed")))},
$S:43}
D.eBa.prototype={
$0(){var w=this.a
return w.l(new D.eB6(w,this.b))},
$S:0}
D.eB6.prototype={
$0(){return this.a.cx=this.b},
$S:0}
D.eB9.prototype={
$1(d){return D.hxP(d)===this.a},
$S:4}
D.eBb.prototype={
$0(){var w=this.a
w.l(new D.eB5(w))},
$S:0}
D.eB5.prototype={
$0(){var w=this.a,v=w.CW
w.CW=!v
if(v){w.ch=""
w.cy.bQ(0,B.cy)}},
$S:0}
D.eBc.prototype={
$1(d){var w=this.a
return w.l(new D.eB4(w,d))},
$S:2}
D.eB4.prototype={
$0(){return this.a.ch=this.b},
$S:0}
D.eBd.prototype={
$0(){return this.a.aQu("What is happening with "+A.v(J.t(this.b,"asset"))+" right now? Which of the 5 confirmations are missing, and why is the answer BUY, SELL or WAIT?")},
$S:0}
D.eB3.prototype={
$1(d){return A.a4(d,x.N,x.z)},
$S:21}
D.eAq.prototype={
$1(d){return this.a.gKk().q(0,d.a)},
$S:z+0}
D.eAr.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:w=!u.b?2:4
break
case 2:u.a.gLy().Ct(0)
w=3
break
case 4:w=5
return A.b(A.Mf(),$async$$0)
case 5:t=e
s=u.a
if(s.c!=null)s.l(new D.eAp(s,t))
$.clr=new A.Y(A.fM(0,0),0,!1)
A.JJ()
case 3:return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
D.eAp.prototype={
$0(){return this.a.Q=this.b},
$S:0}
D.eAs.prototype={
$0(){return this.a.Kj(this.b)},
$S:0}
D.eAt.prototype={
$0(){var w=this.a
return w.Kj(w.at.a.a)},
$S:0}
D.dsi.prototype={
$1(d){var w
x.g.a(d)
w=d==null?B.bK:d
w=J.b9(w,new D.dsj(),x.S)
w=A.A(w,w.$ti.k("ak.E"))
return w},
$S:2058}
D.dsj.prototype={
$1(d){var w=A.co(A.v(d),null)
return w==null?0:w},
$S:637}
D.dsg.prototype={
$1(d){var w,v
x.Y.a(d)
w=d==null?B.kZ:d
v=x.S
return J.oO(w,new D.dsh(),v,v)},
$S:2059}
D.dsh.prototype={
$2(d,e){var w,v=A.co(A.v(d),null)
if(v==null)v=0
w=A.co(A.v(e),null)
if(w==null)w=0
return new A.bt(v,w,x.a)},
$S:2060}
D.dse.prototype={
$1(d){var w
if(d>=0){w=this.a.d
w===$&&A.d()
w=d<w.length}else w=!1
return w},
$S:32}
D.dsf.prototype={
$1(d){var w,v=this.a
if(v.c==null)return
w=v.w
w===$&&A.d()
if(w.a!==0)v.l(new D.dsd(v))},
$S:12}
D.dsd.prototype={
$0(){return this.a.cDE()},
$S:0}
D.ds6.prototype={
$2(d,e){return new A.bt(""+d,e,x.W)},
$S:774}
D.ds7.prototype={
$2(d,e){return new A.bt(""+d,e,x.W)},
$S:774}
D.ds8.prototype={
$1(d){var w=this.a,v=w.x
v===$&&A.d()
if(!B.d.q(v,d)){w=w.e
w===$&&A.d()
w=!B.d.q(w,d)}else w=!1
return w},
$S:32}
D.ds9.prototype={
$1(d){var w=this.a,v=w.e
v===$&&A.d()
if(!B.d.q(v,d)){w=w.f
w===$&&A.d()
w=!w.q(0,d)}else w=!1
return w},
$S:32}
D.ds4.prototype={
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
D.dsa.prototype={
$0(){return A.O9(this.a)},
$S:0}
D.dsb.prototype={
$0(){return this.a.a.cXE('I just read the lesson "'+this.b.b+'". Can you explain it again with a live example from the markets right now?')},
$S:0}
D.dsc.prototype={
$0(){this.a.a.rC()
A.O9(this.b)},
$S:0}
D.ds5.prototype={
$0(){return this.a.cec(this.b,this.c)},
$S:0};(function aliases(){var w=D.aOz.prototype
w.bAe=w.t})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
var u
w(u=D.aGH.prototype,"gcjt","cju",2)
w(u,"gcwF","a3o",1)
w(D.aFI.prototype,"gcef","BO",1)
w(u=D.aGI.prototype,"gcee","Rq",1)
v(u,"gced","Kj",5)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.ah,[D.atl,D.a_q,D.OH,D.aAJ,D.aJQ,D.aC3,D.Xz,D.a0B])
v(A.ai,[D.aGH,D.bdr,D.aFI,D.be4,D.buz,D.bgX,D.aOz,D.bk6])
v(A.hv,[D.eAn,D.eAo,D.ezV,D.ezD,D.eA5,D.ezN,D.eA1,D.ezr,D.ezs,D.ezt,D.ezp,D.ezv,D.eAd,D.eAe,D.eAf,D.eAg,D.eA9,D.eAb,D.ezI,D.ezK,D.ezB,D.ezn,D.ezP,D.ezQ,D.ezR,D.ezO,D.ezT,D.eAk,D.fDQ,D.cVt,D.cVr,D.cVs,D.cVq,D.cVu,D.cVw,D.cVy,D.fb1,D.fpK,D.fvm,D.fzC,D.fwp,D.fDK,D.e3r,D.e2T,D.e37,D.e35,D.e2R,D.e2S,D.e2O,D.e2P,D.e2Q,D.e3_,D.e3c,D.e3a,D.e2X,D.e2L,D.e2M,D.e3g,D.e32,D.e33,D.e34,D.e3n,D.e3i,D.e3k,D.e3j,D.e39,D.d8m,D.fAs,D.fEe,D.f8S,D.dhg,D.fqz,D.eAy,D.eBo,D.eBp,D.eBh,D.eAB,D.eAD,D.eAE,D.eB_,D.eBe,D.eAH,D.eAJ,D.eAv,D.eAw,D.eB2,D.eAG,D.eAZ,D.eAW,D.eAY,D.eAK,D.eAS,D.eAL,D.eAM,D.eAN,D.eAO,D.eAP,D.eAQ,D.eAR,D.eB7,D.eB9,D.eBc,D.eB3,D.eAq,D.dsi,D.dsj,D.dsg,D.dse,D.dsf,D.ds8,D.ds9])
v(A.j1,[D.ezE,D.ezG,D.ezU,D.ezX,D.ezY,D.ezF,D.eA3,D.eA4,D.eA6,D.eA7,D.eA_,D.eA0,D.eAm,D.eAh,D.eAi,D.ezu,D.ezq,D.ezw,D.eA8,D.eAc,D.ezJ,D.ezH,D.ezz,D.ezy,D.ezA,D.ezx,D.ezo,D.ezC,D.eAl,D.eAj,D.ezl,D.ezk,D.cVm,D.cVp,D.cVo,D.cVn,D.e2U,D.e38,D.e3e,D.e3f,D.e3p,D.e3q,D.e2N,D.e3d,D.e3b,D.e2W,D.e2V,D.e31,D.e30,D.e3o,D.e3m,D.e3l,D.e3h,D.e2K,D.e2J,D.d8l,D.f8R,D.dhf,D.eBm,D.eBl,D.eBn,D.eBk,D.eAT,D.eB1,D.eAC,D.eAA,D.eAz,D.eB0,D.eAI,D.eAu,D.eAx,D.eBi,D.eBj,D.eAF,D.eAV,D.eAU,D.eAX,D.eBa,D.eB6,D.eBb,D.eB5,D.eB4,D.eBd,D.eAr,D.eAp,D.eAs,D.eAt,D.dsd,D.ds4,D.dsa,D.dsb,D.dsc,D.ds5])
v(A.je,[D.ezZ,D.eA2,D.ezM,D.ezL,D.ezS,D.ezW,D.ezm,D.cVv,D.cVx,D.e36,D.e2Z,D.e2Y,D.fAt,D.f8Q,D.eBf,D.eB8,D.dsh,D.ds6,D.ds7])
v(A.aE,[D.QM,D.yS,D.Rh,D.cH,D.uo,D.a_w])
v(A.mY,[D.bds,D.bvb])
u(D.aGI,D.aOz)
w(D.aOz,A.cl)})()
A.jj(b.typeUniverse,JSON.parse('{"atl":{"ah":[],"w":[]},"a_q":{"ah":[],"w":[]},"aAJ":{"ah":[],"w":[]},"aJQ":{"ah":[],"w":[]},"aC3":{"ah":[],"w":[]},"Xz":{"ah":[],"w":[]},"a0B":{"ah":[],"w":[]},"aGH":{"ai":["atl"]},"bdr":{"ai":["a_q"]},"bds":{"aC":[]},"bvb":{"aC":[]},"OH":{"ah":[],"w":[]},"aFI":{"ai":["OH"]},"be4":{"ai":["aAJ"]},"buz":{"ai":["aJQ"]},"bgX":{"ai":["aC3"]},"aGI":{"ai":["Xz"]},"bk6":{"ai":["a0B"]}}'))
var y={g:". Look over the trades, then press Start to turn it back on.",b:"The chart appears after the first reading."}
var x=(function rtii(){var w=A.as
return{c:w("ln<u?>"),D:w("EB"),V:w("N<ad>"),O:w("N<u>"),o:w("N<az<a7<m,@>?>>"),R:w("N<n2>"),t:w("N<a7<m,@>>"),v:w("N<hd>"),L:w("N<+(m,m)>"),T:w("N<+(G,QM)>"),s:w("N<m>"),p:w("N<w>"),n:w("N<QM>"),r:w("N<cH>"),u:w("N<F>"),X:w("N<G>"),w:w("N<Y?>"),W:w("bt<m,G>"),a:w("bt<G,G>"),P:w("a7<m,@>"),f:w("a7<@,@>"),b:w("cw"),K:w("aE"),N:w("m"),E:w("X<uo>"),q:w("lj"),y:w("P"),z:w("@"),S:w("G"),i:w("af<a7<m,@>>?"),g:w("af<@>?"),h:w("a7<m,@>?"),Y:w("a7<@,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.cC=new A.u(1,0.12156862745098039,0.7490196078431373,0.592156862745098,B.q)
C.b5p=new A.ln(C.cC,x.c)
C.b8N=new A.b_(0,330,0,1/0)
C.hY=new A.u(1,0.08627450980392157,0.10588235294117647,0.1803921568627451,B.q)
C.bS=new A.u(1,0.5411764705882353,0.5607843137254902,0.6392156862745098,B.q)
C.rK=new A.u(1,0.0392156862745098,0.050980392156862744,0.09411764705882353,B.q)
C.rL=new A.u(1,0.9294117647058824,0.9372549019607843,0.9803921568627451,B.q)
C.bT=new A.u(1,0.5529411764705883,0.5843137254901961,0.6705882352941176,B.q)
C.mK=new A.u(1,0.08627450980392157,0.09019607843137255,0.11372549019607843,B.q)
C.ws=new A.u(1,0.9686274509803922,0.5764705882352941,0.10196078431372549,B.q)
C.ok=new A.u(1,0.14901960784313725,0.17647058823529413,0.27058823529411763,B.q)
C.op=new A.u(1,0.9058823529411765,0.9098039215686274,0.9411764705882353,B.q)
C.NI=new A.u(1,0.06666666666666667,0.08235294117647059,0.1607843137254902,B.q)
C.NM=new A.u(1,0.12549019607843137,0.14901960784313725,0.23137254901960785,B.q)
C.NQ=new A.u(1,0.9725490196078431,0.9450980392156862,0.9490196078431372,B.q)
C.mS=new A.u(1,0.13725490196078433,0.16470588235294117,0.25882352941176473,B.q)
C.NX=new A.u(1,0.9372549019607843,0.9411764705882353,0.9607843137254902,B.q)
C.cj=new A.u(1,0.07058823529411765,0.0784313725490196,0.10980392156862745,B.q)
C.d1=new A.u(1,0.9411764705882353,0.33725490196078434,0.41568627450980394,B.q)
C.qF=new A.u(1,0.9568627450980393,0.9607843137254902,0.9803921568627451,B.q)
C.qG=new A.u(1,0.11372549019607843,0.13725490196078433,0.2196078431372549,B.q)
C.bDy=new A.R(0,0,0,7)
C.bDH=new A.R(0,10,0,4)
C.bDZ=new A.R(0,4,0,12)
C.bEC=new A.R(10,9,10,9)
C.bFa=new A.R(12,8,12,6)
C.bFi=new A.R(13,7,13,7)
C.anG=new A.R(16,4,16,40)
C.bGw=new A.R(16,6,16,16)
C.bGC=new A.R(16,8,16,40)
C.bJl=new A.R(4,0,4,10)
C.aox=new A.R(4,0,4,8)
C.bTl=new A.Z(63258,"MaterialIcons",!1)
C.bUh=new A.Z(983124,"MaterialIcons",!1)
C.bUD=new A.Z(983325,"MaterialIcons",!1)
C.asa=new A.Z(983372,"MaterialIcons",!1)
C.bWi=new A.ae(C.asa,18,C.cC,null,null,null)
C.bWK=new A.ae(B.v1,16,null,null,null,null)
C.bZK=new A.ae(B.oC,7,C.cC,null,null,null)
C.c_n=new A.ae(B.e5,18,C.cC,null,null,null)
C.c_B=new A.ae(B.r6,20,B.c,null,null,null)
C.c1M=new A.ae(B.v1,18,null,null,null,null)
C.c3F=new A.ae(B.Ih,18,null,null,null,null)
C.c3J=new A.ae(B.x9,null,C.d1,null,null,null)
C.c3S=new A.ae(B.k2,18,C.cC,null,null,null)
C.c51=new A.ae(B.HS,18,C.d1,null,null,null)
C.cLF=w([B.dD,B.fK,B.ic],x.O)
C.auI=new A.ab(B.aC,B.aG,B.x,C.cLF,null,null)
C.aCs=w([C.d1,B.av,C.cC],x.O)
C.c8P=new A.ab(B.a5,B.a9,B.x,C.aCs,null,null)
C.c9m=new A.ab(B.a5,B.a9,B.x,C.aCs,B.lM,null)
C.doM=w([B.dD,B.ic,B.bG],x.O)
C.cc5=new A.ab(B.aC,B.aG,B.x,C.doM,null,null)
C.clQ=w([12,24,48],x.X)
C.d4_=w(["All","Forex","Stocks","Crypto"],x.s)
C.daj=w(["Which market looks strongest right now?","Is Bitcoin going up or down right now?","Why has the agent not bought yet?","Explain RSI like I am new","How do I know when to sell?","What does bullish and bearish mean?"],x.s)
C.faQ=new A.y("The idea","Trading means buying something and selling it later. You make money when you sell for more than you paid, and you lose money when you sell for less. That is all a trade is.")
C.f2e=new A.y("Why prices move","Every price is set by buyers and sellers. When more people want to buy than sell, the price goes up. When more want to sell, it goes down. A chart is simply a picture of that tug of war over time.")
C.f3c=new A.y("Nobody knows the future","No person, app or AI can know for sure where a price goes next. Good traders do not guess. They follow clear rules, keep losses small, and let the winners pay for the losers.")
C.f1A=new A.y("Why practise first","This agent uses Alpaca paper money: real prices, fake dollars. You can learn every step, make mistakes and see real results without risking a cent. Professionals practise this way too.")
C.d6s=w([C.faQ,C.f2e,C.f3c,C.f1A],x.L)
C.d8A=w(["When you buy","When you sell for more than you paid","When the market opens"],x.s)
C.b3p=new D.cH("When do you make money on a trade?",C.d8A,1,"Profit only exists after you sell higher than you bought.")
C.d2P=w(["More buyers than sellers","The app","The time of day"],x.s)
C.b3k=new D.cH("What makes a price go up?",C.d2P,0,"More people wanting to buy pushes the price up.")
C.dx0=w([C.b3p,C.b3k],x.r)
C.hPN=new D.uo("basics","What trading really is","Buyers, sellers and why prices move",4,Q.kV,B.av,"basics",C.d6s,C.dx0)
C.bVi=new A.Z(983780,"MaterialIcons",!1)
C.eTO=new A.y("One candle = one time slice","On this chart every candle is 5 minutes. It shows four prices: where it started (open), where it ended (close), the highest point (high) and the lowest point (low).")
C.f0y=new A.y("The colours","Green candle: the price closed HIGHER than it opened, buyers won those 5 minutes. Yellow candle: it closed LOWER, sellers won. Many apps use red instead of yellow, it means the same thing.")
C.fcd=new A.y("Body and wicks","The thick part (the body) runs from open to close. The thin lines (the wicks) show how far the price went up or down before coming back. A long wick on top means buyers pushed up but sellers pushed it back down.")
C.f93=new A.y("Reading a row of candles","Several green candles in a row, each closing higher, show buyers in control. Many yellow ones closing lower show sellers in control. Candles that go up and down with no direction mean the market is undecided.")
C.cdr=w([C.eTO,C.f0y,C.fcd,C.f93],x.L)
C.d8H=w(["It closed higher than it opened","It is a good time to buy","The market is closed"],x.s)
C.b3n=new D.cH("A green candle means...",C.d8H,0,"Colour only tells you if it closed above or below where it opened.")
C.cEi=w(["1 day","5 minutes","1 hour"],x.s)
C.b3c=new D.cH("On this chart one candle covers...",C.cEi,1,"The agent works with 5-minute candles.")
C.df3=w([C.b3n,C.b3c],x.r)
C.hPP=new D.uo("candles","Reading candles","Open, close, high and low in one shape",5,C.bVi,C.cC,"candles",C.cdr,C.df3)
C.f4o=new A.y("Bullish","An uptrend. The price makes higher highs and higher lows, like climbing stairs. Buyers are in control. Traders call this bullish (a bull attacks upward with its horns).")
C.fd9=new A.y("Bearish","A downtrend. Lower highs and lower lows, like walking down stairs. Sellers are in control. This is bearish (a bear swipes downward).")
C.eV6=new A.y("Sideways","The price bounces between a ceiling and a floor with no clear direction. Most trading signals fail here, so the best move is often to wait.")
C.f7a=new A.y("The golden rule","Trade WITH the trend, not against it. Buying in a downtrend because it looks cheap is how most beginners lose. The agent only buys when the trend turns up.")
C.d6J=w([C.f4o,C.fd9,C.eV6,C.f7a],x.L)
C.d4J=w(["Bearish","Bullish","Sideways"],x.s)
C.b3o=new D.cH("Higher highs and higher lows means...",C.d4J,1,"Climbing stairs = uptrend = bullish.")
C.d8S=w(["Work best","Often fail","Are always right"],x.s)
C.b3h=new D.cH("In a sideways market, signals...",C.d8S,1,"With no direction, signals flip back and forth.")
C.dxy=w([C.b3o,C.b3h],x.r)
C.hPI=new D.uo("trend","Trends: up, down, sideways","Bullish, bearish and how to tell",5,B.tp,B.ck,"trend",C.d6J,C.dxy)
C.fef=new A.y("What an average line is","A moving average is the average closing price of the last few candles, drawn as a smooth line. It hides the small wiggles so you can see the real direction.")
C.eSY=new A.y("Fast line (pink)","The average of the last 9 candles, about 45 minutes. It reacts quickly to new moves.")
C.eUB=new A.y("Slow line (purple)","The average of the last 21 candles, about 1 hour 45 minutes. It moves slowly and shows the bigger direction.")
C.f5r=new A.y("How to read them","Fast line ABOVE slow line: recent prices are higher than older ones, the trend is up. Fast line BELOW: the trend is down. When the price itself is above both lines, buyers are strong.")
C.dqH=w([C.fef,C.eSY,C.eUB,C.f5r],x.L)
C.dGB=w(["45 minutes","1 day","1 week"],x.s)
C.b3q=new D.cH("The pink fast line averages about...",C.dGB,0,"9 candles x 5 minutes = 45 minutes.")
C.dC1=w(["Trend is up","Trend is down","Market closed"],x.s)
C.b3j=new D.cH("Fast line above slow line means...",C.dC1,0,"Recent prices are higher than older prices.")
C.dmr=w([C.b3q,C.b3j],x.r)
C.hPJ=new D.uo("ma","Moving averages","The pink fast line and the purple slow line",6,B.xd,B.bG,"ma",C.dqH,C.dmr)
C.fac=new A.y("Buy signal","When the fast line crosses UP through the slow line, the short-term trend has just turned up. That moment is the buy signal. The agent buys at that point ($100 of the stock or coin), but only if the big trend is rising too. It watches the 10 stocks on weekdays and the 15 liquid crypto majors around the clock, all at the same time, and buys whichever gives a valid entry first.")
C.f2n=new A.y("Sell signal","When the fast line crosses back DOWN through the slow line, the up move is over. That is the sell signal, and the agent closes the trade.")
C.f7l=new A.y("Why it must be fresh","If the cross happened an hour ago, the easy part of the move may be gone. Buying late means buying high. So the agent only acts on a cross that happened since its last check, never on an old one.")
C.f9m=new A.y("The weakness","In sideways markets the lines cross back and forth and give false signals. That is why every trade also has a stop loss: when a signal is wrong, the loss stays small.")
C.dhH=w([C.fac,C.f2n,C.f7l,C.f9m],x.L)
C.dt_=w(["Crosses above the slow line","Crosses below the slow line","Is flat"],x.s)
C.b3i=new D.cH("The buy signal is when the fast line...",C.dt_,0,"Crossing up = trend turning up.")
C.dFy=w(["To avoid buying late","The app is slow","Old crosses are illegal"],x.s)
C.b3a=new D.cH("Why does the agent skip old crosses?",C.dFy,0,"A late entry means buying after most of the move.")
C.d2W=w([C.b3i,C.b3a],x.r)
C.hPG=new D.uo("cross","The crossover signal","Exactly when the agent buys and sells",6,B.ar9,B.b2,"cross",C.dhH,C.d2W)
C.bUN=new A.Z(983477,"MaterialIcons",!1)
C.f6U=new A.y("What RSI measures","RSI (Relative Strength Index) compares the size of recent rises with recent falls and gives a number from 0 to 100. Above 50, rises have been bigger. Below 50, falls have been bigger.")
C.eWP=new A.y("Above 70: stretched","The price rose very fast. It is called overbought. It often pauses or pulls back, so buying right then is risky. It can still keep rising in a strong trend.")
C.f70=new A.y("Below 30: oversold","The price fell very fast. It often bounces, but in a strong downtrend it can stay low. Oversold is not a reason to buy on its own.")
C.f69=new A.y("How to use it","Use RSI as a second opinion. A buy signal with RSI between 50 and 70 is healthy. A buy signal with RSI above 75 means the move may already be tired.")
C.d3k=w([C.f6U,C.eWP,C.f70,C.f69],x.L)
C.deV=w(["Oversold","Overbought","Neutral"],x.s)
C.b39=new D.cH("RSI above 70 is called...",C.deV,1,"It rose fast and is stretched.")
C.b3m=new D.cH("RSI below 30 always means buy.",G.T9,1,"Falling markets can stay oversold. It is a hint, not a signal.")
C.dGt=w([C.b39,C.b3m],x.r)
C.hPO=new D.uo("rsi","RSI: momentum","Is the move strong, stretched or tired?",5,C.bUN,B.cD,"rsi",C.d3k,C.dGt)
C.eYh=new A.y("Decide the exit before you enter","Every agent trade has two exits set before it starts, in dollars: take profit when the trade is up $50, stop loss when it is down $50.")
C.f0s=new A.y("Win the same as you risk","The win (+$50) is the same size as the loss (-$50). So every win cancels one loss: winning 5 out of 10 trades breaks even. More than 5 out of 10 is profit, fewer is a loss. The win rate on the agent screen shows which side it is on.")
C.eNN=new A.y("Size matters most","The agent uses $100 per trade even though the paper account has $100,000. Small trades mean no single mistake can hurt much. Pros rarely risk more than 1 to 2 percent of their money on one trade.")
C.f3H=new A.y("Never move the stop","The biggest beginner mistake is hoping a losing trade comes back and moving the stop lower. Small losses are the cost of doing business. Big losses end accounts.")
C.dAq=w([C.eYh,C.f0s,C.eNN,C.f3H],x.L)
C.cqn=w(["5 in 10 trades","9 in 10 trades","Every trade"],x.s)
C.b3f=new D.cH("With +$50 wins and -$50 losses, to break even you must win about...",C.cqn,0,"Each win (+50) cancels one loss (-50).")
C.ddp=w(["Move the stop lower","Let the stop loss work","Buy more"],x.s)
C.b3d=new D.cH("A trade is losing. The best move is...",C.ddp,1,"The stop exists to keep losses small.")
C.djd=w([C.b3f,C.b3d],x.r)
C.hPH=new D.uo("risk","Risk: stop loss and take profit","Why small losses beat big wins",7,B.r7,C.d1,"risk",C.dAq,C.djd)
C.bVo=new A.Z(983848,"MaterialIcons",!1)
C.eXq=new A.y("Bad days happen","Some days every signal fails. The danger is trying to win it back by trading more and bigger. That is called revenge trading and it is how small losses become big ones.")
C.f2J=new A.y("Daily stop: $50","If the day loses $50, the agent makes no more buys until tomorrow. It walks away and lets the market calm down.")
C.fa3=new A.y("Total brake: $100","If total losses reach $100, the agent pauses completely until you review what happened and turn it back on. Reviewing is the most important part of learning.")
C.eVO=new A.y("Your own rules","When you trade yourself, set the same kind of limits before the day starts, and keep them even when it hurts.")
C.dfn=w([C.eXq,C.f2J,C.fa3,C.eVO],x.L)
C.di8=w(["Doubles the next trade","Stops buying for the day","Sells everything forever"],x.s)
C.b3e=new D.cH("After losing $50 in a day, the agent...",C.di8,1,"The daily stop prevents revenge trading.")
C.df4=w([C.b3e],x.r)
C.hPK=new D.uo("brakes","Daily stop and total brake","Protecting your account from bad days",4,C.bVo,E.hM,"brakes",C.dfn,C.df4)
C.aiz=new A.u(1,0.3843137254901961,0.49411764705882355,0.9176470588235294,B.q)
C.f1s=new A.y("Stocks and funds","SPY, QQQ, Apple, Microsoft, Nvidia, Tesla and Amazon trade on US market days from 9:30 AM to 4:00 PM Eastern Time. Closed at night, on weekends and on holidays.")
C.f2k=new A.y("Overnight gaps","News can come out while the stock market is closed, so the next morning it can open far higher or lower. That is why the agent sells stocks by 3:55 PM and never holds them overnight.")
C.f_m=new A.y("Crypto","Bitcoin, Ethereum and Solana trade all day, every day, including weekends. More hours means more chances, but crypto also moves faster and harder, so stops get hit more often.")
C.f8P=new A.y("Funds vs single companies","SPY holds the 500 biggest US companies and QQQ holds 100 big tech companies, so they move more calmly. One company like Tesla can jump a lot on its own news.")
C.cR5=w([C.f1s,C.f2k,C.f_m,C.f8P],x.L)
C.d6I=w(["Only weekdays","All day, every day","Only at night"],x.s)
C.b3l=new D.cH("When can Bitcoin be traded?",C.d6I,1,"Crypto never closes.")
C.d3z=w(["To avoid overnight gaps","Stocks expire","It is the law"],x.s)
C.b3b=new D.cH("Why sell stocks before the close?",C.d3z,0,"Overnight news can make the price jump at the open.")
C.dns=w([C.b3l,C.b3b],x.r)
C.hPM=new D.uo("hours","Stocks vs crypto","Market hours, weekends and jumpiness",5,B.kw,C.aiz,"hours",C.cR5,C.dns)
C.f7m=new A.y("Judge many trades, not one","One trade tells you nothing. Luck decides single trades. After 20 to 50 trades you start to see if a method really works. That is why the plan is 2 to 4 weeks of paper trading.")
C.eWA=new A.y("Keep a journal","For each trade write: why you bought, where your stop and target were, what happened, and what you learned. The Trades list on the main screen is the agent's journal.")
C.eSR=new A.y("Follow the rules exactly","The point of the agent is to follow rules perfectly, with no fear and no greed. Check that it did. If it ever breaks a rule, that is a bug to fix before real money.")
C.f_n=new A.y("Before real money","Real money comes only after a long paper test with a positive result, a full review, and money you can truly afford to lose. Never borrow to trade.")
C.dvU=w([C.f7m,C.eWA,C.eSR,C.f_n],x.L)
C.dCZ=w(["1","3","20 or more"],x.s)
C.b38=new D.cH("How many trades before judging a method?",C.dCZ,2,"Small samples are mostly luck.")
C.dG1=w(["Borrowed","Money you can afford to lose","Rent money"],x.s)
C.b3g=new D.cH("Money for trading should be...",C.dG1,1,"Never trade money you need.")
C.dGo=w([C.b38,C.b3g],x.r)
C.hPL=new D.uo("practice","Practising like a pro","Journals, patience and judging results",5,B.mY,B.bn,"practice",C.dvU,C.dGo)
C.DT=w([C.hPN,C.hPP,C.hPI,C.hPJ,C.hPG,C.hPO,C.hPH,C.hPK,C.hPM,C.hPL],A.as("N<uo>"))
C.drI=w([],x.n)
C.ewB={basics:0,candles:1,trend:2,ma:3,cross:4,rsi:5,risk:6,brakes:7,hours:8,practice:9}
C.d9u=w(["A $4 profit","A $4 loss","Nothing"],x.s)
C.hTz=new D.cH("You buy at $100 and sell at $96. What happened?",C.d9u,1,"Selling lower than you bought is a loss.")
C.dsY=w(["The future price","How the price moved over time","Who is buying"],x.s)
C.hTx=new D.cH("What does a price chart show?",C.dsY,1,"A chart is a record of past prices.")
C.dEL=w(["Yes, experts can","Yes, an AI can","No, nobody can"],x.s)
C.hTF=new D.cH("Can anyone know for sure where a price goes next?",C.dEL,2,"Markets are uncertain; rules and stops manage that.")
C.dDp=w(["Trading with real prices and practice money","Trading newspapers","Trading on paper forms"],x.s)
C.hVm=new D.cH("What is paper trading?",C.dDp,0,"Real prices, fake dollars: practice without risk.")
C.dre=w(["It is faster","To learn without risking real money","Practice money earns more"],x.s)
C.hVh=new D.cH("Why practise first?",C.dre,1,"Mistakes cost nothing while you learn.")
C.cqh=w(["Rise","Fall","Stay frozen"],x.s)
C.hTG=new D.cH("More people want to sell than buy. The price will most likely...",C.cqh,1,"Selling pressure pushes prices down.")
C.deG=w(["Clear rules and small losses","Lucky guesses","Tips from friends"],x.s)
C.hV9=new D.cH("Good traders mostly rely on...",C.deG,0,"Rules and risk control beat guessing.")
C.ccw=w(["$45","$55","$60"],x.s)
C.hUB=new D.cH("You buy $50 of something and it rises 10%. It is now worth...",C.ccw,1,"10% of $50 is $5, so $55.")
C.cVQ=w(["Buy","Sell","Look at the chart"],x.s)
C.hTX=new D.cH("A trade is only finished when you...",C.cVQ,1,"Until you sell, a gain or loss is not locked in.")
C.dDX=w(["Good traders never lose","Every trader has losing trades","Losses only happen to beginners"],x.s)
C.hTS=new D.cH("Which is true about losses?",C.dDX,1,"Losing trades are normal; keeping them small is the skill.")
C.cOH=w(["Real dollars are spent","No real money is at risk","It trades in secret"],x.s)
C.hUJ=new D.cH("The agent uses Alpaca paper money. That means...",C.cOH,1,"Paper accounts use fake dollars.")
C.dov=w(["The government","Buyers and sellers agreeing","The app makers"],x.s)
C.hTw=new D.cH("A price is set by...",C.dov,1,"Each trade is a buyer and seller agreeing on a price.")
C.dzt=w([C.b3p,C.b3k,C.hTz,C.hTx,C.hTF,C.hVm,C.hVh,C.hTG,C.hV9,C.hUB,C.hTX,C.hTS,C.hUJ,C.hTw],x.r)
C.d8k=w(["It closed lower than it opened","It closed higher","Nothing traded"],x.s)
C.hUU=new D.cH("A yellow (or red) candle means...",C.d8k,0,"Sellers won that time slice.")
C.dcC=w(["Wick","Body","Tail light"],x.s)
C.hTH=new D.cH("The thick part of a candle is called the...",C.dcC,1,"The body runs from open to close.")
C.dlr=w(["Wicks","Bodies","Averages"],x.s)
C.hUp=new D.cH("The thin lines above and below are the...",C.dlr,0,"Wicks show the high and the low.")
C.dc3=w(["Open","Close","Highest price"],x.s)
C.hUL=new D.cH("The top of the upper wick shows the...",C.dc3,2,"The tip of the upper wick is the high.")
C.dGS=w(["Lowest price","Open","Average"],x.s)
C.hV2=new D.cH("The bottom of the lower wick shows the...",C.dGS,0,"The tip of the lower wick is the low.")
C.deR=w(["One","Two","Four"],x.s)
C.hUC=new D.cH("How many prices does one candle show?",C.deR,2,"Open, high, low and close.")
C.dqq=w(["Buyers pushed up but sellers pushed it back down","The price never moved","The market closed early"],x.s)
C.hUE=new D.cH("A long upper wick means...",C.dqq,0,"The price went high, then fell back before the close.")
C.d34=w(["Sellers in control","Buyers in control","No direction"],x.s)
C.hUl=new D.cH("Many green candles in a row, each closing higher, show...",C.d34,1,"Rising closes mean buyers are winning.")
C.d2L=w(["A strong uptrend","The market is undecided","A crash"],x.s)
C.hUS=new D.cH("Candles going up and down with no direction mean...",C.d2L,1,"Mixed candles show indecision.")
C.d8J=w(["Green","Yellow","Grey"],x.s)
C.hUA=new D.cH("A candle opened at 10 and closed at 12. Its colour here is...",C.d8J,0,"It closed above the open.")
C.dHw=w(["5 candles","12 candles","60 candles"],x.s)
C.hTJ=new D.cH("In 1 hour of 5-minute candles there are...",C.dHw,1,"60 minutes divided by 5 is 12.")
C.dp7=w(["The first price in that time","The last price in that time","The highest price"],x.s)
C.hVb=new D.cH('The "close" of a candle is...',C.dp7,1,"Close is where the price ended.")
C.dwq=w([C.b3n,C.b3c,C.hUU,C.hTH,C.hUp,C.hUL,C.hV2,C.hUC,C.hUE,C.hUl,C.hUS,C.hUA,C.hTJ,C.hVb],x.r)
C.d5_=w(["Bullish","Bearish","Sideways"],x.s)
C.hUN=new D.cH("Lower highs and lower lows means...",C.d5_,1,"Walking down stairs = downtrend = bearish.")
C.dkR=w(["Rise","Fall","Stay the same"],x.s)
C.hVg=new D.cH('"Bullish" means you expect prices to...',C.dkR,0,"A bull attacks upward.")
C.dhd=w(["Rise","Fall","Double"],x.s)
C.hVe=new D.cH('"Bearish" means you expect prices to...',C.dhd,1,"A bear swipes downward.")
C.dl0=w(["Trade against the trend","Trade with the trend","Ignore the trend"],x.s)
C.hUt=new D.cH("The golden rule of trends is...",C.dl0,1,"Going with the trend wins more often.")
C.d6v=w(["A safe plan","A common beginner mistake","What the agent does"],x.s)
C.hUX=new D.cH("Buying in a downtrend because it looks cheap is...",C.d6v,1,"Cheap can get cheaper.")
C.dhF=w(["Sideways","Bullish","Bearish"],x.s)
C.hU0=new D.cH("A price bouncing between a ceiling and a floor is...",C.dhF,0,"No higher highs or lower lows: sideways.")
C.dzH=w(["Trade a lot","Wait","Borrow money"],x.s)
C.hUd=new D.cH("In a sideways market the best move is often to...",C.dzH,1,"Patience avoids false signals.")
C.djC=w(["Up","Down","Flat"],x.s)
C.hUg=new D.cH("When sellers are in control, the trend is...",C.djC,1,"Sellers push prices down.")
C.djz=w(["Stairs going up","Stairs going down","A flat road"],x.s)
C.hTy=new D.cH("Which picture fits an uptrend?",C.djz,0,"Each step a bit higher.")
C.dzr=w(["Turns down","Turns up","Is sideways"],x.s)
C.hUy=new D.cH("The agent only buys when the trend...",C.dzr,1,"It buys the start of up moves.")
C.dxR=w(["Getting lower","Getting higher","Gone"],x.s)
C.hTN=new D.cH("A trend changes from bearish to bullish. Lows are now...",C.dxR,1,"Higher lows are the first sign of an uptrend.")
C.doS=w(["Strong uptrend","Strong downtrend","Sideways"],x.s)
C.hUH=new D.cH("Most trading signals fail in which market?",C.doS,2,"Without direction, signals flip constantly.")
C.d6t=w([C.b3o,C.b3h,C.hUN,C.hVg,C.hVe,C.hUt,C.hUX,C.hU0,C.hUd,C.hUg,C.hTy,C.hUy,C.hTN,C.hUH],x.r)
C.deF=w(["The average closing price of recent candles","The highest price ever","A news feed"],x.s)
C.hV3=new D.cH("A moving average is...",C.deF,0,"It smooths prices into a line.")
C.dFn=w(["To hide small wiggles and show direction","To predict news","To make charts colourful"],x.s)
C.hV5=new D.cH("Why use a moving average?",C.dFn,0,"It filters noise.")
C.db7=w(["9","21","100"],x.s)
C.hUq=new D.cH("The purple slow line averages how many candles?",C.db7,1,"21 candles, about 1 hour 45 minutes.")
C.dpc=w(["The fast (pink) line","The slow (purple) line","Both the same"],x.s)
C.hUs=new D.cH("Which line reacts faster to new moves?",C.dpc,0,"Fewer candles means quicker reaction.")
C.dFD=w(["Trend is up","Trend is down","Buy now"],x.s)
C.hUe=new D.cH("Fast line below slow line means...",C.dFD,1,"Recent prices are lower than older ones.")
C.d75=w(["Buyers are strong","Sellers are strong","Nothing"],x.s)
C.hTB=new D.cH("The price is above both lines. That shows...",C.d75,0,"Price above its averages = strength.")
C.d2U=w(["The bigger direction","Only the last candle","Tomorrow price"],x.s)
C.hUM=new D.cH("The slow line shows...",C.d2U,0,"It changes slowly and shows the wider trend.")
C.d_d=w(["15 minutes","1 hour 45 minutes","1 week"],x.s)
C.hTR=new D.cH("The slow line covers about...",C.d_d,1,"21 x 5 minutes = 105 minutes.")
C.cm_=w(["Past prices","Future prices","Opinions"],x.s)
C.hUT=new D.cH("Moving averages are based on...",C.cm_,0,"They average prices that already happened.")
C.d3i=w(["Lag behind the price","Lead the price","Never move"],x.s)
C.hV6=new D.cH("Because they use past prices, moving averages...",C.d3i,0,"Averages are always a little late.")
C.do9=w(["A bullish picture","A bearish picture","A closed market"],x.s)
C.hUf=new D.cH("Both lines pointing up and the price above them is...",C.do9,0,"Everything points up.")
C.ddo=w(["Trending strongly","Sideways","Crashing"],x.s)
C.hVf=new D.cH("When the two lines are tangled together, the market is often...",C.ddo,1,"Tangled lines mean no clear direction.")
C.dzb=w([C.b3q,C.b3j,C.hV3,C.hV5,C.hUq,C.hUs,C.hUe,C.hTB,C.hUM,C.hTR,C.hUT,C.hV6,C.hUf,C.hVf],x.r)
C.deD=w(["Crosses below the slow line","Crosses above the slow line","Touches the price"],x.s)
C.hTv=new D.cH("The sell signal is when the fast line...",C.deD,0,"Crossing down = the up move is over.")
C.dEI=w(["About $100","$5,000","All the money"],x.s)
C.hVn=new D.cH("How much does the agent put into one trade?",C.dEI,0,"Every trade is $100 of the stock (weekdays) or coin (weekends) itself.")
C.dz5=w(["A fresh signal","An old signal","Not a signal at all ever"],x.s)
C.hUY=new D.cH("A cross that happened an hour ago is...",C.dz5,1,"Fresh means since the last check.")
C.cqr=w(["Sideways markets","Strong trends","Closed markets"],x.s)
C.hV1=new D.cH("Crossovers give many false signals in...",C.cqr,0,"Lines cross back and forth with no direction.")
C.dnj=w(["The stop loss","Buying more","Ignoring it"],x.s)
C.hTQ=new D.cH("What protects you when a signal is wrong?",C.dnj,0,"The stop keeps the loss small.")
C.dgZ=w(["Just changed direction","Ended forever","Doubled"],x.s)
C.hVc=new D.cH("The crossover tells you the short-term trend has...",C.dgZ,0,"A cross marks a turn.")
C.d0d=w(["1 second","5 minutes","1 day"],x.s)
C.hV4=new D.cH("The agent checks every market on the list every...",C.d0d,1,"The automatic check runs every 5 minutes and looks at all of the day markets at once.")
C.d4n=w(["Buying higher, with less room to rise","A guaranteed win","A cheaper price"],x.s)
C.hTK=new D.cH("Buying late in a move usually means...",C.d4n,0,"Most of the move is already gone.")
C.dst=w(["Trust it more","Trust it less","Bet bigger"],x.s)
C.hUW=new D.cH("If a signal fails often on one market, you should...",C.dst,1,"Check how often it worked before trusting it.")
C.d4g=w(["Buys more","Sells","Waits a week"],x.s)
C.hUD=new D.cH("When the agent holds a trade and the fast line crosses down, it...",C.d4g,1,"The sell signal closes the trade.")
C.cLA=w(["Yes","No","Only on Fridays"],x.s)
C.hUi=new D.cH("Does a buy signal guarantee the price will rise?",C.cLA,1,"Signals improve the odds; they never guarantee.")
C.d7X=w(["Holds no other position","Already holds three","Has lost $100"],x.s)
C.hVo=new D.cH("The agent buys on a signal only if it...",C.d7X,0,"One position at a time.")
C.dFu=w([C.b3i,C.b3a,C.hTv,C.hVn,C.hUY,C.hV1,C.hTQ,C.hVc,C.hV4,C.hTK,C.hUW,C.hUD,C.hUi,C.hVo],x.r)
C.djn=w(["0 to 100","1 to 10","-50 to 50"],x.s)
C.hV_=new D.cH("RSI is a number from...",C.djn,0,"It always sits between 0 and 100.")
C.duC=w(["Rises were bigger than falls","Falls were bigger than rises","Nothing moved"],x.s)
C.hUb=new D.cH("RSI above 50 means recent...",C.duC,0,"Above 50 = buyers stronger lately.")
C.deU=w(["Overbought","Oversold","Balanced"],x.s)
C.hUk=new D.cH("RSI below 30 is called...",C.deU,1,"It fell fast and is stretched downward.")
C.ds7=w(["Momentum: strength of recent moves","The company profit","Trading volume"],x.s)
C.hUv=new D.cH("RSI measures...",C.ds7,0,"It compares gains with losses.")
C.d43=w(["Healthy","Very stretched","Impossible"],x.s)
C.hTZ=new D.cH("A buy signal with RSI 60 is...",C.d43,0,"Between 50 and 70 is healthy strength.")
C.dbO=w(["Just starting","Tired and stretched","Guaranteed"],x.s)
C.hTC=new D.cH("A buy signal with RSI 80 means the move may be...",C.dbO,1,"Very high RSI often comes before a pause.")
C.dj_=w(["As a second opinion","As the only reason to trade","Never"],x.s)
C.hU4=new D.cH("Best way to use RSI?",C.dj_,0,"Combine it with the trend signal.")
C.dtO=w(["For a while","Never","Only one candle"],x.s)
C.hUu=new D.cH("In a strong uptrend, RSI can stay above 70...",C.dtO,0,"Strong trends can stay overbought.")
C.doj=w(["Balanced buyers and sellers","Market closed","Crash coming"],x.s)
C.hUw=new D.cH("RSI of 50 means...",C.doj,0,"50 is the middle.")
C.d73=w(["Rose very fast","Fell very fast","Did not move"],x.s)
C.hV7=new D.cH("Overbought means prices...",C.d73,0,"Overbought = rose fast.")
C.cNM=w(["Stay oversold and keep falling","Only go up","Freeze the market"],x.s)
C.hU6=new D.cH("Oversold in a strong downtrend can...",C.cNM,0,"Oversold is not a reason to buy on its own.")
C.cJQ=w(["Sellers a little stronger","Extreme buying","Extreme selling"],x.s)
C.hUm=new D.cH("RSI 45 suggests...",C.cJQ,0,"Just below 50: sellers slightly ahead.")
C.diY=w([C.b39,C.b3m,C.hV_,C.hUb,C.hUk,C.hUv,C.hTZ,C.hTC,C.hU4,C.hUu,C.hUw,C.hV7,C.hU6,C.hUm],x.r)
C.dGI=w(["When the trade is up $50","When the trade is up $5","Never"],x.s)
C.hV8=new D.cH("The agent take profit is...",C.dGI,0,"It sells when the trade is up $50.")
C.dyJ=w(["When the trade is down $50","When the trade is down $500","It has none"],x.s)
C.hUO=new D.cH("The agent stop loss is...",C.dyJ,0,"It sells when the trade is down $50.")
C.dn_=w(["A planned exit that limits a loss","A way to stop the app","A bonus"],x.s)
C.hTP=new D.cH("A stop loss is...",C.dn_,0,"It sells automatically when the loss reaches a set size.")
C.dci=w(["Before entering the trade","After it goes wrong","Never"],x.s)
C.hTY=new D.cH("When should you decide your exits?",C.dci,0,"Plan exits first, while calm.")
C.diL=w(["So no single mistake hurts much","It is the maximum allowed","To lose faster"],x.s)
C.hU5=new D.cH("Why does the agent use only about $100 per trade?",C.diL,0,"Small size protects the account.")
C.dGk=w(["1 to 2 percent","50 percent","100 percent"],x.s)
C.hUI=new D.cH("Pros rarely risk more than about ... of their money on one trade.",C.dGk,0,"Small risk per trade keeps them in the game.")
C.dgB=w(["$0","+$100","-$100"],x.s)
C.hUV=new D.cH("Win $50 twice and lose $50 twice. Your total is...",C.dgB,0,"50 + 50 - 50 - 50 = 0.")
C.dr1=w(["Profitable","Break even","A loss"],x.s)
C.hUP=new D.cH("Winning half the time with 2 to 1 reward to risk is...",C.dr1,0,"Each win is twice each loss.")
C.dcq=w(["Turns small losses into big ones","Guarantees a win","Has no effect"],x.s)
C.hUa=new D.cH('Moving your stop lower to "give it room" usually...',C.dcq,0,"Hope is not a plan.")
C.d5b=w(["1 to 1","1 to 2","10 to 1"],x.s)
C.hUh=new D.cH("Reward to risk of the agent is...",C.d5b,0,"$50 target vs $50 stop: the same size.")
C.cpV=w(["Can end an account","Are rare","Do not matter"],x.s)
C.hVk=new D.cH("Big losses are dangerous because they...",C.cpV,0,"A 50% loss needs a 100% gain to recover.")
C.cTd=w(["Selling when the planned gain is reached","Buying more","Holding forever"],x.s)
C.hU3=new D.cH("Take profit means...",C.cTd,0,"It locks in the win.")
C.daE=w([C.b3f,C.b3d,C.hV8,C.hUO,C.hTP,C.hTY,C.hU5,C.hUI,C.hUV,C.hUP,C.hUa,C.hUh,C.hVk,C.hU3],x.r)
C.duI=w(["Trading more to win losses back","Taking a break","Following rules"],x.s)
C.hUr=new D.cH("Revenge trading means...",C.duI,0,"It usually makes losses bigger.")
C.d4P=w(["$100 total losses","$25 total losses","Never"],x.s)
C.hU_=new D.cH("The total brake pauses the agent at...",C.d4P,0,"$100 total demo losses.")
C.d4o=w(["An admin, after a review","It turns itself on","Nobody ever"],x.s)
C.hUn=new D.cH("Who turns the agent back on after the $100 brake?",C.d4o,0,"A human review comes first.")
C.ccx=w(["$50","$1","$500"],x.s)
C.hTI=new D.cH("The daily stop is...",C.ccx,0,"If the day loses $50, no more buys.")
C.d_j=w(["Stop and reset","Trade bigger","Ignore your limits"],x.s)
C.hV0=new D.cH("Bad days happen. The best response is...",C.d_j,0,"Walking away protects your money.")
C.dlD=w(["Before the day starts","After you lose","Only on weekends"],x.s)
C.hTD=new D.cH("Limits should be set...",C.dlD,0,"Decide limits while calm.")
C.dB5=w(["Reviewing what happened","Forgetting it","Blaming the market"],x.s)
C.hUc=new D.cH("The most important part of learning after a bad run is...",C.dB5,0,"Reviews turn losses into lessons.")
C.cOc=w(["Yes, exits still work","No, it freezes","It buys more instead"],x.s)
C.hUF=new D.cH("After the daily stop, can the agent still sell an open trade?",C.cOc,0,"The stop blocks new buys, not exits.")
C.dFT=w(["Protect the account from bad days","Make more trades","Win every day"],x.s)
C.hUz=new D.cH("Brakes are there to...",C.dFT,0,"They cap the damage.")
C.d6w=w(["Stop trading and rethink","Raise the limits","Borrow money"],x.s)
C.hU8=new D.cH("If you keep breaking your own limits, you should...",C.d6w,0,"Rules only work when kept.")
C.dxY=w(["The next day","Never","Every minute"],x.s)
C.hUG=new D.cH("The daily stop resets...",C.dxY,0,"A new Eastern Time day starts fresh.")
C.dkC=w(["Can lose everything on a bad day","Always wins","Pays no fees"],x.s)
C.hTL=new D.cH("A trader with no loss limits...",C.dkC,0,"Limits are the safety net.")
C.dEA=w(["Pause","Trade faster","Bet bigger"],x.s)
C.hTA=new D.cH("Feeling angry after a loss is a sign to...",C.dEA,0,"Emotions lead to bad trades.")
C.d6R=w([C.b3e,C.hUr,C.hU_,C.hUn,C.hTI,C.hV0,C.hTD,C.hUc,C.hUF,C.hUz,C.hU8,C.hUG,C.hTL,C.hTA],x.r)
C.d8K=w(["9:30 AM to 4:00 PM Eastern","24 hours","8 PM to midnight"],x.s)
C.hTT=new D.cH("US stock market hours are...",C.d8K,0,"On market days only.")
C.hTM=new D.cH("Is the US stock market open on Saturday?",U.a6w,1,"Weekends are closed.")
C.dE6=w(["A jump between the close and the next open","A break in the chart software","A holiday"],x.s)
C.hUx=new D.cH("An overnight gap is...",C.dE6,0,"News while closed moves the next open.")
C.d_i=w(["Faster and harder","Slower","Exactly the same"],x.s)
C.hU9=new D.cH("Crypto compared with SPY usually moves...",C.d_i,0,"Crypto is more jumpy.")
C.dsV=w(["The 500 biggest US companies","One company","Bitcoin"],x.s)
C.hVi=new D.cH("SPY holds...",C.dsV,0,"It is a fund of 500 companies.")
C.dHu=w(["They spread over many companies","They are closed","They are crypto"],x.s)
C.hTu=new D.cH("Why do funds like SPY move more calmly?",C.dHu,0,"One bad company matters less.")
C.dz8=w(["3:55 PM Eastern","Midnight","Noon"],x.s)
C.hVa=new D.cH("The agent sells stocks by...",C.dz8,0,"Before the 4:00 PM close.")
C.d6x=w(["Sunday 5 PM to Friday 5 PM Eastern","Only 9:30 to 4","Only weekends"],x.s)
C.hTU=new D.cH("Forex (currency pairs) trades...",C.d6x,0,"Real forex is closed on weekends.")
C.dbP=w(["The broker itself","The real world market","The government"],x.s)
C.hU2=new D.cH("OTC prices at a broker on weekends come from...",C.dbP,0,"They are made by the broker and can differ.")
C.duY=w(["Do not trade","Trade double","Trade at night"],x.s)
C.hUo=new D.cH("On a US market holiday, stocks...",C.duY,0,"Holidays are closed days.")
C.ccQ=w(["More often","Never","Less often"],x.s)
C.hVd=new D.cH("Because crypto moves fast, stop losses are hit...",C.ccQ,0,"Bigger swings reach stops sooner.")
C.dz7=w(["Its own news","Weekend rules","The colour of candles"],x.s)
C.hUZ=new D.cH("One company like Tesla can jump a lot because of...",C.dz7,0,"Single stocks react to company news.")
C.dp3=w([C.b3l,C.b3b,C.hTT,C.hTM,C.hUx,C.hU9,C.hVi,C.hTu,C.hVa,C.hTU,C.hU2,C.hUo,C.hVd,C.hUZ],x.r)
C.ddx=w(["Why you entered, your exits and what happened","Only wins","Nothing"],x.s)
C.hTW=new D.cH("A trading journal records...",C.ddx,0,"It shows what really works.")
C.hUj=new D.cH("One winning trade proves a method works.",G.T9,1,"One trade can be pure luck.")
C.dhT=w(["2 to 4 weeks","1 hour","1 day"],x.s)
C.hTE=new D.cH("The plan is to paper trade for...",C.dhT,0,"Enough time for many trades.")
C.dmi=w(["A bug to fix before real money","Fine","A bonus"],x.s)
C.hTO=new D.cH("If the agent ever breaks a rule, that is...",C.dmi,0,"Rules must be followed exactly.")
C.dri=w(["A long positive paper test and a full review","One good day","A tip from a friend"],x.s)
C.hVj=new D.cH("Before using real money you need...",C.dri,0,"Evidence first.")
C.d8e=w(["Worse than a coin flip","Excellent","Guaranteed"],x.s)
C.hUQ=new D.cH("Signals that worked under 50% of the time are...",C.d8e,0,"Do not trust them.")
C.d3t=w(["Never a good idea for beginners","Smart","Required"],x.s)
C.hUK=new D.cH("Borrowing money to trade is...",C.d3t,0,"Borrowed losses still have to be paid.")
C.dab=w(["The agent journal","An advert","A game"],x.s)
C.hUR=new D.cH("The Trades list on the main screen is...",C.dab,0,"Every buy and sell is recorded.")
C.dnz=w(["No fear and no greed","Lots of emotion","Random choices"],x.s)
C.hU7=new D.cH("The point of an agent is to follow rules with...",C.dnz,0,"Discipline is its strength.")
C.cRK=w(["+$100","-$100","$0"],x.s)
C.hVl=new D.cH("After 10 trades you have 6 wins at +$50 and 4 losses at -$50. Total?",C.cRK,0,"6 x 50 = 300; 4 x 50 = 200; 300 - 200 = +100.")
C.cWb=w(["Review the trades calmly","Quit forever without looking","Double the size"],x.s)
C.hTV=new D.cH("A losing week means you should...",C.cWb,0,"Reviews find what to fix.")
C.dCJ=w(["Patient and disciplined","Lucky","Fast clickers"],x.s)
C.hU1=new D.cH("The best traders are mostly...",C.dCJ,0,"Patience and rules win over time.")
C.dgo=w([C.b38,C.b3g,C.hTW,C.hUj,C.hTE,C.hTO,C.hVj,C.hUQ,C.hUK,C.hUR,C.hU7,C.hVl,C.hTV,C.hU1],x.r)
C.dJP=new A.bk(C.ewB,[C.dzt,C.dwq,C.d6t,C.dzb,C.dFu,C.diY,C.daE,C.d6R,C.dp3,C.dgo],A.as("bk<m,af<cH>>"))
C.eyB={EUR:0,USD:1,GBP:2,JPY:3,CAD:4,AUD:5,NZD:6,CHF:7,TRY:8,NOK:9,THB:10}
C.fcW=new A.y("\u20ac",B.dY)
C.fdS=new A.y("$",B.eQ)
C.eSZ=new A.y("\xa3",B.de)
C.f1w=new A.y("\xa5",B.bB)
C.f_o=new A.y("C$",B.hK)
C.f1W=new A.y("A$",B.cW)
C.eSh=new A.y("NZ",B.aD)
C.f5Q=new A.y("Fr",B.eG)
C.faV=new A.y("TL",B.fB)
C.f9V=new A.y("kr",B.fL)
C.eWS=new A.y("TH",B.yE)
C.a7W=new A.bk(C.eyB,[C.fcW,C.fdS,C.eSZ,C.f1w,C.f_o,C.f1W,C.eSh,C.f5Q,C.faV,C.f9V,C.eWS],A.as("bk<m,+(m,u)>"))
C.c_b=new A.ae(B.oC,5,B.b2,null,null,null)
C.eFg=new A.C(B.hg,C.c_b,null)
C.f7v=new A.y(C.ws,"HOLDING")
C.fa5=new A.y(C.cC,"PASSES")
C.fae=new A.y(C.d1,"FALLING")
C.fam=new A.y(C.d1,"BENCHED")
C.ffh=new A.aY(C.cC,B.tp,"up")
C.ffC=new A.aY(1,"Live signals",C.asa)
C.bV2=new A.Z(983635,"MaterialIcons",!0)
C.ffK=new A.aY(E.hM,C.bV2,"Moving sideways")
C.ffS=new A.aY(C.d1,B.a4f,"down")
C.fgk=new A.aY(2,"Ask tutor",B.v1)
C.fgC=new A.aY(B.b2,B.nL,"Waiting for data")
C.fhc=new A.aY(C.cC,B.tp,"Trending up")
C.fhj=new A.aY(C.d1,B.a4f,"Trending down")
C.fhn=new A.aY(0,"Lessons",B.nM)
C.fiq=new A.aY(B.bQ,B.nL,"waiting")
C.fmz=new A.aX([B.Dm,C.cC,"Signal alerts are ON: only STRONG BUY or SELL signals (all 5 confirmations), built for a 15\u201330 minute expiry, while NGMY is open or in the background.",null])
C.fnn=new A.aX([B.arU,E.hM,"Signal alerts are unlocked. Allow notifications so the app can tell you when a STRONG signal is given.","Allow"])
C.bYs=new A.ae(B.oC,8,C.cC,null,null,null)
C.fOc=new A.I(!0,C.cC,null,null,null,null,11.5,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hcD=new A.D("LIVE",null,C.fOc,null,null,null,null,null,null,null,null,null)
C.dtN=w([C.bYs,B.b9,C.hcD],x.p)
C.frR=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,C.dtN,null)
C.bYU=new A.ae(B.r6,14,B.c,null,null,null)
C.hjg=new A.D("Learn",null,B.o8,null,null,null,null,null,null,null,null,null)
C.d8_=w([C.bYU,B.dA,C.hjg],x.p)
C.frU=new A.c1(B.aK,B.e,B.O,B.m,null,B.p,null,0,C.d8_,null)
C.fGs=new A.I(!0,E.hM,null,null,null,null,12,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fHf=new A.I(!0,B.c,null,null,null,null,11.5,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fHN=new A.I(!0,B.c,null,null,null,null,34,B.F,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fIj=new A.I(!0,B.c,null,null,null,null,36,B.F,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fIy=new A.I(!0,B.c,null,null,null,null,14,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,F.A6,null,null)
C.fJk=new A.I(!0,B.af,null,null,null,null,10.5,B.u,null,0.9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fKw=new A.I(!0,C.ws,null,null,null,null,11,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fKR=new A.I(!0,B.af,null,null,null,null,11.5,B.F,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fMM=new A.I(!0,C.cC,null,null,null,null,11.5,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fMU=new A.I(!0,C.d1,null,null,null,null,12,B.F,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fNL=new A.I(!0,C.cC,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fO1=new A.I(!0,C.d1,null,null,null,null,11.5,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fO9=new A.I(!0,C.d1,null,null,null,null,11.5,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aYf=new A.I(!0,E.hM,null,null,null,null,11.5,B.P,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fS0=new A.I(!0,C.cC,null,null,null,null,12.5,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fSY=new A.I(!0,B.c,null,null,null,null,22,B.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fTB=new A.I(!0,C.d1,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aYX=new A.I(!0,C.d1,null,null,null,null,11.5,B.F,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fUQ=new A.I(!0,B.af,null,null,null,null,9.5,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fXO=new A.D("Ask the tutor",null,B.cl,null,null,null,null,null,null,null,null,null)
C.aXv=new A.I(!0,C.d1,null,null,null,null,12.5,B.P,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.fXY=new A.D("Not quite. Try again.",null,C.aXv,null,null,null,null,null,null,null,null,null)
C.fYT=new A.D("Win rate ($100 trades)",null,B.LD,null,null,null,null,null,null,null,null,null)
C.fYV=new A.D("All 10 lessons done!",null,null,null,null,null,null,null,null,null,null,null)
C.fZ1=new A.D("10 short lessons. Each one shows you the idea live on the real markets the agent is watching.",null,W.Fa,null,null,null,null,null,null,null,null,null)
C.h_r=new A.D("Wrong. You have one more try.",null,C.aXv,null,null,null,null,null,null,null,null,null)
C.h0X=new A.D("Turn the agent back on?",null,null,null,null,null,null,null,null,null,null,null)
C.fV9=new A.I(!0,B.c,null,null,null,null,9.5,B.u,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.h3y=new A.D("ALL SYSTEMS",null,C.fV9,null,null,null,null,null,null,null,null,null)
C.h4w=new A.D("Built for a 15\u201330 minute expiry. Do NOT use this for 1\u20135 minute trades.",null,C.aYX,null,null,null,null,null,null,null,null,null)
C.haa=new A.D("Signal alerts are now unlocked. When a market says ENTER UP or ENTER DOWN, the app will tell you the market, the direction and the duration. Allow notifications to receive them.",null,null,null,null,null,null,null,null,null,null,null)
C.aZo=new A.D("Balance",null,B.WB,null,null,null,null,null,null,null,null,null)
C.hd5=new A.D("Allow notifications",null,null,null,null,null,null,null,null,null,null,null)
C.fQv=new A.I(!0,B.aR,null,null,null,null,10.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.hdM=new A.D("5 of 10\n= break even",null,C.fQv,null,B.dI,null,null,null,null,null,null,null)
C.hfR=new A.D("Check now",null,B.cl,null,null,null,null,null,null,null,null,null)
C.hgw=new A.D("Learn to trade",null,B.q9,null,null,null,null,null,null,null,null,null)
C.hiX=new A.D("Turn back on",null,null,null,null,null,null,null,null,null,null,null)
C.hjk=new A.D("The $100 brake paused the agent. Turning it back on means you have reviewed it. The running demo profit and loss starts again from $0.",null,null,null,null,null,null,null,null,null,null,null)
C.hPU=new D.yS("Nvidia","N",B.Nj)
C.hPW=new D.yS("Ethereum","\u039e",C.aiz)
C.hPZ=new D.yS("S&P 500 fund","S&P",B.ck)
C.hQ_=new D.yS("Bitcoin","B",C.ws)
C.hQ1=new D.yS("Tesla","T",B.bB)
C.hQ2=new D.yS("Microsoft","M",B.bm)
C.hQ3=new D.yS("Nasdaq 100 fund","Q",B.cD)
C.bns=new A.u(1,0.6,0.27058823529411763,1,B.q)
C.hQ5=new D.yS("Solana","S",C.bns)
C.hQ7=new D.yS("Apple","A",B.cS)
C.hQa=new D.yS("Amazon","a",B.av)})();(function staticFields(){$.DB=A.a([],A.as("N<a_w>"))
$.agW=!1
$.heI=""
$.aLm=0
$.fhu=0})()};
(a=>{a["CtS9sUxJTgiYQN2O5H/OUserWFA="]=a.current})($__dart_deferred_initializers__);