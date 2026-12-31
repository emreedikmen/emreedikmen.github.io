// Bölüm 4 sahneleri: taşınım denklemi ve sayısal çözüm
{
const {rng,cl,lerp,ease,eo,fmt,box,txt,arrow,line,dot}=U;

// Küçük küpten diferansiyel denkleme
SC.cube={draw(c,t,dt,s,S){
  box(c,0,0,VW,VH,P.bg,{r:14,stroke:null});
  const T=t%12,sh=1-.75*ease((T-6)/3);const cx=300,cy=235,a=130*sh,dx=a*.45,dy=-a*.3;
  const F=[[cx-a/2,cy-a/2],[cx+a/2,cy-a/2],[cx+a/2,cy+a/2],[cx-a/2,cy+a/2]],B=F.map(([x,y])=>[x+dx,y+dy]);
  c.lineWidth=1.5;c.strokeStyle=P.ink;
  c.fillStyle='rgba(127,179,213,.18)';c.beginPath();F.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill();c.stroke();
  c.beginPath();[F[0],B[0],B[1],F[1]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle='rgba(127,179,213,.3)';c.fill();c.stroke();
  c.beginPath();[F[1],B[1],B[2],F[2]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle='rgba(127,179,213,.42)';c.fill();c.stroke();
  const r=rng(2);for(let i=0;i<Math.round(40*sh*sh);i++)dot(c,cx-a/2+6+r()*(a-12)+r()*dx*.6,cy-a/2+6+r()*(a-12)+r()*dy*.6,2.2,P.smoke);
  const hx=s.hl==='x',hy=s.hl==='y',hz=s.hl==='z';
  const ax=(x1,y1,x2,y2,on,lw)=>U.glow(c,on,()=>arrow(c,x1,y1,x2,y2,{col:P.blueD,lw:on?5:lw,hd:9}));
  const wIn=4,wOut=2.5;
  ax(cx-a/2-110,cy,cx-a/2-6,cy,hx,wIn);ax(cx+a/2+dx/2+6,cy+dy/2,cx+a/2+dx/2+110,cy+dy/2,hx,wOut);
  txt(c,'u·c giren',cx-a/2-110,cy-16,{sz:14,w:700,col:P.blueD});txt(c,'çıkan, x + Δx',cx+a/2+dx/2+30,cy+dy/2-16,{sz:14,w:700,col:P.blueD});
  ax(cx+dx/2,cy+a/2+90,cx+dx/2,cy+a/2+8,hz,3);ax(cx+dx/2,cy-a/2+dy-8,cx+dx/2,cy-a/2+dy-80,hz,2.5);
  ax(cx-dx*1.6,cy-dy*1.6+a*.1,cx-dx*.3,cy-dy*.3+a*.1,hy,2.5);
  txt(c,'w·c',cx+dx/2+10,cy+a/2+70,{sz:14,w:700,col:P.blueD});txt(c,'v·c',cx-dx*1.6-6,cy-dy*1.6+a*.1+18,{sz:14,w:700,col:P.blueD,al:'right'});
  U.chimney(c,cx-a/4,cy+a/2,Math.min(40,a*.35),8);
  if(s.hl==='E')U.glow(c,true,()=>dot(c,cx-a/4,cy+a/2-a*.35-6,6,P.or));
  txt(c,`Δx = Δy = Δz ${T<6?'sonlu':T<9?'küçülüyor':'→ 0'}`,cx,40,{sz:18,w:700,al:'center'});
  const k=ease((T-9)/1.5);c.globalAlpha=k;txt(c,'hacme bölünür ve limite gidilir',cx,410,{sz:16,al:'center',w:700});c.globalAlpha=1;
  box(c,520,120,180,150,P.panel,{r:12});txt(c,'kutudaki değişim',536,146,{sz:13,col:P.mute});txt(c,'= giren − çıkan',536,170,{sz:15,w:700});txt(c,'+ R + E − S',536,196,{sz:15,w:700});txt(c,'üç yön için',536,232,{sz:13,col:P.mute});txt(c,'ayrı ayrı yazılır',536,250,{sz:13,col:P.mute});
}};

// Taşınım-yayılma-tepkime denklemi, terimler aç/kapa
SC.adr={init(S){S.n=360;S.c=new Float64Array(360);S.reset=1},draw(c,t,dt,s,S){
  const n=S.n,C=S.c,tg=s.tg;if(s.act==='reset'){s.act=null;S.reset=1}
  if(S.reset){S.reset=0;for(let i=0;i<n;i++)C[i]=Math.exp(-(((i-60)/10)**2))}
  const sub=4,h=dt*30/sub;for(let q=0;q<sub;q++){const N=C.slice();for(let i=0;i<n;i++){const l=i>0?C[i-1]:0,rr=i<n-1?C[i+1]:0;let d=0;if(tg.adv)d-=1.2*(C[i]-l);if(tg.dif)d+=.25*(l-2*C[i]+rr);if(tg.rea)d-=.012*C[i];N[i]=C[i]+d*h}if(tg.emi)N[90]+=.06*h;for(let i=0;i<n;i++)C[i]=Math.max(0,N[i]);C[n-1]=C[n-2]}
  const X=20,W=680,Y=70,H=280,px=i=>X+i/(n-1)*W,py=v=>Y+H-Math.min(v,1.6)/1.6*H;
  line(c,[[X,Y+H],[X+W,Y+H]],{lw:1.5});
  c.beginPath();c.moveTo(X,Y+H);for(let i=0;i<n;i++)c.lineTo(px(i),py(C[i]));c.lineTo(X+W,Y+H);c.closePath();c.fillStyle='rgba(240,178,122,.45)';c.fill();
  line(c,[...C].map((v,i)=>[px(i),py(v)]),{col:P.orD,lw:2.5});
  if(tg.emi){U.chimney(c,px(90),Y+H,30,8);}
  if(tg.adv)for(let k=0;k<3;k++){const x=(t*60+k*240)%720;arrow(c,x,40,x+40,40,{col:P.blueD,lw:2.5,hd:8})}
  let m=0;for(let i=0;i<n;i++)m+=C[i];
  const on=['adv','dif','rea','emi'].filter(k=>tg[k]).map(k=>({adv:'adveksiyon',dif:'yayılma',rea:'tepkime',emi:'emisyon'}[k]));
  txt(c,on.length?`etkin terimler ${on.join(', ')}`:'hiçbir terim etkin değil, derişim sabit kalır',X,Y+H+30,{sz:15,w:700});
  txt(c,`toplam kütle ${fmt(m/17.7,2)}`,X+W,Y+H+30,{sz:14,al:'right',col:P.mute});
}};

// Alt ızgara ölçekli homojenlik hatası
SC.subgrid={init(S){const r=rng(61);S.a=[...Array(140)].map(()=>[r(),r()])},draw(c,t,dt,s,S){
  const T=t%10,k=ease(T/8);const cell=(x0,title,mixed)=>{const y0=70,sz=260;box(c,x0,y0,sz,sz,P.panel,{r:4});txt(c,title,x0+sz/2,y0-22,{sz:15,w:700,al:'center'});
    let prod=0;
    S.a.forEach(([a,b],i)=>{const left=a<.5;let x=x0+8+a*(sz-16),y=y0+8+b*(sz-16);
      if(mixed){const near=1;const pr=(i%3===0)&&k>.1;const col=pr?P.or:left?P.blueD:P.tealD;if(pr)prod++;dot(c,x,y,3.4,col)}
      else{const d=Math.abs(a-.5);const pr=d<.04+k*.06&&(i%2===0);const col=pr?P.or:left?P.blueD:P.tealD;if(pr)prod++;dot(c,x,y,3.4,col)}});
    if(!mixed){c.save();c.setLineDash([4,4]);line(c,[[x0+sz/2,y0],[x0+sz/2,y0+sz]],{col:P.mute,lw:1});c.restore()}
    return prod};
  const pr=cell(40,'gerçek dağılım',false),pm=cell(380,'modelin varsaydığı dağılım',true);
  txt(c,'● NO',60,360,{sz:14,col:P.blueD,w:700});txt(c,'● O₃',130,360,{sz:14,col:P.tealD,w:700});txt(c,'● ürün NO₂',200,360,{sz:14,col:P.orD,w:700});
  txt(c,`ürün ${pr}`,170,390,{sz:16,w:700,al:'center'});txt(c,`ürün ${pm}`,510,390,{sz:16,w:700,al:'center',col:P.coD});
  txt(c,'tepkime yalnızca temas yüzeyinde',170,412,{sz:13,al:'center',col:P.mute});txt(c,'tepkime bütün hücrede, fazla hesap',510,412,{sz:13,al:'center',col:P.mute});
}};

// Zaman ölçekleri
SC.tscale={draw(c,t,dt,s,S){
  const L=s.v.L*1000,u=s.v.u,tadv=L/u;
  const R=[['NO + O₃ tepkimesi',60,P.teal],['NO₂ fotolizi, öğle',150,P.teal],['gündüz düşey karışım',900,P.yel],['yatay taşınım L/u',tadv,P.blue],['gece düşey karışım',28*3600,P.co],['SO₂ gaz fazı oksidasyonu',1.5*7*86400,P.teal],['PM₂.₅ kuru birikimi',2*7*86400,P.or]];
  const X=230,W=460,lg=v=>X+(Math.log10(v)-0)/Math.log10(3e6)*W;
  [[1,'1 s'],[60,'1 dk'],[3600,'1 sa'],[86400,'1 gün'],[604800,'1 hafta']].forEach(([v,l])=>{line(c,[[lg(v),40],[lg(v),360]],{col:P.faint,lw:1});txt(c,l,lg(v),376,{sz:12,al:'center',col:P.mute})});
  R.forEach(([n,v,col],i)=>{const y=60+i*44,w=(lg(v)-X)*eo((t-i*.12)/1.2);txt(c,n,X-10,y,{sz:14,al:'right',w:i===3?700:400});box(c,X,y-11,Math.max(3,w),22,col,{r:4})});
  const Da1=tadv/60,Da2=tadv/(1.5*7*86400);
  txt(c,`taşınım süresi ${tadv>3600?fmt(tadv/3600,1)+' saat':fmt(tadv/60,0)+' dakika'}`,X,404,{sz:14,w:700});
  txt(c,`Da, NO + O₃ ≈ ${fmt(Da1,0)}   Da, SO₂ ≈ ${Da2<.01?fmt(Da2,4):fmt(Da2,2)}`,X,426,{sz:14,col:P.mute});
}};

// Ortak adveksiyon çözücüleri
const adv=(C,Cr,kind)=>{const n=C.length,N=new Float64Array(n),g=i=>C[(i+n)%n];
  for(let i=0;i<n;i++){
    if(kind==='up')N[i]=g(i)-Cr*(g(i)-g(i-1));
    else if(kind==='lw')N[i]=g(i)-Cr/2*(g(i+1)-g(i-1))+Cr*Cr/2*(g(i+1)-2*g(i)+g(i-1));
    else{const sl=j=>{const a=g(j)-g(j-1),b=g(j+1)-g(j);return a*b<=0?0:Math.sign(a)*Math.min(Math.abs(a),Math.abs(b))};const F=j=>Cr*(g(j)+.5*(1-Cr)*sl(j));N[i]=g(i)-(F(i)-F(i-1))}}
  return N};
const pulse=(n,w=8,at=6)=>Float64Array.from({length:n},(_,i)=>i>=at&&i<at+w?1:0);

// Akış yukarı şeması
SC.upwind={init(S){S.c=pulse(40);S.k=0;S.tt=0},draw(c,t,dt,s,S){
  const Cr=s.v.C,n=40;S.tt+=dt;if(S.tt>.35){S.tt=0;S.c=adv(S.c,Cr,'up');S.k++;if(S.k*Cr>28||S.k>80){S.c=pulse(n);S.k=0}}
  const X=30,W=660,Y=90,H=230,cw=W/n,py=v=>Y+H-cl(v,-.6,1.6)/1.6*H*.9;
  line(c,[[X,Y+H],[X+W,Y+H]],{lw:1.5});
  for(let i=0;i<n;i++){const v=S.c[i];box(c,X+i*cw+1,Math.min(py(v),Y+H),cw-2,Math.abs(Y+H-py(v)),v<0?P.co:P.or,{r:1,stroke:null})}
  const sh=S.k*Cr;c.save();c.setLineDash([5,4]);line(c,[[X+(6+sh)*cw,Y+H],[X+(6+sh)*cw,py(1)],[X+(14+sh)*cw,py(1)],[X+(14+sh)*cw,Y+H]],{col:P.ink,lw:1.5});c.restore();
  txt(c,'kesikli çizgi tam çözüm',X+W,Y-40,{sz:13,al:'right',col:P.mute});
  const fi=Math.round(10+sh);if(fi<n){U.glow(c,s.hl==='st',()=>{arrow(c,X+(fi-1)*cw+cw/2,Y+H+30,X+fi*cw+cw/2,Y+H+30,{col:P.blueD,lw:3,hd:7})});txt(c,'i − 1 → i',X+fi*cw,Y+H+50,{sz:13,al:'center',w:700,col:P.blueD})}
  arrow(c,X,Y-50,X+60,Y-50,{col:P.blueD,lw:3});txt(c,'rüzgâr',X+70,Y-50,{sz:14,col:P.blueD,w:700});
  let mx=-9;for(const v of S.c)mx=Math.max(mx,v);
  txt(c,`C = ${fmt(Cr,2)}, adım ${S.k}, tepe ${fmt(mx,2)}`,X+W/2,Y-50,{sz:15,w:700,al:'center'});
}};

// CFL koşulu
SC.cfl={init(S){S.c=pulse(60,10,8);S.k=0;S.tt=0},draw(c,t,dt,s,S){
  const u=s.v.u,dtt=s.v.dt,dx=s.v.dx*1000,Cr=u*dtt/dx;const n=60;
  S.tt+=dt;if(S.tt>.12){S.tt=0;S.c=adv(S.c,Cr,'up');S.k++;let mx=0;for(const v of S.c)mx=Math.max(mx,Math.abs(v));if(S.k>120||mx>40){S.c=pulse(n,10,8);S.k=0}}
  const X=30,W=660,Y=110,H=220,cw=W/n,py=v=>Y+H/2-cl(v,-3,3)/3*H/2;
  line(c,[[X,Y+H/2],[X+W,Y+H/2]],{lw:1});
  for(let i=0;i<n;i++){const v=S.c[i];box(c,X+i*cw+1,Math.min(py(v),Y+H/2),cw-2,Math.abs(Y+H/2-py(v)),v<0?P.co:P.or,{r:1,stroke:null})}
  const ok=Cr<=1;box(c,X,20,W,54,ok?P.panel:'rgba(236,112,99,.25)',{r:10,stroke:ok?P.faint:P.coD});
  U.glow(c,s.hl==='C',()=>txt(c,`C = u·Δt/Δx = ${fmt(u,0)} × ${fmt(dtt,0)} / ${fmt(dx,0)} = ${fmt(Cr,2)}`,X+14,40,{sz:16,w:700}));
  txt(c,ok?'C ≤ 1, akış yukarı şeması kararlı':'C > 1, madde bir adımda bir hücreden fazla ilerler, çözüm patlar',X+14,62,{sz:14,col:ok?P.tealD:P.coD,w:700});
  txt(c,'gösterimde akış yukarı şeması kullanılmıştır',X,Y+H+30,{sz:12,col:P.mute});
}};

// Hesap maliyeti
SC.cost={draw(c,t,dt,s,S){
  const opts=[12,4,1.33],dx=opts[Math.round(s.k.r)],f=12/dx;const N=Math.round(4*f),X=40,Y=60,Sz=300,cw=Sz/N;
  box(c,X,Y,Sz,Sz,P.panel,{r:2});for(let i=1;i<N;i++){line(c,[[X+i*cw,Y],[X+i*cw,Y+Sz]],{col:P.faint,lw:N>20?.4:1});line(c,[[X,Y+i*cw],[X+Sz,Y+i*cw]],{col:P.faint,lw:N>20?.4:1})}
  U.box(c,X,Y,Sz,Sz,null,{r:2});txt(c,`${N} × ${N} hücre`,X+Sz/2,Y+Sz+22,{sz:15,w:700,al:'center'});
  const tick=Math.floor(t*f*2)%Math.round(8*f);for(let k=0;k<Math.round(8*f);k++){box(c,X+k*(Sz/Math.round(8*f)),Y-28,Sz/Math.round(8*f)-1,12,k<=tick?P.or:P.faint,{r:1,stroke:null})}
  txt(c,'zaman adımları',X,Y-40,{sz:13,col:P.mute});
  const bx=420,lg=v=>Math.log10(v)/Math.log10(729)*240;
  [['12 km',1],['4 km',27],['1,33 km',729]].forEach(([l,v],i)=>{const y=120+i*80,on=Math.abs(opts[i]-dx)<.01;box(c,bx,y,Math.max(6,lg(v)),36,on?P.co:P.faint,{r:4,stroke:on?P.ink:null});txt(c,`${l}`,bx,y-12,{sz:14,w:on?700:400});txt(c,`× ${v}`,bx+Math.max(6,lg(v))+10,y+18,{sz:16,w:700})});
  txt(c,'x yönü × 3, y yönü × 3, zaman adımı × 3',bx,380,{sz:13,col:P.mute});txt(c,'çubuklar logaritmik ölçekte',bx,400,{sz:12,col:P.mute});
}};

// Sayısal yayılma ve monotonluk
SC.numdiff={init(S){S.u=pulse(100,12,6);S.l=pulse(100,12,6);S.m=pulse(100,12,6);S.k=0},draw(c,t,dt,s,S){
  const Cr=.4,n=100;S.acc=(S.acc||0)+dt;while(S.acc>.04){S.acc-=.04;S.u=adv(S.u,Cr,'up');S.l=adv(S.l,Cr,'lw');S.m=adv(S.m,Cr,'mu');S.k++;if(S.k*Cr>n*1.5){S.u=pulse(n,12,6);S.l=pulse(n,12,6);S.m=pulse(n,12,6);S.k=0}}
  const rows=[['akış yukarı, birinci mertebe',S.u],['ikinci mertebe, sınırlayıcısız',S.l],['sınırlayıcılı, monoton',S.m]];
  const X=30,W=660,cw=W/n,sh=(S.k*Cr)%n;
  rows.forEach(([lab,C],j)=>{const y0=30+j*135,H=90,base=y0+H,py=v=>base-cl(v,-.4,1.3)/1.3*H*.85;
    txt(c,lab,X,y0,{sz:14,w:700});line(c,[[X,base],[X+W,base]],{lw:1});let mn=0,mx=0;
    for(let i=0;i<n;i++){const v=C[i];mn=Math.min(mn,v);mx=Math.max(mx,v);box(c,X+i*cw,Math.min(py(v),base),cw-.6,Math.abs(base-py(v)),v<-1e-3?P.co:P.or,{r:0,stroke:null})}
    c.save();c.setLineDash([4,3]);const a=(6+sh)%n;line(c,[[X+a*cw,base],[X+a*cw,py(1)],[X+Math.min(n,a+12)*cw,py(1)],[X+Math.min(n,a+12)*cw,base]],{col:P.ink,lw:1.2});c.restore();
    txt(c,`tepe ${fmt(mx,2)}${mn<-1e-3?`, en düşük ${fmt(mn,2)}`:''}`,X+W,y0,{sz:13,al:'right',col:mn<-1e-3?P.coD:P.mute,w:700})});
  txt(c,'kırmızı çubuklar negatif derişim',X+W,VH-8,{sz:12,al:'right',col:P.coD});
}};

// Operatör bölme
SC.split={draw(c,t,dt,s,S){
  const strang=(s.mode||'seq')==='strang';const st=strang?['L_chem, Δt/2','L_hadv','L_zadv','L_vdiff','L_chem, Δt/2']:['L_hadv','L_zadv','L_vdiff','L_chem','L_aero'];
  const nm=strang?['kimya, yarım adım','yatay adveksiyon','düşey adveksiyon','düşey yayılma','kimya, yarım adım']:['yatay adveksiyon','düşey adveksiyon','düşey yayılma ve emisyon','kimya','aerosol'];
  const T=(t*.8)%st.length,k=Math.floor(T),u=ease(T-k);const X=30,gap=134,y=150;
  st.forEach((l,i)=>{const x=X+i*gap,on=i===k;box(c,x,y,118,70,on?P.yel:P.panel,{r:10,lw:on?2.5:1.5});txt(c,l,x+59,y+24,{sz:14,w:700,al:'center'});txt(c,nm[i],x+59,y+48,{sz:11,al:'center',col:P.mute});if(i<st.length-1)arrow(c,x+120,y+35,x+gap-2,y+35,{lw:2,hd:7})});
  // hücre sütunu
  const col=[.9,.7,.5,.3,.15];const mod=col.map((v,j)=>{let a=v;if(k>=(strang?1:0))a=a*.95+.02;if(k>=(strang?3:2))a=lerp(a,.5,.3);return a});
  const cx=X+k*gap+59+u*0,cy=y+100;for(let j=0;j<5;j++){box(c,cx-20,cy+(4-j)*20,40,18,U.heat(mod[j]),{r:2,lw:1})}
  txt(c,'hücre sütunu',cx,cy+118,{sz:12,al:'center',col:P.mute});
  txt(c,`c^(n+1) bütün işleçler sırayla uygulandıktan sonra elde edilir`,VW/2,60,{sz:15,al:'center',w:700});
  txt(c,strang?'Strang bölmesi, hata Δt² ile orantılı':'sırasal bölme, hata Δt ile orantılı',VW/2,86,{sz:14,al:'center',col:strang?P.tealD:P.mute,w:700});
  txt(c,'CMAQ ana zaman adımı tipik olarak 5 dakika',VW/2,420,{sz:13,al:'center',col:P.mute});
}};

// Sertlik: açık ve kapalı Euler
SC.stiff={draw(c,t,dt,s,S){
  const hL=10**s.v.h,Lr=1,Pr=1,ceq=Pr/Lr,c0=0,Tm=8;const h=hL/Lr;
  const X=70,W=600,Y=40,H=320,px=tt=>X+tt/Tm*W,py=v=>Y+H/2-cl(v,-2.5,2.5)/2.5*H/2;
  U.axes(c,X,Y,W,H,{xl:'zaman',yl:'derişim'});line(c,[[X,py(0)],[X+W,py(0)]],{col:P.faint,lw:1});
  txt(c,'0',X-8,py(0),{sz:12,al:'right',col:P.mute});txt(c,'denge',X-8,py(ceq),{sz:12,al:'right',col:P.mute});
  const ex=[];for(let tt=0;tt<=Tm;tt+=.02)ex.push([px(tt),py(ceq+(c0-ceq)*Math.exp(-Lr*tt))]);line(c,ex,{col:P.ink,lw:2,dash:[6,4]});
  const nshow=Math.floor(((t%6)/5)*Tm/h)+1;
  let ce=c0,ci=c0;const pe=[[px(0),py(ce)]],pi=[[px(0),py(ci)]];
  for(let k=1;k<=Math.min(nshow,Math.ceil(Tm/h));k++){ce=ce+h*(Pr-Lr*ce);ci=(ci+Pr*h)/(1+Lr*h);pe.push([px(k*h),py(ce)]);pi.push([px(k*h),py(ci)])}
  U.glow(c,s.hl==='ex',()=>line(c,pe,{col:P.coD,lw:2.5}));pe.forEach(p=>dot(c,p[0],p[1],3.5,P.coD));
  U.glow(c,s.hl==='im',()=>line(c,pi,{col:P.tealD,lw:2.5}));pi.forEach(p=>dot(c,p[0],p[1],3.5,P.tealD));
  txt(c,'açık Euler',X+W-4,Y+12,{sz:14,w:700,al:'right',col:P.coD});txt(c,'kapalı, geriye doğru Euler',X+W-4,Y+32,{sz:14,w:700,al:'right',col:P.tealD});txt(c,'tam çözüm',X+W-4,Y+52,{sz:14,al:'right',col:P.mute});
  txt(c,`L·Δt = ${hL<1?fmt(hL,2):fmt(hL,1)}  ${hL>2?', açık yöntem salınıp büyür':hL>1?', açık yöntem salınır ve negatife düşer':''}`,X+10,Y+H+40,{sz:15,w:700,col:hL>1?P.coD:P.ink});
}};

// Düşey koordinatlar
SC.sigma={draw(c,t,dt,s,S){
  const hyb=(s.mode||'sigma')==='hybrid',dzb=s.v.dzb,st=s.v.st;
  const g=x=>360-110*Math.exp(-(((x-230)/70)**2))-60*Math.exp(-(((x-420)/50)**2));const top=40;
  const X0=20,X1=470;
  for(let k=0;k<=14;k++){const e=k/14;const pts=[];for(let x=X0;x<=X1;x+=6){const yt=lerp(g(x),top,e),yh=lerp(g(x),top,e),flat=lerp(360,top,e);const w=hyb?Math.pow(1-e,2.2):1;pts.push([x,lerp(flat,yt,w)])}line(c,pts,{col:k===0?P.ink:P.blueD,lw:k===0?2.5:1.2})}
  c.beginPath();c.moveTo(X0,VH);for(let x=X0;x<=X1;x+=6)c.lineTo(x,g(x));c.lineTo(X1,VH);c.closePath();c.fillStyle=P.mtn2;c.fill();
  txt(c,hyb?'hibrit koordinat, yukarıda basınç yüzeylerine dönüşür':'sigma koordinatı, bütün seviyeler araziyi izler',245,22,{sz:13,al:'center',w:700});
  // ilk 300 m katmanları
  const bx=520,by=40,bh=360,zs=z=>by+bh-z/300*bh;box(c,bx,by,180,bh,P.bg,{r:8,lw:1});
  let z=0,k=0,n200=0;const L=[];while(z<300&&k<40){const d=dzb*st**k;L.push([z,z+d]);if(z+d<=200.0001)n200++;z+=d;k++}
  L.forEach(([a,b],i)=>{if(a<300)box(c,bx+20,zs(Math.min(b,300)),120,zs(a)-zs(Math.min(b,300)),i%2?'rgba(127,179,213,.35)':'rgba(127,179,213,.6)',{r:0,lw:.8})});
  c.save();c.setLineDash([6,4]);line(c,[[bx+10,zs(200)],[bx+170,zs(200)]],{col:P.ink,lw:1.5});line(c,[[bx+10,zs(50)],[bx+170,zs(50)]],{col:P.coD,lw:2});c.restore();
  txt(c,'200 m',bx+172,zs(200),{sz:12,al:'right',bg:P.bg});txt(c,'gece sınır tabakası 50 m',bx+90,zs(50)+14,{sz:11,al:'center',col:P.coD,w:700,bg:P.bg});
  U.glow(c,s.hl==='n',()=>txt(c,`ilk 200 m içinde ${n200} katman`,bx+90,by+bh+22,{sz:15,al:'center',w:700}));
}};

// Sınır ve başlangıç koşulları
SC.bc={draw(c,t,dt,s,S){
  const X=30,Y=30,W=420,H=250;box(c,X,Y,W,H,P.sky,{r:6});box(c,X+190,Y+80,150,110,'rgba(247,220,111,.3)',{r:4,lw:2});
  txt(c,'dış alan, 12 km',X+10,Y+16,{sz:13,w:700});txt(c,'iç alan, 4 km',X+200,Y+96,{sz:13,w:700});
  for(let k=0;k<4;k++){const x=X-20+((t*40+k*110)%(W+40));arrow(c,x,Y+50+k*50,x+36,Y+50+k*50,{col:P.blueD,lw:2.5,hd:7})}
  const ph=(t*.25)%1;c.fillStyle='rgba(118,215,196,.45)';c.fillRect(X,Y,Math.min(W,ph*W*1.3),H);U.box(c,X,Y,W,H,null,{r:6});
  txt(c,'CAMS EAC4 sınır koşulu',X+6,Y+H+18,{sz:13,col:P.tealD,w:700});txt(c,'iç alan sınırı dış alan çıktısından',X+W,Y+H+18,{sz:13,al:'right',col:P.mute});
  arrow(c,X+190,Y+135,X+150,Y+135,{col:P.orD,lw:2,hd:6});
  // ısınma süresi
  const bx=X,by=330,bw=660,bh=90;const days=['24 Kas','25 Kas','26 Kas','27 Kas','28 Kas','29 Kas','30 Kas','1 Ara','2 Ara','3 Ara'];const dx=bw/9;
  line(c,[[bx,by+bh],[bx+bw,by+bh]],{lw:1.5});days.forEach((d,i)=>{line(c,[[bx+i*dx,by+bh],[bx+i*dx,by+bh+5]]);txt(c,d,bx+i*dx,by+bh+16,{sz:11,al:'center',col:P.mute})});
  c.fillStyle='rgba(155,166,178,.25)';c.fillRect(bx,by,7*dx,bh);txt(c,'ısınma süresi, sonuçlardan atılır',bx+8,by+12,{sz:12,w:700});
  const pts=[];for(let x=0;x<=bw;x+=4){const d=x/dx-1;pts.push([bx+x,by+bh-(d<0?0:Math.exp(-d/1.3))*(bh-20)])}line(c,pts.filter(p=>p[0]>=bx+dx),{col:P.coD,lw:2.5});
  txt(c,'başlangıç koşulunun etkisi, temsilî',bx+dx+10,by+30,{sz:12,col:P.coD,w:700});
  line(c,[[bx+7*dx,by-4],[bx+7*dx,by+bh]],{col:P.ink,lw:2});txt(c,'analiz başlangıcı',bx+7*dx+6,by+4,{sz:12,w:700});
  dot(c,bx,by+bh,5,P.blueD);dot(c,bx+dx,by+bh,5,P.tealD);
  // sağ panel
  box(c,480,30,220,250,P.panel,{r:12});txt(c,'giriş sınırı',496,60,{sz:15,w:700});txt(c,'derişim dışarıdan verilir',496,82,{sz:13,col:P.mute});txt(c,'çıkış sınırı',496,122,{sz:15,w:700});txt(c,'sınırda değişmediği varsayılır',496,144,{sz:13,col:P.mute});
  txt(c,'meteoroloji ERA5',496,190,{sz:14,col:P.blueD,w:700});txt(c,'kimya CAMS EAC4',496,214,{sz:14,col:P.tealD,w:700});
}};
}
