(()=>{
const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d'),W=640,H=352,T=32,GY=288,K=1.5;
cv.width=W*K;cv.height=H*K;
let S={max:1,best:{},mus:1,sfx:1,vol:.6};try{Object.assign(S,JSON.parse(localStorage.getItem('td')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('td',JSON.stringify(S))}catch(e){}};
const TN=['BEGINNER','NORMAL','DIFFICULT','EXPERT','NIGHTMARE','DEVIL MODE'],HUE=[200,225,255,285,330,355];
const rnd=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---------- audio (generated, starts after first tap) ----------
let AC,mg,mi=0;
function aud(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();mg.gain.value=S.vol;mg.connect(AC.destination);setInterval(music,230)}catch(e){AC=null}}
function tn(f,g,d,ty,t0,f2,m){if(!AC||!(m?S.mus:S.sfx))return;const t=AC.currentTime+(t0||0),o=AC.createOscillator(),n=AC.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2||f,t+d);n.gain.setValueAtTime(g,t);n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n);n.connect(mg);o.start(t);o.stop(t+d+.02)}
function music(){if(!AC||st=='menu'&&false)return;const r=[55,55,65.41,49][mi>>3&3];if(mi%2==0)tn(r,.16,.4,'triangle',0,r*.98,1);tn([r*4,r*6,r*8,r*6][mi&3],.035,.2,'square',0,0+[r*4,r*6,r*8,r*6][mi&3],1);mi++}
function snd(n){({j:()=>tn(300,.12,.14,'square',0,640),l:()=>tn(110,.25,.09,'triangle',0,50),t:()=>tn(520,.15,.25,'sawtooth',0,90),c:()=>{tn(880,.1,.08,'sine');tn(1320,.1,.12,'sine',.07)},w:()=>[523,659,784,1047].forEach((f,i)=>tn(f,.12,.25,'triangle',i*.12)),d:()=>tn(320,.2,.35,'sawtooth',0,50)})[n]()}
// ---------- backgrounds ----------
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},BGS={};
function bg(t){if(BGS[t])return BGS[t];const h=HUE[t],sky=mk(W,H),q=sky.getContext('2d'),g=q.createLinearGradient(0,0,0,H),r=rnd(t+5);
 g.addColorStop(0,`hsl(${h},60%,6%)`);g.addColorStop(.6,`hsl(${h},50%,18%)`);g.addColorStop(1,`hsl(${h},55%,32%)`);q.fillStyle=g;q.fillRect(0,0,W,H);
 q.fillStyle='#fff';for(let i=0;i<70;i++){q.globalAlpha=r()*.8;q.fillRect(r()*W,r()*H*.6,1.5,1.5)}q.globalAlpha=1;
 q.fillStyle=`hsla(${h},60%,70%,.15)`;q.beginPath();q.arc(500,70,52,0,7);q.fill();q.fillStyle=`hsl(${h},30%,85%)`;q.beginPath();q.arc(500,70,25,0,7);q.fill();
 const lay=(d,l,s)=>{const c=mk(1280,H),p=c.getContext('2d');p.fillStyle=`hsl(${h},${s}%,${l}%)`;p.beginPath();p.moveTo(0,H);p.lineTo(0,H-90);let px=0;
  while(px<1240){px+=25+r()*40;p.lineTo(px,H-70-r()*d);if(r()<.3){const b=H-80-r()*d;p.lineTo(px,b-40);p.lineTo(px+16,b-40);p.lineTo(px+16,b)}}
  p.lineTo(1280,H-90);p.lineTo(1280,H);p.fill();p.fillStyle=`hsl(${h},70%,70%)`;for(let i=0;i<30&&l>10;i++)p.fillRect(r()*1280,H-60-r()*d,2,3);return c};
 const vg=mk(W,H),v=vg.getContext('2d'),vr=v.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.62);vr.addColorStop(0,'rgba(0,0,0,0)');vr.addColorStop(1,'rgba(0,0,0,.7)');v.fillStyle=vr;v.fillRect(0,0,W,H);
 return BGS[t]={sky,far:lay(150,10,40),near:lay(90,6,35),vig:vg}}
