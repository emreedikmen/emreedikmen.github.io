// Bölüm 3 sahneleri: sınır tabaka ve türbülans
// BOLU: WRF 4 km Bolu istasyon hücresi, 13-16 Aralık 2021, saatlik, ilk değer 13 Aralık 00 UTC (yerel saat = UTC+3)
const BOLU={"pbl":[730,728,744,699,729,124,90,32,572,1077,1302,1082,362,363,203,186,170,178,29,49,51,69,57,57,57,31,35,30,30,56,90,137,295,357,350,278,264,307,238,193,219,159,225,190,202,153,156,199,164,200,187,176,201,90,64,270,412,352,502,477,511,483,345,289,339,266,215,231,210,212,153,133,211,267,120,97,270,312,271,294,339,422,376,389,421,416,304,171,259,267,253,161,152,168,56,670],"t2":[10.2,10.0,9.7,9.5,9.3,9.2,9.7,11.1,12.1,13.3,13.7,13.6,10.4,9.4,8.8,8.4,8.9,8.9,8.4,8.3,7.7,8.2,7.8,7.5,7.0,6.8,7.0,6.6,6.7,7.2,6.7,7.4,8.3,9.0,9.5,9.1,8.7,9.0,8.8,8.7,7.7,7.5,7.6,7.2,7.1,6.9,6.8,6.7,6.1,5.8,5.7,5.5,5.3,5.4,6.1,6.7,6.8,6.6,6.8,6.5,6.1,4.9,4.2,3.6,3.3,3.0,2.8,2.5,2.1,2.1,2.2,2.2,2.3,2.1,1.8,1.6,1.5,1.5,1.4,1.7,2.1,2.7,3.0,3.3,3.5,3.4,3.1,2.5,2.0,1.5,1.2,1.1,1.4,1.4,1.2,1.5],"ws":[3.42,3.82,3.65,3.54,3.1,3.17,3.45,3.04,2.61,3.48,4.52,3.63,5.67,2.08,1.77,2.55,1.75,1.03,1.33,0.49,0.88,1.21,1.43,1.39,1.39,0.87,0.52,0.49,0.31,1.4,1.51,1.95,1.64,1.58,2.42,2.92,1.94,0.4,0.44,0.28,1.14,0.17,0.55,1.06,0.59,0.74,0.3,0.66,1.71,1.04,0.36,1.79,2.87,2.3,2.24,0.95,0.86,1.21,2.13,3.9,3.9,4.65,4.66,4.9,5.07,5.29,4.89,5.26,5.3,5.07,4.47,4.18,3.89,4.06,3.53,3.86,3.85,3.7,3.69,3.85,3.9,4.41,4.37,4.47,3.88,3.11,3.26,3.42,2.95,2.77,2.6,2.49,3.26,2.78,3.41,3.75]};
{
const {rng,cl,lerp,ease,eo,fmt,box,txt,arrow,line,dot}=U;
const sky=c=>box(c,0,0,VW,VH,P.sky,{r:14,stroke:null});
const gun=['13','14','15','16','17'];
const yerel=i=>{const h=i+3,d=Math.floor(h/24),hh=h%24;return `${gun[d]} Aralık ${String(hh).padStart(2,'0')}:00`};

// Kapak: Bolu sınır tabakası, gerçek WRF serisi
SC.pblcover={init(S){const r=rng(41);S.q=[...Array(420)].map(()=>[r(),r()])},draw(c,t,dt,s,S){
  box(c,0,0,VW,VH,P.bg,{r:14,stroke:null});
  const n=BOLU.pbl.length,f=(t*3)%n,i=Math.floor(f),u=f-i;const H=lerp(BOLU.pbl[i],BOLU.pbl[(i+1)%n],u);
  // kesit
  const gy=250,x0=150,x1=570,sc=.16;
  c.fillStyle=P.sky;c.fillRect(0,0,VW,gy);
  const g=x=>x<x0?gy-(x0-x)*.9:x>x1?gy-(x-x1)*.9:gy;
  c.beginPath();c.moveTo(0,gy+40);for(let x=0;x<=VW;x+=10)c.lineTo(x,g(x));c.lineTo(VW,gy+40);c.closePath();c.fillStyle=P.mtn2;c.fill();line(c,Array.from({length:73},(_,k)=>[k*10,g(k*10)]),{lw:1.5});
  const top=gy-Math.min(220,H*sc);
  c.fillStyle='rgba(247,220,111,.22)';c.fillRect(x0,top,x1-x0,gy-top);
  for(const [a,b] of S.q){dot(c,x0+4+a*(x1-x0-8),gy-3-b*(gy-top-6),2.3,P.smoke)}
  c.save();c.setLineDash([9,7]);line(c,[[x0-30,top],[x1+30,top]],{col:P.co,lw:2.5});c.restore();
  for(let k=0;k<8;k++)U.house(c,280+k*24,gy,.75);
  txt(c,`sınır tabaka ${fmt(H,0)} m`,x1+34,top,{sz:15,w:700,bg:P.bg});
  const rel=Math.round(1300/Math.max(H,25));
  txt(c,yerel(i),24,26,{sz:16,w:700});txt(c,`aynı kütle için göreli derişim ≈ ${rel}`,24,50,{sz:14,col:P.mute});
  // zaman serisi şeridi
  const X=40,W=640,Y=300,Hh=110,px=k=>X+k/(n-1)*W,py=v=>Y+Hh-v/1400*Hh;
  c.beginPath();c.moveTo(px(0),Y+Hh);BOLU.pbl.forEach((v,k)=>c.lineTo(px(k),py(v)));c.lineTo(px(n-1),Y+Hh);c.closePath();c.fillStyle='rgba(127,179,213,.55)';c.fill();
  line(c,BOLU.pbl.map((v,k)=>[px(k),py(v)]),{col:P.blueD,lw:1.5});line(c,[[X,Y+Hh],[X+W,Y+Hh]]);
  for(let d=0;d<4;d++){const k=d*24+21;if(k<n)txt(c,`${gun[d+1]} Ara`,px(k),Y+Hh+16,{sz:12,al:'center',col:P.mute})}
  line(c,[[px(f),Y],[px(f),Y+Hh]],{col:P.coD,lw:2});dot(c,px(f),py(H),5,P.coD);
  txt(c,'WRF 4 km, Bolu istasyon hücresi',X+W,Y-10,{sz:12,al:'right',col:P.mute});
}};

// Günlük döngü
SC.diurnal={init(S){S.p=[];S.r=rng(43);S.cs=[]},draw(c,t,dt,s,S){
  const hr=(t*1.6)%24,r=S.r;const gy=390,top=40,zs=z=>gy-z/1500*(gy-top-30);
  const day=hr>7&&hr<17;
  const hmix=hr<7?0:hr<14?100+1100*ease((hr-7)/7):hr<17?1200:0;
  const hst=hr>=17?20+110*ease((hr-17)/3):hr<7?130:Math.max(0,130*(1-ease((hr-7)/1.5)));
  const act=day?Math.max(hmix,hst):hst,resid=!day||hmix<1200?1200:0;
  const L=(day?1:Math.max(0,1-(hr-17)/3)*(hr>=17?1:0)+ (hr<7?0:0));
  box(c,0,0,VW,VH,day?P.sky:P.sky2,{r:14,stroke:null});
  // katmanlar
  if(!day||hmix<1200){c.fillStyle='rgba(155,166,178,.22)';c.fillRect(0,zs(1200),VW,zs(day?hmix:hst)-zs(1200))}
  if(day&&hmix>0){c.fillStyle='rgba(247,220,111,.28)';c.fillRect(0,zs(hmix),VW,gy-zs(hmix));c.fillStyle='rgba(236,112,99,.25)';c.fillRect(0,zs(hmix)-8,VW,8)}
  if(hst>0&&(!day||hst>hmix)){c.fillStyle='rgba(127,179,213,.45)';c.fillRect(0,zs(hst),VW,gy-zs(hst))}
  line(c,[[0,gy],[VW,gy]],{lw:2});c.fillStyle=P.ground;c.fillRect(0,gy,VW,VH-gy);
  // termikler
  if(day&&hmix>150)for(let k=0;k<5;k++){const ph=(t*.35+k*.21)%1;const x=90+k*130+Math.sin(t+k)*10,z=ph*hmix;c.globalAlpha=1-ph;c.beginPath();c.arc(x,zs(z),10+ph*8,0,7);c.strokeStyle=P.orD;c.lineWidth=2;c.stroke()}c.globalAlpha=1;
  // emisyon: sabah ve akşam tepeleri
  const E=4+10*Math.exp(-(((hr-8)/1.2)**2))+12*Math.exp(-(((hr-20)/2)**2));
  S.acc=(S.acc||0)+dt*E*1.6;while(S.acc>1){S.acc--;S.p.push({x:60+r()*600,z:2,a:0})}
  const K=day?600:hr>=17||hr<7?25:200;
  for(const p of S.p){p.a+=dt;const lim=p.z<=act+5?act:1200;if(p.z<=act+5){p.z+=(r()-.5)*Math.sqrt(K*dt)*12;p.z=cl(p.z,1,Math.max(5,act))}p.x+=(r()-.5)*20*dt}
  S.p=S.p.filter(p=>p.a<40);if(S.p.length>900)S.p.splice(0,S.p.length-900);
  for(const p of S.p){c.globalAlpha=.6;dot(c,p.x,zs(p.z),2.2,P.smoke)}c.globalAlpha=1;
  // etiketler
  const lab=(s2,z,col)=>txt(c,s2,14,zs(z),{sz:13,w:700,col:col||P.ink,bg:day?P.sky:P.sky2});
  lab('serbest atmosfer',1400,P.mute);
  if(day&&hmix>200){lab('karışım tabakası',hmix*.5);lab('giriş bölgesi',hmix+40,P.coD)}
  if(!day||hmix<1100)lab('kalıntı tabaka',1050,P.mute);
  if(hst>40&&(!day||hst>hmix))lab('kararlı gece tabakası',hst*.5,P.blueD);
  if(day)U.sun(c,640,60,18,t);else U.moon(c,640,60,16);
  txt(c,`yerel saat ${String(Math.floor(hr)).padStart(2,'0')}:${String(Math.floor((hr%1)*60)).padStart(2,'0')}`,VW-14,100,{sz:15,w:700,al:'right'});
  // yer seviyesi derişim eğrisi
  const near=S.p.filter(p=>p.z<60).length;S.cs[Math.floor(hr*4)]=near;
  const bx=470,by=130,bw=230,bh=80;box(c,bx,by,bw,bh,P.bg,{r:8,lw:1});
  c.beginPath();let st=0;for(let k=0;k<96;k++){const v=S.cs[k];if(v==null)continue;const x=bx+8+k/96*(bw-16),y=by+bh-8-Math.min(1,v/160)*(bh-24);st?c.lineTo(x,y):c.moveTo(x,y);st=1}c.strokeStyle=P.coD;c.lineWidth=2;c.stroke();
  line(c,[[bx+8+hr/24*(bw-16),by+6],[bx+8+hr/24*(bw-16),by+bh-6]],{col:P.mute,lw:1});
  txt(c,'yere yakın derişim, 24 saat',bx+8,by+12,{sz:12,col:P.mute});
}};

// Bolu WRF serisi ayrıntılı
SC.bolupbl={draw(c,t,dt,s,S){
  const n=BOLU.pbl.length,X=60,W=600,Y=40,H=300;const tl=Math.floor(Math.min(...BOLU.t2)/5)*5,th=Math.ceil(Math.max(...BOLU.t2)/5)*5;const px=k=>X+k/(n-1)*W,py=v=>Y+H-v/1400*H,ty=v=>Y+H-(v-tl)/(th-tl)*H;
  U.axes(c,X,Y,W,H,{yl:'sınır tabaka yüksekliği, m'});
  [0,400,800,1200].forEach(v=>txt(c,v,X-8,py(v),{sz:12,al:'right',col:P.mute}));
  const k=Math.min(n-1,(t*4)%(n+12));const kk=Math.floor(k);
  c.beginPath();c.moveTo(px(0),Y+H);for(let j=0;j<=kk;j++)c.lineTo(px(j),py(BOLU.pbl[j]));c.lineTo(px(kk),Y+H);c.closePath();c.fillStyle='rgba(127,179,213,.5)';c.fill();
  line(c,BOLU.pbl.slice(0,kk+1).map((v,j)=>[px(j),py(v)]),{col:P.blueD,lw:2});
  line(c,BOLU.t2.slice(0,kk+1).map((v,j)=>[px(j),ty(v)]),{col:P.coD,lw:2});
  for(let d=0;d<=4;d++){const j=d*24-3;if(j>=0&&j<n){line(c,[[px(j),Y+H],[px(j),Y+H+6]]);}const jm=d*24+9;if(jm<n)txt(c,`${gun[d]} Aralık`,px(jm),Y+H+20,{sz:13,al:'center',col:P.mute})}
  line(c,[[X+W,Y],[X+W,Y+H]],{col:P.coD,lw:1});for(let v=tl;v<=th;v+=5)txt(c,v,X+W+8,ty(v),{sz:12,col:P.coD});txt(c,'2 m sıcaklık, °C',X+W,Y-14,{sz:13,al:'right',col:P.coD});
  if(kk>=10){dot(c,px(10),py(1302),5,P.blueD);txt(c,'en yüksek 1302 m',px(10)+12,py(1302)+10,{sz:13,w:700,col:P.blueD,bg:P.bg})}
  line(c,[[px(k),Y],[px(k),Y+H]],{col:P.ink,lw:1,dash:[3,3]});
  box(c,X+250,Y+6,300,52,P.bg,{r:8,lw:1});
  txt(c,yerel(kk),X+262,Y+22,{sz:14,w:700});txt(c,`PBLH ${BOLU.pbl[kk]} m, T2 ${fmt(BOLU.t2[kk],1)} °C, rüzgâr ${fmt(BOLU.ws[kk],1)} m/s`,X+262,Y+44,{sz:13});
}};

// Reynolds ayrıştırması
SC.reynolds={draw(c,t,dt,s,S){
  const win=s.v.w;const X=40,W=640,Y=60,H=260;const sig=tt=>4+1.4*Math.sin(tt*1.7)+.9*Math.sin(tt*4.3+1)+.6*Math.sin(tt*9.1+2)+.35*Math.sin(tt*17.3)+.2*Math.sin(tt*31);
  const span=12,t1=t,t0=t-span;const px=tt=>X+(tt-t0)/span*W,py=v=>Y+H-(v)/8*H;
  U.axes(c,X,Y,W,H,{xl:'zaman',yl:'rüzgâr hızı u, m/s'});
  // hareketli ortalama
  const mean=tt=>{let a=0,m=0;for(let q=tt-win;q<=tt;q+=.05){a+=sig(q);m++}return a/m};
  const pts=[],mp=[];for(let q=t0;q<=t1;q+=.03){pts.push([px(q),py(sig(q))]);mp.push([px(q),py(mean(q))])}
  for(let j=1;j<pts.length;j++){const up=pts[j][1]<mp[j][1];c.fillStyle=up?'rgba(240,178,122,.45)':'rgba(127,179,213,.45)';c.beginPath();c.moveTo(pts[j-1][0],mp[j-1][1]);c.lineTo(pts[j-1][0],pts[j-1][1]);c.lineTo(pts[j][0],pts[j][1]);c.lineTo(pts[j][0],mp[j][1]);c.closePath();c.fill()}
  U.glow(c,s.hl==='u',()=>line(c,pts,{col:P.ink,lw:2}));
  U.glow(c,s.hl==='ub',()=>line(c,mp,{col:P.coD,lw:3.5}));
  const now=sig(t1),mn=mean(t1);dot(c,px(t1),py(now),5,P.ink);
  U.glow(c,s.hl==='up',()=>arrow(c,px(t1)-14,py(mn),px(t1)-14,py(now),{col:P.orD,lw:3,hd:7}));
  let a=0,m=0;for(let q=t1-win;q<=t1;q+=.05){a+=sig(q)-mn;m++}
  txt(c,`ū = ${fmt(mn,2)} m/s`,X+12,Y+18,{sz:15,w:700,col:P.coD,bg:P.bg});txt(c,`u′ = ${fmt(now-mn,2)} m/s`,X+170,Y+18,{sz:15,w:700,col:P.orD,bg:P.bg});txt(c,`pencere içinde u′ ortalaması ≈ ${fmt(a/m,2)}`,X+330,Y+18,{sz:14,bg:P.bg});
  txt(c,'turuncu alan u′ > 0, mavi alan u′ < 0',X,Y+H+44,{sz:13,col:P.mute});
}};

// Türbülans akısı w'c'
SC.flux={init(S){const r=rng(47);S.p=[];for(let i=0;i<6;i++)for(let j=0;j<3;j++)for(let k=0;k<4;k++)S.p.push({cx:70+i*70,cy:110+j*95,a:k/4*6.283+r(),rr:30+r()*8,dir:(i+j)%2?1:-1,c:0});S.pts=[]},draw(c,t,dt,s,S){
  const grad=(s.mode||'grad')==='grad';const gy=390,cb=z=>grad?cl((gy-z)/300,0,1)*-1+1:.5;
  line(c,[[20,gy],[450,gy]],{lw:2});
  if(grad){for(let k=0;k<7;k++)U.house(c,60+k*55,gy,.6,true)}
  let mc=0;for(const p of S.p){p.a+=p.dir*dt*1.6;const y=p.cy+Math.sin(p.a)*p.rr;p.c+=(cb(y)-p.c)*Math.min(1,dt*.7);mc+=p.c}mc/=S.p.length;
  for(const p of S.p){c.beginPath();c.arc(p.cx,p.cy,p.rr,0,7);c.strokeStyle=P.faint;c.lineWidth=1;c.stroke()}
  for(const p of S.p){const x=p.cx+Math.cos(p.a)*p.rr,y=p.cy+Math.sin(p.a)*p.rr,w=-p.dir*Math.cos(p.a);
    dot(c,x,y,6,`rgba(${Math.round(lerp(235,60,p.c))},${Math.round(lerp(240,70,p.c))},${Math.round(lerp(245,80,p.c))},1)`);c.lineWidth=1;c.strokeStyle=P.ink;c.stroke();
    if(Math.random()<.15)S.pts.push([w,p.c-mc])}
  if(S.pts.length>500)S.pts.splice(0,S.pts.length-500);
  // saçılım
  const bx=480,by=60,bw=220,bh=220,cx=bx+bw/2,cy=by+bh/2;box(c,bx,by,bw,bh,P.bg,{r:8,lw:1});
  c.fillStyle='rgba(240,178,122,.15)';c.fillRect(cx,by,bw/2,bh/2);c.fillRect(bx,cy,bw/2,bh/2);
  line(c,[[bx,cy],[bx+bw,cy]],{col:P.mute,lw:1});line(c,[[cx,by],[cx,by+bh]],{col:P.mute,lw:1});
  let f=0;for(const [w,cc] of S.pts){f+=w*cc;dot(c,cx+w*bw*.45,cy-cc*bh*.9,2.2,P.blueD)}f/=Math.max(1,S.pts.length);
  txt(c,'w′',bx+bw-4,cy+14,{sz:14,al:'right',w:700});txt(c,'c′',cx+6,by+14,{sz:14,w:700});
  const fb=cl(f*20,-1,1);box(c,bx,by+bh+30,bw,18,P.panel,{r:9,stroke:null});box(c,cx,by+bh+30,fb*bw/2,18,fb>0?P.or:P.blue,{r:4,stroke:null});
  U.glow(c,s.hl==='F',()=>txt(c,`w′c′ ortalaması ${f>.005?'pozitif, net yukarı akı':Math.abs(f)<=.005?'sıfıra yakın, net akı yok':'negatif'}`,bx,by+bh+66,{sz:14,w:700}));
  txt(c,'koyu parsel kirli, açık parsel temiz',24,30,{sz:14,col:P.mute});
}};

// K-teorisi: düşey yayılma
SC.kteori={init(S){S.n=50;S.c=new Float64Array(50)},draw(c,t,dt,s,S){
  const K=10**s.v.K,n=S.n,dz=10,E=.02;const C=S.c;
  const sim=dt*120,nsub=Math.max(1,Math.ceil(sim/(.4*dz*dz/K)));const h=sim/nsub;
  for(let q=0;q<nsub;q++){const N=C.slice();for(let i=0;i<n;i++){const up=i<n-1?C[i+1]:0,dn=i>0?C[i-1]:C[i];N[i]=C[i]+K*h/(dz*dz)*(up-2*C[i]+dn)+(i===0?E*h/dz:0)}C.set(N)}
  const X=80,W=300,Y=30,H=380,zy=i=>Y+H-(i+.5)/n*H;const cmax=Math.max(...C,1e-6);S.cm=lerp(S.cm||cmax,cmax,.05);
  U.axes(c,X,Y,W,H,{xl:'derişim c̄',yl:'yükseklik, m'});[0,100,200,300,400,500].forEach(z=>txt(c,z,X-8,Y+H-z/500*H,{sz:12,al:'right',col:P.mute}));
  c.beginPath();c.moveTo(X,Y+H);for(let i=0;i<n;i++)c.lineTo(X+C[i]/S.cm*W*.9,zy(i));c.lineTo(X,Y);c.closePath();c.fillStyle='rgba(118,215,196,.35)';c.fill();
  line(c,[...C].map((v,i)=>[X+v/S.cm*W*.9,zy(i)]),{col:P.tealD,lw:2.5});
  for(const i of [3,12,22,34]){const g=(C[i+1]-C[i])/dz,F=-K*g;const L2=cl(F/(E)*60,0,70);if(L2>3)U.glow(c,s.hl==='F',()=>arrow(c,X+W+40,zy(i),X+W+40,zy(i)-L2,{col:P.orD,lw:3,hd:7}))}
  txt(c,'akı',X+W+40,Y+H+16,{sz:13,al:'center',col:P.orD,w:700});
  const tz=(500**2)/K;txt(c,`K_z = ${K<1?fmt(K,2):fmt(K,0)} m²/s`,470,90,{sz:20,w:700,col:P.blueD});
  txt(c,`500 m karışım süresi h²/K ≈ ${tz>86400?fmt(tz/86400,1)+' gün':tz>3600?fmt(tz/3600,1)+' saat':fmt(tz/60,0)+' dakika'}`,470,124,{sz:15});
  txt(c,K<1?'kirletici yere yakın kalır':K<20?'karışım yavaş':'tabaka hızla karışır',470,154,{sz:15,w:700,col:K<1?P.coD:P.tealD});
  txt(c,'yer seviyesinde sabit emisyon',470,400,{sz:13,col:P.mute});
}};

// TKE bütçesi
SC.tke={init(S){S.e=.3;S.r=rng(53);S.ed=[...Array(40)].map(()=>[S.r(),S.r(),S.r()*6.28])},draw(c,t,dt,s,S){
  const sh=s.v.sh,hf=s.v.hf;const Ps=1.2*sh*sh,Pb=.9*hf,eps=.5*Math.pow(Math.max(S.e,0),1.5);
  S.e=Math.max(0,S.e+(Ps+Pb-eps)*dt*1.5);const e=S.e;
  // tank
  const X=80,Y=60,W=180,H=300;box(c,X,Y,W,H,P.panel,{r:8});const lv=Math.min(1,e/3);c.fillStyle='rgba(247,220,111,.75)';c.fillRect(X+2,Y+H-lv*(H-4)-2,W-4,lv*(H-4));
  U.glow(c,s.hl==='e',()=>txt(c,`e = ${fmt(e,2)}`,X+W/2,Y-18,{sz:17,w:700,al:'center'}));
  const bar=(x,v,col,lab,k)=>{const h=cl(v,-2,2)*60;U.glow(c,s.hl===k,()=>box(c,x,v>=0?250-h:250,40,Math.abs(h),col,{r:4}));txt(c,lab,x+20,330,{sz:13,al:'center',w:700});txt(c,fmt(v,2),x+20,v>=0?240-h:262-h,{sz:12,al:'center'})};
  line(c,[[300,250],[520,250]],{col:P.mute,lw:1});
  bar(310,Ps,P.blue,'mekanik','Ps');bar(380,Pb,Pb>=0?P.or:P.co,'kaldırma','Pb');bar(450,-eps,P.co,'sönüm','eps');
  txt(c,'kazanç ve kayıp terimleri',410,90,{sz:14,al:'center',col:P.mute});
  // girdaplar
  const ex=560,ew=150;for(const [a,b,ph] of S.ed){const rr=4+Math.sqrt(e)*10*a;const x=ex+b*ew,y=80+((a*290+ph*30)%300);c.globalAlpha=Math.min(1,e*1.5);c.beginPath();c.arc(x,y,rr,t*3*(a+.3)+ph,t*3*(a+.3)+ph+4.5);c.strokeStyle=P.blueD;c.lineWidth=1.8;c.stroke()}c.globalAlpha=1;
  txt(c,'girdaplar',ex+ew/2,400,{sz:13,al:'center',col:P.mute});
  txt(c,e<.05?'türbülans neredeyse sönmüştür':e<.6?'zayıf türbülans':'gelişmiş türbülans',X+W/2,Y+H+30,{sz:15,al:'center',w:700,col:e<.05?P.coD:P.ink});
}};

// Logaritmik rüzgâr profili
SC.logwind={draw(c,t,dt,s,S){
  const us=s.v.us,k=.4;const X=70,W=560,Y=30,H=360,zmax=60,umax=14;const px=u=>X+u/umax*W,py=z=>Y+H-z/zmax*H;
  U.axes(c,X,Y,W,H,{xl:'rüzgâr hızı, m/s',yl:'yükseklik, m'});[0,4,8,12].forEach(v=>txt(c,v,px(v),Y+H+14,{sz:12,al:'center',col:P.mute}));[0,20,40,60].forEach(v=>txt(c,v,X-8,py(v),{sz:12,al:'right',col:P.mute}));
  const S3=[['sakin su',.0002,P.blueD],['kısa çayır',.03,P.tealD],['kent',1,P.coD]];
  S3.forEach(([n,z0,col],j)=>{const pts=[];for(let z=Math.max(z0*1.01,.05);z<=zmax;z*=1.04)pts.push([px(us/k*Math.log(z/z0)),py(z)]);U.glow(c,s.hl==='z0',()=>line(c,pts,{col,lw:3}));txt(c,`${n}, z₀ = ${z0<.01?fmt(z0,4):fmt(z0,2)} m`,X+20,Y+46+j*20,{sz:14,w:700,col,bg:P.bg});
    for(const z of [5,20,45]){const u=us/k*Math.log(z/z0);if(u<=0)continue;const ph=((t*u*.12+j*.3)%1);dot(c,X+ph*(px(u)-X),py(z)+(j-1)*4,3,col)}});
  txt(c,`u* = ${fmt(us,2)} m/s`,X+20,Y+18,{sz:16,w:700,bg:P.bg});
}};

// Monin-Obukhov
SC.obukhov={draw(c,t,dt,s,S){
  if(s.act==='bolu'){s.act=null;s.setIn('us',.08);s.setIn('hf',-.01)}
  const us=s.k.us,hf=s.k.hf,th=270,k=.4,g=9.81,z0=.1;
  const L=Math.abs(hf)<1e-4?Infinity:-(us**3*th)/(k*g*hf);
  const phi=z=>{const zl=z/L;if(!isFinite(L))return 1;return zl>=0?1+5*zl:Math.pow(1-16*zl,-.25)};
  const X=70,W=420,Y=30,H=360,zmax=50;const prof=f=>{const p=[];let u=0,z=z0;while(z<zmax){const dz=z*.03;u+=us/(k*z)*f(z)*dz;z+=dz;p.push([u,z])}return p};
  const pn=prof(()=>1),pm=prof(phi);const um=Math.max(pn[pn.length-1][0],Math.min(pm[pm.length-1][0],40))*1.1;const px=u=>X+Math.min(u,um)/um*W,py=z=>Y+H-z/zmax*H;
  U.axes(c,X,Y,W,H,{xl:'rüzgâr hızı',yl:'yükseklik, m'});[0,10,20,30,40,50].forEach(v=>txt(c,v,X-8,py(v),{sz:12,al:'right',col:P.mute}));
  line(c,pn.map(([u,z])=>[px(u),py(z)]),{col:P.mute,lw:2,dash:[6,5]});
  U.glow(c,s.hl==='phi',()=>line(c,pm.map(([u,z])=>[px(u),py(z)]),{col:hf<0?P.blueD:P.orD,lw:3.5}));
  txt(c,'nötr profil',px(pn[pn.length-1][0])-6,py(zmax)+14,{sz:13,al:'right',col:P.mute});
  const st=!isFinite(L)||Math.abs(L)>1e4?'nötr':L>0?'kararlı':'kararsız';
  box(c,520,50,180,200,P.panel,{r:12});
  U.glow(c,s.hl==='L',()=>txt(c,`L = ${!isFinite(L)||Math.abs(L)>1e4?'∞':fmt(L,1)+' m'}`,536,80,{sz:18,w:700}));
  txt(c,`z/L, 10 m = ${isFinite(L)?fmt(10/L,2):'0'}`,536,112,{sz:15});txt(c,`φm, 10 m = ${fmt(phi(10),1)}`,536,140,{sz:15});
  txt(c,st,536,176,{sz:20,w:700,col:st==='kararlı'?P.blueD:st==='kararsız'?P.orD:P.ink});
  txt(c,'θ = 270 K, z₀ = 0,1 m',536,226,{sz:12,col:P.mute});
}};

// Pasquill-Gifford sınıfları
SC.pasq={draw(c,t,dt,s,S){
  const u=s.v.u,col=s.m.mode||'gk';const cols=['gk','go','gz','gb','ga'],cn=['gündüz\nkuvvetli güneş','gündüz\norta güneş','gündüz\nzayıf güneş','gece\nbulutlu','gece\naçık'];
  const T=[['A','A-B','B','E','F'],['A-B','B','C','E','F'],['B','B-C','C','D','E'],['C','C-D','D','D','D'],['C','D','D','D','D']];
  const ri=u<2?0:u<3?1:u<5?2:u<6?3:4,ci=cols.indexOf(col);
  const X=150,Y=60,cw=78,ch=36;['< 2','2 ile 3','3 ile 5','5 ile 6','> 6'].forEach((l,i)=>{txt(c,`${l} m/s`,X-10,Y+i*ch+ch/2,{sz:13,al:'right',w:i===ri?700:400})});
  cn.forEach((l,j)=>l.split('\n').forEach((ln,k)=>txt(c,ln,X+j*cw+cw/2,Y-34+k*15,{sz:11,al:'center',w:j===ci?700:400})));
  const cc=L=>U.tcol(1-('ABCDEF'.indexOf(L[0])/5));
  T.forEach((row,i)=>row.forEach((L,j)=>{const on=i===ri&&j===ci;box(c,X+j*cw,Y+i*ch,cw,ch,on?cc(L):P.bg,{r:0,lw:on?3:.8,stroke:on?P.ink:P.faint});txt(c,L,X+j*cw+cw/2,Y+i*ch+ch/2,{sz:on?18:14,al:'center',w:on?700:400})}));
  const L=T[ri][ci];const a='ABCDEF'.indexOf(L[0]);
  // duman açısı
  const sx=180,sy=350,ang=lerp(.42,.05,a/5),Lc=440;line(c,[[20,sy+70],[700,sy+70]],{lw:1.5});U.chimney(c,sx,sy+70,70,14);
  c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+Lc,sy-Lc*Math.tan(ang)*.35);c.lineTo(sx+Lc,sy+Math.min(68,Lc*Math.tan(ang)*.35));c.closePath();c.fillStyle='rgba(93,102,112,.3)';c.fill();
  txt(c,`sınıf ${L}, ${a<=1?'kararsız':a===2?'hafif kararsız':a===3?'nötr':'kararlı'}`,sx+Lc/2+40,sy-Lc*Math.tan(ang)*.35-16,{sz:18,w:700,al:'center'});
}};

