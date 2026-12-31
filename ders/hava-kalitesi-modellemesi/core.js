// Atmosfer Defteri — slayt motoru ve çizim yardımcıları
// Her sahne: SC[name] = {init?(S), draw(c, t, dt, s, S)}; c = sanal 720x450 tuvale ölçeklenmiş ctx
window.SC = {};
window.VW = 720; window.VH = 450;
{
const PAL = {
  light: {bg:'#ffffff', sky:'#eaf3fa', sky2:'#d6e8f5', ink:'#111418', mute:'#6b7480', faint:'#d9dee4', panel:'#f4f6f8',
    blue:'#7fb3d5', blueD:'#3f7fae', teal:'#76d7c4', tealD:'#2e9e88', yel:'#f7dc6f', yelD:'#c9a30f', or:'#f0b27a', orD:'#d07a2c',
    co:'#ec7063', coD:'#c0392b', smoke:'#5d6670', mtn1:'#b9c6d2', mtn2:'#9fb0c0', mtn3:'#8396a8', ground:'#cfd8c4', snow:'#f7f9fb'},
  dark: {bg:'#10151b', sky:'#17222e', sky2:'#1d2c3b', ink:'#e6ecf2', mute:'#9aa6b2', faint:'#2b3541', panel:'#18202a',
    blue:'#6fa3c6', blueD:'#9cc8e6', teal:'#5fc4b0', tealD:'#8fe3d2', yel:'#e8cc5c', yelD:'#f3dc84', or:'#e0a068', orD:'#f2bd8c',
    co:'#dc6155', coD:'#f08a7e', smoke:'#aeb8c2', mtn1:'#2c3a48', mtn2:'#344556', mtn3:'#3e5164', ground:'#2c3a2e', snow:'#c9d3dc'}
};
function isDark(){const a=document.documentElement.dataset.theme;if(a==='dark')return true;if(a==='light')return false;return matchMedia('(prefers-color-scheme: dark)').matches}
window.P = PAL.light;
function setPal(){window.P = isDark()?PAL.dark:PAL.light}
setPal();
new MutationObserver(setPal).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',setPal);

// ---------- yardımcılar ----------
const U = window.U = {};
U.rng = seed => () => {seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
U.cl = (x,a=0,b=1)=>Math.max(a,Math.min(b,x));
U.lerp = (a,b,x)=>a+(b-a)*x;
U.ease = x=>{x=U.cl(x);return x<.5?4*x*x*x:1-(-2*x+2)**3/2};
U.eo = x=>{x=U.cl(x);return 1-(1-x)**3};
U.fmt = (x,d=0)=>x.toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d});
U.sci = (x)=>{if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));const m=x/10**e;return U.fmt(m,1)+'·10'+String(e).split('').map(ch=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(ch)]||'⁻').join('')};
U.rr = (c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
U.box = (c,x,y,w,h,fill,{r=6,lw=1.5,stroke}={})=>{U.rr(c,x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke!==null){c.lineWidth=lw;c.strokeStyle=stroke||P.ink;c.stroke()}};
U.txt = (c,s,x,y,{sz=17,col,al='left',w=600,bl='middle',bg,pad=4}={})=>{
  c.font=`${w} ${sz}px "Atkinson Hyperlegible", system-ui, sans-serif`;c.textAlign=al;c.textBaseline=bl;
  if(bg){const m=c.measureText(s).width;let x0=al==='center'?x-m/2:al==='right'?x-m:x;U.rr(c,x0-pad,y-sz*.62-pad/2,m+2*pad,sz*1.24+pad,5);c.fillStyle=bg;c.fill()}
  c.fillStyle=col||P.ink;c.fillText(s,x,y)};
U.arrow = (c,x1,y1,x2,y2,{col,lw=3,hd=10,dash}={})=>{
  const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return;
  c.save();c.strokeStyle=c.fillStyle=col||P.ink;c.lineWidth=lw;c.lineCap='round';if(dash)c.setLineDash(dash);
  const h=Math.min(hd+lw,L*.6);
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-Math.cos(a)*h*.7,y2-Math.sin(a)*h*.7);c.stroke();c.setLineDash([]);
  c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-Math.cos(a-.42)*h,y2-Math.sin(a-.42)*h);c.lineTo(x2-Math.cos(a+.42)*h,y2-Math.sin(a+.42)*h);c.closePath();c.fill();c.restore()};
