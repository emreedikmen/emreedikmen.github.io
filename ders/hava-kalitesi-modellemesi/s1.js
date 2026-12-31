// Bölüm 1 sahneleri
{
const {rng,cl,lerp,ease,eo,fmt,box,txt,arrow,line,dot}=U;
const sky=c=>{box(c,0,0,VW,VH,P.sky,{r:14,stroke:null})};

// Ortak duman parçacık sistemi (vadi + kapak)
function smoke(S,c,dt,{src,lid,ground,rate=10,max=520,col,walls=[0,VW],spread=14}){
  S.p=S.p||[];S.r=S.r||rng(11);const r=S.r;
  S.acc=(S.acc||0)+dt*rate;
  while(S.acc>1){S.acc--;const s=src[Math.floor(r()*src.length)];if(s.off)continue;S.p.push({x:s.x+r()*3,y:s.y,vx:(r()-.5)*6,vy:-28-r()*14,a:0,c:s.c})}
  if(S.p.length>max)S.p.splice(0,S.p.length-max);
  for(const p of S.p){
    p.a+=dt;p.vy+=6*dt; // kaldırma azalır
    if(lid!==undefined&&p.y<lid+6){p.vy=Math.abs(p.vy)*.25+2;p.vx+=(r()-.5)*spread}
    p.vx+=(r()-.5)*spread*dt*4;p.vx*=.995;p.vy*=.99;
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    const g=ground(p.x);if(p.y>g-3){p.y=g-3;p.vy=-Math.abs(p.vy)*.3}
    if(p.x<walls[0])p.x=walls[0],p.vx=Math.abs(p.vx);if(p.x>walls[1])p.x=walls[1],p.vx=-Math.abs(p.vx);
  }
  for(const p of S.p){c.globalAlpha=Math.min(.55,p.a*.6);dot(c,p.x,p.y,2.6,p.c||P.smoke)}c.globalAlpha=1;
  return S.p;
}

// 1. Kapak: Bolu Ovası kış gecesi
SC.hero={draw(c,t,dt,s,S){
  sky(c);const r=rng(5);
  for(let i=0;i<40;i++){const x=r()*VW,y=r()*170;c.globalAlpha=.35+.35*Math.sin(t*1.3+i);dot(c,x,y,1.3,P.mute)}c.globalAlpha=1;
  U.moon(c,610,70,22);
  const far=x=>250-U.ridge(3,12,70)(x/VW);c.beginPath();c.moveTo(0,VH);for(let x=0;x<=VW;x+=8)c.lineTo(x,far(x));c.lineTo(VW,VH);c.fillStyle=P.mtn1;c.fill();
  const g=x=>U.valley(x,400,165,.3,7);
  const lid=lerp(250,318,ease(t/5));
  U.drawValley(c,{fn:g,fill:P.mtn2});
  const hs=[];for(let i=0;i<9;i++){const x=250+i*27+(i%2)*6;hs.push({x:x+7,y:g(x)-27});}
  const ps=smoke(S,c,dt,{src:hs,lid,ground:g,rate:14,walls:[150,570]});
  for(let i=0;i<9;i++){const x=250+i*27+(i%2)*6;U.house(c,x,g(x),.9)}
  c.save();c.setLineDash([9,7]);line(c,[[120,lid],[600,lid]],{col:P.co,lw:2.5});c.restore();
  txt(c,'İnversiyon kapağı',130,lid-14,{sz:16,col:P.coD,w:700,bg:P.sky});
  U.station(c,470,g(470));
  const pm=Math.round(12+ps.filter(p=>p.y>lid).length*.16);
  txt(c,`PM₂.₅ ≈ ${pm} µg/m³`,480,g(470)-62,{sz:17,w:700,bg:P.bg});
  txt(c,'Bolu Ovası, rüzgârsız bir kış gecesi',24,30,{sz:16,col:P.mute});
}};

// 2. Üç soru
SC.questions={draw(c,t,dt,s,S){
  if(s.auto!==false){const m=['q1','q2','q3'][Math.floor(t/7)%3];if(m!==s.mode){s.mode=m;s.sl.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===m))}}
  sky(c);const g=x=>U.valley(x,400,170,.33,4);U.drawValley(c,{fn:g,fill:P.mtn2});
  const m=s.mode||'q1';
  const city=[290,315,340,385,410,435],vil=[150,170,560,580];
  if(m==='q1'){
    const k=eo(((t%7))/2);
    for(const x of [160,360,570]){const gr=c.createRadialGradient(x,g(x)-20,0,x,g(x)-20,90*k);gr.addColorStop(0,'rgba(236,112,99,.55)');gr.addColorStop(1,'rgba(247,220,111,0)');c.fillStyle=gr;c.beginPath();c.arc(x,g(x)-20,90*k,0,7);c.fill()}
    for(const x of [160,570]){txt(c,'?',x,g(x)-70-Math.sin(t*3)*4,{sz:34,w:700,al:'center',col:P.coD})}
    txt(c,'Ölçüm bulunmayan yerleşimlerde derişim modelden elde edilir',360,40,{sz:18,al:'center',w:700});
  }
  const src=[];
  city.forEach((x,i)=>src.push({x:x+7,y:g(x)-27,c:P.or,off:m==='q3'&&i%2===1}));
  if(m!=='q3')vil.forEach(x=>src.push({x:x+6,y:g(x)-24,c:P.or}));
  if(m==='q2'){S.car=((t*60)%520)+100;src.push({x:S.car,y:g(S.car)-6,c:P.blueD});src.push({x:4,y:200,c:P.tealD})}
  const ps=smoke(S,c,dt,{src,ground:g,lid:300,rate:m==='q3'?9:16,max:420,walls:[0,VW]});
  city.forEach((x,i)=>{U.house(c,x,g(x),.95,!(m==='q3'&&i%2));if(m==='q3'&&i%2){U.dot(c,x+7,g(x)-30,4,P.blue);txt(c,'gaz',x+7,g(x)-42,{sz:12,al:'center',col:P.blueD,w:700})}});
  vil.forEach(x=>U.house(c,x,g(x),.7));
  if(m==='q2'){c.fillStyle=P.blue;box(c,S.car-14,g(S.car)-14,28,12,P.blue,{r:4});
    const near=ps.filter(p=>Math.abs(p.x-360)<70&&p.y>300);const n=[P.or,P.blueD,P.tealD].map(col=>near.filter(p=>p.c===col).length+1);const tot=n[0]+n[1]+n[2];
    let a0=-Math.PI/2;[P.or,P.blue,P.teal].forEach((col,i)=>{const a1=a0+n[i]/tot*6.283;c.beginPath();c.moveTo(600,110);c.arc(600,110,42,a0,a1);c.closePath();c.fillStyle=col;c.fill();c.stroke();a0=a1});
    txt(c,'soba',655,90,{sz:14,col:P.orD,w:700});txt(c,'egzoz',655,112,{sz:14,col:P.blueD,w:700});txt(c,'uzaktan',655,134,{sz:14,col:P.tealD,w:700});
    txt(c,'İstasyon kaynak katkılarının toplamını ölçer',300,40,{sz:18,al:'center',w:700});}
  if(m==='q3'){const v=Math.round(12+ps.filter(p=>p.y>300).length*.15);txt(c,'Konutların yarısında doğal gaza geçiş senaryosu',360,40,{sz:18,al:'center',w:700});txt(c,`PM₂.₅ ≈ ${v} µg/m³`,372,g(372)-70,{sz:17,w:700,bg:P.bg})}
  U.station(c,372,g(372));
}};