const glow=(()=>{const c=mk(120,120),q=c.getContext('2d'),g=q.createRadialGradient(60,60,0,60,60,60);g.addColorStop(0,'rgba(255,210,140,.4)');g.addColorStop(1,'rgba(255,210,140,0)');q.fillStyle=g;q.fillRect(0,0,120,120);return c})();
const tile=(()=>{const c=mk(32,32),q=c.getContext('2d');q.fillStyle='#2b2438';q.fillRect(0,0,32,32);q.strokeStyle='#1a1424';q.lineWidth=2;q.strokeRect(1,1,30,15);q.strokeRect(-14,17,30,14);q.strokeRect(17,17,30,14);q.fillStyle='#ffffff10';q.fillRect(2,2,28,3);return c})();
const pat=x.createPattern(tile,'repeat');
// ---------- level generator ----------
function gen(n){const r=rnd(n*7919+13),t=(n-1)/5|0,E=[];let X=0,id=0;
 const add=o=>{o.id=id++;E.push(o);return o},gnd=l=>{add({k:'g',s:1,x:X,y:GY,w:l*T,h:H-GY});if(r()<.6)add({k:'c',x:X+l*T/2-8,y:GY-70-r()*30,w:16,h:16});X+=l*T};
 let pool=['gap','spk','col','mpl','wal'];if(t>=1)pool.push('dis');if(t>=2)pool.push('cei','msp');if(t>=3)pool.push('inv');if(t>=4)pool.push('fak');
 for(let i=pool.length-1;i>0;i--){const j=r()*(i+1)|0,q=pool[i];pool[i]=pool[j];pool[j]=q}
 const kinds=pool.slice(0,Math.min(pool.length,3+t)),N=6+(n>>1);
 gnd(8);
 for(let i=0;i<N;i++){const k=kinds[r()*kinds.length|0];
  if(i==(N/3|0)||i==(N*2/3|0))add({k:'ck',x:X-48,y:GY-40,w:20,h:40});
  switch(k){
   case 'gap':X+=(2+(r()*2|0))*T;break;
   case 'spk':gnd(6);add({k:'sp',x:X-4*T,y:GY,w:2*T,h:20,r:0,t:0});break;
   case 'col':for(let q=0;q<4;q++)add({k:'cp',s:1,x:X+q*T,y:GY,w:T,h:24,t:0,vy:0});X+=4*T;break;
   case 'mpl':add({k:'mp',s:1,x:X,y:GY,w:64,h:20,a:X,b:X+128,v:.9});X+=6*T;break;
   case 'wal':gnd(7);add({k:'wall',s:0,x:X-3*T,y:GY,w:T,h:0,t:0});break;
   case 'dis':add({k:'dp',s:1,x:X+64,y:GY,w:64,h:20,t:0});add({k:'dp',s:1,x:X+192,y:GY,w:64,h:20,t:0});X+=8*T;break;
   case 'cei':gnd(8);add({k:'cr',x:X-5*T,y:0,w:48,h:64,st:0,t:0,vy:0});break;
   case 'msp':gnd(9);add({k:'ms',x:X-8*T,y:GY-18,w:28,h:18,a:X-8*T,b:X-2*T,v:1.3});break;
   case 'inv':gnd(7);add({k:'iv',x:X-4*T,y:GY-22,w:28,h:22});break;
   case 'fak':gnd(8);add({k:'fx',x:X-4*T,y:GY-48,w:30,h:48});break}
  gnd(3+(r()*2|0))}
 gnd(10);add({k:'ex',x:X-8*T,y:GY-48,w:32,h:48,tx:t>=1?X-3*T:X-8*T,m:0});
 return{E,LW:X+T*2}}
