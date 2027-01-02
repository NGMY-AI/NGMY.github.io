((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bGO(d){var x=A.aE(d,"\r\n","\n"),w=A.ag("^[ \\t]*#{1,6}[ \\t]*",!0,!1,!0,!1)
x=A.aE(x,w,"")
w=A.ag("^[ \\t]*([-*+\u2022])[ \\t]+",!0,!1,!0,!1)
x=A.aE(x,w,"\u2022 ")
w=A.ag("^[ \\t]*(-{3,}|\\*{3,}|_{3,})[ \\t]*$",!0,!1,!0,!1)
x=A.ob(A.aE(x,w,""),A.ag("\\[([^\\]]+)\\]\\([^)]+\\)",!0,!1,!1,!1),new B.fX2(),null)
w=A.ag("\\*\\*|__|`",!0,!1,!1,!1)
x=A.ob(A.aE(x,w,""),A.ag("(^|[\\s(])\\*([^*\\n]+)\\*(?=[\\s).,!?:;]|$)",!0,!1,!0,!1),new B.fX3(),null)
w=A.ag("\\n{3,}",!0,!1,!1,!1)
return C.a.i(A.aE(x,w,"\n\n"))},
vn(){var x=0,w=A.j(y.H)
var $async$vn=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:$.CF=null
$.a4S().sp(0,null)
x=2
return A.b($.hn9().bN(0),$async$vn)
case 2:return A.h(null,w)}})
return A.i($async$vn,w)},
huy(d){var x,w,v,u,t,s,r,q,p=A.a([],y.s),o=C.a.i(d)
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
q=C.a.Dp(o,r,v)
if(q>t){u=q+r.length
break}++s}if(u<=0)u=v
p.push(C.a.i(C.a.av(o,0,u)))
o=C.a.i(C.a.aX(o,u))}if(x!==0)p.push(o)
x=y.U
x=A.A(new A.X(p,new B.chd(),x),x.k("L.E"))
return x},
as1(d,e,f){var x=0,w=A.j(y.l),v,u,t,s
var $async$as1=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.cpA(d),$async$as1)
case 3:s=h
if(s!=null){v=new A.Ry(s,null,s.length>=4&&s[0]===82&&s[1]===73&&s[2]===70&&s[3]===70?"audio/wav":"audio/mpeg")
x=1
break}x=4
return A.b(B.a99(d,e,f),$async$as1)
case 4:u=h
t=u.a
if(t!=null&&!C.aG.gar(t))B.b5i(d,t)
v=u
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$as1,w)},
a99(d,e,f){var x=0,w=A.j(y.l),v,u,t,s,r,q,p,o,n
var $async$a99=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b2n(d),$async$a99)
case 3:n=h
u=y.H,t=0
case 4:if(!(t<2)){x=6
break}s=D.cQj[t]
if(n.a==null){r=A.ag("busy|too fast|wait a little|try again in a minute",!1,!1,!1,!1)
q=n.b
if(q==null)q=""
p=r.b.test(q)}else p=!1
if(!p){x=6
break}x=7
return A.b(A.bO(new A.bi(1e6*s),null,u),$async$a99)
case 7:x=8
return A.b(B.b2n(d),$async$a99)
case 8:n=h
case 5:++t
x=4
break
case 6:u=n.a
if(u!=null&&!C.aG.gar(u)){v=new A.Ry(u,null,"audio/wav")
x=1
break}u=n.b
if(u!=null){v=new A.Ry(null,u,"")
x=1
break}x=9
return A.b(B.chb(e,f,d),$async$a99)
case 9:o=h
u=o.a
if(u!=null&&!C.aG.gar(u)){v=new A.Ry(u,null,"audio/mpeg")
x=1
break}u=o.b
v=new A.Ry(null,u==null?"Could not load the voice. Please try again.":u,"")
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a99,w)},
i0K(d){var x,w,v,u,t=A.a([],y.s)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.H)(d),++w){v=B.bGO(d[w])
u=A.ag("[ \\t]+",!0,!1,!1,!1)
C.d.u(t,B.huy(C.a.i(A.aE(v,u," "))))}return t},
a9a(d,e,f,g){var x=0,w=A.j(y.X),v,u,t,s,r
var $async$a9a=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:if(f!=null)u=B.i0K(f)
else{t=B.bGO(g)
s=A.ag("[ \\t]+",!0,!1,!1,!1)
u=B.huy(C.a.i(A.aE(t,s," ")))}if(u.length===0){v=new A.o3("Nothing to read aloud.",!1)
x=1
break}x=$.CF===d?3:4
break
case 3:x=5
return A.b(B.vn(),$async$a9a)
case 5:v=new A.o3(null,!0)
x=1
break
case 4:x=6
return A.b(B.vn(),$async$a9a)
case 6:t=$.hux
if(!t)$.hux=!0
$.CF=d
$.a4S().sp(0,d)
t=C.a.i("")
s=A.ag("[\\r\\n\\t]",!0,!1,!1,!1)
r=A.aE(t,s,"")
t=new A.bn($.bF,y.h)
new B.chg(u,r,e,d,new A.c5(t,y.V)).$0()
v=t.hX(0,C.Hy,new B.chh(d))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$a9a,w)},
chb(d,e,f){var x=0,w=A.j(y.O),v,u,t,s,r,q
var $async$chb=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:u=null,t=0
case 3:if(!(t<3)){x=5
break}x=6
return A.b(B.chc(d,e,D.dns[t],f),$async$chb)
case 6:s=h
if(s.a!=null){v=s
x=1
break}r=s.b
u=r==null?u:r
case 4:++t
x=3
break
case 5:q=u==null||C.a.q(u,"404")
v=new A.ke(null,B.i0I(q?"Voice proxy needs updating. Admin: redeploy Supabase function bright-handler (see supabase/functions/ngmy-ai-chat).":u))
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$chb,w)},
i0I(d){var x
if(d==null||C.a.i(d).length===0)return null
x=d.toLowerCase()
if(C.a.q(x,"invalid_api_key")||C.a.q(x,"invalid api key"))return"ElevenLabs rejected this API key. Copy it again from elevenlabs.io \u2192 Profile \u2192 API Keys, then Save AI Settings."
if(C.a.q(x,"quota_exceeded")||C.a.q(x,"insufficient"))return"ElevenLabs character quota used up. Add credits in your ElevenLabs account."
if(C.a.q(x,"prompt are required")||C.a.q(x,"voice proxy not deployed"))return"Voice server needs updating. Supabase Dashboard \u2192 Edge Functions \u2192 redeploy bright-handler, then try again."
if(C.a.q(x,"401"))return"ElevenLabs auth failed (401). Check the API key and that Text-to-Speech is enabled for that key."
if(d.length>180)return C.a.av(d,0,177)+"\u2026"
return d},
chc(d,e,f,g){return B.i0H(d,e,f,g)},
i0H(d,e,f,g){var x=0,w=A.j(y.O),v,u=2,t=[],s,r,q,p,o,n,m
var $async$chc=A.e(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
o=y.N
s=A.J(["action","elevenlabsTts","text",g,"langCode",e,"voiceId","21m00Tcm4TlvDq8ikWAM","modelId",f],o,o)
x=7
return A.b(A.fC(s,!1,!1,!1,!1,C.li),$async$chc)
case 7:r=i
if(r!=null){o=!J.z(J.t(r,"ok"),!1)?200:400
q=B.huw(o,r)
if(q.a!=null){v=q
x=1
break}if(q.b!=null){o=q.b
o.toString
o=!C.a.q(o,"404")}else o=!1
if(o){v=q
x=1
break}}v=D.eXN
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
return A.i($async$chc,w)},
i0J(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new B.che(d),i=d.length
if(i<44||!J.z(j.$1(0),"RIFF")||!J.z(j.$1(8),"WAVE"))return d
x=A.Il(d)
for(w=0,v=0,u=12;t=u+8,t<=i;){s=j.$1(u)
r=u+4
q=x.getUint32(r,!0)
if(s==="fmt "&&u+24<=i){if(x.getUint16(t,!0)!==1)return d
w=x.getUint32(u+12,!0)
v=x.getUint16(u+20,!0)}else if(s==="data"){if(w<=0||v<=0)return d
p=C.n.ap(w*e,1000)*v
o=Math.min(q,i-t)
n=t+p
m=n+o
l=new Uint8Array(m)
C.aG.fU(l,0,t,d)
C.aG.eu(l,n,m,d,t)
k=A.Il(l)
k.$flags&2&&A.aj(k,11)
k.setUint32(4,m-8,!0)
k.setUint32(r,p+o,!0)
return l}t=(q&1)===1?1:0
u+=8+q+t}return d},
b2n(d){return B.i0G(d)},
i0G(d){var x=0,w=A.j(y.O),v,u=2,t=[],s,r,q,p,o,n
var $async$b2n=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.fC(A.J(["action","geminiTts","text",d,"voice","Kore"],y.N,y.A),!1,!1,!1,!1,D.bEV),$async$b2n)
case 7:s=f
if(s==null){v=D.ab0
x=1
break}r=B.huw(200,s)
if(r.a==null){p=r.b
if(p==null)p=""
p=C.a.q(p.toLowerCase(),"unknown")}else p=!1
if(p){v=D.ab0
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
v=D.ab0
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b2n,w)},
huw(d,e){var x,w,v,u,t,s,r=null
if(d===200){v=J.a2(e)
u=v.h(e,"audioBase64")
x=u==null?r:J.m(u)
if(x!=null&&x.length!==0)try{v=C.cN.aM(x)
return new A.ke(v,r)}catch(t){w=A.ac(t)
v=A.v(w)
return new A.ke(r,"Bad audio from voice proxy: "+v)}v=v.h(e,"error")
s=v==null?r:J.m(v)
if(s!=null&&s.length!==0)return new A.ke(r,s)}if(d===404)return D.eXc
return new A.ke(r,d>0?"Voice proxy HTTP "+d:r)},
fX2:function fX2(){},
fX3:function fX3(){},
chd:function chd(){},
chg:function chg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
chf:function chf(){},
chh:function chh(d){this.a=d},
che:function che(d){this.a=d},
hwt(d,e){return C.a.av(A.bDB(C.yG.aM(C.dS.aM("ngmy-voice-v1|"+e+"|"+C.a.i(d))).a),0,40)},
cpA(d){var x=0,w=A.j(y.K),v,u,t,s,r
var $async$cpA=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:if(C.a.i(d).length===0){v=null
x=1
break}u=B.hwt(d,"Kore")
t=$.h9C()
s=t.U(0,u)
if(s!=null){t.n(0,u,s)
B.hws(u,s.length)
v=s
x=1
break}x=3
return A.b(B.hee(u),$async$cpA)
case 3:r=f
if(r==null||r.length===0){v=null
x=1
break}B.hwp(u,r)
B.hws(u,r.length)
v=r
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$cpA,w)},
b5i(d,e){var x=0,w=A.j(y.H),v,u,t
var $async$b5i=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(C.a.i(d).length!==0){u=e.length
u=u===0||u>52428800}else u=!0
if(u){x=1
break}t=B.hwt(d,"Kore")
B.hwp(t,e)
x=3
return A.b(B.hef(t,e),$async$b5i)
case 3:if(!g){x=1
break}x=4
return A.b(B.hwq(new B.cpE(t,e),y.P),$async$b5i)
case 4:case 1:return A.h(v,w)}})
return A.i($async$b5i,w)},
hwp(d,e){var x,w,v=$.h9C()
v.U(0,d)
v.n(0,d,e)
for(x=A.a1(v).k("cv<1>");v.a>8;){w=new A.cv(v,x).gad(0)
if(!w.A())A.bf(A.f8())
v.U(0,w.gN(0))}},
hws(d,e){return B.hwq(new B.cpz(d,e),y.H)},
hwr(){var x=C.n.ap(Date.now(),1000)
return x},
hwq(d,e){var x=$.hNy().bD(new B.cpw(d,e),e)
$.i3I=x.fk(new B.cpx(e),new B.cpy(),y.H)
return x},
b5h(){var x=0,w=A.j(y.x),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b5h=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.aB(),$async$b5h)
case 7:s=e
r=A.aZ(J.t(s.a,"ngmy_voice_cache_index_v1"))
if(r==null||r.length===0){v=A.S(y.N,y.L)
x=1
break}q=C.R.aN(0,r,null)
if(!y.f.b(q)){v=A.S(y.N,y.L)
x=1
break}p=A.S(y.N,y.L)
J.i1(q,new B.cpv(p))
v=p
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
o=A.ac(m)
$.am.$1("[voice cache] index: "+A.v(o))
v=A.S(y.N,y.L)
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$b5h,w)},
auM(d){return B.i3J(d)},
i3J(d){var x=0,w=A.j(y.H),v=1,u=[],t,s,r,q
var $async$auM=A.e(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.aB(),$async$auM)
case 6:t=f
x=7
return A.b(t.aD("String","ngmy_voice_cache_index_v1",C.R.au(d,null)),$async$auM)
case 7:v=1
x=5
break
case 3:v=2
q=u.pop()
s=A.ac(q)
$.am.$1("[voice cache] index save: "+A.v(s))
x=5
break
case 2:x=1
break
case 5:return A.h(null,w)
case 1:return A.f(u.at(-1),w)}})
return A.i($async$auM,w)},
hee(d){var x=0,w=A.j(y.K),v
var $async$hee=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:v=B.aTf(d)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hee,w)},
hef(d,e){var x=0,w=A.j(y.y),v
var $async$hef=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:v=B.bHi(d,e)
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$hef,w)},
cpu(d){var x=0,w=A.j(y.H)
var $async$cpu=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=2
return A.b(B.bHg(d),$async$cpu)
case 2:return A.h(null,w)}})
return A.i($async$cpu,w)},
cpE:function cpE(d,e){this.a=d
this.b=e},
cpB:function cpB(){},
cpC:function cpC(d){this.a=d},
cpD:function cpD(d){this.a=d},
cpz:function cpz(d,e){this.a=d
this.b=e},
cpw:function cpw(d,e){this.a=d
this.b=e},
cpx:function cpx(d){this.a=d},
cpy:function cpy(){},
cpv:function cpv(d){this.a=d},
aR_(){var x=0,w=A.j(y.z),v,u=2,t=[],s,r,q,p
var $async$aR_=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:q=window
q.toString
s=q.indexedDB||q.webkitIndexedDB||q.mozIndexedDB
if(s==null)throw A.V(A.bd("IndexedDB not available"))
u=4
x=7
return A.b(C.vn.DC(s,"ngmy_voice_cache_v1",new B.fyU(),1),$async$aR_)
case 7:q=e
v=q
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
$.ahB=null
throw p
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aR_,w)},
ibG(d){if(d==null)return null
if(y.p.b(d))return d
if(y.J.b(d))return J.es(d,0,null)
if(y.Q.b(d))return A.um(d,0,null)
if(y.L.b(d))return new Uint8Array(A.c6(d))
return null},
bHi(d,e){return B.iwX(d,e)},
iwX(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p,o,n
var $async$bHi=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=$.ahB
x=7
return A.b(p==null?$.ahB=B.aR_():p,$async$bHi)
case 7:s=g
r=J.lo(s,"voices","readwrite")
C.hU.m4(J.ln(r,"voices"),new Uint8Array(A.c6(e)),d)
x=8
return A.b(J.nl(r),$async$bHi)
case 8:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.ac(n)
$.am.$1("[voice cache idb put] "+A.v(q))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$bHi,w)},
aTf(d){return B.iwW(d)},
iwW(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aTf=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.ahB
x=7
return A.b(o==null?$.ahB=B.aR_():o,$async$aTf)
case 7:s=f
r=J.lo(s,"voices","readonly")
x=8
return A.b(C.hU.wc(J.ln(r,"voices"),d),$async$aTf)
case 8:q=f
x=9
return A.b(J.nl(r),$async$aTf)
case 9:o=B.ibG(q)
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ac(m)
$.am.$1("[voice cache idb get] "+A.v(p))
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aTf,w)},
bHg(d){return B.iwU(d)},
iwU(d){var x=0,w=A.j(y.H),v=1,u=[],t,s,r,q,p,o
var $async$bHg=A.e(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
q=$.ahB
x=6
return A.b(q==null?$.ahB=B.aR_():q,$async$bHg)
case 6:t=f
s=J.lo(t,"voices","readwrite")
C.hU.D0(J.ln(s,"voices"),d)
x=7
return A.b(J.nl(s),$async$bHg)
case 7:v=1
x=5
break
case 3:v=2
o=u.pop()
r=A.ac(o)
$.am.$1("[voice cache idb delete] "+A.v(r))
x=5
break
case 2:x=1
break
case 5:return A.h(null,w)
case 1:return A.f(u.at(-1),w)}})
return A.i($async$bHg,w)},
fyU:function fyU(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[65],B)
D=c[328]
var z=a.updateTypes([])
B.fX2.prototype={
$1(d){var x=d.h(0,1)
x.toString
return x},
$S:57}
B.fX3.prototype={
$1(d){return A.v(d.h(0,1))+A.v(d.h(0,2))},
$S:57}
B.chd.prototype={
$1(d){return d.length!==0},
$S:3}
B.chg.prototype={
$0(){var x=0,w=A.j(y.P),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.e(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:g=t.a
f=t.b
e=t.c
d=B.as1(C.d.gH(g),f,e)
s=0,n=t.e,m=n.a,l=t.d
case 2:if(!(s<g.length)){x=4
break}x=5
return A.b(d,$async$$0)
case 5:r=a2
if($.CF!==l){x=4
break}if(r.a==null){if((m.a&30)===0){g=r.b
m.o1(new A.o3(g,!1))}x=4
break}if(s+1<g.length)d=B.as1(g[s+1],f,e)
v=7
if(r.c==="audio/wav"){k=r.a
k.toString
j=B.i0J(k,J.z(s,0)?500:120)}else{k=r.a
k.toString
j=k}q=j
k=$.hn9()
i=k.CW
p=new A.fx(i,A.a1(i).k("fx<1>")).f9(0,new B.chf())
x=10
return A.b(k.u5(0,new A.a5t(q,r.c)),$async$$0)
case 10:if((m.a&30)===0)m.o1(new A.o3(null,!0))
x=11
return A.b(p,$async$$0)
case 11:v=1
x=9
break
case 7:v=6
a0=u.pop()
o=A.ac(a0)
$.am.$1("[voice] play failed: "+A.v(o))
if((m.a&30)===0)m.o1(new A.o3("Could not play audio on this device.",!1))
x=4
break
x=9
break
case 6:x=1
break
case 9:case 3:++s
x=2
break
case 4:if($.CF===l){$.CF=null
$.a4S().sp(0,null)}if((m.a&30)===0)n.dc(0,new A.o3(null,!0))
return A.h(null,w)
case 1:return A.f(u.at(-1),w)}})
return A.i($async$$0,w)},
$S:39}
B.chf.prototype={
$1(d){return d===C.aT0||d===C.F5},
$S:2045}
B.chh.prototype={
$0(){if($.CF===this.a)B.vn()
return new A.o3("The voice took too long. Please try again.",!1)},
$S:2046}
B.che.prototype={
$1(d){var x=d+4,w=this.a
return x<=w.length?A.jU(C.aG.dj(w,d,x),0,null):""},
$S:79}
B.cpE.prototype={
$0(){var x=0,w=A.j(y.P),v=this,u,t,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(B.b5h(),$async$$0)
case 2:o=e
n=v.a
m=J.cI(o)
m.n(o,n,A.a([v.b.length,B.hwr()],y.t))
u=J.aU5(m.ghS(o),0,new B.cpB())
x=u>209715200?3:4
break
case 3:t=J.ps(m.geC(o))
s=m.gdQ(o)
r=s.f2(s,new B.cpC(n)).d0(0)
C.d.b_(r,new B.cpD(t))
n=r.length,q=0
case 5:if(!(q<r.length)){x=7
break}p=r[q]
if(u<=209715200){x=7
break}u-=J.t(p.b,0)
s=p.a
m.U(o,s)
$.h9C().U(0,s)
x=8
return A.b(B.cpu(s),$async$$0)
case 8:case 6:r.length===n||(0,A.H)(r),++q
x=5
break
case 7:case 4:x=9
return A.b(B.auM(o),$async$$0)
case 9:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:39}
B.cpB.prototype={
$2(d,e){return d+J.t(e,0)},
$S:2047}
B.cpC.prototype={
$1(d){return d.a!==this.a},
$S:2048}
B.cpD.prototype={
$2(d,e){var x,w=C.n.aQ(J.t(d.b,1),J.t(e.b,1))
if(w!==0)x=w
else{x=this.a
x=C.n.aQ(C.d.c9(x,d.a),C.d.c9(x,e.a))}return x},
$S:2049}
B.cpz.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(B.b5h(),$async$$0)
case 3:t=e
s=B.hwr()
r=u.a
q=J.a2(t)
p=q.h(t,r)
o=p==null
if(!o&&s-J.t(p,1)<3600){x=1
break}o=o?null:J.t(p,0)
q.n(t,r,A.a([o==null?u.b:o,s],y.t))
x=4
return A.b(B.auM(t),$async$$0)
case 4:case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.cpw.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.k("ax<0>(~)")}}
B.cpx.prototype={
$1(d){},
$S(){return this.a.k("cr(0)")}}
B.cpy.prototype={
$1(d){},
$S:33}
B.cpv.prototype={
$2(d,e){var x
if(y.j.b(e)){x=J.a2(e)
x=x.gI(e)>=2&&typeof x.h(e,0)=="number"&&typeof x.h(e,1)=="number"}else x=!1
if(x){x=J.a2(e)
this.a.n(0,J.m(d),A.a([C.h.M(A.d_(x.h(e,0))),C.h.M(A.d_(x.h(e,1)))],y.t))}},
$S:72}
B.fyU.prototype={
$1(d){var x=y.z.a(new A.q3([],[]).nE(d.target.result,!1)),w=x.objectStoreNames
if(w==null||!J.eq(w,"voices"))J.hRe(x,"voices")},
$S:158};(function inheritance(){var x=a.inheritMany
x(A.hi,[B.fX2,B.fX3,B.chd,B.chf,B.che,B.cpC,B.cpw,B.cpx,B.cpy,B.fyU])
x(A.iJ,[B.chg,B.chh,B.cpE,B.cpz])
x(A.j2,[B.cpB,B.cpD,B.cpv])})()
var y=(function rtii(){var x=A.ar
return{J:x("mF"),z:x("qX"),s:x("N<n>"),t:x("N<F>"),j:x("ae<@>"),L:x("ae<F>"),f:x("a7<@,@>"),x:x("a7<n,ae<F>>"),P:x("cr"),X:x("+error,ok(n?,O)"),O:x("+bytes,error(dz?,n?)"),l:x("+bytes,error,mime(dz?,n?,n)"),N:x("n"),Q:x("lZ"),p:x("dz"),U:x("X<n>"),V:x("c5<+error,ok(n?,O)>"),h:x("bn<+error,ok(n?,O)>"),y:x("O"),A:x("@"),K:x("dz?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bEV=new A.bi(75e6)
D.cQj=x([5,12],y.t)
D.dns=x(["eleven_turbo_v2_5","eleven_flash_v2_5","eleven_multilingual_v2"],y.s)
D.eXc=new A.ke(null,"Voice proxy not deployed (404).")
D.eXN=new A.ke(null,"Voice proxy unavailable.")
D.ab0=new A.ke(null,null)})();(function staticFields(){$.CF=null
$.hux=!1
$.ahB=null})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"iEL","hn9",()=>A.a5d())
x($,"iEM","a4S",()=>A.ade(null))
x($,"iEV","h9C",()=>A.n6(null,null,y.N,y.p))
w($,"i3I","hNy",()=>A.fv(null,y.H))})()};
(a=>{a["I9aLL+iH82ZeKhvFndHuSG1QQ3U="]=a.current})($__dart_deferred_initializers__);