// 3. Süreçler
SC.process={init(S){const r=rng(9);S.d=[...Array(70)].map(()=>({a:r()*6.28,r:Math.sqrt(r()),f:r(),w:r()}))},draw(c,t,dt,s,S){
  const T=t%13;const gy=380;
  line(c,[[20,gy],[700,gy]],{lw:2});
  U.chimney(c,80,gy,90,18);
  const names=['salınım','taşınım','karışım','dönüşüm','uzaklaşma'],tt=[0,2.2,4.6,7,9.4];
  const ph=tt.reduce((a,v,i)=>T>=v?i:a,0);
  names.forEach((n,i)=>{const x=70+i*140;box(c,x-58,24,116,34,i===ph?P.yel:P.panel,{r:17,stroke:i===ph?P.ink:P.faint});txt(c,n,x,41,{sz:16,al:'center',w:i===ph?700:500})});
  const prog=ease(T/9);const cx=lerp(80,560,prog),cy=lerp(gy-100,gy-150,ease(T/4))+Math.sin(T)*6;
  const sg=lerp(6,70,ease((T-2)/6));
  for(let i=0;i<4;i++){const y=130+i*14,x=(T*90+i*170)%760-40;arrow(c,x,y,x+50,y,{col:P.blue,lw:2.5,hd:8})}
  const chem=ease((T-7)/1.8),fall=cl((T-9.4)/2.6);
  for(const d of S.d){let x=cx+Math.cos(d.a)*d.r*sg*1.2,y=cy+Math.sin(d.a)*d.r*sg*.6;
    if(T<2.2){x=lerp(80,x,ease(T/2.2)*d.f+.1);}
    let al=1;if(d.w<.45&&fall>0){y=lerp(y,gy-3,ease(fall*1.3-d.f*.3));if(y>gy-5)al=1-cl((fall-.6)*3)}
    c.globalAlpha=al*.85;dot(c,x,y,3.2,d.f<chem?P.tealD:P.smoke)}c.globalAlpha=1;
  if(T>9.4){U.box(c,560,82,110,34,P.panel,{r:17});for(let i=0;i<8;i++){const x=570+i*12,y=125+((T*120+i*37)%220);if(y<gy)line(c,[[x,y],[x-3,y+10]],{col:P.blueD,lw:2})}}
  txt(c,'baca',80,gy+22,{sz:15,al:'center',col:P.mute});
  const cap=['Kirletici kaynaktan salınır','Ortalama rüzgârla taşınır','Türbülansla karışır ve seyrelir','Kimyasal olarak dönüşür','Kuru ve ıslak birikimle uzaklaşır'][ph];
  txt(c,cap,360,425,{sz:18,al:'center',w:700});
}};

// 4. Üç bileşen
SC.three={init(S){S.r=rng(2);S.d=[]},draw(c,t,dt,s,S){
  const cards=[{y:70,n:'Emisyonlar',d:'malzeme',col:P.or,k:'E'},{y:200,n:'Meteoroloji',d:'fırın ve kaşık',col:P.blue,k:'M'},{y:330,n:'Süreç denklemleri',d:'tarif',col:P.teal,k:'S'}];
  const mx=340,my=225;
  cards.forEach(q=>{const on=s.hl===q.k;box(c,20,q.y-34,190,68,q.col,{r:10,lw:on?3:1.5});txt(c,q.n,36,q.y-8,{sz:18,w:700});txt(c,q.d,36,q.y+16,{sz:15,col:P.ink})});
  S.acc=(S.acc||0)+dt*14;while(S.acc>1){S.acc--;const i=Math.floor(S.r()*3);S.d.push({i,u:0,o:(S.r()-.5)*16})}
  S.d=S.d.filter(d=>(d.u+=dt*.55)<1);
  for(const d of S.d){const q=cards[d.i];const x0=210,y0=q.y,u=ease(d.u);const x=lerp(x0,mx-60,u),y=lerp(y0,my,u*u)+d.o*(1-u);dot(c,x,y,4,q.col)}
  box(c,mx-60,my-60,120,120,P.panel,{r:14});
  c.save();c.translate(mx,my);c.rotate(t*.8);c.beginPath();for(let i=0;i<16;i++){const a=i/16*6.283,rr=i%2?28:36;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fillStyle=P.yel;c.fill();c.stroke();dot(c,0,0,9,P.panel);c.restore();
  txt(c,'model',mx,my+78,{sz:16,al:'center',w:700});
  arrow(c,mx+64,my,488,my,{lw:3});
  const N=7,x0=495,y0=110,cs=30,rev=((t%10)/5);
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const d=Math.hypot(i-3.2,j-3.6),v=Math.exp(-d*d/6)*.9+.08*Math.sin(i*1.7+j);const on=(i+j)/(2*N)<rev;box(c,x0+i*cs,y0+j*cs,cs,cs,on?U.heat(v):P.bg,{r:0,lw:.6,stroke:P.faint})}
  U.box(c,x0,y0,cs*N,cs*N,null,{r:0});
  txt(c,'derişim alanı',x0+cs*N/2,y0+cs*N+22,{sz:16,al:'center',w:700});
  txt(c,'her hücre ve zaman adımı için derişim',x0+cs*N/2,y0+cs*N+44,{sz:14,al:'center',col:P.mute});
}};