// ---------- game state ----------
let st='intro',it=0,cur=1,E=[],LW=0,pl,cam=0,shake=0,fr=0,cpx=40,deaths=0,time=0,coins=0,toast='',toastT=0;
const parts=[],REV=new Set(),CC=new Set(),IN={l:0,r:0,j:0};
const spawn=(px,py,n,c,sp)=>{for(let i=0;i<n&&parts.length<160;i++)parts.push({x:px,y:py,vx:(Math.random()-.5)*sp,vy:(Math.random()-.7)*sp,l:25+Math.random()*20,c})};
function build(){const g=gen(cur);E=g.E.filter(e=>!(e.k=='c'&&CC.has(e.id)));LW=g.LW;pl={x:cpx,y:GY-30,w:18,h:28,vx:0,vy:0,f:1,on:0,cy:0,jb:0,jh:0,sx:1,sy:1,rd:null,dead:0,dt:0};cam=Math.max(0,Math.min(pl.x-W*.4,LW-W))}
function go(n){aud();cur=n;st='play';deaths=0;time=0;coins=0;cpx=40;REV.clear();CC.clear();parts.length=0;build();show()}
function die(by){if(pl.dead)return;pl.dead=1;pl.dt=38;deaths++;shake=9;snd('d');spawn(pl.x+9,pl.y+14,28,'#ff3c6e',7);if(by&&by.k=='iv')REV.add(by.id);if(by&&by.k=='fx'){toast='FAKE EXIT!';toastT=70}}
const ov=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function hit(e,p){let a,b,c,d;switch(e.k){case 'sp':if(e.r<.5)return 0;a=e.x+3;b=GY-20*e.r;c=e.w-6;d=20*e.r;break;case 'ms':a=e.x+3;b=e.y+4;c=e.w-6;d=e.h-4;break;case 'cr':if(e.st<2)return 0;a=e.x+2;b=e.y;c=e.w-4;d=e.h;break;case 'iv':a=e.x;b=e.y;c=e.w;d=e.h;break;case 'fx':a=e.x+4;b=e.y+4;c=e.w-8;d=e.h-4;break;default:return 0}
 return p.x+3<a+c&&p.x+p.w-3>a&&p.y+3<b+d&&p.y+p.h>b}
function traps(){const p=pl;for(const e of E){if(e.gone)continue;switch(e.k){
 case 'sp':if(!e.t&&p.x+p.w>e.x-70&&p.x<e.x+e.w){e.t=1;snd('t')}if(e.t&&e.r<1)e.r=Math.min(1,e.r+.13);break;
 case 'ms':case 'mp':e.x+=e.v;if(e.x<e.a||e.x>e.b)e.v*=-1;break;
 case 'cp':if(!e.t&&p.rd==e)e.t=1;if(e.t){e.t++;if(e.t==22)snd('t');if(e.t>22){e.s=0;e.vy+=.5;e.y+=e.vy;if(e.y>H+60)e.gone=1}}break;
 case 'dp':if(!e.t&&p.rd==e)e.t=1;if(e.t){e.t++;if(e.t>38){e.s=0;e.gone=1;snd('t')}}break;
 case 'wall':if(!e.t&&p.x>e.x-90&&p.x<e.x){e.t=1;e.s=1;snd('t');shake=4}if(e.t&&e.h<64){e.h+=8;e.y=GY-e.h}break;
 case 'cr':if(e.st==0&&p.x>e.x-50&&p.x<e.x+e.w+10){e.st=1;e.t=18;snd('t')}else if(e.st==1&&--e.t<=0){e.st=2;e.vy=0}
  else if(e.st==2){e.vy+=1.1;e.y+=e.vy;if(e.y+e.h>=GY){e.y=GY-e.h;e.st=3;e.t=50;shake=7;spawn(e.x+e.w/2,GY,10,'#aaa',4)}}
  else if(e.st==3&&--e.t<=0)e.st=4;else if(e.st==4){e.y-=2;if(e.y<=0){e.y=0;e.st=0}}break;
 case 'ex':if(!e.m&&e.tx>e.x&&p.x>e.x-150){e.m=1;snd('t')}if(e.m&&e.x<e.tx)e.x+=3.2;break}
 if(!p.dead&&hit(e,p))die(e)}}
