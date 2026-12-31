// Bölüm 2 sahneleri
{
const {rng,cl,lerp,ease,eo,fmt,box,txt,arrow,line,dot}=U;
const sky=c=>box(c,0,0,VW,VH,P.sky,{r:14,stroke:null});
const es=T=>6.112*Math.exp(17.67*T/(T+243.5));
const syncBtns=(s,g,val)=>s.sl.querySelectorAll('[data-mode]').forEach(b=>{if((b.dataset.g||'mode')===g){b.classList.toggle('on',b.dataset.mode===val);b.setAttribute('aria-pressed',b.dataset.mode===val)}});

// 19. Katmanlar
SC.layers={draw(c,t,dt,s,S){
  const X=90,W=360,Y=30,H=370,tx=T=>X+(T+90)/120*W,zy=z=>Y+H-z/50*H;
  box(c,0,0,VW,VH,P.bg,{r:14,stroke:null});
  const prof=[[0,15],[11,-56.5],[20,-56.5],[32,-44.5],[47,-2.5],[50,-2.5]];
  c.fillStyle='rgba(127,179,213,.22)';c.fillRect(X,zy(11),W,zy(0)-zy(11));
  c.fillStyle='rgba(247,220,111,.2)';c.fillRect(X,zy(50),W,zy(11)-zy(50));
  c.fillStyle='rgba(118,215,196,.3)';c.fillRect(X,zy(30),W,zy(20)-zy(30));
  c.fillStyle='rgba(236,112,99,.35)';c.fillRect(X,zy(1.2),W,zy(0)-zy(1.2));
  U.axes(c,X,Y,W,H,{xl:'sıcaklık (°C)',yl:'yükseklik (km)'});
  [-80,-40,0].forEach(T=>txt(c,T,tx(T),Y+H+14,{sz:13,al:'center',col:P.mute}));[0,10,20,30,40,50].forEach(z=>txt(c,z,X-8,zy(z),{sz:13,al:'right',col:P.mute}));
  const k=eo(t/3);const pts=[];for(let i=0;i<=100;i++){const z=i/100*50*k;let j=0;while(j<prof.length-2&&prof[j+1][0]<z)j++;const [z0,T0]=prof[j],[z1,T1]=prof[j+1];pts.push([tx(T0+(T1-T0)*(z-z0)/(z1-z0)),zy(z)])}
  line(c,pts,{lw:3.5,col:P.coD});
  c.save();c.setLineDash([7,5]);line(c,[[X,zy(11)],[X+W,zy(11)]],{lw:2});c.restore();
  txt(c,'troposfer',X+8,zy(6.5),{sz:14,w:700});txt(c,'her km 6,5 °C soğur',X+8,zy(4.5),{sz:13,col:P.mute});
  txt(c,'tropopoz',X+8,zy(11)-10,{sz:14,w:700});
  txt(c,'stratosfer',X+8,zy(44),{sz:14,w:700});txt(c,'sıcaklık artar',X+8,zy(41.5),{sz:13,col:P.mute});
  txt(c,'ozon tabakası',X+8,zy(28),{sz:14,w:700,col:P.tealD});
  txt(c,'sınır tabaka',X+8,zy(.6),{sz:13,w:700,col:P.coD});
  // yükselen parsel tropopozda durur
  const ph=(t%6)/6,zp=11*Math.sin(Math.PI*Math.min(1,ph*1.15))**.6;const Tp=15-6.5*zp;
  dot(c,tx(Tp)+40,zy(zp),8,P.or);c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  // stratosferde kalan sülfat
  const r=rng(4);for(let i=0;i<14;i++){dot(c,X+60+r()*260+Math.sin(t*.3+i)*6,zy(18+r()*6),2.5,P.yelD)}
  txt(c,'volkanik sülfat aylarca kalır',X+70,zy(15.4),{sz:13,col:P.yelD,w:700});
  // kütle çubuğu
  const bx=560,bh=330,by=60;box(c,bx,by,50,bh,P.panel,{r:6});const f=.8*eo((t-1)/2);box(c,bx,by+bh-bh*f,50,bh*f,P.blue,{r:6});
  txt(c,'%80',bx+25,by+bh-bh*f/2,{sz:22,w:700,al:'center'});txt(c,'atmosfer kütlesinin',bx+25,by-30,{sz:13,al:'center',col:P.mute});txt(c,'troposferde',bx+25,by-12,{sz:13,al:'center',col:P.mute});
}};

// 20. İdeal gaz kutusu
SC.gas={init(S){const r=rng(13);S.m=[...Array(160)].map(()=>({x:r(),y:r(),a:r()*6.283}));S.hit=[]},draw(c,t,dt,s,S){
  const T=s.v.T,rho=s.v.rho,q=s.v.q/1000;const X0=40,Y0=50,X1=400,Y1=400;
  const N=Math.round(rho*90),nw=Math.round(N*1.61*q*6);
  const sp=Math.sqrt(T/290)*.35;
  U.glow(c,s.hl==='rho',()=>box(c,X0,Y0,X1-X0,Y1-Y0,P.panel,{r:8,lw:2.5}));
  for(let i=0;i<N;i++){const m=S.m[i];m.x+=Math.cos(m.a)*sp*dt;m.y+=Math.sin(m.a)*sp*dt;
    if(m.x<0||m.x>1){m.a=Math.PI-m.a;m.x=cl(m.x,0,1);S.hit.push({x:m.x,y:m.y,a:0})}if(m.y<0||m.y>1){m.a=-m.a;m.y=cl(m.y,0,1);S.hit.push({x:m.x,y:m.y,a:0})}
    const wat=i<nw;dot(c,X0+8+m.x*(X1-X0-16),Y0+8+m.y*(Y1-Y0-16),wat?3.5:5,wat?P.tealD:P.blueD)}
  S.hit=S.hit.filter(h=>(h.a+=dt)<.35);for(const h of S.hit){c.globalAlpha=1-h.a/.35;dot(c,X0+h.x*(X1-X0),Y0+h.y*(Y1-Y0),7,P.co)}c.globalAlpha=1;
  const p=rho*287*T/100,Tv=T*(1+.61*q);
  U.glow(c,s.hl==='p',()=>{box(c,450,60,240,96,P.yel,{r:12})});txt(c,'basınç p',466,84,{sz:15,w:700});txt(c,`${fmt(p,0)} hPa`,466,124,{sz:30,w:700});
  U.glow(c,s.hl==='T',()=>{box(c,450,176,240,70,P.panel,{r:12})});txt(c,`sıcaklık T = ${fmt(T,0)} K`,466,200,{sz:15,w:700});txt(c,`${fmt(T-273.15,0)} °C, ortalama molekül hızı ${T>290?'artar':'azalır'}`,466,226,{sz:13,col:P.mute});
  U.glow(c,s.hl==='Tv',()=>{box(c,450,266,240,70,P.panel,{r:12})});txt(c,`sanal sıcaklık Tv = ${fmt(Tv,1)} K`,466,290,{sz:15,w:700,col:P.tealD});txt(c,`T değerinden ${fmt(Tv-T,2)} K yüksek`,466,316,{sz:13,col:P.mute});
  txt(c,'● hava molekülü',450,366,{sz:14,col:P.blueD,w:700});txt(c,'● su buharı, sayısı abartılmıştır',450,390,{sz:14,col:P.tealD,w:700});
  txt(c,'kırmızı işaretler molekül çarpmalarını gösterir',X0,Y1+22,{sz:13,col:P.mute});
}};

// 21. Hidrostatik denge
SC.hydro={draw(c,t,dt,s,S){
  const X0=70,X1=270,Yb=410,Yt=40,n=10,lh=(Yb-Yt)/n;const r=rng(3);
  let above=0;const ws=[];for(let i=n-1;i>=0;i--){ws[i]=Math.exp(-(i+.5)/n*2.2)}
  const tot=ws.reduce((a,b)=>a+b,0);
  for(let i=0;i<n;i++){const y=Yb-(i+1)*lh;box(c,X0,y,X1-X0,lh,i===3?'rgba(247,220,111,.5)':null,{r:0,lw:1,stroke:P.faint});const cnt=Math.round(ws[i]*40);for(let j=0;j<cnt;j++)dot(c,X0+6+r()*(X1-X0-12),y+4+r()*(lh-8),2.4,P.blueD)}
  U.box(c,X0,Yt,X1-X0,Yb-Yt,null,{r:0,lw:2});
  for(let i=0;i<=n;i+=2){let w=0;for(let j=i;j<n;j++)w+=ws[j];const p=1013*w/tot;line(c,[[X1,Yb-i*lh],[X1+10,Yb-i*lh]]);txt(c,`${fmt(p,0)} hPa`,X1+14,Yb-i*lh,{sz:13,col:P.mute})}
  // dilim kuvvetleri
  const sy=Yb-3.5*lh,bob=Math.sin(t*2)*2*Math.exp(-(t%6));
  U.glow(c,s.hl==='dp',()=>arrow(c,X0-30,sy+lh/2+30+bob,X0-30,sy+bob+2,{col:P.blueD,lw:5}));
  U.glow(c,s.hl==='rg',()=>arrow(c,X0-48,sy-lh/2-26+bob,X0-48,sy-lh+lh+bob-2,{col:P.coD,lw:5}));
  txt(c,'alttan itiş',X0-36,sy+lh/2+46,{sz:13,al:'center',col:P.blueD,w:700});txt(c,'ağırlık',X0-48,sy-lh/2-38,{sz:13,al:'center',col:P.coD,w:700});
  txt(c,'bu dilim',X0+(X1-X0)/2,sy+lh/2,{sz:13,al:'center',w:700});
  // yatak yığını benzetmesi
  const T=t%7,drop=ease(T/1.4);const N=6;let y=Yb;const mx=480,mw=180;
  txt(c,'yatak yığını benzetmesi',mx+mw/2,60,{sz:16,al:'center',w:700});
  const loadExtra=drop;
  for(let i=0;i<N;i++){const load=N-1-i+loadExtra;const th=46/(1+load*.18);y-=th;box(c,mx,y,mw,th,i===0?P.blue:'rgba(127,179,213,.6)',{r:8});txt(c,`${fmt(load,0)} yatak üstünde`,mx+mw/2,y+th/2,{sz:12,al:'center'})}
  const yN=lerp(80,y-30,drop);box(c,mx,yN,mw,30,P.yel,{r:8});txt(c,'yeni yatak',mx+mw/2,yN+15,{sz:12,al:'center',w:700});
  txt(c,'en alttaki katman en çok sıkışır',mx+mw/2,Yb+22,{sz:13,al:'center',col:P.mute});
}};

// 22. Basıncın üstel azalması
SC.pz={draw(c,t,dt,s,S){
  const T=s.v.T,zm=s.v.z;const Hs=287*T/9.81;const X=80,W=420,Y=30,H=370,zmax=16000;
  const px=p=>X+p/1050*W,zy=z=>Y+H-z/zmax*H;
  U.axes(c,X,Y,W,H,{xl:'basınç (hPa)',yl:'yükseklik (km)'});
  [0,250,500,750,1000].forEach(p=>txt(c,p,px(p),Y+H+14,{sz:13,al:'center',col:P.mute}));[0,4,8,12,16].forEach(z=>txt(c,z,X-8,zy(z*1000),{sz:13,al:'right',col:P.mute}));
  const pts=[];for(let z=0;z<=zmax;z+=100)pts.push([px(1013*Math.exp(-z/Hs)),zy(z)]);
  const k=eo(t/2);line(c,pts.slice(0,Math.max(2,Math.round(pts.length*k))),{lw:3.5,col:P.blueD});
  const pH=1013/Math.E;c.save();c.setLineDash([4,4]);U.glow(c,s.hl==='Hs',()=>line(c,[[X,zy(Hs)],[px(pH),zy(Hs)],[px(pH),Y+H]],{col:P.tealD,lw:2}));c.restore();
  txt(c,`Hs = ${fmt(Hs/1000,1)} km, burada basınç 1/e ≈ %37`,px(pH)+8,zy(Hs)-14,{sz:14,col:P.tealD,w:700});
  const pz=1013*Math.exp(-zm/Hs);dot(c,px(pz),zy(zm),7,P.or);c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  txt(c,`${fmt(zm,0)} m → ${fmt(pz,0)} hPa`,px(pz)+12,zy(zm)-12,{sz:16,w:700,bg:P.bg});
  const f=pz/1013;box(c,540,60,160,170,P.panel,{r:12});
  txt(c,'aynı ppb için',556,84,{sz:14,col:P.mute});txt(c,'kütle derişimi',556,104,{sz:14,col:P.mute});
  txt(c,`%${fmt((1-f)*100,0)} düşük`,556,140,{sz:24,w:700,col:P.coD});
  box(c,556,170,128,14,P.faint,{r:7,stroke:null});box(c,556,170,128*f,14,P.or,{r:7,stroke:null});txt(c,'deniz seviyesine göre',556,206,{sz:13,col:P.mute});
}};

// 23. Adyabatik soğuma
SC.adiab={init(S){S.r=rng(5);S.g=[...Array(40)].map(()=>[S.r()*6.28,Math.sqrt(S.r()),S.r()*6.28])},draw(c,t,dt,s,S){
  const T0=s.v.T0,moist=(s.m.mode||'dry')==='wet';const X=70,Yb=410,Yt=50,zmax=3,zy=z=>Yb-z/zmax*(Yb-Yt);
  const ph=(t%10)/10,z=zmax*Math.sin(Math.PI*ph)**2;
  const lcl=moist?.6:99;const T=z<lcl?T0-9.8*z:T0-9.8*lcl-6*(z-lcl);
  const p=1013*Math.exp(-z*1000/8000);const R=34*Math.pow((T+273)/(T0+273)*1013/p,1/3);
  line(c,[[X,Yt],[X,Yb]],{lw:1.5});for(let k=0;k<=zmax;k++){line(c,[[X-6,zy(k)],[X,zy(k)]]);txt(c,`${k} km`,X-10,zy(k),{sz:13,al:'right',col:P.mute})}
  line(c,[[X,Yb],[680,Yb]],{lw:2});
  const cx=240,cy=zy(z);
  // genişleme okları
  if(Math.cos(2*Math.PI*ph)<.95&&ph<.5)for(let i=0;i<8;i++){const a=i/8*6.283;arrow(c,cx+Math.cos(a)*(R+2),cy+Math.sin(a)*(R+2),cx+Math.cos(a)*(R+14),cy+Math.sin(a)*(R+14),{col:P.mute,lw:1.5,hd:5})}
  c.beginPath();c.arc(cx,cy,R,0,7);c.fillStyle=U.tcol((T+20)/50);c.fill();c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  const sp=Math.sqrt((T+273)/300);for(const [a,rr,ph2] of S.g){const aa=a+t*sp*1.5;dot(c,cx+Math.cos(aa+ph2)*rr*R*.8,cy+Math.sin(aa*1.3)*rr*R*.8,2,P.ink)}
  if(z>lcl){for(let i=0;i<12;i++){const a=i*2.4;dot(c,cx+Math.cos(a)*R*.55,cy+Math.sin(a*1.7)*R*.55,3.5,P.snow)}txt(c,'yoğuşma, gizli ısı açığa çıkar',cx+R+16,cy+22,{sz:13,col:P.tealD,w:700})}
  txt(c,'parsel',cx,cy-R-14,{sz:14,al:'center',w:700});
  // termometre
  const tx=520;box(c,tx,80,26,280,P.panel,{r:13});const f=cl((T+25)/60);box(c,tx+5,80+275-270*f,16,270*f,U.tcol((T+20)/50),{r:8,stroke:null});dot(c,tx+13,370,18,U.tcol((T+20)/50));c.lineWidth=1.5;c.stroke();
  txt(c,`${fmt(T,1)} °C`,tx+40,80+275-270*f,{sz:20,w:700});
  txt(c,`${fmt(z,2)} km yükseklikte`,tx+40,80+275-270*f+24,{sz:13,col:P.mute});
  U.glow(c,s.hl==='G',()=>txt(c,moist&&z>lcl?'nemli parsel her km yaklaşık 6 °C soğur':'kuru parsel her km 9,8 °C soğur',cx,Yb+24,{sz:15,al:'center',w:700,col:P.blueD}));
}};

// 24. Potansiyel sıcaklık
SC.theta={draw(c,t,dt,s,S){
  const pB=s.v.pB,TB=s.v.TB,TA=s.v.TA;const th=(T,p)=>(T+273.15)*Math.pow(1000/p,.286);
  const thA=th(TA,1000),thB=th(TB,pB);const zy=p=>400-(1000-p)/500*320;
  const T=t%10,u=ease((T-1.5)/3.5);
  line(c,[[40,400],[680,400]],{lw:2});txt(c,'1000 hPa',44,416,{sz:13,col:P.mute});
  // asansör boşluğu
  box(c,330,zy(pB)-40,90,400-zy(pB)+40,null,{r:6,lw:1.2,stroke:P.faint});
  const pNow=lerp(pB,1000,u),TNow=th(TB,pB)*Math.pow(pNow/1000,.286)-273.15;
  const yB=zy(pNow);
  const par=(x,y,Tc,lab)=>{c.beginPath();c.arc(x,y,30,0,7);c.fillStyle=U.tcol((Tc+25)/55);c.fill();c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();txt(c,lab,x,y,{sz:18,w:700,al:'center'})};
  par(160,370,TA,'A');par(375,yB-30,TNow,'B');
  txt(c,`A: ${fmt(TA,1)} °C`,160,318,{sz:15,al:'center',w:700});
  txt(c,`B: ${fmt(TNow,1)} °C`,440,yB-40,{sz:15,w:700});txt(c,`${fmt(pNow,0)} hPa`,440,yB-18,{sz:13,col:P.mute});
  if(u<.02)txt(c,'B bulunduğu seviyede daha soğuk',440,yB+6,{sz:13,col:P.mute});
  if(u>.98){const d=thB-thA;txt(c,d>0?'θ_B > θ_A, potansiyel sıcaklık yükseklikle artıyor, atmosfer kararlı':d<0?'θ_B < θ_A, potansiyel sıcaklık yükseklikle azalıyor, atmosfer kararsız':'θ_B = θ_A, atmosfer nötr',360,40,{sz:15,al:'center',w:700,bg:P.bg})}
  U.glow(c,s.hl==='th',()=>{box(c,520,150,180,110,P.panel,{r:12})});
  txt(c,`θ_A = ${fmt(thA,1)} K`,536,180,{sz:16,w:700});txt(c,`θ_B = ${fmt(thB,1)} K`,536,210,{sz:16,w:700,col:P.orD});txt(c,'adyabatik süreçte θ korunur',536,240,{sz:13,col:P.mute});
}};

// 25. Kararlılık
SC.stab={init(S){S.z=80;S.w=0;S.t=0},draw(c,t,dt,s,S){
  const G=s.v.G;const dth=(G+9.8)/1000,N2=9.81/280*dth;
  if(s.act==='push'){s.act=null;S.z=80;S.w=0;S.t=0}
  S.t+=dt;if(S.t>9){S.z=80;S.w=0;S.t=0}
  const kv=230;for(let i=0;i<4;i++){const h=dt/4;S.w+=-N2*kv*kv*S.z*h;S.w*=1-.15*h;S.z+=S.w*h;}
  if(Math.abs(S.z)>250){S.z=Math.sign(S.z)*250;S.w=0}
  // profil grafiği
  const X=60,W=260,Y=40,H=340,z0=500,tx=T=>X+W/2+T*7,zy=z=>Y+H-z/1000*H;
  U.axes(c,X,Y,W,H,{xl:'sıcaklık',yl:'yükseklik (m)'});
  [0,500,1000].forEach(z=>txt(c,z,X-8,zy(z),{sz:13,al:'right',col:P.mute}));
  const Te=z=>G*(z-z0)/1000;
  U.glow(c,s.hl==='G',()=>line(c,[[tx(Te(0)),zy(0)],[tx(Te(1000)),zy(1000)]],{lw:3.5,col:P.ink}));
  c.save();c.setLineDash([6,5]);line(c,[[tx(9.8*z0/1000),zy(0)],[tx(-9.8*(1000-z0)/1000),zy(1000)]],{lw:2,col:P.orD});c.restore();
  txt(c,'çevre havası',tx(Te(1000))+8,zy(960),{sz:13,w:700});txt(c,'parselin yolu, −9,8 K/km',X+6,zy(60),{sz:13,col:P.orD,w:700});
  const zp=z0+S.z,Tp=-9.8*S.z/1000,Tenv=Te(zp);
  dot(c,tx(Tp),zy(zp),6,P.or);
  // sütun ve parsel
  const cx=470,cw=160;for(let i=0;i<20;i++){const z=i*50;box(c,cx-cw/2,zy(z+50),cw,zy(z)-zy(z+50)+.5,U.tcol(.5+Te(z+25)/16),{r:0,stroke:null})}
  U.box(c,cx-cw/2,zy(1000),cw,H,null,{r:0});
  c.save();c.setLineDash([3,4]);line(c,[[cx-cw/2-10,zy(z0)],[cx+cw/2+10,zy(z0)]],{col:P.ink,lw:1});c.restore();txt(c,'başlangıç',cx+cw/2+14,zy(z0),{sz:13,col:P.mute});
  c.beginPath();c.arc(cx,zy(zp),20,0,7);c.fillStyle=U.tcol(.5+Tp/16);c.fill();c.lineWidth=2;c.strokeStyle=P.ink;c.stroke();
  const d=Tp-Tenv;txt(c,Math.abs(d)<.05?'çevresiyle aynı':d>0?'çevresinden sıcak, yükselir':'çevresinden soğuk, iner',cx,zy(zp)-32,{sz:13,al:'center',w:700,bg:P.bg});
  const st=N2>1e-6?'kararlı':N2<-1e-6?'kararsız':'nötr';
  s.set('#st-s',st);s.set('#st-n2',U.sci(N2)+' s⁻²');s.set('#st-p',N2>1e-6?`${fmt(2*Math.PI/Math.sqrt(N2)/60,1)} dakika`:'salınım yok');
}};

// 26. Duman biçimleri
SC.plume={init(S){const r=rng(17);S.n=[...Array(260)].map(()=>[r()*2-1+(r()*2-1),r()*6.28,r()])},draw(c,t,dt,s,S){
  const m=s.mode||'kararsiz';const x0=120,y0=250,gy=400,lid=170;
  sky(c);line(c,[[0,gy],[VW,gy]],{lw:2});c.fillStyle=P.ground;c.fillRect(0,gy,VW,VH-gy);
  if(m==='inv'){c.save();c.setLineDash([9,7]);line(c,[[0,lid],[VW,lid]],{col:P.co,lw:2.5});c.restore();txt(c,'inversiyon kapağı',VW-14,lid-14,{sz:14,al:'right',col:P.coD,w:700})}
  const life=7;
  S.n.forEach(([n,ph,f],i)=>{const age=((t-i*life/260)%life+life)%life;const x=x0+age*85;if(x>VW)return;let y;
    if(m==='kararsiz')y=y0+Math.sin((x-x0)/70-t*.8+f*.6)*Math.min(90,age*40)+n*age*6;
    else if(m==='notr')y=y0+n*age*11;
    else if(m==='kararli')y=y0+n*age*2.2;
    else{y=y0-Math.min(age*30,y0-lid-8)+n*age*16;if(y<lid+4)y=2*(lid+4)-y;}
    if(y>gy-3)y=2*(gy-3)-y;
    c.globalAlpha=Math.max(0,.75-age/life*.6);dot(c,x,y,3,P.smoke)});c.globalAlpha=1;
  U.chimney(c,x0,gy,gy-y0,16);
  for(let i=0;i<3;i++){const x=(t*70+i*240)%760-40;arrow(c,x,60,x+46,60,{col:P.blueD,lw:2.5,hd:8})}
  // küçük profil
  const bx=590,by=230,bw=100,bh=150;box(c,bx,by,bw,bh,P.bg,{r:8,lw:1});
  const prof={kararsiz:[[30,bh-10],[85,10]],notr:[[45,bh-10],[75,10]],kararli:[[55,bh-10],[65,10]],inv:[[50,bh-10],[40,bh*.55],[75,bh*.4],[85,10]]}[m];
  line(c,prof.map(([a,b])=>[bx+a,by+b]),{lw:2.5,col:P.coD});c.save();c.setLineDash([3,3]);line(c,[[bx+38,by+bh-10],[bx+78,by+10]],{lw:1.2,col:P.mute});c.restore();
  txt(c,'sıcaklık profili',bx+bw/2,by+bh+16,{sz:12,al:'center',col:P.mute});
  const cap={kararsiz:'Kararsız atmosfer, güçlü düşey karışım ve geniş salınımlar',notr:'Nötr atmosfer, koni biçiminde genişleme',kararli:'Kararlı atmosfer, bastırılmış düşey karışım',inv:'İnversiyon, tabakanın altında birikim'}[m];
  txt(c,cap,360,30,{sz:16,al:'center',w:700,bg:P.bg});
}};

// 27. İnversiyon türleri
SC.inv={init(S){S.r=rng(29)},draw(c,t,dt,s,S){
  if(s.auto!==false){const m=['rad','sub','front','pool'][Math.floor(t/6)%4];if(m!==s.mode){s.mode=m;syncBtns(s,'mode',m)}}
  const m=s.mode||'rad';const T=t%6;sky(c);const gy=400;
  const prof=pts=>{const bx=570,by=60,bw=130,bh=300;box(c,bx,by,bw,bh,P.bg,{r:8,lw:1});line(c,pts.map(([a,b])=>[bx+a*bw,by+bh-b*bh]),{lw:3,col:P.coD});txt(c,'sıcaklık →',bx+bw-6,by+bh+16,{sz:12,al:'right',col:P.mute});txt(c,'↑ yükseklik',bx+4,by-12,{sz:12,col:P.mute})};
  if(m==='rad'){line(c,[[0,gy],[550,gy]],{lw:2});c.fillStyle=P.snow;c.fillRect(0,gy,550,VH-gy);U.moon(c,470,70,20);
    for(let i=0;i<6;i++){const x=40+i*85,y=gy-((T*50+i*30)%200);c.beginPath();for(let k=0;k<30;k++)c.lineTo(x+Math.sin(k*.6)*5,y-k*1.6);c.strokeStyle=P.coD;c.lineWidth=2;c.stroke()}
    const h=lerp(20,110,ease(T/5));c.fillStyle='rgba(127,179,213,.45)';c.fillRect(0,gy-h,550,h);txt(c,'yere değen hava soğur',20,gy-h-14,{sz:14,w:700,col:P.blueD});
    txt(c,'açık gece, yer uzun dalga ışınımla soğur',275,40,{sz:16,al:'center',w:700});prof([[.2,0],[.6,.3],[.7,1]])}
  if(m==='sub'){line(c,[[0,gy],[550,gy]],{lw:2});txt(c,'Y',275,60,{sz:40,al:'center',w:700,col:P.blueD});txt(c,'yüksek basınç',275,92,{sz:14,al:'center',col:P.mute});
    for(let i=0;i<5;i++){const x=60+i*105,y=110+((T*40+i*20)%90);arrow(c,x,y,x,y+40,{col:P.blueD,lw:4})}
    c.fillStyle='rgba(240,178,122,.5)';const y0=lerp(270,220,ease(T/4));c.fillRect(0,y0,550,40);txt(c,'çöken hava sıkışır ve ısınır',20,y0-14,{sz:14,w:700,col:P.orD});
    txt(c,'antisiklon, günlerce sürebilir',275,gy-20,{sz:14,al:'center',col:P.mute});prof([[.3,0],[.15,.45],[.6,.58],[.5,1]])}
  if(m==='front'){line(c,[[0,gy],[550,gy]],{lw:2});c.beginPath();c.moveTo(0,gy);c.lineTo(0,220);c.lineTo(550,gy-20);c.lineTo(550,gy);c.closePath();c.fillStyle='rgba(127,179,213,.6)';c.fill();c.stroke();
    txt(c,'soğuk hava kütlesi',60,gy-40,{sz:15,w:700,col:P.blueD});c.fillStyle='rgba(240,178,122,.35)';c.fillRect(0,60,550,160);
    for(let i=0;i<4;i++){const u=((T/6+i/4)%1);const x=lerp(560,40,u),y=lerp(gy-30,215,u)-20;arrow(c,x,y,x-50,y-14,{col:P.orD,lw:4})}
    txt(c,'sıcak hava soğuğun üstüne kayar',280,90,{sz:16,al:'center',w:700});prof([[.2,0],[.15,.35],[.6,.45],[.45,1]])}
  if(m==='pool'){const g=x=>U.valley(x,gy,200,.22,5);c.save();c.beginPath();c.rect(0,0,550,VH);c.clip();
    const lvl=lerp(gy,gy-90,ease(T/5));c.fillStyle='rgba(127,179,213,.55)';c.fillRect(0,lvl,550,gy-lvl+5);
    const ps=[];for(let i=0;i<5;i++)U.house(c,215+i*24,gy,.8);
    U.drawValley(c,{fn:g,fill:P.mtn2});
    for(const side of [-1,1])for(let i=0;i<3;i++){const u=((T/3+i/3)%1);const x0=275+side*250,x1=275+side*80;const x=lerp(x0,x1,u);arrow(c,x,g(x)-8,x-side*30,g(x-side*30)-8,{col:P.blueD,lw:3.5})}
    for(let i=0;i<30;i++){const r=S.r;dot(c,220+((i*37)%110)+Math.sin(t+i)*4,lvl+8+((i*53)%Math.max(10,gy-lvl-14)),2.5,P.smoke)}
    c.restore();txt(c,'yamaçtan inen soğuk hava ovada birikir',275,40,{sz:16,al:'center',w:700});txt(c,'duman bu havuzda hapsolur',275,66,{sz:14,al:'center',col:P.mute});prof([[.2,0],[.6,.35],[.5,1]])}
}};

// 28. Magnus
SC.magnus={init(S){const r=rng(31);S.m=[...Array(120)].map(()=>[r(),r(),r()*6.28])},draw(c,t,dt,s,S){
  const T=s.v.T,e=s.v.e;const X=70,W=380,Y=40,H=350,tx=v=>X+(v+20)/55*W,ey=v=>Y+H-v/60*H;
  U.axes(c,X,Y,W,H,{xl:'sıcaklık (°C)',yl:'doyma buhar basıncı (hPa)'});
  [-20,0,20].forEach(v=>txt(c,v,tx(v),Y+H+14,{sz:13,al:'center',col:P.mute}));[0,20,40,60].forEach(v=>txt(c,v,X-8,ey(v),{sz:13,al:'right',col:P.mute}));
  c.fillStyle='rgba(118,215,196,.18)';c.beginPath();c.moveTo(tx(-20),ey(0));for(let v=-20;v<=35;v+=.5)c.lineTo(tx(v),ey(Math.min(60,es(v))));c.lineTo(tx(35),ey(0));c.fill();
  const pts=[];for(let v=-20;v<=35;v+=.5)pts.push([tx(v),ey(Math.min(60,es(v)))]);U.glow(c,s.hl==='es',()=>line(c,pts,{lw:3.5,col:P.tealD}));
  txt(c,'eğrinin altı doymamış hava',tx(14),ey(4),{sz:12,col:P.tealD});
  c.save();c.setLineDash([6,5]);line(c,[[X,ey(e)],[X+W,ey(e)]],{col:P.blueD,lw:2});c.restore();
  const Td=243.5*Math.log(e/6.112)/(17.67-Math.log(e/6.112));
  dot(c,tx(Td),ey(e),5,P.blueD);txt(c,`çiy noktası ${fmt(Td,1)} °C`,tx(Td)-8,ey(e)-14,{sz:13,al:'right',col:P.blueD,w:700});
  const sat=es(T),RH=Math.min(1.2,e/sat);
  line(c,[[tx(T),ey(0)],[tx(T),ey(Math.min(60,sat))]],{col:P.orD,lw:2});dot(c,tx(T),ey(Math.min(60,sat)),6,P.orD);
  txt(c,`e_s(${fmt(T,0)} °C) = ${fmt(sat,1)} hPa`,tx(T)+8,ey(Math.min(60,sat))-12,{sz:13,w:700,col:P.orD,bg:P.bg});
  // kavanoz
  const jx=490,jy=70,jw=200,jh=250;box(c,jx,jy,jw,jh,P.panel,{r:18,lw:2});
  const nv=Math.round(e*3);for(let i=0;i<nv;i++){const [a,b,ph]=S.m[i%120];dot(c,jx+10+((a+t*.05*Math.cos(ph))%1+1)%1*(jw-20),jy+10+((b+t*.04*Math.sin(ph))%1+1)%1*(jh-20),2.5,P.tealD)}
  if(RH>=1){const fg=Math.min(1,(RH-1)*8+.3);c.globalAlpha=.5*fg;box(c,jx,jy,jw,jh,P.snow,{r:18,stroke:null});c.globalAlpha=1;txt(c,'sis',jx+jw/2,jy+jh/2,{sz:26,w:700,al:'center',col:P.mute})}
  const gr=8*Math.pow(1/Math.max(.05,1-Math.min(.97,RH)),1/3);c.beginPath();c.arc(jx+jw/2,jy+jh-50,gr,0,7);c.fillStyle='rgba(118,215,196,.5)';c.fill();c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();dot(c,jx+jw/2,jy+jh-50,5,P.ink);
  txt(c,'nem çeken parçacık',jx+jw/2,jy+jh-50+gr+14,{sz:12,al:'center',col:P.mute});
  U.glow(c,s.hl==='RH',()=>txt(c,`bağıl nem %${fmt(Math.min(100,RH*100),0)}`,jx+jw/2,jy+jh+26,{sz:20,w:700,al:'center'}));
}};

// 29. Coriolis
SC.corio={draw(c,t,dt,s,S){
  const rot=(s.mode||'in')==='rot';const cx=200,cy=225,R=165,om=2*Math.PI/14;
  const T=t%4.5,launch=t-T,vb=R/3.2,tt=Math.min(T,3.2);
  const ang=rot?0:-om*t;
  c.save();c.translate(cx,cy);c.rotate(ang);c.beginPath();c.arc(0,0,R,0,7);c.fillStyle=P.panel;c.fill();c.lineWidth=2;c.strokeStyle=P.ink;c.stroke();
  for(let i=0;i<8;i++){const a=i/8*6.283;line(c,[[0,0],[Math.cos(a)*R,Math.sin(a)*R]],{col:P.faint,lw:1})}
  const a0=om*launch;dot(c,Math.cos(a0)*(R-10),Math.sin(a0)*(R-10),8,P.co);
  const path=[];for(let k=0;k<=50;k++){const q=k/50*tt,rr=vb*q,th=om*(launch+q);path.push([Math.cos(th)*rr,Math.sin(th)*rr])}
  line(c,path,{col:P.orD,lw:3});c.restore();
  let bx,by;if(rot){const th=om*(launch+tt);bx=cx+Math.cos(th)*vb*tt;by=cy+Math.sin(th)*vb*tt}else{bx=cx+vb*tt;by=cy;c.save();c.setLineDash([5,5]);line(c,[[cx,cy],[cx+R,cy]],{col:P.mute,lw:1.5});c.restore()}
  dot(c,bx,by,9,P.or);c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  txt(c,rot?'dönen çerçeve, top sağa sapar':'durağan çerçeve, top doğrusal yol izler',cx,30,{sz:15,al:'center',w:700});
  txt(c,'kırmızı nokta hedef, turuncu iz tabla üzerindeki yol',cx,cy+R+26,{sz:13,al:'center',col:P.mute});
  // küre ve enlem
  const phi=s.v.phi,gx=570,gy=190,gr=100;c.beginPath();c.arc(gx,gy,gr,0,7);c.fillStyle='rgba(127,179,213,.35)';c.fill();c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  line(c,[[gx-gr,gy],[gx+gr,gy]],{col:P.mute,lw:1});
  const yl=gy-Math.sin(phi*Math.PI/180)*gr,xl=Math.cos(phi*Math.PI/180)*gr;U.glow(c,s.hl==='phi',()=>line(c,[[gx-xl,yl],[gx+xl,yl]],{col:P.coD,lw:3}));
  arrow(c,gx,gy+gr+14,gx,gy-gr-20,{lw:1.5,hd:7});txt(c,'dönme ekseni',gx+8,gy-gr-14,{sz:12,col:P.mute});
  const f=2*7.292e-5*Math.sin(phi*Math.PI/180);
  txt(c,`enlem ${fmt(phi,0)}°`,gx,gy+gr+36,{sz:15,al:'center',w:700});
  U.glow(c,s.hl==='f',()=>txt(c,`f = ${U.sci(f)} s⁻¹`,gx,gy+gr+60,{sz:17,al:'center',w:700,col:P.coD}));
  box(c,gx-80,gy+gr+80,160,12,P.faint,{r:6,stroke:null});box(c,gx-80,gy+gr+80,160*Math.abs(Math.sin(phi*Math.PI/180)),12,P.co,{r:6,stroke:null});
}};

// 30. Jeostrofik rüzgâr
SC.geo={init(S){S.x=0;S.y=0;S.u=0;S.v=0;S.tr=[];S.t=0},draw(c,t,dt,s,S){
  const r=s.v.r;const sc=70,ox=60,oy=240,G=1,f=1;
  S.t+=dt;if(S.t>14||ox+S.x*sc>VW-20){S.x=0;S.y=0;S.u=0;S.v=0;S.tr=[];S.t=0}
  for(let i=0;i<6;i++){const h=dt*1.1/6;const du=f*S.v-r*S.u,dv=G-f*S.u-r*S.v;S.u+=du*h;S.v+=dv*h;S.x+=S.u*h;S.y+=S.v*h}
  S.tr.push([ox+S.x*sc,oy-S.y*sc]);if(S.tr.length>800)S.tr.shift();
  [60,140,220,300,380].forEach((y,i)=>{line(c,[[20,y],[700,y]],{col:P.blue,lw:2});txt(c,`${1000+i*4} hPa`,24,y-10,{sz:12,col:P.blueD})});
  txt(c,'A',680,40,{sz:26,w:700,col:P.coD,al:'right'});txt(c,'alçak basınç',640,40,{sz:13,al:'right',col:P.mute});
  txt(c,'Y',680,418,{sz:26,w:700,col:P.blueD,al:'right'});txt(c,'yüksek basınç',640,418,{sz:13,al:'right',col:P.mute});
  line(c,S.tr,{col:P.orD,lw:2.5});
  const px=ox+S.x*sc,py=oy-S.y*sc,k=55;
  U.glow(c,s.hl==='pg',()=>arrow(c,px,py,px,py-G*k,{col:P.blueD,lw:4}));
  U.glow(c,s.hl==='f',()=>arrow(c,px,py,px+f*S.v*k,py+f*S.u*k,{col:P.coD,lw:4}));
  if(r>.01)arrow(c,px,py,px-r*S.u*k,py+r*S.v*k,{col:P.mute,lw:3});
  dot(c,px,py,9,P.yel);c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  const ang=Math.atan2(r,f)*180/Math.PI;
  txt(c,r<.01?'sürtünmesiz durumda rüzgâr izobarlara paraleldir':`sürtünmeli durumda rüzgâr izobarlarla yaklaşık ${fmt(ang,0)}° açı yapar`,360,440,{sz:15,al:'center',w:700,bg:P.bg});
  txt(c,'mavi ok basınç gradyanı',470,100,{sz:13,col:P.blueD,w:700,bg:P.bg});txt(c,'kırmızı ok Coriolis',470,120,{sz:13,col:P.coD,w:700,bg:P.bg});if(r>.01)txt(c,'gri ok sürtünme',470,140,{sz:13,col:P.mute,w:700,bg:P.bg});
}};

// 31. Vadi rüzgârları
SC.valwind={init(S){S.d=0},draw(c,t,dt,s,S){
  if(s.auto!==false){const m=Math.floor(t/7)%2?'gece':'gunduz';if(m!==s.mode){s.mode=m;syncBtns(s,'mode',m)}}
  const day=(s.mode||'gunduz')==='gunduz';S.d=lerp(S.d,day?1:0,Math.min(1,dt*1.5));const d=S.d;
  box(c,0,0,VW,VH,d>.5?P.sky:P.sky2,{r:14,stroke:null});
  if(d>.5)U.sun(c,600,70,22,t);else U.moon(c,600,70,20);
  const g=x=>U.valley(x,400,220,.3,9);
  const lvl=lerp(400-70,400,d);
  U.drawValley(c,{fn:g,fill:d>.5?P.ground:P.mtn2});
  if(d<.6){c.save();c.beginPath();for(let x=0;x<=VW;x+=6){const y=Math.max(lvl,g(x));x?c.lineTo(x,y):c.moveTo(x,y)}c.lineTo(VW,lvl);c.lineTo(0,lvl);c.closePath();c.fillStyle=`rgba(127,179,213,${.6*(1-d)})`;c.fill();c.restore()}
  for(const side of [-1,1])for(let i=0;i<3;i++){const u=((t*.25+i/3)%1);const xa=360+side*300,xb=360+side*110;const x=day?lerp(xb,xa,u):lerp(xa,xb,u);const x2=x+(day?side:-side)*34;arrow(c,x,g(x)-10,x2,g(x2)-10,{col:day?P.orD:P.blueD,lw:3.5})}
  for(let i=0;i<6;i++)U.house(c,300+i*22,g(300+i*22),.8);
  for(const x of [170,550])U.house(c,x,g(x),.75);
  const r=rng(7);for(let i=0;i<40;i++){const a=r(),b=r();let x,y;if(day){x=360+(a-.5)*200+Math.sin(t+i)*5;y=lerp(g(x)-20,180,b)}else{x=320+a*90+Math.sin(t+i)*5;y=lerp(400-8,lvl+6,b)}c.globalAlpha=.6;dot(c,x,y,2.6,P.smoke)}c.globalAlpha=1;
  txt(c,day?'Gündüz, ısınan yamaçlarda anabatik akış':'Gece, soğuyan yamaçlarda katabatik akış ve ova tabanında birikim',360,36,{sz:15,al:'center',w:700,bg:P.bg});
}};

// 32. Işınım dengesi
SC.rad={draw(c,t,dt,s,S){
  const day=(s.m.mode||'gun')==='gun',snow=(s.m.yz||'cayir')==='kar',cloud=(s.m.bl||'acik')==='bulut';
  const Sd=day?(cloud?250:500):0,a=snow?.8:.2,Ld=cloud?265:220,Ts=day?278:265,up=.97*5.67e-8*Ts**4;
  const Rn=(1-a)*Sd+Ld-up;S.Rn=lerp(S.Rn??Rn,Rn,Math.min(1,dt*3));
  box(c,0,0,VW,VH,day?P.sky:P.sky2,{r:14,stroke:null});
  const gy=350;c.fillStyle=snow?P.snow:P.ground;c.fillRect(0,gy,VW,VH-gy);line(c,[[0,gy],[VW,gy]],{lw:2});
  if(day)U.sun(c,90,70,24,t);else U.moon(c,90,70,20);
  if(cloud){for(let i=0;i<3;i++){c.beginPath();c.ellipse(260+i*150,80,70,26,0,0,7);c.fillStyle=P.panel;c.fill();c.strokeStyle=P.ink;c.lineWidth=1.3;c.stroke()}}
  const w=v=>1+v/22;const mv=(t*.8)%1;
  const A=(x1,y1,x2,y2,v,col,lab,k)=>{if(v<1)return;U.glow(c,s.hl===k,()=>arrow(c,x1,y1,x2,y2,{col,lw:w(v),hd:12}));txt(c,`${lab} ${fmt(v,0)}`,(x1+x2)/2+16,(y1+y2)/2,{sz:14,w:700,col,bg:day?P.sky:P.sky2})};
  A(130,110,200,gy-6,Sd,P.yelD,'S↓','S');A(230,gy-6,300,150,a*Sd,P.yelD,'αS↓','a');
  A(420,130,420,gy-6,Ld,P.coD,'L↓','L');A(560,gy-6,560,130,up,P.orD,'εσTs⁴','E');
  const pos=S.Rn>0;box(c,24,gy+20,300,64,pos?P.yel:P.blue,{r:12});
  txt(c,`net ışınım Rn = ${fmt(S.Rn,0)} W/m²`,40,gy+44,{sz:18,w:700});txt(c,pos?'yüzey ısınır, sınır tabaka büyür':'yüzey soğur, inversiyon oluşur',40,gy+68,{sz:14});
  txt(c,'temsilî değerler, kış koşulları',VW-16,VH-14,{sz:12,al:'right',col:P.mute});
  if(!pos){c.fillStyle='rgba(127,179,213,.35)';c.fillRect(340,gy-40,380,40)}
  else{for(let i=0;i<4;i++){const x=380+i*80,y=gy-((t*40+i*25)%120);c.beginPath();for(let k=0;k<20;k++)c.lineTo(x+Math.sin(k*.7+t)*5,y-k*2);c.strokeStyle=P.orD;c.lineWidth=2;c.stroke()}}
}};
}