// 5. Kütle dengesi kutusu
SC.massbox={init(S){S.r=rng(21);S.p=[];S.f={E:0,Fin:0,Fout:0,P:0,L:0};S.fx=[]},draw(c,t,dt,s,S){
  const X0=150,X1=470,Y0=110,Y1=340,gy=360,r=S.r;
  const E=s.v.E,u=s.v.u,k=s.v.k,Pr=1.2;const vx=u*22;
  const ev={E:0,Fin:0,Fout:0,P:0,L:0};
  const spawn=(rate,fn)=>{let n=rate*dt;while(n>0){if(r()<Math.min(1,n))fn();n--}};
  spawn(E,()=>{S.p.push({x:300+r()*4-2,y:Y1-62,vx:0,vy:-30,dep:0});ev.E++});
  spawn(u*1.4,()=>{S.p.push({x:X0+2,y:Y0+10+r()*(Y1-Y0-20),vx:0,vy:0,dep:0});ev.Fin++});
  spawn(Pr,()=>{const p={x:X0+20+r()*(X1-X0-40),y:Y0+20+r()*(Y1-Y0-60),vx:0,vy:0,dep:0};S.p.push(p);S.fx.push({x:p.x,y:p.y,a:0});ev.P++});
  for(const p of S.p){
    if(p.dep){p.dep+=dt;p.y=Math.min(Y1-3,p.y+dt*140);continue}
    if(r()<k*dt){p.dep=.001;ev.L++;continue}
    p.vx+=(r()-.5)*90*dt;p.vy+=(r()-.5)*90*dt;p.vx*=.96;p.vy*=.96;
    p.x+=(vx+p.vx)*dt;p.y+=p.vy*dt;
    if(p.y<Y0+4){p.y=Y0+4;p.vy=Math.abs(p.vy)}if(p.y>Y1-4){p.y=Y1-4;p.vy=-Math.abs(p.vy)}if(p.x<X0+3){p.x=X0+3;p.vx=Math.abs(p.vx)}
  }
  S.p=S.p.filter(p=>{if(p.dep>.9)return false;if(p.x>X1){ev.Fout++;S.out=(S.out||[]);S.out.push({x:p.x,y:p.y,a:0});return false}return true});
  if(S.p.length>700)S.p.splice(0,S.p.length-700);
  for(const k2 in ev)S.f[k2]+= (ev[k2]/Math.max(dt,1e-3)-S.f[k2])*Math.min(1,dt*.8);
  const M=S.p.filter(p=>!p.dep).length;
  // zemin ve kutu
  line(c,[[20,gy],[700,gy]],{lw:2});
  c.save();c.setLineDash([8,6]);U.box(c,X0,Y0,X1-X0,Y1-Y0,s.hl==='M'?'rgba(247,220,111,.25)':null,{r:4,lw:s.hl==='M'?3:2});c.restore();
  txt(c,'kontrol hacmi',X0+8,Y0-14,{sz:15,col:P.mute});
  U.chimney(c,300,Y1,60,14);
  for(const p of S.p){c.globalAlpha=p.dep?1-p.dep:.85;dot(c,p.x,p.y,3,p.dep?P.co:P.smoke)}c.globalAlpha=1;
  S.fx=S.fx.filter(f=>(f.a+=dt)<.7);for(const f of S.fx){c.globalAlpha=1-f.a/.7;c.beginPath();c.arc(f.x,f.y,4+f.a*16,0,7);c.strokeStyle=P.tealD;c.lineWidth=2;c.stroke()}c.globalAlpha=1;
  S.out=(S.out||[]).filter(o=>(o.a+=dt)<1.2);for(const o of S.out){c.globalAlpha=1-o.a/1.2;dot(c,o.x+o.a*vx,o.y,3,P.smoke)}c.globalAlpha=1;
  const wF=v=>1.5+Math.min(14,v*1.1);
  const hlw=(k2,fn)=>U.glow(c,s.hl===k2,fn);
  hlw('Fin',()=>arrow(c,40,225,X0-6,225,{col:P.blueD,lw:wF(S.f.Fin)}));txt(c,`F_in ≈ ${fmt(S.f.Fin,1)}/s`,40,196,{sz:15,w:700,col:P.blueD});
  hlw('Fout',()=>arrow(c,X1+6,225,580,225,{col:P.blueD,lw:wF(S.f.Fout)}));txt(c,`F_out ≈ ${fmt(S.f.Fout,1)}/s`,X1+10,196,{sz:15,w:700,col:P.blueD});
  hlw('E',()=>arrow(c,300,Y1-64,300,Y1-110,{col:P.orD,lw:wF(S.f.E)}));txt(c,`E ≈ ${fmt(S.f.E,1)}/s`,312,Y1-96,{sz:15,w:700,col:P.orD});
  txt(c,`P ≈ ${fmt(S.f.P,1)}/s`,X0+12,Y0+18,{sz:15,w:700,col:P.tealD});
  hlw('L',()=>arrow(c,420,Y1-30,420,gy+26,{col:P.coD,lw:wF(S.f.L)}));txt(c,`L ≈ ${fmt(S.f.L,1)}/s`,430,gy+18,{sz:15,w:700,col:P.coD});
  // M göstergesi
  const Mmax=120,Meq=(E+u*1.4+Pr)/(k+vx/(X1-X0)+1e-6);
  const gx=630,gh=Y1-Y0;box(c,gx,Y0,34,gh,P.panel,{r:5});
  const hM=Math.min(1,M/Mmax)*gh;U.glow(c,s.hl==='M',()=>box(c,gx,Y1-hM,34,hM,P.yel,{r:5}));
  const ye=Y1-Math.min(1,Meq/Mmax)*gh;c.save();c.setLineDash([5,4]);line(c,[[gx-10,ye],[gx+44,ye]],{col:P.coD,lw:2});c.restore();
  txt(c,'M',gx+17,Y0-30,{sz:18,w:700,al:'center'});txt(c,fmt(M),gx+17,Y0-10,{sz:15,al:'center',w:700});
  txt(c,'denge',gx-14,ye,{sz:13,al:'right',col:P.coD,w:700});
  S.dm=(S.dm||0)*.97+(ev.E+ev.Fin+ev.P-ev.Fout-ev.L)*.03;s.set('#mb-dm',S.dm>=0?'artmaktadır':'azalmaktadır');
}};