function step(){fr++;
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=.2;if(--q.l<=0){parts[i]=parts[parts.length-1];parts.pop()}}
 if(shake>0)shake-=.5;if(toastT>0)toastT--;
 if(st=='intro'){it++;if(it==18)snd('l');if(it==70){shake=10;snd('t');spawn(W/2,H/2,40,'#ff3c6e',9)}if(fr%3==0)spawn(Math.random()*W,H,1,'#ff6a3d',2);if(it>=240)toMenu();return}
 if(st!='play')return;
 time+=1/60;const p=pl;traps();
 if(p.dead){if(--p.dt<=0)build();return}
 const ax=IN.r-IN.l;p.vx+=(ax*3.1-p.vx)*.25;if(ax)p.f=ax;
 if(IN.j&&!p.jh)p.jb=7;p.jh=IN.j;if(p.jb>0)p.jb--;
 if(p.jb>0&&p.cy>0){p.vy=-11;p.jb=0;p.cy=0;snd('j');spawn(p.x+9,p.y+28,5,'#bbb',2);p.sx=.8;p.sy=1.2}
 if(!IN.j&&p.vy<-4)p.vy=-4;
 p.vy=Math.min(p.vy+.55,12);
 if(p.rd&&p.rd.k=='mp')p.x+=p.rd.v;
 p.x+=p.vx;
 for(const e of E){if(!e.s||e.gone||!ov(p,e))continue;if(p.x+p.w/2<e.x+e.w/2)p.x=e.x-p.w;else p.x=e.x+e.w;p.vx=0}
 p.x=Math.max(0,Math.min(LW-p.w,p.x));
 const was=p.on,vy0=p.vy;p.on=0;p.rd=null;p.y+=p.vy;
 for(const e of E){if(!e.s||e.gone||!ov(p,e))continue;if(p.y+p.h/2<e.y+e.h/2&&p.vy>=0){p.y=e.y-p.h;p.vy=0;p.on=1;p.rd=e}else if(p.vy<0){p.y=e.y+e.h;p.vy=0}}
 if(p.on){p.cy=6;if(!was&&vy0>4){snd('l');spawn(p.x+9,p.y+28,6,'#bbb',3);p.sx=1.25;p.sy=.75}}else if(p.cy>0)p.cy--;
 p.sx+=(1-p.sx)*.2;p.sy+=(1-p.sy)*.2;
 if(p.on&&Math.abs(p.vx)>2&&fr%8==0)spawn(p.x+9,p.y+28,1,'#999',1.5);
 if(p.y>H+60)die();
 for(const e of E){if(e.gone)continue;
  if(e.k=='c'&&ov(p,e)){e.gone=1;CC.add(e.id);coins++;snd('c');spawn(e.x+8,e.y+8,8,'#ffd54a',4)}
  else if(e.k=='ck'&&e.x>cpx&&ov(p,e)){cpx=e.x;toast='CHECKPOINT';toastT=60;snd('c')}
  else if(e.k=='ex'&&ov(p,e)&&!p.dead)win()}
 const tg=Math.max(0,Math.min(p.x-W*.4,LW-W));cam+=(tg-cam)*.1;
 if(fr%6==0){$('hl').textContent='LV '+cur+' '+TN[(cur-1)/5|0];$('hc').textContent='COINS '+coins;$('ht').textContent=time.toFixed(1)+'s  DEATHS '+deaths}}
function win(){st='done';snd('w');const b=S.best[cur];if(!b||time<b)S.best[cur]=+time.toFixed(2);if(cur<30&&S.max<cur+1)S.max=cur+1;save();
 $('dh').textContent=cur==30?'YOU BEAT THE DEVIL!':'LEVEL '+cur+' COMPLETE';$('dt').innerHTML='Time '+time.toFixed(2)+'s<br>Best '+S.best[cur]+'s<br>Coins '+coins+'<br>Deaths '+deaths;$('dN').classList.toggle('hid',cur>=30);show('done')}