U.line = (c,pts,{col,lw=1.5,dash,close}={})=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(close)c.closePath();c.strokeStyle=col||P.ink;c.lineWidth=lw;c.setLineDash(dash||[]);c.stroke();c.setLineDash([])};
U.dot = (c,x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()};
// Deterministik sırt çizgisi
U.ridge = (seed,n,amp)=>{const r=U.rng(seed),a=[];for(let i=0;i<=n;i++)a.push(r());return x=>{const f=U.cl(x)*n,i=Math.floor(f),u=f-i,s=u*u*(3-2*u);const v=(a[i]||0)*(1-s)+(a[Math.min(i+1,n)]||0)*s;return v*amp}};
// Vadi kesiti: x in [0,VW] → zemin yüksekliği (ekran y)
U.valley = (x,base=360,depth=150,w=.36,seed=7)=>{const u=(x/VW-.5)/w;const bowl=depth*(1-Math.exp(-(u*u)*1.4));return base-bowl-U.ridge(seed,9,18)(x/VW)*(.3+Math.min(1,Math.abs(u)))};
U.drawValley = (c,{base=380,depth=170,w=.34,fill,stroke,seed=7,step=6,fn}={})=>{
  const f=fn||(x=>U.valley(x,base,depth,w,seed));c.beginPath();c.moveTo(0,VH);for(let x=0;x<=VW;x+=step)c.lineTo(x,f(x));c.lineTo(VW,VH);c.closePath();
  c.fillStyle=fill||P.mtn2;c.fill();c.lineWidth=1.5;c.strokeStyle=stroke||P.ink;c.stroke();return f};
U.house = (c,x,y,s=1,chim=true,col)=>{c.save();c.translate(x,y);c.scale(s,s);
  c.beginPath();c.moveTo(-12,0);c.lineTo(-12,-14);c.lineTo(0,-24);c.lineTo(12,-14);c.lineTo(12,0);c.closePath();c.fillStyle=col||P.or;c.fill();c.lineWidth=1.3/s;c.strokeStyle=P.ink;c.stroke();
  if(chim){c.fillStyle=P.panel;c.fillRect(5,-27,5,10);c.strokeRect(5,-27,5,10)}
  c.fillStyle=P.yel;c.fillRect(-6,-10,5,5);c.restore()};
U.sun = (c,x,y,r,t=0)=>{c.save();c.translate(x,y);c.strokeStyle=P.yelD;c.lineWidth=2;for(let i=0;i<10;i++){const a=i/10*6.283+t*.3;c.beginPath();c.moveTo(Math.cos(a)*r*1.3,Math.sin(a)*r*1.3);c.lineTo(Math.cos(a)*r*1.7,Math.sin(a)*r*1.7);c.stroke()}
  U.dot(c,0,0,r,P.yel);c.lineWidth=1.5;c.strokeStyle=P.ink;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.restore()};
U.moon = (c,x,y,r)=>{c.save();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=P.yel;c.fill();c.strokeStyle=P.ink;c.lineWidth=1.3;c.stroke();c.beginPath();c.arc(x+r*.45,y-r*.25,r*.85,0,7);c.fillStyle=P.sky;c.fill();c.restore()};
U.station = (c,x,y)=>{c.save();U.box(c,x-9,y-30,18,30,P.panel,{r:3});c.fillStyle=P.blueD;c.fillRect(x-5,y-25,10,6);U.line(c,[[x,y-30],[x,y-44]]);U.dot(c,x,y-46,3.5,P.co);c.restore()};
U.chimney = (c,x,y,h=60,w=14)=>{U.box(c,x-w/2,y-h,w,h,P.panel,{r:2});c.fillStyle=P.co;c.fillRect(x-w/2+1,y-h+8,w-2,5)};
// sıcaklık → renk (mavi..turuncu..mercan)
U.tcol = v=>{v=U.cl(v);const A=[[127,179,213],[247,220,111],[236,112,99]];const i=v<.5?0:1,u=v<.5?v*2:(v-.5)*2;const a=A[i],b=A[i+1];return `rgb(${a.map((q,k)=>Math.round(q+(b[k]-q)*u)).join(',')})`};
// sıcak haritası rengi (beyaz-sarı-turuncu-mercan)
U.heat = v=>{v=U.cl(v);const A=[[255,255,255],[247,220,111],[240,178,122],[236,112,99],[150,50,45]];if(isDark())A[0]=[23,34,46];const f=v*(A.length-1),i=Math.min(A.length-2,Math.floor(f)),u=f-i;return `rgb(${A[i].map((q,k)=>Math.round(q+(A[i+1][k]-q)*u)).join(',')})`};
U.axes = (c,x,y,w,h,{xl,yl}={})=>{U.line(c,[[x,y],[x,y+h],[x+w,y+h]],{lw:1.5});if(xl)U.txt(c,xl,x+w,y+h+34,{sz:15,al:'right',col:P.mute});if(yl)U.txt(c,yl,x+6,y-12,{sz:15,col:P.mute})};
U.hl = (s,k)=>s.hl===k; // vurgulanan terim
U.glow = (c,on,fn)=>{if(!on)return fn();c.save();c.shadowColor=P.yel;c.shadowBlur=18;fn();c.restore()};