// Toplu Richardson sayısı
SC.rib={draw(c,t,dt,s,S){
  const night=(s.mode||'gece')==='gece',Rc=s.v.rc;const zmax=night?400:1600;
  const thv=z=>night?270+2*(1-Math.exp(-z/80))+.006*z:280+1.5*Math.exp(-z/40)+(z>900?.008*(z-900):0);
  const uu=z=>night?2+3*Math.min(1,z/200):5+.5*Math.log(1+z/50);
  const ths=thv(2);const Ri=z=>9.81*z*(thv(z)-ths)/(ths*(uu(z)**2+.1));
  const X=70,W=300,Y=30,H=360,py=z=>Y+H-z/zmax*H;
  U.axes(c,X,Y,W,H,{xl:'Ri_b',yl:'yükseklik, m'});[0,.25,.5,.75,1].forEach(v=>txt(c,fmt(v,2),X+v*W,Y+H+14,{sz:11,al:'center',col:P.mute}));
  [0,.25,.5,.75,1].forEach(f=>txt(c,fmt(f*zmax,0),X-8,py(f*zmax),{sz:12,al:'right',col:P.mute}));
  const pts=[];let hz=null;for(let z=2;z<=zmax;z+=zmax/300){const r=Ri(z);pts.push([X+cl(r,-.1,1)*W,py(z)]);if(hz===null&&r>Rc)hz=z}
  const scan=(t%6)/5*zmax;
  line(c,pts.filter((p,i)=>i/300*zmax<=scan),{col:P.blueD,lw:3});
  c.save();c.setLineDash([6,5]);U.glow(c,s.hl==='Rc',()=>line(c,[[X+Rc*W,Y],[X+Rc*W,Y+H]],{col:P.coD,lw:2}));c.restore();
  if(hz&&scan>=hz){line(c,[[X,py(hz)],[X+W,py(hz)]],{col:P.coD,lw:2.5});txt(c,`PBLH ≈ ${fmt(hz,0)} m`,X+W-4,py(hz)-14,{sz:17,w:700,col:P.coD,bg:P.bg,al:'right'})}
  // sağda θv ve rüzgâr profilleri
  const bx=480,bw=200;box(c,bx,Y,bw,H,P.bg,{r:8,lw:1});
  const tmin=night?269:278,tmax=night?275:290;const tp=[],up=[];for(let z=2;z<=zmax;z+=zmax/100){tp.push([bx+10+(thv(z)-tmin)/(tmax-tmin)*(bw-20),py(z)]);up.push([bx+10+uu(z)/8*(bw-20),py(z)])}
  line(c,tp,{col:P.orD,lw:2.5});line(c,up,{col:P.tealD,lw:2.5});txt(c,'θv',bx+bw-14,Y+16,{sz:14,w:700,col:P.orD,al:'right'});txt(c,'rüzgâr',bx+bw-14,Y+34,{sz:14,w:700,col:P.tealD,al:'right'});
  txt(c,'temsilî profiller',bx+bw/2,Y+H+16,{sz:12,al:'center',col:P.mute});
}};