// ---------- drawing ----------
function spk(a,b,w,h,c){x.fillStyle=c||'#d6dcf0';x.strokeStyle='#4a4f6a';x.lineWidth=1;for(let i=0;i<w;i+=10){x.beginPath();x.moveTo(a+i,b);x.lineTo(a+i+5,b-h);x.lineTo(a+i+10,b);x.closePath();x.fill();x.stroke()}}
function door(e){x.fillStyle='#3a2a5a';x.fillRect(e.x-3,e.y-4,e.w+6,e.h+4);x.fillStyle='#120a22';x.fillRect(e.x,e.y,e.w,e.h);const g=x.createLinearGradient(0,e.y,0,e.y+e.h);g.addColorStop(0,'#7dffb0');g.addColorStop(1,'#1c7a50');x.globalAlpha=.8+Math.sin(fr*.1)*.15;x.fillStyle=g;x.fillRect(e.x+4,e.y+6,e.w-8,e.h-6);x.globalAlpha=1}
function draw(){if(st=='intro'){intro();return}const B=bg(st=='menu'?5:(cur-1)/5|0),hu=HUE[st=='menu'?5:(cur-1)/5|0];x.setTransform(K,0,0,K,0,0);x.drawImage(B.sky,0,0);
 const cx=st=='menu'?fr*.8:cam;let o=-(cx*.15%1280);x.drawImage(B.far,o,0);x.drawImage(B.far,o+1280,0);o=-(cx*.4%1280);x.drawImage(B.near,o,0);x.drawImage(B.near,o+1280,0);
 const sh=shake>0?(Math.random()-.5)*shake:0;
 if(st!='menu'){x.save();x.translate(-Math.round(cam)+sh,sh*.6);
  for(const e of E){if(e.gone||e.x>cam+W+80||e.x+e.w<cam-80)continue;switch(e.k){
   case 'g':x.fillStyle=pat;x.fillRect(e.x,e.y,e.w,e.h);x.fillStyle=`hsl(${hu},40%,40%)`;x.fillRect(e.x,e.y,e.w,5);x.fillStyle='#ffffff30';x.fillRect(e.x,e.y,e.w,1.5);break;
   case 'cp':x.fillStyle=pat;x.fillRect(e.x+(e.t&&e.t<22?Math.sin(fr*2)*1.5:0),e.y,e.w,e.h);x.fillStyle='#e0143c55';if(e.t)x.fillRect(e.x,e.y,e.w,e.h);break;
   case 'dp':x.globalAlpha=e.t>20?Math.max(.1,1-(e.t-20)/18):1;x.fillStyle='#5a3a9a';x.fillRect(e.x,e.y,e.w,e.h);x.fillStyle='#b99bff';x.fillRect(e.x,e.y,e.w,4);x.globalAlpha=1;break;
   case 'mp':x.fillStyle='#4a5a98';x.fillRect(e.x,e.y,e.w,e.h);x.fillStyle='#8fa0e8';x.fillRect(e.x,e.y,e.w,4);x.fillStyle='#7dffb0';x.fillRect(e.x+6,e.y+10,6,3);x.fillRect(e.x+e.w-12,e.y+10,6,3);break;
   case 'sp':x.fillStyle='#00000055';x.fillRect(e.x+4,GY+1,e.w-8,2);x.fillRect(e.x+e.w/2,GY+1,1,5);if(e.r>0)spk(e.x,GY,e.w,20*e.r);break;
   case 'ms':spk(e.x,e.y+e.h,e.w,e.h,'#ff9ab0');x.fillStyle='#e0143c';x.fillRect(e.x,e.y+e.h-3,e.w,3);break;
   case 'wall':if(e.h>0){x.fillStyle=pat;x.fillRect(e.x,e.y,e.w,e.h);x.fillStyle='#e0143c55';x.fillRect(e.x,e.y,e.w,3)}break;
   case 'cr':{const ox=e.st==1?Math.sin(fr*3)*1.5:0;x.fillStyle='#5a5a7a';x.fillRect(e.x+e.w/2-1,0,2,e.y);x.fillStyle='#38304e';x.fillRect(e.x+ox,e.y,e.w,e.h-8);x.fillStyle='#e0143c';x.fillRect(e.x+ox,e.y,e.w,4);spk(e.x+ox,e.y+e.h,e.w,10,'#cfd6e6');break}
   case 'iv':if(REV.has(e.id)){x.globalAlpha=.35;spk(e.x,e.y+e.h,e.w,e.h);x.globalAlpha=1}else if(fr%90<4){x.fillStyle='#ffffff22';x.fillRect(e.x,e.y,e.w,e.h)}break;
   case 'fx':case 'ex':door(e);break;
   case 'c':{const w=Math.abs(Math.cos(fr*.08+e.id))*7+1;x.fillStyle='#ffd54a';x.beginPath();x.ellipse(e.x+8,e.y+8+Math.sin(fr*.1+e.id)*2,w,8,0,0,7);x.fill();x.fillStyle='#fff8';x.fillRect(e.x+6,e.y+3,2,5);break}
   case 'ck':x.fillStyle='#8a8aa8';x.fillRect(e.x+2,e.y,3,e.h);x.fillStyle=e.x<=cpx?'#7dffb0':'#e0143c';x.beginPath();x.moveTo(e.x+5,e.y+2);x.lineTo(e.x+20,e.y+9);x.lineTo(e.x+5,e.y+16);x.fill();break}}
  if(!pl.dead){const p=pl,rn=p.on&&Math.abs(p.vx)>.6,sw=rn?Math.sin(fr*.4)*7:(p.on?0:4),bob=!rn&&p.on?Math.sin(fr*.1):0;
   x.save();x.translate(p.x+9,p.y+28);x.scale(p.f*p.sx,p.sy);
   x.fillStyle='#ff3c6e';x.beginPath();x.moveTo(-6,-16);x.quadraticCurveTo(-14-Math.abs(p.vx)*2,-14+Math.sin(fr*.3)*3,-18-Math.abs(p.vx)*2,-10+Math.sin(fr*.3+1)*4);x.lineTo(-6,-11);x.fill();
   x.fillStyle='#1b1230';x.fillRect(-6+sw*.5,-8,5,8);x.fillRect(1-sw*.5,-8,5,8);
   x.fillStyle='#6d4cff';x.beginPath();x.roundRect?x.roundRect(-8,-24+bob,16,18,5):x.rect(-8,-24+bob,16,18);x.fill();
   x.fillStyle='#8f78ff';x.fillRect(-6,-22+bob,12,3);
   x.fillStyle='#e0143c';x.beginPath();x.moveTo(-7,-24+bob);x.lineTo(-5,-30+bob);x.lineTo(-2,-24+bob);x.moveTo(2,-24+bob);x.lineTo(5,-30+bob);x.lineTo(7,-24+bob);x.fill();
   x.fillStyle='#fff';x.fillRect(0,-19+bob,6,5);x.fillStyle='#120a22';x.fillRect(3,-18+bob,3,3);x.restore()}
  for(const q of parts){x.globalAlpha=Math.min(1,q.l/20);x.fillStyle=q.c;x.fillRect(q.x,q.y,3,3)}x.globalAlpha=1;x.restore();
  if(!pl.dead){x.globalCompositeOperation='lighter';x.drawImage(glow,pl.x-cam+9-60,pl.y-46,120,120);x.globalCompositeOperation='source-over'}}
 else{if(fr%3==0)spawn(Math.random()*W,H,1,'#ff6a3d',2);x.save();for(const q of parts){x.globalAlpha=Math.min(1,q.l/20);x.fillStyle=q.c;x.fillRect(q.x,q.y,3,3)}x.restore();x.globalAlpha=1}
 x.drawImage(B.vig,0,0);
 if(toastT>0&&st=='play'){x.font='bold 22px system-ui';x.textAlign='center';x.fillStyle='#fff';x.globalAlpha=Math.min(1,toastT/20);x.fillText(toast,W/2,70);x.globalAlpha=1}}
