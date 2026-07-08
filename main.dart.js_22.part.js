((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={boa:function boa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},bob:function bob(){},boc:function boc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},bo9:function bo9(){},v9:function v9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},NL:function NL(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.yG$=d
_.dv$=e
_.av$=f
_.a=null},al5:function al5(d,e,f,g,h,i,j){var _=this
_.dX=d
_.y1=e
_.y2=f
_.dG$=g
_.a6$=h
_.cS$=i
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=j
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
EN(d,e,f,g,h,i){var x=null
return new A.afU(d,new B.Bn(e,f,!0,!0,!0,B.c6C(),x),g,C.C,!1,x,x,h,x,i,x,0,x,x,f,C.ia,C.at,x,x,C.R,C.bF,x)},
afU:function afU(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
_.to=d
_.x1=e
_.dx=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t
_.ch=u
_.CW=v
_.cx=w
_.cy=x
_.a=a0},
ano:function ano(d,e,f){this.f=d
this.d=e
this.a=f}}
B=c[0]
C=c[2]
A=a.updateHolder(c[40],A)
A.boa.prototype={
aBX(d){var x=this.c
return d.BP(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.b.bi(B.b(["scrollOffset: "+B.x(x.a),"crossAxisOffset: "+B.x(x.b),"mainAxisExtent: "+B.x(x.c),"crossAxisExtent: "+B.x(x.d)],y.x),", ")+")"}}
A.bob.prototype={}
A.boc.prototype={
aCA(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.e.kb(d/x)-1)
return 0},
aXa(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
Wy(d){var x=this,w=x.a,v=C.j.aV(d,w)
return new A.boa(C.j.jk(d,w)*x.b,x.aXa(v*x.c),x.d,x.e)},
ars(d){var x
if(d===0)return 0
x=this.b
return x*(C.j.jk(d-1,this.a)+1)-(x-this.d)}}
A.bo9.prototype={}
A.v9.prototype={
a9v(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=x.e
if(t==null)t=u/x.d
return new A.boc(v,t+x.b,u+w,t,u,B.Iw(d.x))}}
A.NL.prototype={
k(d){return"crossAxisOffset="+B.x(this.w)+"; "+this.ac9(0)}}
A.al5.prototype={
fv(d){if(!(d.b instanceof A.NL))d.b=new A.NL(!1,null,null)},
sWU(d){var x,w=this
if(w.dX===d)return
if(B.V(d)===B.V(w.dX)){x=w.dX
x=x.a!==d.a||x.b!==d.b||x.c!==d.c||x.d!==d.d||x.e!=d.e}else x=!0
if(x)w.ac()
w.dX=d},
xW(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bM(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.S.prototype.ga_.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.dX.a9v(a8)
t=u.b
s=t>1e-10?u.a*C.e.jk(w,t):0
r=isFinite(v)?u.aCA(v):a7
if(a6.a6$!=null){q=a6.aqN(s)
a6.mN(q,r!=null?a6.aqP(r):0)}else a6.mN(0,0)
p=u.Wy(s)
if(a6.a6$==null)if(!a6.Qq(s,p.a)){o=u.ars(a9.gBY())
a6.dy=B.jU(a7,!1,a7,a7,o,0,0,0,o,a7)
a9.qk()
return}n=p.a
m=n+p.c
t=a6.a6$
t.toString
t=t.b
t.toString
l=y.c
t=l.a(t).b
t.toString
k=t-1
t=y.t
j=a7
for(;k>=s;--k){i=u.Wy(k)
h=i.c
g=a6.av0(a8.BP(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.a6$
h.toString
h.hY(p.aBX(a8))
j=a6.a6$
h=j.b
h.toString
t.a(h)
h.a=n
h.w=p.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=B.A(a6).h("aL.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.Wy(k)
e=i.c
a0=a8.BP(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).av$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.av_(a0,j)
if(g==null){d=!0
break}}else g.hY(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.cS$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.Sp(a8,s,t,n,m)
a4=a6.v2(a8,Math.min(x,n),m)
a5=a6.xQ(a8,n,m)
a6.dy=B.jU(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,0,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.qk()}}
A.afU.prototype={
QW(d){return new A.ano(this.to,this.x1,null)}}
A.ano.prototype={
aX(d){var x=new A.al5(this.f,y.v.a(d),B.w(y.e,y.g),0,null,null,B.aK(y.d))
x.aW()
return x},
b3(d,e){e.sWU(this.f)},
a5c(d,e,f,g,h){var x,w
this.aJD(d,e,f,g,h)
x=this.f.a9v(d)
w=this.d.gCk()
w.toString
w=x.ars(w)
return w}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.D,[A.boa,A.bob,A.bo9])
w(A.boc,A.bob)
w(A.v9,A.bo9)
w(A.NL,B.i1)
w(A.al5,B.oP)
w(A.afU,B.Jf)
w(A.ano,B.lx)})()
B.dV(b.typeUniverse,JSON.parse('{"NL":{"i1":[],"va":[],"hH":["a_"],"pP":[],"eJ":[]},"al5":{"oP":[],"es":[],"aL":["a_","i1"],"S":[],"k":[],"aU":[],"aL.1":"i1","aL.0":"a_"},"afU":{"ah":[],"f":[],"k":[]},"ano":{"lx":[],"aY":[],"f":[],"k":[]}}'))
var y={d:B.R("h4"),x:B.R("B<j>"),g:B.R("a_"),z:B.R("ku"),t:B.R("NL"),v:B.R("xP"),c:B.R("i1"),e:B.R("i")}};
(a=>{a["cfMI+ZGEtcr6pSKzl/U1NH+O+WM="]=a.current})($__dart_deferred_initializers__);