// Yerel ve yerel olmayan şemalar
SC.schemes={init(S){const r=rng(59);S.r=r;S.a=[...Array(120)].map(()=>({z:0,x:r()}));S.b=[...Array(120)].map(()=>({z:0,x:r(),j:0}))},draw(c,t,dt,s,S){
  const gy=390,Ht=320,zs=z=>gy-z*Ht,r=S.r;if(Math.floor(t/12)!==S.cy){S.cy=Math.floor(t/12);S.a.forEach(p=>p.z=0);S.b.forEach(p=>{p.z=0;p.j=0})}
  const col=(x0,lab,arr,nl)=>{box(c,x0,gy-Ht-10,200,Ht+10,P.panel,{r:8,stroke:P.faint});line(c,[[x0,gy],[x0+200,gy]],{lw:2});txt(c,lab,x0+100,gy+20,{sz:14,w:700,al:'center'});
    for(const p of arr){dot(c,x0+8+p.x*184,zs(p.z),2.6,P.smoke)}};
  for(const p of S.a){p.z=cl(p.z+(r()-.5)*.06*Math.sqrt(dt*60)*.5,0,1)}
  for(const p of S.b){if(p.j>0){p.z+=dt*.9;if(p.z>=.95){p.z=.95;p.j=0}}else{if(p.z<.05&&r()<dt*.25)p.j=1;p.z=cl(p.z+(r()-.5)*.06*Math.sqrt(dt*60)*.5,0,1)}}
  col(40,'yerel karışım',S.a);col(270,'yerel olmayan karışım',S.b);
  for(let k=0;k<3;k++){const ph=(t*.4+k*.33)%1;const x=320+k*50;c.globalAlpha=1-ph;arrow(c,x,gy-10,x,zs(ph*.9),{col:P.orD,lw:2.5,hd:7})}c.globalAlpha=1;
  // K profili
  const bx=520,bw=170;box(c,bx,gy-Ht-10,bw,Ht+10,P.bg,{r:8,lw:1});const pts=[];for(let z=0;z<=1;z+=.02)pts.push([bx+12+z*(1-z)**2/(4/27)*(bw-30),zs(z)]);
  U.glow(c,s.hl==='K',()=>line(c,pts,{col:P.blueD,lw:3}));const zm=1/3;dot(c,bx+12+(bw-30),zs(zm),5,P.blueD);txt(c,'h/3',bx+bw-12,zs(zm)-14,{sz:13,al:'right',w:700,col:P.blueD});
  txt(c,'K_m profili',bx+bw/2,gy+20,{sz:14,w:700,al:'center'});txt(c,'h',bx+6,zs(1)+12,{sz:13,w:700});
}};