function intro(){x.setTransform(K,0,0,K,0,0);const B=bg(5),a=Math.min(1,Math.max(0,(it-60)/50));
 x.fillStyle='#07040d';x.fillRect(0,0,W,H);
 if(a>0){x.globalAlpha=a;x.drawImage(B.sky,0,0);let o=-(it*.4%1280);x.drawImage(B.far,o,0);x.drawImage(B.far,o+1280,0);o=-(it*1.2%1280);x.drawImage(B.near,o,0);x.drawImage(B.near,o+1280,0);x.globalAlpha=1}
 const ea=Math.min(1,it/30)*Math.max(0,Math.min(1,1-(it-70)/20)),bl=it>44&&it<50?.15:1;
 if(ea>0){x.save();x.globalAlpha=ea;x.fillStyle='#ff1744';x.shadowColor='#ff1744';x.shadowBlur=26;for(const q of[-1,1]){x.beginPath();x.ellipse(W/2+q*36,H/2,17,10*bl,-q*.35,0,7);x.fill()}x.shadowBlur=0;x.fillStyle='#07040d';for(const q of[-1,1])x.fillRect(W/2+q*36-2,H/2-8*bl,4,16*bl);x.restore()}
 x.save();if(shake>0)x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 x.textAlign='left';x.font='italic 900 58px system-ui';
 if(it>=62){const t1=Math.min(1,(it-62)/16),y1=-70+(H/2-8+70)*t1*t1,w=x.measureText('ERXNZ').width,g=x.createLinearGradient(0,y1-50,0,y1);g.addColorStop(0,'#fff');g.addColorStop(1,'#a58bff');x.shadowColor='#7a4cff';x.shadowBlur=18;x.fillStyle=g;x.fillText('ERXNZ',W/2-w/2,y1);x.shadowBlur=0}
 x.font='italic 900 34px system-ui';const s='TRAP DEVIL',w2=x.measureText(s).width;
 for(let i=0;i<s.length;i++){const q=Math.min(1,Math.max(0,(it-96-i*4)/10));if(q<=0)continue;x.globalAlpha=q;x.fillStyle=i%2?'#ff3c6e':'#e0143c';x.shadowColor='#ff1744';x.shadowBlur=14;x.fillText(s[i],W/2-w2/2+x.measureText(s.slice(0,i)).width,H/2+36-(1-q)*24)}
 x.globalAlpha=1;x.shadowBlur=0;x.restore();
 for(const q of parts){x.globalAlpha=Math.min(1,q.l/20);x.fillStyle=q.c;x.fillRect(q.x,q.y,3,3)}x.globalAlpha=1;
 if(it>40&&it%60<40){x.font='12px system-ui';x.textAlign='center';x.fillStyle='#ffffff88';x.fillText('TAP TO SKIP',W/2,H-16)}
 if(it>210){x.globalAlpha=(it-210)/30;x.fillStyle='#07040d';x.fillRect(0,0,W,H);x.globalAlpha=1}
 x.drawImage(B.vig,0,0)}