// 6. Milyonlarca kutu
SC.grid={init(S){S.nx=16;S.ny=9;S.C=new Float32Array(S.nx*S.ny)},draw(c,t,dt,s,S){
  const {nx,ny,C}=S,x0=40,y0=60,cw=40,ch=36,u=s.v.u;const N=new Float32Array(C);
  const src=[[4,5],[5,5],[4,6],[9,3]];
  const ang=Math.sin(t*.25)*.6,ux=Math.cos(ang)*u,uy=Math.sin(ang)*u;
  const h=Math.min(dt,.04)*3;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const id=j*nx+i,v=C[id];
    const fx=v*Math.abs(ux)*h*.5,fy=v*Math.abs(uy)*h*.5,df=v*h*.15;
    const ti=i+Math.sign(ux),tj=j+Math.sign(uy);
    N[id]-=fx+fy+v*h*.02;
    if(ti>=0&&ti<nx)N[j*nx+ti]+=fx; if(tj>=0&&tj<ny)N[tj*nx+i]+=fy;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const ii=i+a,jj=j+b;if(ii>=0&&ii<nx&&jj>=0&&jj<ny){N[jj*nx+ii]+=df/4;N[id]-=df/4}});
  }
  src.forEach(([i,j])=>N[j*nx+i]+=h*1.2);C.set(N);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){box(c,x0+i*cw,y0+j*ch,cw,ch,U.heat(Math.min(1,C[j*nx+i]*.55)),{r:0,lw:.6,stroke:P.faint})}
  U.box(c,x0,y0,nx*cw,ny*ch,null,{r:0});
  src.forEach(([i,j])=>{dot(c,x0+i*cw+cw/2,y0+j*ch+ch/2,4,P.ink)});
  for(let a=0;a<3;a++){const x=90+a*230,y=y0+ny*ch+34;arrow(c,x,y,x+ux*18+12,y+uy*18,{col:P.blueD,lw:3})}
  txt(c,'rüzgâr',40,y0+ny*ch+34,{sz:14,col:P.blueD,w:700});
  const hi=Math.floor(t/3)%(nx*ny),pi=[6,4];const bx=x0+pi[0]*cw,by=y0+pi[1]*ch;
  U.box(c,bx,by,cw,ch,null,{r:0,lw:3.5});
  txt(c,'her hücre bir kontrol hacmidir',bx+cw/2,y0-22,{sz:16,al:'center',w:700,bg:P.bg});line(c,[[bx+cw/2,y0-12],[bx+cw/2,by]],{lw:1.5});
  txt(c,'● emisyon',x0+nx*cw,y0-22,{sz:14,al:'right',col:P.mute});
}};