// Havalandırma katsayısı, Bolu WRF
SC.vc={draw(c,t,dt,s,S){
  const n=BOLU.pbl.length,vc=BOLU.pbl.map((h,i)=>h*BOLU.ws[i]);const X=60,W=620,Y=40,H=300,vmax=7000,px=k=>X+k/n*W,py=v=>Y+H-Math.min(v,vmax)/vmax*H;
  U.axes(c,X,Y,W,H,{yl:'VC, m²/s'});[0,2000,4000,6000].forEach(v=>txt(c,fmt(v,0),X-8,py(v),{sz:12,al:'right',col:P.mute}));
  const k=Math.floor((t*4)%(n+10));
  vc.forEach((v,j)=>{if(j>k)return;box(c,px(j),py(v),W/n-.5,Y+H-py(v),v<2000?P.co:v<6000?P.yel:P.blue,{r:0,stroke:null})});
  for(const [v,l] of [[2000,'kötü havalandırma sınırı'],[6000,'iyi havalandırma sınırı']]){c.save();c.setLineDash([6,4]);line(c,[[X,py(v)],[X+W,py(v)]],{col:P.ink,lw:1.2});c.restore();txt(c,l,X+W-4,py(v)-10,{sz:12,al:'right',bg:P.bg})}
  for(let d=0;d<4;d++){txt(c,`${gun[d]} Aralık`,px(d*24+9),Y+H+16,{sz:12,al:'center',col:P.mute})}
  const kk=Math.min(k,n-1);const bad=vc.filter(v=>v<2000).length;
  box(c,X+20,Y+10,330,54,P.bg,{r:8,lw:1});txt(c,`${yerel(kk)}  VC ≈ ${fmt(vc[kk],0)} m²/s`,X+32,Y+28,{sz:14,w:700});txt(c,`h = ${BOLU.pbl[kk]} m, ū ≈ ${fmt(BOLU.ws[kk],1)} m/s, 96 saatin ${bad}'i 2000'in altında`,X+32,Y+50,{sz:12});
  txt(c,'ū olarak 10 m rüzgârı kullanılmıştır, WRF 4 km Bolu hücresi',X,Y+H+38,{sz:12,col:P.mute});
}};