// ---------- UI ----------
const OV=['menu','lvls','set','cred','pause','done'];
function show(id){OV.forEach(i=>$(i).classList.toggle('hid',i!=id));const g=st=='play'||st=='pause';$('hud').classList.toggle('hid',!g);$('ctl').classList.toggle('hid',!g)}
const bind=(i,f)=>$(i).addEventListener('click',()=>{aud();f()}),toMenu=()=>{st='menu';show('menu')};
bind('mPlay',()=>go(Math.min(S.max,30)));
bind('mLvl',()=>{const g=$('grid');g.innerHTML='';for(let n=1;n<=30;n++){const b=document.createElement('button');b.innerHTML=n+(S.best[n]?'<small>'+S.best[n]+'s</small>':'<small>&nbsp;</small>');b.disabled=n>S.max;b.onclick=()=>go(n);g.appendChild(b)}show('lvls')});
bind('mSet',()=>{setUI();show('set')});bind('mCred',()=>show('cred'));['lb','sb','cb'].forEach(i=>bind(i,toMenu));
function setUI(){$('tMus').textContent='MUSIC: '+(S.mus?'ON':'OFF');$('tSfx').textContent='SOUND FX: '+(S.sfx?'ON':'OFF');$('vol').value=S.vol;$('rst').textContent='RESET PROGRESS'}
bind('tMus',()=>{S.mus^=1;save();setUI()});bind('tSfx',()=>{S.sfx^=1;save();setUI()});
$('vol').addEventListener('input',e=>{S.vol=+e.target.value;if(mg)mg.gain.value=S.vol;save()});
bind('rst',()=>{if($('rst').textContent=='TAP AGAIN'){S.max=1;S.best={};save();setUI()}else $('rst').textContent='TAP AGAIN'});
const pauseG=()=>{if(st=='play'){st='pause';show('pause')}};
$('bp').addEventListener('click',pauseG);bind('pR',()=>{st='play';show()});bind('pT',()=>go(cur));bind('pM',toMenu);
bind('dN',()=>go(cur+1));bind('dT',()=>go(cur));bind('dM',toMenu);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseG()});
function hold(i,k){const b=$(i);b.addEventListener('pointerdown',e=>{e.preventDefault();aud();IN[k]=1;try{b.setPointerCapture(e.pointerId)}catch(_){}});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,()=>{IN[k]=0}))}
hold('bl','l');hold('br','r');hold('bj','j');
const KM={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'j',w:'j',' ':'j'};
addEventListener('keydown',e=>{if(KM[e.key]){IN[KM[e.key]]=1;e.preventDefault()}});addEventListener('keyup',e=>{if(KM[e.key])IN[KM[e.key]]=0});
document.addEventListener('contextmenu',e=>e.preventDefault());
// ---------- main loop ----------
let last=0,acc=0;
function loop(t){requestAnimationFrame(loop);acc+=Math.min(100,t-last);last=t;let n=0;while(acc>=16.67&&n<4){acc-=16.67;n++;step()}draw()}
addEventListener('pointerdown',()=>{if(st=='intro'&&it>25){aud();toMenu()}else aud()});show();requestAnimationFrame(loop);
})();