// ---------- slayt motoru ----------
const deck=document.getElementById('deck'), slides=[...deck.querySelectorAll('section.s')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const items=[]; // {cv, ctx, name, s, S, sl}
slides.forEach((sl,i)=>{
  sl.dataset.i=i;
  const s={k:{},v:{},hl:null,mode:null,t0:0,i,sl};
  s.set=(sel,txt)=>{const el=sl.querySelector(sel);if(el&&el.textContent!==txt)el.textContent=txt};
  sl._s=s;
  sl.querySelectorAll('input[type=range]').forEach(inp=>{
    const k=inp.dataset.k;const out=sl.querySelector(`output[data-o="${k}"]`);
    const upd=()=>{s.k[k]=+inp.value;if(!(k in s.v))s.v[k]=+inp.value;if(out)out.textContent=(inp.dataset.f?window[inp.dataset.f](+inp.value):U.fmt(+inp.value,+(inp.dataset.d||0)))+(inp.dataset.u||'');sl.dispatchEvent(new Event('upd'))};
    inp.addEventListener('input',upd);upd();
  });
  s.m={};
  sl.querySelectorAll('[data-mode]').forEach(b=>{
    const g=b.dataset.g||'mode';
    if(b.classList.contains('on')){s.m[g]=b.dataset.mode;if(g==='mode')s.mode=b.dataset.mode}
    b.setAttribute('aria-pressed',b.classList.contains('on'));
    b.addEventListener('click',()=>{sl.querySelectorAll(`[data-mode]`).forEach(x=>{if((x.dataset.g||'mode')===g){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)}});s.m[g]=b.dataset.mode;if(g==='mode')s.mode=b.dataset.mode;s.modeT=performance.now()/1000;s.auto=false;sl.dispatchEvent(new Event('upd'))});
  });
  s.tg={};
  sl.querySelectorAll('[data-tog]').forEach(b=>{const k=b.dataset.tog;s.tg[k]=b.classList.contains('on');b.setAttribute('aria-pressed',s.tg[k]);b.addEventListener('click',()=>{s.tg[k]=!s.tg[k];b.classList.toggle('on',s.tg[k]);b.setAttribute('aria-pressed',s.tg[k])})});
  s.setIn=(k,v)=>{const inp=sl.querySelector(`input[data-k="${k}"]`);if(inp){inp.value=v;inp.dispatchEvent(new Event('input'))}};
  sl.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>{s.act=b.dataset.act;s.actT=performance.now()/1000}));
  sl.querySelectorAll('[data-t]').forEach(el=>{el.addEventListener('pointerenter',()=>s.hl=el.dataset.t);el.addEventListener('pointerleave',()=>s.hl=null);el.addEventListener('focus',()=>s.hl=el.dataset.t);el.addEventListener('blur',()=>s.hl=null)});
  sl.querySelectorAll('canvas[data-a]').forEach(cv=>{const it={cv,ctx:cv.getContext('2d'),name:cv.dataset.a,s,S:{},sl,w:0};items.push(it);sl._items=(sl._items||[]).concat(it)});
});
// KaTeX: formüllerdeki renkli terimler
function tex(){
  if(!window.katex)return;
  document.querySelectorAll('[data-tex]').forEach(el=>{
    try{katex.render(el.dataset.tex,el,{displayMode:!el.classList.contains('in'),trust:true,strict:false,throwOnError:false})}catch(e){el.textContent=el.dataset.tex}
    el.querySelectorAll('[class*="tm-"]').forEach(sp=>{const m=[...sp.classList].find(c=>c.startsWith('tm-'));if(!m)return;const k=m.slice(3);const sl=sp.closest('section.s');sp.dataset.t=k;sp.addEventListener('pointerenter',()=>sl._s.hl=k);sp.addEventListener('pointerleave',()=>sl._s.hl=null)});
  });
}
window.addEventListener('load',tex);
if(window.katex)tex();