// Kentsel ısı adası
SC.uhi={draw(c,t,dt,s,S){
  const night=(s.mode||'gece')==='gece';box(c,0,0,VW,VH,night?P.sky2:P.sky,{r:14,stroke:null});const gy=380;
  const h=x=>{const city=Math.exp(-(((x-360)/120)**2));return night?60+70*city:600+80*city};const zs=z=>gy-z*.4;
  c.beginPath();c.moveTo(0,gy);for(let x=0;x<=VW;x+=8)c.lineTo(x,zs(h(x)));c.lineTo(VW,gy);c.closePath();c.fillStyle=night?'rgba(127,179,213,.45)':'rgba(247,220,111,.3)';c.fill();
  c.save();c.setLineDash([7,5]);line(c,Array.from({length:91},(_,i)=>[i*8,zs(h(i*8))]),{col:P.co,lw:2});c.restore();
  if(night){const gr=c.createRadialGradient(360,gy,10,360,gy,170);gr.addColorStop(0,'rgba(240,178,122,.55)');gr.addColorStop(1,'rgba(240,178,122,0)');c.fillStyle=gr;c.fillRect(160,gy-170,400,170)}
  line(c,[[0,gy],[VW,gy]],{lw:2});c.fillStyle=P.ground;c.fillRect(0,gy,VW,VH-gy);
  const r=rng(3);for(let k=0;k<16;k++){const x=260+k*13,hh=20+r()*50;box(c,x,gy-hh,11,hh,P.panel,{r:1,lw:1})}
  for(const x of [80,140,580,640])U.house(c,x,gy,.6,false);
  txt(c,'kent',360,gy+22,{sz:14,al:'center',w:700});txt(c,'kırsal',110,gy+22,{sz:14,al:'center',col:P.mute});txt(c,'kırsal',610,gy+22,{sz:14,al:'center',col:P.mute});
  txt(c,'sınır tabaka tepesi',VW-14,zs(h(VW-20))-14,{sz:13,al:'right',col:P.coD,w:700,bg:night?P.sky2:P.sky});
  txt(c,night?'Gece kent merkezi kırsaldan sıcak kalır, kararlı tabaka zayıflar ve kalınlaşır':'Gündüz iki ortamda da karışım tabakası gelişir',360,30,{sz:15,al:'center',w:700,bg:night?P.sky2:P.sky});
  txt(c,'şematik gösterim',VW-14,VH-14,{sz:12,al:'right',col:P.mute});
}};
}