// 7. Üstel yaklaşım eğrisi
SC.curve={draw(c,t,dt,s,S){
  const E=s.v.E,k=s.v.k,M0=s.v.M0;const X=70,Y=40,W=600,H=330,Tm=30;
  const eq=E/k;S.ym=lerp(S.ym||200,Math.max(eq,M0,10)*1.2,Math.min(1,dt*4));const ym=S.ym;
  U.axes(c,X,Y,W,H,{xl:'zaman t',yl:'kutudaki kütle M'});
  for(let i=0;i<=6;i++){const x=X+i/6*W;txt(c,fmt(i*5),x,Y+H+16,{sz:13,al:'center',col:P.mute})}
  const px=tt=>X+tt/Tm*W,py=m=>Y+H-m/ym*H;
  const Mf=tt=>eq+(M0-eq)*Math.exp(-k*tt);
  c.save();c.setLineDash([7,6]);U.glow(c,s.hl==='Ek',()=>line(c,[[X,py(eq)],[X+W,py(eq)]],{col:P.coD,lw:2}));c.restore();
  txt(c,`denge E/k = ${fmt(eq,0)}`,X+W,py(eq)-14,{sz:15,al:'right',col:P.coD,w:700});
  const tau=1/k;if(tau<Tm){c.save();c.setLineDash([3,4]);U.glow(c,s.hl==='k',()=>line(c,[[px(tau),Y+H],[px(tau),py(Mf(tau))]],{col:P.blueD,lw:2}));c.restore();txt(c,`τ = 1/k = ${fmt(tau,1)}`,px(tau)+6,Y+H-14,{sz:14,col:P.blueD,w:700});dot(c,px(tau),py(Mf(tau)),5,P.blueD);txt(c,'farkın %63\'ü kapanır',px(tau)+8,py(Mf(tau))+(M0>eq?16:-16),{sz:13,col:P.blueD})}
  const tp=Math.min(Tm,(t%10)/8*Tm);
  c.beginPath();for(let i=0;i<=200;i++){const tt=i/200*tp;const x=px(tt),y=py(Mf(tt));i?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=P.orD;c.lineWidth=3.5;c.stroke();
  U.glow(c,s.hl==='M0',()=>dot(c,px(0),py(M0),6,P.tealD));txt(c,'M₀',px(0)+10,py(M0)-12,{sz:15,col:P.tealD,w:700});
  dot(c,px(tp),py(Mf(tp)),7,P.or);c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  txt(c,`M = ${fmt(Mf(tp),0)}`,px(tp)+12,py(Mf(tp))-16,{sz:16,w:700,bg:P.bg});
}};

// 8. Küvet: yaşam süresi
SC.tub={init(S){S.M=20;S.ages=[];S.r=rng(4);S.d={x:0,y:0,a:0,st:'in'}},draw(c,t,dt,s,S){
  const E=s.v.E,k=s.v.k,r=S.r;const X0=180,X1=520,Yb=360,Hm=230;
  S.M+= (E-k*S.M)*dt;S.M=cl(S.M,0,100);
  const lvl=Yb-S.M/100*Hm;
  // musluk
  box(c,110,60,120,20,P.panel,{r:4});box(c,214,60,16,46,P.panel,{r:3});
  const sw=2+E*1.6;c.fillStyle=P.blue;c.fillRect(222-sw/2,106,sw,lvl-106);
  U.glow(c,s.hl==='E',()=>txt(c,`E, emisyon = ${fmt(E,1)}`,100,40,{sz:16,w:700,col:P.blueD}));
  // küvet
  c.fillStyle='rgba(127,179,213,.45)';c.fillRect(X0,lvl,X1-X0,Yb-lvl);
  c.beginPath();c.moveTo(X0,lvl);for(let x=X0;x<=X1;x+=10)c.lineTo(x,lvl+Math.sin(x*.05+t*3)*2);c.strokeStyle=P.blueD;c.lineWidth=2;c.stroke();
  line(c,[[X0,120],[X0,Yb],[X1,Yb],[X1,120]],{lw:3});
  U.glow(c,s.hl==='M',()=>txt(c,`M, sistemdeki kütle = ${fmt(S.M,0)}`,X0+12,lvl-16,{sz:16,w:700}));
  // gider
  const L=k*S.M,dw=2+L*.9;box(c,X1-60,Yb,18,26,P.panel,{r:2});c.fillStyle=P.blue;c.fillRect(X1-51-dw/2,Yb+26,dw,40);
  U.glow(c,s.hl==='L',()=>txt(c,`L = kM = ${fmt(L,1)}, kayıp`,X1-50,Yb+82,{sz:16,w:700,col:P.coD,al:'center'}));
  // işaretli damla
  const d=S.d;
  if(d.st==='in'){d.x=222;d.y=lerp(110,lvl+20,cl(d.a/0.6));d.a+=dt;if(d.a>.6){d.st='w';d.a=0;d.x=222;d.y=lvl+20}}
  else if(d.st==='w'){d.a+=dt;d.x=cl(d.x+(r()-.5)*260*dt+Math.sin(t)*20*dt,X0+8,X1-8);d.y=cl(d.y+(r()-.5)*260*dt,lvl+8,Yb-8);if(r()<k*dt){d.st='out';d.o=0;S.ages.push(d.a);if(S.ages.length>25)S.ages.shift()}}
  else{d.o+=dt;d.x=lerp(d.x,X1-51,dt*8);d.y=lerp(d.y,Yb+50,dt*6);if(d.o>.7){d.st='in';d.a=0}}
  dot(c,d.x,d.y,7,P.co);c.lineWidth=1.5;c.strokeStyle=P.ink;c.stroke();
  txt(c,d.st==='w'?`kalış süresi ${fmt(d.a,1)} s`:d.st==='out'?'damla sistemden çıktı':'yeni damla sisteme giriyor',X1+20,150,{sz:15,w:700,col:P.coD});
  const avg=S.ages.length?S.ages.reduce((a,b)=>a+b,0)/S.ages.length:0;
  txt(c,`ortalama kalış, ${S.ages.length} damla`,X1+20,190,{sz:14,col:P.mute});
  txt(c,S.ages.length?`${fmt(avg,1)} s`:'…',X1+20,214,{sz:22,w:700});
  U.glow(c,s.hl==='tau',()=>txt(c,`τ = 1/k = ${fmt(1/k,1)} s`,X1+20,252,{sz:18,w:700,col:P.blueD}));
}};

// 9. Ne kadar uzağa
SC.dist={draw(c,t,dt,s,S){
  const u=s.v.u;const R=[['NO₂, yaz öğle',4],['NO₂, kış',24],['SO₂',36],['Kaba toz',12],['PM₂.₅',156],['CO',45*24],['CH₄',9.5*8760]];
  const x0=200,x1=690,lg=v=>x0+(Math.log10(v))/Math.log10(40000)*(x1-x0);
  [1,10,100,1000,10000].forEach(v=>{const x=lg(v);line(c,[[x,40],[x,392]],{col:P.faint,lw:1});txt(c,v>=1000?fmt(v/1000)+' bin km':v+' km',x,410,{sz:13,al:'center',col:P.mute})});
  txt(c,'Dünya çevresi 40 bin km',x1,28,{sz:13,al:'right',col:P.mute});
  R.forEach(([n,h],i)=>{const y=62+i*48,km=u*h*3.6;const k=Math.min(km,40000),w=Math.max(4,lg(Math.max(1,k))-x0)*eo((t-i*.15)/1.6);
    txt(c,n,x0-12,y,{sz:15,al:'right',w:700});
    box(c,x0,y-11,w,22,i<4?P.blue:i<5?P.or:P.co,{r:4});
    const ph=((t*.35+i*.13)%1);dot(c,x0+w*ph,y,5,P.ink);
    const lab=km>=40000?'bütün gezegen':km>=1000?`≈ ${fmt(km/1000,km<10000?1:0)} bin km`:`≈ ${fmt(km,0)} km`;
    const tx=x0+w+8;txt(c,lab,Math.min(tx,x1-4),y,{sz:14,w:700,al:tx>x1-90?'right':'left',bg:tx>x1-90?P.bg:null})});
  txt(c,`mesafe = u × τ,  u = ${fmt(u,1)} m/s`,x0,436,{sz:15,col:P.mute});
}};

// 10. Bolu kutusu
SC.bolu={init(S){const r=rng(8);S.q=[...Array(700)].map(()=>[r(),r()])},draw(c,t,dt,s,S){
  const H=s.v.H,E=s.v.E,h=s.v.h;const gy=390,x0=110,x1=610;const sc=.62;
  sky(c);
  const g=x=>x<x0?gy-(x0-x)*1.2:x>x1?gy-(x-x1)*1.2:gy;
  c.beginPath();c.moveTo(0,VH);for(let x=0;x<=VW;x+=10)c.lineTo(x,g(x)-U.ridge(2,10,16)(x/VW)*(x<x0||x>x1?1:0));c.lineTo(VW,VH);c.fillStyle=P.mtn2;c.fill();c.stroke();
  const top=gy-H*sc;
  c.fillStyle='rgba(247,220,111,.18)';c.fillRect(x0,top,x1-x0,gy-top);
  const mass=E*h;const n=Math.min(700,Math.round(mass*1.4));
  for(let i=0;i<n;i++){const [a,b]=S.q[i];const x=x0+4+a*(x1-x0-8)+Math.sin(t*.8+i)*2,y=gy-4-b*(gy-top-8);c.globalAlpha=.75;dot(c,x,y,2.5,P.smoke)}c.globalAlpha=1;
  c.save();c.setLineDash([9,7]);line(c,[[x0-40,top],[x1+40,top]],{col:P.co,lw:2.5});c.restore();
  arrow(c,x1+60,gy,x1+60,top,{lw:1.5,hd:7});arrow(c,x1+60,top,x1+60,gy,{lw:1.5,hd:7});
  U.glow(c,s.hl==='H',()=>txt(c,`H = ${fmt(H)} m`,x1+52,(gy+top)/2,{sz:16,w:700,bg:P.bg,al:'right'}));
  for(let i=0;i<8;i++){U.house(c,250+i*30,gy,.8)}
  const C=Math.floor(E*h*1e9/(1e4*8e3*H)+1e-9);
  txt(c,`Δ derişim ≈ ${fmt(C,0)} µg/m³`,360,60,{sz:24,w:700,al:'center',bg:P.bg});
  txt(c,'aynı kütle, farklı karışım yüksekliği',360,92,{sz:15,al:'center',col:P.mute});
  txt(c,'10 km × 8 km ova',(x0+x1)/2,gy+24,{sz:14,al:'center',col:P.mute});
  s.set('#b-c',fmt(C,0));s.set('#b-m',fmt(E*h,0));s.set('#b-v',fmt(8e7*H/1e9,1));
}};

// 11. Kaynak ve alıcı
SC.srcrec={draw(c,t,dt,s,S){
  const T=t%8;
  txt(c,'Kaynak yönelimli model',24,26,{sz:17,w:700});txt(c,'emisyon → derişim',24,48,{sz:14,col:P.mute});
  U.chimney(c,60,190,70,14);U.house(c,110,190,1);box(c,140,174,32,14,P.blue,{r:4});line(c,[[20,190],[200,190]],{lw:2});
  for(let i=0;i<4;i++){const x=220+((T*60+i*45)%180);arrow(c,x,130,x+26,130,{col:P.orD,lw:3,hd:8})}
  const mx=440;for(let i=0;i<8;i++)for(let j=0;j<4;j++){const v=Math.exp(-((i-2)**2+(j-2)**2)/5)*ease(T/2);box(c,mx+i*30,70+j*28,30,28,U.heat(v),{r:0,lw:.5,stroke:P.faint})}U.box(c,mx,70,240,112,null,{r:0});
  txt(c,'tahmin edilen derişim haritası',mx+120,200,{sz:14,al:'center',col:P.mute});
  line(c,[[20,232],[700,232]],{col:P.faint,lw:1});
  txt(c,'Alıcı modelleri, PMF ve CMB',24,262,{sz:17,w:700});txt(c,'ölçüm → kaynak',24,284,{sz:14,col:P.mute});
  const fx=600,fy=360;c.beginPath();c.arc(fx,fy,44,0,7);c.fillStyle=P.panel;c.fill();c.stroke();
  const r=rng(3);for(let i=0;i<60;i++){const a=r()*6.28,rr=Math.sqrt(r())*38;dot(c,fx+Math.cos(a)*rr,fy+Math.sin(a)*rr,2,[P.or,P.blue,P.yelD,P.teal][i%4])}
  txt(c,'filtre örneği',fx,fy+60,{sz:14,al:'center',col:P.mute});
  for(let i=0;i<4;i++){const x=540-((T*60+i*45)%180);arrow(c,x,fy,x-26,fy,{col:P.tealD,lw:3,hd:8})}
  const sp=ease((T-1.5)/2.5);const parts=[['ısınma',.45,P.or],['trafik',.25,P.blue],['sanayi',.12,P.yel],['bölge dışı',.18,P.teal]];
  let y=310;parts.forEach(([n,f,col],i)=>{const hgt=f*120;const yy=lerp(310+i*0,y,sp);box(c,90,yy+i*6*sp,44,hgt,col,{r:3});if(sp>.6){c.globalAlpha=(sp-.6)/.4;txt(c,n,144,yy+i*6*sp+hgt/2,{sz:14,w:700});c.globalAlpha=1}y+=hgt});
  txt(c,'paylar temsilî',220,440,{sz:12,col:P.mute});
}};

// 12. Euler ve Lagrange
SC.eulag={draw(c,t,dt,s,S){
  const T=t%9,cx=lerp(60,660,T/9),cy=f=>f+Math.sin(T*1.4)*14;const sg=18+T*3;
  txt(c,'Euler yaklaşımı, sabit ızgarada derişim değişimi',24,24,{sz:16,w:700});
  const nx=18,cw=36,y0=50,ch=34;
  for(let j=0;j<4;j++)for(let i=0;i<nx;i++){const x=24+i*cw+cw/2,y=y0+j*ch+ch/2;const v=Math.exp(-((x-cx)**2+(y-cy(y0+2*ch))**2)/(2*sg*sg))*1.1;box(c,24+i*cw,y0+j*ch,cw,ch,U.heat(v),{r:0,lw:.6,stroke:P.faint})}
  U.box(c,24,y0,nx*cw,4*ch,null,{r:0});
  const oi=11,ox=24+oi*cw;U.box(c,ox,y0+ch,cw,ch,null,{r:0,lw:3.5});
  // gözlemci hücre zaman serisi
  S.ts=S.ts||[];const ov=Math.exp(-((ox+cw/2-cx)**2+(y0+1.5*ch-cy(y0+2*ch))**2)/(2*sg*sg));S.ts.push(ov);if(S.ts.length>220)S.ts.shift();
  c.beginPath();S.ts.forEach((v,i)=>{const x=480+i,y=215-v*30;i?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle=P.orD;c.lineWidth=2;c.stroke();
  txt(c,'bu hücrede zamanla derişim',480,232,{sz:13,col:P.mute});
  line(c,[[20,250],[700,250]],{col:P.faint,lw:1});
  txt(c,'Lagrange yaklaşımı, akışla birlikte hareket eden parsel',24,276,{sz:16,w:700});
  const r=rng(5);for(let i=0;i<50;i++){const a=r()*6.28,rr=Math.sqrt(r())*sg;dot(c,cx+Math.cos(a)*rr*1.3,cy(360)+Math.sin(a)*rr*.6,2.5,P.smoke)}
  S.tr=S.tr||[];if(T<.05)S.tr=[];S.tr.push([cx,cy(360)]);if(S.tr.length>400)S.tr.shift();
  line(c,S.tr,{col:P.blueD,lw:2,dash:[4,4]});
  c.beginPath();c.arc(cx,cy(360),12,0,7);c.fillStyle=P.yel;c.fill();c.stroke();
  txt(c,'parsel',cx,cy(360)-26,{sz:14,al:'center',w:700});
}};

// 13. Çevrimdışı ve çevrimiçi
SC.online={init(S){S.r=rng(6);S.d=[]},draw(c,t,dt,s,S){
  txt(c,'Çevrimdışı bağlantı, WRF ve CMAQ',24,24,{sz:16,w:700});
  box(c,30,60,110,60,P.blue,{r:10});txt(c,'WRF',85,90,{sz:18,w:700,al:'center'});
  c.beginPath();c.ellipse(240,70,40,10,0,0,7);c.fillStyle=P.panel;c.fill();c.stroke();c.fillRect(200,70,80,46);line(c,[[200,70],[200,116]]);line(c,[[280,70],[280,116]]);c.beginPath();c.ellipse(240,116,40,10,0,0,Math.PI);c.fill();c.stroke();
  txt(c,'saklanan çıktı',240,138,{sz:13,al:'center',col:P.mute});
  box(c,340,60,110,60,P.or,{r:10});txt(c,'CMAQ',395,90,{sz:18,w:700,al:'center'});
  ['A','B','C'].forEach((n,i)=>{box(c,540,40+i*36,140,28,P.panel,{r:14});txt(c,`emisyon senaryosu ${n}`,610,54+i*36,{sz:13,al:'center'});});
  const fl=(x0,y0,x1,y1,ph)=>{for(let i=0;i<3;i++){const u=((t*.6+i/3+ph)%1);dot(c,lerp(x0,x1,u),lerp(y0,y1,u),4,P.blueD)}};
  fl(140,90,200,90,0);fl(280,90,340,90,.3);[0,1,2].forEach(i=>fl(450,90,540,54+i*36,i*.2));
  txt(c,'tek meteoroloji koşusu, çok sayıda senaryo',395,150,{sz:14,al:'center',col:P.tealD,w:700});
  line(c,[[20,190],[700,190]],{col:P.faint,lw:1});
  txt(c,'Çevrimiçi bağlantı, WRF-Chem',24,214,{sz:16,w:700});
  box(c,40,250,280,150,P.panel,{r:12});line(c,[[180,262],[180,388]],{col:P.faint});
  txt(c,'meteoroloji',110,325,{sz:16,al:'center',w:700});txt(c,'kimya',250,325,{sz:16,al:'center',w:700});
  const a=t*2;c.save();c.translate(180,325);for(const sgn of [1,-1]){c.beginPath();c.arc(0,0,58,sgn>0?-2.6:0.5,sgn>0?-.5:2.6);c.strokeStyle=sgn>0?P.blueD:P.tealD;c.lineWidth=3;c.stroke()}c.restore();
  dot(c,180+Math.cos(a)*58,325+Math.sin(a)*58,5,P.ink);
  txt(c,'her zaman adımında karşılıklı etkileşim',180,418,{sz:14,al:'center',col:P.mute});
  // aerosol geri beslemesi
  const hz=.5+.5*Math.sin(t*.7);U.sun(c,600,240,20,t);
  for(let i=0;i<5;i++){const x=545+i*25;arrow(c,x+30,262,x+10,330+ (1-hz)*40,{col:P.yelD,lw:2+ (1-hz)*2,hd:7})}
  c.globalAlpha=.25+hz*.55;box(c,450,300,250,24,P.smoke,{r:12,stroke:null});c.globalAlpha=1;
  txt(c,'aerosol tabakası',460,288,{sz:13,col:P.mute});
  const pbl=420-lerp(70,30,hz);c.save();c.setLineDash([6,5]);line(c,[[450,pbl],[700,pbl]],{col:P.co,lw:2});c.restore();line(c,[[450,420],[700,420]],{lw:2});
  txt(c,'sınır tabaka incelir',575,pbl-12,{sz:13,al:'center',col:P.coD,w:700});
}};

// 14. İstatistiksel model: istasyonlardan alana
SC.krig={draw(c,t,dt,s,S){
  const st=[[90,90,.3],[210,300,.8],[330,150,.55],[450,340,.9],[560,110,.25],[640,280,.5],[300,390,.7],[140,220,.45]];
  const T=t%9,rev=ease((T-1)/3);
  const nx=48,ny=28,cw=VW/nx,ch=VH/ny;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i+.5)*cw,y=(j+.5)*ch;let ws=0,vs=0,dm=1e9;for(const [a,b,v] of st){const d=Math.hypot(x-a,y-b)+1;dm=Math.min(dm,d);const w=1/d**2.2;ws+=w;vs+=w*v}
    const on=dm<rev*420;if(on){c.fillStyle=U.heat(vs/ws);c.fillRect(i*cw,j*ch,cw+.5,ch+.5)}}
  st.forEach(([a,b,v],i)=>{const k=eo((T-i*.1)/.5);c.beginPath();c.arc(a,b,9*k,0,7);c.fillStyle=P.ink;c.fill();txt(c,`${Math.round(v*60+10)}`,a+13,b-12,{sz:14,w:700,bg:P.bg})});
  txt(c,'istasyon değerlerinin alana enterpolasyonu',360,430,{sz:15,al:'center',w:700,bg:P.bg});
}};

// 15. Ölçekler
SC.scales={draw(c,t,dt,s,S){
  const B=[['CFD',0,3,P.blue],['Sokak kanyonu',1,2.48,P.blue],['Yol hattı',.7,3,P.blue],['Gauss dumanı (AERMOD)',1.7,4.7,P.teal],['Puf (CALPUFF)',3,5.48,P.teal],['Lagrange (FLEXPART, HYSPLIT)',3,7.3,P.yel],['Bölgesel CTM (CMAQ, CAMx)',3,6.7,P.or],['Çevrimiçi bağlantı, WRF-Chem',3,6.7,P.or],['Küresel CTM (GEOS-Chem)',4.7,7.6,P.co]];
  const X=30,sc=54,lx=v=>X+v*sc;const Q=[['Baca çevresindeki köyler',3.7],['Bir kentin kış kirliliği',5.5],['Arktik\'e gelen kirlilik',6.7]];
  const qi=Math.floor(t/4.5)%3,q=Q[qi],qx=lx(q[1]);
  c.fillStyle='rgba(247,220,111,.35)';c.fillRect(qx-6,14,12,350);
  B.forEach(([n,a,b,col],i)=>{const y=26+i*37,w=(b-a)*sc*eo((t-i*.08)/1.2);const hit=q[1]>=a&&q[1]<=b;c.globalAlpha=hit?1:.35;box(c,lx(a),y,w,28,col,{r:4});txt(c,n,lx(a)+w+8,y+14,{sz:14,w:hit?700:500});c.globalAlpha=1});
  line(c,[[X,372],[X+8*sc,372]],{lw:1.5});['1 m','10 m','100 m','1 km','10 km','100 km','1000 km','10⁴ km','10⁵ km'].forEach((l,i)=>{line(c,[[lx(i),372],[lx(i),378]]);txt(c,l,lx(i),392,{sz:12,al:'center',col:P.mute})});
  txt(c,q[0],qx,420,{sz:17,al:'center',w:700,bg:P.bg});
}};

// 16. Çözünürlük ve temsil hatası
SC.res={draw(c,t,dt,s,S){
  const opts=[12,4,1.33],dx=opts[Math.round(s.k.r)];S.dx=lerp(S.dx||dx,dx,Math.min(1,dt*5));
  const L=60,X=40,W=640,kx=km=>X+km/L*W;
  const z=km=>740+1150*(1-Math.exp(-(((km-30)/10)**2)))+U.ridge(4,30,160)(km/L)*Math.min(1,Math.abs(km-30)/6);
  const cn=km=>18+95*Math.exp(-(((km-30.3)/1.4)**2));
  const zy=v=>430-(v-650)/1400*150, cy=v=>210-v/120*160;
  // gerçek ve model alanları
  const n=Math.ceil(L/dx),off=30-dx/2-Math.floor((30-dx/2)/dx)*dx;
  const cells=[];for(let a=off-dx;a<L;a+=dx){const b=a+dx;let sz=0,sc=0,m=0;for(let k=Math.max(0,a);k<Math.min(L,b);k+=.1){sz+=z(k);sc+=cn(k);m++}if(m)cells.push([Math.max(0,a),Math.min(L,b),sz/m,sc/m])}
  cells.forEach(([a,b,zz,cc])=>{box(c,kx(a),cy(cc),kx(b)-kx(a),210-cy(cc),'rgba(240,178,122,.55)',{r:0,lw:1});box(c,kx(a),zy(zz),kx(b)-kx(a),430-zy(zz),'rgba(127,179,213,.55)',{r:0,lw:1})});
  const pz=[],pc=[];for(let k=0;k<=L;k+=.2){pz.push([kx(k),zy(z(k))]);pc.push([kx(k),cy(cn(k))])}
  line(c,pz,{lw:2.5});line(c,pc,{lw:2.5,col:P.coD});
  const sx=kx(30.3);U.station(c,sx,zy(z(30.3)));
  const cell=cells.find(([a,b])=>30.3>=a&&30.3<b);
  dot(c,sx,cy(cn(30.3)),6,P.coD);
  txt(c,`istasyon ${fmt(cn(30.3),0)} µg/m³`,sx+12,cy(cn(30.3))-6,{sz:14,w:700,bg:P.bg});
  if(cell){txt(c,`hücre ortalaması ${fmt(cell[3],0)} µg/m³`,sx+12,cy(cell[3])+14,{sz:14,w:700,col:P.orD,bg:P.bg})}
  txt(c,'derişim',X,30,{sz:14,col:P.mute});txt(c,'arazi yüksekliği',X,250,{sz:14,col:P.mute});
  if(cell)txt(c,`model zemini ${fmt(cell[2],0)} m, gerçek ${fmt(z(30.3),0)} m`,sx-12,zy(cell[2])-40,{sz:13,al:'right',bg:P.bg});
  const cost=(12/dx)**3;s.set('#res-c',`${fmt(cost,0)} katı`);
}};

// 17. Hata kaynakları
SC.errors={draw(c,t,dt,s,S){
  const pw=350,ph=210;const P4=[[0,0,'Girdi hatası'],[360,0,'Yapısal hata'],[0,225,'Sayısal hata'],[360,225,'Temsil hatası']];
  P4.forEach(([x,y,n])=>{box(c,x+5,y+5,pw-10,ph-10,P.panel,{r:10,stroke:P.faint});txt(c,n,x+20,y+28,{sz:16,w:700})});
  // girdi: envanter listesi
  ['trafik','sanayi','odun sobası','tarımsal yakma'].forEach((n,i)=>{const y=60+i*30,miss=i===2;c.globalAlpha=miss?(.35+.35*Math.sin(t*3)):1;box(c,30,y,200,24,miss?P.co:P.bg,{r:4,lw:1});txt(c,n,40,y+12,{sz:14});c.globalAlpha=1});
  txt(c,'envanterde eksik',240,132,{sz:13,col:P.coD,w:700});
  // yapısal: profil
  const bx=390,by=190;line(c,[[bx,by],[bx+290,by]],{lw:1});line(c,[[bx,by],[bx,50]],{lw:1});
  line(c,[[bx+40,by],[bx+60,150],[bx+150,135],[bx+260,60]],{lw:3,col:P.ink});
  const k=.5+.5*Math.sin(t);line(c,[[bx+40,by],[bx+60,lerp(150,110,k)],[bx+150,lerp(135,95,k)],[bx+260,60]],{lw:3,col:P.coD,dash:[6,4]});
  txt(c,'gerçek inversiyon',bx+160,150,{sz:13,w:700});txt(c,'modelde daha kalın',bx+160,85,{sz:13,col:P.coD,w:700});
  // sayısal: yayılma
  const T=(t%6)/6;c.beginPath();for(let i=0;i<=300;i++){const x=i/300,w=.015+T*.09,h=.03/Math.sqrt(w*w+.0004)*.8;const y=Math.exp(-((x-.5)**2)/(2*w*w))*Math.min(1,h);i?c.lineTo(30+x*290,410-y*130):c.moveTo(30+x*290,410-y*130)}c.strokeStyle=P.orD;c.lineWidth=3;c.stroke();
  txt(c,'keskin tepe adım adım yayılır',22,284,{sz:13,col:P.mute});
  // temsil
  const gx=390,gy=270;box(c,gx,gy,125,125,'rgba(240,178,122,.35)',{r:0});const r=rng(2);for(let i=0;i<30;i++){U.dot(c,gx+10+r()*120,gy+10+r()*120,2.2,P.smoke)}
  for(let i=0;i<6;i++)U.house(c,gx+40+i*12,gy+50,.5,false);
  U.station(c,gx+70,gy+60);txt(c,'4 km × 4 km hücre',gx+135,gy+30,{sz:13});txt(c,'tek nokta istasyon',gx+135,gy+60,{sz:13,w:700});txt(c,'yolun dibinde',gx+135,gy+82,{sz:13,col:P.mute});
}};

// 18. Yaşam döngüsü
SC.cycle={draw(c,t,dt,s,S){
  const st=['Soruyu\ntanımla','Model\nseç','Girdileri\nhazırla','Meteorolojiyi\ndoğrula','Temel koşu ve\ndeğerlendirme','Duyarlılık ve\nsenaryolar','Yorum ve\nraporlama'];
  const pos=st.map((_,i)=>{const row=i<4?0:1,col=row?6-i:i;return [90+col*180,row?320:120]});
  line(c,pos,{col:P.faint,lw:6});
  const T=(t*.45)%st.length,i0=Math.floor(T),u=ease(T-i0);
  pos.forEach(([x,y],i)=>{const sk=i===3;box(c,x-78,y-32,156,64,i===i0?P.yel:sk?'rgba(236,112,99,.18)':P.panel,{r:12,lw:sk?3:1.5,stroke:sk?P.coD:P.ink});st[i].split('\n').forEach((ln,k)=>txt(c,ln,x,y-10+k*20,{sz:15,al:'center',w:700}))});
  const a=pos[i0],b=pos[(i0+1)%st.length];if(i0<st.length-1){dot(c,lerp(a[0],b[0],u),lerp(a[1],b[1],u)-44,7,P.or)}
  txt(c,'en sık atlanan adım',pos[3][0],pos[3][1]+56,{sz:14,al:'center',col:P.coD,w:700});
  arrow(c,pos[4][0]+40,pos[4][1]-40,pos[2][0]+30,pos[2][1]+40,{col:P.blueD,lw:2,dash:[5,5]});
  txt(c,'sapma durumunda girdilere dönüş',(pos[4][0]+pos[2][0])/2-14,(pos[4][1]+pos[2][1])/2,{sz:13,col:P.blueD,w:700,al:'right',bg:P.bg});
}};
}