function size(it){
  const r=it.cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
  const w=Math.round(r.width*dpr),h=Math.round(r.width*VH/VW*dpr);
  if(w&&(it.cv.width!==w||it.cv.height!==h)){it.cv.width=w;it.cv.height=h;it.k=w/VW}
}
const ro=new ResizeObserver(()=>items.forEach(size));items.forEach(it=>ro.observe(it.cv));

let cur=0,last=performance.now()/1000;
function idx(){return Math.round(deck.scrollLeft/deck.clientWidth)}
const ctr=document.getElementById('ctr'),bar=document.getElementById('bar');
function activate(i){
  if(i===cur&&slides[i]._s.t0)return;cur=i;const s=slides[i]._s;s.t0=performance.now()/1000;
  ctr.textContent=`${i+1} / ${slides.length}`;bar.style.width=((i+1)/slides.length*100)+'%';
  document.querySelectorAll('.nav a[data-go]').forEach(a=>a.classList.toggle('on',+a.dataset.go<=i&&(+a.dataset.end>=i)));
  if(slides[i].id&&location.hash!=='#'+slides[i].id)history.replaceState(null,'','#'+slides[i].id);
}
function go(i){i=Math.max(0,Math.min(slides.length-1,i));slides[i].scrollIntoView({behavior:reduce?'auto':'smooth',inline:'start',block:'nearest'})}
window.goSlide=go;
deck.addEventListener('scroll',()=>{const i=idx();if(i!==cur)activate(i)},{passive:true});
document.getElementById('prev').onclick=()=>go(cur-1);
document.getElementById('next').onclick=()=>go(cur+1);
{const L=[...document.querySelectorAll('.nav a[href^="#"]')];L.forEach(a=>a.dataset.go=Math.max(0,slides.findIndex(x=>'#'+x.id===a.getAttribute('href'))));L.forEach((a,i)=>a.dataset.end=i<L.length-1?(+L[i+1].dataset.go-1):slides.length-1)}
document.querySelectorAll('.nav a[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go(+a.dataset.go)}));
addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea,select'))return;
  if(e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&!e.target.matches('button'))){e.preventDefault();go(cur+1)}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(cur-1)}
  else if(e.key==='Home'){go(0)}else if(e.key==='End'){go(slides.length-1)}
});
function fromHash(){const h=location.hash.slice(1);const i=slides.findIndex(x=>x.id===h);if(i>=0){deck.scrollLeft=i*deck.clientWidth;activate(i)}else activate(0)}
fromHash();addEventListener('hashchange',fromHash);
addEventListener('resize',()=>{deck.scrollLeft=cur*deck.clientWidth});

function frame(it,t,dt){
  const sc=SC[it.name];if(!sc||!it.k)return;
  const c=it.ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,it.cv.width,it.cv.height);
  c.setTransform(it.k,0,0,it.k,0,0);
  const s=it.s;for(const k in s.k){s.v[k]+= (s.k[k]-s.v[k])*Math.min(1,dt*6)}
  if(sc.init&&!it.S._i){it.S._i=1;sc.init(it.S,s)}
  try{sc.draw(c,t,dt,s,it.S)}catch(e){console.error(it.name,e);it.k=0}
}
function loop(){
  const now=performance.now()/1000,dt=Math.min(.05,now-last);last=now;
  const near=[cur-1,cur,cur+1];
  for(const it of items){const i=+it.sl.dataset.i;if(i===cur){if(!it.cv.width)size(it);frame(it,now-it.s.t0,reduce?0:dt)}else if(near.includes(i)&&!it.drawn){size(it);frame(it,.001,0);it.drawn=1}}
  if(!reduce)requestAnimationFrame(loop);
}
if(reduce){setTimeout(()=>items.forEach(it=>{size(it);frame(it,6,0)}),50);deck.addEventListener('scroll',()=>items.forEach(it=>{if(+it.sl.dataset.i===cur)frame(it,6,.016)}));document.addEventListener('input',()=>items.forEach(it=>{if(+it.sl.dataset.i===cur){for(let n=0;n<30;n++)frame(it,6,.03)}}))}
requestAnimationFrame(loop);
}
