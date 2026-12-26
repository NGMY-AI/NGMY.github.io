((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
fWq(d){var x=A.aE(d,"\r\n","\n"),w=A.af("^[ \\t]*#{1,6}[ \\t]*",!0,!1,!0,!1)
x=A.aE(x,w,"")
w=A.af("^[ \\t]*([-*+\u2022])[ \\t]+",!0,!1,!0,!1)
x=A.aE(x,w,"\u2022 ")
w=A.af("^[ \\t]*(-{3,}|\\*{3,}|_{3,})[ \\t]*$",!0,!1,!0,!1)
x=A.o9(A.aE(x,w,""),A.af("\\[([^\\]]+)\\]\\([^)]+\\)",!0,!1,!1,!1),new B.fWr(),null)
w=A.af("\\*\\*|__|`",!0,!1,!1,!1)
x=A.o9(A.aE(x,w,""),A.af("(^|[\\s(])\\*([^*\\n]+)\\*(?=[\\s).,!?:;]|$)",!0,!1,!0,!1),new B.fWs(),null)
w=A.af("\\n{3,}",!0,!1,!1,!1)
return C.a.i(A.aE(x,w,"\n\n"))},
vl(){var x=0,w=A.j(y.H)
var $async$vl=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.CE=null
$.a4R().sp(0,null)
x=2
return A.b($.hmt().bN(0),$async$vl)
case 2:return A.h(null,w)}})
return A.i($async$vl,w)},
i_K(d){var x,w,v,u,t,s,r,q,p=A.a([],y.s),o=C.a.i(d)
for(;;){x=o.length
w=p.length===0
if(!(x>(w?200:450)))break
v=w?200:450
x=["\n",". ","! ","? ","; ",", "," "]
w=x.length
t=v/3|0
s=0
for(;;){if(!(s<w)){u=-1
break}r=x[s]
q=C.a.Dl(o,r,v)
if(q>t){u=q+r.length
break}++s}if(u<=0)u=v
p.push(C.a.i(C.a.az(o,0,u)))
o=C.a.i(C.a.aX(o,u))}if(x!==0)p.push(o)
x=y.U
x=A.A(new A.X(p,new B.cgZ(),x),x.k("L.E"))
return x},
WV(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p,o,n
var $async$WV=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b2d(d),$async$WV)
case 3:n=h
u=y.H,t=0
case 4:if(!(t<2)){x=6
break}s=D.cQ8[t]
if(n.a==null){r=A.af("busy|too fast|wait a little|try again in a minute",!1,!1,!1,!1)
q=n.b
if(q==null)q=""
p=r.b.test(q)}else p=!1
if(!p){x=6
break}x=7
return A.b(A.bO(new A.bh(1e6*s),null,u),$async$WV)
case 7:x=8
return A.b(B.b2d(d),$async$WV)
case 8:n=h
case 5:++t
x=4
break
case 6:u=n.a
if(u!=null&&!C.aG.gar(u)){v=new A.a25(u,null,"audio/wav")
x=1
break}u=n.b
if(u!=null){v=new A.a25(null,u,"")
x=1
break}x=9
return A.b(B.cgX(e,f,d),$async$WV)
case 9:o=h
u=o.a
if(u!=null&&!C.aG.gar(u)){v=new A.a25(u,null,"audio/mpeg")
x=1
break}u=o.b
v=new A.a25(null,u==null?"Could not load the voice. Please try again.":u,"")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$WV,w)},
a98(d,e,f){var x=0,w=A.j(y.t),v,u,t,s,r,q
var $async$a98=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:s=B.fWq(f)
r=A.af("[ \\t]+",!0,!1,!1,!1)
q=C.a.i(A.aE(s,r," "))
if(q.length===0){v=new A.o1("Nothing to read aloud.",!1)
x=1
break}x=$.CE===d?3:4
break
case 3:x=5
return A.b(B.vl(),$async$a98)
case 5:v=new A.o1(null,!0)
x=1
break
case 4:x=6
return A.b(B.vl(),$async$a98)
case 6:s=$.htQ
if(!s)$.htQ=!0
$.CE=d
$.a4R().sp(0,d)
s=C.a.i("")
r=A.af("[\\r\\n\\t]",!0,!1,!1,!1)
u=A.aE(s,r,"")
t=B.i_K(q)
s=new A.bn($.bF,y.h)
new B.ch1(t,u,e,d,new A.c5(s,y.V)).$0()
v=s.hW(0,C.Hr,new B.ch2(d))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a98,w)},
cgX(d,e,f){var x=0,w=A.j(y.O),v,u,t,s,r,q
var $async$cgX=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:u=null,t=0
case 3:if(!(t<3)){x=5
break}x=6
return A.b(B.cgY(d,e,D.dni[t],f),$async$cgX)
case 6:s=h
if(s.a!=null){v=s
x=1
break}r=s.b
u=r==null?u:r
case 4:++t
x=3
break
case 5:q=u==null||C.a.q(u,"404")
v=new A.ke(null,B.i_J(q?"Voice proxy needs updating. Admin: redeploy Supabase function bright-handler (see supabase/functions/ngmy-ai-chat).":u))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cgX,w)},
i_J(d){var x
if(d==null||C.a.i(d).length===0)return null
x=d.toLowerCase()
if(C.a.q(x,"invalid_api_key")||C.a.q(x,"invalid api key"))return"ElevenLabs rejected this API key. Copy it again from elevenlabs.io \u2192 Profile \u2192 API Keys, then Save AI Settings."
if(C.a.q(x,"quota_exceeded")||C.a.q(x,"insufficient"))return"ElevenLabs character quota used up. Add credits in your ElevenLabs account."
if(C.a.q(x,"prompt are required")||C.a.q(x,"voice proxy not deployed"))return"Voice server needs updating. Supabase Dashboard \u2192 Edge Functions \u2192 redeploy bright-handler, then try again."
if(C.a.q(x,"401"))return"ElevenLabs auth failed (401). Check the API key and that Text-to-Speech is enabled for that key."
if(d.length>180)return C.a.az(d,0,177)+"\u2026"
return d},
cgY(d,e,f,g){return B.i_I(d,e,f,g)},
i_I(d,e,f,g){var x=0,w=A.j(y.O),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cgY=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
o=y.N
s=A.J(["action","elevenlabsTts","text",g,"langCode",e,"voiceId","21m00Tcm4TlvDq8ikWAM","modelId",f],o,o)
x=7
return A.b(A.fC(s,!1,!1,!1,!1,C.lh),$async$cgY)
case 7:r=i
if(r!=null){o=!J.z(J.t(r,"ok"),!1)?200:400
q=B.htP(o,r)
if(q.a!=null){v=q
x=1
break}if(q.b!=null){o=q.b
o.toString
o=!C.a.q(o,"404")}else o=!1
if(o){v=q
x=1
break}}v=D.eXw
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
$.am.$1("[elevenlabs] fetch: "+A.v(p))
o=J.m(p)
v=new A.ke(null,o)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$cgY,w)},
i_L(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new B.ch_(d),i=d.length
if(i<44||!J.z(j.$1(0),"RIFF")||!J.z(j.$1(8),"WAVE"))return d
x=A.Ii(d)
for(w=0,v=0,u=12;t=u+8,t<=i;){s=j.$1(u)
r=u+4
q=x.getUint32(r,!0)
if(s==="fmt "&&u+24<=i){if(x.getUint16(t,!0)!==1)return d
w=x.getUint32(u+12,!0)
v=x.getUint16(u+20,!0)}else if(s==="data"){if(w<=0||v<=0)return d
p=C.n.aq(w*e,1000)*v
o=Math.min(q,i-t)
n=t+p
m=n+o
l=new Uint8Array(m)
C.aG.fU(l,0,t,d)
C.aG.eu(l,n,m,d,t)
k=A.Ii(l)
k.$flags&2&&A.aj(k,11)
k.setUint32(4,m-8,!0)
k.setUint32(r,p+o,!0)
return l}t=(q&1)===1?1:0
u+=8+q+t}return d},
b2d(d){return B.i_H(d)},
i_H(d){var x=0,w=A.j(y.O),v,u=2,t=[],s,r,q,p,o,n
var $async$b2d=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fC(A.J(["action","geminiTts","text",d,"voice","Kore"],y.N,y.z),!1,!1,!1,!1,D.bEK),$async$b2d)
case 7:s=f
if(s==null){v=D.aaW
x=1
break}r=B.htP(200,s)
if(r.a==null){p=r.b
if(p==null)p=""
p=C.a.q(p.toLowerCase(),"unknown")}else p=!1
if(p){v=D.aaW
x=1
break}v=r
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
$.am.$1("[gemini voice] fetch: "+A.v(q))
v=D.aaW
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b2d,w)},
htP(d,e){var x,w,v,u,t,s,r=null
if(d===200){v=J.a2(e)
u=v.h(e,"audioBase64")
x=u==null?r:J.m(u)
if(x!=null&&x.length!==0)try{v=C.cN.aN(x)
return new A.ke(v,r)}catch(t){w=A.ac(t)
v=A.v(w)
return new A.ke(r,"Bad audio from voice proxy: "+v)}v=v.h(e,"error")
s=v==null?r:J.m(v)
if(s!=null&&s.length!==0)return new A.ke(r,s)}if(d===404)return D.eWW
return new A.ke(r,d>0?"Voice proxy HTTP "+d:r)},
fWr:function fWr(){},
fWs:function fWs(){},
cgZ:function cgZ(){},
ch1:function ch1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ch0:function ch0(){},
ch2:function ch2(d){this.a=d},
ch_:function ch_(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[65],B)
D=c[328]
var z=a.updateTypes([])
B.fWr.prototype={
$1(d){var x=d.h(0,1)
x.toString
return x},
$S:58}
B.fWs.prototype={
$1(d){return A.v(d.h(0,1))+A.v(d.h(0,2))},
$S:58}
B.cgZ.prototype={
$1(d){return d.length!==0},
$S:3}
B.ch1.prototype={
$0(){var x=0,w=A.j(y.P),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.e(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:g=t.a
f=t.b
e=t.c
d=B.WV(C.d.gH(g),f,e)
s=0,n=t.e,m=n.a,l=t.d
case 2:if(!(s<g.length)){x=4
break}x=5
return A.b(d,$async$$0)
case 5:r=a2
if($.CE!==l){x=4
break}if(r.a==null){if((m.a&30)===0){g=r.b
m.o0(new A.o1(g,!1))}x=4
break}if(s+1<g.length)d=B.WV(g[s+1],f,e)
v=7
if(r.c==="audio/wav"){k=r.a
k.toString
j=B.i_L(k,J.z(s,0)?500:120)}else{k=r.a
k.toString
j=k}q=j
k=$.hmt()
i=k.CW
p=new A.fw(i,A.a1(i).k("fw<1>")).f9(0,new B.ch0())
x=10
return A.b(k.u2(0,new A.a5s(q,r.c)),$async$$0)
case 10:if((m.a&30)===0)m.o0(new A.o1(null,!0))
x=11
return A.b(p,$async$$0)
case 11:v=1
x=9
break
case 7:v=6
a0=u.pop()
o=A.ac(a0)
$.am.$1("[voice] play failed: "+A.v(o))
if((m.a&30)===0)m.o0(new A.o1("Could not play audio on this device.",!1))
x=4
break
x=9
break
case 6:x=1
break
case 9:case 3:++s
x=2
break
case 4:if($.CE===l){$.CE=null
$.a4R().sp(0,null)}if((m.a&30)===0)n.dc(0,new A.o1(null,!0))
return A.h(null,w)
case 1:return A.f(u.at(-1),w)}})
return A.i($async$$0,w)},
$S:39}
B.ch0.prototype={
$1(d){return d===C.aSS||d===C.F1},
$S:2043}
B.ch2.prototype={
$0(){if($.CE===this.a)B.vl()
return new A.o1("The voice took too long. Please try again.",!1)},
$S:2044}
B.ch_.prototype={
$1(d){var x=d+4,w=this.a
return x<=w.length?A.jT(C.aG.dj(w,d,x),0,null):""},
$S:80};(function inheritance(){var x=a.inheritMany
x(A.hi,[B.fWr,B.fWs,B.cgZ,B.ch0,B.ch_])
x(A.iJ,[B.ch1,B.ch2])})()
var y=(function rtii(){var x=A.ar
return{s:x("N<n>"),P:x("cu"),t:x("+error,ok(n?,P)"),O:x("+bytes,error(dE?,n?)"),l:x("+bytes,error,mime(dE?,n?,n)"),N:x("n"),U:x("X<n>"),V:x("c5<+error,ok(n?,P)>"),h:x("bn<+error,ok(n?,P)>"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bEK=new A.bh(75e6)
D.cQ8=x([5,12],A.ar("N<G>"))
D.dni=x(["eleven_turbo_v2_5","eleven_flash_v2_5","eleven_multilingual_v2"],y.s)
D.eWW=new A.ke(null,"Voice proxy not deployed (404).")
D.eXw=new A.ke(null,"Voice proxy unavailable.")
D.aaW=new A.ke(null,null)})();(function staticFields(){$.CE=null
$.htQ=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"iDx","hmt",()=>A.a5c())
x($,"iDy","a4R",()=>A.adc(null))})()};
(a=>{a["fIKChwoPiiJ2Xgkl45WYlmGntfc="]=a.current})($__dart_deferred_initializers__);